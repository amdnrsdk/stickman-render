// world3d.tsx — Dunia 3D Battle of Athens (#25, Video51).
// 2D cartoon bean-head di atas dunia 3D yang detail, vertikal 9:16.
// Dipakai Video51 (12 adegan, durasi 60 detik, 1800 frame, 30 fps).
//
// Keputusan pendekatan (Tahap 0, SKILL_CHECKLIST.md):
// - Kota kecil Athens, Tennessee 1946: jalan utama tanah, penjara
//   McMinn County (bangunan kunci), gedung pengadilan, toko-toko,
//   lampu jalan, rumah kayu, bukit di kejauhan.
// - HAPUS Parapet / fgBand motlab. TIDAK ADA pita gelap di dasar
//   frame. Foreground organik ala v17: tiang lampu, peti, pagar kayu,
//   pohon ek, semak — berwarna, bertekstur.
// - Palet: BIRU MALAM/BAJA (seragam GI, langit malam pengepungan,
//   baja senjata) lawan ORANYE HANGAT/KUNING LENTERA (lampu jalan,
//   cahaya jendela, ledakan dinamit). Siang biru tenang; malam
//   pengepungan dingin membiru; pagi kemenangan lebih hangat.
// - Tekstur tanah TERANG di siang (jalan tanah 180-220, rumput
//   150-200); malam lebih gelap tapi jendela + lampu tetap hangat.
// - JANGAN pakai prop kit GLB (folder public/bridge/ tidak ada, semua
//   404). Semua prop dibangun dari kode di sini: penjara bata,
//   courthouse berkolom, toko beratap awning, rumah kayu, lampu jalan,
//   pohon ek, bukit, pagar.
// - Kamera gliding 90% (di Video51.tsx, bukan di sini): dolly-in +
//   pan kecil bermaksud per shot. Gerakan dunia datang dari isi adegan
//   (asap cerobong, lampu menyala, bendera, daun jatuh), bukan dari
//   kamera 3D.
//
// Komposisi lokal (Video51) — TIDAK untuk diunggah ke repo tanpa
// proses staging yang benar (lihat SKILL github_render_workflows).
// Render masih, bukan video. Karakter DOM di atas canvas 3D ini;
// kontak kaki di z = 0.

