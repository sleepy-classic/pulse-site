# PULSE website

Public static website for PULSE, the read-only Roblox tracking Discord bot. It has 79 pages (41 English incl. 404, 38 German), the 3.7.0 design: thick liquid glass over a live scene from 3.5.0 (built on the 3.1.0 heartbeat world), with the play pact pages `/pacts` and `/de/pacts`, nine PULSE world pages (including the `/game` and `/charts` example pages), a Pictures block and a Servers block on both game pages, a close-name game search block on both game pages, a what-changed strip on the home page, an IndexNow key file at the root, per-page build times in the sitemap and no runtime dependencies.

- Production: <https://pulse-li3x7n.freebuff.site>
- Preview: <https://pulse-li3x7n-preview.freebuff.site>
- Host: Freebuff Sites (site ID in `site-id.txt`)

Current facts on the site: bot **2.28.0** (read from the bot repo), **44 of 45 command slots used** (**44 live commands**), **839 tests**, share PNGs **112 KB** and **183 KB**, **24 achievements**, **26 profile milestones**, site version **v3.7.0** (`3.7.0`: new `/pacts` and `/de/pacts` pages for the play pact, a two-person card that shares flags only, with labelled example cards, both card states, a why-only-flags block and the stored-data sentence; an IndexNow key file at the site root; per-page build times in `sitemap.xml` without `changefreq` or `priority`; a robots.txt check as an anonymous visitor; the 3.6.0 Pictures and Servers blocks, the 3.5.0 thick liquid glass design over a live scene and the bot facts 2.28.0 / 44 commands / 839 tests stay). If a newer bot release lands in the bot repo before deploy, `site.config.json`, `COMMANDS` and `CHANGELOG` are updated from that repo and the checks enforce the same numbers everywhere. `site.config.json` is the single facts file; `scripts/data.mjs` exposes `factsDrift()` and throws at import, and `scripts/check.mjs` fails when site version or command count drift from it.

## Pages

### English (40, one is 404)

