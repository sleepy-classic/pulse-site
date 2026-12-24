/* PULSE site 3.3.1 world + phone QA: real browser checks on the nine PULSE world pages (EN + DE,
   incl. /game and /charts) and the rest of the site at 390 px, 1280 px and 320 px wide.
   - no horizontal overflow (documentElement.scrollWidth <= innerWidth + 1)
   - first-screen word count on the 18 world routes (h1 + lead + tags + trust line) <= 55
   - 48 px minimum tap targets for the world controls (Jump in, dock, ghost buttons, search box, buttons)
   - example data label and trust line visible on the 18 world routes
   - no clipped text on any route at 390 or 320 px
   - phone reality: real touch context, home hero HUB and Discord buttons easy to hit, HUB tap works,
     live background or its still fallback is smooth, and delayed fonts do not move text (CLS)
   /game and /de/game get dedicated 390 px and 1280 px checks: 512 x 512 icon never stretched,
   exact alt text, vote line, example history label, Jump in link, link to /charts and 44 px taps.
   They also check the 3.6.0 Pictures block (3 role=img placeholder frames at 16:9 with alt text
   "Crossroads, picture N of 7", Example picture labels, "Showing 3 of 7 pictures", Roblox note,
   no img) and Servers block (3 example rows fullest first, exact header and ping line, no
   overflow, one-server card without pager and no-servers card), in English and German.
   /charts and /de/charts get dedicated 390 px and 1280 px checks: shelf order and names, sorted-by
   lines, 6 rows per shelf, Sponsored tag in words, visits as counts, vote share, global note,
   example data label next to the first shelf, link to /game, 44 px taps, visible hero in first paint.
   Scroll pass at 390 (home, game, features, charts) on the phone context (DPR 2, touch) and 1280 (home)
   on a desktop context (DPR 1): 160 rAF frame intervals during a smooth programmatic scroll with the
   active-scroll blur pause and light scroll-time shadows on, budget avg <= 18 ms (60 fps = 16.67 ms)
   and p95 <= 20 ms; frames over 25 ms are recorded in the audit but do not fail the budget.
   Site 4.3.1 adds a 390 px contrast audit of every heading, red label and secondary text on all 77 built pages in dark and light (viewport screenshots, pixels behind the letters), checks no heading text shadow/filter/clip and no large red fill behind text, and saves phone screenshots of home, tutorial and compare in dark and light.
   Saves screenshots, screenshots/v431/contrast431.json and screenshots/v431/audit.json. Fails (exit 1) on any failed check. */
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { PAGES, DE_PAGES, CONFIG } from './data.mjs';
import { RETENTION } from './retention.mjs';
import { runContrastAudit } from './contrast-audit.mjs';