import * as THREE from "three";
import { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";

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

/** Jalan tanah: cokelat hangat + bintik kerikil + jejak roda. */
const dirtTex = () =>
  canvasTex("dirt51", 256, 256, (g) => {
    g.fillStyle = "#c9a876";
    g.fillRect(0, 0, 256, 256);
    const r = rng(51);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = r() < 0.5 ? "#b89868" : "#d8bc8a";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    for (let i = 0; i < 40; i++) {
      g.fillStyle = "#a8885e";
      g.beginPath();
      g.arc(r() * 256, r() * 256, 2 + r() * 3, 0, Math.PI * 2);
      g.fill();
    }
    // jejak roda memanjang
    g.strokeStyle = "#a8885e";
    g.lineWidth = 5;
    g.globalAlpha = 0.5;
    g.beginPath();
    g.moveTo(60, 0);
    g.lineTo(70, 256);
    g.moveTo(190, 0);
    g.lineTo(180, 256);
    g.stroke();
    g.globalAlpha = 1;
  });

/** Rumput alun-alun: hijau cerah berpola + bintik bunga kecil. */
const grassTex = () =>
  canvasTex("grass51", 256, 256, (g) => {
    g.fillStyle = "#7ab84a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(52);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        g.fillStyle = (x + y) % 2 === 0 ? "#74b244" : "#82c052";
        g.fillRect(x * 32, y * 32, 32, 32);
      }
    }
    for (let i = 0; i < 500; i++) {
      g.fillStyle = r() < 0.5 ? "#6aa83e" : "#8cc85e";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    for (let i = 0; i < 18; i++) {
      g.fillStyle = r() < 0.5 ? "#ffd94a" : "#ffffff";
      g.beginPath();
      g.arc(r() * 256, r() * 256, 2.5, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Bata merah penjara: bata + mortar. */
const brickTex = () =>
  canvasTex("brick51", 256, 256, (g) => {
    g.fillStyle = "#9a5a42";
    g.fillRect(0, 0, 256, 256);
    const r = rng(53);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 4; x++) {
        g.fillStyle = r() < 0.5 ? "#8a4a36" : "#a8684a";
        g.fillRect(x * 64 + (y % 2) * 32 - 32, y * 32, 60, 28);
      }
    }
    g.strokeStyle = "#c8a888";
    g.lineWidth = 2;
    for (let y = 0; y <= 8; y++) {
      g.beginPath();
      g.moveTo(0, y * 32);
      g.lineTo(256, y * 32);
      g.stroke();
    }
  });

const woodTex = () =>
  canvasTex("wood51", 256, 256, (g) => {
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
  canvasTex(`sky51-${top}-${hor}`, 16, 256, (g) => {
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
/* Potongan bersama: langit, matahari/bulan, awan, tanah 3 strip.     */
/* ------------------------------------------------------------------ */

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

/** Awan siang: 3 bola putih tumpang-tindih. Melayang pelan ke satu arah. */
const Cloud: React.FC<{ x: number; y: number; z: number; local: number; s?: number }> = ({ x, y, z, local, s = 1 }) => (
  <group position={[x + drift(local, 0.8, 0.01), y, z]} scale={[s, s, s]}>
    <SphBasic p={[0, 0, 0]} s={[1.6, 0.8, 0.8]} c="#ffffff" op={0.95} />
    <SphBasic p={[-1.1, -0.15, 0]} s={[1.0, 0.6, 0.7]} c="#ffffff" op={0.95} />
    <SphBasic p={[1.2, -0.1, 0]} s={[1.1, 0.65, 0.7]} c="#f2f7ff" op={0.95} />
  </group>
);

/** Tanah 3 strip kota kecil: jalan tanah depan, rumput alun-alun
 *  tengah, trotoar tanah belakang tempat bangunan berdiri. */
const TownGround: React.FC = () => {
  const dirt = useMemo(() => {
    const t = dirtTex();
    t.repeat.set(8, 4);
    return t;
  }, []);
  const grass = useMemo(() => {
    const t = grassTex();
    t.repeat.set(8, 4);
    return t;
  }, []);
  return (
    <group>
      {/* jalan tanah depan (z 3..17) */}
      <mesh position={[0, 0.03, 10]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", dirt)}>
        <planeGeometry args={[140, 14]} />
      </mesh>
      {/* rumput alun-alun tengah (z -9..9) */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", grass)}>
        <planeGeometry args={[140, 18]} />
      </mesh>
      {/* apron tanah belakang (z -16..-8) */}
      <mesh position={[0, -0.03, -12]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", dirt)}>
        <planeGeometry args={[140, 8]} />
      </mesh>
    </group>
  );
};

/** Bukit hijau di horizon: bukit berlapis + pohon ek kecil. */
const Hills: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 0.1, 0]} s={[3.2, 0.9, 1.2]} c="#5a8a3a" />
    <Sph p={[-2.2, 0.15, 0]} s={[1.8, 0.7, 1.0]} c="#4a7a32" />
    <Sph p={[2.4, 0.1, 0]} s={[1.5, 0.55, 1.0]} c="#6a9a44" />
    <Oak x={-1.5} z={0.3} s={0.5} />
    <Oak x={1.8} z={0.2} s={0.45} />
  </group>
);

/** Pohon ek Tennessee: batang + 3 tajuk hijau. */
const Oak: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 0.9, 0]} s={[0.18, 0.26, 1.8, 0]} c="#6a4a2a" seg={8} />
    <Sph p={[0, 2.4, 0]} s={[1.1, 0.8, 1.0]} c="#4a7a32" />
    <Sph p={[-0.7, 2.0, 0.2]} s={[0.7, 0.55, 0.65]} c="#5a8a3a" />
    <Sph p={[0.7, 2.1, -0.1]} s={[0.75, 0.6, 0.65]} c="#3a6a28" />
    <Sph p={[0, 3.0, 0]} s={[0.6, 0.45, 0.55]} c="#6a9a44" />
  </group>
);

/** Semak hijau: 3 bola tumpang-tindih. */
const Bush: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 0.35, 0]} s={[0.55, 0.4, 0.5]} c="#4a7a32" />
    <Sph p={[-0.4, 0.28, 0.1]} s={[0.38, 0.3, 0.35]} c="#5a8a3a" />
    <Sph p={[0.4, 0.28, -0.05]} s={[0.38, 0.3, 0.35]} c="#3a6a28" />
    <Sph p={[0.15, 0.62, 0.3]} s={[0.08, 0.08, 0.08]} c="#ffd94a" />
  </group>
);

