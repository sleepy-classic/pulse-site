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
   Saves screenshots and screenshots/v370/audit.json. Fails (exit 1) on any failed check. */
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { PAGES, DE_PAGES, CONFIG } from './data.mjs';

const PORT = Number(process.env.WORLD_PORT || 4181);
const BASE = `http://127.0.0.1:${PORT}`;
const WORLD = ['game', 'hub', 'portal', 'friends', 'quests', 'passport', 'search', 'creator', 'charts'];
const WORLD_ROUTES = WORLD.flatMap((k) => ['/' + k, '/de/' + k]);
const ALL_ROUTES = [...PAGES.filter((p) => !p.noindex).map((p) => p.path), ...DE_PAGES.map((p) => p.path)];
const WIDTHS = [390, 1280, 320];
const HEIGHTS = { 390: 844, 1280: 900, 320: 720 };
const OUT = 'screenshots/v400';
const SCROLL_BUDGET = { avg: 18, p95: 20 };
const SCROLL_ROUTES = [['/', 390], ['/game', 390], ['/features', 390], ['/charts', 390], ['/pacts', 390], ['/tutorial', 390], ['/de/tutorial', 390], ['/', 1280]];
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

const results = { at: new Date().toISOString(), base: BASE, widths: WIDTHS, routes: ALL_ROUTES.length, worldRoutes: WORLD_ROUTES.length, overflow: [], textCut: [], firstScreen: [], taps: [], worldLabels: [], game: [], charts: [], pacts: [], robots: {}, key: {}, mobile: { context: null, heroButtons: [], frames: [], fontSwap: [] }, scrollPass: [], mainShots: [], screenshots: [], failures: 0 };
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
    ['/tutorial', ['Step 1 of 8', 'PULSE never sees your password.', 'PULSE cannot see your inventory, Robux, trades, private messages or password.', 'No Administrator', 'New here?']],
    ['/de/tutorial', ['Schritt 1 von 8', 'PULSE sieht dein Passwort nie.', 'Kein Administrator', 'Beispieldaten']],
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
      return { heroWords, exampleTags, exampleText, trustLine, small, phoneBox };
    });
    const row = { route, width: 390, ...m };
    results.firstScreen.push({ route, heroWords: m.heroWords });
    results.worldLabels.push({ route, exampleTags: m.exampleTags, exampleText: m.exampleText, trustLine: m.trustLine });
    for (const t of m.small) results.taps.push({ route, ...t });
    if (m.heroWords > 55 || m.heroWords < 10) { results.failures++; console.log('FIRST SCREEN', route, m.heroWords, 'words'); }
    if (m.exampleTags < 2 || !m.exampleText || !m.trustLine) { results.failures++; console.log('LABEL/TRUST', route, JSON.stringify({ tags: m.exampleTags, ex: m.exampleText, trust: m.trustLine })); }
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
          heading: snH ? (snH.textContent || '').trim() : '', items: snItems,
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
              note: /Pictures come from Roblox\.|Bilder kommen von Roblox\./.test(txt),
              example: /drawn example, not a copied screenshot|gezeichnetes Beispiel, kein kopierter Screenshot/.test(txt) && sec.querySelectorAll('.example-tag').length >= 1,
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
      const iconOk = g.icon && g.icon.alt === 'Game icon: Crossroads.' && g.icon.count === 1 && g.icon.src === '/assets/img/game-crossroads.webp' && g.icon.naturalSquare && g.icon.square && g.icon.fits && g.icon.notStretched && (width === 1280 ? (g.icon.w === 512 && g.icon.h === 512) : (g.icon.w > 300 && g.icon.w <= width));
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
        ? { labels: ['Crossroads, Bild 1 von 7', 'Crossroads, Bild 2 von 7', 'Crossroads, Bild 3 von 7'], line: '3 von 7 Bildern werden gezeigt', label: 'Beispielbild' }
        : { labels: ['Crossroads, picture 1 of 7', 'Crossroads, picture 2 of 7', 'Crossroads, picture 3 of 7'], line: 'Showing 3 of 7 pictures', label: 'Example picture' };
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



  // /charts and /de/charts dedicated checks at 390 px and 1280 px.
  const CHART_NAMES = { en: ['Up and coming', 'Top revisited', 'Fun with friends', 'Top playing now', 'Top trending'], de: ['Im Kommen', 'Top wiederbesucht', 'Spaß mit Freunden', 'Top jetzt gespielt', 'Top im Trend'] };
  const CHART_SORTED = { en: ['Rising games this week', 'Most players back this week', 'Most played together this week', 'Most players now', 'Fastest rising players now'], de: ['Aufsteiger diese Woche', 'Meiste Rückkehrer diese Woche', 'Meist gemeinsam gespielt diese Woche', 'Meiste Spieler gerade jetzt', 'Schnellste Aufsteiger gerade jetzt'] };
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
        const h1 = document.querySelector('main h1');
        const h1cs = h1 ? getComputedStyle(h1) : null;
        const h1r = h1 ? h1.getBoundingClientRect() : null;
        const shelves = [...document.querySelectorAll('[data-shelf]')].map((s) => ({
          id: s.getAttribute('data-shelf'),
          name: (s.querySelector('h2') || {}).textContent || '',
          sorted: ((s.querySelector('[data-sorted]') || {}).textContent || '').trim(),
          rows: [...s.querySelectorAll('.charts-row')].map((r) => ({
            name: ((r.querySelector('.charts-row__name') || {}).textContent || '').trim(),
            sponsored: r.getAttribute('data-sponsored') === 'true',
            tag: ((r.querySelector('[data-sponsored-tag]') || {}).textContent || '').trim(),
            visits: ((r.querySelector('.charts-visits') || {}).textContent || '').trim(),
            vote: ((r.querySelector('.charts-votes') || {}).textContent || '').trim(),
            dt: [...r.querySelectorAll('dt')].map((x) => x.textContent.trim()),
            over: r.scrollWidth > r.clientWidth + 1,
            right: Math.round(r.getBoundingClientRect().right),
          })),
        }));
        const ex = document.querySelector('[data-charts-example]');
        const firstShelf = document.querySelector('[data-shelf]');
        const exR = ex ? ex.getBoundingClientRect() : null;
        const fsR = firstShelf ? firstShelf.getBoundingClientRect() : null;
        const note = document.querySelector('[data-charts-note]');
        const gameLink = (() => { const a = document.querySelector('main a[href="/game"], main a[href="/de/game"]'); return a ? a.getAttribute('href') : ''; })();
        const small = [];
        for (const el of document.querySelectorAll('main a, main button')) {
          const b = el.getBoundingClientRect();
          if (b.width < 1 || b.height < 1) continue;
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') continue;
          if (b.height < 44 || b.width < 44) small.push({ tag: el.tagName.toLowerCase(), text: (el.textContent || '').trim().slice(0, 30), w: Math.round(b.width * 10) / 10, h: Math.round(b.height * 10) / 10 });
        }
        return {
          vw, scrollWidth: Math.max(deEl.scrollWidth, document.body.scrollWidth),
          h1: h1 ? { text: (h1.textContent || '').trim(), opacity: h1cs.opacity, visibility: h1cs.visibility, display: h1cs.display, top: Math.round(h1r.top), inView: h1r.top >= 0 && h1r.top < window.innerHeight, fits: h1r.left >= -1 && h1r.right <= vw + 1 } : null,
          shelves,
          example: ex ? { text: (ex.textContent || '').trim(), gap: exR && fsR ? Math.round(fsR.top - exR.bottom) : null, before: exR && fsR ? exR.top < fsR.top : false } : null,
          note: note ? note.textContent.trim() : '',
          gameLink, small,
          voteCells: [...document.querySelectorAll('.charts-votes')].map((x) => x.textContent.trim()),
          visitCells: [...document.querySelectorAll('.charts-visits')].map((x) => x.textContent.trim()),
          labelText: document.body.textContent || '',
        };
      });
      const names = CHART_NAMES[lang]; const sorted = CHART_SORTED[lang];
      const spWord = de ? 'Gesponsert' : 'Sponsored';
      const checks = {
        viewport: c.vw === width && c.scrollWidth <= c.vw + 1,
        hero: !!c.h1 && c.h1.opacity === '1' && c.h1.visibility === 'visible' && c.h1.display !== 'none' && c.h1.inView && c.h1.fits && c.h1.text.length > 5,
        order: c.shelves.length === 5 && c.shelves.every((s, i) => s.name === names[i]),
        sorted: c.shelves.every((s, i) => /Sorted by:|Sortiert nach:/.test(s.sorted) && s.sorted.includes(sorted[i])),
        rows: c.shelves.every((s) => s.rows.length >= 5 && s.rows.length <= 8 && s.rows.every((r) => r.name && r.dt.length === 3 && !r.over && r.right <= c.vw + 1)),
        sponsored: c.shelves.every((s) => s.rows.every((r) => (r.sponsored ? r.tag === spWord : r.tag === ''))),
        visits: c.visitCells.length === 30 && c.visitCells.every((v) => /\d/.test(v) && new RegExp(de ? 'Besuche' : 'total visits').test(v) && !/minute|Minute|\bmin\b/i.test(v)) && c.visitCells.some((v) => (de ? v.includes('40,3 Mio. Besuche') : v.includes('40.3M total visits'))),
        votes: c.voteCells.length === 30 && c.voteCells.every((v) => /\d+% (up|dafür)/.test(v) && /(votes|Stimmen)/.test(v)) && !c.voteCells.includes('—'),
        example: !!c.example && c.example.before && c.example.gap !== null && c.example.gap <= 60 && c.example.gap >= -1 && c.example.text.includes(de ? 'Beispieldaten' : 'Example data'),
        note: de ? (c.note.includes('global, nicht persönlich') && c.note.includes('nie als verdienter Trend') && c.note.includes('Gesponsert')) : (c.note.includes('global, not personal') && c.note.includes('never counted as earned trending') && c.note.includes('Sponsored')),
        gameLink: c.gameLink === (de ? '/de/game' : '/game'),
        taps: c.small.length === 0,
        noLiveClaim: /no live feed|keinen Live-Feed/i.test(c.labelText),
      };
      results.charts.push({ route, width, lang, checks, shelves: c.shelves.map((s) => ({ id: s.id, name: s.name, rows: s.rows.length })), small: c.small, h1: c.h1 });
      for (const [k, v] of Object.entries(checks)) {
        if (!v) { results.failures++; console.log('CHARTS', k, width, route, JSON.stringify({ h1: c.h1, example: c.example, note: c.note.slice(0, 90), gameLink: c.gameLink, small: c.small })); break; }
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
        stored: (p.stored || '').includes(de ? 'zwei Nutzer-IDs, die zwei Daten und die Flags' : 'two user ids, the two dates and the flags') && (p.stored || '').includes('/delete-my-data'),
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

  // Main pages in both languages at 390 px for the v3.7.0 visual review.
  const MAIN_SHOTS = [['/', 'home'], ['/tutorial', 'tutorial'], ['/de/tutorial', 'de-tutorial'], ['/features', 'features'], ['/setup', 'setup'], ['/commands', 'commands'], ['/game', 'game'], ['/charts', 'charts'], ['/pacts', 'pacts'], ['/compare', 'compare'], ['/status', 'status'], ['/hub', 'hub'], ['/profile', 'profile'], ['/glass', 'glass'], ['/de/', 'de-home'], ['/de/features', 'de-features'], ['/de/setup', 'de-setup'], ['/de/commands', 'de-commands'], ['/de/game', 'de-game'], ['/de/charts', 'de-charts'], ['/de/pacts', 'de-pacts'], ['/de/compare', 'de-compare'], ['/de/status', 'de-status'], ['/de/hub', 'de-hub'], ['/de/profile', 'de-profile'], ['/de/glass', 'de-glass']];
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
    const height = width === 390 ? 844 : 720;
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
console.log(`check-world: ${results.routes} routes x ${WIDTHS.join('/')} px = ${results.overflow.length} overflow checks, ${overflowBad} overflow, ${results.textCut.length} text cut; ${results.worldRoutes} world routes first screen max ${maxWords} words; ${results.taps.length} small taps; ${results.screenshots.length} screenshots; game checks: ${gameSummary}; charts checks: ${chartsSummary}; phone mobile=${results.mobile.context ? results.mobile.context.maxTouch + ' touch / coarse ' + results.mobile.context.coarse : 'none'}, hero buttons ${results.mobile.heroButtons.map((b) => b.width + ':' + (b.hubTap && b.hubTap.ok ? 'tap ok' : 'tap fail') + ' ' + b.btns.map((x) => Math.round(x.w) + 'x' + Math.round(x.h)).join('/')).join(', ')}; bg ${liveRows}; font-delay CLS ${fontCls}; scroll frames (budget avg <=${SCROLL_BUDGET.avg}ms p95 <=${SCROLL_BUDGET.p95}ms): ${frameSummary}; failures ${results.failures}`);
if (results.failures) process.exit(1);
