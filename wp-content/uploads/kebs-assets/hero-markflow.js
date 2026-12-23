// "The mark becomes a flow": geometry from the official KEBS mark (assets/kebs-mark.svg, scaled to a 52 x 58 frame), reinterpreted in teal.
// mountMarkFlow(el)          — hero: oversized, cropped, extruded matte-satin petals in a slow 22s loop; flattens and fades on scroll.
// mountMarkDecor(el, kind)   — 2D echoes for sections: 'transition' | 'lifecycle' | 'kais' | 'workflow' | 'cta' | 'crmHero' | 'crmProblem' | 'crmFeatures' | 'crmWorkflow' | 'crmSupporting' | 'crmConnected'.
// The logo asset itself is never altered; these are abstract derivatives.
const P = [
  'M24.3534 0.0162L17.188 7.1816L17.188 17.4598C17.1889 18.2026 16.8609 18.9078 16.2921 19.3856C15.7233 19.8634 14.9722 20.065 14.2406 19.936L6.1855 18.5149L0 24.7004L14.01 27.1715C16.5756 27.6243 19.21 26.9186 21.2057 25.244C23.2013 23.5694 24.3538 21.0975 24.3534 18.4923Z',
  'M27.6466 0.0162L34.812 7.1816L34.812 17.4598C34.8111 18.2026 35.1391 18.9078 35.7079 19.3856C36.2767 19.8634 37.0278 20.065 37.7594 19.936L45.8145 18.5149L52 24.7004L37.99 27.1715C35.4244 27.6243 32.79 26.9186 30.7943 25.244C28.7987 23.5694 27.6462 21.0975 27.6466 18.4923Z',
  'M24.3534 58.0938L17.188 50.9259L17.188 40.6477C17.1881 39.9053 16.8598 39.2009 16.2911 38.7236C15.7224 38.2463 14.9717 38.0451 14.2406 38.174L6.1855 39.5951L0 33.4096L14.01 30.9385C16.5756 30.4857 19.21 31.1914 21.2057 32.866C23.2013 34.5406 24.3538 37.0125 24.3534 39.6177Z',
  'M27.6466 58.0938L34.812 50.9259L34.812 40.6477C34.8119 39.9053 35.1402 39.2009 35.7089 38.7236C36.2776 38.2463 37.0283 38.0451 37.7594 38.174L45.8145 39.5951L52 33.4096L37.99 30.9385C35.4244 30.4857 32.79 31.1914 30.7943 32.866C28.7987 34.5406 27.6462 37.0125 27.6466 39.6177Z'
];
const CX = 26, CY = 29.055, TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const sm = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const reducedMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

function parse(d) {
  const t = d.match(/[MVHLCZ]|-?\d*\.?\d+(?:e-?\d+)?/gi), out = []; let i = 0, cur = null, x = 0, y = 0;
  const n = () => parseFloat(t[i++]);
  while (i < t.length) {
    if (/^[A-Z]$/i.test(t[i])) { cur = t[i++].toUpperCase(); if (cur === 'Z') { out.push(['Z']); continue; } }
    if (cur === 'M') { x = n(); y = n(); out.push(['M', x, y]); cur = 'L'; }
    else if (cur === 'L') { x = n(); y = n(); out.push(['L', x, y]); }
    else if (cur === 'V') { y = n(); out.push(['L', x, y]); }
    else if (cur === 'H') { x = n(); out.push(['L', x, y]); }
    else if (cur === 'C') { const a = [n(), n(), n(), n(), n(), n()]; x = a[4]; y = a[5]; out.push(['C', ...a]); }
    else i++;
  }
  return out;
}
const CMDS = P.map(parse);
// unit direction from mark centre to each petal's centroid (petals breathe / converge along it)
const DIRS = CMDS.map(c => {
  let sx = 0, sy = 0, k = 0;
  c.forEach(s => { if (s[0] === 'M' || s[0] === 'L') { sx += s[1]; sy += s[2]; k++; } else if (s[0] === 'C') { sx += s[5]; sy += s[6]; k++; } });
  const dx = sx / k - CX, dy = sy / k - CY, m = Math.hypot(dx, dy) || 1; return [dx / m, dy / m];
});

// three.js: own copy first (vendor/), web host second. If both fail, or WebGL is off, a flat SVG version of the same petals is shown so the hero is never blank.
async function loadThree() {
  try { return await import(new URL('/wp-content/uploads/kebs-assets/vendor/three.module.min.js', import.meta.url).href); }
  catch (e) { return await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js'); }
}

function mountMarkFallback(el) {
  const reduced = reducedMotion();
  const svg = mk('svg', { viewBox: '0 0 1000 600', preserveAspectRatio: 'xMaxYMid slice', 'aria-hidden': 'true' });
  Object.assign(svg.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block' });
  const shade = document.createElement('div');
  Object.assign(shade.style, { position: 'absolute', inset: '0', pointerEvents: 'none', background: 'linear-gradient(90deg, rgba(15,42,48,.9) 0%, rgba(15,42,48,.68) 30%, rgba(15,42,48,.12) 60%, rgba(15,42,48,0) 78%), linear-gradient(180deg, rgba(15,42,48,.5) 0%, rgba(15,42,48,0) 32%)' });
  el.append(svg, shade);
  const fills = ['#0D7A6E', '#0A6158', '#0B6B61', '#0A5A52'];
  const anims = [];
  const big = mk('g', { transform: 'translate(700 300) scale(8.4) translate(-26 -29.055)' }, svg);
  P.forEach((d, i) => {
    const g = mk('g', {}, big);
    mk('path', { d, fill: fills[i], stroke: '#3BBAAA', 'stroke-opacity': '.45', 'stroke-width': '.25' }, g);
    if (!reduced && g.animate) anims.push(g.animate([{ transform: 'translate(0px,0px)' }, { transform: `translate(${DIRS[i][0] * 1.6}px,${DIRS[i][1] * 1.6}px)` }], { duration: 5200 + i * 700, iterations: Infinity, direction: 'alternate', easing: 'cubic-bezier(0.45,0,0.55,1)' }));
  });
  [[0, '#FEDACE', 120, 470, 1.5], [1, '#E3DDF5', 930, 90, 1.2], [2, '#D6E7F7', 520, 540, 1], [3, '#D3F2ED', 860, 520, 1.6]].forEach(([pi, c, x, y, k], i) => {
    const outer = mk('g', {}, svg), g = mk('g', { transform: `translate(${x} ${y}) scale(${k}) translate(-26 -29)` }, outer);
    mk('path', { d: P[pi], fill: c, 'fill-opacity': '.85' }, g);
    outer.style.transformBox = 'fill-box'; outer.style.transformOrigin = 'center';
    if (!reduced && outer.animate) anims.push(outer.animate([{ transform: 'translateY(0px) rotate(0deg)' }, { transform: `translateY(${i % 2 ? 16 : -16}px) rotate(${i % 2 ? -8 : 8}deg)` }], { duration: 6000 + i * 800, iterations: Infinity, direction: 'alternate', easing: 'cubic-bezier(0.45,0,0.55,1)' }));
  });
  return () => { anims.forEach(a => a.cancel()); svg.remove(); shade.remove(); };
}

export async function mountMarkFlow(el, opts = {}) {
  try { return await mountMarkFlow3D(el, opts); }
  catch (e) { console.warn('mark flow: 3D not available, showing flat version', e); try { el.dataset.heroError = String((e && e.message) || e).slice(0, 300); } catch (_) {} el.replaceChildren(); return mountMarkFallback(el); }
}

async function mountMarkFlow3D(el, opts = {}) {
  const THREE = await loadThree();
  const reduced = reducedMotion();
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
  catch (e1) { renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'low-power' }); } // some browsers refuse the antialiased context
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const cv = renderer.domElement;
  Object.assign(cv.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', opacity: '0' });
  const shade = document.createElement('div');
  Object.assign(shade.style, { position: 'absolute', inset: '0', pointerEvents: 'none' });
  el.append(cv, shade);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 1, 1000); cam.position.set(0, 0, 120);
  scene.add(new THREE.HemisphereLight(0xd3f2ed, 0x0f2a30, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 2.3); key.position.set(-60, 80, 90); scene.add(key);
  const rim = new THREE.DirectionalLight(0x6fd1c3, 1.1); rim.position.set(80, -30, -40); scene.add(rim);
  const fill = new THREE.DirectionalLight(0x3bbaaa, 0.35); fill.position.set(10, -80, 40); scene.add(fill);

  const shapes = CMDS.map(c => {
    const s = new THREE.Shape(), X = v => v - CX, Y = v => -(v - CY);
    c.forEach(q => {
      if (q[0] === 'M') s.moveTo(X(q[1]), Y(q[2]));
      else if (q[0] === 'L') s.lineTo(X(q[1]), Y(q[2]));
      else if (q[0] === 'C') s.bezierCurveTo(X(q[1]), Y(q[2]), X(q[3]), Y(q[4]), X(q[5]), Y(q[6]));
    });
    return s;
  });
  const DEPTH = 7;
  const geos = shapes.map(s => { const g = new THREE.ExtrudeGeometry(s, { depth: DEPTH, bevelEnabled: true, bevelThickness: 1.4, bevelSize: 0.9, bevelSegments: 4, curveSegments: 28 }); g.translate(0, 0, -DEPTH / 2); return g; });
  const mat = (c, r, sh) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0.04 + sh * 0.06 });
  const mats = [mat(0x0d7a6e, 0.5, 0.5), mat(0x0a6158, 0.52, 0.45), mat(0x0b6b61, 0.55, 0.4), mat(0x0a5a52, 0.55, 0.4), mat(0x0a4c45, 0.72, 0.2)];
  const main = new THREE.Group(), echo = new THREE.Group();
  const petals = geos.map((g, i) => { const m = new THREE.Mesh(g, mats[i]); main.add(m); return m; });
  geos.forEach(g => echo.add(new THREE.Mesh(g, mats[4])));
  scene.add(echo, main);

  let w = 0, h = 0, narrow = false, sM = 1, sE = 1, raf = 0, last = 0, t0 = performance.now(), visible = true, disposed = false, p = 0;
  const hero = el.parentElement;
  const layout = () => {
    const r = el.getBoundingClientRect(); const nw = Math.max(1, r.width), nh = Math.max(1, r.height);
    if (nw === w && nh === h) return false;
    w = nw; h = nh; narrow = w < 760;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, narrow ? 1.5 : 2)); renderer.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
    const visH = 2 * 120 * Math.tan((15 * Math.PI) / 180), visW = visH * cam.aspect;
    sM = (visH * (narrow ? 0.95 : 1.55)) / 58; sE = (visH * 2.3) / 58;
    main.position.set(visW * (narrow ? 0.2 : 0.25), -visH * (narrow ? 0.22 : 0.06), 0);
    echo.position.set(-visW * 0.4, visH * 0.4, -70); echo.scale.setScalar(sE);
    shade.style.background = narrow
      ? 'linear-gradient(180deg, rgba(15,42,48,.9) 0%, rgba(15,42,48,.75) 45%, rgba(15,42,48,.2) 80%)'
      : 'linear-gradient(90deg, rgba(15,42,48,.9) 0%, rgba(15,42,48,.68) 30%, rgba(15,42,48,.12) 60%, rgba(15,42,48,0) 78%), linear-gradient(180deg, rgba(15,42,48,.5) 0%, rgba(15,42,48,0) 32%)';
    return true;
  };
  const PERIOD = 22;
  const pose = (sec) => {
    const a = ((sec % PERIOD) / PERIOD) * TAU, amp = narrow ? 0.6 : 1, f = 1 - 0.88 * sm(0, 0.8, p), rf = 0.35 + 0.65 * f;
    main.rotation.set((-0.32 + 0.045 * amp * Math.sin(a + 1.1)) * rf, (0.5 + 0.09 * amp * Math.sin(a)) * rf, 0.22 + 0.03 * amp * Math.sin(2 * a + 0.4));
    main.scale.set(sM, sM, sM * Math.max(0.1, f));
    petals.forEach((m, i) => { const off = (0.55 + 0.55 * Math.sin(a + (i * TAU) / 4)) * amp; m.position.set(DIRS[i][0] * off, -DIRS[i][1] * off, 1.1 * amp * Math.sin(a + i * 1.57)); });
    echo.rotation.set(0.2, -0.45 + 0.04 * Math.sin(a + 2), -0.6 + 0.04 * Math.sin(a + 0.5));
    key.position.set(-60 + 18 * Math.sin(a), 80, 90);
  };
  const scrollP = () => { if (!hero) return 0; const r = hero.getBoundingClientRect(); return clamp(-r.top / (r.height * 0.75), 0, 1); };
  const draw = (now) => {
    const sec = reduced ? 4 : (now - t0) / 1000;
    p = scrollP(); pose(sec);
    const fadeIn = reduced ? 1 : sm(0, 1.4, sec);
    cv.style.opacity = String(fadeIn * (1 - 0.92 * sm(0, 0.75, p)));
    renderer.render(scene, cam);
  };
  const frame = (now) => { if (disposed) return; draw(now); raf = requestAnimationFrame(frame); };
  const start = () => { if (reduced || raf || disposed) return; raf = requestAnimationFrame(frame); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const onVis = () => { if (document.hidden || !visible) stop(); else start(); };
  const onScroll = () => { if (reduced) draw(performance.now()); };
  layout(); draw(performance.now());
  const ro = new ResizeObserver(() => { if (layout()) draw(performance.now()); }); ro.observe(el);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; onVis(); }); io.observe(el);
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('scroll', onScroll, { passive: true });
  start();
  return () => {
    disposed = true; stop(); ro.disconnect(); io.disconnect();
    document.removeEventListener('visibilitychange', onVis); window.removeEventListener('scroll', onScroll);
    geos.forEach(g => g.dispose()); mats.forEach(m => m.dispose()); renderer.dispose(); cv.remove(); shade.remove();
  };
}

