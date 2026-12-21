# PULSE website

Public static website for PULSE, the read-only Roblox tracking Discord bot. It has 44 pages (26 English, 18 German), one blue glass design system and no runtime dependencies.

- Production: <https://pulse-li3x7n.freebuff.site>
- Preview: <https://pulse-li3x7n-preview.freebuff.site>
- Host: Freebuff Sites (site ID in `site-id.txt`)

Current facts on the site: bot **2.2.0**, **29 live slash commands** (one command slot stays open), **24 achievements**, **26 profile milestones** (8 long-term), site version **v2.3**.

## Pages

### English (22)

| Page | Clean URL | What it does |
| --- | --- | --- |
| Home | `/` | 8-word headline, live 5-card Pulse Glass 2 stack, real invite button with the "What PULSE asks for" block, examples, features, a new-here card linking both new pages, setup, FAQ and CTA |
| How PULSE is different | `/different` | Plain-words comparison with game-stat, verification, game-revenue and server-stat bots; no verification, no role binds, no server locks, no money figures |
| Your first minute | `/first-minute` | One welcome message, one button, one real card, what happens if a channel blocks posting, one link to the setup guide |
| Glass and depth demo | `/glass` | Site v2.3 look demo: three glass tiers side by side, five depth levels, three springs with a Replay button, one card with motion on and off |
| Features | `/features` | Card gallery, styles, timeline, heatmap, score, radar, AI, New in 2.1.0 section (reply guard, five states, three numbers, usage log) with two drawn cards, the profile section and the ASCII panel |
| Commands | `/commands` | Search all 29 live commands, filter by group, copy examples; one slot stays open; `/help` terms line |
| Score | `/score` | Live calculator that uses the real Pulse Score formula from the bot |
| Profile | `/profile` | Hero card anatomy, the 720 px share image, the one Edit modal and the money-figure line |
| Friends | `/friends` | Five subsections, compare card with two 28-day heatmaps, challenges and the four plain privacy lines |
| History | `/history` | Nine subsections with one line and a real drawn example each, including the calendar text chart |
| My data | `/my-data` | What PULSE stores, the seven privacy switches, remove cookie, export JSON and delete all, plus the site's own data rules |
| Playground | `/playground` | Timeline demo, 8-week heatmap, profile builder, wrapped sample, quiz, 12-card wall, five written card states and glossary |
| Discover | `/discover` | Radar method with sample picks and six example `/ask` answers |
| Compare | `/compare` | PULSE 2.1.0 today vs a password-based bot, plus a link to `/different` |
| Privacy | `/privacy` | Read-only promise, stored data, the cookie vault, usage log and owner note, quiet hours, 16+ rule and the site privacy rules |
| Setup | `/setup` | Three steps, real invite with permissions 19456 and trust note, sign-in explainer and first-session checklist |
| Changelog | `/changelog` | Real bot versions, newest first (2.1.0 in plain words, 2.0.0, 1.0.0, 0.13.0, ...), plus the site v2.4 note |
| FAQ | `/faq` | 24 short answers, with FAQPage structured data |
| About | `/about` | Who builds PULSE and how this site is made |
| Status | `/status` | Reads `/status.json` at runtime; falls back to the static text if the fetch fails |
| Roadmap | `/roadmap` | Live today (2.1.0), one open command slot, and 8 bot ideas beyond 2.1.0 (ideas only) |
| 404 | `/404` | Styled not-found page; any unknown path returns this page with HTTP 404 |

### German (14)

Home `/de/`, features `/de/features`, commands `/de/commands`, score `/de/score`, profile `/de/profile`, friends `/de/friends`, history `/de/history`, my data `/de/my-data`, how PULSE is different `/de/different`, your first minute `/de/first-minute`, glass and depth demo `/de/glass`, privacy `/de/privacy`, setup `/de/setup`, FAQ `/de/faq`.