/** Batu tepi jalan: abu terang + lumut. */
const Rock: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 0.12, 0]} s={[0.4, 0.24, 0.32]} c="#9aa8a0" />
    <Sph p={[0, 0.3, 0]} s={[0.3, 0.12, 0.24]} c="#b8c4b8" />
  </group>
);

/** Penjara McMinn County (bangunan kunci): bata merah 2 lantai +
 *  jendela berjeruji + pintu besi berat + tangga teras + atap datar.
 *  Acuan: penjara county 1946 — jendela kecil berjeruji di lantai 2. */
const Jail: React.FC<{ x: number; z: number; s?: number; local: number; lit?: boolean; rot?: number }> = ({ x, z, s = 1, local, lit = false, rot = 0 }) => {
  const winColor = lit ? "#ffd94a" : "#2a2a32";
  // jendela berjeruji: 3 di lantai 2, 2 di lantai 1 + pintu
  const bars = (wx: number, wy: number) => (
    <group position={[wx, wy, 1.02]}>
      <B p={[0, 0, 0]} s={[0.5, 0.7, 0.05]} c={winColor} />
      <B p={[-0.12, 0, 0.02]} s={[0.05, 0.7, 0.03]} c="#1a1a1a" />
      <B p={[0.12, 0, 0.02]} s={[0.05, 0.7, 0.03]} c="#1a1a1a" />
      <B p={[0, 0, 0.02]} s={[0.5, 0.05, 0.03]} c="#1a1a1a" />
    </group>
  );
  return (
    <group position={[x, 0, z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 1.3, 0]} s={[3.4, 2.6, 2.2]} c="#ffffff" map={brickTex()} />
      <B p={[0, 2.68, 0]} s={[3.6, 0.18, 2.4]} c="#4a3a2a" />
      <B p={[0, 0.15, 0]} s={[3.6, 0.3, 2.4]} c="#6a5a48" />
      {/* teras + tangga */}
      <B p={[0, 0.25, 1.35]} s={[1.6, 0.5, 0.6]} c="#8a7a68" />
      <B p={[0, 0.08, 1.8]} s={[1.8, 0.16, 0.5]} c="#6a5a48" />
      {/* pintu besi berat */}
      <B p={[0, 0.85, 1.12]} s={[0.8, 1.7, 0.08]} c="#2a2a26" />
      <B p={[0, 0.85, 1.16]} s={[0.06, 1.7, 0.03]} c="#4a4a52" />
      <Sph p={[0.28, 0.85, 1.18]} s={[0.05, 0.05, 0.05]} c="#d8b25a" />
      {/* jendela berjeruji */}
      {bars(-1.1, 1.9)}
      {bars(0, 1.9)}
      {bars(1.1, 1.9)}
      {bars(-1.1, 0.9)}
      {bars(1.1, 0.9)}
      {/* lentera teras menyala di malam hari */}
      {lit && (
        <group>
          <SphBasic p={[0.9, 2.2, 1.15]} s={[0.12, 0.16, 0.12]} c="#ffd94a" />
          <SphBasic p={[0.9, 2.2, 1.15]} s={[0.3, 0.3, 0.3]} c="#ffd94a" op={0.25} />
        </group>
      )}
      {void local}
    </group>
  );
};

/** Gedung pengadilan McMinn County: putih 2 lantai + 4 kolom +
 *  pediment segitiga + kubah kecil + jam. */
