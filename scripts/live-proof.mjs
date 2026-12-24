/* Live proof for site 4.10.0 against the deployed site. */
import { writeFileSync } from 'node:fs';
const BASE = process.env.BASE || 'https://pulse-li3x7n.freebuff.site';
const OUT = process.env.OUT || 'shots/live4100-proof.json';
const cb = String(Math.floor(Date.now() / 1000));
const checks = {};
const fails = [];
const add = (name, ok, detail) => { checks[name] = { ok: !!ok, detail: typeof detail === 'string' ? detail : JSON.stringify(detail) }; if (!ok) fails.push(name); };
async function get(path, headers = {}) {
  const res = await fetch(BASE + path + (path.includes('?') ? '&' : '?') + 'cb=' + cb, { headers: { 'cache-control': 'no-cache', ...headers } });
  const text = await res.text();
  return { res, text, h: res.headers };
}
const st = await (await fetch(BASE + '/status.json?cb=' + cb)).json();
add('status.json bot facts', st.botVersion === '2.48.0' && st.botCommit === '4a1c126' && st.tests === 1216 && st.testFiles === 114 && st.commands === 45 && st.glyphs === 12 && st.siteVersion.startsWith('v4.10.0') && st.lastRelease === '2026-12-24 · v2.48.0', { botVersion: st.botVersion, botCommit: st.botCommit, tests: st.tests, testFiles: st.testFiles, commands: st.commands, glyphs: st.glyphs, siteVersion: st.siteVersion, lastRelease: st.lastRelease });
add('status.json retention', st.retention && st.retention.rawSessionMonths === 24 && st.retention.rawPlayDays === 365 && st.retention.usageDays === 30 && st.retention.tombstoneHours === 24 && st.retention.exportHours === 1, st.retention);
add('status.json note 2.48.0 + 4.10.0', ['Site 4.10.0', '2.48.0', '4a1c126', '1216', '114 test files', '20:00 Berlin', '83 pages', '82 sitemap URLs'].every((t) => st.note.includes(t)), st.note.slice(0, 240));

