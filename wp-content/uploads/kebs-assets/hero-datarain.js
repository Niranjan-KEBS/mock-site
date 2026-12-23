// Data rain hero backdrop: a falling flow field of light trails that parts around the cursor
// (potential flow + shed vortices). 2D canvas, KEBS teal palette. Returns a dispose function.
const MAX = 5000, L = 19, STEP = 1 / 60, PUFFS = 32, TAU = Math.PI * 2, AGE_BUCKETS = 6, SEGS = 3;
const BASE_ALPHA = [0.2, 0.32, 0.48], BASE_WIDTH = [0.7, 0.9, 1.2], ALPHA_GAIN = 1.3, HEAD_WIDTH = 1.4;
const K_RELAX = 1 - Math.exp(-STEP / 0.12), K_Q = 1 - Math.exp(-STEP * 8), K_CURSOR = 1 - Math.exp(-STEP * 18);
const K_VEL = 1 - Math.exp(-STEP * 10), K_IN = 1 - Math.exp(-STEP / 0.06), K_OUT = 1 - Math.exp(-STEP / 0.2);
const FIRE_P = 0.03 * STEP, FIRE_DECAY = Math.exp(-STEP / 0.45), PUFF_DECAY = Math.exp(-STEP / 1.1);
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
function mulberry32(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hex(s) { s = s.replace('#', ''); const n = parseInt(s, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function wave(lambda, angle, om, ph, amp) { const k = TAU / lambda; return { kx: k * Math.cos(angle), ky: k * Math.sin(angle), om, ph, au: amp * Math.sin(angle), av: -amp * Math.cos(angle) }; }
const W0 = wave(380, 0.35, 0.18, 0.7, 16), W1 = wave(620, 1.9, 0.27, 2.1, 13), W2 = wave(900, 3.4, 0.35, 4.2, 10);

export async function mountDataRain(el, opts = {}) {
  // KEBS brand teal scale on Ink: calm 500, mid 300, hot 100, core 50
  const pal = Object.assign({ calm: '#17A595', mid: '#6FD1C3', hot: '#D3F2ED', core: '#EEFAF8' }, opts.palette || {});
  const flow = clamp(opts.flowSpeed ?? 0.7, 0.05, 5), obsR = opts.obstacleRadius ?? 72, autopilot = opts.autopilot ?? true;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = mulberry32(7);

  const root = document.createElement('div');
  const mk = 'linear-gradient(100deg, transparent 22%, rgba(0,0,0,.5) 42%, #000 64%)';
  Object.assign(root.style, { position: 'absolute', inset: '0', maskImage: mk, webkitMaskImage: mk });
  const bloom = document.createElement('canvas'), main = document.createElement('canvas');
  Object.assign(bloom.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', filter: 'blur(10px)', opacity: '0.6' });
  Object.assign(main.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
  root.append(bloom, main); el.appendChild(root);
  const ctx = main.getContext('2d'), bctx = bloom.getContext('2d');

  let disposed = false, initialised = false, live = false, w = 0, h = 0, dpr = 1, bw = 1, bh = 1, visible = true;
  const px = new Float32Array(MAX), py = new Float32Array(MAX), vx = new Float32Array(MAX), vy = new Float32Array(MAX);
  const pz = new Float32Array(MAX), v0 = new Float32Array(MAX), qv = new Float32Array(MAX), fire = new Float32Array(MAX);
  const len = new Uint8Array(MAX), hx = new Float32Array(MAX * L), hy = new Float32Array(MAX * L);
  let head = 0;
  const groupList = Array.from({ length: 6 }, () => new Int32Array(MAX)), groupCount = new Int32Array(6);
  const strokeStyles = new Array(6 * AGE_BUCKETS).fill(''), strokeWidths = new Float32Array(6 * AGE_BUCKETS), headStyles = ['', ''];
  let halo = null;
  const pX = new Float32Array(PUFFS), pY = new Float32Array(PUFFS), pG = new Float32Array(PUFFS), pAge = new Float32Array(PUFFS), pAlive = new Uint8Array(PUFFS);
  const aX = new Float32Array(PUFFS), aY = new Float32Array(PUFFS), aG = new Float32Array(PUFFS), aC2 = new Float32Array(PUFFS), aR2 = new Float32Array(PUFFS);
  let aCount = 0, puffCursor = 0, shedSign = 1, shedAcc = 0, simTime = 0, liveTime = 0, active = 0, quality = 1;
  let pointerActive = false, pointerX = 0, pointerY = 0, idleSince = 0, idleDelay = 1.2, prevSrc = 0;
  let tgtX = 0, tgtY = 0, cx = 0, cy = 0, pcx = 0, pcy = 0, vcx = 0, vcy = 0, influence = 0, curA = 64;
  let raf = 0, last = 0, acc = 0, frameEma = 16.7, workEma = 4, slowFrames = 0, fastFrames = 0;

  const buildStyles = () => {
    const cols = [hex(pal.calm), hex(pal.mid), hex(pal.hot)], core = hex(pal.core), hot = cols[2];
    for (let g = 0; g < 6; g++) {
      const depth = g < 3 ? 0 : 1, b = g % 3, c = cols[b];
      for (let ab = 0; ab < AGE_BUCKETS; ab++) {
        const fall = Math.pow(1 - (ab + 0.5) / AGE_BUCKETS, 1.5);
        const al = Math.min(0.95, BASE_ALPHA[b] * (depth === 0 ? 0.55 : 1) * fall * ALPHA_GAIN);
        strokeStyles[g * AGE_BUCKETS + ab] = `rgba(${c[0]},${c[1]},${c[2]},${al.toFixed(3)})`;
        strokeWidths[g * AGE_BUCKETS + ab] = clamp(BASE_WIDTH[b] * (depth === 0 ? 0.75 : 1) * (1 - (0.45 * ab) / AGE_BUCKETS), 0.6, 1.3);
      }
    }
    headStyles[0] = `rgba(${core[0]},${core[1]},${core[2]},0.45)`; headStyles[1] = `rgba(${core[0]},${core[1]},${core[2]},0.8)`;
    const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    gr.addColorStop(0, `rgba(${hot[0]},${hot[1]},${hot[2]},1)`); gr.addColorStop(0.45, `rgba(${hot[0]},${hot[1]},${hot[2]},0.32)`); gr.addColorStop(1, `rgba(${hot[0]},${hot[1]},${hot[2]},0)`);
    halo = gr;
  };
  const seed = (i, uniform) => {
    const x = uniform ? rand() * w : -40 + rand() * (w + 80), y = uniform ? rand() * h : -40 - rand() * 80;
    const z = 0.35 + 0.65 * rand(), nominal = 70 + 90 * z * z;
    pz[i] = z; v0[i] = nominal; len[i] = 9 + Math.floor(rand() * 11); px[i] = x; py[i] = y; vx[i] = 0; vy[i] = nominal * flow; qv[i] = 1; fire[i] = 0;
    const base = i * L; for (let k = 0; k < L; k++) { hx[base + k] = x; hy[base + k] = y; }
  };
  const seedAll = () => { for (let i = 0; i < MAX; i++) seed(i, true); };
  const applyCount = (uniform) => {
    const target = clamp(Math.round(opts.count ?? (w * h) / 900), 600, 3200);
    const next = clamp(Math.round(target * quality), 1, MAX);
    for (let i = active; i < next; i++) seed(i, uniform);
    active = next;
  };
  const spawnPuff = (a, speed) => {
    const dxn = vcx / speed, dyn = vcy / speed, s = shedSign; shedSign = -shedSign;
    const j = puffCursor; puffCursor = (puffCursor + 1) % PUFFS;
    pX[j] = cx - dxn * 0.6 * a - dyn * s * 0.7 * a; pY[j] = cy - dyn * 0.6 * a + dxn * s * 0.7 * a;
    pG[j] = clamp(s * Math.min(speed, 1200) * a * 1.5, -105000, 105000); pAge[j] = 0; pAlive[j] = 1;
  };

  const simulate = () => {
    head = (head + 1) % L; simTime += STEP; if (live) liveTime += STEP;
    const ghost = !reduced && autopilot && !pointerActive && live && liveTime - idleSince >= idleDelay;
    const src = pointerActive ? 2 : ghost ? 1 : 0;
    if (src === 1) { tgtX = w * (0.72 + 0.16 * Math.sin(0.37 * liveTime)); tgtY = h * (0.45 + 0.25 * Math.sin(0.53 * liveTime + 1.2)); }
    else if (src === 2) { tgtX = pointerX; tgtY = pointerY; }
    const snap = src !== 0 && prevSrc === 0 && influence < 0.05; prevSrc = src;
    if (snap) { cx = pcx = tgtX; cy = pcy = tgtY; vcx = vcy = 0; }
    else { pcx = cx; pcy = cy; cx += (tgtX - cx) * K_CURSOR; cy += (tgtY - cy) * K_CURSOR; vcx += ((cx - pcx) / STEP - vcx) * K_VEL; vcy += ((cy - pcy) / STEP - vcy) * K_VEL; }
    influence += ((src !== 0 ? 1 : 0) - influence) * (src !== 0 ? K_IN : K_OUT);
    const infl = influence, vcMag = Math.sqrt(vcx * vcx + vcy * vcy), a = obsR + Math.min(vcMag * 0.025, 36); curA = a;
    if (infl > 0.3 && vcMag > 60) {
      const dxm = cx - pcx, dym = cy - pcy; shedAcc += Math.sqrt(dxm * dxm + dym * dym);
      let guard = 0; while (shedAcc >= 28 && guard < 4) { shedAcc -= 28; guard++; spawnPuff(a, vcMag); }
      if (shedAcc >= 28) shedAcc = 0;
    } else shedAcc = 0;
    aCount = 0;
    const drift = 0.5 * 115 * flow * STEP;
    for (let j = 0; j < PUFFS; j++) {
      if (!pAlive[j]) continue;
      const age = pAge[j] + STEP; if (age > 2.4) { pAlive[j] = 0; continue; }
      pAge[j] = age; pG[j] *= PUFF_DECAY; pY[j] += drift;
      const c2 = 676 + 90 * age;
      aX[aCount] = pX[j]; aY[aCount] = pY[j]; aG[aCount] = pG[j] / TAU; aC2[aCount] = c2; aR2[aCount] = 36 * c2; aCount++;
    }
    const ph0 = W0.om * simTime + W0.ph, ph1 = W1.om * simTime + W1.ph, ph2 = W2.om * simTime + W2.ph;
    const obsOn = infl > 0.002, projectOn = infl > 0.05, projScale = Math.min(1, infl * 1.5), rb = h + 40, rr = w + 120;
    for (let i = 0; i < active; i++) {
      const x0 = px[i], y0 = py[i], z = pz[i], v0e = v0[i] * flow;
      const c0 = Math.cos(W0.kx * x0 + W0.ky * y0 + ph0), c1 = Math.cos(W1.kx * x0 + W1.ky * y0 + ph1), c2 = Math.cos(W2.kx * x0 + W2.ky * y0 + ph2);
      let tx = (W0.au * c0 + W1.au * c1 + W2.au * c2) * z, ty = v0e + (W0.av * c0 + W1.av * c1 + W2.av * c2) * z;
      const zf = 0.55 + 0.45 * z, aE = a * zf, rx = x0 - cx, ry = y0 - cy;
      let pertX = 0, pertY = 0, deficit = 0;
      if (obsOn) {
        const d2 = rx * rx + ry * ry;
        let Ux = -vcx, Uy = v0e - vcy, U = Math.sqrt(Ux * Ux + Uy * Uy);
        if (U > 1e-3) {
          if (U > 900) { const sc = 900 / U; Ux *= sc; Uy *= sc; U = 900; }
          const ex = Ux / U, ey = Uy / U, s = rx * ex + ry * ey, n = -rx * ey + ry * ex;
          if (s > 0 && s < 12 * aE) { const wd = 0.9 * aE + 0.2 * s, nn = n / wd; deficit = 0.55 * Math.exp(-s / (3 * aE)) * Math.exp(-nn * nn); }
          const near = 9 * aE;
          if (d2 < near * near) {
            const rho2 = Math.max(s * s + n * n, aE * aE * 0.64), k = (aE * aE) / (rho2 * rho2);
            const ds = -U * k * (s * s - n * n), dn = -U * k * 2 * s * n;
            let win = 1; const inner = 5 * aE;
            if (d2 > inner * inner) { const t = (Math.sqrt(d2) - inner) / (4 * aE); win = 1 - t * t * (3 - 2 * t); }
            pertX = (ds * ex - dn * ey) * win; pertY = (ds * ey + dn * ex) * win;
          }
        }
      }
      let vorX = 0, vorY = 0;
      for (let j = 0; j < aCount; j++) {
        const dx = x0 - aX[j], dy = y0 - aY[j], d2p = dx * dx + dy * dy + 1e-3, r2 = aR2[j];
        if (d2p < r2) { const f = (aG[j] * (1 - Math.exp(-d2p / aC2[j]))) / d2p, wn = 1 - d2p / r2, fw = f * wn * wn * zf; vorX += -dy * fw; vorY += dx * fw; }
      }
      const keep = 1 - deficit * infl;
      tx = tx * keep + pertX * infl + vorX; ty = ty * keep + pertY * infl + vorY;
      let ux = vx[i] + (tx - vx[i]) * K_RELAX, uy = vy[i] + (ty - vy[i]) * K_RELAX;
      const sp2 = ux * ux + uy * uy; if (sp2 > 810000) { const sc = 900 / Math.sqrt(sp2); ux *= sc; uy *= sc; }
      let x = x0 + ux * STEP, y = y0 + uy * STEP;
      if (projectOn) {
        const aP = aE * projScale, qx = x - cx, qy = y - cy, q2 = qx * qx + qy * qy, lim = 0.98 * aP;
        if (q2 < lim * lim) {
          const r = Math.sqrt(q2), nx = r < 1e-3 ? 0 : qx / r, ny = r < 1e-3 ? 1 : qy / r;
          x = cx + nx * aP; y = cy + ny * aP;
          const vn = (ux - vcx) * nx + (uy - vcy) * ny; if (vn < 0) { ux -= vn * nx; uy -= vn * ny; }
        }
      }
      vx[i] = ux; vy[i] = uy; px[i] = x; py[i] = y;
      if (y > rb || x < -120 || x > rr || y < -600) { seed(i, false); continue; }
      qv[i] += (Math.sqrt(ux * ux + uy * uy) / v0e - qv[i]) * K_Q;
      if (rand() < FIRE_P) fire[i] = 1; else { const f = fire[i] * FIRE_DECAY; fire[i] = f < 0.01 ? 0 : f; }
      const slot = i * L + head; hx[slot] = x; hy[slot] = y;
    }
  };

  const render = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (influence > 0.02 && halo) {
      const sp = Math.sqrt(vcx * vcx + vcy * vcy), r = 1.5 * curA;
      ctx.globalAlpha = Math.min(1, (0.04 + Math.min(sp / 4000, 0.05)) * influence);
      ctx.setTransform(dpr * r, 0, 0, dpr * r, dpr * cx, dpr * cy); ctx.fillStyle = halo; ctx.fillRect(-1, -1, 2, 2);
      ctx.globalAlpha = 1; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    groupCount.fill(0);
    for (let i = 0; i < active; i++) {
      const q = qv[i]; let b = q < 1.25 ? 0 : q < 1.85 ? 1 : 2; if (fire[i] > 0.35 && b < 2) b++;
      const g = (pz[i] < 0.62 ? 0 : 3) + b; groupList[g][groupCount[g]++] = i;
    }
    for (let g = 0; g < 6; g++) {
      const cnt = groupCount[g]; if (!cnt) continue; const list = groupList[g];
      for (let ab = 0; ab < AGE_BUCKETS; ab++) {
        const k0 = ab * SEGS, k1 = k0 + SEGS;
        ctx.strokeStyle = strokeStyles[g * AGE_BUCKETS + ab]; ctx.lineWidth = strokeWidths[g * AGE_BUCKETS + ab]; ctx.beginPath();
        for (let j = 0; j < cnt; j++) {
          const i = list[j], segs = len[i] - 1; if (k0 >= segs) continue;
          const base = i * L, kEnd = Math.min(k1, segs); let idx = (head - k0 + L) % L;
          ctx.moveTo(hx[base + idx], hy[base + idx]);
          for (let k = k0; k < kEnd; k++) { idx = idx === 0 ? L - 1 : idx - 1; ctx.lineTo(hx[base + idx], hy[base + idx]); }
        }
        ctx.stroke();
      }
    }
    const prevHead = head === 0 ? L - 1 : head - 1; ctx.lineWidth = HEAD_WIDTH;
    for (let depth = 0; depth < 2; depth++) {
      ctx.strokeStyle = headStyles[depth]; ctx.beginPath();
      for (let b = 1; b < 3; b++) {
        const g = depth * 3 + b, cnt = groupCount[g], list = groupList[g];
        for (let j = 0; j < cnt; j++) { const i = list[j]; if (b === 1 && fire[i] <= 0.5) continue; const base = i * L; ctx.moveTo(hx[base + head], hy[base + head]); ctx.lineTo(hx[base + prevHead], hy[base + prevHead]); }
      }
      ctx.stroke();
    }
    bctx.clearRect(0, 0, bw, bh); bctx.drawImage(main, 0, 0, bw, bh);
  };
  const presim = (sec) => { for (let s = 0, n = Math.round(sec / STEP); s < n; s++) simulate(); };
  const rebuildStatic = () => {
    seedAll(); active = 0; applyCount(true);
    pointerActive = true; pointerX = tgtX = cx = pcx = w * 0.72; pointerY = tgtY = cy = pcy = h * 0.45;
    vcx = vcy = 0; influence = 1; prevSrc = 2; aCount = 0; pAlive.fill(0); presim(3); render();
  };
  const resize = () => {
    const r = el.getBoundingClientRect(), nw = Math.max(1, r.width), nh = Math.max(1, r.height);
    let d = Math.min(window.devicePixelRatio || 1, 2); if (nw * nh * d * d > 4.5e6) d = Math.sqrt(4.5e6 / (nw * nh));
    if (nw === w && nh === h && d === dpr) return;
    w = nw; h = nh; dpr = d;
    main.width = Math.round(w * dpr); main.height = Math.round(h * dpr);
    bw = Math.ceil(w / 4); bh = Math.ceil(h / 4); bloom.width = bw; bloom.height = bh; bctx.imageSmoothingEnabled = true;
    if (!initialised) return;
    if (reduced) { rebuildStatic(); return; }
    for (let i = 0; i < active; i++) if (px[i] < -120 || px[i] > w + 120 || py[i] > h + 40) seed(i, false);
    applyCount(true); render();
  };
  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) { onLeave(); return; }
    pointerX = e.clientX - r.left; pointerY = e.clientY - r.top; pointerActive = true;
  };
  const onLeave = () => { if (!pointerActive) return; pointerActive = false; idleSince = liveTime; idleDelay = 4; };
  const onUp = (e) => { if (e.pointerType !== 'mouse') onLeave(); };
  const frame = (now) => {
    if (disposed) return;
    const dt = Math.max(0, now - last); last = now; acc += Math.min(0.05, dt / 1000);
    const t0 = performance.now(); let n = 0;
    while (acc >= STEP && n < 3) { simulate(); acc -= STEP; n++; }
    if (n === 3) acc = 0; if (n > 0) render();
    const work = performance.now() - t0;
    if (dt > 0 && dt < 100) { frameEma += (dt - frameEma) * 0.05; workEma += (work - workEma) * 0.05; }
    if (frameEma > 20) { slowFrames++; fastFrames = 0; } else if (frameEma < 18.5 && workEma < 12) { fastFrames++; slowFrames = 0; } else { slowFrames = fastFrames = 0; }
    if (slowFrames >= 60 && quality > 0.4) { quality = Math.max(0.4, quality - 0.1); slowFrames = 0; applyCount(false); }
    else if (fastFrames >= 180 && quality < 1) { quality = Math.min(1, quality + 0.05); fastFrames = 0; applyCount(false); }
    raf = requestAnimationFrame(frame);
  };
  const start = () => { cancelAnimationFrame(raf); last = performance.now(); acc = 0; raf = requestAnimationFrame(frame); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const onVis = () => { if (document.hidden || !visible) stop(); else if (live && !disposed) start(); };

  resize(); buildStyles(); seedAll(); applyCount(true);
  cx = pcx = tgtX = w * 0.72; cy = pcy = tgtY = h * 0.5;
  const ro = new ResizeObserver(resize); ro.observe(el);
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; onVis(); }); io.observe(el);
  if (reduced) { initialised = true; rebuildStatic(); }
  else {
    presim(2.5); render(); initialised = true; live = true;
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onLeave, { passive: true });
    window.addEventListener('blur', onLeave);
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    start();
  }
  return () => {
    disposed = true; live = false; stop(); ro.disconnect(); io.disconnect();
    window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerdown', onMove);
    window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onLeave);
    window.removeEventListener('blur', onLeave); document.documentElement.removeEventListener('pointerleave', onLeave);
    document.removeEventListener('visibilitychange', onVis); root.remove();
  };
}
