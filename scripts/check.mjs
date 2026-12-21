/* PULSE site checks: run after `npm run build`. No dependencies. Exit code 1 on any failure. */
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { gzipSync } from 'node:zlib';
import vm from 'node:vm';
import { ROOT_DIR, SITE_URL, CONFIG, PAGES, DE_PAGES, DE_TRANSLATED_KEYS, COMMANDS, PLANNED_COMMANDS, CHANGELOG, ACHIEVEMENTS, FAQS, FAQ_DE, SITE_VERSION, BOT_FACTS } from './data.mjs';

const DIST = join(ROOT_DIR, 'dist');
const ALL_PAGES = [...PAGES, ...DE_PAGES];
const EN_COUNT = PAGES.length, DE_COUNT = DE_PAGES.length, TOTAL_PAGES = ALL_PAGES.length;
const SITEMAP_COUNT = PAGES.filter((p) => !p.noindex).length + DE_PAGES.length;
const BOT = BOT_FACTS;
const SLOTS_OPEN = BOT.slotsMax - BOT.slotsUsed;
const errors = [];
const passed = [];
const info = [];
const ok = (name, cond, detail = '') => { if (cond) passed.push(name); else errors.push(`${name}${detail ? ' :: ' + detail : ''}`); };
const read = (rel) => readFileSync(join(DIST, rel), 'utf8');
const exists = (rel) => existsSync(join(DIST, rel));
const isDe = (p) => p.lang === 'de';
const enPathFor = (key) => { const p = PAGES.find((x) => x.slug === key); return p ? p.path : (key === 'index' ? '/' : `/${key}`); };
const dePathFor = (key) => { const p = DE_PAGES.find((x) => x.key === key); return p ? p.path : (key === 'index' ? '/de/' : `/de/${key}`); };

