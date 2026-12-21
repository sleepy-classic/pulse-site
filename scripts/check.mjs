/* PULSE site checks: run after `npm run build`. No dependencies. Exit code 1 on any failure. */
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { gzipSync } from 'node:zlib';
import vm from 'node:vm';
import { ROOT_DIR, SITE_URL, CONFIG, PAGES, DE_PAGES, DE_TRANSLATED_KEYS, COMMANDS, PLANNED_COMMANDS, CHANGELOG, ACHIEVEMENTS, FAQS, FAQ_DE, SITE_VERSION } from './data.mjs';

const DIST = join(ROOT_DIR, 'dist');
const ALL_PAGES = [...PAGES, ...DE_PAGES];
const errors = [];
const passed = [];
const info = [];
const ok = (name, cond, detail = '') => { if (cond) passed.push(name); else errors.push(`${name}${detail ? ' :: ' + detail : ''}`); };
const read = (rel) => readFileSync(join(DIST, rel), 'utf8');
const exists = (rel) => existsSync(join(DIST, rel));
const isDe = (p) => p.lang === 'de';
const enPathFor = (key) => (key === 'index' ? '/' : `/${key}`);
const dePathFor = (key) => (key === 'index' ? '/de/' : `/de/${key}`);

/* ---------- 1. File presence + WebP signatures ---------- */
ok('data: 15 English + 7 German pages in the registry', PAGES.length === 15 && DE_PAGES.length === 7);
ok('dist has all 22 HTML pages', ALL_PAGES.every((p) => exists(p.file)), ALL_PAGES.filter((p) => !exists(p.file)).map((p) => p.file).join(', '));
for (const p of ALL_PAGES) {
  const f = `assets/og/${p.slug}.webp`;
  const good = exists(f) && readFileSync(join(DIST, f)).subarray(0, 4).toString() === 'RIFF' && readFileSync(join(DIST, f)).subarray(8, 12).toString() === 'WEBP';
  ok(`OG WebP exists: ${f}`, good);
}
for (const name of ['card-pulse', 'card-timeline', 'card-heatmap', 'card-records', 'card-radar', 'card-profile', 'card-ask']) {
  const f = `assets/img/${name}.webp`;
  const good = exists(f) && readFileSync(join(DIST, f)).subarray(8, 12).toString() === 'WEBP';
  ok(`Card WebP exists: ${f}`, good);
}
ok('favicon.svg exists', exists('assets/img/favicon.svg'));
ok('status.json exists', exists('status.json'));
ok('robots.txt exists', exists('robots.txt'));
ok('sitemap.xml exists', exists('sitemap.xml'));
ok('pulse.css exists', exists('assets/css/pulse.css'));

