/* Tiny zero-dependency static server for local preview. Serves dist/ with a real 404 status.
   Dev-only OG render routes: GET /_og/<slug> renders the share card, POST /_og/save writes shots/og/<slug>.png. */
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { join, normalize, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, DE_PAGES, REDIRECTS } from './data.mjs';
import { ogHtml, profileShareHtml } from './og.mjs';
import { gCardPulse, gCardTimeline, gCardHeatmap, gCardRecords, gCardRadar } from './cards.mjs';
import { gCardProfileHero } from './cards2.mjs';
import { parseHeaders, headersFor } from './headers.mjs';

/* Dev-only: current drawn cards rendered alone for the local card WebP images. */
const CARD_RENDER = {
  pulse: () => gCardPulse('en'),
  timeline: () => gCardTimeline('en'),
  heatmap: () => gCardHeatmap('en'),
  records: () => gCardRecords('en'),
  radar: () => gCardRadar('en'),
  profile: () => gCardProfileHero('en'),
};

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const HEADER_RULES = existsSync(join(DIST, '_headers')) ? parseHeaders(readFileSync(join(DIST, '_headers'), 'utf8')) : [];
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const OG_META = new Map([...PAGES, ...DE_PAGES].map((p) => [p.slug, p]));

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json',
};

async function tryFile(path) {
  try {
    const st = await stat(path);
    if (st.isFile()) return path;
    if (st.isDirectory()) {
      const idx = join(path, 'index.html');
      const st2 = await stat(idx);
      if (st2.isFile()) return idx;
    }
  } catch { /* not found */ }
  return null;
}

