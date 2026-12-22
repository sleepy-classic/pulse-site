import { EXAMPLE, TIMELINE, ACHIEVEMENTS, FAQS, SITE_VERSION, CONFIG, COMMANDS, BOT_FACTS } from '../data.mjs';
import { esc, att, layout, pageMeta, inviteButton, inviteAskBlock, trustNote, ctaSection, chips, pixelSvg, linkArrow, heroStill, germanBlock, beatToggle } from '../ui.mjs';
import { cardStack } from '../cards.mjs';

/* Split-flap sample board (example data). */
export function flapBoard(lang = 'en') {
  const de = lang === 'de';
  let n = 0;
  const row = (text) => text.split('').map((ch) => {
    if (ch === ' ') return '<span class="flap flap--space" aria-hidden="true"> </span>';
    const idx = n++;
    return `<span class="flap" style="--n:${idx}" aria-hidden="true">${esc(ch)}</span>`;
  }).join('');
  const aria = de
    ? 'Beispiel-Split-Flap-Tafel: 5 Stunden 0 Minuten gezählt, 12 Tage Serie, Score 77 von 100'
    : 'Example split-flap board: 5 hours 0 minutes counted, 12 day streak, score 77 out of 100';
  return `<div class="flap-board" role="group" aria-label="${aria}">
    <div class="flap-group"><div class="flap-label"><span>${de ? 'Gezählte Spielzeit · Beispielwoche' : 'Counted play · example week'}</span><span>5h 00m</span></div><div class="flap-row" aria-hidden="true">${row('5h 00m')}</div></div>
    <div class="flap-group"><div class="flap-label"><span>${de ? 'Aktuelle Serie · Beispieldaten' : 'Current streak · example data'}</span><span>12 ${de ? 'Tage' : 'days'}</span></div><div class="flap-row" aria-hidden="true">${row(de ? '12 Tage' : '12 days')}</div></div>
    <div class="flap-group"><div class="flap-label"><span>${de ? 'Pulse Score · Beispieldaten' : 'Pulse Score · example data'}</span><span>77 / 100</span></div><div class="flap-row" aria-hidden="true">${row('77 / 100')}</div></div>
  </div>`;
}

/* Isometric sample chart of the last 7 days, drawn inline as SVG (all shades of blue).
   It uses the same fixed example week as the timeline, so Wednesday and Sunday show as zero gaps. */
export function isoSvg(lang = 'en') {
  const de = lang === 'de';
  const u = { x: 0.866, y: -0.5 }, v = { x: -0.866, y: -0.5 };
  const minutes = TIMELINE.map((t) => t.minutes);
  const maxMin = Math.max(...minutes, 1);
  const labels = de ? ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const d = 16;
  let grid = '';
  for (let i = 0; i < 7; i++) {
    const gx = 46 + i * 50;
    grid += `<line x1="${gx}" y1="228" x2="${gx + 66}" y2="192" stroke="rgba(255,138,120,.18)" stroke-width="1"/>`;
    grid += `<line x1="${gx - 26}" y1="196" x2="${gx + 40}" y2="232" stroke="rgba(255,138,120,.13)" stroke-width="1"/>`;
  }
  let bars = '';
  minutes.forEach((m, i) => {
    const h = m === 0 ? 4 : Math.round(14 + (m / maxMin) * 100);
    const px = 60 + i * 50, py = 222;
    const up = { x: 0, y: -h };
    const P = (a, b) => `${(px + a).toFixed(1)},${(py + b).toFixed(1)}`;
    const dU = { x: u.x * d, y: u.y * d }, dV = { x: v.x * d, y: v.y * d };
    const left = [P(0, 0), P(dV.x, dV.y), P(dV.x + up.x, dV.y + up.y), P(up.x, up.y)].join(' ');
    const right = [P(0, 0), P(dU.x, dU.y), P(dU.x + up.x, dU.y + up.y), P(up.x, up.y)].join(' ');
    const top = [P(up.x, up.y), P(dU.x + up.x, dU.y + up.y), P(dU.x + dV.x + up.x, dU.y + dV.y + up.y), P(dV.x + up.x, dV.y + up.y)].join(' ');
    bars += `<g><polygon points="${left}" fill="${m === 0 ? '#3A1E18' : '#C22A22'}"/><polygon points="${right}" fill="${m === 0 ? '#1D100D' : '#FF4D3D'}"/><polygon points="${top}" fill="${m === 0 ? '#4A221B' : '#FF8A78'}" stroke="rgba(234,247,255,.55)" stroke-width="1"/><text x="${px}" y="246" text-anchor="middle" font-family="Familjen Grotesk, monospace" font-size="11" font-weight="700" fill="#FFD0C4">${labels[i]}</text></g>`;
  });
  const aria = de
    ? 'Isometrisches Beispiel-Balkendiagramm für die letzten 7 Tage: Montag 48 Minuten, Dienstag 36, Mittwoch 0, Donnerstag 62, Freitag 54, Samstag 100, Sonntag 0. Beispieldaten.'
    : 'Isometric example bar chart for the last 7 days: Monday 48 minutes, Tuesday 36, Wednesday 0, Thursday 62, Friday 54, Saturday 100, Sunday 0. Example data.';
  return `<figure class="iso-stage" aria-label="${aria}">
    <svg viewBox="0 0 420 266" role="img" aria-hidden="true" focusable="false">
      <defs><radialGradient id="isoGlow" cx="50%" cy="42%" r="58%"><stop offset="0%" stop-color="rgba(255,138,120,.32)"/><stop offset="100%" stop-color="rgba(255,138,120,0)"/></radialGradient></defs>
      <ellipse cx="210" cy="160" rx="180" ry="102" fill="url(#isoGlow)"/>
      ${grid}${bars}
      <text x="404" y="252" text-anchor="end" font-family="Familjen Grotesk, monospace" font-size="11" font-weight="700" fill="#C9B2A3">${de ? 'BEISPIELDATEN' : 'EXAMPLE DATA'}</text>
    </svg>
    <figcaption class="tag tag--ghost">${de ? 'Fenster: letzte 7 Tage · Mittwoch und Sonntag sind Lücken · Beispieldaten' : 'Window: last 7 days · Wednesday and Sunday are gaps · example data'}</figcaption>
  </figure>`;
}

