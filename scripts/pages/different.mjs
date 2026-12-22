/* English and German pages for PULSE 2.4.0: "How PULSE is different" and "Your first minute".
   One builder per page, called with lang 'en' or 'de', so both languages keep the same content
   and the same section order. Every mock is fixed example data and says so on its face. */
import { layout, pageMeta, pageHero, crumbs, ctaSection, esc, att, linkArrow, EN_CHROME, DE_CHROME } from '../ui.mjs';
import { DE_PAGES, COMMANDS } from '../data.mjs';
import { gCardTrend, gCardThreeNumbers, gWelcomeMessage, gCardFirstMinute, gBlockedNotice } from '../cards3.mjs';

const metaFor = (key, de) => (de ? DE_PAGES.find((p) => p.key === key) : pageMeta(key));
const chromeFor = (de) => (de ? DE_CHROME : EN_CHROME);

/* ------------------------------------------------------------------ */
/* HOW PULSE IS DIFFERENT                                              */
/* ------------------------------------------------------------------ */
const OTHER_BOTS = [
  {
    id: 'stat-channels', glyph: '▦',
    name: P => P ? 'RoLive-artige Statistik-Kanäle' : 'RoLive-style stat channels',
    does: P => P
      ? 'Beobachten ein Roblox-Spiel und posten seine aktuellen Spielerzahlen in einem Discord-Kanal.'
      : 'Watch one Roblox game and post its live player counts in a Discord channel.',
    forWhom: P => P ? 'Für den Server-Inhaber.' : 'For the server owner.',
    counts: P => P ? 'Zählt ein Spiel, für einen Inhaber.' : 'Counts a game, for an owner.',
  },
  {
    id: 'verification', glyph: '✓',
    name: P => P ? 'Bloxlink-artige Verifizierung' : 'Bloxlink-style verification',
    does: P => P
      ? 'Prüft ein Discord-Mitglied gegen ein Roblox-Konto und vergibt danach Server-Rollen.'
      : 'Check a Discord member against a Roblox account, then hand out server roles.',
    forWhom: P => P ? 'Für den Server-Inhaber.' : 'For the server owner.',
    counts: P => P ? 'Zählt Konten und Rollen, für einen Inhaber.' : 'Counts accounts and roles, for an owner.',
  },
  {
    id: 'game-revenue', glyph: '↑',
    name: P => P ? 'RoStats-artige Spielstatistik und Umsatzdaten' : 'RoStats-style game stats and revenue',
    does: P => P
      ? 'Zeigen einem Spiele-Inhaber Spielstatistiken, Besuche und geschätzte Umsätze.'
      : 'Show game stats, visits and estimated revenue to the game owner.',
    forWhom: P => P ? 'Für den Spiele-Inhaber.' : 'For the game owner.',
    counts: P => P ? 'Zählt ein Spiel, mit Geldbeträgen, für einen Inhaber.' : 'Counts a game, with money figures, for an owner.',
  },
  {
    id: 'server-stats', glyph: '≡',
    name: P => P ? 'Statbot-artige Serverstatistik' : 'Statbot-style server stats',
    does: P => P
      ? 'Zählen Mitglieder, Nachrichten und Sprachzeit für einen Discord-Server.'
      : 'Count members, messages and voice time for a Discord server.',
    forWhom: P => P ? 'Für den Server-Inhaber.' : 'For the server owner.',
    counts: P => P ? 'Zählt einen Server, für einen Inhaber.' : 'Counts a server, for an owner.',
  },
];

