// Looping 3D braid backdrops for the hero.
// mode: 'orderly' (three matte-satin bands, 12s seamless loop) | 'silk' (glossy satin ribbons) | 'glass' (liquid-glass translucent ribbons) | 'cable' (fibre bundles)
export async function mountHero3D(el, opts = {}) {
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
  const mode = opts.mode || 'silk';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!opts.preserve || location.search.includes('preserve3d') });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  el.appendChild(renderer.domElement);
  Object.assign(renderer.domElement.style, { width: '100%', height: '100%', display: 'block' });

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 14);
  const root = new THREE.Group();
  scene.add(root);
  const mats = [], geos = [];
  const uT = { value: 0 }, uP = { value: 0 }, LOOP = 14;
  const X0 = -14, X1 = 14;

  // Shared braid centreline: true 3-strand braid (over/under) riding a slow travelling wave.
  const BRAID = `
    uniform float uT, uPh, uR, uK;
    vec3 centre(float x){
      float t = uT*0.28;
      float a = x*uK - t*1.6 + uPh;
      vec3 c = vec3(x, sin(a)*uR, sin(2.0*a)*uR*0.55);
      c.y += sin(x*0.16 + t*0.9)*0.9 + sin(x*0.33 - t*0.6)*0.25;
      c.z += cos(x*0.12 + t*0.7)*0.6;
      return c;
    }
    void frame(float x, out vec3 c, out vec3 N, out vec3 B){
      c = centre(x);
      vec3 T = normalize(centre(x + 0.02) - c);
      N = normalize(cross(T, vec3(0.0, 0.0, 1.0)));
      B = normalize(cross(T, N));
    }`;
  const strandU = (i, extra = {}) => ({ uT, uPh: { value: i * 2.0944 }, uR: { value: 1.05 }, uK: { value: 0.62 }, ...extra });

  if (mode === 'silk' || mode === 'glass') {
    const g = new THREE.PlaneGeometry(X1 - X0, 1, 600, 8);
    geos.push(g);
    const glass = mode === 'glass';
    const palettes = glass
      ? [[0x6fd1c3, 0xa6e5db], [0x9a86d8, 0xd3c9f2], [0xf2b38a, 0xf8d9c2]]
      : [[0x174f49, 0xf0915a], [0x0d5a52, 0xe7a77c], [0x1c6a61, 0xf2b38a]];
    [0, 1, 2].forEach(i => {
      const m = new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: !glass,
        blending: glass ? THREE.AdditiveBlending : THREE.NormalBlending,
        uniforms: strandU(i, { uW: { value: glass ? 0.95 : 0.85 },
          uA: { value: new THREE.Color(palettes[i][0]) }, uB: { value: new THREE.Color(palettes[i][1]) },
          uSheen: { value: new THREE.Color(0x6fd1c3) } }),
        vertexShader: BRAID + `
          uniform float uW; varying vec3 vP; varying float vX; varying float vO;
          void main(){
            float x = position.x, o = position.y;
            vec3 c, N, B; frame(x, c, N, B);
            float tw = 0.9*sin(x*0.31 - uT*0.3 + uPh);
            vec3 d = N*cos(tw) + B*sin(tw);
            float w = uW * (0.8 + 0.2*sin(x*0.5 + uPh));
            vec3 p = c + d * o * w;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vP = mv.xyz; vX = x; vO = o;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: glass ? `
          uniform vec3 uA, uB; varying vec3 vP; varying float vX; varying float vO;
          void main(){
            vec3 n = normalize(cross(dFdx(vP), dFdy(vP)));
            vec3 v = normalize(-vP); float nv = abs(dot(n, v));
            float fres = pow(1.0 - nv, 2.2);
            vec3 L = normalize(vec3(-0.3, 0.8, 0.6));
            float spec = pow(max(dot(reflect(-L, n), v), 0.0), 60.0) + pow(max(dot(reflect(-L, -n), v), 0.0), 60.0);
            float film = 0.5 + 0.5*sin(nv*9.0 + vX*0.35);
            vec3 col = mix(uA, uB, film);
            float edge = smoothstep(0.40, 0.5, abs(vO));
            float fade = smoothstep(-11.0, -2.5, vX) * smoothstep(14.0, 9.0, vX);
            float a = (0.05 + fres*0.55 + edge*0.35 + spec*0.9) * fade;
            gl_FragColor = vec4(col + vec3(spec*0.6), clamp(a, 0.0, 1.0));
            #include <colorspace_fragment>
          }` : `
          uniform vec3 uA, uB, uSheen; varying vec3 vP; varying float vX; varying float vO;
          void main(){
            vec3 n = normalize(cross(dFdx(vP), dFdy(vP)));
            vec3 v = normalize(-vP);
            if (dot(n, v) < 0.0) n = -n;
            vec3 L1 = normalize(vec3(0.6, 0.5, -0.4));
            vec3 L2 = normalize(vec3(-0.4, 0.7, 0.8));
            float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
            float spec1 = pow(max(dot(reflect(-L1, n), v), 0.0), 16.0);
            float spec2 = pow(max(dot(reflect(-L2, n), v), 0.0), 48.0);
            float diff = 0.5 + 0.5*dot(n, L2);
            float satin = 0.85 + 0.15*sin(vO*40.0);
            vec3 col = uA * (0.45 + 0.8*diff) * satin + uSheen * spec2 * 0.9 + uB * (spec1*1.5 + fres*1.0);
            float fade = smoothstep(-11.0, -3.0, vX);
            gl_FragColor = vec4(col, fade);
            #include <colorspace_fragment>
          }`
      });
      root.add(new THREE.Mesh(g, m)); mats.push(m);
    });
  }

  if (mode === 'cable') {
    const FIB = 28, PTS = 420;
    const pos = new Float32Array(FIB * PTS * 3), idx = [];
    let k = 0;
    for (let f = 0; f < FIB; f++) {
      const th = (f / FIB) * Math.PI * 2, r = 0.12 + 0.3 * ((f * 7919) % FIB) / FIB;
      for (let p = 0; p < PTS; p++) {
        pos[k++] = X0 + (X1 - X0) * p / (PTS - 1); pos[k++] = th; pos[k++] = r;
        if (p < PTS - 1) idx.push(f * PTS + p, f * PTS + p + 1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
    geos.push(g);
    const cols = [[0x17a595, 0xa6e5db], [0x3bbaaa, 0xf2b38a], [0x0d7a6e, 0x9a86d8]];
    [0, 1, 2].forEach(i => {
      const m = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: strandU(i, { uA: { value: new THREE.Color(cols[i][0]) }, uB: { value: new THREE.Color(cols[i][1]) } }),
        vertexShader: BRAID + `
          varying float vX; varying float vZ; varying float vR;
          void main(){
            float x = position.x, th = position.y, r = position.z;
            vec3 c, N, B; frame(x, c, N, B);
            float s = th + x*1.4 - uT*0.5;
            float rr = r * (0.9 + 0.25*sin(x*0.4 + uPh - uT*0.4));
            vec3 p = c + (N*cos(s) + B*sin(s)) * rr;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vX = x; vZ = p.z; vR = r;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform vec3 uA, uB; varying float vX; varying float vZ; varying float vR;
          void main(){
            vec3 col = mix(uA, uB, smoothstep(-4.0, 12.0, vX));
            float depth = clamp(0.5 + vZ*0.25, 0.15, 1.0);
            float fade = smoothstep(-11.0, -2.5, vX);
            gl_FragColor = vec4(col, 0.55 * depth * fade);
            #include <colorspace_fragment>
          }`
      });
      root.add(new THREE.LineSegments(g, m)); mats.push(m);
    });
  }


  if (mode === 'orderly') {
    // Coordinated 3-strand braid: strand i rides y = A·sin(a+φi), z = D·sin(2(a+φi)), φi = i·2π/3.
    // Any two strands cross in y exactly where their z values are ±0.87·D apart, so every crossing is a clean over-under.
    // Contact shadows are computed analytically from the other two strands' centres. All motion is periodic in uP.
    const g = new THREE.PlaneGeometry(X1 - X0, 1, 640, 24);
    geos.push(g);
    const bases = [0x0f6158, 0x2a3d41, 0x0b5149];
    [0, 1, 2].forEach(i => {
      const m = new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { uP, uPh: { value: i * 2.0944 }, uA: { value: 0.5 }, uD: { value: 0.36 }, uK: { value: 1.45 },
          uHW: { value: 0.27 }, uHT: { value: 0.13 },
          uBase: { value: new THREE.Color(bases[i]) }, uTeal: { value: new THREE.Color(0x6fd1c3) },
          uWarm: { value: new THREE.Color(0xf2b38a) } },
        vertexShader: `
          uniform float uP, uPh, uA, uD, uK, uHW, uHT;
          varying vec3 vP; varying vec3 vN; varying vec3 vT; varying float vOcc; varying float vZ;
          float ang(float x, float ph){ return x*uK - uP + ph; }
          vec3 axis(float x){ return vec3(x, sin(x*0.12 - uP)*0.12, cos(x*0.09 - uP)*0.08); }
          vec3 centre(float x, float ph){ float a = ang(x, ph); return axis(x) + vec3(0.0, sin(a)*uA, sin(2.0*a)*uD); }
          void main(){
            float x = position.x, th = position.y * 6.2831853;
            vec3 c = centre(x, uPh);
            vec3 T = normalize(centre(x + 0.02, uPh) - c);
            vec3 N = normalize(cross(T, vec3(0.0, 0.0, 1.0)));
            vec3 B = normalize(cross(T, N));
            if (B.z < 0.0) B = -B;
            float cs = cos(th), sn = sin(th);
            vec3 off = N*sign(cs)*pow(abs(cs), 0.7)*uHW + B*sign(sn)*pow(abs(sn), 0.7)*uHT;
            vec3 nrm = N*sign(cs)*pow(abs(cs), 1.3)/uHW + B*sign(sn)*pow(abs(sn), 1.3)/uHT;
            vec3 p = c + off;
            float occ = 0.0;
            for (int k = 1; k < 3; k++) {
              vec3 o = centre(x, uPh + float(k)*2.0944);
              float dy = abs(p.y - o.y), dz = o.z - p.z;
              occ += smoothstep(uHW*2.1, uHW*0.6, dy) * smoothstep(-0.02, 0.25, dz) * smoothstep(0.9, 0.2, dz);
            }
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vP = mv.xyz; vN = normalize(normalMatrix * nrm); vT = normalize(normalMatrix * T);
            vOcc = clamp(occ, 0.0, 1.0); vZ = (p.z - axis(x).z) / (uD + uHT);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform float uP; uniform vec3 uBase, uTeal, uWarm;
          varying vec3 vP; varying vec3 vN; varying vec3 vT; varying float vOcc; varying float vZ;
          void main(){
            vec3 n = normalize(vN), v = normalize(-vP), T = normalize(vT);
            if (dot(n, v) < 0.0) n = -n;
            vec3 L1 = normalize(vec3(0.35 + 0.25*sin(uP), 0.8, 0.6));
            vec3 L2 = normalize(vec3(-0.7, -0.2, 0.45));
            vec3 L3 = normalize(vec3(0.8, -0.6, 0.25));
            float diff = max(dot(n, L1), 0.0);
            float fill = max(dot(n, L2), 0.0);
            vec3 H = normalize(L1 + v);
            float th = dot(T, H);
            float satin = pow(sqrt(max(1.0 - th*th, 0.0)), 60.0) * smoothstep(0.1, 0.6, diff) * 0.8;
            float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0) * max(dot(n, normalize(vec3(0.6, 0.6, -0.2))), 0.0);
            float warm = pow(max(dot(reflect(-L3, n), v), 0.0), 30.0);
            float depth = mix(0.62, 1.0, smoothstep(-1.0, 1.0, vZ));
            float shade = (1.0 - 0.6*vOcc) * depth;
            vec3 col = uBase * (0.22 + 0.9*diff + 0.15*fill) * shade
                     + uTeal * (satin*0.22 + rim*0.18) * shade
                     + uWarm * warm * 0.012 * shade;
            gl_FragColor = vec4(col, 1.0);
            #include <colorspace_fragment>
          }`
      });
      root.add(new THREE.Mesh(g, m)); mats.push(m);
    });
  }
  const orderly = mode === 'orderly';
  root.rotation.set(orderly ? 0.1 : 0.12, orderly ? -0.25 : -0.3, orderly ? -1.02 : 0.4);
  if (orderly) { const mk = 'linear-gradient(100deg, transparent 30%, rgba(0,0,0,.55) 46%, #000 62%)'; Object.assign(renderer.domElement.style, { maskImage: mk, webkitMaskImage: mk }); }
  const resize = () => {
    const w = el.clientWidth || 1, h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const narrow = w < 900;
    if (orderly) { const hw = Math.tan(20 * Math.PI / 180) * 14 * camera.aspect, hh = hw / camera.aspect; const vis = Math.min(1, (window.innerHeight - 72) / h); const cy = hh * (1 - vis); root.position.set(hw * (narrow ? 0.55 : 0.5), cy + hh * 0.05, 0); root.scale.setScalar(hh * vis * (narrow ? 0.28 : 0.44)); }
    else { root.position.set(narrow ? 1.6 : 3.8, narrow ? 2.6 : 0.6, 0); root.scale.setScalar(narrow ? 0.75 : 1); }
  };
  const ro = new ResizeObserver(resize); ro.observe(el); resize();

  let visible = true, raf = 0, last = performance.now(), t = 0;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !reduced) { last = performance.now(); loop(); } });
  io.observe(el);
  const mouse = { x: 0, y: 0 };
  const onMove = (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; };
  if (!reduced && !orderly) window.addEventListener('pointermove', onMove);

  const frame = () => {
    uT.value = t; uP.value = (t % LOOP) / LOOP * Math.PI * 2;
    if (orderly) root.rotation.y = -0.25 + Math.sin(uP.value) * 0.05;
    camera.position.x += (mouse.x * 0.8 - camera.position.x) * 0.03;
    camera.position.y += (-mouse.y * 0.5 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };
  function loop() {
    raf = 0; if (!visible) return;
    const now = performance.now(); t += Math.min((now - last) / 1000, 0.05); last = now;
    frame(); raf = requestAnimationFrame(loop);
  }
  if (reduced) { t = 6; frame(); } else loop();

  return () => {
    cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
    window.removeEventListener('pointermove', onMove);
    mats.forEach(m => m.dispose()); geos.forEach(g => g.dispose());
    renderer.dispose(); renderer.domElement.remove();
  };
}
