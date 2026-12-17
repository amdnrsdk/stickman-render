// world3d.tsx — Dunia 3D Aroostook War (#24, Video50).
// 2D cartoon bean-head di atas dunia 3D yang detail, vertikal 9:16.
// Dipakai Video50 (12 adegan, durasi 60 detik, 1800 frame, 30 fps).
//
// Keputusan pendekatan (Tahap 0, SKILL_CHECKLIST.md):
// - HAPUS Parapet / fgBand motlab. TIDAK ADA pita gelap di dasar
//   frame. Foreground kembali organik ala v17: semak bersalju, batu
//   bersalju, pinus kecil, tunggul, gelondongan — berwarna, bertekstur.
// - Palet MUSIM DINGIN: langit biru es, salju TERANG, sungai beku,
//   hutan pinus putih bersalju. Aksen oranye hangat: flanel, lentera,
//   jendela kabin, api unggun.
// - Tekstur tanah TERANG (salju 235-255, lantai hutan 200-240).
//   Tanah berpola, bukit bersalju berlapis, kabin kayu berjendela hangat.
// - Palet komplementer: biru es/salju lawan oranye hangat. Motif
//   berulang: BERUANG HITAM + BATANG PINUS PUTIH.
// - JANGAN pakai prop kit GLB (folder public/bridge/ tidak ada, semua
//   404). Semua prop dibangun dari kode di sini: pinus bersalju,
//   tumpukan gelondongan, tunggul, kabin kayu, benteng Fort Kent,
//   bukit bersalju, gagak, salju turun.
// - Kamera gliding 90% (di Video50.tsx, bukan di sini): dolly-in +
//   pan kecil bermaksud per shot. Gerakan dunia datang dari isi adegan
//   (salju turun, asap cerobong, bendera, gagak), bukan dari kamera 3D.
//
// Komposisi lokal (Video50) — TIDAK untuk diunggah ke repo tanpa
// proses staging yang benar (lihat SKILL github_render_workflows).
// Render masih, bukan video. Karakter DOM di atas canvas 3D ini;
// kontak kaki di z = 0.