/* Wireframe 3D section divider (isometric wire cubes). */
function wireDivider() {
  let cubes = '';
  for (let i = 0; i < 9; i++) {
    const x = 24 + i * 122, y = 74 + (i % 2 ? -18 : 14);
    const s = 34;
    const top = `${x},${y - s} ${x + s},${y} ${x},${y + s} ${x - s},${y}`;
    cubes += `<g fill="none" stroke="rgba(255,138,120,${i % 3 === 1 ? '.62' : '.34'})" stroke-width="1.2">
      <polygon points="${top}"/>
      <polyline points="${x - s},${y} ${x - s},${y + s * 1.15} ${x},${y + s * 2.15} ${x + s},${y + s * 1.15} ${x + s},${y}"/>
      <line x1="${x}" y1="${y + s}" x2="${x}" y2="${y + s * 2.15}"/>
      <polyline points="${x - s},${y + s * 1.15} ${x},${y + s * 0.2} ${x + s},${y + s * 1.15}" stroke="rgba(255,138,120,.48)"/>
    </g>`;
  }
  return `<div class="wire-divider" aria-hidden="true"><svg viewBox="0 0 1140 180" preserveAspectRatio="xMidYMid slice" focusable="false">
    <defs><linearGradient id="wireFade" x1="0" x2="1"><stop offset="0" stop-color="rgba(255,138,120,0)"/><stop offset=".2" stop-color="rgba(255,138,120,.8)"/><stop offset=".8" stop-color="rgba(255,138,120,.8)"/><stop offset="1" stop-color="rgba(255,138,120,0)"/></linearGradient></defs>
    <line x1="0" y1="116" x2="1140" y2="116" stroke="url(#wireFade)" stroke-width="1.2"/>
    ${cubes}
  </svg></div>`;
}

export function bars7(lang = 'en') {
  const de = lang === 'de';
  const max = Math.max(...TIMELINE.map((t) => t.minutes), 1);
  const short = de ? { Mon: 'Mo', Tue: 'Di', Wed: 'Mi', Thu: 'Do', Fri: 'Fr', Sat: 'Sa', Sun: 'So' } : null;
  const aria = de
    ? 'Beispielreihe für 7 Tage: Montag 48 Minuten, Dienstag 36, Mittwoch 0, Donnerstag 62, Freitag 54, Samstag 100, Sonntag 0.'
    : 'Example 7-day strip: Monday 48 minutes, Tuesday 36, Wednesday 0, Thursday 62, Friday 54, Saturday 100, Sunday 0.';
  return `<div class="bars7 reveal" role="img" aria-label="${aria}">
    ${TIMELINE.map((t, i) => `<div class="bar7" data-zero="${t.minutes === 0}" data-today="${t.day === 'Sat'}" style="--h:${Math.max(t.minutes ? 6 : 4, Math.round((t.minutes / max) * 100))}%;--i:${i}">
      <span class="bar7__track" aria-hidden="true"><span class="bar7__fill"></span></span>
      <span class="bar7__day" aria-hidden="true">${esc(short ? short[t.day] : t.day)}</span>
    </div>`).join('')}
  </div>`;
}

