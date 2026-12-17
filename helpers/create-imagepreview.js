const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
process.chdir(__dirname);

const { PNG } = require('pngjs');
const { GIFEncoder, quantize, applyPalette } = require('gifenc');
const { getLatestPackages } = require('./latest-packages');

const metadataFolder = '../gallery/metadata'; // Replace with your actual metadata folder path

// Animated thumbnails for the README "Latest backgrounds" grid.
const latestPackages = getLatestPackages('../gallery/packages');
const GIF_FPS = Number(process.env.GIF_FPS || 12);
const GIF_SECONDS = 3;
// GIF frames keep the 1280x720 layout but render at 0.4x pixel density (512x288), so framing is
// unchanged while software WebGL has far fewer pixels to draw and read back.
const GIF_PIXEL_RATIO = 0.4;
const GIF_DOWNSCALE = 2; // 512x288 -> 256x144 (shown at 200px wide)
const GIF_FRAME_MS = Math.round(1000 / GIF_FPS / 10) * 10; // GIF delays are in 10 ms steps

// Software WebGL on the runners draws only a few frames a second, and a screenshot takes about
// a second, so recording in real time gives a jerky, sped-up slideshow. Instead the page's clock
// is taken over: requestAnimationFrame, performance.now and Date.now only advance when told to,
// and CSS/Web Animations are paused and stepped. Each GIF frame is then exactly GIF_FRAME_MS
// apart however slow rendering is.
const VIRTUAL_TIME = `(() => {
  if (window.__advanceVirtualTime) return;
  let now = performance.now();
  const offset = Date.now() - now;
  performance.now = () => now;
  Date.now = () => Math.round(now + offset);
  let queue = [], nextId = 0;
  window.requestAnimationFrame = (cb) => { queue.push({ id: ++nextId, cb }); return nextId; };
  window.cancelAnimationFrame = (id) => { queue = queue.filter((q) => q.id !== id); };
  window.__advanceVirtualTime = (ms) => {
    const steps = Math.max(1, Math.round(ms / 16.67));
    for (let i = 0; i < steps; i++) {
      now += ms / steps;
      const due = queue; queue = [];
      for (const { cb } of due) { try { cb(now); } catch (e) { console.error(e); } }
    }
    for (const a of document.getAnimations()) { a.pause(); a.currentTime = (a.currentTime || 0) + ms; }
  };
})()`;

// Box-filter downscale of RGBA pixels by an integer factor.
function downscale(png, factor) {
  const w = Math.floor(png.width / factor), h = Math.floor(png.height / factor);
  const out = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const sum = [0, 0, 0, 0];
      for (let dy = 0; dy < factor; dy++) {
        for (let dx = 0; dx < factor; dx++) {
          const i = ((y * factor + dy) * png.width + (x * factor + dx)) * 4;
          for (let c = 0; c < 4; c++) sum[c] += png.data[i + c];
        }
      }
      const o = (y * w + x) * 4;
      for (let c = 0; c < 4; c++) out[o + c] = sum[c] / (factor * factor);
    }
  }
  return { width: w, height: h, data: out };
}

async function captureAnimatedPreview(page, outPath) {
  await page.evaluate(VIRTUAL_TIME);
  const frames = [];
  for (let i = 0; i < Math.round(GIF_SECONDS * 1000 / GIF_FRAME_MS); i++) {
    await page.evaluate((ms) => window.__advanceVirtualTime(ms), GIF_FRAME_MS);
    frames.push(downscale(PNG.sync.read(await page.screenshot()), GIF_DOWNSCALE));
  }

  // One palette shared by every frame stops colours shimmering between frames.
  const sampled = frames.filter((_, i) => i % 4 === 0).map((f) => f.data);
  const sample = new Uint8Array(sampled.reduce((n, d) => n + d.length, 0));
  sampled.reduce((offset, d) => (sample.set(d, offset), offset + d.length), 0);
  const palette = quantize(sample, 256);

  const gif = GIFEncoder();
  frames.forEach(({ width, height, data }, i) => {
    const options = i === 0 ? { palette, delay: GIF_FRAME_MS, repeat: 0 } : { delay: GIF_FRAME_MS };
    gif.writeFrame(applyPalette(data, palette), width, height, options);
  });
  gif.finish();
  fs.writeFileSync(outPath, gif.bytes());
  return frames.length;
}