| Page | Clean URL | What it does |
| --- | --- | --- |
| Home | `/` | 8-word headline visible at full state, preloaded 9 KB hero still, live 5-card Pulse Glass 2 stack, what-changed strip with three real changes, German block, real invite button, examples, features, setup, FAQ and CTA |
| Features | `/features` | Card gallery, timeline, heatmap, score, radar, AI, 2.1.0 and 2.4.0 blocks, the profile section and the ASCII panel (44 commands) |
| Commands | `/commands` | Search all 44 live commands, filter by group, copy examples; 44 of 45 slots used; `/game`, `/privacy` and every other command; `/help` terms line; German block |
| Demo command | `/commands/demo` | `/demo`: drawn example card with `Example data` label, three steps, what it never does |
| Hub | `/hub` | The PULSE HUB as a phone-width HTML/CSS mock with example data: greeting and local time, status line, game tiles with Jump in, follow row, buttons Games, Quests, Party, Search, Passport; exact Jump in line under it; home hero CTA points here |
| Portal | `/portal` | How Jump in works: Roblox start link for the game place, app on a phone, game page on desktop, no auto-join, no private servers; what a game card shows |
| Friends | `/friends` | Friend codes, party ready-up, one jump in, game night poll, play nights, join me, duo quests, nickname, block, leave quietly; Roblox 2026 rules; exact play-time line near the top (boards content lives at `/boards`) |
| Quests | `/quests` | Daily and weekly quests, at most three a week, duo quests, badges, streak freezes earned by playing, `/pause streak`; exact no-leaderboards line |
| Passport | `/passport` | Own profile card, avatar, badges, milestones, games played, share image, what it never shows and the honesty line |
| Search | `/search` | Player search shows public profile info only; online/in-game/offline status is own-account only; privacy mode can hide it; one honest why line |
| Creator | `/creator` | Creator deck for your own game: players now, visits, likes, favourites, created date, milestones, Jump in preview; public numbers only, never revenue |
| Game | `/game` | `/game` example card as a phone-first web page: Crossroads, 512 × 512 icon with alt "Game icon: Crossroads.", Pictures block (glass picture frame, three drawn placeholder frames labelled "Example picture" with alt text "Crossroads, picture 1 of 7" to "picture 3 of 7", line "Showing 3 of 7 pictures", note that pictures come from Roblox), Servers block (header "Fullest first · as of 14:22 · 3 servers", three example rows with players, fps and ping, a line that lower ping is better, edge cards for one server and "No public servers right now."), creator, genre, playing now with time, up/down vote share at 12,480 votes, exact facts, "If the name is close, not exact" block (history first, exact name, then Roblox search; up to 5 close games to pick from; sponsored games marked), labelled example history, public Roblox data sentence and Jump in button; links to `/charts` |
| Charts | `/charts` | Five Roblox chart shelves the bot reads in 2.22.0, in order (Up and coming, Top revisited, Fun with friends, Top playing now, Top trending), six labelled example rows per shelf with game name, players now, visit count as a count, up vote share from 20 votes up and a visible Sponsored tag, sorted-by line per shelf, global-not-personal note, Example data label next to the first shelf, link to `/game` |
| Play pact | `/pacts` | The play pact in the glass look: what it is in plain words, a labelled example card with the four lines (Play pact / ExamplePlayer + ExampleFriend / You both played on 3 days this week. / You both played Crossroads.), drawn Refresh and Leave buttons and the honest leave line, a second state where one side is not tracking, a why-only-flags block and the stored-data sentence; no images, links to hub and features |
| Score | `/score` | Live calculator that uses the real Pulse Score formula from the bot |
| Profile | `/profile` | Profile card page, 720 px share image, Edit modal, the honesty line and the money-figure line |
| Profile card | `/profile-card` | Real example card: Roblox headshot, full-body avatar, badge strip, tagline, five depth levels, thumb-zone action, honesty line |
| Friends and boards | `/boards` | One metric, one window, own weekly change, leave with one press |
| What you share | `/what-you-share` | One table of the three sharing switches in `/settings` |
| Share cards | `/share-cards` | 1200×630 and 1080×1350 PNG (112 KB and 183 KB), footer "Your numbers only." |
| History | `/history` | Nine subsections with one line and a real drawn example each, including the calendar text chart |
| My data | `/my-data` | What PULSE stores, three sharing switches, remove cookie, export JSON and delete all |
| How PULSE is different | `/different` | Plain-words comparison with other bot kinds; no verification, no role binds, no server locks, no money figures |
| Your first minute | `/first-minute` | One welcome message with two buttons (Try it, Setup), three steps to a real card in under 30 seconds, nothing else on join |
| Glass and depth demo | `/glass` | Three glass tiers, five depth levels, three springs with a Replay button, card with motion on and off |
| Playground | `/playground` | Timeline, heatmap, profile builder, wrapped sample, quiz, 12-card wall, five written card states, honesty line in the profile builder |
| Discover | `/discover` | Radar method with sample picks and six example `/ask` answers |
| Compare | `/compare` | PULSE 2.26.0 today vs a password-based bot |
| Listing | `/listing` | The bot's own listing words from `listing.json`: pitch, description opening, five tags, five listing images with captions, invite link with permissions 19456 |
| Privacy | `/privacy` | Real policy: seven stored fields with where/how long/who sees, never-sees list, cookie vault, delete steps, site privacy |
| Imprint | `/imprint` | Operator block ("Operator details to be added before public listing") filled from one `imprint` value in `site.config.json`, contact email, no dispute-platform link |
| Terms | `/terms` | One screen: free, no warranty, fair use, how to stop, how to delete data, play pact data |
| Accessibility | `/accessibility` | Aiming for WCAG 2.1 AA / EN 301 549 v3.2.1: what was tested and what was not, no conformance claim |
| What PULSE never does | `/what-pulse-never-does` | Six short lines with drawn glyphs, no emoji |
| Setup | `/setup` | Welcome with two buttons, three steps ending in a real card under 30 seconds, real invite 19456, cookie explainer |
| Changelog | `/changelog` | Real bot versions, newest first (2.28.0 current with two lines: the play pact, flags only, four example lines and both card states; then 2.26.0 pictures and servers with two lines, 2.23.0 game search with one line, 2.22.0 charts, 2.21.0, 2.20.3, 2.20.2, 2.20.1, 2.20.0, 2.6.0, ...), plus the site v3.7.0 note for `/pacts`, IndexNow and the sitemap, the site v3.6.0 note for the Pictures and Servers blocks, the site v3.5.0 thick glass note, the site v3.4.0 note for the close-name search block and FAQ, the site v3.3.1 note for the `/charts` page, the site v3.3.0 note for the `/game` page and what-changed strip, the site v3.2.1 stability note, the site v3.2 note for the PULSE world and the earlier site v3.1 note |
| FAQ | `/faq` | 25 short answers, with FAQPage structured data |
| About | `/about` | Who builds PULSE and how this site is made |
| Status | `/status` | Reads `/status.json`; falls back to static text: 2.28.0, 44 of 45 commands, 839 tests, 112/183 KB, v3.7.0, 79 pages, New: /pacts play pact |
| Roadmap | `/roadmap` | Live in 2.28.0 (play pact, flags only), 44 of 45 slots used (1 open), 2.26.0 pictures and servers with 812 tests at that release, 2.23.0 game search with 780 tests at that release, 2.22.0 charts with 768 tests, ideas beyond 2.28.0 (ideas only) |
| 404 | `/404` | Styled not-found page; unknown paths return this page with HTTP 404 |

