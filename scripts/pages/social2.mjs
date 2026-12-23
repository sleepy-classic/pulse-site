/* English and German pages for /profile, /friends and /my-data (kept in line with the live bot).
   The drawn example cards come from cards2.mjs and every one is labelled example data.
   New deep-dive pages live in people.mjs: /profile-card, /boards, /what-you-share, /share-cards. */
import { layout, pageMeta, pageHero, crumbs, ctaSection, esc, linkArrow, trustNote, EN_CHROME, DE_CHROME, honestyLine } from '../ui.mjs';
import { DE_PAGES, BOT_FACTS } from '../data.mjs';
import {
  gCardProfileHero, gCardFriends, gCardCompare, gCardMyData, gCardSwitches,
  PRIVACY_SWITCHES, SHARE_FACTS, EXPORT_JSON,
} from '../cards2.mjs';
import { RULES, SWITCHES } from './people.mjs';

const metaFor = (key, de) => (de ? DE_PAGES.find((p) => p.key === key) : pageMeta(key));
const chromeFor = (de) => (de ? DE_CHROME : EN_CHROME);

function toc(items) {
  return `<section class="section section--tight" aria-label="On this page">
  <div class="wrap"><nav class="mini-toc" aria-label="On this page">
    ${items.map(([href, label]) => `<a href="#${href}">${esc(label)}</a>`).join('')}
  </nav></div>
</section>`;
}

function ruleCards(lang, ids) {
  const list = RULES[lang === 'de' ? 'de' : 'en'].filter((_, i) => !ids || ids.includes(i));
  return `<div class="grid grid--2 pc-rules">
      ${list.map(([h, p]) => `<article class="info-card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>`;
}

