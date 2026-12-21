/* Fetch missing binary assets (cards, OG images, fonts) from the live site. Run: npm run assets */
import { existsSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { ROOT_DIR, SITE_URL, PAGES, DE_PAGES } from './data.mjs';

const CARDS = ['card-pulse', 'card-timeline', 'card-heatmap', 'card-records', 'card-radar', 'card-profile', 'card-ask', 'profile-share-720', 'profile-share-720-de'];
const FONTS = ['familjen-grotesk-latin.woff2', 'anybody-variable-latin.woff2'];
const STILLS = ['hero-bg.webp', 'bg-still.webp'];
const REQUIRED = [
  ...CARDS.map((n) => `assets/img/${n}.webp`),
  ...STILLS.map((n) => `assets/img/${n}`),
  ...PAGES.map((p) => `assets/og/${p.slug}.webp`),
  ...DE_PAGES.map((p) => `assets/og/${p.slug}.webp`),
  ...FONTS.map((n) => `assets/fonts/${n}`),
];

function valid(rel, buf) {
  if (buf.length < 1000) return false;
  if (rel.endsWith('.webp')) return buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP';
  if (rel.endsWith('.woff2')) return buf.subarray(0, 4).toString() === 'wOF2';
  return false;
}

let present = 0;
let fetched = 0;
const failures = [];
for (const rel of REQUIRED) {
  const dest = join(ROOT_DIR, 'site', rel);
  if (existsSync(dest) && statSync(dest).size > 1000) { present++; continue; }
  try {
    const res = await fetch(`${SITE_URL}/${rel}`);
    if (!res.ok) { failures.push(`${rel}: HTTP ${res.status}`); continue; }
    const buf = Buffer.from(await res.arrayBuffer());
    if (!valid(rel, buf)) { failures.push(`${rel}: invalid file signature or too small`); continue; }
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, buf);
    fetched++;
    console.log(`fetched ${rel} (${(buf.length / 1024).toFixed(1)} KB)`);
  } catch (err) {
    failures.push(`${rel}: ${err.message}`);
  }
}
if (failures.length) {
  console.error(`Asset fetch failed for ${failures.length} file(s):\n` + failures.join('\n'));
  process.exit(1);
}
console.log(`Assets ready: ${present} present, ${fetched} fetched from ${SITE_URL}.`);