async function readBody(req, limit = 12 * 1024 * 1024) {
  const chunks = []; let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new Error('payload too large');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.includes('\0')) throw new Error('bad path');

    /* Moved URLs from site 4.0.0: same 301 answers as the production Worker. */
    let cleanPath = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
    const moved = REDIRECTS.find((r) => r.from === cleanPath || r.fromDe === cleanPath);
    if (moved) {
      const to = moved.fromDe && moved.fromDe === cleanPath ? moved.toDe : moved.to;
      const [toPath, hash] = to.split('#');
      res.writeHead(301, { Location: toPath + (url.search || '') + (hash ? '#' + hash : ''), 'Cache-Control': 'no-store' });
      res.end();
      return;
    }

    /* Dev-only: OG share card render + save */
    /* Dev-only: save an audit screenshot into shots/ (name limited to safe characters) */
    if (pathname === '/_shot/save' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const name = String(body && body.name || '');
      if (!/^[a-z0-9-]{3,60}$/.test(name)) { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end('{"ok":false,"error":"bad name"}'); return; }
      const b64 = String(body.png || '').replace(/^data:image\/png;base64,/, '');
      const buf = Buffer.from(b64, 'base64');
      if (buf.length < 1000 || buf.subarray(1, 4).toString() !== 'PNG') { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end('{"ok":false,"error":"not a png"}'); return; }
      await mkdir(join(ROOT, 'shots'), { recursive: true });
      await writeFile(join(ROOT, 'shots', name + '.png'), buf);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, name, bytes: buf.length }));
      return;
    }
    /* Dev-only: save a repo screenshot into screenshots/ (390 px motion on/off shots for the glass demo and home) */
    if (pathname === '/_shot/repo' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const name = String(body && body.name || '');
      if (!/^[a-z0-9-]{3,60}$/.test(name)) { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end('{"ok":false,"error":"bad name"}'); return; }
      const b64 = String(body.png || '').replace(/^data:image\/png;base64,/, '');
      const buf = Buffer.from(b64, 'base64');
      if (buf.length < 1000 || buf.subarray(1, 4).toString() !== 'PNG') { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end('{"ok":false,"error":"not a png"}'); return; }
      await mkdir(join(ROOT, 'screenshots'), { recursive: true });
      await writeFile(join(ROOT, 'screenshots', name + '.png'), buf);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, name, bytes: buf.length }));
      return;
    }
    /* Dev-only: single card render + save */
    if (pathname === '/_card/save' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const name = String(body && body.name || '');
      if (!CARD_RENDER[name]) { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end('{"ok":false,"error":"unknown card"}'); return; }
      const b64 = String(body.png || '').replace(/^data:image\/png;base64,/, '');
      const buf = Buffer.from(b64, 'base64');
      if (buf.length < 1000 || buf.subarray(1, 4).toString() !== 'PNG') { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end('{"ok":false,"error":"not a png"}'); return; }
      await mkdir(join(ROOT, 'shots/cards'), { recursive: true });
      await writeFile(join(ROOT, 'shots/cards', 'card-' + name + '.png'), buf);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, name, bytes: buf.length }));
      return;
    }
    if (pathname.startsWith('/_card/')) {
      const name = pathname.slice('/_card/'.length).replace(/\/$/, '');
      if (CARD_RENDER[name]) {
        const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>PULSE card ${name}</title><link rel="stylesheet" href="/assets/css/pulse.css"><style>html,body{margin:0;padding:0;background:var(--bg)}body{width:380px;overflow:hidden}.shot-card{padding:0}.shot-card .g-card{width:380px;height:auto;margin:0}</style></head><body><div class="shot-card">${CARD_RENDER[name]()}</div></body></html>`;
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(html);
        return;
      }
    }
    if (pathname === '/_og' || pathname === '/_og/') {
      const list = [...OG_META.keys()].map((s) => `<li><a href="/_og/${s}">${s}</a></li>`).join('');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(`<!doctype html><meta charset="utf-8"><title>OG renders</title><ul>${list}</ul>`);
      return;
    }
    if (pathname === '/_share' || pathname === '/_share/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end('<!doctype html><meta charset="utf-8"><title>Share renders</title><ul><li><a href="/_share/en">en</a></li><li><a href="/_share/de">de</a></li></ul>');
      return;
    }
    if (pathname === '/_share/save' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const lang = String(body && body.lang || '');
      if (lang !== 'en' && lang !== 'de') { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end('{"ok":false,"error":"unknown lang"}'); return; }
      const b64 = String(body.png || '').replace(/^data:image\/png;base64,/, '');
      const buf = Buffer.from(b64, 'base64');
      if (buf.length < 1000 || buf.subarray(1, 4).toString() !== 'PNG') { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end('{"ok":false,"error":"not a png"}'); return; }
      await mkdir(join(ROOT, 'shots/share'), { recursive: true });
      const name = lang === 'de' ? 'profile-share-720-de.png' : 'profile-share-720.png';
      await writeFile(join(ROOT, 'shots/share', name), buf);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, lang, bytes: buf.length }));
      return;
    }
    if (pathname === '/_share/en' || pathname === '/_share/de') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(profileShareHtml(pathname.endsWith('/de') ? 'de' : 'en'));
      return;
    }
    if (pathname === '/_og/save' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const slug = String(body && body.slug || '');
      if (!OG_META.has(slug)) { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end('{"ok":false,"error":"unknown slug"}'); return; }
      const b64 = String(body.png || '').replace(/^data:image\/png;base64,/, '');
      const buf = Buffer.from(b64, 'base64');
      if (buf.length < 1000 || buf.subarray(1, 4).toString() !== 'PNG') { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end('{"ok":false,"error":"not a png"}'); return; }
      await mkdir(join(ROOT, 'shots/og'), { recursive: true });
      await writeFile(join(ROOT, 'shots/og', slug + '.png'), buf);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, slug, bytes: buf.length }));
      return;
    }
    if (pathname.startsWith('/_og/')) {
      const slug = pathname.slice('/_og/'.length).replace(/\/$/, '');
      const meta = OG_META.get(slug);
      if (meta) {
        const html = ogHtml({ slug: meta.slug, kicker: meta.kicker, ogSub: meta.ogSub, glyph: meta.glyph, lang: meta.lang || 'en', title: meta.title });
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(html);
        return;
      }
    }

    let rel = normalize(pathname).replace(/^([/\\])+/, '');
    if (rel.startsWith('..')) rel = '';
    let file = null;
    const direct = join(DIST, rel);
    if (!rel) file = await tryFile(join(DIST, 'index.html'));
    else {
      file = await tryFile(direct);
      if (!file && !extname(rel)) file = await tryFile(join(DIST, rel + '.html'));
      if (!file) file = await tryFile(join(DIST, rel, 'index.html'));
    }
    let status = 200;
    if (!file || rel === '404' || rel === '404.html') { file = join(DIST, '404.html'); status = 404; }
    const data = await readFile(file);
    const type = MIME[extname(file).toLowerCase()] || 'application/octet-stream';
    const compressible = /\.(html|css|js|mjs|json|xml|txt|svg|webmanifest)$/.test(file) || type.startsWith('text/');
    const gzip = compressible && /\bgzip\b/.test(String(req.headers['accept-encoding'] || ''));
    const bodyOut = gzip ? gzipSync(data, { level: 6 }) : data;
    const etag = '"' + createHash('sha256').update(data).digest('hex').slice(0, 16) + '"';
    const headers = {
      'Content-Type': type,
      'Content-Length': bodyOut.length,
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'ETag': etag,
      'X-Content-Type-Options': 'nosniff',
    };
    const extra = headersFor(HEADER_RULES, pathname);
    for (const [k, v] of Object.entries(extra)) {
      for (const existing of Object.keys(headers)) if (existing.toLowerCase() === k.toLowerCase()) delete headers[existing];
      headers[k] = v;
    }
    if (gzip) { headers['Content-Encoding'] = 'gzip'; headers['Vary'] = 'Accept-Encoding'; }
    res.writeHead(status, headers);
    if (req.method === 'HEAD') { res.end(); return; }
    res.end(bodyOut);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Server error: ' + (err && err.message ? err.message : 'unknown'));
  }
});

server.listen(PORT, HOST, () => {
  console.log(`PULSE dev server: http://localhost:${PORT} (bound ${HOST}, serving dist/)`);
});