/* ---------------------------------------------------------------- */
/* PROFILE (/profile)                                                */
/* ---------------------------------------------------------------- */
export function profilePage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('profile', de);
  const base = de ? '/de' : '';
  const L = (en, g) => (de ? g : en);
  const sw = SWITCHES.filter((s) => ['headshot', 'streak', 'tagline'].includes(s.id));
  const body = `
${pageHero({
  eyebrow: L(`Profile · PULSE ${BOT_FACTS.version}`, `Profil · PULSE ${BOT_FACTS.version}`),
  title: L('One card. Your real headshot. Two share PNGs.', 'Eine Karte. Dein echter Headshot. Zwei Teilen-PNGs.'),
  lead: L(`PULSE ${BOT_FACTS.version} makes /profile one card: your real Roblox headshot (420 × 420) and full-body avatar, a banner drawn from your own level, streak and best hour, a badge strip of up to six drawn glyphs plus “+N more”, seven numbers and a tagline of up to 60 characters. Share makes two PNGs only when pressed. Sharing starts private, with three switches in /settings.`, `PULSE ${BOT_FACTS.version} macht /profile zu einer Karte: dein echter Roblox-Headshot (420 × 420) und Ganzkörper-Avatar, ein Banner aus deinem eigenen Level, deiner Serie und deiner besten Stunde, eine Abzeichen-Leiste mit bis zu sechs gezeichneten Symbolen plus „+N mehr“, sieben Zahlen und eine Tagline bis 60 Zeichen. Teilen erzeugt zwei PNGs nur auf Knopfdruck. Teilen startet privat, mit drei Schaltern in /settings.`),
  crumbs: crumbs([[L('Home', 'Start'), base + '/'], [L('Profile', 'Profil'), base + '/profile']]),
  extra: `<div class="tag-row"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><span class="tag tag--ghost">${L('Private by default', 'Standardmäßig privat')}</span><span class="tag tag--ghost">${L(`${BOT_FACTS.commands} commands live`, `${BOT_FACTS.commands} Befehle live`)}</span></div>${trustNote(lang)}`,
})}
${toc([['card', L('The card', 'Die Karte')], ['images', L('Images and placeholder', 'Bilder und Platzhalter')], ['share', L('Share PNGs', 'Teilen-PNGs')], ['sharing', L('Sharing switches', 'Teilen-Schalter')], ['more', L('More detail', 'Mehr Details')]])}

<section class="section anchor-section" id="card" aria-labelledby="pf-card-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('The card', 'Die Karte')}</span>
      <h2 id="pf-card-h">${L('What /profile shows.', 'Was /profile zeigt.')}</h2>
      <p class="lead">${L('One member, one card. The headshot is 420 × 420 px and comes only from Roblox thumbnails. The banner is drawn from the member’s own level, streak and best hour. The badge strip shows up to six drawn glyphs, then “+N more”. The tagline holds up to 60 characters.', 'Ein Mitglied, eine Karte. Der Headshot ist 420 × 420 px groß und kommt nur aus Roblox-Thumbnails. Das Banner wird aus Level, Serie und bester Stunde des Mitglieds gezeichnet. Die Abzeichen-Leiste zeigt bis zu sechs gezeichnete Symbole, dann „+N mehr“. Die Tagline hält bis 60 Zeichen.')}</p>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardProfileHero(lang)}</div>
      <div class="split-demo__side">
        <h3>${L('Seven numbers on the card', 'Sieben Zahlen auf der Karte')}</h3>
        <ul class="clean-list clean-list--arrow">
          <li><b>${L('Level', 'Level')} 18.</b> ${L('From real milestones and badges.', 'Aus echten Meilensteinen und Abzeichen.')}</li>
          <li><b>${L('PULSE score', 'PULSE Score')} 77.</b> ${L('One score from stored counted play.', 'Ein Score aus gespeicherter gezählter Spielzeit.')}</li>
          <li><b>${L('All-time hours', 'Spielzeit gesamt')} 42 h 15 m.</b> ${L('Counted sessions only.', 'Nur gezählte Sitzungen.')}</li>
          <li><b>${L('Current streak', 'Aktuelle Serie')} 12 ${L('days', 'Tage')}.</b> ${L('Shared with the server only when the streak switch is on.', 'Wird nur mit dem Server geteilt, wenn der Serien-Schalter an ist.')}</li>
          <li><b>${L('Best day', 'Bester Tag')} 3 h 10 m.</b> ${L('Your best counted day.', 'Dein bester gezählter Tag.')}</li>
          <li><b>${L('Favourite game', 'Lieblingsspiel')} Harbor Builder.</b> ${L('The game you played most.', 'Das Spiel, das du am meisten gespielt hast.')}</li>
          <li><b>${L('First tracked day', 'Erster verfolgter Tag')} 1 Nov 2026.</b> ${L('When PULSE started counting for you.', 'Seit wann PULSE für dich zählt.')}</li>
        </ul>
        <div class="method-line"><b>${L('Example data:', 'Beispieldaten:')}</b><span>${L('ExamplePlayer and every number on this page are made up.', 'ExamplePlayer und jede Zahl auf dieser Seite sind erfunden.')}</span></div>
        <p class="small muted">${linkArrow(base + '/profile-card', L('See the full card with five depth levels', 'Die ganze Karte mit fünf Tiefen-Ebenen ansehen'))}</p>
      </div>
    </div>
    ${honestyLine('mt-12')}
  </div>
</section>

<section class="section section--mesh anchor-section" id="images" aria-labelledby="pf-img-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Images and placeholder', 'Bilder und Platzhalter')}</span>
      <h2 id="pf-img-h">${L('Images come only from Roblox thumbnails.', 'Bilder kommen nur aus Roblox-Thumbnails.')}</h2>
      <p class="lead">${L('There are two pictures on the card: the headshot at 420 × 420 px and the full-body avatar beside the numbers. When an image is pending or hidden, a drawn initials placeholder in PULSE colours shows instead. No uploads, no photos, no broken image.', 'Auf der Karte stehen zwei Bilder: der Headshot mit 420 × 420 px und der Ganzkörper-Avatar neben den Zahlen. Lädt ein Bild oder ist es verborgen, erscheint stattdessen ein gezeichneter Initialen-Platzhalter in PULSE-Farben. Keine Uploads, keine Fotos, kein kaputtes Bild.')}</p>
    </div>
    <div class="grid grid--3">
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">■</span><h3 class="mt-12">${L('Headshot · 420 × 420', 'Headshot · 420 × 420')}</h3><p>${L('Loaded from Roblox thumbnails only. Shown when “Show headshot” is on.', 'Nur aus Roblox-Thumbnails geladen. Sichtbar, wenn „Headshot zeigen“ an ist.')}</p></article>
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▲</span><h3 class="mt-12">${L('Full-body avatar', 'Ganzkörper-Avatar')}</h3><p>${L('Sits beside the numbers. Also loaded from Roblox thumbnails only.', 'Steht neben den Zahlen. Ebenfalls nur aus Roblox-Thumbnails geladen.')}</p></article>
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">◊</span><h3 class="mt-12">${L('Initials placeholder · “EP”', 'Initialen-Platzhalter · „EP“')}</h3><p>${L('Drawn in PULSE colours while an image is pending or hidden. Never a guess, never a stock photo.', 'In PULSE-Farben gezeichnet, solange ein Bild lädt oder verborgen ist. Nie geraten, nie ein Stockfoto.')}</p></article>
    </div>
  </div>
</section>

<section class="section anchor-section" id="share" aria-labelledby="pf-share-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Share', 'Teilen')}</span>
      <h2 id="pf-share-h">${L('Two PNGs, only when you press Share.', 'Zwei PNGs, nur wenn du Teilen drückst.')}</h2>
      <p class="lead">${L('Share makes a 1200 × 630 PNG and a 1080 × 1350 PNG only when pressed. Both stay under 900 KB and both carry the footer “Your numbers only.”.', 'Teilen erzeugt ein 1200 × 630 PNG und ein 1080 × 1350 PNG nur auf Knopfdruck. Beide bleiben unter 900 KB und beide tragen die Fußzeile „Your numbers only.“.')}</p>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">
        <div class="pc-compare-grid">
          <figure class="sc-wide">
            <div class="sc-wide__frame"><img src="/assets/share/share-1200x630.png" width="1200" height="630" loading="lazy" decoding="async" alt="${L('Example 1200 by 630 PULSE share card shows ExamplePlayer with a drawn blocky portrait, tagline about evening building, level 18, PULSE score 77, 42 h 15 m all time, a 12 day streak, best day Sat 20 Dec with 3 h 10 m, favourite game Harbor Builder, first tracked day 1 Nov 2026 and the footer Your numbers only.', 'Beispiel-Teilen-Karte von PULSE im Format 1200 mal 630 zeigt ExamplePlayer mit gezeichnetem Block-Porträt, eine Tagline über Abendbau, Level 18, PULSE Score 77, 42 Std. 15 Min. insgesamt, eine 12-Tage-Serie, den besten Tag Sa 20. Dez. mit 3 Std. 10 Min., das Lieblingsspiel Harbor Builder, den ersten gezählten Tag 1. Nov. 2026 und die Fußzeile Your numbers only.')}"></div>
            <figcaption><span class="example-tag">${L('Example data', 'Beispieldaten')}</span> <b class="sc-size">1200 × 630 px</b> · PNG</figcaption>
            <p class="img-text" data-img-text><b>${L('Text version', 'Textfassung')}:</b> ${L('PULSE profile card with a drawn blocky ExamplePlayer portrait, tagline “Evening builder. Tycoons first, then one quick obby.”, 52 of 60, level 18, 12 day streak, best hour 20:00, +5 more, PULSE score 77, 42 h 15 m all time, best day Sat 20 Dec 3 h 10 m, favourite game Harbor Builder, first tracked day 1 Nov 2026, footer Your numbers only. Example data.', 'PULSE-Profilkarte mit gezeichnetem Block-Porträt von ExamplePlayer, Tagline „Evening builder. Tycoons first, then one quick obby.“, 52 von 60, Level 18, 12-Tage-Serie, beste Stunde 20:00, +5 mehr, PULSE Score 77, 42 Std. 15 Min. insgesamt, bester Tag Sa 20. Dez. 3 Std. 10 Min., Lieblingsspiel Harbor Builder, erster gezählter Tag 1. Nov. 2026, Fußzeile Your numbers only. Beispieldaten.')}</p>
          </figure>
          <figure class="sc-wide">
            <div class="sc-wide__frame"><img src="/assets/share/share-1080x1350.png" width="1080" height="1350" loading="lazy" decoding="async" alt="${L('Example 1080 by 1350 PULSE story share card shows ExamplePlayer with a drawn blocky portrait and a full-body figure, a tagline about evening building, level 18, PULSE score 77, 42 h 15 m all time, a 12 day streak, best day Sat 20 Dec with 3 h 10 m, favourite game Harbor Builder, first tracked day 1 Nov 2026 and the footer Your numbers only.', 'Beispiel-Story-Teilen-Karte von PULSE im Format 1080 mal 1350 zeigt ExamplePlayer mit gezeichnetem Block-Porträt und einer Ganzkörper-Figur, eine Tagline über Abendbau, Level 18, PULSE Score 77, 42 Std. 15 Min. insgesamt, eine 12-Tage-Serie, den besten Tag Sa 20. Dez. mit 3 Std. 10 Min., das Lieblingsspiel Harbor Builder, den ersten gezählten Tag 1. Nov. 2026 und die Fußzeile Your numbers only.')}"></div>
            <figcaption><span class="example-tag">${L('Example data', 'Beispieldaten')}</span> <b class="sc-size">1080 × 1350 px</b> · PNG</figcaption>
            <p class="img-text" data-img-text><b>${L('Text version', 'Textfassung')}:</b> ${L('PULSE profile card with a drawn blocky ExamplePlayer portrait and full-body figure, tagline “Evening builder. Tycoons first, then one quick obby.”, 52 of 60, level 18, 12 day streak, best hour 20:00, +5 more, PULSE score 77, 42 h 15 m all time, best day Sat 20 Dec 3 h 10 m, favourite game Harbor Builder, first tracked day 1 Nov 2026, footer Your numbers only. Example data.', 'PULSE-Profilkarte mit gezeichnetem Block-Porträt und Ganzkörper-Figur von ExamplePlayer, Tagline „Evening builder. Tycoons first, then one quick obby.“, 52 von 60, Level 18, 12-Tage-Serie, beste Stunde 20:00, +5 mehr, PULSE Score 77, 42 Std. 15 Min. insgesamt, bester Tag Sa 20. Dez. 3 Std. 10 Min., Lieblingsspiel Harbor Builder, erster gezählter Tag 1. Nov. 2026, Fußzeile Your numbers only. Beispieldaten.')}</p>
          </figure>
        </div>
      </div>
      <div class="split-demo__side">
        <h3>${L('What goes on the two PNGs', 'Was auf den zwei PNGs steht')}</h3>
        <ul class="clean-list clean-list--arrow">
          ${SHARE_FACTS[de ? 'de' : 'en'].map(([k, v]) => `<li><b>${esc(k)}.</b> ${esc(v)}</li>`).join('\n          ')}
        </ul>
        <p class="small muted">${linkArrow(base + '/share-cards', L('Open the share card gallery', 'Die Teilen-Bilder-Galerie öffnen'))}</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="sharing" aria-labelledby="pf-sharing-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Sharing switches', 'Teilen-Schalter')}</span>
      <h2 id="pf-sharing-h">${L('Three switches in /settings. Private by default.', 'Drei Schalter in /settings. Standardmäßig privat.')}</h2>
      <p class="lead">${L('One switch per shared thing, never one master switch. The headshot switch starts on; the streak and tagline switches start off.', 'Ein Schalter pro geteilter Sache, nie ein Hauptschalter. Der Headshot-Schalter startet an; die Schalter für Serie und Tagline starten aus.')}</p>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardSwitches(lang)}</div>
      <div class="split-demo__side">
        <ul class="clean-list clean-list--arrow">
          ${sw.map((s) => `<li><b>${esc(de ? s.name.de : s.name.en)} · ${L('default', 'Standard')} ${de ? (s.defaultOn ? 'an' : 'aus') : (s.defaultOn ? 'on' : 'off')}.</b> ${esc(de ? s.who.de : s.who.en)}.</li>`).join('\n          ')}
        </ul>
        <div class="note-card"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><p>${L('The card shows example states. A hidden number is never inferable from another number, and a hidden member never appears in a board or a count.', 'Die Karte zeigt Beispielzustände. Eine verborgene Zahl lässt sich nie aus einer anderen ableiten, und ein verborgenes Mitglied erscheint nie in einem Board oder einer Zahl.')}</p></div>
        <p class="small">${linkArrow(base + '/what-you-share', L('One table of the three switches', 'Eine Tabelle der drei Schalter'))}</p>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="more" aria-labelledby="pf-more-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('More detail', 'Mehr Details')}</span>
      <h2 id="pf-more-h">${L('Where the other profile pages sit.', 'Wo die anderen Profil-Seiten stehen.')}</h2>
    </div>
    <div class="grid grid--3">
      <article class="info-card"><h3>${L('Profile card', 'Profilkarte')}</h3><p>${L('The card at full size, image states and five depth levels.', 'Die Karte in voller Größe, Bild-Zustände und fünf Tiefen-Ebenen.')}</p><p class="mt-12">${linkArrow(base + '/profile-card', L('Open the profile card', 'Profilkarte öffnen'))}</p></article>
      <article class="info-card"><h3>${L('Friends and boards', 'Freunde und Boards')}</h3><p>${L('Nothing is shared until the member turns it on. Friends list, one board, compare row and leave button.', 'Nichts wird geteilt, bis das Mitglied es einschaltet. Freundesliste, ein Board, Vergleichszeile und Verlassen-Knopf.')}</p><p class="mt-12">${linkArrow(base + '/boards', L('Open friends and boards', 'Freunde und Boards öffnen'))}</p></article>
      <article class="info-card"><h3>${L('What you share', 'Was du teilst')}</h3><p>${L('The three switches in one table: what each shows and to whom.', 'Die drei Schalter in einer Tabelle: was jeder zeigt und für wen.')}</p><p class="mt-12">${linkArrow(base + '/what-you-share', L('Open what you share', 'Was du teilst öffnen'))}</p></article>
    </div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'profile', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* FRIENDS (/friends)                                                */
/* ---------------------------------------------------------------- */
export function friendsPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('friends', de);
  const base = de ? '/de' : '';
  const L = (en, g) => (de ? g : en);
  const body = `