import * as THREE from "three";
import { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";

/* Tekstur canvas prosedural — SEMUA TERANG (nilai v17).               */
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

/** Pasir pantai TERANG (nilai 200-255): krem pucat + bintik pasir +
 *  kerang kecil. Material PUTIH supaya tekstur tidak dikali-gelapkan. */
const snowTex = () =>
  canvasTex("snow50", 256, 256, (g) => {
    g.fillStyle = "#f4f8ff";
    g.fillRect(0, 0, 256, 256);
    const r = rng(50);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = r() < 0.5 ? "#e2ecf6" : "#ffffff";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    for (let i = 0; i < 24; i++) {
      g.fillStyle = r() < 0.5 ? "#ffffff" : "#c8d8ea";
      g.beginPath();
      g.arc(r() * 256, r() * 256, 2 + r() * 3, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Rumput pulau TERANG (nilai 175-225): hijau cerah berpola kotak
 *  ala Pig War v17 + bintik bunga kecil kuning/putih. */
const forestFloorTex = () =>
  canvasTex("floor50", 256, 256, (g) => {
    g.fillStyle = "#e8eef4";
    g.fillRect(0, 0, 256, 256);
    const r = rng(51);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        g.fillStyle = (x + y) % 2 === 0 ? "#e2eaf2" : "#eef3f8";
        g.fillRect(x * 32, y * 32, 32, 32);
      }
    }
    for (let i = 0; i < 500; i++) {
      g.fillStyle = r() < 0.5 ? "#d8e4ee" : "#f4f8ff";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    for (let i = 0; i < 18; i++) {
      g.fillStyle = r() < 0.5 ? "#2e7a2e" : "#6a4a2a";
      g.beginPath();
      g.arc(r() * 256, r() * 256, 2.5, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Laut turquoise: biru-hijau cerah + garis ombak putih yang halus. */
const iceTex = () =>
  canvasTex("ice50", 256, 256, (g) => {
    g.fillStyle = "#bfe0f0";
    g.fillRect(0, 0, 256, 256);
    const r = rng(52);
    for (let i = 0; i < 30; i++) {
      g.strokeStyle = r() < 0.5 ? "#8fc8e0" : "#ffffff";
      g.lineWidth = 1 + r() * 2;
      g.globalAlpha = 0.25 + r() * 0.3;
      g.beginPath();
      const y = r() * 256;
      g.moveTo(0, y);
      g.bezierCurveTo(80, y - 8 + r() * 16, 170, y - 8 + r() * 16, 256, y);
      g.stroke();
    }
    g.globalAlpha = 1;
  });

const woodTex = () =>
  canvasTex("wood49", 256, 256, (g) => {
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

const skyTex = (top: string, hor: string) =>
  canvasTex(`sky49-${top}-${hor}`, 16, 256, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, hor);
    gr.addColorStop(0.35, hor);
    gr.addColorStop(0.62, mix2(hor, top));
    gr.addColorStop(1, top);
    g.fillStyle = gr;
    g.fillRect(0, 0, 16, 256);
  });

const mix2 = (a: string, b: string): string => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round((((A >> s) & 255) + ((B >> s) & 255)) / 2).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
};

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
const Cone = ({ p, s, c, r, seg }: { p: [number, number, number]; s: [number, number, number]; c: string; r?: [number, number, number]; seg?: number }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} material={lam(c)}>
    <coneGeometry args={[s[0], s[1], seg ?? 12]} />
  </mesh>
);
const Disc = ({ p, s, c, op, r, side }: { p: [number, number, number]; s: number; c: string; op?: number; r?: [number, number, number]; side?: THREE.Side }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} material={basic(c, op ?? 1, side ?? THREE.FrontSide)}>
    <circleGeometry args={[s, 32]} />
  </mesh>
);

/* ------------------------------------------------------------------ */
/* Potongan bersama: langit cerah, matahari, awan, tanah 3 strip.     */
/* ------------------------------------------------------------------ */

/** Ombak / kilau air: gerakan ambient yang maksudnya jelas (air
 *  mengalir) — bukan goyangan acak. */
const drift = (local: number, amp: number, speed: number, phase = 0) => Math.sin(local * speed + phase) * amp;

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
    <mesh position={[0, 16, -58]} material={new THREE.MeshBasicMaterial({ map: skyTex(cfg.skyTop, cfg.skyHor), fog: false })}>
      <planeGeometry args={[220, 120]} />
    </mesh>
    <Disc p={cfg.sunPos} s={cfg.sunR} c={cfg.sunColor} />
    <Disc p={cfg.sunPos} s={cfg.sunR * 1.5} c={cfg.sunColor} op={0.2} />
    <Disc p={cfg.sunPos} s={cfg.sunR * 2.2} c={cfg.sunColor} op={0.12} />
  </group>
);


/** Awan siang musim dingin: 3 bola putih tumpang-tindih. Melayang
 *  pelan ke satu arah. */
const Cloud: React.FC<{ x: number; y: number; z: number; local: number; s?: number }> = ({ x, y, z, local, s = 1 }) => (
  <group position={[x + drift(local, 0.8, 0.01), y, z]} scale={[s, s, s]}>
    <SphBasic p={[0, 0, 0]} s={[1.6, 0.8, 0.8]} c="#ffffff" op={0.95} />
    <SphBasic p={[-1.1, -0.15, 0]} s={[1.0, 0.6, 0.7]} c="#ffffff" op={0.95} />
    <SphBasic p={[1.2, -0.1, 0]} s={[1.1, 0.65, 0.7]} c="#f2f7ff" op={0.95} />
  </group>
);

/** Tanah 3 strip musim dingin: salju depan, lantai hutan bersalju
 *  tengah, sungai beku belakang. Tiga bidang terpisah, bukan satu slab. */
const SnowGround: React.FC = () => {
  const snow = useMemo(() => {
    const t = snowTex();
    t.repeat.set(8, 4);
    return t;
  }, []);
  const floor = useMemo(() => {
    const t = forestFloorTex();
    t.repeat.set(8, 4);
    return t;
  }, []);
  const ice = useMemo(() => {
    const t = iceTex();
    t.repeat.set(8, 2);
    return t;
  }, []);
  return (
    <group>
      {/* salju depan (z 3..17) */}
      <mesh position={[0, 0.03, 10]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", snow)}>
        <planeGeometry args={[140, 14]} />
      </mesh>
      {/* lantai hutan bersalju tengah (z -9..9) */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", floor)}>
        <planeGeometry args={[140, 18]} />
      </mesh>
      {/* sungai beku belakang (z -16..-8) */}
      <mesh position={[0, -0.03, -12]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", ice)}>
        <planeGeometry args={[140, 8]} />
      </mesh>
    </group>
  );
};

/** Kilau es: garis putih tipis yang hanyut ke satu arah. */
const IceShimmer: React.FC<{ local: number }> = ({ local }) => (
  <group>
    {[0, 1, 2, 3].map((i) => (
      <B
        key={i}
        p={[drift(local, 1.4, 0.03, i * 1.9) - 4 + i * 2.6, 0.12, -10.5 + i * 0.9]}
        s={[1.2, 0.05, 0.14]}
        c="#ffffff"
        op={0.55}
      />
    ))}
  </group>
);

/** Batu bersalju: abu-biru terang + topi salju putih. */
const Rock: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 0.12, 0]} s={[0.4, 0.24, 0.32]} c="#9aa8b8" />
    <Sph p={[0, 0.3, 0]} s={[0.3, 0.12, 0.24]} c="#ffffff" />
  </group>
);

/** Semak bersalju: 3 bola hijau-putih tumpang-tindih. */
const Bush: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 0.35, 0]} s={[0.55, 0.4, 0.5]} c="#dfe8e4" />
    <Sph p={[-0.4, 0.28, 0.1]} s={[0.38, 0.3, 0.35]} c="#eef4f0" />
    <Sph p={[0.4, 0.28, -0.05]} s={[0.38, 0.3, 0.35]} c="#c8d8cc" />
    <Sph p={[0.15, 0.62, 0.3]} s={[0.08, 0.08, 0.08]} c="#2e7a2e" />
  </group>
);

/** Pinus putih bersalju: batang + 3 tajuk hijau berlapis + topi salju
 *  di tiap tajuk + puncak salju. Acuan anatomy: Pinus strobus. */
const Pine: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 0.7, 0]} s={[0.16, 0.22, 1.4, 0]} c="#6a4a2a" seg={8} />
    <Cone p={[0, 2.0, 0]} s={[1.1, 1.8, 1.1]} c="#2e7a2e" seg={8} />
    <Cone p={[0, 2.35, 0]} s={[0.95, 0.6, 0.95]} c="#ffffff" seg={8} />
    <Cone p={[0, 3.1, 0]} s={[0.85, 1.5, 0.85]} c="#358a34" seg={8} />
    <Cone p={[0, 3.4, 0]} s={[0.72, 0.5, 0.72]} c="#ffffff" seg={8} />
    <Cone p={[0, 4.1, 0]} s={[0.55, 1.1, 0.55]} c="#3d9a3a" seg={8} />
    <Cone p={[0, 4.35, 0]} s={[0.5, 0.5, 0.5]} c="#ffffff" seg={8} />
  </group>
);