German pages use the same layout as English, the same content in the same order, plain German button labels, a header language switch that stays on the same page, and `hreflang` tags both ways. All other pages stay English; their language switch points to `/de/`. The translated page keys live in `DE_TRANSLATED_KEYS` (`scripts/data.mjs`); the header switch and `hreflang` tags follow that list.

## Privacy and demo rules

- The site never shows a real user's data and never shows a public "now playing" or live status for another person.
- Every demo number is labelled example data in the same card, in the page, in the OG image text and in the meta description.
- Friends privacy lines: connections need approval from both sides; a friend sees only what you allow; blocking hides both ways and tells nobody; a profile is friends-only by default. The same four lines appear in German.
- The profile demo says "Friends only, example data" and "No live status on the site". The profile page states that PULSE never shows a money figure or an estimated revenue.
- The five written card states on `/playground` are loading, empty first use, no match, failed and done. Empty states never say "No data".
- Long card mocks show at most four actions: Refresh, Chart, Overview, Window (German: Aktualisieren, Diagramm, Überblick, Fenster). Every trend or chart mock names its window in words ("last 7 days"), and where an average appears the 7-day and 28-day average sit together.
- One trust note sits under every invite and CTA: "Free · Opt-in · Read-only · Your own numbers only." (German: "Kostenlos · Freiwillig · Nur Lesen · Nur deine eigenen Zahlen.").
- Read only: nothing on the site suggests that PULSE buys, trades, joins games, sends Roblox messages, adds friends or acts for a user. `/help` terms say: PULSE never buys, trades, joins games, sends messages or adds friends.
- All sample numbers are static. Example player: `ExamplePlayer`, 300 min/week, 5 active days, 5 games, Pulse Score 77; 7-day average 43 min/day, 28-day average 41 min/day.

## Run and build

Needs Node 20 or newer. `npm run build` and `npm run check` use Node built-ins only.

```sh
npm install        # only needed for images (sharp) and local QA
npm run assets     # fetch missing WebP/font files from the live site (use after a clone without binaries)
npm run build      # writes dist/: 44 pages, CSS, JS, fonts, WebP images, robots.txt, sitemap.xml, status.json
npm run dev        # http://localhost:3000, clean URLs, real 404 status
npm run check      # static checks; run after npm run build
npm run images     # converts PNGs in shots/cards, shots/share and shots/og to WebP with sharp
npm run qa         # optional local Playwright audit; needs browser system libraries
```

`npm run dev` and `npm run preview` are the same server. It binds `0.0.0.0` by default (`PORT` and `HOST` can be set). The dev server also has dev-only render routes: `GET /_og/<slug>` renders a 1200x630 share card, `POST /_og/save` writes `shots/og/<slug>.png`, `GET /_share/<en|de>` renders the 720 px profile share image and `POST /_share/save` writes `shots/share/profile-share-720*.png`. The Worker never serves those routes.

## Deploy (Freebuff Sites)

The site runs as one Worker plus static assets:

- `sites.manifest.json` sets entrypoint `site-worker.js` (module type `esm`), `assetsDirectory: "dist"`, `spa: false`.
- `tools/site-worker.js` serves `env.ASSETS`. It maps `/features` to `/features.html`, `/de/features` to `/de/features.html`, `/de/` to `/de/index.html`, serves `/404.html` with a real 404 status for unknown paths, and adds `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy` headers.
- The host redirects `.html` URLs to clean URLs with 307. All links, canonicals, `og:url`, `hreflang` and the sitemap use clean URLs.

Deploy steps:

1. Run `npm run build && npm run check`.
2. Deploy `sites.manifest.json` to the **preview** environment. Check the preview URL (`/`, `/de/`, `/different`, `/first-minute`, `/glass`, `/de/different`, `/de/first-minute`, `/de/glass`, an unknown path for 404, `/robots.txt`, `/sitemap.xml`, `/status.json`).
3. Deploy the same manifest to **production**. Confirm `published: true` in the site's production environment.
4. Upload only `dist/` output. Never upload `refs/`, `plans/`, `shots/`, `node_modules/` or `.git`.

