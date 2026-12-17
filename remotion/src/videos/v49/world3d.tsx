// world3d.tsx — Dunia 3D 335-Year War (#23, Video49).
// 2D cartoon bean-head di atas dunia 3D yang detail, vertikal 9:16.
// Dipakai Video49 (12 adegan, durasi 60 detik, 1800 frame, 30 fps).
//
// Keputusan pendekatan (VISUAL-COMPARISON.md, 4 Des 2026):
// - HAPUS Parapet / fgBand motlab. TIDAK ADA pita gelap di dasar
//   frame. Foreground kembali organik ala v17: semak, batu, pinus,
//   rumput, batu pantai, gulungan tali, tong — berwarna, bertekstur.
// - Palet cerah SIANG HARI: langit biru, laut turquoise, pasir terang,
//   rumput hijau. Tidak ada adegan malam sama sekali.
// - Tekstur tanah TERANG (pasir v=200-255, rumput v=175-225, seperti
//   v17). Tanah berpola, bukit berlapis, bangunan berjendela.
// - Palet komplementer: biru laut lawan oranye Belanda. Motif berulang:
//   scroll/gulungan + bendera oranye-putih-biru (Prinsenvlag 1651).
// - JANGAN pakai prop kit GLB (folder public/bridge/ tidak ada, semua
//   404). Semua prop dibangun dari kode di sini: kapal Belanda, kapal
//   dagang, kapal Royalist, cottage, menara gereja, pinus, semak,
//   batu pantai, gulungan tali, tong, tiang bendera Prinsenvlag.
// - Kamera hampir selalu diam: satu posisi per adegan, tanpa pan/tilt/
//   tracking. Gerakan datang dari isi adegan (ombak, layar, bendera,
//   burung camar), bukan dari kamera.
//
// Komposisi lokal (Video49) — TIDAK untuk diunggah ke repo tanpa
// proses staging yang benar (lihat SKILL github_render_workflows).
// Render masih, bukan video. Karakter DOM di atas canvas 3D ini;
// kontak kaki di z = 0.
//

