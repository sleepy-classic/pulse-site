/* PULSE site 4.3.1 contrast audit at 390 px, dark and light.
   Measures every heading, every red label and all secondary text against the pixels behind
   the letters on viewport screenshots of every built page (77 pages incl. 404, both themes).
   Text is hidden with transition/animation disabled first, fixed/sticky overlays are hidden,
   and each line uses the median background along the line so antialiased letter pixels do not
   skew the result. Fails when a heading is not the theme text colour or under 4.5:1, when a
   heading has a text shadow / filter / text clip, when red text or secondary text is under
   4.5:1, or when a large saturated red fill sits behind text. */
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { PAGES, DE_PAGES } from './data.mjs';

const parseRgb = (c) => { const m = String(c || '').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/); return m ? { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] } : null; };
const lum = (c) => { const [r, g, b] = [c.r, c.g, c.b].map((v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const median = (arr) => { const s = arr.slice().sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };

export const CONTRAST_ROUTES = [...PAGES.filter((p) => !p.noindex).map((p) => p.path), ...DE_PAGES.map((p) => p.path), '/404.html'];
export const PHONE_SHOTS = [['/', 'home'], ['/hub', 'hub'], ['/commands', 'commands'], ['/tutorial', 'tutorial']];
export const PHONE_WIDTHS = [390, 320];

export async function runContrastAudit({ browser, base, outDir, shotPrefix = 'v431', log = () => {}, routes = CONTRAST_ROUTES, themes = ['dark', 'light'] }) {
  const summary = {
    at: new Date().toISOString(), width: 390, height: 844, routes: routes.length, themes,
    pagesChecked: 0, headings: 0, redLabels: 0, secondary: 0, shots: 0,
    headingColorBad: [], headingFxBad: [], largeRedFills: [], fails: [], lowest: null,
    minHead: null, minRed: null, minSec: null, phone431: [], ok: false,
  };
  const all = [];
  const t0 = Date.now();
  for (const theme of summary.themes) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    await ctx.addInitScript((th) => {
      try { if (th === 'light') localStorage.setItem('pulse-theme', 'light'); else localStorage.removeItem('pulse-theme'); } catch { /* noop */ }
      // Resting glass look for the audit: ignore the transient 160 ms scroll-time solid fallback class.
      const origAdd = DOMTokenList.prototype.add;
      DOMTokenList.prototype.add = function (...a) { if (this === document.documentElement.classList) a = a.filter((x) => x !== 'is-scrolling'); return origAdd.apply(this, a); };
    }, theme);
    const p = await ctx.newPage();
    let ri = 0;
    for (const route of routes) {
      ri++;
      await p.goto(base + route, { waitUntil: 'load' });
      await p.evaluate(async () => {
        for (const img of document.images) img.loading = 'eager';
        await Promise.all([...document.images].map((img) => img.complete ? Promise.resolve() : new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); })));
        await Promise.all([...document.images].map((img) => img.decode ? img.decode().catch(() => {}) : Promise.resolve()));
        try { await document.fonts.ready; } catch { /* noop */ }
      });
      await p.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}html{scroll-behavior:auto!important}.reveal,.reveal-group,.kinetic-scroll,.bars7,.tl-chart,.world-poll,.pc-bars,.g-progress,.weight-track,[data-reveal],h1,h2,h3,h4,h5,h6{transform:none!important;opacity:1!important}' });
      await p.waitForTimeout(30);
      const data = await p.evaluate(() => {
        const out = { theme: document.documentElement.getAttribute('data-theme') || '', bodyBg: getComputedStyle(document.body).backgroundColor, targets: [], fxBad: [], largeRed: [], pageH: document.documentElement.scrollHeight };
        const parse = (c) => { const m = String(c).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/); return m ? { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] } : null; };
        const isRed = (c) => c && c.a > 0.5 && c.r > 80 && c.r > c.g * 1.45 && c.r > c.b * 1.25;
        const isSec = (c) => c && ((c.r === 240 && c.g === 168 && c.b === 174) || (c.r === 90 && c.g === 90 && c.b === 96));
        const vis = (e) => { if (!e) return false; if (e.closest('.sr-only,[hidden],script,style,noscript,template,.skip-link')) return false; const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) < 0.05) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
        if (window.scrollY) window.scrollTo({ top: 0, behavior: 'instant' });
        const parents = new Map();
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const t = walker.currentNode; const txt = (t.textContent || '').replace(/\s+/g, ' ').trim(); if (!txt) continue;
          const e = t.parentElement; if (!e || e.closest('script,style,noscript,template,svg,.site-header,.back-top,[data-back-top],.read-progress,[data-read-progress],.tut-top,.skip-link')) continue;
          if (!vis(e)) continue;
          const cs = getComputedStyle(e); const col = parse(cs.color); if (!col || col.a < 0.05) continue;
          const glyWord = e.closest('.pglyph__word');
          const head = e.closest('h1,h2,h3,h4,h5,h6,[role="heading"]');
          let kind = null;
          if (glyWord) kind = 'sec';
          else if (head) kind = 'head';
          else if (isRed(col)) kind = 'red';
          else if (isSec(col)) kind = 'sec';
          if (!kind) continue;
          const rg = document.createRange(); rg.selectNodeContents(t);
          const rects = [...rg.getClientRects()].filter((r) => r.width > 1 && r.height > 1).map((r) => ({ x: Math.round((r.left + scrollX) * 10) / 10, y: Math.round((r.top + scrollY) * 10) / 10, w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 }));
          if (!rects.length) continue;
          // Skip text clipped away by a collapsed accordion, closed drawer or zero-height clip ancestor.
          let clipped = false;
          for (let a = e.parentElement; a && a !== document.documentElement; a = a.parentElement) {
            const as = getComputedStyle(a);
            if (as.contentVisibility === 'hidden' || as.display === 'none' || as.visibility === 'hidden' || parseFloat(as.opacity) < 0.05) { clipped = true; break; }
            if (/(hidden|clip|auto|scroll)/.test(as.overflowX + as.overflowY)) {
              const ar = a.getBoundingClientRect();
              if (ar.width < 2 || ar.height < 2 || !rects.some((r) => r.x + r.w > ar.left + 1 && r.x < ar.right - 1 && r.y + r.h > ar.top + 1 && r.y < ar.bottom - 1)) { clipped = true; break; }
            }
          }
          if (clipped) continue;
          const cls = e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + '.' + String(e.className || '').split(/\s+/).filter(Boolean).slice(0, 3).join('.');
          if (kind === 'head') {
            const hs = getComputedStyle(head);
            const pbf = getComputedStyle(head, '::before'), paf = getComputedStyle(head, '::after');
            if ((hs.textShadow && hs.textShadow !== 'none') || (hs.filter && hs.filter !== 'none') || hs.webkitBackgroundClip === 'text' || hs.backgroundClip === 'text' || hs.webkitTextFillColor !== hs.color || (pbf.textShadow && pbf.textShadow !== 'none') || (paf.textShadow && paf.textShadow !== 'none') || (pbf.filter && pbf.filter !== 'none') || (paf.filter && paf.filter !== 'none')) {
              out.fxBad.push({ sel: cls, shadow: hs.textShadow, filter: hs.filter, clip: hs.webkitBackgroundClip || hs.backgroundClip, fill: hs.webkitTextFillColor, color: hs.color, beforeShadow: pbf.textShadow, afterShadow: paf.textShadow, beforeFilter: pbf.filter, afterFilter: paf.filter });
            }
          }
          out.targets.push({ kind, sel: cls, text: txt.slice(0, 64), color: cs.color, rects });
          const prev = parents.get(e);
          if (prev) { if (!prev.head && kind === 'head') prev.head = head; prev.kinds.add(kind); }
          else parents.set(e, { head, kinds: new Set([kind]) });
        }
        // Large saturated red fills behind text (sections / panels), not small buttons or glyphs.
        for (const el of document.body.querySelectorAll('*')) {
          if (el.closest('.pglyph,script,style,noscript,template,.sr-only,.btn,button,[role="button"]')) continue;
          if (!vis(el)) continue;
          const r = el.getBoundingClientRect();
          const area = r.width * r.height;
          if (area < 20000) continue;
          const s = getComputedStyle(el);
          const bg = parse(s.backgroundColor);
          const redBg = bg && bg.a > 0.5 && bg.r > 100 && bg.r > bg.g * 1.35 && bg.r > bg.b * 1.2;
          const redGrad = /gradient/.test(s.backgroundImage) && /rgb\((?:255,\s*(?:45|107),\s*(?:63|94))|rgb\((?:142,\s*15,\s*28)\)/.test(s.backgroundImage);
          if (!(redBg || redGrad)) continue;
          const txt = (el.textContent || '').trim();
          if (txt.length < 2) continue;
          out.largeRed.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 60), area: Math.round(area), bg: s.backgroundColor, image: redGrad ? s.backgroundImage.slice(0, 80) : 'none', text: txt.slice(0, 30) });
        }
        // Hide every measured text run and decorative glyph/svg; keep layout and backgrounds.
        for (const e of parents.keys()) { e.style.setProperty('color', 'transparent', 'important'); e.style.setProperty('-webkit-text-fill-color', 'transparent', 'important'); }
        for (const e of document.querySelectorAll('.pglyph__svg,.pglyph__glyph,svg')) e.style.setProperty('visibility', 'hidden', 'important');
        // Hide fixed/sticky page chrome (header, back-to-top, read progress, tutorial top) so it cannot sit over letters.
        for (const e of document.querySelectorAll('.site-header,.back-top,[data-back-top],.read-progress,[data-read-progress],.tut-top,.skip-link')) e.style.setProperty('visibility', 'hidden', 'important');
        for (const e of document.body.querySelectorAll('*')) {
          if (e.closest('.pglyph')) continue;
          const cs = getComputedStyle(e);
          if ((cs.position === 'fixed' || cs.position === 'sticky') && cs.visibility !== 'hidden') {
            const r = e.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) e.style.setProperty('visibility', 'hidden', 'important');
          }
        }
        return out;
      });
      summary.pagesChecked++;
      if (!(data.theme === theme || (theme === 'dark' && (data.theme === '' || data.theme === 'dark')))) summary.headingColorBad.push({ route, theme, sel: 'html', text: 'theme mismatch: got data-theme=' + data.theme + ' bodyBg=' + data.bodyBg });
      const wantHead = theme === 'dark' ? 'rgb(255, 245, 245)' : 'rgb(10, 5, 6)';
      summary.headings += data.targets.filter((x) => x.kind === 'head').length;
      summary.redLabels += data.targets.filter((x) => x.kind === 'red').length;
      summary.secondary += data.targets.filter((x) => x.kind === 'sec').length;
      for (const f of data.fxBad) summary.headingFxBad.push({ route, theme, ...f });
      for (const f of data.largeRed) summary.largeRedFills.push({ route, theme, ...f });
      const recs = data.targets.map((tg, i) => ({ theme, route, i, kind: tg.kind, sel: tg.sel, text: tg.text, color: tg.color, ratio: Infinity, bg: null, x: null, y: null }));
      const rects = [];
      data.targets.forEach((tg, i) => tg.rects.forEach((r) => rects.push({ ti: i, ...r })));
      rects.sort((a, b) => a.y - b.y);
      const done = new Uint8Array(rects.length);
      const maxScroll = Math.max(0, data.pageH - 844);
      let guard = 0;
      while (done.some((v) => !v) && guard++ < 500) {
        const idx = rects.findIndex((r, i) => !done[i]);
        if (idx < 0) break;
        const r0 = rects[idx];
        const targetTop = Math.min(maxScroll, Math.max(0, r0.y - 250));
        await p.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), targetTop);
        await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        // Resting glass look, not the brief scroll-time solid fallback.
        await p.evaluate(() => { document.documentElement.classList.remove('is-scrolling'); return new Promise((r) => requestAnimationFrame(r)); });
        const vp = await p.evaluate(() => { document.documentElement.classList.remove('is-scrolling'); return scrollY; });
        const buf = await p.screenshot({ type: 'png' });
        summary.shots++;
        const { data: raw, info } = await sharp(buf).raw().toBuffer({ resolveWithObject: true });
        const ch = info.channels, W = info.width, H = info.height;
        let any = false;
        for (let i = 0; i < rects.length; i++) {
          if (done[i]) continue;
          const r = rects[i];
          const vy0 = r.y - vp, vy1 = vy0 + r.h;
          if (!(vy0 >= 2 && vy1 <= H - 2) && i !== idx) continue;
          if (i !== idx && vy0 < 0) continue;
          const x0 = Math.max(0, Math.floor(r.x + 1)), x1 = Math.min(W - 1, Math.ceil(r.x + r.w - 1));
          const yy0 = Math.max(2, Math.floor(vy0 + 1)), yy1 = Math.min(H - 3, Math.ceil(vy1 - 1));
          if (x1 <= x0 || yy1 <= yy0) { done[i] = 1; any = true; continue; }
          const col = parseRgb(recs[r.ti].color); const rec = recs[r.ti];
          if (!col) { done[i] = 1; any = true; continue; }
          const ys = [...new Set([Math.floor(yy0 + (yy1 - yy0) * 0.3), Math.floor(yy0 + (yy1 - yy0) * 0.5), Math.floor(yy0 + (yy1 - yy0) * 0.7)])];
          const sx = Math.max(1, Math.floor((x1 - x0) / 32));
          for (const y of ys) {
            if (y < 0 || y >= H) continue;
            const rs = [], gs = [], bs = [];
            for (let x = x0; x <= x1; x += sx) {
              const k = (y * W + x) * ch; rs.push(raw[k]); gs.push(raw[k + 1]); bs.push(raw[k + 2]);
            }
            if (rs.length < 3) continue;
            const bg = { r: median(rs), g: median(gs), b: median(bs) };
            const cr = contrast(col, bg);
            if (cr < rec.ratio) { rec.ratio = Math.round(cr * 100) / 100; rec.bg = `rgb(${bg.r}, ${bg.g}, ${bg.b})`; rec.x = x0; rec.y = vp + y; }
          }
          done[i] = 1; any = true;
        }
        if (!any) done[idx] = 1;
      }
      for (const rec of recs) {
        if (!isFinite(rec.ratio)) continue;
        rec.ratioText = rec.ratio.toFixed(2);
        all.push(rec);
        if (rec.kind === 'head') {
          if (rec.color !== wantHead) summary.headingColorBad.push({ route, theme, sel: rec.sel, text: rec.text, color: rec.color });
          if (!summary.minHead || rec.ratio < summary.minHead.ratio) summary.minHead = rec;
          if (rec.ratio < 4.5) summary.fails.push({ type: 'heading', ...rec });
        } else if (rec.kind === 'red') {
          if (!summary.minRed || rec.ratio < summary.minRed.ratio) summary.minRed = rec;
          if (rec.ratio < 4.5) summary.fails.push({ type: 'red', ...rec });
        } else {
          if (!summary.minSec || rec.ratio < summary.minSec.ratio) summary.minSec = rec;
          if (rec.ratio < 4.5) summary.fails.push({ type: 'secondary', ...rec });
        }
      }
      if (ri % 15 === 0) log(`  contrast ${theme} ${ri}/${routes.length}, ${Math.round((Date.now() - t0) / 1000)}s, ${summary.shots} shots`);
    }
    await ctx.close();

    // Phone screenshots: home, hub, commands and tutorial at 390 and 320 px, dark and light, DPR 2.
    for (const width of PHONE_WIDTHS) {
      const sctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await sctx.addInitScript((th) => { try { if (th === 'light') localStorage.setItem('pulse-theme', 'light'); else localStorage.removeItem('pulse-theme'); } catch { /* noop */ } }, theme);
      const sp = await sctx.newPage();
      for (const [route, slug] of PHONE_SHOTS) {
        await sp.goto(base + route, { waitUntil: 'load' });
        await sp.evaluate(async () => { try { await document.fonts.ready; } catch { /* noop */ } });
        await sp.waitForTimeout(180);
        const file = `${outDir}/${shotPrefix}-phone-${theme}-${slug}-${width}.png`;
        await sp.screenshot({ path: file });
        const meta = await sharp(file).metadata();
        const st = await sharp(file).stats();
        const info = { theme, route, slug, file, width: meta.width, height: meta.height, cssWidth: width, cssHeight: 844, stdev: Math.round(st.channels.map((c) => c.stdev).reduce((a, b) => a + b, 0) / st.channels.length * 10) / 10 };
        info.ok = meta.width === width * 2 && meta.height === 1688 && info.stdev > 12;
        summary.phone431.push(info);
        if (!info.ok) summary.fails.push({ type: 'phone-shot', ...info });
      }
      await sctx.close();
    }
    log(`  contrast ${theme} done, ${Math.round((Date.now() - t0) / 1000)}s`);
  }
  const slim = (r) => r ? { theme: r.theme, route: r.route, sel: r.sel, text: r.text, color: r.color, ratio: r.ratio, textRatio: r.ratioText, bg: r.bg, x: r.x, y: r.y } : null;
  const lowest = [summary.minHead, summary.minRed, summary.minSec].filter(Boolean).sort((a, b) => a.ratio - b.ratio)[0] || null;
  const out = {
    ...summary,
    minHead: slim(summary.minHead), minRed: slim(summary.minRed), minSec: slim(summary.minSec), lowest: slim(lowest),
    headingColorBad: summary.headingColorBad.slice(0, 80),
    headingFxBad: summary.headingFxBad.slice(0, 40),
    largeRedFills: summary.largeRedFills.slice(0, 40),
    fails: summary.fails.slice(0, 120),
  };
  out.ok = out.fails.length === 0 && out.headingColorBad.length === 0 && out.headingFxBad.length === 0 && out.largeRedFills.length === 0 && (routes === CONTRAST_ROUTES && themes.length === 2 ? out.pagesChecked === CONTRAST_ROUTES.length * 2 : true);
  writeFileSync(`${outDir}/contrast431.json`, JSON.stringify({ summary: out, all }, null, 1));
  return out;
}