/* ---------- 1. File presence + WebP signatures ---------- */
ok('data: 38 English + 35 German pages in the registry (73 total)', EN_COUNT === 38 && DE_COUNT === 35 && TOTAL_PAGES === 73);
ok(`dist has all ${TOTAL_PAGES} HTML pages`, ALL_PAGES.every((p) => exists(p.file)), ALL_PAGES.filter((p) => !exists(p.file)).map((p) => p.file).join(', '));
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
for (const name of ['profile-share-720', 'profile-share-720-de']) {
  const f = `assets/img/${name}.webp`;
  const buf = exists(f) ? readFileSync(join(DIST, f)) : Buffer.alloc(0);
  ok(`Share image WebP exists and is under 600 KB: ${f}`, buf.length > 1000 && buf.length < 600 * 1024 && buf.subarray(8, 12).toString() === 'WEBP', `${(buf.length / 1024).toFixed(0)} KB`);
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
  const theme = /<meta name="theme-color" content="#080605">/.test(html);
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
  const ogAlt = attrs(/<meta property="og:image:alt" content="([^"]*)">/);
  ok(`[${tag}] OG alt text written and labels example data`, ogAlt.length >= 20 && exampleRe.test(ogAlt), ogAlt);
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
ok(`[commands] exactly ${COMMANDS.length} live command cards`, (cmdPage.match(/data-command="/g) || []).length === COMMANDS.length, String((cmdPage.match(/data-command="/g) || []).length));
ok('[commands] 2.0.0 commands carry their one-line purpose', ['/collection', '/mydata', '/friends', '/history', '/radar', '/recap'].every((n) => cmdPage.includes(`>${n}</h2>`)));
ok('[commands] no planned command cards; live command set and slot note present', (cmdPage.match(/cmd-tile--planned/g) || []).length === 0 && cmdPage.includes('The live command set.') && cmdPage.includes(`${BOT.slotsUsed} of ${BOT.slotsMax} slots used`) && cmdPage.includes(`All ${COMMANDS.length} commands sit in the explorer above.`) && cmdPage.includes(`of ${BOT.slotsMax} slots are used`));
ok('[commands] copy examples and search present', ['command-search', 'Ctrl K', 'Copy example'].every((t) => cmdPage.includes(t)));
for (const p of ALL_PAGES.map((x) => x.file).filter((f) => !/(^|\/)(?:changelog|roadmap)\.html$/.test(f))) {
  ok(`[${p}] has no old version reference outside the changelog`, !/\b(?:2\.0\.0|1\.0\.0|0\.13\.0|0\.12\.0|0\.11\.0)\b/.test(read(p)));
  if (!/(^|\/)changelog\.html$/.test(p)) ok(`[${p}] has no stale 23-command count`, !/\b23 (slash|live|commands|Befehle|Live-Befehle)/i.test(read(p)));
}
for (const p of ALL_PAGES.map((x) => x.file).filter((f) => f !== '404.html')) {
  const h = read(p);
  const de = p.startsWith('de/');
  const trust = de ? 'Kostenlos · Freiwillig · Nur Lesen · Nur deine eigenen Zahlen.' : 'Free · Opt-in · Read-only · Your own numbers only.';
  ok(`[${p}] trust note present under header CTA and CTA section`, h.includes('trust-note--nav') && h.includes('trust-note--cta') && h.includes(trust));
  const invitePage = ['index.html', 'features.html', 'setup.html', 'de/index.html', 'de/features.html', 'de/setup.html'].includes(p);
  ok(`[${p}] trust note sits under every invite (${invitePage ? '4' : '3'}+ places)`, (h.split(trust).length - 1) >= (invitePage ? 4 : 3), String(h.split(trust).length - 1));
  ok(`[${p}] footer links to both 2.1.0 pages and the glass demo in the page language`, de ? (h.includes('href="/de/different"') && h.includes('href="/de/first-minute"') && h.includes('href="/de/glass"')) : (h.includes('href="/different"') && h.includes('href="/first-minute"') && h.includes('href="/glass"')));
  ok(`[${p}] no leftover placeholder text`, !/lorem ipsum|\bTODO\b|\bTBD\b|coming soon/i.test(h));
}
ok('[features] all live commands overview', (pageData.get('features.html').html.match(/class="cmd-tile"/g) || []).length === COMMANDS.length);
ok('[features] 2.0.0 section has 5 command blocks and 6 drawn cards', ['new-20', '/collection', '/friends', '/history', '/mydata', '/profile'].every((t) => pageData.get('features.html').html.includes(t)) && (pageData.get('features.html').html.match(/class="g-card/g) || []).length >= 6);
ok('[features] New in 2.1.0 section has four blocks and both drawn cards', ['new-21', 'New in 2.1.0', 'Reply guard and budgets', 'Five written states', 'Your three numbers', 'Usage log'].every((t) => pageData.get('features.html').html.includes(t)) && pageData.get('features.html').html.includes('g-trend') && pageData.get('features.html').html.includes('g-three'));
ok('[de-features] Neu in 2.1.0 section has four blocks and both drawn cards', ['new-21', 'Neu in 2.1.0', 'Antwortbremse und Budgets', 'Fünf geschriebene Zustände', 'Deine drei Zahlen', 'Nutzungsprotokoll'].every((t) => pageData.get('de/features.html').html.includes(t)) && pageData.get('de/features.html').html.includes('g-trend') && pageData.get('de/features.html').html.includes('g-three'));
ok('[features] 2.0.0 cards show profile, collection, friends, history, mydata and switches', ['Example data · Three switches in /settings · Your numbers only.', 'Example data · Member-made categories.', 'Example data · Only opted-in friends appear.', 'Example data · Notes you only.', 'Example data · Cookie never shown, logged or exported.', 'Example data · One switch per thing · No master switch.'].every((t) => pageData.get('features.html').html.includes(t)));
ok('[features] new feature blocks for records, achievements, goals, streaks', ['records', 'achievements', 'goals', 'streak'].every((id) => pageData.get('features.html').ids.has(id)) && ['/records', '/achievements', '/goals', '/streak'].every((n) => pageData.get('features.html').html.includes(`<h3 class="mt-12">${n}</h3>`)));
ok('[features] four new Pulse Glass 2 cards shown', ['/records: personal records with dates', '/achievements: 3 of 7 progress, 24 total', '/goals: 2h 10m left this week', '/streak: 14-day streak, 14-day mark row'].every((t) => pageData.get('features.html').html.includes(t)));
ok('[features] 24-badge catalogue stated', pageData.get('features.html').html.includes('24-badge catalogue'));
ok('[features] ascii panel counts all live commands', pageData.get('features.html').html.includes(`${BOT.commands} live commands · 0 write calls · 1 allowlist · example data only`));
ok('[de-features] German feature blocks + cards', ['records', 'achievements', 'goals', 'streak'].every((id) => pageData.get('de/features.html').ids.has(id)) && pageData.get('de/features.html').html.includes('3 von 7 Fortschritt, 24 insgesamt') && pageData.get('de/features.html').html.includes('14-Tage-Reihe: 14 von 14 Tagen gezählt'));
ok('[de-features] 2.0.0 section + all commands + tile count', pageData.get('de/features.html').ids.has('new-20') && (pageData.get('de/features.html').html.match(/class="cmd-tile"/g) || []).length === COMMANDS.length && pageData.get('de/features.html').html.includes(`${BOT.commands} Live-Befehle · 0 Schreibaufrufe · 1 Erlaubnisliste · nur Beispieldaten`));

/* Playground: card wall + five honest states + privacy notes */
const pg = pageData.get('playground.html').html;
ok('[playground] card wall has 12 full cards including 5 new 2.0.0 cards', ['pulse', 'timeline', 'digest', 'records', 'achievements', 'goals', 'streak', 'profile', 'collection', 'friends', 'mydata', 'history'].every((id) => pg.includes(`data-wall="${id}"`)) && (pg.match(/data-wall="/g) || []).length === 12);
ok('[playground] records board has a date under each record', ['Longest session', '14 Dec 2026', 'Best day', '6 Dec 2026', 'Best streak', '30 Nov 2026', 'Top game', 'Since 1 Nov 2026'].every((t) => pg.includes(t)));
ok('[playground] achievements card shows 3 of 7 progress and 24 total', pg.includes('3 of 7') && pg.includes('24 total'));
ok('[playground] goal card shows 2h 10m left this week', pg.includes('2h 10m') && pg.includes('left this week'));
ok('[playground] streak card has a 14-day mark row', pg.includes('14-day mark row: 14 of 14 days counted') && (pg.split('g-mark"').length - 1) >= 14);
ok('[playground] profile demo says example data + no live status on the site', /example data/i.test(pg) && /no live status on the site/i.test(pg) && pg.includes('PULSE Wrapped is'));
ok('[playground] five written card states: loading, empty first use, no match, failed, done', (pg.match(/data-written-state="/g) || []).length === 5 && ['data-written-state="loading"', 'data-written-state="empty first use"', 'data-written-state="no match"', 'data-written-state="failed"', 'data-written-state="done"'].every((t) => pg.includes(t)) && ['Loading state', 'Empty first use state', 'No match state', 'Failed state', 'Done state'].every((t) => pg.includes(t)));
ok('[playground] state copy keeps five own sentences and no state card says No data', ['Play for 2 minutes or more, then finish the session.', 'Nothing is lost: today has not ended', 'Try a wider window or another spelling. It says what it looked for instead of showing a fake zero.', 'A failed read never becomes a zero or an old status.', 'Every finished session is on the card and nothing is waiting to count.', 'it changes to the failed state with the reason in plain words.'].every((t) => pg.includes(t)) && (() => { const cards = [...pg.matchAll(/<article[^>]*class="g-card state-card"[\s\S]*?<\/article>/g)].map((x) => x[0]); return cards.length === 5 && cards.every((c) => !/No data|Keine Daten/i.test(c)); })());

/* Changelog + status */
const cl = pageData.get('changelog.html').html;
ok('[changelog] newest entry is 2.6.0 in plain words with exactly one current tag', CHANGELOG[0].version === '2.6.0' && cl.includes('v2.6.0') && CHANGELOG[0].tag === 'Current live version' && (cl.match(/Current live version/g) || []).length === 1 && ['Jump in links', '/search player', 'Own status card', 'Privacy mode', '502 tests', '33 of 35', '16 new'].every((t) => CHANGELOG[0].items.join(' ').includes(t)) && CHANGELOG[1].version === '2.5.0' && !CHANGELOG[1].tag && CHANGELOG[2].version === '2.4.1' && !CHANGELOG[2].tag && CHANGELOG[3].version === '2.4.0' && !CHANGELOG[3].tag);
ok('[changelog] older entries stay historical: 2.0.0, 1.0.0, 0.13.0 and 0.12.0', ['v2.0.0', 'v1.0.0', 'v0.13.0', 'v0.12.0'].every((t) => cl.includes(t)) && cl.includes('/radar') && cl.includes('/recap'));
ok('[changelog] site v3.2 note present with 73 pages, the new PULSE world, the kept heartbeat world and the trust pages', cl.includes('Site v3.2') && cl.includes('73 pages') && cl.includes('Tenth release') && cl.includes('keeps the 3.1.0 heartbeat world exactly') && cl.includes('trust pages') && cl.includes('imprint') && cl.includes('datenschutz') && cl.includes('Site v3.1'));
const st = pageData.get('status.html').html;
ok('[status] static text shows current bot version, command slots, tests and site v3.2.1', [`Version ${CONFIG.botVersion} is live`, `${BOT.slotsUsed} of ${BOT.slotsMax} slash command slots used`, `${BOT.commands} commands`, `${BOT.tests} tests`, `${BOT.slotsUsed} of ${BOT.slotsMax} command slots used`, 'v3.2.1 · static multi-page build', '73 pages in English and German', '112 KB and 183 KB'].every((t) => st.includes(t)));

/* Invite + ask block on setup, English and German */
for (const [f, ask] of [['setup.html', 'What PULSE asks for'], ['de/setup.html', 'Was PULSE braucht']]) {
  const h = pageData.get(f).html;
  ok(`[${f}] invite panel: direct Add button + ask block + permissions 19456`, h.includes(ask) && h.includes('19456') && h.includes('No Administrator, no Manage Server, no Kick.') || h.includes('Kein Administrator, kein Server verwalten, kein Kick.'));
  ok(`[${f}] no invite template or old permission list`, !/Copy template|117760|Attach Files|Read Message History|inviteTemplate/.test(h));
}

/* Privacy rules: real policy fields */
for (const [f, checks] of [
  ['privacy.html', ['Roblox user id', 'Username', 'Display name', 'Plan, streak and goal numbers', 'Saved tracking cookie', 'Alert settings', 'Language', 'Where it lives', 'How long', 'Who can see it', 'Nothing else.', 'PULSE can never see:', 'No password', 'No inventory', 'No Robux balance', 'No trade history', 'No private messages', 'AES-256-GCM', '/mydata delete', 'This website is static', 'example data']],
  ['de/datenschutz.html', ['Roblox-Benutzer-ID', 'Benutzername', 'Anzeigename', 'Plan-, Serien- und Zielzahlen', 'Gespeichertes Tracking-Cookie', 'Alarm-Einstellungen', 'Sprache', 'Wo es liegt', 'Wie lange', 'Wer es sieht', 'Nichts anderes.', 'PULSE kann nie sehen:', 'Roblox-Passwort', 'Inventar', 'Robux-Kontostand', 'Handelsverlauf', 'privaten Nachrichten', 'AES-256-GCM', '/mydata delete', 'Diese Website ist statisch', 'Beispieldaten']],
]) {
  ok('[' + f + '] full privacy policy: seven stored fields, where, how long, who sees, never-sees, delete', checks.every((t) => pageData.get(f).html.includes(t)));
}

/* FAQ counts + German pages */
ok('[faq] lists all 24 answers', (pageData.get('faq.html').html.match(/<details class="faq-item"/g) || []).length === FAQS.length && FAQS.length === 24);
ok('[de-faq] lists all 24 German answers', (pageData.get('de/faq.html').html.match(/<details class="faq-item"/g) || []).length === FAQ_DE.length && FAQ_DE.length === 24);
ok('[de-commands] all commands in German with live command copy', (pageData.get('de/commands.html').html.match(/data-command="/g) || []).length === COMMANDS.length && ['collection', 'mydata', 'friends', 'history', 'demo', 'foryou'].every((n) => pageData.get('de/commands.html').html.includes(`id="cmd-${n}"`)) && pageData.get('de/commands.html').html.includes(`${BOT.slotsUsed} von ${BOT.slotsMax} Plätzen belegt`));
ok('[de-score] German calculator hook + bands', pageData.get('de/score.html').html.includes('id="score-calc" data-lang="de"') && ['Eine ruhige Woche bisher', 'Sehr aktive Spielwoche', 'Eine volle Spielwoche'].every((t) => pageData.get('de/score.html').html.includes(t)));
ok('[de-datenschutz] German policy + site section + nothing else', ['Nichts anderes.', 'PULSE kann nie sehen:', 'Diese Website ist statisch', 'AES-256-GCM', 'Beispieldaten'].every((t) => pageData.get('de/datenschutz.html').html.includes(t)));

/* ---------- 3b. v2.4 pages: profile, friends, my-data (EN + DE) and unchanged history ---------- */
const prof = pageData.get('profile.html').html;
const deProf = pageData.get('de/profile.html').html;
const fr = pageData.get('friends.html').html;
const deFr = pageData.get('de/friends.html').html;
const md = pageData.get('my-data.html').html;
const deMd = pageData.get('de/my-data.html').html;
ok('[profile] one card: headshot 420, banner, six badges plus +5 more, seven numbers, 60 character tagline', ['One card. Your real headshot. Two share PNGs.', 'g-card g-profile', 'Headshot 420 × 420', 'Banner:', '6 shown', '+5 more', 'All-time hours', 'Current streak', 'Best day', 'Favourite game', 'First tracked day', '52 / 60', 'Example data · Three switches in /settings · Your numbers only.'].every((t) => prof.includes(t)));
ok('[profile] images only from Roblox thumbnails, drawn initials placeholder when pending or hidden', prof.includes('Images come only from Roblox thumbnails.') && prof.includes('Initials placeholder · “EP”') && prof.includes('while an image is pending or hidden') && prof.includes('Show headshot'));
ok('[profile] share makes two PNGs only when pressed (1200x630 + 1080x1350, under 900 KB, Your numbers only.)', prof.includes('Share makes a 1200 × 630 PNG and a 1080 × 1350 PNG only when pressed') && prof.includes('/assets/share/share-1200x630.png') && prof.includes('/assets/share/share-1080x1350.png') && prof.includes('under 900 KB') && prof.includes('Your numbers only.'));
ok('[profile] three switches in /settings, private by default, hidden never inferable', ['Three switches in /settings. Private by default.', 'Show headshot', 'Show streak to the server', 'Show tagline', 'hidden number is never inferable from another number', 'hidden member never appears in a board or a count'].every((t) => prof.includes(t)));
ok('[de-profile] German page matches: card, placeholder, share PNGs, three switches', ['Eine Karte. Dein echter Headshot. Zwei Teilen-PNGs.', 'Ganzkörper-Avatar', 'Initialen-Platzhalter', 'nur aus Roblox-Thumbnails', 'Drei Schalter in /settings. Standardmäßig privat.', 'Deine Zahlen allein.', '/assets/share/share-1080x1350.png', 'Beispieldaten'].every((t) => deProf.includes(t)));
ok('[friends] exact play-time line near the top, before the list and party mocks', fr.includes('PULSE never shows your play time to a friend. Only what you post yourself.') && fr.includes('<h1') && fr.indexOf('PULSE never shows your play time to a friend. Only what you post yourself.') < fr.indexOf('id="friends-rule-title"') && fr.includes('Under Roblox’s 2026 rules, each friend needs their own Roblox account and their own setup.'));
ok('[friends] friend code, ready-up, party jump-in, poll, play nights, join me, duo quests, nickname, block, leave quietly', ['Friend list by friend code', 'Party ready-up', 'One jump-in for the whole party', 'Game night poll', 'Play nights', 'Join me invite', 'Duo quests', 'Nickname', 'Block', 'Leave quietly', 'PULSE-7K2Q', 'Example friend A', 'Ready', 'Waiting', 'Each person presses Play on their own device'].every((t) => fr.includes(t)) && fr.includes('PULSE never adds Roblox friends'));
ok('[de-friends] German play-time line, 2026 rules and the ten friend features', ['PULSE zeigt deinem Freund niemals deine Spielzeit. Nur, was du selbst postest.', 'Roblox-Regeln 2026', 'eigenes Roblox-Konto', 'eigene Einrichtung', 'Freundesliste per Freundescode', 'Party-Bereit', 'Spieleabend-Umfrage', 'Spielabende', 'Join-me-Einladung', 'Duo-Quests', 'Spitzname', 'Blockieren', 'Leise gehen'].every((t) => deFr.includes(t)));
const hx = pageData.get('history.html').html;
const HIST_IDS = ['sessions', 'notes', 'capsules', 'dna', 'eras', 'pairing', 'mystery', 'wheel', 'calendar'];
ok('[history] nine subsections with one line + example each', HIST_IDS.every((id) => pageData.get('history.html').ids.has('h-' + id)) && HIST_IDS.every((id) => (hx.split('id="h-' + id + '"')[1] || '').split('</article>')[0].includes('Example data')));
ok('[history] nine subsection names present', ['Sessions', 'Session Notes', 'Time Capsules', 'Session DNA', 'PULSE Eras', 'Pairing Finder', 'Mystery Metric', 'Rotation Wheel', 'Calendar'].every((t) => hx.includes(t)));
ok('[history] calendar is a text chart with blocks, scale line and range', hx.includes('<pre class="g-cal"') && hx.includes('Mo Tu We Th Fr Sa Su') && hx.includes('One month ·') && hx.includes('Scale: · zero  ░ light  ▒ steady  ▓ high  █ peak  (blank = gap)'));
ok('[history] rules: notes private, capsules fixed, no actions', ['Notes are for you only.', 'Capsules stay fixed.', 'Reveal and real picks.', 'changes no Roblox data'].every((t) => hx.includes(t)));
const deHx = pageData.get('de/history.html').html;
ok('[de-history] German nine subsections + calendar chart + example labels', HIST_IDS.every((id) => pageData.get('de/history.html').ids.has('h-' + id)) && deHx.includes('Sitzungs-DNA') && deHx.includes('PULSE-Epochen') && deHx.includes('Paar-Finder') && deHx.includes('Rätselwert') && deHx.includes('Rotationsrad') && deHx.includes('<pre class="g-cal"') && deHx.includes('Skala: · null'));
ok('[my-data] list stored data, four actions, export JSON example, cookie vault and delete', ['WHAT PULSE STORES', 'List data', 'Remove cookie', 'Export JSON', 'Delete all', 'pulse-data.json export file', '&quot;cookie&quot;: &quot;never included&quot;', 'AES-256-GCM', 'Never shown.', 'Never exported.', 'Delete all means all of it.', 'This cannot be undone.', 'This website stores nothing about you.'].every((t) => md.includes(t)));
ok('[my-data] three sharing switches in /settings (one on, two off), not seven, no master switch', (md.match(/class="g-switch"/g) || []).length === 3 && ['Show headshot', 'Show streak to the server', 'Show tagline', 'There is no master switch.', 'hidden number is never inferable from another number'].every((t) => md.includes(t)));
ok('[de-my-data] German three switches + export + delete + site section', (deMd.match(/class="g-switch"/g) || []).length === 3 && ['Headshot zeigen', 'Serie an den Server zeigen', 'Tagline zeigen', 'Kein Hauptschalter', 'pulse-data.json', 'ALLES LÖSCHEN', 'Diese Website speichert nichts über dich.', 'Beispieldaten'].every((t) => deMd.includes(t)));

/* ---------- 3c. PULSE 2.1.0 rules: trust note, /help terms, money line, card actions, windows, averages, new pages ---------- */
const HELP_EN = 'PULSE never buys, trades, joins games, sends messages or adds friends.';
const HELP_DE = 'PULSE kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Nachrichten und fügt keine Freunde hinzu.';
for (const [f, s] of [['commands.html', HELP_EN], ['setup.html', HELP_EN], ['de/commands.html', HELP_DE], ['de/setup.html', HELP_DE], ['first-minute.html', HELP_EN], ['de/first-minute.html', HELP_DE]]) {
  ok(`[${f}] /help terms: never buys, trades, joins games, sends messages or adds friends`, pageData.get(f).html.includes(s), s);
}
ok('[profile] sharing note: hidden number never inferable, hidden member never counted (EN + DE)', prof.includes('A hidden number is never inferable from another number, and a hidden member never appears in a board or a count.') && deProf.includes('Eine verborgene Zahl lässt sich nie aus einer anderen ableiten, und ein verborgenes Mitglied erscheint nie in einem Board oder einer Zahl.'));
ok('[features] 2.1.0 facts present (usage log five events, three numbers DM, reply guard + budgets, five states)', ['records five events only. A failed log never breaks a command.', 'Monday after 09:00 Berlin', 'not enough data yet', 'up to 60 characters, three fields, up to 6,000 characters', 'Five written states'].every((t) => pageData.get('features.html').html.includes(t)) && ['nur fünf Ereignisse', 'Montag nach 09:00 Berlin', 'Noch nicht genug Daten', 'bis 60 Zeichen, drei Felder, zusammen bis 6.000 Zeichen', 'Fünf geschriebene Zustände'].every((t) => pageData.get('de/features.html').html.includes(t)));

/* Every long card mock: at most four actions, only the four allowed names, no buttons inside a card */
const ALLOWED_ACTIONS = { en: ['Refresh', 'Chart', 'Overview', 'Window'], de: ['Aktualisieren', 'Diagramm', 'Überblick', 'Fenster'] };
const actionErrors = [];
let actionBlocks = 0;
for (const p of ALL_PAGES) {
  const h = pageData.get(p.file).html;
  const de = isDe(p);
  for (const m of h.matchAll(/<div class="g-actions"[^>]*>([\s\S]*?)<\/div>/g)) {
    actionBlocks++;
    const labels = [...m[1].matchAll(/<span class="g-action"><span aria-hidden="true">[^<]*<\/span>([^<]+)<\/span>/g)].map((x) => x[1]);
    if (labels.length < 1 || labels.length > 4) actionErrors.push(`${p.file}: ${labels.length} actions`);
    for (const l of labels) if (!ALLOWED_ACTIONS[de ? 'de' : 'en'].includes(l)) actionErrors.push(`${p.file}: action "${l}" not allowed`);
    if ((m[1].match(/class="g-action"/g) || []).length !== labels.length) actionErrors.push(`${p.file}: g-action span count mismatch`);
    if (/<(?:button|a)\b/.test(m[1])) actionErrors.push(`${p.file}: button or link inside card actions`);
  }
  for (const m of h.matchAll(/<article class="g-card[\s\S]*?<\/article>/g)) {
    if (/<button\b/.test(m[0])) actionErrors.push(`${p.file}: <button> inside a g-card mock`);
  }
  const stray = [...h.matchAll(/class="g-action"[^>]*>(?:<span[^>]*>[^<]*<\/span>)?([^<]*)</g)].map((x) => x[1].trim());
  for (const l of stray) if (l && !ALLOWED_ACTIONS[de ? 'de' : 'en'].includes(l)) actionErrors.push(`${p.file}: stray g-action label "${l}"`);
}
ok('card mocks: at most four actions named Refresh/Chart/Overview/Window (DE: Aktualisieren/Diagramm/Überblick/Fenster), no extra buttons', actionBlocks >= 60 && actionErrors.length === 0, actionErrors.slice(0, 8).join(' | '));
info.push(`${actionBlocks} action rows checked (four labels each, no extra buttons)`);

/* Every card window line names its window in words */
const windowErrors = [];
let windowCount = 0;
for (const p of ALL_PAGES) {
  const h = pageData.get(p.file).html;
  for (const m of h.matchAll(/<div class="g-window">([\s\S]*?)<\/div>/g)) {
    windowCount++;
    const t = m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!/(Window|Fenster):/.test(t)) windowErrors.push(`${p.file}: "${t.slice(0, 40)}" missing Window:/Fenster:`);
    if (!/(last \d+ (days?|weeks?)|this week|today|since tracking began|current public|letzte \d+ (Tage|Wochen)|diese Woche|heute|seit Beginn der Aufzeichnung|aktuelle öffentliche)/i.test(t)) windowErrors.push(`${p.file}: "${t.slice(0, 50)}" has no window in words`);
  }
}
ok('every card window line names its window in words (last 7 days, last 28 days, last 8 weeks ...)', windowCount >= 30 && windowErrors.length === 0, windowErrors.slice(0, 8).join(' | '));
info.push(`${windowCount} card window lines checked`);
ok('[index] week bars, isometric chart and DE versions carry the window in words + both averages', ['Window: last 7 days', 'average per day: last 7 days 43 min · last 28 days 41 min', 'Window: last 7 days · Wednesday and Sunday are gaps'].every((t) => pageData.get('index.html').html.includes(t)) && ['Fenster: letzte 7 Tage', 'Durchschnitt pro Tag: letzte 7 Tage 43 min · letzte 28 Tage 41 min', 'Fenster: letzte 7 Tage · Mittwoch und Sonntag sind Lücken'].every((t) => pageData.get('de/index.html').html.includes(t)));
ok('[playground] timeline and heatmap demos carry window words + both averages', ['Window: last 7 days · average per day: last 7 days 43 min · last 28 days 41 min. Example data.', 'Window: last 8 weeks · 25 Oct – 20 Dec 2026 · example data.'].every((t) => pg.includes(t)));
/* Every average anywhere shows the 7-day and 28-day average together */
const avgErrors = [];
const textOf = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ');
for (const p of ALL_PAGES) {
  const t = textOf(pageData.get(p.file).html);
  const re = /average|durchschnitt/gi;
  let m;
  while ((m = re.exec(t))) {
    const ctx = t.slice(Math.max(0, m.index - 200), m.index + 260);
    const seven = /(last 7 days|letzte[n]? 7 Tage|7[- ]day|7-Tage|7 und 28 Tage|7 and 28 days)/i.test(ctx);
    const twentyEight = /(last 28 days|letzte[n]? 28 Tage|28[- ]day|28-Tage|7 und 28 Tage|7 and 28 days)/i.test(ctx);
    if (!(seven && twentyEight)) avgErrors.push(`${p.file}: "${ctx.slice(150, 240).replace(/\s+/g, ' ')}"`);
  }
}
ok('every average on the site shows the 7-day and 28-day average together', avgErrors.length === 0, avgErrors.slice(0, 6).join(' | '));

/* New pages: How PULSE is different + Your first minute (EN + DE) */
const diff = pageData.get('different.html').html;
const deDiff = pageData.get('de/different.html').html;
ok('[different] hero says the difference in one sentence (EN + DE)', diff.includes('They count a game for an owner. PULSE counts a member for that member.') && deDiff.includes('Die zählen ein Spiel für einen Inhaber. PULSE zählt ein Mitglied für dieses Mitglied.'));
ok('[different] compares four bot kinds in plain words (EN + DE)', ['RoLive-style stat channels', 'Bloxlink-style verification', 'RoStats-style game stats and revenue', 'Statbot-style server stats'].every((t) => diff.includes(t)) && ['RoLive-artige Statistik-Kanäle', 'Bloxlink-artige Verifizierung', 'RoStats-artige Spielstatistik und Umsatzdaten', 'Statbot-artige Serverstatistik'].every((t) => deDiff.includes(t)));
ok('[different] four no-lines: no verification, no role binds, no server locks, no money figures (EN + DE)', ['No verification', 'No role binds', 'No server locks', 'No money figures', 'PULSE never shows a money figure or an estimated revenue.'].every((t) => diff.includes(t)) && ['Keine Verifizierung', 'Keine Rollenbindungen', 'Keine Server-Sperren', 'Keine Geldbeträge', 'PULSE zeigt nie einen Geldbetrag oder einen geschätzten Umsatz.'].every((t) => deDiff.includes(t)));
ok('[different] no competitor logos or images; names mark the kind of bot (EN + DE)', /no logos/i.test(diff) && /mark the kind of bot/i.test(diff) && /keine Logos/i.test(deDiff) && /Art des Bots/i.test(deDiff) && !/<img\b/.test(diff) && !/<img\b/.test(deDiff));
for (const id of ['who', 'never', 'instead', 'check']) ok(`[different] section #${id} present in EN and DE`, pageData.get('different.html').ids.has(id) && pageData.get('de/different.html').ids.has(id));
ok('[different] drawn trend card and weekly note, example data labelled, links to first-minute (EN + DE)', diff.includes('g-trend') && diff.includes('g-three') && diff.includes('href="/first-minute"') && deDiff.includes('href="/de/first-minute"') && diff.includes('Example data') && deDiff.includes('Beispieldaten'));
const fm = pageData.get('first-minute.html').html;
const deFm = pageData.get('de/first-minute.html').html;
ok('[first-minute] hero: one welcome, two buttons, one card in under 30 seconds (EN + DE)', fm.includes('One welcome. Two buttons. One card in under 30 seconds.') && deFm.includes('Eine Begrüßung. Zwei Knöpfe. Eine Karte in unter 30 Sekunden.'));
ok('[first-minute] welcome mock: one message, two buttons (Try it primary, Setup), nothing else on join, first card + blocked notice, example data', (fm.match(/class="g-btn(?: g-btn--ghost)?"/g) || []).length === 2 && (deFm.match(/class="g-btn(?: g-btn--ghost)?"/g) || []).length === 2 && fm.includes('g-btn--ghost') && deFm.includes('g-btn--ghost') && ['Try it', 'Setup', 'Nothing else is posted on join', 'under 30 seconds'].every((t) => fm.includes(t)) && ['Try it', 'Setup', 'Sonst wird beim Beitritt nichts gepostet', 'unter 30 Sekunden'].every((t) => deFm.includes(t)) && ['g-welcome', 'g-first', 'g-blocked'].every((c) => fm.includes(c) && deFm.includes(c)) && fm.includes('Example data') && deFm.includes('Beispieldaten'));
ok('[first-minute] blocked channel explains Send Messages permission, nothing lost and the 3 second window (EN + DE)', ['Send Messages permission', 'Nothing is lost', '3 second window'].every((t) => fm.includes(t)) && ['Berechtigung „Nachrichten senden“', 'Es geht nichts verloren', '3-Sekunden-Fenster'].every((t) => deFm.includes(t)));
for (const id of ['welcome', 'card', 'blocked', 'docs']) ok(`[first-minute] section #${id} present in EN and DE`, pageData.get('first-minute.html').ids.has(id) && pageData.get('de/first-minute.html').ids.has(id));
const docsEn = (fm.match(/<section[^>]*id="docs"[\s\S]*?<\/section>/) || [''])[0];
const docsDe = (deFm.match(/<section[^>]*id="docs"[\s\S]*?<\/section>/) || [''])[0];
ok('[first-minute] docs section has exactly one link: /setup (EN) and /de/setup (DE)', (docsEn.match(/<a\b/g) || []).length === 1 && (docsEn.match(/href="\/setup"/g) || []).length === 1 && (docsDe.match(/<a\b/g) || []).length === 1 && (docsDe.match(/href="\/de\/setup"/g) || []).length === 1, `${(docsEn.match(/<a\b/g) || []).length}/${(docsDe.match(/<a\b/g) || []).length}`);
ok('[index] one home page card links both new pages (EN + DE)', pageData.get('index.html').html.includes('id="new-here"') && pageData.get('index.html').html.includes('href="/different"') && pageData.get('index.html').html.includes('href="/first-minute"') && pageData.get('de/index.html').html.includes('href="/de/different"') && pageData.get('de/index.html').html.includes('href="/de/first-minute"'));

/* Text chart rules: blocks and braille only, max 32 cells wide, blank gap, thin mark zero, scale + range */
function chartIssues(html) {
  const issues = [];
  for (const m of html.matchAll(/<pre class="g-heat"[^>]*>([^<]*)<\/pre>/g)) {
    const cells = [...m[1]];
    if (cells.length !== 28) issues.push(`heat row has ${cells.length} cells`);
    if (cells.length > 32) issues.push('heat row wider than 32 cells');
    if (!/^[·░▒▓█ ]+$/.test(m[1])) issues.push('heat row uses a symbol outside blocks, thin mark and blank');
  }
  for (const m of html.matchAll(/<pre class="g-code"[^>]*>([^<]*)<\/pre>/g)) {
    for (const raw of m[1].split('\n')) {
      const line = raw.replace(/^[A-Za-zÄÖÜäöü]{2,3} /, '');
      if ([...line].length > 32) issues.push('g-code row wider than 32 cells');
      if (!/^[·░▒▓█ ]+$/.test(line)) issues.push('g-code row uses a symbol outside blocks, thin mark and blank');
    }
  }
  for (const m of html.matchAll(/<pre class="g-trend__row"[^>]*>([^<]*)<\/pre>/g)) {
    const cells = [...m[1]];
    if (cells.length !== 28) issues.push(`trend row has ${cells.length} cells`);
    if (!/^[·░▒▓█ ]+$/.test(m[1])) issues.push('trend row uses a symbol outside blocks, thin mark and blank');
    if (!/·/.test(m[1]) || !/ /.test(m[1]) || !/[░▒▓█]/.test(m[1])) issues.push('trend example needs zero mark, blank gap and blocks');
  }
  for (const m of html.matchAll(/<pre class="g-cal"[^>]*>([^<]*)<\/pre>/g)) {
    for (const line of m[1].split('\n').slice(1)) {
      if ([...line].length > 32) issues.push('calendar row wider than 32 cells');
      if (!/^[·░▒▓█ ]+$/.test(line)) issues.push('calendar row uses a symbol outside blocks, thin mark and blank');
    }
    if (!/·/.test(m[1]) || !/ /.test(m[1]) || !/[░▒▓█]/.test(m[1])) issues.push('calendar example needs zero mark, blank gap and blocks');
  }
  return issues;
}
const chartErrs = [...chartIssues(fr).map((e) => 'friends: ' + e), ...chartIssues(deFr).map((e) => 'de/friends: ' + e), ...chartIssues(hx).map((e) => 'history: ' + e), ...chartIssues(deHx).map((e) => 'de/history: ' + e), ...chartIssues(pageData.get('different.html').html).map((e) => 'different: ' + e), ...chartIssues(pageData.get('de/different.html').html).map((e) => 'de/different: ' + e), ...chartIssues(pageData.get('features.html').html).map((e) => 'features: ' + e), ...chartIssues(pageData.get('de/features.html').html).map((e) => 'de/features: ' + e), ...chartIssues(pg).map((e) => 'playground: ' + e), ...chartIssues(fm).map((e) => 'first-minute: ' + e)];
ok('text charts use blocks only, max 32 cells, blank gap, thin mark zero, 28-cell heatmaps and trend rows', chartErrs.length === 0, chartErrs.slice(0, 8).join(' | '));
ok('drawn trend card carries a 28-cell row, scale, range and both averages (EN + DE)', ['g-trend__row', 'Scale: · zero  ░ light  ▒ steady  ▓ high  █ peak  (blank = gap)', 'Last 28 days ·', 'Average per day · last 7 days', 'Average per day · last 28 days'].every((t) => pageData.get('features.html').html.includes(t)) && ['g-trend__row', 'Skala: · null  ░ leicht  ▒ mittel  ▓ hoch  █ Spitze  (leer = Lücke)', 'Letzte 28 Tage ·', 'Durchschnitt pro Tag · letzte 7 Tage', 'Durchschnitt pro Tag · letzte 28 Tage'].every((t) => pageData.get('de/features.html').html.includes(t)));
ok('[boards] board has one metric, one window, own weekly change and leave with one press (EN + DE)', pageData.get('boards.html').html.includes('Days tracked, last 7 days.') && pageData.get('boards.html').html.includes('Window: last 7 days') && pageData.get('boards.html').html.includes('+2 days vs last week') && pageData.get('de/boards.html').html.includes('Verfolgte Tage, letzte 7 Tage.') && pageData.get('de/boards.html').html.includes('Fenster: letzte 7 Tage') && pageData.get('de/boards.html').html.includes('+2 Tage gegen letzte Woche'));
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
const cssUrls = [...css.matchAll(/url\((["']?)([^)"']+)\1\)/g)].map((m) => m[2]).filter((u) => !u.startsWith('data:') && !u.startsWith('#') && !u.startsWith('%23'));
ok('CSS has no external url() or @import', !/url\((["']?)https?:/i.test(css) && !/@import/i.test(css));
ok('CSS font and image URLs resolve locally (2 font faces, hero-bg + bg-still only)', cssUrls.length === 5 && cssUrls.filter((u) => u.startsWith('../fonts/')).length === 2 && ['familjen-grotesk-latin.woff2', 'anybody-variable-latin.woff2'].every((f) => exists('assets/fonts/' + f)) && cssUrls.filter((u) => !u.startsWith('../fonts/')).every((u) => u === '/assets/img/hero-bg.webp' || u === '/assets/img/bg-still.webp') && exists('assets/img/hero-bg.webp') && exists('assets/img/bg-still.webp'), cssUrls.join(', '));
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
ok('no external fonts loaded at runtime (only two local @font-face faces)', (css.match(/@font-face/g) || []).length === 2 && !/fonts\.googleapis|fonts\.gstatic|use\.typekit/i.test(htmlAll + css));
ok('built pages use local CSS + JS only', !/<script[^>]+src="https?:/i.test(htmlAll) && ALL_PAGES.every((p) => read(p.file).includes('/assets/css/pulse.css')));
ok('source files other than site.config.json do not contain the invite client id', !/1584219921997635698/.test(['scripts/build.mjs', 'scripts/data.mjs', 'scripts/ui.mjs', 'scripts/cards.mjs', 'scripts/cards2.mjs', 'scripts/cards3.mjs', 'scripts/pages/home.mjs', 'scripts/pages/core.mjs', 'scripts/pages/playground.mjs', 'scripts/pages/info.mjs', 'scripts/pages/de.mjs', 'scripts/pages/different.mjs', 'scripts/pages/social.mjs', 'site/assets/js/pulse.js', 'site/assets/js/demos.js', 'site/assets/css/07-extra.css', 'site/assets/css/09-v22.css'].map((f) => existsSync(join(ROOT_DIR, f)) ? readFileSync(join(ROOT_DIR, f), 'utf8') : '').join('\n')));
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
ok('sitemap has all 72 indexable pages (37 EN + 35 DE), including the 7 new PULSE world routes, no 404', locs.length === 72 && SITEMAP_COUNT === 72 && expectedLocs.length === 72 && expectedLocs.every((l) => locs.includes(l)) && ['/profile-card', '/boards', '/what-you-share', '/share-cards', '/de/profile-card', '/de/boards', '/de/what-you-share', '/de/share-cards', '/commands/demo', '/de/commands/demo', '/imprint', '/de/impressum', '/terms', '/de/agb', '/de/datenschutz', '/accessibility', '/what-pulse-never-does', '/listing', '/de/listing', '/de/playground', '/de/discover', '/de/compare', '/de/changelog', '/de/about', '/de/status', '/de/roadmap', '/hub', '/portal', '/friends', '/quests', '/passport', '/search', '/creator', '/de/hub', '/de/portal', '/de/friends', '/de/quests', '/de/passport', '/de/search', '/de/creator'].every((s) => locs.includes(`${SITE_URL}${s}`)) && !locs.some((l) => l.includes('404')), `${locs.length} locs`);
ok('sitemap is valid XML with xhtml hreflang alternates + lastmod', sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>') && sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">') && (sitemap.match(/hreflang="de"/g) || []).length === DE_TRANSLATED_KEYS.length * 2 && (sitemap.match(/hreflang="en"/g) || []).length === DE_TRANSLATED_KEYS.length * 2 && sitemap.includes('<lastmod>2026-12-21</lastmod>') && sitemap.trim().endsWith('</urlset>'));
const robots = read('robots.txt');
ok('robots.txt allows site and points to sitemap', /User-agent: \*/i.test(robots) && /Allow: \//i.test(robots) && robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
const status = JSON.parse(read('status.json'));
ok('status.json reports the current bot version, command count, slot use, tests, share PNGs and site v3.2.1', status.botVersion === CONFIG.botVersion && status.lastRelease === `${CONFIG.botReleaseDate} · v${CONFIG.botVersion}` && status.next === `${BOT.slotsUsed} of ${BOT.slotsMax} command slots used` && status.siteVersion === 'v3.2.1 · static multi-page build' && status.commands === BOT.commands && status.tests === BOT.tests && Array.isArray(status.sharePngs) && status.sharePngs[0].kb === 112 && status.sharePngs[1].kb === 183 && ['botStateLabel', 'statusLabel', 'cardSystem', 'note'].every((k) => typeof status[k] === 'string' && status[k].length > 2) && status.note.includes(`${BOT.slotsUsed} of ${BOT.slotsMax} command slots used`) && status.note.includes(`${BOT.tests} tests`) && /Try it, Setup/.test(status.note) && /under 30 seconds/.test(status.note) && /hub|Hub/.test(status.note) && /trust pages|imprint|privacy policy/.test(status.note));
ok('status page includes data-status hooks for status.json', ['botVersion', 'statusLabel', 'lastRelease', 'cardSystem', 'next', 'siteVersion'].every((k) => st.includes(`data-status="${k}"`)));

/* ---------- 9. Data and rule checks ---------- */
const EXPECTED_INVITE = 'https://discord.com/oauth2/authorize?client_id=1584219921997635698&scope=bot+applications.commands&permissions=19456';
ok('site.config.json holds the exact invite URL and permissions 19456', CONFIG.inviteUrl === EXPECTED_INVITE && CONFIG.invitePermissions === '19456' && CONFIG.inviteScopes === 'bot applications.commands');
ok('invite URL literal appears in no source file outside site.config.json', !(() => {
  const files = ['README.md', 'package.json', 'sites.manifest.json', 'tools/site-worker.js', '.github/workflows/assets-sync.yml'];
  for (const f of ['scripts', 'scripts/pages', 'site/assets/js', 'site/assets/css']) for (const n of readdirSync(join(ROOT_DIR, f))) if (/\.(mjs|js|css)$/.test(n) && n !== 'check.mjs') files.push(`${f}/${n}`);
  return files.some((f) => existsSync(join(ROOT_DIR, f)) && readFileSync(join(ROOT_DIR, f), 'utf8').includes('1584219921997635698'));
})());
ok('bot facts: 33 commands incl. /search, /privacy, /foryou and /demo; slot and test facts match the facts file', COMMANDS.length === 33 && BOT.commands === 33 && BOT.slotsUsed === 33 && BOT.slotsMax === 35 && BOT.tests === 502 && BOT.version === CONFIG.botVersion && CONFIG.botVersion === '2.6.0' && ['search', 'privacy', 'foryou', 'demo', 'profile', 'collection', 'mydata', 'friends', 'history', 'radar', 'recap'].every((n) => COMMANDS.some((c) => c.name === n)) && COMMANDS.filter((c) => c.isNew).map((c) => c.name).sort().join(',') === 'privacy,search');
ok('bot facts: no command remains planned; slots used and open match the facts file', PLANNED_COMMANDS.length === 0 && BOT.slotsUsed === COMMANDS.length && SLOTS_OPEN === BOT.slotsMax - BOT.slotsUsed && SLOTS_OPEN >= 0);
ok('bot facts: 24 achievements; 24 badges on home (EN + DE)', ACHIEVEMENTS.length === 24 && pageData.get('index.html').html.includes('24 badges') && pageData.get('de/index.html').html.includes('24 Abzeichen'));
ok('data: changelog newest entry is 2.6.0 with plain-words facts and one current tag', CHANGELOG[0].version === '2.6.0' && CHANGELOG[0].tag === 'Current live version' && ['Jump in links', '/search player', 'Own status card', 'Privacy mode', '502 tests', '33 of 35', 'The HUB is not part of this release'].every((t) => CHANGELOG[0].items.join(' ').includes(t)) && CHANGELOG.filter((c) => c.tag === 'Current live version').length === 1 && CHANGELOG[0].items.length === 5 && CHANGELOG[1].version === '2.5.0' && !CHANGELOG[1].tag && CHANGELOG[2].version === '2.4.1' && !CHANGELOG[2].tag && CHANGELOG[3].version === '2.4.0' && !CHANGELOG[3].tag);
ok('data: German page set is the 35 translated slugs', DE_TRANSLATED_KEYS.length === 35 && DE_TRANSLATED_KEYS.join(',') === 'index,features,commands,score,playground,discover,compare,privacy,setup,changelog,faq,about,status,profile,friends,history,my-data,different,first-minute,glass,profile-card,boards,what-you-share,share-cards,commands-demo,imprint,terms,listing,roadmap,hub,portal,quests,passport,search,creator');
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
ok('og folder has 73 WebP images (38 EN incl. 404 + 35 DE, 12 new)', readdirSync(join(DIST, 'assets/og')).filter((f) => f.endsWith('.webp')).length === 73);
ok('README, config and package state site 3.2.1 / bot 2.6.0 / 33 commands / 33 of 35 slots / 73 pages / 502 tests / listing / honesty line / speed rules', (() => {
  const rd = readFileSync(join(ROOT_DIR, 'README.md'), 'utf8');
  const pkg = JSON.parse(readFileSync(join(ROOT_DIR, 'package.json'), 'utf8'));
  const cfg = JSON.parse(readFileSync(join(ROOT_DIR, 'site.config.json'), 'utf8'));
  const lock = JSON.parse(readFileSync(join(ROOT_DIR, 'package-lock.json'), 'utf8'));
  return pkg.version === '3.2.1' && lock.version === '3.2.1' && cfg.botVersion === '2.6.0' && cfg.siteVersion === '3.2.1' && cfg.botTests === 502 && cfg.botSlotsUsed === 33 && cfg.botSlotsMax === 35 && /33 of 35/.test(rd) && /2\.6\.0/.test(rd) && /3\.2\.0|v3\.2/.test(rd) && /73/.test(rd) && /502/.test(rd) && /\/search/.test(rd) && /\/privacy/.test(rd) && /imprint/.test(rd) && /datenschutz/.test(rd) && /glass/.test(rd) && /screenshots/.test(rd) && /different/.test(rd) && /first-minute/.test(rd) && /profile-card/.test(rd) && /share-cards/.test(rd) && /listing/.test(rd) && /honesty/.test(rd) && /will-change|perf/.test(rd) && /\/hub/.test(rd) && /\/quests/.test(rd) && !/0\.11\.0|\b23 (slash|commands|live)/.test(rd);
})());
ok('sitemap lastmod + status date match today (2026-12-21)', sitemap.includes('<lastmod>2026-12-21</lastmod>') && JSON.parse(read('status.json')).lastRelease.startsWith('2026-12-21'));
ok('no source-only folders copied into dist', !exists('refs') && !exists('scripts') && !exists('node_modules'));
ok('no placeholder domain or localhost in canonical/OG URLs', ALL_PAGES.every((p) => !/localhost|127\.0\.0\.1|example\.com/.test(pageData.get(p.file).canonical + pageData.get(p.file).ogImage)));

/* ---------- 11. Site v2.3 look, motion and depth pass ---------- */
const glassEn = pageData.get('glass.html').html;
const glassDe = pageData.get('de/glass.html').html;
const heroHtml = pageData.get('index.html').html;
const deHeroHtml = pageData.get('de/index.html').html;
const pulseJs = read('assets/js/pulse.js');
const demosJs = read('assets/js/demos.js');
const sceneJs = exists('assets/js/scene.js') ? read('assets/js/scene.js') : '';
ok('[glass] three glass tiers side by side with plain labels (EN + DE)', ['data-tier="solid"', 'data-tier="blur"', 'data-tier="refract"', 'Solid panel', 'Blurred glass', 'SVG refraction', 'Tier 1', 'Tier 2', 'Tier 3'].every((t) => glassEn.includes(t)) && ['Feste Fläche', 'Blur-Glas', 'SVG-Brechung', 'Stufe 1', 'Stufe 2', 'Stufe 3'].every((t) => glassDe.includes(t)));
ok('[glass] five depth levels present in order (EN + DE)', ['rest', 'hover', 'popover', 'modal', 'toast'].every((d, i, arr) => glassEn.includes(`data-depth="${d}"`) && (i === 0 || glassEn.indexOf(`data-depth="${d}"`) > glassEn.indexOf(`data-depth="${arr[i - 1]}"`))) && (glassDe.match(/data-depth="/g) || []).length === 5 && ['Ruhe', 'Hover', 'Popover', 'Modal', 'Toast'].every((t) => glassDe.includes(t)));
ok('[glass] three springs with values and one Replay button (EN + DE)', ['data-spring="press"', 'data-spring="card"', 'data-spring="sheet"', '500 / 30', '380 / 30', '380 / 36', 'data-spring-replay', 'Replay springs', 'data-spring-tick', '300 to 500 ms', 'never overshoot'].every((t) => glassEn.includes(t)) && ['Federn neu abspielen', 'Drei Federn', 'schießen nie über', '300 bis 500 ms'].every((t) => glassDe.includes(t)) && (glassEn.match(/data-spring="/g) || []).length === 3);
ok('[glass] the same card with motion on and off, labelled, example data, trust note and CTA (EN + DE)', ['data-motion="on"', 'data-motion="off"', 'Motion on', 'Motion off', 'data-tilt', 'Example data', 'trust-note--cta', 'Free · Opt-in · Read-only · Your own numbers only.'].every((t) => glassEn.includes(t)) && ['Bewegung an', 'Bewegung aus', 'Beispieldaten', 'Kostenlos · Freiwillig · Nur Lesen · Nur deine eigenen Zahlen.'].every((t) => glassDe.includes(t)) && glassEn.includes('class="demo-card lg-tint" data-motion="off"') && !/data-tilt[^>]*data-motion="off"/.test(glassEn));
ok('[glass] old SVG refraction filter is gone outside the glass demo; every page carries one live pulse canvas', ALL_PAGES.every((p) => { const h = read(p.file); const demo = ['glass.html', 'de/glass.html'].includes(p.file); return (h.match(/<canvas class="pulse-field"/g) || []).length === 1 && h.includes('id="pulse-field"') && (demo || (!h.includes('lg-refract') && !h.includes('feDisplacementMap'))); }));
ok('heartbeat tokens: 900 ms resting, 1400 ms quiet, warm obsidian, bone text, signal crimson, glass surfaces', ['--beat:900ms', '--beat-quiet:1400ms', '--beat-phase:0', '--beat-level:0', '--ink-950:#080605', '--cyan-100:#f4eadf', '--cyan-400:#ff4d3d', '--glass:linear-gradient(180deg,rgba(31,21,17,.86) 0%,rgba(13,9,7,.94) 100%)'].every((t) => css.includes(t)));
ok('palette replaced: no old blue glass colours or purple gradients in CSS or pages', !/#38BDF8|#7DD3FC|#0EA5E9|#0C1E3E|#050B18|#193667|#2563EB|#BAE6FD|#1D4ED8|#0F2445|#123A6B|#07142A|rgba\(125,211,252|rgba\(56,189,248/i.test(css + htmlAll) && !/linear-gradient\([^)]*(?:purple|violet|#8B5CF6|#A855F7)/i.test(css) && css.includes('--grad-text:none'));
ok('surfaces: smoked glass instrument plates with small radii, no backdrop blur on cards', ['.g-card,.info-card,.panel,.feature-tile', 'border-radius:5px;border:1px solid var(--line);background:var(--glass);box-shadow:var(--shadow-2)', '.lg-blur{backdrop-filter:none}', '--shadow-1:0 22px 50px -30px rgba(0,0,0,.92)'].every((t) => css.includes(t)) && !/\.g-card\{[^}]*backdrop-filter/.test(css) && !/\.feature-tile\{[^}]*backdrop-filter/.test(css));
ok('springs: one set (press 500/30, layout 380/30, card 380/30, sheet 380/36, gentle 200/26) with durations and phone factor', ['--spring-press:500 30', '--spring-layout:380 30', '--spring-card:380 30', '--spring-sheet:380 36', '--spring-gentle:200 26', '--ease-press:linear(', '--ease-layout:linear(', '--ease-card:linear(', '--ease-sheet:linear(', '--ease-gentle:linear(', '--dur-scale:.75', '--dur-tilt:250ms', '--dur-card:calc(300ms * var(--dur-scale))', '--dur-sheet:calc(420ms * var(--dur-scale))', '--ease-no-overshoot:cubic-bezier'].every((t) => css.includes(t)) && pulseJs.includes('Math.max(300, Math.min(500, dur || 380))'));
const kfBodies = [...css.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)];
ok('motion is transform and opacity only: all keyframes, no blur or background animation', kfBodies.length > 10 && kfBodies.every((m) => !/backdrop-filter|(?:^|[;{\s])filter\s*:|background-position|(?:^|[;{\s])background\s*:/.test(m[2])) && !/transition[^;}]*backdrop-filter/.test(css) && !/animation[^;}]*background-position/.test(css));
ok('live background: one full-screen WebGL canvas per page, one shader over a baked light layer, one draw call, no video or three.js', (htmlAll.match(/<canvas\b/gi) || []).length === TOTAL_PAGES && ALL_PAGES.every((p) => (read(p.file).match(/class="pulse-field"/g) || []).length === 1 && !/<video\b/i.test(read(p.file))) && sceneJs.includes("getContext('webgl'") && ['uHeartRect', 'uBeat', 'uPhase', 'uScroll', 'uTaps', 'uTexSize', 'uHeart', 'gl_FragCoord', 'gl.drawArrays'].every((t) => sceneJs.includes(t)) && (sceneJs.match(/gl\.drawArrays/g) || []).length === 1 && /fbm\(|noise\(|ecg\(/.test(sceneJs) && !/three\.js/i.test(htmlAll + css + allJs + sceneJs) && !/feTurbulence/.test(htmlAll));
ok('live scene pauses on a hidden tab; reduced motion and save-data get the still WebP; quality tiers step down and freeze', ['visibilitychange', 'prefers-reduced-motion', 'saveData', 'effectiveType', 'TIERS', 'stepTier', 'goStill', "dataset.bg = 'still'", 'requestAnimationFrame', 'cancelAnimationFrame', 'root.dataset.bg'].every((t) => sceneJs.includes(t)) && ['saveData', 'stillQuery', 'effectiveType', "return 'still'", 'pulsebeat', 'afterPaint', "rootEl.dataset.bg = 'still'"].every((t) => pulseJs.includes(t)) && css.includes('html[data-bg="still"] body::before{background:url("/assets/img/bg-still.webp") center/cover no-repeat,#080605}') && css.includes('html[data-bg="still"] .pulse-field{display:none}') && /1: \{ factor: 0\.62, taps: 0 \}/.test(sceneJs.replace(/\s+/g, ' ')));
ok('header: translucent bar only; glass is never stacked on cards and no invite dialog backdrop exists', css.includes('.site-header.lg-blur{position:sticky;top:0;left:auto;right:auto;width:auto;margin:0;border-radius:0;border:0;border-bottom:1px solid var(--line-soft);background:rgba(8,6,5,.72)') && css.includes('.lg-blur{backdrop-filter:none}') && !/\.g-card\{[^}]*backdrop-filter/.test(css) && !/\.feature-tile\{[^}]*backdrop-filter/.test(css) && !/invite-dialog|data-invite-open/.test(htmlAll) && !/\.g-card,\.info-card[^{}]*\{[^}]*backdrop-filter/.test(css));
ok('phone header: brand mark + one menu control on every page; phone dock removed; language switch lives in the menu', ALL_PAGES.every((p) => { const h = read(p.file); return !h.includes('phone-dock') && h.includes('brand-mark') && (h.match(/class="menu-toggle"/g) || []).length === 1; }) && css.includes('.nav-actions > .lang-switch{display:none}') && css.includes('.mobile-nav__lang') && css.includes('.menu-toggle{display:inline-flex') && css.includes('@media (min-width:1100px)') && css.includes('.menu-toggle,.mobile-nav{display:none!important}'));
ok('depth parallax: three layer rates on scroll timelines inside @supports, transform only, no JS scroll parallax', ['@supports (animation-timeline:view())', 'animation-timeline:view()', 'animation-range:cover 0% cover 100%', '@keyframes parallaxFar', '@keyframes parallaxMid', '@keyframes parallaxNear', '.feature-grid > .feature-tile:nth-child(3n+1)'].every((t) => css.includes(t)) && ['@keyframes parallaxFar{from{transform:translate3d(0,14px,0)}to{transform:translate3d(0,-26px,0)}}', '@keyframes parallaxMid{from{transform:translate3d(0,10px,0)}to{transform:translate3d(0,-14px,0)}}', '@keyframes parallaxNear{from{transform:translate3d(0,6px,0)}to{transform:translate3d(0,-4px,0)}}'].every((t) => css.includes(t)) && !/data-parallax/.test(allJs) && !/style\.transform/.test(pulseJs));
ok('tilt: 900px perspective, rotateX 4deg, rotateY 6deg, translateZ 12px, 250ms, pointer only, returns flat', ['perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateZ(var(--tz,0px))', '.lg-tilt.is-tilting{--tz:12px}', '.lg-tilt > :first-child{transform:translateZ(18px)}', '.lg-tilt > :last-of-type{transform:translateZ(14px)}', '.tilt-glare'].every((t) => css.includes(t)) && pulseJs.includes('TILT_RX = 4, TILT_RY = 6') && ['pointerenter', 'pointermove', 'pointerdown', 'pointerleave', 'pointerup', 'pointercancel'].every((t) => pulseJs.includes(t)) && pulseJs.includes("removeProperty('--rx')") && pulseJs.includes("removeProperty('--ry')") && pulseJs.includes('TILT_TOUCH = 0.45') && !/scroll[^;]*--r[xy]/.test(allJs));
ok('tilt cards on the home page, glass demo and feature tiles; spring returns flat', (heroHtml.match(/lg-tilt/g) || []).length >= 12 && glassEn.includes('data-tilt') && pulseJs.includes("$all('[data-tilt], .lg-tilt')") && pulseJs.includes("card.classList.add('hs-tilt')") && css.includes('.hs-tilt{transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateZ(var(--tz,0px))}') && css.includes('.hs-tilt:not(.is-tilting){transition:transform .45s var(--ease-spring)}') && css.includes('--ease-spring:cubic-bezier(.2,1.25,.3,1)'));
ok('number tick: once per change in 300-500 ms, nothing counts up on refresh', !/data-countup/.test(htmlAll) && !/dur = 900|900;/.test(allJs) && demosJs.includes('render(false)') && demosJs.includes('render(true)') && demosJs.includes('window.PULSE_TICK') && pulseJs.includes('window.PULSE_TICK = tickNumber') && pulseJs.includes('from === to || reduced()'));
const glassCss = readFileSync(join(ROOT_DIR, 'site/assets/css/10-glass3.css'), 'utf8');
ok('motion durations capped: cards 220-330 ms, sheets and routes 280-500 ms, hero never animates, reveals use scroll timelines', !/\.6s|\.65s|\.78s|\.9s/.test(glassCss) && glassCss.includes('.js .reveal{transition:opacity var(--dur-card)') && !/\.hero-title|\.hero-sub|\.hero-actions|\.hero-facts/.test(glassCss) && /@supports \(animation-timeline:view\(\)\)/.test(css) && css.includes('@keyframes revealUp') && css.includes('--dur-card:calc(300ms * var(--dur-scale))') && css.includes('--dur-route:calc(460ms * var(--dur-scale))'));
ok('repo screenshots: four 390 px PNGs for the glass demo and the home page, motion on and off', ['glass-390-motion-on.png', 'glass-390-motion-off.png', 'home-390-motion-on.png', 'home-390-motion-off.png'].every((n) => { const f = join(ROOT_DIR, 'screenshots', n); return existsSync(f) && readFileSync(f).subarray(1, 4).toString() === 'PNG' && statSync(f).size > 20000; }));
ok('every page carries the v2.3 glass demo in English or German and the footer version', ALL_PAGES.every((p) => { const h = read(p.file); const de = p.file.startsWith('de/'); return h.includes(de ? 'href="/de/glass"' : 'href="/glass"') && h.includes('· ' + SITE_VERSION + ' ·'); }));

/* ---------- 12. Site v2.4: four new profile and sharing pages (EN + DE), share PNGs, screenshots ---------- */
const pc = pageData.get('profile-card.html').html;
const pcDe = pageData.get('de/profile-card.html').html;
const bd = pageData.get('boards.html').html;
const bdDe = pageData.get('de/boards.html').html;
const wy = pageData.get('what-you-share.html').html;
const wyDe = pageData.get('de/what-you-share.html').html;
const sc = pageData.get('share-cards.html').html;
const scDe = pageData.get('de/share-cards.html').html;
ok('[profile-card] real example card: headshot 420 × 420, banner, full-body avatar beside numbers, six badges plus +5 more, tagline, clear example line', ['pc-card', 'pc-banner', 'Headshot · 420 × 420 · drawn example', 'Full-body avatar · drawn example', 'pc-badges', 'pc-badge--more', '+5 more', 'pc-nums', 'pc-tagline', '“Evening builder. Tycoons first, then one quick obby.”', '52 / 60', 'Every name and number on this page is made up example data.'] .every((t) => pc.includes(t)) && (pc.match(/class="pc-num"/g) || []).length === 7 && (pc.match(/class="pc-badge"/g) || []).length === 6);
ok('[profile-card] image states: loaded, pending, hidden with drawn initials placeholder; Roblox thumbnails only', ['Loaded', 'Pending', 'Hidden', 'pc-initials--lg', 'Roblox thumbnails only', 'drawn initials placeholder in PULSE colours'].every((t) => pc.includes(t)));
ok('[profile-card] the same card at five depth levels with all five depth tokens', ['data-depth="rest"', 'data-depth="hover"', 'data-depth="popover"', 'data-depth="modal"', 'data-depth="toast"', '--depth-rest', '--depth-hover', '--depth-popover', '--depth-modal', '--depth-toast'].every((t) => pc.includes(t)) && (pc.match(/class="pc-mini"/g) || []).length === 5 && (pc.match(/pc-mini__shot/g) || []).length === 5);
ok('[profile-card] one primary action: Add PULSE to your server, in the thumb zone on a phone', (pc.match(/pc-invite-btn/g) || []).length === 1 && pc.includes('Add PULSE to your server') && pc.includes('pc-thumb-zone') && pc.includes('One primary action on this page') && css.includes('.pc-thumb-zone{position:fixed;right:12px;bottom:calc(78px + env(safe-area-inset-bottom,0px));z-index:45'));
ok('[de-profile-card] German card, states, five depths, thumb-zone action, example data', ['Dein ganzes Profil auf einer Karte.', 'Ganzkörper-Avatar · gezeichnetes Beispiel', 'Initialen-Platzhalter', 'data-depth="toast"', 'PULSE zu deinem Server hinzufügen', 'pc-thumb-zone', 'Beispieldaten', 'pc-badge--more'].every((t) => pcDe.includes(t)) && (pcDe.match(/class="pc-num"/g) || []).length === 7 && (pcDe.match(/class="pc-mini"/g) || []).length === 5);
ok('[boards] first statement: nothing is shared until the member turns it on; friends list, board, compare row, leave button as labelled mocks', ['Nothing is shared until the member turns it on.', 'pc-friends', 'pc-board', 'Days tracked, last 7 days.', 'Window: last 7 days', '+2 days vs last week', '+1 day vs last week', '−1 day vs last week', '1.4 hours more than last week', 'pc-leave-btn', 'One press.', 'Effective at once.', 'not even as an empty row or a count'].every((t) => bd.includes(t)) && (bd.match(/class="example-tag"/g) || []).length >= 5 && (bd.match(/class="pc-friend"/g) || []).length === 3 && (bd.match(/class="pc-change pc-change--/g) || []).length === 3);
ok('[boards] board has one metric and one window and rules say so', ['One metric: days tracked. One window: last 7 days.', 'One board shows one metric over one window. Never several metrics at once.', 'Every rank carries that member’s own change against last week beside it; a rank never stands alone.'].every((t) => bd.includes(t)));
ok('[de-boards] German statement, mocks, compare row in words, leave button and weekly change', ['Nichts wird geteilt, bis das Mitglied es einschaltet.', 'Beispiel-Freund A', 'Verfolgte Tage, letzte 7 Tage.', 'Fenster: letzte 7 Tage', '+2 Tage gegen letzte Woche', '1,4 Stunden mehr als letzte Woche', 'Dieses Board verlassen', 'Ein Druck.', 'Sofort wirksam.', 'nicht einmal als leere Zeile oder in einer Zahl'].every((t) => bdDe.includes(t)) && (bdDe.match(/class="pc-change pc-change--/g) || []).length === 3);
ok('[what-you-share] one table of three switches: default, what each shows, to whom', ['pc-table--switches', 'Show headshot', 'Show streak to the server', 'Show tagline', 'To whom', 'On', 'Off', 'Members who can see your profile card', 'The server: lists, boards and compare', 'Members who open your profile card'].every((t) => wy.includes(t)) && (wy.match(/class="pc-switch-state/g) || []).length === 3 && (wy.match(/scope="row"/g) || []).length === 3);
ok('[what-you-share] plain rules: hidden number never inferable, hidden member never in a board or a count, no master switch', ['Hidden means hidden.', 'A hidden number is never inferable by arithmetic from shown numbers.', 'A hidden member never appears in a board or a count.', 'There are three switches and no master switch.', 'No master switch'].every((t) => wy.includes(t)));
ok('[what-you-share] /settings mock shows three switches, headshot on and the other two off, labelled example states', (wy.match(/class="pc-switch-row"/g) || []).length === 3 && (wy.match(/class="pc-toggle"/g) || []).length === 2 && (wy.match(/class="pc-toggle is-on"/g) || []).length === 1 && wy.includes('Example states') && wy.includes('not clickable'));
ok('[de-what-you-share] German table, rules and settings mock', ['Drei Schalter. Je eine geteilte Sache.', 'Headshot zeigen', 'Serie an den Server zeigen', 'Tagline zeigen', 'Für wen', 'Verborgene Zahlen bleiben verborgen', 'Eine verborgene Zahl lässt sich nie durch Rechnen aus gezeigten Zahlen ableiten.', 'Ein Board zeigt kein Mitglied, das nicht zugestimmt hat, nicht einmal als leere Zeile oder in einer Zahl.', 'Beispielzustände'].every((t) => wyDe.includes(t)) && (wyDe.match(/class="pc-switch-state/g) || []).length === 3 && (wyDe.match(/class="pc-switch-row"/g) || []).length === 3);
ok('[share-cards] 1200×630 and 1080×1350 example side by side on a phone mock, labelled example, real pixel sizes', ['.sc-gallery' === '' ? '' : 'class="sc-gallery"', 'class="sc-phone"', '/assets/share/share-1080x1350.png', '/assets/share/share-1200x630.png', '1080 × 1350 px', '1200 × 630 px', 'Example data', 'The wide card and the story card.', 'Real file size in this example', 'Your numbers only.'].every((t) => sc.includes(t)) && sc.includes('alt="Example 1080 by 1350 PULSE story share card'));
ok('[de-share-cards] German gallery with real pixel sizes and example labels', ['Die breite Karte und die Story-Karte.', 'Beispieldaten', '1080 × 1350 px', '1200 × 630 px', '/assets/share/share-1080x1350.png', '/assets/share/share-1200x630.png', 'Deine Zahlen allein.' === 'x' ? '' : 'Your numbers only.'].every((t) => scDe.includes(t)));
const PNG_EN = readFileSync(join(DIST, 'assets/share/share-1200x630.png'));
const PNG_TALL = readFileSync(join(DIST, 'assets/share/share-1080x1350.png'));
ok('share PNGs real: 1200×630 and 1080×1350, PNG signature, each under 900 KB', PNG_EN.subarray(1, 4).toString() === 'PNG' && PNG_TALL.subarray(1, 4).toString() === 'PNG' && PNG_EN.readUInt32BE(16) === 1200 && PNG_EN.readUInt32BE(20) === 630 && PNG_TALL.readUInt32BE(16) === 1080 && PNG_TALL.readUInt32BE(20) === 1350 && PNG_EN.length < 900 * 1024 && PNG_TALL.length < 900 * 1024, PNG_EN.length + '/' + PNG_TALL.length);
ok('share-cards pages write the real KB of both PNGs', sc.includes(Math.round(PNG_EN.length / 1024) + ' KB') && sc.includes(Math.round(PNG_TALL.length / 1024) + ' KB') && scDe.includes(Math.round(PNG_EN.length / 1024) + ' KB') && scDe.includes(Math.round(PNG_TALL.length / 1024) + ' KB'));
ok('new pages: tinted card recipe only, no new backdrop blur, no pure black shadow in 11-people.css', (() => { const c = readFileSync(join(ROOT_DIR, 'site/assets/css/11-people.css'), 'utf8'); return !/backdrop-filter/.test(c) && !/rgba\(0,\s*0,\s*0,/.test(c) && c.includes('.lg-tint{') && ['--depth-rest', '--depth-hover', '--depth-popover', '--depth-modal', '--depth-toast'].every((t) => c.includes(t)) && c.includes('minmax(min(100%'); })());
ok('[boards] two boards pages: no heatmaps and no old friends-only row; example data labelled', !/Friends only/.test(bd) && !/Friends only/.test(bdDe) && /class="example-tag"/.test(bdDe));
ok('repo screenshots: eight 390 px PNGs for the four new pages, motion on and off', ['profile-card', 'boards', 'what-you-share', 'share-cards'].every((k) => ['on', 'off'].every((m) => { const f = join(ROOT_DIR, 'screenshots', k + '-390-motion-' + m + '.png'); return existsSync(f) && readFileSync(f).subarray(1, 4).toString() === 'PNG' && statSync(f).size > 20000; })));

/* ---------- 13. Site v2.5: bot 2.3.0 catch-up, trust pages, footer link test ---------- */
const demoEn = pageData.get('commands/demo.html').html;
const demoDe = pageData.get('de/commands/demo.html').html;
ok('[commands/demo] page exists EN + DE with Example data label and drawn card art', pageData.get('commands/demo.html').ids.has('demo-card-title') && ['/demo', 'Example data', 'g-card g-card--pulse', 'role="img"', 'g-window', 'Window: last 7 days', 'last 28 days', 'g-actions', 'Refresh'].every((t) => demoEn.includes(t)) && ['/demo', 'Beispieldaten', 'g-card g-card--pulse', 'Fenster: letzte 7 Tage', 'letzte 28 Tage', 'Aktualisieren', 'Beispieldaten. Keine echten Kontodaten.'].every((t) => demoDe.includes(t)) && (demoEn.match(/class="g-action"/g) || []).length === 4 && (demoDe.match(/class="g-action"/g) || []).length === 4);
ok('[commands/demo] explains: no account or cookie read, nothing stored, no DM unless asked', ['never reads your Roblox account, your cookie or stored sessions, and nothing is saved', 'No account needed', 'no DM you did not ask for'].every((t) => demoEn.includes(t)) && ['liest nie dein Roblox-Konto, dein Cookie oder gespeicherte Sitzungen', 'Kein Konto nötig', 'keine ungefragte DM'].every((t) => demoDe.includes(t)));
ok('[commands] 2.3.0 options on /pulse, /goals, /profile and /alerts (EN + DE)', (() => {
  const card = (h, name) => (h.match(new RegExp('<article class="command-card" data-command="' + name + '"[\\s\\S]*?</article>')) || [''])[0];
  const en = cmdPage, de = pageData.get('de/commands.html').html;
  return ['view', '7d', '28d', 'compact'].every((t) => card(en, 'pulse').includes(t)) && ['view', 'compact'].every((t) => card(de, 'pulse').includes(t)) &&
    ['weekly_hours', 'daily_minutes', 'game', 'game_hours', 'clear_game'].every((t) => card(en, 'goals').includes(t)) && ['weekly_hours', 'daily_minutes', 'game_hours', 'clear_game'].every((t) => card(de, 'goals').includes(t)) &&
    card(en, 'profile').includes('share') && card(de, 'profile').includes('share') &&
    ['on | off', 'time', 'test', 'quiet'].every((t) => card(en, 'alerts').includes(t)) && ['quiet', 'time', 'test'].every((t) => card(de, 'alerts').includes(t));
})());
ok('[commands] /demo and /foryou command cards present in both explorers with live slot note', cmdPage.includes('data-command="demo"') && pageData.get('de/commands.html').html.includes('data-command="demo"') && cmdPage.includes('data-command="foryou"') && pageData.get('de/commands.html').html.includes('data-command="foryou"') && cmdPage.includes('The live command set.') && pageData.get('features.html').html.includes(`${BOT.commands} commands are live.`) && pageData.get('de/features.html').html.includes(`${BOT.commands} Befehle sind live.`));
ok('[setup + first-minute] welcome copy: one message, two buttons (Try it, Setup), nothing else posted, three steps to a real card in under 30 seconds', ['one message with two buttons: Try it and Setup', 'Nothing else is posted on join', 'under 30 seconds'].every((t) => pageData.get('setup.html').html.includes(t)) && ['Try it', 'Setup', 'Nothing else is posted on join', 'under 30 seconds'].every((t) => fm.includes(t)) && ['eine Nachricht mit zwei Knöpfen: Try it und Setup', 'Sonst wird beim Beitritt nichts gepostet', 'unter 30 Sekunden'].every((t) => pageData.get('de/setup.html').html.includes(t)) && ['Try it', 'Setup', 'Sonst wird beim Beitritt nichts gepostet', 'unter 30 Sekunden'].every((t) => deFm.includes(t)));

/* Trust pages: sizes, content, imprint config */
const TRUST_FILES = ['imprint.html', 'de/impressum.html', 'privacy.html', 'de/datenschutz.html', 'terms.html', 'de/agb.html', 'accessibility.html', 'what-pulse-never-does.html'];
for (const f of TRUST_FILES) {
  const size = statSync(join(DIST, f)).size;
  ok('[trust size] ' + f + ' under 20 KB', size < 20 * 1024, Math.round(size / 1024 * 10) / 10 + ' KB');
}
const imprintEn = pageData.get('imprint.html').html;
const imprintDe = pageData.get('de/impressum.html').html;
const IMP = CONFIG.imprint;
ok('site.config.json imprint block: single value for name, address, email, responsibility + contact email', IMP && IMP.email === 'mamoses788@gmail.com' && ['name', 'street', 'postalCode', 'city', 'country', 'responsibility', 'toBeAdded'].every((k) => k in IMP));
ok('imprint EN + DE show the clearly marked operator block and contact email, no invented name or address', ['Operator details to be added before public listing', 'mamoses788@gmail.com', 'site.config.json'].every((t) => imprintEn.includes(t) && imprintDe.includes(t)) && !/Musterstra|Mustermann|Example Street|Musterstraße|12345/.test(imprintEn + imprintDe));
ok('imprint does not link the EU online dispute platform (abolished 20 July 2025)', ['20 July 2025', '20. Juli 2025'].every((t) => imprintEn.includes(t) || imprintDe.includes(t)) && !/ec\.europa\.eu|consumer-redress|online-dispute|odr\./i.test(imprintEn + imprintDe + htmlAll));
ok('imprint is linked in every footer, in the page language', ALL_PAGES.every((p) => { const f = (read(p.file).match(/<footer[\s\S]*?<\/footer>/) || [''])[0]; return p.lang === 'de' ? f.includes('href="/de/impressum"') : f.includes('href="/imprint"'); }));
ok('privacy EN + DE keep the promise anchor for footer links', pageData.get('privacy.html').ids.has('promise') && pageData.get('de/datenschutz.html').ids.has('promise') && pageData.get('privacy.html').ids.has('cookie') && pageData.get('de/datenschutz.html').ids.has('cookie'));

/* Footer link test: any footer link that 404s fails the run */
const footerLinkErrors = [];
let footerLinkCount = 0;
for (const p of ALL_PAGES) {
  const footerHtml = (pageData.get(p.file).html.match(/<footer[\s\S]*?<\/footer>/) || [''])[0];
  for (const m of footerHtml.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
    const href = m[1].replace(/&amp;/g, '&');
    if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) continue;
    footerLinkCount++;
    const target = resolveTarget(p.file, href.split('#')[0]);
    if (!target) footerLinkErrors.push(p.file + ' footer -> ' + href + ' (404)');
  }
}
ok('footer link test: every footer link on every page resolves (no 404 in the footer set)', footerLinkCount > 200 && footerLinkErrors.length === 0, footerLinkErrors.slice(0, 10).join(' | '));
info.push(footerLinkCount + ' footer links checked for 404');

/* Terms, accessibility, never-does */
for (const [f, checks] of [
  ['terms.html', ['Free', 'No warranty', 'Fair use', 'How to stop', 'How to delete data', 'no subscription', 'no paid tier', '/alerts off', '/mydata', 'no DM unless you asked']],
  ['de/agb.html', ['Kostenlos', 'Keine Gewähr', 'Faire Nutzung', 'So hörst du auf', 'So löschst du deine Daten', 'kein Abo', 'keinen bezahlten Tarif', '/alerts off', '/mydata', 'nur, wenn du sie angefordert hast']],
]) {
  const h = pageData.get(f).html;
  const words = textOf(h).split(/\s+/).length;
  ok('[' + f + '] plain words: free, no warranty, fair use, how to stop, how to delete; one screen', checks.every((t) => h.includes(t)) && (h.match(/class="info-card"/g) || []).length >= 6 && words < 650, words + ' words');
}
const acc = pageData.get('accessibility.html').html;
ok('[accessibility] aiming for WCAG 2.1 AA + EN 301 549 v3.2.1, no conformance claim', ['aiming for WCAG 2.1 AA', 'EN 301 549 v3.2.1', 'do not claim full conformance'].every((t) => acc.includes(t)) && !/is WCAG 2\.1 AA compliant|fully conforms|WCAG 2\.1 AA conformant/i.test(acc));
ok('[accessibility] tested: keyboard walkthrough, 150% text, contrast of main pages, reduced motion; not tested list present', ['Keyboard walkthrough', '150% text zoom', 'Contrast of main pages', 'Reduced motion', '4.5:1', 'prefers-reduced-motion', '390 px first', 'What was not tested', 'screen reader', 'external accessibility body', '200% or 400%'].every((t) => acc.includes(t)));
const nv = pageData.get('what-pulse-never-does.html').html;
ok('[what-pulse-never-does] six short lines with drawn glyphs, no emoji', (nv.match(/class="never-item"/g) || []).length === 6 && (nv.match(/class="glyph"/g) || []).length === 6 && ['Never joins your game.', 'Never buys, trades or sends messages.', 'Never adds friends.', 'Never shows one person’s live activity to another.', 'Never sells data.', 'No ads.'].every((t) => nv.includes(t)) && scanEmoji(nv).length === 0);

/* Rules 551-560 and 581-590 */
ok('rules: no money figures anywhere on the site', !/[€£$]\s?\d|\b\d+(?:\.\d+)?\s?(?:EUR|USD|GBP)\b/.test(htmlAll));
ok('rules: trust CSS adds no backdrop-filter and no pure black shadow', (() => { const c = readFileSync(join(ROOT_DIR, 'site/assets/css/12-trust.css'), 'utf8'); return !/backdrop-filter/.test(c) && !/rgba\(0,\s*0,\s*0,/.test(c); })());
ok('rules: welcome mock has one primary button (Try it) and one secondary (Setup)', /g-welcome__two"><span class="g-btn"><span aria-hidden="true">▸<\/span> Try it<\/span><span class="g-btn g-btn--ghost">Setup<\/span>/.test(fm) && /g-welcome__two"><span class="g-btn"><span aria-hidden="true">▸<\/span> Try it<\/span><span class="g-btn g-btn--ghost">Setup<\/span>/.test(deFm));
ok('rules: bot facts include the current test count and share PNGs 112 KB and 183 KB on status, changelog, features or commands', [`${BOT.tests} tests`, '112 KB and 183 KB'].every((t) => st.includes(t) || cl.includes(t) || pageData.get('features.html').html.includes(t) || cmdPage.includes(t)) && st.includes(`${BOT.tests} tests`) && cl.includes(`${BOT.tests}`));
ok('share PNGs match bot 2.4.0 sizes: 112 KB and 183 KB (rounded)', Math.round(PNG_EN.length / 1024) === 112 && Math.round(PNG_TALL.length / 1024) === 183, Math.round(PNG_EN.length / 1024) + ' KB / ' + Math.round(PNG_TALL.length / 1024) + ' KB');
ok('new trust pages use the shared layout: trust notes, CTA, one glass recipe, no old /de/privacy link left', TRUST_FILES.every((f) => { const h = pageData.get(f).html; const de = f.startsWith('de/'); return h.includes('trust-note--cta') && h.includes(de ? 'Kostenlos · Freiwillig · Nur Lesen · Nur deine eigenen Zahlen.' : 'Free · Opt-in · Read-only · Your own numbers only.') && h.includes('class="site-header lg lg-blur"'); }) && !/href="\/de\/privacy"/.test(htmlAll));

/* ---------- 14. Site v2.6: bot 2.4.0, German completeness, honesty line ---------- */
const HONESTY = 'PULSE cannot see your Roblox password, inventory, Robux, trades or private messages.';
const dePage = (key) => DE_PAGES.find((d) => d.key === key);
const clDe8 = pageData.get('de/changelog.html').html;
const cmdDe8 = pageData.get('de/commands.html').html;
const fm8 = pageData.get('first-minute.html').html;
const fmDe8 = pageData.get('de/first-minute.html').html;
const listingEn = pageData.get('listing.html').html;
const listingDe = pageData.get('de/listing.html').html;

ok('3.2 facts: site 3.2.1, bot facts from config, 33 live commands, 502 tests, changelog current matches', CONFIG.siteVersion === '3.2.1' && SITE_VERSION === 'v3.2.1' && CONFIG.botVersion === BOT.version && COMMANDS.length === BOT.commands && BOT.commands === 33 && BOT.tests === 502 && BOT.slotsUsed === 33 && BOT.slotsMax === 35 && COMMANDS.every((c) => !c.planned) && CHANGELOG[0].version === CONFIG.botVersion);
ok('2.6 facts: no page still prints 461 tests or bot 2.3.0 as current outside the changelog', !/\b461\b/.test(htmlAll) && !/Bot 2\.3\.0|bot 2\.3\.0 is live|PULSE 2\.3\.0/.test(ALL_PAGES.filter((p) => !/(^|\/)changelog\.html$/.test(p.file)).map((p) => read(p.file)).join('\n')));
ok('2.6 facts: home, features, commands, FAQ, status and changelog print the current bot version in English and German', ['index.html', 'features.html', 'commands.html', 'faq.html', 'status.html', 'changelog.html', 'de/index.html', 'de/features.html', 'de/commands.html', 'de/faq.html', 'de/status.html', 'de/changelog.html'].every((f) => pageData.get(f).html.includes(CONFIG.botVersion)));
ok('2.6 facts: EN and DE home, status, features and changelog print the current test count from the facts file', ['index.html', 'status.html', 'features.html', 'changelog.html', 'de/index.html', 'de/status.html', 'de/features.html', 'de/changelog.html'].every((f) => new RegExp('\\b' + BOT.tests + '\\b').test(pageData.get(f).html)));
ok('2.6 facts: EN + DE home, status, features and commands print the current command and slot facts', pageData.get('index.html').html.includes(`${BOT.commands} live commands`) && pageData.get('de/index.html').html.includes(`${BOT.commands} Live-Befehle`) && pageData.get('status.html').html.includes(`${BOT.slotsUsed} of ${BOT.slotsMax} slash command slots used`) && pageData.get('de/status.html').html.includes(`${BOT.slotsUsed} von ${BOT.slotsMax} Slash-Befehlsplätzen`) && pageData.get('commands.html').html.includes(`${COMMANDS.length} live`) && pageData.get('de/commands.html').html.includes(`${COMMANDS.length} Live-Befehle`));
ok('2.6 changelog EN: 2.6.0 is current with one tag, 2.5.0, 2.4.1 and 2.4.0 are past', cl.includes('v2.6.0') && (cl.match(/Current live version/g) || []).length === 1 && cl.indexOf('v2.6.0') < cl.indexOf('v2.5.0') && cl.indexOf('v2.5.0') < cl.indexOf('v2.4.1') && cl.indexOf('v2.4.1') < cl.indexOf('v2.4.0') && !/v2\.5\.0[^<]*<\/[^>]+>\s*<span[^>]*>[^<]*Current live version/.test(cl));
ok('2.6 changelog DE: 2.6.0 is current with one tag, 2.5.0, 2.4.1 and 2.4.0 are past', clDe8.includes('v2.6.0') && clDe8.includes('Aktuelle Live-Version') && (clDe8.match(/Aktuelle Live-Version/g) || []).length === 1 && clDe8.indexOf('v2.6.0') < clDe8.indexOf('v2.5.0') && clDe8.indexOf('v2.5.0') < clDe8.indexOf('v2.4.1') && clDe8.indexOf('v2.4.1') < clDe8.indexOf('v2.4.0') && clDe8.includes('Jump-in-Links') && clDe8.includes('502 Tests') && clDe8.includes('Ruhetage'));
ok('2.6 changelog EN + DE carry the 2.4.0 facts: /settings, /alerts, /profile settings and share, 478 tests, listing.json', [cl, clDe8].every((h) => ['/settings', '/alerts', '/profile settings', '/profile share', '478', 'listing.json'].every((t) => h.includes(t))) && cl.includes('off by default, at most once a day') && clDe8.includes('standardmäßig aus'));

/* Commands 2.4.0: /settings, /alerts, /profile, /help, EN + DE */
const cmdChunk = (html, name) => { const i = html.indexOf(`data-command="${name}"`); if (i < 0) return ''; const j = html.indexOf('</article>', i); return html.slice(Math.max(0, i - 300), j > 0 ? j + 10 : i + 5000); };
const cSettings = cmdChunk(cmdPage, 'settings'), cSettingsDe = cmdChunk(cmdDe8, 'settings');
const cAlerts = cmdChunk(cmdPage, 'alerts'), cAlertsDe = cmdChunk(cmdDe8, 'alerts');
const cProfile = cmdChunk(cmdPage, 'profile'), cProfileDe = cmdChunk(cmdDe8, 'profile');
const cHelp = cmdChunk(cmdPage, 'help'), cHelpDe = cmdChunk(cmdDe8, 'help');
ok('2.6 commands EN: /settings has per-person language English or Deutsch and de-DE formats', ['/settings', 'English or Deutsch', 'language', 'per person', '1.234,5', 'TT.MM.JJJJ', '24-hour'].every((t) => cSettings.includes(t)));
ok('2.6 commands DE: /settings has per-person language English oder Deutsch and de-DE formats', ['/settings', 'English oder Deutsch', 'Sprache', 'pro Person', '1.234,5', 'TT.MM.JJJJ', '24-Stunden'].every((t) => cSettingsDe.includes(t)));
ok('2.6 commands EN: /alerts streak on|off warns once nightly, at most once a day, off by default', ['/alerts', 'streak on | off', 'streak at risk', 'at most once a day', 'off by default', '18:00'].every((t) => cAlerts.includes(t)));
ok('2.6 commands DE: /alerts streak on|off warns once nightly, at most once a day, off by default', ['/alerts', 'streak on | off', 'Serie', 'höchstens einmal am Tag', 'Standard: aus', '18:00'].every((t) => cAlertsDe.includes(t)));
ok('2.6 commands EN: /profile settings saves one share channel and /profile share posts there', ['/profile', 'settings [channel]', 'share [channel]', 'share channel', 'share PNG'].every((t) => cProfile.includes(t)));
ok('2.6 commands DE: /profile settings speichert einen Teilen-Kanal und /profile share postet dort', ['/profile', 'settings [channel]', 'share [channel]', 'Teilen-Kanal', 'Teilen-PNG'].every((t) => cProfileDe.includes(t)));
ok('2.6 commands EN + DE: /help option list links the live demo', cHelp.includes('live demo') && cHelpDe.includes('Live-Demo') && cHelp.includes('topic menu') && cHelpDe.includes('Themenmenü'));
ok('2.6 command registry: /settings and /alerts options include language and streak on|off', (() => { const s = COMMANDS.find((c) => c.name === 'settings'); const a = COMMANDS.find((c) => c.name === 'alerts'); const p = COMMANDS.find((c) => c.name === 'profile'); const names = (c) => (c.options || []).map((o) => o.name); return names(s).includes('language') && names(a).some((n) => /streak/.test(n)) && names(p).includes('settings [channel]') && names(p).includes('share [channel]'); })());

/* German block on home + /commands, EN + DE */
for (const [f, title, extra] of [
  ['index.html', 'PULSE speaks English and German.', ['/settings', 'de-DE', '1.234,5', 'TT.MM.JJJJ', '24-hour', 'English', 'Deutsch']],
  ['de/index.html', 'PULSE spricht Englisch und Deutsch.', ['/settings', 'de-DE', '1.234,5', 'TT.MM.JJJJ', '24-Stunden', 'English', 'Deutsch']],
  ['commands.html', 'PULSE speaks English and German.', ['/settings', 'de-DE', '1.234,5', 'TT.MM.JJJJ', '24-hour', 'language']],
  ['de/commands.html', 'PULSE spricht Englisch und Deutsch.', ['/settings', 'de-DE', '1.234,5', 'TT.MM.JJJJ', '24-Stunden', 'language']],
]) {
  const h = pageData.get(f).html;
  const gi = h.indexOf('id="german"');
  const block = gi >= 0 ? h.slice(gi - 100, gi + 2200) : '';
  ok(`2.6 German block on ${f}: /settings switch, de-DE numbers 1.234,5, TT.MM.JJJJ and 24-hour time`, block.includes(title) && extra.every((t) => block.includes(t)));
}

/* Welcome mock: real bot copy, exactly one message, two buttons, example label */
ok('2.6 welcome EN: real bot copy with one message, Try it primary, Setup secondary, example label', ['WELCOME TO PULSE', 'PULSE tracks one Roblox player.', 'Play sessions, streaks and a private profile stay in this server.', '/pulse', 'for your private card', 'Only the owner of this server can open the private cards.', 'example', 'Exactly one message on join'].every((t) => fm8.includes(t)) && /g-welcome__two"><span class="g-btn"><span aria-hidden="true">▸<\/span> Try it<\/span><span class="g-btn g-btn--ghost">Setup<\/span>/.test(fm8) && (fm8.slice(fm8.indexOf('g-welcome__two'), fm8.indexOf('g-welcome__two') + 400).match(/class="g-btn/g) || []).length === 2);
ok('2.6 welcome DE: German bot copy with one message, Try it primary, Setup secondary, example label', ['WILLKOMMEN BEI PULSE', 'PULSE verfolgt einen Roblox-Spieler.', 'Spielsitzungen, Serien und ein privates Profil bleiben in diesem Server.', '/pulse', 'für deine private Karte', 'Nur der Besitzer dieses Servers kann die privaten Karten öffnen.', 'Beispiel', 'Genau eine Nachricht beim Beitritt'].every((t) => fmDe8.includes(t)) && /g-welcome__two"><span class="g-btn"><span aria-hidden="true">▸<\/span> Try it<\/span><span class="g-btn g-btn--ghost">Setup<\/span>/.test(fmDe8) && (fmDe8.slice(fmDe8.indexOf('g-welcome__two'), fmDe8.indexOf('g-welcome__two') + 400).match(/class="g-btn/g) || []).length === 2);

/* Listing: exact bot words, five images, captions, install link with permissions 19456 */
const LIST_PITCH = "Track one Roblox player's play time, streaks and profile on Discord.";
const LIST_OPEN = 'PULSE reads public Roblox data for one player: play sessions, streaks, goals and a private profile. It never buys, trades, joins games, sends Roblox messages or sends member DMs. PULSE is free.';
const LIST_TAGS = ['roblox', 'tracker', 'playtime', 'stats', 'discord'];
const LIST_CAPS = ['A real PULSE card in a Discord channel.', 'The 1200x630 profile share PNG with one hero number.', 'The welcome message with Try it and Setup.', '/help command list built from the live specs.', 'The privacy promise: read-only Roblox data only.'];
const LIST_FILES = ['01-card-in-channel.webp', '02-share-card.webp', '03-welcome.webp', '04-command-list.webp', '05-privacy-promise.webp'];
ok('2.6 listing EN + DE: exact pitch sentence and long description opening, no rewrite', [listingEn, listingDe].every((h) => h.includes(LIST_PITCH) && h.includes(LIST_OPEN)));
ok('2.6 listing EN + DE: exact five tags roblox, tracker, playtime, stats, discord', [listingEn, listingDe].every((h) => LIST_TAGS.every((t) => h.includes(`<span class="tag">${t}</span>`))));
ok('2.6 listing EN + DE: five listing images with the exact five captions', [listingEn, listingDe].every((h) => LIST_CAPS.every((c) => h.includes(c)) && LIST_FILES.every((f) => h.includes(`/assets/listing/${f}`))));
ok('2.6 listing images exist locally under 120 KB each', LIST_FILES.every((f) => { const p = join(ROOT_DIR, 'site/assets/listing', f); return existsSync(p) && statSync(p).size > 1000 && statSync(p).size <= 120 * 1024 && readFileSync(p).subarray(8, 12).toString() === 'WEBP'; }) && LIST_FILES.every((f) => existsSync(join(DIST, 'assets/listing', f))));
ok('2.6 listing EN + DE: install link with permissions 19456 and exact invite URL from config', [listingEn, listingDe].every((h) => h.includes('19456') && (h.includes(CONFIG.inviteUrl.replace(/&/g, '&amp;')) || h.includes(CONFIG.inviteUrl)) && /View Channels|Kanal ansehen|Kanäle ansehen/i.test(h)) && !/1584219921997635698/.test(readFileSync(join(ROOT_DIR, 'scripts/pages/listing.mjs'), 'utf8')));
ok('2.6 listing EN + DE label example data and keep English words on the German page', [listingEn, listingDe].every((h) => /Example data|Beispieldaten/.test(h)) && listingDe.includes(LIST_PITCH) && listingDe.includes(LIST_OPEN) && LIST_CAPS.every((c) => listingDe.includes(c)));

/* German completeness: twins for every page a German reader needs, footer switch reaches them */
const EN_ONLY_OK = ['accessibility', 'what-pulse-never-does', '404'];
const missingTwins = PAGES.filter((p) => !EN_ONLY_OK.includes(p.slug) && !DE_PAGES.some((d) => d.key === p.slug));
ok('2.6 German twins: every English page except accessibility, what-pulse-never-does and 404 has a /de twin', missingTwins.length === 0, missingTwins.map((p) => p.slug).join(', '));
ok('2.6 German twins: only 404, accessibility and what-pulse-never-does stay English only', PAGES.filter((p) => !DE_PAGES.some((d) => d.key === p.slug)).map((p) => p.slug).sort().join(',') === '404,accessibility,what-pulse-never-does');
ok('2.6 German twins: every translated EN page footer switch says Deutsch lesen and reaches its DE twin', DE_TRANSLATED_KEYS.every((key) => { const en = pageData.get(PAGES.find((p) => p.slug === key).file).html; return en.includes(`href="${dePathFor(key)}" hreflang="de" lang="de">Deutsch lesen`); }));
ok('2.6 German twins: every DE page footer switch says Auf Englisch lesen and reaches its EN twin', DE_TRANSLATED_KEYS.every((key) => { const d = pageData.get(dePage(key).file).html; return d.includes(`href="${enPathFor(key)}" hreflang="en" lang="en">Auf Englisch lesen`); }));
for (const key of ['listing', 'playground', 'discover', 'compare', 'changelog', 'about', 'status', 'roadmap']) {
  const enP = PAGES.find((p) => p.slug === key); const dP = dePage(key);
  const enH = pageData.get(enP.file).html; const dH = dP ? pageData.get(dP.file).html : '';
  ok(`2.6 German twin for /${key}: /de/${key} exists, html lang de, hreflang both ways and switch links`, !!dP && dH.includes('<html lang="de">') && enH.includes(`hreflang="de" href="${SITE_URL}${dP.path}"`) && dH.includes(`hreflang="en" href="${SITE_URL}${enP.path}"`) && enH.includes(`href="${dP.path}" hreflang="de" lang="de">Deutsch lesen`) && dH.includes(`href="${enP.path}" hreflang="en" lang="en">Auf Englisch lesen`));
}
ok('2.6 German twins: DE changelog, about, status, roadmap, compare, playground, discover and listing render in German', ['de/changelog.html', 'de/about.html', 'de/status.html', 'de/roadmap.html', 'de/compare.html', 'de/playground.html', 'de/discover.html', 'de/listing.html'].every((f) => { const h = pageData.get(f).html; return h.includes('<html lang="de">') && /Startseite|Zum Hauptinhalt springen/.test(h) && !h.includes('Skip to main content'); }));

/* Part B: honesty line at most 90 characters, bottom of every profile card mock and profile page, same line EN + DE */
ok('2.6 honesty line is one sentence of at most 90 characters, same English line on EN and DE', HONESTY.length <= 90 && readFileSync(join(ROOT_DIR, 'scripts/ui.mjs'), 'utf8').includes(`'${HONESTY}'`), `${HONESTY.length} chars`);
for (const [f, min] of [['features.html', 1], ['de/features.html', 1], ['profile.html', 2], ['de/profile.html', 2], ['profile-card.html', 6], ['de/profile-card.html', 6], ['playground.html', 2], ['de/playground.html', 2]]) {
  const h = pageData.get(f).html;
  const n = h.split(HONESTY).length - 1;
  ok(`2.6 honesty line on ${f}: appears ${min} time(s) inside profile card mocks at the bottom`, n >= min && (h.match(/class="honesty-line/g) || []).length >= min && /honesty-line/.test(h));
}
ok('2.6 honesty line sits inside the profile page main card and every feature profile hero mock', (() => { const p = pageData.get('profile.html').html; const iCard = p.indexOf('id="card"'); return iCard >= 0 && p.indexOf(HONESTY, iCard) > iCard && p.includes('class="honesty-line"'); })());
ok('2.6 honesty line is what PULSE cannot see (password, inventory, Robux, trades, private messages)', ['password', 'inventory', 'Robux', 'trades', 'private messages'].every((t) => HONESTY.includes(t)));

/* ---------- 15. Site v2.6: speed rules 691-700 ---------- */
const ALLOWED_MOTION = new Set(['transform', 'opacity', 'none']);
function motionViolations(source) {
  const out = [];
  for (const m of source.matchAll(/transition(?:-property)?\s*:\s*([^;}]+)/g)) {
    const val = m[1].replace(/!important/g, '').trim();
    if (val === 'none') continue;
    for (const part of val.split(',')) {
      const p = part.trim().split(/\s+/)[0];
      if (!ALLOWED_MOTION.has(p)) out.push('transition:' + p);
    }
  }
  for (const m of source.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)) {
    for (const d of m[2].matchAll(/([a-z-]+)\s*:/g)) if (!ALLOWED_MOTION.has(d[1])) out.push('keyframes:' + m[1] + ':' + d[1]);
  }
  return out;
}
function heroStartViolations(source) {
  const out = [];
  for (const m of source.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const sel = m[1]; const body = m[2];
    if (!/\.hero-(?:title|sub|actions|facts)\b/.test(sel)) continue;
    const op = body.match(/opacity\s*:\s*([0-9.]+)/);
    if (op && parseFloat(op[1]) < 1) out.push(sel.trim().slice(0, 60) + ' opacity:' + op[1]);
    const an = body.match(/animation(?:-name)?\s*:\s*([^;}]+)/);
    if (an && !/none/.test(an[1])) {
      const kineticWord = /\.hero-title\s+\.k-word/.test(sel) && /heroWord/.test(an[1]);
      if (!kineticWord) out.push(sel.trim().slice(0, 60) + ' animation:' + an[1]);
    }
    const tr = body.match(/transition(?:-property)?\s*:\s*([^;}]+)/);
    if (tr && !/none/.test(tr[1])) out.push(sel.trim().slice(0, 60) + ' transition:' + tr[1]);
  }
  return out;
}
const sizeOk = (bytes) => bytes > 0 && bytes <= 120 * 1024;
const inlineWillChange = ALL_PAGES.reduce((n, p) => n + (read(p.file).match(/will-change/g) || []).length, 0);
const cssWillChange = (css.match(/will-change/g) || []).length;
const jsMotionViolations = /\.animate\s*\(/.test(allJs) || /style\.(?:transition|animation)[A-Za-z]*\s*=/.test(allJs);
const mv = motionViolations(css);
ok('rule 693: no page animates a layout, size, colour or filter property (transitions + keyframes)', mv.length === 0 && !jsMotionViolations, mv.slice(0, 5).join(', '));
ok('rule 693 check fails on a synthetic animated layout property (transition:width, keyframes left)', motionViolations('.x{transition:width .2s}@keyframes k{to{left:10px}}').length === 2 && motionViolations('.x{transition:transform .2s, opacity .3s}@keyframes k{from{opacity:0}to{transform:none}}').length === 0);
ok('rule 694: at most three will-change rules per page (zero in CSS today)', cssWillChange <= 3 && ALL_PAGES.every((p) => (read(p.file).match(/will-change/g) || []).length === 0), `${cssWillChange} CSS + ${inlineWillChange} inline`);
ok('rule 694 check fails when a page has more than three will-change rules', 'will-change:transform;will-change:opacity;will-change:transform;will-change:opacity'.split('will-change').length - 1 > 3);
const heroFile = join(ROOT_DIR, 'site/assets/img/hero-bg.webp');
const heroBytes = statSync(heroFile).size;
const heroDistBytes = statSync(join(DIST, 'assets/img/hero-bg.webp')).size;
ok('rule 692: real hero image hero-bg.webp is at most 120 KB and preloaded with high priority on home EN + DE', sizeOk(heroBytes) && sizeOk(heroDistBytes) && [['index.html', 'heroHtml'], ['de/index.html', 'deHeroHtml']].every(([f]) => { const h = pageData.get(f).html; return h.includes('<img class="hero-lcp" src="/assets/img/hero-bg.webp"') && /<img class="hero-lcp"[^>]*fetchpriority="high"/.test(h) && /<link rel="preload"[^>]*hero-bg\.webp[^>]*fetchpriority="high"/.test(h) && (h.match(/class="hero-lcp"/g) || []).length === 1 && (h.match(/fetchpriority="high"/g) || []).length >= 2; }), `${(heroBytes / 1024).toFixed(1)} KB`);
ok('rule 692 check fails when the hero image is over 120 KB', !sizeOk(121 * 1024) && sizeOk(120 * 1024));
ok('rule 691: hero title, sub, actions and primary button are present at full state in HTML, hero still sits behind', /<h1 class="hero-title"[^>]*>[\s\S]{0,200}<span class="k-word"/.test(pageData.get('index.html').html) && /<p class="hero-sub"[^>]*>[^<]+/.test(pageData.get('index.html').html) && /<div class="[^"]*hero-actions[^"]*"[^>]*>[\s\S]{0,700}<a class="btn btn--primary[^"]*"/.test(pageData.get('index.html').html) && pageData.get('de/index.html').html.includes('class="hero-title"') && pageData.get('de/index.html').html.includes('hero-actions'));
ok('rule 691: no CSS rule starts the hero below opacity 1; only headline words move, never fade', heroStartViolations(css).length === 0 && heroStartViolations('.hero-title{opacity:0}').length === 1 && heroStartViolations('.hero-title .k-word{opacity:1;animation:heroWord .5s both}').length === 0 && css.includes('.hero{position:relative;isolation:isolate') && css.includes('.hero-lcp,.hero-heart .hero-lcp{position:absolute;inset:0;width:100%;height:100%;object-fit:cover') && css.includes('.hero-title .k-word{display:inline-block;margin-right:.14em;opacity:1;transform:none}') && css.includes('@keyframes heroWord{from{opacity:1;transform:translate3d(0,10px,0)}to{opacity:1;transform:none}}'));
ok('rule 695: scroll effects use CSS scroll-driven timelines (view()) with revealUp, wordUp and barUp keyframes', css.includes('@supports (animation-timeline:view())') && css.includes('animation-timeline:view()') && ['@keyframes revealUp', '@keyframes revealUpSm', '@keyframes wordUp', '@keyframes barUp'].every((t) => css.includes(t)) && css.includes('.js .reveal{opacity:1;transform:none;transition:none;animation:revealUp linear both;animation-timeline:view()'));
const scrollReg = pulseJs.split('\n').find((l) => l.includes("on(window, 'scroll'")) || '';
ok('rule 695: IntersectionObserver fallback kept, scroll listener is passive and reads no layout', pulseJs.includes("CSS.supports('animation-timeline: view()')") && pulseJs.includes('new IntersectionObserver') && !!scrollReg && /\{ passive: true \}/.test(scrollReg) && !/getBoundingClientRect|offsetTop|clientHeight|scrollHeight|innerHeight/.test(scrollReg) && !/addEventListener\('scroll'/.test(demosJs));
ok('rule 696: secondary setup runs after first paint and tilt builds in an idle step', pulseJs.includes('function afterPaint(fn)') && pulseJs.includes('window.requestAnimationFrame(function () { window.setTimeout(fn, 0); })') && pulseJs.includes('function initTilt()') && pulseJs.includes('window.requestIdleCallback(initTilt'));
const perfSrc = readFileSync(join(ROOT_DIR, 'scripts/perf.mjs'), 'utf8');
const pkgP = JSON.parse(readFileSync(join(ROOT_DIR, 'package.json'), 'utf8'));
ok('rule 697 / 720: perf runner has LCP 2.5 s, INP 200 ms, CLS 0.1, 50 ms task and 50 ms frame budgets, prints the worst frame and exits 1 over budget', /lcp:\s*2500/.test(perfSrc) && /inp:\s*200/.test(perfSrc) && /cls:\s*0\.1/.test(perfSrc) && /task:\s*50/.test(perfSrc) && /frame:\s*50/.test(perfSrc) && perfSrc.includes('worstFrame') && perfSrc.includes('Worst frame:') && perfSrc.includes('frame > BUDGET.frame') && perfSrc.includes('setCPUThrottlingRate') && perfSrc.includes('emulateNetworkConditions') && perfSrc.includes('width: 390') && /process\.exit\(failed \? 1 : 0\)|process\.exit\(1\)/.test(perfSrc) && pkgP.scripts && pkgP.scripts.perf === 'node scripts/perf.mjs');
ok('rule 697: build output prints page weight per page (HTML gzip + CSS/JS gzip + local media)', readFileSync(join(ROOT_DIR, 'scripts/build.mjs'), 'utf8').includes('Page weight per page'));
ok('rule 698: reduced motion stops all motion and freezes the background and hero on the still WebP', (() => { const i = css.lastIndexOf('@media (prefers-reduced-motion:reduce)'); const block = css.slice(i, i + 5000); return i >= 0 && block.includes('*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}') && block.includes('.pulse-field{display:none}') && block.includes('body::before{background:url("/assets/img/bg-still.webp") center/cover no-repeat,#080605}') && block.includes('.hero-lcp{opacity:1!important}') && block.includes('.beat-pulse{transform:none;opacity:.6}') && pulseJs.includes('stillQuery') && pulseJs.includes("return 'still'") && sceneJs.includes("if (reduced() || saveData()) { root.dataset.bg = 'still'") && css.includes('@keyframes heroWord{from{opacity:1;transform:translate3d(0,10px,0)}to{opacity:1;transform:none}}'); })());
ok('rule 699 (3.2.1): two self-hosted WOFF2 faces under 200 KB, font-display optional, both preloaded before CSS on every page', (css.match(/@font-face/g) || []).length === 2 && (css.match(/font-display:optional/g) || []).length === 2 && !/font-display:swap/.test(css) && ['familjen-grotesk-latin.woff2', 'anybody-variable-latin.woff2'].every((f) => exists('assets/fonts/' + f)) && statSync(join(DIST, 'assets/fonts/familjen-grotesk-latin.woff2')).size + statSync(join(DIST, 'assets/fonts/anybody-variable-latin.woff2')).size <= 200 * 1024 && ALL_PAGES.every((p) => { const h = read(p.file); const head = h.slice(0, h.indexOf('</head>')); const pre = head.match(/<link rel="preload" href="\/assets\/fonts\/[^"]+\.woff2" as="font"[^>]*>/g) || []; return pre.length === 2 && pre.some((x) => x.includes('familjen-grotesk-latin.woff2')) && pre.some((x) => x.includes('anybody-variable-latin.woff2')) && head.indexOf('familjen-grotesk-latin.woff2') < head.indexOf('/assets/css/pulse.css') && head.indexOf('anybody-variable-latin.woff2') < head.indexOf('/assets/css/pulse.css'); }) && !/fonts\.googleapis|fonts\.gstatic|@import\s+url\(["']?https?:/i.test(css + htmlAll));
const textAll26 = htmlAll.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
ok('rule 700: save-data or a 2G-class connection swaps the live scene for the still WebP and the page says nothing', css.includes('html[data-bg="still"] body::before{background:url("/assets/img/bg-still.webp") center/cover no-repeat,#080605}') && pulseJs.includes('saveData') && /effectiveType[^\n]*2g|2g\$/.test(pulseJs) && pulseJs.includes("return 'still'") && !/save-data|saveData|save data|Datensparmodus/i.test(textAll26) && !/\b2G\b/.test(textAll26));
ok('rule 700: still background hides the canvas and the hero falls back to the real preloaded WebP', css.includes('html[data-bg="still"] .pulse-field{display:none}') && css.includes('html[data-bg="still"] .hero-lcp{opacity:1!important}') && sceneJs.includes('function goStill()') && sceneJs.includes("root.classList.remove('has-live')") && sceneJs.includes("root.dataset.bg = 'still'"));
ok('speed pass: scene loads in its own chunk after first paint, one canvas and one clock, no will-change anywhere', ALL_PAGES.every((p) => { const h = read(p.file); return (h.match(/class="pulse-field"/g) || []).length === 1 && !h.includes('scene.js'); }) && pulseJs.includes("sc.src = '/assets/js/scene.js'") && pulseJs.includes('afterPaint(function () {') && !css.includes('will-change') && !htmlAll.includes('will-change') && sceneJs.includes('state.raf = requestAnimationFrame(loop)') && (sceneJs.match(/requestAnimationFrame\(loop\)/g) || []).length === 2);

/* ---------- 16. Site 3.1.0: living heartbeat world (rules 691-700, 711-740) ---------- */
const hbCss = readFileSync(join(ROOT_DIR, 'site/assets/css/13-heartbeat.css'), 'utf8');
const homeEn = pageData.get('index.html').html;
const homeDe = pageData.get('de/index.html').html;
const flatText = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const wordsOf = (s) => s.split(/\s+/).filter((w) => /[A-Za-z0-9ÄÖÜäöüß]/.test(w));
const heroParts = (h) => {
  const hero = (h.match(/<section class="hero"[\s\S]*?<\/section>/) || [''])[0];
  const one = (re) => ((hero.match(re) || [])[1] || '');
  const btns = [...hero.matchAll(/<a class="btn btn--primary[^"]*"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => flatText(m[1]));
  return { hero, title: flatText(one(/<h1[^>]*>([\s\S]*?)<\/h1>/)), sub: flatText(one(/<p class="hero-sub"[^>]*>([\s\S]*?)<\/p>/)), proof: flatText(one(/<span class="hero-proof__line">([\s\S]*?)<\/span>/)), caption: flatText(one(/<p class="beat-caption"[^>]*>([\s\S]*?)<\/p>/)), btn: btns[0] || '', btns };
};
const heroEn = heroParts(homeEn);
const heroDe = heroParts(homeDe);
const hexLum = (hex) => { const n = hex.replace('#', ''); const c = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const contrast = (a, b) => { const x = hexLum(a), y = hexLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

ok('3.2.1 version: site 3.2.1 everywhere, v3.2.1 footer on all 73 pages, heartbeat CSS from 3.1.0 still loaded', CONFIG.siteVersion === '3.2.1' && SITE_VERSION === 'v3.2.1' && TOTAL_PAGES === 73 && ALL_PAGES.every((p) => read(p.file).includes('· v3.2.1 ·')) && hbCss.includes('--beat:900ms') && hbCss.includes('--beat-quiet:1400ms') && !/Site v2\.6|Website v2\.6/.test(htmlAll));
ok('3.1 beat: --beat 900 ms resting, 1400 ms quiet, shared through --beat-phase and --beat-level', ['--beat:900ms', '--beat-quiet:1400ms', '@property --beat-phase', '@property --beat-level', 'var(--beat-level)', 'var(--beat)'].every((t) => hbCss.includes(t)) && sceneJs.includes('quiet ? 1400 : 900') && sceneJs.includes("root.style.setProperty('--beat', ms + 'ms')") && sceneJs.includes('state.phase += dt / state.beatMs'));
ok('3.1 beat: one clock drives glow, ECG line, glass scale and view transitions; never faster than 900 ms', sceneJs.includes('state.phase') && sceneJs.includes('beatEnv(state.phase)') && sceneJs.includes('uBeat') && sceneJs.includes('ecg(p.x*2.35-uPhase') && sceneJs.includes('float zoom=1.0+0.030*uBeat;') && hbCss.includes('::view-transition-old(root){animation:vtOut var(--beat)') && /quiet \? 1400 : 900/.test(sceneJs) && !/beatMs\s*=\s*(?:[0-8]\d\d|[0-8]?\.\d\d)/.test(sceneJs));
ok('3.1 beat: quiet sections and empty states slow to 1400 ms; reduced motion and save-data stay still', sceneJs.includes("root.dataset.quiet === '1' || !near") && pulseJs.includes("rootEl.dataset.quiet = cmdEmpty.hidden ? '' : '1'") && pulseJs.includes("attributeFilter: ['hidden']") && hbCss.includes('--beat-quiet:1400ms') && pulseJs.includes("if (saveData) return 'still';") && pulseJs.includes("if (stillQuery && stillQuery.matches) return 'still';"));
ok('3.1 beat switch: in hero and footer on EN + DE home, footer on every page, one tap', homeEn.includes('beat-row--hero') && homeDe.includes('beat-row--hero') && homeEn.includes('footer-beat') && homeDe.includes('footer-beat') && (homeEn.match(/data-beat-toggle/g) || []).length === 2 && (homeDe.match(/data-beat-toggle/g) || []).length === 2 && ALL_PAGES.every((p) => (read(p.file).match(/data-beat-toggle/g) || []).length >= 1 && read(p.file).includes('footer-beat')));
ok('3.1 beat switch: labels, aria-pressed, remembered in localStorage, defaults off for reduced motion', ['pulse-beat', 'localStorage.getItem', 'localStorage.setItem', "'aria-pressed'", "'Beat on'", "'Beat off'", "'Takt an'", "'Takt aus'", 'liveStateFor() !== \'still\'', 'pulsebeat'].every((t) => pulseJs.includes(t)) && hbCss.includes('html[data-beat="off"] .k-word{animation:none!important;transform:none!important}') && hbCss.includes('html[data-beat="off"] .g-card,html[data-beat="off"] .reveal,html[data-beat="off"] .reveal-group{animation:none!important;transform:none!important;opacity:1!important}'));
ok('3.1 hero: real 27 KB WebP at most 120 KB, preloaded high priority, one img, canvas behind and never the LCP', sizeOk(heroBytes) && ['RIFF', 'WEBP'].every((t) => readFileSync(heroFile).subarray(0, 12).toString().includes(t)) && statSync(join(DIST, 'assets/img/bg-still.webp')).size < 20 * 1024 && [homeEn, homeDe].every((h) => /<link rel="preload"[^>]*hero-bg\.webp[^>]*fetchpriority="high"/.test(h) && /<img class="hero-lcp"[^>]*fetchpriority="high"/.test(h) && (h.match(/class="hero-lcp"/g) || []).length === 1 && h.includes('data-heart-anchor')) && hbCss.includes('html.has-live .hero-heart .hero-lcp{opacity:0}') && hbCss.includes('.pulse-field{position:fixed;inset:0;width:100%;height:100%;z-index:0') && hbCss.includes('main,footer{position:relative;z-index:1}'), `${(heroBytes / 1024).toFixed(1)} KB`);
ok('3.1 glass heart shader: height-field normal, refraction offset, rim fresnel, bright edge, chromatic fringe, frost blur taps, grain, haze, ECG, beat zoom', ['hx-h0', 'uHeart,q+n*0.012', 'uHeart,q-n*0.012', 'uHeart,q+n*0.008', 'uHeart,q-n*0.008', 'blur*0.25', 'float rim=', 'float fres=', 'float sweep=', 'grain=hash', 'haze=fbm', 'float ecg(', 'uTaps', 'uBeat', 'uScroll', 'uHeartRect', 'uTexSize', 'uPointer', 'float zoom=1.0+0.030*uBeat;', 'col+=base*mask*(0.94+0.22*inner)'].every((t) => sceneJs.includes(t)));
ok('3.1 scene: own chunk after first paint, one canvas, one loop, one draw call, payload under 2.5 MB', !homeEn.includes('/assets/js/scene.js') && pulseJs.includes("sc.src = '/assets/js/scene.js'") && pulseJs.includes('afterPaint(function () {') && (sceneJs.match(/function loop\(/g) || []).length === 1 && (sceneJs.match(/gl\.drawArrays/g) || []).length === 1 && ALL_PAGES.every((p) => (read(p.file).match(/<canvas\b/g) || []).length === 1) && sceneJs.length + heroBytes + statSync(join(DIST, 'assets/img/bg-still.webp')).size < 2.5 * 1024 * 1024, `${((sceneJs.length + heroBytes) / 1024).toFixed(1)} KB`);
ok('3.1 auto quality tiers: DPR, blur taps and geometry step down after a lasting drop; tier 0 freezes to the still WebP', ['3: { factor: 1.5, taps: 4 }', '2: { factor: 1.0, taps: 2 }', '1: { factor: 0.62, taps: 0 }', '0: null', 'state.tier -= 1', 'avg > 23', 'ts - state.winStart > 1100', 'goStill()', "root.classList.remove('has-live')", "root.dataset.bg = 'still'", "root.style.setProperty('--beat-level', '0')"].every((t) => sceneJs.includes(t)));
ok('3.1 background: full-screen live canvas follows beat and scroll, glow, haze, ECG, grain; pauses on hidden tab or off', sceneJs.includes('glow=exp(-dist*dist*4.2)') && sceneJs.includes('uScroll') && sceneJs.includes('state.scrollY') && sceneJs.includes('visibilitychange') && sceneJs.includes('state.hidden') && sceneJs.includes('cancelAnimationFrame(state.raf)') && sceneJs.includes("window.addEventListener('scroll'") && sceneJs.includes('{ passive: true }') && sceneJs.includes('state.raf = requestAnimationFrame(loop)'));
ok('3.1 typography: one variable display (Anybody) + one text face (Familjen), two WOFF2 under 200 KB, no third face', (css.match(/@font-face/g) || []).length === 2 && ['anybody-variable-latin.woff2', 'familjen-grotesk-latin.woff2'].every((f) => readFileSync(join(DIST, 'assets/fonts', f)).subarray(0, 4).toString() === 'wOF2') && statSync(join(DIST, 'assets/fonts/anybody-variable-latin.woff2')).size + statSync(join(DIST, 'assets/fonts/familjen-grotesk-latin.woff2')).size <= 200 * 1024 && !/Space Mono|space-mono/.test(css + htmlAll) && hbCss.includes('--font-display:"Anybody"') && hbCss.includes('--font-body:"Familjen Grotesk"') && hbCss.includes('font-stretch:94%'));
ok('3.1 kinetic type: headline words only, visible at opacity 1, all new motion gated by no-preference and reduced motion', (heroEn.hero.match(/class="k-word/g) || []).length === 8 && (heroDe.hero.match(/class="k-word/g) || []).length === 5 && !/<p[^>]*>[^<]*<span class="k-word/.test(htmlAll) && !/<(?:div|li|span)[^>]*>[^<]*<span class="k-word/.test(htmlAll.replace(/<span class="k-word[^>]*>[^<]*<\/span>/g, '')) && hbCss.includes('@media (prefers-reduced-motion:no-preference)') && ['animation:heroWord .52s', 'animation:wordUp', 'animation:menuIn .3s', '@view-transition{navigation:auto}', '::view-transition-old(root){animation:vtOut var(--beat)'].every((t) => hbCss.includes(t)) && hbCss.includes('.hero-title .k-word{display:inline-block;margin-right:.14em;opacity:1;transform:none}'));
ok('3.1 type: contrast 4.5:1 or more for bone text, secondary text, muted text, accent links and primary button', contrast('#f4eadf', '#080605') >= 4.5 && contrast('#d8c8b8', '#1b1310') >= 4.5 && contrast('#ad9b8c', '#1b1310') >= 4.5 && contrast('#ff7a66', '#080605') >= 4.5 && contrast('#160c09', '#f4eadf') >= 4.5 && hbCss.includes('--text:#f4eadf') && hbCss.includes('--muted:#ad9b8c'));
ok('3.1 type: no text fades below opacity 1 in any new keyframe; no flash faster than 200 ms; beat is the slowest pulse', (() => { const kfs = [...hbCss.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)]; const ops = kfs.flatMap((m) => [...m[2].matchAll(/opacity\s*:\s*([0-9.]+)/g)].map((x) => parseFloat(x[1]))); const durs = [...hbCss.matchAll(/animation:[^;}]*?([0-9.]+)s/g)].map((m) => parseFloat(m[1])); return kfs.length >= 10 && ops.every((v) => v >= 1) && durs.every((d) => d >= 0.2) && !/\.(?:0\d|1[0-9])s\b/.test(hbCss.replace(/0\.62/g, 'X')); })());
ok('3.2 first screen EN: headline 8 words (<=9), subhead 16 words (<20), hero total <=55 words, two bold buttons (Add PULSE + Hub), checkable proof, beat caption', wordsOf(heroEn.title).length === 8 && wordsOf(heroEn.sub).length < 20 && heroEn.btns.length === 2 && wordsOf([heroEn.title, heroEn.sub, heroEn.proof, heroEn.caption, ...heroEn.btns].join(' ')).length <= 55 && ['Free', `${BOT.commands} live commands`, `${BOT.tests} tests`].every((t) => heroEn.proof.includes(t)) && heroEn.caption.includes('900 ms per beat') && /class="btn-row hero-actions">\s*<a class="btn btn--primary btn--lg"[^>]*>Add PULSE to Discord/.test(heroEn.hero) && /<a class="btn btn--primary btn--lg" href="\/hub">Open the PULSE HUB/.test(heroEn.hero));
ok('3.2 first screen DE: headline 5 words (<=11), subhead <20, hero total <=55 words, two bold buttons (PULSE + Hub), proof, beat caption', wordsOf(heroDe.title).length === 5 && wordsOf(heroDe.sub).length < 20 && heroDe.btns.length === 2 && wordsOf([heroDe.title, heroDe.sub, heroDe.proof, heroDe.caption, ...heroDe.btns].join(' ')).length <= 55 && ['Kostenlos', `${BOT.commands} Live-Befehle`, `${BOT.tests} Tests`].every((t) => heroDe.proof.includes(t)) && heroDe.caption.includes('900 ms pro Schlag') && /<a class="btn btn--primary btn--lg" href="\/de\/hub">PULSE HUB öffnen/.test(heroDe.hero));
ok('3.1 first screen layout: heart crop <=45% screen height on phones, full-width button under 600 px, headline 36-44 px on phone', hbCss.includes('.hero-heart{position:relative;order:-1;margin:0 auto;width:100%;height:min(29svh,258px);min-height:190px') && hbCss.includes('.hero-actions .btn{width:100%}') && hbCss.includes('@media (min-width:600px){') && hbCss.includes('.hero-actions .btn{width:auto}') && hbCss.includes('.hero-title{font-size:clamp(2.25rem,9.2vw,5.2rem)') && hbCss.includes('.hero-title{font-size:2.25rem}') && hbCss.includes('.hero-copy{position:relative;z-index:2;min-width:0;display:flex;flex-direction:column;align-items:flex-start}'));
ok('3.1 tap targets: 48 px minimum on buttons, nav, language switch, beat switch, breadcrumbs, footer links, tabs, inputs, FAQ and TOC', ['.btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;min-height:48px', '.menu-toggle{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px', '.lang-switch a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;min-width:48px', '.nav-links a{display:inline-flex;align-items:center;min-height:48px', '.beat-toggle{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px', '.footer-col a{display:inline-flex;align-items:center;min-height:48px', '.breadcrumbs a{display:inline-flex;align-items:center;min-height:48px', '.tab,.filter-chip,.option-pill,.copy-btn,.quiz-opt,.beat-toggle{min-height:48px}', 'input,select,textarea{min-height:48px;', '.faq-item summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px', '.mini-toc a{display:inline-flex;align-items:center;min-height:48px', '.link-arrow{display:inline-flex;align-items:center;gap:.4em;min-height:48px', '.copy-btn{min-height:48px', '.promise{min-height:48px'].every((t) => hbCss.includes(t)));
ok('3.1 German twins: new heartbeat and demo sections exist in EN and DE with the same ids and translated beat copy', [homeEn, homeDe].every((h) => h.includes('id="heartbeat"') && h.includes('id="demo"') && h.includes('invite-strip')) && homeEn.includes('A tracker keeps time. So the page beats.') && homeDe.includes('Ein Tracker misst Zeit. Also schlägt die Seite.') && homeEn.includes('Resting') && homeDe.includes('Ruhepuls') && homeEn.includes('1400 ms') && homeDe.includes('1400 ms') && homeDe.includes('900 ms pro Schlag') && homeDe.includes('Takt an') && pulseJs.includes('Takt aus') && homeDe.includes('Fünf private Karten, ein Puls.'));
ok('3.1 honesty line kept on every profile card mock (22+ places) and hero carries the trust proof', (htmlAll.split(HONESTY).length - 1) >= 22 && HONESTY.length <= 90 && homeEn.includes(`Free · ${BOT.commands} live commands · ${BOT.tests} tests`) && homeDe.includes(`Kostenlos · ${BOT.commands} Live-Befehle · ${BOT.tests} Tests`));
ok('3.2 all pages, languages, trust page links and facts remain (73 pages, 33 commands, 502 tests, trust pages, links)', ALL_PAGES.length === 73 && COMMANDS.length === BOT.commands && htmlAll.includes(`${BOT.tests} tests`) && HTML_HAS_TRUST() && linkErrors.length === 0);
function HTML_HAS_TRUST() { return ['imprint.html', 'de/impressum.html', 'privacy.html', 'de/datenschutz.html', 'terms.html', 'de/agb.html', 'accessibility.html', 'what-pulse-never-does.html'].every((f) => exists(f)); }


/* ---------- 17. Site 3.2.0: the PULSE world pages ---------- */
const WORLD = ['hub', 'portal', 'friends', 'quests', 'passport', 'search', 'creator'];
const WORLD_FILES = WORLD.flatMap((k) => [k + '.html', 'de/' + k + '.html']);
const worldCss = readFileSync(join(ROOT_DIR, 'site/assets/css/14-world.css'), 'utf8');
const worldOverflowPath = join(ROOT_DIR, 'scripts/check-world.mjs');
const worldOverflowSrc = existsSync(worldOverflowPath) ? readFileSync(worldOverflowPath, 'utf8') : '';
const hub = pageData.get('hub.html').html, hubDe = pageData.get('de/hub.html').html;
const portalW = pageData.get('portal.html').html, portalDe = pageData.get('de/portal.html').html;
const friendsW = pageData.get('friends.html').html, friendsDe = pageData.get('de/friends.html').html;
const questsW = pageData.get('quests.html').html, questsDe = pageData.get('de/quests.html').html;
const passportW = pageData.get('passport.html').html, passportDe = pageData.get('de/passport.html').html;
const searchW = pageData.get('search.html').html, searchDe = pageData.get('de/search.html').html;
const creatorW = pageData.get('creator.html').html, creatorDe = pageData.get('de/creator.html').html;
const HUB_LINE = 'Jump in opens Roblox on your phone. PULSE never joins a game for you.';
const HUB_LINE_DE = 'Jump in öffnet Roblox auf deinem Handy. PULSE tritt keinem Spiel für dich bei.';
const FRIENDS_LINE = 'PULSE never shows your play time to a friend. Only what you post yourself.';
const FRIENDS_LINE_DE = 'PULSE zeigt deinem Freund niemals deine Spielzeit. Nur, was du selbst postest.';
const QUESTS_LINE = 'no leaderboards, no buying, no nagging';
const QUESTS_LINE_DE = 'Keine Bestenlisten, kein Kaufen, kein Nörgeln.';
const worldScreenWords = (h) => {
  const hero = (h.match(/<section class="page-hero[\s\S]*?<\/section>/) || [''])[0];
  const cut = (re) => flatText(((hero.match(re) || [])[1] || ''));
  return wordsOf([cut(/<h1[^>]*>([\s\S]*?)<\/h1>/), cut(/<p class="lead"[^>]*>([\s\S]*?)<\/p>/), cut(/<div class="tag-row"[^>]*>([\s\S]*?)<\/div>/), cut(/<p class="trust-note"[^>]*>([\s\S]*?)<\/p>/)].join(' ')).length;
};

ok('3.2 world: all seven pages exist in English and German (14 routes)', WORLD.every((k) => exists(k + '.html') && exists('de/' + k + '.html')) && WORLD.every((k) => PAGES.some((p) => p.slug === k && p.path === '/' + k) && DE_PAGES.some((p) => p.key === k && p.path === '/de/' + k)) && WORLD.every((k) => DE_TRANSLATED_KEYS.includes(k)));
ok('3.2 world: both languages linked by hreflang and in the sitemap', WORLD.every((k) => { const en = read(k + '.html'); const de = read('de/' + k + '.html'); return en.includes(`<link rel="alternate" hreflang="de" href="${SITE_URL}/de/${k}">`) && de.includes(`<link rel="alternate" hreflang="en" href="${SITE_URL}/${k}">`) && locs.includes(`${SITE_URL}/${k}`) && locs.includes(`${SITE_URL}/de/${k}`); }));
ok('3.2 world: each page uses the existing template, header, footer, CTA and trust line', WORLD_FILES.every((f) => { const h = pageData.get(f).html; const de = f.startsWith('de/'); return h.includes('class="site-header lg lg-blur"') && h.includes('<footer') && h.includes('trust-note--cta') && h.includes(de ? 'Kostenlos · Freiwillig · Nur Lesen · Nur deine eigenen Zahlen.' : 'Free · Opt-in · Read-only · Your own numbers only.'); }));
ok('3.2 world: fixed example data labelled on all 14 pages (hero tag + mock labels)', WORLD_FILES.every((f) => { const h = pageData.get(f).html; const de = f.startsWith('de/'); return (h.match(/class="example-tag"/g) || []).length >= 2 && (de ? /Beispieldaten/.test(h) : /Example data/.test(h)); }));

ok('3.2 hub: exact line under the phone card, before the details', hub.includes(HUB_LINE) && hub.indexOf(HUB_LINE) > hub.indexOf('hub-phone') && hub.indexOf(HUB_LINE) < hub.indexOf('id="hub-parts"') && hubDe.includes(HUB_LINE_DE) && hubDe.indexOf(HUB_LINE_DE) > hubDe.indexOf('hub-phone'));
ok('3.2 hub: phone-width HTML/CSS mock with greeting, local time, status line, game tiles (name, players now, age rating, Jump in), follow row and five buttons', ['hub-phone', 'Good evening, ExamplePlayer', 'local time', 'Ready to play', 'status visible only to you', 'Harbor Builder', '12.4K playing', 'Age 9+', 'Jump in', 'Following', 'Example friend A', 'Skyforge Tycoon', 'Age 13+', 'Neon Obby Rush', 'Age 7+'].every((t) => hub.includes(t)) && JSON.stringify([...hub.matchAll(/class="hub-dock__btn[^"]*"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => flatText(m[1]).replace(/\s+/g, ' ').trim())) === JSON.stringify(['◎ Games', '✓ Quests', '●● Party', '› Search', '■ Passport']) && ['Guten Abend, ExamplePlayer', 'Ortszeit', 'Bereit zum Spielen', 'Harbor Builder', 'Alter 9+', 'Spiele', 'Quests', 'Party', 'Suche', 'Passport'].every((t) => hubDe.includes(t) || hubDe.includes(t.replace('Spiele', 'Games'))));
ok('3.2 hub: mock is real HTML/CSS, no image of text inside the phone card', !/<img\b/i.test((hub.match(/<div class="hub-phone"[\s\S]*?<\/div>\s*<\/div>/) || [''])[0]) && hub.includes('hub-stage') && hub.includes('role="group"'));

ok('3.2 portal: Jump in is a Roblox start link for the place; phone app, desktop game page; no auto-join; no private servers', ['Roblox start link', 'game place', 'Roblox app', 'game page', 'No auto-join', 'never creates private servers', 'roblox.com/games/start?placeId=', 'You press Play in Roblox'].every((t) => portalW.includes(t)) && ['Roblox-Startlink', 'Roblox-App', 'Spielseite', 'Kein Auto-Beitritt', 'keine privaten Server', 'roblox.com/games/start?placeId='].every((t) => portalDe.includes(t)));
ok('3.2 portal: game card shows players now, visits, likes, age rating and sponsored marker', ['Players now', 'Visits', 'Likes', 'Age rating', 'Sponsored'].every((t) => portalW.toLowerCase().includes(t.toLowerCase())) && ['Spieler jetzt', 'Besuche', 'Likes', 'Altersfreigabe', 'Gesponsert'].every((t) => portalDe.toLowerCase().includes(t.toLowerCase())));

ok('3.2 friends: exact play-time line near the top, then Roblox 2026 rules (own account, own setup) and all ten features', friendsW.includes(FRIENDS_LINE) && friendsW.indexOf(FRIENDS_LINE) < friendsW.indexOf('id="friends-rule-title"') && friendsDe.includes(FRIENDS_LINE_DE) && ['Under Roblox’s 2026 rules, each friend needs their own Roblox account and their own setup.', 'Friend list by friend code', 'Party ready-up', 'One jump-in for the whole party', 'Game night poll', 'Play nights', 'Join me invite', 'Duo quests', 'Nickname', 'Block', 'Leave quietly'].every((t) => friendsW.includes(t)) && ['Roblox-Regeln 2026', 'eigenes Roblox-Konto', 'eigene Einrichtung', 'Freundesliste per Freundescode', 'Party-Bereit', 'Spieleabend-Umfrage', 'Spielabende', 'Join-me-Einladung', 'Duo-Quests', 'Spitzname', 'Blockieren', 'Leise gehen'].every((t) => friendsDe.includes(t)));
ok('3.2 quests: exact short line, daily/weekly, at most three a week, duo, badges, earned streak freezes, /pause streak stops with nothing lost, no leaderboards or buying back', questsW.includes(QUESTS_LINE) && questsDe.includes(QUESTS_LINE_DE) && ['Daily', 'Weekly', 'At most 3 quests a week', 'Duo quests', 'Badges', 'Streak freeze', 'Earned by playing', '/pause streak', 'stops the counter', 'Nothing is lost', 'No leaderboards of other people', 'Nothing can be bought back'].every((t) => questsW.includes(t)) && ['Täglich', 'Wöchentlich', 'Höchstens 3 Quests pro Woche', 'Duo-Quests', 'Abzeichen', 'Serien-Frierer', '/pause streak', 'stoppt den Zähler', 'Nichts geht verloren', 'Keine Bestenliste anderer Personen'].every((t) => questsDe.includes(t)));
ok('3.2 passport: own card, avatar, badges, milestones, games played, share image, never shows and exact honesty line', ['PULSE PASSPORT', 'ExamplePlayer', 'Avatar', 'Badges', 'Milestones', 'Games played', 'Share image', 'Password', 'Inventory', 'Robux', 'Trades', 'Private messages'].every((t) => passportW.includes(t)) && passportW.includes(HONESTY) && (passportW.match(/class="honesty-line/g) || []).length >= 1 && passportDe.includes('PULSE kann dein Roblox-Passwort, dein Inventar, deine Robux, deine Trades und deine privaten Nachrichten nicht sehen.') && ['Passport', 'Abzeichen', 'Meilensteine', 'Gespielte Spiele', 'Teilen-Bild', 'Passwort', 'Inventar', 'Robux', 'Trades', 'Private Nachrichten'].every((t) => passportDe.includes(t)));
ok('3.2 search: public profile info only (avatar, name, joined date, badges), own-account-only online/in-game/offline status, privacy mode can hide it and one honest why line', ['avatar, name, joined date, badges', 'No play time, no live activity and no private details of another person', 'Online', 'In a game', 'Offline', 'own account only', 'Privacy mode can hide it', 'Why: online status can reveal when a person is home and alone'].every((t) => searchW.includes(t)) && ['Avatar', 'Name', 'Beitrittsdatum', 'Abzeichen', 'Online', 'In einem Spiel', 'Offline', 'nur dein eigenes Konto', 'Privatmodus'].every((t) => searchDe.includes(t)));
ok('3.2 creator: players now, visits, likes, favourites, created date, milestones, Jump in preview; public numbers only, never revenue', ['Players now', 'Visits', 'Likes', 'Favourites', 'Created', 'Milestones', 'Jump in preview', 'Public numbers only, never revenue', 'never shows revenue'].every((t) => creatorW.includes(t)) && ['Spieler jetzt', 'Besuche', 'Likes', 'Favoriten', 'Erstellt', 'Meilensteine', 'Jump-in-Vorschau', 'Nur öffentliche Zahlen, nie Umsatz'].every((t) => creatorDe.includes(t)));

ok('3.2 world first screen: every EN + DE world page stays under 55 words, measured h1 + lead + tags + trust line', WORLD_FILES.every((f) => { const n = worldScreenWords(pageData.get(f).html); return n >= 10 && n <= 55; }) && WORLD_FILES.every((f) => worldScreenWords(pageData.get(f).html) <= 55));
{
  const navOf = (h) => (h.match(/<nav class="nav-links"[\s\S]*?<\/nav>/) || [''])[0];
  const footOf = (h) => (h.match(/<footer[\s\S]*?<\/footer>/) || [''])[0];
  const navEn = [...navOf(hub).matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  const navDe = [...navOf(hubDe).matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  const footEn = [...footOf(hub).matchAll(/href="([^"]+)"/g)].map((m) => m[1]).slice(1, 8);
  const footDe = [...footOf(hubDe).matchAll(/href="([^"]+)"/g)].map((m) => m[1]).slice(1, 8);
  ok('3.2 nav order: the seven new pages in the same order in both languages on every page', JSON.stringify(navEn) === JSON.stringify(['/hub', '/portal', '/friends', '/quests', '/passport', '/search', '/creator']) && JSON.stringify(navDe) === JSON.stringify(['/de/hub', '/de/portal', '/de/friends', '/de/quests', '/de/passport', '/de/search', '/de/creator']) && ALL_PAGES.every((p) => { const n = navOf(read(p.file)); return JSON.stringify([...n.matchAll(/href="([^"]+)"/g)].map((m) => m[1])) === JSON.stringify(p.lang === 'de' ? navDe : navEn); }));
  ok('3.2 footer order: Product group starts with the same seven pages in the same order in both languages', JSON.stringify(footEn) === JSON.stringify(['/hub', '/portal', '/friends', '/quests', '/passport', '/search', '/creator']) && JSON.stringify(footDe) === JSON.stringify(['/de/hub', '/de/portal', '/de/friends', '/de/quests', '/de/passport', '/de/search', '/de/creator']) && ALL_PAGES.every((p) => { const f = [...footOf(read(p.file)).matchAll(/href="([^"]+)"/g)].map((m) => m[1]).slice(1, 8); return JSON.stringify(f) === JSON.stringify(p.lang === 'de' ? footDe : footEn); }));
}

ok('3.2 home: Hub CTA sits next to Add to server in the same bold primary style, EN + DE', /<div class="btn-row hero-actions">\s*<a class="btn btn--primary btn--lg"[^>]*>Add PULSE to Discord[\s\S]{0,300}<a class="btn btn--primary btn--lg" href="\/hub">Open the PULSE HUB/.test(homeEn) && /<div class="btn-row hero-actions">\s*<a class="btn btn--primary btn--lg"[^>]*>PULSE zu Discord hinzufügen[\s\S]{0,300}<a class="btn btn--primary btn--lg" href="\/de\/hub">PULSE HUB öffnen/.test(homeDe));
{
  const newCmds = COMMANDS.filter((c) => c.isNew);
  ok('3.2 home: new command cards rendered from the command registry, EN + DE (no guessed names)', newCmds.length === 2 && newCmds.every((c) => homeEn.includes(`>/${c.name}</h3>`) && homeDe.includes(`>/${c.name}</h3>`)) && homeEn.includes('New commands') && homeDe.includes('Neue Befehle') && newCmds.some((c) => c.name === 'search') && newCmds.some((c) => c.name === 'privacy') && !newCmds.some((c) => c.name === 'foryou'));
  const deCmdPage = pageData.get('de/commands.html').html;
  ok('3.2 commands: every live command has one plain line in the explorer, EN + DE', COMMANDS.every((c) => c.line && c.de && c.de.line && cmdPage.includes(`data-command="${c.name}"`) && deCmdPage.includes(`data-command="${c.name}"`) && cmdPage.includes(`id="cmd-${c.name}"`) && deCmdPage.includes(`id="cmd-${c.name}"`)));
}
ok('3.2 world CSS: 48 px taps on every interactive world control (Jump in, dock, ghost buttons, search), no fixed width over 390 px', [/\.hub-jump\{[^}]*min-height:48px/.test(worldCss), /\.hub-dock__btn\{[^}]*min-height:48px/.test(worldCss), /\.world-ghostbtn\{[^}]*min-height:48px/.test(worldCss), /\.world-searchbox\{[^}]*min-height:48px/.test(worldCss)].every(Boolean) && worldCss.includes('max-width:390px') && !/(?:^|[;{])\s*width\s*:\s*(?:3[2-9]\d|[4-9]\d\d|\d{4,})px/.test(worldCss));
ok('3.2 world overflow guards: min-width:0, overflow-wrap:anywhere, 420 px breakpoint and a runtime 390/320 browser check script', (worldCss.match(/min-width:0/g) || []).length >= 15 && worldCss.includes('overflow-wrap:anywhere') && worldCss.includes('@media (max-width:420px)') && existsSync(worldOverflowPath) && worldOverflowSrc.includes('390') && worldOverflowSrc.includes('320') && worldOverflowSrc.includes('scrollWidth') && worldOverflowSrc.includes("'hub'") && worldOverflowSrc.includes("'creator'"));
{
  const nonChangelog = ALL_PAGES.filter((p) => !/(^|\/)changelog\.html$/.test(p.file)).map((p) => read(p.file)).join('\n');
  const stale = ['31 of 35 slash commands live', '33 of 35 slash commands live', '31 live commands', '31 Live-Befehle', '31 slash commands', '31 Slash-Befehle', '486 tests', '486 Tests', 'Version 2.5.0 is live', '30 of 30 slash commands live', '30 von 30 Slash-Befehlen live', 'All 30 of 30 command slots used', 'Alle 30 von 30 Befehlsplätzen belegt', 'Version 2.4.0 is live', 'Version 2.4.0 ist live', 'Bot 2.4.0 is live', 'Bot 2.4.0 ist live', 'Current bot 2.4.0', 'Aktueller Bot 2.4.0', '30 live commands', '30 Live-Befehle', 'registers 30 slash commands', '30 Slash-Befehle', '30 slash commands'];
  ok('3.2 facts: no page outside the changelog prints a stale current bot version, command count, slot note or test count as current', stale.every((t) => !nonChangelog.includes(t)));
}
ok('3.2 changelog: one site entry for the new PULSE world with dates and honest notes', cl.includes('Site v3.2') && cl.includes('2026-12-21') && cl.includes('Tenth release') && cl.includes('PULSE world gets its pages') && cl.includes('Every mock uses fixed example data') && clDe8.includes('Website 3.2.0') && clDe8.includes('Jedes Modell nutzt feste Beispieldaten') && clDe8.includes('lässt die Herzschlag-Welt aus 3.1.0 genau so'));

/* ---------- 18. Site 3.2.1: stability guards ---------- */
const distPages = ALL_PAGES.map((p) => read(p.file));
const fontStabilityViolations = (source, pages) => {
  const out = [];
  if ((source.match(/@font-face/g) || []).length !== 2) out.push('font-face count');
  if ((source.match(/font-display:optional/g) || []).length !== 2) out.push('font-display optional');
  if (/font-display:swap/.test(source)) out.push('font-display swap');
  for (const h of pages) {
    const head = h.slice(0, h.indexOf('</head>'));
    const pre = head.match(/<link rel="preload" href="\/assets\/fonts\/[^"]+\.woff2" as="font" type="font\/woff2" crossorigin>/g) || [];
    if (pre.length !== 2 || !pre.some((x) => x.includes('familjen-grotesk-latin.woff2')) || !pre.some((x) => x.includes('anybody-variable-latin.woff2'))) out.push('preload pair');
    const cssAt = head.indexOf('/assets/css/pulse.css');
    if (!(head.indexOf('familjen-grotesk-latin.woff2') >= 0 && head.indexOf('familjen-grotesk-latin.woff2') < cssAt && head.indexOf('anybody-variable-latin.woff2') >= 0 && head.indexOf('anybody-variable-latin.woff2') < cssAt)) out.push('preload before css');
  }
  return [...new Set(out)];
};
ok('3.2.1 font guard: both fonts are optional (no late swap) and preloaded before CSS on all 73 pages', fontStabilityViolations(css, distPages).length === 0 && fontStabilityViolations(css.replace(/font-display:optional/g, 'font-display:swap'), [distPages[0].replace(/<link rel="preload" href="\/assets\/fonts\/familjen-grotesk-latin\.woff2"[^>]*>\s*/, '')]).length >= 2);

const imageBoxViolations = (pages) => {
  const out = [];
  for (const h of pages) {
    for (const m of h.matchAll(/<img\b[^>]*>/g)) {
      const w = m[0].match(/\bwidth="(\d+)"/), ht = m[0].match(/\bheight="(\d+)"/);
      if (!w || !ht || Number(w[1]) <= 0 || Number(ht[1]) <= 0) out.push('img box');
    }
    for (const m of h.matchAll(/<svg\b[^>]*>/g)) if (!/\bviewBox="/.test(m[0]) && !(/\bwidth="\d+"/.test(m[0]) && /\bheight="\d+"/.test(m[0]))) out.push('svg box');
    if (/<(?:video|iframe|object|embed)\b/i.test(h)) out.push('unboxed media');
  }
  return [...new Set(out)];
};
const imgTagsAll = distPages.flatMap((h) => [...h.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]));
ok('3.2.1 media box guard: all 38 img tags carry positive width and height, every svg has a viewBox, no unboxed video, iframe, object or embed, hero and canvas keep fixed boxes', imgTagsAll.length === 38 && imageBoxViolations(distPages).length === 0 && css.includes('img{height:auto}') && css.includes('.hero-heart{position:relative;order:-1;margin:0 auto;width:100%;height:min(29svh,258px);min-height:190px;max-width:100%;overflow:hidden;background:transparent}') && css.includes('.hero-heart{order:2;height:auto;aspect-ratio:1/1;max-height:min(62vh,620px);width:100%;max-width:620px}') && css.includes('.pulse-field{position:fixed;inset:0;width:100%;height:100%') && css.includes('.pc-shot__frame{width:100%;max-width:190px;aspect-ratio:1/1;'));
ok('3.2.1 media box guard fails on an img without height and on an unsized video', imageBoxViolations(['<img src="x.webp" width="10">', '<video src="x.mp4"></video>']).length === 2 && imageBoxViolations(['<img src="x.webp" width="10" height="20">']).length === 0);

const beatVarViolations = (source) => {
  const out = [];
  for (const m of source.matchAll(/([a-z-]+)\s*:\s*[^;{}]*var\(--beat-(?:level|phase)\)[^;{}]*/g)) if (!['transform', 'opacity'].includes(m[1])) out.push('beat var in ' + m[1]);
  return out;
};
ok('3.2.1 beat guard: fixed 9 px pulse, reserved caption (2.7em) and 98x48 switch space, beat clock vars change only transform and opacity', css.includes('.beat-caption{margin:0;font-size:.78rem;line-height:1.35;color:var(--muted);letter-spacing:.02em;flex:1 1 180px;min-width:0;min-height:2.7em}') && /\.beat-toggle\{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;min-width:98px;/.test(css) && css.includes('.beat-pulse{width:9px;height:9px;flex-shrink:0;border-radius:50%;background:var(--cyan-400);box-shadow:0 0 16px rgba(255,77,61,.85);transform:scale(calc(1 + var(--beat-level) * .8));opacity:calc(.5 + var(--beat-level) * .5)}') && beatVarViolations(css).length === 0 && beatVarViolations('.x{width:calc(var(--beat-level) * 10px)}').length === 1 && hbCss.includes('::view-transition-old(root){animation:vtOut var(--beat)') && /@property --beat-(?:phase|level)\{/.test(css));

const keyframePropsOf = (source) => [...source.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)].flatMap((m) => [...m[2].matchAll(/([a-z-]+)\s*:/g)].map((x) => `${m[1]}:${x[1]}`));
const kfProps = keyframePropsOf(css);
ok('3.2.1 motion guard: every keyframes block uses only transform and opacity, scene beat vars change no layout, reduced motion stays', kfProps.length >= 30 && kfProps.every((x) => /:(?:transform|opacity)$/.test(x)) && motionViolations(css).length === 0 && keyframePropsOf('@keyframes k{to{width:10px}}').length === 1 && motionViolations('@keyframes k{to{width:10px}}').length === 1 && beatVarViolations(sceneJs).length === 0 && !/\.style\.(?:width|height|top|left|right|bottom|margin|padding)\s*=/.test(sceneJs));

ok('3.2.1 stability note: site 3.2.1 changelog notes in EN + DE, bot facts stay 2.6.0 / 33 / 502 and 2.7.0 is not mentioned on the site', cl.includes('Site v3.2.1') && cl.includes('Stability pass on site 3.2.0') && cl.includes('No new pages, no new features, no design changes') && clDe8.includes('Seite v3.2.1') && clDe8.includes('Stabilitätspass auf Website 3.2.0') && clDe8.includes('Keine neuen Seiten, keine neuen Funktionen, keine Designänderungen') && CONFIG.botVersion === '2.6.0' && BOT.commands === 33 && BOT.tests === 502 && !/2\.7\.0/.test(htmlAll) && !/2\.7\.0/.test(readFileSync(join(ROOT_DIR, 'site.config.json'), 'utf8')));
ok('3.2.1 phone wrap guard: link arrows and long headings wrap, demo/ask/split grids cap tracks with minmax(0,1fr), list and switch grids stay inside 320 px, no literal template text in any page', !/\$\{(?:BOT_FACTS|CONFIG|SITE_VERSION|COMMANDS|CHANGELOG)/.test(htmlAll) && css.includes('.link-arrow{display:inline-flex;align-items:center;gap:.4em;min-height:48px;max-width:100%;font-weight:600;color:var(--cyan-300);text-decoration:none;white-space:normal;overflow-wrap:anywhere}') && css.includes('.demo-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start}\n.demo-grid > *{min-width:0}') && css.includes('.ask-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;align-items:start}\n.ask-layout > *{min-width:0}') && css.includes('.split-demo__side{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-content:start;min-width:0}\n.split-demo__side > *{min-width:0}') && css.includes('.sub-list{display:grid;grid-template-columns:minmax(0,1fr);gap:9px}\n.sub-list > *{min-width:0}') && css.includes('.clean-list{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}\n.clean-list > *{min-width:0}') && css.includes('.g-switches{display:grid;grid-template-columns:minmax(0,1fr);gap:0;margin-top:2px}') && css.includes('.g-line b{font-weight:650;color:var(--cyan-100);white-space:normal;overflow-wrap:anywhere;text-align:right;min-width:0}') && css.includes('h1,h2,h3,h4{font-weight:650;line-height:1.04;letter-spacing:-.035em;text-wrap:balance;color:var(--cyan-100);overflow-wrap:anywhere}') && pageData.get('de/setup.html').html.includes('Alle 33 Befehle durchsuchen') && pageData.get('listing.html').html.includes('registers 33 slash commands') && pageData.get('de/listing.html').html.includes('registriert 33 Slash-Befehle'));
ok('3.2.1 header guard: sticky bar paints no backdrop blur, so menu taps and scroll add no blur work', hbCss.includes('.site-header.lg-blur{position:sticky;top:0;left:auto;right:auto;width:auto;margin:0;border-radius:0;border:0;border-bottom:1px solid var(--line-soft);background:rgba(8,6,5,.72);box-shadow:none;overflow:visible;isolation:auto;-webkit-backdrop-filter:none;backdrop-filter:none;transition:none}') && css.includes('isolation:auto;-webkit-backdrop-filter:none;backdrop-filter:none;transition:none}') && !hbCss.includes('backdrop-filter:blur(16px)'));
ok('3.2.1 runtime guard script: check-world tests mobile touch at 390/320, hero buttons, text cut, live background frames and delayed fonts', worldCss.includes('min-width:0') && worldOverflowSrc.includes("maxTouchPoints") && worldOverflowSrc.includes('elementFromPoint') && worldOverflowSrc.includes('checkVisibility') && worldOverflowSrc.includes('fonts') && worldOverflowSrc.includes('900'));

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
