/* PULSE 3.5.0 live scene: one canvas, one shader, one animation loop, capped at 60 fps.
   Baked glass heart light layer (hero-bg.webp) recombined in the fragment shader with a height-field
   normal, refraction offset, rim fresnel, one bright edge line, chromatic fringe, frost taps, film
   grain, volumetric haze, an ECG trace, slow parallax light layers, drifting beam and a scroll
   colour shift. Beat clock is shared with the page through --beat-phase and --beat-level.
   Quality tiers step down pixel density, blur taps and geometry after a lasting drop (over 1 s).
   Real devices stop at tier 1, so the scene keeps moving; software renderers (and reduced motion
   or save data) use the still WebP poster. Pauses when the tab is hidden. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var canvas = doc.getElementById('pulse-field');
  if (!canvas) return;
  var reduceQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  function saveData() { return !!(conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))); }
  function reduced() { return !!(reduceQ && reduceQ.matches); }
  var TIERS = {
    3: { factor: 1.5, taps: 4 },
    2: { factor: 1.0, taps: 2 },
    1: { factor: 0.62, taps: 0 },
    0: null
  };
  var state = { tier: 2, floorTier: 1, gl: null, prog: null, u: {}, tex: null, texReady: false, beat: true, phase: 0, last: 0, lastDraw: 0, raf: 0, running: false, hidden: false, scrollY: 0, scrollMax: 1, vw: 0, vh: 0, dpr: 1, anchor: null, anchorDoc: null, pointerX: 0, pointerY: 0, frames: 0, frameAcc: 0, slowAcc: 0, winStart: 0, degradedAt: 0, hasHeart: false, beatMs: 900, quiet: false, quietLevel: 0 };

  var VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}';
  var FRAG = [
    'precision highp float;',
    'uniform vec2 uRes;uniform float uTime;uniform float uBeat;uniform float uPhase;uniform float uScroll;',
    'uniform vec4 uHeartRect;uniform float uHasHeart;uniform sampler2D uHeart;uniform vec2 uTexSize;',
    'uniform float uTaps;uniform vec2 uPointer;uniform float uFade;',
    'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}',
    'float fbm(vec2 p){return 0.64*noise(p)+0.36*noise(p*2.03+vec2(4.7,1.3));}',
    'float luma(vec3 c){return dot(c,vec3(0.299,0.587,0.114));}',
    'float ecg(float x){float t=fract(x);float y=0.0;y-=0.55*exp(-pow((t-0.16)/0.022,2.0));y+=1.28*exp(-pow((t-0.20)/0.016,2.0));y-=0.42*exp(-pow((t-0.235)/0.020,2.0));y+=0.11*exp(-pow((t-0.32)/0.055,2.0));return y;}',
    'void main(){',
    ' vec2 fr=gl_FragCoord.xy;vec2 p=fr/uRes;vec2 ap=p;ap.x*=uRes.x/max(uRes.y,1.0);',
    ' vec3 col=vec3(0.022,0.014,0.011);',
    ' float sh=p.y+uScroll*1.6;',
    ' vec3 steel=mix(vec3(0.020,0.014,0.012),vec3(0.085,0.045,0.034),smoothstep(0.0,1.0,sh*0.7));',
    ' col=mix(col,steel,0.55);',
    ' float haze=fbm(vec2(p.x*2.2+uTime*0.012,p.y*3.1-uScroll*2.2));',
    ' col+=vec3(0.085,0.024,0.016)*smoothstep(0.42,0.95,haze)*(0.45+uBeat*0.45);',
    ' float paraFar=fbm(vec2(p.x*1.15-uTime*0.006,p.y*1.9-uScroll*1.05));',
    ' float paraMid=fbm(vec2(p.x*2.6+uTime*0.010+uScroll*0.35,p.y*4.2-uScroll*2.4));',
    ' col+=vec3(0.105,0.030,0.015)*smoothstep(0.50,0.96,paraFar)*(0.42+0.28*uScroll+0.20*uBeat);',
    ' col+=vec3(0.080,0.022,0.032)*smoothstep(0.56,0.98,paraMid)*(0.30+0.24*uScroll+0.16*uBeat);',
    // Site 4.0.0: slower drifting colour fields (rose and teal) and a soft caustic shimmer on top.
    ' float drift=fbm(vec2(p.x*0.85-uTime*0.005+3.1,p.y*1.15+uTime*0.004));',
    ' col+=mix(vec3(0.055,0.022,0.075),vec3(0.012,0.060,0.070),p.x)*smoothstep(0.42,0.92,drift)*(0.30+0.15*uScroll);',
    ' float caust=fbm(vec2(p.x*4.6+uTime*0.020,p.y*5.4-uTime*0.013));',
    ' float shimmer=pow(smoothstep(0.60,0.99,caust),2.0);',
    ' col+=vec3(0.22,0.090,0.065)*shimmer*(0.09+0.09*uBeat)*(0.6+0.4*uScroll);',
    ' float beam=exp(-pow((p.x-0.5+0.26*sin(uTime*0.055+uScroll*2.2)+0.08*sin(uTime*0.021))*2.1,2.0));',
    ' col+=vec3(0.34,0.080,0.040)*beam*(0.08+0.07*uBeat)*(0.55+0.45*uScroll);',
    ' vec2 dp=vec2(p.x*3.1-uScroll*0.9-uTime*0.008,p.y*2.3-uScroll*1.7);',
    ' float dust=smoothstep(0.86,1.0,fbm(dp));',
    ' col+=vec3(0.48,0.17,0.10)*dust*0.16;',
    ' vec3 scrollTint=mix(vec3(0.0),vec3(0.038,0.013,0.026),smoothstep(0.0,1.0,uScroll));',
    ' col+=scrollTint*(0.35+0.40*haze);',
    ' vec2 hc=uHasHeart>0.5?(uHeartRect.xy+uHeartRect.zw*0.5)/uRes:vec2(0.72,0.64-uScroll*0.35);',
    ' vec2 hd=(p-hc)*vec2(uRes.x/max(uRes.y,1.0),1.0);',
    ' float dist=length(hd);',
    ' float glow=exp(-dist*dist*4.2);',
    ' col+=vec3(0.62,0.075,0.042)*glow*(0.16+uBeat*0.48);',
    ' col+=vec3(0.50,0.070,0.040)*exp(-dist*dist*1.55)*(0.10+0.10*uBeat);',
    ' col+=vec3(0.30,0.035,0.02)*exp(-dist*3.4)*(0.10+uBeat*0.14);',
    ' float baseY=0.085+uScroll*0.10;',
    ' float wave=0.032*ecg(p.x*2.35-uPhase*1.0);',
    ' float lineD=abs(p.y-(baseY+wave));',
    ' float lineW=1.2/max(uRes.y,1.0);',
    ' float line=smoothstep(lineW,0.0,lineD);',
    ' float lineGlow=exp(-lineD*90.0);',
    ' col+=vec3(1.0,0.34,0.26)*(line*0.30+lineGlow*0.09)*(0.55+uBeat*0.45);',
    ' vec2 g=fr+vec2(fract(uTime)*17.0,uTime*3.0);',
    ' float grain=hash(floor(g))-0.5;',
    ' col+=grain*0.032;',
    ' if(uHasHeart>0.5){',
    '  vec2 lp=(fr-uHeartRect.xy)/max(uHeartRect.zw,vec2(1.0));',
    '  if(lp.x>0.0&&lp.x<1.0&&lp.y>0.0&&lp.y<1.0){',
    '   float imgA=uTexSize.x/max(uTexSize.y,1.0);float rectA=uHeartRect.z/max(uHeartRect.w,1.0);',
    '   vec2 uv=lp;',
    '   if(rectA>imgA){uv.y=0.5+(lp.y-0.5)*(imgA/rectA);}else{uv.x=0.5+(lp.x-0.5)*(rectA/imgA);}',
    '   float zoom=1.0+0.030*uBeat;',
    '   vec2 q=(uv-0.5)/zoom+0.5+vec2(0.0,0.0035*uBeat)+uPointer*0.006;',
    '   vec2 tx=1.0/max(uTexSize,vec2(1.0));',
    '   vec3 c0=texture2D(uHeart,q).rgb;',
    '   float h0=luma(c0);',
    '   float hx=luma(texture2D(uHeart,q+vec2(tx.x*1.5,0.0)).rgb);',
    '   float hy=luma(texture2D(uHeart,q+vec2(0.0,tx.y*1.5)).rgb);',
    '   vec2 n=vec2(hx-h0,hy-h0)*4.2+(q-0.5)*0.36;',
    '   float rim=smoothstep(0.16,0.52,length(lp-0.5));',
    '   vec3 base=c0;',
    '   float edge=rim*smoothstep(0.03,0.30,h0);',
    '   if(uTaps>1.5){',
    '    base.r=mix(base.r,texture2D(uHeart,q+n*0.012).r,0.50*rim);',
    '    base.b=mix(base.b,texture2D(uHeart,q-n*0.012).b,0.50*rim);',
    '    vec3 blur=texture2D(uHeart,q+vec2(tx.x*2.0,0.0)).rgb+texture2D(uHeart,q-vec2(tx.x*2.0,0.0)).rgb+texture2D(uHeart,q+vec2(0.0,tx.y*2.0)).rgb+texture2D(uHeart,q-vec2(0.0,tx.y*2.0)).rgb;',
    '    base=mix(base,blur*0.25,0.30*rim);',
    '   } else if(uTaps>0.5){',
    '    base.r=mix(base.r,texture2D(uHeart,q+n*0.008).r,0.36*rim);',
    '    base.b=mix(base.b,texture2D(uHeart,q-n*0.008).b,0.36*rim);',
    '    base=mix(base,texture2D(uHeart,q+vec2(tx.x*1.6,0.0)).rgb,0.14*rim);',
    '   }',
    '   float fres=pow(clamp(length(n)*1.35,0.0,1.0),2.0);',
    '   base+=vec3(1.0,0.78,0.68)*fres*(0.11+0.12*uBeat);',
    '   float inner=smoothstep(0.18,0.82,h0);',
    '   base+=vec3(1.0,0.18,0.10)*inner*(0.07+0.24*uBeat);',
    '   float sweep=exp(-pow((lp.x*0.8+lp.y*0.6-0.55-uBeat*0.22)*4.0,2.0));',
    '   base+=vec3(1.0,0.72,0.58)*sweep*inner*(0.10+0.24*uBeat);',
    '   base.r=mix(base.r,base.r+edge*0.22,0.8);',
    '   vec2 e=smoothstep(vec2(0.0),vec2(0.18),lp)*(1.0-smoothstep(vec2(0.82),vec2(1.0),lp));',
    '   float mask=e.x*e.y*uFade;',
    '   vec3 lit=max(base,vec3(0.0));',
    '   base=max(base,vec3(0.0));',
    '   col+=base*mask*(0.94+0.22*inner);',
    '   col+=vec3(0.55,0.06,0.035)*mask*inner*(0.10+0.34*uBeat);',
    '  }',
    ' }',
    ' col=col/(col+vec3(0.92));',
    ' float vig=1.0-0.34*pow(length((p-0.5)*vec2(1.05,1.0))*1.35,2.0);',
    ' col*=clamp(vig,0.55,1.0);',
    ' gl_FragColor=vec4(pow(max(col,0.0),vec3(0.92)),1.0);',
    '}'
  ].join('\n');

  function stepTier() {
    if (state.tier <= Math.max(1, state.floorTier || 0)) return;
    state.tier -= 1;
    state.degradedAt = performance.now();
    state.frameAcc = 0; state.frames = 0; state.slowAcc = 0; state.winStart = performance.now();
    if (state.tier === 0) { goStill(); return; }
    resizeCanvas();
  }
  function goStill() {
    state.running = false;
    if (state.raf) cancelAnimationFrame(state.raf); state.raf = 0;
    root.classList.remove('has-live');
    root.dataset.bg = 'still';
    canvas.style.display = 'none';
    root.style.setProperty('--beat-level', '0');
  }
  function resizeCanvas() {
    var tier = TIERS[state.tier];
    if (!tier) return;
    var cssW = Math.max(320, window.innerWidth || root.clientWidth || 390);
    var cssH = Math.max(320, window.innerHeight || root.clientHeight || 844);
    var dpr = Math.min(window.devicePixelRatio || 1, tier.factor);
    var scale = dpr / Math.max(window.devicePixelRatio || 1, 1);
    var pixelRatio = (window.devicePixelRatio || 1) * scale;
    if (state.tier === 3) pixelRatio = Math.min(pixelRatio, 1.5);
    if (state.tier === 1) pixelRatio = Math.min(pixelRatio, 0.62);
    state.dpr = pixelRatio;
    state.vw = cssW; state.vh = cssH;
    var w = Math.max(160, Math.round(cssW * pixelRatio));
    var h = Math.max(160, Math.round(cssH * pixelRatio));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    if (state.gl) state.gl.viewport(0, 0, w, h);
    state.scrollMax = Math.max(1, (doc.documentElement.scrollHeight || 2000) - cssH);
    var anchor = doc.querySelector('[data-heart-anchor]');
    state.hasHeart = !!(anchor && state.gl);
    if (anchor) {
      var r = anchor.getBoundingClientRect();
      state.anchorDoc = { x: r.left, w: r.width, h: r.height, top: r.top + (window.pageYOffset || window.scrollY || 0) };
    } else { state.anchorDoc = null; }
    state.scrollY = window.scrollY || window.pageYOffset || 0;
  }
  function loadTexture() {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        var gl = state.gl; if (!gl) return resolve();
        var tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch (e) {}
        state.tex = tex; state.texReady = true; state.texSize = [img.naturalWidth || 1200, img.naturalHeight || 648];
        resolve();
      };
      img.onerror = function () { resolve(); };
      img.src = '/assets/img/hero-bg.webp';
    });
  }
  function compile(gl) {
    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { return null; }
      return s;
    }
    var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return null;
    var p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    return p;
  }
  /* Resting rhythm 900 ms; quiet sections, past-hero scroll and empty states slow to 1400 ms. Never faster. */
  function updateTempo() {
    var viewH = state.vh || window.innerHeight || 844;
    var near;
    if (state.hasHeart && state.anchorDoc) {
      var sy = state.anchorDoc.top - state.scrollY;
      near = sy + state.anchorDoc.h > viewH * 0.06 && sy < viewH * 0.94;
    } else {
      near = state.scrollY < viewH * 0.85;
    }
    var quiet = root.dataset.quiet === '1' || !near;
    var ms = quiet ? 1400 : 900;
    if (ms !== state.beatMs) {
      state.beatMs = ms;
      root.style.setProperty('--beat', ms + 'ms');
      root.dataset.tempo = quiet ? 'quiet' : 'rest';
    }
  }
  function beatEnv(phase) {
    var p = phase - Math.floor(phase);
    function g(c, w) { var d = (p - c) / w; return Math.exp(-d * d); }
    return Math.min(1, g(0.11, 0.052) + 0.34 * g(0.31, 0.08));
  }
  function draw(ts) {
    var gl = state.gl; if (!gl || !state.prog) return;
    var tier = TIERS[state.tier]; if (!tier) return;
    var w = canvas.width, h = canvas.height;
    gl.useProgram(state.prog);
    var u = state.u;
    gl.uniform2f(u.uRes, w, h);
    gl.uniform1f(u.uTime, (ts || 0) * 0.001);
    updateTempo();
    var env = state.beat ? beatEnv(state.phase) : 0;
    gl.uniform1f(u.uBeat, env);
    gl.uniform1f(u.uPhase, state.phase);
    gl.uniform1f(u.uScroll, Math.min(1, Math.max(0, state.scrollY / state.scrollMax)));
    gl.uniform1f(u.uTaps, tier.taps);
    gl.uniform2f(u.uPointer, state.pointerX, state.pointerY);
    var hx = 0, hy = 0, hw = 0, hh = 0, fade = 1;
    if (state.hasHeart && state.anchorDoc) {
      var sy = state.anchorDoc.top - state.scrollY;
      hx = state.anchorDoc.x * state.dpr;
      hy = (state.vh - (sy + state.anchorDoc.h)) * state.dpr;
      hw = state.anchorDoc.w * state.dpr;
      hh = state.anchorDoc.h * state.dpr;
      fade = sy > state.vh ? 0 : (sy + state.anchorDoc.h < 0 ? 0 : 1);
    }
    gl.uniform4f(u.uHeartRect, hx, hy, hw, hh);
    gl.uniform1f(u.uHasHeart, (state.hasHeart && state.texReady && fade > 0) ? 1 : 0);
    gl.uniform1f(u.uFade, fade);
    gl.uniform2f(u.uTexSize, state.texSize ? state.texSize[0] : 1200, state.texSize ? state.texSize[1] : 648);
    if (state.tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, state.tex); gl.uniform1i(u.uHeart, 0); }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    root.style.setProperty('--beat-phase', state.phase.toFixed(3));
    root.style.setProperty('--beat-level', env.toFixed(3));
  }
  var FRAME_CAP = 1000 / 60;
  function loop(ts) {
    state.raf = 0;
    if (!state.running || state.hidden || !state.beat) return;
    if (!state.lastDraw || ts - state.lastDraw >= FRAME_CAP - 1.5) {
      var dt = state.last ? Math.min(120, ts - state.last) : 16.7;
      state.last = ts; state.lastDraw = ts;
      updateTempo();
      state.phase += dt / state.beatMs;
      draw(ts);
      /* Quality tier: a lasting drop (over 1 s) steps down density, blur taps and geometry together.
         Real devices stop at tier 1 so motion never freezes on a phone. */
      if (ts - state.winStart > 1100) {
        var avg = state.frames ? state.frameAcc / state.frames : 16;
        if (state.tier > 0 && (avg > 23 || state.slowAcc > 340) && state.degradedAt + 900 < ts) {
          stepTier();
          if (!state.running) return;
        }
        state.winStart = ts; state.frameAcc = 0; state.slowAcc = 0; state.frames = 0;
      }
      if (dt > 0) { state.frameAcc += dt; state.frames++; if (dt > 26) state.slowAcc += dt; }
    }
    state.raf = requestAnimationFrame(loop);
  }
  function start() {
    if (state.running || !state.prog) return;
    if (!state.beat || state.hidden || reduced() || saveData()) return;
    state.running = true; state.last = 0; state.lastDraw = 0; state.winStart = performance.now();
    state.frameAcc = 0; state.frames = 0; state.slowAcc = 0;
    root.classList.add('has-live');
    state.raf = requestAnimationFrame(loop);
  }
  function stop() {
    state.running = false;
    if (state.raf) cancelAnimationFrame(state.raf); state.raf = 0;
    root.style.setProperty('--beat-level', '0');
    if (state.prog) draw(performance.now());
  }
  function init() {
    if (reduced() || saveData()) { root.dataset.bg = 'still'; root.classList.remove('has-live'); return; }
    var gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
    if (!gl) { root.dataset.bg = 'still'; return; }
    state.gl = gl;
    var dbg = gl.getExtension('WEBGL_debug_renderer_info');
    var renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : '';
    /* Lowest tier on software or 2 GB devices: the still WebP of the same frame, no shader work. */
    var tier = 3;
    if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) tier = 0;
    else if ((window.innerWidth || 390) <= 700) tier = 2;
    var mem = navigator.deviceMemory || 8;
    if (mem <= 2) tier = Math.min(tier, 1);
    state.tier = tier;
    state.floorTier = 1;
    if (tier === 0) { goStill(); return; }
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); goStill(); }, false);
    state.beat = root.dataset.beat !== 'off';
    resizeCanvas();
    /* Build in steps so first paint has already happened and no task passes 50 ms. */
    setTimeout(function () {
      state.prog = compile(gl);
      if (!state.prog) { root.dataset.bg = 'still'; return; }
      state.u = {};
      ['uRes','uTime','uBeat','uPhase','uScroll','uHeartRect','uHasHeart','uHeart','uTexSize','uTaps','uPointer','uFade'].forEach(function (n) {
        state.u[n] = gl.getUniformLocation(state.prog, n);
      });
      var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(state.prog, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
      setTimeout(function () {
        if (!state.hasHeart) { state.texReady = true; state.texSize = [1200, 648]; finishInit(); return; }
        loadTexture().then(finishInit);
      }, 0);
    }, 0);
    function finishInit() {
      if (!state.prog) return;
      resizeCanvas();
      state.beat = root.dataset.beat !== 'off';
      if (state.beat && !reduced() && !saveData()) { root.classList.add('has-live'); draw(performance.now()); start(); }
      else { root.classList.remove('has-live'); draw(performance.now()); }
    }
    var scrollTick = false;
    window.addEventListener('scroll', function () {
      if (scrollTick) return; scrollTick = true;
      requestAnimationFrame(function () {
        scrollTick = false;
        state.scrollY = window.scrollY || 0;
        if (!state.running && state.beat && state.prog && state.hidden === false) draw(performance.now());
      });
    }, { passive: true });
    window.addEventListener('resize', function () {
      if (!state.prog) return;
      resizeCanvas();
      if (!state.running) draw(performance.now());
    }, { passive: true });
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { if (state.prog && !state.running) { resizeCanvas(); draw(performance.now()); } });
      ro.observe(root);
    }
    document.addEventListener('visibilitychange', function () {
      state.hidden = document.hidden;
      if (state.hidden) {
        if (state.raf) cancelAnimationFrame(state.raf); state.raf = 0; state.running = false;
      } else if (state.beat && !reduced() && !saveData() && state.prog) { start(); }
    });
    window.addEventListener('pulsebeat', function (e) {
      state.beat = !!(e.detail && e.detail.on);
      if (!state.beat) stop();
      else if (!reduced() && !saveData()) { root.classList.add('has-live'); start(); }
    });
    if (reduceQ && reduceQ.addEventListener) reduceQ.addEventListener('change', function () {
      if (reduced()) { stop(); goStill(); }
    });
    if (conn && conn.addEventListener) conn.addEventListener('change', function () { if (saveData()) goStill(); });
    if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      window.addEventListener('pointermove', function (e) {
        state.pointerX = (e.clientX / Math.max(1, state.vw)) * 2 - 1;
        state.pointerY = 1 - (e.clientY / Math.max(1, state.vh)) * 2;
      }, { passive: true });
    }
  }
  /* Expose a tiny API for the perf runner and page beat control. */
  window.__pulseScene = { get tier() { return state.tier; }, get floorTier() { return state.floorTier; }, get running() { return state.running; }, get hasHeart() { return state.hasHeart; } };
  setTimeout(init, 0);
})();
