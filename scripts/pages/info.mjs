import { CONFIG, FAQS, CHANGELOG, PLANNED_COMMANDS, SITE_VERSION } from '../data.mjs';
import { esc, att, layout, pageMeta, pageHero, crumbs, inviteButton, inviteAskBlock, chip, chips, linkArrow, ctaSection, ctaSection as cta } from '../ui.mjs';

/* ---------------------------------------------------------------- */
/* COMPARE                                                           */
/* ---------------------------------------------------------------- */
const COMPARE_ROWS = [
  ['Roblox password', 'Never asked. Public Roblox data needs no sign-in.', 'Never asked. Sign-in uses Discord, not Roblox.', 'You hand your Roblox password to a third party.'],
  ['Cookie', 'Optional owner cookie for the one presence POST. Host secret. Never printed or logged.', 'Planned per-user session handling with clear scope.', 'Out of your hands once pasted. You cannot see how it is stored.'],
  ['Roblox actions', 'None. One allowlist, GET-only reads plus one fixed presence POST.', 'Same read-only guard.', 'Depends on the bot code. Access could reach far beyond reading.'],
  ['Who can use it', 'The owner in their own server and DMs. A private bot today.', 'Public multi-user release with a 16+ gate.', 'Whoever the bot owner lets in. Rules vary.'],
  ['AI answers', '/ask is private, sends compact tracked facts only and falls back to a plain data answer.', 'AI moves to per-user data with extra safety limits.', 'Depends on the bot. Your data may train or leave to unknown services.'],
  ['Your data', 'One local JSON state file with a lock. CSV export from /settings today.', '/mydata plans list, export and delete. Raw sessions capped at 12 months.', 'Often unclear where data lives or how to delete it.'],
  ['Friends', 'Not live in 0.11.0. Planned for 2.0 with approval from both people.', 'Approved friends, chosen stats only, private stays private.', 'Friend lists and messages could be exposed or used for adds.'],
  ['This website', 'Shows example data only. Never a real user\'s data and never a public "now playing" for another person.', 'Same rule: example data only.', 'Not a website; your data goes to the bot owner.'],
];

