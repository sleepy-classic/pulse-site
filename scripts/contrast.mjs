#!/usr/bin/env node
/* PULSE site 4.3.1 — theme token contrast gate.
   Reads the real colour tokens from site/assets/css/00-theme.css (dark :root and
   html[data-theme="light"]), resolves var()/color-mix()/rgba() to sRGB pixels, and
   prints every text-on-surface pair with its WCAG 2.2 contrast ratio.
   Limits: body text 4.5:1, large text and glyphs 3:1. Any pair under its limit
   fails the build (build.mjs imports assertThemeContrast) and this script exits 1. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const THEME_FILE = join(ROOT, 'site/assets/css/00-theme.css');
const REPORT_FILE = join(ROOT, 'screenshots/v431/contrast-tokens.txt');
const BODY_MIN = 4.5;
const LARGE_MIN = 3;

const stripComments = (text) => text.replace(/\/\*[\s\S]*?\*\//g, '');

function blockAfter(css, selector) {
  const m = new RegExp(selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{').exec(css);
  if (!m) return '';
  const start = m.index + m[0].length;
  let depth = 1;
  for (let i = start; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') { depth--; if (depth === 0) return css.slice(start, i); }
  }
  return css.slice(start);
}

function parseDecls(block) {
  const out = {};
  for (const m of block.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+)(?:;|$)/gi)) {
    const value = m[2].trim();
    if (!/gradient\(|url\(/.test(value)) out[m[1]] = value;
  }
  return out;
}

function splitTop(text, sep = ',') {
  const parts = []; let depth = 0; let cur = '';
  for (const ch of text) {
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    if (ch === sep && depth === 0) { parts.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function parseAtom(text, map, seen) {
  const v = String(text || '').trim();
  if (!v) return null;
  if (v === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
  if (v === 'white') return { r: 255, g: 255, b: 255, a: 1 };
  if (v === 'black') return { r: 0, g: 0, b: 0, a: 1 };
  let m = v.match(/^#([0-9a-f]{3,8})$/i);
  if (m) {
    const h = m[1];
    if (h.length === 3) return { r: parseInt(h[0] + h[0], 16), g: parseInt(h[1] + h[1], 16), b: parseInt(h[2] + h[2], 16), a: 1 };
    if (h.length === 6) return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: 1 };
    if (h.length === 8) return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: parseInt(h.slice(6, 8), 16) / 255 };
  }
  m = v.match(/^rgba?\(([^)]+)\)$/i);
  if (m) {
    const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return { r: p[0] || 0, g: p[1] || 0, b: p[2] || 0, a: p[3] === undefined ? 1 : p[3] };
  }
  m = v.match(/^var\(\s*(--[a-z0-9-]+)\s*(?:,\s*([\s\S]+))?\)$/i);
  if (m) return resolve(m[1], map, seen) || (m[2] ? parseAtom(m[2], map, seen) : null);
  m = v.match(/^color-mix\(\s*in\s+srgb\s*,([\s\S]+)\)$/i);
  if (m) {
    const parts = splitTop(m[1]);
    if (parts.length < 2) return null;
    const colors = parts.slice(0, 2).map((part) => {
      const pm = part.match(/^(.*?)(?:\s+([\d.]+)%)?$/);
      const c = parseAtom(pm ? pm[1] : part, map, seen) || { r: 0, g: 0, b: 0, a: 0 };
      return { c, p: pm && pm[2] !== undefined ? Number(pm[2]) / 100 : null };
    });
    let [p1, p2] = [colors[0].p, colors[1].p];
    if (p1 === null && p2 === null) { p1 = 0.5; p2 = 0.5; }
    else if (p1 === null) p1 = 1 - p2;
    else if (p2 === null) p2 = 1 - p1;
    const total = p1 + p2 || 1;
    p1 /= total; p2 /= total;
    const a = p1 * colors[0].c.a + p2 * colors[1].c.a;
    if (a <= 0) return { r: 0, g: 0, b: 0, a: 0 };
    const ch = (key) => Math.round((p1 * colors[0].c.a * colors[0].c[key] + p2 * colors[1].c.a * colors[1].c[key]) / a);
    return { r: ch('r'), g: ch('g'), b: ch('b'), a };
  }
  return null;
}

function resolve(name, map, seen = new Set()) {
  if (seen.has(name)) return null;
  const raw = map[name];
  if (raw === undefined) return null;
  seen.add(name);
  return parseAtom(raw, map, seen);
}

const rgb = (c) => `rgb(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)})`;
const over = (fg, bg) => ({ r: Math.round(fg.r * fg.a + bg.r * (1 - fg.a)), g: Math.round(fg.g * fg.a + bg.g * (1 - fg.a)), b: Math.round(fg.b * fg.a + bg.b * (1 - fg.a)), a: 1 });
const luminance = (c) => {
  const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
};
const ratio = (a, b) => { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const rounded = (c) => `${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)}`;

export function themeContrastPairs() {
  const css = stripComments(readFileSync(THEME_FILE, 'utf8'));
  const root = parseDecls(blockAfter(css, ':root'));
  const lightBlock = parseDecls(blockAfter(css, 'html[data-theme="light"]'));
  const themes = { dark: root, light: { ...root, ...lightBlock } };
  const surfaceTokens = ['--bg', '--surface', '--surface-2', '--surface-3', '--glass-surface'];
  const bodyTokens = ['--fg', '--fg-1', '--fg-2', '--fg-3', '--muted', '--glass-ink', '--glass-ink-2', '--glass-mute'];
  const accentTokens = ['--accent', '--accent-bright', '--fg-4', '--glass-accent'];
  const pairs = [];
  for (const [themeName, map] of Object.entries(themes)) {
    const surfaces = surfaceTokens.map((tok) => ({ tok, color: resolve(tok, map) })).filter((s) => s.color);
    for (const [kind, tokens, need] of [['body', bodyTokens, BODY_MIN], ['glyph', accentTokens, LARGE_MIN]]) {
      const seen = new Map();
      for (const tok of tokens) {
        const c = resolve(tok, map);
        if (!c) continue;
        const key = rounded(c);
        if (!seen.has(key)) seen.set(key, { color: c, tokens: [] });
        seen.get(key).tokens.push(tok);
      }
      for (const { color, tokens: names } of seen.values()) {
        for (const s of surfaces) {
          const bg = over(s.color, map === themes.dark ? over(resolve('--bg', map), { r: 0, g: 0, b: 0, a: 1 }) : over(resolve('--bg', map), { r: 0, g: 0, b: 0, a: 1 }));
          const cr = ratio(over(color, bg), bg);
          pairs.push({ theme: themeName, kind, tokens: names.join(', '), ink: rgb(color), surface: s.tok, bg: rgb(bg), ratio: Math.round(cr * 100) / 100, need, pass: cr >= need - 1e-9 });
        }
      }
    }
  }
  // Component pairs that use the palette directly: buttons, pills and glyphs.
  const pal = { ink: resolve('--palette-ink', root), red: resolve('--palette-red', root), deep: resolve('--palette-red-deep', root), bright: resolve('--palette-red-bright', root), grey: resolve('--palette-grey', root), text: resolve('--palette-text', root), text2: resolve('--palette-text-2', root) };
  const direct = [
    ['body', 'ink button text on primary red', pal.ink, pal.red, BODY_MIN],
    ['body', 'ink button text on bright red', pal.ink, pal.bright, BODY_MIN],
    ['body', 'near-white text on deep red', pal.text, pal.deep, BODY_MIN],
    ['body', 'near-white text on ink', pal.text, pal.ink, BODY_MIN],
    ['body', 'ink text on near-white', pal.ink, pal.text, BODY_MIN],
    ['body', 'secondary #F0A8AE on ink', pal.text2, pal.ink, BODY_MIN],
    ['body', 'grey #5A5A60 on near-white', pal.grey, pal.text, BODY_MIN],
    ['body', 'deep red #8E0F1C on near-white', pal.deep, pal.text, BODY_MIN],
    ['glyph', 'primary red glyph on ink', pal.red, pal.ink, LARGE_MIN],
    ['glyph', 'bright red glyph on ink', pal.bright, pal.ink, LARGE_MIN],
    ['glyph', 'deep red glyph on near-white', pal.deep, pal.text, LARGE_MIN],
  ];
  for (const [kind, label, fg, bg, need] of direct) {
    const cr = ratio(fg, bg);
    pairs.push({ theme: 'palette', kind, tokens: label, ink: rgb(fg), surface: rgb(bg), bg: rgb(bg), ratio: Math.round(cr * 100) / 100, need, pass: cr >= need - 1e-9 });
  }
  return pairs;
}

export function themeContrastReport() {
  const pairs = themeContrastPairs();
  const fails = pairs.filter((p) => !p.pass);
  const lowest = pairs.slice().sort((a, b) => a.ratio - b.ratio)[0];
  const lowestBody = pairs.filter((p) => p.kind === 'body').sort((a, b) => a.ratio - b.ratio)[0];
  return { pairs, fails, lowest, lowestBody, ok: fails.length === 0 };
}

export function assertThemeContrast() {
  const report = themeContrastReport();
  if (!report.ok) {
    const lines = report.fails.map((p) => `  ${p.theme} ${p.tokens} (${p.ink} on ${p.bg}): ${p.ratio.toFixed(2)}:1 < ${p.need}:1`).join('\n');
    throw new Error(`Theme token contrast failed:\n${lines}`);
  }
  return report;
}

function printReport() {
  const report = assertThemeContrast();
  const lines = [];
  lines.push('PULSE site 4.3.1 theme token contrast — real tokens from site/assets/css/00-theme.css');
  lines.push('Limits: body text 4.5:1, large text and glyphs 3:1 (WCAG 2.2 AA).');
  lines.push('');
  for (const p of report.pairs) {
    lines.push(`${p.pass ? 'PASS' : 'FAIL'}  ${p.ratio.toFixed(2).padStart(5)}:1  need ${p.need.toFixed(1)}  ${p.kind.padEnd(5)}  ${p.theme.padEnd(7)}  ${p.tokens}  [${p.ink} on ${p.bg}]`);
  }
  lines.push('');
  lines.push(`Pairs: ${report.pairs.length}, failed: ${report.fails.length}`);
  lines.push(`Lowest ratio overall: ${report.lowest.ratio.toFixed(2)}:1 (${report.lowest.theme} ${report.lowest.tokens}, limit ${report.lowest.need}:1)`);
  lines.push(`Lowest body-text ratio: ${report.lowestBody.ratio.toFixed(2)}:1 (${report.lowestBody.theme} ${report.lowestBody.tokens}, limit ${report.lowestBody.need}:1)`);
  lines.push(`Theme contrast: ${report.ok ? 'PASS' : 'FAIL'}`);
  const text = lines.join('\n') + '\n';
  process.stdout.write(text);
  try { mkdirSync(dirname(REPORT_FILE), { recursive: true }); writeFileSync(REPORT_FILE, text); } catch { /* report file is optional */ }
  return report;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const report = printReport();
  process.exitCode = report.ok ? 0 : 1;
}
