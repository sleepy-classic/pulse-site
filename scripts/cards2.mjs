/* PULSE 2.0.0 drawn cards and examples (profile, friends, history, my data, collection).
   Every value is fixed example data and every card says so on its face.
   Text charts use blocks and braille only, at most 32 cells wide, a blank for a gap,
   a thin mark for zero, a scale line under every heatmap and a time range under every chart. */
import { esc, att } from './ui.mjs';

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

const SCALE_EN = 'Scale: · zero  ░ light  ▒ steady  ▓ high  █ peak  (blank = gap)';
const SCALE_DE = 'Skala: · null  ░ leicht  ▒ mittel  ▓ hoch  █ Spitze  (leer = Lücke)';
const RANGE_EN = `Last 28 days · ${tt('2026-11-23', '23 Nov 2026')} – ${tt('2026-12-20', '20 Dec 2026')}`;
const RANGE_DE = `Letzte 28 Tage · ${tt('2026-11-23', '23. Nov. 2026')} – ${tt('2026-12-20', '20. Dez. 2026')}`;

/* ------------------------------------------------------------------ */
/* Shared example data (all example data)                              */
/* ------------------------------------------------------------------ */
export const PROFILE_HERO = {
  name: 'ExamplePlayer',
  bio: 'Evening builder. Mostly tycoons, sometimes a quick obby.',
  bioLen: 55,
  favourite: 'Harbor Builder',
  level: 18,
  levelPct: 68,
  xp: '2,040 / 3,000 XP',
  top3: [
    { name: 'Harbor Builder', minutes: 560, share: 58 },
    { name: 'Skyforge Tycoon', minutes: 305, share: 32 },
    { name: 'Neon Obby Rush', minutes: 155, share: 16 },
  ],
  accountAge: { en: '2 y 4 m', de: '2 J. 4 M.' },
  accountSince: '2024-08-12',
  accountSinceLabel: { en: '12 Aug 2024', de: '12. Aug. 2024' },
  sessions: 86,
  longestMin: 108,
  topDay: { en: 'Saturday', de: 'Samstag' },
  topHour: '20:00',
  badges: ['First Hour', 'Seven-Day Streak', 'Longest Session', 'Ten Hours'],
  badgesDe: ['Erste Stunde', 'Sieben-Tage-Serie', 'Lange Sitzung', 'Zehn Stunden'],
  milestones: { en: '9 of 26 reached', de: '9 von 26 erreicht' },
  milestoneChips: { en: ['First week', '50 sessions', '10 h counted'], de: ['Erste Woche', '50 Sitzungen', '10 h gezählt'] },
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
  { label: { en: 'Profile settings', de: 'Profil-Einstellungen' }, value: { en: 'Bio · favourite · banner · theme', de: 'Bio · Lieblingsspiel · Banner · Thema' } },
  { label: { en: 'Connections', de: 'Verbindungen' }, value: { en: '3 approved friends', de: '3 freigegebene Freunde' } },
  { label: { en: 'Notes and capsules', de: 'Notizen und Kapseln' }, value: { en: '4 notes · 1 capsule', de: '4 Notizen · 1 Kapsel' } },
];

/* Seven privacy switches. Example states only; the profile default is friends only. */
export const PRIVACY_SWITCHES = [
  { name: { en: 'Profile visibility', de: 'Profilsichtbarkeit' }, state: { en: 'Friends only', de: 'Nur Freunde' }, desc: { en: 'Who can open your profile card. Friends only by default.', de: 'Wer deine Profilkarte öffnen darf. Standardmäßig nur Freunde.' } },
  { name: { en: 'Show stats', de: 'Statistiken zeigen' }, state: { en: 'On', de: 'An' }, desc: { en: 'Time, score, level, records and top games.', de: 'Zeit, Score, Level, Bestwerte und Top-Spiele.' } },
  { name: { en: 'Show play history', de: 'Spielverlauf zeigen' }, state: { en: 'On', de: 'An' }, desc: { en: 'Sessions, heatmaps and history cards.', de: 'Sitzungen, Heatmaps und Verlaufskarten.' } },
  { name: { en: 'Show activity status', de: 'Aktivitätsstatus zeigen' }, state: { en: 'Off', de: 'Aus' }, desc: { en: 'A simple active or quiet line. Never a live Roblox status.', de: 'Eine einfache Zeile aktiv oder ruhig. Nie ein Live-Roblox-Status.' } },
  { name: { en: 'Friend requests', de: 'Freundesanfragen' }, state: { en: 'On', de: 'An' }, desc: { en: 'Whether others can send you a PULSE connection request.', de: 'Ob andere dir eine PULSE-Verbindungsanfrage senden dürfen.' } },
  { name: { en: 'Profile visits', de: 'Profilbesuche' }, state: { en: 'On', de: 'An' }, desc: { en: 'The visits counter on a friend profile.', de: 'Der Besuchszähler auf einem Freundesprofil.' } },
  { name: { en: 'Cheers', de: 'Aufmunterungen' }, state: { en: 'Off', de: 'Aus' }, desc: { en: 'One manual cheer a day from a friend. Off by default.', de: 'Eine manuelle Aufmunterung pro Tag von einem Freund. Standardmäßig aus.' } },
];