import * as THREE from "three";
import { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";

/* ------------------------------------------------------------------ */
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
const sandTex = () =>
  canvasTex("sand49", 256, 256, (g) => {
    g.fillStyle = "#eed9a8";
    g.fillRect(0, 0, 256, 256);
    const r = rng(49);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = r() < 0.5 ? "#e2c78f" : "#f7e8c4";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    for (let i = 0; i < 24; i++) {
      g.fillStyle = r() < 0.5 ? "#ffffff" : "#d8b98a";
      g.beginPath();
      g.arc(r() * 256, r() * 256, 2 + r() * 3, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Rumput pulau TERANG (nilai 175-225): hijau cerah berpola kotak
 *  ala Pig War v17 + bintik bunga kecil kuning/putih. */
const grassTex = () =>
  canvasTex("grass49", 256, 256, (g) => {
    g.fillStyle = "#8fce6a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(50);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        g.fillStyle = (x + y) % 2 === 0 ? "#86c763" : "#97d977";
        g.fillRect(x * 32, y * 32, 32, 32);
      }
    }
    for (let i = 0; i < 500; i++) {
      g.fillStyle = r() < 0.5 ? "#7ab85a" : "#a5e184";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    for (let i = 0; i < 18; i++) {
      g.fillStyle = r() < 0.5 ? "#ffd94a" : "#ffffff";
      g.beginPath();
      g.arc(r() * 256, r() * 256, 2.5, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Laut turquoise: biru-hijau cerah + garis ombak putih yang halus. */
const seaTex = () =>
  canvasTex("sea49", 256, 256, (g) => {
    g.fillStyle = "#2fb3c9";
    g.fillRect(0, 0, 256, 256);
    const r = rng(51);
    for (let i = 0; i < 30; i++) {
      g.strokeStyle = r() < 0.5 ? "#5fd4e2" : "#ffffff";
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

/** Awan siang: 3 bola putih tumpang-tindih (bukan satu pil datar —
 *  bug #8 Beer Flood). Melayang pelan ke satu arah. */
const Cloud: React.FC<{ x: number; y: number; z: number; local: number; s?: number }> = ({ x, y, z, local, s = 1 }) => (
  <group position={[x + drift(local, 0.8, 0.01), y, z]} scale={[s, s, s]}>
    <SphBasic p={[0, 0, 0]} s={[1.6, 0.8, 0.8]} c="#ffffff" op={0.95} />
    <SphBasic p={[-1.1, -0.15, 0]} s={[1.0, 0.6, 0.7]} c="#ffffff" op={0.95} />
    <SphBasic p={[1.2, -0.1, 0]} s={[1.1, 0.65, 0.7]} c="#f2f7ff" op={0.95} />
  </group>
);

/** Tanah 3 strip: pasir pantai depan, rumput pulau tengah, laut
 *  turquoise belakang. Tiga bidang terpisah, bukan satu slab. */
const Ground3Strips: React.FC = () => {
  const sand = useMemo(() => {
    const t = sandTex();
    t.repeat.set(8, 4);
    return t;
  }, []);
  const grass = useMemo(() => {
    const t = grassTex();
    t.repeat.set(8, 4);
    return t;
  }, []);
  const sea = useMemo(() => {
    const t = seaTex();
    t.repeat.set(8, 2);
    return t;
  }, []);
  return (
    <group>
      {/* pasir pantai depan (z 3..17) */}
      <mesh position={[0, 0.03, 10]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", sand)}>
        <planeGeometry args={[140, 14]} />
      </mesh>
      {/* rumput pulau tengah (z -9..9) */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", grass)}>
        <planeGeometry args={[140, 18]} />
      </mesh>
      {/* laut turquoise belakang (z -16..-8) */}
      <mesh position={[0, -0.03, -12]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", sea)}>
        <planeGeometry args={[140, 8]} />
      </mesh>
    </group>
  );
};

/** Kilau ombak: garis putih tipis yang hanyut ke satu arah. */
const SeaShimmer: React.FC<{ local: number }> = ({ local }) => (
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

/** Batu pantai: abu-beige terang, bukan abu gelap. */
const Rock: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <Sph p={[x, 0.12 * s, z]} s={[0.4 * s, 0.24 * s, 0.32 * s]} c="#b8ab90" />
);

/** Semak hijau: 3 bola tumpang-tindih + bunga kecil. */
const Bush: React.FC<{ x: number; z: number; s?: number; snow?: boolean }> = ({ x, z, s = 1, snow = false }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 0.35, 0]} s={[0.55, 0.4, 0.5]} c={snow ? "#dfe8e4" : "#4a9a3a"} />
    <Sph p={[-0.4, 0.28, 0.1]} s={[0.38, 0.3, 0.35]} c={snow ? "#eef4f0" : "#5cb84a"} />
    <Sph p={[0.4, 0.28, -0.05]} s={[0.38, 0.3, 0.35]} c={snow ? "#eef4f0" : "#3d8a30"} />
    {!snow && <Sph p={[0.15, 0.62, 0.3]} s={[0.08, 0.08, 0.08]} c="#ffd94a" />}
    {!snow && <Sph p={[-0.3, 0.55, 0.35]} s={[0.07, 0.07, 0.07]} c="#ffffff" />}
  </group>
);

/** Pinus: batang + 3 tajuk hijau berlapis. */
const Pine: React.FC<{ x: number; z: number; s?: number; snow?: boolean }> = ({ x, z, s = 1, snow = false }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 0.7, 0]} s={[0.16, 0.22, 1.4, 0]} c="#6a4a2a" seg={8} />
    <Cone p={[0, 2.0, 0]} s={[1.1, 1.8, 1.1]} c={snow ? "#3d7a52" : "#2e7a2e"} seg={8} />
    <Cone p={[0, 3.1, 0]} s={[0.85, 1.5, 0.85]} c={snow ? "#4a8a5e" : "#358a34"} seg={8} />
    <Cone p={[0, 4.1, 0]} s={[0.55, 1.1, 0.55]} c={snow ? "#5a9a6e" : "#3d9a3a"} seg={8} />
    {snow && <Cone p={[0, 4.35, 0]} s={[0.5, 0.5, 0.5]} c="#ffffff" seg={8} />}
  </group>
);

/** Rumpun rumput: 3 kerucut hijau kecil. */
const GrassTuft: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cone p={[-0.18, 0.25, 0]} s={[0.12, 0.5, 0.12]} c="#5cb84a" seg={6} />
    <Cone p={[0, 0.3, 0.05]} s={[0.13, 0.6, 0.13]} c="#4a9a3a" seg={6} />
    <Cone p={[0.18, 0.25, -0.05]} s={[0.12, 0.5, 0.12]} c="#6cc45a" seg={6} />
  </group>
);

/** Bintang laut oranye (foreground pantai): 5 lengan. */
const Starfish: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0.06, z]} scale={[s, s, s]} rotation={[-Math.PI / 2, 0, 0.5]}>
    <mesh material={lam("#e8641c")}>
      <shapeGeometry args={[(() => { const sh = new THREE.Shape(); for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const a2 = ((i + 0.5) / 5) * Math.PI * 2; const x1 = Math.cos(a) * 0.35, y1 = Math.sin(a) * 0.35, x2 = Math.cos(a2) * 0.14, y2 = Math.sin(a2) * 0.14; if (i === 0) sh.moveTo(x1, y1); else sh.lineTo(x1, y1); sh.lineTo(x2, y2); } sh.closePath(); return sh; })()]} />
    </mesh>
    <Sph p={[0, 0.02, 0]} s={[0.08, 0.05, 0.08]} c="#ffd94a" />
  </group>
);

/** Rumput laut hijau di pasir: 3 helai melengkung. */
const Seaweed: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[-0.2, 0.25, 0]} s={[0.1, 0.5, 0.06]} c="#2e7a4a" r={[0, 0, 0.25]} />
    <B p={[0, 0.3, 0]} s={[0.1, 0.6, 0.06]} c="#3d9a5a" />
    <B p={[0.2, 0.25, 0]} s={[0.1, 0.5, 0.06]} c="#2e7a4a" r={[0, 0, -0.25]} />
  </group>
);

/** Gulungan tali (foreground organik): 2 silinder datar cokelat muda
 *  + ujung tali melingkar. */
const RopeCoil: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 0.14, 0]} s={[0.5, 0.55, 0.28, 0]} c="#c9a95a" seg={14} />
    <Cyl p={[0, 0.3, 0]} s={[0.36, 0.42, 0.18, 0]} c="#d8b96a" seg={14} />
    <Cyl p={[0, 0.42, 0]} s={[0.16, 0.2, 0.12, 0]} c="#8a6a3a" seg={10} />
    <B p={[0.55, 0.08, 0.2]} s={[0.5, 0.06, 0.08]} c="#c9a95a" r={[0, 0.4, 0]} />
  </group>
);

/** Kerang di pasir: setengah bola putih-merah muda. */
const Shell: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 0.08, 0]} s={[0.22, 0.12, 0.18]} c="#f2d8d8" />
    <Sph p={[0, 0.1, 0]} s={[0.14, 0.08, 0.12]} c="#ffffff" />
  </group>
);

/** Tong kayu (motif ala v42, warna lebih terang siang). */
const Barrel3D: React.FC<{ x: number; z: number; s?: number; lying?: boolean; y?: number }> = ({ x, z, s = 1, lying = false, y = 0 }) => (
  <group position={[x, y, z]} scale={[s, s, s]} rotation={lying ? [0, 0, Math.PI / 2 - 0.12] : [0, 0, 0]}>
    <Cyl p={[0, 0.55, 0]} s={[0.42, 0.46, 1.0, 0]} c="#8a6238" seg={14} map={woodTex()} />
    <Cyl p={[0, 0.55, 0]} s={[0.47, 0.48, 0.35, 0]} c="#8a6238" seg={14} map={woodTex()} />
    {[-0.3, -0.15, 0, 0.15, 0.3].map((dx, i) => (
      <B key={i} p={[dx, 0.55, 0.44]} s={[0.03, 1.0, 0.03]} c="#5a3a20" />
    ))}
    <Cyl p={[0, 0.95, 0]} s={[0.49, 0.49, 0.09, 0]} c="#3a3a34" seg={14} />
    <Cyl p={[0, 0.55, 0]} s={[0.51, 0.51, 0.09, 0]} c="#3a3a34" seg={14} />
    <Cyl p={[0, 0.15, 0]} s={[0.49, 0.49, 0.09, 0]} c="#3a3a34" seg={14} />
    <Cyl p={[0, 1.06, 0]} s={[0.4, 0.4, 0.06, 0]} c="#5a3a20" seg={14} />
    <B p={[-0.38, 0.55, 0.44]} s={[0.07, 0.9, 0.04]} c="#ffe9b0" />
  </group>
);

