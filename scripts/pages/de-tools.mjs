/* PULSE site v2.6 (bot 2.4.0): German twins of the playground and discover pages.
   Faithful German translations of scripts/pages/playground.mjs with the same ids, data attributes,
   classes and JSON payloads so assets/js/demos.js keeps working. Every number, name, avatar and card
   is made-up example data and is labelled "Beispieldaten" on the page.
   The live profile preview mock carries the honesty line at its bottom (same English line as EN). */
import { EXAMPLE, TIMELINE, HEATMAP, EIGHT_WEEKS, PROFILE_DEFAULT, ACHIEVEMENTS, QUIZ, WRAPPED, RADAR_PICKS, BOT_FACTS } from '../data.mjs';
import { DE_PAGES } from '../data.mjs';
import { esc, att, layout, pageHero, crumbs, linkArrow, chip, chips, ctaSection, DE_CHROME } from '../ui.mjs';
import {
  gCardPulse, gCardTimeline, gCardRecords, gCardAchievements, gCardGoals, gCardStreak, gCardRadar,
} from '../cards.mjs';
import { gCardProfileHero, gCardCollection, gCardFriends, gCardMyData, gCardHistory } from '../cards2.mjs';
import { gActions } from '../cards3.mjs';

const metaFor = (key) => DE_PAGES.find((p) => p.key === key);
const HONESTY = 'PULSE cannot see your Roblox password, inventory, Robux, trades or private messages.';
const DE_DAY_SHORT = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const DE_DAYS_LONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];

/* Localized copy for the shared fixed example data. */
const TIMELINE_DE = [
  { day: 'Mon', long: 'Montag', minutes: 48, sessions: 2, quickLooks: 1, top: 'Harbor Builder', open: 0, note: '32m Harbor Builder + 16m Skyforge Tycoon.' },
  { day: 'Tue', long: 'Dienstag', minutes: 36, sessions: 1, quickLooks: 0, top: 'Neon Obby Rush', open: 0, note: 'Eine gezählte Sitzung von 36m.' },
  { day: 'Wed', long: 'Mittwoch', minutes: 0, sessions: 0, quickLooks: 0, top: 'Kein Spiel', open: 0, note: 'Eine Lücke. Lücken bleiben in PULSE Lücken.' },
  { day: 'Thu', long: 'Donnerstag', minutes: 62, sessions: 2, quickLooks: 2, top: 'Skyforge Tycoon', open: 0, note: '40m Skyforge Tycoon + 22m Mythic Rng.' },
  { day: 'Fri', long: 'Freitag', minutes: 54, sessions: 1, quickLooks: 0, top: 'Harbor Builder', open: 0, note: 'Eine gezählte Sitzung von 54m.' },
  { day: 'Sat', long: 'Samstag', minutes: 100, sessions: 2, quickLooks: 1, top: 'Harbor Builder', open: 18, note: '64m Harbor Builder + 36m Pixel Kitchen. Ein 18m offenes Spiel ist noch nicht gezählt.' },
  { day: 'Sun', long: 'Sonntag', minutes: 0, sessions: 0, quickLooks: 0, top: 'Kein Spiel', open: 0, note: 'Bisher eine Lücke. Eine Sitzung später heute kann noch zählen.' },
];

const BANNERS_DE = ['Mitternachts-Mesh', 'Blaupausen-Raster', 'Deko-Fächer'];

const QUIZ_DE = {
  questions: [
    {
      id: 'q1', text: 'Wann öffnest du normalerweise Roblox?',
      options: [
        { text: 'Kurz 15 Minuten, wenn ich eine Pause habe', type: 'hopper' },
        { text: 'Ein geplanter Abendblock', type: 'builder' },
        { text: 'Das ganze Wochenende, dann Montag kaum', type: 'marathoner' },
      ],
    },
    {
      id: 'q2', text: 'Deine Spieleliste sieht am ehesten so aus ...',
      options: [
        { text: 'Ein Hauptspiel, tief gespielt', type: 'builder' },
        { text: 'Jede Woche ein neues Spiel', type: 'hopper' },
        { text: 'Jede Woche ein neues Spiel, aber in langen Abendblöcken', type: 'marathoner' },
      ],
    },
    {
      id: 'q3', text: 'Eine gute Sitzung endet, wenn ...',
      options: [
        { text: 'Ich ein selbst gesetztes Ziel erreiche', type: 'builder' },
        { text: 'Ich etwas Neues ausprobiert habe', type: 'hopper' },
        { text: 'Die Uhr drei Stunden sagt', type: 'marathoner' },
      ],
    },
  ],
  results: {
    builder: { title: 'Der ruhige Baumeister', tag: 'Fokussiert · beständig', text: 'Du magst eine Welt, einen Plan und stetigen Fortschritt. In PULSE würde sich das als lange Sitzungen in wenigen Spielen und ein starker Beständigkeitsbalken zeigen.' },
    hopper: { title: 'Der neugierige Springer', tag: 'Vielfalt · kurze Blicke', text: 'Du jagst frische Karten und schnelle Erfolge. PULSE würde einen vollen Vielfaltsbalken zeigen, mehr verschiedene Spiele und viele Neu-für-dich-Tipps im Radar.' },
    marathoner: { title: 'Der Wochenend-Marathonläufer', tag: 'Große Blöcke · beste Tage', text: 'Du sparst dein Spiel für lange Blöcke auf. PULSE würde an deinen besten Tagen höhere Balken zeigen und einen zeitlastigen Score, sobald diese Sitzungen beendet sind.' },
    allrounder: { title: 'Der Allrounder', tag: 'Eine Mischung aus allem', text: 'Du mischst fokussierte Sitzungen, neue Spiele und große Tage. PULSE bräuchte ein paar Wochen echte gezählte Sitzungen, um dein Muster zu benennen.' },
  },
};

const GLOSSARY_DE = [
  ['Kurzer Blick', 'Ein Roblox-Besuch unter 2 Minuten. Er wird getrennt gezählt, nie als Spielzeit.'],
  ['Gezählte Sitzung', 'Eine beendete Sitzung von 2 Minuten oder mehr, geschlossen beim letzten Mal, als der Spieler im Spiel gesehen wurde.'],
  ['Pulse Score', 'Ein Wert von 0 bis 100 für Spielgewohnheiten: 50 Punkte für Zeit, 30 für Beständigkeit, 20 für Vielfalt, begrenzt und gerundet.'],
  ['Serie', 'Tage in Folge mit mindestens einer gezählten Sitzung. Heute zählt, und gestern hält sie am Leben, bis heute endet.'],
  ['Beispieldaten', 'Feste Beispielzahlen, die für diese Seite gemacht wurden. Sie sind kein echtes Roblox-Konto und keine Live-Zahlen von Roblox.'],
];

