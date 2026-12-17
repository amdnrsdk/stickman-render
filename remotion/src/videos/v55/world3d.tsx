// world3d.tsx — Dunia 3D War of the Bucket (#29, Video55).
// 2D cartoon bean-head di atas dunia 3D yang detail, vertikal 9:16.
// Dipakai Video55 (12 adegan, durasi 60 detik, 1800 frame, 30 fps).
//
// DUNIA EMILIA-ROMAGNA 1325 (pola rework dunia v2 #26/#27/#28):
// - TERRAIN: PlaneGeometry yang vertex-nya di-displace (terrainH:
//   rolling halus seeded amplitudo ~0.25 + punggung Apennine di
//   belakang (z<-9, naik sampai +2.2) + lembah Panaro yang landai).
//   Pita kaki karakter didatarkan ke ±0.05 supaya kaki DOM tetap
//   terbaca menapak.
// - SKY DOME: sphere besar BackSide + gradient canvas; sun disc +
//   halo menempel di dome; awan = cluster sphere 3D di z -30..-50.
// - FOG: fogNear 18, fogFar 70 (aerial perspective, warna = horizon).
// - CYPRESS/POPLAR: batang ramping + kerucut hijau gelap tinggi;
//   deret pohon di horizon berlapis.
// - SUMUR BATU + EMBER KAYU 3D (dari anatomy/bucket-ghirlandina.html:
//   12 staves oak + 3 iron bands + rope handle + 2 iron ears):
//   ember silinder meruncing + 3 cincin besi (torus) + tali ke balok.
// - KASTIL MONTEVEGLIO: keep batu + crenellation + gerbang yang
//   TERBUKA dari dalam (S4, penyebab nyata) + bendera Bologna
//   diturunkan.
// - BOLOGNA: dua menara bata (Asinelli/Garisenda) + bendera tosca
//   salib putih; MODENA: menara Ghirlandina bata 86 m + belfry +
//   spire + garland rails; gerbang Porta San Felice (lengkung batu +
//   pintu kayu TERTUTUP di S8 — pertempuran sudah selesai).
// - CAHAYA: directional + ambient + hemisphere; S3 malam gelap +
//   obor hangat; S6-S7 senja keemasan lalu dingin membiru; S11-S12
//   cahaya hangat museum.
// - PARTIKEL (three.quarks, skill baru): satu BatchedRenderer per
//   scene — debu medan perang (prewarm, looping) + asap obor/asap
//   cerobong (S3, S6) + debu emas di berkas cahaya museum (S12).
//   Daun gugur = mesh deterministik (bukan quarks, arah jatuh harus
//   sama persis tiap render).
// - FISIKA (react_three_rapier): TIDAK BERLAKU di video ini — tidak
//   ada rigid-body yang jatuh/bertumbukan/menggelinding; semua gerakan
//   (ember berayun, gerbang terbuka, pasukan berjalan, kuda berlari)
//   adalah keyframe manual yang harus deterministik per frame untuk
//   stills. Rapier tidak deterministik per frame dan dilarang untuk
//   gerakan yang harus sama persis tiap render (lihat SKILL.md-nya).
//   Tidak ada import rapier di file ini.
// - TWEAKPANE: tidak ada Pane di file ini (preview lokal saja,
//   nilai pas langsung jadi konstanta; tuning dilakukan lewat
//   iterasi still, bukan panel live).
//
// Palet: JINGGA BATA MODENA ~#D96C2C lawan BIRU TOSCA BOLOGNA
// ~#14707A. Siang cerah (legenda S1-S3) -> tegang (S4-S5) -> senja
// keemasan lalu gelap dingin (S6-S7) -> cahaya hangat museum (S8-S12).
// JANGAN pakai prop kit GLB (folder public/bridge/ tidak ada, semua
// 404). Semua prop dibangun dari kode di sini.
// Kamera gliding 90%: dolly-in + pan kecil bermaksud per shot +
// drift kamera 3D (parallax) di sini. Gerakan dunia datang dari isi
// adegan (debu, daun gugur, asap cerobong, bendera berkibar, air
// sumur), bukan hanya dari kamera.
//
// Komposisi lokal (Video55) — TIDAK untuk diunggah ke repo tanpa
// proses staging yang benar (lihat SKILL github_render_workflows).
// Render masih, bukan video. Karakter DOM di atas canvas 3D ini;
// kontak kaki di z = 0.

import * as THREE from "three";
import { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import {
  BatchedRenderer,
  ConstantColor,
  ConstantValue,
  IntervalValue,
  ParticleMeshStandardMaterial,
  ParticleSystem,
  SphereEmitter,
  Vector4,
} from "three.quarks";

/* Tekstur canvas prosedural.                                        */
/* ------------------------------------------------------------------ */

const texCache = new Map<string, THREE.CanvasTexture>();

function canvasTex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const hit = texCache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  draw(g);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, t);
  return t;
}

