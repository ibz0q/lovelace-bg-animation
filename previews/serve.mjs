// Local preview for the december-backgrounds packages.
// Run from the repo root:  node previews/serve.mjs   then open http://localhost:8790
// Templates are processed like the plugin does: {{parameter: x}} is filled from the
// query string or the package default, and <base href> points at the package folder.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT || 8790);
const PACKAGES = [
  'animation.97.digital-fabric',
  'animation.98.sleep-waves',
  'animation.99.digital-earth-dna',
];
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css' };

const loadPackage = (id) => YAML.parse(fs.readFileSync(path.join(root, 'gallery/packages', id, 'package.yaml'), 'utf8'));

function render(id, query) {
  const pkg = loadPackage(id);
  let html = pkg.template.replace(/\{\{\s*(?:parameter|parameters|param):\s*([\s\S]*?)\s*\}\}/g, (m, key) => {
    const q = query.get(key);
    if (q !== null && q !== '') return q;
    const p = (pkg.parameters || []).find((x) => x.name === key);
    return p ? String(p.default) : m;
  });
  if (pkg.helpers?.insert_baseurl) html = html.replace(/(<head[^>]*>)/, `$1\n<base href="/gallery/packages/${id}/">`);
  return html;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function indexPage() {
  const sections = PACKAGES.map((id) => {
    const pkg = loadPackage(id);
    const fields = (pkg.parameters || []).map((p) => {
      const input = p.type === 'boolean'
        ? `<select name="${p.name}"><option ${p.default === true ? 'selected' : ''}>true</option><option ${p.default === false ? 'selected' : ''}>false</option></select>`
        : p.helper === 'color'
          ? `<input type="color" name="${p.name}" value="${esc(p.default)}">`
          : `<input name="${p.name}" value="${esc(p.default)}" size="10">`;
      return `<label title="${esc(p.description || '')}"><span>${p.name}</span>${input}</label>`;
    }).join('');
    return `<section>
      <h2>${esc(pkg.metadata.name)} <small>${id}</small></h2>
      <form data-id="${id}">${fields}<div class="btns"><button type="submit">Apply</button><button type="button" class="reset">Defaults</button><a target="_blank" class="full">Open full screen</a></div></form>
      <iframe src="/preview/${id}"></iframe>
    </section>`;
  }).join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Background previews</title><style>
    body { font: 13px system-ui, sans-serif; background: #111; color: #ddd; margin: 16px; }
    section { margin-bottom: 28px; } h2 { margin: 0 0 6px; font-size: 16px; } small { color: #888; font-weight: normal; }
    form { display: flex; flex-wrap: wrap; gap: 6px 14px; margin-bottom: 8px; align-items: end; }
    label { display: flex; flex-direction: column; gap: 2px; } label span { color: #9ab; font-size: 11px; }
    input, select, button { background: #222; color: #eee; border: 1px solid #444; border-radius: 4px; padding: 3px 6px; }
    input[type=color] { padding: 0; width: 46px; height: 24px; } .btns { display: flex; gap: 8px; align-items: center; } a { color: #7bf; }
    iframe { width: 100%; aspect-ratio: 16 / 9; border: 1px solid #333; border-radius: 6px; background: #000; }
  </style></head><body><h1>Background previews</h1>${sections}<script>
    document.querySelectorAll('form').forEach((f) => {
      const frame = f.parentElement.querySelector('iframe'), full = f.querySelector('.full'), base = '/preview/' + f.dataset.id;
      const url = () => base + '?' + new URLSearchParams(new FormData(f));
      full.href = base;
      f.addEventListener('submit', (e) => { e.preventDefault(); frame.src = full.href = url(); });
      f.querySelector('.reset').addEventListener('click', () => { f.reset(); frame.src = full.href = base; });
    });
  </script></body></html>`;
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname === '/') { res.writeHead(200, { 'content-type': 'text/html' }); return res.end(indexPage()); }
    const m = url.pathname.match(/^\/preview\/([^/]+)$/);
    if (m && PACKAGES.includes(m[1])) { res.writeHead(200, { 'content-type': 'text/html' }); return res.end(render(m[1], url.searchParams)); }
    if (url.pathname.startsWith('/gallery/')) {
      const file = path.join(root, decodeURIComponent(url.pathname));
      if (!file.startsWith(path.join(root, 'gallery'))) throw new Error('bad path');
      const data = fs.readFileSync(file);
      res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
      return res.end(data);
    }
    res.writeHead(404); res.end();
  } catch (e) { res.writeHead(404); res.end(String(e.message)); }
}).listen(PORT, '127.0.0.1', () => console.log(`Previews: http://localhost:${PORT}`));
