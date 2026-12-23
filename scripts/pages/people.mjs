/* Profile card, friends and boards, what you share and share card gallery (kept in line with the live bot).
   One builder per page, English and German. Every number, name, avatar and card here is made-up example data
   and is labelled "Example data" / "Beispieldaten" on the page. All cards use the tinted card recipe (no new blur). */
import { statSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT_DIR, BOT_FACTS } from '../data.mjs';
import { layout, pageMeta, pageHero, crumbs, ctaSection, esc, linkArrow, inviteButton, trustNote, inviteAskBlock, chip, honestyLine } from '../ui.mjs';
import { DE_PAGES } from '../data.mjs';

const metaFor = (de, key) => (de ? DE_PAGES.find((p) => p.key === key) : pageMeta(key));

/* One fixed example member. Every value is made up. */
export const MEMBER = {
  name: 'ExamplePlayer', initials: 'EP', handle: 'exampleplayer',
  tagline: 'Evening builder. Tycoons first, then one quick obby.', taglineLen: 52, taglineMax: 60,
  level: 18, score: 77, hours: { en: '42 h 15 m', de: '42 h 15 m' },
  streak: 12, bestDay: { en: 'Sat 20 Dec · 3 h 10 m', de: 'Sa 20. Dez. · 3 h 10 m' },
  fav: 'Harbor Builder', firstDay: { en: '1 Nov 2026', de: '1. Nov. 2026' },
  bestHour: '20:00',
  badges: { en: ['First Hour', 'Seven-Day Streak', 'Long Session', 'Ten Hours', 'Game Explorer', 'Early Bird'], de: ['Erste Stunde', 'Sieben-Tage-Serie', 'Lange Sitzung', 'Zehn Stunden', 'Spiele-Entdecker', 'Früher Vogel'] },
  badgeGlyphs: ['✓', '▦', '▲', '●', '◊', '■'], more: 5,
};

/* Example friends. Only friends who turned sharing on appear. */
export const FRIEND_ROWS = [
  { name: { en: 'Example friend A', de: 'Beispiel-Freund A' }, initials: 'FA', line: { en: 'Headshot shown · streak shared · tagline shown', de: 'Headshot sichtbar · Serie geteilt · Tagline sichtbar' } },
  { name: { en: 'ExamplePlayer (you)', de: 'ExamplePlayer (du)' }, initials: 'EP', line: { en: 'Headshot shown · streak shared · tagline off', de: 'Headshot sichtbar · Serie geteilt · Tagline aus' } },
  { name: { en: 'Example friend B', de: 'Beispiel-Freund B' }, initials: 'FB', line: { en: 'Headshot hidden (initials placeholder) · streak shared', de: 'Headshot verborgen (Initialen-Platzhalter) · Serie geteilt' } },
];

/* One board: one metric, one window. Every rank carries its own change against last week. */
export const BOARD_ROWS = [
  { rank: 1, name: { en: 'Example friend A', de: 'Beispiel-Freund A' }, value: 7, change: { en: '+2 days vs last week', de: '+2 Tage gegen letzte Woche' }, dir: 'up' },
  { rank: 2, name: { en: 'ExamplePlayer (you)', de: 'ExamplePlayer (du)' }, value: 5, change: { en: '+1 day vs last week', de: '+1 Tag gegen letzte Woche' }, dir: 'up' },
  { rank: 3, name: { en: 'Example friend B', de: 'Beispiel-Freund B' }, value: 4, change: { en: '−1 day vs last week', de: '−1 Tag gegen letzte Woche' }, dir: 'down' },
];

export const SWITCHES = [
  {
    id: 'headshot', name: { en: 'Show headshot', de: 'Headshot zeigen' }, state: { en: 'On', de: 'An' }, on: true, defaultOn: true,
    what: { en: 'Your Roblox headshot (420 × 420) and full-body avatar. When it is off, or while an image is pending, a drawn initials placeholder in PULSE colours shows.', de: 'Dein Roblox-Headshot (420 × 420) und Ganzkörper-Avatar. Ist er aus oder lädt ein Bild noch, erscheint ein gezeichneter Initialen-Platzhalter in PULSE-Farben.' },
    who: { en: 'Members who can see your profile card', de: 'Mitglieder, die deine Profilkarte sehen können' },
  },
  {
    id: 'streak', name: { en: 'Show streak to the server', de: 'Serie an den Server zeigen' }, state: { en: 'Off', de: 'Aus' }, on: false, defaultOn: false,
    what: { en: 'Your current streak, including the streak part of your banner. When it is off, no streak number leaves your own card.', de: 'Deine aktuelle Serie, auch der Serienteil deines Banners. Ist er aus, verlässt keine Serienzahl deine eigene Karte.' },
    who: { en: 'The server: lists, boards and compare', de: 'Der Server: Listen, Boards und Vergleich' },
  },
  {
    id: 'tagline', name: { en: 'Show tagline', de: 'Tagline zeigen' }, state: { en: 'Off', de: 'Aus' }, on: false, defaultOn: false,
    what: { en: 'Your tagline of up to 60 characters. When it is off, other members do not see it.', de: 'Deine Tagline bis 60 Zeichen. Ist sie aus, sehen andere Mitglieder sie nicht.' },
    who: { en: 'Members who open your profile card', de: 'Mitglieder, die deine Profilkarte öffnen' },
  },
];

export const RULES = {
  en: [
    ['Private by default', 'No member appears in any list, board or compare until they turn sharing on.'],
    ['One switch per shared thing', 'There are three switches and no master switch. Each one controls exactly one thing.'],
    ['Members opt in, or they are not there', 'A board never shows a member who did not opt in, not even as an empty row or a count.'],
    ['A rank always carries a change', 'Every rank shows that member’s own change against last week beside it. Never a rank alone.'],
    ['One metric, one window', 'A board shows one metric over one window, such as days tracked, last 7 days. Never several metrics at once.'],
    ['Leaving takes one press', 'Leave a board with one press, no reason asked. It takes effect at once.'],
    ['No one else on a public page', 'A public page never shows another member’s name, avatar or numbers.'],
    ['No inferring hidden numbers', 'A hidden number is never inferable by arithmetic from shown numbers.'],
  ],
  de: [
    ['Standardmäßig privat', 'Kein Mitglied erscheint in einer Liste, einem Board oder einem Vergleich, bis es das Teilen einschaltet.'],
    ['Ein Schalter pro geteilter Sache', 'Es gibt drei Schalter und keinen Hauptschalter. Jeder steuert genau eine Sache.'],
    ['Ohne Zustimmung kein Platz', 'Ein Board zeigt kein Mitglied, das nicht zugestimmt hat, nicht einmal als leere Zeile oder in einer Zahl.'],
    ['Ein Rang trägt immer eine Änderung', 'Jeder Rang zeigt daneben die eigene Änderung des Mitglieds gegen letzte Woche. Nie einen Rang allein.'],
    ['Ein Wert, ein Zeitfenster', 'Ein Board zeigt einen Wert über ein Zeitfenster, etwa verfolgte Tage, letzte 7 Tage. Nie mehrere Werte gleichzeitig.'],
    ['Verlassen mit einem Druck', 'Ein Board verlässt du mit einem Druck, ohne Begründung. Es wirkt sofort.'],
    ['Niemand sonst auf einer öffentlichen Seite', 'Eine öffentliche Seite zeigt nie Name, Avatar oder Zahlen eines anderen Mitglieds.'],
    ['Verborgene Zahlen bleiben verborgen', 'Eine verborgene Zahl lässt sich nie durch Rechnen aus gezeigten Zahlen ableiten.'],
  ],
};