export const FRIEND_SUBS = {
  overview: {
    en: { rows: [['Friends', '3 approved'], ['Active this week', '2 friends'], ['Favourites', '1 pinned'], ['Highlights', 'Friend A hit 12 h 20 m']] },
    de: { rows: [['Freunde', '3 freigegeben'], ['Diese Woche aktiv', '2 Freunde'], ['Favoriten', '1 angeheftet'], ['Highlights', 'Freund A schaffte 12 h 20 m']] },
  },
  leaderboard: {
    en: { rows: [['1 · Example friend A', '12 h 20 m'], ['2 · ExamplePlayer', '5 h 00 m'], ['3 · Example friend B', '4 h 10 m']] },
    de: { rows: [['1 · Beispiel-Freund A', '12 h 20 m'], ['2 · ExamplePlayer', '5 h 00 m'], ['3 · Beispiel-Freund B', '4 h 10 m']] },
  },
  discover: {
    en: { rows: [['Shared games', 'Harbor Builder, Skyforge Tycoon'], ['Only you played', 'Neon Obby Rush'], ['Only they played', 'Tidepool Tactics'], ['Mutual friends', '1']] },
    de: { rows: [['Gemeinsame Spiele', 'Harbor Builder, Skyforge Tycoon'], ['Nur du spieltest', 'Neon Obby Rush'], ['Nur sie spielten', 'Tidepool Tactics'], ['Gemeinsame Freunde', '1']] },
  },
  groups: {
    en: { rows: [['Tycoon crew', '3 members · 14 h 20 m'], ['Weekend duo', '2 members · 9 h 10 m']] },
    de: { rows: [['Tycoon crew', '3 Mitglieder · 14 h 20 m'], ['Wochenend-Duo', '2 Mitglieder · 9 h 10 m']] },
  },
  requests: {
    en: { rows: [['Incoming', 'Example friend C · 1 request'], ['Outgoing', 'Example friend D · sent 2 days ago'], ['Accepted', 'Example friend A · 4 Dec 2026']] },
    de: { rows: [['Eingehend', 'Beispiel-Freund C · 1 Anfrage'], ['Ausgehend', 'Beispiel-Freund D · vor 2 Tagen gesendet'], ['Angenommen', 'Beispiel-Freund A · 4. Dez. 2026']] },
  },
};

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
  const cells = calGlyph(-1).repeat(0); // no-op, keeps shape clear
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
  const top = p.top3.map((g, i) => `<div class="g-toprow">
    <span class="g-toprow__rank" aria-hidden="true">0${i + 1}</span>
    <span class="g-toprow__name">${esc(g.name)}</span>
    <span class="g-toprow__bar" aria-hidden="true"><span style="width:${g.share}%"></span></span>
    <b>${dur(g.minutes)}</b>
  </div>`).join('\n    ');
  const badges = (de ? p.badgesDe : p.badges).map((b) => `<span class="g-chip">✓ ${esc(b)}</span>`).join('');
  const milestones = (de ? p.milestoneChips.de : p.milestoneChips.en).map((m) => `<span class="g-chip">${esc(m)}</span>`).join('');
  return `<article class="g-card g-profile" aria-label="${de ? 'PULSE-Profil-Beispielkarte: Banner, Name, Bio, Lieblingsspiel, Levelbalken, Top 3 Spiele, Kontoalter, Abzeichen und Meilensteine' : 'PULSE profile example card: banner, name, bio, pinned favourite game, level bar, top 3 games, account age, badges and milestones'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-banner" data-banner="mesh" aria-hidden="true"><span></span><span></span><span></span></div>
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">■</span>PROFILE</span><span class="tag tag--ghost">${de ? 'Nur Freunde' : 'Friends only'}</span></div>
  <div class="g-profile-top">
    <span class="g-avatar" aria-hidden="true">E</span>
    <div><div class="g-name">${esc(p.name)}</div><span class="g-handle">@${esc(p.name.toLowerCase())} · ${de ? 'verknüpft' : 'linked'}</span></div>
  </div>
  <p class="g-bio">${esc(p.bio)}</p>
  <div class="g-pin"><span aria-hidden="true">▸</span>${de ? 'Angeheftetes Lieblingsspiel' : 'Pinned favourite game'}: <b>${esc(p.favourite)}</b></div>
  <div class="g-level">
    <div class="g-line"><span>${de ? 'Level' : 'Level'} ${p.level} · ${esc(p.xp)}</span><b>${p.levelPct}%</b></div>
    <div class="g-progress" aria-hidden="true"><span style="--p:${p.levelPct}%"></span></div>
  </div>
  <div class="g-subhead">${de ? 'Top 3 Spiele' : 'Top 3 games'}</div>
  <div class="g-top3">${top}</div>
  <div class="g-facts">
    <div><span>${de ? 'Kontoalter' : 'Account age'}</span><b>${esc(de ? p.accountAge.de : p.accountAge.en)}</b><small>${de ? 'seit' : 'since'} ${tt(p.accountSince, de ? p.accountSinceLabel.de : p.accountSinceLabel.en)}</small></div>
    <div><span>${de ? 'Sitzungen' : 'Sessions'}</span><b>${p.sessions}</b><small>${de ? 'gezählt' : 'counted'}</small></div>
    <div><span>${de ? 'Längste Sitzung' : 'Longest session'}</span><b>${dur(p.longestMin)}</b><small>Harbor Builder</small></div>
    <div><span>${de ? 'Top-Tag' : 'Top day'}</span><b>${esc(de ? p.topDay.de : p.topDay.en)}</b><small>${de ? 'Top-Stunde' : 'Top hour'} ${tt('20:00', p.topHour)}</small></div>
  </div>
  <div class="g-subhead">${de ? 'Abzeichen' : 'Badges'}</div>
  <div class="g-chips">${badges}</div>
  <div class="g-subhead">${de ? 'Meilensteine' : 'Milestones'} · ${esc(de ? p.milestones.de : p.milestones.en)}</div>
  <div class="g-chips">${milestones}</div>
  <div class="g-foot"><span>${de ? 'Beispieldaten · Nur Freunde · Kein Live-Status.' : 'Example data · Friends only · No live status.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

export function gCardEditModal(lang = 'en') {
  const de = lang === 'de';
  return `<div class="g-modal" role="group" aria-label="${de ? 'Beispiel für das Bearbeiten-Formular mit vier Feldern' : 'Example Edit profile modal with four fields'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-modal__head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">›</span>${de ? 'PROFIL BEARBEITEN' : 'EDIT PROFILE'}</span><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
  <div class="g-modal__field"><span>${de ? 'Bio · höchstens 150 Zeichen' : 'Bio · 150 characters max'}</span><b>${esc(PROFILE_HERO.bio)}</b><small>${PROFILE_HERO.bioLen} / 150</small></div>
  <div class="g-modal__field"><span>${de ? 'Lieblingsspiel · nur aus gespielten Spielen' : 'Favourite game · from games you played'}</span><b>${de ? 'Harbor Builder' : 'Harbor Builder'} · ▾</b></div>
  <div class="g-modal__field"><span>${de ? 'Banner · feste Auswahl' : 'Banner · fixed set'}</span><div class="g-swatches" aria-hidden="true"><i class="is-on"></i><i></i><i></i></div><small>${de ? 'Mitternachtsnetz · Bauplanraster · Dekofächer' : 'Midnight mesh · Blueprint grid · Deco fan'}</small></div>
  <div class="g-modal__field"><span>${de ? 'Thema und Anzeige · feste Auswahl' : 'Theme and showcase · fixed set'}</span><b>${de ? 'Pulsblau · Top 3 Spiele' : 'Pulse blue · Top 3 games'} · ▾</b></div>
  <p class="g-modal__note">${de ? 'Ein Formular ändert alles. Speichern aktualisiert Karte und Teilen-Bild.' : 'One modal changes it all. Save updates the card and the Share image.'}</p>
  <div class="g-foot"><span>${de ? 'Beispieldaten · Ein Bearbeiten-Formular' : 'Example data · One Edit modal'}</span><b>${de ? 'Privat.' : 'Private.'}</b></div>
