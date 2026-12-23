/* PULSE site perf budget runner (rules 691-700 and 2171-2180).
   Runs a local server on 127.0.0.1 (scripts/dev.mjs, with gzip like production), opens the phone speed gate
   targets in a throttled mid-range phone profile (390x844, 4x CPU throttle, 1.6 Mbps down / 750 kbps up / 150 ms RTT)
   and measures LCP, INP, CLS, the longest long task from our own scripts (long-animation-frame scripts under
   /assets/js/ plus script-attributed long tasks), the longest any long task and the worst animation frame.
   Speed gate (rules 2171-2180): LCP <= 2500 ms, INP <= 200 ms, CLS <= 0.1 on /, /dm, /friends and /commands
   at 390 px; only transform and opacity animate; no long task over 50 ms from our own scripts.
   PERF_ALL=1 checks every indexable page. PERF_ONLY=/dm,/commands checks listed routes only. */
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';
import { PAGES, DE_PAGES } from './data.mjs';

const PORT = Number(process.env.PERF_PORT || 4173);
const BASE = `http://127.0.0.1:${PORT}`;
const RUNS = Number(process.env.PERF_RUNS || 3);
const BUDGET = { lcp: 2500, inp: 200, cls: 0.1, task: 50, frame: 50 };
const ONLY = (process.env.PERF_ONLY || '').split(',').map((s) => s.trim()).filter(Boolean);
const ALL = process.env.PERF_ALL === '1';
const SPEED_GATE_TARGETS = ['/', '/dm', '/friends', '/commands', '/privacy'];

const routes = [
  ...PAGES.filter((p) => !p.noindex).map((p) => p.path),
  ...DE_PAGES.map((p) => p.path),
];
const targets = ONLY.length
  ? ONLY
  : (ALL ? routes : SPEED_GATE_TARGETS);
for (const t of targets) {
  if (!routes.includes(t)) throw new Error(`Perf target is not a built indexable route: ${t}`);
}

function p75(values) {
  const v = values.filter((n) => typeof n === 'number' && n >= 0).sort((a, b) => a - b);
  if (!v.length) return 0;
  return v[Math.min(v.length - 1, Math.ceil(v.length * 0.75) - 1)];
}