${pageHero({
  eyebrow: L(`Friends and boards · PULSE ${BOT_FACTS.version}`, `Freunde und Boards · PULSE ${BOT_FACTS.version}`),
  title: L('Nothing is shared until the member turns it on.', 'Nichts wird geteilt, bis das Mitglied es einschaltet.'),
  lead: L('Friends, boards and compare are private by default. No member appears in any list, board or compare until they opt in. A board shows one metric over one window; every rank carries that member’s own change against last week beside it. Leaving a board is one press, no reason asked, effective at once.', 'Freunde, Boards und Vergleich sind standardmäßig privat. Kein Mitglied erscheint in einer Liste, einem Board oder einem Vergleich, bis es zustimmt. Ein Board zeigt einen Wert über ein Zeitfenster; jeder Rang trägt daneben die eigene Änderung des Mitglieds gegen letzte Woche. Ein Board verlässt du mit einem Druck, ohne Begründung, sofort wirksam.'),
  crumbs: crumbs([[L('Home', 'Start'), base + '/'], [L('Friends', 'Freunde'), base + '/friends']]),
  extra: `<div class="tag-row"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><span class="tag tag--ghost">${L('Private by default', 'Standardmäßig privat')}</span><span class="tag tag--ghost">${L('One metric · one window', 'Ein Wert · ein Zeitfenster')}</span></div>${trustNote(lang)}`,
})}
${toc([['friends', L('Friends list', 'Freundesliste')], ['board', L('One board and compare', 'Ein Board und Vergleich')], ['rules', L('The rules', 'Die Regeln')], ['more', L('More detail', 'Mehr Details')]])}

