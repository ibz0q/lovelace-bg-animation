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
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  try {
    await page.goto(`${baseUrl}/${packageName}/preview.html`, { waitUntil: 'load', timeout: 30000 });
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

async function processPaths(paths) {
  const server = await startServer(metadataFolder);
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  // One browser for every package instead of launching one per package.
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    for (let i = 0; i < paths.length; i += 15) {
      const batch = paths.slice(i, i + 15);
      await Promise.all(batch.map((p) => takeScreenshot(browser, baseUrl, p)));
    }
  } finally {
    await browser.close();
    server.close();
  }
}

if (require.main === module) {
  collectPaths(metadataFolder)
    .then(processPaths)
    .catch(console.error);
}

module.exports = { captureAnimatedPreview, processPaths };
