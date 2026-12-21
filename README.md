# PULSE website

Public static website for PULSE, the read-only Roblox tracking Discord bot. It has 22 pages (15 English, 7 German), one blue glass design system and no runtime dependencies.

- Production: <https://pulse-li3x7n.freebuff.site>
- Preview: <https://pulse-li3x7n-preview.freebuff.site>
- Host: Freebuff Sites (site ID in `site-id.txt`)

Current facts on the site: bot **0.11.0**, **23 live slash commands** (`/radar` is the only command left in build for 1.0), **24 achievements**, site version **v2.0**.

## Pages

### English (15)

| Page | Clean URL | What it does |
| --- | --- | --- |
| Home | `/` | 8-word headline, live 5-card Pulse Glass 2 stack, real invite button with the "What PULSE asks for" block, examples, features, setup, friends and wrapped samples, FAQ and CTA |
| Features | `/features` | Card gallery, styles, timeline, heatmap, score, radar, AI, new records/achievements/goals/streaks blocks with four live cards, and the ASCII panel |
| Commands | `/commands` | Search all 23 live commands, filter by group, copy examples; only `/radar` sits apart as in build |
| Score | `/score` | Live calculator that uses the real Pulse Score formula from the bot |
| Playground | `/playground` | Timeline demo, 8-week heatmap, profile builder (friends only, example data), wrapped sample, quiz, 7-card wall with the four new cards, five card states, and glossary |
| Discover | `/discover` | Radar method with sample picks and six example `/ask` answers |
| Compare | `/compare` | PULSE today vs PULSE 2.0 in build vs a password-based bot, plus a "This website" row |
| Privacy | `/privacy` | Read-only promise, stored data, quiet hours, 16+ rule, cookie answer and the site privacy rules |
| Setup | `/setup` | Three steps, real invite with permissions 19456, sign-in explainer and first-session checklist |
| Changelog | `/changelog` | Real bot versions, newest first, plus the site v2.0 note |
| FAQ | `/faq` | 18 short answers, with FAQPage structured data |
| About | `/about` | Who builds PULSE and how this site is made |
| Status | `/status` | Reads `/status.json` at runtime; falls back to the static text if the fetch fails |
| Roadmap | `/roadmap` | Live today (0.11.0), in build for 1.0, and 15 bot ideas beyond 2.0 (ideas only) |
| 404 | `/404` | Styled not-found page; any unknown path returns this page with HTTP 404 |

### German (7)

Home `/de/`, features `/de/features`, commands `/de/commands`, score `/de/score`, privacy `/de/privacy`, setup `/de/setup`, FAQ `/de/faq`.

German pages use the same layout as English, plain German button labels, a header language switch that stays on the same page, and `hreflang` tags both ways. All other pages stay English; their language switch points to `/de/`. The translated page keys live in `DE_TRANSLATED_KEYS` (`scripts/data.mjs`); the header switch and `hreflang` tags follow that list.

## Privacy and demo rules

- The site never shows a real user's data and never shows a public "now playing" for another person.
- Every demo number is labelled example data in the page, in the OG image text and in the meta description.
- The profile demo says "Friends only, example data" and "No live status on the site".
- The five card states on `/playground` have their own copy: first day, all done, nothing found, error, loading.
- All sample numbers are static. Example player: `ExamplePlayer`, 300 min/week, 5 active days, 5 games, Pulse Score 77.

## Run and build

Needs Node 20 or newer. `npm run build` and `npm run check` use Node built-ins only.

```sh
npm install        # only needed for images (sharp) and local QA (playwright)
npm run assets     # fetch missing WebP/font files from the live site (use after a clone without binaries)
npm run build      # writes dist/: 22 pages, CSS, JS, fonts, WebP images, robots.txt, sitemap.xml, status.json
npm run dev        # http://localhost:3000, clean URLs, real 404 status
npm run check      # 497 static checks; run after npm run build
npm run images     # converts PNGs in shots/cards and shots/og to WebP with sharp
npm run qa         # optional local Playwright audit; needs browser system libraries
```

`npm run dev` and `npm run preview` are the same server. It binds `0.0.0.0` by default (`PORT` and `HOST` can be set). The dev server also has dev-only OG render routes: `GET /_og/<slug>` renders a share card from `scripts/og.mjs`, and `POST /_og/save` writes `shots/og/<slug>.png`. The Worker never serves those routes.

## Deploy (Freebuff Sites)

The site runs as one Worker plus static assets:

- `sites.manifest.json` sets entrypoint `site-worker.js` (module type `esm`), `assetsDirectory: "dist"`, `spa: false`.
- `tools/site-worker.js` serves `env.ASSETS`. It maps `/features` to `/features.html`, `/de/features` to `/de/features.html`, `/de/` to `/de/index.html`, serves `/404.html` with a real 404 status for unknown paths, and adds `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy` headers.
- The host redirects `.html` URLs to clean URLs with 307. All links, canonicals, `og:url`, `hreflang` and the sitemap use clean URLs.

Deploy steps:

1. Run `npm run build && npm run check`.
2. Deploy `sites.manifest.json` to the **preview** environment. Check the preview URL (`/`, `/de/`, a clean page URL, an unknown path for 404, `/robots.txt`, `/sitemap.xml`, `/status.json`).
3. Deploy the same manifest to **production**. Confirm `published: true` in the site's production environment.
4. Upload only `dist/` output. Never upload `refs/`, `plans/`, `shots/`, `node_modules/` or `.git`.