const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Jalan tanah Emilia: cokelat hangat + bintik kerikil. */
const dirtTex = () =>
  canvasTex("dirt55", 256, 256, (g) => {
    g.fillStyle = "#c9a878";
    g.fillRect(0, 0, 256, 256);
    const r = rng(55);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = r() < 0.5 ? "#a8885e" : "#d8bc8a";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    for (let i = 0; i < 40; i++) {
      g.fillStyle = "#8a6a42";
      g.beginPath();
      g.arc(r() * 256, r() * 256, 2 + r() * 3, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Rumput dataran Emilia: hijau zaitun + bintik gandum keemasan. */
const grassTex = () =>
  canvasTex("grass55", 256, 256, (g) => {
    g.fillStyle = "#6a7a3a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(56);
    for (let i = 0; i < 24; i++) {
      g.fillStyle = i % 2 === 0 ? "#75853f98" : "#7d8f46";
      g.globalAlpha = 0.35;
      g.fillRect((i * 67) % 256, (i * 41) % 256, 40, 40);
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 500; i++) {
      g.fillStyle = r() < 0.5 ? "#5a6a32" : "#8a9a4e";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    for (let i = 0; i < 36; i++) {
      g.fillStyle = r() < 0.5 ? "#d8b25a" : "#c9a06a";
      g.beginPath();
      g.arc(r() * 256, r() * 256, 2.5, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Tekstur dedaunan: bintik grayscale — dikalikan warna sphere
 *  supaya kanopi cypress tidak terbaca "kerucut polos". */
const leafTex = () =>
  canvasTex("leaf55", 128, 128, (g) => {
    g.fillStyle = "#cfcfcf";
    g.fillRect(0, 0, 128, 128);
    const r = rng(57);
    for (let i = 0; i < 700; i++) {
      g.fillStyle = r() < 0.5 ? "#9a9a9a" : "#e8e8e8";
      g.fillRect(r() * 128, r() * 128, 3, 3);
    }
    for (let i = 0; i < 60; i++) {
      g.fillStyle = "#7a7a7a";
      g.beginPath();
      g.arc(r() * 128, r() * 128, 1.5 + r() * 2, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Air (Sungai Panaro / air sumur): biru kehijauan + garis arus. */
const waterTex = () =>
  canvasTex("water55", 256, 256, (g) => {
    g.fillStyle = "#2f7a8a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(58);
    for (let i = 0; i < 60; i++) {
      g.strokeStyle = r() < 0.5 ? "#6aa8b8" : "#1f5a6a";
      g.lineWidth = 2;
      g.globalAlpha = 0.6;
      const y = r() * 256;
      g.beginPath();
      g.moveTo(r() * 100, y);
      g.lineTo(120 + r() * 136, y);
      g.stroke();
    }
    g.globalAlpha = 1;
  });

/** Bata menara/kastil: bata jingga + garis mortar. */
const brickTex = () =>
  canvasTex("brick55", 256, 256, (g) => {
    g.fillStyle = "#a85a3a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(59);
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 4; col++) {
        g.fillStyle = r() < 0.5 ? "#b86a44" : "#9a4e32";
        const off = row % 2 ? 32 : 0;
        g.fillRect(col * 64 + off - 32, row * 32 + 2, 60, 28);
      }
    }
    g.strokeStyle = "#7a3a22";
    g.lineWidth = 2;
    for (let row = 0; row <= 8; row++) {
      g.beginPath();
      g.moveTo(0, row * 32);
      g.lineTo(256, row * 32);
      g.stroke();
    }
  });

const woodTex = () =>
  canvasTex("wood55", 256, 256, (g) => {
    g.fillStyle = "#8a6238";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? "#7a5230" : "#9a7040";
      g.fillRect(0, i * 32, 256, 30);
    }
    g.strokeStyle = "#5a3a20";
    g.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      g.beginPath();
      g.moveTo(0, i * 32);
      g.lineTo(256, i * 32);
      g.stroke();
    }
  });

/** Halo matahari: gradien radial putih -> transparan. Dipakai sebagai
 *  plane menghadap kamera di posisi matahari (referensi
 *  orange-sunrise.jpg: matahari = inti terang + halo hangat BESAR,
 *  tanpa tepi cakram keras). */
const glowTex = () =>
  canvasTex("glow55", 256, 256, (g) => {
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, "rgba(255,255,255,1)");
    gr.addColorStop(0.25, "rgba(255,255,255,0.85)");
    gr.addColorStop(0.5, "rgba(255,255,255,0.35)");
    gr.addColorStop(0.8, "rgba(255,255,255,0.08)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
  });

/** Plester dinding rumah: hangat + bercak halus, supaya dinding tidak
 *  terbaca polos (referensi cypress-tuscany: dinding plester hangat
 *  dengan variasi nada). */
const plasterTex = () =>
  canvasTex("plaster55", 256, 256, (g) => {
    g.fillStyle = "#d8c8a8";
    g.fillRect(0, 0, 256, 256);
    const r = rng(60);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = r() < 0.5 ? "#c8b898" : "#e8d8b8";
      g.globalAlpha = 0.35;
      g.beginPath();
      g.arc(r() * 256, r() * 256, 8 + r() * 22, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 300; i++) {
      g.fillStyle = r() < 0.5 ? "#b8a888" : "#e8d8b8";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
  });

/** Genteng terakota: baris-baris genteng setengah lingkaran. */
const roofTex = () =>
  canvasTex("roof55", 256, 256, (g) => {
    g.fillStyle = "#8a3a2a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(61);
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        g.fillStyle = r() < 0.5 ? "#a84a2a" : "#7a3222";
        const off = row % 2 ? 16 : 0;
        g.beginPath();
        g.arc(col * 32 + off, row * 32 + 16, 15, Math.PI, 0);
        g.fill();
      }
    }
    g.strokeStyle = "#5a2418";
    g.lineWidth = 2;
    for (let row = 0; row < 8; row++) {
      g.beginPath();
      g.moveTo(0, row * 32 + 2);
      g.lineTo(256, row * 32 + 2);
      g.stroke();
    }
  });

const mix2 = (a: string, b: string): string => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round((((A >> s) & 255) + ((B >> s) & 255)) / 2).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
};

/** Gradien langit untuk sky dome (sphere): atas = skyTop, tengah
 *  (horizon) = skyHor, bawah = horizon yang digelapkan. */
const skyDomeTex = (top: string, hor: string) =>
  canvasTex(`skydome55-${top}-${hor}`, 32, 512, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, top);
    gr.addColorStop(0.38, mix2(hor, top));
    gr.addColorStop(0.5, hor);
    gr.addColorStop(0.62, hor);
    gr.addColorStop(1, mix2(hor, "#1a2a24"));
    g.fillStyle = gr;
    g.fillRect(0, 0, 32, 512);
  });

/* ------------------------------------------------------------------ */
/* Terrain: tinggi tanah di (x, z).                                    */
/* Rolling halus (amplitudo maks ~0.25) + punggung Apennine di         */
/* belakang (z<-9, naik sampai +2.2, bergerigi) + lembah Panaro       */
/* landai di tengah. Pita kaki karakter didatarkan: elips pusat       */
/* (0,2), rx 7, rz 4.5 -> rolling tinggal ±0.05 di sana, kaki DOM     */
/* tetap menapak.                                                      */
/* ------------------------------------------------------------------ */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth01 = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const terrainH = (x: number, z: number): number => {
  const ed = Math.sqrt(((x / 7) * (x / 7)) + (((z - 2) / 4.5) * ((z - 2) / 4.5)));
  const mask = 0.12 + 0.88 * smooth01(0.45, 1.0, ed);
  const amp = 0.25 * mask;
  const rolling =
    amp *
    (0.57 * Math.sin(x * 0.32 + 1.7) * Math.sin(z * 0.21 + 0.6) +
      0.29 * Math.sin(x * 0.13 + 4.0) * Math.sin(z * 0.29 + 2.0) +
      0.14 * Math.sin(x * 0.85 + z * 0.5 + 1.0));
  // Punggung Apennine: naik mulai z=-9, penuh di z=-17, bergerigi.
  const ridge = smooth01(9, 17, -z);
  const ridgeH =
    ridge * (1.9 + 0.4 * Math.sin(x * 0.55 + 1.2) + 0.2 * Math.sin(x * 1.3 + 0.4));
  const rut = -0.08 * smooth01(3.0, 4.0, z) * (1 - smooth01(9.0, 10.0, z));
  return rolling + ridgeH + rut;
};

const roadH = (x: number, z: number): number => terrainH(x, z) + 0.02;

/* ------------------------------------------------------------------ */
/* Material helpers + potongan bangun kecil.                           */
/* ------------------------------------------------------------------ */

const lamCache = new Map<string, THREE.MeshLambertMaterial>();
const lam = (color: string, map?: THREE.Texture | null, extra?: Partial<THREE.MeshLambertMaterialParameters>): THREE.MeshLambertMaterial => {
  const norm = extra && extra.opacity !== undefined ? { ...extra, opacity: Math.round(extra.opacity * 100) / 100 } : extra;
  const key = `${color}|${map ? (map as THREE.CanvasTexture).uuid : ""}|${JSON.stringify(norm ?? {})}`;
  let m = lamCache.get(key);
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color, map: map ?? null, ...(norm ?? {}) });
    lamCache.set(key, m);
  }
  return m;
};

const basic = (color: string, opacity = 1, side: THREE.Side = THREE.FrontSide): THREE.MeshBasicMaterial =>
  new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, fog: false, side });

const B = ({ p, s, c, r, map, op }: { p: [number, number, number]; s: [number, number, number]; c: string; r?: [number, number, number]; map?: THREE.Texture | null; op?: number }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} material={lam(c, map, op !== undefined ? { transparent: true, opacity: op } : undefined)}>
    <boxGeometry args={s} />
  </mesh>
);
const Sph = ({ p, s, c, r, op, map }: { p: [number, number, number]; s: [number, number, number]; c: string; r?: [number, number, number]; op?: number; map?: THREE.Texture | null }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} scale={s} material={lam(c, map ?? null, op !== undefined ? { transparent: true, opacity: op } : undefined)}>
    <sphereGeometry args={[1, 20, 14]} />
  </mesh>
);
const SphBasic = ({ p, s, c, r, op }: { p: [number, number, number]; s: [number, number, number]; c: string; r?: [number, number, number]; op?: number }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} scale={s} material={basic(c, op ?? 1)}>
    <sphereGeometry args={[1, 20, 14]} />
  </mesh>
);
const Cyl = ({ p, s, c, r, seg, map }: { p: [number, number, number]; s: [number, number, number, number]; c: string; r?: [number, number, number]; seg?: number; map?: THREE.Texture | null }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} material={lam(c, map ?? null)}>
    <cylinderGeometry args={[s[0], s[1], s[2], seg ?? 12]} />
  </mesh>
);
const Cone = ({ p, s, c, r, seg, map, op }: { p: [number, number, number]; s: [number, number, number]; c: string; r?: [number, number, number]; seg?: number; map?: THREE.Texture | null; op?: number }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} material={lam(c, map ?? null, op !== undefined ? { transparent: true, opacity: op } : undefined)}>
    <coneGeometry args={[s[0], s[1], seg ?? 12]} />
  </mesh>
);
const Disc = ({ p, s, c, op, r, side }: { p: [number, number, number]; s: number; c: string; op?: number; r?: [number, number, number]; side?: THREE.Side }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} material={basic(c, op ?? 1, side ?? THREE.FrontSide)}>
    <circleGeometry args={[s, 32]} />
  </mesh>
);
const Torus = ({ p, s, c, r }: { p: [number, number, number]; s: [number, number, number, number]; c: string; r?: [number, number, number] }) => (
  <mesh position={p} rotation={r ?? [Math.PI / 2, 0, 0]} material={lam(c)}>
    <torusGeometry args={[s[0], s[1], s[2], s[3]]} />
  </mesh>
);

const GroundShadow: React.FC<{ rx?: number; rz?: number; op?: number }> = ({ rx = 1, rz = 1, op = 0.25 }) => (
  <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[rx, rz, 1]} material={basic("#000000", op)}>
    <circleGeometry args={[1, 24]} />
  </mesh>
);

const Window2: React.FC<{ p: [number, number, number]; w?: number; h?: number; lit?: boolean }> = ({ p, w = 0.45, h = 0.55, lit = false }) => (
  <group position={p}>
    <B p={[0, 0, -0.02]} s={[w + 0.12, h + 0.12, 0.04]} c="#2a2018" />
    <B p={[0, 0, 0.01]} s={[w, h, 0.04]} c={lit ? "#ffd94a" : "#3a4a5a"} />
    <B p={[0, 0, 0.035]} s={[0.04, h, 0.02]} c="#2a2018" />
    <B p={[0, 0, 0.035]} s={[w, 0.04, 0.02]} c="#2a2018" />
  </group>
);

/* ------------------------------------------------------------------ */
/* Potongan bersama: langit, matahari, awan, tanah.                    */
/* ------------------------------------------------------------------ */

const sway = (local: number, amp: number, speed: number, phase = 0) => Math.sin(local * speed + phase) * amp;

type Cfg = {
  skyTop: string;
  skyHor: string;
  fog: string;
  sunPos: [number, number, number];
  sunR: number;
  sunColor: string;
  camPos: [number, number, number];
  camLook: [number, number, number];
  fov: number;
  dirColor: string;
  dirPos: [number, number, number];
  dirInt: number;
  amb: number;
  fogNear: number;
  fogFar: number;
};

