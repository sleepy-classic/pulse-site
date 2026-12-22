import { EXAMPLE, TIMELINE, HEATMAP, EIGHT_WEEKS, PROFILE_DEFAULT, PROFILE_BANNERS, ACHIEVEMENTS, QUIZ, WRAPPED, GLOSSARY, ASK_QA, RADAR_PICKS, BOT_FACTS } from '../data.mjs';
import { esc, att, layout, pageMeta, pageHero, crumbs, linkArrow, chip, chips, ctaSection, honestyLine } from '../ui.mjs';
import { timelineDemo, heatmapDemo, gCardRadar, cardWall, stateCards } from '../cards.mjs';

function wrappedSample() {
  const hours = Math.floor(WRAPPED.minutes / 60), mins = WRAPPED.minutes % 60;
  const topH = Math.floor(WRAPPED.topGameMin / 60), topM = WRAPPED.topGameMin % 60;
  return `<article class="wrapped-card holo" aria-label="Sample PULSE Wrapped card, live in 2.4.0, example data">
  <div class="wrapped-top"><span class="wrapped-kicker">Wrapped · ${esc(WRAPPED.month)}</span><span class="tag">Live in 2.4.0 · sample</span></div>
  <div class="wrapped-big">${hours}h ${String(mins).padStart(2, '0')}m</div>
  <p class="wrapped-sub">counted in this example month. Top game: ${esc(WRAPPED.topGame)}, ${topH}h ${String(topM).padStart(2, '0')}m. Built only from finished counted sessions in the sample data, never from predictions.</p>
  <div class="wrapped-grid">
    <div class="wrapped-stat"><span>Top game</span><b>${esc(WRAPPED.topGame)} · ${topH}h ${String(topM).padStart(2, '0')}m</b></div>
    <div class="wrapped-stat"><span>Best streak</span><b>${WRAPPED.bestStreak} days</b></div>
    <div class="wrapped-stat"><span>Best day</span><b>${esc(WRAPPED.bestDay)}</b></div>
    <div class="wrapped-stat"><span>Top hour</span><b>${esc(WRAPPED.topHour)}</b></div>
    <div class="wrapped-stat"><span>New games tried</span><b>${WRAPPED.newGames}</b></div>
    <div class="wrapped-stat"><span>Score change</span><b>${esc(WRAPPED.scoreChange)} points</b></div>
  </div>
  <div class="wrapped-foot"><span class="example-tag">Example data</span><span class="small muted">Fixed sample month · Wrapped is live in bot 2.4.0</span></div>
</article>`;
}

