/* PULSE site 3.2.0 — the new PULSE world pages: hub, portal, friends, quests, passport, search, creator.
   All copy is plain English and German. Every mock is real HTML/CSS with fixed example data, labelled on its face.
   No images of text, no external assets, no buttons inside a mock except real links to site pages. */
import { PAGES, DE_PAGES, COMMANDS, SITE_VERSION, CONFIG, BOT_FACTS, DM_READ_COMMANDS } from '../data.mjs';
import { layout, pageHero, crumbs, ctaSection, esc, att, linkArrow, trustNote, honestyLine, EN_CHROME, DE_CHROME, tutorialLinks } from '../ui.mjs';
import { tcWeeklyBoard, tcDmCard, tcPlainNames, tcChartsFreshness } from '../cards.mjs';
import { glyphTag } from '../glyphs.mjs';

const metaFor = (key, de) => (de ? DE_PAGES.find((p) => p.key === key) : PAGES.find((p) => p.slug === key));
const chromeFor = (de) => (de ? DE_CHROME : EN_CHROME);

/* Shared example game tiles. All numbers are made-up example data. */
const GAME_TILES = {
  en: [
    { name: 'Harbor Builder', players: '12.4K playing', rating: 'Age 9+', mark: 'Example' },
    { name: 'Skyforge Tycoon', players: '8.1K playing', rating: 'Age 13+', mark: 'Example' },
    { name: 'Neon Obby Rush', players: '3.2K playing', rating: 'Age 7+', mark: 'Example' },
  ],
  de: [
    { name: 'Harbor Builder', players: '12,4K spielen', rating: 'Alter 9+', mark: 'Beispiel' },
    { name: 'Skyforge Tycoon', players: '8,1K spielen', rating: 'Alter 13+', mark: 'Beispiel' },
    { name: 'Neon Obby Rush', players: '3,2K spielen', rating: 'Alter 7+', mark: 'Beispiel' },
  ],
};

function worldHero(lang, key, opts) {
  const de = lang === 'de';
  const base = de ? '/de' : '';
  return pageHero({
    eyebrow: opts.eyebrow,
    title: opts.title,
    lead: opts.lead,
    crumbs: crumbs([[de ? 'Start' : 'Home', base + '/'], [opts.crumb, base + '/' + key]]),
    extra: `<div class="tag-row"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><span class="tag tag--ghost">${esc(opts.tag)}</span><span class="tag tag--ghost">PULSE ${SITE_VERSION.replace("v", "")}</span></div>${opts.plainLine || ''}${trustNote(lang)}`,
  });
}

function worldFooter(lang) {
  return ctaSection(lang);
}

function worldSectionHead(de, label, title, lead = '') {
  return `<div class="section-head">
      <span class="eyebrow">${esc(label)}</span>
      <h2>${esc(title)}</h2>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
    </div>`;
}

/* ---------------------------------------------------------------- */
/* 1. HUB (/hub and /de/hub)                                         */
/* ---------------------------------------------------------------- */
export function hubPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('hub', de);
  const base = de ? '/de' : '';
  const tiles = GAME_TILES[lang];
  const plainLine = de
    ? 'Jump in öffnet Roblox auf deinem Handy. PULSE tritt keinem Spiel für dich bei.'
    : 'Jump in opens Roblox on your phone. PULSE never joins a game for you.';
  const body = `
${worldHero(lang, 'hub', {
    eyebrow: de ? 'PULSE HUB' : 'PULSE HUB',
    crumb: de ? 'Hub' : 'Hub',
    title: de ? 'Dein ganzes Roblox-Abendprogramm. Ein Bildschirm.' : 'Your whole Roblox evening. One screen.',
    lead: de
      ? 'Der PULSE HUB ist die Startkarte vor dem Spielen: Begrüßung, Status, Spiele-Kacheln, gefolgte Freunde und fünf schnelle Wege.'
      : 'The PULSE HUB is the start card before you play: greeting, status, game tiles, followed friends and five quick ways in.',
    tag: de ? 'Startkarte' : 'Start card',
  })}

<section class="section section--tight" aria-labelledby="hub-steps-title">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">${de ? 'Neu hier?' : 'New here?'}</span><h2 id="hub-steps-title">${de ? 'Der HUB ist Schritt 3 im Tutorial.' : 'The HUB is step 3 of the tutorial.'}</h2></div>
    ${tutorialLinks(lang, [2, 3, 4, 6])}
  </div>
</section>
<section class="section section--tight world-section" id="hub-card" aria-labelledby="hub-card-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><h2 id="hub-card-title">${de ? 'So sieht der HUB auf dem Handy aus.' : 'This is the HUB on a phone.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Eine echte HTML/CSS-Karte in Handybreite. Namen, Zeiten und Zahlen sind feste Beispieldaten, keine echten Roblox-Daten.' : 'One real HTML/CSS card at phone width. Names, times and numbers are fixed example data, not live Roblox data.'}</p></div>
    </div>
    <div class="hub-stage">
      <div class="hub-phone" role="group" aria-label="${de ? 'Beispielkarte des PULSE HUB mit Beispieldaten' : 'Example PULSE HUB card with example data'}">
        <div class="hub-top">
          <span class="hub-brand"><span class="hub-mark" aria-hidden="true">●</span>PULSE HUB</span>
          <span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span>
        </div>
        <div class="hub-greet">
          <div>
            <p class="hub-hello">${de ? 'Guten Abend, ExamplePlayer' : 'Good evening, ExamplePlayer'}</p>
            <p class="hub-time">${de ? '20:15 Ortszeit · Berlin (Beispiel)' : '20:15 local time · Berlin (example)'}</p>
          </div>
          <span class="hub-avatar" aria-hidden="true">EP</span>
        </div>
        <p class="hub-status"><span class="hub-dot" aria-hidden="true"></span>${de ? 'Bereit zum Spielen · Status nur für dich sichtbar' : 'Ready to play · status visible only to you'}</p>
        <div class="hub-block">
          <div class="hub-block__head"><b>${de ? 'Spiele für heute Abend' : 'Games for tonight'}</b><span class="tiny-label">${de ? 'Beispieldaten' : 'Example data'}</span></div>
          <div class="hub-games">
            ${tiles.map((g) => `<div class="hub-game">
              <div class="hub-game__art" aria-hidden="true">${esc(g.name.slice(0, 1))}</div>
              <div class="hub-game__body">
                <b>${esc(g.name)}</b>
                <span>${esc(g.players)} · ${esc(g.rating)}</span>
              </div>
              <span class="hub-jump">${de ? 'Jump in' : 'Jump in'}</span>
            </div>`).join('\n            ')}
          </div>
        </div>
        <div class="hub-block">
          <div class="hub-block__head"><b>${de ? 'Gefolgt' : 'Following'}</b><span class="tiny-label">${de ? 'Beispiele' : 'Examples'}</span></div>
          <div class="hub-follow">
            ${[['A', 'Example friend A'], ['B', 'Example friend B'], ['C', 'Example friend C']].map(([i, n]) => `<span class="hub-follow__item"><span class="hub-avatar hub-avatar--sm" aria-hidden="true">${i}</span><span>${esc(n)}</span></span>`).join('\n            ')}
          </div>
        </div>
        <div class="hub-dock" role="group" aria-label="${de ? 'HUB-Knöpfe' : 'HUB buttons'}">
          <a href="${base}/portal" class="hub-dock__btn"><span aria-hidden="true">◎</span>${de ? 'Spiele' : 'Games'}</a>
          <a href="${base}/quests" class="hub-dock__btn"><span aria-hidden="true">✓</span>${de ? 'Quests' : 'Quests'}</a>
          <a href="${base}/friends#party" class="hub-dock__btn"><span aria-hidden="true">●●</span>${de ? 'Party' : 'Party'}</a>
          <a href="${base}/search" class="hub-dock__btn"><span aria-hidden="true">›</span>${de ? 'Suche' : 'Search'}</a>
          <a href="${base}/passport" class="hub-dock__btn"><span aria-hidden="true">■</span>Passport</a>
        </div>
      </div>
    </div>
    <p class="world-plain-line" data-world-line="hub">${esc(plainLine)}</p>
    <p class="small muted center-text">${de ? 'Jeder Name, jede Uhrzeit und jede Spielerzahl in der Karte oben ist Beispieldaten. Die HUB-Knöpfe sind echte Links zu den Seiten dieser Website; „Jump in“ ist nur ein gezeichneter Knopf.' : 'Every name, time and player count in the card above is example data. The HUB buttons are real links to pages on this site; “Jump in” is a drawn button only.'}</p>
  </div>
</section>

<section class="section world-section" id="hub-parts" aria-labelledby="hub-parts-title">
  <div class="wrap">
    ${worldSectionHead(de, de ? 'Was auf der Karte steht' : 'What is on the card', de ? 'Alles Wichtige vor dem ersten Klick.' : 'Everything you need before the first tap.')}
    <div class="grid grid--3 world-grid">
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">◊</span><h3 class="mt-12">${de ? 'Begrüßung und Ortszeit' : 'Greeting and local time'}</h3><p>${de ? 'Der HUB begrüßt dich mit deinem Namen und zeigt die Uhrzeit in deiner eigenen Zeitzone. Kein Countdown, kein Druck.' : 'The HUB greets you by name and shows the time in your own time zone. No countdown, no pressure.'}</p></article>
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▦</span><h3 class="mt-12">${de ? 'Spiele-Kacheln' : 'Game tiles'}</h3><p>${de ? 'Jede Kachel nennt Spielname, aktuelle Spielerzahl, Altersfreigabe und einen „Jump in“-Knopf. Der Knopf öffnet Roblox, nicht PULSE.' : 'Each tile names the game, players now, the age rating and a “Jump in” button. The button opens Roblox, not PULSE.'}</p></article>
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●●</span><h3 class="mt-12">${de ? 'Folgen und fünf Wege' : 'Follow row and five ways'}</h3><p>${de ? 'Darunter stehen deine gefolgten Freunde und die Knöpfe Spiele, Quests, Party, Suche und Pass. Jeder Weg führt zu einer Seite in deiner Sprache.' : 'Below sit the friends you follow and the buttons Games, Quests, Party, Search and Passport. Each one leads to a page in your language.'}</p></article>
    </div>
    <div class="btn-row mt-16">${linkArrow(base + '/pacts', de ? 'Spielpakt ansehen' : 'Open the play pact')}${linkArrow(base + '/portal', de ? 'So funktioniert Jump in' : 'How Jump in works')}${linkArrow(base + '/quests', de ? 'Quests ansehen' : 'See the quests')}${linkArrow(base + '/friends', de ? 'Freunde und Party' : 'Friends and party')}</div>
  </div>
</section>
${worldFooter(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'hub', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* 2. PORTAL (/portal and /de/portal)                                */
/* ---------------------------------------------------------------- */
export function portalPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('portal', de);
  const base = de ? '/de' : '';
  const body = `
${worldHero(lang, 'portal', {
    eyebrow: 'JUMP IN · PORTAL',
    crumb: 'Portal',
    title: de ? 'Jump in öffnet Roblox. Nie ein Auto-Beitritt.' : 'Jump in opens Roblox. Never an auto-join.',
    lead: de
      ? 'Der Link ist ein Roblox-Startlink für den Ort des Spiels. Auf dem Handy öffnet er die Roblox-App, am Desktop die Spielseite. Du drückst Play selbst.'
      : 'The link is a Roblox start link for the game place. On a phone it opens the Roblox app, on a desktop the game page. You press Play yourself.',
    tag: de ? 'Startlink' : 'Start link',
  })}