function comparePage() {
  const meta = pageMeta('compare');
  const body = `
${pageHero({
    eyebrow: 'Honest comparison', title: 'Read-only by design, not by promise alone.',
    lead: 'PULSE does one job: read Roblox data and show it clearly in Discord. Here is what that means next to a generic password-based tracker. No competitor is named, and no third-party product is measured.',
    crumbs: crumbs([['Home', '/'], ['Compare', '/compare']]),
    extra: `<div class="tag-row"><span class="tag">Column 1: live 0.11.0</span><span class="tag tag--preview">Column 2: 2.0 in build</span><span class="tag tag--ghost">Column 3: generic password-bot pattern</span></div>`,
  })}
<section class="section section--tight" aria-label="Comparison table">
  <div class="wrap">
    <div class="compare-grid">
      <article class="compare-col compare-col--pulse">
        <div class="compare-col__head"><span class="tag">Live today · 0.11.0</span><h2>PULSE today</h2><p>Private bot for the owner's server. 23 live slash commands.</p></div>
        ${COMPARE_ROWS.slice(0, 6).map((r) => `<div class="compare-row"><span class="compare-row__label">${esc(r[0])}</span><span class="compare-row__val">${esc(r[1])}</span></div>`).join('\n        ')}
        <div class="compare-row"><span class="compare-row__label">Friends</span><span class="compare-row__val">Not live yet. Planned for 2.0 and marked “in build” everywhere on this site.</span></div>
        <div class="compare-row"><span class="compare-row__label">This website</span><span class="compare-row__val">${esc(COMPARE_ROWS[7][1])}</span></div>
      </article>
      <article class="compare-col">
        <div class="compare-col__head"><span class="tag tag--preview">In build · PULSE 2.0</span><h2>PULSE 2.0 plan</h2><p>Not live in 0.11.0. These are documented plans, not promises of a date.</p></div>
        ${COMPARE_ROWS.slice(0, 6).map((r) => `<div class="compare-row"><span class="compare-row__label">${esc(r[0])}</span><span class="compare-row__val">${esc(r[2])}</span></div>`).join('\n        ')}
        <div class="compare-row"><span class="compare-row__label">Friends</span><span class="compare-row__val">${esc(COMPARE_ROWS[6][2])}</span></div>
        <div class="compare-row"><span class="compare-row__label">This website</span><span class="compare-row__val">${esc(COMPARE_ROWS[7][2])}</span></div>
      </article>
      <article class="compare-col compare-col--danger">
        <div class="compare-col__head"><span class="tag tag--ghost">Generic pattern</span><h2>A password-based tracker</h2><p>How that design generally works. This is not a claim about a specific product.</p></div>
        ${COMPARE_ROWS.slice(0, 6).map((r) => `<div class="compare-row"><span class="compare-row__label">${esc(r[0])}</span><span class="compare-row__val">${esc(r[3])}</span></div>`).join('\n        ')}
        <div class="compare-row"><span class="compare-row__label">Friends</span><span class="compare-row__val">${esc(COMPARE_ROWS[6][3])}</span></div>
        <div class="compare-row"><span class="compare-row__label">This website</span><span class="compare-row__val">${esc(COMPARE_ROWS[7][3])}</span></div>
      </article>
    </div>
    <p class="compare-foot">Third column note: a password-based bot needs your Roblox credentials or session cookie, so it could do far more than read. That is a design risk, not a claim that any named bot has done harm. PULSE's promise rests on one read-only allowlist in code, and every claim on this page is tied to a real bot version or a labelled plan.</p>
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
function privacyPage() {
  const meta = pageMeta('privacy');
  const body = `
${pageHero({
    eyebrow: 'Read-only promise', title: 'It reads. It never acts.',
    lead: 'PULSE reads public Roblox data and your own finished sessions, then turns them into Discord cards. It never buys, trades, joins games, sends Roblox messages or adds Roblox friends. This page lists what is stored and what never happens.',
    crumbs: crumbs([['Home', '/'], ['Privacy', '/privacy']]),
    extra: `<nav class="mini-toc" aria-label="On this page"><a href="#promise">The promise</a><a href="#stored">What is stored</a><a href="#site">This website</a><a href="#cookie">The cookie</a><a href="#alerts">Alerts and quiet hours</a><a href="#ai">AI answers</a><a href="#delete">Your controls</a></nav>`,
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
        <p class="small muted mt-8">The private /health card shows whether the cookie is Set or Not set. It never prints the value.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="stored" aria-labelledby="stored-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">What is stored</span><h2 id="stored-h">Small, local and written down.</h2></div>
      <div class="section-head__more"><p class="lead">Today PULSE is a single-owner bot. Everything lives in one state file on the bot host. The public 2.0 version adds per-user data controls.</p></div>
    </div>
    <div class="grid grid--3 reveal-group">
      <article class="info-card holo">
        <span class="tag">State file</span>
        <h3 class="mt-12">Sessions and totals</h3>
        <p>One local JSON state file with a lock. Raw sessions are kept for 12 months, capped at 40,000 rows. Daily totals stay after that so streaks, records and the heatmap keep their history.</p>
        <p class="small muted">Presence is polled every 60 seconds. A finished session of 2 minutes or more counts. A visit under 2 minutes is a quick look.</p>
      </article>
      <article class="info-card holo">
        <span class="tag">Cookie</span>
        <h3 class="mt-12">Presence only</h3>
        <p>The optional owner cookie is stored as a host secret. It is sent only on the one fixed presence POST that Roblox requires. It is redacted before logs or cards and never printed, not even in errors.</p>
        <p class="small muted">No Roblox password is ever requested. Public Roblox reads do not need a cookie.</p>
      </article>
      <article class="info-card holo">
        <span class="tag">Settings + history</span>
        <h3 class="mt-12">Your own controls</h3>
        <p>Alert settings, quiet hours, goals, watchlist and DM choices live in the same state file. A 3-second member cooldown limits how often members can ask for cards.</p>
        <p class="small muted">Presence polling runs every 60 seconds. There is no message-content logging or chat reading.</p>
      </article>
    </div>
  </div>
</section>

<section class="section section--tight anchor-section" id="site" aria-labelledby="site-privacy-h">
  <div class="wrap">
    <div class="info-card">
      <span class="eyebrow">On this website</span>
      <h2 id="site-privacy-h" class="mt-8">No real user data. No public “now playing”.</h2>
      <div class="grid grid--3 mt-16">
        <div><h3>Example data only</h3><p>Every card, demo, chart and screenshot on this site uses fixed example data with the example player ExamplePlayer. No real Roblox account appears anywhere on the site.</p></div>
        <div><h3>Never a public “now playing”</h3><p>The site never shows a public “now playing” status for another person. Live presence appears only on the owner's own private card inside Discord, and nowhere else.</p></div>
        <div><h3>Friends only, example data</h3><p>Profile and friend cards are samples for approved friends in the 2.0 plan. There is no live status on the site and nothing here reads your Roblox account.</p></div>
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
        <p>Roblox serves “playing now” presence only to a signed-in session. Public profile data needs no sign-in, but live play status does. So the owner can add their <b>own</b> account cookie as a host secret for that one read.</p>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Stored as a host environment secret, not in the repo.</li>
          <li>Sent only on the fixed presence POST to Roblox.</li>
          <li>Redacted before any log or card is written.</li>
          <li>/health shows only whether it is Set or Not set.</li>
        </ul>
        <p class="small muted mt-12">Never share a Roblox password with any bot, including this one. PULSE never asks for one.</p>
      </div>
      <div class="info-card">
        <span class="eyebrow">Without a cookie</span>
        <h2 class="mt-8">What still works</h2>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Public Roblox cards such as /trending, /news and /profile.</li>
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
          <div class="clock-strip__text"><b>23:00 – 08:00 Berlin</b><span>Normal alerts are held during quiet hours. Alerts start off. The daily digest defaults to 20:00 Berlin and is exempt if it lands inside quiet hours.</span></div>
        </div>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Every alert type starts off and is switched on in /alerts or /settings.</li>
          <li>Alerts go to the channel the owner picks in their own server, or by DM if chosen.</li>
          <li>Snooze, test alert and per-type switches sit in /settings.</li>
        </ul>
      </div>
      <div class="info-card">
        <span class="eyebrow">AI answers</span>
        <h2 class="mt-8">Facts in. Nothing secret out.</h2>
        <p>/ask sends compact facts about your tracked sessions: totals, active days, games, streaks and goals. It never sends the cookie, tokens, file paths or other members.</p>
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
      <span class="eyebrow">Your controls · today and 2.0</span>
      <h2 id="delete-h" class="mt-8">Export today. Delete with /mydata in 2.0.</h2>
      <p><b>Today (0.11.0):</b> PULSE is a private single-owner bot. The owner controls the one state file and can export session history as CSV from /settings; the file arrives as <span class="mono">lantern-sessions.csv</span>. To remove data today, the owner clears the state file on their own host.</p>
      <p><b>PULSE 2.0 plan (in build, not live):</b> per-user accounts with a 16+ gate, /mydata to list, export and delete your own data, approved friends with chosen stats, and wrapped recaps. None of these exist in 0.11.0 yet.</p>
      <p><b>This website:</b> no cookies, no analytics, no trackers, no external fonts and no contact forms. Fonts are local WOFF2 files. All demo data stays in your browser and is never sent. The site never shows a real user's data and never shows a public “now playing” for another person.</p>
      <div class="btn-row mt-12">${linkArrow('/faq', 'Read the privacy FAQ')}${linkArrow('/compare', 'Compare the designs')}</div>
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
    eyebrow: 'Setup guide', title: 'Three steps to your first tracked session.',
    lead: 'From invite to your first counted session. The invite link is real: it opens Discord with three small permissions. PULSE is still a private bot for the owner\'s server in 0.11.0, and everything else here is the real setup path.',
    crumbs: crumbs([['Home', '/'], ['Setup', '/setup']]),
    extra: `<nav class="jump-nav" aria-label="On this page"><a href="#invite">Invite</a><a href="#steps">Three steps</a><a href="#cookie">Cookie</a><a href="#signin">Sign-in</a><a href="#first-commands">First commands</a></nav>`,
  })}

<section class="section section--tight anchor-section" id="invite" aria-labelledby="invite-title">
  <div class="wrap">
    <div class="invite-panel">
      <div class="invite-panel__head"><span class="tag">Invite link is live</span><span class="tag tag--ghost">Permissions: 19456</span><span class="tag tag--ghost">Scopes: bot + applications.commands</span></div>
      <h2 id="invite-title">Add PULSE with three small permissions.</h2>
      <p>The Add button opens Discord's own invite screen for PULSE. It asks for permission 19456: View Channels (1024), Send Messages (2048) and Embed Links (16384). That is all PULSE needs to read Roblox data and post cards in your server.</p>
      <div class="invite-cta-row">
        ${inviteButton('Add PULSE to Discord', 'btn btn--primary')}
        ${inviteAskBlock('en')}
      </div>
      <div class="invite-facts">
        <span class="tag">View Channels · 1024</span>
        <span class="tag">Send Messages · 2048</span>
        <span class="tag">Embed Links · 16384</span>
        <span class="tag tag--preview">No Administrator</span>
        <span class="tag tag--preview">No Manage Server</span>
        <span class="tag tag--preview">No Kick</span>
        <span class="tag tag--ghost">No Message Content intent</span>
      </div>
      <p class="small muted mt-12">PULSE is still a private bot for the owner's server in 0.11.0. The invite is real and ready: after you approve it, run /help in your server. Play tracking needs the owner's own cookie before it starts; every other card works without it.</p>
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
          <h2>Add PULSE with minimal permissions.</h2>
          <p>Use the Add PULSE button. Approve only permissions 19456: View Channels, Send Messages and Embed Links. No Administrator, no Manage Server, no Kick and no Message Content intent are needed.</p>
          <ul class="clean-list clean-list--x">
            <li>No Administrator permission.</li>
            <li>No Message Content intent or chat reading.</li>
            <li>No Roblox password field, anywhere.</li>
          </ul>
          <div class="btn-row"><a class="btn btn--ghost btn--sm" href="#invite">See the invite details <span class="arr" aria-hidden="true">↑</span></a></div>
        </div>
        <div class="setup-step__media"><img src="/assets/img/card-pulse.webp" alt="Example Pulse Glass 2 /pulse card with score 77, 1h 40m today and a 12-day streak. Example data." width="390" height="520" loading="lazy" decoding="async"><span class="tag tag--ghost">Example card · example data</span></div>
      </article>
      <article class="setup-step">
        <div class="setup-step__copy">
          <span class="setup-step__num">Step 02</span>
          <h2>Open /help and look around.</h2>
          <p>The private /help hub has topics for Start here, Rules, Commands, Play tracking, Alerts, Privacy, Overview and What is new. Public Roblox cards work without any cookie: try /trending, /news or /profile first. The Commands topic reads the real registered command list.</p>
          ${chips(['/help', '/trending', '/news', '/profile'])}
          <p class="small muted">All examples here use example values. /profile shows what Roblox publishes publicly; a friends list or badges can show as unavailable when Roblox refuses without sign-in.</p>
        </div>
        <div class="setup-step__media"><img src="/assets/img/card-profile.webp" alt="Example profile preview card in a blue art deco frame. Example data." width="390" height="520" loading="lazy" decoding="async"><span class="tag tag--ghost">Example profile preview · example data</span></div>
      </article>
      <article class="setup-step">
        <div class="setup-step__copy">
          <span class="setup-step__num">Step 03</span>
          <h2>Finish one session of 2+ minutes.</h2>
          <p>With the owner cookie set, PULSE checks presence every 60 seconds. A finished session of 2 minutes or more counts and closes at the last time the player was seen in the game. A visit under 2 minutes stays a quick look. An open play shows “Not counted yet” until it ends.</p>
          <p>Then run /pulse, /timeline or /week. Your first counted session appears there with the real numbers, even if they are small.</p>
          ${chips(['/today', '/week', '/pulse', '/timeline'])}
        </div>
        <div class="setup-step__media"><img src="/assets/img/card-timeline.webp" alt="Example /timeline card with seven Berlin days and text-block bars. Example data." width="390" height="520" loading="lazy" decoding="async"><span class="tag tag--ghost">Example timeline · example data</span></div>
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
        <p>Roblox only shows “playing now” presence to a signed-in session. Public data needs no sign-in, but live play status does. So the owner adds their own account cookie as a host secret, and PULSE uses it for that one fixed presence read.</p>
        <ul class="clean-list clean-list--arrow mt-12">
          <li>Kept as a host environment secret, never in the repo.</li>
          <li>Sent only on the presence POST to Roblox.</li>
          <li>Redacted before any log or card is written.</li>
          <li>/health shows only Set or Not set. Never the value.</li>
        </ul>
      </div>
      <div class="info-card">
        <span class="eyebrow">Without a cookie</span>
        <h2 class="mt-8">What still works.</h2>
        <p>Public cards work now: /trending, /news and /profile. Stored cards work from earlier finished sessions. /now and presence-based tracking say “Presence needs the account cookie.” instead of guessing.</p>
        <div class="method-line"><b>Never share</b><span>A Roblox password with any bot, including PULSE. PULSE never asks for one and has no field for it.</span></div>
        <div class="mt-12">${linkArrow('/privacy#cookie', 'Read the privacy details')}</div>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="signin" aria-labelledby="signin-title">
  <div class="wrap wrap--narrow">
    <div class="info-card">
      <span class="eyebrow">Sign-in · 2.0 plan</span>
      <h2 id="signin-title" class="mt-8">No sign-in exists yet. Here is the plan.</h2>
      <p>PULSE 2.0 is in build. It plans per-user sign-in through Discord, a 16+ age gate, /mydata to list, export and delete your own data, approved friends and wrapped recaps. <b>None of that is live in 0.11.0.</b></p>
      <p>This website has no login, no Discord connect button and no Roblox connect button. It cannot see your account or your Discord servers.</p>
      <div class="btn-row mt-12">${linkArrow('/roadmap', 'See what is in build')}${linkArrow('/status', 'Check the current version')}</div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="first-commands" aria-labelledby="first-cmds-title">
  <div class="dots-edge dots-edge--bottom" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Day one</span><h2 id="first-cmds-title">Five commands to start with.</h2></div>
      <div class="section-head__more"><p class="lead">Copy one, paste it in Discord. All examples use example values or no options.</p>${linkArrow('/commands', 'Search all 23 commands')}</div>
    </div>
    <div class="cmd-tile-grid reveal-group">
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">›</span><div class="cmd-tile__body"><h3>/help</h3><p>The private help hub. Start with the Start here topic, then open Commands.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Help</span><span class="tag tag--solid">Private</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">◊</span><div class="cmd-tile__body"><h3>/today</h3><p>Counted play today, sessions, quick looks and your top game.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Play</span><span class="tag">Server card</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">↑</span><div class="cmd-tile__body"><h3>/trending</h3><p>Top 10 trending Roblox games, public data, works without a cookie.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Discover</span><span class="tag">Server card</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">●</span><div class="cmd-tile__body"><h3>/pulse</h3><p>Your private Pulse Glass 2 hero card with score, band, streak and goal.</p><div class="cmd-tile__meta"><span class="tag tag--ghost">Pulse Glass 2</span><span class="tag tag--solid">Private</span></div></div></article>
      <article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">◊</span><div class="cmd-tile__body"><h3>/settings</h3><p>Owner hub for goals, alert types, presets, watchlist, DM alerts, snooze and CSV export.</p><div class="cmd-tile__meta"><span class="tag tag--preview">Owner only</span><span class="tag tag--ghost">Settings</span></div></div></article>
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
    lead: `${CHANGELOG.length} bot versions from the PULSE CHANGELOG, newest first. Current bot version: 0.11.0. Every entry comes from the bot's own changelog, not from a marketing wish list.`,
    crumbs: crumbs([['Home', '/'], ['Changelog', '/changelog']]),
    extra: `<div class="tag-row"><span class="tag">Current: 0.11.0</span><span class="tag tag--ghost">Pulse Glass 2</span><span class="tag tag--ghost">23 live commands</span><a class="link-arrow" href="/status">Check release status <span class="arr" aria-hidden="true">→</span></a></div><p class="small muted" style="max-width:62ch">Version dates come from the bot CHANGELOG. Version 0.9.0 was an engine release with no new commands; 0.10.0 brought Pulse Glass 2; 0.11.0 adds /records, /achievements, /goals and /streak.</p>`,
  })}
