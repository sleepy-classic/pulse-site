import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { RETENTION } from './retention.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const CONFIG = JSON.parse(readFileSync(join(ROOT, 'site.config.json'), 'utf8'));
export const SITE_URL = CONFIG.siteUrl.replace(/\/$/, '');
export const ROOT_DIR = ROOT;

export const SITE_VERSION = `v${CONFIG.siteVersion}`;
export const DE_TRANSLATED_KEYS = ['index', 'features', 'commands', 'dm', 'score', 'playground', 'discover', 'compare', 'privacy', 'setup', 'changelog', 'faq', 'about', 'status', 'profile', 'friends', 'history', 'my-data', 'glass', 'profile-card', 'boards', 'what-you-share', 'share-cards', 'commands-demo', 'imprint', 'terms', 'listing', 'roadmap', 'hub', 'portal', 'quests', 'passport', 'search', 'creator', 'game', 'charts', 'pacts', 'tutorial', 'limits', 'alerts'];

/* Old URLs that moved in site 4.0.0. The Worker and the local dev server answer each with a 301 redirect;
   none of these paths is built, listed in the sitemap or counted as a page. */
export const REDIRECTS = [
  { from: '/first-minute', to: '/tutorial#step-2', fromDe: '/de/first-minute', toDe: '/de/tutorial#step-2' },
  { from: '/different', to: '/compare', fromDe: '/de/different', toDe: '/de/compare' },
  { from: '/de/privacy', to: '/de/datenschutz' },
];
export const REDIRECT_PATHS = REDIRECTS.flatMap((r) => (r.fromDe ? [r.from, r.fromDe] : [r.from]));

/* Single facts guard: the site version and command count must match site.config.json.
   Build fails at import time and check.mjs fails on any drift. */
export function factsDrift({ config = CONFIG, commands = COMMANDS, siteVersion = SITE_VERSION } = {}) {
  const errors = [];
  if (siteVersion !== `v${config.siteVersion}`) errors.push(`site version ${siteVersion} does not match config siteVersion ${config.siteVersion}`);
  if (commands.length !== config.botCommands) errors.push(`command registry has ${commands.length} commands, config botCommands is ${config.botCommands}`);
  if (config.botSlotsUsed !== config.botCommands) errors.push(`botSlotsUsed ${config.botSlotsUsed} does not match botCommands ${config.botCommands}`);
  if (!Number.isInteger(config.botTestFiles) || config.botTestFiles < 1) errors.push(`botTestFiles ${config.botTestFiles} must be a positive whole number`);
  if (!Number.isInteger(config.botGlyphs) || config.botGlyphs < 1) errors.push(`botGlyphs ${config.botGlyphs} must be a positive whole number`);
  const names = commands.map((c) => c.name);
  if (new Set(names).size !== names.length) errors.push('command registry has duplicate command names');
  if (typeof config.botCommit !== 'string' || !/^[0-9a-f]{7,40}$/.test(config.botCommit)) errors.push(`botCommit ${config.botCommit} must be a short git commit hash`);
  if (!Number.isInteger(config.botReadCommands) || config.botReadCommands < 1) errors.push(`botReadCommands ${config.botReadCommands} must be a positive whole number`);
  if (!Number.isInteger(config.botWriteCommands) || config.botWriteCommands < 1) errors.push(`botWriteCommands ${config.botWriteCommands} must be a positive whole number`);
  if (config.botReadCommands + config.botWriteCommands !== config.botCommands) errors.push(`read ${config.botReadCommands} + write ${config.botWriteCommands} commands must equal botCommands ${config.botCommands}`);
  const dmRead = commands.filter((c) => c.dm === 'read').length;
  const dmBot = commands.filter((c) => c.dm === 'bot-dm').length;
  const dmWrite = commands.filter((c) => c.dm === 'write').length;
  if (dmRead + dmBot !== config.botReadCommands) errors.push(`command registry has ${dmRead + dmBot} commands that work without a server (${dmRead} read + ${dmBot} bot-DM write), config botReadCommands is ${config.botReadCommands}`);
  if (dmWrite !== config.botWriteCommands) errors.push(`command registry has ${dmWrite} write commands, config botWriteCommands is ${config.botWriteCommands}`);
  if (dmRead + dmBot + dmWrite !== commands.length) errors.push('every command needs dm mode read, bot-dm or write');
  if (typeof config.userInviteUrl !== 'string' || !config.userInviteUrl.includes('scope=applications.commands') || !config.userInviteUrl.includes('integration_type=1')) errors.push('userInviteUrl must use scope applications.commands and integration_type=1');
  return errors;
}

export const ACHIEVEMENTS = [
  { id: 'first_hour', name: 'First Hour', nameDe: 'Erste Stunde', desc: 'Reach 1 hour of counted play.', descDe: 'Erreiche 1 Stunde gezählte Spielzeit.', target: '1h counted', targetDe: '1h gezählt', pattern: [' 3333  ', ' 3  3  ', ' 3  3  ', ' 333333 ', ' 3  3  ', ' 3  3  ', ' 3  3  ', '        '] },
  { id: 'ten_hours', name: 'Ten Hours', nameDe: 'Zehn Stunden', desc: 'Reach 10 hours of counted play.', descDe: 'Erreiche 10 Stunden gezählte Spielzeit.', target: '10h counted', targetDe: '10h gezählt', pattern: ['   44   ', '  4444  ', ' 441144 ', '44111144', ' 441144 ', '  4444  ', '   44   ', '        '] },
  { id: 'twenty_five_hours', name: 'Twenty-Five Hours', nameDe: 'Fünfundzwanzig Stunden', desc: 'Reach 25 hours of counted play.', descDe: 'Erreiche 25 Stunden gezählte Spielzeit.', target: '25h counted', targetDe: '25h gezählt', pattern: ['  2222  ', ' 221122 ', '22111122', '22111122', ' 221122 ', '  2222  ', ' 22  22 ', '        '] },
  { id: 'streak_7', name: 'Seven-Day Streak', nameDe: 'Sieben-Tage-Serie', desc: 'Play on 7 days in a row.', descDe: 'Spiele an 7 Tagen in Folge.', target: '7 days', targetDe: '7 Tage', pattern: [' 111111 ', ' 1    1 ', ' 1 44 1 ', ' 1 44 1 ', ' 1    1 ', ' 1 44 1 ', ' 111111 ', '        '] },
  { id: 'streak_30', name: 'Thirty-Day Streak', nameDe: 'Dreißig-Tage-Serie', desc: 'Play on 30 days in a row.', descDe: 'Spiele an 30 Tagen in Folge.', target: '30 days', targetDe: '30 Tage', pattern: ['   44   ', '  4224  ', ' 422224 ', ' 422224 ', ' 433334 ', '  4334  ', '   44   ', '        '] },
  { id: 'games_25', name: 'Game Explorer', nameDe: 'Spiele-Entdecker', desc: 'See 25 different games.', descDe: 'Sieh dir 25 verschiedene Spiele an.', target: '25 games', targetDe: '25 Spiele', pattern: [' 222222 ', '2 1111 2', '2 1  1 2', '2 1111 2', '2      2', '2 2  2 2', '2 2222 2', ' 222222 '] },
  { id: 'session_3h', name: 'Long Session', nameDe: 'Lange Sitzung', desc: 'Finish one counted session of 3 hours or more.', descDe: 'Beende eine gezählte Sitzung von 3 Stunden oder mehr.', target: '3h session', targetDe: '3h-Sitzung', pattern: ['    22  ', '   222  ', '  2222  ', ' 22222  ', ' 11111  ', ' 11111  ', ' 11111  ', '        '] },
  { id: 'all_weekdays', name: 'Every Weekday', nameDe: 'Jeder Wochentag', desc: 'Play on all 7 weekdays.', descDe: 'Spiele an allen 7 Wochentagen.', target: '7 weekdays', targetDe: '7 Wochentage', pattern: ['1 2 3 4 ', '2 3 4 1 ', '3 4 1 2 ', '4 1 2 3 ', '1 2 3 4 ', '2 3 4 1 ', '3 4 1 2 ', '        '] },
  { id: 'first_day', name: 'First Day', nameDe: 'Erster Tag', desc: 'Finish one counted session on your first tracked day.', descDe: 'Beende eine gezählte Sitzung an deinem ersten verfolgten Tag.', target: '1 counted day', targetDe: '1 gezählter Tag', pattern: ['        ', '  1     ', ' 111    ', '11111   ', ' 111    ', '  1     ', '        ', '        '] },
  { id: 'five_hours', name: 'Five Hours', nameDe: 'Fünf Stunden', desc: 'Reach 5 hours of counted play.', descDe: 'Erreiche 5 Stunden gezählte Spielzeit.', target: '5h counted', targetDe: '5h gezählt', pattern: [' 22222  ', ' 2      ', ' 2      ', ' 22222  ', '     2  ', '     2  ', ' 22222  ', '        '] },
  { id: 'fifty_hours', name: 'Fifty Hours', nameDe: 'Fünfzig Stunden', desc: 'Reach 50 hours of counted play.', descDe: 'Erreiche 50 Stunden gezählte Spielzeit.', target: '50h counted', targetDe: '50h gezählt', pattern: [' 44444  ', ' 4      ', ' 4      ', ' 44444  ', '     4  ', '     4  ', ' 44444  ', '        '] },
  { id: 'hundred_hours', name: 'Hundred Hours', nameDe: 'Hundert Stunden', desc: 'Reach 100 hours of counted play.', descDe: 'Erreiche 100 Stunden gezählte Spielzeit.', target: '100h counted', targetDe: '100h gezählt', pattern: [' 33333  ', ' 3 1 3  ', ' 3333333', '  333   ', '   3    ', '  333   ', ' 33333  ', '        '] },
  { id: 'session_4h', name: 'Four-Hour Session', nameDe: 'Vier-Stunden-Sitzung', desc: 'Finish one counted session of 4 hours or more.', descDe: 'Beende eine gezählte Sitzung von 4 Stunden oder mehr.', target: '4h session', targetDe: '4h-Sitzung', pattern: [' 44444  ', '  4 4   ', '   4    ', '   4    ', '  4 4   ', ' 4   4  ', ' 44444  ', '        '] },
  { id: 'streak_3', name: 'Three-Day Streak', nameDe: 'Drei-Tage-Serie', desc: 'Play on 3 days in a row.', descDe: 'Spiele an 3 Tagen in Folge.', target: '3 days', targetDe: '3 Tage', pattern: ['   2    ', '  222   ', ' 22222  ', '   2    ', '   2    ', '  222   ', ' 22222  ', '        '] },
  { id: 'streak_14', name: 'Fourteen-Day Streak', nameDe: 'Vierzehn-Tage-Serie', desc: 'Play on 14 days in a row.', descDe: 'Spiele an 14 Tagen in Folge.', target: '14 days', targetDe: '14 Tage', pattern: [' 11 11  ', '11111111', ' 11 11  ', ' 11 11  ', '11111111', ' 11 11  ', '        ', '        '] },
  { id: 'streak_60', name: 'Sixty-Day Streak', nameDe: 'Sechzig-Tage-Serie', desc: 'Play on 60 days in a row.', descDe: 'Spiele an 60 Tagen in Folge.', target: '60 days', targetDe: '60 Tage', pattern: ['   33   ', '  3333  ', ' 333333 ', ' 331133 ', ' 331133 ', ' 333333 ', '  3333  ', '   33   '] },
  { id: 'games_10', name: 'Ten Games', nameDe: 'Zehn Spiele', desc: 'See 10 different games.', descDe: 'Sieh dir 10 verschiedene Spiele an.', target: '10 games', targetDe: '10 Spiele', pattern: [' 222222 ', '2      2', '2 1111 2', '2 1  1 2', '2 1111 2', '2      2', ' 222222 ', '        '] },
  { id: 'games_50', name: 'Fifty Games', nameDe: 'Fünfzig Spiele', desc: 'See 50 different games.', descDe: 'Sieh dir 50 verschiedene Spiele an.', target: '50 games', targetDe: '50 Spiele', pattern: [' 444444 ', '4      4', '4 2222 4', '4 2  2 4', '4 2222 4', '4      4', ' 444444 ', '        '] },
  { id: 'weekend_5', name: 'Five Weekends', nameDe: 'Fünf Wochenenden', desc: 'Play on both Saturday and Sunday for 5 weekends.', descDe: 'Spiele an 5 Wochenenden am Samstag und am Sonntag.', target: '5 weekends', targetDe: '5 Wochenenden', pattern: ['11  22  ', '11  22  ', '11  22  ', '        ', ' 3333   ', ' 3333   ', '        ', '        '] },
  { id: 'week_10', name: 'Ten Active Weeks', nameDe: 'Zehn aktive Wochen', desc: 'Reach 3 active days in 10 different weeks.', descDe: 'Erreiche 3 aktive Tage in 10 verschiedenen Wochen.', target: '10 weeks', targetDe: '10 Wochen', pattern: [' 1 1 1  ', '1111111 ', ' 1 1 1  ', ' 1 1 1  ', '1111111 ', ' 1 1 1  ', ' 1 1 1  ', '        '] },
  { id: 'early_bird', name: 'Early Bird', nameDe: 'Früher Vogel', desc: 'Finish a counted session before 09:00 Berlin.', descDe: 'Beende eine gezählte Sitzung vor 09:00 Uhr Berliner Zeit.', target: 'before 09:00', targetDe: 'vor 09:00', pattern: ['   1    ', ' 1 1 1  ', '  111   ', '1111111 ', '  111   ', ' 1 1 1  ', '   1    ', '        '] },
  { id: 'night_owl', name: 'Night Owl', nameDe: 'Nachteule', desc: 'Finish a counted session after 22:00 Berlin.', descDe: 'Beende eine gezählte Sitzung nach 22:00 Uhr Berliner Zeit.', target: 'after 22:00', targetDe: 'nach 22:00', pattern: ['  222 2 ', ' 22     ', '22   2  ', '22      ', '22   2  ', ' 22     ', '  222 2 ', '        '] },
  { id: 'variety_week', name: 'Variety Week', nameDe: 'Abwechslungswoche', desc: 'Play 5 different games in one week.', descDe: 'Spiele in einer Woche 5 verschiedene Spiele.', target: '5 games in a week', targetDe: '5 Spiele in einer Woche', pattern: ['1 2 1 2 ', ' 2 1 2 1', '1 2 1 2 ', ' 2 1 2 1', '1 2 1 2 ', ' 2 1 2 1', '1 2 1 2 ', '        '] },
  { id: 'perfect_week', name: 'Full Week', nameDe: 'Volle Woche', desc: 'Count play on all 7 days of one week.', descDe: 'Zähle an allen 7 Tagen einer Woche Spielzeit.', target: '7 days in a week', targetDe: '7 Tage in einer Woche', pattern: ['1111111 ', '1     1 ', '1 333 1 ', '1 3 3 1 ', '1 333 1 ', '1     1 ', '1111111 ', '        '] },
];

/* ------------------------------------------------------------------ */
/* Real bot commands, 0.11.0. Source: sleepy-classic/roblox-tracker    */
/* ------------------------------------------------------------------ */
export const COMMANDS = [
  {
    name: 'now', glyph: '●', cat: 'play', catLabel: 'Play', access: 'Member', visibility: 'Public card (owner\'s server or DMs)',
    line: 'Live check: playing now with time in game, offline with last online, or the exact reason Roblox did not answer.',
    options: [], example: '/now', note: 'Says "Presence needs the account cookie." when the cookie is missing.',
  },
  {
    name: 'today', glyph: '◊', cat: 'play', catLabel: 'Play', access: 'Member', visibility: 'Public card (owner\'s server or DMs)',
    line: 'Counted play today, sessions, quick looks and your top game. Shows a compact records block with a See all records button.',
    options: [], example: '/today', note: 'An open session shows "Not counted yet". The compact records block shows your best day and days in a row.'
  },
  {
    name: 'week', glyph: '≡', cat: 'play', catLabel: 'Play', access: 'Member', visibility: 'Public card (owner\'s server or DMs)',
    line: 'Last 7 days: total, the 7-day and 28-day daily average together, sessions, quick looks, active days and a bar chart.',
    options: [], example: '/week', note: 'With no play yet, it shows true zero fields and a clean zero chart.',
  },
  {
    name: 'pulse', glyph: '●', cat: 'cards', catLabel: 'Pulse Glass 2', access: 'Member', visibility: 'Always private',
    line: 'Pulse Glass 2 hero card: Pulse Score out of 100, band word, today so far, streak and goal progress. Shows a compact records block with a See all records button. Pick the view with view and drop extra fields with compact.',
    options: [{ name: 'view', text: 'day · 7d · 28d (default: day)' }, { name: 'compact', text: 'true shows the short card with fewer fields' }],
    example: '/pulse view:7d compact:true', note: 'Built on the Pulse Core engine. Play habits only. Not health advice. Every view states its window in words and shows the 7-day and 28-day averages together where it shows an average.',
  },
  {
    name: 'timeline', glyph: '≡', cat: 'cards', catLabel: 'Pulse Glass 2', access: 'Member', visibility: 'Always private',
    line: 'Last 7 Berlin days as one private card with a session bar row per day, gaps kept as gaps.',
    options: [], example: '/timeline', note: 'Quick looks are listed separately as a small count, never as play time.',
  },
  {
    name: 'heatmap', glyph: '▦', cat: 'cards', catLabel: 'Pulse Glass 2', access: 'Member', visibility: 'Always private',
    line: 'An 8-week weekday grid and a weekday-by-hour grid on one private card, with your busiest hour and weekday.',
    options: [], example: '/heatmap', note: 'Says "Not enough play time yet to see a pattern." when data is sparse.',
  },
  {
    name: 'stats', glyph: '↑', cat: 'stats', catLabel: 'Stats', access: 'Member', visibility: 'Public card (owner\'s server or DMs)',
    line: 'All-time play, level and XP, streak, records, monthly spotlight, habits and goal progress, with 5 views. Shows a compact records block with a See all records button.',
    options: [{ name: 'view', text: 'all · today · yesterday · week · year (default: all)' }],
    example: '/stats view:week', note: 'Week view shows last week and the change; buttons switch views in place.',
  },
  {
    name: 'top', glyph: '■', cat: 'stats', catLabel: 'Stats', access: 'Member', visibility: 'Public card (owner\'s server or DMs)',
    line: 'Top 5 games by counted time with plain-text share bars; a select menu compares two games.',
    options: [], example: '/top', note: 'Ties and zero states stay as words, not guessed bars.',
  },
  {
    name: 'last', glyph: '◊', cat: 'stats', catLabel: 'Stats', access: 'Member', visibility: 'Public card (owner\'s server or DMs)',
    line: 'Your most recent finished play or quick look, with a TYPE field and optional game filter.',
    options: [{ name: 'game', text: 'game name (autocomplete, optional)' }],
    example: '/last game:Harbor Builder', note: 'Counted session and quick look are named in plain words.',
  },
  {
    name: 'trending', glyph: '↑', cat: 'discover', catLabel: 'Discover', access: 'Member', visibility: 'Public card (owner\'s server or DMs)',
    line: 'Top 10 trending Roblox games with players now, move markers, NEW TO YOU or PLAYED labels and a new-only filter.',
    options: [{ name: 'filter', text: 'all · new (default: all)' }],
    example: '/trending filter:new', note: 'Uses public Roblox Explore data with a random session id on both calls.',
  },
  {
    name: 'news', glyph: '›', cat: 'discover', catLabel: 'Discover', access: 'Member', visibility: 'Public card (owner\'s server or DMs)',
    line: 'Up to 3 recent official Roblox Developer Forum announcements with category and keyword filters.',
    options: [{ name: 'category', text: 'all · updates · events · community' }, { name: 'query', text: 'keyword in titles and summaries (optional)' }],
    example: '/news category:updates query:event', note: 'Link buttons "Read 1 →" open the source post.',
  },
  {
    name: 'profile', glyph: '■', cat: 'social', catLabel: 'Profile', access: 'Member', visibility: 'Always private',
    line: 'Your PULSE profile card, with two subcommands: share posts your two share PNGs in your saved channel or a channel you pick; settings saves the channel that /profile share posts in.',
    options: [{ name: 'share [channel]', text: 'post the two share PNGs in your saved channel or a picked channel' }, { name: 'settings [channel]', text: 'save one channel for /profile share posts' }], example: '/profile settings channel:#pulse', note: '/profile settings saves one share channel. /profile share posts the share PNG(s) there with the existing caption and attachment description; a gone or unwritable channel gives one private picker line with a fresh channel select. Share makes two PNGs only when asked: 1200x630 and 1080x1350, 112 KB and 183 KB, both under 900 KB with the footer "Your numbers only.". Images come only from Roblox thumbnails; a drawn initials placeholder shows while an image is pending or hidden. PULSE never shows a money figure or an estimated revenue.',
    de: {
      catLabel: 'Profil', access: 'Mitglied', visibility: 'Immer privat',
      line: 'Deine PULSE-Profilkarte, mit zwei Unterbefehlen: share postet deine zwei Teilen-PNGs in deinem gespeicherten oder einem gewählten Kanal; settings speichert den Kanal, in dem /profile share postet.',
      note: '/profile settings speichert einen Teilen-Kanal. /profile share postet die Teilen-PNG(s) dort mit der bestehenden Bildunterschrift und Bildbeschreibung; ist der Kanal weg oder nicht beschreibbar, kommt eine private Auswahlzeile mit neuer Kanalauswahl. share erzeugt nur auf Knopfdruck zwei PNGs: 1200x630 und 1080x1350, 112 KB und 183 KB, beide unter 900 KB mit der Fußzeile „Your numbers only.“. Bilder kommen nur aus Roblox-Thumbnails; ein gezeichneter Initialen-Platzhalter erscheint, solange ein Bild lädt oder verborgen ist. PULSE zeigt nie einen Geldbetrag oder einen geschätzten Umsatz.',
      optionsDe: ['share [Kanal]: die zwei Teilen-PNGs im gespeicherten oder gewählten Kanal posten', 'settings [Kanal]: einen Kanal für /profile share speichern'],
    },
  },
  {
    name: 'ask', glyph: '●', cat: 'ai', catLabel: 'Ask AI', access: 'Member', visibility: 'Always private',
    line: 'Private AI chat about your own tracked facts, in plain English, with a plain data fallback.',
    options: [{ name: 'question', text: 'required · 3–500 characters' }],
    example: '/ask question:What does my week look like?', note: 'AI gets compact facts only: never the cookie, tokens, file paths or other members.',
  },
  {
    name: 'alerts', glyph: '▲', cat: 'alerts', catLabel: 'Alerts', access: 'Member', visibility: 'Always private',
    line: 'Your own alerts: one daily digest card at 20:00 Berlin by default, at most one a day, and it never pings anyone. Change the digest time or the quiet hours, send one test card, and switch the nightly streak-at-risk warning on or off (off by default).',
    options: [{ name: 'on | off', text: 'turn your own alerts on or off' }, { name: 'time', text: 'change the daily digest time (default: 20:00 Berlin)' }, { name: 'test', text: 'one example card, only you can see it' }, { name: 'quiet', text: 'quiet hours 23:00–08:00 Berlin: mute optional cards' }, { name: 'streak on | off', text: 'nightly warning when a streak is at risk, at most once a day, off by default' }],
    example: '/alerts time', note: 'The daily digest arrives once a day at 20:00 Berlin by default. Quiet hours run 23:00–08:00 Berlin; held cards are dropped, never sent late. Hard cap: one digest a day at most, 1 optional card a day and 3 a week. No @everyone ever: alerts never ping a role or the whole server. Recovery: if PULSE was down, the next card says in one short line that the time is unknown, and it never blames Roblox. Exactly two alert kinds: a watched game opened again, and a record or milestone passed. The streak-at-risk warning runs after 18:00 local, at most once a day, when at least 2 hours remain before midnight and today has no counted play; it has one "Show my streak" button and stays off until /alerts streak on. Alerts are always a private reply to you, never a DM you did not ask for. Alert cards show the clean game name, with a bracket tag or emoji group on a small second line, never inside the title.',
    de: {
      catLabel: 'Alarme', access: 'Mitglied', visibility: 'Immer privat',
      line: 'Deine eigenen Alarme: eine Tages-Digest-Karte standardmäßig um 20:00 Berlin, höchstens eine am Tag, und sie pingt niemanden. Ändere die Digest-Uhrzeit oder die Ruhezeiten, sende eine Testkarte und schalte die nächtliche Warnung bei gefährdeter Serie ein oder aus (Standard: aus).',
      note: 'Der Tages-Digest kommt einmal am Tag standardmäßig um 20:00 Berlin. Die Ruhezeiten laufen von 23:00 bis 08:00 Berlin; zurückgehaltene Karten werden verworfen, nie später gesendet. Höchstens ein Digest am Tag, 1 optionale Karte pro Tag und 3 pro Woche. Nie @everyone: Alarme pingen nie eine Rolle und nie den ganzen Server. Erholung: War PULSE aus, sagt die nächste Karte in einer kurzen Zeile, dass die Uhrzeit unbekannt ist, und beschuldigt nie Roblox. Genau zwei Alarmarten: ein beobachtetes Spiel wurde wieder geöffnet, und ein Bestwert oder Meilenstein wurde erreicht. Die Warnung bei gefährdeter Serie läuft nach 18:00 Ortszeit, höchstens einmal am Tag, wenn mindestens 2 Stunden bis Mitternacht bleiben und heute noch keine gezählte Spielzeit da ist; sie hat einen Knopf „Zeige meine Serie“ und bleibt aus, bis /alerts streak on gesetzt ist. Alarme sind immer eine private Antwort an dich, nie eine DM, die du nicht angefordert hast. Alarmkarten zeigen den klaren Spielnamen, mit einem Klammer-Tag oder einer Emoji-Gruppe in einer kleinen zweiten Zeile, nie im Titel.',
      optionsDe: ['eigene Alarme ein- oder ausschalten', 'time: die Tages-Digest-Uhrzeit ändern (Standard: 20:00 Berlin)', 'eine Beispielkarte, nur du siehst sie', 'quiet: Ruhezeiten 23:00–08:00 Berlin, optionale Karten stumm', 'streak on | off: nächtliche Warnung bei gefährdeter Serie, höchstens einmal am Tag, Standard aus'],
    },
  },
  {
    name: 'played', glyph: '■', cat: 'owner', catLabel: 'Owner', access: 'Owner only', visibility: 'Always private',
    line: 'Paste games played before tracking so the played list and NEW TO YOU labels stay honest.',
    options: [{ name: 'games', text: 'names separated by commas or new lines' }, { name: 'clear', text: 'true removes names you pasted' }],
    example: '/played games:"Game One, Game Two"', note: 'Clearing pasted names never removes games from tracked sessions.',
  },
  {
    name: 'health', glyph: '●', cat: 'owner', catLabel: 'Owner', access: 'Owner only', visibility: 'Always private',
    line: 'Private health card: uptime, memory, stored sessions, cookie state (Set or Not set), read-only switch and polls.',
    options: [], example: '/health', note: 'Never shows the cookie value, only whether it is set.',
  },
  {
    name: 'review', glyph: '▦', cat: 'owner', catLabel: 'Owner', access: 'Owner only', visibility: 'Always private',
    line: 'One private card with every non-empty section: account, plays, records, checks, alerts and an AI ask button.',
    options: [], example: '/review', note: 'Uses the review blue accent and stays under 1,800 characters plus fields.',
  },
  {
    name: 'help', glyph: '›', cat: 'help', catLabel: 'Help', access: 'Member', visibility: 'Always private',
    line: 'Private help hub with a topic menu: Start here, Rules, Commands, Play tracking, Alerts, Privacy, Overview and What\'s new. Rules states: PULSE never buys, trades, joins games, sends messages or adds friends. The hub links the live demo and adds an account line with the user link: add PULSE to your own Discord account with the applications.commands scope only and 27 read commands work in DMs, group DMs and any server; /forget works in the bot DM after one confirm press. The Play tracking topic adds: "A day Roblox does not answer is marked unknown, and a run continues across it."',
    options: [], example: '/help', note: 'The Commands topic lists the real slash commands, not a hardcoded list. The Rules topic repeats: never buys, trades, joins games, sends messages or adds friends. The Play tracking topic includes: "A day Roblox does not answer is marked unknown, and a run continues across it." /help and the setup card link the live demo: https://pulse-li3x7n.freebuff.site/commands/demo. The account line says the account link is the same app with integration_type=1, and /dm shows the two steps.',
  },
  {
    name: 'settings', glyph: '◊', cat: 'settings', catLabel: 'Settings', access: 'Member', visibility: 'Always private',
    line: 'Set play goals, alert presets, watch games and your language. Pick English or Deutsch under language; numbers, dates and time follow it.',
    options: [{ name: 'watch', text: 'add a game to the watchlist (autocomplete)' }, { name: 'unwatch', text: 'remove a game from the watchlist' }, { name: 'language', text: 'English · Deutsch (default: English)' }],
    example: '/settings language:de', note: 'Language is saved per person and members may change only the language here. The confirmation card arrives in the new language. de-DE uses 1.234,5 for numbers, TT.MM.JJJJ for dates and 24-hour time. The watchlist picker matches both the raw name and the clean name, and suggestions fill in the clean name. Other settings stay with the owner.',
  },
  {
    name: 'foryou', glyph: '◈', cat: 'discover', catLabel: 'Discover', access: 'Member', visibility: 'Public card (owner\'s server or DMs)',
    line: 'Three games from trending sorts in your top played genres this month, built from your own counted playtime only, with sponsored rows marked.',
    options: [], example: '/foryou', note: 'Reads only your own counted playtime this month. Cached 15 minutes; on 429 it shows older data with the fetch time and a clear line.',
    de: {
      catLabel: 'Entdecken', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Besitzers oder DMs)',
      line: 'Drei Spiele aus Trend-Sortierungen in deinen meistgespielten Genres dieses Monats, nur aus deiner eigenen gezählten Spielzeit, gesponserte Zeilen markiert.',
      note: 'Liest nur deine eigene gezählte Spielzeit dieses Monats. 15 Minuten zwischengespeichert; bei 429 erscheinen ältere Daten mit Abrufzeit und klarer Zeile.',
    },
  },
  {
    name: 'privacy', glyph: '■', cat: 'settings', catLabel: 'Privacy', access: 'Member', visibility: 'Always private',
    line: 'See what PULSE stores, what it never sees and how long data stays. Only you can see it.',
    options: [], example: '/privacy',
    note: `Read-only card with four stored rows and four never rows: raw sessions ${RETENTION.rawSessionMonths} months, play rows ${RETENTION.rawPlayDays} days, usage events ${RETENTION.usageDays} days, deletion tombstones ${RETENTION.tombstoneHours} hours and exports ${RETENTION.exportHours} hour. Never: message content, member lists, the Roblox password, the Discord token, no tracking cookies and no ads. Buttons: privacy mode on/off, your status card and /forget.`,
    de: {
      catLabel: 'Datenschutz', access: 'Mitglied', visibility: 'Immer privat',
      line: 'Sieh, was PULSE speichert, was es nie sieht und wie lange Daten bleiben. Nur du siehst die Karte.',
      note: `Nur-Lese-Karte mit vier Gespeichert-Zeilen und vier Nie-Zeilen: rohe Sitzungen ${RETENTION.rawSessionMonths} Monate, Spielzeilen ${RETENTION.rawPlayDays} Tage, Nutzungsereignisse ${RETENTION.usageDays} Tage, Lösch-Tombstones ${RETENTION.tombstoneHours} Stunden und Exporte ${RETENTION.exportHours} Stunde. Nie: Nachrichteninhalte, Mitgliederlisten, das Roblox-Passwort, der Discord-Token, keine Tracking-Cookies und keine Werbung. Knöpfe: Privatmodus an/aus, deine Statuskarte und /forget.`,
    },
  },
];