const ASK_QA_DE = [
  { q: 'Wie sieht meine Woche aus?', a: 'Du hast in dieser Beispielwoche 5h 00m an 5 aktiven Tagen gezählt. Samstag war dein bester Tag mit 1h 40m, und Harbor Builder war dein Top-Spiel. Dein Pulse Score ist 77: sehr aktiv.' },
  { q: 'Habe ich die letzte Woche geschlagen?', a: 'Diese Beispielwoche hat 5h 00m gezählte Spielzeit. Die Beispielwoche davor hatte 4h 10m, das sind +50 Minuten. Nur beendete Sitzungen von 2 Minuten oder mehr zählen.' },
  { q: 'Wann spiele ich normalerweise?', a: 'In diesem Beispiel ist dein stärkstes Fenster der Samstagabend. Die vollste einzelne Stunde ist 20:00, danach folgen Werktagabende nach 18:00.' },
  { q: 'Wie läuft meine Serie?', a: 'Deine aktuelle Beispielserie sind 12 Tage. Die beste Serie in den Beispieldaten sind 18 Tage, und heute kann noch zählen.' },
  { q: 'Wie ist meine Vielfalt?', a: 'Du hast in dieser Beispielwoche 5 verschiedene Spiele gespielt. Das füllt den Vielfaltsteil des Pulse Score: 20 von 20 Punkten.' },
  { q: 'Welches Spiel sollte ich als Nächstes probieren?', a: 'Aus den Beispiel-Radar-Tipps passt Tidepool Tactics am besten zu deiner Samstag-Sitzungslänge. Es ist als neu für dich markiert und würde kein gespieltes Spiel wiederholen.' },
];

const RADAR_REASONS_DE = [
  'Strategie-Tempo passt zu deinen 40–60-Minuten-Samstagssitzungen.',
  'Nächster Genre-Nachbar zu deinem zweithäufigsten Beispielspiel.',
  'Tipp für kurze Runden bei einem 36-Minuten-Besuch unter der Woche.',
];

/* ---------------------------------------------------------------- */
/* Wrapped sample (German)                                           */
/* ---------------------------------------------------------------- */
function wrappedSampleDe() {
  const hours = Math.floor(WRAPPED.minutes / 60), mins = WRAPPED.minutes % 60;
  const topH = Math.floor(WRAPPED.topGameMin / 60), topM = WRAPPED.topGameMin % 60;
  return `<article class="wrapped-card holo" aria-label="Beispiel-PULSE-Wrapped-Karte, live seit 2.1.0, Beispieldaten">
  <div class="wrapped-top"><span class="wrapped-kicker">Wrapped · Beispielmonat</span><span class="tag">Live seit 2.1.0 · Beispiel</span></div>
  <div class="wrapped-big">${hours}h ${String(mins).padStart(2, '0')}m</div>
  <p class="wrapped-sub">gezählt in diesem Beispielmonat. Top-Spiel: ${esc(WRAPPED.topGame)}, ${topH}h ${String(topM).padStart(2, '0')}m. Nur aus beendeten gezählten Sitzungen der Beispieldaten gebaut, nie aus Vorhersagen.</p>
  <div class="wrapped-grid">
    <div class="wrapped-stat"><span>Top-Spiel</span><b>${esc(WRAPPED.topGame)} · ${topH}h ${String(topM).padStart(2, '0')}m</b></div>
    <div class="wrapped-stat"><span>Beste Serie</span><b>${WRAPPED.bestStreak} Tage</b></div>
    <div class="wrapped-stat"><span>Bester Tag</span><b>Sa · 3h 10m</b></div>
    <div class="wrapped-stat"><span>Stärkste Stunde</span><b>${esc(WRAPPED.topHour)}</b></div>
    <div class="wrapped-stat"><span>Neue Spiele probiert</span><b>${WRAPPED.newGames}</b></div>
    <div class="wrapped-stat"><span>Score-Änderung</span><b>${esc(WRAPPED.scoreChange)} Punkte</b></div>
  </div>
  <div class="wrapped-foot"><span class="example-tag">Beispieldaten</span><span class="small muted">Fester Beispielmonat · Wrapped ist live in Bot 2.1.0</span></div>
</article>`;
}

