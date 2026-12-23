import { mkdirSync, readdirSync, readFileSync, writeFileSync, copyFileSync, rmSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { assertThemeContrast } from './contrast.mjs';
import { ROOT_DIR, SITE_URL, CONFIG, PAGES, DE_PAGES, SITE_VERSION, DE_TRANSLATED_KEYS, BOT_FACTS, dmClaimViolations } from './data.mjs';
import { decoratePage } from './glyphs.mjs';
import { homePage } from './pages/home.mjs';
import { featuresPage, commandsPage, scorePage } from './pages/core.mjs';
import { playgroundPage, discoverPage } from './pages/playground.mjs';
import { comparePage, setupPage, changelogPage, faqPage, aboutPage, statusPage, roadmapPage, notFoundPage } from './pages/info.mjs';
import { privacyPage, imprintPage, termsPage, accessibilityPage, neverPage, demoPage } from './pages/trust.mjs';
import { listingPage } from './pages/listing.mjs';
import { deChangelog, deAbout, deStatus, deRoadmap, deCompare } from './pages/de-info.mjs';
import { dePlayground, deDiscover } from './pages/de-tools.mjs';
import { deFeatures, deCommands, deScore, deSetup, deFaq } from './pages/de.mjs';
import { dePrivacy, deImprint, deTerms, deDemo } from './pages/trust.mjs';
import { historyPage } from './pages/social.mjs';
import { profilePage, friendsPage, myDataPage } from './pages/social2.mjs';
import { profileCardPage, boardsPage, whatYouSharePage, shareCardsPage } from './pages/people.mjs';
import { deProfile, deFriends, deHistory, deMyData, deProfileCard, deBoards, deWhatYouShare, deShareCards } from './pages/de-social.mjs';
import { tutorialPage } from './pages/tutorial.mjs';
import { glassPage } from './pages/glass.mjs';
import { hubPage, portalPage, friendsWorldPage, questsPage, passportPage, searchPage, creatorPage, gamePage, chartsPage, dmPage } from './pages/world.mjs';
import { pactsPage } from './pages/pacts.mjs';

assertThemeContrast();
const DIST = join(ROOT_DIR, 'dist');
const SITE = join(ROOT_DIR, 'site');
const BUILDERS = {
  index: homePage, features: featuresPage, commands: commandsPage, score: scorePage,
  playground: playgroundPage, discover: discoverPage, compare: comparePage, privacy: privacyPage,
  setup: setupPage, changelog: changelogPage, faq: faqPage, about: aboutPage, status: statusPage,
  roadmap: roadmapPage, 404: notFoundPage,
  profile: profilePage, friends: () => friendsWorldPage('en'), history: historyPage, 'my-data': myDataPage,
  'profile-card': () => profileCardPage('en'), boards: () => boardsPage('en'),
  'what-you-share': () => whatYouSharePage('en'), 'share-cards': () => shareCardsPage('en'),
  tutorial: tutorialPage, glass: glassPage,
  'commands-demo': () => demoPage('en'), imprint: () => imprintPage('en'), terms: () => termsPage('en'),
  accessibility: accessibilityPage, 'what-pulse-never-does': neverPage,
  listing: () => listingPage('en'),
  hub: () => hubPage('en'), portal: () => portalPage('en'), quests: () => questsPage('en'),
  passport: () => passportPage('en'), search: () => searchPage('en'), creator: () => creatorPage('en'),
  game: () => gamePage('en'), charts: () => chartsPage('en'), pacts: () => pactsPage('en'),
  dm: () => dmPage('en'),
};
const DE_BUILDERS = {
  index: () => homePage('de'), features: deFeatures, commands: deCommands, score: deScore,
  privacy: dePrivacy, setup: deSetup, faq: deFaq,
  profile: deProfile, friends: () => friendsWorldPage('de'), history: deHistory, 'my-data': deMyData,
  'profile-card': deProfileCard, boards: deBoards, 'what-you-share': deWhatYouShare, 'share-cards': deShareCards,
  tutorial: () => tutorialPage('de'), glass: () => glassPage('de'),
  'commands-demo': () => demoPage('de'), imprint: () => imprintPage('de'), terms: () => termsPage('de'),
  listing: () => listingPage('de'), playground: dePlayground, discover: deDiscover,
  compare: deCompare, changelog: deChangelog, about: deAbout, status: deStatus, roadmap: deRoadmap,
  hub: () => hubPage('de'), portal: () => portalPage('de'), quests: () => questsPage('de'),
  passport: () => passportPage('de'), search: () => searchPage('de'), creator: () => creatorPage('de'),
  game: () => gamePage('de'), charts: () => chartsPage('de'), pacts: () => pactsPage('de'),
  dm: () => dmPage('de'),
};

function copyDir(from, to) {
  if (!existsSync(from)) return 0;
  mkdirSync(to, { recursive: true });
  let count = 0;
  for (const name of readdirSync(from)) {
    const src = join(from, name), dest = join(to, name);
    if (statSync(src).isDirectory()) count += copyDir(src, dest);
    else { copyFileSync(src, dest); count++; }
  }
  return count;
}

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

/* CSS: concatenate partials in order into one file. */
const cssDir = join(SITE, 'assets/css');
const themeSource = readFileSync(join(cssDir, '00-theme.css'), 'utf8');
const THEME_INK = (themeSource.match(/--palette-ink:\s*(#[0-9A-Fa-f]{6})/) || [])[1] || '';
function withThemeMeta(html) { return html.replace('content="var(--bg)"', `content="${THEME_INK}"`); }
const partials = readdirSync(cssDir).filter((f) => f.endsWith('.css')).sort();
const css = partials.map((f) => `/* ---- ${f} ---- */\n${readFileSync(join(cssDir, f), 'utf8').trim()}\n`).join('\n');
mkdirSync(join(DIST, 'assets/css'), { recursive: true });
writeFileSync(join(DIST, 'assets/css/pulse.css'), css);

/* Fonts, images, scripts. */
const fontCount = copyDir(join(SITE, 'assets/fonts'), join(DIST, 'assets/fonts'));
const imgCount = copyDir(join(SITE, 'assets/img'), join(DIST, 'assets/img'));
const ogCount = copyDir(join(SITE, 'assets/og'), join(DIST, 'assets/og'));
const shareCount = copyDir(join(SITE, 'assets/share'), join(DIST, 'assets/share'));
const listingImgCount = copyDir(join(SITE, 'assets/listing'), join(DIST, 'assets/listing'));
copyDir(join(SITE, 'assets/js'), join(DIST, 'assets/js'));

/* Pages: all English + German pages from the registry (404 is noindex). */
let pageCount = 0;
const pageLastmod = new Map();
const isoZ = (d) => d.toISOString().replace(/\.\d{3}Z$/, 'Z');
for (const page of PAGES) {
  const builder = BUILDERS[page.slug];
  if (!builder) throw new Error(`No builder for page "${page.slug}"`);
  mkdirSync(dirname(join(DIST, page.file)), { recursive: true });
  const pageHtml = withThemeMeta(decoratePage(builder(), page.slug));
  const dmBad = dmClaimViolations(pageHtml);
  if (dmBad.length) throw new Error(`DM claim check failed (rules 2161-2170) on ${page.file}: ${dmBad.join('; ')}`);
  writeFileSync(join(DIST, page.file), pageHtml);
  pageLastmod.set(page.file, isoZ(statSync(join(DIST, page.file)).mtime));
  pageCount++;
}
for (const page of DE_PAGES) {
  const builder = DE_BUILDERS[page.key];
  if (!builder) throw new Error(`No German builder for page "${page.key}"`);
  mkdirSync(dirname(join(DIST, page.file)), { recursive: true });
  const pageHtml = withThemeMeta(decoratePage(builder(), page.slug));
  const dmBad = dmClaimViolations(pageHtml);
  if (dmBad.length) throw new Error(`DM claim check failed (rules 2161-2170) on ${page.file}: ${dmBad.join('; ')}`);
  writeFileSync(join(DIST, page.file), pageHtml);
  pageLastmod.set(page.file, isoZ(statSync(join(DIST, page.file)).mtime));
  pageCount++;
}

/* robots.txt with the absolute Sitemap line. */
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

/* IndexNow key file at the site root: only the key, served as plain text. */
const INDEXNOW_KEY = CONFIG.indexNowKey;
if (typeof INDEXNOW_KEY !== 'string' || !/^[A-Za-z0-9-]{8,128}$/.test(INDEXNOW_KEY)) {
  throw new Error('site.config.json indexNowKey must be 8 to 128 letters, digits or hyphens');
}
writeFileSync(join(DIST, `${INDEXNOW_KEY}.txt`), `${INDEXNOW_KEY}\n`);

/* sitemap.xml: all indexable English and German pages with hreflang alternates.
   lastmod is the real build time of each page file. No changefreq or priority. */
const buildStamp = isoZ(new Date());
const enPage = (key) => PAGES.find((p) => p.slug === key);
const dePage = (key) => DE_PAGES.find((p) => p.key === key);
const enAlt = (key) => `${SITE_URL}${key === 'index' ? '/' : (enPage(key) ? enPage(key).path : `/${key}`)}`;
const deAlt = (key) => { const d = dePage(key); return `${SITE_URL}${d ? d.path : (key === 'index' ? '/de/' : `/de/${key}`)}`; };
const DE_SET = new Set(DE_TRANSLATED_KEYS);
const sitemapPages = [
  ...PAGES.filter((p) => !p.noindex).map((p) => ({ loc: `${SITE_URL}${p.path === '/' ? '/' : p.path}`, key: p.slug, file: p.file })),
  ...DE_PAGES.map((p) => ({ loc: `${SITE_URL}${p.path}`, key: p.key, de: true, file: p.file })),
];
const urls = sitemapPages.map((p) => {
  const links = DE_SET.has(p.key) ? `    <xhtml:link rel="alternate" hreflang="en" href="${enAlt(p.key)}"/><xhtml:link rel="alternate" hreflang="de" href="${deAlt(p.key)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${enAlt(p.key)}"/>\n` : '';
  const lastmod = pageLastmod.get(p.file) || isoZ(statSync(join(DIST, p.file)).mtime);
  return `  <url>\n    <loc>${p.loc}</loc>\n${links}    <lastmod>${lastmod}</lastmod>\n  </url>`;
}).join('\n');
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);

/* status.json: static facts updated on release. */
const status = {
  botVersion: CONFIG.botVersion,
  botState: 'private',
  botStateLabel: 'Private release',
  statusLabel: 'Live in private mode',
  lastRelease: `${CONFIG.botReleaseDate} · v${CONFIG.botVersion}`,
  cardSystem: 'Pulse Glass 2',
  next: `${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots used`,
  commands: BOT_FACTS.commands,
  tests: BOT_FACTS.tests,
  testFiles: BOT_FACTS.testFiles,
  glyphs: BOT_FACTS.glyphs,
  botCommit: BOT_FACTS.commit,
  dmReadCommands: BOT_FACTS.readCommands,
  dmWriteCommands: BOT_FACTS.writeCommands,
  userInviteUrl: BOT_FACTS.userInviteUrl,
  sharePngs: [{ w: 1200, h: 630, kb: 112 }, { w: 1080, h: 1350, kb: 183 }],
  pollIntervalSeconds: 10,
  note: `Bot ${CONFIG.botVersion} is live: ${BOT_FACTS.commands} live slash commands, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots used (under Discord's 100), ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files, ${BOT_FACTS.glyphs} glyphs. New in ${CONFIG.botVersion}: ${BOT_FACTS.readCommands} read commands work on your own Discord account, in the bot DM, in group DMs and in any server, with no server and no admin. Answers are private, in your saved language, else English. The user link is the same app with integration_type=1 and scope applications.commands only; /help adds an account line with it. The ${BOT_FACTS.writeCommands} write and staff commands stay server-only and answer one short line with the invite link when there is no server. No new command was added. Version 2.36.0 made /records a view and added a compact records block with a See all records button to /today, /stats, /achievements, /goals, /streak and /pulse. Version 2.32.0 keeps only what it needs and deletes everything on request; an old backup cannot bring a deleted account back. PULSE stays read only. Site 4.0.0 was a full redesign: more liquid glass with thicker frosted layers, a clear top light edge, inner shadow, soft coloured edge refraction and a slower live background with drifting colour fields and caustic shimmer. The top menu has five plain items (Home, Tutorial, Features, Safety, Status) plus one Add to Discord button, the footer has three short groups, and the home page has one overview grid of every live page. New /tutorial and /de/tutorial pages walk through eight steps with a progress line, Back and Next buttons and deep links like /tutorial#step-3. Tiny pages fold into their parent pages with 301 redirects: /first-minute to /tutorial#step-2, /different to /compare and the German twins. Every page ends with a Next step row. Site 4.1.0 is a design pass on top: one glass layer at a time, blur 12 px or less, solid ink behind text, 4.5:1 labels on glass, light and dark themes with their own glass tints, per-page accents with a glyph and a word, a live glass hero stage, a three-card day strip, a compare slider with a text alternative, a tutorial demo, a glass 404 map, a next-page card on every page, and a Status dot that beats at the real poll rhythm from status.json. Every page footer says Not affiliated with Roblox or Discord. ${PAGES.filter((p) => !p.noindex).length + DE_PAGES.length} sitemap URLs and ${PAGES.length + DE_PAGES.length} built pages in English and German. The what changed strip, the trust pages, the honesty line and the IndexNow key file stay. Site 4.2.0 is the iPhone Safari and WCAG 2.2 AA pass for bot 2.31.0: first screen 100svh with 100vh above, 100lvh background, 100dvh shell, no fixed element inside a filtered or transformed ancestor, no header backdrop-filter, safe-area padding on the back-to-top pill, no SVG displacement refraction, and a glass-off mode with no layout shift. The compare slider adds step buttons, scroll padding matches the header, focus rings are 2 px at 3:1 and never clipped, targets are at least 24 px (44 px on hero and tutorial buttons), the help link sits in the same place on every page, no field blocks paste, a keyboard-only walk covers every page, and a skip link is visible on focus. The changelog folds in 2.29.0, 2.30.0, 2.31.0, 2.32.0, 2.36.0 and 2.37.0; the invite asks for six small permissions (117824) and never Administrator; ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files run against the bot. Site 4.3.0 is the red and black pass for bot 2.32.0: one theme file holds the palette (ink, red, deep red, bright red, grey, text, secondary text), the old four accent colours are gone, and the twelve PULSE glyphs (Beat, Gate, Arc, Rhythm, Peak, Stamp, Shelf, Radar, Trio, Dusk, Seal, Break) sit beside every section heading, stat tile, day card, tutorial step, compare label and empty state with their words. Site 4.3.1 is the phone readability pass for the same red and black look: headings are near-white in the dark theme, red is only a small accent, the hero wash and every text shadow behind letters are gone, secondary text keeps 4.5:1 contrast, and every heading and red label passes contrast at 390 px in dark and light. Site 4.4.0 told the truth about bot 2.36.0: every fact came from one place (bot 2.36.0, 44 live commands, 44 of 45 command slots used, 868 tests in 93 test files), /records is listed as a view, picture cards are replaced by text cards with a dark panel, a thin red left bar, a small drawn glyph before the heading, label and value rows and one quiet footer line with the source and the Berlin time, and a Cards at 390 px section on /features and /de/features shows eight examples at phone width with two inner columns per row, never one and never three. Site 4.6.0 adds /dm and /de/dm, PULSE in your DMs: ${BOT_FACTS.readCommands} read commands work on your own Discord account with no server and no admin, the ${BOT_FACTS.writeCommands} write and staff commands stay server-only, and the command explorer marks each read command Works in your DMs and each write command Server only. The page has a two-step how-to, all ${BOT_FACTS.readCommands} read commands in four plain-word groups, one honest line about write commands and one labelled example card at 390 px. The Speed gate holds LCP 2.5 s, INP 200 ms and CLS 0.1 at 390 px on /, /dm, /friends and /commands; only transform and opacity animate; no long task over 50 ms from our own scripts. Bot ${BOT_FACTS.version} (commit ${BOT_FACTS.commit}), ${BOT_FACTS.commands} live commands. Site 4.5.0 showed the weekly friend board live in bot 2.37.0 and told the truth about the bot: 2.37.0, 44 live commands, 44 of 45 command slots used, 878 tests in 93 test files, 12 glyphs. A new section on /friends and /de/friends, The weekly friend board, explains the three boards (play time, sessions, longest day), the marked own row with the gap to the row above, up to 5 rows above and 5 below you and then the full board, the Monday 00:00 Berlin start with the reset time on the card, only friends who accepted and allow stats sharing (blocked, pending and non-sharing friends leave no row and no count), and durations in at most two parts where elapsed time rounds down and remaining time rounds up. One labelled example board card sits at 390 px in English and German next to a three-line Why a board, not a list block. A release updates status.json; nothing here claims a live connection.`,
  siteVersion: `${SITE_VERSION} · static multi-page build`,
  updated: buildStamp,
};
writeFileSync(join(DIST, 'status.json'), JSON.stringify(status, null, 2) + '\n');

/* Budget report. */
const home = readFileSync(join(DIST, 'index.html'));
const homeGz = gzipSync(home).length + gzipSync(Buffer.from(css)).length + gzipSync(readFileSync(join(DIST, 'assets/js/pulse.js'))).length;
console.log(`Built ${pageCount} pages (${PAGES.length} English + ${DE_PAGES.length} German) · ${partials.length} CSS partials (${(css.length / 1024).toFixed(1)} KB raw) · ${fontCount} fonts · ${imgCount} images · ${ogCount} OG images · ${shareCount} share PNGs · ${listingImgCount} listing images`);
console.log(`Home HTML+CSS+JS gzip: ${(homeGz / 1024).toFixed(1)} KB (budget 200 KB, excluding images)`);

/* Page weight per page: HTML gzip + shared CSS/JS gzip + raw bytes of every local asset referenced in the HTML. */
const kb = (n) => (n / 1024).toFixed(1);
const weightRows = [];
const allPages = [
  ...PAGES.map((p) => ({ path: p.path, file: p.file, key: p.slug })),
  ...DE_PAGES.map((p) => ({ path: p.path, file: p.file, key: p.key, de: true })),
];
for (const p of allPages) {
  const htmlBuf = readFileSync(join(DIST, p.file));
  const htmlGz = gzipSync(htmlBuf).length;
  const refs = new Set((htmlBuf.toString('utf8').match(/\/assets\/[A-Za-z0-9_./-]+/g) || []));
  let codeGz = 0;
  let mediaRaw = 0;
  for (const ref of refs) {
    const f = join(DIST, ref);
    if (!existsSync(f) || statSync(f).isDirectory()) continue;
    const buf = readFileSync(f);
    if (/\.(css|js)$/.test(ref)) codeGz += gzipSync(buf).length;
    else mediaRaw += buf.length;
  }
  const total = htmlGz + codeGz + mediaRaw;
  weightRows.push({ path: p.path, htmlGz, codeGz, mediaRaw, total });
}
console.log('Page weight per page (HTML gzip + CSS/JS gzip + local media referenced in the HTML, raw):');
for (const r of weightRows) {
  console.log(`  ${r.path.padEnd(26)} ${kb(r.total).padStart(7)} KB  (html ${kb(r.htmlGz)} gz + code ${kb(r.codeGz)} gz + media ${kb(r.mediaRaw)} raw)`);
}
