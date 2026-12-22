import { CONFIG, SITE_URL, PAGES, DE_PAGES, FOOTER_GROUPS, SITE_VERSION, DE_TRANSLATED_KEYS } from './data.mjs';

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
  const items = de ? ['Kanäle sehen', 'Nachrichten senden', 'Embeds senden'] : ['See channels', 'Post messages', 'Send embeds'];
  const line = de ? 'Kein Administrator, kein Server verwalten, kein Kick.' : 'No Administrator, no Manage Server, no Kick.';
  return `<div class="invite-ask${cls ? ' ' + cls : ''}" role="group" aria-label="${att(title)}">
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

export const EN_CHROME = {
  skip: 'Skip to main content',
  menu: 'Menu',
  inviteShort: 'Add PULSE',
  inviteCta: 'Add PULSE to Discord',
  primaryNav: [
    ['hub', 'Hub'], ['portal', 'Portal'], ['friends', 'Friends'], ['quests', 'Quests'],
    ['passport', 'Passport'], ['search', 'Search'], ['creator', 'Creator'], ['game', 'Game'], ['charts', 'Charts'],
  ],
  footerBlurb: 'Read-only Roblox tracking for Discord, built like a living heartbeat. Your own numbers only. No password. No game actions. No emoji.',
  footerGroups: FOOTER_GROUPS,
  footerNote: 'No trackers. No external fonts. Example data is labelled.',
  footerCopy: `© 2026 PULSE · ${SITE_VERSION} · Built by sleepy-classic.`,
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
  inviteShort: 'PULSE hinzufügen',
  inviteCta: 'PULSE zu Discord hinzufügen',
  primaryNav: [
    ['hub', 'Hub'], ['portal', 'Portal'], ['friends', 'Freunde'], ['quests', 'Quests'],
    ['passport', 'Passport'], ['search', 'Suche'], ['creator', 'Creator'], ['game', 'Spiel'], ['charts', 'Charts'],
  ],
  footerBlurb: 'Nur-Lese-Roblox-Tracker für Discord, gebaut wie ein lebendiger Herzschlag. Nur deine eigenen Zahlen. Kein Passwort. Keine Spielaktionen. Keine Emoji.',
  footerGroups: [
    { title: 'Produkt', links: [['Hub', '/hub'], ['Portal', '/portal'], ['Freunde', '/friends'], ['Quests', '/quests'], ['Passport', '/passport'], ['Suche', '/search'], ['Creator', '/creator'], ['Spiel', '/game'], ['Charts', '/charts'], ['Spielpakt', '/pacts'], ['Funktionen', '/features'], ['Befehle', '/commands'], ['Deine erste Minute', '/first-minute'], ['Glas- und Tiefen-Demo', '/glass'], ['Profil', '/profile'], ['Profilkarte', '/profile-card'], ['Freunde und Boards', '/boards'], ['Verlauf', '/history'], ['Pulse Score', '/score'], ['Playground', '/playground']] },
    { title: 'Vertrauen', links: [['Wie PULSE anders ist', '/different'], ['Datenschutz', '/privacy'], ['Was du teilst', '/what-you-share'], ['Teilen-Bilder', '/share-cards'], ['Meine Daten', '/my-data'], ['Nur-Lese-Versprechen', '/privacy#promise'], ['Was PULSE nie tut', '/what-pulse-never-does'], ['Impressum', '/imprint'], ['AGB', '/terms'], ['Barrierefreiheit', '/accessibility'], ['Vergleich', '/compare'], ['Status', '/status'], ['Roadmap', '/roadmap']] },
    { title: 'Mehr', links: [['Einrichtung', '/setup'], ['Listung', '/listing'], ['Changelog', '/changelog'], ['FAQ', '/faq'], ['Über PULSE', '/about'], ['GitHub', CONFIG.githubRepo]] },
  ],
  footerNote: 'Keine Tracker. Keine externen Schriften. Beispieldaten sind gekennzeichnet.',
  footerCopy: `© 2026 PULSE · ${SITE_VERSION} · Gebaut von sleepy-classic.`,
  langLabel: 'Sprache',
  langOther: 'Auf Englisch lesen',
  langSelf: 'Deutsch',
  beatLabel: 'Herzschlag',
  beatOn: 'Takt an',
  beatOff: 'Takt aus',
};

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
${key === 'index' ? '<link rel="preload" as="image" href="/assets/img/hero-bg.webp" type="image/webp" fetchpriority="high">' : ''}
<link rel="stylesheet" href="/assets/css/pulse.css">
<script>document.documentElement.classList.add('js');</script>
</head>`;
}