<section class="section anchor-section" id="friends" aria-labelledby="fr-friends-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Friends list', 'Freundesliste')}</span>
      <h2 id="fr-friends-h">${L('Only friends who opted in appear.', 'Nur Freunde, die zugestimmt haben, erscheinen.')}</h2>
      <p class="lead">${L('A member who did not opt in is not listed, not as an empty row and not in a count. A hidden headshot shows the drawn initials placeholder.', 'Ein Mitglied, das nicht zugestimmt hat, steht nicht in der Liste, nicht als leere Zeile und nicht in einer Zahl. Ein verborgener Headshot zeigt den gezeichneten Initialen-Platzhalter.')}</p>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardFriends(lang)}</div>
      <div class="split-demo__side">
        <h3>${L('What a friend shares is one switch at a time', 'Was ein Freund teilt, ist ein Schalter nach dem anderen')}</h3>
        <ul class="clean-list clean-list--arrow">
          <li><b>${L('Headshot.', 'Headshot.')}</b> ${L('On by default. When off, friends see the initials placeholder.', 'Standardmäßig an. Ist er aus, sehen Freunde den Initialen-Platzhalter.')}</li>
          <li><b>${L('Streak.', 'Serie.')}</b> ${L('Off by default. Shared with the server only after opt-in.', 'Standardmäßig aus. Wird nur nach Zustimmung mit dem Server geteilt.')}</li>
          <li><b>${L('Tagline.', 'Tagline.')}</b> ${L('Off by default. Shown on the card only when switched on.', 'Standardmäßig aus. Nur auf der Karte sichtbar, wenn eingeschaltet.')}</li>
        </ul>
        <div class="note-card"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><p>${L('All three friends above are made-up example members.', 'Alle drei Freunde oben sind erfundene Beispielmitglieder.')}</p></div>
        <p class="small muted">${L('PULSE friends are a connection inside Discord, not a Roblox friendship. PULSE never adds Roblox friends.', 'PULSE-Freunde sind eine Verbindung in Discord, keine Roblox-Freundschaft. PULSE fügt nie Roblox-Freunde hinzu.')}</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="board" aria-labelledby="fr-board-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('One board and compare', 'Ein Board und Vergleich')}</span>
      <h2 id="fr-board-h">${L('Days tracked, last 7 days.', 'Verfolgte Tage, letzte 7 Tage.')}</h2>
      <p class="lead">${L('One metric over one window, never several metrics at once. Every rank carries that member’s own change against last week; never a rank alone. Compare writes the difference in words: “1.4 hours more than last week”.', 'Ein Wert über ein Zeitfenster, nie mehrere Werte gleichzeitig. Jeder Rang trägt die eigene Änderung des Mitglieds gegen letzte Woche; nie einen Rang allein. Der Vergleich schreibt den Unterschied in Worten: „1,4 Stunden mehr als letzte Woche“.')}</p>
    </div>
    <div class="grid grid--2">
      ${gCardCompare(lang)}
      <div class="stack" style="gap:12px">
        <article class="info-card"><h3>${L('One metric, one window', 'Ein Wert, ein Zeitfenster')}</h3><p>${L('The board above counts days tracked over the last 7 days only. There is no second metric and no second window on the same board.', 'Das Board oben zählt nur verfolgte Tage über die letzten 7 Tage. Es gibt keinen zweiten Wert und kein zweites Zeitfenster auf demselben Board.')}</p></article>
        <article class="info-card"><h3>${L('A rank never stands alone', 'Ein Rang steht nie allein')}</h3><p>${L('Every row shows the member’s own change against last week right beside the value, as +2, +1 or −1 day.', 'Jede Zeile zeigt direkt neben dem Wert die eigene Änderung des Mitglieds gegen letzte Woche, als +2, +1 oder −1 Tag.')}</p></article>
        <article class="info-card"><h3>${L('Leave with one press', 'Verlassen mit einem Druck')}</h3><p>${L('Leaving a board is one press, no reason asked, effective at once. Your row is gone on the next refresh.', 'Ein Board verlässt du mit einem Druck, ohne Begründung, sofort wirksam. Deine Zeile ist beim nächsten Laden weg.')}</p></article>
        <p class="small">${linkArrow(base + '/boards', L('See the full friends and boards page', 'Die ganze Seite Freunde und Boards ansehen'))}</p>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="rules" aria-labelledby="fr-rules-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('The rules', 'Die Regeln')}</span>
      <h2 id="fr-rules-h">${L('Eight plain rules. No exceptions.', 'Acht klare Regeln. Keine Ausnahmen.')}</h2>
    </div>
    ${ruleCards(lang)}
  </div>
