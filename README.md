# PULSE website

Public static website for PULSE, the read-only Roblox tracking Discord bot. Site version **4.5.0** tells the truth about live bot **2.37.0** and draws the cards PULSE sends as text, including the weekly friend board. It has 77 built pages (40 English incl. 404, 37 German), 76 sitemap URLs, 77 OG images, 301 redirects for old routes, a five-item top nav plus one Add to Discord button, a three-group footer, one overview grid on the home page, one Next step row and one Next page card at the bottom of every page, and no runtime dependencies.

Current live facts on the site: bot **2.37.0**, **44 of 45 command slots used** (**44 live commands**), **878 tests in 93 test files**, **12 drawn glyphs**, the six-permission invite **117824** (View Channel, Send Messages, Embed Links, Attach Files, Read History, Add Reactions; never Administrator), share PNGs **112 KB** and **183 KB**, **24 achievements**, **26 profile milestones**, site version **v4.5.0**. Changelog lists bot 2.37.0 (weekly friend board, three boards, own row with gap, Monday 00:00 Berlin reset, 878 tests in 93 test files, 12 glyphs), then keeps 2.36.0 as history (records view, 868 tests in 93 test files) and folds bot 2.32.0 (keeps only what it needs, deletes everything on request, old backup cannot bring a deleted account back), 2.31.0 (pact cards in private threads with a channel fallback), 2.30.0 (six-permission invite, one permission error line, plain-text fallback) and 2.29.0 (AI lines say written by AI, source check, 5 s timeout). `site.config.json` is the single facts file (`botVersion`, `botCommands`, `botTests`, `botTestFiles`, `botGlyphs`); `scripts/data.mjs` exposes `factsDrift()` and throws at import, and `scripts/check.mjs` fails when site version, command count, test count, test file count or glyph count drift from it.

## What site 4.5.0 changes

- **Every bot fact synced from one place:** bot **2.37.0**, **44** slash commands, **878** tests, **93** test files, **12 glyphs**. `site.config.json` adds `botGlyphs`; `BOT_FACTS.glyphs` carries it, `factsDrift()` validates it, and `status.json` includes `glyphs`. Home, features, commands, status, about, roadmap, changelog, FAQ and both languages read from there. Stale current claims of 2.36.0, 868 tests or 92 test files are gone; old version numbers remain only as history in the changelog and roadmap.
- **The weekly friend board section:** `/friends` and `/de/friends` open with `#weekly-board`, “The weekly friend board” / “Das wöchentliche Freundes-Board”. Seven short rule lines in plain words: `/friends` opens on a board of this week, not a list of names; three boards (play time, sessions, longest day); your own row always shows, marked, with the gap to the row above; up to 5 rows above and 5 below you, then the full board; the week starts Monday 00:00 Berlin time and the card shows the reset time; only friends who accepted and allow stats sharing appear, while blocked, pending and non-sharing friends leave no row and no count; durations show at most two parts, elapsed time rounds down and remaining time rounds up.
- **One example board card at 390 px, EN and DE:** drawn with the existing text-card components in `scripts/cards.mjs` (`tcWeeklyBoard()`), labelled **Example data** / **Beispieldaten**, no picture and no emoji. Ten rows on one two-column list, own rank 5 marked **You** / **Du** with the gap line `1h 05m behind MintCurrent` / `hinter MintCurrent`; week start Mon 21 Dec 2026, 00:00 Berlin; reset Mon 28 Dec 2026, 00:00 Berlin; elapsed `1d 14h` (rounds down); remaining `5d 10h` (rounds up); `Full board` / `Ganzes Board` button; source line and Berlin footer time (`22.12.2026, 14:30 Berlin` in German). The German card uses TT.MM.JJJJ dates, 24-hour times and decimal comma rules.
- **Why a board, not a list:** a three-line block (`#why-board`) on the same page: a board answers “Am I ahead of my friends this week?” at a glance, one board and one number show your place and the gap, and the full board stays one press away. German: „Liege ich diese Woche vor meinen Freunden?“ auf einen Blick.
- **Truthful sharing copy:** the old claim that PULSE never shows your play time to a friend is replaced on the friends page hero, rule section and FAQ with the real rule: only accepted friends who allow stats sharing appear; blocked, pending and non-sharing friends leave no row and no count. Changed copy keeps the red and black theme, liquid glass panels, live animated background, drawn glyphs only, no ads and no trackers.
- **Changed pages and docs:** friends EN + DE, home and home DE, features EN + DE, status EN + DE, changelog EN + DE, about EN + DE, roadmap EN + DE, FAQ EN + DE (now 26 questions each, adding “What is the weekly friend board?” / “Was ist das wöchentliche Freundes-Board?”), `status.json` note, README. Older site notes in the changelog stay static history so they keep saying what was true at that release.
- **Checks:** `scripts/check.mjs` adds 4.5.0 checks for the board section (seven rules EN + DE), the three-line why block, the example card markup and details, the marked row CSS with tokens only, German du form with no “Sie”, dates and times, the `/friends` command copy, no stale facts on current pages, README and check-world wiring. `scripts/check-world.mjs` measures the section and card at 390 px on `/friends` and `/de/friends` in dark and light, checks the own row, gap line, badge, two-column rows and footer, and checks there is no sideways overflow at normal text size and at 1.4x text size (`html{font-size:140%}`).
- **Version:** site 4.5.0 in config, packages, footer, changelog notes (EN + DE), `status.json` and README.
- **Kept:** 77 pages, 301 redirects, 76 sitemap URLs, palette (ink, red, deep red, bright red, grey, text, secondary text), twelve drawn glyphs, liquid glass panels, live animated background, no emoji, no ads, no religious signs, iPhone Safari rules, no trackers.

