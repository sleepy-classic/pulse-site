import { CONFIG, DE_PAGES, COMMANDS, PLANNED_COMMANDS, FAQ_DE, ACHIEVEMENTS, SCORE_BANDS, BOT_FACTS, SITE_VERSION } from '../data.mjs';
import { esc, att, layout, pageHero, crumbs, inviteButton, inviteAskBlock, chip, chips, linkArrow, trustNote, ctaSection, pixelSvg, DE_CHROME, heroStill, germanBlock, beatToggle, tutorialLinks } from '../ui.mjs';
import { cardStack, gCardRecords, gCardAchievements, gCardGoals, gCardStreak, tcPulse, tcTimeline, tcHeatmap, tcRadar, tcAsk, tcProfile, textCardRing } from '../cards.mjs';
import { gCardTrend, gCardThreeNumbers } from '../cards3.mjs';
import { flapBoard, isoSvg, bars7 } from './home.mjs';
import { commandExplorer, plannedSection, dmBlock } from './core.mjs';
import { gCardProfileHero, gCardCollection, gCardFriends, gCardHistory, gCardMyData, gCardSwitches } from '../cards2.mjs';

const metaFor = (key) => DE_PAGES.find((p) => p.key === key);
const deOpts = { copied: 'Kopiert', failed: 'Auswählen und kopieren' };
const deChips = (items) => chips(items, 'Kopieren', deOpts);
const deChip = (t) => chip(t, 'Kopieren', deOpts);

const BANDS_DE = {
  quiet: 'Eine ruhige Woche bisher',
  building: 'Ein gleichmäßiger Rhythmus entsteht',
  strong: 'Eine starke Spielwoche',
  very_active: 'Sehr aktive Spielwoche',
  full: 'Eine volle Spielwoche',
};