<section class="section section--tight world-section" id="how" aria-labelledby="portal-how-title">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <h2 id="portal-how-title">${de ? 'Drei Schritte. Kein automatischer Beitritt.' : 'Three steps. No auto-join.'}</h2>
        <p class="lead">${de ? 'PULSE baut aus der Place-ID des Spiels einen normalen Roblox-Startlink. PULSE tritt dem Spiel nie selbst bei und erstellt keine privaten Server.' : 'PULSE builds a normal Roblox start link from the game’s place id. PULSE never joins the game itself and never creates private servers.'}</p>
        <ol class="world-steps">
          <li><span class="world-step-num" aria-hidden="true">01</span><div><b>${de ? 'Du tippst auf „Jump in“.' : 'You tap “Jump in”.'}</b><p>${de ? 'Der Knopf öffnet den Roblox-Startlink für den Ort des Spiels.' : 'The button opens the Roblox start link for the game place.'}</p></div></li>
          <li><span class="world-step-num" aria-hidden="true">02</span><div><b>${de ? 'Roblox übernimmt.' : 'Roblox takes over.'}</b><p>${de ? 'Auf dem Handy öffnet sich die Roblox-App, am Desktop die Spielseite im Browser.' : 'On a phone the Roblox app opens; on a desktop the game page opens in the browser.'}</p></div></li>
          <li><span class="world-step-num" aria-hidden="true">03</span><div><b>${de ? 'Du entscheidest.' : 'You decide.'}</b><p>${de ? 'Du drückst Play in Roblox. Kein Auto-Beitritt, kein privater Server, keine Aktion für dich.' : 'You press Play in Roblox. No auto-join, no private server, no action taken for you.'}</p></div></li>
        </ol>
        <div class="method-line"><b>${de ? 'Linkform (Beispiel)' : 'Link form (example)'}</b><span class="mono">roblox.com/games/start?placeId=&lt;placeId&gt;</span></div>
        <p class="small muted">${de ? 'Die Linkform ist ein Beispiel. Die echte Place-ID kommt aus den öffentlichen Spieldaten.' : 'The link form is an example. The real place id comes from public game data.'}</p>
      </div>
      <div class="stack" style="gap:12px">
        <div class="world-card world-linkcard" role="group" aria-label="${de ? 'Beispiel für einen Jump-in-Link mit Beispieldaten' : 'Example Jump in link with example data'}">
          <div class="world-card__head"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><span class="tag tag--ghost">${de ? 'Startlink' : 'Start link'}</span></div>
          <b class="world-linkcard__game">Harbor Builder</b>
          <code class="world-linkcard__url">roblox.com/games/start?placeId=&lt;example&gt;</code>
          <div class="hub-game__fake"><span class="world-mini-art" aria-hidden="true">H</span><div><b>Harbor Builder</b><span>${de ? 'Beispielspiel' : 'Example game'}</span></div><span class="hub-jump">${de ? 'Jump in' : 'Jump in'}</span></div>
          <p class="small muted">${de ? 'Auf dem Handy: Roblox-App. Am Desktop: Spielseite. Kein Auto-Beitritt.' : 'Phone: Roblox app. Desktop: game page. No auto-join.'}</p>
        </div>
        <div class="note-card"><span class="example-tag">${de ? 'Merke' : 'Remember'}</span><p>${de ? 'PULSE tritt nie einem Spiel für dich bei, erstellt keine privaten Server und kauft nichts.' : 'PULSE never joins a game for you, never creates private servers and buys nothing.'}</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section world-section" id="game-card" aria-labelledby="portal-card-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><h2 id="portal-card-title">${de ? 'Was eine Spielkarte zeigt.' : 'What a game card shows.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Fünf Angaben, alle aus öffentlichen Roblox-Daten. Nichts davon ist eine Umsatz- oder Verkaufszahl.' : 'Five things, all from public Roblox data. None of them is a revenue or sales figure.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="two-col">
      <div class="world-card world-gamecard" role="group" aria-label="${de ? 'Beispiel-Spielkarte mit Beispieldaten' : 'Example game card with example data'}">
        <div class="world-card__head"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><span class="tag tag--ghost">${de ? 'Beispielwerte' : 'Sample values'}</span></div>
        <div class="world-gamecard__top"><span class="world-game-art" aria-hidden="true">H</span><div><b>Harbor Builder</b><span>${de ? 'Beispielspiel · keine Live-Daten' : 'Example game · not live data'}</span></div></div>
        <dl class="world-facts">
          <div><dt>${de ? 'Spieler jetzt' : 'Players now'}</dt><dd>12.4K</dd></div>
          <div><dt>${de ? 'Besuche' : 'Visits'}</dt><dd>48.2M</dd></div>
          <div><dt>${de ? 'Likes' : 'Likes'}</dt><dd>92%</dd></div>
          <div><dt>${de ? 'Altersfreigabe' : 'Age rating'}</dt><dd>9+</dd></div>
        </dl>
        <div class="world-sponsored"><span class="tag">${de ? 'Gesponsert' : 'Sponsored'}</span><span class="small">${de ? 'Markierung nur, wenn das Spiel gesponsert ist (Beispiel).' : 'Marker only when the game is sponsored (example).'}</span></div>
        <p class="small muted">${de ? 'Beispieldaten. Keine echten Roblox-Zahlen.' : 'Example data. Not real Roblox numbers.'}</p>
      </div>
      <div class="stack" style="gap:12px">
        <div class="sub-list">
          <div class="sub-item"><b>${de ? 'Spieler jetzt' : 'Players now'}</b><p>${de ? 'Wie viele Spieler gerade im Spiel sind, aus öffentlichen Daten.' : 'How many players are in the game right now, from public data.'}</p></div>
          <div class="sub-item"><b>${de ? 'Besuche' : 'Visits'}</b><p>${de ? 'Die öffentliche Besuchszahl des Spiels.' : 'The public visit count of the game.'}</p></div>
          <div class="sub-item"><b>${de ? 'Likes' : 'Likes'}</b><p>${de ? 'Die öffentliche Bewertung in Prozent.' : 'The public rating as a percentage.'}</p></div>
          <div class="sub-item"><b>${de ? 'Altersfreigabe' : 'Age rating'}</b><p>${de ? 'Die Altersempfehlung von Roblox.' : 'Roblox’s age recommendation.'}</p></div>
          <div class="sub-item"><b>${de ? 'Gesponsert-Markierung' : 'Sponsored marker'}</b><p>${de ? 'Ein klares Zeichen, wenn ein Eintrag gesponsert ist. Keine versteckte Werbung.' : 'A clear marker when a row is sponsored. No hidden ads.'}</p></div>
        </div>
        <p class="small">${linkArrow(base + '/creator', de ? 'Die Creator-Karte für dein Spiel' : 'The creator deck for your game')}${linkArrow(base + '/hub', de ? 'Zurück zum HUB' : 'Back to the HUB')}</p>
      </div>
    </div>
  </div>
</section>
${worldFooter(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'portal', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* 3. FRIENDS (/friends and /de/friends) — the new world page        */
/* ---------------------------------------------------------------- */
export function friendsWorldPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('friends', de);
  const base = de ? '/de' : '';
  const plainLine = de
    ? '/friends öffnet auf einem Board dieser Woche. Nur Freunde, die angenommen haben und Statistiken teilen, erscheinen.'
    : '/friends opens on a board of this week. Only friends who accepted and allow stats sharing appear.';
  const robloxRule = de
    ? 'Nach den Roblox-Regeln von 2026 braucht jeder Freund ein eigenes Roblox-Konto und eine eigene Einrichtung.'
    : 'Under Roblox’s 2026 rules, each friend needs their own Roblox account and their own setup.';
  const items = de ? [
    ['Freundesliste per Freundescode', 'Verbinde dich mit einem kurzen Freundescode. Jede Verbindung braucht die Zustimmung beider Seiten.'],
    ['Party-Bereit', 'Alle in der Party drücken „Bereit“, wenn sie so weit sind. Du siehst, wer wartet und wer startklar ist.'],
    ['Ein Jump in für die ganze Party', 'Ein Klick öffnet den Roblox-Startlink für alle in der Party. Jeder drückt Play auf dem eigenen Gerät.'],
    ['Spieleabend-Umfrage', 'Stimmt über das Spiel für den nächsten Abend ab. Eine Stimme pro Person, kein Druck.'],
    ['Spielabende', 'Plant einen Abend mit Tag und Uhrzeit. Die Party sieht die Zeit in ihrer eigenen Zeitzone.'],
    ['Join-me-Einladung', 'Schick eine kurze Einladung, wenn du spielst. Wer will, kommt dazu; niemand wird gerufen.'],
    ['Duo-Quests', 'Zwei Personen, ein kleines gemeinsames Ziel. Der Fortschritt zählt nur, was ihr selbst abschließt.'],
    ['Spitzname', 'Gib Freunden einen Namen, den nur du siehst.'],
    ['Blockieren', 'Blockieren versteckt beide Seiten und sagt es niemandem.'],
    ['Leise gehen', 'Verlasse die Party oder die Freundesliste mit einem Druck. Keine Begründung, sofort wirksam.'],
  ] : [
    ['Friend list by friend code', 'Connect with a short friend code. Every connection needs approval from both sides.'],
    ['Party ready-up', 'Everyone in the party presses Ready when they are set. You see who is waiting and who is ready.'],
    ['One jump-in for the whole party', 'One press opens the Roblox start link for everyone in the party. Each person presses Play on their own device.'],
    ['Game night poll', 'Vote on the game for the next night. One vote each, no pressure.'],
    ['Play nights', 'Plan a night with a day and time. The party sees it in their own time zone.'],
    ['Join me invite', 'Send one short invite when you are playing. Whoever wants to join can; nobody is pinged without a choice.'],
    ['Duo quests', 'Two people, one small shared goal. Progress counts only what you both finish.'],
    ['Nickname', 'Give a friend a name only you see.'],
    ['Block', 'Blocking hides both sides and tells nobody.'],
    ['Leave quietly', 'Leave a party or the friends list with one press. No reason asked, effective at once.'],
  ];
  const body = `
${worldHero(lang, 'friends', {
    eyebrow: de ? 'FREUNDE · PARTY' : 'FRIENDS · PARTY',
    crumb: de ? 'Freunde' : 'Friends',
    title: de ? 'Freunde. Party. Ein Abend, der leicht startet.' : 'Friends. Party. One night that starts easy.',
    lead: esc(plainLine),
    tag: de ? 'Wochen-Board' : 'Weekly board',
  })}

<section class="section world-section" id="weekly-board" aria-labelledby="weekly-board-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px">
        <span class="eyebrow">${de ? 'Wöchentliches Freundes-Board · live' : 'Weekly friend board · live'}</span>
        <h2 id="weekly-board-title">${de ? 'Das wöchentliche Freundes-Board' : 'The weekly friend board'}</h2>
      </div>
      <div class="section-head__more">
        <p class="lead">${de ? '/friends öffnet auf einem Board dieser Woche, nicht auf einer Namensliste. Ein Blick zeigt dir, wo du unter deinen Freunden stehst.' : '/friends opens on a board of this week, not a list of names. One look shows where you stand among your friends.'}</p>
        <span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span>
      </div>
    </div>
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <ul class="clean-list clean-list--arrow world-board-rules">
          <li><b>${de ? 'Öffnet auf der Woche.' : 'Opens on the week.'}</b> ${de ? '/friends öffnet auf einem Board dieser Woche, nicht auf einer Namensliste.' : '/friends opens on a board of this week, not a list of names.'}</li>
          <li><b>${de ? 'Drei Boards.' : 'Three boards.'}</b> ${de ? 'Spielzeit, Sitzungen und längster Tag.' : 'Play time, sessions and longest day.'}</li>
          <li><b>${de ? 'Du bleibst sichtbar.' : 'You stay in view.'}</b> ${de ? 'Deine eigene Zeile erscheint immer, markiert, mit dem Abstand zur Zeile darüber.' : 'Your own row always shows, marked, with the gap to the row above.'}</li>
          <li><b>${de ? 'Dein Fenster.' : 'Your window.'}</b> ${de ? 'Bis zu 5 Zeilen über und 5 unter dir, danach kommt das ganze Board.' : 'Up to 5 rows above and 5 below you, then the full board.'}</li>
          <li><b>${de ? 'Start am Montag.' : 'Monday start.'}</b> ${de ? 'Die Woche beginnt am Montag um 00:00 Berliner Zeit, und die Karte zeigt, wann sie zurückgesetzt wird.' : 'The week starts Monday 00:00 Berlin time, and the card shows the reset time.'}</li>
          <li><b>${de ? 'Nur echtes Teilen.' : 'Only real sharing.'}</b> ${de ? 'Nur Freunde, die angenommen haben und Statistiken teilen, erscheinen. Blockierte, offene und nicht teilende Freunde hinterlassen keine Zeile und keine Zahl.' : 'Only friends who accepted and allow stats sharing appear. Blocked, pending and non-sharing friends leave no row and no count.'}</li>
          <li><b>${de ? 'Kurze Zahlen.' : 'Short numbers.'}</b> ${de ? 'Dauern zeigen höchstens zwei Teile; vergangene Zeit wird abgerundet, verbleibende Zeit aufgerundet.' : 'Durations show at most two parts; elapsed time rounds down and remaining time rounds up.'}</li>
        </ul>
        <p class="small muted">${de ? 'Die gezeichnete Beispielkarte daneben steht in Handybreite, mit festen Beispieldaten und ohne Screenshot eines echten Discord-Kontos.' : 'The drawn example card next to these lines sits at phone width. It uses fixed example data and is not a screenshot of a real Discord account.'}</p>
      </div>
      <div class="stack" style="gap:14px">
        <div class="world-board-stage">
          <div class="tc-phone" data-tc-sample="weekly-board">${tcWeeklyBoard(lang)}</div>
          <p class="small muted">${de ? 'Beispieldaten · Gezeichnete Karte, nicht klickbar.' : 'Example data · Drawn card, not clickable.'}</p>
        </div>
        <article class="info-card world-why" id="why-board" aria-labelledby="why-board-title">
          <h3 id="why-board-title">${de ? 'Warum ein Board, keine Liste' : 'Why a board, not a list'}</h3>
          <ul class="clean-list clean-list--arrow">
            <li>${de ? 'Ein Board beantwortet „Liege ich diese Woche vor meinen Freunden?“ auf einen Blick.' : 'A board answers “Am I ahead of my friends this week?” at a glance.'}</li>
            <li>${de ? 'Ein Board, eine Zahl, eine Woche: Du siehst deinen Platz und den Abstand.' : 'One board, one number, one week: you see your place and the gap.'}</li>
            <li>${de ? 'Das ganze Board ist einen Druck entfernt. Kein Feed, keine Kommentare, keine Likes.' : 'The full board stays one press away. No feed, no comments, no likes.'}</li>
          </ul>
        </article>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight world-section" id="friends-rule-title-section" aria-labelledby="friends-rule-title">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <h2 id="friends-rule-title">${de ? 'Erst die Regel, dann das Board.' : 'The rule first, then the board.'}</h2>
        <div class="note-card world-roblox-rule"><span class="example-tag">${de ? 'Roblox-Regeln 2026' : 'Roblox 2026 rules'}</span><p><b>${esc(robloxRule)}</b></p><p>${de ? 'PULSE fügt nie Roblox-Freunde hinzu, verknüpft keine Konten für dich und liest nicht den Live-Status eines anderen Kontos. Jede Person richtet ihr eigenes Konto selbst ein.' : 'PULSE never adds Roblox friends, never links accounts for you and never reads another account’s live status. Each person sets up their own account.'}</p></div>
        <p class="lead">${de ? 'Spielzeit erscheint nur auf dem wöchentlichen Freundes-Board und nur für Freunde, die angenommen haben und Statistiken teilen. Ein blockierter, offener oder nicht teilender Freund hinterlässt keine Zeile und keine Zahl. Alles andere bleibt das, was du selbst postest: deinen Freundescode, deinen Bereit-Status, deine Stimme bei der Umfrage oder deine Join-me-Einladung.' : 'Play time appears only on the weekly friend board, and only for friends who accepted and allow stats sharing. A blocked, pending or non-sharing friend leaves no row and no count. Everything else stays what you post yourself: your friend code, your ready state, your poll vote or your join-me invite.'}</p>
        <p>${de ? 'Die älteren privaten Boards und Teilen-Schalter bleiben auf der Seite <a href="' + base + '/boards">Freunde und Boards</a>. Nichts davon ändert sich.' : 'The older private boards and sharing switches stay on the <a href="' + base + '/boards">friends and boards</a> page. None of that changes.'}</p>
      </div>
      <div class="world-card world-party" role="group" aria-label="${de ? 'Beispiel-Partykarte mit Beispieldaten' : 'Example party card with example data'}">
        <div class="world-card__head"><b>${de ? 'Spielabend-Party' : 'Game night party'}</b><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <div class="world-party__code"><span>${de ? 'Party-Code' : 'Party code'}</span><code>PULSE-7K2Q</code><span class="tag tag--ghost">${de ? 'Beispiel' : 'Example'}</span></div>
        <ul class="world-friendlist">
          ${[['Example friend A', 'NOVA-4M8P', de ? 'Bereit' : 'Ready'], ['Example friend B', 'CROW-9T2L', de ? 'Bereit' : 'Ready'], ['Example friend C', 'MINT-6R3V', de ? 'Wartet' : 'Waiting']].map(([n, c, s]) => `<li><span class="hub-avatar hub-avatar--sm" aria-hidden="true">${esc(n.slice(-1))}</span><div><b>${esc(n)}</b><span>${esc(c)}</span></div><span class="world-ready${s === 'Waiting' || s === 'Wartet' ? ' world-ready--wait' : ''}">${esc(s)}</span></li>`).join('\n          ')}
        </ul>
        <div class="world-poll">
          <div class="world-poll__head"><b>${de ? 'Spieleabend-Umfrage' : 'Game night poll'}</b><span class="tiny-label">${de ? 'Beispiel' : 'Example'}</span></div>
          ${[['Harbor Builder', '2', '67%'], ['Skyforge Tycoon', '1', '33%']].map(([n, v, w]) => `<div class="world-poll__row"><span>${esc(n)}</span><span class="world-poll__bar" aria-hidden="true"><i style="width:${w}"></i></span><b>${v}</b></div>`).join('\n          ')}
        </div>
        <div class="world-party__foot">
          <span class="hub-jump">${de ? 'Jump in für die Party' : 'Jump in for the party'}</span>
          <span class="small muted">${de ? 'Öffnet Roblox auf jedem Gerät. Jeder drückt Play selbst.' : 'Opens Roblox on every device. Each person presses Play.'}</span>
        </div>
        <p class="small muted">${de ? 'Beispieldaten. Keine echten Freunde, Codes oder Stimmen.' : 'Example data. No real friends, codes or votes.'}</p>
      </div>
    </div>
  </div>
</section>

<section class="section world-section" id="party" aria-labelledby="party-title">
  <div class="wrap">
    ${worldSectionHead(de, de ? 'Was Freunde können' : 'What friends can do', de ? 'Zehn klare Möglichkeiten, alle leise.' : 'Ten clear things, all quiet.', de ? 'Jede Zeile ist eine Funktion, keine Pflicht. Du entscheidest, was du teilst.' : 'Each row is a feature, not an obligation. You decide what you share.')}
    <div class="grid grid--2 world-grid">
      ${items.map(([h, p], i) => `<article class="info-card world-feature"><span class="world-feature__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--deep world-section" id="party-preview" aria-labelledby="party-preview-title">
  <div class="wrap">
    <div class="two-col">
      <div class="world-card world-invite" role="group" aria-label="${de ? 'Beispiel für Join-me-Einladung und Duo-Quest mit Beispieldaten' : 'Example join me invite and duo quest with example data'}">
        <div class="world-card__head"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><span class="tag tag--ghost">${de ? 'Join me' : 'Join me'}</span></div>
        <p class="world-invite__line"><b>Example friend A</b> ${de ? 'lädt dich ein: „Ich bin in Harbor Builder. Komm dazu, wenn du willst.“' : 'invites you: “I am in Harbor Builder. Join if you want.”'}</p>
        <div class="world-invite__btns"><span class="hub-jump">${de ? 'Jump in' : 'Jump in'}</span><span class="world-ghostbtn">${de ? 'Nicht jetzt' : 'Not now'}</span></div>
        <hr class="neon-line">
        <div class="world-duo">
          <div class="world-duo__head"><b>${de ? 'Duo-Quest · Beispieldaten' : 'Duo quest · example data'}</b><span class="tag tag--ghost">${de ? '2 Personen' : '2 people'}</span></div>
          <p>${de ? 'Zwei gemeinsame Sitzungen abschließen' : 'Finish two sessions together'}</p>
          <div class="g-progress" aria-hidden="true"><span style="width:50%"></span></div>
          <span class="small muted">${de ? '1 von 2 · Beispieldaten' : '1 of 2 · example data'}</span>
        </div>
      </div>
      <div class="stack" style="gap:12px">
        <h2 id="party-preview-title">${de ? 'Eine Einladung. Kein Druck.' : 'One invite. No pressure.'}</h2>
        <p class="lead">${de ? 'Die Join-me-Einladung ist eine kurze Nachricht in der Party. Du entscheidest, ob du sie annimmst. Die Duo-Quest zählt nur eure gemeinsamen Sitzungen und zeigt keine Spielzeit des anderen.' : 'A join-me invite is one short message in the party. You choose whether to take it. The duo quest counts only your shared sessions and never shows the other person’s play time.'}</p>
        <ul class="clean-list clean-list--arrow">
          <li><b>${de ? 'Blockieren.' : 'Block.'}</b> ${de ? 'Versteckt beide Seiten und sagt es niemandem.' : 'Hides both sides and tells nobody.'}</li>
          <li><b>${de ? 'Spitzname.' : 'Nickname.'}</b> ${de ? 'Nur du siehst den Namen, den du vergibst.' : 'Only you see the name you give.'}</li>
          <li><b>${de ? 'Leise gehen.' : 'Leave quietly.'}</b> ${de ? 'Ein Druck, keine Begründung, sofort wirksam.' : 'One press, no reason asked, effective at once.'}</li>
        </ul>
        <p class="small muted">${de ? 'PULSE fügt nie Roblox-Freunde hinzu. Eine PULSE-Verbindung ist eine Zustimmung in Discord, keine Roblox-Freundschaft.' : 'PULSE never adds Roblox friends. A PULSE connection is an approval inside Discord, not a Roblox friendship.'}</p>
        <div class="btn-row">${linkArrow(base + '/quests', de ? 'Quests ansehen' : 'See the quests')}${linkArrow(base + '/creator', de ? 'Creator-Karte' : 'Creator deck')}</div>
      </div>
    </div>
  </div>
</section>
${worldFooter(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'friends', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* PULSE IN YOUR DMS (/dm and /de/dm) — site 4.6.0, bot 2.38.0        */
/* ---------------------------------------------------------------- */
/* Rules 2161-2170: 27 read commands work on a person's own account */
/* (bot DM, group DMs, any server); /forget works in the bot DM;    */
/* the other 17 write commands stay server-only.                    */
/* only; answers stay inside the person's own permissions; no page  */
/* claims a command works where it does not.                         */
const DM_GROUPS = [
  {
    id: 'today', glyph: 'beat',
    enTitle: 'Today and this week', deTitle: 'Heute und diese Woche',
    enLead: 'How long you played today, this week and overall, and when you play.',
    deLead: 'Wie lange du heute, diese Woche und insgesamt gespielt hast und wann du spielst.',
    names: ['today', 'week', 'now', 'timeline', 'heatmap', 'streak'],
  },
  {
    id: 'progress', glyph: 'peak',
    enTitle: 'Your progress', deTitle: 'Dein Fortschritt',
    enLead: 'Your Pulse Score, personal bests, badges, the top list and your history.',
    deLead: 'Dein Pulse Score, persönliche Bestwerte, Abzeichen, die Top-Liste und dein Verlauf.',
    names: ['pulse', 'records', 'badges', 'achievements', 'stats', 'top', 'last', 'history'],
  },
  {
    id: 'games', glyph: 'radar',
    enTitle: 'Games to find', deTitle: 'Spiele zum Finden',
    enLead: 'Look up a game, see what trends, read Roblox news and get picks for you.',
    deLead: 'Suche ein Spiel, sieh was trendet, lies Roblox-News und hol dir Tipps für dich.',
    names: ['game', 'trending', 'news', 'charts', 'radar', 'foryou', 'whatplay'],
  },
  {
    id: 'help', glyph: 'arc',
    enTitle: 'Ask, privacy and help', deTitle: 'Fragen, Datenschutz und Hilfe',
    enLead: 'Ask a question, get your recap, open the privacy card and help hub, try the demo and open your HUB.',
    deLead: 'Stell eine Frage, hol dir deinen Rückblick, öffne die Datenschutz-Karte und den Hilfe-Hub, probier die Demo und öffne deinen HUB.',
    names: ['ask', 'recap', 'help', 'privacy', 'demo', 'hub'],
  },
];
const DM_GROUP_NAMES = DM_GROUPS.flatMap((g) => g.names);
if (DM_GROUP_NAMES.length !== DM_READ_COMMANDS.length || new Set(DM_GROUP_NAMES).size !== DM_GROUP_NAMES.length || DM_READ_COMMANDS.some((n) => !DM_GROUP_NAMES.includes(n))) {
  throw new Error('DM page groups must list every read command exactly once');
}
const DM_BY_NAME = new Map(COMMANDS.map((c) => [c.name, c]));

export function dmPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('dm', de);
  const base = de ? '/de' : '';
  const reads = COMMANDS.filter((c) => c.dm === 'read');
  const writes = COMMANDS.filter((c) => c.dm === 'write');
  const botDmWrites = COMMANDS.filter((c) => c.dm === 'bot-dm');
  if (reads.length !== DM_READ_COMMANDS.length || writes.length !== BOT_FACTS.writeCommands || botDmWrites.length !== 1) {
    throw new Error(`DM page counts: ${reads.length} read + ${botDmWrites.length} bot-DM write + ${writes.length} write`);
  }
  const plainLine = de
    ? `Bot ${CONFIG.botVersion} lässt 28 Befehle ohne Server laufen: 27 Lese-Befehle auf deinem eigenen Discord-Konto in der Bot-DM, in Gruppen-DMs und in jedem Server, dazu /forget in der Bot-DM. Kein Server, kein Admin, keine Einladung.`
    : `Bot ${CONFIG.botVersion} lets 28 commands work without a server: 27 read commands on your own Discord account in the bot DM, in group DMs and in any server, plus /forget in the bot DM. No server, no admin, no invite.`;
  const groupHtml = DM_GROUPS.map((g) => {
    const list = g.names.map((name) => {
      const c = DM_BY_NAME.get(name);
      const t = de && c.de ? c.de : c;
      return `<li class="dm-cmd"><span class="dm-cmd__name"><span class="glyph glyph--sm" aria-hidden="true">${esc(c.glyph)}</span><code>/${esc(name)}</code></span><span class="dm-cmd__line">${esc(t.line)}</span></li>`;
    }).join('\n        ');
    return `<article class="info-card dm-group" id="dm-${g.id}">
        <h3 class="dm-group__title">${glyphTag(g.glyph)} ${esc(de ? g.deTitle : g.enTitle)}</h3>
        <p class="small muted">${esc(de ? g.deLead : g.enLead)}</p>
        <ul class="dm-cmd-list">
        ${list}
        </ul>
      </article>`;
  }).join('\n      ');
  const ruleItems = de ? [
    ['Lese-Befehle gehen beide Wege.', 'Im Server und auf deinem eigenen Konto: Bot-DM, Gruppen-DM und jeder Server.'],
    ['Ein Schreib-Befehl funktioniert in der Bot-DM.', '/forget löscht nur deine eigenen Daten nach einem Bestätigungsknopf. Andere Klicker, auch der Server-Inhaber, werden abgelehnt.'],
    ['Die anderen Schreib-Befehle bleiben nur im Server.', `Die anderen ${BOT_FACTS.writeCommands} Schreib- und Team-Befehle brauchen einen Server. Ohne Server antworten sie mit einer kurzen Zeile mit dem Einladungslink und ändern nichts.`],
    ['Antworten bleiben in deinen Rechten.', 'PULSE zeigt nur, was du sehen darfst, und nie die Daten einer anderen Person.'],
    ['Keine falsche Behauptung.', 'Kein Befehl wird als dort verfügbar gezeigt, wo er nicht funktioniert.'],
  ] : [
    ['Read commands go both ways.', 'In a server and on your own account: bot DM, group DM and any server.'],
    ['One write works in the bot DM.', '/forget deletes only your own data after one confirm press. Any other clicker, including the server owner, is refused.'],
    ['The other write commands stay server-only.', `The other ${BOT_FACTS.writeCommands} write and staff commands need a server. With no server they answer one short line with the invite link and change nothing.`],
    ['Answers stay inside your permissions.', 'PULSE shows only what you are allowed to see, and never another person’s data.'],
    ['No false claims.', 'No command is ever shown as working somewhere it does not.'],
  ];
  const body = `
${worldHero(lang, 'dm', {
    eyebrow: de ? `PULSE IN DEINEN DMS · BOT ${CONFIG.botVersion}` : `PULSE IN YOUR DMS · BOT ${CONFIG.botVersion}`,
    crumb: de ? 'PULSE in deinen DMs' : 'PULSE in your DMs',
    title: de ? 'PULSE in deinen DMs. Kein Server. Kein Admin.' : 'PULSE in your DMs. No server. No admin.',
    lead: esc(plainLine),
    tag: de ? '28 Befehle ohne Server' : '28 commands without a server',
  })}

<section class="section world-section" id="dm-what" aria-labelledby="dm-what-title">
  <div class="wrap">
    ${worldSectionHead(de, de ? `Was ohne Server funktioniert · Bot ${CONFIG.botVersion}` : `What works without a server · bot ${CONFIG.botVersion}`, de ? 'Lesen geht überall. /forget geht in der Bot-DM.' : 'Reading works anywhere. /forget works in the bot DM.', de ? '27 Lese-Befehle sind für dein eigenes Discord-Konto freigeschaltet, dazu /forget in der Bot-DM.' : '27 read commands are open on your own Discord account, plus /forget in the bot DM.')}
    <div class="grid grid--3 dm-what-grid">
      <article class="info-card"><span class="eyebrow">${de ? 'Dein Konto' : 'Your account'}</span><h3>${de ? 'Kein Server, kein Admin.' : 'No server, no admin.'}</h3><p>${de ? '27 Lese-Befehle laufen auf deinem eigenen Discord-Konto: in der Bot-DM, in Gruppen-DMs und in jedem Server. /forget läuft in der Bot-DM. Keine Einladung, keine Admin-Rechte.' : '27 read commands work on your own Discord account: in the bot DM, in group DMs and in any server. /forget works in the bot DM. No invite, no admin rights.'}</p></article>
      <article class="info-card"><span class="eyebrow">${de ? 'Private Antwort' : 'Private answer'}</span><h3>${de ? 'Nur du siehst die Karte.' : 'Only you see the card.'}</h3><p>${de ? 'Antworten sind privat. Nur du siehst die Karte, und Antworten bleiben in deinen eigenen Rechten.' : 'Answers are private. Only you see the card, and every answer stays inside your own permissions.'}</p></article>
      <article class="info-card"><span class="eyebrow">${de ? 'Sprache' : 'Language'}</span><h3>${de ? 'Deine gespeicherte Sprache.' : 'Your saved language.'}</h3><p>${de ? 'PULSE antwortet in deiner gespeicherten Sprache, sonst auf Englisch. Die Server-Sprache zählt nie.' : 'PULSE answers in your saved language, else in English. The server language never decides.'}</p></article>
    </div>
    <div class="note-card dm-write-line mt-16" data-dm-write-line>
      <div class="tag-row"><span class="tag tag--ghost">${de ? 'Nur im Server' : 'Server only'}</span><span class="tag tag--ghost">${BOT_FACTS.writeCommands} ${de ? 'Schreib- und Team-Befehle' : 'write and staff commands'}</span></div>
      <p class="mt-8"><b>${de ? `Die ${BOT_FACTS.writeCommands} Schreib- und Team-Befehle brauchen einen Server.` : `The ${BOT_FACTS.writeCommands} write and staff commands need a server.`}</b> ${de ? 'Ohne Server antworten sie mit einer kurzen Zeile mit dem Einladungslink und ändern nichts.' : 'With no server they answer one short line with the invite link and change nothing.'}</p>
      <p class="mt-8" data-dm-bot-write><b>${de ? 'Ein Schreib-Befehl funktioniert in der Bot-DM: /forget.' : 'One write command works in the bot DM: /forget.'}</b> ${de ? 'Er löscht nur deine eigenen Daten nach einem Bestätigungsknopf und lehnt jeden anderen Klicker ab, auch den Server-Inhaber.' : 'It deletes only your own data after one confirm press and refuses any other clicker, including the server owner.'}</p>
    </div>
  </div>
</section>

<section class="section world-section" id="dm-how" aria-labelledby="dm-how-title">
  <div class="wrap">
    ${worldSectionHead(de, de ? 'Zwei Schritte' : 'Two steps', de ? 'Klick den Nutzerlink. Tippe dann /today.' : 'Click the user link. Then type /today.', de ? 'Der Nutzerlink ist dieselbe App mit dem Bereich applications.commands und integration_type=1.' : 'The user link is the same app with the applications.commands scope and integration_type=1.')}
    <div class="two-col dm-how-grid">
      <div class="stack" style="gap:12px">
        <article class="info-card dm-step" id="dm-step-1">
          <span class="dm-step__num" aria-hidden="true">${de ? 'Schritt 1' : 'Step 1'}</span>
          <h3>${de ? 'Klick den Nutzerlink.' : 'Click the user link.'}</h3>
          <p>${de ? 'Füge PULSE zu deinem eigenen Discord-Konto hinzu. Der Link nutzt nur den Bereich applications.commands, kein Bot-Recht und keine Admin-Rechte.' : 'Add PULSE to your own Discord account. The link uses the applications.commands scope only: no bot permission and no admin rights.'}</p>
          <p><a class="btn btn--primary" href="${att(CONFIG.userInviteUrl)}" target="_blank" rel="noopener">${de ? 'Füge PULSE hinzu' : 'Add PULSE'} <span class="arr" aria-hidden="true">↗</span></a></p>
          <p class="dm-url"><code>${esc(CONFIG.userInviteUrl)}</code></p>
        </article>
        <article class="info-card dm-step" id="dm-step-2">
          <span class="dm-step__num" aria-hidden="true">${de ? 'Schritt 2' : 'Step 2'}</span>
          <h3>${de ? 'Tippe /today in der DM.' : 'Type /today in the DM.'}</h3>
          <p>${de ? 'Öffne die PULSE-DM, eine Gruppen-DM oder einen beliebigen Server und tippe /today. PULSE antwortet mit einer privaten Karte.' : 'Open the PULSE DM, a group DM or any server and type /today. PULSE answers with a private card.'}</p>
          <ul class="clean-list clean-list--arrow">
            <li>${de ? '<code>/today</code> zeigt die gezählte Spielzeit von heute.' : '<code>/today</code> shows counted play today.'}</li>
            <li>${de ? 'In /help findest du eine Konto-Zeile mit demselben Nutzerlink.' : '/help adds an account line with the same user link.'}</li>
            <li>${de ? `Auf <a href="${base}/commands">/commands</a> trägt jeder Lese-Befehl die Marke „Funktioniert in deinen DMs“ und /forget trägt „Funktioniert in der Bot-DM“.` : `On <a href="${base}/commands">/commands</a> every read command carries the mark “Works in your DMs” and /forget carries “Works in the bot DM”.`}</li>
          </ul>
        </article>
      </div>
      <div class="stack" style="gap:14px">
        <div class="world-board-stage">
          <div class="tc-phone" data-tc-sample="dm">${tcDmCard(lang)}</div>
          <p class="small muted">${de ? 'Beispieldaten · Gezeichnete Karte, nicht klickbar.' : 'Example data · Drawn card, not clickable.'}</p>
        </div>
        <p class="small muted">${de ? 'Die Karte steht in Handybreite (390 px), mit dunklem Glas, rotem Balken links und festen Beispieldaten.' : 'The card sits at phone width (390 px), with dark glass, a red left bar and fixed example data.'}</p>
      </div>
    </div>
  </div>
</section>

<section class="section world-section" id="dm-commands" aria-labelledby="dm-commands-title">
  <div class="wrap">
    ${worldSectionHead(de, de ? `${BOT_FACTS.readCommands} Befehle ohne Server: 27 Lese-Befehle und /forget` : `${BOT_FACTS.readCommands} commands without a server: 27 read commands and /forget`, de ? 'Alle Lese-Befehle in einfachen Worten.' : 'All read commands in plain words.', de ? 'Vier Gruppen. Jeder Befehl hier funktioniert in deinen DMs, in Gruppen-DMs und in jedem Server.' : 'Four groups. Every command here works in your DMs, in group DMs and in any server.')}
    <div class="dm-groups">
      ${groupHtml}
    </div>
    <p class="small muted mt-16">${de ? `Diese Seite zeigt ${reads.length} Lese-Befehle. Ein Schreib-Befehl funktioniert in der Bot-DM: /forget löscht nur deine eigenen Daten nach einem Bestätigungsknopf. Die anderen ${writes.length} Schreib- und Team-Befehle brauchen einen Server; auf <a href="${base}/commands">/commands</a> tragen sie die Marke „Nur im Server“.` : `This page lists ${reads.length} read commands. One write command works in the bot DM: /forget deletes only your own data after one confirm press. The other ${writes.length} write and staff commands need a server; on <a href="${base}/commands">/commands</a> they carry the mark “Server only”.`}</p>
  </div>
</section>

<section class="section section--tight world-section" id="dm-rules" aria-labelledby="dm-rules-title">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <h2 id="dm-rules-title">${de ? 'Was immer wahr bleibt.' : 'What stays true.'}</h2>
        <ul class="clean-list clean-list--arrow dm-rules">
          ${ruleItems.map(([h, p]) => `<li><b>${esc(h)}</b> ${esc(p)}</li>`).join('\n          ')}
        </ul>
      </div>
      <div class="info-card">
        <span class="eyebrow">${de ? 'Hilfe und Befehle' : 'Help and commands'}</span>
        <h3>${de ? '/help ergänzt eine Konto-Zeile.' : '/help adds an account line.'}</h3>
        <p>${de ? 'Der Hilfe-Hub von PULSE funktioniert auch in deiner DM. Die Konto-Zeile zeigt denselben Nutzerlink mit integration_type=1, und das Thema Befehle listet die echten Slash-Befehle.' : 'PULSE’s help hub works in your DM too. The account line shows the same user link with integration_type=1, and the Commands topic lists the real slash commands.'}</p>
        <div class="tag-row"><span class="tag tag--ghost">Bot ${CONFIG.botVersion}</span><span class="tag tag--ghost">${BOT_FACTS.tests} ${de ? 'Tests in' : 'tests in'} ${BOT_FACTS.testFiles} ${de ? 'Testdateien' : 'test files'}</span></div>
        <div class="btn-row"><a class="btn btn--ghost btn--sm" href="${base}/tutorial#step-2">${de ? 'Tutorial-Schritt 2' : 'Tutorial step 2'}</a><a class="btn btn--ghost btn--sm" href="${base}/commands">${de ? 'Alle Befehle' : 'All commands'}</a></div>
      </div>
    </div>
  </div>
</section>

${worldFooter(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'dm', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* 4. QUESTS (/quests and /de/quests)                                */
/* ---------------------------------------------------------------- */
export function questsPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('quests', de);
  const base = de ? '/de' : '';
  const plainLine = de ? 'Keine Bestenlisten, kein Kaufen, kein Nörgeln.' : 'no leaderboards, no buying, no nagging';
  const body = `
${worldHero(lang, 'quests', {
    eyebrow: 'QUESTS · STREAK',
    crumb: de ? 'Quests' : 'Quests',
    title: de ? 'Kleine Quests. Kein Druck.' : 'Small quests. No pressure.',
    lead: de
      ? 'Tages- und Wochenquests, höchstens drei pro Woche, Duo-Quests, Abzeichen und Serien-Frierer, die du dir durch Spielen verdienst.'
      : 'Daily and weekly quests, at most three a week, duo quests, badges and streak freezes you earn by playing.',
    tag: de ? 'Leise Quests' : 'Quiet quests',
  })}

<section class="section section--tight world-section" id="quests" aria-labelledby="quests-title">
  <div class="wrap">
    <p class="world-plain-line" data-world-line="quests">${esc(plainLine)}</p>
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><h2 id="quests-title">${de ? 'So sieht eine Quest-Karte aus.' : 'This is what a quest card looks like.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Jede Zahl auf dieser Karte ist Beispieldaten. Echte Quests kommen aus deinen eigenen gezählten Sitzungen.' : 'Every number on this card is example data. Real quests come from your own counted sessions.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="two-col">
      <div class="world-card world-quests" role="group" aria-label="${de ? 'Beispiel-Questkarte mit Beispieldaten' : 'Example quest card with example data'}">
        <div class="world-card__head"><b>${de ? 'Deine Quests' : 'Your quests'}</b><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <div class="world-quest">
          <div><span class="tag tag--ghost">${de ? 'Täglich' : 'Daily'}</span><b>${de ? 'Spiele 20 Minuten' : 'Play 20 minutes'}</b></div>
          <span class="world-quest__done">${de ? 'Fertig' : 'Done'}</span>
        </div>
        <div class="world-quest">
          <div><span class="tag tag--ghost">${de ? 'Wöchentlich' : 'Weekly'}</span><b>${de ? 'Probiere ein neues Spiel' : 'Try one new game'}</b></div>
          <span class="world-quest__progress">0 / 1</span>
        </div>
        <div class="world-quest">
          <div><span class="tag tag--ghost">${de ? 'Duo' : 'Duo'}</span><b>${de ? 'Zwei Sitzungen zusammen' : 'Two sessions together'}</b></div>
          <span class="world-quest__progress">1 / 2</span>
        </div>
        <div class="world-quest-meta"><span>${de ? 'Höchstens 3 Quests pro Woche' : 'At most 3 quests a week'}</span><span>${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <hr class="neon-line">
        <div class="world-freeze"><span class="hub-avatar hub-avatar--sm" aria-hidden="true">◈</span><div><b>${de ? 'Serien-Frierer' : 'Streak freeze'}</b><span>${de ? 'Verdient durch Spielen · im Beispiel 1 übrig' : 'Earned by playing · 1 left in this example'}</span></div></div>
      </div>
      <div class="stack" style="gap:12px">
        <div class="sub-list">
          <div class="sub-item"><b>${de ? 'Täglich und wöchentlich.' : 'Daily and weekly.'}</b><p>${de ? 'Kurze tägliche und wöchentliche Quests. Höchstens drei pro Woche, damit die Liste klein bleibt.' : 'Short daily and weekly quests. At most three a week, so the list stays small.'}</p></div>
          <div class="sub-item"><b>${de ? 'Duo-Quests.' : 'Duo quests.'}</b><p>${de ? 'Ein kleines gemeinsames Ziel für zwei Personen. Fortschritt zählt nur, was ihr abschließt.' : 'One small shared goal for two people. Progress counts only what you finish.'}</p></div>
          <div class="sub-item"><b>${de ? 'Abzeichen und Serien-Frierer.' : 'Badges and streak freezes.'}</b><p>${de ? 'Abzeichen kommen aus echten Sitzungen. Serien-Frierer verdienst du dir durch Spielen; du kannst sie nicht kaufen.' : 'Badges come from real sessions. Streak freezes are earned by playing; you cannot buy them.'}</p></div>
        </div>
        <p class="small muted">${de ? 'Keine Bestenliste anderer Personen. Nichts wird zurückgekauft.' : 'No leaderboards of other people. Nothing can be bought back.'}</p>
      </div>
    </div>
  </div>
</section>

<section class="section world-section" id="pause" aria-labelledby="pause-title">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <h2 id="pause-title">${de ? 'Pause: /pause streak' : 'Pause: /pause streak'}</h2>
        <p class="lead">${de ? '<span class="mono">/pause streak</span> stoppt den Zähler. Nichts geht verloren: deine Serie bleibt, wie sie ist, bis du wieder spielst.' : '<span class="mono">/pause streak</span> stops the counter. Nothing is lost: your streak stays as it is until you play again.'}</p>
        <ul class="clean-list clean-list--arrow">
          <li><b>${de ? 'Stoppt den Zähler.' : 'Stops the counter.'}</b> ${de ? 'Der Tag zählt nicht als verpasst.' : 'The day does not count as missed.'}</li>
          <li><b>${de ? 'Nichts geht verloren.' : 'Nothing is lost.'}</b> ${de ? 'Deine aktuelle Serie bleibt erhalten.' : 'Your current streak stays safe.'}</li>
          <li><b>${de ? 'Kein Kaufen, kein Zurückkaufen.' : 'No buying, no buying back.'}</b> ${de ? 'Frierer verdienst du nur durch Spielen.' : 'Freezes are earned only by playing.'}</li>
        </ul>
        <div class="chip-row">${esc('')}<code class="cmd-chip">/pause streak</code></div>
        <p class="small muted">${de ? 'Beispielzeile. Der echte Befehl läuft in Discord.' : 'Example line. The real command runs in Discord.'}</p>
      </div>
      <div class="world-card world-pause" role="group" aria-label="${de ? 'Beispielkarte für /pause streak mit Beispieldaten' : 'Example /pause streak card with example data'}">
        <div class="world-card__head"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><span class="tag tag--ghost">${de ? 'Pause' : 'Paused'}</span></div>
        <span class="world-pause__big">12 ${de ? 'Tage' : 'days'}</span>
        <p class="world-pause__line">${de ? 'Serie pausiert · nichts verloren' : 'Streak paused · nothing lost'}</p>
        <p class="small muted">${de ? 'Beispiel: Die Serie bleibt bei 12 Tagen, bis du wieder spielst.' : 'Example: the streak stays at 12 days until you play again.'}</p>
      </div>
    </div>
  </div>
</section>
${worldFooter(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'quests', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* 5. PASSPORT (/passport and /de/passport)                          */
/* ---------------------------------------------------------------- */
export function passportPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('passport', de);
  const base = de ? '/de' : '';
  const body = `
${worldHero(lang, 'passport', {
    eyebrow: 'PASSPORT · PROFIL',
    crumb: 'Passport',
    title: de ? 'Dein Roblox-Verlauf auf einer Karte.' : 'Your Roblox story, on one card.',
    lead: de
      ? 'Deine eigene Profilkarte: Avatar, Abzeichen, Meilensteine, gespielte Spiele und ein Teilen-Bild. Was PULSE nie zeigt, steht direkt auf der Karte.'
      : 'Your own profile card: avatar, badges, milestones, games you played and one share image. What PULSE never shows sits on the card itself.',
    tag: de ? 'Eigene Karte' : 'Your own card',
  })}

<section class="section section--tight world-section" id="passport" aria-labelledby="passport-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><h2 id="passport-title">${de ? 'Dein Passport.' : 'Your passport.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Eine echte HTML/CSS-Karte mit Beispieldaten. Kein echtes Konto, keine echten Roblox-Bilder.' : 'One real HTML/CSS card with example data. No real account, no real Roblox images.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="two-col">
      <div class="world-card passport-card" role="group" aria-label="${de ? 'Beispiel-Passport-Karte mit Beispieldaten' : 'Example passport card with example data'}">
        <div class="world-card__head"><span class="hub-brand"><span class="hub-mark" aria-hidden="true">●</span>PULSE PASSPORT</span><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <div class="passport-id">
          <span class="passport-avatar" aria-hidden="true">EP</span>
          <div>
            <b>ExamplePlayer</b>
            <span>${de ? 'Dabei seit 12. März 2021 (Beispiel)' : 'Joined 12 Mar 2021 (example)'}</span>
            <span class="tag tag--ghost">${de ? 'Level 18 · Beispiel' : 'Level 18 · example'}</span>
          </div>
        </div>
        <div class="passport-block">
          <span class="passport-label">${de ? 'Abzeichen' : 'Badges'}</span>
          <div class="passport-badges">
            <span class="passport-badge">${de ? 'Erste Stunde' : 'First Hour'}</span>
            <span class="passport-badge">${de ? 'Sieben-Tage-Serie' : 'Seven-Day Streak'}</span>
            <span class="passport-badge">${de ? 'Spiele-Entdecker' : 'Game Explorer'}</span>
            <span class="passport-badge passport-badge--more">+2</span>
          </div>
        </div>
        <div class="passport-block">
          <span class="passport-label">${de ? 'Meilensteine' : 'Milestones'}</span>
          <ul class="passport-milestones">
            <li><b>26</b> ${de ? 'Profil-Meilensteine im Katalog' : 'profile milestones in the catalogue'}</li>
            <li><b>12</b> ${de ? 'Tage aktuelle Serie (Beispiel)' : 'day current streak (example)'}</li>
            <li><b>5</b> ${de ? 'verschiedene Spiele (Beispiel)' : 'different games (example)'}</li>
          </ul>
        </div>
        <div class="passport-block">
          <span class="passport-label">${de ? 'Gespielte Spiele' : 'Games played'}</span>
          <ul class="passport-games">
            <li><span>Harbor Builder</span><b>9h 20m</b></li>
            <li><span>Skyforge Tycoon</span><b>5h 05m</b></li>
            <li><span>Neon Obby Rush</span><b>2h 35m</b></li>
          </ul>
        </div>
        <div class="passport-share">
          <div class="passport-share__preview" aria-hidden="true"><span>PULSE</span><b>ExamplePlayer</b><i>${de ? 'Teilen-Bild (Beispiel)' : 'Share image (example)'}</i></div>
          <div><b>${de ? 'Teilen-Bild' : 'Share image'}</b><span class="small muted">${de ? 'Ein Bild, nur auf Knopfdruck. Beispieldaten.' : 'One image, only when pressed. Example data.'}</span></div>
        </div>
        ${honestyLine('world-honesty')}
        <p class="small muted">${de ? 'Beispieldaten. Keine echten Kontodaten.' : 'Example data. No real account data.'}</p>
      </div>
      <div class="stack" style="gap:12px">
        <div class="info-card"><h3>${de ? 'Was auf deiner Karte steht' : 'What is on your card'}</h3><ul class="clean-list clean-list--arrow"><li>${de ? 'Deine eigene Profilkarte.' : 'Your own profile card.'}</li><li>${de ? 'Avatar und Name.' : 'Avatar and name.'}</li><li>${de ? 'Abzeichen aus echten Sitzungen.' : 'Badges from real sessions.'}</li><li>${de ? 'Meilensteine und gespielte Spiele.' : 'Milestones and games you played.'}</li><li>${de ? 'Ein Teilen-Bild, nur auf Knopfdruck.' : 'One share image, only when pressed.'}</li></ul></div>
        <div class="note-card world-never"><span class="tag tag--solid">${de ? 'Das zeigt PULSE nie' : 'PULSE never shows'}</span>
          <ul class="clean-list clean-list--x">
            <li>${de ? 'Passwort' : 'Password'}</li>
            <li>${de ? 'Inventar' : 'Inventory'}</li>
            <li>Robux</li>
            <li>${de ? 'Trades' : 'Trades'}</li>
            <li>${de ? 'Private Nachrichten' : 'Private messages'}</li>
          </ul>
          ${de ? '<p class="small">PULSE kann dein Roblox-Passwort, dein Inventar, deine Robux, deine Trades und deine privaten Nachrichten nicht sehen.</p>' : ''}
        </div>
        <p class="small">${linkArrow(base + '/search', de ? 'Spielersuche ansehen' : 'See player search')}${linkArrow(base + '/profile', de ? 'Die große Profilkarte' : 'The full profile card')}</p>
      </div>
    </div>
  </div>
</section>
${worldFooter(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'passport', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* 6. SEARCH (/search and /de/search)                                */
/* ---------------------------------------------------------------- */
export function searchPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('search', de);
  const base = de ? '/de' : '';
  const why = de
    ? 'Warum: Der Online-Status kann verraten, wann jemand zu Hause und allein ist. Deshalb zeigt PULSE ihn nur deinem eigenen Konto, und der Privatmodus kann ihn verbergen.'
    : 'Why: online status can reveal when a person is home and alone, so PULSE shows it only to your own account and lets privacy mode hide it.';
  const body = `
${worldHero(lang, 'search', {
    eyebrow: 'SEARCH · PUBLIC PROFILE',
    crumb: de ? 'Suche' : 'Search',
    title: de ? 'Spieler suchen. Nur öffentliche Fakten.' : 'Search a player. Public facts only.',
    lead: de
      ? 'Die Suche zeigt öffentliche Profilangaben: Avatar, Name, Beitrittsdatum und Abzeichen. Live-Status gehört nur dir.'
      : 'Search shows public profile info only: avatar, name, joined date and badges. Live status belongs to your own account.',
    tag: de ? 'Öffentlich' : 'Public only',
  })}

<section class="section section--tight world-section" id="search" aria-labelledby="search-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><h2 id="search-title">${de ? 'So sieht eine Spielersuche aus.' : 'This is what player search looks like.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Das Suchfeld und die Karte sind Beispieldaten. Die echte Suche läuft in Discord.' : 'The search box and card are example data. The real search runs in Discord.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="two-col">
      <div class="world-card world-search" role="group" aria-label="${de ? 'Beispiel-Spielersuche mit Beispieldaten' : 'Example player search with example data'}">
        <div class="world-card__head"><b>${de ? 'Spielersuche' : 'Player search'}</b><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <div class="world-searchbox"><span aria-hidden="true">›</span><span>ExamplePlayer</span><span class="tag tag--ghost">${de ? 'Beispiel' : 'Example'}</span></div>
        <div class="world-result">
          <span class="passport-avatar passport-avatar--sm" aria-hidden="true">EP</span>
          <div class="world-result__body">
            <b>ExamplePlayer</b>
            <span>${de ? 'Beigetreten am 12. März 2021 (Beispiel)' : 'Joined 12 Mar 2021 (example)'}</span>
            <div class="passport-badges">
              <span class="passport-badge">${de ? 'Erste Stunde' : 'First Hour'}</span>
              <span class="passport-badge">${de ? 'Sieben-Tage-Serie' : 'Seven-Day Streak'}</span>
              <span class="passport-badge">${de ? 'Zehn Stunden' : 'Ten Hours'}</span>
            </div>
          </div>
        </div>
        <p class="small muted">${de ? 'Nur öffentliche Profilangaben: Avatar, Name, Beitrittsdatum, Abzeichen. Beispieldaten.' : 'Public profile info only: avatar, name, joined date, badges. Example data.'}</p>
      </div>
      <div class="stack" style="gap:12px">
        <div class="sub-list">
          <div class="sub-item"><b>${de ? 'Avatar' : 'Avatar'}</b><p>${de ? 'Das öffentliche Profilbild.' : 'The public profile image.'}</p></div>
          <div class="sub-item"><b>${de ? 'Name' : 'Name'}</b><p>${de ? 'Der öffentliche Anzeigename.' : 'The public display name.'}</p></div>
          <div class="sub-item"><b>${de ? 'Beitrittsdatum' : 'Joined date'}</b><p>${de ? 'Wann das Roblox-Konto erstellt wurde.' : 'When the Roblox account was created.'}</p></div>
          <div class="sub-item"><b>${de ? 'Abzeichen' : 'Badges'}</b><p>${de ? 'Die öffentlichen PULSE-Abzeichen.' : 'The public PULSE badges.'}</p></div>
        </div>
        <p class="small muted">${de ? 'Keine Spielzeit, keine Live-Aktivität und keine privaten Angaben einer anderen Person.' : 'No play time, no live activity and no private details of another person.'}</p>
      </div>
    </div>
  </div>
</section>

<section class="section world-section" id="status" aria-labelledby="status-title">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <h2 id="status-title">${de ? 'Online, im Spiel, offline: nur dein eigenes Konto.' : 'Online, in a game, offline: your own account only.'}</h2>
        <p class="lead">${de ? 'Der Status „Online“, „In einem Spiel“ oder „Offline“ ist nur für dein eigenes Konto sichtbar. Der Privatmodus kann ihn verbergen.' : 'The status “Online”, “In a game” or “Offline” is shown for your own account only. Privacy mode can hide it.'}</p>
        <p class="world-why">${esc(why)}</p>
        <div class="note-card"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><p>${de ? 'Der Status unten ist ein Beispiel für dein eigenes Konto. Kein Status einer anderen Person.' : 'The status below is an example for your own account. Never another person’s status.'}</p></div>
      </div>
      <div class="world-card world-privacy" role="group" aria-label="${de ? 'Beispiel für den eigenen Status und Privatmodus mit Beispieldaten' : 'Example own status and privacy mode with example data'}">
        <div class="world-card__head"><b>${de ? 'Dein eigener Status' : 'Your own status'}</b><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <div class="world-status-row"><span class="hub-dot" aria-hidden="true"></span><span>${de ? 'Online · sichtbar nur für dich' : 'Online · visible only to you'}</span><span class="tag tag--ghost">${de ? 'Beispiel' : 'Example'}</span></div>
        <div class="world-status-row"><span class="hub-dot hub-dot--muted" aria-hidden="true"></span><span>${de ? 'In einem Spiel · Harbor Builder (Beispiel)' : 'In a game · Harbor Builder (example)'}</span><span class="tag tag--ghost">${de ? 'Beispiel' : 'Example'}</span></div>
        <hr class="neon-line">
        <div class="world-toggle-row"><div><b>${de ? 'Privatmodus' : 'Privacy mode'}</b><span class="small muted">${de ? 'Verbirgt deinen Status vor jedem anderen.' : 'Hides your status from everyone else.'}</span></div><span class="world-toggle" aria-hidden="true"><i></i></span></div>
        <p class="small muted">${de ? 'Nur dein Konto. Andere sehen diesen Status nie.' : 'Your account only. Other people never see this status.'}</p>
      </div>
    </div>
  </div>
</section>
${worldFooter(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'search', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* 7. CREATOR (/creator and /de/creator)                             */
/* ---------------------------------------------------------------- */
export function creatorPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('creator', de);
  const base = de ? '/de' : '';
  const body = `
${worldHero(lang, 'creator', {
    eyebrow: 'CREATOR · GAME DECK',
    crumb: 'Creator',
    title: de ? 'Die öffentlichen Zahlen deines Spiels. Nichts Privates.' : 'Your game’s public numbers. Nothing private.',
    lead: de
      ? 'Das Creator-Deck für dein eigenes Spiel: Spieler jetzt, Besuche, Likes, Favoriten, Erstelldatum, Meilensteine und eine Jump-in-Vorschau.'
      : 'The creator deck for your own game: players now, visits, likes, favourites, created date, milestones and one Jump in preview.',
    tag: de ? 'Nur öffentlich' : 'Public only',
  })}

<section class="section section--tight world-section" id="creator" aria-labelledby="creator-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><h2 id="creator-title">${de ? 'So sieht das Creator-Deck aus.' : 'This is what the creator deck looks like.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Ein Beispiel-Deck in HTML/CSS. Jede Zahl ist Beispieldaten, keine echten Roblox-Daten und kein Umsatz.' : 'An example deck in HTML/CSS. Every number is example data, not live Roblox data and not revenue.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="two-col">
      <div class="world-card world-creator" role="group" aria-label="${de ? 'Beispiel-Creator-Deck mit Beispieldaten' : 'Example creator deck with example data'}">
        <div class="world-card__head"><b>Creator deck</b><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <div class="world-gamecard__top"><span class="world-game-art" aria-hidden="true">H</span><div><b>Harbor Builder</b><span>${de ? 'Beispielspiel · eigene Kreation' : 'Example game · your own creation'}</span></div></div>
        <dl class="world-facts world-facts--creator">
          <div><dt>${de ? 'Spieler jetzt' : 'Players now'}</dt><dd>12.4K</dd></div>
          <div><dt>${de ? 'Besuche' : 'Visits'}</dt><dd>48.2M</dd></div>
          <div><dt>${de ? 'Likes' : 'Likes'}</dt><dd>92%</dd></div>
          <div><dt>${de ? 'Favoriten' : 'Favourites'}</dt><dd>1.2M</dd></div>
          <div><dt>${de ? 'Erstellt am' : 'Created'}</dt><dd>14 Mar 2023</dd></div>
        </dl>
        <div class="passport-block">
          <span class="passport-label">${de ? 'Meilensteine' : 'Milestones'}</span>
          <div class="passport-badges">
            <span class="passport-badge">${de ? '100K Besuche' : '100K visits'}</span>
            <span class="passport-badge">${de ? '10K Likes' : '10K likes'}</span>
            <span class="passport-badge">${de ? '100K Favoriten' : '100K favourites'}</span>
          </div>
        </div>
        <div class="world-creator__jump">
          <div><b>${de ? 'Jump-in-Vorschau' : 'Jump in preview'}</b><span class="small muted">${de ? 'Startlink zur Spielseite. Du drückst Play in Roblox.' : 'Start link to the game page. You press Play in Roblox.'}</span></div>
          <span class="hub-jump">${de ? 'Jump in' : 'Jump in'}</span>
        </div>
        <p class="small muted">${de ? 'Beispieldaten. Nur öffentliche Zahlen, nie Umsatz.' : 'Example data. Public numbers only, never revenue.'}</p>
      </div>
      <div class="stack" style="gap:12px">
        <div class="info-card"><h3>${de ? 'Öffentliche Zahlen' : 'Public numbers'}</h3><p>${de ? 'Spieler jetzt, Besuche, Likes, Favoriten, Erstelldatum und Meilensteine. Alles kommt aus öffentlichen Spieldaten.' : 'Players now, visits, likes, favourites, created date and milestones. All of it comes from public game data.'}</p></div>
        <div class="info-card"><h3>${de ? 'Nur öffentlich, nie Umsatz' : 'Public numbers only, never revenue'}</h3><p>${de ? 'PULSE zeigt nie einen Umsatz, keine geschätzten Einnahmen, keine Verkäufe und keine Robux-Summen. Keine Geldbeträge, auch nicht geschätzt.' : 'PULSE never shows revenue, estimated earnings, sales or Robux totals. No money figures, not even estimates.'}</p></div>
        <div class="info-card"><h3>${de ? 'Jump-in-Vorschau' : 'Jump in preview'}</h3><p>${de ? 'Die Vorschau öffnet den Roblox-Startlink für den Ort deines Spiels. Auf dem Handy öffnet sich die Roblox-App, am Desktop die Spielseite. Kein Auto-Beitritt, keine privaten Server.' : 'The preview opens the Roblox start link for your game’s place. On a phone the Roblox app opens, on a desktop the game page. No auto-join, no private servers.'}</p></div>
        <p class="small">${linkArrow(base + '/portal', de ? 'So funktioniert Jump in' : 'How Jump in works')}${linkArrow(base + '/hub', de ? 'Zum HUB' : 'Back to the HUB')}</p>
      </div>
    </div>
  </div>
</section>
${worldFooter(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'creator', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* 8. GAME (/game and /de/game)                                      */
/* ---------------------------------------------------------------- */
/* Vote line rule: show the up/down vote share only from 20 total votes up.
   Below 20 the helper returns an empty string, so no vote label or line appears at all. */
export function voteLine(total, upVotes, lang = 'en') {
  const n = Number(total);
  if (!Number.isFinite(n) || n < 20) return '';
  const up = Math.min(Math.max(Number(upVotes) || 0, 0), n);
  const upShare = Math.round((up / n) * 100);
  const downShare = 100 - upShare;
  const de = lang === 'de';
  const fmt = de ? n.toLocaleString('de-DE') : n.toLocaleString('en-US');
  return `<div class="game-id__row game-vote" data-votes="${n}"><dt>${de ? 'Stimmen' : 'Votes'}</dt><dd>${upShare}% ${de ? 'dafür' : 'up'} · ${downShare}% ${de ? 'dagegen' : 'down'} · ${fmt} ${de ? 'Stimmen gesamt' : 'total votes'}</dd></div>`;
}

/* 3.6.0: Pictures and Servers blocks on /game. Fixed example data only, drawn placeholder pictures, no <img>.
   Picture count: 3 drawn example pictures shown of 7; alt text pattern "Crossroads, picture N of 7".
   Server rows are sorted fullest first by players (12, 9, 3 out of 20). */
export const GAME_PICTURES = { total: 7, shown: 3, items: [{ id: 1, variant: 'paths' }, { id: 2, variant: 'sun' }, { id: 3, variant: 'towers' }] };
export const GAME_SERVERS = [
  { server: 3, players: 12, max: 20, fps: 42, ping: 58 },
  { server: 1, players: 9, max: 20, fps: 51, ping: 44 },
  { server: 5, players: 3, max: 20, fps: 60, ping: 31 },
];
export function serverLine(s, lang = 'en') {
  const de = lang === 'de';
  return de
    ? `Server ${s.server} · ${s.players} von ${s.max} Spielern · ${s.fps} fps · ${s.ping} ms Ping`
    : `Server ${s.server} · ${s.players} of ${s.max} players · ${s.fps} fps · ${s.ping} ms ping`;
}
export function examplePictureArt(variant) {
  if (variant === 'sun') return `<svg class="game-pic__art" viewBox="0 0 320 180" width="320" height="180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="320" height="180" fill="var(--bg)"/><circle cx="236" cy="52" r="24" fill="var(--accent-bright)" opacity=".7"/><polygon points="0,124 74,74 142,120 212,84 320,136 320,180 0,180" fill="var(--surface)"/><polygon points="0,150 88,112 170,148 256,118 320,150 320,180 0,180" fill="var(--bg)"/><rect x="42" y="40" width="64" height="10" rx="5" fill="var(--fg)" opacity=".22"/><rect x="42" y="58" width="40" height="6" rx="3" fill="var(--fg)" opacity=".12"/></svg>`;
  if (variant === 'towers') return `<svg class="game-pic__art" viewBox="0 0 320 180" width="320" height="180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="320" height="180" fill="var(--bg)"/><rect x="34" y="72" width="52" height="90" rx="4" fill="var(--surface)"/><rect x="102" y="46" width="62" height="116" rx="4" fill="var(--surface)"/><rect x="186" y="88" width="48" height="74" rx="4" fill="var(--surface)"/><rect x="248" y="62" width="44" height="100" rx="4" fill="var(--surface)"/><rect x="50" y="88" width="8" height="10" fill="var(--accent-bright)" opacity=".6"/><rect x="64" y="108" width="8" height="10" fill="var(--fg)" opacity=".26"/><rect x="118" y="66" width="10" height="12" fill="var(--accent-bright)" opacity=".62"/><rect x="136" y="92" width="10" height="12" fill="var(--fg)" opacity=".24"/><rect x="118" y="118" width="10" height="12" fill="var(--accent-bright)" opacity=".42"/><rect x="200" y="106" width="8" height="10" fill="var(--fg)" opacity=".22"/><rect x="264" y="80" width="8" height="10" fill="var(--accent-bright)" opacity=".55"/><rect x="0" y="162" width="320" height="18" fill="var(--bg)"/></svg>`;
  return `<svg class="game-pic__art" viewBox="0 0 320 180" width="320" height="180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="320" height="180" fill="var(--bg)"/><polygon points="0,108 70,70 150,106 240,66 320,104 320,180 0,180" fill="var(--surface)"/><path d="M132 180 L152 100 L170 100 L200 180 Z" fill="var(--surface)"/><path d="M0 138 L320 112 L320 132 L0 162 Z" fill="var(--surface)"/><circle cx="96" cy="44" r="16" fill="var(--accent-bright)" opacity=".6"/><rect x="212" y="40" width="54" height="8" rx="4" fill="var(--fg)" opacity=".2"/></svg>`;
}

export function gamePage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('game', de);
  const base = de ? '/de' : '';
  const jumpUrl = 'https://www.roblox.com/games/start?placeId=1818';
  const body = `
<section class="page-hero page-hero--mesh game-hero" aria-labelledby="game-title">
  <div class="wrap page-hero__inner game-hero__grid">
    <figure class="game-icon-wrap" data-game-icon>
      <img class="game-icon" src="/assets/img/game-crossroads.webp" alt="${de ? 'Gezeichnete Beispielkachel für Crossroads zeigt einen dunklen Waldweg mit einer leuchtenden Laterne an einem Holzpfosten unter Vollmond, markiert als Beispieldaten.' : 'Drawn sample tile for Crossroads shows a dark forest path with a lit lantern on a wooden post under a full moon, marked as example data.'}" width="512" height="512" fetchpriority="high" decoding="async">
      <figcaption class="small muted"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span> 512 × 512 ${de ? 'gezeichnete Beispielkachel' : 'drawn sample tile'}. ${de ? 'Keine Live-Daten von Roblox.' : 'Not live Roblox data.'}</figcaption>
      <p class="img-text" data-img-text><b>${de ? 'Textfassung' : 'Text version'}:</b> ${de ? 'ein dunkler Waldweg mit einer leuchtenden Laterne an einem Holzpfosten unter Vollmond.' : 'a dark forest path with a lit lantern on a wooden post under a full moon.'}</p>
    </figure>
    <div class="game-hero__copy">
      ${crumbs([[de ? 'Start' : 'Home', base + '/'], [de ? 'Spiel' : 'Game', base + '/game']])}
      <span class="eyebrow">/game · ${de ? 'BEISPIELDATEN' : 'EXAMPLE DATA'}</span>
      <h1 class="page-title" id="game-title">Crossroads.</h1>
      <p class="lead">${de ? 'Eine Spielkarte mit öffentlichen Zahlen und deinem Verlauf, gebaut aus Beispieldaten.' : 'A game card with public numbers and your history, built from example data.'}</p>
      <div class="tag-row"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><span class="tag tag--ghost">${de ? 'Öffentliche Zahlen + Speicherverlauf' : 'Public numbers + store history'}</span><span class="tag tag--ghost">PULSE ${SITE_VERSION.replace("v", "")}</span></div>
      <dl class="game-id">
        <div class="game-id__row"><dt>${de ? 'Creator' : 'Creator'}</dt><dd>Roblox · ${de ? 'Creator-Typ: Brand' : 'Creator type: Brand'}</dd></div>
        <div class="game-id__row"><dt>${de ? 'Genre' : 'Genre'}</dt><dd>${de ? 'Abenteuer' : 'Adventure'}</dd></div>
        <div class="game-id__row"><dt>${de ? 'Gerade aktiv' : 'Playing now'}</dt><dd>${de ? '12.400 Spieler · gelesen um 14:32 Berliner Zeit (Beispiel)' : '12.4K players · read at 14:32 Berlin (example)'}</dd></div>
        ${voteLine(12480, 11357, lang)}
      </dl>
      <p class="small muted">${de ? 'Jeder Wert auf dieser Seite ist Beispieldaten. Die Website hat keine Live-Spielerdaten und keinen Speicher.' : 'Every value on this page is example data. The site has no live player data and no store.'}</p>
      <div class="btn-row game-jump-row"><a class="btn btn--primary btn--lg game-jump" href="${jumpUrl}" target="_blank" rel="noopener">${de ? 'Jump in' : 'Jump in'} <span class="arr" aria-hidden="true">↗</span></a></div>
      ${trustNote(lang)}
      <div class="page-hero__pulse" aria-hidden="true"><span></span></div>
    </div>
  </div>
</section>

<section class="section section--tight world-section" id="facts" aria-labelledby="game-facts-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Fakten · öffentliche Zahlen' : 'Facts · public numbers'}</span><h2 id="game-facts-title">${de ? 'Was die /game-Karte zeigt.' : 'What the /game card shows.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Die Karte des Bots, lesbar auf dem Handy. Jede Zahl ist Beispieldaten und keine Live-Abfrage.' : 'The bot card, made readable on a phone. Every number is example data, not a live lookup.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="game-layout">
      <article class="world-card game-card" role="group" aria-label="${de ? 'Beispiel /game-Karte mit Beispieldaten' : 'Example /game card with example data'}">
        <div class="world-card__head"><b>Crossroads · /game</b><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <div class="game-card__title">
          <span class="game-card__thumb game-card__thumb--mark" aria-hidden="true">C</span>
          <div><b>Crossroads</b><span>${de ? 'Von Roblox · Abenteuer · Beispielspiel' : 'By Roblox · Adventure · example game'}</span></div>
        </div>
        <dl class="world-facts game-facts">
          <div><dt>${de ? 'Besuche gesamt' : 'Total visits'}</dt><dd><span class="game-exact" data-visit-exact="40,312,458">${de ? '40.312.458 Besuche' : '40,312,458 total visits'}</span><span class="small muted game-fact-note">${de ? 'In der Karte als „40.3M total visits“ gedruckt. Eine Zahl, nie Minuten.' : 'Printed in the card as “40.3M total visits”. A count, never minutes.'}</span></dd></div>
          <div><dt>${de ? 'Max. Spieler pro Server' : 'Max players per server'}</dt><dd>${de ? '24 Spieler' : '24 players'}</dd></div>
          <div><dt>${de ? 'Favoriten' : 'Favourites'}</dt><dd>${de ? '1.284.506' : '1,284,506'}</dd></div>
          <div><dt>${de ? 'Erstellt am' : 'Created date'}</dt><dd>${de ? '27.10.2006' : '27 Oct 2006'}</dd></div>
          <div><dt>${de ? 'Aktualisiert am' : 'Updated date'}</dt><dd>${de ? '14.12.2026' : '14 Dec 2026'}</dd></div>
        </dl>
        <p class="small muted">${de ? 'Beispieldaten. Besuche sind eine Zahl. Stimmen erscheinen nur ab 20 Stimmen; darunter fehlt die Stimmenzeile ganz.' : 'Example data. Visits are a count. Votes show only from 20 votes up; below that the vote line is absent.'}</p>
      </article>
      <div class="stack" style="gap:12px">
        <div class="info-card"><h3>${de ? 'Öffentliche Zahlen' : 'Public numbers'}</h3><p>${de ? 'Icon, Name, Creator, Genre, gerade aktiv mit Uhrzeit, Stimmenanteil, Besuche, maximale Spieler pro Server, Favoriten sowie Erstell- und Änderungsdatum.' : 'Icon, name, creator, genre, playing now with a time, vote share, total visits, max players per server, favourites, created date and updated date.'}</p></div>
        <div class="info-card"><h3>${de ? 'Ein Besuch ist eine Zahl' : 'A visit is a count'}</h3><p>${de ? '40,3 Mio. Besuche sind eine Zahl, keine Zeit. Die Karte schreibt „40.3M total visits“ und nie Minuten.' : '40.3 million visits is a count, not a time. The card writes “40.3M total visits” and never minutes.'}</p></div>
        <div class="info-card"><h3>${de ? 'Stimmen ab 20' : 'Votes from 20 up'}</h3><p>${de ? 'Bei 12.480 Stimmen zeigt die Karte 91 % dafür und 9 % dagegen. Unter 20 Stimmen erscheint nichts über Stimmen.' : 'At 12,480 total votes the card shows 91% up and 9% down. Under 20 total votes, nothing about votes appears.'}</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight world-section" id="pictures" aria-labelledby="pictures-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'BEISPIELKACHELN · VON UNS GEZEICHNET' : 'SAMPLE TILES · DRAWN BY US'}</span><h2 id="pictures-title" data-settle>${de ? 'Beispielkacheln' : 'Sample tiles'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Die /game-Karte in Discord kann Bilder eines Spiels zeigen. Hier ist jede Kachel eine eigene gezeichnete Beispielkachel, als Beispieldaten markiert. Kein von Roblox gehostetes Bild, Thumbnail oder Icon liegt auf dieser Seite.' : 'The /game card in Discord can show pictures of a game. Here every tile is our own drawn sample tile, marked example data. No Roblox-hosted picture, thumbnail or icon sits on this site.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="game-pictures" data-game-pictures role="group" aria-label="${de ? 'Beispielkacheln, von uns gezeichnet' : 'Sample tiles drawn by us'}">
      <div class="game-pictures__head"><b>${de ? 'Eigene gezeichnete Beispielkacheln' : 'Our own drawn sample tiles'}</b><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
      <div class="game-pictures__grid">
        ${GAME_PICTURES.items.map((p, i) => `<figure class="game-pic" data-picture="${p.id}">
          <div class="game-pic__frame" role="img" aria-label="${de ? `Beispielkachel ${i + 1} von ${GAME_PICTURES.total}: Crossroads, gezeichnete Beispieldaten` : `Sample tile ${i + 1} of ${GAME_PICTURES.total}: Crossroads, drawn example data`}">
            ${examplePictureArt(p.variant)}
            <span class="game-pic__label">${de ? 'Beispielkachel' : 'Sample tile'}</span>
          </div>
          <figcaption class="game-pic__cap"><span class="tiny-label">${de ? 'Beispielkachel' : 'Sample tile'}</span><span>${de ? `Kachel ${i + 1} von ${GAME_PICTURES.total}` : `Tile ${i + 1} of ${GAME_PICTURES.total}`} · <span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></span></figcaption>
        </figure>`).join('\n        ')}
      </div>
      <div class="game-pictures__foot">
        <p class="game-pictures__count" data-pictures-line>${de ? `${GAME_PICTURES.shown} von ${GAME_PICTURES.total} Beispielkacheln werden gezeigt` : `Showing ${GAME_PICTURES.shown} of ${GAME_PICTURES.total} sample tiles`}</p>
        <p class="small muted">${de ? 'Jede Kachel hier ist von uns gezeichnet und als Beispieldaten markiert. Die Seite lädt kein von Roblox gehostetes Bild, Thumbnail oder Icon.' : 'Every tile here is drawn by us and marked example data. The site loads no Roblox-hosted picture, thumbnail or icon.'}</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight world-section" id="servers" aria-labelledby="servers-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'SERVER · ÖFFENTLICHE LISTE' : 'SERVERS · PUBLIC LIST'}</span><h2 id="servers-title">${de ? 'Server' : 'Servers'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Die /game-Karte listet öffentliche Server, vollste zuerst, mit Spielern, fps und Ping.' : 'The /game card lists public servers, fullest first, with players, fps and ping.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="game-servers" data-game-servers>
      <article class="game-servers__card" role="group" aria-label="${de ? 'Beispiel-Serverliste mit Beispieldaten' : 'Example server list with example data'}">
        <div class="game-servers__head"><b data-servers-head>${de ? `Vollste zuerst · Stand 14:22 · ${GAME_SERVERS.length} Server` : `Fullest first · as of 14:22 · ${GAME_SERVERS.length} servers`}</b><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <ul class="game-server-rows">
          ${GAME_SERVERS.map((s) => `<li class="game-server-row" data-server="${s.server}" data-players="${s.players}" data-max="${s.max}" data-fps="${s.fps}" data-ping="${s.ping}">${serverLine(s, lang)}</li>`).join('\n          ')}
        </ul>
        <p class="game-servers__ping" data-ping-line>${de ? '<b>Ping</b> ist die Verzögerung zum Server. Niedriger ist besser.' : '<b>Ping</b> is the delay to the server. Lower is better.'}</p>
        <p class="small muted">${de ? 'Beispieldaten: Servernummern, Spieler, fps und Ping sind für diese Seite erfunden. Die Website fragt keine echten Server ab.' : 'Example data: server numbers, players, fps and ping are made up for this page. The site makes no live server call.'}</p>
      </article>
      <div class="game-servers__states">
        <article class="game-state-card" data-server-state="single" role="group" aria-label="${de ? 'Beispiel: ein Server, keine Seitenblätterung' : 'Example: one server, no pager'}">
          <div class="game-state-card__head"><b>${de ? 'Ein Server' : 'One server'}</b><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
          <p class="game-state-card__sub">${de ? 'Vollste zuerst · Stand 14:22 · 1 Server' : 'Fullest first · as of 14:22 · 1 server'}</p>
          <p class="game-server-row">${serverLine(GAME_SERVERS[0], lang)}</p>
          <p class="small muted">${de ? 'Ein Server: keine Seitenblätterung.' : 'One server: no pager.'}</p>
        </article>
        <article class="game-state-card" data-server-state="empty" role="group" aria-label="${de ? 'Beispiel: keine öffentlichen Server' : 'Example: no public servers'}">
          <div class="game-state-card__head"><b>${de ? 'Keine Server' : 'No servers'}</b><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
          <p class="game-state-card__sub">${de ? 'Server · Stand 14:22' : 'Servers · as of 14:22'}</p>
          <p class="game-server-row game-server-row--empty">${de ? 'Gerade keine öffentlichen Server.' : 'No public servers right now.'}</p>
          <p class="small muted">${de ? 'Eine klare Zeile, keine leeren Reihen.' : 'One clear line, no empty rows.'}</p>
        </article>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight world-section" id="close-name" aria-labelledby="close-name-title">
  <div class="wrap">
    <div class="info-card">
      <span class="eyebrow">/game · ${de ? 'SUCHE' : 'SEARCH'}</span>
      <h2 id="close-name-title" class="mt-8">${de ? 'Wenn der Name ähnlich, nicht exakt ist' : 'If the name is close, not exact'}</h2>
      <ul class="clean-list clean-list--arrow mt-12">
        <li>${de ? 'PULSE versucht zuerst deinen Verlauf, dann den exakten Namen, dann die Roblox-Suche.' : 'PULSE tries your history first, then the exact name, then Roblox search.'}</li>
        <li>${de ? 'Du bekommst bis zu 5 ähnliche Spiele zur Auswahl.' : 'You get up to 5 close games to pick from.'}</li>
        <li>${de ? 'Gesponserte Spiele sind markiert.' : 'Sponsored games are marked.'}</li>
      </ul>
    </div>
  </div>
</section>

<section class="section section--tight" aria-label="${de ? 'Herkunft der Zahlen' : 'Where the numbers come from'}">
  <div class="wrap">
    <div class="game-source">
      <span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span>
      <p>${de ? 'Die öffentlichen Zahlen kommen aus öffentlichen Roblox-Spielabfragen, und die Verlaufszahlen kommen aus dem Speicher.' : 'Public numbers come from public Roblox game calls, and history numbers come from the store.'}</p>
      <p class="small">${linkArrow(base + '/charts', de ? 'Die fünf Chart-Regale ansehen' : 'Open the five chart shelves')}</p>
    </div>
  </div>
</section>

<section class="section section--tight world-section" id="your-history" aria-labelledby="history-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Dein Verlauf · aus dem Speicher' : 'Your history · from the store'}</span><h2 id="history-title">${de ? 'Dein Verlauf' : 'Your history'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Die Website hat keinen Speicher. Diese Zahlen sind Beispieldaten und zeigen, was /game aus dem Speicher für dein eigenes Konto liest.' : 'The site has no store. These numbers are example data and show what /game reads from the store for your own account.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="game-layout">
      <article class="world-card game-history" role="group" aria-label="${de ? 'Beispiel-Verlauf mit Beispieldaten' : 'Example history with example data'}">
        <div class="world-card__head"><b>${de ? 'Dein Verlauf' : 'Your history'}</b><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <dl class="world-facts game-facts">
          <div><dt>${de ? 'Gesamtzeit im Spiel' : 'Total time in this game'}</dt><dd>18h 42m</dd></div>
          <div><dt>${de ? 'Gezählte Sitzungen' : 'Counted sessions'}</dt><dd>37</dd></div>
          <div><dt>${de ? 'Zuerst gespielt' : 'First played'}</dt><dd>${de ? '03.11.2026' : '3 Nov 2026'}</dd></div>
          <div><dt>${de ? 'Zuletzt gespielt' : 'Last played'}</dt><dd>${de ? '21.12.2026' : '21 Dec 2026'}</dd></div>
        </dl>
        <p class="small muted">${de ? 'Beispieldaten. Die Verlaufszahlen kommen aus dem Speicher, nicht von Roblox.' : 'Example data. History numbers come from the store, not from Roblox.'}</p>
      </article>
      <div class="stack" style="gap:12px">
        <div class="info-card"><h3>${de ? 'Nur dein eigener Verlauf' : 'Your own history only'}</h3><p>${de ? 'Der Verlauf zählt nur deine eigenen beendeten, gezählten Sitzungen. Ein offener Lauf zählt erst nach seinem Ende.' : 'History counts only your own finished, counted sessions. An open play counts only after it ends.'}</p></div>
        <div class="note-card"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><p>${de ? 'Diese Verlaufszahlen sind erfunden, damit du die Karte lesen kannst. Die Website speichert nichts und zeigt keine echten Spielerdaten.' : 'These history numbers are made up so you can read the card. The site stores nothing and shows no real player data.'}</p></div>
        <p class="small">${linkArrow(base + '/creator', de ? 'Das Creator-Deck ansehen' : 'Open the creator deck')}${linkArrow(base + '/commands#cmd-game', de ? 'Befehl /game ansehen' : 'Open the /game command')}</p>
      </div>
    </div>
  </div>
</section>
${worldFooter(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'game', chrome: chromeFor(de) });
}

/* Keep the imported command count visible in one helper for tests that check the new world page ties to live commands. */
export const WORLD_COMMANDS = COMMANDS;

/* ---------------------------------------------------------------- */
/* 9. CHARTS (/charts and /de/charts)                                */
/* ---------------------------------------------------------------- */
/* Short factual pages about what PULSE watches outside a profile. No fake numbers,
   no invented charts and no example data. Facts only, in plain words. */
const CHART_SHELVES = [
  { id: 'top-trending', name: { en: 'Top trending', de: 'Top im Trend' }, means: { en: 'The fastest rise in daily players this week.', de: 'Der schnellste Anstieg bei täglichen Spielern in dieser Woche.' } },
  { id: 'up-and-coming', name: { en: 'Up and coming', de: 'Im Kommen' }, means: { en: 'Games rising this week.', de: 'Spiele, die diese Woche steigen.' } },
  { id: 'top-playing-now', name: { en: 'Top playing now', de: 'Top jetzt gespielt' }, means: { en: 'Games by current players, the most playing right now.', de: 'Spiele nach aktuellen Spielern, die meisten spielen gerade jetzt.' } },
  { id: 'top-revisited', name: { en: 'Top revisited', de: 'Top wiederbesucht' }, means: { en: 'Games players come back to this week.', de: 'Spiele, zu denen Spieler diese Woche zurückkehren.' } },
  { id: 'fun-with-friends', name: { en: 'Fun with friends', de: 'Spaß mit Freunden' }, means: { en: 'Games played together with friends this week.', de: 'Spiele, die diese Woche gemeinsam mit Freunden gespielt werden.' } },
];

export function chartsPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('charts', de);
  const base = de ? '/de' : '';
  const t = de ? {
    crumb: 'Charts',
    eyebrow: 'CHARTS · WAS PULSE BEOBACHTET',
    title: 'Charts: was PULSE außerhalb deines Profils beobachtet.',
    lead: 'PULSE liest fünf öffentliche Roblox-Chart-Regale und macht daraus ein Radar. Nur Fakten, mit einem markierten Beispiel, keinen erfundenen Zahlen und keinen Bildern.',
    tags: ['Öffentliche Spieldaten', `Bot ${CONFIG.botVersion}`],
    shelvesLabel: 'Die fünf Regale',
    shelvesTitle: 'Was PULSE von Roblox liest.',
    shelvesLead: 'Jedes Regal sagt in einem kurzen Satz, was es bedeutet. Die Zeile über den Regalen ist ein markiertes Beispiel mit festen exportierten Daten.',
    freshAria: 'Markiertes Beispiel der Frische-Zeile',
    freshExample: 'Beispieldaten',
    meansLabel: 'Bedeutet',
    factsLabel: 'Radar-Fakten',
    factsTitle: 'Sieben Fakten, kurz gesagt.',
    facts: [
      ['Wie oft PULSE liest', 'PULSE liest die fünf Regale einmal beim Start und danach alle 10 Minuten, mit 5 Abfragen pro Runde. Eine Runde dauert etwa 0,4 s und braucht etwa 152 KB. Es nutzt nie den Login einer Person. Ein Spiel, das 30 Minuten auf keinem Regal steht, verlässt das Board und wird nie angekündigt. Eine Radar-Logzeile pro Tag um 00:05 Berliner Zeit hält eindeutige, auf mehreren Regalen stehende, verschwundene und neue Spiele fest.'],
      ['Zusammengeführte Listen und die Regal-Kopfzeile', 'Steht ein Spiel auf mehr als einem Regal, führt PULSE die Zeilen zusammen und markiert es als auf mehreren Listen. Ein Spiel auf 3 oder mehr Regalen bekommt die stärkste Marke, ein gezeichnetes Symbol ohne Emoji. Die Kopfzeile von /radar shelves (auf Deutsch /entdecken listen) zeigt Lesezeit, zurückgemeldete Regale, Zeilen, eindeutige Spiele und wie viele auf mehreren Listen stehen.'],
      ['Werbung', 'Gesponserte Spiele sind als Werbung markiert und zählen nie als steigend.'],
      ['Alarm-Regel und kleine Spiele', 'Ein Radar-Alarm kommt nur, wenn ein Spiel neu ist (in den letzten 24 Stunden auf keiner Liste), auf oder über der Spielergrenze liegt (Standard 500, der Betreiber kann sie mit /radar shelves floor ändern) und auf zwei oder mehr Regalen steht. Ein Spiel, das schon auf einer Liste steht und seit dem letzten Lesen um mehr als 50% steigt, alarmiert als eigener Typ radar_jump. Höchstens 3 Radar-Alarme pro Server und Stunde und höchstens 1 Sprung. Der Rest wird zurückgehalten und erscheint im Digest als Zahl („and 4 more new games“); ein zurückgehaltener Alarm, der unter der Grenze liegt oder bis zur Digest-Zeit von allen Listen verschwunden ist, wird verworfen.'],
      ['Neu und zurück auf der Liste', '„Neu im Radar“ bedeutet: Ein Spiel stand in den letzten 24 Stunden auf keiner Liste. Das 24-Stunden-Seen-Set bleibt, deshalb wird ein Spiel, das nach einer Pause zurückkehrt, als „back on the list“ markiert und nicht als „new“. Nach einer ganzen Woche ohne neues Spiel über der Grenze auf zwei oder mehr Regalen bekommt der Betreiber eine einzelne DM.'],
      ['Wenn ein Regal ausfällt', 'Wenn ein Regal ausfällt, bleibt die letzte gute Liste mit ihrem Alter. Die Frische-Zeile nennt, wie viel zurückkam (3 von 5 Listen gelesen), und der Rest der Charts wird weiter gezeichnet. Nach drei fehlgeschlagenen Runden in Folge zeigt das Radar einen pausierten Zustand.'],
      ['Beweger und Zahlen', 'Das Board zeigt die Spielerzahlen aus den Charts. Eine Spielseite kann eine Live-Zahl von Roblox zeigen, und beide können sich unterscheiden. Der Block „Movers this hour“ zeigt bis zu 3 Steiger und 3 Faller mit vorzeichenbehafteten Zahlen, oder er sagt, dass das letzte Lesen zu alt ist, und zeigt nichts. /status zeigt eine Radar-Wechselzeile mit gewonnenen und verlorenen Spielen pro Regal.'],
    ],
    plainLabel: 'Klare Spielnamen',
    plainTitle: 'Klare Spielnamen auf Karten und Alarmen.',
    plainLead: 'Roblox-Namen tragen manchmal ein Klammer-Tag oder eine Emoji-Gruppe. PULSE zeigt den klaren Spielnamen und hält den Rest aus dem Titel heraus.',
    plainRules: [
      ['Klarer Name im Titel', 'Karten und Alarme zeigen den klaren Spielnamen. Ein Klammer-Tag oder eine Emoji-Gruppe rückt in eine kleine zweite Zeile, in der Reihenfolge, in der es erschien, nie in den Titel.'],
      ['Lange Titel enden an einem Wort', 'Ein Titel mit 50 oder mehr Zeichen wird an einer Wortgrenze gekürzt, nie mitten in einem Wort oder einem Emoji.'],
      ['Eine Umbenennung ist dasselbe Spiel', 'Wenn ein Spiel sich umbenennt und dieselbe ID behält, behandelt PULSE es als dasselbe Spiel: Der Kernname bleibt, es ist nie ein Alarm und erscheint nie als neues Spiel. Eine Zeile Umbenennungsverlauf bleibt erhalten.'],
      ['Suche, /game, /settings watch und die Auswahl', 'Suche, /game, /settings watch und die Auswahl in den Einstellungen passen auf den rohen Namen und den klaren Namen, und Vorschläge füllen den klaren Namen ein.'],
      ['Der Sprung-Alarm sagt: schon gelistet', 'Der Sprung-Alarm sagt jetzt, dass das Spiel schon gelistet war und von X auf Y Spieler gestiegen ist, und sagt nie „neu“.'],
    ],
    freshLabel: 'Frische-Zeile',
    freshTitle: 'Die Frische-Zeile: Lesezeit, veraltet-Wort und Bruch.',
    freshLead: 'Eine kleine Zeile über dem ersten Chart sagt, wann die Daten gelesen wurden. Ein markiertes Beispiel darunter zeigt jeden Zustand.',
    freshRules: [
      ['Lesezeit, nie Build-Zeit', 'Die Zeile zeigt, wann die Daten gelesen wurden, nie wann die Seite gebaut wurde. Browser berechnen die Wörter im Seitenskript aus den exportierten Epoch-Sekunden und einer ausdrücklichen Zeitzone (Europe/Berlin), nie eine einfache lokale Zeit. Fehlt das exportierte Feld, sagt die Zeile „Noch keine Daten“, nie 0. Die Lesezeit steht jetzt unten auf der Karte, in der Fußzeile, nicht im Karteninhalt.'],
      ['Veraltet nach 20 Minuten', 'Daten, die älter als 20 Minuten sind, ergänzen das Wort „veraltet“ neben der Zeile. 19 Minuten sind frisch; 20 und 21 Minuten zeigen „veraltet“. Es ist ein Wort, nie ein Ausblenden oder eine hellere Farbe.'],
      ['Eine kurze Runde nennt, was zurückkam', 'Wenn ein Regal ausfällt, sagt die Zeile, wie viel zurückkam: „vor 4 Min. gelesen · 3 von 5 Listen gelesen“. Die Zeile behält ihre Lesezeit, der Rest der Charts wird weiter gezeichnet; die letzte gute Liste behält ihr eigenes Alter.'],
      ['Ein fehlender Punkt ist ein Bruch', 'Ein fehlender Punkt in einem Chart ist ein Bruch in der Linie, mit einer gestrichelten Lücke und „keine Daten“, nie ein Null-Balken oder ein Null-Punkt. Eine fehlende Zahl heißt „keine Daten“, verschieden von 0 spielend, und wird nie 0.'],
    ],
    limitsLabel: 'Kartengrenzen',
    limitsTitle: 'Wie eine Karte in ihren Grenzen bleibt',
    limitsLead: 'Discord zählt alle Wörter einer Karte zusammen und setzt eine Grenze. PULSE zählt jede Karte, bevor sie sie sendet, damit eine Karte in Discord nie bricht.',
    limitsRules: [
      ['Vor dem Senden gezählt', 'Discord zählt alle Wörter einer Karte zusammen und setzt eine Grenze, deshalb zählt PULSE jede Karte, bevor sie sie sendet.'],
      ['Zu lang: erste Zeilen, eine Kürzungszeile', 'Ist eine Karte zu lang, behält sie die ersten Zeilen und endet mit einer Zeile, die sagt, wie viele Zeilen weggelassen wurden.'],
      ['Namen enden an einer Wortgrenze', 'Ein Spielname wird an einer Wortgrenze gekürzt und nie mitten im Wort.'],
      ['Höchstens 25 Zeilen', 'Eine Karte darf nicht mehr als 25 Zeilen tragen, und ein Board nimmt nie mehr als das auf, selbst wenn noch Platz ist.'],
    ],
    limitsRead: 'Die Lesezeit steht jetzt unten auf der Karte, in der Fußzeile, nicht im Karteninhalt.',
    boardLabel: 'Board-Leben',
    boardTitle: 'Ein Board, das die Stunde überlebt',
    boardLead: 'Ein Radar-Board bleibt über Stunden und Tage nutzbar. Diese drei Regeln sagen, wann PULSE es bearbeitet, was bei einer alten Nachricht passiert und wie viele Befehle der Tag noch hat.',
    boardRules: [
      ['Nur bei echter Änderung bearbeitet', 'Das Board wird nur bearbeitet, wenn sich wirklich etwas geändert hat. Wenn sich nichts geändert hat, sendet PULSE nichts.'],
      ['Eine alte Nachricht bekommt einmal ein neues Board', 'Verweigert Discord die Bearbeitung, weil die Nachricht alt ist, postet PULSE einmal ein neues Board und behält das alte, wenn es älter als 14 Tage ist.'],
      ['Ein Befehlsbudget beim Start pro Tag', 'PULSE schreibt eine Zeile pro Start, wie viele der 200 Befehls-Erstellungen des Tages es genutzt hat, und lässt den ganzen Satz aus, wenn der Tag verbraucht ist. Die alten Befehle funktionieren weiter.'],
    ],
    boardReadOnly: 'PULSE liest nur auf dem Roblox-Konto des Betreibers.',
    waitLabel: 'Board-Warten',
    waitTitle: 'Warum ein Board wartet',
    waitLead: 'Ein Board wird nicht bei jedem Fehler verschoben. Discord bremst Bearbeitungen an alten Nachrichten, und PULSE antwortet in einer festen Reihenfolge.',
    waitRules: [
      ['Discord bremst alte Bearbeitungen', 'Discord bremst Bearbeitungen an Nachrichten, die älter als eine Stunde sind, und antwortet mit „try again later“.'],
      ['Einmal warten, dann noch einmal versuchen', 'PULSE wartet einmal, versucht dasselbe Board noch einmal und postet nur dann ein neues Board, wenn es in derselben Stunde zweimal abgelehnt wird.'],
      ['Nach drei Absagen still', 'Wird es dreimal abgelehnt, bleibt es still, bis die Stunde vorbei ist.'],
    ],
    foldLabel: 'Gefaltete Karte',
    foldTitle: 'Eine Karte, die sich faltet',
    foldLead: 'Die Radar-Karte bleibt kurz. Nur die ersten Zeilen sind zu sehen, und der Rest ist einen Druck entfernt.',
    foldRules: [
      ['Fünf Zeilen, der Rest hinter einer Zeile', 'Die Radar-Karte zeigt fünf Zeilen. Der Rest steht hinter einer geschlossenen Zeile „Alle N Zeilen“.'],
      ['Ein langer Name endet bei 60 Zeichen', 'Ein langer Spielname wird bei 60 Zeichen gekürzt.'],
      ['Die Karte sagt, wie viele Zeilen fehlen', 'Wenn Zeilen weggelassen werden, sagt die Karte, wie viele.'],
    ],
    cannotLabel: 'Was PULSE nicht wissen kann',
    cannotTitle: 'Was PULSE nicht wissen kann',
    cannotLead: 'PULSE zeigt, was es selbst gesehen hat. Über Roblox selbst kann es nichts sagen, was es nicht messen kann.',
    cannotRules: [
      ['Roblox hat keinen Status-Feed', 'Roblox veröffentlicht keinen maschinenlesbaren Status-Feed. Die Statusseite wird von einem Menschen geschrieben, und die üblichen API-Pfade antworten mit 404. Deshalb kann PULSE nie sagen „Roblox ist down“.'],
      ['PULSE sagt, was es selbst gesehen hat', 'PULSE kann nur sagen, was es selbst gesehen hat, zum Beispiel „Roblox hat 4 Minuten lang nicht geantwortet“ und ab zwei Stunden „Wir konnten Roblox 2 Stunden lang nicht sehen“.'],
      ['Unbekannt ist kein verpasster Tag', 'Ein Tag, an dem Roblox nicht antwortet, wird als unbekannt markiert, nie als verpasster Tag, und ein Lauf geht über ihn hinweg.'],
    ],
    cannotView: 'PULSE berichtet die eigene Sicht, nicht die von Roblox.',
    unknownLabel: 'Unbekannter Tag',
    unknownTitle: 'Ein Tag, der unbekannt ist',
    unknownLead: 'Ein Tag, an dem Roblox nicht antwortet, ist unbekannt, nicht verpasst.',
    unknownRules: [
      ['Drei Zustände', 'Ein Tag mit einem gespielten Abruf ist gespielt, ein Tag mit nur unbekannten Abrufen wird unbekannt mit der Blockmarke ▒ gezeichnet, und jeder andere Tag ist verpasst.'],
      ['Nie verpasst', 'Ein unbekannter Tag beendet nie eine Serie, bricht nie einen Lauf und senkt nie einen Bestlauf.'],
    ],
    unknownNoBlame: 'PULSE kann nicht sagen, ob das Spiel oder das Netz das Problem hatte.',
    unknownExample: 'Beispiel: ● gespielt · ▒ unbekannt · ○ verpasst',
    dayLabel: '30-Tage-Streifen',
    dayTitle: 'Ein Monat auf einen Blick',
    dayLead: 'Unter der aktuellen Serie zeigt /records einen Streifen aus 30 Tagen. Jeder Tag ist ein Zeichen, der älteste links und heute rechts. Nichts Neues beobachtet etwas: Der Streifen liest dieselben gespeicherten Tage.',
    dayRules: [
      ['Drei Zeichen, drei Formen', '● gespielt, ○ verpasst, ▒ unbekannt. Die drei Marken unterscheiden sich in der Form, nicht nur in der Farbe.'],
      ['Nicht gesehen heißt ▒, nie ○', 'Ein Tag, den PULSE nicht gesehen hat, ist unbekannt und wird als ▒ gezeichnet, nie als ○.'],
      ['Null Sekunden zählen als gespielt', 'Eine Sitzung von null Sekunden zählt trotzdem als gespielt und wird als ● gezeichnet.'],
      ['Fenster und Abdeckung in einer Zeile', 'Unter dem Streifen stehen die Fensterzeile „30 days to 24 Dec“ (auch auf Deutsch) und die Abdeckung, zum Beispiel „Nur 27 von 30 Tagen gesehen“ oder „Alle 30 Tage gesehen“.'],
    ],
    dayExampleLabel: 'Beispieldaten',
    dayExampleNote: 'So sieht der Streifen aus. Feste Beispieldaten, keine echten Spielerzahlen.',
    dayExampleStrip: '▒▒●○●○●○●○●○▒●○○●○○●○○●○○●○●○●',
    dayExampleLegend: '● gespielt · ○ verpasst · ▒ unbekannt',
    dayExampleWindow: '30 days to 24 Dec',
    dayExampleCoverage: 'Nur 27 von 30 Tagen gesehen',
    dayExampleAll: 'Alle 30 Tage gesehen',
    privacy: 'Diese Listen sind öffentliche Spieldaten. Es werden keine Personendaten genutzt.',
    gameLink: 'Zur Spielseite',
    cmdLink: 'Befehl /charts ansehen',
  } : {
    crumb: 'Charts',
    eyebrow: 'CHARTS · WHAT PULSE WATCHES',
    title: 'Charts: what PULSE watches outside your profile.',
    lead: 'PULSE reads five public Roblox chart shelves and turns them into one radar. Plain facts only, with one labelled example, no invented numbers and no images.',
    tags: ['Public game data', `Bot ${CONFIG.botVersion}`],
    shelvesLabel: 'The five shelves',
    shelvesTitle: 'What PULSE reads from Roblox.',
    shelvesLead: 'Each shelf says in one short sentence what it means. The line above the shelves is a labelled example with fixed exported data.',
    freshAria: 'Labelled example of the freshness line',
    freshExample: 'Example data',
    meansLabel: 'Means',
    factsLabel: 'Radar facts',
    factsTitle: 'Seven facts, in short.',
    facts: [
      ['How often PULSE reads', 'PULSE reads the five shelves once at start and then every 10 minutes, with 5 asks per round. One round takes about 0.4 s and about 152 KB. It never uses a user\'s login. A game on no shelf for 30 minutes leaves the board and is never announced. One radar log line a day at 00:05 Berlin time records unique, multi-shelf, gone and new counts.'],
      ['Merged lists and the shelves header', 'When a game appears on more than one shelf, PULSE merges the rows and marks it as on several lists. A game on 3 or more shelves gets the strongest mark, a drawn glyph with no emoji. The /radar shelves header line shows the read time, shelves back, rows, unique games and how many are on several lists.'],
      ['Ads', 'Sponsored games are marked as ads and never count as rising.'],
      ['Alert gate and small games', 'A radar alert fires only when a game is new (on no list in the last 24 hours), at or above the player floor (default 500, which the owner can change with /radar shelves floor) and on two or more shelves. A game already on a list that rises more than 50% since the last read alerts as its own type, radar_jump. At most 3 radar alerts per guild per hour and at most 1 jump. The rest are held and appear in the digest as a count ("and 4 more new games"); a held alert that is under the floor or gone from every list by digest time is dropped.'],
      ['New and back on the list', 'New on the radar means a game that was not on any list in the last 24 hours. The 24-hour seen set stays, so a game that returns after a gap is tagged "back on the list", not "new". After a whole week with no new above-floor multi-shelf game, the owner gets one single DM.'],
      ['When a shelf fails', 'When a shelf fails, the last good list stays with its age. The freshness line names how much came back (3 of 5 lists read) and the rest of the charts still draw. After three failed rounds in a row, the radar shows a paused state.'],
      ['Movers and numbers', 'The board shows chart player numbers. A game page may show a live count from Roblox, and the two can differ. The Movers this hour block shows up to 3 risers and 3 fallers with signed numbers, or says the previous read is too old and shows nothing. /status shows one radar churn line with per-shelf gained and lost.'],
    ],
    plainLabel: 'Plain game names',
    plainTitle: 'Plain game names on cards and alerts.',
    plainLead: 'Roblox names sometimes carry a bracket tag or an emoji group. PULSE shows the clean game name and keeps the rest out of the title.',
    plainRules: [
      ['Clean name in the title', 'Cards and alerts show the clean game name. A bracket tag or emoji group moves to a small second line, in the order it appeared, never inside the title.'],
      ['Long titles stop at a word', 'A title of 50 or more characters is cut at a word edge, never in the middle of a word or an emoji.'],
      ['A rename is the same game', 'When a game renames itself and keeps the same id, PULSE treats it as the same game: the core name stays, it is never an alert and never shows up as a new game. One line of rename history is kept.'],
      ['Search, /game, /settings watch and the picker', 'Search, /game, /settings watch and the settings picker all match both the raw name and the clean name, and suggestions fill in the clean name.'],
      ['The jump alert says it was listed', 'The jump alert now says the game was already listed and rose from X to Y players, and never says "new".'],
    ],
    freshLabel: 'Freshness line',
    freshTitle: 'The freshness line: read time, stale word and break.',
    freshLead: 'One small line above the first chart says when the data was read. A labelled example below shows every state.',
    freshRules: [
      ['Read time, never build time', 'The line shows when the data was read, never when the page was built. Browsers compute the words in the page script from the exported epoch seconds and an explicit time zone (Europe/Berlin), never a naive local time. If the exported field is missing, the line says "no data yet", never 0. The read time now sits at the bottom of the card, in the footer, not in the body.'],
      ['Stale after 20 minutes', 'Data older than 20 minutes adds the word "stale" next to the line. 19 minutes is fresh; 20 and 21 minutes show "stale". It is a word, never a fade or a lighter colour.'],
      ['A short round names what came back', 'When a shelf fails, the line says how much came back: "3 of 5 lists read". The line keeps its read time and the rest of the charts still draw; the last good list keeps its own age.'],
      ['A missing point is a break', 'A missing point in a chart is a break in the line, with a dashed gap marked "no data", never a zero bar or a zero point. A missing count says "no data", distinct from 0 playing, and never becomes 0.'],
    ],
    limitsLabel: 'Card limits',
    limitsTitle: 'How a card stays inside its limits',
    limitsLead: 'Discord counts all the words of a card together and caps it. PULSE counts each card before it sends it, so a card never breaks in Discord.',
    limitsRules: [
      ['Counted before it is sent', 'Discord counts all the words of a card together and caps it, so PULSE counts each card before it sends it.'],
      ['Too long: first lines, one trim line', 'If a card is too long, it keeps the first lines and ends with one line that says how many lines were left out.'],
      ['Names stop at a word break', 'A game name is cut at a word break and never mid-word.'],
      ['At most 25 lines', 'A card cannot carry more than 25 lines, and a board never takes more than that even if the room is left.'],
    ],
    limitsRead: 'The read time now sits at the bottom of the card, in the footer, not in the body.',
    boardLabel: 'Board life',
    boardTitle: 'A board that outlives the hour',
    boardLead: 'A radar board stays usable over hours and days. These three rules say when PULSE edits it, what happens when the message is old, and how many command creates the day still has.',
    boardRules: [
      ['Edited only on a real change', 'The board is edited only when something really changed. If nothing changed, PULSE sends nothing.'],
      ['An old message gets one new board', 'If Discord refuses the edit because the message is old, PULSE posts a new board once and keeps the old one if it is older than 14 days.'],
      ['A boot command budget each day', 'PULSE writes one line per boot to say how many of the day\'s 200 command creates it used, and it skips the whole set when the day is spent. The old commands keep working.'],
    ],
    boardReadOnly: 'PULSE is read only on the owner\'s Roblox account.',
    waitLabel: 'Board waits',
    waitTitle: 'Why a board waits',
    waitLead: 'A board is not moved for every error. Discord slows edits on old messages, and PULSE answers in a fixed order.',
    waitRules: [
      ['Discord slows old edits', 'Discord slows edits on messages older than one hour and answers "try again later".'],
      ['One wait, then one more try', 'PULSE waits once, tries the same board again, and only posts a new board if it is refused twice in the same hour.'],
      ['Quiet after three refusals', 'If it is refused three times, it stays quiet until the hour is over.'],
    ],
    foldLabel: 'Folded card',
    foldTitle: 'A card that folds',
    foldLead: 'The radar card keeps a short shape. Only the first rows show, and the rest stays one press away.',
    foldRules: [
      ['Five rows, the rest behind one line', 'The radar card shows five rows. The rest sit behind a closed "All N rows" line.'],
      ['A long name stops at 60 characters', 'A long game name is cut at 60 characters.'],
      ['The card says how many rows are left out', 'If rows are left out, the card says how many.'],
    ],
    cannotLabel: 'What PULSE cannot know',
    cannotTitle: 'What PULSE cannot know',
    cannotLead: 'PULSE shows what it saw itself. About Roblox itself it cannot say what it cannot measure.',
    cannotRules: [
      ['Roblox has no status feed', 'Roblox publishes no machine-readable status feed. Its status page is written by a person, and its usual API paths answer 404. So PULSE can never say "Roblox is down".'],
      ['PULSE says what it saw itself', 'PULSE can only say what it saw itself, for example "Roblox did not answer for 4 minutes" and, from two hours, "We could not see Roblox for 2 hours".'],
      ['Unknown is not a missed day', 'A day Roblox does not answer is marked unknown, never as a missed day, and a run continues across it.'],
    ],
    cannotView: "PULSE reports its own view, not Roblox's.",
    unknownLabel: 'Unknown day',
    unknownTitle: 'A day that is unknown',
    unknownLead: 'A day Roblox does not answer is unknown, not missed.',
    unknownRules: [
      ['Three states', 'A day with any played read is played, a day with only unknown reads is drawn unknown with the block glyph ▒, and every other day is missed.'],
      ['Never missed', 'An unknown day never ends a streak, never breaks a run and never lowers a best run.'],
    ],
    unknownNoBlame: 'PULSE cannot tell whether the game or the network had the problem.',
    unknownExample: 'Example: ● played · ▒ unknown · ○ missed',
    dayLabel: '30-day strip',
    dayTitle: 'A month at a glance',
    dayLead: '/records now shows a 30-day strip under the current run. Each day is one character, the oldest on the left and today on the right. Nothing new watches anything: the strip reads the same stored days.',
    dayRules: [
      ['Three marks, three shapes', '● played, ○ missed, ▒ unknown. The three marks differ by shape, not only by colour.'],
      ['Not seen is ▒, never ○', 'A day PULSE did not see is unknown and is drawn ▒, never ○.'],
      ['Zero seconds still counts', 'A session of zero seconds still counts as played and is drawn ●.'],
      ['Window and coverage in one line', 'Under the strip sit the window line "30 days to 24 Dec" and the coverage line, for example "Seen 27 of 30 days" or "Seen all 30 days".'],
    ],
    dayExampleLabel: 'Example data',
    dayExampleNote: 'This is how the strip looks. Fixed example data, not real player numbers.',
    dayExampleStrip: '▒▒●○●○●○●○●○▒●○○●○○●○○●○○●○●○●',
    dayExampleLegend: '● played · ○ missed · ▒ unknown',
    dayExampleWindow: '30 days to 24 Dec',
    dayExampleCoverage: 'Seen 27 of 30 days',
    dayExampleAll: 'Seen all 30 days',
    privacy: 'These lists are public game data. No player data is used.',
    gameLink: 'Open the game page',
    cmdLink: 'See the /charts command',
  };
  const shelfHtml = CHART_SHELVES.map((s, i) => `<article class="world-card charts-shelf" id="shelf-${s.id}" data-shelf="${s.id}" aria-labelledby="shelf-title-${s.id}">
        <header class="charts-shelf__head">
          <span class="charts-shelf__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <div class="charts-shelf__title">
            <h2 id="shelf-title-${s.id}">${esc(s.name[lang])}</h2>
            <p class="charts-sorted"><b>${esc(t.meansLabel)}:</b> ${esc(s.means[lang])}</p>
          </div>
        </header>
      </article>`).join('\n      ');
  const factHtml = t.facts.map(([h, p], i) => `<div class="info-card" data-chart-fact="${['asks', 'merge', 'ads', 'threshold', 'new', 'failure', 'numbers'][i]}">
          <h3>${esc(h)}</h3>
          <p>${esc(p)}</p>
        </div>`).join('\n        ');
  const body = `
<section class="page-hero page-hero--mesh charts-hero" aria-labelledby="charts-title">
  <div class="wrap page-hero__inner">
    ${crumbs([[de ? 'Start' : 'Home', base + '/'], [t.crumb, base + '/charts']])}
    <span class="eyebrow">${esc(t.eyebrow)}</span>
    <h1 class="page-title" id="charts-title">${esc(t.title)}</h1>
    <p class="lead">${esc(t.lead)}</p>
    <div class="tag-row"><span class="tag">${esc(t.tags[0])}</span><span class="tag tag--ghost">${esc(t.tags[1])}</span><span class="tag tag--ghost">PULSE ${SITE_VERSION.replace('v', '')}</span></div>
    <div class="charts-actions">${linkArrow(base + '/game', t.gameLink)} ${linkArrow(base + '/commands#cmd-charts', t.cmdLink)}</div>
    ${trustNote(lang)}
    <div class="page-hero__pulse" aria-hidden="true"><span></span></div>
  </div>
</section>

<section class="section section--tight charts-section" id="shelves" aria-labelledby="shelves-title">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.shelvesLabel)}</span>
      <h2 id="shelves-title">${esc(t.shelvesTitle)}</h2>
      <p class="lead">${esc(t.shelvesLead)}</p>
    </div>
    <div class="charts-fresh-wrap" data-fresh-example>
      <p class="charts-fresh" data-fresh-line data-fresh-at="1798038360" data-fresh-zone="Europe/Berlin" data-fresh-lists="5" data-fresh-total="5" aria-label="${esc(t.freshAria)}">${de ? 'Noch keine Daten' : 'No data yet'}</p>
      <span class="tag tag--ghost">${esc(t.freshExample)}</span>
    </div>
    <div class="charts-shelves">
      ${shelfHtml}
    </div>
  </div>
</section>

<section class="section section--tight" id="freshness" aria-labelledby="freshness-title" data-charts-freshness>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.freshLabel)}</span>
      <h2 id="freshness-title">${esc(t.freshTitle)}</h2>
      <p class="lead">${esc(t.freshLead)}</p>
    </div>
    <div class="two-col mt-12">
      ${t.freshRules.map(([h, p], i) => `<div class="info-card" data-fresh-rule="${['line', 'stale', 'short', 'break'][i]}">
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </div>`).join('\n      ')}
    </div>
    <div class="world-board-stage mt-16">
      ${tcChartsFreshness(lang)}
    </div>
  </div>
</section>

<section class="section section--tight" id="card-limits" aria-labelledby="card-limits-title" data-card-limits>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.limitsLabel)}</span>
      <h2 id="card-limits-title">${esc(t.limitsTitle)}</h2>
      <p class="lead">${esc(t.limitsLead)}</p>
    </div>
    <div class="two-col mt-12">
      ${t.limitsRules.map(([h, p], i) => `<div class="info-card" data-card-rule="${['count', 'trim', 'name', 'lines'][i]}">
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </div>`).join('\n      ')}
    </div>
    <div class="note-card mt-16" data-card-readtime>
      <p>${esc(t.limitsRead)}</p>
    </div>
  </div>
</section>

<section class="section section--tight" id="board-life" aria-labelledby="board-life-title" data-board-life>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.boardLabel)}</span>
      <h2 id="board-life-title">${esc(t.boardTitle)}</h2>
      <p class="lead">${esc(t.boardLead)}</p>
    </div>
    <div class="two-col mt-12">
      ${t.boardRules.map(([h, p], i) => `<div class="info-card" data-board-rule="${['change', 'new', 'budget'][i]}">
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </div>`).join('\n      ')}
    </div>
    <div class="note-card mt-16" data-docs-readonly>
      <p>${esc(t.boardReadOnly)}</p>
    </div>
  </div>
</section>

<section class="section section--tight" id="board-wait" aria-labelledby="board-wait-title" data-board-wait>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.waitLabel)}</span>
      <h2 id="board-wait-title">${esc(t.waitTitle)}</h2>
      <p class="lead">${esc(t.waitLead)}</p>
    </div>
    <div class="two-col mt-12">
      ${t.waitRules.map(([h, p], i) => `<div class="info-card" data-wait-rule="${['slow', 'retry', 'quiet'][i]}">
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--tight" id="card-fold" aria-labelledby="card-fold-title" data-card-fold>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.foldLabel)}</span>
      <h2 id="card-fold-title">${esc(t.foldTitle)}</h2>
      <p class="lead">${esc(t.foldLead)}</p>
    </div>
    <div class="two-col mt-12">
      ${t.foldRules.map(([h, p], i) => `<div class="info-card" data-fold-rule="${['rows', 'name', 'count'][i]}">
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--tight" id="cannot-know" aria-labelledby="cannot-know-title" data-cannot-know>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.cannotLabel)}</span>
      <h2 id="cannot-know-title">${esc(t.cannotTitle)}</h2>
      <p class="lead">${esc(t.cannotLead)}</p>
    </div>
    <div class="two-col mt-12">
      ${t.cannotRules.map(([h, p], i) => `<div class="info-card" data-cannot-rule="${['feed', 'seen', 'unknown'][i]}">
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </div>`).join('\n      ')}
    </div>
    <div class="note-card mt-16" data-cannot-view>
      <p>${esc(t.cannotView)}</p>
    </div>
  </div>
</section>

<section class="section section--tight" id="unknown-day" aria-labelledby="unknown-day-title" data-unknown-day>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.unknownLabel)}</span>
      <h2 id="unknown-day-title">${esc(t.unknownTitle)}</h2>
      <p class="lead">${esc(t.unknownLead)}</p>
    </div>
    <div class="two-col mt-12">
      ${t.unknownRules.map(([h, p], i) => `<div class="info-card" data-unknown-rule="${['types', 'never'][i]}">
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </div>`).join('\n      ')}
    </div>
    <div class="note-card mt-16" data-unknown-example>
      <p data-unknown-noblame>${esc(t.unknownNoBlame)}</p>
      <p class="small muted mt-8" data-unknown-example-line>${esc(t.unknownExample)}</p>
    </div>
  </div>