/* ---------- 2. Per-page meta, head and content ---------- */
const pageData = new Map();
for (const p of ALL_PAGES) {
  const html = read(p.file);
  const attrs = (re) => { const m = html.match(re); return m ? m[1] : ''; };
  const title = attrs(/<title>([^<]+)<\/title>/);
  const desc = attrs(/<meta name="description" content="([^"]*)">/);
  const canonical = attrs(/<link rel="canonical" href="([^"]+)">/);
  const ogImage = attrs(/<meta property="og:image" content="([^"]+)">/);
  const ogW = attrs(/<meta property="og:image:width" content="([^"]+)">/);
  const ogH = attrs(/<meta property="og:image:height" content="([^"]+)">/);
  const twitter = attrs(/<meta name="twitter:card" content="([^"]+)">/);
  const robots = attrs(/<meta name="robots" content="([^"]+)">/);
  const lang = attrs(/<html lang="([^"]+)">/);
  const ogLocale = attrs(/<meta property="og:locale" content="([^"]+)">/);
  const csp = /<meta http-equiv="Content-Security-Policy" content="[^"]+">/.test(html);
  const viewport = /<meta name="viewport" content="width=device-width, initial-scale=1/.test(html);
  const theme = /<meta name="theme-color" content="#050B18">/.test(html);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
  const h1Text = h1s[0] ? h1s[0][1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
  const main = /<main id="main">/.test(html);
  const skip = /class="skip-link" href="#main"/.test(html);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const tag = p.slug;
  const de = isDe(p);
  const key = p.key || p.slug;
  const translated = DE_TRANSLATED_KEYS.includes(key);
  const exampleRe = de ? /beispieldaten/i : /example data/i;
  ok(`[${tag}] title present (15-80 chars)`, title.length >= 15 && title.length <= 80, `${title.length}: ${title}`);
  ok(`[${tag}] description present (50-170 chars)`, desc.length >= 50 && desc.length <= 170, `${desc.length}: ${desc}`);
  ok(`[${tag}] description labels example data`, exampleRe.test(desc));
  ok(`[${tag}] canonical matches site URL`, canonical === `${SITE_URL}${p.path}`, canonical);
  ok(`[${tag}] OG image URL + WebP file`, ogImage === `${SITE_URL}/assets/og/${p.slug}.webp` && exists(`assets/og/${p.slug}.webp`), ogImage);
  ok(`[${tag}] OG 1200x630 + twitter summary_large_image`, ogW === '1200' && ogH === '630' && twitter === 'summary_large_image');
  ok(`[${tag}] robots meta`, p.noindex ? /noindex/.test(robots) : /^index, follow/.test(robots), robots);
  ok(`[${tag}] html lang ${de ? 'de' : 'en'} + og locale + viewport + theme-color + CSP`, lang === (de ? 'de' : 'en') && ogLocale === (de ? 'de_DE' : 'en_US') && viewport && theme && csp, `${lang}/${ogLocale}`);
  ok(`[${tag}] exactly one h1`, h1s.length === 1, `found ${h1s.length}`);
  ok(`[${tag}] skip link + main#main`, main && skip);
  ok(`[${tag}] footer repo link + version ${SITE_VERSION}`, tag === '404' ? html.includes(`· ${SITE_VERSION} ·`) : (html.includes('github.com/sleepy-classic/pulse-site') && html.includes(`· ${SITE_VERSION} ·`)));
  ok(`[${tag}] real invite link present (from site.config.json)`, html.includes(`href="${CONFIG.inviteUrl.replace(/&/g, '&amp;')}"`));
  ok(`[${tag}] labels example data in the page`, exampleRe.test(html));
  ok(`[${tag}] no placeholder dialog or invite markers`, !/invite-dialog|data-invite-open|data-invite-close|Invite link placeholder|Invite link pending|YOUR_APPLICATION_ID|117760/.test(html));

  /* hreflang both ways for translated pairs, none for untranslated pages */
  if (translated) {
    const enUrl = `${SITE_URL}${enPathFor(key)}`;
    const deUrl = `${SITE_URL}${dePathFor(key)}`;
    ok(`[${tag}] hreflang en/de/x-default present both ways`,
      html.includes(`<link rel="alternate" hreflang="en" href="${enUrl}">`) &&
      html.includes(`<link rel="alternate" hreflang="de" href="${deUrl}">`) &&
      html.includes(`<link rel="alternate" hreflang="x-default" href="${enUrl}">`));
  } else {
    ok(`[${tag}] no hreflang alternates (not translated)`, !/rel="alternate" hreflang=/.test(html));
  }

  /* Language switch stays on the same page when a translation exists */
  const deSwitchTarget = translated ? dePathFor(key) : '/de/';
  if (de) {
    ok(`[${tag}] switch: DE is current, EN goes to the English page`,
      html.includes(`<a href="${enPathFor(key)}" hreflang="en" lang="en">EN</a>`) &&
      html.includes(`<a href="${dePathFor(key)}" hreflang="de" lang="de" aria-current="true">DE</a>`));
  } else {
    ok(`[${tag}] switch: EN is current, DE goes to ${deSwitchTarget}`,
      html.includes(`<a href="${enPathFor(key)}" hreflang="en" lang="en" aria-current="true">EN</a>`) &&
      html.includes(`<a href="${deSwitchTarget}" hreflang="de" lang="de">DE</a>`));
  }

  if (tag === 'index') {
    const words = h1Text.split(' ').filter((w) => /[A-Za-z0-9]/.test(w));
    ok('[index] headline is exactly 8 words', words.length === 8, `"${h1Text}" = ${words.length}`);
    ok('[index] hero contains 5-card live stack', ['panel-pulse', 'panel-timeline', 'panel-heatmap', 'panel-records', 'panel-radar'].every((id) => ids.has(id)));
    ok('[index] what PULSE asks for block next to Add button', ['What PULSE asks for', 'See channels', 'Post messages', 'Send embeds', 'No Administrator, no Manage Server, no Kick.'].every((t) => html.includes(t)));
    ok('[index] invite is a direct link and no dialog exists', html.includes('data-invite-open') === false && !ids.has('invite-dialog') && !/<dialog/.test(html));
  }
  if (tag === 'de-index') {
    ok('[de-index] German invite ask block next to Add button', ['Was PULSE braucht', 'Kanäle sehen', 'Nachrichten senden', 'Embeds senden', 'Kein Administrator, kein Server verwalten, kein Kick.'].every((t) => html.includes(t)));
    ok('[de-index] German hero has 5-card stack', ['panel-pulse', 'panel-timeline', 'panel-heatmap', 'panel-records', 'panel-radar'].every((id) => ids.has(id)));
  }
  pageData.set(p.file, { html, ids, title, desc, canonical, ogImage, robots, h1Text });
}

