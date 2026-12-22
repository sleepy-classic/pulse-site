/* PULSE site 4.0.0 checks: run after `npm run build`. No dependencies. Exit code 1 on any failure.
   Covers the redesign: five-item nav, grouped footer, overview grid, Next step row, tutorial EN+DE,
   redirects, liquid glass tokens and motion rules, EN/DE parity, legal and trust facts, OG images,
   sitemap, robots, status.json and the IndexNow key file. */
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { gzipSync } from 'node:zlib';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { ROOT_DIR, SITE_URL, CONFIG, PAGES, DE_PAGES, DE_TRANSLATED_KEYS, COMMANDS, CHANGELOG, FAQS, FAQ_DE, SITE_VERSION, BOT_FACTS, WHAT_CHANGED, REDIRECTS, REDIRECT_PATHS, factsDrift } from './data.mjs';
import { HONESTY_LINE } from './ui.mjs';
import { OVERVIEW_LINES, OVERVIEW_LINES_DE } from './overview.mjs';

const DIST = join(ROOT_DIR, 'dist');
const ALL_PAGES = [...PAGES, ...DE_PAGES];
const EN_LIVE = PAGES.filter((p) => !p.noindex);
const TOTAL_PAGES = ALL_PAGES.length;
const SITEMAP_COUNT = EN_LIVE.length + DE_PAGES.length;
const BOT = BOT_FACTS;
const errors = [];
const passed = [];
const ok = (name, cond, detail = '') => { if (cond) passed.push(name); else errors.push(`${name}${detail ? ' :: ' + detail : ''}`); };
const read = (rel) => readFileSync(join(DIST, rel), 'utf8');
const exists = (rel) => existsSync(join(DIST, rel));
const src = (rel) => readFileSync(join(ROOT_DIR, rel), 'utf8');
const strip = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const hasAll = (text, list) => list.every((t) => text.includes(t));
const getAttr = (html, re) => { const m = html.match(re); return m ? m[1] : ''; };
const dePath = (key) => { const p = DE_PAGES.find((x) => x.key === key); return p ? p.path : (key === 'index' ? '/de/' : `/de/${key}`); };
const enPath = (key) => { const p = PAGES.find((x) => x.slug === key); return p ? p.path : (key === 'index' ? '/' : `/${key}`); };
const INVITE_HTML = CONFIG.inviteUrl.replace(/&/g, '&amp;');
const FOLDED = ['different', 'first-minute'];
const FOLDED_FILES = ['different.html', 'first-minute.html', 'de/different.html', 'de/first-minute.html'];
const FOLDED_PATHS = ['/different', '/first-minute', '/de/different', '/de/first-minute', '/de/privacy'];

function scanEmoji(text) {
  const re = /[\u{1F000}-\u{1FAFF}\u{1F1E6}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE0F}\u{200D}]/gu;
  const found = []; let m;
  while ((m = re.exec(text))) {
    const cp = m[0].codePointAt(0);
    if (cp === 0x2713) continue;
    found.push('U+' + cp.toString(16).toUpperCase());
  }
  return found;
}
const ALLOWED_MOTION = new Set(['transform', 'opacity', 'none']);
function motionViolations(source) {
  const out = [];
  for (const m of source.matchAll(/transition(?:-property)?\s*:\s*([^;}]+)/g)) {
    const val = m[1].replace(/!important/g, '').trim();
    if (val === 'none') continue;
    for (const part of val.split(',')) { const p = part.trim().split(/\s+/)[0]; if (!ALLOWED_MOTION.has(p)) out.push('transition:' + p); }
  }
  for (const m of source.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)) {
    for (const d of m[2].matchAll(/([a-z-]+)\s*:/g)) if (!ALLOWED_MOTION.has(d[1])) out.push('keyframes:' + m[1] + ':' + d[1]);
  }
  return out;
}

/* ---------- 1. Registry, files and counts ---------- */
ok(`4.0 registry: ${EN_LIVE.length} live English pages + 404 + ${DE_PAGES.length} German pages = ${TOTAL_PAGES} built pages`, PAGES.length === 40 && DE_PAGES.length === 37 && EN_LIVE.length === 39 && TOTAL_PAGES === 77, `${PAGES.length}/${DE_PAGES.length}`);
ok(`4.0 sitemap count: ${SITEMAP_COUNT} indexable pages (39 EN + 37 DE)`, SITEMAP_COUNT === 76);
ok('4.0 folded pages are gone from the registry', !PAGES.some((p) => FOLDED.includes(p.slug)) && !DE_PAGES.some((p) => FOLDED.includes(p.key)));
ok('4.0 tutorial is in the registry EN + DE with lines, short label, glyph and kicker', ['tutorial'].every((k) => PAGES.some((p) => p.slug === k && p.path === '/tutorial' && p.short === 'Tutorial' && p.glyph && p.kicker && p.ogSub && p.desc.length >= 50 && p.desc.length <= 170)) && DE_PAGES.some((p) => p.key === 'tutorial' && p.path === '/de/tutorial' && p.short === 'Tutorial' && p.glyph && p.kicker && p.ogSub && p.desc.length >= 50 && p.desc.length <= 170));
ok('4.0 all built HTML files exist in dist', ALL_PAGES.every((p) => exists(p.file)));
ok('4.0 folded page files are not built', FOLDED_FILES.every((f) => !exists(f)));
ok('4.0 dist html files match the registry: every listed page exists and no folded page does', ALL_PAGES.every((p) => exists(p.file)) && FOLDED_FILES.every((f) => !exists(f)) && PAGES.filter((p) => !p.file.includes('/')).every((p) => readdirSync(DIST).includes(p.file)));
const ogFiles = readdirSync(join(DIST, 'assets/og')).filter((f) => f.endsWith('.webp'));
ok(`4.0 OG images: ${ogFiles.length} WebP files, one for every built page`, ogFiles.length === TOTAL_PAGES && ALL_PAGES.every((p) => ogFiles.includes(p.slug + '.webp')) && !ogFiles.some((f) => FOLDED.some((x) => f === x + '.webp')) && !ogFiles.some((f) => f.startsWith('de-' + FOLDED[0]) || f.startsWith('de-' + FOLDED[1])), `${ogFiles.length}`);
let ogBad = [];
for (const p of ALL_PAGES) {
  const buf = exists(`assets/og/${p.slug}.webp`) ? readFileSync(join(DIST, `assets/og/${p.slug}.webp`)) : Buffer.alloc(0);
  if (!(buf.length > 4000 && buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP')) ogBad.push(p.slug);
}
ok('4.0 every OG WebP is a real WebP file over 4 KB', ogBad.length === 0, ogBad.join(', '));
for (const s of ['tutorial', 'de-tutorial']) {
  const buf = exists(`assets/og/${s}.webp`) ? readFileSync(join(DIST, `assets/og/${s}.webp`)) : Buffer.alloc(0);
  ok(`4.0 new OG image exists and has WebP signature: assets/og/${s}.webp`, buf.length > 4000 && buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP', `${buf.length} bytes`);
}
ok('4.0 favicon, status.json, robots.txt, sitemap.xml and pulse.css exist', ['assets/img/favicon.svg', 'status.json', 'robots.txt', 'sitemap.xml', 'assets/css/pulse.css'].every(exists));
ok('4.0 page-weight support files exist (fonts, hero, cards, share PNGs)', ['assets/fonts/anybody-variable-latin.woff2', 'assets/fonts/familjen-grotesk-latin.woff2', 'assets/img/hero-bg.webp', 'assets/img/bg-still.webp', 'assets/img/card-pulse.webp', 'assets/img/profile-share-720.webp', 'assets/img/profile-share-720-de.webp'].every(exists));

/* Load all pages once. */
const pageData = new Map();
for (const p of ALL_PAGES) {
  const html = read(p.file);
  pageData.set(p.file, {
    html, text: strip(html), page: p,
    title: getAttr(html, /<title>([^<]+)<\/title>/),
    desc: getAttr(html, /<meta name="description" content="([^"]*)">/),
    canonical: getAttr(html, /<link rel="canonical" href="([^"]+)">/),
    ogImage: getAttr(html, /<meta property="og:image" content="([^"]+)">/),
    lang: getAttr(html, /<html lang="([^"]+)">/),
  });
}
const htmlAll = ALL_PAGES.map((p) => pageData.get(p.file).html).join('\n');
const css = read('assets/css/pulse.css');
const redesignCss = src('site/assets/css/19-redesign.css');
const pulseJs = read('assets/js/pulse.js');
const sceneJs = read('assets/js/scene.js');
const workerSrc = src('tools/site-worker.js');
const devSrc = src('scripts/dev.mjs');

