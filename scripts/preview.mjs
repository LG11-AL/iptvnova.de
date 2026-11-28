import http from 'node:http';
import { pathToFileURL } from 'node:url';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('dist');
const redirects = (await readFile(resolve(root, '_redirects'), 'utf8')).split(/\r?\n/).filter(l => l.trim() && !l.startsWith('#')).map(l => l.trim().split(/\s+/));
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.json':'application/json', '.xml':'application/xml', '.txt':'text/plain', '.svg':'image/svg+xml', '.webp':'image/webp', '.png':'image/png', '.woff2':'font/woff2' };
const port = Number(process.env.PORT || 4173);
export async function handleRequest(req, res) {
  const url = new URL(req.url, `http://127.0.0.1:${port}`);
  let path;
  try { path = decodeURIComponent(url.pathname); } catch { res.writeHead(400).end(); return; }
  if (!['GET', 'HEAD'].includes(req.method) || path.startsWith('/api/')) { res.writeHead(501).end('Local static preview: API requests are disabled.'); return; }
  const redirect = redirects.find(r => r[0] === path);
  if (redirect) { res.writeHead(Number(redirect[2]), { Location: redirect[1]+url.search }).end(); return; }
  const canonical = path === '/index.html' ? '/' : path.endsWith('.html') ? path.slice(0,-5) : path.length>1 && path.endsWith('/') ? path.slice(0,-1) : path;
  if (canonical !== path) { res.writeHead(301, {Location:canonical+url.search}).end(); return; }
  let file = resolve(root, '.'+path);
  if ((file !== root && !file.startsWith(root+sep)) || path.includes('\\') || path.startsWith('/_')) { res.writeHead(404).end(); return; }
  if (path === '/') file = resolve(root,'index.html');
  else if (!extname(path)) file += '.html';
  let status = 200;
  try { if (!(await stat(file)).isFile()) throw new Error(); } catch { file=resolve(root,'404.html'); status=404; }
  const body=await readFile(file);
  res.writeHead(status, { 'Content-Type':types[extname(file)]||'application/octet-stream', 'Content-Length':body.length, 'Cache-Control':'no-cache' });
  res.end(req.method==='HEAD'?undefined:body);
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  http.createServer(handleRequest).listen(port,'127.0.0.1',()=>console.log(`Local SEO preview: http://127.0.0.1:${port} (no external API calls)`));
}
