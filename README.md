# PULSE website

Public static website for PULSE, the read-only Roblox tracking Discord bot. Site version **4.1.0** is a design pass on top of the 4.0.0 redesign: readable smooth glass, a calmer tutorial, a compare slider, a live glass hero stage, a day strip, a theme switch and a 404 map. It has 77 built pages (40 English incl. 404, 37 German), 76 sitemap URLs, 77 OG images, a five-item top nav plus one Add to Discord button, a three-group footer, one overview grid on the home page, one Next step row and one Next page card at the bottom of every page, and no runtime dependencies.

- Production: <https://pulse-li3x7n.freebuff.site>
- Preview: <https://pulse-li3x7n-preview.freebuff.site>
- Host: Freebuff Sites (site ID in `site-id.txt`)

Current facts on the site: bot **2.28.0** (read from the bot repo), **44 of 45 command slots used** (**44 live commands**), **839 tests**, share PNGs **112 KB** and **183 KB**, **24 achievements**, **26 profile milestones**, site version **v4.1.0**. Bot facts did not change for 4.1.0. `site.config.json` is the single facts file; `scripts/data.mjs` exposes `factsDrift()` and throws at import, and `scripts/check.mjs` fails when site version or command count drift from it.

## What site 4.1.0 changes

- **Glass rules (readable smooth glass):** `site/assets/css/20-design.css` is loaded last. One glass layer per stack; glass only on bars, buttons, pills, sheets, cards and the hero stage, with text blocks and long lists on solid ink (`.tut-shell`, `.what-changed`, `.tut-deeplinks`, `.day-card__ink`, `.tut-demo`, `.cmp-alt`, `.next-page__ink`). Blur is 12 px main / 8 px soft (10 px / 6 px on phones), never more than 12 px anywhere; the sticky header gets a solid edge and the smallest blur (6 px). Every glass label token passes 4.5:1 against the brightest backdrop (checked in the build with real WCAG numbers), dark `rgba(24,15,12,.62)` and light `rgba(255,250,245,.74)` have their own tints, `prefers-reduced-transparency` and `prefers-contrast: more` switch glass to solid, only transform and opacity move (no filter is ever animated), and the phone scroll budget includes the glass routes `/compare`, `/de/compare` and `/status`.
- **Tutorial rules:** Skip is always visible, Escape closes the tour (dialog role, name, no modal lock); focus moves to the step heading on each step and returns to the page heading at the end; buttons are 44 px or more, Back sits left of Next; step 6 has a Start, Stop, Rate, Done demo (keyboard reachable, no sound, one Reset demo, never calls the bot); step 8 ends with the real invite action (Open the bot + Copy invite link); every example card says Example data.
- **Roblox marks:** every footer says "Not affiliated with Roblox or Discord." / "Nicht mit Roblox oder Discord verbunden."; the `/game` picture block is folded into our own drawn sample tiles labelled as example data, with no Roblox-hosted thumbnails, icons or logo files; the build check fails on a Roblox CDN host or Roblox logo asset, and "Now on Roblox" is not used.
- **Microcopy:** button labels are verb plus thing, sentence case, under 24 characters, no ending punctuation; no please, oops or invalid in page text or JS; red only for delete or leave and green only for the one live word (new controls stay neutral or accent); new numbers read as people say them (1 h 40 min).
- **Build list:** live glass hero stage with a sample HUB card tilting to the pointer (device tilt only when permission is already granted, never asked) and one aqua pulse line drawing in once; "How PULSE sees your day" three-card strip filling on scroll once; step 6 demo; compare slider with drag, arrow keys and a text alternative below; one accent per page from aqua / violet / slate / amber with a drawn glyph and a word; pointer edge glow off on touch and reduced motion; section headings settle once; thin progress bar on tutorial, features and changelog plus a back-to-top pill on phones; Status dot beating at the real 10 s poll interval read from `status.json` with the word live beside it and still under reduced motion; dark/light switch that keeps the glass look and remembers the choice (default dark); Next page card on every page; glass 404 with a map of Home, Tutorial, Features and Status.
- **Version:** site 4.1.0 in config, packages, footer, changelog (EN + DE), `status.json` (+ `pollIntervalSeconds: 10`) and README.

