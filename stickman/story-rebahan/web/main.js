import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import { SHOTS, TOTAL, shotAt, camAt, dofAt, LIGHTS, lightFor, actorsAt, worldAt, fxAt, capAt } from './story.js';
import { subAt } from './subtitles.js';

await document.fonts.load("900 40px Nunito"); await document.fonts.load("bold 30px Nunito");
const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const subEl = document.getElementById('sub');
let lastSub = null;
const setSub = (f) => { const t = subAt(f); if (t !== lastSub) { lastSub = t; if (subEl) subEl.textContent = t; } };
const capEl = document.getElementById('cap'); let lastCap = null;
const setCap = (c) => { const k = c ? c.t + '|' + c.s : ''; if (k === lastCap) return; lastCap = k; if (!capEl) return; capEl.textContent = c ? c.t : ''; capEl.style.transform = c ? `translateX(-50%) rotate(-3deg) scale(${c.s})` : ''; capEl.style.opacity = c ? c.o ?? 1 : 0; };
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.08, 1500);
const rx = (a) => a * Math.PI / 180;

// ---------- materials ----------
const grad = (() => { const d = new Uint8Array([90, 90, 90, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });
const texM = (c, rx_ = 1, ry_ = 1, color = '#ffffff') => toon({ map: P.tex(c, rx_, ry_), color });
const M = {
  tile: texM(P.tiles(21), 1, 1), wall: texM(P.wardWall(22), 1, 1), ceil: toon({ color: '#f1f3f4' }), lamp: new THREE.MeshBasicMaterial({ color: '#fffbe8' }),
  white: toon({ color: '#f4f6f8' }), door: toon({ color: '#8fb8c9' }), iron: toon({ color: '#5c5a57' }), steel: toon({ color: '#c3cad1' }), steelDark: toon({ color: '#6f7a85' }),
  mattress: toon({ color: '#eef1f4' }), blanket: texM(P.blanket(27), 1, 1), wood: toon({ color: '#b98a5a' }), red: toon({ color: '#d6403a' }), yellow: toon({ color: '#f2c14a' }),
  glass: toon({ color: '#cfeaff', transparent: true, opacity: 0.7 }), glassBlue: toon({ color: '#7fd0ff' }), ivBag: toon({ color: '#d9f0ff', transparent: true, opacity: 0.85 }),
  screen: new THREE.MeshBasicMaterial({ map: P.tex(P.monitor(0)) }), building: texM(P.plaster(18, 210), 1, 1),
  grass: texM(P.grass(6), 1, 1), trunk: toon({ color: '#6a4a32' }), pine: toon({ color: '#5c8a3c' }),
  cork: texM(P.cork(26), 1, 1), poster: new THREE.MeshBasicMaterial({ map: P.tex(P.poster()) }), spacePic: new THREE.MeshBasicMaterial({ map: P.tex(P.earth(31)) }),
  panel: texM(P.panel(23), 1, 1), earth: new THREE.MeshToonMaterial({ gradientMap: grad, map: P.tex(P.earth(25)) }),
  marsDirt: texM(P.marsDirt(24), 1, 1), marsRock: toon({ color: '#8f4a2c' }), marsHill: toon({ color: '#b8643a' }), marsHill2: toon({ color: '#c97a4a' }),
};
M.grass.map.repeat.set(1, 1);
// ---------- ink / normal-depth contract ----------
const NOINK = 'noink'; // userData flag: never outlined (cards, fx, water handled specially)
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide,
});
const cardNd = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide,
});
const waterNd = new THREE.ShaderMaterial({
  vertexShader: `varying float vD; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float vD; void main(){ gl_FragColor=vec4(.5,1.,.5,vD); }`,
});

// ---------- helpers ----------
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, opts = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = opts.cast ?? true; m.receiveShadow = true; parent.add(m); return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const uvScale = (geo, su, sv) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); return geo; };
/** box with world-scaled UVs per face (texel density 1 tile per `t` metres) */
const tbox = (w, h, d, t = 2) => {
  const g = box(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); }
  return g;
};

