import { CONFIG, FAQS, CHANGELOG, SITE_VERSION, BOT_FACTS, PAGES, DE_PAGES } from '../data.mjs';
const ALL_PAGE_COUNT = PAGES.length + DE_PAGES.length;
const SLOTS_OPEN = BOT_FACTS.slotsMax - BOT_FACTS.slotsUsed;
const SLOT_TEXT_EN = `${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots used`;
import { glyphTag } from '../glyphs.mjs';
import { tcPulse, tcProfile, tcTimeline } from '../cards.mjs';
import { esc, att, layout, pageMeta, pageHero, crumbs, inviteButton, inviteAskBlock, chip, chips, linkArrow, trustNote, ctaSection, ctaSection as cta, liveBg, tutorialLinks } from '../ui.mjs';

/* ---------------------------------------------------------------- */
/* COMPARE                                                           */
/* ---------------------------------------------------------------- */
const COMPARE_ROWS = [
  ['Roblox password', 'Never asked. Public Roblox reads need no sign-in; an optional account cookie covers play time.', 'You hand your Roblox password to a third party.'],
  ['Cookie', 'Optional own account cookie in a private flow. Encrypted at rest with AES-256-GCM. Never shown, logged or exported.', 'Out of your hands once pasted. You cannot see how it is stored.'],
  ['Roblox actions', 'None. One allowlist, GET-only reads plus one fixed presence POST. No buying, trading, joins, messages or friend adds.', 'Depends on the bot code. Access could reach far beyond reading.'],
  ['Who can use it', `PULSE ${CONFIG.botVersion} is live for members of the bot’s Discord server with a 16+ gate, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots used and ${BOT_FACTS.tests} tests.`, 'Whoever the bot owner lets in. Rules vary.'],
  ['AI answers', `/ask is private, sends compact tracked facts only and falls back to a plain data answer. ${CONFIG.botVersion} adds no new AI calls.`, 'Depends on the bot. Your data may train or leave to unknown services.'],
  ['Your data', '/mydata lists what is stored, removes your cookie, exports pulse-data.json and deletes all. Three sharing switches live in /settings. Raw sessions stay 24 months; play rows 365 days and capped at 40,000.', 'Often unclear where data lives or how to delete it.'],
  ['Friends', 'Private by default: nothing is shared until the member turns it on. Friends list, one board with one metric and one window, compare in words, leave with one press.', 'Friend lists and messages could be exposed or used for adds.'],
  ['This website', 'Shows example data only. Never another person’s live Roblox status or play history.', 'Not a website; your data goes to the bot owner.'],
];