/* ---------------------------------------------------------------- */
/* STARTSEITE                                                        */
/* ---------------------------------------------------------------- */
function deHome() {
  const meta = metaFor('index');
  const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <h1 class="hero-title" id="hero-title">
        <span class="hero-line"><span class="k-word" style="--i:0">Dein</span> <span class="k-word" style="--i:1">Spiel,</span></span>
        <span class="hero-line"><span class="k-word" style="--i:2">ein</span> <span class="k-word" style="--i:3">lebendiger</span></span>
        <span class="hero-line"><span class="k-word k-word--accent" style="--i:4">Puls.</span></span>
      </h1>
      <p class="hero-sub">PULSE macht aus den öffentlichen Spielsitzungen eines Roblox-Spielers eine private Discord-Karte.</p>
      <div class="hero-cta-row">
        <div class="btn-row hero-actions">
          ${inviteButton('Zu Discord hinzufügen', 'btn btn--primary btn--lg')}
          <a class="btn btn--primary btn--lg" href="/de/hub">PULSE HUB öffnen <span class="arr" aria-hidden="true">→</span></a>
        </div>
        <p class="hero-proof trust-note trust-note--hero"><span class="hero-proof__line">Kostenlos · ${BOT_FACTS.commands} Live-Befehle · ${BOT_FACTS.tests} Tests</span><span class="sr-only">Kostenlos · Freiwillig · Nur Lesen · Nur deine eigenen Zahlen.</span></p>
      </div>
      <div class="beat-row beat-row--hero">
        <span class="beat-pulse" aria-hidden="true"></span>
        <p class="beat-caption">Beispiel-Rhythmus · ruhige Sitzung · 900 ms pro Schlag</p>
        ${beatToggle('de')}
      </div>
    </div>
    <figure class="hero-heart" data-heart-anchor>
      ${heroStill()}
    </figure>
  </div>
</section>

<section class="section section--tight what-changed-section" id="what-changed" aria-labelledby="what-changed-title">
  <div class="wrap">
    <div class="what-changed">
      <div class="what-changed__head"><span class="eyebrow">Was sich geändert hat</span><h2 id="what-changed-title">Neu in PULSE ${CONFIG.botVersion} und Website ${SITE_VERSION}.</h2></div>
      <div class="what-changed__grid">
        <article class="what-changed__item"><span class="what-changed__num" aria-hidden="true">01</span><h3>Spielpakt: nur Flags</h3><p>Bot ${CONFIG.botVersion} bringt eine Karte für zwei Personen: Beide drücken Beitreten, und die Karte teilt nur Flags. Nie Spielzeit, nie die Zahlen einer Person, nie eine Rangliste.</p><a class="link-arrow" href="/de/pacts">Spielpakt ansehen <span class="arr" aria-hidden="true">→</span></a></article>
        <article class="what-changed__item"><span class="what-changed__num" aria-hidden="true">02</span><h3>Von Suchmaschinen gefunden</h3><p>Website ${SITE_VERSION} ergänzt /pacts und /de/pacts, eine IndexNow-Schlüsseldatei, echte Bauzeiten in der Sitemap und eine robots.txt-Prüfung.</p><a class="link-arrow" href="/de/about">Website-Protokoll lesen <span class="arr" aria-hidden="true">→</span></a></article>
        <article class="what-changed__item"><span class="what-changed__num" aria-hidden="true">03</span><h3>${BOT_FACTS.commands} Befehle, ${BOT_FACTS.tests} Tests</h3><p>Website ${SITE_VERSION} passt zu live PULSE ${CONFIG.botVersion}: ${BOT_FACTS.commands} Befehle, ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen und ${BOT_FACTS.tests} Tests aus einer Fakten-Datei.</p><a class="link-arrow" href="/de/status">Release-Fakten prüfen <span class="arr" aria-hidden="true">→</span></a></article>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight beat-section" id="heartbeat" aria-labelledby="beat-title">
  <div class="wrap beat-explain">
    <div class="stack">
      <h2 id="beat-title">Ein Tracker misst Zeit. Also schlägt die Seite.</h2>
      <p class="lead">Ein ruhiger Rhythmus steuert Glühen, EKG-Linie und Glasherz: 900 ms pro Schlag, etwa 66 pro Minute. In ruhigen Abschnitten wird daraus 1400 ms. Nie Eile, nie Alarm.</p>
    </div>
    <dl class="beat-register">
      <div><dt>Ruhepuls</dt><dd>900 ms</dd><span>etwa 66 Schläge pro Minute</span></div>
      <div><dt>Ruhig</dt><dd>1400 ms</dd><span>langsamer in ruhigen Abschnitten und leeren Zuständen</span></div>
      <div><dt>Ein Takt</dt><dd>1 Rhythmus</dd><span>Glühen, Linie und Glas laufen zusammen</span></div>
    </dl>
  </div>
</section>

<section class="section section--tight" id="demo" aria-labelledby="demo-title">
  <div class="wrap section-head section-head--split">
    <div class="stack"><h2 id="demo-title">Fünf private Karten, ein Puls.</h2></div>
    <div class="section-head__more"><p class="lead">Wechsle die Tabs und sieh dir eine Beispielkarte nach der anderen an. Feste Beispieldaten, kein echtes Konto.</p></div>
  </div>
  <div class="wrap hero-demo">${cardStack('de')}</div>
</section>

<section class="section section--tight" id="new-world" aria-labelledby="new-world-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">PULSE-Welt · live in ${CONFIG.botVersion}</span><h2 id="new-world-title">Die PULSE-Welt in neun Seiten.</h2></div>
      <div class="section-head__more"><p class="lead">Hub, Portal, Freunde, Quests, Passport, Suche, Creator, Spiel und Charts. Jede Seite gibt es auf Englisch und Deutsch, mit festen Beispieldaten auf jedem Modell.</p><span class="example-tag">Beispieldaten</span></div>
    </div>
    <div class="feature-grid reveal-group">
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▦</span><span class="tag">Neue Seite</span></div>
        <h3>PULSE HUB</h3>
        <p>Ein Handy-Bildschirm vor dem Spielen: Begrüßung, Ortszeit, Spiele-Kacheln mit Jump in, gefolgte Freunde und fünf schnelle Knöpfe.</p>
        <a class="feature-tile__link" href="/de/hub">Hub öffnen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">◎</span><span class="tag">Neue Seite</span></div>
        <h3>Portal</h3>
        <p>So funktioniert Jump in: Ein Roblox-Startlink öffnet auf dem Handy die App und am Desktop die Spielseite. Kein Auto-Beitritt, keine privaten Server.</p>
        <a class="feature-tile__link" href="/de/portal">Jump in ansehen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">●●</span><span class="tag">Neue Seite</span></div>
        <h3>Freunde und Party</h3>
        <p>Freundescodes, Bereit, ein Jump in für die Party, Spieleabend-Umfragen, Spielabende, Join me und Duo-Quests. Spielzeit bleibt deine Sache.</p>
        <a class="feature-tile__link" href="/de/friends">Freunde und Party öffnen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">✓</span><span class="tag">Neue Seite</span></div>
        <h3>Quests</h3>
        <p>Tages- und Wochenquests, höchstens drei pro Woche, Duo-Quests, Abzeichen und Serien-Frierer durch Spielen. Pause mit /pause streak.</p>
        <a class="feature-tile__link" href="/de/quests">Quests ansehen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">■</span><span class="tag">Neue Seite</span></div>
        <h3>Passport</h3>
        <p>Deine eigene Profilkarte mit Avatar, Abzeichen, Meilensteinen, gespielten Spielen und einem Teilen-Bild. Passwort und Robux zeigt sie nie.</p>
        <a class="feature-tile__link" href="/de/passport">Passport öffnen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">›</span><span class="tag">Neue Seite</span></div>
        <h3>Suche</h3>
        <p>Nur öffentliche Profilangaben: Avatar, Name, Beitrittsdatum und Abzeichen. Online-Status nur für dein eigenes Konto.</p>
        <a class="feature-tile__link" href="/de/search">Spielersuche ansehen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▲</span><span class="tag">Neue Seite</span></div>
        <h3>Creator</h3>
        <p>Das Creator-Deck für dein Spiel: öffentliche Zahlen und Jump-in-Vorschau. Nur öffentliche Zahlen, nie Umsatz.</p>
        <a class="feature-tile__link" href="/de/creator">Creator-Deck öffnen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▲</span><span class="tag">Live seit 2.20.0</span></div>
        <h3>Spiel</h3>
        <p>Die /game-Karte als Handyseite: Icon, Beispielbilder im Glasrahmen, Serverzeilen vollste zuerst mit Ping, öffentliche Zahlen, Stimmenanteil, Spielsuche bei ähnlichem Namen und dein Verlauf. Jeder Wert ist Beispieldaten.</p>
        <a class="feature-tile__link" href="/de/game">Spielseite öffnen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▦</span><span class="tag">Live seit 2.22.0</span></div>
        <h3>Charts</h3>
        <p>Die fünf Roblox-Chart-Regale, die der Bot liest: Im Kommen, Top wiederbesucht, Spaß mit Freunden, Top jetzt gespielt und Top im Trend. Beispieldaten.</p>
        <a class="feature-tile__link" href="/de/charts">Chart-Seite öffnen <span class="arr" aria-hidden="true">→</span></a>
      </article>
    </div>
    ${COMMANDS.filter((c) => c.isNew).length ? `<div class="section-head mt-24"><div class="stack" style="gap:8px"><span class="eyebrow">Neue Befehle</span><h2>Neu in ${esc(CONFIG.botVersion)}.</h2></div></div>
    <div class="cmd-tile-grid reveal-group">
      ${COMMANDS.filter((c) => c.isNew).map((c) => { const t = c.de || {}; return `<article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">${esc(c.glyph)}</span><div class="cmd-tile__body"><h3>/${esc(c.name)}</h3><p>${esc(t.line || c.line)}</p><div class="cmd-tile__meta"><span class="tag tag--ghost">${esc(t.catLabel || c.catLabel)}</span><span class="tag">${esc(t.access || c.access)}</span></div></div></article>`; }).join('\n      ')}
    </div>` : ''}
    <div class="btn-row mt-16"><a class="btn btn--primary" href="/de/commands">Alle ${COMMANDS.length} Befehle ansehen <span class="arr" aria-hidden="true">→</span></a><span class="tag tag--ghost">${BOT_FACTS.commands} live · ${BOT_FACTS.tests} Tests · Bot ${CONFIG.botVersion}</span></div>
  </div>
</section>

${germanBlock('de')}

<section class="section section--tight invite-strip-section" aria-label="Was PULSE braucht">
  <div class="wrap invite-strip">${inviteAskBlock('de')}${trustNote('de')}</div>
</section>

<section class="section section--tight" id="promise" aria-labelledby="promise-title">
  <div class="wrap">
    <div class="section-head section-head--split reveal-group" style="margin-bottom:20px">
      <div class="stack" style="gap:8px"><span class="eyebrow">Das Nur-Lese-Versprechen</span><h2 id="promise-title">Es liest. Es handelt nie.</h2></div>
      <div class="section-head__more"><p class="small muted" style="max-width:46ch">Jede Roblox-Anfrage läuft durch eine feste Liste im Code. Kein Kaufen, kein Handeln, kein Spielstart, keine Nachrichten, keine Freundesanfragen.</p><a class="link-arrow" href="/de/datenschutz">Zur Datenschutzseite <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="promise-strip reveal">
      ${[['Kein Kaufen', 'Gibt nie Robux aus und kauft keine Items.'], ['Kein Handeln', 'Keine Tauschgeschäfte, keine Katalog-Schreibzugriffe.'], ['Kein Spiel-Beitritt', 'Startet und betritt nie ein Roblox-Spiel.'], ['Keine Roblox-Nachrichten', 'Sendet nie Chats oder private Nachrichten.'], ['Keine Freundesanfragen', 'Fügt nie Freunde hinzu und sendet keine Anfragen.']].map(([t, d]) => `<div class="promise" title="${att(d)}"><span class="promise__x" aria-hidden="true">×</span><span>${esc(t)}</span></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--mesh" id="features" aria-labelledby="features-title">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px">
        <span class="eyebrow">Was du bekommst</span>
        <h2 id="features-title">Ein lebendiges System für jede Statistik.</h2>
      </div>
      <div class="section-head__more"><p class="lead">Pulse Glass 2 ist das Kartensystem, Pulse Core die Engine. Pulse-Glass-Karten teilen einen Container, einen blauen Akzent und eine klare Sprache.</p><a class="link-arrow" href="/de/features">Alle Funktionen ansehen <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="feature-grid reveal-group">
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">●</span><span class="tag">Jetzt live</span></div>
        <h3>Pulse Score</h3>
        <p>Ein Wert von 0 bis 100 für Spielgewohnheiten, den du prüfen kannst: Zeit 50, Beständigkeit 30, Vielfalt 20. Keine geheime Rechnung, kein Gesundheitsrat.</p>
        <a class="feature-tile__link" href="/de/score">Zum Rechner <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▦</span><span class="tag">Jetzt live</span></div>
        <h3>Pulse-Glass-2-Karten</h3>
        <p>Private Karten /pulse, /timeline, /heatmap und /records auf einem gemeinsamen Glass-Container mit gezeichnetem Glyph-Kopf.</p>
        <a class="feature-tile__link" href="/de/features#pulse-glass">Zur Karten-Galerie <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">≡</span><span class="tag">Jetzt live</span></div>
        <h3>Zeitachse + Heatmap</h3>
        <p>Sieben Berliner Tage als ehrliche Reihen oder acht Wochen nach Wochentag und Stunde. Lücken bleiben Lücken, kurze Blicke bleiben getrennt.</p>
        <a class="feature-tile__link" href="/playground#heatmap">Mit den Demos spielen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">›</span><span class="tag">Jetzt live</span></div>
        <h3>KI fragen</h3>
        <p>Frag in klarer Sprache nach deinen eigenen verfolgten Fakten. Wenn jede KI ausfällt, kommt trotzdem eine einfache Datenantwort.</p>
        <a class="feature-tile__link" href="/discover#ask">Sechs Antworten lesen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">↑↑</span><span class="tag">Jetzt live</span></div>
        <h3>Bestwerte, Ziele + Serien</h3>
        <p>Vier neue private Karten: Bestwerte mit Datum, Abzeichen-Fortschritt mit 24 insgesamt, Restzeit diese Woche und eine 14-Tage-Reihe.</p>
        <a class="feature-tile__link" href="/de/features#records-goals">Die vier neuen Karten ansehen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">↑</span><span class="tag">Live in 2.1.0</span></div>
        <h3>Radar-Vorschläge</h3>
        <p>Trendende, kommende, bewertete und Stichwort-Vorschläge, jeder mit Begründung und Methodenzeile. So bleibt kein Vorschlag ein Rätsel.</p>
        <a class="feature-tile__link" href="/discover#radar">Radar-Vorschläge ansehen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">■</span><span class="tag">Live in 2.1.0</span></div>
        <h3>Dein PULSE-Profil</h3>
        <p>Eine Karte mit deinem echten Roblox-Headshot (420 × 420) und Ganzkörper-Avatar, ein Banner aus Level, Serie und bester Stunde, eine Abzeichen-Leiste mit sechs Symbolen plus „+N mehr“, sieben Zahlen und eine Tagline bis 60 Zeichen. Teilen erzeugt zwei PNGs nur auf Knopfdruck.</p>
        <a class="feature-tile__link" href="/de/profile">Profilseite öffnen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">●●</span><span class="tag">Live in 2.1.0</span></div>
        <h3>Freunde und Vergleich</h3>
        <p>Freigegebene Verbindungen, ein Hub mit fünf Bereichen, zwei 28-Tage-Heatmaps und Herausforderungen aus echten früheren Werten.</p>
        <a class="feature-tile__link" href="/de/friends">Freunde-Seite öffnen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">≡</span><span class="tag">Live in 2.1.0</span></div>
        <h3>Verlauf in neun Ansichten</h3>
        <p>Sitzungen, Notizen, Kapseln, Sitzungs-DNA, Epochen, Paare, Rätselwert, Rad und Kalender.</p>
        <a class="feature-tile__link" href="/de/history">Die neun Ansichten ansehen <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">✓</span><span class="tag">Live in 2.1.0</span></div>
        <h3>Meine Daten und Schalter</h3>
        <p>/mydata listet, was gespeichert ist, entfernt dein Cookie und exportiert oder löscht deine Daten. Drei Teilen-Schalter liegen in /settings.</p>
        <a class="feature-tile__link" href="/de/my-data">Datenschutz und meine Daten <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow" id="new-here">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▲</span><span class="tag">Live in 2.1.0</span></div>
        <h3>Neu hier? Sieh zuerst den Unterschied.</h3>
        <p>Wie PULSE sich von Spielstatistik-, Verifizierungs- und Serverstatistik-Bots unterscheidet, und wie deine erste Minute aussieht: eine Begrüßung, zwei Knöpfe, eine echte Karte. Beide Seiten gibt es auf Deutsch und Englisch.</p>
        <a class="feature-tile__link" href="/de/compare">Wie PULSE anders ist <span class="arr" aria-hidden="true">→</span></a>
        <a class="feature-tile__link" href="/de/tutorial#step-2">Deine erste Minute im Tutorial <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow" id="glass-demo">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">◈</span><span class="tag">Website v3.1</span></div>
        <h3>Glas- und Tiefen-Demo</h3>
        <p>Sieh dir den neuen Look aus der Nähe an: drei Glas-Stufen, fünf Tiefen-Ebenen, drei Federn mit Replay-Knopf und eine Karte mit Bewegung an und aus.</p>
        <a class="feature-tile__link" href="/de/glass">Glas-Demo öffnen <span class="arr" aria-hidden="true">→</span></a>
      </article>
    </div>
  </div>
</section>

<section class="section section--deep" id="week" aria-labelledby="week-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Beispieldaten · deine Woche</span><h2 id="week-title">Deine Woche auf einen Blick.</h2></div>
      <div class="section-head__more"><p class="lead">Eine Tages-Digest-Karte, eine 7-Tage-Reihe und eine Split-Flap-Beispieltafel. Feste Beispielwerte, klare Kennzeichnung, echte Formate.</p></div>
    </div>
    <div class="week-grid">
      <div class="digest-card reveal">
        <div class="digest-head"><span class="digest-title">Tages-Digest · Beispieltag</span><span class="example-tag">Beispieldaten</span></div>
        <div class="digest-h">1h 40m heute gezählt</div>
        <p class="small muted" style="max-width:44ch">Samstag in der Beispielwoche. Ein offener Lauf von 18m bleibt „noch nicht gezählt“.</p>
        <div class="digest-lines">
          <div class="digest-line"><b>Top-Spiel</b><span>Harbor Builder · 64m gezählt, dazu 36m Pixel Kitchen</span></div>
          <div class="digest-line"><b>Serie</b><span>12 Tage aktuell · 18 Tage Bestwert im Beispiel</span></div>
          <div class="digest-line"><b>An diesem Tag</b><span>Eine Beispiel-Erinnerung: zwei Sitzungen, 1h 10m, im Digest gespeichert</span></div>
          <div class="digest-line"><b>Radar</b><span>1 Beispielvorschlag bereit: Tidepool Tactics, neu für dich</span></div>
        </div>
        <div class="week-bars">
          ${bars7('de')}
        </div>
        <p class="small muted mt-8">Fenster: letzte 7 Tage · Beispielwoche: 5h 00m an 5 aktiven Tagen · Durchschnitt pro Tag: letzte 7 Tage 43 min · letzte 28 Tage 41 min. Beispieldaten.</p>
      </div>
      <div class="panel panel--plain reveal" style="display:grid;gap:16px;align-content:start">
        <div class="tag-row" style="justify-content:space-between"><h3 style="font-size:1.3rem">Split-Flap-Beispieltafel</h3><span class="example-tag">Beispieldaten</span></div>
        <p class="small muted">Beispielzähler: <strong>300</strong> Beispielminuten diese Woche. Die Kacheln klappen beim Scrollen ein; es sind keine Live-Zahlen.</p>
        ${flapBoard('de')}
        <hr class="neon-line">
        <div class="btn-row"><a class="btn btn--ghost btn--sm" href="/playground#timeline">7-Tage-Zeitachse öffnen <span class="arr" aria-hidden="true">→</span></a></div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="score-preview" aria-labelledby="score-preview-title">
  <div class="wrap">
    <div class="blueprint reveal">
      <div class="blueprint__inner">
        <div class="stack" style="gap:14px">
          <span class="eyebrow">Pulse Score · Beispielwerte, echte Formel</span>
          <h2 id="score-preview-title" style="font-size:clamp(1.85rem,4.2vw,2.9rem)">Ein Wert, den du Zeile für Zeile prüfen kannst.</h2>
          <p>Keine versteckte Gewichtung. Die Zeit ist auf 2 Stunden pro lokalem Tag und 7 Stunden pro Woche begrenzt. Nur beendete Sitzungen von 2 Minuten oder mehr zählen.</p>
          <div class="formula-box">
            <div class="formula-box__label">Die echte Formel · src/core/pulse-score.js</div>
            <code><span class="c">round</span>(
  <span class="m">50</span> × min(weeklyCappedSec, <span class="m">25200</span>) / <span class="m">25200</span>
+ <span class="m">30</span> × activeDays / <span class="m">7</span>
+ <span class="m">20</span> × min(distinctGames, <span class="m">5</span>) / <span class="m">5</span>
)</code>
          </div>
          <div class="weight-list" aria-label="Gewichtung des Pulse Score">
            <div class="weight-row"><span>Zeit</span><div class="weight-track" aria-hidden="true"><span style="--w:100%"></span></div><b>50</b></div>
            <div class="weight-row"><span>Beständigkeit</span><div class="weight-track" aria-hidden="true"><span style="--w:60%"></span></div><b>30</b></div>
            <div class="weight-row"><span>Vielfalt</span><div class="weight-track" aria-hidden="true"><span style="--w:40%"></span></div><b>20</b></div>
          </div>
          <div class="btn-row"><a class="btn btn--primary" href="/de/score">Zum Rechner <span class="arr" aria-hidden="true">→</span></a><span class="tag tag--ghost">Beispielwert: 77</span></div>
        </div>
        <div class="px-scene px-scene--iso" data-px-scene>
          <span class="px-layer px-iso__grid" data-speed="1.12" style="--px-amp:14px" aria-hidden="true"></span>
          <span class="px-layer px-iso__halo" data-speed="1.28" style="--px-amp:28px" aria-hidden="true"></span>
          <div class="px-layer px-iso__fig" data-speed="1.5" style="--px-amp:46px">${isoSvg('de')}</div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh" id="achievements" aria-labelledby="ach-title">
  <div class="dots-edge dots-edge--bottom" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Errungenschaften · live in 2.1.0</span><h2 id="ach-title">24 Abzeichen aus echten Sitzungen.</h2></div>
      <div class="section-head__more"><p class="lead">Der Befehl /achievements zeigt einen Katalog von 24 Abzeichen aus gespeicherten gezählten Sitzungen. Alle kommen nur aus gespeicherten gezählten Sitzungen. Hier siehst du acht Beispiel-Abzeichen.</p><span class="example-tag">8 von 24 · Beispieldaten</span></div>
    </div>
    <div class="pixel-strip reveal-group">
      ${ACHIEVEMENTS.slice(0, 8).map((a) => `<article class="pixel-badge"><span class="pixel-art" aria-hidden="true">${pixelSvg(a.pattern)}</span><div><h3>${esc(a.nameDe || a.name)}</h3><p>${esc(a.descDe || a.desc)}</p><span class="pixel-badge__meta">${esc(a.targetDe || a.target)}</span></div></article>`).join('\n      ')}
    </div>
    <p class="small muted mt-12">Die Beispielkarte /achievements zeigt 3 von 7 Fortschritt und 24 insgesamt. <a href="/playground#wall">Auf der Kartenwand ansehen</a>.</p>
  </div>
</section>

<section class="section" id="setup-preview" aria-labelledby="setup-preview-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Einrichtung · drei Schritte</span><h2 id="setup-preview-title">Drei Schritte. Kein Rätselraten.</h2></div>
      <div class="section-head__more"><p class="lead">Vom Einladen bis zur ersten gezählten Sitzung. Die Rechte bleiben klein, und kein privilegiertes Intent ist nötig.</p><a class="link-arrow" href="/de/setup">Zur Einrichtung <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="steps reveal-group">
      <article class="step"><span class="step__geom step__geom--circle" aria-hidden="true"></span><span class="step__num">01</span><h3>PULSE zu deinem Server hinzufügen</h3><p>Die Einladung fragt nur nach sechs kleinen Rechten: Kanal sehen, Nachrichten senden, Embeds senden, Dateien anhängen, Verlauf lesen und Reaktionen hinzufügen (Rechte 117824). Kein Administrator, kein Server verwalten, kein Kick. Kein Message-Content-Intent.</p>${linkArrow('/de/setup#invite', 'Einladung ansehen')}</article>
      <article class="step"><span class="step__geom step__geom--square" aria-hidden="true"></span><span class="step__num">02</span><h3>Öffne /help und /today</h3><p>Öffentliche Roblox-Karten gehen ohne Cookie. Jedes Mitglied kann sein eigenes Konto-Cookie in einem privaten Ablauf für die Spielzeit hinterlegen; es ist im Ruhezustand verschlüsselt und wird nie ausgedruckt.</p>${deChips(['/help', '/today'])}</article>
      <article class="step"><span class="step__geom step__geom--tri" aria-hidden="true"></span><span class="step__num">03</span><h3>Beende eine Sitzung mit 2+ Minuten</h3><p>Dann starte /week, /timeline oder /pulse. Eine offene Sitzung bleibt „Noch nicht gezählt“, bis sie endet. Lücken werden nie mit Schätzungen gefüllt.</p>${linkArrow('/playground#timeline', 'Beispiel-Zeitachse ansehen')}</article>
    </div>
  </div>
</section>

<section class="section section--deep" id="feels" aria-labelledby="feels-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Vor PULSE · mit PULSE</span><h2 id="feels-title">Vom Raten zur Glass-Karte.</h2></div>
      <div class="section-head__more"><p class="lead">Ein Retro-Band für den alten Weg, ein Vier-Panel-Comic für die ersten zwanzig Sekunden. Der Comic ist eine Beispielgeschichte, kein Nutzerzitat.</p></div>
    </div>
    <div class="ba-grid">
      <article class="vhs reveal" aria-label="Vor PULSE: Panel im Retro-VHS-Stil">
        <div class="vhs__osd"><b>● REC</b><span>Vor PULSE · Band 01</span></div>
        <h3>Habe ich gespielt? Wie lange? Keine Ahnung.</h3>
        <p>Verstreute Erinnerung statt Plan. Keine Zeitachse, keine Serie, keine ehrliche Null. Nur ein Nebel aus Sitzungen, den du nicht prüfen kannst.</p>
        <div class="vhs__tape"><span class="tag tag--ghost">Keine Zeitachse</span><span class="tag tag--ghost">Keine Serie</span><span class="tag tag--ghost">Kein Nachweis</span></div>
      </article>
      <div class="comic-wrap reveal" aria-label="Comic: deine ersten 20 Sekunden mit PULSE">
        <div class="comic-head"><h3>Deine ersten 20 Sekunden mit PULSE</h3><span class="tag tag--ghost">4 Panels · Beispielgeschichte</span></div>
        <div class="comic-grid">
          <article class="comic-panel"><span class="comic-panel__num">Panel 01 · 0–5 Sek</span><h4>PULSE hinzufügen</h4><p>Einladen mit sechs kleinen Rechten. Kein Administrator. Kein Message-Content-Intent.</p><div class="comic-art"><span class="comic-bubble">„Kein Passwort.“</span></div></article>
          <article class="comic-panel"><span class="comic-panel__num">Panel 02 · 5–10 Sek</span><h4>/help starten</h4><p>Öffne das Themenmenü und sieh die echten ${BOT_FACTS.slotsUsed} Befehle. Starte mit /demo oder /today.</p><div class="comic-art"><span class="comic-glyph" aria-hidden="true">›</span></div></article>
          <article class="comic-panel"><span class="comic-panel__num">Panel 03 · 10–15 Sek</span><h4>Sitzung beenden</h4><p>Zeit zählt erst ab 2 Minuten. Ein offener Lauf zeigt „Noch nicht gezählt“.</p><div class="comic-art" aria-hidden="true"><span class="comic-bars"><i style="height:38%"></i><i style="height:62%"></i><i style="height:48%"></i><i style="height:92%"></i><i style="height:70%"></i></span></div></article>
          <article class="comic-panel"><span class="comic-panel__num">Panel 04 · 15–20 Sek</span><h4>Erste Karte lesen</h4><p>Heute, Serie, Top-Spiel. Dann setze ein Ziel in /settings und lass PULSE schauen.</p><div class="comic-art"><span class="comic-bubble">„Das sind 1h 40m.“</span></div></article>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="two-point-oh" aria-labelledby="two-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">PULSE ${BOT_FACTS.version} · jetzt live</span><h2 id="two-title">Profil, Freunde, Suche und Privatmodus sind live.</h2></div>
      <div class="section-head__more"><p class="lead">Version ${BOT_FACTS.version} bringt den Spielpakt: eine Karte für zwei Personen, bei der beide auf Beitreten drücken, und die Karte teilt nur Flags. Nie Spielzeit, nie die Zahlen einer Person, nie eine Rangliste. Sie steht auf Bilder und Servern auf /game, der Spielsuche bei ähnlichem Namen, /charts und dem Radar, das Roblox' eigene Charts liest, und der deutschen Befehlsliste für alle Befehle, Jump-in-Links, der eigenen Statuskarte und dem Privatmodus. Deutsch steht neben Englisch in /settings, mit /demo, /profile, /collection, /friends, /history, /mydata und den neun Seiten der PULSE-Welt: ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Slash-Befehlen sind live, ${BOT_FACTS.tests} Tests, mit schnelleren Karten in Discords 3-Sekunden-Fenster, fünf geschriebenen Karten-Zuständen und einer privaten Wochennotiz für den Inhaber. Teilen ist standardmäßig privat: nichts wird geteilt, bis das Mitglied es einschaltet. Die Karten unten sind klar als Beispiele markiert.</p><a class="link-arrow" href="/de/listing">Listungsseite öffnen <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="two-col">
      <article class="wrapped-card holo reveal" aria-label="Beispiel-Wrapped-Karte, live in 2.1.0, Beispieldaten">
        <div class="wrapped-top"><span class="wrapped-kicker">Wrapped · Beispielmonat</span><span class="tag">Live in 2.1.0</span></div>
        <div class="wrapped-big">22h 40m</div>
        <p class="wrapped-sub">gezählt in diesem Beispielmonat. Top-Spiel: Harbor Builder, 8h 40m. Nur aus Beispieldaten gebaut, nie aus Vorhersagen.</p>
        <div class="wrapped-grid">
          <div class="wrapped-stat"><span>Beste Serie</span><b>9 Tage</b></div>
          <div class="wrapped-stat"><span>Bester Tag</span><b>Sa · 3h 10m</b></div>
          <div class="wrapped-stat"><span>Aktivste Stunde</span><b>20:00</b></div>
          <div class="wrapped-stat"><span>Neue Spiele</span><b>3</b></div>
          <div class="wrapped-stat"><span>Score-Änderung</span><b>+8 Punkte</b></div>
          <div class="wrapped-stat"><span>Top-Spiel</span><b>Harbor Builder</b></div>
        </div>
        <div class="wrapped-foot"><span class="example-tag">Beispieldaten</span><a class="link-arrow" href="/playground#wrapped">Beispiel-Wrapped öffnen <span class="arr" aria-hidden="true">→</span></a></div>
      </article>
      <div class="profile-frame friends-frame reveal" aria-label="Freunde-Beispielkarten, live in 2.1.0, Beispieldaten">
        <span class="deco-corner deco-corner--tl" aria-hidden="true"></span><span class="deco-corner deco-corner--tr" aria-hidden="true"></span><span class="deco-corner deco-corner--bl" aria-hidden="true"></span><span class="deco-corner deco-corner--br" aria-hidden="true"></span>
        <div style="padding:8px;display:grid;gap:12px">
          <div class="tag-row" style="justify-content:space-between"><span class="eyebrow">Freunde · live in 2.1.0</span><span class="tag">Nur für Freunde, Beispieldaten</span></div>
          ${[['Beispiel-Freund A', 'A', 'Level 18 · Harbor Builder', '4h 20m diese Woche'], ['Beispiel-Freund B', 'B', 'Level 9 · Neon Obby Rush', '7 Tage Serie'], ['Beispiel-Freund C', 'C', 'Level 14 · Skyforge Tycoon', 'Score 71']].map(([name, ini, meta, stat]) => `<div class="friend-card"><div class="friend-card__top"><span class="avatar-disc" aria-hidden="true">${ini}</span><div><h4>${esc(name)}</h4><span class="friend-card__meta">${esc(meta)}</span></div></div><p>${esc(stat)} · in diesem Beispiel mit dir geteilt</p></div>`).join('')}
          <p class="small muted">Beispieldaten. Teilen ist standardmäßig privat: nichts wird geteilt, bis das Mitglied es einschaltet; nur zugestimmte Freunde erscheinen. Kein Live-Status auf der Website: PULSE zeigt nie den Live-Status oder Spielverlauf einer anderen Person.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh" id="home-faq" aria-labelledby="home-faq-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Klare Antworten</span><h2 id="home-faq-title">Kein Passwort. Keine Schreibaufrufe. Keine Überraschungen.</h2></div>
      <div class="section-head__more"><a class="btn btn--ghost btn--sm" href="/de/faq">Alle ${FAQ_DE.length} Antworten lesen <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="faq-list reveal-group">
      ${FAQ_DE.slice(0, 4).map((f, i) => `<details class="faq-item"${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><div class="faq-item__body"><p>${esc(f.a)}</p></div></details>`).join('\n      ')}
    </div>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', chrome: DE_CHROME, activeKey: 'index', scripts: ['pulse.js'] });
}

/* ---------------------------------------------------------------- */
/* FUNKTIONEN                                                        */
/* ---------------------------------------------------------------- */
const DE_SHOTS = [
  {
    id: 'pulse-glass', glyph: '●', tag: 'Pulse Glass 2 · jetzt live',
    title: 'Eine Karte. Deine ganze Woche im Fokus.',
    text: 'Die /pulse-Karte ist eine Textkarte in der Form, die PULSE sendet: dunkle Fläche, dünner roter Balken links, ein kleines gezeichnetes Symbol vor der Überschrift, Zeilen mit Bezeichnung und Wert und eine leise Fußzeile mit Quelle und Berliner Zeit. Sie zeigt deinen Pulse Score von 100, das Bandwort, heute bisher, deine aktuelle Serie und den Zielfortschritt, wenn ein Ziel gesetzt ist, dazu einen kompakten Bestwerte-Block mit dem Knopf „See all records“.',
    points: [`${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Slash-Befehlsplätzen belegt, ${BOT_FACTS.commands} Befehle, ${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Testdateien.`, 'Pulse-Score-Gewichte: Zeit 50, Beständigkeit 30, Vielfalt 20.', 'Private Karte. „Nur Spielgewohnheiten. Kein Gesundheitsrat.“', 'Kompakter Bestwerte-Block mit dem Knopf „See all records“ auf /today, /stats, /achievements, /goals, /streak und /pulse.'],
    cards: [tcPulse('de')],
    links: [['/de/score', 'Zum Score-Rechner'], ['/#card-demo', 'Karten wechseln']],
  },
  {
    id: 'timeline-heatmap', glyph: '≡', tag: 'Zeitachse + Heatmap · jetzt live',
    title: 'Sieben Tage, acht Wochen, null erfundene Minuten.',
    text: '/timeline zeigt die letzten 7 Berliner Tage als sieben Zeilen mit Zeit pro Tag; Lücken bleiben Lücken, kurze Blicke stehen getrennt. /heatmap ergänzt ein 8-Wochen-Raster und ein Raster Wochentag × Stunde, nennt die aktivste Stunde und den aktivsten Tag in Worten und sagt bei dünnen Daten klar „Noch zu wenig Spielzeit für ein Muster.“ Beide sind hier als Textkarten gezeichnet, wie PULSE sie sendet.',
    points: ['Kurze Blicke unter 2 Minuten zählen nie als Spielzeit.', 'Offene Läufe bleiben „Noch nicht gezählt“.', 'Zeilen mit Bezeichnung und Wert behalten bei 390 px zwei innere Spalten, nie eine und nie drei.'],
    cards: [tcTimeline('de'), tcHeatmap('de')],
    links: [['/playground#timeline', 'Zeitachse testen'], ['/playground#heatmap', 'Heatmap testen']],
  },
  {
    id: 'radar', glyph: '↑', tag: 'Radar · live in 2.1.0',
    title: 'Radar-Vorschläge, jeder mit Begründung.',
    text: '/radar ist live in 2.1.0 mit vier Ansichten: trendend, kommend, bewertet und Stichwort. Es vergleicht öffentliche Roblox-Daten mit deiner gespielten Liste, und jeder Vorschlag trägt eine Begründung und eine Methodenzeile, damit ein Vorschlag kein Rätsel bleibt. Die Karte ist hier als Textkarte gezeichnet, mit Quelle und Berliner Zeit in einer leisen Fußzeile.',
    points: ['Radar liest öffentliche Roblox-Daten; kein Cookie nötig.', 'Jeder Vorschlag nennt die Übereinstimmung in einer Methodenzeile.', 'Bis zu 5 Spiele pro Seite mit 10 Minuten Cache.'],
    cards: [tcRadar('de')],
    links: [['/discover#radar', 'Methode ansehen'], ['/de/commands', 'Radar-Befehl öffnen']],
  },
  {
    id: 'ask-profile', glyph: '›', tag: 'KI fragen + Profil · live in 2.1.0',
    title: 'Frag deine eigenen Fakten. Sieh dein PULSE-Profil.',
    text: '/ask ist ein privater KI-Chat, der nur aus deinen verfolgten Fakten antwortet. Er versucht NVIDIA, dann Gemini, dann einen kostenlosen öffentlichen Endpunkt und fällt auf eine einfache Datenantwort zurück. /profile ist jetzt dein PULSE-Profil: eine Heldenkarte mit Banner, Bio, Lieblingsspiel, Levelbalken, Abzeichen und Meilensteinen, ein Bearbeiten-Formular und ein 720-px-Teilenbild. /collection sortiert deine gespielten Spiele in selbst gemachte Kategorien.',
    points: ['KI-Anfragen enthalten nie das Cookie, Tokens, Dateipfade oder andere Mitglieder.', 'Gleiche Fragen werden 10 Minuten zwischengespeichert.', 'Teilen ist standardmäßig privat; drei Schalter liegen in /settings, und die Teilen-Bilder enthalten kein Cookie und keine E-Mail.'],
    cards: [tcAsk('de'), tcProfile('de')],
    links: [['/discover#ask', 'Sechs Antworten lesen'], ['/de/profile', 'Profilseite öffnen']],
  },
];

const DE_NEW_BLOCKS = [
  { id: 'records', glyph: '↑↑', name: 'records', title: 'Bestwerte und Abzeichen nur für den Inhaber', text: '/records ist jetzt eine Karte nur für den Inhaber mit zwei Ansichten: Diese Woche und Allzeit. Die aktuelle Serie steht als größter Text über sieben Mo–So-Marken (gefüllt gespielt, hohl verpasst, gepunktet heute offen), mit genau zwei Knöpfen, die die Ansicht wechseln und nichts ändern. /badges ist eine Karte nur für den Inhaber mit verdienten Meilenstein-Abzeichen und dem nächsten ausgegraut, aber lesbar. Ein kompakter Bestwerte-Block mit dem Knopf „See all records“ bleibt auf /today, /stats, /achievements, /goals, /streak und /pulse.' },
  { id: 'achievements', glyph: '✓', name: 'achievements', title: 'Errungenschaften mit echtem Fortschritt', text: 'Abzeichen-Fortschritt und die Gesamtzahl des Katalogs. In der Beispielkarte: 3 von 7 Fortschritt und 24 insgesamt. Abzeichen kommen nur aus gespeicherten gezählten Sitzungen.' },
  { id: 'goals', glyph: '▲', name: 'goals', title: 'Ziele mit Restzeit', text: 'Tages- und Wochenziele in einer Karte. Das Beispiel zeigt 2h 10m diese Woche übrig. Ein verpasster Tag wird nie bestraft, und offene Läufe zählen erst nach dem Ende.' },
  { id: 'streak', glyph: '≡', name: 'streak', title: 'Serien als Markierungsreihe', text: 'Tage in Folge mit mindestens einer gezählten Sitzung. Die Karte zeigt eine 14-Tage-Reihe sowie aktuelle und beste Serie. Heute zählt, solange heute läuft.' },
];

function deFeatures() {
  const meta = metaFor('features');
  const body = `
${pageHero({
    eyebrow: 'Funktionen', title: 'Jede Roblox-Statistik. Ein lebendiges Puls-System.',
    lead: `PULSE macht aus Nur-Lese-Roblox-Daten kleine Textkarten, die auf dem Handy klar lesbar sind. Bot ${CONFIG.botVersion} öffnet /friends auf dem wöchentlichen Freundes-Board: Spielzeit, Sitzungen und längster Tag, mit deiner markierten eigenen Zeile und dem Abstand zur Zeile darüber. Die Bestwerte-Karte und die Abzeichen-Karte bleiben live, dazu ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Befehlsplätzen und kein freier Platz, ${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Testdateien und ${BOT_FACTS.glyphs} Symbole. Alles hier ist live in Bot ${CONFIG.botVersion}: Profil, Freunde, neun Verlaufsansichten, /mydata, der Spielpakt, die PULSE-Welt, die Chart-Regale, Bilder und Server auf /game, die Spielsuche bei ähnlichem Namen und alle ${BOT_FACTS.commands} Befehle.`,
    crumbs: crumbs([['Start', '/de/'], ['Funktionen', '/de/features']]),
    extra: `<div class="page-hero__actions">${inviteButton('PULSE hinzufügen', 'btn btn--primary')}${linkArrow('/de/commands', `Alle ${BOT_FACTS.commands} Befehle durchsuchen`)}</div>${trustNote('de')}<div class="tag-row"><span class="tag">Live-Version ${CONFIG.botVersion}</span><span class="tag tag--ghost">${BOT_FACTS.commands} Befehle</span><span class="tag tag--ghost">${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen</span><span class="tag tag--ghost">${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Dateien</span><span class="tag tag--ghost">Pulse Glass 2</span></div>`,
  })}
<section class="section section--tight" aria-labelledby="de-steps-title">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">Neu hier?</span><h2 id="de-steps-title">Springe zu dem Tutorial-Schritt, der passt.</h2></div>
    ${tutorialLinks('de')}
  </div>
</section>
<section class="section section--tight" id="neu-28" aria-labelledby="neu-28-title">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">Live seit 2.28.0</span><h2 id="neu-28-title">Spielpakt: eine Karte für zwei Personen, nur Flags.</h2></div>
    <div class="grid grid--3 reveal-group">
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">◊</span><h3 class="mt-12">Zwei Personen, beide drücken Beitreten</h3><p>Ein Spielpakt ist eine Karte für zwei Personen, die beide PULSE nutzen. Beide drücken zuerst auf Beitreten. Danach zeigt die Karte nur Flags: an wie vielen Tagen diese Woche ihr beide gespielt habt, und welches Spiel ihr beide gespielt habt, wenn beide das Teilen von Spielen eingeschaltet haben.</p></article>
      <article class="info-card"><h3>Nie Spielzeit, nie eine Rangliste</h3><p>Keine Spielzeit, keine Zahlen einer Person, keine Rangliste. Jede Seite kann gehen, dann wird die Karte für beide gelöscht. Verfolgt eine Seite nicht, sagt die Karte, dass eine Seite gerade nicht verfolgt und diese Karte wartet.</p></article>
      <article class="info-card"><h3>Warum nur Flags</h3><p>Roblox erlaubt nicht, dass eine Person die Spieldaten einer anderen Person sieht. Deshalb teilt PULSE nur Flags. Ein Pakt speichert zwei Nutzer-IDs, die zwei Daten und die Flags; Verlassen oder /forget in einer DM entfernt ihn.</p></article>
    </div>
    <div class="btn-row mt-16">${linkArrow('/de/pacts', 'Spielpakt ansehen')}</div>
  </div>
</section>
<section class="section section--tight" id="neu-24" aria-labelledby="neu-24-title">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">Live seit 2.4.0</span><h2 id="neu-24-title">Deutsch neben Englisch, eine Serien-Warnung und ein Teilen-Kanal.</h2></div>
    <div class="grid grid--3 reveal-group">
      <article class="info-card"><h3>Englisch und Deutsch</h3><p>PULSE spricht Englisch und Deutsch. Eine gespeicherte Sprache pro Mitglied liegt in <a href="/de/commands#cmd-settings">/settings</a>. Zahlen und Datum folgen ihr: de-DE zeigt 1.234,5, TT.MM.JJJJ und 24-Stunden-Zeit.</p></article>
      <article class="info-card"><h3>Serie in Gefahr</h3><p><a href="/de/commands#cmd-alerts">/alerts streak on|off</a> sendet eine nächtliche Warnung, wenn eine Serie auf dem Spiel steht: höchstens einmal am Tag, standardmäßig aus, mit einem Knopf „Zeige meine Serie“.</p></article>
      <article class="info-card"><h3>Dein Teilen-Kanal</h3><p><a href="/de/commands#cmd-profile">/profile settings</a> speichert einen Kanal, und /profile share postet deine Teilen-PNG(s) dorthin. Ist der Kanal weg oder nicht beschreibbar, kommt eine private Zeile mit neuer Kanalauswahl.</p></article>
      <article class="info-card"><h3>Lesbare Karten</h3><p>Jede Karte hat eine einzeilige Textfassung mit ihrer Hauptzahl, jedes hochgeladene Bild eine Bildbeschreibung mit seiner Hauptzahl, und Knopfbeschriftungen beginnen mit einem Verb und bleiben unter 38 Zeichen.</p></article>
      <article class="info-card"><h3>Eine Begrüßung, zwei Knöpfe</h3><p>Beim Beitritt postet PULSE genau eine Willkommenskarte mit zwei Knöpfen: Try it (primär) und Setup (sekundär). Sonst wird nichts gepostet, und ein Neustart postet sie nie erneut.</p></article>
      <article class="info-card"><h3>Listungsworte offen</h3><p>Pitch, Beschreibung, fünf Tags und fünf Listungsbilder des Bots stehen jetzt auf der <a href="/de/listing">Listungsseite</a> auf Deutsch und Englisch, mit Einladungslink und Rechten 117824.</p></article>
    </div>
  </div>
</section>

<section class="section section--tight" id="honest-permissions" aria-labelledby="honest-permissions-title">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">Ehrliche Berechtigungen</span><h2 id="honest-permissions-title">Sechs kleine Berechtigungen. Nie Administrator.</h2></div>
    <div class="info-card honest-permissions" data-honest-permissions>
      <p>Die Einladung fragt nur nach Recht 117824: Kanal sehen (1024), Nachrichten senden (2048), Embeds senden (16384), Dateien anhängen (32768), Verlauf lesen (65536) und Reaktionen hinzufügen (64). PULSE fragt nie nach Administrator, Server verwalten oder Kick.</p>
      <div class="invite-facts">
        <span class="tag">Kanal sehen · 1024</span><span class="tag">Nachrichten senden · 2048</span><span class="tag">Embeds senden · 16384</span><span class="tag">Dateien anhängen · 32768</span><span class="tag">Verlauf lesen · 65536</span><span class="tag">Reaktionen hinzufügen · 64</span><span class="tag tag--ghost">Summe · 117824</span><span class="tag tag--preview">Nie Administrator</span>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight" aria-label="Karten-Galerie">
  <div class="wrap">
    <div class="shot-list">
      ${DE_SHOTS.map((s, i) => `<article class="shot-row reveal${i === 0 ? ' is-in' : ''}" id="${s.id}">
        <div class="shot-copy">
          <div class="tag-row"><span class="tag-row"><span class="tag${s.tag.includes('Arbeit') ? ' tag--preview' : ''}">${esc(s.tag)}</span></span><span class="glyph glyph--sm" aria-hidden="true">${esc(s.glyph)}</span></div>
          <h2>${esc(s.title)}</h2>
          <p>${esc(s.text)}</p>
          <ul class="shot-points">${s.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
          <div class="btn-row">${s.links.map(([href, label], j) => `<a class="btn ${j === 0 ? 'btn--primary' : 'btn--ghost'} btn--sm" href="${href}">${esc(label)} <span class="arr" aria-hidden="true">→</span></a>`).join('')}</div>
        </div>
        <div class="shot-frame shot-frame--cards${s.cards.length > 1 ? ' shot-frame--pair' : ''}">
          ${s.cards.join('')}
        </div>
      </article>`).join('\n      ')}
    </div>
    <p class="small muted mt-16">Alle Karten auf dieser Seite sind als Text in der Form gezeichnet, die PULSE sendet, gebaut aus festen Beispieldaten. Sie sind keine Screenshots eines echten Discord-Kontos. Gezeichnete Knöpfe sind auf dieser Seite nicht aktiv.</p>
  </div>
</section>

<section class="section section--tight" id="cards-390" aria-labelledby="cards-390-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Karten bei 390 px</span><h2 id="cards-390-title">Was PULSE sendet, in Handybreite.</h2></div>
      <div class="section-head__more"><p class="lead">Jedes Beispiel unten sitzt in einer 390-px-Handy-Spalte und nutzt den eigenen Stil der Website, dunkles Rot und Schwarz: dunkle Fläche, dünner roter Balken links, ein kleines gezeichnetes Symbol vor der Überschrift, Zeilen mit Bezeichnung und Wert und eine leise Fußzeile mit Quelle und Berliner Zeit. Zeilen behalten am Handy zwei innere Spalten, nie eine und nie drei. Feste Beispieldaten; gezeichnete Knöpfe sind nicht aktiv.</p><span class="example-tag">Beispieldaten</span></div>
    </div>
    ${textCardRing('de')}
    <p class="small muted mt-16">Acht Beispiele: /pulse, /today, /records, /timeline, /heatmap, /radar, /ask und /profile. /records ist eine Ansicht; die anderen Karten sind Live-Slash-Befehle in Bot ${CONFIG.botVersion}. Eine neue Marke bleibt 7 Tage lang als neu markiert.</p>
  </div>
</section>

<section class="section section--tight" id="records-goals" aria-labelledby="progress-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Live in 2.1.0</span><h2 id="progress-title">Bestwerte, Errungenschaften, Ziele und Serien.</h2></div>
      <div class="section-head__more"><p class="lead">Vier private Fortschrittskarten im gleichen Pulse-Glass-2-Stil. /records ist jetzt eine Karte nur für den Inhaber mit den Ansichten Diese Woche und Allzeit, mit der aktuellen Serie als größtem Text und sieben Mo–So-Marken; /badges ist eine Karte nur für den Inhaber mit verdienten Meilenstein-Abzeichen und dem nächsten ausgegraut, aber lesbar. Die anderen drei stehen neben einem kompakten Bestwerte-Block mit dem Knopf „See all records“ auf /today, /stats, /achievements, /goals, /streak und /pulse. Jede ist heute ein Live-Befehl. Die Karten unten sind echtes HTML mit festen Beispieldaten.</p><span class="example-tag">Beispieldaten</span></div>
    </div>
    <div class="grid grid--4 feature-blocks reveal-group">
      ${DE_NEW_BLOCKS.map((b) => `<article class="info-card holo" id="${b.id}">
        <div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">${esc(b.glyph)}</span><span class="tag">Jetzt live</span></div>
        <h3 class="mt-12">/${esc(b.name)}</h3>
        <p class="small muted" style="margin-top:-4px">${esc(b.title)}</p>
        <p class="mt-8">${esc(b.text)}</p>
        <div class="mt-12">${deChips(['/' + b.name])}</div>
      </article>`).join('\n      ')}
    </div>
    <div class="wall-grid wall-grid--cards wall-grid--four reveal-group mt-16" aria-label="Vier neue Beispielkarten, alle Beispieldaten">
      ${gCardRecords('de')}
      ${gCardAchievements('de')}
      ${gCardGoals('de')}
      ${gCardStreak('de')}
    </div>
    <p class="small muted mt-12">Jede Karte oben sagt Beispieldaten auf ihrer Stirn. Nichts hier ist ein echtes Roblox-Konto, und die Website zeigt nie den Live-Status oder Spielverlauf einer anderen Person.</p>
  </div>
</section>

<section class="section section--mesh" id="new-20" aria-labelledby="new20-title">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Live in 2.1.0</span><h2 id="new20-title">Profil, Freunde, Verlauf und meine Daten.</h2></div>
      <div class="section-head__more"><p class="lead">Vier neue Slash-Befehle und ein volles Profil. Jede Karte unten ist gezeichnetes HTML mit festen Beispieldaten, direkt auf der Karte markiert.</p><span class="example-tag">Beispieldaten</span></div>
    </div>
    <div class="grid grid--3 reveal-group">
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">■</span><span class="tag">Jetzt live</span></div><h3 class="mt-12">/profile</h3><p>Eine Karte mit deinem echten Roblox-Headshot (420 × 420) und Ganzkörper-Avatar, ein Banner aus Level, Serie und bester Stunde, eine Abzeichen-Leiste (sechs Symbole plus „+N mehr“), sieben Zahlen und eine Tagline bis 60 Zeichen. Teilen erzeugt zwei PNGs nur auf Knopfdruck.</p><div class="mt-12">${linkArrow('/de/profile', 'Profilseite öffnen')}</div></article>
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▤</span><span class="tag">Neuer Befehl</span></div><h3 class="mt-12">/collection</h3><p>Alle gespielten Spiele an einem Ort, sortiert in Kategorien, die du selbst machst. Kategorien hinzufügen, umbenennen, verschieben und entfernen; der leere Zustand sagt, wie du startest.</p><div class="mt-12">${deChips(['/collection'])}</div></article>
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●●</span><span class="tag">Neuer Befehl</span></div><h3 class="mt-12">/friends</h3><p>Nichts wird geteilt, bis das Mitglied es einschaltet. Freundesliste, ein Board mit einem Wert über ein Zeitfenster („verfolgte Tage, letzte 7 Tage“), jeder Rang mit eigener Änderung gegen letzte Woche, eine Vergleichszeile in Worten und ein Verlassen-Knopf ohne Begründung.</p><div class="mt-12">${linkArrow('/de/friends', 'Freunde-Seite öffnen')}</div></article>
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">≡</span><span class="tag">Neuer Befehl</span></div><h3 class="mt-12">/history</h3><p>Neun Ansichten: Sitzungen, Sitzungsnotizen, Zeitkapseln, Sitzungs-DNA, PULSE-Epochen, Paar-Finder, Rätselwert, Rotationsrad und Kalender.</p><div class="mt-12">${linkArrow('/de/history', 'Verlaufsseite öffnen')}</div></article>
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">✓</span><span class="tag">Neuer Befehl</span></div><h3 class="mt-12">/mydata</h3><p>Gespeicherte Daten auflisten, Cookie entfernen, pulse-data.json exportieren oder alles löschen. Drei Teilen-Schalter liegen in /settings; eine verborgene Zahl ist nie aus einer anderen ableitbar.</p><div class="mt-12">${linkArrow('/de/my-data', 'Datenschutz und meine Daten')}</div></article>
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">↑</span><span class="tag">Keine neuen KI-Aufrufe</span></div><h3 class="mt-12">Weiter nur Lesen</h3><p>Kein Kaufen, Handeln, Roblox-Beitritt, keine Roblox-Nachrichten und keine Roblox-Freundschaftsanfragen. Keine Vorhersagen künftiger Spielzeit. PULSE ${CONFIG.botVersion} bringt keine neuen KI-Aufrufe.</p><div class="mt-12">${linkArrow('/de/datenschutz', 'Versprechen lesen')}</div></article>
    </div>
    <div class="wall-grid wall-grid--cards reveal-group mt-24" aria-label="Sechs Beispielkarten aus 2.1.0, alle Beispieldaten">
      ${gCardProfileHero('de')}
      ${gCardCollection('de')}
      ${gCardFriends('de')}
      ${gCardHistory('de')}
      ${gCardMyData('de')}
      ${gCardSwitches('de')}
    </div>
  </div>
</section>

<section class="section" id="new-21" aria-labelledby="new21-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Neu in 2.1.0</span><h2 id="new21-title">Schnellere Karten, klare Zustände, eine private Wochennotiz.</h2></div>
      <div class="section-head__more"><p class="lead">PULSE 2.1.0 ändert, wie Antworten ankommen: nie außerhalb von Discords 3-Sekunden-Fenster, immer in einem von fünf geschriebenen Zuständen, und einmal pro Woche mit einer kurzen privaten Notiz für den Inhaber. Beide Karten unten sind gezeichnete Beispiele.</p></div>
    </div>
    <div class="grid grid--4 reveal-group">
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">↻</span><h3 class="mt-12">Antwortbremse und Budgets</h3><p>Eine Bremse hält jede Antwort in Discords 3-Sekunden-Fenster. Karten halten feste Budgets ein: Titel bis 60 Zeichen, drei Felder, zusammen bis 6.000 Zeichen, eine Prüfung für die Handy-Anzeige und eine einfache Ersatzzeile über jeder Karte. Keine leeren Zeichenketten.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">≡</span><h3 class="mt-12">Fünf geschriebene Zustände</h3><p>Jedes Panel zeigt einen Zustand: Laden, leer beim ersten Mal, kein Treffer, fehlgeschlagen und fertig. Ein leerer Zustand sagt, was du als Nächstes tun kannst, und sagt nie „Keine Daten“.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▦</span><h3 class="mt-12">Deine drei Zahlen</h3><p>Einmal pro Woche, Montag nach 09:00 Berlin, bekommt der Inhaber eine private DM: aktive Mitglieder, funktionierende Befehle als Anteil, der häufigste Fehler nach Befehlsnamen und ein Ruhezeit-Wert. Jede Zeile sagt „Noch nicht genug Daten“, wenn zu wenig da ist. Nie mit Mitgliedsnamen.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><h3 class="mt-12">Nutzungsprotokoll</h3><p>Ein kleines Protokoll hält nur fünf Ereignisse fest. Ein fehlgeschlagener Eintrag bricht nie einen Befehl.</p></article>
    </div>
    <div class="wall-grid wall-grid--cards reveal-group mt-24" aria-label="Zwei neue Beispielkarten aus 2.1.0, alle Beispieldaten">
      ${gCardTrend('de')}
      ${gCardThreeNumbers('de')}
    </div>
  </div>
</section>

<section class="section section--deep" id="commands-overview" aria-labelledby="cmd-overview-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Jeder Live-Befehl</span><h2 id="cmd-overview-title">${COMMANDS.length} Live-Befehle. Eine Glass-Kachel pro Befehl.</h2></div>
      <div class="section-head__more"><p class="lead">Jeder Befehl antwortet mit einer Karte. Aktivitätsbefehle funktionieren für Mitglieder im Server des Bots. Jeder Befehl ist im Explorer oben gelistet.</p>${linkArrow('/de/commands', 'Zum Befehls-Explorer')}</div>
    </div>
    <div class="cmd-tile-grid reveal-group">
      ${COMMANDS.map((c) => { const t = c.de || {}; return `<article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">${esc(c.glyph)}</span><div class="cmd-tile__body"><h3>/${esc(c.name)}</h3><p>${esc(t.line || c.line)}</p><div class="cmd-tile__meta"><span class="tag tag--ghost">${esc(t.catLabel || c.catLabel)}</span><span class="tag${/Nur Inhaber/.test(t.access || c.access) ? ' tag--preview' : ''}">${esc(t.access || c.access)}</span></div></div></article>`; }).join('\n      ')}
    </div>
    <div class="note-card" style="margin-top:32px;max-width:820px"><span class="example-tag">${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen belegt</span><b>${BOT_FACTS.commands} Befehle sind live.</b><p>PULSE ${CONFIG.botVersion} nutzt ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} eigenen Befehlsplätzen, weiter unter Discords 100, darunter <a href="/de/commands/demo">/demo</a> mit Beispieldaten, die <a href="/de/game">/game-Seite</a> und /privacy. Die Testsuite läuft ${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Testdateien. <a href="/roadmap">Zur Roadmap</a>.</p></div>
  </div>
</section>

<section class="section section--mesh" aria-labelledby="layers-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Unter dem Glas</span><h2 id="layers-title">Drei Schichten. Ein Versprechen.</h2></div>
      <div class="section-head__more"><p class="lead">Ein harter Nur-Lese-Schutz, eine reine Daten-Engine und ein Kartensystem, das sagt, was es meint.</p></div>
    </div>
    <div class="grid grid--3 reveal-group">
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">✓</span><h3 class="mt-12">Der Schutz</h3><p>Jede Roblox-Anfrage läuft durch eine Erlaubnisliste im Code. Nur GET-Leseaufrufe und ein fester Präsenz-POST, den Roblox verlangt. URLs außerhalb der Liste erreichen fetch nie, und das Cookie wird nie gedruckt.</p><p><a href="/de/datenschutz">Zur Datenschutzseite</a></p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">≡</span><h3 class="mt-12">Die Engine</h3><p>Pulse Core ist rein und testbar: Zeitachsen, Heatmaps, Serien, Bestwerte, Ziele, der Katalog mit 24 Abzeichen, 26 Profil-Meilensteine und der Pulse Score. Sie nutzt nur gespeicherte gezählte Läufe und erfindet keine fehlende Minute.</p><p><a href="/de/score">Zum Score-Rechner</a></p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><h3 class="mt-12">Die Stimme</h3><p>Ein signalroter Akzent. Gezeichnete Textzeichen. Keine Emoji, keine Ausrufezeichen, keine geratenen Zahlen. Fehler beginnen mit „Roblox hat nicht geantwortet“ und nennen den Grund in einer Zeile.</p><p><a href="/changelog">Zum echten Changelog</a></p></article>
    </div>
    <div class="ascii-panel reveal" aria-label="ASCII-Zeichnung des PULSE-Logos in einem Terminal-Panel">
      <div class="ascii-panel__bar"><span class="ascii-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>pulse --read-only</span><span class="tag tag--ghost">ASCII-Kunst</span></div>
      <pre aria-hidden="true">
 ____  _   _ _     ____ _____
|  _ \| | | | |   / ___| ____|
| |_) | | | | |   \___ \  _|
|  __/| |_| | |___ ___) | |___
|_|    \___/|_____|____/|_____|</pre>
      <p class="ascii-panel__line">${BOT_FACTS.commands} Live-Befehle · 0 Schreibaufrufe · 1 Erlaubnisliste · nur Beispieldaten</p>
    </div>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', chrome: DE_CHROME, activeKey: 'features' });
}

/* ---------------------------------------------------------------- */
/* BEFEHLE                                                           */
/* ---------------------------------------------------------------- */
function deCommands() {
  const meta = metaFor('commands');
  const body = `
${pageHero({
    eyebrow: 'Befehls-Explorer', title: 'Finde den Befehl, den du brauchst.',
    lead: `${COMMANDS.length} Live-Slash-Befehle in Bot ${CONFIG.botVersion}, darunter die deutsche Befehlsliste für alle ${BOT_FACTS.commands} Befehle, /game mit reparierter Besuchszeile, die Datenschutz-Karte /privacy, /forget, /demo mit Beispieldaten, /foryou und das volle /profile. Suche nach Name, Option oder Aufgabe. Filtere nach Gruppe. Kopiere jedes Beispiel mit einem Tipp.`,
    crumbs: crumbs([['Start', '/de/'], ['Befehle', '/de/commands']]),
    extra: `<div class="page-hero__actions"><a class="btn btn--primary" href="#explorer">Suche starten <span class="arr" aria-hidden="true">↓</span></a><span class="tag-row"><span class="tag">${COMMANDS.length} live</span><span class="tag tag--ghost">${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen belegt</span><span class="tag tag--ghost">${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Dateien</span><span class="tag tag--ghost">0 tote Einträge</span></span></div><p class="small muted" style="max-width:62ch">Echte Befehlsnamen und Optionen kommen aus den Befehlsspezifikationen des Bots. „Keine Optionen“ heißt, es gibt nichts auszufüllen. Alle Beispiele nutzen Beispielwerte. Lese-Befehle tragen die Marke „Funktioniert in deinen DMs“, Schreib-Befehle die Marke „Nur im Server“.</p>`,
  })}
<section class="section section--tight" id="dm-block" aria-label="PULSE in deinen DMs">
  ${dmBlock('de')}
</section>

<section class="section section--tight" id="explorer" aria-label="Befehlssuche">
  ${commandExplorer('de')}
</section>

<section class="section section--deep" id="planned" aria-labelledby="planned-title">
  ${plannedSection('de')}
</section>

${germanBlock('de')}

<section class="section" aria-labelledby="shortcuts-title">
  <div class="wrap wrap--narrow">
    <div class="info-card">
      <span class="eyebrow">Tastatur + Kopieren</span>
      <h2 id="shortcuts-title" class="mt-8">Tastenkürzel auf dieser Seite.</h2>
      <div class="grid grid--2 mt-16">
        <ul class="clean-list clean-list--arrow">
          <li><b>Strg K</b> oder <b>Cmd K</b> springt zum Suchfeld.</li>
          <li><b>/</b> springt zur Suche, wenn du nicht gerade tippst.</li>
          <li><b>Esc</b> leert die Suche und verlässt dann das Feld.</li>
        </ul>
        <ul class="clean-list clean-list--arrow">
          <li><b>Tab</b> erreicht jeden Filter, Kopierknopf und jede Karte.</li>
          <li><b>Beispiel kopieren</b> nutzt die Zwischenablage und wählt den Text, wenn das blockiert ist.</li>
          <li><b>Beispielwerte</b> in Chips sind markiert, damit niemand sie für Live-Daten hält.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', chrome: DE_CHROME, activeKey: 'commands' });
}

/* ---------------------------------------------------------------- */
/* PULSE SCORE                                                       */
/* ---------------------------------------------------------------- */
function deScore() {
  const meta = metaFor('score');
  const body = `
${pageHero({
    eyebrow: 'Pulse Score · 0–100', title: 'Ein Wert, den du prüfen kannst. Jedes Mal.',
    lead: 'Pulse Score ist ein Wert für Spielgewohnheiten aus gespeicherten gezählten Sitzungen. Zeit zählt 50 Punkte, Beständigkeit 30 und Vielfalt 20. Bewege die Beispielregler und sieh die echte Formel sofort antworten.',
    crumbs: crumbs([['Start', '/de/'], ['Pulse Score', '/de/score']]),
    extra: `<div class="tag-row"><span class="example-tag">Beispielwerte, echte Formel</span><span class="tag tag--ghost">Quelle: src/core/pulse-score.js</span><span class="tag tag--ghost">Nur Spielgewohnheiten. Kein Gesundheitsrat.</span></div>`,
  })}
<section class="section section--tight" id="calculator" aria-label="Pulse-Score-Rechner">
  <div class="wrap">
    <div class="calc-layout" id="score-calc" data-lang="de">
      <div class="calc-panel">
        <div class="tag-row" style="justify-content:space-between;margin-bottom:8px"><h2>Beispielwerte</h2><span class="example-tag">Beispieldaten</span></div>
        <p>Diese Regler sind mit keinem Roblox-Konto verbunden. Sie nutzen feste Beispielwerte mit der exakten Pulse-Score-Funktion. Die Zeit wird gleichmäßig auf deine gewählten aktiven Tage verteilt.</p>
        <div class="control">
          <div class="control__label"><label for="score-time">Gezählte Spielzeit diese Woche</label><output class="control__value" id="val-time" for="score-time">5h 00m</output></div>
          <input class="range" type="range" id="score-time" min="0" max="20" step="0.5" value="5" aria-describedby="hint-time">
          <p class="control__hint" id="hint-time">0–20 Stunden. Jeder aktive Tag ist auf 2h begrenzt, die Woche auf 7h.</p>
        </div>
        <div class="control">
          <div class="control__label"><label for="score-days">Aktive Tage diese Woche</label><output class="control__value" id="val-days" for="score-days">5 Tage</output></div>
          <input class="range" type="range" id="score-days" min="0" max="7" step="1" value="5" aria-describedby="hint-days">
          <p class="control__hint" id="hint-days">0–7 Tage. Ein aktiver Tag braucht mindestens eine gezählte Sitzung; 7 ist volle Beständigkeit.</p>
        </div>
        <div class="control" style="margin-bottom:12px">
          <div class="control__label"><label for="score-games">Verschiedene Spiele</label><output class="control__value" id="val-games" for="score-games">5 Spiele</output></div>
          <input class="range" type="range" id="score-games" min="0" max="10" step="1" value="5" aria-describedby="hint-games">
          <p class="control__hint" id="hint-games">0–10 Spiele. 5 Spiele füllen die Vielfalt; ein sechstes Spiel bringt keine extra Punkte.</p>
        </div>
        <div class="calc-actions">
          <button type="button" class="btn btn--ghost btn--sm" id="score-example">Beispielwoche laden</button>
          <span class="tiny-label">Beispielwoche: 5h, 5 aktive Tage, 5 Spiele.</span>
        </div>
        <div class="method-line" style="margin-top:16px"><b>Echte Grenzen:</b><span>7.200 Sekunden pro lokalem Tag (2h), dann 25.200 Sekunden pro 7-Tage-Fenster (7h). In diesem Rechner werden Rohminuten begrenzt durch min(Minuten, aktive Tage × 120, 420).</span></div>
      </div>
      <div class="calc-panel" aria-labelledby="live-result-title">
        <div class="tag-row" style="justify-content:space-between;margin-bottom:6px"><h2 id="live-result-title">Live-Ergebnis</h2><span class="tag">Echte Formel</span></div>
        <div class="gauge-wrap">
          <svg viewBox="0 0 120 120" focusable="false" aria-hidden="true" data-chart="score-gauge">
            <defs><linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--fg-2)"/><stop offset="55%" stop-color="var(--accent-bright)"/><stop offset="100%" stop-color="var(--accent-deep)"/></linearGradient></defs>
            <circle class="gauge-track" cx="60" cy="60" r="52"></circle>
            <circle class="gauge-fill" id="score-gauge-fill" cx="60" cy="60" r="52" stroke="url(#gaugeGrad)" stroke-dasharray="326.73" stroke-dashoffset="75.15"></circle>
          </svg>
          <div class="gauge-center" data-chart-numbers="score-gauge"><span class="gauge-num" id="score-num">77</span><span class="gauge-total">/ 100</span></div>
        </div>
        <p class="result-band" id="score-band">Sehr aktive Spielwoche</p>
        <div class="parts">
          <div class="part">
            <div class="part__top"><b>Zeit · 50 Punkte</b><span class="part__pts" id="part-time-pts">35,71 / 50</span></div>
            <div class="part__bar" aria-hidden="true"><span id="part-time-bar" style="--ratio:.7143"></span></div>
          </div>
          <div class="part">
            <div class="part__top"><b>Beständigkeit · 30 Punkte</b><span class="part__pts" id="part-days-pts">21,43 / 30</span></div>
            <div class="part__bar" aria-hidden="true"><span id="part-days-bar" style="--ratio:.7143"></span></div>
          </div>
          <div class="part">
            <div class="part__top"><b>Vielfalt · 20 Punkte</b><span class="part__pts" id="part-games-pts">20,00 / 20</span></div>
            <div class="part__bar" aria-hidden="true"><span id="part-games-bar" style="--ratio:1"></span></div>
          </div>
        </div>
        <div class="calc-tip" id="calc-tip"><b>Die Vielfalt ist voll.</b> 5 Spiele füllen die 20 Vielfaltspunkte. Zeit und Beständigkeit liegen beide bei 71,4 %.</div>
        <div class="formula-live" id="formula-live" aria-label="Formel mit aktuellen Beispielwerten">round( 50 × 300 / 420 + 30 × 5 / 7 + 20 × 5 / 5 )<br>= round( 35,71 + 21,43 + 20,00 ) = 77</div>
        <p class="small muted mt-12">Beispielwerte, echte Formel. Werte werden erst am Ende auf eine ganze Zahl gerundet, genau wie beim Bot. Nur Spielgewohnheiten. Kein Gesundheitsrat.</p>
        <p class="sr-only" id="score-announce" role="status" aria-live="polite"></p>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh" id="how" aria-labelledby="how-title">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="blueprint reveal">
      <div class="blueprint__inner">
        <div class="stack" style="gap:14px">
          <span class="eyebrow">Formel, Grenzen und Bänder</span>
          <h2 id="how-title">Die exakte Funktion, offen erklärt.</h2>
          <p>PULSE bildet den Wert aus den letzten 7 Berliner Tagesschlüsseln. Tageszeit wird vor der Woche auf 7.200 Sekunden begrenzt, dann die Woche auf 25.200 Sekunden. Nur gezählte Sitzungen von 2 Minuten oder mehr zählen.</p>
          <div class="formula-box">
            <div class="formula-box__label">src/core/pulse-score.js · buildPulseScore</div>
            <code><span class="c">round</span>(
  <span class="m">50</span> × min(weeklyCappedSec, <span class="m">25200</span>) / <span class="m">25200</span>
+ <span class="m">30</span> × activeDays / <span class="m">7</span>
+ <span class="m">20</span> × min(distinctGames, <span class="m">5</span>) / <span class="m">5</span>
)</code>
          </div>
          <ul class="score-notes">
            <li><b>Zeit (50):</b> Tagesgrenze 7.200s, Wochengrenze 25.200s.</li>
            <li><b>Beständigkeit (30):</b> Ziel sind 7 aktive Tage.</li>
            <li><b>Vielfalt (20):</b> Ziel sind 5 verschiedene Spiele.</li>
            <li>Der Wert liegt zwischen 0 und 100 und beschreibt nur Spielgewohnheiten. Er ist kein Gesundheitsrat.</li>
          </ul>
          ${deChips(['/pulse', '/today', '/timeline'])}
        </div>
        <div class="stack" style="gap:8px">
          <h3 style="font-size:1.15rem">Die fünf Bänder</h3>
          <div class="bands" aria-label="Pulse-Score-Bänder">
            ${SCORE_BANDS.map((b) => `<div class="band-row${b.id === 'very_active' ? ' is-current' : ''}" data-band="${esc(BANDS_DE[b.id])}"><span class="band-row__range">${b.min}–${b.max}</span><span class="band-row__label">${esc(BANDS_DE[b.id])}</span><span class="band-row__pts">Score ${b.min}–${b.max}</span></div>`).join('\n            ')}
          </div>
          <p class="small muted mt-8">Die Markierung des aktuellen Bands folgt dem Rechner oben.</p>
          <div class="iso-note panel--inset" style="padding:14px;margin-top:8px">
            <h3 style="font-size:1.05rem;margin-bottom:4px">Rechenbeispiel</h3>
            <p class="small">5h 00m gezählt (300 min, unter der 7h-Grenze) + 5 aktive Tage + 5 Spiele = round(35,71 + 21,43 + 20,00) = <strong>77</strong>, „Sehr aktive Spielwoche“.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="counts-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">So zählt PULSE</span><h2 id="counts-title">Ehrliche Eingaben ergeben einen ehrlichen Wert.</h2></div>
      <div class="section-head__more"><p class="lead">Vier Zählregeln binden die Zahl an echte beendete Sitzungen.</p></div>
    </div>
    <div class="grid grid--4 reveal-group">
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">◊</span><h3 class="mt-12">2-Minuten-Regel</h3><p>Eine beendete Sitzung von 2 Minuten oder mehr zählt. Ein Besuch unter 2 Minuten ist ein „kurzer Blick“ und bleibt außerhalb der Spielzeit.</p></article>
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▦</span><h3 class="mt-12">Berliner Tage</h3><p>Tages- und Wochengrenzen folgen der Uhrzeit in Europe/Berlin. Das 7-Tage-Fenster endet am heutigen Berliner Datum.</p></article>
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><h3 class="mt-12">Offene Läufe warten</h3><p>Solange eine Sitzung offen ist, zeigen Karten „Noch nicht gezählt“. Zeit kommt nur aus beendeten Sitzungen.</p></article>
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">↑</span><h3 class="mt-12">Keine falsche Null</h3><p>Antwortet Roblox nicht, sagt PULSE es und nennt den Grund. Es füllt keine Lücke mit einer Schätzung.</p></article>
    </div>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', chrome: DE_CHROME, activeKey: 'score', scripts: ['pulse.js', 'demos.js'] });
}

/* ---------------------------------------------------------------- */
/* DATENSCHUTZ                                                       */
/* ---------------------------------------------------------------- */
function _legacyDePrivacy() {
  const meta = metaFor('privacy');
  const body = `
${pageHero({
    eyebrow: 'Nur-Lese-Versprechen', title: 'Es liest. Es handelt nie.',
    lead: 'PULSE liest öffentliche Roblox-Daten und deine eigenen beendeten Sitzungen und macht daraus Discord-Karten. Es kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Roblox-Nachrichten und fügt keine Roblox-Freunde hinzu. Diese Seite listet, was gespeichert wird und was nie passiert.',
    crumbs: crumbs([['Start', '/de/'], ['Datenschutz', '/de/datenschutz']]),
    extra: `<nav class="mini-toc" aria-label="Auf dieser Seite"><a href="#promise">Das Versprechen</a><a href="#stored">Was gespeichert wird</a><a href="#site">Diese Website</a><a href="#cookie">Der Cookie</a><a href="#alerts">Alarme und Ruhezeiten</a><a href="#ai">KI-Antworten</a><a href="#delete">Deine Kontrolle</a><a href="/de/my-data">Meine Daten und Schalter</a></nav>`,
  })}

<section class="section section--tight anchor-section" id="promise" aria-labelledby="promise-h">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:14px">
        <span class="eyebrow">Die fünf Verbote</span>
        <h2 id="promise-h" style="font-size:clamp(1.8rem,4vw,2.6rem)">Was PULSE nie tut.</h2>
        <ul class="clean-list clean-list--x">
          <li><b>Kauft nie.</b> Kein Robux-Ausgeben, keine Pässe, Items oder Währung.</li>
          <li><b>Handelt nie.</b> Keine Handelsanfragen, keine Handelsaktionen.</li>
          <li><b>Tritt nie Spielen bei.</b> Kein Spielstart und kein Beitritt auf Roblox.</li>
          <li><b>Sendet nie Roblox-Nachrichten.</b> Keine Chats, DMs oder Einladungen.</li>
          <li><b>Fügt nie Roblox-Freunde hinzu.</b> Keine Freundesanfragen, kein Annehmen oder Entfernen.</li>
        </ul>
        <p class="small muted">Eine Erlaubnisliste im Code erzwingt das. Wenn ein Feature einen Schreibaufruf braucht, erscheint es nicht.</p>
      </div>
      <div class="big-callout">
        <p>„Kein Passwort. Keine Schreibaufrufe. Keine geratenen Zahlen.“</p>
        <cite>Das PULSE-Versprechen</cite>
        <div class="mt-16">${deChips(['/health'])}</div>
        <p class="small muted mt-8">Die private /health-Karte zeigt, ob ein Cookie Gesetzt oder Nicht gesetzt ist. Sie druckt nie den Wert. Jedes Mitglied verwaltet seine Daten mit /mydata.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="stored" aria-labelledby="stored-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Was gespeichert wird</span><h2 id="stored-h">Klein, lokal und aufgeschrieben.</h2></div>
      <div class="section-head__more"><p class="lead">PULSE ${CONFIG.botVersion} führt eine Zustandsdatei auf dem Bot-Host und Mitglieder-Cookies in einem verschlüsselten Tresor. Ein kleines Nutzungsprotokoll hält nur fünf Ereignisarten fest; ein fehlgeschlagener Eintrag bricht nie einen Befehl. Die private Wochen-DM an den Inhaber nennt nie einen Mitgliedsnamen. /mydata listet alles, was für dich gespeichert ist, und du wählst, was Freunde sehen.</p></div>
    </div>
    <div class="grid grid--3 reveal-group">
      <article class="info-card holo">
        <span class="tag">Zustandsdatei</span>
        <h3 class="mt-12">Sitzungen und Summen</h3>
        <p>Eine lokale JSON-Datei mit Sperre. Rohe Sitzungen bleiben 24 Monate; Spielzeilen bleiben 365 Tage und sind auf 40.000 begrenzt. Tagessummen bleiben danach, damit Serien, Bestwerte und die Heatmap ihre Geschichte behalten.</p>
        <p class="small muted">Die Präsenz wird alle 60 Sekunden abgefragt. Eine beendete Sitzung von 2 Minuten oder mehr zählt. Ein Besuch unter 2 Minuten ist ein kurzer Blick.</p>
      </article>
      <article class="info-card holo">
        <span class="tag">Cookie-Tresor</span>
        <h3 class="mt-12">Verschlüsselt, nie gezeigt</h3>
        <p>Jedes Mitglied kann sein eigenes Konto-Cookie in einem privaten Ablauf hinterlegen. Es ist im Ruhezustand mit AES-256-GCM in einem eigenen Tresor verschlüsselt, wird nur beim einen festen Präsenz-POST gesendet, den Roblox verlangt, und wird nie gezeigt, protokolliert oder exportiert.</p>
        <p class="small muted">Ein Roblox-Passwort wird nie verlangt. Öffentliche Roblox-Abfragen brauchen kein Cookie, und /mydata entfernt dein Cookie jederzeit.</p>
      </article>
      <article class="info-card holo">
        <span class="tag">Profil + Kontrollen</span>
        <h3 class="mt-12">Deine eigenen Kontrollen</h3>
        <p>Profilkarte, drei Teilen-Schalter (Headshot zeigen, Serie an den Server zeigen, Tagline zeigen), Verbindungen, Sitzungsnotizen, Zeitkapseln, Alarmeinstellungen, Ruhezeiten, Ziele und Beobachtungsliste liegen in der Zustandsdatei. Eine Abklingzeit von 3 Sekunden für Mitglieder begrenzt, wie oft Karten angefragt werden.</p>
        <p class="small muted">Die Präsenzabfrage läuft alle 60 Sekunden. Es gibt kein Loggen von Nachrichteninhalten und kein Mitlesen von Chats. Teilen ist standardmäßig privat: nichts wird geteilt, bis das Mitglied es einschaltet.</p>
      </article>
    </div>
  </div>
</section>

<section class="section section--tight anchor-section" id="site" aria-labelledby="site-privacy-h">
  <div class="wrap">
    <div class="info-card">
      <span class="eyebrow">Auf dieser Website</span>
      <h2 id="site-privacy-h" class="mt-8">Keine echten Nutzerdaten. Kein Live-Status für andere.</h2>
      <div class="grid grid--3 mt-16">
        <div><h3>Nur Beispieldaten</h3><p>Jede Karte, jede Demo, jedes Diagramm und jeder Screenshot auf dieser Website nutzt feste Beispieldaten mit dem Beispielspieler ExamplePlayer. Kein echtes Roblox-Konto erscheint irgendwo auf der Website.</p></div>
        <div><h3>Nie der Live-Status einer anderen Person</h3><p>Die Website zeigt nie den Live-Status oder Spielverlauf einer anderen Person. Live-Präsenz bleibt auf deiner eigenen privaten Karte in Discord und nirgends sonst.</p></div>
        <div><h3>Standardmäßig privat</h3><p>Profil- und Freundeskarten nutzen feste Beispieldaten. Im Bot ist Teilen standardmäßig privat: kein Mitglied erscheint in einer Liste, einem Board oder einem Vergleich, bis es zustimmt; ein verborgener Wert ist nie ableitbar, und ein verborgenes Mitglied wird nie gezählt.</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="cookie" aria-labelledby="cookie-h">
  <div class="wrap">
    <div class="two-col">
      <div class="info-card">
        <span class="eyebrow">Die Cookie-Frage</span>
        <h2 id="cookie-h" class="mt-8">Warum überhaupt ein Cookie?</h2>
        <p>Roblox zeigt „Spielt gerade“ nur mit Anmeldung. Öffentliche Roblox-Daten brauchen keine Anmeldung, die Live-Spielzeit schon. In PULSE ${CONFIG.botVersion} kann jedes Mitglied sein <b>eigenes</b> Konto-Cookie in einem privaten Ablauf für die eigene Spielzeit hinterlegen.</p>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Im Ruhezustand mit AES-256-GCM in einem eigenen Tresor verschlüsselt, nie im Klartext in der Zustandsdatei.</li>
          <li>Nur beim festen Präsenz-POST an Roblox gesendet.</li>
          <li>Nie gezeigt, protokolliert oder exportiert. Auch nicht in Fehlern.</li>
          <li>/mydata entfernt es jederzeit.</li>
        </ul>
        <p class="small muted mt-12">Teile nie ein Roblox-Passwort mit einem Bot, auch nicht mit diesem. PULSE fragt nie danach.</p>
      </div>
      <div class="info-card">
        <span class="eyebrow">Ohne Cookie</span>
        <h2 class="mt-8">Was trotzdem geht</h2>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Öffentliche Roblox-Karten wie /trending, /news und /radar.</li>
          <li>Gespeicherte Karten wie /today, /week, /timeline und /pulse aus früher gezählten beendeten Sitzungen.</li>
          <li>Jede Einstellungs- und Hilfekarte.</li>
        </ul>
        <p class="mt-12">Wenn die Präsenz fehlt, sagt /now <b>„Präsenz braucht das Account-Cookie.“</b> Es rät den Online-Status nicht aus alten Daten.</p>
        <div class="method-line"><b>Fehler</b><span>Antwortet Roblox nicht, sagen es die Karten und nennen den Grund. PULSE erfindet nie einen Status oder eine Zahl.</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="alerts" aria-labelledby="alerts-h">
  <div class="wrap">
    <div class="two-col">
      <div class="info-card">
        <span class="eyebrow">Alarme · Ruhezeiten</span>
        <h2 id="alerts-h" class="mt-8">Ruhezeiten sind standardmäßig an.</h2>
        <div class="clock-strip">
          <div class="clock-face" aria-hidden="true"><i></i></div>
          <div class="clock-strip__text"><b>23:00 – 08:00 Berlin</b><span>Optionale Karten werden während der Ruhezeiten zurückgehalten und verworfen, nie später gesendet. /alerts kennt an, aus, Zeit und Test. Nur zwei Alarmarten: ein beobachtetes Spiel wieder geöffnet, und ein Bestwert oder Meilenstein erreicht.</span></div>
        </div>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Harte Grenze: 1 optionale Karte pro Tag und 3 pro Woche.</li>
          <li>Ein Sende-Protokoll verhindert, dass Wiederholungen doppelt senden.</li>
          <li>/alerts an, aus, Zeit und Test pro Mitglied.</li>
        </ul>
      </div>
      <div class="info-card">
        <span class="eyebrow">KI-Antworten</span>
        <h2 class="mt-8">Fakten rein. Nichts Geheimes raus.</h2>
        <p>/ask sendet kompakte Fakten über deine verfolgten Sitzungen: Summen, aktive Tage, Spiele, Serien und Ziele. Es sendet nie das Cookie, Tokens, Dateipfade oder andere Mitglieder. PULSE ${CONFIG.botVersion} bringt keine neuen KI-Aufrufe.</p>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Reihenfolge: NVIDIA, dann Gemini, dann ein kostenloser öffentlicher Endpunkt, dann eine einfache Datenantwort.</li>
          <li>Ein abgelehnter Anbieter wird nur für sein 10-Minuten-Fenster übersprungen.</li>
          <li>Gleiche Fragen werden 10 Minuten zwischengespeichert.</li>
          <li>Wenn jede KI ausfällt, zeigt /ask trotzdem deine Datenübersicht.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="ai" aria-labelledby="delete-h">
  <div class="wrap wrap--narrow">
    <div class="info-card" id="delete">
      <span class="eyebrow">Deine Kontrolle · heute live</span>
      <h2 id="delete-h" class="mt-8">Auflisten, schalten, exportieren oder löschen mit /mydata.</h2>
      <p><b>Heute live:</b> /mydata listet, was PULSE für dich speichert, entfernt dein Cookie, exportiert <span class="mono">pulse-data.json</span> privat und löscht alle deine Daten. Das Cookie wird nie gezeigt, protokolliert oder exportiert. Die 16+-Prüfung gilt. Teilen ist standardmäßig privat: kein Mitglied erscheint in einer Liste, einem Board oder einem Vergleich, bis es zustimmt.</p>
      <p><b>Export und Löschen:</b> Der Export enthält Konto, Sitzungen, Summen, Profil, Datenschutz-Einstellungen, Notizen, Kapseln und Verbindungen. Alles löschen entfernt jeden genannten Eintrag, auch das Cookie; das kann nicht rückgängig gemacht werden.</p>
      <p><b>Diese Website:</b> keine Cookies, keine Analyse, keine Tracker, keine externen Schriften und keine Kontaktformulare. Schriften sind lokale WOFF2-Dateien. Alle Demo-Daten bleiben in deinem Browser und werden nie gesendet. Die Website zeigt nie echte Spielerdaten und nie den Live-Status oder Spielverlauf einer anderen Person.</p>
      <div class="btn-row mt-12">${linkArrow('/de/my-data', 'Datenschutz und meine Daten')}${linkArrow('/de/faq', 'Datenschutz-FAQ lesen')}${linkArrow('/compare', 'Designs vergleichen')}</div>
    </div>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', chrome: DE_CHROME, activeKey: 'privacy' });
}

/* ---------------------------------------------------------------- */
/* EINRICHTUNG                                                       */
/* ---------------------------------------------------------------- */
function deSetup() {
  const meta = metaFor('setup');
  const body = `
${pageHero({
    eyebrow: 'Einrichtung', title: 'Drei Schritte bis zur ersten gezählten Sitzung.',
    lead: 'Beim Beitritt postet PULSE eine Nachricht mit zwei Knöpfen: Try it und Setup. Sonst wird beim Beitritt nichts gepostet. Der Dreischritt-Setup endet mit einer echten Pulse-Glass-2-Karte. Jeder Schritt nutzt die wenigsten Worte, die Sinn ergeben, und einen Hauptknopf.',
    crumbs: crumbs([['Start', '/de/'], ['Einrichtung', '/de/setup']]),
    extra: `<nav class="jump-nav" aria-label="Auf dieser Seite"><a href="#invite">Einladung</a><a href="#steps">Drei Schritte</a><a href="#cookie">Cookie</a><a href="#signin">Anmeldung</a><a href="#first-commands">Erste Befehle</a></nav>`,
  })}

<section class="section section--tight anchor-section" id="invite" aria-labelledby="invite-title">
  <div class="wrap">
    <div class="invite-panel">
      <div class="invite-panel__head"><span class="tag">Einladung ist live</span><span class="tag tag--ghost">Rechte: 117824</span><span class="tag tag--ghost">Berechtigungen: bot + applications.commands</span></div>
      <h2 id="invite-title">Füge PULSE mit sechs kleinen Rechten hinzu.</h2>
      <p>Der Knopf öffnet Discords eigene Einladungsseite für PULSE. Er fragt nach Recht 117824: Kanal sehen (1024), Nachrichten senden (2048), Embeds senden (16384), Dateien anhängen (32768), Verlauf lesen (65536) und Reaktionen hinzufügen (64). Mehr braucht PULSE nicht, um Roblox-Daten zu lesen und Karten in deinem Server zu posten. PULSE fragt nie nach Administrator.</p>
      <div class="invite-cta-row">
        ${inviteButton('Zu Discord hinzufügen', 'btn btn--primary')}
        ${inviteAskBlock('de')}
      </div>
      ${trustNote('de')}
      <div class="invite-facts">
        <span class="tag">Kanal sehen · 1024</span>
        <span class="tag">Nachrichten senden · 2048</span>
        <span class="tag">Embeds senden · 16384</span>
        <span class="tag">Dateien anhängen · 32768</span>
        <span class="tag">Verlauf lesen · 65536</span>
        <span class="tag">Reaktionen hinzufügen · 64</span>
        <span class="tag">Summe · 117824</span>
        <span class="tag tag--preview">Nie Administrator</span>
        <span class="tag tag--preview">Kein Administrator</span>
        <span class="tag tag--preview">Kein Server verwalten</span>
        <span class="tag tag--preview">Kein Kick</span>
        <span class="tag tag--ghost">Kein Message-Content-Intent</span>
      </div>
      <p class="small muted mt-12">PULSE ${CONFIG.botVersion} ist live für Mitglieder des Discord-Servers des Bots und noch nicht als öffentlicher Bot gelistet. Die Einladung ist echt und bereit: Nach der Zustimmung postet PULSE eine Begrüßung mit zwei Knöpfen, Try it und Setup. Sonst wird beim Beitritt nichts gepostet. Jedes Mitglied kann sein eigenes Konto-Cookie in einem privaten Ablauf hinterlegen; alle anderen Karten und /demo gehen ohne.</p>
      <div class="btn-row mt-16"><a class="btn btn--ghost" href="/status">Releasestatus ansehen <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="steps" aria-labelledby="steps-title">
  <div class="wrap">
    <div class="section-head" style="margin-bottom:18px"><span class="eyebrow">Der Weg</span><h2 id="steps-title">Drei Schritte zu deiner ersten echten Karte.</h2></div>
    <div class="setup-steps">
      <article class="setup-step">
        <div class="setup-step__copy">
          <span class="setup-step__num">Schritt 01</span>
          <h2>PULSE hinzufügen und eine Begrüßung sehen.</h2>
          <p>Nutze den Knopf PULSE hinzufügen. Stimme nur Recht 117824 zu: Kanal sehen, Nachrichten senden, Embeds senden, Dateien anhängen, Verlauf lesen und Reaktionen hinzufügen. Kein Administrator, kein Server verwalten, kein Kick und kein Message-Content-Intent. Beim Beitritt postet PULSE genau eine Nachricht mit zwei Knöpfen: Try it und Setup. Sonst wird nichts gepostet.</p>
          <ul class="clean-list clean-list--x">
            <li>Kein Administrator-Recht.</li>
            <li>Kein Message-Content-Intent und kein Chat-Mitlesen.</li>
            <li>Kein Roblox-Passwortfeld, nirgends.</li>
          </ul>
          <div class="btn-row"><a class="btn btn--ghost btn--sm" href="#invite">Einladung ansehen <span class="arr" aria-hidden="true">↑</span></a></div>
        </div>
        <div class="setup-step__media setup-step__media--card">${tcPulse('de')}<span class="tag tag--ghost">Beispiel-Textkarte · /pulse</span></div>
      </article>
      <article class="setup-step">
        <div class="setup-step__copy">
          <span class="setup-step__num">Schritt 02</span>
          <h2>Try it drücken oder Setup starten.</h2>
          <p>Try it zeigt /demo: echte Kartenformate mit Beispieldaten, klar beschriftet, bevor du etwas verknüpfst. Setup startet drei kurze Schritte, jeder mit einem Hauptknopf. Der private /help-Hub ergänzt Start, Regeln, Befehle, Spielzeit, Alarme, Datenschutz und Neuigkeiten. Öffentliche Karten gehen ohne Cookie. Nur für deine eigenen DMs nutze den Nutzerlink auf /dm: Füge PULSE zu deinem eigenen Konto hinzu, nur mit dem applications.commands-Bereich, und 27 Lese-Befehle funktionieren in deinen DMs, ohne Server und ohne Admin; /forget funktioniert in der Bot-DM. Die anderen 17 Schreib-Befehle brauchen weiter einen Server. Das Thema Spielzeit ergänzt: „Ein Tag, an dem Roblox nicht antwortet, wird als unbekannt markiert, und ein Lauf geht über ihn hinweg.“</p>
          ${deChips(['/demo', '/help', '/trending'])}
          <p class="small muted">Alle Beispiele hier nutzen Beispielwerte. /profile zeigt deine eigene PULSE-Profilkarte; Teilen ist standardmäßig privat.</p>
        </div>
        <div class="setup-step__media setup-step__media--card">${tcProfile('de')}<span class="tag tag--ghost">Beispiel-Textkarte · /profile</span></div>
      </article>
      <article class="setup-step">
        <div class="setup-step__copy">
          <span class="setup-step__num">Schritt 03</span>
          <h2>Deine erste echte Karte in drei Schritten.</h2>
          <p>Der Dreischritt-Setup endet mit einer echten Pulse-Glass-2-Karte. Schritte: Setup drücken, Roblox-Konto im privaten Ablauf verknüpfen (16+), Karte erscheint. Mit Cookie prüft PULSE die Präsenz alle 60 Sekunden. Eine beendete Sitzung von 2 Minuten oder mehr zählt; ein Besuch unter 2 Minuten bleibt ein kurzer Blick, ein offener Lauf zeigt „Noch nicht gezählt“.</p>
          <p>Dann starte /pulse mit view oder compact oder /week. /records ist jetzt eine Ansicht, und /today, /stats, /achievements, /goals, /streak und /pulse zeigen einen kompakten Bestwerte-Block mit dem Knopf „See all records“: bester Tag, Tage in Folge, beste Woche, ein 12-Monats-Bestwert und eine neue Marke für 7 Tage. Deine erste gezählte Sitzung erscheint mit den echten Zahlen, auch wenn sie klein sind.</p>
          ${deChips(['/demo', '/today', '/pulse', '/week', '/records'])}
        </div>
        <div class="setup-step__media setup-step__media--card">${tcTimeline('de')}<span class="tag tag--ghost">Beispiel-Textkarte · /timeline</span></div>
      </article>
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="cookie" aria-labelledby="cookie-setup-title">
  <div class="wrap">
    <div class="two-col">
      <div class="info-card">
        <span class="eyebrow">Die ehrliche Cookie-Erklärung</span>
        <h2 id="cookie-setup-title" class="mt-8">Warum braucht die Spielzeit ein Cookie?</h2>
        <p>Roblox zeigt „Spielt gerade“ nur mit Anmeldung. Öffentliche Daten brauchen keine Anmeldung, die Live-Spielzeit schon. In PULSE ${CONFIG.botVersion} kann jedes Mitglied sein eigenes Konto-Cookie in einem privaten Ablauf hinterlegen, und PULSE nutzt es nur für diesen einen festen Präsenz-Abruf.</p>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Im Ruhezustand mit AES-256-GCM in einem eigenen Tresor verschlüsselt. Nie im Repo.</li>
          <li>Nur beim Präsenz-POST an Roblox gesendet.</li>
          <li>Nie gezeigt, protokolliert oder exportiert. Auch nicht in Fehlern.</li>
          <li>/mydata entfernt es jederzeit.</li>
        </ul>
      </div>
      <div class="info-card">
        <span class="eyebrow">Ohne Cookie</span>
        <h2 class="mt-8">Was trotzdem geht.</h2>
        <p>Öffentliche Karten gehen sofort: /trending, /news und /radar. Gespeicherte Karten gehen aus früheren beendeten Sitzungen. /now und die Präsenz-Verfolgung sagen „Präsenz braucht das Account-Cookie.“ statt zu raten.</p>
        <div class="method-line"><b>Nie teilen</b><span>Ein Roblox-Passwort mit irgendeinem Bot, auch mit PULSE. PULSE fragt nie danach und hat kein Feld dafür.</span></div>
        <div class="mt-12">${linkArrow('/de/datenschutz#cookie', 'Datenschutz-Einzelheiten lesen')}</div>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="signin" aria-labelledby="signin-title">
  <div class="wrap wrap--narrow">
    <div class="info-card">
      <span class="eyebrow">Anmeldung · heute live</span>
      <h2 id="signin-title" class="mt-8">Konten leben in Discord. Diese Website hat keine Anmeldung.</h2>
      <p>PULSE ${CONFIG.botVersion} hat seine Konten in Discord. Jedes Mitglied verknüpft sein eigenes Roblox-Konto, besteht die 16+-Prüfung und verwaltet seine Daten in Discord mit /mydata. Freunde werden in Discord freigegeben, und Wrapped-Rückblicke nutzen deine eigenen gezählten Sitzungen.</p>
      <p>Diese Website hat keine Anmeldung, keinen Discord-Verbinden-Knopf und keinen Roblox-Verbinden-Knopf. Sie kann dein Konto und deine Discord-Server nicht sehen.</p>
      <div class="btn-row mt-12">${linkArrow('/de/my-data', 'Datenschutz und meine Daten')}${linkArrow('/status', 'Aktuelle Version prüfen')}</div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="first-commands" aria-labelledby="first-cmds-title">
  <div class="dots-edge dots-edge--bottom" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Tag eins</span><h2 id="first-cmds-title">Fünf Befehle für den Start.</h2></div>
      <div class="section-head__more"><p class="lead">Kopiere einen und füge ihn in Discord ein. Alle Beispiele nutzen Beispielwerte oder keine Optionen.</p>${linkArrow('/de/commands', `Alle ${BOT_FACTS.slotsUsed} Befehle durchsuchen`)}</div>
    </div>
    <div class="cmd-tile-grid reveal-group">
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">›</span><div class="cmd-tile__body"><h3>/help</h3><p>Der private Hilfe-Hub. Starte mit dem Thema Start und öffne dann Befehle. PULSE kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Nachrichten und fügt keine Freunde hinzu. Die Konto-Zeile zeigt den Nutzerlink für deine eigenen DMs: 27 Lese-Befehle funktionieren dort, /forget funktioniert in der Bot-DM, und die anderen 17 Schreib-Befehle bleiben nur im Server. Das Thema Spielzeit ergänzt: „Ein Tag, an dem Roblox nicht antwortet, wird als unbekannt markiert, und ein Lauf geht über ihn hinweg.“</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Hilfe</span><span class="tag tag--solid">Privat</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">◊</span><div class="cmd-tile__body"><h3>/today</h3><p>Gezählte Spielzeit heute, Sitzungen, kurze Blicke und dein Top-Spiel.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Spielen</span><span class="tag">Server-Karte</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">↑</span><div class="cmd-tile__body"><h3>/trending</h3><p>Top 10 trendende Roblox-Spiele, öffentliche Daten, geht ohne Cookie.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Entdecken</span><span class="tag">Server-Karte</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">●</span><div class="cmd-tile__body"><h3>/pulse</h3><p>Deine private Pulse-Glass-2-Hauptkarte mit Score, Band, Serie und Ziel.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Pulse Glass 2</span><span class="tag tag--solid">Privat</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">●●</span><div class="cmd-tile__body"><h3>/friends</h3><p>Privater Hub: Überblick, Rangliste, Entdecken, Gruppen, Anfragen, Vergleich und Herausforderungen.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Profil &amp; Freunde</span><span class="tag tag--solid">Privat</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">✓</span><div class="cmd-tile__body"><h3>/mydata</h3><p>Gespeicherte Daten auflisten, Cookie entfernen, JSON exportieren oder alles löschen; drei Teilen-Schalter liegen in /settings.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Profil &amp; Freunde</span><span class="tag tag--solid">Privat</span></div></div></article>
    </div>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', chrome: DE_CHROME, activeKey: 'setup' });
}

/* ---------------------------------------------------------------- */
/* FAQ                                                               */
/* ---------------------------------------------------------------- */
function deFaq() {
  const meta = metaFor('faq');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_DE.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  const body = `
${pageHero({
    eyebrow: 'Fragen, beantwortet', title: 'Klare Antworten, kein Kleingedrucktes.',
    lead: `${FAQ_DE.length} kurze Antworten zu Sicherheit, Cookie, Null-Spielzeit, Speicherung, Freunde-Datenschutz, Einladungslink, Datenschutz auf dieser Website und den Neuerungen in ${CONFIG.botVersion}. Jede Antwort passt zu den Bot-Dokumenten und Version ${CONFIG.botVersion}.`,
    crumbs: crumbs([['Start', '/de/'], ['FAQ', '/de/faq']]),
    extra: `<div class="tag-row"><span class="tag">${FAQ_DE.length} Antworten</span><span class="tag tag--ghost">Aktueller Bot ${CONFIG.botVersion}</span><span class="tag tag--ghost">Zuletzt gegen Bot-Dokumente geprüft: 2026-12-23</span></div>`,
  })}
<section class="section section--tight" aria-label="Häufig gestellte Fragen">
  <div class="wrap">
    <div class="faq-list">
      ${FAQ_DE.map((f, i) => `<details class="faq-item" id="faq-${i + 1}"${i === 0 ? ' open' : ''}>
        <summary><span><span class="faq-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span> ${esc(f.q)}</span></summary>
        <div class="faq-item__body"><p>${esc(f.a)}</p></div>
      </details>`).join('\n      ')}
    </div>
    <div class="contact-box mt-24">
      <div><span class="eyebrow">Nicht dabei?</span><p class="mt-8">Öffne ein Issue im öffentlichen Website-Repo und sag, welche Antwort unklar ist. Keine E-Mail-Liste, kein Chat-Widget, kein Tracking.</p></div>
      <div class="btn-row"><a class="btn btn--primary btn--sm" href="${att(CONFIG.issuesUrl)}" target="_blank" rel="noopener">Issue öffnen <span class="arr" aria-hidden="true">↗</span></a><a class="btn btn--ghost btn--sm" href="/about">Über PULSE</a></div>
    </div>
    <p class="small muted mt-16">Noch unentschieden? <a href="/compare">PULSE mit einem Passwort-Tracker vergleichen</a> oder <a href="/de/datenschutz">die Datenschutzseite lesen</a>.</p>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', chrome: DE_CHROME, activeKey: 'faq', jsonLd });
}

export { deHome, deFeatures, deCommands, deScore, deSetup, deFaq };