/* ---------- 3. Content checks across pages ---------- */
const cmdPage = pageData.get('commands.html').html;
for (const c of COMMANDS) ok(`[commands] live command card rendered: /${c.name}`, cmdPage.includes(`data-command="${c.name}"`));
ok('[commands] exactly 23 live command cards', (cmdPage.match(/data-command="/g) || []).length === 23, String((cmdPage.match(/data-command="/g) || []).length));
ok('[commands] new commands carry their one-line purpose', ['/records', '/achievements', '/goals', '/streak'].every((n) => cmdPage.includes(`>${n}</h2>`)));
ok('[commands] planned section lists only /radar', (cmdPage.match(/cmd-tile--planned/g) || []).length === 1 && cmdPage.includes('<h3>/radar</h3>') && !/cmd-tile--planned[^]*?\/records/.test(cmdPage.split('id="planned"')[1] || ''));
ok('[commands] copy examples and search present', ['command-search', 'Ctrl K', 'Copy example'].every((t) => cmdPage.includes(t)));
for (const p of ['playground.html', 'discover.html', 'compare.html', 'about.html', 'changelog.html', 'faq.html', 'setup.html', 'status.html', 'roadmap.html', 'privacy.html', 'features.html']) {
  ok(`[${p}] stays on bot 0.11.0 where it states a version`, !p.startsWith('de-') && read(p).includes('0.11.0'));
}
ok('[features] 23 live commands overview', (pageData.get('features.html').html.match(/class="cmd-tile"/g) || []).length === 23);
ok('[features] new feature blocks for records, achievements, goals, streaks', ['records', 'achievements', 'goals', 'streak'].every((id) => pageData.get('features.html').ids.has(id)) && ['/records', '/achievements', '/goals', '/streak'].every((n) => pageData.get('features.html').html.includes(`<h3 class="mt-12">${n}</h3>`)));
ok('[features] four new Pulse Glass 2 cards shown', ['/records: personal records with dates', '/achievements: 3 of 7 progress, 24 total', '/goals: 2h 10m left this week', '/streak: 14-day streak, 14-day mark row'].every((t) => pageData.get('features.html').html.includes(t)));
ok('[features] 24-badge catalogue stated', pageData.get('features.html').html.includes('24-badge catalogue'));
ok('[features] ascii panel counts 23 live commands', pageData.get('features.html').html.includes('23 live commands · 0 write calls · 1 allowlist · example data only'));
ok('[de-features] German feature blocks + cards', ['records', 'achievements', 'goals', 'streak'].every((id) => pageData.get('de/features.html').ids.has(id)) && pageData.get('de/features.html').html.includes('3 von 7 Fortschritt, 24 insgesamt') && pageData.get('de/features.html').html.includes('14-Tage-Reihe: 14 von 14 Tagen gezählt'));