/* ---------------------------------------------------------------- */
/* Profile builder (German; the live preview is a profile card mock) */
/* ---------------------------------------------------------------- */
function profileBuilderDe() {
  const gameOptions = (selected) => EXAMPLE.gamesList.map((g) => `<option value="${att(g)}"${g === selected ? ' selected' : ''}>${esc(g)}</option>`).join('');
  const bannerOpts = [['mesh', 'var(--accent-bright)'], ['grid', 'var(--accent-bright)'], ['deco', 'var(--fg-2)']];
  const defaultBadges = new Set(PROFILE_DEFAULT.badges);
  const data = { achievements: ACHIEVEMENTS.map((a) => ({ id: a.id, name: a.nameDe || a.name })) };
  return `<div class="profile-builder">
  <form class="builder-form" id="pb-form" novalidate aria-describedby="pb-form-note">
    <div class="field">
      <div class="field__top"><label for="pb-name">Anzeigename</label><span class="field__count">Nur Beispielwerte</span></div>
      <input id="pb-name" type="text" maxlength="20" value="${att(PROFILE_DEFAULT.name)}" autocomplete="off" spellcheck="false">
    </div>
    <div class="field">
      <div class="field__top"><label for="pb-bio">Kurze Bio</label><span class="field__count" id="pb-bio-count">0 / 150</span></div>
      <textarea id="pb-bio" rows="2" maxlength="150">Abend-Baumeister. Meist Tycoons, manchmal ein schnelles Obby.</textarea>
    </div>
    <fieldset class="field" style="border:0;padding:0;margin:0;min-width:0">
      <legend class="field-label" style="padding:0;margin-bottom:6px">Banner-Stil</legend>
      <div class="swatch-row">
        ${['mesh', 'grid', 'deco'].map((id, i) => `<span class="swatch"><input type="radio" id="pb-banner-${id}" name="pb-banner" value="${id}"${id === PROFILE_DEFAULT.banner ? ' checked' : ''}><label for="pb-banner-${id}" style="--sw:${bannerOpts[i][1]}">${esc(BANNERS_DE[i])}</label></span>`).join('\n        ')}
      </div>
    </fieldset>
    <fieldset class="field" style="border:0;padding:0;margin:0;min-width:0">
      <legend class="field-label" style="padding:0;margin-bottom:6px">Abzeichen anzeigen</legend>
      <div class="badge-picker">
        ${ACHIEVEMENTS.map((a) => `<span class="badge-check"><input type="checkbox" id="pb-badge-${a.id}" name="pb-badge" value="${a.id}"${defaultBadges.has(a.id) ? ' checked' : ''}><label for="pb-badge-${a.id}">${esc(a.nameDe || a.name)}</label></span>`).join('\n        ')}
      </div>
    </fieldset>
    <fieldset class="field" style="border:0;padding:0;margin:0;min-width:0">
      <legend class="field-label" style="padding:0;margin-bottom:6px">Top-3-Spiele · Beispieltitel</legend>
      <div class="select-row">
        ${[1, 2, 3].map((n) => `<div><label class="mini-label" for="pb-game-${n}">Spiel 0${n}</label><select id="pb-game-${n}">${gameOptions(PROFILE_DEFAULT.games[n - 1])}</select></div>`).join('\n        ')}
      </div>
    </fieldset>
    <p class="small muted" id="pb-form-note">Nichts wird gespeichert, gesendet oder abgelegt. Lade die Seite neu und das Beispiel ist wieder da. Doppelte Spiele werden in der Vorschau übersprungen.</p>
    <div class="builder-actions">
      <button type="button" class="btn btn--ghost btn--sm" id="pb-reset">Beispiel zurücksetzen</button>
      <button type="button" class="btn btn--primary btn--sm" id="pb-copy">Beispielprofil kopieren</button>
    </div>
    <p class="builder-status" id="pb-status" role="status" aria-live="polite"></p>
  </form>
  <div class="profile-stage">
    <div class="profile-stage__label"><span class="eyebrow">Live-Vorschau</span><span class="example-tag">Beispieldaten</span></div>
    <div class="profile-frame">
      <span class="deco-corner deco-corner--tl" aria-hidden="true"></span><span class="deco-corner deco-corner--tr" aria-hidden="true"></span><span class="deco-corner deco-corner--bl" aria-hidden="true"></span><span class="deco-corner deco-corner--br" aria-hidden="true"></span>
      <div class="profile-card">
        <div class="profile-banner" id="pv-banner" data-banner="${att(PROFILE_DEFAULT.banner)}"></div>
        <div class="profile-card__body">
          <div class="profile-avatar" id="pv-initial" aria-hidden="true">${esc(PROFILE_DEFAULT.name[0])}</div>
          <h3 class="profile-name" id="pv-name">${esc(PROFILE_DEFAULT.name)}</h3>
          <div class="profile-sub"><span>Level 18 · Beispiel</span><span class="tag tag--ghost">Builder-Beispiel</span></div>
          <p class="profile-bio" id="pv-bio">Abend-Baumeister. Meist Tycoons, manchmal ein schnelles Obby.</p>
          <div class="profile-level" aria-hidden="true"><div class="profile-level__top"><span>Beispiel-Levelfortschritt</span><span>68%</span></div><div class="profile-level__bar"><span></span></div></div>
          <div class="profile-games" id="pv-games"></div>
          <div class="profile-badges" id="pv-badges"></div>
          <p class="honesty-line">${HONESTY}</p>
        </div>
      </div>
    </div>
    <p class="profile-preview-note"><b>Beispieldaten.</b> Dieses Builder-Beispiel nutzt den Art-déco-Rahmen aus dem Stilsatz der Seite, keinen Screenshot der Bot-Karte. Die echte /profile-Karte wird auf der <a href="/de/profile">Profilseite</a> gezeichnet. Feste Beispielabzeichen kommen aus dem Pulse-Core-Katalog. Auf der Seite gibt es keinen Live-Status: PULSE zeigt nie den Live-Roblox-Status oder Spielverlauf einer anderen Person.</p>
  </div>
</div>
<script type="application/json" id="profile-data">${JSON.stringify(data)}</script>`;
}

/* ---------------------------------------------------------------- */
/* Quiz (German copy, same ids and JSON shape)                       */
/* ---------------------------------------------------------------- */
function quizDe() {
  return `<form class="quiz-panel" id="quiz-form" novalidate aria-describedby="quiz-note">
  <div class="tag-row" style="justify-content:space-between;margin-bottom:16px"><span class="eyebrow">Drei Fragen</span><span class="example-tag">Beispiel · nichts wird gesendet</span></div>
  ${QUIZ_DE.questions.map((q, i) => `<fieldset class="quiz-q">
    <legend><span>0${i + 1}</span>${esc(q.text)}</legend>
    ${q.options.map((o) => `<label class="quiz-opt"><input type="radio" name="${q.id}" value="${o.type}"><span>${esc(o.text)}</span></label>`).join('\n    ')}
  </fieldset>`).join('\n  ')}
  <p class="small muted" id="quiz-note" style="margin-bottom:10px">PULSE ordnet Spieler nie per Quiz ein. Das ist ein leichter Zeitvertreib: Deine Antworten wählen einen von vier Beispiel-Spielstilen, und das Ergebnis sagt, was PULSE wirklich wissen müsste.</p>
  <p class="quiz-error" id="quiz-error" role="alert" hidden></p>
  <div class="quiz-actions">
    <button type="submit" class="btn btn--primary">Beispieltyp zeigen <span class="arr" aria-hidden="true">→</span></button>
    <button type="reset" class="btn btn--ghost" id="quiz-reset">Quiz zurücksetzen</button>
  </div>
  <div class="quiz-result" id="quiz-result" aria-live="polite" hidden>
    <span class="quiz-result__tag" id="quiz-tag"></span>
    <h3 id="quiz-title"></h3>
    <p id="quiz-text"></p>
    <p class="quiz-result__knows" id="quiz-knows"></p>
  </div>
</form>
<script type="application/json" id="quiz-data">${JSON.stringify(QUIZ_DE)}</script>`;
}

