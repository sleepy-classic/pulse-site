# PULSE website

Public static website for PULSE, the read-only Roblox tracking Discord bot. It has 61 pages (32 English, 29 German), one blue glass design system and no runtime dependencies.

- Production: <https://pulse-li3x7n.freebuff.site>
- Preview: <https://pulse-li3x7n-preview.freebuff.site>
- Host: Freebuff Sites (site ID in `site-id.txt`)

Current facts on the site: bot **2.4.0**, **30 of 30 slash commands**, **478 tests**, share PNGs **112 KB** and **183 KB**, **24 achievements**, **26 profile milestones**, site version **v3.1** (`3.1.0`, living heartbeat world).

## Pages

### English (32, one is 404)

| Page | Clean URL | What it does |
| --- | --- | --- |
| Home | `/` | 8-word headline visible at full state, preloaded 9 KB hero still, live 5-card Pulse Glass 2 stack, German block, real invite button, examples, features, setup, FAQ and CTA |
| Features | `/features` | Card gallery, timeline, heatmap, score, radar, AI, 2.1.0 and 2.4.0 blocks, the profile section and the ASCII panel (30 commands) |
| Commands | `/commands` | Search all 30 live commands, filter by group, copy examples; 30 of 30 slots used; `/help` terms line; German block |
| Demo command | `/commands/demo` | The 30th command `/demo`: drawn example card with `Example data` label, three steps, what it never does |
| Score | `/score` | Live calculator that uses the real Pulse Score formula from the bot |
| Profile | `/profile` | Profile card page, 720 px share image, Edit modal, the honesty line and the money-figure line |
| Profile card | `/profile-card` | Real example card: Roblox headshot, full-body avatar, badge strip, tagline, five depth levels, thumb-zone action, honesty line |
| Friends | `/friends` | Five subsections, compare card, challenges and four plain privacy lines |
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
| Compare | `/compare` | PULSE 2.4.0 today vs a password-based bot |
| Listing | `/listing` | The bot's own listing words from `listing.json`: pitch, description opening, five tags, five listing images with captions, invite link with permissions 19456 |
| Privacy | `/privacy` | Real policy: seven stored fields with where/how long/who sees, never-sees list, cookie vault, delete steps, site privacy |
| Imprint | `/imprint` | Operator block ("Operator details to be added before public listing") filled from one `imprint` value in `site.config.json`, contact email, no dispute-platform link |
| Terms | `/terms` | One screen: free, no warranty, fair use, how to stop, how to delete data |
| Accessibility | `/accessibility` | Aiming for WCAG 2.1 AA / EN 301 549 v3.2.1: what was tested and what was not, no conformance claim |
| What PULSE never does | `/what-pulse-never-does` | Six short lines with drawn glyphs, no emoji |
| Setup | `/setup` | Welcome with two buttons, three steps ending in a real card under 30 seconds, real invite 19456, cookie explainer |
| Changelog | `/changelog` | Real bot versions, newest first (2.4.0 current, 2.3.0, 2.2.0, 2.1.0, 2.0.0, ...), plus the site v3.1 note |
| FAQ | `/faq` | 24 short answers, with FAQPage structured data |
| About | `/about` | Who builds PULSE and how this site is made |
| Status | `/status` | Reads `/status.json`; falls back to static text: 2.4.0, 30 of 30 commands, 478 tests, 112/183 KB, v3.1, 61 pages |
| Roadmap | `/roadmap` | Live in 2.4.0, all 30 slots used, seven ideas beyond 2.4.0 (ideas only) |
| 404 | `/404` | Styled not-found page; unknown paths return this page with HTTP 404 |

### German (29)

Home `/de/`, features `/de/features`, commands `/de/commands`, demo `/de/commands/demo`, score `/de/score`, profile `/de/profile`, profile card `/de/profile-card`, friends `/de/friends`, boards `/de/boards`, what you share `/de/what-you-share`, share cards `/de/share-cards`, history `/de/history`, my data `/de/my-data`, how PULSE is different `/de/different`, your first minute `/de/first-minute`, glass `/de/glass`, playground `/de/playground`, discover `/de/discover`, compare `/de/compare`, changelog `/de/changelog`, about `/de/about`, status `/de/status`, listing `/de/listing`, roadmap `/de/roadmap`, privacy policy `/de/datenschutz`, imprint `/de/impressum`, terms `/de/agb`, setup `/de/setup`, FAQ `/de/faq`. Accessibility, what PULSE never does and the 404 page stay English.

German pages use the same layout as English, plain German button labels, a header language switch that stays on the same page, and `hreflang` tags both ways. The old `/de/privacy` path redirects to `/de/datenschutz` in the Worker. Accessibility (`/accessibility`) and what PULSE never does (`/what-pulse-never-does`) stay English and are linked from the German footer.