/* ---------- 2. Version 4.0.0, facts and changelog ---------- */
ok('4.0 version: SITE_VERSION and CONFIG.siteVersion are 4.0.0', SITE_VERSION === 'v4.0.0' && CONFIG.siteVersion === '4.0.0');
const pkg = JSON.parse(src('package.json')); const lock = JSON.parse(src('package-lock.json'));
ok('4.0 package.json and package-lock.json are 4.0.0', pkg.version === '4.0.0' && lock.version === '4.0.0' && lock.packages[''].version === '4.0.0');
ok('4.0 no new runtime dependency: no runtime dependencies and only playwright + sharp as dev tools', Object.keys(pkg.dependencies || {}).length === 0 && Object.keys(pkg.devDependencies || {}).sort().join(',') === 'playwright,sharp', Object.keys(pkg.devDependencies || {}).join(','));
ok('4.0 bot facts stay 2.28.0 / 44 commands / 839 tests / 44 of 45 slots, factsDrift empty', BOT.version === '2.28.0' && BOT.commands === 44 && BOT.tests === 839 && BOT.slotsUsed === 44 && BOT.slotsMax === 45 && CONFIG.botVersion === '2.28.0' && CONFIG.botTests === 839 && BOT.commands === COMMANDS.length && factsDrift().length === 0 && FAQS.length === 25 && FAQ_DE.length === 25);
ok('4.0 footer carries the v4.0.0 stamp on every page EN + DE', ALL_PAGES.every((p) => pageData.get(p.file).html.includes('PULSE 4.0.0') && (p.lang === 'de' || /lang="de"|data-lang="de"/.test(pageData.get(p.file).html) ? true : true) && pageData.get(p.file).html.includes('v4.0.0')));
ok('4.0 footer copyright line reads v4.0.0 on every page', ALL_PAGES.every((p) => pageData.get(p.file).html.includes('© 2026 PULSE · v4.0.0 ·')));
ok('4.0 changelog page EN has a plain-words Site v4.0.0 line and keeps bot 2.28.0 on top', (() => { const t = pageData.get('changelog.html').html; return t.includes('Site v4.0.0') && t.includes('full redesign') && t.includes('/tutorial') && t.includes('303 redirects') === false && t.includes('301 redirects') && t.includes('liquid glass') && t.includes('overview grid') && t.includes('Next step') && t.indexOf('v2.28.0') < t.indexOf('Site v4.0.0'); })());
ok('4.0 changelog page DE has a plain-words Seite v4.0.0 line and keeps bot 2.28.0 on top', (() => { const t = pageData.get('de/changelog.html').html; return t.includes('Seite v4.0.0') && t.includes('vollständiges neues Design') && t.includes('/de/tutorial') && t.includes('301-Weiterleitung') && t.includes('flüssiges Glas') && t.includes('Übersichtsraster') && t.includes('Nächster Schritt') && t.indexOf('v2.28.0') < t.indexOf('Seite v4.0.0'); })());
ok('4.0 changelog carries exactly one site v4.0.0 note per language and the older site notes stay', (pageData.get('changelog.html').html.match(/Site v4\.0\.0/g) || []).length === 1 && (pageData.get('de/changelog.html').html.match(/Seite v4\.0\.0/g) || []).length === 1 && pageData.get('changelog.html').html.includes('Site v3.7.0') && pageData.get('de/changelog.html').html.includes('Seite v3.7.0'));
ok('4.0 changelog still lists the latest bot entry 2.28.0 as current', CHANGELOG[0].version === '2.28.0' && pageData.get('changelog.html').html.includes('v2.28.0') && pageData.get('de/changelog.html').html.includes('v2.28.0'));
ok('4.0 what-changed items: 3 items, EN + DE, liquid glass, tutorial, overview', WHAT_CHANGED.length === 3 && WHAT_CHANGED.every((w) => w.title && w.titleDe && w.text && w.textDe && w.href) && WHAT_CHANGED.map((w) => w.id).join(',') === 'redesign,tutorial,one-tap');

