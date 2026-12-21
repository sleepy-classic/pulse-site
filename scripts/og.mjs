/* OG share card template (1200x630), rendered by scripts/dev.mjs at /_og/<slug>
   and captured by the cloud browser into shots/og/<slug>.png, then converted to WebP. */

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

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
  const plateB = 'PULSE GLASS 2 · LIVE 0.11.0';
  const foot = de ? '<b>Beispieldaten</b> in jedem Demo' : '<b>Example data</b> on every demo';
  const size = title.length > 56 ? 50 : title.length > 42 ? 55 : 62;
  return `<!doctype html>
<html lang="${de ? 'de' : 'en'}">
<head>
<meta charset="utf-8">
<title>PULSE OG · ${esc(meta.slug)}</title>
<style>
@font-face{font-family:"Familjen Grotesk";src:url("/assets/fonts/familjen-grotesk-latin.woff2") format("woff2");font-weight:400 700;font-style:normal;font-display:block}
@font-face{font-family:"Space Mono";src:url("/assets/fonts/space-mono-400-latin.woff2") format("woff2");font-weight:400;font-style:normal;font-display:block}
@font-face{font-family:"Space Mono";src:url("/assets/fonts/space-mono-700-latin.woff2") format("woff2");font-weight:700;font-style:normal;font-display:block}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{position:relative;font-family:"Familjen Grotesk","DejaVu Sans",sans-serif;background:#050B18;color:#EDF6FF}
.bg{position:absolute;inset:0;background:
radial-gradient(760px 460px at 90% 82%,rgba(34,211,238,.30),transparent 70%),
radial-gradient(700px 560px at 6% 10%,rgba(37,99,235,.40),transparent 70%),
radial-gradient(560px 380px at 52% 112%,rgba(14,116,144,.26),transparent 70%),
linear-gradient(160deg,#071224 0%,#050B18 55%,#04101f 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(125,211,252,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(125,211,252,.06) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:radial-gradient(circle at 56% 44%,#000 28%,rgba(0,0,0,.4) 72%,transparent 100%);mask-image:radial-gradient(circle at 56% 44%,#000 28%,rgba(0,0,0,.4) 72%,transparent 100%)}
.inner{position:absolute;inset:0;padding:38px 64px 30px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}
.brand{display:flex;align-items:center;gap:16px;font-size:27px;font-weight:700;letter-spacing:.2em;color:#F4F9FF}
.mark{width:38px;height:38px;border-radius:50%;position:relative;background:radial-gradient(circle at 38% 30%,#EAF7FF 0 10%,#7DD3FC 24%,#38BDF8 50%,#1D4ED8 80%,#0B2B6B 100%);box-shadow:0 0 26px rgba(56,189,248,.7)}
.mark::after{content:"";position:absolute;inset:13px;border-radius:50%;background:#041020}
.pill{font-family:"Space Mono",monospace;font-weight:700;font-size:14px;letter-spacing:.16em;color:#A5E3FF;border:1px solid rgba(125,211,252,.42);background:rgba(5,11,24,.5);padding:10px 20px;border-radius:999px;white-space:nowrap}
.main{flex:1;position:relative;margin-top:58px;padding-right:300px}
.kicker{font-family:"Space Mono",monospace;font-weight:700;font-size:16px;letter-spacing:.13em;text-transform:uppercase;color:#67D8FF;margin-bottom:22px;display:flex;align-items:center;gap:12px;white-space:nowrap}
.kicker::before{content:"";width:9px;height:9px;border-radius:50%;background:#67D8FF;box-shadow:0 0 14px #38BDF8;flex:none}
h1{font-size:${size}px;line-height:1.06;letter-spacing:-.025em;font-weight:700;color:#F4F9FF;max-width:800px}
.sub{margin-top:22px;font-size:23px;line-height:1.34;font-weight:600;color:#BBD4F0;max-width:740px}
.sub b{color:#EAF7FF;font-weight:700}
.right{position:absolute;right:66px;top:88px;width:246px;display:flex;flex-direction:column;align-items:center}
.tile{width:134px;height:134px;border-radius:38px;display:grid;place-items:center;background:radial-gradient(circle at 32% 24%,rgba(255,255,255,.92),rgba(125,211,252,.7) 26%,#38BDF8 56%,#2563EB 90%);box-shadow:0 0 64px rgba(56,189,248,.55),inset 0 -12px 26px rgba(8,30,80,.45),inset 0 8px 18px rgba(255,255,255,.38)}
.tile span{font-size:60px;line-height:1;font-weight:700;color:#04122b;text-shadow:0 0 18px rgba(234,247,255,.65)}
.plate{margin-top:22px;width:100%;padding:12px 10px 13px;border-radius:22px;border:1px solid rgba(125,211,252,.38);background:rgba(5,11,24,.58);text-align:center}
.plate b{display:block;font-family:"Space Mono",monospace;font-weight:700;font-size:14px;letter-spacing:.15em;color:#A5E3FF}
.plate span{display:block;margin-top:6px;font-family:"Space Mono",monospace;font-weight:700;font-size:12px;letter-spacing:.08em;color:#67D8FF;white-space:nowrap}
.foot{display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(125,211,252,.22);padding-top:16px;font-size:20px;font-weight:500;color:#C7DBF5}
.foot b{color:#F4F9FF;font-weight:700}
.foot .url{font-family:"Space Mono",monospace;font-size:16px;font-weight:700;letter-spacing:.06em;color:#67D8FF}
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
  <div class="foot"><span>${foot}</span><span class="url">pulse-li3x7n.freebuff.site</span></div>
</div>
</body>
</html>`;
}
