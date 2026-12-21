/* Convert captured PNGs (shots/) into the site's local WebP assets.
   Usage: node scripts/images.mjs
   Inputs: shots/cards/card-*.png and shots/og/<slug>.png (captured from the site's own HTML/CSS mocks). */
import sharp from 'sharp';
import { mkdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { PAGES, DE_PAGES } from './data.mjs';

const ROOT = process.cwd();
const IMG_OUT = join(ROOT, 'site/assets/img');
const OG_OUT = join(ROOT, 'site/assets/og');
mkdirSync(IMG_OUT, { recursive: true });
mkdirSync(OG_OUT, { recursive: true });

const cards = ['card-pulse', 'card-timeline', 'card-heatmap', 'card-records', 'card-radar', 'card-profile', 'card-ask'];
const ogSlugs = [...PAGES.map((p) => p.slug), ...DE_PAGES.map((p) => p.slug)];

let count = 0, bytes = 0;
for (const name of cards) {
  const src = join(ROOT, 'shots/cards', name + '.png');
  if (!existsSync(src)) { console.warn('Missing card capture:', src); continue; }
  const out = join(IMG_OUT, name + '.webp');
  await sharp(src).resize({ width: 760, withoutEnlargement: true }).webp({ quality: 84, effort: 5 }).toFile(out);
  bytes += statSync(out).size; count++;
  console.log(`img/${name}.webp`, (statSync(out).size / 1024).toFixed(1) + ' KB');
}
const shares = [['profile-share-720', 'shots/share/profile-share-720.png'], ['profile-share-720-de', 'shots/share/profile-share-720-de.png']];
for (const [name, relSrc] of shares) {
  const src = join(ROOT, relSrc);
  if (!existsSync(src)) { console.warn('Missing share capture:', src); continue; }
  const out = join(IMG_OUT, name + '.webp');
  await sharp(src).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 86, effort: 5 }).toFile(out);
  bytes += statSync(out).size; count++;
  console.log(`img/${name}.webp`, (statSync(out).size / 1024).toFixed(1) + ' KB');
}
for (const slug of ogSlugs) {
  const src = join(ROOT, 'shots/og', slug + '.png');
  if (!existsSync(src)) { console.warn('Missing OG capture:', src); continue; }
  const out = join(OG_OUT, slug + '.webp');
  await sharp(src).resize(1200, 630, { fit: 'cover' }).webp({ quality: 85, effort: 5 }).toFile(out);
  bytes += statSync(out).size; count++;
  console.log(`og/${slug}.webp`, (statSync(out).size / 1024).toFixed(1) + ' KB');
}
console.log(`Converted ${count} WebP files, ${(bytes / 1024).toFixed(0)} KB total.`);