const PORT = Number(process.env.WORLD_PORT || 4181);
const BASE = `http://127.0.0.1:${PORT}`;
const WORLD = ['game', 'hub', 'portal', 'friends', 'quests', 'passport', 'search', 'creator', 'charts'];
const WORLD_ROUTES = WORLD.flatMap((k) => ['/' + k, '/de/' + k]);
const ALL_ROUTES = [...PAGES.filter((p) => !p.noindex).map((p) => p.path), ...DE_PAGES.map((p) => p.path)];
const WIDTHS = [390, 402, 1280, 320];
const HEIGHTS = { 390: 844, 402: 874, 1280: 900, 320: 720 };
const OUT = 'screenshots/v431';
const SCROLL_BUDGET = { avg: 18, p95: 20 };
const SCROLL_ROUTES = [['/', 390], ['/game', 390], ['/features', 390], ['/charts', 390], ['/pacts', 390], ['/tutorial', 390], ['/de/tutorial', 390], ['/compare', 390], ['/de/compare', 390], ['/status', 390], ['/', 1280]];
const parseRgb = (c) => { const m = String(c || '').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/); return m ? { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] } : null; };
const srgbLum = (c) => { const [r, g, b] = [c.r, c.g, c.b].map((v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrastRgb = (a, b) => { const x = srgbLum(a), y = srgbLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const stripHtml = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ');

async function waitForServer() {
  for (let i = 0; i < 100; i++) {
    try {
      const res = await fetch(BASE + '/', { headers: { 'Accept-Encoding': 'gzip' } });
      if (res.ok) return;
    } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('Local server did not start on ' + BASE);
}

const server = spawn(process.execPath, ['scripts/dev.mjs'], {
  env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1' },
  stdio: 'ignore',
});

const results = { at: new Date().toISOString(), base: BASE, widths: WIDTHS, routes: ALL_ROUTES.length, worldRoutes: WORLD_ROUTES.length, overflow: [], textCut: [], firstScreen: [], taps: [], worldLabels: [], game: [], charts: [], pacts: [], legal470: [], robots: {}, key: {}, mobile: { context: null, heroButtons: [], frames: [], fontSwap: [] }, scrollPass: [], mainShots: [], screenshots: [], iphone: { pages402: [], glassOff: [], toolbar: null, keyboard: [], targets: [], paste: [], ask: [], steps: [] }, steps: [], palette: null, glyphs: [], phone431: [], phone431: [], contrast431: null, textCards: [], weeklyBoard: [], dm: [], greyscale: [], v480: [], v481: [], v482: [], v483: [], v484: [], v495: [], failures: 0 };
let browser;
try {
  await waitForServer();
  mkdirSync(OUT, { recursive: true });

  // Anonymous visitor fetches (no cookies): robots.txt and the IndexNow key file must be plain text.
  {
    const rRes = await fetch(BASE + '/robots.txt', { headers: { Accept: 'text/plain' } });
    const rText = await rRes.text();
    const rCt = rRes.headers.get('content-type') || '';
    results.robots = { status: rRes.status, contentType: rCt, absoluteSitemap: /^Sitemap: https:\/\/pulse-li3x7n\.freebuff\.site\/sitemap\.xml$/m.test(rText), singleSitemap: (rText.match(/^Sitemap:/gm) || []).length === 1 };
    if (!(results.robots.status === 200 && /^text\/plain/.test(rCt) && results.robots.absoluteSitemap && results.robots.singleSitemap)) { results.failures++; console.log('ROBOTS ANON', JSON.stringify(results.robots)); }
    const kRes = await fetch(`${BASE}/${CONFIG.indexNowKey}.txt`, { headers: { Accept: 'text/plain' } });
    const kText = await kRes.text();
    const kCt = kRes.headers.get('content-type') || '';
    results.key = { file: `/${CONFIG.indexNowKey}.txt`, status: kRes.status, contentType: kCt, onlyKey: kText.trim() === CONFIG.indexNowKey && kText.trim().split('\n').length === 1 };
    if (!(results.key.status === 200 && /^text\/plain/.test(kCt) && results.key.onlyKey)) { results.failures++; console.log('KEY ANON', JSON.stringify(results.key)); }
  }
  browser = await chromium.launch({ args: ['--no-sandbox'] });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 13; PULSE-Phone) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36',
  });
  const page = await context.newPage();

  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: HEIGHTS[width] });
    for (const route of ALL_ROUTES) {
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await page.waitForTimeout(40);
      const m = await page.evaluate(() => {
        const vw = window.innerWidth;
        const de = document.documentElement;
        const body = document.body;
        const bad = [];
        if (de.scrollWidth > vw + 1 || body.scrollWidth > vw + 1) {
          const clipped = (el) => {
            for (let p = el.parentElement; p; p = p.parentElement) {
              const cs = getComputedStyle(p);
              if (/(hidden|clip)/.test(cs.overflowX)) return true;
            }
            return false;
          };
          for (const el of document.querySelectorAll('main *, header *, footer *')) {
            const r = el.getBoundingClientRect();
            if (r.width < 1 || r.height < 1) continue;
            const cs = getComputedStyle(el);
            if (cs.position === 'fixed' || cs.visibility === 'hidden' || cs.display === 'none') continue;
            if (el.closest('.sr-only,.skip-link,[hidden]')) continue;
            if (r.right > vw + 1.5 && !clipped(el)) {
              bad.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 70), right: Math.round(r.right), w: Math.round(r.width) });
              if (bad.length >= 6) break;
            }
          }
        }
        const cut = [];
        const skip = '.sr-only,.skip-link,.pc-sr,[hidden],[aria-hidden="true"],script,style,noscript,pre,code,.live-bg,.hero-atmos,.pulse-field,.lg-defs';
        const cache = new Map();
        const clipAnc = (el) => {
          const out = [];
          for (let p = el; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
            const cs = getComputedStyle(p);
            if (/(auto|scroll)/.test(cs.overflowX) || /(auto|scroll)/.test(cs.overflowY)) break;
            const sx = /(hidden|clip)/.test(cs.overflowX), sy = /(hidden|clip)/.test(cs.overflowY);
            if (sx || sy) out.push({ r: p.getBoundingClientRect(), sx, sy });
            if (cs.position === 'fixed') break;
          }
          return out;
        };
        for (const root of [document.querySelector('header'), document.querySelector('main'), document.querySelector('footer')]) {
          if (!root) continue;
          const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
          let node;
          while ((node = walker.nextNode())) {
            const t = (node.textContent || '').trim();
            if (!t) continue;
            const el = node.parentElement;
            if (!el || el.closest(skip)) continue;
            if (el.closest('details:not([open])') && !el.closest('summary')) continue;
            if (el.checkVisibility && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
            const cs = getComputedStyle(el);
            if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') continue;
            const range = document.createRange(); range.selectNodeContents(node);
            const b = range.getBoundingClientRect();
            if (b.width < 1 || b.height < 1) continue;
            let anc = cache.get(el);
            if (!anc) { anc = clipAnc(el); cache.set(el, anc); }
            for (const a of anc) {
              if ((a.sx && (b.left < a.r.left - 1.5 || b.right > a.r.right + 1.5)) || (a.sy && (b.top < a.r.top - 1.5 || b.bottom > a.r.bottom + 1.5))) {
                cut.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 60), text: t.slice(0, 50) });
                break;
              }
            }
            if (cut.length >= 6) break;
          }
          if (cut.length >= 6) break;
        }
        return { vw, scrollWidth: Math.max(de.scrollWidth, body.scrollWidth), bad, cut };
      });
      const entry = { route, width, scrollWidth: m.scrollWidth, vw: m.vw, overflow: m.scrollWidth > m.vw + 1, bad: m.bad };
      results.overflow.push(entry);
      if (entry.overflow) { results.failures++; console.log('OVERFLOW', width, route, m.scrollWidth, '>', m.vw, JSON.stringify(m.bad)); }
      if (m.vw !== width) { results.failures++; console.log('VIEWPORT', width, route, 'innerWidth', m.vw); }
      if (m.cut.length) { results.failures++; results.textCut.push({ route, width, cut: m.cut }); console.log('TEXT CUT', width, route, JSON.stringify(m.cut)); }
    }
  }

  // ---------- Site 4.0.0: redirects, five-item nav, mobile sheet, overview grid, Next step row, tutorial stepper ----------
  results.redirects = []; results.overview = []; results.mobileMenu = []; results.desktop = null; results.tutorial = [];
  {
    const moved = [
      ['/first-minute', '/tutorial', '#step-2'], ['/de/first-minute', '/de/tutorial', '#step-2'],
      ['/different', '/compare', ''], ['/de/different', '/de/compare', ''], ['/de/privacy', '/de/datenschutz', ''],
      ['/first-minute.html', '/tutorial', '#step-2'], ['/de/different/', '/de/compare', ''], ['/de/privacy/', '/de/datenschutz', ''],
    ];
    for (const [from, toPath, hash] of moved) {
      const res = await fetch(BASE + from, { redirect: 'manual' });
      const loc = res.headers.get('location') || '';
      let lu = null; try { lu = new URL(loc, BASE); } catch { /* noop */ }
      const okr = res.status === 301 && !!lu && lu.pathname === toPath && (lu.hash || '') === hash;
      results.redirects.push({ from, status: res.status, location: loc, ok: okr });
      if (!okr) { results.failures++; console.log('REDIRECT', from, res.status, loc); }
    }
  }
  for (const slug of ['tutorial', 'de-tutorial']) {
    const r = await fetch(`${BASE}/assets/og/${slug}.webp`, { headers: { Accept: 'image/webp' } });
    const buf = Buffer.from(await r.arrayBuffer());
    const okg = r.status === 200 && /image\/webp/.test(r.headers.get('content-type') || '') && buf.length > 4000 && buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP';
    if (!okg) { results.failures++; console.log('OG FETCH', slug, r.status, buf.length); }
  }
  for (const [route, need] of [
    ['/tutorial', ['Step 1 of 8', 'PULSE never sees your password.', 'PULSE cannot see your inventory, Robux, trades, private messages or password.', 'Never Administrator', 'New here?']],
    ['/de/tutorial', ['Schritt 1 von 8', 'PULSE sieht dein Passwort nie.', 'Nie Administrator', 'Beispieldaten']],
  ]) {
    const r = await fetch(BASE + route); const t = stripHtml(await r.text());
    if (r.status !== 200 || !need.every((x) => t.includes(x))) { results.failures++; console.log('TUT TEXT', route, need.filter((x) => !t.includes(x)).join(' | ')); }
  }
  // Desktop header at 1280: five plain links plus the invite button, no menu toggle.
  {
    const dctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
    const dp = await dctx.newPage();
    await dp.goto(BASE + '/', { waitUntil: 'load' });
    await dp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await dp.waitForTimeout(200);
    const d = await dp.evaluate(() => {
      const links = [...document.querySelectorAll('.nav-links a')].filter((a) => getComputedStyle(a).display !== 'none').map((a) => [a.textContent.trim(), a.getAttribute('href')]);
      const cta = document.querySelector('.nav-cta .btn');
      const ccr = cta ? cta.getBoundingClientRect() : null;
      const toggle = document.querySelector('.menu-toggle');
      const nav = document.querySelector('.site-header .nav');
      return { links, cta: cta ? cta.textContent.replace(/\s+/g, ' ').trim() : '', ctaHref: cta ? cta.getAttribute('href') : '', ctaVisible: !!ccr && ccr.width > 0 && ccr.height >= 38, toggleHidden: !toggle || getComputedStyle(toggle).display === 'none', navOverflow: nav.scrollWidth > nav.clientWidth + 1 };
    });
    results.desktop = d;
    const expNav = JSON.stringify([['Home', '/'], ['Tutorial', '/tutorial'], ['Features', '/features'], ['Safety', '/privacy'], ['Status', '/status']]);
    if (JSON.stringify(d.links) !== expNav || !d.ctaVisible || !/Add to Discord/.test(d.cta) || d.ctaHref !== CONFIG.inviteUrl || !d.toggleHidden || d.navOverflow) { results.failures++; console.log('DESKTOP NAV', JSON.stringify(d)); }
    await dp.screenshot({ path: `${OUT}/desktop-home-1280.png` });
    results.screenshots.push(`${OUT}/desktop-home-1280.png`);
    await dctx.close();
  }
  // Mobile: hero tutorial link, overview grid, Next step row, one clean menu sheet at 390 and 320.
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: HEIGHTS[width] });
    for (const route of ['/', '/de/']) {
      const de = route === '/de/';
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await page.waitForTimeout(200);
      const hero = await page.evaluate(() => { const a = document.querySelector('[data-hero-tutorial]'); if (!a) return null; const r = a.getBoundingClientRect(); return { href: a.getAttribute('href'), text: a.textContent.replace(/\s+/g, ' ').trim(), w: Math.round(r.width), h: Math.round(r.height), inView: r.left >= -1 && r.right <= innerWidth + 1 }; });
      if (!hero || hero.href !== (de ? '/de/tutorial' : '/tutorial') || !hero.text.includes(de ? 'Starte das Tutorial' : 'Start the tutorial') || hero.h < 47.5 || !hero.inView) { results.failures++; console.log('HERO TUTORIAL', width, route, JSON.stringify(hero)); }
      const ov = await page.evaluate(() => {
        const grid = document.querySelector('[data-overview] .overview-grid'); if (!grid) return null;
        const cards = [...grid.querySelectorAll('.overview-card')];
        const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length;
        const bad = cards.filter((c) => { const r = c.getBoundingClientRect(); return r.width < 1 || r.height < 44 || r.right > innerWidth + 1 || r.left < -1; });
        return { cards: cards.length, cols, bad: bad.length, allLinks: cards.every((c) => c.getAttribute('href') && c.getAttribute('data-overview-key') && c.querySelector('.overview-card__glyph') && c.querySelector('.overview-card__body b') && c.querySelector('.overview-card__body small').textContent.trim()), tutorialFirst: cards[0] && cards[1] ? cards[1].getAttribute('href') : '' };
      });
      const expCards = de ? DE_PAGES.length : PAGES.filter((p) => !p.noindex).length;
      results.overview.push({ width, route, ...(ov || {}) });
      if (!ov || ov.cards !== expCards || ov.bad || !ov.allLinks || ov.tutorialFirst !== (de ? '/de/tutorial' : '/tutorial') || (width === 390 && ov.cols !== 2) || (width === 320 && ov.cols !== 1)) { results.failures++; console.log('OVERVIEW', width, route, JSON.stringify(ov)); }
      const ns = await page.evaluate(() => { const row = document.querySelector('[data-next-step]'); if (!row) return null; const links = [...row.querySelectorAll('.next-step__card')]; return { n: links.length, small: links.filter((a) => { const r = a.getBoundingClientRect(); return r.height < 47.5 || r.width < 1 || r.right > innerWidth + 1; }).length, hrefs: links.map((a) => a.getAttribute('href')) }; });
      if (!ns || ns.n !== 3 || ns.small || ns.hrefs.some((h) => de ? !h.startsWith('/de/') : h.startsWith('/de/'))) { results.failures++; console.log('NEXT STEP', width, route, JSON.stringify(ns)); }
      if (width === 390) {
        await page.click('.menu-toggle');
        await page.waitForTimeout(240);
        const menu = await page.evaluate(() => {
          const nav = document.getElementById('mobile-nav');
          const r = nav.getBoundingClientRect();
          const plain = [...nav.querySelectorAll('a:not(.btn)')].filter((a) => !a.closest('.lang-switch')).map((a) => [a.textContent.trim(), a.getAttribute('href')]);
          const small = [...nav.querySelectorAll('a, button')].filter((a) => { const b = a.getBoundingClientRect(); return b.width > 0 && b.height > 0 && (b.height < 47.5 || b.left < -1 || b.right > innerWidth + 1); }).length;
          const langArrows = [...nav.querySelectorAll('.lang-switch a')].map((a) => getComputedStyle(a, '::after').content);
          const invite = [...nav.querySelectorAll('a.btn')].map((a) => [a.textContent.replace(/\s+/g, ' ').trim(), a.getAttribute('href')]);
          return { hidden: nav.hidden, top: Math.round(r.top), bottom: Math.round(r.bottom), vh: innerHeight, fits: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight + 1, overflow: nav.scrollWidth > nav.clientWidth + 1, plain, small, langArrows, invite };
        });
        const expPlain = de ? [['Start', '/de/'], ['Tutorial', '/de/tutorial'], ['Funktionen', '/de/features'], ['Sicherheit', '/de/datenschutz'], ['Status', '/de/status']] : [['Home', '/'], ['Tutorial', '/tutorial'], ['Features', '/features'], ['Safety', '/privacy'], ['Status', '/status']];
        const menuOk = !menu.hidden && menu.fits && !menu.overflow && menu.small === 0 && JSON.stringify(menu.plain) === JSON.stringify(expPlain) && menu.langArrows.every((c) => c === 'none' || c === 'normal') && menu.invite.length === 1 && menu.invite[0][1] === CONFIG.inviteUrl && (de ? /zu Discord hinzufügen/i.test(menu.invite[0][0]) : /Add(?: PULSE)? to Discord/.test(menu.invite[0][0]));
        results.mobileMenu.push({ route, ...menu, ok: menuOk });
        if (!menuOk) { results.failures++; console.log('MOBILE MENU', route, JSON.stringify(menu)); }
        await page.screenshot({ path: `${OUT}/menu-${de ? 'de-' : ''}home-390.png` });
        results.screenshots.push(`${OUT}/menu-${de ? 'de-' : ''}home-390.png`);
        await page.keyboard.press('Escape');
        await page.waitForTimeout(150);
        if (!(await page.evaluate(() => document.getElementById('mobile-nav').hidden))) { results.failures++; console.log('MOBILE MENU ESC', route); }
      }
    }
  }
  // Tutorial stepper at 390 and 320: one step at a time, progress line, Back/Next, focus, hash, arrows, deep links.
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: HEIGHTS[width] });
    for (const [route, de] of [['/tutorial', false], ['/de/tutorial', true]]) {
      const slug = route.replace(/^\//, '').replace(/\//g, '-');
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await page.waitForTimeout(250);
      const readTut = () => page.evaluate(() => {
        const root = document.querySelector('[data-tutorial]');
        const steps = [...root.querySelectorAll('[data-tut-step]')];
        const shown = steps.filter((s) => !s.hidden && s.getBoundingClientRect().height > 1);
        const cur = shown[0];
        const back = root.querySelector('[data-tut-back]'); const next = root.querySelector('[data-tut-next]');
        const br = back.getBoundingClientRect(); const nr = next.getBoundingClientRect();
        const art = cur ? cur.querySelector('.tut-step__art') : null;
        const ar = art ? art.getBoundingClientRect() : null;
        return {
          shown: shown.length, id: cur ? cur.id : '', hash: location.hash,
          count: root.querySelector('[data-tut-count]').textContent.trim(),
          on: root.querySelectorAll('[data-tut-seg].is-on').length,
          backDisabled: back.disabled, nextDisabled: next.disabled,
          backLabel: back.textContent.trim(), nextLabel: next.textContent.trim(),
          backBox: { w: Math.round(br.width), h: Math.round(br.height) }, nextBox: { w: Math.round(nr.width), h: Math.round(nr.height) },
          artExample: !!(art && art.querySelector('.example-tag')), artFits: !!ar && ar.width > 10 && ar.height > 10 && ar.right <= innerWidth + 1,
          sw: document.documentElement.scrollWidth, iw: innerWidth, focusHeading: !!(cur && document.activeElement === cur.querySelector('h2')),
          ctrlHidden: root.querySelector('[data-tut-controls]').hidden,
        };
      });
      const word = de ? 'Schritt' : 'Step'; const von = de ? 'von' : 'of';
      const b = await readTut();
      const ok1 = b.shown === 1 && b.id === 'step-1' && b.count === `${word} 1 ${von} 8` && b.on === 1 && b.backDisabled && !b.nextDisabled && b.artExample && b.artFits && b.backBox.h >= 47.5 && b.nextBox.h >= 47.5 && b.sw <= b.iw + 1 && !b.ctrlHidden;
      results.tutorial.push({ width, route, step1: b, ok: ok1 });
      if (!ok1) { results.failures++; console.log('TUT STEP 1', width, route, JSON.stringify(b)); }
      const tutChrome = await page.evaluate(() => {
        const root = document.querySelector('[data-tutorial]');
        const skip = root.querySelector('[data-tut-skip]');
        const sr = skip ? skip.getBoundingClientRect() : null;
        const scs = skip ? getComputedStyle(skip) : null;
        const label = document.getElementById(root.getAttribute('aria-labelledby') || '');
        const ctrl = root.querySelector('[data-tut-controls]');
        return {
          role: root.getAttribute('role') || '', modal: root.getAttribute('aria-modal') || '', name: label ? label.textContent.trim() : '',
          skipText: skip ? skip.textContent.trim() : '', skipH: sr ? Math.round(sr.height) : 0, skipVisible: !!sr && sr.width > 0 && sr.height > 0 && scs.display !== 'none' && scs.visibility !== 'hidden', skipBeforeControls: !!(skip && ctrl && (skip.compareDocumentPosition(ctrl) & Node.DOCUMENT_POSITION_FOLLOWING)),
          returnTarget: !!document.querySelector('[data-tut-return]'), closedHidden: !document.querySelector('[data-tut-closed]') || document.querySelector('[data-tut-closed]').hidden,
        };
      });
      const skipTextExp = de ? 'Tutorial überspringen' : 'Skip tutorial';
      const chromeOk = tutChrome.role === 'dialog' && tutChrome.modal === 'false' && !!tutChrome.name && tutChrome.skipText === skipTextExp && tutChrome.skipH >= 44 && tutChrome.skipVisible && tutChrome.skipBeforeControls && tutChrome.returnTarget && tutChrome.closedHidden;
      results.tutorial.push({ width, route, chrome: tutChrome, chromeOk });
      if (!chromeOk) { results.failures++; console.log('TUT DIALOG / SKIP', width, route, JSON.stringify(tutChrome)); }
      for (let n = 2; n <= 8; n++) {
        await page.click('[data-tut-next]');
        await page.waitForTimeout(130);
        const s = await readTut();
        const okN = s.shown === 1 && s.id === `step-${n}` && s.hash === `#step-${n}` && s.on === n && s.count === `${word} ${n} ${von} 8` && s.focusHeading && s.artExample && s.artFits && s.sw <= s.iw + 1 && (n === 8 ? s.nextDisabled && !s.backDisabled : !s.nextDisabled && !s.backDisabled);
        if (!okN) { results.failures++; console.log('TUT NEXT', width, route, n, JSON.stringify(s)); }
        if (n === 6) {
          const cards = await page.evaluate(() => [...document.querySelectorAll('#step-6 .tut-mini')].filter((c) => c.getBoundingClientRect().height > 1).map((c) => c.textContent.replace(/\s+/g, ' ').trim()));
          const expLabel = de ? 'Beispieldaten · kein echtes Konto' : 'Example data · not a real account';
          results.tutorial.push({ width, route, step6Cards: cards.length, labelsOk: cards.every((c) => c.includes(expLabel)) });
          if (cards.length !== 5 || cards.some((c) => !c.includes(expLabel))) { results.failures++; console.log('TUT EXAMPLE CARDS', width, route, JSON.stringify(cards)); }
          const demo = await page.evaluate(() => {
            const box = document.querySelector('#step-6 [data-tut-demo]');
            if (!box) return null;
            const btns = [...box.querySelectorAll('[data-demo-btn]')];
            const sizes = btns.map((b) => { const r = b.getBoundingClientRect(); return Math.min(r.width, r.height); });
            const reset = box.querySelector('[data-demo-reset]');
            const rr = reset ? reset.getBoundingClientRect() : null;
            const out = box.querySelector('[data-demo-out]');
            return { labels: btns.map((b) => b.textContent.trim()), minBtn: Math.round(Math.min(...sizes) * 10) / 10, resetText: reset ? reset.textContent.trim() : '', resetH: rr ? Math.round(rr.height) : 0, intro: out ? out.textContent.trim() : '', example: !!box.querySelector('.example-tag'), role: out ? out.getAttribute('role') : '', live: out ? out.getAttribute('aria-live') : '', hasAudio: !!document.querySelector('audio,video') };
          });
          const demoLabelsExp = de ? ['Start', 'Stopp', 'Bewerten', 'Fertig'] : ['Start', 'Stop', 'Rate', 'Done'];
          const demoResetExp = de ? 'Demo zurücksetzen' : 'Reset demo';
          const demoLinesExp = de ? ['Mit 4 von 5 bewertet', 'Nichts wurde an den Bot gesendet', 'Gestartet um 19:42', 'Gestoppt. 28 min gezählt'] : ['Rated 4 of 5', 'Nothing was sent to the bot', 'Started at 19:42', 'Stopped. 28 min counted'];
          const demoOk = !!demo && JSON.stringify(demo.labels) === JSON.stringify(demoLabelsExp) && demo.minBtn >= 44 && demo.resetText === demoResetExp && demo.resetH >= 44 && demo.example && demo.role === 'status' && demo.live === 'polite' && !demo.hasAudio && demo.intro.length > 10;
          const botReqs = [];
          const onReq = (r) => { if (/discord\.com\/api|discordapp\.com\/api|roblox\.com\/api/.test(r.url())) botReqs.push(r.url()); };
          page.on('request', onReq);
          for (const [btn, idx] of [['rate', 0], ['done', 1], ['start', 2], ['stop', 3]]) {
            await page.click(`#step-6 [data-demo-btn="${btn}"]`);
            await page.waitForTimeout(50);
          }
          const demoAfter = await page.evaluate(() => {
            const box = document.querySelector('#step-6 [data-tut-demo]');
            return { out: box.querySelector('[data-demo-out]').textContent.trim(), pressed: [...box.querySelectorAll('[data-demo-btn]')].map((b) => b.getAttribute('aria-pressed')) };
          });
          const orderOk = demoLinesExp.every((t) => demoAfter.out.includes(t)) && demoAfter.pressed.every((p) => p === 'true');
          await page.focus('#step-6 [data-demo-btn="start"]');
          await page.keyboard.press('Enter');
          await page.keyboard.press('Tab');
          await page.click('#step-6 [data-demo-reset]');
          await page.waitForTimeout(60);
          const demoReset = await page.evaluate(() => {
            const box = document.querySelector('#step-6 [data-tut-demo]');
            return { out: box.querySelector('[data-demo-out]').textContent.trim(), pressed: [...box.querySelectorAll('[data-demo-btn]')].map((b) => b.getAttribute('aria-pressed')) };
          });
          page.off('request', onReq);
          const demoResetOk = !!demo && demoReset.out === demo.intro && demoReset.pressed.every((p) => p === 'false');
          results.tutorial.push({ width, route, demo, demoAfter, demoReset, botReqs });
          if (!demoOk || !orderOk || !demoResetOk || botReqs.length) { results.failures++; console.log('TUT DEMO', width, route, JSON.stringify({ demo, demoAfter, demoReset, ok: { demoOk, orderOk, demoResetOk, botReqs } })); }
        }
        if (n === 8) {
          const fin = await page.evaluate(() => {
            const box = document.querySelector('#step-8 [data-tut-finish]');
            if (!box) return null;
            const a = box.querySelector('a[href]'); const b = box.querySelector('button[data-copy]');
            const ar = a ? a.getBoundingClientRect() : null; const br = b ? b.getBoundingClientRect() : null;
            const allFin = document.querySelectorAll('[data-tut-finish]').length;
            return { href: a ? a.getAttribute('href') : '', copy: b ? b.getAttribute('data-copy') : '', label: b ? b.textContent.trim() : '', aH: ar ? Math.round(ar.height) : 0, bH: br ? Math.round(br.height) : 0, allFin, artExample: !!box.closest('.tut-step__art').querySelector('.example-tag') };
          });
          const finLabelExp = de ? 'Einladungslink kopieren' : 'Copy invite link';
          const finOk = !!fin && fin.href === CONFIG.inviteUrl && fin.copy === CONFIG.inviteUrl && fin.label === finLabelExp && fin.aH >= 44 && fin.bH >= 44 && fin.allFin === 1 && fin.artExample;
          results.tutorial.push({ width, route, finish: fin, finOk });
          if (!finOk) { results.failures++; console.log('TUT FINISH ACTION', width, route, JSON.stringify(fin)); }
        }
      }
      await page.click('[data-tut-back]');
      await page.waitForTimeout(110);
      const b7 = await readTut();
      if (!(b7.id === 'step-7' && b7.hash === '#step-7' && !b7.nextDisabled)) { results.failures++; console.log('TUT BACK', width, route, JSON.stringify(b7)); }
      await page.focus('[data-tut-next]');
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(110);
      const k8 = await readTut();
      await page.keyboard.press('ArrowLeft');
      await page.waitForTimeout(110);
      const k7 = await readTut();
      if (!(k8.id === 'step-8' && k7.id === 'step-7')) { results.failures++; console.log('TUT KEYS', width, route, k8.id, k7.id); }
      await page.goto(BASE + route + (de ? '#step-5' : '#step-3'), { waitUntil: 'load' });
      await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await page.waitForTimeout(220);
      const dl = await readTut();
      const expN = de ? 5 : 3;
      if (!(dl.shown === 1 && dl.id === `step-${expN}` && dl.count === `${word} ${expN} ${von} 8` && dl.on === expN)) { results.failures++; console.log('TUT DEEPLINK', width, route, JSON.stringify(dl)); }
      const beforeTap = dl.id;
      const shellBox = await page.locator('.tut-shell').boundingBox();
      if (shellBox) {
        await page.touchscreen.tap(shellBox.x + shellBox.width / 2, shellBox.y + 40);
        await page.waitForTimeout(120);
        const afterTap = await readTut();
        if (afterTap.id !== beforeTap) { results.failures++; console.log('TUT TAP CHANGED', width, route, afterTap.id); }
      }
      // Escape closes the dialog and focus returns to the page heading; Skip does the same.
      await page.goto(BASE + route + (de ? '#step-4' : '#step-2'), { waitUntil: 'load' });
      await page.waitForTimeout(220);
      await page.focus('[data-tut-next]');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(120);
      const esc = await page.evaluate(() => {
        const root = document.querySelector('[data-tutorial]'); const closed = document.querySelector('[data-tut-closed]'); const ret = document.querySelector('[data-tut-return]');
        return { rootHidden: root.hidden, closedShown: !!closed && !closed.hidden, closedText: closed ? closed.textContent.trim() : '', focusReturned: !!ret && document.activeElement === ret, tag: document.activeElement ? document.activeElement.tagName : '' };
      });
      const escOk = esc.rootHidden && esc.closedShown && esc.closedText.length > 10 && esc.focusReturned;
      if (!escOk) { results.failures++; console.log('TUT ESCAPE', width, route, JSON.stringify(esc)); }
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.waitForTimeout(220);
      await page.click('[data-tut-skip]');
      await page.waitForTimeout(120);
      const sk = await page.evaluate(() => {
        const root = document.querySelector('[data-tutorial]'); const closed = document.querySelector('[data-tut-closed]'); const ret = document.querySelector('[data-tut-return]');
        return { rootHidden: root.hidden, closedShown: !!closed && !closed.hidden, focusReturned: !!ret && document.activeElement === ret, closedText: closed ? closed.textContent.trim() : '' };
      });
      results.tutorial.push({ width, route, escape: esc, skip: sk });
      if (!(sk.rootHidden && sk.closedShown && sk.focusReturned && sk.closedText.length > 10)) { results.failures++; console.log('TUT SKIP CLOSE', width, route, JSON.stringify(sk)); }
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await page.waitForTimeout(200);
      await page.screenshot({ path: `${OUT}/${slug}-${width}.png` });
      results.screenshots.push(`${OUT}/${slug}-${width}.png`);
      await page.goto(BASE + route + '#step-6', { waitUntil: 'load' });
      await page.waitForTimeout(250);
      await page.screenshot({ path: `${OUT}/${slug}-step6-${width}.png` });
      results.screenshots.push(`${OUT}/${slug}-step6-${width}.png`);
    }
  }
  // No-JavaScript fallback: all eight steps readable and the buttons stay hidden.
  {
    const nctx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    const np = await nctx.newPage();
    await np.goto(BASE + '/tutorial', { waitUntil: 'load' });
    const steps = await np.locator('[data-tut-step]').count();
    let visible = 0; for (let i = 1; i <= 8; i++) if (await np.locator(`#step-${i}`).isVisible()) visible++;
    const ctrlHidden = !(await np.locator('[data-tut-controls]').isVisible());
    const nsText = (await np.locator('.tut-noscript').allTextContents()).join(' ');
    if (!(steps === 8 && visible === 8 && ctrlHidden && nsText.includes('All eight steps are shown below'))) { results.failures++; console.log('TUT NOJS', JSON.stringify({ steps, visible, ctrlHidden, nsText })); }
    await np.screenshot({ path: `${OUT}/tutorial-nojs-390.png` });
    results.screenshots.push(`${OUT}/tutorial-nojs-390.png`);
    await nctx.close();
  }

  // ---------- Site 4.1.0 design pass: accents, next page card, glass area, changed page shots 390 + 320 ----------
  results.design = { pages: [], accentIds: [], hero: null, theme: null, compare: null, day: null, scroll: null, status: null, themeMobile: null, nav: null, reducedMotion: null, reducedTransparency: null, notFound: null };
  const accentSeen = new Set();
  const CHANGED_PAGES = [
    ['/', 'home'], ['/tutorial', 'tutorial'], ['/compare', 'compare'], ['/pacts', 'pacts'], ['/features', 'features'], ['/setup', 'setup'], ['/listing', 'listing'], ['/faq', 'faq'], ['/changelog', 'changelog'], ['/glass', 'glass'], ['/game', 'game'], ['/status', 'status'], ['/404.html', '404'],
    ['/de/', 'de-home'], ['/de/tutorial', 'de-tutorial'], ['/de/compare', 'de-compare'], ['/de/pacts', 'de-pacts'], ['/de/features', 'de-features'], ['/de/setup', 'de-setup'], ['/de/listing', 'de-listing'], ['/de/faq', 'de-faq'], ['/de/changelog', 'de-changelog'], ['/de/glass', 'de-glass'], ['/de/game', 'de-game'], ['/de/status', 'de-status'],
    ['/playground', 'playground'], ['/de/playground', 'de-playground'], ['/boards', 'boards'], ['/privacy', 'privacy'],
  ];
  for (const width of [390, 402, 320]) {
    await page.setViewportSize({ width, height: HEIGHTS[width] });
    for (const [route, slug] of CHANGED_PAGES) {
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await page.waitForTimeout(220);
      const dm = await page.evaluate(() => {
        const vw = innerWidth, vh = innerHeight, q = (vw * vh) / 4;
        const chip = document.querySelector('[data-page-accent]');
        const accent = chip ? (chip.getAttribute('data-page-accent') || '') : '';
        const chipGlyphEl = chip ? chip.querySelector('.page-accent__glyph') : null;
        const chipGlyph = chipGlyphEl ? (chipGlyphEl.getAttribute('data-glyph') || '') : '';
        const chipName = chipGlyphEl ? ((chipGlyphEl.querySelector('.pglyph__word') || {}).textContent || '').trim() : '';
        const chipWord = chip ? ((chip.querySelector('.page-accent__word') || {}).textContent || '').trim() : '';
        const np = document.querySelector('[data-next-page]');
        const npCard = np ? np.querySelector('.next-page__card') : null;
        const npLinks = np ? np.querySelectorAll('a').length : 0;
        const npLine = np ? ((np.querySelector('.next-page__ink p') || {}).textContent || '').trim() : '';
        const npArrow = np ? ((np.querySelector('.next-page__arrow') || {}).textContent || '').trim() : '';
        const npRect = npCard ? npCard.getBoundingClientRect() : null;
        const glasses = [...document.querySelectorAll('.glass')].filter((el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 1 && r.height > 1 && cs.display !== 'none' && cs.visibility !== 'hidden' && (el.checkVisibility ? el.checkVisibility() : true); }).map((el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { cls: String(el.className || '').slice(0, 60), w: Math.round(r.width), h: Math.round(r.height), area: Math.round(r.width * r.height), blur: (cs.backdropFilter || cs.webkitBackdropFilter || 'none'), big: r.width * r.height > q }; });
        const big = glasses.filter((g) => g.blur && g.blur !== 'none' && g.big && !/next-step|next-page/.test(g.cls));
        return {
          accent, chipGlyph: chipGlyph.trim(), chipName, chipWord: chipWord.trim(), npLinks, npLineLen: npLine.length, npArrow, npFits: !!npRect && npRect.right <= vw + 1 && npRect.left >= -1, npH: npRect ? Math.round(npRect.height) : 0,
          sw: document.documentElement.scrollWidth, vw,
          big,
          nfGlass: !!document.querySelector('.notfound__card.glass'), nfLinks: [...document.querySelectorAll('.nf-map a')].map((a) => a.getAttribute('href')), nfTexts: [...document.querySelectorAll('.nf-map a')].map((a) => a.textContent.replace(/\s+/g, ' ').trim()),
          cmpAlt: document.querySelectorAll('.cmp-alt li').length, cmpAltTitle: ((document.querySelector('.cmp-alt h3') || {}).textContent || '').trim(),
        };
      });
      accentSeen.add(dm.accent);
      const de = route.startsWith('/de/');
      const GLYPH_IDS = ['beat', 'gate', 'arc', 'rhythm', 'peak', 'stamp', 'shelf', 'radar', 'trio', 'dusk', 'seal', 'break'];
      const GLYPH_NAMES = { beat: 'Beat', gate: 'Gate', arc: 'Arc', rhythm: 'Rhythm', peak: 'Peak', stamp: 'Stamp', shelf: 'Shelf', radar: 'Radar', trio: 'Trio', dusk: 'Dusk', seal: 'Seal', break: 'Break' };
      const ok = GLYPH_IDS.includes(dm.accent) && dm.chipGlyph === dm.accent && dm.chipName === GLYPH_NAMES[dm.accent] && dm.chipWord.includes('·') && dm.chipWord.length > 5 && dm.npLinks === 1 && dm.npLineLen > 8 && dm.npArrow === '→' && dm.npFits && dm.npH >= 56 && dm.sw <= dm.vw + 1 && dm.big.length === 0;
      const extra = [];
      if (slug === '404') { if (!(dm.nfGlass && JSON.stringify(dm.nfLinks) === JSON.stringify(['/', '/tutorial', '/features', '/status']) && dm.nfTexts.every((t) => t.length > 5))) extra.push('404 map'); }
      if (slug === '404' || slug === 'de-home') { /* de-compare checked below */ }
      if (slug === 'compare' || slug === 'de-compare') { if (!(dm.cmpAlt === 10 && dm.cmpAltTitle.length > 6)) extra.push('compare alt'); }
      results.design.pages.push({ width, route, accent: dm.accent, chipName: dm.chipName, big: dm.big, ok: ok && !extra.length });
      if (!ok || extra.length) { results.failures++; console.log('DESIGN PAGE', width, route, JSON.stringify({ accent: dm.accent, chipGlyph: dm.chipGlyph, chipWord: dm.chipWord, npLinks: dm.npLinks, npLineLen: dm.npLineLen, npArrow: dm.npArrow, npFits: dm.npFits, npH: dm.npH, big: dm.big, extra })); }
      const file = `${OUT}/v431-${slug}-${width}.png`;
      await page.screenshot({ path: file });
      results.screenshots.push(file);
    }
  }
  results.design.accentIds = [...accentSeen].sort();
  if (!(results.design.accentIds.length === 12 && ['beat', 'gate', 'arc', 'rhythm', 'peak', 'stamp', 'shelf', 'radar', 'trio', 'dusk', 'seal', 'break'].every((a) => accentSeen.has(a)))) { results.failures++; console.log('DESIGN ACCENTS', JSON.stringify(results.design.accentIds)); }

  // Desktop 1280: live glass hero stage, theme switch, compare slider + text alternative.
  {
    const dctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
    const dp = await dctx.newPage();
    await dp.goto(BASE + '/', { waitUntil: 'load' });
    await dp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await dp.waitForTimeout(280);
    const sb = await dp.locator('[data-hero-stage]').boundingBox();
    if (sb) { await dp.mouse.move(sb.x + sb.width * 0.74, sb.y + sb.height * 0.28); await dp.waitForTimeout(220); }
    const hero = await dp.evaluate(() => {
      const stage = document.querySelector('[data-hero-stage]'); const hub = document.querySelector('[data-hero-hub]'); const line = document.querySelector('.hero-pulse__line'); const path = document.querySelector('.hero-pulse path');
      const stageBox = stage ? stage.getBoundingClientRect() : null; const hubBox = hub ? hub.getBoundingClientRect() : null;
      const hcs = hub ? getComputedStyle(hub) : null; const lcs = line ? getComputedStyle(line) : null; const scs = stage ? getComputedStyle(stage) : null;
      return {
        stage: !!stage, glass: !!stage && stage.classList.contains('glass'), hub: !!hub, pulse: !!line && !!path, pathStroke: path ? getComputedStyle(path).stroke : '',
        hx: hub ? hub.style.getPropertyValue('--hx') : '', hy: hub ? hub.style.getPropertyValue('--hy') : '', hubTransform: hcs ? hcs.transform : '',
        stageBlur: scs ? (scs.backdropFilter || scs.webkitBackdropFilter || '') : '', stageRadius: scs ? scs.borderTopLeftRadius : '',
        stageFits: !!stageBox && stageBox.width <= 580 && stageBox.height > 100 && (stageBox.width * stageBox.height) > 20000,
        hubFits: !!hubBox && !!stageBox && hubBox.top >= stageBox.top - 1 && hubBox.bottom <= stageBox.bottom + 1 && hubBox.left >= stageBox.left - 1 && hubBox.right <= stageBox.right + 1,
        lineAnim: lcs ? lcs.animationName : '', lineIter: lcs ? lcs.animationIterationCount : '', lineDur: lcs ? lcs.animationDuration : '',
        dayCards: document.querySelectorAll('[data-day-card]').length, dayTags: document.querySelectorAll('[data-day-card] .example-tag').length, dayNums: [...document.querySelectorAll('[data-day-num]')].map((n) => n.textContent.trim()),
        heroTag: !!stage && !!stage.querySelector('.example-tag'), stats: stage ? stage.querySelectorAll('.hero-hub__stat').length : 0,
        greyGlow: stage ? stage.classList.contains('lg-glow') : false,
      };
    });
    results.design.hero = hero;
    const heroOk = hero.stage && hero.glass && hero.hub && hero.pulse && hero.pathStroke === 'rgb(255, 45, 63)' && /-?\d+(\.\d+)?deg/.test(hero.hx) && /-?\d+(\.\d+)?deg/.test(hero.hy) && hero.hubTransform !== 'none' && hero.hubTransform !== '' && /blur\(8px\)/.test(hero.stageBlur) && hero.stageFits && hero.hubFits && hero.lineAnim === 'pulseDraw' && hero.lineIter === '1' && hero.dayCards === 3 && hero.dayTags === 3 && JSON.stringify(hero.dayNums) === JSON.stringify(['1 h 40 min', '5 h 00 min', '3 h 10 min']) && hero.heroTag && hero.stats === 3 && hero.greyGlow;
    if (!heroOk) { results.failures++; console.log('HERO STAGE', JSON.stringify(hero)); }
    await dp.mouse.move(4, 4);
    await dp.waitForTimeout(480);
    const heroFlat = await dp.evaluate(() => { const hub = document.querySelector('[data-hero-hub]'); return { hx: hub.style.getPropertyValue('--hx'), t: getComputedStyle(hub).transform }; });
    if (heroFlat.hx || (heroFlat.t !== 'none' && heroFlat.t !== 'matrix(1, 0, 0, 1, 0, 0)')) { results.failures++; console.log('HERO TILT RESET', JSON.stringify(heroFlat)); }
    await dp.screenshot({ path: `${OUT}/hero-1280.png` });
    results.screenshots.push(`${OUT}/hero-1280.png`);
    // Theme switch: defaults dark, remembers light, label is verb + thing, glass stays glass.
    const th0 = await dp.evaluate(() => { const b = document.querySelector('.nav-actions [data-theme-toggle]'); const r = b ? b.getBoundingClientRect() : null; const lab = b ? b.querySelector('[data-theme-label]') : null; return { theme: document.documentElement.getAttribute('data-theme'), stored: (() => { try { return localStorage.getItem('pulse-theme'); } catch (e) { return null; } })(), label: lab ? lab.textContent.trim() : '', visible: !!r && r.width > 0 && r.height >= 44, bg: getComputedStyle(document.body).backgroundColor }; });
    await dp.click('.nav-actions [data-theme-toggle]');
    await dp.waitForTimeout(220);
    const th1 = await dp.evaluate(() => { const b = document.querySelector('.nav-actions [data-theme-toggle]'); const card = document.querySelector('.overview-card.glass'); const lab = b ? b.querySelector('[data-theme-label]') : null; return { theme: document.documentElement.getAttribute('data-theme'), stored: (() => { try { return localStorage.getItem('pulse-theme'); } catch (e) { return null; } })(), label: lab ? lab.textContent.trim() : '', pressed: b ? b.getAttribute('aria-pressed') : '', bg: getComputedStyle(document.body).backgroundColor, cardBackdrop: card ? (getComputedStyle(card).backdropFilter || getComputedStyle(card).webkitBackdropFilter || '') : '', cardBg: card ? getComputedStyle(card).backgroundColor : '' }; });
    await dp.screenshot({ path: `${OUT}/home-light-1280.png` });
    results.screenshots.push(`${OUT}/home-light-1280.png`);
    await dp.reload({ waitUntil: 'load' });
    await dp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await dp.waitForTimeout(180);
    const th2 = await dp.evaluate(() => { const b = document.querySelector('.nav-actions [data-theme-toggle]'); const lab = b ? b.querySelector('[data-theme-label]') : null; return { theme: document.documentElement.getAttribute('data-theme'), label: lab ? lab.textContent.trim() : '', stored: (() => { try { return localStorage.getItem('pulse-theme'); } catch (e) { return null; } })() }; });
    await dp.click('.nav-actions [data-theme-toggle]');
    await dp.waitForTimeout(160);
    const th3 = await dp.evaluate(() => { const b = document.querySelector('.nav-actions [data-theme-toggle]'); const lab = b ? b.querySelector('[data-theme-label]') : null; return { theme: document.documentElement.getAttribute('data-theme'), label: lab ? lab.textContent.trim() : '', stored: (() => { try { return localStorage.getItem('pulse-theme'); } catch (e) { return null; } })() }; });
    results.design.theme = { dark: th0, light: th1, reload: th2, back: th3 };
    const themeOk = th0.theme === null && th0.label === 'Switch to light' && th0.visible && th1.theme === 'light' && th1.stored === 'light' && th1.label === 'Switch to dark' && th1.pressed === 'true' && th1.bg !== th0.bg && /blur\(/.test(th1.cardBackdrop) && th2.theme === 'light' && th2.label.includes('Switch to dark') && th2.stored === 'light' && th3.theme === null && th3.stored === 'dark' && th3.label === 'Switch to light';
    if (!themeOk) { results.failures++; console.log('THEME SWITCH', JSON.stringify(results.design.theme)); }
    // Compare slider at 1280: drag, arrow keys, text alternative.
    await dp.goto(BASE + '/compare', { waitUntil: 'load' });
    await dp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await dp.waitForTimeout(260);
    await dp.locator('[data-cmp-slider]').scrollIntoViewIfNeeded();
    await dp.waitForTimeout(120);
    const cmpInit = await dp.evaluate(() => {
      const shell = document.querySelector('[data-cmp-slider]'); const range = document.querySelector('[data-cmp-range]'); const alt = document.querySelector('[data-cmp-alt]');
      const sr = shell ? shell.getBoundingClientRect() : null; const ar = alt ? alt.getBoundingClientRect() : null;
      return { present: !!shell && !!range, type: range ? range.type : '', value: range ? range.value : '', split: shell ? shell.style.getPropertyValue('--split') : '', aria: range ? range.getAttribute('aria-label') : '', valuetext: range ? range.getAttribute('aria-valuetext') : '', altLis: alt ? alt.querySelectorAll('li').length : 0, altCols: alt ? alt.querySelectorAll('.cmp-alt__cols > div').length : 0, altFits: !!ar && ar.left >= -1 && ar.right <= innerWidth + 1, shellFits: !!sr && sr.left >= -1 && sr.right <= innerWidth + 1, plainText: ((document.querySelector('.cmp-pane--plain') || {}).textContent || '').trim(), cardText: ((document.querySelector('.cmp-pane--card') || {}).textContent || '').trim(), transition: shell ? getComputedStyle(shell).transitionProperty : '' };
    });
    await dp.focus('[data-cmp-range]');
    for (let i = 0; i < 3; i++) await dp.keyboard.press('ArrowRight');
    await dp.waitForTimeout(100);
    const cmpKeys = await dp.evaluate(() => { const shell = document.querySelector('[data-cmp-slider]'); const range = document.querySelector('[data-cmp-range]'); return { value: range.value, split: shell.style.getPropertyValue('--split'), valuetext: range.getAttribute('aria-valuetext') }; });
    const rb = await dp.locator('[data-cmp-range]').boundingBox();
    let cmpDrag = null;
    if (rb) {
      await dp.mouse.move(rb.x + rb.width * 0.53, rb.y + rb.height / 2);
      await dp.mouse.down();
      await dp.mouse.move(rb.x + rb.width * 0.74, rb.y + rb.height / 2, { steps: 10 });
      await dp.mouse.up();
      await dp.waitForTimeout(120);
      cmpDrag = await dp.evaluate(() => { const shell = document.querySelector('[data-cmp-slider]'); const range = document.querySelector('[data-cmp-range]'); return { value: Number(range.value), split: shell.style.getPropertyValue('--split') }; });
    }
    await dp.screenshot({ path: `${OUT}/compare-1280.png` });
    results.screenshots.push(`${OUT}/compare-1280.png`);
    const cmpOk = cmpInit.present && cmpInit.type === 'range' && cmpInit.value === '50' && cmpInit.split === '50%' && cmpInit.aria.length > 12 && /50 percent/.test(cmpInit.valuetext) && cmpInit.altLis === 10 && cmpInit.altCols === 2 && cmpInit.altFits && cmpInit.shellFits && /Never asked/.test(cmpInit.plainText) && /1 h 40 min/.test(cmpInit.cardText) && cmpKeys.value === '53' && cmpKeys.split === '53%' && /53 percent/.test(cmpKeys.valuetext) && !!cmpDrag && cmpDrag.value > 60 && cmpDrag.split === cmpDrag.value + '%';
    results.design.compare = { init: cmpInit, keys: cmpKeys, drag: cmpDrag };
    if (!cmpOk) { results.failures++; console.log('COMPARE SLIDER', JSON.stringify(results.design.compare)); }
    // 1280 tutorial back-to-top is hidden on desktop.
    await dp.goto(BASE + '/tutorial', { waitUntil: 'load' });
    await dp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await dp.waitForTimeout(200);
    await dp.evaluate(() => window.scrollTo(0, 900));
    await dp.waitForTimeout(160);
    const btDesk = await dp.evaluate(() => { const b = document.querySelector('[data-back-top]'); const cs = b ? getComputedStyle(b) : null; const bar = document.querySelector('[data-read-progress] span'); return { display: cs ? cs.display : '', visible: !!b && b.getBoundingClientRect().width > 0 && !b.hidden, progress: bar ? bar.style.transform : '' }; });
    if (!(btDesk.display === 'none' && !btDesk.visible && /scaleX/.test(btDesk.progress))) { results.failures++; console.log('DESKTOP BACK TOP', JSON.stringify(btDesk)); }
    results.design.nav = btDesk;
    await dctx.close();
  }

  // Mobile 390: day strip fill, headings settle, theme in the sheet, progress + back-to-top, status beat, 404 map.
  await page.setViewportSize({ width: 390, height: 844 });
  {
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await page.waitForTimeout(220);
    const top = await page.evaluate(() => { const bt = document.querySelector('[data-back-top]'); return { hidden: bt ? bt.hidden : null, display: bt ? getComputedStyle(bt).display : '', progressBar: !!document.querySelector('[data-read-progress]') }; });
    if (!(top.hidden === true && top.progressBar === false)) { results.failures++; console.log('PHONE TOP PILL', JSON.stringify(top)); }
    await page.locator('#your-day').scrollIntoViewIfNeeded();
    await page.waitForTimeout(950);
    const day1 = await page.evaluate(() => { const cards = [...document.querySelectorAll('[data-day-card]')]; return { n: cards.length, filled: cards.filter((c) => c.classList.contains('is-filled')).length, nums: cards.map((c) => ((c.querySelector('[data-day-num]') || {}).textContent || '').trim()), tags: cards.map((c) => c.querySelectorAll('.example-tag').length), bars: cards.map((c) => { const i = c.querySelector('.day-card__bar i'); return i ? getComputedStyle(i).transform : ''; }), inkSolid: cards.map((c) => { const k = c.querySelector('.day-card__ink'); const cs = k ? getComputedStyle(k) : null; return cs ? (cs.backdropFilter || 'none') : 'missing'; }) }; });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.locator('#your-day').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const day2 = await page.evaluate(() => ({ filled: [...document.querySelectorAll('[data-day-card]')].filter((c) => c.classList.contains('is-filled')).length, nums: [...document.querySelectorAll('[data-day-num]')].map((n) => n.textContent.trim()) }));
    const dayOk = day1.n === 3 && day1.filled === 3 && JSON.stringify(day1.nums) === JSON.stringify(['1 h 40 min', '5 h 00 min', '3 h 10 min']) && day1.tags.every((n) => n >= 1) && day1.bars.every((t) => /matrix\(1, 0, 0, 1|matrix\(0?\.9|scaleX\(1\)/.test(t) || t === 'none') && day1.inkSolid.every((b) => b === 'none') && day2.filled === 3 && JSON.stringify(day2.nums) === JSON.stringify(day1.nums);
    results.design.day = { day1, day2 };
    if (!dayOk) { results.failures++; console.log('DAY STRIP', JSON.stringify(results.design.day)); }
    await page.evaluate(() => { const h = document.getElementById('overview-title'); if (h) h.scrollIntoView({ block: 'center' }); });
    await page.waitForTimeout(700);
    const settle1 = await page.evaluate(() => { const h = document.getElementById('overview-title'); const r = h ? h.getBoundingClientRect() : null; return { present: !!h, settled: !!h && h.classList.contains('is-settled'), opacity: h ? getComputedStyle(h).opacity : '', inView: !!r && r.top < innerHeight && r.bottom > 0 }; });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(180);
    await page.evaluate(() => { const h = document.getElementById('overview-title'); if (h) h.scrollIntoView({ block: 'center' }); });
    await page.waitForTimeout(320);
    const settle2 = await page.evaluate(() => { const h = document.getElementById('overview-title'); return { settled: !!h && h.classList.contains('is-settled'), opacity: h ? getComputedStyle(h).opacity : '' }; });
    if (!(settle1.present && settle1.settled && settle1.opacity === '1' && settle2.settled && settle2.opacity === '1')) { results.failures++; console.log('HEADING SETTLE', JSON.stringify({ settle1, settle2 })); }
    await page.evaluate(() => window.scrollTo(0, 1100));
    await page.waitForTimeout(180);
    const pill = await page.evaluate(() => { const b = document.querySelector('[data-back-top]'); const r = b ? b.getBoundingClientRect() : null; const cs = b ? getComputedStyle(b) : null; return { hidden: b ? b.hidden : null, visible: !!r && !b.hidden && r.width > 0 && r.height >= 44 && r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1, text: b ? b.textContent.replace(/\s+/g, ' ').trim() : '', glass: !!b && b.classList.contains('glass'), pos: cs ? cs.position : '' }; });
    if (!(pill.hidden === false && pill.visible && pill.text.includes('Back to top') && pill.glass && pill.pos === 'fixed')) { results.failures++; console.log('BACK TOP PILL', JSON.stringify(pill)); }
    await page.screenshot({ path: `${OUT}/home-backtop-390.png` });
    results.screenshots.push(`${OUT}/home-backtop-390.png`);
    // Theme switch in the mobile sheet, remember across reload, back to dark.
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(160);
    await page.click('.menu-toggle');
    await page.waitForTimeout(240);
    const mt0 = await page.evaluate(() => { const b = document.querySelector('.mobile-nav [data-theme-toggle]'); const r = b ? b.getBoundingClientRect() : null; const lab = b ? b.querySelector('[data-theme-label]') : null; return { label: lab ? lab.textContent.trim() : '', visible: !!r && r.width > 0 && r.height >= 47.5 && r.bottom <= innerHeight + 1, fits: r ? r.left >= -1 && r.right <= innerWidth + 1 : false }; });
    await page.click('.mobile-nav [data-theme-toggle]');
    await page.waitForTimeout(200);
    const mt1 = await page.evaluate(() => ({ theme: document.documentElement.getAttribute('data-theme'), stored: (() => { try { return localStorage.getItem('pulse-theme'); } catch (e) { return null; } })() }));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(150);
    await page.screenshot({ path: `${OUT}/home-light-390.png` });
    results.screenshots.push(`${OUT}/home-light-390.png`);
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(220);
    const mt2 = await page.evaluate(() => { const b = document.querySelector('.mobile-nav [data-theme-toggle]'); const lab = b ? b.querySelector('[data-theme-label]') : null; return { theme: document.documentElement.getAttribute('data-theme'), stored: (() => { try { return localStorage.getItem('pulse-theme'); } catch (e) { return null; } })(), menuLabel: lab ? lab.textContent.trim() : '' }; });
    await page.click('.menu-toggle');
    await page.waitForTimeout(200);
    await page.click('.mobile-nav [data-theme-toggle]');
    await page.waitForTimeout(160);
    const mt3 = await page.evaluate(() => ({ theme: document.documentElement.getAttribute('data-theme'), stored: (() => { try { return localStorage.getItem('pulse-theme'); } catch (e) { return null; } })() }));
    results.design.themeMobile = { mt0, mt1, mt2, mt3 };
    if (!(mt0.label === 'Switch to light' && mt0.visible && mt0.fits && mt1.theme === 'light' && mt1.stored === 'light' && mt2.theme === 'light' && mt2.menuLabel === 'Switch to dark' && mt2.stored === 'light' && mt3.theme === null && mt3.stored === 'dark')) { results.failures++; console.log('THEME MOBILE', JSON.stringify(results.design.themeMobile)); }
    await page.keyboard.press('Escape');
    // Long page progress bar + back-to-top + solid tutorial shell.
    await page.goto(BASE + '/tutorial', { waitUntil: 'load' });
    await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await page.waitForTimeout(240);
    const pr0 = await page.evaluate(() => { const bar = document.querySelector('[data-read-progress] span'); const shell = document.querySelector('.tut-shell'); const cs = shell ? getComputedStyle(shell) : null; const card = document.querySelector('#step-1 .tut-art-card.glass'); const ccs = card ? getComputedStyle(card) : null; return { progress: !!bar, tf: bar ? bar.style.transform : '', shellGlass: shell ? shell.classList.contains('glass') : true, shellBlur: cs ? (cs.backdropFilter || 'none') : 'missing', artBlur: ccs ? (ccs.backdropFilter || 'none') : 'missing' }; });
    await page.evaluate(() => window.scrollTo(0, 1300));
    await page.waitForTimeout(200);
    const pr1 = await page.evaluate(() => { const bar = document.querySelector('[data-read-progress] span'); const bt = document.querySelector('[data-back-top]'); return { tf: bar ? bar.style.transform : '', btHidden: bt ? bt.hidden : null, btVisible: !!bt && !bt.hidden && bt.getBoundingClientRect().width > 0 }; });
    results.design.scroll = { pr0, pr1 };
    const scOk = pr0.progress && /scaleX\(0/.test(pr0.tf) && !pr0.shellGlass && pr0.shellBlur === 'none' && /blur\(/.test(pr0.artBlur) && /scaleX\(0\.\d+/.test(pr1.tf) && !/scaleX\(0\.0000\)/.test(pr1.tf) && pr1.btHidden === false && pr1.btVisible;
    if (!scOk) { results.failures++; console.log('READ PROGRESS', JSON.stringify(results.design.scroll)); }
    // Status dot beats at the real poll interval from status.json, with the word live beside it.
    await page.goto(BASE + '/status', { waitUntil: 'load' });
    await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await page.waitForTimeout(500);
    const stEn = await page.evaluate(async () => {
      const data = await (await fetch('/status.json', { cache: 'no-store' })).json();
      const root = document.querySelector('[data-status-root]'); const dot = document.querySelector('.status-dot--beat'); const beat = document.querySelector('[data-status-beat]'); const live = document.querySelector('.status-live');
      const pseudo = dot ? getComputedStyle(dot, '::after') : null;
      return { poll: data.pollIntervalSeconds, interval: root ? getComputedStyle(root).getPropertyValue('--beat-interval').trim() : '', beatText: beat ? beat.textContent.trim() : '', pollAttr: beat ? beat.getAttribute('data-poll-seconds') : '', liveText: live ? live.textContent.trim() : '', animName: pseudo ? pseudo.animationName : '', animDur: pseudo ? pseudo.animationDuration : '', dotLabel: (document.querySelector('[data-status="statusLabel"]') || {}).textContent || '' };
    });
    await page.goto(BASE + '/de/status', { waitUntil: 'load' });
    await page.waitForTimeout(500);
    const stDe = await page.evaluate(async () => {
      const data = await (await fetch('/status.json', { cache: 'no-store' })).json();
      const root = document.querySelector('[data-status-root]'); const beat = document.querySelector('[data-status-beat]'); const live = document.querySelector('.status-live');
      return { poll: data.pollIntervalSeconds, interval: root ? getComputedStyle(root).getPropertyValue('--beat-interval').trim() : '', beatText: beat ? beat.textContent.trim() : '', liveText: live ? live.textContent.trim() : '' };
    });
    results.design.status = { en: stEn, de: stDe };
    const statusOk = stEn.poll === 10 && stEn.interval === stEn.poll + 's' && stEn.beatText === 'every ' + stEn.poll + ' s' && stEn.pollAttr === String(stEn.poll) && stEn.liveText === 'live' && stEn.animName === 'statusBeat' && stEn.animDur === stEn.poll + 's' && /live/i.test(stEn.dotLabel) && stDe.poll === 10 && stDe.interval === '10s' && stDe.beatText === 'alle 10 s' && stDe.liveText === 'live';
    if (!statusOk) { results.failures++; console.log('STATUS BEAT', JSON.stringify(results.design.status)); }
    // Real 404 response + glass map of the four main pages.
    const nfRes = await fetch(BASE + '/this-card-is-not-in-the-deck', { redirect: 'manual' });
    const nfHtml = await nfRes.text();
    const nfOk = nfRes.status === 404 && /notfound__card glass/.test(nfHtml) && /data-nf-map/.test(nfHtml) && (nfHtml.match(/class="nf-map__tile"/g) || []).length === 4;
    if (!nfOk) { results.failures++; console.log('404 RESPONSE', nfRes.status, nfHtml.length); }
  }

  // ---------- Site 4.2.0: iPhone Safari at 402x874, glass off, fixed ancestors, keyboard walk, targets, paste, help, skip ----------
  {
    const iphoneRoutes = ['/', '/tutorial', '/compare', '/pacts', '/features', '/setup', '/status', '/404.html', '/de/', '/de/tutorial', '/de/compare', '/de/pacts', '/de/features', '/de/setup'];
    const pctx402 = await browser.newContext({ viewport: { width: 402, height: 874 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
    const p402 = await pctx402.newPage();
    for (const route of iphoneRoutes) {
      await p402.goto(BASE + route, { waitUntil: 'load' });
      await p402.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await p402.waitForTimeout(160);
      const ip = await p402.evaluate(() => {
        const header = document.querySelector('.site-header'); const hcs = getComputedStyle(header); const hr = header.getBoundingClientRect();
        const hero = document.querySelector('.hero'); const field = document.querySelector('.pulse-field'); const back = document.querySelector('[data-back-top]'); const skip = document.querySelector('.skip-link');
        const fixedBad = [];
        for (const el of document.querySelectorAll('body *')) {
          if (getComputedStyle(el).position !== 'fixed') continue;
          for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
            const pc = getComputedStyle(p); const bf = pc.backdropFilter || pc.webkitBackdropFilter || 'none';
            const bad = (pc.transform && pc.transform !== 'none') || (pc.filter && pc.filter !== 'none') || (bf && bf !== 'none') || (pc.willChange && pc.willChange !== 'auto') || (pc.contain && pc.contain !== 'none');
            if (bad) { fixedBad.push({ el: String(el.className || el.tagName).slice(0, 40), anc: String(p.className || p.tagName).slice(0, 40), t: pc.transform, f: pc.filter, bf, wc: pc.willChange, ct: pc.contain }); break; }
          }
        }
        const help = document.querySelector('.help-link'); const footer = help ? help.closest('footer') : null; const bottom = footer ? footer.querySelector('.footer-bottom') : null;
        const skipLink = skip ? { href: skip.getAttribute('href'), text: skip.textContent.trim(), beforeHeader: !!(skip.compareDocumentPosition(header) & Node.DOCUMENT_POSITION_FOLLOWING) } : null;
        return {
          vw: innerWidth, vh: innerHeight, sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
          headerTop: Math.round(hr.top), headerH: Math.round(hr.height), headerDirect: header.parentElement === document.body, headerBlur: hcs.backdropFilter || hcs.webkitBackdropFilter || 'none', headerBg: hcs.backgroundColor,
          heroMin: hero ? getComputedStyle(hero).minHeight : '', heroH: hero ? Math.round(hero.getBoundingClientRect().height) : 0,
          fieldH: field ? Math.round(field.getBoundingClientRect().height) : 0, fieldDisplay: field ? getComputedStyle(field).display : '', beforeH: Math.round(parseFloat(getComputedStyle(document.body, '::before').height) || 0),
          backVisible: !!back && !back.hidden, viewportMeta: (document.querySelector('meta[name="viewport"]') || {}).content || '',
          fixedBad, help: help ? { text: help.textContent.trim(), href: help.getAttribute('href'), inFooter: !!footer, beforeBottom: !!(footer && bottom && (bottom.compareDocumentPosition(help) & Node.DOCUMENT_POSITION_PRECEDING)) } : null, skip: skipLink,
        };
      });
      const isDe = route.startsWith('/de/');
      const isHome = route === '/' || route === '/de/';
      const helpOk = !!ip.help && ip.help.inFooter && ip.help.beforeBottom && ip.help.text === (isDe ? 'Hilfe' : 'Help') && ip.help.href === (isDe ? '/de/tutorial#step-1' : '/tutorial#step-1');
      const skipOk = !!ip.skip && ip.skip.href === '#main' && ip.skip.text === (isDe ? 'Zum Hauptinhalt springen' : 'Skip to main content') && ip.skip.beforeHeader;
      const fieldOk = ip.fieldDisplay === 'none' || ip.fieldH >= 874;
      const heroOk = !isHome || (ip.heroMin === '874px' && ip.heroH >= 873 && ip.beforeH >= 874);
      if (!fieldOk) ip.fixedBad.push({ field: ip.fieldDisplay, h: ip.fieldH });
      const ok = ip.vw === 402 && ip.vh === 874 && ip.sw <= 403 && ip.headerTop === 0 && ip.headerDirect && ip.headerBlur === 'none' && ip.fixedBad.length === 0 && heroOk && ip.viewportMeta.includes('viewport-fit=cover') && helpOk && skipOk && !ip.backVisible;
      results.iphone.pages402.push({ route, ok, vw: ip.vw, vh: ip.vh, headerH: ip.headerH, headerBlur: ip.headerBlur, heroMin: ip.heroMin, heroH: ip.heroH, fieldH: ip.fieldH, beforeH: ip.beforeH, fixedBad: ip.fixedBad, help: ip.help, skip: ip.skip });
      if (!ok) { results.failures++; console.log('IPHONE 402', route, JSON.stringify({ vw: ip.vw, vh: ip.vh, sw: ip.sw, top: ip.headerTop, direct: ip.headerDirect, blur: ip.headerBlur, heroMin: ip.heroMin, heroH: ip.heroH, fieldH: ip.fieldH, beforeH: ip.beforeH, fixedBad: ip.fixedBad, help: ip.help, skip: ip.skip, meta: ip.viewportMeta })); }
      if (ip.fixedBad.length) { results.failures++; console.log('FIXED ANCESTOR', route, JSON.stringify(ip.fixedBad)); }
      if (ip.headerBlur !== 'none') { results.failures++; console.log('HEADER NO BLUR', route, ip.headerBlur); }
      if (!helpOk) { results.failures++; console.log('HELP LINK', route, JSON.stringify(ip.help)); }
      if (!skipOk) { results.failures++; console.log('SKIP LINK', route, JSON.stringify(ip.skip)); }
    }
    // 402x874 as its own size: home shot, menu sheet fits, and a toolbar height change never moves layout.
    await p402.goto(BASE + '/', { waitUntil: 'load' });
    await p402.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await p402.waitForTimeout(240);
    await p402.screenshot({ path: `${OUT}/home-402.png` }); results.screenshots.push(`${OUT}/home-402.png`);
    const tbA = await p402.evaluate(() => { const h = document.querySelector('.site-header').getBoundingClientRect(); const main = document.querySelector('main').getBoundingClientRect(); const hero = document.querySelector('.hero').getBoundingClientRect(); return { headerH: Math.round(h.height), mainTop: Math.round(main.top), mainW: Math.round(main.width), heroHeaderGap: Math.round(hero.top - h.top) }; });
    await p402.click('.menu-toggle'); await p402.waitForTimeout(220);
    const menu402 = await p402.evaluate(() => { const nav = document.getElementById('mobile-nav'); const r = nav.getBoundingClientRect(); const cs = getComputedStyle(nav); return { hidden: nav.hidden, top: Math.round(r.top), bottom: Math.round(r.bottom), vh: innerHeight, fits: r.left >= -1 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight + 1, maxH: cs.maxHeight, overflow: nav.scrollWidth > nav.clientWidth + 1 }; });
    await p402.keyboard.press('Escape'); await p402.waitForTimeout(80);
    await p402.setViewportSize({ width: 402, height: 760 }); await p402.waitForTimeout(120);
    await p402.evaluate(() => window.scrollTo(0, 800));
    await p402.waitForTimeout(160);
    const tbB = await p402.evaluate(() => { const b = document.querySelector('[data-back-top]'); const br = b ? b.getBoundingClientRect() : null; const h = document.querySelector('.site-header'); const hr = h.getBoundingClientRect(); const hcs = getComputedStyle(h); return { backVisible: !!b && !b.hidden, backBottom: br ? Math.round(innerHeight - br.bottom) : null, backCssBottom: b ? getComputedStyle(b).bottom : '', headerH: Math.round(hr.height), headerTop: Math.round(hr.top), headerBlur: hcs.backdropFilter || hcs.webkitBackdropFilter || 'none', scrollPad: parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0, vh: innerHeight }; });
    const tbOk = tbA.headerH === 59 && menu402.hidden === false && menu402.fits && !menu402.overflow && tbB.backVisible && tbB.backBottom !== null && Math.abs(tbB.backBottom - 16) <= 1 && tbB.headerH === tbA.headerH && tbB.headerTop === 0 && tbB.headerBlur === 'none' && tbB.scrollPad >= tbB.headerH;
    results.iphone.toolbar = { at874: tbA, menu: menu402, at760: tbB, ok: tbOk };
    if (!tbOk) { results.failures++; console.log('IPHONE 402', 'toolbar-height', JSON.stringify(results.iphone.toolbar)); }
    if (tbB.headerBlur !== 'none') { results.failures++; console.log('HEADER NO BLUR', '402 scrolled', tbB.headerBlur); }
    if (!(tbB.scrollPad >= tbB.headerH)) { results.failures++; console.log('SCROLL PAD', '402', JSON.stringify(tbB)); }
    await pctx402.close();

    // Glass off: forced solid mode at 390 and 402 on changed pages, no blur, no layout shift.
    const gctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    const gp = await gctx.newPage();
    const glassRoutes = [['/', 'home'], ['/tutorial', 'tutorial'], ['/compare', 'compare'], ['/pacts', 'pacts'], ['/features', 'features'], ['/setup', 'setup'], ['/status', 'status'], ['/404.html', '404'], ['/de/', 'de-home'], ['/de/compare', 'de-compare'], ['/de/pacts', 'de-pacts'], ['/de/features', 'de-features'], ['/de/setup', 'de-setup']];
    for (const [route, slug] of glassRoutes) {
      for (const width of [390, 402]) {
        await gp.setViewportSize({ width, height: width === 402 ? 874 : 844 });
        const measure = async (url) => {
          await gp.goto(BASE + url, { waitUntil: 'load' });
          await gp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
          await gp.waitForTimeout(160);
          return gp.evaluate(() => {
            const sels = ['.site-header', 'main', '.page-hero', '.hero', '.hero-stage', '.tut-shell', '.cmp-shell', '.pact-card', '.honest-permissions', '.notfound__card', '.site-footer', '.footer-help'];
            const boxes = {}; for (const s of sels) { const el = document.querySelector(s); if (!el) continue; const r = el.getBoundingClientRect(); boxes[s] = [Math.round((r.left + scrollX) * 10) / 10, Math.round((r.top + scrollY) * 10) / 10, Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10]; }
            let blurCount = 0; let glassChecked = 0;
            for (const el of document.querySelectorAll('body *')) { const cs = getComputedStyle(el); const bf = cs.backdropFilter || cs.webkitBackdropFilter || 'none'; if (bf !== 'none' && cs.display !== 'none') blurCount++; }
            const card = document.querySelector('.glass,.info-card,.pact-card,.cmp-shell,.tut-art-card'); const hdr = document.querySelector('.site-header');
            return { glass: document.documentElement.dataset.glass || '', boxes, blurCount, glassChecked, glassBg: card ? getComputedStyle(card).backgroundColor : '', headerBg: hdr ? getComputedStyle(hdr).backgroundColor : '', sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth), vw: innerWidth };
          });
        };
        const normal = await measure(route);
        const off = await measure(route + (route.includes('?') ? '&' : '?') + 'glass=off');
        const keys = Object.keys(normal.boxes);
        const maxShift = Math.max(0, ...keys.map((k) => { const a = normal.boxes[k], b = off.boxes[k]; if (!a || !b) return 0; return Math.max(...a.map((v, i) => Math.abs(v - b[i]))); }));
        const offOk = off.glass === 'off' && off.blurCount === 0 && normal.blurCount > 0 && off.sw <= off.vw + 1 && maxShift <= 1 && keys.length >= 4;
        const row = { route, width, offOk, maxShift: Math.round(maxShift * 10) / 10, blurCount: off.blurCount, normalBlur: normal.blurCount, glass: off.glass, headerBg: off.headerBg, glassBg: off.glassBg };
        results.iphone.glassOff.push(row);
        if (!offOk) { results.failures++; console.log('GLASS OFF', route, width, JSON.stringify(row)); }
        if (route === '/' && width === 402) {
          await gp.screenshot({ path: `${OUT}/glass-off-home-402.png` }); results.screenshots.push(`${OUT}/glass-off-home-402.png`);
          await gp.evaluate(() => { try { localStorage.setItem('pulse-theme', 'light'); } catch { /* noop */ } });
          await gp.goto(BASE + '/?glass=off', { waitUntil: 'load' }); await gp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } }); await gp.waitForTimeout(180);
          await gp.screenshot({ path: `${OUT}/glass-off-light-home-402.png` }); results.screenshots.push(`${OUT}/glass-off-light-home-402.png`);
          await gp.evaluate(() => { try { localStorage.removeItem('pulse-theme'); } catch { /* noop */ } });
        }
      }
    }
    await gctx.close();

    // Keyboard-only walk of every page in the build at 402x874: focus visible, 2 px ring, never clipped or under the header.
    const wctx = await browser.newContext({ viewport: { width: 402, height: 874 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce', userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
    const wp = await wctx.newPage();
    const WALK_ROUTES = [...ALL_ROUTES, '/404.html'];
    for (const route of WALK_ROUTES) {
      await wp.goto(BASE + route, { waitUntil: 'load' });
      await wp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await wp.waitForTimeout(70);
      const base = await wp.evaluate(() => {
        const header = document.querySelector('.site-header'); const hcs = getComputedStyle(header); const hr = header.getBoundingClientRect();
        const fixedBad = [];
        for (const el of document.querySelectorAll('body *')) {
          if (getComputedStyle(el).position !== 'fixed') continue;
          for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) { const pc = getComputedStyle(p); const bf = pc.backdropFilter || pc.webkitBackdropFilter || 'none'; const bad = (pc.transform && pc.transform !== 'none') || (pc.filter && pc.filter !== 'none') || (bf && bf !== 'none') || (pc.willChange && pc.willChange !== 'auto') || (pc.contain && pc.contain !== 'none'); if (bad) { fixedBad.push({ el: String(el.className || el.tagName).slice(0, 40), anc: String(p.className || p.tagName).slice(0, 40) }); break; } }
        }
        const help = document.querySelector('.help-link'); const footer = help ? help.closest('footer') : null; const bottom = footer ? footer.querySelector('.footer-bottom') : null;
        return { headerBlur: hcs.backdropFilter || hcs.webkitBackdropFilter || 'none', fixedBad, scrollPad: parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0, headerH: Math.round(hr.height), headerDirect: header.parentElement === document.body,
          help: help ? { text: help.textContent.trim(), href: help.getAttribute('href'), ok: !!footer && !!bottom && !!(bottom.compareDocumentPosition(help) & Node.DOCUMENT_POSITION_PRECEDING) } : null };
      });
      const isDe = route.startsWith('/de/');
      if (base.fixedBad.length) { results.failures++; console.log('FIXED ANCESTOR', route, JSON.stringify(base.fixedBad)); }
      if (base.headerBlur !== 'none') { results.failures++; console.log('HEADER NO BLUR', route, base.headerBlur); }
      if (!(base.scrollPad >= base.headerH)) { results.failures++; console.log('SCROLL PAD', route, base.scrollPad, base.headerH); }
      if (!base.help || !base.help.ok || base.help.text !== (isDe ? 'Hilfe' : 'Help') || base.help.href !== (isDe ? '/de/tutorial#step-1' : '/tutorial#step-1')) { results.failures++; console.log('HELP LINK', route, JSON.stringify(base.help)); }

      // Targets: 24 px minimum for interactive controls, 44 px on hero and tutorial buttons.
      const targets = await wp.evaluate(() => {
        const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden' && !el.closest('[hidden],.sr-only'); };
        const small = [], big = [];
        for (const el of document.querySelectorAll('a,button,input,select,textarea,summary')) {
          if (!visible(el)) continue;
          const cs = getComputedStyle(el);
          let target = el;
          if (el.tagName === 'INPUT') {
            const t = (el.getAttribute('type') || 'text').toLowerCase();
            if (t === 'hidden') continue;
            if (t === 'radio' || t === 'checkbox') target = el.closest('label') || (el.id ? document.querySelector('label[for="' + el.id + '"]') : null) || el;
          }
          if (el.tagName === 'A' && cs.display === 'inline') continue;
          const r = target.getBoundingClientRect();
          if (r.width < 23.5 || r.height < 23.5) small.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 60), text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 36), w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 });
        }
        for (const el of document.querySelectorAll('.hero a.btn, .hero .hero-tutorial, .hero .beat-toggle, .hero button.btn, [data-tutorial] .tut-skip, [data-tutorial] .tut-btn, [data-tutorial] .tut-demo__btn, [data-tutorial] .tut-demo__reset, [data-tutorial] .tut-finish .btn, .cmp-step')) {
          if (!visible(el)) continue;
          const r = el.getBoundingClientRect();
          if (r.width < 43.5 || r.height < 43.5) big.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 50), text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 30), w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 });
        }
        return { small, big };
      });
      if (targets.small.length) { results.failures++; results.iphone.targets.push({ route, small: targets.small.length, sample: targets.small.slice(0, 6) }); console.log('TARGET 24', route, JSON.stringify(targets.small.slice(0, 6))); }
      if (targets.big.length) { results.failures++; results.iphone.targets.push({ route, big: targets.big.length, sample: targets.big.slice(0, 6) }); console.log('TARGET 44', route, JSON.stringify(targets.big.slice(0, 6))); }

      // No field blocks paste; no page asks the same information twice (duplicate ids, names or field labels).
      const f = await wp.evaluate(() => {
        const visible = (el) => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0 && !el.closest('[hidden]'); };
        const els = [...document.querySelectorAll('input, textarea')].filter((el) => { const t = (el.getAttribute('type') || 'text').toLowerCase(); return !['checkbox', 'radio', 'range', 'hidden', 'submit', 'button', 'file', 'color'].includes(t) && visible(el); });
        const labelOf = (el) => { let t = ''; if (el.id) { const l = document.querySelector('label[for="' + el.id + '"]'); if (l) t = l.textContent; } if (!t) { const l = el.closest('label'); if (l) t = l.textContent; } if (!t) t = el.getAttribute('aria-label') || ''; return t.replace(/\s+/g, ' ').trim().slice(0, 70); };
        const fields = els.map((el) => { let ev; try { ev = new ClipboardEvent('paste', { bubbles: true, cancelable: true }); } catch { ev = new Event('paste', { bubbles: true, cancelable: true }); } const dispatchOk = el.dispatchEvent(ev); return { id: el.id || '', name: el.getAttribute('name') || '', label: labelOf(el), prevented: !!ev.defaultPrevented || !dispatchOk }; });
        const names = fields.map((x) => x.name).filter(Boolean); const dupNames = [...new Set(names.filter((n, i) => names.indexOf(n) !== i))];
        const labels = fields.map((x) => x.label).filter(Boolean); const dupLabels = [...new Set(labels.filter((n, i) => labels.indexOf(n) !== i))];
        const ids = [...document.querySelectorAll('[id]')].map((x) => x.id); const dupIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
        return { fields, dupNames, dupLabels, dupIds };
      });
      const blocked = f.fields.filter((x) => x.prevented);
      if (blocked.length) { results.failures++; results.iphone.paste.push({ route, fields: blocked }); console.log('PASTE', route, JSON.stringify(blocked)); }
      if (f.dupIds.length || f.dupNames.length || f.dupLabels.length) { results.failures++; results.iphone.ask.push({ route, dupIds: f.dupIds.slice(0, 4), dupNames: f.dupNames.slice(0, 4), dupLabels: f.dupLabels.slice(0, 4) }); console.log('ASK ONCE', route, JSON.stringify(results.iphone.ask[results.iphone.ask.length - 1])); }

      // Skip link becomes visible on focus on every page.
      const sf = await wp.evaluate(() => { const s = document.querySelector('.skip-link'); s.focus(); const a = document.activeElement; const r = s.getBoundingClientRect(); const cs = getComputedStyle(s); return { active: a === s, href: s.getAttribute('href'), top: Math.round(r.top), left: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height), inView: r.top >= -1 && r.left >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 && r.height >= 24, outlineW: parseFloat(cs.outlineWidth) || 0, outlineStyle: cs.outlineStyle }; });
      const sfOk = sf.active && sf.href === '#main' && sf.inView && sf.top >= 0;
      if (!sfOk) { results.failures++; console.log('SKIP LINK', route, 'focus', JSON.stringify(sf)); }

      // Keyboard-only walk from a fresh load of every page in the build: every Tab stop is on screen, not under the header, has a visible >=2 px ring, ring not clipped by overflow hidden.
      await wp.goto(BASE + route, { waitUntil: 'load' });
      await wp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await wp.waitForTimeout(60);
      await wp.evaluate(() => window.scrollTo(0, 0));
      await wp.waitForTimeout(25);
      const seen = new Set(); const walkFails = []; let stops = 0; let first = '';
      for (let i = 0; i < 160; i++) {
        await wp.keyboard.press('Tab');
        await wp.waitForTimeout(12);
        const info = await wp.evaluate(() => {
          const el = document.activeElement;
          if (!el || el === document.body || el === document.documentElement) return { done: true };
          const sig = el.tagName + '|' + (el.id || '') + '|' + String(el.className && el.className.toString ? el.className : '') + '|' + (el.getAttribute('href') || '') + '|' + (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
          const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); const header = document.querySelector('.site-header'); const hr = header.getBoundingClientRect();
          const inHeader = !!el.closest('.site-header'); const isSkip = el === document.querySelector('.skip-link');
          const insetRing = el.matches('.qa summary, .faq-item summary, .tl-day');
          let ring; let hostEl = null;
          if (el.matches('.cmp-range')) { const sh = el.closest('.cmp-shell'); hostEl = sh; const scs = sh ? getComputedStyle(sh) : null; ring = { kind: 'shell', w: scs ? parseFloat(scs.outlineWidth) || 0 : 0, style: scs ? scs.outlineStyle : '', rect: sh ? sh.getBoundingClientRect() : r }; }
          else if (el.matches('.swatch input, .badge-check input')) { const lbl = el.nextElementSibling && el.nextElementSibling.tagName === 'LABEL' ? el.nextElementSibling : el.closest('.swatch, .badge-check'); hostEl = lbl; const scs = lbl ? getComputedStyle(lbl) : cs; ring = { kind: 'host', w: parseFloat(scs.outlineWidth) || 0, style: scs.outlineStyle, rect: lbl ? lbl.getBoundingClientRect() : r }; }
          else if (el.matches('.search-box input, .world-searchbox input, .quiz-opt input')) { const host = el.closest('.search-box, .world-searchbox, .quiz-opt') || el; hostEl = host; const scs = getComputedStyle(host); ring = { kind: 'host', w: parseFloat(scs.outlineWidth) || 0, style: scs.outlineStyle, rect: host.getBoundingClientRect() }; }
          else { ring = { kind: 'self', w: parseFloat(cs.outlineWidth) || 0, style: cs.outlineStyle, rect: r }; }
          const visibleRing = !!(ring && ring.style !== 'none' && ring.w >= 2);
          let ringRect;
          if (insetRing) ringRect = { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
          else { const pad = Math.max(0, parseFloat(cs.outlineOffset) || 0) + (ring.w || 0) + 4; ringRect = { left: ring.rect.left - pad, right: ring.rect.right + pad, top: ring.rect.top - pad, bottom: ring.rect.bottom + pad }; }
          const clipped = [];
          if (!insetRing) {
            const startP = hostEl && hostEl.parentElement ? hostEl.parentElement : el.parentElement;
            for (let p = startP; p && p !== document.documentElement && p !== document.body; p = p.parentElement) {
              const pc = getComputedStyle(p);
              if (/(hidden|clip)/.test(pc.overflowX + ' ' + pc.overflowY)) {
                const pr = p.getBoundingClientRect();
                if (/(hidden|clip)/.test(pc.overflowX) && (ringRect.left < pr.left - 1 || ringRect.right > pr.right + 1)) clipped.push('x:' + String(p.className || p.tagName).slice(0, 30));
                if (/(hidden|clip)/.test(pc.overflowY) && (ringRect.top < pr.top - 1 || ringRect.bottom > pr.bottom + 1)) clipped.push('y:' + String(p.className || p.tagName).slice(0, 30));
                if (clipped.length > 3) break;
              }
              if (pc.position === 'fixed') break;
            }
          }
          const underHeader = !inHeader && !isSkip && r.top < hr.bottom - 1;
          const inView = r.left >= -1 && r.right <= innerWidth + 1 && r.top >= -1 && r.bottom <= innerHeight + 1;
          return { done: false, sig, tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 50), text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 30), ringOk: visibleRing, ringW: ring ? ring.w : 0, ringStyle: ring ? ring.style : '', ringKind: ring ? ring.kind : '', clipped: [...new Set(clipped)].slice(0, 3), underHeader, inView, top: Math.round(r.top), headerBottom: Math.round(hr.bottom), vh: innerHeight };
        });
        if (info.done) break;
        if (seen.has(info.sig)) break;
        seen.add(info.sig); stops++;
        if (stops === 1) first = info.tag + '.' + info.cls;
        const bad = []; if (!info.ringOk) bad.push('ring'); if (info.clipped.length) bad.push('clip:' + info.clipped.join(',')); if (!info.inView) bad.push('offscreen'); if (info.underHeader) bad.push('under-header');
        if (bad.length) walkFails.push({ step: stops, tag: info.tag, cls: info.cls, text: info.text, bad, top: info.top, headerBottom: info.headerBottom, vh: info.vh, ringW: info.ringW, ringStyle: info.ringStyle, ringKind: info.ringKind });
      }
      const walkOk = walkFails.length === 0 && stops >= 2;
      results.iphone.keyboard.push({ route, stops, walkOk, first, fails: walkFails.length, sample: walkFails.slice(0, 3) });
      if (!walkOk) {
        results.failures++; console.log('KEYBOARD WALK', route, JSON.stringify({ stops, first, fails: walkFails.length, sample: walkFails.slice(0, 3) }));
        if (walkFails.some((w) => w.bad.includes('ring'))) console.log('FOCUS RING', route, JSON.stringify(walkFails.filter((w) => w.bad.includes('ring')).slice(0, 2)));
      }
    }
    await wctx.close();
  }

  // Compare step buttons at 390, 402, 320 and 1280: pair of buttons moves the same divider, arrow keys and drag still work.
  for (const [route, de] of [['/compare', false], ['/de/compare', true]]) {
    for (const width of [390, 402, 320, 1280]) {
      await page.setViewportSize({ width, height: HEIGHTS[width] || 844 });
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await page.waitForTimeout(120);
      await page.locator('[data-cmp-slider]').scrollIntoViewIfNeeded();
      const init = await page.evaluate(() => {
        const shell = document.querySelector('[data-cmp-slider]'); const range = document.querySelector('[data-cmp-range]');
        const btns = [...document.querySelectorAll('[data-cmp-step]')];
        return { value: range.value, split: shell.style.getPropertyValue('--split'), steps: btns.map((b) => { const r = b.getBoundingClientRect(); const cs = getComputedStyle(b); return { text: b.textContent.replace(/\s+/g, ' ').trim(), delta: b.getAttribute('data-cmp-step'), w: Math.round(r.width), h: Math.round(r.height), visible: r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden' && r.left >= -1 && r.right <= innerWidth + 1 }; }) };
      });
      await page.locator('[data-cmp-step="5"]').click(); await page.waitForTimeout(70);
      const afterRight = await page.evaluate(() => { const shell = document.querySelector('[data-cmp-slider]'); const range = document.querySelector('[data-cmp-range]'); return { value: Number(range.value), split: shell.style.getPropertyValue('--split'), valuetext: range.getAttribute('aria-valuetext') }; });
      await page.locator('[data-cmp-step="-5"]').click(); await page.waitForTimeout(70);
      const afterLeft = await page.evaluate(() => { const shell = document.querySelector('[data-cmp-slider]'); const range = document.querySelector('[data-cmp-range]'); return { value: Number(range.value), split: shell.style.getPropertyValue('--split') }; });
      await page.focus('[data-cmp-range]'); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(60);
      const afterKey = await page.evaluate(() => { const shell = document.querySelector('[data-cmp-slider]'); const range = document.querySelector('[data-cmp-range]'); const sh = document.querySelector('[data-cmp-shell], [data-cmp-slider]'); const cs = getComputedStyle(sh); return { value: Number(range.value), split: shell.style.getPropertyValue('--split'), outlineW: parseFloat(cs.outlineWidth) || 0, outlineColor: cs.outlineColor }; });
      const rb = await page.locator('[data-cmp-range]').boundingBox();
      let afterDrag = null;
      if (rb) { await page.mouse.move(rb.x + rb.width * 0.53, rb.y + rb.height / 2); await page.mouse.down(); await page.mouse.move(rb.x + rb.width * 0.8, rb.y + rb.height / 2, { steps: 8 }); await page.mouse.up(); await page.waitForTimeout(70); afterDrag = await page.evaluate(() => Number(document.querySelector('[data-cmp-range]').value)); }
      const expL = de ? 'Nach links' : 'Move left'; const expR = de ? 'Nach rechts' : 'Move right';
      const ok = init.value === '50' && init.split === '50%' && init.steps.length === 2 && init.steps.every((s) => s.visible && s.w >= 43.5 && s.h >= 43.5) && init.steps[0].text.includes(expL) && init.steps[1].text.includes(expR) && afterRight.value === 55 && afterRight.split === '55%' && /55/.test(afterRight.valuetext) && afterLeft.value === 50 && afterLeft.split === '50%' && afterKey.value === 51 && afterKey.split === '51%' && afterKey.outlineW >= 2 && afterDrag !== null && afterDrag > 60;
      const row = { route, width, ok, init: init.steps, afterRight, afterLeft, afterKey, afterDrag };
      results.iphone.steps.push(row);
      if (!ok) { results.failures++; console.log('STEP BUTTONS', width, route, JSON.stringify(row)); }
      if (route === '/compare' && width === 402) { await page.screenshot({ path: `${OUT}/compare-steps-402.png` }); results.screenshots.push(`${OUT}/compare-steps-402.png`); }
    }
  }

  // Reduced motion: still hero (no tilt, pulse line shown still), still day bar, still status dot.
  {
    const rctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const rp = await rctx.newPage();
    await rp.goto(BASE + '/', { waitUntil: 'load' });
    await rp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await rp.waitForTimeout(220);
    const sb = await rp.locator('[data-hero-stage]').boundingBox();
    if (sb) { await rp.mouse.move(sb.x + sb.width * 0.7, sb.y + sb.height * 0.3); await rp.waitForTimeout(160); }
    const rmHome = await rp.evaluate(() => {
      const hub = document.querySelector('[data-hero-hub]'); const line = document.querySelector('.hero-pulse__line'); const lcs = line ? getComputedStyle(line) : null; const bar = document.querySelector('.day-card__bar i'); const bcs = bar ? getComputedStyle(bar) : null;
      return { hx: hub ? hub.style.getPropertyValue('--hx') : '', hubTransform: hub ? getComputedStyle(hub).transform : '', lineAnim: lcs ? lcs.animationName : '', lineOpacity: lcs ? lcs.opacity : '', lineTransform: lcs ? lcs.transform : '', barTransform: bcs ? bcs.transform : '', barTransition: bcs ? bcs.transitionDuration : '', settledAll: [...document.querySelectorAll('[data-settle]')].every((h) => h.classList.contains('is-settled')) };
    });
    await rp.screenshot({ path: `${OUT}/reduced-motion-home-1280.png` });
    results.screenshots.push(`${OUT}/reduced-motion-home-1280.png`);
    await rp.setViewportSize({ width: 390, height: 844 });
    await rp.goto(BASE + '/status', { waitUntil: 'load' });
    await rp.waitForTimeout(500);
    const rmStatus = await rp.evaluate(() => { const dot = document.querySelector('.status-dot--beat'); const pseudo = dot ? getComputedStyle(dot, '::after') : null; const beat = document.querySelector('[data-status-beat]'); return { anim: pseudo ? pseudo.animationName : '', display: pseudo ? pseudo.display : '', live: (document.querySelector('.status-live') || {}).textContent || '', beat: beat ? beat.textContent.trim() : '' }; });
    await rp.screenshot({ path: `${OUT}/reduced-motion-status-390.png` });
    results.screenshots.push(`${OUT}/reduced-motion-status-390.png`);
    await rp.goto(BASE + '/', { waitUntil: 'load' });
    await rp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await rp.waitForTimeout(220);
    await rp.screenshot({ path: `${OUT}/reduced-motion-home-390.png` });
    results.screenshots.push(`${OUT}/reduced-motion-home-390.png`);
    results.design.reducedMotion = { home: rmHome, status: rmStatus };
    const rmOk = rmHome.hx === '' && (rmHome.hubTransform === 'none' || rmHome.hubTransform === 'matrix(1, 0, 0, 1, 0, 0)') && rmHome.lineAnim === 'none' && rmHome.lineOpacity === '1' && (rmHome.lineTransform === 'none' || rmHome.lineTransform === 'matrix(1, 0, 0, 1, 0, 0)') && /matrix\(1, 0, 0, 1/.test(rmHome.barTransform) && rmHome.barTransition === '0s' && rmHome.settledAll && rmStatus.anim === 'none' && rmStatus.live === 'live' && rmStatus.beat === 'every 10 s';
    if (!rmOk) { results.failures++; console.log('REDUCED MOTION', JSON.stringify(results.design.reducedMotion)); }
    await rctx.close();
  }

  // Reduced transparency + more contrast: glass switches to solid.
  {
    const tctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const tp = await tctx.newPage();
    let cdp = null;
    try { cdp = await tctx.newCDPSession(tp); } catch { /* noop */ }
    if (cdp) { try { await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }, { name: 'prefers-contrast', value: 'more' }] }); } catch { /* noop */ } }
    await tp.goto(BASE + '/', { waitUntil: 'load' });
    await tp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await tp.waitForTimeout(260);
    let rt = await tp.evaluate(() => {
      const pick = (sel) => { const el = document.querySelector(sel); if (!el) return 'missing'; const cs = getComputedStyle(el); return cs.backdropFilter || cs.webkitBackdropFilter || 'none'; };
      const stage = document.querySelector('[data-hero-stage]');
      return { reducedTransparency: matchMedia('(prefers-reduced-transparency: reduce)').matches, moreContrast: matchMedia('(prefers-contrast: more)').matches, stageBlur: pick('[data-hero-stage]'), cardBlur: pick('.overview-card'), headerBlur: pick('.site-header'), stageBg: stage ? getComputedStyle(stage).backgroundColor : '', headerBg: getComputedStyle(document.querySelector('.site-header')).backgroundColor };
    });
    if (!rt.moreContrast) { try { await tp.emulateMedia({ contrast: 'more' }); } catch { /* noop */ } await tp.reload({ waitUntil: 'load' }); await tp.waitForTimeout(200); rt = await tp.evaluate(() => { const pick = (sel) => { const el = document.querySelector(sel); if (!el) return 'missing'; const cs = getComputedStyle(el); return cs.backdropFilter || cs.webkitBackdropFilter || 'none'; }; const stage = document.querySelector('[data-hero-stage]'); return { reducedTransparency: matchMedia('(prefers-reduced-transparency: reduce)').matches, moreContrast: matchMedia('(prefers-contrast: more)').matches, stageBlur: pick('[data-hero-stage]'), cardBlur: pick('.overview-card'), headerBlur: pick('.site-header'), stageBg: stage ? getComputedStyle(stage).backgroundImage + ' / ' + getComputedStyle(stage).backgroundColor : '', headerBg: getComputedStyle(document.querySelector('.site-header')).backgroundColor }; }); }
    await tp.screenshot({ path: `${OUT}/reduced-transparency-home-390.png` });
    results.screenshots.push(`${OUT}/reduced-transparency-home-390.png`);
    results.design.reducedTransparency = rt;
    const solid = (v) => v === 'none';
    const rtOk = !(rt.reducedTransparency || rt.moreContrast) || ((rt.stageBlur === 'none' || solid(rt.stageBlur)) && (rt.cardBlur === 'none' || solid(rt.cardBlur)) && (rt.headerBlur === 'none' || solid(rt.headerBlur)));
    if (!rtOk) { results.failures++; console.log('REDUCED TRANSPARENCY', JSON.stringify(rt)); }
    await tctx.close();
  }

  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of WORLD_ROUTES) {
    const slug = route.replace(/^\//, '').replace(/\//g, '-');
    await page.goto(BASE + route, { waitUntil: 'load' });
    await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await page.waitForTimeout(120);
    const m = await page.evaluate(() => {
      const words = (s) => (s || '').split(/\s+/).filter((w) => /[A-Za-z0-9ÄÖÜäöüß]/.test(w)).length;
      const hero = document.querySelector('section.page-hero');
      const one = (sel) => { const n = hero && hero.querySelector(sel); return n ? n.textContent : ''; };
      const heroWords = words([one('h1'), one('.lead'), one('.tag-row'), one('.trust-note')].filter(Boolean).join(' '));
      const exampleTags = document.querySelectorAll('.example-tag').length;
      const exampleText = /Example data|Beispieldaten/.test(document.body.textContent || '');
      const trustLine = /Free · Opt-in · Read-only · Your own numbers only\.|Kostenlos · Freiwillig · Nur Lesen · Nur deine eigenen Zahlen\./.test(document.body.textContent || '');
      const main = document.querySelector('main');
      const mainText = main ? (main.textContent || '') : '';
      const mainTags = main ? [...main.querySelectorAll('.example-tag')].filter((el) => !el.closest('[data-day-strip-example]')).length : 0;
      const mainNoPlain = main ? main.cloneNode(true) : null;
      if (mainNoPlain) mainNoPlain.querySelectorAll('[data-plain-example],[data-fresh-example],[data-charts-freshness],[data-day-strip-example]').forEach((x) => x.remove());
      const mainExampleText = /Example data|Beispieldaten/i.test(mainNoPlain ? (mainNoPlain.textContent || '') : '');
      const plainEx = main ? main.querySelector('[data-plain-example]') : null;
      const plainExample = !!(plainEx && /Example data|Beispieldaten/.test(plainEx.textContent || '') && plainEx.querySelectorAll('.tc-plain-case').length === 2 && plainEx.querySelectorAll('img').length === 0);
      const small = [];
      for (const el of document.querySelectorAll('main .hub-jump, main .hub-dock__btn, main .world-ghostbtn, main .world-searchbox, main .btn, main button, main summary')) {
        const r = el.getBoundingClientRect();
        if (r.width < 1 || r.height < 1) continue;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        if (r.height < 47.5 || r.width < 47.5) small.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 50), w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 });
      }
      const phone = document.querySelector('.hub-phone');
      let phoneBox = null;
      if (phone && window.innerWidth) {
        const r = phone.getBoundingClientRect();
        phoneBox = { w: Math.round(r.width), h: Math.round(r.height), right: Math.round(r.right), left: Math.round(r.left), fits: r.left >= -1 && r.right <= window.innerWidth + 1 };
      }
      return { heroWords, exampleTags, exampleText, trustLine, mainTags, mainExampleText, plainExample, small, phoneBox };
    });
    const row = { route, width: 390, ...m };
    results.firstScreen.push({ route, heroWords: m.heroWords });
    results.worldLabels.push({ route, exampleTags: m.exampleTags, exampleText: m.exampleText, trustLine: m.trustLine, mainTags: m.mainTags, mainExampleText: m.mainExampleText });
    for (const t of m.small) results.taps.push({ route, ...t });
    if (m.heroWords > 55 || m.heroWords < 10) { results.failures++; console.log('FIRST SCREEN', route, m.heroWords, 'words'); }
    const chartsRoute = route === '/charts' || route === '/de/charts';
    if (chartsRoute ? (m.mainTags !== 0 || m.mainExampleText || !m.trustLine || !m.plainExample) : (m.exampleTags < 2 || !m.exampleText || !m.trustLine)) { results.failures++; console.log('LABEL/TRUST', route, JSON.stringify({ tags: m.exampleTags, ex: m.exampleText, mainTags: m.mainTags, mainEx: m.mainExampleText, plainExample: m.plainExample, trust: m.trustLine })); }
    if (m.small.length) { results.failures++; console.log('TAP', route, JSON.stringify(m.small)); }
    if (m.phoneBox && !m.phoneBox.fits) { results.failures++; console.log('HUB PHONE BOX', route, JSON.stringify(m.phoneBox)); }
    if (m.phoneBox) results.hubPhone = { ...(results.hubPhone || {}), [route]: m.phoneBox };
    const file = `${OUT}/${slug}-390.png`;
    await page.screenshot({ path: file });
    results.screenshots.push(file);
    if (route === '/hub' || route === '/de/hub') {
      const full = `${OUT}/${slug}-full-390.png`;
      await page.screenshot({ path: full, fullPage: true });
      results.screenshots.push(full);
    }
  }

  for (const [route, slug] of [['/', 'home'], ['/de/', 'de-home'], ['/commands', 'commands'], ['/de/commands', 'de-commands']]) {
    await page.goto(BASE + route, { waitUntil: 'load' });
    await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await page.waitForTimeout(120);
    const file = `${OUT}/${slug}-390.png`;
    await page.screenshot({ path: file });
    results.screenshots.push(file);
  }

  await page.setViewportSize({ width: 320, height: 720 });
  for (const route of WORLD_ROUTES) {
    const slug = route.replace(/^\//, '').replace(/\//g, '-');
    await page.goto(BASE + route, { waitUntil: 'load' });
    await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await page.waitForTimeout(80);
    const file = `${OUT}/${slug}-320.png`;
    await page.screenshot({ path: file });
    results.screenshots.push(file);
  }

  // /game and /de/game dedicated checks at 390 px and 1280 px: icon, alt, vote line, close-name search block, example history, taps, no overflow.
  const SEARCH = {
    en: { heading: 'If the name is close, not exact', items: ['PULSE tries your history first, then the exact name, then Roblox search.', 'You get up to 5 close games to pick from.', 'Sponsored games are marked.'] },
    de: { heading: 'Wenn der Name ähnlich, nicht exakt ist', items: ['PULSE versucht zuerst deinen Verlauf, dann den exakten Namen, dann die Roblox-Suche.', 'Du bekommst bis zu 5 ähnliche Spiele zur Auswahl.', 'Gesponserte Spiele sind markiert.'] },
  };
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: HEIGHTS[width] });
    for (const route of ['/game', '/de/game']) {
      const de = route.startsWith('/de/');
      const slug = route.replace(/^\//, '').replace(/\//g, '-');
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await page.waitForTimeout(120);
      const g = await page.evaluate(() => {
        const vw = window.innerWidth;
        const deEl = document.documentElement;
        const img = document.querySelector('.game-icon');
        const r = img ? img.getBoundingClientRect() : null;
        const alt = img ? img.getAttribute('alt') : '';
        const imgCount = document.querySelectorAll('main img').length;
        const icon = img && r ? {
          alt, count: imgCount, src: img.getAttribute('src'),
          naturalW: img.naturalWidth, naturalH: img.naturalHeight,
          w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
          left: Math.round(r.left), right: Math.round(r.right), fits: r.left >= -1 && r.right <= vw + 1,
          square: Math.abs((r.width / Math.max(1, r.height)) - 1) < 0.01,
          naturalSquare: img.naturalWidth === 512 && img.naturalHeight === 512,
          notStretched: (() => { const cs = getComputedStyle(img); return cs.objectFit === 'cover' || cs.objectFit === 'contain' || Math.abs((r.width / Math.max(1, r.height)) - (img.naturalWidth / Math.max(1, img.naturalHeight))) < 0.01; })(),
        } : null;
        const small = [];
        for (const el of document.querySelectorAll('main .btn, main .link-arrow, main .game-jump')) {
          const b = el.getBoundingClientRect();
          if (b.width < 1 || b.height < 1) continue;
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') continue;
          if (b.height < 44 || b.width < 44) small.push({ cls: String(el.className || '').slice(0, 40), w: Math.round(b.width * 10) / 10, h: Math.round(b.height * 10) / 10 });
        }
        const text = document.body.textContent || '';
        const jump = document.querySelector('.game-jump');
        const hist = document.getElementById('your-history');
        const histText = hist ? hist.textContent : '';
        const sn = document.getElementById('close-name');
        const snCard = sn ? sn.querySelector('.info-card') : null;
        const snR = snCard ? snCard.getBoundingClientRect() : null;
        const snH = sn ? sn.querySelector('h2') : null;
        const snHr = snH ? snH.getBoundingClientRect() : null;
        const snItems = sn ? [...sn.querySelectorAll('li')].map((li) => { const r = li.getBoundingClientRect(); return { text: (li.textContent || '').trim(), fits: r.left >= -1 && r.right <= vw + 1, over: li.scrollWidth > li.clientWidth + 1 }; }) : [];
        const search = sn ? {
          present: true, cardClass: snCard ? String(snCard.className) : '', hasList: !!(sn.querySelector('.clean-list.clean-list--arrow')),
          heading: (() => { if (!snH) return ''; const c2 = snH.cloneNode(true); c2.querySelectorAll('.pglyph').forEach((x) => x.remove()); return (c2.textContent || '').trim(); })(), items: snItems,
          fits: !!snR && snR.left >= -1 && snR.right <= vw + 1, headFits: !!snHr && snHr.left >= -1 && snHr.right <= vw + 1,
          over: sn.scrollWidth > sn.clientWidth + 1,
        } : { present: false };
        return {
          search,
          vw, scrollWidth: Math.max(deEl.scrollWidth, document.body.scrollWidth), icon, small,
          jumpHref: jump ? jump.getAttribute('href') : '',
          votes: /91% (up|dafür)/.test(text) && /9% (down|dagegen)/.test(text),
          noVoteBelow: !/under 20/i.test(text) || true,
          visitCount: text.includes('40.3M total visits') && !/40\.3M\s*(?:minutes|min\b)/i.test(text),
          historyLabel: /Example data|Beispieldaten/.test(histText),
          sourceLine: /Public numbers come from public Roblox game calls, and history numbers come from the store\.|Die öffentlichen Zahlen kommen aus öffentlichen Roblox-Spielabfragen, und die Verlaufszahlen kommen aus dem Speicher\./.test(text),
          chartsHref: (() => { const a = document.querySelector('main a[href="/charts"], main a[href="/de/charts"]'); return a ? a.getAttribute('href') : ''; })(),
          pictures: (() => {
            const sec = document.getElementById('pictures');
            if (!sec) return { present: false, frames: [], labels: [] };
            const frames = [...sec.querySelectorAll('.game-pic__frame')].map((f) => {
              const r = f.getBoundingClientRect();
              return { label: f.getAttribute('aria-label') || '', role: f.getAttribute('role') || '', w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10, ratio: r.height ? r.width / r.height : 0, fits: r.left >= -1 && r.right <= vw + 1, over: f.scrollWidth > f.clientWidth + 1, top: Math.round(r.top + window.scrollY) };
            });
            const box = sec.querySelector('.game-pictures');
            const br = box ? box.getBoundingClientRect() : null;
            const txt = sec.textContent;
            return {
              present: true, frames,
              labels: [...sec.querySelectorAll('.game-pic__label')].map((x) => x.textContent.trim()),
              line: ((sec.querySelector('[data-pictures-line]') || {}).textContent || '').trim(),
              note: /loads no Roblox-hosted picture, thumbnail or icon|kein von Roblox gehostetes Bild, Thumbnail oder Icon/.test(txt),
              example: /drawn by us and marked example data|von uns gezeichnet und als Beispieldaten markiert/.test(txt) && sec.querySelectorAll('.example-tag').length >= 1,
              fits: !!br && br.left >= -1 && br.right <= vw + 1,
              over: sec.scrollWidth > sec.clientWidth + 1,
              imgs: sec.querySelectorAll('img').length,
              beforeServers: (() => { const s = document.getElementById('servers'); return !!s && sec.getBoundingClientRect().top < s.getBoundingClientRect().top; })(),
            };
          })(),
          servers: (() => {
            const sec = document.getElementById('servers');
            if (!sec) return { present: false, rows: [] };
            const rows = [...sec.querySelectorAll('li.game-server-row')].map((li) => {
              const r = li.getBoundingClientRect();
              return { text: (li.textContent || '').trim(), players: Number(li.getAttribute('data-players')), fps: Number(li.getAttribute('data-fps')), ping: Number(li.getAttribute('data-ping')), fits: r.left >= -1 && r.right <= vw + 1, over: li.scrollWidth > li.clientWidth + 1 };
            });
            const boxOf = (el) => {
              if (!el) return null;
              const r = el.getBoundingClientRect();
              const txt = el.textContent || '';
              return { text: txt.trim(), fits: r.left >= -1 && r.right <= vw + 1, over: el.scrollWidth > el.clientWidth + 1, rows: el.querySelectorAll('.game-server-row:not(.game-server-row--empty)').length, example: /Example data|Beispieldaten/.test(txt), width: Math.round(r.width) };
            };
            const box = sec.querySelector('.game-servers');
            const br = box ? box.getBoundingClientRect() : null;
            const main = boxOf(sec.querySelector('.game-servers__card'));
            return {
              present: true, rows,
              head: ((sec.querySelector('[data-servers-head]') || {}).textContent || '').trim(),
              pingLine: ((sec.querySelector('[data-ping-line]') || {}).textContent || '').trim(),
              mainExample: !!main && main.example,
              single: boxOf(sec.querySelector('[data-server-state="single"]')),
              empty: boxOf(sec.querySelector('[data-server-state="empty"]')),
              fits: !!br && br.left >= -1 && br.right <= vw + 1,
              over: sec.scrollWidth > sec.clientWidth + 1,
              imgs: sec.querySelectorAll('img').length,
            };
          })(),
        };
      });
      const row = { route, width, ...g };
      results.game.push(row);
      const iconOk = g.icon && g.icon.alt === (route.startsWith('/de/') ? 'Gezeichnete Beispielkachel für Crossroads zeigt einen dunklen Waldweg mit einer leuchtenden Laterne an einem Holzpfosten unter Vollmond, markiert als Beispieldaten.' : 'Drawn sample tile for Crossroads shows a dark forest path with a lit lantern on a wooden post under a full moon, marked as example data.') && g.icon.count === 1 && g.icon.src === '/assets/img/game-crossroads.webp' && g.icon.naturalSquare && g.icon.square && g.icon.fits && g.icon.notStretched && (width === 1280 ? (g.icon.w === 512 && g.icon.h === 512) : (g.icon.w > 300 && g.icon.w <= width));
      if (g.vw !== width) { results.failures++; console.log('GAME VIEWPORT', width, route, g.vw); }
      if (g.scrollWidth > g.vw + 1) { results.failures++; console.log('GAME OVERFLOW', width, route, g.scrollWidth, g.vw); }
      if (!iconOk) { results.failures++; console.log('GAME ICON', width, route, JSON.stringify(g.icon)); }
      if (g.small.length) { results.failures++; console.log('GAME TAP', width, route, JSON.stringify(g.small)); }
      if (g.jumpHref !== 'https://www.roblox.com/games/start?placeId=1818') { results.failures++; console.log('GAME JUMP', width, route, g.jumpHref); }
      if (!g.votes || !g.visitCount || !g.historyLabel || !g.sourceLine) { results.failures++; console.log('GAME CONTENT', width, route, JSON.stringify({ votes: g.votes, visit: g.visitCount, hist: g.historyLabel, src: g.sourceLine })); }
      const es = SEARCH[de ? 'de' : 'en'];
      const so = g.search || {};
      const searchOk = so.present && String(so.cardClass || '').split(/\s+/).includes('info-card') && so.hasList && so.heading === es.heading && Array.isArray(so.items) && so.items.length === 3 && es.items.every((t, i) => so.items[i].text === t && so.items[i].fits && !so.items[i].over) && so.fits && so.headFits && !so.over;
      if (!searchOk) { results.failures++; console.log('GAME SEARCH BLOCK', width, route, JSON.stringify(so)); }
      if (g.chartsHref !== (de ? '/de/charts' : '/charts')) { results.failures++; console.log('GAME CHARTS LINK', width, route, g.chartsHref); }
      const pExp = de
        ? { labels: ['Beispielkachel 1 von 7: Crossroads, gezeichnete Beispieldaten', 'Beispielkachel 2 von 7: Crossroads, gezeichnete Beispieldaten', 'Beispielkachel 3 von 7: Crossroads, gezeichnete Beispieldaten'], line: '3 von 7 Beispielkacheln werden gezeigt', label: 'Beispielkachel' }
        : { labels: ['Sample tile 1 of 7: Crossroads, drawn example data', 'Sample tile 2 of 7: Crossroads, drawn example data', 'Sample tile 3 of 7: Crossroads, drawn example data'], line: 'Showing 3 of 7 sample tiles', label: 'Sample tile' };
      const sExp = de
        ? { rows: ['Server 3 · 12 von 20 Spielern · 42 fps · 58 ms Ping', 'Server 1 · 9 von 20 Spielern · 51 fps · 44 ms Ping', 'Server 5 · 3 von 20 Spielern · 60 fps · 31 ms Ping'], head: 'Vollste zuerst · Stand 14:22 · 3 Server', ping: 'Ping ist die Verzögerung zum Server. Niedriger ist besser.', singleHead: 'Vollste zuerst · Stand 14:22 · 1 Server', singleNote: 'Ein Server: keine Seitenblätterung.', emptyMsg: 'Gerade keine öffentlichen Server.' }
        : { rows: ['Server 3 · 12 of 20 players · 42 fps · 58 ms ping', 'Server 1 · 9 of 20 players · 51 fps · 44 ms ping', 'Server 5 · 3 of 20 players · 60 fps · 31 ms ping'], head: 'Fullest first · as of 14:22 · 3 servers', ping: 'Ping is the delay to the server. Lower is better.', singleHead: 'Fullest first · as of 14:22 · 1 server', singleNote: 'One server: no pager.', emptyMsg: 'No public servers right now.' };
      const pic = g.pictures || { frames: [], labels: [] };
      const picturesOk = !!pic.present && pic.frames.length === 3 && pic.frames.every((f, i) => f.role === 'img' && f.label === pExp.labels[i] && f.w >= 200 && Math.abs(f.ratio - 16 / 9) < 0.03 && f.fits && !f.over) && pic.labels.length === 3 && pic.labels.every((t) => t === pExp.label) && pic.line === pExp.line && !!pic.note && !!pic.example && !!pic.fits && !pic.over && pic.imgs === 0 && !!pic.beforeServers;
      if (!picturesOk) { results.failures++; console.log('GAME PICTURES', width, route, JSON.stringify(pic)); }
      const sv = g.servers || { rows: [] };
      const rowsOk = !!sv.present && sv.rows.length === 3 && sv.rows.every((r, i) => r.text === sExp.rows[i] && r.fits && !r.over) && sv.rows[0].players === 12 && sv.rows[1].players === 9 && sv.rows[2].players === 3 && sv.rows[0].players >= sv.rows[1].players && sv.rows[1].players >= sv.rows[2].players;
      const serversOk = rowsOk && sv.head === sExp.head && sv.pingLine === sExp.ping && !!sv.mainExample && !!sv.single && sv.single.rows === 1 && sv.single.text.includes(sExp.singleHead) && sv.single.text.includes(sExp.singleNote) && !!sv.single.example && !!sv.single.fits && !sv.single.over && !!sv.empty && sv.empty.rows === 0 && sv.empty.text.includes(sExp.emptyMsg) && !!sv.empty.example && !!sv.empty.fits && !sv.empty.over && !!sv.fits && !sv.over && sv.imgs === 0;
      if (!serversOk) { results.failures++; console.log('GAME SERVERS', width, route, JSON.stringify(sv)); }
      if (width === 1280) {
        const file = `${OUT}/${slug}-1280.png`;
        await page.screenshot({ path: file });
        results.screenshots.push(file);
      }
    }
  }



  // /charts and /de/charts dedicated checks at 390 px and 1280 px: five shelves, plain facts, no example rows, no fake data.
  const CHART_NAMES = { en: ['Top trending', 'Up and coming', 'Top playing now', 'Top revisited', 'Fun with friends'], de: ['Top im Trend', 'Im Kommen', 'Top jetzt gespielt', 'Top wiederbesucht', 'Spaß mit Freunden'] };
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: HEIGHTS[width] });
    for (const route of ['/charts', '/de/charts']) {
      const de = route.startsWith('/de/');
      const lang = de ? 'de' : 'en';
      const slug = route.replace(/^\//, '').replace(/\//g, '-');
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await page.waitForTimeout(120);
      const c = await page.evaluate(() => {
        const vw = window.innerWidth;
        const deEl = document.documentElement;
        const main = document.querySelector('main');
        const h1 = main ? main.querySelector('h1') : null;
        const h1cs = h1 ? getComputedStyle(h1) : null;
        const h1r = h1 ? h1.getBoundingClientRect() : null;
        const shelves = [...document.querySelectorAll('[data-shelf]')].map((s) => ({
          id: s.getAttribute('data-shelf'),
          name: (() => { const h = s.querySelector('h2'); if (!h) return ''; const c2 = h.cloneNode(true); c2.querySelectorAll('.pglyph').forEach((x) => x.remove()); return (c2.textContent || '').trim(); })(),
          means: ((s.querySelector('.charts-sorted') || {}).textContent || '').trim(),
        }));
        const facts = document.querySelector('[data-chart-facts]');
        const privacy = document.querySelector('[data-chart-privacy]');
        const plain = document.querySelector('[data-plain-names]');
        const example = document.querySelector('[data-plain-example]');
        const gameLink = (() => { const a = main && main.querySelector('a[href="/game"], a[href="/de/game"]'); return a ? a.getAttribute('href') : ''; })();
        const cmdLink = (() => { const a = main && main.querySelector('a[href="/commands#cmd-charts"], a[href="/de/commands#cmd-charts"]'); return a ? a.getAttribute('href') : ''; })();
        const small = [];
        for (const el of (main ? main.querySelectorAll('a, button') : [])) {
          const b = el.getBoundingClientRect();
          if (b.width < 1 || b.height < 1) continue;
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') continue;
          if (b.height < 44 || b.width < 44) small.push({ tag: el.tagName.toLowerCase(), text: (el.textContent || '').trim().slice(0, 30), w: Math.round(b.width * 10) / 10, h: Math.round(b.height * 10) / 10 });
        }
        const footer = document.querySelector('footer.site-footer');
        const fCharts = footer ? footer.querySelector('[data-footer-charts]') : null;
        return {
          vw, scrollWidth: Math.max(deEl.scrollWidth, document.body.scrollWidth),
          h1: h1 ? { text: (h1.textContent || '').trim(), opacity: h1cs.opacity, visibility: h1cs.visibility, display: h1cs.display, top: Math.round(h1r.top), inView: h1r.top >= 0 && h1r.top < window.innerHeight, fits: h1r.left >= -1 && h1r.right <= vw + 1 } : null,
          shelves,
          facts: facts ? facts.textContent.replace(/\s+/g, ' ').trim() : '',
          factCount: facts ? facts.querySelectorAll('[data-chart-fact]').length : 0,
          privacy: privacy ? privacy.textContent.replace(/\s+/g, ' ').trim() : '',
          mainText: main ? main.textContent.replace(/\s+/g, ' ').trim() : '',
          mainHtml: main ? main.innerHTML : '',
          images: main ? main.querySelectorAll('img').length : 0,
          exampleTags: main ? [...main.querySelectorAll('.example-tag')].filter((el) => !el.closest('[data-day-strip-example]')).length : 0,
          chartRows: main ? main.querySelectorAll('.charts-row').length : 0,
          plainRules: main ? main.querySelectorAll('[data-plain-rule]').length : 0,
          plainCases: main ? main.querySelectorAll('[data-plain-case]').length : 0,
          plainText: plain ? plain.textContent.replace(/\s+/g, ' ').trim() : '',
          plainTag: (() => { const tag = example ? example.querySelector('.tc-plain-tag') : null; const nm = example ? example.querySelector('.tc-plain-name') : null; if (!example || !tag || !nm) return null; const tr = tag.getBoundingClientRect(), nr = nm.getBoundingClientRect(); return { text: tag.textContent.trim(), display: getComputedStyle(tag).display, below: tr.top >= nr.bottom - 1, smaller: parseFloat(getComputedStyle(tag).fontSize) < parseFloat(getComputedStyle(nm).fontSize), images: example.querySelectorAll('img').length, label: (example.getAttribute('aria-label') || '') + ' ' + example.textContent }; })(),
          freshLine: (() => { const el = main ? main.querySelector('[data-fresh-line]') : null; if (!el) return null; const cs = getComputedStyle(el); const sw = el.querySelector('[data-fresh-stale]'); const wrap = el.closest('[data-fresh-example]'); const shelf = main.querySelector('[data-shelf="top-trending"]'); return { text: (el.textContent || '').replace(/\s+/g, ' ').trim(), state: el.getAttribute('data-fresh-state') || '', at: el.getAttribute('data-fresh-at') || '', zone: el.getAttribute('data-fresh-zone') || '', lists: el.getAttribute('data-fresh-lists') || '', total: el.getAttribute('data-fresh-total') || '', beforeFirst: !!(shelf && (el.compareDocumentPosition(shelf) & Node.DOCUMENT_POSITION_FOLLOWING)), label: wrap ? (wrap.textContent || '').replace(/\s+/g, ' ').trim() : '', color: cs.color, opacity: cs.opacity, staleWord: sw ? sw.textContent.trim() : '', staleColor: sw ? getComputedStyle(sw).color : '', staleOpacity: sw ? getComputedStyle(sw).opacity : '' }; })(),
          freshDocs: (() => { const sec = main ? main.querySelector('[data-charts-freshness]') : null; if (!sec) return null; const card = sec.querySelector('[data-fresh-example]'); const gap = sec.querySelector('[data-fresh-gap]'); const dash = sec.querySelector('.tc-fresh-break-line'); const svg = dash ? dash.closest('svg') : null; return { rules: sec.querySelectorAll('[data-fresh-rule]').length, cases: sec.querySelectorAll('[data-fresh-case]').length, breakEl: !!svg, dashed: !!(dash && dash.getAttribute('stroke-dasharray')), gap: !!(gap && /no data|keine Daten/i.test((svg ? svg.textContent : '') + ' ' + (gap.textContent || ''))), texts: card ? (card.textContent || '').replace(/\s+/g, ' ') : '', zeroPoints: svg ? svg.querySelectorAll('circle').length : 0 }; })(),
          plainExampleClean: (() => { if (!main) return false; const clone = main.cloneNode(true); clone.querySelectorAll('[data-plain-example],[data-fresh-example],[data-charts-freshness],[data-day-strip-example]').forEach((x) => x.remove()); return !/example-tag|Example data|Beispieldaten/i.test(clone.textContent || '') && !clone.querySelector('.charts-row') && !/example-tag|data-chart=|charts-row/i.test(clone.innerHTML); })(),
          gameLink, cmdLink, small,
          footerCharts: fCharts ? { href: fCharts.getAttribute('href'), text: fCharts.textContent.trim(), h: Math.round(fCharts.getBoundingClientRect().height) } : null,
          footerChartsCount: footer ? footer.querySelectorAll('[data-footer-charts]').length : 0,
        };
      });
      const names = CHART_NAMES[lang];
      const needFacts = de ? [
        'liest die fünf Regale einmal beim Start und danach alle 10 Minuten', 'mit 5 Abfragen pro Runde', 'nie den Login einer Person', '30 Minuten auf keinem Regal steht, verlässt das Board und wird nie angekündigt', 'Radar-Logzeile pro Tag um 00:05 Berliner Zeit', 'führt PULSE die Zeilen zusammen und markiert es als auf mehreren Listen', '3 oder mehr Regalen bekommt die stärkste Marke, ein gezeichnetes Symbol ohne Emoji', 'Kopfzeile von /radar shelves (auf Deutsch /entdecken listen) zeigt Lesezeit, zurückgemeldete Regale, Zeilen, eindeutige Spiele und wie viele auf mehreren Listen stehen', 'als Werbung markiert und zählen nie als steigend', 'Ein Radar-Alarm kommt nur, wenn ein Spiel neu ist (in den letzten 24 Stunden auf keiner Liste), auf oder über der Spielergrenze liegt (Standard 500, der Betreiber kann sie mit /radar shelves floor ändern) und auf zwei oder mehr Regalen steht', 'um mehr als 50% steigt, alarmiert als eigener Typ radar_jump', 'Höchstens 3 Radar-Alarme pro Server und Stunde und höchstens 1 Sprung', 'Digest als Zahl', 'and 4 more new games', 'unter der Grenze liegt oder bis zur Digest-Zeit von allen Listen verschwunden ist, wird verworfen', '24-Stunden-Seen-Set bleibt', 'back on the list', 'ganzen Woche ohne neues Spiel über der Grenze auf zwei oder mehr Regalen bekommt der Betreiber eine einzelne DM', 'Wenn ein Regal ausfällt, bleibt die letzte gute Liste mit ihrem Alter.', 'Nach drei fehlgeschlagenen Runden in Folge zeigt das Radar einen pausierten Zustand.', 'Das Board zeigt die Spielerzahlen aus den Charts.', 'Eine Spielseite kann eine Live-Zahl von Roblox zeigen, und beide können sich unterscheiden.', 'Block „Movers this hour“ zeigt bis zu 3 Steiger und 3 Faller mit vorzeichenbehafteten Zahlen', 'sagt, dass das letzte Lesen zu alt ist, und zeigt nichts', '/status zeigt eine Radar-Wechselzeile mit gewonnenen und verlorenen Spielen pro Regal', 'öffentliche Spieldaten', 'keine Personendaten',
      ] : [
        'once at start and then every 10 minutes', 'with 5 asks per round', 'never uses a user', 'merges the rows and marks it as on several lists', '3 or more shelves', 'strongest mark', 'drawn glyph with no emoji', '/radar shelves header line', 'read time, shelves back, rows, unique games and how many are on several lists', 'marked as ads and never count as rising', '30 minutes', 'leaves the board and is never announced', 'One radar log line a day at 00:05 Berlin time', 'A radar alert fires only when a game is new (on no list in the last 24 hours), at or above the player floor (default 500, which the owner can change with /radar shelves floor) and on two or more shelves', 'rises more than 50% since the last read alerts as its own type, radar_jump', 'At most 3 radar alerts per guild per hour and at most 1 jump', 'digest as a count', 'and 4 more new games', 'under the floor or gone from every list by digest time is dropped', '24-hour seen set stays', 'back on the list', 'whole week with no new above-floor multi-shelf game, the owner gets one single DM', 'last good list stays with its age', 'three failed rounds in a row', 'radar shows a paused state', 'board shows chart player numbers', 'live count from Roblox, and the two can differ', 'Movers this hour block shows up to 3 risers and 3 fallers with signed numbers', 'previous read is too old and shows nothing', '/status shows one radar churn line with per-shelf gained and lost', 'public game data', 'No player data is used',
      ];
      const needPlain = de ? [
        'Karten und Alarme zeigen den klaren Spielnamen', 'Ein Klammer-Tag oder eine Emoji-Gruppe rückt in eine kleine zweite Zeile, in der Reihenfolge, in der es erschien, nie in den Titel', 'Ein Titel mit 50 oder mehr Zeichen wird an einer Wortgrenze gekürzt, nie mitten in einem Wort oder einem Emoji', 'Wenn ein Spiel sich umbenennt und dieselbe ID behält, behandelt PULSE es als dasselbe Spiel: Der Kernname bleibt, es ist nie ein Alarm und erscheint nie als neues Spiel. Eine Zeile Umbenennungsverlauf bleibt erhalten', 'Suche, /game, /settings watch und die Auswahl in den Einstellungen passen auf den rohen Namen und den klaren Namen, und Vorschläge füllen den klaren Namen ein', 'Der Sprung-Alarm sagt jetzt, dass das Spiel schon gelistet war und von X auf Y Spieler gestiegen ist, und sagt nie „neu“', '[UPDATE] Tower Defense Simulator', 'Tower Defense Simulator', 'Umbenennungsverlauf:', '[UPDATE] Harbor Builders', 'Harbor Builder', 'gleiche Spiel-ID', 'Beispieldaten',
      ] : [
        'Cards and alerts show the clean game name', 'A bracket tag or emoji group moves to a small second line, in the order it appeared, never inside the title', 'A title of 50 or more characters is cut at a word edge, never in the middle of a word or an emoji', 'When a game renames itself and keeps the same id, PULSE treats it as the same game: the core name stays, it is never an alert and never shows up as a new game. One line of rename history is kept', 'Search, /game, /settings watch and the settings picker all match both the raw name and the clean name, and suggestions fill in the clean name', 'The jump alert now says the game was already listed and rose from X to Y players, and never says "new"', '[UPDATE] Tower Defense Simulator', 'Tower Defense Simulator', 'Rename history:', '[UPDATE] Harbor Builders', 'Harbor Builder', 'same game id', 'Example data',
      ];
      const checks = {
        viewport: c.vw === width && c.scrollWidth <= c.vw + 1,
        hero: !!c.h1 && c.h1.opacity === '1' && c.h1.visibility === 'visible' && c.h1.display !== 'none' && c.h1.inView && c.h1.fits && c.h1.text.length > 5,
        order: c.shelves.length === 5 && c.shelves.every((s, i) => s.name === names[i] && s.means.length > 20),
        facts: c.facts.length > 80 && c.factCount === 7 && needFacts.every((t) => c.facts.includes(t) || c.mainText.includes(t)),
        privacy: !!c.privacy && (de ? c.privacy.includes('öffentliche Spieldaten') && c.privacy.includes('keine Personendaten') : c.privacy.includes('public game data') && c.privacy.includes('No player data is used')),
        fresh: !!c.freshLine && c.freshLine.at === '1798038360' && c.freshLine.zone === 'Europe/Berlin' && c.freshLine.lists === '5' && c.freshLine.total === '5' && c.freshLine.beforeFirst && (de ? /Beispieldaten/.test(c.freshLine.label) : /Example data/.test(c.freshLine.label)) && (de ? /^vor \d+ Min\. gelesen · 5 von 5 Listen/.test(c.freshLine.text) : /^read \d+ min ago · 5 of 5 lists/.test(c.freshLine.text)) && c.freshLine.state === ((Math.floor(Date.now() / 1000) - 1798038360) >= 1200 ? 'stale' : 'fresh') && (c.freshLine.state !== 'stale' || ((de ? c.freshLine.staleWord === 'veraltet' : c.freshLine.staleWord === 'stale') && c.freshLine.staleColor === c.freshLine.color && c.freshLine.staleOpacity === c.freshLine.opacity)) && !/\b0\b/.test(c.freshLine.text),
        freshDocs: !!c.freshDocs && c.freshDocs.rules === 4 && c.freshDocs.cases === 4 && c.freshDocs.breakEl && c.freshDocs.dashed === true && c.freshDocs.gap && c.freshDocs.zeroPoints === 0 && (de ? /Beispieldaten/.test(c.freshDocs.texts) : /Example data/.test(c.freshDocs.texts)) && c.freshDocs.texts.includes(de ? 'veraltet' : 'stale') && c.freshDocs.texts.includes(de ? '3 von 5 Listen gelesen' : '3 of 5 lists read') && c.freshDocs.texts.includes(de ? 'Noch keine Daten' : 'no data yet'),
        noFake: c.images === 0 && c.exampleTags === 0 && c.chartRows === 0 && c.plainExampleClean && !!c.plainTag && c.plainTag.images === 0 && (de ? c.plainTag.label.includes('Beispieldaten') : c.plainTag.label.includes('Example data')),
        plain: c.plainRules === 5 && c.plainCases === 2 && needPlain.every((t) => c.plainText.includes(t)) && !!c.plainTag && c.plainTag.text === '[UPDATE]' && c.plainTag.display === 'block' && c.plainTag.below && c.plainTag.smaller,
        gameLink: c.gameLink === (de ? '/de/game' : '/game'),
        cmdLink: c.cmdLink === (de ? '/de/commands#cmd-charts' : '/commands#cmd-charts'),
        footerCharts: c.footerChartsCount === 1 && !!c.footerCharts && c.footerCharts.href === (de ? '/de/charts' : '/charts') && c.footerCharts.text === 'Charts' && c.footerCharts.h > 0 && c.footerCharts.h < 40,
        taps: c.small.length === 0,
      };
      results.charts.push({ route, width, lang, checks, shelves: c.shelves.map((s) => ({ id: s.id, name: s.name })), small: c.small, h1: c.h1 });
      for (const [k, v] of Object.entries(checks)) {
        if (!v) { results.failures++; console.log('CHARTS', k, width, route, JSON.stringify({ h1: c.h1, facts: c.facts.slice(0, 120), privacy: c.privacy.slice(0, 80), gameLink: c.gameLink, cmdLink: c.cmdLink, small: c.small, footerCharts: c.footerCharts })); break; }
      }
      const file = `${OUT}/${slug}-${width}.png`;
      await page.screenshot({ path: file });
      results.screenshots.push(file);
      if (width === 390) {
        const full = `${OUT}/${slug}-full-390.png`;
        await page.screenshot({ path: full, fullPage: true });
        results.screenshots.push(full);
      }
    }
  }

  // /pacts and /de/pacts dedicated checks at 390 px and 1280 px: example cards, lines, drawn buttons, both states, no img.
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    for (const route of ['/pacts', '/de/pacts']) {
      const de = route.startsWith('/de/');
      const slug = route.replace(/^\//, '').replace(/\//g, '-');
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await page.waitForTimeout(140);
      const p = await page.evaluate(() => {
        const vw = window.innerWidth;
        const h1 = document.querySelector('h1');
        const h1r = h1 ? h1.getBoundingClientRect() : null;
        const cards = [...document.querySelectorAll('.pact-card')].map((c) => { const r = c.getBoundingClientRect(); const cs = getComputedStyle(c); return { state: c.getAttribute('data-pact-state'), lines: c.querySelectorAll('.pact-line').length, text: c.textContent.replace(/\s+/g, ' ').trim(), w: Math.round(r.width), right: Math.round(r.right), tag: !!c.querySelector('.example-tag'), blur: cs.backdropFilter || cs.webkitBackdropFilter || '' }; });
        const btns = [...document.querySelectorAll('.pact-btn')].map((b) => { const r = b.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), text: b.textContent.trim(), tag: b.tagName.toLowerCase() }; });
        const flags = document.querySelector('#flags');
        const stored = document.querySelector('#stored');
        const still = document.documentElement.dataset.bg === 'still' || document.documentElement.classList.contains('is-scrolling');
        return { vw, still, scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth), h1: h1 ? { text: h1.textContent.trim(), opacity: getComputedStyle(h1).opacity, top: Math.round(h1r.top), inView: h1r.top >= 0 && h1r.top < window.innerHeight, fits: h1r.left >= -1 && h1r.right <= vw + 1 } : null, cards, btns, flags: flags ? flags.textContent.replace(/\s+/g, ' ').trim() : '', stored: stored ? stored.textContent.replace(/\s+/g, ' ').trim() : '', imgs: document.querySelectorAll('main img').length, examples: document.querySelectorAll('.example-tag').length };
      });
      const joined = p.cards.find((c) => c.state === 'joined') || {};
      const waiting = p.cards.find((c) => c.state === 'waiting') || {};
      const linesJoined = (joined.text || '').match(/Play pact|Spielpakt|ExamplePlayer|You both played|Ihr habt|Refresh|Leave|Aktualisieren|Verlassen/g) || [];
      const checks = {
        viewport: p.vw === width && p.scrollWidth <= p.vw + 1,
        hero: !!p.h1 && p.h1.opacity === '1' && p.h1.inView && p.h1.fits && p.h1.text.length > 5,
        cards: p.cards.length === 2 && joined.lines === 4 && joined.tag && waiting.lines === 3 && waiting.tag && joined.right <= p.vw + 1 && waiting.right <= p.vw + 1,
        lines: linesJoined.length >= 6,
        honest: (joined.text || '').includes(de ? 'Jede Seite kann gehen. Dann wird die Karte für beide gelöscht.' : 'Either side can leave. Then the card deletes for both.'),
        waiting: (waiting.text || '').includes(de ? 'Eine Seite verfolgt gerade nicht, deshalb wartet diese Karte.' : 'One side is not tracking, so this card waits.'),
        buttons: p.btns.length === 2 && p.btns.every((b) => b.tag === 'span' && b.h >= 40 && (de ? ['Aktualisieren', 'Verlassen'] : ['Refresh', 'Leave']).includes(b.text)),
        flags: (p.flags || '').includes(de ? 'Deshalb teilt PULSE nur Flags.' : 'so PULSE shares flags only.'),
        stored: (p.stored || '').includes(de ? 'zwei Nutzer-IDs, die zwei Daten und die Flags' : 'two user ids, the two dates and the flags') && (p.stored || '').includes('/forget'),
        noImg: p.imgs === 0,
        example: p.examples >= 3,
        glass: p.cards.every((c) => /blur\(\d+px\)/.test(c.blur) || (p.still && c.blur === 'none')),
      };
      results.pacts.push({ route, width, checks, cards: p.cards.map((c) => ({ state: c.state, lines: c.lines, w: c.w })), btns: p.btns, h1: p.h1 });
      for (const [k, v] of Object.entries(checks)) {
        if (!v) { results.failures++; console.log('PACTS', k, width, route, JSON.stringify({ h1: p.h1, cards: p.cards.map((c) => ({ state: c.state, lines: c.lines, w: c.w, right: c.right })), btns: p.btns, imgs: p.imgs, blur: p.cards.map((c) => c.blur) })); break; }
      }
      const file = `${OUT}/${slug}-${width}.png`;
      await page.screenshot({ path: file });
      results.screenshots.push(file);
      if (width === 390) {
        const full = `${OUT}/${slug}-full-390.png`;
        await page.screenshot({ path: full, fullPage: true });
        results.screenshots.push(full);
      }
    }
  }

  // Main pages in both languages at 390 px for the visual review.
  const MAIN_SHOTS = [['/', 'home'], ['/tutorial', 'tutorial'], ['/de/tutorial', 'de-tutorial'], ['/features', 'features'], ['/setup', 'setup'], ['/commands', 'commands'], ['/game', 'game'], ['/charts', 'charts'], ['/pacts', 'pacts'], ['/compare', 'compare'], ['/status', 'status'], ['/hub', 'hub'], ['/profile', 'profile'], ['/glass', 'glass'], ['/404.html', '404'], ['/de/', 'de-home'], ['/de/features', 'de-features'], ['/de/setup', 'de-setup'], ['/de/commands', 'de-commands'], ['/de/game', 'de-game'], ['/de/charts', 'de-charts'], ['/de/pacts', 'de-pacts'], ['/de/compare', 'de-compare'], ['/de/status', 'de-status'], ['/de/hub', 'de-hub'], ['/de/profile', 'de-profile'], ['/de/glass', 'de-glass']];
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [route, slug] of MAIN_SHOTS) {
    await page.goto(BASE + route, { waitUntil: 'load' });
    await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await page.waitForTimeout(240);
    const file = `${OUT}/main-${slug}-390.png`;
    await page.screenshot({ path: file });
    results.mainShots.push({ route, file });
    results.screenshots.push(file);
  }

  // Phone reality: real mobile emulation with touch at 390 and 320 px.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE + '/', { waitUntil: 'load' });
  await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
  await page.waitForTimeout(250);
  const ctxInfo = await page.evaluate(() => ({
    maxTouch: navigator.maxTouchPoints,
    coarse: matchMedia('(pointer: coarse)').matches,
    hoverNone: matchMedia('(hover: none)').matches,
    uaMobile: /Mobile/.test(navigator.userAgent),
    viewportMeta: (document.querySelector('meta[name="viewport"]') || {}).content || '',
    dpr: window.devicePixelRatio,
  }));
  results.mobile.context = ctxInfo;
  if (!(ctxInfo.maxTouch >= 1 && ctxInfo.coarse && ctxInfo.hoverNone && ctxInfo.uaMobile && /width=device-width/.test(ctxInfo.viewportMeta))) {
    results.failures++; console.log('MOBILE CONTEXT', JSON.stringify(ctxInfo));
  }

  for (const width of WIDTHS) {
    const height = HEIGHTS[width] || 720;
    await page.setViewportSize({ width, height });
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await page.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await page.waitForTimeout(300);
    const btns = await page.evaluate(() => {
      const out = [];
      for (const el of document.querySelectorAll('.hero-actions .btn')) {
        el.scrollIntoView({ block: 'center', behavior: 'instant' });
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        const cs = getComputedStyle(el);
        out.push({
          text: (el.textContent || '').trim().replace(/\s+/g, ' '),
          href: el.getAttribute('href') || el.getAttribute('data-invite') || '',
          w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
          left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top + window.scrollY), bottom: Math.round(r.bottom + window.scrollY),
          inView: r.left >= -0.5 && r.right <= window.innerWidth + 0.5,
          hit: !!hit && (hit === el || el.contains(hit)),
          clipped: el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1,
          touchAction: cs.touchAction, display: cs.display,
          r: { l: r.left, t: r.top + window.scrollY, r: r.right, b: r.bottom + window.scrollY },
        });
      }
      const overlap = [];
      for (let i = 0; i < out.length; i++) for (let j = i + 1; j < out.length; j++) {
        const a = out[i].r, b = out[j].r;
        const iw = Math.min(a.r, b.r) - Math.max(a.l, b.l), ih = Math.min(a.b, b.b) - Math.max(a.t, b.t);
        if (iw > 0.5 && ih > 0.5) overlap.push([i, j]);
      }
      return { btns: out.map(({ r, ...rest }) => rest), overlap, gap: out.length === 2 ? Math.round((out[1].r.t - out[0].r.b) * 10) / 10 : null };
    });
    const row = { width, height, ...btns };
    results.mobile.heroButtons.push(row);
    const hub = btns.btns.find((b) => /PULSE HUB/.test(b.text));
    const disc = btns.btns.find((b) => /Discord/.test(b.text));
    const badBtn = btns.btns.filter((b) => b.w < 48 || b.h < 48 || !b.inView || !b.hit || b.clipped);
    if (btns.btns.length !== 2 || !hub || !disc || badBtn.length || btns.overlap.length) {
      results.failures++; console.log('HERO BUTTONS', width, JSON.stringify(row));
    }

    const frames = await page.evaluate(async () => {
      const root = document.documentElement;
      const canvas = document.getElementById('pulse-field');
      const live = root.classList.contains('has-live');
      const bg = root.dataset.bg || '';
      const ccs = canvas ? getComputedStyle(canvas) : null;
      const cr = canvas ? canvas.getBoundingClientRect() : { width: 0, height: 0 };
      const beatBefore = getComputedStyle(root).getPropertyValue('--beat-level').trim();
      const times = []; let last = 0;
      await new Promise((res) => { let n = 0; function tick(t) { if (last) times.push(t - last); last = t; if (++n >= 120) res(); else requestAnimationFrame(tick); } requestAnimationFrame(tick); });
      const beatAfter = getComputedStyle(root).getPropertyValue('--beat-level').trim();
      const kw = document.querySelector('.hero-title .k-word');
      const kcs = kw ? getComputedStyle(kw) : null;
      const sorted = times.slice().sort((a, b) => a - b);
      return {
        bg, live, canvasDisplay: ccs ? ccs.display : null,
        canvasCssW: Math.round(cr.width), canvasCssH: Math.round(cr.height),
        canvasPixels: canvas ? [canvas.width, canvas.height] : [0, 0],
        beatBefore, beatAfter,
        frames: times.length, avgFrame: Math.round((times.reduce((a, b) => a + b, 0) / Math.max(1, times.length)) * 100) / 100,
        maxFrame: Math.round((sorted[sorted.length - 1] || 0) * 10) / 10, over50: times.filter((x) => x > 50).length,
        heroWords: document.querySelectorAll('.hero-title .k-word').length,
        heroAnim: kcs ? kcs.animationName : null,
      };
    });
    const frameRow = { width, mode: frames.live ? 'live' : 'still-fallback', ...frames };
    results.mobile.frames.push(frameRow);
    if (frames.heroWords !== 6 || !/heroWord/.test(frames.heroAnim || '')) { results.failures++; console.log('HERO MOTION', width, JSON.stringify({ words: frames.heroWords, anim: frames.heroAnim })); }
    if (frames.live) {
      if (!(frames.canvasDisplay !== 'none' && frames.canvasCssW > 0 && frames.canvasCssH > 0 && frames.maxFrame <= 50 && frames.over50 === 0 && frames.beatBefore !== frames.beatAfter)) {
        results.failures++; console.log('LIVE BACKGROUND', width, JSON.stringify(frameRow));
      }
    } else if (!(frames.bg === 'still' && frames.canvasDisplay === 'none' && frames.maxFrame <= 50 && frames.over50 === 0)) {
      results.failures++; console.log('STILL BACKGROUND FALLBACK', width, JSON.stringify(frameRow));
    }

    // Real touch tap on the HUB hero button.
    let tap = { ok: false };
    try {
      await page.evaluate(() => { const el = document.querySelector('.hero-actions a[href="/hub"]'); if (el) el.scrollIntoView({ block: 'center', behavior: 'instant' }); });
      await page.waitForTimeout(60);
      const box = await page.locator('.hero-actions a[href="/hub"]').boundingBox();
      if (box) {
        await Promise.all([page.waitForURL('**/hub', { timeout: 6000 }), page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2)]);
        await page.waitForLoadState('load');
        tap = { ok: new URL(page.url()).pathname === '/hub', path: new URL(page.url()).pathname };
      }
    } catch (err) { tap = { ok: false, err: String(err).slice(0, 140) }; }
    if (!tap.ok) { results.failures++; console.log('HUB TAP', width, JSON.stringify(tap)); }
    results.mobile.heroButtons[results.mobile.heroButtons.length - 1].hubTap = tap;
  }

      // Delayed font guard: hold both WOFF2 files for 900 ms on the routes that shifted before.
    // Scroll pass: frame intervals while the page scrolls, with a simple 60 fps budget.
    // 390 px runs on the phone context (DPR 2, touch); 1280 px runs on a desktop context at DPR 1.
    let deskCtx = null;
    let deskPage = null;
    for (const [route, width] of SCROLL_ROUTES) {
      try {
        let sp = page;
        if (width === 390) {
          await page.setViewportSize({ width, height: 844 });
        } else {
          if (!deskPage) {
            deskCtx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
            deskPage = await deskCtx.newPage();
          }
          sp = deskPage;
        }
        await sp.goto(BASE + route, { waitUntil: 'load' });
        await sp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
        await sp.waitForTimeout(350);
        const pass = await sp.evaluate(async () => {
          const doc = document.documentElement;
          window.scrollTo({ top: 0, behavior: 'instant' });
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          const max = Math.max(1, doc.scrollHeight - window.innerHeight);
          const frames = [];
          const steps = 160;
          await new Promise((resolve) => {
            let i = 0, last = 0;
            function tick(t) {
              if (last) frames.push(t - last);
              last = t;
              i++;
              window.scrollTo({ top: Math.round((max * i) / steps), behavior: 'instant' });
              if (i > steps) resolve(); else requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });
          const sorted = frames.slice().sort((a, b) => a - b);
          const avg = frames.reduce((a, b) => a + b, 0) / Math.max(1, frames.length);
          return {
            avg: Math.round(avg * 100) / 100,
            p95: Math.round(sorted[Math.floor(sorted.length * 0.95)] * 100) / 100,
            max: Math.round(sorted[sorted.length - 1] * 100) / 100,
            frames: frames.length,
            over25: frames.filter((d) => d > 25).length,
            height: doc.scrollHeight,
          };
        });
        const row = { route, width, ...pass, budget: SCROLL_BUDGET, ok: pass.avg <= SCROLL_BUDGET.avg && pass.p95 <= SCROLL_BUDGET.p95 && pass.frames >= 80 };
        results.scrollPass.push(row);
        if (!row.ok) { results.failures++; console.log('SCROLL FRAME', width, route, JSON.stringify(row)); }
      } catch (err) {
        results.failures++; console.log('SCROLL ERROR', width, route, String(err).slice(0, 160));
      }
    }
    if (deskCtx) { try { await deskCtx.close(); } catch { /* noop */ } }

  const fontPage = await context.newPage();
  try {
    await fontPage.route('**/assets/fonts/*.woff2', async (route) => { await new Promise((r) => setTimeout(r, 900)); await route.continue(); });
    await fontPage.addInitScript(() => {
      window.__pulseCls = 0;
      try { new PerformanceObserver((list) => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.__pulseCls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch { /* noop */ }
    });
    await fontPage.setViewportSize({ width: 390, height: 844 });
    for (const route of ['/my-data', '/quests', '/profile', '/de/commands', '/passport', '/game', '/de/game', '/pacts', '/de/pacts']) {
      await fontPage.goto(BASE + route, { waitUntil: 'load' });
      await fontPage.waitForTimeout(1150);
      const fg = await fontPage.evaluate(async () => {
        try { await document.fonts.ready; } catch { /* noop */ }
        await new Promise((r) => setTimeout(r, 120));
        return { cls: Math.round((window.__pulseCls || 0) * 10000) / 10000, familjen: document.fonts.check('16px "Familjen Grotesk"'), anybody: document.fonts.check('32px "Anybody"') };
      });
      results.mobile.fontSwap.push({ route, delayMs: 900, ...fg });
      if (fg.cls > 0.005) { results.failures++; console.log('FONT SWAP CLS', route, JSON.stringify(fg)); }
    }
  } catch (err) {
    results.failures++; console.log('FONT SWAP ERROR', String(err).slice(0, 160));
  } finally { await fontPage.close(); }

  // ---------- Site 4.3.0: red and black palette, twelve glyphs with words, phone 390/402, greyscale ----------
  {
    const pctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
    const pp = await pctx.newPage();
    await pp.goto(BASE + '/', { waitUntil: 'load' });
    await pp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await pp.waitForTimeout(240);
    const dark = await pp.evaluate(() => {
      const cs = (el) => el ? getComputedStyle(el) : null;
      const color = (el, prop = 'color') => { const c = cs(el); return c ? c[prop] : ''; };
      const btn = document.querySelector('.hero-actions .btn--primary') || document.querySelector('.btn--primary');
      const ghost = document.querySelector('.btn--ghost, .btn--secondary');
      const glyphs = [...document.querySelectorAll('.pglyph')].filter((g) => { const r = g.getBoundingClientRect(); const s = getComputedStyle(g); return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden'; }).map((g) => {
        const w = g.querySelector('.pglyph__word'); const svg = g.querySelector('svg');
        const wr = w ? w.getBoundingClientRect() : null; const wcs = w ? getComputedStyle(w) : null; const scs = svg ? getComputedStyle(svg) : null;
        return { id: g.getAttribute('data-glyph'), word: w ? w.textContent.trim() : '', wordVisible: !!w && !!wr && wr.width > 0 && wr.height > 0 && wcs.visibility !== 'hidden' && wcs.display !== 'none' && parseFloat(wcs.opacity) > 0, svgColor: scs ? scs.color : '', wordColor: wcs ? wcs.color : '', strokeW: svg ? svg.getAttribute('stroke-width') : '', cap: svg ? svg.getAttribute('stroke-linecap') : '', join: svg ? svg.getAttribute('stroke-linejoin') : '', vb: svg ? svg.getAttribute('viewBox') : '' };
      });
      const bodyCs = getComputedStyle(document.body);
      const oldVars = ['--palette-aqua', '--palette-violet', '--palette-slate', '--palette-amber', '--aqua', '--violet', '--slate', '--amber'].map((n) => bodyCs.getPropertyValue(n).trim()).filter(Boolean);
      const redLike = (c) => { const p = c && c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/); if (!p) return false; const [r, g, b] = [+p[1], +p[2], +p[3]]; return r > 150 && g < 130 && b < 130; };
      const bodyParas = [...document.querySelectorAll('main p, main li')].filter((el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden' && (el.textContent || '').trim().length > 15; });
      const redParas = bodyParas.filter((el) => redLike(getComputedStyle(el).color)).map((el) => ({ cls: String(el.className || '').slice(0, 40), color: getComputedStyle(el).color, text: el.textContent.trim().slice(0, 40) }));
      return {
        theme: document.documentElement.getAttribute('data-theme'),
        bodyBg: bodyCs.backgroundColor, bodyColor: bodyCs.color,
        h1: color(document.querySelector('h1')), lead: color(document.querySelector('.hero .lead, .hero-sub, main .lead, main p')),
        btnBg: color(btn, 'backgroundColor'), btnColor: color(btn, 'color'),
        ghostBg: color(ghost, 'backgroundColor'), ghostColor: color(ghost, 'color'), ghostBorder: color(ghost, 'borderTopColor'), ghostW: ghost ? getComputedStyle(ghost).borderTopWidth : '',
        glyphCount: glyphs.length, glyphs,
        dayCards: [...document.querySelectorAll('.day-card')].map((d) => ({ glyph: !!d.querySelector('.pglyph'), word: ((d.querySelector('.pglyph__word') || {}).textContent || '').trim() })),
        heroStats: [...document.querySelectorAll('.hero-hub__stat')].map((d) => ({ glyph: !!d.querySelector('.pglyph'), word: ((d.querySelector('.pglyph__word') || {}).textContent || '').trim() })),
        h2Bad: [...document.querySelectorAll('h2')].filter((h) => !h.classList.contains('sr-only') && !((h.querySelector('.pglyph__word') || {}).textContent || '').trim()).length,
        h2All: [...document.querySelectorAll('h2')].filter((h) => !h.classList.contains('sr-only')).length,
        oldVars, redParas, dataAccent: document.body.getAttribute('data-accent'),
      };
    });
    const darkInk = parseRgb(dark.bodyBg), darkGlyph = parseRgb(dark.glyphs[0] ? dark.glyphs[0].svgColor : ''), darkWord = parseRgb(dark.glyphs[0] ? dark.glyphs[0].wordColor : '');
    const darkGlyphCR = darkInk && darkGlyph ? Math.round(contrastRgb(darkGlyph, darkInk) * 100) / 100 : 0;
    const darkWordCR = darkInk && darkWord ? Math.round(contrastRgb(darkWord, darkInk) * 100) / 100 : 0;
    const glyphBad = dark.glyphs.filter((g) => !g.wordVisible || !g.id || g.id === 'null' || g.vb !== '0 0 24 24' || g.strokeW !== '2' || g.cap !== 'round' || g.join !== 'round');
    const darkOk = dark.theme === null && dark.bodyBg === 'rgb(10, 5, 6)' && dark.h1 === 'rgb(255, 245, 245)' && (dark.lead === 'rgb(240, 168, 174)' || dark.lead === 'rgb(255, 245, 245)') && dark.btnBg === 'rgb(255, 45, 63)' && dark.btnColor === 'rgb(10, 5, 6)' && dark.ghostBg === 'rgb(10, 5, 6)' && dark.ghostColor === 'rgb(255, 245, 245)' && dark.ghostBorder === 'rgb(255, 45, 63)' && dark.ghostW === '1px';
    if (!darkOk) { results.failures++; console.log('PALETTE', 'dark home', JSON.stringify({ bodyBg: dark.bodyBg, h1: dark.h1, lead: dark.lead, btnBg: dark.btnBg, btnColor: dark.btnColor, ghostBg: dark.ghostBg, ghostColor: dark.ghostColor, ghostBorder: dark.ghostBorder, ghostW: dark.ghostW })); }
    if (dark.redParas.length) { results.failures++; console.log('BODY NO RED', 'dark home', JSON.stringify(dark.redParas.slice(0, 4))); }
    if (glyphBad.length || dark.glyphCount < 10 || !dark.glyphs.every((g) => g.svgColor === 'rgb(255, 45, 63)') || darkGlyphCR < 3 || darkWordCR < 4.5) { results.failures++; console.log('GLYPH WORD', 'dark home', JSON.stringify({ count: dark.glyphCount, bad: glyphBad.slice(0, 4), glyphCR: darkGlyphCR, wordCR: darkWordCR, svgColors: [...new Set(dark.glyphs.map((g) => g.svgColor))] })); }
    const daysBad = dark.dayCards.length !== 3 || !dark.dayCards.every((d) => d.glyph && ['Beat', 'Arc', 'Peak'].includes(d.word));
    const statsBad = dark.heroStats.length !== 3 || !dark.heroStats.every((d) => d.glyph && d.word.length > 2);
    if (daysBad || statsBad || dark.h2Bad || dark.oldVars.length || dark.dataAccent) { results.failures++; console.log('GLYPH WORD', 'home structure', JSON.stringify({ dayCards: dark.dayCards, heroStats: dark.heroStats, h2Bad: dark.h2Bad, h2All: dark.h2All, oldVars: dark.oldVars, dataAccent: dark.dataAccent })); }
    results.palette = { dark: { bodyBg: dark.bodyBg, h1: dark.h1, lead: dark.lead, btnBg: dark.btnBg, btnColor: dark.btnColor, ghostBg: dark.ghostBg, ghostColor: dark.ghostColor, ghostBorder: dark.ghostBorder, glyphColor: dark.glyphs[0] ? dark.glyphs[0].svgColor : '', glyphCR: darkGlyphCR, wordCR: darkWordCR, glyphCount: dark.glyphCount, redParas: dark.redParas.length }, light: null, deleteBtn: null, focus: null };

    // Light theme stays inside the seven-colour palette.
    await pp.click('.nav-actions [data-theme-toggle]');
    await pp.waitForTimeout(220);
    await pp.mouse.move(4, 4);
    await pp.waitForTimeout(160);
    const light = await pp.evaluate(() => {
      const cs = (el) => el ? getComputedStyle(el) : null;
      const color = (el, prop = 'color') => { const c = cs(el); return c ? c[prop] : ''; };
      const btn = document.querySelector('.hero-actions .btn--primary') || document.querySelector('.btn--primary');
      const ghost = document.querySelector('.btn--ghost, .btn--secondary');
      const gl = [...document.querySelectorAll('.pglyph')].filter((g) => { const r = g.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
      const g0 = gl[0]; const svg = g0 ? g0.querySelector('svg') : null; const w = g0 ? g0.querySelector('.pglyph__word') : null;
      const bodyCs = getComputedStyle(document.body);
      const hub = document.querySelector('.hero-hub'); const hubCs = hub ? getComputedStyle(hub) : null; const hubSub = hub ? hub.querySelector('.hero-hub__sub, .hero-hub__stat b') : null;
      const toggle = document.querySelector('.nav-actions .theme-toggle'); const tcs = toggle ? getComputedStyle(toggle) : null;
      const langA = document.querySelector('.lang-switch a[aria-current="true"]'); const lcs = langA ? getComputedStyle(langA) : null;
      return { theme: document.documentElement.getAttribute('data-theme'), bodyBg: bodyCs.backgroundColor, bodyColor: bodyCs.color, hubBg: hubCs ? hubCs.backgroundColor : '', hubText: hubSub ? getComputedStyle(hubSub).color : '', toggleBg: tcs ? tcs.backgroundColor : '', toggleColor: tcs ? tcs.color : '', toggleBorder: tcs ? tcs.borderTopColor : '', langBg: lcs ? lcs.backgroundColor : '', langColor: lcs ? lcs.color : '', h1: color(document.querySelector('h1')), lead: color(document.querySelector('.hero .lead, .hero-sub, main .lead, main p')), btnBg: color(btn, 'backgroundColor'), btnColor: color(btn, 'color'), ghostBg: color(ghost, 'backgroundColor'), ghostBorder: color(ghost, 'borderTopColor'), glyphColor: svg ? getComputedStyle(svg).color : '', wordColor: w ? getComputedStyle(w).color : '', glyphCount: gl.length };
    });
    const lightInk = parseRgb(light.bodyBg), lightGlyph = parseRgb(light.glyphColor), lightWord = parseRgb(light.wordColor), lightH1 = parseRgb(light.h1);
    const lightGlyphCR = lightInk && lightGlyph ? Math.round(contrastRgb(lightGlyph, lightInk) * 100) / 100 : 0;
    const lightWordCR = lightInk && lightWord ? Math.round(contrastRgb(lightWord, lightInk) * 100) / 100 : 0;
    const lightTextCR = lightInk && lightH1 ? Math.round(contrastRgb(lightH1, lightInk) * 100) / 100 : 0;
    const hubTxtC = parseRgb(light.hubText), hubBgC = parseRgb(light.hubBg); const hubCR = hubTxtC && hubBgC ? Math.round(contrastRgb(hubTxtC, hubBgC) * 100) / 100 : 0;
    const lightOk = light.theme === 'light' && light.bodyBg === 'rgb(255, 245, 245)' && light.h1 === 'rgb(10, 5, 6)' && light.hubBg === 'rgb(10, 5, 6)' && hubCR >= 4.5 && light.toggleBg === 'rgb(10, 5, 6)' && light.toggleColor === 'rgb(255, 245, 245)' && light.toggleBorder === 'rgb(255, 45, 63)' && light.langBg === 'rgb(255, 45, 63)' && light.langColor === 'rgb(10, 5, 6)' && light.btnBg === 'rgb(255, 45, 63)' && light.btnColor === 'rgb(10, 5, 6)' && light.ghostBg === 'rgb(10, 5, 6)' && light.ghostBorder === 'rgb(255, 45, 63)' && light.glyphColor === 'rgb(142, 15, 28)' && lightGlyphCR >= 3 && lightWordCR >= 4.5 && lightTextCR >= 4.5;
    if (!lightOk) { results.failures++; console.log('PALETTE', 'light home', JSON.stringify({ ...light, lightGlyphCR, lightWordCR, lightTextCR })); }
    results.palette.light = { bodyBg: light.bodyBg, h1: light.h1, hubBg: light.hubBg, hubCR, toggleBg: light.toggleBg, toggleColor: light.toggleColor, langBg: light.langBg, langColor: light.langColor, btnBg: light.btnBg, btnColor: light.btnColor, ghostBg: light.ghostBg, ghostBorder: light.ghostBorder, glyphColor: light.glyphColor, glyphCR: lightGlyphCR, wordCR: lightWordCR, textCR: lightTextCR };
    await pp.evaluate(() => { try { localStorage.removeItem('pulse-theme'); } catch { /* noop */ } });

    // Delete button: deep red fill.
    await pp.goto(BASE + '/boards', { waitUntil: 'load' });
    await pp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await pp.waitForTimeout(160);
    const del = await pp.evaluate(() => { const b = document.querySelector('.pc-leave-btn, .btn--delete, .btn--danger'); const cs = b ? getComputedStyle(b) : null; return cs ? { bg: cs.backgroundColor, color: cs.color, border: cs.borderTopColor } : null; });
    if (!del || del.bg !== 'rgb(142, 15, 28)' || del.color !== 'rgb(255, 245, 245)') { results.failures++; console.log('PALETTE', 'delete button', JSON.stringify(del)); }
    results.palette.deleteBtn = del;

    // Keyboard focus ring stays visible in red on the home page.
    await pp.goto(BASE + '/', { waitUntil: 'load' });
    await pp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
    await pp.waitForTimeout(160);
    let focusInfo = null;
    for (let i = 0; i < 90; i++) {
      await pp.keyboard.press('Tab');
      focusInfo = await pp.evaluate(() => { const a = document.activeElement; if (!a) return null; const cs = getComputedStyle(a); return { tag: a.tagName, cls: String(a.className && a.className.toString ? a.className : '').slice(0, 50), text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30), primary: a.matches('.btn--primary'), outlineColor: cs.outlineColor, outlineWidth: cs.outlineWidth, outlineStyle: cs.outlineStyle, shadow: cs.boxShadow }; });
      if (focusInfo && focusInfo.primary) break;
    }
    const focusOk = !!focusInfo && focusInfo.primary === true && focusInfo.outlineColor === 'rgb(255, 45, 63)' && parseFloat(focusInfo.outlineWidth) >= 2 && focusInfo.outlineStyle === 'solid' && /rgb\(10, 5, 6\)/.test(focusInfo.shadow);
    if (!focusOk) { results.failures++; console.log('FOCUS RING', '4.3 red ring', JSON.stringify(focusInfo)); }
    results.palette.focus = focusInfo;

    // Old accent colours never show up in computed styles on key pages.
    const huePages = [['/', 'home'], ['/tutorial', 'tutorial'], ['/compare', 'compare'], ['/features', 'features']];
    const hueBad = [];
    for (const [route] of huePages) {
      await pp.goto(BASE + route, { waitUntil: 'load' });
      await pp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await pp.waitForTimeout(150);
      const bad = await pp.evaluate(() => {
        const out = [];
        const props = ['color', 'backgroundColor', 'borderTopColor', 'borderBottomColor', 'borderLeftColor', 'borderRightColor'];
        const satHue = (c) => { const m = String(c || '').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/); if (!m) return null; if (m[4] !== undefined && parseFloat(m[4]) === 0) return null; const r = +m[1] / 255, g = +m[2] / 255, b = +m[3] / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; if (d < 0.08 || l < 0.12 || l > 0.9) return null; let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; const s = d / (1 - Math.abs(2 * l - 1)); if (s < 0.35) return null; if (h > 20 && h < 330) return { h: Math.round(h), s: Math.round(s * 100) / 100, c: m[0] }; return null; };
        for (const el of document.querySelectorAll('body *')) {
          const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
          const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
          for (const p of props) { const c = cs[p]; const sh = satHue(c); if (sh) { out.push({ tag: el.tagName.toLowerCase(), cls: String(el.className && el.className.toString ? el.className : '').slice(0, 40), prop: p, color: c, hue: sh.h }); break; } }
          if (out.length >= 8) break;
        }
        return out;
      });
      if (bad.length) hueBad.push({ route, bad });
    }
    if (hueBad.length) { results.failures++; console.log('PALETTE', 'old accent hue', JSON.stringify(hueBad)); }

    // Glyph audit on key pages: headings, tutorial steps, compare labels, empty states, status keys.
    const glyphPages = [
      ['/', 'home', () => ({ h2Bad: [...document.querySelectorAll('h2')].filter((h) => !h.classList.contains('sr-only') && !((h.querySelector('.pglyph__word') || {}).textContent || '').trim()).length, tiles: document.querySelectorAll('.day-card .pglyph, .hero-hub__stat .pglyph').length })],
      ['/tutorial', 'tutorial', () => ({ steps: document.querySelectorAll('.tut-step h2 .pglyph__word').length, h2Bad: [...document.querySelectorAll('.tut-step h2')].filter((h) => !((h.querySelector('.pglyph__word') || {}).textContent || '').trim()).length })],
      ['/compare', 'compare', () => ({ pane: [...document.querySelectorAll('.cmp-pane__k')].filter((el) => ((el.querySelector('.pglyph__word') || {}).textContent || '').trim()).length, panes: document.querySelectorAll('.cmp-pane__k').length, legend: [...document.querySelectorAll('.cmp-legend .pglyph')].filter((el) => ((el.querySelector('.pglyph__word') || {}).textContent || '').trim()).length, alt: [...document.querySelectorAll('.cmp-alt h4 .pglyph')].filter((el) => ((el.querySelector('.pglyph__word') || {}).textContent || '').trim()).length })],
      ['/playground', 'playground', () => ({ states: [...document.querySelectorAll('.state-card')].filter((el) => ((el.querySelector('.pglyph__word') || {}).textContent || '').trim()).length, all: document.querySelectorAll('.state-card').length })],
      ['/commands', 'commands', () => ({ empty: ((document.querySelector('#command-empty .pglyph__word') || {}).textContent || '').trim(), emptyGlyph: !!document.querySelector('#command-empty .pglyph') })],
      ['/status', 'status', () => ({ kvs: [...document.querySelectorAll('.status-kv')].filter((el) => ((el.querySelector('.pglyph__word') || {}).textContent || '').trim()).length, all: document.querySelectorAll('.status-kv').length })],
      ['/features', 'features', () => ({ h2Bad: [...document.querySelectorAll('h2')].filter((h) => !h.classList.contains('sr-only') && !((h.querySelector('.pglyph__word') || {}).textContent || '').trim()).length })],
    ];
    for (const [route, slug, fn] of glyphPages) {
      await pp.goto(BASE + route, { waitUntil: 'load' });
      await pp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await pp.waitForTimeout(150);
      const g = await pp.evaluate(() => {
        const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; };
        const all = [...document.querySelectorAll('.pglyph')];
        const vis = all.filter(visible);
        const noWord = all.filter((el) => !((el.querySelector('.pglyph__word') || {}).textContent || '').trim() || !el.getAttribute('data-glyph')).map((el) => String(el.className || '').slice(0, 40));
        const wordHidden = vis.filter((el) => { const w = el.querySelector('.pglyph__word'); if (!w) return true; const r = w.getBoundingClientRect(); const cs = getComputedStyle(w); return r.width < 2 || r.height < 2 || cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) < 0.5; }).map((el) => el.getAttribute('data-glyph'));
        const badSvg = all.filter((el) => { const s = el.querySelector('svg'); return !s || s.getAttribute('viewBox') !== '0 0 24 24' || s.getAttribute('stroke-width') !== '2' || s.getAttribute('stroke-linecap') !== 'round' || s.getAttribute('stroke-linejoin') !== 'round'; }).length;
        return { all: all.length, vis: vis.length, noWord, wordHidden, badSvg, words: [...new Set(all.map((el) => ((el.querySelector('.pglyph__word') || {}).textContent || '').trim()))] };
      });
      const extra = await pp.evaluate(fn);
      const pageOk = g.all > 0 && g.noWord.length === 0 && g.wordHidden.length === 0 && g.badSvg === 0 && !(extra.h2Bad > 0) && !(extra.steps !== undefined && extra.steps !== 8) && !(extra.panes !== undefined && (extra.pane !== extra.panes || extra.legend !== 2 || extra.alt < 2)) && !(extra.all !== undefined && extra.states !== undefined && extra.states !== extra.all) && !(extra.empty !== undefined && (extra.empty !== 'Break' || !extra.emptyGlyph)) && !(extra.kvs !== undefined && extra.kvs !== extra.all);
      results.glyphs.push({ route, slug, all: g.all, visible: g.vis, words: g.words.slice(0, 12), extra, ok: pageOk });
      if (!pageOk) { results.failures++; console.log('GLYPH WORD', slug, JSON.stringify({ g, extra })); }
    }
    await pctx.close();

    // Phone 390 and 402: home, tutorial, compare.
    const phctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const php = await phctx.newPage();
    for (const width of [390, 402]) {
      await php.setViewportSize({ width, height: width === 402 ? 874 : 844 });
      for (const [route, slug] of [['/', 'home'], ['/tutorial', 'tutorial'], ['/compare', 'compare']]) {
        await php.goto(BASE + route, { waitUntil: 'load' });
        await php.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
        await php.waitForTimeout(180);
        const info = await php.evaluate(() => {
          const all = [...document.querySelectorAll('.pglyph')]; const vis = all.filter((el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; });
          const words = vis.filter((el) => { const w = el.querySelector('.pglyph__word'); if (!w) return false; const r = w.getBoundingClientRect(); return r.width > 1 && r.height > 1 && ((w.textContent || '').trim().length > 1); }).length;
          return { sw: document.documentElement.scrollWidth, vw: innerWidth, bodyBg: getComputedStyle(document.body).backgroundColor, glyphs: all.length, visGlyphs: vis.length, visWords: words, h1: ((document.querySelector('h1') || {}).textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) };
        });
        const file = `${OUT}/v431-phone-${slug}-${width}.png`;
        await php.screenshot({ path: file });
        results.screenshots.push(file);
        const ok = info.sw <= info.vw + 1 && info.bodyBg === 'rgb(10, 5, 6)' && info.glyphs > 0 && info.visGlyphs > 0 && info.visWords === info.visGlyphs && info.h1.length > 2;
        results.phone431.push({ route, width, file, ...info, ok });
        if (!ok) { results.failures++; console.log(width === 390 ? 'PHONE 390' : 'PHONE 402', slug, JSON.stringify(info)); }
      }
    }
    await phctx.close();

    // Greyscale: home, tutorial and the card-heavy features page. Check meaning survives.
    const gsctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
    const gsp = await gsctx.newPage();
    const greyPairs = [['text on ink', parseRgb('rgb(255,245,245)'), parseRgb('rgb(10,5,6)')], ['secondary text on ink', parseRgb('rgb(240,168,174)'), parseRgb('rgb(10,5,6)')], ['red glyph on ink', parseRgb('rgb(255,45,63)'), parseRgb('rgb(10,5,6)')], ['ink on red button', parseRgb('rgb(10,5,6)'), parseRgb('rgb(255,45,63)')], ['deep red glyph on light', parseRgb('rgb(142,15,28)'), parseRgb('rgb(255,245,245)')], ['grey text on light', parseRgb('rgb(90,90,96)'), parseRgb('rgb(255,245,245)')]];
    const greyCR = greyPairs.map(([n, a, b]) => ({ n, ratio: Math.round(contrastRgb(a, b) * 100) / 100 }));
    const greyCrOk = greyCR.every((p) => (p.n.includes('glyph') ? p.ratio >= 3 : p.ratio >= 4.5));
    for (const [route, slug] of [['/', 'home'], ['/tutorial', 'tutorial'], ['/features', 'features']]) {
      await gsp.goto(BASE + route, { waitUntil: 'load' });
      await gsp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await gsp.waitForTimeout(240);
      const colorBuf = await gsp.screenshot({ fullPage: true });
      const file = `${OUT}/v431-greyscale-${slug}.png`;
      await sharp(colorBuf).greyscale().png().toFile(file);
      const meta = await sharp(file).metadata();
      const stats = await sharp(file).stats();
      const ch = stats.channels[0];
      const sample = await sharp(file).resize({ width: 80 }).raw().toBuffer({ resolveWithObject: true });
      let grey = true; const chn = sample.info.channels;
      for (let i = 0; i < sample.data.length; i += chn) { if (Math.abs(sample.data[i] - sample.data[i + 1]) > 1 || Math.abs(sample.data[i + 1] - sample.data[i + 2]) > 1) { grey = false; break; } }
      const range = ch.max - ch.min;
      const ok = grey && range > 80 && ch.stdev > 18 && meta.width === 1280 && meta.height > 1200;
      results.greyscale.push({ route, slug, file, width: meta.width, height: meta.height, min: ch.min, max: ch.max, range, stdev: Math.round(ch.stdev * 10) / 10, grey, contrast: greyCR, ok: ok && greyCrOk });
      results.screenshots.push(file);
      if (!(ok && greyCrOk)) { results.failures++; console.log('GREYSCALE', slug, JSON.stringify({ file, meta: { width: meta.width, height: meta.height }, range, stdev: ch.stdev, grey, greyCR })); }
    }
    await gsctx.close();
  }

  // ---------- Site 4.4.0: text cards at 390 px, two inner columns per row, never one and never three ----------
  {
    const tctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const tcp = await tctx.newPage();
    for (const [route, slug] of [['/features', 'features'], ['/de/features', 'de-features'], ['/setup', 'setup'], ['/de/setup', 'de-setup']]) {
      await tcp.goto(BASE + route, { waitUntil: 'load' });
      await tcp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await tcp.waitForTimeout(160);
      const info = await tcp.evaluate(() => {
        const cards = [...document.querySelectorAll('.tc')];
        const rows = [...document.querySelectorAll('.tc-row')];
        const rowCols = rows.map((el) => getComputedStyle(el).gridTemplateColumns.split(' ').filter((x) => x && x !== '0px').length);
        const badRows = rows.filter((el, i) => rowCols[i] !== 2 || el.getBoundingClientRect().width < 80).length;
        const imgs = cards.filter((c) => c.querySelector('img')).length;
        const noFoot = cards.filter((c) => { const f = c.querySelector('.tc-foot'); return !f || !/Berlin/.test(f.textContent || '') || !/(Source|Quelle):/.test(f.textContent || ''); }).length;
        const noGlyph = cards.filter((c) => !c.querySelector('.tc-title .pglyph__svg') || !c.querySelector('.tc-title .pglyph__word')).length;
        const ring = document.querySelectorAll('#cards-390 .tc-phone .tc').length;
        const footLines = cards.map((c) => { const f = c.querySelector('.tc-foot'); if (!f) return 0; const fs = getComputedStyle(f); const r = f.getBoundingClientRect(); const lh = parseFloat(fs.lineHeight) || 14; const box = r.height - (parseFloat(fs.paddingTop) || 0) - (parseFloat(fs.borderTopWidth) || 0); return Math.max(1, Math.round(box / lh)); });
        const darkPanel = cards.filter((c) => getComputedStyle(c).backgroundColor !== 'rgb(10, 5, 6)' || getComputedStyle(c).borderLeftWidth !== '3px').length;
        return { cards: cards.length, rows: rows.length, badRows, imgs, noFoot, noGlyph, ring, footLines: Math.max(0, ...footLines), darkPanel, sw: document.documentElement.scrollWidth, vw: innerWidth };
      });
      const need = slug.includes('features') ? 14 : 3;
      const ringOk = slug.includes('features') ? info.ring === 8 : true;
      const pageOk = info.cards >= need && info.rows >= info.cards * 2 && info.badRows === 0 && info.imgs === 0 && info.noFoot === 0 && info.noGlyph === 0 && info.darkPanel === 0 && info.footLines <= 1 && ringOk && info.sw <= info.vw + 1;
      results.textCards.push({ route, slug, ...info, ok: pageOk });
      if (!pageOk) { results.failures++; console.log('TEXT CARD 390', slug, JSON.stringify(info)); }
    }
    await tctx.close();
  }

  // ---------- Site 4.5.0: weekly friend board at 390 px, EN + DE, dark + light, normal and 1.4x text ----------
  {
    const OUT450 = 'screenshots/v450';
    mkdirSync(OUT450, { recursive: true });
    const shotCss = '*,*::before,*::after{transition:none!important;animation:none!important}html{scroll-behavior:auto!important}.reveal,.reveal-group,[data-reveal],.what-changed__item,.js .reveal,.js .reveal-group{opacity:1!important;transform:none!important}';
    for (const theme of ['dark', 'light']) {
      const wctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await wctx.addInitScript((th) => { try { if (th === 'light') localStorage.setItem('pulse-theme', 'light'); else localStorage.removeItem('pulse-theme'); } catch { /* noop */ } }, theme);
      const wp = await wctx.newPage();
      for (const [route, lang] of [['/friends', 'en'], ['/de/friends', 'de']]) {
        await wp.goto(BASE + route, { waitUntil: 'load' });
        await wp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
        await wp.addStyleTag({ content: shotCss });
        await wp.waitForTimeout(180);
        const info = await wp.evaluate(() => {
          const sec = document.querySelector('#weekly-board');
          if (!sec) return { missing: true };
          const card = sec.querySelector('.tc-phone[data-tc-sample="weekly-board"] .tc');
          const rules = [...sec.querySelectorAll('.world-board-rules li')];
          const why = [...document.querySelectorAll('#why-board li')];
          const whyTitleEl = document.querySelector('#why-board h3');
          const whyTitle = whyTitleEl ? whyTitleEl.textContent.trim() : '';
          const whyTitleVisible = !!(whyTitleEl && getComputedStyle(whyTitleEl).display !== 'none' && whyTitleEl.getBoundingClientRect().height > 10);
          const rows = [...sec.querySelectorAll('.tc-row')];
          const mains = [...sec.querySelectorAll('.tc-rows > .tc-row')];
          const rowCols = rows.map((el) => getComputedStyle(el).gridTemplateColumns.split(' ').filter((x) => x && x !== '0px').length);
          const badRows = rows.filter((el, i) => rowCols[i] !== 2 || el.getBoundingClientRect().width < 80).length;
          const own = sec.querySelectorAll('.tc-rows > .tc-row--you');
          const ownEl = own[0];
          const ownBg = ownEl ? getComputedStyle(ownEl).backgroundColor : '';
          const cardBg = card ? getComputedStyle(card).backgroundColor : '';
          const gap = ownEl ? ownEl.querySelector('.tc-you-gap') : null;
          const gapRect = gap ? gap.getBoundingClientRect() : null;
          const gapStyle = gap ? getComputedStyle(gap) : null;
          const youEl = ownEl ? ownEl.querySelector('.tc-you') : null;
          const badge = card ? card.querySelector('.tc-badge') : null;
          const foot = card ? card.querySelector('.tc-foot') : null;
          const cardRect = card ? card.getBoundingClientRect() : null;
          const secRect = sec.getBoundingClientRect();
          return {
            rules: rules.length, why: why.length, whyTitle, whyTitleVisible,
            card: !!card, phones: sec.querySelectorAll('.tc-phone').length,
            mains: mains.length, rows: rows.length, badRows,
            own: own.length, you: youEl ? youEl.textContent.trim() : '',
            gap: gap ? gap.textContent.trim() : '', gapVisible: !!(gap && gapStyle && gapStyle.display !== 'none' && gapRect && gapRect.width > 30 && gapRect.height > 8),
            badge: badge ? badge.textContent.trim() : '', badgeInside: !!(badge && card && card.contains(badge)),
            foot: foot ? foot.textContent.replace(/\s+/g, ' ').trim() : '',
            imgs: sec.querySelectorAll('img').length, glyph: card ? card.querySelectorAll('.tc-title .pglyph__svg').length : 0,
            cardBg, ownBg, ownMarked: ownBg !== cardBg && ownBg !== 'rgba(0, 0, 0, 0)',
            cardW: cardRect ? Math.round(cardRect.width) : 0, sectionH: Math.round(secRect.height),
            sw: document.documentElement.scrollWidth, vw: innerWidth
          };
        });
        const needBadge = lang === 'de' ? 'Beispieldaten' : 'Example data';
        const needGap = lang === 'de' ? '1h 05m hinter MintCurrent' : '1h 05m behind MintCurrent';
        const needYou = lang === 'de' ? 'Du' : 'You';
        const needFoot = lang === 'de' ? '22.12.2026, 14:30 Berlin' : '22 Dec 2026, 14:30 Berlin';
        const needSource = lang === 'de' ? 'Quelle: geteilte Statistiken' : 'Source: shared stats';
        const needWhy = lang === 'de' ? 'Warum ein Board, keine Liste' : 'Why a board, not a list';
        const okNormal = !info.missing && info.rules === 7 && info.why === 3 && info.whyTitle === needWhy && info.whyTitleVisible && info.card && info.phones === 1 && info.mains === 10 && info.rows === 14 && info.badRows === 0 && info.own === 1 && info.you === needYou && info.gap === needGap && info.gapVisible && info.badge === needBadge && info.badgeInside && info.foot.includes(needFoot) && info.foot.includes(needSource) && info.imgs === 0 && info.glyph === 1 && info.ownMarked && info.cardW <= 390 && info.cardW >= 300 && info.sw <= info.vw + 1;
        await wp.evaluate(() => { document.querySelectorAll('*').forEach((el) => { if (/(fixed|sticky)/.test(getComputedStyle(el).position)) el.style.setProperty('visibility', 'hidden', 'important'); }); });
        const secFile = `${OUT450}/v450-weekly-board-${lang}-390-${theme}.png`;
        const cardFile = `${OUT450}/v450-board-card-${lang}-390-${theme}.png`;
        await wp.locator('#weekly-board').screenshot({ path: secFile });
        await wp.locator('#weekly-board .tc-phone[data-tc-sample="weekly-board"]').screenshot({ path: cardFile });
        results.screenshots.push(secFile, cardFile);
        let big = null;
        if (theme === 'dark') {
          const before = await wp.evaluate(() => parseFloat(getComputedStyle(document.querySelector('#weekly-board .world-board-rules li')).fontSize));
          await wp.evaluate(() => { document.documentElement.style.fontSize = '140%'; });
          await wp.waitForTimeout(140);
          big = await wp.evaluate((beforePx) => {
            const sec = document.querySelector('#weekly-board');
            const card = sec.querySelector('.tc-phone[data-tc-sample="weekly-board"] .tc');
            const rules = [...sec.querySelectorAll('.world-board-rules li')];
            const why = [...document.querySelectorAll('#why-board li')];
            const bad = [];
            for (const el of [sec, card, ...rules, ...why, ...sec.querySelectorAll('.tc-row, .tc-row span, .tc-row b, .tc-you-gap, .tc-badge, .tc-foot, .world-board-rules b')]) {
              if (!el) continue;
              const r = el.getBoundingClientRect();
              if (r.width > 0 && (r.right > innerWidth + 1 || r.left < -1)) bad.push({ cls: String(el.className || el.tagName).slice(0, 30), left: Math.round(r.left), right: Math.round(r.right) });
            }
            const after = parseFloat(getComputedStyle(rules[0]).fontSize);
            return { scaled: +(after / beforePx).toFixed(2), secH: Math.round(sec.getBoundingClientRect().height), cardH: Math.round(card.getBoundingClientRect().height), sw: document.documentElement.scrollWidth, vw: innerWidth, over: sec.scrollWidth > sec.clientWidth + 1, bad: bad.slice(0, 6) };
          }, before);
          const bigFile = `${OUT450}/v450-weekly-board-${lang}-390-dark-140.png`;
          await wp.locator('#weekly-board').screenshot({ path: bigFile });
          results.screenshots.push(bigFile);
          big.file = bigFile;
          big.ok = big.sw <= big.vw + 1 && big.scaled >= 1.3 && big.bad.length === 0 && !big.over;
        }
        const ok = okNormal && (theme === 'dark' ? !!(big && big.ok) : true);
        results.weeklyBoard.push({ route, lang, theme, ...info, big, ok, files: [secFile, cardFile] });
        if (!ok) {
          results.failures++;
          console.log('WEEKLY BOARD 390', lang, theme, JSON.stringify({ info: { ...info, foot: undefined }, okNormal, big }));
        }
        if (theme === 'dark') await wp.evaluate(() => { document.documentElement.style.fontSize = ''; });
      }
      await wctx.close();
    }
  }

  // ---------- Site 4.6.0: PULSE in your DMs at 390 px, EN + DE, dark + light, normal and 1.4x text ----------
  {
    const OUT460 = 'screenshots/v460';
    mkdirSync(OUT460, { recursive: true });
    const shotCss = '*,*::before,*::after{transition:none!important;animation:none!important}html{scroll-behavior:auto!important}.reveal,.reveal-group,[data-reveal],.what-changed__item,.js .reveal,.js .reveal-group{opacity:1!important;transform:none!important}';
    for (const theme of ['dark', 'light']) {
      const wctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await wctx.addInitScript((th) => { try { if (th === 'light') localStorage.setItem('pulse-theme', 'light'); else localStorage.removeItem('pulse-theme'); } catch { /* noop */ } }, theme);
      const wp = await wctx.newPage();
      for (const [route, lang] of [['/dm', 'en'], ['/de/dm', 'de']]) {
        await wp.goto(BASE + route, { waitUntil: 'load' });
        await wp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
        await wp.addStyleTag({ content: shotCss });
        await wp.waitForTimeout(180);
        const info = await wp.evaluate(() => {
          const card = document.querySelector('#dm-how .tc-phone[data-tc-sample="dm"] .tc');
          const steps = document.querySelectorAll('#dm-how .dm-step');
          const groups = document.querySelectorAll('#dm-commands .dm-group');
          const cmds = document.querySelectorAll('#dm-commands .dm-cmd');
          const writeLine = document.querySelector('#dm-what [data-dm-write-line]');
          const headings = [...document.querySelectorAll('#dm-commands h3, #dm-what h2, #dm-how h2, #dm-commands h2, #dm-rules h2')];
          const glyphHeadings = headings.filter((h) => h.querySelector('.pglyph__svg')).length;
          const cardStyle = card ? getComputedStyle(card) : null;
          const cardRect = card ? card.getBoundingClientRect() : null;
          const hero = document.querySelector('.page-title');
          const link = document.querySelector('#dm-step-1 a[href*="integration_type=1"]');
          return {
            hero: hero ? hero.textContent.trim() : '',
            link: link ? link.getAttribute('href') : '',
            steps: steps.length, groups: groups.length, cmds: cmds.length,
            writeLine: !!(writeLine && writeLine.getBoundingClientRect().height > 20 && /17/.test(writeLine.textContent)),
            botLine: (() => { const el = document.querySelector('#dm-what [data-dm-bot-write]'); return !!(el && el.getBoundingClientRect().height > 20 && /forget/.test(el.textContent)); })(),
            card: !!card, phones: document.querySelectorAll('#dm-how .tc-phone').length,
            cardW: cardRect ? Math.round(cardRect.width) : 0,
            cardBg: cardStyle ? cardStyle.backgroundColor : '',
            cardBorder: cardStyle ? cardStyle.borderLeftColor : '',
            glyphs: card ? card.querySelectorAll('.tc-title .pglyph__svg').length : 0,
            headGlyphs: glyphHeadings, heads: headings.length,
            imgs: document.querySelectorAll('main img').length,
            sw: document.documentElement.scrollWidth, vw: innerWidth,
          };
        });
        const needHero = lang === 'de' ? 'PULSE in deinen DMs' : 'PULSE in your DMs';
        const okNormal = info.hero.includes(needHero) && info.link === 'https://discord.com/oauth2/authorize?client_id=1584219921997635698&scope=applications.commands&integration_type=1' && info.steps === 2 && info.groups === 4 && info.cmds === 27 && info.writeLine && info.botLine && info.card && info.phones === 1 && info.cardW <= 390 && info.cardW >= 300 && info.cardBg !== '' && info.cardBg !== 'rgba(0, 0, 0, 0)' && info.cardBorder !== '' && info.glyphs >= 1 && info.headGlyphs === info.heads && info.heads >= 4 && info.imgs === 0 && info.sw <= info.vw + 1;
        await wp.evaluate(() => { document.querySelectorAll('*').forEach((el) => { if (/(fixed|sticky)/.test(getComputedStyle(el).position)) el.style.setProperty('visibility', 'hidden', 'important'); }); });
        const secFile = `${OUT460}/v460-dm-${lang}-390-${theme}.png`;
        const cardFile = `${OUT460}/v460-dm-card-${lang}-390-${theme}.png`;
        await wp.locator('#dm-how').screenshot({ path: secFile });
        await wp.locator('#dm-how .tc-phone[data-tc-sample="dm"]').screenshot({ path: cardFile });
        results.screenshots.push(secFile, cardFile);
        let big = null;
        if (theme === 'dark') {
          const before = await wp.evaluate(() => parseFloat(getComputedStyle(document.querySelector('#dm-commands .dm-cmd__line')).fontSize));
          await wp.evaluate(() => { document.documentElement.style.fontSize = '140%'; });
          await wp.waitForTimeout(140);
          big = await wp.evaluate((beforePx) => {
            const secs = ['#dm-what', '#dm-how', '#dm-commands', '#dm-rules'].map((s) => document.querySelector(s)).filter(Boolean);
            const bad = [];
            for (const sec of secs) for (const el of [sec, ...sec.querySelectorAll('.dm-cmd, .dm-cmd__line, .dm-cmd__name, .dm-group, .dm-step, .tc, .tc-row, .tc-foot, .dm-url code, .tag')]) {
              const r = el.getBoundingClientRect();
              if (r.width > 0 && (r.right > innerWidth + 1 || r.left < -1)) bad.push({ cls: String(el.className || el.tagName).slice(0, 30), left: Math.round(r.left), right: Math.round(r.right) });
            }
            const after = parseFloat(getComputedStyle(document.querySelector('#dm-commands .dm-cmd__line')).fontSize);
            return { scaled: +(after / beforePx).toFixed(2), sw: document.documentElement.scrollWidth, vw: innerWidth, over: secs.some((s) => s.scrollWidth > s.clientWidth + 1), bad: bad.slice(0, 6) };
          }, before);
          const bigFile = `${OUT460}/v460-dm-${lang}-390-dark-140.png`;
          await wp.locator('#dm-commands').screenshot({ path: bigFile });
          results.screenshots.push(bigFile);
          big.file = bigFile;
          big.ok = big.sw <= big.vw + 1 && big.scaled >= 1.3 && big.bad.length === 0 && !big.over;
        }
        const ok = okNormal && (theme === 'dark' ? !!(big && big.ok) : true);
        results.dm.push({ route, lang, theme, ...info, big, ok, files: [secFile, cardFile] });
        if (!ok) {
          results.failures++;
          console.log('DM 460', lang, theme, JSON.stringify({ info, okNormal, big }));
        }
        if (theme === 'dark') await wp.evaluate(() => { document.documentElement.style.fontSize = ''; });
      }
      for (const [route, lang] of [['/commands', 'en'], ['/de/commands', 'de']]) {
        await wp.goto(BASE + route, { waitUntil: 'load' });
        await wp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
        await wp.waitForTimeout(120);
        const marks = await wp.evaluate((lg) => {
          const cards = [...document.querySelectorAll('article.command-card')];
          const readText = lg === 'de' ? 'Funktioniert in deinen DMs' : 'Works in your DMs';
          const writeText = lg === 'de' ? 'Nur im Server' : 'Server only';
          const botText = lg === 'de' ? 'Funktioniert in der Bot-DM' : 'Works in the bot DM';
          const read = cards.filter((c) => c.querySelector('[data-dm-mark="read"]') && c.textContent.includes(readText));
          const botDm = cards.filter((c) => c.querySelector('[data-dm-mark="bot-dm"]') && c.textContent.includes(botText));
          const write = cards.filter((c) => c.querySelector('[data-dm-mark="write"]') && c.textContent.includes(writeText));
          const badClaims = cards.filter((c) => (c.querySelector('[data-dm-mark="read"]') || c.querySelector('[data-dm-mark="bot-dm"]')) && c.getAttribute('data-dm') !== 'read' && c.getAttribute('data-dm') !== 'bot-dm');
          const block = document.querySelector('[data-dm-block]');
          return { cards: cards.length, read: read.length, botDm: botDm.length, write: write.length, badClaims: badClaims.length, block: !!(block && block.getBoundingClientRect().height > 40), sw: document.documentElement.scrollWidth, vw: innerWidth };
        }, lang);
        const ok = marks.cards === 45 && marks.read === 27 && marks.botDm === 1 && marks.write === 17 && marks.badClaims === 0 && marks.block && marks.sw <= marks.vw + 1;
        results.dm.push({ route, lang, theme, marks, ok });
        if (!ok) {
          results.failures++;
          console.log('DM 460 COMMANDS', lang, JSON.stringify(marks));
        }
        if (theme === 'dark') {
          const file = `${OUT460}/v460-commands-dm-${lang}-390-dark.png`;
          await wp.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
          await wp.locator('#dm-block').screenshot({ path: file }).catch(() => {});
          results.screenshots.push(file);
        }
      }
      await wctx.close();
    }
  }

  // ---------- Site 4.7.0: legal pages at 390 and 1280 px, EN + DE, dark ----------
  {
    const OUT470 = 'screenshots/v470';
    mkdirSync(OUT470, { recursive: true });
    const shotCss = '*,*::before,*::after{transition:none!important;animation:none!important}html{scroll-behavior:auto!important}.reveal,.reveal-group,[data-reveal],.what-changed__item,.js .reveal,.js .reveal-group{opacity:1!important;transform:none!important}';
    const legalRoutes = [['/privacy', 'privacy', 'en'], ['/de/datenschutz', 'de-datenschutz', 'de'], ['/imprint', 'imprint', 'en']];
    for (const width of [390, 1280]) {
      const lctx = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 900 }, deviceScaleFactor: 1 });
      const lp = await lctx.newPage();
      for (const [route, slug, lang] of legalRoutes) {
        await lp.goto(BASE + route, { waitUntil: 'load' });
        await lp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
        await lp.addStyleTag({ content: shotCss });
        await lp.waitForTimeout(160);
        const info = await lp.evaluate(() => {
          const rows = [...document.querySelectorAll('[data-retention-row]')];
          const vals = {};
          for (const r of rows) { const td = r.querySelector('[data-retention-value]'); if (td) vals[td.getAttribute('data-retention-value')] = td.textContent.trim(); }
          const pending = document.querySelector('[data-imprint-pending="true"]');
          const real = document.querySelector('[data-imprint-real="true"]');
          const main = document.querySelector('main');
          const text = main ? main.textContent : '';
          const h1 = document.querySelector('h1');
          return { rows: rows.length, vals, pending: !!(pending && pending.getBoundingClientRect().height > 30), pendingText: pending ? pending.textContent.trim().slice(0, 260) : '', real: !!real, email: text.includes('mamoses788@gmail.com'), tax: /USt-IdNr\.|VAT identification number:|Umsatzsteuer-Identifikationsnummer:/.test(text), h1: h1 ? h1.textContent.trim() : '', sw: document.documentElement.scrollWidth, vw: innerWidth };
        });
        const file = `${OUT470}/v470-${slug}-${width}.png`;
        await lp.screenshot({ path: file });
        results.screenshots.push(file);
        const exp = lang === 'de'
          ? { rawSessionMonths: `${RETENTION.rawSessionMonths} Monate`, rawPlayDays: `${RETENTION.rawPlayDays} Tage`, usageDays: `${RETENTION.usageDays} Tage`, tombstoneHours: `${RETENTION.tombstoneHours} Stunden`, exportHours: `${RETENTION.exportHours} Stunde` }
          : { rawSessionMonths: `${RETENTION.rawSessionMonths} months`, rawPlayDays: `${RETENTION.rawPlayDays} days`, usageDays: `${RETENTION.usageDays} days`, tombstoneHours: `${RETENTION.tombstoneHours} hours`, exportHours: `${RETENTION.exportHours} hour` };
        const isImprint = slug === 'imprint';
        const ok = info.sw <= info.vw + 1 && info.email && info.h1.length > 0 && (isImprint
          ? (info.pending && !info.real && /not yet filled in/i.test(info.pendingText) && !info.tax && info.rows === 0)
          : (info.rows === 5 && Object.entries(exp).every(([k, v]) => info.vals[k] === v)));
        results.legal470.push({ route, slug, lang, width, ...info, ok, file });
        if (!ok) { results.failures++; console.log('LEGAL 470', route, width, JSON.stringify(info)); }
      }
      await lctx.close();
    }
    console.log(`legal 470: ${results.legal470.filter((x) => x.ok).length}/${results.legal470.length} checks at 390 and 1280 px, screenshots in ${OUT470}`);
  }

  // ---------- Site 4.8.0: waiting states, alts, text versions, chart numbers at 390 px ----------
  {
    console.log('Site 4.8.0: waiting states and image-free reading at 390 px');
    // Timing mirrors site/assets/js/demos.js: WAIT_SHOW_MS 350, WAIT_MIN_SHOW_MS 300, abort 8000.
    const OUT480 = 'screenshots/v480';
    mkdirSync(OUT480, { recursive: true });
    const shotCss480 = '*,*::before,*::after{transition:none!important;animation:none!important}html{scroll-behavior:auto!important}.reveal,.reveal-group,[data-reveal],.what-changed__item,.js .reveal,.js .reveal-group{opacity:1!important;transform:none!important}';
    const wctx480 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });

    // Fast path: /status.json answers under 300 ms, so the wait line must never appear.
    {
      const p = await wctx480.newPage();
      await p.addInitScript(() => {
        window.__wait = { shown: 0, hidden: 0 };
        document.addEventListener('DOMContentLoaded', () => {
          const el = document.querySelector('[data-wait-indicator="status"]');
          if (!el) return;
          new MutationObserver(() => {
            if (!el.hidden) { window.__wait.shown = window.__wait.shown || performance.now(); }
            else if (window.__wait.shown && !window.__wait.hidden) { window.__wait.hidden = performance.now(); }
          }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
        });
      });
      await p.goto(BASE + '/status', { waitUntil: 'load' });
      await p.waitForTimeout(700);
      const fast = await p.evaluate(() => ({
        shown: window.__wait.shown,
        waitHidden: document.querySelector('[data-wait-indicator="status"]').hidden,
        failHidden: document.querySelector('[data-status-fail]').hidden,
        clock: document.querySelector('[data-status-clock]').textContent.trim(),
        bot: document.querySelector('[data-status="botVersion"]').textContent.trim(),
        waitCount: document.querySelectorAll('[data-wait-indicator="status"]').length,
        sw: document.documentElement.scrollWidth, vw: innerWidth,
      }));
      const ok = fast.shown === 0 && fast.waitHidden && fast.failHidden && /As of just now\./.test(fast.clock) && fast.bot === '2.48.0' && fast.waitCount === 1 && fast.sw <= fast.vw + 1;
      results.v480.push({ kind: 'status-fast', ...fast, ok });
      if (!ok) { results.failures++; console.log('V480 STATUS FAST', JSON.stringify(fast)); }
      await p.close();
    }

    // Delayed answer arrives after the 350 ms delay: the line shows, then stays at least 300 ms.
    {
      const p = await wctx480.newPage();
      await p.addInitScript(() => {
        window.__wait = { shown: 0, hidden: 0 };
        document.addEventListener('DOMContentLoaded', () => {
          const el = document.querySelector('[data-wait-indicator="status"]');
          if (!el) return;
          new MutationObserver(() => {
            if (!el.hidden) { window.__wait.shown = window.__wait.shown || performance.now(); }
            else if (window.__wait.shown && !window.__wait.hidden) { window.__wait.hidden = performance.now(); }
          }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
        });
      });
      await p.route('**/status.json', async (route) => {
        await new Promise((r) => setTimeout(r, 520));
        await route.continue();
      });
      await p.goto(BASE + '/status', { waitUntil: 'domcontentloaded' });
      await p.waitForTimeout(140);
      const early = await p.evaluate(() => ({ hidden: document.querySelector('[data-wait-indicator="status"]').hidden, shown: window.__wait ? window.__wait.shown : 0 }));
      await p.waitForFunction(() => { const el = document.querySelector('[data-wait-indicator="status"]'); return el && !el.hidden; }, null, { timeout: 2500 });
      const waitText = await p.locator('[data-wait-indicator="status"]').textContent();
      await p.waitForFunction(() => { const el = document.querySelector('[data-wait-indicator="status"]'); return el && el.hidden; }, null, { timeout: 4000 });
      const timed = await p.evaluate(() => ({
        shown: window.__wait.shown, hidden: window.__wait.hidden,
        clock: document.querySelector('[data-status-clock]').textContent.trim(),
        failHidden: document.querySelector('[data-status-fail]').hidden,
        bot: document.querySelector('[data-status="botVersion"]').textContent.trim(),
        site: document.querySelector('[data-status="siteVersion"]').textContent.trim(),
        oldNumber: document.querySelector('.status-top h2').textContent.trim(),
      }));
      const duration = timed.hidden - timed.shown;
      const ok = early.hidden && early.shown === 0 && /Reading \/status\.json/.test(waitText) && duration >= 290 && duration <= 700 && /As of just now\./.test(timed.clock) && timed.failHidden && timed.bot === '2.48.0' && /v4\.10\.0/.test(timed.site) && timed.oldNumber.includes('2.48.0');
      results.v480.push({ kind: 'status-min-show', early, waitText: waitText.trim(), duration: Math.round(duration), ...timed, ok });
      if (!ok) { results.failures++; console.log('V480 STATUS MIN SHOW', JSON.stringify({ early, waitText, duration, timed })); }
      await p.close();
    }

    // Waiting state shot at 390 px: slow answer so the reading line is visible beside the old numbers.
    {
      const p = await wctx480.newPage();
      await p.route('**/status.json', async (route) => {
        await new Promise((r) => setTimeout(r, 1700));
        await route.continue();
      });
      await p.goto(BASE + '/status', { waitUntil: 'domcontentloaded' });
      await p.waitForFunction(() => { const el = document.querySelector('[data-wait-indicator="status"]'); return el && !el.hidden; }, null, { timeout: 2500 });
      await p.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await p.addStyleTag({ content: shotCss480 });
      await p.evaluate(() => { const el = document.querySelector('.status-fresh'); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 420)); });
      await p.waitForTimeout(60);
      const statusShot = `${OUT480}/v480-status-waiting-390.png`;
      await p.screenshot({ path: statusShot });
      results.screenshots.push(statusShot);
      const info = await p.evaluate(() => {
        const fresh = document.querySelector('.status-fresh');
        const fr = fresh ? fresh.getBoundingClientRect() : null;
        const wait = document.querySelector('[data-wait-indicator="status"]');
        return {
          waitVisible: !!wait && !wait.hidden,
          waitText: wait ? wait.textContent.trim() : '',
          h2: document.querySelector('.status-top h2').textContent.trim(),
          freshVisible: !!fr && fr.top >= 0 && fr.top < innerHeight - 40,
          freshTop: fr ? Math.round(fr.top) : -1,
          sw: document.documentElement.scrollWidth, vw: innerWidth,
        };
      });
      const ok = info.waitVisible && info.freshVisible && /Reading \/status\.json/.test(info.waitText) && info.h2.includes('2.48.0') && info.sw <= info.vw + 1;
      results.v480.push({ kind: 'status-wait-shot', ...info, ok, file: statusShot });
      if (!ok) { results.failures++; console.log('V480 STATUS WAIT SHOT', JSON.stringify(info)); }
      await p.close();
    }

    // Failure after the line showed: wait ends, clear message with next step and Retry, old numbers stay, Retry works.
    {
      const p = await wctx480.newPage();
      await p.addInitScript(() => {
        window.__wait = { shown: 0, hidden: 0 };
        document.addEventListener('DOMContentLoaded', () => {
          const el = document.querySelector('[data-wait-indicator="status"]');
          if (!el) return;
          new MutationObserver(() => {
            if (!el.hidden) { window.__wait.shown = window.__wait.shown || performance.now(); }
            else if (window.__wait.shown && !window.__wait.hidden) { window.__wait.hidden = performance.now(); }
          }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
        });
      });
      let failFirst = true;
      await p.route('**/status.json', async (route) => {
        if (failFirst) {
          failFirst = false;
          await new Promise((r) => setTimeout(r, 620));
          await route.abort();
        } else {
          await route.continue();
        }
      });
      await p.goto(BASE + '/status', { waitUntil: 'domcontentloaded' });
      await p.waitForFunction(() => { const f = document.querySelector('[data-status-fail]'); const w = document.querySelector('[data-wait-indicator="status"]'); return f && !f.hidden && w && w.hidden; }, null, { timeout: 4000 });
      const failInfo = await p.evaluate(() => ({
        text: document.querySelector('[data-status-fail]').textContent.trim(),
        retryText: document.querySelector('[data-status-retry]').textContent.trim(),
        retryDisabled: document.querySelector('[data-status-retry]').disabled,
        waitHidden: document.querySelector('[data-wait-indicator="status"]').hidden,
        failHidden: document.querySelector('[data-status-fail]').hidden,
        clock: document.querySelector('[data-status-clock]').textContent.trim(),
        bot: document.querySelector('[data-status="botVersion"]').textContent.trim(),
        h2: document.querySelector('.status-top h2').textContent.trim(),
        duration: Math.round(window.__wait.hidden - window.__wait.shown),
        shown: window.__wait.shown > 0,
      }));
      const failOk = failInfo.waitHidden && !failInfo.failHidden && failInfo.shown && failInfo.duration >= 290 && /\/status\.json/.test(failInfo.text) && /Check your connection/.test(failInfo.text) && failInfo.retryText === 'Retry' && !failInfo.retryDisabled && failInfo.bot === '2.48.0' && failInfo.h2.includes('2.48.0') && failInfo.clock === 'Checked at build time.';
      await p.locator('[data-status-retry]').click();
      await p.waitForFunction(() => { const f = document.querySelector('[data-status-fail]'); const c = document.querySelector('[data-status-clock]'); return f && f.hidden && c && /As of just now\./.test(c.textContent); }, null, { timeout: 4000 });
      const retryInfo = await p.evaluate(() => ({
        failHidden: document.querySelector('[data-status-fail]').hidden,
        waitHidden: document.querySelector('[data-wait-indicator="status"]').hidden,
        retryDisabled: document.querySelector('[data-status-retry]').disabled,
        clock: document.querySelector('[data-status-clock]').textContent.trim(),
        bot: document.querySelector('[data-status="botVersion"]').textContent.trim(),
      }));
      const retryOk = retryInfo.failHidden && retryInfo.waitHidden && !retryInfo.retryDisabled && /As of just now\./.test(retryInfo.clock) && retryInfo.bot === '2.48.0';
      const ok = failOk && retryOk;
      results.v480.push({ kind: 'status-fail-retry', fail: failInfo, retry: retryInfo, failOk, retryOk, ok });
      if (!ok) { results.failures++; console.log('V480 STATUS FAIL RETRY', JSON.stringify({ failInfo, retryInfo, failOk, retryOk })); }
      await p.close();
    }

    // Loading state card at 390 px: one spinner, no skeleton; screenshot of the real section.
    {
      const p = await wctx480.newPage();
      await p.goto(BASE + '/playground#states', { waitUntil: 'load' });
      await p.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await p.addStyleTag({ content: shotCss480 });
      const card = p.locator('.state-card[data-state="loading"]');
      await card.scrollIntoViewIfNeeded();
      await p.waitForTimeout(80);
      const loadingShot = `${OUT480}/v480-loading-390.png`;
      await p.screenshot({ path: loadingShot });
      results.screenshots.push(loadingShot);
      const info = await p.evaluate(() => {
        const lc = document.querySelector('.state-card[data-state="loading"]');
        const r = lc ? lc.getBoundingClientRect() : null;
        return {
          waitIndicators: document.querySelectorAll('[data-wait-indicator]').length,
          spinners: document.querySelectorAll('.g-spin').length,
          skel: document.querySelectorAll('.g-skel').length,
          busy: lc ? lc.getAttribute('aria-busy') : null,
          text: lc ? lc.textContent.replace(/\s+/g, ' ').trim() : '',
          visible: !!r && r.top < innerHeight && r.bottom > 0,
          sw: document.documentElement.scrollWidth, vw: innerWidth,
        };
      });
      const de = await wctx480.newPage();
      await de.goto(BASE + '/de/playground#states', { waitUntil: 'load' });
      const deInfo = await de.evaluate(() => {
        const lc = document.querySelector('.state-card[data-state="loading"]');
        return { waitIndicators: document.querySelectorAll('[data-wait-indicator]').length, spinners: document.querySelectorAll('.g-spin').length, busy: lc ? lc.getAttribute('aria-busy') : null, text: lc ? lc.textContent.replace(/\s+/g, ' ').trim() : '' };
      });
      await de.close();
      const ok = info.waitIndicators === 1 && info.spinners === 1 && info.skel === 0 && info.busy === 'true' && info.text.includes('One read in progress.') && info.sw <= info.vw + 1 && deInfo.waitIndicators === 1 && deInfo.spinners === 1 && deInfo.busy === 'true' && deInfo.text.includes('Ein Lesevorgang läuft.');
      results.v480.push({ kind: 'loading-card', ...info, de: deInfo, ok, file: loadingShot });
      if (!ok) { results.failures++; console.log('V480 LOADING CARD', JSON.stringify({ info, deInfo })); }
      await p.close();
    }

    // Chart page at 390 px: trend card shows the key numbers in text beside the chart.
    {
      const p = await wctx480.newPage();
      await p.goto(BASE + '/features', { waitUntil: 'load' });
      await p.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await p.addStyleTag({ content: shotCss480 });
      await p.locator('.g-trend').scrollIntoViewIfNeeded();
      await p.waitForTimeout(80);
      const chartShot = `${OUT480}/v480-chart-390.png`;
      await p.screenshot({ path: chartShot });
      results.screenshots.push(chartShot);
      const info = await p.evaluate(() => {
        const key = document.querySelector('.g-trend [data-chart-numbers="trend"]');
        const box = key ? key.getBoundingClientRect() : null;
        return {
          keyText: key ? key.textContent.replace(/\s+/g, ' ').trim() : '',
          keyVisible: !!box && box.width > 0 && box.height > 0,
          charts: document.querySelectorAll('[data-chart]').length,
          chartNums: document.querySelectorAll('[data-chart-numbers]').length,
          sw: document.documentElement.scrollWidth, vw: innerWidth,
        };
      });
      const ok = info.keyVisible && /18 play days/.test(info.keyText) && /7 zero days/.test(info.keyText) && /3 gaps/.test(info.keyText) && /7 Dec 2026/.test(info.keyText) && info.charts === info.chartNums && info.sw <= info.vw + 1;
      results.v480.push({ kind: 'chart-390', ...info, ok, file: chartShot });
      if (!ok) { results.failures++; console.log('V480 CHART 390', JSON.stringify(info)); }
      await p.close();
    }

    // Card page at 390 px: share card image, alt and visible text version; screenshot.
    {
      const p = await wctx480.newPage();
      await p.goto(BASE + '/profile#share', { waitUntil: 'load' });
      await p.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await p.addStyleTag({ content: shotCss480 });
      await p.locator('#share .sc-wide').first().scrollIntoViewIfNeeded();
      await p.waitForTimeout(80);
      const cardShot = `${OUT480}/v480-card-390.png`;
      await p.screenshot({ path: cardShot });
      results.screenshots.push(cardShot);
      const info = await p.evaluate(() => {
        const figs = [...document.querySelectorAll('#share figure.sc-wide')];
        return {
          figures: figs.length,
          alts: figs.map((f) => (f.querySelector('img') || {}).alt || ''),
          texts: figs.map((f) => { const t = f.querySelector('[data-img-text]'); if (!t) return ''; const r = t.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? t.textContent.replace(/\s+/g, ' ').trim() : ''; }),
          sw: document.documentElement.scrollWidth, vw: innerWidth,
        };
      });
      const ok = info.figures === 2 && info.alts.every((a) => a.length > 40 && /Example|Beispiel/.test(a)) && info.texts.every((t) => t.length > 60) && info.texts.some((t) => /PULSE score 77, 42 h 15 m all time/.test(t)) && info.texts.some((t) => /52 of 60/.test(t)) && info.sw <= info.vw + 1;
      results.v480.push({ kind: 'card-390', ...info, ok, file: cardShot });
      if (!ok) { results.failures++; console.log('V480 CARD 390', JSON.stringify(info)); }
      await p.close();
    }

    // images off: block every content image, the text versions must stay visible on all 8 image pages.
    {
      const ictx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
      await ictx.route(/\/assets\/.*\.(?:webp|png|jpe?g|gif|svg|avif)(?:\?|$)/i, (route) => route.abort());
      const ip = await ictx.newPage();
      const specs = [['/listing', 5], ['/de/listing', 5], ['/profile', 2], ['/de/profile', 2], ['/share-cards', 2], ['/de/share-cards', 2], ['/game', 1], ['/de/game', 1]];
      const rows = [];
      for (const [route, n] of specs) {
        await ip.goto(BASE + route, { waitUntil: 'load' });
        await ip.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
        const r = await ip.evaluate((expect) => {
          const els = [...document.querySelectorAll('[data-img-text]')];
          const vis = els.filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 20 && getComputedStyle(el).visibility !== 'hidden'; });
          return { expected: expect, count: els.length, visible: vis.length, minLen: Math.min(...els.map((el) => el.textContent.replace(/\s+/g, ' ').trim().length)), sample: vis[0] ? vis[0].textContent.replace(/\s+/g, ' ').trim().slice(0, 80) : '', sw: document.documentElement.scrollWidth, vw: innerWidth };
        }, n);
        rows.push({ route, ...r, ok: r.count === n && r.visible === n && r.minLen > 50 && r.sw <= r.vw + 1 });
      }
      await ictx.close();
      const ok = rows.every((r) => r.ok);
      results.v480.push({ kind: 'images-off', rows, ok });
      if (!ok) { results.failures++; console.log('V480 IMAGES OFF', JSON.stringify(rows.filter((r) => !r.ok))); }
    }

    // Focus ring at 390 px on dark: icon-only heatmap cell shows a solid 2 px ring with 3:1 or better contrast.
    {
      const p = await wctx480.newPage();
      await p.goto(BASE + '/playground', { waitUntil: 'load' });
      await p.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await p.evaluate(() => { document.documentElement.setAttribute('data-theme', 'dark'); });
      await p.keyboard.press('Tab');
      await p.locator('.hm-cell').first().focus();
      await p.waitForTimeout(80);
      const f = await p.evaluate(() => {
        const el = document.querySelector('.hm-cell');
        const cs = getComputedStyle(el);
        const buttons = [...document.querySelectorAll('button')];
        const iconOnly = buttons.filter((b) => !b.textContent.replace(/✓|≡|▦|◊|→|■|▲|●/g, '').trim());
        return {
          theme: document.documentElement.getAttribute('data-theme') || 'dark',
          ink: getComputedStyle(document.documentElement).getPropertyValue('--palette-ink').trim(),
          outlineStyle: cs.outlineStyle, outlineWidth: parseFloat(cs.outlineWidth), outlineColor: cs.outlineColor,
          boxShadow: cs.boxShadow, focusVisible: el.matches(':focus-visible'), active: document.activeElement === el,
          cells: document.querySelectorAll('.hm-cell').length,
          iconOnly: iconOnly.length, iconUnnamed: iconOnly.filter((b) => !b.getAttribute('aria-label')).length,
          sw: document.documentElement.scrollWidth, vw: innerWidth,
        };
      });
      const hexRgb = (h) => { const m = /^#([0-9a-f]{6})$/i.exec(String(h || '').trim()); return m ? { r: parseInt(m[1].slice(0, 2), 16), g: parseInt(m[1].slice(2, 4), 16), b: parseInt(m[1].slice(4, 6), 16) } : null; };
      const ring = parseRgb(f.outlineColor), ink = hexRgb(f.ink);
      const ratio = ring && ink ? Math.round(contrastRgb(ring, ink) * 100) / 100 : 0;
      const ok = f.active && f.theme === 'dark' && f.focusVisible && f.outlineStyle === 'solid' && f.outlineWidth >= 2 && ratio >= 3 && f.iconUnnamed === 0 && f.cells === 168 && f.sw <= f.vw + 1;
      results.v480.push({ kind: 'focus-ring', ...f, contrast: ratio, ok });
      if (!ok) { results.failures++; console.log('V480 FOCUS RING', JSON.stringify({ ...f, contrast: ratio })); }
      await p.close();
    }

    await wctx480.close();
    console.log(`waiting 480: ${results.v480.filter((x) => x.ok).length}/${results.v480.length} checks at 390 px, images off text versions ok, screenshots in ${OUT480}`);
  }
  // ---------- Site 4.9.5: 30-day strip docs, 34 FAQ answers, German badges, bot 2.46.0 facts and phone screenshots at 390 px ----------
  {
    console.log('Site 4.10.0: release notes, limits, alerts, digest mock, 35 FAQ answers, bot 2.48.0 facts and phone screenshots at 390 px');
    const OUT495 = 'screenshots/v4100';
    mkdirSync(OUT495, { recursive: true });
    const shotCss495 = '*,*::before,*::after{transition:none!important;animation:none!important}html{scroll-behavior:auto!important}.reveal,.reveal-group,[data-reveal],.what-changed__item,.js .reveal,.js .reveal-group{opacity:1!important;transform:none!important}html.js.settle-armed [data-settle]{opacity:1!important;transform:none!important}.site-header{position:static!important}.back-top{display:none!important}';
    const wctx495 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    const p = await wctx495.newPage();
    const chartCtx495 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    await chartCtx495.addInitScript(() => { const fixed = (1798038360 + 240) * 1000; Date.now = () => fixed; });
    const chartP = await chartCtx495.newPage();
    const routes495 = [
      ['/', 'home', 'en', ['New in site v4.10.0.', 'Real release notes for 2.48.0', '2.48.0', '1216', '114', '/changelog', '/limits', '/alerts', '20:00 Berlin']],
      ['/charts', 'charts', 'en', ['What PULSE cannot know', 'A day that is unknown', 'A month at a glance', '30-day strip', '● played, ○ missed, ▒ unknown. The three marks differ by shape, not only by colour.', 'A day PULSE did not see is unknown and is drawn ▒, never ○.', 'A session of zero seconds still counts as played and is drawn ●.', 'Example data', '● played · ○ missed · ▒ unknown', '30 days to 24 Dec', 'Seen 27 of 30 days', 'Nothing new watches anything: the strip reads the same stored days.', 'Three states', 'An unknown day never ends a streak, never breaks a run and never lowers a best run.']],
      ['/de/charts', 'de-charts', 'de', ['Was PULSE nicht wissen kann', 'Ein Tag, der unbekannt ist', 'Ein Monat auf einen Blick', '30-Tage-Streifen', '● gespielt, ○ verpasst, ▒ unbekannt. Die drei Marken unterscheiden sich in der Form, nicht nur in der Farbe.', 'Ein Tag, den PULSE nicht gesehen hat, ist unbekannt und wird als ▒ gezeichnet, nie als ○.', 'Eine Sitzung von null Sekunden zählt trotzdem als gespielt und wird als ● gezeichnet.', 'Beispieldaten', '● gespielt · ○ verpasst · ▒ unbekannt', '30 days to 24 Dec', 'Nur 27 von 30 Tagen gesehen', 'Nichts Neues beobachtet etwas: Der Streifen liest dieselben gespeicherten Tage.', 'Drei Zustände', 'Ein unbekannter Tag beendet nie eine Serie, bricht nie einen Lauf und senkt nie einen Bestlauf.']],
      ['/status', 'status', 'en', ['2.48.0', 'v4.10.0', '1216', '114', '45 of 45']],
      ['/de/status', 'de-status', 'de', ['2.48.0', 'v4.10.0', '1216', '114', '45 von 45']],
      ['/changelog', 'changelog', 'en', ['v2.48.0', 'Site v4.10.0', 'What this release does not do', 'It does not ping anyone.', 'It does not blame Roblox when PULSE was down.', 'Added', 'Changed', 'Fixed', 'Security', '20:00 Berlin', '23:00-08:00', 'v2.47.0', 'Site v4.9.5', 'v2.46.0', 'v2.45.5', 'Site v4.9.4', 'v2.45.4', 'Site v4.9.3', 'v2.45.3']],
      ['/de/changelog', 'de-changelog', 'de', ['v2.48.0', 'Seite v4.10.0', 'Was dieses Release nicht tut', 'Es pingt niemanden.', 'Neu', 'Geändert', 'Behoben', 'Sicherheit', 'v2.47.0', 'Seite v4.9.5', 'v2.46.0', 'Seite v4.9.4', 'v2.45.5']],
      ['/privacy', 'privacy', 'en', ['2.48.0', '4a1c126', '1216 tests in 114 test files', 'Outside services that receive data', 'Roblox', 'Discord', 'Bot-Hosting.net', 'NVIDIA', 'Google Gemini', 'text.pollinations.ai', '24 months', '365 days', '30 days', '24 hours', '1 hour']],
      ['/de/datenschutz', 'de-datenschutz', 'de', ['2.48.0', '4a1c126', '1216 Tests in 114 Testdateien', 'Dienste außerhalb, die Daten erhalten', 'Roblox', 'Discord', 'Bot-Hosting.net', 'NVIDIA', 'Google Gemini', 'text.pollinations.ai', '24 Monate', '365 Tage', '30 Tage', '24 Stunden', '1 Stunde']],
      ['/roadmap', 'roadmap', 'en', ['2.48.0 · Daily digest, missed-alert recovery, readable 30-day strip and a build that tests itself', 'Done. 45 of 45 slots used, 1216 tests in 114 test files, 12 glyphs; 45 commands (28 read and 17 write).', '2.47.0 · Radar board news', 'Eight ideas from the idea bank that are not live. The first idea is the profile card with a small face and folded numbers.', 'Profile card: a small face, folded numbers', '2.46.0 · 30-day strip in /records, German badges and piece 66', '2.45.5 · Unknown days', '2.45.4 · Records and badges']],
      ['/de/roadmap', 'de-roadmap', 'de', ['2.48.0 · Tages-Digest, Erholung nach verpassten Alarmen, lesbarer 30-Tage-Streifen und ein Build, der sich selbst testet', 'Erledigt. 45 von 45 Plätzen belegt, 1216 Tests in 114 Testdateien, 12 Symbole; 45 Befehle (28 lesend und 17 schreibend).', '2.46.0 · 30-Tage-Streifen', 'Acht Ideen aus der Ideensammlung, die nicht live sind. Die erste Idee ist die Profilkarte mit einem kleinen Gesicht und gefalteten Zahlen.', '2.45.5 · Unbekannte Tage', '2.45.4 · Bestwerte- und Abzeichen-Karten']],
      ['/faq', 'faq', 'en', ['What is new in PULSE 2.48.0?', 'When does the daily digest arrive?', 'One digest card per day at 20:00 Berlin by default.', 'Why does a day show ▒?', 'What happens when Roblox does not answer?', 'Roblox did not answer for 4 minutes', '35 answers']],
      ['/de/faq', 'de-faq', 'de', ['Was ist neu in PULSE 2.48.0?', 'Wann kommt der Tages-Digest?', 'Eine Digest-Karte pro Tag standardmäßig um 20:00 Berlin.', 'Warum zeigt ein Tag ▒?', 'Was passiert, wenn Roblox nicht antwortet?', 'Roblox hat 4 Minuten lang nicht geantwortet', '35 Antworten']],
      ['/limits', 'limits', 'en', ['Known limits', 'PULSE cannot see time it did not observe.', 'unknown, not idle', 'One Roblox account per person.', "PULSE never shows one person's numbers to another person.", 'Waiting on the owner.', 'Roblox sign-in approval', 'Discord directory check', 'Imprint details', 'The imprint page stays marked as waiting.']],
      ['/de/limits', 'de-limits', 'de', ['Bekannte Grenzen', 'PULSE sieht keine Zeit, die es nicht beobachtet hat.', 'unbekannt, nicht Leerlauf', 'Ein Roblox-Konto pro Person.', 'PULSE zeigt nie die Zahlen einer Person einer anderen Person.', 'Wartet auf den Betreiber.', 'Roblox-Anmeldefreigabe', 'Discord-Verzeichnisprüfung', 'Impressumsangaben', 'Die Impressumsseite bleibt als wartend markiert.']],
      ['/alerts', 'alerts', 'en', ['One digest a day', 'One card per day at 20:00 Berlin by default', 'Quiet hours 23:00-08:00', 'No @everyone ever', 'The recovery line', 'If PULSE was down, the next card says in one short line that the time is unknown, and it never blames Roblox.', 'Change a time or the quiet hours', '/alerts time', '/alerts quiet', 'PULSE was down: the time is unknown.', 'Example data']],
      ['/de/alerts', 'de-alerts', 'de', ['Ein Digest am Tag', 'standardmäßig um 20:00 Berlin', 'Ruhezeiten 23:00–08:00', 'Nie @everyone', 'Die Erholungszeile', 'Uhrzeit und Ruhezeiten ändern', '/alerts time', '/alerts quiet', 'PULSE war aus: Die Uhrzeit ist unbekannt.', 'Beispieldaten']],
      ['/commands/demo', 'demo', 'en', ['Daily digest · 20:00 Berlin', 'PULSE was down: the time is unknown.', 'EXAMPLE DATA']],
      ['/de/commands/demo', 'de-demo', 'de', ['Tages-Digest · 20:00 Berlin', 'PULSE war aus: Die Uhrzeit ist unbekannt.', 'BEISPIELDATEN']],
      ['/commands', 'commands', 'en', ['PULSE reads only the one account the owner controls and nothing else.', 'A day Roblox does not answer is marked unknown, and a run continues across it.', 'You played 2 days ago.', 'A play today starts a new run.', 'block glyph ▒', 'no free slot left', 'Owner-only milestone badges', 'clean game name', 'watchlist picker', 'quiet radar alerts', '/radar shelves floor', 'back on the list']],
      ['/de/commands', 'de-commands', 'de', ['PULSE liest nur das eine Konto, das der Betreiber kontrolliert, und sonst nichts.', 'Ein Tag, an dem Roblox nicht antwortet, wird als unbekannt markiert, und ein Lauf geht über ihn hinweg.', 'Du hast vor 2 Tagen gespielt.', 'Ein Spiel heute startet einen neuen Lauf.', 'Blockmarke ▒', 'kein Platz mehr frei', 'Meilenstein-Abzeichen nur für den Inhaber', 'klaren Spielnamen', 'Auswahl für beobachtete Spiele', 'leisen Radar-Alarmen', '/radar shelves floor', 'back on the list']],
    ];
    for (const [route, slug, lang, tokens] of routes495) {
      const isCharts = route === '/charts' || route === '/de/charts';
      const pg = isCharts ? chartP : p;
      await pg.goto(BASE + route, { waitUntil: 'load' });
      await pg.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await pg.addStyleTag({ content: shotCss495 });
      await pg.waitForTimeout(120);
      const info = await pg.evaluate(() => {
        const main = document.querySelector('main');
        const footer = document.querySelector('footer.site-footer');
        const fCharts = footer ? footer.querySelector('[data-footer-charts]') : null;
        const fr = fCharts ? fCharts.getBoundingClientRect() : null;
        const inScroll = (el) => { let a = el.parentElement; while (a && a !== document.body) { const cs = getComputedStyle(a); if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') return true; a = a.parentElement; } return false; };
        const textEls = main ? [...main.querySelectorAll('h1,h2,h3,h4,p,li,a,span,strong,em,b,small,button,summary,dt,dd,figcaption')] : [];
        const clipped = textEls.filter((el) => {
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden' || !(el.textContent || '').trim()) return false;
          if (el.closest('svg') || inScroll(el)) return false;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return false;
          return r.left < -1 || r.right > innerWidth + 1;
        }).map((el) => el.tagName + '.' + el.className + ':' + (el.textContent || '').trim().slice(0, 30));
        const blockEls = main ? [...main.querySelectorAll('[data-card-limits] p,[data-card-limits] h2,[data-card-limits] h3,[data-card-limits] li,[data-card-limits] a,[data-card-limits] span,[data-board-life] p,[data-board-life] h2,[data-board-life] h3,[data-board-life] li,[data-board-life] a,[data-board-life] span,[data-board-wait] p,[data-board-wait] h2,[data-board-wait] h3,[data-board-wait] li,[data-board-wait] a,[data-board-wait] span,[data-card-fold] p,[data-card-fold] h2,[data-card-fold] h3,[data-card-fold] li,[data-card-fold] a,[data-card-fold] span,[data-charts-freshness] p,[data-charts-freshness] h2,[data-charts-freshness] h3,[data-charts-freshness] li')] : [];
        const blockClipped = blockEls.filter((el) => {
          const cs = getComputedStyle(el);
          if (el.closest('svg')) return false;
          return el.scrollWidth > el.clientWidth + 1 && !cs.display.startsWith('inline') && cs.display !== 'contents' && cs.overflowX !== 'auto' && cs.overflowX !== 'scroll';
        }).map((el) => el.tagName + '.' + el.className);
        return {
          vw: innerWidth,
          sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
          bodyText: (document.body.textContent || '').replace(/\s+/g, ' ').trim(),
          footerHref: fCharts ? fCharts.getAttribute('href') : '',
          footerText: fCharts ? fCharts.textContent.trim() : '',
          footerH: fr ? Math.round(fr.height) : 0,
          footerCount: footer ? footer.querySelectorAll('[data-footer-charts]').length : 0,
          clippedCount: clipped.length,
          clipped: clipped.slice(0, 6),
          blockClipped,
          mainNoExample: (() => { if (!main) return false; const clone = main.cloneNode(true); clone.querySelectorAll('[data-plain-example],[data-fresh-example],[data-charts-freshness],[data-day-strip-example]').forEach((x) => x.remove()); return !clone.querySelector('.example-tag') && !clone.querySelector('.charts-row') && !main.querySelector('img') && !/Example data|Beispieldaten|example-tag/i.test(clone.textContent || ''); })(),
          plainRules: main ? main.querySelectorAll('[data-plain-rule]').length : 0,
          plainCases: main ? main.querySelectorAll('[data-plain-case]').length : 0,
          plainTag: (() => { const ex = main ? main.querySelector('[data-plain-example]') : null; const tag = ex ? ex.querySelector('.tc-plain-tag') : null; const nm = ex ? ex.querySelector('.tc-plain-name') : null; if (!ex || !tag || !nm) return null; const tr = tag.getBoundingClientRect(), nr = nm.getBoundingClientRect(); return { text: tag.textContent.trim(), display: getComputedStyle(tag).display, below: tr.top >= nr.bottom - 1, smaller: parseFloat(getComputedStyle(tag).fontSize) < parseFloat(getComputedStyle(nm).fontSize), label: (ex.getAttribute('aria-label') || '') + ' ' + ex.textContent }; })(),
          fresh: (() => { const el = main ? main.querySelector('[data-fresh-line]') : null; if (!el) return null; const cs = getComputedStyle(el); const sw = el.querySelector('[data-fresh-stale]'); const wrap = el.closest('[data-fresh-example]'); const shelf = main.querySelector('[data-shelf="top-trending"]'); return { text: (el.textContent || '').replace(/\s+/g, ' ').trim(), state: el.getAttribute('data-fresh-state') || '', beforeFirst: !!(shelf && (el.compareDocumentPosition(shelf) & Node.DOCUMENT_POSITION_FOLLOWING)), labelOk: /Example data|Beispieldaten/.test(wrap ? wrap.textContent : ''), colorOk: sw ? getComputedStyle(sw).color === cs.color && getComputedStyle(sw).opacity === cs.opacity && getComputedStyle(sw).fontWeight === cs.fontWeight : true, textNoZero: !/\b0\b/.test((el.textContent || '')) }; })(),
          docs: (() => { const sec = main ? main.querySelector('[data-charts-freshness]') : null; if (!sec) return null; const card = sec.querySelector('[data-fresh-example]'); const svg = sec.querySelector('.tc-fresh-break-line') ? sec.querySelector('.tc-fresh-break-line').closest('svg') : null; const text = card ? (card.textContent || '').replace(/\s+/g, ' ') : ''; return { rules: sec.querySelectorAll('[data-fresh-rule]').length, cases: sec.querySelectorAll('[data-fresh-case]').length, breakOk: !!(svg && sec.querySelector('.tc-fresh-break-line').getAttribute('stroke-dasharray') && /no data|keine Daten/i.test(svg.textContent || '') && sec.querySelector('[data-fresh-gap]')), hasStale: /stale|veraltet/.test(text), hasShort: /3 of 5 lists read|3 von 5 Listen gelesen/.test(text), hasMissing: /no data yet|Noch keine Daten/.test(text), noImages: sec.querySelectorAll('img').length === 0 }; })(),
          boardLife: (() => { const sec = main ? main.querySelector('[data-board-life]') : null; if (!sec) return null; const txt = (sec.textContent || '').replace(/\s+/g, ' ').trim(); const nums = [...new Set(txt.match(/\d+/g) || [])].join(','); const ro = sec.querySelector('[data-docs-readonly]'); const rules = [...sec.querySelectorAll('[data-board-rule]')]; const fits = [...sec.querySelectorAll('*')].filter((el) => el.children.length === 0 && (el.textContent || '').trim() && !el.closest('svg')).every((el) => { const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return true; const cs = getComputedStyle(el); const inline = cs.display.startsWith('inline') || cs.display === 'contents'; return r.left >= -1 && r.right <= innerWidth + 1 && (inline || el.scrollWidth <= el.clientWidth + 1); }); return { rules: rules.length, order: rules.map((x) => x.getAttribute('data-board-rule')).join(','), readonly: ro ? (ro.textContent || '').replace(/\s+/g, ' ').trim() : '', nums, imgs: sec.querySelectorAll('img').length, tables: sec.querySelectorAll('table').length, charts: sec.querySelectorAll('[data-chart]').length, emoji: /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(txt), readOnlySentence: txt.includes("PULSE is read only on the owner's Roblox account.") || txt.includes('PULSE liest nur auf dem Roblox-Konto des Betreibers.'), changeSentence: txt.includes('The board is edited only when something really changed. If nothing changed, PULSE sends nothing.') || txt.includes('Das Board wird nur bearbeitet, wenn sich wirklich etwas geändert hat. Wenn sich nichts geändert hat, sendet PULSE nichts.'), oldSentence: txt.includes('posts a new board once and keeps the old one if it is older than 14 days.') || txt.includes('postet PULSE einmal ein neues Board und behält das alte, wenn es älter als 14 Tage ist.'), budgetSentence: txt.includes("one line per boot to say how many of the day's 200 command creates it used, and it skips the whole set when the day is spent. The old commands keep working.") || txt.includes('eine Zeile pro Start, wie viele der 200 Befehls-Erstellungen des Tages es genutzt hat, und lässt den ganzen Satz aus, wenn der Tag verbraucht ist. Die alten Befehle funktionieren weiter.'), fits, clipped: [...sec.querySelectorAll('h2,h3,p,a,span,strong,li')].filter((el) => { if (el.closest('svg')) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); if (r.width === 0 || cs.display === 'none') return false; return r.left < -1 || r.right > innerWidth + 1; }).length }; })(),
          boardWait: (() => { const sec = main ? main.querySelector('[data-board-wait]') : null; if (!sec) return null; const txt = (sec.textContent || '').replace(/\s+/g, ' ').trim(); const nums = [...new Set(txt.match(/\d+/g) || [])].join(','); const rules = [...sec.querySelectorAll('[data-wait-rule]')]; const fits = [...sec.querySelectorAll('*')].filter((el) => el.children.length === 0 && (el.textContent || '').trim() && !el.closest('svg')).every((el) => { const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return true; const cs = getComputedStyle(el); const inline = cs.display.startsWith('inline') || cs.display === 'contents'; return r.left >= -1 && r.right <= innerWidth + 1 && (inline || el.scrollWidth <= el.clientWidth + 1); }); return { rules: rules.length, order: rules.map((x) => x.getAttribute('data-wait-rule')).join(','), nums, imgs: sec.querySelectorAll('img').length, tables: sec.querySelectorAll('table').length, charts: sec.querySelectorAll('[data-chart]').length, emoji: /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(txt), slowSentence: txt.includes('Discord slows edits on messages older than one hour and answers "try again later".') || txt.includes('Discord bremst Bearbeitungen an Nachrichten, die älter als eine Stunde sind, und antwortet mit „try again later“.'), retrySentence: txt.includes('PULSE waits once, tries the same board again, and only posts a new board if it is refused twice in the same hour.') || txt.includes('PULSE wartet einmal, versucht dasselbe Board noch einmal und postet nur dann ein neues Board, wenn es in derselben Stunde zweimal abgelehnt wird.'), quietSentence: txt.includes('If it is refused three times, it stays quiet until the hour is over.') || txt.includes('Wird es dreimal abgelehnt, bleibt es still, bis die Stunde vorbei ist.'), fits, clipped: [...sec.querySelectorAll('h2,h3,p,a,span,strong,li')].filter((el) => { if (el.closest('svg')) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); if (r.width === 0 || cs.display === 'none') return false; return r.left < -1 || r.right > innerWidth + 1; }).length }; })(),
          cardFold: (() => { const sec = main ? main.querySelector('[data-card-fold]') : null; if (!sec) return null; const txt = (sec.textContent || '').replace(/\s+/g, ' ').trim(); const nums = [...new Set(txt.match(/\d+/g) || [])].join(','); const rules = [...sec.querySelectorAll('[data-fold-rule]')]; const fits = [...sec.querySelectorAll('*')].filter((el) => el.children.length === 0 && (el.textContent || '').trim() && !el.closest('svg')).every((el) => { const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return true; const cs = getComputedStyle(el); const inline = cs.display.startsWith('inline') || cs.display === 'contents'; return r.left >= -1 && r.right <= innerWidth + 1 && (inline || el.scrollWidth <= el.clientWidth + 1); }); return { rules: rules.length, order: rules.map((x) => x.getAttribute('data-fold-rule')).join(','), nums, imgs: sec.querySelectorAll('img').length, tables: sec.querySelectorAll('table').length, charts: sec.querySelectorAll('[data-chart]').length, emoji: /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(txt), rowsSentence: txt.includes('The radar card shows five rows. The rest sit behind a closed "All N rows" line.') || txt.includes('Die Radar-Karte zeigt fünf Zeilen. Der Rest steht hinter einer geschlossenen Zeile „Alle N Zeilen“.'), nameSentence: txt.includes('A long game name is cut at 60 characters.') || txt.includes('Ein langer Spielname wird bei 60 Zeichen gekürzt.'), countSentence: txt.includes('If rows are left out, the card says how many.') || txt.includes('Wenn Zeilen weggelassen werden, sagt die Karte, wie viele.'), fits, clipped: [...sec.querySelectorAll('h2,h3,p,a,span,strong,li')].filter((el) => { if (el.closest('svg')) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); if (r.width === 0 || cs.display === 'none') return false; return r.left < -1 || r.right > innerWidth + 1; }).length }; })(),
          cardLimits: (() => { const sec = main ? main.querySelector('[data-card-limits]') : null; if (!sec) return null; const txt = (sec.textContent || '').replace(/\s+/g, ' ').trim(); const nums = [...new Set(txt.match(/\d+/g) || [])].join(','); const rt = sec.querySelector('[data-card-readtime]'); const rules = [...sec.querySelectorAll('[data-card-rule]')]; const fits = [...sec.querySelectorAll('*')].filter((el) => el.children.length === 0 && (el.textContent || '').trim() && !el.closest('svg')).every((el) => { const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return true; const cs = getComputedStyle(el); const inline = cs.display.startsWith('inline') || cs.display === 'contents'; return r.left >= -1 && r.right <= innerWidth + 1 && (inline || el.scrollWidth <= el.clientWidth + 1); }); return { rules: rules.length, order: rules.map((x) => x.getAttribute('data-card-rule')).join(','), readtime: rt ? (rt.textContent || '').replace(/\s+/g, ' ').trim() : '', nums, imgs: sec.querySelectorAll('img').length, tables: sec.querySelectorAll('table').length, charts: sec.querySelectorAll('[data-chart]').length, emoji: /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(txt), readtimeSentence: /bottom of the card, in the footer, not in the body|unten auf der Karte, in der Fußzeile, nicht im Karteninhalt/.test(txt), fits, clipped: [...sec.querySelectorAll('h2,h3,p,a,span,strong,li')].filter((el) => { if (el.closest('svg')) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); if (r.width === 0 || cs.display === 'none') return false; return r.left < -1 || r.right > innerWidth + 1; }).length }; })(),
          cannotKnow: (() => { const sec = main ? main.querySelector('[data-cannot-know]') : null; if (!sec) return null; const txt = (sec.textContent || '').replace(/\s+/g, ' ').trim(); const nums = [...new Set(txt.match(/\d+/g) || [])].sort().join(','); const rules = [...sec.querySelectorAll('[data-cannot-rule]')]; const fits = [...sec.querySelectorAll('*')].filter((el) => el.children.length === 0 && (el.textContent || '').trim() && !el.closest('svg')).every((el) => { const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return true; const cs = getComputedStyle(el); const inline = cs.display.startsWith('inline') || cs.display === 'contents'; return r.left >= -1 && r.right <= innerWidth + 1 && (inline || el.scrollWidth <= el.clientWidth + 1); }); const note = sec.querySelector('[data-cannot-view]'); const fold = main.querySelector('[data-card-fold]'); const plain = main.querySelector('[data-plain-names]'); return { rules: rules.length, order: rules.map((x) => x.getAttribute('data-cannot-rule')).join(','), nums, cards: sec.querySelectorAll('.info-card').length, notes: sec.querySelectorAll('.note-card').length, note: note ? (note.textContent || '').replace(/\s+/g, ' ').trim() : '', imgs: sec.querySelectorAll('img').length, tables: sec.querySelectorAll('table').length, charts: sec.querySelectorAll('[data-chart]').length, emoji: /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(txt), feedSentence: /Roblox publishes no machine-readable status feed\. Its status page is written by a person, and its usual API paths answer 404\. So PULSE can never say "Roblox is down"\.|Roblox veröffentlicht keinen maschinenlesbaren Status-Feed\. Die Statusseite wird von einem Menschen geschrieben, und die üblichen API-Pfade antworten mit 404\. Deshalb kann PULSE nie sagen „Roblox ist down“\./.test(txt), seenSentence: /PULSE can only say what it saw itself, for example "Roblox did not answer for 4 minutes" and, from two hours, "We could not see Roblox for 2 hours"\.|PULSE kann nur sagen, was es selbst gesehen hat, zum Beispiel „Roblox hat 4 Minuten lang nicht geantwortet“ und ab zwei Stunden „Wir konnten Roblox 2 Stunden lang nicht sehen“\./.test(txt), unknownSentence: /A day Roblox does not answer is marked unknown, never as a missed day, and a run continues across it\.|Ein Tag, an dem Roblox nicht antwortet, wird als unbekannt markiert, nie als verpasster Tag, und ein Lauf geht über ihn hinweg\./.test(txt), ownView: /PULSE reports its own view, not Roblox's\.|PULSE berichtet die eigene Sicht, nicht die von Roblox\./.test(txt), afterFold: !!(fold && (fold.compareDocumentPosition(sec) & Node.DOCUMENT_POSITION_FOLLOWING)), beforeNext: !!(plain && (sec.compareDocumentPosition(plain) & Node.DOCUMENT_POSITION_FOLLOWING)), fits, clipped: [...sec.querySelectorAll('h2,h3,p,a,span,strong,li')].filter((el) => { if (el.closest('svg')) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); if (r.width === 0 || cs.display === 'none') return false; return r.left < -1 || r.right > innerWidth + 1; }).length }; })(),
          unknownDay: (() => { const sec = main ? main.querySelector('[data-unknown-day]') : null; if (!sec) return null; const txt = (sec.textContent || '').replace(/\s+/g, ' ').trim(); const rules = [...sec.querySelectorAll('[data-unknown-rule]')]; const fits = [...sec.querySelectorAll('*')].filter((el) => el.children.length === 0 && (el.textContent || '').trim() && !el.closest('svg')).every((el) => { const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return true; const cs = getComputedStyle(el); const inline = cs.display.startsWith('inline') || cs.display === 'contents'; return r.left >= -1 && r.right <= innerWidth + 1 && (inline || el.scrollWidth <= el.clientWidth + 1); }); const ex = sec.querySelector('[data-unknown-example-line]'); const nb = sec.querySelector('[data-unknown-noblame]'); const cannot = main.querySelector('[data-cannot-know]'); const plain = main.querySelector('[data-plain-names]'); return { rules: rules.length, order: rules.map((x) => x.getAttribute('data-unknown-rule')).join(','), nums: [...new Set(txt.match(/\d+/g) || [])].join(','), dots: (txt.match(/\./g) || []).length, cards: sec.querySelectorAll('.info-card').length, notes: sec.querySelectorAll('.note-card').length, example: ex ? (ex.textContent || '').replace(/\s+/g, ' ').trim() : '', noblame: nb ? (nb.textContent || '').replace(/\s+/g, ' ').trim() : '', imgs: sec.querySelectorAll('img').length, tables: sec.querySelectorAll('table').length, charts: sec.querySelectorAll('[data-chart]').length, emoji: /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(txt), leadSentence: /A day Roblox does not answer is unknown, not missed\.|Ein Tag, an dem Roblox nicht antwortet, ist unbekannt, nicht verpasst\./.test(txt), typesSentence: /A day with any played read is played, a day with only unknown reads is drawn unknown with the block glyph ▒, and every other day is missed\.|Ein Tag mit einem gespielten Abruf ist gespielt, ein Tag mit nur unbekannten Abrufen wird unbekannt mit der Blockmarke ▒ gezeichnet, und jeder andere Tag ist verpasst\./.test(txt), neverSentence: /An unknown day never ends a streak, never breaks a run and never lowers a best run\.|Ein unbekannter Tag beendet nie eine Serie, bricht nie einen Lauf und senkt nie einen Bestlauf\./.test(txt), noblameSentence: /PULSE cannot tell whether the game or the network had the problem\.|PULSE kann nicht sagen, ob das Spiel oder das Netz das Problem hatte\./.test(txt), afterCannot: !!(cannot && (cannot.compareDocumentPosition(sec) & Node.DOCUMENT_POSITION_FOLLOWING)), beforeNext: !!(plain && (sec.compareDocumentPosition(plain) & Node.DOCUMENT_POSITION_FOLLOWING)), fits, clipped: [...sec.querySelectorAll('h2,h3,p,a,span,strong,li')].filter((el) => { if (el.closest('svg')) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); if (r.width === 0 || cs.display === 'none') return false; return r.left < -1 || r.right > innerWidth + 1; }).length }; })(),
          dayStrip: (() => { const sec = main ? main.querySelector('[data-day-strip]') : null; if (!sec) return null; const txt = (sec.textContent || '').replace(/\s+/g, ' ').trim(); const rules = [...sec.querySelectorAll('[data-day-strip-rule]')]; const ex = sec.querySelector('[data-day-strip-example]'); const stripEl = sec.querySelector('[data-day-strip-strip]'); const plain = main.querySelector('[data-plain-names]'); const unknown = main.querySelector('[data-unknown-day]'); return { rules: rules.length, order: rules.map((x) => x.getAttribute('data-day-strip-rule')).join(','), cards: sec.querySelectorAll('.info-card').length, notes: sec.querySelectorAll('.note-card').length, strip: stripEl ? stripEl.textContent.trim() : '', legend: ((sec.querySelector('[data-day-strip-legend]') || {}).textContent || '').trim(), windowLine: ((sec.querySelector('[data-day-strip-window]') || {}).textContent || '').trim(), coverage: ((sec.querySelector('[data-day-strip-coverage]') || {}).textContent || '').trim(), label: ((sec.querySelector('[data-day-strip-example-label]') || {}).textContent || '').trim(), hasExampleLabel: !!(ex && ex.querySelector('.example-tag')), imgs: sec.querySelectorAll('img').length, tables: sec.querySelectorAll('table').length, charts: sec.querySelectorAll('[data-chart]').length, emoji: /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(txt), title: ((sec.querySelector('h2') || {}).textContent || '').trim(), afterUnknown: !!(unknown && (unknown.compareDocumentPosition(sec) & Node.DOCUMENT_POSITION_FOLLOWING)), beforeNext: !!(plain && (sec.compareDocumentPosition(plain) & Node.DOCUMENT_POSITION_FOLLOWING)), clipped: [...sec.querySelectorAll('h2,h3,p,a,span,strong,li')].filter((el) => { if (el.closest('svg')) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); if (r.width === 0 || cs.display === 'none') return false; return r.left < -1 || r.right > innerWidth + 1; }).length }; })(),
        };
      });
      const expectedHref = lang === 'de' ? '/de/charts' : '/charts';
      const freshExpected = lang === 'de' ? 'vor 4 Min. gelesen · 5 von 5 Listen' : 'read 4 min ago · 5 of 5 lists';
      const chartOk = !isCharts || (!!info.fresh && info.fresh.state === 'fresh' && info.fresh.text === freshExpected && info.fresh.beforeFirst && info.fresh.labelOk && info.fresh.colorOk && info.fresh.textNoZero && !!info.docs && info.docs.rules === 4 && info.docs.cases === 4 && info.docs.breakOk && info.docs.hasStale && info.docs.hasShort && info.docs.hasMissing && info.docs.noImages);
      const limitsOk = !isCharts || (!!info.cardLimits && info.cardLimits.rules === 4 && info.cardLimits.order === 'count,trim,name,lines' && info.cardLimits.nums === '25' && info.cardLimits.imgs === 0 && info.cardLimits.tables === 0 && info.cardLimits.charts === 0 && !info.cardLimits.emoji && info.cardLimits.readtimeSentence && info.cardLimits.fits && info.cardLimits.clipped === 0 && /Example data|Beispieldaten/.test(info.cardLimits.readtime) === false);
      const boardOk = !isCharts || (!!info.boardLife && info.boardLife.rules === 3 && info.boardLife.order === 'change,new,budget' && info.boardLife.nums === '14,200' && info.boardLife.imgs === 0 && info.boardLife.tables === 0 && info.boardLife.charts === 0 && !info.boardLife.emoji && info.boardLife.readOnlySentence && info.boardLife.changeSentence && info.boardLife.oldSentence && info.boardLife.budgetSentence && info.boardLife.fits && info.boardLife.clipped === 0 && /Example data|Beispieldaten/.test(info.boardLife.readonly) === false);
      const waitOk = !isCharts || (!!info.boardWait && info.boardWait.rules === 3 && info.boardWait.order === 'slow,retry,quiet' && info.boardWait.nums === '' && info.boardWait.imgs === 0 && info.boardWait.tables === 0 && info.boardWait.charts === 0 && !info.boardWait.emoji && info.boardWait.slowSentence && info.boardWait.retrySentence && info.boardWait.quietSentence && info.boardWait.fits && info.boardWait.clipped === 0);
      const foldOk = !isCharts || (!!info.cardFold && info.cardFold.rules === 3 && info.cardFold.order === 'rows,name,count' && info.cardFold.nums === '60' && info.cardFold.imgs === 0 && info.cardFold.tables === 0 && info.cardFold.charts === 0 && !info.cardFold.emoji && info.cardFold.rowsSentence && info.cardFold.nameSentence && info.cardFold.countSentence && info.cardFold.fits && info.cardFold.clipped === 0);
      const cannotOk = !isCharts || (!!info.cannotKnow && info.cannotKnow.rules === 3 && info.cannotKnow.order === 'feed,seen,unknown' && info.cannotKnow.nums === '2,4,404' && info.cannotKnow.cards === 3 && info.cannotKnow.notes === 1 && info.cannotKnow.note === (lang === 'de' ? 'PULSE berichtet die eigene Sicht, nicht die von Roblox.' : "PULSE reports its own view, not Roblox's.") && info.cannotKnow.imgs === 0 && info.cannotKnow.tables === 0 && info.cannotKnow.charts === 0 && !info.cannotKnow.emoji && info.cannotKnow.feedSentence && info.cannotKnow.seenSentence && info.cannotKnow.unknownSentence && info.cannotKnow.ownView && info.cannotKnow.afterFold && info.cannotKnow.beforeNext && info.cannotKnow.fits && info.cannotKnow.clipped === 0);
      const unknownOk = !isCharts || (!!info.unknownDay && info.unknownDay.rules === 2 && info.unknownDay.order === 'types,never' && info.unknownDay.nums === '' && info.unknownDay.dots === 4 && info.unknownDay.cards === 2 && info.unknownDay.notes === 1 && info.unknownDay.example === (lang === 'de' ? 'Beispiel: ● gespielt · ▒ unbekannt · ○ verpasst' : 'Example: ● played · ▒ unknown · ○ missed') && info.unknownDay.noblame === (lang === 'de' ? 'PULSE kann nicht sagen, ob das Spiel oder das Netz das Problem hatte.' : 'PULSE cannot tell whether the game or the network had the problem.') && info.unknownDay.imgs === 0 && info.unknownDay.tables === 0 && info.unknownDay.charts === 0 && !info.unknownDay.emoji && info.unknownDay.leadSentence && info.unknownDay.typesSentence && info.unknownDay.neverSentence && info.unknownDay.noblameSentence && info.unknownDay.afterCannot && info.unknownDay.beforeNext && info.unknownDay.fits && info.unknownDay.clipped === 0);
      const STRIP30 = '▒▒●○●○●○●○●○▒●○○●○○●○○●○○●○●○●';
      const dayStripOk = !isCharts || (!!info.dayStrip && info.dayStrip.rules === 4 && info.dayStrip.order === 'marks,never,zero,lines' && info.dayStrip.cards === 4 && info.dayStrip.notes === 1 && info.dayStrip.strip === STRIP30 && info.dayStrip.strip.length === 30 && info.dayStrip.legend === (lang === 'de' ? '● gespielt · ○ verpasst · ▒ unbekannt' : '● played · ○ missed · ▒ unknown') && info.dayStrip.windowLine === '30 days to 24 Dec' && info.dayStrip.coverage === (lang === 'de' ? 'Nur 27 von 30 Tagen gesehen' : 'Seen 27 of 30 days') && info.dayStrip.label === (lang === 'de' ? 'Beispieldaten' : 'Example data') && info.dayStrip.hasExampleLabel && info.dayStrip.title.includes(lang === 'de' ? 'Ein Monat auf einen Blick' : 'A month at a glance') && info.dayStrip.imgs === 0 && info.dayStrip.tables === 0 && info.dayStrip.charts === 0 && !info.dayStrip.emoji && info.dayStrip.afterUnknown && info.dayStrip.beforeNext && info.dayStrip.clipped === 0);
      const clippedOk = info.clippedCount === 0 && info.blockClipped.length === 0;
      const ok = info.vw === 390 && info.sw <= info.vw + 1 && info.footerCount === 1 && info.footerHref === expectedHref && info.footerText === 'Charts' && info.footerH > 0 && info.footerH < 40 && clippedOk && !/2\.39\.0|e5b38cb|\b894\b|95 test files|95 Testdateien|2\.41\.0|d7476d6|\b920\b|99 test files|99 Testdateien|839b7fb/.test(info.bodyText) && tokens.every((t) => info.bodyText.includes(t)) && (!isCharts || (info.mainNoExample && info.plainRules === 5 && info.plainCases === 2 && !!info.plainTag && info.plainTag.text === '[UPDATE]' && info.plainTag.display === 'block' && info.plainTag.below && info.plainTag.smaller && (lang === 'de' ? info.plainTag.label.includes('Beispieldaten') : info.plainTag.label.includes('Example data')) && chartOk && limitsOk && boardOk && waitOk && foldOk && cannotOk && unknownOk && dayStripOk));
      const file = `${OUT495}/${slug === 'charts' ? 'v495-charts-390.png' : slug === 'de-charts' ? 'v495-de-charts-390.png' : `v495-${slug}-390.png`}`;
      await pg.screenshot({ path: file });
      results.screenshots.push(file);
      if (isCharts) {
        const full = `${OUT495}/${slug === 'charts' ? 'v495-charts-full-390.png' : 'v495-de-charts-full-390.png'}`;
        await pg.screenshot({ path: full, fullPage: true });
        results.screenshots.push(full);
        await pg.locator('[data-card-limits]').scrollIntoViewIfNeeded();
        await pg.waitForTimeout(80);
        const limitsFile = `${OUT495}/${slug === 'charts' ? 'v495-card-limits-390.png' : 'v495-de-card-limits-390.png'}`;
        await pg.locator('[data-card-limits]').screenshot({ path: limitsFile });
        results.screenshots.push(limitsFile);
        await pg.locator('[data-board-life]').scrollIntoViewIfNeeded();
        await pg.waitForTimeout(80);
        const boardFile = `${OUT495}/${slug === 'charts' ? 'v495-board-life-390.png' : 'v495-de-board-life-390.png'}`;
        await pg.locator('[data-board-life]').screenshot({ path: boardFile });
        results.screenshots.push(boardFile);
        await pg.locator('[data-board-wait]').scrollIntoViewIfNeeded();
        await pg.waitForTimeout(80);
        const waitFile = `${OUT495}/${slug === 'charts' ? 'v495-board-wait-390.png' : 'v495-de-board-wait-390.png'}`;
        await pg.locator('[data-board-wait]').screenshot({ path: waitFile });
        results.screenshots.push(waitFile);
        await pg.locator('[data-card-fold]').scrollIntoViewIfNeeded();
        await pg.waitForTimeout(80);
        const foldFile = `${OUT495}/${slug === 'charts' ? 'v495-card-fold-390.png' : 'v495-de-card-fold-390.png'}`;
        await pg.locator('[data-card-fold]').screenshot({ path: foldFile });
        results.screenshots.push(foldFile);
        await pg.locator('[data-cannot-know]').scrollIntoViewIfNeeded();
        await pg.waitForTimeout(80);
        const cannotFile = `${OUT495}/${slug === 'charts' ? 'v495-cannot-know-390.png' : 'v495-de-cannot-know-390.png'}`;
        await pg.locator('[data-cannot-know]').screenshot({ path: cannotFile });
        results.screenshots.push(cannotFile);
        await pg.locator('[data-unknown-day]').scrollIntoViewIfNeeded();
        await pg.waitForTimeout(80);
        const unknownFile = `${OUT495}/${slug === 'charts' ? 'v495-unknown-day-390.png' : 'v495-de-unknown-day-390.png'}`;
        await pg.locator('[data-unknown-day]').screenshot({ path: unknownFile });
        results.screenshots.push(unknownFile);
        await pg.locator('[data-day-strip]').scrollIntoViewIfNeeded();
        await pg.waitForTimeout(80);
        const dayStripFile = `${OUT495}/${slug === 'charts' ? 'v495-day-strip-390.png' : 'v495-de-day-strip-390.png'}`;
        await pg.locator('[data-day-strip]').screenshot({ path: dayStripFile });
        results.screenshots.push(dayStripFile);
        await pg.locator('.charts-fresh-wrap').scrollIntoViewIfNeeded();
        await pg.waitForTimeout(80);
        const lineFile = `${OUT495}/${slug === 'charts' ? 'v495-charts-fresh-line-390.png' : 'v495-de-charts-fresh-line-390.png'}`;
        await pg.locator('.charts-fresh-wrap').screenshot({ path: lineFile });
        results.screenshots.push(lineFile);
      }
      if (route === '/') {
        await pg.locator('#what-changed').scrollIntoViewIfNeeded();
        await pg.waitForTimeout(80);
        const wfile = `${OUT495}/v495-home-what-changed-390.png`;
        await pg.screenshot({ path: wfile });
        results.screenshots.push(wfile);
      }
      results.v495.push({ route, slug, lang, ok, chartOk, limitsOk, boardOk, waitOk, foldOk, cannotOk, unknownOk, dayStripOk, clippedOk, footerHref: info.footerHref, footerH: info.footerH, mainNoExample: info.mainNoExample, fresh: info.fresh, cardLimits: info.cardLimits, boardLife: info.boardLife, boardWait: info.boardWait, cardFold: info.cardFold, cannotKnow: info.cannotKnow, unknownDay: info.unknownDay, dayStrip: info.dayStrip, clipped: info.clipped, blockClipped: info.blockClipped, missing: tokens.filter((t) => !info.bodyText.includes(t)) });
      if (!ok) { results.failures++; console.log('V495', route, JSON.stringify({ vw: info.vw, sw: info.sw, footerHref: info.footerHref, footerText: info.footerText, footerH: info.footerH, footerCount: info.footerCount, missing: tokens.filter((t) => !info.bodyText.includes(t)), clipped: info.clipped, blockClipped: info.blockClipped, mainNoExample: info.mainNoExample, fresh: info.fresh, docs: info.docs, cardLimits: info.cardLimits, boardLife: info.boardLife, boardWait: info.boardWait, cardFold: info.cardFold, cannotKnow: info.cannotKnow, unknownDay: info.unknownDay, dayStrip: info.dayStrip, chartOk, limitsOk, boardOk, waitOk, foldOk, cannotOk, unknownOk, dayStripOk, clippedOk })); }
    }
    const pageChecks4100 = [];
    for (const [route, slug, attr, expect] of [['/limits', 'limits', 'data-limits-page', ['data-limit="unknown-time"', 'data-limit="one-account"', 'data-limit="own-numbers"', 'data-waiting="roblox-sign-in"']], ['/de/limits', 'de-limits', 'data-limits-page', ['data-limit="unknown-time"', 'data-limit="one-account"', 'data-limit="own-numbers"', 'data-waiting="roblox-sign-in"']], ['/alerts', 'alerts', 'data-alerts-page', ['data-alert="digest"', 'data-alert="quiet-hours"', 'data-alert="no-everyone"', 'data-alert="recovery"', 'data-alerts-commands', 'data-alerts-example', 'data-recovery-line']], ['/de/alerts', 'de-alerts', 'data-alerts-page', ['data-alert="digest"', 'data-alert="quiet-hours"', 'data-alert="no-everyone"', 'data-alert="recovery"', 'data-alerts-commands', 'data-alerts-example', 'data-recovery-line']], ['/commands/demo', 'demo', 'data-demo-digest', ['data-demo-digest', 'data-demo-recovery']], ['/de/commands/demo', 'de-demo', 'data-demo-digest', ['data-demo-digest', 'data-demo-recovery']]]) {
      await p.goto(BASE + route, { waitUntil: 'load' });
      await p.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
      await p.addStyleTag({ content: shotCss495 });
      await p.waitForTimeout(100);
      const ck = await p.evaluate(({ attr, expect }) => {
        const html = document.documentElement.outerHTML;
        const main = document.querySelector('main');
        const clipped = main ? [...main.querySelectorAll('h1,h2,h3,h4,p,li,a,span,strong,em,b,small,button,summary,dt,dd,figcaption')].filter((el) => { const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || !(el.textContent || '').trim()) return false; if (el.closest('svg')) return false; const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return false; return r.left < -1 || r.right > innerWidth + 1; }).length : 0;
        return { sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth), vw: innerWidth, has: html.includes(attr), missing: expect.filter((t) => !html.includes(t)), clipped, imgs: main ? main.querySelectorAll('img').length : 0, emoji: /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(main ? main.textContent : '') };
      }, { attr, expect });
      const file = `${OUT495}/v495-${slug}-390.png`;
      await p.screenshot({ path: file });
      results.screenshots.push(file);
      const pOk = ck.vw === 390 && ck.sw <= ck.vw + 1 && ck.has && ck.missing.length === 0 && ck.clipped === 0 && ck.imgs === 0 && !ck.emoji;
      pageChecks4100.push({ route, ok: pOk, ...ck });
      if (!pOk) { results.failures++; console.log('V4100 PAGE', route, JSON.stringify(ck)); }
    }
    results.v4100Pages = pageChecks4100;
    console.log(`pages 4100: ${pageChecks4100.filter((x) => x.ok).length}/${pageChecks4100.length} new pages at 390 px, no sideways scroll, no clipped text, no images, no emoji`);
    await chartCtx495.close();
    await wctx495.close();
    console.log(`charts 495: ${results.v495.filter((x) => x.ok).length}/${results.v495.length} checks at 390 px, screenshots in ${OUT495}`);
    console.log(`clipped 495: ${results.v495.filter((x) => x.clippedOk).length}/${results.v495.length} routes with no clipped text at 390 px`);
    const headerPaths495 = ['/', '/status.json', '/assets/css/pulse.css?v=4.10.0', '/assets/fonts/anybody-variable-latin.woff2?v=4.10.0'];
    const headerReads495 = [];
    for (const hp of headerPaths495) {
      const r = await fetch(BASE + hp, { cache: 'no-store' });
      headerReads495.push({ path: hp, status: r.status, cacheControl: r.headers.get('cache-control') || '', etag: r.headers.get('etag') || '' });
      await r.arrayBuffer().catch(() => {});
    }
    const headerOk495 = headerReads495.length === 4 && headerReads495.every((r) => r.status === 200) && headerReads495[0].cacheControl === 'public, max-age=0, must-revalidate' && headerReads495[1].cacheControl === 'public, max-age=0, must-revalidate' && !!headerReads495[0].etag && !!headerReads495[1].etag && headerReads495[2].cacheControl === 'public, max-age=31536000' && headerReads495[3].cacheControl === 'public, max-age=31536000' && headerReads495.every((r) => !/immutable|s-maxage|stale-while-revalidate/.test(r.cacheControl));
    if (!headerOk495) { results.failures++; console.log('V495 HEADER', JSON.stringify(headerReads495)); }
    results.v495Headers = headerReads495;
    console.log(`header 495: ${headerReads495.map((x) => x.path + ' ' + x.cacheControl + (x.etag ? ' etag' : '')).join(' | ')}`);
  }


  // ---------- Site 4.3.1: phone readability, 390 px contrast audit on every heading, red label and secondary text ----------
  {
    console.log('CONTRAST 431 audit: 83 pages at 390 px, dark and light');
    const c = await runContrastAudit({ browser, base: BASE, outDir: OUT, shotPrefix: 'v431', log: (m) => console.log(m) });
    results.contrast431 = c;
    results.phone431 = c.phone431;
    for (const shot of c.phone431) results.screenshots.push(shot.file);
    if (!c.ok) {
      results.failures++;
      console.log('CONTRAST 431', JSON.stringify({ fails: c.fails.slice(0, 12), headingColorBad: c.headingColorBad.slice(0, 6), headingFxBad: c.headingFxBad.slice(0, 4), largeRedFills: c.largeRedFills.slice(0, 4), phone: c.phone431.filter((x) => !x.ok) }));
    } else {
      console.log(`CONTRAST 431 ok: ${c.headings} headings, ${c.redLabels} red labels, ${c.secondary} secondary runs; lowest ${c.lowest.ratio}:1 ${c.lowest.theme} ${c.lowest.route} ${c.lowest.sel} "${c.lowest.text.slice(0, 28)}" (${c.lowest.color} on ${c.lowest.bg}); ${c.phone431.length} dark/light phone screenshots, ${c.shots} viewport shots`);
    }
  }

  await browser.close();
} catch (err) {
  results.failures++;
  console.error('check-world error:', err && err.stack ? err.stack : err);
} finally {
  try { server.kill('SIGTERM'); } catch { /* noop */ }
}

