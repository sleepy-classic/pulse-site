import { COMMANDS, COMMAND_CATS, SCORE_BANDS, CONFIG, BOT_FACTS } from '../data.mjs';
import { esc, att, layout, pageMeta, pageHero, crumbs, inviteButton, inviteAskBlock, chip, chips, linkArrow, trustNote, ctaSection, germanBlock, honestyLine, tutorialLinks } from '../ui.mjs';
import { gCardRecords, gCardAchievements, gCardGoals, gCardStreak, gCardRadar, tcPulse, tcTimeline, tcHeatmap, tcRadar, tcAsk, tcProfile, textCardRing } from '../cards.mjs';
import { gCardProfileHero, gCardCollection, gCardFriends, gCardMyData, gCardHistory, gCardSwitches } from '../cards2.mjs';
import { gCardTrend, gCardThreeNumbers } from '../cards3.mjs';

const ASCII_LOGO = String.raw`
 ____  _   _ _     ____ _____
|  _ \| | | | |   / ___| ____|
| |_) | | | | |   \___ \  _|
|  __/| |_| | |___ ___) | |___
|_|    \___/|_____|____/|_____|`;

/* ---------------------------------------------------------------- */
/* FEATURES                                                          */
/* ---------------------------------------------------------------- */
const SHOTS = [
  {
    id: 'pulse-glass', glyph: '●', tag: 'Pulse Glass 2 · live now',
    title: 'One card. Your whole week in focus.',
    text: 'The /pulse card is a text card in the shape PULSE sends: a dark panel, a thin red left bar, a small drawn glyph before the heading, label and value rows, and one quiet footer line with the source and the Berlin time. It shows your Pulse Score out of 100, the band word, today so far, your current streak and goal progress when a goal is set, plus a compact records block with a See all records button.',
    points: [`${BOT_FACTS.commands} live commands in bot ${CONFIG.botVersion}, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots used, ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files.`, 'Pulse Score weights: time 50, consistency 30, variety 20.', 'Private card. “Play habits only. Not health advice.”', 'Compact records block with a See all records button on /today, /stats, /achievements, /goals, /streak and /pulse.'],
    cards: [tcPulse('en')],
    links: [['/score', 'Try the score tool'], ['/#card-demo', 'Switch cards']],
  },
  {
    id: 'timeline-heatmap', glyph: '≡', tag: 'Timeline + heatmap · live now',
    title: 'Seven days, eight weeks, zero invented minutes.',
    text: '/timeline shows the last 7 Berlin days as seven rows with total time per day, gaps kept as gaps and quick looks listed separately. /heatmap adds an 8-week grid plus a weekday-by-hour grid, the busiest hour and weekday in words, and a plain “Not enough play time yet” line when data is sparse. Both are drawn here as text cards like the ones PULSE sends.',
    points: ['Quick looks under 2 minutes never count as play time.', 'Open plays stay “Not counted yet”.', 'Label and value rows keep two inner columns at 390 px, never one and never three.'],
    cards: [tcTimeline('en'), tcHeatmap('en')],
    links: [['/playground#timeline', 'Try the timeline demo'], ['/playground#heatmap', 'Try the heatmap demo']],
  },
  {
    id: 'radar', glyph: '↑', tag: 'Radar · live in 2.1.0',
    title: 'Radar picks, each with a reason line.',
    text: '/radar is live in 2.1.0 with four views: trending, upcoming, rated and keyword. It compares public Roblox data with your own played list, and every pick carries a reason line and a method line so a suggestion never feels like a black box. It is drawn here as a text card with the source and the Berlin time in one quiet footer line.',
    points: ['Radar reads public Roblox data; no cookie is needed.', 'Every pick names the match in a method line.', 'Up to 5 games per page with a 10-minute cache.'],
    cards: [tcRadar('en')],
    links: [['/discover#radar', 'See the radar method'], ['/commands', 'Open the /radar command']],
  },
  {
    id: 'ask-profile', glyph: '›', tag: 'Ask + profile · live in 2.1.0',
    title: 'Ask your own facts. Meet your PULSE profile.',
    text: '/ask is a private AI chat that answers only from your tracked facts. It tries NVIDIA, then Gemini, then a free public endpoint, and falls back to a plain data answer when nothing answers. /profile is one card with your real Roblox headshot (420 × 420) and full-body avatar, a banner from level, streak and best hour, a badge strip of up to six glyphs plus “+N more”, seven numbers and a 60 character tagline. Share makes two PNGs only when pressed. /collection sorts your played games into categories you make. Both cards are shown here as text cards like the ones PULSE sends.',
    points: ['AI requests never include the cookie, tokens, file paths or other members.', 'Identical questions are cached for 10 minutes.', 'Sharing is private by default; three switches live in /settings, and the Share PNGs carry no cookie or email.'],
    cards: [tcAsk('en'), tcProfile('en')],
    links: [['/discover#ask', 'Read six answers'], ['/profile', 'Open the profile page']],
  },
];

const NEW_BLOCKS = [
  {
    id: 'records', glyph: '↑↑', name: 'records', title: 'Records view with dates',
    text: '/records is now an owner-only card with two views: This week and All time. It shows the current run as the largest text and seven Mon-Sun marks (filled played, hollow missed, dotted today open), with exactly two buttons that swap the view and edit nothing. /badges is an owner-only card with earned milestone badges and the next one greyed but readable. A compact records block with a See all records button still sits on /today, /stats, /achievements, /goals, /streak and /pulse.',
  },
  {
    id: 'achievements', glyph: '✓', name: 'achievements', title: 'Achievements with real progress',
    text: 'Badge progress and the full catalogue total. In the example card: 3 of 7 progress and 24 total. Badges come only from stored counted sessions, never from guesses.',
  },
  {
    id: 'goals', glyph: '▲', name: 'goals', title: 'Goals with time left',
    text: 'Daily and weekly target progress in one card. The example shows 2h 10m left this week. A missed day is never punished, and open plays count only after they finish.',
  },
  {
    id: 'streak', glyph: '≡', name: 'streak', title: 'Streaks as a mark row',
    text: 'Days in a row with at least one counted session. The card shows a 14-day mark row plus current and best streak. Today counts while it is still today, and yesterday keeps it alive.',
  },
];