</section>

<section class="section section--deep anchor-section" id="more" aria-labelledby="fr-more-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('More detail', 'Mehr Details')}</span>
      <h2 id="fr-more-h">${L('Where the other sharing pages sit.', 'Wo die anderen Teilen-Seiten stehen.')}</h2>
    </div>
    <div class="grid grid--3">
      <article class="info-card"><h3>${L('Friends and boards', 'Freunde und Boards')}</h3><p>${L('The full page with drawn mocks: friends list, one board, compare row and leave button.', 'Die ganze Seite mit gezeichneten Mocks: Freundesliste, ein Board, Vergleichszeile und Verlassen-Knopf.')}</p><p class="mt-12">${linkArrow(base + '/boards', L('Open friends and boards', 'Freunde und Boards öffnen'))}</p></article>
      <article class="info-card"><h3>${L('What you share', 'Was du teilst')}</h3><p>${L('The three switches, what each shows and to whom.', 'Die drei Schalter, was jeder zeigt und für wen.')}</p><p class="mt-12">${linkArrow(base + '/what-you-share', L('Open what you share', 'Was du teilst öffnen'))}</p></article>
      <article class="info-card"><h3>${L('Privacy', 'Datenschutz')}</h3><p>${L('The full privacy promise in plain words.', 'Das ganze Datenschutz-Versprechen in klaren Worten.')}</p><p class="mt-12">${linkArrow(base ? base + '/datenschutz' : '/privacy', L('Open privacy', 'Datenschutz öffnen'))}</p></article>
    </div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'friends', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* MY DATA (/my-data)                                                */
