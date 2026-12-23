/* PULSE 2.4.0 drawn pieces: the four card actions, the 28-day trend mock with both averages,
   the private weekly "Your three numbers" DM, the first-minute welcome message, first card and
   the channel-blocked notice. Every value is fixed example data and every piece says so.
   Text charts use blocks and braille only, at most 32 cells, blank gap, thin mark zero,
   a scale line under every heatmap and a time range under every chart. */
import { esc, att } from './ui.mjs';

/* At most four card actions, and only these four names, on every long card mock. */
export const CARD_ACTIONS = {
  en: ['Refresh', 'Chart', 'Overview', 'Window'],
  de: ['Aktualisieren', 'Diagramm', 'Überblick', 'Fenster'],
};
const ACTION_GLYPH = ['↻', '▦', '≡', '◫'];

export function gActions(lang = 'en') {
  const de = lang === 'de';
  const labels = de ? CARD_ACTIONS.de : CARD_ACTIONS.en;
  return `<div class="g-actions" role="group" aria-label="${de ? 'Kartenaktionen, höchstens vier: Aktualisieren, Diagramm, Überblick, Fenster' : 'Card actions, at most four: Refresh, Chart, Overview, Window'}">${labels.map((label, i) => `<span class="g-action"><span aria-hidden="true">${ACTION_GLYPH[i]}</span>${esc(label)}</span>`).join('')}</div>`;
}

/* 28-day example trend: blank = gap, · = zero, blocks = light to peak. 28 cells. */
const TREND_28 = [0, 0, 0, -1, 1, 2, 3, 2, 1, 0, 0, -1, 1, 2, 4, 3, 2, 1, 0, -1, 1, 2, 3, 2, 1, 0, 1, 2];
const trendGlyph = (v) => (v < 0 ? ' ' : v === 0 ? '·' : v === 1 ? '░' : v === 2 ? '▒' : v === 3 ? '▓' : '█');
export const TREND_ROW = TREND_28.map(trendGlyph).join('');

const SCALE_EN = 'Scale: · zero  ░ light  ▒ steady  ▓ high  █ peak  (blank = gap)';
const SCALE_DE = 'Skala: · null  ░ leicht  ▒ mittel  ▓ hoch  █ Spitze  (leer = Lücke)';
const tt = (iso, label) => `<time datetime="${iso}">${esc(label)}</time>`;

