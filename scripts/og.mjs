/* OG share card template (1200x630) and the 720 px profile Share image template.
   Rendered by scripts/dev.mjs preview helpers / the cloud browser at /_og/<slug> and /_share/<lang>,
   captured into shots/og/<slug>.png and shots/share/, then converted to WebP.
   Reading matter on the 1200x630 card stays 60 px in from every edge, the headline is 6 to 10 words
   and the real data date sits in small type. */

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FONTS = `@font-face{font-family:"Familjen Grotesk";src:url("/assets/fonts/familjen-grotesk-latin.woff2") format("woff2");font-weight:400 700;font-style:normal;font-display:block}
@font-face{font-family:"Anybody";src:url("/assets/fonts/anybody-variable-latin.woff2") format("woff2");font-weight:100 900;font-stretch:50% 150%;font-style:normal;font-display:block}`;

export const OG_DATA_DATE = { iso: '2026-12-22', en: '22 Dec 2026', de: '22. Dez. 2026' };

export function ogHtml(meta) {
  const de = meta.lang === 'de';
  const title = meta.ogSub || meta.title || '';
  const glyph = meta.glyph || '●';
  const kicker = meta.kicker || '';
  const pill = de ? 'KEIN PASSWORT · KEINE EMOJI' : 'NO PASSWORD · NO EMOJI';
  const sub = de
    ? 'Privater Nur-Lese-Discord-Bot. Alle Zahlen auf dieser Seite sind Beispieldaten.'
    : 'Private, read-only Discord bot. Every number on this site is example data.';
  const plateA = de ? 'NUR BEISPIELDATEN' : 'EXAMPLE DATA ONLY';
  const plateB = 'LIVING HEARTBEAT · 900 MS';
  const footLeft = de ? '<b>Beispieldaten</b> in jedem Demo' : '<b>Example data</b> on every demo';
  const dateLine = `${de ? 'DATENSTAND' : 'DATA DATE'} · ${de ? '22. DEZ. 2026' : '22 DEC 2026'}`;
  const size = title.length > 56 ? 48 : title.length > 42 ? 54 : 60;
  return `<!doctype html>
<html lang="${de ? 'de' : 'en'}">
<head>
<meta charset="utf-8">
<title>PULSE OG · ${esc(meta.slug)}</title>
<style>
${FONTS}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{position:relative;font-family:"Familjen Grotesk","DejaVu Sans",sans-serif;background:var(--bg);color:var(--fg)}
.bg{position:absolute;inset:0;background:
radial-gradient(700px 500px at 88% 76%,color-mix(in srgb, var(--accent-bright) 32%, transparent),transparent 70%),
radial-gradient(760px 540px at 8% 6%,color-mix(in srgb, var(--accent-deep) 46%, transparent),transparent 72%),
radial-gradient(520px 380px at 50% 115%,color-mix(in srgb, var(--accent-bright) 16%, transparent),transparent 70%),
linear-gradient(160deg,var(--bg) 0%,var(--bg) 55%,var(--bg) 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(color-mix(in srgb, var(--fg) 5%, transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb, var(--fg) 5%, transparent) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:radial-gradient(circle at 56% 44%,var(--bg) 28%,color-mix(in srgb, var(--palette-ink) 40%, transparent) 72%,transparent 100%);mask-image:radial-gradient(circle at 56% 44%,var(--bg) 28%,color-mix(in srgb, var(--palette-ink) 40%, transparent) 72%,transparent 100%)}
.inner{position:absolute;inset:0;padding:60px 64px 60px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center;flex:none}
.brand{display:flex;align-items:center;gap:14px;font-family:"Anybody",sans-serif;font-stretch:94%;font-size:26px;font-weight:700;letter-spacing:.16em;color:var(--fg);line-height:1}
.mark{width:38px;height:38px;border:1px solid color-mix(in srgb, var(--fg) 34%, transparent);border-radius:2px;background:color-mix(in srgb, var(--palette-ink) 72%, transparent);display:grid;place-items:center;flex:none}
.mark svg{display:block}
.pill{font-family:"Familjen Grotesk",sans-serif;font-weight:700;font-size:13px;letter-spacing:.12em;color:var(--fg);border:1px solid color-mix(in srgb, var(--fg) 30%, transparent);background:color-mix(in srgb, var(--palette-ink) 55%, transparent);padding:9px 16px;border-radius:2px;white-space:nowrap}
.main{flex:1;position:relative;margin-top:30px;padding-right:330px;min-height:0}
.kicker{font-family:"Familjen Grotesk",sans-serif;font-weight:700;font-size:15px;letter-spacing:.13em;text-transform:uppercase;color:var(--accent-bright);margin-bottom:16px;display:flex;align-items:center;gap:12px;white-space:nowrap;overflow:hidden}
.kicker::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--accent-bright);box-shadow:0 0 16px color-mix(in srgb, var(--accent-bright) 90%, transparent);flex:none}
h1{font-family:"Anybody",sans-serif;font-stretch:94%;font-size:${size}px;line-height:1.06;letter-spacing:-.02em;font-weight:700;color:var(--fg);max-width:790px}
.sub{margin-top:18px;font-size:22px;line-height:1.32;font-weight:500;color:var(--fg-2);max-width:730px}
.sub b{color:var(--fg);font-weight:700}
.right{position:absolute;right:0;top:0;width:300px;display:flex;flex-direction:column;align-items:center}
.heart{width:300px;height:196px;border-radius:3px;overflow:hidden;border:1px solid color-mix(in srgb, var(--fg) 18%, transparent);background:var(--bg);box-shadow:0 0 58px color-mix(in srgb, var(--accent-bright) 32%, transparent)}
.heart img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.plate{margin-top:16px;width:100%;padding:11px 8px 12px;border-radius:2px;border:1px solid color-mix(in srgb, var(--fg) 22%, transparent);background:color-mix(in srgb, var(--palette-ink) 62%, transparent);text-align:center}
.plate b{display:block;font-family:"Familjen Grotesk",sans-serif;font-weight:700;font-size:13px;letter-spacing:.14em;color:var(--fg)}
.plate span{display:block;margin-top:5px;font-family:"Familjen Grotesk",sans-serif;font-weight:700;font-size:12px;letter-spacing:.09em;color:var(--accent-bright);white-space:nowrap}
.foot{display:flex;justify-content:space-between;align-items:center;gap:16px;border-top:1px solid color-mix(in srgb, var(--fg) 16%, transparent);padding-top:15px;font-size:19px;font-weight:500;color:var(--fg-2);flex:none}
.foot b{color:var(--fg);font-weight:700}
.foot .date{font-family:"Familjen Grotesk",sans-serif;font-size:12px;font-weight:700;letter-spacing:.12em;color:var(--accent-bright);white-space:nowrap}
.foot .url{font-family:"Familjen Grotesk",sans-serif;font-size:15px;font-weight:700;letter-spacing:.04em;color:var(--accent-bright);white-space:nowrap}
</style>
</head>
<body>
<div class="bg"></div><div class="grid"></div>
<div class="inner">
  <div class="top">
    <div class="brand"><span class="mark"><svg viewBox="0 0 38 38" width="38" height="38" aria-hidden="true"><path d="M1 21h9l4-9 5 16 4-7h14" fill="none" stroke="var(--accent-bright)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg></span><span>PULSE</span></div>
    <div class="pill">${esc(pill)}</div>
  </div>
  <div class="main">
    <div class="kicker">${esc(kicker)}</div>
    <h1>${esc(title)}</h1>
    <p class="sub">${esc(sub)}</p>
    <div class="right">
      <div class="heart"><img src="/assets/img/hero-bg.webp" alt=""></div>
      <div class="plate"><b>${esc(plateA)}</b><span>${esc(plateB)}</span></div>
    </div>
  </div>
  <div class="foot"><span>${footLeft}</span><span class="date">${esc(dateLine)}</span><span class="url">pulse-li3x7n.freebuff.site</span></div>
</div>
</body>
</html>`;
}