function featuresPage() {
  const meta = pageMeta('features');
  const body = `
${pageHero({
    eyebrow: 'Features', title: 'Every Roblox stat. One living pulse system.',
    lead: `PULSE turns read-only Roblox data into small text cards that read clearly on a phone. Bot ${CONFIG.botVersion} opens /friends on the weekly friend board: play time, sessions and longest day, with your own marked row and the gap to the row above. The records card and the badges card stay live, with ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots used and no free slot left, ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files and ${BOT_FACTS.glyphs} glyphs. Everything here is live in bot ${CONFIG.botVersion}: profile, friends, nine history views, /mydata, the play pact, the PULSE world pages, the chart shelves, pictures and servers on /game, close-name game search and all ${BOT_FACTS.commands} commands.`,
    crumbs: crumbs([['Home', '/'], ['Features', '/features']]),
    extra: `<div class="page-hero__actions">${inviteButton('Add PULSE', 'btn btn--primary')}${linkArrow('/commands', `Search all ${BOT_FACTS.commands} commands`)}</div>${trustNote('en')}<div class="tag-row"><span class="tag">Live version ${CONFIG.botVersion}</span><span class="tag tag--ghost">${BOT_FACTS.commands} commands</span><span class="tag tag--ghost">${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots</span><span class="tag tag--ghost">${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} files</span><span class="tag tag--ghost">Pulse Glass 2</span><span class="tag tag--ghost">Five card states</span></div>`,
  })}
<section class="section section--tight" aria-labelledby="steps-title">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">New here?</span><h2 id="steps-title">Jump to the tutorial step that matches.</h2></div>
    ${tutorialLinks('en')}
  </div>
</section>
<section class="section section--tight" id="new-28" aria-labelledby="new-28-title">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">Live since 2.28.0</span><h2 id="new-28-title">Play pact: one card for two people, flags only.</h2></div>
    <div class="grid grid--3 reveal-group">
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">◊</span><h3 class="mt-12">Two people, both press join</h3><p>A play pact is one card for two people who both use PULSE. Both press join first. The card then shows only flags: on how many days this week you both played, and which game you both played when both turned game sharing on.</p></article>
      <article class="info-card"><h3>Never play time, never a leaderboard</h3><p>No play time, no one person's numbers, no leaderboard. Either side can leave, and the card deletes for both. When one side is not tracking, the card says one side is not tracking, so this card waits.</p></article>
      <article class="info-card"><h3>Why only flags</h3><p>Roblox does not allow one person's play data to be shown to another person, so PULSE shares flags only. A pact stores two user ids, the two dates and the flags; leave or /forget in a DM removes it.</p></article>
    </div>
    <div class="btn-row mt-16">${linkArrow('/pacts', 'Open the play pact')}</div>
  </div>
</section>
<section class="section section--tight" id="new-24" aria-labelledby="new-24-title">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">Live since 2.4.0</span><h2 id="new-24-title">German next to English, a streak warning and one share channel.</h2></div>
    <div class="grid grid--3 reveal-group">
      <article class="info-card"><h3>English and German</h3><p>PULSE speaks English and German. One saved language per member lives in <a href="/commands#cmd-settings">/settings</a>. Numbers and dates follow it: de-DE shows 1.234,5, TT.MM.JJJJ and 24-hour time.</p></article>
      <article class="info-card"><h3>Streak at risk</h3><p><a href="/commands#cmd-alerts">/alerts streak on|off</a> sends one nightly warning when a streak is at risk: at most once a day, off by default, with one “Show my streak” button.</p></article>
      <article class="info-card"><h3>Your share channel</h3><p><a href="/commands#cmd-profile">/profile settings</a> saves one channel and /profile share posts your share PNG(s) there. A gone or unwritable channel gives one private line with a fresh channel picker.</p></article>
      <article class="info-card"><h3>Readable cards</h3><p>Every card has a one-line text fallback with its hero number, every uploaded image has an attachment description with its main number, and button labels start with a verb and stay within 38 characters.</p></article>
      <article class="info-card"><h3>One welcome, two buttons</h3><p>On join PULSE posts exactly one welcome card with two buttons: Try it (primary) and Setup (secondary). Nothing else is posted on join, and a restart never reposts it.</p></article>
      <article class="info-card"><h3>Listing words in the open</h3><p>The bot's pitch, description, five tags and five listing images now live on the <a href="/listing">listing page</a> in English and German, with the install link and permissions 117824.</p></article>
    </div>
  </div>
</section>

<section class="section section--tight" id="honest-permissions" aria-labelledby="honest-permissions-title">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">Honest permissions</span><h2 id="honest-permissions-title">Six small permissions. Never Administrator.</h2></div>
    <div class="info-card honest-permissions" data-honest-permissions>
      <p>The invite asks for permission 117824 only: View Channel (1024), Send Messages (2048), Embed Links (16384), Attach Files (32768), Read History (65536) and Add Reactions (64). PULSE never asks for Administrator, Manage Server or Kick.</p>
      <div class="invite-facts">
        <span class="tag">View Channel · 1024</span><span class="tag">Send Messages · 2048</span><span class="tag">Embed Links · 16384</span><span class="tag">Attach Files · 32768</span><span class="tag">Read History · 65536</span><span class="tag">Add Reactions · 64</span><span class="tag tag--ghost">Total · 117824</span><span class="tag tag--preview">Never Administrator</span>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight" aria-label="Feature gallery">
  <div class="wrap">
    <div class="shot-list">
      ${SHOTS.map((s, i) => `<article class="shot-row reveal${i === 0 ? ' is-in' : ''}" id="${s.id}">
        <div class="shot-copy">
          <div class="tag-row"><span class="tag-row"><span class="tag${s.tag.includes('build') ? ' tag--preview' : ''}">${esc(s.tag)}</span></span><span class="glyph glyph--sm" aria-hidden="true">${esc(s.glyph)}</span></div>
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
    <p class="small muted mt-16">All cards on this page are drawn as text in the shape PULSE sends, built from fixed example data. They are not screenshots of a real Discord account. Drawn buttons are not active on this page.</p>
  </div>
</section>

<section class="section section--tight" id="cards-390" aria-labelledby="cards-390-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Cards at 390 px</span><h2 id="cards-390-title">What PULSE sends, at phone width.</h2></div>
      <div class="section-head__more"><p class="lead">Each example below sits in a 390 px phone column and uses the site's own dark red and black style: dark panel, thin red left bar, a small drawn glyph before the heading, label and value rows, and one quiet footer line with the source and the Berlin time. Rows keep two inner columns on a phone, never one and never three. Fixed example data; drawn buttons are not active.</p><span class="example-tag">Example data</span></div>
    </div>
    ${textCardRing('en')}
    <p class="small muted mt-16">${'Eight'} examples: /pulse, /today, /records, /timeline, /heatmap, /radar, /ask and /profile. /records is a view; the other cards are live slash commands in bot ${CONFIG.botVersion}. A new mark stays marked new for 7 days.</p>
  </div>
</section>

<section class="section section--tight" id="records-goals" aria-labelledby="progress-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Live in 2.1.0</span><h2 id="progress-title">Records, achievements, goals and streaks.</h2></div>
      <div class="section-head__more"><p class="lead">Four private progress cards in the same Pulse Glass 2 style. /records is now an owner-only card with This week and All time views, showing the current run as the largest text and seven Mon-Sun marks; /badges is an owner-only card with earned milestone badges and the next one greyed but readable. The other three sit next to a compact records block with a See all records button on /today, /stats, /achievements, /goals, /streak and /pulse. Every one is a live command today. The cards below are live HTML with fixed example data.</p><span class="example-tag">Example data</span></div>
    </div>
    <div class="grid grid--4 feature-blocks reveal-group">
      ${NEW_BLOCKS.map((b) => `<article class="info-card holo" id="${b.id}">
        <div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">${esc(b.glyph)}</span><span class="tag">Live now</span></div>
        <h3 class="mt-12">/${esc(b.name)}</h3>
        <p class="small muted" style="margin-top:-4px">${esc(b.title)}</p>
        <p class="mt-8">${esc(b.text)}</p>
        <div class="mt-12">${chips(['/' + b.name])}</div>
      </article>`).join('\n      ')}
    </div>
    <div class="wall-grid wall-grid--cards wall-grid--four reveal-group mt-16" aria-label="Four new example cards, all example data">
      ${gCardRecords('en')}
      ${gCardAchievements('en')}
      ${gCardGoals('en')}
      ${gCardStreak('en')}
    </div>
    <p class="small muted mt-12">Every card above says example data on its face. Nothing here is a real Roblox account, and the site never shows another person's live Roblox status or play history.</p>
  </div>
</section>

<section class="section section--mesh" id="new-20" aria-labelledby="new20-title">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Live in 2.1.0</span><h2 id="new20-title">Profile, friends, history and my data.</h2></div>
      <div class="section-head__more"><p class="lead">Four new slash commands and a full profile. Every card below is drawn HTML with fixed example data, labelled on its face.</p><span class="example-tag">Example data</span></div>
    </div>
    <div class="grid grid--3 reveal-group">
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">■</span><span class="tag">Live now</span></div><h3 class="mt-12">/profile</h3><p>One card with your real Roblox headshot (420 × 420) and full-body avatar, a banner from level, streak and best hour, a badge strip (six glyphs plus “+N more”), seven numbers and a 60 character tagline. Share makes two PNGs only when pressed.</p><div class="mt-12">${linkArrow('/profile', 'Open the profile page')}</div></article>
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▤</span><span class="tag">New command</span></div><h3 class="mt-12">/collection</h3><p>All played games in one place, sorted into categories you make. Add, rename, move and remove categories; the empty state tells you how to start.</p><div class="mt-12">${chips(['/collection'])}</div></article>
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●●</span><span class="tag">New command</span></div><h3 class="mt-12">/friends</h3><p>Nothing is shared until the member turns it on. Friends list, one board of one metric over one window (“days tracked, last 7 days”), every rank with its own change against last week, a compare row in words and a leave button with no reason asked.</p><div class="mt-12">${linkArrow('/friends', 'Open the friends page')}</div></article>
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">≡</span><span class="tag">New command</span></div><h3 class="mt-12">/history</h3><p>Nine views: Sessions, Session Notes, Time Capsules, Session DNA, PULSE Eras, Pairing Finder, Mystery Metric, Rotation Wheel and Calendar.</p><div class="mt-12">${linkArrow('/history', 'Open the history page')}</div></article>
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">✓</span><span class="tag">New command</span></div><h3 class="mt-12">/mydata</h3><p>List what PULSE stores, remove your cookie, export pulse-data.json or delete all. Three sharing switches live in /settings; a hidden number is never inferable from another number.</p><div class="mt-12">${linkArrow('/my-data', 'Open privacy and my data')}</div></article>
      <article class="info-card holo"><div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">↑</span><span class="tag">No new AI calls</span></div><h3 class="mt-12">Still read only</h3><p>No buys, trades, Roblox joins, Roblox messages or Roblox friend adds. No predictions of future play. PULSE ${CONFIG.botVersion} adds no new AI calls.</p><div class="mt-12">${linkArrow('/privacy', 'Read the promise')}</div></article>
    </div>
    <div class="wall-grid wall-grid--cards reveal-group mt-24" aria-label="Six 2.1.0 example cards, all example data">
      ${gCardProfileHero('en')}
      ${gCardCollection('en')}
      ${gCardFriends('en')}
      ${gCardHistory('en')}
      ${gCardMyData('en')}
      ${gCardSwitches('en')}
    </div>
  </div>
</section>

<section class="section" id="new-21" aria-labelledby="new21-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">New in 2.1.0</span><h2 id="new21-title">Faster cards, clearer states, one private weekly note.</h2></div>
      <div class="section-head__more"><p class="lead">PULSE 2.1.0 changes how answers arrive: never outside Discord’s 3 second window, always in one of five written states, and once a week with a short private note for the owner. Both cards below are drawn examples.</p><span class="example-tag">Example data</span></div>
    </div>
    <div class="grid grid--4 reveal-group">
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">↻</span><h3 class="mt-12">Reply guard and budgets</h3><p>A guard keeps every reply inside Discord’s 3 second window. Cards follow hard budgets: a title of up to 60 characters, three fields, up to 6,000 characters in total, a phone stack check and a plain fallback line above every card. No empty strings.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">≡</span><h3 class="mt-12">Five written states</h3><p>Every panel shows one state: loading, empty first use, no match, failed and done. An empty state says what to do next and never says “No data”.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▦</span><h3 class="mt-12">Your three numbers</h3><p>Once a week, Monday after 09:00 Berlin, the owner gets one private DM: active members, commands that worked as a share, the top failure by command name and a quiet-hour reading. Each line says “not enough data yet” when there is too little. Never a member name.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><h3 class="mt-12">Usage log</h3><p>A small usage log records five events only. A failed log never breaks a command.</p></article>
    </div>
    <div class="wall-grid wall-grid--cards reveal-group mt-24" aria-label="Two new 2.1.0 example cards, all example data">
      ${gCardTrend('en')}
      ${gCardThreeNumbers('en')}
    </div>
  </div>
</section>

<section class="section section--deep" id="commands-overview" aria-labelledby="cmd-overview-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Every live command</span><h2 id="cmd-overview-title">${COMMANDS.length} live commands. One glass tile each.</h2></div>
      <div class="section-head__more"><p class="lead">Each command answers with one card. Activity commands work for members in the owner's server and in the owner's DMs. Owner commands stay private.</p>${linkArrow('/commands', 'Open the command explorer')}</div>
    </div>
    <div class="cmd-tile-grid reveal-group">
      ${COMMANDS.map((c) => `<article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">${esc(c.glyph)}</span><div class="cmd-tile__body"><h3>/${esc(c.name)}</h3><p>${esc(c.line)}</p><div class="cmd-tile__meta"><span class="tag tag--ghost">${esc(c.catLabel)}</span><span class="tag${c.access === 'Owner only' ? ' tag--preview' : ''}">${esc(c.access)}</span></div></div></article>`).join('\n      ')}
    </div>
    <div class="note-card" style="margin-top:32px;max-width:820px"><span class="example-tag">${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots used</span><b>${BOT_FACTS.commands} commands are live.</b><p>PULSE ${CONFIG.botVersion} uses ${BOT_FACTS.slotsUsed} of its ${BOT_FACTS.slotsMax} command slots, still under Discord's 100, including <a href="/commands/demo">/demo</a> with example data, the <a href="/game">/game page</a> and the <a href="/commands#cmd-privacy">/privacy</a> command. The test suite runs ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files. <a href="/roadmap">See the roadmap</a>.</p></div>
  </div>
</section>

<section class="section section--mesh" aria-labelledby="layers-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Under the glass</span><h2 id="layers-title">Three layers. One promise.</h2></div>
      <div class="section-head__more"><p class="lead">A hard read-only guard, a pure data engine, and a card system that says what it means in plain English.</p></div>
    </div>
    <div class="grid grid--3 reveal-group">
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">✓</span><h3 class="mt-12">The guard</h3><p>Every Roblox request passes one allowlist in code. GET-only reads, plus one fixed presence POST that Roblox requires. Off-list URLs never reach fetch, and the cookie is never printed.</p><p><a href="/privacy">Read the privacy page</a></p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">≡</span><h3 class="mt-12">The engine</h3><p>Pulse Core is pure and testable: timelines, heatmaps, streaks, records, goals, the 24-badge catalogue, 26 profile milestones and the Pulse Score. It uses stored counted plays only and never invents a missing minute.</p><p><a href="/score">Open the score calculator</a></p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><h3 class="mt-12">The voice</h3><p>One signal red accent. Drawn text symbols. No emoji, no exclamation marks, no guessed numbers. Failures start with “Roblox did not answer” and give the reason in one line.</p><p><a href="/changelog">Read the real changelog</a></p></article>
    </div>
    <div class="ascii-panel reveal" aria-label="ASCII art PULSE logo in a terminal-style panel">
      <div class="ascii-panel__bar"><span class="ascii-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>pulse --read-only</span><span class="tag tag--ghost">ASCII art</span></div>
      <pre aria-hidden="true">${ASCII_LOGO}</pre>
      <p class="ascii-panel__line">${BOT_FACTS.commands} live commands · 0 write calls · 1 allowlist · example data only</p>
    </div>
  </div>
</section>

${ctaSection('en')}
`;
  return layout(meta, { body, activeKey: 'features' });
}

/* ---------------------------------------------------------------- */
/* COMMANDS (shared by the English and German command explorers)     */
/* ---------------------------------------------------------------- */
export function commandCard(c, lang = 'en') {
  const de = lang === 'de';
  const t = de && c.de ? c.de : null;
  const catLabel = t ? t.catLabel : c.catLabel;
  const access = t ? t.access : c.access;
  const visibility = t ? t.visibility : c.visibility;
  const line = t ? t.line : c.line;
  const note = t ? t.note : c.note;
  const optTexts = t && t.optionsDe ? t.optionsDe : c.options.map((o) => o.text);
  const search = [c.name, catLabel, c.access, access, line, note, visibility, c.catLabel, c.line, c.note, ...c.options.map((o) => o.name + ' ' + o.text), ...optTexts].join(' ').toLowerCase();
  const privateCard = /Always private|Immer privat/.test(visibility);
  const copyOpts = de ? { copied: 'Kopiert', failed: 'Auswählen und kopieren' } : {};
  const dmMode = c.dm;
  const dmMark = dmMode === 'read'
    ? `<span class="tag tag--dm" data-dm-mark="read">${de ? 'Funktioniert in deinen DMs' : 'Works in your DMs'}</span>`
    : dmMode === 'bot-dm'
      ? `<span class="tag tag--dm" data-dm-mark="bot-dm">${de ? 'Funktioniert in der Bot-DM' : 'Works in the bot DM'}</span>`
      : `<span class="tag tag--ghost" data-dm-mark="write">${de ? 'Nur im Server' : 'Server only'}</span>`;
  return `<article class="command-card" data-command="${esc(c.name)}" data-cat="${esc(c.cat)}" data-dm="${esc(dmMode)}" data-search="${att(search)}" aria-labelledby="cmd-${esc(c.name)}">
  <div class="command-card__head">
    <span class="glyph glyph--sm" aria-hidden="true">${esc(c.glyph)}</span>
    <h2 class="command-card__name" id="cmd-${esc(c.name)}">/${esc(c.name)}</h2>
    <span class="tag tag--ghost">${esc(catLabel)}</span>
    ${dmMark}
    <span class="tag${privateCard ? ' tag--solid' : ''}">${privateCard ? (de ? 'Private Karte' : 'Private card') : (de ? 'Server-Karte' : 'Server card')}</span>
    <span class="tag${/Owner only|Nur Inhaber/.test(access) ? ' tag--preview' : ''}">${esc(access)}</span>
  </div>
  <p class="command-card__desc">${esc(line)}</p>
  <div class="command-card__opts">${c.options.length ? c.options.map((o, i) => `<span class="option-pill"><b>${esc(o.name)}</b> ${esc(optTexts[i] || o.text)}</span>`).join('') : `<span class="option-pill">${de ? 'Keine Optionen' : 'No options'}</span>`}</div>
  <div class="command-card__example">${chip(c.example, de ? 'Beispiel kopieren' : 'Copy example', copyOpts)}<span class="tiny-label">${de ? 'Kopierbares Beispiel · nur Beispielwerte' : 'Copyable example · example values only'}</span></div>
  <p class="command-card__note"><b>${de ? 'Gut zu wissen:' : 'Good to know:'}</b> ${esc(note)} <span class="muted">· ${esc(visibility)}</span></p>
</article>`;
}

/* Site 4.7.0: the DM block that sits above the command explorer.     */
/* Read commands carry Works in your DMs, /forget carries Works in the  */
/* bot DM, and the other write commands carry Server only. Rules      */
/* 2161-2170: no page claims a command works where the bot says no.    */
export function dmBlock(lang = 'en') {
  const de = lang === 'de';
  const base = de ? '/de' : '';
  return `<div class="wrap">
    <div class="note-card dm-block" data-dm-block>
      <div class="tag-row"><span class="tag tag--dm">${de ? 'Funktioniert in deinen DMs' : 'Works in your DMs'}</span><span class="tag tag--ghost">${BOT_FACTS.readCommands} ${de ? 'Befehle ohne Server' : 'commands without a server'}</span><span class="tag tag--ghost">${BOT_FACTS.writeCommands} ${de ? 'nur im Server' : 'server only'}</span></div>
      <h2 class="mt-8">${de ? 'PULSE in deinen DMs' : 'PULSE in your DMs'}</h2>
      <p>${de ? `28 Befehle funktionieren ohne Server: 27 Lese-Befehle auf deinem eigenen Discord-Konto, in der Bot-DM, in Gruppen-DMs und in jedem Server, ohne Admin und ohne Einladung. Ein Schreib-Befehl funktioniert in der Bot-DM: /forget löscht nur deine eigenen Daten nach einem Bestätigungsknopf. Antworten sind privat, in deiner gespeicherten Sprache, sonst Englisch. Die anderen ${BOT_FACTS.writeCommands} Schreib- und Team-Befehle brauchen einen Server: Ohne Server antworten sie mit einer kurzen Zeile mit dem Einladungslink und ändern nichts.` : `28 commands work without a server: 27 read commands on your own Discord account, in the bot DM, in group DMs and in any server, with no admin and no invite. One write command works in the bot DM: /forget deletes only your own data after one confirm press. Answers are private, in your saved language, else English. The other ${BOT_FACTS.writeCommands} write and staff commands need a server: without one they answer one short line with the invite link and change nothing.`}</p>
      <p>${linkArrow(base + '/dm', de ? 'So geht es in zwei Schritten' : 'Two steps to start')}</p>
    </div>
  </div>`;
}

export function commandExplorer(lang = 'en') {
  const de = lang === 'de';
  const catLabel = (c) => (de ? c.labelDe || c.label : c.label);
  const counts = {};
  COMMANDS.forEach((c) => { counts[c.cat] = (counts[c.cat] || 0) + 1; });
  return `<div class="wrap">
    <div class="note-card" data-command-guard style="margin-bottom:20px"><p><b>${de ? 'PULSE liest nur das eine Konto, das der Betreiber kontrolliert, und sonst nichts.' : 'PULSE reads only the one account the owner controls and nothing else.'}</b></p></div>
    <div class="explorer-toolbar">
      <div class="search-box">
        <span class="search-box__glyph" aria-hidden="true">›</span>
        <label class="sr-only" for="command-search">${de ? 'Live-Befehle von PULSE durchsuchen' : 'Search live PULSE commands'}</label>
        <input id="command-search" type="search" placeholder="${de ? 'Befehle, Optionen oder Aufgaben suchen…' : 'Search commands, options or jobs…'}" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-describedby="command-search-hint">
        <button type="button" class="search-clear" id="command-clear" aria-label="${de ? 'Suche leeren' : 'Clear search'}" hidden>×</button>
        <kbd>Ctrl K</kbd>
      </div>
      <p class="sr-only" id="command-search-hint">${de ? 'Ergebnisse aktualisieren sich beim Tippen. Strg K oder Schrägstrich springt zur Suche. Escape leert die Suche.' : 'Results update as you type. Press Control K or slash to focus the search. Press Escape to clear.'}</p>
      <div class="filter-row" role="group" aria-label="${de ? 'Befehle nach Gruppe filtern' : 'Filter commands by category'}">
        ${COMMAND_CATS.map((c) => `<button type="button" class="filter-chip" data-filter="${c.id}" aria-pressed="${c.id === 'all' ? 'true' : 'false'}">${esc(catLabel(c))} <span>${c.id === 'all' ? COMMANDS.length : (counts[c.id] || 0)}</span></button>`).join('\n        ')}
      </div>
    </div>
    <div class="results-meta">
      <span><b id="command-count">${COMMANDS.length} ${de ? 'Live-Befehle' : 'live commands'}</b></span>
      <span>${de ? `Zeigt nur Befehle aus Bot ${CONFIG.botVersion}. Drücke <span class="mono">Strg K</span> oder <span class="mono">/</span> zum Suchen.` : `Showing only commands live in bot ${CONFIG.botVersion}. Press <span class="mono">Ctrl K</span> or <span class="mono">/</span> to search.`}</span>
    </div>
    <p class="sr-only" id="command-status" role="status" aria-live="polite"></p>
    <div class="cmd-list" id="cmd-list" data-total-label="${de ? '{total} Live-Befehle' : '{total} live commands'}" data-some-label="${de ? '{shown} von {total} Live-Befehlen' : '{shown} of {total} live commands'}" data-one-label="${de ? '1 Befehl angezeigt' : '1 command shown'}" data-many-label="${de ? '{shown} Befehle angezeigt' : '{shown} commands shown'}" data-for-label="${de ? ' für „{q}“' : ' for &quot;{q}&quot;'}">
      ${COMMANDS.map((c) => commandCard(c, lang)).join('\n      ')}
    </div>
    <div class="no-results" id="command-empty" hidden>
      <span class="glyph" aria-hidden="true">›</span>
      <h3>${de ? 'Kein Live-Befehl passt dazu.' : 'No live command matches that.'}</h3>
      <p>${de ? `Versuche ein kürzeres Wort wie „goal“, „heat“ oder „ask“, oder leere die Filter. Alle ${BOT_FACTS.commands} Live-Befehle aus Bot ${CONFIG.botVersion} sind durchsuchbar.` : `Try a shorter word like “goal”, “heat” or “ask”, or clear the filters. All ${BOT_FACTS.commands} live commands from bot ${CONFIG.botVersion} are searchable.`}</p>
      <button type="button" class="btn btn--primary btn--sm" id="command-empty-reset">${de ? 'Suche und Filter leeren' : 'Clear search'}</button>
    </div>
  </div>`;
}

export function plannedSection(lang = 'en') {
  const de = lang === 'de';
  return `<div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? `${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen belegt` : `${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots used`}</span><h2 id="planned-title">${de ? 'Das Live-Befehlsset.' : 'The live command set.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? `PULSE ${CONFIG.botVersion} nutzt ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} eigenen Befehlsplätzen, weiter unter Discords 100. Jeder Befehl im Explorer oben ist live.` : `PULSE ${CONFIG.botVersion} uses ${BOT_FACTS.slotsUsed} of its ${BOT_FACTS.slotsMax} command slots, still under Discord's 100. Every command in the explorer above is live.`}</p>${linkArrow('/roadmap', de ? 'Zur Roadmap' : 'Read the full roadmap')}</div>
    </div>
    <div class="note-card" style="max-width:820px"><span class="example-tag">${de ? `${COMMANDS.length} live · ${BOT_FACTS.tests} Tests` : `${COMMANDS.length} live · ${BOT_FACTS.tests} tests`}</span>${de ? `<b>Alle ${COMMANDS.length} Befehle stehen im Explorer oben.</b><p>Jeder davon ist in Bot ${CONFIG.botVersion} live, auch /demo mit Beispieldaten, die <a href="/de/game">/game-Seite</a> und /privacy. ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen sind belegt. Es ist kein Platz mehr frei.</p>` : `<b>All ${COMMANDS.length} commands sit in the explorer above.</b><p>Every one of them is live in bot ${CONFIG.botVersion}, including <a href="/commands/demo">/demo</a> with example data, the <a href="/game">/game page</a> and <a href="/commands#cmd-privacy">/privacy</a>. ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots are used. There is no free slot left.</p>`}</div>
  </div>`;
}

function commandsPage() {
  const meta = pageMeta('commands');
  const body = `
${pageHero({
    eyebrow: 'Command explorer', title: 'Find the command you need.',
    lead: `${COMMANDS.length} live slash commands in bot ${CONFIG.botVersion}, including the German command list for all ${BOT_FACTS.commands} commands, /game with a fixed visit line, the privacy card /privacy, /forget, /demo with example data, /foryou and the full /profile card. Search by name, option or job. Filter by group. Copy any example in one tap.`,
    crumbs: crumbs([['Home', '/'], ['Commands', '/commands']]),
    extra: `<div class="page-hero__actions"><a class="btn btn--primary" href="#explorer">Start searching <span class="arr" aria-hidden="true">↓</span></a><span class="tag-row"><span class="tag">${COMMANDS.length} live</span><span class="tag tag--ghost">${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots used</span><span class="tag tag--ghost">${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files</span><span class="tag tag--ghost">0 dead entries</span></span></div><p class="small muted" style="max-width:62ch">Real command names and options come from the bot's command specs. “No options” means there is nothing to fill in. All examples use example values. Read commands are marked “Works in your DMs”; /forget is marked “Works in the bot DM”; the other write commands are marked “Server only”.</p>`,
  })}
<section class="section section--tight" id="dm-block" aria-label="PULSE in your DMs">
  ${dmBlock('en')}
</section>

<section class="section section--tight" id="explorer" aria-label="Command search">
  ${commandExplorer('en')}
</section>

<section class="section section--deep" id="planned" aria-labelledby="planned-title">
  ${plannedSection('en')}
</section>

${germanBlock('en')}

<section class="section" aria-labelledby="shortcuts-title">
  <div class="wrap wrap--narrow">
    <div class="info-card">
      <span class="eyebrow">Keyboard + copy</span>
      <h2 id="shortcuts-title" class="mt-8">Shortcuts that work on this page.</h2>
      <div class="grid grid--2 mt-16">
        <ul class="clean-list clean-list--arrow">
          <li><b>Ctrl K</b> or <b>Cmd K</b> jumps to the search box.</li>
          <li><b>/</b> jumps to search when you are not typing.</li>
          <li><b>Esc</b> clears the search, then leaves the box.</li>
        </ul>
        <ul class="clean-list clean-list--arrow">
          <li><b>Tab</b> reaches every filter, copy button and card.</li>
          <li><b>Copy example</b> uses the clipboard and falls back to selection if blocked.</li>
          <li><b>Example values</b> in chips are marked so nobody mistakes them for live data.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

${ctaSection('en')}
`;
  return layout(meta, { body, activeKey: 'commands' });
}

/* ---------------------------------------------------------------- */
/* PULSE SCORE                                                       */
/* ---------------------------------------------------------------- */
function scorePage() {
  const meta = pageMeta('score');
  const body = `
${pageHero({
    eyebrow: 'Pulse Score · 0–100', title: 'A score you can check. Every time.',
    lead: 'Pulse Score is a play-habit score built from stored counted sessions. Time is 50 points, consistency 30 and variety 20. Move the example sliders and watch the real formula answer live.',
    crumbs: crumbs([['Home', '/'], ['Pulse Score', '/score']]),
    extra: `<div class="tag-row"><span class="example-tag">Example inputs, real formula</span><span class="tag tag--ghost">Source: src/core/pulse-score.js</span><span class="tag tag--ghost">Play habits only. Not health advice.</span></div>`,
  })}
<section class="section section--tight" id="calculator" aria-label="Pulse Score calculator">
  <div class="wrap">
    <div class="calc-layout" id="score-calc" data-lang="en">
      <div class="calc-panel">
        <div class="tag-row" style="justify-content:space-between;margin-bottom:8px"><h2>Example inputs</h2><span class="example-tag">Example data</span></div>
        <p>These sliders are not connected to any Roblox account. They use fixed example inputs with the exact Pulse Score function. Time is spread evenly across your chosen active days.</p>
        <div class="control">
          <div class="control__label"><label for="score-time">Counted play this week</label><output class="control__value" id="val-time" for="score-time">5h 00m</output></div>
          <input class="range" type="range" id="score-time" min="0" max="20" step="0.5" value="5" aria-describedby="hint-time">
          <p class="control__hint" id="hint-time">0–20 hours. Each active day is capped at 2h, then the week at 7h.</p>
        </div>
        <div class="control">
          <div class="control__label"><label for="score-days">Active days this week</label><output class="control__value" id="val-days" for="score-days">5 days</output></div>
          <input class="range" type="range" id="score-days" min="0" max="7" step="1" value="5" aria-describedby="hint-days">
          <p class="control__hint" id="hint-days">0–7 days. An active day needs at least one counted session; 7 is full consistency.</p>
        </div>
        <div class="control" style="margin-bottom:12px">
          <div class="control__label"><label for="score-games">Different games</label><output class="control__value" id="val-games" for="score-games">5 games</output></div>
          <input class="range" type="range" id="score-games" min="0" max="10" step="1" value="5" aria-describedby="hint-games">
          <p class="control__hint" id="hint-games">0–10 games. 5 games fills variety; a sixth game adds no extra points.</p>
        </div>
        <div class="calc-actions">
          <button type="button" class="btn btn--ghost btn--sm" id="score-example">Load the example week</button>
          <span class="tiny-label">Example week: 5h, 5 active days, 5 games.</span>
        </div>
        <div class="method-line" style="margin-top:16px"><b>Real caps:</b><span>7,200 seconds per local day (2h), then 25,200 seconds per 7-day window (7h). In this calculator, raw minutes are capped by min(minutes, active days × 120, 420).</span></div>
      </div>
      <div class="calc-panel" aria-labelledby="live-result-title">
        <div class="tag-row" style="justify-content:space-between;margin-bottom:6px"><h2 id="live-result-title">Live result</h2><span class="tag">Real formula</span></div>
        <div class="gauge-wrap">
          <svg viewBox="0 0 120 120" focusable="false" aria-hidden="true" data-chart="score-gauge">
            <defs><linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--fg-2)"/><stop offset="55%" stop-color="var(--accent-bright)"/><stop offset="100%" stop-color="var(--accent-deep)"/></linearGradient></defs>
            <circle class="gauge-track" cx="60" cy="60" r="52"></circle>
            <circle class="gauge-fill" id="score-gauge-fill" cx="60" cy="60" r="52" stroke="url(#gaugeGrad)" stroke-dasharray="326.73" stroke-dashoffset="75.15"></circle>
          </svg>
          <div class="gauge-center" data-chart-numbers="score-gauge"><span class="gauge-num" id="score-num">77</span><span class="gauge-total">/ 100</span></div>
        </div>
        <p class="result-band" id="score-band">Very active play week</p>
        <div class="parts">
          <div class="part">
            <div class="part__top"><b>Time · 50 points</b><span class="part__pts" id="part-time-pts">35.71 / 50</span></div>
            <div class="part__bar" aria-hidden="true"><span id="part-time-bar" style="--ratio:.7143"></span></div>
          </div>
          <div class="part">
            <div class="part__top"><b>Consistency · 30 points</b><span class="part__pts" id="part-days-pts">21.43 / 30</span></div>
            <div class="part__bar" aria-hidden="true"><span id="part-days-bar" style="--ratio:.7143"></span></div>
          </div>
          <div class="part">
            <div class="part__top"><b>Variety · 20 points</b><span class="part__pts" id="part-games-pts">20.00 / 20</span></div>
            <div class="part__bar" aria-hidden="true"><span id="part-games-bar" style="--ratio:1"></span></div>
          </div>
        </div>
        <div class="calc-tip" id="calc-tip"><b>Variety is full.</b> 5 games fill the 20 variety points. Time and consistency are both at 71.4%.</div>
        <div class="formula-live" id="formula-live" aria-label="Formula with current example inputs">round( 50 × 300 / 420 + 30 × 5 / 7 + 20 × 5 / 5 )<br>= round( 35.71 + 21.43 + 20.00 ) = 77</div>
        <p class="small muted mt-12">Example inputs, real formula. Values are rounded to a whole number only at the end, just like the bot. Play habits only. Not health advice.</p>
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
          <span class="eyebrow">Formula, caps and bands</span>
          <h2 id="how-title">The exact function, in the open.</h2>
          <p>PULSE builds the score from the last 7 Berlin day keys. Daily play is capped at 7,200 seconds before the weekly sum, then the week is capped at 25,200 seconds. Only counted sessions of 2 minutes or more are used.</p>
          <div class="formula-box">
            <div class="formula-box__label">src/core/pulse-score.js · buildPulseScore</div>
            <code><span class="c">round</span>(
  <span class="m">50</span> × min(weeklyCappedSec, <span class="m">25200</span>) / <span class="m">25200</span>
+ <span class="m">30</span> × activeDays / <span class="m">7</span>
+ <span class="m">20</span> × min(distinctGames, <span class="m">5</span>) / <span class="m">5</span>
)</code>
          </div>
          <ul class="score-notes">
            <li><b>Time (50):</b> daily cap 7,200s, weekly cap 25,200s.</li>
            <li><b>Consistency (30):</b> 7 active days target.</li>
            <li><b>Variety (20):</b> 5 different games target.</li>
            <li>The score is clamped to 0–100 and describes play habits only. It is not health advice.</li>
          </ul>
          ${chips(['/pulse', '/today', '/timeline'])}
        </div>
        <div class="stack" style="gap:8px">
          <h3 style="font-size:1.15rem">The five bands</h3>
          <div class="bands" aria-label="Pulse Score bands">
            ${SCORE_BANDS.map((b) => `<div class="band-row${b.id === 'very_active' ? ' is-current' : ''}" data-band="${esc(b.label)}"><span class="band-row__range">${b.min}–${b.max}</span><span class="band-row__label">${esc(b.label)}</span><span class="band-row__pts">score ${b.min}–${b.max}</span></div>`).join('\n            ')}
          </div>
          <p class="small muted mt-8">Current band highlight follows the live calculator above.</p>
          <div class="iso-note panel--inset" style="padding:14px;margin-top:8px">
            <h3 style="font-size:1.05rem;margin-bottom:4px">Worked example</h3>
            <p class="small">5h 00m counted (300 min, under the 7h cap) + 5 active days + 5 games = round(35.71 + 21.43 + 20.00) = <strong>77</strong>, “Very active play week”.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="counts-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">How PULSE counts</span><h2 id="counts-title">Honest inputs make an honest score.</h2></div>
      <div class="section-head__more"><p class="lead">Four counting rules keep the number tied to real finished sessions.</p></div>
    </div>
    <div class="grid grid--4 reveal-group">
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">◊</span><h3 class="mt-12">2-minute rule</h3><p>A finished session of 2 minutes or more counts. A visit under 2 minutes is a “quick look” and stays out of play time.</p></article>
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▦</span><h3 class="mt-12">Berlin days</h3><p>Day and week boundaries use Europe/Berlin wall-clock time. The 7-day window ends on today's Berlin date.</p></article>
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><h3 class="mt-12">Open plays wait</h3><p>While a session is open, cards show it as “Not counted yet”. Time arrives only from finished sessions.</p></article>
      <article class="info-card"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">↑</span><h3 class="mt-12">No fake zero</h3><p>If Roblox does not answer, PULSE says so and gives the reason. It never fills a gap with a guess.</p></article>
    </div>
  </div>
</section>

${ctaSection('en')}
`;
  return layout(meta, { body, activeKey: 'score', scripts: ['pulse.js', 'demos.js'] });
}

export { featuresPage, commandsPage, scorePage, inviteAskBlock, gCardRadar };