## What site 4.0.0 changed

- **Organization:** top nav has five plain items in both languages (Home, Tutorial, Features, Safety, Status / Start, Tutorial, Funktionen, Sicherheit, Status) plus one "Add to Discord" button. The 390 px menu is one clean sheet. The footer has three short groups (Use it, Trust, About / Nutzen, Vertrauen, Über) with one line each, at most five links per group and a Tutorial card. Every page uses the same skeleton (one H1, one short lead, cards in one grid, a Next step row of three links before the footer).
- **Overview grid:** the home page lists every live page as one card (one drawn glyph, one line, one link): 39 English cards and 37 German cards, with Tutorial highlighted. Hero link: "New here? Start the tutorial" / "Neu hier? Starte das Tutorial".
- **Tutorial:** `/tutorial` and `/de/tutorial` in eight steps: what PULSE is, add PULSE with the least-permission invite (19456, never Administrator), open the private HUB with `/hub`, log it myself or connect Roblox with both honesty lines, pick games, read Today / Records / Heatmap / Shelf / Radar example cards, play a pact (flags only, never play time), alerts and the Sunday recap (quiet hours 23:00–08:00 Berlin, at most one DM a day). Each step has one drawn illustration labelled as example data, one short paragraph and one tip. Progress line, Back and Next buttons only (no swipe), keyboard arrows, focus moves to the step heading, deep links like `/tutorial#step-3`, all eight steps readable without JavaScript. Features, setup, hub and pact pages link to the matching steps.
- **Folded pages and redirects:** `/first-minute` → `/tutorial#step-2`, `/de/first-minute` → `/de/tutorial#step-2`, `/different` → `/compare`, `/de/different` → `/de/compare`, plus the existing `/de/privacy` → `/de/datenschutz`. All five answer with a 301 in the Worker and in the local dev server, and none is built, listed in the sitemap or linked.
- **More liquid glass:** thicker frosted layers with real blur and saturation (`19-redesign.css` overrides the tokens: 30 px / 18 px blur, 190 % / 170 % saturation on desktop, 20 px / 14 px on phones), clear top light edge, inner shadow, soft coloured edge refraction ring that turns toward the pointer on a card and drifts with scroll on the hero, softer layered shadows, glass on panels with only one nested level (glass in glass drops blur), a slower live background with drifting colour fields and caustic shimmer, parallax, a gentle hero light sweep, pause when the tab is hidden, a still frame under reduced motion and save-data, transform and opacity only. Header stays blur-free while sticky.
- **Version and facts:** siteVersion 4.0.0 in the footer stamp, `status.json`, package files, the changelog note and the about site log (EN + DE). Home HTML+CSS+JS stays under 200 KB gzip (about 79 KB).

## Pages

### English (40, one is 404)

Core: Home `/`, Tutorial `/tutorial`, Features `/features`, Commands `/commands`, Demo command `/commands/demo`, Pulse Score `/score`, Playground `/playground`, Discover `/discover`, Compare `/compare`, Setup `/setup`, Changelog `/changelog`, FAQ `/faq`, About `/about`, Status `/status`, Roadmap `/roadmap`.

Trust and legal: Privacy `/privacy`, Imprint `/imprint`, Terms `/terms`, Accessibility `/accessibility`, What PULSE never does `/what-pulse-never-does`, My data `/my-data`, What you share `/what-you-share`, Share cards `/share-cards`, Listing `/listing`, Glass and depth demo `/glass`.

Social: Profile `/profile`, Profile card `/profile-card`, Friends and boards `/boards`, History `/history`.