const NEVER_LINES = [
  {
    id: 'no-verification',
    name: P => P ? 'Keine Verifizierung' : 'No verification',
    line: P => P
      ? 'PULSE verlangt keine Kontoprüfung, um in einen Server zu kommen. Kein Passwort, keine Prüfwand.'
      : 'PULSE never asks you to verify an account to enter a server. No password, no verification wall.',
  },
  {
    id: 'no-role-binds',
    name: P => P ? 'Keine Rollenbindungen' : 'No role binds',
    line: P => P
      ? 'PULSE fügt nie Discord-Rollen hinzu, ändert sie nie und nimmt sie nie weg.'
      : 'PULSE never adds, changes or takes away Discord roles.',
  },
  {
    id: 'no-server-locks',
    name: P => P ? 'Keine Server-Sperren' : 'No server locks',
    line: P => P
      ? 'PULSE sperrt keinen Server und keinen Kanal hinter einer Prüfung. Kein Tor, keine Freigabewand.'
      : 'PULSE never locks a server or a channel behind a check. No gate and no approval wall.',
  },
  {
    id: 'no-money-figures',
    name: P => P ? 'Keine Geldbeträge' : 'No money figures',
    line: P => P
      ? 'PULSE zeigt nie einen Geldbetrag oder einen geschätzten Umsatz. Keine Robux, keine Ausgaben, keine Umsatzschätzung.'
      : 'PULSE never shows a money figure or an estimated revenue. No Robux, no spending, no revenue estimates.',
  },
];