/** Tumpukan gelondongan pinus: 3 batang horizontal + ujung berlingkar. */
const LogPile: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[-0.5, 0.4, 0]} s={[0.38, 0.38, 2.6, 0]} c="#6a4a2a" seg={12} r={[0, 0, Math.PI / 2]} />
    <Cyl p={[0.5, 0.4, 0]} s={[0.38, 0.38, 2.6, 0]} c="#5a3a20" seg={12} r={[0, 0, Math.PI / 2]} />
    <Cyl p={[0, 1.1, 0]} s={[0.38, 0.38, 2.6, 0]} c="#7a5230" seg={12} r={[0, 0, Math.PI / 2]} />
    <Disc p={[-0.5, 0.4, 1.32]} s={0.36} c="#e8c98a" />
    <Disc p={[0.5, 0.4, 1.32]} s={0.36} c="#e8c98a" />
    <Disc p={[0, 1.1, 1.32]} s={0.36} c="#e8c98a" />
    <Sph p={[-0.5, 0.78, 0]} s={[0.4, 0.1, 1.2]} c="#ffffff" />
    <Sph p={[0, 1.48, 0]} s={[0.4, 0.1, 1.2]} c="#ffffff" />
  </group>
);

/** Tunggul pinus: silinder pendek + lingkaran tumbuh di atas. */
const Stump3D: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 0.4, 0]} s={[0.55, 0.6, 0.8, 0]} c="#6a4a2a" seg={14} />
    <Disc p={[0, 0.82, 0]} s={0.52} c="#e8c98a" r={[-Math.PI / 2, 0, 0]} />
    <Disc p={[0, 0.83, 0]} s={0.34} c="#a87c3f" r={[-Math.PI / 2, 0, 0]} op={0.7} />
    <Disc p={[0, 0.84, 0]} s={0.14} c="#a87c3f" r={[-Math.PI / 2, 0, 0]} op={0.7} />
  </group>
);