// ---------- sky ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, sunSize: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sunDir, sunCol; uniform float sunSize; varying vec3 vP;
    void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, top, pow(h, .55)); if(vP.y<0.) c = hor;
      float s = dot(normalize(vP), normalize(sunDir)); c += sunCol * (smoothstep(1.-sunSize, 1.-sunSize*.6, s) + .35*pow(max(s,0.), 24.)*step(.001,sunSize));
      gl_FragColor = vec4(c,1.); }`,
}));
sky.userData.sky = true; scene.add(sky);

// ---------- lights ----------
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 2;
scene.add(sun); scene.add(sun.target);
scene.fog = new THREE.Fog('#ffffff', 40, 600);

// ---------- world ----------
// Three sets, far apart so the camera far plane (1500) culls the others:
//   WARD  (research bedroom + corridor) at the origin, floor y=0
//   SPACE (station module)              at y=3000
//   MARS                                at z=-3000
const DECK = 0;
const world = new THREE.Group(); scene.add(world);
const NOCAST = { cast: false };
// ---- ward ----
const WALL_H = 4.2;
add(tbox(18, 0.2, 13, 1.6), M.tile, 3, -0.1, -0.5, world, NOCAST);
const wallMat = (w, h) => { const m = M.wall.clone(); m.map = M.wall.map.clone(); m.map.repeat.set(w / 2.2, 1); m.map.needsUpdate = true; return m; };
const wallZ = (x0, x1, z, y0 = 0, y1 = WALL_H) => add(box(x1 - x0, y1 - y0, 0.24), wallMat(x1 - x0), (x0 + x1) / 2, (y0 + y1) / 2, z, world, NOCAST);
const wallX = (z0, z1, x, y0 = 0, y1 = WALL_H) => { const m = add(box(z1 - z0, y1 - y0, 0.24), wallMat(z1 - z0), x, (y0 + y1) / 2, (z0 + z1) / 2, world, NOCAST); m.rotation.y = Math.PI / 2; return m; };
// back wall z=-4.5 (x -4.2..5), left wall x=-4.2 with a window (z -2.9..-0.9, y 1.5..2.9), right wall x=5 with a door gap
wallZ(-4.2, 5, -4.5);
wallX(-4.5, -2.9, -4.2); wallX(-0.9, 4, -4.2); wallX(-2.9, -0.9, -4.2, 0, 1.5); wallX(-2.9, -0.9, -4.2, 2.9, WALL_H);
wallX(-4.5, -0.4, 5); wallX(1.0, 4, 5); wallX(-0.4, 1.0, 5, 2.3, WALL_H);
add(box(9.4, 0.2, 8.6), M.ceil, 0.4, WALL_H + 0.1, -0.2, world, NOCAST);
for (const [x, z] of [[-1.5, -1.5], [2, -1.5], [-1.5, 1.8], [2, 1.8]]) add(box(1.2, 0.04, 0.6), M.lamp, x, WALL_H - 0.02, z, world, NOCAST);
// window frame + sill
const winFrame = M.white;
for (const [dz, dy, w, h] of [[0, 0.75, 2.2, 0.1], [0, -0.75, 2.4, 0.14], [1.05, 0, 0.1, 1.5], [-1.05, 0, 0.1, 1.5], [0, 0, 0.06, 1.5]]) { const m = add(box(w, h, 0.18), winFrame, -4.12, 2.2 + dy, -1.9 + dz, world, NOCAST); m.rotation.y = Math.PI / 2; }
// door (right wall)
const door = add(box(1.4, 2.3, 0.08), M.door, 5.0, 1.15, 0.3, world, NOCAST); door.rotation.y = Math.PI / 2;
add(new THREE.SphereGeometry(0.06, 8, 6), M.iron, 4.92, 1.1, 0.85, world, NOCAST);
// outside the window: lawn, trees, a few buildings
add(tbox(80, 0.2, 80, 4), M.grass, -45, -0.1, -2, world, NOCAST);
const treeO = (x, z, h) => { add(new THREE.CylinderGeometry(0.2, 0.28, h, 6), M.trunk, x, h / 2, z, world); const c = add(new THREE.SphereGeometry(1, 10, 8), M.pine, x, h + 0.8, z, world); c.scale.set(2.2, 1.9, 2.2); };
{ const r = P.rng(5); for (let i = 0; i < 14; i++) treeO(-9 - r() * 30, -14 + r() * 24, 3 + r() * 3); }
for (const [x, z, w, h] of [[-26, -6, 8, 9], [-34, 5, 10, 13], [-30, -18, 7, 7]]) { add(tbox(w, h, w, 3), M.building, x, h / 2, z, world); }
// ---- bed (pivot at the bed centre; tilt = rotation.z, + lowers the head end at -x) ----
const BED = new THREE.Vector3(-2.0, 0, -1.6), BED_LEN = 2.6, MAT_TOP = 0.86;
const bed = new THREE.Group(); bed.position.copy(BED); world.add(bed);
const bedPivot = new THREE.Group(); bedPivot.position.set(0, 0.55, 0); bed.add(bedPivot); // tilt about the frame height
add(tbox(BED_LEN + 0.1, 0.18, 1.2, 1), M.steel, 0, 0, 0, bedPivot);
add(tbox(BED_LEN, 0.2, 1.08, 1), M.mattress, 0, 0.2, 0, bedPivot);
const blanketM = add(tbox(1.45, 0.14, 1.14, 1.2), M.blanket, 0.58, 0.36, 0, bedPivot);
const pillow = add(new THREE.SphereGeometry(0.5, 16, 10), M.white, -1.02, 0.36, 0, bedPivot); pillow.scale.set(0.42, 0.14, 0.9);
for (const s of [-1, 1]) { // head/foot boards
  add(tbox(0.08, 0.75, 1.2, 1), M.steel, s * (BED_LEN / 2 + 0.05), 0.38, 0, bedPivot);
  add(tbox(0.06, 0.06, 1.2, 1), M.steelDark, s * (BED_LEN / 2 + 0.05), 0.76, 0, bedPivot);
}
for (const sz of [-1, 1]) add(tbox(1.4, 0.05, 0.05, 1), M.steelDark, 0, 0.42, sz * 0.62, bedPivot); // side rails
for (const [x, z] of [[-1.2, -0.5], [1.2, -0.5], [-1.2, 0.5], [1.2, 0.5]]) { add(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 8), M.steelDark, x, 0.25, z, bed); add(new THREE.SphereGeometry(0.07, 8, 6), M.iron, x, 0.05, z, bed); }
// ---- ward props ----
const ivG = new THREE.Group(); ivG.position.set(-3.5, 0, -2.6); world.add(ivG);
add(new THREE.CylinderGeometry(0.025, 0.025, 2.1, 8), M.steelDark, 0, 1.05, 0, ivG); add(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 12), M.steelDark, 0, 0.03, 0, ivG);
add(tbox(0.24, 0.34, 0.08, 1), M.ivBag, 0.12, 1.85, 0, ivG);
const monG = new THREE.Group(); monG.position.set(-3.6, 0, -0.5); world.add(monG);
add(new THREE.CylinderGeometry(0.03, 0.03, 1.3, 8), M.steelDark, 0, 0.65, 0, monG);
add(tbox(0.12, 0.45, 0.65, 1), M.steelDark, 0, 1.5, 0, monG);
const monScreen = add(new THREE.PlaneGeometry(0.58, 0.36), M.screen, 0.065, 1.5, 0, monG, NOCAST); monScreen.rotation.y = Math.PI / 2;
const sideT = new THREE.Group(); sideT.position.set(-3.5, 0, 0.6); world.add(sideT);
add(tbox(0.6, 0.7, 0.5, 1), M.wood, 0, 0.35, 0, sideT); add(new THREE.CylinderGeometry(0.05, 0.04, 0.16, 10), M.glass, 0.05, 0.78, 0.05, sideT);
// calendar + clock on the left wall (behind the bed head), facing +x
const calC = document.createElement('canvas'); calC.width = 400; calC.height = 480; const calT = P.tex(calC);
const calMesh = add(new THREE.PlaneGeometry(0.7, 0.84), new THREE.MeshToonMaterial({ gradientMap: grad, map: calT }), -4.07, 2.25, 0.2, world, NOCAST); calMesh.rotation.y = Math.PI / 2;
let calDay = -1; const setCal = (d) => { if (d === calDay) return; calDay = d; const s = P.calendar(d); calC.getContext('2d').drawImage(s, 0, 0); calT.needsUpdate = true; };
const clkC = document.createElement('canvas'); clkC.width = 600; clkC.height = 600; const clkT = P.tex(clkC);
const clkMesh = add(new THREE.CircleGeometry(0.32, 32), new THREE.MeshToonMaterial({ gradientMap: grad, map: clkT }), -4.07, 3.25, -1.9, world, NOCAST); clkMesh.rotation.y = Math.PI / 2;
let clkA = null; const setClock = (a) => { a = Math.round(a * 40) / 40; if (a === clkA) return; clkA = a; const g = clkC.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 600, 600); g.fillStyle = '#fbfbf6'; g.fillRect(0, 0, 600, 600); g.translate(0, -200); T.fxClock(new T.Pen(g), a); clkT.needsUpdate = true; };
// shelf + rocket model on the back wall
add(tbox(1.6, 0.06, 0.35, 1), M.wood, 0.9, 1.75, -4.2, world);
const rocket = new THREE.Group(); rocket.position.set(0.9, 1.78, -4.2); world.add(rocket);
{ add(new THREE.CylinderGeometry(0.07, 0.08, 0.5, 12), M.white, 0, 0.32, 0, rocket); add(new THREE.ConeGeometry(0.07, 0.2, 12), M.red, 0, 0.67, 0, rocket);
  for (let i = 0; i < 3; i++) { const fn = add(tbox(0.02, 0.16, 0.12, 1), M.red, Math.cos(i * 2.09) * 0.08, 0.13, Math.sin(i * 2.09) * 0.08, rocket); fn.rotation.y = -i * 2.09; }
  add(new THREE.SphereGeometry(0.03, 8, 6), M.glassBlue, 0, 0.45, 0.07, rocket); }
// framed space poster on the back wall (generic)
add(tbox(1.0, 0.7, 0.04, 1), M.steelDark, 2.9, 2.2, -4.37, world, NOCAST);
add(new THREE.PlaneGeometry(0.9, 0.6), M.spacePic, 2.9, 2.2, -4.34, world, NOCAST);
// ---- corridor with the job poster (x 8..16), wall at z=-1 ----
add(box(9, WALL_H, 0.24), wallMat(9), 12, WALL_H / 2, -1.0, world, NOCAST);
add(tbox(2.2, 1.5, 0.06, 1), M.cork, 12, 1.75, -0.86, world, NOCAST);
add(new THREE.PlaneGeometry(0.7, 0.98), M.poster, 12.2, 1.72, -0.82, world, NOCAST);
for (const [x, y, c] of [[11.3, 2.1, '#ffd84a'], [11.4, 1.4, '#9fd4ff'], [12.9, 2.15, '#ff9fb0'], [12.85, 1.35, '#c8f0a0']]) { const n = add(new THREE.PlaneGeometry(0.34, 0.34), toon({ color: c }), x, y, -0.825, world, NOCAST); n.rotation.z = (x - 12) * 0.15; }
const potG = new THREE.Group(); potG.position.set(14.6, 0, -0.5); world.add(potG);
add(new THREE.CylinderGeometry(0.3, 0.22, 0.6, 12), M.red, 0, 0.3, 0, potG); { const b = add(new THREE.SphereGeometry(0.55, 10, 8), M.pine, 0, 1.05, 0, potG); b.scale.y = 1.3; }
add(box(9, 0.2, 8), M.ceil, 12, WALL_H + 0.1, 2.5, world, NOCAST);
// ---- SPACE: station module at y=3000 ----
const SPACE = new THREE.Vector3(0, 3000, 0);
const sp = new THREE.Group(); sp.position.copy(SPACE); world.add(sp);
const pm = (w, h) => { const m = M.panel.clone(); m.map = M.panel.map.clone(); m.map.repeat.set(w / 2, h / 2); m.map.needsUpdate = true; return m; };
add(box(7, 0.2, 9), pm(7, 9), 0, -2.3, 0, sp, NOCAST); add(box(7, 0.2, 9), pm(7, 9), 0, 2.3, 0, sp, NOCAST);
for (const s of [-1, 1]) { const m = add(box(9, 4.6, 0.2), pm(9, 4.6), s * 3.5, 0, 0, sp, NOCAST); m.rotation.y = Math.PI / 2; }
// back wall with a big window hole (x -1.3..1.3, y -1.0..1.4)
for (const [x, y, w, h] of [[-2.4, 0, 2.2, 4.6], [2.4, 0, 2.2, 4.6], [0, 1.85, 2.6, 0.9], [0, -1.65, 2.6, 1.3]]) add(box(w, h, 0.2), pm(w, h), x, y, -4.5, sp, NOCAST);
const ring = add(new THREE.TorusGeometry(1.45, 0.12, 10, 40), M.steelDark, 0, 0.2, -4.38, sp, NOCAST);
for (const [x, y] of [[-1.3, 1.4], [1.3, 1.4], [-1.3, -1.0], [1.3, -1.0]]) add(box(0.5, 0.5, 0.16), M.steelDark, x, y, -4.4, sp, NOCAST);
for (const y of [-1.4, 1.5]) for (const s of [-1, 1]) { const h = add(new THREE.CylinderGeometry(0.035, 0.035, 6, 8), M.yellow, s * 3.3, y, 0, sp, NOCAST); h.rotation.x = Math.PI / 2; }
for (let i = 0; i < 5; i++) { const cb = add(new THREE.CylinderGeometry(0.03, 0.03, 8, 6), [M.red, M.glassBlue, M.yellow][i % 3], -3.32, 2.0 - i * 0.07, 0, sp, NOCAST); cb.rotation.x = Math.PI / 2; }
const earthM = add(new THREE.SphereGeometry(40, 48, 32), M.earth, 18, -38, -95, sp, NOCAST);
const stars = new THREE.Points((() => { const g = new THREE.BufferGeometry(), r = P.rng(8), a = []; for (let i = 0; i < 1600; i++) { const u = r() * 2 - 1, t = r() * 6.283, s = Math.sqrt(1 - u * u); a.push(s * Math.cos(t) * 900, u * 900, s * Math.sin(t) * 900); } g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); return g; })(),
  new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, fog: false }));
stars.position.copy(SPACE); stars.userData.ndSkip = true; stars.visible = false; scene.add(stars);
// ---- MARS at z=-3000 ----
const MARS = new THREE.Vector3(0, 0, -3000);
const mars = new THREE.Group(); mars.position.copy(MARS); world.add(mars);
add(tbox(900, 0.2, 900, 6), M.marsDirt, 0, -0.1, 0, mars, NOCAST);
{ const r = P.rng(17);
  for (let i = 0; i < 40; i++) { const rk = add(new THREE.DodecahedronGeometry(0.3 + r() * 0.9, 0), M.marsRock, (r() - 0.5) * 60, 0.1, -4 - r() * 60, mars); rk.scale.y = 0.6; rk.rotation.set(r() * 3, r() * 3, 0); }
  for (let i = 0; i < 12; i++) { const a = (r() - 0.5) * 2.6 - Math.PI / 2, d = 120 + r() * 200, h = 20 + r() * 40, w = 30 + r() * 50; const me = add(new THREE.CylinderGeometry(w * 0.7, w, h, 7), i % 2 ? M.marsHill : M.marsHill2, Math.cos(a) * d, h / 2 - 2, Math.sin(a) * d, mars, NOCAST); }
  for (let i = 0; i < 8; i++) { const cr = add(new THREE.TorusGeometry(2 + r() * 3, 0.5, 6, 20), M.marsRock, (r() - 0.5) * 50, 0, -12 - r() * 40, mars, NOCAST); cr.rotation.x = Math.PI / 2; cr.scale.z = 0.4; } }
const marsRocket = new THREE.Group(); marsRocket.position.set(5.5, 0, -9); mars.add(marsRocket);
{ add(new THREE.CylinderGeometry(1.0, 1.1, 9, 16), M.white, 0, 5.2, 0, marsRocket); add(new THREE.ConeGeometry(1.0, 2.6, 16), M.red, 0, 11.0, 0, marsRocket);
  for (let i = 0; i < 4; i++) { const fn = add(tbox(0.15, 2.4, 1.6, 1), M.red, Math.cos(i * 1.571) * 1.15, 1.6, Math.sin(i * 1.571) * 1.15, marsRocket); fn.rotation.y = -i * 1.571; }
  for (let i = 0; i < 3; i++) { const lg = add(new THREE.CylinderGeometry(0.08, 0.08, 1.6, 6), M.steelDark, Math.cos(i * 2.09 + 0.5) * 1.3, 0.6, Math.sin(i * 2.09 + 0.5) * 1.3, marsRocket); lg.rotation.z = 0.35 * Math.cos(i * 2.09 + 0.5); lg.rotation.x = -0.35 * Math.sin(i * 2.09 + 0.5); }
  add(new THREE.CylinderGeometry(0.35, 0.35, 0.08, 16), M.glassBlue, 0, 7.6, 1.02, marsRocket).rotation.x = Math.PI / 2; }
// habitat dome next to the rocket
add(new THREE.SphereGeometry(3.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.white, -6.5, 0, -14, mars);
add(tbox(1.4, 1.8, 1.0, 1), M.steel, -6.5, 0.9, -10.9, mars);

// clouds: painted billboards far away (no fog, no ink) — ward set only
const clouds = [];
{ const r = P.rng(90);
  for (let i = 0; i < 10; i++) {
    const c = document.createElement('canvas'); c.width = 600; c.height = 400; const pen = new T.Pen(c.getContext('2d')); pen.ol = 0;
    pen.g.translate(300, 200); pen.g.scale(1.4, 1.2); pen.g.translate(-300, -200); T.fxCloud(pen, i + 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.667), new THREE.MeshBasicMaterial({ map: P.tex(c), transparent: true, fog: false, depthWrite: false }));
    const a = Math.PI + (r() - 0.5) * 1.6, d = 500 + r() * 250; m.position.set(Math.cos(a) * d, 90 + r() * 140, Math.sin(a) * d); m.scale.setScalar(140 + r() * 120);
    m.userData.ndSkip = true; m.renderOrder = -1; scene.add(m); clouds.push(m);
  } }

// ---------- cards ----------
const CW = 1200, CH = 2000, CM = 2.25; // canvas px, card height in metres (design 600x1000 -> 2.25 m)
const cardGeo = new THREE.PlaneGeometry(CM * 0.6, CM); cardGeo.translate(0, CM / 2 - CM * 0.025, 0);
const blobTex = P.tex(P.radial('20,14,30', 0.6));
class Card {
  constructor(scale = 1) {
    [this.c, this.g] = (() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return [c, c.getContext('2d')]; })();
    this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4;
    this.mat = new THREE.MeshBasicMaterial({ map: this.t, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = cardNd(this.t); this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.t, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: true }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.userData.ndSkip = true; this.blob.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.blob); this.key = ''; this.mesh.visible = this.blob.visible = false;
  }
  draw(key, fn) {
    if (key === this.key) return; this.key = key;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH); g.setTransform(CW / 600, 0, 0, CH / 1000, 0, 0);
    const p = new T.Pen(g); fn(p); this.t.needsUpdate = true;
  }
}
const cards = []; const getCard = (i) => cards[i] || (cards[i] = new Card());

// ---------- render targets & post ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const rtNd = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtInk = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, px: { value: 1.6 }, fogCol: { value: new THREE.Color() },
  sat: { value: 1.08 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0.22 }, flash: { value: 0 } };
const inkScene = fs(new THREE.ShaderMaterial({ uniforms: inkU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D col, nd; uniform vec2 res; uniform float px, sat, vig, flash; uniform vec3 fogCol, lift, gain; varying vec2 vUv;
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<16;i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue;            // character cards: never outlined by the world ink
      if (card) ds = 1e4;                        // sky
      vec3 ns = s.rgb*2.-1.;
      e = max(e, smoothstep(.006, .02, (ds - d)/d));                           // depth jump, near side only
      if (!card && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns)) * .9); // crease
    }
    return e * (1. - smoothstep(140., 520., d)*.8);
  }
  void main(){
    vec3 c = texture2D(col, vUv).rgb;
    float e = edgeAt(vUv, px);
    c = mix(c, vec3(.012,.01,.014), e);
    if (flash < -0.5) c = vec3(e);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = c*gain + lift;
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    c = mix(c, vec3(1.), flash);
    gl_FragColor = vec4(c,1.); }` }));
