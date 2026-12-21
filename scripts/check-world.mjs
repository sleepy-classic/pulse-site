/* PULSE site 3.2.0 world QA: real browser checks on the seven new PULSE world pages (EN + DE)
   and the rest of the site at 390 px and 320 px wide.
   - no horizontal overflow (documentElement.scrollWidth <= innerWidth + 1)
   - first-screen word count on the 14 world routes (h1 + lead + tags + trust line) <= 55
   - 48 px minimum tap targets for the world controls (Jump in, dock, ghost buttons, search box, buttons)
   - example data label and trust line visible on the 14 world routes
   Saves screenshots and screenshots/v32/audit.json. Fails (exit 1) on any failed check. */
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

const results = { at: new Date().toISOString(), base: BASE, widths: WIDTHS, routes: ALL_ROUTES.length, worldRoutes: WORLD_ROUTES.length, overflow: [], firstScreen: [], taps: [], worldLabels: [], screenshots: [], failures: 0 };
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
        return { vw, scrollWidth: Math.max(de.scrollWidth, body.scrollWidth), bad };
      });
      const entry = { route, width, scrollWidth: m.scrollWidth, vw: m.vw, overflow: m.scrollWidth > m.vw + 1, bad: m.bad };
      results.overflow.push(entry);
      if (entry.overflow) { results.failures++; console.log('OVERFLOW', width, route, m.scrollWidth, '>', m.vw, JSON.stringify(m.bad)); }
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
console.log(`check-world: ${results.routes} routes x ${WIDTHS.join('/')} px = ${results.overflow.length} overflow checks, ${overflowBad} overflow; ${results.worldRoutes} world pages first screen max ${maxWords} words; ${results.taps.length} small taps; ${results.screenshots.length} screenshots; failures ${results.failures}`);
if (results.failures) process.exit(1);
