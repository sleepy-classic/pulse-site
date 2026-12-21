/* OG share card template (1200x630) and the 720 px profile Share image template.
   Rendered by scripts/dev.mjs preview helpers / the cloud browser at /_og/<slug> and /_share/<lang>,
   captured into shots/og/<slug>.png and shots/share/, then converted to WebP.
   Reading matter on the 1200x630 card stays 60 px in from every edge, the headline is 6 to 10 words
   and the real data date sits in small type. */

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FONTS = `@font-face{font-family:"Familjen Grotesk";src:url("/assets/fonts/familjen-grotesk-latin.woff2") format("woff2");font-weight:400 700;font-style:normal;font-display:block}
@font-face{font-family:"Space Mono";src:url("/assets/fonts/space-mono-400-latin.woff2") format("woff2");font-weight:400;font-style:normal;font-display:block}
@font-face{font-family:"Space Mono";src:url("/assets/fonts/space-mono-700-latin.woff2") format("woff2");font-weight:700;font-style:normal;font-display:block}`;

export const OG_DATA_DATE = { iso: '2026-12-20', en: '20 Dec 2026', de: '20. Dez. 2026' };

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
  const plateB = 'PULSE GLASS 2 · LIVE 2.1.0';
  const footLeft = de ? '<b>Beispieldaten</b> in jedem Demo' : '<b>Example data</b> on every demo';
  const dateLine = `${de ? 'DATENSTAND' : 'DATA DATE'} · ${de ? '20. DEZ. 2026' : '20 DEC 2026'}`;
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
body{position:relative;font-family:"Familjen Grotesk","DejaVu Sans",sans-serif;background:#050B18;color:#EDF6FF}
.bg{position:absolute;inset:0;background:
radial-gradient(760px 460px at 90% 82%,rgba(34,211,238,.30),transparent 70%),
radial-gradient(700px 560px at 6% 10%,rgba(37,99,235,.40),transparent 70%),
radial-gradient(560px 380px at 52% 112%,rgba(14,116,144,.26),transparent 70%),
linear-gradient(160deg,#071224 0%,#050B18 55%,#04101f 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(125,211,252,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(125,211,252,.06) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:radial-gradient(circle at 56% 44%,#000 28%,rgba(0,0,0,.4) 72%,transparent 100%);mask-image:radial-gradient(circle at 56% 44%,#000 28%,rgba(0,0,0,.4) 72%,transparent 100%)}
.inner{position:absolute;inset:0;padding:60px 64px 60px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center;flex:none}
.brand{display:flex;align-items:center;gap:14px;font-size:26px;font-weight:700;letter-spacing:.2em;color:#F4F9FF;line-height:1}
.mark{width:36px;height:36px;border-radius:50%;position:relative;background:radial-gradient(circle at 38% 30%,#EAF7FF 0 10%,#7DD3FC 24%,#38BDF8 50%,#1D4ED8 80%,#0B2B6B 100%);box-shadow:0 0 26px rgba(56,189,248,.7);flex:none}
.mark::after{content:"";position:absolute;inset:12px;border-radius:50%;background:#041020}
.pill{font-family:"Space Mono",monospace;font-weight:700;font-size:13px;letter-spacing:.15em;color:#A5E3FF;border:1px solid rgba(125,211,252,.42);background:rgba(5,11,24,.5);padding:9px 18px;border-radius:999px;white-space:nowrap}
.main{flex:1;position:relative;margin-top:34px;padding-right:300px;min-height:0}
.kicker{font-family:"Space Mono",monospace;font-weight:700;font-size:15px;letter-spacing:.12em;text-transform:uppercase;color:#67D8FF;margin-bottom:16px;display:flex;align-items:center;gap:12px;white-space:nowrap;overflow:hidden}
.kicker::before{content:"";width:9px;height:9px;border-radius:50%;background:#67D8FF;box-shadow:0 0 14px #38BDF8;flex:none}
h1{font-size:${size}px;line-height:1.06;letter-spacing:-.025em;font-weight:700;color:#F4F9FF;max-width:800px}
.sub{margin-top:18px;font-size:22px;line-height:1.32;font-weight:600;color:#BBD4F0;max-width:740px}
.sub b{color:#EAF7FF;font-weight:700}
.right{position:absolute;right:0;top:0;width:246px;display:flex;flex-direction:column;align-items:center}
.tile{width:128px;height:128px;border-radius:36px;display:grid;place-items:center;background:radial-gradient(circle at 32% 24%,rgba(255,255,255,.92),rgba(125,211,252,.7) 26%,#38BDF8 56%,#2563EB 90%);box-shadow:0 0 64px rgba(56,189,248,.55),inset 0 -12px 26px rgba(8,30,80,.45),inset 0 8px 18px rgba(255,255,255,.38)}
.tile span{font-size:56px;line-height:1;font-weight:700;color:#04122b;text-shadow:0 0 18px rgba(234,247,255,.65)}
.plate{margin-top:20px;width:100%;padding:12px 8px 13px;border-radius:22px;border:1px solid rgba(125,211,252,.38);background:rgba(5,11,24,.58);text-align:center}
.plate b{display:block;font-family:"Space Mono",monospace;font-weight:700;font-size:14px;letter-spacing:.14em;color:#A5E3FF}
.plate span{display:block;margin-top:6px;font-family:"Space Mono",monospace;font-weight:700;font-size:12px;letter-spacing:.07em;color:#67D8FF;white-space:nowrap}
.foot{display:flex;justify-content:space-between;align-items:center;gap:16px;border-top:1px solid rgba(125,211,252,.22);padding-top:15px;font-size:19px;font-weight:500;color:#C7DBF5;flex:none}
.foot b{color:#F4F9FF;font-weight:700}
.foot .date{font-family:"Space Mono",monospace;font-size:12px;font-weight:700;letter-spacing:.13em;color:#9CC4EA;white-space:nowrap}
.foot .url{font-family:"Space Mono",monospace;font-size:15px;font-weight:700;letter-spacing:.05em;color:#67D8FF;white-space:nowrap}
</style>
</head>
<body>
<div class="bg"></div><div class="grid"></div>
<div class="inner">
  <div class="top">
    <div class="brand"><span class="mark"></span><span>PULSE</span></div>
    <div class="pill">${esc(pill)}</div>
  </div>
  <div class="main">
    <div class="kicker">${esc(kicker)}</div>
    <h1>${esc(title)}</h1>
    <p class="sub">${esc(sub)}</p>
    <div class="right">
      <div class="tile"><span aria-hidden="true">${esc(glyph)}</span></div>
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
    footA: 'Beispieldaten · 20. Dez 2026', footB: 'PULSE',
  } : {
    tag: 'EXAMPLE DATA', pill: 'PROFILE · 720 PX', title: 'ExamplePlayer', handle: '@exampleplayer · linked',
    level: 'Level 18 · 2,040 / 3,000 XP', pct: 68,
    bio: 'Evening builder. Mostly tycoons, sometimes a quick obby.',
    pin: 'Pinned favourite game: Harbor Builder',
    top: 'Top 3 games',
    games: [['Harbor Builder', '9 h 20 m', 58], ['Skyforge Tycoon', '5 h 05 m', 32], ['Neon Obby Rush', '2 h 35 m', 16]],
    stats: [['Best streak', '18 days'], ['Pulse Score', '77 / 100']],
    footA: 'Example data · 20 Dec 2026', footB: 'PULSE',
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
body{position:relative;font-family:"Familjen Grotesk","DejaVu Sans",sans-serif;background:#050B18;color:#EDF6FF}
.bg{position:absolute;inset:0;background:
radial-gradient(560px 420px at 96% 4%,rgba(56,189,248,.28),transparent 70%),
radial-gradient(520px 520px at 0% 96%,rgba(37,99,235,.34),transparent 72%),
linear-gradient(165deg,#081528 0%,#050B18 58%,#04101f 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(125,211,252,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(125,211,252,.05) 1px,transparent 1px);background-size:40px 40px;-webkit-mask-image:radial-gradient(circle at 50% 40%,#000 30%,transparent 100%);mask-image:radial-gradient(circle at 50% 40%,#000 30%,transparent 100%)}
.share{position:absolute;inset:0;padding:48px 48px 44px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}
.brand{display:flex;align-items:center;gap:12px;font-size:24px;font-weight:700;letter-spacing:.2em;line-height:1;color:#F4F9FF}
.mark{width:32px;height:32px;border-radius:50%;position:relative;background:radial-gradient(circle at 38% 30%,#EAF7FF 0 10%,#7DD3FC 24%,#38BDF8 50%,#1D4ED8 80%,#0B2B6B 100%);box-shadow:0 0 22px rgba(56,189,248,.7)}
.mark::after{content:"";position:absolute;inset:10px;border-radius:50%;background:#041020}
.pills{display:flex;gap:8px;align-items:center}
.pill{font-family:"Space Mono",monospace;font-weight:700;font-size:11px;letter-spacing:.14em;padding:8px 12px;border-radius:999px;white-space:nowrap}
.pill--tag{color:#04122b;background:#7DD3FC}
.pill--ghost{color:#A5E3FF;border:1px solid rgba(125,211,252,.42);background:rgba(5,11,24,.5)}
.banner{margin-top:26px;height:132px;border-radius:26px;position:relative;overflow:hidden;border:1px solid rgba(125,211,252,.34);background:linear-gradient(125deg,#0B2B6B 0%,#0E4A7A 40%,#0A2444 100%)}
.banner i{position:absolute;border-radius:50%;display:block}
.banner i:nth-child(1){width:260px;height:260px;right:-40px;top:-90px;background:radial-gradient(circle at 35% 35%,rgba(186,230,253,.8),rgba(56,189,248,.35) 45%,transparent 70%)}
.banner i:nth-child(2){width:180px;height:180px;left:-30px;bottom:-90px;background:radial-gradient(circle at 40% 30%,rgba(96,165,250,.65),transparent 68%)}
.banner i:nth-child(3){position:absolute;inset:0;border-radius:0;background-image:repeating-linear-gradient(90deg,rgba(125,211,252,.14) 0 1px,transparent 1px 28px),repeating-linear-gradient(0deg,rgba(125,211,252,.12) 0 1px,transparent 1px 28px);opacity:.6}
.head{display:flex;align-items:flex-end;gap:18px;margin-top:-44px;padding:0 8px;position:relative}
.avatar{width:104px;height:104px;border-radius:50%;flex:none;display:grid;place-items:center;font-size:42px;font-weight:700;color:#04122b;background:radial-gradient(circle at 34% 26%,#EAF7FF 0 12%,#7DD3FC 34%,#38BDF8 62%,#1D4ED8 100%);border:5px solid #071224;box-shadow:0 0 34px rgba(56,189,248,.5)}
.who{flex:1;padding-bottom:6px;min-width:0}
.who h1{font-size:38px;line-height:1.05;letter-spacing:-.02em;color:#F4F9FF}
.who span{display:block;margin-top:6px;font-family:"Space Mono",monospace;font-size:12px;letter-spacing:.08em;color:#8FBFE8}
.bio{margin-top:18px;font-size:21px;line-height:1.36;color:#DCEBFA;font-weight:500}
.pin{margin-top:14px;align-self:flex-start;font-size:17px;font-weight:600;color:#EAF7FF;border:1px solid rgba(125,211,252,.42);background:rgba(8,22,44,.7);border-radius:14px;padding:10px 14px}
.pin b{color:#7DD3FC}
.level{margin-top:18px;padding:16px 18px;border-radius:18px;border:1px solid rgba(125,211,252,.3);background:rgba(6,16,34,.62)}
.level .row{display:flex;justify-content:space-between;align-items:baseline;font-size:17px;font-weight:600;color:#DCEBFA}
.level .row b{font-family:"Space Mono",monospace;color:#7DD3FC;font-size:16px}
.bar{margin-top:10px;height:12px;border-radius:999px;background:rgba(125,211,252,.16);overflow:hidden}
.bar span{display:block;height:100%;width:68%;border-radius:999px;background:linear-gradient(90deg,#2563EB,#38BDF8 70%,#BAE6FD)}
.sub{margin-top:22px;font-family:"Space Mono",monospace;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#67D8FF}
.games{margin-top:10px;display:flex;flex-direction:column;gap:8px}
.grow{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;border:1px solid rgba(125,211,252,.22);background:rgba(6,16,34,.5)}
.grow .rank{font-family:"Space Mono",monospace;font-size:12px;color:#67D8FF;width:20px;flex:none}
.grow .name{flex:1;font-size:18px;font-weight:600;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.grow .mini{width:120px;height:8px;border-radius:999px;background:rgba(125,211,252,.16);overflow:hidden;flex:none}
.grow .mini i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#2563EB,#7DD3FC)}
.grow b{font-family:"Space Mono",monospace;font-size:15px;color:#EAF7FF;width:96px;text-align:right;flex:none;white-space:nowrap}
.stats{margin-top:14px;display:flex;gap:12px}
.stat{flex:1;padding:14px 16px;border-radius:16px;border:1px solid rgba(125,211,252,.26);background:rgba(6,16,34,.58)}
.stat span{display:block;font-family:"Space Mono",monospace;font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:#8FBFE8}
.stat b{display:block;margin-top:5px;font-size:22px;color:#F4F9FF;letter-spacing:-.01em}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(125,211,252,.22);padding-top:14px}
.foot span{font-size:14px;color:#BBD4F0;font-weight:500}
.foot b{font-family:"Space Mono",monospace;font-size:13px;letter-spacing:.2em;color:#67D8FF}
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