## Invite link

`inviteUrl` in `site.config.json` holds the real Discord OAuth authorize URL for the PULSE application, scope `bot applications.commands`, permissions `19456` (View Channels 1024 + Send Messages 2048 + Embed Links 16384). The literal URL and client id appear nowhere else in the source. `npm run build` places it into every page's header button, hero CTA, setup panel and footer CTA, each with a one-line trust note underneath.

- The placeholder dialog and every placeholder note are removed. The invite buttons are normal links with `target="_blank"` and `rel="noopener"`.
- Home, setup and the German home and setup pages show a small "What PULSE asks for" block next to the Add button: see channels, post messages, send embeds, plus the line "No Administrator, no Manage Server, no Kick."
- To rotate the invite, change `inviteUrl` (and `invitePermissions`) in `site.config.json`, run `npm run build && npm run check`, then redeploy.

## Update bot facts

- Bot version and release date: `site.config.json` (`botVersion`, `botReleaseDate`), plus `SITE_VERSION` in `scripts/data.mjs` for the site's own version.
- Changelog versions, command list, achievements, FAQ and roadmap: `scripts/data.mjs` (English and German fields).
- Status values: generated from `scripts/data.mjs` and `site.config.json` into `dist/status.json` during `npm run build`.
- Sitemap: 35 indexable URLs (21 English + 14 German), each with `hreflang` alternates for en, de and x-default.

The site prints no invented user counts, uptime percentages, latency numbers or review scores.

## Images and fonts

- Local WebP card images: `site/assets/img/card-{pulse,timeline,heatmap,records,radar,profile,ask}.webp` (7 files).
- Local 720 px profile share images: `site/assets/img/profile-share-720.webp` and `profile-share-720-de.webp`, both rendered at 720x960 and under 600 KB.
- Local OG images: `site/assets/og/{slug}.webp` (44 files: 26 English + 18 German `de-*`, 1200x630). Every OG image carries "Example data" or "Beispieldaten" text and "PULSE GLASS 2 · LIVE 2.1.0".
- `scripts/og.mjs` holds the OG card template and the 720 px profile share template. They are rendered in a browser to `shots/og/<slug>.png` and `shots/share/*.png`, and `scripts/images.mjs` converts raw PNGs in `shots/cards/*.png`, `shots/share/*.png` and `shots/og/*.png` to WebP in `site/assets/`. `dist/` is built from `site/`.
- `npm run assets` downloads any missing card, share, OG or font file from the production URL into `site/assets/`. Use it after a clone that does not include the binary files, then run `npm run build`. The manual workflow `.github/workflows/assets-sync.yml` runs the same script and commits the fetched binary files to `main`.
- Fonts are local WOFF2 files in `site/assets/fonts/`: Familjen Grotesk and Space Mono (both SIL Open Font License). There are no external font or script requests.
- The site's own HTML, CSS and JS contain no trackers. A Content-Security-Policy meta tag and Worker header block external scripts, including host-injected analytics.

## Home page weight

Home HTML + CSS + JS stays under the 200 KB gzip budget. Images are excluded from that budget and are local WebP files.

## Structure