function brandMark() {
  return `<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" focusable="false"><path d="M2 17h7l3-9 5 18 4-12 2 3h7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
}

export function brand(lang = 'en') {
  return `<a class="brand" href="${lang === 'de' ? '/de/' : '/'}" aria-label="${lang === 'de' ? 'PULSE Startseite' : 'PULSE home'}">${brandMark()}<span>PULSE</span></a>`;
}

export function header(activeKey, { lang = 'en', chrome = EN_CHROME } = {}) {
  const linkFor = (key) => (lang === 'de' ? routeFor(key, 'de') : routeFor(key, 'en'));
  const links = chrome.primaryNav.map(([key, label]) => `<a href="${linkFor(key)}"${key === activeKey ? ' aria-current="page"' : ''}>${esc(label)}</a>`).join('');
  const mobileLinks = chrome.primaryNav.map(([key, label]) => `<a href="${linkFor(key)}"${key === activeKey ? ' aria-current="page"' : ''}>${esc(label)}</a>`).join('');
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
      ${langSwitch}
      <span class="nav-cta"><span class="nav-cta__stack">${inviteButton(chrome.inviteShort, 'btn btn--primary btn--sm')}${trustNote(lang, 'trust-note--nav')}</span></span>
      <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="mobile-nav"><span class="menu-toggle__bars" aria-hidden="true"></span>${esc(chrome.menu)}</button>
    </div>
  </div>
  <nav class="mobile-nav" id="mobile-nav" aria-label="${lang === 'de' ? 'Mobile Navigation' : 'Mobile'}" hidden>
    ${mobileLinks}
    <div class="mobile-nav__lang">${langSwitch}</div>
    <div class="mobile-nav__cta"><span class="mobile-nav__stack">${inviteButton(chrome.inviteCta, 'btn btn--primary btn--sm')}${trustNote(lang, 'trust-note--nav')}</span></div>
  </nav>
</header>`;
}

export function footer({ lang = 'en', chrome = EN_CHROME, activeKey = 'index' } = {}) {
  const groups = chrome.footerGroups.map((g) => `<div class="footer-col"><h3>${esc(g.title)}</h3><ul>${g.links.map(([label, href]) => {
    const external = href.startsWith('http');
    let realHref = href;
    if (!external) {
      const [pathPart, hashPart] = href.split('#');
      const key = pathPart.replace(/^\//, '').replace(/\.html$/, '') || 'index';
      realHref = routeFor(key, lang) + (hashPart ? '#' + hashPart : '');
    }
    return `<li><a href="${realHref}"${external ? ' target="_blank" rel="noopener"' : ''}>${esc(label)}${external ? ' ↗' : ''}</a></li>`;
  }).join('')}</ul></div>`).join('');
  const otherHref = lang === 'de' ? routeFor(activeKey, 'en') : (DE_TRANSLATED.has(activeKey) ? routeFor(activeKey, 'de') : '/de/');
  const beat = beatToggle(lang, 'beat-toggle--footer');
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        ${brand(lang)}
        <p>${esc(chrome.footerBlurb)}</p>
        <div class="tag-row"><span class="tag">${lang === 'de' ? 'Nur Lesen' : 'Read-only'}</span><span class="tag tag--ghost">PULSE ${SITE_VERSION.replace(/^v/, '').replace(/\.\d+$/, '')}</span></div>
        <div class="footer-beat"><span class="footer-beat__label">${esc(chrome.beatLabel)}</span>${beat}</div>
      </div>
      ${groups}
    </div>
    <div class="footer-bottom">
      <p>${esc(chrome.footerCopy)} ${esc(chrome.footerNote)}</p>
      <p>${esc(chrome.langSelf)} · <a href="${otherHref}" hreflang="${lang === 'de' ? 'en' : 'de'}" lang="${lang === 'de' ? 'en' : 'de'}">${esc(chrome.langOther)}</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(meta, { body, lang = 'en', activeKey = meta.key || meta.slug, chrome = null, scripts = ['pulse.js'], bodyClass = '', jsonLd = null, ogSlug = meta.slug, titleOverride, descOverride } = {}) {
  const pageChrome = chrome || (lang === 'de' ? DE_CHROME : EN_CHROME);
  const jsonLdTag = jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : '';
  return `${head(meta, { lang, ogSlug, titleOverride, descOverride })}
<body${bodyClass ? ` class="${bodyClass}"` : ''} data-lang="${lang}">
<canvas class="pulse-field" id="pulse-field" aria-hidden="true"></canvas>
<a class="skip-link" href="#main">${esc(pageChrome.skip)}</a>
${header(activeKey, { lang, chrome: pageChrome })}
<main id="main">
${body}
</main>
${footer({ lang, chrome: pageChrome, activeKey })}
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
        ${inviteButton(de ? 'PULSE zu Discord hinzufügen' : 'Add PULSE to Discord', 'btn btn--primary btn--lg')}
        <a class="link-arrow" href="${setupHref}">${de ? 'Zur Einrichtung' : 'Open the setup guide'} <span class="arr" aria-hidden="true">→</span></a>
      </div>
      ${trustNote(lang, 'trust-note--cta')}
      <span class="neo-cta__stamp" aria-hidden="true">PULSE</span>
    </div>
  </div>
</section>`;
}

export function pageHero({ eyebrow, title, titleHtml, lead, extra = '', wide = false, mesh = true, crumbs = '' }) {
  return `<section class="page-hero${mesh ? ' page-hero--mesh' : ''}${wide ? ' page-hero--wide' : ''}">
  <div class="wrap page-hero__inner">
    ${crumbs}
    <span class="eyebrow" hidden>${esc(eyebrow || '')}</span>
    <h1 class="page-title">${titleHtml || esc(title)}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${extra}
    <div class="page-hero__pulse" aria-hidden="true"><span></span></div>
  </div>
</section>`;
}

export function crumbs(items) {
  return `<nav class="breadcrumbs" aria-label="${items.length && items[items.length - 1][0] === 'Start' ? 'Brotkrumen' : 'Breadcrumb'}">${items.map(([label, href], i) => i === items.length - 1 ? `<span aria-current="page">${esc(label)}</span>` : `<a href="${href}">${esc(label)}</a><span aria-hidden="true">›</span>`).join('')}</nav>`;
}