## Invite link

`inviteUrl` in `site.config.json` holds the real Discord OAuth authorize URL for the PULSE application, scope `bot applications.commands`, permissions `19456` (View Channels 1024 + Send Messages 2048 + Embed Links 16384). The literal URL and client id appear nowhere else in the source. `npm run build` places it into every page's header button, hero CTA, setup panel and footer CTA.

- The placeholder dialog and every placeholder note are removed. The invite buttons are normal links with `target="_blank"` and `rel="noopener"`.
- Home, setup and the German home and setup pages show a small "What PULSE asks for" block next to the Add button: see channels, post messages, send embeds, plus the line "No Administrator, no Manage Server, no Kick."
- To rotate the invite, change `inviteUrl` (and `invitePermissions`) in `site.config.json`, run `npm run build && npm run check`, then redeploy.

## Update bot facts

- Bot version and release date: `site.config.json` (`botVersion`, `botReleaseDate`), plus `SITE_VERSION` in `scripts/data.mjs` for the site's own version.
- Changelog versions, command list, achievements, FAQ and roadmap: `scripts/data.mjs` (English and German fields).
- Status values: generated from `scripts/data.mjs` into `dist/status.json` during `npm run build`.
- Sitemap: 21 indexable URLs (14 English + 7 German), each with `hreflang` alternates for en, de and x-default.

The site prints no invented user counts, uptime percentages, latency numbers or review scores.

## Images and fonts

- Local WebP card images: `site/assets/img/card-{pulse,timeline,heatmap,records,radar,profile,ask}.webp` (7 files, about 216 KB).
- Local OG images: `site/assets/og/{slug}.webp` (22 files: 15 English + 7 German `de-*`, 1200x630, about 802 KB). Every OG image carries "Example data" or "Beispieldaten" text and "PULSE GLASS 2 · LIVE 0.11.0".
- `scripts/og.mjs` is the OG card template. It is rendered in a browser to `shots/og/<slug>.png`, and `scripts/images.mjs` converts raw PNGs in `shots/cards/*.png` and `shots/og/*.png` to WebP in `site/assets/`. `dist/` is built from `site/`.
- `npm run assets` downloads any missing card, OG or font file from the production URL into `site/assets/`. Use it after a clone that does not include the binary files, then run `npm run build`. The manual workflow `.github/workflows/assets-sync.yml` runs the same script and commits the fetched binary files to `main`.
- Fonts are local WOFF2 files in `site/assets/fonts/`: Familjen Grotesk and Space Mono (both SIL Open Font License). There are no external font or script requests.
- The site's own HTML, CSS and JS contain no trackers. A Content-Security-Policy meta tag and Worker header block external scripts, including host-injected analytics.

## Home page weight

Home HTML + CSS + JS is about **39 KB gzip**, under the 200 KB budget. Images are excluded from that budget and are local WebP files.

## Structure

```text
scripts/build.mjs          Build dist/ (22 pages, CSS concat, assets, robots, sitemap, status.json)
scripts/fetch-assets.mjs   Fetch missing WebP/font assets from the live site (npm run assets)
scripts/data.mjs           Page registry (EN + DE), DE_TRANSLATED_KEYS, commands, FAQ, changelog, roadmap, status content
scripts/ui.mjs             Head/meta/OG, hreflang, header with language switch, footer, invite CTA, ask block, helpers
scripts/cards.mjs          Pulse Glass 2 cards (incl. records, achievements, goals, streak), card wall, five states, timeline and heatmap demos
scripts/og.mjs             OG share card template (1200x630)
scripts/pages/home.mjs     Home
scripts/pages/core.mjs     Features, commands, score
scripts/pages/playground.mjs  Playground and discover
scripts/pages/info.mjs     Compare, privacy, setup, changelog, FAQ, about, status, roadmap, 404
scripts/pages/de.mjs       Seven German pages (/de/, features, commands, score, privacy, setup, faq)
scripts/dev.mjs            Local static server with clean URLs, real 404 and dev-only /_og render routes
scripts/check.mjs          Static checks (22 pages, links, anchors, meta, hreflang, OG files, invite rules, emoji scan, resources, budget)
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

English (15 pages) and German (7 pages). `DE_TRANSLATED_KEYS` in `scripts/data.mjs` lists the keys that have a German page. `DE_PAGES` holds their slugs, paths, meta and OG text. German chrome (navigation, buttons, footer) lives in `DE_CHROME` in `scripts/ui.mjs`; German page copy lives in `scripts/pages/de.mjs`; German command lines, FAQ, achievements, roadmap and record labels live next to their English data. The language switch and `hreflang` tags follow `DE_TRANSLATED_KEYS`, so untranslated English pages send their switch to `/de/`.

## Known limits and next steps

- **Bot feature ideas**: the 15 ideas beyond 2.0 on the Roadmap page are ideas only. None is live or scheduled.
- **Discord invite screen**: the site links to Discord with permissions 19456; this repo cannot log into Discord to see the consent screen. Check the link in a Discord client after a release.
- **Local Playwright**: `npm run qa` may fail on minimal Linux machines without browser libraries. Live checks are done in a cloud browser at 390 px on every page; run `npm run qa` on a machine with the needed libraries if you want the local script.
- **Wrangler**: not installed in this project. Worker routing was verified against a local asset-binding shim and on the live Freebuff preview and production URLs.