/* ---------------------------------------------------------------- */
/* Timeline demo (German; same markup, ids, data attributes)         */
/* ---------------------------------------------------------------- */
function timelineDemoDe() {
  const max = Math.max(...TIMELINE_DE.map((t) => t.minutes), 1);
  const buttons = TIMELINE_DE.map((t, i) => {
    const h = Math.max(5, Math.round((t.minutes / max) * 100));
    const val = t.minutes ? (t.minutes >= 60 ? Math.floor(t.minutes / 60) + 'h ' + String(t.minutes % 60).padStart(2, '0') : t.minutes + 'm') : '0m';
    return `<button type="button" class="tl-day" data-index="${i}" aria-pressed="${i === 5 ? 'true' : 'false'}"${t.minutes === 0 ? ' data-zero="true"' : ''} style="--h:${h}%;--i:${i}" aria-label="${esc(t.long)}: ${val}, ${t.sessions} gezählte Sitzungen, ${t.quickLooks} kurze Blicke. Beispieldaten.">
      <span class="tl-day__val">${val}</span>
      <span class="tl-day__track" aria-hidden="true"><span class="tl-day__fill"></span></span>
      <span class="tl-day__label">${DE_DAY_SHORT[i]}</span>
    </button>`;
  }).join('\n    ');
  const sat = TIMELINE_DE[5];
  return `<div class="demo-grid">
  <div>
    <p class="small muted" style="margin-bottom:8px" data-chart-numbers="timeline-demo">Fenster: letzte 7 Tage · Durchschnitt pro Tag: letzte 7 Tage 43 min · letzte 28 Tage 41 min. Beispieldaten.</p>
    <div class="tl-chart reveal" id="tl-chart" role="group" data-chart="timeline-demo" aria-label="Beispiel-Diagramm der gezählten Spielzeit der letzten 7 Tage. Wähle einen Tag für die Details.">
    ${buttons}
    </div>
    <p class="small muted mt-8">Tippe auf einen Balken oder nutze die Pfeiltasten. Die Höhen nutzen gezählte Beispielminuten; Mittwoch und Sonntag sind echte Lücken.</p>
  </div>
  <div class="tl-detail" aria-live="polite">
    <div class="tl-detail__head"><h3 id="tl-day-title">${esc(sat.long)}</h3><span class="tl-detail__total" id="tl-total">1h 40m</span></div>
    <div class="tl-detail__stats">
      <div class="tl-stat"><span>Gezählte Sitzungen</span><b id="tl-sessions">${sat.sessions}</b></div>
      <div class="tl-stat"><span>Kurze Blicke</span><b id="tl-quick">${sat.quickLooks}</b></div>
      <div class="tl-stat"><span>Top-Spiel</span><b id="tl-top">${esc(sat.top)}</b></div>
    </div>
    <p id="tl-note">${esc(sat.note)}</p>
    <span class="tl-open" id="tl-open">Offenes Spiel: 18m in einer offenen Sitzung. Noch nicht gezählt.</span>
  </div>
</div>
<script type="application/json" id="timeline-data">${JSON.stringify(TIMELINE_DE)}</script>`;
}

/* ---------------------------------------------------------------- */
/* Heatmap demo (German; same markup, ids, data attributes)          */
/* ---------------------------------------------------------------- */
function heatLevel(v) {
  if (v <= 0) return 0;
  return Math.max(1, Math.min(5, Math.ceil((v / HEATMAP.max) * 5)));
}
function heatBlockDe(start, end, peak) {
  const head = `<div class="hm-row" aria-hidden="true"><span class="hm-hour"></span>${DE_DAY_SHORT.map((d) => `<span class="hm-head">${d}</span>`).join('')}</div>`;
  let rows = '';
  for (let h = start; h <= end; h++) {
    let cells = '';
    for (let d = 0; d < 7; d++) {
      const v = HEATMAP.grid[d][h];
      const isPeak = d === peak.d && h === peak.h;
      const label = `${DE_DAYS_LONG[d]} ${String(h).padStart(2, '0')}:00: ${v} ${v === 1 ? 'Minute' : 'Minuten'} über 8 Wochen. Beispieldaten.`;
      cells += `<button type="button" class="hm-cell${isPeak ? ' is-active' : ''}" data-d="${d}" data-h="${h}" data-v="${v}" data-level="${heatLevel(v)}" tabindex="${isPeak ? '0' : '-1'}" aria-label="${att(label)}"></button>`;
    }
    rows += `<div class="hm-row"><span class="hm-hour">${String(h).padStart(2, '0')}:00</span>${cells}</div>`;
  }
  return `<div class="hm-block"><div class="hm-block__title">${String(start).padStart(2, '0')}:00 – ${String(end + 1).padStart(2, '0')}:00</div><div class="hm-grid">${head}${rows}</div></div>`;
}
function heatmapDemoDe() {
  const peak = HEATMAP.peak;
  const maxWeek = Math.max(...EIGHT_WEEKS.map((w) => w.hours));
  const minWeek = Math.min(...EIGHT_WEEKS.map((w) => w.hours));
  const weeks = EIGHT_WEEKS.map((w) => `<div class="wk" title="${w.week}: ${w.hours.toFixed(1).replace('.', ',')} Beispielstunden, ${w.activeDays} aktive Tage">
      <span class="wk__hrs">${w.hours.toFixed(1).replace('.', ',')}h</span>
      <span class="wk__track" aria-hidden="true"><span class="wk__fill" style="--h:${Math.round((w.hours / maxWeek) * 100)}%"></span></span>
      <span class="wk__label">${w.week}</span>
    </div>`).join('\n    ');
  return `<div id="heatmap-demo">
  <p class="small muted" style="margin-bottom:8px">Fenster: letzte 8 Wochen · 25. Okt – 20. Dez 2026 · Beispieldaten.</p>
  <div class="hm-blocks" data-chart="heatmap-demo">
    ${heatBlockDe(0, 11, peak)}
    ${heatBlockDe(12, 23, peak)}
  </div>
  <div class="hm-legend" aria-label="Farblegende: dunkler bedeutet mehr Beispielminuten">
    <span>Weniger</span>
    <span class="hm-legend__swatches" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
    <span>Mehr</span>
    <span>·</span>
    <span>Jede Zelle ist ein Wochentag und eine Stunde, aufsummiert über 8 Beispielwochen.</span>
  </div>
  <div class="hm-detail" aria-live="polite" data-chart-numbers="heatmap-demo">
    <span class="hm-detail__slot" id="hm-slot">Samstag · 20:00</span>
    <span class="hm-detail__mins" id="hm-mins">54 min in diesem Feld über 8 Wochen</span>
    <span class="hm-detail__note" id="hm-note">Beispieldaten: 54 Beispielminuten über 8 Wochen. Vollstes Feld: Samstag 20:00 mit 54 min.</span>
  </div>
  <div class="hm-summary">
    <span class="tag tag--ghost">Vollste Stunde: 20:00</span>
    <span class="tag tag--ghost">Vollster Tag: Samstag</span>
    <span class="tag tag--ghost">Letzte 8 Wochen</span>
    <span class="example-tag">Beispieldaten</span>
  </div>
  <div class="mt-16">
    <h3 style="font-size:1.0625rem;margin-bottom:8px">Acht Wochen auf einen Blick</h3>
    <div class="week-strip" role="img" data-chart="week-strip" aria-label="Beispiel-Summen der 8 Wochen: 4,8; 3,2; 5,6; 4,1; 6,2; 3,8; 5,0 und 4,4 Stunden.">
    ${weeks}
    </div>
    <p class="small muted mt-8" data-chart-numbers="week-strip">Kernzahlen: 8 Wochen · niedrigste ${minWeek.toFixed(1).replace('.', ',')} h · höchste ${maxWeek.toFixed(1).replace('.', ',')} h. Beispieldaten.</p>
  </div>
</div>
<script type="application/json" id="heat-data">${JSON.stringify({ max: HEATMAP.max, peak })}</script>`;
}