const Courthouse: React.FC<{ x: number; z: number; s?: number; local: number; lit?: boolean; rot?: number }> = ({ x, z, s = 1, local, lit = false, rot = 0 }) => {
  const winColor = lit ? "#ffd94a" : "#3a4a5a";
  return (
    <group position={[x, 0, z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 1.2, 0]} s={[3.6, 2.4, 2.0]} c="#e8e2d2" />
      <B p={[0, 0.15, 0]} s={[3.8, 0.3, 2.2]} c="#b8b0a0" />
      {/* kolom */}
      {[-1.4, -0.5, 0.5, 1.4].map((dx, i) => (
        <Cyl key={i} p={[dx, 1.2, 1.05]} s={[0.14, 0.16, 2.2, 0]} c="#f5f2ea" seg={10} />
      ))}
      {/* pediment segitiga */}
      <Cone p={[0, 2.9, 0]} s={[2.4, 1.0, 2.0]} c="#d8d2c2" r={[0, Math.PI / 4, 0]} seg={4} />
      {/* kubah + jam */}
      <Cyl p={[0, 3.4, 0]} s={[0.5, 0.55, 0.5, 0]} c="#e8e2d2" seg={10} />
      <Sph p={[0, 3.85, 0]} s={[0.55, 0.4, 0.55]} c="#8a7a5a" />
      <Disc p={[0, 3.35, 1.01]} s={0.22} c="#f5f2ea" />
      <B p={[0, 3.35, 1.03]} s={[0.03, 0.16, 0.01]} c="#241726" />
      <B p={[0.07, 3.35, 1.03]} s={[0.12, 0.03, 0.01]} c="#241726" />
      {/* jendela hangat + pintu */}
      <B p={[-1.1, 1.5, 1.02]} s={[0.5, 0.7, 0.06]} c={winColor} />
      <B p={[1.1, 1.5, 1.02]} s={[0.5, 0.7, 0.06]} c={winColor} />
      <B p={[0, 0.8, 1.02]} s={[0.7, 1.6, 0.06]} c="#4a3220" />
      <Sph p={[0.24, 0.8, 1.06]} s={[0.05, 0.05, 0.05]} c="#d8b25a" />
      {void local}
    </group>
  );
};

/** Toko jalan utama: dinding + awning miring + jendela hangat + pintu.
 *  Warna awning berbeda per toko (merah / hijau / biru). */
const Shop: React.FC<{ x: number; z: number; s?: number; awn: string; local: number; lit?: boolean; rot?: number }> = ({ x, z, s = 1, awn, local, lit = false, rot = 0 }) => {
  const winColor = lit ? "#ffd94a" : "#3a4a5a";
  return (
    <group position={[x, 0, z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 1.0, 0]} s={[2.4, 2.0, 1.8]} c="#d8cbb2" map={woodTex()} />
      <B p={[0, 2.05, 0]} s={[2.5, 0.15, 1.9]} c="#4a3a2a" />
      {/* awning miring */}
      <B p={[0, 1.55, 1.05]} s={[2.3, 0.1, 0.9]} c={awn} r={[0.5, 0, 0]} />
      {/* jendela toko + pintu */}
      <B p={[-0.6, 0.85, 0.92]} s={[0.8, 0.9, 0.06]} c={winColor} />
      <B p={[-0.6, 0.85, 0.94]} s={[0.06, 0.9, 0.03]} c="#3a2a18" />
      <B p={[0.6, 0.85, 0.92]} s={[0.8, 0.9, 0.06]} c={winColor} />
      <B p={[0.6, 0.85, 0.94]} s={[0.06, 0.9, 0.03]} c="#3a2a18" />
      <B p={[0, 0.7, 0.92]} s={[0.55, 1.4, 0.06]} c="#4a3220" />
      {/* papan nama kecil */}
      <B p={[0, 1.95, 0.95]} s={[1.4, 0.22, 0.04]} c="#f5f2ea" />
      {void local}
    </group>
  );
};

