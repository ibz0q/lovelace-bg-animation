// Shared by create-docs.js (README grid) and create-imagepreview.js (animated thumbnails),
// so both agree on which backgrounds count as "latest".
const fs = require('fs');
const path = require('path');

const LATEST_COUNT = 20;

// Newest first by package number, skipping folders without a package.yaml.
function getLatestPackages(galleryDir, count = LATEST_COUNT) {
  return fs.readdirSync(galleryDir)
    .map((name) => ({ name, number: Number((name.match(/^\w+\.(\d+)\./) || [])[1]) }))
    .filter((p) => Number.isFinite(p.number) && fs.existsSync(path.join(galleryDir, p.name, 'package.yaml')))
    .sort((a, b) => b.number - a.number || a.name.localeCompare(b.name))
    .slice(0, count)
    .map((p) => p.name);
}

module.exports = { getLatestPackages, LATEST_COUNT };
