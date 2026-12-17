// Shared by create-docs.js (README grid) and create-imagepreview.js (animated thumbnails),
// so both agree on which backgrounds count as "latest".
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const LATEST_COUNT = 20;

// When the package.yaml was first committed (unix seconds), following renames; null without git history.
function addedAt(galleryDir, name) {
  try {
    const out = execFileSync('git', ['log', '--follow', '--diff-filter=A', '--format=%at', '--', path.join(name, 'package.yaml')],
      { cwd: galleryDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().split('\n');
    const t = Number(out[out.length - 1]);
    return t > 0 ? t : null;
  } catch {
    return null;
  }
}

function isShallow(galleryDir) {
  try {
    return execFileSync('git', ['rev-parse', '--is-shallow-repository'], { cwd: galleryDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() !== 'false';
  } catch {
    return true;
  }
}

// Newest first by when each package was added to git. Packages not committed yet count as newest.
// Without full git history (a shallow checkout), falls back to the package number, which is
// counted per type, so an application.2 added today would rank below animation.100.
function getLatestPackages(galleryDir, count = LATEST_COUNT) {
  const useGit = !isShallow(galleryDir);
  return fs.readdirSync(galleryDir)
    .map((name) => ({ name, number: Number((name.match(/^\w+\.(\d+)\./) || [])[1]) }))
    .filter((p) => Number.isFinite(p.number) && fs.existsSync(path.join(galleryDir, p.name, 'package.yaml')))
    .map((p) => ({ ...p, added: useGit ? (addedAt(galleryDir, p.name) ?? Number.MAX_SAFE_INTEGER) : 0 }))
    .sort((a, b) => b.added - a.added || b.number - a.number || a.name.localeCompare(b.name))
    .slice(0, count)
    .map((p) => p.name);
}

module.exports = { getLatestPackages, LATEST_COUNT };
