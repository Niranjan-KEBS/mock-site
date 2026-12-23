// Shooting stars hero backdrop: diagonal light streaks with soft glow tails and bright heads.
// 2D canvas, additive blending. Returns a dispose function.
const TAU = Math.PI * 2;
function hex(s) { const n = parseInt(s.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function mulberry32(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export async function mountStars(el, opts = {}) {
  const palette = (opts.palette || ['#17A595', '#3BBAAA', '#6FD1C3', '#4C7DFF', '#3A5BFF', '#5FA8FF']).map(hex);
  const angle = opts.angle ?? 0.56; // radians below horizontal, heading down-right
  const dirX = Math.cos(angle), dirY = Math.sin(angle);
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = mulberry32(11);

  const root = document.createElement('div');
  const mk = 'linear-gradient(100deg, transparent 18%, rgba(0,0,0,.55) 40%, #000 62%)';
  Object.assign(root.style, { position: 'absolute', inset: '0', maskImage: mk, webkitMaskImage: mk, pointerEvents: 'none' });
  const cv = document.createElement('canvas');
  Object.assign(cv.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
  root.append(cv); el.appendChild(root);
  const ctx = cv.getContext('2d');

  let w = 0, h = 0, dpr = 1, raf = 0, last = 0, visible = true, disposed = false;
  const stars = [];

  const spawn = (s, anywhere) => {
    const z = 0.25 + 0.75 * rand();
    // start on a line perpendicular to travel, upstream of the canvas
    const span = w + h;
    const off = (rand() - 0.3) * span;
    let x = -dirY * off, y = dirX * off;
    x -= dirX * 200; y -= dirY * 200;
    if (anywhere) { const adv = rand() * span; x += dirX * adv; y += dirY * adv; }
    s.x = x; s.y = y; s.z = z;
    s.len = (140 + 320 * rand()) * (0.5 + 0.7 * z);
    s.v = (180 + 420 * z) * (0.8 + 0.4 * rand());
    s.life = 1.6 + 2.6 * rand(); s.t = anywhere ? rand() * s.life : 0;
    s.c = palette[Math.floor(rand() * palette.length)];
    s.wd = 0.8 + 1.1 * z;
    return s;
  };
  const count = () => Math.max(18, Math.min(70, Math.round((w * h) / 16000)));
  const fill = (anywhere) => { const n = count(); while (stars.length < n) stars.push(spawn({}, anywhere)); stars.length = n; };

  const drawStar = (s) => {
    const p = s.t / s.life; if (p <= 0 || p >= 1) return;
    const a = Math.pow(Math.sin(Math.PI * p), 0.8) * (0.35 + 0.65 * s.z);
    const hx = s.x, hy = s.y, tx = hx - dirX * s.len, ty = hy - dirY * s.len;
    const [r, g, b] = s.c;
    // soft glow tail
    let gr = ctx.createLinearGradient(tx, ty, hx, hy);
    gr.addColorStop(0, `rgba(${r},${g},${b},0)`); gr.addColorStop(1, `rgba(${r},${g},${b},${(0.16 * a).toFixed(3)})`);
    ctx.strokeStyle = gr; ctx.lineWidth = 7 * s.wd + 4; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
    // core streak, sharpening toward the head
    const cx0 = hx - dirX * s.len * 0.55, cy0 = hy - dirY * s.len * 0.55;
    gr = ctx.createLinearGradient(cx0, cy0, hx, hy);
    gr.addColorStop(0, `rgba(${r},${g},${b},0)`); gr.addColorStop(0.8, `rgba(${r},${g},${b},${(0.85 * a).toFixed(3)})`);
    gr.addColorStop(1, `rgba(${Math.min(255, r + 120)},${Math.min(255, g + 120)},${Math.min(255, b + 120)},${a.toFixed(3)})`);
    ctx.strokeStyle = gr; ctx.lineWidth = s.wd; ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(hx, hy); ctx.stroke();
    // head glint
    const hr = 3 + 3 * s.z, rg = ctx.createRadialGradient(hx, hy, 0, hx, hy, hr);
    rg.addColorStop(0, `rgba(240,255,252,${(0.9 * a).toFixed(3)})`); rg.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, TAU); ctx.fill();
  };
  const render = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    for (const s of stars) drawStar(s);
  };
  const step = (dt) => {
    for (const s of stars) {
      s.t += dt; s.x += dirX * s.v * dt; s.y += dirY * s.v * dt;
      if (s.t >= s.life || s.x - dirX * s.len > w + 40 || s.y - dirY * s.len > h + 40) spawn(s, false);
    }
  };
  const frame = (now) => {
    if (disposed) return;
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    step(dt); render(); raf = requestAnimationFrame(frame);
  };
  const start = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const onVis = () => { if (document.hidden || !visible || reduced) stop(); else if (!disposed) start(); };
  const resize = () => {
    const r = el.getBoundingClientRect(), nw = Math.max(1, r.width), nh = Math.max(1, r.height);
    const d = Math.min(window.devicePixelRatio || 1, 2);
    if (nw === w && nh === h && d === dpr) return;
    w = nw; h = nh; dpr = d; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    fill(true); render();
  };

  resize();
  const ro = new ResizeObserver(resize); ro.observe(el);
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; onVis(); }); io.observe(el);
  document.addEventListener('visibilitychange', onVis);
  if (!reduced) start();
  return () => { disposed = true; stop(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); root.remove(); };
}
