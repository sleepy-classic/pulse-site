import { CONFIG, SITE_URL, PAGES, DE_PAGES, FOOTER_GROUPS, SITE_VERSION, DE_TRANSLATED_KEYS, NAV_LINKS } from './data.mjs';
import { OVERVIEW_LINES, OVERVIEW_LINES_DE } from './overview.mjs';

/* German pages that exist. The header switch, footer link and hreflang tags follow this set. */
export const DE_TRANSLATED = new Set(DE_TRANSLATED_KEYS);
export const deFile = (key) => (key === 'index' ? 'index.html' : `${key}.html`);

export function esc(value = '') {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
export function att(value = '') { return esc(value); }

export function pageMeta(key) {
  return PAGES.find((p) => p.slug === key);
}

export function routeFor(key, lang = 'en') {
  if (key === 'index') return lang === 'de' ? '/de/' : '/';
  if (lang === 'de') { const d = DE_PAGES.find((p) => p.key === key); if (d) return d.path; }
  const en = PAGES.find((p) => p.slug === key);
  if (en) return en.path;
  return `/${key}`;
}

/* Real invite link: the URL lives only in site.config.json (inviteUrl). */
export function inviteButton(label, cls = 'btn btn--primary') {
  const arrow = '<span class="arr" aria-hidden="true">→</span>';
  return `<a class="${cls}" href="${att(CONFIG.inviteUrl)}" target="_blank" rel="noopener">${esc(label)} ${arrow}</a>`;
}

/* Part B honesty line: same English sentence on every profile card mock and on the profile page, EN and DE. */
export const HONESTY_LINE = 'PULSE cannot see your Roblox password, inventory, Robux, trades or private messages.';
export function honestyLine(cls = '') {
  return `<p class="honesty-line${cls ? ' ' + cls : ''}">${esc(HONESTY_LINE)}</p>`;
}

/* Real hero still image (27 KB WebP), used as the largest paint on the home hero. The live glass heart shader
   samples the same image as its baked light layer after first paint. */
export function heroStill() {
  return `<img class="hero-lcp" src="/assets/img/hero-bg.webp" alt="A thick hand-blown glass heart with a deep red glowing core, lit by studio light on dark brushed steel." width="1200" height="648" fetchpriority="high" decoding="async">`;
}

/* One beat switch in the hero caption and one in the footer. Both are 48 px targets and share one state. */
export function beatToggle(lang = 'en', cls = '') {
  const de = lang === 'de';
  return `<button type="button" class="beat-toggle${cls ? ' ' + cls : ''}" data-beat-toggle aria-pressed="true" aria-label="${de ? 'Herzschlag ausschalten' : 'Turn the heartbeat off'}"><span class="beat-toggle__dot" aria-hidden="true"></span><span class="beat-toggle__label">${de ? 'Takt an' : 'Beat on'}</span></button>`;
}

/* Short "German" block: used on the home page and the commands page in both languages. */
export function germanBlock(lang = 'en') {
  const de = lang === 'de';
  return `<section class="section section--tight anchor-section" id="german" aria-labelledby="german-title">
  <div class="wrap">
    <div class="info-card german-block">
      <span class="eyebrow">${de ? 'DEUTSCH · SPRACHE' : 'GERMAN · LANGUAGE'}</span>
      <h2 id="german-title" class="mt-8">${de ? 'PULSE spricht Englisch und Deutsch.' : 'PULSE speaks English and German.'}</h2>
      <p class="mt-12">${de ? 'Du wechselst mit <span class="mono">/settings</span> (Option <span class="mono">language</span>). Zahlen und Datum folgen deiner Sprache: <span class="mono">de-DE</span> zeigt 1.234,5 und TT.MM.JJJJ, die Uhrzeit läuft im 24-Stunden-Format.' : 'Switch with <span class="mono">/settings</span> (option <span class="mono">language</span>). Numbers and dates follow your choice: <span class="mono">de-DE</span> shows 1.234,5 and TT.MM.JJJJ, and time uses the 24-hour clock.'}</p>
      <div class="method-line mt-12"><b>${de ? 'Beispiel de-DE' : 'de-DE example'}</b><span>${de ? '1.234,5 · 21.12.2026 · 20:15 (24 Stunden)' : '1.234,5 · 21.12.2026 · 20:15 (24-hour)'} · <span class="mono">/settings language:de</span></span></div>
      <div class="tag-row mt-12"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><span class="tag tag--ghost">English</span><span class="tag">Deutsch</span>${linkArrow(routeFor('commands', lang) + '#cmd-settings', de ? 'Befehl /settings ansehen' : 'Open the /settings command')}</div>
    </div>
  </div>
</section>`;
}

/* One-line trust note that sits under every invite button. */
export const TRUST_NOTE = { en: 'Free · Opt-in · Read-only · Your own numbers only.', de: 'Kostenlos · Freiwillig · Nur Lesen · Nur deine eigenen Zahlen.' };
export function trustNote(lang = 'en', cls = '') {
  return `<p class="trust-note${cls ? ' ' + cls : ''}">${esc(lang === 'de' ? TRUST_NOTE.de : TRUST_NOTE.en)}</p>`;
}

/* Small plain-words block next to an Add button. */
export function inviteAskBlock(lang = 'en', cls = '') {
  const de = lang === 'de';
  const title = de ? 'Was PULSE braucht' : 'What PULSE asks for';
  const items = de ? ['Kanal sehen', 'Nachrichten senden', 'Embeds senden', 'Dateien anhängen', 'Verlauf lesen', 'Reaktionen hinzufügen'] : ['View Channel', 'Send Messages', 'Embed Links', 'Attach Files', 'Read History', 'Add Reactions'];
  const line = de ? 'Nur sechs Berechtigungen. PULSE fragt nie nach Administrator.' : 'Six permissions only. PULSE never asks for Administrator.';
  return `<div class="invite-ask honest-permissions${cls ? ' ' + cls : ''}" role="group" aria-label="${att(title)}">
  <span class="invite-ask__title">${esc(title)}</span>
  <ul class="invite-ask__list">${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
  <p class="invite-ask__line">${esc(line)}</p>
</div>`;
}

export function chip(text, label = 'Copy', opts = {}) {
  const copied = opts.copied || 'Copied';
  const failed = opts.failed || 'Select and copy';
  return `<span class="copy-wrap"><code class="cmd-chip">${esc(text)}</code><button type="button" class="copy-btn" data-copy="${att(text)}" data-label="${att(label)}" data-copied="${att(copied)}" data-failed="${att(failed)}">${esc(label)}</button></span>`;
}

/* Deep links from feature, setup, hub and pact pages to the right tutorial step. */
const TUT_STEP_LABELS = {
  en: { 2: 'Add PULSE', 3: 'Open /hub', 4: 'Count your play', 5: 'Pick games', 6: 'Read your cards', 7: 'Play a pact', 8: 'Alerts and recap' },
  de: { 2: 'PULSE hinzufügen', 3: '/hub öffnen', 4: 'Spielzeit zählen', 5: 'Spiele wählen', 6: 'Karten lesen', 7: 'Pakt spielen', 8: 'Alarme und Rückblick' },
};
export function tutorialLinks(lang = 'en', ids = [2, 3, 4, 6, 7, 8]) {
  const de = lang === 'de';
  const base = de ? '/de/tutorial' : '/tutorial';
  const labels = TUT_STEP_LABELS[de ? 'de' : 'en'];
  return `<div class="tut-deeplinks" data-tutorial-links>
  <span class="eyebrow">${de ? 'Tutorial-Schritte' : 'Tutorial steps'}</span>
  <div class="tut-deeplinks__row">${ids.map((id) => `<a class="tut-deeplink" href="${base}#step-${id}"><span class="tut-deeplink__n" aria-hidden="true">${id}</span>${esc(labels[id])} <span class="arr" aria-hidden="true">→</span></a>`).join('')}</div>
</div>`;
}

export function chips(items, label = 'Copy', opts = {}) {
  return `<div class="chip-row">${items.map((t) => chip(t, label, opts)).join('')}</div>`;
}

export function linkArrow(href, label) {
  return `<a class="link-arrow" href="${href}">${esc(label)} <span class="arr" aria-hidden="true">→</span></a>`;
}

export function pixelSvg(pattern = []) {
  const colors = { '1': '#F2C4B4', '2': '#FF6A55', '3': '#C22A22', '4': '#FFF3E8' };
  let rects = '';
  for (let y = 0; y < 8; y++) {
    const row = (pattern[y] || '').padEnd(8, ' ').slice(0, 8);
    for (let x = 0; x < 8; x++) {
      const c = colors[row[x]];
      if (c) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${c}"/>`;
    }
  }
  return `<svg viewBox="0 0 8 8" aria-hidden="true" focusable="false" shape-rendering="crispEdges">${rects}</svg>`;
}

/* Legacy export kept for older callers: the live field is now one shared canvas on every page. */
export function liveBg() { return ''; }
export function refractDefs() { return ''; }
export function particles() { return ''; }
export function phoneDock() { return ''; }

/* Footer groups: three short headings, one line each, a few plain links. */
const FOOTER_GROUPS_DE = [
  { title: 'Nutzen', line: 'Starten, lesen und spielen.', links: [['Tutorial', '/tutorial'], ['Funktionen', '/features'], ['Befehle', '/commands'], ['Hub', '/hub'], ['Spielpakt', '/pacts']] },
  { title: 'Vertrauen', line: 'Nur Lesen, privat, klar.', links: [['Sicherheit & Datenschutz', '/privacy'], ['AGB', '/terms'], ['Barrierefreiheit', '/accessibility'], ['Was PULSE nie tut', '/what-pulse-never-does'], ['Impressum', '/imprint']] },
  { title: 'Über', line: 'Wer PULSE baut und was neu ist.', links: [['Über PULSE', '/about'], ['Status', '/status'], ['Änderungsprotokoll', '/changelog'], ['FAQ', '/faq'], ['GitHub', CONFIG.githubRepo]] },
];

export const EN_CHROME = {
  skip: 'Skip to main content',
  menu: 'Menu',
  inviteShort: 'Add to Discord',
  inviteCta: 'Add PULSE to Discord',
  primaryNav: NAV_LINKS.map((n) => [n.key, n.en]),
  footerBlurb: 'Read-only Roblox tracking for Discord, built like a living heartbeat. Your own numbers only. No password. No game actions. No emoji.',
  footerGroups: FOOTER_GROUPS,
  footerTutorial: ['New here? Start the tutorial', 'Eight steps to your open HUB.'],
  nextLabel: 'Next step',
  footerNote: 'No trackers. No external fonts. Example data is labelled.',
  footerCopy: `© 2026 PULSE · ${SITE_VERSION} · Built by sleepy-classic.`,
  notAffiliated: 'Not affiliated with Roblox or Discord.',
  themeLabel: 'Light',
  themeSwitchTo: 'Switch to light theme',
  themeSwitchBack: 'Switch to dark theme',
  progressLabel: 'Reading progress',
  backTop: 'Back to top',
  nextPage: 'Next page',
  langLabel: 'Language',
  langOther: 'Deutsch lesen',
  langSelf: 'English',
  beatLabel: 'Heartbeat',
  beatOn: 'Beat on',
  beatOff: 'Beat off',
};

export const DE_CHROME = {
  skip: 'Zum Hauptinhalt springen',
  menu: 'Menü',
  inviteShort: 'Zu Discord hinzufügen',
  inviteCta: 'Zu Discord hinzufügen',
  primaryNav: NAV_LINKS.map((n) => [n.key, n.de]),
  footerBlurb: 'Nur-Lese-Roblox-Tracker für Discord, gebaut wie ein lebendiger Herzschlag. Nur deine eigenen Zahlen. Kein Passwort. Keine Spielaktionen. Keine Emoji.',
  footerGroups: FOOTER_GROUPS_DE,
  footerTutorial: ['Neu hier? Starte das Tutorial', 'Acht Schritte bis zu deinem offenen HUB.'],
  nextLabel: 'Nächster Schritt',
  footerNote: 'Keine Tracker. Keine externen Schriften. Beispieldaten sind gekennzeichnet.',
  footerCopy: `© 2026 PULSE · ${SITE_VERSION} · Gebaut von sleepy-classic.`,
  notAffiliated: 'Nicht mit Roblox oder Discord verbunden.',
  themeLabel: 'Hell',
  themeSwitchTo: 'Zum hellen Design wechseln',
  themeSwitchBack: 'Zum dunklen Design wechseln',
  progressLabel: 'Lesefortschritt',
  backTop: 'Nach oben',
  nextPage: 'Nächste Seite',
  langLabel: 'Sprache',
  langOther: 'Auf Englisch lesen',
  langSelf: 'Deutsch',
  beatLabel: 'Herzschlag',
  beatOn: 'Takt an',
  beatOff: 'Takt aus',
};

/* Every page ends with two or three links to the next useful page. One ring, both languages. */
const NEXT_RING = ['index', 'tutorial', 'setup', 'hub', 'pacts', 'features', 'commands', 'game', 'charts', 'discover', 'playground', 'score', 'profile', 'profile-card', 'boards', 'what-you-share', 'share-cards', 'my-data', 'history', 'friends', 'quests', 'passport', 'search', 'creator', 'portal', 'privacy', 'terms', 'accessibility', 'what-pulse-never-does', 'imprint', 'compare', 'about', 'status', 'roadmap', 'changelog', 'faq', 'commands-demo', 'glass'];
const NEXT_ORDER = ['features', 'tutorial', 'setup', 'hub', 'pacts', 'game', 'commands', 'status'];
export function nextSteps(activeKey, lang = 'en') {
  const de = lang === 'de';
  let start = NEXT_RING.indexOf(activeKey);
  if (start < 0) start = NEXT_ORDER.indexOf(activeKey);
  if (start < 0) start = -1;
  const out = [];
  const seen = new Set([activeKey]);
  for (let i = 1; i <= NEXT_RING.length && out.length < 3; i++) {
    const key = NEXT_RING[(start + i + NEXT_RING.length) % NEXT_RING.length];
    if (seen.has(key)) continue;
    seen.add(key);
    if (de && !DE_TRANSLATED.has(key)) continue;
    const meta = de ? DE_PAGES.find((p) => p.key === key) : PAGES.find((p) => p.slug === key);
    if (!meta) continue;
    out.push([routeFor(key, lang), meta.short]);
  }
  return out;
}
function nextKey(activeKey, lang = 'en') {
  const de = lang === 'de';
  let start = NEXT_RING.indexOf(activeKey);
  if (start < 0) start = NEXT_ORDER.indexOf(activeKey);
  if (start < 0) start = -1;
  for (let i = 1; i <= NEXT_RING.length; i++) {
    const key = NEXT_RING[(start + i + NEXT_RING.length) % NEXT_RING.length];
    if (key === activeKey) continue;
    if (de && !DE_TRANSLATED.has(key)) continue;
    const meta = de ? DE_PAGES.find((p) => p.key === key) : PAGES.find((p) => p.slug === key);
    if (meta) return key;
  }
  return null;
}

export function nextPageCard(activeKey, lang = 'en') {
  const de = lang === 'de';
  const key = nextKey(activeKey, lang);
  const meta = key ? (de ? DE_PAGES.find((p) => p.key === key) : PAGES.find((p) => p.slug === key)) : null;
  if (!meta) return '';
  const lines = de ? OVERVIEW_LINES_DE : OVERVIEW_LINES;
  const line = (de && OVERVIEW_LINES_DE[key]) || OVERVIEW_LINES[key] || meta.short;
  return `<nav class="next-page" aria-label="${de ? 'Nächste Seite' : 'Next page'}" data-next-page>
  <a class="next-page__card glass lg-glow" href="${routeFor(key, lang)}">
    <span class="next-page__arrow" aria-hidden="true">→</span>
    <span class="next-page__ink"><span class="next-page__k">${de ? 'Nächste Seite' : 'Next page'}</span><b>${esc(meta.short)}</b><p>${esc(line)}</p></span>
    <span class="next-page__go" aria-hidden="true">→</span>
  </a>
</nav>`;
}

export function nextStepRow(activeKey, lang = 'en') {
  const de = lang === 'de';
  const items = nextSteps(activeKey, lang);
  if (!items.length) return '';
  return `<nav class="next-step" aria-label="${de ? 'Nächster Schritt' : 'Next step'}" data-next-step>
  <div class="wrap next-step__inner">
    <span class="next-step__label">${de ? 'Nächster Schritt' : 'Next step'}</span>
    <div class="next-step__links">${items.map(([href, label], i) => `<a class="next-step__card" href="${href}"><span class="next-step__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span>${esc(label)}</span><span class="arr" aria-hidden="true">→</span></a>`).join('')}</div>
  </div>
</nav>`;
}

export function head(meta, { lang = 'en', ogSlug = meta.slug, titleOverride, descOverride } = {}) {
  const pageLang = meta.lang || lang;
  const title = titleOverride || meta.title;
  const desc = descOverride || meta.desc;
  const canonicalPath = meta.path === '/' ? '/' : meta.path;
  const canonical = `${SITE_URL}${canonicalPath}`;
  const ogImage = `${SITE_URL}/assets/og/${ogSlug}.webp`;
  const noindex = meta.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">';
  const key = meta.key || meta.slug;
  let hreflang = '';
  if (DE_TRANSLATED.has(key)) {
    const enMeta = PAGES.find((p) => p.slug === key);
    const enUrl = `${SITE_URL}${key === 'index' ? '/' : (enMeta ? enMeta.path : `/${key}`)}`;
    const deUrl = `${SITE_URL}${routeFor(key, 'de')}`;
    hreflang = `<link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="de" href="${deUrl}"><link rel="alternate" hreflang="x-default" href="${enUrl}">`;
  }
  const ogAlt = (pageLang === 'de' ? 'PULSE-Vorschaukarte mit Beispieldaten: ' : 'PULSE preview card with example data: ') + (meta.ogSub || title);
  return `<!doctype html>
<html lang="${pageLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'">
<title>${esc(title)}</title>
<meta name="description" content="${att(desc)}">
${noindex}
<link rel="canonical" href="${canonical}">
${hreflang}
<meta name="theme-color" content="#080605">
<meta name="color-scheme" content="dark">
<meta name="author" content="sleepy-classic">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PULSE">
<meta property="og:locale" content="${pageLang === 'de' ? 'de_DE' : 'en_US'}">
<meta property="og:title" content="${att(title)}">
<meta property="og:description" content="${att(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:type" content="image/webp">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${att(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${att(title)}">
<meta name="twitter:description" content="${att(desc)}">
<meta name="twitter:image" content="${ogImage}">
<meta name="twitter:image:alt" content="${att(ogAlt)}">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/anybody-variable-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/familjen-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/pulse.css">
<script>document.documentElement.classList.add('js');try{if(localStorage.getItem('pulse-theme')==='light')document.documentElement.dataset.theme='light';if(/[?&]glass=off(?:&|$)/.test(location.search))document.documentElement.dataset.glass='off';}catch(e){}</script>
</head>`;
}

function brandMark() {
  return `<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" focusable="false"><path d="M2 17h7l3-9 5 18 4-12 2 3h7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
}

export function brand(lang = 'en') {
  return `<a class="brand" href="${lang === 'de' ? '/de/' : '/'}" aria-label="${lang === 'de' ? 'PULSE Startseite' : 'PULSE home'}">${brandMark()}<span>PULSE</span></a>`;
}

export function themeToggle(lang = 'en', cls = '') {
  const de = lang === 'de';
  const label = de ? 'Hell einschalten' : 'Switch to light';
  return `<button type="button" class="theme-toggle${cls ? ' ' + cls : ''}" data-theme-toggle aria-pressed="false" aria-label="${attr(de ? 'Zum hellen Design wechseln' : 'Switch to light theme')}"><span class="theme-toggle__glyph" aria-hidden="true">◐</span><span class="theme-toggle__label" data-theme-label>${label}</span></button>`;
}
function attr(v) { return String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

export function header(activeKey, { lang = 'en', chrome = EN_CHROME } = {}) {
  const linkFor = (key) => (lang === 'de' ? routeFor(key, 'de') : routeFor(key, 'en'));
  const navActive = activeKey === 'privacy' ? 'privacy' : activeKey;
  const links = chrome.primaryNav.map(([key, label]) => `<a href="${linkFor(key)}"${key === navActive ? ' aria-current="page"' : ''}>${esc(label)}</a>`).join('');
  const mobileLinks = chrome.primaryNav.map(([key, label]) => `<a href="${linkFor(key)}"${key === navActive ? ' aria-current="page"' : ''}>${esc(label)}</a>`).join('');
  const enHref = routeFor(activeKey, 'en');
  const deHref = DE_TRANSLATED.has(activeKey) ? routeFor(activeKey, 'de') : '/de/';
  const langSwitch = `<div class="lang-switch" role="group" aria-label="${att(chrome.langLabel || 'Language')}">
    <a href="${enHref}" hreflang="en" lang="en"${lang === 'en' ? ' aria-current="true"' : ''}>EN</a>
    <a href="${deHref}" hreflang="de" lang="de"${lang === 'de' ? ' aria-current="true"' : ''}>DE</a>
  </div>`;
  return `<header class="site-header lg lg-blur">
  <div class="wrap nav">
    ${brand(lang)}
    <nav class="nav-links" aria-label="${lang === 'de' ? 'Hauptnavigation' : 'Primary'}">${links}</nav>
    <div class="nav-actions">
      ${themeToggle(lang)}
      ${langSwitch}
      <span class="nav-cta"><span class="nav-cta__stack">${inviteButton(chrome.inviteShort, 'btn btn--primary btn--sm')}${trustNote(lang, 'trust-note--nav')}</span></span>
      <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="mobile-nav"><span class="menu-toggle__bars" aria-hidden="true"></span>${esc(chrome.menu)}</button>
    </div>
  </div>
  <nav class="mobile-nav" id="mobile-nav" aria-label="${lang === 'de' ? 'Mobile Navigation' : 'Mobile'}" hidden>
    ${mobileLinks}
    ${themeToggle(lang)}
    <div class="mobile-nav__lang">${langSwitch}</div>
    <div class="mobile-nav__cta"><span class="mobile-nav__stack">${inviteButton(chrome.inviteCta, 'btn btn--primary btn--sm')}${trustNote(lang, 'trust-note--nav')}</span></div>
  </nav>
</header>`;
}

export function footer({ lang = 'en', chrome = EN_CHROME, activeKey = 'index' } = {}) {
  const de = lang === 'de';
  const groups = chrome.footerGroups.map((g) => `<div class="footer-col"><h3>${esc(g.title)}</h3><p class="footer-col__line">${esc(g.line)}</p><ul>${g.links.map(([label, href]) => {
    const external = href.startsWith('http');
    let realHref = href;
    if (!external) {
      const [pathPart, hashPart] = href.split('#');
      const key = pathPart.replace(/^\//, '').replace(/\.html$/, '') || 'index';
      if (de && key === 'terms') realHref = '/de/agb';
      else if (de && key === 'privacy') realHref = '/de/datenschutz';
      else if (de && key === 'imprint') realHref = '/de/impressum';
      else if (de && key === 'about') realHref = '/de/about';
      else if (de && key === 'changelog') realHref = '/de/changelog';
      else if (de && key === 'faq') realHref = '/de/faq';
      else realHref = routeFor(key, lang) + (hashPart ? '#' + hashPart : '');
    }
    return `<li><a href="${realHref}"${external ? ' target="_blank" rel="noopener"' : ''}>${esc(label)}${external ? ' ↗' : ''}</a></li>`;
  }).join('')}</ul></div>`).join('');
  const otherHref = de ? routeFor(activeKey, 'en') : (DE_TRANSLATED.has(activeKey) ? routeFor(activeKey, 'de') : '/de/');
  const beat = beatToggle(lang, 'beat-toggle--footer');
  const tut = chrome.footerTutorial || EN_CHROME.footerTutorial;
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        ${brand(lang)}
        <p>${esc(chrome.footerBlurb)}</p>
        <a class="footer-tutorial glass" href="${de ? '/de/tutorial' : '/tutorial'}" data-footer-tutorial><span class="footer-tutorial__mark" aria-hidden="true">▸</span><span><b>${esc(tut[0])}</b><small>${esc(tut[1])}</small></span></a>
        <div class="tag-row"><span class="tag">${de ? 'Nur Lesen' : 'Read-only'}</span><span class="tag tag--ghost">PULSE ${SITE_VERSION.replace(/^v/, '')}</span></div>
        <div class="footer-beat"><span class="footer-beat__label">${esc(chrome.beatLabel)}</span>${beat}</div>
      </div>
      ${groups}
    </div>
    <div class="footer-help"><a class="help-link" href="${de ? '/de/tutorial#step-1' : '/tutorial#step-1'}" data-help-link>${de ? 'Hilfe' : 'Help'}</a></div>
    <div class="footer-bottom">
      <p>${esc(chrome.footerCopy)} ${esc(chrome.footerNote)}</p>
      <p class="footer-affiliate">${esc(chrome.notAffiliated || EN_CHROME.notAffiliated)}</p>
      <p>${esc(chrome.langSelf)} · <a href="${otherHref}" hreflang="${de ? 'en' : 'de'}" lang="${de ? 'en' : 'de'}">${esc(chrome.langOther)}</a></p>
    </div>
  </div>
</footer>`;
}

const ACCENTS = [
  { id: 'aqua', glyph: '◈', en: 'Aqua · Cards', de: 'Aqua · Karten' },
  { id: 'violet', glyph: '◆', en: 'Violet · Trust', de: 'Violett · Vertrauen' },
  { id: 'slate', glyph: '■', en: 'Slate · Tools', de: 'Schiefer · Werkzeuge' },
  { id: 'amber', glyph: '▲', en: 'Amber · Play', de: 'Bernstein · Spiel' },
];
export function accentFor(key = 'index') {
  let h = 0; const s = String(key);
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return ACCENTS[h % ACCENTS.length];
}
export function accentBar(key = 'index', lang = 'en') {
  const a = accentFor(key);
  return `<div class="wrap"><div class="page-accent" data-page-accent="${a.id}"><span class="page-accent__glyph" aria-hidden="true">${a.glyph}</span><span class="page-accent__word">${esc(lang === 'de' ? a.de : a.en)}</span></div></div>`;
}
const LONG_PAGES = new Set(['tutorial', 'features', 'changelog']);

export function layout(meta, { body, lang = 'en', activeKey = meta.key || meta.slug, chrome = null, scripts = ['pulse.js'], bodyClass = '', jsonLd = null, ogSlug = meta.slug, titleOverride, descOverride } = {}) {
  const pageChrome = chrome || (lang === 'de' ? DE_CHROME : EN_CHROME);
  const jsonLdTag = jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : '';
  const accent = accentFor(activeKey);
  const progress = LONG_PAGES.has(activeKey) ? `<div class="read-progress" data-read-progress aria-hidden="true"><span></span></div>` : '';
  const backTop = `<a class="back-top glass lg-glow" href="#main" data-back-top hidden><span class="arr" aria-hidden="true">↑</span><span>${esc(lang === 'de' ? 'Nach oben' : 'Back to top')}</span></a>`;
  return `${head(meta, { lang, ogSlug, titleOverride, descOverride })}
<body${bodyClass ? ` class="${bodyClass}"` : ''} data-lang="${lang}" data-accent="${accent.id}">
<canvas class="pulse-field" id="pulse-field" aria-hidden="true"></canvas>
<a class="skip-link" href="#main">${esc(pageChrome.skip)}</a>
${progress}
${header(activeKey, { lang, chrome: pageChrome })}
<main id="main">
${accentBar(activeKey, lang)}
${body}
${nextStepRow(activeKey, lang)}
${nextPageCard(activeKey, lang)}
</main>
${footer({ lang, chrome: pageChrome, activeKey })}
${backTop}
${scripts.map((s) => `<script src="/assets/js/${s}" defer></script>`).join('\n')}
${jsonLdTag}
</body>
</html>
`;
}

export function ctaSection(lang = 'en') {
  const de = lang === 'de';
  const setupHref = routeFor('setup', lang);
  return `<section class="neo-section" aria-labelledby="cta-title">
  <div class="wrap">
    <div class="neo-cta reveal-group">
      <span class="eyebrow">${de ? 'BEREIT, WENN DU ES BIST' : 'READY WHEN YOU ARE'}</span>
      <h2 id="cta-title">${de ? 'Deine nächste Sitzung zählt schon.' : 'Your next session is already counting.'}</h2>
      <p>${de ? 'Füge PULSE vor deinem nächsten Spiel hinzu. Sieh heute, deine Serie und deinen Pulse Score auf einer klaren Karte.' : 'Add PULSE before you play next. See today, your streak and your Pulse Score on one clear card.'}</p>
      <div class="neo-cta__actions">
        ${inviteButton(de ? 'Zu Discord hinzufügen' : 'Add PULSE to Discord', 'btn btn--primary btn--lg')}
        <a class="link-arrow" href="${setupHref}">${de ? 'Zur Einrichtung' : 'Open the setup guide'} <span class="arr" aria-hidden="true">→</span></a>
      </div>
      ${trustNote(lang, 'trust-note--cta')}
      <span class="neo-cta__stamp" aria-hidden="true">PULSE</span>
    </div>
  </div>
</section>`;
}

export function pageHero({ eyebrow, title, titleHtml, lead, extra = '', wide = false, mesh = true, crumbs = '', titleAttrs = '' }) {
  return `<section class="page-hero${mesh ? ' page-hero--mesh' : ''}${wide ? ' page-hero--wide' : ''}">
  <div class="wrap page-hero__inner">
    ${crumbs}
    <span class="eyebrow" hidden>${esc(eyebrow || '')}</span>
    <h1 class="page-title"${titleAttrs ? ' ' + titleAttrs : ''}>${titleHtml || esc(title)}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${extra}
    <div class="page-hero__pulse" aria-hidden="true"><span></span></div>
  </div>
</section>`;
}

export function crumbs(items) {
  return `<nav class="breadcrumbs" aria-label="${items.length && items[items.length - 1][0] === 'Start' ? 'Brotkrumen' : 'Breadcrumb'}">${items.map(([label, href], i) => i === items.length - 1 ? `<span aria-current="page">${esc(label)}</span>` : `<a href="${href}">${esc(label)}</a><span aria-hidden="true">›</span>`).join('')}</nav>`;
}