</div>`;
}

/* Profile facts beside the card: share image facts and edit modal facts (for pages). */
export const SHARE_FACTS = {
  en: [
    ['Banner and name', 'The same banner and name as your card.'],
    ['Level', 'Your level and level bar from real milestones and achievements.'],
    ['Top 3 games', 'Your three most-played games by counted time.'],
    ['Best streak and score', 'Your best streak and Pulse Score from stored sessions.'],
    ['One footer line', 'One line that says PULSE. Nothing else.'],
  ],
  de: [
    ['Banner und Name', 'Dasselbe Banner und derselbe Name wie auf deiner Karte.'],
    ['Level', 'Dein Level und Levelbalken aus echten Meilensteinen und Abzeichen.'],
    ['Top 3 Spiele', 'Deine drei meistgespielten Spiele nach gezählter Zeit.'],
    ['Beste Serie und Score', 'Deine beste Serie und dein Pulse Score aus gespeicherten Sitzungen.'],
    ['Eine Fußzeile', 'Eine Zeile mit PULSE. Sonst nichts.'],
  ],
};

/* ------------------------------------------------------------------ */
/* COLLECTION                                                          */
/* ------------------------------------------------------------------ */
export function gCardCollection(lang = 'en') {
  const de = lang === 'de';
  const cats = COLLECTION.map((c, i) => `<div class="g-board__row">
    <div class="g-board__top"><span class="g-board__label">${esc(de ? c.name.de : c.name.en)}</span><b>${c.games.length} ${de ? (c.games.length === 1 ? 'Spiel' : 'Spiele') : (c.games.length === 1 ? 'game' : 'games')}</b></div>
    <small class="g-board__date">${c.games.map(esc).join(' · ')}</small>
  </div>`).join('\n  ');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /collection: gespielte Spiele in selbst gemachten Kategorien' : 'Pulse Glass 2 example card for /collection: played games in member-made categories'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">▤</span>COLLECTION</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'DEINE KATEGORIEN' : 'YOUR CATEGORIES'}</div>
  <div class="g-board">${cats}</div>
  <div class="g-line g-line--soft"><span>${de ? 'Nicht einsortiert' : 'Uncategorised'}</span><b>${de ? '0 · alles sortiert' : '0 · all sorted'}</b></div>
  <p class="g-note">${de ? 'Leerer Zustand: „Noch keine Kategorie. Drücke Neue Kategorie.“' : 'Empty state: “No category yet. Press New category.”'}</p>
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
  <div class="g-actions">
    <span class="g-action">◊ ${de ? 'Daten auflisten' : 'List data'}</span>
    <span class="g-action">▤ ${de ? 'Cookie entfernen' : 'Remove cookie'}</span>
    <span class="g-action">↓ ${de ? 'JSON exportieren' : 'Export JSON'}</span>
    <span class="g-action g-action--danger">× ${de ? 'Alles löschen' : 'Delete all'}</span>
  </div>
  <div class="g-foot"><span>${de ? 'Beispieldaten · Cookie nie gezeigt, protokolliert oder exportiert.' : 'Example data · Cookie never shown, logged or exported.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

export function gCardSwitches(lang = 'en') {
  const de = lang === 'de';
  const rows = PRIVACY_SWITCHES.map((s, i) => {
    const on = /^(On|An)$/.test(s.state.en);
    const friends = /Friends only/.test(s.state.en);
    return `<div class="g-switch">
    <div class="g-switch__top"><span class="g-switch__name"><i aria-hidden="true">${String(i + 1).padStart(2, '0')}</i>${esc(de ? s.name.de : s.name.en)}</span><span class="g-switch__state${on ? ' is-on' : ''}${friends ? ' is-friends' : ''}">${esc(de ? s.state.de : s.state.en)}</span></div>
    <small>${esc(de ? s.desc.de : s.desc.en)}</small>
  </div>`;
  }).join('\n  ');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /mydata: sieben Datenschutz-Schalter mit Beispielzuständen' : 'Pulse Glass 2 example card for /mydata: seven privacy switches with example states'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">◊</span>${de ? 'SIEBEN SCHALTER' : 'SEVEN SWITCHES'}</span><span class="tag tag--ghost">${de ? 'Beispielzustände' : 'Example states'}</span></div>
  <div class="g-name">${de ? 'DU ENTSCHEIDEST' : 'YOU CHOOSE'}</div>
  <div class="g-switches">${rows}</div>
  <div class="g-foot"><span>${de ? 'Beispieldaten · Du wählst jeden Schalter.' : 'Example data · You choose each switch.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

/* ------------------------------------------------------------------ */
/* FRIENDS                                                             */
/* ------------------------------------------------------------------ */
const FRIEND_HUB_ROWS = {
  en: [['Overview', '3 friends · 1 request'], ['Leaderboard', '6 sort keys · shared data only'], ['Discover', '2 shared games · 1 mutual friend'], ['Groups', '2 groups · Tycoon crew, Weekend duo'], ['Requests', '1 incoming · 1 outgoing']],
  de: [['Überblick', '3 Freunde · 1 Anfrage'], ['Rangliste', '6 Sortierungen · nur geteilte Daten'], ['Entdecken', '2 gemeinsame Spiele · 1 gemeinsamer Freund'], ['Gruppen', '2 Gruppen · Tycoon crew, Wochenend-Duo'], ['Anfragen', '1 eingehend · 1 ausgehend']],
};

export function gCardFriends(lang = 'en') {
  const de = lang === 'de';
  const rows = FRIEND_HUB_ROWS[lang === 'de' ? 'de' : 'en'].map(([k, v], i) => `<div class="g-board__row">
    <div class="g-board__top"><span class="g-board__label"><i class="g-rank" aria-hidden="true">${i + 1}</i>${esc(k)}</span><b>${esc(v)}</b></div>
  </div>`).join('\n  ');
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte für /friends: fünf Bereiche Überblick, Rangliste, Entdecken, Gruppen und Anfragen' : 'Pulse Glass 2 example card for /friends: five sections Overview, Leaderboard, Discover, Groups and Requests'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">●●</span>FRIENDS</span><span class="tag tag--ghost">${de ? 'Privat' : 'Private'}</span></div>
  <div class="g-name">${de ? 'DEIN FREUNDE-HUB' : 'YOUR FRIENDS HUB'}</div>
  <div class="g-board">${rows}</div>
  <div class="g-note">${de ? 'Eine Verbindung braucht die Zustimmung beider Seiten. Ein Freund sieht nur, was du erlaubst.' : 'A connection needs approval from both sides. A friend sees only what you allow.'}</div>
  <div class="g-foot"><span>${de ? 'Beispieldaten · Nur geteilte Daten zählen.' : 'Example data · Only shared stats count.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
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

export function gCardCompare(lang = 'en') {
  const de = lang === 'de';
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte Freundesvergleich: zwei Profile, zwei 28-Tage-Heatmaps, gemeinsame Spiele, Bestwert-Duelle und Meilensteine' : 'Pulse Glass 2 example card Friend Compare: two profiles, two 28-day heatmaps, shared games, record battles and shared milestones'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">●●</span>COMPARE</span><span class="tag tag--ghost">${de ? 'Nur Freunde' : 'Friends only'}</span></div>
  <div class="g-name">${de ? 'FREUNDESVERGLEICH' : 'FRIEND COMPARE'}</div>
  <div class="g-versus">
    <div><span>ExamplePlayer</span><b>${de ? 'Level 18' : 'Level 18'} · ${de ? 'Score 77' : 'Score 77'}</b><small>${de ? '5 h 00 m diese Woche' : '5 h 00 m this week'}</small></div>
    <div><span>${de ? 'Beispiel-Freund A' : 'Example friend A'}</span><b>${de ? 'Level 18' : 'Level 18'} · ${de ? 'Score 74' : 'Score 74'}</b><small>${de ? '6 h 10 m diese Woche' : '6 h 10 m this week'}</small></div>
  </div>
  <div class="g-heat-title">${de ? '28-Tage-Heatmaps · dieselbe Skala' : '28-day heatmaps · same scale'}</div>
  <div class="g-heats">${heatRows(lang)}</div>
  <div class="g-scale">${esc(de ? SCALE_DE : SCALE_EN)}</div>
  <div class="g-range">${de ? RANGE_DE : RANGE_EN} · ${de ? 'Beispieldaten' : 'example data'}</div>
  <div class="g-subhead">${de ? 'Gemeinsam' : 'Shared'}</div>
  <div class="g-board">
    <div class="g-board__row"><div class="g-board__top"><span class="g-board__label">${de ? 'Gemeinsame Spiele' : 'Shared games'}</span><b>Harbor Builder · Skyforge Tycoon</b></div></div>
    <div class="g-board__row"><div class="g-board__top"><span class="g-board__label">${de ? 'Längste Sitzung' : 'Longest session'}</span><b>${dur(108)} · ${dur(80)}</b></div></div>
    <div class="g-board__row"><div class="g-board__top"><span class="g-board__label">${de ? 'Bester Tag' : 'Best day'}</span><b>${dur(190)} · ${dur(160)}</b></div></div>
    <div class="g-board__row"><div class="g-board__top"><span class="g-board__label">${de ? 'Gemeinsame Meilensteine' : 'Shared milestones'}</span><b>${de ? 'Sieben-Tage-Serie' : 'Seven-Day Streak'}</b></div></div>
    <div class="g-board__row"><div class="g-board__top"><span class="g-board__label">${de ? 'Profilbesuche' : 'Profile visits'}</span><b>4 · ${de ? 'Schalter an' : 'switch on'}</b></div></div>
  </div>
  <div class="g-foot"><span>${de ? 'Beispieldaten · Nur was jeder teilt · Kein Live-Status.' : 'Example data · Only what each allows · No live status.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
</article>`;
}