/* Playground: card wall + five honest states + privacy notes */
const pg = pageData.get('playground.html').html;
ok('[playground] card wall has 7 full cards', ['pulse', 'timeline', 'digest', 'records', 'achievements', 'goals', 'streak'].every((id) => pg.includes(`data-wall="${id}"`) && pg.includes(`data-wall="${id}"`)) && (pg.match(/data-wall="/g) || []).length === 7);
ok('[playground] records board has a date under each record', ['Longest session', '14 Dec 2026', 'Best day', '6 Dec 2026', 'Best streak', '30 Nov 2026', 'Top game', 'Since 1 Nov 2026'].every((t) => pg.includes(t)));
ok('[playground] achievements card shows 3 of 7 progress and 24 total', pg.includes('3 of 7') && pg.includes('24 total'));
ok('[playground] goal card shows 2h 10m left this week', pg.includes('2h 10m') && pg.includes('left this week'));
ok('[playground] streak card has a 14-day mark row', pg.includes('14-day mark row: 14 of 14 days counted') && (pg.split('g-mark"').length - 1) >= 14);
ok('[playground] profile demo says friends only, example data + no live status on the site', /friends only, example data/i.test(pg) && /no live status on the site/i.test(pg));
ok('[playground] five card states with own copy', (pg.match(/data-state="/g) || []).length === 5 && ['FIRST DAY', 'ALL DONE', 'NOTHING FOUND', 'ERROR', 'LOADING'].every((t) => pg.includes(t)));
ok('[playground] each card state has its own sentence', ['first-day state', 'all-done state', 'nothing-found state', 'error state', 'loading state'].every((t) => pg.toLowerCase().includes(t)) && pg.includes('Play for 2 minutes or more, then finish the session.') && pg.includes('Every finished session is on the card and nothing is waiting to count.') && pg.includes('It says what it looked for instead of showing a fake zero.') && pg.includes('A failed read never becomes a zero or an old status.') && pg.includes('it changes to the error state with the reason in plain words.'));

/* Changelog + status */
const cl = pageData.get('changelog.html').html;
ok('[changelog] 0.11.0 entry lists all four new commands', cl.includes('v0.11.0') && ['/records', '/achievements', '/goals', '/streak'].every((n) => cl.includes(n)) && cl.includes('Current live version'));
ok('[changelog] site v2.0 note present', cl.includes('Site v2.0'));
const st = pageData.get('status.html').html;
ok('[status] static text shows 0.11.0 + 23 commands + /radar next + site v2.0', ['Version 0.11.0 is live', '23 slash commands live', '1.0: /radar', 'v2.0 · static multi-page build'].every((t) => st.includes(t)));

/* Invite + ask block on setup, English and German */
for (const [f, ask] of [['setup.html', 'What PULSE asks for'], ['de/setup.html', 'Was PULSE braucht']]) {
  const h = pageData.get(f).html;
  ok(`[${f}] invite panel: direct Add button + ask block + permissions 19456`, h.includes(ask) && h.includes('19456') && h.includes('No Administrator, no Manage Server, no Kick.') || h.includes('Kein Administrator, kein Server verwalten, kein Kick.'));
  ok(`[${f}] no invite template or old permission list`, !/Copy template|117760|Attach Files|Read Message History|inviteTemplate/.test(h));
}

/* Privacy rules */
for (const f of ['privacy.html', 'de/privacy.html']) {
  const h = pageData.get(f).html;
  const de = f.startsWith('de/');
  ok(`[${f}] states no real user data + no public now playing`, de ? (h.includes('Keine echten Nutzerdaten') && h.includes('Kein öffentliches „Spielt gerade“') && h.includes('Nur für Freunde, Beispieldaten')) : (h.includes('No real user data') && h.includes('No public “now playing”') && h.includes('Friends only, example data')));
}

/* FAQ counts + German pages */
ok('[faq] lists all 18 answers', (pageData.get('faq.html').html.match(/<details class="faq-item"/g) || []).length === FAQS.length && FAQS.length === 18);
ok('[de-faq] lists all 18 German answers', (pageData.get('de/faq.html').html.match(/<details class="faq-item"/g) || []).length === FAQ_DE.length && FAQ_DE.length === 18);
ok('[de-commands] all 23 commands in German with new command copy', (pageData.get('de/commands.html').html.match(/data-command="/g) || []).length === 23 && ['Deine persönlichen Bestwerte mit Datum', 'Abzeichen aus echten gezählten Sitzungen', 'Tages- und Wochenziele in einer Karte', 'Tage in Folge mit mindestens einer gezählten Sitzung'].every((t) => pageData.get('de/commands.html').html.includes(t)));
ok('[de-score] German calculator hook + bands', pageData.get('de/score.html').html.includes('id="score-calc" data-lang="de"') && ['Eine ruhige Woche bisher', 'Sehr aktive Spielwoche', 'Eine volle Spielwoche'].every((t) => pageData.get('de/score.html').html.includes(t)));
ok('[de-privacy] German rules + site section', ['Kauft nie.', 'Nie ein öffentliches „Spielt gerade“', 'Diese Website'].every((t) => pageData.get('de/privacy.html').html.includes(t)));
ok('[de-setup] German steps + permissions + cookie', ['Schritt 01', 'Schritt 03', 'Kanäle sehen · 1024', 'Warum braucht die Spielzeit ein Cookie?'].every((t) => pageData.get('de/setup.html').html.includes(t)));

/* ---------- 4. Internal links, anchors and assets ---------- */
const allLinks = [];
const linkErrors = [];
function resolveTarget(fromFile, pathPart) {
  let p = decodeURIComponent(pathPart);
  if (!p) return fromFile;
  if (!p.startsWith('/')) {
    const dir = dirname(fromFile);
    p = '/' + (dir === '.' ? '' : dir + '/') + p;
  }
  p = p.replace(/\/+/g, '/');
  const rel = p.replace(/^\//, '');
  const candidates = [];
  if (!rel) candidates.push('index.html');
  else if (rel.endsWith('/')) candidates.push(rel + 'index.html');
  else {
    candidates.push(rel);
    if (!extname(rel)) { candidates.push(rel + '.html'); candidates.push(rel + '/index.html'); }
  }
  return candidates.find((c) => exists(c) && statSync(join(DIST, c)).isFile()) || null;
}
for (const p of ALL_PAGES) {
  const d = pageData.get(p.file);
  const html = d.html;
  for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>/g)) {
    const href = m[1].replace(/&amp;/g, '&');
    if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      if (href.startsWith('http')) allLinks.push({ from: p.file, href, external: true });
      continue;
    }
    allLinks.push({ from: p.file, href });
    const [pathPart, hash] = href.split('#');
    const target = resolveTarget(p.file, pathPart);
    if (!target) { linkErrors.push(`${p.file} -> ${href} (file missing)`); continue; }
    if (hash) {
      const targetHtml = pageData.get(target)?.html ?? read(target);
      const targetIds = pageData.get(target)?.ids ?? new Set([...targetHtml.matchAll(/\bid="([^"]+)"/g)].map((x) => x[1]));
      if (!targetIds.has(hash)) linkErrors.push(`${p.file} -> ${href} (anchor #${hash} missing in ${target})`);
    }
  }
  for (const m of html.matchAll(/<(?:img|script|source|iframe)\b[^>]*\bsrc="([^"]+)"/g)) {
    const src = m[1];
    if (src.startsWith('http')) { linkErrors.push(`${p.file} uses external src ${src}`); continue; }
    const target = resolveTarget(p.file, src.split('?')[0]);
    if (!target) linkErrors.push(`${p.file} -> src ${src} (missing)`);
  }
  for (const m of html.matchAll(/<link\b[^>]*\bhref="([^"]+)"/g)) {
    if (/rel="(canonical|alternate)"/.test(m[0])) continue;
    const href = m[1];
    if (href.startsWith('http')) { linkErrors.push(`${p.file} uses external link rel ${href}`); continue; }
    const target = resolveTarget(p.file, href.split('?')[0]);
    if (!target) linkErrors.push(`${p.file} -> link ${href} (missing)`);
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const src = (tag.match(/\bsrc="([^"]+)"/) || [])[1] || '';
    if (!/\balt="[^"]+"/.test(tag)) linkErrors.push(`${p.file} <img> missing alt: ${src}`);
    if (src.startsWith('/assets/img/') && !src.endsWith('.webp')) linkErrors.push(`${p.file} img not WebP: ${src}`);
  }
}
ok('all internal links, anchors, images, scripts and styles resolve', linkErrors.length === 0, linkErrors.slice(0, 12).join(' | '));
ok('no external src/link resources (scripts, styles, fonts, images)', !linkErrors.some((e) => /external/.test(e)), linkErrors.filter((e) => /external/.test(e)).slice(0, 4).join(' | '));
info.push(`${allLinks.length} links checked (${allLinks.filter((l) => l.external).length} external anchors)`);

/* ---------- 5. CSS, JS, fonts, trackers ---------- */
const css = read('assets/css/pulse.css');
const cssUrls = [...css.matchAll(/url\((["']?)([^)"']+)\1\)/g)].map((m) => m[2]).filter((u) => !u.startsWith('data:'));
ok('CSS has no external url() or @import', !/url\((["']?)https?:/i.test(css) && !/@import/i.test(css));
ok('CSS font URLs resolve locally', cssUrls.length === 3 && cssUrls.every((u) => u.startsWith('../fonts/')) && ['familjen-grotesk-latin.woff2', 'space-mono-400-latin.woff2', 'space-mono-700-latin.woff2'].every((f) => exists('assets/fonts/' + f)), cssUrls.join(', '));
for (const js of ['pulse.js', 'demos.js']) {
  const code = read('assets/js/' + js);
  let syntaxOk = true; try { new vm.Script(code); } catch (e) { syntaxOk = false; }
  ok(`JS syntax valid: ${js}`, syntaxOk);
  ok(`JS has no external fetch or tracker: ${js}`, !/https?:\/\//.test(code) && !/analytics|gtag|beacon|cloudflareinsights/i.test(code));
  ok(`JS has no invite dialog or placeholder logic: ${js}`, !/inviteDialog|data-invite-open|invite-dialog/.test(code));
}
const htmlAll = ALL_PAGES.map((p) => read(p.file)).join('\n');
const allJs = read('assets/js/pulse.js') + read('assets/js/demos.js');
ok('no tracker or analytics strings in built HTML/CSS/JS', !/cloudflareinsights|beacon\.min\.js|google-analytics|googletagmanager|gtag\(|plausible\.io|umami/i.test(htmlAll + css + allJs));
ok('no external fonts loaded at runtime (only local @font-face)', (css.match(/@font-face/g) || []).length === 3 && !/fonts\.googleapis|fonts\.gstatic|use\.typekit/i.test(htmlAll + css));
ok('built pages use local CSS + JS only', !/<script[^>]+src="https?:/i.test(htmlAll) && ALL_PAGES.every((p) => read(p.file).includes('/assets/css/pulse.css')));
ok('source files other than site.config.json do not contain the invite client id', !/1584219921997635698/.test(['scripts/build.mjs', 'scripts/data.mjs', 'scripts/ui.mjs', 'scripts/cards.mjs', 'scripts/pages/home.mjs', 'scripts/pages/core.mjs', 'scripts/pages/playground.mjs', 'scripts/pages/info.mjs', 'scripts/pages/de.mjs', 'site/assets/js/pulse.js', 'site/assets/js/demos.js', 'site/assets/css/07-extra.css'].map((f) => existsSync(join(ROOT_DIR, f)) ? readFileSync(join(ROOT_DIR, f), 'utf8') : '').join('\n')));
ok('German score page loads the calculator script', pageData.get('de/score.html').html.includes('src="/assets/js/demos.js"') && pageData.get('de/score.html').html.includes('id="score-calc" data-lang="de"'));

/* ---------- 6. Emoji scan (allowed drawn text symbols pass) ---------- */
function scanEmoji(text) {
  const re = /[\u{1F000}-\u{1FAFF}\u{1F1E6}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE0F}\u{200D}]/gu;
  const found = [];
  let m; while ((m = re.exec(text))) {
    const cp = m[0].codePointAt(0);
    if (cp === 0x2713) continue; // allowed drawn check mark
    found.push('U+' + cp.toString(16).toUpperCase() + ' near ' + text.slice(Math.max(0, m.index - 18), m.index + 18).replace(/\s+/g, ' '));
  }
  return found;
}
const emojiFiles = [];
for (const f of [...ALL_PAGES.map((p) => p.file), 'assets/js/pulse.js', 'assets/js/demos.js', 'assets/css/pulse.css']) {
  const hits = scanEmoji(read(f));
  if (hits.length) emojiFiles.push(`${f}: ${hits.slice(0, 3).join(' / ')}`);
}
ok('no emoji characters in pages, CSS or JS (drawn text symbols only)', emojiFiles.length === 0, emojiFiles.slice(0, 4).join(' | '));

/* ---------- 7. Tag balance (main structural tags) ---------- */
const balanceTags = ['div', 'section', 'article', 'details', 'dialog', 'main', 'header', 'footer', 'nav', 'form', 'fieldset', 'ul', 'ol', 'pre', 'table'];
const balanceErrors = [];
for (const p of ALL_PAGES) {
  const html = pageData.get(p.file).html;
  for (const t of balanceTags) {
    const open = (html.match(new RegExp(`<${t}(?:\\s|>)`, 'g')) || []).length;
    const close = (html.match(new RegExp(`</${t}>`, 'g')) || []).length;
    if (open !== close) balanceErrors.push(`${p.file} <${t}> open=${open} close=${close}`);
  }
}
ok('structural tags balanced on every page', balanceErrors.length === 0, balanceErrors.slice(0, 6).join(' | '));

/* ---------- 8. sitemap, robots, status.json ---------- */
const sitemap = read('sitemap.xml');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const expectedLocs = [
  ...PAGES.filter((p) => !p.noindex).map((p) => `${SITE_URL}${p.path}`),
  ...DE_PAGES.map((p) => `${SITE_URL}${p.path}`),
];
ok('sitemap has all 21 indexable pages (14 EN + 7 DE), no 404', locs.length === 21 && expectedLocs.every((l) => locs.includes(l)) && !locs.some((l) => l.includes('404')), locs.join(', '));
ok('sitemap is valid XML with xhtml hreflang alternates + lastmod', sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>') && sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">') && (sitemap.match(/hreflang="de"/g) || []).length === 21 && (sitemap.match(/hreflang="en"/g) || []).length === 21 && sitemap.includes('<lastmod>2026-12-20</lastmod>') && sitemap.trim().endsWith('</urlset>'));
const robots = read('robots.txt');
ok('robots.txt allows site and points to sitemap', /User-agent: \*/i.test(robots) && /Allow: \//i.test(robots) && robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
const status = JSON.parse(read('status.json'));
ok('status.json reports bot 0.11.0, 23 commands context, /radar next, site v2.0', status.botVersion === '0.11.0' && status.lastRelease === '2026-12-20 · v0.11.0' && status.next === '1.0: /radar' && status.siteVersion === 'v2.0 · static multi-page build' && ['botStateLabel', 'statusLabel', 'cardSystem', 'note'].every((k) => typeof status[k] === 'string' && status[k].length > 2));
ok('status page includes data-status hooks for status.json', ['botVersion', 'statusLabel', 'lastRelease', 'cardSystem', 'next', 'siteVersion'].every((k) => st.includes(`data-status="${k}"`)));

/* ---------- 9. Data and rule checks ---------- */
const EXPECTED_INVITE = 'https://discord.com/oauth2/authorize?client_id=1584219921997635698&scope=bot+applications.commands&permissions=19456';
ok('site.config.json holds the exact invite URL and permissions 19456', CONFIG.inviteUrl === EXPECTED_INVITE && CONFIG.invitePermissions === '19456' && CONFIG.inviteScopes === 'bot applications.commands');
ok('invite URL literal appears in no source file outside site.config.json', !(() => {
  const files = ['README.md', 'package.json', 'sites.manifest.json', 'tools/site-worker.js', '.github/workflows/assets-sync.yml'];
  for (const f of ['scripts', 'scripts/pages', 'site/assets/js', 'site/assets/css']) for (const n of readdirSync(join(ROOT_DIR, f))) if (/\.(mjs|js|css)$/.test(n) && n !== 'check.mjs') files.push(`${f}/${n}`);
  return files.some((f) => existsSync(join(ROOT_DIR, f)) && readFileSync(join(ROOT_DIR, f), 'utf8').includes('1584219921997635698'));
})());
ok('bot facts: 23 commands incl. four new names', COMMANDS.length === 23 && ['records', 'achievements', 'goals', 'streak'].every((n) => COMMANDS.some((c) => c.name === n)));
ok('bot facts: only /radar remains in build', PLANNED_COMMANDS.length === 1 && PLANNED_COMMANDS[0].name === 'radar');
ok('bot facts: 24 achievements; 24 milestones on home', ACHIEVEMENTS.length === 24 && pageData.get('index.html').html.includes('24 milestones') && pageData.get('de/index.html').html.includes('24 Meilensteine'));
ok('data: changelog newest entry is 0.11.0 with four commands', CHANGELOG[0].version === '0.11.0' && CHANGELOG[0].tag === 'Current live version' && CHANGELOG[0].items.join(' ').includes('/records') && CHANGELOG[0].items.join(' ').includes('/achievements') && CHANGELOG[0].items.join(' ').includes('/goals') && CHANGELOG[0].items.join(' ').includes('/streak') && CHANGELOG.filter((c) => c.tag === 'Current live version').length === 1);
ok('data: German page set is exactly the seven requested slugs', DE_TRANSLATED_KEYS.join(',') === 'index,features,commands,score,privacy,setup,faq');
ok('German pages live under /de/ and keep English pages English', DE_PAGES.every((p) => p.file.startsWith('de/') && p.path.startsWith('/de')) && PAGES.every((p) => p.lang === undefined && !p.path.startsWith('/de')));
ok('German footer and chrome are localized', pageData.get('de/index.html').html.includes('Gebaut von sleepy-classic') && pageData.get('de/index.html').html.includes('Zum Hauptinhalt springen') && !pageData.get('de/index.html').html.includes('Skip to main content'));
ok('German buttons use plain German labels', ['PULSE hinzufügen', 'PULSE zu Discord hinzufügen', 'Zum Rechner', 'Zur Einrichtung', 'Beispiel kopieren', 'Suche starten'].every((t) => pageData.get('de/index.html').html.includes(t) || pageData.get('de/score.html').html.includes(t) || pageData.get('de/commands.html').html.includes(t)));

/* ---------- 10. Budget + asset sizes ---------- */
const homeHtml = read('index.html');
const homeGzip = gzipSync(Buffer.from(homeHtml)).length + gzipSync(Buffer.from(css)).length + gzipSync(Buffer.from(read('assets/js/pulse.js'))).length;
ok('home HTML+CSS+JS under 200 KB gzip (images excluded)', homeGzip < 200 * 1024, `${(homeGzip / 1024).toFixed(1)} KB`);
info.push(`home HTML+CSS+JS gzip: ${(homeGzip / 1024).toFixed(1)} KB (budget 200 KB)`);
for (const dir of ['assets/img', 'assets/og', 'assets/fonts']) {
  const files = readdirSync(join(DIST, dir));
  const total = files.reduce((n, f) => n + statSync(join(DIST, dir, f)).size, 0);
  info.push(`${dir}: ${files.length} files, ${(total / 1024).toFixed(0)} KB`);
}
ok('og folder has 22 WebP images (15 EN + 7 DE)', readdirSync(join(DIST, 'assets/og')).filter((f) => f.endsWith('.webp')).length === 22);
ok('no source-only folders copied into dist', !exists('refs') && !exists('scripts') && !exists('node_modules'));
ok('no placeholder domain or localhost in canonical/OG URLs', ALL_PAGES.every((p) => !/localhost|127\.0\.0\.1|example\.com/.test(pageData.get(p.file).canonical + pageData.get(p.file).ogImage)));

/* ---------- Report ---------- */
console.log(`Checks passed: ${passed.length}`);
info.forEach((l) => console.log('  · ' + l));
if (errors.length) {
  console.error(`\nFAILED ${errors.length} check(s):`);
  errors.forEach((e) => console.error('  ✗ ' + e));
  process.exit(1);
} else {
  console.log('All checks passed.');
}
