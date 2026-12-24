import { EXAMPLE, TIMELINE, HEATMAP, DAY_SHORT, DAYS_LONG, HOUR_LABEL, EIGHT_WEEKS, RECORDS, RADAR_PICKS, ACHIEVEMENTS, EXAMPLE_ACHIEVEMENTS, EXAMPLE_GOAL, EXAMPLE_STREAK, CONFIG, BOT_FACTS } from './data.mjs';
import { esc, att } from './ui.mjs';
import { glyphTag } from './glyphs.mjs';
import { gCardProfileHero, gCardCollection, gCardFriends, gCardHistory, gCardMyData } from './cards2.mjs';
import { gActions } from './cards3.mjs';

const DE_DAY_SHORT = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const DE_DAY_LONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const dayIdx = (t) => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(t.day);
const shortDay = (t, lang) => (lang === 'de' ? DE_DAY_SHORT[dayIdx(t)] : t.day);
const longDay = (t, lang) => (lang === 'de' ? DE_DAY_LONG[dayIdx(t)] : t.long);
function minLabel(min, lang) {
  if (!min) return '0m';
  const h = Math.floor(min / 60), m = min % 60;
  return (h ? h + 'h ' : '') + String(m).padStart(2, '0') + 'm';
}

/* ---------------------------------------------------------------- */
/* Pulse Glass 2 card mock — the same markup powers the home demo,   */
/* the card wall on the playground and the feature page.             */
/* Every value is fixed example data and says so on the card.        */
/* ---------------------------------------------------------------- */
export function gCardPulse(lang = 'en') {
  const de = lang === 'de';
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /pulse' : 'Pulse Glass 2 example card for /pulse'}">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">●</span>PULSE · GLASS 2</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name g-name--big">PULSE</div>
  <div class="g-window">${de ? 'Fenster: letzte 7 Tage · Beispieldaten' : 'Window: last 7 days · example data'}</div>
  <div class="g-score-row">
    <div>
      <div class="g-big">${EXAMPLE.score}<small> / 100</small></div>
      <div class="g-band">${de ? 'Sehr aktive Spielwoche' : 'Very active play week'}</div>
    </div>
    <div class="score-orbit" style="--score:${EXAMPLE.score}" aria-hidden="true"><div class="score-orbit__inner"><b>${EXAMPLE.score}</b><span>/100</span></div></div>
  </div>
  <div class="g-body">
    <div class="g-line"><span>${de ? 'Heute bisher' : 'Today so far'}</span><b>1h 40m</b></div>
    <div class="g-line"><span>${de ? 'Aktuelle Serie' : 'Current streak'}</span><b>${EXAMPLE.streak} ${de ? 'Tage' : 'days'}</b></div>
    <div>
      <div class="g-line"><span>${de ? 'Wochenziel' : 'Weekly goal'}</span><b>5h 00m / 8h 00m</b></div>
      <div class="g-progress" aria-hidden="true"><span style="--p:62.5%"></span></div>
    </div>
  </div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Nur Spielgewohnheiten. Kein Gesundheitsrat.' : 'Example data · Play habits only. Not health advice.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

export function gCardTimeline(lang = 'en') {
  const de = lang === 'de';
  const rows = TIMELINE.map((t) => {
    const aria = `${longDay(t, lang)}: ${t.minutes} ${de ? 'Minuten' : 'minutes'}, ${de ? 'Beispieldaten' : 'example data'}`;
    return `<div class="g-tl-row">
    <div class="g-tl-row__head"><span>${esc(shortDay(t, lang))}</span><b>${minLabel(t.minutes, lang)}</b></div>
    <pre class="g-code" aria-label="${att(aria)}">${esc(t.glyphs)}</pre>
  </div>`;
  }).join('\n  ');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /timeline' : 'Pulse Glass 2 example card for /timeline'}">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">≡</span>TIMELINE</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'LETZTE 7 BERLINER TAGE' : 'LAST 7 BERLIN DAYS'}</div>
  <div class="g-window">${de ? 'Fenster: letzte 7 Tage ·' : 'Window: last 7 days ·'} <time datetime="2026-12-14">${de ? '14. Dez 2026' : '14 Dec 2026'}</time> – <time datetime="2026-12-20">${de ? '20. Dez 2026' : '20 Dec 2026'}</time></div>
  <div data-chart="timeline">${rows}</div>
  <div class="g-avg" data-chart-numbers="timeline">${de ? 'Durchschnitt pro Tag · letzte 7 Tage 43 min · letzte 28 Tage 41 min' : 'Average per day · last 7 days 43 min · last 28 days 41 min'}</div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Kurze Blicke getrennt · 18m offen, noch nicht gezählt.' : 'Example data · Quick looks listed separately · 18m open, not counted yet.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

function heatGlyphRow(d) {
  return HEATMAP.grid[d].map((v) => (v === 0 ? '·' : v < 10 ? '░' : v < 20 ? '▒' : v < 34 ? '▓' : '█')).join('');
}

export function gCardHeatmap(lang = 'en') {
  const de = lang === 'de';
  const lines = HEATMAP.grid.map((_, d) => `${(de ? DE_DAY_SHORT[d] : DAY_SHORT[d])} ${heatGlyphRow(d)}`).join('\n');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /heatmap' : 'Pulse Glass 2 example card for /heatmap'}">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">▦</span>HEATMAP</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? '8 WOCHEN · WOCHENTAG × STUNDE' : '8 WEEKS · WEEKDAY × HOUR'}</div>
  <div class="g-window">${de ? 'Fenster: letzte 8 Wochen' : 'Window: last 8 weeks'}</div>
  <pre class="g-code" data-chart="heatmap" aria-label="${de ? 'Beispiel-Heatmap als Zeichenraster aus Blöcken: Wochentage nach Stunden, 24 Zeichen pro Zeile; Beispieldaten' : 'Example heatmap glyph grid from blocks: weekdays by hour, 24 cells per row; example data'}">${esc(lines)}</pre>
  <div class="g-scale">${de ? 'Skala: · null  ░ leicht  ▒ mittel  ▓ hoch  █ Spitze  (leer = Lücke)' : 'Scale: · zero  ░ light  ▒ steady  ▓ high  █ peak  (blank = gap)'}</div>
  <div class="g-range">${de ? 'Letzte 8 Wochen ·' : 'Last 8 weeks ·'} <time datetime="2026-10-25">${de ? '25. Okt 2026' : '25 Oct 2026'}</time> – <time datetime="2026-12-20">${de ? '20. Dez 2026' : '20 Dec 2026'}</time> · ${de ? 'Beispieldaten' : 'example data'}</div>
  <div class="g-body">
    <div class="g-line"><span>${de ? 'Aktivste Stunde' : 'Busiest hour'}</span><b>20:00</b></div>
    <div class="g-line"><span>${de ? 'Aktivster Wochentag' : 'Busiest weekday'}</span><b>${de ? 'Samstag' : 'Saturday'}</b></div>
    <div class="g-line" data-chart-numbers="heatmap"><span>${de ? 'Vollstes Feld' : 'Peak slot'}</span><b>${de ? `Samstag ${HOUR_LABEL(HEATMAP.peak.h)} · ${HEATMAP.peak.v} Min.` : `Saturday ${HOUR_LABEL(HEATMAP.peak.h)} · ${HEATMAP.peak.v} min`}</b></div>
  </div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Unter 3 Sitzungen? PULSE sagt es.' : 'Example data · Under 3 sessions? PULSE says so.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

/* /records board: four records, each with the date it was set. */
export function gCardRecords(lang = 'en') {
  const de = lang === 'de';
  const rows = RECORDS.map((r) => `<div class="g-board__row">
    <div class="g-board__top"><span class="g-board__label">${esc(de ? r.labelDe : r.label)}</span><b>${esc(de ? r.valueDe : r.value)}</b></div>
    <small class="g-board__date">${esc(de ? r.subDe : r.sub)} · ${esc(de ? r.dateDe : r.date)}</small>
  </div>`).join('\n  ');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /records: persönliche Bestwerte mit Datum' : 'Pulse Glass 2 example card for /records: personal records with dates'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">↑↑</span>RECORDS</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'PERSÖNLICHE BESTWERTE' : 'PERSONAL RECORDS'}</div>
  <div class="g-window">${de ? 'Fenster: seit Beginn der Aufzeichnung · Beispieldaten' : 'Window: since tracking began · example data'}</div>
  <div class="g-board">${rows}</div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Bester Tag, Tage in Folge, beste Woche und ein 12-Monats-Bestwert · eine neue Marke bleibt 7 Tage neu.' : 'Example data · Best day, days in a row, best week and a 12 month best · a new mark stays marked new for 7 days.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

/* /achievements card: "3 of 7" progress and "24 total". */
export function gCardAchievements(lang = 'en') {
  const de = lang === 'de';
  const earned = ['first_hour', 'streak_7', 'games_25'].map((id) => ACHIEVEMENTS.find((a) => a.id === id)).map((a) => `<span class="g-chip">✓ ${esc(de ? a.nameDe : a.name)}</span>`).join('');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /achievements: 3 von 7 Fortschritt, 24 insgesamt' : 'Pulse Glass 2 example card for /achievements: 3 of 7 progress, 24 total'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">✓</span>${de ? 'ERRUNGENSCHAFTEN' : 'ACHIEVEMENTS'}</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'ERRUNGENSCHAFTEN' : 'ACHIEVEMENTS'}</div>
  <div class="g-window">${de ? 'Fenster: seit Beginn der Aufzeichnung · Beispieldaten' : 'Window: since tracking began · example data'}</div>
  <div class="g-body">
    <div class="g-line"><span>${esc(de ? EXAMPLE_ACHIEVEMENTS.labelDe : EXAMPLE_ACHIEVEMENTS.label)}</span><b>${esc(de ? EXAMPLE_ACHIEVEMENTS.progressDe : EXAMPLE_ACHIEVEMENTS.progress)}</b></div>
    <div class="g-progress g-progress--lg" aria-hidden="true"><span style="--p:${EXAMPLE_ACHIEVEMENTS.pct}%"></span></div>
    <div class="g-line"><span>${esc(de ? EXAMPLE_ACHIEVEMENTS.catalogueDe : EXAMPLE_ACHIEVEMENTS.catalogue)}</span><b>${esc(de ? EXAMPLE_ACHIEVEMENTS.totalDe : EXAMPLE_ACHIEVEMENTS.total)}</b></div>
  </div>
  <div class="g-chips">${earned}</div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Nur durch gezählte Sitzungen verdient.' : 'Example data · Earned from counted sessions only.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

/* /goals card: "2h 10m left this week". */
export function gCardGoals(lang = 'en') {
  const de = lang === 'de';
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /goals: 2h 10m diese Woche übrig' : 'Pulse Glass 2 example card for /goals: 2h 10m left this week'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">▲</span>GOALS</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'WOCHENZIEL' : 'WEEKLY GOAL'}</div>
  <div class="g-window">${de ? 'Fenster: diese Woche · Beispieldaten' : 'Window: this week · example data'}</div>
  <div class="g-big g-big--mid">${esc(de ? EXAMPLE_GOAL.bigDe : EXAMPLE_GOAL.big)}</div>
  <div class="g-band">${esc(de ? EXAMPLE_GOAL.bandDe : EXAMPLE_GOAL.band)}</div>
  <div class="g-body">
    <div class="g-line"><span>${de ? 'Bisher gezählt' : 'Counted so far'}</span><b>${EXAMPLE_GOAL.done} / ${EXAMPLE_GOAL.goal}</b></div>
    <div class="g-progress" aria-hidden="true"><span style="--p:${EXAMPLE_GOAL.pct}%"></span></div>
    <div class="g-line"><span>${de ? 'Offen' : 'Still open'}</span><b>${esc(de ? EXAMPLE_GOAL.bigDe : EXAMPLE_GOAL.big)}</b></div>
  </div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Kein Tadel für einen verpassten Tag.' : 'Example data · No punishment for a missed day.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

/* /streak card: a 14-day mark row. */
export function gCardStreak(lang = 'en') {
  const de = lang === 'de';
  const marks = EXAMPLE_STREAK.marks.map((n) => `<span class="g-mark"><b aria-hidden="true">■</b><i>${n}</i></span>`).join('');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /streak: 14 Tage in Folge, 14-Tage-Reihe' : 'Pulse Glass 2 example card for /streak: 14-day streak, 14-day mark row'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">≡</span>STREAK</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'AKTUELLE SERIE' : 'CURRENT STREAK'}</div>
  <div class="g-window">${de ? 'Fenster: letzte 14 Tage · Beispieldaten' : 'Window: last 14 days · example data'}</div>
  <div class="g-big g-big--mid">${EXAMPLE_STREAK.current}<small> ${de ? 'Tage' : 'days'}</small></div>
  <div class="g-band">${de ? 'Tage in Folge' : 'days in a row'}</div>
  <div class="g-marks" role="img" data-chart="streak-marks" aria-label="${de ? '14-Tage-Reihe: 14 von 14 Tagen gezählt. Beispieldaten.' : '14-day mark row: 14 of 14 days counted. Example data.'}">${marks}</div>
  <div class="g-body">
    <div class="g-line"><span>${de ? 'Beste Serie' : 'Best streak'}</span><b>${EXAMPLE_STREAK.best} ${de ? 'Tage' : 'days'}</b></div>
    <div class="g-line" data-chart-numbers="streak-marks"><span>${de ? 'Gezählte Tage' : 'Days counted'}</span><b>${de ? `${EXAMPLE_STREAK.current} von ${EXAMPLE_STREAK.marks.length}` : `${EXAMPLE_STREAK.current} of ${EXAMPLE_STREAK.marks.length}`}</b></div>
  </div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Heute zählt, solange heute läuft.' : 'Example data · Today counts while it is still today.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

export function gCardRadar(lang = 'en') {
  const de = lang === 'de';
  const picks = RADAR_PICKS.map((p) => `<div class="g-pick">
    <div class="g-pick__top"><span class="g-pick__name">${esc(p.name)}</span><span class="tag tag--ghost">${esc(de ? p.badgeDe : p.badge)}</span></div>
    <div class="g-pick__reason">${esc(de ? p.reasonDe : p.reason)}</div>
    <div class="g-pick__match">${esc(de ? p.matchDe : p.match)}</div>
  </div>`).join('\n  ');
  return `<article class="g-card" aria-label="${de ? 'Beispiel-Radarkarte, live in 2.4.0' : 'Example radar card, live in 2.4.0'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">↑</span>RADAR</span><span class="tag">${de ? 'Live in 2.4.0' : 'Live in 2.4.0'}</span></div>
  <div class="g-name">${de ? 'NEU FÜR DICH' : 'NEW TO YOU'}</div>
  <div class="g-window">${de ? 'Fenster: aktuelle öffentliche Roblox-Listen · Beispieldaten' : 'Window: current public Roblox lists · example data'}</div>
  <div>${picks}</div>
  <div class="g-line g-line--soft"><span>${de ? 'Ansichten' : 'Views'}</span><b>trending · upcoming · rated · keyword</b></div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · /radar ist live in 2.4.0.' : 'Example data · /radar is live in 2.4.0.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

/* Digest example card for the playground wall. */
export function gCardDigest() {
  return `<article class="g-card" aria-label="Pulse Glass 2 example card: daily digest. Example data.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">●</span>DAILY DIGEST · 20:00 BERLIN</span><span class="tag tag--ghost">Private</span></div>
  <div class="g-name">EXAMPLE DAY</div>
  <div class="g-window">Window: today · quiet hours 23:00-08:00 Berlin · example data</div>
  <div class="g-big g-big--sm">1h 40m<small> counted today</small></div>
  <div class="g-body">
    <div class="g-line"><span>Top game</span><b>Harbor Builder · 64m</b></div>
    <div class="g-line"><span>Current streak</span><b>12 days</b></div>
    <div class="g-line"><span>30-day strip</span><b>● played · ○ missed · ▒ unknown</b></div>
  </div>
  <div class="g-line g-line--soft"><span>PULSE was down: the time is unknown.</span></div>
  ${gActions('en')}
  <div class="g-foot"><span>Example data · One digest a day · no @everyone ever.</span><b>Read only.</b></div>
</article>`;
}

export function cardStack(lang = 'en') {
  const de = lang === 'de';
  const tabs = [
    ['pulse', '/pulse'], ['timeline', '/timeline'], ['heatmap', '/heatmap'], ['records', '/records'], ['radar', '/radar'],
  ];
  const panels = [
    ['pulse', gCardPulse(lang)], ['timeline', gCardTimeline(lang)], ['heatmap', gCardHeatmap(lang)], ['records', gCardRecords(lang)], ['radar', gCardRadar(lang)],
  ];
  const tabButtons = tabs.map(([id, label], i) => `<button type="button" class="tab" role="tab" id="tab-${id}" aria-controls="panel-${id}" aria-selected="${i === 0 ? 'true' : 'false'}" tabindex="${i === 0 ? '0' : '-1'}" data-tab="${id}">${label}</button>`).join('\n      ');
  const panelHtml = panels.map(([id, html], i) => `<section class="g-panel${i === 0 ? ' is-active' : ''}" id="panel-${id}" role="tabpanel" aria-labelledby="tab-${id}" data-card-panel="${id}"${i === 0 ? ' aria-hidden="false"' : ' aria-hidden="true" inert'}>
      ${html}
      </section>`).join('\n      ');
  return `<div class="device-wrap" id="card-demo">
  <span class="example-tag example-pop">${de ? 'Beispieldaten' : 'Example data'}</span>
  <div class="device-orbit" aria-hidden="true"></div>
  <div class="device" data-card-tabs>
    <div class="device-top">
      <span class="device-top__brand"><span class="brand-mark" aria-hidden="true"></span>${esc('Pulse Glass 2 · ' + (de ? 'live' : 'live') + ' ' + CONFIG.botVersion)}</span>
    </div>
    <div class="device-tabs" role="tablist" aria-label="${de ? 'Pulse-Glass-2-Beispielkarten' : 'Pulse Glass 2 example cards'}">
      ${tabButtons}
    </div>
    <div class="device-stage">
      ${panelHtml}
    </div>
    <div class="device-foot">
      <span>${esc(de ? `Feste Beispieldaten, kein echtes Konto. ${BOT_FACTS.commands} Befehle sind in Bot ${CONFIG.botVersion} live.` : `Fixed example data, not a real account. ${BOT_FACTS.commands} commands are live in bot ${CONFIG.botVersion}.`)}</span>
      <a class="link-arrow" href="${de ? '/playground' : '/playground'}">${de ? 'Zum Playground' : 'Open the playground'} <span class="arr" aria-hidden="true">→</span></a>
    </div>
  </div>
</div>`;
}

/* Twelve full example cards for the playground card wall: seven from 0.11.0 plus five from 2.4.0. */
export function cardWall() {
  return [
    { id: 'pulse', title: '/pulse hero', tag: 'Live now · 2.4.0', html: gCardPulse('en') },
    { id: 'timeline', title: '/timeline week', tag: 'Live now · 2.4.0', html: gCardTimeline('en') },
    { id: 'digest', title: 'Daily digest', tag: 'Live now · 2.48.0', html: gCardDigest() },
    { id: 'records', title: '/records board', tag: 'Live now · 2.4.0', html: gCardRecords('en') },
    { id: 'achievements', title: '/achievements', tag: 'Live now · 2.4.0', html: gCardAchievements('en') },
    { id: 'goals', title: '/goals', tag: 'Live now · 2.4.0', html: gCardGoals('en') },
    { id: 'streak', title: '/streak', tag: 'Live now · 2.4.0', html: gCardStreak('en') },
    { id: 'profile', title: '/profile hero', tag: 'Live in 2.4.0', html: gCardProfileHero('en') },
    { id: 'collection', title: '/collection', tag: 'Live in 2.4.0', html: gCardCollection('en') },
    { id: 'friends', title: '/friends hub', tag: 'Live in 2.4.0', html: gCardFriends('en') },
    { id: 'mydata', title: '/mydata', tag: 'Live in 2.4.0', html: gCardMyData('en') },
    { id: 'history', title: '/history hub', tag: 'Live in 2.4.0', html: gCardHistory('en') },
  ];
}

/* Five written states on every panel: loading, empty first use, no match, failed, done.
   Each state has its own copy and glyph, and no empty state ever says "No data". */
export const CARD_STATES = [
  {
    id: 'loading', glyph: '≡', kicker: 'LOADING', name: 'BUILDING YOUR CARD', state: 'loading',
    big: 'One read',
    lines: [['Step 1', 'Ask Roblox once'], ['Step 2', 'Count finished sessions']],
    note: 'Wait for this card to finish. If the read fails, it changes to the failed state with the reason in plain words.',
    foot: 'Loading state',
    loading: true,
  },
  {
    id: 'first-day', glyph: '◊', kicker: 'EMPTY FIRST USE', name: 'NOTHING COUNTED YET', state: 'empty first use',
    big: '0m counted',
    lines: [['Today', 'No counted session yet'], ['What counts', '2 minutes or more, finished']],
    note: 'Play for 2 minutes or more, then finish the session. A quick look under 2 minutes stays separate. Nothing is lost: today has not ended, and this card will fill in by itself.',
    foot: 'Empty first use state',
  },
  {
    id: 'nothing-found', glyph: '›', kicker: 'NO MATCH', name: 'NO MATCH IN THIS VIEW', state: 'no match',
    big: '0 results',
    lines: [['Looked for', 'Mythic Rng · last Tuesday'], ['Found', 'No counted session']],
    note: 'PULSE looked for that game in that window and found nothing. Try a wider window or another spelling. It says what it looked for instead of showing a fake zero.',
    foot: 'No match state',
  },
  {
    id: 'error', glyph: '▲', kicker: 'FAILED', name: 'ROBLOX DID NOT ANSWER', state: 'failed',
    big: 'Read failed',
    lines: [['Reason', 'Presence request timed out'], ['Stored cards', 'Still work']],
    note: 'PULSE says what failed and why in one line, then offers a retry. A failed read never becomes a zero or an old status.',
    foot: 'Failed state',
  },
  {
    id: 'all-done', glyph: '✓', kicker: 'DONE', name: 'EVERYTHING IS COUNTED', state: 'done',
    big: '1h 40m counted',
    lines: [['Today', 'Goal reached'], ['Open sessions', 'None waiting']],
    note: 'Every finished session is on the card and nothing is waiting to count. Come back tomorrow; today keeps its numbers.',
    foot: 'Done state',
  },
];

export function stateCards() {
  return CARD_STATES.map((s) => `<article class="g-card state-card" data-state="${s.id}" data-written-state="${att(s.state)}" aria-label="Example card, state: ${att(s.state)} (${att(s.foot)}). Example data."${s.loading ? ' aria-busy="true"' : ''}>
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">${s.glyph}</span>${esc(s.kicker)}</span><span class="tag tag--ghost">Example data</span></div>
  <div class="g-name">${esc(s.name)}</div>
  <div class="g-big g-big--mid g-big--state">${esc(s.big)}</div>
  <div class="g-body">
    ${s.lines.map(([k, v]) => `<div class="g-line"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('\n    ')}
  </div>
  ${s.loading ? '<div class="g-wait" data-wait-indicator="card" role="status"><span class="g-spin" aria-hidden="true"></span><span>One read in progress.</span></div>' : ''}
  <p class="state-note">${esc(s.note)}</p>
  <div class="g-foot"><span>Example data · ${esc(s.foot)}</span><b>Read only.</b></div>
</article>`).join('\n');
}

/* ---------------------------------------------------------------- */
/* Timeline demo                                                     */
/* ---------------------------------------------------------------- */
export function timelineDemo() {
  const max = Math.max(...TIMELINE.map((t) => t.minutes), 1);
  const buttons = TIMELINE.map((t, i) => {
    const h = Math.max(5, Math.round((t.minutes / max) * 100));
    const val = t.minutes ? (t.minutes >= 60 ? Math.floor(t.minutes / 60) + 'h ' + String(t.minutes % 60).padStart(2, '0') : t.minutes + 'm') : '0m';
    return `<button type="button" class="tl-day" data-index="${i}" aria-pressed="${i === 5 ? 'true' : 'false'}"${t.minutes === 0 ? ' data-zero="true"' : ''} style="--h:${h}%;--i:${i}" aria-label="${esc(t.long)}: ${val}, ${t.sessions} counted sessions, ${t.quickLooks} quick looks. Example data.">
      <span class="tl-day__val">${val}</span>
      <span class="tl-day__track" aria-hidden="true"><span class="tl-day__fill"></span></span>
      <span class="tl-day__label">${esc(t.day)}</span>
    </button>`;
  }).join('\n    ');
  const sat = TIMELINE[5];
  return `<div class="demo-grid">
  <div>
    <p class="small muted" style="margin-bottom:8px" data-chart-numbers="timeline-demo">Window: last 7 days · average per day: last 7 days 43 min · last 28 days 41 min. Example data.</p>
    <div class="tl-chart reveal" id="tl-chart" role="group" data-chart="timeline-demo" aria-label="Example counted play chart for the last 7 days. Pick a day to see its detail.">
    ${buttons}
    </div>
    <p class="small muted mt-8">Tap a bar or use the arrow keys. Heights use sample counted minutes; Wednesday and Sunday are real gaps.</p>
  </div>
  <div class="tl-detail" aria-live="polite">
    <div class="tl-detail__head"><h3 id="tl-day-title">${esc(sat.long)}</h3><span class="tl-detail__total" id="tl-total">1h 40m</span></div>
    <div class="tl-detail__stats">
      <div class="tl-stat"><span>Counted sessions</span><b id="tl-sessions">${sat.sessions}</b></div>
      <div class="tl-stat"><span>Quick looks</span><b id="tl-quick">${sat.quickLooks}</b></div>
      <div class="tl-stat"><span>Top game</span><b id="tl-top">${esc(sat.top)}</b></div>
    </div>
    <p id="tl-note">${esc(sat.note)}</p>
    <span class="tl-open" id="tl-open">Open play: 18m in an open session. Not counted yet.</span>
  </div>
</div>
<script type="application/json" id="timeline-data">${JSON.stringify(TIMELINE)}</script>`;
}

/* ---------------------------------------------------------------- */
/* Heatmap demo (transposed: hours as rows, weekdays as columns)     */
/* ---------------------------------------------------------------- */
function heatLevel(v) {
  if (v <= 0) return 0;
  return Math.max(1, Math.min(5, Math.ceil((v / HEATMAP.max) * 5)));
}

function heatBlock(start, end, peak) {
  const head = `<div class="hm-row" aria-hidden="true"><span class="hm-hour"></span>${DAY_SHORT.map((d) => `<span class="hm-head">${d}</span>`).join('')}</div>`;
  let rows = '';
  for (let h = start; h <= end; h++) {
    let cells = '';
    for (let d = 0; d < 7; d++) {
      const v = HEATMAP.grid[d][h];
      const isPeak = d === peak.d && h === peak.h;
      const label = `${DAYS_LONG[d]} ${HOUR_LABEL(h)}: ${v} ${v === 1 ? 'minute' : 'minutes'} over 8 weeks. Example data.`;
      cells += `<button type="button" class="hm-cell${isPeak ? ' is-active' : ''}" data-d="${d}" data-h="${h}" data-v="${v}" data-level="${heatLevel(v)}" tabindex="${isPeak ? '0' : '-1'}" aria-label="${att(label)}"></button>`;
    }
    rows += `<div class="hm-row"><span class="hm-hour">${HOUR_LABEL(h)}</span>${cells}</div>`;
  }
  return `<div class="hm-block"><div class="hm-block__title">${HOUR_LABEL(start)} – ${HOUR_LABEL(end + 1)}</div><div class="hm-grid">${head}${rows}</div></div>`;
}

export function heatmapDemo() {
  const peak = HEATMAP.peak;
  const maxWeek = Math.max(...EIGHT_WEEKS.map((w) => w.hours));
  const weeks = EIGHT_WEEKS.map((w) => `<div class="wk" title="${w.week}: ${w.hours} sample hours, ${w.activeDays} active days">
      <span class="wk__hrs">${w.hours.toFixed(1)}h</span>
      <span class="wk__track" aria-hidden="true"><span class="wk__fill" style="--h:${Math.round((w.hours / maxWeek) * 100)}%"></span></span>
      <span class="wk__label">${w.week}</span>
    </div>`).join('\n    ');
  return `<div id="heatmap-demo">
  <p class="small muted" style="margin-bottom:8px">Window: last 8 weeks · 25 Oct – 20 Dec 2026 · example data.</p>
  <div class="hm-blocks" data-chart="heatmap-demo">
    ${heatBlock(0, 11, peak)}
    ${heatBlock(12, 23, peak)}
  </div>
  <div class="hm-legend" aria-label="Colour legend: darker means more sample minutes">
    <span>Less</span>
    <span class="hm-legend__swatches" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
    <span>More</span>
    <span>·</span>
    <span>Each cell is one weekday and one hour, added up over 8 sample weeks.</span>
  </div>
  <div class="hm-detail" aria-live="polite" data-chart-numbers="heatmap-demo">
    <span class="hm-detail__slot" id="hm-slot">Saturday · 20:00</span>
    <span class="hm-detail__mins" id="hm-mins">54 min in this slot over 8 weeks</span>
    <span class="hm-detail__note" id="hm-note">Example data: 54 sample minutes across 8 weeks. Busiest slot: Saturday 20:00 with 54 min.</span>
  </div>
  <div class="hm-summary">
    <span class="tag tag--ghost">Busiest hour: 20:00</span>
    <span class="tag tag--ghost">Busiest day: Saturday</span>
    <span class="tag tag--ghost">Last 8 weeks</span>
    <span class="example-tag">Example data</span>
  </div>
  <div class="mt-16">
    <h3 style="font-size:1.0625rem;margin-bottom:8px">Eight weeks at a glance</h3>
    <div class="week-strip" role="img" data-chart="week-strip" aria-label="Example 8-week totals: 4.8, 3.2, 5.6, 4.1, 6.2, 3.8, 5.0 and 4.4 hours.">
    ${weeks}
    </div>
    <p class="small muted mt-8" data-chart-numbers="week-strip">Key numbers: 8 weeks · lowest ${Math.min(...EIGHT_WEEKS.map((w) => w.hours)).toFixed(1)} h · highest ${maxWeek.toFixed(1)} h. Example data.</p>
  </div>
</div>
<script type="application/json" id="heat-data">${JSON.stringify({ max: HEATMAP.max, peak })}</script>`;
}

/* ---------------------------------------------------------------- */
/* Site 4.4.0 text cards: the shape PULSE sends, drawn as text.      */
/* Dark panel, thin red left bar, drawn glyph before the heading,    */
/* label and value rows, one quiet footer line with source and the   */
/* Berlin time. Every value is fixed example data and says so.       */
/* ---------------------------------------------------------------- */
const TC_TIME = { iso: '2026-12-22T14:30:00+01:00', en: '22 Dec 2026, 14:30 Berlin', de: '22.12.2026, 14:30 Berlin' };

function tcFoot(lang, source) {
  return `<span>${esc(source)}</span><span aria-hidden="true">·</span><time datetime="${TC_TIME.iso}">${TC_TIME[lang]}</time>`;
}

export function textCard({ lang = 'en', glyph = 'beat', title, rows = [], note = '', records = null, button = '', source = '', sub = null }) {
  const de = lang === 'de';
  const src = source || (de ? 'Quelle: gezählte Sitzungen' : 'Source: counted sessions');
  const rowHtml = rows.map((r) => {
    const [k, v, opt] = r;
    const you = opt && opt.you;
    return `<div class="tc-row${you ? ' tc-row--you' : ''}"><span>${you ? `<em class="tc-you">${de ? 'Du' : 'You'}</em> ` : ''}${esc(k)}${you && opt.gap ? `<small class="tc-you-gap">${esc(opt.gap)}</small>` : ''}</span><b>${esc(v)}</b></div>`;
  }).join('\n      ');
  const recHtml = records ? `<div class="tc-sub">
      <div class="tc-subhead">${de ? 'Bestwerte' : 'Records'}</div>
      ${records.map(([k, v]) => `<div class="tc-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('\n      ')}
      ${button ? `<span class="tc-btn">${esc(button)}</span>` : ''}
    </div>` : '';
  const subHtml = sub ? `<div class="tc-sub">
      <div class="tc-subhead">${esc(sub.heading)}</div>
      ${sub.rows.map(([k, v]) => `<div class="tc-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('\n      ')}
      ${sub.button ? `<span class="tc-btn">${esc(sub.button)}</span>` : ''}
    </div>` : '';
  return `<article class="tc" aria-label="${esc(title)} ${de ? 'Beispiel-Textkarte' : 'example text card'}. ${de ? 'Beispieldaten' : 'Example data'}.">
    <div class="tc-head">
      <span class="tc-title">${glyphTag(glyph)}<span class="tc-name">${esc(title)}</span></span>
      <span class="tc-badge">${de ? 'Beispieldaten' : 'Example data'}</span>
    </div>
    ${rowHtml ? `<div class="tc-rows">
      ${rowHtml}
    </div>` : ''}
    ${note ? `<div class="tc-note">${esc(note)}</div>` : ''}
    ${recHtml}
    ${subHtml}
    <div class="tc-foot">${tcFoot(lang, src)}</div>
  </article>`;
}

const TC_REC_BUTTON = 'See all records';

export function tcPulse(lang = 'en') {
  const de = lang === 'de';
  return textCard({
    lang, glyph: 'beat', title: 'PULSE',
    rows: de ? [
      ['Pulse Score', '77 / 100'], ['Band', 'Sehr aktive Spielwoche'], ['Heute bisher', '1h 40m'], ['Aktuelle Serie', '12 Tage'], ['Wochenziel', '5h 00m von 8h 00m'],
    ] : [
      ['Pulse Score', '77 / 100'], ['Band', 'Very active play week'], ['Today so far', '1h 40m'], ['Current streak', '12 days'], ['Weekly goal', '5h 00m of 8h 00m'],
    ],
    records: de ? [['Bester Tag', '3h 10m'], ['Tage in Folge', '18 Tage']] : [['Best day', '3h 10m'], ['Days in a row', '18 days']],
    button: TC_REC_BUTTON,
  });
}

export function tcToday(lang = 'en') {
  const de = lang === 'de';
  return textCard({
    lang, glyph: 'arc', title: 'TODAY',
    rows: de ? [
      ['Heute gezählt', '1h 40m'], ['Sitzungen', '2'], ['Kurze Blicke', '1'], ['Top-Spiel', 'Harbor Builder'],
    ] : [
      ['Counted today', '1h 40m'], ['Sessions', '2'], ['Quick looks', '1'], ['Top game', 'Harbor Builder'],
    ],
    records: de ? [['Bester Tag', '3h 10m'], ['Tage in Folge', '18 Tage']] : [['Best day', '3h 10m'], ['Days in a row', '18 days']],
    button: TC_REC_BUTTON,
  });
}

export function tcRecords(lang = 'en') {
  const de = lang === 'de';
  return textCard({
    lang, glyph: 'peak', title: 'RECORDS',
    rows: de ? [
      ['Bester Tag', '3h 10m · 6. Dez 2026'], ['Tage in Folge', '18 Tage · 30. Nov 2026'], ['Beste Woche', '5h 00m · 1.–7. Dez 2026'], ['12-Monats-Bestwert', '3h 10m · 6. Dez 2026'],
    ] : [
      ['Best day', '3h 10m · 6 Dec 2026'], ['Days in a row', '18 days · 30 Nov 2026'], ['Best week', '5h 00m · 1–7 Dec 2026'], ['12 month best', '3h 10m · 6 Dec 2026'],
    ],
    note: de ? 'Eine neue Marke bleibt 7 Tage lang als neu markiert. Jeder Bestwert zeigt das Datum, an dem er aufgestellt wurde.' : 'A new mark stays marked new for 7 days. Each record shows the date it was set.',
  });
}

export function tcTimeline(lang = 'en') {
  const de = lang === 'de';
  return textCard({
    lang, glyph: 'rhythm', title: 'TIMELINE',
    rows: de ? [
      ['Montag', '48m'], ['Dienstag', '36m'], ['Mittwoch', '0m · Lücke'], ['Donnerstag', '1h 02m'], ['Freitag', '54m'], ['Samstag', '1h 40m'], ['Sonntag', '0m · Lücke'],
    ] : [
      ['Monday', '48m'], ['Tuesday', '36m'], ['Wednesday', '0m · gap'], ['Thursday', '1h 02m'], ['Friday', '54m'], ['Saturday', '1h 40m'], ['Sunday', '0m · gap'],
    ],
    note: de ? 'Letzte 7 Berliner Tage. Kurze Blicke bleiben getrennt; 18m offen sind noch nicht gezählt.' : 'Last 7 Berlin days. Quick looks stay separate; 18m open is not counted yet.',
  });
}

export function tcHeatmap(lang = 'en') {
  const de = lang === 'de';
  return textCard({
    lang, glyph: 'dusk', title: 'HEATMAP',
    rows: de ? [
      ['Fenster', 'letzte 8 Wochen'], ['Aktivste Stunde', '20:00'], ['Aktivster Wochentag', 'Samstag'], ['Aktivster Zeitraum', '54 min'],
    ] : [
      ['Window', 'last 8 weeks'], ['Busiest hour', '20:00'], ['Busiest weekday', 'Saturday'], ['Busiest slot', '54 min'],
    ],
    note: de ? '25. Okt – 20. Dez 2026. Unter 3 Sitzungen sagt PULSE, dass die Daten noch dünn sind.' : '25 Oct – 20 Dec 2026. Under 3 sessions PULSE says the data is still thin.',
  });
}

export function tcRadar(lang = 'en') {
  const de = lang === 'de';
  return textCard({
    lang, glyph: 'radar', title: 'RADAR',
    rows: de ? [
      ['Vorschlag 1', 'Tidepool Tactics · neu für dich'], ['Passt zu', 'Harbor Builder · 50m'], ['Vorschlag 2', 'Emberkeep · neu für dich'], ['Passt zu', 'Skyforge Tycoon · gleiche Tags'],
    ] : [
      ['Pick 1', 'Tidepool Tactics · new to you'], ['Match', 'Harbor Builder · 50m'], ['Pick 2', 'Emberkeep · new to you'], ['Match', 'Skyforge Tycoon · shared tags'],
    ],
    note: de ? 'Methode: öffentliche Roblox-Listen, verglichen mit deinen gespielten Spielen.' : 'Method: public Roblox lists compared with your played games.',
    source: de ? 'Quelle: öffentliche Roblox-Listen' : 'Source: public Roblox lists',
  });
}

export function tcAsk(lang = 'en') {
  const de = lang === 'de';
  return textCard({
    lang, glyph: 'seal', title: 'ASK',
    rows: de ? [
      ['Frage', 'Wie sieht meine Woche aus?'], ['Bester Tag', 'Samstag · 1h 40m'], ['Top-Spiel', 'Harbor Builder'], ['Pulse Score', '77 / 100'],
    ] : [
      ['Question', 'What does my week look like?'], ['Best day', 'Saturday · 1h 40m'], ['Top game', 'Harbor Builder'], ['Pulse Score', '77 / 100'],
    ],
    note: de ? 'Privater Chat. Antworten nur aus deinen verfolgten Fakten; eine einfache Datenantwort, wenn keine KI-Antwort kommt.' : 'Private chat. Answers only from your tracked facts; a plain data answer when no AI reply arrives.',
    source: de ? 'Quelle: deine verfolgten Fakten' : 'Source: your tracked facts',
  });
}

export function tcProfile(lang = 'en') {
  const de = lang === 'de';
  return textCard({
    lang, glyph: 'stamp', title: 'PROFILE',
    rows: de ? [
      ['Spieler', 'ExamplePlayer'], ['Level', '18'], ['Top-Spiel', 'Harbor Builder'], ['Pulse Score', '77 / 100'], ['Abzeichen', '3 von 24'],
    ] : [
      ['Player', 'ExamplePlayer'], ['Level', '18'], ['Top game', 'Harbor Builder'], ['Pulse Score', '77 / 100'], ['Badges', '3 of 24'],
    ],
  });
}

/* Site 4.5.0: the weekly friend board, as one labelled example text card.  */
/* Dark panel, thin red left bar, drawn glyph, label and value rows, the   */
/* marked own row with its gap, week start and reset time, one footer.     */
export function tcWeeklyBoard(lang = 'en') {
  const de = lang === 'de';
  const rows = de ? [
    ['1 · NovaSkies', '8h 20m'],
    ['2 · Parkour Crow', '7h 05m'],
    ['3 · Beispiel-Freund A', '6h 10m'],
    ['4 · MintCurrent', '5h 20m'],
    ['5 · ExamplePlayer', '4h 15m', { you: true, gap: '1h 05m hinter MintCurrent' }],
    ['6 · Beispiel-Freund B', '3h 50m'],
    ['7 · SoftStatic', '3h 20m'],
    ['8 · Beispiel-Freund C', '2h 45m'],
    ['9 · LumenFox', '2h 10m'],
    ['10 · Beispiel-Freund D', '1h 30m'],
  ] : [
    ['1 · NovaSkies', '8h 20m'],
    ['2 · Parkour Crow', '7h 05m'],
    ['3 · Example friend A', '6h 10m'],
    ['4 · MintCurrent', '5h 20m'],
    ['5 · ExamplePlayer', '4h 15m', { you: true, gap: '1h 05m behind MintCurrent' }],
    ['6 · Example friend B', '3h 50m'],
    ['7 · SoftStatic', '3h 20m'],
    ['8 · Example friend C', '2h 45m'],
    ['9 · LumenFox', '2h 10m'],
    ['10 · Example friend D', '1h 30m'],
  ];
  return textCard({
    lang, glyph: 'trio', title: de ? 'WÖCHENTLICHES FREUNDES-BOARD' : 'WEEKLY FRIEND BOARD',
    rows,
    note: de
      ? 'Ränge 1–10 von 18 · 4 über und 5 unter dir, danach das ganze Board.'
      : 'Ranks 1–10 of 18 · 4 above and 5 below you, then the full board.',
    sub: {
      heading: de ? 'Diese Woche · Spielzeit' : 'This week · play time',
      rows: de ? [
        ['Wochenstart', 'Mo 21.12.2026, 00:00 Berlin'],
        ['Zurücksetzen', 'Mo 28.12.2026, 00:00 Berlin'],
        ['Vergangen', '1d 14h'],
        ['Verbleibend', '5d 10h'],
      ] : [
        ['Week starts', 'Mon 21 Dec 2026, 00:00 Berlin'],
        ['Reset', 'Mon 28 Dec 2026, 00:00 Berlin'],
        ['Elapsed', '1d 14h'],
        ['Remaining', '5d 10h'],
      ],
      button: de ? 'Ganzes Board' : 'Full board',
    },
    source: de ? 'Quelle: geteilte Statistiken' : 'Source: shared stats',
  });
}

/* Site 4.6.0: a DM reply, as one labelled example text card at 390 px.    */
/* Dark panel, thin red left bar, drawn glyph before the heading, rows and */
/* one footer line. Example data only.                                      */
export function tcDmCard(lang = 'en') {
  const de = lang === 'de';
  return textCard({
    lang, glyph: 'gate', title: de ? 'PULSE · DIREKTNACHRICHT' : 'PULSE · DIRECT MESSAGE',
    rows: de ? [
      ['Befehl', '/today'],
      ['Heute', '1h 40m'],
      ['Sitzungen', '4'],
      ['Top-Spiel', 'Harbor Builder'],
    ] : [
      ['Command', '/today'],
      ['Today', '1h 40m'],
      ['Sessions', '4'],
      ['Top game', 'Harbor Builder'],
    ],
    note: de
      ? 'Antwort in deiner DM: nur du siehst diese Karte. Kein Server und kein Admin nötig.'
      : 'Reply in your DM: only you see this card. No server and no admin needed.',
    sub: {
      heading: de ? 'Wo es funktioniert' : 'Where it works',
      rows: de ? [
        ['Bot-DM', 'Ja'],
        ['Gruppen-DM', 'Ja'],
        ['Jeder Server', 'Ja'],
        ['Sprache', 'Gespeicherte Sprache, sonst Englisch'],
      ] : [
        ['Bot DM', 'Yes'],
        ['Group DM', 'Yes'],
        ['Any server', 'Yes'],
        ['Language', 'Saved language, else English'],
      ],
      button: de ? 'Befehl /today' : 'Command /today',
    },
    source: de ? 'Beispieldaten · Gezeichnete Karte, nicht klickbar' : 'Example data · Drawn card, not clickable',
  });
}

/* Site 4.8.4: plain game names, as one labelled example text card.     */
/* Dark red card, drawn glyph, no image and no emoji. The bracket tag   */
/* sits on its own small line below the clean title, never in the title. */
export function tcPlainNames(lang = 'en') {
  const de = lang === 'de';
  const cases = de ? [
    { id: 'tag', label: 'Fall 1 · Klammer-Tag', raw: '[UPDATE] Tower Defense Simulator', name: 'Tower Defense Simulator', tag: '[UPDATE]', note: 'Klarer Name im Titel. Das Klammer-Tag steht klein in einer eigenen Zeile.' },
    { id: 'rename', label: 'Fall 2 · Umbenennung, gleiche ID', raw: '[UPDATE] Harbor Builders', name: 'Harbor Builder', tag: '[UPDATE]', note: 'Dasselbe Spiel, gleiche ID. Der Kernname bleibt; nie ein Alarm, nie neu.', history: 'Umbenennungsverlauf: Harbor Builder → [UPDATE] Harbor Builders · gleiche Spiel-ID' },
  ] : [
    { id: 'tag', label: 'Case 1 · bracket tag', raw: '[UPDATE] Tower Defense Simulator', name: 'Tower Defense Simulator', tag: '[UPDATE]', note: 'Clean name in the title. The bracket tag sits small on its own line.' },
    { id: 'rename', label: 'Case 2 · rename, same id', raw: '[UPDATE] Harbor Builders', name: 'Harbor Builder', tag: '[UPDATE]', note: 'Same game, same id. Core name stays; never an alert, never new.', history: 'Rename history: Harbor Builder → [UPDATE] Harbor Builders · same game id' },
  ];
  const body = cases.map((c) => `<div class="tc-plain-item" data-plain-case="${c.id}">
      <div class="tc-plain-case"><span>${esc(c.label)}</span><code>${esc(c.raw)}</code></div>
      <div class="tc-plain-name">${esc(c.name)}</div>
      <small class="tc-plain-tag">${esc(c.tag)}</small>
      <p class="tc-plain-note">${esc(c.note)}</p>
      ${c.history ? `<p class="tc-plain-history">${esc(c.history)}</p>` : ''}
    </div>`).join('\n    ');
  return `<article class="tc tc-plain" data-plain-example aria-label="${de ? 'Beispiel-Textkarte für klare Spielnamen' : 'Plain game names example text card'}. ${de ? 'Beispieldaten' : 'Example data'}.">
    <div class="tc-head">
      <span class="tc-title">${glyphTag('radar')}<span class="tc-name">${de ? 'KLARE SPIELNAMEN' : 'PLAIN GAME NAMES'}</span></span>
      <span class="tc-badge">${de ? 'Beispieldaten' : 'Example data'}</span>
    </div>
    <div class="tc-plain-rows">
    ${body}
    </div>
    <div class="tc-foot"><span>${de ? 'Beispieldaten · Gezeichnete Karte, nicht klickbar' : 'Example data · Drawn card, not clickable'}</span><span aria-hidden="true">·</span><time datetime="2026-12-23T14:30:00+01:00">${de ? '23.12.2026, 14:30 Berlin' : '23 Dec 2026, 14:30 Berlin'}</time></div>
  </article>`;
}

/* Site 4.8.5: freshness line, stale word and chart break, as one labelled example text card. */
/* Dark red card, drawn glyph, no image and no emoji. The chart gap is a dashed */
/* break marked no data, never a zero point or a zero bar. */
export function tcChartsFreshness(lang = 'en') {
  const de = lang === 'de';
  const rows = de ? [
    { id: 'fresh', label: 'Frisch · 4 Min.', text: 'vor 4 Min. gelesen · 5 von 5 Listen' },
    { id: 'stale', label: 'Veraltet · 24 Min.', text: 'vor 24 Min. gelesen · 5 von 5 Listen', stale: 'veraltet' },
    { id: 'short', label: 'Kurze Runde', text: 'vor 4 Min. gelesen · 3 von 5 Listen gelesen' },
    { id: 'missing', label: 'Feld fehlt', text: 'Noch keine Daten' },
  ] : [
    { id: 'fresh', label: 'Fresh · 4 min', text: 'read 4 min ago · 5 of 5 lists' },
    { id: 'stale', label: 'Stale · 24 min', text: 'read 24 min ago · 5 of 5 lists', stale: 'stale' },
    { id: 'short', label: 'Short round', text: 'read 4 min ago · 3 of 5 lists read' },
    { id: 'missing', label: 'Field missing', text: 'no data yet' },
  ];
  const rowHtml = rows.map((r) => `<div class="tc-fresh-row" data-fresh-case="${r.id}">
        <span class="tc-fresh-k">${esc(r.label)}</span>
        <span class="tc-fresh-v" data-fresh-example-text="${r.id}">${esc(r.text)}${r.stale ? ` · <span class="tc-fresh-stale">${esc(r.stale)}</span>` : ''}</span>
      </div>`).join('\n      ');
  return `<article class="tc tc-fresh" data-fresh-example aria-label="${de ? 'Beispiel-Textkarte für die Frische-Zeile' : 'Freshness line example text card'}. ${de ? 'Beispieldaten' : 'Example data'}.">
    <div class="tc-head">
      <span class="tc-title">${glyphTag('radar')}<span class="tc-name">${de ? 'FRISCHE-ZEILE' : 'FRESHNESS LINE'}</span></span>
      <span class="tc-badge">${de ? 'Beispieldaten' : 'Example data'}</span>
    </div>
    <div class="tc-fresh-rows">
      ${rowHtml}
    </div>
    <div class="tc-fresh-chart" data-fresh-break role="img" aria-label="${de ? 'Beispiel-Chart: eine Linie mit einer gestrichelten Lücke, markiert mit keine Daten. Kein Null-Punkt.' : 'Example chart: one line with a dashed gap, marked no data. No zero point.'}">
      <svg viewBox="0 0 320 92" preserveAspectRatio="none" focusable="false" aria-hidden="true">
        <line class="tc-fresh-axis" x1="8" y1="80" x2="312" y2="80" fill="none" stroke="currentColor" stroke-width="1"/>
        <path class="tc-fresh-line" d="M8 70 L40 62 L72 66 L104 50 L132 56" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="tc-fresh-break-line" d="M132 56 L152 50 L172 47" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 6"/>
        <path class="tc-fresh-line" d="M172 47 L204 36 L236 42 L268 26 L312 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <text class="tc-fresh-gap-text" x="152" y="18" text-anchor="middle" fill="currentColor">${de ? 'keine Daten' : 'no data'}</text>
      </svg>
      <p class="tc-fresh-note" data-fresh-gap>${de ? 'Gestrichelte Lücke: ein fehlender Punkt ist ein Bruch in der Linie, nie eine Null.' : 'Dashed gap: a missing point is a break in the line, never a zero.'}</p>
    </div>
    <div class="tc-foot"><span>${de ? 'Beispieldaten · Gezeichnete Karte, nicht klickbar · Zeitzone Europe/Berlin' : 'Example data · Drawn card, not clickable · Time zone Europe/Berlin'}</span><span aria-hidden="true">·</span><time datetime="2026-12-23T16:06:00+01:00">${de ? '23.12.2026, 16:06 Berlin' : '23 Dec 2026, 16:06 Berlin'}</time></div>
  </article>`;
}

export const TC_SAMPLES = [
  { id: 'pulse', path: '/pulse', html: { en: tcPulse('en'), de: tcPulse('de') } },
  { id: 'today', path: '/today', html: { en: tcToday('en'), de: tcToday('de') } },
  { id: 'records', path: '/records', html: { en: tcRecords('en'), de: tcRecords('de') } },
  { id: 'timeline', path: '/timeline', html: { en: tcTimeline('en'), de: tcTimeline('de') } },
  { id: 'heatmap', path: '/heatmap', html: { en: tcHeatmap('en'), de: tcHeatmap('de') } },
  { id: 'radar', path: '/radar', html: { en: tcRadar('en'), de: tcRadar('de') } },
  { id: 'ask', path: '/ask', html: { en: tcAsk('en'), de: tcAsk('de') } },
  { id: 'profile', path: '/profile', html: { en: tcProfile('en'), de: tcProfile('de') } },
];

/* Each example at phone width (max 390 px), in the site's own style. */
export function textCardRing(lang = 'en') {
  const de = lang === 'de';
  return `<div class="tc-390-grid" aria-label="${de ? 'Textkarten-Beispiele bei 390 px, alle Beispieldaten' : 'Text card examples at 390 px, all example data'}">
    ${TC_SAMPLES.map((s) => `<div class="tc-phone" data-tc-sample="${s.id}">${de ? s.html.de : s.html.en}</div>`).join('\n    ')}
  </div>`;
}
