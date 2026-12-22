/* PULSE site 4.3.0 — twelve drawn PULSE glyphs, the same names as the bot.
   Every glyph sits on a 24px grid, uses a 2px stroke, round caps and joins,
   and leaves one small gap in its shape. A glyph never appears without its word. */

export const GLYPHS = [
  { id: 'beat', word: 'Beat', svg: '<path d="M2 13h4l2.2-5.5 3.3 10.5 2.4-8.2 1.2 2.2h1.4"/><path d="M19.8 12H22"/>' },
  { id: 'gate', word: 'Gate', svg: '<path d="M9 20V9.5a3 3 0 0 1 6 0V16"/><path d="M15 18v2"/>' },
  { id: 'arc', word: 'Arc', svg: '<path d="M4 17a9 9 0 0 1 15-5"/>' },
  { id: 'rhythm', word: 'Rhythm', svg: '<path d="M4 9v6"/><path d="M9 5v5.5"/><path d="M9 13.5V19"/><path d="M14 8v9"/><path d="M19 11v3"/>' },
  { id: 'peak', word: 'Peak', svg: '<path d="M3 19l5.5-10 3 4.5 3.4-6.8 2 4.2"/><path d="M19.4 17.2L20 19"/>' },
  { id: 'stamp', word: 'Stamp', svg: '<path d="M18 11V7a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1"/><path d="M8 12h8"/>' },
  { id: 'shelf', word: 'Shelf', svg: '<path d="M4 8h16"/><path d="M6 8v10.5a1.5 1.5 0 0 0 1.5 1.5h9a1.5 1.5 0 0 0 1.5-1.5V12"/><path d="M9.5 12v3"/><path d="M14.5 12v3"/>' },
  { id: 'radar', word: 'Radar', svg: '<path d="M20.5 14.5A9 9 0 1 0 14.5 20.5"/><path d="M12 12l5.5-5.5"/><path d="M12 12h.01"/>' },
  { id: 'trio', word: 'Trio', svg: '<circle cx="7" cy="8" r="2.7" pathLength="24" stroke-dasharray="21 3"/><circle cx="17" cy="8" r="2.7" pathLength="24" stroke-dasharray="21 3"/><circle cx="12" cy="16.5" r="2.7" pathLength="24" stroke-dasharray="21 3"/>' },
  { id: 'dusk', word: 'Dusk', svg: '<path d="M5 15a7 7 0 0 1 14 0"/><path d="M3 17h6"/><path d="M15 17h6"/>' },
  { id: 'seal', word: 'Seal', svg: '<path d="M12 3.5l2.4 2h3.4v3.4l2 3.1-2 3.1v3.4h-3.4l-2.4 2-2.4-2H6.2v-3.4L4.2 12l2-3.1V5.5h3.4L10.5 4"/><path d="M9 12l2 2 4-4"/>' },
  { id: 'break', word: 'Break', svg: '<path d="M9 5L4 12l5 7"/><path d="M15 5l5 7-5 7"/>' },
];

const BY_ID = new Map(GLYPHS.map((g) => [g.id, g]));

export function glyphById(id) {
  return BY_ID.get(id) || GLYPHS[0];
}

export function glyphSvg(id) {
  const g = glyphById(id);
  return `<svg class="pglyph__svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${g.svg}</svg>`;
}

export function glyphTag(id, extraClass = '') {
  const g = glyphById(id);
  return `<span class="pglyph${extraClass ? ' ' + extraClass : ''}" data-glyph="${g.id}">${glyphSvg(g.id)}<span class="pglyph__word">${g.word}</span></span>`;
}

