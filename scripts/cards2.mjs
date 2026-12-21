/* PULSE 2.4.0 drawn cards and examples (profile, friends/boards, my data, collection, history).
   Every value is fixed example data and every card says so on its face.
   Bot 2.4.0 truth: one profile card with headshot (420x420), full-body avatar, banner from level, streak
   and best hour, badge strip (6 glyphs + "+N more"), seven numbers and a 60 character tagline. Three
   sharing switches in /settings. Share makes two PNGs only when pressed. */
import { esc, honestyLine } from './ui.mjs';
import { gActions } from './cards3.mjs';

export const EXAMPLE_DATE = { iso: '2026-12-20', en: '20 Dec 2026', de: '20. Dez. 2026' };
const L = (lang, en, de) => (lang === 'de' ? de : en);
export const tt = (iso, label) => `<time datetime="${iso}">${esc(label)}</time>`;

/* Written duration: "2 h 14 m". Never a bare clock time. */
export function dur(min) {
  if (!min) return '0 m';
  const h = Math.floor(min / 60), m = Math.round(min % 60);
  return h ? `${h} h ${String(m).padStart(2, '0')} m` : `${m} m`;
}

/* One text-chart cell set: blank = gap, · = zero, blocks = light to peak. */
const HEAT_A = [-1, 0, 1, 2, 3, 4, 2, 1, 0, -1, 1, 2, 4, 3, 2, 1, 0, 0, 1, 3, 4, 2, 1, 0, -1, 1, 2, 3];
const HEAT_B = [0, 1, 2, 1, 0, -1, 0, 2, 3, 4, 3, 1, 0, 1, 2, 3, 4, 2, 1, 0, -1, 0, 1, 2, 2, 1, 3, 2];
const heatText = (arr) => arr.map((v) => (v < 0 ? ' ' : v === 0 ? '·' : v === 1 ? '░' : v === 2 ? '▒' : v === 3 ? '▓' : '█')).join('');
export const HEAT_28 = { a: heatText(HEAT_A), b: heatText(HEAT_B) };

/* ------------------------------------------------------------------ */
/* Shared example data (all example data)                              */
/* ------------------------------------------------------------------ */
export const PROFILE_HERO = {
  name: 'ExamplePlayer',
  initials: 'EP',
  tagline: 'Evening builder. Tycoons first, then one quick obby.',
  taglineLen: 52,
  taglineMax: 60,
  favourite: 'Harbor Builder',
  level: 18,
  score: 77,
  hours: '42 h 15 m',
  streak: 12,
  bestDay: { en: 'Sat 20 Dec · 3 h 10 m', de: 'Sa 20. Dez. · 3 h 10 m' },
  firstDay: { iso: '2026-11-01', en: '1 Nov 2026', de: '1. Nov. 2026' },
  bestHour: '20:00',
  badges: ['First Hour', 'Seven-Day Streak', 'Long Session', 'Ten Hours', 'Game Explorer', 'Early Bird'],
  badgesDe: ['Erste Stunde', 'Sieben-Tage-Serie', 'Lange Sitzung', 'Zehn Stunden', 'Spiele-Entdecker', 'Früher Vogel'],
  badgeGlyphs: ['✓', '▦', '▲', '●', '◊', '■'],
  more: 5,
  sessions: 86,
};

export const COLLECTION = [
  { name: { en: 'Tycoons', de: 'Tycoons' }, games: ['Harbor Builder', 'Skyforge Tycoon'] },
  { name: { en: 'Short rounds', de: 'Kurze Runden' }, games: ['Neon Obby Rush', 'Mythic Rng'] },
  { name: { en: 'Cozy', de: 'Gemütlich' }, games: ['Pixel Kitchen'] },
];