```text
scripts/build.mjs          Build dist/ (44 pages, CSS concat, assets, robots, sitemap, status.json)
scripts/fetch-assets.mjs   Fetch missing WebP/font assets from the live site (npm run assets)
scripts/data.mjs           Page registry (EN + DE), DE_TRANSLATED_KEYS, commands, FAQ, changelog, roadmap, status content
scripts/ui.mjs             Head/meta/OG, hreflang, header with language switch, footer, invite CTA, ask block, trust note, helpers
scripts/cards.mjs          Pulse Glass 2 cards (live cards, radar, card wall, five written states, timeline and heatmap demos)
scripts/cards2.mjs         2.0.0 drawn cards: profile hero and edit modal, collection, mydata and switches, friends compare and heatmaps, challenge, history and calendar
scripts/cards3.mjs         2.1.0 drawn pieces: four card actions, trend card with both averages, weekly owner note, welcome mock, first card, blocked notice
scripts/og.mjs             OG share card template (1200x630) and 720 px profile share template
scripts/pages/home.mjs     Home
scripts/pages/core.mjs     Features, commands, score
scripts/pages/social.mjs   Profile, friends, history, my data (EN copy, both languages via argument)
scripts/pages/different.mjs  How PULSE is different and Your first minute (both languages via argument)
scripts/pages/de-social.mjs  German wrappers for profile, friends, history, my data and the two 2.1.0 pages
scripts/pages/glass.mjs     Glass and depth demo (both languages via argument)
scripts/pages/playground.mjs  Playground and discover
scripts/pages/info.mjs     Compare, privacy, setup, changelog, FAQ, about, status, roadmap, 404
scripts/pages/de.mjs       Seven older German pages (/de/, features, commands, score, privacy, setup, faq)
scripts/dev.mjs            Local static server with clean URLs, real 404 and dev-only /_og, /_share, /_card and /_shot save routes
scripts/check.mjs          Static checks (44 pages, links, anchors, meta, hreflang, OG files, invite rules, trust notes, card actions, windows, averages, emoji scan, text charts, resources, budget, glass tokens, depth levels, springs, live background, tilt, parallax, screenshots)
scripts/images.mjs         PNG to WebP conversion (sharp)
scripts/qa.mjs             Local Playwright audit (optional)
site/assets/css/           CSS source partials (concatenated to pulse.css)
site/assets/js/            pulse.js (site UI) and demos.js (interactive demos, EN + DE)
site/assets/img|og|fonts/  Local images and fonts
tools/site-worker.js       Freebuff Sites Worker
sites.manifest.json        Freebuff Sites deploy manifest
site.config.json           Site URL, GitHub links, real invite URL and permissions 19456, bot and site versions
```

## Languages

English (22 pages) and German (14 pages). `DE_TRANSLATED_KEYS` in `scripts/data.mjs` lists the keys that have a German page. `DE_PAGES` holds their slugs, paths, meta and OG text. German chrome (navigation, buttons, footer) lives in `DE_CHROME` in `scripts/ui.mjs`; German page copy lives in `scripts/pages/de.mjs`, `scripts/pages/de-social.mjs`, `scripts/pages/different.mjs` and `scripts/pages/glass.mjs`; German command lines, FAQ, achievements, roadmap and record labels live next to their English data. The language switch and `hreflang` tags follow `DE_TRANSLATED_KEYS`, so untranslated English pages send their switch to `/de/`.

## Look and motion (site v2.4)

All tokens live in `site/assets/css/10-glass3.css`. One recipe, one light, one spring set.