/* Drawn example headshot. No photo, no real Roblox account; the bot loads its own from Roblox thumbnails. */
function portraitSvg(lang) {
  return `<svg viewBox="0 0 420 420" role="img" aria-label="${esc(lang === 'de' ? 'Gezeichneter Beispiel-Headshot: blockige Figur in Blautönen. Beispieldaten.' : 'Drawn example headshot: a blocky figure in PULSE blues. Example data.')}" focusable="false">
    <rect width="420" height="420" fill="var(--bg)"/>
    <circle cx="330" cy="86" r="120" fill="var(--surface)" opacity=".8"/>
    <circle cx="70" cy="360" r="130" fill="var(--surface)" opacity=".9"/>
    <rect x="64" y="286" width="292" height="134" rx="40" fill="var(--accent-deep)"/>
    <rect x="64" y="286" width="292" height="134" rx="40" fill="none" stroke="var(--accent-bright)" stroke-opacity=".5" stroke-width="4"/>
    <rect x="150" y="300" width="120" height="120" rx="26" fill="var(--surface)"/>
    <rect x="122" y="84" width="176" height="176" rx="34" fill="var(--fg-2)"/>
    <rect x="122" y="84" width="176" height="72" rx="34" fill="var(--surface)"/>
    <rect x="112" y="140" width="196" height="38" rx="16" fill="var(--surface)"/>
    <rect x="112" y="140" width="196" height="14" rx="7" fill="var(--accent-deep)"/>
    <rect x="158" y="176" width="30" height="34" rx="9" fill="var(--bg)"/>
    <rect x="232" y="176" width="30" height="34" rx="9" fill="var(--bg)"/>
    <rect x="166" y="184" width="10" height="10" rx="3" fill="var(--fg)"/>
    <rect x="240" y="184" width="10" height="10" rx="3" fill="var(--fg)"/>
    <rect x="180" y="226" width="60" height="14" rx="7" fill="var(--accent-bright)"/>
    <circle cx="340" cy="330" r="34" fill="var(--accent-bright)" opacity=".28"/>
    <circle cx="340" cy="330" r="18" fill="var(--accent-bright)" opacity=".6"/>
  </svg>`;
}

/* Drawn example full-body avatar. */
function fullBodySvg(lang) {
  return `<svg viewBox="0 0 200 420" role="img" aria-label="${esc(lang === 'de' ? 'Gezeichneter Beispiel-Ganzkörper-Avatar: blockige Figur in Blautönen. Beispieldaten.' : 'Drawn example full-body avatar: a blocky figure in PULSE blues. Example data.')}" focusable="false">
    <rect x="40" y="16" width="120" height="104" rx="24" fill="var(--fg-2)"/>
    <rect x="40" y="16" width="120" height="46" rx="24" fill="var(--surface)"/>
    <rect x="34" y="50" width="132" height="24" rx="10" fill="var(--surface)"/>
    <rect x="64" y="86" width="16" height="18" rx="5" fill="var(--bg)"/>
    <rect x="120" y="86" width="16" height="18" rx="5" fill="var(--bg)"/>
    <rect x="76" y="108" width="48" height="8" rx="4" fill="var(--accent-bright)"/>
    <rect x="52" y="128" width="96" height="120" rx="18" fill="var(--accent-deep)"/>
    <rect x="68" y="146" width="64" height="50" rx="12" fill="var(--accent-bright)"/>
    <rect x="80" y="162" width="40" height="18" rx="6" fill="var(--surface)"/>
    <rect x="16" y="134" width="32" height="108" rx="14" fill="var(--accent-deep)"/>
    <rect x="152" y="134" width="32" height="108" rx="14" fill="var(--accent-deep)"/>
    <rect x="16" y="230" width="32" height="28" rx="12" fill="var(--fg-2)"/>
    <rect x="152" y="230" width="32" height="28" rx="12" fill="var(--fg-2)"/>
    <rect x="56" y="252" width="40" height="140" rx="14" fill="var(--surface)"/>
    <rect x="104" y="252" width="40" height="140" rx="14" fill="var(--surface)"/>
    <rect x="52" y="380" width="46" height="26" rx="10" fill="var(--accent-bright)"/>
    <rect x="102" y="380" width="46" height="26" rx="10" fill="var(--accent-bright)"/>
  </svg>`;
}

function initials(cls = '') {
  return `<span class="pc-initials${cls ? ' ' + cls : ''}" aria-hidden="true">${MEMBER.initials}</span>`;
}

function badgeStrip(lang) {
  const de = lang === 'de';
  const names = de ? MEMBER.badges.de : MEMBER.badges.en;
  return `<div class="pc-badges" role="list" aria-label="${de ? 'Abzeichen-Leiste: bis zu sechs gezeichnete Abzeichen plus weitere' : 'Badge strip: up to six drawn badges plus more'}">
    ${MEMBER.badgeGlyphs.map((g, i) => `<span class="pc-badge" role="listitem" title="${esc(names[i])}"><span aria-hidden="true">${g}</span><span class="pc-sr">${esc(names[i])}</span></span>`).join('')}
    <span class="pc-badge pc-badge--more" role="listitem">+${MEMBER.more} ${de ? 'mehr' : 'more'}<span class="pc-sr"> (${MEMBER.badgeGlyphs.length + MEMBER.more} ${de ? 'Abzeichen insgesamt' : 'badges in total'})</span></span>
  </div>`;
}

function numCells(lang) {
  const de = lang === 'de';
  const rows = [
    [de ? 'Level' : 'Level', String(MEMBER.level)],
    [de ? 'PULSE Score' : 'PULSE score', String(MEMBER.score)],
    [de ? 'Spielzeit gesamt' : 'All-time hours', de ? MEMBER.hours.de : MEMBER.hours.en],
    [de ? 'Aktuelle Serie' : 'Current streak', `${MEMBER.streak} ${de ? 'Tage' : 'days'}`],
    [de ? 'Bester Tag' : 'Best day', de ? MEMBER.bestDay.de : MEMBER.bestDay.en],
    [de ? 'Lieblingsspiel' : 'Favourite game', MEMBER.fav],
    [de ? 'Erster verfolgter Tag' : 'First tracked day', de ? MEMBER.firstDay.de : MEMBER.firstDay.en],
  ];
  return `<dl class="pc-nums">${rows.map(([k, v]) => `<div class="pc-num"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
}

function bannerMarkup(lang) {
  const de = lang === 'de';
  return `<div class="pc-banner" aria-label="${esc(de ? 'Banner, gezeichnet aus Level, Serie und bester Stunde: Level 18, 12 Tage Serie, beste Stunde 20:00. Beispieldaten.' : 'Banner drawn from level, streak and best hour: level 18, 12-day streak, best hour 20:00. Example data.')}" role="img">
    <span class="pc-banner__orb pc-banner__orb--a" aria-hidden="true"></span>
    <span class="pc-banner__orb pc-banner__orb--b" aria-hidden="true"></span>
    <span class="pc-banner__marks" aria-hidden="true"><i>LV ${MEMBER.level}</i><i>${MEMBER.streak} ${de ? 'TAGE' : 'DAYS'}</i><i>${MEMBER.bestHour} ${de ? 'BESTE STUNDE' : 'BEST HOUR'}</i></span>
  </div>`;
}

function thumbZone(lang, cls = '') {
  const de = lang === 'de';
  return `<div class="pc-thumb-zone${cls ? ' ' + cls : ''}">${inviteButton(de ? 'PULSE hinzufügen' : 'Add PULSE', 'btn btn--primary lg lg-glow pc-invite-btn')}</div>`;
}