function profileBuilder() {
  const gameOptions = (selected) => EXAMPLE.gamesList.map((g) => `<option value="${att(g)}"${g === selected ? ' selected' : ''}>${esc(g)}</option>`).join('');
  const bannerOpts = [['mesh', 'var(--accent-bright)'], ['grid', 'var(--accent-bright)'], ['deco', 'var(--fg-2)']];
  const defaultBadges = new Set(PROFILE_DEFAULT.badges);
  return `<div class="profile-builder">
  <form class="builder-form" id="pb-form" novalidate aria-describedby="pb-form-note">
    <div class="field">
      <div class="field__top"><label for="pb-name">Display name</label><span class="field__count">Example values only</span></div>
      <input id="pb-name" type="text" maxlength="20" value="${att(PROFILE_DEFAULT.name)}" autocomplete="off" spellcheck="false">
    </div>
    <div class="field">
      <div class="field__top"><label for="pb-bio">Short bio</label><span class="field__count" id="pb-bio-count">0 / 150</span></div>
      <textarea id="pb-bio" rows="2" maxlength="150">${esc(PROFILE_DEFAULT.bio)}</textarea>
    </div>
    <fieldset class="field" style="border:0;padding:0;margin:0;min-width:0">
      <legend class="field-label" style="padding:0;margin-bottom:6px">Banner style</legend>
      <div class="swatch-row">
        ${PROFILE_BANNERS.map((b, i) => `<span class="swatch"><input type="radio" id="pb-banner-${b.id}" name="pb-banner" value="${b.id}"${b.id === PROFILE_DEFAULT.banner ? ' checked' : ''}><label for="pb-banner-${b.id}" style="--sw:${bannerOpts[i][1]}">${esc(b.label)}</label></span>`).join('\n        ')}
      </div>
    </fieldset>
    <fieldset class="field" style="border:0;padding:0;margin:0;min-width:0">
      <legend class="field-label" style="padding:0;margin-bottom:6px">Badges to show</legend>
      <div class="badge-picker">
        ${ACHIEVEMENTS.map((a) => `<span class="badge-check"><input type="checkbox" id="pb-badge-${a.id}" name="pb-badge" value="${a.id}"${defaultBadges.has(a.id) ? ' checked' : ''}><label for="pb-badge-${a.id}">${esc(a.name)}</label></span>`).join('\n        ')}
      </div>
    </fieldset>
    <fieldset class="field" style="border:0;padding:0;margin:0;min-width:0">
      <legend class="field-label" style="padding:0;margin-bottom:6px">Top 3 games · sample titles</legend>
      <div class="select-row">
        ${[1, 2, 3].map((n) => `<div><label class="mini-label" for="pb-game-${n}">Game 0${n}</label><select id="pb-game-${n}">${gameOptions(PROFILE_DEFAULT.games[n - 1])}</select></div>`).join('\n        ')}
      </div>
    </fieldset>
    <p class="small muted" id="pb-form-note">Nothing is saved, sent or stored. Reload the page and the example returns. Duplicate games are skipped in the preview.</p>
    <div class="builder-actions">
      <button type="button" class="btn btn--ghost btn--sm" id="pb-reset">Reset example</button>
      <button type="button" class="btn btn--primary btn--sm" id="pb-copy">Copy example profile</button>
    </div>
    <p class="builder-status" id="pb-status" role="status" aria-live="polite"></p>
  </form>
  <div class="profile-stage">
    <div class="profile-stage__label"><span class="eyebrow">Live preview</span><span class="example-tag">Example data</span></div>
    <div class="profile-frame">
      <span class="deco-corner deco-corner--tl" aria-hidden="true"></span><span class="deco-corner deco-corner--tr" aria-hidden="true"></span><span class="deco-corner deco-corner--bl" aria-hidden="true"></span><span class="deco-corner deco-corner--br" aria-hidden="true"></span>
      <div class="profile-card">
        <div class="profile-banner" id="pv-banner" data-banner="${att(PROFILE_DEFAULT.banner)}"></div>
        <div class="profile-card__body">
          <div class="profile-avatar" id="pv-initial" aria-hidden="true">${esc(PROFILE_DEFAULT.name[0])}</div>
          <h3 class="profile-name" id="pv-name">${esc(PROFILE_DEFAULT.name)}</h3>
          <div class="profile-sub"><span>Level 18 · example</span><span class="tag tag--ghost">Builder sample</span></div>
          <p class="profile-bio" id="pv-bio">${esc(PROFILE_DEFAULT.bio)}</p>
          <div class="profile-level" aria-hidden="true"><div class="profile-level__top"><span>Sample level progress</span><span>68%</span></div><div class="profile-level__bar"><span></span></div></div>
          <div class="profile-games" id="pv-games"></div>
          <div class="profile-badges" id="pv-badges"></div>
        </div>
        ${honestyLine()}
      </div>
    </div>
    <p class="profile-preview-note"><b>Example data.</b> This builder sample uses the art deco frame from the site's style set, not a screenshot of the bot card. The real /profile card is drawn on the <a href="/profile">Profile page</a>. Fixed example badges come from the Pulse Core catalogue. There is no live status on the site: PULSE never shows another person's live Roblox status or play history.</p>
  </div>
</div>
<script type="application/json" id="profile-data">${JSON.stringify({ achievements: ACHIEVEMENTS.map((a) => ({ id: a.id, name: a.name })) })}</script>`;
}