/** Rumah kayu kecil: dinding + atap miring + cerobong + asap naik. */
const House: React.FC<{ x: number; z: number; s?: number; local: number; lit?: boolean; rot?: number }> = ({ x, z, s = 1, local, lit = false, rot = 0 }) => {
  const smokeT = (local % 90) / 90;
  const winColor = lit ? "#ffd94a" : "#3a4a5a";
  return (
    <group position={[x, 0, z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 0.9, 0]} s={[2.2, 1.8, 1.8]} c="#c9b896" map={woodTex()} />
      <Cone p={[0, 2.4, 0]} s={[1.8, 1.2, 1.8]} c="#8a5a42" r={[0, Math.PI / 4, 0]} seg={4} />
      <B p={[0.6, 2.7, 0.2]} s={[0.25, 0.8, 0.25]} c="#8a7a6a" />
      <SphBasic p={[0.6, 3.4 + smokeT * 1.4, 0.2]} s={[0.22, 0.22, 0.22]} c="#ffffff" op={0.4 * (1 - smokeT)} />
      <SphBasic p={[0.75, 3.7 + smokeT * 1.4, 0.2]} s={[0.18, 0.18, 0.18]} c="#ffffff" op={0.3 * (1 - smokeT)} />
      <B p={[-0.55, 0.9, 0.92]} s={[0.45, 0.55, 0.06]} c={winColor} />
      <B p={[0.55, 0.9, 0.92]} s={[0.45, 0.55, 0.06]} c={winColor} />
      <B p={[0, 0.65, 0.92]} s={[0.5, 1.3, 0.06]} c="#4a3220" />
    </group>
  );
};

/** Lampu jalan 1946: tiang besi + lentera kaca. Malam: menyala kuning
 *  + halo; siang: kaca abu-biru. */
const StreetLamp: React.FC<{ x: number; z: number; local: number; lit?: boolean; s?: number }> = ({ x, z, local, lit = false, s = 1 }) => {
  const flick = lit ? 0.92 + Math.sin(local * 0.11) * 0.08 : 1;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[0, 1.6, 0]} s={[0.06, 0.09, 3.2, 0]} c="#2a2a26" seg={8} />
      <Sph p={[0, 3.25, 0]} s={[0.1, 0.1, 0.1]} c="#d8b25a" />
      <B p={[0, 2.9, 0]} s={[0.3, 0.42, 0.3]} c={lit ? "#ffd94a" : "#5a6a7a"} />
      <B p={[0, 3.14, 0]} s={[0.4, 0.08, 0.4]} c="#2a2a26" />
      {lit && (
        <group>
          <SphBasic p={[0, 2.9, 0]} s={[0.5 * flick, 0.5 * flick, 0.5 * flick]} c="#ffd94a" op={0.28} />
          <Disc p={[0, 2.9, 0.4]} s={0.6} c="#ffd94a" op={0.12} />
        </group>
      )}
    </group>
  );
};

/** Tiang bendera: tiang + bendera AS 48 bintang sederhana berkibar. */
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

/** Pagar kayu: tiang + 2 rel. */
const Fence: React.FC<{ x: number; z: number; s?: number; rot?: number }> = ({ x, z, s = 1, rot = 0 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
    {[-1.5, -0.5, 0.5, 1.5].map((dx, i) => (
      <B key={i} p={[dx, 0.45, 0]} s={[0.12, 0.9, 0.12]} c="#8a6a42" />
    ))}
    <B p={[0, 0.7, 0]} s={[3.2, 0.1, 0.08]} c="#6a4a2a" />
    <B p={[0, 0.35, 0]} s={[3.2, 0.1, 0.08]} c="#6a4a2a" />
  </group>
);

/** Daun jatuh: daun kuning-oranye melayang turun satu arah (loop). */
const FallingLeaves: React.FC<{ local: number; n?: number }> = ({ local, n = 8 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const x = -6 + ((i * 1.9) % 12);
      const z = -6 + ((i * 2.7) % 10);
      const fall = ((local * 0.05 + i * 0.31) % 1) * 7;
      return <SphBasic key={i} p={[x + drift(local, 0.3, 0.05, i), 7 - fall, z]} s={[0.09, 0.05, 0.09]} c={i % 2 ? "#e8a83a" : "#c98a3a"} op={0.9} />;
    })}
  </group>
);