async function collectPaths(dir) {
  const files = fs.readdirSync(dir);
  let paths = [];

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stats = fs.statSync(filePath);

    if (stats.isDirectory()) {
      paths = paths.concat(await collectPaths(filePath));
    } else if (file === 'preview.html') {
      paths.push(filePath);
    }
  }

  return paths;
}

const http = require('http');

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary' };

// Serve the generated metadata folder over http so module scripts, fetch() and wasm work
// (they are blocked on file://) without waiting for a Pages deploy first.
function startServer(rootDir) {
  const root = path.resolve(rootDir);
  const server = http.createServer((req, res) => {
    const file = path.join(root, decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' });
      res.end(data);
    });
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

// Packages that need more than the default preview setup.
// - ignoreHTTPSErrors: Apple serves the screensaver videos with a certificate from its own
//   authority, which browsers don't trust. Only these preview pages skip certificate checks,
//   so the package loads Apple's feed directly (its "direct" mode) instead of showing its setup card.
// - waitForVideo: screenshot once a video is actually playing, not after the fixed wait. If none
//   plays, the preview is still published but not cached, so the next run tries again.
// - channel: render in this installed browser. Playwright's own Chromium can't play H.264 on Linux;
//   Google Chrome (preinstalled on GitHub's Ubuntu runners) can. Falls back to Chromium if missing.
const PACKAGE_OPTIONS = {
  'application.2.apple-tv-screensavers': { ignoreHTTPSErrors: true, waitForVideo: true, channel: 'chrome' },
};
const VIDEO_TIMEOUT = 60000;

// Wait until some frame has a <video> past its first second, then a little longer for the fade-in.
async function waitForPlayingVideo(page) {
  const deadline = Date.now() + VIDEO_TIMEOUT;
  while (Date.now() < deadline) {
    for (const frame of page.frames()) {
      const playing = await frame.evaluate(() => [...document.querySelectorAll('video')]
        .some((v) => v.readyState >= 3 && v.currentTime > 1)).catch(() => false);
      if (playing) { await page.waitForTimeout(3000); return true; }
    }
    await page.waitForTimeout(1000);
  }
  console.log(`No video started playing within ${VIDEO_TIMEOUT / 1000}s: ${page.url()}`);
  return false;
}

async function openPreview(browser, url, deviceScaleFactor = 1, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor, ignoreHTTPSErrors: !!options.ignoreHTTPSErrors });
  const page = await context.newPage();
  page.setDefaultTimeout(PAGE_TIMEOUT);
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(6000);
  if (options.waitForVideo && !(await waitForPlayingVideo(page))) context.incomplete = true;
  // Freeze the animation: a page that keeps drawing can starve the screenshot (and the other
  // workers) of CPU on the runners' software GPU.
  await page.evaluate(VIRTUAL_TIME);
  return context;
}

// Returns true when the outputs are good enough to cache.
async function takeScreenshot(workerBrowser, baseUrl, filePath) {
  const packageName = path.basename(path.dirname(filePath));
  const url = `${baseUrl}/${packageName}/preview.html`;
  // Clear outputs from earlier runs so a failed render is never cached as a success.
  for (const f of ['screenshot.png', 'preview.gif']) fs.rmSync(path.join(path.dirname(filePath), f), { force: true });

  const options = PACKAGE_OPTIONS[packageName] || {};
  let browser = workerBrowser, ownBrowser = null;
  if (options.channel) {
    try {
      browser = ownBrowser = await chromium.launch({ channel: options.channel });
    } catch (error) {
      console.log(`${options.channel} not available for ${packageName}, using Chromium: ${error.message.split('\n')[0]}`);
    }
  }
  let context, cacheable = false;
  try {
    context = await openPreview(browser, url, 1, options);
    await context.pages()[0].screenshot({ path: path.join(path.dirname(filePath), 'screenshot.png') });
    cacheable = !context.incomplete;
    await context.close();

    if (latestPackages.includes(packageName)) {
      try {
        context = await openPreview(browser, url, GIF_PIXEL_RATIO, options);
        const frameCount = await captureAnimatedPreview(context.pages()[0], path.join(path.dirname(filePath), 'preview.gif'));
        console.log(`Animated preview done: ${packageName} (${frameCount} frames)`);
      } catch (error) {
        console.log(`Animated preview failed for ${packageName}: ${error.message}`);
      }
    }
    console.log("Done: ", packageName);
  } catch (error) {
    console.log(`Screenshot failed for ${packageName}: ${error.message}`);
  } finally {
    await context?.close().catch(() => {});
    await ownBrowser?.close().catch(() => {});
  }
  return cacheable;
}