function quiz() {
  return `<form class="quiz-panel" id="quiz-form" novalidate aria-describedby="quiz-note">
  <div class="tag-row" style="justify-content:space-between;margin-bottom:16px"><span class="eyebrow">Three questions</span><span class="example-tag">Example · nothing is sent</span></div>
  ${QUIZ.questions.map((q, i) => `<fieldset class="quiz-q">
    <legend><span>0${i + 1}</span>${esc(q.text)}</legend>
    ${q.options.map((o, j) => `<label class="quiz-opt"><input type="radio" name="${q.id}" value="${o.type}"><span>${esc(o.text)}</span></label>`).join('\n    ')}
  </fieldset>`).join('\n  ')}
  <p class="small muted" id="quiz-note" style="margin-bottom:10px">PULSE never types players from a quiz. This is a light sample: your answers pick one of four sample play styles, and the result says what PULSE would really need to know.</p>
  <p class="quiz-error" id="quiz-error" role="alert" hidden></p>
  <div class="quiz-actions">
    <button type="submit" class="btn btn--primary">Show my sample type <span class="arr" aria-hidden="true">→</span></button>
    <button type="reset" class="btn btn--ghost" id="quiz-reset">Reset quiz</button>
  </div>
  <div class="quiz-result" id="quiz-result" aria-live="polite" hidden>
    <span class="quiz-result__tag" id="quiz-tag"></span>
    <h3 id="quiz-title"></h3>
    <p id="quiz-text"></p>
    <p class="quiz-result__knows" id="quiz-knows"></p>
  </div>
</form>
<script type="application/json" id="quiz-data">${JSON.stringify(QUIZ)}</script>`;
}