/* 0.11.0 adds four progress commands. German copy for the /de/ pages lives here. */
const NEW_COMMANDS = [
  {
    name: 'records', glyph: '↑↑', cat: 'progress', catLabel: 'Progress', access: 'Owner only', visibility: 'Always private',
    line: 'Owner-only records card with two views: This week and All time. The current run sits largest above seven Mon-Sun marks: filled played, hollow missed, dotted today open; an unknown day uses the block glyph ▒, never a missed mark.',
    options: [], example: '/records', note: 'Built from the cached store only, with no Roblox call. Two buttons, This week and All time, swap the view and edit nothing. The next mark comes from 1, 3, 7, 14, 30, 60, 100 and 365 days; a best-run sentence after a miss never says lost. Recovery copy is two short lines: "You played 2 days ago." and "A play today starts a new run." Unknown days use the block glyph ▒ and are skipped, so a run continues across them.',
    de: {
      catLabel: 'Fortschritt', access: 'Nur Inhaber', visibility: 'Immer privat',
      line: 'Bestwerte-Karte nur für den Inhaber mit zwei Ansichten: Diese Woche und Allzeit. Die aktuelle Serie steht am größten über sieben Mo–So-Marken: gefüllt gespielt, hohl verpasst, gepunktet heute offen; ein unbekannter Tag trägt die Blockmarke ▒, nie die Marke für verpasst.',
      note: 'Nur aus dem gespeicherten Cache gebaut, ohne Roblox-Aufruf. Zwei Knöpfe, Diese Woche und Allzeit, wechseln die Ansicht und ändern nichts. Die nächste Marke kommt aus 1, 3, 7, 14, 30, 60, 100 und 365 Tagen; ein Satz zur besten Serie nach einer Pause sagt nie verloren. Die Erholungszeilen sind zwei kurze Zeilen: „Du hast vor 2 Tagen gespielt.“ und „Ein Spiel heute startet einen neuen Lauf.“ Unbekannte Tage tragen die Blockmarke ▒ und werden übersprungen, sodass ein Lauf über sie hinweggeht.',
    },
  },
  {
    name: 'badges', glyph: '◆', cat: 'progress', catLabel: 'Progress', access: 'Owner only', visibility: 'Always private',
    line: 'Owner-only milestone badges: earned badges show, and the next one is greyed but readable.',
    options: [], example: '/badges', note: 'Built from the cached store only, with no Roblox call. Each badge name is two words at most. Badges come only from stored counted sessions, never from guesses.',
    de: {
      catLabel: 'Fortschritt', access: 'Nur Inhaber', visibility: 'Immer privat',
      line: 'Meilenstein-Abzeichen nur für den Inhaber: verdiente Abzeichen werden gezeigt, das nächste ist ausgegraut, aber lesbar.',
      note: 'Nur aus dem gespeicherten Cache gebaut, ohne Roblox-Aufruf. Jeder Abzeichenname hat höchstens zwei Wörter. Abzeichen kommen nur aus gespeicherten gezählten Sitzungen, nie aus Vermutungen.',
    },
  },
  {
    name: 'achievements', glyph: '✓', cat: 'progress', catLabel: 'Progress', access: 'Member', visibility: 'Always private',
    line: 'Badges earned from real counted sessions, with progress, the full 24-badge catalogue and a sort control. Shows a compact records block with a See all records button.',
    options: [{ name: 'sort', text: 'catalogue · done · progress · locked (default: catalogue)' }],
    example: '/achievements sort:progress', note: 'Shows progress (3 of 7 in the example) and 24 total. No invented badges. The compact records block shows your best day and days in a row.',
    de: {
      catLabel: 'Fortschritt', access: 'Mitglied', visibility: 'Immer privat',
      line: 'Abzeichen aus echten gezählten Sitzungen, mit Fortschritt, dem ganzen 24er-Katalog und einer Sortierung. Zeigt einen kompakten Bestwerte-Block mit dem Knopf „See all records“.',
      note: 'Zeigt Fortschritt (im Beispiel 3 von 7) und 24 insgesamt. Keine erfundenen Abzeichen. Der kompakte Bestwerte-Block zeigt deinen besten Tag und Tage in Folge.',
      optionsDe: ['catalogue · done · progress · locked (Standard: catalogue)'],
    },
  },
  {
    name: 'goals', glyph: '▲', cat: 'progress', catLabel: 'Progress', access: 'Member', visibility: 'Always private',
    line: 'Set one weekly goal, one optional daily goal and an optional target for one game, see the time left this week and use Set and Clear buttons. Shows a compact records block with a See all records button. A missed day is never punished.',
    options: [{ name: 'weekly_hours', text: 'weekly target in hours, 1–168 (optional)' }, { name: 'daily_minutes', text: 'daily target in minutes, 1–1440 (optional)' }, { name: 'game', text: 'one game for a per-game target (autocomplete)' }, { name: 'game_hours', text: 'weekly hours target for that game (optional)' }, { name: 'clear_game', text: 'true removes the per-game target' }],
    example: '/goals weekly_hours:8 daily_minutes:60 game:Harbor Builder game_hours:4', note: 'In the example, 2h 10m is left this week. Open plays count only after they finish. clear_game removes only the game target, not your weekly or daily goal.',
    de: {
      catLabel: 'Fortschritt', access: 'Mitglied', visibility: 'Immer privat',
      line: 'Setze ein Wochenziel und ein optionales Tagesziel, sieh die restliche Zeit diese Woche und nutze Setzen- und Leeren-Knöpfe. Zeigt einen kompakten Bestwerte-Block mit dem Knopf „See all records“. Ein verpasster Tag wird nie getadelt.',
      note: 'Im Beispiel bleiben diese Woche 2h 10m. Offene Sitzungen zählen erst nach dem Ende.',
      optionsDe: ['Wochenziel in Stunden, 1–168 (optional)', 'Tagesziel in Minuten, 1–1440 (optional)'],
    },
  },
  {
    name: 'streak', glyph: '≡', cat: 'progress', catLabel: 'Progress', access: 'Member', visibility: 'Always private',
    line: 'Days in a row with at least one counted session, shown as a 14-day mark row with current and best streak. Shows a compact records block with a See all records button.',
    options: [], example: '/streak', note: 'Today counts, and yesterday keeps the streak alive until today ends. The compact records block shows your best day and days in a row.',
    de: {
      catLabel: 'Fortschritt', access: 'Mitglied', visibility: 'Immer privat',
      line: 'Tage in Folge mit mindestens einer gezählten Sitzung, als 14-Tage-Reihe mit aktueller und bester Serie. Zeigt einen kompakten Bestwerte-Block mit dem Knopf „See all records“.',
      note: 'Heute zählt, und gestern hält die Serie bis zum Tagesende am Leben. Der kompakte Bestwerte-Block zeigt deinen besten Tag und Tage in Folge.',
    },
  },
];
COMMANDS.push(...NEW_COMMANDS);

/* 2.0.0: /radar and /recap from 1.0.0, plus the four 2.0 commands. */
const COMMANDS_20 = [
  {
    name: 'radar', glyph: '◎', cat: 'discover', catLabel: 'Discover', access: 'Member', visibility: 'Always private',
    line: 'Discover Roblox games: trending, upcoming, top rated or by keyword, plus the shelves radar board. Up to 5 per page with players, rating and a drawn genre glyph.',
    options: [{ name: 'trending', text: 'five trending Roblox games with players, rating and first seen' }, { name: 'upcoming', text: 'five up-and-coming games' }, { name: 'rated', text: 'five top-rated games' }, { name: 'keyword', text: 'text: keyword, 1–36 characters' }, { name: 'shelves', text: 'the radar board: read time, shelves back, rows, unique games, several lists, movers this hour, and floor for the player floor (default 500)' }],
    example: '/radar trending', note: 'Real public Explore data with no cookie. 10-minute cache, at most four card actions (Refresh, Chart, Overview, Window), and one optional AI line from numbers only. /radar shelves shows the radar board with read time, shelves back, rows, unique games, several lists and a Movers this hour block; /radar shelves floor changes the player floor (default 500). Rows and alerts show the clean game name: a bracket tag or emoji group moves to a small second line, in the order it appeared. Search matches both the raw name and the clean name.',
    de: {
      catLabel: 'Entdecken', access: 'Mitglied', visibility: 'Immer privat',
      line: 'Entdecke Roblox-Spiele: trendend, aufkommend, top bewertet oder per Stichwort, dazu das Regal-Radar-Board. Bis zu 5 pro Seite mit Spielern, Bewertung und gezeichnetem Genre-Glyph.',
      note: 'Echte öffentliche Explore-Daten ohne Cookie. 10-Minuten-Cache, höchstens vier Kartenaktionen (Aktualisieren, Diagramm, Überblick, Fenster) sowie eine optionale KI-Zeile nur aus Zahlen. /radar shelves zeigt das Radar-Board mit Lesezeit, zurückgemeldeten Regalen, Zeilen, eindeutigen Spielen, mehreren Listen und einem Block „Movers this hour“; /radar shelves floor ändert die Spielergrenze (Standard 500). Zeilen und Alarme zeigen den klaren Spielnamen: Ein Klammer-Tag oder eine Emoji-Gruppe rückt in eine kleine zweite Zeile, in der Reihenfolge, in der es erschien. Die Suche passt auf den rohen Namen und den klaren Namen.',
      optionsDe: ['trendend: fünf trendende Spiele mit Spielern, Bewertung und erster Sichtung', 'aufkommend: fünf aufkommende Spiele', 'bewertet: fünf Top-bewertete Spiele', 'Stichwort: text: 1–36 Zeichen', 'Regale: das Radar-Board mit Lesezeit, zurückgemeldeten Regalen, Zeilen, eindeutigen Spielen, mehreren Listen, den Bewegern dieser Stunde und floor für die Spielergrenze (Standard 500)'],
    },
  },
  {
    name: 'recap', glyph: '≡', cat: 'progress', catLabel: 'Recap', access: 'Member', visibility: 'Always private',
    line: 'Private preview of your weekly recap card: one proof number, 3 to 5 what-changed items and an Open my week button.',
    options: [{ name: 'preview', text: 'show last week’s recap card' }],
    example: '/recap preview', note: 'Fewer than 3 items means no card that week. Hard cap: 1 optional card a day, 3 a week. No automatic messages.',
    de: {
      catLabel: 'Rückblick', access: 'Mitglied', visibility: 'Immer privat',
      line: 'Private Vorschau deiner Wochenrückblick-Karte: eine Belegzahl, 3 bis 5 Was-hat-sich-geändert-Punkte und ein Knopf Meine Woche öffnen.',
      note: 'Unter 3 Punkten gibt es in der Woche keine Karte. Höchstens 1 optionale Karte pro Tag, 3 pro Woche. Keine automatischen Nachrichten.',
      optionsDe: ['Vorschau: Rückblick-Karte der letzten Woche zeigen'],
    },
  },
  {
    name: 'collection', glyph: '▤', cat: 'social', catLabel: 'Collection', access: 'Member', visibility: 'Always private',
    line: 'Sort the games you played into your own categories: add, rename, move and remove games and categories, with real empty states.',
    options: [], example: '/collection', note: 'Games come only from tracked counted sessions. Your categories are yours and can be renamed or removed at any time. PULSE reads only the one account the owner controls and nothing else.',
    de: {
      catLabel: 'Sammlung', access: 'Mitglied', visibility: 'Immer privat',
      line: 'Sortiere deine gespielten Spiele in eigene Kategorien: Spiele und Kategorien hinzufügen, umbenennen, verschieben und entfernen, mit ehrlichen Leerzuständen.',
      note: 'Spiele stammen nur aus verfolgten gezählten Sitzungen. Deine Kategorien gehören dir und lassen sich jederzeit umbenennen oder entfernen. PULSE liest nur das eine Konto, das der Betreiber kontrolliert, und sonst nichts.',
    },
  },
  {
    name: 'mydata', glyph: '✓', cat: 'social', catLabel: 'My data', access: 'Member', visibility: 'Always private',
    line: 'Link your Roblox account, list what PULSE stores, remove your cookie, export pulse-data.json or delete all your data. Your three sharing switches live in /settings.',
    options: [], example: '/mydata', note: 'The cookie is encrypted at rest with AES-256-GCM and is never shown, logged or exported. Private stays private.',
    de: {
      catLabel: 'Meine Daten', access: 'Mitglied', visibility: 'Immer privat',
      line: 'Verknüpfe dein Roblox-Konto, liste was PULSE speichert, entferne dein Cookie, exportiere pulse-data.json oder lösche alle deine Daten. Deine drei Teilen-Schalter liegen in /settings.',
      note: 'Das Cookie ist im Ruhezustand mit AES-256-GCM verschlüsselt und wird nie gezeigt, protokolliert oder exportiert. Privat bleibt privat.',
    },
  },
  {
    name: 'friends', glyph: '●●', cat: 'social', catLabel: 'Friends', access: 'Member', visibility: 'Always private',
    line: '/friends opens on a weekly friend board, not a list of names. Three boards: play time, sessions and longest day. Your own row always shows, marked, with the gap to the row above; up to 5 rows above and 5 below you sit around it, then the full board. The week starts Monday 00:00 Berlin time and the card shows the reset time. Only friends who accepted and allow stats sharing appear; blocked, pending and non-sharing friends leave no row and no count.',
    options: [], example: '/friends', note: 'Private by default. Durations show at most two parts; elapsed time rounds down and remaining time rounds up. A hidden or blocked member leaves no row and no count. PULSE never adds Roblox friends.',
    de: {
      catLabel: 'Freunde', access: 'Mitglied', visibility: 'Immer privat',
      line: '/friends öffnet auf einem wöchentlichen Freundes-Board, nicht auf einer Namensliste. Drei Boards: Spielzeit, Sitzungen und längster Tag. Deine eigene Zeile erscheint immer, markiert, mit dem Abstand zur Zeile darüber; bis zu 5 Zeilen über und 5 unter dir stehen darum herum, danach kommt das ganze Board. Die Woche beginnt am Montag um 00:00 Berliner Zeit, und die Karte zeigt, wann sie zurückgesetzt wird. Nur Freunde, die angenommen haben und Statistiken teilen, erscheinen; blockierte, offene und nicht teilende Freunde hinterlassen keine Zeile und keine Zahl.',
      note: 'Standardmäßig privat. Dauern zeigen höchstens zwei Teile; vergangene Zeit wird abgerundet, verbleibende Zeit aufgerundet. Ein verborgenes oder blockiertes Mitglied hinterlässt keine Zeile und keine Zahl. PULSE fügt nie Roblox-Freunde hinzu.',
    },
  },
  {
    name: 'history', glyph: '≡', cat: 'social', catLabel: 'History', access: 'Member', visibility: 'Always private',
    line: 'Browse your real play history: Sessions, Session Notes, Time Capsules, Session DNA, PULSE Eras, Pairing Finder, Mystery Metric, Rotation Wheel and Calendar.',
    options: [], example: '/history', note: 'Session notes and tags are visible only to you. Time Capsules compare after 30 or 90 days.',
    de: {
      catLabel: 'Verlauf', access: 'Mitglied', visibility: 'Immer privat',
      line: 'Durchsuche deinen echten Spielverlauf: Sitzungen, Sitzungsnotizen, Zeitkapseln, Sitzungs-DNA, PULSE-Epochen, Paar-Finder, Rätselwert, Rad und Kalender.',
      note: 'Sitzungsnotizen und Tags siehst nur du. Zeitkapseln vergleichen nach 30 oder 90 Tagen.',
    },
  },
];
COMMANDS.push(...COMMANDS_20);

