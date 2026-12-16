// Copies what the Pages sites serve into one folder: node helpers/stage-site.js [outDir]
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.resolve(process.argv[2] || path.join(root, 'site'));

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(root, 'gallery'), path.join(out, 'gallery'), { recursive: true });
fs.copyFileSync(path.join(root, 'docs', 'web-preview', 'index.html'), path.join(out, 'index.html'));
fs.copyFileSync(path.join(root, 'LICENSE'), path.join(out, 'LICENSE'));

// Cloudflare Pages sends no CORS headers by default, and the plugin fetches the gallery from
// Home Assistant's origin.
fs.writeFileSync(path.join(out, '_headers'), '/*\n  Access-Control-Allow-Origin: *\n');

console.log(`Site staged in ${out}`);