PULSE world: Hub `/hub`, Portal `/portal`, Friends `/friends`, Quests `/quests`, Passport `/passport`, Search `/search`, Creator `/creator`, Game `/game`, Charts `/charts`, Play pact `/pacts`.

Plus the styled 404 page at `/404` (noindex, not in the sitemap). Every page has one Next step row at the bottom and sits in the home overview grid, one tap away.

### German (37)

Home `/de/`, tutorial `/de/tutorial`, features `/de/features`, commands `/de/commands`, demo `/de/commands/demo`, score `/de/score`, playground `/de/playground`, discover `/de/discover`, compare `/de/compare`, setup `/de/setup`, changelog `/de/changelog`, faq `/de/faq`, about `/de/about`, status `/de/status`, roadmap `/de/roadmap`, privacy `/de/datenschutz`, my data `/de/my-data`, what you share `/de/what-you-share`, share cards `/de/share-cards`, imprint `/de/impressum`, terms `/de/agb`, listing `/de/listing`, glass `/de/glass`, profile `/de/profile`, profile card `/de/profile-card`, boards `/de/boards`, history `/de/history`, hub `/de/hub`, portal `/de/portal`, friends `/de/friends`, quests `/de/quests`, passport `/de/passport`, search `/de/search`, creator `/de/creator`, game `/de/game`, charts `/de/charts`, pacts `/de/pacts`.

Accessibility (`/accessibility`), what PULSE never does (`/what-pulse-never-does`) and the 404 page stay English. German pages use the same layout as English, plain German labels and `hreflang` tags both ways. `DE_TRANSLATED_KEYS` has 37 keys: `tutorial` is in, `different` and `first-minute` are out.

## Bot 2.28.0 facts kept

- Bot 2.28.0 adds the play pact: a two-person card. Both people press join, and the card shows only flags: "You both played on 3 days this week." and, when both turned game sharing on, "You both played {game}." It never shows play time, one person's numbers or a leaderboard. Either side can leave and the card deletes for both. One side is not tracking: "One side is not tracking, so this card waits." 44 of 45 command slots, 839 tests.
- `/game` and `/de/game` keep the picture row as our own drawn sample tiles (Example data, no Roblox-hosted picture or icon), the Servers block and the close-name game search block. `/charts` and `/de/charts` keep the five Roblox chart shelves. The nine world pages keep fixed example data labelled on every mock.
- Trust pages, legal text, the honesty line ("PULSE cannot see your Roblox password, inventory, Robux, trades or private messages.") and the read-only promise stay in both languages.

## Design and motion rules

- One shared glass recipe in `site/assets/css/16-liquid.css`; `site/assets/css/19-redesign.css` is the 4.0.0 layer; `site/assets/css/20-design.css` is the 4.1.0 override layer loaded last (readable glass tokens, light theme, accent set, hero stage, day strip, demo, compare slider, 404 map, progress bar, back-to-top, status beat, next page card).
- Motion only on transform and opacity. No animated layout, size, colour or filter property. Blur is capped at 12 px everywhere. While scrolling, blur pauses (existing rule) so phones keep 60 fps.
- Live background: WebGL shader in `site/assets/js/scene.js` adds slower rose/teal drifting colour fields and a soft caustic shimmer on top of the haze, parallax, beam, ECG and glass heart. Pauses when the tab is hidden. `prefers-reduced-motion` and save-data swap to the still WebP (`bg-still.webp`).
- No trackers, no external fonts, no ad networks, no ad elements, no emoji in pages, CSS or JS. Two local WOFF2 fonts, preloaded, `font-display: optional`.

## Deploy and checks