/* 2.21.0: the live command set matched the bot at 43 commands. /search was removed by the bot and 11 commands were added. */
const COMMANDS_221 = [
  {
    name: 'goal', glyph: '◎', cat: 'progress', catLabel: 'Progress', access: 'Member', visibility: 'Always private',
    line: 'Set one weekly play goal and see progress, time left this week and a Set or Clear button.',
    options: [{ name: 'weekly_hours', text: 'weekly goal in hours, 1–168' }], example: '/goal weekly_hours:8',
    note: 'A missed day is never punished. Open sessions count only after they finish.',
    de: { catLabel: 'Fortschritt', access: 'Mitglied', visibility: 'Immer privat', line: 'Setze ein Wochenziel für Spielzeit und sieh Fortschritt, Restzeit dieser Woche sowie Setzen- oder Leeren-Knopf.', note: 'Ein verpasster Tag wird nie bestraft. Offene Sitzungen zählen erst nach ihrem Ende.', optionsDe: ['Wochenziel in Stunden, 1–168'] },
  },
  {
    name: 'game', glyph: '▲', cat: 'discover', catLabel: 'Discover', access: 'Member', visibility: 'Public card (owner\'s server or DMs)',
    line: 'Look up a Roblox game: icon, creator, genre, playing now with a time, total visits as a count, max players per server, favourites, created and updated dates, and the up/down vote share from 20 votes up. Shows game pictures from Roblox and public servers sorted fullest first with players, fps and ping. Finds a game by a close, partial or misspelled name through Roblox\'s own search, with up to 5 games to pick from. Your own history comes from the store.',
    options: [{ name: 'game', text: 'game name or Roblox game id (autocomplete)' }], example: '/game game:Crossroads',
    note: 'Public numbers come from public Roblox game calls. History comes from the store: total time, sessions, first and last played. Pictures come from Roblox, each in a picture frame with alt text. Server rows show players, fps and ping, fullest first; ping is the delay to the server and lower is better. With one server there is no pager; with no public servers the card says No public servers right now. It tries your stored history first, then the exact name, then Roblox search. You get up to 5 close games to pick from, and sponsored games are marked. The card title shows the clean game name, with a bracket tag or emoji group on a small second line, and search matches both the raw name and the clean name. Search cache hits and misses show in /health. Votes show only at 20 or more. Visits are a count: 40.3M total visits, never minutes. One Jump in button opens the Roblox start link.',
    de: { catLabel: 'Entdecken', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Inhabers oder DMs)', line: 'Rufe ein Roblox-Spiel ab: Icon, Creator, Genre, gerade aktiv mit Uhrzeit, Besuche als Zahl, maximale Spieler pro Server, Favoriten, Erstell- und Änderungsdatum sowie das Up-/Down-Stimmenverhältnis ab 20 Stimmen. Zeigt Spielbilder von Roblox und öffentliche Server, vollste zuerst, mit Spielern, fps und Ping. Findet ein Spiel auch bei einem ähnlichen, unvollständigen oder falsch geschriebenen Namen über Roblox\' eigene Suche, mit bis zu 5 Spielen zur Auswahl. Dein eigener Verlauf kommt aus dem Speicher.', note: 'Öffentliche Zahlen kommen aus öffentlichen Roblox-Spielabfragen. Der Verlauf kommt aus dem Speicher: Gesamtzeit, Sitzungen, zuerst und zuletzt gespielt. Bilder kommen von Roblox, jedes in einem Bilderrahmen mit Alt-Text. Serverzeilen zeigen Spieler, fps und Ping, vollste zuerst; Ping ist die Verzögerung zum Server und niedriger ist besser. Bei einem Server gibt es keine Seitenblätterung; ohne öffentliche Server sagt die Karte „No public servers right now.“. Zuerst wird dein gespeicherter Verlauf versucht, dann der exakte Name, dann die Roblox-Suche. Du bekommst bis zu 5 ähnliche Spiele zur Auswahl, und gesponserte Spiele sind markiert. Cache-Treffer und -Fehlschläge der Suche stehen in /health. Stimmen erscheinen erst ab 20. Besuche sind eine Zahl: 40.3M total visits, nie Minuten. Ein Jump-in-Knopf öffnet den Roblox-Startlink. Der Kartentitel zeigt den klaren Spielnamen, mit einem Klammer-Tag oder einer Emoji-Gruppe in einer kleinen zweiten Zeile, und die Suche passt auf den rohen Namen und den klaren Namen.', optionsDe: ['Spielname oder Roblox-Spiel-ID (Autovervollständigung)'] },
  },
  {
    name: 'export', glyph: '↓', cat: 'settings', catLabel: 'Settings', access: 'Member', visibility: 'Always private',
    line: 'Export your own PULSE data as pulse-data.json in a private reply. The cookie is never included.',
    options: [], example: '/export', note: 'The export contains your account, sessions, totals, profile, privacy settings, notes, capsules and connections. Never the cookie.',
    de: { catLabel: 'Einstellungen', access: 'Mitglied', visibility: 'Immer privat', line: 'Exportiere deine eigenen PULSE-Daten als pulse-data.json in einer privaten Antwort. Das Cookie ist nie enthalten.', note: 'Der Export enthält Konto, Sitzungen, Summen, Profil, Datenschutz-Einstellungen, Notizen, Kapseln und Verbindungen. Nie das Cookie.' },
  },
  {
    name: 'forget', glyph: '×', cat: 'settings', catLabel: 'Settings', access: 'Member', visibility: 'Always private',
    line: 'Delete only your own PULSE data after one confirm button. Works in the bot DM; refuses any other clicker, including the server owner.',
    options: [], example: '/forget',
    note: 'The confirm card has one danger confirm button plus keep and cancel. The result lists what went (sessions, records, settings, Roblox link, friends and logs) and what stays: nothing personal, only aggregate counts with no user id and a 24 hour one-way deletion key (tombstone). A second press says nothing is left. /mydata still lists what is stored and removes your cookie.',
    de: { catLabel: 'Einstellungen', access: 'Mitglied', visibility: 'Immer privat', line: 'Lösche nur deine eigenen PULSE-Daten nach einem Bestätigungsknopf. Funktioniert in der Bot-DM; lehnt jeden anderen Klicker ab, auch den Server-Inhaber.', note: 'Die Bestätigungskarte hat einen roten Bestätigungsknopf und Behalten sowie Abbrechen. Das Ergebnis listet, was ging (Sitzungen, Bestwerte, Einstellungen, Roblox-Verknüpfung, Freunde und Protokolle), und was bleibt: nichts Persönliches, nur Sammelzahlen ohne Nutzer-ID und ein 24-Stunden-Einwegschlüssel (Tombstone). Ein zweiter Druck sagt, dass nichts mehr da ist. /mydata listet weiter, was gespeichert ist, und entfernt dein Cookie.' },
  },
  {
    name: 'hub', glyph: '▦', cat: 'social', catLabel: 'HUB', access: 'Member', visibility: 'Always private',
    line: 'One phone-width start card before you play: greeting, local time, game tiles with Jump in, followed friends, five quick buttons and Weekly Rhythm.',
    options: [], example: '/hub', note: 'Shows only your own status, your own tiles and friends who opted in. Jump in opens Roblox; PULSE never joins a game for you.',
    de: { catLabel: 'HUB', access: 'Mitglied', visibility: 'Immer privat', line: 'Eine Handy-Startkarte vor dem Spielen: Begrüßung, Ortszeit, Spiele-Kacheln mit Jump in, gefolgte Freunde, fünf schnelle Knöpfe und Weekly Rhythm.', note: 'Zeigt nur deinen eigenen Status, deine eigenen Kacheln und Freunde, die zugestimmt haben. Jump in öffnet Roblox; PULSE tritt keinem Spiel für dich bei.' },
  },
  {
    name: 'friend', glyph: '●●', cat: 'social', catLabel: 'Friends', access: 'Member', visibility: 'Always private',
    line: 'Add a friend by friend code or manage one friend: ready-up, nickname, block or leave quietly. Play time is never shared.',
    options: [{ name: 'code', text: 'add a friend with their friend code' }, { name: 'ready', text: 'mark yourself ready for the party' }], example: '/friend code:PULSE-1234',
    note: 'Connections need approval from both sides. Only opted-in friends appear, and play time is never shared unless the member turns it on.',
    de: { catLabel: 'Freunde', access: 'Mitglied', visibility: 'Immer privat', line: 'Füge einen Freund per Freundescode hinzu oder verwalte einen Freund: Bereit, Spitzname, Block oder leise gehen. Spielzeit wird nie geteilt.', note: 'Verbindungen brauchen Zustimmung von beiden Seiten. Nur Freunde, die zugestimmt haben, erscheinen, und Spielzeit wird nie geteilt, außer das Mitglied schaltet es ein.', optionsDe: ['Freund per Freundescode hinzufügen', 'sich für die Party bereit melden'] },
  },
  {
    name: 'party', glyph: '◈', cat: 'social', catLabel: 'Party', access: 'Member', visibility: 'Always private',
    line: 'Party ready-up: see who is ready and share one Jump in for the whole party.',
    options: [], example: '/party', note: 'No auto-join and no private servers. Everyone presses Jump in themselves.',
    de: { catLabel: 'Party', access: 'Mitglied', visibility: 'Immer privat', line: 'Party-Bereit: sieh, wer bereit ist, und teile einen Jump in für die ganze Party.', note: 'Kein Auto-Beitritt und keine privaten Server. Jede Person drückt selbst auf Jump in.' },
  },
  {
    name: 'night', glyph: '◐', cat: 'social', catLabel: 'Game night', access: 'Member', visibility: 'Always private',
    line: 'Plan a game night: a short poll on the game and a time, with one Jump in when the party is ready.',
    options: [], example: '/night', note: 'Only members of the party see it. No notifications spam and no forced join.',
    de: { catLabel: 'Spieleabend', access: 'Mitglied', visibility: 'Immer privat', line: 'Plane einen Spieleabend: eine kurze Umfrage zu Spiel und Zeit, mit einem Jump in, wenn die Party bereit ist.', note: 'Nur Mitglieder der Party sehen es. Keine Benachrichtigungsflut und kein erzwungener Beitritt.' },
  },
  {
    name: 'whatplay', glyph: '?', cat: 'discover', catLabel: 'Discover', access: 'Member', visibility: 'Always private',
    line: 'Ask what to play next and get one pick from your own counted history, with a plain why line.',
    options: [], example: '/whatplay', note: 'Uses only your own counted play time. No sponsored placement and no guess about your mood.',
    de: { catLabel: 'Entdecken', access: 'Mitglied', visibility: 'Immer privat', line: 'Frag, was du als Nächstes spielen sollst, und erhalte einen Vorschlag aus deinem eigenen gezählten Verlauf mit einer klaren Warum-Zeile.', note: 'Nutzt nur deine eigene gezählte Spielzeit. Keine gesponserten Plätze und keine Vermutung über deine Stimmung.' },
  },
  {
    name: 'apply', glyph: '›', cat: 'help', catLabel: 'Staff', access: 'Member', visibility: 'Ephemeral (only you)',
    line: 'Open the PULSE staff application in a private modal. Answers are checked, cleaned and never posted in a public channel.',
    options: [], example: '/apply', note: 'One application per member at a time. A team member can ask a follow-up privately.',
    de: { catLabel: 'Team', access: 'Mitglied', visibility: 'Nur für dich (ephemeral)', line: 'Öffne die PULSE-Team-Bewerbung in einem privaten Formular. Antworten werden geprüft, bereinigt und nie in einem öffentlichen Kanal gepostet.', note: 'Eine Bewerbung pro Mitglied gleichzeitig. Ein Teammitglied kann privat nachfragen.' },
  },
  {
    name: 'setup', glyph: '▤', cat: 'help', catLabel: 'Setup', access: 'Owner', visibility: 'Always private',
    line: 'Set up PULSE on your server: staff role, application channel and a clean check of the one welcome card.',
    options: [{ name: 'server', text: 'set up the staff role and the application channel' }], example: '/setup server', note: 'Server setup stays with the bot owner. PULSE asks for no Administrator permission and never creates duplicate roles or panels.',
    de: { catLabel: 'Einrichtung', access: 'Inhaber', visibility: 'Immer privat', line: 'Richte PULSE auf deinem Server ein: Team-Rolle, Bewerbungskanal und eine klare Prüfung der einen Willkommenskarte.', note: 'Die Server-Einrichtung bleibt beim Bot-Inhaber. PULSE verlangt keine Administrator-Rechte und legt nie doppelte Rollen oder Panels an.', optionsDe: ['Team-Rolle und Bewerbungskanal einrichten'] },
  },
];
COMMANDS.push(...COMMANDS_221);

/* 2.22.0: /charts is the 44th command. Bot 2.46.0 carries the 30-day strip in /records, German badges and piece 66; 2.45.5 added the unknown day state, the block glyph, the help sentence and the two-line recovery copy. */
const COMMANDS_222 = [
  {
    name: 'charts', glyph: '▦', cat: 'discover', catLabel: 'Discover', access: 'Member', visibility: 'Public card (owner\'s server or DMs)',
    line: 'Read Roblox\'s five public chart shelves once at start and every 10 minutes, with merged lists, ads marked, a player floor, quiet radar alerts and a paused state on failures.',
    options: [], example: '/charts',
    note: 'PULSE reads the five shelves once at start and then every 10 minutes and never uses a user\'s login. Games on more than one shelf merge into one row marked as on several lists; a game on 3 or more shelves gets the strongest drawn glyph mark. Sponsored games are marked as ads and never count as rising. A radar alert fires only for a new game (on no list in the last 24 hours), at or above the player floor (default 500, changeable with /radar shelves floor) and on two or more shelves; a listed game that rises more than 50% since the last read alerts as radar_jump. At most 3 radar alerts per guild per hour and 1 jump; the rest appear in the digest as a count, and a held alert under the floor or gone from every list is dropped. A game on no shelf for 30 minutes leaves the board and is never announced; the 24-hour seen set stays, so a returning game is tagged "back on the list", not "new". /radar shelves (German /entdecken listen) shows a header line and a Movers this hour block; when the previous read is too old, that block shows nothing. When a shelf fails, PULSE keeps the last good list and shows its age; after three failed rounds in a row it shows a paused state. The board shows chart player numbers, and a game page may show a live count from Roblox that can differ. Rows and alerts show the clean game name: a bracket tag or emoji group moves to a small second line, in the order it appeared. A game that renames itself and keeps the same id stays the same game, and a jump alert says the game was already listed and rose from X to Y players, never "new". Public game data only, no player data.',
    de: { catLabel: 'Entdecken', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Inhabers oder DMs)', line: 'Lies Roblox\' fünf öffentliche Chart-Regale einmal beim Start und alle 10 Minuten, mit zusammengeführten Listen, markierter Werbung, einer Spielergrenze, leisen Radar-Alarmen und einem pausierten Zustand bei Ausfällen.', note: 'PULSE liest die fünf Regale einmal beim Start und danach alle 10 Minuten und nutzt nie den Login einer Person. Spiele auf mehr als einem Regal werden zu einer Zeile zusammengeführt und als auf mehreren Listen markiert; ein Spiel auf 3 oder mehr Regalen bekommt die stärkste gezeichnete Marke. Gesponserte Spiele sind als Werbung markiert und zählen nie als steigend. Ein Radar-Alarm kommt nur bei einem neuen Spiel (in den letzten 24 Stunden auf keiner Liste), auf oder über der Spielergrenze (Standard 500, änderbar mit /radar shelves floor) und auf zwei oder mehr Regalen; ein gelistetes Spiel, das seit dem letzten Lesen um mehr als 50% steigt, alarmiert als radar_jump. Höchstens 3 Radar-Alarme pro Server und Stunde und 1 Sprung; der Rest erscheint im Digest als Zahl, und ein zurückgehaltener Alarm unter der Grenze oder von allen Listen verschwunden wird verworfen. Ein Spiel, das 30 Minuten auf keinem Regal steht, verlässt das Board und wird nie angekündigt; das 24-Stunden-Seen-Set bleibt, deshalb wird ein zurückkehrendes Spiel als „back on the list“ markiert und nicht als „new“. /radar shelves (auf Deutsch /entdecken listen) zeigt eine Kopfzeile und einen Block „Movers this hour“; ist das letzte Lesen zu alt, zeigt der Block nichts. Wenn ein Regal ausfällt, behält PULSE die letzte gute Liste und zeigt ihr Alter; nach drei fehlgeschlagenen Runden in Folge zeigt es einen pausierten Zustand. Das Board zeigt die Spielerzahlen aus den Charts, und eine Spielseite kann eine Live-Zahl von Roblox zeigen, die sich unterscheiden kann. Zeilen und Alarme zeigen den klaren Spielnamen: Ein Klammer-Tag oder eine Emoji-Gruppe rückt in eine kleine zweite Zeile, in der Reihenfolge, in der es erschien. Ein Spiel, das sich umbenennt und dieselbe ID behält, bleibt dasselbe Spiel, und ein Sprung-Alarm sagt, dass das Spiel schon gelistet war und von X auf Y Spieler gestiegen ist, nie „new“. Nur öffentliche Spieldaten, keine Personendaten.' },
  },
];
COMMANDS.push(...COMMANDS_222);

/* German copy for the commands that existed in 0.10.0. */
const COMMAND_DE = {
  goals: { catLabel: 'Fortschritt', access: 'Mitglied', visibility: 'Immer privat', line: 'Setze ein Wochenziel, ein optionales Tagesziel und ein optionales Ziel für ein Spiel, sieh die Restzeit dieser Woche und nutze Setzen- und Leeren-Knöpfe. Ein verpasster Tag wird nie bestraft.', note: 'Im Beispiel bleiben 2 Std. 10 Min. diese Woche. Offene Sitzungen zählen erst nach ihrem Ende. clear_game entfernt nur das Spielziel, nicht dein Wochen- oder Tagesziel.', optionsDe: ['Wochenziel in Stunden, 1–168 (optional)', 'Tagesziel in Minuten, 1–1440 (optional)', 'ein Spiel für ein eigenes Ziel (Autovervollständigung)', 'Stunden pro Woche für dieses Spiel (optional)', 'true entfernt das Spielziel'] },
  now: { catLabel: 'Spielen', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Inhabers oder DMs)', line: 'Live-Check: spielt gerade mit Zeit im Spiel, offline mit zuletzt online, oder der genaue Grund, warum Roblox nicht geantwortet hat.', note: 'Sagt „Präsenz braucht das Account-Cookie.“, wenn das Cookie fehlt.' },
  today: { catLabel: 'Spielen', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Inhabers oder DMs)', line: 'Gezählte Spielzeit heute, Sitzungen, kurze Blicke und dein Top-Spiel. Zeigt einen kompakten Bestwerte-Block mit dem Knopf „See all records“.', note: 'Eine offene Sitzung zeigt „Noch nicht gezählt“. Der kompakte Bestwerte-Block zeigt deinen besten Tag und Tage in Folge.' },
  week: { catLabel: 'Spielen', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Inhabers oder DMs)', line: 'Letzte 7 Tage: Summe, Tagesdurchschnitt über 7 und 28 Tage zusammen, Sitzungen, kurze Blicke, aktive Tage und ein Balkendiagramm.', note: 'Ohne Spielzeit zeigt die Karte echte Nullwerte und ein sauberes Null-Diagramm.' },
  pulse: { catLabel: 'Pulse Glass 2', access: 'Mitglied', visibility: 'Immer privat', line: 'Die Pulse-Glass-2-Hauptkarte: Pulse Score von 100, Bandwort, heute bisher, Serie und Zielfortschritt. Zeigt einen kompakten Bestwerte-Block mit dem Knopf „See all records“. Wähle die Ansicht mit view und kürze die Karte mit compact.', note: 'Basiert auf der Pulse-Core-Engine. Nur Spielgewohnheiten. Kein Gesundheitsrat. Jede Ansicht nennt ihr Zeitfenster in Worten und zeigt den Durchschnitt der letzten 7 Tage und der letzten 28 Tage zusammen.', optionsDe: ['day · 7d · 28d (Standard: day)', 'true zeigt die kurze Karte mit weniger Feldern'] },
  timeline: { catLabel: 'Pulse Glass 2', access: 'Mitglied', visibility: 'Immer privat', line: 'Die letzten 7 Berliner Tage als private Karte mit einem Sitzungsbalken pro Tag; Lücken bleiben Lücken.', note: 'Kurze Blicke stehen getrennt als kleine Zahl, nie als Spielzeit.' },
  heatmap: { catLabel: 'Pulse Glass 2', access: 'Mitglied', visibility: 'Immer privat', line: 'Ein 8-Wochen-Raster nach Wochentag und Stunde auf einer privaten Karte, mit deiner aktivsten Stunde und deinem aktivsten Tag.', note: 'Sagt „Noch zu wenig Spielzeit für ein Muster.“, wenn die Daten dünn sind.' },
  stats: { catLabel: 'Statistik', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Inhabers oder DMs)', line: 'Gesamte Spielzeit, Level und XP, Serie, Bestwerte, Monats-Highlight, Gewohnheiten und Zielfortschritt, mit 5 Ansichten. Zeigt einen kompakten Bestwerte-Block mit dem Knopf „See all records“.', note: 'Die Wochenansicht zeigt die letzte Woche und die Veränderung; Knöpfe wechseln die Ansicht.', optionsDe: ['all · today · yesterday · week · year (Standard: all)'] },
  top: { catLabel: 'Statistik', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Inhabers oder DMs)', line: 'Top 5 Spiele nach gezählter Zeit mit Balken aus Text; ein Menü vergleicht zwei Spiele.', note: 'Gleichstände und Nullwerte bleiben Wörter, keine geratenen Balken.' },
  last: { catLabel: 'Statistik', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Inhabers oder DMs)', line: 'Dein letzter beendeter Lauf oder kurzer Blick, mit TYP-Feld und optionalem Spielfilter.', note: 'Gezählte Sitzung und kurzer Blick werden in klaren Worten benannt.', optionsDe: ['Spielname (Autovervollständigung, optional)'] },
  trending: { catLabel: 'Entdecken', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Inhabers oder DMs)', line: 'Top 10 trendende Roblox-Spiele mit aktuellen Spielern, Bewegungspfeilen, NEU-FÜR-DICH- oder GESPIELT-Marken und Neu-Filter.', note: 'Nutzt öffentliche Roblox-Explore-Daten mit einer zufälligen Sitzungs-ID für beide Abrufe.', optionsDe: ['all · new (Standard: all)'] },
  news: { catLabel: 'Entdecken', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Inhabers oder DMs)', line: 'Bis zu 3 aktuelle offizielle Ankündigungen aus dem Roblox-Entwicklerforum mit Kategorie- und Stichwortfilter.', note: 'Link-Knöpfe wie „Read 1 →“ öffnen den Quellbeitrag.', optionsDe: ['all · updates · events · community', 'Stichwort in Titeln und Zusammenfassungen (optional)'] },
  profile: { catLabel: 'Profil', access: 'Mitglied', visibility: 'Immer privat', line: 'Deine PULSE-Profilkarte: echter Roblox-Headshot, Ganzkörper-Avatar, Banner, Abzeichen, Zahlen, Tagline bis 60 Zeichen und ein Teilen-Knopf.', note: 'Standard privat. share zeigt zwei PNGs, 1200x630 und 1080x1350, 112 KB und 183 KB, mit dem Fuß „Deine Zahlen allein.“. Bilder kommen nur von Roblox-Vorschaubildern.', optionsDe: ['true zeigt die zwei Teilen-PNGs, 1200x630 und 1080x1350'] },
  ask: { catLabel: 'KI fragen', access: 'Mitglied', visibility: 'Immer privat', line: 'Privater KI-Chat über deine eigenen verfolgten Fakten, in klarer Sprache, mit einfacher Datenantwort als Rückfall.', note: 'Die KI bekommt nur kompakte Fakten: nie das Cookie, Tokens, Dateipfade oder andere Mitglieder.', optionsDe: ['Pflicht · 3–500 Zeichen'] },
  alerts: { catLabel: 'Alarme', access: 'Mitglied', visibility: 'Immer privat', line: 'Deine eigenen Alarme: ein- oder ausschalten, Recap-Zeit wählen, eine Testkarte nur an dich senden und Ruhezeiten setzen.', note: 'Genau zwei Alarmarten: ein beobachtetes Spiel ist wieder offen, oder ein Bestwert bzw. Meilenstein wurde erreicht. Ruhezeiten 23:00–08:00 Berlin; zurückgehaltene Karten werden verworfen, nie später gesendet. Höchstens 1 optionale Karte am Tag, 3 pro Woche. Alarme sind immer eine private Antwort an dich, nie eine ungefragte DM.', optionsDe: ['eigene Alarme ein- oder ausschalten', 'zwei Knöpfe: Morgen 08:00 oder Abend 19:00 lokal', 'eine Beispielkarte, nur du siehst sie', 'Ruhezeiten setzen, Standard 23:00–08:00 Berlin'] },
  played: { catLabel: 'Inhaber', access: 'Nur Inhaber', visibility: 'Immer privat', line: 'Trage Spiele ein, die du vor dem Tracking gespielt hast, damit die Gespielt-Liste und NEU-FÜR-DICH-Marken ehrlich bleiben.', note: 'Das Löschen eingetragener Namen entfernt nie Spiele aus verfolgten Sitzungen.', optionsDe: ['Namen, getrennt durch Kommas oder Zeilen', 'true entfernt eingetragene Namen'] },
  health: { catLabel: 'Inhaber', access: 'Nur Inhaber', visibility: 'Immer privat', line: 'Private Gesundheitskarte: Laufzeit, Speicher, gespeicherte Sitzungen, Cookie-Status (Gesetzt oder Nicht gesetzt), Nur-Lesen-Schalter und Abfragen.', note: 'Zeigt nie den Cookie-Wert, nur ob er gesetzt ist.' },
  review: { catLabel: 'Inhaber', access: 'Nur Inhaber', visibility: 'Immer privat', line: 'Eine private Karte mit jedem nicht leeren Abschnitt: Konto, Spielzeit, Bestwerte, Prüfungen, Alarme und einem KI-Knopf.', note: 'Nutzt den blauen Review-Akzent und bleibt unter 1.800 Zeichen plus Feldern.' },
  help: { catLabel: 'Hilfe', access: 'Mitglied', visibility: 'Immer privat', line: 'Privater Hilfe-Hub mit Themenmenü: Start, Regeln, Befehle, Spielzeit, Alarme, Datenschutz, Überblick und Neuigkeiten. Regeln sagt: PULSE kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Nachrichten und fügt keine Freunde hinzu. Der Hub verlinkt die Live-Demo und ergänzt eine Konto-Zeile mit dem Nutzerlink: Füge PULSE zu deinem eigenen Discord-Konto hinzu, nur mit dem applications.commands-Bereich, und 27 Lese-Befehle funktionieren in DMs, Gruppen-DMs und jedem Server; /forget funktioniert in der Bot-DM nach einem Bestätigungsknopf. Das Thema Spielzeit ergänzt: „Ein Tag, an dem Roblox nicht antwortet, wird als unbekannt markiert, und ein Lauf geht über ihn hinweg.“', note: 'Das Thema Befehle listet die echten Slash-Befehle, keine feste Liste. Das Thema Regeln wiederholt: nie kaufen, handeln, Spielen beitreten, Nachrichten senden oder Freunde hinzufügen. Das Thema Spielzeit enthält: „Ein Tag, an dem Roblox nicht antwortet, wird als unbekannt markiert, und ein Lauf geht über ihn hinweg.“ /help und die Setup-Karte verlinken die Live-Demo: https://pulse-li3x7n.freebuff.site/commands/demo. Die Konto-Zeile sagt, dass der Konto-Link dieselbe App mit integration_type=1 ist, und /dm zeigt die zwei Schritte.' },
  settings: { catLabel: 'Einstellungen', access: 'Mitglied', visibility: 'Immer privat', line: 'Setze Spielziele, Alarm-Vorlagen, beobachtete Spiele und deine Sprache. Wähle unter language English oder Deutsch; Zahlen, Datum und Uhrzeit folgen ihr.', note: 'Die Sprache wird pro Person gespeichert; Mitglieder ändern hier nur die Sprache. Die Bestätigungskarte kommt in der neuen Sprache. de-DE nutzt 1.234,5 für Zahlen, TT.MM.JJJJ fürs Datum und 24-Stunden-Zeit. Die Auswahl für beobachtete Spiele passt auf den rohen Namen und den klaren Namen, und Vorschläge füllen den klaren Namen ein. Andere Einstellungen bleiben beim Inhaber.', optionsDe: ['Spiel zur Beobachtungsliste hinzufügen (Autovervollständigung)', 'Spiel von der Beobachtungsliste entfernen', 'English · Deutsch (Standard: English)'] },
};
COMMANDS.push({
  name: 'demo', glyph: '◈', cat: 'help', catLabel: 'Help', access: 'Member', visibility: "Public card (owner's server or DMs)",
  line: 'A short tour with example data: shows what PULSE cards look like before you link anything. Every number carries a clear "Example data" label.',
  options: [], example: '/demo',
  note: 'Example data only. /demo never reads your Roblox account, your cookie or stored sessions, and nothing is saved.',
  de: {
    catLabel: 'Hilfe', access: 'Mitglied', visibility: 'Öffentliche Karte (Server des Inhabers oder DMs)',
    line: 'Eine kurze Tour mit Beispieldaten: zeigt, wie PULSE-Karten aussehen, bevor du etwas verknüpfst. Jede Zahl trägt den klaren Hinweis „Beispieldaten“.',
    note: 'Nur Beispieldaten. /demo liest nie dein Roblox-Konto, dein Cookie oder gespeicherte Sitzungen, und nichts wird gespeichert.',
  },
});
COMMANDS.forEach((c) => { if (!c.de && COMMAND_DE[c.name]) c.de = COMMAND_DE[c.name]; });

/* Bot 2.46.0: 27 read commands work on a person's own Discord account (bot DM, group DMs and any server).
   /forget is a write action the bot allows in the bot DM only, after one confirm button. The other 17
   write and staff commands stay server-only. The bot's own 28 / 17 split counts /forget in its read
   group because it works without a server; the site marks it separately as "Works in the bot DM".
   Rules 2161-2170: no page claims a command works where the bot does not allow it. */
export const DM_READ_COMMANDS = ['now', 'today', 'week', 'pulse', 'timeline', 'heatmap', 'records', 'badges', 'achievements', 'streak', 'radar', 'charts', 'stats', 'top', 'last', 'game', 'trending', 'news', 'ask', 'recap', 'help', 'history', 'demo', 'foryou', 'hub', 'whatplay', 'privacy'];
export const DM_BOT_WRITE_COMMANDS = ['forget'];
const DM_READ_SET = new Set(DM_READ_COMMANDS);
const DM_BOT_WRITE_SET = new Set(DM_BOT_WRITE_COMMANDS);
const DM_MISSING = [...DM_READ_COMMANDS, ...DM_BOT_WRITE_COMMANDS].filter((n) => !COMMANDS.some((c) => c.name === n));
if (DM_MISSING.length) throw new Error('DM lists name unknown commands: ' + DM_MISSING.join(', '));
if (DM_READ_SET.size !== DM_READ_COMMANDS.length) throw new Error('DM read list has duplicate names');
if (DM_BOT_WRITE_SET.size !== DM_BOT_WRITE_COMMANDS.length) throw new Error('DM bot write list has duplicate names');
for (const c of COMMANDS) c.dm = DM_READ_SET.has(c.name) ? 'read' : DM_BOT_WRITE_SET.has(c.name) ? 'bot-dm' : 'write';
export const DM_WRITE_COMMANDS = COMMANDS.filter((c) => c.dm === 'write').map((c) => c.name);
export const dmModeFor = (name) => (DM_READ_SET.has(name) ? 'read' : DM_BOT_WRITE_SET.has(name) ? 'bot-dm' : 'write');
export function dmClaimViolations(html) {
  const out = [];
  const RD_GENERAL = /data-dm-mark="read"|Works in your DMs|Funktioniert in deinen DMs/;
  const RD_BOT = /data-dm-mark="bot-dm"|Works in the bot DM|Funktioniert in der Bot-DM/;
  const RD_WRITE = /data-dm-mark="write"|Server only|Nur im Server/;
  for (const m of String(html).matchAll(/<article class="command-card" data-command="([a-z-]+)"[^>]*>([\s\S]*?)<\/article>/g)) {
    const name = m[1]; const body = m[2];
    const mode = dmModeFor(name);
    const general = RD_GENERAL.test(body);
    const botDm = RD_BOT.test(body);
    const writeOnly = RD_WRITE.test(body);
    if (mode === 'read') {
      if (!general) out.push(name + ': read command has no general DM mark');
      if (botDm) out.push(name + ': read command claims the bot-DM-only mark');
      if (writeOnly) out.push(name + ': read command has a server-only mark');
    } else if (mode === 'bot-dm') {
      if (general) out.push(name + ': bot-DM write command claims general DM support');
      if (!botDm) out.push(name + ': bot-DM write command has no bot-DM mark');
      if (writeOnly) out.push(name + ': bot-DM write command has a server-only mark');
    } else {
      if (general || botDm) out.push(name + ': write command claims DM support');
      if (!writeOnly) out.push(name + ': write command has no server-only mark');
    }
  }
  return out;
}