### German (38)

Home `/de/`, features `/de/features`, commands `/de/commands`, demo `/de/commands/demo`, game `/de/game`, charts `/de/charts`, play pact `/de/pacts`, hub `/de/hub`, portal `/de/portal`, friends `/de/friends`, quests `/de/quests`, passport `/de/passport`, search `/de/search`, creator `/de/creator`, score `/de/score`, profile `/de/profile`, profile card `/de/profile-card`, boards `/de/boards`, what you share `/de/what-you-share`, share cards `/de/share-cards`, history `/de/history`, my data `/de/my-data`, how PULSE is different `/de/different`, your first minute `/de/first-minute`, glass `/de/glass`, playground `/de/playground`, discover `/de/discover`, compare `/de/compare`, changelog `/de/changelog`, about `/de/about`, status `/de/status`, listing `/de/listing`, roadmap `/de/roadmap`, privacy policy `/de/datenschutz`, imprint `/de/impressum`, terms `/de/agb`, setup `/de/setup`, FAQ `/de/faq`. Accessibility, what PULSE never does and the 404 page stay English.

German pages use the same layout as English, plain German button labels, a header language switch that stays on the same page, and `hreflang` tags both ways. The old `/de/privacy` path redirects to `/de/datenschutz` in the Worker. Accessibility (`/accessibility`) and what PULSE never does (`/what-pulse-never-does`) stay English and are linked from the German footer.

## Bot 2.28.0 and the PULSE world on the site