/* ------------------------------------------------------------------ */
/* Prop Scilly — semua dibangun dari kode.                             */
/* Motif: KAPAL BELANDA (lambung + layar + bendera oranye-putih-biru) */
/* + SCROLL (di Video49, 2D) + BENDERA Prinsenvlag + PULAU SCILLY.    */
/* Acuan anatomy: kapal perang Belanda 1651 (anatomy/dutch-warship).  */
/* Acuan Hairline: hairline-dutch-ship (kapal + pulau).                */
/* ------------------------------------------------------------------ */

const ORANGE = "#e8641c";
const PRINCE_BLUE = "#1d4a8a";
const SAIL = "#f5eeda";
const HULL = "#6a4a2a";
const HULL_DARK = "#4a3220";

/** Bendera Prinsenvlag 1651: tiga garis oranye-putih-biru.
 *  flutter = kibaran ke arah angin yang sama sepanjang video. */
const PrinceFlag: React.FC<{ x: number; y: number; z: number; local: number; s?: number }> = ({ x, y, z, local, s = 1 }) => {
  const flutter = Math.sin(local * 0.12) * 0.06;
  return (
    <group position={[x, y, z]} scale={[s, s, s]} rotation={[0, 0, flutter]}>
      <B p={[0.55, 0.18, 0]} s={[1.1, 0.18, 0.04]} c={ORANGE} />
      <B p={[0.55, 0, 0]} s={[1.1, 0.18, 0.04]} c="#f5f2ea" />
      <B p={[0.55, -0.18, 0]} s={[1.1, 0.18, 0.04]} c={PRINCE_BLUE} />
    </group>
  );
};

/** Kapal perang Belanda 1651 (anatomy fig): lambung kayu + haluan +
 *  buritan tinggi + 2 tiang + 3 layar persegi krem + bendera
 *  Prinsenvlag di tiang utama. bob = kapal naik-turun pelan di ombak
 *  (gerakan air, maksud jelas). */
const DutchShip: React.FC<{ x: number; z: number; local: number; s?: number; rot?: number }> = ({ x, z, local, s = 1, rot = 0 }) => {
  const bob = Math.sin(local * 0.06) * 0.07;
  const roll = Math.sin(local * 0.06 + 1) * 0.02;
  return (
    <group position={[x, bob, z]} scale={[s, s, s]} rotation={[0, rot, roll]}>
      {/* lambung: badan + haluan meruncing + buritan tinggi */}
      <B p={[0, 0.55, 0]} s={[3.6, 0.9, 1.1]} c={HULL} map={woodTex()} />
      <B p={[1.95, 0.55, 0]} s={[0.5, 0.7, 0.9]} c={HULL_DARK} r={[0, 0, 0.35]} />
      <B p={[-1.85, 0.85, 0]} s={[0.6, 1.0, 1.0]} c={HULL} />
      <B p={[-1.85, 1.45, 0]} s={[0.55, 0.25, 0.95]} c={HULL_DARK} />
      {/* garis oranye di lambung + lubang meriam */}
      <B p={[0, 0.75, 0.56]} s={[3.4, 0.12, 0.04]} c={ORANGE} />
      {[-1.2, -0.4, 0.4, 1.2].map((dx, i) => (
        <Sph key={i} p={[dx, 0.45, 0.56]} s={[0.09, 0.09, 0.05]} c="#1a1410" />
      ))}
      {/* dek + pagar buritan */}
      <B p={[0, 1.05, 0]} s={[3.4, 0.1, 1.0]} c="#9a7040" />
      <B p={[-1.85, 1.75, 0.45]} s={[0.5, 0.3, 0.06]} c={ORANGE} />
      {/* tiang utama + tiang depan */}
      <Cyl p={[0.3, 2.4, 0]} s={[0.08, 0.1, 2.8, 0]} c="#4a3220" seg={8} />
      <Cyl p={[-1.3, 2.1, 0]} s={[0.07, 0.09, 2.2, 0]} c="#4a3220" seg={8} />
      {/* layar persegi krem: 2 di tiang utama, 1 di tiang depan */}
      <B p={[0.3, 3.3, 0]} s={[1.7, 1.1, 0.06]} c={SAIL} />
      <B p={[0.3, 2.2, 0]} s={[1.4, 0.9, 0.06]} c={SAIL} />
      <B p={[-1.3, 2.9, 0]} s={[1.2, 0.9, 0.06]} c={SAIL} />
      {/* jahitan layar: garis horizontal + vertikal supaya layar tidak
          terbaca sebagai kotak putih polos */}
      <B p={[0.3, 3.3, 0.04]} s={[1.7, 0.05, 0.02]} c="#d8c9a0" />
      <B p={[0.3, 3.3, 0.04]} s={[0.05, 1.1, 0.02]} c="#d8c9a0" />
      <B p={[0.3, 2.2, 0.04]} s={[1.4, 0.05, 0.02]} c="#d8c9a0" />
      <B p={[-1.3, 2.9, 0.04]} s={[1.2, 0.05, 0.02]} c="#d8c9a0" />
      {/* tali layar */}
      <B p={[0.3, 3.9, 0]} s={[1.9, 0.05, 0.04]} c="#3a2a18" />
      <B p={[0.3, 2.75, 0]} s={[1.6, 0.05, 0.04]} c="#3a2a18" />
      {/* bendera Prinsenvlag di puncak tiang utama */}
      <PrinceFlag x={0.3} y={3.95} z={0} local={local} s={0.8} />
      {/* bendera kecil oranye di haluan */}
      <B p={[2.15, 1.35, 0]} s={[0.5, 0.22, 0.04]} c={ORANGE} />
    </group>
  );
};

