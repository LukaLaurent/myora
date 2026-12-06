const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const HOME = process.env.MYORA_HOME || path.join(ROOT, '..');
const LOGS = path.join(HOME, 'logs');
const PORT = Number(process.env.MYORA_PORT || process.argv[2] || 5250);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };

fs.mkdirSync(LOGS, { recursive: true });
function log(level, msg) {
  const d = new Date(), file = path.join(LOGS, `myora-${d.toISOString().slice(0, 10)}.log`);
  fs.appendFileSync(file, `${d.toISOString()} [${level}] ${msg}\n`);
}

function resolve(url) {
  const parts = url.split('/').filter(Boolean);
  for (let i = 0; i <= parts.length; i++) {
    const rel = parts.slice(i).join('/') || 'index.html';
    const file = path.normalize(path.join(ROOT, rel));
    if (!file.startsWith(ROOT) || file.includes(`${path.sep}tools${path.sep}`)) return null;
    try { const st = fs.statSync(file); if (st.isFile()) return file; if (st.isDirectory() && fs.existsSync(path.join(file, 'index.html'))) return path.join(file, 'index.html'); } catch (e) { }
  }
  return path.extname(url) ? null : path.join(ROOT, 'index.html');
}

function handle(req, res) {
  if (req.method === 'POST' && req.url.endsWith('/api/log')) {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 8000) req.destroy(); });
    req.on('end', () => { try { const j = JSON.parse(body); log(String(j.level || 'info').slice(0, 10), String(j.msg || '').replace(/\s+/g, ' ').slice(0, 2000)); } catch (e) { } res.writeHead(204); res.end(); });
    return;
  }
  let url;
  try { url = decodeURIComponent(req.url.split('?')[0]); } catch (e) { res.writeHead(400); res.end(); return; }
  const file = resolve(url);
  if (!file) { log('warn', `not found ${url}`); res.writeHead(404); res.end('Not found'); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  });
}

http.createServer(handle).listen(PORT, '127.0.0.1', () => { log('info', `server on ${PORT} from ${ROOT}`); console.log(`Myora on http://localhost:${PORT}`); });
http.createServer(handle).on('error', () => { }).listen(PORT, '::1');