- Bot 2.28.0 adds the play pact: a two-person card. Two people both press join, and the card shows only flags: "You both played on 3 days this week." and, when both turned game sharing on, "You both played {game}." It never shows play time, one person's numbers or a leaderboard. Either side can leave and the card deletes for both. When one side is not tracking, the card says "One side is not tracking, so this card waits." No new command: 44 of 45 command slots, 839 tests. Site 3.7.0 adds `/pacts` and `/de/pacts` in the glass look with fixed example data and no images, a new changelog top entry 2.28.0, a new site v3.7.0 note in both languages, an IndexNow key file (`pulse7a3f9c2e5b1d.txt` at the site root, plain text, only the key), per-page build times in the sitemap, a robots.txt check and all 79 OG images.
- Bot 2.26.0 added pictures and servers on `/game`: game pictures from Roblox in a glass picture frame, each with its own alt text, and public servers sorted fullest first with players, fps and ping. Ping means the delay to the server: lower is better. One server needs no pager, and with no public servers the card says "No public servers right now." No new command: 44 of 45 command slots, 812 tests at that release. Site 3.6.0 added the Pictures and Servers blocks on `/game` and `/de/game` with clearly marked example data (three drawn placeholder frames labelled "Example picture", line "Showing 3 of 7 pictures", example server rows, ping line, two edge cards), a new changelog top entry 2.26.0 and a new site v3.6.0 note in both languages, and updated all 77 OG images at that release.
- Bot 2.23.0 added game search: `/game` finds a game by a close, partial or misspelled name through Roblox's own search. It tries stored history first, then the exact name, then search, gives up to 5 close games to pick from, marks sponsored games with a Sponsored tag and shows search cache hits and misses in `/health`. No new command: 44 of 45 command slots, 780 tests. Site 3.4.0 adds the "If the name is close, not exact" block on `/game` and `/de/game` in the existing card style, a new FAQ entry in English and German (25 answers) and changelog top entry 2.23.0.
- Bot 2.22.0 added the radar that reads Roblox's own charts, and `/charts` is the 44th command with five global shelves (Up and coming, Top revisited, Fun with friends, Top playing now, Top trending). Sponsored rows are marked and never counted as earned trending. It used 44 of 45 command slots and 768 tests at that release. Bot 2.21.0 added the German command list for all 43 commands (38 subcommands, 63 options, 30 choice values) and answers in the interaction language. Bot 2.20.3 fixed the `/game` visit line so it prints `40.3M total visits`, never minutes, added the real game icon and shows votes only from 20 up. Bot 2.20.0 added `/game` as the 43rd command with public game facts and stored owner history.
- Bot 2.6.0 added Jump in links (only `https://www.roblox.com/games/start?placeId=<rootPlaceId>`, no `roblox://`, no game instance, no private servers, no auto-join), `/search player name:<name>` (public Roblox profile fields only, never another person's play activity), the owner's own status card (`/privacy status` and a synthetic `/status` alias), and per-person privacy mode (`/privacy mode on|off`, `/privacy show`, off by default). It used 33 of 35 command slots at that time (the live bot now uses 44 of 45), and the suite runs 839 tests today. Every number is read from the bot repo or `site.config.json`.
- Bot 2.5.0 added streak freezes (every 7th played day earns one, banked up to 2), first-time cards at 10 counted minutes, a Monday week card via `/alerts week on|off`, `/foryou` with sponsored rows marked, and the pattern card in `/stats`.
- Nine world pages in English and German: Game, Hub, Portal, Friends, Quests, Passport, Search, Creator and Charts. `/charts` and `/de/charts` show the five Roblox chart shelves as a phone-first web page from fixed example data: shelf names and order, a plain-words sorted-by line, six rows per shelf with game name, players now, visit count as a count, up vote share from 20 votes up and a visible Sponsored tag, a global-not-personal note, an Example data label right next to the first shelf and links both ways to `/game`. `/game` and `/de/game` show the Crossroads example with the 512 × 512 icon, public game facts, votes from 20 up, labelled example history, the public Roblox data sentence and a Jump in button. `/game` and `/de/game` also show the 3.6.0 Pictures block (three drawn example pictures in a glass frame, alt text "Crossroads, picture N of 7" / "Crossroads, Bild N von 7", line "Showing 3 of 7 pictures", note that pictures come from Roblox, every picture labelled as an example) and Servers block (example rows sorted fullest first, header "Fullest first · as of 14:22 · 3 servers", ping line "lower is better", edge cards for one server with no pager and no public servers). The HUB is a phone-width HTML/CSS card with example data; Jump in opens a Roblox start link and never joins a game; friends never see play time; quests have no leaderboards, no buying, no nagging; `/pause streak` stops the counter with nothing lost; Passport and every profile mock keep the exact honesty line; Search shows public profile info only; Creator shows public numbers only, never revenue.
- Home hero: the Hub button sits next to Add to server in the same bold primary style. New command cards come from the bot repo command facts, never guessed. Nav and footer list the nine world pages in the same order in both languages. The home what-changed strip names three real changes: the play pact with flags only, the site 3.7.0 search setup (`/pacts`, `/de/pacts`, IndexNow key file, per-page sitemap build times, robots.txt check) and 44 commands with 839 tests.
- Site 3.2.1 is a stability pass on 3.2.0, with bot facts left at 2.6.0: both WOFF2 fonts are preloaded on every page and use `font-display: optional`, so text uses the real face when it is ready at first paint and never swaps late. The beat row reserves space for its caption and switch, images carry fixed width and height boxes, motion stays on transform and opacity, the sticky header paints no backdrop blur, and long links, headings and grid cells wrap at 320 px instead of clipping. No new pages, features or design changes.
- The 3.1.0 heartbeat world stays exactly: warm obsidian, bone text, crimson light, glass heart, beat clock, tiers, speed numbers.

## Bot 2.4.0 history on the site

- `/settings` holds one saved language per member (English or Deutsch), numbers follow de-DE (1.234,5), dates use TT.MM.JJJJ and time uses the 24-hour clock. Home and `/commands` carry a short German block in both languages.
- `/alerts streak on|off` adds one nightly warning when a streak is at risk: off by default, at most once a day.
- `/profile settings` saves one share channel and `/profile share` posts the share image there.
- The join welcome mock matches the bot: exactly one message with two buttons, Try it (primary) and Setup (secondary), then nothing else, labelled example data.
- `/listing` and `/de/listing` use the exact pitch sentence, long description opening and five tags from the bot's `listing.json`, plus five listing images with captions and the install link with permissions 19456.

## Honesty line

Every profile card mock and the profile page carry one line of 90 characters or fewer: "PULSE cannot see your Roblox password, inventory, Robux, trades or private messages." English and German pages use the same line.

## Speed rules (691-700)

- Hero text and buttons are visible in the HTML at full state; the hero still (`site/assets/img/hero-bg.webp`, 9 KB, 1200×750) is preloaded with high priority and sits behind the content.
- Only transform and opacity are animated. There are zero `will-change` rules. Scroll effects use CSS scroll-driven timelines (`animation-timeline: view()`) with a passive IntersectionObserver fallback in `pulse.js`; no scroll handler reads layout.
- Secondary setup in `pulse.js` (reveal fallback, live background state, tilt) runs after first paint, and tilt builds in an idle step.
- Reduced motion freezes the live background on frame one and stops all animation. Save-data or a 2G-class connection swaps the live background for the still WebP; the page prints nothing about it.
- Fonts are local WOFF2 with `font-display: swap` and preload, and reserved space keeps CLS at 0.
- `scripts/perf.mjs` runs the built site on a throttled 390 px phone (4× CPU, 1.6 Mbps, 150 ms RTT) and fails when LCP exceeds 2500 ms, INP 200 ms, CLS 0.1 or a JavaScript task 50 ms. `npm run perf` runs it on every page.
- `scripts/check.mjs` fails the build on an animated layout property, more than three `will-change` rules, a hero image over 120 KB, or a hero that starts below opacity 1.

## Trust pages

- `/imprint` and `/de/impressum`: the owner has not given an operator name, town or postal address. No address is invented. The operator block is read from the single `imprint` object in `site.config.json` (name, street, postalCode, city, country, email, responsibility, `toBeAdded`). While `toBeAdded` is true or a field is empty, the page shows the marked block "Operator details to be added before public listing" and the contact email `mamoses788@gmail.com`. Fill the config and rebuild to publish the real details.
- No link to the EU online dispute resolution platform: it was abolished on 20 July 2025.
- `/privacy` and `/de/datenschutz` list exactly seven stored fields (Roblox user id, username, display name, plan/streak/goal numbers recorded, saved tracking cookie, alert settings, language) with where they live, how long, who can see them, and how to delete them. They state plainly what PULSE can never see: no password, no inventory, no Robux balance, no trade history, no private messages. Nothing else is stored.
- `/terms` and `/de/agb`: one screen each, plain words: free, no warranty, fair use, how to stop, how to delete data, and what a play pact stores (two user ids, the two dates and the flags; leave or /delete-my-data removes it).
- `/accessibility`: says "aiming for" WCAG 2.1 AA and EN 301 549 v3.2.1, lists what was tested (keyboard walkthrough, 150% text, contrast of main pages, reduced motion) and what was not. No conformance claim.
- `/what-pulse-never-does`: six short lines with drawn glyphs: never joins your game; never buys, trades or sends messages; never adds friends; never shows one person's live activity to another; never sells data; no ads.
- Each trust page is static, text first and under 20 KB. The footer on every page links the set in the page language, and `npm run check` fails if any footer link returns a 404.

## Privacy and demo rules

- The site never shows a real user's data and never shows a public "now playing" or live status for another person.
- Every demo number is labelled example data in the card, the page, the OG text and the meta description.
- Long card mocks show at most four actions: Refresh, Chart, Overview, Window (German: Aktualisieren, Diagramm, Überblick, Fenster). Every window line names its time window in words; every average shows the 7-day and 28-day averages together.
- One trust note sits under every invite and CTA: "Free · Opt-in · Read-only · Your own numbers only." (German: "Kostenlos · Freiwillig · Nur Lesen · Nur deine eigenen Zahlen.").
- Read only: PULSE never buys, trades, joins games, sends messages or adds friends. No money figures anywhere, no DM unless the person asked.
- Welcome and setup cards use the fewest words that still make sense: one welcome message on join with two buttons (Try it, Setup), nothing else posted on join, and a three step setup that ends with a real card in under 30 seconds.
- All sample numbers are static. Example player: `ExamplePlayer`, 300 min/week, 5 active days, 5 games, Pulse Score 77; 7-day average 43 min/day, 28-day average 41 min/day.

## Run and build

Needs Node 20 or newer. `npm run build` and `npm run check` use Node built-ins only.

```sh
npm install        # only needed for images (sharp), local QA and perf
npm run assets     # fetch missing WebP/font files from the live site
npm run build      # writes dist/: 79 pages, CSS, JS, fonts, WebP images, robots.txt, sitemap.xml, status.json, the IndexNow key file; prints page weight per page
npm run dev        # http://localhost:3000, clean URLs, real 404 status, gzip
npm run check      # static checks; run after npm run build
npm run perf       # throttled phone budget run (Playwright, local dev server); exits 1 when a page is over budget
npm run verify     # build + checks + throttled phone perf gate; fails when any page is over budget
npm run images     # converts PNGs in shots/og to WebP with sharp
npm run indexnow   # after a production deploy: POST changed routes to IndexNow, prints one line (submitted N URLs)
npm run qa         # optional local Playwright audit
```

## Deploy (Freebuff Sites)

- `sites.manifest.json` sets entrypoint `site-worker.js` (module type `esm`), `assetsDirectory: "dist"`, `spa: false`.
- `tools/site-worker.js` serves `env.ASSETS`, maps clean URLs to `.html`, redirects `/de/privacy` to `/de/datenschutz`, serves `/404.html` with a real 404 status, serves every `.txt` file as `text/plain; charset=utf-8` (`robots.txt` and the IndexNow key file), and adds CSP and security headers.
- The host redirects `.html` URLs to clean URLs with 307. All links, canonicals, `og:url`, `hreflang` and the sitemap use clean URLs.

Deploy steps:

1. Run `npm run build && npm run check`.
2. Deploy `sites.manifest.json` to the **preview** environment and check `/`, `/de/`, `/pacts`, `/de/pacts`, `/listing`, `/de/listing`, `/imprint`, `/de/impressum`, `/privacy`, `/de/datenschutz`, `/terms`, `/de/agb`, `/accessibility`, `/what-pulse-never-does`, `/commands/demo`, `/de/commands/demo`, an unknown path for 404, `/status.json`, `/sitemap.xml` (ISO `lastmod` per page, no `changefreq`, no `priority`), `/robots.txt` (plain text, one absolute `Sitemap:` line) and `/pulse7a3f9c2e5b1d.txt` (plain text, only the key).
3. Deploy the same manifest to **production** and confirm `published: true`.
4. After the production deploy succeeds, run `npm run indexnow`. It sends only the routes that changed in this build to `https://api.indexnow.org/indexnow` with host `pulse-li3x7n.freebuff.site`, key `pulse7a3f9c2e5b1d` and key location `https://pulse-li3x7n.freebuff.site/pulse7a3f9c2e5b1d.txt`, and prints one line `submitted N URLs`. A failure prints one line `indexnow failed: ...` and exits 0, so it never fails the deploy. `node scripts/indexnow.mjs --dry-run` shows the changed count without posting. The state lives in `shots/indexnow-state.json` (gitignored; missing state means every route is submitted).
5. Upload only `dist/` output. Never upload `refs/`, `plans/`, `shots/`, `node_modules/` or `.git`.

## Invite link

`inviteUrl` in `site.config.json` holds the real Discord OAuth authorize URL, scope `bot applications.commands`, permissions `19456` (View Channels 1024 + Send Messages 2048 + Embed Links 16384). The literal URL (client id) appears only in `site.config.json`; all pages read it from there.

## Update bot facts

- Bot version, release date, site version and IndexNow key: `site.config.json` (`botVersion`, `botReleaseDate`, `siteVersion`, `indexNowKey`), `SITE_VERSION` in `scripts/data.mjs`, `package.json` and `package-lock.json`.
- Changelog versions, command list, achievements, FAQ and roadmap: `scripts/data.mjs` (English and German fields).
- Bot facts fields in `site.config.json`: `botVersion`, `botReleaseDate`, `botTests`, `botSlotsUsed`, `botSlotsMax`, `botCommands`; `siteVersion` is the site fact. `factsDrift()` in `scripts/data.mjs` fails the build when the command list count, version or command count drift from this one file; `scripts/check.mjs` tests it with synthetic drift cases.
- Status values: generated from `scripts/data.mjs`, `BOT_FACTS` and `site.config.json` into `dist/status.json` during `npm run build` (2.28.0, 44 commands, 44 of 45 slots, 839 tests, share PNGs 112/183 KB, site 3.7.0, ISO build time in `updated`).
- Sitemap: 78 indexable URLs (40 English + 38 German); translated pairs carry `hreflang` alternates for en, de and x-default. Each page carries its real build time as `lastmod` (ISO 8601 UTC, from the file mtime). There is no `changefreq` and no `priority`. `robots.txt` has one absolute `Sitemap: https://pulse-li3x7n.freebuff.site/sitemap.xml` line. The IndexNow key file is `dist/pulse7a3f9c2e5b1d.txt` (only the key, served as `text/plain`). The site never calls old sitemap ping URLs.

The site prints no invented user counts, uptime percentages, latency numbers or review scores.

## Images and fonts

- Local WebP card images: `site/assets/img/card-{pulse,timeline,heatmap,records,radar,profile,ask}.webp` (7 files), the 512 × 512 game icon `site/assets/img/game-crossroads.webp`, plus the 9 KB hero still `site/assets/img/hero-bg.webp`.
- Listing images: `site/assets/listing/01-card-in-channel.webp` to `05-privacy-promise.webp` (5 files, under 100 KB each).
- Example share PNGs: `site/assets/share/share-1200x630.png` (112 KB) and `share-1080x1350.png` (183 KB). Both carry the footer "Your numbers only." and an EXAMPLE DATA chip.
- OG images: `site/assets/og/{slug}.webp` (79 files: 41 English incl. 404 + 38 German, 1200x630, data date 22 Dec 2026). Every OG image labels example data.
- Fonts: local WOFF2 files in `site/assets/fonts/` (Familjen Grotesk, Space Mono). No external font or script requests; no trackers.
- Screenshots: `screenshots/` holds 390 px PNGs for the home, glass, profile, friends and sharing pages, motion on and off. The v3.1 heartbeat audit set lives in `screenshots/v31/`. The v3.2 audit set lives in `screenshots/v32/`: the PULSE world pages at 390 and 320 plus home and commands at 390, with a QA report. The v3.3 game check added `/game` and `/de/game` at 390 and 1280 in `screenshots/v33/`. The v3.3.1 chart check added `/charts` and `/de/charts` at 390 and 1280 plus all nine world pages in `screenshots/v331/`. The v3.4.0 check added `/game` and `/de/game` with the close-name search block at 390 and 1280 plus all nine world pages in `screenshots/v340/`. The v3.5.0 check added the thick liquid glass audit set in `screenshots/v350/`. The v3.6.0 check added the Pictures and Servers audit set in `screenshots/v360/`: all routes at 390, 1280 and 320 px, main pages in English and German at 390 px, world pages, and the scroll frame-time passes with budgets in `audit.json`. The v3.7.0 check adds `/pacts` and `/de/pacts` at 390 and 1280 px, both example card states, anonymous `robots.txt` and key file fetches in `screenshots/v370/`.

## Home page weight

Home HTML + CSS + JS stays under the 200 KB gzip budget. Images are excluded and are local WebP files. `npm run build` prints page weight per page (HTML gzip plus CSS/JS gzip and referenced local media).

## Structure

```text
scripts/build.mjs          Build dist/ (79 pages, CSS concat, assets, robots, sitemap with per-page lastmod, IndexNow key file, status.json, page weight report)
scripts/indexnow.mjs        IndexNow submit after deploy: changed routes only, one line output, exit 0 on failure, --dry-run
scripts/data.mjs           Page registry (EN + DE), DE_TRANSLATED_KEYS, commands, FAQ, changelog, footer
scripts/ui.mjs             Head/meta/OG, hreflang, hero still, honesty line, German block, header with language switch, footer, trust note
scripts/pages/trust.mjs    Demo command page, imprint/impressum, privacy policy/datenschutz, terms/agb, accessibility, never-does
scripts/pages/listing.mjs  /listing and /de/listing in the bot's own words
scripts/pages/de-info.mjs  German twins for changelog, about, status, roadmap and compare
scripts/pages/de-tools.mjs German twins for playground and discover
scripts/pages/pacts.mjs    /pacts and /de/pacts: the play pact in English and German, example cards, flags-only block, stored sentence
scripts/pages/world.mjs    Nine PULSE world pages (Game, Hub, Portal, Friends, Quests, Passport, Search, Creator, Charts) in English and German, plus voteLine(total, upVotes, lang), chartVote(total, upVotes, lang), GAME_PICTURES, GAME_SERVERS, serverLine and examplePictureArt
site/assets/css/14-world.css  PULSE world page styles (phone mock, cards, 48 px taps, 320 px support)
site/assets/css/15-game.css   /game and /charts example page styles plus what-changed strip (48 px taps, 512 icon box, phone-first chart rows, no backdrop blur)
site/assets/css/16-liquid.css Site 3.5.0 shared thick liquid glass recipe, pointer specular, spring lift, ripple, one-path reveals and bars, reduced motion and low power overrides
site/assets/css/17-live.css   Site 3.6.0 Pictures and Servers blocks: glass picture frame, fixed 16:9 picture boxes, server rows, edge-state cards, phone-first grids, no new motion
site/assets/css/18-pacts.css  Site 3.7.0 play pact cards: glass tokens, phone-first grids, wrap anywhere, no motion, blur pause while scrolling
scripts/pages/…            Home, core, info, playground, social, people, different, glass and German builders
scripts/cards3.mjs         Drawn card pieces incl. welcome mock with two buttons, first card, blocked notice, actions
scripts/check.mjs          Static checks incl. footer 404 link test, bot facts, German twins, honesty line, PULSE world checks, speed rules 691-700
scripts/check-world.mjs    Playwright check for all pages at 390, 1280 and 320, incl. /game, /charts and /pacts with both languages, anonymous robots.txt and key file fetches, scroll frame-time budget (run with `npm run check:world`)
scripts/perf.mjs           Throttled phone budget run: LCP, INP, CLS and JavaScript long tasks
tools/site-worker.js       Worker: clean URLs, /de/privacy redirect, plain text for .txt, 404, CSP and security headers
site/assets/css/12-trust.css  Trust page lines and /demo card art (no blur recipe)
screenshots/               390 px reference screenshots (tracked)
```

## Checks

`npm run check` runs after `npm run build`. It checks page registry counts, meta and hreflang, every internal link and anchor, footer links for 404s, per-page size budgets (trust pages under 20 KB), the bot version, command count and test count read from the facts file, the German block, the welcome mock, the exact listing words and captions, the honesty line on every profile card mock, German twins for every needed page, OG and share images, sitemap, status.json, README and version strings, the accessibility wording (tested, not claimed), the six promises, no money figures, no emoji, CSS blur allowlist, reduced motion and speed rules 691-700, plus the PULSE world checks: both languages exist, exact required lines, example data labelled, first screen under 55 words, nav/footer order, 48 px taps, overflow guards at 390 and 320 and the unchanged honesty line. It also checks the `/game` page: exact icon alt "Game icon: Crossroads.", 512 × 512 icon file, 40.3M total visits never minutes, vote line hidden below 20, labelled example history and the public Roblox data sentence. Site 3.4.0 checks cover the "If the name is close, not exact" block on both game pages, the new FAQ entry in both languages, the changelog 2.23.0 line in English and German and the synced bot facts 2.23.0 / 44 commands / 780 tests; those checks stay. Site 3.5.0 adds checks for the shared glass recipe (blur with saturation, bright top edge, inner glow, dark bottom edge, layered shadow, pointer specular), the deeper scene (slow parallax light layers, drifting beam, scroll colour shift), the 60 fps cap, the tier floor that keeps phones moving, one shared easing, opacity-1 reveals, ripple, bars fill once, reduced motion and save-data rules, the scroll frame-time budget in `npm run check:world` and the `screenshots/v350/` audit set. Site 3.6.0 adds checks for the Pictures block (three role="img" frames with alt text "Crossroads, picture 1 of 7" to "picture 3 of 7", "Example picture" labels, "Showing 3 of 7 pictures", Roblox note, no new `<img>`), the Servers block (exact rows in fullest-first order, header "Fullest first · as of 14:22 · 3 servers", ping line lower is better, edge cards for one server with no pager and "No public servers right now.", example tags), both German twins, the fixed 16:9 CSS box, the synced facts 2.26.0 / 44 commands / 812 tests at that release and the `screenshots/v360/` audit set. Site 3.7.0 adds checks for `/pacts` and `/de/pacts` (both card states, the four lines, two drawn buttons, honest leave line, waiting line, why-only-flags sentence, stored-data sentence, terms sentence, links from hub, features and footer), the 18-pacts CSS rules, the IndexNow key file and script (dry-run, one line output, exit 0 on failure, no old ping URLs), per-page sitemap `lastmod` with no `changefreq` or `priority`, the absolute robots.txt `Sitemap:` line, the synced facts 2.28.0 / 44 commands / 839 tests and the `screenshots/v370/` audit set. `npm run check:world` runs the browser check at 390 and 1280 on `/game` and `/de/game` plus the overflow check at 390 and 320 on all world routes against a local dev server.