/* ---------------------------------------------------------------- */
/* 1. PROFILE CARD                                                   */
/* ---------------------------------------------------------------- */
export function profileCardPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor(de, 'profile-card');
  const base = de ? '/de' : '';
  const L = (en, g) => (de ? g : en);
  const depths = [
    ['rest', L('Rest', 'Ruhe'), L('A card sitting still on the page. Contact shadow at 1 px, ambient shadow at 4 px.', 'Eine Karte, die still auf der Seite liegt. Kontaktschatten bei 1 px, Umgebungsschatten bei 4 px.')],
    ['hover', L('Hover', 'Hover'), L('The shadow grows and the raised surface turns a little lighter.', 'Der Schatten wächst und die gehobene Fläche wird etwas heller.')],
    ['popover', L('Popover', 'Popover'), L('Floats over content: a small preview or menu.', 'Schwebt über dem Inhalt: eine kleine Vorschau oder ein Menü.')],
    ['modal', L('Modal', 'Modal'), L('The highest lift: the card opened at full size.', 'Die höchste Ebene: die Karte in voller Größe geöffnet.')],
    ['toast', L('Toast', 'Toast'), L('A quick notice built from the same card, with a soft, wide shadow.', 'Ein kurzer Hinweis aus derselben Karte, mit weichem, breitem Schatten.')],
  ];
  const cardAria = L('Example PULSE profile card for ExamplePlayer: drawn headshot, banner from level, streak and best hour, six badges plus +5 more, seven numbers and a 60 character tagline. Example data.', 'Beispiel-PULSE-Profilkarte für ExamplePlayer: gezeichneter Headshot, Banner aus Level, Serie und bester Stunde, sechs Abzeichen plus +5 mehr, sieben Zahlen und eine Tagline bis 60 Zeichen. Beispieldaten.');
  const body = `
${pageHero({
  eyebrow: L(`Profile card · PULSE ${BOT_FACTS.version}`, `Profilkarte · PULSE ${BOT_FACTS.version}`),
  title: L('Your whole profile in one card.', 'Dein ganzes Profil auf einer Karte.'),
  lead: L('This is what one member’s PULSE profile looks like: a real Roblox headshot, the full-body avatar beside the numbers, a banner drawn from level, streak and best hour, a strip of up to six drawn badges plus “+N more”, a 60 character tagline and five depth levels of the same card. Every name and number on this page is made up example data.', 'So sieht das PULSE-Profil eines Mitglieds aus: ein echter Roblox-Headshot, der Ganzkörper-Avatar neben den Zahlen, ein Banner aus Level, Serie und bester Stunde, eine Leiste mit bis zu sechs gezeichneten Abzeichen plus „+N mehr“, eine Tagline bis 60 Zeichen und fünf Tiefen-Ebenen derselben Karte. Jeder Name und jede Zahl auf dieser Seite sind erfundene Beispieldaten.'),
  crumbs: crumbs([[L('Home', 'Start'), base + '/'], [L('Profile card', 'Profilkarte'), base + '/profile-card']]),
  extra: `<div class="tag-row"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><span class="tag tag--ghost">${L(`Bot ${BOT_FACTS.version}`, `Bot ${BOT_FACTS.version}`)}</span><span class="tag tag--ghost">${L('Read only', 'Nur Lesen')}</span></div>${thumbZone(lang)}${trustNote(lang)}`,
})}
<section class="section section--tight" aria-label="${L('On this page', 'Auf dieser Seite')}">
  <div class="wrap"><nav class="mini-toc" aria-label="${L('On this page', 'Auf dieser Seite')}">
    <a href="#card">${L('The card', 'Die Karte')}</a><a href="#states">${L('Image states', 'Bild-Zustände')}</a><a href="#depths">${L('Five depth levels', 'Fünf Tiefen-Ebenen')}</a><a href="#invite">${L('Add PULSE', 'PULSE hinzufügen')}</a>
  </nav></div>
</section>

<section class="section anchor-section" id="card" aria-labelledby="pc-card-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('The card', 'Die Karte')}</span>
      <h2 id="pc-card-h">${L('One card. Seven numbers. One tagline.', 'Eine Karte. Sieben Zahlen. Eine Tagline.')}</h2>
      <p class="lead">${L('“/profile” shows one member’s own card. The headshot is 420 × 420 px and comes only from Roblox thumbnails. The banner is drawn from the member’s own level, streak and best hour. The badge strip shows up to six drawn glyphs and then “+N more”. The tagline holds up to 60 characters; this one has 52.', '„/profile“ zeigt die eigene Karte eines Mitglieds. Der Headshot ist 420 × 420 px groß und kommt nur aus Roblox-Thumbnails. Das Banner wird aus Level, Serie und bester Stunde des Mitglieds gezeichnet. Die Abzeichen-Leiste zeigt bis zu sechs gezeichnete Symbole und dann „+N mehr“. Die Tagline hält bis 60 Zeichen; diese hat 52.')}</p>
    </div>
    <div class="pc-card-grid">
      <article class="pc-card lg-tint lg-glow" aria-label="${esc(cardAria)}">
        ${bannerMarkup(lang)}
        <div class="pc-head">
          <figure class="pc-shot">
            <div class="pc-shot__frame">${portraitSvg(lang)}</div>
            <figcaption>${L('Headshot · 420 × 420 · drawn example', 'Headshot · 420 × 420 · gezeichnetes Beispiel')}</figcaption>
          </figure>
          <div class="pc-id">
            <span class="pc-kicker"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">■</span>${L('PULSE PROFILE', 'PULSE-PROFIL')}</span>
            <h3 class="pc-name">${esc(MEMBER.name)}</h3>
            <span class="pc-handle">@${esc(MEMBER.handle)}</span>
            <p class="pc-tagline">“${esc(MEMBER.tagline)}” <span class="pc-tagline__len">${MEMBER.taglineLen} / ${MEMBER.taglineMax}</span></p>
            <div class="pc-badges-label">${L('Badge strip', 'Abzeichen-Leiste')}</div>
            ${badgeStrip(lang)}
          </div>
        </div>
        <div class="pc-body">
          <figure class="pc-fullbody">
            <div class="pc-fullbody__frame">${fullBodySvg(lang)}</div>
            <figcaption>${L('Full-body avatar · drawn example', 'Ganzkörper-Avatar · gezeichnetes Beispiel')}</figcaption>
          </figure>
          ${numCells(lang)}
        </div>
        <div class="pc-foot"><span><span class="example-tag">${L('Example data', 'Beispieldaten')}</span> ${L('Made-up member · no real Roblox account', 'Erfundenes Mitglied · kein echtes Roblox-Konto')}</span><b>${L('Read only.', 'Nur Lesen.')}</b></div>
        ${honestyLine()}
      </article>
      <aside class="pc-side">
        <article class="info-card">
          <span class="eyebrow">${L('What is on the card', 'Was auf der Karte steht')}</span>
          <ul class="clean-list clean-list--arrow mt-12">
            <li><b>${L('Headshot, 420 × 420 px.', 'Headshot, 420 × 420 px.')}</b> ${L('From Roblox thumbnails only.', 'Nur aus Roblox-Thumbnails.')}</li>
            <li><b>${L('Full-body avatar beside the numbers.', 'Ganzkörper-Avatar neben den Zahlen.')}</b> ${L('Also from Roblox thumbnails only.', 'Ebenfalls nur aus Roblox-Thumbnails.')}</li>
            <li><b>${L('Banner from your own numbers.', 'Banner aus deinen eigenen Zahlen.')}</b> ${L('Level, streak and best hour, in this example 18, 12 days and 20:00.', 'Level, Serie und beste Stunde, im Beispiel 18, 12 Tage und 20:00.')}</li>
            <li><b>${L('Badge strip.', 'Abzeichen-Leiste.')}</b> ${L('Up to six drawn glyphs, then “+N more”. Six plus “+5 more” here.', 'Bis zu sechs gezeichnete Symbole, dann „+N mehr“. Hier sechs plus „+5 mehr“.')}</li>
            <li><b>${L('Seven numbers.', 'Sieben Zahlen.')}</b> ${L('Level, PULSE score, all-time hours, current streak, best day, favourite game and first tracked day.', 'Level, PULSE Score, Spielzeit gesamt, aktuelle Serie, bester Tag, Lieblingsspiel und erster verfolgter Tag.')}</li>
            <li><b>${L('Tagline, up to 60 characters.', 'Tagline, bis 60 Zeichen.')}</b> ${L('Plain text, shown when the tagline switch is on.', 'Reiner Text, sichtbar, wenn der Tagline-Schalter an ist.')}</li>
          </ul>
        </article>
        <article class="info-card">
          <span class="eyebrow">${L('Share', 'Teilen')}</span>
          <p>${L('Share makes two PNGs only when pressed: 1200 × 630 and 1080 × 1350. Both stay under 900 KB and both end with the footer “Your numbers only.”.', 'Teilen erzeugt zwei PNGs nur auf Knopfdruck: 1200 × 630 und 1080 × 1350. Beide bleiben unter 900 KB und beide enden mit der Fußzeile „Your numbers only.“.')}</p>
          <div class="mt-12">${linkArrow(base + '/share-cards', L('See both share cards', 'Beide Teilen-Bilder ansehen'))}</div>
          <div>${linkArrow(base + '/what-you-share', L('What you share', 'Was du teilst'))}</div>
        </article>
      </aside>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="states" aria-labelledby="pc-states-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Image states', 'Bild-Zustände')}</span>
      <h2 id="pc-states-h">${L('When an image is pending or hidden.', 'Wenn ein Bild lädt oder verborgen ist.')}</h2>
      <p class="lead">${L('Images come only from Roblox thumbnails. There is a drawn initials placeholder in PULSE colours when an image is pending or hidden. It never shows a broken image and never guesses a picture.', 'Bilder kommen nur aus Roblox-Thumbnails. Es gibt einen gezeichneten Initialen-Platzhalter in PULSE-Farben, wenn ein Bild lädt oder verborgen ist. Nie erscheint ein kaputtes Bild, und nie wird ein Bild geraten.')}</p>
    </div>
    <div class="pc-state-grid">
      <article class="pc-state lg-tint">
        <div class="pc-state__media"><div class="pc-shot__frame pc-shot__frame--sm">${portraitSvg(lang)}</div></div>
        <h3>${L('Loaded', 'Geladen')}</h3>
        <p>${L('Headshot and avatar returned by Roblox thumbnails.', 'Headshot und Avatar von Roblox-Thumbnails geliefert.')}</p>
        <span class="example-tag">${L('Example data', 'Beispieldaten')}</span>
      </article>
      <article class="pc-state lg-tint">
        <div class="pc-state__media">${initials('pc-initials--lg')}</div>
        <h3>${L('Pending', 'Lädt')}</h3>
        <p>${L('While an image loads, the card shows the member’s initials “EP” on a PULSE gradient.', 'Solange ein Bild lädt, zeigt die Karte die Initialen „EP“ auf einem PULSE-Verlauf.')}</p>
        <span class="example-tag">${L('Example data', 'Beispieldaten')}</span>
      </article>
      <article class="pc-state lg-tint">
        <div class="pc-state__media">${initials('pc-initials--lg')}</div>
        <h3>${L('Hidden', 'Verborgen')}</h3>
        <p>${L('When “Show headshot” is off, the same placeholder shows. No thumbnail is requested or shown.', 'Ist „Headshot zeigen“ aus, erscheint derselbe Platzhalter. Kein Thumbnail wird angefragt oder gezeigt.')}</p>
        <span class="example-tag">${L('Example data', 'Beispieldaten')}</span>
      </article>
    </div>
  </div>
</section>

<section class="section anchor-section" id="depths" aria-labelledby="pc-depths-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Five depth levels', 'Fünf Tiefen-Ebenen')}</span>
      <h2 id="pc-depths-h">${L('The same card, five depth levels.', 'Dieselbe Karte, fünf Tiefen-Ebenen.')}</h2>
      <p class="lead">${L('Every raised surface uses one of five fixed shadow pairs. Here is the same profile card compact at each level: rest, hover, popover, modal and toast.', 'Jede gehobene Fläche nutzt eines von fünf festen Schattenpaaren. Hier ist dieselbe Profilkarte kompakt auf jeder Ebene: Ruhe, Hover, Popover, Modal und Toast.')}</p>
    </div>
    <div class="pc-depths">
      ${depths.map(([id, name, line]) => `<article class="pc-depth pc-depth--${id}" data-depth="${id}">
        <div class="pc-mini">
          <span class="pc-mini__shot">${initials('pc-initials--sm')}</span>
          <div class="pc-mini__body">
            <b>${esc(MEMBER.name)}</b>
            <span>LV ${MEMBER.level} · ${MEMBER.score} · ${MEMBER.streak} ${L('d', 'T')}</span>
            <span class="pc-mini__badges" aria-hidden="true">✓ ▦ ▲ ● ◊ ■ +${MEMBER.more}</span>
          </div>
        </div>
        ${honestyLine('honesty-line--mini')}
        <div class="pc-depth__label"><span class="demo-depth__tag mono">--depth-${id}</span><h3>${esc(name)}</h3><p>${esc(line)}</p></div>
      </article>`).join('\n      ')}
    </div>
    <p class="small muted mt-12">${L('The example card in each row is the same card at every level. Example data.', 'Die Beispielkarte in jeder Zeile ist dieselbe Karte auf jeder Ebene. Beispieldaten.')}</p>
  </div>
</section>

<section class="section section--deep anchor-section" id="invite" aria-labelledby="pc-invite-h">
  <div class="wrap">
    <div class="pc-invite lg-tint">
      <span class="eyebrow">${L('One action', 'Eine Aktion')}</span>
      <h2 id="pc-invite-h">${L('Add PULSE to your server.', 'Füge PULSE zu deinem Server hinzu.')}</h2>
      <p>${L('One primary action on this page: the Add button. On a phone it sits in your thumb zone just above the bottom dock. After you add PULSE, run /profile in Discord to see your own card.', 'Eine Hauptaktion auf dieser Seite: der Hinzufügen-Knopf. Auf dem Handy liegt er in der Daumenzone direkt über der unteren Leiste. Nach dem Hinzufügen öffnest du mit /profile deine eigene Karte in Discord.')}</p>
      ${inviteAskBlock(lang)}
      ${trustNote(lang, 'trust-note--cta')}
      <div class="pc-invite__chips">${chip('/profile')}</div>
    </div>
  </div>
</section>
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'profile-card' });
}

/* ---------------------------------------------------------------- */
/* 2. FRIENDS AND BOARDS                                             */
/* ---------------------------------------------------------------- */
export function boardsPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor(de, 'boards');
  const base = de ? '/de' : '';
  const L = (en, g) => (de ? g : en);
  const rules = RULES[de ? 'de' : 'en'];
  const body = `