const Sky: React.FC<{ cfg: Cfg; local: number }> = ({ cfg }) => (
  <group>
    <color attach="background" args={[cfg.skyTop]} />
    <fog attach="fog" args={[cfg.fog, cfg.fogNear, cfg.fogFar]} />
    <mesh material={new THREE.MeshBasicMaterial({ map: skyDomeTex(cfg.skyTop, cfg.skyHor), side: THREE.BackSide, fog: false })}>
      <sphereGeometry args={[130, 32, 20]} />
    </mesh>
    {/* MATAHARI BERLAPIS (polish 9 Des, referensi orange-sunrise.jpg):
        inti terang + halo radial besar + 2 cincin hangat — tanpa tepi
        cakram keras. Halo = plane bertekstur gradien radial, menghadap
        kamera (bidang XY, kamera melihat ke -z). */}
    {/* Matahari: bola 3D + bidang glow radial di belakangnya (z-1). TIDAK pakai Disc
        bertumpuk lagi: 4 Disc koplanar + glow plane di z yang sama menimbulkan pola
        starburst (kipas 32 segmen terlihat) di S6/S7/S8 — terbukti lewat 5 tes isolasi
        (glow off, disc ori, dome solid, tanpa matahari = bersih). */}
    <mesh position={[cfg.sunPos[0], cfg.sunPos[1], cfg.sunPos[2] - 1]} material={new THREE.MeshBasicMaterial({ map: glowTex(), transparent: true, depthWrite: false, fog: false, color: cfg.sunColor })}>
      <planeGeometry args={[cfg.sunR * 7, cfg.sunR * 7]} />
    </mesh>
    <SphBasic p={cfg.sunPos} s={[cfg.sunR * 0.75, cfg.sunR * 0.75, cfg.sunR * 0.75]} c="#fffbe8" />
  </group>
);

/** Awan cumulus berlapis (polish 9 Des, referensi cumulus-clouds.jpg):
 *  10 gumpalan: alas datar membayang biru-abu, tengah putih, puncak
 *  kecil putih terang — seperti kembang kol, bukan 6 bola seragam.
 *  Tiap awan punya seed (bentuk unik), kecepatan drift sendiri
 *  (stagger, gerak searah angin) + bob halus. */
const Cloud: React.FC<{ x: number; y: number; z: number; local: number; s?: number; seed?: number }> = ({ x, y, z, local, s = 1, seed }) => {
  const sd = seed ?? Math.round((x * 13 + y * 7 + z * 3) * 10);
  const puffs = useMemo(() => {
    const r = rng(sd);
    const speed = 0.006 + r() * 0.012; // unit/frame, stagger per awan
    const phase = r() * Math.PI * 2;
    const defs: { dx: number; dy: number; dz: number; rx: number; ry: number; c: string; op: number }[] = [
      { dx: -1.5, dy: -0.25, dz: 0.3, rx: 1.15, ry: 0.55, c: "#c8d4e8", op: 0.95 },
      { dx: -0.4, dy: -0.3, dz: -0.3, rx: 1.35, ry: 0.6, c: "#d8e2f2", op: 0.95 },
      { dx: 0.8, dy: -0.28, dz: 0.2, rx: 1.2, ry: 0.55, c: "#c8d4e8", op: 0.95 },
      { dx: 1.9, dy: -0.2, dz: -0.2, rx: 0.85, ry: 0.45, c: "#d8e2f2", op: 0.9 },
      { dx: -1.0, dy: 0.15, dz: 0.5, rx: 1.15, ry: 0.75, c: "#ffffff", op: 0.97 },
      { dx: 0.1, dy: 0.2, dz: -0.4, rx: 1.3, ry: 0.8, c: "#ffffff", op: 0.97 },
      { dx: 1.2, dy: 0.1, dz: 0.4, rx: 1.05, ry: 0.7, c: "#f2f7ff", op: 0.97 },
      { dx: -0.5, dy: 0.65, dz: 0.1, rx: 0.85, ry: 0.55, c: "#ffffff", op: 0.95 },
      { dx: 0.6, dy: 0.6, dz: -0.2, rx: 0.75, ry: 0.5, c: "#ffffff", op: 0.95 },
      { dx: 2.2, dy: 0.05, dz: 0.3, rx: 0.6, ry: 0.4, c: "#f2f7ff", op: 0.9 },
    ];
    return {
      speed,
      phase,
      defs: defs.map((d) => ({ ...d, dx: d.dx + (r() - 0.5) * 0.3, dy: d.dy + (r() - 0.5) * 0.15, rx: d.rx * (0.9 + r() * 0.2) })),
    };
  }, [sd]);
  const drift = local * puffs.speed;
  const bob = Math.sin(local * 0.008 + puffs.phase) * 0.25;
  return (
    <group position={[x + drift, y + bob, z]} scale={[s, s, s]}>
      {puffs.defs.map((d, i) => (
        <SphBasic key={i} p={[d.dx, d.dy, d.dz]} s={[d.rx, d.ry, d.rx * 0.7]} c={d.c} op={d.op} />
      ))}
    </group>
  );
};

const TerrainPlane: React.FC<{ w: number; d: number; cx: number; cz: number; y?: number; hFn: (x: number, z: number) => number; tex?: THREE.Texture | null; color?: string }> = ({ w, d, cx, cz, y = 0, hFn, tex, color = "#ffffff" }) => {
  const geo = useMemo(() => {
    const segW = Math.max(8, Math.round(w / 1.2));
    const segD = Math.max(4, Math.round(d / 1.2));
    const g = new THREE.PlaneGeometry(w, d, segW, segD);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const ly = pos.getY(i);
      pos.setZ(i, hFn(cx + lx, cz - ly));
    }
    g.computeVertexNormals();
    return g;
  }, [w, d, cx, cz, hFn]);
  return (
    <mesh position={[cx, y, cz]} rotation={[-Math.PI / 2, 0, 0]} geometry={geo} material={lam(color, tex ?? null)} />
  );
};

/** Tanah Emilia: rumput zaitun ber-rolling + jalan tanah + sungai
 *  Panaro (pita air di z -6..-4, mengalir pelan). */
const EmiliaGround: React.FC<{ local: number; river?: boolean }> = ({ local, river = false }) => {
  const dirt = useMemo(() => {
    const t = dirtTex();
    t.repeat.set(8, 4);
    return t;
  }, []);
  const grass = useMemo(() => {
    const t = grassTex();
    t.repeat.set(14, 7);
    return t;
  }, []);
  const water = useMemo(() => {
    const t = waterTex();
    t.repeat.set(10, 1);
    return t;
  }, []);
  const flow = (local % 120) / 120;
  return (
    <group>
      <TerrainPlane w={140} d={30} cx={0} cz={2} hFn={terrainH} tex={grass} />
      <TerrainPlane w={140} d={7} cx={0} cz={6.5} y={0.02} hFn={roadH} tex={dirt} />
      {river && (
        <mesh position={[-flow * 4, -0.12, -5]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", water)}>
          <planeGeometry args={[148, 2.6]} />
        </mesh>
      )}
    </group>
  );
};

/** Cypress Italia (polish 9 Des, referensi cypress-tuscany.webp):
 *  BUKAN kerucut simetris: 3 lapis kerucut tumpang-tindih dengan
 *  offset + miring kecil + hijau berbeda + 2 tuft samping yang memecah
 *  siluet. Batang sedikit miring + cabang rendah. Tajuk bergoyang
 *  halus: rotasi di pangkal (puncak bergerak lebih banyak), fase per
 *  pohon dari seed posisi — angin tidak serentak. */
const Cypress: React.FC<{ x: number; z: number; s?: number; shadow?: boolean; gy?: number; local?: number }> = ({ x, z, s = 1, shadow = true, gy, local = 0 }) => {
  const sd = Math.round((x * 31 + z * 17) * 10);
  const j = useMemo(() => {
    const r = rng(sd);
    return {
      lean: (r() - 0.5) * 0.06,
      tilt1: (r() - 0.5) * 0.1,
      tilt2: (r() - 0.5) * 0.12,
      off1: (r() - 0.5) * 0.16,
      off2: (r() - 0.5) * 0.14,
      hMul: 0.92 + r() * 0.16,
      rMul: 0.9 + r() * 0.2,
      phase: r() * Math.PI * 2,
    };
  }, [sd]);
  const swayTop = Math.sin(local * 0.02 + j.phase) * 0.018;
  return (
    <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]} rotation={[0, 0, j.lean]}>
      <Cyl p={[0, 0.7, 0]} s={[0.1, 0.16, 1.4, 0]} c="#5a3a22" seg={8} />
      <Cyl p={[0.18, 1.1, 0]} s={[0.04, 0.06, 0.5, 0]} c="#5a3a22" seg={6} r={[0, 0, -0.7]} />
      <group rotation={[0, 0, swayTop]}>
        <Cone p={[0, 2.2, 0]} s={[0.72 * j.rMul, 3.0 * j.hMul, 0.72 * j.rMul]} c="#1e4d2a" map={leafTex()} seg={10} />
        <Cone p={[j.off1, 3.3, 0.05]} s={[0.55 * j.rMul, 2.2 * j.hMul, 0.55 * j.rMul]} c="#27594a" map={leafTex()} seg={10} r={[0, 0, j.tilt1]} />
        <Cone p={[j.off2, 4.3, -0.05]} s={[0.38 * j.rMul, 1.6 * j.hMul, 0.38 * j.rMul]} c="#2f6a3a" map={leafTex()} seg={10} r={[0, 0, j.tilt2]} />
        {/* tuft samping: memecah siluet kerucut sempurna */}
        <Sph p={[-0.42, 2.6, 0.15]} s={[0.3, 0.42, 0.28]} c="#27594a" map={leafTex()} />
        <Sph p={[0.45, 3.1, -0.1]} s={[0.26, 0.36, 0.24]} c="#1e4d2a" map={leafTex()} />
      </group>
      {shadow && <GroundShadow rx={0.8} rz={0.6} op={0.26} />}
    </group>
  );
};

/** Semak zaitun (polish 9 Des, referensi olive-tree.jpg):
 *  BUKAN bola hijau berbintik: 7 gumpalan pipih tumpang-tindih —
 *  alas gelap, tengah hijau, puncak terang keperakan + 3 tuft kecil
 *  di tepi (siluet berbulu, cahaya tembus di sela). Rustle: tuft
 *  atas bergoyang kecil dengan fase per semak (tidak serentak). */
