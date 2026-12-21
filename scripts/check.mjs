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
ok('data: 19 English + 11 German pages in the registry (30 total)', PAGES.length === 19 && DE_PAGES.length === 11);
ok('dist has all 30 HTML pages', ALL_PAGES.every((p) => exists(p.file)), ALL_PAGES.filter((p) => !exists(p.file)).map((p) => p.file).join(', '));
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
ok('[commands] exactly 29 live command cards', (cmdPage.match(/data-command="/g) || []).length === 29, String((cmdPage.match(/data-command="/g) || []).length));
ok('[commands] 2.0.0 commands carry their one-line purpose', ['/collection', '/mydata', '/friends', '/history', '/radar', '/recap'].every((n) => cmdPage.includes(`>${n}</h2>`)));
ok('[commands] no planned command cards; one slot open note present', (cmdPage.match(/cmd-tile--planned/g) || []).length === 0 && cmdPage.includes('One command slot stays open.') && cmdPage.includes('29 of 30 slots used'));
ok('[commands] copy examples and search present', ['command-search', 'Ctrl K', 'Copy example'].every((t) => cmdPage.includes(t)));
for (const p of ALL_PAGES.map((x) => x.file).filter((f) => f !== 'changelog.html')) {
  ok(`[${p}] has no stale 0.11.0 version reference`, !read(p).includes('0.11.0'));
  ok(`[${p}] has no stale 23-command count`, !/\b23 (slash|live|commands|Befehle|Live-Befehle)/i.test(read(p)));
}
ok('[features] 29 live commands overview', (pageData.get('features.html').html.match(/class="cmd-tile"/g) || []).length === 29);
ok('[features] 2.0.0 section has 5 command blocks and 6 drawn cards', ['new-20', '/collection', '/friends', '/history', '/mydata', '/profile'].every((t) => pageData.get('features.html').html.includes(t)) && (pageData.get('features.html').html.match(/class="g-card/g) || []).length >= 6);
ok('[features] 2.0.0 cards show profile, collection, friends, history, mydata and switches', ['Example data · Friends only · No live status.', 'Example data · Member-made categories.', 'Example data · Only shared stats count.', 'Example data · Notes you', 'Example data · Cookie never shown, logged or exported.', 'Example data · You choose each switch.'].every((t) => pageData.get('features.html').html.includes(t)));
ok('[features] new feature blocks for records, achievements, goals, streaks', ['records', 'achievements', 'goals', 'streak'].every((id) => pageData.get('features.html').ids.has(id)) && ['/records', '/achievements', '/goals', '/streak'].every((n) => pageData.get('features.html').html.includes(`<h3 class="mt-12">${n}</h3>`)));
ok('[features] four new Pulse Glass 2 cards shown', ['/records: personal records with dates', '/achievements: 3 of 7 progress, 24 total', '/goals: 2h 10m left this week', '/streak: 14-day streak, 14-day mark row'].every((t) => pageData.get('features.html').html.includes(t)));
ok('[features] 24-badge catalogue stated', pageData.get('features.html').html.includes('24-badge catalogue'));
ok('[features] ascii panel counts 29 live commands', pageData.get('features.html').html.includes('29 live commands · 0 write calls · 1 allowlist · example data only'));
ok('[de-features] German feature blocks + cards', ['records', 'achievements', 'goals', 'streak'].every((id) => pageData.get('de/features.html').ids.has(id)) && pageData.get('de/features.html').html.includes('3 von 7 Fortschritt, 24 insgesamt') && pageData.get('de/features.html').html.includes('14-Tage-Reihe: 14 von 14 Tagen gezählt'));
ok('[de-features] 2.0.0 section + 29 commands + 29 tile count', pageData.get('de/features.html').ids.has('new-20') && (pageData.get('de/features.html').html.match(/class="cmd-tile"/g) || []).length === 29 && pageData.get('de/features.html').html.includes('29 Live-Befehle · 0 Schreibaufrufe · 1 Erlaubnisliste · nur Beispieldaten'));

/* Playground: card wall + five honest states + privacy notes */
const pg = pageData.get('playground.html').html;
ok('[playground] card wall has 12 full cards including 5 new 2.0.0 cards', ['pulse', 'timeline', 'digest', 'records', 'achievements', 'goals', 'streak', 'profile', 'collection', 'friends', 'mydata', 'history'].every((id) => pg.includes(`data-wall="${id}"`)) && (pg.match(/data-wall="/g) || []).length === 12);
ok('[playground] records board has a date under each record', ['Longest session', '14 Dec 2026', 'Best day', '6 Dec 2026', 'Best streak', '30 Nov 2026', 'Top game', 'Since 1 Nov 2026'].every((t) => pg.includes(t)));
ok('[playground] achievements card shows 3 of 7 progress and 24 total', pg.includes('3 of 7') && pg.includes('24 total'));
ok('[playground] goal card shows 2h 10m left this week', pg.includes('2h 10m') && pg.includes('left this week'));
ok('[playground] streak card has a 14-day mark row', pg.includes('14-day mark row: 14 of 14 days counted') && (pg.split('g-mark"').length - 1) >= 14);
ok('[playground] profile demo says friends only, example data + no live status on the site', /friends only, example data/i.test(pg) && /no live status on the site/i.test(pg) && pg.includes('PULSE Wrapped is live in bot 2.0.0'));
ok('[playground] five card states with own copy', (pg.match(/data-state="/g) || []).length === 5 && ['FIRST DAY', 'ALL DONE', 'NOTHING FOUND', 'ERROR', 'LOADING'].every((t) => pg.includes(t)));
ok('[playground] each card state has its own sentence', ['first-day state', 'all-done state', 'nothing-found state', 'error state', 'loading state'].every((t) => pg.toLowerCase().includes(t)) && pg.includes('Play for 2 minutes or more, then finish the session.') && pg.includes('Every finished session is on the card and nothing is waiting to count.') && pg.includes('It says what it looked for instead of showing a fake zero.') && pg.includes('A failed read never becomes a zero or an old status.') && pg.includes('it changes to the error state with the reason in plain words.'));

/* Changelog + status */
const cl = pageData.get('changelog.html').html;
ok('[changelog] 2.0.0 entry lists the four new commands and the profile, exactly one current tag', cl.includes('v2.0.0') && ['/collection', '/mydata', '/friends', '/history'].every((n) => cl.includes(n)) && cl.includes('Current live version') && (cl.match(/Current live version/g) || []).length === 1);
ok('[changelog] 1.0.0, 0.13.0 and 0.12.0 entries present', ['v1.0.0', 'v0.13.0', 'v0.12.0'].every((t) => cl.includes(t)) && cl.includes('/radar') && cl.includes('/recap'));
ok('[changelog] site v2.1 note present', cl.includes('Site v2.1'));
const st = pageData.get('status.html').html;
ok('[status] static text shows 2.0.0 + 29 commands + open slot + site v2.1', ['Version 2.0.0 is live', '29 slash commands live', 'One command slot open (29 of 30)', 'v2.1 · static multi-page build'].every((t) => st.includes(t)));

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
  ok(`[${f}] states no real user data + no live status for others + friends-only default`, de ? (h.includes('Keine echten Nutzerdaten') && h.includes('Kein Live-Status für andere') && h.includes('Standardmäßig nur für Freunde')) : (h.includes('No real user data') && h.includes('No live status for anyone else') && h.includes('Friends only by default')));
}

/* FAQ counts + German pages */
ok('[faq] lists all 20 answers', (pageData.get('faq.html').html.match(/<details class="faq-item"/g) || []).length === FAQS.length && FAQS.length === 20);
ok('[de-faq] lists all 20 German answers', (pageData.get('de/faq.html').html.match(/<details class="faq-item"/g) || []).length === FAQ_DE.length && FAQ_DE.length === 20);
ok('[de-commands] all 29 commands in German with new command copy', (pageData.get('de/commands.html').html.match(/data-command="/g) || []).length === 29 && ['collection', 'mydata', 'friends', 'history'].every((n) => pageData.get('de/commands.html').html.includes(`id="cmd-${n}"`)) && pageData.get('de/commands.html').html.includes('29 von 30 Plätzen belegt'));
ok('[de-score] German calculator hook + bands', pageData.get('de/score.html').html.includes('id="score-calc" data-lang="de"') && ['Eine ruhige Woche bisher', 'Sehr aktive Spielwoche', 'Eine volle Spielwoche'].every((t) => pageData.get('de/score.html').html.includes(t)));
ok('[de-privacy] German rules + site section', ['Kauft nie.', 'Kein Live-Status für andere.', 'Standardmäßig nur für Freunde', 'Diese Website'].every((t) => pageData.get('de/privacy.html').html.includes(t)));

/* ---------- 3b. New 2.0.0 pages: profile, friends, history, my-data (EN + DE) ---------- */
const PRIVACY_LINES_EN = ['Connections need approval from both sides.', 'A friend sees only what you allow.', 'Blocking hides both ways and tells nobody.', 'A profile is friends-only by default.'];
const PRIVACY_LINES_DE = ['Verbindungen brauchen die Zustimmung beider Seiten.', 'Ein Freund sieht nur, was du erlaubst.', 'Blockieren versteckt in beide Richtungen und sagt niemandem etwas.', 'Ein Profil ist standardmäßig nur für Freunde sichtbar.'];
const prof = pageData.get('profile.html').html;
ok('[profile] hero card anatomy: 9 named parts', ['Banner', 'Name', 'Bio', 'Pinned favourite game', 'Level bar', 'Top 3 games', 'Account age', 'Badges', 'Milestones'].every((t) => prof.includes(t)));
ok('[profile] drawn hero card has every part and labels example data', ['g-banner', 'ExamplePlayer', 'Pinned favourite game', 'Level 18', 'Top 3 games', 'Account age', 'Badges', 'Milestones', 'Example data · Friends only · No live status.', 'Read only.'].every((t) => prof.includes(t)) && (prof.match(/<time datetime=/g) || []).length >= 2);
ok('[profile] real 720 px share image with alt text + example label', /<img src="\/assets\/img\/profile-share-720\.webp" width="720"/.test(prof) && /alt="Example 720 px PULSE profile share image[^"]+Example data\."/.test(prof) && prof.includes('pulse-profile.png') && prof.includes('under 600 KB'));
ok('[profile] one Edit modal drawn with 4 fields and example label', prof.includes('one modal with four fields') && prof.includes('g-modal') && prof.includes('One modal changes it all.') && ['Bio · 150 characters max', 'Favourite game · from games you played', 'Banner · fixed set', 'Theme and showcase · fixed set'].every((t) => prof.includes(t)));
ok('[profile] milestones and badges counts stated (24 / 26) + friends-only default line', prof.includes('24 badges') && prof.includes('26 profile milestones') && prof.includes('Friends only by default.'));
const deProf = pageData.get('de/profile.html').html;
ok('[de-profile] German anatomy + card + 720 px share image + edit modal', ['Angeheftetes Lieblingsspiel', 'Levelbalken', 'Top 3 Spiele', 'Kontoalter', 'Abzeichen', 'Meilensteine'].every((t) => deProf.includes(t)) && /<img src="\/assets\/img\/profile-share-720-de\.webp" width="720"/.test(deProf) && /alt="Beispielhaftes 720-px-PULSE-Profil-Teilenbild[^"]+Beispieldaten\."/.test(deProf) && deProf.includes('Ein Formular ändert die ganze Karte.') && deProf.includes('Beispieldaten'));
const fr = pageData.get('friends.html').html;
ok('[friends] five subsections named + described', ['Overview', 'Leaderboard', 'Discover', 'Groups', 'Requests'].every((t) => fr.includes(t)) && fr.includes('One hub, five subsections.') && (fr.match(/class="sub-item"/g) || []).length === 5);
ok('[friends] four plain privacy lines present in the rules and again in my-data', PRIVACY_LINES_EN.every((t) => fr.includes(t)) && PRIVACY_LINES_EN.every((t) => pageData.get('my-data.html').html.includes(t)));
ok('[friends] compare card with shared games, record battles, milestones, visits and two 28-day heatmaps', ['FRIEND COMPARE', 'Shared games', 'Longest session', 'Best day', 'Shared milestones', 'Profile visits', '28-day heatmaps · same scale'].every((t) => fr.includes(t)) && (fr.match(/<pre class="g-heat"/g) || []).length === 2);
ok('[friends] challenges card + five challenge kinds + no prediction', ['CHALLENGE', 'MORE SESSIONS', 'More sessions', 'Longest session', 'More games', 'Higher score', 'More achievements', 'No prediction.', 'Cheer is manual.', 'Starts from real past stats'].every((t) => fr.includes(t)) && fr.includes('Example data · Real past stats only.'));
const deFr = pageData.get('de/friends.html').html;
ok('[de-friends] German five subsections + 4 privacy lines + compare + challenges', ['Überblick', 'Rangliste', 'Entdecken', 'Gruppen', 'Anfragen'].every((t) => deFr.includes(t)) && PRIVACY_LINES_DE.every((t) => deFr.includes(t)) && deFr.includes('FREUNDESVERGLEICH') && deFr.includes('28-Tage-Heatmaps · dieselbe Skala') && (deFr.match(/<pre class="g-heat"/g) || []).length === 2 && deFr.includes('MEHR SITZUNGEN'));
const hx = pageData.get('history.html').html;
const HIST_IDS = ['sessions', 'notes', 'capsules', 'dna', 'eras', 'pairing', 'mystery', 'wheel', 'calendar'];
ok('[history] nine subsections with one line + example each', HIST_IDS.every((id) => pageData.get('history.html').ids.has('h-' + id)) && HIST_IDS.every((id) => (hx.split('id="h-' + id + '"')[1] || '').split('</article>')[0].includes('Example data')));
ok('[history] nine subsection names present', ['Sessions', 'Session Notes', 'Time Capsules', 'Session DNA', 'PULSE Eras', 'Pairing Finder', 'Mystery Metric', 'Rotation Wheel', 'Calendar'].every((t) => hx.includes(t)));
ok('[history] calendar is a text chart with blocks, scale line and range', hx.includes('<pre class="g-cal"') && hx.includes('Mo Tu We Th Fr Sa Su') && hx.includes('One month ·') && hx.includes('Scale: · zero  ░ light  ▒ steady  ▓ high  █ peak  (blank = gap)'));
ok('[history] rules: notes private, capsules fixed, no actions', ['Notes are for you only.', 'Capsules stay fixed.', 'Reveal and real picks.', 'changes no Roblox data'].every((t) => hx.includes(t)));
const deHx = pageData.get('de/history.html').html;
ok('[de-history] German nine subsections + calendar chart + example labels', HIST_IDS.every((id) => pageData.get('de/history.html').ids.has('h-' + id)) && deHx.includes('Sitzungs-DNA') && deHx.includes('PULSE-Epochen') && deHx.includes('Paar-Finder') && deHx.includes('Rätselwert') && deHx.includes('Rotationsrad') && deHx.includes('<pre class="g-cal"') && deHx.includes('Skala: · null'));
const md = pageData.get('my-data.html').html;
ok('[my-data] /mydata lists stored data, four actions and export JSON example', ['WHAT PULSE STORES', 'List data', 'Remove cookie', 'Export JSON', 'Delete all', 'pulse-data.json', 'pulse-data.json export file'].every((t) => md.includes(t)) && md.includes('class="json-example"') && md.includes('&quot;cookie&quot;: &quot;never included&quot;'));
ok('[my-data] seven privacy switches with states + friends-only default', (md.match(/class="g-switch"/g) || []).length === 7 && ['Profile visibility', 'Show stats', 'Show play history', 'Show activity status', 'Friend requests', 'Profile visits', 'Cheers'].every((t) => md.includes(t)) && md.includes('Friends only') && md.includes('Friends only by default.') && md.includes('Default: off'));
ok('[my-data] encrypted cookie vault + never shown/logged/exported + delete confirmation', ['AES-256-GCM', 'Never shown.', 'Never exported.', 'Delete all means all of it.', 'This cannot be undone.', 'No leftover profile.'].every((t) => md.includes(t)));
ok('[my-data] site section: no accounts, example data only, read only', ['No login, no cookies', 'Every demo is fixed', 'Nothing acts for you'].every((t) => md.includes(t)));
const deMd = pageData.get('de/my-data.html').html;
ok('[de-my-data] German seven switches + privacy lines + export + delete', (deMd.match(/class="g-switch"/g) || []).length === 7 && PRIVACY_LINES_DE.every((t) => deMd.includes(t)) && ['Profil-Sichtbarkeit', 'Statistiken zeigen', 'Spielverlauf zeigen', 'Aktivitätsstatus zeigen', 'Freundesanfragen', 'Profilbesuche', 'Aufmunterungen'].every((t) => deMd.includes(t)) && deMd.includes('pulse-data.json') && deMd.includes('ALLES LÖSCHEN') && deMd.includes('Beispieldaten'));

/* Text chart rules: blocks and braille only, max 32 cells wide, blank gap, thin mark zero, scale + range */
function chartIssues(html) {
  const issues = [];
  for (const m of html.matchAll(/<pre class="g-heat"[^>]*>([^<]*)<\/pre>/g)) {
    const cells = [...m[1]];
    if (cells.length !== 28) issues.push(`heat row has ${cells.length} cells`);
    if (cells.length > 32) issues.push('heat row wider than 32 cells');
    if (!/^[·░▒▓█ ]+$/.test(m[1])) issues.push('heat row uses a symbol outside blocks, thin mark and blank');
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
const chartErrs = [...chartIssues(fr).map((e) => 'friends: ' + e), ...chartIssues(deFr).map((e) => 'de/friends: ' + e), ...chartIssues(hx).map((e) => 'history: ' + e), ...chartIssues(deHx).map((e) => 'de/history: ' + e)];
ok('text charts use blocks only, max 32 cells, blank gap, thin mark zero, 28-cell heatmaps', chartErrs.length === 0, chartErrs.slice(0, 6).join(' | '));
ok('friends compare has scale line and time range under the heatmaps (EN + DE)', ['Scale: · zero  ░ light  ▒ steady  ▓ high  █ peak  (blank = gap)', 'Last 28 days ·', '23 Nov 2026', '20 Dec 2026'].every((t) => fr.includes(t)) && ['Skala: · null  ░ leicht  ▒ mittel  ▓ hoch  █ Spitze  (leer = Lücke)', 'Letzte 28 Tage ·', '23. Nov. 2026', '20. Dez. 2026'].every((t) => deFr.includes(t)));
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
ok('sitemap has all 29 indexable pages (18 EN + 11 DE), no 404', locs.length === 29 && expectedLocs.every((l) => locs.includes(l)) && !locs.some((l) => l.includes('404')), locs.join(', '));
ok('sitemap is valid XML with xhtml hreflang alternates + lastmod', sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>') && sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">') && (sitemap.match(/hreflang="de"/g) || []).length === 29 && (sitemap.match(/hreflang="en"/g) || []).length === 29 && sitemap.includes('<lastmod>2026-12-21</lastmod>') && sitemap.trim().endsWith('</urlset>'));
const robots = read('robots.txt');
ok('robots.txt allows site and points to sitemap', /User-agent: \*/i.test(robots) && /Allow: \//i.test(robots) && robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
const status = JSON.parse(read('status.json'));
ok('status.json reports bot 2.0.0, 29 commands, open slot, site v2.1', status.botVersion === '2.0.0' && status.lastRelease === '2026-12-21 · v2.0.0' && status.next === 'One command slot open (29 of 30)' && status.siteVersion === 'v2.1 · static multi-page build' && status.commands === 29 && ['botStateLabel', 'statusLabel', 'cardSystem', 'note'].every((k) => typeof status[k] === 'string' && status[k].length > 2));
ok('status page includes data-status hooks for status.json', ['botVersion', 'statusLabel', 'lastRelease', 'cardSystem', 'next', 'siteVersion'].every((k) => st.includes(`data-status="${k}"`)));

/* ---------- 9. Data and rule checks ---------- */
const EXPECTED_INVITE = 'https://discord.com/oauth2/authorize?client_id=1584219921997635698&scope=bot+applications.commands&permissions=19456';
ok('site.config.json holds the exact invite URL and permissions 19456', CONFIG.inviteUrl === EXPECTED_INVITE && CONFIG.invitePermissions === '19456' && CONFIG.inviteScopes === 'bot applications.commands');
ok('invite URL literal appears in no source file outside site.config.json', !(() => {
  const files = ['README.md', 'package.json', 'sites.manifest.json', 'tools/site-worker.js', '.github/workflows/assets-sync.yml'];
  for (const f of ['scripts', 'scripts/pages', 'site/assets/js', 'site/assets/css']) for (const n of readdirSync(join(ROOT_DIR, f))) if (/\.(mjs|js|css)$/.test(n) && n !== 'check.mjs') files.push(`${f}/${n}`);
  return files.some((f) => existsSync(join(ROOT_DIR, f)) && readFileSync(join(ROOT_DIR, f), 'utf8').includes('1584219921997635698'));
})());
ok('bot facts: 29 commands incl. the 2.0.0 names', COMMANDS.length === 29 && ['profile', 'collection', 'mydata', 'friends', 'history', 'radar', 'recap'].every((n) => COMMANDS.some((c) => c.name === n)));
ok('bot facts: no command remains planned; one slot stays open', PLANNED_COMMANDS.length === 0);
ok('bot facts: 24 achievements; 24 badges + 26 milestones on home', ACHIEVEMENTS.length === 24 && pageData.get('index.html').html.includes('24 badges') && pageData.get('index.html').html.includes('26 profile milestones') && pageData.get('de/index.html').html.includes('24 Abzeichen') && pageData.get('de/index.html').html.includes('26 Profil-Meilensteine'));
ok('data: changelog newest entry is 2.0.0 with the four commands and profile', CHANGELOG[0].version === '2.0.0' && CHANGELOG[0].tag === 'Current live version' && ['/collection', '/mydata', '/friends', '/history', '/profile'].every((n) => CHANGELOG[0].items.join(' ').includes(n)) && CHANGELOG.filter((c) => c.tag === 'Current live version').length === 1);
ok('data: German page set is the 11 translated slugs', DE_TRANSLATED_KEYS.join(',') === 'index,features,commands,score,privacy,setup,faq,profile,friends,history,my-data');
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
ok('og folder has 30 WebP images (19 EN + 11 DE)', readdirSync(join(DIST, 'assets/og')).filter((f) => f.endsWith('.webp')).length === 30);
ok('README, config and manifest state site 2.1.0 / bot 2.0.0 / 29 commands / 30 pages', (() => {
  const rd = readFileSync(join(ROOT_DIR, 'README.md'), 'utf8');
  const pkg = JSON.parse(readFileSync(join(ROOT_DIR, 'package.json'), 'utf8'));
  const cfg = JSON.parse(readFileSync(join(ROOT_DIR, 'site.config.json'), 'utf8'));
  return pkg.version === '2.1.0' && cfg.botVersion === '2.0.0' && cfg.siteVersion === '2.1.0' && /29/.test(rd) && /2\.0\.0/.test(rd) && /2\.1\.0|v2\.1/.test(rd) && /30/.test(rd) && !/0\.11\.0|\b23 (slash|commands|live)/.test(rd);
})());
ok('sitemap lastmod + status date match today (2026-12-21)', sitemap.includes('<lastmod>2026-12-21</lastmod>') && JSON.parse(read('status.json')).lastRelease.startsWith('2026-12-21'));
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