/* ---------------------------------------------------------------- */
/* Card wall + card states (German)                                  */
/* ---------------------------------------------------------------- */
function digestCardDe() {
  return `<article class="g-card" aria-label="Pulse-Glass-2-Beispielkarte: Tagesüberblick. Beispieldaten.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">●</span>TAGES-DIGEST · 20:00 BERLIN</span><span class="tag tag--ghost">Privat</span></div>
  <div class="g-name">BEISPIELTAG</div>
  <div class="g-window">Fenster: heute · Ruhezeiten 23:00–08:00 Berlin · Beispieldaten</div>
  <div class="g-big g-big--sm">1h 40m<small> heute gezählt</small></div>
  <div class="g-body">
    <div class="g-line"><span>Top-Spiel</span><b>Harbor Builder · 64m</b></div>
    <div class="g-line"><span>Aktuelle Serie</span><b>12 Tage</b></div>
    <div class="g-line"><span>30-Tage-Streifen</span><b>● gespielt · ○ verpasst · ▒ unbekannt</b></div>
  </div>
  <div class="g-line g-line--soft"><span>PULSE war aus: Die Uhrzeit ist unbekannt.</span></div>
  ${gActions('de')}
  <div class="g-foot"><span>Beispieldaten · Ein Digest am Tag · nie @everyone.</span><b>Nur Lesen.</b></div>
</article>`;
}

function cardWallDe() {
  return [
    { id: 'pulse', html: gCardPulse('de') },
    { id: 'timeline', html: gCardTimeline('de') },
    { id: 'digest', html: digestCardDe() },
    { id: 'records', html: gCardRecords('de') },
    { id: 'achievements', html: gCardAchievements('de') },
    { id: 'goals', html: gCardGoals('de') },
    { id: 'streak', html: gCardStreak('de') },
    { id: 'profile', html: gCardProfileHero('de') },
    { id: 'collection', html: gCardCollection('de') },
    { id: 'friends', html: gCardFriends('de') },
    { id: 'mydata', html: gCardMyData('de') },
    { id: 'history', html: gCardHistory('de') },
  ];
}