/** Bukit bersalju di horizon: bukit putih berlapis. */
const Hills: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 0.1, 0]} s={[3.2, 0.9, 1.2]} c="#eef4fa" />
    <Sph p={[-2.2, 0.15, 0]} s={[1.8, 0.7, 1.0]} c="#e2ecf6" />
    <Sph p={[2.4, 0.1, 0]} s={[1.5, 0.55, 1.0]} c="#f4f8ff" />
    <Pine x={-1.5} z={0.3} s={0.5} />
    <Pine x={1.8} z={0.2} s={0.45} />
  </group>
);

/** Kabin kayu (log cabin): dinding gelondongan + atap salju + jendela
 *  hangat + pintu + cerobong + asap naik. */
const LogCabin: React.FC<{ x: number; z: number; s?: number; local: number; rot?: number }> = ({ x, z, s = 1, local, rot = 0 }) => {
  const smokeT = (local % 90) / 90;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 1.0, 0]} s={[2.6, 2.0, 2.0]} c="#6a4a2a" map={woodTex()} />
      <B p={[0, 0.4, 0]} s={[2.7, 0.25, 2.1]} c="#5a3a20" />
      <B p={[0, 1.8, 0]} s={[2.7, 0.25, 2.1]} c="#5a3a20" />
      <Cone p={[0, 2.7, 0]} s={[2.0, 1.3, 2.0]} c="#ffffff" r={[0, Math.PI / 4, 0]} seg={4} />
      <B p={[0.7, 3.1, 0.3]} s={[0.3, 0.9, 0.3]} c="#8a7a6a" />
      {/* asap cerobong naik satu arah, memudar */}
      <SphBasic p={[0.7, 3.9 + smokeT * 1.6, 0.3]} s={[0.25, 0.25, 0.25]} c="#ffffff" op={0.4 * (1 - smokeT)} />
      <SphBasic p={[0.85, 4.2 + smokeT * 1.6, 0.3]} s={[0.2, 0.2, 0.2]} c="#ffffff" op={0.3 * (1 - smokeT)} />
      {/* jendela hangat + pintu */}
      <B p={[-0.6, 1.0, 1.02]} s={[0.5, 0.6, 0.06]} c="#ffd94a" />
      <B p={[0.6, 1.0, 1.02]} s={[0.5, 0.6, 0.06]} c="#ffd94a" />
      <B p={[-0.6, 1.0, 1.02]} s={[0.06, 0.6, 0.07]} c="#3a2a18" />
      <B p={[0.6, 1.0, 1.02]} s={[0.06, 0.6, 0.07]} c="#3a2a18" />
      <B p={[0, 0.7, 1.02]} s={[0.55, 1.4, 0.06]} c="#4a3220" />
      <Sph p={[0.45, 0.7, 1.06]} s={[0.05, 0.05, 0.05]} c="#ffd94a" />
      {/* rim cahaya hangat di tepi atap */}
      <B p={[0, 2.15, 1.02]} s={[2.2, 0.07, 0.06]} c="#ffe9b0" />
    </group>
  );
};

/** Benteng kayu Fort Kent: palisade gelondongan tegak + kabin + tiang
 *  bendera AS 26 bintang (garis merah-putih + kanton biru). */
