/* PULSE site 3.2.1 world + phone QA: real browser checks on the seven PULSE world pages (EN + DE)
   and the rest of the site at 390 px and 320 px wide in mobile touch emulation.
   - no horizontal overflow (documentElement.scrollWidth <= innerWidth + 1)
   - first-screen word count on the 14 world routes (h1 + lead + tags + trust line) <= 55
   - 48 px minimum tap targets for the world controls (Jump in, dock, ghost buttons, search box, buttons)
   - example data label and trust line visible on the 14 world routes
   - no clipped text on any route at 390 or 320 px
   - phone reality: real touch context, home hero HUB and Discord buttons easy to hit, HUB tap works,
     live background or its still fallback is smooth, and delayed fonts do not move text (CLS)
   Saves 34 screenshots and screenshots/v32/audit.json. Fails (exit 1) on any failed check. */
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { PAGES, DE_PAGES } from './data.mjs';

const PORT = Number(process.env.WORLD_PORT || 4181);
const BASE = `http://127.0.0.1:${PORT}`;
const WORLD = ['hub', 'portal', 'friends', 'quests', 'passport', 'search', 'creator'];
const WORLD_ROUTES = WORLD.flatMap((k) => ['/' + k, '/de/' + k]);
const ALL_ROUTES = [...PAGES.filter((p) => !p.noindex).map((p) => p.path), ...DE_PAGES.map((p) => p.path)];
const WIDTHS = [390, 320];
const OUT = 'screenshots/v32';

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

const results = { at: new Date().toISOString(), base: BASE, widths: WIDTHS, routes: ALL_ROUTES.length, worldRoutes: WORLD_ROUTES.length, overflow: [], textCut: [], firstScreen: [], taps: [], worldLabels: [], mobile: { context: null, heroButtons: [], frames: [], fontSwap: [] }, screenshots: [], failures: 0 };
let browser;
try {
  await waitForServer();
  mkdirSync(OUT, { recursive: true });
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
    await page.setViewportSize({ width, height: width === 390 ? 844 : 720 });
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
    if (frames.heroWords !== 8 || !/heroWord/.test(frames.heroAnim || '')) { results.failures++; console.log('HERO MOTION', width, JSON.stringify({ words: frames.heroWords, anim: frames.heroAnim })); }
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

  // Delayed font guard: hold both WOFF2 files for 900 ms on the five routes that shifted before.
  const fontPage = await context.newPage();
  try {
    await fontPage.route('**/assets/fonts/*.woff2', async (route) => { await new Promise((r) => setTimeout(r, 900)); await route.continue(); });
    await fontPage.addInitScript(() => {
      window.__pulseCls = 0;
      try { new PerformanceObserver((list) => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.__pulseCls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch { /* noop */ }
    });
    await fontPage.setViewportSize({ width: 390, height: 844 });
    for (const route of ['/my-data', '/quests', '/profile', '/de/commands', '/passport']) {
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
console.log(`check-world: ${results.routes} routes x ${WIDTHS.join('/')} px = ${results.overflow.length} overflow checks, ${overflowBad} overflow, ${results.textCut.length} text cut; ${results.worldRoutes} world pages first screen max ${maxWords} words; ${results.taps.length} small taps; ${results.screenshots.length} screenshots; phone mobile=${results.mobile.context ? results.mobile.context.maxTouch + ' touch / coarse ' + results.mobile.context.coarse : 'none'}, hero buttons ${results.mobile.heroButtons.map((b) => b.width + ':' + (b.hubTap && b.hubTap.ok ? 'tap ok' : 'tap fail') + ' ' + b.btns.map((x) => Math.round(x.w) + 'x' + Math.round(x.h)).join('/')).join(', ')}; bg ${liveRows}; font-delay CLS ${fontCls}; failures ${results.failures}`);
if (results.failures) process.exit(1);