## What site 4.4.0 changed

- **Every bot fact synced from one place at that release:** bot 2.36.0, 44 slash commands, 868 tests, 93 test files. At that time `botTestFiles` was new; every page, `/status`, `status.json`, the changelog and both languages read from there.
- **Records feature:** `/records` is listed as a view. `/today`, `/stats`, `/achievements`, `/goals`, `/streak` and `/pulse` show a compact records block with a **“See all records”** button. Plain words: best day, days in a row, best week, a 12 month best, and a new mark for 7 days. The example data uses fixed numbers only and promises nothing beyond those records.
- **Picture cards replaced by text cards:** the old `card-*.webp` pictures are gone from the site and from `site/assets/img/`. Every card example on `/features`, `/de/features`, `/setup` and `/de/setup` is now a text card in the shape PULSE sends: dark panel (`var(--palette-ink)`), thin red left bar, a small drawn glyph before the heading, label and value rows, and one quiet footer line with the source and the Berlin time (`22 Dec 2026, 14:30 Berlin`). The buttons are drawn, not active controls, and the cards say Example data.
- **Cards at 390 px:** a section (`#cards-390`) on `/features` and `/de/features` shows eight examples at phone width in the site's own dark red and black style, with no pictures and no new colour: `/pulse`, `/today`, `/records`, `/timeline`, `/heatmap`, `/radar`, `/ask` and `/profile`. Every `.tc-row` is a two-column grid at every width (never one column, never three). `check-world.mjs` measures the rows at 390 px on features and setup EN + DE.
- **Checks:** `scripts/check.mjs` adds 4.4.0 checks for the facts, the records copy in English and German, the text-card markup and CSS tokens, the absence of card images, the cards at 390 px section and the README. `scripts/contrast.mjs` still passes with the same palette and ratios; the 390 px contrast audit covers the new text cards on all 77 pages in dark and light.
- **Version:** site 4.4.0 in config, packages, footer, changelog notes (EN + DE), `status.json` and README.
- **Kept:** 77 pages, 301 redirects, 76 sitemap URLs, palette, twelve drawn glyphs, iPhone Safari rules, no ads, no trackers.

## What site 4.3.1 changes