writeFileSync(`${OUT}/audit.json`, JSON.stringify(results, null, 1));
const overflowBad = results.overflow.filter((r) => r.overflow).length;
const maxWords = results.firstScreen.reduce((a, r) => Math.max(a, r.heroWords), 0);
const liveRows = results.mobile.frames.map((f) => `${f.width}px ${f.mode} max ${f.maxFrame}ms avg ${f.avgFrame}ms`).join(', ');
const fontCls = results.mobile.fontSwap.map((f) => `${f.route} ${f.cls}`).join(', ');
const frameSummary = results.scrollPass.map((f) => `${f.route}@${f.width}: avg ${f.avg}ms p95 ${f.p95}ms max ${f.max}ms over25 ${f.over25}`).join('; ');
const gameSummary = results.game.map((g) => `${g.route}@${g.width}: icon ${g.icon ? g.icon.w + 'x' + g.icon.h + ' alt "' + g.icon.alt + '"' : 'missing'} votes ${g.votes ? 'ok' : 'fail'} pics ${g.pictures && g.pictures.present ? g.pictures.frames.length : 'fail'} servers ${g.servers && g.servers.present ? g.servers.rows.length : 'fail'} taps ${g.small.length ? 'fail' : 'ok'} overflow ${g.scrollWidth > g.vw + 1 ? 'fail' : 'ok'}`).join('; ');
const chartsSummary = results.charts.map((x) => `${x.route}@${x.width}: ${Object.entries(x.checks).filter(([, v]) => !v).map(([k]) => k).join(',') || 'ok'} rows ${x.shelves.map((s) => s.rows).join('/')}`).join('; ');
console.log(`check-world: ${results.routes} routes x ${WIDTHS.join('/')} px = ${results.overflow.length} overflow checks, ${overflowBad} overflow, ${results.textCut.length} text cut; ${results.worldRoutes} world routes first screen max ${maxWords} words; ${results.taps.length} small taps; ${results.screenshots.length} screenshots; game checks: ${gameSummary}; charts checks: ${chartsSummary}; phone mobile=${results.mobile.context ? results.mobile.context.maxTouch + ' touch / coarse ' + results.mobile.context.coarse : 'none'}, hero buttons ${results.mobile.heroButtons.map((b) => b.width + ':' + (b.hubTap && b.hubTap.ok ? 'tap ok' : 'tap fail') + ' ' + b.btns.map((x) => Math.round(x.w) + 'x' + Math.round(x.h)).join('/')).join(', ')}; bg ${liveRows}; font-delay CLS ${fontCls}; scroll frames (budget avg <=${SCROLL_BUDGET.avg}ms p95 <=${SCROLL_BUDGET.p95}ms): ${frameSummary}; contrast 4.3.1 ${results.contrast431 ? (results.contrast431.ok ? 'ok' : 'FAIL') + ' lowest ' + results.contrast431.lowest.ratio + ':1 ' + results.contrast431.lowest.theme + ' ' + results.contrast431.lowest.route + ' ' + results.contrast431.lowest.sel : 'missing'}; phone dark/light shots ${results.phone431.length}; text cards 390 ${results.textCards.filter((x) => x.ok).length}/${results.textCards.length}; weekly board ${results.weeklyBoard.filter((x) => x.ok).length}/${results.weeklyBoard.length}; dm read commands ${results.dm.filter((x) => x.ok).length}/${results.dm.length} COVER; waiting 480 ${results.v480.filter((x) => x.ok).length}/${results.v480.length}; charts 495 ${results.v495.filter((x) => x.ok).length}/${results.v495.length}; failures ${results.failures}`);
if (results.failures) process.exit(1);