/** Kunang-kunang malam: titik kuning melayang pelan (bukan osilasi
 *  bebas — masing-masing punya fase sendiri, gerak satu arah). */
const Fireflies: React.FC<{ local: number; n?: number }> = ({ local, n = 10 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const x = -6 + ((i * 1.7) % 12);
      const z = -8 + ((i * 2.3) % 12);
      const glow = 0.4 + 0.6 * Math.abs(Math.sin(local * 0.06 + i * 1.3));
      return <SphBasic key={i} p={[x + drift(local, 0.5, 0.02, i * 2.1), 1.5 + ((i * 0.7) % 3), z]} s={[0.07, 0.07, 0.07]} c="#ffe9a0" op={glow} />;
    })}
  </group>
);

/** Foreground organik dasar frame (PENGGANTI Parapet): tiang lampu,
 *  peti, pagar, pohon ek, semak — berwarna dan bertekstur. Posisi
 *  DIUKUR dari still v2 #23: layar x ~= 459 + 253 * worldX di z~5.2,
 *  jadi prop hanya utuh bila worldX dalam [-1.5, 2.0] dan z 4.9-5.4.
 *  QA R1 Video51: pohon ek foreground di x=1.7 tajuknya menutupi kaki
 *  karakter kanan (kaki tampak berdiri di atas semak). Pohon digeser
 *  ke x=2.35 (tajuk hampir seluruhnya di luar frame kanan) supaya kaki
 *  karakter kanan (layar x <= ~950) selalu menapak di tanah. */
const OrganicForeground: React.FC<{ local: number; night?: boolean }> = ({ local, night = false }) => (
  <group>
    <StreetLamp x={-1.4} z={5.3} local={local} lit={night} s={1.0} />
    <Bush x={-1.0} z={5.3} s={1.0} />
    <Rock x={0.3} z={5.4} s={1.0} />
    <Fence x={1.05} z={5.3} s={0.75} />
    <Oak x={2.35} z={5.2} s={0.5} />
    <Rock x={-1.5} z={4.9} s={0.8} />
    <Bush x={1.6} z={4.9} s={0.7} />
  </group>
);