/** Kapal dagang Belanda: lebih kecil, 1 tiang, peti muatan di dek. */
const MerchantShip: React.FC<{ x: number; z: number; local: number; s?: number; rot?: number }> = ({ x, z, local, s = 1, rot = 0 }) => {
  const bob = Math.sin(local * 0.06 + 2) * 0.06;
  return (
    <group position={[x, bob, z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 0.5, 0]} s={[2.6, 0.8, 1.0]} c={HULL} map={woodTex()} />
      <B p={[1.45, 0.5, 0]} s={[0.4, 0.6, 0.8]} c={HULL_DARK} r={[0, 0, 0.35]} />
      <B p={[0, 0.95, 0]} s={[2.4, 0.1, 0.9]} c="#9a7040" />
      {/* peti muatan */}
      <B p={[-0.6, 1.25, 0.2]} s={[0.55, 0.5, 0.55]} c="#c9a95a" />
      <B p={[0.1, 1.2, -0.2]} s={[0.5, 0.4, 0.5]} c="#b8934a" />
      <B p={[-0.6, 1.5, 0.2]} s={[0.45, 0.12, 0.45]} c="#8a6a3a" />
      <Cyl p={[0.7, 2.0, 0]} s={[0.07, 0.09, 2.2, 0]} c="#4a3220" seg={8} />
      <B p={[0.7, 2.7, 0]} s={[1.3, 0.9, 0.06]} c={SAIL} />
      <B p={[0.7, 1.8, 0]} s={[1.1, 0.7, 0.06]} c={SAIL} />
      <PrinceFlag x={0.7} y={3.2} z={0} local={local} s={0.6} />
    </group>
  );
};

/** Kapal Royalist: lambung gelap + bendera merah gelap (bukan
 *  Prinsenvlag — Royalist bukan Belanda). */
const RoyalistShip: React.FC<{ x: number; z: number; local: number; s?: number; rot?: number }> = ({ x, z, local, s = 1, rot = 0 }) => {
  const bob = Math.sin(local * 0.06 + 4) * 0.06;
  return (
    <group position={[x, bob, z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 0.5, 0]} s={[2.8, 0.8, 1.0]} c="#3a2a22" />
      <B p={[1.55, 0.5, 0]} s={[0.4, 0.6, 0.8]} c="#241a14" r={[0, 0, 0.35]} />
      <B p={[0, 0.95, 0]} s={[2.6, 0.1, 0.9]} c="#5a4632" />
      <B p={[0, 0.7, 0.51]} s={[2.6, 0.12, 0.04]} c="#a81e2a" />
      <Cyl p={[0.4, 2.1, 0]} s={[0.07, 0.09, 2.4, 0]} c="#241a14" seg={8} />
      <B p={[0.4, 2.8, 0]} s={[1.4, 1.0, 0.06]} c="#d8c9a0" />
      <B p={[0.4, 1.9, 0]} s={[1.2, 0.8, 0.06]} c="#d8c9a0" />
      <group position={[0.4, 3.4, 0]} rotation={[0, 0, Math.sin(local * 0.12) * 0.06]}>
        <B p={[0.5, 0, 0]} s={[1.0, 0.5, 0.04]} c="#a81e2a" />
      </group>
    </group>
  );
};

/** Cottage Scilly: dinding putih + atap batu tulis + jendela kuning
 *  menyala + pintu biru + cerobong. */
const Cottage: React.FC<{ x: number; z: number; s?: number; rot?: number }> = ({ x, z, s = 1, rot = 0 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
    <B p={[0, 1.0, 0]} s={[2.4, 2.0, 1.8]} c="#f5f2ea" />
    <Cone p={[0, 2.6, 0]} s={[1.9, 1.2, 1.9]} c="#5a6a7a" r={[0, Math.PI / 4, 0]} seg={4} />
    <B p={[0.7, 3.0, 0.3]} s={[0.3, 0.9, 0.3]} c="#b8a894" />
    <B p={[-0.6, 1.0, 0.92]} s={[0.45, 0.55, 0.06]} c="#ffd94a" />
    <B p={[0.6, 1.0, 0.92]} s={[0.45, 0.55, 0.06]} c="#ffd94a" />
    <B p={[-0.6, 1.0, 0.92]} s={[0.06, 0.55, 0.07]} c="#3a2a18" />
    <B p={[0.6, 1.0, 0.92]} s={[0.06, 0.55, 0.07]} c="#3a2a18" />
    <B p={[0, 0.7, 0.92]} s={[0.55, 1.4, 0.06]} c={PRINCE_BLUE} />
    <Sph p={[0.45, 0.7, 0.96]} s={[0.05, 0.05, 0.05]} c="#ffd94a" />
    {/* rim cahaya matahari di tepi atap */}
    <B p={[0, 2.05, 0.95]} s={[2.0, 0.07, 0.06]} c="#ffe9b0" />
  </group>
);

/** Menara gereja pulau: batu terang + atap runcing + jendela. */
const ChurchTower: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 1.6, 0]} s={[1.2, 3.2, 1.2]} c="#d8cdb8" />
    <Cone p={[0, 3.8, 0]} s={[0.95, 1.2, 0.95]} c="#5a6a7a" seg={4} />
    <B p={[0, 1.8, 0.62]} s={[0.35, 0.6, 0.06]} c="#ffd94a" />
    <B p={[0, 2.6, 0.62]} s={[0.3, 0.3, 0.06]} c="#3a2a18" />
    <B p={[0, 0.5, 0.62]} s={[0.5, 1.0, 0.06]} c={PRINCE_BLUE} />
  </group>
);

/** Pulau jauh di horizon: bukit hijau berlapis + cottage kecil. */
const FarIsland: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 0.1, 0]} s={[2.2, 0.7, 1.0]} c="#6ab84a" />
    <Sph p={[-1.4, 0.15, 0]} s={[1.2, 0.55, 0.8]} c="#5aa83e" />
    <Sph p={[1.5, 0.1, 0]} s={[1.0, 0.45, 0.8]} c="#7ac85a" />
    <B p={[0.3, 0.75, 0]} s={[0.5, 0.4, 0.4]} c="#f5f2ea" />
    <Cone p={[0.3, 1.1, 0]} s={[0.4, 0.3, 0.4]} c="#5a6a7a" seg={4} />
  </group>
);

/** Tiang bendera pulau: tiang + Prinsenvlag besar berkibar. */
const FlagPole: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 2.2, 0]} s={[0.07, 0.09, 4.4, 0]} c="#6a4a2a" seg={8} />
    <Sph p={[0, 4.5, 0]} s={[0.12, 0.12, 0.12]} c="#d8b25a" />
    <PrinceFlag x={0} y={3.9} z={0} local={local} s={1.0} />
  </group>
);

/** Burung camar: terbang kiri ke kanan, busur naik-turun satu kali
 *  (bukan osilasi), sayap mengepak searah gerak. */