- **Phone readability, same look:** the palette, glyphs and pages do not change. Headings use the text colour (`#FFF5F5` in dark, ink in light). The red words in the hero headline are now near-white, the tinted hero wash and sweep behind the headline are gone, and no text shadow or glow sits behind any letter. Red stays a small accent: one glyph, one border, one number, one button. Secondary text keeps 4.5:1, version pills on the changelog are readable again, and no section has a large red fill behind text.
- **Contrast audit at 390 px:** `check-world.mjs` measures every heading, every red label and all secondary text on all 77 pages in dark and light at 390 px, against the pixels behind the letters. Phone screenshots of home, tutorial and compare are saved in dark and light.
- **Contrast gate:** `scripts/contrast.mjs` walks the real dark and light theme tokens from `00-theme.css`, prints every pair with its ratio (lowest body pair 4.68:1, lowest glyph pair 4.06:1 against a 3:1 glyph limit) and fails the build under the limit. The 390 px page audit reports its lowest ratio at 4.60:1, dark home, `.g-band`.
- **Version:** site 4.3.1 in config, packages, footer, changelog notes (EN + DE), `status.json` and README. Changelog line: “The red and black colours are the same, and the text is now easy to read on a phone.”
- **Kept at that release:** 77 pages, 301 redirects, 76 sitemap URLs, bot 2.32.0 / 876 tests / 44 commands, palette, glyphs, iPhone Safari rules.

## What site 4.3.0 changes

- **Red and black theme:** the bot palette, exactly: ink `#0A0506`, primary red `#FF2D3F`, deep red `#8E0F1C`, bright red `#FF6B5E`, grey `#5A5A60`, text `#FFF5F5`, secondary text `#F0A8AE`. `site/assets/css/00-theme.css` is the only file where a colour is defined. `site/assets/css/21-red-theme.css` adds the red/black layer, buttons, glyph layout, red focus ring and glass-off solid mode. Aqua, violet, slate and amber tokens are gone from every page and from every script.
- **Twelve PULSE glyphs:** Beat, Gate, Arc, Rhythm, Peak, Stamp, Shelf, Radar, Trio, Dusk, Seal and Break, the same names and shapes as the bot. Each is drawn on a 24 px grid with a 2 px stroke, round ends and joins, and one small gap in its shape. They sit beside every section heading, on every stat tile, on the day strip, on tutorial steps, on compare labels and on empty states. Every glyph carries its visible word, so a glyph never appears alone.
- **Glass:** 6% white on ink, a 1 px top highlight and an inner shadow. Glass-off, reduced motion and reduced transparency still switch to solid panels.
- **Buttons:** primary red fill with ink label (5.49:1; white fails at 3.68:1), secondary black fill with a 1 px red border, delete deep red fill.
- **Accessibility:** every text pair passes 4.5:1 and every glyph passes 3:1 in dark and light. Red is never body text; it stays an accent. Focus rings are 2 px red with an ink halo. Greyscale review of home, tutorial and a card-heavy page keeps meaning because no colour is the only signal.
- **Facts at that release:** bot 2.32.0, 876 tests, 44 commands, invite 117824.
- **Version:** site 4.3.0 in config, packages, footer, changelog notes (EN + DE), `status.json` and README. Changelog line: “The site is now red and black, with the same small drawn symbols as the bot.”
- **Kept:** 77 pages, 301 redirects, 76 sitemap URLs, iPhone Safari rules (`100svh`/`100lvh`/`100dvh`, 402x874 frame, no header blur, fixed-ancestor scan, safe areas).

## What site 4.2.0 changed

- **iPhone Safari:** `100svh`/`100lvh`/`100dvh` fallbacks, no header backdrop blur, a 402x874 viewport pass, fixed-ancestor scan and safe-area spacing.
- **WCAG 2.2 AA:** glass-off solid mode, readable glass tokens in dark and light, 2 px focus ring outside overflow containers, 44 px step buttons for the compare slider.
- **Facts:** bot 2.31.0 and 866 tests at that time.

## What site 4.1.0 changed