const NS = 'http://www.w3.org/2000/svg';
const mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; };

export function mountMarkDecor(el, kind) {
  const reduced = reducedMotion();
  let anims = [], w = 0, h = 0, io = null, extra = null, scrollFn = null, scrollOn = false;
  const stableScroll = () => { if (scrollFn) scrollFn(); };
  const setScroll = (fn) => { scrollFn = fn; if (!scrollOn) { scrollOn = true; window.addEventListener('scroll', stableScroll, { passive: true }); } };
  const bg = kind === 'transition' ? document.createElement('div') : null;
  if (bg) { Object.assign(bg.style, { position: 'absolute', inset: '0' }); el.appendChild(bg); }
  const svg = mk('svg', { 'aria-hidden': 'true', focusable: 'false' });
  Object.assign(svg.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block' });
  el.appendChild(svg);
  const anim = (node, kf, o) => { if (reduced) return null; const a = node.animate(kf, o); anims.push(a); return a; };
  const markG = (parent, cx, cy, s) => mk('g', { transform: `translate(${cx} ${cy}) scale(${s}) translate(${-CX} ${-CY})` }, parent);
  const petalPaths = (g, attrs) => P.map(d => mk('path', { d, ...attrs }, g));
  const pulse = (g, d, color, width, dash, dur, delay, opacity = 1) => {
    if (reduced) return;
    const pth = mk('path', { d, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-opacity': opacity }, g);
    const L = pth.getTotalLength(); pth.setAttribute('stroke-dasharray', `${dash} ${L + dash}`);
    anim(pth, [{ strokeDashoffset: `${dash}px` }, { strokeDashoffset: `${-L}px` }], { duration: dur, delay, iterations: Infinity, easing: 'cubic-bezier(0.45,0,0.55,1)' });
  };

  const drawIn = (paths, delay, dur) => { if (reduced) return; paths.forEach((p, i) => { const L = p.getTotalLength(); p.setAttribute('stroke-dasharray', `${L} ${L}`); p.setAttribute('stroke-dashoffset', `${L}`); anim(p, [{ strokeDashoffset: `${L}px` }, { strokeDashoffset: '0px' }], { duration: dur, delay: delay + i * 160, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' }); }); };
  const onEnter = (fn, hideNodes) => { if (reduced) return fn(); hideNodes && hideNodes.forEach(p => { const L = p.getTotalLength(); p.setAttribute('stroke-dasharray', `${L} ${L}`); p.setAttribute('stroke-dashoffset', `${L}`); }); io && io.disconnect(); io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); fn(); }, { threshold: 0.3 }); io.observe(el); };
  const tileMarks = (o) => {
    const nar = w < 760, gap = (o.gap || 132) * (nar ? 0.75 : 1), size = (o.size || 34) * (nar ? 0.8 : 1), s = size / 58;
    const cx = w / 2, cy = Math.min(h * 0.24, 160), maxD = Math.hypot(w / 2, h);
    let r = 0, k = 0;
    for (let y = gap / 2; y < h + gap; y += gap * 0.86, r++) for (let x = (r % 2 ? gap : gap / 2); x < w + gap; x += gap, k++) {
      const dd = o.fadeFrom === 'bottom' ? Math.max(0, (h - y) / h) * 0.9 : Math.hypot(x - cx, y - cy) / maxD;
      if (o.fadeFrom !== 'bottom' && dd < 0.16) continue;
      const op = Math.max(0.1, 0.75 - dd), outer = mk('g', {}, svg);
      if (o.petals) {
        const pi = (r + k) % 4, g = markG(outer, x, y, s);
        mk('path', { d: P[pi], fill: 'none', stroke: '#A6E5DB', 'stroke-opacity': op, 'stroke-width': 1.2 / s }, g);
      } else {
        const g = markG(outer, x, y, s), fill = o.tints ? o.tints[(r + k) % o.tints.length] : (o.fill || 'none');
        petalPaths(g, { fill, 'fill-opacity': o.tints || o.fill ? op + 0.2 : 1, stroke: o.stroke || '#A6E5DB', 'stroke-opacity': op, 'stroke-width': 1.2 / s });
      }
      if (o.wave) anim(outer, [{ opacity: 0.35 }, { opacity: 1 }], { duration: 2800, delay: ((x / w) * 2400 + (y / h) * 800) | 0, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      if (o.turn) { outer.style.transformOrigin = `${x}px ${y}px`; anim(outer, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(90deg)' }], { duration: 9000, delay: (k % 7) * 700, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }); }
    }
  };
  const markClip = (cx, cy, s) => {
    const id = 'mc-' + Math.random().toString(36).slice(2, 8), cp = mk('clipPath', { id }, mk('defs', {}, svg)), tf = `translate(${cx} ${cy}) scale(${s}) translate(${-CX} ${-CY})`;
    P.forEach(d => mk('path', { d, transform: tf }, cp)); return id;
  };
  const AIC = () => [w / 2, Math.min(h * 0.24, 160)];
  const haloAt = (color, op) => {
    const cx = w / 2, cy = Math.min(h * 0.24, 160), r = Math.min(w * 0.42, 460), id = 'aih-' + Math.random().toString(36).slice(2, 7);
    const gr = mk('radialGradient', { id }, mk('defs', {}, svg));
    mk('stop', { offset: '0', 'stop-color': color, 'stop-opacity': op }, gr); mk('stop', { offset: '1', 'stop-color': color, 'stop-opacity': 0 }, gr);
    const c = mk('circle', { cx, cy, r, fill: `url(#${id})` }, svg);
    c.style.transformOrigin = `${cx}px ${cy}px`;
    anim(c, [{ transform: 'scale(.9)', opacity: 0.8 }, { transform: 'scale(1.05)', opacity: 1 }], { duration: 7000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    const s = r * 0.55 / 58, g = markG(svg, cx, cy, s); petalPaths(g, { fill: 'none', stroke: color === '#D3F2ED' ? '#A6E5DB' : '#6FD1C3', 'stroke-opacity': 0.5, 'stroke-width': 1 / s });
  };
  const edgeMark = (x) => {
    // half of a large outline mark cropped by the section edge; draws in when the section comes into view
    const s = Math.min(h * 0.9, w * 0.5, 620) / 58, g = markG(svg, x, h * 0.5, s);
    petalPaths(g, { fill: '#EEFAF8', 'fill-opacity': 0.7 });
    const lines = petalPaths(g, { fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1.2 / s });
    onEnter(() => drawIn(lines, 0, 2000), lines);
  };
  const leftMark = (mode) => {
    // a large mark cropped by the left edge (about half visible), with one of several motions
    const size = Math.min(h * 0.95, w * 0.55, 720), s = size / 58, cx = size * 0.06, cy = h * 0.5;
    const outer = mk('g', {}, svg), g = markG(outer, cx, cy, s);
    const parts = P.map(d => { const pg = mk('g', {}, g); const f = mk('path', { d, fill: '#EEFAF8' }, pg); const l = mk('path', { d, fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1.1 / s }, pg); return { pg, f, l }; });
    if (reduced) return;
    const scroll = (fn) => { const upd = () => { const r = el.getBoundingClientRect(), vh = window.innerHeight; fn(clamp((vh - r.top) / (vh + r.height), 0, 1)); }; upd(); setScroll(upd); };
    if (mode === 'assemble') {
      const far = [[-60, -30], [-20, -50], [-60, 40], [-20, 50]];
      parts.forEach(({ pg }, i) => { pg.style.opacity = '0'; pg.style.transform = `translate(${far[i][0]}px,${far[i][1]}px)`; });
      onEnter(() => parts.forEach(({ pg }, i) => { const a = pg.animate([{ opacity: 0, transform: pg.style.transform }, { opacity: 1, transform: 'translate(0px,0px)' }], { duration: 1500, delay: 200 + i * 160, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' }); anims.push(a); a.onfinish = () => { pg.style.opacity = '1'; pg.style.transform = ''; }; }));
    } else if (mode === 'pulse') {
      parts.forEach(({ pg, l }, i) => { l.setAttribute('stroke', '#A6E5DB'); pulse(pg, P[i], '#17A595', 1.8 / s, 8, 10000, i * 2500, 0.6); });
    } else if (mode === 'turn') {
      scroll(p => outer.setAttribute('transform', `rotate(${(-24 + p * 48).toFixed(2)} ${cx} ${cy})`));
    } else if (mode === 'breathe') {
      parts.forEach(({ f }, i) => anim(f, [{ fillOpacity: 0.45 }, { fillOpacity: 1 }], { duration: 7000, delay: i * 900, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }));
    } else if (mode === 'sequence') {
      parts.forEach(({ f }) => f.setAttribute('fill-opacity', '0'));
      onEnter(() => [0, 1, 3, 2].forEach((pi, k) => anim(parts[pi].f, [{ fillOpacity: 0, fill: '#A6E5DB' }, { fillOpacity: 1, fill: '#A6E5DB', offset: 0.4 }, { fillOpacity: 1, fill: '#EEFAF8' }], { duration: 1400, delay: 300 + k * 450, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' })));
    } else if (mode === 'rise') {
      scroll(p => { outer.setAttribute('transform', `translate(0 ${((0.5 - p) * 80).toFixed(1)})`); outer.style.opacity = String(0.35 + 0.65 * sm(0, 0.5, p)); });
    }
  };
  const V = {
    transition() {
      const hero = el.parentElement, r = el.getBoundingClientRect(), hb = hero ? hero.getBoundingClientRect().bottom - r.top : h * 0.7;
      bg.style.background = 'none';
      const gr = mk('linearGradient', { id: 'mf-tr', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 0, y2: h }, mk('defs', {}, svg));
      [[0, '#6FD1C3', 0], [0.22, '#6FD1C3', 0.42], [clamp((hb * 0.9) / h, 0.3, 0.95), '#0D7A6E', 0.3], [clamp((hb + (h - hb) * 0.45) / h, 0.4, 1), '#0D7A6E', 0]]
        .forEach(([o, c, a]) => mk('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, gr));
      const s = (hb * (w < 760 ? 1.1 : 1.5)) / 58, wrap = mk('g', {}, svg);
      [[1, 1.2], [1.07, 0.8], [1.15, 0.6]].forEach(([k, sw]) => petalPaths(markG(wrap, w * (w < 760 ? 0.7 : 0.62), hb * 0.12, s * k), { fill: 'none', stroke: 'url(#mf-tr)', 'stroke-width': sw / (s * k) }));
      const upd = () => {
        const hr = hero && hero.getBoundingClientRect(), p = hr ? clamp(-hr.top / (hr.height * 0.75), 0, 1) : 0;
        wrap.style.opacity = String(0.3 + 0.7 * sm(0.05, 0.5, p)); wrap.style.transform = reduced ? '' : `translateY(${(-p * 36).toFixed(1)}px)`;
      };
      upd(); setScroll(upd);
    },
    lifecycle() {
      const narrow = w < 760, s = Math.min(narrow ? 520 : 940, w * (narrow ? 1.1 : 0.66)) / 52;
      const wrap = mk('g', {}, svg), g = markG(wrap, w - (narrow ? 20 : Math.min(w * 0.06, 90)), narrow ? 10 : 60, s);
      petalPaths(g, { fill: '#EEFAF8' }); petalPaths(g, { fill: 'none', stroke: '#A6E5DB', 'stroke-opacity': 0.75, 'stroke-width': 1 / s });
      P.forEach((d, i) => pulse(g, d, '#17A595', 1.6 / s, 7, 11000, i * 2750, 0.6));
      anim(wrap, [{ transform: 'translateX(0px)' }, { transform: 'translateX(-18px)' }], { duration: 20000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    },
    kais() {
      // Teal outline mark with travelling pulses; revealed on the right during the final step of the pinned Kaïs scroll.
      const narrow = w < 760, s = Math.min(1000, h * 0.55, w * 0.9) / 58;
      const wrap = mk('g', {}, svg), g = markG(wrap, w - Math.min(w * 0.08, 120), h - Math.min(h * 0.32, 560), s);
      petalPaths(g, { fill: 'none', stroke: '#6FD1C3', 'stroke-opacity': 0.14, 'stroke-width': 1 / s });
      P.forEach((d, i) => pulse(g, d, '#6FD1C3', 1.7 / s, 5, 8000, i * 2000, 0.85));
      wrap.style.opacity = '1';
    },
    workflow() {
      const y = Math.min(96, h * 0.07), lines = [[0, 1.25, 0.9], [12, 1, 0.5], [24, 0.8, 0.3]];
      const d = (o) => `M -40 ${y + 34 + o} C ${w * 0.16} ${y + 34 + o} ${w * 0.22} ${y + o} ${w * 0.36} ${y + o} L ${w * 0.56} ${y + o} C ${w * 0.7} ${y + o} ${w * 0.76} ${y + 46 + o} ${w * 0.9} ${y + 46 + o} L ${w + 40} ${y + 46 + o}`;
      lines.forEach(([o, sw, a]) => mk('path', { d: d(o), fill: 'none', stroke: '#A6E5DB', 'stroke-width': sw, 'stroke-opacity': a }, svg));
      [0, 1, 2].forEach(i => pulse(svg, d(0), '#0D7A6E', 1.6, 90, 7000, i * 2333, 0.7));
    },
    // CRM product page — light-ground echoes. Fill #EEFAF8, outline #A6E5DB, pulses #17A595.
    crmHero() {
      const narrow = w < 760, s = Math.min(h * (narrow ? 0.5 : 0.95), w * 0.55) / 58;
      const g = markG(svg, w - (narrow ? 10 : 30), narrow ? 20 : h * 0.12, s);
      P.forEach((d, i) => {
        const pg = mk('g', {}, g);
        mk('path', { d, fill: '#EEFAF8' }, pg); mk('path', { d, fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, pg);
        pulse(pg, d, '#17A595', 1.6 / s, 6, 9000, i * 2250, 0.55);
        const o = 1.4; anim(pg, [{ transform: 'translate(0px,0px)' }, { transform: `translate(${DIRS[i][0] * o}px,${DIRS[i][1] * o}px)` }], { duration: 3200, delay: i * 400, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    crmProblem() {
      // one petal (top-left corner of the mark) peeks in from the bottom-right corner and rocks gently
      const s = Math.min(h * 0.6, w * 0.3) / 26, cx = w + 4 * s, cy = h + 4 * s;
      const outer = mk('g', {}, svg); outer.style.transformOrigin = `${w}px ${h}px`;
      const g = markG(outer, cx, cy, s);
      mk('path', { d: P[0], fill: '#EEFAF8' }, g); mk('path', { d: P[0], fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
      pulse(g, P[0], '#17A595', 1.6 / s, 8, 7000, 0, 0.6);
      anim(outer, [{ transform: 'rotate(-3deg)' }, { transform: 'rotate(4deg)' }], { duration: 6000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    },
    crmFeatures() {
      // single petals drift along the margins, each a different corner of the mark
      const narrow = w < 760, s = Math.min(narrow ? 90 : 170, w * 0.18) / 26;
      const spots = [[1, -s * (narrow ? 9 : 6), h * 0.14], [2, w + s * (narrow ? 9 : 6), h * 0.48], [3, -s * (narrow ? 9 : 6), h * 0.8]];
      spots.forEach(([pi, x, y], k) => {
        const outer = mk('g', {}, svg), g = markG(outer, x, y, s);
        mk('path', { d: P[pi], fill: '#EEFAF8' }, g); mk('path', { d: P[pi], fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{ transform: 'translateY(0px) rotate(0deg)' }, { transform: `translateY(${k % 2 ? 14 : -14}px) rotate(${k % 2 ? -5 : 5}deg)` }], { duration: 5200 + k * 900, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    // FAQ drift family — single petals drifting at the margins, light ground.
    driftTint() {
      const narrow = w < 760, s = Math.min(narrow ? 80 : 150, w * 0.16) / 26, o = s * (narrow ? 9 : 6);
      const tints = [['#FFE7DE', '#FFC9B5'], ['#ECE8F9', '#CFC6F0'], ['#E1EDF9', '#B9D4F1'], ['#EEFAF8', '#A6E5DB']];
      [[0, -o, h * 0.12], [1, w + o, h * 0.34], [2, -o, h * 0.62], [3, w + o, h * 0.86]].forEach(([pi, x, y], k) => {
        const outer = mk('g', {}, svg), g = markG(outer, x, y, s), [f, st] = tints[k];
        mk('path', { d: P[pi], fill: f }, g); mk('path', { d: P[pi], fill: 'none', stroke: st, 'stroke-width': 1 / s }, g);
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{ transform: 'translateY(0px) rotate(0deg)' }, { transform: `translateY(${k % 2 ? 16 : -16}px) rotate(${k % 2 ? -6 : 6}deg)` }], { duration: 5600 + k * 800, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    driftOutline() {
      const narrow = w < 760, s = Math.min(narrow ? 90 : 170, w * 0.18) / 26, o = s * (narrow ? 9 : 6);
      [[1, -o, h * 0.16], [2, w + o, h * 0.5], [3, -o, h * 0.84], [0, w + o, h * 0.1]].forEach(([pi, x, y], k) => {
        const outer = mk('g', {}, svg), g = markG(outer, x, y, s);
        mk('path', { d: P[pi], fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1.4 / s }, g);
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{ transform: 'translateY(0px) rotate(0deg)' }, { transform: `translateY(${k % 2 ? 14 : -14}px) rotate(${k % 2 ? -5 : 5}deg)` }], { duration: 6000 + k * 700, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    driftMany() {
      const narrow = w < 760, base = narrow ? 30 : 50, n = narrow ? 5 : 9;
      const gut = Math.max(40, (w - Math.min(840, w - 40)) / 2);
      const spots = [];
      for (let k = 0; k < n; k++) {
        const left = k % 2 === 0, row = (k + (left ? 0 : 0.5)) / n;
        const fx = [0.18, 0.62, 0.35, 0.8, 0.5][k % 5];
        const x = narrow ? (left ? 6 + fx * 28 : w - 6 - fx * 28) : (left ? gut * (0.12 + fx * 0.7) : w - gut * (0.12 + fx * 0.7));
        spots.push([x, h * (0.06 + row * 0.9), k]);
      }
      spots.forEach(([x, y, k]) => {
        const s = (base * (0.7 + ((k * 37) % 10) / 15)) / 26, left = k % 2 === 0;
        const outer = mk('g', {}, svg), g = markG(outer, x, y, s), pi = k % 4;
        mk('path', { d: P[pi], fill: '#EEFAF8' }, g); mk('path', { d: P[pi], fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{ transform: 'translate(0px,0px) rotate(0deg)' }, { transform: `translate(${left ? 6 : -6}px,${k % 3 ? -18 : 18}px) rotate(${k % 2 ? -8 : 8}deg)` }], { duration: 6400 + k * 650, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    driftFilled() {
      const narrow = w < 760, base = narrow ? 30 : 50, n = narrow ? 5 : 9;
      const gut = Math.max(40, (w - Math.min(840, w - 40)) / 2);
      const spots = [];
      for (let k = 0; k < n; k++) {
        const left = k % 2 === 0, row = (k + (left ? 0 : 0.5)) / n;
        const fx = [0.18, 0.62, 0.35, 0.8, 0.5][k % 5];
        const x = narrow ? (left ? 6 + fx * 28 : w - 6 - fx * 28) : (left ? gut * (0.12 + fx * 0.7) : w - gut * (0.12 + fx * 0.7));
        spots.push([x, h * (0.06 + row * 0.9), k]);
      }
      spots.forEach(([x, y, k]) => {
        const s = (base * (0.7 + ((k * 37) % 10) / 15)) / 26, left = k % 2 === 0;
        const outer = mk('g', {}, svg), g = markG(outer, x, y, s), pi = k % 4;
        mk('path', { d: P[pi], fill: ['#FEDACE', '#E3DDF5', '#D6E7F7', '#D3F2ED'][pi] }, g);
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{ transform: 'translate(0px,0px) rotate(0deg)' }, { transform: `translate(${left ? 6 : -6}px,${k % 3 ? -18 : 18}px) rotate(${k % 2 ? -8 : 8}deg)` }], { duration: 6400 + k * 650, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    driftPairs() {
      const narrow = w < 760, s = Math.min(narrow ? 70 : 120, w * 0.14) / 26, o = s * (narrow ? 8 : 4);
      [[-o, h * 0.24, 1], [w + o, h * 0.72, -1]].forEach(([x, y, dir], k) => {
        [[k ? 1 : 0, 0], [k ? 3 : 2, 1]].forEach(([pi, j]) => {
          const yy = y + j * s * 30, outer = mk('g', {}, svg), g = markG(outer, x, yy, s);
          mk('path', { d: P[pi], fill: j ? '#fff' : '#EEFAF8' }, g); mk('path', { d: P[pi], fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
          outer.style.transformOrigin = `${x}px ${yy}px`;
          anim(outer, [{ transform: 'translate(0px,0px)' }, { transform: `translate(${dir * (j ? 10 : -4)}px,${j ? 12 : -12}px)` }], { duration: 5800 + j * 1200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
        });
      });
    },
    driftLarge() {
      const s = Math.min(h * 0.4, w * 0.24) / 26;
      [[2, -s * 8, h * 0.3], [1, w + s * 8, h * 0.74]].forEach(([pi, x, y], k) => {
        const outer = mk('g', {}, svg), g = markG(outer, x, y, s);
        mk('path', { d: P[pi], fill: '#EEFAF8', 'fill-opacity': 0.8 }, g); mk('path', { d: P[pi], fill: 'none', stroke: '#D3F2ED', 'stroke-width': 1 / s }, g);
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{ transform: 'translateY(0px) rotate(0deg)' }, { transform: `translateY(${k ? 22 : -22}px) rotate(${k ? -4 : 4}deg)` }], { duration: 9000 + k * 1500, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    driftOrbit() {
      const narrow = w < 760, s = Math.min(narrow ? 70 : 130, w * 0.15) / 26, o = s * (narrow ? 9 : 5);
      [[0, -o, h * 0.2], [3, w + o, h * 0.42], [1, -o, h * 0.78]].forEach(([pi, x, y], k) => {
        const outer = mk('g', {}, svg), g = markG(outer, x, y, s), r = 10 + k * 3;
        mk('path', { d: P[pi], fill: '#EEFAF8' }, g); mk('path', { d: P[pi], fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
        const pts = [0, 1, 2, 3, 4].map(i => { const a = (i / 4) * Math.PI * 2; return { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(${Math.sin(a) * 6}deg)` }; });
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, pts, { duration: 14000 + k * 2500, iterations: Infinity, easing: 'linear' });
      });
    },
    driftEcho() {
      const narrow = w < 760, s = Math.min(narrow ? 80 : 150, w * 0.16) / 26, o = s * (narrow ? 9 : 6);
      [[1, -o, h * 0.2], [2, w + o, h * 0.55], [3, -o, h * 0.86]].forEach(([pi, x, y], k) => {
        const ghost = markG(mk('g', {}, svg), x + (k % 2 ? -10 : 10), y + 10, s);
        mk('path', { d: P[pi], fill: 'none', stroke: '#D3F2ED', 'stroke-width': 1 / s }, ghost);
        const outer = mk('g', {}, svg), g = markG(outer, x, y, s);
        mk('path', { d: P[pi], fill: '#EEFAF8' }, g); mk('path', { d: P[pi], fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{ transform: 'translateY(0px) rotate(0deg)' }, { transform: `translateY(${k % 2 ? 14 : -14}px) rotate(${k % 2 ? -5 : 5}deg)` }], { duration: 5400 + k * 900, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    driftTop() {
      const narrow = w < 760, s = Math.min(narrow ? 60 : 110, w * 0.12) / 26, n = narrow ? 3 : 5;
      for (let k = 0; k < n; k++) {
        const x = w * ((k + 0.5) / n) + (k % 2 ? 30 : -30), y = k % 2 ? -s * 4 : h + s * 4, pi = k % 2 ? 2 + (k % 4 > 1 ? 1 : 0) : (k % 4 > 1 ? 1 : 0);
        const outer = mk('g', {}, svg), g = markG(outer, x, y, s);
        mk('path', { d: P[pi], fill: '#EEFAF8' }, g); mk('path', { d: P[pi], fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{ transform: 'translate(0px,0px) rotate(0deg)' }, { transform: `translate(${k % 2 ? 14 : -14}px,${k % 2 ? 10 : -10}px) rotate(${k % 2 ? 6 : -6}deg)` }], { duration: 6200 + k * 700, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      }
    },
    // About · AI section — centered statement backgrounds (light unless noted)
    aiHalo() { haloAt('#D3F2ED', 0.9); },
    aiHaloDark() { haloAt('#0D7A6E', 0.55); },
    aiOrbit() {
      const cx = w / 2, cy = Math.min(h * 0.24, 160), base = Math.min(w * 0.18, 180);
      [1, 1.7, 2.5, 3.4].forEach((k, i) => {
        const r = base * k, c = mk('circle', { cx, cy, r, fill: 'none', stroke: '#A6E5DB', 'stroke-opacity': 0.75 - i * 0.15, 'stroke-width': 1, 'stroke-dasharray': i % 2 ? '2 8' : 'none' }, svg);
        const dotG = mk('g', {}, svg); dotG.style.transformOrigin = `${cx}px ${cy}px`;
        mk('circle', { cx: cx + r, cy, r: 3.5, fill: i % 2 ? '#6FD1C3' : '#17A595' }, dotG);
        anim(dotG, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 26000 + i * 9000, iterations: Infinity, easing: 'linear', direction: i % 2 ? 'reverse' : 'normal' });
      });
    },
    aiSignal() {
      const cy = Math.min(h * 0.24, 160), n = w < 760 ? 4 : 7;
      for (let i = 0; i < n; i++) {
        const y = cy + (i - (n - 1) / 2) * 34, side = i % 2 ? 1 : -1, x0 = side < 0 ? -20 : w + 20, x1 = w / 2 + side * 64;
        const d = `M ${x0} ${y + side * 40} C ${(x0 + x1) / 2} ${y + side * 40} ${(x0 + x1) / 2} ${cy} ${x1} ${cy}`;
        mk('path', { d, fill: 'none', stroke: '#D3F2ED', 'stroke-width': 1.2 }, svg);
        pulse(svg, d, '#17A595', 1.6, 70, 5200 + i * 500, i * 700, 0.7);
      }
    },
    aiConverge() {
      const cx = w / 2, cy = Math.min(h * 0.24, 160), s = Math.min(w * 0.09, 90) / 26, R = Math.min(w * 0.36, 420);
      [[0, -1, -1], [1, 1, -1], [2, -1, 1], [3, 1, 1]].forEach(([pi, dx, dy], k) => {
        const x = cx + dx * R, y = cy + dy * R * 0.45, outer = mk('g', {}, svg), g = markG(outer, x, y, s);
        mk('path', { d: P[pi], fill: '#EEFAF8' }, g); mk('path', { d: P[pi], fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{ transform: 'translate(0px,0px)' }, { transform: `translate(${-dx * 18}px,${-dy * 10}px)` }], { duration: 6000 + k * 700, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    aiDots() {
      const gap = w < 760 ? 22 : 28, cx = w / 2, cy = Math.min(h * 0.24, 160), maxD = Math.hypot(w / 2, h);
      for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) {
        const d = Math.hypot(x - cx, (y - cy) * 1.2) / maxD, o = Math.max(0, 0.55 - d * 1.1);
        if (o > 0.04) mk('circle', { cx: x, cy: y, r: 1.4, fill: '#17A595', 'fill-opacity': o.toFixed(3) }, svg);
      }
    },
    aiMarkBig() {
      const cx = w / 2, cy = Math.min(h * 0.3, 200), s = Math.min(h * 0.95, w * 0.7) / 58, g = markG(svg, cx, cy + h * 0.18, s);
      petalPaths(g, { fill: '#EEFAF8' }); petalPaths(g, { fill: 'none', stroke: '#D3F2ED', 'stroke-width': 1 / s });
    },
    aiMarkOpen() {
      const cx = w / 2, cy = Math.min(h * 0.24, 160), s = Math.min(w * 0.32, 340) / 58, off = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
      P.forEach((d, i) => {
        const outer = mk('g', {}, svg), g = markG(outer, cx, cy, s);
        mk('path', { d, fill: '#EEFAF8' }, g); mk('path', { d, fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
        anim(outer, [{ transform: 'translate(0px,0px)' }, { transform: `translate(${off[i][0] * 26}px,${off[i][1] * 18}px)` }], { duration: 7000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    aiMarkTrace() {
      const cx = w / 2, cy = Math.min(h * 0.24, 160), s = Math.min(w * 0.3, 320) / 58, g = markG(svg, cx, cy, s);
      petalPaths(g, { fill: 'none', stroke: '#D3F2ED', 'stroke-width': 1.2 / s });
      P.forEach((d, i) => pulse(g, d, '#17A595', 1.8 / s, 14, 6400, i * 1600, 0.8));
    },
    aiMarkTile() { tileMarks({}); },
    aiTileDense() { tileMarks({ gap: 84, size: 20 }); },
    aiTileLarge() { tileMarks({ gap: 220, size: 64 }); },
    aiTileFilled() { tileMarks({ fill: '#EEFAF8', stroke: '#D3F2ED' }); },
    aiTileTints() { tileMarks({ tints: ['#EEFAF8', '#FFF3EE', '#F4F1FC', '#E6EFFA'], stroke: 'none' }); },
    aiTileWave() { tileMarks({ wave: true }); },
    aiTileTurn() { tileMarks({ turn: true }); },
    aiTileFadeUp() { tileMarks({ fadeFrom: 'bottom' }); },
    aiTileSplit() { tileMarks({ petals: true }); },
    aiMarkFour() {
      const s = Math.min(h * 0.5, w * 0.26) / 26;
      [[0, -s * 4, -s * 4], [1, w + s * 4, -s * 4], [2, -s * 4, h + s * 4], [3, w + s * 4, h + s * 4]].forEach(([pi, x, y], k) => {
        const outer = mk('g', {}, svg), g = markG(outer, x, y, s);
        mk('path', { d: P[pi], fill: ['#EEFAF8', '#FFF3EE', '#F4F1FC', '#E6EFFA'][k] }, g); mk('path', { d: P[pi], fill: 'none', stroke: '#D3F2ED', 'stroke-width': 1 / s }, g);
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{ transform: 'rotate(-2deg)' }, { transform: 'rotate(3deg)' }], { duration: 7000 + k * 900, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    aiMarkNest() {
      const cx = w / 2, cy = Math.min(h * 0.24, 160), base = Math.min(w * 0.16, 160) / 58;
      [1, 1.9, 2.9, 4.1].forEach((k, i) => { const g = markG(svg, cx, cy, base * k); petalPaths(g, { fill: 'none', stroke: '#A6E5DB', 'stroke-opacity': 0.8 - i * 0.18, 'stroke-width': 1 / (base * k) }); });
    },
    aiMarkRise() {
      const s = Math.min(h * 1.1, w * 0.8) / 58, cx = w / 2, cy = h + s * 12, wrap = mk('g', {}, svg), g = markG(wrap, cx, cy, s);
      petalPaths(g, { fill: '#EEFAF8' }); petalPaths(g, { fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s });
      const upd = () => { const r = el.getBoundingClientRect(), vh = window.innerHeight, p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))); wrap.setAttribute('transform', `translate(0 ${(-p * h * 0.35).toFixed(1)})`); };
      upd(); if (!reduced) setScroll(upd);
    },
    // About · AI — logo ideas, set 2
    aiLinked() {
      const [cx, cy] = AIC(), s = Math.min(w * 0.08, 80) / 26, nar = w < 760;
      const spots = [[0, w * (nar ? 0.12 : 0.14), h * 0.22], [1, w * (nar ? 0.88 : 0.86), h * 0.18], [2, w * (nar ? 0.1 : 0.18), h * 0.8], [3, w * (nar ? 0.9 : 0.82), h * 0.78]];
      spots.forEach(([pi, x, y], k) => {
        const d = `M ${x} ${y} C ${(x + cx) / 2} ${y} ${(x + cx) / 2} ${cy} ${cx} ${cy}`;
        mk('path', { d, fill: 'none', stroke: '#D3F2ED', 'stroke-width': 1.4, 'stroke-dasharray': '3 6' }, svg);
        pulse(svg, d, '#17A595', 2, 40, 4800, k * 1200, 0.75);
        const g = markG(svg, x, y, s); mk('path', { d: P[pi], fill: '#fff', stroke: '#A6E5DB', 'stroke-width': 1.2 / s }, g);
      });
    },
    aiHalftone() {
      const [cx] = AIC(), s = Math.min(h * 0.9, w * 0.62) / 58, cy = h * 0.5, id = markClip(cx, cy, s), g = mk('g', { 'clip-path': `url(#${id})` }, svg);
      const step = w < 760 ? 9 : 11;
      for (let y = cy - 31 * s; y < cy + 31 * s; y += step) for (let x = cx - 28 * s; x < cx + 28 * s; x += step) {
        const t = Math.hypot(x - cx, (y - cy) * 0.9) / (30 * s), r = Math.max(0.6, 3.4 * (1 - t));
        mk('circle', { cx: x, cy: y, r: r.toFixed(2), fill: '#A6E5DB', 'fill-opacity': 0.55 }, g);
      }
    },
    aiScan() {
      const [cx] = AIC(), s = Math.min(h * 0.9, w * 0.62) / 58, cy = h * 0.5, id = markClip(cx, cy, s), g = mk('g', { 'clip-path': `url(#${id})` }, svg);
      const top = cy - 30 * s, bot = cy + 30 * s;
      for (let y = top; y < bot; y += 7) mk('rect', { x: cx - 30 * s, y, width: 60 * s, height: 1.4, fill: '#A6E5DB', 'fill-opacity': 0.7 }, g);
      const band = mk('rect', { x: cx - 30 * s, y: top, width: 60 * s, height: 46, fill: '#6FD1C3', 'fill-opacity': 0.35 }, g);
      anim(band, [{ transform: 'translateY(0px)' }, { transform: `translateY(${bot - top - 46}px)` }], { duration: 6000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    },
    aiPetalOrbit() {
      const [cx, cy] = AIC(), R = Math.min(w * 0.3, 340), s = Math.min(w * 0.06, 60) / 26;
      mk('ellipse', { cx, cy, rx: R, ry: R * 0.5, fill: 'none', stroke: '#D3F2ED', 'stroke-width': 1 }, svg);
      const frame = mk('g', { transform: `translate(${cx} ${cy}) scale(1 0.5)` }, svg), spin = mk('g', {}, frame);
      [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2 + Math.PI / 4, holder = mk('g', { transform: `translate(${Math.cos(a) * R} ${Math.sin(a) * R}) scale(1 2)` }, spin), g = markG(holder, 0, 0, s); mk('path', { d: P[i], fill: ['#D3F2ED', '#FFDCCF', '#E3DDF6', '#D6E7F8'][i], stroke: '#A6E5DB', 'stroke-width': 1 / s }, g); });
      anim(spin, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 40000, iterations: Infinity, easing: 'linear' });
    },
    aiDepth() {
      const [cx] = AIC(), s = Math.min(h * 0.75, w * 0.42) / 58, cy = h * 0.55;
      for (let k = 6; k >= 0; k--) { const g = markG(svg, cx + k * 5, cy + k * 5, s); petalPaths(g, { fill: k ? '#D3F2ED' : '#F4F8F8', 'fill-opacity': k ? 0.18 + (6 - k) * 0.04 : 1, stroke: k ? 'none' : '#A6E5DB', 'stroke-width': 1 / s }); }
    },
    aiDrawIn() {
      const [cx] = AIC(), s = Math.min(h * 0.9, w * 0.6) / 58, cy = h * 0.5, g = markG(svg, cx, cy, s);
      const lines = petalPaths(g, { fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1.6 / s, 'stroke-linecap': 'round' });
      onEnter(() => drawIn(lines, 0, 2600), lines);
    },
    aiWindow() {
      const [cx] = AIC(), s = Math.max(h * 1.6, w * 1.05) / 58, cy = h * 0.42, g = markG(svg, cx, cy, s);
      petalPaths(g, { fill: '#EEFAF8' }); petalPaths(g, { fill: 'none', stroke: '#D3F2ED', 'stroke-width': 1 / s });
    },
    aiCompass() {
      const [cx, cy] = AIC(), R = Math.min(w * 0.22, 240), s = Math.min(w * 0.11, 110) / 58;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy], i) => {
        const x = cx + dx * R, y = cy + dy * R * 0.55, outer = mk('g', {}, svg), g = markG(outer, x, y, s);
        mk('path', { d: P[i], fill: '#EEFAF8', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
        outer.style.transformOrigin = `${x}px ${y}px`;
        anim(outer, [{ transform: 'translate(0px,0px) scale(1)' }, { transform: `translate(${dx * 8}px,${dy * 6}px) scale(1.04)` }], { duration: 5200, delay: i * 400, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    crmWorkflow() {
      // scattered petals snap together into the mark when the workflow comes into view
      const narrow = w < 760, size = narrow ? 96 : 150, s = size / 58;
      const g = markG(svg, w - (narrow ? 60 : Math.max(110, w * 0.08)), narrow ? 64 : 112, s);
      const parts = P.map((d, i) => { const pg = mk('g', {}, g); mk('path', { d, fill: '#D3F2ED' }, pg); mk('path', { d, fill: 'none', stroke: '#6FD1C3', 'stroke-width': 1.2 / s }, pg); pulse(pg, d, '#0D7A6E', 1.6 / s, 5, 6000, 1400 + i * 1500, 0.6); return pg; });
      if (reduced) return;
      const far = [[-34, -10, -40], [30, -22, 35], [-26, 26, 30], [36, 18, -45]];
      parts.forEach((pg, i) => { pg.style.transformBox = 'fill-box'; pg.style.transformOrigin = 'center'; pg.style.opacity = '0'; pg.style.transform = `translate(${far[i][0]}px,${far[i][1]}px) rotate(${far[i][2]}deg)`; });
      io && io.disconnect();
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return; io.disconnect();
        parts.forEach((pg, i) => { const a = pg.animate([{ opacity: 0, transform: pg.style.transform }, { opacity: 1, transform: 'translate(0px,0px) rotate(0deg)' }], { duration: 1300, delay: 150 + i * 140, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' }); anims.push(a); a.onfinish = () => { pg.style.opacity = '1'; pg.style.transform = ''; }; });
      }, { threshold: 0.35 });
      io.observe(el);
    },
    crmSupporting() {
      // bottom-left petal tucked into the top-right corner, outline traced by a pulse
      const s = Math.min(h * 0.55, w * 0.25) / 26, g = markG(svg, w + 4 * s, -4 * s, s);
      mk('path', { d: P[2], fill: '#EEFAF8' }, g); mk('path', { d: P[2], fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
      [0, 1].forEach(k => pulse(g, P[2], '#17A595', 1.8 / s, 10, 8000, k * 4000, 0.7));
    },
    crmConnected() {
      // outline mark where each petal lights up in turn, like a record handed from module to module
      const narrow = w < 760, s = Math.min(h * 0.85, w * (narrow ? 0.6 : 0.34)) / 58;
      const g = markG(svg, w - (narrow ? 20 : w * 0.06), h * 0.62, s);
      P.forEach((d, i) => {
        const fillP = mk('path', { d, fill: '#D3F2ED', 'fill-opacity': 0.35 }, g);
        mk('path', { d, fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g);
        const order = [0, 1, 3, 2].indexOf(i);
        anim(fillP, [{ fillOpacity: 0.35 }, { fillOpacity: 0.35, offset: 0.1 }, { fillOpacity: 1, offset: 0.22 }, { fillOpacity: 0.35, offset: 0.4 }, { fillOpacity: 0.35 }], { duration: 8000, delay: order * 2000, iterations: Infinity, easing: 'ease-in-out' });
      });
    },
    markWater() {
      // one large, faint mark centred behind the content; breathes slowly
      const s = Math.min(h * 0.9, w * 0.7, 760) / 58, wrap = mk('g', {}, svg), g = markG(wrap, w / 2, h / 2, s);
      petalPaths(g, { fill: '#EEFAF8' }); petalPaths(g, { fill: 'none', stroke: '#A6E5DB', 'stroke-opacity': 0.6, 'stroke-width': 1 / s });
      anim(wrap, [{ opacity: 0.55 }, { opacity: 1 }], { duration: 8000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    },
    markRipple() {
      // small mark in the lower-left; outline echoes expand from it and fade
      const narrow = w < 760, size = narrow ? 72 : 112, s = size / 58, cx = narrow ? 48 : Math.max(72, w * 0.06), cy = h - (narrow ? 56 : 96);
      [0, 1, 2].forEach(k => {
        const outer = mk('g', {}, svg), g = markG(outer, cx, cy, s);
        petalPaths(g, { fill: 'none', stroke: '#6FD1C3', 'stroke-width': 1.2 / s });
        outer.style.transformBox = 'fill-box'; outer.style.transformOrigin = 'center';
        if (reduced) { outer.style.opacity = '0'; return; }
        anim(outer, [{ transform: 'scale(1)', opacity: 0.6 }, { transform: 'scale(2.6)', opacity: 0 }], { duration: 7200, delay: k * 2400, iterations: Infinity, easing: 'cubic-bezier(0.22,1,0.36,1)' });
      });
      const g = markG(svg, cx, cy, s); petalPaths(g, { fill: '#D3F2ED' }); petalPaths(g, { fill: 'none', stroke: '#6FD1C3', 'stroke-width': 1.2 / s });
    },
    markRow() {
      // a quiet row of small marks along the bottom edge; a highlight passes through them in turn
      const gap = w < 760 ? 48 : 64, size = w < 760 ? 20 : 26, s = size / 58, n = Math.floor((w - gap) / gap), x0 = (w - (n - 1) * gap) / 2, y = h - (w < 760 ? 32 : 44);
      for (let i = 0; i < n; i++) {
        const g = markG(svg, x0 + i * gap, y, s), fills = petalPaths(g, { fill: '#EEFAF8' });
        petalPaths(g, { fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s });
        fills.forEach(p => anim(p, [{ fill: '#EEFAF8' }, { fill: '#EEFAF8', offset: 0.4 }, { fill: '#6FD1C3', offset: 0.5 }, { fill: '#EEFAF8', offset: 0.62 }, { fill: '#EEFAF8' }], { duration: 9000, delay: i * 140, iterations: Infinity, easing: 'linear' }));
      }
    },
    ctaEcho() {
      // dark ground: nested outline marks on the right, a pulse traces the inner one
      const narrow = w < 760, s = Math.min(h * 0.62, w * (narrow ? 0.5 : 0.3), 420) / 58, cx = w * (narrow ? 0.9 : 0.86), cy = h * 0.5;
      [[1.3, 0.08], [1.15, 0.14], [1, 0.24]].forEach(([k, a]) => petalPaths(markG(svg, cx, cy, s * k), { fill: 'none', stroke: '#6FD1C3', 'stroke-opacity': a, 'stroke-width': 1 / (s * k) }));
      const g = markG(svg, cx, cy, s); P.forEach((d, i) => pulse(g, d, '#6FD1C3', 1.6 / s, 6, 8000, i * 2000, 0.8));
    },
    markTrace() {
      // large outline mark draws itself once, then the pale fill settles in behind it
      const narrow = w < 760, s = Math.min(h * (narrow ? 0.5 : 0.95), w * 0.55) / 58, g = markG(svg, w - (narrow ? 10 : 30), narrow ? 20 : h * 0.12, s);
      const fills = petalPaths(g, { fill: '#EEFAF8', 'fill-opacity': reduced ? 1 : 0 });
      const lines = petalPaths(g, { fill: 'none', stroke: '#6FD1C3', 'stroke-width': 1.4 / s, 'stroke-linecap': 'round' });
      drawIn(lines, 0, 2200); fills.forEach((p, i) => anim(p, [{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 1400, delay: 1600 + i * 120, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' }));
    },
    markHalo() {
      // soft teal glow behind a filled mark on the right; the glow breathes slowly
      const narrow = w < 760, size = Math.min(h * (narrow ? 0.45 : 0.75), w * 0.42), s = size / 58, cx = w - (narrow ? size * 0.3 : size * 0.55), cy = narrow ? size * 0.4 : h * 0.42;
      const gr = mk('radialGradient', { id: 'mf-halo-' + Math.random().toString(36).slice(2, 7) }, mk('defs', {}, svg));
      [[0, 0.55], [0.6, 0.18], [1, 0]].forEach(([o, a]) => mk('stop', { offset: o, 'stop-color': '#6FD1C3', 'stop-opacity': a }, gr));
      const halo = mk('circle', { cx, cy, r: size * 0.95, fill: `url(#${gr.id})` }, svg);
      anim(halo, [{ opacity: 0.6 }, { opacity: 1 }], { duration: 9000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      const g = markG(svg, cx, cy, s); petalPaths(g, { fill: '#fff', 'fill-opacity': 0.85 }); petalPaths(g, { fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s });
    },
    markSplit() {
      // mark on the right whose petals open outward as the visitor scrolls past (no loop)
      const narrow = w < 760, s = Math.min(h * (narrow ? 0.45 : 0.8), w * 0.5) / 58, g = markG(svg, w - (narrow ? 20 : w * 0.12), narrow ? 40 : h * 0.4, s);
      const parts = P.map(d => { const pg = mk('g', {}, g); mk('path', { d, fill: '#EEFAF8' }, pg); mk('path', { d, fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, pg); return pg; });
      if (reduced) return;
      const sec = el.parentElement;
      const upd = () => { const r = sec ? sec.getBoundingClientRect() : el.getBoundingClientRect(), p = clamp(-r.top / (r.height * 0.8), 0, 1); parts.forEach((pg, i) => { pg.setAttribute('transform', `translate(${(DIRS[i][0] * p * 9).toFixed(2)} ${(DIRS[i][1] * p * 9).toFixed(2)})`); }); };
      upd(); setScroll(upd);
    },
    markEdge() { edgeMark(0); },
    markEdgeR() { edgeMark(w); },
    petalPair() {
      // two petals peek in from opposite corners, still
      const s = Math.min(h * 0.45, w * 0.22) / 26;
      [[3, -4 * s, -4 * s], [0, w + 4 * s, h + 4 * s]].forEach(([pi, x, y]) => { const g = markG(svg, x, y, s); mk('path', { d: P[pi], fill: '#EEFAF8' }, g); mk('path', { d: P[pi], fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }, g); });
    },
    markStamp() {
      // small mark near the top right that draws itself when the section comes into view
      const size = w < 760 ? 44 : 64, s = size / 58, g = markG(svg, w - (w < 760 ? 40 : 88), w < 760 ? 88 : 112, s);
      const fills = petalPaths(g, { fill: '#D3F2ED', 'fill-opacity': reduced ? 1 : 0 });
      const lines = petalPaths(g, { fill: 'none', stroke: '#0D7A6E', 'stroke-width': 1.4 / s, 'stroke-linecap': 'round' });
      onEnter(() => { drawIn(lines, 0, 1400); fills.forEach((p, i) => anim(p, [{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 900, delay: 1100 + i * 100, fill: 'forwards' })); }, lines);
    },
    markDots() {
      // single petals in the four accent tints, floating gently at the margins
      const narrow = w < 760, base = narrow ? 34 : 56;
      [[0, '#FEDACE', 0.04, 0.18, 1], [1, '#E3DDF5', 0.95, 0.3, 0.8], [2, '#D6E7F7', 0.06, 0.78, 0.7], [3, '#D3F2ED', 0.93, 0.86, 1.1]].forEach(([pi, c, fx, fy, k], i) => {
        const s = (base * k) / 26, x = w * fx, y = h * fy, outer = mk('g', {}, svg), g = markG(outer, x, y, s);
        mk('path', { d: P[pi], fill: c }, g);
        outer.style.transformBox = 'fill-box'; outer.style.transformOrigin = 'center';
        anim(outer, [{ transform: 'translateY(0px) rotate(0deg)' }, { transform: `translateY(${i % 2 ? 10 : -10}px) rotate(${i % 2 ? -6 : 6}deg)` }], { duration: 6000 + i * 800, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    },
    markSpin() {
      // mark on the right turns a quarter as the visitor scrolls through the section (no loop)
      const narrow = w < 760, s = Math.min(h * 0.7, w * (narrow ? 0.5 : 0.32)) / 58, cx = w - (narrow ? 10 : w * 0.06), cy = h * 0.55;
      const outer = mk('g', {}, svg), g = markG(outer, cx, cy, s);
      petalPaths(g, { fill: '#EEFAF8' }); petalPaths(g, { fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s });
      if (reduced) return;
      const upd = () => { const r = el.getBoundingClientRect(), vh = window.innerHeight, p = clamp((vh - r.top) / (vh + r.height), 0, 1); outer.setAttribute('transform', `rotate(${(-30 + p * 60).toFixed(2)} ${cx} ${cy})`); };
      upd(); setScroll(upd);
    },
    markBreak() {
      // mark on the right with one petal drifted away; it settles back into place when the section comes into view
      const narrow = w < 760, s = Math.min(h * (narrow ? 0.4 : 0.6), w * 0.32) / 58, cx = w - (narrow ? 30 : w * 0.1), cy = narrow ? h * 0.18 : h * 0.5;
      const g = markG(svg, cx, cy, s);
      const parts = P.map((d, i) => { const pg = mk('g', {}, g); mk('path', { d, fill: i === 3 ? '#FBEFDD' : '#EEFAF8' }, pg); mk('path', { d, fill: 'none', stroke: i === 3 ? '#E8C48E' : '#A6E5DB', 'stroke-width': 1 / s }, pg); return pg; });
      const lost = parts[3], fillP = lost.firstChild, line = lost.lastChild;
      if (reduced) { fillP.setAttribute('fill', '#EEFAF8'); line.setAttribute('stroke', '#A6E5DB'); return; }
      lost.style.transformBox = 'fill-box'; lost.style.transformOrigin = 'center'; lost.style.transform = 'translate(10px,12px) rotate(14deg)';
      onEnter(() => {
        const a = lost.animate([{ transform: 'translate(10px,12px) rotate(14deg)' }, { transform: 'translate(0px,0px) rotate(0deg)' }], { duration: 1600, delay: 500, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' }); anims.push(a); a.onfinish = () => { lost.style.transform = ''; };
        anim(fillP, [{ fill: '#FBEFDD' }, { fill: '#EEFAF8' }], { duration: 900, delay: 1500, fill: 'forwards' });
        anim(line, [{ stroke: '#E8C48E' }, { stroke: '#A6E5DB' }], { duration: 900, delay: 1500, fill: 'forwards' });
      });
    },
    markGap() {
      // half a mark on each edge, joined by a dashed line that becomes solid when the section comes into view
      const s = Math.min(h * 0.5, w * 0.24, 300) / 58, y = h * 0.5;
      [[0, 0.18], [w, 0.18]].forEach(([x]) => { const g = markG(svg, x, y, s); petalPaths(g, { fill: '#EEFAF8' }); petalPaths(g, { fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s }); });
      const x0 = 29 * s, x1 = w - 29 * s, by = h - Math.min(56, h * 0.08);
      const dash = mk('path', { d: `M ${x0} ${y} C ${x0 + 60} ${by} ${x1 - 60} ${by} ${x1} ${y}`, fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1.5, 'stroke-dasharray': '6 10' }, svg);
      const solid = mk('path', { d: dash.getAttribute('d'), fill: 'none', stroke: '#17A595', 'stroke-width': 1.5, 'stroke-opacity': 0.7, 'stroke-linecap': 'round' }, svg);
      if (reduced) return;
      onEnter(() => drawIn([solid], 400, 2400), [solid]);
    },
    markCrop() {
      // one very large, faint mark cropped by the bottom-left corner; no motion
      const s = Math.max(h * 1.1, w * 0.5) / 58, g = markG(svg, w * 0.04, h * 0.98, s);
      petalPaths(g, { fill: '#EEFAF8', 'fill-opacity': 0.8 }); petalPaths(g, { fill: 'none', stroke: '#D3F2ED', 'stroke-width': 1 / s });
    },
    markDuo() {
      // two overlapping marks on the right, teal outline and peach fill, that slide together once on entry
      const narrow = w < 760, s = Math.min(h * (narrow ? 0.38 : 0.55), w * 0.28) / 58, cx = w - (narrow ? 50 : w * 0.12), cy = narrow ? h * 0.2 : h * 0.5;
      const a = mk('g', {}, svg), b = mk('g', {}, svg);
      petalPaths(markG(a, cx - 10 * s, cy, s), { fill: '#FBEFDD', 'fill-opacity': 0.9 });
      petalPaths(markG(b, cx + 10 * s, cy, s), { fill: 'none', stroke: '#6FD1C3', 'stroke-width': 1.3 / s });
      if (reduced) return;
      a.style.transform = 'translateX(-28px)'; b.style.transform = 'translateX(28px)'; a.style.opacity = b.style.opacity = '0';
      onEnter(() => [[a, -28], [b, 28]].forEach(([n, x]) => { const an = n.animate([{ transform: `translateX(${x}px)`, opacity: 0 }, { transform: 'translateX(0px)', opacity: 1 }], { duration: 1600, delay: 300, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' }); anims.push(an); an.onfinish = () => { n.style.transform = ''; n.style.opacity = '1'; }; }));
    },
    markScale() {
      // mark on the right settles from slightly smaller to full size as the section scrolls into view (no loop)
      const narrow = w < 760, s = Math.min(h * 0.7, w * (narrow ? 0.45 : 0.3)) / 58, cx = w - (narrow ? 20 : w * 0.1), cy = h * 0.5;
      const outer = mk('g', {}, svg), g = markG(outer, cx, cy, s);
      petalPaths(g, { fill: '#EEFAF8' }); petalPaths(g, { fill: 'none', stroke: '#A6E5DB', 'stroke-width': 1 / s });
      if (reduced) return;
      const upd = () => { const r = el.getBoundingClientRect(), vh = window.innerHeight, p = clamp((vh - r.top) / (vh * 0.9), 0, 1), k = 0.82 + 0.18 * sm(0, 1, p); outer.setAttribute('transform', `translate(${cx} ${cy}) scale(${k.toFixed(3)}) translate(${-cx} ${-cy})`); outer.style.opacity = String(0.4 + 0.6 * p); };
      upd(); setScroll(upd);
    },
    markLayers() {
      // three outline copies stepped diagonally in the top-right corner; still
      const narrow = w < 760, s = Math.min(h * 0.45, w * (narrow ? 0.35 : 0.2)) / 58, cx = w - (narrow ? 40 : w * 0.08), cy = narrow ? 70 : h * 0.3;
      [[2, 0.35], [1, 0.6], [0, 1]].forEach(([k, a]) => petalPaths(markG(svg, cx + k * 14, cy - k * 14, s), { fill: k === 0 ? '#EEFAF8' : 'none', stroke: '#A6E5DB', 'stroke-opacity': a, 'stroke-width': 1 / s }));
    },
    leftAssemble() { leftMark('assemble'); },
    leftPulse() { leftMark('pulse'); },
    leftTurn() { leftMark('turn'); },
    leftBreathe() { leftMark('breathe'); },
    leftSequence() { leftMark('sequence'); },
    leftRise() { leftMark('rise'); },
    leftSlant() {
      // large gradient mark cropped by the left edge, slightly slanted; drifts and turns a little with scroll (as on the home page)
      const W = Math.min(Math.max(320, w * 0.3), 480, h * 0.8), s = W / 52, cx = W * 0.04, cy = Math.max(W * 0.55, h * 0.36);
      const gid = 'mf-sl-' + Math.random().toString(36).slice(2, 7), gr = mk('linearGradient', { id: gid, x1: 0, y1: 0, x2: 1, y2: 1 }, mk('defs', {}, svg));
      mk('stop', { offset: 0, 'stop-color': '#6FD1C3', 'stop-opacity': 0.55 }, gr); mk('stop', { offset: 1, 'stop-color': '#D3F2ED', 'stop-opacity': 0.15 }, gr);
      const outer = mk('g', {}, svg); petalPaths(markG(outer, cx, cy, s), { fill: `url(#${gid})` });
      const upd = () => { const r = el.getBoundingClientRect(), vh = window.innerHeight, p = reduced ? 0.5 : clamp((vh - r.top) / (vh + r.height), 0, 1); outer.setAttribute('transform', `translate(0 ${((0.5 - p) * 80).toFixed(1)}) rotate(${(p * 10).toFixed(2)} ${cx} ${cy})`); };
      upd(); if (reduced) return; setScroll(upd);
    },
    petalField() {
      // single gradient petals scattered across the section; each drifts and turns a little with scroll (as on the home page)
      const gid = 'mf-pf-' + Math.random().toString(36).slice(2, 7), gr = mk('linearGradient', { id: gid, x1: 0, y1: 0, x2: 1, y2: 1 }, mk('defs', {}, svg));
      mk('stop', { offset: 0, 'stop-color': '#6FD1C3' }, gr); mk('stop', { offset: 1, 'stop-color': '#0D7A6E' }, gr);
      const k = w < 760 ? 0.6 : 1;
      const spots = [[0, 'r', 0.06, 0.03, 200, 0.10, -12, 50, -1], [3, 'r', -0.03, 0.40, 170, 0.16, -24, 60, -1], [2, 'r', 0.1, 0.76, 120, 0.14, -30, 50, -1], [1, 'l', -0.04, 0.58, 180, 0.14, -16, 60, -1], [3, 'l', 0.42, -0.06, 120, 0.10, 8, 50, 1]];
      const items = spots.map(([pi, side, fx, fy, pw, op, rot, tr, dir]) => {
        const g = mk('g', { opacity: op }, svg), path = mk('path', { d: P[pi], fill: `url(#${gid})` }, g), bb = path.getBBox();
        const wpx = pw * k, sc = wpx / bb.width, hpx = bb.height * sc;
        const x = side === 'r' ? w * (1 - fx) - wpx / 2 : w * fx + wpx / 2, y = h * fy + hpx / 2;
        return { g, bb, sc, x, y, rot, tr, dir };
      });
      const upd = () => {
        const r = el.getBoundingClientRect(), vh = window.innerHeight, t = reduced ? 1 : clamp((vh * 0.95 - r.top) / (vh * 0.7), 0, 1), p = 1 - Math.pow(1 - t, 3);
        items.forEach(it => it.g.setAttribute('transform', `translate(${it.x.toFixed(1)} ${(it.y + (0.5 - p) * it.tr).toFixed(1)}) rotate(${(it.rot + it.dir * p * 10).toFixed(2)}) scale(${it.sc.toFixed(4)}) translate(${(-it.bb.x - it.bb.width / 2).toFixed(2)} ${(-it.bb.y - it.bb.height / 2).toFixed(2)})`));
      };
      upd(); if (!reduced) setScroll(upd);
    },
    ctaSm() { V.cta(0.5, 280, 0.9); },
    ctaBox() { const pad = Math.min(72, Math.max(32, window.innerWidth * 0.05)), tr = pad + Math.min(640, w - 2 * pad); V.cta(0.5, 280, (tr + (w - tr) / 2) / w, 0.8, 0.5); }, // centred in the space right of the text
    cta(k = 0.75, cap = 560, x = 0.86, nx = 0.92, cy = 0.52) {
      const narrow = w < 760, s = Math.min(h * (narrow ? 0.7 * k / 1.05 : k), w * 0.6, cap) / 58, g = markG(svg, w * (narrow ? nx : x), h * cy, s);
      const parts = P.map((d, i) => { const pg = mk('g', {}, g); mk('path', { d, fill: '#0D7A6E', 'fill-opacity': 0.2, stroke: '#6FD1C3', 'stroke-opacity': 0.3, 'stroke-width': 1 / s }, pg); pg.dataset.i = i; return pg; });
      if (reduced) return;
      parts.forEach(pg => { const i = +pg.dataset.i; pg.style.opacity = '0'; pg.style.transform = `translate(${DIRS[i][0] * 14}px, ${DIRS[i][1] * 14}px)`; });
      io && io.disconnect();
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return; io.disconnect();
        parts.forEach((pg, i) => { const a = pg.animate([{ opacity: 0, transform: pg.style.transform }, { opacity: 1, transform: 'translate(0px, 0px)' }], { duration: 1800, delay: i * 90, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' }); anims.push(a); a.onfinish = () => { pg.style.opacity = '1'; pg.style.transform = ''; }; });
      }, { threshold: 0.3 });
      io.observe(el);
    }
  };
  const build = () => {
    const r = el.getBoundingClientRect(), nw = Math.round(r.width), nh = Math.round(r.height);
    if (!nw || !nh || (nw === w && nh === h)) return;
    w = nw; h = nh; anims.forEach(a => a.cancel()); anims = []; scrollFn = null; svg.innerHTML = ''; svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    V[kind] && V[kind]();
  };
  build();
  const ro = new ResizeObserver(build); ro.observe(el);
  if (kind === 'transition' && el.parentElement) ro.observe(el.parentElement);
  return () => { ro.disconnect(); io && io.disconnect(); anims.forEach(a => a.cancel()); scrollOn && window.removeEventListener('scroll', stableScroll); svg.remove(); bg && bg.remove(); };
}
