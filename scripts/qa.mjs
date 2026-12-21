import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { PAGES, DE_PAGES } from './data.mjs';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:3000';
const SHOTS = process.env.SHOTS_DIR || 'shots';
mkdirSync(SHOTS, { recursive: true });
const browser = await chromium.launch({ args: ['--no-sandbox'] });

async function settle(page) {
  await page.evaluate(async () => { try { await document.fonts.ready; } catch {} });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 650) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(70);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(140);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(450);
}

async function measure(page) {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    const doc = document.documentElement;
    const desc = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : '');
    const offenders = [];
    for (const el of document.querySelectorAll('body *')) {
      if (el.closest('[aria-hidden="true"], .hero-atmos, .dots-edge, svg, .device-orbit, .skip-link, .mobile-nav, script, style, dialog')) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.right > vw + 1 || r.left < -1) {
        let clipped = false, p = el.parentElement;
        while (p && p !== document.body) {
          const pcs = getComputedStyle(p);
          if (/(hidden|clip|auto|scroll)/.test(pcs.overflowX) && p.getBoundingClientRect().right <= vw + 1) { clipped = true; break; }
          p = p.parentElement;
        }
        if (!clipped) offenders.push({ el: desc(el), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width) });
      }
    }
    const seen = new Set();
    const unique = offenders.filter((o) => { const k = o.el + o.left + o.right; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 12);
    const wraps = [];
    for (const el of document.querySelectorAll('.btn, .tab, .copy-btn, .filter-chip, .link-arrow')) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0) continue;
      const lh = parseFloat(cs.lineHeight) || 20;
      const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
      if (r.height > lh * 1.9 + pad + 14 || el.scrollWidth > el.clientWidth + 1) wraps.push({ el: desc(el), text: (el.textContent || '').trim().slice(0, 38), h: Math.round(r.height), sw: el.scrollWidth, cw: el.clientWidth });
    }
    const brokenImgs = [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));
    const meta = {
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content || '',
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
      ogImage: document.querySelector('meta[property="og:image"]')?.content || '',
      twitter: document.querySelector('meta[name="twitter:card"]')?.content || '',
      h1: document.querySelectorAll('h1').length,
      lang: document.documentElement.lang,
      robots: document.querySelector('meta[name="robots"]')?.content || '',
      imgs: document.images.length,
      links: document.querySelectorAll('a[href]').length,
      buttons: document.querySelectorAll('button').length,
      height: doc.scrollHeight,
      scrollW: doc.scrollWidth, innerW: vw,
      offenders: unique,
      wraps: wraps.slice(0, 8),
      brokenImgs,
    };
    return meta;
  });
}

async function run(pageDef, width, { shot = false } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 1, isMobile: width < 700, hasTouch: width < 700 });
  const page = await context.newPage();
  const errors = [], failed = [], external = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 220)); });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + String(e).slice(0, 220)));
  page.on('requestfailed', (r) => failed.push(r.url().replace(BASE, '') + ' :: ' + (r.failure()?.errorText || '')));
  page.on('request', (r) => { const u = r.url(); if (!u.startsWith(BASE) && !u.startsWith('data:') && !u.startsWith('blob:')) external.push(u); });
  const url = BASE + (pageDef.slug === '404' ? '/this-page-does-not-exist' : (pageDef.path === '/' ? '/' : pageDef.path));
  let status = 0;
  try {
    const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 25000 });
    status = resp ? resp.status() : 0;
    await settle(page);
    const m = await measure(page);
    if (shot) await page.screenshot({ path: `${SHOTS}/${width}-${pageDef.slug}.png`, fullPage: true, animations: 'disabled' });
    await context.close();
    return { slug: pageDef.slug, width, status, errors, failed, external, ...m };
  } catch (e) {
    await context.close();
    return { slug: pageDef.slug, width, status, error: String(e).slice(0, 300), errors, failed, external };
  }
}

const all = [];
for (const p of [...PAGES, ...DE_PAGES]) {
  const r = await run(p, 390, { shot: true });
  all.push(r);
  console.log(`390 ${p.slug.padEnd(11)} status=${r.status} overflow=${r.offenders ? r.offenders.length : '?'} wraps=${r.wraps ? r.wraps.length : '?'} imgs=${r.brokenImgs ? r.brokenImgs.length : '?'} err=${r.errors.length}`);
}
writeFileSync(`${SHOTS}/qa-390.json`, JSON.stringify(all, null, 1));

const wide = ['index', 'features', 'commands', 'score', 'playground', 'discover', 'compare', 'privacy', 'setup', 'changelog', 'faq', 'status', 'roadmap', 'de-index', 'de-features', 'de-commands', 'de-score', 'de-privacy', 'de-setup', 'de-faq'];
for (const width of [320, 1280]) {
  const rows = [];
  for (const slug of wide) {
    const p = PAGES.find((x) => x.slug === slug);
    const r = await run(p, width, { shot: false });
    rows.push(r);
    console.log(`${width} ${slug.padEnd(11)} status=${r.status} overflow=${r.offenders ? r.offenders.length : '?'} wraps=${r.wraps ? r.wraps.length : '?'} err=${r.errors.length}`);
  }
  writeFileSync(`${SHOTS}/qa-${width}.json`, JSON.stringify(rows, null, 1));
}
await browser.close();

console.log('\n=== DETAILS 390 ===');
for (const r of all) {
  const issues = [];
  if (r.offenders?.length) issues.push('OVERFLOW ' + JSON.stringify(r.offenders));
  if (r.wraps?.length) issues.push('WRAPS ' + JSON.stringify(r.wraps));
  if (r.brokenImgs?.length) issues.push('BROKEN ' + JSON.stringify(r.brokenImgs));
  if (r.errors?.length) issues.push('JS ' + JSON.stringify(r.errors));
  if (r.failed?.length) issues.push('FAILED ' + JSON.stringify(r.failed));
  if (r.external?.length) issues.push('EXT ' + JSON.stringify(r.external));
  if (r.metaIssues) issues.push(JSON.stringify(r.metaIssues));
  if (r.slug === '404' && r.status !== 404) issues.push('404 STATUS WAS ' + r.status);
  if (r.status !== 200 && r.slug !== '404') issues.push('STATUS ' + r.status);
  if (r.h1 !== 1) issues.push('H1 COUNT ' + r.h1);
  if (!r.desc || r.desc.length < 40) issues.push('DESC ' + r.desc);
  if (!r.canonical || !r.ogImage || r.twitter !== 'summary_large_image') issues.push('META missing');
  if (r.ogImage && !r.ogImage.includes('/assets/og/')) issues.push('OG ' + r.ogImage);
  if (issues.length) console.log(`- ${r.slug}: ${issues.join(' | ')}`);
}
console.log('Done.');