const Bush: React.FC<{ x: number; z: number; s?: number; shadow?: boolean; gy?: number; local?: number }> = ({ x, z, s = 1, shadow = true, gy, local = 0 }) => {
  const sd = Math.round((x * 23 + z * 11) * 10);
  const j = useMemo(() => {
    const r = rng(sd);
    return { phase: r() * Math.PI * 2, phase2: r() * Math.PI * 2 };
  }, [sd]);
  const rustle = Math.sin(local * 0.035 + j.phase) * 0.03;
  const rustle2 = Math.sin(local * 0.03 + j.phase2) * 0.04;
  return (
    <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
      {/* alas gelap */}
      <Sph p={[-0.35, 0.3, 0.05]} s={[0.5, 0.36, 0.44]} c="#3a5a32" map={leafTex()} />
      <Sph p={[0.35, 0.3, -0.05]} s={[0.5, 0.36, 0.44]} c="#425f36" map={leafTex()} />
      <Sph p={[0, 0.28, 0.28]} s={[0.48, 0.34, 0.4]} c="#4a6a3a" map={leafTex()} />
      {/* tengah */}
      <Sph p={[-0.15, 0.55, 0]} s={[0.45, 0.34, 0.4]} c="#5a7a44" map={leafTex()} />
      <Sph p={[0.25, 0.52, 0.12]} s={[0.4, 0.32, 0.36]} c="#6a8a4a" map={leafTex()} />
      {/* puncak terang keperakan */}
      <group rotation={[0, 0, rustle]}>
        <Sph p={[0.05, 0.78, 0.08]} s={[0.36, 0.26, 0.32]} c="#8aa84a" map={leafTex()} />
      </group>
      {/* tuft tepi: siluet berbulu */}
      <group rotation={[0, 0, rustle2]}>
        <Sph p={[-0.62, 0.55, 0.2]} s={[0.2, 0.16, 0.18]} c="#7a9a52" map={leafTex()} />
        <Sph p={[0.62, 0.5, -0.15]} s={[0.18, 0.15, 0.16]} c="#8aa84a" map={leafTex()} />
        <Sph p={[0.1, 0.95, -0.05]} s={[0.16, 0.13, 0.14]} c="#9ab85e" map={leafTex()} />
      </group>
      {shadow && <GroundShadow rx={0.8} rz={0.65} op={0.24} />}
    </group>
  );
};

/** Batu tepi jalan. */
const Rock: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, terrainH(x, z), z]} scale={[s, s, s]}>
    <Sph p={[0, 0.12, 0]} s={[0.4, 0.24, 0.32]} c="#9aa8a0" />
    <Sph p={[0, 0.3, 0]} s={[0.3, 0.12, 0.24]} c="#b8c4b8" />
    <GroundShadow rx={0.5} rz={0.4} op={0.22} />
  </group>
);

/** Background tree line: deret cypress kecil di z -13..-15, di depan
 *  punggung Apennine — horizon berlapis. Pakai Cypress berlapis
 *  (bukan kerucut polos) supaya siluet horizon tidak kaku. */
const TreeLine: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const r = rng(79);
  const trees = Array.from({ length: 13 }, (_, i) => {
    const x = -15 + i * 2.5 + (r() - 0.5) * 1.2;
    const z = -13 - r() * 2;
    const s = 0.55 + r() * 0.5;
    return { x, z, s };
  });
  return (
    <group>
      {trees.map((t, i) => (
        <Cypress key={i} x={t.x} z={t.z} s={t.s} shadow={false} local={local} />
      ))}
    </group>
  );
};

/** Bukit berlapis (polish 9 Des, referensi mountain-layers.jpg):
 *  3 ridge bertumpuk (atmospheric perspective): jauh pucat kebiruan,
 *  tengah hijau sedang, dekat gelap + cypress kecil di punggung.
 *  Garis puncak tidak beraturan: tiap gumpalan punya tinggi dan
 *  jari-jari berbeda dari seed. */
const Hills: React.FC<{ x: number; z: number; s?: number; local?: number }> = ({ x, z, s = 1, local = 0 }) => {
  const sd = Math.round((x * 19 + z * 7) * 10);
  const ridges = useMemo(() => {
    const r = rng(sd);
    const mk = (n: number, yBase: number, rMin: number, rMax: number) =>
      Array.from({ length: n }, (_, i) => ({
        dx: -3.2 + (i * 6.4) / (n - 1) + (r() - 0.5) * 0.7,
        dy: yBase + (r() - 0.5) * 0.35,
        rx: rMin + r() * (rMax - rMin),
        ry: 0.55 + r() * 0.35,
      }));
    return {
      far: mk(6, 0.55, 1.6, 2.4),
      mid: mk(5, 0.3, 1.4, 2.2),
      near: mk(5, 0.05, 1.2, 1.9),
      trees: [-1.6 + r() * 0.5, 0.4 + r() * 0.5, 1.9 + r() * 0.5],
    };
  }, [sd]);
  return (
    <group position={[x, terrainH(x, z), z]} scale={[s, s, s]}>
      {/* ridge jauh: pucat kebiruan */}
      {ridges.far.map((b, i) => (
        <Sph key={`f${i}`} p={[b.dx, b.dy, -0.5]} s={[b.rx, b.ry, 0.9]} c="#7a9a8a" />
      ))}
      {/* ridge tengah: hijau sedang */}
      {ridges.mid.map((b, i) => (
        <Sph key={`m${i}`} p={[b.dx, b.dy, 0]} s={[b.rx, b.ry, 1.0]} c="#4a6a3a" map={leafTex()} />
      ))}
      {/* ridge dekat: gelap + cypress di punggung */}
      {ridges.near.map((b, i) => (
        <Sph key={`n${i}`} p={[b.dx, b.dy, 0.5]} s={[b.rx, b.ry, 1.0]} c="#2f4a2a" map={leafTex()} />
      ))}
      {ridges.trees.map((tx, i) => (
        <Cypress key={`t${i}`} x={tx} z={0.6} s={0.32} gy={0.35} shadow={false} local={local} />
      ))}
    </group>
  );
};

/** Sumur batu Porta San Felice (dari hairline/well-bucket.js):
 *  cincin batu + air gelap di dalam + 2 tiang + balok + tali +
 *  ember kayu. `lift` 0..1 = ember naik dari sumur (S1, S8). */
const StoneWell: React.FC<{ x: number; z: number; s?: number; local: number; lift?: number; gy?: number }> = ({ x, z, s = 1, local, lift = 0, gy }) => {
  const ropeSway = sway(local, 0.03, 0.06);
  const bucketY = 0.35 + lift * 1.1;
  return (
    <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
      {/* cincin batu sumur */}
      <Cyl p={[0, 0.45, 0]} s={[0.95, 1.05, 0.9, 0]} c="#9a8a6a" seg={14} />
      <Cyl p={[0, 0.92, 0]} s={[1.0, 1.0, 0.12, 0]} c="#b8a888" seg={14} />
      <Disc p={[0, 0.86, 0]} s={0.8} c="#1f3a4a" r={[-Math.PI / 2, 0, 0]} />
      {/* 2 tiang + balok */}
      <B p={[-0.95, 1.3, 0]} s={[0.18, 1.7, 0.18]} c="#5a3a22" />
      <B p={[0.95, 1.3, 0]} s={[0.18, 1.7, 0.18]} c="#5a3a22" />
      <B p={[0, 2.15, 0]} s={[2.2, 0.16, 0.16]} c="#6a4a2a" />
      {/* tali dari balok ke ember + ember */}
      <Cyl p={[ropeSway, 1.55 + lift * 0.55, 0]} s={[0.03, 0.03, 1.2 - lift * 1.1 + 0.3, 0]} c="#c9b896" seg={6} />
      <group position={[ropeSway, bucketY - 0.35, 0]}>
        <Cyl p={[0, 0.35, 0]} s={[0.45, 0.35, 0.7, 0]} c="#b98a4e" map={woodTex()} seg={12} />
        <Torus p={[0, 0.12, 0]} s={[0.38, 0.035, 6, 16]} c="#2a2a26" />
        <Torus p={[0, 0.35, 0]} s={[0.42, 0.035, 6, 16]} c="#2a2a26" />
        <Torus p={[0, 0.58, 0]} s={[0.46, 0.035, 6, 16]} c="#2a2a26" />
        <Disc p={[0, 0.66, 0]} s={0.4} c="#1f4a5a" r={[-Math.PI / 2, 0, 0]} />
      </group>
      <GroundShadow rx={1.3} rz={1.1} op={0.26} />
    </group>
  );
};

/** Bendera di tiang: Bologna = tosca + salib putih (Guelph/Paus);
 *  Modena = jingga + pita gelap (Ghibelline/Kaisar). */