const dofU = { src: { value: rtInk.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, focus: { value: 5 }, cinf: { value: 0 }, near: { value: 1 } };
const dofScene = fs(new THREE.ShaderMaterial({ uniforms: dofU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D src, nd; uniform vec2 res; uniform float focus, cinf, near; varying vec2 vUv;
  float coc(vec2 uv){ float d = texture2D(nd, uv).a; if (d <= 0.) d = 2000.; float k = 1. - focus/d; return k > 0. ? cinf*k : min(-k*cinf*near, cinf*1.4); }
  void main(){
    float c0 = coc(vUv);
    if (cinf < .5 || c0 < .6) { gl_FragColor = linearToOutputTexel(vec4(texture2D(src, vUv).rgb, 1.)); return; }
    vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=0;i<48;i++){ float fi = float(i); float r = sqrt((fi+.5)/48.); float a = fi*2.39996;
      vec2 o = vec2(cos(a), sin(a))*r*c0/res; float cs = coc(vUv+o);
      float w = smoothstep(r*c0-1.5, r*c0+.5, cs + .5);
      acc += texture2D(src, vUv+o).rgb*w; wsum += w; }
    gl_FragColor = linearToOutputTexel(vec4(acc/max(wsum,1e-3), 1.)); }` }));
// final copy with sRGB handled by the renderer output (we render to screen with linear->sRGB in the shader chunk)
dofScene.children[0].material.toneMapped = false;

// ---------- per-frame state ----------
const tmpV = new THREE.Vector3();
function applyLight(L, f) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor); skyU.sunCol.value.set(L.sunDisc || '#000'); skyU.sunSize.value = L.sunSize || 0;
  inkU.sat.value = L.sat; inkU.gain.value.set(L.gain || '#ffffff'); inkU.lift.value.set(L.lift || '#000000');
}
function placeSun(L, focus) {
  // sun direction from azimuth/elevation in world space
  const az = rx(L.az), el = rx(L.el); tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  skyU.sunDir.value.copy(tmpV);
  sun.position.copy(focus).addScaledVector(tmpV, 80); sun.target.position.copy(focus);
  const ext = L.shadowExt || 30, sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
}

const MON = [0, 1, 2, 3].map((k) => P.tex(P.monitor(k * 40)));
function worldState(S, f) {
  bedPivot.rotation.z = (S.tilt || 0) * Math.PI / 180;
  blanketM.visible = S.blanket !== false;
  setCal(S.day || 1); setClock(S.clock || 0);
  rocket.position.set(0.9, 1.78 + (S.rocketY || 0), -4.2); rocket.rotation.set(S.rocketRX || 0, 0, S.rocketRZ || 0);
  M.screen.map = MON[Math.floor(f / 6) % 4];
  earthM.rotation.y = f * 0.0006;
  stars.visible = S.set === 'space';
  for (const c of clouds) c.visible = S.set === 'ward';
}

function drawActors(list, cam) {
  cards.forEach((c) => { c.mesh.visible = c.blob.visible = false; });
  list.forEach((a, i) => {
    const c = getCard(i);
    c.draw(a.key, a.draw);
    c.mesh.visible = true; c.mesh.position.set(a.x, a.y, a.z);
    const s = a.s || 1; c.mesh.scale.set(s * (a.flip ? -1 : 1), s, s);
    if (a.lie === 'flat') { // lying on the back on a (tilted) mattress, head toward -x
      c.mesh.quaternion.setFromEuler(new THREE.Euler(0, 0, (a.tilt || 0) * Math.PI / 180))
        .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, (a.yawFlat ?? 90) * Math.PI / 180, 0)))
        .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + (a.lift || 0), 0, a.roll || 0)));
    } else if (a.lie === 'side') { // vertical card in the bed's plane, figure rotated in-plane
      c.mesh.rotation.set(0, a.fixedYaw || 0, (a.roll ?? 90) * Math.PI / 180);
    } else c.mesh.rotation.set(0, a.fixedYaw ?? Math.atan2(cam.position.x - a.x, cam.position.z - a.z) + (a.yaw || 0), a.roll || 0);
    c.mat.color.set(a.tint || '#ffffff'); c.mat.opacity = a.alpha ?? 1;
    c.mesh.castShadow = a.shadow !== false;
    c.mesh.renderOrder = a.order || 2;
    const gy = a.ground ?? 0;
    if (a.blob !== false && !a.lie && a.y < gy + 0.5) { c.blob.visible = true; c.blob.position.set(a.x, gy + 0.02, a.z); c.blob.scale.set(0.95 * s, 0.6 * s, 1); }
  });
}

const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip) { o.userData.vis0 = o.visible; o.visible = false; return; }
      if (o === sky || o.userData.sky) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else {
      o.material = o.userData.mat0; if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; }
    }
  });
};

window.renderFrame = (f) => {
  setSub(f); setCap(capAt(f));
  const S = shotAt(f), L = lightFor(S, f), C = camAt(f);
  applyLight(L, f);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const W_ = worldAt(f); worldState(W_, f);
  placeSun(L, new THREE.Vector3(...(C.shadowAt || C.look)));
  drawActors([...actorsAt(f, T), ...fxAt(f, T)], camera);
  sky.position.copy(camera.position);
  for (const c of clouds) c.quaternion.copy(camera.quaternion);
  // pass A: colour
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  // pass B: normal + depth
  const fog = scene.fog; scene.fog = null; const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
  swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForNd(false);
  scene.fog = fog; renderer.shadowMap.enabled = sm; renderer.shadowMap.autoUpdate = true;
  if (window.DEBUG_ND) { const dm = new THREE.MeshBasicMaterial({ map: rtNd.texture }); const ds = fs(dm); renderer.setRenderTarget(null); renderer.render(ds, fsCam); return true; }
  // ink + grade
  const D = dofAt(f);
  inkU.px.value = 2.5; inkU.flash.value = window.DEBUG_E ? -1 : (C.flash || 0); inkU.vig.value = L.vig ?? 0.22;
  renderer.setRenderTarget(rtInk); renderer.render(inkScene, fsCam);
  // lens
  dofU.focus.value = D.focus; dofU.cinf.value = D.cinf; dofU.near.value = D.near ?? 1;
  renderer.setRenderTarget(null); renderer.render(dofScene, fsCam);
  return true;
};
window.TOTAL = TOTAL;
window.ready = true;