${pageHero({
  eyebrow: L(`Friends and boards · PULSE ${BOT_FACTS.version}`, `Freunde und Boards · PULSE ${BOT_FACTS.version}`),
  title: L('Nothing is shared until the member turns it on.', 'Nichts wird geteilt, bis das Mitglied es einschaltet.'),
  lead: L('Friends, boards and compare are private by default. No member appears in any list, board or compare until they opt in. This page shows drawn example mocks: the friends list, one board of one metric over one window, a compare row written in words and the leave button that asks no reason.', 'Freunde, Boards und Vergleich sind standardmäßig privat. Kein Mitglied erscheint in einer Liste, einem Board oder einem Vergleich, bis es zustimmt. Diese Seite zeigt gezeichnete Beispiel-Mocks: die Freundesliste, ein Board mit einem Wert über ein Zeitfenster, eine Vergleichszeile in Worten und den Verlassen-Knopf ohne Begründung.'),
  crumbs: crumbs([[L('Home', 'Start'), base + '/'], [L('Friends and boards', 'Freunde und Boards'), base + '/boards']]),
  extra: `<div class="tag-row"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><span class="tag tag--ghost">${L('Private by default', 'Standardmäßig privat')}</span><span class="tag tag--ghost">${L('One metric · one window', 'Ein Wert · ein Zeitfenster')}</span></div>`,
})}
<section class="section section--tight" aria-label="${L('On this page', 'Auf dieser Seite')}">
  <div class="wrap"><nav class="mini-toc" aria-label="${L('On this page', 'Auf dieser Seite')}">
    <a href="#friends">${L('Friends list', 'Freundesliste')}</a><a href="#board">${L('One board', 'Ein Board')}</a><a href="#compare">${L('Compare and leave', 'Vergleich und Verlassen')}</a><a href="#rules">${L('The rules', 'Die Regeln')}</a>
  </nav></div>