/* 720 x 960 profile Share image template. Fixed example data, labelled in the image.
   The bot sends the same layout as pulse-profile.png, 720 px wide and under 600 KB. */
export function profileShareHtml(lang = 'en') {
  const de = lang === 'de';
  const p = de ? {
    tag: 'BEISPIELDATEN', pill: 'PROFIL · 720 PX', title: 'ExamplePlayer', handle: '@exampleplayer · verknüpft',
    level: 'Level 18 · 2.040 / 3.000 XP', pct: 68,
    bio: 'Abendbauer. Meist Tycoons, manchmal ein kurzes Obby.',
    pin: 'Angeheftetes Lieblingsspiel: Harbor Builder',
    top: 'Top 3 Spiele',
    games: [['Harbor Builder', '9 h 20 m', 58], ['Skyforge Tycoon', '5 h 05 m', 32], ['Neon Obby Rush', '2 h 35 m', 16]],
    stats: [['Beste Serie', '18 Tage'], ['Pulse Score', '77 / 100']],
    footA: 'Beispieldaten · 21. Dez 2026', footB: 'PULSE',
  } : {
    tag: 'EXAMPLE DATA', pill: 'PROFILE · 720 PX', title: 'ExamplePlayer', handle: '@exampleplayer · linked',
    level: 'Level 18 · 2,040 / 3,000 XP', pct: 68,
    bio: 'Evening builder. Mostly tycoons, sometimes a quick obby.',
    pin: 'Pinned favourite game: Harbor Builder',
    top: 'Top 3 games',
    games: [['Harbor Builder', '9 h 20 m', 58], ['Skyforge Tycoon', '5 h 05 m', 32], ['Neon Obby Rush', '2 h 35 m', 16]],
    stats: [['Best streak', '18 days'], ['Pulse Score', '77 / 100']],
    footA: 'Example data · 21 Dec 2026', footB: 'PULSE',
  };
  return `<!doctype html>
<html lang="${de ? 'de' : 'en'}">
<head>
<meta charset="utf-8">
<title>PULSE Share · ${p.title}</title>
<style>
${FONTS}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:720px;height:960px;overflow:hidden}
body{position:relative;font-family:"Familjen Grotesk","DejaVu Sans",sans-serif;background:var(--bg);color:var(--fg)}
.bg{position:absolute;inset:0;background:
radial-gradient(560px 420px at 96% 4%,color-mix(in srgb, var(--fg-2) 28%, transparent),transparent 70%),
radial-gradient(520px 520px at 0% 96%,color-mix(in srgb, var(--accent) 34%, transparent),transparent 72%),
linear-gradient(165deg,var(--bg) 0%,var(--bg) 58%,var(--bg) 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(color-mix(in srgb, var(--fg-2) 5%, transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb, var(--fg-2) 5%, transparent) 1px,transparent 1px);background-size:40px 40px;-webkit-mask-image:radial-gradient(circle at 50% 40%,var(--bg) 30%,transparent 100%);mask-image:radial-gradient(circle at 50% 40%,var(--bg) 30%,transparent 100%)}
.share{position:absolute;inset:0;padding:48px 48px 44px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}
.brand{display:flex;align-items:center;gap:12px;font-size:24px;font-weight:700;letter-spacing:.2em;line-height:1;color:var(--fg)}
.mark{width:32px;height:32px;border-radius:50%;position:relative;background:radial-gradient(circle at 38% 30%,var(--fg) 0 10%,var(--fg-2) 24%,var(--fg-2) 50%,var(--accent) 80%,var(--surface) 100%);box-shadow:0 0 22px color-mix(in srgb, var(--fg-2) 70%, transparent)}
.mark::after{content:"";position:absolute;inset:10px;border-radius:50%;background:var(--bg)}
.pills{display:flex;gap:8px;align-items:center}
.pill{font-family:"Space Mono",monospace;font-weight:700;font-size:11px;letter-spacing:.14em;padding:8px 12px;border-radius:999px;white-space:nowrap}
.pill--tag{color:var(--bg);background:var(--fg-2)}
.pill--ghost{color:var(--fg);border:1px solid color-mix(in srgb, var(--fg-2) 42%, transparent);background:color-mix(in srgb, var(--palette-ink) 50%, transparent)}
.banner{margin-top:26px;height:132px;border-radius:26px;position:relative;overflow:hidden;border:1px solid color-mix(in srgb, var(--fg-2) 34%, transparent);background:linear-gradient(125deg,var(--surface) 0%,var(--surface-2) 40%,var(--surface) 100%)}
.banner i{position:absolute;border-radius:50%;display:block}
.banner i:nth-child(1){width:260px;height:260px;right:-40px;top:-90px;background:radial-gradient(circle at 35% 35%,color-mix(in srgb, var(--fg) 80%, transparent),color-mix(in srgb, var(--fg-2) 35%, transparent) 45%,transparent 70%)}
.banner i:nth-child(2){width:180px;height:180px;left:-30px;bottom:-90px;background:radial-gradient(circle at 40% 30%,color-mix(in srgb, var(--fg-2) 65%, transparent),transparent 68%)}
.banner i:nth-child(3){position:absolute;inset:0;border-radius:0;background-image:repeating-linear-gradient(90deg,color-mix(in srgb, var(--fg-2) 14%, transparent) 0 1px,transparent 1px 28px),repeating-linear-gradient(0deg,color-mix(in srgb, var(--fg-2) 12%, transparent) 0 1px,transparent 1px 28px);opacity:.6}
.head{display:flex;align-items:flex-end;gap:18px;margin-top:-44px;padding:0 8px;position:relative}
.avatar{width:104px;height:104px;border-radius:50%;flex:none;display:grid;place-items:center;font-size:42px;font-weight:700;color:var(--bg);background:radial-gradient(circle at 34% 26%,var(--fg) 0 12%,var(--fg-2) 34%,var(--fg-2) 62%,var(--accent) 100%);border:5px solid var(--bg);box-shadow:0 0 34px color-mix(in srgb, var(--fg-2) 50%, transparent)}
.who{flex:1;padding-bottom:6px;min-width:0}
.who h1{font-size:38px;line-height:1.05;letter-spacing:-.02em;color:var(--fg)}
.who span{display:block;margin-top:6px;font-family:"Space Mono",monospace;font-size:12px;letter-spacing:.08em;color:var(--fg-2)}
.bio{margin-top:18px;font-size:21px;line-height:1.36;color:var(--fg);font-weight:500}
.pin{margin-top:14px;align-self:flex-start;font-size:17px;font-weight:600;color:var(--fg);border:1px solid color-mix(in srgb, var(--fg-2) 42%, transparent);background:color-mix(in srgb, var(--palette-ink) 70%, transparent);border-radius:14px;padding:10px 14px}
.pin b{color:var(--fg-2)}
.level{margin-top:18px;padding:16px 18px;border-radius:18px;border:1px solid color-mix(in srgb, var(--fg-2) 30%, transparent);background:color-mix(in srgb, var(--palette-ink) 62%, transparent)}
.level .row{display:flex;justify-content:space-between;align-items:baseline;font-size:17px;font-weight:600;color:var(--fg)}
.level .row b{font-family:"Space Mono",monospace;color:var(--fg-2);font-size:16px}
.bar{margin-top:10px;height:12px;border-radius:999px;background:color-mix(in srgb, var(--fg-2) 16%, transparent);overflow:hidden}
.bar span{display:block;height:100%;width:68%;border-radius:999px;background:linear-gradient(90deg,var(--accent),var(--fg-2) 70%,var(--fg))}
.sub{margin-top:22px;font-family:"Space Mono",monospace;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--fg-2)}
.games{margin-top:10px;display:flex;flex-direction:column;gap:8px}
.grow{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;border:1px solid color-mix(in srgb, var(--fg-2) 22%, transparent);background:color-mix(in srgb, var(--palette-ink) 50%, transparent)}
.grow .rank{font-family:"Space Mono",monospace;font-size:12px;color:var(--fg-2);width:20px;flex:none}
.grow .name{flex:1;font-size:18px;font-weight:600;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.grow .mini{width:120px;height:8px;border-radius:999px;background:color-mix(in srgb, var(--fg-2) 16%, transparent);overflow:hidden;flex:none}
.grow .mini i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--accent),var(--fg-2))}
.grow b{font-family:"Space Mono",monospace;font-size:15px;color:var(--fg);width:96px;text-align:right;flex:none;white-space:nowrap}
.stats{margin-top:14px;display:flex;gap:12px}
.stat{flex:1;padding:14px 16px;border-radius:16px;border:1px solid color-mix(in srgb, var(--fg-2) 26%, transparent);background:color-mix(in srgb, var(--palette-ink) 58%, transparent)}
.stat span{display:block;font-family:"Space Mono",monospace;font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:var(--fg-2)}
.stat b{display:block;margin-top:5px;font-size:22px;color:var(--fg);letter-spacing:-.01em}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;border-top:1px solid color-mix(in srgb, var(--fg-2) 22%, transparent);padding-top:14px}
.foot span{font-size:14px;color:var(--fg);font-weight:500}
.foot b{font-family:"Space Mono",monospace;font-size:13px;letter-spacing:.2em;color:var(--fg-2)}
</style>
</head>
<body>
<div class="bg"></div><div class="grid"></div>
<div class="share">
  <div class="top">
    <div class="brand"><span class="mark"></span><span>PULSE</span></div>
    <div class="pills"><span class="pill pill--tag">${p.tag}</span><span class="pill pill--ghost">${p.pill}</span></div>
  </div>
  <div class="banner" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="head">
    <div class="avatar" aria-hidden="true">E</div>
    <div class="who"><h1>${p.title}</h1><span>${p.handle}</span></div>
  </div>
  <p class="bio">${p.bio}</p>
  <div class="pin"><b>▸</b> ${p.pin}</div>
  <div class="level">
    <div class="row"><span>${p.level}</span><b>${p.pct}%</b></div>
    <div class="bar" aria-hidden="true"><span style="width:${p.pct}%"></span></div>
  </div>
  <div class="sub">${p.top}</div>
  <div class="games">
    ${p.games.map(([name, time, share], i) => `<div class="grow"><span class="rank">0${i + 1}</span><span class="name">${name}</span><span class="mini" aria-hidden="true"><i style="width:${share}%"></i></span><b>${time}</b></div>`).join('\n    ')}
  </div>
  <div class="stats">
    ${p.stats.map(([k, v]) => `<div class="stat"><span>${k}</span><b>${v}</b></div>`).join('\n    ')}
  </div>
  <div class="foot"><span>${p.footA}</span><b>${p.footB}</b></div>
</div>
</body>
</html>`;
}