const FlagPole: React.FC<{ x: number; z: number; s?: number; bologna?: boolean; local: number; gy?: number }> = ({ x, z, s = 1, bologna = true, local, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <Cyl p={[0, 1.6, 0]} s={[0.06, 0.08, 3.2, 0]} c="#4a3220" seg={8} />
    <group position={[0.55, 2.6, 0]} rotation={[0, 0, Math.sin(local * 0.12) * 0.05]}>
      {bologna ? (
        <group>
          <B p={[0, 0, 0]} s={[1.0, 0.65, 0.03]} c="#14707a" />
          <B p={[0, 0, 0.02]} s={[1.0, 0.13, 0.02]} c="#f5f2ea" />
          <B p={[-0.28, 0, 0.02]} s={[0.13, 0.65, 0.02]} c="#f5f2ea" />
        </group>
      ) : (
        <group>
          <B p={[0, 0, 0]} s={[1.0, 0.65, 0.03]} c="#d96c2c" />
          <B p={[0, 0, 0.02]} s={[1.0, 0.13, 0.02]} c="#2a2018" />
          <B p={[0.28, 0, 0.02]} s={[0.13, 0.65, 0.02]} c="#2a2018" />
        </group>
      )}
    </group>
    <GroundShadow rx={0.5} rz={0.4} op={0.24} />
  </group>
);

/** Dinding batu rendah (foreground tepi bawah, JAUH dari kaki
 *  karakter — pelajaran #28). */
const LowWall: React.FC<{ x: number; z: number; s?: number; gy?: number }> = ({ x, z, s = 1, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <B p={[0, 0.35, 0]} s={[2.6, 0.7, 0.5]} c="#9a8a6a" />
    <B p={[-0.6, 0.72, 0]} s={[1.2, 0.12, 0.54]} c="#b8a888" />
    <B p={[0.7, 0.72, 0]} s={[1.1, 0.12, 0.54]} c="#a8886a" />
    <GroundShadow rx={1.5} rz={0.6} op={0.24} />
  </group>
);

/** Kastil Monteveglio di bukit: keep batu + crenellation + gerbang.
 *  `gateOpen` 0..1 = gerbang dibuka dari dalam (S4, penyebab nyata);
 *  `flagDown` 0..1 = bendera Bologna diturunkan dari menara kastil. */
const Castle: React.FC<{ x: number; z: number; s?: number; local: number; gateOpen?: number; flagDown?: number; gy?: number }> = ({ x, z, s = 1, local, gateOpen = 0, flagDown = 0, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <B p={[0, 0, 0]} s={[4.4, 0.6, 3.6]} c="#7a6a52" />
    {/* keep */}
    <B p={[0, 1.4, 0]} s={[2.6, 2.8, 2.4]} c="#b8a888" map={brickTex()} />
    {/* crenellation keep */}
    {[-1.1, -0.55, 0, 0.55, 1.1].map((dx, i) => (
      <B key={i} p={[dx, 3.0, 1.1]} s={[0.4, 0.4, 0.2]} c="#9a8a6a" />
    ))}
    {[-1.1, -0.55, 0, 0.55, 1.1].map((dx, i) => (
      <B key={`b${i}`} p={[dx, 3.0, -1.1]} s={[0.4, 0.4, 0.2]} c="#9a8a6a" />
    ))}
    <Window2 p={[-0.6, 1.8, 1.22]} lit={false} />
    <Window2 p={[0.6, 1.8, 1.22]} lit={false} />
    {/* menara kecil kiri */}
    <B p={[-1.9, 1.0, 0]} s={[1.0, 2.0, 1.0]} c="#a8886a" map={brickTex()} />
    <Cone p={[-1.9, 2.4, 0]} s={[0.8, 0.9, 0.8]} c="#8a3a2a" seg={4} r={[0, Math.PI / 4, 0]} />
    {/* tembok + gerbang */}
    <B p={[-2.6, 0.7, 1.2]} s={[1.4, 1.4, 0.5]} c="#9a8a6a" />
    <B p={[2.6, 0.7, 1.2]} s={[1.4, 1.4, 0.5]} c="#9a8a6a" />
    <B p={[0, 1.5, 1.2]} s={[4.0, 0.4, 0.5]} c="#8a7a5a" />
    {/* pintu gerbang kayu: bergeser ke samping saat dibuka */}
    <group position={[-gateOpen * 0.9, 0, 0]}>
      <B p={[-0.45, 0.7, 1.45]} s={[0.85, 1.4, 0.12]} c="#5a3a20" map={woodTex()} />
    </group>
    <group position={[gateOpen * 0.9, 0, 0]}>
      <B p={[0.45, 0.7, 1.45]} s={[0.85, 1.4, 0.12]} c="#5a3a20" map={woodTex()} />
    </group>
    {/* bendera Bologna di menara kastil, diturunkan saat flagDown.
        Grup di y 2.55 (bukan 3.6): tiang harus berakar DI DALAM keep
        (atap keep y 2.8), kalau tidak tiang melayang di langit
        (bug still S04 v1). Saat diturunkan, bendera lenyap di balik
        tembok keep. */}
    <group position={[0, 2.55 - flagDown * 1.1, 0]}>
      <Cyl p={[0, 0.8, 0]} s={[0.05, 0.06, 1.6, 0]} c="#4a3220" seg={6} />
      <B p={[0.5, 1.3, 0]} s={[0.9, 0.55, 0.03]} c="#14707a" />
      <B p={[0.5, 1.3, 0.02]} s={[0.9, 0.11, 0.02]} c="#f5f2ea" />
    </group>
    <GroundShadow rx={2.6} rz={2.0} op={0.26} />
    {void local}
  </group>
);

/** Menara Bologna (Asinelli/Garisenda): bata tinggi + crenellation
 *  + bendera tosca. */
const BolognaTower: React.FC<{ x: number; z: number; s?: number; h?: number; gy?: number }> = ({ x, z, s = 1, h = 5.5, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <B p={[0, 0, 0]} s={[1.8, 0.5, 1.8]} c="#7a6a52" />
    <B p={[0, h / 2, 0]} s={[1.5, h, 1.5]} c="#a85a3a" map={brickTex()} />
    {[-0.6, -0.2, 0.2, 0.6].map((dx, i) => (
      <B key={i} p={[dx, h + 0.2, 0.7]} s={[0.3, 0.4, 0.15]} c="#8a4a32" />
    ))}
    <Window2 p={[0, h - 1.2, 0.78]} lit={false} />
    <Window2 p={[0, h - 2.4, 0.78]} lit={false} />
    <Cyl p={[0, h + 0.9, 0]} s={[0.05, 0.06, 1.4, 0]} c="#4a3220" seg={6} />
    <B p={[0.45, h + 1.2, 0]} s={[0.85, 0.5, 0.03]} c="#14707a" />
    <B p={[0.45, h + 1.2, 0.02]} s={[0.85, 0.1, 0.02]} c="#f5f2ea" />
    <GroundShadow rx={1.2} rz={1.0} op={0.26} />
  </group>
);

/** Menara Ghirlandina, Modena (dari anatomy): 5 storey bata, stone
 *  base, 3 cornices, 3 jendela lengkung, belfry, 2 lonceng, garland
 *  rails, spire. `bellSwing` = lonceng bergoyang pelan.
 *  `bucket` = replika ember kayu tergantung di belfry (hanya S10:
 *  "a copy still hangs in the tower" — L10). */
const Ghirlandina: React.FC<{ x: number; z: number; s?: number; local: number; gy?: number; bucket?: boolean }> = ({ x, z, s = 1, local, gy, bucket = false }) => {
  const bell = sway(local, 0.06, 0.05);
  return (
    <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
      <B p={[0, 0, 0]} s={[2.6, 0.6, 2.6]} c="#8a7a6a" />
      {/* 5 storey bata */}
      <B p={[0, 1.6, 0]} s={[2.0, 3.2, 2.0]} c="#a85a3a" map={brickTex()} />
      <B p={[0, 3.25, 0]} s={[2.2, 0.18, 2.2]} c="#8a4a32" />
      <B p={[0, 4.6, 0]} s={[1.9, 2.6, 1.9]} c="#b86a44" map={brickTex()} />
      <B p={[0, 5.95, 0]} s={[2.1, 0.18, 2.1]} c="#8a4a32" />
      <B p={[0, 7.1, 0]} s={[1.8, 2.2, 1.8]} c="#a85a3a" map={brickTex()} />
      <B p={[0, 8.25, 0]} s={[2.0, 0.18, 2.0]} c="#8a4a32" />
      {/* 3 jendela lengkung */}
      <Window2 p={[0, 2.0, 1.02]} lit={false} />
      <Window2 p={[0, 4.6, 0.97]} lit={false} />
      <Window2 p={[0, 7.1, 0.92]} lit={false} />
      {/* belfry + 2 lonceng */}
      <B p={[0, 9.0, 0]} s={[1.7, 1.4, 1.7]} c="#c9b896" />
      <B p={[-0.45, 9.0, 0.86]} s={[0.5, 0.9, 0.06]} c="#2a2018" />
      <B p={[0.45, 9.0, 0.86]} s={[0.5, 0.9, 0.06]} c="#2a2018" />
      <group rotation={[0, 0, bell]}>
        <Cone p={[-0.45, 8.7, 0.86]} s={[0.22, 0.4, 0.22]} c="#d9a441" seg={8} />
      </group>
      <group rotation={[0, 0, -bell]}>
        <Cone p={[0.45, 8.7, 0.86]} s={[0.22, 0.4, 0.22]} c="#d9a441" seg={8} />
      </group>
      {/* replika ember kayu tergantung di belfry, di antara dua
          lonceng (hanya S10) — tanpa ini, shot menara tidak
          menampilkan ember sama sekali (bug still S10 v1) */}
      {bucket && (
        <group>
          <Cyl p={[0, 9.38, 0.98]} s={[0.02, 0.02, 0.64, 0]} c="#6a4a2a" seg={6} />
          <Cyl p={[0, 8.85, 0.98]} s={[0.24, 0.2, 0.42, 0]} c="#b98a4a" seg={12} />
          <Cyl p={[0, 8.72, 0.98]} s={[0.25, 0.25, 0.05, 0]} c="#2a2018" seg={12} />
          <Cyl p={[0, 8.98, 0.98]} s={[0.25, 0.25, 0.05, 0]} c="#2a2018" seg={12} />
          <Cyl p={[0, 9.07, 0.98]} s={[0.26, 0.26, 0.04, 0]} c="#8a6238" seg={12} />
        </group>
      )}
      {/* garland rails + spire */}
      <B p={[0, 9.8, 0]} s={[1.9, 0.14, 1.9]} c="#8a4a32" />
      <Cone p={[0, 10.6, 0]} s={[0.9, 1.6, 0.9]} c="#8a3a2a" seg={4} r={[0, Math.PI / 4, 0]} />
      <Cyl p={[0, 11.5, 0]} s={[0.05, 0.05, 0.5, 0]} c="#d9a441" seg={6} />
      <Sph p={[0, 11.8, 0]} s={[0.12, 0.12, 0.12]} c="#d9a441" />
      <GroundShadow rx={1.8} rz={1.5} op={0.26} />
    </group>
  );
};

/** Gerbang Porta San Felice: lengkung batu + pintu kayu TERTUTUP
 *  (S8: pertempuran sudah selesai, tidak ada yang bertarung). */
const PortaGate: React.FC<{ x: number; z: number; s?: number; gy?: number }> = ({ x, z, s = 1, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <B p={[-1.6, 1.2, 0]} s={[1.0, 2.4, 1.2]} c="#9a8a6a" />
    <B p={[1.6, 1.2, 0]} s={[1.0, 2.4, 1.2]} c="#9a8a6a" />
    <B p={[0, 2.6, 0]} s={[4.2, 0.7, 1.2]} c="#8a7a5a" />
    <B p={[0, 3.05, 0]} s={[4.4, 0.18, 1.3]} c="#7a6a52" />
    {/* pintu kayu tertutup: dua daun + palang */}
    <B p={[-0.55, 1.05, 0.1]} s={[1.05, 2.1, 0.14]} c="#5a3a20" map={woodTex()} />
    <B p={[0.55, 1.05, 0.1]} s={[1.05, 2.1, 0.14]} c="#5a3a20" map={woodTex()} />
    <B p={[0, 1.4, 0.2]} s={[2.0, 0.14, 0.06]} c="#2a2018" />
    <B p={[0, 0.7, 0.2]} s={[2.0, 0.14, 0.06]} c="#2a2018" />
    {/* bendera Bologna kecil di atas gerbang */}
    <Cyl p={[0, 3.8, 0]} s={[0.05, 0.06, 1.0, 0]} c="#4a3220" seg={6} />
    <B p={[0.4, 4.1, 0]} s={[0.75, 0.45, 0.03]} c="#14707a" />
    <GroundShadow rx={2.4} rz={1.2} op={0.26} />
  </group>
);

/** Rumah kota Emilia (polish 9 Des, referensi cypress-tuscany.webp):
 *  dinding plester hangat + fondasi batu + atap genteng BERLAPIS
 *  (3 course genteng menonjol + tekstur genteng) + jendela berdaun
 *  (shutter hijau) + ambang pintu batu + asap cerobong 4 puff
 *  (naik + hanyut + membesar + memudar, deterministik). */
const TownHouse: React.FC<{ x: number; z: number; s?: number; local: number; lit?: boolean; rot?: number; brick?: string }> = ({ x, z, s = 1, local, lit = false, rot = 0, brick = "#c9a06a" }) => {
  return (
    <group position={[x, terrainH(x, z), z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 0, 0]} s={[2.4, 0.5, 2.0]} c="#7a6a52" />
      {/* fondasi batu */}
      <B p={[0, 0.18, 0]} s={[2.3, 0.36, 1.9]} c="#8a7a6a" />
      <B p={[0, 0.9, 0]} s={[2.2, 1.8, 1.8]} c={brick} map={plasterTex()} />
      <B p={[0, 1.82, 0]} s={[2.5, 0.08, 2.1]} c="#6a4a32" />
      {/* atap piramida genteng + 3 course menonjol */}
      <Cone p={[0, 2.4, 0]} s={[1.8, 1.2, 1.8]} c="#a84a2a" map={roofTex()} r={[0, Math.PI / 4, 0]} seg={4} />
      <Cone p={[0, 2.0, 0]} s={[1.56, 0.16, 1.56]} c="#7a3222" r={[0, Math.PI / 4, 0]} seg={4} />
      <Cone p={[0, 2.35, 0]} s={[1.03, 0.16, 1.03]} c="#b85a34" r={[0, Math.PI / 4, 0]} seg={4} />
      <Cone p={[0, 2.7, 0]} s={[0.51, 0.16, 0.51]} c="#7a3222" r={[0, Math.PI / 4, 0]} seg={4} />
      <B p={[0, 2.98, 0]} s={[0.08, 0.06, 2.4]} c="#5a2a1a" r={[0, Math.PI / 4, 0]} />
      <B p={[0.6, 2.7, 0.2]} s={[0.25, 0.8, 0.25]} c="#8a7a6a" />
      <Cyl p={[0.6, 3.18, 0.2]} s={[0.12, 0.16, 0.25, 0]} c="#5a4a3a" seg={8} />
      {/* asap cerobong: 4 puff bertahap */}
      {[0, 1, 2, 3].map((k) => {
        const t = ((local + k * 23) % 92) / 92;
        return <SphBasic key={k} p={[0.6 + t * 0.45, 3.4 + t * 1.5, 0.2]} s={[0.16 + t * 0.2, 0.16 + t * 0.2, 0.16 + t * 0.2]} c="#ffffff" op={0.42 * (1 - t)} />;
      })}
      {/* jendela + shutter hijau di kiri-kanan */}
      <Window2 p={[-0.55, 0.9, 0.92]} lit={lit} />
      <Window2 p={[0.55, 0.9, 0.92]} lit={lit} />
      <B p={[-0.88, 0.9, 0.92]} s={[0.16, 0.55, 0.03]} c="#2a4a2a" />
      <B p={[-0.22, 0.9, 0.92]} s={[0.16, 0.55, 0.03]} c="#2a4a2a" />
      <B p={[0.22, 0.9, 0.92]} s={[0.16, 0.55, 0.03]} c="#2a4a2a" />
      <B p={[0.88, 0.9, 0.92]} s={[0.16, 0.55, 0.03]} c="#2a4a2a" />
      {/* pintu + ambang batu + gagang kuningan */}
      <B p={[0, 0.65, 0.9]} s={[0.62, 1.42, 0.04]} c="#2a2018" />
      <B p={[0, 0.65, 0.93]} s={[0.5, 1.3, 0.06]} c="#4a3220" />
      <B p={[0, 1.42, 0.95]} s={[0.8, 0.12, 0.06]} c="#8a7a6a" />
      <B p={[0.18, 0.65, 0.97]} s={[0.06, 0.06, 0.03]} c="#d9a441" />
      <B p={[0, 0.14, 1.2]} s={[0.9, 0.28, 0.3]} c="#9a8a6a" />
      <GroundShadow rx={1.6} rz={1.4} op={0.26} />
    </group>
  );
};

/** Interior menara S12: dinding bata gelap kiri-kanan + berkas
 *  cahaya hangat dari atas + ember tergantung rantai di tengah. */
const TowerInterior: React.FC<{ local: number }> = ({ local }) => {
  return (
    <group>
      {/* dinding bata gelap */}
      <B p={[-4.2, 4, -6]} s={[1.2, 10, 8]} c="#5a3a2a" map={brickTex()} />
      <B p={[4.2, 4, -6]} s={[1.2, 10, 8]} c="#5a3a2a" map={brickTex()} />
      <B p={[0, 4, -9]} s={[10, 10, 1]} c="#4a2e22" map={brickTex()} />
      {/* lantai batu */}
      <B p={[0, -0.05, 0]} s={[10, 0.1, 10]} c="#7a6a52" />
      {/* berkas cahaya hangat dari atas (cone transparan) */}
      <Cone p={[0, 4.5, -3]} s={[1.6, 7, 1.6]} c="#ffd94a" op={0.14} seg={12} />
      <Disc p={[0, 7.8, -3]} s={1.2} c="#ffe9b0" op={0.9} r={[Math.PI / 2, 0, 0]} />
      {/* TIDAK ada ember 3D di sini: ember hero adalah Bucket2D DOM
          (S12). Ember 3D + rantai di belakangnya terbaca sebagai
          ember KEDUA yang menumpuk (bug still S12 v1). */}
      {/* bayangan ember di lantai */}
      <mesh position={[0, 0.02, -3]} rotation={[-Math.PI / 2, 0, 0]} material={basic("#000000", 0.35)}>
        <circleGeometry args={[1.1, 24]} />
      </mesh>
    </group>
  );
};

/** Obor malam (S3): tiang + api berkedip (dua sphere oranye). */
const Torch: React.FC<{ x: number; z: number; local: number; s?: number; gy?: number }> = ({ x, z, local, s = 1, gy }) => {
  const flick = 0.85 + 0.15 * Math.sin(local * 0.4) * Math.sin(local * 0.13 + 2);
  return (
    <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
      <Cyl p={[0, 0.8, 0]} s={[0.07, 0.09, 1.6, 0]} c="#4a3220" seg={8} />
      <SphBasic p={[0, 1.75, 0]} s={[0.22 * flick, 0.34 * flick, 0.22 * flick]} c="#ff9a2a" op={0.95} />
      <SphBasic p={[0, 1.95, 0]} s={[0.12, 0.2, 0.12]} c="#ffd94a" op={0.9} />
      <GroundShadow rx={0.4} rz={0.35} op={0.24} />
    </group>
  );
};

/** Daun musim gugur jatuh (polish 9 Des): BUKAN titik-titik — tiap
 *  daun = serpih pipih yang BERKIBAR (rotasi goyang + hanyut x +
 *  jatuh pelan), jingga/emas/amber bergantian. Loop deterministik
 *  dari `local` supaya still sama persis tiap render. */
const FallingLeaves: React.FC<{ local: number; n?: number }> = ({ local, n = 8 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const x = -6 + ((i * 1.9) % 12);
      const z = -6 + ((i * 2.7) % 10);
      const fall = ((local * 0.05 + i * 0.31) % 1) * 7;
      const flutter = Math.sin(local * 0.09 + i * 1.7) * 0.5;
      const tumble = Math.sin(local * 0.06 + i * 2.3) * 0.7;
      return <SphBasic key={i} p={[x + flutter, 7 - fall, z]} s={[0.14, 0.03, 0.08]} c={i % 3 === 0 ? "#d96c2c" : i % 3 === 1 ? "#e0a030" : "#c98a3a"} r={[tumble, i * 0.8, flutter * 0.8]} op={0.95} />;
    })}
  </group>
);

/* ------------------------------------------------------------------ */
/* Partikel three.quarks — debu dataran + asap obor/cerobong + debu   */
/* emas museum. Satu BatchedRenderer per scene; prewarm: true +       */
/* looping supaya partikel sudah tampil sejak frame pertama still      */
/* (bukan hanya setelah beberapa detik video). Update tiap frame via   */
/* useFrame dengan delta dijaga maks 1/30. Partikel = lapisan          */
/* tambahan, BUKAN pengganti 3 lapis per shot.                         */
/* ------------------------------------------------------------------ */

const DustParticles: React.FC<{ smoke?: boolean; dense?: boolean; golden?: boolean }> = ({ smoke = false, dense = false, golden = false }) => {
  const scene = useThree((s) => s.scene);
  const batched = useMemo(() => {
    const b = new BatchedRenderer();
    const dust = new ParticleSystem({
      duration: 4,
      looping: true,
      prewarm: true,
      startLife: new IntervalValue(2, 4),
      startSpeed: new IntervalValue(0.05, 0.25),
      startSize: new IntervalValue(golden ? 0.1 : 0.18, golden ? 0.22 : 0.42),
      startColor: golden
        ? new ConstantColor(new Vector4(1.0, 0.85, 0.35, 0.8))
        : new ConstantColor(new Vector4(0.88, 0.75, 0.45, 0.55)),
      worldSpace: true,
      emissionOverTime: new ConstantValue(dense ? 26 : golden ? 18 : 12),
      shape: new SphereEmitter({ radius: golden ? 1.2 : 3 }),
      material: new ParticleMeshStandardMaterial({ color: golden ? 0xffd94a : 0xe0c080, transparent: true, opacity: golden ? 0.8 : 0.55 }),
    });
    dust.emitter.position.set(0, golden ? 3.5 : 1.2, golden ? -3 : -2);
    b.addSystem(dust);
    if (smoke) {
      const puff = new ParticleSystem({
        duration: 3,
        looping: true,
        prewarm: true,
        startLife: new IntervalValue(2, 3.5),
        startSpeed: new IntervalValue(0.2, 0.5),
        startSize: new IntervalValue(0.6, 1.0),
        startColor: new ConstantColor(new Vector4(0.75, 0.75, 0.72, 0.4)),
        worldSpace: true,
        emissionOverTime: new ConstantValue(8),
        shape: new SphereEmitter({ radius: 0.4 }),
        material: new ParticleMeshStandardMaterial({ color: 0xb8b8b0, transparent: true, opacity: 0.4 }),
      });
      puff.emitter.position.set(-4.5, 1.6, -8);
      b.addSystem(puff);
    }
    return b;
  }, [smoke, dense, golden]);
  useEffect(() => {
    scene.add(batched);
    return () => {
      scene.remove(batched);
    };
  }, [scene, batched]);
  useFrame((_, delta) => {
    batched.update(Math.min(delta, 1 / 30));
  });
  return null;
};

/** Foreground organik Emilia (PENGGANTI Parapet): cypress kecil,
 *  semak, batu — berwarna dan bertekstur. Posisi di tepi frame
 *  (x ±1.7..2.2, z 5.2) — JAUH dari kaki karakter DOM (pelajaran #28:
 *  di v54 tiang di x=-1.2 jatuh tepat di bawah kaki karakter; di sini
 *  tidak ada tiang foreground di tengah frame). */
const EmiliaForeground: React.FC<{ local: number }> = ({ local }) => (
  <group>
    <Cypress local={local} x={-2.1} z={5.3} s={0.42} />
    <Bush local={local} x={-1.7} z={4.9} s={0.55} />
    <Rock x={0.5} z={5.4} s={0.7} />
    <Bush local={local} x={1.8} z={4.9} s={0.55} />
    <Cypress local={local} x={2.3} z={5.2} s={0.4} />
    {void local}
  </group>
);

const CFGS: Cfg[] = [
  // S1 hook: pagi cerah Emilia, siang legenda
  { skyTop: "#2f6fb8", skyHor: "#f2d8a0", fog: "#a8c8a0", sunPos: [-7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S2 dua kota: sama, sedikit lebih hangat
  { skyTop: "#2f6fb8", skyHor: "#f2d8a0", fog: "#a8c8a0", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S3 malam legenda: gelap biru + obor hangat
  { skyTop: "#1a2a4a", skyHor: "#3a4a6a", fog: "#2a3a5a", sunPos: [6, 8, -55], sunR: 1.8, sunColor: "#f2e8d8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 8, 8], dirInt: 0.9, amb: 0.85, fogNear: 14, fogFar: 60 },
  // S4 Monteveglio: tegang, keemasan sore
  { skyTop: "#3a5a8a", skyHor: "#f2c890", fog: "#b8a888", sunPos: [7, 10, -55], sunR: 2.6, sunColor: "#ffd9a0", camPos: [0, 3.8, 14], camLook: [0, 2.6, -6], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.4, amb: 1.25, fogNear: 18, fogFar: 70 },
  // S5 di balik peta: langit tenang
  { skyTop: "#2a5a8a", skyHor: "#b8d0a8", fog: "#7a9a8a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 18, fogFar: 70 },
  // S6 Zappolino: senja keemasan
  { skyTop: "#4a5a9a", skyHor: "#f2a85a", fog: "#c8a888", sunPos: [8, 8, -55], sunR: 3.0, sunColor: "#ffb060", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffbf7e", dirPos: [8, 8, 8], dirInt: 1.5, amb: 1.25, fogNear: 18, fogFar: 70 },
  // S7 pelarian: gelap dingin tosca mendominasi
  { skyTop: "#1f3a4a", skyHor: "#5a7a8a", fog: "#3a5a6a", sunPos: [6, 9, -55], sunR: 3.4, sunColor: "#c8d8e8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#a8c8d8", dirPos: [6, 8, 8], dirInt: 1.1, amb: 1.0, fogNear: 16, fogFar: 65 },
  // S8 Porta San Felice: sore hangat
  { skyTop: "#3a5a8a", skyHor: "#f2c890", fog: "#b8a888", sunPos: [-6, 10, -55], sunR: 2.6, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.4, amb: 1.3, fogNear: 18, fogFar: 70 },
  // S9 perundingan: piazza hangat
  { skyTop: "#2f6fb8", skyHor: "#f2d8a0", fog: "#a8c8a0", sunPos: [6, 12, -55], sunR: 2.6, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.3, fogNear: 18, fogFar: 70 },
  // S10 Ghirlandina: siang modern cerah, kamera menengadah
  { skyTop: "#2f6fb8", skyHor: "#e8d8b0", fog: "#a8c8a0", sunPos: [-7, 14, -55], sunR: 2.6, sunColor: "#fff2c0", camPos: [0, 4.5, 13], camLook: [0, 4.0, -8], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S11 di balik foto: interior hangat gelap
  { skyTop: "#3a2a1a", skyHor: "#6a4a2a", fog: "#4a3a2a", sunPos: [0, 10, -55], sunR: 2.0, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.2, amb: 1.1, fogNear: 18, fogFar: 70 },
  // S12 interior menara: gelap hangat museum, berkas cahaya
  { skyTop: "#2a1a10", skyHor: "#5a3a22", fog: "#3a2a1a", sunPos: [0, 12, -55], sunR: 1.8, sunColor: "#ffd94a", camPos: [0, 2.8, 10], camLook: [0, 2.6, -4], fov: 46, dirColor: "#ffd94a", dirPos: [0, 12, 4], dirInt: 1.3, amb: 0.9, fogNear: 12, fogFar: 50 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={11} z={-32} local={local} s={1.3} />
    <Cloud x={5} y={13} z={-48} local={local} s={0.9} />
    <EmiliaGround local={local} />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    {/* sumur + ember di tengah (z -1), dinding rendah di tepi.
        lift=0: ember 3D diam di dalam sumur (tersembunyi di balik
        cincin batu) — ember hero adalah Bucket2D DOM di Video55,
        supaya tidak ada DUA ember di satu frame. */}
    <StoneWell x={0} z={-1} s={1.1} local={local} lift={0} />
    <LowWall x={-5.5} z={-2.5} s={0.9} />
    <LowWall x={5.5} z={-2.5} s={0.9} />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <Bush local={local} x={-2.6} z={-2} s={1.0} />
    <Bush local={local} x={2.8} z={-2.5} s={0.9} />
    <DustParticles />
    <FallingLeaves local={local} />
    <EmiliaForeground local={local} />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <EmiliaGround local={local} river />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    {/* Bologna kiri (tosca), Modena kanan (jingga), Panaro tengah.
        Menara di x ±3.8 (bukan ±5.5): pada z=-8 setengah lebar frame
        hanya ~5.2 unit dunia, menara di ±5.5 terpotong tepi (bug
        still S02 v1). */}
    <BolognaTower x={-3.8} z={-8} s={1.0} h={5.5} />
    <BolognaTower x={-5.2} z={-9} s={0.75} h={4.0} />
    <TownHouse x={-3.0} z={-8.5} s={0.9} local={local} brick="#c9a06a" />
    <FlagPole x={-3.2} z={-2.5} local={local} bologna />
    <Ghirlandina x={3.8} z={-8} s={0.55} local={local} />
    <TownHouse x={3.0} z={-8.5} s={0.9} local={local} brick="#a85a3a" />
    <FlagPole x={3.2} z={-2.5} local={local} bologna={false} />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <FallingLeaves local={local} />
    <EmiliaForeground local={local} />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <EmiliaGround local={local} />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    {/* malam: sumur Bologna + obor berkedip + rumah gelap jauh.
        lift=0: ember 3D diam di dalam sumur — ember yang diangkat
        adalah Bucket2D DOM di Video55 (tangan prajurit). */}
    <StoneWell x={0} z={-1} s={1.1} local={local} lift={0} />
    <Torch x={-3.2} z={-1.5} local={local} />
    <Torch x={3.2} z={-1.5} local={local + 7} />
    <TownHouse x={-5.5} z={-9} s={0.9} local={local} lit={false} brick="#7a6a5a" />
    <TownHouse x={5.5} z={-9} s={0.85} local={local} lit={false} brick="#7a6a5a" />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <DustParticles smoke />
    <EmiliaForeground local={local} />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  const gateOpen = clamp01((local - 40) / 60);
  const flagDown = clamp01((local - 90) / 40);
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
      <EmiliaGround local={local} />
      <TreeLine local={local} />
      <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
      <Hills local={local} x={7.5} z={-3.2} s={0.8} />
      {/* kastil Monteveglio di bukit (z -6.5, s 1.4): gerbang dibuka
          dari dalam. Kastil harus MENJULANG di atas kepala karakter
          (v1: s 1.15 di z -7 terlalu kecil, tertutup karakter). */}
      <Castle x={0} z={-6.5} s={1.4} local={local} gateOpen={gateOpen} flagDown={flagDown} />
      <Cypress local={local} x={-5.5} z={-5} s={1.1} />
      <Cypress local={local} x={5.5} z={-5} s={1.0} />
      <Bush local={local} x={-3.0} z={-3} s={1.0} />
      <Bush local={local} x={3.2} z={-3} s={0.9} />
      <DustParticles />
      <EmiliaForeground local={local} />
    </group>
  );
};

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <EmiliaGround local={local} river />
    <TreeLine local={local} />
    <Hills local={local} x={0} z={-11} s={1.2} />
  </group>
);

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={11} z={-38} local={local} s={1.1} />
    <Cloud x={6} y={12} z={-48} local={local} s={0.8} />
    <EmiliaGround local={local} river />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    {/* lapangan Zappolino: panji-panji jatuh + debu tebal pertempuran */}
    <FlagPole x={-5} z={-2.5} local={local} bologna />
    <FlagPole x={5} z={-2.5} local={local} bologna={false} />
    <Bush local={local} x={-3.0} z={-3} s={1.0} />
    <Bush local={local} x={3.2} z={-3} s={0.9} />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <DustParticles dense smoke />
    <FallingLeaves local={local} n={6} />
    <EmiliaForeground local={local} />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <Cloud x={4} y={14} z={-45} local={local} s={0.9} />
    <Cloud x={-8} y={15} z={-48} local={local} s={0.7} />
    <EmiliaGround local={local} />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    {/* gerbang Bologna setengah terbuka di latar + rumah kota */}
    <PortaGate x={0} z={-8} s={1.1} />
    <TownHouse x={-5.0} z={-8.5} s={0.9} local={local} brick="#7a6a5a" />
    <TownHouse x={5.0} z={-8.5} s={0.85} local={local} brick="#7a6a5a" />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <EmiliaForeground local={local} />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <EmiliaGround local={local} />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    {/* sumur umum di luar Porta San Felice + gerbang TERTUTUP di latar.
        lift=0: ember 3D diam di dalam sumur — ember yang diangkat
        adalah Bucket2D DOM di Video55. */}
    <StoneWell x={0} z={-1} s={1.1} local={local} lift={0} />
    <PortaGate x={0} z={-8} s={1.1} />
    <FlagPole x={4.5} z={-2.5} local={local} bologna={false} />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <Bush local={local} x={-2.8} z={-2.5} s={0.9} />
    <DustParticles />
    <EmiliaForeground local={local} />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <EmiliaGround local={local} />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    {/* piazza perundingan: rumah + cypress + bendera. Meja TIDAK
        di dunia 3D — meja adalah Table2D DOM di Video55 (di depan
        utusan), supaya tidak ada DUA meja di satu frame. */}
    <TownHouse x={-5.0} z={-8.5} s={0.9} local={local} brick="#c9a06a" />
    <TownHouse x={5.0} z={-8.5} s={0.85} local={local} brick="#a85a3a" />
    <FlagPole x={-4.0} z={-2.5} local={local} bologna />
    <FlagPole x={4.0} z={-2.5} local={local} bologna={false} />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <EmiliaForeground local={local} />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={12} z={-32} local={local} s={1.2} />
    <EmiliaGround local={local} />
    <TreeLine local={local} />
    {/* Piazza Grande, Modena: Ghirlandina menjulang di tengah,
        replika ember tergantung di belfry (L10) */}
    <Ghirlandina x={0} z={-8} s={1.0} local={local} bucket />
    <TownHouse x={-5.2} z={-8.5} s={0.9} local={local} brick="#c9a06a" />
    <TownHouse x={5.2} z={-8.5} s={0.85} local={local} brick="#a85a3a" />
    <TownHouse x={-7.0} z={-9} s={0.75} local={local} brick="#b86a44" />
    <TownHouse x={7.0} z={-9} s={0.7} local={local} brick="#c9a06a" />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <FallingLeaves local={local} n={6} />
    <EmiliaForeground local={local} />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <TowerInterior local={local} />
    {/* karpet museum di lantai (ronde fix: lantai bawah kosong ~35%) —
        alas emas + merah tua, memanjang ke arah kamera; hanya S11,
        S12 tidak disentuh. */}
    <B p={[0, 0.02, -1.0]} s={[7.2, 0.06, 9.0]} c="#8a6a3a" />
    <B p={[0, 0.05, -1.0]} s={[6.6, 0.06, 8.4]} c="#6a2a2a" />
    <DustParticles golden />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <TowerInterior local={local} />
    {/* debu emas di berkas cahaya museum — partikel quarks terlihat */}
    <DustParticles golden />
  </group>
);

const WORLDS: React.FC<{ local: number; cfg: Cfg }>[] = [
  Scene1World, Scene2World, Scene3World, Scene4World, Scene5World,
  Scene6World, Scene7World, Scene8World, Scene9World, Scene10World,
  Scene11World, Scene12World,
];

export type CamDrift = { x: number; y: number; z: number };

const Inner: React.FC<{ scene: number; local: number; drift?: CamDrift }> = ({ scene, local, drift }) => {
  const { camera, advance } = useThree();
  const cfg = CFGS[scene];
  const World = WORLDS[scene];
  const [warmHandle] = useState(() => delayRender("bucket warmup"));
  useEffect(() => {
    const id = setTimeout(() => {
      advance(performance.now());
      continueRender(warmHandle);
    }, 0);
    return () => clearTimeout(id);
  }, [advance, warmHandle]);

  const cam = camera as THREE.PerspectiveCamera;
  const dx = drift?.x ?? 0;
  const dy = drift?.y ?? 0;
  const dz = drift?.z ?? 0;
  cam.position.set(cfg.camPos[0] + dx, cfg.camPos[1] + dy, cfg.camPos[2] + dz);
  cam.lookAt(cfg.camLook[0] + dx * 0.5, cfg.camLook[1] + dy * 0.5, cfg.camLook[2]);
  cam.fov = cfg.fov;
  cam.updateProjectionMatrix();

  return (
    <group>
      <ambientLight intensity={cfg.amb * 1.3} color="#fff4e0" />
      <hemisphereLight args={["#cfe4ff", "#8a9a6a", 0.85]} />
      <directionalLight position={cfg.dirPos} color={cfg.dirColor} intensity={cfg.dirInt * 1.3} />
      <World local={local} cfg={cfg} />
    </group>
  );
};

/** Dunia 3D untuk satu adegan. Dipakai Video55 di bawah overlay karakter.
 *  `drift` = pergeseran kamera 3D per frame (dari Video55, smootherstep
 *  per scene): lateral ±0.35m, vertikal ±0.12m, dolly -0.5m di z. */
export const World3D: React.FC<{ scene: number; local: number; drift?: CamDrift }> = ({ scene, local, drift }) => (
  <AbsoluteFill>
    <ThreeCanvas
      width={1080}
      height={1920}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 46, near: 0.2, far: 400, position: [0, 3.4, 16] }}
    >
      <Inner scene={scene} local={local} drift={drift} />
    </ThreeCanvas>
  </AbsoluteFill>
);