export const COMMAND_CATS = [
  { id: 'all', label: 'All', labelDe: 'Alle' },
  { id: 'play', label: 'Play', labelDe: 'Spielen' },
  { id: 'cards', label: 'Pulse Glass 2', labelDe: 'Pulse Glass 2' },
  { id: 'progress', label: 'Progress', labelDe: 'Fortschritt' },
  { id: 'social', label: 'Profile & friends', labelDe: 'Profil & Freunde' },
  { id: 'stats', label: 'Stats', labelDe: 'Statistik' },
  { id: 'discover', label: 'Discover', labelDe: 'Entdecken' },
  { id: 'ai', label: 'Ask AI', labelDe: 'KI fragen' },
  { id: 'alerts', label: 'Alerts', labelDe: 'Alarme' },
  { id: 'settings', label: 'Settings', labelDe: 'Einstellungen' },
  { id: 'owner', label: 'Owner', labelDe: 'Inhaber' },
  { id: 'help', label: 'Help', labelDe: 'Hilfe' },
];

/* No command is left in build. The live command count is COMMANDS.length; test and slot counts live in the facts file (site.config.json). */
export const PLANNED_COMMANDS = [];

export const BOT_FACTS = {
  version: CONFIG.botVersion,
  releaseDate: CONFIG.botReleaseDate,
  commands: CONFIG.botCommands,
  tests: CONFIG.botTests,
  slotsUsed: CONFIG.botSlotsUsed,
  slotsMax: CONFIG.botSlotsMax,
  testFiles: CONFIG.botTestFiles,
  glyphs: CONFIG.botGlyphs,
  commit: CONFIG.botCommit,
  readCommands: CONFIG.botReadCommands,
  writeCommands: CONFIG.botWriteCommands,
  dmBotWriteCommands: DM_BOT_WRITE_COMMANDS,
  userInviteUrl: CONFIG.userInviteUrl,
};
export const WHAT_CHANGED = [
  { id: 'bots', href: '/status', title: 'Bot facts up to date', titleDe: 'Bot-Fakten aktuell', text: `Bot 2.48.0 is live: 1216 tests in 114 test files, commit 4a1c126, 45 commands (28 read and 17 write), 45 of 45 command slots used and 12 glyphs. No new command was added, and no 46th command is offered. Every page in English and German, status.json, changelog, roadmap, limits, alerts and FAQ match the bot. New in 2.48.0: a daily digest arrives once a day at 20:00 Berlin by default, with quiet hours 23:00-08:00, at most one digest a day, and it never pings anyone (no @everyone ever). Missed-alert recovery: if PULSE was down, the next card says in one short line that the time is unknown, and it never blames Roblox. The 30-day strip now has a legend and readable marks in every mode, so a missed day and an unknown day look different without colour. The build now tests itself the same way the server runs, so a release cannot go out with a red test run. No new storage, no new service, no database and no dependency.`, textDe: `Bot 2.48.0 ist live: 1216 Tests in 114 Testdateien, Commit 4a1c126, 45 Befehle (28 lesend und 17 schreibend), 45 von 45 Befehlsplätzen belegt und 12 Symbole. Es kam kein neuer Befehl dazu, und es wird kein 46. Befehl angeboten. Jede Seite auf Deutsch und Englisch, status.json, Änderungsprotokoll, Roadmap, Grenzen, Alarme und FAQ passen zum Bot. Neu in 2.48.0: Ein Tages-Digest kommt einmal am Tag standardmäßig um 20:00 Berlin, mit Ruhezeiten 23:00–08:00, höchstens ein Digest am Tag, und er pingt niemanden (nie @everyone). Erholung nach verpassten Alarmen: War PULSE aus, sagt die nächste Karte in einer kurzen Zeile, dass die Uhrzeit unbekannt ist, und beschuldigt nie Roblox. Der 30-Tage-Streifen hat jetzt eine Legende und lesbare Marken in jedem Modus, sodass sich ein verpasster Tag und ein unbekannter Tag ohne Farbe unterscheiden. Der Build testet sich jetzt selbst so wie der Server läuft, sodass ein Release nicht mit einem roten Testlauf rausgehen kann. Kein neuer Speicher, kein neuer Dienst, keine Datenbank und keine Abhängigkeit.` },
  { id: 'docs', href: '/changelog', title: 'Real release notes for 2.48.0', titleDe: 'Echte Release-Hinweise für 2.48.0', text: `The changelog is now real release notes: one section for 2.48.0 dated 2026-12-24, with the changes grouped as Added, Changed, Fixed and Security, one sentence each, written for a user of the bot, with no commit hashes and no file names. A block called What this release does not do gives three short honest lines: it does not ping anyone, it does not blame Roblox when PULSE was down, and it does not treat a day PULSE did not see as a missed day. Older versions sit in short sections below. The same page is at /de/changelog.`, textDe: `Das Änderungsprotokoll ist jetzt echte Release-Hinweise: ein Abschnitt für 2.48.0 vom 2026-12-24, mit den Änderungen gruppiert als Neu, Geändert, Behoben und Sicherheit, je ein Satz, für Nutzer des Bots geschrieben, ohne Commit-Hashes und ohne Dateinamen. Ein Block namens Was dieses Release nicht tut nennt drei kurze ehrliche Zeilen: Es pingt niemanden, es beschuldigt Roblox nicht, wenn PULSE aus war, und es behandelt einen Tag, den PULSE nicht gesehen hat, nicht als verpassten Tag. Ältere Versionen stehen in kurzen Abschnitten darunter. Dieselbe Seite liegt unter /de/changelog.` },
  { id: 'pages', href: '/limits', title: 'New limits and alerts pages, digest card on /demo', titleDe: 'Neue Seiten Grenzen und Alarme, Digest-Karte auf /demo', text: `Two new pages in English and German: /limits and /de/limits list the known limits in short lines. PULSE cannot see time it did not observe, and unknown is not idle. It reads one Roblox account per person and never shows one person's numbers to another person. Roblox sign-in approval, the Discord directory check and the imprint details wait on the owner and are listed as waiting, with the imprint page kept marked as waiting. The alerts page at /alerts and /de/alerts gives the digest time 20:00 Berlin by default, quiet hours 23:00-08:00, the change-a-time and quiet-hours commands /alerts time and /alerts quiet, no @everyone ever, and the recovery line. The /demo page shows a labelled example digest card with its one-line recovery note. 83 pages in English and German, 82 sitemap URLs.`, textDe: `Zwei neue Seiten auf Englisch und Deutsch: /limits und /de/limits nennen die bekannten Grenzen in kurzen Zeilen. PULSE sieht keine Zeit, die es nicht beobachtet hat, und unbekannt ist nicht Leerlauf. Es liest ein Roblox-Konto pro Person und zeigt nie die Zahlen einer Person einer anderen. Roblox-Anmeldefreigabe, die Discord-Verzeichnisprüfung und die Impressumsangaben warten auf den Betreiber und stehen als wartend, und die Impressumsseite bleibt als wartend markiert. Die Alarmseite unter /alerts und /de/alerts nennt die Digest-Zeit 20:00 Berlin als Standard, Ruhezeiten 23:00–08:00, die Befehle /alerts time und /alerts quiet, nie @everyone und die Erholungszeile. Die Seite /demo zeigt eine markierte Beispiel-Digest-Karte mit ihrer einzeiligen Erholungsnotiz. 83 Seiten auf Englisch und Deutsch, 82 Sitemap-URLs.` },
];

/* ------------------------------------------------------------------ */
/* Pulse Score, exact formula from src/core/pulse-score.js             */
/* ------------------------------------------------------------------ */
export const SCORE_BANDS = [
  { id: 'quiet', min: 0, max: 24, label: 'A quiet week so far' },
  { id: 'building', min: 25, max: 49, label: 'Steady pace is building' },
  { id: 'strong', min: 50, max: 74, label: 'A strong play week' },
  { id: 'very_active', min: 75, max: 99, label: 'Very active play week' },
  { id: 'full', min: 100, max: 100, label: 'A full play week' },
];

export function bandFor(score) {
  return SCORE_BANDS.find((b) => score >= b.min && score <= b.max) || SCORE_BANDS[SCORE_BANDS.length - 1];
}

export function calcScore({ minutes, days, games }) {
  const weeklyCap = 420; // 25,200 seconds = 7 hours
  const dailyCap = 120; // 7,200 seconds = 2 hours per day
  const cappedMinutes = days <= 0 ? 0 : Math.min(minutes, days * dailyCap, weeklyCap);
  const timeRatio = Math.min(1, cappedMinutes / weeklyCap);
  const consistencyRatio = Math.min(1, days / 7);
  const varietyRatio = Math.min(1, games / 5);
  const timePts = 50 * timeRatio;
  const consistencyPts = 30 * consistencyRatio;
  const varietyPts = 20 * varietyRatio;
  const score = Math.max(0, Math.min(100, Math.round(timePts + consistencyPts + varietyPts)));
  return {
    score, cappedMinutes, minutes,
    timePts, consistencyPts, varietyPts,
    timeRatio, consistencyRatio, varietyRatio,
    band: bandFor(score),
    weeklyCap, dailyCap,
  };
}

/* ------------------------------------------------------------------ */
/* Fixed example data. Every item is labelled example data on the site.*/
/* ------------------------------------------------------------------ */
export const TIMELINE = [
  { day: 'Mon', long: 'Monday', minutes: 48, sessions: 2, quickLooks: 1, top: 'Harbor Builder', open: 0, note: '32m Harbor Builder + 16m Skyforge Tycoon.' },
  { day: 'Tue', long: 'Tuesday', minutes: 36, sessions: 1, quickLooks: 0, top: 'Neon Obby Rush', open: 0, note: 'One counted session of 36m.' },
  { day: 'Wed', long: 'Wednesday', minutes: 0, sessions: 0, quickLooks: 0, top: 'No play', open: 0, note: 'A gap. Gaps stay as gaps in PULSE.' },
  { day: 'Thu', long: 'Thursday', minutes: 62, sessions: 2, quickLooks: 2, top: 'Skyforge Tycoon', open: 0, note: '40m Skyforge Tycoon + 22m Mythic Rng.' },
  { day: 'Fri', long: 'Friday', minutes: 54, sessions: 1, quickLooks: 0, top: 'Harbor Builder', open: 0, note: 'One counted session of 54m.' },
  { day: 'Sat', long: 'Saturday', minutes: 100, sessions: 2, quickLooks: 1, top: 'Harbor Builder', open: 18, note: '64m Harbor Builder + 36m Pixel Kitchen. An 18m open play is not counted yet.' },
  { day: 'Sun', long: 'Sunday', minutes: 0, sessions: 0, quickLooks: 0, top: 'No play', open: 0, note: 'A gap so far. A session later today can still count.' },
];

function timelineGlyphs(t) {
  if (!t.minutes) return '·'.repeat(24);
  let s = '··';
  const parts = t.note.match(/\d+m/g) || [];
  parts.slice(0, Math.max(1, t.sessions)).forEach((p) => {
    const m = parseInt(p, 10);
    s += '█'.repeat(Math.max(1, Math.round(m / 10))) + '·';
  });
  return (s + '·'.repeat(24)).slice(0, 24);
}
TIMELINE.forEach((t) => { t.glyphs = timelineGlyphs(t); });

export const EXAMPLE = {
  player: 'ExamplePlayer',
  totalMinutes: 300,
  activeDays: 5,
  games: 5,
  score: 77,
  streak: 12,
  bestStreak: 18,
  longestSession: 108,
  bestDay: 190,
  weeklyGoalMinutes: 480,
  topGame: 'Harbor Builder',
  gamesList: ['Harbor Builder', 'Skyforge Tycoon', 'Neon Obby Rush', 'Mythic Rng', 'Pixel Kitchen'],
};

/* Deterministic fixed heatmap: weekday (Mon=0) x hour (0..23), example data. */
function buildHeatmap() {
  const dayFactor = [0.74, 0.84, 0.42, 0.9, 0.82, 0.7, 1.0];
  const hourFactor = [
    0.14, 0.05, 0, 0, 0, 0, 0.04, 0.08,
    0.16, 0.18, 0.2, 0.22, 0.3, 0.34, 0.38, 0.42,
    0.5, 0.62, 0.76, 0.88, 0.98, 0.82, 0.56, 0.26,
  ];
  const grid = [];
  for (let d = 0; d < 7; d++) {
    const row = [];
    for (let h = 0; h < 24; h++) {
      let v = Math.round(54 * dayFactor[d] * hourFactor[h] * (0.82 + ((d * 11 + h * 7) % 7) / 22));
      if (v < 4) v = 0;
      row.push(v);
    }
    grid.push(row);
  }
  grid[5][20] = 54; // fixed peak: Saturday 20:00
  grid[5][21] = 47;
  grid[5][19] = 44;
  grid[6][20] = 46;
  grid[6][19] = 41;
  let max = 0; let peak = { d: 0, h: 0, v: 0 };
  for (let d = 0; d < 7; d++) for (let h = 0; h < 24; h++) {
    if (grid[d][h] > max) { max = grid[d][h]; peak = { d, h, v: grid[d][h] }; }
  }
  return { grid, max, peak };
}
export const HEATMAP = buildHeatmap();
export const DAY_SHORT = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
export const DAYS_LONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const HOUR_LABEL = (h) => `${String(h).padStart(2, '0')}:00`;

export const EIGHT_WEEKS = [
  { week: 'W1', hours: 4.8, activeDays: 5, level: 4 },
  { week: 'W2', hours: 3.2, activeDays: 4, level: 3 },
  { week: 'W3', hours: 5.6, activeDays: 6, level: 5 },
  { week: 'W4', hours: 4.1, activeDays: 4, level: 4 },
  { week: 'W5', hours: 6.2, activeDays: 6, level: 5 },
  { week: 'W6', hours: 3.8, activeDays: 4, level: 3 },
  { week: 'W7', hours: 5.0, activeDays: 5, level: 4 },
  { week: 'W8', hours: 4.4, activeDays: 5, level: 4 },
];

export const RECORDS = [
  { label: 'Best day', labelDe: 'Bester Tag', value: '3h 10m', valueDe: '3h 10m', sub: 'Saturday', subDe: 'Samstag', date: '6 Dec 2026', dateDe: '6. Dez 2026' },
  { label: 'Days in a row', labelDe: 'Tage in Folge', value: '18 days', valueDe: '18 Tage', sub: 'Current: 12 days', subDe: 'Aktuell: 12 Tage', date: '30 Nov 2026', dateDe: '30. Nov 2026' },
  { label: 'Best week', labelDe: 'Beste Woche', value: '5h 00m', valueDe: '5h 00m', sub: '5 active days', subDe: '5 aktive Tage', date: '1–7 Dec 2026', dateDe: '1.–7. Dez 2026' },
  { label: '12 month best', labelDe: '12-Monats-Bestwert', value: '3h 10m', valueDe: '3h 10m', sub: 'Best day, last 12 months', subDe: 'Bester Tag, letzte 12 Monate', date: '6 Dec 2026', dateDe: '6. Dez 2026' },
];

/* Fixed example values for the 0.11.0 cards. All example data. */
export const EXAMPLE_ACHIEVEMENTS = { progress: '3 of 7', progressDe: '3 von 7', pct: 42.9, total: '24 total', totalDe: '24 insgesamt', label: 'Progress', labelDe: 'Fortschritt', catalogue: 'Catalogue', catalogueDe: 'Katalog', earned: ['First Hour', 'Seven-Day Streak', 'Longest Session'] };
export const EXAMPLE_GOAL = { big: '2h 10m', bigDe: '2h 10m', band: 'left this week', bandDe: 'diese Woche übrig', done: '5h 50m', goal: '8h 00m', pct: 72.9 };
export const EXAMPLE_STREAK = { current: 14, best: 18, marks: Array.from({ length: 14 }, (_, i) => i + 1) };

export const RADAR_PICKS = [
  {
    name: 'Tidepool Tactics', badge: 'New to you', badgeDe: 'Neu für dich',
    reason: 'Strategy pace fits your 40–60 minute Saturday sessions.',
    reasonDe: 'Das Strategie-Tempo passt zu deinen 40–60-Minuten-Samstagssitzungen.',
    match: 'Match: Harbor Builder · session length 50m',
    matchDe: 'Passt zu: Harbor Builder · Sitzungslänge 50m',
  },
  {
    name: 'Emberkeep', badge: 'New to you', badgeDe: 'Neu für dich',
    reason: 'Closest genre neighbour to your second most-played sample game.',
    reasonDe: 'Nächster Genre-Nachbar zu deinem zweithäufigsten Beispielspiel.',
    match: 'Match: Skyforge Tycoon · shared tags',
    matchDe: 'Passt zu: Skyforge Tycoon · gleiche Tags',
  },
  {
    name: 'Glasswing Racing', badge: 'New to you', badgeDe: 'Neu für dich',
    reason: 'Short-session pick for a 36 minute midweek visit.',
    reasonDe: 'Tipp für kurze Runden bei einem 36-Minuten-Besuch unter der Woche.',
    match: 'Match: Neon Obby Rush · quick rounds',
    matchDe: 'Passt zu: Neon Obby Rush · schnelle Runden',
  },
];

export const ASK_QA = [
  {
    q: 'What does my week look like?',
    a: 'You counted 5h 00m across 5 active days in this example week. Saturday was your best day at 1h 40m, and Harbor Builder was your top game. Your Pulse Score is 77: very active.',
  },
  {
    q: 'Did I beat last week?',
    a: 'This example week has 5h 00m of counted play. The sample week before had 4h 10m, so that is +50 minutes. Only finished sessions of 2 minutes or more are used.',
  },
  {
    q: 'When do I usually play?',
    a: 'In this example, Saturday evening is your strongest window. The busiest single hour is 20:00, followed by weekday evenings after 18:00.',
  },
  {
    q: 'How is my streak doing?',
    a: 'Your example current streak is 12 days. The best streak in the sample data is 18 days, and today still has time to count.',
  },
  {
    q: 'How is my variety?',
    a: 'You played 5 different games in this example week. That fills the variety part of the Pulse Score: 20 of 20 points.',
  },
  {
    q: 'Which game should I try next?',
    a: 'From the example radar picks, Tidepool Tactics is the closest match to your Saturday session length. It is marked new to you, so it would not repeat a played game.',
  },
];

export const FRIENDS_PREVIEW = [
  { name: 'NovaSkies', initial: 'N', level: 18, line: 'Top game: Harbor Builder', stat: '4h 20m this week', note: 'Shared with you' },
  { name: 'Parkour Crow', initial: 'P', level: 9, line: 'Top game: Neon Obby Rush', stat: '7-day streak', note: 'Shared with you' },
  { name: 'MintCurrent', initial: 'M', level: 14, line: 'Top game: Skyforge Tycoon', stat: 'Score 71', note: 'Shared with you' },
];

export const FRIEND_CARDS = [
  { name: 'Example friend A', initial: 'A', level: 18, line: 'Harbor Builder', stat: '4h 20m', badge: 'Shared stats' },
  { name: 'Example friend B', initial: 'B', level: 9, line: 'Neon Obby Rush', stat: '7-day streak', badge: 'Shared stats' },
  { name: 'Example friend C', initial: 'C', level: 14, line: 'Skyforge Tycoon', stat: 'Score 71', badge: 'Shared stats' },
];

export const WRAPPED = {
  month: 'Sample month', minutes: 1360, topGame: 'Harbor Builder', topGameMin: 520,
  bestStreak: 9, bestDay: 'Sat · 3h 10m', topHour: '20:00', newGames: 3, scoreChange: '+8',
};

export const GLOSSARY = [
  { term: 'Quick look', def: 'A Roblox visit under 2 minutes. It is counted separately, never as play time.' },
  { term: 'Counted session', def: 'A finished session of 2 minutes or more, closed at the last time the player was seen in the game.' },
  { term: 'Pulse Score', def: 'A 0–100 play-habit score: 50 points for time, 30 for consistency, 20 for variety, capped and rounded.' },
  { term: 'Streak', def: 'Days in a row with at least one counted session. Today counts, and yesterday keeps it alive until today ends.' },
  { term: 'Example data', def: 'Fixed sample numbers made for this site. They are not a real Roblox account and not live Roblox numbers.' },
];

/* ------------------------------------------------------------------ */
/* Profile builder seed                                                */
/* ------------------------------------------------------------------ */
export const PROFILE_DEFAULT = {
  name: 'ExamplePlayer',
  bio: 'Evening builder. Mostly tycoons, sometimes a quick obby.',
  games: ['Harbor Builder', 'Skyforge Tycoon', 'Neon Obby Rush'],
  banner: 'mesh',
  badges: ['first_hour', 'ten_hours', 'streak_7', 'games_25', 'session_3h'],
};

export const PROFILE_BANNERS = [
  { id: 'mesh', label: 'Midnight mesh' },
  { id: 'grid', label: 'Blueprint grid' },
  { id: 'deco', label: 'Deco fan' },
];

