// world3d.tsx — Dunia 3D Nika Riot (#30, Video56).
// 2D cartoon bean-head di atas dunia 3D yang detail, vertikal 9:16.
// Dipakai Video56 (12 adegan, durasi 60 detik, 1800 frame, 30 fps).
//
// DUNIA KONSTANTINOPEL 532 (pola rework dunia v2 #26/#27/#28/#29):
// - TERRAIN: PlaneGeometry yang vertex-nya di-displace (terrainH:
//   rolling halus seeded amplitudo ~0.25 + bukit kota di belakang
//   (z<-9, naik sampai +2.2)). Pita kaki karakter didatarkan ke
//   ±0.05 supaya kaki DOM tetap terbaca menapak.
// - SKY DOME: sphere besar BackSide + gradient canvas; matahari =
//   1 BOLA 3D + glow plane di z berbeda (JANGAN Disc koplanar —
//   menimbulkan pola sinar kipas, pelajaran #29); awan = cluster
//   sphere 3D berlapis dengan bayangan.
// - FOG: fogNear 18, fogFar 70 (aerial perspective).
// - OBELISK THEODOSIUS (motif utama, dari anatomy/chariot-obelisk.html):
//   plinth 2 anak tangga + alas marmer relief + shaft meruncing
//   (silinder 4 sisi) + 3 pita hieroglif + pyramidion. Muncul S1,
//   S6, S12 (makin besar tiap muncul), S11 foto aslinya.
// - HIPPODROME: spina (dinding rendah memanjang) + obelisk +
//   Kolom Ular perunggu + lap-counter (3 telur + 2 lumba-lumba) +
//   tribun bertingkat (Blues biru kiri, Greens hijau kanan) +
//   kathisma (kotak kaisar, ungu + emas) + 2 gerbang batu.
// - HAGIA SOPHIA: gereja lama (S6, atap kayu terbakar) dan gereja
//   baru (S12, kubah besar + drum + semi-kubah, pagi emas).
// - ISTANA (S8): interior ungu + kolom marmer + jendela lengkung
//   ke pelabuhan (laut + 2 kapal) + obor.
// - TIANG GANTUNGAN (S3): perancah PATAH — balok miring + separuh
//   jatuh + tali menjuntai; gereja St. Laurence di latar (pintu
//   terbuka, cahaya hangat). JANGAN tampilkan orang tergantung.
// - CAHAYA: directional + ambient + hemisphere; S3 pagi dingin,
//   S6 malam api merah-oranye, S7 siang kathisma, S8 malam ungu
//   dingin, S10 gelap dingin membiru, S12 pagi emas hangat.
// - PARTIKEL (three.quarks, skill baru): satu BatchedRenderer per
//   scene — debu arena (prewarm, looping) + asap kebakaran (S6) +
//   bara api naik (S6) + debu emas (S12). Daun/puing jatuh = mesh
//   deterministik (bukan quarks, arah jatuh harus sama persis tiap
//   render).
// - FISIKA (react_three_rapier): TIDAK BERLAKU di video ini — tidak
//   ada rigid-body yang jatuh/bertumbukan/menggelinding; semua
//   gerakan (perancah patah, gerbang menutup, api, karakter) adalah
//   keyframe manual yang harus deterministik per frame untuk stills.
//   Tidak ada import rapier di file ini.
// - TWEAKPANE: tidak ada Pane di file ini (preview lokal saja,
//   nilai pas langsung jadi konstanta; tuning lewat iterasi still).
//
// Palet: BIRU Blues #1F4E9C lawan HIJAU Greens #1E7A46, aksen UNGU
// kekaisaran #6B2D8F. Siang cerah ramai (balapan) -> merah-oranye
// api (kebakaran) -> gelap dingin (jebakan) -> cahaya emas hangat
// (Hagia Sophia baru).
// JANGAN pakai prop kit GLB (folder public/bridge/ tidak ada, semua
// 404). Semua prop dibangun dari kode di sini.
// Kamera gliding 90%: dolly-in + pan kecil bermaksud per shot +
// drift kamera 3D (parallax) di sini. Gerakan dunia datang dari isi
// adegan (debu, bara, asap cerobong, bendera berkibar), bukan hanya
// dari kamera.
//
// Komposisi lokal (Video56) — TIDAK untuk diunggah ke repo tanpa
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

/** Pasir lintasan Hippodrome: cokelat hangat + bintik kerikil. */
const sandTex = () =>
  canvasTex("sand56", 256, 256, (g) => {
    g.fillStyle = "#c9a878";
    g.fillRect(0, 0, 256, 256);
    const r = rng(56);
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

/** Paving batu kota: abu hangat + bintik + garis nat. */
const stoneTex = () =>
  canvasTex("stone56", 256, 256, (g) => {
    g.fillStyle = "#b8ab90";
    g.fillRect(0, 0, 256, 256);
    const r = rng(57);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        g.fillStyle = r() < 0.5 ? "#c4b89e" : "#a89880";
        const off = row % 2 ? 32 : 0;
        g.fillRect(col * 64 + off - 32, row * 64 + 2, 60, 60);
      }
    }
    g.strokeStyle = "#8a7a62";
    g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) {
      g.beginPath();
      g.moveTo(0, i * 64);
      g.lineTo(256, i * 64);
      g.stroke();
    }
    for (let i = 0; i < 300; i++) {
      g.fillStyle = r() < 0.5 ? "#9a8a70" : "#d0c4a8";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
  });

