/* History page (/history): unchanged feature page, kept in line with live bot facts. */
import { layout, pageMeta, pageHero, crumbs, ctaSection, esc, linkArrow, EN_CHROME, DE_CHROME } from '../ui.mjs';
import { DE_PAGES, BOT_FACTS } from '../data.mjs';
import { gCardHistory, historyExample, HISTORY_ITEMS, tt } from '../cards2.mjs';
const metaFor = (key, de) => (de ? DE_PAGES.find((p) => p.key === key) : pageMeta(key));
const chromeFor = (de) => (de ? DE_CHROME : EN_CHROME);

/* HISTORY                                                           */
/* ---------------------------------------------------------------- */
export function historyPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('history', de);
  const body = `
${pageHero({
  eyebrow: de ? `Verlauf · PULSE ${BOT_FACTS.version}` : `History · PULSE ${BOT_FACTS.version}`,
  title: de ? 'Neun Wege in deinen eigenen Spielverlauf.' : 'Nine ways into your own play history.',
  lead: de
    ? 'PULSE hat /history: neun Bereiche, die nur deine eigenen beendeten gezählten Sitzungen lesen. Jeder Block zeigt ein festes Beispiel mit Beispieldaten.'
    : 'PULSE has /history: nine subsections that read only your own finished counted sessions. Every block carries a fixed example labelled as example data.',
  crumbs: crumbs([[de ? 'Start' : 'Home', de ? '/de/' : '/'], [de ? 'Verlauf' : 'History', de ? '/de/history' : '/history']]),
  extra: `<div class="tag-row"><span class="example-tag">${de ? 'Beispieldaten in jeder Karte' : 'Example data in every card'}</span><span class="tag tag--ghost">${de ? 'Nur eigene Daten' : 'Your own data only'}</span><span class="tag tag--ghost">${de ? 'Notizen nur für dich' : 'Notes you only'}</span></div>`,
})}
<section class="section section--tight" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
  <div class="wrap"><nav class="mini-toc" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
    <a href="#overview">${de ? 'Überblick' : 'Overview'}</a><a href="#nine">${de ? 'Die neun Bereiche' : 'The nine sections'}</a><a href="#calendar">${de ? 'Kalender' : 'Calendar'}</a><a href="#rules">${de ? 'Regeln' : 'Rules'}</a>
  </nav></div>
</section>

<section class="section anchor-section" id="overview" aria-labelledby="overview-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? '/history' : '/history'}</span><h2 id="overview-h">${de ? 'Ein Befehl, neun Blickwinkel.' : 'One command, nine views.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Jede Ansicht kommt aus deinen gespeicherten Sitzungen von 2 Minuten oder mehr, datiert nach Berliner Zeit. Kurze Blicke unter 2 Minuten zählen getrennt und nie als Spielzeit.' : 'Every view comes from your stored sessions of 2 minutes or more, dated in Berlin time. Quick looks under 2 minutes are listed separately and never count as play time.'}</p></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardHistory(lang)}</div>
      <div class="split-demo__side">
        <h3>${de ? 'Was /history öffnet' : 'What /history opens'}</h3>
        <p>${de ? 'Wähle einen der neun Bereiche. Jeder Bereich nutzt nur eigene Daten; keiner liest den Live-Status einer anderen Person.' : 'Pick one of the nine subsections. Each one uses your own data only; none reads another person’s live status.'}</p>
        <div class="grid grid--2 mt-12">
          ${HISTORY_ITEMS.slice(0, 4).map((it, i) => `<a class="mini-link" href="#h-${it.id}"><span aria-hidden="true">${it.glyph}</span> ${de ? ({
            sessions: 'Sitzungen', notes: 'Sitzungsnotizen', capsules: 'Zeitkapseln', dna: 'Sitzungs-DNA', eras: 'PULSE-Epochen', pairing: 'Paar-Finder', mystery: 'Rätselwert', wheel: 'Rotationsrad', calendar: 'Kalender',
          }[it.id]) : it.name.en}</a>`).join('\n          ')}
        </div>
        <div class="method-line"><b>${de ? 'Zeiten:' : 'Times:'}</b><span>${de ? 'Jede Zeit ist ein echtes <code>&lt;time&gt;</code>-Element oder eine geschriebene Dauer wie „2 h 14 m“, nie eine handgeschriebene Uhrzeit mit Zonenname.' : 'Every time is a real <code>&lt;time&gt;</code> element or a written duration like “2 h 14 m”, never a hand-written clock time with a zone name.'}</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="nine" aria-labelledby="nine-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">${de ? 'Die neun Bereiche' : 'The nine subsections'}</span><h2 id="nine-h">${de ? 'Jeder Bereich in einer Zeile, mit einem echten Beispiel.' : 'Each subsection in one line, with a real example.'}</h2></div>
    <div class="grid grid--3 hist-grid">
      ${HISTORY_ITEMS.map((it, i) => `<article class="info-card holo hist-card" id="h-${it.id}">
        <div class="tag-row" style="justify-content:space-between"><span class="tag">${String(i + 1).padStart(2, '0')} · ${it.glyph}</span><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <h3 class="mt-12">${esc(de ? ({
          sessions: 'Sitzungen', notes: 'Sitzungsnotizen', capsules: 'Zeitkapseln', dna: 'Sitzungs-DNA', eras: 'PULSE-Epochen', pairing: 'Paar-Finder', mystery: 'Rätselwert', wheel: 'Rotationsrad', calendar: 'Kalender',
        }[it.id]) : it.name.en)}</h3>
        <p>${esc(de ? it.line.de : it.line.en)}</p>
        ${historyExample(it, lang)}
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section anchor-section" id="calendar" aria-labelledby="calendar-h">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <span class="eyebrow">${de ? 'Kalender' : 'Calendar'}</span>
        <h2 id="calendar-h">${de ? 'Ein Berliner Monat pro Ansicht.' : 'One Berlin month per view.'}</h2>
        <p class="lead">${de ? 'Der Kalender zeigt einen Monat mit echten gezählten Läufen und den Knöpfen Zurück und Weiter. Jede Zelle ist ein Tag.' : 'The Calendar shows one month of real counted plays with Previous and Next buttons. Each cell is one day.'}</p>
        <ul class="clean-list clean-list--arrow">
          ${de ? `
          <li><b>Leer</b> heißt außerhalb des Monats.</li>
          <li><b>·</b> heißt null: keine gezählte Sitzung an diesem Tag.</li>
          <li><b>Blöcke</b> heißen gezählte Spielzeit, von ░ leicht bis █ Spitze.</li>
          <li><b>Skala und Zeitraum</b> stehen unter dem Kalender.</li>` : `
          <li><b>Blank</b> means outside the month.</li>
          <li><b>·</b> means zero: no counted session that day.</li>
          <li><b>Blocks</b> mean counted play time, from ░ light to █ peak.</li>
          <li><b>Scale and range</b> sit under the calendar.</li>`}
        </ul>
      </div>
      <div class="big-callout">
        <p>“${de ? 'Jeder Monat kommt aus deinen echten Sitzungen. Kein Tag wird geschätzt oder gefüllt.' : 'Every month comes from your real sessions. No day is estimated or filled in.'}”</p>
        <cite>${de ? 'PULSE /history' : 'PULSE /history'}</cite>
        <div class="mt-16"><span class="example-tag">${de ? 'Beispielkalender oben mit Beispieldaten' : 'Example calendar above uses example data'}</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="rules" aria-labelledby="rules-h">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">${de ? 'Regeln' : 'Rules'}</span><h2 id="rules-h">${de ? 'Was gilt, in kurzen Sätzen.' : 'What holds, in short lines.'}</h2></div>
    <div class="grid grid--3">
      <article class="info-card holo"><span class="tag">${de ? 'Notizen' : 'Notes'}</span><h3 class="mt-12">${de ? 'Nur du siehst Notizen.' : 'Notes are for you only.'}</h3><p>${de ? 'Sitzungsnotizen und ihre Tags sind privat. Sie erscheinen nie auf einer Freundeskarte, in einem Vergleich oder in einem Teilen-Bild.' : 'Session Notes and their tags are private. They never appear on a friend card, in Compare or on a Share image.'}</p></article>
      <article class="info-card holo"><span class="tag">${de ? 'Kapseln' : 'Capsules'}</span><h3 class="mt-12">${de ? 'Kapseln bleiben fest.' : 'Capsules stay fixed.'}</h3><p>${de ? 'Eine Zeitkapsel speichert einen Schnappschuss. Der Vergleich nach 30 oder 90 Tagen liest den alten Wert gegen den neuen, nie neu geschätzt.' : 'A Time Capsule stores one snapshot. The compare after 30 or 90 days reads the old value against the new one, never re-estimated.'}</p></article>
      <article class="info-card holo"><span class="tag">${de ? 'Rätsel und Rad' : 'Mystery and Wheel'}</span><h3 class="mt-12">${de ? 'Auflösen und echtes Ziehen.' : 'Reveal and real picks.'}</h3><p>${de ? 'Der Rätselwert versteckt die Antwort bis zum Aufdecken. Das Rotationsrad zieht nur aus Spielen, die du wirklich gespielt hast.' : 'Mystery Metric hides its answer until Reveal. The Rotation Wheel picks only from games you actually played.'}</p></article>
    </div>
    <div class="note-card mt-16"><b>${de ? 'Nur Lesen.' : 'Read only.'}</b> ${de ? '/history liest gespeicherte Sitzungen und ändert keine Roblox-Daten, kauft nichts, handelt nicht und tritt keinen Spielen bei.' : '/history reads stored sessions and changes no Roblox data. It never buys, trades or joins games.'}</div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang, activeKey: 'history', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