/* Page glyph: every page carries one of the twelve glyphs with its word. */
const PAGE_GLYPH = {
  index: 'beat', status: 'beat', hub: 'beat',
  features: 'shelf', listing: 'shelf', creator: 'shelf', charts: 'shelf',
  commands: 'gate', setup: 'gate', 'commands-demo': 'gate', 'what-pulse-never-does': 'gate', portal: 'gate',
  score: 'peak', boards: 'peak',
  playground: 'rhythm', tutorial: 'rhythm',
  discover: 'radar', quests: 'radar', search: 'radar', game: 'radar',
  compare: 'trio', friends: 'trio', pacts: 'trio',
  privacy: 'seal', about: 'seal', 'my-data': 'seal', 'what-you-share': 'seal',
  imprint: 'seal', terms: 'seal', accessibility: 'seal',
  changelog: 'stamp', profile: 'stamp', 'profile-card': 'stamp', 'share-cards': 'stamp', passport: 'stamp',
  faq: 'arc', roadmap: 'arc', history: 'arc',
  glass: 'dusk',
  '404': 'break',
};
export function glyphForPage(key = 'index') {
  const id = PAGE_GLYPH[key];
  if (id) return glyphById(id);
  let h = 0; const s = String(key);
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return GLYPHS[h % GLYPHS.length];
}

/* Context words that follow the glyph word in the page accent chip. */
export const GLYPH_CONTEXT = {
  beat: ['Live', 'Live'], gate: ['Access', 'Zugang'], arc: ['Time', 'Zeit'], rhythm: ['Start', 'Start'],
  peak: ['Records', 'Rekorde'], stamp: ['Cards', 'Karten'], shelf: ['Shelf', 'Regal'], radar: ['Discover', 'Entdecken'],
  trio: ['Together', 'Zusammen'], dusk: ['Quiet', 'Ruhe'], seal: ['Trust', 'Vertrauen'], break: ['Gaps', 'Lücken'],
};

/* Pick a glyph for a heading or tile from its words. */
const KEYWORDS = [
  [/heartbeat|pulse|beat|live|status|signal|today|heute/, 'beat'],
  [/permission|privacy|safe|guard|never|read[- ]only|access|invite|welcome|gate|security|setup|einladung|rechte|schutz|sicher|nie|nur lesen|zugang/, 'gate'],
  [/day|week|year|month|history|time|progress|timeline|recap|arc|tag|woche|jahr|monat|verlauf|zeit|rückblick/, 'arc'],
  [/tutorial|start|step|steps|guide|walk|rhythm|schritt|schritte|anleitung|führ/, 'rhythm'],
  [/record|best|top|score|highest|leaderboard|peak|rekord|beste|punkt|rang/, 'peak'],
  [/card|profile|passport|share|stamp|id\b|karte|profil|pass|teilen/, 'stamp'],
  [/feature|shelf|command|collection|game|chart|library|list|befehl|regal|sammlung|spiel|liste/, 'shelf'],
  [/radar|discover|search|find|world|portal|map|explore|quest|new|entdeck|such|welt|neu/, 'radar'],
  [/friend|pact|trio|together|social|compare|pair|community|freund|pakt|vergleich|gemeinsam/, 'trio'],
  [/dusk|alert|quiet|sleep|night|sunday|reminder|off|closed|ruhe|nacht|sonntag|erinnerung|aus\b|geschlossen/, 'dusk'],
  [/trust|promise|data|delete|terms|legal|done|proof|honest|vertrauen|daten|lösch|fertig|ehrlich/, 'seal'],
  [/break|empty|zero|gap|no result|nothing|error|fail|missing|404|leer|kein|nichts|fehler|kaputt|lücke/, 'break'],
];
export function glyphForText(text = '', pageKey = '') {
  const s = String(text).toLowerCase();
  for (const [re, id] of KEYWORDS) if (re.test(s)) return glyphById(id);
  let h = 0; const key = s + '|' + String(pageKey);
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return GLYPHS[h % GLYPHS.length];
}

function plainText(html) {
  return String(html).replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
}