// Previews are cached between runs (actions/cache in the Pages workflow) and reused when the
// package folder's hash in gallery.manifest is unchanged. Bump PREVIEW_VERSION to force a full redo.
const PREVIEW_VERSION = 3;
const PREVIEW_CACHE_DIR = process.env.PREVIEW_CACHE_DIR || '../.preview-cache';
// Each worker gets its own browser (and so its own software GPU process); WebGL pages sharing
// one browser render one at a time and time out. Default: one worker per CPU.
const PREVIEW_CONCURRENCY = Number(process.env.PREVIEW_CONCURRENCY || Math.max(2, require('os').cpus().length));
const PAGE_TIMEOUT = 90000;

function readManifestHashes() {
  try {
    const manifest = JSON.parse(fs.readFileSync('../gallery/gallery.manifest', 'utf8'));
    return Object.fromEntries(manifest.packages.map((p) => [p.id, p.hash]));
  } catch {
    return {};
  }
}

function outputsFor(packageName) {
  return latestPackages.includes(packageName) ? ['screenshot.png', 'preview.gif'] : ['screenshot.png'];
}

// Packages with special options get them in the key, so changing the options re-renders them.
function cacheKey(packageName, hash) {
  if (!hash) return null;
  const options = PACKAGE_OPTIONS[packageName];
  return `v${PREVIEW_VERSION}:${hash}` + (options ? `:${JSON.stringify(options)}` : '');
}

// Copy cached outputs into the metadata folder; true when everything needed was there.
function restoreFromCache(packageName, key) {
  if (!key || process.env.FORCE_PREVIEWS) return false;
  const dir = path.join(PREVIEW_CACHE_DIR, packageName);
  try {
    if (fs.readFileSync(path.join(dir, 'key'), 'utf8') !== key) return false;
    const files = outputsFor(packageName);
    if (!files.every((f) => fs.existsSync(path.join(dir, f)))) return false;
    for (const f of files) fs.copyFileSync(path.join(dir, f), path.join(metadataFolder, packageName, f));
    return true;
  } catch {
    return false;
  }
}

function saveToCache(packageName, key) {
  if (!key) return;
  const dir = path.join(PREVIEW_CACHE_DIR, packageName);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  for (const f of outputsFor(packageName)) {
    const src = path.join(metadataFolder, packageName, f);
    if (!fs.existsSync(src)) return; // incomplete render, don't cache
    fs.copyFileSync(src, path.join(dir, f));
  }
  fs.writeFileSync(path.join(dir, 'key'), key);
}

async function processPaths(paths) {
  const hashes = readManifestHashes();
  const todo = [];
  let reused = 0;
  for (const p of paths) {
    const name = path.basename(path.dirname(p));
    if (restoreFromCache(name, cacheKey(name, hashes[name]))) reused++;
    else todo.push(p);
  }
  console.log(`Previews: ${reused} reused from cache, ${todo.length} to render`);
  if (todo.length === 0) return;

  const server = await startServer(metadataFolder);
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  console.log(`Rendering with ${PREVIEW_CONCURRENCY} workers`);
  try {
    // Worker pool: a slow package no longer holds up a whole batch. One browser per worker,
    // reused for all of that worker's packages.
    let next = 0;
    const worker = async () => {
      const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
      try {
        while (next < todo.length) {
          const p = todo[next++];
          const name = path.basename(path.dirname(p));
          if (await takeScreenshot(browser, baseUrl, p)) saveToCache(name, cacheKey(name, hashes[name]));
        }
      } finally {
        await browser.close();
      }
    };
    await Promise.all(Array.from({ length: Math.min(PREVIEW_CONCURRENCY, todo.length) }, worker));
  } finally {
    server.close();
  }
}

if (require.main === module) {
  collectPaths(metadataFolder)
    .then(processPaths)
    .catch(console.error);
}

module.exports = { captureAnimatedPreview, processPaths };