/* ------------------------------------------------------------------ */
/* Quiz                                                                */
/* ------------------------------------------------------------------ */
export const QUIZ = {
  questions: [
    {
      id: 'q1', text: 'When do you usually open Roblox?',
      options: [
        { text: 'A quick 15 minutes when I get a break', type: 'hopper' },
        { text: 'A planned evening block', type: 'builder' },
        { text: 'All weekend, then barely at all on Monday', type: 'marathoner' },
      ],
    },
    {
      id: 'q2', text: 'Your game list looks most like...',
      options: [
        { text: 'One main game, played deeply', type: 'builder' },
        { text: 'A new game every week', type: 'hopper' },
        { text: 'A new game every week but in long evening blocks', type: 'marathoner' },
      ],
    },
    {
      id: 'q3', text: 'A good session ends when...',
      options: [
        { text: 'I hit a goal I set for myself', type: 'builder' },
        { text: 'I have tried something new', type: 'hopper' },
        { text: 'The clock says three hours', type: 'marathoner' },
      ],
    },
  ],
  results: {
    builder: { title: 'The Steady Builder', tag: 'Focused · consistent', text: 'You like one world, one plan and steady progress. In PULSE this would show up as long sessions in a small set of games and a strong consistency bar.' },
    hopper: { title: 'The Curious Hopper', tag: 'Variety · quick looks', text: 'You chase fresh maps and quick wins. PULSE would show a full variety bar, more different games and plenty of new-to-you picks on radar.' },
    marathoner: { title: 'The Weekend Marathoner', tag: 'Big blocks · best days', text: 'You save your play for long blocks. PULSE would show taller bars on your best days and a time-heavy score once those sessions finish.' },
    allrounder: { title: 'The All-Rounder', tag: 'A mix of everything', text: 'You mix focused sessions, new games and big days. PULSE would need a few weeks of real counted sessions to name your pattern.' },
  },
};

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */
export const FAQS = [
  { q: 'Is PULSE safe for my Roblox account?', a: 'PULSE is read-only: it never buys, trades, joins games, sends Roblox messages or adds Roblox friends.' },
  { q: 'Does PULSE need my Roblox password?', a: 'No. PULSE never asks for a Roblox password, and public Roblox data needs no sign-in.' },
  { q: 'Then why does play tracking need a cookie?', a: 'Roblox serves "playing now" presence only to a signed-in session. In PULSE 2.1 each member can add their own account cookie in a private flow for play time. It is encrypted at rest with AES-256-GCM and is never shown, logged or exported.' },
  { q: 'Can PULSE get my Roblox account banned?', a: 'PULSE is built to avoid account actions entirely: one read-only allowlist, no write calls and no automation on Roblox.' },
  { q: 'Does PULSE join games or send messages for me?', a: 'No. It only reads Roblox data and posts cards or alerts in Discord.' },
  { q: 'Why does my play time show zero?', a: 'Time counts only after a finished session of 2 minutes or more; an open session is shown as "Not counted yet".' },
  { q: 'What is a quick look?', a: 'A visit under 2 minutes is counted separately as a quick look, never as play time.' },
  { q: 'Is PULSE a public bot today?', a: `PULSE ${CONFIG.botVersion} is live for members of the bot's Discord server, and ${BOT_FACTS.readCommands} read commands work on your own Discord account with the user link. ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slash command slots used (${BOT_FACTS.commands} commands) and ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files. It is not listed as a public bot on bot directories yet.` },
  { q: 'Does PULSE work without a server?', a: `Yes. Bot ${CONFIG.botVersion} lets 27 read commands work on your own Discord account: in the bot DM, in group DMs and in any server, with no admin and no invite, and /privacy is one of them. One write command also works in the bot DM: /forget deletes only your own data after one confirm press. Together that is 28 commands without a server. Answers are private, so only you see the card, in your saved language, else English. The other ${BOT_FACTS.writeCommands} write and staff commands need a server: with no server they answer one short line with the invite link and change nothing.` },
  { q: 'How do I add PULSE to my server?', a: 'Press Add PULSE. The invite opens Discord with the bot and applications.commands scopes and permissions 117824: View Channel, Send Messages, Embed Links, Attach Files, Read History and Add Reactions. PULSE never asks for Administrator, Manage Server or Kick.' },
  { q: 'Where is my data stored?', a: `In one local JSON state file with a lock on the bot host. The exact retention times are raw sessions ${RETENTION.rawSessionMonths} months, play rows ${RETENTION.rawPlayDays} days, usage events ${RETENTION.usageDays} days, deletion tombstones ${RETENTION.tombstoneHours} hours and exports ${RETENTION.exportHours} hour. Member cookies sit in an encrypted vault (AES-256-GCM) and never appear in the state file in clear text.` },
  { q: 'Can I delete my data?', a: 'Yes. Send /forget in a DM with PULSE and press the one confirm button. It removes only your own sessions, play rows, settings, Roblox link, friends and logs. Nothing personal stays; only aggregate counts with no user id and a 24 hour one-way deletion key stay. /mydata still lists every stored item, removes your cookie and exports pulse-data.json privately. Your three sharing switches live in /settings.' },
  { q: 'What are quiet hours?', a: 'Quiet hours run 23:00 to 08:00 Berlin. Optional cards are held and dropped, never sent late. The daily digest arrives once a day at 20:00 Berlin by default, at most one digest a day, and it never pings anyone.' },
  { q: 'When does the daily digest arrive?', a: 'One digest card per day at 20:00 Berlin by default. Quiet hours run 23:00 to 08:00 Berlin, at most one digest goes out a day, and it never pings anyone, with no @everyone ever. Change the time with /alerts time and the quiet hours with /alerts quiet.' },
  { q: 'What is the Pulse Score?', a: 'A 0–100 play-habit score from time (50), consistency (30) and variety (20), using stored counted sessions only.' },
  { q: 'Does PULSE use AI?', a: '/ask and the AI button on /review try NVIDIA, Gemini, then a keyless endpoint, and fall back to a plain data answer if none replies.' },
  { q: 'What do /records, /today, /stats, /achievements, /goals and /streak show?', a: '/records is an owner-only card with two views: This week and All time. It shows the current run as the largest text, seven Mon-Sun marks (filled played, hollow missed, dotted today open), one flat line with best, total days and hours, the next mark from 1, 3, 7, 14, 30, 60, 100 and 365, and exactly two buttons that swap the view and edit nothing. Under the run sits a 30-day strip, one character per day, oldest left and today right: ● played, ○ missed and ▒ unknown. A day PULSE did not see is ▒ and never ○; a session of zero seconds still counts as played. A window line says "30 days to 24 Dec" and a coverage line says "Seen 27 of 30 days" or "Seen all 30 days"; in German "Nur 27 von 30 Tagen gesehen" or "Alle 30 Tage gesehen". /badges is an owner-only card with earned milestone badges and the next one greyed but readable, with German achievement names and short "Neu: ..." lines in German. /today, /stats, /achievements, /goals, /streak and /pulse keep a compact records block with a See all records button. /achievements also shows badge progress and the 24-badge total, /goals shows daily and weekly targets with time left, and /streak shows days in a row with a 14-day mark row in the example.' },
  { q: `What is new in PULSE ${CONFIG.botVersion}?`, a: `Version ${CONFIG.botVersion} adds a daily digest: one card per day at 20:00 Berlin by default, quiet hours 23:00-08:00, one digest a day at most, and it never pings anyone. If PULSE was down, missed-alert recovery makes the next card say in one short line that the time is unknown, and it never blames Roblox. The 30-day strip now has a legend and readable marks in every mode, so a missed day and an unknown day look different without colour. The build now tests itself the same way the server runs, so a release cannot go out with a red test run. No new command: ${BOT_FACTS.commands} commands (${BOT_FACTS.readCommands} read and ${BOT_FACTS.writeCommands} write), ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots used, ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files, ${BOT_FACTS.glyphs} glyphs. No new storage, database or dependency. English and German twins.` },
  { q: 'Why do I not see all games in the radar card?', a: 'The radar card shows five rows. The rest sit behind a closed "All N rows" line: open that line to see all rows. A long game name is cut at 60 characters, and if rows are left out the card says how many.' },
  { q: 'Why can PULSE not tell me that Roblox is down?', a: 'Roblox publishes no machine-readable status feed: its status page is written by a person and its usual API paths answer 404, so PULSE can never say "Roblox is down". PULSE can only say what it saw itself, for example "Roblox did not answer for 4 minutes" and, from two hours, "We could not see Roblox for 2 hours".' },
  { q: 'What happens when Roblox does not answer?', a: 'The day is marked unknown, and a run continues across it. PULSE cannot tell whether the game or the network had the problem.' },
  { q: 'Why does a day show ▒?', a: 'A day PULSE did not see is unknown and shows ▒, never ○. ▒ means PULSE could not see the day; ○ means PULSE saw the day and no play happened.' },
  { q: 'Why does a board sometimes get a new message?', a: 'A board is edited only when something really changed. If nothing changed, PULSE sends nothing. If Discord refuses the edit because the message is old, PULSE posts a new board once and keeps the old one if it is older than 14 days.' },
  { q: 'Why does PULSE not ping for every new game?', a: 'Lists stay fairly stable, but player numbers move all the time. A ping for every new game would be noise. PULSE only alerts for a game that is new, at or above the player floor and on two or more shelves, and it holds the rest for the digest.' },
  { q: 'How does PULSE show game names on cards and alerts?', a: 'Cards and alerts show the clean game name. A bracket tag or emoji group moves to a small second line, in the order it appeared, never inside the title. A title of 50 or more characters is cut at a word edge, never in the middle of a word or an emoji. When a game renames itself and keeps the same id, PULSE treats it as the same game: the core name stays, it is never an alert and never shows up as a new game, and one line of rename history is kept. Search, /game, /settings watch and the settings picker match both the raw name and the clean name, and suggestions fill in the clean name. The jump alert says the game was already listed and rose from X to Y players, and never says "new".' },
  { q: 'Why does /game show a list of games?', a: 'PULSE first tries your history, then the exact name, then Roblox search. You get up to 5 close games to pick from. Sponsored games are marked.' },
  { q: 'What does the weekly "Your three numbers" message show?', a: 'Every Monday after 09:00 Berlin the bot owner gets one private DM: active members, commands that worked as a share, the top failure by command name and a quiet-hour reading. Each line says "not enough data yet" when there is too little data. It never names a member.' },
  { q: 'Does PULSE keep a log of what I run?', a: `PULSE keeps a usage log of five events only, kept ${RETENTION.usageDays} days. It is written so that a failed log never breaks a command. No message text is stored.` },
  { q: 'How fast does PULSE reply, and what if a channel blocks posting?', a: 'A guard keeps every reply inside Discord\'s 3 second window, and cards follow hard budgets: a title of up to 60 characters, three fields, up to 6,000 characters in total, a phone stack check, a plain fallback line above every card and no empty strings. Discord counts all the words of a card together and caps it, so PULSE counts each card before it sends it. If a card is too long, it keeps the first lines and ends with one line that says how many lines were left out. A game name is cut at a word break and never mid-word. A card cannot carry more than 25 lines, and a board never takes more than that even if the room is left. The read time now sits at the bottom of the card, in the footer, not in the body. If a channel blocks posting, no card can appear there: use a channel where PULSE can post, or open your DMs with PULSE.' },
  { q: 'What states can a PULSE panel show?', a: 'Five written states: loading, empty first use, no match, failed and done. An empty state says what to do next and never says "No data".' },
  { q: 'Who can use PULSE?', a: 'PULSE is for players aged 16 and older. The 16+ gate is part of every PULSE version.' },
  { q: 'Does this site show real player data or a public "now playing"?', a: 'No. Every card, demo and screenshot uses fixed example data. The site never shows a real user\'s data and never a public "now playing" for another person; live presence stays on the member\'s own private card in Discord.' },
  { q: 'Who can see my PULSE profile and stats?', a: 'Sharing is off by default. No member appears in any list, board or compare until they turn sharing on. The weekly friend board shows only friends who accepted and allow stats sharing; blocked, pending and non-sharing friends leave no row and no count. Three switches in /settings control one thing each: show headshot, show streak to the server and show tagline. A hidden number is never inferable from another number.' },
  { q: 'What is the weekly friend board?', a: '/friends opens on a board of this week, not a list of names. Three boards: play time, sessions and longest day. Your own row always shows, marked, with the gap to the row above, and up to 5 rows above and 5 below you sit around it, then the full board. The week starts Monday 00:00 Berlin time and the card shows the reset time. Only friends who accepted and allow stats sharing appear; blocked, pending and non-sharing friends leave no row and no count. Durations show at most two parts; elapsed time rounds down and remaining time rounds up.' },
  { q: 'Does PULSE add Roblox friends or read their live status?', a: 'No. A PULSE connection is an approval inside Discord, not a Roblox friend add. PULSE never adds Roblox friends and never shows another person\'s live Roblox status or play history.' },
];

export const FAQ_DE = [
  { q: 'Funktioniert PULSE ohne Server?', a: `Ja. Bot ${CONFIG.botVersion} lässt 27 Lese-Befehle auf deinem eigenen Discord-Konto laufen: in der Bot-DM, in Gruppen-DMs und in jedem Server, ohne Admin und ohne Einladung; /privacy ist einer davon. Ein Schreib-Befehl funktioniert auch in der Bot-DM: /forget löscht nur deine eigenen Daten nach einem Bestätigungsknopf. Zusammen sind das 28 Befehle ohne Server. Antworten sind privat, nur du siehst die Karte, in deiner gespeicherten Sprache, sonst Englisch. Die anderen ${BOT_FACTS.writeCommands} Schreib- und Team-Befehle brauchen einen Server: Ohne Server antworten sie mit einer kurzen Zeile mit dem Einladungslink und ändern nichts.` },
  { q: 'Ist PULSE sicher für mein Roblox-Konto?', a: 'PULSE liest nur: Es kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Roblox-Nachrichten und fügt keine Roblox-Freunde hinzu.' },
  { q: 'Braucht PULSE mein Roblox-Passwort?', a: 'Nein. PULSE fragt nie nach einem Roblox-Passwort, und öffentliche Roblox-Daten brauchen keine Anmeldung.' },
  { q: 'Warum braucht die Spielzeit dann ein Cookie?', a: 'Roblox zeigt „Spielt gerade“ nur mit Anmeldung. In PULSE 2.1 kann jedes Mitglied sein eigenes Konto-Cookie in einem privaten Ablauf für die Spielzeit hinterlegen. Es ist im Ruhezustand mit AES-256-GCM verschlüsselt und wird nie gezeigt, protokolliert oder exportiert.' },
  { q: 'Kann PULSE mein Roblox-Konto sperren lassen?', a: 'PULSE ist so gebaut, dass es auf Roblox gar nicht handelt: eine Nur-Lese-Liste, keine Schreibaufrufe und keine Automatik auf Roblox.' },
  { q: 'Tritt PULSE Spielen bei oder sendet es Nachrichten für mich?', a: 'Nein. Es liest nur Roblox-Daten und postet Karten oder Alarme in Discord.' },
  { q: 'Warum zeigt meine Spielzeit null?', a: 'Zeit zählt erst nach einer beendeten Sitzung von 2 Minuten oder mehr. Eine offene Sitzung steht als „Noch nicht gezählt“ da.' },
  { q: 'Was ist ein kurzer Blick?', a: 'Ein Besuch unter 2 Minuten zählt getrennt als kurzer Blick, nie als Spielzeit.' },
  { q: 'Ist PULSE heute ein öffentlicher Bot?', a: `PULSE ${CONFIG.botVersion} ist für Mitglieder des Discord-Servers des Bots live, und ${BOT_FACTS.readCommands} Lese-Befehle funktionieren mit dem Nutzerlink auf deinem eigenen Discord-Konto. ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Slash-Befehlsplätzen (${BOT_FACTS.commands} Befehlen) und ${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Testdateien. Auf Bot-Verzeichnissen ist es noch nicht als öffentlicher Bot gelistet.` },
  { q: 'Wie füge ich PULSE zu meinem Server hinzu?', a: 'Drücke auf PULSE hinzufügen. Die Einladung öffnet Discord mit den Berechtigungen bot und applications.commands und den Rechten 117824: Kanal sehen, Nachrichten senden, Embeds senden, Dateien anhängen, Verlauf lesen und Reaktionen hinzufügen. PULSE fragt nie nach Administrator, Server verwalten oder Kick.' },
  { q: 'Wo werden meine Daten gespeichert?', a: `In einer lokalen JSON-Datei mit Sperre auf dem Bot-Host. Die genauen Fristen sind rohe Sitzungen ${RETENTION.rawSessionMonths} Monate, Spielzeilen ${RETENTION.rawPlayDays} Tage, Nutzungsereignisse ${RETENTION.usageDays} Tage, Lösch-Tombstones ${RETENTION.tombstoneHours} Stunden und Exporte ${RETENTION.exportHours} Stunde. Mitglieder-Cookies liegen in einem verschlüsselten Tresor (AES-256-GCM) und stehen nie im Klartext in der Zustandsdatei.` },
  { q: 'Kann ich meine Daten löschen?', a: 'Ja. Schick /forget in einer DM an PULSE und drück den einen Bestätigungsknopf. Es entfernt nur deine eigenen Sitzungen, Spielzeilen, Einstellungen, Roblox-Verknüpfung, Freunde und Protokolle. Nichts Persönliches bleibt; nur Sammelzahlen ohne Nutzer-ID und ein 24-Stunden-Einwegschlüssel bleiben. /mydata listet weiter jeden gespeicherten Eintrag, entfernt dein Cookie und exportiert pulse-data.json privat. Deine drei Teilen-Schalter liegen in /settings.' },
  { q: 'Was sind Ruhezeiten?', a: 'Die Ruhezeiten laufen von 23:00 bis 08:00 Berliner Zeit. Optionale Karten werden zurückgehalten und verworfen, nie später gesendet. Der Tages-Digest kommt einmal am Tag standardmäßig um 20:00 Berlin, höchstens ein Digest am Tag, und er pingt niemanden.' },
  { q: 'Wann kommt der Tages-Digest?', a: 'Eine Digest-Karte pro Tag standardmäßig um 20:00 Berlin. Die Ruhezeiten laufen von 23:00 bis 08:00 Berlin, höchstens ein Digest geht pro Tag raus, und er pingt niemanden, nie @everyone. Ändere die Uhrzeit mit /alerts time und die Ruhezeiten mit /alerts quiet.' },
  { q: 'Was ist der Pulse Score?', a: 'Ein Wert von 0 bis 100 für Spielgewohnheiten: Zeit (50), Beständigkeit (30) und Vielfalt (20), nur aus gespeicherten gezählten Sitzungen.' },
  { q: 'Nutzt PULSE KI?', a: '/ask und der KI-Knopf auf /review versuchen NVIDIA, dann Gemini, dann einen kostenlosen Endpunkt und fallen auf eine einfache Datenantwort zurück.' },
  { q: 'Was zeigen /records, /today, /stats, /achievements, /goals und /streak?', a: '/records ist eine Karte nur für den Inhaber mit zwei Ansichten: Diese Woche und Allzeit. Sie zeigt die aktuelle Serie als größten Text, sieben Mo–So-Marken (gefüllt gespielt, hohl verpasst, gepunktet heute offen), eine flache Zeile mit Bestwert, Gesamttagen und Stunden, die nächste Marke aus 1, 3, 7, 14, 30, 60, 100 und 365 und genau zwei Knöpfe, die die Ansicht wechseln und nichts ändern. Unter der Serie steht ein 30-Tage-Streifen, ein Zeichen pro Tag, der älteste links und heute rechts: ● gespielt, ○ verpasst und ▒ unbekannt. Ein Tag, den PULSE nicht gesehen hat, ist ▒ und nie ○; eine Sitzung von null Sekunden zählt trotzdem als gespielt. Eine Fensterzeile sagt "30 days to 24 Dec" und eine Abdeckungszeile sagt „Nur 27 von 30 Tagen gesehen“ oder „Alle 30 Tage gesehen“. /badges ist eine Karte nur für den Inhaber mit verdienten Meilenstein-Abzeichen und dem nächsten ausgegraut, aber lesbar, mit deutschen Namen für Errungenschaften und kurzen Zeilen „Neu: ...“. /today, /stats, /achievements, /goals, /streak und /pulse behalten einen kompakten Bestwerte-Block mit dem Knopf „See all records“. /achievements zeigt außerdem Abzeichen-Fortschritt und 24 insgesamt, /goals zeigt Tages- und Wochenziele mit restlicher Zeit, und /streak zeigt Tage in Folge, im Beispiel als 14-Tage-Reihe.' },
  { q: `Was ist neu in PULSE ${CONFIG.botVersion}?`, a: `Version ${CONFIG.botVersion} bringt einen Tages-Digest: eine Karte pro Tag standardmäßig um 20:00 Berlin, Ruhezeiten 23:00–08:00, höchstens ein Digest am Tag, und er pingt niemanden. War PULSE aus, sagt die nächste Karte durch die Erholung nach verpassten Alarmen in einer kurzen Zeile, dass die Uhrzeit unbekannt ist, und beschuldigt nie Roblox. Der 30-Tage-Streifen hat jetzt eine Legende und lesbare Marken in jedem Modus, sodass sich ein verpasster Tag und ein unbekannter Tag ohne Farbe unterscheiden. Der Build testet sich jetzt selbst so wie der Server läuft, sodass ein Release nicht mit einem roten Testlauf rausgehen kann. Kein neuer Befehl: ${BOT_FACTS.commands} Befehle (${BOT_FACTS.readCommands} lesend und ${BOT_FACTS.writeCommands} schreibend), ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen belegt, ${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Testdateien, ${BOT_FACTS.glyphs} Symbole. Kein neuer Speicher, keine Datenbank und keine Abhängigkeit. Englisch und Deutsch gleich.` },
  { q: 'Warum sehe ich nicht alle Spiele in der Radar-Karte?', a: 'Die Radar-Karte zeigt fünf Zeilen. Der Rest steht hinter einer geschlossenen Zeile „Alle N Zeilen“: Öffne sie, um alle Zeilen zu sehen. Ein langer Spielname wird bei 60 Zeichen gekürzt, und wenn Zeilen weggelassen werden, sagt die Karte, wie viele.' },
  { q: 'Warum kann PULSE mir nicht sagen, dass Roblox down ist?', a: 'Roblox veröffentlicht keinen maschinenlesbaren Status-Feed: Die Statusseite wird von einem Menschen geschrieben und die üblichen API-Pfade antworten mit 404, deshalb kann PULSE nie sagen „Roblox ist down“. PULSE kann nur sagen, was es selbst gesehen hat, zum Beispiel „Roblox hat 4 Minuten lang nicht geantwortet“ und ab zwei Stunden „Wir konnten Roblox 2 Stunden lang nicht sehen“.' },
  { q: 'Was passiert, wenn Roblox nicht antwortet?', a: 'Der Tag wird als unbekannt markiert, und ein Lauf geht über ihn hinweg. PULSE kann nicht sagen, ob das Spiel oder das Netz das Problem hatte.' },
  { q: 'Warum zeigt ein Tag ▒?', a: 'Ein Tag, den PULSE nicht gesehen hat, ist unbekannt und zeigt ▒, nie ○. ▒ heißt, PULSE konnte den Tag nicht sehen; ○ heißt, PULSE hat den Tag gesehen und es wurde nicht gespielt.' },
  { q: 'Warum bekommt ein Board manchmal eine neue Nachricht?', a: 'Ein Board wird nur bearbeitet, wenn sich wirklich etwas geändert hat. Wenn sich nichts geändert hat, sendet PULSE nichts. Verweigert Discord die Bearbeitung, weil die Nachricht alt ist, postet PULSE einmal ein neues Board und behält das alte, wenn es älter als 14 Tage ist.' },
  { q: 'Warum pingt PULSE nicht bei jedem neuen Spiel?', a: 'Listen bleiben ziemlich stabil, aber Spielerzahlen bewegen sich ständig. Ein Ping bei jedem neuen Spiel wäre Lärm. PULSE alarmiert nur bei einem Spiel, das neu ist, auf oder über der Spielergrenze liegt und auf zwei oder mehr Regalen steht, und hält den Rest für den Digest zurück.' },
  { q: 'Wie zeigt PULSE Spielnamen auf Karten und Alarmen?', a: 'Karten und Alarme zeigen den klaren Spielnamen. Ein Klammer-Tag oder eine Emoji-Gruppe rückt in eine kleine zweite Zeile, in der Reihenfolge, in der es erschien, nie in den Titel. Ein Titel mit 50 oder mehr Zeichen wird an einer Wortgrenze gekürzt, nie mitten in einem Wort oder einem Emoji. Wenn ein Spiel sich umbenennt und dieselbe ID behält, behandelt PULSE es als dasselbe Spiel: Der Kernname bleibt, es ist nie ein Alarm und erscheint nie als neues Spiel, und eine Zeile Umbenennungsverlauf bleibt erhalten. Suche, /game, /settings watch und die Auswahl in den Einstellungen passen auf den rohen Namen und den klaren Namen, und Vorschläge füllen den klaren Namen ein. Der Sprung-Alarm sagt, dass das Spiel schon gelistet war und von X auf Y Spieler gestiegen ist, und sagt nie „new“.' },
  { q: 'Warum zeigt /game eine Liste von Spielen?', a: 'PULSE versucht zuerst deinen Verlauf, dann den exakten Namen, dann die Roblox-Suche. Du bekommst bis zu 5 ähnliche Spiele zur Auswahl. Gesponserte Spiele sind markiert.' },
  { q: 'Was zeigt die wöchentliche Nachricht „Deine drei Zahlen“?', a: 'Jeden Montag nach 09:00 Berliner Zeit bekommt der Bot-Inhaber eine private DM: aktive Mitglieder, Befehle, die als Anteil funktioniert haben, der häufigste Fehler nach Befehlsnamen und ein Ruhezeit-Wert. Jede Zeile sagt „Noch nicht genug Daten“, wenn zu wenig da ist. Ein Mitgliedername steht nie darin.' },
  { q: 'Führt PULSE ein Protokoll über meine Befehle?', a: `PULSE führt ein Nutzungsprotokoll mit fünf Ereignissen, aufbewahrt ${RETENTION.usageDays} Tage. Es ist so gebaut, dass ein fehlgeschlagenes Protokoll nie einen Befehl bricht. Nachrichtentexte werden nicht gespeichert.` },
  { q: 'Wie schnell antwortet PULSE, und was ist, wenn ein Kanal das Posten blockiert?', a: 'Eine Bremse hält jede Antwort in Discords 3-Sekunden-Fenster, und Karten halten feste Budgets ein: Titel bis 60 Zeichen, drei Felder, zusammen bis 6.000 Zeichen, eine Prüfung für die Handy-Anzeige, eine einfache Ersatzzeile über jeder Karte und keine leeren Texte. Discord zählt alle Wörter einer Karte zusammen und setzt eine Grenze, deshalb zählt PULSE jede Karte, bevor sie sie sendet. Ist eine Karte zu lang, behält sie die ersten Zeilen und endet mit einer Zeile, die sagt, wie viele Zeilen weggelassen wurden. Ein Spielname wird an einer Wortgrenze gekürzt und nie mitten im Wort. Eine Karte darf nicht mehr als 25 Zeilen tragen, und ein Board nimmt nie mehr als das auf, selbst wenn noch Platz ist. Die Lesezeit steht jetzt unten auf der Karte, in der Fußzeile, nicht im Karteninhalt. Blockiert ein Kanal das Posten, kann dort keine Karte erscheinen: Nutze einen Kanal, in dem PULSE posten darf, oder öffne deine DMs mit PULSE.' },
  { q: 'Welche Zustände kann ein PULSE-Panel zeigen?', a: 'Fünf ausgeschriebene Zustände: Laden, leer beim ersten Mal, kein Treffer, fehlgeschlagen und fertig. Ein leerer Zustand sagt, was du als Nächstes tun kannst, und sagt nie „Keine Daten“.' },
  { q: 'Wer darf PULSE nutzen?', a: 'PULSE ist für Spieler ab 16 Jahren. Die 16+-Prüfung gehört zu jeder PULSE-Version.' },
  { q: 'Zeigt diese Website echte Spielerdaten oder ein öffentliches „Spielt gerade“?', a: 'Nein. Jede Karte, jede Demo und jeder Screenshot nutzt feste Beispieldaten. Die Website zeigt nie Daten eines echten Nutzers und nie ein öffentliches „Spielt gerade“ für eine andere Person. Der Live-Status bleibt auf der eigenen privaten Karte des Mitglieds in Discord.' },
  { q: 'Wer sieht mein PULSE-Profil und meine Statistiken?', a: 'Teilen ist standardmäßig aus. Kein Mitglied erscheint in einer Liste, einem Board oder einem Vergleich, bis es das Teilen einschaltet. Das wöchentliche Freundes-Board zeigt nur Freunde, die angenommen haben und Statistiken teilen; blockierte, offene und nicht teilende Freunde hinterlassen keine Zeile und keine Zahl. Drei Schalter in /settings steuern je eine Sache: Headshot zeigen, Serie an den Server zeigen und Tagline zeigen. Eine verborgene Zahl lässt sich nie aus einer anderen Zahl ableiten.' },
  { q: 'Was ist das wöchentliche Freundes-Board?', a: '/friends öffnet auf einem Board dieser Woche, nicht auf einer Namensliste. Drei Boards: Spielzeit, Sitzungen und längster Tag. Deine eigene Zeile erscheint immer, markiert, mit dem Abstand zur Zeile darüber; bis zu 5 Zeilen über und 5 unter dir stehen darum herum, danach kommt das ganze Board. Die Woche beginnt am Montag um 00:00 Berliner Zeit, und die Karte zeigt, wann sie zurückgesetzt wird. Nur Freunde, die angenommen haben und Statistiken teilen, erscheinen; blockierte, offene und nicht teilende Freunde hinterlassen keine Zeile und keine Zahl. Dauern zeigen höchstens zwei Teile; vergangene Zeit wird abgerundet, verbleibende Zeit aufgerundet.' },
  { q: 'Fügt PULSE Roblox-Freunde hinzu oder liest es deren Live-Status?', a: 'Nein. Eine PULSE-Verbindung ist eine Zustimmung in Discord, keine Roblox-Freundschaftsanfrage. PULSE fügt nie Roblox-Freunde hinzu und zeigt nie den Live-Status oder Spielverlauf einer anderen Person.' },
];