const CARD_STATES_DE = [
  {
    id: 'loading', glyph: '≡', kicker: 'LÄDT', name: 'DEINE KARTE WIRD GEBAUT', state: 'loading',
    big: 'Ein Lesevorgang',
    lines: [['Schritt 1', 'Roblox einmal fragen'], ['Schritt 2', 'Beendete Sitzungen zählen']],
    note: 'Warte, bis diese Karte fertig ist. Schlägt das Lesen fehl, wechselt sie in den Fehlerzustand mit dem Grund in klaren Worten.',
    foot: 'Ladezustand', loading: true,
  },
  {
    id: 'first-day', glyph: '◊', kicker: 'LEER BEIM ERSTEN MAL', name: 'NOCH NICHTS GEZÄHLT', state: 'empty first use',
    big: '0m gezählt',
    lines: [['Heute', 'Noch keine gezählte Sitzung'], ['Was zählt', '2 Minuten oder mehr, beendet']],
    note: 'Spiele 2 Minuten oder mehr und beende dann die Sitzung. Ein kurzer Blick unter 2 Minuten bleibt getrennt. Nichts geht verloren: Heute ist noch nicht zu Ende, und diese Karte füllt sich von selbst.',
    foot: 'Leerzustand beim ersten Mal',
  },
  {
    id: 'nothing-found', glyph: '›', kicker: 'KEIN TREFFER', name: 'KEIN TREFFER IN DIESER ANSICHT', state: 'no match',
    big: '0 Treffer',
    lines: [['Gesucht', 'Mythic Rng · letzten Dienstag'], ['Gefunden', 'Keine gezählte Sitzung']],
    note: 'PULSE hat in diesem Zeitfenster nach diesem Spiel gesucht und nichts gefunden. Probiere ein größeres Fenster oder eine andere Schreibweise. Es sagt, wonach es gesucht hat, statt eine falsche Null zu zeigen.',
    foot: 'Kein-Treffer-Zustand',
  },
  {
    id: 'error', glyph: '▲', kicker: 'FEHLGESCHLAGEN', name: 'ROBLOX HAT NICHT GEANTWORTET', state: 'failed',
    big: 'Lesen fehlgeschlagen',
    lines: [['Grund', 'Präsenz-Anfrage abgelaufen'], ['Gespeicherte Karten', 'Funktionieren weiter']],
    note: 'PULSE sagt in einer Zeile, was fehlgeschlagen ist und warum, und bietet dann einen neuen Versuch. Ein fehlgeschlagenes Lesen wird nie zu einer Null oder einem alten Status.',
    foot: 'Fehlerzustand',
  },
  {
    id: 'all-done', glyph: '✓', kicker: 'FERTIG', name: 'ALLES IST GEZÄHLT', state: 'done',
    big: '1h 40m gezählt',
    lines: [['Heute', 'Ziel erreicht'], ['Offene Sitzungen', 'Keine warten']],
    note: 'Jede beendete Sitzung ist auf der Karte und nichts wartet aufs Zählen. Komm morgen wieder; heute behält seine Zahlen.',
    foot: 'Fertig-Zustand',
  },
];
function stateCardsDe() {
  return CARD_STATES_DE.map((s) => `<article class="g-card state-card" data-state="${s.id}" data-written-state="${att(s.state)}" aria-label="Beispielkarte, Zustand: ${att(s.state)} (${att(s.foot)}). Beispieldaten."${s.loading ? ' aria-busy="true"' : ''}>
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">${s.glyph}</span>${esc(s.kicker)}</span><span class="tag tag--ghost">Beispieldaten</span></div>
  <div class="g-name">${esc(s.name)}</div>
  <div class="g-big g-big--mid g-big--state">${esc(s.big)}</div>
  <div class="g-body">
    ${s.lines.map(([k, v]) => `<div class="g-line"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('\n    ')}
  </div>
  ${s.loading ? '<div class="g-wait" data-wait-indicator="card" role="status"><span class="g-spin" aria-hidden="true"></span><span>Ein Lesevorgang läuft.</span></div>' : ''}
  <p class="state-note">${esc(s.note)}</p>
  <div class="g-foot"><span>Beispieldaten · ${esc(s.foot)}</span><b>Nur Lesen.</b></div>
</article>`).join('\n');
}

/* ---------------------------------------------------------------- */
/* PLAYGROUND (/de/playground)                                       */
/* ---------------------------------------------------------------- */
export function dePlayground() {
  const meta = metaFor('playground');
  const body = `
${pageHero({
  eyebrow: 'Spielwiese · Beispieldaten', title: 'Probiere jede PULSE-Demo mit Beispieldaten.',
  lead: 'Keine Anmeldung. Kein Roblox-Konto. Keine Daten verlassen diese Seite. Fünf funktionierende Demos und eine Wand mit zwölf Karten nutzen einen festen Beispielspieler, damit du fühlst, wie sich PULSE liest, bevor du es hinzufügst.',
  crumbs: crumbs([['Start', '/de/'], ['Spielwiese', '/de/playground']]),
  extra: `<nav class="jump-nav" aria-label="Auf dieser Seite"><a href="#timeline">Zeitachse</a><a href="#heatmap">Heatmap</a><a href="#profile">Profil-Builder</a><a href="#wrapped">Wrapped</a><a href="#quiz">Quiz</a><a href="#wall">Kartenwand</a><a href="#states">Kartenzustände</a><a href="#glossary">Glossar</a></nav>`,
})}

<section class="section section--tight anchor-section" id="timeline" aria-labelledby="timeline-title">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Demo 01 · Zeitachse</span><h2 id="timeline-title">Eine 7-Tage-Zeitachse zum Antippen.</h2><p>Beispielwoche: 300 gezählte Minuten an 5 aktiven Tagen. Mittwoch und Sonntag sind echte Lücken. Samstag hat ein 18m offenes Spiel, das noch nicht gezählt ist.</p></div>
      <span class="example-tag">Beispieldaten</span>
    </div>
    <div class="demo-panel">
      ${timelineDemoDe()}
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="heatmap" aria-labelledby="heatmap-title">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Demo 02 · Heatmap</span><h2 id="heatmap-title">Eine 8-Wochen-Heatmap ohne Raten.</h2><p>Tippe auf eine Zelle, um Wochentag, Stunde und Beispielminuten zu lesen. Mit der Tastatur bewegst du dich mit den Pfeiltasten durch Stunden und Tage oder mit Pos1 und Ende.</p></div>
      <span class="example-tag">Beispieldaten</span>
    </div>
    <div class="demo-panel">
      ${heatmapDemoDe()}
    </div>
    <p class="small muted mt-12">Die echte /heatmap des Bots nutzt bis zu 8 Wochen gezählter Sitzungen, hält ein Raster aus Wochentag und Stunde, nennt die vollste Stunde und den vollsten Wochentag in Worten und sagt „Noch nicht genug Spielzeit, um ein Muster zu sehen.“, wenn die Daten dünn sind.</p>
  </div>
</section>

<section class="section anchor-section" id="profile" aria-labelledby="profile-title">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Demo 03 · Profil-Builder</span><h2 id="profile-title">Baue ein Beispiel-PULSE-Profil.</h2><p>Tippe einen Namen und eine Bio, wähle ein Banner, Abzeichen und drei Beispielspiele. Die Vorschaukarte aktualisiert sich beim Tippen. Nichts wird gespeichert oder gesendet. <b>Nur Freunde, Beispieldaten</b>: Die Karte zeigt, was ein freigegebener Freund sehen könnte. Auf der Seite gibt es keinen Live-Status und nie den Live-Roblox-Status oder Spielverlauf einer anderen Person.</p></div>
      <span class="example-tag">Beispieldaten</span>
    </div>
    ${profileBuilderDe()}
  </div>
</section>

<section class="section section--mesh anchor-section" id="wrapped" aria-labelledby="wrapped-title">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Demo 04 · Wrapped · live seit 2.1.0</span><h2 id="wrapped-title">Eine Wrapped-Karte nur aus gezählten Sitzungen.</h2><p>PULSE Wrapped ist live in Bot 2.1.0. Das ist ein fester Beispielmonat, nicht aus einem Konto erzeugt. Summen kommen aus beendeten Sitzungen; offene Spiele bleiben draußen.</p></div>
      <span class="tag">Live seit 2.1.0 · Beispiel</span>
    </div>
    ${wrappedSampleDe()}
  </div>
</section>

<section class="section anchor-section" id="quiz" aria-labelledby="quiz-title-h">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Demo 05 · Quiz</span><h2 id="quiz-title-h">Welcher Spielstil klingt nach dir?</h2><p>Drei schnelle Fragen wählen einen Beispieltyp. Es ist ein kleiner Spaß ohne Tracking, und das Ergebnis sagt, was PULSE wirklich bräuchte: beendete gezählte Sitzungen.</p></div>
      <span class="example-tag">Beispiel · keine Daten gesendet</span>
    </div>
    ${quizDe()}
  </div>
</section>

<section class="section anchor-section" id="wall" aria-labelledby="wall-title">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Kartenwand · Beispieldaten</span><h2 id="wall-title">Zwölf Beispielkarten. Ein Glas-Stil.</h2><p>Sieben Karten aus Spiel und Fortschritt plus fünf Karten für /profile, /collection, /friends, /mydata und /history. Alle zwölf nutzen denselben Pulse-Glass-2-Stil, und jede Karte sagt auf ihrer Fläche Beispieldaten.</p></div>
      <span class="example-tag">Beispieldaten</span>
    </div>
    <div class="wall-grid wall-grid--cards reveal-group">
      ${cardWallDe().map((w) => `<div class="wall-item" data-wall="${w.id}">${w.html}</div>`).join('\n      ')}
    </div>
    <p class="small muted mt-12">Das Bestwert-Board zeigt unter jedem Bestwert ein Datum. Die Abzeichen-Karte zeigt 3 von 7 Fortschritt und 24 insgesamt. Die Ziel-Karte zeigt 2h 10m diese Woche übrig. Die Serien-Karte zeigt eine Reihe mit 14 Tagesmarken. Die fünf weiteren Karten ergänzen Profil-Held, Sammlungs-Kategorien, Freunde-Hub, /mydata-Liste und Verlaufs-Hub. Nichts hier ist ein echtes Konto.</p>
  </div>
</section>

<section class="section section--deep anchor-section" id="states" aria-labelledby="states-title">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Kartenzustände · Beispieldaten</span><h2 id="states-title">Fünf geschriebene Kartenzustände.</h2><p>Lädt, leer beim ersten Mal, kein Treffer, fehlgeschlagen und fertig. Jeder Zustand hat ein eigenes Symbol und eigenen geschriebenen Text, damit eine Null nie wie ein Fehler aussieht und ein Fehler nie wie eine Null. Ein leerer Zustand sagt, was als Nächstes zu tun ist, und sagt nie „Keine Daten“.</p></div>
      <span class="example-tag">Beispieldaten</span>
    </div>
    <div class="state-grid reveal-group">
      ${stateCardsDe()}
    </div>
    <p class="small muted mt-12">Das sind statische Beispiele des Textes, den PULSE für jeden Zustand nutzt. Kein Zustand auf dieser Seite ist live.</p>
  </div>
</section>

<section class="section section--deep anchor-section" id="glossary" aria-labelledby="glossary-title">
  <div class="wrap wrap--narrow">
    <div class="demo-head">
      <div><span class="eyebrow">Glossar</span><h2 id="glossary-title">Fünf Wörter, die PULSE sorgfältig nutzt.</h2><p>Klare Definitionen, dieselben wie in der Engine und auf den Karten.</p></div>
    </div>
    <dl class="glossary">
      ${GLOSSARY_DE.map(([term, def]) => `<div><dt>${esc(term)}</dt><dd>${esc(def)}</dd></div>`).join('\n      ')}
    </dl>
    <p class="small muted mt-16">Willst du die Zahlen unter dem Glas? <a href="/de/score">Öffne den Pulse-Score-Rechner</a> oder <a href="/de/commands">durchsuche alle ${BOT_FACTS.slotsUsed} Live-Befehle</a>.</p>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', activeKey: 'playground', chrome: DE_CHROME, scripts: ['pulse.js', 'demos.js'] });
}