<section class="section section--tight" aria-label="Bot versions">
  <div class="wrap wrap--narrow">
    <div class="log">
      ${CHANGELOG.map((v, i) => `<article class="log-entry${i === 0 ? ' log-entry--current' : ''}">
        <div class="log-entry__head">
          <span class="log-version">v${esc(v.version)}</span>
          <span class="log-date">${esc(v.date)}</span>
          ${v.tag ? `<span class="tag">${esc(v.tag)}</span>` : ''}
          ${v.kind ? `<span class="tag tag--preview">${esc(v.kind)}</span>` : ''}
        </div>
        <h3>${esc(v.title)}</h3>
        <ul class="log-list">${v.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
      </article>`).join('\n      ')}
      <div class="site-log-note"><b>Site ${SITE_VERSION} · 2026-12-20.</b> Second release of the pulse-site: real invite link with permissions 19456, 23 live commands, four new example cards on the card wall, five honest card states, bot 0.11.0 status and changelog, seven German pages with a language switch and hreflang both ways, and the full source on GitHub. The site is listed separately from bot versions so the two logs never blur.</div>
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
    lead: `${FAQS.length} short answers about safety, the cookie, zero play time, data storage, the real invite link, this site's privacy and what is coming in 2.0. Every answer matches the bot docs and version 0.11.0.`,
    crumbs: crumbs([['Home', '/'], ['FAQ', '/faq']]),
    extra: `<div class="tag-row"><span class="tag">${FAQS.length} answers</span><span class="tag tag--ghost">Current bot 0.11.0</span><span class="tag tag--ghost">Last checked against bot docs: 2026-12-20</span></div>`,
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
    <p class="small muted mt-16">Still deciding? <a href="/compare">Compare PULSE with a password-based tracker</a> or <a href="/privacy">read the privacy page</a>.</p>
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
        <p>Some Roblox trackers ask for a Roblox password or offer actions that can get an account into trouble. PULSE takes the other path. It reads, it never acts, and it shows the result as a clean card you can read on a phone in seconds.</p>
        <p>The bot began as a private tracker for one owner. Version 0.11.0 is live in that server with 23 slash commands and Pulse Glass 2 cards. PULSE 1.0 added records, achievements, goals and streak in 0.11.0; radar is the one command still in build. PULSE 2.0 is the public, multi-user plan with profiles, approved friends, wrapped recaps and /mydata, marked “in build” because it is not live yet.</p>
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
            <li><a href="/commands">The command explorer</a> lists 23 live commands and marks 1 in build.</li>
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
      <div class="section-head__more"><p class="lead">The site applies 100 ideas from the PULSE brief, 20 visual styles and 17 craft rules. The styles change per section; one blue hue family and one glass base keep it one product.</p></div>
    </div>
    <div class="grid grid--4 reveal-group">
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">›</span><h3 class="mt-12">Static and fast</h3><p>A zero-dependency Node build script writes plain HTML from shared data. One CSS file is concatenated from partials. JavaScript is small, local and progressive: every page still reads without it.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▦</span><h3 class="mt-12">One hue family</h3><p>Deep navy glass with one cyan-blue accent. All 20 visual styles, from particles and liquid blobs to comic halftone and neo-brutalist CTA, stay inside the same blue tokens.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><h3 class="mt-12">Quiet by default</h3><p>No external fonts, no CDN, no analytics, no cookies, no trackers. Familjen Grotesk and Space Mono are local WOFF2 files. Drawn text symbols replace emoji everywhere, including images.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">✓</span><h3 class="mt-12">Example data, labelled</h3><p>Card screenshots and OG images are local WebP files of the site's own HTML/CSS mocks. The bot repo's real previews are not used anywhere because they contain a real account.</p></article>
    </div>
    <div class="two-col mt-16">
      <div class="info-card">
        <h3>20 visual styles, tied together</h3>
        <p>Particles, liquid blobs, holographic edges, neon glow, wireframe 3D, glass, kinetic type, isometric chart, clay glyphs, ASCII split-flap, gradient mesh, comic strip, split-flap board, retro VHS, halftone edges, Bauhaus steps, pixel art, blueprint, art deco and neo-brutalism. Every style uses the same tokens and the same blue hue family.</p>
      </div>
      <div class="info-card">
        <h3>17 craft rules</h3>
        <p>Meta tags and an OG image on every page, canonical links, sitemap and robots, a real 404 status, single-line buttons, slashed zeros in code, a visible focus ring, 4.5:1 contrast, no sideways scroll at 320, 390 or 1280, svh full screens, transform-only motion at 24 fps or more, static under reduced motion, blue-tinted shadows, hanging quote marks and fewer alignment lines.</p>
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
    <p class="small muted mt-12">No support email is published yet. Issues are the honest, open channel until PULSE 2.0 adds accounts.</p>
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
    lead: 'This page shows the current bot and site facts, then loads /status.json when JavaScript is on. If the fetch fails, the text you see here stays. No fake live ping, no invented uptime percentage.',
    crumbs: crumbs([['Home', '/'], ['Status', '/status']]),
    extra: `<div class="tag-row"><span class="tag">Static status</span><span class="tag tag--ghost">Updated with each release</span><span class="tag tag--ghost">No uptime claims</span></div>`,
  })}