export const MYDATA_ROWS = [
  { label: { en: 'Linked Roblox account', de: 'Verknüpftes Roblox-Konto' }, value: { en: 'ExamplePlayer · linked', de: 'ExamplePlayer · verknüpft' } },
  { label: { en: 'Cookie', de: 'Cookie' }, value: { en: 'Encrypted vault · AES-256-GCM', de: 'Verschlüsselter Tresor · AES-256-GCM' } },
  { label: { en: 'Play sessions', de: 'Spielsitzungen' }, value: { en: '86 counted', de: '86 gezählt' } },
  { label: { en: 'Profile settings', de: 'Profil-Einstellungen' }, value: { en: 'Tagline · three sharing switches', de: 'Tagline · drei Teilen-Schalter' } },
  { label: { en: 'Connections', de: 'Verbindungen' }, value: { en: '3 approved friends', de: '3 freigegebene Freunde' } },
  { label: { en: 'Notes and capsules', de: 'Notizen und Kapseln' }, value: { en: '4 notes · 1 capsule', de: '4 Notizen · 1 Kapsel' } },
];

/* Three sharing switches in /settings. Example states only; private by default. */
export const PRIVACY_SWITCHES = [
  { name: { en: 'Show headshot', de: 'Headshot zeigen' }, state: { en: 'On', de: 'An' }, desc: { en: 'Your Roblox headshot (420 × 420) and full-body avatar. When off or pending, a drawn initials placeholder shows.', de: 'Dein Roblox-Headshot (420 × 420) und Ganzkörper-Avatar. Bei aus oder lädt ein gezeichneter Initialen-Platzhalter.' } },
  { name: { en: 'Show streak to the server', de: 'Serie an den Server zeigen' }, state: { en: 'Off', de: 'Aus' }, desc: { en: 'Your current streak. When off, no streak number leaves your own card.', de: 'Deine aktuelle Serie. Ist er aus, verlässt keine Serienzahl deine eigene Karte.' } },
  { name: { en: 'Show tagline', de: 'Tagline zeigen' }, state: { en: 'Off', de: 'Aus' }, desc: { en: 'Your tagline of up to 60 characters.', de: 'Deine Tagline bis 60 Zeichen.' } },
];