/* ---------------------------------------------------------------- */
export function myDataPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('my-data', de);
  const base = de ? '/de' : '';
  const L = (en, g) => (de ? g : en);
  const body = `
${pageHero({
  eyebrow: L(`Privacy · My data · PULSE ${BOT_FACTS.version}`, `Datenschutz · Meine Daten · PULSE ${BOT_FACTS.version}`),
  title: L('Your data, listed. Your switches, yours.', 'Deine Daten aufgelistet. Deine Schalter, deine Wahl.'),
  lead: L('/mydata lists what PULSE stores for you, removes your cookie, exports pulse-data.json or deletes everything. The three sharing switches live in /settings: show headshot (on by default), show streak to the server (off) and show tagline (off). Sharing starts private, and nothing is shared until you turn it on.', '/mydata listet, was PULSE für dich speichert, entfernt dein Cookie, exportiert pulse-data.json oder löscht alles. Die drei Teilen-Schalter liegen in /settings: Headshot zeigen (standardmäßig an), Serie an den Server zeigen (aus) und Tagline zeigen (aus). Teilen startet privat, und nichts wird geteilt, bis du es einschaltest.'),
  crumbs: crumbs([[L('Home', 'Start'), base + '/'], [L('Privacy', 'Datenschutz'), base ? base + '/datenschutz' : '/privacy'], [L('My data', 'Meine Daten'), base + '/my-data']]),
  extra: `<div class="tag-row"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><span class="tag tag--ghost">${L('Private by default', 'Standardmäßig privat')}</span><span class="tag tag--ghost">${L('Cookie never exported', 'Cookie nie exportiert')}</span></div>${trustNote(lang)}`,
})}
${toc([['list', L('What is stored', 'Was gespeichert ist')], ['switches', L('Three switches', 'Drei Schalter')], ['cookie', L('Cookie', 'Cookie')], ['export', L('Export', 'Export')], ['delete', L('Delete', 'Löschen')], ['site', L('This site', 'Diese Website')]])}

<section class="section anchor-section" id="list" aria-labelledby="md-list-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">/mydata</span>
      <h2 id="md-list-h">${L('See what is there first. Then decide.', 'Erst sehen, was da ist. Dann entscheiden.')}</h2>
      <p class="lead">${L('/mydata shows one private list. A cookie is never shown, never logged and never exported.', '/mydata zeigt eine private Liste. Ein Cookie wird nie angezeigt, nie protokolliert und nie exportiert.')}</p>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardMyData(lang)}</div>
      <div class="split-demo__side">
        <h3>${L('Four things you can do', 'Vier Dinge, die du tun kannst')}</h3>
        <ul class="clean-list clean-list--arrow">
          <li><b>${L('List data.', 'Daten auflisten.')}</b> ${L('Account, cookie status, sessions, profile settings, sharing switches, connections, notes and capsules.', 'Konto, Cookie-Status, Sitzungen, Profileinstellungen, Teilen-Schalter, Verbindungen, Notizen und Kapseln.')}</li>
          <li><b>${L('Remove cookie.', 'Cookie entfernen.')}</b> ${L('Deletes your stored account cookie at once. Public Roblox reads keep working without it.', 'Löscht dein gespeichertes Konto-Cookie sofort. Öffentliche Roblox-Abfragen funktionieren weiter ohne Cookie.')}</li>
          <li><b>${L('Export JSON.', 'JSON exportieren.')}</b> ${L('Sends pulse-data.json to you privately. The cookie is never part of the export.', 'Sendet pulse-data.json privat an dich. Das Cookie ist nie Teil des Exports.')}</li>
          <li><b>${L('Delete all.', 'Alles löschen.')}</b> ${L('Removes every item listed. This cannot be undone.', 'Entfernt alle gelisteten Daten. Das kann nicht rückgängig gemacht werden.')}</li>
        </ul>
        <div class="note-card"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><p>${L('This card is drawn. The real /mydata runs only in Discord and only for your own account.', 'Diese Karte ist gezeichnet. Der echte /mydata läuft nur in Discord und nur für dein eigenes Konto.')}</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="switches" aria-labelledby="md-sw-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Three sharing switches', 'Drei Teilen-Schalter')}</span>
      <h2 id="md-sw-h">${L('One switch per shared thing.', 'Ein Schalter pro geteilter Sache.')}</h2>
      <p class="lead">${L('The three switches live in /settings. One starts on (headshot) and two start off (streak to the server, tagline). There is no master switch.', 'Die drei Schalter liegen in /settings. Einer startet an (Headshot), zwei starten aus (Serie an den Server, Tagline). Es gibt keinen Hauptschalter.')}</p>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardSwitches(lang)}</div>
      <div class="split-demo__side">
        <div class="sub-list">
          ${PRIVACY_SWITCHES.map((s) => `<div class="sub-item"><b>${esc(de ? s.name.de : s.name.en)}</b> <span class="g-chip">${L('Default', 'Standard')}: ${esc(de ? s.state.de : s.state.en)}</span><p>${esc(de ? s.desc.de : s.desc.en)}</p></div>`).join('\n          ')}
        </div>
        <div class="note-card"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><p>${L('A hidden number is never inferable from another number, and a hidden member never appears in a board or a count.', 'Eine verborgene Zahl lässt sich nie aus einer anderen ableiten, und ein verborgenes Mitglied erscheint nie in einem Board oder einer Zahl.')}</p></div>
        <p class="small">${linkArrow(base + '/what-you-share', L('One table: what each switch shows and to whom', 'Eine Tabelle: was jeder Schalter zeigt und für wen'))}</p>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="cookie" aria-labelledby="md-cookie-h">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <span class="eyebrow">${L('The cookie', 'Das Cookie')}</span>
        <h2 id="md-cookie-h">${L('Optional. Encrypted. Never shown.', 'Optional. Verschlüsselt. Nie gezeigt.')}</h2>
        <p class="lead">${L('Roblox serves “playing now” presence only to a signed-in session. For counted play time, each member can add their own account cookie in a private flow.', 'Roblox liefert „Spielt gerade“ nur an eine angemeldete Sitzung. Für gezählte Spielzeit kann jedes Mitglied sein eigenes Konto-Cookie in einem privaten Ablauf hinterlegen.')}</p>
        <ul class="clean-list clean-list--arrow">
          <li><b>${L('Encrypted at rest.', 'Verschlüsselt im Ruhezustand.')}</b> ${L('AES-256-GCM in its own vault, never clear text in the state file.', 'AES-256-GCM in einem eigenen Tresor, nie im Klartext in der Zustandsdatei.')}</li>
          <li><b>${L('Never shown.', 'Nie gezeigt.')}</b> ${L('Not on cards, not in errors, not in logs.', 'Nicht in Karten, nicht in Fehlern, nicht in Protokollen.')}</li>
          <li><b>${L('Never exported.', 'Nie exportiert.')}</b> ${L('pulse-data.json holds no cookie.', 'pulse-data.json enthält kein Cookie.')}</li>
          <li><b>${L('Removable any time.', 'Jederzeit entfernbar.')}</b> ${L('Remove cookie in /mydata deletes it at once.', '„Cookie entfernen“ in /mydata löscht es sofort.')}</li>
          <li><b>${L('No password.', 'Kein Passwort.')}</b> ${L('PULSE never asks for a Roblox password.', 'PULSE fragt nie nach einem Roblox-Passwort.')}</li>
        </ul>
      </div>
      <div class="big-callout">
        <p>“${L('Read only. No buying, no trading, no joins, no messages, no Roblox friend adds.', 'Nur Lesen. Kein Kaufen, kein Handeln, kein Beitritt, keine Nachricht, keine Roblox-Freundschaftsanfrage.')}”</p>
        <cite>${L('The read-only promise', 'Das Nur-Lese-Versprechen')}</cite>
        <div class="mt-16">${linkArrow(base ? base + '/datenschutz' : '/privacy', L('Read the full promise', 'Das ganze Versprechen lesen'))}</div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="export" aria-labelledby="md-export-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Export', 'Export')}</span>
      <h2 id="md-export-h">${L('Your data as one JSON file.', 'Deine Daten als eine JSON-Datei.')}</h2>
      <p class="lead">${L('Export sends you pulse-data.json privately. The file holds account, sessions, totals, profile, sharing switches, notes, capsules and connections. No cookie.', 'Export sendet dir privat pulse-data.json. Die Datei enthält Konto, Sitzungen, Summen, Profil, Teilen-Schalter, Notizen, Kapseln und Verbindungen. Kein Cookie.')}</p>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">
        <pre class="json-example" aria-label="${L('Example content of the pulse-data.json export file with example data', 'Beispielinhalt der Exportdatei pulse-data.json mit Beispieldaten')}">${esc(EXPORT_JSON)}</pre>
        <div class="tag-row"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><span class="tag tag--ghost">pulse-data.json</span></div>
      </div>
      <div class="split-demo__side">
        <h3>${L('How export works', 'So läuft der Export')}</h3>
        <ol class="anatomy">
          <li><span class="anatomy__num" aria-hidden="true">01</span><div><b>${L('Open /mydata.', 'Öffne /mydata.')}</b><span>${L('The list shows everything PULSE stores for you.', 'Die Liste zeigt alles, was PULSE für dich speichert.')}</span></div></li>
          <li><span class="anatomy__num" aria-hidden="true">02</span><div><b>${L('Choose Export JSON.', 'Wähle „JSON exportieren“.')}</b><span>${L('The file arrives privately, only to you.', 'Die Datei kommt privat nur zu dir.')}</span></div></li>
          <li><span class="anatomy__num" aria-hidden="true">03</span><div><b>${L('Check the file.', 'Prüfe die Datei.')}</b><span>${L('The cookie is never in it, not even as a hash.', 'Das Cookie steht nie darin, auch nicht als Hash.')}</span></div></li>
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="delete" aria-labelledby="md-delete-h">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">${L('Delete', 'Löschen')}</span><h2 id="md-delete-h">${L('Delete all means all of it.', 'Alles löschen heißt alles.')}</h2></div>
    <div class="split-demo">
      <div class="split-demo__card">
        <div class="g-modal" role="group" aria-label="${L('Example Delete all confirmation. Example data.', 'Beispielbestätigung für Alles löschen. Beispieldaten.')}">
          <div class="g-modal__head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">×</span>${L('DELETE ALL', 'ALLES LÖSCHEN')}</span><span class="example-tag">${L('Example data', 'Beispieldaten')}</span></div>
          <div class="g-modal__field"><span>${L('What will be removed', 'Was entfernt wird')}</span><b>${L('Account, sessions, profile, switches, connections, notes, capsules', 'Konto, Sitzungen, Profil, Schalter, Verbindungen, Notizen, Kapseln')}</b></div>
          <div class="g-modal__field"><span>${L('What stays', 'Was bleibt')}</span><b>${L('Nothing. No cookie, no backup copy.', 'Nichts. Kein Cookie, keine Sicherungskopie.')}</b></div>
          <p class="g-modal__note">${L('This cannot be undone. A drawn example, not clickable here.', 'Das kann nicht rückgängig gemacht werden. Ein gezeichnetes Beispiel, hier nicht klickbar.')}</p>
          <div class="g-foot"><span>${L('Example data · Delete all', 'Beispieldaten · Alles löschen')}</span><b>${L('Read only.', 'Nur Lesen.')}</b></div>
        </div>
      </div>
      <div class="split-demo__side">
        <ul class="clean-list clean-list--arrow">
          <li><b>${L('One confirmation.', 'Eine Bestätigung.')}</b> ${L('Delete all asks once, then removes everything /mydata lists.', 'Alles löschen fragt einmal und entfernt dann alles, was /mydata listet.')}</li>
          <li><b>${L('Sharing rows go too.', 'Geteilte Zeilen gehen mit.')}</b> ${L('Your rows in any board or compare leave with your data.', 'Deine Zeilen in jedem Board und Vergleich gehen mit deinen Daten.')}</li>
          <li><b>${L('No reason asked.', 'Keine Begründung.')}</b> ${L('PULSE never asks why you delete or leave.', 'PULSE fragt nie, warum du löschst oder gehst.')}</li>
        </ul>
        <div class="note-card"><b>${L('Plain words.', 'Klare Worte.')}</b> ${L('Delete all removes every item listed above. This cannot be undone.', 'Alles löschen entfernt alle oben gelisteten Daten. Das kann nicht rückgängig gemacht werden.')}</div>
      </div>
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="site" aria-labelledby="md-site-h">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <span class="eyebrow">${L('This site', 'Diese Website')}</span>
        <h2 id="md-site-h">${L('This website stores nothing about you.', 'Diese Website speichert nichts über dich.')}</h2>
        <p class="lead">${L('These pages are static files. There is no sign-in, no form that submits, no analytics and no cookie. Every name, avatar and number on this site is made-up example data.', 'Diese Seiten sind statische Dateien. Es gibt keine Anmeldung, kein Formular, das sendet, keine Analyse und kein Cookie. Jeder Name, Avatar und jede Zahl auf dieser Website sind erfundene Beispieldaten.')}</p>
      </div>
      <div class="big-callout">
        <p>“${L('No cookies. No login. No member data on a public page.', 'Keine Cookies. Kein Login. Keine Mitgliedsdaten auf einer öffentlichen Seite.')}”</p>
        <cite>${L('This static site', 'Diese statische Website')}</cite>
        <div class="mt-16">${linkArrow(base ? base + '/datenschutz' : '/privacy', L('Read the privacy promise', 'Das Datenschutz-Versprechen lesen'))}</div>
      </div>
    </div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'my-data', chrome: chromeFor(de) });
}
