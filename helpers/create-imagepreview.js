const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
process.chdir(__dirname);

const { PNG } = require('pngjs');
const { GIFEncoder, quantize, applyPalette } = require('gifenc');
const { getLatestPackages } = require('./latest-packages');

const metadataFolder = '../gallery/metadata'; // Replace with your actual metadata folder path

// Low frame rate animated thumbnails for the README "Latest backgrounds" grid.
const latestPackages = getLatestPackages('../gallery/packages');
const GIF_FPS = 4;          // 3-5 fps keeps files small
const GIF_FRAMES = 12;      // 3 second loop
const GIF_DOWNSCALE = 4;    // 1280x720 viewport -> 320x180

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
  const gif = GIFEncoder();
  const delay = Math.round(1000 / GIF_FPS);
  for (let i = 0; i < GIF_FRAMES; i++) {
    const started = Date.now();
    const frame = downscale(PNG.sync.read(await page.screenshot()), GIF_DOWNSCALE);
    const palette = quantize(frame.data, 256);
    gif.writeFrame(applyPalette(frame.data, palette), frame.width, frame.height, { palette, delay, repeat: 0 });
    await page.waitForTimeout(Math.max(0, delay - (Date.now() - started)));
  }
  gif.finish();
  fs.writeFileSync(outPath, gif.bytes());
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

async function takeScreenshot(browser, baseUrl, filePath) {
  const packageName = path.basename(path.dirname(filePath));
  // lower resolution for faster processing
  // Clear outputs from earlier runs so a failed render is never cached as a success.
  for (const f of ['screenshot.png', 'preview.gif']) fs.rmSync(path.join(path.dirname(filePath), f), { force: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.setDefaultTimeout(PAGE_TIMEOUT);
  try {
    await page.goto(`${baseUrl}/${packageName}/preview.html`, { waitUntil: 'load' });
    await page.waitForTimeout(6000);
    await page.screenshot({ path: path.join(path.dirname(filePath), 'screenshot.png') });

    if (latestPackages.includes(packageName)) {
      try {
        await captureAnimatedPreview(page, path.join(path.dirname(filePath), 'preview.gif'));
        console.log("Animated preview done:", packageName);
      } catch (error) {
        console.log(`Animated preview failed for ${packageName}: ${error.message}`);
      }
    }
    console.log("Done: ", packageName);
  } catch (error) {
    console.log(`Screenshot failed for ${packageName}: ${error.message}`);
  } finally {
    await page.close();
  }
}

// Previews are cached between runs (actions/cache in the Pages workflow) and reused when the
// package folder's hash in gallery.manifest is unchanged. Bump PREVIEW_VERSION to force a full redo.
const PREVIEW_VERSION = 1;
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

function cacheKey(hash) {
  return hash ? `v${PREVIEW_VERSION}:${hash}` : null;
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
    if (restoreFromCache(name, cacheKey(hashes[name]))) reused++;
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
          await takeScreenshot(browser, baseUrl, p);
          saveToCache(name, cacheKey(hashes[name]));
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