<section class="section section--tight" aria-label="Current status">
  <div class="wrap wrap--narrow" data-status-root>
    <div class="status-card">
      <div class="status-top">
        <div><span class="eyebrow">PULSE · current release</span><h2 style="font-size:clamp(1.8rem,4vw,2.5rem);margin-top:8px">Version 0.11.0 is live.</h2></div>
        <span class="status-state"><span class="status-dot" aria-hidden="true"></span><span data-status="statusLabel">Live in private mode</span></span>
      </div>
      <div class="status-grid">
        <div class="status-kv"><span>Bot version</span><b data-status="botVersion">0.11.0</b><small>Pulse Glass 2 · 23 slash commands live</small></div>
        <div class="status-kv"><span>Bot state</span><b data-status="botStateLabel">Private release</b><small>The owner's server and DMs today; public 2.0 is in build</small></div>
        <div class="status-kv"><span>Card system</span><b data-status="cardSystem">Pulse Glass 2</b><small>Records, achievements, goals and streak cards</small></div>
        <div class="status-kv"><span>Last release</span><b data-status="lastRelease">2026-12-20 · v0.11.0</b><small>Four new commands: /records, /achievements, /goals, /streak</small></div>
        <div class="status-kv"><span>Next in build</span><b data-status="next">1.0: /radar</b><small>One command, no date promised</small></div>
        <div class="status-kv"><span>This site</span><b data-status="siteVersion">v2.0 · static multi-page build</b><small>No trackers, no real user data, local WebP images</small></div>
      </div>
      <p class="status-updated"><b>What this page does not do:</b> it does not ping Discord or Roblox and it holds no uptime percentage. <span data-status="note">A release updates status.json; nothing here claims a live connection.</span></p>
    </div>
    <div class="grid grid--3 mt-16">
      <article class="info-card"><h3>Static, not fake live</h3><p>The page loads /status.json with cache disabled and writes only known text fields. If the file is missing or broken, the server-rendered facts above stay exactly as they are.</p></article>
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
  ['Streak at risk card', 'Shows only when a real counted session today would keep the streak alive. No guilt, no noise.'],
  ['Session recap', 'When a session ends: length, game and today’s total in one line.'],
  ['Back in the game note', 'A short note when a game returns after 60 or more days away.'],
  ['Weekly best comparisons', '“Your best 3 days this month” in one card, built from stored counted days.'],
  ['Game rotation', 'A locked seed makes the wheel fair and repeatable to check.'],
  ['Per-game target', 'A target such as 12h in one game: real, quiet and deletable.'],
  ['Quiet mode per member', 'Mute alerts for one member except the streak-at-risk card.'],
  ['Tracking-since anniversary', 'A birthday-free milestone for how long tracking has run.'],
  ['Compact HUD card', 'Four lines at most, for a quick check between matches.'],
  ['One-tap share profile', 'Manual only: share your profile card to a Discord channel you pick.'],
  ['JSON export from /mydata', 'Export your own data as JSON, alongside the CSV export.'],
  ['On this day memories', 'A short “on this day” memory line inside the daily digest.'],
  ['Friend-cheer inbox summary', 'A digest line that sums up cheers from approved friends.'],
  ['Demo mode /demo', 'Example data for people who have not linked yet, clearly labelled demo.'],
  ['Extended /health card', 'Core engine version, last stored play, last poll time and memory in one private card.'],
];