- **Design pass:** readable glass in dark and light, four page accents, the hero stage, day strip, tutorial demo, compare slider with a 12 px blur cap, 404 map, reading progress, back-to-top, status beat and next page card.
- **Tutorial:** `/tutorial` and `/de/tutorial` with nine steps, keyboard stepper, focus return and no-JavaScript fallback.
- **Version:** site 4.1.0 in config, packages, footer, changelog (EN + DE), `status.json` (+ `pollIntervalSeconds: 10`) and README.

## Files

- `site/assets/css/00-theme.css` — the only colour file: palette tokens, semantic tokens, legacy aliases, light theme, contrast/glass-off token blocks.
- `site/assets/css/21-red-theme.css` — the 4.3.0 red/black layer loaded last, the 4.3.1 phone readability layer, the 4.4.0 text-card layer (`.tc`, `.tc-title`, `.tc-row` two columns at every width, `.tc-sub`, `.tc-btn`, `.tc-foot`, `.tc-390-grid`) and the 4.5.0 weekly board layer (`.tc-row--you`, `.tc-you`, `.tc-you-gap`, `.world-board-stage`, `.world-board-rules`, `.world-why`).
- `site/assets/css/16-liquid.css`, `19-redesign.css`, `20-design.css` — earlier layers, transformed to theme tokens.
- `scripts/glyphs.mjs` — the twelve SVG glyphs, visible word markup and `decoratePage()`.
- `scripts/build.mjs` — builds 77 pages, reads the ink token from the theme for `theme-color`, writes `status.json` with `botVersion`, `commands`, `tests`, `testFiles` and `glyphs`.
- `scripts/data.mjs` — facts, records, changelog and FAQ data (26 questions each, EN + DE); `factsDrift()` guards facts, command count, tests, test files and glyphs.
- `site.config.json` — single source of truth for versions, invite, tests, test files and glyphs (`botTestFiles`, `botGlyphs`).
- `scripts/cards.mjs` — example cards, the `textCard()` renderer (marked own row and `sub` block), `tcPulse`/`tcToday`/`tcRecords`/`tcTimeline`/`tcHeatmap`/`tcRadar`/`tcAsk`/`tcProfile`, `tcWeeklyBoard()`, `TC_SAMPLES` and `textCardRing()`.
- `scripts/pages/world.mjs` — the friends/compare pages, including `#weekly-board` (seven rules and the example card) and `#why-board` (three lines), EN + DE.
- `scripts/check.mjs` — static checks for 4.5.0: palette, single theme file, twelve glyphs with words, phone readability rules, contrast, buttons, facts, the weekly board section, the example card, the why block, German copy rules, commands, records copy, text cards, cards at 390 px, changelog, redirects, sitemap, robots, status, IndexNow, release checklist.
- `scripts/contrast.mjs` — theme token contrast gate: reads the real tokens from `00-theme.css`, resolves `var()` and `color-mix()`, prints every text/surface pair with its WCAG ratio, and fails when a body pair drops under 4.5:1 or a glyph/large pair under 3:1. `scripts/build.mjs` imports `assertThemeContrast()` so `npm run build` fails under the limit; full table is saved in `screenshots/v431/contrast-tokens.txt`.
- `scripts/check-world.mjs` — Playwright checks, including the 4.4.0 text-card measurements at 390 px and the 4.5.0 weekly friend board block: `/friends` and `/de/friends` at 390 px in dark and light with the section and card clipped screenshots (`v450-weekly-board-*`, `v450-board-card-*`), own row marked, gap line, example badge, reset time and footer, plus a 1.4x text size pass (`html{font-size:140%}`, `v450-weekly-board-*-390-dark-140.png`) with no sideways overflow; screenshots and `audit.json` go to `screenshots/v431/` and the new review set to `screenshots/v450/`.

## Commands