```sh
npm run build          # dist/: 77 pages, CSS concat, assets, robots, sitemap (per-page lastmod), IndexNow key file, status.json, weight report
node scripts/check.mjs # static checks: facts, nav, footer, next step, next page, overview, tutorial, redirects, 4.1 glass rules + contrast numbers, Roblox CDN check, microcopy, hero/day/compare/status/theme, EN/DE parity, legal, OG, sitemap, robots, status, IndexNow
npm run check:world    # Playwright: all 76 routes at 390, 1280 and 320 px; redirects, menu sheet, overview, tutorial stepper + demo + Escape/Skip focus return, no-JS, hero tilt, day strip, compare slider drag/keys, theme switch, status beat, 404 map, reduced motion + reduced transparency, phone reality, scroll frame budget, font-delay CLS; screenshots to screenshots/v410/
node scripts/indexnow.mjs --dry-run
```

- Hosting: Freebuff Sites, Worker `tools/site-worker.js` (serves `dist/`, clean URLs, real 404 status, 301 for moved URLs, privacy headers, plain-text `.txt`). Manifest `sites.manifest.json`.
- After a production deploy: `node scripts/indexnow.mjs` posts only changed URLs from `dist/` against `shots/indexnow-state.json` to `https://api.indexnow.org/indexnow` and prints one line. State file keeps hashes after a successful submit. The key file is `dist/pulse7a3f9c2e5b1d.txt` (only the key, served as `text/plain`). No old sitemap ping URLs.
- `scripts/dev.mjs` is the local preview and mirrors the 301 redirects. Dev-only routes: `/_og/<slug>`, `/_og/save`, `/_shot/*`, `/_card/*`, `/_share/*`.
- OG images: `site/assets/og/{slug}.webp` (77 files: 40 English incl. 404 + 37 German, 1200x630, data date 22 Dec 2026). New for 4.0.0: `tutorial.webp` and `de-tutorial.webp`; the four folded OG images were removed.

## Files

```
scripts/build.mjs          Build dist/ (77 pages, CSS concat, assets, robots, sitemap with per-page lastmod, IndexNow key file, status.json, weight report)
scripts/data.mjs           Pages, DE pages, DE_TRANSLATED_KEYS, REDIRECTS, footer groups, bot facts, commands, changelog, FAQs, factsDrift
scripts/overview.mjs       One plain line per live page for the home overview grid (EN + DE)
scripts/ui.mjs             Head, 5-item header, 3-group footer with tutorial card, Next step row, tutorialLinks, layout skeleton, hero helpers
scripts/pages/home.mjs     Bilingual home page: hero, what changed, overview grid, card stack, heartbeat, promise, FAQ, German block, CTA
scripts/pages/tutorial.mjs /tutorial and /de/tutorial: eight steps, drawn example cards, progress line, Back/Next buttons, deep links
scripts/pages/…            Core, info, playground, social, people, trust, listing, world, pacts, glass and German builders
scripts/og.mjs             OG card template
scripts/indexnow.mjs       IndexNow submit after deploy: changed routes only, one line output, exit 0 on failure, --dry-run
scripts/check.mjs          Static checks for 4.1.0
scripts/check-world.mjs    Playwright checks; screenshots and audit.json go to screenshots/v410/
tools/site-worker.js       Production Worker: clean URLs, 404, 301 moved-URL map, security headers
site/assets/css/19-redesign.css  Site 4.0.0 layer
site/assets/css/20-design.css    Site 4.1.0 design pass layer (readable glass, light theme, accents, hero stage, demo, compare slider, 404 map, progress, status beat, next page)
site/assets/js/pulse.js    Nav, reveal, beat, pointer specular + edge angle, card tabs, commands, tutorial stepper (Skip, Escape, focus return), theme switch, hero tilt, day strip, demo, compare slider, heading settle, progress + back-to-top
site/assets/js/scene.js    Live WebGL scene with drifting colour fields and caustic shimmer
```

## Screenshots

`screenshots/v410/` holds the 4.1.0 review set: all routes at 390, 1280 and 320 px in the `check-world` audit, changed pages at 390 and 320 px in English and German, 1280 px hero and compare slider shots, light theme, reduced motion, reduced transparency, tutorial steps and demo, the mobile menu sheet, the no-JavaScript tutorial fallback, and `audit.json` with the scroll frame-time passes, glass areas and budgets.