const CMP_PLAIN = [
  ['Password', 'Never asked.'], ['Cookie', 'Optional, encrypted.'], ['Roblox actions', 'None. Read-only.'], ['Who can use it', 'Invited members, 16+.'], ['Your data', 'List, export, delete.'],
];
const CMP_CARD = [['Today', '1 h 40 min'], ['Week', '5 h 00 min'], ['Records', '3 h 10 min'], ['Top game', 'Harbor Builder'], ['Guard', 'Read-only on']];
const CMP_ALT = [
  ['Plain list view', [
    'Password: never asked. Public Roblox reads need no sign-in; an optional account cookie covers play time.',
    'Cookie: optional own cookie in a private flow, encrypted at rest with AES-256-GCM.',
    'Roblox actions: none. One allowlist, GET reads plus one fixed presence POST.',
    'Who can use it: invited members of the bot’s Discord server with a 16+ gate.',
    'Your data: /mydata lists, exports and deletes; three sharing switches live in /settings.',
  ]],
  ['PULSE card view (Example data)', [
    'Today: 1 h 40 min counted, example data.',
    'Week: 5 h 00 min over 5 active days, example data.',
    'Records: best day 3 h 10 min, days in a row 18 days and a 12 month best, example data.',
    'Top game: Harbor Builder, 9 h 20 min, example data.',
    'Guard: read-only. No buying, trading, joining games, Roblox messages or friend adds.',
  ]],
];
function compareSlider() {
  return `<section class="section section--tight" id="slider" aria-labelledby="cmp-slider-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Slider · plain list and card</span><h2 id="cmp-slider-title" data-settle>One row, two views. Drag the divider.</h2></div>
      <div class="section-head__more"><p class="lead">Left is a plain list. Right is the PULSE card view. Drag the handle, focus it and use the arrow keys, or use the step buttons. Both sides use example data.</p><span class="example-tag">Example data</span></div>
    </div>
    <div class="cmp-legend"><span>${glyphTag('stamp', 'pglyph--cmp')} Plain list</span><span>${glyphTag('seal', 'pglyph--cmp')} PULSE card</span></div>
    <div class="cmp-shell glass lg-glow" data-cmp-slider style="--split:50%">
      <div class="cmp-pane cmp-pane--plain" aria-hidden="true">
        <div class="cmp-pane__box"><span class="cmp-pane__k">${glyphTag('stamp', 'pglyph--cmp')} Plain list</span><ul class="cmp-list">${CMP_PLAIN.map(([k, v]) => `<li><b>${esc(k)}</b>${esc(v)}</li>`).join('')}</ul></div>
      </div>
      <div class="cmp-pane cmp-pane--card" aria-hidden="true">
        <div class="cmp-pane__box"><span class="cmp-pane__k">${glyphTag('seal', 'pglyph--cmp')} PULSE card</span><div class="cmp-card"><div class="cmp-card__head"><span>Example data</span><span>Today</span></div>${CMP_CARD.map(([k, v]) => `<div class="cmp-card__row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div></div>
      </div>
      <div class="cmp-divider" aria-hidden="true"></div>
      <span class="cmp-handle" aria-hidden="true">↔</span>
      <input class="cmp-range" type="range" min="0" max="100" step="1" value="50" aria-label="Move the divider between the plain list and the PULSE card" aria-valuetext="Divider at 50 percent" data-cmp-range>
    </div>
    <div class="cmp-steps" role="group" aria-label="Step the divider">
      <button type="button" class="cmp-step" data-cmp-step="-5"><span aria-hidden="true">←</span> Move left</button>
      <button type="button" class="cmp-step" data-cmp-step="5"><span aria-hidden="true">→</span> Move right</button>
    </div>
    <p class="cmp-hint">Drag the handle, or focus it and use the arrow keys. On a phone, use the step buttons too. <span class="tag tag--ghost">Touch and keyboard</span></p>
    <div class="cmp-alt" data-cmp-alt>
      <h3>Text alternative</h3>
      <div class="cmp-alt__cols">${CMP_ALT.map(([h, rows]) => `<div><h4>${glyphTag(h.startsWith('Plain') ? 'stamp' : 'seal', 'pglyph--cmp')} ${esc(h)}</h4><ul>${rows.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>`).join('')}</div>
    </div>
  </div>
</section>`;
}

function comparePage() {
  const meta = pageMeta('compare');
  const body = `
${pageHero({
    eyebrow: 'Honest comparison', title: 'Read-only by design, not by promise alone.',
    lead: 'PULSE does one job: read Roblox data and show it clearly in Discord. Here is what that means next to a generic password-based tracker. No competitor is named, and no third-party product is measured.',
    crumbs: crumbs([['Home', '/'], ['Compare', '/compare']]),
    extra: `<div class="tag-row"><span class="tag">Column 1: live ${BOT_FACTS.version}</span><span class="tag tag--ghost">Column 2: generic password-bot pattern</span><span class="tag tag--ghost">Example data on demos</span></div>`,
  })}
${compareSlider()}
<section class="section section--tight" aria-label="Comparison table">
  <div class="wrap">
    <div class="compare-grid compare-grid--two">
      <article class="compare-col compare-col--pulse">
        <div class="compare-col__head"><span class="tag">Live today · ${BOT_FACTS.version}</span><h2>PULSE ${BOT_FACTS.version}</h2><p>Live for the bot’s Discord server. ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slash commands (${BOT_FACTS.commands} live), ${BOT_FACTS.tests} tests, Roblox's own chart shelves at /charts (the radar reads them now), the PULSE world pages, /game with close-name search, pictures from Roblox and public server rows fullest first with ping (lower is better), /privacy, /foryou, /demo with example data, the German command list for /settings and every command, /alerts streak on|off, /profile settings and /profile share, profile, friends, history and /mydata.</p></div>
        ${COMPARE_ROWS.map((r) => `<div class="compare-row"><span class="compare-row__label">${esc(r[0])}</span><span class="compare-row__val">${esc(r[1])}</span></div>`).join('\n        ')}
      </article>
      <article class="compare-col compare-col--danger">
        <div class="compare-col__head"><span class="tag tag--ghost">Generic pattern</span><h2>A password-based tracker</h2><p>How that design generally works. This is not a claim about a specific product.</p></div>
        ${COMPARE_ROWS.map((r) => `<div class="compare-row"><span class="compare-row__label">${esc(r[0])}</span><span class="compare-row__val">${esc(r[2])}</span></div>`).join('\n        ')}
      </article>
    </div>
    <p class="compare-foot">Second column note: a password-based bot needs your Roblox credentials or session cookie, so it could do far more than read. That is a design risk, not a claim that any named bot has done harm. PULSE’s promise rests on one read-only allowlist in code, and every claim on this page is tied to live bot version ${BOT_FACTS.version} or a labelled example.</p>
    <div class="note-card mt-16"><b>Looking for the bot-to-bot difference?</b> This page compares PULSE in plain words with game-stat, verification, game-revenue and server-stat bots. No logos, no bashing. <a href="/privacy">Read the read-only promise</a></div>
  </div>
</section>

<section class="section section--deep" aria-labelledby="guard-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">The five never-list</span><h2 id="guard-title">Five actions PULSE will never take.</h2></div>
      <div class="section-head__more"><p class="lead">These are not settings you turn off. They are outside the allowlist, so the code has no path to them.</p><a class="link-arrow" href="/privacy">Read the privacy details <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="two-col">
      <div class="info-card">
        <ul class="clean-list clean-list--x">
          <li><b>No buying.</b> It never spends Robux, buys passes, items or currency.</li>
          <li><b>No trading.</b> It never starts or accepts a trade.</li>
          <li><b>No joining games.</b> It never launches, joins or leaves a Roblox game.</li>
          <li><b>No Roblox messages.</b> It never sends chats, direct messages or invites.</li>
          <li><b>No friend adds.</b> It never sends, accepts or removes Roblox friends.</li>
        </ul>
      </div>
      <div class="big-callout">
        <p>“If a feature needs a write call, it does not ship.”</p>
        <cite>PULSE design rule · read-only guard</cite>
      </div>
    </div>
    <div class="grid grid--3 reveal-group" style="margin-top:16px">
      <article class="info-card"><h3>One allowlist</h3><p>Every Roblox request passes the same allowlist. Off-list URLs never reach fetch, and no other module can add a write call.</p></article>
      <article class="info-card"><h3>GET reads + one public POST</h3><p>Reads use GET. Presence needs one fixed POST to Roblox. The cookie is sent only there and is redacted before any log or card.</p></article>
      <article class="info-card"><h3>Say it when it fails</h3><p>If Roblox refuses, cards name the reason and show a retry. PULSE never turns a failed read into a fake zero.</p></article>
    </div>
  </div>
</section>

${cta()}
`;
  return layout(meta, { body, activeKey: 'compare' });
}

/* ---------------------------------------------------------------- */
/* PRIVACY                                                           */
/* ---------------------------------------------------------------- */
function _legacyPrivacyPage() {
  const meta = pageMeta('privacy');
  const body = `
${pageHero({
    eyebrow: 'Read-only promise', title: 'It reads. It never acts.',
    lead: 'PULSE reads public Roblox data and your own finished sessions, then turns them into Discord cards. It never buys, trades, joins games, sends Roblox messages or adds Roblox friends. This page lists what is stored and what never happens.',
    crumbs: crumbs([['Home', '/'], ['Privacy', '/privacy']]),
    extra: `<nav class="mini-toc" aria-label="On this page"><a href="#promise">The promise</a><a href="#stored">What is stored</a><a href="#site">This website</a><a href="#cookie">The cookie</a><a href="#alerts">Alerts and quiet hours</a><a href="#ai">AI answers</a><a href="#delete">Your controls</a><a href="/my-data">My data and switches</a></nav>`,
  })}

<section class="section section--tight anchor-section" id="promise" aria-labelledby="promise-h">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:14px">
        <span class="eyebrow">The five never-list</span>
        <h2 id="promise-h" style="font-size:clamp(1.8rem,4vw,2.6rem)">What PULSE never does.</h2>
        <ul class="clean-list clean-list--x">
          <li><b>Never buys.</b> No Robux spending, no passes, items or currency.</li>
          <li><b>Never trades.</b> No trade requests, no trade actions.</li>
          <li><b>Never joins games.</b> No game launches or joins on Roblox.</li>
          <li><b>Never sends Roblox messages.</b> No chats, DMs or invites.</li>
          <li><b>Never adds Roblox friends.</b> No friend requests, accepts or removes.</li>
        </ul>
        <p class="small muted">One allowlist in code enforces this. If a feature needs a write call, it does not ship.</p>
      </div>
      <div class="big-callout">
        <p>“No password. No write calls. No guesses dressed up as numbers.”</p>
        <cite>The PULSE promise</cite>
        <div class="mt-16">${chips(['/health'])}</div>
        <p class="small muted mt-8">The private /health card shows whether a cookie is Set or Not set. It never prints the value. Every member manages their own data with /mydata.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="stored" aria-labelledby="stored-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">What is stored</span><h2 id="stored-h">Small, local and written down.</h2></div>
      <div class="section-head__more"><p class="lead">PULSE ${CONFIG.botVersion} keeps one state file on the bot host and member cookies in an encrypted vault. A small usage log records five events only; a failed log never breaks a command, and the weekly private owner note never names a member. /mydata lists everything stored for you, and you choose what friends can see.</p></div>
    </div>
    <div class="grid grid--3 reveal-group">
      <article class="info-card holo">
        <span class="tag">State file</span>
        <h3 class="mt-12">Sessions and totals</h3>
        <p>One local JSON state file with a lock. Raw sessions are kept for 24 months; play rows are kept 365 days and capped at 40,000. Daily totals stay after that so streaks, records and the heatmap keep their history.</p>
        <p class="small muted">Presence is polled every 60 seconds. A finished session of 2 minutes or more counts. A visit under 2 minutes is a quick look.</p>
      </article>
      <article class="info-card holo">
        <span class="tag">Cookie vault</span>
        <h3 class="mt-12">Encrypted, never shown</h3>
        <p>Each member can add their own account cookie in a private flow. It is encrypted at rest with AES-256-GCM in its own vault, sent only on the one fixed presence POST that Roblox requires, and never shown, logged or exported.</p>
        <p class="small muted">No Roblox password is ever requested. Public Roblox reads do not need a cookie, and /mydata can remove your cookie at any time.</p>
      </article>
      <article class="info-card holo">
        <span class="tag">Profile + controls</span>
        <h3 class="mt-12">Your own controls</h3>
        <p>Profile settings, three sharing switches (show headshot, show streak to the server, show tagline), connections, session notes, time capsules, alert settings, quiet hours, goals and watchlist live in the state file. A 3-second member cooldown limits how often members can ask for cards.</p>
        <p class="small muted">Presence polling runs every 60 seconds. There is no message-content logging or chat reading. Sharing is private by default: no member appears in any list, board or compare until they opt in.</p>
      </article>
    </div>
  </div>
</section>

<section class="section section--tight anchor-section" id="site" aria-labelledby="site-privacy-h">
  <div class="wrap">
    <div class="info-card">
      <span class="eyebrow">On this website</span>
      <h2 id="site-privacy-h" class="mt-8">No real user data. No live status for anyone else.</h2>
      <div class="grid grid--3 mt-16">
        <div><h3>Example data only</h3><p>Every card, demo, chart and screenshot on this site uses fixed example data with the example player ExamplePlayer. No real Roblox account appears anywhere on the site.</p></div>
        <div><h3>Never another person's live status</h3><p>The site never shows another person's live Roblox status or play history. Live presence stays on your own private card inside Discord, and nowhere else.</p></div>
        <div><h3>Private by default</h3><p>Profile and friend cards use fixed example data. In the bot, sharing is private by default: nothing is shared until the member turns it on, no member appears in any list, board or compare until they opt in, a hidden number is never inferable, and a hidden member is never counted.</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="cookie" aria-labelledby="cookie-h">
  <div class="wrap">
    <div class="two-col">
      <div class="info-card">
        <span class="eyebrow">The cookie question</span>
        <h2 id="cookie-h" class="mt-8">Why any cookie at all?</h2>
        <p>Roblox serves “playing now” presence only to a signed-in session. Public Roblox data needs no sign-in, but live play time does. In PULSE ${CONFIG.botVersion} each member can add their <b>own</b> account cookie in a private flow for their own play time.</p>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Encrypted at rest with AES-256-GCM in its own vault, never clear text in the state file.</li>
          <li>Sent only on the fixed presence POST to Roblox.</li>
          <li>Never shown, logged or exported. Not even in errors.</li>
          <li>/mydata lets you remove it at any time.</li>
        </ul>
        <p class="small muted mt-12">Never share a Roblox password with any bot, including this one. PULSE never asks for one.</p>
      </div>
      <div class="info-card">
        <span class="eyebrow">Without a cookie</span>
        <h2 class="mt-8">What still works</h2>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Public Roblox cards such as /trending, /news and /radar.</li>
          <li>Stored cards such as /today, /week, /timeline and /pulse from finished sessions that were already tracked.</li>
          <li>Every settings and help card.</li>
        </ul>
        <p class="mt-12">When presence is unavailable, /now says <b>“Presence needs the account cookie.”</b> It does not guess online status from old data.</p>
        <div class="method-line"><b>Failures</b><span>If Roblox does not answer, cards say so and give the reason. PULSE never invents a status or a number.</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="alerts" aria-labelledby="alerts-h">
  <div class="wrap">
    <div class="two-col">
      <div class="info-card">
        <span class="eyebrow">Alerts · quiet hours</span>
        <h2 id="alerts-h" class="mt-8">Quiet hours are on by default.</h2>
        <div class="clock-strip">
          <div class="clock-face" aria-hidden="true"><i></i></div>
          <div class="clock-strip__text"><b>23:00 – 08:00 Berlin</b><span>Optional cards are held during quiet hours and dropped, never sent late. /alerts takes on, off, time and test. Two alert kinds only: a watched game opened again, and a record or milestone passed.</span></div>
        </div>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Hard cap: 1 optional card a day and 3 a week.</li>
          <li>A sent-log makes sure retries never double-send.</li>
          <li>/alerts on, off, time and test per member.</li>
        </ul>
      </div>
      <div class="info-card">
        <span class="eyebrow">AI answers</span>
        <h2 class="mt-8">Facts in. Nothing secret out.</h2>
        <p>/ask sends compact facts about your tracked sessions: totals, active days, games, streaks and goals. It never sends the cookie, tokens, file paths or other members. PULSE ${CONFIG.botVersion} adds no new AI calls.</p>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Provider order: NVIDIA, then Gemini, then a free public endpoint, then a plain data answer.</li>
          <li>A refused provider is skipped only for its 10-minute block window.</li>
          <li>Identical questions are cached for 10 minutes.</li>
          <li>If every AI provider is busy, /ask still shows your data summary.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="ai" aria-labelledby="delete-h">
  <div class="wrap wrap--narrow">
    <div class="info-card" id="delete">
      <span class="eyebrow">Your controls · live today</span>
      <h2 id="delete-h" class="mt-8">List, switch, export or delete with /mydata.</h2>
      <p><b>Live today:</b> /mydata lists what PULSE stores for you, removes your cookie, exports <span class="mono">pulse-data.json</span> privately and deletes all your data. Three sharing switches live in /settings: show headshot, show streak to the server and show tagline. The cookie is never shown, logged or exported. The 16+ gate applies, and sharing is private by default.</p>
      <p><b>Export and delete:</b> the export contains your account, sessions, totals, profile, privacy settings, notes, capsules and connections. Delete all removes every listed item, including the cookie; this cannot be undone.</p>
      <p><b>This website:</b> no cookies, no analytics, no trackers, no external fonts and no contact forms. Fonts are local WOFF2 files. All demo data stays in your browser and is never sent. The site never shows real player data and never another person's live Roblox status or play history.</p>
      <div class="btn-row mt-12">${linkArrow('/my-data', 'Privacy and my data')}${linkArrow('/faq', 'Read the privacy FAQ')}${linkArrow('/compare', 'Compare the designs')}</div>
    </div>
  </div>
</section>

${cta()}
`;
  return layout(meta, { body, activeKey: 'privacy' });
}

/* ---------------------------------------------------------------- */
/* SETUP                                                             */
/* ---------------------------------------------------------------- */
function setupPage() {
  const meta = pageMeta('setup');
  const body = `
${pageHero({
    eyebrow: 'Setup guide', title: 'Three steps to your first real card.',
    lead: 'On join PULSE posts one message with two buttons: Try it and Setup. Nothing else is posted on join. The three step Setup ends with a real Pulse Glass 2 card. Each step uses the fewest words that make sense and one primary button.',
    crumbs: crumbs([['Home', '/'], ['Setup', '/setup']]),
    extra: `<nav class="jump-nav" aria-label="On this page"><a href="#invite">Invite</a><a href="#steps">Three steps</a><a href="#cookie">Cookie</a><a href="#signin">Sign-in</a><a href="#first-commands">First commands</a></nav>`,
  })}

<section class="section section--tight" aria-labelledby="setup-steps-title">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">New here?</span><h2 id="setup-steps-title">The tutorial shows each step with a drawn example.</h2></div>
    ${tutorialLinks('en', [2, 3, 4, 5])}
  </div>
</section>
<section class="section section--tight anchor-section" id="invite" aria-labelledby="invite-title">
  <div class="wrap">
    <div class="invite-panel">
      <div class="invite-panel__head"><span class="tag">Invite link is live</span><span class="tag tag--ghost">Permissions: 117824</span><span class="tag tag--ghost">Scopes: bot + applications.commands</span></div>
      <h2 id="invite-title">Add PULSE with six small permissions.</h2>
      <p>The Add button opens Discord's own invite screen for PULSE. It asks for permission 117824: View Channel (1024), Send Messages (2048), Embed Links (16384), Attach Files (32768), Read History (65536) and Add Reactions (64). That is all PULSE needs to read Roblox data and post cards in your server. PULSE never asks for Administrator.</p>
      <div class="invite-cta-row">
        ${inviteButton('Add PULSE to Discord', 'btn btn--primary')}
        ${inviteAskBlock('en')}
      </div>
      ${trustNote('en')}
      <div class="invite-facts">
        <span class="tag">View Channel · 1024</span>
        <span class="tag">Send Messages · 2048</span>
        <span class="tag">Embed Links · 16384</span>
        <span class="tag">Attach Files · 32768</span>
        <span class="tag">Read History · 65536</span>
        <span class="tag">Add Reactions · 64</span>
        <span class="tag">Total · 117824</span>
        <span class="tag tag--preview">Never Administrator</span>
        <span class="tag tag--preview">No Administrator</span>
        <span class="tag tag--preview">No Manage Server</span>
        <span class="tag tag--preview">No Kick</span>
        <span class="tag tag--ghost">No Message Content intent</span>
      </div>
      <p class="small muted mt-12">PULSE ${CONFIG.botVersion} is live for members of the bot's Discord server, not listed as a public bot yet. The invite is real and ready: after you approve it, PULSE posts one welcome message with two buttons, Try it and Setup. Nothing else is posted on join. Each member can add their own account cookie in a private flow; every other card and /demo work without it.</p>
      <div class="btn-row mt-16"><a class="btn btn--ghost" href="/status">See release status <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="steps" aria-labelledby="steps-title">
  <div class="wrap">
    <div class="section-head" style="margin-bottom:18px"><span class="eyebrow">The path</span><h2 id="steps-title">Three steps. No guesswork.</h2></div>
    <div class="setup-steps">
      <article class="setup-step">
        <div class="setup-step__copy">
          <span class="setup-step__num">Step 01</span>
          <h2>Add PULSE and see one welcome message.</h2>
          <p>Use the Add PULSE button. Approve only permissions 117824: View Channel, Send Messages, Embed Links, Attach Files, Read History and Add Reactions. PULSE never asks for Administrator, Manage Server or Kick, and no Message Content intent is needed. On join PULSE posts exactly one message with two buttons: Try it and Setup. Nothing else is posted on join.</p>
          <ul class="clean-list clean-list--x">
            <li>No Administrator permission.</li>
            <li>No Message Content intent or chat reading.</li>
            <li>No Roblox password field, anywhere.</li>
          </ul>
          <div class="btn-row"><a class="btn btn--ghost btn--sm" href="#invite">See the invite details <span class="arr" aria-hidden="true">↑</span></a></div>
        </div>
        <div class="setup-step__media setup-step__media--card">${tcPulse('en')}<span class="tag tag--ghost">Example text card · /pulse</span></div>
      </article>
      <article class="setup-step">
        <div class="setup-step__copy">
          <span class="setup-step__num">Step 02</span>
          <h2>Press Try it, or start Setup.</h2>
          <p>Try it shows /demo: real card layouts with example data, clearly labelled, before you link anything. Setup starts three short steps, each with one primary button. The private /help hub adds Start here, Rules, Commands, Play tracking, Alerts, Privacy and What is new, and links the live demo. Its Play tracking topic adds: "A day Roblox does not answer is marked unknown, and a run continues across it." Pick English or Deutsch in /settings language; numbers and dates follow it. Public cards work without a cookie. For your own DMs only, use the user link on /dm: add PULSE to your own account with the applications.commands scope only and 27 read commands work in your DMs, with no server and no admin. /forget works in the bot DM; the other 17 write commands still need a server.</p>
          ${chips(['/demo', '/help', '/trending'])}
          <p class="small muted">All examples here use example values. /profile shows your own PULSE profile card; sharing is private by default.</p>
        </div>
        <div class="setup-step__media setup-step__media--card">${tcProfile('en')}<span class="tag tag--ghost">Example text card · /profile</span></div>
      </article>
      <article class="setup-step">
        <div class="setup-step__copy">
          <span class="setup-step__num">Step 03</span>
          <h2>Your first real card, in three steps.</h2>
          <p>The three step setup ends with a real Pulse Glass 2 card. Steps: press Setup, link your Roblox account in the private flow (16+), and your card arrives. With your cookie set, PULSE checks presence every 60 seconds. A finished session of 2 minutes or more counts; a visit under 2 minutes stays a quick look, and an open play shows “Not counted yet” until it ends.</p>
          <p>Then run /pulse with view or compact, or /week. /records is now a view, and /today, /stats, /achievements, /goals, /streak and /pulse show a compact records block with a See all records button: best day, days in a row, best week, a 12 month best, and a new mark for 7 days. Your first counted session appears with the real numbers, even if they are small.</p>
          ${chips(['/demo', '/today', '/pulse', '/week', '/records'])}
        </div>
        <div class="setup-step__media setup-step__media--card">${tcTimeline('en')}<span class="tag tag--ghost">Example text card · /timeline</span></div>
      </article>
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="cookie" aria-labelledby="cookie-setup-title">
  <div class="wrap">
    <div class="two-col">
      <div class="info-card">
        <span class="eyebrow">The honest cookie explainer</span>
        <h2 id="cookie-setup-title" class="mt-8">Why does play tracking need a cookie?</h2>
        <p>Roblox only shows “playing now” presence to a signed-in session. Public data needs no sign-in, but live play time does. In PULSE ${CONFIG.botVersion} each member can add their own account cookie in a private flow, and PULSE uses it only for that one fixed presence read.</p>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Encrypted at rest with AES-256-GCM in its own vault. Never in the repo.</li>
          <li>Sent only on the presence POST to Roblox.</li>
          <li>Never shown, logged or exported. Not even in errors.</li>
          <li>/mydata removes it at any time.</li>
        </ul>
      </div>
      <div class="info-card">
        <span class="eyebrow">Without a cookie</span>
        <h2 class="mt-8">What still works.</h2>
        <p>Public cards work now: /trending, /news and /radar. Stored cards work from earlier finished sessions. /now and presence-based tracking say “Presence needs the account cookie.” instead of guessing.</p>
        <div class="method-line"><b>Never share</b><span>A Roblox password with any bot, including PULSE. PULSE never asks for one and has no field for it.</span></div>
        <div class="mt-12">${linkArrow('/privacy#cookie', 'Read the privacy details')}</div>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="signin" aria-labelledby="signin-title">
  <div class="wrap wrap--narrow">
    <div class="info-card">
      <span class="eyebrow">Sign-in · live today</span>
      <h2 id="signin-title" class="mt-8">Accounts live inside Discord. This site has no login.</h2>
      <p>PULSE ${CONFIG.botVersion} accounts live inside Discord. Each member links their own Roblox account, passes a 16+ gate, and manages their data in Discord with /mydata. Friends are approved inside Discord, and wrapped recaps use your own counted sessions.</p>
      <p>This website has no login, no Discord connect button and no Roblox connect button. It cannot see your account or your Discord servers.</p>
      <div class="btn-row mt-12">${linkArrow('/my-data', 'Privacy and my data')}${linkArrow('/status', 'Check the current version')}</div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="first-commands" aria-labelledby="first-cmds-title">
  <div class="dots-edge dots-edge--bottom" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Day one</span><h2 id="first-cmds-title">Five commands to start with.</h2></div>
      <div class="section-head__more"><p class="lead">Copy one, paste it in Discord. All examples use example values or no options.</p>${linkArrow('/commands', `Search all ${BOT_FACTS.commands} commands`)}</div>
    </div>
    <div class="cmd-tile-grid reveal-group">
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">›</span><div class="cmd-tile__body"><h3>/help</h3><p>The private help hub. Start with the Start here topic, then open Commands. PULSE never buys, trades, joins games, sends messages or adds friends. The account line shows the user link for your own DMs: 27 read commands work there, /forget works in the bot DM, and the other 17 write commands stay server-only. The Play tracking topic adds: "A day Roblox does not answer is marked unknown, and a run continues across it."</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Help</span><span class="tag tag--solid">Private</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">◊</span><div class="cmd-tile__body"><h3>/today</h3><p>Counted play today, sessions, quick looks, top game and a compact records block with a See all records button.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Play</span><span class="tag">Server card</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">↑</span><div class="cmd-tile__body"><h3>/trending</h3><p>Top 10 trending Roblox games, public data, works without a cookie.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Discover</span><span class="tag">Server card</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">●</span><div class="cmd-tile__body"><h3>/pulse</h3><p>Your private Pulse Glass 2 hero card with score, band, streak, goal and a compact records block with a See all records button.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Pulse Glass 2</span><span class="tag tag--solid">Private</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">●●</span><div class="cmd-tile__body"><h3>/friends</h3><p>Private hub: Overview, Leaderboard, Discover, Groups, Requests, compare and challenges.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Profile &amp; friends</span><span class="tag tag--solid">Private</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">✓</span><div class="cmd-tile__body"><h3>/mydata</h3><p>List stored data, remove your cookie, export JSON or delete all.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Profile &amp; friends</span><span class="tag tag--solid">Private</span></div></div></article>
    </div>
  </div>
</section>

${cta()}
`;
  return layout(meta, { body, activeKey: 'setup' });
}

/* ---------------------------------------------------------------- */
/* CHANGELOG                                                         */
/* ---------------------------------------------------------------- */
function changelogPage() {
  const meta = pageMeta('changelog');
  const body = `
${pageHero({
    eyebrow: 'Changelog', title: 'Real versions. Grouped by what you see.',
    lead: `${CHANGELOG.length} bot versions, newest first. Current bot version: ${CHANGELOG[0].version}. Real release notes for users of the bot, grouped by what changed.`,
    crumbs: crumbs([['Home', '/'], ['Changelog', '/changelog']]),
    extra: `<div class="tag-row"><span class="tag">Current: ${CHANGELOG[0].version}</span><span class="tag tag--ghost">Pulse Glass 2</span><span class="tag tag--ghost">${BOT_FACTS.commands} live commands</span><span class="tag tag--ghost">${SLOT_TEXT_EN}</span><span class="tag tag--ghost">${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files</span><a class="link-arrow" href="/status">Check release status <span class="arr" aria-hidden="true">→</span></a></div><p class="small muted" style="max-width:62ch">Version dates come from the bot release notes. Current bot 2.48.0 adds a daily digest at 20:00 Berlin by default, quiet hours 23:00-08:00, at most one digest a day, and it never pings anyone. Missed-alert recovery: if PULSE was down, the next card says in one short line that the time is unknown, and it never blames Roblox. The 30-day strip now has a legend and readable marks in every mode, so a missed day and an unknown day look different without colour. The build now tests itself the same way the server runs, so a release cannot go out with a red test run. Version 2.48.0 ships 45 live commands (28 read and 17 write), 45 of 45 slots used, 1216 tests in 114 test files and 12 glyphs. No commit hashes and no file names sit in these notes. <a href="/status">Check the live facts in status.json</a>.</p>`,
  })}
<section class="section section--tight" aria-label="Bot versions">
  <div class="wrap wrap--narrow">
    <div class="log">
      ${CHANGELOG.map((v, i) => {
    if (v.groups) {
      return `<article class="log-entry log-entry--current release-notes" data-release="${esc(v.version)}">
        <div class="log-entry__head">
          <span class="log-version">v${esc(v.version)}</span>
          <span class="log-date">${esc(v.date)}</span>
          ${v.tag ? `<span class="tag">${esc(v.tag)}</span>` : ''}
        </div>
        <h3>${esc(v.title)}</h3>
        <div class="release-groups">${v.groups.map((g) => `<div class="release-group" data-release-group="${esc(g.key)}"><h4>${esc(g.label)}</h4><p>${esc(g.text)}</p></div>`).join('')}</div>
        ${v.notDone ? `<div class="release-notdone" data-release-notdone><h4>What this release does not do</h4><ul>${v.notDone.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
        ${v.items && v.items.length ? `<ul class="log-list">${v.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>` : ''}
      </article>`;
    }
    return `<article class="log-entry${i === 0 ? ' log-entry--current' : ''}">
        <div class="log-entry__head">
          <span class="log-version">v${esc(v.version)}</span>
          <span class="log-date">${esc(v.date)}</span>
          ${v.tag ? `<span class="tag">${esc(v.tag)}</span>` : ''}
          ${v.kind ? `<span class="tag tag--preview">${esc(v.kind)}</span>` : ''}
        </div>
        <h3>${esc(v.title)}</h3>
        <ul class="log-list">${v.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
      </article>`;
  }).join('\n      ')}
      <div class="site-log-note"><b>Site v4.10.0 · 2026-12-24.</b> Bot facts now match bot 2.48.0: commit 4a1c126, 45 live commands (28 read and 17 write), 45 of 45 command slots used, 1216 tests in 114 test files, 12 glyphs. The changelog is now real release notes: one section for 2.48.0 dated 2026-12-24, changes grouped as Added, Changed, Fixed and Security, one sentence each, written for a user of the bot, no commit hashes and no file names, plus a block What this release does not do with three short honest lines, and older versions in short sections below. New pages /limits and /de/limits list the known limits in short lines: PULSE cannot see time it did not observe (unknown is not idle), reads one Roblox account per person, never shows one person's numbers to another, and lists what waits on the owner (Roblox sign-in approval, Discord directory check, imprint details) as waiting. New pages /alerts and /de/alerts give the digest time 20:00 Berlin by default, quiet hours 23:00-08:00, the change-a-time and quiet-hours commands /alerts time and /alerts quiet, no @everyone ever, and the recovery line. The /demo page shows a labelled example digest card with its one-line recovery note. The FAQ adds When does the daily digest arrive? (35 answers each). The roadmap adds 2.48.0 live. The CSS and font links carry a ?v=4.10.0 token; HTML and /status.json keep max-age=0 with ETag. Screenshots live in screenshots/v4100. Thirty-ninth release of pulse-site. 83 pages in English and German, 82 sitemap URLs.</div>
      <div class="site-log-note"><b>Site v4.9.5 · 2026-12-24.</b> Bot facts now match bot 2.46.0: commit 7660f34, 45 live commands (28 read and 17 write), 45 of 45 command slots used with no free slot left, 1129 tests in 112 test files, 12 glyphs. Bot 2.46.0 adds the 30-day strip to /records without a new command: one character per day, oldest left and today right, ● played, ○ missed and ▒ unknown; a day PULSE did not see is drawn ▒ and never ○; a session of zero seconds still counts as played; the strip reads the same stored days, so nothing new watches anything. Under the strip sit the window line "30 days to 24 Dec" and the coverage line "Seen 27 of 30 days" / "Seen all 30 days" (DE "Nur 27 von 30 Tagen gesehen" / "Alle 30 Tage gesehen"). /badges adds German achievement names and short "Neu: ..." lines; piece 66 adds 45-character card line lint, folded radar rows, German recovery copy and one shared edit budget. New on /charts and /de/charts next to the unknown-day section: the section A month at a glance under the new #day-strip id shows the real 30-character example strip as text, a legend with three marks that differ in shape, the coverage line and the window line, with no new page. The FAQ adds one question: Why does a day show ▒? (34 answers each). The changelog adds 2.46.0 and this 4.9.5 entry, and the roadmap adds the 2.46.0 item live and names the next step: the radar and news writing upgrade, the first of nine ideas beyond. The CSS and font links carry a ?v=4.9.5 token; the cache header rule, the probe file and the unversioned JS and image links stay as 4.8.5 left them. HTML and /status.json keep max-age=0 with ETag, and the site check reads four cache headers. Screenshots live in screenshots/v495. Thirty-eighth release of pulse-site.</div>
      <div class="site-log-note"><b>Site v4.9.4 · 2026-12-23.</b> Bot facts now match bot 2.45.5: commit 27445a0, 45 live commands (28 read and 17 write), 45 of 45 command slots used with no free slot left, 1122 tests in 111 test files, 12 glyphs. Bot 2.45.5 adds the unknown day state without a new command: a day Roblox does not answer is marked unknown, never missed; an unknown stretch never breaks a run, never ends a streak and never lowers a best run; a day with any played read is played, a day with only unknown reads is drawn unknown with the block glyph ▒, not as a missed day; /status and /records show one short line only while the stretch ended inside 24 hours, "Roblox did not answer for 4 minutes", and from two hours "We could not see Roblox for 2 hours"; PULSE never says "Roblox is down"; /help adds "A day Roblox does not answer is marked unknown, and a run continues across it."; the records recovery copy is two short lines, "You played 2 days ago." and "A play today starts a new run." New on /charts and /de/charts: the section A day that is unknown keeps the same #unknown-day id and gives the three states, the block glyph ▒ and the no-blame rule in four short sentences plus one example line, with no new page. The FAQ adds one question: What happens when Roblox does not answer? (33 answers each). The privacy page names every outside service that receives data from the bot repo: Roblox, Discord, Bot-Hosting.net, NVIDIA, Google Gemini and the Pollinations keyless endpoint at text.pollinations.ai, each with what it receives and how long data is kept; the five retention numbers stay 24 months, 365 days, 30 days, 24 hours and 1 hour. The changelog adds 2.45.5 and this 4.9.4 entry, and the roadmap marks the unknown-day idea done and lists eight ideas beyond. The CSS and font links carry a ?v=4.9.4 token; the cache header rule, the probe file and the unversioned JS and image links stay as 4.8.5 left them. HTML and /status.json keep max-age=0 with ETag, and the site check reads four cache headers. Screenshots live in screenshots/v494. Thirty-seventh release of pulse-site.</div>
      <div class="site-log-note"><b>Site v4.9.3 · 2026-12-23.</b> Bot facts now match bot 2.45.4: commit 7341678, 45 live commands (28 read and 17 write), 45 of 45 command slots used with no free slot left, 1064 tests in 110 test files, 12 glyphs. Bot 2.45.4 adds /records (owner-only card with This week and All time views) and /badges (owner-only milestone badges) without new storage, a database or a dependency, and /collection prints one plain guard line: PULSE reads only the one account the owner controls and nothing else. The same guard line sits on /commands and /de/commands. New on /charts and /de/charts, under the folded card section, are two docs sections in English and German with plain rule cards and no images: What PULSE cannot know says Roblox publishes no machine-readable status feed, its status page is written by a person and its usual API paths answer 404, so PULSE can never say Roblox is down; it can only say what it saw itself, for example Roblox did not answer for 2 minutes; a stretch where our own checks failed is marked unknown, never as a missed day, and an unknown stretch never breaks a run; PULSE reports its own view, not Roblox's. A day that is unknown says three mark types now exist, played, missed and unknown; an unknown day is drawn differently and never counts as a missed day; one line says the next release adds this to the cards. The changelog adds 2.45.4 (records and badges cards, the guard line, 45 of 45 slots) and this 4.9.3 entry. The roadmap adds the new first idea: A day Roblox does not answer: unknown marks, quiet alerts. The FAQ adds one question: Why can PULSE not tell me that Roblox is down? The CSS and font links carry a ?v=4.9.3 token; the cache header rule, the probe file and the unversioned JS and image links stay as 4.8.5 left them. HTML and /status.json keep max-age=0 with ETag, and the site check reads four cache headers. Screenshots live in screenshots/v493. Thirty-sixth release of pulse-site.</div>
      <div class="site-log-note"><b>Site v4.9.2 · 2026-12-23.</b> Bot facts now match bot 2.45.3: commit e68776f, 44 live commands, 44 of 45 command slots used, 1050 tests in 109 test files, 12 glyphs. Radar facts: every 10 minutes, player floor 500, a round of about 0.4 s and about 152 KB. Bot 2.45.3 makes a board wait and move only when it must, and the site says so on /charts and /de/charts in two new docs sections under the board-life one, Why a board waits and A card that folds: Discord slows edits on messages older than one hour and answers \"try again later\"; PULSE waits once, tries the same board again, and only posts a new board if it is refused twice in the same hour; if it is refused three times, it stays quiet until the hour is over; the radar card shows five rows, the rest sit behind a closed \"All N rows\" line, a long game name is cut at 60 characters, and if rows are left out the card says how many. Each new section has three rule cards and no images. The changelog adds 2.45.3 (board waits and a board that moves only when it must, radar card fold-out) and this 4.9.2 entry. The roadmap marks the fold-out done and names the next step: the profile card with a small face and folded numbers. The FAQ adds one question: Why do I not see all games in the radar card? The CSS and font links carry a ?v=4.9.2 token; the cache header rule, the probe file and the unversioned JS and image links stay as 4.8.5 left them. HTML and /status.json keep max-age=0 with ETag, and the site check reads four cache headers. Screenshots live in screenshots/v492. Thirty-fifth release of pulse-site.</div>\n      <div class="site-log-note"><b>Site v4.9.1 · 2026-12-23.</b> Bot facts now match bot 2.45.2: commit 1f1fc8f, 44 live commands, 44 of 45 command slots used, 1021 tests in 107 test files, 12 glyphs. Radar facts: every 10 minutes, player floor 500, a round of about 0.4 s and about 152 KB. Bot 2.45.2 keeps long-lived boards alive, and the site says so on /charts and /de/charts in a new docs section under the card-limits one, A board that outlives the hour: a board is edited only when something really changed, and if nothing changed PULSE sends nothing; if Discord refuses the edit because the message is old, PULSE posts a new board once and keeps the old one if it is older than 14 days; PULSE writes one line per boot to say how many of the day's 200 command creates it used, and it skips the whole set when the day is spent while the old commands keep working. The new section has three rule cards and no images, and one line in the same docs section says PULSE is read only on the owner's Roblox account. The changelog adds 2.45.2 (boards that stay alive, the numeric log guard removed, the boot command budget) and this 4.9.1 entry. The roadmap marks long-lived boards done and names the next step: a short \"all rows\" fold-out on the radar card instead of a long tail. The FAQ adds one question: Why does a board sometimes get a new message? The CSS and font links carry a ?v=4.9.1 token; the cache header rule, the probe file and the unversioned JS and image links stay as 4.8.5 left them. HTML and /status.json keep max-age=0 with ETag, and the site check reads four cache headers. Screenshots live in screenshots/v491. Thirty-fourth release of pulse-site.</div>\n      <div class="site-log-note"><b>Site v4.9.0 · 2026-12-23.</b> Bot facts now match bot 2.45.1: commit 5ea7920, 44 live commands, 44 of 45 command slots used, 996 tests in 104 test files, 12 glyphs. Radar facts: every 10 minutes, player floor 500, a round of about 0.4 s and about 152 KB. Bot 2.45.1 keeps cards inside their limits, and the site says so on /charts and /de/charts in a new docs section, How a card stays inside its limits: Discord counts all the words of a card together and caps it, so PULSE counts each card before it sends it; a card that is too long keeps its first lines and ends with one line that says how many lines were left out; a game name is cut at a word break and never mid-word; a card cannot carry more than 25 lines, and a board never takes more than that even if the room is left. The same docs pages state that the read time now sits at the bottom of the card, in the footer, not in the body. The changelog adds 2.45.1 (card text counting and trim line, button and id limit check, read time moved to the card footer) and this 4.9.0 entry. The roadmap marks the card-safety work as done and adds one line: the next bot piece keeps long-lived boards alive when Discord limits edits to old messages. The CSS and font links carry a ?v=4.9.0 token; the cache header rule, the probe file and the unversioned JS and image links stay as 4.8.5 left them. HTML and /status.json keep max-age=0 with ETag, and the site check reads four cache headers. Screenshots live in screenshots/v490. Thirty-third release of pulse-site.</div>\n      <div class="site-log-note"><b>Site v4.8.5 · 2026-12-23.</b> Bot facts now match bot 2.45.0: commit 8bc11aa, 44 live commands, 44 of 45 command slots used, 976 tests in 101 test files, 12 glyphs. Bot 2.45.0 adds the freshness line, and the site shows it on /charts and /de/charts as one small line above the first chart, with a labelled example: read 4 min ago · 5 of 5 lists shows the read time, never the build time; missing data says "no data yet" and never 0; data older than 20 minutes adds the word "stale" next to the line, as a word, never a fade or a lighter colour; a short round says "3 of 5 lists read" and the rest of the charts still draw; a missing point is a break in the line, never a zero. The page script computes the words from exported epoch seconds and an explicit time zone (Europe/Berlin). /charts and /de/charts also add a short freshness docs section and a labelled example card with a drawn dashed chart break. The CSS and font links carry a ?v=4.8.5 token, HTML and /status.json keep max-age=0 with ETag, and the site check reads four cache headers. Radar facts stay: every 10 minutes, 5 asks per round, player floor 500, quiet alerts and Movers this hour. Public game data only, no invented numbers and no images. Screenshots live in screenshots/v485. Thirty-second release of pulse-site.</div>\n      <div class="site-log-note"><b>Site v4.8.4 · 2026-12-23.</b> Bot facts now match bot 2.44.0: commit 1bfa340, 44 live commands, 44 of 45 command slots used, 966 tests in 101 test files, 12 glyphs. Bot 2.44.0 ships plain game names, and the site says so on /charts and /de/charts, in the changelog, on the roadmap, in the FAQ and in the command docs: cards and alerts show the clean game name; a bracket tag or emoji group moves to a small second line in the order it appeared, never inside the title; a title of 50 or more characters is cut at a word edge, never in the middle of a word or an emoji; a game that renames itself and keeps the same id stays the same game, with the core name kept, never an alert and never new, and one line of rename history kept; search, /game, /settings watch and the settings picker match both the raw name and the clean name, and suggestions fill in the clean name; the jump alert says the game was already listed and rose from X to Y players and never says "new". A labelled example block shows a bracket tag row and a rename case, with drawn glyphs on the dark red palette and no images. Radar facts stay: every 10 minutes, 5 asks per round, player floor 500 changeable with /radar shelves floor, quiet alerts and Movers this hour. Public game data only, no invented numbers and no images. Screenshots live in screenshots/v484. Thirty-first release of pulse-site.</div>\n      <div class="site-log-note"><b>Site v4.8.3 · 2026-12-23.</b> Bot facts now match bot 2.43.0: commit e5048f5, 44 live commands, 44 of 45 command slots used, 956 tests in 101 test files, 12 glyphs. Bot 2.43.0 makes radar alerts quiet, and the site says so on /charts and /de/charts, in the changelog, on the roadmap and in the FAQ. A radar alert fires only when a game is new (on no list in the last 24 hours), at or above the player floor (default 500, changeable with /radar shelves floor) and on two or more shelves; a listed game that rises more than 50% since the last read alerts as radar_jump. At most 3 radar alerts per guild per hour and 1 jump; the rest are held and appear in the digest as a count ("and 4 more new games"), and a held alert under the floor or gone from every list is dropped. A game on no shelf for 30 minutes leaves the board and is never announced; the 24-hour seen set stays, so a returning game is tagged "back on the list", not "new". /radar shelves (German /entdecken listen) gains a header line with read time, shelves back, rows, unique games and how many are on several lists, the strongest drawn mark for 3 or more shelves, and a Movers this hour block with up to 3 risers and 3 fallers with signed numbers or a too-old notice. One radar log line a day at 00:05 Berlin time, one radar churn line in /status, and one DM to the owner after a whole week with no new above-floor multi-shelf game. The charts radar from 2.42.0 and /privacy and /forget stay live. Public game data only, no example rows, no invented numbers and no images. Screenshots live in screenshots/v483. Thirtieth release of pulse-site.</div>\n      <div class="site-log-note"><b>Site v4.8.2 · 2026-12-23.</b> Bot facts were updated to the bot version live that day: 44 live commands, 44 of 45 command slots used, 12 glyphs. The /charts and /de/charts pages described the real charts radar: PULSE reads the five public Roblox shelves once at start and then every 10 minutes, merges games on several shelves and marks them as on several lists, marks ads and never counts them as rising, keeps games under 500 current players off the board and out of alerts (the owner can change that number), marks a game new on the radar when it was not on any list in the last 24 hours, keeps the last good list with its age when a shelf fails, shows a paused state after three failed rounds in a row, and notes that chart player numbers can differ from a live Roblox count on a game page. Public game data only, no example rows, no invented numbers and no images. Charts stays a small footer link, and both pages stay in the sitemap and IndexNow. /privacy and /forget stayed live. Screenshots live in screenshots/v482. Twenty-ninth release of pulse-site.</div>\n      <div class="site-log-note"><b>Site v4.8.1 · 2026-12-23.</b> Bot facts were updated to the bot version live that day: 44 live commands, 44 of 45 command slots used, 12 glyphs. The short /charts and /de/charts pages replaced the old example shelves with plain facts only: five public Roblox shelves, 5 asks per round every 10 minutes and never with a user's login, sponsored games marked as ads and never counted as rising, games under 500 current players left out of radar alerts, the last good list kept with its age on failure, and public game data with no player data. Those pages carry no fake numbers, no invented charts and no example data. Charts is a small link in the footer nav, and both pages stay in the sitemap and IndexNow. /privacy and /forget stayed live. Screenshots live in screenshots/v481. Twenty-eighth release of pulse-site.</div>\n      <div class="site-log-note"><b>Site v4.8.0 · 2026-12-23.</b> Waiting states now follow measured rules. Nothing under 300 ms shows a loader. The /status and /de/status refresh waits 350 ms before it shows a small reading line, keeps that line at least 300 ms, stops after 8 s and then shows a clear message with a Retry button while the old facts stay. A small as of line keeps the numbers honest, and no copy promises a loading time. The playground loading state is one spinner on one card, with no skeleton bar row. Every content image has one sentence of alt text in the page language and a visible text version beside the five listing images, the two profile share images, the two share card images and the sample game tile. Charts state their key numbers in text beside them: the trend card lists 18 play days, 7 zero days, 3 gaps and one peak on 7 Dec 2026; the heatmap card names the peak slot Saturday 20:00 with 54 min; the timeline, streak row, week strip and score gauge do the same. Icon-only heatmap buttons carry aria-label, and focus rings stay visible on dark at 390 px. Screenshots live in screenshots/v480. Twenty-seventh release of pulse-site.</div>\n      <div class="site-log-note"><b>Site v4.7.0 · 2026-12-23.</b> The site told the truth about the bot of that release: 44 live commands, 44 of 45 command slots used, 12 glyphs, 27 commands without a server. The privacy pages /privacy and /de/datenschutz are now real and honest: controller and host with log retention (Bot-Hosting.net, security logs 12 months, host IPs 90 days, edge proxy without access logs), five stored rows with purpose and exact retention (raw sessions 24 months, play rows 365 days, usage events 30 days, deletion tombstones 24 hours, exports 1 hour), what PULSE never sees, one plain legal-basis sentence per purpose, your rights and a separate Art. 21 (4) objection section. Plus the delete block: /forget in a DM, one confirm press, what it removes and what stays (only aggregate counts with no user id and the 24 hour tombstone). The five numbers live in scripts/retention.mjs and are checked against the page. The imprint clearly says the operator details are not yet filled in, and the build fails if a placeholder is ever shipped as real. /privacy and /forget are new commands and the old delete command is gone; 27 commands work without a server (26 read commands and /forget in the bot DM) and 17 write and staff commands stay server-only. The command explorer marks /forget Works in the bot DM. The speed gate now also covers /privacy, and screenshots/v470 shows the legal pages at 390 and 1280 px. Twenty-sixth release of pulse-site.</div>
      <div class="site-log-note"><b>Site v4.6.0 · 2026-12-23.</b> The site tells the truth about bot 2.38.0: 2.38.0, commit 7b39ad9, 44 live commands, 44 of 45 command slots used, 887 tests in 94 test files, 12 glyphs. New /dm and /de/dm pages, “PULSE in your DMs”, show what works without a server: 25 read commands work on your own Discord account, in the bot DM, in group DMs and in any server, with no admin and no invite. Answers are private, in your saved language, else English. The 19 write and staff commands stay server-only and answer one short line with the invite link when there is no server. The page has a two-step how-to (click the user link with integration_type=1 and scope applications.commands only, then type /today), all 25 read commands in four plain-word groups and one labelled example card at 390 px in dark glass with a red left bar and drawn glyphs. The command explorer marks every read command “Works in your DMs” and every write command “Server only”, and a build check fails if any command page claims DM support for a write command. /help copy and tutorial step 2 add the user link line. A phone speed gate in scripts/perf.mjs holds LCP 2.5 s, INP 200 ms and CLS 0.1 at 390 px on /, /dm, /friends and /commands; only transform and opacity animate; no long task over 50 ms from our own scripts. Twenty-fifth release of pulse-site.</div>\n      <div class="site-log-note"><b>Site v4.5.0 · 2026-12-23.</b> The site now shows the weekly friend board that is live in bot 2.37.0, and tells the truth about the bot: 2.37.0, 44 live commands, 44 of 45 command slots used, 878 tests in 93 test files, 12 glyphs. A new section on /friends and /de/friends, “The weekly friend board”, explains the three boards (play time, sessions, longest day), the marked own row with the gap to the row above, up to 5 rows above and 5 below you and then the full board, the Monday 00:00 Berlin start with the reset time on the card, and who appears: only friends who accepted and allow stats sharing. Blocked, pending and non-sharing friends leave no row and no count. Durations show at most two parts; elapsed time rounds down and remaining time rounds up. One labelled example board card sits at 390 px in English and German, next to a short “Why a board, not a list” block. Twenty-fourth release of pulse-site.</div>
      <div class="site-log-note"><b>Site v4.4.0 · 2026-12-23.</b> The site told the truth about bot 2.36.0. All facts came from one place: bot 2.36.0, 44 live commands, 44 of 45 command slots used, 868 tests in 93 test files. /records was listed as a view, and /today, /stats, /achievements, /goals, /streak and /pulse show a compact records block with a See all records button: best day, days in a row, best week, a 12 month best, and a new mark for 7 days. Picture cards are gone: every card example is now a text card with a dark panel, a thin red left bar, a small drawn glyph before the heading, label and value rows, and one footer line with the source and the Berlin time. A new “Cards at 390 px” section on /features and /de/features shows eight examples at phone width, with two inner columns per row, never one and never three. Twenty-third release of pulse-site.</div>
      <div class="site-log-note"><b>Site v4.3.1 · 2026-12-22.</b> The red and black colours are the same, and the text is now easy to read on a phone. Twenty-second release of pulse-site, for bot 2.32.0 / 44 commands. Headings are near-white in the dark theme, red is only a small accent, and no glow or text shadow sits behind letters. The hero wash is gone, secondary text keeps 4.5:1, version pills are readable again, and every heading and red label was checked for contrast at 390 px in dark and light.</div>
      <div class="site-log-note"><b>Site v4.3.0 · 2026-12-22.</b> The site is now red and black, with the same small drawn symbols as the bot. Twenty-first release of pulse-site, for bot 2.32.0 / 44 commands. The palette is ink, primary red, deep red, bright red, grey, text and secondary text; one theme file holds every colour and the old four accent colours are gone. The twelve PULSE glyphs (Beat, Gate, Arc, Rhythm, Peak, Stamp, Shelf, Radar, Trio, Dusk, Seal, Break) are drawn on a 24 px grid with a 2 px stroke and round ends, and sit beside every section heading, stat tile, day card, tutorial step, compare label and empty state, each with its word. Facts move to bot 2.32.0: 876 tests and 44 of 45 command slots used.</div>\n      <div class="site-log-note"><b>Site v4.2.0 · 2026-12-22.</b> Twentieth release of pulse-site, for bot 2.31.0 / 44 commands. Facts now match PULSE 2.31.0: 866 tests and onward changelog lines for 2.29.0, 2.30.0 and 2.31.0, while /pacts says a pact card can sit in its own private thread, stays in the channel when the server allows no threads, and is never hidden from server staff. The honest-permissions block shows six small permissions only (117824), never Administrator. The site works in iPhone Safari: first screen 100svh with 100vh above, 100lvh background, 100dvh shell, no fixed element inside a filtered or transformed ancestor, no header backdrop blur, safe-area padding on the back-to-top pill and header, no SVG displacement refraction, and a glass-off mode with no layout shift. WCAG 2.2 AA: compare slider keeps drag and arrow keys plus a pair of step buttons, scroll padding matches the header, 24 px targets and 44 px on tutorial and hero buttons, help link in the same place on every page, no repeated question, no field blocks paste, a 2 px focus ring at 3:1 never clipped, a keyboard-only walk of every page, and a visible skip link. A new phone check runs at 402x874 as its own size with glass-off, keyboard walk and 402 screenshots, and the release checklist names 2.4.11, 2.5.7, 2.5.8 and 3.2.6.</div>\n      <div class="site-log-note"><b>Site v4.1.0 · 2026-12-22.</b> Nineteenth release of pulse-site, a design pass on top of the redesign for bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} commands. Readable smooth glass: one glass layer per stack, blur 12 px or less, solid ink behind text and long lists, labels on glass at 4.5:1 or more against the brightest backdrop, reduced transparency and more contrast switch glass to solid, and a light theme with its own glass tints next to the dark one. New: a live glass hero stage with a sample HUB card that tilts to the pointer (device tilt only when permission is already granted) and one aqua pulse line that draws in once; a “How PULSE sees your day” strip of three example cards that fill on scroll; a Start, Stop, Rate and Done demo in tutorial step 6 with one Reset demo and no bot call; Skip always visible and Escape to close, focus moving in on each step and back to the page at the end, and one real invite action on step 8; a compare slider with a text alternative on /compare; per-page accents from aqua, violet, slate and amber with a glyph and a word; pointer edge glow off on touch and reduced motion; section headings that settle once; a thin progress bar on tutorial, features and changelog plus a back-to-top pill on phones; a Status dot that beats at the real 10 second poll rhythm read from status.json; a dark/light switch that keeps the glass look and remembers the choice; a next page card at the end of every page; a glass 404 with a map of four main pages; and the /game picture block folded into our own drawn sample tiles labelled example data. Every page footer says “Not affiliated with Roblox or Discord.” and the build fails on a Roblox CDN host or a Roblox logo file. Facts stay: bot ${CONFIG.botVersion}, ${BOT_FACTS.commands} commands, ${BOT_FACTS.tests} tests, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots, ${ALL_PAGE_COUNT} pages, 76 sitemap URLs.</div>\n      <div class="site-log-note"><b>Site v4.0.0 · 2026-12-22.</b> Eighteenth release of pulse-site, a full redesign for bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} commands. Organization: the top menu has five plain items (Home, Tutorial, Features, Safety, Status) plus one Add to Discord button; the footer has three short groups (Use it, Trust, About) with one line each and a Tutorial card; the home page has one overview grid where every live page is one tap away; every page ends with a Next step row. New /tutorial and /de/tutorial walk through eight steps with a progress line, Back and Next buttons, keyboard support, deep links like /tutorial#step-3 and one drawn example card per step, including the honesty lines and the least-permission invite. Tiny pages fold into parent pages: /first-minute goes to /tutorial#step-2, /different goes to /compare and the German twins too, all with 301 redirects. More liquid glass: thicker frosted layers with saturation, clear top light edge, inner shadow, soft coloured edge refraction that moves with pointer and scroll, softer shadows, a slower live background with drifting colour fields, caustic shimmer and parallax, paused when the tab is hidden and a still frame under reduced motion and save-data. All ${PAGES.length + DE_PAGES.length} built pages (${PAGES.filter((p) => !p.noindex).length + DE_PAGES.length} in the sitemap) in English and German, ${PAGES.length + DE_PAGES.length} OG images and a Home HTML+CSS+JS budget under 200 KB gzip. Bot facts stay ${BOT_FACTS.version}, ${BOT_FACTS.commands} commands, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots and ${BOT_FACTS.tests} tests. The trust pages and the honesty line stay. Every mock uses fixed example data and says so.</div>\n      <div class="site-log-note"><b>Site v3.7.0 · 2026-12-22.</b> Seventeenth release of pulse-site, for bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} commands. Adds /pacts and /de/pacts in the glass look: what a play pact is, an example card with the four lines and two drawn buttons, a second state where one side is not tracking, a why-only-flags block and the stored-data sentence. Links sit on the hub, the features page and the footer. Search engines get an IndexNow key file at the root, per-page build times in sitemap.xml without changefreq or priority and a robots.txt check. Bot facts move to 2.28.0, 839 tests, 44 of 45 slots; 79 pages in English and German and 79 OG images. No old sitemap ping URLs. The heartbeat world, the trust pages and the honesty line stay. Every mock uses fixed example data and says so.</div>\n      <div class="site-log-note"><b>Site v3.6.0 · 2026-12-22.</b> Sixteenth release of pulse-site, for bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} commands. Adds the Pictures and Servers blocks on /game and /de/game in English and German: three drawn example pictures in a glass picture frame with alt text like "Crossroads, picture 1 of 7", the line "Showing 3 of 7 pictures" and a note that pictures come from Roblox, plus example server rows sorted fullest first with players, fps and ping, the header "Fullest first · as of 14:22 · 3 servers", the line that ping is lower is better, and two edge cards for one server and no public servers. Every value is marked as example data. Bot facts move to ${BOT_FACTS.version}, ${BOT_FACTS.commands} commands, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots and ${BOT_FACTS.tests} tests from site.config.json; the changelog top entry is 2.26.0 and all 77 OG images are rebuilt with the 22 Dec 2026 date. No new pages. The heartbeat world, the trust pages and the honesty line stay. Every mock uses fixed example data and says so.</div>\n      <div class="site-log-note"><b>Site v3.5.0 · 2026-12-22.</b> Fifteenth release of pulse-site, for bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} commands. Upgrades every page with thick liquid glass (layered blur with saturation, bright top edge, inner glow, dark bottom edge, layered floating shadow and pointer specular), a deeper live scene (slow parallax light layers, drifting beam and scroll colour shift), smoother motion (one shared easing for reveals and pointer light, one motion path per element, spring lift, clear press state and soft glass ripple, numbers and bars that run once), reduced motion and low power support, and a scroll frame-time check in the site checks. All facts stay: ${BOT_FACTS.version}, ${BOT_FACTS.commands} commands, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots and ${BOT_FACTS.tests} tests; ${ALL_PAGE_COUNT} pages in English and German, the heartbeat world, the trust pages and the honesty line stay. Every mock uses fixed example data and says so.</div>\n      <div class="site-log-note"><b>Site v3.4.0 · 2026-12-22.</b> Fourteenth release of pulse-site, for bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} commands. Adds the "If the name is close, not exact" block on /game and /de/game (history first, exact name, then Roblox search; up to 5 close games to pick from; sponsored games marked), a new FAQ entry in English and German and changelog top entry 2.23.0: Game search. Bot facts move to ${BOT_FACTS.version}, ${BOT_FACTS.commands} commands, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots and ${BOT_FACTS.tests} tests from site.config.json; all 77 OG images are rebuilt with the 22 Dec 2026 date. The heartbeat world, the trust pages and the honesty line stay. Every mock uses fixed example data and says so.</div>\n      <div class="site-log-note"><b>Site v3.3.1 · 2026-12-22.</b> Thirteenth release of pulse-site, for bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} commands. Adds the /charts example page in English and German: the five Roblox chart shelves the bot reads (Up and coming, Top revisited, Fun with friends, Top playing now, Top trending), six labelled example rows per shelf with game name, players now, visits as counts, up vote share from 20 votes up and visible Sponsored tags, a global-not-personal note and links both ways to /game. Bot facts move to ${BOT_FACTS.version}, ${BOT_FACTS.commands} commands, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots and ${BOT_FACTS.tests} tests from site.config.json; bot 2.22.0 adds the radar reading Roblox's own charts, and every OG image is rebuilt with the 22 Dec 2026 date. The heartbeat world, the trust pages and the honesty line stay. Every mock uses fixed example data and says so.</div>\n      <div class="site-log-note"><b>Site v3.3.0 · 2026-12-22.</b> Twelfth release of pulse-site, for bot 2.21.0 / 43 commands. Adds the /game example page in English and German (Crossroads, 512 × 512 icon with real alt text, public facts, vote share from 20 up, labelled example history, Jump in) and a short what changed strip on the home page with three real changes: the new game page, the German command list and the fixed visit line. Bot facts moved to 2.21.0, 43 commands, 43 of 45 command slots and 682 tests from site.config.json; the site version and command count now fail the build and check on any drift from that single facts file. The heartbeat world, the trust pages and the honesty line stay. Every mock uses fixed example data and says so.</div>\n      <div class="site-log-note"><b>Site v3.2.1 · 2026-12-21.</b> Stability pass on site 3.2.0, for bot 2.6.0 at that time. Both fonts are preloaded and never swap after first paint, so late fonts do not move text. The beat row keeps its space, images and media boxes keep fixed size, and motion stays on transform and opacity. The sticky header paints no backdrop blur, and long links, headings and grid cells wrap inside 320 px instead of clipping. No new pages, no new features, no design changes. Bot facts stayed at 2.6.0 at that time: 33 of 35 command slots used and 502 tests, no trackers.</div>
      <div class="site-log-note"><b>Site v3.2 · 2026-12-21.</b> Tenth release of pulse-site, for bot 2.6.0: the PULSE world gets its pages. Site 3.2.0 keeps the 3.1.0 heartbeat world exactly (warm obsidian, bone text, crimson light, glass heart, beat clock, tiers, speed numbers) and adds seven pages in English and German: Hub, Portal, Friends, Quests, Passport, Search and Creator. The HUB is a phone-width HTML/CSS card with example data; Jump in opens a Roblox start link and never joins a game; friends never see your play time; quests have no leaderboards, no buying and no nagging; /pause streak stops the counter with nothing lost. The home hero adds the Hub next to Add to server in the same bold style, new command cards are added, and nav and footer list the seven pages in the same order in both languages. Every fact, all ${ALL_PAGE_COUNT} pages, both languages, the trust pages (imprint, datenschutz, terms, accessibility, what PULSE never does) and the honesty line stay; bot facts at that release were 2.6.0 with 33 of 35 command slots used and 502 tests, no trackers. Every mock uses fixed example data and says so.</div>
      <div class="site-log-note"><b>Earlier: Site v3.1 · 2026-12-21.</b> Ninth release of pulse-site, for bot 2.4.0: the living heartbeat world. Site 3.1.0 replaced the blue glass look with warm obsidian and a realistic glass heart: one full-screen canvas and one clock at 900 ms resting that slows to 1400 ms in quiet sections and empty states, a remembered beat switch, kinetic headlines, spring card tilt, view transitions, depth parallax and numbers that count up when they enter. All facts, the trust pages and the honesty line stayed.</div>
    </div>
    <p class="small muted mt-16">Want the details of each command change? <a href="/commands">Search the live command explorer</a> or read the <a href="/roadmap">roadmap</a> for what is next.</p>
  </div>
</section>

${cta()}
`;
  return layout(meta, { body, activeKey: 'changelog' });
}

/* ---------------------------------------------------------------- */
/* FAQ                                                               */
/* ---------------------------------------------------------------- */
function faqPage() {
  const meta = pageMeta('faq');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  const body = `
${pageHero({
    eyebrow: 'Questions, answered', title: 'Straight answers, no fine print.',
    lead: `${FAQS.length} short answers about safety, the cookie, zero play time, data storage, friends privacy, the real invite link, this site's privacy and what is new in PULSE ${CONFIG.botVersion}. Every answer matches the bot docs and version ${CONFIG.botVersion}.`,
    crumbs: crumbs([['Home', '/'], ['FAQ', '/faq']]),
    extra: `<div class="tag-row"><span class="tag">${FAQS.length} answers</span><span class="tag tag--ghost">Current bot ${CONFIG.botVersion}</span><span class="tag tag--ghost">Last checked against bot docs: 2026-12-24</span></div>`,
  })}
<section class="section section--tight" aria-label="Frequently asked questions">
  <div class="wrap">
    <div class="faq-list">
      ${FAQS.map((f, i) => `<details class="faq-item" id="faq-${i + 1}"${i === 0 ? ' open' : ''}>
        <summary><span><span class="faq-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span> ${esc(f.q)}</span></summary>
        <div class="faq-item__body"><p>${esc(f.a)}</p></div>
      </details>`).join('\n      ')}
    </div>
    <div class="contact-box mt-24">
      <div><span class="eyebrow">Not covered?</span><p class="mt-8">Open an issue on the public site repo and say which answer is unclear. No email list, no chat widget, no tracking.</p></div>
      <div class="btn-row"><a class="btn btn--primary btn--sm" href="${att(CONFIG.issuesUrl)}" target="_blank" rel="noopener">Open an issue <span class="arr" aria-hidden="true">↗</span></a><a class="btn btn--ghost btn--sm" href="/about">About PULSE</a></div>
    </div>
    <p class="small muted mt-16">Still deciding? <a href="/compare">Compare PULSE with a password-based tracker</a>, <a href="/friends">read how friends work</a> or <a href="/my-data">open privacy and my data</a>.</p>
  </div>
</section>

${cta()}
`;
  return layout(meta, { body, activeKey: 'faq', jsonLd });
}

/* ---------------------------------------------------------------- */
/* ABOUT                                                             */
/* ---------------------------------------------------------------- */
function aboutPage() {
  const meta = pageMeta('about');
  const body = `
${pageHero({
    eyebrow: 'About PULSE', title: 'Built by one developer. Shared in the open.',
    lead: 'PULSE is a private read-only Roblox tracker for Discord, built by sleepy-classic. No fake team page, no stock photos, no invented testimonials and no user counts.',
    crumbs: crumbs([['Home', '/'], ['About', '/about']]),
    extra: `<div class="tag-row"><span class="tag">Builder: sleepy-classic</span><span class="tag tag--ghost">No trackers on this site</span><span class="tag tag--ghost">No emoji</span><span class="tag tag--ghost">Example data labelled</span></div>`,
  })}
<section class="section section--tight">
  <div class="wrap">
    <div class="two-col">
      <article class="info-card prose">
        <span class="eyebrow">Why PULSE exists</span>
        <h2>Roblox stats without handing over a password.</h2>
        <p>Some Roblox trackers ask for a Roblox password or offer actions that can get an account into trouble. PULSE takes the other path. It reads, it never acts, and it shows the result as a clean card that reads clearly on a phone.</p>
        <p>The bot began as a private tracker for one owner. Version ${CONFIG.botVersion} adds a daily digest at 20:00 Berlin by default, quiet hours 23:00-08:00, at most one digest a day, and it never pings anyone; if PULSE was down, the next card says in one short line that the time is unknown and never blames Roblox; the 30-day strip has a legend and readable marks in every mode; and the build tests itself the same way the server runs. Version ${CONFIG.botVersion} lets 28 commands work without a server: 27 read commands in your own DMs, your group DMs and any server, plus /forget in the bot DM; answers are private and use your saved language, else English. The other 17 write and staff commands stay server-only. Earlier, /friends opened on a weekly friend board: play time, sessions and longest day, with your own marked row and the gap to the row above, up to 5 rows above and 5 below you, a week that starts Monday 00:00 Berlin time, and only friends who accepted and allow stats sharing. Blocked, pending and non-sharing friends leave no row and no count. The /records owner-only card with This week and All time views, the /badges owner-only card and the compact records block with a See all records button stay live, and /collection prints one plain guard line: PULSE reads only the one account the owner controls and nothing else. Bot version ${CONFIG.botVersion} is live for members of the bot's Discord server with ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slash command slots used (${BOT_FACTS.commands} commands), ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files, ${BOT_FACTS.glyphs} drawn glyphs and Pulse Glass 2 cards: the PULSE profile card with a real Roblox headshot and two Share PNGs at 112 KB and 183 KB, /collection, approved friends, nine history views, /mydata and /demo with clearly labelled example data. Version 2.28.0 added the play pact: a two-person card where both people press join, and the card shares flags only. Either side can leave and the card deletes for both. Version 2.26.0 added pictures and servers on /game: game pictures from Roblox in a glass frame, each with its own alt text, and public servers sorted fullest first with players, fps and ping, where lower ping is better. Version 2.23.0 added game search: /game finds a game even when the name is close, through Roblox's own search, with up to 5 close games to pick from and Sponsored tags on sponsored rows. 2.22.0 added /charts: the radar now reads Roblox's own charts. 2.21.0 added the German command list for every command, 2.20.3 fixed the /game visit line, 2.20.0 added /game, and 2.6.0 added Jump in links, /search player, the owner's own status card and privacy mode, on top of streak freezes, first-time cards, the Monday week card, /foryou and the pattern card from 2.5.0. 2.4.0 put German next to English with one saved language per member in /settings, added /alerts streak on|off, /profile settings and /profile share, readable cards with one-line text fallbacks and the one welcome card on join with two buttons, Try it and Setup. Nothing else is posted on join.</p>
        <p>There are no fake claims on this site: no invented user numbers, no made-up reviews, no real account data. Every demo uses fixed example data and says so.</p>
      </article>
      <div class="stack" style="gap:14px">
        <div class="big-callout">
          <p>“If a feature needs a write call, it does not ship.”</p>
          <cite>PULSE design rule</cite>
        </div>
        <div class="info-card">
          <h3>What you can check</h3>
          <ul class="clean-list clean-list--arrow mt-8">
            <li><a href="/score">The Pulse Score calculator</a> uses the real function, line by line.</li>
            <li><a href="/commands">The command explorer</a> lists all ${BOT_FACTS.commands} live commands from bot ${CONFIG.botVersion}.</li>
            <li><a href="/changelog">The changelog</a> lists real bot versions.</li>
            <li><a href="/status">The status page</a> reads a plain status.json file.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--deep" id="site" aria-labelledby="site-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">How this site is made</span><h2 id="site-title">Four rules shaped every page.</h2></div>
      <div class="section-head__more"><p class="lead">The site follows the PULSE craft rules: one living heartbeat rhythm, one glass heart built as a shader, one warm hue family and one smoked glass base keep it one product.</p></div>
    </div>
    <div class="grid grid--4 reveal-group">
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">›</span><h3 class="mt-12">Static and fast</h3><p>A zero-dependency Node build script writes plain HTML from shared data. One CSS file is concatenated from partials. JavaScript is small, local and progressive: every page still reads without it.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▦</span><h3 class="mt-12">One hue family</h3><p>Warm obsidian and one signal red accent. Every surface, from the glass heart and live canvas to cards, tables and the footer, stays inside the same warm tokens.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><h3 class="mt-12">Quiet by default</h3><p>No external fonts, no CDN, no analytics, no cookies, no trackers. Familjen Grotesk and Anybody are local WOFF2 files. Drawn text symbols replace emoji everywhere, including images.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">✓</span><h3 class="mt-12">Example data, labelled</h3><p>Card screenshots and OG images are local WebP files of the site's own HTML/CSS mocks. The bot repo's real previews are not used anywhere because they contain a real account.</p></article>
    </div>
    <div class="two-col mt-16">
      <div class="info-card">
        <h3>One world, tied together</h3>
        <p>A live glass heart in a fragment shader, one beat clock at 900 ms resting that slows to 1400 ms in quiet sections, kinetic headline words, spring card tilt, scroll-driven parallax and a single full-screen canvas. Every page and every language uses the same warm tokens, the same two local fonts and the same rhythm.</p>
      </div>
      <div class="info-card">
        <h3>17 craft rules</h3>
        <p>Meta tags and an OG image on every page, canonical links, sitemap and robots, a real 404 status, single-line buttons, slashed zeros in code, a visible focus ring, 4.5:1 contrast, no sideways scroll at 320, 390 or 1280, svh full screens, transform-only motion, a still frame under reduced motion, warm-tinted shadows, hanging quote marks and fewer alignment lines.</p>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="contact-title">
  <div class="wrap">
    <div class="contact-box">
      <div>
        <span class="eyebrow">Contact</span>
        <h2 id="contact-title" class="mt-8" style="font-size:clamp(1.5rem,3vw,2rem)">Found a bug, a typo or a wrong claim?</h2>
        <p class="mt-8">Open an issue on the public site repo. The site files live in <span class="mono">sleepy-classic/pulse-site</span>. The bot repo stays private for now because it holds the owner's real account ID and config.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn--primary btn--sm" href="${att(CONFIG.issuesUrl)}" target="_blank" rel="noopener">Open an issue <span class="arr" aria-hidden="true">↗</span></a>
        <a class="btn btn--ghost btn--sm" href="${att(CONFIG.githubRepo)}" target="_blank" rel="noopener">View site repo <span class="arr" aria-hidden="true">↗</span></a>
      </div>
    </div>
    <p class="small muted mt-12">No support email is published yet. Issues are the honest, open channel. Accounts live inside Discord only; this website has no login.</p>
  </div>
</section>

${cta()}
`;
  return layout(meta, { body, activeKey: 'about' });
}

/* ---------------------------------------------------------------- */
/* STATUS                                                            */
/* ---------------------------------------------------------------- */
function statusPage() {
  const meta = pageMeta('status');
  const body = `
${pageHero({
    eyebrow: 'Release status', title: 'Release facts from one small file.',
    lead: 'This page shows the current bot and site facts, then loads /status.json when JavaScript is on. If the fetch fails, the facts above stay and a short line says what to do next, with a Retry button. No fake live ping, no invented uptime percentage.',
    crumbs: crumbs([['Home', '/'], ['Status', '/status']]),
    extra: `<div class="tag-row"><span class="tag">Static status</span><span class="tag tag--ghost">Updated with each release</span><span class="tag tag--ghost">No uptime claims</span></div>`,
  })}
<section class="section section--tight" aria-label="Current status">
  <div class="wrap wrap--narrow" data-status-root>
    <div class="status-card">
      <div class="status-top">
        <div><span class="eyebrow">PULSE · current release</span><h2 style="font-size:clamp(1.8rem,4vw,2.5rem);margin-top:8px">Version ${CONFIG.botVersion} is live.</h2></div>
        <span class="status-state"><span class="status-dot status-dot--beat" aria-hidden="true"></span><span class="status-live">live</span><span class="status-cadence" data-status-beat data-poll-seconds="10">every 10 s</span><span data-status="statusLabel">Live in private mode</span></span>
      </div>
      <div class="status-grid">
        <div class="status-kv"><span>Bot version</span><b data-status="botVersion">${CONFIG.botVersion}</b><small>Pulse Glass 2 · ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slash command slots used · ${BOT_FACTS.commands} commands · ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files</small></div>
        <div class="status-kv"><span>Bot state</span><b data-status="botStateLabel">Private release</b><small>Live for members of the bot's Discord server; 28 commands also work without a server on your own Discord account; not listed publicly yet</small></div>
        <div class="status-kv"><span>Card system</span><b data-status="cardSystem">Pulse Glass 2</b><small>Five written states · at most four actions · window in words · 7-day and 28-day average together</small></div>
        <div class="status-kv"><span>Last release</span><b data-status="lastRelease">${CONFIG.botReleaseDate} · v${CONFIG.botVersion}</b><small>New: daily digest at 20:00 Berlin, missed-alert recovery, readable 30-day strip, build tests like the server · ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files · ${BOT_FACTS.glyphs} glyphs</small></div>
        <div class="status-kv"><span>Command slots</span><b data-status="next">${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} command slots used</b><small>No free slot left · under Discord's 100 · no 46th command offered</small></div>
        <div class="status-kv"><span>This site</span><b data-status="siteVersion">${SITE_VERSION} · static multi-page build</b><small>${ALL_PAGE_COUNT} pages in English and German · share PNGs 112 KB and 183 KB · no trackers, no real user data, local WebP images</small></div>
      </div>
      <div class="status-fresh">
        <span data-status-clock>Checked at build time.</span>
        <span class="status-wait" data-wait-indicator="status" role="status" hidden><span class="status-wait__dot" aria-hidden="true"></span>Reading /status.json for newer numbers.</span>
      </div>
      <p class="status-fail" data-status-fail role="alert" hidden><span data-status-fail-text>Could not load /status.json. The facts above are from the last build. Check your connection, then press Retry.</span><button type="button" class="btn btn--ghost btn--sm" data-status-retry>Retry</button></p>
      <p class="status-updated"><b>What this page does not do:</b> it does not ping Discord or Roblox and it holds no uptime percentage. <span data-status="note">A release updates status.json; nothing here claims a live connection.</span></p>
    </div>
    <div class="grid grid--3 mt-16">
      <article class="info-card"><h3>Static, not fake live</h3><p>The page loads /status.json with cache disabled and writes only known text fields. If the file is missing or broken, the facts above stay exactly as they are and a short message names the file, the next step and the Retry button.</p></article>
      <article class="info-card"><h3>Updated with a release</h3><p>status.json is edited as part of the release steps. That is why the page says “last release” and never shows a ticking clock or a fake “all systems operational” badge.</p></article>
      <article class="info-card"><h3>No invented numbers</h3><p>No uptime percent, no latency in milliseconds, no user count. If a number is not measured, this site does not print it. Check <a href="/changelog">the changelog</a> for real versions.</p></article>
    </div>
    <div class="method-line"><b>Read the file</b><span>Anyone can check the static status source at <a href="/status.json">/status.json</a> or copy the path below.</span></div>
    <div class="mt-12">${chips(['/status.json'])}</div>
  </div>
</section>

${cta()}
`;
  return layout(meta, { body, activeKey: 'status', scripts: ['pulse.js', 'demos.js'] });
}

/* ---------------------------------------------------------------- */
/* ROADMAP                                                           */
/* ---------------------------------------------------------------- */
const BEYOND_IDEAS = [
  ['Profile card: a small face, folded numbers', 'The profile card shows a small face and its numbers sit folded, so the card stays short at a glance.'],
  ['Streak at risk card', 'Shows only when a real counted session today would keep the streak alive. No guilt, no noise.'],
  ['Session recap', 'When a session ends: length, game and today’s total in one line.'],
  ['Back in the game note', 'A short note when a game returns after 60 or more days away.'],
  ['Weekly best comparisons', '“Your best 3 days this month” in one card, built from stored counted days.'],
  ['Per-game target', 'A target such as 12 h in one game: real, quiet and deletable.'],
  ['Quiet mode per member', 'Mute alerts for one member except the streak-at-risk card.'],
  ['Tracking-since anniversary', 'A birthday-free milestone for how long tracking has run.'],
];

function roadmapPage() {
  const meta = pageMeta('roadmap');
  const body = `
${pageHero({
    eyebrow: 'Roadmap', title: `Live in ${CONFIG.botVersion}. ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots used. Ideas beyond.`,
    lead: `Taken from the real bot CHANGELOG and the live ${CONFIG.botVersion} release. No delivery dates are promised. An item marked idea is an idea, not a commitment.`,
    crumbs: crumbs([['Home', '/'], ['Roadmap', '/roadmap']]),
    extra: `<div class="tag-row"><span class="tag">Live: ${CONFIG.botVersion}</span><span class="tag tag--ghost">${SLOT_TEXT_EN}</span><span class="tag tag--ghost">${BOT_FACTS.tests} tests</span><span class="tag tag--ghost">Ideas: not a promise</span></div>`,
  })}
<section class="section section--tight" aria-label="Roadmap lanes">
  <div class="wrap">
    <div class="roadmap-cols">
      <article class="roadmap-col roadmap-col--live">
        <div class="tag-row"><span class="tag">Live now · ${CONFIG.botVersion}</span></div>
        <h2>Live today</h2>
        <p>Working in the bot today for members of its Discord server, with 28 commands also on your own Discord account: 27 read commands and /forget in the bot DM.</p>
        <div class="roadmap-list">
          <div class="roadmap-item"><h3>2.48.0 · Daily digest, missed-alert recovery, readable 30-day strip and a build that tests itself</h3><p>A daily digest arrives once a day at 20:00 Berlin by default, with quiet hours 23:00-08:00, at most one digest a day, and it never pings anyone (no @everyone ever). Missed-alert recovery: if PULSE was down, the next card says in one short line that the time is unknown, and it never blames Roblox. The 30-day strip now has a legend and readable marks in every mode, so a missed day and an unknown day look different without colour. The build now tests itself the same way the server runs, so a release cannot go out with a red test run. Done. 45 of 45 slots used, 1216 tests in 114 test files, 12 glyphs; 45 commands (28 read and 17 write). No new command was added, and there is no free slot left.</p></div>
          <div class="roadmap-item"><h3>2.47.0 · Radar board news and one short AI line</h3><p>The radar board adds the three newest official Roblox news posts and one short AI line from radar numbers only, labelled as written by AI. Done. 45 of 45 slots used, 45 commands (28 read and 17 write). No new command was added.</p></div>
          <div class="roadmap-item"><h3>2.46.0 · 30-day strip in /records, German badges and piece 66</h3><p>/records now shows a 30-day strip under the current run: one character per day, oldest on the left and today on the right. ● is a played day, ○ a missed day and ▒ an unknown day; a day PULSE did not see is drawn ▒ and never ○. A session of zero seconds still counts as played. Under the strip sit the window line "30 days to 24 Dec" and the coverage line "Seen 27 of 30 days" or "Seen all 30 days" (DE "Nur 27 von 30 Tagen gesehen" / "Alle 30 Tage gesehen"). Nothing new watches anything: the strip reads the same stored days. /badges now shows German achievement names and short "Neu: ..." lines. Piece 66 adds 45-character card line lint, folded radar rows, German recovery copy and one shared edit budget. Done. 45 of 45 slots used, 1129 tests in 112 test files, 12 glyphs; 45 commands (28 read and 17 write). No new command was added, and there is no free slot left.</p></div>
                    <div class="roadmap-item"><h3>2.45.5 · Unknown days: a day Roblox does not answer is unknown, never missed</h3><p>A day Roblox does not answer is now a third state, unknown. An unknown stretch never breaks a run, never ends a streak and never lowers a best run. A day with any played read is played; a day with only unknown reads is drawn unknown with the block glyph ▒, not as a missed day. While the stretch ended inside the last 24 hours, /status and /records show one short line: "Roblox did not answer for 4 minutes", and from two hours "We could not see Roblox for 2 hours". PULSE never says "Roblox is down" because it does not know Roblox's status. /help adds: "A day Roblox does not answer is marked unknown, and a run continues across it." Recovery copy is two short lines: "You played 2 days ago." and "A play today starts a new run." Done. 45 of 45 slots used, 1122 tests in 111 test files, 12 glyphs; 45 commands (28 read and 17 write). No new command was added, and there is no free slot left.</p></div>
          <div class="roadmap-item"><h3>2.45.4 · Records and badges cards for the owner only: 45 of 45 slots used, no free slot left</h3><p>/records is an owner-only card with two views: This week and All time. It shows the current run as the largest text, seven Mon-Sun drawn-glyph marks (filled played, hollow missed, dotted today open), one flat line with best, total days and hours, the next mark from 1, 3, 7, 14, 30, 60, 100 and 365, and exactly two buttons that swap the view and edit nothing. /badges is an owner-only card with earned milestone badges and the next one greyed but readable. /collection gains one plain guard line: "PULSE reads only the one account the owner controls and nothing else." Both cards are built from the cached store only, with no Roblox call, and add no storage, database or dependency. Done. 45 of 45 slots used, 1064 tests in 110 test files, 12 glyphs; 45 commands (28 read and 17 write). There is no free slot left, and no 46th command is offered.</p></div>
          <div class="roadmap-item"><h3>2.45.3 · Board waits and radar card fold-out: a board moves only when it must, the radar card shows five rows behind an All N rows line</h3><p>Discord slows edits on messages older than one hour and answers "try again later". PULSE waits once, tries the same board again, and only posts a new board if it is refused twice in the same hour; if it is refused three times, it stays quiet until the hour is over. The radar card shows five rows; the rest sit behind a closed "All N rows" line. A long game name is cut at 60 characters, and if rows are left out the card says how many. Done. 44 of 45 slots used, 1050 tests in 109 test files, 12 glyphs. No new command was added.</p></div>
          <div class="roadmap-item"><h3>2.45.2 · Long-lived boards: edit only on change, one new board when the edit is refused, and a boot command budget</h3><p>A board is edited only when something really changed; if nothing changed, PULSE sends nothing. If Discord refuses the edit because the message is old, PULSE posts a new board once and keeps the old one if it is older than 14 days. PULSE writes one line per boot to say how many of the day's 200 command creates it used, and it skips the whole set when the day is spent; the old commands keep working. The numeric log guard is removed. PULSE is read only on the owner's Roblox account. Done. 44 of 45 slots used, 1021 tests in 107 test files, 12 glyphs. No new command was added.</p></div>\n          <div class="roadmap-item"><h3>2.45.1 · Card safety: text counting, trim line, button and id limit check, read time in the footer</h3><p>PULSE counts each card before it sends it. Discord counts all the words of a card together and caps it, so a card is measured first. A card that is too long keeps its first lines and ends with one line that says how many lines were left out. A game name is cut at a word break and never mid-word. A card cannot carry more than 25 lines, and a board never takes more than that even if the room is left. Buttons and ids pass their own limit check. The read time now sits at the bottom of the card, in the footer, not in the body. Done. 44 of 45 slots used, 996 tests in 104 test files, 12 glyphs. No new command was added.</p></div>\n          <div class="roadmap-item"><h3>2.45.0 · Freshness line: read time, stale word and chart breaks</h3><p>Every radar card, the charts card and the exported charts data carry one small freshness line from one stored field: read 4 min ago · 5 of 5 lists. It shows the time the data was read, never the draw time, with epoch seconds and an explicit time zone. Data older than 20 minutes adds the word "stale" next to the line, as a word, never a fade or a lighter colour. A short round says "3 of 5 lists read" and the rest of the charts still draw. A missing count says "no data yet" and never becomes 0. A missing point in a chart is a break in the line, dashed and marked "no data", never a zero bar or zero point. 44 of 45 slots used, 976 tests in 101 test files, 12 glyphs. No new command was added.</p></div>\n          <div class="roadmap-item"><h3>2.44.0 · Plain game names: clean titles, rename history and honest jump alerts</h3><p>Cards and alerts show the clean game name. A bracket tag or emoji group moves to a small second line, in the order it appeared, never inside the title. A title of 50 or more characters is cut at a word edge, never in the middle of a word or an emoji. When a game renames itself and keeps the same id, PULSE treats it as the same game: the core name stays, it is never an alert and never shows up as a new game, and one line of rename history is kept. Search, /game, /settings watch and the settings picker match both the raw name and the clean name, and suggestions fill in the clean name. The jump alert says the game was already listed and rose from X to Y players, and never says "new". 44 of 45 slots used, 966 tests in 101 test files, 12 glyphs. No new command was added.</p></div>\n          <div class="roadmap-item"><h3>2.43.0 · Radar alerts that do not spam: alert gate, hourly cap, back on the list, shelves view</h3><p>A radar alert fires only when a game is new (on no list in the last 24 hours), at or above the player floor (default 500, owner-changeable with /radar shelves floor) and on two or more shelves. A listed game that rises more than 50% since the last read alerts as radar_jump. At most 3 radar alerts per guild per hour and 1 jump; the rest are held and counted in the digest, and a held alert under the floor or gone from every list by digest time is dropped. A game on no shelf for 30 minutes leaves the board and is never announced; the 24-hour seen set stays, so a returning game is tagged "back on the list", not "new". /radar shelves (German /entdecken listen) shows a header line with read time, shelves back, rows, unique games and how many are on several lists, the strongest drawn mark for a game on 3 or more shelves, and a Movers this hour block with up to 3 risers and 3 fallers with signed numbers or a note that the previous read is too old. One radar log line a day at 00:05 Berlin time records unique, multi-shelf, gone and new; /status adds one radar churn line with per-shelf gained and lost; the owner gets one single DM after a whole week with no new above-floor multi-shelf game. 44 of 45 slots used, 956 tests in 101 test files, 12 glyphs. No new command was added.</p></div>\n          <div class="roadmap-item"><h3>2.42.0 · Charts radar: one board, merged lists, new marks and a paused state</h3><p>The charts radar now reads Roblox's five public chart shelves once at start and then every 10 minutes, with 5 asks per round and never a user's login. Top trending is the fastest rise in daily players this week, and Top playing now is by current players. A game on more than one shelf merges into one row and is marked as on several lists. Sponsored games are marked as ads and never count as rising. Games under 500 current players stay off the board and out of alerts; the owner can change that number. New on the radar means a game that was not on any list in the last 24 hours. When a shelf fails, the last good list stays with its age, and after three failed rounds in a row the radar shows a paused state. The board shows chart player numbers, while a game page may show a live count from Roblox that can differ. These lists are public game data; no player data is used. /privacy and /forget stay live: /privacy is a private read card with the exact retention times, and /forget deletes only your own data after one confirm press. 27 commands work without a server (26 read commands and /forget in the bot DM); 17 write and staff commands stay server-only. 44 of 45 slots used, 940 tests in 100 test files, 12 glyphs.</p></div>
          <div class="roadmap-item"><h3>2.38.0 · PULSE in your DMs: 25 read commands without a server</h3><p>25 read commands now work on your own Discord account: in the bot DM, in group DMs and in any server, with no admin and no invite. They answer privately, in your saved language, else English. The user link is the same app with integration_type=1 and scope applications.commands only. 19 write and staff commands stay server-only and answer one short line with the invite link when there is no server. /help adds an account line with the user link. 44 of 45 slots used, 887 tests in 94 test files, 12 glyphs. No new command was added.</p></div>\n          <div class="roadmap-item"><h3>2.37.0 · Weekly friend board: play time, sessions and longest day</h3><p>/friends opens on a weekly friend board, not a list of names. Three boards: play time, sessions and longest day. Your own row always shows, marked, with the gap to the row above; up to 5 rows above and 5 below you sit around it, then the full board. The week starts Monday 00:00 Berlin time and the card shows the reset time. Only friends who accepted and allow stats sharing appear; blocked, pending and non-sharing friends leave no row and no count. Durations show at most two parts; elapsed time rounds down and remaining time rounds up. 44 of 45 slots used, 878 tests in 93 test files, 12 glyphs. No new command was added.</p></div>
          <div class="roadmap-item"><h3>2.36.0 · Records view and a compact records block on seven cards</h3><p>/records is now a view: best day, days in a row, best week and a 12 month best, each with the date it was set; a new mark stays marked new for 7 days. /today, /stats, /achievements, /goals, /streak and /pulse show a compact records block with a See all records button. 44 of 45 slots used, 868 tests in 93 test files. No new command was added.</p></div>
          <div class="roadmap-item"><h3>${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slash command slots used</h3><p>${BOT_FACTS.commands} live commands: play, Pulse Glass 2, progress, stats, discover (/radar, /foryou, /game, /charts, /whatplay), privacy (/privacy), profile, HUB and friends, history, owner tools, help and /demo. All listed in the command explorer; 45 of 45 slots are used; there is no free slot left under Discord's 100.</p></div>
          <div class="roadmap-item"><h3>2.28.0 · Play pact: a two-person card, flags only</h3><p>Play pact: a two-person card. Two people both press join, and the card shows only flags: You both played on 3 days this week, and You both played {game} when both turned game sharing on. It never shows play time, one person's numbers or a leaderboard. Either side can leave and the card deletes for both; when one side is not tracking, the card says One side is not tracking, so this card waits. 44 of 45 slots used, 839 tests at this release.</p></div>
          <div class="roadmap-item"><h3>2.26.0 · Pictures and servers: /game shows both</h3><p>/game shows pictures of a game from Roblox in a glass picture frame, each with its own alt text, and lists public servers sorted fullest first with players, fps and ping. Ping means the delay to the server: lower is better. One server needs no pager, and with no public servers the card says No public servers right now. 44 of 45 slots used, 812 tests at that release.</p></div>
          <div class="roadmap-item"><h3>2.23.0 · Game search: /game finds a game even when the name is close</h3><p>/game finds a game by a close, partial or misspelled name through Roblox's own search: stored history first, then the exact name, then search. A close match shows up to 5 games to pick from, sponsored games are marked and /health shows search cache hits and misses. 44 of 45 slots used, 780 tests at that release.</p></div>
          <div class="roadmap-item"><h3>2.22.0 · Charts: the radar reads Roblox's own charts</h3><p>The radar now reads Roblox's own charts. /charts is the 44th command: five global shelves (Up and coming, Top revisited, Fun with friends, Top playing now, Top trending) with players now, visits as counts, up vote share from 20 votes up, Sponsored tags on sponsored rows that never count as earned trending. 44 of 45 slots used, 768 tests at that release.</p></div>
          <div class="roadmap-item"><h3>2.21.0 · German command list for all 43 commands</h3><p>All 43 commands, 38 subcommands, 63 options and 30 choices carry German names and descriptions, replies follow the reader locale, and a missing key falls back to English. No new command; the /game card stays the same.</p></div>
          <div class="roadmap-item"><h3>2.20.3 · Fixed /game visit line, real icon and real votes</h3><p>/game prints visits as counts (40.3M total visits, never minutes), shows the real game icon and shows up and down vote shares only from 20 votes up. Totals under 20 print no vote line.</p></div>
          <div class="roadmap-item"><h3>2.20.0 · /game is the 43rd command</h3><p>/game takes a game name, id or Roblox link and shows icon, creator, genre, playing now with a time, visits, max players per server, favourites, dates, votes from 20 up and owner history from the store. At most two Jump in buttons.</p></div>
          <div class="roadmap-item"><h3>2.6.0 · Jump in links, public player search, own status and privacy mode</h3><p>Jump in links open only roblox.com/games/start?placeId=<placeId> with no auto-join and no private servers. /search player shows public profile fields only and never another person's activity. /privacy mode on|off hides live activity behind Private per person, and your own status card shows the tracked owner's state with Jump in. 502 tests at that release.</p></div>
          <div class="roadmap-item"><h3>2.5.0 · streak freezes, first-time cards, Monday week card, /foryou and patterns</h3><p>Every 7th played day in a running streak earns one freeze, banked up to 2. First-time cards mark a game at 10 counted minutes and /alerts records on|off sends one private DM card per game. /alerts week on|off sends one private Monday card from 08:00 local. /foryou picks three games from trending sorts in your top played genres this month, from your own playtime only, with sponsored rows marked. /stats adds a pattern card. Tests at that release: 486.</p></div>
          <div class="roadmap-item"><h3>2.4.0 · German, streak warning and one share channel</h3><p>German next to English with one saved language per member in /settings (de-DE numbers, TT.MM.JJJJ dates, 24-hour time). /alerts streak on|off sends one nightly warning when a streak is at risk, at most once a day, off by default. /profile settings saves one share channel and /profile share posts there. Cards gain a one-line text fallback and attachment descriptions. On join PULSE posts exactly one welcome card with two buttons, Try it (primary) and Setup (secondary), then nothing else. listing.json shares the listing words and five images. 478 tests at that release.</p></div>
          <div class="roadmap-item"><h3>2.3.0 · /demo and tighter setup</h3><p>/demo shows example data before you link anything. New options: /pulse [view] [compact], /goals [game] [game_hours] [clear_game], /profile [share], /alerts on|off|time|test|quiet. One welcome message with two buttons (Try it, Setup), a three step setup ending in a real card, share PNGs at 112 KB and 183 KB.</p></div>
          <div class="roadmap-item"><h3>2.1.0 · faster and clearer</h3><p>A reply guard inside Discord's 3 second window, hard card budgets, five written card states, a five-event usage log and the weekly private DM “Your three numbers”.</p></div>
          <div class="roadmap-item"><h3>Profile and Share image</h3><p>Updated in 2.2.0: /profile is one card with a real Roblox headshot (420 × 420) and full-body avatar, a banner from level, streak and best hour, a badge strip (six glyphs plus “+N more”), seven numbers and a 60 character tagline. Share makes two PNGs only when pressed: 1200 × 630 and 1080 × 1350.</p></div>
          <div class="roadmap-item"><h3>/collection, /friends, /history, /mydata</h3><p>Member-made game categories, a five-part friends hub with compare and challenges, nine history views, and privacy switches, export and delete.</p></div>
          <div class="roadmap-item"><h3>Radar, alerts and weekly recap</h3><p>Live: /radar with four views, /alerts with two alert kinds and quiet hours 23:00–08:00 Berlin, and /recap preview.</p></div>
          <div class="roadmap-item"><h3>Pulse Glass 2 cards</h3><p>/pulse, /timeline, /heatmap, /records, /goals, /streak, /profile, /friends and /history on one shared glass container.</p></div>
          <div class="roadmap-item"><h3>Pulse Core engine</h3><p>Pulse Score 50/30/20, streaks, records, goals, 24 achievements and 26 profile milestones, built from stored counted sessions only.</p></div>
          <div class="roadmap-item"><h3>Read-only guard</h3><p>One allowlist, GET reads plus one fixed presence POST, encrypted cookie vault, never shown, logged or exported.</p></div>
        </div>
      </article>
      <article class="roadmap-col">
        <div class="tag-row"><span class="tag tag--ghost">Used · ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots</span></div>
        <h2>${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots used</h2>
        <p>PULSE ${CONFIG.botVersion} uses ${BOT_FACTS.slotsUsed} of its ${BOT_FACTS.slotsMax} slash command slots, still under Discord's 100. All ${BOT_FACTS.slotsMax} slots are used: there is no free slot left.</p>
        <div class="roadmap-list">
          <div class="roadmap-item"><h3>${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots used</h3><p>Every live command is listed in the explorer. All ${BOT_FACTS.slotsMax} slots are used. There is no free slot left, and no 46th command is offered.</p></div>
          <div class="roadmap-item"><h3>No date promised</h3><p>No free slot is left for a new command. When a change ships, the changelog and status.json change first.</p></div>
        </div>
        <p class="small muted mt-12">PULSE ${CONFIG.botVersion} adds no new AI calls and no predictions of future play.</p>
      </article>
      <article class="roadmap-col">
        <div class="tag-row"><span class="tag tag--ghost">Beyond ${CONFIG.botVersion} · ideas only</span></div>
        <h2>Ideas beyond ${CONFIG.botVersion}</h2>
        <p>Eight ideas from the idea bank that are not live. The first idea is the profile card with a small face and folded numbers. None is a promise.</p>
        <div class="roadmap-list">
          ${BEYOND_IDEAS.map(([title, text]) => `<div class="roadmap-item"><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`).join('\n          ')}
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section section--deep" id="ideas" aria-labelledby="ideas-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Beyond ${CONFIG.botVersion} · not a promise</span><h2 id="ideas-title">Bot ideas on the shelf.</h2></div>
      <div class="section-head__more"><p class="lead">Bot feature ideas beyond PULSE ${CONFIG.botVersion}. None is scheduled, none is live, and nothing here should be read as a delivery date.</p><span class="tag tag--ghost">Idea only · no date</span></div>
    </div>
    <div class="idea-grid reveal-group">
      ${BEYOND_IDEAS.map(([title, text], i) => `<article class="idea-card"><div class="idea-card__top"><span class="idea-card__num">${String(i + 1).padStart(2, '0')}</span><span class="tag tag--ghost">Idea</span></div><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join('\n      ')}
    </div>
    <p class="idea-note">${BEYOND_IDEAS.length} ideas listed. None are scheduled and none is live. Everything marked live above shipped in bot ${CONFIG.botVersion} or earlier. When a version ships, the changelog and status page change first.</p>
  </div>
</section>

${cta()}
`;
  return layout(meta, { body, activeKey: 'roadmap' });
}

/* ---------------------------------------------------------------- */
/* 404                                                               */
/* ---------------------------------------------------------------- */
function notFoundPage() {
  const meta = pageMeta('404');
  const body = `
<section class="notfound" aria-labelledby="nf-title">
  ${liveBg()}
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="notfound__card glass lg-glow">
      <div class="notfound__code" aria-hidden="true">4<span>0</span>4</div>
      <span class="eyebrow">Card not found</span>
      <h1 id="nf-title">This card is not in the deck.</h1>
      <p>The page moved, or the link has a typo. Nothing broke on your side. Try one of the four main pages below.</p>
      <div class="notfound__actions">
        <a class="btn btn--primary" href="/">Back to home <span class="arr" aria-hidden="true">→</span></a>
        <a class="btn btn--ghost" href="/tutorial">Start the tutorial</a>
      </div>
      <nav class="nf-map" aria-label="Main pages map" data-nf-map>
        <a class="nf-map__tile" href="/"><span class="nf-map__glyph" aria-hidden="true">●</span><b>Home</b><small>Start here</small></a>
        <a class="nf-map__tile" href="/tutorial"><span class="nf-map__glyph" aria-hidden="true">▸</span><b>Tutorial</b><small>Eight simple steps</small></a>
        <a class="nf-map__tile" href="/features"><span class="nf-map__glyph" aria-hidden="true">◆</span><b>Features</b><small>What PULSE does</small></a>
        <a class="nf-map__tile" href="/status"><span class="nf-map__glyph" aria-hidden="true">◈</span><b>Status</b><small>Release facts</small></a>
      </nav>
      <p class="small muted">Real HTTP 404 status. Every demo on this site is labelled example data.</p>
    </div>
  </div>
</section>
`;
  return layout(meta, { body, activeKey: '404', bodyClass: 'page-404' });
}

export { comparePage, setupPage, changelogPage, faqPage, aboutPage, statusPage, roadmapPage, notFoundPage };