</section>

<section class="section anchor-section" id="friends" aria-labelledby="bd-friends-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Friends list', 'Freundesliste')}</span>
      <h2 id="bd-friends-h">${L('Only friends who turned sharing on.', 'Nur Freunde, die das Teilen eingeschaltet haben.')}</h2>
      <p class="lead">${L('A member who did not opt in is not listed here, not as an empty row and not in a count. A hidden headshot shows the drawn initials placeholder.', 'Ein Mitglied, das nicht zugestimmt hat, steht hier nicht, nicht als leere Zeile und nicht in einer Zahl. Ein verborgener Headshot zeigt den gezeichneten Initialen-Platzhalter.')}</p>
    </div>
    <div class="pc-mock lg-tint" role="group" aria-label="${L('Example friends list, made-up members. Example data.', 'Beispiel-Freundesliste, erfundene Mitglieder. Beispieldaten.')}">
      <div class="pc-mock__head">
        <span class="pc-kicker"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●●</span>${L('FRIENDS', 'FREUNDE')}</span>
        <span class="example-tag">${L('Example data', 'Beispieldaten')}</span>
      </div>
      <h3 class="pc-mock__title">${L('Friends list', 'Freundesliste')}</h3>
      <ul class="pc-friends">
        ${FRIEND_ROWS.map((f, i) => `<li class="pc-friend">
          <span class="pc-friend__shot">${initials('pc-initials--sm')}</span>
          <div class="pc-friend__body"><b>${esc(de ? f.name.de : f.name.en)}</b><span>${esc(de ? f.line.de : f.line.en)}</span></div>
          <span class="tag tag--ghost">${i === 2 ? L('Headshot hidden', 'Headshot verborgen') : L('Opted in', 'Zugestimmt')}</span>
        </li>`).join('\n        ')}
      </ul>
      <div class="pc-mock__foot"><span>${L('Example data · only opted-in friends appear', 'Beispieldaten · nur zugestimmte Freunde erscheinen')}</span><b>${L('Read only.', 'Nur Lesen.')}</b></div>
    </div>
    <p class="small muted mt-12">${L('The three rows are made-up members for this example. A real friends list only holds members who share. A hidden member never appears in a list, a board or a count.', 'Die drei Zeilen sind erfundene Mitglieder für dieses Beispiel. Eine echte Freundesliste enthält nur Mitglieder, die teilen. Ein verborgenes Mitglied erscheint nie in einer Liste, einem Board oder einer Zahl.')}</p>
  </div>
</section>