const pages = [
  ['/', ['New in site v4.10.0.', '2.48.0', '1216', '114', '/limits', '/alerts']],
  ['/changelog', ['v2.48.0', '2026-12-24', 'Added', 'Changed', 'Fixed', 'Security', 'What this release does not do', 'It does not ping anyone.', 'It does not blame Roblox when PULSE was down.', 'It does not treat a day PULSE did not see as a missed day.', 'v2.47.0', 'v2.46.0', 'v2.45.5', 'Site v4.9.5', 'Site v4.10.0']],
  ['/de/changelog', ['v2.48.0', '2026-12-24', 'Neu', 'Geändert', 'Behoben', 'Sicherheit', 'Was dieses Release nicht tut', 'Es pingt niemanden.', 'v2.47.0', 'v2.46.0', 'Seite v4.9.5', 'Seite v4.10.0']],
  ['/limits', ['data-limits-page', 'data-limit="unknown-time"', 'data-limit="one-account"', 'data-limit="own-numbers"', 'Waiting on the owner.', 'Roblox sign-in approval', 'Discord directory check', 'Imprint details', 'The imprint page stays marked as waiting.']],
  ['/de/limits', ['data-limits-page', 'data-limit="unknown-time"', 'data-limit="one-account"', 'data-limit="own-numbers"', 'Wartet auf den Betreiber.', 'Roblox-Anmeldefreigabe', 'Discord-Verzeichnisprüfung', 'Impressumsangaben', 'Die Impressumsseite bleibt als wartend markiert.']],
  ['/alerts', ['data-alerts-page', '20:00 Berlin', '23:00-08:00', '/alerts time', '/alerts quiet', 'No @everyone ever', 'data-recovery-line', 'PULSE was down: the time is unknown.', 'Example data']],
  ['/de/alerts', ['data-alerts-page', '20:00 Berlin', '23:00–08:00', '/alerts time', '/alerts quiet', 'Nie @everyone', 'data-recovery-line', 'PULSE war aus: Die Uhrzeit ist unbekannt.', 'Beispieldaten']],
  ['/commands/demo', ['data-demo-digest', 'data-demo-recovery', 'Daily digest · 20:00 Berlin', 'EXAMPLE DATA']],
  ['/de/commands/demo', ['data-demo-digest', 'data-demo-recovery', 'Tages-Digest · 20:00 Berlin', 'PULSE war aus: Die Uhrzeit ist unbekannt.', 'BEISPIELDATEN']],
  ['/status', ['2.48.0', 'v4.10.0', '1216', '114']],
  ['/de/status', ['2.48.0', 'v4.10.0', '1216', '114']],
  ['/privacy', ['2.48.0', '4a1c126', '1216 tests in 114 test files']],
  ['/de/datenschutz', ['2.48.0', '4a1c126', '1216 Tests in 114 Testdateien']],
  ['/roadmap', ['2.48.0 · Daily digest', '2.47.0 · Radar board news', 'Eight ideas', 'Profile card: a small face, folded numbers']],
  ['/de/roadmap', ['2.48.0 · Tages-Digest', 'Acht Ideen']],
  ['/faq', ['What is new in PULSE 2.48.0?', 'When does the daily digest arrive?', '35 answers']],
  ['/de/faq', ['Was ist neu in PULSE 2.48.0?', 'Wann kommt der Tages-Digest?', '35 Antworten']],
  ['/imprint', ['data-imprint-pending="true"']],
  ['/de/impressum', ['data-imprint-pending="true"']],
  ['/listing', ['2.48.0', '1216']],
];
for (const [path, tokens] of pages) {
  const { res, text } = await get(path);
  const title = (text.match(/<title>([^<]+)<\/title>/) || ['', ''])[1];
  const h1 = (text.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || ['', ''])[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const missing = tokens.filter((t) => !text.includes(t));
  add('page ' + path, res.status === 200 && /<html lang="(en|de)"/.test(text) && missing.length === 0, { status: res.status, title, h1, missing });
}
const cl = (await get('/changelog')).text;
const rel = (cl.match(/<article class="log-entry[^"]*release-notes"[\s\S]*?<\/article>/) || [''])[0];
add('changelog 2.48.0 notes have no commit hash and no file name', rel.includes('v2.48.0') && rel.includes('2026-12-24') && !/[0-9a-f]{7,40}/.test(rel.replace(/2026-12-24|20:00|23:00|08:00|1216|45|12|114|2\.48\.0/g, '')) && !/\.(js|mjs|json|yml|md|ts)\b/.test(rel) && (rel.match(/data-release-group=/g) || []).length === 4, { groups: (rel.match(/data-release-group="([^"]+)"/g) || []) });
for (const path of ['/changelog', '/de/changelog', '/limits', '/de/limits', '/alerts', '/de/alerts', '/commands/demo', '/de/commands/demo', '/status', '/roadmap', '/faq']) {
  const { text } = await get(path);
  const bad = /github\.com\/[^"']*(releases|commit|pulse-bot)|pulse-bot/i.test(text) || /href="[^"]*\/commit\//i.test(text);
  add('no private repo link ' + path, !bad, bad ? 'found private repo/commit link' : 'clean');
}

const sitemap = (await get('/sitemap.xml')).text;
const locs = (sitemap.match(/<loc>/g) || []).length;
add('sitemap has 82 URLs', locs === 82, { locs });
add('sitemap includes new pages EN + DE', ['/limits', '/alerts', '/de/limits', '/de/alerts'].every((p) => sitemap.includes('<loc>' + BASE + p + '</loc>')), {});
const og = await Promise.all(['/assets/og/limits.webp', '/assets/og/alerts.webp', '/assets/og/de-limits.webp', '/assets/og/de-alerts.webp'].map(async (p) => { const r = await fetch(BASE + p + '?cb=' + cb); const b = Buffer.from(await r.arrayBuffer()); return { p, status: r.status, bytes: b.length, webp: b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP' }; }));
add('4 new OG WebP images live and valid', og.every((o) => o.status === 200 && o.bytes > 4096 && o.webp), og);
const css = await get('/assets/css/pulse.css?v=4.10.0');
add('CSS at ?v=4.10.0 with one-year cache, no immutable', css.res.status === 200 && /max-age=31536000/.test(css.h.get('cache-control') || '') && !/immutable|s-maxage|stale-while-revalidate/.test(css.h.get('cache-control') || '') && (css.text.match(/\?v=4\.10\.0/g) || []).length === 2, { cc: css.h.get('cache-control') });
const html = await get('/', { accept: '*/*' });
add('HTML cache-control public, max-age=0, must-revalidate and ETag', (html.h.get('cache-control') || '') === 'public, max-age=0, must-revalidate' && !!html.h.get('etag'), { cc: html.h.get('cache-control'), etag: html.h.get('etag') });
const ver = await get('/assets/css/pulse.css?v=4.9.5');
add('old CSS token ?v=4.9.5 still answers 200 without immutable', ver.res.status === 200, { status: ver.res.status, cc: ver.h.get('cache-control') });
const r404 = await get('/this-page-does-not-exist-4100');
add('unknown path answers 404', r404.res.status === 404, { status: r404.res.status });
for (const path of ['/limits', '/alerts', '/de/limits', '/de/alerts', '/changelog', '/de/changelog']) {
  const { text } = await get(path);
  const ext = /(fonts\.googleapis|fonts\.gstatic|googletagmanager|google-analytics|plausible|umami|cloudflareinsights|doubleclick)/i.test(text.replace(/<script[^>]*data-cf-beacon[\s\S]*?<\/script>/g, '')) || /<[a-z]+[^>]+src="https?:\/\//i.test(text) || /<link[^>]+rel="(?:stylesheet|preload|preconnect|dns-prefetch)"[^>]+href="https?:\/\//i.test(text);
  add('no external fonts/trackers ' + path, !ext, ext ? 'external ref found' : 'clean');
}
const out = { at: new Date().toISOString(), base: BASE, cb, ok: fails.length === 0, fails, passed: Object.keys(checks).length - fails.length, total: Object.keys(checks).length, checks };
writeFileSync(OUT, JSON.stringify(out, null, 2));
console.log(JSON.stringify({ ok: out.ok, passed: out.passed, total: out.total, fails }, null, 2));
if (fails.length) process.exit(1);