export function differentPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('different', de);
  const deKey = { privacy: 'datenschutz' };
  const href = (key) => (de ? `/de/${deKey[key] || key}` : `/${key}`);
  const body = `
${pageHero({
  eyebrow: de ? 'Wie PULSE anders ist' : 'How PULSE is different',
  title: de ? 'Die zählen ein Spiel für einen Inhaber. PULSE zählt ein Mitglied für dieses Mitglied.' : 'They count a game for an owner. PULSE counts a member for that member.',
  lead: de
    ? 'Andere Discord-Bots beobachten ein Roblox-Spiel oder einen Discord-Server für die Person, die ihn betreibt. PULSE ist andersherum: Er liest dein eigenes Roblox-Spiel und zeigt es dir, und nur den Menschen, die du erlaubst. Hier ist der Unterschied in klaren Worten.'
    : 'Other Discord bots watch a Roblox game or a Discord server for the person who runs it. PULSE is the other way round: it reads your own Roblox play and shows it to you, and only to the people you allow. Here is the difference in plain words.',
  crumbs: crumbs([[de ? 'Start' : 'Home', de ? '/de/' : '/'], [de ? 'Wie PULSE anders ist' : 'How PULSE is different', de ? '/de/different' : '/different']]),
  extra: `<div class="tag-row"><span class="example-tag">${de ? 'Beispieldaten in jeder Karte' : 'Example data in every card'}</span><span class="tag tag--ghost">${de ? 'Keine Verifizierung' : 'No verification'}</span><span class="tag tag--ghost">${de ? 'Keine Rollenbindungen' : 'No role binds'}</span><span class="tag tag--ghost">${de ? 'Keine Geldbeträge' : 'No money figures'}</span></div>`,
})}
<section class="section section--tight" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
  <div class="wrap"><nav class="mini-toc" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
    <a href="#who">${de ? 'Wer was zählt' : 'Who counts what'}</a><a href="#never">${de ? 'Was PULSE nie tut' : 'What PULSE never does'}</a><a href="#instead">${de ? 'Was PULSE stattdessen tut' : 'What PULSE does instead'}</a><a href="#check">${de ? 'Selbst prüfen' : 'Check it yourself'}</a>
  </nav></div>
</section>

<section class="section section--tight anchor-section" id="who" aria-labelledby="who-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Wer was zählt' : 'Who counts what'}</span><h2 id="who-h">${de ? 'Die zählen ein Spiel für einen Inhaber. PULSE zählt ein Mitglied für dieses Mitglied.' : 'They count a game for an owner. PULSE counts a member for that member.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de
        ? 'Vier bekannte Arten von Bots, in klaren Worten beschrieben. Die Namen stehen für die Art des Bots, nicht für ein Urteil über ein Produkt. Keine Logos, keine erfundenen Zahlen.'
        : 'Four well-known kinds of bot, described in plain words. The names mark the kind of bot, not a review of a product. No logos and no invented numbers.'}</p></div>
    </div>
    <div class="diff-grid reveal-group">
      ${OTHER_BOTS.map((b) => `<article class="info-card diff-card" id="diff-${esc(b.id)}">
        <div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">${esc(b.glyph)}</span><span class="tag tag--ghost">${de ? 'Für einen Inhaber' : 'For an owner'}</span></div>
        <h3 class="mt-12">${esc(base(b.name, de))}</h3>
        <p class="mt-8">${esc(base(b.does, de))}</p>
        <p class="small muted mt-8">${esc(base(b.forWhom, de))} <b>${esc(base(b.counts, de))}</b></p>
      </article>`).join('\n      ')}
      <article class="info-card diff-card diff-card--pulse holo" id="diff-pulse">
        <div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><span class="tag">${de ? 'Für dich' : 'For you'}</span></div>
        <h3 class="mt-12">PULSE</h3>
        <p class="mt-8">${de
          ? 'Liest dein eigenes Roblox-Spiel und zeigt es dir in privaten Karten. Freunde sehen nur, was du erlaubst, und eine Verbindung braucht die Zustimmung beider Seiten.'
          : 'Reads your own Roblox play and shows it to you in private cards. Friends see only what you allow, and a connection needs approval from both sides.'}</p>
        <p class="small muted mt-8">${de ? 'Für dich, die spielende Person.' : 'For you, the player.'} <b>${de ? 'Zählt ein Mitglied, für dieses Mitglied.' : 'Counts a member, for that member.'}</b></p>
      </article>
    </div>
    <div class="big-callout mt-16"><p>“${de ? 'Die zählen ein Spiel für einen Inhaber. PULSE zählt ein Mitglied für dieses Mitglied.' : 'They count a game for an owner. PULSE counts a member for that member.'}”</p><cite>${de ? 'Der Unterschied in einem Satz' : 'The difference in one line'}</cite></div>
    <p class="small muted mt-12">${de
      ? 'Hinweis: Die Namen oben bezeichnen die Art des Bots und sind kein Test eines bestimmten Produkts. Diese Seite nutzt keine Logos und schreibt keiner anderen Firma Zahlen zu. Prüfe jedes andere Produkt selbst.'
      : 'Note: the names above mark the kind of bot and are not a test of any specific product. This page uses no logos and attributes no numbers to any other company. Check every other product yourself.'}</p>
  </div>
</section>

<section class="section section--mesh anchor-section" id="never" aria-labelledby="never-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Klar gesagt' : 'Said plainly'}</span><h2 id="never-h">${de ? 'Keine Prüfung, keine Rollen, keine Server-Sperren, keine Geldbeträge.' : 'No verification, no role binds, no server locks, no money figures.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de
        ? 'Diese vier Dinge sind nicht Teil von PULSE. Sie sind keine Einstellung, die du abschaltest.'
        : 'These four things are not part of PULSE. They are not a setting you turn off.'}</p></div>
    </div>
    <div class="grid grid--4 reveal-group">
      ${NEVER_LINES.map((n) => `<article class="info-card" id="${esc(n.id)}"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">×</span><h3 class="mt-12">${esc(base(n.name, de))}</h3><p class="mt-8">${esc(base(n.line, de))}</p></article>`).join('\n      ')}
    </div>
    <div class="note-card mt-16"><b>${de ? 'Nur Lesen.' : 'Read only.'}</b> ${de
      ? 'PULSE liest Roblox-Daten und postet Karten in Discord. Es kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Roblox-Nachrichten und fügt keine Roblox-Freunde hinzu.'
      : 'PULSE reads Roblox data and posts cards in Discord. It never buys, trades, joins games, sends Roblox messages or adds Roblox friends.'} ${linkArrow(href('privacy'), de ? 'Das Nur-Lese-Versprechen' : 'The read-only promise')}</div>
  </div>
</section>

