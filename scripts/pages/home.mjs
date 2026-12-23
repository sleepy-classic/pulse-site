import { EXAMPLE, TIMELINE, FAQS, FAQ_DE, WHAT_CHANGED, SITE_VERSION, CONFIG, COMMANDS, BOT_FACTS, PAGES, DE_PAGES } from '../data.mjs';
import { esc, att, layout, pageMeta, inviteButton, inviteAskBlock, trustNote, ctaSection, linkArrow, heroStill, germanBlock, beatToggle } from '../ui.mjs';
import { cardStack } from '../cards.mjs';
import { OVERVIEW_LINES, OVERVIEW_LINES_DE } from '../overview.mjs';

/* Split-flap sample board (example data). Kept for the German home exports and older callers. */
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
    <div class="flap-group"><div class="flap-label"><span>${de ? 'Aktuelle Serie · Beispieldaten' : 'Current streak · example data'}</span><span>${de ? '12 Tage' : '12 days'}</span></div><div class="flap-row" aria-hidden="true">${row(de ? '12 Tage' : '12 days')}</div></div>
    <div class="flap-group"><div class="flap-label"><span>${de ? 'Pulse Score · Beispieldaten' : 'Pulse Score · example data'}</span><span>77 / 100</span></div><div class="flap-row" aria-hidden="true">${row('77 / 100')}</div></div>
  </div>`;
}

/* Isometric sample chart of the last 7 days, drawn inline as SVG (all shades of blue). */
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
    grid += `<line x1="${gx}" y1="228" x2="${gx + 66}" y2="192" stroke="color-mix(in srgb, var(--accent-bright) 18%, transparent)" stroke-width="1"/>`;
    grid += `<line x1="${gx - 26}" y1="196" x2="${gx + 40}" y2="232" stroke="color-mix(in srgb, var(--accent-bright) 13%, transparent)" stroke-width="1"/>`;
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
    bars += `<g><polygon points="${left}" fill="${m === 0 ? 'var(--surface)' : 'var(--accent-deep)'}"/><polygon points="${right}" fill="${m === 0 ? 'var(--bg)' : 'var(--accent-bright)'}"/><polygon points="${top}" fill="${m === 0 ? 'var(--surface)' : 'var(--accent-bright)'}" stroke="color-mix(in srgb, var(--fg) 55%, transparent)" stroke-width="1"/><text x="${px}" y="246" text-anchor="middle" font-family="Familjen Grotesk, monospace" font-size="11" font-weight="700" fill="var(--fg-2)">${labels[i]}</text></g>`;
  });
  const aria = de
    ? 'Isometrisches Beispiel-Balkendiagramm für die letzten 7 Tage: Montag 48 Minuten, Dienstag 36, Mittwoch 0, Donnerstag 62, Freitag 54, Samstag 100, Sonntag 0. Beispieldaten.'
    : 'Isometric example bar chart for the last 7 days: Monday 48 minutes, Tuesday 36, Wednesday 0, Thursday 62, Friday 54, Saturday 100, Sunday 0. Example data.';
  return `<figure class="iso-stage" aria-label="${aria}">
    <svg viewBox="0 0 420 266" role="img" aria-hidden="true" focusable="false">
      <defs><radialGradient id="isoGlow" cx="50%" cy="42%" r="58%"><stop offset="0%" stop-color="color-mix(in srgb, var(--accent-bright) 32%, transparent)"/><stop offset="100%" stop-color="transparent"/></radialGradient></defs>
      <ellipse cx="210" cy="160" rx="180" ry="102" fill="url(#isoGlow)"/>
      ${grid}${bars}
      <text x="404" y="252" text-anchor="end" font-family="Familjen Grotesk, monospace" font-size="11" font-weight="700" fill="var(--fg-2)">${de ? 'BEISPIELDATEN' : 'EXAMPLE DATA'}</text>
    </svg>
    <figcaption class="tag tag--ghost">${de ? 'Fenster: letzte 7 Tage · Mittwoch und Sonntag sind Lücken · Beispieldaten' : 'Window: last 7 days · Wednesday and Sunday are gaps · example data'}</figcaption>
  </figure>`;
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

const T = {
  en: {
    titleA: 'Your Roblox play time,', titleB: 'with a living pulse.',
    sub: 'PULSE tracks one Roblox player\'s play time, streaks and profile as a private Discord card. Read-only, opt-in, your own numbers only.',
    hub: 'Open the PULSE HUB',
    heroTutK: 'New here?', heroTut: 'Start the tutorial',
    heroProof: `Free · ${BOT_FACTS.commands} live commands · ${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files`,
    beatCaption: 'Example rhythm · resting session · 900 ms per beat',
    changedEyebrow: 'What changed', changedTitle: `New in site ${SITE_VERSION}.`,
    overviewEyebrow: 'Overview', overviewTitle: 'Every page, one tap away.',
    overviewLead: `All ${PAGES.filter((p) => !p.noindex).length + DE_PAGES.length} live pages in English and German sit in this one grid. Nothing is more than one tap away.`,
    overviewHome: 'Home', overviewTutorial: 'Tutorial',
    dayEyebrow: 'How PULSE sees your day', dayTitle: 'Your day, your week, your records.',
    dayLead: 'Three small example cards fill as you scroll: what counted today, how the week is going and your records. Fixed example data, not a real account.',
    dayExample: 'Example data',
    dayCards: [
      { k: 'Today', to: 100, line: 'Counted play today, after your first finished session.' },
      { k: 'Week', to: 300, line: 'Five active days and a top game, in one small card.' },
      { k: 'Records', to: 190, line: 'Best day, days in a row, best week and a 12 month best.' },
    ],
    dayAria: 'Example cards: today 1 h 40 min, this week 5 h 00 min, best day 3 h 10 min. Example data.',
    demoEyebrow: 'Example data · five cards', demoTitle: 'Five private cards, one pulse.',
    demoLead: 'Switch the tabs and watch one example card at a time. Fixed example data, not a real account.',
    beatTitle: 'A tracker keeps time. So the page beats.',
    beatLead: 'One resting rhythm runs the glow, the ECG trace and the glass heart: 900 ms per beat, about 66 a minute. It slows to 1400 ms in quiet sections and never rushes into alarm.',
    beat: [['Resting', '900 ms', 'about 66 beats a minute'], ['Quiet', '1400 ms', 'slower in quiet sections and empty states'], ['One clock', '1 rhythm', 'glow, trace and glass move together']],
    promiseEyebrow: 'The read-only promise', promiseTitle: 'It reads. It never acts.',
    promiseLead: 'Every Roblox request passes one allowlist in code. No buying, no trades, no launches, no messages, no friend requests.',
    promiseLink: 'Read the privacy page',
    promises: [['No buying', 'Never spends Robux or buys items.'], ['No trading', 'No trades, no catalog writes, no actions.'], ['No joining games', 'Never launches or joins a Roblox game.'], ['No Roblox messages', 'Never sends chats or private messages.'], ['No friend adds', 'Never adds friends or sends requests.']],
    faqEyebrow: 'Straight answers', faqTitle: 'No password. No write calls. No surprises.',
    faqMore: `Read all ${FAQS.length} answers`, faq: FAQS,
  },
  de: {
    titleA: 'Deine Roblox-Spielzeit,', titleB: 'mit einem lebendigen Puls.',
    sub: 'PULSE zeigt die Spielzeit, Serien und das Profil einer Roblox-Spielerin als private Discord-Karte. Nur Lesen, freiwillig, nur deine eigenen Zahlen.',
    hub: 'PULSE HUB öffnen',
    heroTutK: 'Neu hier?', heroTut: 'Starte das Tutorial',
    heroProof: `Kostenlos · ${BOT_FACTS.commands} Live-Befehle · ${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Testdateien`,
    beatCaption: 'Beispielrhythmus · ruhende Sitzung · 900 ms pro Schlag',
    changedEyebrow: 'Was neu ist', changedTitle: `Neu in Website ${SITE_VERSION}.`,
    overviewEyebrow: 'Übersicht', overviewTitle: 'Jede Seite, ein Tipp.',
    overviewLead: `Alle ${DE_PAGES.length} deutschen und ${PAGES.filter((p) => !p.noindex).length} englischen Seiten stehen in diesem einen Raster. Nichts ist weiter als einen Tipp entfernt.`,
    overviewHome: 'Start', overviewTutorial: 'Tutorial',
    dayEyebrow: 'Wie PULSE deinen Tag sieht', dayTitle: 'Dein Tag, deine Woche, deine Bestwerte.',
    dayLead: 'Drei kleine Beispielkarten füllen sich beim Scrollen: was heute gezählt wurde, wie die Woche läuft und deine Bestwerte. Feste Beispieldaten, kein echtes Konto.',
    dayExample: 'Beispieldaten',
    dayCards: [
      { k: 'Heute', to: 100, line: 'Gezählte Spielzeit heute, nach deiner ersten beendeten Sitzung.' },
      { k: 'Woche', to: 300, line: 'Fünf aktive Tage und ein Top-Spiel, in einer kleinen Karte.' },
      { k: 'Bestwerte', to: 190, line: 'Bester Tag, Tage in Folge, beste Woche und ein 12-Monats-Bestwert.' },
    ],
    dayAria: 'Beispielkarten: heute 1 h 40 min, diese Woche 5 h 00 min, bester Tag 3 h 10 min. Beispieldaten.',
    demoEyebrow: 'Beispieldaten · fünf Karten', demoTitle: 'Fünf private Karten, ein Puls.',
    demoLead: 'Wechsle die Tabs und sieh dir jeweils eine Beispielkarte an. Feste Beispieldaten, kein echtes Konto.',
    beatTitle: 'Ein Tracker hält die Zeit. Also schlägt die Seite.',
    beatLead: 'Ein ruhender Rhythmus treibt das Leuchten, die EKG-Linie und das Glasherz: 900 ms pro Schlag, etwa 66 pro Minute. In ruhigen Abschnitten wird er langsamer auf 1400 ms und hetzt nie in Alarm.',
    beat: [['Ruhe', '900 ms', 'etwa 66 Schläge pro Minute'], ['Ruhig', '1400 ms', 'langsamer in ruhigen Abschnitten und leeren Zuständen'], ['Eine Uhr', '1 Rhythmus', 'Leuchten, Linie und Glas bewegen sich zusammen']],
    promiseEyebrow: 'Das Nur-Lese-Versprechen', promiseTitle: 'Es liest. Es handelt nie.',
    promiseLead: 'Jede Roblox-Anfrage läuft durch eine Erlaubnisliste im Code. Kein Kaufen, kein Handeln, kein Starten, keine Nachrichten, keine Freundschaftsanfragen.',
    promiseLink: 'Datenschutzseite lesen',
    promises: [['Kein Kaufen', 'Gibt nie Robux aus und kauft keine Gegenstände.'], ['Kein Handeln', 'Keine Trades, keine Katalog-Schreibzugriffe, keine Aktionen.'], ['Kein Spiel-Beitritt', 'Startet und betritt nie ein Roblox-Spiel.'], ['Keine Roblox-Nachrichten', 'Sendet nie Chats oder private Nachrichten.'], ['Keine Freundschaftsanfragen', 'Fügt nie Freunde hinzu und sendet keine Anfragen.']],
    faqEyebrow: 'Klare Antworten', faqTitle: 'Kein Passwort. Keine Schreibzugriffe. Keine Überraschungen.',
    faqMore: `Alle ${FAQ_DE.length} Antworten lesen`, faq: FAQ_DE,
  },
};

function deHref(href) {
  if (href.startsWith('/features')) return '/de/features' + href.slice('/features'.length);
  if (href.startsWith('/tutorial')) return '/de/tutorial' + href.slice('/tutorial'.length);
  if (href === '/#overview') return '/de/#overview';
  return href;
}

function fmtMinutes(m) {
  const min = Math.max(0, Math.round(m));
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')} min`;
}

function dayStrip(lang) {
  const de = lang === 'de';
  const t = T[de ? 'de' : 'en'];
  const cards = t.dayCards.map((c, i) => `<article class="day-card glass lg-glow" data-day-card="${i}">
        <div class="day-card__ink">
          <div class="day-card__top"><span class="day-card__k">${esc(c.k)}</span><span class="example-tag">${esc(t.dayExample)}</span></div>
          <b class="day-card__num" data-day-num data-to="${c.to}" data-fill="${Math.min(100, Math.round(c.to / 3))}">${esc(fmtMinutes(c.to))}</b>
          <p class="day-card__line">${esc(c.line)}</p>
          <span class="day-card__bar" aria-hidden="true" style="--fill:${Math.min(100, Math.round(c.to / 3))}%"><i data-day-bar></i></span>
        </div>
      </article>`).join('\n      ');
  return `<section class="section section--tight" id="your-day" aria-labelledby="day-title" data-day-strip>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${esc(t.dayEyebrow)}</span><h2 id="day-title" data-settle>${esc(t.dayTitle)}</h2></div>
      <div class="section-head__more"><p class="lead">${esc(t.dayLead)}</p><span class="example-tag">${esc(t.dayExample)}</span></div>
    </div>
    <div class="day-strip" role="group" aria-label="${att(t.dayAria)}">
      ${cards}
    </div>
  </div>
</section>`;
}

function overviewSection(lang) {
  const de = lang === 'de';
  const t = T[de ? 'de' : 'en'];
  const base = de ? '/de' : '';
  let items;
  if (de) {
    const order = ['index', 'tutorial', ...DE_PAGES.map((p) => p.key).filter((k) => k !== 'index' && k !== 'tutorial')];
    const seen = new Set();
    items = order.filter((k) => { if (seen.has(k)) return false; seen.add(k); const p = DE_PAGES.find((x) => x.key === k); return !!p; }).map((k) => {
      const p = DE_PAGES.find((x) => x.key === k);
      return { key: k, href: p.path, label: k === 'index' ? t.overviewHome : p.short, line: OVERVIEW_LINES_DE[k] || OVERVIEW_LINES[k] || '', glyph: k === 'index' ? '●' : k === 'tutorial' ? '▸' : p.glyph };
    });
  } else {
    const order = ['index', 'tutorial', ...PAGES.filter((p) => !p.noindex).map((p) => p.slug).filter((k) => k !== 'index' && k !== 'tutorial')];
    const seen = new Set();
    items = order.filter((k) => { if (seen.has(k)) return false; seen.add(k); return !!PAGES.find((x) => x.slug === k && !x.noindex); }).map((k) => {
      const p = PAGES.find((x) => x.slug === k);
      return { key: k, href: p.path, label: k === 'index' ? t.overviewHome : p.short, line: OVERVIEW_LINES[k] || '', glyph: p.glyph };
    });
  }
  const cards = items.map((it) => `<a class="overview-card glass${it.key === 'tutorial' ? ' overview-card--pick' : ''}" href="${att(it.href)}" data-overview-key="${att(it.key)}">
        <span class="overview-card__glyph" aria-hidden="true">${esc(it.glyph)}</span>
        <span class="overview-card__body"><b>${esc(it.label)}</b><small>${esc(it.line)}</small></span>
        <span class="arr" aria-hidden="true">→</span>
      </a>`).join('\n      ');
  return `<section class="section section--tight overview-section" id="overview" aria-labelledby="overview-title" data-overview>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${esc(t.overviewEyebrow)}</span><h2 id="overview-title" data-settle>${esc(t.overviewTitle)}</h2></div>
      <div class="section-head__more"><p class="lead">${esc(t.overviewLead)}</p><span class="tag tag--ghost">${de ? 'Deutsch & Englisch' : 'English & Deutsch'}</span></div>
    </div>
    <nav class="overview-grid reveal-group" aria-label="${de ? 'Seitenübersicht' : 'Page overview'}">
      ${cards}
    </nav>
  </div>
</section>`;
}

export function homePage(lang = 'en') {
  const de = lang === 'de';
  const t = T[de ? 'de' : 'en'];
  const meta = de ? DE_PAGES.find((p) => p.key === 'index') : pageMeta('index');
  const base = de ? '/de' : '';
  const changed = WHAT_CHANGED.map((c) => ({ ...c, href: de ? deHref(c.href) : c.href, cardTitle: de && c.titleDe ? c.titleDe : c.title, cardText: de && c.textDe ? c.textDe : c.text }));
  const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <h1 class="hero-title" id="hero-title">
        <span class="hero-line"><span class="k-word k-word--accent" style="--i:0">${esc(de ? 'Deine' : 'Your')}</span> <span class="k-word k-word--accent" style="--i:1">${esc(de ? 'Roblox-Spielzeit,' : 'Roblox')}</span></span>
        <span class="hero-line"><span class="k-word" style="--i:2">${esc(de ? 'mit' : 'play')}</span> <span class="k-word" style="--i:3">${esc(de ? 'einem' : 'time,')}</span> <span class="k-word" style="--i:4">${esc(de ? 'lebendigen' : 'with')}</span> <span class="k-word k-word--accent" style="--i:5">${esc(de ? 'Puls.' : 'a living pulse.')}</span></span>
      </h1>
      <p class="hero-sub">${esc(t.sub)}</p>
      <div class="hero-cta-row">
        <div class="btn-row hero-actions">
          ${inviteButton(de ? 'Zu Discord hinzufügen' : 'Add PULSE to Discord', 'btn btn--primary btn--lg')}
          <a class="btn btn--primary btn--lg" href="${base}/hub">${esc(t.hub)} <span class="arr" aria-hidden="true">→</span></a>
        </div>
        <p class="hero-proof trust-note trust-note--hero"><span class="hero-proof__line">${esc(t.heroProof)}</span><span class="sr-only">${de ? 'Kostenlos · Freiwillig · Nur Lesen · Nur deine eigenen Zahlen.' : 'Free · Opt-in · Read-only · Your own numbers only.'}</span></p>
      </div>
      <a class="hero-tutorial glass" href="${base}/tutorial" data-hero-tutorial><span class="hero-tutorial__mark" aria-hidden="true">▸</span><span><b>${esc(t.heroTutK)}</b> ${esc(t.heroTut)}</span><span class="arr" aria-hidden="true">→</span></a>
      <div class="beat-row beat-row--hero">
        <span class="beat-pulse" aria-hidden="true"></span>
        <p class="beat-caption">${esc(t.beatCaption)}</p>
        ${beatToggle(lang)}
      </div>
    </div>
    <figure class="hero-stage glass lg-glow" data-hero-stage>
      <div class="hero-hub" data-hero-hub>
        <div class="hero-hub__top"><span class="mono">/hub · ${de ? 'Beispiel' : 'sample'}</span><span class="hero-hub__tag example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <p class="hero-hub__hi">${de ? 'Guten Abend, ExamplePlayer' : 'Good evening, ExamplePlayer'}</p>
        <p class="hero-hub__sub">${de ? 'Bereit zum Spielen · Ortszeit 19:42' : 'Ready to play · local time 19:42'}</p>
        <div class="hero-hub__stats">
          <div class="hero-hub__stat"><span>${de ? 'Heute' : 'Today'}</span><b>1 h 40 min</b></div>
          <div class="hero-hub__stat"><span>${de ? 'Serie' : 'Streak'}</span><b>${de ? '12 Tage' : '12 days'}</b></div>
          <div class="hero-hub__stat"><span>${de ? 'Woche' : 'Week'}</span><b>5 h 00 min</b></div>
        </div>
        <div class="hero-hub__foot"><span class="hero-hub__dot" aria-hidden="true"></span><span class="hero-hub__sub">${de ? 'Nur Lesen · nur deine Zahlen' : 'Read-only · your own numbers'}</span></div>
      </div>
      <div class="hero-pulse" aria-hidden="true">
        <svg viewBox="0 0 480 90" preserveAspectRatio="none" focusable="false"><path class="hero-pulse__line" d="M0 62 H120 l14 -22 l16 40 l18 -58 l20 52 l16 -12 H360 l12 -14 l12 28 l14 -14 H480"/></svg>
      </div>
      <figcaption class="sr-only">${de ? 'Beispiel-HUB-Karte mit Beispieldaten: heute 1 h 40 min, Serie 12 Tage, Woche 5 h 00 min.' : 'Sample HUB card with example data: today 1 h 40 min, streak 12 days, week 5 h 00 min.'}</figcaption>
    </figure>
  </div>
</section>

<section class="section section--tight what-changed-section" id="what-changed" aria-labelledby="what-changed-title">
  <div class="wrap">
    <div class="what-changed">
      <div class="what-changed__head"><span class="eyebrow">${esc(t.changedEyebrow)}</span><h2 id="what-changed-title" data-settle>${esc(t.changedTitle)}</h2></div>
      <div class="what-changed__grid">
        ${changed.map((c, i) => `<article class="what-changed__item"><span class="what-changed__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${esc(c.cardTitle)}</h3><p>${esc(c.cardText)}</p><a class="link-arrow" href="${att(c.href)}">${de ? 'Mehr lesen' : 'Read more'} <span class="arr" aria-hidden="true">→</span></a></article>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>

${dayStrip(lang)}

${overviewSection(lang)}

<section class="section section--tight" id="demo" aria-labelledby="demo-title">
  <div class="wrap section-head section-head--split">
    <div class="stack"><span class="eyebrow">${esc(t.demoEyebrow)}</span><h2 id="demo-title" data-settle>${esc(t.demoTitle)}</h2></div>
    <div class="section-head__more"><p class="lead">${esc(t.demoLead)}</p><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
  </div>
  <div class="wrap hero-demo">${cardStack(lang)}</div>
</section>

<section class="section section--tight beat-section" id="heartbeat" aria-labelledby="beat-title">
  <div class="wrap beat-explain">
    <div class="stack">
      <h2 id="beat-title" data-settle>${esc(t.beatTitle)}</h2>
      <p class="lead">${esc(t.beatLead)}</p>
    </div>
    <dl class="beat-register">
      ${t.beat.map(([a, b, c]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd><span>${esc(c)}</span></div>`).join('\n      ')}
    </dl>
  </div>
</section>

<section class="section section--tight" id="promise" aria-labelledby="promise-title">
  <div class="wrap">
    <div class="section-head section-head--split reveal-group" style="margin-bottom:20px">
      <div class="stack" style="gap:8px"><span class="eyebrow">${esc(t.promiseEyebrow)}</span><h2 id="promise-title" data-settle>${esc(t.promiseTitle)}</h2></div>
      <div class="section-head__more"><p class="small muted" style="max-width:46ch">${esc(t.promiseLead)}</p><a class="link-arrow" href="${de ? '/de/datenschutz' : '/privacy'}">${esc(t.promiseLink)} <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="promise-strip reveal">
      ${t.promises.map(([title, d]) => `<div class="promise" title="${att(d)}"><span class="promise__x" aria-hidden="true">×</span><span>${esc(title)}</span></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--tight invite-strip-section" aria-label="${de ? 'Was PULSE braucht' : 'What PULSE asks for'}">
  <div class="wrap invite-strip glass">${inviteAskBlock(lang)}${trustNote(lang)}</div>
</section>

${germanBlock(lang)}

<section class="section section--mesh" id="home-faq" aria-labelledby="home-faq-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${esc(t.faqEyebrow)}</span><h2 id="home-faq-title" data-settle>${esc(t.faqTitle)}</h2></div>
      <div class="section-head__more"><a class="btn btn--ghost btn--sm" href="${base}/faq">${esc(t.faqMore)} <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="faq-list reveal-group">
      ${t.faq.slice(0, 4).map((f, i) => `<details class="faq-item"${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><div class="faq-item__body"><p>${esc(f.a)}</p></div></details>`).join('\n      ')}
    </div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'index', scripts: ['pulse.js'] });
}