function playgroundPage() {
  const meta = pageMeta('playground');
  const body = `
${pageHero({
    eyebrow: 'Playground · example data', title: 'Try every PULSE demo with example data.',
    lead: 'No sign-in. No Roblox account. No data leaves this page. Five working demos and a wall of twelve cards use one fixed example player so you can feel how PULSE 2.4.0 reads before you add it.',
    crumbs: crumbs([['Home', '/'], ['Playground', '/playground']]),
    extra: `<nav class="jump-nav" aria-label="On this page"><a href="#timeline">Timeline</a><a href="#heatmap">Heatmap</a><a href="#profile">Profile builder</a><a href="#wrapped">Wrapped</a><a href="#quiz">Quiz</a><a href="#wall">Card wall</a><a href="#states">Card states</a><a href="#glossary">Glossary</a></nav>`,
  })}

<section class="section section--tight anchor-section" id="timeline" aria-labelledby="timeline-title">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Demo 01 · timeline</span><h2 id="timeline-title">A 7-day timeline you can poke.</h2><p>Example week: 300 counted minutes across 5 active days. Wednesday and Sunday are real gaps. Saturday has an 18m open play that is not counted yet.</p></div>
      <span class="example-tag">Example data</span>
    </div>
    <div class="demo-panel">
      ${timelineDemo()}
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="heatmap" aria-labelledby="heatmap-title">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Demo 02 · heatmap</span><h2 id="heatmap-title">An 8-week heatmap without the guesswork.</h2><p>Tap a cell to read its weekday, hour and sample minutes. On a keyboard, use the arrow keys to move through hours and days, or Home and End to jump.</p></div>
      <span class="example-tag">Example data</span>
    </div>
    <div class="demo-panel">
      ${heatmapDemo()}
    </div>
    <p class="small muted mt-12">The bot's real /heatmap uses up to 8 weeks of counted sessions, keeps a weekday-by-hour grid, names the busiest hour and weekday in words, and says “Not enough play time yet to see a pattern.” when data is sparse.</p>
  </div>
</section>

<section class="section anchor-section" id="profile" aria-labelledby="profile-title">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Demo 03 · profile builder</span><h2 id="profile-title">Build a sample PULSE profile.</h2><p>Type a name and bio, pick a banner, badges and three sample games. The preview card updates as you type. Nothing is saved or sent. <b>Friends only, example data</b>: the card shows what an approved friend could see in 2.4.0. There is no live status on the site, and never another person's live Roblox status or play history.</p></div>
      <span class="example-tag">Example data</span>
    </div>
    ${profileBuilder()}
  </div>
</section>

<section class="section section--mesh anchor-section" id="wrapped" aria-labelledby="wrapped-title">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Demo 04 · wrapped · live in 2.4.0</span><h2 id="wrapped-title">A wrapped card built from counted sessions only.</h2><p>PULSE Wrapped is live in bot 2.4.0. This is a fixed sample month, not generated from any account. Totals come from finished sessions; open plays are left out.</p></div>
      <span class="tag">Live in 2.4.0 · sample</span>
    </div>
    ${wrappedSample()}
  </div>
</section>

<section class="section anchor-section" id="quiz" aria-labelledby="quiz-title-h">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Demo 05 · quiz</span><h2 id="quiz-title-h">Which play style sounds like you?</h2><p>Three quick questions pick a sample type. It is a bit of fun with no tracking, and the result says what PULSE would really need: finished counted sessions.</p></div>
      <span class="example-tag">Example · no data sent</span>
    </div>
    ${quiz()}
  </div>
</section>

<section class="section anchor-section" id="wall" aria-labelledby="wall-title">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Card wall · example data</span><h2 id="wall-title">Twelve example cards. One glass style.</h2><p>Seven cards from the play and progress set plus five new 2.4.0 cards for /profile, /collection, /friends, /mydata and /history. All twelve use the same Pulse Glass 2 style and every card says example data on its face.</p></div>
      <span class="example-tag">Example data</span>
    </div>
    <div class="wall-grid wall-grid--cards reveal-group">
      ${cardWall().map((w) => `<div class="wall-item" data-wall="${w.id}">${w.html}</div>`).join('\n      ')}
    </div>
    <p class="small muted mt-12">The records board shows a date under each record. The achievements card shows 3 of 7 progress and 24 total. The goal card shows 2h 10m left this week. The streak card shows a 14-day mark row. The 2.4.0 cards add the profile hero, collection categories, friends hub, /mydata list and history hub. Nothing here is a real account.</p>
  </div>
</section>

<section class="section section--deep anchor-section" id="states" aria-labelledby="states-title">
  <div class="wrap">
    <div class="demo-head">
      <div><span class="eyebrow">Card states · example data</span><h2 id="states-title">Five written card states.</h2><p>Loading, empty first use, no match, failed and done. Each state has its own glyph and its own written copy, so a zero never looks like an error and an error never looks like a zero. An empty state says what to do next and never says “No data”.</p></div>
      <span class="example-tag">Example data</span>
    </div>
    <div class="state-grid reveal-group">
      ${stateCards()}
    </div>
    <p class="small muted mt-12">These are static samples of the copy PULSE uses for each state. No state on this page is live data.</p>
  </div>
</section>

<section class="section section--deep anchor-section" id="glossary" aria-labelledby="glossary-title">
  <div class="wrap wrap--narrow">
    <div class="demo-head">
      <div><span class="eyebrow">Glossary</span><h2 id="glossary-title">Five words PULSE uses carefully.</h2><p>Plain definitions, same as the engine and the cards.</p></div>
    </div>
    <dl class="glossary">
      ${GLOSSARY.map((g) => `<div><dt>${esc(g.term)}</dt><dd>${esc(g.def)}</dd></div>`).join('\n      ')}
    </dl>
    <p class="small muted mt-16">Want the numbers under the glass? <a href="/score">Open the Pulse Score calculator</a> or <a href="/commands">search all ${BOT_FACTS.slotsUsed} live commands</a>.</p>
  </div>
</section>

${ctaSection()}
`;
  return layout(meta, { body, activeKey: 'playground', scripts: ['pulse.js', 'demos.js'] });
}

/* ---------------------------------------------------------------- */
/* DISCOVER — radar + ask                                            */
/* ---------------------------------------------------------------- */
function askShot() {
  return `<div id="ask-shot" style="min-width:0">
  <div class="tag-row" style="justify-content:space-between;margin-bottom:10px"><span class="eyebrow">Pulse Glass 2 · /ask preview</span><span class="example-tag">Example data</span></div>
  <div class="ask-card">
    <div class="ask-card__head"><span class="ask-card__kicker"><span aria-hidden="true">●</span> ASK · GLASS 2 · PRIVATE</span><span class="tag tag--ghost">Example data</span></div>
    <h3>ASK AI</h3>
    <p class="ask-q"><span aria-hidden="true">›</span> ${esc(ASK_QA[0].q)}</p>
    <p class="ask-a">${esc(ASK_QA[0].a)}</p>
    <div class="ask-meta"><span>Source: your tracked facts only</span><span>Fallback: plain data answer</span></div>
    <div class="ask-foot"><span>Never includes the cookie, tokens or other members.</span><b>Private.</b></div>
  </div>
  <p class="small muted mt-8">Static sample card. /ask is live in bot 2.4.0; this sample uses fixed example facts, not a real account. The site never shows real player data or another person's live Roblox status.</p>
</div>`;
}