<section class="section section--mesh anchor-section" id="board" aria-labelledby="bd-board-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('One board', 'Ein Board')}</span>
      <h2 id="bd-board-h">${L('Days tracked, last 7 days.', 'Verfolgte Tage, letzte 7 Tage.')}</h2>
      <p class="lead">${L('One board shows one metric over one window. Never several metrics at once. Every rank carries that member’s own change against last week beside it; a rank never stands alone.', 'Ein Board zeigt einen Wert über ein Zeitfenster. Nie mehrere Werte gleichzeitig. Jeder Rang trägt daneben die eigene Änderung des Mitglieds gegen letzte Woche; ein Rang steht nie allein.')}</p>
    </div>
    <div class="pc-mock pc-board lg-tint" role="group" aria-label="${L('Example board: days tracked, last 7 days, three opted-in example members with weekly change. Example data.', 'Beispiel-Board: verfolgte Tage, letzte 7 Tage, drei zugestimmte Beispielmitglieder mit Wochenänderung. Beispieldaten.')}">
      <div class="pc-mock__head">
        <span class="pc-kicker"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▦</span>${L('BOARD', 'BOARD')}</span>
        <span class="example-tag">${L('Example data', 'Beispieldaten')}</span>
      </div>
      <div class="pc-board__titles"><h3 class="pc-mock__title">${L('Days tracked', 'Verfolgte Tage')}</h3><span class="pc-window">${L('Window: last 7 days · 14–20 Dec 2026', 'Fenster: letzte 7 Tage · 14.–20. Dez. 2026')}</span></div>
      <div class="pc-table-wrap pc-table-wrap--plain"><table class="pc-table">
        <caption class="pc-sr">${L('Days tracked, last 7 days: one metric, one window. Each rank has its own change against last week. Example data.', 'Verfolgte Tage, letzte 7 Tage: ein Wert, ein Zeitfenster. Jeder Rang hat seine eigene Änderung gegen letzte Woche. Beispieldaten.')}</caption>
        <thead><tr><th scope="col">${L('Rank', 'Rang')}</th><th scope="col">${L('Member', 'Mitglied')}</th><th scope="col">${L('Days tracked', 'Verfolgte Tage')}</th><th scope="col">${L('Against last week', 'Gegen letzte Woche')}</th></tr></thead>
        <tbody>
          ${BOARD_ROWS.map((r) => `<tr><td><span class="pc-rank">${r.rank}</span></td><td><b>${esc(de ? r.name.de : r.name.en)}</b></td><td><b>${r.value} ${L('days', 'Tage')}</b></td><td><span class="pc-change pc-change--${r.dir}">${esc(de ? r.change.de : r.change.en)}</span></td></tr>`).join('\n          ')}
        </tbody>
      </table></div>
      <p class="pc-board__note">${L('One metric: days tracked. One window: last 7 days. A member who did not opt in is not in this table, not even as an empty row or in a count.', 'Ein Wert: verfolgte Tage. Ein Zeitfenster: letzte 7 Tage. Ein Mitglied, das nicht zugestimmt hat, steht nicht in dieser Tabelle, nicht einmal als leere Zeile oder in einer Zahl.')}</p>
      <div class="pc-mock__foot"><span>${L('Example data · 3 opted-in members · made-up numbers', 'Beispieldaten · 3 zugestimmte Mitglieder · erfundene Zahlen')}</span><b>${L('Read only.', 'Nur Lesen.')}</b></div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="compare" aria-labelledby="bd-compare-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Compare and leave', 'Vergleich und Verlassen')}</span>
      <h2 id="bd-compare-h">${L('A compare row in words. A leave button with no question.', 'Eine Vergleichszeile in Worten. Ein Verlassen-Knopf ohne Frage.')}</h2>
      <p class="lead">${L('Compare writes the difference in plain words, such as “1.4 hours more than last week”. Leaving a board is one press, no reason asked, effective at once.', 'Der Vergleich schreibt den Unterschied in klaren Worten, etwa „1,4 Stunden mehr als letzte Woche“. Ein Board verlässt du mit einem Druck, ohne Begründung, sofort wirksam.')}</p>
    </div>
    <div class="pc-compare-grid">
      <article class="pc-mock lg-tint" role="group" aria-label="${L('Example compare row: this week 5 h 0 m, 1.4 hours more than last week. Example data.', 'Beispiel-Vergleichszeile: diese Woche 5 h 0 m, 1,4 Stunden mehr als letzte Woche. Beispieldaten.')}">
        <div class="pc-mock__head">
          <span class="pc-kicker"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▲</span>${L('COMPARE', 'VERGLEICH')}</span>
          <span class="example-tag">${L('Example data', 'Beispieldaten')}</span>
        </div>
        <h3 class="pc-mock__title">${L('This week · 5 h 00 m', 'Diese Woche · 5 h 00 m')}</h3>
        <p class="pc-compare-line">${L('1.4 hours more than last week', '1,4 Stunden mehr als letzte Woche')}</p>
        <div class="pc-bars" aria-hidden="true">
          <div class="pc-bar"><span>${L('Last week · 3 h 36 m', 'Letzte Woche · 3 h 36 m')}</span><i style="--w:72%"></i></div>
          <div class="pc-bar pc-bar--now"><span>${L('This week · 5 h 00 m', 'Diese Woche · 5 h 00 m')}</span><i style="--w:100%"></i></div>
        </div>
        <p class="pc-board__note">${L('One metric: counted play time. One window: this week against last week. Only members who opted in are compared.', 'Ein Wert: gezählte Spielzeit. Ein Zeitfenster: diese Woche gegen letzte Woche. Nur Mitglieder, die zugestimmt haben, werden verglichen.')}</p>
        <div class="pc-mock__foot"><span>${L('Example data · made-up numbers', 'Beispieldaten · erfundene Zahlen')}</span><b>${L('Read only.', 'Nur Lesen.')}</b></div>
      </article>
      <article class="pc-mock lg-tint" role="group" aria-label="${L('Example leave button: leave this board, one press, no reason asked, effective at once. Example data.', 'Beispiel-Verlassen-Knopf: Board verlassen, ein Druck, keine Begründung, sofort wirksam. Beispieldaten.')}">
        <div class="pc-mock__head">
          <span class="pc-kicker"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">›</span>${L('LEAVE', 'VERLASSEN')}</span>
          <span class="example-tag">${L('Example data', 'Beispieldaten')}</span>
        </div>
        <h3 class="pc-mock__title">${L('Leave this board', 'Dieses Board verlassen')}</h3>
        <p class="pc-leave-btn" aria-hidden="true">${L('Leave this board', 'Dieses Board verlassen')}</p>
        <ul class="clean-list clean-list--arrow mt-12">
          <li><b>${L('One press.', 'Ein Druck.')}</b> ${L('No “are you sure” chain and no reason asked.', 'Keine „Bist du sicher“-Kette und keine Begründung.')}</li>
          <li><b>${L('Effective at once.', 'Sofort wirksam.')}</b> ${L('You leave the board on the next refresh; your row is gone.', 'Du verlässt das Board beim nächsten Laden; deine Zeile ist weg.')}</li>
          <li><b>${L('Your switches stay yours.', 'Deine Schalter bleiben deine.')}</b> ${L('Leaving a board does not change another sharing switch.', 'Das Verlassen eines Boards ändert keinen anderen Teilen-Schalter.')}</li>
        </ul>
        <div class="pc-mock__foot"><span>${L('Drawn example button · not clickable here', 'Gezeichneter Beispiel-Knopf · hier nicht klickbar')}</span><b>${L('Read only.', 'Nur Lesen.')}</b></div>
      </article>
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="rules" aria-labelledby="bd-rules-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('The rules', 'Die Regeln')}</span>
      <h2 id="bd-rules-h">${L('Eight plain rules. No exceptions.', 'Acht klare Regeln. Keine Ausnahmen.')}</h2>
      <p class="lead">${L('These rules hold in the bot and on this site. They are not settings.', 'Diese Regeln gelten im Bot und auf dieser Website. Sie sind keine Einstellungen.')}</p>
    </div>
    <div class="grid grid--2 pc-rules">
      ${rules.map(([h, p]) => `<article class="info-card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>
    <p class="small muted mt-16">${linkArrow(base + '/what-you-share', L('See the three switches in one table', 'Die drei Schalter in einer Tabelle ansehen'))} ${linkArrow(base + '/profile-card', L('See the profile card', 'Die Profilkarte ansehen'))}</p>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'boards' });
}

/* ---------------------------------------------------------------- */
/* 3. WHAT YOU SHARE                                                 */
/* ---------------------------------------------------------------- */
export function whatYouSharePage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor(de, 'what-you-share');
  const base = de ? '/de' : '';
  const L = (en, g) => (de ? g : en);
  const sw = SWITCHES;
  const rules = RULES[de ? 'de' : 'en'];
  const body = `
${pageHero({
  eyebrow: L(`What you share · PULSE ${BOT_FACTS.version}`, `Was du teilst · PULSE ${BOT_FACTS.version}`),
  title: L('Three switches. One shared thing each.', 'Drei Schalter. Je eine geteilte Sache.'),
  lead: L('Sharing is private by default. One table below shows the three switches in /settings, what each one shows and who sees it. There is no master switch. A hidden number is never inferable from another number, and a hidden member never appears in a board or a count.', 'Teilen ist standardmäßig privat. Eine Tabelle unten zeigt die drei Schalter in /settings, was jeder zeigt und wer es sieht. Es gibt keinen Hauptschalter. Eine verborgene Zahl lässt sich nie aus einer anderen Zahl ableiten, und ein verborgenes Mitglied erscheint nie in einem Board oder einer Zahl.'),
  crumbs: crumbs([[L('Home', 'Start'), base + '/'], [L('What you share', 'Was du teilst'), base + '/what-you-share']]),
  extra: `<div class="tag-row"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><span class="tag tag--ghost">${L('Private by default', 'Standardmäßig privat')}</span><span class="tag tag--ghost">${L('No master switch', 'Kein Hauptschalter')}</span></div>`,
})}
<section class="section section--tight" aria-label="${L('On this page', 'Auf dieser Seite')}">
  <div class="wrap"><nav class="mini-toc" aria-label="${L('On this page', 'Auf dieser Seite')}">
    <a href="#switches">${L('The three switches', 'Die drei Schalter')}</a><a href="#settings">${L('/settings', '/settings')}</a><a href="#rules">${L('Plain rules', 'Klare Regeln')}</a>
  </nav></div>
</section>

<section class="section anchor-section" id="switches" aria-labelledby="ws-switches-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('The three switches', 'Die drei Schalter')}</span>
      <h2 id="ws-switches-h">${L('One switch per shared thing.', 'Ein Schalter pro geteilter Sache.')}</h2>
      <p class="lead">${L('All three switches live in /settings. The headshot switch is on by default; the streak and tagline switches are off by default.', 'Alle drei Schalter liegen in /settings. Der Headshot-Schalter ist standardmäßig an; die Schalter für Serie und Tagline sind standardmäßig aus.')}</p>
    </div>
    <div class="pc-table-wrap">
      <table class="pc-table pc-table--switches">
        <caption>${L('The three sharing switches in /settings: default, what each shows and who sees it. Example states.', 'Die drei Teilen-Schalter in /settings: Standard, was jeder zeigt und wer es sieht. Beispielzustände.')}</caption>
        <thead><tr><th scope="col">${L('Switch', 'Schalter')}</th><th scope="col">${L('Default', 'Standard')}</th><th scope="col">${L('What it shows', 'Was er zeigt')}</th><th scope="col">${L('To whom', 'Für wen')}</th></tr></thead>
        <tbody>
          ${sw.map((s) => `<tr>
            <th scope="row">${esc(de ? s.name.de : s.name.en)}</th>
            <td><span class="pc-switch-state${s.defaultOn ? ' is-on' : ''}">${esc(de ? s.state.de : s.state.en)}</span></td>
            <td>${esc(de ? s.what.de : s.what.en)}</td>
            <td>${esc(de ? s.who.de : s.who.en)}</td>
          </tr>`).join('\n          ')}
        </tbody>
      </table>
    </div>
    <p class="small muted mt-12">${L('The states in the table are the defaults. You change them in /settings inside Discord.', 'Die Zustände in der Tabelle sind die Standardwerte. Du änderst sie in /settings in Discord.')}</p>
  </div>
</section>

<section class="section section--mesh anchor-section" id="settings" aria-labelledby="ws-settings-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('/settings', '/settings')}</span>
      <h2 id="ws-settings-h">${L('What the settings card looks like.', 'So sieht die Einstellungs-Karte aus.')}</h2>
      <p class="lead">${L('Three rows, one switch each. No single switch turns everything on or off.', 'Drei Zeilen, je ein Schalter. Kein einzelner Schalter schaltet alles ein oder aus.')}</p>
    </div>
    <div class="pc-mock pc-settings lg-tint" role="group" aria-label="${L('Drawn example of the three sharing switches in /settings: Show headshot on, Show streak to the server off, Show tagline off. Example states.', 'Gezeichnetes Beispiel der drei Teilen-Schalter in /settings: Headshot zeigen an, Serie an den Server zeigen aus, Tagline zeigen aus. Beispielzustände.')}">
      <div class="pc-mock__head">
        <span class="pc-kicker"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">◊</span>${L('SETTINGS · SHARING', 'EINSTELLUNGEN · TEILEN')}</span>
        <span class="example-tag">${L('Example states', 'Beispielzustände')}</span>
      </div>
      <h3 class="pc-mock__title">${L('What you share', 'Was du teilst')}</h3>
      <div class="pc-switch-list">
        ${sw.map((s) => `<div class="pc-switch-row">
          <div class="pc-switch-row__text"><b>${esc(de ? s.name.de : s.name.en)}</b><span>${esc(de ? s.who.de : s.who.en)}</span></div>
          <span class="pc-toggle${s.on ? ' is-on' : ''}" aria-hidden="true"><i></i></span>
          <span class="pc-switch-row__state">${esc(de ? s.state.de : s.state.en)} <small>${L('default', 'Standard')}: ${s.defaultOn ? L('On', 'An') : L('Off', 'Aus')}</small></span>
        </div>`).join('\n        ')}
      </div>
      <p class="pc-board__note">${L('These switches are drawn examples, not clickable. In Discord they live in /settings. The card in this example shows the default states.', 'Diese Schalter sind gezeichnete Beispiele, nicht klickbar. In Discord liegen sie in /settings. Die Karte in diesem Beispiel zeigt die Standardzustände.')}</p>
      <div class="pc-mock__foot"><span>${L('Example states · one switch per shared thing', 'Beispielzustände · ein Schalter pro geteilter Sache')}</span><b>${L('Read only.', 'Nur Lesen.')}</b></div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="rules" aria-labelledby="ws-rules-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Plain rules', 'Klare Regeln')}</span>
      <h2 id="ws-rules-h">${L('What is never inferable, and who is never counted.', 'Was nie ableitbar ist und wer nie gezählt wird.')}</h2>
    </div>
    <div class="grid grid--2 pc-rules">
      ${rules.map(([h, p]) => `<article class="info-card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>
    <div class="note-card mt-16"><b>${L('Hidden means hidden.', 'Verborgen heißt verborgen.')}</b> ${L('A hidden number is never inferable by arithmetic from shown numbers. If your streak is hidden, no shown total, rank or compare row can be used to work it out. A hidden member never appears in a board or a count.', 'Eine verborgene Zahl lässt sich nie durch Rechnen aus gezeigten Zahlen ableiten. Ist deine Serie verborgen, kann keine gezeigte Summe, kein Rang und keine Vergleichszeile sie verraten. Ein verborgenes Mitglied erscheint nie in einem Board oder einer Zahl.')}</div>
    <p class="small muted mt-16">${linkArrow(base + '/boards', L('See friends and boards in action', 'Freunde und Boards in Aktion ansehen'))} ${linkArrow(base ? base + '/datenschutz' : '/privacy', L('Read the privacy promise', 'Das Datenschutz-Versprechen lesen'))}</p>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'what-you-share' });
}

/* ---------------------------------------------------------------- */
/* 4. SHARE CARD GALLERY                                             */
/* ---------------------------------------------------------------- */
function pngInfo(file) {
  const full = join(ROOT_DIR, 'site/assets/share', file);
  if (!existsSync(full)) return { w: 0, h: 0, kb: 0 };
  const b = statSync(full).size;
  const buf = readFileSync(full);
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20), kb: Math.round(b / 1024) };
}

export function shareCardsPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor(de, 'share-cards');
  const base = de ? '/de' : '';
  const L = (en, g) => (de ? g : en);
  const land = pngInfo('share-1200x630.png');
  const port = pngInfo('share-1080x1350.png');
  const body = `
${pageHero({
  eyebrow: L(`Share card gallery · PULSE ${BOT_FACTS.version}`, `Teilen-Bilder-Galerie · PULSE ${BOT_FACTS.version}`),
  title: L('Two PNGs. Only when you press Share.', 'Zwei PNGs. Nur wenn du Teilen drückst.'),
  lead: L('Share makes two pictures only when pressed: 1200 × 630 for a wide post and 1080 × 1350 for a phone story. Both are PNG files, both stay under 900 KB and both end with the footer “Your numbers only.”. Here are real example files at their real pixel sizes, shown on a phone mock and side by side.', 'Teilen erzeugt nur auf Knopfdruck zwei Bilder: 1200 × 630 für einen breiten Beitrag und 1080 × 1350 für eine Handy-Story. Beide sind PNG-Dateien, beide bleiben unter 900 KB und beide enden mit der Fußzeile „Your numbers only.“. Hier sind echte Beispieldateien in ihren echten Pixelgrößen, auf einem Handy-Mock und nebeneinander.'),
  crumbs: crumbs([[L('Home', 'Start'), base + '/'], [L('Share cards', 'Teilen-Bilder'), base + '/share-cards']]),
  extra: `<div class="tag-row"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><span class="tag tag--ghost">1200 × 630 · 1080 × 1350</span><span class="tag tag--ghost">PNG · ${L('under 900 KB', 'unter 900 KB')}</span></div>`,
})}
<section class="section section--tight" aria-label="${L('On this page', 'Auf dieser Seite')}">
  <div class="wrap"><nav class="mini-toc" aria-label="${L('On this page', 'Auf dieser Seite')}">
    <a href="#gallery">${L('The gallery', 'Die Galerie')}</a><a href="#how">${L('How Share works', 'So funktioniert Teilen')}</a>
  </nav></div>
</section>

<section class="section anchor-section" id="gallery" aria-labelledby="sc-gallery-h">
  <div class="wrap">
    <div class="section-head">
      <span class="example-tag">${L('Example data', 'Beispieldaten')}</span>
      <h2 id="sc-gallery-h" class="mt-8">${L('The wide card and the story card.', 'Die breite Karte und die Story-Karte.')}</h2>
      <p class="lead">${L('Both files below are real PNGs, labelled as example output. The pixel sizes written next to them are the real sizes of the files.', 'Beide Dateien unten sind echte PNGs, gekennzeichnet als Beispiel-Ausgabe. Die daneben geschriebenen Pixelgrößen sind die echten Größen der Dateien.')}</p>
    </div>
    <div class="sc-gallery">
      <figure class="sc-phone">
        <div class="sc-phone__frame">
          <span class="sc-phone__notch" aria-hidden="true"></span>
          <div class="sc-phone__screen">
            <img src="/assets/share/share-1080x1350.png" width="1080" height="1350" loading="lazy" decoding="async" alt="${L('Example 1080 by 1350 PULSE story share card shows ExamplePlayer with a drawn blocky portrait and a full-body figure, a tagline about evening building, level 18, PULSE score 77, 42 h 15 m all time, a 12 day streak, best day Sat 20 Dec with 3 h 10 m, favourite game Harbor Builder, first tracked day 1 Nov 2026 and the footer Your numbers only.', 'Beispiel-Story-Teilen-Karte von PULSE im Format 1080 mal 1350 zeigt ExamplePlayer mit gezeichnetem Block-Porträt und einer Ganzkörper-Figur, eine Tagline über Abendbau, Level 18, PULSE Score 77, 42 Std. 15 Min. insgesamt, eine 12-Tage-Serie, den besten Tag Sa 20. Dez. mit 3 Std. 10 Min., das Lieblingsspiel Harbor Builder, den ersten gezählten Tag 1. Nov. 2026 und die Fußzeile Your numbers only.')}">
          </div>
        </div>
        <figcaption><span class="example-tag">${L('Example data', 'Beispieldaten')}</span> <b class="sc-size">1080 × 1350 px</b> · PNG · ${L('story card', 'Story-Karte')} · ${port.kb} KB</figcaption>
        <p class="img-text" data-img-text><b>${L('Text version', 'Textfassung')}:</b> ${L('PULSE profile card with a drawn blocky ExamplePlayer portrait and full-body figure, tagline “Evening builder. Tycoons first, then one quick obby.”, 52 of 60, level 18, 12 day streak, best hour 20:00, +5 more, PULSE score 77, 42 h 15 m all time, best day Sat 20 Dec 3 h 10 m, favourite game Harbor Builder, first tracked day 1 Nov 2026, footer Your numbers only. Example data.', 'PULSE-Profilkarte mit gezeichnetem Block-Porträt und Ganzkörper-Figur von ExamplePlayer, Tagline „Evening builder. Tycoons first, then one quick obby.“, 52 von 60, Level 18, 12-Tage-Serie, beste Stunde 20:00, +5 mehr, PULSE Score 77, 42 Std. 15 Min. insgesamt, bester Tag Sa 20. Dez. 3 Std. 10 Min., Lieblingsspiel Harbor Builder, erster gezählter Tag 1. Nov. 2026, Fußzeile Your numbers only. Beispieldaten.')}</p>
      </figure>
      <div class="sc-wide-col">
        <figure class="sc-wide">
          <div class="sc-wide__frame">
            <img src="/assets/share/share-1200x630.png" width="1200" height="630" loading="lazy" decoding="async" alt="${L('Example 1200 by 630 PULSE share card shows ExamplePlayer with a drawn blocky portrait, tagline about evening building, level 18, PULSE score 77, 42 h 15 m all time, a 12 day streak, best day Sat 20 Dec with 3 h 10 m, favourite game Harbor Builder, first tracked day 1 Nov 2026 and the footer Your numbers only.', 'Beispiel-Teilen-Karte von PULSE im Format 1200 mal 630 zeigt ExamplePlayer mit gezeichnetem Block-Porträt, eine Tagline über Abendbau, Level 18, PULSE Score 77, 42 Std. 15 Min. insgesamt, eine 12-Tage-Serie, den besten Tag Sa 20. Dez. mit 3 Std. 10 Min., das Lieblingsspiel Harbor Builder, den ersten gezählten Tag 1. Nov. 2026 und die Fußzeile Your numbers only.')}">
          </div>
          <figcaption><span class="example-tag">${L('Example data', 'Beispieldaten')}</span> <b class="sc-size">1200 × 630 px</b> · PNG · ${L('wide card', 'breite Karte')} · ${land.kb} KB</figcaption>
          <p class="img-text" data-img-text><b>${L('Text version', 'Textfassung')}:</b> ${L('PULSE profile card with a drawn blocky ExamplePlayer portrait, tagline “Evening builder. Tycoons first, then one quick obby.”, 52 of 60, level 18, 12 day streak, best hour 20:00, +5 more, PULSE score 77, 42 h 15 m all time, best day Sat 20 Dec 3 h 10 m, favourite game Harbor Builder, first tracked day 1 Nov 2026, footer Your numbers only. Example data.', 'PULSE-Profilkarte mit gezeichnetem Block-Porträt von ExamplePlayer, Tagline „Evening builder. Tycoons first, then one quick obby.“, 52 von 60, Level 18, 12-Tage-Serie, beste Stunde 20:00, +5 mehr, PULSE Score 77, 42 Std. 15 Min. insgesamt, bester Tag Sa 20. Dez. 3 Std. 10 Min., Lieblingsspiel Harbor Builder, erster gezählter Tag 1. Nov. 2026, Fußzeile Your numbers only. Beispieldaten.')}</p>
        </figure>
        <div class="pc-compare-grid sc-specs">
          <article class="info-card"><span class="tag">1200 × 630 px</span><h3 class="mt-12">${L('Wide card', 'Breite Karte')}</h3><p>${L('For a Discord post or any wide frame. Real file size in this example:', 'Für einen Discord-Beitrag oder jeden breiten Rahmen. Echte Dateigröße in diesem Beispiel:')} <b>${land.kb} KB</b>. ${L('Limit: under 900 KB.', 'Grenze: unter 900 KB.')}</p><p class="small muted">${L('Footer on the image: “Your numbers only.”', 'Fußzeile auf dem Bild: „Your numbers only.“')}</p></article>
          <article class="info-card"><span class="tag">1080 × 1350 px</span><h3 class="mt-12">${L('Story card', 'Story-Karte')}</h3><p>${L('For a phone story or a tall frame. Real file size in this example:', 'Für eine Handy-Story oder einen hohen Rahmen. Echte Dateigröße in diesem Beispiel:')} <b>${port.kb} KB</b>. ${L('Limit: under 900 KB.', 'Grenze: unter 900 KB.')}</p><p class="small muted">${L('Footer on the image: “Your numbers only.”', 'Fußzeile auf dem Bild: „Your numbers only.“')}</p></article>
        </div>
      </div>
    </div>
    <p class="small muted mt-12">${L('Both images are made-up example output, not a real member. They are local PNG files in this site build, so their pixel sizes can be checked.', 'Beide Bilder sind erfundene Beispiel-Ausgabe, kein echtes Mitglied. Es sind lokale PNG-Dateien in diesem Website-Build, sodass ihre Pixelgrößen geprüft werden können.')}</p>
  </div>
</section>

<section class="section section--deep anchor-section" id="how" aria-labelledby="sc-how-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('How Share works', 'So funktioniert Teilen')}</span>
      <h2 id="sc-how-h">${L('Pressed once. Two files. No background work.', 'Einmal gedrückt. Zwei Dateien. Keine Arbeit im Hintergrund.')}</h2>
    </div>
    <div class="grid grid--2 pc-rules">
      <article class="info-card"><h3>${L('Only when pressed', 'Nur auf Knopfdruck')}</h3><p>${L('Share makes the two PNGs only when you press Share. Nothing is drawn or stored before that, and no image is posted anywhere by itself.', 'Teilen erzeugt die zwei PNGs nur, wenn du Teilen drückst. Vorher wird nichts gezeichnet oder gespeichert, und kein Bild wird von selbst irgendwo gepostet.')}</p></article>
      <article class="info-card"><h3>${L('Two sizes only', 'Nur zwei Größen')}</h3><p>${L('1200 × 630 px and 1080 × 1350 px. Both are PNG, both stay under 900 KB, and both carry the footer “Your numbers only.”.', '1200 × 630 px und 1080 × 1350 px. Beide sind PNG, beide bleiben unter 900 KB und beide tragen die Fußzeile „Your numbers only.“.')}</p></article>
      <article class="info-card"><h3>${L('Only what your card shows', 'Nur was deine Karte zeigt')}</h3><p>${L('The card carries your headshot or the initials placeholder, your name, banner, badge strip, numbers and tagline, as your switches allow. It carries no live status and no other member’s data.', 'Die Karte trägt deinen Headshot oder den Initialen-Platzhalter, deinen Namen, Banner, Abzeichen-Leiste, Zahlen und Tagline, wie deine Schalter es erlauben. Sie trägt keinen Live-Status und keine Daten anderer Mitglieder.')}</p></article>
      <article class="info-card"><h3>${L('Your numbers only.', 'Deine Zahlen allein.')}</h3><p>${L('Both footers say “Your numbers only.” because a share card only ever shows your own numbers. No board row, no compare row and no friend’s number goes on a share card.', 'Beide Fußzeilen sagen „Your numbers only.“, weil eine Teilen-Karte immer nur deine eigenen Zahlen zeigt. Keine Board-Zeile, keine Vergleichszeile und keine Zahl eines Freundes kommt auf eine Teilen-Karte.')}</p></article>
    </div>
    <p class="small muted mt-16">${linkArrow(base + '/profile-card', L('See the profile card', 'Die Profilkarte ansehen'))} ${linkArrow(base + '/what-you-share', L('What you share', 'Was du teilst'))}</p>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'share-cards' });
}
