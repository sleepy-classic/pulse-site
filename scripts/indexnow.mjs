/* IndexNow submit: send only the routes that changed in this build.
   Run after a successful production deploy: node scripts/indexnow.mjs [--dry-run]
   Prints exactly one line. Any failure exits 0 so the deploy never fails. */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { ROOT_DIR, SITE_URL, CONFIG, PAGES, DE_PAGES } from './data.mjs';

const DIST = join(ROOT_DIR, 'dist');
const STATE_FILE = process.env.INDEXNOW_STATE || join(ROOT_DIR, 'shots/indexnow-state.json');
const ENDPOINT = process.env.INDEXNOW_ENDPOINT || 'https://api.indexnow.org/indexnow';
const HOST = new URL(SITE_URL).host;
const KEY = CONFIG.indexNowKey || '';
const dryRun = process.argv.includes('--dry-run');

function routes() {
  const en = PAGES.filter((p) => !p.noindex).map((p) => ({ url: `${SITE_URL}${p.path}`, file: p.file }));
  const de = DE_PAGES.map((p) => ({ url: `${SITE_URL}${p.path}`, file: p.file }));
  return [...en, ...de];
}

function digest(file) {
  return createHash('sha256').update(readFileSync(join(DIST, file))).digest('hex');
}

async function main() {
  if (!/^[A-Za-z0-9-]{8,128}$/.test(KEY)) throw new Error('indexNowKey missing or invalid in site.config.json');
  if (!existsSync(join(DIST, `${KEY}.txt`))) throw new Error(`key file ${KEY}.txt is missing from dist`);
  const keyBody = readFileSync(join(DIST, `${KEY}.txt`), 'utf8').trim();
  if (keyBody !== KEY) throw new Error(`key file ${KEY}.txt does not contain only the key`);

  let state = { hashes: {} };
  if (existsSync(STATE_FILE)) {
    try { state = JSON.parse(readFileSync(STATE_FILE, 'utf8')); } catch (_) { state = { hashes: {} }; }
  }
  const prev = state && typeof state.hashes === 'object' && state.hashes ? state.hashes : {};

  const all = routes();
  const hashes = {};
  const changed = [];
  for (const route of all) {
    const hash = digest(route.file);
    hashes[route.url] = hash;
    if (prev[route.url] !== hash) changed.push(route.url);
  }

  if (dryRun) {
    console.log(`indexnow dry run: ${changed.length} changed URLs`);
    return;
  }
  if (changed.length === 0) {
    console.log('submitted 0 URLs');
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `${SITE_URL}/${KEY}.txt`,
      urlList: changed,
    }),
  });
  if (response.status !== 200 && response.status !== 202) {
    const detail = (await response.text().catch(() => '')).replace(/\s+/g, ' ').trim().slice(0, 200);
    console.log(`indexnow failed: HTTP ${response.status}${detail ? ` ${detail}` : ''}`);
    return;
  }
  mkdirSync(dirname(STATE_FILE), { recursive: true });
  writeFileSync(STATE_FILE, JSON.stringify({ host: HOST, key: KEY, submittedAt: new Date().toISOString(), hashes }, null, 2) + '\n');
  console.log(`submitted ${changed.length} URLs`);
}

main().catch((err) => {
  const message = String((err && err.message) || err).replace(/\s+/g, ' ').trim();
  console.log(`indexnow failed: ${message}`);
});