/* ------------------------------------------------------------------ */
/* Changelog, summarised from the real bot CHANGELOG.md                 */
/* ------------------------------------------------------------------ */
export const CHANGELOG = [
  { version: '2.48.0', date: '2026-12-24', title: 'Daily digest, missed-alert recovery, readable 30-day strip and a build that tests itself', tag: 'Current live version',
    groups: [
      { key: 'added', label: 'Added', text: 'A daily digest: one card per day at 20:00 Berlin by default, quiet hours 23:00-08:00, at most one digest a day, and it never pings anyone.' },
      { key: 'changed', label: 'Changed', text: 'The 30-day strip now has a legend and readable marks in every mode, so a missed day and an unknown day look different without colour.' },
      { key: 'fixed', label: 'Fixed', text: 'If PULSE was down, the next card now says in one short line that the time is unknown, and it never blames Roblox.' },
      { key: 'security', label: 'Security', text: 'The build now tests itself the same way the server runs, so a release cannot go out with a red test run.' },
    ],
    notDone: ['It does not ping anyone.', 'It does not blame Roblox when PULSE was down.', 'It does not treat a day PULSE did not see as a missed day.'],
    items: ['Command slots: 45 of 45 used, 1216 tests in 114 test files, 12 glyphs. No new command, no new storage, no new service and no new dependency.'] },
  { version: '2.47.0', date: '2026-12-24', title: 'Radar board news and one short AI line, without a new command', items: [
    'The radar board adds the three newest official Roblox news posts and one short AI line from radar numbers only, labelled as written by AI. No new command, no new storage, no new service and no new dependency.',
  ] },
  { version: '2.46.0', date: '2026-12-24', title: '30-day strip in /records, German badges and piece 66: 45 of 45 slots used', items: [
    '/records now shows a 30-day strip under the current run: one character per day, oldest on the left and today on the right. ● is a played day, ○ a missed day and ▒ an unknown day; a day PULSE did not see is drawn ▒ and never ○. A session of zero seconds still counts as played. The strip stays inside the card as one short line when it fits and splits at 45 characters. Nothing new watches anything: the strip reads the same stored days.',
    'Under the strip sit the window line "30 days to 24 Dec" and the coverage line "Seen 27 of 30 days" or "Seen all 30 days"; in German "Nur 27 von 30 Tagen gesehen" or "Alle 30 Tage gesehen". /badges adds German achievement names and short "Neu: ..." lines, each under 45 characters. Piece 66 adds a 45-character lint on every card line, folded radar rows, German recovery copy and one shared edit budget with 30-second and 120-second floors, dead error codes removed and 429 penalties.',
    'Command slots: 45 of 45 used. There is no free slot left, and no 46th command is offered. 45 commands (28 read and 17 write), 1129 tests in 112 test files, 12 glyphs. No new command, no new watcher, no new storage and no new dependency. /privacy, /forget and the retention numbers stay the same.',
  ] },
  { version: '2.45.5', date: '2026-12-23', title: 'Unknown days: a day Roblox does not answer is unknown, never missed; 45 of 45 slots used', items: [
    'A day Roblox does not answer is now a third state, unknown. A presence read that fails or returns nothing records an unknown stretch with start, end and minutes, never a missed day. An unknown stretch never breaks a run, never ends a streak and never lowers a best run. A day with any played read is a played day; a day with only unknown reads is drawn unknown with the block glyph ▒, not as a missed day.',
    'While the unknown stretch ended inside the last 24 hours, /status and /records show one short line: "Roblox did not answer for 4 minutes", and from two hours "We could not see Roblox for 2 hours". PULSE never says "Roblox is down" because it does not know Roblox\'s status. /help adds one sentence: "A day Roblox does not answer is marked unknown, and a run continues across it." The records recovery copy now uses two short lines: "You played 2 days ago." and "A play today starts a new run." /badges stays unchanged.',
    'Command slots: 45 of 45 used. There is no free slot left, and no 46th command is offered. 45 commands (28 read and 17 write), 1122 tests in 111 test files, 12 glyphs. No new command, no new storage and no new dependency. /privacy, /forget and the retention numbers stay the same.',
  ] },
  { version: '2.45.4', date: '2026-12-23', title: 'Records and badges cards for the owner only: 45 of 45 slots used, no free slot left', items: [
    '/records is now an owner-only card with two views: This week and All time. It shows the current run as the largest text, seven Mon-Sun drawn-glyph marks (filled played, hollow missed, dotted today open), one flat line with best, total days and hours, the next mark from 1, 3, 7, 14, 30, 60, 100 and 365, and exactly two buttons that swap the view and edit nothing. /badges is an owner-only card with earned milestone badges and the next one greyed but readable. Both are built from the cached store only, with no Roblox call, and add no storage, database or dependency.',
    '/collection gains one plain guard line: "PULSE reads only the one account the owner controls and nothing else."',
    'Command slots: 45 of 45 used. There is no free slot left, and no 46th command is offered. 45 commands (28 read and 17 write), 1064 tests in 110 test files, 12 glyphs. No new storage and no new dependency.',
  ] },
  { version: '2.45.3', date: '2026-12-23', title: 'Board waits and radar card fold-out: a board moves only when it must', items: [
    'A board waits when Discord slows edits. Discord slows edits on messages older than one hour and answers "try again later". PULSE waits once, tries the same board again, and only posts a new board if it is refused twice in the same hour. If it is refused three times, it stays quiet until the hour is over. A board moves only when it must.',
    'The radar card folds. It shows five rows; the rest sit behind a closed "All N rows" line. A long game name is cut at 60 characters, and if rows are left out the card says how many.',
    'Long-lived boards from 2.45.2 stay: a board is edited only when something really changed, an old message gets one new board, the day\'s 200 command creates are logged once per boot, and PULSE is read only on the owner\'s Roblox account. 44 of 45 command slots used, 1050 tests in 109 test files, 12 glyphs. No new command was added. 27 commands work without a server: 26 read commands and /forget in the bot DM; 17 write and staff commands stay server-only. Radar facts: every 10 minutes, player floor 500, a round of about 0.4 s and about 152 KB. English and German twins.',
  ] },
  { version: '2.45.2', date: '2026-12-23', title: 'Long-lived boards: edits only on change, one new board and a boot command budget', items: [
    'A board is edited only when something really changed. If nothing changed, PULSE sends nothing.',
    'If Discord refuses the edit because the message is old, PULSE posts a new board once and keeps the old one if it is older than 14 days. The numeric log guard is removed. PULSE is read only on the owner\'s Roblox account.',
    'PULSE writes one line per boot to say how many of the day\'s 200 command creates it used, and it skips the whole set when the day is spent. The old commands keep working. 44 of 45 command slots used, 1021 tests in 107 test files, 12 glyphs. No new command was added. 27 commands work without a server: 26 read commands and /forget in the bot DM; 17 write and staff commands stay server-only. Radar facts: every 10 minutes, player floor 500, a round of about 0.4 s and about 152 KB. English and German twins.',
  ] },
  { version: '2.45.1', date: '2026-12-23', title: 'Card limits: text counting, trim line and read time in the footer', items: [
    'PULSE now counts each card before it sends it. Discord counts all the words of a card together and caps it, so a card is measured first. A card that is too long keeps its first lines and ends with one line that says how many lines were left out.',
    'A game name is cut at a word break and never mid-word. A card cannot carry more than 25 lines, and a board never takes more than that even if the room is left. Buttons and ids pass their own limit check.',
    'The read time now sits at the bottom of the card, in the footer, not in the body. 44 of 45 command slots used, 996 tests in 104 test files, 12 glyphs. No new command was added. 27 commands work without a server: 26 read commands and /forget in the bot DM; 17 write and staff commands stay server-only. Radar facts: every 10 minutes, player floor 500, a round of about 0.4 s and about 152 KB. English and German twins.',
  ] },
  { version: '2.45.0', date: '2026-12-23', title: 'Freshness line: read time, stale word and breaks', items: [
    'Every radar card, the charts card and the exported charts data now carry one small freshness line from one stored field. It shows the time the data was read, never the time the card was drawn, for example read 4 min ago · 5 of 5 lists. The line uses epoch seconds and an explicit time zone.',
    'Data older than 20 minutes adds the word stale next to the line, as a word, never a fade or a lighter colour. 19 minutes is fresh; 20 and 21 minutes show stale. A short round says how much came back (3 of 5 lists read) and the rest of the charts still draw. A missing count says no data yet, distinct from 0 playing, and never becomes 0. A missing point in a chart is a break in the line, with a dashed gap marked no data, never a zero bar or a zero point.',
    '44 of 45 command slots used, 976 tests in 101 test files, 12 glyphs. No new command was added. 27 commands work without a server: 26 read commands and /forget in the bot DM; 17 write and staff commands stay server-only. English and German twins.',
  ] },
  { version: '2.44.0', date: '2026-12-23', title: 'Plain game names: clean titles, rename history and honest jump alerts', items: [
    'Cards and alerts now show the clean game name. A bracket tag or emoji group moves to a small second line, in the order it appeared, never inside the title. A title of 50 or more characters is cut at a word edge, never in the middle of a word or an emoji.',
    'When a game renames itself and keeps the same id, PULSE treats it as the same game: the core name stays, it is never an alert and never shows up as a new game, and one line of rename history is kept. Search, /game, /settings watch and the settings picker match both the raw name and the clean name, and suggestions fill in the clean name.',
    'The jump alert now says the game was already listed and rose from X to Y players, and never says "new". 44 of 45 command slots used, 966 tests in 101 test files, 12 glyphs. No new command was added. 27 commands work without a server: 26 read commands and /forget in the bot DM; 17 write and staff commands stay server-only. English and German twins.',
  ] },
  { version: '2.43.0', date: '2026-12-23', title: 'Radar alerts that do not spam: a gate, a cap and a shelves view', items: [
    'A radar alert now fires only when a game is new (on no list in the last 24 hours), at or above the player floor (default 500, which the owner can change with /radar shelves floor) and on two or more shelves. A game already on a list that rises more than 50% since the last read alerts as its own type, radar_jump.',
    'At most 3 radar alerts per guild per hour and at most 1 jump. The rest are held and appear in the digest as a count ("and 4 more new games"); a held alert that is under the floor or gone from every list by digest time is dropped. A game on no shelf for 30 minutes leaves the board and is never announced, and the 24-hour seen set stays, so a game that returns after a gap is tagged "back on the list", not "new".',
    'Radar shelves (German /entdecken listen) now has a header line with the read time, shelves back, rows, unique games and how many are on several lists. A game on 3 or more shelves gets the strongest mark, a drawn glyph with no emoji, and a Movers this hour block shows up to 3 risers and 3 fallers with signed numbers, or says the previous read is too old and shows nothing. One radar log line a day at 00:05 Berlin time records unique, multi-shelf, gone and new; /status adds one radar churn line with per-shelf gained and lost; the owner gets one single DM after a whole week with no new above-floor multi-shelf game. 44 of 45 command slots used, 956 tests in 101 test files, 12 glyphs. No new command was added. 27 commands work without a server: 26 read commands and /forget in the bot DM; 17 write and staff commands stay server-only. English and German twins.',
  ] },
  { version: '2.42.0', date: '2026-12-23', title: 'Charts radar: one board, merged lists, new marks and a paused state', items: [
    'The charts radar reads Roblox\'s five public chart shelves (Top trending, Up and coming, Top playing now, Top revisited, Fun with friends) once at start and then every 10 minutes, with 5 asks per round and never a user\'s login. Top trending is the fastest rise in daily players this week, and Top playing now is by current players.',
    'A game on more than one shelf merges into one row and is marked as on several lists. Sponsored games are marked as ads and never count as rising. Games under 500 current players stay off the board and out of alerts; the owner can change that number. "New on the radar" means a game that was not on any list in the last 24 hours. The board shows chart player numbers, while a game page may show a live count from Roblox that can differ.',
    `When a shelf fails, the last good list stays with its age, and after three failed rounds in a row the radar shows a paused state. These lists are public game data; no player data is used. ${BOT_FACTS.commands} of ${BOT_FACTS.slotsMax} command slots used, 940 tests in 100 test files, 12 glyphs. 27 commands work without a server: 26 read commands and /forget in the bot DM; 17 write and staff commands stay server-only. English and German twins.`,
  ] },
  { version: '2.38.0', date: '2026-12-23', title: 'PULSE in your DMs: 25 read commands without a server', items: [
    '25 read commands now work on your own Discord account: in the bot DM, in group DMs and in any server, with no admin and no invite. They answer privately, so only you see the card, in your saved language, else English. The user link is the same app with integration_type=1 and scope applications.commands only.',
    '19 write and staff commands stay server-only. With no server they answer one short line with the invite link and change nothing. /help adds an account line with the user link.',
    '44 of 45 command slots used, 887 tests in 94 test files, 12 glyphs. No new command was added.',
  ] },
  { version: '2.37.0', date: '2026-12-23', title: 'Weekly friend board: play time, sessions and longest day', items: [
    '/friends now opens on a weekly friend board, not a list of names. Three boards: play time, sessions and longest day. Your own row always shows, marked, with the gap to the row above; up to 5 rows above and 5 below you sit around it, then the full board.',
    'The week starts Monday 00:00 Berlin time and the card shows the reset time. Only friends who accepted and allow stats sharing appear; blocked, pending and non-sharing friends leave no row and no count. Durations show at most two parts; elapsed time rounds down and remaining time rounds up.',
    '44 of 45 command slots used, 878 tests in 93 test files, 12 glyphs. No new command was added.',
  ] },
  { version: '2.36.0', date: '2026-12-23', title: 'Records view and a compact records block on seven cards', items: [
    '/records is now a view. /today, /stats, /achievements, /goals, /streak and /pulse show a compact records block with a See all records button. The records view shows your best day, days in a row, best week and a 12 month best, each with the date it was set; a new mark stays marked new for 7 days.',
    '44 of 45 command slots used, 868 tests in 93 test files. No new command was added.',
  ] },
  { version: '2.32.0', date: '2026-12-22', title: 'Keeps only what it needs and deletes on request', items: [
    'PULSE now keeps only what it needs, deletes everything on request, and an old backup cannot bring a deleted account back. 44 of 45 command slots used, 876 tests at that release.',
  ] },
  { version: '2.31.0', date: '2026-12-22', title: 'Pact cards in private threads, with a channel fallback', items: [
    'A play pact card now sits in its own private thread when the server allows threads. Server staff can read that thread. When the server allows no threads, the card stays in the channel and the reply says so. 44 of 45 command slots used, 866 tests at that release.',
  ] },
  { version: '2.30.0', date: '2026-12-22', title: 'Six-permission invite and one clear permission error', items: [
    'The invite now asks for six small permissions only (117824), never Administrator. When a permission is missing, one line names it and the server settings step to fix it. If PULSE cannot embed links, it sends a plain text reply once.',
  ] },
  { version: '2.29.0', date: '2026-12-22', title: 'AI lines say who wrote them', items: [
    'AI lines now say written by AI, with Facts from Roblox. Summary written by AI. below. A five second timeout, one try per provider, and a source check that drops numbers or names the source does not support.',
  ] },
  { version: '2.28.0', date: '2026-12-22', title: 'Play pact: a two-person card, flags only', items: [
    'Play pact: a two-person card. Two people both press join, and the card shows only flags: You both played on 3 days this week, and You both played {game} when both turned game sharing on. It never shows play time, one person\'s numbers or a leaderboard.',
    'Either side can leave and the card deletes for both. When one side is not tracking, the card says One side is not tracking, so this card waits. 44 of 45 command slots used, 839 tests.',
  ] },
  { version: '2.26.0', date: '2026-12-22', title: 'Pictures and servers: /game shows both', items: [
    'Game pictures: /game can show pictures of a game, and each picture comes from Roblox.',
    'Server list: /game shows public servers with players, fps and ping, sorted fullest first. Ping means the delay to the server: lower is better. One server needs no pager, and no public servers shows one clear line.',
  ] },
  { version: '2.23.0', date: '2026-12-22', title: 'Game search: /game finds a game even when the name is close', items: [
    'Game search: /game finds a game even when the name is close.',
  ] },
  { version: '2.22.0', date: '2026-12-22', title: 'Charts: the radar now reads Roblox\'s own charts', items: [
    'The radar now reads Roblox\'s own charts.',
  ] },
  { version: '2.21.0', date: '2026-12-22', title: 'German command list for all 43 commands', items: [
    'German command list: all 43 commands, 38 subcommands, 63 options and 30 choices carry German names and descriptions. Command names stay lowercase, every German description stays 1 to 100 characters and is never a copy of English, and choice values stay untouched.',
    'Reader language: replies follow the interaction locale. de and de-DE get German, every other locale gets English, and a language saved with /settings language wins over the locale.',
    'Fallback and help: a missing or blank German key returns the English text and logs one debug line per key. /help shows command names, descriptions, topics, headings, menu and footer in the reader language.',
    'No new command was added. PULSE stays at 43 live commands, 43 of 45 slash command slots used, with the /game card unchanged.',
  ] },
  { version: '2.20.3', date: '2026-12-22', title: 'Fixed visit line, real icon and real votes on /game', kind: 'Fixed', items: [
    'Visit line fixed: /game prints visit counts with the plain count formatter (40.3M total visits). The duration expander no longer reads the uppercase M in 40.3M as minutes, and the plain-header test confirms no time formatter sees a visit count.',
    'Real icon: /game calls the public game-icons route once, matches rows by targetId and accepts only a completed image on tr.rbxcdn.com. A missing icon shows no picture and leaves the card as it was.',
    'Real votes: /game calls the public votes route once and shows up and down as a share with the exact total from 20 votes up. Totals under 20 show no vote line, and an empty call never prints 0 up or 0 down.',
    'Cache and limits: icons cache for 1 day and votes for 10 minutes. Details, votes and icon are at most three fact calls, and the read-only guard allowlist gains the votes GET.',
  ] },
  { version: '2.20.2', date: '2026-12-22', title: 'Game option values read as plain text', kind: 'Fixed', items: [
    '/game reads its option with one helper: strings stay raw, numbers become digits, and objects use their value or name part. The live /game 1818 card no longer says No game for name "[object Object]".',
    'Lookup order is unchanged: URL, then number, then name. Number 1818 resolves to Crossroads through universe 13058. The card builder refuses any text containing object Object, and blank values never start a name lookup.',
  ] },
  { version: '2.20.1', date: '2026-12-22', title: 'Game lookup accepts URL, place id, universe id or name', kind: 'Fixed', items: [
    '/game accepts a URL, bare place id, bare universe id or name. A bare number is read as a universe id first, then converted as a place id when Roblox answers empty. Place 1818 gives universe 13058.',
    'Roblox placeholder rows count as empty and move to the next lookup step. Empty states name the exact form that was tried. The card, 43 commands and dependencies stay the same.',
  ] },
  { version: '2.20.0', date: '2026-12-22', title: 'Real game page: /game is the 43rd command', items: [
    '/game is the 43rd command. Its one required option takes a game name, id or Roblox link and offers autocomplete from played games and the radar cache.',
    'One public game-details call fills icon, name, creator with type, genre_l1, playing now with a fetch timestamp, total visits as a count, max players per server, created and updated dates, favourites and votes. Under 20 total votes prints no percentage.',
    'Owner history comes from the store: counted sessions add total time, session count, first and last played. A game not in history gets one short line. At most two Jump in buttons: the game and the owner history entry.',
    'The read-only guard allowlist gains the place-to-universe GET. PULSE stays read only with no new dependency.',
  ] },
  { version: '2.6.0', date: '2026-12-21', title: 'Jump in links, public player search, own status and privacy mode', items: [
    'Jump in links: one helper builds only https://www.roblox.com/games/start?placeId=<rootPlaceId>. No roblox:// links, no game instance, no private server links and no auto-join. Link buttons labelled Jump in (German Losspielen) appear on every card that shows games.',
    '/search player <name>: looks up a public Roblox username or display name and shows only username, display name, user id, created date, verified badge, one short description line and the headshot. Results cache for one hour with honest read time, cache-hit age and 429 or failed-refresh stale lines. It never shows another person\'s online, in-game or offline state, play time, game history, friends or inventory; an activity request returns one clear line in English and German.',
    'Own status card: /privacy status, the Show my status button and a synthetic /status alias show the tracked owner\'s state from the tracker: in a game with the game name and Jump in, online, in Studio, offline or no update yet, plus the last update in Berlin time. With privacy mode on, or for anyone other than the owner, it says Private and shows nothing else.',
    'Privacy mode: /privacy mode on|off and /privacy show with Turn privacy on/off and Show my status buttons, saved per person and off by default. When it is on, the status card and every card that would print live activity says Private; weekly reports and records omit live presence lines while all numbers stay. /stats, /history and /records keep working.',
    'Command footprint and tests: /search (subcommand player, option name) and /privacy (subcommands mode, show, status) join the command spec, both private member commands. Full suite 502 tests pass (486 existing plus 16 new); 33 of 35 slash commands used (under Discord\'s 100); version 2.6.0 in package files, lock, constants, help and footers. The HUB is not part of this release.',
  ] },
  { version: '2.5.0', date: '2026-12-21', title: 'Rest days, first times, a Monday week card, /foryou and patterns', items: [
    'Streak freezes: every 7th played day in a running streak earns one freeze, banked up to 2. A missed day spends one automatically and the streak continues; a missed day with an empty bank ends the streak. The streak card names it in one line and /records keeps earned, spent and left counts, tested with the member\'s own time zone.',
    'First-time cards: a game is marked NEW THIS WEEK in /history, /week and the week cards when its counted time in the person\'s own record reaches 10 minutes. /alerts records on|off (off by default) sends one private DM card per game with a Show my record button; it is never posted to a public channel.',
    'Monday week card: /alerts week on|off (off by default) sends one private card on Monday from 08:00 in the member\'s own time zone, respecting quiet hours and quiet mode and never repeated in the same week. It shows this week against last week, days played, best day, longest session, top game and the streak with freezes.',
    '/foryou picks three games by deterministic round-robin across the member\'s top played genres this month, from their own counted playtime only. Each row shows name, players now, age rating and one why line, and keeps sponsored rows marked. Each sort is cached 15 minutes, shows the fetch time and sort meaning, and keeps older data with a clear line on 429 or a failed read.',
    'The pattern card in /stats shows your most-played weekday and day part, weekend against weekday longest sessions and your usual start hour, from your own plays only. Below 4 weeks of record or 5 counted sessions it shows one line: Not enough data yet.',
    '/alerts week on|off and /alerts records on|off join the spec with German localizations; all new card text, buttons, notices and labels live in src/i18n.js with en and de entries. Every card stays readable and read-only.',
    'Tests and docs: test/pulse-250.test.js covers streak freezes, first-time cards and buttons, the Monday schedule and quiet hours, the for-you cache, 429 stale data and sponsored markers, and pattern thresholds. Full suite 486 tests pass; 31 of 35 slash commands used (under Discord\'s 100); version 2.5.0 in package files, lock, constants, help and footers; README, CHANGELOG, FEATURES and /help updated.',
  ] },
  { version: '2.4.1', date: '2026-12-21', title: 'Repository and CI size fix', items: [
    'Generated previews are no longer tracked; CI renders 90 cards and 180 screenshots and uploads them as a workflow artifact.',
    'Version 2.4.1 changes no bot feature. The full suite stays at 478 tests.',
  ] },
  { version: '2.4.0', date: '2026-12-21', title: 'German next to English, a streak warning and one share channel', items: [
    'Bot 2.4.0 puts German next to English. One saved language per member lives in /settings: English or Deutsch. Command names stay English; descriptions, options and choices are localized, and a missing German key falls back to English.',
    'Numbers and dates follow the chosen language: de-DE shows 1.234,5, dates show as TT.MM.JJJJ and time uses the 24-hour clock. The confirmation card arrives in the new language. A member may change only the language in /settings.',
    'Cards are readable by more people: every card has a one-line text fallback with its hero number, every uploaded image has an attachment description with its main number, units are written out, button labels start with a verb and stay within 38 characters, one Primary per row, and every option description stays one line under 100 characters.',
    'The join welcome is exactly one message with two buttons: Try it (primary) and Setup (secondary, ends in three steps with a real card). Nothing else is posted on join, a restart never reposts the welcome, and a server with no writable text channel gets one owner DM line instead.',
    '/profile settings saves one share channel and /profile share posts the share PNG(s) there with the existing caption and attachment description. A gone or unwritable channel gives one private picker line with a fresh channel select. share still makes its two PNGs only when pressed.',
    '/alerts streak on|off adds one nightly streak-at-risk warning: off by default, at most once a day, sent after 18:00 local only when at least 2 hours remain before midnight and today has no counted play. It has one "Show my streak" button. /help and the setup card link the live demo.',
    'listing.json adds the shared listing words: pitch, long description, five tags, invite URL with permissions 19456 and five listing images under 600 KB with captions. The test suite runs 478 tests; PULSE stays read only and adds no new dependency.',
  ] },
  { version: '2.3.0', date: '2026-12-21', title: 'The 30th command /demo, more options and a shorter welcome', items: [
    'Bot 2.3.0 adds the 30th slash command: /demo. It shows example data cards with a clear "Example data" label, so a new member can look around before linking anything. PULSE now uses 30 of 30 command slots.',
    'More options for existing commands: /pulse [view day|7d|28d] [compact], /goals [weekly_hours] [daily_minutes] [game] [game_hours] [clear_game], /profile [share] and /alerts on|off|time|test|quiet.',
    'One welcome message on join, with two buttons: Try it and Setup. Nothing else is posted when PULSE joins a server.',
    'A three step setup ends with a real card. Each step asks for the fewest words that still make sense, with one primary button.',
    'Share PNGs are smaller: 112 KB and 183 KB, still under 900 KB with the footer "Your numbers only.".',
    'PULSE stays read only: it never buys, trades, joins games, sends messages or adds friends, and it sends no DM unless the person asked.',
  ] },
  { version: '2.2.0', date: '2026-12-21', title: 'Profile card with images, friends and boards, and three sharing switches', items: [
    '/profile is now one card: the member\'s real Roblox headshot (420x420) and full-body avatar, a banner drawn from level, streak and best hour, a badge strip of up to six drawn glyphs plus "+N more", the numbers (level, PULSE score, all-time hours, current streak, best day, favourite game, first tracked day) and a tagline of up to 60 characters.',
    'Share makes two PNGs only when pressed: 1200x630 and 1080x1350. Both end with the footer "Your numbers only." and both stay under 900 KB.',
    '/settings has three sharing switches, one per shared thing: show headshot (on by default), show streak to the server (off) and show tagline (off). There is no master switch.',
    'Friends and boards are private by default. No member appears in any list, board or compare until they opt in. A board shows one metric over one window, such as days tracked, last 7 days, and every rank carries that member\'s own change against last week. A member who did not opt in never appears in a board, not even as an empty row or a count.',
    'Compare rows are written in words, such as "1.4 hours more than last week". Leaving a board is one press, no reason asked, effective at once. A hidden number is never inferable from shown numbers.',
    'Images come only from Roblox thumbnails. A drawn initials placeholder in PULSE colours shows while an image is pending or hidden. PULSE stays read only and adds no new AI calls.',
  ] },
  { version: '2.1.0', date: '2026-12-21', title: 'Faster cards, five clear states and a weekly note for the owner', items: [
    'Cards answer inside Discord\'s 3 second window now. A reply guard keeps every answer on time, and cards follow hard budgets: a title of up to 60 characters, three fields, up to 6,000 characters in total, a phone stack check, a plain fallback line above every card and no empty strings.',
    'Every panel shows one of five written states: loading, empty first use, no match, failed and done. An empty panel says what to do next and never says "No data".',
    'Long cards show at most four actions: Refresh, Chart, Overview and Window. Charts state their time window in words, such as "last 7 days". Where a card shows an average, the 7-day and 28-day averages sit together.',
    'A small usage log records five events only. It is written so that a failed log never breaks a command.',
    '"Your three numbers": a private weekly DM to the owner, every Monday after 09:00 Berlin. It shows active members, commands that worked as a share, the top failure by command name and a quiet-hour reading. Each line says "not enough data yet" when there is too little, and it never names a member.',
    'PULSE stays read only: it never buys, trades, joins games, sends messages or adds friends. 29 slash commands stay live, and no new AI calls were added.',
  ] },
  { version: '2.0.0', date: '2026-12-21', title: 'Profile, friends and history arrive', items: [
    'Version 2.0.0 adds four new slash commands: /collection, /mydata, /friends and /history. With /radar and /recap from 1.0.0, the bot now has 29 live slash commands (29 of 30).',
    '/profile is now your PULSE profile: a hero card with banner, name, bio, pinned favourite game, level bar, top 3 games, account age, badges and milestones, one Edit modal and a Share image (720 px, pulse-profile.png).',
    '/collection sorts played games into your own categories, and the activity calendar shows one Berlin month per view with Previous and Next.',
    '/mydata lists what PULSE stores for you, gives seven privacy switches, removes your cookie, exports pulse-data.json privately or deletes all your data. A profile is friends-only by default.',
    '/friends is a private hub with Overview, Leaderboard, Discover, Groups and Requests. Connections need approval from both sides; a friend sees only what you allow; blocking hides both ways and tells nobody.',
    'Friend Compare shows two 28-day heatmaps, shared games, record battles and shared milestones. Friend Challenges compare real past stats and expire cleanly with a frozen result. Cheer is one manual cheer a day when a friend turns it on.',
    '/history adds nine subsections: Sessions, Session Notes, Time Capsules, Session DNA, PULSE Eras, Pairing Finder, Mystery Metric, Rotation Wheel and Calendar. Session notes stay visible only to you.',
    'Also new: PULSE Wrapped with a share image, a live session card, game pages, On This Day, Past Self, Pulse Quest, What Your Score Needs, JSON export and 26 profile milestones.',
    'PULSE stays read only. No buys, trades, Roblox joins, Roblox messages, Roblox friend adds or predictions of future activity. No new AI calls in 2.0.',
  ] },
  { version: '1.0.0', date: '2026-12-21', title: 'First full release: radar, alerts and weekly recap', items: [
    'Adds /radar with trending, upcoming, rated and keyword views: up to 5 games per page with players, rating and a 10-minute cache.',
    'Member alerts 2.0 (/alerts on, off, time, test) with two alert kinds only, one optional card a day, three a week, quiet hours and a sent-log so retries never double-send.',
    '/recap preview shows the weekly recap privately: one proof sentence, 3 to 5 what-changed items and an Open my week button.',
    '25 slash commands live at release. Every earlier command keeps working. No new AI calls.',
  ] },
  { version: '0.13.0', date: '2026-12-21', title: 'Alerts 2.0 and the weekly recap', items: [
    'Per-member /alerts with on, off, time and test. Two alert kinds only, with hard caps and quiet hours.',
    'Weekly recap card with a proof number, what-changed items and a private /recap preview.',
  ] },
  { version: '0.12.0', date: '2026-12-21', title: 'Radar arrives', items: [
    '/radar with trending, upcoming, top rated and keyword search, five games per page and a 10-minute cache. Real public Roblox data with no cookie.',
    'One optional AI line about what changed this week, from numbers only.',
  ] },
  { version: '0.11.0', date: '2026-12-20', title: 'Records, achievements, goals and streak arrive', items: [
    'Four new slash commands: /records, /achievements, /goals and /streak. The bot had 23 live slash commands at this release.',
    '/records shows personal bests with the date each was set: longest session, best day, best streak and top game.',
    '/achievements shows badge progress (3 of 7 in the example) and the 24-badge catalogue total, earned from counted sessions only.',
    '/goals shows daily and weekly targets with the time left this week (2h 10m in the example) and no punishment for a missed day.',
    '/streak shows the current and best streak with a 14-day mark row in the example. Today counts while it is still today.',
  ] },
  { version: '0.10.0', date: '2026-12-20', title: 'Pulse Glass 2 cards arrive', items: [
    'New private Pulse Glass 2 cards: /pulse, /timeline and /heatmap, all built on the Pulse Core engine.',
    'Each card uses one shared container, a blue accent, a drawn glyph header, 1–3 short body lines and a "Read only." footer.',
    '19 slash commands registered. The suite runs 248 tests. No new AI calls.',
  ] },
  { version: '0.9.0', date: '2026-12-20', title: 'Pulse Core engine under the hood', items: [
    'Pure engine for timeline, heatmap, streaks, records, the Pulse Score (50/30/20), goals and the achievement catalogue.',
    'Shipped behind the scenes with no new commands or card changes in this version.',
  ] },
  { version: '0.8.2.1', date: '2026-12-20', title: 'First-call AI provider fix', kind: 'Fixed', items: [
    'A provider with a key and no active block window is tried on the first call.',
    'A refused provider is skipped only for its 10-minute block window.',
  ] },
  { version: '0.8.2', date: '2026-12-20', title: 'NVIDIA Nemotron joins as first AI provider', items: [
    'Provider order is NVIDIA, then Gemini, then the free public endpoint, then the plain data answer.',
    'Gemini default moved to gemini-3.5-flash-lite; /health shows one AI line without any key text.',
  ] },
  { version: '0.8.1', date: '2026-12-20', title: 'AI provider recovery fixes', kind: 'Fixed', items: [
    'Keyless endpoint pauses after a free-limit reply or HTTP 429; refused Gemini keys are skipped for 10 minutes.',
    'If AI is busy, /ask still shows your data summary.',
  ] },
  { version: '0.8.0', date: '2026-12-20', title: 'Ask AI, full review card, PULSE symbols', items: [
    'New private /ask AI chat from your tracked facts only, with an "Ask again" modal.',
    'New owner-only /review card with every non-empty section and an "Ask the AI about this" button.',
    'PULSE\'s own small unicode symbol set replaces emoji on cards.',
  ] },
  { version: '0.7.1', date: '2026-12-20', title: 'Presence recovery and the PULSE name', kind: 'Fixed', items: [
    'Presence error cards show only while presence is failing now, and one missed check shows a quiet retry line.',
    'Bot brand changed from Lantern to PULSE on every card, error line and doc.',
  ] },
  { version: '0.7.0', date: '2026-12-20', title: 'Liquid glass cards and the read-only guard', items: [
    'Glass card refresh with wide banners, bold titles, thin dividers, glyph accents, code pills and link buttons.',
    'Hard read-only Roblox guard: one allowlist, GET-only reads, one fixed presence POST, cookie never shown.',
  ] },
  { version: '0.6.0', date: '2026-12-20', title: 'Monthly recap, CSV export, record alerts', items: [
    'Monthly recap card, CSV export from /settings, alerts for new personal records and 7/30-day streak milestones.',
    'The 50 new features and 50 upgrades plan is complete.',
  ] },
  { version: '0.5.0', date: '2026-12-20', title: 'Watchlist, alert controls and weekly recap', items: [
    'Watch games for public update and visit milestones; switch alert types, DM alerts, snooze and test alerts.',
    'Weekly recap posts on Sunday at digest time when alerts are on.',
  ] },
  { version: '0.4.0', date: '2026-12-20', title: 'News filters and profile history', items: [
    '/news gains category and keyword filters.',
    '/profile adds account age, next anniversary and grouped change logs for names, counts, avatar and groups.',
  ] },
  { version: '0.3.0', date: '2026-12-20', title: 'Goals, habits and the settings hub', items: [
    'Daily and weekly play goals with progress bars and a goal-reached alert.',
    'Stats view for this year, habit summaries, game compare, trending history and the owner /settings hub.',
  ] },
  { version: '0.2.0', date: '2026-12-20', title: 'The blue pulse glass theme and /help', items: [
    'Deep navy, cyan-blue accent and glassy panels across cards, menus and previews.',
    '/help hub, level and XP, streak, records, monthly spotlight and plain-text bars.',
  ] },
  { version: '0.1.2', date: '2026-12-20', title: 'Hosting checklist', kind: 'Docs', items: [
    'Short checklist for a free 256 MB Node host, plus env-name aliases for application and alert channel.',
  ] },
  { version: '0.1.1', date: '2026-12-20', title: 'Presence cookie support', items: [
    'Optional owner cookie for the one presence read, clear cookie messages and cookie redaction before logs or cards.',
  ] },
  { version: '0.1.0', date: '2026-12-20', title: 'First release', items: [
    'Private tracker for one Roblox player: 12 slash commands, 60-second presence polls, session building, JSON state, optional alerts and a first card system.',
  ] },
];

