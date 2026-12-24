import { mkdirSync, readdirSync, readFileSync, writeFileSync, copyFileSync, rmSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { assertThemeContrast } from './contrast.mjs';
import { RETENTION } from './retention.mjs';
import { ROOT_DIR, SITE_URL, CONFIG, PAGES, DE_PAGES, SITE_VERSION, DE_TRANSLATED_KEYS, BOT_FACTS, dmClaimViolations } from './data.mjs';
import { decoratePage } from './glyphs.mjs';
import { homePage } from './pages/home.mjs';
import { featuresPage, commandsPage, scorePage } from './pages/core.mjs';
import { playgroundPage, discoverPage } from './pages/playground.mjs';
import { comparePage, setupPage, changelogPage, faqPage, aboutPage, statusPage, roadmapPage, notFoundPage } from './pages/info.mjs';
import { privacyPage, imprintPage, termsPage, accessibilityPage, neverPage, demoPage, limitsPage, alertsPage, imprintGuardErrors } from './pages/trust.mjs';
import { listingPage } from './pages/listing.mjs';
import { deChangelog, deAbout, deStatus, deRoadmap, deCompare } from './pages/de-info.mjs';
import { dePlayground, deDiscover } from './pages/de-tools.mjs';
import { deFeatures, deCommands, deScore, deSetup, deFaq } from './pages/de.mjs';
import { dePrivacy, deImprint, deTerms, deDemo, deLimits, deAlerts } from './pages/trust.mjs';
import { historyPage } from './pages/social.mjs';
import { profilePage, friendsPage, myDataPage } from './pages/social2.mjs';
import { profileCardPage, boardsPage, whatYouSharePage, shareCardsPage } from './pages/people.mjs';
import { deProfile, deFriends, deHistory, deMyData, deProfileCard, deBoards, deWhatYouShare, deShareCards } from './pages/de-social.mjs';
import { tutorialPage } from './pages/tutorial.mjs';
import { glassPage } from './pages/glass.mjs';
import { hubPage, portalPage, friendsWorldPage, questsPage, passportPage, searchPage, creatorPage, gamePage, chartsPage, dmPage } from './pages/world.mjs';
import { pactsPage } from './pages/pacts.mjs';

assertThemeContrast();
const imprintErrors = imprintGuardErrors(CONFIG.imprint);
if (imprintErrors.length) throw new Error('Imprint guard failed: ' + imprintErrors.join('; '));
const DIST = join(ROOT_DIR, 'dist');
const SITE = join(ROOT_DIR, 'site');
const BUILDERS = {
  index: homePage, features: featuresPage, commands: commandsPage, score: scorePage,
  playground: playgroundPage, discover: discoverPage, compare: comparePage, privacy: privacyPage,
  setup: setupPage, changelog: changelogPage, faq: faqPage, about: aboutPage, status: statusPage,
  roadmap: roadmapPage, limits: () => limitsPage('en'), alerts: () => alertsPage('en'), 404: notFoundPage,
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
  compare: deCompare, changelog: deChangelog, about: deAbout, status: deStatus, roadmap: deRoadmap, limits: deLimits, alerts: deAlerts,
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
copyFileSync(join(SITE, 'assets/probe-485.txt'), join(DIST, 'assets/probe-485.txt'));
copyFileSync(join(SITE, '_headers'), join(DIST, '_headers'));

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
  dmBotWriteCommands: BOT_FACTS.dmBotWriteCommands,
  retention: RETENTION,
  userInviteUrl: BOT_FACTS.userInviteUrl,
  sharePngs: [{ w: 1200, h: 630, kb: 112 }, { w: 1080, h: 1350, kb: 183 }],
  pollIntervalSeconds: 10,
  note: `Bot ${CONFIG.botVersion} is live: ${BOT_FACTS.commands} live slash commands (28 read and 17 write), ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots used (under Discord's 100), no free slot left, and no 46th command is offered; ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files, ${BOT_FACTS.glyphs} glyphs. New in ${CONFIG.botVersion}: a daily digest arrives once a day at 20:00 Berlin by default, with quiet hours 23:00-08:00, at most one digest a day, and it never pings anyone (no @everyone ever). Missed-alert recovery: if PULSE was down, the next card says in one short line that the time is unknown, and it never blames Roblox. The 30-day strip now has a legend and readable marks in every mode, so a missed day and an unknown day look different without colour. The build now tests itself the same way the server runs, so a release cannot go out with a red test run. The 30-day strip from 2.46.0 stays: one character per day, oldest left and today right; ● played, ○ missed and ▒ unknown; a day PULSE did not see is ▒ and never ○; zero seconds still counts as played. 2.47.0 added radar board news and one short AI line, without a new command. 2.45.5 added the unknown day state, the block glyph ▒, the four-minute and two-hour lines, the new help sentence and the two-line recovery copy; 2.45.4 added /records and /badges for the owner only and the guard line; 2.45.3 added board waits and the radar card fold-out, 2.45.2 long-lived boards, 2.45.1 card limits and the read time in the footer. PULSE is read only on the owner's Roblox account. Radar facts: every 10 minutes, player floor 500, a round of about 0.4 s and about 152 KB. Site 4.10.0 updates the bot facts to 2.48.0 (commit 4a1c126, 1216 tests in 114 test files, 45 of 45 command slots used, 12 glyphs, 45 commands: 28 read and 17 write), rewrites /changelog and /de/changelog as real release notes (one section for 2.48.0 dated 2026-12-24 grouped Added, Changed, Fixed and Security, one sentence each, no commit hashes and no file names, a What this release does not do block of three short lines, older versions in short sections below), adds /limits and /de/limits (known limits in short lines: PULSE cannot see time it did not observe and unknown is not idle, one Roblox account per person, never shows one person's numbers to another, owner waits: Roblox sign-in approval, Discord directory check, imprint details; imprint stays marked waiting), adds /alerts and /de/alerts (digest time 20:00 Berlin by default, quiet hours 23:00-08:00, /alerts time and /alerts quiet, no @everyone ever, recovery line), adds a labelled digest card with its one-line recovery note to /demo and /de/commands/demo, adds the FAQ question When does the daily digest arrive? (35 answers each), lists 2.48.0 and 2.47.0 live on the roadmap with eight ideas beyond, and adds the What this release does not do lines. CSS and font links carry ?v=4.10.0; HTML and /status.json keep max-age=0 with ETag. Screenshots live in screenshots/v4100. 83 pages in English and German, 82 sitemap URLs. Site 4.9.5 updated the bot facts to 2.46.0 (commit 7660f34, 1129 tests in 112 test files, 45 of 45 command slots used, no free slot left, 12 glyphs), adds the section A month at a glance under #day-strip on /charts and /de/charts next to #unknown-day with the real 30-character example strip as text, the legend ● played · ○ missed · ▒ unknown, the window line 30 days to 24 Dec and the coverage line Seen 27 of 30 days, says plainly that a day PULSE did not see is ▒ and never ○ and that a session of zero seconds still counts, adds the FAQ question Why does a day show ▒? in English and German (34 answers each), adds 2.46.0 (30-day strip, German badges, piece 66) to the changelog and names the radar and news writing upgrade as the next step. CSS and font links carry ?v=4.9.5; the cache header rule and probe-485 stay. Screenshots live in screenshots/v495. Site 4.9.4 updates the bot facts to 2.45.5 (commit 27445a0, 1122 tests in 111 test files, 45 of 45 command slots used, no free slot left, 12 glyphs), keeps the same #unknown-day section on /charts and /de/charts and gives the three states, the block glyph ▒ and the no-blame rule in four short sentences plus one example line, adds the FAQ question What happens when Roblox does not answer? in English and German (33 answers each), names every outside service on /privacy and /de/datenschutz from the bot repo (Roblox, Discord, Bot-Hosting.net, NVIDIA, Google Gemini and the Pollinations keyless endpoint at text.pollinations.ai) with what each receives and how long data is kept, and keeps the five retention numbers 24 months, 365 days, 30 days, 24 hours and 1 hour. CSS and font links carry ?v=4.9.4; the cache header rule and probe-485 stay. Screenshots live in screenshots/v494. Site 4.9.3 updated the bot facts to 2.45.4 (commit 7341678, 1064 tests in 110 test files, 45 of 45 command slots used, no free slot left, 12 glyphs), adds /records and /badges, the guard line on /commands and /de/commands, and two docs sections on /charts and /de/charts under the folded card one, What PULSE cannot know and A day that is unknown, in English and German with plain rule cards and no images: Roblox publishes no machine-readable status feed, its status page is written by a person and its usual API paths answer 404, so PULSE can never say "Roblox is down"; PULSE can only say what it saw itself, for example "Roblox did not answer for 2 minutes"; a stretch where our own checks failed is marked unknown, never as a missed day, and an unknown stretch never breaks a run; PULSE reports its own view, not Roblox's; three mark types now exist, played, missed and unknown; an unknown day is drawn differently and never counts as a missed day; the next release adds this to the cards. The changelog lists 2.45.4 and 4.9.3; the roadmap adds the first idea A day Roblox does not answer: unknown marks, quiet alerts; the FAQ adds one question: Why can PULSE not tell me that Roblox is down? CSS and font links carry ?v=4.9.3; the cache header rule and probe-485 stay. Screenshots live in screenshots/v493. Site 4.9.2 updates the bot facts to 2.45.3 (commit e68776f, 1050 tests in 109 test files, 44 of 45 command slots used, 12 glyphs) and adds two docs sections under the board-life one on /charts and /de/charts, Why a board waits and A card that folds, in English and German, with three rule cards each. The changelog lists 2.45.3 (board waits and the radar card fold-out) and 4.9.2; the roadmap marks the fold-out done and names the next step, the profile card with a small face and folded numbers. The FAQ adds one question: Why do I not see all games in the radar card? CSS and font links carry ?v=4.9.2; the cache header rule and probe-485 stay. Screenshots live in screenshots/v492. Site 4.9.1 added the long-lived boards docs section A board that outlives the hour on /charts and /de/charts under the card-limits section, with one line that PULSE is read only on the owner's Roblox account, for bot 2.45.2 (commit 1f1fc8f, 1021 tests in 107 test files); it listed 2.45.2 and 4.9.1, marked long-lived boards done and named the next step, the all rows fold-out on the radar card, with ?v=4.9.1 and screenshots/v491. The card limits from 2.45.1 stay: PULSE counts each card before it sends it; a card that is too long keeps its first lines and ends with one line that says how many lines were left out; a game name is cut at a word break and never mid-word; a card cannot carry more than 25 lines, and a board never takes more than that even if the room is left; the read time sits at the bottom of the card, in the footer. Site 4.9.0 added that card-limits docs section for bot 2.45.1 (commit 5ea7920, 996 tests in 104 test files) with ?v=4.9.0 and screenshots/v490. The freshness line from 2.45.0 stays. Every radar card, the charts card and the exported charts data carry one small line from one stored field: read 4 min ago · 5 of 5 lists. It shows the time the data was read, never the time the card was drawn, with epoch seconds and an explicit time zone. Data older than 20 minutes adds the word stale next to the line, as a word, never a fade or a lighter colour; 19 minutes is fresh, 20 and 21 minutes show stale. A short round says how much came back (3 of 5 lists read) and the rest of the charts still draw. A missing count says no data yet, distinct from 0 playing, and never becomes 0. A missing point in a chart is a break in the line, with a dashed gap marked no data, never a zero bar or a zero point. Plain game names from 2.44.0 stay: cards and alerts show the clean game name, a bracket tag or emoji group moves to a small second line, a title of 50 or more characters is cut at a word edge, and a rename keeps the same game. Search, /game, /settings watch and the settings picker match both the raw name and the clean name, and the jump alert says the game was already listed and rose from X to Y players, never "new". Radar facts: reads once at start and every 10 minutes, 5 asks per round, player floor 500 changeable with /radar shelves floor. The radar alert rules stay: a radar alert fires only when a game is new (on no list in the last 24 hours), at or above the player floor (default 500, changeable with /radar shelves floor) and on two or more shelves. A game already on a list that rises more than 50% since the last read alerts as its own type, radar_jump. At most 3 radar alerts per guild per hour and 1 jump; the rest are held and appear in the digest as a count ("and 4 more new games"), and a held alert that is under the floor or gone from every list by digest time is dropped. A game on no shelf for 30 minutes leaves the board and is never announced; the 24-hour seen set stays, so a game returning after a gap is tagged "back on the list", not "new". /radar shelves (German /entdecken listen) adds a header line with the read time, shelves back, rows, unique games and how many are on several lists, the strongest drawn mark for a game on 3 or more shelves, and a "Movers this hour" block with up to 3 risers and 3 fallers with signed numbers or a note that the previous read is too old. One radar log line a day at 00:05 Berlin time records unique, multi-shelf, gone and new; /status adds one radar churn line with per-shelf gained and lost; the owner gets one single DM after a whole week with no new above-floor multi-shelf game. The earlier charts radar stays: PULSE reads Roblox's five public shelves once at start and then every 10 minutes, with 5 asks per round and never a user's login. A game on more than one shelf merges into one row and is marked as on several lists. Ads are marked and never count as rising. Games under 500 current players stay off the board and out of alerts; the owner can change that number with /radar shelves floor. New on the radar means a game that was not on any list in the last 24 hours. When a shelf fails, the last good list stays with its age; after three failed rounds in a row the radar shows a paused state. The board shows chart player numbers, and a game page may show a live count from Roblox that can differ. These lists are public game data; no player data is used. /privacy and /forget stay live. 27 commands work without a server (26 read commands and /forget in the bot DM); 17 write and staff commands stay server-only. Site 4.8.5 updates the bot facts to 2.45.0 (commit 8bc11aa, 976 tests in 101 test files, 44 of 45 command slots used, 12 glyphs) and adds the freshness line above the first chart on /charts and /de/charts, with a docs section and a labelled example card (fresh, stale, short round, missing field, dashed chart break marked no data). The line computes its words in page script from exported epoch seconds and an explicit time zone (Europe/Berlin). CSS and font links carry a ?v=4.8.5 token, HTML and /status.json keep max-age=0 with ETag, and the site check reads four cache headers. Screenshots live in screenshots/v485. Site 4.8.4 updates the bot facts to 2.44.0 (commit 1bfa340, 966 tests in 101 test files, 44 of 45 command slots used, 12 glyphs) and adds plain game names on /charts and /de/charts, in the changelog, on the roadmap, in the FAQ and in the command docs, with a labelled example block. Screenshots live in screenshots/v484. Site 4.8.3 updated the bot facts of that day (44 of 45 command slots used, 12 glyphs) and put the quiet radar alert rules on /charts and /de/charts, in the changelog, on the roadmap and in the FAQ: alert gate, 3-per-hour cap with held digest count, back-on-the-list tag, /radar shelves header and Movers this hour block, one radar log line a day at 00:05 Berlin time, one radar churn line in /status and one DM to the owner after a week with no new above-floor multi-shelf game. Public game data only, with no example rows, no invented numbers and no images. Screenshots live in screenshots/v483. Site 4.8.2 updated the bot facts of that day (44 of 45 command slots used, 12 glyphs) and put the real radar facts on /charts and /de/charts: reads once at start and every 10 minutes, merged games on several lists, ads marked and never rising, games under 500 current players off the board and out of alerts with an owner-changeable number, new on the radar after 24 hours off every list, the last good list with its age when a shelf fails, a paused state after three failed rounds in a row, and chart player numbers that can differ from a live Roblox count on a game page. Public game data only, with no example rows, no invented numbers and no images. Charts is a small link in the footer nav, and both pages stay in the sitemap and IndexNow. Screenshots live in screenshots/v482. Site 4.8.1 updated the bot facts of that day and replaced the old example shelves on /charts and /de/charts with plain facts only: five public Roblox shelves, 5 asks per round every 10 minutes without a user's login, ads never counted as rising, games under 500 current players left out of radar alerts, the last good list with its age on failure, and public game data with no player data. Those pages carried no fake numbers, no invented charts and no example data. Charts is a small link in the footer nav, and both pages stayed in the sitemap and IndexNow. Screenshots live in screenshots/v481. Site 4.8.0 makes waits honest and the site readable with images off: nothing under 300 ms shows a loader, the status refresh waits 350 ms, keeps its line at least 300 ms, aborts at 8 s and then shows a failure message with Retry while the old numbers stay, with an as of line; the loading state card uses one spinner and no skeleton; no copy promises a loading time; every content image has alt text in the page language and a visible text version beside image-only cards; charts state their key numbers in text; icon-only buttons carry aria-label and focus rings stay visible on dark at 390 px; screenshots live in screenshots/v480. Site 4.7.0 tells the truth about the bot of that release: the privacy page in the shape a German reader expects with controller, host and its log retention, five stored rows with purpose and exact retention, what is never seen, one plain legal-basis sentence per purpose, rights and a separate Art. 21 (4) objection section, plus a how-to-delete block and a what-changed line. The imprint keeps an honest placeholder guard and fails the build if a placeholder is ever shipped as real. The speed gate now covers /, /dm, /friends, /commands and /privacy. Version 2.32.0 keeps only what it needs and deletes everything on request: an old backup cannot bring a deleted account back, and nothing here claims a live connection. Site 4.4.0 showed Cards at 390 px with See all records, 44 of 45 command slots, 868 tests in 93 test files, 2.36.0 records view and /pacts; the invite stays 117824. Site 4.3.1 made text near-white for phone readability, Site 4.3.0 turned the site red and black with twelve drawn glyphs (Beat, Gate, Arc, Rhythm, Peak, Stamp, Shelf, Radar, Trio, Dusk, Seal, Break), kept 2.32.0, 2.31.0, 2.30.0 and 2.29.0 facts. Site 4.2.0 added 100svh, 100lvh, 100dvh and glass-off, Site 4.1.0 design pass, compare slider, Status dot, Not affiliated, Site 4.0.0 full redesign, /tutorial, /de/tutorial, #step-3, overview grid, Next step, 301 redirects, /first-minute, /different, 78 sitemap URLs, 79 built pages, IndexNow. Site 4.6.0 adds /dm and /de/dm, PULSE in your DMs: 25 read commands work on your own Discord account with no server and no admin, the 19 write and staff commands stay server-only, and the command explorer marks each read command Works in your DMs and each write command Server only. The user link is the same app with integration_type=1 and scope applications.commands only. The page has a two-step how-to, all 25 read commands in four plain-word groups, one honest line about write commands and one labelled example card at 390 px. The Speed gate holds LCP 2.5 s, INP 200 ms and CLS 0.1 at 390 px on /, /dm, /friends and /commands; only transform and opacity animate; no long task over 50 ms from our own scripts. Bot 2.38.0 (commit 7b39ad9), 44 live commands, 887 tests in 94 test files, 12 glyphs. Site 4.5.0 showed the weekly friend board live in bot 2.37.0 and told the truth about the bot: 2.37.0, 44 live commands, 44 of 45 command slots used, 878 tests in 93 test files, 12 glyphs. A new section on /friends and /de/friends, The weekly friend board, explains the three boards (play time, sessions, longest day), the marked own row with the gap to the row above, up to 5 rows above and 5 below you and then the full board, the Monday 00:00 Berlin start with the reset time on the card, only friends who accepted and allow stats sharing (blocked, pending and non-sharing friends leave no row and no count), and durations in at most two parts where elapsed time rounds down and remaining time rounds up. One labelled example board card sits at 390 px in English and German next to a three-line Why a board, not a list block. A release updates status.json; nothing here claims a live connection.`,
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