export function gCardTrend(lang = 'en') {
  const de = lang === 'de';
  const range = de
    ? `Letzte 28 Tage · ${tt('2026-11-23', '23. Nov. 2026')} – ${tt('2026-12-20', '20. Dez. 2026')} · Beispieldaten`
    : `Last 28 days · ${tt('2026-11-23', '23 Nov 2026')} – ${tt('2026-12-20', '20 Dec 2026')} · example data`;
  const ariaRow = de
    ? 'Beispiel-Spielverlauf der letzten 28 Tage als Blockreihe mit 28 Zeichen; Beispieldaten.'
    : 'Example play trend for the last 28 days as a 28-cell row of blocks; example data.';
  return `<article class="g-card g-trend" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte Trend: letzte 28 Tage mit Skala, Zeitraum und 7-Tage- sowie 28-Tage-Durchschnitt zusammen' : 'Pulse Glass 2 example trend card: last 28 days with scale, range and the 7-day and 28-day average together'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">▦</span>${de ? 'TREND' : 'TREND'}</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'SPIELVERLAUF' : 'PLAY TREND'}</div>
  <div class="g-window">${de ? 'Fenster: letzte 28 Tage' : 'Window: last 28 days'}</div>
  <pre class="g-trend__row" data-chart="trend" aria-label="${att(ariaRow)}">${esc(TREND_ROW)}</pre>
  <div class="g-scale">${esc(de ? SCALE_DE : SCALE_EN)}</div>
  <div class="g-range">${range}</div>
  <div class="g-body">
    <div class="g-line"><span>${de ? 'Durchschnitt pro Tag · letzte 7 Tage' : 'Average per day · last 7 days'}</span><b>43 min</b></div>
    <div class="g-line"><span>${de ? 'Durchschnitt pro Tag · letzte 28 Tage' : 'Average per day · last 28 days'}</span><b>41 min</b></div>
    <div class="g-line" data-chart-numbers="trend"><span>${de ? 'Kernzahlen · 28 Tage' : 'Key numbers · 28 days'}</span><b>${de ? '18 Spieltage · 7 Nulltage · 3 Lücken · Spitze 7. Dez. 2026' : '18 play days · 7 zero days · 3 gaps · peak 7 Dec 2026'}</b></div>
  </div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Beide Durchschnitte stehen zusammen.' : 'Example data · Both averages sit together.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

/* Private weekly DM to the owner: four lines, no member name, "not enough data yet" when thin. */
export function gCardThreeNumbers(lang = 'en') {
  const de = lang === 'de';
  const rows = de ? [
    ['Aktive Mitglieder', '3'],
    ['Befehle, die als Anteil funktioniert haben', '86 %'],
    ['Häufigster Fehler nach Befehl', '/ask · 2 Zeitüberschreitungen'],
    ['Ruhezeit-Wert', 'Noch nicht genug Daten'],
  ] : [
    ['Active members', '3'],
    ['Commands that worked as a share', '86%'],
    ['Top failure by command name', '/ask · 2 timeouts'],
    ['Quiet-hour reading', 'not enough data yet'],
  ];
  return `<article class="g-card g-three" aria-label="${de ? 'Beispiel der privaten Wochen-DM an den Inhaber: Deine drei Zahlen, mit aktiven Mitgliedern, funktionierenden Befehlen als Anteil, häufigstem Fehler und Ruhezeit-Wert. Ohne Mitgliedsnamen. Beispieldaten' : 'Example private weekly owner DM: Your three numbers, with active members, commands that worked as a share, top failure and quiet-hour reading. No member names. Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">●</span>${de ? 'DEINE DREI ZAHLEN' : 'YOUR THREE NUMBERS'}</span><span class="tag tag--ghost">${de ? 'Nur Inhaber' : 'Owner only'}</span></div>
  <div class="g-name">${de ? 'WOCHENNOTIZ' : 'WEEKLY NOTE'}</div>
  <div class="g-window">${de ? 'Fenster: letzte 7 Tage · Montag nach 09:00 Berlin' : 'Window: last 7 days · Monday after 09:00 Berlin'}</div>
  <div class="g-board">
    ${rows.map(([k, v]) => `<div class="g-board__row"><div class="g-board__top"><span class="g-board__label">${esc(k)}</span><b>${esc(v)}</b></div></div>`).join('\n    ')}
  </div>
  <div class="g-note">${de ? 'Jede Zeile sagt „Noch nicht genug Daten“, wenn zu wenig da ist. Ein Mitgliedername steht nie darin.' : 'Each line says “not enough data yet” when there is too little. It never names a member.'}</div>
  <div class="g-foot"><span>${de ? 'Beispieldaten · Privat an den Inhaber · Keine Mitgliedsnamen.' : 'Example data · Private to the owner · No member names.'}</span><b>${de ? 'Privat.' : 'Private.'}</b></div>
</article>`;
}

/* One welcome message on join with two buttons: Try it primary, Setup secondary. Nothing else is posted. */
export function gWelcomeMessage(lang = 'en') {
  const de = lang === 'de';
  return `<div class="g-welcome" role="group" aria-label="${de ? 'Beispiel-Willkommenskarte von PULSE: genau eine Nachricht beim Beitritt mit zwei Knöpfen, Try it (primär) und Setup (sekundär). Danach wird nichts weiter gepostet. Beispieldaten' : 'Example welcome card from PULSE: exactly one message on join with two buttons, Try it (primary) and Setup (secondary). Nothing else is posted after it. Example data'}.">
  <div class="g-welcome__head"><span class="avatar-disc" aria-hidden="true">●</span><div><b>PULSE</b> <span class="tag tag--ghost">${de ? 'Bot · Beispiel' : 'Bot · example'}</span><span class="g-handle">${de ? 'Genau eine Nachricht beim Beitritt · Beispieldaten' : 'Exactly one message on join · example data'}</span></div></div>
  <div class="g-name">${de ? 'WILLKOMMEN BEI PULSE' : 'WELCOME TO PULSE'}</div>
  <p class="g-welcome__text">${de ? '<b>PULSE verfolgt einen Roblox-Spieler.</b> Spielsitzungen, Serien und ein privates Profil bleiben in diesem Server.<br>Probiere <b>/pulse</b> für deine private Karte.<br><span class="tiny-label">Nur der Besitzer dieses Servers kann die privaten Karten öffnen.</span>' : '<b>PULSE tracks one Roblox player.</b> Play sessions, streaks and a private profile stay in this server.<br>Try <b>/pulse</b> for your private card.<br><span class="tiny-label">Only the owner of this server can open the private cards.</span>'}</p>
  <div class="g-welcome__two"><span class="g-btn"><span aria-hidden="true">▸</span> Try it</span><span class="g-btn g-btn--ghost">Setup</span><span class="tiny-label">${de ? 'Try it (primär) · Setup (sekundär) · sonst nichts beim Beitritt · Beispieldaten' : 'Try it (primary) · Setup (secondary) · nothing else on join · example data'}</span></div>
</div>`;
}

/* One real card straight away: the /today example card. */
export function gCardFirstMinute(lang = 'en') {
  const de = lang === 'de';
  return `<article class="g-card g-first" aria-label="${de ? 'Erste echte PULSE-Karte, Beispiel /today mit Festwerten. Beispieldaten' : 'First real PULSE card, /today example with fixed numbers. Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">◊</span>TODAY</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'DEINE ERSTE KARTE' : 'YOUR FIRST CARD'}</div>
  <div class="g-window">${de ? 'Fenster: heute · Beispieltag' : 'Window: today · example day'}</div>
  <div class="g-big g-big--sm">1h 40m<small> ${de ? 'heute gezählt' : 'counted today'}</small></div>
  <div class="g-body">
    <div class="g-line"><span>${de ? 'Top-Spiel' : 'Top game'}</span><b>Harbor Builder · 64m</b></div>
    <div class="g-line"><span>${de ? 'Sitzungen' : 'Sessions'}</span><b>${de ? '2 gezählt · 1 kurzer Blick' : '2 counted · 1 quick look'}</b></div>
    <div class="g-line"><span>${de ? 'Noch offen' : 'Still open'}</span><b>${de ? '18m · noch nicht gezählt' : '18m · not counted yet'}</b></div>
  </div>
  <div class="g-avg">${de ? 'Durchschnitt pro Tag · letzte 7 Tage 43 min · letzte 28 Tage 41 min' : 'Average per day · last 7 days 43 min · last 28 days 41 min'}</div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Echte Karte, feste Beispielzahlen.' : 'Example data · Real card, fixed example numbers.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