/* ------------------------------------------------------------------ */
/* Page registry for meta, OG images, sitemap and checks               */
/* ------------------------------------------------------------------ */
export const PAGES = [
  { slug: 'index', path: '/', file: 'index.html', title: 'PULSE — Read-only Roblox tracking in Pulse Glass 2 cards', short: 'Home', desc: 'PULSE is a private, read-only Discord bot that turns your Roblox play into clear cards: profile, friends, history, Pulse Score and more. Example data.', kicker: 'READ-ONLY ROBLOX TRACKING FOR DISCORD', ogSub: 'Track your Roblox play. Read Pulse Glass cards.', glyph: '●' },
  { slug: 'features', path: '/features', file: 'features.html', title: 'Features — PULSE for Discord', short: 'Features', desc: `Pulse Glass 2 cards, timeline, heatmap, Pulse Score, records, profile, friends, history, radar, /demo and every live PULSE command. ${BOT_FACTS.commands} commands. Example data.`, kicker: 'WHAT PULSE DOES', ogSub: 'One living pulse system for every Roblox stat.', glyph: '▦' },
  { slug: 'commands', path: '/commands', file: 'commands.html', title: `Commands — all ${BOT_FACTS.commands} PULSE slash commands`, short: 'Commands', desc: `Search all ${BOT_FACTS.commands} live PULSE slash commands, options and copyable examples. /game, /privacy, /foryou, /demo, /friends, /history and /mydata are live. Example data.`, kicker: 'COMMAND EXPLORER', ogSub: `${BOT_FACTS.commands} live commands. Profile, friends, history and more.`, glyph: '›' },
  { slug: 'dm', key: 'dm', path: '/dm', file: 'dm.html', title: 'PULSE in your DMs — read commands without a server', short: 'PULSE in your DMs', desc: `PULSE in your DMs: 27 read commands and /forget work without a server, for ${BOT_FACTS.readCommands} commands in all. Click the user link, then type /today. Example data.`, kicker: `PULSE IN YOUR DMS · BOT ${CONFIG.botVersion}`, ogSub: `${BOT_FACTS.readCommands} commands without a server. No admin.`, glyph: '›' },
  { slug: 'score', path: '/score', file: 'score.html', title: 'Pulse Score calculator — PULSE', short: 'Pulse Score', desc: 'Try the real Pulse Score formula: time 50, consistency 30, variety 20. Example inputs, real formula, live result. Example data.', kicker: 'PULSE SCORE · 0–100', ogSub: 'Example inputs. Real formula. See your score live.', glyph: '●' },
  { slug: 'playground', path: '/playground', file: 'playground.html', title: 'Playground — PULSE demos with example data', short: 'Playground', desc: 'Play with a sample timeline, an 8-week heatmap, a profile builder, a wrapped card, eleven Pulse Glass 2 cards, five card states and a quiz. All example data.', kicker: 'PLAYGROUND · EXAMPLE DATA', ogSub: 'Timeline, heatmap, profile builder, five states. Example data.', glyph: '▦' },
  { slug: 'discover', path: '/discover', file: 'discover.html', title: 'Radar and Ask AI — PULSE', short: 'Discover', desc: 'See how PULSE radar picks games with a reason and a method line, and six example /ask answers from tracked facts. Radar is live. Example data.', kicker: 'RADAR + ASK AI', ogSub: 'Radar picks with reasons. AI answers from your own facts.', glyph: '↑' },
  { slug: 'compare', path: '/compare', file: 'compare.html', title: 'Compare — PULSE vs password bots', short: 'Compare', desc: `An honest comparison: PULSE ${CONFIG.botVersion} read-only today and a generic Roblox bot that asks for your password. Example data on demos.`, kicker: 'HONEST COMPARISON', ogSub: 'Read-only by design, not by promise alone.', glyph: '▲' },
  { slug: 'privacy', path: '/privacy', file: 'privacy.html', title: 'Privacy policy — what PULSE stores and what it never sees', short: 'Privacy', desc: `PULSE privacy policy for bot ${BOT_FACTS.version}: controller and host, five stored rows with exact retention, what is never seen, legal basis, rights and /forget. Example data.`, kicker: 'PRIVACY POLICY', ogSub: 'What PULSE stores. What it never sees. Exact retention.', glyph: '✓' },
  { slug: 'setup', path: '/setup', file: 'setup.html', title: 'Setup — from invite to first tracked session', short: 'Setup', desc: 'Three steps from adding PULSE to your server to your first counted session, with real permissions 117824, six small permissions and example cards. Example data.', kicker: 'SETUP GUIDE', ogSub: 'Three steps to your first counted session.', glyph: '▲' },
  { slug: 'changelog', path: '/changelog', file: 'changelog.html', title: 'Changelog — PULSE release notes', short: 'Changelog', desc: `Real PULSE release notes, newest first. Current bot version ${CONFIG.botVersion}: daily digest, missed-alert recovery and readable 30-day strip.`, kicker: 'CHANGELOG', ogSub: `Real release notes for ${CONFIG.botVersion}. Daily digest and recovery.`, glyph: '≡' },
  { slug: 'faq', path: '/faq', file: 'faq.html', title: 'FAQ — PULSE: cookie, safety, friends and current answers', short: 'FAQ', desc: `Straight answers about PULSE: cookie safety, ban risk, zero play time, data storage, friends privacy, the real invite link and version ${CONFIG.botVersion}. Example data on demos.`, kicker: 'QUESTIONS, ANSWERED', ogSub: 'Cookie safety, zero play time, data and current facts.', glyph: '›' },
  { slug: 'about', path: '/about', file: 'about.html', title: 'About — PULSE, built by sleepy-classic', short: 'About', desc: 'Who builds PULSE, how this site is made, and where to send a question. No fake team, no trackers, no real user data. Example data only.', kicker: 'ABOUT PULSE', ogSub: 'Built by sleepy-classic. No fake team. No trackers.', glyph: '●' },
  { slug: 'status', path: '/status', file: 'status.html', title: 'Status — PULSE release version and bot state', short: 'Status', desc: `Bot version and release status from a static status.json file. Current bot version ${CONFIG.botVersion} with ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots used and ${BOT_FACTS.tests} tests. Example data on demos.`, kicker: 'RELEASE STATUS', ogSub: `Bot ${CONFIG.botVersion} is live. Read the release facts.`, glyph: '▲' },
  { slug: 'limits', path: '/limits', file: 'limits.html', title: 'Limits — what PULSE cannot do, in plain lines', short: 'Limits', desc: 'Known PULSE limits in short lines: it cannot see time it did not observe, reads one Roblox account per person, never shows your numbers to another. Example data.', kicker: 'KNOWN LIMITS', ogSub: 'What PULSE cannot do, in short honest lines.', glyph: '▤' },
  { slug: 'alerts', path: '/alerts', file: 'alerts.html', title: 'Alerts — daily digest at 20:00 Berlin, quiet hours 23:00-08:00', short: 'Alerts', desc: 'PULSE alerts: one daily digest at 20:00 Berlin by default, quiet hours 23:00-08:00, /alerts time and /alerts quiet, no @everyone ever, one recovery line. Example data.', kicker: 'ALERTS · DAILY DIGEST', ogSub: 'One daily digest at 20:00 Berlin. No pings ever.', glyph: '▲' },
  { slug: 'profile', path: '/profile', file: 'profile.html', title: 'Profile — PULSE card with headshot, avatar and share PNGs', short: 'Profile', desc: 'The PULSE 2.2 profile: one card with Roblox headshot, full-body avatar, banner, badges, numbers, a 60 character tagline and two share PNGs. Example data.', kicker: 'PROFILE · PULSE 2.2.0', ogSub: 'One profile card. Your numbers only.', glyph: '■' },
  { slug: 'hub', path: '/hub', file: 'hub.html', title: 'PULSE HUB — one phone screen before you play', short: 'Hub', desc: 'The PULSE HUB as a phone-width mock card: greeting, local time, game tiles with Jump in, follow row and five buttons. Example data.', kicker: 'PULSE HUB · EXAMPLE DATA', ogSub: 'One phone screen before you play. Example data.', glyph: '▦' },
  { slug: 'portal', path: '/portal', file: 'portal.html', title: 'Portal — how Jump in opens Roblox without auto-join', short: 'Portal', desc: 'How PULSE Jump in works: a Roblox start link for the game place opens the app on a phone and the game page on desktop. No auto-join. Example data.', kicker: 'JUMP IN · PORTAL', ogSub: 'Jump in opens Roblox. PULSE never joins.', glyph: '◎' },
  { slug: 'friends', path: '/friends', file: 'friends.html', title: 'Friends — weekly friend board, friend codes and party', short: 'Friends', desc: 'PULSE friends: the weekly friend board for play time, sessions and longest day, friend codes, party ready-up, jump in, game night poll and duo quests. Example data.', kicker: 'FRIENDS · WEEKLY BOARD', ogSub: 'The weekly friend board, friend codes and one jump in.', glyph: '●●' },
  { slug: 'quests', path: '/quests', file: 'quests.html', title: 'Quests — daily and weekly quests without pressure', short: 'Quests', desc: 'PULSE quests: daily and weekly quests, at most three a week, duo quests, badges, streak freezes earned by playing and /pause streak. Example data.', kicker: 'QUESTS · NO PRESSURE', ogSub: 'Small quests. no leaderboards, no buying, no nagging.', glyph: '✓' },
  { slug: 'passport', path: '/passport', file: 'passport.html', title: 'Passport — your profile card, badges and share image', short: 'Passport', desc: 'The PULSE passport: your own profile card with avatar, badges, milestones, games played and one share image. It never shows password or Robux. Example data.', kicker: 'PASSPORT · YOUR CARD', ogSub: 'Your Roblox story on one card. Example data.', glyph: '■' },
  { slug: 'search', path: '/search', file: 'search.html', title: 'Search — public Roblox profile info only', short: 'Search', desc: 'PULSE player search shows public profile info only: avatar, name, joined date and badges. Online status is for your own account only. Example data.', kicker: 'SEARCH · PUBLIC ONLY', ogSub: 'Search a player. Public facts only. Example data.', glyph: '›' },
  { slug: 'creator', path: '/creator', file: 'creator.html', title: 'Creator — your game’s public numbers, never revenue', short: 'Creator', desc: 'The PULSE creator deck for your own game: players now, visits, likes, favourites, created date, milestones and Jump in preview. Never revenue. Example data.', kicker: 'CREATOR · GAME DECK', ogSub: 'Public numbers only. Never revenue. Example data.', glyph: '▲' },
  { slug: 'game', path: '/game', file: 'game.html', title: 'Game — PULSE /game card, pictures and servers', short: 'Game', desc: 'The PULSE /game card on a phone: Crossroads icon, example pictures, server rows with players, fps and ping, public facts, votes, history and Jump in. Example data.', kicker: 'GAME · /GAME CARD', ogSub: 'Crossroads, pictures, servers, public numbers. Example data.', glyph: '▲' },
  { slug: 'charts', path: '/charts', file: 'charts.html', title: 'Charts — what PULSE watches outside your profile', short: 'Charts', desc: 'PULSE reads five public Roblox chart shelves once at start and every 10 minutes, with merged lists, ads marked, new radar marks and a paused state. Public game data only.', kicker: 'CHARTS · ROBLOX RADAR', ogSub: 'The charts radar. Public game data only.', glyph: '▦' },
  { slug: 'pacts', path: '/pacts', file: 'pacts.html', title: 'Play pact — a two-person card, flags only — PULSE', short: 'Play pact', desc: 'Play pact: one card for two people. Both press join, and the card shares flags only: days played this week and a shared game. Example data.', kicker: 'PLAY PACT · FLAGS ONLY', ogSub: 'One card for two people. Flags only. Example data.', glyph: '◊' },
  { slug: 'tutorial', path: '/tutorial', file: 'tutorial.html', title: 'Tutorial — start PULSE in 8 simple steps', short: 'Tutorial', desc: 'A guided walk through PULSE in eight steps: add the bot, open your HUB, count play, pick games, read your cards, a play pact and alerts. Example data.', kicker: 'TUTORIAL · EIGHT STEPS', ogSub: 'Eight steps from first look to your open HUB.', glyph: '▸' },
  { slug: 'history', path: '/history', file: 'history.html', title: 'History — PULSE Sessions, Session DNA, Eras and more', short: 'History', desc: 'Nine ways into your real play history: Sessions, Notes, Time Capsules, Session DNA, PULSE Eras, Pairing Finder, Mystery Metric, Wheel and Calendar. Example data.', kicker: 'HISTORY · PULSE 2.1.0', ogSub: 'Nine ways to browse your real counted play history.', glyph: '≡' },
  { slug: 'my-data', path: '/my-data', file: 'my-data.html', title: 'Privacy and My Data — PULSE /mydata, /settings and export', short: 'My data', desc: 'PULSE /mydata: list stored data, encrypted cookie vault, export pulse-data.json, delete all. Three sharing switches live in /settings. Private by default. Example data.', kicker: 'PRIVACY · MY DATA', ogSub: 'List your data. Export or delete it. Share by choice.', glyph: '✓' },
  { slug: 'glass', path: '/glass', file: 'glass.html', title: 'Glass and depth demo — PULSE site v3.1', short: 'Glass demo', desc: 'See PULSE site v3.1 up close: three glass tiers side by side, five depth levels, three springs with Replay and one card with motion on and off. Example data.', kicker: 'GLASS AND DEPTH DEMO', ogSub: 'Three glass tiers. Five depth levels. Smooth spring motion.', glyph: '◈' },
  { slug: 'profile-card', path: '/profile-card', file: 'profile-card.html', title: 'Profile card — PULSE headshot, avatar, badges and five depths', short: 'Profile card', desc: 'One PULSE profile card: real Roblox headshot, full-body avatar, banner, six-badge strip with +N more, seven numbers, a 60 character tagline and five depths. Example data.', kicker: 'YOUR PROFILE CARD · PULSE 2.2.0', ogSub: 'One profile card. Headshot, avatar, badges, numbers.', glyph: '■' },
  { slug: 'boards', path: '/boards', file: 'boards.html', title: 'Friends and boards — PULSE one metric, one window', short: 'Friends and boards', desc: 'PULSE friends and boards: nothing is shared until a member turns it on, one metric over one window, ranks with weekly change and one-press leave. Example data.', kicker: 'FRIENDS AND BOARDS · PULSE 2.2.0', ogSub: 'Nothing is shared until the member turns it on.', glyph: '●●' },
  { slug: 'what-you-share', path: '/what-you-share', file: 'what-you-share.html', title: 'What you share — PULSE three switches, plainly explained', short: 'What you share', desc: 'The three PULSE sharing switches in /settings, what each shows and who sees it. A hidden number is never inferable; a hidden member never counts. Example data.', kicker: 'WHAT YOU SHARE · PULSE 2.2.0', ogSub: 'Three switches. One shared thing each. Private by default.', glyph: '◊' },
  { slug: 'share-cards', path: '/share-cards', file: 'share-cards.html', title: 'Share cards — PULSE 1200x630 and 1080x1350 examples', short: 'Share cards', desc: 'The two PULSE share cards side by side: 1200x630 and 1080x1350 PNGs with the footer "Your numbers only.", both under 900 KB. Example data.', kicker: 'SHARE CARD GALLERY · PULSE 2.2.0', ogSub: 'Two PNGs, only when pressed. Your numbers only.', glyph: '▦' },
  { slug: 'commands-demo', path: '/commands/demo', file: 'commands/demo.html', title: 'Demo command — PULSE cards with example data', short: 'Demo', desc: 'Try /demo: PULSE shows example cards, numbers and actions with a clear "Example data" label. Nothing is read or stored before you link. Example data.', kicker: 'DEMO COMMAND · /demo', ogSub: 'Look around first. Every number is example data.', glyph: '◈' },
  { slug: 'imprint', path: '/imprint', file: 'imprint.html', title: 'Imprint — PULSE contact and operator details', short: 'Imprint', desc: 'Imprint for PULSE: contact email and a clearly marked note that the operator details are not yet filled in. No invented name, street or tax number. Example data.', kicker: 'IMPRINT · CONTACT', ogSub: 'Who stands behind PULSE. Operator details still pending.', glyph: '▤' },
  { slug: 'terms', path: '/terms', file: 'terms.html', title: 'Terms of use — PULSE', short: 'Terms', desc: 'PULSE terms in plain words: free to use, no warranty, fair use, how to stop and how to delete your data. Demos use example data.', kicker: 'TERMS · PLAIN WORDS', ogSub: 'Free, no warranty, fair use, leave any time.', glyph: '≡' },
  { slug: 'listing', path: '/listing', file: 'listing.html', title: 'Listing — PULSE pitch, description, tags and images', short: 'Listing', desc: 'The real PULSE listing words: pitch, long description opening, five tags, install link with permissions 117824 and five listing images with captions. Example data.', kicker: 'LISTING · THE BOT’S OWN WORDS', ogSub: 'Pitch, description, tags and five images. No rewrite.', glyph: '▤' },
  { slug: 'accessibility', path: '/accessibility', file: 'accessibility.html', title: 'Accessibility — tested and not tested', short: 'Accessibility', desc: 'PULSE accessibility: aiming for WCAG 2.1 AA and EN 301 549 v3.2.1. See what was tested (keyboard, 150% text, contrast, reduced motion) and what was not. Example data.', kicker: 'ACCESSIBILITY · AIMING FOR WCAG 2.1 AA', ogSub: 'What we tested, what we did not. Aiming for WCAG 2.1 AA.', glyph: '◎' },
  { slug: 'what-pulse-never-does', path: '/what-pulse-never-does', file: 'what-pulse-never-does.html', title: 'What PULSE never does — six promises', short: 'Never does', desc: 'Six promises: PULSE never joins your game, never buys, trades or sends messages, never adds friends, never shares live activity, never sells data, no ads. Example data.', kicker: 'THE PROMISE · SIX LINES', ogSub: 'Six lines PULSE will never cross.', glyph: '✓' },
  { slug: 'roadmap', path: '/roadmap', file: 'roadmap.html', title: `Roadmap — PULSE ${CONFIG.botVersion} and ideas beyond`, short: 'Roadmap', desc: `What is live in PULSE ${CONFIG.botVersion}, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots used, and ideas beyond that are not promises. Example data on demos.`, kicker: 'ROADMAP', ogSub: `PULSE ${CONFIG.botVersion} is live. ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots used.`, glyph: '↑' },
  { slug: '404', path: '/404', file: '404.html', title: 'Card not found — PULSE', short: '404', desc: 'This PULSE card is not in the deck. Head back to the home page or search the commands. Every demo uses example data.', kicker: '404 · CARD NOT FOUND', ogSub: 'This card is not in the deck.', glyph: '●', noindex: true },
];