<section class="section anchor-section" id="instead" aria-labelledby="instead-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Was PULSE stattdessen tut' : 'What PULSE does instead'}</span><h2 id="instead-h">${de ? 'Ein Mitglied. Seine eigenen Zahlen. Klar beschriftet.' : 'One member. Their own numbers. Clearly labelled.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de
        ? 'PULSE zeigt Karten, die eine Person über ihr eigenes Spiel lesen kann. Jede Karte sagt, welchen Zeitraum sie zeigt, und jede Zahl auf dieser Website ist ein Beispiel.'
        : 'PULSE shows cards one person can read about their own play. Every card says which time window it covers, and every number on this website is an example.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardTrend(lang)}</div>
      <div class="split-demo__side">
        <ul class="clean-list clean-list--arrow">
          ${de ? `
          <li><b>Deine eigenen Zahlen.</b> ${COMMANDS.length} Live-Befehle lesen nur dein verfolgtes Konto. Teilen ist standardmäßig privat: nichts wird geteilt, bis das Mitglied es einschaltet.</li>
          <li><b>Zeitfenster in Worten.</b> Jede Trend- oder Diagrammkarte sagt „letzte 7 Tage“, „letzte 28 Tage“ oder „letzte 8 Wochen“.</li>
          <li><b>Durchschnitte zusammen.</b> Wo ein Durchschnitt erscheint, stehen der 7-Tage- und der 28-Tage-Durchschnitt beieinander: 43 min und 41 min pro Tag im Beispiel.</li>
          <li><b>Höchstens vier Aktionen.</b> Lange Karten zeigen höchstens vier Aktionen: Aktualisieren, Diagramm, Überblick, Fenster.</li>` : `
          <li><b>Your own numbers.</b> ${COMMANDS.length} live commands read only your tracked account. Sharing is private by default: nothing is shared until the member turns it on.</li>
          <li><b>Windows in words.</b> Every trend or chart card says “last 7 days”, “last 28 days” or “last 8 weeks”.</li>
          <li><b>Averages together.</b> Where an average appears, the 7-day and 28-day average sit side by side: 43 min and 41 min per day in the example.</li>
          <li><b>At most four actions.</b> Long cards show at most four actions: Refresh, Chart, Overview, Window.</li>`}
        </ul>
        <div class="note-card"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><p>${de
          ? 'Die Trendkarte links nutzt feste Beispielwerte. Sie zeigt nie echte Daten einer Person.'
          : 'The trend card on the left uses fixed example values. It never shows real data of any person.'}</p></div>
      </div>
    </div>
    <div class="grid grid--3 mt-24 reveal-group">
      <article class="info-card holo"><span class="tag">${de ? 'Zustände' : 'States'}</span><h3 class="mt-12">${de ? 'Fünf klare Zustände' : 'Five written states'}</h3><p>${de
        ? 'Jedes Panel zeigt einen von fünf Zuständen: Laden, leer beim ersten Mal, kein Treffer, fehlgeschlagen und fertig. Ein leerer Zustand sagt, was du als Nächstes tun kannst, und sagt nie „Keine Daten“.'
        : 'Every panel shows one of five states: loading, empty first use, no match, failed and done. An empty state says what to do next and never says “No data”.'}</p><div class="mt-12">${linkArrow(href('first-minute'), de ? 'Deine erste Minute' : 'Your first minute')}</div></article>
      <article class="info-card holo"><span class="tag">${de ? 'Antwortzeit' : 'Reply time'}</span><h3 class="mt-12">${de ? 'In 3 Sekunden' : 'Inside 3 seconds'}</h3><p>${de
        ? 'Eine Bremse hält jede Antwort in Discords 3-Sekunden-Fenster. Karten halten feste Budgets ein: Titel bis 60 Zeichen, drei Felder, zusammen bis 6.000 Zeichen, eine Prüfung für die Handy-Anzeige und eine einfache Ersatzzeile über jeder Karte.'
        : 'A guard keeps every reply inside Discord’s 3 second window. Cards follow hard budgets: a title of up to 60 characters, three fields, up to 6,000 characters in total, a phone stack check and a plain fallback line above every card.'}</p></article>
      <article class="info-card holo"><span class="tag">${de ? 'Für den Inhaber' : 'For the owner'}</span><h3 class="mt-12">${de ? 'Deine drei Zahlen' : 'Your three numbers'}</h3><p>${de
        ? 'Ein kleines Nutzungsprotokoll zeichnet nur fünf Ereignisse auf; ein fehlgeschlagenes Protokoll bricht nie einen Befehl. Einmal pro Woche, Montag nach 09:00 Berlin, bekommt der Inhaber eine private DM mit aktiven Mitgliedern, funktionierenden Befehlen als Anteil, dem häufigsten Fehler und einem Ruhezeit-Wert. Ohne Mitgliedsnamen.'
        : 'A small usage log records five events only; a failed log never breaks a command. Once a week, Monday after 09:00 Berlin, the owner gets one private DM with active members, commands that worked as a share, the top failure and a quiet-hour reading. It never names a member.'}</p></article>
    </div>
    <div class="split-demo mt-24">
      <div class="split-demo__card">${gCardThreeNumbers(lang)}</div>
      <div class="split-demo__side">
        <h3>${de ? 'Die private Wochennotiz, als Beispiel' : 'The private weekly note, as an example'}</h3>
        <p>${de
          ? 'Die DM geht nur an den Bot-Inhaber. Jede Zeile sagt „Noch nicht genug Daten“, wenn zu wenig da ist. Ein Mitgliedername steht nie darin.'
          : 'The DM goes to the bot owner only. Each line says “not enough data yet” when there is too little. It never names a member.'}</p>
        <div class="note-card"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><p>${de
          ? 'Diese Notiz ist gezeichnet und nutzt feste Beispielwerte. Sie ist keine echte Nachricht.'
          : 'This note is drawn and uses fixed example values. It is not a real message.'}</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="check" aria-labelledby="check-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Selbst prüfen' : 'Check it yourself'}</span><h2 id="check-h">${de ? 'Kein Vertrauen nötig. Nur Lesen.' : 'No trust needed. Just read.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de
        ? 'Jede Behauptung auf dieser Seite passt zu Bot-Version 2.4.0 oder ist als Beispiel gekennzeichnet.'
        : 'Every claim on this page matches live bot version 2.4.0 or is marked as an example.'}</p></div>
    </div>
    <div class="two-col">
      <div class="info-card">
        <h3>${de ? 'Die Seiten dazu' : 'The pages behind it'}</h3>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>${linkArrow(href('first-minute'), de ? 'Deine erste Minute' : 'Your first minute')} ${de ? '– Begrüßung, zwei Knöpfe, erste Karte.' : '– welcome, two buttons, first card.'}</li>
          <li>${linkArrow('/compare', de ? 'Vergleich mit Passwort-Bots' : 'Compare with password bots')} ${de ? '– der Unterschied zu Bots, die ein Passwort verlangen.' : '– the difference from bots that ask for a password.'}</li>
          <li>${linkArrow(href('privacy'), de ? 'Datenschutz und Nur-Lese-Versprechen' : 'Privacy and the read-only promise')} ${de ? '– was gespeichert wird und was nie passiert.' : '– what is stored and what never happens.'}</li>
          <li>${linkArrow(href('my-data'), de ? 'Meine Daten' : 'My data')} ${de ? '– drei Teilen-Schalter, Export und Löschen.' : '– three sharing switches, export and delete.'}</li>
        </ul>
      </div>
      <div class="info-card">
        <h3>${de ? 'Was PULSE nie zeigt' : 'What PULSE never shows'}</h3>
        <ul class="clean-list clean-list--x mt-12">
          <li><b>${de ? 'Keinen Geldbetrag.' : 'No money figure.'}</b> ${de ? 'Keine Robux, keine Ausgaben, kein geschätzter Umsatz.' : 'No Robux, no spending, no estimated revenue.'}</li>
          <li><b>${de ? 'Keinen Live-Status einer anderen Person.' : 'No live status of another person.'}</b> ${de ? 'Nie auf dieser Website und nie in einer Freundeskarte.' : 'Never on this site and never on a friend card.'}</li>
          <li><b>${de ? 'Keine echten Spielerdaten.' : 'No real player data.'}</b> ${de ? 'Jede Karte hier nutzt feste Beispieldaten.' : 'Every card here uses fixed example data.'}</li>
          <li><b>${de ? 'Keine Prüfung, keine Rollen, keine Server-Sperre.' : 'No verification, no roles, no server lock.'}</b> ${de ? 'Nicht als Funktion und nicht als Einstellung.' : 'Not as a feature and not as a setting.'}</li>
        </ul>
      </div>
    </div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang, activeKey: 'different', chrome: chromeFor(de) });
}