const CFGS: Cfg[] = [
  // S1 hook siang: langit biru, matahari pucat, penjara di tengah
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [-7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S2 di balik peta: langit tenang
  { skyTop: "#2a5a8a", skyHor: "#b8d0ec", fog: "#7a9ab8", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 26, fogFar: 90 },
  // S3 kantor sheriff siang
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S4 veteran pulang siang
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [-7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S5 TPS siang
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 26, fogFar: 90 },
  // S6 Gillespie sore: horizon hangat keemasan
  { skyTop: "#3a6fb0", skyHor: "#f2d8a0", fog: "#b8a888", sunPos: [-7, 10, -55], sunR: 2.6, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.5, amb: 1.3, fogNear: 26, fogFar: 90 },
  // S7 malam: langit biru malam, bulan pucat, lampu menyala
  { skyTop: "#0e1a3a", skyHor: "#2a3a5a", fog: "#1a2a4a", sunPos: [7, 14, -55], sunR: 1.8, sunColor: "#f2ead8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#9ab0ff", dirPos: [6, 12, 8], dirInt: 0.9, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S8 malam pengepungan: lebih gelap, bulan di atas penjara
  { skyTop: "#0a142e", skyHor: "#22324e", fog: "#141f38", sunPos: [-6, 15, -55], sunR: 1.8, sunColor: "#f2ead8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#9ab0ff", dirPos: [6, 12, 8], dirInt: 0.85, amb: 0.85, fogNear: 26, fogFar: 90 },
  // S9 fajar menyerah: horizon mulai hangat
  { skyTop: "#3a5a8a", skyHor: "#f2c890", fog: "#8a9ab8", sunPos: [7, 10, -55], sunR: 2.6, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.3, amb: 1.1, fogNear: 26, fogFar: 90 },
  // S10 pagi kemenangan: horizon hangat, langit biru
  { skyTop: "#2f6fb8", skyHor: "#f2d8a0", fog: "#a8b8c8", sunPos: [6, 12, -55], sunR: 2.8, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.5, amb: 1.3, fogNear: 26, fogFar: 90 },
  // S11 twist: senja dingin membiru lagi
  { skyTop: "#2a3a6a", skyHor: "#c8b8d8", fog: "#7a8ab8", sunPos: [-7, 10, -55], sunR: 2.4, sunColor: "#f2e8d8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c8b8e8", dirPos: [6, 10, 8], dirInt: 1.2, amb: 1.1, fogNear: 26, fogFar: 90 },
  // S12 end card pagi hangat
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
    <TownGround />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    <Hills x={5.0} z={-14} s={0.8} />
    {/* penjara McMinn County di tengah — bangunan kunci */}
    <Jail x={0} z={-6.5} s={1.15} local={local} />
    <Courthouse x={-4.6} z={-6} s={0.85} local={local} rot={0.08} />
    <Shop x={4.6} z={-6} s={0.9} awn="#a81e2a" local={local} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <Oak x={6.4} z={-3.5} s={0.9} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <StreetLamp x={-3.4} z={-1} local={local} />
    <StreetLamp x={3.4} z={-1} local={local} />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <TownGround />
    <Hills x={0} z={-12} s={1.2} />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
    <TownGround />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    <Courthouse x={0} z={-6.5} s={1.0} local={local} />
    <Shop x={-4.8} z={-6} s={0.85} awn="#2e5a34" local={local} />
    <Shop x={4.8} z={-6} s={0.85} awn="#a81e2a" local={local} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <Oak x={6.4} z={-3.5} s={0.9} />
    <StreetLamp x={-3.4} z={-1} local={local} />
    <StreetLamp x={3.4} z={-1} local={local} />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={4} y={12} z={-40} local={local} s={1.0} />
    <TownGround />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    <Hills x={5.0} z={-14} s={0.8} />
    {/* jalan pulang: rumah kayu berbaris di kedua sisi jalan */}
    <House x={-4.6} z={-6} s={0.9} local={local} rot={0.08} />
    <House x={4.6} z={-6} s={0.85} local={local} rot={-0.08} />
    <House x={-3.2} z={-8} s={0.8} local={local} />
    <House x={3.4} z={-8} s={0.8} local={local} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <Oak x={6.4} z={-3.5} s={0.9} />
    <FlagPole x={5.8} z={-4} local={local} s={1.0} />
    <Fence x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
    <TownGround />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    {/* TPS: toko Dixie Cafe (awning merah) + city hall di sisi */}
    <Shop x={-3.4} z={-6} s={1.0} awn="#a81e2a" local={local} />
    <Shop x={3.4} z={-6} s={0.9} awn="#2e5a34" local={local} />
    <Courthouse x={0} z={-8} s={0.8} local={local} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <Oak x={6.4} z={-3.5} s={0.9} />
    <StreetLamp x={-3.4} z={-1} local={local} />
    <StreetLamp x={3.4} z={-1} local={local} />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
    <TownGround />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    {/* TPS Water Works: bangunan kecil + pagar + pohon ek besar */}
    <House x={0} z={-6.5} s={1.1} local={local} />
    <Oak x={-4.5} z={-5} s={1.3} />
    <Oak x={4.8} z={-5} s={1.1} />
    <Fence x={-2.8} z={-2} s={1.0} />
    <Fence x={2.8} z={-2} s={1.0} />
    <Bush x={-2.6} z={-2.5} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <TownGround />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    {/* malam: penjara di kejauhan, lampu jalan menyala, rumah gelap */}
    <Jail x={0} z={-7.5} s={1.0} local={local} lit />
    <House x={-4.8} z={-6} s={0.85} local={local} lit rot={0.08} />
    <House x={4.8} z={-6} s={0.8} local={local} lit rot={-0.08} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <Oak x={6.4} z={-3.5} s={0.9} />
    <StreetLamp x={-3.4} z={-1} local={local} lit />
    <StreetLamp x={3.4} z={-1} local={local} lit />
    <Fireflies local={local} />
    <OrganicForeground local={local} night />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <TownGround />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    {/* penjara BESAR di tengah — teras tempat dinamit ditaruh */}
    <Jail x={0} z={-5.5} s={1.35} local={local} lit />
    <House x={-5.0} z={-6} s={0.8} local={local} lit rot={0.08} />
    <House x={5.0} z={-6} s={0.8} local={local} lit rot={-0.08} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <Oak x={6.4} z={-3.5} s={0.9} />
    <StreetLamp x={-3.4} z={-1} local={local} lit />
    <StreetLamp x={3.4} z={-1} local={local} lit />
    <Fireflies local={local} />
    <OrganicForeground local={local} night />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
    <TownGround />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    {/* fajar: penjara di tengah, lampu masih menyala redup */}
    <Jail x={0} z={-6.5} s={1.15} local={local} lit />
    <Courthouse x={-4.6} z={-6} s={0.85} local={local} rot={0.08} />
    <Shop x={4.6} z={-6} s={0.9} awn="#a81e2a" local={local} lit />
    <Oak x={-6.2} z={-3} s={1.0} />
    <Oak x={6.4} z={-3.5} s={0.9} />
    <StreetLamp x={-3.4} z={-1} local={local} lit />
    <StreetLamp x={3.4} z={-1} local={local} lit />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={11} z={-40} local={local} s={1.2} />
    <Cloud x={5} y={13} z={-45} local={local} s={0.9} />
    <TownGround />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    <Hills x={5.0} z={-14} s={0.8} />
    {/* pagi kemenangan: courthouse di alun-alun (tiang bendera 3D
     *  dihapus QA R1: benderanya terpotong tepi kiri jadi serpihan
     *  garis merah-putih; bendera 2D sudah ada di Video51 S12) */}
    <Courthouse x={0} z={-6.5} s={1.0} local={local} />
    <Shop x={4.8} z={-6} s={0.85} awn="#2e5a34" local={local} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <Oak x={6.4} z={-3.5} s={0.9} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-40} local={local} s={1.1} />
    <TownGround />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    {/* senja dingin: jalan kota sepi, penjara jauh di belakang */}
    <Jail x={0} z={-8} s={0.9} local={local} />
    <House x={-4.8} z={-6} s={0.85} local={local} rot={0.08} />
    <House x={4.8} z={-6} s={0.8} local={local} rot={-0.08} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <Oak x={6.4} z={-3.5} s={0.9} />
    <StreetLamp x={-3.4} z={-1} local={local} />
    <StreetLamp x={3.4} z={-1} local={local} />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={12} z={-40} local={local} s={1.2} />
    <Cloud x={5} y={11} z={-45} local={local} s={1.0} />
    <TownGround />
    <Hills x={-5.5} z={-13.5} s={1.0} />
    <Hills x={5.0} z={-14} s={0.8} />
    {/* end card: courthouse + rumah (tiang bendera 3D dihapus QA R1:
     *  tiang kiri terpotong jadi serpihan garis di tepi frame; bendera
     *  2D sudah ada di Video51 S12) */}
    <Courthouse x={0} z={-6.5} s={1.0} local={local} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <Oak x={6.4} z={-3.5} s={0.9} />
    <House x={-4.6} z={-8} s={0.8} local={local} />
    <House x={4.6} z={-8} s={0.8} local={local} />
    <FallingLeaves local={local} />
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
  const [warmHandle] = useState(() => delayRender("athens warmup"));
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

  // Malam: lampu lebih redup supaya jendela + lentera yang bersinar.
  const night = scene === 6 || scene === 7;
  return (
    <group>
      <ambientLight intensity={cfg.amb * 1.3} color={night ? "#a8b8e8" : "#fff4e0"} />
      <hemisphereLight args={night ? ["#2a3a5a", "#1a2410", 0.85] : ["#cfe4ff", "#8a9a6a", 0.85]} />
      <directionalLight position={cfg.dirPos} color={cfg.dirColor} intensity={cfg.dirInt * 1.3} />
      <World local={local} cfg={cfg} />
    </group>
  );
};

/** Dunia 3D untuk satu adegan. Dipakai Video51 di bawah overlay karakter. */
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