export const HISTORY_ITEMS = [
  {
    id: 'sessions', glyph: '≡',
    name: { en: 'Sessions', de: 'Sitzungen' },
    line: { en: 'Your finished counted sessions, newest first, with game, date and length.', de: 'Deine beendeten gezählten Sitzungen, neueste zuerst, mit Spiel, Datum und Länge.' },
    example: { en: 'Sat 19 Dec · Harbor Builder · 1 h 48 m', de: 'Sa 19. Dez · Harbor Builder · 1 h 48 m' },
  },
  {
    id: 'notes', glyph: '›',
    name: { en: 'Session Notes', de: 'Sitzungsnotizen' },
    line: { en: 'A private note and up to five tags on a past session. Only you can see them.', de: 'Eine private Notiz und bis zu fünf Tags zu einer früheren Sitzung. Nur du siehst sie.' },
    example: { en: '“Cozy run after work.” · #cozy #evening', de: '„Gemütliche Runde nach der Arbeit.“ · #gemütlich #abend' },
  },
  {
    id: 'capsules', glyph: '◊',
    name: { en: 'Time Capsules', de: 'Zeitkapseln' },
    line: { en: 'Save a snapshot, then compare it after 30 or 90 days.', de: 'Speichere einen Schnappschuss und vergleiche ihn nach 30 oder 90 Tagen.' },
    example: { en: 'Saved 2 h 14 m on 18 Nov 2026 · 30-day compare: +2 h 35 m', de: '2 h 14 m gespeichert am 18. Nov 2026 · 30-Tage-Vergleich: +2 h 35 m' },
  },
  {
    id: 'dna', glyph: '▦',
    name: { en: 'Session DNA', de: 'Sitzungs-DNA' },
    line: { en: 'A habit read from your counted sessions only: quick visits, long sessions, game hopping and focused sessions.', de: 'Ein Gewohnheitsbild nur aus deinen gezählten Sitzungen: kurze Besuche, lange Sitzungen, Spielwechsel und fokussierte Sitzungen.' },
    example: { en: 'Quick visits 6 · Long sessions 4 · Game hopping 2 · Focused 9', de: 'Kurze Besuche 6 · Lange Sitzungen 4 · Spielwechsel 2 · Fokussiert 9' },
  },
  {
    id: 'eras', glyph: '▲',
    name: { en: 'PULSE Eras', de: 'PULSE-Epochen' },
    line: { en: 'Named date ranges by month, with the real totals from that span.', de: 'Benannte Zeiträume pro Monat, mit den echten Summen aus diesem Zeitraum.' },
    example: { en: 'November 2026 · 12 h 40 m · 6 games · 19 active days', de: 'November 2026 · 12 h 40 m · 6 Spiele · 19 aktive Tage' },
  },
  {
    id: 'pairing', glyph: '●●',
    name: { en: 'Pairing Finder', de: 'Paar-Finder' },
    line: { en: 'Games you played on the same day or back to back.', de: 'Spiele, die du am selben Tag oder direkt nacheinander gespielt hast.' },
    example: { en: 'Harbor Builder + Skyforge Tycoon · 5 shared days · 3 back to back', de: 'Harbor Builder + Skyforge Tycoon · 5 gemeinsame Tage · 3 direkt nacheinander' },
  },
  {
    id: 'mystery', glyph: '›',
    name: { en: 'Mystery Metric', de: 'Rätselwert' },
    line: { en: 'One daily question from your real stats. The answer stays hidden until you press Reveal.', de: 'Eine tägliche Frage aus deinen echten Werten. Die Antwort bleibt verborgen, bis du Aufdecken drückst.' },
    example: { en: 'Which weekday holds your longest session? · Reveal: Saturday', de: 'Welcher Wochentag hält deine längste Sitzung? · Aufdecken: Samstag' },
  },
  {
    id: 'wheel', glyph: '◎',
    name: { en: 'Rotation Wheel', de: 'Rotationsrad' },
    line: { en: 'A random pick from games you actually played, with filters from recent to least recent.', de: 'Eine Zufallsauswahl aus Spielen, die du wirklich gespielt hast, mit Filtern von zuletzt bis am längsten her.' },
    example: { en: 'Filter: all 5 games · Pick: Pixel Kitchen', de: 'Filter: alle 5 Spiele · Auswahl: Pixel Kitchen' },
  },
  {
    id: 'calendar', glyph: '▤',
    name: { en: 'Calendar', de: 'Kalender' },
    line: { en: 'One Berlin month per view from real counted plays, with Previous and Next.', de: 'Ein Berliner Monat pro Ansicht aus echten gezählten Läufen, mit Zurück und Weiter.' },
    example: { en: 'December 2026 · 19 active days · 14 h 05 m counted', de: 'Dezember 2026 · 19 aktive Tage · 14 h 05 m gezählt' },
  },
];

const CAL_JUL = [1, 2, 3, 4, 3, 2, 1, 0, -1, 2, 3, 4, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1, 0, 1, 2, 3, 2, 4, 3, 2, 1];
const calGlyph = (v) => (v < 0 ? ' ' : v === 0 ? '·' : v === 1 ? '░' : v === 2 ? '▒' : v === 3 ? '▓' : '█');
function calRows() {
  const days = [calGlyph(-1), ...CAL_JUL.map(calGlyph)]; // Dec 1 2026 is a Tuesday: one blank before it
  const rows = [];
  for (let i = 0; i < days.length; i += 7) rows.push(days.slice(i, i + 7).join('').padEnd(7, ' '));
  return rows.join('\n');
}