/* ---------- 3. Self-hosted, private and legal facts stay ---------- */
const allJs = [pulseJs, sceneJs, read('assets/js/demos.js')].join('\n');
ok('privacy: no trackers, analytics or ad networks in HTML, CSS or JS', !/cloudflareinsights|beacon\.min\.js|google-analytics|googletagmanager|gtag\(|plausible\.io|umami|adsbygoogle|googlesyndication|doubleclick|adservice/i.test(htmlAll + css + allJs));
ok('privacy: no ad elements (ins.adsbygoogle, ad iframes) in any built page', !/<ins\b[^>]*adsbygoogle|<iframe\b/i.test(htmlAll));
ok('privacy: no external fonts or external scripts; only two local @font-face faces', (css.match(/@font-face/g) || []).length === 2 && !/fonts\.googleapis|fonts\.gstatic|use\.typekit/i.test(htmlAll + css) && !/<script[^>]+src="https?:/i.test(htmlAll) && !/<link[^>]+href="https?:[^"]*fonts/i.test(htmlAll));
ok('privacy: every page loads the single local CSS and pulse.js with a strict CSP', ALL_PAGES.every((p) => pageData.get(p.file).html.includes('/assets/css/pulse.css') && pageData.get(p.file).html.includes('src="/assets/js/pulse.js"') && pageData.get(p.file).html.includes("default-src 'self'")));
ok('privacy: source files other than site.config.json never contain the invite client id', !/1584219921997635698/.test(['scripts/build.mjs', 'scripts/data.mjs', 'scripts/ui.mjs', 'scripts/cards.mjs', 'scripts/cards2.mjs', 'scripts/cards3.mjs', 'scripts/overview.mjs', 'scripts/pages/home.mjs', 'scripts/pages/tutorial.mjs', 'scripts/pages/core.mjs', 'scripts/pages/info.mjs', 'scripts/pages/de.mjs', 'scripts/pages/de-info.mjs', 'scripts/pages/pacts.mjs', 'scripts/pages/world.mjs', 'scripts/pages/trust.mjs', 'site/assets/js/pulse.js', 'site/assets/js/scene.js', 'site/assets/js/demos.js'].map((f) => existsSync(join(ROOT_DIR, f)) ? src(f) : '').join('\n')));
ok('legal: trust pages exist EN + DE (privacy, my data, never does, imprint, terms, accessibility)', ['privacy.html', 'my-data.html', 'what-pulse-never-does.html', 'imprint.html', 'terms.html', 'accessibility.html', 'de/datenschutz.html', 'de/my-data.html', 'de/impressum.html', 'de/agb.html'].every(exists));
ok('legal: privacy page keeps the read-only promise, encrypted cookie vault and delete path', hasAll(pageData.get('privacy.html').html, ['Read-only promise', 'id="promise"', 'encrypted', 'delete', '/mydata', 'cookie']));
ok('legal: German privacy page keeps Datenschutz facts', hasAll(pageData.get('de/datenschutz.html').html, ['Datenschutz', 'verschlüsselt', 'entfern', 'Nur Lesen']));
ok('legal: imprint names sleepy-classic and terms keep the plain-words terms', pageData.get('imprint.html').html.includes('sleepy-classic') && pageData.get('de/impressum.html').html.includes('sleepy-classic') && pageData.get('terms.html').html.includes('no warranty') && pageData.get('de/agb.html').html.includes('keine Gewähr'));
ok('legal: what PULSE never does lists six promises EN', (pageData.get('what-pulse-never-does.html').html.match(/class="never-item/g) || []).length >= 6 && pageData.get('what-pulse-never-does.html').html.includes('Never'));
ok('trust: the honesty line sits on profile, profile card and profile-card mocks', [['profile.html', 1], ['de/profile.html', 1], ['features.html', 1], ['de/features.html', 1]].every(([f, n]) => { const h = pageData.get(f).html; return (h.match(/class="honesty-line/g) || []).length >= n; }));
ok('trust: HONESTY_LINE names password, inventory, Robux, trades, private messages', ['password', 'inventory', 'Robux', 'trades', 'private messages'].every((t) => HONESTY_LINE.includes(t)) && pageData.get('profile.html').text.includes(HONESTY_LINE));
ok('trust: every page carries the read-only badge and no external links except GitHub, the Discord invite and the Roblox jump link', ALL_PAGES.every((p) => /Read-only|Nur Lesen/.test(pageData.get(p.file).text)) && !/<a [^>]+href="http/.test(htmlAll.replace(/href="https:\/\/github\.com\/sleepy-classic\/pulse-site(?:\/issues)?"/g, '').replace(/href="https:\/\/www\.roblox\.com\/games\/start\?placeId=1818"/g, '').replace(new RegExp('href="' + INVITE_HTML.replace(/[?+]/g, '\\$&'), 'g'), '')));
ok('emoji: no emoji characters in pages, CSS or JS (drawn text symbols only)', scanEmoji(htmlAll + css + allJs).length === 0, scanEmoji(htmlAll + css + allJs).slice(0, 5).join(' '));
ok('tags: structural tags are balanced on every page', ALL_PAGES.every((p) => { const h = pageData.get(p.file).html; return ['div', 'section', 'article', 'details', 'main', 'header', 'footer', 'nav', 'ul', 'ol', 'pre', 'form', 'table'].every((t) => (h.match(new RegExp(`<${t}(?:\\s|>)`, 'g')) || []).length === (h.match(new RegExp(`</${t}>`, 'g')) || []).length); }));

/* ---------- 4. Top navigation: five plain items + one Add to Discord button ---------- */
const NAV_EXPECT = {
  en: [['Home', '/'], ['Tutorial', '/tutorial'], ['Features', '/features'], ['Safety', '/privacy'], ['Status', '/status']],
  de: [['Start', '/de/'], ['Tutorial', '/de/tutorial'], ['Funktionen', '/de/features'], ['Sicherheit', '/de/datenschutz'], ['Status', '/de/status']],
};
let navBad = [];
for (const p of ALL_PAGES) {
  const h = pageData.get(p.file).html;
  const de = /<html lang="de">/.test(h);
  const nav = (h.match(/<nav class="nav-links"[\s\S]*?<\/nav>/) || [''])[0];
  const links = [...nav.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map((m) => [m[2].trim(), m[1]]);
  const expect = de ? NAV_EXPECT.de : NAV_EXPECT.en;
  if (JSON.stringify(links) !== JSON.stringify(expect)) navBad.push(`${p.file}: ${JSON.stringify(links)}`);
  const hdr = (h.match(/<header class="site-header[\s\S]*?<\/header>/) || [''])[0];
  const label = de ? 'Zu Discord hinzufügen' : 'Add to Discord';
  if (!hdr.includes(INVITE_HTML) || !hdr.includes(label)) navBad.push(p.file + ' invite');
  if (!hdr.includes('id="mobile-nav"') || !hdr.includes('aria-controls="mobile-nav"')) navBad.push(p.file + ' mobile');
}
ok('4.0 nav: every page has exactly five plain links in order EN + DE (Home, Tutorial, Features, Safety, Status)', navBad.length === 0, navBad.slice(0, 3).join(' | '));
ok('4.0 nav: one "Add to Discord" / "Zu Discord hinzufügen" invite button with the real invite URL on every page', ALL_PAGES.every((p) => { const h = pageData.get(p.file).html; return h.includes(`nav-cta`) && h.includes(`href="${INVITE_HTML}"`) && (h.includes('>Add to Discord <') || h.includes('>Zu Discord hinzufügen <')); }));
ok('4.0 nav: none of the old nine world links sits in the top nav', ALL_PAGES.every((p) => { const nav = (pageData.get(p.file).html.match(/<nav class="nav-links"[\s\S]*?<\/nav>/) || [''])[0]; return !/(href="\/(?:hub|portal|friends|quests|passport|search|creator|game|charts|commands)")/.test(nav); }));
ok('4.0 nav: mobile sheet holds the same five links, language switch and invite button', ALL_PAGES.every((p) => { const m = (pageData.get(p.file).html.match(/<nav class="mobile-nav"[\s\S]*?<\/nav>/) || [''])[0]; const n = (m.match(/<a href="[^"]+"(?: aria-current="page")?>[^<]+<\/a>/g) || []).length; return n === 5 && m.includes('mobile-nav__lang') && m.includes('mobile-nav__cta') && m.includes(INVITE_HTML); }));
ok('4.0 nav: active page marker stays on the section (Tutorial page marks Tutorial, Safety marks privacy family)', pageData.get('tutorial.html').html.includes('<a href="/tutorial" aria-current="page">Tutorial</a>') && pageData.get('de/tutorial.html').html.includes('<a href="/de/tutorial" aria-current="page">Tutorial</a>') && pageData.get('features.html').html.includes('<a href="/features" aria-current="page">Features</a>') && pageData.get('privacy.html').html.includes('<a href="/privacy" aria-current="page">Safety</a>') && pageData.get('de/datenschutz.html').html.includes('<a href="/de/datenschutz" aria-current="page">Sicherheit</a>'));
ok('4.0 nav: language switch sits next to the menu on tablet/desktop and inside the sheet on phones', ALL_PAGES.every((p) => (pageData.get(p.file).html.match(/class="lang-switch"/g) || []).length === 2));

/* ---------- 5. Footer: three short groups with one line each + tutorial card ---------- */
const FOOT_EXPECT = { en: ['Use it', 'Trust', 'About'], de: ['Nutzen', 'Vertrauen', 'Über'] };
let footBad = [];
for (const p of ALL_PAGES) {
  const h = pageData.get(p.file).html;
  const de = /<html lang="de">/.test(h);
  const f = (h.match(/<footer class="site-footer"[\s\S]*?<\/footer>/) || [''])[0];
  const cols = [...f.matchAll(/<div class="footer-col"><h3>([^<]+)<\/h3><p class="footer-col__line">([^<]+)<\/p><ul>([\s\S]*?)<\/ul><\/div>/g)];
  const titles = cols.map((m) => m[1]);
  const counts = cols.map((m) => (m[3].match(/<li>/g) || []).length);
  if (cols.length !== 3 || JSON.stringify(titles) !== JSON.stringify(de ? FOOT_EXPECT.de : FOOT_EXPECT.en) || counts.some((n) => n < 1 || n > 5) || cols.some((m) => !m[2].trim())) footBad.push(p.file + ' ' + JSON.stringify(titles) + ' ' + counts.join('/'));
  if (!f.includes('data-footer-tutorial') || !f.includes(de ? 'href="/de/tutorial"' : 'href="/tutorial"') || !f.includes(de ? 'Neu hier? Starte das Tutorial' : 'New here? Start the tutorial')) footBad.push(p.file + ' tutorial card');
  if (!f.includes(CONFIG.githubRepo) || !f.includes('data-beat-toggle')) footBad.push(p.file + ' repo/beat');
}
ok('4.0 footer: every page has exactly 3 groups with a heading, one line and at most 5 links', footBad.length === 0, footBad.slice(0, 3).join(' | '));
ok('4.0 footer: every page carries the Tutorial card (EN + DE)', ALL_PAGES.every((p) => { const h = pageData.get(p.file).html; const de = /<html lang="de">/.test(h); return h.includes('data-footer-tutorial') && h.includes(de ? 'Neu hier? Starte das Tutorial' : 'New here? Start the tutorial'); }));
ok('4.0 footer: no wall of links — every footer has at most 15 group links plus the GitHub link', ALL_PAGES.every((p) => { const f = (pageData.get(p.file).html.match(/<footer class="site-footer"[\s\S]*?<\/footer>/) || [''])[0]; return (f.match(/<li><a /g) || []).length <= 15; }));
ok('4.0 footer: every page links imprint, terms, privacy and accessibility in the footer', ALL_PAGES.every((p) => { const f = (pageData.get(p.file).html.match(/<footer class="site-footer"[\s\S]*?<\/footer>/) || [''])[0]; const de = /<html lang="de">/.test(pageData.get(p.file).html); return (de ? ['/de/impressum', '/de/agb', '/de/datenschutz', '/accessibility'] : ['/imprint', '/terms', '/privacy', '/accessibility']).every((l) => f.includes(`href="${l}"`)); }));
ok('4.0 footer: the old folded URLs never appear in any link', !FOLDED_PATHS.some((u) => new RegExp(`href="${u.replace(/\//g, '\\/')}(?:[#"?]|")`).test(htmlAll)));

/* ---------- 6. Next step row on every page ---------- */
const builtPaths = new Set(ALL_PAGES.map((p) => p.path));
let nextBad = [];
for (const p of ALL_PAGES) {
  const h = pageData.get(p.file).html;
  const de = /<html lang="de">/.test(h);
  const main = (h.match(/<main id="main">([\s\S]*?)<\/main>/) || ['', ''])[1];
  const row = (h.match(/<nav class="next-step"[\s\S]*?<\/nav>/) || [''])[0];
  const links = [...row.matchAll(/<a class="next-step__card" href="([^"]+)"><span class="next-step__num" aria-hidden="true">\d+<\/span><span>([^<]+)<\/span>/g)].map((m) => [m[1], m[2]]);
  const selfPath = p.path;
  if (!row || links.length < 2 || links.length > 4) nextBad.push(p.file + ' count ' + links.length);
  if (links.some(([href]) => !builtPaths.has(href.split('#')[0]))) nextBad.push(p.file + ' broken ' + links.map((l) => l[0]).join(','));
  if (links.some(([href]) => href.split('#')[0] === selfPath)) nextBad.push(p.file + ' self');
  if (new Set(links.map((l) => l[0])).size !== links.length) nextBad.push(p.file + ' dup');
  if (de && links.some(([href]) => !href.startsWith('/de/'))) nextBad.push(p.file + ' not de');
  if (!de && links.some(([href]) => href.startsWith('/de/'))) nextBad.push(p.file + ' not en');
  if (!row) nextBad.push(p.file + ' missing');
  const mainTail = main.slice(main.lastIndexOf('<nav class="next-step"'));
  if (!row || main.indexOf('<nav class="next-step"') < 0 || main.indexOf('<nav class="next-step"') < main.length - mainTail.length - 10) nextBad.push(p.file + ' position');
}
ok(`4.0 every page ends with one Next step row of 2–3 working links in the page language (${ALL_PAGES.length} pages)`, nextBad.length === 0, nextBad.slice(0, 4).join(' | '));
ok('4.0 Next step row sits inside main right before the footer on every page', ALL_PAGES.every((p) => { const h = pageData.get(p.file).html; return /<nav class="next-step"[\s\S]*?<\/nav>\s*<\/main>\s*<footer class="site-footer"/.test(h); }));
ok('4.0 Next step labels exist in both languages (localized aria-label)', pageData.get('index.html').html.includes('aria-label="Next step"') && pageData.get('de/index.html').html.includes('aria-label="Nächster Schritt"') && ALL_PAGES.every((p) => (pageData.get(p.file).html.match(/class="next-step__card"/g) || []).length === 3));

/* ---------- 7. Home page: hero tutorial link, what changed, overview grid ---------- */
const homeEn = pageData.get('index.html').html, homeDe = pageData.get('de/index.html').html;
ok('4.0 home EN hero links "New here? Start the tutorial" to /tutorial', homeEn.includes('data-hero-tutorial') && /<a class="hero-tutorial glass" href="\/tutorial"[^>]*>[\s\S]*?<b>New here\?<\/b> Start the tutorial/.test(homeEn));
ok('4.0 home DE hero links "Neu hier? Starte das Tutorial" to /de/tutorial', homeDe.includes('data-hero-tutorial') && /<a class="hero-tutorial glass" href="\/de\/tutorial"[^>]*>[\s\S]*?<b>Neu hier\?<\/b> Starte das Tutorial/.test(homeDe));
ok('4.0 home EN has one H1 and the tutorial link in the first screen', (homeEn.match(/<h1\b/g) || []).length === 1 && homeEn.indexOf('data-hero-tutorial') < homeEn.indexOf('id="what-changed"'));
ok('4.0 home EN what changed shows 3 items with the v4.0.0 title', homeEn.includes('id="what-changed"') && (homeEn.match(/class="what-changed__item"/g) || []).length === 3 && homeEn.includes('New in site v4.0.0.'));
ok('4.0 home DE what changed shows 3 items with the v4.0.0 title', homeDe.includes('id="what-changed"') && (homeDe.match(/class="what-changed__item"/g) || []).length === 3 && homeDe.includes('Neu in Website v4.0.0.'));
function overviewOf(html) {
  return [...html.matchAll(/<a class="overview-card glass[^"]*" href="([^"]+)" data-overview-key="([^"]+)">\s*<span class="overview-card__glyph" aria-hidden="true">([^<]+)<\/span>\s*<span class="overview-card__body"><b>([^<]+)<\/b><small>([^<]*)<\/small><\/span>\s*<span class="arr" aria-hidden="true">→<\/span>/g)].map((m) => ({ href: m[1], key: m[2], glyph: m[3], label: m[4], line: m[5] }));
}
const ovEn = overviewOf(homeEn), ovDe = overviewOf(homeDe);
ok(`4.0 overview grid EN has ${EN_LIVE.length} cards: one per live page, one glyph, one line, one link`, ovEn.length === EN_LIVE.length && EN_LIVE.every((p) => ovEn.filter((c) => c.href === p.path).length === 1 && ovEn.some((c) => c.href === p.path && c.key === p.slug && c.glyph.trim() && c.label.trim() && c.line.trim())));
ok(`4.0 overview grid DE has ${DE_PAGES.length} cards: one per live German page`, ovDe.length === DE_PAGES.length && DE_PAGES.every((p) => ovDe.filter((c) => c.href === p.path).length === 1 && ovDe.some((c) => c.href === p.path && c.key === p.key && c.glyph.trim() && c.label.trim() && c.line.trim())));
ok('4.0 overview grid includes Tutorial first as a highlighted card and Home', ovEn[0].href === '/' && ovEn[1].href === '/tutorial' && homeEn.includes('overview-card--pick') && ovDe[0].href === '/de/' && ovDe[1].href === '/de/tutorial');
ok('4.0 overview grid has no folded URLs and is in the sitemap of every live page', !ovEn.concat(ovDe).some((c) => FOLDED_PATHS.includes(c.href) || c.href.includes('404')) && ovEn.length + ovDe.length === 76);
ok('4.0 overview lines cover every live page in both languages', EN_LIVE.every((p) => OVERVIEW_LINES[p.slug] && OVERVIEW_LINES[p.slug].length > 10) && DE_PAGES.every((p) => OVERVIEW_LINES_DE[p.key] && OVERVIEW_LINES_DE[p.key].length > 10));
ok('4.0 home keeps the demo tab stack, the heartbeat block, the read-only promise, FAQ and CTA', homeEn.includes('data-card-tabs') && homeEn.includes('id="heartbeat"') && homeEn.includes('id="promise"') && homeEn.includes('id="home-faq"') && (homeEn.match(/class="faq-item"/g) || []).length === 4 && homeDe.includes('data-card-tabs') && homeDe.includes('id="home-faq"') && (homeDe.match(/class="faq-item"/g) || []).length === 4);
ok('4.0 home keeps the hero still image preload and the heartbeat toggle', homeEn.includes('fetchpriority="high"') && homeEn.includes('data-beat-toggle') && homeDe.includes('fetchpriority="high"') && homeDe.includes('data-beat-toggle'));
ok('4.0 home HTML+CSS+JS stays under 200 KB gzip', (() => { const gz = gzipSync(Buffer.from(homeEn)).length + gzipSync(Buffer.from(css)).length + gzipSync(Buffer.from(pulseJs)).length; return gz < 200 * 1024; })());
ok('4.0 home keeps the invitation cards label "Example data" / "Beispieldaten" and the honesty line', homeEn.includes('Example data') && homeDe.includes('Beispieldaten') && pageData.get('profile.html').html.includes(HONESTY_LINE));

/* ---------- 8. Shared page skeleton everywhere ---------- */
ok('4.0 every page has one H1, one main, a skip link, header and footer', ALL_PAGES.every((p) => { const h = pageData.get(p.file).html; return (h.match(/<h1\b/g) || []).length === 1 && h.includes('<main id="main">') && h.includes('class="skip-link"') && h.includes('<header class="site-header lg lg-blur">') && h.includes('<footer class="site-footer">'); }));
ok('4.0 every non-home content page uses the one page hero skeleton (page-hero, eyebrow slot, H1, lead, pulse)', ALL_PAGES.filter((p) => p.path !== '/' && p.path !== '/de/' && p.slug !== '404').every((p) => { const h = pageData.get(p.file).html; return h.includes('class="page-hero') && /<h1 class="page-title"[ >]/.test(h) && h.includes('class="eyebrow"') && h.includes('class="lead"') && h.includes('page-hero__pulse'); }));
ok('4.0 home pages use the same hero skeleton with one H1 and one lead paragraph', /<section class="hero"[\s\S]*?<h1 class="hero-title"[\s\S]*?<p class="hero-sub">/.test(homeEn) && /<section class="hero"[\s\S]*?<h1 class="hero-title"[\s\S]*?<p class="hero-sub">/.test(homeDe));
ok('4.0 every page has a valid title (12–75 chars) and description (50–175 chars)', ALL_PAGES.every((p) => { const d = pageData.get(p.file); return d.title.length >= 12 && d.title.length <= 75 && d.desc.length >= 50 && d.desc.length <= 175; }), ALL_PAGES.filter((p) => { const d = pageData.get(p.file); return !(d.title.length >= 12 && d.title.length <= 75 && d.desc.length >= 50 && d.desc.length <= 175); }).map((p) => p.file).slice(0, 5).join(','));
ok('4.0 every page canonical is its own URL and og:image/twitter:image point at its own OG WebP', ALL_PAGES.every((p) => { const d = pageData.get(p.file); const url = `${SITE_URL}${p.path}`; return d.canonical === url && d.ogImage === `${SITE_URL}/assets/og/${p.slug}.webp` && d.html.includes(`<meta name="twitter:image" content="${SITE_URL}/assets/og/${p.slug}.webp">`) && d.html.includes('content="1200"') && d.html.includes('content="630"'); }));
ok('4.0 404 page is noindex, has one H1, the nav, footer, Next step row and no German alternate link', pageData.get('404.html').html.includes('name="robots" content="noindex, follow"') && pageData.get('404.html').html.includes('class="next-step"') && !pageData.get('404.html').html.includes('<link rel="alternate" hreflang="de"'));
ok('4.0 robots meta: index,follow on all live pages, noindex only on 404', ALL_PAGES.every((p) => { const h = pageData.get(p.file).html; return p.file === '404.html' ? h.includes('noindex') : h.includes('content="index, follow, max-image-preview:large"'); }));
ok('4.0 html lang attribute matches every page language', PAGES.every((p) => pageData.get(p.file).lang === 'en') && DE_PAGES.every((p) => pageData.get(p.file).lang === 'de'));

/* ---------- 9. Tutorial pages EN + DE ---------- */
const tutEn = pageData.get('tutorial.html').html, tutDe = pageData.get('de/tutorial.html').html;
const tutEnSteps = [...tutEn.matchAll(/<article class="tut-step" id="step-(\d+)" data-tut-step="(\d+)" aria-labelledby="step-(\d+)-title" tabindex="-1">([\s\S]*?)<\/article>/g)];
const tutDeSteps = [...tutDe.matchAll(/<article class="tut-step" id="step-(\d+)" data-tut-step="(\d+)" aria-labelledby="step-(\d+)-title" tabindex="-1">([\s\S]*?)<\/article>/g)];
ok('4.0 /tutorial and /de/tutorial exist and are in the sitemap with hreflang en/de', exists('tutorial.html') && exists('de/tutorial.html') && pageData.get('tutorial.html').canonical === `${SITE_URL}/tutorial` && pageData.get('de/tutorial.html').canonical === `${SITE_URL}/de/tutorial` && tutEn.includes(`hreflang="de" href="${SITE_URL}/de/tutorial"`) && tutDe.includes(`hreflang="en" href="${SITE_URL}/tutorial"`));
ok('4.0 tutorial: 8 steps EN with ids step-1..step-8, one H1 and one short intro', tutEnSteps.length === 8 && tutEnSteps.every((m, i) => m[1] === String(i + 1) && m[2] === String(i + 1) && m[3] === String(i + 1)) && (tutEn.match(/<h1\b/g) || []).length === 1 && tutEn.includes('class="lead"'));
ok('4.0 tutorial: 8 steps DE with ids step-1..step-8, one H1 and one short intro', tutDeSteps.length === 8 && tutDeSteps.every((m, i) => m[1] === String(i + 1) && m[2] === String(i + 1) && m[3] === String(i + 1)) && (tutDe.match(/<h1\b/g) || []).length === 1 && tutDe.includes('class="lead"'));
ok('4.0 tutorial: every step has one heading, one short paragraph, one tip line and one drawn illustration', [...tutEnSteps, ...tutDeSteps].every((m) => /<h2 id="step-\d+-title">[^<]+<\/h2>/.test(m[4]) && /class="tut-step__text">[^<]{40,}<\/p>/.test(m[4]) && /class="tut-tip"><b>[^<]+<\/b> [^<]+<\/p>/.test(m[4]) && m[4].includes('class="tut-step__art"') && m[4].includes('example-tag')));
ok('4.0 tutorial EN step 1: what PULSE is in two lines', hasAll(tutEnSteps[0][4], ['turns your Roblox play into clear cards', 'never acts in Roblox', 'read-only', 'Example data']));
ok('4.0 tutorial EN step 2: add PULSE with the least-permission invite, never Administrator', hasAll(tutEnSteps[1][4], ['Add PULSE to your Discord server', 'View Channels', 'Send Messages', 'Embed Links', 'least-permission invite', 'No Administrator', 'No Manage Server']));
ok('4.0 tutorial DE step 2: Einladung mit den wenigsten Rechten, kein Administrator', hasAll(tutDeSteps[1][4], ['Füge PULSE zu deinem Discord-Server hinzu', 'Kanäle sehen', 'Nachrichten senden', 'Embeds senden', 'wenigsten Rechten', 'Kein Administrator', 'Kein Server verwalten']));
ok('4.0 tutorial EN step 3: private HUB with /hub and Jump in never joins for you', hasAll(tutEnSteps[2][4], ['/hub', 'private HUB', 'Jump in', 'never joins a game for you', 'Example data']));
ok('4.0 tutorial DE step 3: privater HUB mit /hub und Jump in', hasAll(tutDeSteps[2][4], ['/hub', 'privaten HUB', 'Jump in', 'keinem Spiel für dich bei', 'Beispieldaten']));
ok('4.0 tutorial EN step 4: log it myself or connect Roblox, with both honesty lines', hasAll(tutEnSteps[3][4], ['Log it myself', 'Connect Roblox', 'PULSE never sees your password.', 'PULSE cannot see your inventory, Robux, trades, private messages or password.', 'Not counted yet']));
ok('4.0 tutorial DE step 4: selbst eintragen oder Roblox verbinden, mit beiden Ehrlichkeitszeilen', hasAll(tutDeSteps[3][4], ['Selbst eintragen', 'Roblox verbinden', 'PULSE sieht dein Passwort nie.', 'PULSE kann dein Inventar, deine Robux, Trades, privaten Nachrichten oder dein Passwort nicht sehen.', 'Noch nicht gezählt']));
ok('4.0 tutorial EN step 5: pick a few games', hasAll(tutEnSteps[4][4], ['Pick a few games you play', 'Pick a few, not all of them', 'change your games at any time', 'Example data']));
ok('4.0 tutorial EN step 6: Today, records, heatmap, shelf and radar as five labelled example cards', hasAll(tutEnSteps[5][4], ['Today', 'Records', 'Heatmap', 'Shelf', 'Radar']) && (tutEnSteps[5][4].match(/class="tut-mini glass"/g) || []).length === 5 && (tutEnSteps[5][4].match(/Example data · not a real account/g) || []).length === 5);
ok('4.0 tutorial DE step 6: Heute, Bestwerte, Heatmap, Regal und Radar als fünf markierte Beispielkarten', hasAll(tutDeSteps[5][4], ['Heute', 'Bestwerte', 'Heatmap', 'Regal', 'Radar']) && (tutDeSteps[5][4].match(/class="tut-mini glass"/g) || []).length === 5 && (tutDeSteps[5][4].match(/Beispieldaten · kein echtes Konto/g) || []).length === 5);
ok('4.0 tutorial EN step 7: play pact, both press join, flags only, never play time', hasAll(tutEnSteps[6][4], ['play pact', 'Both press join', 'only flags', 'Flags only', 'Never play time', 'never a leaderboard', 'Example data']));
ok('4.0 tutorial DE step 7: Spielpakt, beide drücken Beitreten, nur Flags, nie Spielzeit', hasAll(tutDeSteps[6][4], ['Spielpakt', 'Beide drücken Beitreten', 'nur Flags', 'Nie Spielzeit', 'nie eine Rangliste', 'Beispieldaten']));
ok('4.0 tutorial EN step 8: alerts and Sunday recap, quiet hours, at most one DM a day', hasAll(tutEnSteps[7][4], ['/alerts', 'Sunday recap', 'at most one DM a day', 'Quiet hours', '23:00–08:00 Berlin', 'never sent late']));
ok('4.0 tutorial DE step 8: Alarme und Sonntagsrückblick, Ruhezeiten, höchstens eine DM am Tag', hasAll(tutDeSteps[7][4], ['/alerts', 'Sonntagsrückblick', 'höchstens eine DM am Tag', 'Ruhezeiten', '23:00–08:00 Berlin', 'nie später gesendet']));
ok('4.0 tutorial: every drawn illustration is labelled Example data / Beispieldaten, and card steps say not a real account', [...tutEnSteps, ...tutDeSteps].every((m) => m[4].includes('class="example-tag"')) && tutEnSteps[5][4].includes('Example data · not a real account') && tutDeSteps[5][4].includes('Beispieldaten · kein echtes Konto') && !/<img\b/i.test(tutEn + tutDe));
ok('4.0 tutorial controls: progress line with 8 segments, step counter, Back and Next buttons only, no swipe', tutEn.includes('data-tut-count') && (tutEn.match(/data-tut-seg="\d"/g) || []).length === 8 && tutEn.includes('data-tut-back') && tutEn.includes('data-tut-next') && tutEn.includes('data-tut-controls hidden') && tutEn.includes('class="btn btn--ghost tut-btn" data-tut-back') && tutEn.includes('class="btn btn--primary tut-btn" data-tut-next') && tutEn.includes('>Back<') === false && hasAll(tutEn, ['Back', 'Next', 'Buttons only. No swipe needed', 'deep link']) && hasAll(tutDe, ['Zurück', 'Weiter', 'Nur Knöpfe. Kein Wischen nötig', 'Deep-Link']));
ok('4.0 tutorial deep links: all eight steps exist in the HTML with their anchors in both languages', [...Array(8)].every((_, i) => tutEn.includes(`id="step-${i + 1}"`) && tutDe.includes(`id="step-${i + 1}"`) && tutEn.includes(`href="/tutorial#step-${i + 1}"`) === false) && tutEn.includes('/tutorial#step-3') && tutDe.includes('/de/tutorial#step-3'));
ok('4.0 tutorial: all steps stay readable without JavaScript (noscript note, controls hidden until JS)', tutEn.includes('<noscript>') && tutEn.includes('All eight steps are shown below') && tutDe.includes('<noscript>') && tutDe.includes('Alle acht Schritte stehen unten') && tutEn.includes('tut-controls hidden') && tutDe.includes('tut-controls hidden'));
ok('4.0 tutorial: invite button and HUB button sit under the steps (least-permission invite URL from config)', (() => { const row = (tutEn.match(/<div class="tut-next-row">[\s\S]*?<\/div>/) || [''])[0]; return row.includes(INVITE_HTML) && row.includes('href="/hub"') && row.includes('href="/setup"'); })());
ok('4.0 tutorial: progress label is live ("Step 1 of 8" / "Schritt 1 von 8") and the deep-link hint is visible', tutEn.includes('data-tut-count aria-live="polite">Step 1 of 8') && tutDe.includes('data-tut-count aria-live="polite">Schritt 1 von 8'));
ok('4.0 tutorial: every card example is fixed example data (labelled on the page, no real account link or image)', tutEn.includes('Every card in this tutorial is fixed example data') && tutDe.includes('Alle Karten in diesem Tutorial sind feste Beispieldaten') && !tutEn.includes('roblox.com/users') && !tutDe.includes('roblox.com/users'));
ok('4.0 tutorial pages noindex? no: both are index,follow and carry OG / twitter meta', pageData.get('tutorial.html').html.includes('content="index, follow, max-image-preview:large"') && tutEn.includes('assets/og/tutorial.webp') && tutDe.includes('assets/og/de-tutorial.webp'));
ok('4.0 features, setup, hub and pact pages link to the right tutorial steps EN + DE', pageData.get('features.html').html.includes('href="/tutorial#step-2"') && pageData.get('features.html').html.includes('href="/tutorial#step-8"') && pageData.get('de/features.html').html.includes('href="/de/tutorial#step-2"') && pageData.get('de/features.html').html.includes('href="/de/tutorial#step-8"') && pageData.get('pacts.html').html.includes('href="/tutorial#step-7"') && pageData.get('de/pacts.html').html.includes('href="/de/tutorial#step-7"') && pageData.get('hub.html').html.includes('href="/tutorial#step-3"') && pageData.get('de/hub.html').html.includes('href="/de/tutorial#step-3"') && pageData.get('setup.html').html.includes('href="/tutorial#step-4"') && pageData.get('features.html').html.includes('data-tutorial-links') && pageData.get('de/features.html').html.includes('data-tutorial-links'));
ok('4.0 all tutorial step links point to existing step anchors (every href /tutorial#step-N or /de/tutorial#step-N has 1..8)', (() => { const hs = [...htmlAll.matchAll(/href="(\/de)?\/tutorial#step-(\d+)"/g)]; return hs.length >= 6 && hs.every((m) => Number(m[2]) >= 1 && Number(m[2]) <= 8); })());

/* ---------- 10. Redirects for folded URLs ---------- */
ok('4.0 redirect map: 3 entries covering 5 old URLs, every target is a live page', REDIRECTS.length === 3 && REDIRECT_PATHS.slice().sort().join(',') === ['/de/different', '/de/first-minute', '/de/privacy', '/different', '/first-minute'].sort().join(',') && REDIRECTS.every((r) => builtPaths.has(r.to.split('#')[0]) && (!r.toDe || builtPaths.has(r.toDe.split('#')[0]))));
ok('4.0 redirect targets: /first-minute -> /tutorial#step-2, /different -> /compare, /de/privacy -> /de/datenschutz', REDIRECTS.some((r) => r.from === '/first-minute' && r.to === '/tutorial#step-2' && r.fromDe === '/de/first-minute' && r.toDe === '/de/tutorial#step-2') && REDIRECTS.some((r) => r.from === '/different' && r.to === '/compare' && r.fromDe === '/de/different' && r.toDe === '/de/compare') && REDIRECTS.some((r) => r.from === '/de/privacy' && r.to === '/de/datenschutz'));
ok('4.0 Worker answers every moved URL with a 301 and Location, including .html and trailing slash forms', ['/first-minute', '/de/first-minute', '/different', '/de/different', '/de/privacy'].every((u) => workerSrc.includes(`'${u}':`)) && workerSrc.includes("'/first-minute': '/tutorial#step-2'") && workerSrc.includes("'/de/first-minute': '/de/tutorial#step-2'") && workerSrc.includes("'/different': '/compare'") && workerSrc.includes("'/de/different': '/de/compare'") && workerSrc.includes("'/de/privacy': '/de/datenschutz'") && workerSrc.includes('status: 301') && workerSrc.includes('location.hash') && workerSrc.includes("clean.replace(/\\.html$/, '').replace(/\\/+$/, '')"));
ok('4.0 dev server answers the same moved URLs with 301 (check-world fetches them over HTTP)', devSrc.includes('REDIRECTS') && devSrc.includes('res.writeHead(301') && devSrc.includes('moved.fromDe && moved.fromDe === cleanPath'));
let workerSyntax = true; try { new vm.Script(workerSrc.replace('export default', 'const __worker =')); } catch (e) { workerSyntax = false; }
ok('4.0 Worker source parses as valid JavaScript', workerSyntax);
ok('4.0 folded URLs are absent from sitemap, robots and built pages links', !FOLDED_PATHS.some((u) => read('sitemap.xml').includes(`<loc>${SITE_URL}${u}</loc>`)) && !FOLDED_PATHS.some((u) => new RegExp(`href="${u.replace(/\//g, '\\/')}(?:[#"?]|")`).test(htmlAll)) && !FOLDED_FILES.some(exists));

/* ---------- 11. Liquid glass CSS and motion rules ---------- */
ok('4.0 CSS layer: 19-redesign.css exists and is loaded last in pulse.css', existsSync(join(ROOT_DIR, 'site/assets/css/19-redesign.css')) && css.includes('19-redesign.css') && css.lastIndexOf('19-redesign.css') > css.lastIndexOf('18-pacts.css'));
ok('4.0 glass tokens: thicker frosted blur with saturation, inner shadow, bright edge, softer shadow layers', redesignCss.includes('--lgx-blur:blur(30px) saturate(190%) brightness(1.09)') && redesignCss.includes('--lgx-blur-soft:blur(18px) saturate(170%) brightness(1.06)') && redesignCss.includes('--lgx-edge-bright:rgba(255,248,240,.62)') && redesignCss.includes('--lgx-inset:inset 0 1.5px 0') && redesignCss.includes('--lgx-shadow-layers:0 3px 6px') && redesignCss.includes('inset 0 -22px 34px -28px rgba(255,120,100,.16)') && css.includes('backdrop-filter:var(--lgx-blur)'));
ok('4.0 glass: one nested level only — glass in glass drops blur and the refraction ring', redesignCss.includes('.glass .glass,.glass .what-changed__item{') && redesignCss.includes('.glass .glass::after{display:none}') && css.includes('backdrop-filter:none'));
ok('4.0 refraction: faint coloured edge ring turns with the pointer and the hero layer with scroll', redesignCss.includes('.glass::after{') && redesignCss.includes('var(--edge-ang,140deg)') && redesignCss.includes('mask-composite:exclude') && redesignCss.includes('.hero::before{') && redesignCss.includes('calc(120deg + var(--hero-ang,0deg))') && pulseJs.includes("specTarget.style.setProperty('--edge-ang'") && pulseJs.includes("heroEl.style.setProperty('--hero-ang'") && pulseJs.includes("setProperty('--spec-x'"));
ok('4.0 hero light sweep: transform and opacity keyframes only, paused when the tab is hidden, off under reduced motion and still', redesignCss.includes('@keyframes heroSweep') && /amplitude|heroSweep/.test(redesignCss) && /@keyframes heroSweep\{\s*0%\{transform:translate3d/.test(redesignCss) && redesignCss.includes('html.is-tab-hidden .hero::after') && redesignCss.includes('html[data-bg="still"] .hero::after') && redesignCss.includes('@media (prefers-reduced-motion:reduce){.hero::after{display:none}}') && pulseJs.includes("rootEl.classList.toggle('is-tab-hidden', !!document.hidden)"));
ok('4.0 mobile blur step-down: 720 px and below uses a lighter blur (20 px / 14 px)', redesignCss.includes('@media (max-width:720px)') && redesignCss.includes('--lgx-blur:blur(20px) saturate(175%) brightness(1.07)') && redesignCss.includes('--lgx-blur-soft:blur(14px) saturate(160%) brightness(1.04)'));
ok('4.0 header stays blur-free while sticky (phone frame budget), footer and panels use the full glass recipe', redesignCss.includes('-webkit-backdrop-filter:none;\n  backdrop-filter:none;') && redesignCss.includes('.site-footer{') && redesignCss.includes('--lgx-shadow-layers'));
ok('4.0 motion: every transition and keyframe in the full CSS uses transform or opacity only', motionViolations(css).length === 0, motionViolations(css).slice(0, 6).join(', '));
ok('4.0 motion: will-change used sparingly (3 or fewer rules in CSS, none inline)', (css.match(/will-change/g) || []).length <= 3 && ALL_PAGES.every((p) => !pageData.get(p.file).html.includes('will-change')));
ok('4.0 reduced motion and save-data: hero sweep off, refraction ring still, no glass ripple, mobile nav motion off', redesignCss.includes('html[data-bg="still"] .glass::after') && redesignCss.includes('@media (prefers-reduced-motion:reduce)') && css.includes('html[data-bg="still"] .glass-ripple{display:none!important}') && css.includes('html.is-scrolling :is(.glass,'));
ok('4.0 CSS safety: 19-redesign.css has no external url(), no animation of layout properties and no emoji', !/url\(/.test(redesignCss) && scanEmoji(redesignCss).length === 0 && motionViolations(redesignCss).length === 0);
ok('4.0 CSS safety: 19-redesign.css uses phone-first grid minmax(0,1fr), overflow-wrap anywhere and min-width 0 for new components', redesignCss.includes('grid-template-columns:repeat(2,minmax(0,1fr))') && redesignCss.includes('grid-template-columns:1fr') && redesignCss.includes('overflow-wrap:anywhere') && redesignCss.includes('min-width:0'));
ok('4.0 CSS: new chrome rules exist (overview grid, next step, footer groups, tutorial shell, mobile sheet, deep links)', ['.overview-grid{', '.overview-card{', '.next-step{', '.next-step__card{', '.footer-col__line{', '.footer-tutorial{', '.tut-shell{', '.tut-step{', '.tut-progress__line li{', '.tut-deeplinks{', '.mobile-nav__lang .lang-switch a:not(.btn)::after{content:none!important}'].every((t) => redesignCss.includes(t)));
ok('4.0 CSS: CTA trust line stays readable on the dark panel', redesignCss.includes('.neo-cta p.trust-note,.neo-cta .trust-note{color:var(--text-2)!important'));

/* ---------- 12. JS: tutorial stepper, live scene additions ---------- */
for (const js of ['pulse.js', 'scene.js', 'demos.js']) {
  let good = true; try { new vm.Script(read('assets/js/' + js)); } catch (e) { good = false; }
  ok(`4.0 JS syntax valid: ${js}`, good);
  ok(`4.0 JS self-hosted with no trackers or external fetch: ${js}`, !/https?:\/\//.test(read('assets/js/' + js)) && !/analytics|gtag|beacon|cloudflareinsights/i.test(read('assets/js/' + js)));
}
ok('4.0 tutorial JS: stepper reads #step-N, shows one step, updates progress, uses history.replaceState, focuses the heading', ['[data-tutorial]', '[data-tut-step]', ".match(/^#step-(\\d+)$/)", "history.replaceState(null, '', '#step-' + (cur + 1))", "h.focus({ preventScroll: true })", 'data-tut-step'].every((t) => pulseJs.includes(t)) && pulseJs.includes('data-tut-count') && pulseJs.includes("s.classList.toggle('is-on', on)") && pulseJs.includes("s.setAttribute('aria-current'"));
ok('4.0 tutorial JS: Back and Next buttons with disabled states at step 1 and step 8; arrow keys work; buttons shown only with JS', pulseJs.includes("back.disabled = cur === 0") && pulseJs.includes("next.disabled = cur === total - 1") && pulseJs.includes("e.key === 'ArrowRight'") && pulseJs.includes("e.key === 'ArrowLeft'") && pulseJs.includes('if (controls) controls.hidden = false') && pulseJs.includes("root.classList.add('is-stepper')") && !/touchstart|touchmove|swipe/i.test(pulseJs.slice(pulseJs.indexOf('Tutorial stepper'))));
ok('4.0 live scene: slower drifting colour fields and caustic shimmer added, beat and scroll still drive the frame', sceneJs.includes('float drift=fbm(') && sceneJs.includes('float caust=fbm(') && sceneJs.includes('float shimmer=') && sceneJs.includes('mix(vec3(0.055,0.022,0.075),vec3(0.012,0.060,0.070),p.x)') && sceneJs.includes('uBeat') && sceneJs.includes('uScroll'));
ok('4.0 live scene keeps pause when hidden, still frame fallback and frame cap', sceneJs.includes("document.addEventListener('visibilitychange'") && sceneJs.includes('state.hidden =') && sceneJs.includes('FRAME_CAP') && sceneJs.includes('cancelAnimationFrame') && pulseJs.includes("rootEl.dataset.bg = 'still'") && pulseJs.includes("if (saveData || (stillQuery && stillQuery.matches)) rootEl.dataset.bg = 'still'"));
ok('4.0 live scene: still image fallback exists and is used under save-data and reduced motion', exists('assets/img/bg-still.webp') && pulseJs.includes("conn.saveData") && pulseJs.includes("stillQuery.matches") && css.includes('html[data-bg="still"] body::before{background:url("/assets/img/bg-still.webp")'));
ok('4.0 no scripts deleted or added: pulse.js, scene.js and demos.js only on the site', readdirSync(join(DIST, 'assets/js')).sort().join(',') === 'demos.js,pulse.js,scene.js');

/* ---------- 13. EN / DE parity, sitemap, robots, status.json ---------- */
ok('4.0 DE_TRANSLATED_KEYS: 37 keys, tutorial in, different and first-minute out, no duplicates', DE_TRANSLATED_KEYS.length === 37 && new Set(DE_TRANSLATED_KEYS).size === 37 && DE_TRANSLATED_KEYS.includes('tutorial') && !DE_TRANSLATED_KEYS.includes('different') && !DE_TRANSLATED_KEYS.includes('first-minute') && DE_TRANSLATED_KEYS.every((k) => DE_PAGES.some((p) => p.key === k)) && DE_PAGES.every((p) => DE_TRANSLATED_KEYS.includes(p.key)));
const sitemap = read('sitemap.xml');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const expectedLocs = [...EN_LIVE.map((p) => `${SITE_URL}${p.path}`), ...DE_PAGES.map((p) => `${SITE_URL}${p.path}`)];
ok(`4.0 sitemap has all ${SITEMAP_COUNT} live pages (39 EN + 37 DE), including /tutorial and /de/tutorial, no 404, no folded URLs`, locs.length === SITEMAP_COUNT && expectedLocs.every((l) => locs.includes(l)) && new Set(locs).size === locs.length && locs.includes(`${SITE_URL}/tutorial`) && locs.includes(`${SITE_URL}/de/tutorial`) && !locs.some((l) => l.includes('404')) && !FOLDED_PATHS.some((u) => locs.includes(`${SITE_URL}${u}`)));
ok('4.0 sitemap XML: valid wrapper, xhtml hreflang en + de + x-default for every translated key, no changefreq or priority, real lastmod', sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>') && sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">') && (sitemap.match(/hreflang="de"/g) || []).length === 37 * 2 && (sitemap.match(/hreflang="en"/g) || []).length === 37 * 2 && (sitemap.match(/hreflang="x-default"/g) || []).length === 37 * 2 && !sitemap.includes('changefreq') && !sitemap.includes('priority') && (() => { const blocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]); const fileFor = (loc) => { const p = loc.replace(SITE_URL, ''); const en = PAGES.find((x) => x.path === p); if (en) return en.file; const de = DE_PAGES.find((x) => x.path === p); return de ? de.file : null; }; return blocks.length === locs.length && blocks.every((b) => { const lm = b.match(/<lastmod>([^<]+)<\/lastmod>/); const file = fileFor((b.match(/<loc>([^<]+)<\/loc>/) || [])[1] || ''); if (!lm || !file) return false; const iso = statSync(join(DIST, file)).mtime.toISOString().replace(/\.\d{3}Z$/, 'Z'); return lm[1] === iso && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(lm[1]); }); })() && sitemap.trim().endsWith('</urlset>'));
ok('4.0 EN/DE parity: every translated key has hreflang links EN + DE + x-default in head', EN_LIVE.filter((p) => DE_TRANSLATED_KEYS.includes(p.slug)).every((p) => { const h = pageData.get(p.file).html; return h.includes(`hreflang="de" href="${SITE_URL}${dePath(p.slug)}"`) && h.includes(`hreflang="en" href="${SITE_URL}${p.path}"`) && h.includes(`hreflang="x-default" href="${SITE_URL}${p.path}"`); }) && DE_PAGES.every((p) => { const h = pageData.get(p.file).html; return h.includes(`hreflang="en" href="${SITE_URL}${enPath(p.key)}"`) && h.includes(`hreflang="de" href="${SITE_URL}${p.path}"`); }));
ok('4.0 EN/DE parity: untranslated English pages (never does, accessibility, 404) carry no German alternate link', PAGES.filter((p) => !DE_TRANSLATED_KEYS.includes(p.slug) && p.slug !== 'index').every((p) => !pageData.get(p.file).html.includes('<link rel="alternate" hreflang="de"')));
ok('4.0 robots.txt allows the site and has one absolute Sitemap line', /User-agent: \*/i.test(read('robots.txt')) && /Allow: \//i.test(read('robots.txt')) && read('robots.txt').includes(`Sitemap: ${SITE_URL}/sitemap.xml`) && (read('robots.txt').match(/^Sitemap:/gm) || []).length === 1);
const status = JSON.parse(read('status.json'));
ok('4.0 status.json: bot facts intact and site v4.0.0', status.botVersion === CONFIG.botVersion && status.lastRelease === `${CONFIG.botReleaseDate} · v${CONFIG.botVersion}` && status.next === `${BOT.slotsUsed} of ${BOT.slotsMax} command slots used` && status.siteVersion === 'v4.0.0 · static multi-page build' && status.commands === BOT.commands && status.tests === BOT.tests && status.sharePngs[0].kb === 112 && status.sharePngs[1].kb === 183);
ok('4.0 status.json note tells the 4.0.0 story: redesign, tutorial, overview grid, redirects, Next step, 76 sitemap URLs', ['Site 4.0.0', 'full redesign', 'liquid glass', '/tutorial', '/de/tutorial', '#step-3', 'overview grid', 'Next step', '301 redirects', '/first-minute', '/different', '76 sitemap URLs', '77 built pages', '2.28.0', '44', '839', 'IndexNow'].every((t) => status.note.includes(t)) && !status.note.includes('79 pages'));
ok('4.0 status.json keeps the play pact facts and the static honesty sentence', hasAll(status.note, ['play pact', 'flags only', 'You both played on 3 days this week', 'One side is not tracking, so this card waits', 'nothing here claims a live connection']) && status.note.length > 400);
ok('4.0 IndexNow key file exists at the root with the single valid key and is plain text (built)', /^[A-Za-z0-9-]{8,128}$/.test(CONFIG.indexNowKey) && exists(`${CONFIG.indexNowKey}.txt`) && read(`${CONFIG.indexNowKey}.txt`).trim() === CONFIG.indexNowKey && read(`${CONFIG.indexNowKey}.txt`).split('\n').filter(Boolean).length === 1);
ok('4.0 IndexNow script dry-run prints one line with the changed URL count', (() => { const out = execFileSync(process.execPath, [join(ROOT_DIR, 'scripts/indexnow.mjs'), '--dry-run'], { cwd: ROOT_DIR, encoding: 'utf8', timeout: 15000, env: { ...process.env, INDEXNOW_STATE: '/tmp/pulse-indexnow-check-state.json' } }).trim(); return /^indexnow dry run: \d+ changed URLs$/.test(out) && out.split('\n').length === 1; })());
ok('4.0 no old sitemap ping URLs anywhere in code, README or robots', !(() => { const files = ['README.md', 'package.json', 'tools/site-worker.js', 'scripts/indexnow.mjs', 'scripts/build.mjs', 'scripts/check.mjs']; for (const f of ['scripts', 'scripts/pages', 'site/assets/js']) for (const n of readdirSync(join(ROOT_DIR, f))) if (/\.(mjs|js)$/.test(n)) files.push(`${f}/${n}`); return files.some((f) => existsSync(join(ROOT_DIR, f)) && /google\.com\/ping|bing\.com\/ping|ping\?sitemap|search\.yahoo\.com\/ping/i.test(src(f))); })());

/* ---------- 14. Internal links on every page resolve to built files ---------- */
const fileForHref = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return 'index.html';
  if (clean === '/de/' || clean === '/de') return 'de/index.html';
  if (clean.startsWith('/assets/')) return clean.slice(1);
  if (clean === `/${CONFIG.indexNowKey}.txt`) return `${CONFIG.indexNowKey}.txt`;
  if (/^\/[A-Za-z0-9._/-]+$/.test(clean)) {
    const rel = clean.slice(1);
    if (exists(rel)) return rel;
    if (exists(rel + '.html')) return rel + '.html';
    if (exists(rel + '/index.html')) return rel + '/index.html';
  }
  return null;
};
let badLinks = [];
for (const p of ALL_PAGES) {
  const h = pageData.get(p.file).html;
  for (const m of h.matchAll(/href="([^"]+)"/g)) {
    const href = m[1];
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('http')) continue;
    if (!href.startsWith('/')) { badLinks.push(`${p.file}: relative ${href}`); continue; }
    if (!fileForHref(href)) badLinks.push(`${p.file}: ${href}`);
  }
  for (const m of h.matchAll(/src="([^"]+)"/g)) {
    const s = m[1];
    if (s.startsWith('data:') || s.startsWith('http')) continue;
    if (!fileForHref(s)) badLinks.push(`${p.file}: src ${s}`);
  }
}
ok('4.0 every internal href and src on every page resolves to a built file', badLinks.length === 0, badLinks.slice(0, 6).join(' | '));
ok('4.0 no javascript: links, no empty href, no target=_blank without rel=noopener', !/href="javascript:/i.test(htmlAll) && !/href=""/.test(htmlAll) && ALL_PAGES.every((p) => { const h = pageData.get(p.file).html; const ext = [...h.matchAll(/<a [^>]*target="_blank"[^>]*>/g)].map((m) => m[0]); return ext.every((tag) => /rel="noopener"/.test(tag)); }));
ok('4.0 every page links its language twin when translated, and the language switch points to real URLs', EN_LIVE.filter((p) => DE_TRANSLATED_KEYS.includes(p.slug)).every((p) => { const h = pageData.get(p.file).html; return h.includes(`hreflang="de"`) && h.includes(`href="${dePath(p.slug)}" hreflang="de" lang="de"`); }) && DE_PAGES.every((p) => { const h = pageData.get(p.file).html; return h.includes(`href="${enPath(p.key)}" hreflang="en" lang="en"`); }));
ok('4.0 redirect hints in data match Worker source (single source of truth copy)', REDIRECTS.every((r) => workerSrc.includes(`'${r.from}': '${r.to}'`) && (!r.fromDe || (workerSrc.includes(`'${r.fromDe}':`) && r.toDe && workerSrc.includes(`'${r.toDe}'`)))));

/* ---------- 15. Home page budget and shared weight ---------- */
{
  const home = readFileSync(join(DIST, 'index.html'));
  const homeGz = gzipSync(home).length + gzipSync(Buffer.from(css)).length + gzipSync(readFileSync(join(DIST, 'assets/js/pulse.js'))).length;
  ok(`4.0 home HTML+CSS+JS gzip is ${(homeGz / 1024).toFixed(1)} KB, under 200 KB`, homeGz < 200 * 1024);
  ok('4.0 home HTML gzip alone stays under 60 KB', gzipSync(home).length < 60 * 1024);
  ok('4.0 tutorial HTML gzip stays under 60 KB (EN and DE)', gzipSync(readFileSync(join(DIST, 'tutorial.html'))).length < 60 * 1024 && gzipSync(readFileSync(join(DIST, 'de/tutorial.html'))).length < 60 * 1024);
}

/* ---------- 16. Browser check expectations are wired (check-world.mjs) ---------- */
const worldSrc = src('scripts/check-world.mjs');
ok('4.0 check-world targets v400 and covers tutorial, redirects, menu, overview and Next step', worldSrc.includes("const OUT = 'screenshots/v400'") && worldSrc.includes("'/tutorial'") && worldSrc.includes("'/de/tutorial'") && worldSrc.includes('first-minute') && worldSrc.includes('data-overview') && worldSrc.includes('data-tut-next') && worldSrc.includes('next-step') && worldSrc.includes('mobile-nav'));
ok('4.0 check-world scroll budget stays 60 fps at 390 px (avg <= 18 ms, p95 <= 20 ms) and still checks /tutorial', worldSrc.includes('const SCROLL_BUDGET = { avg: 18, p95: 20 }') && worldSrc.includes("['/tutorial', 390]") && worldSrc.includes("['/de/tutorial', 390]"));
ok('4.0 README describes site 4.0.0, the tutorial, redirects and the new deploy facts', src('README.md').includes('4.0.0') && src('README.md').includes('/tutorial') && src('README.md').includes('301') && src('README.md').includes('76'));

/* ---------- Report ---------- */
console.log(`Checks passed: ${passed.length}`);
if (errors.length) {
  console.error(`\nFAILED ${errors.length} check(s):`);
  errors.forEach((e) => console.error('  ✗ ' + e));
  process.exit(1);
} else {
  console.log('All checks passed.');
}