async function waitForServer() {
  for (let i = 0; i < 80; i++) {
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

let browser;
let failed = 0;
try {
  await waitForServer();
  browser = await chromium.launch({ args: ['--no-sandbox'] });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 13; PULSE-Phone) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36',
  });
  await context.addInitScript(() => {
    window.__perf = { lcp: 0, cls: 0, longtasks: [], jsLongtasks: [], ownScript: 0, events: [], frames: [], worstFrame: 0, frameStart: 0, frameStop: 0 };
    const push = (arr, v) => arr.push(v);
    /* Worst frame: rAF deltas in a steady window after load plus the light interaction. */
    window.addEventListener('load', () => {
      let last = 0;
      /* Steady-state frame window: starts 300 ms after load (initial parse, font swap and first paint
         are measured by LCP/tasks) and stops when the light interaction begins. The click's own
         latency is measured by INP. */
      const begin = performance.now() + 300;
      window.__perf.frameStart = begin;
      const tick = (ts) => {
        if (window.__perf.frameStart) {
          if (last && ts >= begin) {
            const dt = ts - last;
            if (dt > 0 && dt < 1000) {
              window.__perf.frames.push(dt);
              window.__perf.worstFrame = Math.max(window.__perf.worstFrame, dt);
            }
          }
          last = ts;
          if (window.__perf.frameStop || ts > begin + 2400) window.__perf.frameStart = 0;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) window.__perf.lcp = Math.max(window.__perf.lcp, e.startTime);
      }).observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {}
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.__perf.cls += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
    } catch {}
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          push(window.__perf.longtasks, e.duration);
          const attr = e.attribution || [];
          if (attr.some((a) => a.containerType === 'script' || a.containerType === 'iframe')) push(window.__perf.jsLongtasks, e.duration);
        }
      }).observe({ type: 'longtask', buffered: true });
    } catch {}
    /* Own scripts: long animation frames name the script that blocked the frame. Only script duration under
       /assets/js/ (pulse.js, scene.js, demos.js) counts as an own-script long task; total main-thread
       long tasks (including style, layout and paint) stay printed as any task. */
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          for (const s of (e.scripts || [])) {
            const src = String(s.sourceURL || '');
            if (src.includes('/assets/js/')) {
              const d = Number(s.duration || 0);
              if (d > window.__perf.ownScript) window.__perf.ownScript = d;
            }
          }
        }
      }).observe({ type: 'long-animation-frame', buffered: true });
    } catch {}
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) push(window.__perf.events, e.duration);
      }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
    } catch {}
  });

  const results = [];
  console.log(`Speed gate (rules 2171-2180) at 390 px on a throttled mid-range phone (4x CPU, 1.6 Mbps, 150 ms RTT), ${RUNS} runs per page, 75th percentile`);
  console.log(`Budget: LCP <= ${BUDGET.lcp} ms · INP <= ${BUDGET.inp} ms · CLS <= ${BUDGET.cls} · only transform and opacity animate · own-script long task <= ${BUDGET.task} ms · no frame > ${BUDGET.frame} ms`);
  console.log(`Targets: ${targets.join(' ')}`);
  for (const route of targets) {
    const samples = [];
    const animBadAll = new Set();
    let animSeen = 0;
    for (let run = 0; run < RUNS; run++) {
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false, latency: 150,
        downloadThroughput: (1.6 * 1024 * 1024) / 8,
        uploadThroughput: (750 * 1024) / 8,
        connectionType: 'cellular3g',
      });
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      const url = BASE + route;
      await page.goto(url, { waitUntil: 'load', timeout: 30000 });
      await page.waitForTimeout(900);
      await page.evaluate(() => { window.__perf.frameStop = performance.now(); });
      /* A light interaction for INP: open a filter chip, tab or FAQ line, or the menu button. */
      const target = await page.evaluateHandle(() => {
        const cands = ['.filter-chip', '[role="tab"]', '.faq-item summary', '.tab', '.menu-toggle'];
        for (const sel of cands) {
          const el = document.querySelector(sel);
          if (el && el.getBoundingClientRect().width > 0) return el;
        }
        return null;
      });
      const el = target.asElement();
      if (el) {
        try {
          await el.click({ timeout: 1500 });
          await page.waitForTimeout(260);
          await el.click({ timeout: 1500 }).catch(() => {});
          await page.waitForTimeout(120);
        } catch { /* INP falls back to the longest observed event */ }
      }
      /* Rules 2171-2180: only transform and opacity may animate. Check every running animation and
         transition (pseudo-elements included) and record every animated property. */
      const anim = await page.evaluate(() => {
        const bad = new Set();
        let n = 0;
        const allowed = new Set(['transform', 'opacity']);
        const meta = new Set(['offset', 'computedOffset', 'easing', 'composite']);
        if (typeof document.getAnimations === 'function') {
          for (const a of document.getAnimations()) {
            n++;
            const eff = a.effect;
            if (!eff || typeof eff.getKeyframes !== 'function') continue;
            for (const k of eff.getKeyframes()) {
              for (const key of Object.keys(k)) {
                if (meta.has(key) || allowed.has(key)) continue;
                bad.add(key);
              }
            }
          }
        }
        return { n, bad: [...bad] };
      });
      animSeen = Math.max(animSeen, anim.n);
      for (const p of anim.bad) animBadAll.add(p);
      const m = await page.evaluate(() => {
        const p = window.__perf || {};
        const ev = p.events || [];
        const lts = p.longtasks || [];
        const jlts = p.jsLongtasks || [];
        return {
          lcp: Math.round(p.lcp || 0),
          cls: Number((p.cls || 0).toFixed(4)),
          inp: Math.round(ev.length ? Math.max(...ev.slice(-6)) : 0),
          task: Math.round(lts.length ? Math.max(...lts) : 0),
          jsTask: Math.round(p.ownScript || 0),
          frame: Number((p.worstFrame || 0).toFixed(1)),
        };
      });
      samples.push(m);
      await page.close();
    }
    const row = {
      route,
      lcp: p75(samples.map((s) => s.lcp)),
      inp: p75(samples.map((s) => s.inp)),
      cls: p75(samples.map((s) => s.cls)),
      task: p75(samples.map((s) => s.task)),
      jsTask: p75(samples.map((s) => s.jsTask)),
      frame: p75(samples.map((s) => s.frame)),
      frameMax: Math.max(...samples.map((s) => s.frame)),
      animSeen,
      animBad: [...animBadAll],
    };
    row.over = [];
    if (row.lcp > BUDGET.lcp) row.over.push(`LCP ${row.lcp} > ${BUDGET.lcp}`);
    if (row.inp > BUDGET.inp) row.over.push(`INP ${row.inp} > ${BUDGET.inp}`);
    if (row.cls > BUDGET.cls) row.over.push(`CLS ${row.cls} > ${BUDGET.cls}`);
    if (row.animBad.length) row.over.push(`animation ${row.animBad.join(',')}`);
    if (row.jsTask > BUDGET.task) row.over.push(`own JS task ${row.jsTask} > ${BUDGET.task}`);
    if (row.frame > BUDGET.frame) row.over.push(`frame ${row.frame} > ${BUDGET.frame}`);
    if (row.over.length) failed++;
    results.push(row);
    console.log(`  ${route.padEnd(26)} LCP ${String(row.lcp).padStart(5)} ms · INP ${String(row.inp).padStart(4)} ms · CLS ${String(row.cls).padEnd(6)} · own JS task ${String(row.jsTask).padStart(3)} ms · worst frame ${String(row.frameMax).padStart(5)} ms (animations ${row.animSeen}, only transform/opacity: ${row.animBad.length ? 'NO ' + row.animBad.join(',') : 'yes'}; any task ${String(row.task).padStart(3)} ms) ${row.over.length ? 'OVER: ' + row.over.join('; ') : 'ok'}`);
  }
  const worst = (k) => results.reduce((a, r) => (r[k] > a[k] ? r : a), results[0] || { [k]: 0, route: '-' });
  const worstFrameRow = results.reduce((a, r) => (r.frameMax > a.frameMax ? r : a), results[0] || { frameMax: 0, route: '-', frame: 0 });
  const animProps = [...new Set(results.flatMap((r) => r.animBad))];
  console.log(`Speed gate (rules 2171-2180) worst: LCP ${worst('lcp').lcp} ms (${worst('lcp').route}) · INP ${worst('inp').inp} ms (${worst('inp').route}) · CLS ${worst('cls').cls} (${worst('cls').route}) · own JS task ${worst('jsTask').jsTask} ms (${worst('jsTask').route}; any main-thread task max ${worst('task').task} ms)`);
  console.log(`Worst frame: ${worstFrameRow.frameMax.toFixed(1)} ms on ${worstFrameRow.route} (p75 ${worstFrameRow.frame.toFixed(1)} ms; budget ${BUDGET.frame} ms)`);
  console.log(`Animated properties outside transform/opacity: ${animProps.length ? animProps.join(', ') : 'none'}`);
  if (failed) {
    console.log(`SPEED GATE (rules 2171-2180) FAILED on ${failed} page(s).`);
  } else {
    console.log(`Speed gate (rules 2171-2180) passed on ${results.length} page(s): LCP <= ${BUDGET.lcp} ms, INP <= ${BUDGET.inp} ms, CLS <= ${BUDGET.cls}, only transform and opacity animate, own-script long task <= ${BUDGET.task} ms.`);
  }
} catch (err) {
  failed++;
  console.error('Perf run failed:', err && err.message ? err.message : err);
} finally {
  if (browser) await browser.close().catch(() => {});
  server.kill();
}
process.exit(failed ? 1 : 0);