/* Insert a glyph after the opening tag of every element that has the given class token. */
function injectAfterOpenTags(html, className, pick) {
  const re = new RegExp(`<(div|span|article|li|section)\\b([^>]*\\bclass="(?:[^"]*\\s)?${className}(?:\\s[^"]*)?"[^>]*)>`, 'g');
  return html.replace(re, (m, tag, attrs, offset) => {
    const snippet = plainText(html.slice(offset + m.length, offset + m.length + 220));
    const g = pick ? pick(snippet, offset) : glyphForText(snippet);
    return `${m}${glyphTag(g.id, 'pglyph--tile')}`;
  });
}

function injectIntoClassBlock(html, selectorRe, className, pickId) {
  return html.replace(selectorRe, (block) => {
    return block.replace(/^<(div|article|section|li|span)\b([^>]*)>/, (m, tag, attrs) => `${m}${glyphTag(pickId, 'pglyph--tile')}`);
  });
}

/* Add the PULSE glyphs to a built page: every section heading, every stat tile,
   the day strip, tutorial steps, empty states and game facts. Compare labels
   are written directly by the compare builders. */
export function decoratePage(html, pageKey = 'index') {
  let out = html;

  // Every visible h2 gets a glyph + its word above the heading text.
  out = out.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g, (m, attrs, inner) => {
    if (/sr-only/.test(attrs) || inner.includes('pglyph')) return m;
    const g = glyphForText(plainText(inner), pageKey);
    return `<h2${attrs}>${glyphTag(g.id, 'pglyph--heading')}${inner}</h2>`;
  });

  // Day strip cards: Today -> Beat, Week -> Arc, Records -> Peak.
  let dayIndex = 0;
  const dayGlyphs = ['beat', 'arc', 'peak'];
  out = out.replace(/<div class="day-card__top">/g, (m) => {
    const id = dayGlyphs[dayIndex % dayGlyphs.length];
    dayIndex++;
    return `${m}${glyphTag(id, 'pglyph--day')}`;
  });

  // Stat tiles and state cards.
  out = injectAfterOpenTags(out, 'hero-hub__stat');
  out = injectAfterOpenTags(out, 'status-kv');
  out = injectAfterOpenTags(out, 'wrapped-stat');
  out = injectAfterOpenTags(out, 'tl-stat');
  out = injectAfterOpenTags(out, 'pc-state');

  // Five written card states: empty/no-match/error carry Break, done carries Seal.
  out = out.replace(/<article class="g-card state-card" data-state="([^"]+)"([^>]*)>/g, (m, state, rest) => {
    const map = { loading: 'rhythm', 'first-day': 'break', 'nothing-found': 'break', error: 'break', 'all-done': 'seal' };
    const id = map[state] || 'arc';
    return `${m}${glyphTag(id, 'pglyph--tile')}`;
  });

  // Game facts tiles.
  out = out.replace(/<dl class="world-facts game-facts">([\s\S]*?)<\/dl>/g, (m, inner) => {
    const fixed = inner.replace(/<div><dt>([\s\S]*?)<\/dt>/g, (mm, dt) => {
      const g = glyphForText(plainText(dt), pageKey);
      return `<div>${glyphTag(g.id, 'pglyph--tile')}<dt>${dt}</dt>`;
    });
    return `<dl class="world-facts game-facts">${fixed}</dl>`;
  });

  // Game server state cards (single and empty). Empty gets Break.
  out = out.replace(/<article class="game-state-card" data-server-state="([^"]+)"([^>]*)>/g, (m, state) => {
    const id = state === 'empty' ? 'break' : 'arc';
    return `${m}${glyphTag(id, 'pglyph--tile')}`;
  });

  // Commands no-results empty state.
  out = out.replace(/<div class="no-results" id="command-empty" hidden>([\s\S]*?)<\/div>/g, (m, inner) => {
    const cleaned = inner.replace(/<span class="glyph"[^>]*>[\s\S]*?<\/span>/, '');
    return `<div class="no-results" id="command-empty" hidden>${glyphTag('break', 'pglyph--empty')}${cleaned}</div>`;
  });

  return out;
}