/* ------------------------------------------------------------------ */
/* PROFILE                                                             */
/* ------------------------------------------------------------------ */
export function gCardProfileHero(lang = 'en') {
  const de = lang === 'de';
  const p = PROFILE_HERO;
  const names = de ? p.badgesDe : p.badges;
  const badges = p.badgeGlyphs.map((g, i) => `<span class="g-chip"><span aria-hidden="true">${g}</span> ${esc(names[i])}</span>`).join('') + `<span class="g-chip">+${p.more} ${de ? 'mehr' : 'more'}</span>`;
  return `<article class="g-card g-profile" aria-label="${de ? 'PULSE-Profil-Beispielkarte: gezeichneter Headshot, Banner aus Level, Serie und bester Stunde, sechs Abzeichen plus +5 mehr, sieben Zahlen und Tagline bis 60 Zeichen' : 'PULSE profile example card: drawn headshot, banner from level, streak and best hour, six badges plus +5 more, seven numbers and a 60 character tagline'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-banner" data-banner="mesh" aria-hidden="true"><span></span><span></span><span></span></div>
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">■</span>PROFILE</span><span class="tag tag--ghost">Bot 2.4.0</span></div>
  <div class="g-profile-top">
    <span class="g-avatar" aria-hidden="true">${esc(p.initials)}</span>
    <div><div class="g-name">${esc(p.name)}</div><span class="g-handle">@${esc(p.name.toLowerCase())} · ${de ? 'Headshot 420 × 420' : 'Headshot 420 × 420'}</span></div>
  </div>
  <p class="g-bio">“${esc(p.tagline)}” <small>${p.taglineLen} / ${p.taglineMax}</small></p>
  <div class="g-pin"><span aria-hidden="true">▸</span>${de ? 'Banner' : 'Banner'}: ${de ? 'Level' : 'Level'} ${p.level} · ${p.streak} ${de ? 'Tage Serie' : 'day streak'} · ${de ? 'beste Stunde' : 'best hour'} ${tt('20:00', p.bestHour)}</div>
  <div class="g-facts">
    <div><span>${de ? 'Level' : 'Level'}</span><b>${p.level}</b></div>
    <div><span>${de ? 'PULSE Score' : 'PULSE score'}</span><b>${p.score}</b></div>
    <div><span>${de ? 'Spielzeit gesamt' : 'All-time hours'}</span><b>${esc(p.hours)}</b></div>
    <div><span>${de ? 'Aktuelle Serie' : 'Current streak'}</span><b>${p.streak} ${de ? 'Tage' : 'days'}</b></div>
    <div><span>${de ? 'Bester Tag' : 'Best day'}</span><b>${esc(de ? p.bestDay.de : p.bestDay.en)}</b></div>
    <div><span>${de ? 'Lieblingsspiel' : 'Favourite game'}</span><b>${esc(p.favourite)}</b></div>
    <div><span>${de ? 'Erster verfolgter Tag' : 'First tracked day'}</span><b>${tt(p.firstDay.iso, de ? p.firstDay.de : p.firstDay.en)}</b></div>
  </div>
  <div class="g-subhead">${de ? 'Abzeichen' : 'Badges'} · ${de ? '6 gezeigt' : '6 shown'} · +${p.more} ${de ? 'mehr' : 'more'}</div>
  <div class="g-chips">${badges}</div>
  <div class="g-note">${de ? 'Headshot: gezeichnetes Beispiel. Bilder kommen nur aus Roblox-Thumbnails; ein Initialen-Platzhalter erscheint, solange ein Bild lädt oder verborgen ist.' : 'Headshot: drawn example. Images come only from Roblox thumbnails; a drawn initials placeholder shows while an image is pending or hidden.'}</div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Drei Schalter in /settings · Deine Zahlen allein.' : 'Example data · Three switches in /settings · Your numbers only.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
  ${honestyLine()}
</article>`;
}

/* Two PNGs only when pressed; facts beside the cards. */
export const SHARE_FACTS = {
  en: [
    ['Two sizes', '1200 × 630 px and 1080 × 1350 px.'],
    ['Only when pressed', 'Share draws the two PNGs when you press it and never before.'],
    ['Under 900 KB each', 'Both files stay under 900 KB.'],
    ['One footer', 'Both end with the footer “Your numbers only.”.'],
    ['Only your card', 'Your headshot or initials placeholder, name, banner, badge strip, numbers and tagline.'],
  ],
  de: [
    ['Zwei Größen', '1200 × 630 px und 1080 × 1350 px.'],
    ['Nur auf Knopfdruck', 'Teilen zeichnet die zwei PNGs nur beim Drücken, nie vorher.'],
    ['Je unter 900 KB', 'Beide Dateien bleiben unter 900 KB.'],
    ['Eine Fußzeile', 'Beide enden mit der Fußzeile „Your numbers only.“.'],
    ['Nur deine Karte', 'Dein Headshot oder Initialen-Platzhalter, Name, Banner, Abzeichen-Leiste, Zahlen und Tagline.'],
  ],
};