/* ---------------------------------------------------------------- */
/* DISCOVER (/de/discover) — radar + ask                             */
/* ---------------------------------------------------------------- */
function askShotDe() {
  return `<div id="ask-shot" style="min-width:0">
  <div class="tag-row" style="justify-content:space-between;margin-bottom:10px"><span class="eyebrow">Pulse Glass 2 · /ask-Vorschau</span><span class="example-tag">Beispieldaten</span></div>
  <div class="ask-card">
    <div class="ask-card__head"><span class="ask-card__kicker"><span aria-hidden="true">●</span> ASK · GLASS 2 · PRIVAT</span><span class="tag tag--ghost">Beispieldaten</span></div>
    <h3>KI FRAGEN</h3>
    <p class="ask-q"><span aria-hidden="true">›</span> ${esc(ASK_QA_DE[0].q)}</p>
    <p class="ask-a">${esc(ASK_QA_DE[0].a)}</p>
    <div class="ask-meta"><span>Quelle: nur deine verfolgten Fakten</span><span>Rückfall: einfache Datenantwort</span></div>
    <div class="ask-foot"><span>Enthält nie das Cookie, Tokens oder andere Mitglieder.</span><b>Privat.</b></div>
  </div>
  <p class="small muted mt-8">Statische Beispielkarte. /ask ist live in Bot 2.1.0; dieses Beispiel nutzt feste Beispielfakten, kein echtes Konto. Die Seite zeigt nie echte Spielerdaten oder den Live-Roblox-Status einer anderen Person.</p>
</div>`;
}