const Fort: React.FC<{ x: number; z: number; s?: number; local: number }> = ({ x, z, s = 1, local }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    {[-2.2, -1.6, -1.0, -0.4, 0.2, 0.8, 1.4, 2.0].map((dx, i) => (
      <Cyl key={i} p={[dx, 1.1, 0]} s={[0.22, 0.24, 2.2, 0]} c={i % 2 ? "#6a4a2a" : "#5a3a20"} seg={8} />
    ))}
    <B p={[0, 2.2, 0]} s={[4.8, 0.18, 0.3]} c="#4a3220" />
    <LogCabin x={0} z={-1.5} s={0.7} local={local} />
    <Cyl p={[3.2, 2.2, 0]} s={[0.07, 0.09, 4.4, 0]} c="#6a4a2a" seg={8} />
    <Sph p={[3.2, 4.5, 0]} s={[0.12, 0.12, 0.12]} c="#d8b25a" />
    <group position={[3.2, 3.9, 0]} rotation={[0, 0, Math.sin(local * 0.12) * 0.06]}>
      <B p={[0.55, 0.18, 0]} s={[1.1, 0.18, 0.04]} c="#a81e2a" />
      <B p={[0.55, 0, 0]} s={[1.1, 0.18, 0.04]} c="#f5f2ea" />
      <B p={[0.55, -0.18, 0]} s={[1.1, 0.18, 0.04]} c="#a81e2a" />
      <B p={[0.2, 0, 0.01]} s={[0.4, 0.54, 0.05]} c="#1d4a8a" />
    </group>
  </group>
);

/** Tiang bendera: tiang + bendera AS 26 bintang sederhana berkibar. */
const FlagPole: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 2.2, 0]} s={[0.07, 0.09, 4.4, 0]} c="#6a4a2a" seg={8} />
    <Sph p={[0, 4.5, 0]} s={[0.12, 0.12, 0.12]} c="#d8b25a" />
    <group position={[0, 3.9, 0]} rotation={[0, 0, Math.sin(local * 0.12) * 0.06]}>
      <B p={[0.55, 0.18, 0]} s={[1.1, 0.18, 0.04]} c="#a81e2a" />
      <B p={[0.55, 0, 0]} s={[1.1, 0.18, 0.04]} c="#f5f2ea" />
      <B p={[0.55, -0.18, 0]} s={[1.1, 0.18, 0.04]} c="#a81e2a" />
      <B p={[0.2, 0, 0.01]} s={[0.4, 0.54, 0.05]} c="#1d4a8a" />
    </group>
  </group>
);

/** Burung gagak musim dingin: terbang kiri ke kanan, busur naik-turun
 *  satu kali (bukan osilasi), sayap mengepak searah gerak. */
const Crow: React.FC<{ local: number; delay?: number; y?: number }> = ({ local, delay = 0, y = 7 }) => {
  const t = Math.max(0, Math.min(1, (local - delay) / 140));
  if (t <= 0) return null;
  const x = -6.5 + t * 11;
  const yy = y - Math.sin(t * Math.PI) * 1.0;
  const flap = t < 1 ? Math.sin(t * Math.PI * 8) * 0.3 : 0;
  return (
    <group position={[x, yy, -14]}>
      <B p={[-0.25, 0, 0]} s={[0.5, 0.05, 0.1]} c="#1a1a1a" r={[0, 0, 0.35 + flap]} />
      <B p={[0.25, 0, 0]} s={[0.5, 0.05, 0.1]} c="#1a1a1a" r={[0, 0, -0.35 - flap]} />
      <Sph p={[0, 0, 0]} s={[0.1, 0.08, 0.08]} c="#1a1a1a" />
    </group>
  );
};

/** Salju turun: butir salju putih turun ke bawah satu arah, melingkar
 *  (loop 90 f). Bukan goyangan acak. */
const Snowfall: React.FC<{ local: number; n?: number }> = ({ local, n = 14 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const x = -6 + ((i * 1.7) % 12);
      const z = -8 + ((i * 2.3) % 12);
      const fall = ((local * 0.09 + i * 0.37) % 1) * 9;
      return <SphBasic key={i} p={[x, 8.5 - fall, z]} s={[0.07, 0.07, 0.07]} c="#ffffff" op={0.9} />;
    })}
  </group>
);

