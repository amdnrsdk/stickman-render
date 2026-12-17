// world3d.tsx — Dunia 3D War of the Stray Dog (#28, Video54).
// 2D cartoon bean-head di atas dunia 3D yang detail, vertikal 9:16.
// Dipakai Video54 (12 adegan, durasi 60 detik, 1800 frame, 30 fps).
//
// DUNIA BALKAN 1925 (pola rework dunia v2 #26/#27):
// - TERRAIN: PlaneGeometry yang vertex-nya di-displace (terrainH:
//   rolling halus seeded amplitudo ~0.3 + punggung Belasitsa di
//   belakang (z<-8, naik sampai +2.5) + Lembah Struma yang landai).
//   Pita kaki karakter didatarkan ke ±0.05 supaya kaki DOM tetap
//   terbaca menapak.
// - SKY DOME: sphere besar BackSide + gradient canvas; sun disc +
//   halo menempel di dome; awan = cluster sphere 3D di z -30..-50.
// - FOG: fogNear 18, fogFar 70 (aerial perspective, warna = horizon).
// - PINUS: batang lurus + 3 lapis kerucut hijau gelap; hutan pinus
//   berlapis + tree line horizon.
// - TIANG PERBATASAN: kayu gelap berujung putih + pelat (prinsip
//   hairline border-posts: tiang fokus terangkat, tetangga merunduk).
// - PETRICH: rumah bata atap merah + gereja berkubah + cerobong
//   berasap; pasukan Yunani BERHENTI di depan kota (tidak masuk).
// - JENEWA: aula Liga (kolom + pedimen + plakat LEAGUE OF NATIONS).
// - CORFU: kapal perang Italia di pantai + laut.
// - CAHAYA: directional + ambient + hemisphere; S8-S9 dingin
//   membiru; S11-S12 hangat amber.
// - PARTIKEL (three.quarks, skill baru): satu BatchedRenderer per
//   scene — debu perbatasan (prewarm, looping) + asap tembakan jauh
//   (S3-S4). Dedaunan gugur = mesh deterministik (bukan quarks,
//   arah jatuh harus sama persis tiap render).
// - FISIKA (react_three_rapier): TIDAK BERLAKU di video ini (lihat
//   MOTION.md) — tidak ada import rapier di file ini.
// - TWEAKPANE: tidak ada Pane di file ini (preview lokal saja,
//   nilai pas langsung jadi konstanta).
//
// Palet: HIJAU PINUS DALAM ~#1E4D3B lawan AMBER PANEN ~#E0A030.
// Siang perbatasan hijau-amber cerah; Jenewa dingin membiru;
// twist akhir kilau amber hangat.
// JANGAN pakai prop kit GLB (folder public/bridge/ tidak ada, semua
// 404). Semua prop dibangun dari kode di sini.
// Kamera gliding 90%: dolly-in + pan kecil bermaksud per shot +
// drift kamera 3D (parallax) di sini. Gerakan dunia datang dari isi
// adegan (debu, daun gugur, asap cerobong, bendera berkibar),
// bukan hanya dari kamera.
//
// Komposisi lokal (Video54) — TIDAK untuk diunggah ke repo tanpa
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

