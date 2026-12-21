import { mkdirSync, readdirSync, readFileSync, writeFileSync, copyFileSync, rmSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { ROOT_DIR, SITE_URL, CONFIG, PAGES, DE_PAGES, SITE_VERSION } from './data.mjs';
import { homePage } from './pages/home.mjs';
import { featuresPage, commandsPage, scorePage } from './pages/core.mjs';
import { playgroundPage, discoverPage } from './pages/playground.mjs';
import { comparePage, privacyPage, setupPage, changelogPage, faqPage, aboutPage, statusPage, roadmapPage, notFoundPage } from './pages/info.mjs';
import { deHome, deFeatures, deCommands, deScore, dePrivacy, deSetup, deFaq } from './pages/de.mjs';
import { historyPage } from './pages/social.mjs';
import { profilePage, friendsPage, myDataPage } from './pages/social2.mjs';
import { profileCardPage, boardsPage, whatYouSharePage, shareCardsPage } from './pages/people.mjs';
import { differentPage, firstMinutePage } from './pages/different.mjs';
import { deProfile, deFriends, deHistory, deMyData, deProfileCard, deBoards, deWhatYouShare, deShareCards, deDifferent, deFirstMinute } from './pages/de-social.mjs';
import { glassPage } from './pages/glass.mjs';

const DIST = join(ROOT_DIR, 'dist');
const SITE = join(ROOT_DIR, 'site');
const BUILDERS = {
  index: homePage, features: featuresPage, commands: commandsPage, score: scorePage,
  playground: playgroundPage, discover: discoverPage, compare: comparePage, privacy: privacyPage,
  setup: setupPage, changelog: changelogPage, faq: faqPage, about: aboutPage, status: statusPage,
  roadmap: roadmapPage, 404: notFoundPage,
  profile: profilePage, friends: friendsPage, history: historyPage, 'my-data': myDataPage,
  'profile-card': () => profileCardPage('en'), boards: () => boardsPage('en'),
  'what-you-share': () => whatYouSharePage('en'), 'share-cards': () => shareCardsPage('en'),
  different: differentPage, 'first-minute': firstMinutePage, glass: glassPage,
};
const DE_BUILDERS = {
  index: deHome, features: deFeatures, commands: deCommands, score: deScore,
  privacy: dePrivacy, setup: deSetup, faq: deFaq,
  profile: deProfile, friends: deFriends, history: deHistory, 'my-data': deMyData,
  'profile-card': deProfileCard, boards: deBoards, 'what-you-share': deWhatYouShare, 'share-cards': deShareCards,
  different: deDifferent, 'first-minute': deFirstMinute, glass: () => glassPage('de'),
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
copyDir(join(SITE, 'assets/js'), join(DIST, 'assets/js'));

/* Pages: 26 English + 18 German (44 total, 404 is noindex). */
let pageCount = 0;
for (const page of PAGES) {
  const builder = BUILDERS[page.slug];
  if (!builder) throw new Error(`No builder for page "${page.slug}"`);
  writeFileSync(join(DIST, page.file), builder());
  pageCount++;
}
for (const page of DE_PAGES) {
  const builder = DE_BUILDERS[page.key];
  if (!builder) throw new Error(`No German builder for page "${page.key}"`);
  mkdirSync(join(DIST, 'de'), { recursive: true });
  writeFileSync(join(DIST, page.file), builder());
  pageCount++;
}

/* robots.txt */
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

/* sitemap.xml: all indexable English and German pages with hreflang alternates. */
const today = '2026-12-21';
const enAlt = (key) => `${SITE_URL}${key === 'index' ? '/' : `/${key}`}`;
const deAlt = (key) => `${SITE_URL}${key === 'index' ? '/de/' : `/de/${key}`}`;
const sitemapPages = [
  ...PAGES.filter((p) => !p.noindex).map((p) => ({ loc: `${SITE_URL}${p.path === '/' ? '/' : p.path}`, key: p.slug })),
  ...DE_PAGES.map((p) => ({ loc: `${SITE_URL}${p.path}`, key: p.key, de: true })),
];
const urls = sitemapPages.map((p) => {
  const links = `<xhtml:link rel="alternate" hreflang="en" href="${enAlt(p.key)}"/><xhtml:link rel="alternate" hreflang="de" href="${deAlt(p.key)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${enAlt(p.key)}"/>`;
  return `  <url>\n    <loc>${p.loc}</loc>\n    ${links}\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.key === 'index' && !p.de ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${p.key === 'index' && !p.de ? '1.0' : '0.7'}</priority>\n  </url>`;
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
  next: 'One command slot open (29 of 30)',
  commands: 29,
  note: `Bot ${CONFIG.botVersion} is live: 29 slash commands, one profile card with a real Roblox headshot (420x420), full-body avatar, banner from level, streak and best hour, six badge glyphs plus "+N more", seven numbers and a 60 character tagline, two Share PNGs only when pressed (1200x630 and 1080x1350, under 900 KB, footer "Your numbers only.") and three sharing switches in /settings. Site ${CONFIG.siteVersion}: new profile card, friends and boards, what you share and share card gallery pages in English and German. A release updates status.json; nothing here claims a live connection.`,
  siteVersion: `${SITE_VERSION} · static multi-page build`,
  updated: today,
};
writeFileSync(join(DIST, 'status.json'), JSON.stringify(status, null, 2) + '\n');

/* Budget report. */
const home = readFileSync(join(DIST, 'index.html'));
const homeGz = gzipSync(home).length + gzipSync(Buffer.from(css)).length + gzipSync(readFileSync(join(DIST, 'assets/js/pulse.js'))).length;
console.log(`Built ${pageCount} pages (${PAGES.length} English + ${DE_PAGES.length} German) · ${partials.length} CSS partials (${(css.length / 1024).toFixed(1)} KB raw) · ${fontCount} fonts · ${imgCount} images · ${ogCount} OG images · ${shareCount} share PNGs`);
console.log(`Home HTML+CSS+JS gzip: ${(homeGz / 1024).toFixed(1)} KB (budget 200 KB, excluding images)`);