```bash
npm run build            # theme token contrast gate + 77 pages and assets into dist/
node scripts/contrast.mjs # print every theme token pair with its ratio; exits 1 under the limit
npm run check            # static checks
npm run check:world      # Playwright: routes, phone 390/402, glass-off, glyphs, text cards at 390, weekly board at 390 and 1.4x text, contrast, keyboard, screenshots
```

## Release checklist

- **2.4.11 Focus Not Obscured (Minimum):** scroll padding matches header height (65 px desktop, 59 px phone) plus safe area; focused controls are never hidden under the sticky header.
- **2.5.7 Dragging Movements:** the compare slider has keyboard arrows and 44 px step buttons, so no action needs dragging.
- **2.5.8 Target Size (Minimum):** every interactive target is at least 24 px, and primary touch controls are 44 px.
- **3.2.6 Consistent Help:** the Help link sits in the same footer place on every page EN + DE.
- Focus ring: 2 px red with an ink halo, at least 3:1 against ink, glass and light surfaces.
- Colour: `00-theme.css` is the only colour file; no raw colour literals in any other CSS, script or page builder. Text cards and the weekly board use tokens only.
- Facts: bot 2.37.0, 878 tests in 93 test files, 12 glyphs, 44 live commands, 44 of 45 slots, invite 117824; `node scripts/check.mjs` must pass with 0 failures.
- Weekly friend board: `/friends` and `/de/friends` show “The weekly friend board” with seven plain rule lines, the labelled example board card at 390 px in EN and DE, and the three-line “Why a board, not a list” block; no picture cards, no emoji; German uses du form, no “Sie”, „…“ quotes, TT.MM.JJJJ dates, 24-hour times and decimal comma.
- Records: `/records` is a view; `/today`, `/stats`, `/achievements`, `/goals`, `/streak` and `/pulse` show a compact records block with a See all records button; best day, days in a row, best week, a 12 month best, a new mark for 7 days; no invented numbers and no extra commands.
- Cards: no picture cards of Discord cards; every example is a text card with a dark panel, thin red left bar, drawn glyph before the heading, label and value rows, one quiet footer line with source and Berlin time; at 390 px rows keep two inner columns, never one and never three; the Cards at 390 px section has no pictures.
- iPhone Safari: 390 and 402 phone views for home, tutorial and compare; glass-off solid mode; no horizontal scroll.
- Greyscale: home, tutorial and a card-heavy page read the same without colour.
- Phone readability: headings near-white in dark, no red heading phrases or red-on-red glows, no text shadows behind letters, secondary text at least 4.5:1; 390 px contrast audit passes with 0 failures; phone screenshots of home, tutorial and compare in dark and light.
- Text size: the weekly friend board at 390 px has no sideways overflow at 1.4x text size.

## Visual review set

`screenshots/v450/` holds the 4.5.0 review set: `/friends` and `/de/friends` at **390 px** in **dark and light** (`v450-weekly-board-{en|de}-390-{dark|light}.png`), clipped shots of the example board card (`v450-board-card-{en|de}-390-{dark|light}.png`), plus the 1.4x text size shots (`v450-weekly-board-{en|de}-390-dark-140.png`). `screenshots/v440/` keeps the 4.4.0 review set: changed pages (`/`, `/features`, `/setup`, `/commands`, `/status`, `/changelog` and their `/de/` twins) at **390, 320 and 1280 px** in **dark and light** (`v440-{slug}-{width}-{theme}.png`), plus clipped shots of the Cards at 390 px section at 390 and 320 px in both themes (`v440-cards-390-{width}-{theme}.png`). `screenshots/v431/` keeps the 4.3.1 review set: all routes at 390, 402x874, 1280 and 320 px; phone views of home, hub, commands and tutorial at 390 px and 320 px in dark and light; theme token contrast table in `contrast-tokens.txt`; contrast results in `audit.json` for every heading, red label and secondary text on all 77 pages; plus glass-off, light theme, greyscale and glyph checks. `screenshots/v430/` keeps the 4.3.0 review set, `screenshots/v420/` keeps the 4.2.0 review set, `screenshots/v410/` keeps the 4.1.0 review set.