/* Tiny helper so the data table above can hold strings or functions of de. */
function base(v, de) { return typeof v === 'function' ? v(de) : v; }

/* ------------------------------------------------------------------ */
/* YOUR FIRST MINUTE                                                   */
/* ------------------------------------------------------------------ */
export function firstMinutePage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('first-minute', de);
  const docsHref = de ? '/de/setup' : '/setup';
  const body = `
${pageHero({
  eyebrow: de ? 'Deine erste Minute' : 'Your first minute',
  title: de ? 'Eine Begrüßung. Zwei Knöpfe. Eine Karte in unter 30 Sekunden.' : 'One welcome. Two buttons. One card in under 30 seconds.',
  lead: de
    ? 'Beim Beitritt postet PULSE genau eine Nachricht mit zwei Knöpfen: Try it und Setup. Sonst wird nichts gepostet. Der Dreischritt-Setup endet in unter 30 Sekunden mit einer echten Karte. Alles Gezeichnete nutzt feste Beispieldaten.'
    : 'On join PULSE posts one message with two buttons: Try it and Setup. Nothing else is posted. The three step setup ends with a real card in under 30 seconds. Everything drawn here uses fixed example data.',
  crumbs: crumbs([[de ? 'Start' : 'Home', de ? '/de/' : '/'], [de ? 'Deine erste Minute' : 'Your first minute', de ? '/de/first-minute' : '/first-minute']]),
  extra: `<div class="tag-row"><span class="example-tag">${de ? 'Beispieldaten in jeder Demo' : 'Example data in every mock'}</span><span class="tag tag--ghost">${de ? 'Kein Passwort' : 'No password'}</span><span class="tag tag--ghost">${de ? 'Nur Lesen' : 'Read-only'}</span></div>`,
})}
<section class="section section--tight" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
  <div class="wrap"><nav class="mini-toc" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
    <a href="#welcome">${de ? '0:00 Begrüßung' : '0:00 Welcome'}</a><a href="#card">${de ? '0:10 Erste Karte' : '0:10 First card'}</a><a href="#blocked">${de ? '0:30 Kanal blockiert' : '0:30 Channel blocked'}</a><a href="#docs">${de ? 'Docs' : 'Docs'}</a>
  </nav></div>
</section>

<section class="section section--tight anchor-section" id="welcome" aria-labelledby="welcome-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? '0:00 · Begrüßung' : '0:00 · Welcome'}</span><h2 id="welcome-h">${de ? 'Eine Begrüßung. Zwei Knöpfe.' : 'One welcome message. Two buttons.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de
        ? 'Beim Beitritt kommt genau eine Nachricht, in den wenigsten Worten, die Sinn ergeben. Try it ist der Hauptknopf und zeigt Beispieldaten, Setup ist der zweite Knopf und startet die drei Schritte. Sonst wird beim Beitritt nichts gepostet.'
        : 'On join there is exactly one message, in the fewest words that still make sense. Try it is the primary button and shows example data, Setup is the second button and starts the three steps. Nothing else is posted on join.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gWelcomeMessage(lang)}</div>
      <div class="split-demo__side">
        <ul class="clean-list clean-list--arrow">
          <li><b>${de ? 'Eine Nachricht.' : 'One message.'}</b> ${de ? 'Sie sagt in wenigen Worten, was PULSE tut: nur Roblox-Daten lesen.' : 'It says in a few words what PULSE does: read Roblox data only.'}</li>
          <li><b>${de ? 'Zwei Knöpfe.' : 'Two buttons.'}</b> ${de ? '<b>Try it</b> ist der Hauptknopf (Beispieldaten), <b>Setup</b> startet die drei Schritte. Sonst nichts.' : '<b>Try it</b> is the primary button (example data), <b>Setup</b> starts the three steps. Nothing else.'}</li>
          <li><b>${de ? 'Kein Passwort.' : 'No password.'}</b> ${de ? 'PULSE fragt nie nach einem Roblox-Passwort.' : 'PULSE never asks for a Roblox password.'}</li>
        </ul>
        <div class="note-card"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><p>${de
          ? 'Die Nachricht oben ist gezeichnet und nutzt feste Beispielwerte. Auf dieser Website wird nichts gesendet oder gespeichert.'
          : 'The message above is drawn and uses fixed example values. Nothing is sent or stored on this website.'}</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="card" aria-labelledby="card-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? '0:05 · Drei Schritte · unter 30 Sekunden' : '0:05 · Three steps · under 30 seconds'}</span><h2 id="card-h">${de ? 'Drei Schritte. Dann eine echte Karte in unter 30 Sekunden.' : 'Three steps. Then a real card in under 30 seconds.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de
        ? 'Der Setup-Knopf führt durch drei kurze Schritte: 1) Setup drücken, 2) dein Roblox-Konto im privaten Ablauf verknüpfen (16+), 3) deine erste echte Pulse-Glass-2-Karte erscheint – in unter 30 Sekunden. Jeder Schritt hat genau einen Hauptknopf. Eine offene Sitzung wartet als „Noch nicht gezählt“, und ein Besuch unter 2 Minuten bleibt ein kurzer Blick.'
        : 'The Setup button leads through three short steps: 1) press Setup, 2) link your Roblox account in the private flow (16+), 3) your first real Pulse Glass 2 card arrives – in under 30 seconds. Each step has one primary button. An open session waits as “Not counted yet”, and a visit under 2 minutes stays a quick look.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardFirstMinute(lang)}</div>
      <div class="split-demo__side">
        <ul class="clean-list clean-list--arrow">
          <li><b>${de ? 'Heute gezählt.' : 'Counted today.'}</b> ${de ? 'Beispiel: 1h 40m über zwei beendete Sitzungen, Top-Spiel Harbor Builder.' : 'Example: 1h 40m across two finished sessions, top game Harbor Builder.'}</li>
          <li><b>${de ? 'Offen heißt offen.' : 'Open stays open.'}</b> ${de ? '18m in einer offenen Sitzung sind noch nicht gezählt.' : '18m in an open session is not counted yet.'}</li>
          <li><b>${de ? 'Zeitfenster und Durchschnitte.' : 'Window and averages.'}</b> ${de ? 'Die Karte nennt ihr Fenster in Worten und zeigt den 7-Tage- und den 28-Tage-Durchschnitt zusammen.' : 'The card names its window in words and shows the 7-day and 28-day average together.'}</li>
          <li><b>${de ? 'Höchstens vier Aktionen.' : 'At most four actions.'}</b> ${de ? 'Aktualisieren, Diagramm, Überblick, Fenster. Mehr Knöpfe gibt es auf einer langen Karte nicht.' : 'Refresh, Chart, Overview, Window. No long card shows more buttons than these.'}</li>
        </ul>
        <p class="small muted">${de ? 'Öffentliche Karten gehen ohne Cookie. Für gezählte Spielzeit kann jedes Mitglied sein eigenes Konto-Cookie in einem privaten Ablauf hinterlegen.' : 'Public cards work without a cookie. For counted play time, each member can add their own account cookie in a private flow.'}</p>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="blocked" aria-labelledby="blocked-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? '0:30 · Kanal blockiert' : '0:30 · Channel blocked'}</span><h2 id="blocked-h">${de ? 'Was passiert, wenn ein Kanal das Posten blockiert.' : 'What happens if a channel blocks posting.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de
        ? 'Manchmal darf PULSE in einem Kanal nicht schreiben. Dann erscheint dort keine Karte, und du gehst einen Schritt weiter.'
        : 'Sometimes PULSE is not allowed to post in a channel. Then no card appears there, and you take one step to fix it.'}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gBlockedNotice(lang)}</div>
      <div class="split-demo__side">
        <ol class="anatomy">
          ${de ? `
          <li><span class="anatomy__num" aria-hidden="true">01</span><div><b>Warum?</b><span>Ein Kanal kann das Posten blockieren, wenn PULSE dort keine Berechtigung „Nachrichten senden“ hat.</span></div></li>
          <li><span class="anatomy__num" aria-hidden="true">02</span><div><b>Was fehlt?</b><span>In diesem Kanal erscheint keine Karte. Es geht nichts verloren: die Daten bleiben gespeichert.</span></div></li>
          <li><span class="anatomy__num" aria-hidden="true">03</span><div><b>Was tun?</b><span>Nutze einen Kanal, in dem PULSE posten darf, oder erlaube „Nachrichten senden“ für PULSE. Geht kein Kanal, öffne deine DMs mit PULSE und starte den Befehl dort.</span></div></li>
          <li><span class="anatomy__num" aria-hidden="true">04</span><div><b>Wie schnell?</b><span>Eine Bremse hält jede Antwort in Discords 3-Sekunden-Fenster. PULSE lässt dich nie auf eine Antwort warten.</span></div></li>` : `
          <li><span class="anatomy__num" aria-hidden="true">01</span><div><b>Why?</b><span>A channel can block posting when PULSE has no Send Messages permission there.</span></div></li>
          <li><span class="anatomy__num" aria-hidden="true">02</span><div><b>What is missing?</b><span>No card appears in that channel. Nothing is lost: your data stays stored.</span></div></li>
          <li><span class="anatomy__num" aria-hidden="true">03</span><div><b>What to do?</b><span>Use a channel where PULSE can post, or allow Send Messages for PULSE. If no channel works, open your DMs with PULSE and run the command there.</span></div></li>
          <li><span class="anatomy__num" aria-hidden="true">04</span><div><b>How fast?</b><span>A guard keeps every reply inside Discord’s 3 second window. PULSE never leaves you waiting for an answer.</span></div></li>`}
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="docs" aria-labelledby="docs-h">
  <div class="wrap wrap--narrow">
    <div class="info-card docs-panel">
      <span class="eyebrow">${de ? 'Ein Link zu den Docs' : 'One link to the docs'}</span>
      <h2 id="docs-h" class="mt-8">${de ? 'Das war die ganze erste Minute.' : 'That is the whole first minute.'}</h2>
      <p class="mt-8">${de
        ? 'Der Einrichtungs-Leitfaden hat die drei Schritte, die echten Einladungsrechte (117824) und die Cookie-Frage in klaren Worten. In Discord listet <span class="mono">/help</span> die Regeln: PULSE kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Nachrichten und fügt keine Freunde hinzu.'
        : 'The setup guide has the three steps, the real invite permissions (117824) and the cookie question in plain words. In Discord, <span class="mono">/help</span> lists the rules: PULSE never buys, trades, joins games, sends messages or adds friends.'}</p>
      <div class="btn-row mt-16"><a class="btn btn--primary" href="${docsHref}">${de ? 'Einrichtungs-Leitfaden öffnen' : 'Open the setup guide'} <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang, activeKey: 'first-minute', chrome: chromeFor(de) });
}