/** Marmer putih: dasar terang + urat abu tipis. */
const marbleTex = () =>
  canvasTex("marble56", 256, 256, (g) => {
    g.fillStyle = "#e8e2d4";
    g.fillRect(0, 0, 256, 256);
    const r = rng(58);
    for (let i = 0; i < 14; i++) {
      g.strokeStyle = "#b8b0a0";
      g.lineWidth = 1.5;
      g.globalAlpha = 0.5;
      g.beginPath();
      let x = r() * 256;
      let y = 0;
      g.moveTo(x, y);
      while (y < 256) {
        x += (r() - 0.5) * 40;
        y += 20 + r() * 30;
        g.lineTo(x, y);
      }
      g.stroke();
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 200; i++) {
      g.fillStyle = r() < 0.5 ? "#d8d0c0" : "#f2ece0";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
  });

/** Tekstur dedaunan: bintik grayscale — dikalikan warna sphere
 *  supaya kanopi pohon tidak terbaca "kerucut polos". */
const leafTex = () =>
  canvasTex("leaf56", 128, 128, (g) => {
    g.fillStyle = "#cfcfcf";
    g.fillRect(0, 0, 128, 128);
    const r = rng(59);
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

/** Air (laut pelabuhan / Golden Horn): biru + garis arus. */
const waterTex = () =>
  canvasTex("water56", 256, 256, (g) => {
    g.fillStyle = "#2f6a8a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(60);
    for (let i = 0; i < 60; i++) {
      g.strokeStyle = r() < 0.5 ? "#6aa8c8" : "#1f4a6a";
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

const woodTex = () =>
  canvasTex("wood56", 256, 256, (g) => {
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

/** Halo matahari: gradien radial putih -> transparan. */
const glowTex = () =>
  canvasTex("glow56", 256, 256, (g) => {
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, "rgba(255,255,255,1)");
    gr.addColorStop(0.25, "rgba(255,255,255,0.85)");
    gr.addColorStop(0.5, "rgba(255,255,255,0.35)");
    gr.addColorStop(0.8, "rgba(255,255,255,0.08)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
  });

/** Plester dinding: hangat + bercak halus. */
const plasterTex = () =>
  canvasTex("plaster56", 256, 256, (g) => {
    g.fillStyle = "#d8c8a8";
    g.fillRect(0, 0, 256, 256);
    const r = rng(62);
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
  canvasTex("roof56", 256, 256, (g) => {
    g.fillStyle = "#8a3a2a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(63);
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

/** Gradien langit untuk sky dome (sphere). */
const skyDomeTex = (top: string, hor: string) =>
  canvasTex(`skydome56-${top}-${hor}`, 32, 512, (g) => {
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
/* Rolling halus (amplitudo maks ~0.25) + bukit kota di belakang      */
/* (z<-9, naik sampai +2.2, bergerigi). Pita kaki karakter            */
/* didatarkan: elips pusat (0,2), rx 7, rz 4.5 -> rolling tinggal     */
/* ±0.05 di sana, kaki DOM tetap menapak.                              */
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
    {/* MATAHARI: 1 bola 3D + bidang glow radial di belakangnya (z-1).
        TIDAK pakai Disc bertumpuk: Disc koplanar menimbulkan pola
        sinar kipas (pelajaran #29, terbukti 5 tes isolasi). */}
    <mesh position={[cfg.sunPos[0], cfg.sunPos[1], cfg.sunPos[2] - 1]} material={new THREE.MeshBasicMaterial({ map: glowTex(), transparent: true, depthWrite: false, fog: false, color: cfg.sunColor })}>
      <planeGeometry args={[cfg.sunR * 7, cfg.sunR * 7]} />
    </mesh>
    <SphBasic p={cfg.sunPos} s={[cfg.sunR * 0.75, cfg.sunR * 0.75, cfg.sunR * 0.75]} c="#fffbe8" />
  </group>
);

/** Awan cumulus berlapis (pola v55 polish): 10 gumpalan — alas datar
 *  membayang biru-abu, tengah putih, puncak kecil putih terang. */
const Cloud: React.FC<{ x: number; y: number; z: number; local: number; s?: number; seed?: number }> = ({ x, y, z, local, s = 1, seed }) => {
  const sd = seed ?? Math.round((x * 13 + y * 7 + z * 3) * 10);
  const puffs = useMemo(() => {
    const r = rng(sd);
    const speed = 0.006 + r() * 0.012;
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

/** Tanah Konstantinopel: paving batu kota + lintasan pasir
 *  Hippodrome (pita pasir di tengah, z -2..8) + laut di kejauhan
 *  (S8, di balik jendela istana — digambar di PalaceInterior). */
const CityGround: React.FC<{ local: number; track?: boolean }> = ({ local, track = false }) => {
  const sand = useMemo(() => {
    const t = sandTex();
    t.repeat.set(8, 4);
    return t;
  }, []);
  const stone = useMemo(() => {
    const t = stoneTex();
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
      <TerrainPlane w={140} d={30} cx={0} cz={2} hFn={terrainH} tex={stone} />
      {track && <TerrainPlane w={10} d={16} cx={0} cz={3} y={0.02} hFn={roadH} tex={sand} />}
      {void water}
      {void flow}
    </group>
  );
};

/** Cypress (pola v55 polish): BUKAN kerucut simetris — 3 lapis
 *  kerucut tumpang-tindih + offset + miring kecil + 2 tuft samping. */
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
        <Sph p={[-0.42, 2.6, 0.15]} s={[0.3, 0.42, 0.28]} c="#27594a" map={leafTex()} />
        <Sph p={[0.45, 3.1, -0.1]} s={[0.26, 0.36, 0.24]} c="#1e4d2a" map={leafTex()} />
      </group>
      {shadow && <GroundShadow rx={0.8} rz={0.6} op={0.26} />}
    </group>
  );
};

/** Semak zaitun berlapis (pola v55 polish): 7 gumpalan pipih —
 *  alas gelap, tengah hijau, puncak terang + 3 tuft tepi. */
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
      <Sph p={[-0.35, 0.3, 0.05]} s={[0.5, 0.36, 0.44]} c="#3a5a32" map={leafTex()} />
      <Sph p={[0.35, 0.3, -0.05]} s={[0.5, 0.36, 0.44]} c="#425f36" map={leafTex()} />
      <Sph p={[0, 0.28, 0.28]} s={[0.48, 0.34, 0.4]} c="#4a6a3a" map={leafTex()} />
      <Sph p={[-0.15, 0.55, 0]} s={[0.45, 0.34, 0.4]} c="#5a7a44" map={leafTex()} />
      <Sph p={[0.25, 0.52, 0.12]} s={[0.4, 0.32, 0.36]} c="#6a8a4a" map={leafTex()} />
      <group rotation={[0, 0, rustle]}>
        <Sph p={[0.05, 0.78, 0.08]} s={[0.36, 0.26, 0.32]} c="#8aa84a" map={leafTex()} />
      </group>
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

/** Deret pohon di horizon (z -13..-15), di depan bukit kota. */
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

/** Bukit berlapis (pola v55 polish): 3 ridge bertumpuk — jauh pucat
 *  kebiruan, tengah hijau sedang, dekat gelap + cypress kecil. */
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
      {ridges.far.map((b, i) => (
        <Sph key={`f${i}`} p={[b.dx, b.dy, -0.5]} s={[b.rx, b.ry, 0.9]} c="#7a9a8a" />
      ))}
      {ridges.mid.map((b, i) => (
        <Sph key={`m${i}`} p={[b.dx, b.dy, 0]} s={[b.rx, b.ry, 1.0]} c="#4a6a3a" map={leafTex()} />
      ))}
      {ridges.near.map((b, i) => (
        <Sph key={`n${i}`} p={[b.dx, b.dy, 0.5]} s={[b.rx, b.ry, 1.0]} c="#2f4a2a" map={leafTex()} />
      ))}
      {ridges.trees.map((tx, i) => (
        <Cypress key={`t${i}`} x={tx} z={0.6} s={0.32} gy={0.35} shadow={false} local={local} />
      ))}
    </group>
  );
};

/** Obor (S8, S3): tiang + api berkedip (dua sphere oranye). */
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

/** Api kebakaran (S6): 3 kerucut api berlapis yang berkedip +
 *  bara di dasar. `s` = skala api. */
const Flame: React.FC<{ x: number; z: number; local: number; s?: number; gy?: number }> = ({ x, z, local, s = 1, gy }) => {
  const f1 = 0.9 + 0.18 * Math.sin(local * 0.35) * Math.sin(local * 0.11 + 1);
  const f2 = 0.9 + 0.18 * Math.sin(local * 0.31 + 2) * Math.sin(local * 0.13);
  return (
    <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
      {/* 3 lidah api BERGESER ke samping (bukan bersarang): semua warna terlihat.
          Dulu kerucut oranye/kuning tersembunyi di dalam kerucut merah. */}
      <Cone p={[-0.16, 0.7, -0.05]} s={[0.5, 1.5 * f1, 0.5]} c="#e84a1a" seg={10} />
      <Cone p={[0.18, 0.55, 0.05]} s={[0.36, 1.05 * f2, 0.36]} c="#ff9a2a" seg={10} />
      <Cone p={[0, 0.42, 0.16]} s={[0.24, 0.7 * f1, 0.24]} c="#ffd94a" seg={8} />
      <Sph p={[0, 0.1, 0]} s={[0.55, 0.14, 0.45]} c="#3a2018" />
    </group>
  );
};

/** Bara api naik (S6): serpih oranye/merah yang NAIK + hanyut,
 *  deterministik dari `local` supaya still sama tiap render. */
const RisingEmbers: React.FC<{ local: number; n?: number }> = ({ local, n = 10 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const x = -6 + ((i * 1.9) % 12);
      const z = -7 + ((i * 2.7) % 9);
      const rise = ((local * 0.04 + i * 0.29) % 1) * 6;
      const drift = Math.sin(local * 0.07 + i * 1.7) * 0.6;
      const twinkle = 0.7 + 0.3 * Math.sin(local * 0.2 + i * 2.1);
      return <SphBasic key={i} p={[x + drift, 0.5 + rise, z]} s={[0.09 * twinkle, 0.09 * twinkle, 0.09 * twinkle]} c={i % 3 === 0 ? "#ff6a1a" : i % 3 === 1 ? "#ffb02a" : "#e84a1a"} op={0.95} />;
    })}
  </group>
);

/** Puing/debu jatuh (S6): serpih gelap jatuh pelan + berkibar. */
const FallingDebris: React.FC<{ local: number; n?: number }> = ({ local, n = 8 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const x = -6 + ((i * 2.3) % 12);
      const z = -6 + ((i * 1.7) % 10);
      const fall = ((local * 0.05 + i * 0.31) % 1) * 7;
      const flutter = Math.sin(local * 0.09 + i * 1.7) * 0.5;
      const tumble = Math.sin(local * 0.06 + i * 2.3) * 0.7;
      return <SphBasic key={i} p={[x + flutter, 7 - fall, z]} s={[0.14, 0.03, 0.08]} c={i % 3 === 0 ? "#3a2a1a" : i % 3 === 1 ? "#8a6a3a" : "#5a4a2a"} r={[tumble, i * 0.8, flutter * 0.8]} op={0.95} />;
    })}
  </group>
);

/* ------------------------------------------------------------------ */
/* Partikel three.quarks — debu arena + asap kebakaran + bara + debu   */
/* emas. Satu BatchedRenderer per scene; prewarm: true + looping      */
/* supaya partikel sudah tampil sejak frame pertama still. Update      */
/* tiap frame via useFrame dengan delta dijaga maks 1/30. Partikel =   */
/* lapisan tambahan, BUKAN pengganti 3 lapis per shot.                 */
/* ------------------------------------------------------------------ */

const DustParticles: React.FC<{ smoke?: boolean; dense?: boolean; golden?: boolean; fire?: boolean }> = ({ smoke = false, dense = false, golden = false, fire = false }) => {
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
        : fire
          ? new ConstantColor(new Vector4(0.95, 0.45, 0.12, 0.7))
          : new ConstantColor(new Vector4(0.88, 0.75, 0.45, 0.55)),
      worldSpace: true,
      emissionOverTime: new ConstantValue(dense ? 26 : golden ? 18 : 12),
      shape: new SphereEmitter({ radius: golden ? 1.2 : 3 }),
      material: new ParticleMeshStandardMaterial({ color: golden ? 0xffd94a : fire ? 0xff7a2a : 0xe0c080, transparent: true, opacity: golden ? 0.8 : 0.55 }),
    });
    dust.emitter.position.set(0, golden ? 3.5 : fire ? 1.0 : 1.2, golden ? -3 : -2);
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
      puff.emitter.position.set(-2, 2.2, -8);
      b.addSystem(puff);
    }
    return b;
  }, [smoke, dense, golden, fire]);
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

/** Foreground organik Konstantinopel (PENGGANTI Parapet): cypress
 *  kecil, semak, batu — di tepi frame (x ±1.7..2.3, z 5.2), JAUH
 *  dari kaki karakter DOM (pelajaran #28). */
const CityForeground: React.FC<{ local: number }> = ({ local }) => (
  <group>
    <Cypress local={local} x={-2.1} z={5.3} s={0.42} />
    <Bush local={local} x={-1.7} z={4.9} s={0.55} />
    <Rock x={0.5} z={5.4} s={0.7} />
    <Bush local={local} x={1.8} z={4.9} s={0.55} />
    <Cypress local={local} x={2.3} z={5.2} s={0.4} />
    {void local}
  </group>
);

/* ------------------------------------------------------------------ */
/* Prop Konstantinopel 532 (dari anatomy/chariot-obelisk.html).        */
/* ------------------------------------------------------------------ */

/** OBELISK THEODOSIUS (motif utama, 25,6 m): 2 anak tangga plinth +
 *  alas marmer + panel relief + shaft meruncing (silinder 4 sisi) +
 *  3 pita hieroglif + pyramidion. `s` = skala. */
const Obelisk: React.FC<{ x: number; z: number; s?: number; gy?: number }> = ({ x, z, s = 1, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    {/* 2 anak tangga plinth */}
    <B p={[0, 0.12, 0]} s={[1.9, 0.24, 1.9]} c="#8a7a6a" map={stoneTex()} />
    <B p={[0, 0.34, 0]} s={[1.6, 0.2, 1.6]} c="#9a8a7a" map={stoneTex()} />
    {/* alas marmer + panel relief (depan) */}
    <B p={[0, 0.95, 0]} s={[1.15, 1.0, 1.15]} c="#e8e2d4" map={marbleTex()} />
    <B p={[0, 0.95, 0.6]} s={[0.8, 0.6, 0.06]} c="#c9b896" />
    <B p={[0, 0.95, 0.63]} s={[0.6, 0.4, 0.03]} c="#8a6a42" />
    {/* shaft meruncing: silinder 4 sisi (alas 0.62 -> puncak 0.42) */}
    <Cyl p={[0, 3.1, 0]} s={[0.42, 0.62, 3.4, 0]} c="#d8c8a8" map={marbleTex()} seg={4} r={[0, Math.PI / 4, 0]} />
    {/* 3 pita hieroglif: garis gelap melingkar di shaft */}
    <Cyl p={[0, 2.2, 0]} s={[0.56, 0.58, 0.1, 0]} c="#8a6a42" seg={4} r={[0, Math.PI / 4, 0]} />
    <Cyl p={[0, 3.1, 0]} s={[0.52, 0.54, 0.1, 0]} c="#8a6a42" seg={4} r={[0, Math.PI / 4, 0]} />
    <Cyl p={[0, 4.0, 0]} s={[0.48, 0.5, 0.1, 0]} c="#8a6a42" seg={4} r={[0, Math.PI / 4, 0]} />
    {/* pyramidion (puncak piramida, perunggu keemasan) */}
    <Cone p={[0, 5.05, 0]} s={[0.42, 0.7, 0.42]} c="#d9a441" seg={4} r={[0, Math.PI / 4, 0]} />
    <GroundShadow rx={1.2} rz={1.0} op={0.3} />
  </group>
);

/** KOLOM ULAR (Serpent Column): kolom perunggu berpilin + 3 kepala
 *  ular di puncak. Di spina, di depan obelisk. */
const SerpentColumn: React.FC<{ x: number; z: number; s?: number; gy?: number }> = ({ x, z, s = 1, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <B p={[0, 0.15, 0]} s={[0.9, 0.3, 0.9]} c="#8a7a6a" map={stoneTex()} />
    {/* badan berpilin: 5 torus bertumpuk, offset bergantian */}
    {[0, 1, 2, 3, 4].map((k) => (
      <Torus key={k} p={[(k % 2 ? 0.06 : -0.06), 0.6 + k * 0.42, 0]} s={[0.22, 0.09, 8, 14]} c="#7a6a3a" r={[Math.PI / 2, 0, 0]} />
    ))}
    <Cyl p={[0, 1.45, 0]} s={[0.14, 0.18, 2.1, 0]} c="#8a7a42" seg={8} />
    {/* 3 kepala ular di puncak */}
    <Sph p={[-0.18, 2.6, 0.1]} s={[0.14, 0.12, 0.2]} c="#7a6a3a" />
    <Sph p={[0.18, 2.6, 0.1]} s={[0.14, 0.12, 0.2]} c="#7a6a3a" />
    <Sph p={[0, 2.65, -0.12]} s={[0.14, 0.12, 0.2]} c="#8a7a42" />
    <GroundShadow rx={0.7} rz={0.6} op={0.26} />
  </group>
);

/** SPINA Hippodrome: dinding rendah memanjang (sumbu z) + obelisk +
 *  Kolom Ular + lap-counter (3 telur + 2 lumba-lumba). */
const Spina: React.FC<{ local: number; obeliskS?: number }> = ({ local, obeliskS = 1 }) => (
  <group>
    {/* dinding spina: panjang z -9..1, lebar 1.2 */}
    <B p={[0, 0.5, -4]} s={[1.2, 1.0, 10]} c="#c9b896" map={marbleTex()} />
    <B p={[0, 1.05, -4]} s={[1.4, 0.12, 10.2]} c="#8a7a5a" />
    {/* lap-counter: 3 telur di atas spina dekat (z -1) */}
    <Sph p={[-0.25, 1.3, -1]} s={[0.16, 0.22, 0.16]} c="#e8e2d4" />
    <Sph p={[0.05, 1.3, -1]} s={[0.16, 0.22, 0.16]} c="#d9a441" />
    <Sph p={[0.32, 1.3, -1]} s={[0.16, 0.22, 0.16]} c="#e8e2d4" />
    {/* 2 lumba-lumba (kerucut kecil melengkung) di z -2 */}
    <Cone p={[-0.25, 1.3, -2]} s={[0.14, 0.4, 0.14]} c="#2f6a8a" seg={8} r={[0, 0, 0.5]} />
    <Cone p={[0.25, 1.3, -2]} s={[0.14, 0.4, 0.14]} c="#2f6a8a" seg={8} r={[0, 0, -0.5]} />
    <Obelisk x={0} z={-5.5} s={obeliskS} />
    <SerpentColumn x={0} z={-2.8} s={0.9} />
    {void local}
  </group>
);

/** Tribun Hippodrome: 3 tingkat tempat duduk bertingkat + kerumunan
 *  (bola-bola kecil warna faksi). `side`: -1 kiri (Blues), +1 kanan
 *  (Greens). */
const Stands: React.FC<{ side: -1 | 1; local: number }> = ({ side, local }) => {
  const color = side === -1 ? "#1f4e9c" : "#1e7a46";
  const crowd = useMemo(() => {
    const r = rng(side === -1 ? 91 : 92);
    return Array.from({ length: 18 }, (_, i) => ({
      x: side * (3.4 + (i % 3) * 0.55) + (r() - 0.5) * 0.3,
      y: 1.5 + Math.floor(i / 3) * 0.55,
      z: -8 + (i % 6) * 1.0 + (r() - 0.5) * 0.5,
      c: r() < 0.85 ? color : "#e8dcc8",
      s: 0.11 + r() * 0.08,
    }));
  }, [side, color]);
  const cheer = Math.sin(local * 0.12) * 0.06;
  return (
    <group>
      {/* 3 tingkat */}
      <B p={[side * 4.2, 0.5, -3.5]} s={[2.2, 1.0, 11]} c="#b8a888" map={stoneTex()} />
      <B p={[side * 4.9, 1.2, -3.5]} s={[2.0, 1.0, 11]} c="#a89880" map={stoneTex()} />
      <B p={[side * 5.6, 1.9, -3.5]} s={[1.8, 1.0, 11]} c="#9a8a70" map={stoneTex()} />
      {/* atap tribun: kanopi bergaris faksi */}
      <B p={[side * 4.9, 3.1, -3.5]} s={[4.6, 0.18, 11.4]} c={color} />
      <B p={[side * 4.9, 3.28, -3.5]} s={[4.6, 0.1, 11.4]} c="#f5f2ea" />
      {/* kerumunan: kepala kecil + bahu LEBAR DATAR (bukan bola).
          FIX #30: dot lama terbaca seperti bola/telur — dot diperkecil
          (0.11-0.19, bukan 0.16-0.22), ukuran lebih bervariasi, bahu
          lebih lebar dan datar, putih lebih sedikit (15%, bukan 25%). */}
      {crowd.map((c, i) => (
        <group key={i} position={[c.x, c.y + (i % 2 === 0 ? cheer : -cheer), c.z]}>
          <Sph p={[0, 0.24, 0]} s={[c.s, c.s, c.s]} c="#ffe2c2" />
          <Sph p={[0, 0, 0]} s={[c.s * 1.7, c.s * 0.65, c.s * 1.2]} c={c.c} />
        </group>
      ))}
    </group>
  );
};

/** KATHISMA (kotak kaisar): podium marmer + kanopi ungu + tirai
 *  emas + singgasana kecil. Di sisi kanan tribun (x 4.2, z -4). */
const Kathisma: React.FC<{ local: number; x?: number; z?: number; s?: number }> = ({ local, x = 3.0, z = -4, s = 1 }) => {
  const drape = Math.sin(local * 0.08) * 0.04;
  return (
    <group position={[x, terrainH(x, z), z]} scale={[s, s, s]}>
      <B p={[0, 0.4, 0]} s={[2.6, 0.8, 2.2]} c="#c9b896" map={marbleTex()} />
      <B p={[0, 1.0, 0]} s={[2.2, 0.4, 1.8]} c="#8a7a5a" />
      {/* 2 kolom + kanopi ungu */}
      <Cyl p={[-1.0, 2.2, 0.7]} s={[0.14, 0.18, 2.4, 0]} c="#e8e2d4" map={marbleTex()} seg={10} />
      <Cyl p={[1.0, 2.2, 0.7]} s={[0.14, 0.18, 2.4, 0]} c="#e8e2d4" map={marbleTex()} seg={10} />
      <B p={[0, 3.5, 0.4]} s={[2.8, 0.16, 1.6]} c="#6b2d8f" />
      <B p={[0, 3.0, 0.9]} s={[2.6, 0.9, 0.08]} c="#6b2d8f" />
      <B p={[0, 3.0, 0.9]} s={[2.6, 0.12, 0.1]} c="#d9a441" />
      {/* tirai ungu berkibar pelan */}
      <B p={[-1.15, 2.2, 0.9]} s={[0.3, 1.6, 0.06]} c="#6b2d8f" r={[0, 0, drape]} />
      <B p={[1.15, 2.2, 0.9]} s={[0.3, 1.6, 0.06]} c="#6b2d8f" r={[0, 0, -drape]} />
      {/* singgasana emas kecil */}
      <B p={[0, 1.5, -0.2]} s={[0.9, 0.7, 0.5]} c="#d9a441" />
      <B p={[0, 2.0, -0.45]} s={[0.9, 0.7, 0.12]} c="#d9a441" />
      <B p={[0, 1.5, 0.05]} s={[0.7, 0.1, 0.4]} c="#6b2d8f" />
      <GroundShadow rx={1.8} rz={1.4} op={0.28} />
    </group>
  );
};

/** Gerbang batu Hippodrome: 2 menara + lengkung + 2 daun pintu kayu
 *  yang MENUTUP (gateClose 0..1, S9/S10). */
const HippodromeGate: React.FC<{ x: number; z: number; s?: number; gateClose?: number; gy?: number }> = ({ x, z, s = 1, gateClose = 0, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <B p={[-1.6, 1.2, 0]} s={[1.0, 2.4, 1.2]} c="#9a8a6a" map={stoneTex()} />
    <B p={[1.6, 1.2, 0]} s={[1.0, 2.4, 1.2]} c="#9a8a6a" map={stoneTex()} />
    <B p={[0, 2.6, 0]} s={[4.2, 0.7, 1.2]} c="#8a7a5a" map={stoneTex()} />
    <B p={[0, 3.05, 0]} s={[4.4, 0.18, 1.3]} c="#7a6a52" />
    {/* 2 daun pintu: terbuka = bergeser ke samping (terbuka 1.0),
        tertutup = rapat di tengah */}
    <group position={[-(1 - gateClose) * 0.85, 0, 0]}>
      <B p={[-0.55, 1.05, 0.1]} s={[1.05, 2.1, 0.14]} c="#5a3a20" map={woodTex()} />
    </group>
    <group position={[(1 - gateClose) * 0.85, 0, 0]}>
      <B p={[0.55, 1.05, 0.1]} s={[1.05, 2.1, 0.14]} c="#5a3a20" map={woodTex()} />
    </group>
    <B p={[0, 1.4, 0.2]} s={[2.0, 0.14, 0.06]} c="#2a2018" />
    <B p={[0, 0.7, 0.2]} s={[2.0, 0.14, 0.06]} c="#2a2018" />
    {/* bendera kekaisaran ungu kecil di atas gerbang */}
    <Cyl p={[0, 3.8, 0]} s={[0.05, 0.06, 1.0, 0]} c="#4a3220" seg={6} />
    <B p={[0.4, 4.1, 0]} s={[0.75, 0.45, 0.03]} c="#6b2d8f" />
    <GroundShadow rx={2.4} rz={1.2} op={0.26} />
  </group>
);

/** TIANG GANTUNGAN PATAH (S3): 2 tiang + balok atas yang PATAH —
 *  separuh kiri miring jatuh, separuh kanan jatuh ke tanah; tali
 *  menjuntai dari sisa balok. JANGAN tampilkan orang tergantung —
 *  dua pria selamat ada di DOM (duduk di tanah). */
const BrokenGallows: React.FC<{ x: number; z: number; s?: number; local: number; gy?: number }> = ({ x, z, s = 1, local, gy }) => {
  const ropeSway = sway(local, 0.05, 0.07);
  return (
    <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
      <B p={[-1.1, 1.5, 0]} s={[0.22, 3.0, 0.22]} c="#5a3a20" map={woodTex()} />
      <B p={[1.1, 1.5, 0]} s={[0.22, 3.0, 0.22]} c="#5a3a20" map={woodTex()} />
      {/* separuh balok kiri: patah, miring 28 derajat, ujung patah kasar */}
      <B p={[-0.55, 2.85, 0]} s={[1.2, 0.2, 0.2]} c="#6a4a2a" map={woodTex()} r={[0, 0, -0.5]} />
      {/* separuh balok kanan: jatuh ke tanah */}
      <B p={[0.9, 0.15, 0.6]} s={[1.3, 0.2, 0.2]} c="#6a4a2a" map={woodTex()} r={[0, 0.5, 0.12]} />
      {/* tali menjuntai dari ujung patah (tanpa jerat orang) */}
      <Cyl p={[-0.1 + ropeSway, 2.3, 0]} s={[0.03, 0.03, 1.0, 0]} c="#c9b896" seg={6} />
      <Torus p={[-0.1 + ropeSway, 1.75, 0]} s={[0.14, 0.03, 6, 12]} c="#c9b896" r={[0, 0, 0]} />
      {/* puing kayu di tanah */}
      <B p={[0.5, 0.08, -0.5]} s={[0.5, 0.12, 0.16]} c="#7a5230" r={[0, 0.7, 0]} />
      <GroundShadow rx={1.5} rz={1.0} op={0.26} />
    </group>
  );
};

/** Gereja St. Laurence (S3, latar): dinding batu + pintu lengkung
 *  TERBUKA dengan cahaya hangat dari dalam + salib kecil. */
const ChurchDoor: React.FC<{ x: number; z: number; s?: number; gy?: number }> = ({ x, z, s = 1, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <B p={[0, 1.4, 0]} s={[3.4, 2.8, 1.2]} c="#b8a888" map={stoneTex()} />
    <B p={[0, 3.0, 0]} s={[3.6, 0.3, 1.3]} c="#8a7a5a" />
    <Cone p={[0, 3.6, 0]} s={[2.0, 1.0, 2.0]} c="#a84a2a" map={roofTex()} seg={4} r={[0, Math.PI / 4, 0]} />
    {/* pintu terbuka: cahaya hangat + 2 daun pintu terbuka ke luar.
        FIX #30: panel kuning sempat terkubur DI DALAM dinding (depan
        dinding z=0,6, panel hanya sampai z=0,59) sehingga tidak pernah
        terlihat — dipindah ke z=0,66 supaya menonjol dari dinding. */}
    <B p={[0, 0.9, 0.66]} s={[1.0, 1.8, 0.08]} c="#ffd94a" />
    <B p={[-0.65, 0.9, 0.7]} s={[0.3, 1.8, 0.06]} c="#5a3a20" map={woodTex()} r={[0, -0.6, 0]} />
    <B p={[0.65, 0.9, 0.7]} s={[0.3, 1.8, 0.06]} c="#5a3a20" map={woodTex()} r={[0, 0.6, 0]} />
    <Cyl p={[0, 3.9, 0.6]} s={[0.04, 0.04, 0.8, 0]} c="#d9a441" seg={6} />
    <B p={[0, 4.15, 0.6]} s={[0.5, 0.08, 0.08]} c="#d9a441" />
    <Window2 p={[-1.2, 1.6, 0.62]} lit />
    <Window2 p={[1.2, 1.6, 0.62]} lit />
    <GroundShadow rx={2.0} rz={1.2} op={0.26} />
  </group>
);

/** HAGIA SOPHIA LAMA (S6, terbakar): basilika batu + atap kayu +
 *  kubah kecil + api di atap + asap. */
const OldChurch: React.FC<{ x: number; z: number; s?: number; local: number; gy?: number }> = ({ x, z, s = 1, local, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <B p={[0, 0.4, 0]} s={[4.4, 0.8, 3.2]} c="#7a6a52" />
    <B p={[0, 1.8, 0]} s={[3.6, 2.8, 2.8]} c="#c9b896" map={stoneTex()} />
    {/* atap kayu (terbakar: gelap + api di atasnya) */}
    <Cone p={[0, 3.9, 0]} s={[2.6, 1.4, 2.6]} c="#5a2a1a" seg={4} r={[0, Math.PI / 4, 0]} />
    {/* drum kubah HALUS tanpa tekstur batu — FIX #30: stoneTex di
        drum membuat kubah terbaca seperti keranjang anyaman. */}
    <Cyl p={[0, 4.6, 0]} s={[0.9, 1.1, 0.8, 0]} c="#8a7a6a" seg={10} />
    <Sph p={[0, 5.15, 0]} s={[0.95, 0.55, 0.95]} c="#8a7a6a" />
    <Window2 p={[-1.0, 1.8, 1.42]} lit />
    <Window2 p={[0, 1.8, 1.42]} lit />
    <Window2 p={[1.0, 1.8, 1.42]} lit />
    <B p={[0, 0.9, 1.42]} s={[0.9, 1.8, 0.1]} c="#4a3220" map={woodTex()} />
    {/* api di atap + di samping */}
    <Flame x={-1.2} z={0.8} local={local} s={1.1} gy={3.6} />
    <Flame x={0.9} z={0.6} local={local + 5} s={0.9} gy={3.4} />
    <Flame x={2.2} z={1.2} local={local + 9} s={0.7} gy={0} />
    <GroundShadow rx={2.6} rz={2.0} op={0.28} />
  </group>
);

/** HAGIA SOPHIA BARU (S12, pagi emas): drum + kubah besar +
 *  2 semi-kubah + jendela lengkung menyala emas + buttress.
 *  TANPA menara (tahun 537 belum ada menara). */
const NewHagiaSophia: React.FC<{ x: number; z: number; s?: number; local: number; gy?: number }> = ({ x, z, s = 1, local, gy }) => {
  const glow = 0.9 + 0.1 * Math.sin(local * 0.05);
  return (
    <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
      <B p={[0, 0.3, 0]} s={[7.0, 0.6, 5.6]} c="#8a7a6a" map={stoneTex()} />
      {/* badan utama */}
      <B p={[0, 1.8, 0]} s={[5.4, 3.0, 4.4]} c="#d8c8a8" map={marbleTex()} />
      {/* 2 semi-kubah di sisi */}
      <Sph p={[-2.6, 3.0, 0]} s={[1.3, 0.8, 1.6]} c="#c9b896" map={marbleTex()} />
      <Sph p={[2.6, 3.0, 0]} s={[1.3, 0.8, 1.6]} c="#c9b896" map={marbleTex()} />
      {/* drum + kubah besar */}
      <Cyl p={[0, 3.8, 0]} s={[1.9, 2.1, 1.2, 0]} c="#e8e2d4" map={marbleTex()} seg={16} />
      <Sph p={[0, 4.4, 0]} s={[2.1, 1.3, 2.1]} c="#e8d8b8" map={marbleTex()} />
      {/* jendela drum menyala emas (cahaya pagi) */}
      {[-1.2, -0.4, 0.4, 1.2].map((dx, i) => (
        <B key={i} p={[dx, 3.8, 2.05]} s={[0.35, 0.7, 0.06]} c="#ffd94a" op={glow} />
      ))}
      {/* salib emas di puncak kubah */}
      <Cyl p={[0, 6.0, 0]} s={[0.05, 0.05, 0.9, 0]} c="#d9a441" seg={6} />
      <B p={[0, 6.25, 0]} s={[0.6, 0.09, 0.09]} c="#d9a441" />
      {/* jendela lengkung badan + pintu besar */}
      <Window2 p={[-1.6, 1.8, 2.22]} lit />
      <Window2 p={[1.6, 1.8, 2.22]} lit />
      <B p={[0, 1.1, 2.22]} s={[1.2, 2.2, 0.1]} c="#4a3220" map={woodTex()} />
      <B p={[0, 2.3, 2.24]} s={[1.5, 0.3, 0.1]} c="#d9a441" />
      {/* buttress */}
      <B p={[-3.0, 1.2, 1.2]} s={[0.6, 2.4, 0.8]} c="#b8a888" map={stoneTex()} />
      <B p={[3.0, 1.2, 1.2]} s={[0.6, 2.4, 0.8]} c="#b8a888" map={stoneTex()} />
      <B p={[-3.0, 1.2, -1.2]} s={[0.6, 2.4, 0.8]} c="#b8a888" map={stoneTex()} />
      <B p={[3.0, 1.2, -1.2]} s={[0.6, 2.4, 0.8]} c="#b8a888" map={stoneTex()} />
      <GroundShadow rx={4.0} rz={3.0} op={0.28} />
    </group>
  );
};

/** Interior istana (S8): dinding ungu + lantai marmer + 2 kolom +
 *  jendela lengkung ke pelabuhan (laut + 2 kapal) + pintu besar
 *  (yang dihalangi Theodora di DOM). */
const PalaceInterior: React.FC<{ local: number }> = ({ local }) => {
  const bob = Math.sin(local * 0.03) * 0.05;
  return (
    <group>
      {/* lantai marmer */}
      <B p={[0, -0.05, 0]} s={[12, 0.1, 12]} c="#e8e2d4" map={marbleTex()} />
      {/* dinding belakang ungu */}
      <B p={[0, 3.5, -7]} s={[12, 7, 0.8]} c="#4a2a6a" />
      <B p={[0, 0.4, -6.55]} s={[12, 0.8, 0.2]} c="#6b2d8f" />
      <B p={[0, 6.6, -6.55]} s={[12, 0.5, 0.2]} c="#d9a441" />
      {/* 2 kolom marmer */}
      <Cyl p={[-3.4, 3.0, -5.5]} s={[0.3, 0.36, 6.0, 0]} c="#e8e2d4" map={marbleTex()} seg={12} />
      <Cyl p={[3.4, 3.0, -5.5]} s={[0.3, 0.36, 6.0, 0]} c="#e8e2d4" map={marbleTex()} seg={12} />
      {/* jendela lengkung ke pelabuhan (kiri): langit + laut + kapal */}
      <B p={[-2.6, 3.2, -6.5]} s={[2.6, 3.6, 0.1]} c="#2a2018" />
      <B p={[-2.6, 3.2, -6.44]} s={[2.3, 3.3, 0.06]} c="#7ab8d8" />
      <B p={[-2.6, 2.2, -6.4]} s={[2.3, 1.3, 0.06]} c="#2f6a8a" />
      {/* kapal 1: lambung + tiang + layar */}
      <group position={[-3.0, 2.5 + bob, -6.36]}>
        <B p={[0, 0, 0]} s={[0.9, 0.28, 0.05]} c="#5a3a20" />
        <Cyl p={[0, 0.5, 0]} s={[0.03, 0.03, 0.9, 0]} c="#4a3220" seg={6} />
        <B p={[0.18, 0.55, 0]} s={[0.5, 0.6, 0.03]} c="#f5f2ea" />
      </group>
      {/* kapal 2, lebih jauh */}
      <group position={[-1.9, 2.4, -6.36]}>
        <B p={[0, 0, 0]} s={[0.7, 0.22, 0.05]} c="#4a3220" />
        <Cyl p={[0, 0.4, 0]} s={[0.03, 0.03, 0.7, 0]} c="#4a3220" seg={6} />
        <B p={[0.14, 0.45, 0]} s={[0.4, 0.45, 0.03]} c="#e8dcc8" />
      </group>
      {/* pintu besar (kanan, dihalangi Theodora di DOM) */}
      <B p={[2.8, 2.2, -6.5]} s={[2.4, 4.4, 0.1]} c="#2a2018" />
      <B p={[2.8, 2.2, -6.44]} s={[2.1, 4.1, 0.06]} c="#4a3220" map={woodTex()} />
      <B p={[2.8, 2.2, -6.38]} s={[0.08, 4.1, 0.04]} c="#d9a441" />
      {/* karpet ungu memanjang ke arah kamera */}
      <B p={[0, 0.02, -1.5]} s={[3.2, 0.06, 9.0]} c="#6b2d8f" />
      <B p={[0, 0.05, -1.5]} s={[2.6, 0.06, 8.4]} c="#5a2480" />
      <B p={[0, 0.08, -1.5]} s={[2.6, 0.04, 0.3]} c="#d9a441" />
    </group>
  );
};

/** Rumah kota Konstantinopel (pola v55 TownHouse): dinding plester
 *  hangat + fondasi batu + atap genteng BERLAPIS + jendela berdaun
 *  + asap cerobong 4 puff. */
const TownHouse: React.FC<{ x: number; z: number; s?: number; local: number; lit?: boolean; rot?: number; brick?: string }> = ({ x, z, s = 1, local, lit = false, rot = 0, brick = "#c9a06a" }) => {
  return (
    <group position={[x, terrainH(x, z), z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 0, 0]} s={[2.4, 0.5, 2.0]} c="#7a6a52" />
      <B p={[0, 0.18, 0]} s={[2.3, 0.36, 1.9]} c="#8a7a6a" />
      <B p={[0, 0.9, 0]} s={[2.2, 1.8, 1.8]} c={brick} map={plasterTex()} />
      <B p={[0, 1.82, 0]} s={[2.5, 0.08, 2.1]} c="#6a4a32" />
      <Cone p={[0, 2.4, 0]} s={[1.8, 1.2, 1.8]} c="#a84a2a" map={roofTex()} r={[0, Math.PI / 4, 0]} seg={4} />
      <Cone p={[0, 2.0, 0]} s={[1.56, 0.16, 1.56]} c="#7a3222" r={[0, Math.PI / 4, 0]} seg={4} />
      <Cone p={[0, 2.35, 0]} s={[1.03, 0.16, 1.03]} c="#b85a34" r={[0, Math.PI / 4, 0]} seg={4} />
      <Cone p={[0, 2.7, 0]} s={[0.51, 0.16, 0.51]} c="#7a3222" r={[0, Math.PI / 4, 0]} seg={4} />
      <B p={[0, 2.98, 0]} s={[0.08, 0.06, 2.4]} c="#5a2a1a" r={[0, Math.PI / 4, 0]} />
      <B p={[0.6, 2.7, 0.2]} s={[0.25, 0.8, 0.25]} c="#8a7a6a" />
      <Cyl p={[0.6, 3.18, 0.2]} s={[0.12, 0.16, 0.25, 0]} c="#5a4a3a" seg={8} />
      {[0, 1, 2, 3].map((k) => {
        const t = ((local + k * 23) % 92) / 92;
        return <SphBasic key={k} p={[0.6 + t * 0.45, 3.4 + t * 1.5, 0.2]} s={[0.16 + t * 0.2, 0.16 + t * 0.2, 0.16 + t * 0.2]} c="#ffffff" op={0.42 * (1 - t)} />;
      })}
      <Window2 p={[-0.55, 0.9, 0.92]} lit={lit} />
      <Window2 p={[0.55, 0.9, 0.92]} lit={lit} />
      <B p={[-0.88, 0.9, 0.92]} s={[0.16, 0.55, 0.03]} c="#2a4a2a" />
      <B p={[-0.22, 0.9, 0.92]} s={[0.16, 0.55, 0.03]} c="#2a4a2a" />
      <B p={[0.22, 0.9, 0.92]} s={[0.16, 0.55, 0.03]} c="#2a4a2a" />
      <B p={[0.88, 0.9, 0.92]} s={[0.16, 0.55, 0.03]} c="#2a4a2a" />
      <B p={[0, 0.65, 0.9]} s={[0.62, 1.42, 0.04]} c="#2a2018" />
      <B p={[0, 0.65, 0.93]} s={[0.5, 1.3, 0.06]} c="#4a3220" />
      <B p={[0, 1.42, 0.95]} s={[0.8, 0.12, 0.06]} c="#8a7a6a" />
      <B p={[0.18, 0.65, 0.97]} s={[0.06, 0.06, 0.03]} c="#d9a441" />
      <B p={[0, 0.14, 1.2]} s={[0.9, 0.28, 0.3]} c="#9a8a6a" />
      <GroundShadow rx={1.6} rz={1.4} op={0.26} />
    </group>
  );
};

/** Bendera di tiang: Blues = biru, Greens = hijau, kekaisaran = ungu.
 *  Berkibar berlawanan arah per faksi. */
const FlagPole: React.FC<{ x: number; z: number; s?: number; color: string; local: number; gy?: number }> = ({ x, z, s = 1, color, local, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <Cyl p={[0, 1.6, 0]} s={[0.06, 0.08, 3.2, 0]} c="#4a3220" seg={8} />
    <group position={[0.55, 2.6, 0]} rotation={[0, 0, Math.sin(local * 0.12) * 0.05]}>
      <B p={[0, 0, 0]} s={[1.0, 0.65, 0.03]} c={color} />
      <B p={[0, 0, 0.02]} s={[1.0, 0.13, 0.02]} c="#f5f2ea" />
      <B p={[-0.28, 0, 0.02]} s={[0.13, 0.65, 0.02]} c="#f5f2ea" />
    </group>
    <GroundShadow rx={0.5} rz={0.4} op={0.24} />
  </group>
);

const CFGS: Cfg[] = [
  // S1 hook: pagi cerah Hippodrome, siang balapan
  { skyTop: "#2f6fb8", skyHor: "#f2d8a0", fog: "#a8c8a0", sunPos: [-7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S2 dua faksi: sama, sedikit lebih hangat
  { skyTop: "#2f6fb8", skyHor: "#f2d8a0", fog: "#a8c8a0", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S3 perancah patah: pagi dingin, cahaya pucat
  { skyTop: "#3a5a8a", skyHor: "#d8c8a8", fog: "#a8a898", sunPos: [6, 10, -55], sunR: 2.2, sunColor: "#f2e8d8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffe9c0", dirPos: [6, 10, 8], dirInt: 1.3, amb: 1.2, fogNear: 18, fogFar: 70 },
  // S4 balapan ke-22: siang cerah, matahari tinggi
  { skyTop: "#2f6fb8", skyHor: "#f2d8a0", fog: "#a8c8a0", sunPos: [0, 14, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S5 di balik peta: langit tenang
  { skyTop: "#2a5a8a", skyHor: "#b8d0a8", fog: "#7a9a8a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 18, fogFar: 70 },
  // S6 kota terbakar: malam, langit merah-oranye api
  { skyTop: "#1a1210", skyHor: "#8a3a1a", fog: "#3a2018", sunPos: [8, 7, -55], sunR: 2.6, sunColor: "#ff8a4a", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ff9a5a", dirPos: [8, 8, 8], dirInt: 1.2, amb: 0.9, fogNear: 14, fogFar: 60 },
  // S7 penobatan Hypatius: siang kathisma, terang
  { skyTop: "#2f6fb8", skyHor: "#f2d8a0", fog: "#a8c8a0", sunPos: [-6, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.6, 14], camLook: [0, 2.4, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S8 ruang dewan: interior ungu dingin, malam
  { skyTop: "#2a1a3a", skyHor: "#4a2a6a", fog: "#3a2a4a", sunPos: [0, 10, -55], sunR: 2.0, sunColor: "#ffd9a0", camPos: [0, 3.0, 11], camLook: [0, 2.4, -5], fov: 46, dirColor: "#ffd9a0", dirPos: [0, 10, 6], dirInt: 1.0, amb: 1.0, fogNear: 12, fogFar: 50 },
  // S9 jebakan: siang terang Hippodrome
  { skyTop: "#2f6fb8", skyHor: "#f2d8a0", fog: "#a8c8a0", sunPos: [7, 12, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S10 pembantaian: gelap dingin membiru
  { skyTop: "#16222e", skyHor: "#3a4a5a", fog: "#2a3a4a", sunPos: [6, 9, -55], sunR: 3.0, sunColor: "#c8d8e8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#a8c8d8", dirPos: [6, 8, 8], dirInt: 1.0, amb: 0.95, fogNear: 16, fogFar: 65 },
  // S11 di balik foto: hangat gelap
  { skyTop: "#3a2a1a", skyHor: "#6a4a2a", fog: "#4a3a2a", sunPos: [0, 10, -55], sunR: 2.0, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.2, amb: 1.1, fogNear: 18, fogFar: 70 },
  // S12 Hagia Sophia baru: pagi emas hangat, kamera menengadah
  { skyTop: "#3a6ab8", skyHor: "#ffd9a0", fog: "#c8b898", sunPos: [-7, 14, -55], sunR: 2.8, sunColor: "#ffd94a", camPos: [0, 4.0, 13], camLook: [0, 3.2, -8], fov: 46, dirColor: "#ffe9b0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={11} z={-32} local={local} s={1.3} />
    <Cloud x={5} y={13} z={-48} local={local} s={0.9} />
    <CityGround local={local} track />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    <Spina local={local} obeliskS={1.0} />
    <Stands side={-1} local={local} />
    <Stands side={1} local={local} />
    <Kathisma local={local} />
    <FlagPole x={-3.2} z={-2.5} color="#1f4e9c" local={local} />
    <FlagPole x={3.2} z={-2.5} color="#1e7a46" local={local} />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <CityForeground local={local} />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <CityGround local={local} track />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    <Spina local={local} obeliskS={0.9} />
    <Stands side={-1} local={local} />
    <Stands side={1} local={local} />
    <Kathisma local={local} />
    <FlagPole x={-3.2} z={-2.5} color="#1f4e9c" local={local} />
    <FlagPole x={3.2} z={-2.5} color="#1e7a46" local={local} />
    <DustParticles />
    <CityForeground local={local} />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.0} />
    <CityGround local={local} />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    {/* tiang gantungan PATAH di tengah, gereja St. Laurence di latar.
        FIX #30: pintu gereja digeser kanan (x 0 -> 1.0) supaya tidak
        tersembunyi di balik biarawan — pintu jatuh di celah antara
        biarawan dan penyintas hijau. */}
    <BrokenGallows x={0} z={-2} s={1.1} local={local} />
    <ChurchDoor x={1.0} z={-8} s={1.1} />
    <TownHouse x={-5.5} z={-9} s={0.9} local={local} brick="#7a6a5a" />
    <TownHouse x={5.5} z={-9} s={0.85} local={local} brick="#7a6a5a" />
    <Torch x={-3.2} z={-1.5} local={local} />
    <Torch x={3.2} z={-1.5} local={local + 7} />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <CityForeground local={local} />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={11} z={-32} local={local} s={1.2} />
    <CityGround local={local} track />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    <Spina local={local} obeliskS={1.0} />
    <Stands side={-1} local={local} />
    <Stands side={1} local={local} />
    <Kathisma local={local} />
    <FlagPole x={-3.2} z={-2.5} color="#1f4e9c" local={local} />
    <FlagPole x={3.2} z={-2.5} color="#1e7a46" local={local} />
    <DustParticles />
    <CityForeground local={local} />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <CityGround local={local} />
    <TreeLine local={local} />
    <Hills local={local} x={0} z={-11} s={1.2} />
  </group>
);

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <CityGround local={local} />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    {/* Hagia Sophia lama terbakar di kiri, rumah terbakar di kanan,
        obelisk di tengah kobaran api di latar */}
    <OldChurch x={-2.2} z={-8} s={1.0} local={local} />
    <TownHouse x={4.8} z={-8.5} s={0.9} local={local} lit brick="#7a5a4a" />
    <Flame x={4.8} z={-7.5} local={local + 3} s={1.2} gy={2.6} />
    <Flame x={-5.2} z={-7} local={local + 11} s={1.0} gy={0} />
    <Obelisk x={2.2} z={-5.5} s={0.85} />
    <Flame x={1.2} z={-4.5} local={local + 7} s={0.8} gy={0} />
    <Flame x={3.2} z={-4.8} local={local + 2} s={0.7} gy={0} />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <DustParticles dense smoke fire />
    <RisingEmbers local={local} />
    <FallingDebris local={local} />
    <CityForeground local={local} />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <CityGround local={local} track />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    {/* kathisma di TENGAH (Hypatius didudukkan di sana, DOM di depan) */}
    <Kathisma local={local} x={0} z={-6} s={1.25} />
    <Spina local={local} obeliskS={0.85} />
    <Stands side={-1} local={local} />
    <Stands side={1} local={local} />
    <FlagPole x={-3.2} z={-2.5} color="#1f4e9c" local={local} />
    <FlagPole x={3.2} z={-2.5} color="#1e7a46" local={local} />
    <DustParticles />
    <CityForeground local={local} />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <PalaceInterior local={local} />
    <Torch x={-4.5} z={-3} local={local} gy={0} />
    <Torch x={4.5} z={-3} local={local + 7} gy={0} />
    <DustParticles />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  const gateClose = clamp01((local - 80) / 60);
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
      <CityGround local={local} track />
      <TreeLine local={local} />
      <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
      <Hills local={local} x={7.5} z={-3.2} s={0.8} />
      <Spina local={local} obeliskS={0.9} />
      <Stands side={-1} local={local} />
      <Stands side={1} local={local} />
      {/* dua gerbang menutup bertahap dari dua sisi */}
      <HippodromeGate x={-4.5} z={-7} s={1.0} gateClose={gateClose} />
      <HippodromeGate x={4.5} z={-7} s={1.0} gateClose={gateClose} />
      <FlagPole x={-3.2} z={-2.5} color="#1f4e9c" local={local} />
      <FlagPole x={3.2} z={-2.5} color="#6b2d8f" local={local} />
      <DustParticles />
      <CityForeground local={local} />
    </group>
  );
};

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <CityGround local={local} track />
    <TreeLine local={local} />
    <Hills local={local} x={-7.5} z={-3.2} s={0.8} />
    <Hills local={local} x={7.5} z={-3.2} s={0.8} />
    <Spina local={local} obeliskS={0.9} />
    <Stands side={-1} local={local} />
    <Stands side={1} local={local} />
    {/* gerbang SUDAH tertutup: arena terkunci */}
    <HippodromeGate x={-4.5} z={-7} s={1.0} gateClose={1} />
    <HippodromeGate x={4.5} z={-7} s={1.0} gateClose={1} />
    <DustParticles dense smoke />
    <CityForeground local={local} />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <B p={[0, -0.05, 0]} s={[12, 0.1, 12]} c="#6a4a2a" />
    <B p={[0, 0.02, -1.0]} s={[7.2, 0.06, 9.0]} c="#8a6a3a" />
    <B p={[0, 0.05, -1.0]} s={[6.6, 0.06, 8.4]} c="#6a2a2a" />
    <DustParticles golden />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={12} z={-32} local={local} s={1.2} />
    <Cloud x={5} y={13} z={-45} local={local} s={0.9} />
    <CityGround local={local} />
    <TreeLine local={local} />
    {/* Hagia Sophia baru menjulang; obelisk di depan (motif penutup) */}
    <NewHagiaSophia x={0} z={-8} s={1.15} local={local} />
    <Obelisk x={-3.4} z={-3} s={1.05} />
    <TownHouse x={-5.6} z={-8.5} s={0.85} local={local} brick="#c9a06a" />
    <TownHouse x={5.6} z={-8.5} s={0.8} local={local} brick="#a85a3a" />
    <Cypress local={local} x={-6.2} z={-3} s={1.0} />
    <Cypress local={local} x={6.4} z={-3.5} s={0.9} />
    <DustParticles golden />
    <CityForeground local={local} />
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
  const [warmHandle] = useState(() => delayRender("nika warmup"));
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

/** Dunia 3D untuk satu adegan. Dipakai Video56 di bawah overlay karakter.
 *  `drift` = pergeseran kamera 3D per frame (dari Video56, smootherstep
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