export function deDiscover() {
  const meta = metaFor('discover');
  const body = `
${pageHero({
  eyebrow: 'Entdecken · Radar + KI fragen', title: 'Neue Spiele mit einem Grund. Antworten aus deinen Fakten.',
  lead: 'Radar ist die Live-Tipp-Engine, die sich selbst erklärt. KI fragen ist der private Chat, der nur aus deinen eigenen verfolgten Fakten antwortet, mit einer einfachen Datenantwort als Rückfall, wenn die KI gerade nicht kann.',
  crumbs: crumbs([['Start', '/de/'], ['Entdecken', '/de/discover']]),
  extra: `<div class="page-hero__actions"><a class="btn btn--primary" href="#radar">Radar-Tipps ansehen <span class="arr" aria-hidden="true">↓</span></a><a class="btn btn--ghost" href="#ask">Sechs Antworten lesen</a></div><div class="tag-row"><span class="tag">Radar: live in 2.1.0</span><span class="tag">KI fragen: jetzt live</span><span class="tag tag--ghost">Beispieldaten auf dieser Seite</span></div>`,
})}

<section class="section section--tight anchor-section" id="radar" aria-labelledby="radar-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Radar · live in 2.1.0</span><h2 id="radar-title">Drei Tipps. Je ein Grund und eine Methode.</h2></div>
      <div class="section-head__more"><p class="lead">Jeder Radar-Tipp muss sich erklären: eine Grundzeile, die an deine eigenen Sitzungen gebunden ist, und eine Methodenzeile, die sagt, welches Spiel oder welche Sitzungslänge passt. Auf dieser Seite stehen keine Live-Trendzahlen.</p><span class="tag tag--preview">Feste Beispiel-Tipps</span></div>
    </div>
    <div class="ask-layout">
      <div>
        <div class="tag-row" style="justify-content:space-between;margin-bottom:10px"><span class="eyebrow">Beispiel /radar-Karte</span><span class="example-tag">Beispieldaten</span></div>
        ${gCardRadar('de')}
      </div>
      <div class="stack" style="gap:12px">
        <article class="info-card">
          <span class="eyebrow">Wie ein Tipp entsteht</span>
          <ol class="clean-list clean-list--num mt-12">
            <li><b>Die öffentliche Trendliste lesen.</b> Dieselben öffentlichen Roblox-Explore-Daten, die auch /trending antreiben.</li>
            <li><b>Entfernen, was du kennst.</b> Spiele aus deinen verfolgten Sitzungen oder aus deiner eingefügten /played-Liste erscheinen nicht als neu für dich.</li>
            <li><b>Zu deinem eigenen Muster passen.</b> Sitzungslänge, übliche Stunden und Top-Spiel-Tags formen die Grundzeile.</li>
            <li><b>Die Methodenzeile drucken.</b> Jeder Tipp nennt den Treffer, damit der Vorschlag nie eine Blackbox ist.</li>
          </ol>
        </article>
        <article class="info-card">
          <span class="eyebrow">Warum die Grundzeile zählt</span>
          <p class="mt-8">Spielempfehlungen verstecken oft, worauf sie beruhen. PULSE zeigt den Treffer auf der Karte, etwa „Passt zu: Harbor Builder · Sitzungslänge 50m“. Hat das Radar nichts Ehrliches zu sagen, sagt es das, statt die Liste zu füllen.</p>
          <div class="mt-12">${linkArrow('/de/commands', 'Den Live-Befehl /trending durchsuchen')}</div>
        </article>
      </div>
    </div>
    <div class="radar-grid mt-16 reveal-group">
      ${RADAR_PICKS.map((p, i) => `<article class="radar-card">
        <div class="radar-card__rank"><span class="radar-card__num">0${i + 1}</span><span class="tag tag--preview">${esc(p.badgeDe || p.badge)}</span></div>
        <h3>${esc(p.name)}</h3>
        <p><b>Grund:</b> ${esc(RADAR_REASONS_DE[i])}</p>
        <p class="radar-card__match">${esc(p.matchDe || p.match)} · Beispieldaten</p>
      </article>`).join('\n      ')}
    </div>
    <div class="method-line"><b>Methodenhinweis</b><span>Diese drei Spiele und alle Trefferdetails sind Beispieldaten auf dieser Seite. /radar ist live in Bot 2.1.0 mit den Ansichten trending, upcoming, rated und keyword, bis zu 5 Spiele pro Seite und einem 10-Minuten-Cache. Live-Radar braucht kein Cookie.</span></div>
  </div>
</section>

<section class="section section--deep anchor-section" id="ask" aria-labelledby="ask-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">KI fragen · jetzt live in 2.1.0</span><h2 id="ask-title">Frag deine eigenen Daten. Nicht das Internet.</h2></div>
      <div class="section-head__more"><p class="lead">/ask ist ein privater Chat. Er sendet kompakte Fakten aus deinen verfolgten Sitzungen an den ersten KI-Anbieter, der antwortet. Antwortet keiner, bekommst du trotzdem eine einfache Datenzusammenfassung. Die sechs Beispielfragen unten nutzen die feste Beispielwoche.</p><span class="example-tag">Beispieldaten</span></div>
    </div>
    <div class="ask-layout">
      ${askShotDe()}
      <div class="stack" style="gap:12px">
        <article class="info-card">
          <span class="eyebrow">Was die KI sieht</span>
          <ul class="clean-list clean-list--arrow mt-12">
            <li>Gezählte Sitzungen, Summen, aktive Tage, Spiele, Serien und Zielfortschritt.</li>
            <li>Kompakte Zusammenfassungsfakten, keine rohen Zustandsdateien.</li>
            <li>Nie das Cookie, Tokens, Dateipfade oder andere Mitglieder.</li>
          </ul>
        </article>
        <article class="info-card">
          <span class="eyebrow">Reihenfolge der Anbieter</span>
          <div class="ask-flow mt-12">
            <div class="ask-flow__item"><span class="tag">1</span><div><h4>NVIDIA</h4><p>Erste Wahl, wenn ein Schlüssel gesetzt und der Anbieter nicht in einem Sperrfenster ist.</p></div></div>
            <div class="ask-flow__item"><span class="tag">2</span><div><h4>Gemini</h4><p>Zweite Wahl. Ein abgelehnter Schlüssel wird nur für sein 10-Minuten-Sperrfenster übersprungen.</p></div></div>
            <div class="ask-flow__item"><span class="tag">3</span><div><h4>Kostenloser öffentlicher Endpunkt</h4><p>Automatisch pausiert nach einer Antwort zum Gratislimit oder HTTP 429.</p></div></div>
            <div class="ask-flow__item"><span class="tag tag--ghost">4</span><div><h4>Einfache Datenantwort</h4><p>Wenn alle KI-Anbieter beschäftigt sind, zeigt /ask trotzdem deine Datenzusammenfassung.</p></div></div>
          </div>
          <p class="small muted mt-12">Gleiche Fragen werden 10 Minuten zwischengespeichert. Stelle eine Nachfrage über das „Nochmal fragen“-Fenster.</p>
        </article>
        <article class="info-card">
          <span class="eyebrow">In Discord fragen</span>
          <p class="mt-8">Private Karte, 3–500 Zeichen. Nur Beispielwerte:</p>
          ${chips(['/ask question:Wie sieht meine Woche aus?', '/ask question:Wann spiele ich normalerweise?'], 'Kopieren')}
          <p class="small muted mt-8">/ask antwortet nur aus den verfolgten Fakten deines eigenen verknüpften Kontos. PULSE 2.4.0 fügt keine neuen KI-Aufrufe hinzu.</p>
        </article>
      </div>
    </div>
    <div class="section-head" style="margin-top:44px;margin-bottom:14px"><span class="eyebrow">Sechs Beispielfragen · Beispieldaten</span><h3 style="font-size:clamp(1.45rem,3vw,2rem)">So sieht eine gute /ask-Antwort aus.</h3></div>
    <div class="ask-qa">
      ${ASK_QA_DE.map((item, i) => `<details class="qa"${i === 0 ? ' open' : ''}>
        <summary>${esc(item.q)}</summary>
        <div class="qa__body">
          <p class="qa__answer">${esc(item.a)}</p>
          <div class="qa__meta"><span class="tag tag--ghost">Beispielantwort · Beispieldaten</span>${chip(`/ask question:${item.q}`, 'Kopieren', { copied: 'Kopiert', failed: 'Markieren und kopieren' })}</div>
        </div>
      </details>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="live-discover-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Heute live</span><h2 id="live-discover-title">Entdeckungsbefehle, die heute funktionieren.</h2></div>
      <div class="section-head__more"><p class="lead">/radar, /trending und /news sind live in Bot 2.4.0 und lesen öffentliche Roblox-Daten ohne Cookie.</p></div>
    </div>
    <div class="grid grid--2 reveal-group">
      <article class="info-card holo">
        <div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">↑</span><span class="tag">Jetzt live</span></div>
        <h3 class="mt-12">/trending</h3>
        <p>Die Top 10 der Roblox-Trendspiele mit aktuellen Spielern, Bewegungsmarken, NEW TO YOU- oder PLAYED-Marken und einem Nur-neue-Filter. Nutzt öffentliche Roblox-Explore-Daten mit einer zufälligen Sitzungs-ID bei beiden Aufrufen.</p>
        ${chips(['/trending filter:new'], 'Kopieren')}
      </article>
      <article class="info-card holo">
        <div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">›</span><span class="tag">Jetzt live</span></div>
        <h3 class="mt-12">/news</h3>
        <p>Bis zu 3 aktuelle offizielle Ankündigungen aus dem Roblox Developer Forum mit Kategorie- und Stichwortfiltern. Linkknöpfe wie „Lies 1 →“ öffnen den Quellbeitrag.</p>
        ${chips(['/news category:updates query:event'], 'Kopieren')}
      </article>
    </div>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', activeKey: 'discover', chrome: DE_CHROME, scripts: ['pulse.js'] });
}