const Gull: React.FC<{ local: number; delay?: number; y?: number }> = ({ local, delay = 0, y = 7 }) => {
  const t = Math.max(0, Math.min(1, (local - delay) / 140));
  if (t <= 0) return null;
  const x = -8 + t * 16;
  const yy = y - Math.sin(t * Math.PI) * 1.0;
  const flap = t < 1 ? Math.sin(t * Math.PI * 8) * 0.3 : 0;
  return (
    <group position={[x, yy, -14]}>
      <B p={[-0.25, 0, 0]} s={[0.5, 0.05, 0.1]} c="#ffffff" r={[0, 0, 0.35 + flap]} />
      <B p={[0.25, 0, 0]} s={[0.5, 0.05, 0.1]} c="#ffffff" r={[0, 0, -0.35 - flap]} />
      <Sph p={[0, 0, 0]} s={[0.1, 0.08, 0.08]} c="#ffffff" />
    </group>
  );
};

/** Riak di garis pantai: cincin putih yang membesar ke arah pantai,
 *  lalu hilang — ombak datang, bukan mengambang. */
const ShoreRipple: React.FC<{ local: number }> = ({ local }) => {
  const t = ((local % 60) / 60);
  return (
    <mesh position={[-2, 0.09, 5.5]} rotation={[-Math.PI / 2, 0, 0]} material={basic("#ffffff", 0.5 * (1 - t), THREE.DoubleSide)}>
      <ringGeometry args={[1.0 * t + 0.1, 1.15 * t + 0.15, 32]} />
    </mesh>
  );
};

/** Latar interior hangat (S6 meja kertas + S8 meja Duncan): dinding
 *  krem SETINGGI FRAME + jendela dengan laut + lantai kayu terang.
 *  Dinding menutup seluruh frame (tidak ada pita biru di atas).
 *  Meja + kertas digambar 2D di Video49. */