function roadmapPage() {
  const meta = pageMeta('roadmap');
  const body = `
${pageHero({
    eyebrow: 'Roadmap', title: 'Live today. In build next. Ideas beyond.',
    lead: 'Taken from the real bot CHANGELOG and the 2.0 plan. No delivery dates are promised. An item marked idea is an idea, not a commitment.',
    crumbs: crumbs([['Home', '/'], ['Roadmap', '/roadmap']]),
    extra: `<div class="tag-row"><span class="tag">Live: 0.11.0</span><span class="tag tag--preview">1.0 in build</span><span class="tag tag--preview">2.0 in build</span><span class="tag tag--ghost">Ideas: not a promise</span></div>`,
  })}
<section class="section section--tight" aria-label="Roadmap lanes">
  <div class="wrap">
    <div class="roadmap-cols">
      <article class="roadmap-col roadmap-col--live">
        <div class="tag-row"><span class="tag">Live now · 0.11.0</span></div>
        <h2>Live today</h2>
        <p>Working in the private bot today.</p>
        <div class="roadmap-list">
          <div class="roadmap-item"><h3>23 slash commands</h3><p>Play, Pulse Glass 2, progress, stats, discover, Ask AI, owner tools and help. All listed in the command explorer.</p></div>
          <div class="roadmap-item"><h3>Records, achievements, goals and streak</h3><p>New in 0.11.0: /records, /achievements, /goals and /streak on Pulse Glass 2 cards.</p></div>
          <div class="roadmap-item"><h3>Pulse Glass 2 cards</h3><p>/pulse, /timeline, /heatmap and /records on one shared glass container with a blue accent and drawn glyph header.</p></div>
          <div class="roadmap-item"><h3>Pulse Core engine</h3><p>Pulse Score 50/30/20, streaks, records, goals and the 24-badge achievement catalogue, now live through the four new commands.</p></div>
          <div class="roadmap-item"><h3>Ask AI with fallback</h3><p>NVIDIA, Gemini, a free public endpoint, then a plain data answer. Compact tracked facts only.</p></div>
          <div class="roadmap-item"><h3>Alerts, digest, quiet hours</h3><p>Alerts off by default, digest at 20:00 Berlin, quiet hours 23:00–08:00 Berlin, watchlist, snooze and CSV export.</p></div>
          <div class="roadmap-item"><h3>Read-only guard</h3><p>One allowlist, GET reads plus one fixed presence POST, cookie redaction and a private /health card.</p></div>
        </div>
      </article>
      <article class="roadmap-col">
        <div class="tag-row"><span class="tag tag--preview">In build · PULSE 1.0</span></div>
        <h2>Next in 1.0</h2>
        <p>PULSE 0.11.0 shipped records, achievements, goals and streak. /radar is next, with no date promised.</p>
        <div class="roadmap-list">
          ${PLANNED_COMMANDS.map((c) => `<div class="roadmap-item"><h3>/${esc(c.name)}</h3><p>${esc(c.line)}</p><p class="small muted" style="margin-top:4px">${esc(c.stage)} · not live in 0.11.0</p></div>`).join('\n          ')}
        </div>
        <p class="small muted mt-12">A preview card for /radar is on the home demo and the features page, marked “1.0 preview”.</p>
      </article>
      <article class="roadmap-col">
        <div class="tag-row"><span class="tag tag--preview">In build · PULSE 2.0</span></div>
        <h2>Then 2.0</h2>
        <p>The public, multi-user plan from the 2.0 document. Not live yet.</p>
        <div class="roadmap-list">
          <div class="roadmap-item"><h3>Accounts and per-user sign-in</h3><p>Each user connects their own account and tracks their own data.</p></div>
          <div class="roadmap-item"><h3>/mydata</h3><p>List, export and delete your own data inside Discord.</p></div>
          <div class="roadmap-item"><h3>Approved friends</h3><p>A connection needs approval from both people. Users pick which stats are visible; private stays private.</p></div>
          <div class="roadmap-item"><h3>Wrapped recaps</h3><p>Monthly and yearly cards built from counted sessions only.</p></div>
          <div class="roadmap-item"><h3>16+ gate and privacy rules</h3><p>PULSE is for players aged 16 and older; the public 2.0 version keeps a 16+ gate and per-user privacy controls.</p></div>
          <div class="roadmap-item"><h3>Stronger AI limits</h3><p>/ask moves to per-user facts with extra safety and rate limits.</p></div>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section section--deep" id="ideas" aria-labelledby="ideas-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Beyond 2.0 · not a promise</span><h2 id="ideas-title">Fifteen bot ideas on the shelf.</h2></div>
      <div class="section-head__more"><p class="lead">Bot feature ideas beyond the 2.0 plan. None is scheduled, none is live, and nothing here should be read as a delivery date.</p><span class="tag tag--ghost">Idea only · no date</span></div>
    </div>
    <div class="idea-grid reveal-group">
      ${BEYOND_IDEAS.map(([title, text], i) => `<article class="idea-card"><div class="idea-card__top"><span class="idea-card__num">${String(i + 1).padStart(2, '0')}</span><span class="tag tag--ghost">Idea</span></div><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join('\n      ')}
    </div>
    <p class="idea-note">15 ideas listed. None are scheduled. Features marked 1.0 or 2.0 come from the bot's own plan and are in build, not promises of a date. When a version ships, the changelog and status page change first.</p>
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
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="notfound__card">
      <div class="notfound__code" aria-hidden="true">4<span>0</span>4</div>
      <span class="eyebrow">Card not found</span>
      <h1 id="nf-title">This card is not in the deck.</h1>
      <p>The page moved, or the link has a typo. Nothing broke on your side. Try one of these cards instead.</p>
      <div class="notfound__actions">
        <a class="btn btn--primary" href="/">Back to home <span class="arr" aria-hidden="true">→</span></a>
        <a class="btn btn--ghost" href="/commands">Search commands</a>
      </div>
      <nav class="mini-toc" aria-label="Helpful pages">
        <a href="/features">Features</a><a href="/score">Pulse Score</a><a href="/playground">Playground</a><a href="/discover">Discover</a><a href="/faq">FAQ</a><a href="/status">Status</a>
      </nav>
      <p class="small muted">Real HTTP 404 status. Every demo on this site is labelled example data.</p>
    </div>
  </div>
</section>
`;
  return layout(meta, { body, activeKey: '404', bodyClass: 'page-404' });
}

export { comparePage, privacyPage, setupPage, changelogPage, faqPage, aboutPage, statusPage, roadmapPage, notFoundPage };
