import { mkdirSync, readdirSync, readFileSync, writeFileSync, copyFileSync, rmSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { ROOT_DIR, SITE_URL, CONFIG, PAGES, DE_PAGES, SITE_VERSION, DE_TRANSLATED_KEYS, BOT_FACTS } from './data.mjs';
import { homePage } from './pages/home.mjs';
import { featuresPage, commandsPage, scorePage } from './pages/core.mjs';
import { playgroundPage, discoverPage } from './pages/playground.mjs';
import { comparePage, setupPage, changelogPage, faqPage, aboutPage, statusPage, roadmapPage, notFoundPage } from './pages/info.mjs';
import { privacyPage, imprintPage, termsPage, accessibilityPage, neverPage, demoPage } from './pages/trust.mjs';
import { listingPage } from './pages/listing.mjs';
import { deChangelog, deAbout, deStatus, deRoadmap, deCompare } from './pages/de-info.mjs';
import { dePlayground, deDiscover } from './pages/de-tools.mjs';
import { deHome, deFeatures, deCommands, deScore, deSetup, deFaq } from './pages/de.mjs';
import { dePrivacy, deImprint, deTerms, deDemo } from './pages/trust.mjs';
import { historyPage } from './pages/social.mjs';
import { profilePage, friendsPage, myDataPage } from './pages/social2.mjs';
import { profileCardPage, boardsPage, whatYouSharePage, shareCardsPage } from './pages/people.mjs';
import { differentPage, firstMinutePage } from './pages/different.mjs';
import { deProfile, deFriends, deHistory, deMyData, deProfileCard, deBoards, deWhatYouShare, deShareCards, deDifferent, deFirstMinute } from './pages/de-social.mjs';
import { glassPage } from './pages/glass.mjs';
import { hubPage, portalPage, friendsWorldPage, questsPage, passportPage, searchPage, creatorPage } from './pages/world.mjs';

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
  different: differentPage, 'first-minute': firstMinutePage, glass: glassPage,
  'commands-demo': () => demoPage('en'), imprint: () => imprintPage('en'), terms: () => termsPage('en'),
  accessibility: accessibilityPage, 'what-pulse-never-does': neverPage,
  listing: () => listingPage('en'),
  hub: () => hubPage('en'), portal: () => portalPage('en'), quests: () => questsPage('en'),
  passport: () => passportPage('en'), search: () => searchPage('en'), creator: () => creatorPage('en'),
};
const DE_BUILDERS = {
  index: deHome, features: deFeatures, commands: deCommands, score: deScore,
  privacy: dePrivacy, setup: deSetup, faq: deFaq,
  profile: deProfile, friends: () => friendsWorldPage('de'), history: deHistory, 'my-data': deMyData,
  'profile-card': deProfileCard, boards: deBoards, 'what-you-share': deWhatYouShare, 'share-cards': deShareCards,
  different: deDifferent, 'first-minute': deFirstMinute, glass: () => glassPage('de'),
  'commands-demo': () => demoPage('de'), imprint: () => imprintPage('de'), terms: () => termsPage('de'),
  listing: () => listingPage('de'), playground: dePlayground, discover: deDiscover,
  compare: deCompare, changelog: deChangelog, about: deAbout, status: deStatus, roadmap: deRoadmap,
  hub: () => hubPage('de'), portal: () => portalPage('de'), quests: () => questsPage('de'),
  passport: () => passportPage('de'), search: () => searchPage('de'), creator: () => creatorPage('de'),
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

/* Pages: 32 English + 29 German (61 total, 404 is noindex). */
let pageCount = 0;
for (const page of PAGES) {
  const builder = BUILDERS[page.slug];
  if (!builder) throw new Error(`No builder for page "${page.slug}"`);
  mkdirSync(dirname(join(DIST, page.file)), { recursive: true });
  writeFileSync(join(DIST, page.file), builder());
  pageCount++;
}
for (const page of DE_PAGES) {
  const builder = DE_BUILDERS[page.key];
  if (!builder) throw new Error(`No German builder for page "${page.key}"`);
  mkdirSync(dirname(join(DIST, page.file)), { recursive: true });
  writeFileSync(join(DIST, page.file), builder());
  pageCount++;
}

/* robots.txt */
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

/* sitemap.xml: all indexable English and German pages with hreflang alternates. */
const today = '2026-12-21';
const enPage = (key) => PAGES.find((p) => p.slug === key);
const dePage = (key) => DE_PAGES.find((p) => p.key === key);
const enAlt = (key) => `${SITE_URL}${key === 'index' ? '/' : (enPage(key) ? enPage(key).path : `/${key}`)}`;
const deAlt = (key) => { const d = dePage(key); return `${SITE_URL}${d ? d.path : (key === 'index' ? '/de/' : `/de/${key}`)}`; };
const DE_SET = new Set(DE_TRANSLATED_KEYS);
const sitemapPages = [
  ...PAGES.filter((p) => !p.noindex).map((p) => ({ loc: `${SITE_URL}${p.path === '/' ? '/' : p.path}`, key: p.slug })),
  ...DE_PAGES.map((p) => ({ loc: `${SITE_URL}${p.path}`, key: p.key, de: true })),
];
const urls = sitemapPages.map((p) => {
  const links = DE_SET.has(p.key) ? `    <xhtml:link rel="alternate" hreflang="en" href="${enAlt(p.key)}"/><xhtml:link rel="alternate" hreflang="de" href="${deAlt(p.key)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${enAlt(p.key)}"/>\n` : '';
  return `  <url>\n    <loc>${p.loc}</loc>\n${links}    <lastmod>${today}</lastmod>\n    <changefreq>${p.key === 'index' && !p.de ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${p.key === 'index' && !p.de ? '1.0' : '0.7'}</priority>\n  </url>`;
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
  sharePngs: [{ w: 1200, h: 630, kb: 112 }, { w: 1080, h: 1350, kb: 183 }],
  note: `Bot ${CONFIG.botVersion} is live: ${BOT_FACTS.commands} live slash commands, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots used (under Discord's 100), ${BOT_FACTS.tests} tests, German next to English with one saved language per member in /settings (de-DE numbers, TT.MM.JJJJ dates, 24-hour time), /alerts streak on|off, /alerts week on|off and /alerts records on|off, /profile settings and /profile share, exactly one welcome card on join with two buttons (Try it, Setup) and nothing else, a real card under 30 seconds, readable cards with a one-line text fallback and attachment descriptions. New in ${CONFIG.botVersion}: Jump in links, /search player, your own status card and privacy mode; 2.5.0 added streak freezes earned by playing, first-time cards, the Monday week card, /foryou and the pattern card. listing.json shares the pitch, long description, five tags, invite link with permissions 19456 and five listing images. The test suite runs ${BOT_FACTS.tests} tests; PULSE stays read only. Site ${CONFIG.siteVersion}: stability pass on site 3.2.0. Both fonts are preloaded and never swap after first paint, the beat row keeps its space, images and media boxes keep fixed size, motion stays on transform and opacity, the sticky header paints no backdrop blur, and long links, headings and grid cells wrap inside 320 px. No new pages, no new features, no design changes. The heartbeat world stays, plus seven PULSE world pages (Hub, Portal, Friends, Quests, Passport, Search, Creator) in English and German, the Hub call to action on the home hero, new command cards and the same seven pages in nav and footer in both languages. ${PAGES.length + DE_PAGES.length} pages in English and German, the honesty line and the trust pages in the footer. A release updates status.json; nothing here claims a live connection.`,
  siteVersion: `${SITE_VERSION} · static multi-page build`,
  updated: today,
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