- **Liquid glass:** 5.5% white tint, backdrop blur 18 px with saturate 180% and brightness 1.1, a top-down white gradient that fades at 55%, an inset bevel, a 1 px specular rim brightest at the top left, a lift shadow and a pointer glow at 12% on desktop only. Three fallback tiers, in order: solid panel, blurred glass, SVG refraction (one feDisplacementMap, scale 30, `color-interpolation-filters="sRGB"`).
- **Real blur stays on:** the header bar (`.site-header.lg-blur`), the bottom phone dock (`.phone-dock`, one bar for five glyph links, 58 px, under 760 px only), the primary button (`.btn--primary`) and small badge pills (`.tag`, `.example-tag`), plus the two demo glass cards on `/glass`. Primary buttons inside the header or a popover drop the blur. Everywhere else over motion uses a 78% opaque tint (`rgba(9,22,45,.78)`) with a 1 px border and an inset top highlight. Never glass on glass.
- **Depth:** one light from the top left; every shadow uses the dark page hue `2,10,28`, never black. Five levels only, each a fixed pair of a 1–2 px contact shadow and an ambient shadow about four times wider: `--depth-rest`, `--depth-hover`, `--depth-popover`, `--depth-modal`, `--depth-toast`, with lighter surfaces `--raise-rest` to `--raise-toast`.
- **Live background:** CSS only, three moving layers on one 36 s loop (gradient glow and two blurred shapes) plus 2% grain. It sits in the hero or page hero, pauses when off screen (IntersectionObserver) and when the tab is hidden, and holds a still frame under `prefers-reduced-motion` or `saveData`. Phones drop the mesh and glow parallax layers first.
- **Springs and durations:** press 500/30, layout 380/30, card 380/30, sheet 380/36, gentle 200/26 as CSS variables with `linear()` curves. Small things 100–250 ms, cards 220–330 ms, sheets and routes 280–500 ms, 25% shorter on phones. Hover in and out share one transition. Numbers tick once in 300–500 ms when they change; nothing counts up on load.
- **3D tilt:** pointer only, perspective 900 px, rotateX 4°, rotateY 6°, translateZ 12 px, 250 ms, with an opposite-moving glare and inner parts at 8–24 px depth. It returns flat on leave or finger lift; touch tilt is capped at 45%.
- **Parallax:** home pages only, two scenes (hero with four layers, score chart with three layers), speeds 1.1–1.5, near layer moving most, CSS scroll-driven `animation-timeline: view()` inside `@supports`, with a static fallback when unsupported. Both scenes sit at translate 0 when their section is centred. No scroll handler writes styles.
- **Glass demo:** `/glass` and `/de/glass` show the three tiers, the five depth levels, three springs with Replay and the same card with motion on and off.
- **Screenshots in the repo:** `screenshots/glass-390-motion-on.png`, `screenshots/glass-390-motion-off.png`, `screenshots/home-390-motion-on.png`, `screenshots/home-390-motion-off.png` (390 px wide; motion off is captured with `prefers-reduced-motion: reduce`).

## Known limits and next steps

- **Bot feature ideas**: the 8 ideas beyond 2.1.0 on the Roadmap page are ideas only. None is live or scheduled.
- **Discord invite screen**: the site links to Discord with permissions 19456; this repo cannot log into Discord to see the consent screen. Check the link in a Discord client after a release.
- **Local Playwright**: `npm run qa` may fail on minimal Linux machines without browser libraries. Live checks are done in a cloud browser at 390 px on every page; run `npm run qa` on a machine with the needed libraries if you want the local script.
- **Wrangler**: not installed in this project. Worker routing was verified on the live Freebuff preview and production URLs.


## Site v2.4 (bot 2.2.0)

- Four new pages in English and German: `/profile-card`, `/boards`, `/what-you-share`, `/share-cards` (German under `/de/`). 44 pages total: 26 English + 18 German.
- Bot truth matched: `/profile` is one card (headshot 420 × 420, full-body avatar, banner from level, streak and best hour, badge strip of six glyphs plus "+N more", seven numbers, 60 character tagline). Share makes two PNGs (1200 × 630, 1080 × 1350, under 900 KB, footer "Your numbers only."). Three sharing switches in `/settings`: show headshot (on), show streak to the server (off), show tagline (off).
- Real example PNGs in `site/assets/share/`, labelled example, real pixel sizes written on the pages.
- 390 px screenshots of the four new pages (motion on and off) in `screenshots/`: `profile-card-390-motion-on.png`, `profile-card-390-motion-off.png`, `boards-390-motion-on.png`, `boards-390-motion-off.png`, `what-you-share-390-motion-on.png`, `what-you-share-390-motion-off.png`, `share-cards-390-motion-on.png`, `share-cards-390-motion-off.png`.
- New CSS partial `site/assets/css/11-people.css`: tinted card recipe only, no new backdrop blur.
