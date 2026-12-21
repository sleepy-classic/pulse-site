/* PULSE site 3.2.0 — the new PULSE world pages: hub, portal, friends, quests, passport, search, creator.
   All copy is plain English and German. Every mock is real HTML/CSS with fixed example data, labelled on its face.
   No images of text, no external assets, no buttons inside a mock except real links to site pages. */
import { PAGES, DE_PAGES, COMMANDS } from '../data.mjs';
import { layout, pageHero, crumbs, ctaSection, esc, linkArrow, trustNote, honestyLine, EN_CHROME, DE_CHROME } from '../ui.mjs';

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
    extra: `<div class="tag-row"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><span class="tag tag--ghost">${esc(opts.tag)}</span><span class="tag tag--ghost">PULSE 3.2</span></div>${opts.plainLine || ''}${trustNote(lang)}`,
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
    <div class="btn-row mt-16">${linkArrow(base + '/portal', de ? 'So funktioniert Jump in' : 'How Jump in works')}${linkArrow(base + '/quests', de ? 'Quests ansehen' : 'See the quests')}${linkArrow(base + '/friends', de ? 'Freunde und Party' : 'Friends and party')}</div>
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
    ? 'PULSE zeigt deinem Freund niemals deine Spielzeit. Nur, was du selbst postest.'
    : 'PULSE never shows your play time to a friend. Only what you post yourself.';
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
    tag: de ? 'Freundescode' : 'Friend code',
  })}

<section class="section section--tight world-section" id="friends-rule-title-section" aria-labelledby="friends-rule-title">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <h2 id="friends-rule-title">${de ? 'Erst die Regel, dann die Party.' : 'The rule first, then the party.'}</h2>
        <div class="note-card world-roblox-rule"><span class="example-tag">${de ? 'Roblox-Regeln 2026' : 'Roblox 2026 rules'}</span><p><b>${esc(robloxRule)}</b></p><p>${de ? 'PULSE fügt nie Roblox-Freunde hinzu, verknüpft keine Konten für dich und liest nicht den Live-Status eines anderen Kontos. Jede Person richtet ihr eigenes Konto selbst ein.' : 'PULSE never adds Roblox friends, never links accounts for you and never reads another account’s live status. Each person sets up their own account.'}</p></div>
        <p class="lead">${de ? 'Deine Spielzeit bleibt deine Sache. Ein Freund sieht nur, was du selbst in die Freundesliste oder Party postest: deinen Freundescode, deinen Bereit-Status, deine Stimme bei der Umfrage oder deine Join-me-Einladung.' : 'Your play time stays yours. A friend sees only what you post yourself to the friends list or party: your friend code, your ready state, your poll vote or your join-me invite.'}</p>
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

/* Keep the imported command count visible in one helper for tests that check the new world page ties to live commands. */
export const WORLD_COMMANDS = COMMANDS;