/* If a channel blocks posting: a plain notice, no card posted there. */
export function gBlockedNotice(lang = 'en') {
  const de = lang === 'de';
  return `<div class="g-blocked" role="group" aria-label="${de ? 'Beispielhinweis: Kanal blockiert das Posten. Beispieldaten' : 'Example notice: channel blocks posting. Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">▲</span>${de ? 'POSTEN BLOCKIERT' : 'POSTING BLOCKED'}</span><span class="tag tag--ghost">${de ? 'Beispieldaten' : 'Example data'}</span></div>
  <div class="g-name">${de ? 'KANAL BLOCKIERT POSTEN' : 'CHANNEL BLOCKS POSTING'}</div>
  <p class="g-note">${de ? 'PULSE hat in diesem Kanal keine Berechtigung „Nachrichten senden“, darum kann hier keine Karte erscheinen. Nutze einen Kanal, in dem PULSE posten darf, oder öffne deine DMs mit PULSE. Nichts geht verloren.' : 'PULSE has no Send Messages permission in this channel, so no card can appear here. Use a channel where PULSE can post, or open your DMs with PULSE. Nothing is lost.'}</p>
  <div class="g-foot"><span>${de ? 'Beispieldaten · Keine Karte hier gepostet.' : 'Example data · No card posted here.'}</span><b>${de ? 'Nichts verloren.' : 'No data lost.'}</b></div>
</div>`;
}