## Bot 2.4.0 on the site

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
- `/terms` and `/de/agb`: one screen each, plain words: free, no warranty, fair use, how to stop, how to delete data.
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
npm run build      # writes dist/: 61 pages, CSS, JS, fonts, WebP images, robots.txt, sitemap.xml, status.json; prints page weight per page
npm run dev        # http://localhost:3000, clean URLs, real 404 status, gzip
npm run check      # static checks; run after npm run build
npm run perf       # throttled phone budget run (Playwright, local dev server); exits 1 when a page is over budget
npm run verify     # build + checks + throttled phone perf gate; fails when any page is over budget
npm run images     # converts PNGs in shots/og to WebP with sharp
npm run qa         # optional local Playwright audit
```

## Deploy (Freebuff Sites)

- `sites.manifest.json` sets entrypoint `site-worker.js` (module type `esm`), `assetsDirectory: "dist"`, `spa: false`.
- `tools/site-worker.js` serves `env.ASSETS`, maps clean URLs to `.html`, redirects `/de/privacy` to `/de/datenschutz`, serves `/404.html` with a real 404 status, and adds CSP and security headers.
- The host redirects `.html` URLs to clean URLs with 307. All links, canonicals, `og:url`, `hreflang` and the sitemap use clean URLs.

Deploy steps:

1. Run `npm run build && npm run check`.
2. Deploy `sites.manifest.json` to the **preview** environment and check `/`, `/de/`, `/listing`, `/de/listing`, `/imprint`, `/de/impressum`, `/privacy`, `/de/datenschutz`, `/terms`, `/de/agb`, `/accessibility`, `/what-pulse-never-does`, `/commands/demo`, `/de/commands/demo`, an unknown path for 404, `/status.json` and `/sitemap.xml`.
3. Deploy the same manifest to **production** and confirm `published: true`.
4. Upload only `dist/` output. Never upload `refs/`, `plans/`, `shots/`, `node_modules/` or `.git`.

## Invite link

`inviteUrl` in `site.config.json` holds the real Discord OAuth authorize URL, scope `bot applications.commands`, permissions `19456` (View Channels 1024 + Send Messages 2048 + Embed Links 16384). The literal URL (client id) appears only in `site.config.json`; all pages read it from there.

## Update bot facts

- Bot version, release date and site version: `site.config.json` (`botVersion`, `botReleaseDate`, `siteVersion`), `SITE_VERSION` in `scripts/data.mjs`, `package.json` and `package-lock.json`.
- Changelog versions, command list, achievements, FAQ and roadmap: `scripts/data.mjs` (English and German fields).
- Status values: generated from `scripts/data.mjs` and `site.config.json` into `dist/status.json` during `npm run build` (2.4.0, 30 commands, 478 tests, share PNGs 112/183 KB).
- Sitemap: 60 indexable URLs (31 English + 29 German); translated pairs carry `hreflang` alternates for en, de and x-default.

The site prints no invented user counts, uptime percentages, latency numbers or review scores.

## Images and fonts

- Local WebP card images: `site/assets/img/card-{pulse,timeline,heatmap,records,radar,profile,ask}.webp` (7 files), plus the 9 KB hero still `site/assets/img/hero-bg.webp`.
- Listing images: `site/assets/listing/01-card-in-channel.webp` to `05-privacy-promise.webp` (5 files, under 100 KB each).
- Example share PNGs: `site/assets/share/share-1200x630.png` (112 KB) and `share-1080x1350.png` (183 KB). Both carry the footer "Your numbers only." and an EXAMPLE DATA chip.
- OG images: `site/assets/og/{slug}.webp` (61 files: 32 English + 29 German, 1200x630). Every OG image labels example data.
- Fonts: local WOFF2 files in `site/assets/fonts/` (Familjen Grotesk, Space Mono). No external font or script requests; no trackers.
- Screenshots: `screenshots/` holds 390 px PNGs for the home, glass, profile, friends and sharing pages, motion on and off. The v3.1 heartbeat audit set lives in `screenshots/v31/`: all 61 pages at 390 and 320, key desktop views, beat-off / reduced-motion / save-data / empty states, live shader proofs and `audit.json`.

## Home page weight

Home HTML + CSS + JS stays under the 200 KB gzip budget. Images are excluded and are local WebP files. `npm run build` prints page weight per page (HTML gzip plus CSS/JS gzip and referenced local media).

## Structure

```text
scripts/build.mjs          Build dist/ (61 pages, CSS concat, assets, robots, sitemap, status.json, page weight report)
scripts/data.mjs           Page registry (EN + DE), DE_TRANSLATED_KEYS, commands, FAQ, changelog, footer
scripts/ui.mjs             Head/meta/OG, hreflang, hero still, honesty line, German block, header with language switch, footer, trust note
scripts/pages/trust.mjs    Demo command page, imprint/impressum, privacy policy/datenschutz, terms/agb, accessibility, never-does
scripts/pages/listing.mjs  /listing and /de/listing in the bot's own words
scripts/pages/de-info.mjs  German twins for changelog, about, status, roadmap and compare
scripts/pages/de-tools.mjs German twins for playground and discover
scripts/pages/…            Home, core, info, playground, social, people, different, glass and German builders
scripts/cards3.mjs         Drawn card pieces incl. welcome mock with two buttons, first card, blocked notice, actions
scripts/check.mjs          Static checks incl. footer 404 link test, 2.4.0 facts, German twins, honesty line, speed rules 691-700
scripts/perf.mjs           Throttled phone budget run: LCP, INP, CLS and JavaScript long tasks
tools/site-worker.js       Worker: clean URLs, /de/privacy redirect, 404, CSP and security headers
site/assets/css/12-trust.css  Trust page lines and /demo card art (no blur recipe)
screenshots/               390 px reference screenshots (tracked)
```

## Checks

`npm run check` runs after `npm run build`. It checks page registry counts, meta and hreflang, every internal link and anchor, footer links for 404s, per-page size budgets (trust pages under 20 KB), the 2.4.0 commands and facts, the German block, the welcome mock, the exact listing words and captions, the honesty line on every profile card mock, German twins for every needed page, OG and share images, sitemap, status.json, README and version strings, the accessibility wording (tested, not claimed), the six promises, no money figures, no emoji, CSS blur allowlist, reduced motion and speed rules 691-700.