export function gCardChallenge(lang = 'en') {
  const de = lang === 'de';
  return `<article class="g-card" aria-label="${de ? 'Pulse-Glass-2-Beispielkarte Freundes-Herausforderung: mehr Sitzungen über 7 Tage' : 'Pulse Glass 2 example card Friend Challenge: more sessions over 7 days'}. ${de ? 'Beispieldaten' : 'Example data'}.">
  <div class="g-head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">▲</span>CHALLENGE</span><span class="tag tag--ghost">${de ? 'Beispiel' : 'Example'}</span></div>
  <div class="g-name">${de ? 'MEHR SITZUNGEN' : 'MORE SESSIONS'}</div>
  <div class="g-range">${de ? 'Fenster: 7 Tage' : 'Window: 7 days'} · ${tt('2026-12-14', de ? '14. Dez 2026' : '14 Dec 2026')} – ${tt('2026-12-20', de ? '20. Dez 2026' : '20 Dec 2026')}</div>
  <div class="g-board">
    <div class="g-board__row"><div class="g-board__top"><span class="g-board__label">ExamplePlayer</span><b>14 ${de ? 'Sitzungen' : 'sessions'}</b></div></div>
    <div class="g-board__row"><div class="g-board__top"><span class="g-board__label">${de ? 'Beispiel-Freund A' : 'Example friend A'}</span><b>11 ${de ? 'Sitzungen' : 'sessions'}</b></div></div>
    <div class="g-board__row"><div class="g-board__top"><span class="g-board__label">${de ? 'Stand' : 'Standing'}</span><b>${de ? '+3 · 4 Tage übrig' : '+3 · 4 days left'}</b></div></div>
  </div>
  <div class="g-note">${de ? 'Startet aus echten früheren Werten, läuft 7 Tage, endet sauber mit eingefrorenem Ergebnis. Keine Vorhersage, keine automatische Nachricht.' : 'Starts from real past stats, runs for 7 days and expires cleanly with a frozen result. No prediction and no automatic message.'}</div>
  <div class="g-chips"><span class="g-chip">${de ? 'Sitzungen' : 'Sessions'}</span><span class="g-chip">${de ? 'Längste Sitzung' : 'Longest session'}</span><span class="g-chip">${de ? 'Mehr Spiele' : 'More games'}</span><span class="g-chip">${de ? 'Höherer Score' : 'Higher score'}</span><span class="g-chip">${de ? 'Mehr Abzeichen' : 'More achievements'}</span></div>
  <div class="g-foot"><span>${de ? 'Beispieldaten · Nur echte frühere Werte.' : 'Example data · Real past stats only.'}</span><b>${de ? 'Nur Lesen.' : 'Read only.'}</b></div>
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
    <div class="g-scale">${esc(de ? SCALE_DE : SCALE_EN)}</div>
    <div class="g-range">${de ? 'Ein Monat ·' : 'One month ·'} ${tt('2026-12-01', de ? '1. Dez 2026' : '1 Dec 2026')} – ${tt('2026-12-31', de ? '31. Dez 2026' : '31 Dec 2026')} · ${de ? 'Beispieldaten' : 'example data'}</div>
  </div>`;
}

/* Text example for a Time Capsule compare and export JSON (used on the my-data page). */
export const EXPORT_JSON = `{
  "example": true,
  "export": "pulse-data.json",
  "account": { "name": "ExamplePlayer" },
  "sessions": [ { "game": "Harbor Builder", "minutes": 108 } ],
  "privacy": { "profile": "friends", "activity": false },
  "cookie": "never included"
}`;