</section>

<section class="section section--tight" id="day-strip" aria-labelledby="day-strip-title" data-day-strip>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.dayLabel)}</span>
      <h2 id="day-strip-title">${esc(t.dayTitle)}</h2>
      <p class="lead">${esc(t.dayLead)}</p>
    </div>
    <div class="two-col mt-12">
      ${t.dayRules.map(([h, p], i) => `<div class="info-card" data-day-strip-rule="${['marks', 'never', 'zero', 'lines'][i]}">
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </div>`).join('\n      ')}
    </div>
    <div class="note-card mt-16" data-day-strip-example>
      <span class="example-tag" data-day-strip-example-label>${esc(t.dayExampleLabel)}</span>
      <p class="small muted mt-8" data-day-strip-example-note>${esc(t.dayExampleNote)}</p>
      <p class="small" data-day-strip-strip style="font-size:1.15rem;letter-spacing:.14em;line-height:1.7;overflow-wrap:anywhere">${esc(t.dayExampleStrip)}</p>
      <p class="small muted mt-8" data-day-strip-legend>${esc(t.dayExampleLegend)}</p>
      <p class="small muted mt-8" data-day-strip-window>${esc(t.dayExampleWindow)}</p>
      <p class="small muted mt-8" data-day-strip-coverage>${esc(t.dayExampleCoverage)}</p>
    </div>
  </div>
</section>

<section class="section section--tight" id="plain-names" aria-labelledby="plain-names-title" data-plain-names>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.plainLabel)}</span>
      <h2 id="plain-names-title">${esc(t.plainTitle)}</h2>
      <p class="lead">${esc(t.plainLead)}</p>
    </div>
    <div class="two-col mt-12">
      ${t.plainRules.map(([h, p], i) => `<div class="info-card" data-plain-rule="${['tag', 'cut', 'rename', 'match', 'jump'][i]}">
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </div>`).join('\n      ')}
    </div>
    <div class="world-board-stage mt-16">
      ${tcPlainNames(lang)}
    </div>
  </div>
</section>

<section class="section section--tight" id="chart-facts" aria-labelledby="chart-facts-title" data-chart-facts>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.factsLabel)}</span>
      <h2 id="chart-facts-title">${esc(t.factsTitle)}</h2>
    </div>
    <div class="two-col mt-12">
        ${factHtml}
    </div>
    <div class="note-card mt-16" data-chart-privacy>
      <p>${esc(t.privacy)}</p>
    </div>
  </div>
</section>
${worldFooter(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'charts', chrome: chromeFor(de), scripts: ['pulse.js', 'charts.js'] });
}