const InteriorBackdrop: React.FC<{ local: number }> = ({ local }) => (
  <group>
    <color attach="background" args={["#e8d5a8"]} />
    {/* dinding krem setinggi frame */}
    <B p={[0, 5.0, -8]} s={[26, 12, 0.6]} c="#e8d5a8" />
    {/* lantai kayu terang */}
    <mesh position={[0, 0, 2]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", woodTex())}>
      <planeGeometry args={[40, 20]} />
    </mesh>
    {/* jendela kiri: laut + langit cerah di luar (utuh di frame) */}
    <B p={[-3.9, 3.6, -7.6]} s={[2.4, 2.8, 0.1]} c="#f5f2ea" />
    <B p={[-3.9, 3.6, -7.55]} s={[2.0, 2.4, 0.08]} c="#2fb3c9" />
    <B p={[-3.9, 4.1, -7.5]} s={[2.0, 1.0, 0.08]} c="#7ec8e8" />
    <B p={[-3.9, 3.6, -7.45]} s={[0.12, 2.4, 0.06]} c="#f5f2ea" />
    <B p={[-3.9, 3.6, -7.45]} s={[2.0, 0.12, 0.06]} c="#f5f2ea" />
    {/* jendela kanan */}
    <B p={[3.9, 3.6, -7.6]} s={[2.4, 2.8, 0.1]} c="#f5f2ea" />
    <B p={[3.9, 3.6, -7.55]} s={[2.0, 2.4, 0.08]} c="#2fb3c9" />
    <B p={[3.9, 4.1, -7.5]} s={[2.0, 1.0, 0.08]} c="#7ec8e8" />
    <B p={[3.9, 3.6, -7.45]} s={[0.12, 2.4, 0.06]} c="#f5f2ea" />
    <B p={[3.9, 3.6, -7.45]} s={[2.0, 0.12, 0.06]} c="#f5f2ea" />
    {void local}
  </group>
);

/** Foreground organik dasar frame (PENGGANTI Parapet): semak, batu,
 *  pinus kecil, rumput, gulungan tali, tong, kerang, bintang laut,
 *  rumput laut — berwarna dan bertekstur, tone sesuai adegan (pasir
 *  pantai / rumput pulau). Posisi z 4.7-5.5 supaya prop UTUH di dalam
 *  frame bawah (bukan setengah terpotong di tepi). */
/** Foreground organik dasar frame (PENGGANTI Parapet): semak, batu,
 *  pinus kecil, rumput, gulungan tali, tong, kerang, bintang laut,
 *  rumput laut — berwarna dan bertekstur, tone sesuai adegan (pasir
 *  pantai / rumput pulau). Posisi x |<=1.9 dan z 3.7-4.5 supaya prop
 *  UTUH di dalam frame bawah (kamera portrait: setengah lebar tampak
 *  di z~4 hanya ~2.4 unit; prop di |x|>2 terpotong tepi). */
/** Foreground organik dasar frame (PENGGANTI Parapet): semak, batu,
 *  rumput, gulungan tali, tong, kerang, bintang laut, rumput laut —
 *  berwarna dan bertekstur, tone sesuai adegan (pasir pantai / rumput
 *  pulau). Posisi DIUKUR dari still v2: layar x ~= 459 + 253 * worldX
 *  di z~5.2, jadi prop hanya utuh bila worldX dalam [-1.5, 2.0] dan
 *  z 4.9-5.4 (lebih jauh = lebih tinggi di frame dan menabrak kaki
 *  karakter; lebih dekat = terpotong tepi bawah). */
const OrganicForeground: React.FC<{ local: number; tone?: "beach" | "grass" }> = ({ local, tone = "beach" }) => (
  <group>
    {tone === "beach" ? (
      <>
        <GrassTuft x={-1.4} z={5.3} s={1.0} />
        <Bush x={-0.5} z={5.2} s={0.9} />
        <Rock x={0.4} z={5.4} s={1.0} />
        <Shell x={1.2} z={5.3} s={1.0} />
        <Starfish x={1.6} z={5.2} s={0.8} />
        <Seaweed x={-1.2} z={4.9} s={0.9} />
        <RopeCoil x={-0.2} z={4.9} s={1.0} />
        <Shell x={0.8} z={4.9} s={1.0} />
        <Shell x={1.7} z={4.9} s={0.9} />
        <Starfish x={-1.5} z={4.9} s={0.8} />
      </>
    ) : (
      <>
        <Bush x={-1.4} z={5.3} s={1.0} />
        <GrassTuft x={-0.5} z={5.2} s={1.1} />
        <Rock x={0.4} z={5.4} s={1.0} />
        <RopeCoil x={1.2} z={5.3} s={1.0} />
        <Bush x={1.9} z={5.2} s={0.8} />
        <Rock x={-1.2} z={4.9} s={0.9} />
        <GrassTuft x={-0.2} z={4.9} s={1.0} />
        <Shell x={0.8} z={4.9} s={0.9} />
        <Starfish x={1.7} z={4.9} s={0.8} />
        <Rock x={-1.5} z={4.9} s={0.8} />
      </>
    )}
    {void local}
  </group>
);

const CFGS: Cfg[] = [
  // S1 hook siang cerah: langit biru, matahari, laut + kapal di horizon
  { skyTop: "#2f7fd0", skyHor: "#cfe8f7", fog: "#9fd0ea", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S2 skuadron mendekat
  { skyTop: "#2f7fd0", skyHor: "#cfe8f7", fog: "#9fd0ea", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.0, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S3 perampasan di laut
  { skyTop: "#2a76c4", skyHor: "#c8e4f5", fog: "#9fd0ea", sunPos: [-7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S4 pantai Scilly, tuntutan
  { skyTop: "#2f7fd0", skyHor: "#cfe8f7", fog: "#9fd0ea", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S5 armada Inggris datang
  { skyTop: "#2f7fd0", skyHor: "#cfe8f7", fog: "#9fd0ea", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S6 interior hangat (meja kertas)
  { skyTop: "#e8d5a8", skyHor: "#f5e8c8", fog: "#d8c49a", sunPos: [8, 12, -55], sunR: 2.0, sunColor: "#ffe9b0", camPos: [0, 3.0, 12], camLook: [0, 1.6, -4], fov: 46, dirColor: "#ffe9b0", dirPos: [4, 10, 6], dirInt: 1.4, amb: 1.3, fogNear: 22, fogFar: 80 },
  // S7 pulau berganti musim (siang cerah, warna musim di prop)
  { skyTop: "#2f7fd0", skyHor: "#cfe8f7", fog: "#9fd0ea", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S8 interior hangat (meja Duncan 1985)
  { skyTop: "#e8d5a8", skyHor: "#f5e8c8", fog: "#d8c49a", sunPos: [-8, 12, -55], sunR: 2.0, sunColor: "#ffe9b0", camPos: [0, 3.0, 12], camLook: [0, 1.6, -4], fov: 46, dirColor: "#ffe9b0", dirPos: [4, 10, 6], dirInt: 1.4, amb: 1.3, fogNear: 22, fogFar: 80 },
  // S9 di balik peta: langit cerah + tanah tenang
  { skyTop: "#2a5a8a", skyHor: "#b8d0ec", fog: "#7a9ab8", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 26, fogFar: 90 },
  // S10 di balik foto: interior hangat terang
  { skyTop: "#e8d5a8", skyHor: "#f5e8c8", fog: "#d8c49a", sunPos: [-8, 12, -55], sunR: 1.8, sunColor: "#ffe9b0", camPos: [0, 3.0, 12], camLook: [0, 1.4, -4], fov: 46, dirColor: "#ffe9b0", dirPos: [4, 10, 6], dirInt: 1.4, amb: 1.2, fogNear: 22, fogFar: 80 },
  // S11 upacara 1986 siang cerah
  { skyTop: "#2f7fd0", skyHor: "#d8ecf8", fog: "#9fd0ea", sunPos: [7, 13, -55], sunR: 2.6, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S12 end card siang hangat
  { skyTop: "#2f7fd0", skyHor: "#cfe8f7", fog: "#9fd0ea", sunPos: [6, 12, -55], sunR: 2.8, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.5, amb: 1.3, fogNear: 26, fogFar: 90 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={11} z={-40} local={local} s={1.2} />
    <Cloud x={5} y={13} z={-45} local={local} s={0.9} />
    <Ground3Strips />
    <SeaShimmer local={local} />
    <ShoreRipple local={local} />
    <FarIsland x={-5.5} z={-13.5} s={1.0} />
    <FarIsland x={5.0} z={-14} s={0.8} />
    <DutchShip x={-1.5} z={-11} local={local} s={1.15} />
    <DutchShip x={3.2} z={-12.5} local={local} s={0.9} rot={0.15} />
    <MerchantShip x={-5.5} z={-10.5} local={local} s={0.8} rot={-0.1} />
    <Cottage x={-4.2} z={-5} s={0.9} rot={0.1} />
    <Cottage x={4.4} z={-5.5} s={0.85} rot={-0.12} />
    <ChurchTower x={0.5} z={-7} s={0.9} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <FlagPole x={5.8} z={-4} local={local} s={1.0} />
    <Gull local={local} delay={10} y={8} />
    <Gull local={local} delay={60} y={9.5} />
    <Rock x={-3.2} z={2.5} s={1.2} />
    <Rock x={3.0} z={2} s={0.9} />
    <OrganicForeground local={local} tone="beach" />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
    <Cloud x={6} y={10} z={-45} local={local} s={1.0} />
    <Ground3Strips />
    <SeaShimmer local={local} />
    <FarIsland x={-5.5} z={-13.5} s={1.0} />
    <FarIsland x={5.0} z={-14} s={0.8} />
    {/* skuadron mendekat: 3 kapal Belanda berlayar dari kiri */}
    <DutchShip x={-4.5} z={-11} local={local} s={1.2} />
    <DutchShip x={-0.5} z={-12} local={local} s={1.0} />
    <DutchShip x={3.5} z={-11.5} local={local} s={0.9} rot={0.1} />
    <Cottage x={-4.2} z={-5} s={0.9} rot={0.1} />
    <ChurchTower x={0.5} z={-7} s={0.9} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <FlagPole x={5.8} z={-4} local={local} s={1.0} />
    <Gull local={local} delay={20} y={8.5} />
    <OrganicForeground local={local} tone="beach" />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={11} z={-40} local={local} s={1.1} />
    <Ground3Strips />
    <SeaShimmer local={local} />
    <FarIsland x={5.0} z={-14} s={0.8} />
    {/* kapal Royalist MENDEKAT ke kapal dagang (grappling): posisi
        kapal Royalist bergeser ke arah dagang selama adegan */}
    <RoyalistShip x={-2.2} z={-10.5} local={local} s={1.1} />
    <MerchantShip x={1.8} z={-10} local={local} s={1.0} rot={-0.08} />
    <DutchShip x={5.5} z={-12.5} local={local} s={0.85} rot={0.15} />
    <Cottage x={-4.2} z={-5} s={0.9} rot={0.1} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <Gull local={local} delay={30} y={9} />
    <OrganicForeground local={local} tone="beach" />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={4} y={12} z={-40} local={local} s={1.0} />
    <Ground3Strips />
    <SeaShimmer local={local} />
    <ShoreRipple local={local} />
    <DutchShip x={-3.5} z={-11} local={local} s={1.0} />
    <DutchShip x={1.5} z={-12.5} local={local} s={0.85} />
    <Cottage x={-4.2} z={-5} s={0.9} rot={0.1} />
    <Cottage x={4.4} z={-5.5} s={0.85} rot={-0.12} />
    <ChurchTower x={0.5} z={-7} s={0.9} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <FlagPole x={5.8} z={-4} local={local} s={1.0} />
    {/* tong digeser ke x -2.1 (ronde 5): di -2.8 tepi kiri tong
        terpotong frame. */}
    <Barrel3D x={-2.1} z={0.5} s={1.0} />
    <RopeCoil x={-3.6} z={1.4} s={1.0} />
    <Gull local={local} delay={15} y={8} />
    <OrganicForeground local={local} tone="grass" />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Bendera putih berkibar di kapal Royalist (menyerah): kapal
  // Inggris Blake datang dari kanan, kapal Belanda berlayar pulang
  // ke kiri (posisi bergeser selama adegan).
  const sailHome = Math.min(1, local / 100) * 1.5;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
      <Ground3Strips />
      <SeaShimmer local={local} />
      <FarIsland x={-5.5} z={-13.5} s={1.0} />
      {/* kapal Inggris Blake: lambung gelap + bendera St George
          (salib merah di putih) */}
      <group position={[4.2, Math.sin(local * 0.06 + 1) * 0.06, -11]}>
        <B p={[0, 0.5, 0]} s={[3.0, 0.85, 1.0]} c="#3a2a22" />
        <B p={[1.65, 0.5, 0]} s={[0.4, 0.6, 0.8]} c="#241a14" r={[0, 0, 0.35]} />
        <B p={[0, 0.95, 0]} s={[2.8, 0.1, 0.9]} c="#5a4632" />
        <Cyl p={[0.4, 2.1, 0]} s={[0.07, 0.09, 2.4, 0]} c="#241a14" seg={8} />
        <B p={[0.4, 2.8, 0]} s={[1.4, 1.0, 0.06]} c="#f5f2ea" />
        <B p={[0.4, 2.8, 0.07]} s={[1.4, 0.18, 0.04]} c="#a81e2a" />
        <B p={[0.4, 2.8, 0.07]} s={[0.18, 1.0, 0.04]} c="#a81e2a" />
        <group position={[0.4, 3.5, 0]} rotation={[0, 0, Math.sin(local * 0.12) * 0.06]}>
          <B p={[0.5, 0, 0]} s={[1.0, 0.5, 0.04]} c="#f5f2ea" />
          <B p={[0.5, 0, 0.01]} s={[1.0, 0.1, 0.05]} c="#a81e2a" />
          <B p={[0.5, 0, 0.01]} s={[0.1, 0.5, 0.05]} c="#a81e2a" />
        </group>
      </group>
      {/* kapal Royalist menyerah: bendera putih besar di tiang */}
      <group position={[-0.5, Math.sin(local * 0.06 + 3) * 0.06, -10.5]}>
        <B p={[0, 0.5, 0]} s={[2.8, 0.8, 1.0]} c="#3a2a22" />
        <B p={[0, 0.95, 0]} s={[2.6, 0.1, 0.9]} c="#5a4632" />
        <Cyl p={[0.4, 2.1, 0]} s={[0.07, 0.09, 2.4, 0]} c="#241a14" seg={8} />
        <B p={[0.4, 2.8, 0]} s={[1.4, 1.0, 0.06]} c="#d8c9a0" />
        <group position={[0.4, 3.5, 0]} rotation={[0, 0, Math.sin(local * 0.12) * 0.08]}>
          <B p={[0.55, 0, 0]} s={[1.1, 0.55, 0.04]} c="#ffffff" />
        </group>
      </group>
      {/* kapal Belanda pulang ke kiri */}
      <DutchShip x={-4.5 - sailHome} z={-12} local={local} s={0.95} rot={-0.1} />
      <Cottage x={-4.2} z={-5} s={0.9} rot={0.1} />
      <ChurchTower x={0.5} z={-7} s={0.9} />
      <Pine x={6.4} z={-3.5} s={0.9} />
      <FlagPole x={5.8} z={-4} local={local} s={1.0} />
      <Gull local={local} delay={10} y={8} />
      <OrganicForeground local={local} tone="beach" />
    </group>
  );
};

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <InteriorBackdrop local={local} />
    {/* rak buku di dinding: buku warna-warni (arsip bertahun-tahun) */}
    <B p={[-1.5, 3.8, -7.5]} s={[3.2, 0.12, 0.3]} c="#8a6238" />
    {[-2.6, -2.2, -1.8, -1.4, -1.0, -0.6, -0.2].map((bx, i) => (
      <B key={i} p={[bx, 4.2, -7.5]} s={[0.32, 0.8, 0.25]} c={["#a81e2a", "#1d4a8a", "#e8641c", "#2e7a2e", "#6a4a8a", "#c9a95a", "#3a6a7a"][i]} />
    ))}
    <B p={[2.0, 3.8, -7.5]} s={[2.4, 0.12, 0.3]} c="#8a6238" />
    {[1.0, 1.4, 1.8, 2.2, 2.6].map((bx, i) => (
      <B key={i} p={[bx, 4.2, -7.5]} s={[0.32, 0.8, 0.25]} c={["#e8641c", "#1d4a8a", "#a81e2a", "#2e7a2e", "#c9a95a"][i]} />
    ))}
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Musim berganti dalam 4 segmen (snap di local 0/35/70/105):
  // 0-34 cerah hijau, 35-69 gugur oranye, 70-104 salju tipis,
  // 105+ cerah kembali. Warna dedaunan + langit ikut segmen.
  const seg = local < 35 ? 0 : local < 70 ? 1 : local < 105 ? 2 : 3;
  const snow = seg === 2;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
      <Cloud x={5} y={10} z={-45} local={local} s={0.9} />
      <Ground3Strips />
      <SeaShimmer local={local} />
      <FarIsland x={-5.5} z={-13.5} s={1.0} />
      <FarIsland x={5.0} z={-14} s={0.8} />
      <Cottage x={-4.2} z={-5} s={0.9} rot={0.1} />
      <Cottage x={4.4} z={-5.5} s={0.85} rot={-0.12} />
      <ChurchTower x={0.5} z={-7} s={0.9} />
      <Pine x={-6.2} z={-3} s={1.0} snow={snow} />
      <Pine x={6.4} z={-3.5} s={0.9} snow={snow} />
      <Bush x={-2.6} z={-2} s={1.0} snow={snow} />
      <Bush x={2.8} z={-2.5} s={0.9} snow={snow} />
      <FlagPole x={5.8} z={-4} local={local} s={1.0} />
      {seg === 1 && (
        <>
          {/* daun gugur oranye di tanah */}
          <Disc p={[-3, 0.06, 1]} s={0.3} c="#e8641c" op={0.9} r={[-Math.PI / 2, 0, 0]} />
          <Disc p={[1, 0.06, 2]} s={0.25} c="#d8a03a" op={0.9} r={[-Math.PI / 2, 0, 0]} />
          <Disc p={[3.5, 0.06, 0.5]} s={0.28} c="#c23a12" op={0.9} r={[-Math.PI / 2, 0, 0]} />
        </>
      )}
      {snow && (
        <>
          <Disc p={[-3, 0.06, 1]} s={0.6} c="#ffffff" op={0.9} r={[-Math.PI / 2, 0, 0]} />
          <Disc p={[2, 0.06, 1.5]} s={0.5} c="#ffffff" op={0.9} r={[-Math.PI / 2, 0, 0]} />
        </>
      )}
      <Gull local={local} delay={10} y={8} />
      <OrganicForeground local={local} tone="grass" />
    </group>
  );
};

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <InteriorBackdrop local={local} />
    {/* rak buku di dinding */}
    <B p={[-1.5, 3.8, -7.5]} s={[3.2, 0.12, 0.3]} c="#8a6238" />
    {[-2.6, -2.2, -1.8, -1.4, -1.0, -0.6, -0.2].map((bx, i) => (
      <B key={i} p={[bx, 4.2, -7.5]} s={[0.32, 0.8, 0.25]} c={["#a81e2a", "#1d4a8a", "#e8641c", "#2e7a2e", "#6a4a8a", "#c9a95a", "#3a6a7a"][i]} />
    ))}
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground3Strips />
    <FarIsland x={0} z={-12} s={1.2} />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <InteriorBackdrop local={local} />
    <B p={[0, 2.5, -7.6]} s={[10, 5, 0.6]} c="#d8cba8" />
    <B p={[0, 5.2, -7.6]} s={[10, 0.4, 0.8]} c="#8a6238" />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={12} z={-40} local={local} s={1.1} />
    <Cloud x={5} y={11} z={-45} local={local} s={1.0} />
    <Ground3Strips />
    <SeaShimmer local={local} />
    <FarIsland x={-5.5} z={-13.5} s={1.0} />
    <FarIsland x={5.0} z={-14} s={0.8} />
    <DutchShip x={-4.0} z={-11.5} local={local} s={0.9} />
    <Cottage x={-4.2} z={-5} s={0.9} rot={0.1} />
    <Cottage x={4.4} z={-5.5} s={0.85} rot={-0.12} />
    <ChurchTower x={0.5} z={-7} s={0.9} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    {/* dua tiang bendera: Prinsenvlag + Union Jack (damai 1986) */}
    <FlagPole x={5.8} z={-4} local={local} s={1.0} />
    <group position={[-5.8, 0, -4]}>
      <Cyl p={[0, 2.2, 0]} s={[0.07, 0.09, 4.4, 0]} c="#6a4a2a" seg={8} />
      <Sph p={[0, 4.5, 0]} s={[0.12, 0.12, 0.12]} c="#d8b25a" />
      <group position={[0, 3.9, 0]} rotation={[0, 0, Math.sin(local * 0.12 + 1) * 0.06]}>
        <B p={[0.55, 0, 0]} s={[1.1, 0.55, 0.04]} c="#f5f2ea" />
        <B p={[0.55, 0, 0.01]} s={[1.1, 0.12, 0.05]} c="#a81e2a" />
        <B p={[0.55, 0, 0.01]} s={[0.12, 0.55, 0.05]} c="#a81e2a" />
        <B p={[0.55, 0, 0.01]} s={[1.1, 0.08, 0.05]} c="#1d4a8a" r={[0, 0, 0.45]} />
        <B p={[0.55, 0, 0.01]} s={[1.1, 0.08, 0.05]} c="#1d4a8a" r={[0, 0, -0.45]} />
      </group>
    </group>
    <Gull local={local} delay={10} y={8} />
    <Gull local={local} delay={70} y={9.5} />
    <OrganicForeground local={local} tone="grass" />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={12} z={-40} local={local} s={1.2} />
    <Cloud x={5} y={11} z={-45} local={local} s={1.0} />
    <Ground3Strips />
    <SeaShimmer local={local} />
    <FarIsland x={-5.5} z={-13.5} s={1.0} />
    <FarIsland x={5.0} z={-14} s={0.8} />
    <DutchShip x={-2.5} z={-11.5} local={local} s={1.0} />
    <Cottage x={-4.2} z={-5} s={0.9} rot={0.1} />
    <ChurchTower x={0.5} z={-7} s={0.9} />
    <Pine x={-6.2} z={-3} s={1.0} />
    <Pine x={6.4} z={-3.5} s={0.9} />
    <FlagPole x={5.8} z={-4} local={local} s={1.0} />
    <Gull local={local} delay={10} y={8} />
    <OrganicForeground local={local} tone="grass" />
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
  const [warmHandle] = useState(() => delayRender("scilly warmup"));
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
      {/* Siang cerah: lampu kuat supaya warna terang tampil apa adanya. */}
      <ambientLight intensity={cfg.amb * 1.3} color="#fff4e0" />
      <hemisphereLight args={["#cfe4ff", "#8a9a6a", 0.85]} />
      <directionalLight position={cfg.dirPos} color={cfg.dirColor} intensity={cfg.dirInt * 1.3} />
      <World local={local} cfg={cfg} />
    </group>
  );
};

/** Dunia 3D untuk satu adegan. Dipakai Video49 di bawah overlay karakter. */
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