/** Jalan tanah Balkan: cokelat hangat + bintik kerikil. */
const dirtTex = () =>
  canvasTex("dirt54", 256, 256, (g) => {
    g.fillStyle = "#c9b183";
    g.fillRect(0, 0, 256, 256);
    const r = rng(54);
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

/** Rumput musim gugur Balkan: hijau pinus + bintik daun amber. */
const grassTex = () =>
  canvasTex("grass54", 256, 256, (g) => {
    g.fillStyle = "#4a6a3a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(55);
    // TANPA papan catur (kotak 8x8 lama terlalu kontras, terbaca ubin di
    // still) — hanya variasi samar + bintik.
    for (let i = 0; i < 24; i++) {
      g.fillStyle = i % 2 === 0 ? "#55774198" : "#5f8146";
      g.globalAlpha = 0.35;
      g.fillRect((i * 67) % 256, (i * 41) % 256, 40, 40);
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 500; i++) {
      g.fillStyle = r() < 0.5 ? "#5a7a3e" : "#7a9a4e";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    for (let i = 0; i < 36; i++) {
      g.fillStyle = r() < 0.5 ? "#e0a030" : "#c97a2a";
      g.beginPath();
      g.arc(r() * 256, r() * 256, 2.5, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Tekstur dedaunan: bintik grayscale — dikalikan warna sphere
 *  supaya kanopi pinus tidak terbaca "kerucut polos". */
const leafTex = () =>
  canvasTex("leaf54", 128, 128, (g) => {
    g.fillStyle = "#cfcfcf";
    g.fillRect(0, 0, 128, 128);
    const r = rng(56);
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

/** Air (Lembah Struma / pantai Corfu): biru kehijauan + garis arus. */
const waterTex = () =>
  canvasTex("water54", 256, 256, (g) => {
    g.fillStyle = "#3a7a8a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(57);
    for (let i = 0; i < 60; i++) {
      g.strokeStyle = r() < 0.5 ? "#6aa8b8" : "#2a5a6a";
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
  canvasTex("wood54", 256, 256, (g) => {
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

const mix2 = (a: string, b: string): string => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round((((A >> s) & 255) + ((B >> s) & 255)) / 2).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
};

/** Gradien langit untuk sky dome (sphere): atas = skyTop, tengah
 *  (horizon) = skyHor, bawah = horizon yang digelapkan. */
const skyDomeTex = (top: string, hor: string) =>
  canvasTex(`skydome54-${top}-${hor}`, 32, 512, (g) => {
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
/* Rolling halus (amplitudo maks ~0.3) + punggung Belasitsa di         */
/* belakang (z<-8, naik sampai +2.5, bergerigi) + Lembah Struma       */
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
  const amp = 0.3 * mask;
  const rolling =
    amp *
    (0.57 * Math.sin(x * 0.32 + 1.7) * Math.sin(z * 0.21 + 0.6) +
      0.29 * Math.sin(x * 0.13 + 4.0) * Math.sin(z * 0.29 + 2.0) +
      0.14 * Math.sin(x * 0.85 + z * 0.5 + 1.0));
  // Punggung Belasitsa: naik mulai z=-8, penuh di z=-16, bergerigi.
  const ridge = smooth01(8, 16, -z);
  const ridgeH =
    ridge * (2.1 + 0.5 * Math.sin(x * 0.55 + 1.2) + 0.25 * Math.sin(x * 1.3 + 0.4));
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
const Cone = ({ p, s, c, r, seg, map }: { p: [number, number, number]; s: [number, number, number]; c: string; r?: [number, number, number]; seg?: number; map?: THREE.Texture | null }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} material={lam(c, map ?? null)}>
    <coneGeometry args={[s[0], s[1], seg ?? 12]} />
  </mesh>
);
const Disc = ({ p, s, c, op, r, side }: { p: [number, number, number]; s: number; c: string; op?: number; r?: [number, number, number]; side?: THREE.Side }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} material={basic(c, op ?? 1, side ?? THREE.FrontSide)}>
    <circleGeometry args={[s, 32]} />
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
    <Disc p={cfg.sunPos} s={cfg.sunR} c={cfg.sunColor} />
    <Disc p={cfg.sunPos} s={cfg.sunR * 1.5} c={cfg.sunColor} op={0.2} />
    <Disc p={cfg.sunPos} s={cfg.sunR * 2.2} c={cfg.sunColor} op={0.12} />
  </group>
);

const Cloud: React.FC<{ x: number; y: number; z: number; local: number; s?: number }> = ({ x, y, z, local, s = 1 }) => (
  <group position={[x + sway(local, 0.8, 0.01), y, z]} scale={[s, s, s]}>
    <SphBasic p={[0, 0, 0]} s={[1.6, 0.8, 0.9]} c="#ffffff" op={0.95} />
    <SphBasic p={[-1.2, -0.15, 0.5]} s={[1.0, 0.6, 0.7]} c="#ffffff" op={0.95} />
    <SphBasic p={[1.3, -0.1, -0.5]} s={[1.1, 0.65, 0.75]} c="#f2f7ff" op={0.95} />
    <SphBasic p={[0.4, 0.4, 0.7]} s={[0.9, 0.55, 0.6]} c="#ffffff" op={0.9} />
    <SphBasic p={[-0.5, 0.35, -0.8]} s={[0.8, 0.5, 0.55]} c="#f2f7ff" op={0.9} />
    <SphBasic p={[2.1, -0.2, 0.2]} s={[0.7, 0.45, 0.5]} c="#ffffff" op={0.9} />
  </group>
);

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

/** Tanah Balkan: rumput musim gugur ber-rolling + jalan tanah
 *  sedikit lebih rendah + punggung Belasitsa di belakang. */
const BalkanGround: React.FC<{ local: number }> = ({ local }) => {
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
      {/* Lembah Struma: pita air di kaki pegunungan (z -7..-5) */}
      <mesh position={[-flow * 4, -0.15, -6]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", water)}>
        <planeGeometry args={[148, 2.4]} />
      </mesh>
      {/* Garis perbatasan di tanah: pita putih memanjang (x -14..14)
          di z 0.5 — motif garis yang dilangkahi anjing. */}
      <mesh position={[0, terrainH(0, 0.5) + 0.04, 0.5]} rotation={[-Math.PI / 2, 0, 0]} material={basic("#f5f2ea", 0.9)}>
        <planeGeometry args={[28, 0.35]} />
      </mesh>
    </group>
  );
};

/** Pinus Balkan: batang lurus + 3 lapis kerucut hijau gelap. */
const Pine: React.FC<{ x: number; z: number; s?: number; shadow?: boolean; gy?: number }> = ({ x, z, s = 1, shadow = true, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <Cyl p={[0, 0.9, 0]} s={[0.14, 0.22, 1.8, 0]} c="#5a3a22" seg={8} />
    <Cone p={[0, 2.2, 0]} s={[1.1, 1.6, 1.1]} c="#1e4d3b" map={leafTex()} seg={10} />
    <Cone p={[0, 3.1, 0]} s={[0.85, 1.4, 0.85]} c="#27594a" map={leafTex()} seg={10} />
    <Cone p={[0, 3.9, 0]} s={[0.55, 1.1, 0.55]} c="#2f6a58" map={leafTex()} seg={10} />
    {shadow && <GroundShadow rx={1.0} rz={0.8} op={0.26} />}
  </group>
);

/** Semak hijau-amber. */
const Bush: React.FC<{ x: number; z: number; s?: number; shadow?: boolean; gy?: number }> = ({ x, z, s = 1, shadow = true, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <Sph p={[0, 0.35, 0]} s={[0.55, 0.4, 0.5]} c="#4a6a3a" map={leafTex()} />
    <Sph p={[-0.42, 0.28, 0.12]} s={[0.4, 0.32, 0.36]} c="#a85a20" map={leafTex()} />
    <Sph p={[0.42, 0.28, -0.08]} s={[0.4, 0.32, 0.36]} c="#5a7a28" map={leafTex()} />
    <Sph p={[0.1, 0.62, 0.15]} s={[0.35, 0.28, 0.32]} c="#8aa84a" map={leafTex()} />
    <Sph p={[0.28, 0.55, 0.3]} s={[0.09, 0.09, 0.09]} c="#e0a030" />
    <Sph p={[-0.2, 0.6, 0.25]} s={[0.08, 0.08, 0.08]} c="#e8a83a" />
    {shadow && <GroundShadow rx={0.8} rz={0.65} op={0.24} />}
  </group>
);

/** Batu tepi jalan: abu terang + lumut. */
const Rock: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, terrainH(x, z), z]} scale={[s, s, s]}>
    <Sph p={[0, 0.12, 0]} s={[0.4, 0.24, 0.32]} c="#9aa8a0" />
    <Sph p={[0, 0.3, 0]} s={[0.3, 0.12, 0.24]} c="#b8c4b8" />
    <GroundShadow rx={0.5} rz={0.4} op={0.22} />
  </group>
);

/** Background tree line: deret pinus kecil siluet di z -13..-15,
 *  di depan punggung Belasitsa — horizon berlapis. */
const TreeLine: React.FC = () => {
  const r = rng(78);
  const trees = Array.from({ length: 13 }, (_, i) => {
    const x = -15 + i * 2.5 + (r() - 0.5) * 1.2;
    const z = -13 - r() * 2;
    const h = 0.9 + r() * 0.9;
    return { x, z, h, c: ["#1e4d3b", "#27594a", "#16382c"][i % 3] };
  });
  return (
    <group>
      {trees.map((t, i) => (
        <group key={i} position={[t.x, terrainH(t.x, t.z), t.z]}>
          <Cyl p={[0, 0.35 * t.h, 0]} s={[0.06, 0.09, 0.7 * t.h, 0]} c="#3a2a1a" seg={6} />
          <Cone p={[0, (0.7 + t.h * 0.55), 0]} s={[0.55, 0.9 * t.h, 0.55]} c={t.c} map={leafTex()} seg={8} />
          <Cone p={[0, (0.7 + t.h * 0.85), 0]} s={[0.35, 0.6 * t.h, 0.35]} c={t.c} map={leafTex()} seg={8} />
          <GroundShadow rx={0.6} rz={0.5} op={0.2} />
        </group>
      ))}
    </group>
  );
};

/** Bukit hijau di horizon: gundukan + pinus kecil. */
const Hills: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, terrainH(x, z), z]} scale={[s, s, s]}>
    <Sph p={[0, 0.1, 0]} s={[3.2, 0.9, 1.2]} c="#4a6a3a" map={leafTex()} />
    <Sph p={[-2.2, 0.15, 0]} s={[1.8, 0.7, 1.0]} c="#3a5a32" map={leafTex()} />
    <Sph p={[2.4, 0.1, 0]} s={[1.5, 0.55, 1.0]} c="#5a7a44" map={leafTex()} />
    <Pine x={-1.5} z={0.3} s={0.5} gy={0} shadow={false} />
    <Pine x={1.8} z={0.2} s={0.45} gy={0} shadow={false} />
  </group>
);

/** Tiang perbatasan (dari anatomy/dog-border.html + hairline):
 *  kayu gelap berujung putih + pelat. `lift` = tiang fokus
 *  terangkat (prinsip hairline border-posts). */
const BorderPost: React.FC<{ x: number; z: number; s?: number; lift?: number; gy?: number }> = ({ x, z, s = 1, lift = 0, gy }) => (
  <group position={[x, (gy ?? terrainH(x, z)) + lift, z]} scale={[s, s, s]}>
    <B p={[0, 0.9, 0]} s={[0.28, 1.8, 0.28]} c="#4a3220" />
    <B p={[0, 1.72, 0]} s={[0.3, 0.35, 0.3]} c="#f5f2ea" />
    <B p={[0, 1.9, 0]} s={[0.34, 0.08, 0.34]} c="#2a2018" />
    <B p={[0, 1.15, 0.16]} s={[0.34, 0.5, 0.04]} c="#e8dcc8" />
    <GroundShadow rx={0.5} rz={0.4} op={0.24} />
  </group>
);

/** Bendera di tiang (Yunani salib biru / Bulgaria triwarna). */
const FlagPole: React.FC<{ x: number; z: number; s?: number; greek?: boolean; local: number; gy?: number }> = ({ x, z, s = 1, greek = true, local, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <Cyl p={[0, 1.6, 0]} s={[0.06, 0.08, 3.2, 0]} c="#4a3220" seg={8} />
    <group position={[0.55, 2.6, 0]} rotation={[0, 0, Math.sin(local * 0.12) * 0.05]}>
      {greek ? (
        <group>
          <B p={[0, 0, 0]} s={[1.0, 0.65, 0.03]} c="#f5f2ea" />
          <B p={[0, 0, 0.02]} s={[1.0, 0.13, 0.02]} c="#1f4e79" />
          <B p={[-0.28, 0, 0.02]} s={[0.13, 0.65, 0.02]} c="#1f4e79" />
        </group>
      ) : (
        <group>
          <B p={[0, 0.22, 0]} s={[1.0, 0.22, 0.03]} c="#f5f2ea" />
          <B p={[0, 0, 0]} s={[1.0, 0.22, 0.03]} c="#2a7a3a" />
          <B p={[0, -0.22, 0]} s={[1.0, 0.22, 0.03]} c="#a81e2a" />
        </group>
      )}
    </group>
    <GroundShadow rx={0.5} rz={0.4} op={0.24} />
  </group>
);

/** Rumah Petrich: dinding bata + atap genteng merah + cerobong +
 *  asap naik + jendela berbingkai. */
const PetrichHouse: React.FC<{ x: number; z: number; s?: number; local: number; lit?: boolean; rot?: number; brick?: string }> = ({ x, z, s = 1, local, lit = false, rot = 0, brick = "#a85a42" }) => {
  const smokeT = (local % 90) / 90;
  return (
    <group position={[x, terrainH(x, z), z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 0, 0]} s={[2.4, 0.5, 2.0]} c="#7a6a52" />
      <B p={[0, 0.9, 0]} s={[2.2, 1.8, 1.8]} c={brick} map={woodTex()} />
      <B p={[0, 1.82, 0]} s={[2.5, 0.08, 2.1]} c="#6a4a32" />
      <Cone p={[0, 2.4, 0]} s={[1.8, 1.2, 1.8]} c="#8a3a2a" r={[0, Math.PI / 4, 0]} seg={4} />
      <B p={[0, 2.98, 0]} s={[0.08, 0.06, 2.4]} c="#5a2a1a" r={[0, Math.PI / 4, 0]} />
      <B p={[0.6, 2.7, 0.2]} s={[0.25, 0.8, 0.25]} c="#8a7a6a" />
      <Cyl p={[0.6, 3.18, 0.2]} s={[0.12, 0.16, 0.25, 0]} c="#5a4a3a" seg={8} />
      <SphBasic p={[0.6, 3.4 + smokeT * 1.4, 0.2]} s={[0.22, 0.22, 0.22]} c="#ffffff" op={0.4 * (1 - smokeT)} />
      <SphBasic p={[0.75, 3.7 + smokeT * 1.4, 0.2]} s={[0.18, 0.18, 0.18]} c="#ffffff" op={0.3 * (1 - smokeT)} />
      <Window2 p={[-0.55, 0.9, 0.92]} lit={lit} />
      <Window2 p={[0.55, 0.9, 0.92]} lit={lit} />
      <B p={[0, 0.65, 0.9]} s={[0.62, 1.42, 0.04]} c="#2a2018" />
      <B p={[0, 0.65, 0.93]} s={[0.5, 1.3, 0.06]} c="#4a3220" />
      <B p={[0, 0.14, 1.2]} s={[0.9, 0.28, 0.3]} c="#9a8a6a" />
      <GroundShadow rx={1.6} rz={1.4} op={0.26} />
    </group>
  );
};

/** Gereja Petrich berkubah: badan bata + kubah hijau + salib. */
const DomedChurch: React.FC<{ x: number; z: number; s?: number; local: number; gy?: number }> = ({ x, z, s = 1, local, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <B p={[0, 0, 0]} s={[3.0, 0.5, 2.6]} c="#7a6a52" />
    <B p={[0, 1.0, 0]} s={[2.8, 2.0, 2.4]} c="#c9b896" />
    <B p={[0, 2.05, 0]} s={[3.1, 0.1, 2.7]} c="#5a3a20" />
    <Sph p={[0, 2.5, 0]} s={[0.9, 0.9, 0.9]} c="#2a6a4a" />
    <Cyl p={[0, 3.4, 0]} s={[0.05, 0.05, 0.5, 0]} c="#d9a441" seg={6} />
    <B p={[0, 3.62, 0]} s={[0.3, 0.05, 0.05]} c="#d9a441" />
    <Window2 p={[-0.8, 1.0, 1.22]} />
    <Window2 p={[0.8, 1.0, 1.22]} />
    <B p={[0, 0.75, 1.22]} s={[0.7, 1.5, 0.05]} c="#2a2018" />
    <B p={[0, 0.75, 1.25]} s={[0.58, 1.38, 0.06]} c="#4a3220" />
    <GroundShadow rx={1.9} rz={1.6} op={0.26} />
    {void local}
  </group>
);

/** Aula Liga di Jenewa: kolom + pedimen + plakat + tangga. */
const LeagueHall: React.FC<{ x: number; z: number; s?: number; local: number; gy?: number }> = ({ x, z, s = 1, local, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <B p={[0, 0, 0]} s={[5.0, 0.5, 3.0]} c="#7a7a6a" />
    <B p={[0, 1.1, 0]} s={[4.6, 2.2, 2.6]} c="#c9c2b2" />
    <B p={[0, 2.3, 0]} s={[4.9, 0.12, 2.9]} c="#8a8478" />
    {/* pedimen segitiga */}
    <Cone p={[0, 2.9, 0]} s={[2.6, 1.0, 2.6]} c="#b8b0a0" r={[0, Math.PI / 4, 0]} seg={4} />
    {[-1.8, -0.9, 0, 0.9, 1.8].map((dx, i) => (
      <Cyl key={i} p={[dx, 1.1, 1.35]} s={[0.14, 0.16, 2.2, 0]} c="#e8e2d2" seg={10} />
    ))}
    <B p={[0, 2.3, 1.45]} s={[4.4, 0.18, 0.4]} c="#e8e2d2" />
    {/* plakat LEAGUE OF NATIONS */}
    <B p={[0, 1.6, 1.32]} s={[3.2, 0.6, 0.06]} c="#1f4e79" />
    <B p={[0, 0.14, 1.6]} s={[1.6, 0.28, 0.4]} c="#9a8a6a" />
    <B p={[0, 0.07, 1.9]} s={[2.0, 0.14, 0.4]} c="#8a7a5a" />
    <GroundShadow rx={2.8} rz={1.9} op={0.26} />
    {void local}
  </group>
);

/** Gerobak pengungsi: bak kayu + 2 roda besar + pegangan. */
const RefugeeCart: React.FC<{ x: number; z: number; s?: number; local: number; gy?: number }> = ({ x, z, s = 1, local, gy }) => {
  const wheelSpin = local * 0.05;
  return (
    <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
      <B p={[0, 0.7, 0]} s={[1.8, 0.5, 1.0]} c="#8a6238" map={woodTex()} />
      <B p={[0, 1.05, 0]} s={[1.6, 0.4, 0.9]} c="#c9b896" />
      <Sph p={[-0.4, 1.3, 0]} s={[0.28, 0.22, 0.25]} c="#6a4a2a" />
      <Sph p={[0.4, 1.3, 0]} s={[0.28, 0.22, 0.25]} c="#7a5230" />
      {[0.62, -0.62].map((dz, i) => (
        <group key={i} position={[0, 0.55, dz]} rotation={[wheelSpin, 0, 0]}>
          <Cyl p={[0, 0, 0]} s={[0.55, 0.55, 0.12, 0]} c="#5a3a20" r={[Math.PI / 2, 0, 0]} seg={12} />
          <B p={[0, 0, 0]} s={[0.1, 1.0, 0.14]} c="#8a6a42" />
          <B p={[0, 0, 0]} s={[1.0, 0.1, 0.14]} c="#8a6a42" />
        </group>
      ))}
      <B p={[1.2, 0.6, 0]} s={[0.7, 0.08, 0.08]} c="#6a4a2a" r={[0, 0, 0.35]} />
      <GroundShadow rx={1.2} rz={0.9} op={0.26} />
    </group>
  );
};

/** Kapal perang Italia 1923 (Corfu): lambung abu + cerobong +
 *  meriam + bendera Italia (hijau-putih-merah vertikal). */
const Warship: React.FC<{ x: number; z: number; local: number; s?: number; rot?: number }> = ({ x, z, local, s = 1, rot = 0 }) => {
  const bob = Math.sin(local * 0.05 + x) * 0.02;
  return (
    // group y -0.15 (bukan -0.25): lambung naik supaya garis air laut
    // (y=0.18) memotong lambung 0.28 di atas dasarnya, bukan menenggelamkannya.
    <group position={[x, -0.15, z]} scale={[s, s, s]} rotation={[0, rot, bob]}>
      <B p={[0, 0.5, 0]} s={[4.4, 0.9, 1.1]} c="#5a6a72" />
      <B p={[0, 0.95, 0]} s={[4.4, 0.1, 1.15]} c="#d9a441" />
      {/* Haluan miring (raked bow): kotak diputar -0.5 rad supaya
          siluet depan kapal terbaca, bukan kotak tegak seperti gedung. */}
      <B p={[2.35, 0.5, 0]} s={[0.7, 0.9, 1.05]} c="#5a6a72" r={[0, 0, -0.5]} />
      <B p={[-1.9, 1.15, 0]} s={[0.9, 1.0, 1.0]} c="#4a5a62" />
      <B p={[2.0, 0.9, 0]} s={[0.5, 0.6, 0.9]} c="#4a5a62" />
      <Cyl p={[-0.6, 1.8, 0]} s={[0.28, 0.34, 1.2, 0]} c="#3a4a52" seg={10} />
      <Cyl p={[0.6, 1.7, 0]} s={[0.22, 0.28, 1.0, 0]} c="#3a4a52" seg={10} />
      {/* Cincin emas di puncak cerobong supaya cerobong terbaca. */}
      <Cyl p={[-0.6, 2.42, 0]} s={[0.3, 0.36, 0.16, 0]} c="#d9a441" seg={10} />
      <Cyl p={[0.6, 2.22, 0]} s={[0.24, 0.3, 0.16, 0]} c="#d9a441" seg={10} />
      <Cyl p={[-1.6, 1.3, 0]} s={[0.1, 0.12, 1.4, 0]} c="#2a2a26" r={[0, 0, Math.PI / 2]} seg={8} />
      <Cyl p={[0, 2.4, 0]} s={[0.06, 0.08, 2.2, 0]} c="#4a3220" seg={8} />
      {/* Bendera Italia diperbesar 1.0x0.45 -> 1.29x0.6 supaya kebaca. */}
      <group position={[0, 2.9, 0]}>
        <B p={[0, 0, 0]} s={[0.43, 0.6, 0.03]} c="#2a7a3a" />
        <B p={[0.43, 0, 0]} s={[0.43, 0.6, 0.03]} c="#f5f2ea" />
        <B p={[0.86, 0, 0]} s={[0.43, 0.6, 0.03]} c="#a81e2a" />
      </group>
      <GroundShadow rx={2.2} rz={0.8} op={0.18} />
    </group>
  );
};

/** Daun musim gugur jatuh: daun oranye-kuning melayang turun satu
 *  arah (loop deterministik — BUKAN fisika, supaya sama persis tiap
 *  render). */
const FallingLeaves: React.FC<{ local: number; n?: number }> = ({ local, n = 8 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const x = -6 + ((i * 1.9) % 12);
      const z = -6 + ((i * 2.7) % 10);
      const fall = ((local * 0.05 + i * 0.31) % 1) * 7;
      return <SphBasic key={i} p={[x + sway(local, 0.3, 0.05, i), 7 - fall, z]} s={[0.09, 0.05, 0.09]} c={i % 2 ? "#e07b39" : "#e0a030"} op={0.9} />;
    })}
  </group>
);

/* ------------------------------------------------------------------ */
/* Partikel three.quarks — debu perbatasan + asap tembakan jauh.       */
/* Satu BatchedRenderer per scene; prewarm: true + looping supaya      */
/* partikel sudah tampil sejak frame pertama still (bukan hanya       */
/* setelah beberapa detik video). Update tiap frame via useFrame      */
/* dengan delta dijaga maks 1/30. Partikel = lapisan tambahan,        */
/* BUKAN pengganti 3 lapis per shot.                                  */
/* ------------------------------------------------------------------ */

const DustParticles: React.FC<{ smoke?: boolean }> = ({ smoke = false }) => {
  const scene = useThree((s) => s.scene);
  const batched = useMemo(() => {
    const b = new BatchedRenderer();
    const dust = new ParticleSystem({
      duration: 4,
      looping: true,
      prewarm: true,
      startLife: new IntervalValue(2, 4),
      startSpeed: new IntervalValue(0.05, 0.25),
      startSize: new IntervalValue(0.18, 0.42),
      startColor: new ConstantColor(new Vector4(0.88, 0.75, 0.45, 0.55)),
      worldSpace: true,
      emissionOverTime: new ConstantValue(12),
      shape: new SphereEmitter({ radius: 3 }),
      material: new ParticleMeshStandardMaterial({ color: 0xe0c080, transparent: true, opacity: 0.55 }),
    });
    dust.emitter.position.set(0, 1.2, -2);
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
  }, [smoke]);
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

/** Foreground organik Balkan (PENGGANTI Parapet): pinus kecil,
 *  tiang perbatasan, semak, batu — berwarna dan bertekstur. */
const BalkanForeground: React.FC<{ local: number }> = ({ local }) => (
  <group>
    <Pine x={-1.9} z={5.3} s={0.45} />
    {/* Tiang di x=-2.0 (bukan -1.2): di -1.2 tiang jatuh tepat di bawah
        kaki karakter kiri di S3/S4/S7-S11, karakter terlihat berdiri
        DI ATAS tiang. Di -2.0 tiang menepi ke tepi kiri frame. */}
    <BorderPost x={-2.0} z={5.2} s={0.8} lift={0.12} />
    <Bush x={-1.6} z={4.9} s={0.55} />
    <Rock x={0.4} z={5.4} s={0.7} />
    <Bush x={1.7} z={4.9} s={0.55} />
    <Pine x={2.2} z={5.2} s={0.42} />
    {void local}
  </group>
);

const CFGS: Cfg[] = [
  // S1 hook: perbatasan siang hijau-amber cerah
  { skyTop: "#2f6fb8", skyHor: "#e8d8b0", fog: "#a8c8a0", sunPos: [-7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S2 hook lanjutan: sama, sedikit lebih hangat
  { skyTop: "#2f6fb8", skyHor: "#e8d8b0", fog: "#a8c8a0", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S3 Demir Kapia: siang terik, dua bendera berhadapan
  { skyTop: "#2f6fb8", skyHor: "#e8d8b0", fog: "#a8c8a0", sunPos: [6, 12, -55], sunR: 2.6, sunColor: "#f2ead8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.3, fogNear: 18, fogFar: 70 },
  // S4 bendera putih: senja mulai turun, lebih hening
  { skyTop: "#3a5a8a", skyHor: "#e8c8a0", fog: "#9aa890", sunPos: [6, 10, -55], sunR: 2.6, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.4, amb: 1.25, fogNear: 18, fogFar: 70 },
  // S5 Athena/markas Pangalos: hangat, bata + pinus
  { skyTop: "#2f6fb8", skyHor: "#e8d8b0", fog: "#a8c8a0", sunPos: [-7, 12, -55], sunR: 2.6, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.3, fogNear: 18, fogFar: 70 },
  // S6 di balik peta: langit tenang
  { skyTop: "#2a5a8a", skyHor: "#b8d0a8", fog: "#7a9a8a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 18, fogFar: 70 },
  // S7 Petrich: senja amber, kota di kaki Belasitsa
  { skyTop: "#3a6fb0", skyHor: "#f2c890", fog: "#c8b898", sunPos: [7, 10, -55], sunR: 2.6, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.5, amb: 1.3, fogNear: 18, fogFar: 70 },
  // S8 Jenewa: dingin membiru
  { skyTop: "#2a4a6a", skyHor: "#b8c8d8", fog: "#7a9ab8", sunPos: [6, 12, -55], sunR: 2.6, sunColor: "#f2e8d8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c8d8e8", dirPos: [6, 10, 6], dirInt: 1.2, amb: 1.1, fogNear: 18, fogFar: 70 },
  // S9 tagihan: dingin membiru, sedikit lebih terang
  { skyTop: "#2a4a6a", skyHor: "#c8d8e8", fog: "#8aaab8", sunPos: [6, 12, -55], sunR: 2.6, sunColor: "#f2e8d8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c8d8e8", dirPos: [6, 10, 6], dirInt: 1.2, amb: 1.15, fogNear: 18, fogFar: 70 },
  // S10 Corfu: pantai hangat, laut
  { skyTop: "#2f6fb8", skyHor: "#e8d8b8", fog: "#a8c8c8", sunPos: [-7, 12, -55], sunR: 2.6, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.4, amb: 1.25, fogNear: 18, fogFar: 70 },
  // S11 twist: kilau amber hangat kembali ke perbatasan
  { skyTop: "#3a5a8a", skyHor: "#f2c890", fog: "#8a9a88", sunPos: [6, 11, -55], sunR: 2.6, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.4, amb: 1.25, fogNear: 18, fogFar: 70 },
  // S12 end card: pagi hangat perbatasan
  { skyTop: "#2f6fb8", skyHor: "#e8d8b0", fog: "#a8c8a0", sunPos: [6, 12, -55], sunR: 2.8, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.5, amb: 1.3, fogNear: 18, fogFar: 70 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={11} z={-32} local={local} s={1.3} />
    <Cloud x={5} y={13} z={-48} local={local} s={0.9} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={-7.5} z={-3.2} s={0.8} />
    <Hills x={7.5} z={-3.2} s={0.8} />
    {/* garis perbatasan: 5 tiang (prinsip hairline border-posts:
        tiang Demir Kapia fokus terangkat, tetangga merunduk) */}
    <BorderPost x={-6} z={-1} s={0.9} lift={-0.18} />
    <BorderPost x={-3} z={-0.5} s={0.95} lift={-0.12} />
    <BorderPost x={0} z={0} s={1.05} lift={0.35} />
    <BorderPost x={3} z={-0.5} s={0.95} lift={-0.12} />
    <BorderPost x={6} z={-1} s={0.9} lift={-0.18} />
    <FlagPole x={-5} z={-2.5} local={local} greek />
    <FlagPole x={5} z={-2.5} local={local} greek={false} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <DustParticles />
    <FallingLeaves local={local} />
    <BalkanForeground local={local} />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={-7.5} z={-3.2} s={0.8} />
    <Hills x={7.5} z={-3.2} s={0.8} />
    <BorderPost x={-3} z={-0.5} s={0.95} lift={-0.12} />
    <BorderPost x={0} z={0} s={1.05} lift={0.35} />
    <BorderPost x={3} z={-0.5} s={0.95} lift={-0.12} />
    <FlagPole x={-5} z={-2.5} local={local} greek />
    <FlagPole x={5} z={-2.5} local={local} greek={false} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <FallingLeaves local={local} />
    <BalkanForeground local={local} />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={-7.5} z={-3.2} s={0.8} />
    <Hills x={7.5} z={-3.2} s={0.8} />
    <BorderPost x={-6} z={-1} s={0.9} lift={-0.18} />
    <BorderPost x={-3} z={-0.5} s={0.95} lift={-0.12} />
    <BorderPost x={0} z={0} s={1.05} lift={0.35} />
    <BorderPost x={3} z={-0.5} s={0.95} lift={-0.12} />
    <BorderPost x={6} z={-1} s={0.9} lift={-0.18} />
    <FlagPole x={-5} z={-2.5} local={local} greek />
    <FlagPole x={5} z={-2.5} local={local} greek={false} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <DustParticles smoke />
    <BalkanForeground local={local} />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={-7.5} z={-3.2} s={0.8} />
    <Hills x={7.5} z={-3.2} s={0.8} />
    <BorderPost x={0} z={0} s={1.05} lift={0.35} />
    <BorderPost x={3} z={-0.5} s={0.95} lift={-0.12} />
    <BorderPost x={-3} z={-0.5} s={0.95} lift={-0.12} />
    <FlagPole x={-5} z={-2.5} local={local} greek />
    <FlagPole x={5} z={-2.5} local={local} greek={false} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <DustParticles smoke />
    <BalkanForeground local={local} />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={-7.5} z={-3.2} s={0.8} />
    <Hills x={7.5} z={-3.2} s={0.8} />
    {/* markas Pangalos: rumah bata + tiang bendera Yunani */}
    <PetrichHouse x={0} z={-9} s={1.2} local={local} brick="#8a4a3a" />
    <PetrichHouse x={-4.8} z={-9} s={0.85} local={local} rot={0.08} />
    <PetrichHouse x={4.8} z={-9} s={0.8} local={local} rot={-0.08} />
    <FlagPole x={-2.8} z={-1} local={local} greek />
    <FlagPole x={2.8} z={-1} local={local} greek />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <BalkanForeground local={local} />
  </group>
);

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={0} z={-11} s={1.2} />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <Cloud x={6} y={13} z={-48} local={local} s={0.8} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={-7.5} z={-3.2} s={0.8} />
    <Hills x={7.5} z={-3.2} s={0.8} />
    {/* PETRICH di kaki Belasitsa: rumah bata + gereja berkubah.
        Pasukan Yunani BERHENTI di depan kota (tidak masuk kota). */}
    <DomedChurch x={0} z={-10.5} s={1.2} local={local} />
    <PetrichHouse x={-4.6} z={-9} s={0.9} local={local} brick="#a85a42" />
    <PetrichHouse x={4.6} z={-9} s={0.85} local={local} brick="#8a4a3a" />
    <PetrichHouse x={-7.5} z={-10} s={0.8} local={local} rot={0.08} />
    <PetrichHouse x={7.5} z={-10} s={0.8} local={local} rot={-0.08} />
    <BorderPost x={-3} z={-0.5} s={0.95} lift={-0.12} />
    <BorderPost x={3} z={-0.5} s={0.95} lift={-0.12} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <FallingLeaves local={local} />
    <BalkanForeground local={local} />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={-7.5} z={-3.2} s={0.8} />
    <Hills x={7.5} z={-3.2} s={0.8} />
    {/* Jenewa: aula Liga + desa kosong (rumah gelap, tanpa asap) +
        gerobak pengungsi */}
    <LeagueHall x={0} z={-9} s={1.1} local={local} />
    <PetrichHouse x={-5.2} z={-8} s={0.8} local={local} rot={0.08} brick="#7a6a5a" />
    <PetrichHouse x={5.2} z={-8} s={0.75} local={local} rot={-0.08} brick="#7a6a5a" />
    <RefugeeCart x={-2.5} z={-2} s={1.0} local={local} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <BalkanForeground local={local} />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={-7.5} z={-3.2} s={0.8} />
    <Hills x={7.5} z={-3.2} s={0.8} />
    <LeagueHall x={0} z={-9} s={1.1} local={local} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <BalkanForeground local={local} />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={-7.5} z={-3.2} s={0.8} />
    <Hills x={7.5} z={-3.2} s={0.8} />
    {/* Pantai Corfu: kapal perang Italia + rumah pesisir */}
    {/* Laut Corfu: bidang biru y=0.18 (di atas terrain maks +0.16,
        di bawah garis air lambung) supaya kapal duduk DI AIR, bukan
        di darat — tanpa laut, lambung + superstruktur terbaca gedung. */}
    <mesh position={[0, 0.18, -5.5]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#2f6f8f")}>
      <planeGeometry args={[60, 5]} />
    </mesh>
    <Warship x={-3.2} z={-5} local={local} s={1.3} />
    <Warship x={3.4} z={-5} local={local} s={1.3} rot={0.15} />
    <PetrichHouse x={-4.8} z={-9} s={0.85} local={local} rot={0.08} brick="#c9b896" />
    <PetrichHouse x={4.8} z={-9} s={0.8} local={local} rot={-0.08} brick="#c9b896" />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <BalkanForeground local={local} />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={-7.5} z={-3.2} s={0.8} />
    <Hills x={7.5} z={-3.2} s={0.8} />
    <BorderPost x={-3} z={-0.5} s={0.95} lift={-0.12} />
    <BorderPost x={0} z={0} s={1.05} lift={0.35} />
    <BorderPost x={3} z={-0.5} s={0.95} lift={-0.12} />
    <FlagPole x={-5} z={-2.5} local={local} greek />
    <FlagPole x={5} z={-2.5} local={local} greek={false} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <FallingLeaves local={local} />
    <BalkanForeground local={local} />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={12} z={-32} local={local} s={1.2} />
    <Cloud x={5} y={11} z={-48} local={local} s={1.0} />
    <BalkanGround local={local} />
    <TreeLine />
    <Hills x={-7.5} z={-3.2} s={0.8} />
    <Hills x={7.5} z={-3.2} s={0.8} />
    <BorderPost x={0} z={0} s={1.05} lift={0.35} />
    <BorderPost x={-3} z={-0.5} s={0.95} lift={-0.12} />
    <BorderPost x={3} z={-0.5} s={0.95} lift={-0.12} />
    <FlagPole x={-5} z={-2.5} local={local} greek />
    <FlagPole x={5} z={-2.5} local={local} greek={false} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <DustParticles />
    <FallingLeaves local={local} />
    <BalkanForeground local={local} />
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
  const [warmHandle] = useState(() => delayRender("straydog warmup"));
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

/** Dunia 3D untuk satu adegan. Dipakai Video54 di bawah overlay karakter.
 *  `drift` = pergeseran kamera 3D per frame (dari Video54, smootherstep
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