export function homePage() {
  const meta = pageMeta('index');
  const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <h1 class="hero-title" id="hero-title">
        <span class="hero-line"><span class="k-word" style="--i:0">Your</span> <span class="k-word" style="--i:1">Roblox</span> <span class="k-word" style="--i:2">play</span></span>
        <span class="hero-line"><span class="k-word" style="--i:3">time,</span> <span class="k-word" style="--i:4">with</span> <span class="k-word" style="--i:5">a</span></span>
        <span class="hero-line"><span class="k-word k-word--accent" style="--i:6">living</span> <span class="k-word k-word--accent" style="--i:7">pulse.</span></span>
      </h1>
      <p class="hero-sub">PULSE tracks one Roblox player's play time, streaks and profile as a private Discord card.</p>
      <div class="hero-cta-row">
        <div class="btn-row hero-actions">
          ${inviteButton('Add PULSE to Discord', 'btn btn--primary btn--lg')}
          <a class="btn btn--primary btn--lg" href="/hub">Open the PULSE HUB <span class="arr" aria-hidden="true">→</span></a>
        </div>
        <p class="hero-proof trust-note trust-note--hero"><span class="hero-proof__line">Free · ${BOT_FACTS.commands} live commands · ${BOT_FACTS.tests} tests</span><span class="sr-only">Free · Opt-in · Read-only · Your own numbers only.</span></p>
      </div>
      <div class="beat-row beat-row--hero">
        <span class="beat-pulse" aria-hidden="true"></span>
        <p class="beat-caption">Example rhythm · resting session · 900 ms per beat</p>
        ${beatToggle('en')}
      </div>
    </div>
    <figure class="hero-heart" data-heart-anchor>
      ${heroStill()}
    </figure>
  </div>
</section>

<section class="section section--tight what-changed-section" id="what-changed" aria-labelledby="what-changed-title">
  <div class="wrap">
    <div class="what-changed">
      <div class="what-changed__head"><span class="eyebrow">What changed</span><h2 id="what-changed-title">New in PULSE ${CONFIG.botVersion} and site ${SITE_VERSION}.</h2></div>
      <div class="what-changed__grid">
        <article class="what-changed__item"><span class="what-changed__num" aria-hidden="true">01</span><h3>Play pact: flags only</h3><p>Bot ${CONFIG.botVersion} adds a two-person card: both people press join, and the card shares flags only. Never play time, never one person's numbers, never a leaderboard.</p><a class="link-arrow" href="/pacts">Open the play pact <span class="arr" aria-hidden="true">→</span></a></article>
        <article class="what-changed__item"><span class="what-changed__num" aria-hidden="true">02</span><h3>Found by search engines</h3><p>Site ${SITE_VERSION} adds /pacts and /de/pacts, an IndexNow key file, real build times in the sitemap and a robots.txt check.</p><a class="link-arrow" href="/about">Read the site log <span class="arr" aria-hidden="true">→</span></a></article>
        <article class="what-changed__item"><span class="what-changed__num" aria-hidden="true">03</span><h3>${BOT_FACTS.commands} commands, ${BOT_FACTS.tests} tests</h3><p>Site ${SITE_VERSION} matches live PULSE ${CONFIG.botVersion}: ${BOT_FACTS.commands} commands, ${BOT_FACTS.slotsUsed} of ${BOT_FACTS.slotsMax} slots and ${BOT_FACTS.tests} tests from one facts file.</p><a class="link-arrow" href="/status">Check the release facts <span class="arr" aria-hidden="true">→</span></a></article>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight beat-section" id="heartbeat" aria-labelledby="beat-title">
  <div class="wrap beat-explain">
    <div class="stack">
      <h2 id="beat-title">A tracker keeps time. So the page beats.</h2>
      <p class="lead">One resting rhythm runs the glow, the ECG trace and the glass heart: 900 ms per beat, about 66 a minute. It slows to 1400 ms in quiet sections and never rushes into alarm.</p>
    </div>
    <dl class="beat-register">
      <div><dt>Resting</dt><dd>900 ms</dd><span>about 66 beats a minute</span></div>
      <div><dt>Quiet</dt><dd>1400 ms</dd><span>slower in quiet sections and empty states</span></div>
      <div><dt>One clock</dt><dd>1 rhythm</dd><span>glow, trace and glass move together</span></div>
    </dl>
  </div>
</section>

<section class="section section--tight" id="demo" aria-labelledby="demo-title">
  <div class="wrap section-head section-head--split">
    <div class="stack"><h2 id="demo-title">Five private cards, one pulse.</h2></div>
    <div class="section-head__more"><p class="lead">Switch the tabs and watch one example card at a time. Fixed example data, not a real account.</p></div>
  </div>
  <div class="wrap hero-demo">${cardStack('en')}</div>
</section>

<section class="section section--tight" id="new-world" aria-labelledby="new-world-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">PULSE world · live in ${CONFIG.botVersion}</span><h2 id="new-world-title">The PULSE world, in nine pages.</h2></div>
      <div class="section-head__more"><p class="lead">Hub, Portal, Friends, Quests, Passport, Search, Creator, Game and Charts. Each page exists in English and German, with fixed example data labelled on every mock.</p><span class="example-tag">Example data</span></div>
    </div>
    <div class="feature-grid reveal-group">
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▦</span><span class="tag">New page</span></div>
        <h3>PULSE HUB</h3>
        <p>One phone screen before you play: greeting, local time, game tiles with Jump in, followed friends and five quick buttons.</p>
        <a class="feature-tile__link" href="/hub">Open the Hub <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">◎</span><span class="tag">New page</span></div>
        <h3>Portal</h3>
        <p>How Jump in works: a Roblox start link opens the app on a phone and the game page on desktop. No auto-join, no private servers.</p>
        <a class="feature-tile__link" href="/portal">See how Jump in works <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">●●</span><span class="tag">New page</span></div>
        <h3>Friends and party</h3>
        <p>Friend codes, ready-up, one jump-in for the party, game night polls, play nights, join me invites and duo quests. Play time stays yours.</p>
        <a class="feature-tile__link" href="/friends">Open friends and party <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">✓</span><span class="tag">New page</span></div>
        <h3>Quests</h3>
        <p>Daily and weekly quests, at most three a week, duo quests, badges and streak freezes earned by playing. Pause with /pause streak.</p>
        <a class="feature-tile__link" href="/quests">See the quests <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">■</span><span class="tag">New page</span></div>
        <h3>Passport</h3>
        <p>Your own profile card with avatar, badges, milestones, games played and one share image. It never shows password or Robux.</p>
        <a class="feature-tile__link" href="/passport">Open your passport <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">›</span><span class="tag">New page</span></div>
        <h3>Search</h3>
        <p>Public profile info only: avatar, name, joined date and badges. Online status is for your own account only.</p>
        <a class="feature-tile__link" href="/search">See player search <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▲</span><span class="tag">New page</span></div>
        <h3>Creator</h3>
        <p>The creator deck for your own game: public numbers and a Jump in preview. Public numbers only, never revenue.</p>
        <a class="feature-tile__link" href="/creator">Open the creator deck <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▲</span><span class="tag">Live since 2.20.0</span></div>
        <h3>Game</h3>
        <p>The /game card as a phone page: icon, example pictures in a glass frame, server rows fullest first with ping, public numbers, vote share, close-name search and your history. Every value is example data.</p>
        <a class="feature-tile__link" href="/game">Open the game page <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▦</span><span class="tag">Live since 2.22.0</span></div>
        <h3>Charts</h3>
        <p>The five Roblox chart shelves the bot reads: Up and coming, Top revisited, Fun with friends, Top playing now and Top trending. Example data.</p>
        <a class="feature-tile__link" href="/charts">Open the charts page <span class="arr" aria-hidden="true">→</span></a>
      </article>
    </div>
    ${COMMANDS.filter((c) => c.isNew).length ? `<div class="section-head mt-24"><div class="stack" style="gap:8px"><span class="eyebrow">New commands</span><h2>New in ${esc(CONFIG.botVersion)}.</h2></div></div>
    <div class="cmd-tile-grid reveal-group">
      ${COMMANDS.filter((c) => c.isNew).map((c) => `<article class="cmd-tile"><span class="glyph glyph--sm" aria-hidden="true">${esc(c.glyph)}</span><div class="cmd-tile__body"><h3>/${esc(c.name)}</h3><p>${esc(c.line)}</p><div class="cmd-tile__meta"><span class="tag tag--ghost">${esc(c.catLabel)}</span><span class="tag">${esc(c.access)}</span></div></div></article>`).join('\n      ')}
    </div>` : ''}
    <div class="btn-row mt-16"><a class="btn btn--primary" href="/commands">See all ${COMMANDS.length} commands <span class="arr" aria-hidden="true">→</span></a><span class="tag tag--ghost">${BOT_FACTS.commands} live · ${BOT_FACTS.tests} tests · bot ${CONFIG.botVersion}</span></div>
  </div>
</section>

${germanBlock('en')}

<section class="section section--tight invite-strip-section" aria-label="What PULSE asks for">
  <div class="wrap invite-strip">${inviteAskBlock('en')}${trustNote('en')}</div>
</section>

<section class="section section--tight" id="promise" aria-labelledby="promise-title">
  <div class="wrap">
    <div class="section-head section-head--split reveal-group" style="margin-bottom:20px">
      <div class="stack" style="gap:8px"><span class="eyebrow">The read-only promise</span><h2 id="promise-title">It reads. It never acts.</h2></div>
      <div class="section-head__more"><p class="small muted" style="max-width:46ch">Every Roblox request passes one allowlist in code. No buying, no trades, no launches, no messages, no friend requests.</p><a class="link-arrow" href="/privacy">Read the privacy page <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="promise-strip reveal">
      ${[['No buying', 'Never spends Robux or buys items.'], ['No trading', 'No trades, no catalog writes, no actions.'], ['No joining games', 'Never launches or joins a Roblox game.'], ['No Roblox messages', 'Never sends chats or private messages.'], ['No friend adds', 'Never adds friends or sends requests.']].map(([t, d]) => `<div class="promise" title="${att(d)}"><span class="promise__x" aria-hidden="true">×</span><span>${esc(t)}</span></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--mesh" id="features" aria-labelledby="features-title">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px">
        <span class="eyebrow">What you get</span>
        <h2 id="features-title" class="kinetic-scroll"><span class="k-word" style="--i:0">One</span> <span class="k-word" style="--i:1">living</span> <span class="k-word" style="--i:2">system</span> <span class="k-word" style="--i:3">for</span> <span class="k-word" style="--i:4">every</span> <span class="k-word" style="--i:5">stat.</span></h2>
      </div>
      <div class="section-head__more"><p class="lead">Pulse Glass 2 is the card system. Pulse Core is the engine. Every card shares one dark glass container, one signal red accent and one plain-English voice.</p><a class="link-arrow" href="/features">See all features <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="feature-grid reveal-group">
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">●</span><span class="tag">Live now</span></div>
        <h3>Pulse Score</h3>
        <p>A 0–100 play-habit score you can check: time 50, consistency 30, variety 20. No mystery maths, no health claims.</p>
        <a class="feature-tile__link" href="/score">Try the calculator <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▦</span><span class="tag">Live now</span></div>
        <h3>Pulse Glass 2 cards</h3>
        <p>Private /pulse, /timeline, /heatmap and /records cards built on one shared glass container with a drawn glyph header.</p>
        <a class="feature-tile__link" href="/features#pulse-glass">See the card gallery <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">≡</span><span class="tag">Live now</span></div>
        <h3>Timeline + heatmap</h3>
        <p>Seven Berlin days as honest rows, or eight weeks by weekday and hour. Gaps stay gaps, quick looks stay separate.</p>
        <a class="feature-tile__link" href="/playground#heatmap">Play with the demos <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">›</span><span class="tag">Live now</span></div>
        <h3>Ask AI</h3>
        <p>Ask about your own tracked facts in plain English. If every AI provider is busy, a plain data answer still comes back.</p>
        <a class="feature-tile__link" href="/discover#ask">Read six example answers <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">↑↑</span><span class="tag">Live now</span></div>
        <h3>Records, goals + streaks</h3>
        <p>Four new private cards: bests with dates, badge progress with 24 total, the time left this week and a 14-day mark row.</p>
        <a class="feature-tile__link" href="/features#records-goals">See the four new cards <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">↑</span><span class="tag">Live in 2.4.0</span></div>
        <h3>Radar picks</h3>
        <p>Trending, upcoming, rated and keyword picks, each with a reason line and a method line, so a new-game pick is never a black box.</p>
        <a class="feature-tile__link" href="/discover#radar">See radar picks <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">■</span><span class="tag">Updated in 2.4.0</span></div>
        <h3>Your PULSE profile card</h3>
        <p>One card with your real Roblox headshot (420 × 420) and full-body avatar, a banner from level, streak and best hour, a badge strip of six glyphs plus “+N more”, seven numbers and a 60 character tagline. Share makes two PNGs only when pressed.</p>
        <a class="feature-tile__link" href="/profile-card">Open the profile card <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">●●</span><span class="tag">Live in 2.4.0</span></div>
        <h3>Friends and boards</h3>
        <p>Private by default. Nothing is shared until the member turns it on: friends list, one board with one metric over one window, a compare row in words and leave with one press.</p>
        <a class="feature-tile__link" href="/boards">See friends and boards <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">≡</span><span class="tag">Live in 2.4.0</span></div>
        <h3>History in nine views</h3>
        <p>Sessions, notes, capsules, Session DNA, eras, pairings, a mystery metric, a wheel and a calendar.</p>
        <a class="feature-tile__link" href="/history">Browse the nine views <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">✓</span><span class="tag">Live in 2.4.0</span></div>
        <h3>My data and sharing switches</h3>
        <p>/mydata lists what is stored, removes your cookie and exports or deletes your data. Three sharing switches live in /settings, one per shared thing.</p>
        <a class="feature-tile__link" href="/what-you-share">See what you share <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow" id="new-here">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">▲</span><span class="tag">Live in 2.4.0</span></div>
        <h3>New here? See the difference first.</h3>
        <p>How PULSE differs from game-stat, verification and server-stat bots, and what your first minute looks like: one welcome, two buttons, one real card. Both pages are in English and German.</p>
        <a class="feature-tile__link" href="/different">How PULSE is different <span class="arr" aria-hidden="true">→</span></a>
        <a class="feature-tile__link" href="/first-minute">Your first minute <span class="arr" aria-hidden="true">→</span></a>
      </article>
      <article class="feature-tile holo lg-tilt lg-glow" id="glass-demo">
        <div class="feature-tile__top"><span class="glyph glyph--clay" aria-hidden="true">◈</span><span class="tag">Site v3.1</span></div>
        <h3>Glass and depth demo</h3>
        <p>See the new look up close: three glass tiers, five depth levels, three springs with a Replay button, and one card with motion on and off.</p>
        <a class="feature-tile__link" href="/glass">Open the glass demo <span class="arr" aria-hidden="true">→</span></a>
      </article>
    </div>
  </div>
  ${wireDivider()}
</section>

<section class="section section--deep" id="week" aria-labelledby="week-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Example data · your week</span><h2 id="week-title">Your week, in one glance.</h2></div>
      <div class="section-head__more"><p class="lead">A daily digest card, a seven-day strip and a split-flap sample board. Fixed example numbers, clear labels, real formats.</p></div>
    </div>
    <div class="week-grid">
      <div class="digest-card reveal">
        <div class="digest-head"><span class="digest-title">Daily Digest · example day</span><span class="example-tag">Example data</span></div>
        <div class="digest-h">1h 40m counted today</div>
        <p class="small muted" style="max-width:44ch">Saturday in the sample week. One 18m open play stays “not counted yet”.</p>
        <div class="digest-lines">
          <div class="digest-line"><b>Top game</b><span>Harbor Builder · 64m counted, plus 36m Pixel Kitchen</span></div>
          <div class="digest-line"><b>Streak</b><span>12 days current · 18 days best in the sample</span></div>
          <div class="digest-line"><b>On this day</b><span>A sample memory: two sessions, 1h 10m, saved in the digest</span></div>
          <div class="digest-line"><b>Radar</b><span>1 sample pick ready: Tidepool Tactics, new to you</span></div>
        </div>
        <div class="week-bars">
          ${bars7('en')}
        </div>
        <p class="small muted mt-8">Window: last 7 days · example week: 5h 00m across 5 active days · average per day: last 7 days 43 min · last 28 days 41 min. Example data.</p>
      </div>
      <div class="panel panel--plain reveal" style="display:grid;gap:16px;align-content:start">
        <div class="tag-row" style="justify-content:space-between"><h3 style="font-size:1.3rem">Split-flap sample board</h3><span class="example-tag">Example data</span></div>
        <p class="small muted">Sample counter: <strong>300</strong> sample minutes this week. Tiles flip in on scroll; they are not live numbers.</p>
        ${flapBoard('en')}
        <hr class="neon-line">
        <div class="btn-row"><a class="btn btn--ghost btn--sm" href="/playground#timeline">Open the 7-day timeline demo <span class="arr" aria-hidden="true">→</span></a></div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="score-preview" aria-labelledby="score-preview-title">
  <div class="wrap">
    <div class="blueprint reveal">
      <div class="blueprint__inner">
        <div class="stack" style="gap:14px">
          <span class="eyebrow">Pulse Score · example inputs, real formula</span>
          <h2 id="score-preview-title" class="kinetic-scroll" style="font-size:clamp(1.85rem,4.2vw,2.9rem)"><span class="k-word" style="--i:0">A</span> <span class="k-word" style="--i:1">score</span> <span class="k-word" style="--i:2">you</span> <span class="k-word" style="--i:3">can</span> <span class="k-word" style="--i:4">check</span> <span class="k-word" style="--i:5">line</span> <span class="k-word" style="--i:6">by</span> <span class="k-word" style="--i:7">line.</span></h2>
          <p>No hidden weighting. Time is capped at 2 hours per local day and 7 hours per week. Only finished sessions of 2 minutes or more count.</p>
          <div class="formula-box">
            <div class="formula-box__label">The real formula · src/core/pulse-score.js</div>
            <code><span class="c">round</span>(
  <span class="m">50</span> × min(weeklyCappedSec, <span class="m">25200</span>) / <span class="m">25200</span>
+ <span class="m">30</span> × activeDays / <span class="m">7</span>
+ <span class="m">20</span> × min(distinctGames, <span class="m">5</span>) / <span class="m">5</span>
)</code>
          </div>
          <div class="weight-list" aria-label="Pulse Score weights">
            <div class="weight-row"><span>Time</span><div class="weight-track" aria-hidden="true"><span style="--w:100%"></span></div><b>50</b></div>
            <div class="weight-row"><span>Consistency</span><div class="weight-track" aria-hidden="true"><span style="--w:60%"></span></div><b>30</b></div>
            <div class="weight-row"><span>Variety</span><div class="weight-track" aria-hidden="true"><span style="--w:40%"></span></div><b>20</b></div>
          </div>
          <div class="btn-row"><a class="btn btn--primary" href="/score">Open the calculator <span class="arr" aria-hidden="true">→</span></a><span class="tag tag--ghost">Example score: 77</span></div>
        </div>
        <div class="px-scene px-scene--iso" data-px-scene>
          <span class="px-layer px-iso__grid" data-speed="1.12" style="--px-amp:14px" aria-hidden="true"></span>
          <span class="px-layer px-iso__halo" data-speed="1.28" style="--px-amp:28px" aria-hidden="true"></span>
          <div class="px-layer px-iso__fig" data-speed="1.5" style="--px-amp:46px">${isoSvg('en')}</div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh" id="achievements" aria-labelledby="ach-title">
  <div class="dots-edge dots-edge--bottom" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Achievements · live in 2.4.0</span><h2 id="ach-title">24 badges from real sessions.</h2></div>
      <div class="section-head__more"><p class="lead">The /achievements command shows a 24-badge catalogue from stored counted sessions. Every one comes from stored counted sessions only. Eight example badges are shown here.</p><span class="example-tag">8 of 24 shown · example data</span></div>
    </div>
    <div class="pixel-strip reveal-group">
      ${ACHIEVEMENTS.slice(0, 8).map((a) => `<article class="pixel-badge"><span class="pixel-art" aria-hidden="true">${pixelSvg(a.pattern)}</span><div><h3>${esc(a.name)}</h3><p>${esc(a.desc)}</p><span class="pixel-badge__meta">${esc(a.target)}</span></div></article>`).join('\n      ')}
    </div>
    <p class="small muted mt-12">The example /achievements card shows 3 of 7 progress and 24 total. <a href="/playground#wall">See it on the card wall</a>.</p>
  </div>
</section>

<section class="section" id="setup-preview" aria-labelledby="setup-preview-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Setup · three steps</span><h2 id="setup-preview-title">Three steps. No guesswork.</h2></div>
      <div class="section-head__more"><p class="lead">From invite to your first counted session. Permissions stay minimal and no privileged intent is needed.</p><a class="link-arrow" href="/setup">Open the setup guide <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="steps reveal-group">
      <article class="step"><span class="step__geom step__geom--circle" aria-hidden="true"></span><span class="step__num">01</span><h3>Add PULSE to your server</h3><p>The invite asks for View Channels, Send Messages and Embed Links only (permissions 19456). No Administrator, no Manage Server, no Kick. No Message Content intent.</p>${linkArrow('/setup#invite', 'See the invite details')}</article>
      <article class="step"><span class="step__geom step__geom--square" aria-hidden="true"></span><span class="step__num">02</span><h3>Run /help and /today</h3><p>Public Roblox cards work without a cookie. Each member can add their own account cookie in a private flow for play time; it is encrypted at rest and never printed.</p>${chips(['/help', '/today'])}</article>
      <article class="step"><span class="step__geom step__geom--tri" aria-hidden="true"></span><span class="step__num">03</span><h3>Finish one 2+ minute session</h3><p>Then run /week, /timeline or /pulse. An open session stays “Not counted yet” until it ends; gaps never get filled with guesses.</p>${linkArrow('/playground#timeline', 'See a sample 7-day timeline')}</article>
    </div>
  </div>
</section>

<section class="section section--deep" id="feels" aria-labelledby="feels-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Before PULSE · with PULSE</span><h2 id="feels-title">From guessing to a glass card.</h2></div>
      <div class="section-head__more"><p class="lead">A retro tape for the old way, a four-panel comic for the first twenty seconds. The comic is an example story, not a user quote.</p></div>
    </div>
    <div class="ba-grid">
      <article class="vhs reveal" aria-label="Before PULSE: retro VHS style panel">
        <div class="vhs__osd"><b>● REC</b><span>Before PULSE · tape 01</span></div>
        <h3>Was I playing? For how long? No idea.</h3>
        <p>Scattered memory and vibes. No timeline, no streak, no honest zero. Just a blur of sessions you cannot check.</p>
        <div class="vhs__tape"><span class="tag tag--ghost">No timeline</span><span class="tag tag--ghost">No streak</span><span class="tag tag--ghost">No proof</span></div>
      </article>
      <div class="comic-wrap reveal" aria-label="Comic strip: your first 20 seconds with PULSE">
        <div class="comic-head"><h3>Your first 20 seconds with PULSE</h3><span class="tag tag--ghost">4 panels · example story</span></div>
        <div class="comic-grid">
          <article class="comic-panel"><span class="comic-panel__num">Panel 01 · 0–5 sec</span><h4>Add PULSE</h4><p>Invite with three small permissions. No Administrator. No Message Content intent.</p><div class="comic-art"><span class="comic-bubble">“No password.”</span></div></article>
          <article class="comic-panel"><span class="comic-panel__num">Panel 02 · 5–10 sec</span><h4>Run /help</h4><p>Open the topic menu and see the real ${BOT_FACTS.commands} commands. Start with /today.</p><div class="comic-art"><span class="comic-glyph" aria-hidden="true">›</span></div></article>
          <article class="comic-panel"><span class="comic-panel__num">Panel 03 · 10–15 sec</span><h4>Finish a session</h4><p>Time counts only after 2 minutes. An open play shows “Not counted yet”.</p><div class="comic-art" aria-hidden="true"><span class="comic-bars"><i style="height:38%"></i><i style="height:62%"></i><i style="height:48%"></i><i style="height:92%"></i><i style="height:70%"></i></span></div></article>
          <article class="comic-panel"><span class="comic-panel__num">Panel 04 · 15–20 sec</span><h4>Read your first card</h4><p>Today, streak, top game. Then set a target in /settings and let PULSE watch.</p><div class="comic-art"><span class="comic-bubble">“That is 1h 40m.”</span></div></article>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="two-point-oh" aria-labelledby="two-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px">      <span class="eyebrow">PULSE ${CONFIG.botVersion} · live now</span><h2 id="two-title">Profile, friends, search and privacy are live.</h2></div>
      <div class="section-head__more"><p class="lead">PULSE ${CONFIG.botVersion} adds the play pact: a two-person card where both people press join, and the card shares flags only. Never play time, never one person's numbers, never a leaderboard. It sits on top of pictures and servers on /game, close-name game search through Roblox's own search, /charts and the radar reading Roblox's own charts, and the German command list for every command, Jump in links, your own status card and privacy mode. German sits next to English in /settings, with /demo, /profile, /collection, /friends, /history and /mydata: ${BOT_FACTS.commands} live slash commands, ${BOT_FACTS.tests} tests, faster cards inside Discord's 3 second window, five written card states and a private weekly note for the owner. Sharing is private by default: nothing is shared until the member turns it on. The cards below are clearly marked examples.</p><a class="link-arrow" href="/listing">Open the listing page <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="two-col">
      <article class="wrapped-card holo reveal" aria-label="Sample PULSE Wrapped card, live in 2.4.0, example data">
        <div class="wrapped-top"><span class="wrapped-kicker">Wrapped · sample month</span><span class="tag">Live in 2.4.0</span></div>
        <div class="wrapped-big">22h 40m</div>
        <p class="wrapped-sub">counted in this example month. Top game: Harbor Builder, 8h 40m. Built only from example data, never predictions.</p>
        <div class="wrapped-grid">
          <div class="wrapped-stat"><span>Best streak</span><b>9 days</b></div>
          <div class="wrapped-stat"><span>Best day</span><b>Sat · 3h 10m</b></div>
          <div class="wrapped-stat"><span>Top hour</span><b>20:00</b></div>
          <div class="wrapped-stat"><span>New games</span><b>3</b></div>
          <div class="wrapped-stat"><span>Score change</span><b>+8 points</b></div>
          <div class="wrapped-stat"><span>Top game</span><b>Harbor Builder</b></div>
        </div>
        <div class="wrapped-foot"><span class="example-tag">Example data</span><a class="link-arrow" href="/playground#wrapped">Open the sample wrapped <span class="arr" aria-hidden="true">→</span></a></div>
      </article>
      <div class="profile-frame friends-frame reveal" aria-label="Friends sample cards, live in 2.4.0, example data">
        <span class="deco-corner deco-corner--tl" aria-hidden="true"></span><span class="deco-corner deco-corner--tr" aria-hidden="true"></span><span class="deco-corner deco-corner--bl" aria-hidden="true"></span><span class="deco-corner deco-corner--br" aria-hidden="true"></span>
        <div style="padding:8px;display:grid;gap:12px">
          <div class="tag-row" style="justify-content:space-between"><span class="eyebrow">Friends · updated in 2.4.0</span><span class="tag">Private by default, example data</span></div>
          ${[['Example friend A', 'A', 'Level 18 · Harbor Builder', '4h 20m this week'], ['Example friend B', 'B', 'Level 9 · Neon Obby Rush', '7-day streak'], ['Example friend C', 'C', 'Level 14 · Skyforge Tycoon', 'Score 71']].map(([name, ini, meta, stat]) => `<div class="friend-card"><div class="friend-card__top"><span class="avatar-disc" aria-hidden="true">${ini}</span><div><h4>${esc(name)}</h4><span class="friend-card__meta">${esc(meta)}</span></div></div><p>${esc(stat)} · shared with you in this example</p></div>`).join('')}
          <p class="small muted">Private by default, example data. Nothing is shared until the member turns it on; only opted-in friends appear, and a hidden member never appears in a board or a count. No live status on the site: PULSE never shows another person's live Roblox status or play history.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh" id="home-faq" aria-labelledby="home-faq-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Straight answers</span><h2 id="home-faq-title">No password. No write calls. No surprises.</h2></div>
      <div class="section-head__more"><a class="btn btn--ghost btn--sm" href="/faq">Read all ${FAQS.length} answers <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="faq-list reveal-group">
      ${FAQS.slice(0, 4).map((f, i) => `<details class="faq-item"${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><div class="faq-item__body"><p>${esc(f.a)}</p></div></details>`).join('\n      ')}
    </div>
  </div>
</section>

${ctaSection('en')}
`;
  return layout(meta, { body, activeKey: 'index', scripts: ['pulse.js'] });
}