/* ------------------------------------------------------------------ */
/* COLLECTION                                                          */
/* ------------------------------------------------------------------ */
export function gCardCollection(lang = 'en') {
  const de = lang === 'de';
  const cats = COLLECTION.map((c) => `<div class="g-board__row">
    <div class="g-board__top"><span class="g-board__label">${esc(de ? c.name.de : c.name.en)}</span><b>${c.games.length} ${de ? (c.games.length === 1 ? 'Spiel' : 'Spiele') : (c.games.length === 1 ? 'game' : 'games')}</b></div>
    <small class="g-board__date">${c.games.map(esc).join(' · ')}</small>
  </div>`).join('\n  ');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /collection: gespielte Spiele in selbst gemachten Kategorien' : 'Pulse Glass 2 example card for /collection: played games in member-made categories'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">▤</span>COLLECTION</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'DEINE KATEGORIEN' : 'YOUR CATEGORIES'}</div>
  <div class="g-board">${cats}</div>
  <div class="g-line g-line--soft"><span>${de ? 'Nicht einsortiert' : 'Uncategorised'}</span><b>${de ? '0 · alles sortiert' : '0 · all sorted'}</b></div>
  <p class="g-note">${de ? 'Leerer Zustand: „Noch keine Kategorie. Drücke Neue Kategorie.“' : 'Empty state: “No category yet. Press New category.”'}</p>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Kategorien von Mitgliedern gemacht.' : 'Example data · Member-made categories.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

/* ------------------------------------------------------------------ */
/* MY DATA                                                             */
/* ------------------------------------------------------------------ */
export function gCardMyData(lang = 'en') {
  const de = lang === 'de';
  const rows = MYDATA_ROWS.map((r) => `<div class="g-board__row">
    <div class="g-board__top"><span class="g-board__label">${esc(de ? r.label.de : r.label.en)}</span><b>${esc(de ? r.value.de : r.value.en)}</b></div>
  </div>`).join('\n  ');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /mydata: Liste der gespeicherten Daten' : 'Pulse Glass 2 example card for /mydata: list of stored data'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">✓</span>MY DATA</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'WAS PULSE SPEICHERT' : 'WHAT PULSE STORES'}</div>
  <div class="g-board">${rows}</div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Cookie nie gezeigt, protokolliert oder exportiert.' : 'Example data · Cookie never shown, logged or exported.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

export function gCardSwitches(lang = 'en') {
  const de = lang === 'de';
  const rows = PRIVACY_SWITCHES.map((s, i) => {
    const on = /^(On|An)$/.test(s.state.en);
    return `<div class="g-switch">
    <div class="g-switch__top"><span class="g-switch__name"><i aria-hidden="true">${String(i + 1).padStart(2, '0')}</i>${esc(de ? s.name.de : s.name.en)}</span><span class="g-switch__state${on ? ' is-on' : ''}">${esc(de ? s.state.de : s.state.en)}</span></div>
    <small>${esc(de ? s.desc.de : s.desc.en)}</small>
  </div>`;
  }).join('\n  ');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /settings: drei Teilen-Schalter mit Beispielzuständen' : 'Pulse Glass 2 example card for /settings: three sharing switches with example states'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">◊</span>${de ? 'DREI SCHALTER' : 'THREE SWITCHES'}</span><span class="tag tag--ghost">${de ? 'Beispielzustände' : 'Example states'}</span></div>
  <div class="g-name">${de ? 'WAS DU TEILST' : 'WHAT YOU SHARE'}</div>
  <div class="g-switches">${rows}</div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Ein Schalter pro Sache · Kein Hauptschalter.' : 'Example data · One switch per thing · No master switch.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

/* ------------------------------------------------------------------ */
/* FRIENDS AND BOARDS                                                  */
/* ------------------------------------------------------------------ */
export function gCardFriends(lang = 'en') {
  const de = lang === 'de';
  const rows = de
    ? [['Beispiel-Freund A', 'Headshot sichtbar · Serie geteilt · Tagline sichtbar', 'Zugestimmt'], ['ExamplePlayer (du)', 'Headshot sichtbar · Serie geteilt · Tagline aus', 'Zugestimmt'], ['Beispiel-Freund B', 'Headshot verborgen · Initialen-Platzhalter · Serie geteilt', 'Zugestimmt']]
    : [['Example friend A', 'Headshot shown · streak shared · tagline shown', 'Opted in'], ['ExamplePlayer (you)', 'Headshot shown · streak shared · tagline off', 'Opted in'], ['Example friend B', 'Headshot hidden · initials placeholder · streak shared', 'Opted in']];
  const body = rows.map(([name, line, tag]) => `<div class="g-board__row">
    <div class="g-board__top"><span class="g-board__label">${esc(name)}</span><b>${esc(tag)}</b></div>
    <small class="g-board__date">${esc(line)}</small>
  </div>`).join('\n  ');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte Freunde: Liste mit drei zugestimmten Beispielmitgliedern' : 'Pulse Glass 2 example card Friends: list with three opted-in example members'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">●●</span>FRIENDS</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'NUR ZUGESTIMMTE FREUNDE' : 'OPTED-IN FRIENDS ONLY'}</div>
  <div class="g-board">${body}</div>
  <div class="g-note">${de ? 'Nichts wird geteilt, bis das Mitglied es einschaltet. Ein verborgenes Mitglied erscheint nie in einer Liste, einem Board oder einer Zahl.' : 'Nothing is shared until the member turns it on. A hidden member never appears in a list, a board or a count.'}</div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Nur zugestimmte Freunde erscheinen.' : 'Example data · Only opted-in friends appear.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

export function heatRows(lang = 'en') {
  return `<div class="g-heat-wrap">
    <div class="g-heat__label">${L(lang, 'ExamplePlayer', 'ExamplePlayer')}</div>
    <pre class="g-heat" aria-label="${L(lang, 'Example 28-day heatmap for ExamplePlayer. Example data.', 'Beispiel-28-Tage-Heatmap für ExamplePlayer. Beispieldaten.')}">${HEAT_28.a}</pre>
  </div>
  <div class="g-heat-wrap">
    <div class="g-heat__label">${L(lang, 'Example friend A', 'Beispiel-Freund A')}</div>
    <pre class="g-heat" aria-label="${L(lang, 'Example 28-day heatmap for Example friend A. Example data.', 'Beispiel-28-Tage-Heatmap für Beispiel-Freund A. Beispieldaten.')}">${HEAT_28.b}</pre>
  </div>`;
}

/* One board: one metric, one window; every rank carries its own change against last week.
   Compare is a row written in words; leaving is one press, no reason asked. */
export function gCardCompare(lang = 'en') {
  const de = lang === 'de';
  const rows = de
    ? [['1 · Beispiel-Freund A', '7 Tage', '+2 Tage gegen letzte Woche'], ['2 · ExamplePlayer (du)', '5 Tage', '+1 Tag gegen letzte Woche'], ['3 · Beispiel-Freund B', '4 Tage', '−1 Tag gegen letzte Woche']]
    : [['1 · Example friend A', '7 days', '+2 days vs last week'], ['2 · ExamplePlayer (you)', '5 days', '+1 day vs last week'], ['3 · Example friend B', '4 days', '−1 day vs last week']];
  const body = rows.map(([name, val, ch]) => `<div class="g-board__row"><div class="g-board__top"><span class="g-board__label">${esc(name)}</span><b>${esc(val)}</b></div><small class="g-board__date">${esc(ch)}</small></div>`).join('\n    ');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte Board und Vergleich: verfolgte Tage, letzte 7 Tage, drei Ränge mit eigener Änderung gegen letzte Woche, Vergleichszeile in Worten' : 'Pulse Glass 2 example card Board and compare: days tracked, last 7 days, three ranks with own change against last week, a compare row in words'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">▦</span>${de ? 'BOARD' : 'BOARD'}</span><span class="tag tag--ghost">${de ? 'Ein Wert · ein Fenster' : 'One metric · one window'}</span></div>
  <div class="g-name">${de ? 'VERFOLGTE TAGE · LETZTE 7 TAGE' : 'DAYS TRACKED · LAST 7 DAYS'}</div>
  <div class="g-range">${de ? 'Fenster: letzte 7 Tage' : 'Window: last 7 days'} · ${tt('2026-12-14', de ? '14. Dez 2026' : '14 Dec 2026')} – ${tt('2026-12-20', de ? '20. Dez 2026' : '20 Dec 2026')}</div>
  <div class="g-board">
    ${body}
  </div>
  <div class="g-note"><b>${de ? '5 h 00 m diese Woche · 1,4 Stunden mehr als letzte Woche.' : '5 h 00 m this week · 1.4 hours more than last week.'}</b> ${de ? 'Vergleich in Worten. Verlassen: ein Druck, keine Begründung, sofort wirksam.' : 'A compare row in words. Leave: one press, no reason asked, effective at once.'}</div>
  <div class="g-note">${de ? 'Nur zugestimmte Mitglieder. Ein Mitglied ohne Zustimmung steht nicht im Board, nicht einmal als leere Zeile oder in einer Zahl.' : 'Only opted-in members. A member who did not opt in is not in the board, not even as an empty row or a count.'}</div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Jeder Rang trägt seine eigene Änderung.' : 'Example data · Every rank carries its own change.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

/* ------------------------------------------------------------------ */
/* HISTORY                                                             */
/* ------------------------------------------------------------------ */
const HISTORY_HUB_ROWS = {
  en: ['Sessions', 'Notes', 'Capsules', 'Session DNA', 'Eras', 'Pairings', 'Mystery Metric', 'Wheel', 'Calendar'],
  de: ['Sitzungen', 'Notizen', 'Kapseln', 'Sitzungs-DNA', 'Epochen', 'Paare', 'Rätselwert', 'Rad', 'Kalender'],
};

export function gCardHistory(lang = 'en') {
  const de = lang === 'de';
  const rows = HISTORY_HUB_ROWS[lang === 'de' ? 'de' : 'en'].map((n, i) => `<div class="g-board__row g-board__row--tight"><div class="g-board__top"><span class="g-board__label"><i class="g-rank" aria-hidden="true">${i + 1}</i>${esc(n)}</span><span class="g-arrow" aria-hidden="true">›</span></div></div>`).join('\n  ');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /history: neun Bereiche' : 'Pulse Glass 2 example card for /history: nine sections'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">≡</span>HISTORY</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'DEIN SPIELVERLAUF' : 'YOUR PLAY HISTORY'}</div>
  <div class="g-board">${rows}</div>
  ${gActions(lang)}
  <div class="g-foot"><span>${de ? 'Beispieldaten · Notizen nur für dich.' : 'Example data · Notes you only.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

export function historyExample(item, lang = 'en') {
  if (item.id !== 'calendar') return `<p class="hist-example">${esc((lang === 'de' ? item.example.de : item.example.en))}</p>`;
  const de = lang === 'de';
  return `<div class="hist-cal">
    <div class="g-heat__label">${de ? 'Dezember 2026 · Beispielmonat' : 'December 2026 · example month'}</div>
    <pre class="g-cal" aria-label="${de ? 'Beispiel-Kalender Dezember 2026 mit Blöcken für gezählte Spielzeit; Beispieldaten' : 'Example calendar for December 2026 with blocks for counted play; example data'}">Mo Tu We Th Fr Sa Su
${calRows()}</pre>
    <div class="g-scale">${esc(de ? 'Skala: · null  ░ leicht  ▒ mittel  ▓ hoch  █ Spitze  (leer = Lücke)' : 'Scale: · zero  ░ light  ▒ steady  ▓ high  █ peak  (blank = gap)')}</div>
    <div class="g-range">${de ? 'Ein Monat ·' : 'One month ·'} ${tt('2026-12-01', de ? '1. Dez 2026' : '1 Dec 2026')} – ${tt('2026-12-31', de ? '31. Dez 2026' : '31 Dec 2026')} · ${de ? 'Beispieldaten' : 'example data'}</div>
  </div>`;
}

/* Export JSON example (used on the my-data page). */
export const EXPORT_JSON = `{
  "example": true,
  "export": "pulse-data.json",
  "account": { "name": "ExamplePlayer" },
  "sessions": [ { "game": "Harbor Builder", "minutes": 108 } ],
  "sharing": { "showHeadshot": true, "showStreak": false, "showTagline": false },
  "cookie": "never included"
}`;