/** Foreground organik dasar frame (PENGGANTI Parapet): semak bersalju,
 *  batu bersalju, pinus kecil, tunggul, gelondongan — berwarna dan
 *  bertekstur. Posisi DIUKUR dari still v2 #23: layar x ~= 459 +
 *  253 * worldX di z~5.2, jadi prop hanya utuh bila worldX dalam
 *  [-1.5, 2.0] dan z 4.9-5.4. */
const OrganicForeground: React.FC<{ local: number }> = ({ local }) => (
  <group>
    <Bush x={-1.4} z={5.3} s={1.0} />
    <Pine x={-1.0} z={5.3} s={0.4} />
    <Rock x={0.3} z={5.4} s={1.0} />
    <Stump3D x={1.05} z={5.3} s={0.75} />
    <Bush x={1.7} z={5.2} s={0.8} />
    <Rock x={-1.5} z={4.9} s={0.8} />
    <Pine x={-1.35} z={4.9} s={0.35} />
    <Bush x={1.6} z={4.9} s={0.7} />
    {void local}
  </group>
);

const CFGS: Cfg[] = [
  // S1 hook siang dingin: langit biru es, matahari pucat, hutan pinus
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [-7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S2 traktat 1783: bukit berkabut
  { skyTop: "#3a6fb0", skyHor: "#d8e4f0", fog: "#b0c8e0", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.0, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S3 klaim hutan yang sama
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [-7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S4 penebangan
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S5 Battle of Caribou: langit lebih gelap, salju deras
  { skyTop: "#2a5a9a", skyHor: "#c8d8e8", fog: "#98b8d8", sunPos: [7, 13, -55], sunR: 2.2, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.4, amb: 1.3, fogNear: 26, fogFar: 90 },
  // S6 tembakan di salju
  { skyTop: "#2a5a9a", skyHor: "#c8d8e8", fog: "#98b8d8", sunPos: [-7, 13, -55], sunR: 2.2, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.4, amb: 1.3, fogNear: 26, fogFar: 90 },
  // S7 McIntire diseret: jalan hutan bersalju
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S8 barisan milisi: benteng di kejauhan
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S9 di balik peta: langit tenang
  { skyTop: "#2a5a8a", skyHor: "#b8d0ec", fog: "#7a9ab8", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 26, fogFar: 90 },
  // S10 di balik foto: langit tenang
  { skyTop: "#2a5a8a", skyHor: "#b8d0ec", fog: "#7a9ab8", sunPos: [-8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 26, fogFar: 90 },
  // S11 api unggun senja: horizon hangat oranye
  { skyTop: "#3a5a8a", skyHor: "#f2c890", fog: "#b8a898", sunPos: [7, 10, -55], sunR: 2.6, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.5, amb: 1.3, fogNear: 26, fogFar: 90 },
  // S12 end card siang hangat
  { skyTop: "#2f6fb8", skyHor: "#e8d8b8", fog: "#a8c8e8", sunPos: [6, 12, -55], sunR: 2.8, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.5, amb: 1.3, fogNear: 26, fogFar: 90 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={11} z={-40} local={local} s={1.2} />
    <Cloud x={5} y={13} z={-45} local={local} s={0.9} />
    <SnowGround />
    <IceShimmer local={local} />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    <Hills x={5.0} z={-14} s={0.8} />
    <Pine x={-6.2} z={-3} s={1.2} />
    <Pine x={6.4} z={-3.5} s={1.1} />
    <Pine x={-4.2} z={-5} s={0.9} />
    <Pine x={4.4} z={-5.5} s={0.85} />
    <Pine x={0.5} z={-7} s={1.0} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <LogPile x={-2.2} z={-1} s={1.0} />
    <Stump3D x={3.2} z={-1} s={1.0} />
    <LogCabin x={-3.8} z={-6} s={0.8} local={local} rot={0.1} />
    <FlagPole x={4.8} z={-4} local={local} s={1.0} />
    <Crow local={local} delay={10} y={8} />
    <Crow local={local} delay={60} y={9.5} />
    <Snowfall local={local} />
    <Rock x={-3.2} z={2.5} s={1.2} />
    <Rock x={3.0} z={2} s={0.9} />
    <OrganicForeground local={local} />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
    <Cloud x={6} y={10} z={-45} local={local} s={1.0} />
    <SnowGround />
    <IceShimmer local={local} />
    <Hills x={-5.5} z={-13.5} s={1.2} />
    <Hills x={5.0} z={-14} s={1.0} />
    <Hills x={0} z={-15} s={0.9} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <Pine x={-4.2} z={-5} s={0.9} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <Stump3D x={0} z={-1.5} s={1.2} />
    <LogCabin x={4.4} z={-6} s={0.75} local={local} rot={-0.12} />
    <Crow local={local} delay={20} y={8.5} />
    <Snowfall local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={11} z={-40} local={local} s={1.1} />
    <SnowGround />
    <IceShimmer local={local} />
    <Hills x={5.0} z={-14} s={0.8} />
    {/* pinus putih BESAR di tengah — pohon yang diklaim kedua pihak */}
    <Pine x={0} z={-6} s={1.6} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <Pine x={-4.2} z={-5} s={0.9} />
    <Pine x={4.4} z={-5.5} s={0.85} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <LogPile x={-2.2} z={-1} s={1.0} />
    <Stump3D x={3.2} z={-1} s={1.0} />
    <Crow local={local} delay={30} y={9} />
    <Snowfall local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={4} y={12} z={-40} local={local} s={1.0} />
    <SnowGround />
    <IceShimmer local={local} />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    {/* pinus yang ditebang (kanan, tempat Yankee mengayun) */}
    <Pine x={3.5} z={-5} s={1.4} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={-4.2} z={-5} s={0.9} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <Bush x={-2.6} z={-2} s={1.0} />
    {/* gelondongan yang sudah ditebang + tunggul */}
    <LogPile x={-2.2} z={-0.5} s={1.1} />
    <Stump3D x={1.5} z={-1} s={1.0} />
    <LogPile x={3.0} z={0.5} s={0.9} />
    <Crow local={local} delay={15} y={8} />
    <Snowfall local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
    <SnowGround />
    <IceShimmer local={local} />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    {/* hutan rapat di kedua sisi; tengah terbuka untuk beruang */}
    <Pine x={-6.2} z={-3} s={1.2} />
    <Pine x={-5.0} z={-5} s={1.0} />
    <Pine x={6.4} z={-3.5} s={1.1} />
    <Pine x={5.2} z={-5} s={1.0} />
    <Pine x={-4.2} z={-7} s={0.9} />
    <Pine x={4.4} z={-7} s={0.85} />
    {/* semak tempat beruang bersembunyi */}
    <Bush x={-1.2} z={-2} s={1.3} />
    <Bush x={1.4} z={-2.5} s={1.2} />
    <LogPile x={-2.2} z={-1} s={1.0} />
    <Stump3D x={3.2} z={-1} s={1.0} />
    <Crow local={local} delay={10} y={8} />
    <Snowfall local={local} n={20} />
    <OrganicForeground local={local} />
  </group>
);

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
    <SnowGround />
    <IceShimmer local={local} />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    <Pine x={-6.2} z={-3} s={1.2} />
    <Pine x={6.4} z={-3.5} s={1.1} />
    <Pine x={-4.2} z={-5} s={0.9} />
    <Pine x={4.4} z={-5.5} s={0.85} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <LogPile x={-2.2} z={-1} s={1.0} />
    <Stump3D x={3.2} z={-1} s={1.0} />
    <Crow local={local} delay={10} y={8} />
    <Snowfall local={local} n={20} />
    <OrganicForeground local={local} />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
    <SnowGround />
    <IceShimmer local={local} />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    {/* jalan hutan: pinus berbaris di kedua sisi jalan */}
    <Pine x={-6.2} z={-3} s={1.1} />
    <Pine x={-5.5} z={-6} s={1.0} />
    <Pine x={6.4} z={-3.5} s={1.1} />
    <Pine x={5.8} z={-6} s={1.0} />
    <Pine x={-4.5} z={-8} s={0.9} />
    <Pine x={4.8} z={-8} s={0.9} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <LogPile x={-2.2} z={-1} s={0.9} />
    <Stump3D x={3.2} z={-1} s={0.9} />
    <Crow local={local} delay={10} y={8} />
    <Snowfall local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
    <SnowGround />
    <IceShimmer local={local} />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    {/* benteng kayu Fort Kent di kejauhan */}
    <Fort x={0} z={-7} s={1.0} local={local} />
    <Pine x={-6.2} z={-3} s={1.1} />
    <Pine x={6.4} z={-3.5} s={1.1} />
    <Pine x={-4.5} z={-5} s={0.9} />
    <Pine x={4.8} z={-5} s={0.9} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <LogPile x={-2.2} z={-1} s={0.9} />
    <Crow local={local} delay={10} y={8} />
    <Snowfall local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <SnowGround />
    <Hills x={0} z={-12} s={1.2} />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <SnowGround />
    <Hills x={0} z={-12} s={1.2} />
    <Pine x={-5} z={-6} s={0.9} />
    <Pine x={5} z={-6} s={0.9} />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={12} z={-40} local={local} s={1.1} />
    <Cloud x={5} y={11} z={-45} local={local} s={1.0} />
    <SnowGround />
    <IceShimmer local={local} />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    <Hills x={5.0} z={-14} s={0.8} />
    <LogCabin x={-4.2} z={-5} s={0.9} local={local} rot={0.1} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <Pine x={4.4} z={-5.5} s={0.85} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <LogPile x={-2.2} z={-1} s={1.0} />
    <Stump3D x={3.2} z={-1} s={1.0} />
    <FlagPole x={5.8} z={-4} local={local} s={1.0} />
    <Crow local={local} delay={10} y={8} />
    <Snowfall local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={12} z={-40} local={local} s={1.2} />
    <Cloud x={5} y={11} z={-45} local={local} s={1.0} />
    <SnowGround />
    <IceShimmer local={local} />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    <Hills x={5.0} z={-14} s={0.8} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <Pine x={-4.2} z={-5} s={0.9} />
    <Pine x={4.4} z={-5.5} s={0.85} />
    <LogCabin x={-4.5} z={-6} s={0.8} local={local} rot={0.1} />
    <FlagPole x={5.8} z={-4} local={local} s={1.0} />
    <Crow local={local} delay={10} y={8} />
    <Snowfall local={local} />
    <OrganicForeground local={local} />
  </group>
);

const WORLDS: React.FC<{ local: number; cfg: Cfg }>[] = [
  Scene1World, Scene2World, Scene3World, Scene4World, Scene5World,
  Scene6World, Scene7World, Scene8World, Scene9World, Scene10World,
  Scene11World, Scene12World,
];

const Inner: React.FC<{ scene: number; local: number }> = ({ scene, local }) => {
  const { camera, advance } = useThree();
  const cfg = CFGS[scene];
  const World = WORLDS[scene];
  const [warmHandle] = useState(() => delayRender("aroostook warmup"));
  useEffect(() => {
    const id = setTimeout(() => {
      advance(performance.now());
      continueRender(warmHandle);
    }, 0);
    return () => clearTimeout(id);
  }, [advance, warmHandle]);

  const cam = camera as THREE.PerspectiveCamera;
  cam.position.set(cfg.camPos[0], cfg.camPos[1], cfg.camPos[2]);
  cam.lookAt(cfg.camLook[0], cfg.camLook[1], cfg.camLook[2]);
  cam.fov = cfg.fov;
  cam.updateProjectionMatrix();

  return (
    <group>
      {/* Siang dingin: lampu kuat supaya salju terang tampil apa adanya. */}
      <ambientLight intensity={cfg.amb * 1.3} color="#fff4e0" />
      <hemisphereLight args={["#cfe4ff", "#8a9a6a", 0.85]} />
      <directionalLight position={cfg.dirPos} color={cfg.dirColor} intensity={cfg.dirInt * 1.3} />
      <World local={local} cfg={cfg} />
    </group>
  );
};

/** Dunia 3D untuk satu adegan. Dipakai Video50 di bawah overlay karakter. */
export const World3D: React.FC<{ scene: number; local: number }> = ({ scene, local }) => (
  <AbsoluteFill>
    <ThreeCanvas
      width={1080}
      height={1920}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 46, near: 0.2, far: 400, position: [0, 3.4, 16] }}
    >
      <Inner scene={scene} local={local} />
    </ThreeCanvas>
  </AbsoluteFill>
);