function discoverPage() {
  const meta = pageMeta('discover');
  const body = `
${pageHero({
    eyebrow: 'Discover · radar + ask', title: 'New games with a reason. Answers from your facts.',
    lead: 'Radar is the live 2.4.0 pick engine that explains itself. Ask AI is the live private chat that answers only from your own tracked facts, with a plain data fallback when AI is busy.',
    crumbs: crumbs([['Home', '/'], ['Discover', '/discover']]),
    extra: `<div class="page-hero__actions"><a class="btn btn--primary" href="#radar">See radar picks <span class="arr" aria-hidden="true">↓</span></a><a class="btn btn--ghost" href="#ask">Read six ask answers</a></div><div class="tag-row"><span class="tag">Radar: live in 2.4.0</span><span class="tag">Ask AI: live now</span><span class="tag tag--ghost">Example data on this page</span></div>`,
  })}

<section class="section section--tight anchor-section" id="radar" aria-labelledby="radar-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Radar · live in 2.4.0</span><h2 id="radar-title">Three picks. A reason and a method for each.</h2></div>
      <div class="section-head__more"><p class="lead">Every radar pick has to explain itself: one reason line tied to your own sessions, and one method line saying which game or session length it matched. No live trending numbers appear on this page.</p><span class="tag tag--preview">Fixed sample picks</span></div>
    </div>
    <div class="ask-layout">
      <div>
        <div class="tag-row" style="justify-content:space-between;margin-bottom:10px"><span class="eyebrow">Sample /radar card</span><span class="example-tag">Example data</span></div>
        ${gCardRadar()}
      </div>
      <div class="stack" style="gap:12px">
        <article class="info-card">
          <span class="eyebrow">How a pick is built</span>
          <ol class="clean-list clean-list--num mt-12">
            <li><b>Read the public trending list.</b> The same public Roblox Explore data that powers live /trending in 2.4.0.</li>
            <li><b>Remove what you know.</b> Games in your tracked sessions or in your pasted /played list are not shown as new to you.</li>
            <li><b>Match your own pattern.</b> Session length, usual hours and top-game tags shape the reason line.</li>
            <li><b>Print the method line.</b> Every pick names the match, so the suggestion is never a black box.</li>
          </ol>
        </article>
        <article class="info-card">
          <span class="eyebrow">Why the reason line matters</span>
          <p class="mt-8">Game recommendations often hide what they are based on. PULSE shows the match on the card, like “Match: Harbor Builder · session length 50m”. If radar has nothing honest to say, it says so instead of padding the list.</p>
          <div class="mt-12">${linkArrow('/commands', 'Search the live /trending command')}</div>
        </article>
      </div>
    </div>
    <div class="radar-grid mt-16 reveal-group">
      ${RADAR_PICKS.map((p, i) => `<article class="radar-card">
        <div class="radar-card__rank"><span class="radar-card__num">0${i + 1}</span><span class="tag tag--preview">${esc(p.badge)}</span></div>
        <h3>${esc(p.name)}</h3>
        <p><b>Reason:</b> ${esc(p.reason)}</p>
        <p class="radar-card__match">${esc(p.match)} · example data</p>
      </article>`).join('\n      ')}
    </div>
    <div class="method-line"><b>Method note</b><span>These three games and all match details are example data on this site. /radar is live in bot 2.4.0 with trending, upcoming, rated and keyword views, up to 5 games per page and a 10-minute cache. Live radar needs no cookie.</span></div>
  </div>
</section>

<section class="section section--deep anchor-section" id="ask" aria-labelledby="ask-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Ask AI · live now in 2.4.0</span><h2 id="ask-title">Ask your own data. Not the internet.</h2></div>
      <div class="section-head__more"><p class="lead">/ask is a private chat. It sends compact facts from your tracked sessions to the first AI provider that answers. If none answer, you still get a plain data summary. Six sample questions below use the fixed example week.</p><span class="example-tag">Example data</span></div>
    </div>
    <div class="ask-layout">
      ${askShot()}
      <div class="stack" style="gap:12px">
        <article class="info-card">
          <span class="eyebrow">What the AI sees</span>
          <ul class="clean-list clean-list--arrow mt-12">
            <li>Counted sessions, totals, active days, games, streaks and goal progress.</li>
            <li>Compact summary facts, not raw state files.</li>
            <li>Never the cookie, tokens, file paths or other members.</li>
          </ul>
        </article>
        <article class="info-card">
          <span class="eyebrow">Provider order</span>
          <div class="ask-flow mt-12">
            <div class="ask-flow__item"><span class="tag">1</span><div><h4>NVIDIA</h4><p>First choice when a key is set and the provider is not in a block window.</p></div></div>
            <div class="ask-flow__item"><span class="tag">2</span><div><h4>Gemini</h4><p>Second choice. A refused key is skipped only for its 10-minute block window.</p></div></div>
            <div class="ask-flow__item"><span class="tag">3</span><div><h4>Free public endpoint</h4><p>Paused automatically after a free-limit reply or HTTP 429.</p></div></div>
            <div class="ask-flow__item"><span class="tag tag--ghost">4</span><div><h4>Plain data answer</h4><p>When every AI provider is busy, /ask still shows your data summary.</p></div></div>
          </div>
          <p class="small muted mt-12">Identical questions are cached for 10 minutes. Ask a follow-up with the “Ask again” modal.</p>
        </article>
        <article class="info-card">
          <span class="eyebrow">Ask it in Discord</span>
          <p class="mt-8">Private card, 3–500 characters. Example values only:</p>
          ${chips(['/ask question:What does my week look like?', '/ask question:When do I usually play?'])}
          <p class="small muted mt-8">In 2.4.0 /ask answers only from your own linked account's tracked facts. PULSE 2.4.0 adds no new AI calls.</p>
        </article>
      </div>
    </div>
    <div class="section-head" style="margin-top:44px;margin-bottom:14px"><span class="eyebrow">Six sample questions · example data</span><h3 style="font-size:clamp(1.45rem,3vw,2rem)">What a good /ask answer looks like.</h3></div>
    <div class="ask-qa">
      ${ASK_QA.map((item, i) => `<details class="qa"${i === 0 ? ' open' : ''}>
        <summary>${esc(item.q)}</summary>
        <div class="qa__body">
          <p class="qa__answer">${esc(item.a)}</p>
          <div class="qa__meta"><span class="tag tag--ghost">Sample answer · example data</span>${chip(`/ask question:${item.q}`)}</div>
        </div>
      </details>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="live-discover-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Live today in 2.4.0</span><h2 id="live-discover-title">Discovery commands that work today.</h2></div>
      <div class="section-head__more"><p class="lead">/radar, /trending and /news are all live in bot 2.4.0 and read public Roblox data without a cookie.</p></div>
    </div>
    <div class="grid grid--2 reveal-group">
      <article class="info-card holo">
        <div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">↑</span><span class="tag">Live now</span></div>
        <h3 class="mt-12">/trending</h3>
        <p>Top 10 trending Roblox games with players now, move markers, NEW TO YOU or PLAYED labels and a new-only filter. Uses public Roblox Explore data with a random session id on both calls.</p>
        ${chips(['/trending filter:new'])}
      </article>
      <article class="info-card holo">
        <div class="tag-row" style="justify-content:space-between"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">›</span><span class="tag">Live now</span></div>
        <h3 class="mt-12">/news</h3>
        <p>Up to 3 recent official Roblox Developer Forum announcements with category and keyword filters. Link buttons such as “Read 1 →” open the source post.</p>
        ${chips(['/news category:updates query:event'])}
      </article>
    </div>
  </div>
</section>

${ctaSection()}
`;
  return layout(meta, { body, activeKey: 'discover' });
}

export { playgroundPage, discoverPage };