/* Thirteen German pages: seven from v2.0, profile, friends, history, my-data, different and first-minute. */
export const DE_PAGES = [
  { slug: 'de-index', key: 'index', path: '/de/', file: 'de/index.html', lang: 'de', title: 'PULSE — Roblox-Spielzeit als klare Pulse-Glass-Karten', short: 'Start', desc: 'PULSE ist ein privater Nur-Lese-Discord-Bot, der deine Roblox-Spielzeit in klare Karten fasst: Profil, Freunde, Verlauf und mehr. Beispieldaten in jeder Demo.', kicker: 'PRIVATER ROBLOX-TRACKER FÜR DISCORD', ogSub: 'Verfolge dein Roblox-Spiel. Lies klare Pulse-Glass-Karten.', glyph: '●' },
  { slug: 'de-features', key: 'features', path: '/de/features', file: 'de/features.html', lang: 'de', title: 'Funktionen — PULSE für Discord', short: 'Funktionen', desc: `Pulse-Glass-2-Karten, Zeitachse, Heatmap, Pulse Score, Bestwerte, Profil, Freunde, Verlauf, Radar, KI, /demo und alle ${BOT_FACTS.commands} Befehle. Beispieldaten.`, kicker: 'WAS PULSE KANN', ogSub: 'Ein lebendiges Puls-System für jede Roblox-Statistik.', glyph: '▦' },
  { slug: 'de-commands', key: 'commands', path: '/de/commands', file: 'de/commands.html', lang: 'de', title: `Befehle — alle ${BOT_FACTS.commands} PULSE-Slash-Befehle`, short: 'Befehle', desc: `Durchsuche alle ${BOT_FACTS.commands} Live-Befehle mit Optionen und Beispielen. /game, /privacy, /foryou und /settings sind live. Beispieldaten.`, kicker: 'BEFEHLS-EXPLORER', ogSub: `${BOT_FACTS.commands} Live-Befehle. Profil, Freunde, Verlauf und mehr.`, glyph: '›' },
  { slug: 'de-dm', key: 'dm', path: '/de/dm', file: 'de/dm.html', lang: 'de', title: 'PULSE in deinen DMs — Befehle ohne Server', short: 'PULSE in deinen DMs', desc: `PULSE in deinen DMs: 27 Lese-Befehle und /forget laufen ohne Server, zusammen ${BOT_FACTS.readCommands} Befehle. Klick auf den Nutzerlink und tippe dann /today. Beispieldaten.`, kicker: `PULSE IN DEINEN DMS · BOT ${CONFIG.botVersion}`, ogSub: `${BOT_FACTS.readCommands} Befehle ohne Server. Kein Admin.`, glyph: '›' },
  { slug: 'de-score', key: 'score', path: '/de/score', file: 'de/score.html', lang: 'de', title: 'Pulse Score Rechner — PULSE', short: 'Pulse Score', desc: 'Probiere die echte Pulse-Score-Formel: Zeit 50, Beständigkeit 30, Vielfalt 20. Beispielwerte, echte Formel, sofortiges Ergebnis. Beispieldaten.', kicker: 'PULSE SCORE · 0–100', ogSub: 'Beispielwerte rein. Echte Formel. Ergebnis sofort sehen.', glyph: '●' },
  { slug: 'de-datenschutz', key: 'privacy', path: '/de/datenschutz', file: 'de/datenschutz.html', lang: 'de', title: 'Datenschutzerklärung — was PULSE speichert und nie sieht', short: 'Datenschutz', desc: `Datenschutz bei PULSE für Bot ${BOT_FACTS.version}: Verantwortlicher, Hoster, fünf Fristen, was nie gesehen wird, Rechtsgrundlagen, Rechte und /forget.`, kicker: 'DATENSCHUTZ', ogSub: 'Was PULSE speichert. Was es nie sieht. Genaue Fristen.', glyph: '✓' },
  { slug: 'de-setup', key: 'setup', path: '/de/setup', file: 'de/setup.html', lang: 'de', title: 'Einrichtung — vom Einladen bis zur ersten Sitzung', short: 'Einrichtung', desc: 'Drei Schritte von PULSE auf deinem Server bis zur ersten gezählten Sitzung: echte Rechte 117824, sechs kleine Berechtigungen, klare Hinweise und Beispielkarten. Beispieldaten.', kicker: 'EINRICHTUNG', ogSub: 'Drei Schritte bis zur ersten gezählten Sitzung.', glyph: '▲' },
  { slug: 'de-faq', key: 'faq', path: '/de/faq', file: 'de/faq.html', lang: 'de', title: 'Häufige Fragen — PULSE: Cookie, Sicherheit, Freunde und aktuelle Fakten', short: 'FAQ', desc: `Klare Antworten zu PULSE: Cookie, Sperrrisiko, Speicherung, Freunde-Datenschutz, Einladung und Version ${CONFIG.botVersion}. Beispieldaten in jeder Demo.`, kicker: 'FRAGEN, BEANTWORTET', ogSub: 'Cookie-Sicherheit, Null-Spielzeit und aktuelle Fakten.', glyph: '›' },
  { slug: 'de-profile', key: 'profile', path: '/de/profile', file: 'de/profile.html', lang: 'de', title: 'Profil — PULSE-Karte mit Headshot, Avatar und Teilen-PNGs', short: 'Profil', desc: 'Das PULSE-2.2-Profil: eine Karte mit Roblox-Headshot, Ganzkörper-Avatar, Banner, Abzeichen, Zahlen, Tagline bis 60 Zeichen und zwei Teilen-PNGs. Beispieldaten.', kicker: 'PROFIL · PULSE 2.2.0', ogSub: 'Eine Profilkarte. Deine Zahlen allein.', glyph: '■' },
  { slug: 'de-hub', key: 'hub', path: '/de/hub', file: 'de/hub.html', lang: 'de', title: 'PULSE HUB — ein Handy-Bildschirm vor dem Spielen', short: 'Hub', desc: 'Der PULSE HUB als Handy-Karte: Begrüßung, Ortszeit, Spiele-Kacheln mit Jump in, Gefolgt-Zeile und fünf Knöpfe. Beispieldaten.', kicker: 'PULSE HUB · BEISPIELDATEN', ogSub: 'Ein Handy-Bildschirm vor dem Spielen. Beispieldaten.', glyph: '▦' },
  { slug: 'de-portal', key: 'portal', path: '/de/portal', file: 'de/portal.html', lang: 'de', title: 'Portal — wie Jump in Roblox öffnet, ohne Auto-Beitritt', short: 'Portal', desc: 'So funktioniert PULSE Jump in: Ein Roblox-Startlink öffnet auf dem Handy die App und am Desktop die Spielseite. Kein Auto-Beitritt. Beispieldaten.', kicker: 'JUMP IN · PORTAL', ogSub: 'Jump in öffnet Roblox. PULSE tritt nie bei.', glyph: '◎' },
  { slug: 'de-friends', key: 'friends', path: '/de/friends', file: 'de/friends.html', lang: 'de', title: 'Freunde — wöchentliches Freundes-Board, Freundescode und Party', short: 'Freunde', desc: 'PULSE-Freunde: das wöchentliche Freundes-Board für Spielzeit, Sitzungen und längster Tag, Freundescode, Party, Jump in, Spieleabend-Umfrage und Duo-Quests. Beispieldaten.', kicker: 'FREUNDE · WOCHEN-BOARD', ogSub: 'Das wöchentliche Freundes-Board, Freundescodes und ein Jump in.', glyph: '●●' },
  { slug: 'de-quests', key: 'quests', path: '/de/quests', file: 'de/quests.html', lang: 'de', title: 'Quests — Tages- und Wochenquests ohne Druck', short: 'Quests', desc: 'PULSE-Quests: Tages- und Wochenquests, höchstens drei pro Woche, Duo-Quests, Abzeichen, Serien-Frierer durch Spielen und /pause streak. Beispieldaten.', kicker: 'QUESTS · KEIN DRUCK', ogSub: 'Kleine Quests. Keine Bestenlisten, kein Kaufen, kein Nörgeln.', glyph: '✓' },
  { slug: 'de-passport', key: 'passport', path: '/de/passport', file: 'de/passport.html', lang: 'de', title: 'Passport — deine Profilkarte, Abzeichen und Teilen-Bild', short: 'Passport', desc: 'Der PULSE Passport: deine eigene Profilkarte mit Avatar, Abzeichen, Meilensteinen, gespielten Spielen und einem Teilen-Bild. Beispieldaten.', kicker: 'PASSPORT · DEINE KARTE', ogSub: 'Dein Roblox-Verlauf auf einer Karte. Beispieldaten.', glyph: '■' },
  { slug: 'de-search', key: 'search', path: '/de/search', file: 'de/search.html', lang: 'de', title: 'Suche — nur öffentliche Roblox-Profilangaben', short: 'Suche', desc: 'Die PULSE-Spielersuche zeigt nur öffentliche Profilangaben: Avatar, Name, Beitrittsdatum und Abzeichen. Online-Status nur für dein Konto. Beispieldaten.', kicker: 'SUCHE · NUR ÖFFENTLICH', ogSub: 'Spieler suchen. Nur öffentliche Fakten. Beispieldaten.', glyph: '›' },
  { slug: 'de-creator', key: 'creator', path: '/de/creator', file: 'de/creator.html', lang: 'de', title: 'Creator — öffentliche Zahlen deines Spiels, nie Umsatz', short: 'Creator', desc: 'Das PULSE Creator-Deck für dein Spiel: Spieler jetzt, Besuche, Likes, Favoriten, Erstelldatum, Meilensteine und Jump-in-Vorschau. Nie Umsatz. Beispieldaten.', kicker: 'CREATOR · GAME-DECK', ogSub: 'Nur öffentliche Zahlen. Nie Umsatz. Beispieldaten.', glyph: '▲' },
  { slug: 'de-game', key: 'game', path: '/de/game', file: 'de/game.html', lang: 'de', title: 'Spiel — PULSE /game-Karte, Bilder und Server', short: 'Spiel', desc: 'Die PULSE /game-Karte als Handy-Seite: Crossroads-Icon, Beispielbilder, Server mit Spielern, fps und Ping, Fakten, Stimmen, Verlauf und Jump in. Beispieldaten.', kicker: 'SPIEL · /GAME-KARTE', ogSub: 'Crossroads, Bilder, Server, öffentliche Zahlen. Beispieldaten.', glyph: '▲' },
  { slug: 'de-charts', key: 'charts', path: '/de/charts', file: 'de/charts.html', lang: 'de', title: 'Charts — was PULSE außerhalb deines Profils beobachtet', short: 'Charts', desc: 'PULSE liest fünf öffentliche Roblox-Regale einmal beim Start und alle 10 Minuten, führt Listen zusammen, markiert Werbung und pausiert bei Ausfall. Nur öffentliche Spieldaten.', kicker: 'CHARTS · ROBLOX-RADAR', ogSub: 'Das Chart-Radar. Nur öffentliche Spieldaten.', glyph: '▦' },
  { slug: 'de-pacts', key: 'pacts', path: '/de/pacts', file: 'de/pacts.html', lang: 'de', title: 'Spielpakt — eine Karte für zwei, nur Flags — PULSE', short: 'Spielpakt', desc: 'Spielpakt: eine Karte für zwei Personen. Beide drücken Beitreten, und die Karte teilt nur Flags: Spieltage diese Woche und ein gemeinsames Spiel. Beispieldaten.', kicker: 'SPIELPAKT · NUR FLAGS', ogSub: 'Eine Karte für zwei Personen. Nur Flags. Beispieldaten.', glyph: '◊' },
  { slug: 'de-tutorial', key: 'tutorial', path: '/de/tutorial', file: 'de/tutorial.html', lang: 'de', title: 'Tutorial — PULSE in 8 einfachen Schritten starten', short: 'Tutorial', desc: 'Ein geführter Weg durch PULSE in acht Schritten: Bot hinzufügen, HUB öffnen, Spielzeit zählen, Spiele wählen, Karten lesen, ein Spielpakt und Alarme. Beispieldaten.', kicker: 'TUTORIAL · ACHT SCHRITTE', ogSub: 'Acht Schritte vom ersten Blick bis zum offenen HUB.', glyph: '▸' },
  { slug: 'de-history', key: 'history', path: '/de/history', file: 'de/history.html', lang: 'de', title: 'Verlauf — PULSE Sitzungen, Sitzungs-DNA, Epochen und mehr', short: 'Verlauf', desc: 'Neun Wege in deinen echten Spielverlauf: Sitzungen, Notizen, Zeitkapseln, Sitzungs-DNA, PULSE-Epochen, Paar-Finder, Rätselwert, Rad und Kalender. Beispieldaten.', kicker: 'VERLAUF · PULSE 2.1.0', ogSub: 'Neun Wege durch deine echte gezählte Spielzeit.', glyph: '≡' },
  { slug: 'de-my-data', key: 'my-data', path: '/de/my-data', file: 'de/my-data.html', lang: 'de', title: 'Datenschutz und meine Daten — PULSE /mydata, /settings, Export', short: 'Meine Daten', desc: 'PULSE /mydata: Daten auflisten, Cookie-Tresor, JSON-Export, alles löschen. Drei Teilen-Schalter liegen in /settings. Standardmäßig privat. Beispieldaten.', kicker: 'DATENSCHUTZ · MEINE DATEN', ogSub: 'Daten auflisten. Exportieren oder löschen. Teilen per Wahl.', glyph: '✓' },
  { slug: 'de-profile-card', key: 'profile-card', path: '/de/profile-card', file: 'de/profile-card.html', lang: 'de', title: 'Profilkarte — PULSE Headshot, Avatar, Abzeichen und Tiefen', short: 'Profilkarte', desc: 'Eine PULSE-Profilkarte: Roblox-Headshot, Ganzkörper-Avatar, Banner, sechs Abzeichen plus „+N mehr“, sieben Zahlen, 60-Zeichen-Tagline, fünf Tiefen-Ebenen. Beispieldaten.', kicker: 'DEINE PROFILKARTE · PULSE 2.2.0', ogSub: 'Eine Profilkarte. Headshot, Avatar, Abzeichen, Zahlen.', glyph: '■' },
  { slug: 'de-boards', key: 'boards', path: '/de/boards', file: 'de/boards.html', lang: 'de', title: 'Freunde und Boards — PULSE ein Wert, ein Zeitfenster', short: 'Freunde und Boards', desc: 'PULSE-Freunde und Boards: nichts wird geteilt, bis ein Mitglied es einschaltet, ein Wert pro Zeitfenster, Rang mit Wochenänderung und Verlassen per Druck. Beispieldaten.', kicker: 'FREUNDE UND BOARDS · PULSE 2.2.0', ogSub: 'Nichts wird geteilt, bis das Mitglied es einschaltet.', glyph: '●●' },
  { slug: 'de-what-you-share', key: 'what-you-share', path: '/de/what-you-share', file: 'de/what-you-share.html', lang: 'de', title: 'Was du teilst — PULSE drei Schalter, klar erklärt', short: 'Was du teilst', desc: 'Die drei PULSE-Schalter in /settings, was jeder zeigt und wer es sieht. Eine verborgene Zahl ist nie ableitbar; ein verborgenes Mitglied zählt nie. Beispieldaten.', kicker: 'WAS DU TEILST · PULSE 2.2.0', ogSub: 'Drei Schalter. Je eine Sache. Standardmäßig privat.', glyph: '◊' },
  { slug: 'de-commands-demo', key: 'commands-demo', path: '/de/commands/demo', file: 'de/commands/demo.html', lang: 'de', title: 'Demo-Befehl — PULSE-Karten mit Beispieldaten ansehen', short: 'Demo', desc: 'Probiere /demo: PULSE zeigt Beispielkarten und Aktionen mit klarem Hinweis „Beispieldaten“. Nichts wird gelesen oder gespeichert. Beispieldaten.', kicker: 'DEMO-BEFEHL · /demo', ogSub: 'Erst umsehen. Jede Zahl ist Beispieldaten.', glyph: '◈' },
  { slug: 'de-impressum', key: 'imprint', path: '/de/impressum', file: 'de/impressum.html', lang: 'de', title: 'Impressum — PULSE Kontakt und Betreiberangaben', short: 'Impressum', desc: 'Impressum für PULSE: Kontakt-E-Mail und ein klarer Hinweis, dass die Betreiberangaben noch fehlen. Kein erfundener Name, keine Anschrift, keine Steuernummer.', kicker: 'IMPRESSUM · KONTAKT', ogSub: 'Wer hinter PULSE steht. Betreiberangaben noch offen.', glyph: '▤' },
  { slug: 'de-agb', key: 'terms', path: '/de/agb', file: 'de/agb.html', lang: 'de', title: 'Nutzungsbedingungen — PULSE', short: 'AGB', desc: 'PULSE-Nutzungsbedingungen in klaren Worten: kostenlos, keine Gewähr, faire Nutzung, wie du aufhörst und wie du Daten löschst. Demos nutzen Beispieldaten.', kicker: 'NUTZUNGSBEDINGUNGEN · KLAR', ogSub: 'Kostenlos, keine Gewähr, faire Nutzung, jederzeit raus.', glyph: '≡' },
  { slug: 'de-share-cards', key: 'share-cards', path: '/de/share-cards', file: 'de/share-cards.html', lang: 'de', title: 'Teilen-Bilder — PULSE 1200x630 und 1080x1350 Beispiele', short: 'Teilen-Bilder', desc: 'Die zwei PULSE-Teilen-Bilder nebeneinander: 1200x630 und 1080x1350 PNGs mit der Fußzeile „Your numbers only.“, beide unter 900 KB. Beispieldaten.', kicker: 'TEILEN-BILDER-GALERIE · PULSE 2.2.0', ogSub: 'Zwei PNGs, nur auf Knopfdruck. Deine Zahlen allein.', glyph: '▦' },
  { slug: 'de-glass', key: 'glass', path: '/de/glass', file: 'de/glass.html', lang: 'de', title: 'Glas- und Tiefen-Demo — PULSE Website v3.1', short: 'Glas-Demo', desc: 'Sieh dir PULSE Website v3.1 genau an: drei Glas-Stufen nebeneinander, fünf Tiefen-Ebenen, drei Federn mit Replay und eine Karte mit Bewegung an und aus. Beispieldaten.', kicker: 'GLAS- UND TIEFEN-DEMO', ogSub: 'Drei Glas-Stufen. Fünf Tiefen-Ebenen. Ruhige Federbewegung.', glyph: '◈' },
  { slug: 'de-playground', key: 'playground', path: '/de/playground', file: 'de/playground.html', lang: 'de', title: 'Spielwiese — PULSE-Demos mit Beispieldaten', short: 'Spielwiese', desc: 'Spiele mit Beispiel-Zeitachse, 8-Wochen-Heatmap, Profil-Builder, Wrapped-Karte, elf Pulse-Glass-2-Karten, fünf Kartenzuständen und Quiz. Beispieldaten.', kicker: 'SPIELWIESE · BEISPIELDATEN', ogSub: 'Zeitachse, Heatmap, Profil-Builder, fünf Zustände. Beispieldaten.', glyph: '▦' },
  { slug: 'de-discover', key: 'discover', path: '/de/discover', file: 'de/discover.html', lang: 'de', title: 'Radar und KI fragen — PULSE', short: 'Entdecken', desc: 'So wählt PULSE-Radar Spiele mit Grund und Methodenzeile, und sechs Beispielantworten von /ask aus verfolgten Fakten. Radar ist live. Beispieldaten.', kicker: 'RADAR + KI FRAGEN', ogSub: 'Radar-Tipps mit Gründen. KI-Antworten aus deinen Fakten.', glyph: '↑' },
  { slug: 'de-compare', key: 'compare', path: '/de/compare', file: 'de/compare.html', lang: 'de', title: 'Vergleich — PULSE gegen Passwort-Bots', short: 'Vergleich', desc: `Ein ehrlicher Vergleich: PULSE ${CONFIG.botVersion} ist heute nur lesend, ein generischer Roblox-Bot fragt nach deinem Passwort. Beispieldaten in Demos.`, kicker: 'EHRLICHER VERGLEICH', ogSub: 'Nur lesend by design, nicht nur als Versprechen.', glyph: '▲' },
  { slug: 'de-changelog', key: 'changelog', path: '/de/changelog', file: 'de/changelog.html', lang: 'de', title: 'Änderungsprotokoll — PULSE Release-Hinweise', short: 'Änderungsprotokoll', desc: `Echte PULSE-Release-Hinweise, neueste zuerst. Aktuell Bot ${CONFIG.botVersion}: Tages-Digest, Erholung nach verpassten Alarmen und lesbarer 30-Tage-Streifen.`, kicker: 'ÄNDERUNGSVERZEICHNIS', ogSub: `Echte Release-Hinweise für ${CONFIG.botVersion}. Tages-Digest und Erholung.`, glyph: '≡' },
  { slug: 'de-limits', key: 'limits', path: '/de/limits', file: 'de/limits.html', lang: 'de', title: 'Grenzen — was PULSE nicht kann, in klaren Zeilen', short: 'Grenzen', desc: 'Bekannte PULSE-Grenzen: sieht keine Zeit, die es nicht beobachtet hat, liest ein Roblox-Konto pro Person, zeigt deine Zahlen nie anderen. Beispieldaten.', kicker: 'BEKANNTE GRENZEN', ogSub: 'Was PULSE nicht kann, in kurzen ehrlichen Zeilen.', glyph: '▤' },
  { slug: 'de-alerts', key: 'alerts', path: '/de/alerts', file: 'de/alerts.html', lang: 'de', title: 'Alarme — Tages-Digest um 20:00 Berlin, Ruhezeiten 23:00–08:00', short: 'Alarme', desc: 'PULSE-Alarme: ein Tages-Digest um 20:00 Berlin als Standard, Ruhezeiten 23:00–08:00, /alerts time und /alerts quiet, nie @everyone, eine Erholungszeile. Beispieldaten.', kicker: 'ALARME · TAGES-DIGEST', ogSub: 'Ein Tages-Digest um 20:00 Berlin. Nie Ping-Runden.', glyph: '▲' },
  { slug: 'de-about', key: 'about', path: '/de/about', file: 'de/about.html', lang: 'de', title: 'Über PULSE — gebaut von sleepy-classic', short: 'Über', desc: 'Wer PULSE baut, wie diese Seite gemacht ist und wohin Fragen gehen. Kein falsches Team, keine Tracker, keine echten Nutzerdaten. Nur Beispieldaten.', kicker: 'ÜBER PULSE', ogSub: 'Gebaut von sleepy-classic. Kein falsches Team. Keine Tracker.', glyph: '●' },
  { slug: 'de-status', key: 'status', path: '/de/status', file: 'de/status.html', lang: 'de', title: 'Status — PULSE Version und Bot-Zustand', short: 'Status', desc: `Bot-Version und Releasestatus aus einer statischen status.json. Aktuelle Bot-Version ${CONFIG.botVersion} mit ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Befehlsplätzen und ${BOT_FACTS.tests} Tests. Beispieldaten in Demos.`, kicker: 'RELEASESTATUS', ogSub: `Bot ${CONFIG.botVersion} ist live. Lies die Release-Fakten.`, glyph: '▲' },
  { slug: 'de-listing', key: 'listing', path: '/de/listing', file: 'de/listing.html', lang: 'de', title: 'Listung — PULSE Listungstext, Bilder und Einladung', short: 'Listung', desc: 'Der echte PULSE-Listungstext: Pitch, Langbeschreibung, fünf Tags, Einladungslink mit Rechten 117824 und fünf Listing-Bilder mit Bildtexten. Beispieldaten in Demos.', kicker: 'LISTUNG · DIE WORTE DES BOTS', ogSub: 'Pitch, Beschreibung, Tags und fünf Bilder. Unverändert.', glyph: '▤' },
  { slug: 'de-roadmap', key: 'roadmap', path: '/de/roadmap', file: 'de/roadmap.html', lang: 'de', title: `Roadmap — PULSE ${CONFIG.botVersion} und Ideen danach`, short: 'Roadmap', desc: `Was in PULSE ${CONFIG.botVersion} live ist, ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Befehlsplätzen belegt und Ideen darüber hinaus, die keine Versprechen sind. Beispieldaten in Demos.`, kicker: 'ROADMAP', ogSub: `PULSE ${CONFIG.botVersion} ist live. ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen belegt.`, glyph: '↑' },
];

/* Top navigation: five plain items only, same order in both languages. */
export const NAV_LINKS = [
  { key: 'index', en: 'Home', de: 'Start' },
  { key: 'tutorial', en: 'Tutorial', de: 'Tutorial' },
  { key: 'features', en: 'Features', de: 'Funktionen' },
  { key: 'privacy', en: 'Safety', de: 'Sicherheit' },
  { key: 'status', en: 'Status', de: 'Status' },
];

/* Footer: three short groups with one line each and a few plain links. Every live page sits one tap away in the home overview grid. */
export const FOOTER_GROUPS = [
  { title: 'Use it', line: 'Start, read and play.', links: [['Tutorial', '/tutorial'], ['Features', '/features'], ['Commands', '/commands'], ['Alerts', '/alerts'], ['Limits', '/limits']] },
  { title: 'Trust', line: 'Read-only, private, clear.', links: [['Safety & privacy', '/privacy'], ['Terms', '/terms'], ['Accessibility', '/accessibility'], ['What PULSE never does', '/what-pulse-never-does'], ['Imprint', '/imprint']] },
  { title: 'About', line: 'Who builds PULSE and what is new.', links: [['About', '/about'], ['Status', '/status'], ['Changelog', '/changelog'], ['FAQ', '/faq'], ['GitHub', CONFIG.githubRepo]] },
];

const FACTS_DRIFT = factsDrift();
if (FACTS_DRIFT.length) throw new Error('PULSE facts drift: ' + FACTS_DRIFT.join('; '));
