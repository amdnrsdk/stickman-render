// world3d.tsx — Dunia 3D Cod Wars (#21, Video35).
// 2D cartoon bean-head di atas dunia 3D yang detail, vertikal 9:16.
// Dipakai Video35 (12 adegan, durasi 60 detik, 1800 frame, 30 fps).
//
// Peringatan: JANGAN pakai prop kit GLB (folder public/bridge/ tidak
// ada, semua 404). Semua prop dibangun dari kode di sini:
// trawler, kapal patroli, fregat, cincin zona, meja NATO, pulau
// Islandia — dari boxGeo + primitif three.js. Warna: biru laut dalam
// lawan jingga cod.
//
// Kamera hampir selalu diam: satu posisi per adegan, tanpa pan/tilt/
// tracking. Gerakan datang dari isi adegan (ombak, asap, layar
// mengembang, tembakan meriam), bukan dari kamera.
//
// Komposisi lokal (Video35) — TIDAK untuk diunggah ke repo tanpa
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
/* Tekstur canvas prosedural.                                          */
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

const stoneTex = () =>
  canvasTex("stone29", 256, 256, (g) => {
    g.fillStyle = "#8a8f96";
    g.fillRect(0, 0, 256, 256);
    const r = rng(29);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = r() < 0.5 ? "#7a7f86" : "#9a9fa6";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    g.strokeStyle = "#6a6f76";
    g.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.moveTo(0, 64 * (i + 1));
      g.lineTo(256, 64 * (i + 1));
      g.stroke();
    }
  });


const woodTex = () =>
  canvasTex("wood29", 256, 256, (g) => {
    g.fillStyle = "#6a4a2a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(19);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? "#5a3a22" : "#7a5a34";
      g.fillRect(0, i * 32, 256, 30);
    }
    g.strokeStyle = "#4a3220";
    g.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      g.beginPath();
      g.moveTo(0, i * 32);
      g.lineTo(256, i * 32);
      g.stroke();
    }
    void r;
  });

const skyTex = (top: string, hor: string) =>
  canvasTex(`sky29-${top}-${hor}`, 16, 256, (g) => {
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
/* Potongan bersama: langit, bulan, bintang, awan, bukit, tanah,      */
/* latar depan.                                                        */
/* ------------------------------------------------------------------ */

const drift = (local: number, amp: number, speed: number, phase = 0) => Math.sin(local * speed + phase) * amp;

type Cfg = {
  skyTop: string;
  skyHor: string;
  fog: string;
  groundTex: () => THREE.Texture;
  groundColor: string;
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

const Stars: React.FC<{ extra?: boolean }> = ({ extra = false }) => {
  const pts: [number, number, number, number][] = [];
  const r = rng(99);
  for (let i = 0; i < 46; i++) {
    pts.push([-20 + r() * 40, 6 + r() * 12, -30 - r() * 18, 0.05 + r() * 0.09]);
  }
  if (extra) {
    const r2 = rng(199);
    for (let i = 0; i < 34; i++) {
      pts.push([-20 + r2() * 40, 6 + r2() * 12, -32 - r2() * 14, 0.05 + r2() * 0.09]);
    }
  }
  return (
    <group>
      {pts.map(([x, y, z, s], i) => (
        <Disc key={i} p={[x, y, z]} s={s} c="#e8e8d0" op={0.75} />
      ))}
    </group>
  );
};


const Ground = ({ cfg }: { cfg: Cfg }) => {
  const tex = useMemo(() => {
    const t = cfg.groundTex();
    t.repeat.set(8, 8);
    return t;
  }, [cfg]);
  return (
    <mesh position={[0, 0, -12]} rotation={[-Math.PI / 2, 0, 0]} material={lam(cfg.groundColor, tex)}>
      <planeGeometry args={[140, 70]} />
    </mesh>
  );
};

/** Batu kecil. */
const Rock: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <Sph p={[x, 0.12 * s, z]} s={[0.4 * s, 0.24 * s, 0.32 * s]} c="#7a7f86" />
);

/** Lidah api segitiga (teardrop dua lapis): api harus terbaca sebagai
 *  api, bukan gumpalan warna (aturan bill 29 Nov). */
const FlameTongue: React.FC<{ p: [number, number, number]; h: number; w: number; c: string }> = ({ p, h, w, c }) => (
  <group position={p}>
    <mesh position={[0, h * 0.45, 0]} material={new THREE.MeshBasicMaterial({ color: c, fog: false })}>
      <coneGeometry args={[w, h, 12]} />
    </mesh>
    <mesh position={[0, h * 0.35, 0]} material={new THREE.MeshBasicMaterial({ color: "#ffd94a", fog: false })}>
      <coneGeometry args={[w * 0.55, h * 0.6, 12]} />
    </mesh>
  </group>
);

/** Obor di tiang: gagang + mangkuk + lidah api + glow. */
const TorchPole: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => {
  const fl = 1 + Math.sin(local * 0.3) * 0.14;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[0, 1.1, 0]} s={[0.07, 0.09, 2.2, 0]} c="#3a2a18" seg={8} />
      <Cyl p={[0, 2.25, 0]} s={[0.22, 0.14, 0.25, 0]} c="#2a2a26" seg={10} />
      <FlameTongue p={[0, 2.35, 0]} h={0.85 * fl} w={0.3} c="#e85d1f" />
      <Sph p={[0, 2.7, 0]} s={[0.5, 0.5, 0.5]} c="#ff7a2e" op={0.16} />
    </group>
  );
};

/** Kolom asap: 4 bola naik + hanyut pelan. color = warna asap
 *  (putih untuk asap bendera putih S7). */
const Smoke: React.FC<{ x: number; y?: number; z: number; local: number; s?: number; color?: string }> = ({ x, y = 0, z, local, s = 1, color = "#6a6a62" }) => (
  <group position={[x, y, z]} scale={[s, s, s]}>
    {[0, 1, 2, 3].map((i) => (
      <Sph key={i} p={[drift(local, 0.25, 0.05, i * 1.7), 0.9 + i * 0.8 + Math.sin(local * 0.04 + i) * 0.12, -i * 0.2]} s={[0.55 + i * 0.2, 0.55 + i * 0.2, 0.55 + i * 0.2]} c={color} op={0.32 - i * 0.05} />
    ))}
  </group>
);


/** Parapet foreground gelap di dasar frame (pola fgBand motlab ronde 2):
 *  pita gelap + lis terang di dasar frame, memberi kedalaman. */
const Parapet: React.FC<{ tone?: string }> = ({ tone = "#262a33" }) => (
  <group>
    <B p={[0, 0.35, 8.6]} s={[16, 0.7, 1.0]} c={tone} />
    <B p={[0, 0.8, 8.6]} s={[16, 0.18, 1.1]} c="#565c68" />
    <B p={[-5.5, 1.0, 8.6]} s={[1.6, 0.5, 1.0]} c="#3a3f4a" r={[0, 0, 0.12]} />
    <B p={[5.5, 1.0, 8.6]} s={[1.6, 0.5, 1.0]} c="#3a3f4a" r={[0, 0, -0.12]} />
    <B p={[0, 1.0, 8.6]} s={[1.4, 0.45, 1.0]} c="#3a3f4a" />
  </group>
);


const CourtyardScatter: React.FC<{ seed: number; count?: number; fg?: boolean }> = ({ seed, count = 8, fg = true }) => {
  const r = rng(seed);
  const items: { x: number; z: number; kind: number; s: number; rot: number }[] = [];
  for (let i = 0; i < count; i++) {
    items.push({ x: -3 + r() * 6, z: 0.5 + r() * 5.5, kind: r(), s: 0.7 + r() * 0.7, rot: r() * Math.PI });
  }
  return (
    <group>
      <Disc p={[-2, 0.05, 3]} s={1.8} c="#5a5f66" op={0.25} r={[-Math.PI / 2, 0, 0]} />
      <Disc p={[2, 0.05, 4.5]} s={1.5} c="#6a6f76" op={0.25} r={[-Math.PI / 2, 0, 0]} />
      {/* Peti + tong foreground (z 7.6-8.0) — dimatikan (fg=false) di
          adegan yang karakternya berdiri rendah, karena proyeksinya
          menutupi kaki karakter (still_200: officer 1 tenggelam di
          dalam peti; still_380: officer berdiri di atas tong). */}
      {fg && (
        <>
          <B p={[-1.2, 0.35, 7.6]} s={[0.8, 0.7, 0.8]} c="#5a4632" r={[0, 0.4, 0]} />
          <B p={[1.1, 0.3, 8.0]} s={[0.7, 0.6, 0.7]} c="#6a5a3a" r={[0, -0.3, 0]} />
          <Cyl p={[0.2, 0.35, 7.8]} s={[0.3, 0.34, 0.7, 0]} c="#4a3a26" seg={10} />
        </>
      )}
      {items.map((it, i) =>
        it.kind < 0.4 ? (
          <B key={i} p={[it.x, 0.3 * it.s, it.z]} s={[0.6 * it.s, 0.6 * it.s, 0.6 * it.s]} c="#5a4632" r={[0, it.rot, 0]} />
        ) : it.kind < 0.7 ? (
          <Cyl key={i} p={[it.x, 0.3 * it.s, it.z]} s={[0.28 * it.s, 0.3 * it.s, 0.6 * it.s, 0]} c="#4a3a26" seg={10} />
        ) : it.kind < 0.85 ? (
          <B key={i} p={[it.x, 0.15 * it.s, it.z]} s={[1.0 * it.s, 0.12 * it.s, 0.35 * it.s]} c="#6a4a2a" r={[0, it.rot, 0]} />
        ) : (
          <Rock key={i} x={it.x} z={it.z} s={it.s * 0.7} />
        )
      )}
    </group>
  );
};


/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/* Prop Cod Wars — semua dibangun dari kode.                           */
/* Motif: IKAN COD (S1/S2/S5/S11/S12) + TRAWLER (S3/S5) + KAPAL        */
/* PATROLI (S1/S2/S4/S5/S7) + FREGAT (S1/S3/S4/S7) + CINCIN ZONA      */
/* (S6) + MEJA NATO (S8) + PULAU ISLANDIA (S2/S6/S11/S12).             */
/* Acuan anatomy: fig1 trawler (50 bagian), fig2 cutter (47 bagian),  */
/* fig3 frigate (45 bagian).                                           */
/* Acuan Hairline: cod-zones.js (tiga cincin laut mengelilingi satu    */
/* pulau; cincin yang dipilih meluncur keluar dan naik).               */
/* ------------------------------------------------------------------ */

const SEA_MID = "#1d5a8a";
const FOAM = "#eaf4ff";
const COD_ORANGE = "#e86a1f";
const COD_DARK = "#c24a10";
const HULL_BLACK = "#1a1a1a";
const HULL_GREY = "#6a6f76";
const DECK_WHITE = "#f5f2ea";
const FLAG_RED = "#c23a12";
const ICE_BLUE = "#1d5a8a";
const NAVY_GOLD = "#d8b25a"; // emas seragam Royal Navy

/** Tekstur laut: biru dalam + garis ombak terang. */
const seaTex = () =>
  canvasTex("sea35", 256, 256, (g) => {
    g.fillStyle = "#1d5a8a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(35);
    for (let i = 0; i < 40; i++) {
      g.strokeStyle = r() < 0.5 ? "#2a6a9a" : "#8fb9de";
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

/** Ikan cod 3D: badan jingga + perut putih + ekor + sirip + mata.
 *  Harus langsung kebaca IKAN COD, bukan ikan generik. */
const Cod3D: React.FC<{ p: [number, number, number]; s?: number; r?: [number, number, number] }> = ({ p, s = 1, r = [0, 0, 0] }) => (
  <group position={p} scale={[s, s, s]} rotation={r}>
    {/* badan */}
    <Sph p={[0, 0, 0]} s={[0.55, 0.32, 0.3]} c={COD_ORANGE} />
    {/* perut putih */}
    <Sph p={[0, -0.12, 0]} s={[0.42, 0.18, 0.26]} c={DECK_WHITE} />
    {/* ekor */}
    <Cone p={[-0.62, 0, 0]} s={[0.22, 0.5, 0.06]} c={COD_DARK} r={[0, 0, Math.PI / 2]} seg={4} />
    {/* sirip punggung */}
    <B p={[0.05, 0.32, 0]} s={[0.3, 0.14, 0.05]} c={COD_DARK} r={[0, 0, 0.2]} />
    {/* sirip bawah */}
    <B p={[0, -0.32, 0]} s={[0.22, 0.1, 0.05]} c={COD_DARK} r={[0, 0, -0.2]} />
    {/* bintik */}
    <Sph p={[0.1, 0.12, 0.26]} s={[0.05, 0.05, 0.03]} c="#8a3410" />
    <Sph p={[-0.15, 0.05, 0.26]} s={[0.05, 0.05, 0.03]} c="#8a3410" />
    {/* mata */}
    <Sph p={[0.42, 0.08, 0.2]} s={[0.08, 0.08, 0.05]} c="#ffffff" />
    <Sph p={[0.44, 0.08, 0.24]} s={[0.04, 0.04, 0.03]} c="#1a1426" />
    <Sph p={[0.42, 0.08, -0.2]} s={[0.08, 0.08, 0.05]} c="#ffffff" />
    <Sph p={[0.44, 0.08, -0.24]} s={[0.04, 0.04, 0.03]} c="#1a1426" />
  </group>
);

/** Puncak ombak: busa putih pipih yang naik-turun pelan. */
const Wave: React.FC<{ x: number; z: number; local: number; s?: number; phase?: number }> = ({ x, z, local, s = 1, phase = 0 }) => {
  const bob = Math.sin(local * 0.08 + phase) * 0.06;
  return (
    <group position={[x, 0.06 + bob, z]} scale={[s, s, s]}>
      <Sph p={[0, 0, 0]} s={[0.7, 0.12, 0.3]} c={FOAM} op={0.7} />
      <Sph p={[0.4, 0.02, 0.1]} s={[0.4, 0.1, 0.22]} c="#ffffff" op={0.6} />
    </group>
  );
};

/** Cincin datar di permukaan laut (zona 12/50/200 mil): ringGeometry
 *  dengan material dasar dua sisi. */
const Ring: React.FC<{ p: [number, number, number]; inner: number; outer: number; c: string; op?: number }> = ({ p, inner, outer, c, op = 0.9 }) => (
  <mesh position={p} rotation={[-Math.PI / 2, 0, 0]} material={basic(c, op, THREE.DoubleSide)}>
    <ringGeometry args={[inner, outer, 48]} />
  </mesh>
);


/** Burung: dua sayap tipis bentuk V (pola v31 Seagull). */
const Bird: React.FC<{ x: number; y: number; z: number; local: number; phase?: number }> = ({ x, y, z, local, phase = 0 }) => (
  <group position={[x + drift(local, 1.2, 0.02, phase), y + Math.sin(local * 0.05 + phase) * 0.2, z]}>
    <B p={[-0.18, 0, 0]} s={[0.36, 0.04, 0.08]} c="#1a1426" r={[0, 0, 0.4]} />
    <B p={[0.18, 0, 0]} s={[0.36, 0.04, 0.08]} c="#1a1426" r={[0, 0, -0.4]} />
  </group>
);

/** Trawler Inggris — DIBANGUN dari fig1 anatomy (50 bagian).
 *  Lambung hitam + garis air merah, rumah geladak putih + anjungan,
 *  cerobong + asap, tiang + radar + tali, winch + drum, kabel trawl,
 *  otter board, jaring + 3 cod, peti, jangkar, sekoci, Red Ensign. */
const Trawler: React.FC<{ x: number; z: number; local: number; s?: number; net?: boolean }> = ({ x, z, local, s = 1, net = true }) => {
  const bob = Math.sin(local * 0.06) * 0.05;
  const roll = Math.sin(local * 0.05) * 0.02;
  return (
    <group position={[x, bob, z]} scale={[s, s, s]} rotation={[0, 0, roll]}>
      {/* lambung hitam + garis air merah */}
      <B p={[0, 0.7, 0]} s={[5.2, 1.0, 1.6]} c={HULL_BLACK} />
      <B p={[0, 0.35, 0]} s={[5.3, 0.25, 1.65]} c={FLAG_RED} />
      {/* haluan meruncing */}
      <Cone p={[2.9, 0.7, 0]} s={[0.8, 1.0, 0.8]} c={HULL_BLACK} r={[0, 0, -Math.PI / 2]} seg={4} />
      <Cone p={[2.9, 0.35, 0]} s={[0.8, 0.25, 0.8]} c={FLAG_RED} r={[0, 0, -Math.PI / 2]} seg={4} />
      {/* geladak putih */}
      <B p={[0, 1.25, 0]} s={[4.6, 0.12, 1.4]} c={DECK_WHITE} />
      {/* rumah geladak + anjungan */}
      <B p={[-0.6, 1.9, 0]} s={[2.2, 1.2, 1.3]} c={DECK_WHITE} />
      <B p={[-0.6, 2.6, 0]} s={[1.6, 0.5, 1.1]} c={DECK_WHITE} />
      <B p={[-0.6, 2.6, 0.58]} s={[1.2, 0.3, 0.06]} c="#8ab8d8" />
      {/* cerobong + asap */}
      <Cyl p={[1.2, 2.2, 0]} s={[0.35, 0.42, 1.4, 0]} c={FLAG_RED} seg={10} />
      <Smoke x={1.2} y={2.9} z={0} local={local} s={0.5} />
      {/* tiang + radar */}
      <Cyl p={[-2.0, 2.4, 0]} s={[0.07, 0.07, 2.2, 0]} c="#2a2a26" seg={8} />
      <B p={[-2.0, 3.5, 0]} s={[0.7, 0.08, 0.08]} c="#2a2a26" r={[0, 0, Math.sin(local * 0.1) * 0.3]} />
      <Sph p={[-2.0, 3.2, 0]} s={[0.14, 0.14, 0.14]} c={DECK_WHITE} />
      {/* tali-temali */}
      <B p={[-1.0, 3.0, 0]} s={[2.2, 0.04, 0.04]} c="#3a2a1a" r={[0, 0, -0.35]} />
      <B p={[0.6, 3.0, 0]} s={[1.8, 0.04, 0.04]} c="#3a2a1a" r={[0, 0, 0.3]} />
      {/* winch + drum di buritan */}
      <Cyl p={[1.9, 1.5, 0]} s={[0.3, 0.3, 0.5, 0]} c="#5a4632" seg={10} r={[Math.PI / 2, 0, 0]} />
      <B p={[1.9, 1.5, 0.4]} s={[0.5, 0.5, 0.06]} c="#3a2a1a" />
      {/* kabel trawl ke belakang + otter board */}
      {net && (
        <>
          <B p={[3.4, 0.9, 0.3]} s={[1.6, 0.05, 0.05]} c="#3a2a1a" r={[0, 0, -0.2]} />
          <B p={[3.4, 0.9, -0.3]} s={[1.6, 0.05, 0.05]} c="#3a2a1a" r={[0, 0, -0.2]} />
          <B p={[4.3, 0.6, 0.3]} s={[0.3, 0.6, 0.06]} c="#6a4a2a" />
          <B p={[4.3, 0.6, -0.3]} s={[0.3, 0.6, 0.06]} c="#6a4a2a" />
          {/* jaring + 3 cod di dalamnya */}
          <B p={[4.6, 0.4, 0]} s={[0.9, 0.7, 0.9]} c="#8a8a7a" op={0.55} />
          <Cod3D p={[4.6, 0.4, 0.2]} s={0.5} />
          <Cod3D p={[4.7, 0.3, -0.2]} s={0.45} r={[0, Math.PI, 0]} />
          <Cod3D p={[4.5, 0.55, 0]} s={0.4} r={[0, 0.4, 0]} />
        </>
      )}
      {/* peti ikan di geladak */}
      <B p={[0.6, 1.5, 0.4]} s={[0.6, 0.35, 0.5]} c="#a8763e" />
      <B p={[0.6, 1.5, -0.4]} s={[0.6, 0.35, 0.5]} c="#8a5a2a" />
      {/* jangkar di haluan */}
      <B p={[2.4, 0.9, 0.85]} s={[0.1, 0.5, 0.06]} c="#2a2a26" />
      {/* sekoci */}
      <B p={[-1.6, 1.6, 0.7]} s={[0.9, 0.3, 0.35]} c={FLAG_RED} />
      {/* Red Ensign di buritan */}
      <Cyl p={[-2.7, 2.0, 0]} s={[0.05, 0.05, 1.2, 0]} c="#2a2a26" seg={6} />
      <B p={[-2.45, 2.4, 0]} s={[0.5, 0.35, 0.04]} c={FLAG_RED} />
      {void local}
    </group>
  );
};

/** Kapal patroli Islandia — DIBANGUN dari fig2 anatomy (47 bagian).
 *  Lambung putih kecil + garis biru, SATU meriam, anjungan + kapten,
 *  tiang + bendera Islandia + radar, lampu sorot, cutter + hook + kabel,
 *  titik potong berkilat, jaring terpotong, 2 cod bebas, pelampung,
 *  2 awak geladak, penyok tabrakan (dent). cut 0..1 = seberapa jauh
 *  hook sudah menarik kabel trawl. */
const PatrolBoat: React.FC<{ x: number; z: number; local: number; s?: number; cut?: number; dent?: boolean }> = ({ x, z, local, s = 1, cut = 0, dent = false }) => {
  const bob = Math.sin(local * 0.09 + 1) * 0.07;
  const roll = Math.sin(local * 0.07 + 1) * 0.03;
  return (
    <group position={[x, bob, z]} scale={[s, s, s]} rotation={[0, 0, roll]}>
      {/* lambung putih + garis biru */}
      <B p={[0, 0.55, 0]} s={[3.2, 0.7, 1.1]} c={DECK_WHITE} />
      <B p={[0, 0.3, 0]} s={[3.3, 0.18, 1.15]} c={ICE_BLUE} />
      {/* haluan meruncing */}
      <Cone p={[1.9, 0.55, 0]} s={[0.55, 0.7, 0.55]} c={DECK_WHITE} r={[0, 0, -Math.PI / 2]} seg={4} />
      {/* SATU meriam di haluan */}
      <Cyl p={[1.4, 0.95, 0]} s={[0.12, 0.16, 0.5, 0]} c="#2a2a26" seg={8} r={[0, 0, Math.PI / 2]} />
      <B p={[1.7, 0.95, 0]} s={[0.5, 0.1, 0.1]} c="#2a2a26" r={[0, 0, 0]} />
      {/* anjungan + kapten */}
      <B p={[-0.4, 1.2, 0]} s={[1.4, 0.9, 0.9]} c={DECK_WHITE} />
      <B p={[-0.4, 1.75, 0.5]} s={[1.0, 0.3, 0.06]} c="#8ab8d8" />
      <Sph p={[-0.4, 2.2, 0]} s={[0.22, 0.22, 0.22]} c="#ffe2c2" />
      <B p={[-0.4, 1.95, 0]} s={[0.4, 0.3, 0.3]} c={COD_ORANGE} />
      {/* tiang + bendera Islandia (biru-putih-merah) + radar */}
      <Cyl p={[-1.2, 1.9, 0]} s={[0.06, 0.06, 1.8, 0]} c="#2a2a26" seg={8} />
      <B p={[-0.95, 2.6, 0]} s={[0.5, 0.3, 0.04]} c={ICE_BLUE} />
      <B p={[-0.95, 2.6, 0]} s={[0.5, 0.1, 0.05]} c="#f5f2ea" />
      <B p={[-0.95, 2.6, 0]} s={[0.1, 0.3, 0.05]} c={FLAG_RED} />
      <Sph p={[-1.2, 2.3, 0]} s={[0.12, 0.12, 0.12]} c={DECK_WHITE} />
      {/* lampu sorot */}
      <Sph p={[0.6, 1.6, 0]} s={[0.14, 0.14, 0.14]} c="#f2d98a" />
      {/* cutter: hook + kabel penarik di buritan */}
      <B p={[-1.7, 1.0, 0]} s={[0.5, 0.08, 0.08]} c="#d8d8d8" r={[0, 0, 0.3 + cut * 0.4]} />
      <B p={[-1.9 - cut * 0.8, 1.2 + cut * 0.3, 0]} s={[0.35, 0.35, 0.06]} c="#d8d8d8" />
      {/* titik potong berkilat saat cut > 0.5 */}
      {cut > 0.5 && <Sph p={[-2.2, 1.3, 0]} s={[0.25, 0.25, 0.25]} c="#ffd94a" op={0.8 - cut * 0.3} />}
      {/* jaring terpotong (jatuh saat cut) */}
      {cut > 0.3 && <B p={[-2.4, 0.5 - (cut - 0.3) * 0.8, 0.4]} s={[0.6, 0.4, 0.5]} c="#8a8a7a" op={0.5} r={[0, 0.3, 0.2]} />}
      {/* 2 cod bebas */}
      {cut > 0.5 && (
        <>
          <Cod3D p={[-2.6, 0.3, 0.5]} s={0.45} r={[0, 0.5, 0]} />
          <Cod3D p={[-2.8, 0.2, -0.4]} s={0.4} r={[0, -0.4, 0]} />
        </>
      )}
      {/* pelampung */}
      <Cyl p={[0.6, 1.0, 0.58]} s={[0.22, 0.22, 0.08, 0]} c={COD_ORANGE} seg={12} r={[Math.PI / 2, 0, 0]} />
      {/* 2 awak geladak */}
      <Sph p={[0.9, 1.5, 0.3]} s={[0.18, 0.18, 0.18]} c="#ffe2c2" />
      <B p={[0.9, 1.25, 0.3]} s={[0.3, 0.35, 0.25]} c={COD_ORANGE} />
      <Sph p={[0.9, 1.5, -0.3]} s={[0.18, 0.18, 0.18]} c="#ffe2c2" />
      <B p={[0.9, 1.25, -0.3]} s={[0.3, 0.35, 0.25]} c={SEA_MID} />
      {/* penyok tabrakan di lambung (S7) */}
      {dent && <Sph p={[1.2, 0.55, 0.58]} s={[0.3, 0.2, 0.08]} c="#8a8a7a" />}
      {void local}
    </group>
  );
};

/** Fregat Royal Navy — DIBANGUN dari fig3 anatomy (45 bagian).
 *  Lambung abu-abu besar + pita putih, menara meriam, superstruktur +
 *  anjungan + perwira, cerobong + asap, tiang radar + kubah + antena,
 *  helideck, 2 sekoci + derek, White Ensign, jangkar, cipratan tabrakan,
 *  2 pelaut. */
const Frigate: React.FC<{ x: number; z: number; local: number; s?: number; ram?: number }> = ({ x, z, local, s = 1, ram = 0 }) => {
  const bob = Math.sin(local * 0.05 + 2) * 0.04;
  const lunge = ram * 0.8;
  return (
    <group position={[x - lunge, bob, z]} scale={[s, s, s]}>
      {/* lambung abu-abu + pita putih */}
      <B p={[0, 0.9, 0]} s={[7.5, 1.4, 2.0]} c={HULL_GREY} />
      <B p={[0, 0.5, 0]} s={[7.6, 0.3, 2.05]} c={DECK_WHITE} />
      {/* haluan meruncing */}
      <Cone p={[4.2, 0.9, 0]} s={[0.9, 1.4, 1.0]} c={HULL_GREY} r={[0, 0, -Math.PI / 2]} seg={4} />
      {/* menara meriam di haluan */}
      <Cyl p={[3.0, 1.8, 0]} s={[0.5, 0.55, 0.5, 0]} c="#4a4f56" seg={12} />
      <B p={[3.4, 1.9, 0]} s={[1.0, 0.16, 0.16]} c="#2a2a26" />
      {/* superstruktur + anjungan + perwira */}
      <B p={[-0.5, 2.2, 0]} s={[3.4, 1.4, 1.6]} c="#8a8f96" />
      <B p={[-0.5, 3.0, 0]} s={[2.2, 0.6, 1.3]} c="#8a8f96" />
      <B p={[-0.5, 3.0, 0.68]} s={[1.8, 0.35, 0.06]} c="#8ab8d8" />
      <Sph p={[-0.5, 3.5, 0]} s={[0.24, 0.24, 0.24]} c="#ffe2c2" />
      <B p={[-0.5, 3.2, 0]} s={[0.45, 0.35, 0.35]} c={NAVY_GOLD} />
      {/* cerobong + asap */}
      <Cyl p={[1.6, 2.6, 0]} s={[0.4, 0.48, 1.6, 0]} c="#2a2a26" seg={10} />
      <Smoke x={1.6} y={3.4} z={0} local={local} s={0.6} />
      {/* tiang radar + kubah + antena */}
      <Cyl p={[-2.2, 3.0, 0]} s={[0.09, 0.09, 2.4, 0]} c="#2a2a26" seg={8} />
      <Sph p={[-2.2, 4.2, 0]} s={[0.3, 0.3, 0.3]} c={DECK_WHITE} />
      <B p={[-2.2, 4.5, 0]} s={[0.9, 0.08, 0.08]} c="#2a2a26" r={[0, 0, Math.sin(local * 0.12) * 0.4]} />
      {/* helideck di buritan */}
      <B p={[-3.0, 1.65, 0]} s={[1.6, 0.1, 1.6]} c="#3a3f4a" />
      <Disc p={[-3.0, 1.72, 0]} s={0.45} c="#f5f2ea" op={0.85} r={[-Math.PI / 2, 0, 0]} />
      {/* 2 sekoci + derek */}
      <B p={[-1.6, 2.0, 1.0]} s={[1.0, 0.3, 0.4]} c={FLAG_RED} />
      <B p={[-1.6, 2.0, -1.0]} s={[1.0, 0.3, 0.4]} c={FLAG_RED} />
      <Cyl p={[-1.6, 2.4, 0]} s={[0.06, 0.06, 0.9, 0]} c="#2a2a26" seg={6} />
      {/* White Ensign di buritan */}
      <Cyl p={[-3.9, 2.2, 0]} s={[0.05, 0.05, 1.3, 0]} c="#2a2a26" seg={6} />
      <B p={[-3.65, 2.6, 0]} s={[0.5, 0.35, 0.04]} c="#f5f2ea" />
      <B p={[-3.65, 2.6, 0]} s={[0.5, 0.08, 0.05]} c={FLAG_RED} />
      <B p={[-3.65, 2.6, 0]} s={[0.08, 0.35, 0.05]} c={FLAG_RED} />
      {/* jangkar */}
      <B p={[3.6, 1.1, 1.05]} s={[0.1, 0.5, 0.06]} c="#2a2a26" />
      {/* 2 pelaut di geladak */}
      <Sph p={[1.0, 1.9, 0.5]} s={[0.18, 0.18, 0.18]} c="#ffe2c2" />
      <B p={[1.0, 1.65, 0.5]} s={[0.3, 0.35, 0.25]} c={NAVY_GOLD} />
      <Sph p={[1.0, 1.9, -0.5]} s={[0.18, 0.18, 0.18]} c="#ffe2c2" />
      <B p={[1.0, 1.65, -0.5]} s={[0.3, 0.35, 0.25]} c={NAVY_GOLD} />
      {/* cipratan tabrakan di haluan (S7, ram 0..1) */}
      {ram > 0.1 && (
        <>
          <Sph p={[4.6, 0.6, 0.4]} s={[0.5 * ram, 0.5 * ram, 0.4 * ram]} c={FOAM} op={0.7} />
          <Sph p={[4.9, 0.9, -0.3]} s={[0.35 * ram, 0.35 * ram, 0.3 * ram]} c="#ffffff" op={0.6} />
          <Sph p={[4.4, 1.1, 0]} s={[0.3 * ram, 0.3 * ram, 0.25 * ram]} c={FOAM} op={0.6} />
        </>
      )}
      {void local}
    </group>
  );
};

/** Cincin zona di laut (S6): tiga cincin konsentris yang membesar
 *  satu demi satu — 12 mil (putih), 50 mil (kuning), 200 mil (merah).
 *  Prinsip Hairline cod-zones: cincin yang dipilih meluncur keluar
 *  dan naik; di video cincin membesar dari pulau. */
const ZoneRings: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => {
  const r1 = Math.max(0, Math.min(1, local / 18));
  const r2 = Math.max(0, Math.min(1, (local - 18) / 18));
  const r3 = Math.max(0, Math.min(1, (local - 36) / 18));
  return (
    <group position={[x, 0.08, z]} scale={[s, s, s]}>
      {r1 > 0 && <Ring p={[0, 0, 0]} inner={1.7 * r1} outer={1.9 * r1} c="#f5f2ea" op={0.9} />}
      {r2 > 0 && <Ring p={[0, 0.02, 0]} inner={2.9 * r2} outer={3.1 * r2} c="#f2d03b" op={0.9} />}
      {r3 > 0 && <Ring p={[0, 0.04, 0]} inner={4.4 * r3} outer={4.6 * r3} c="#e86a1f" op={0.95} />}
    </group>
  );
};

/** Pulau Islandia di kejauhan: batu gelap + rumput hijau + mercusuar
 *  kecil merah-putih. */
const Island3D: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, -0.3, 0]} s={[3.2, 1.1, 1.8]} c="#3a3f4a" />
    <Sph p={[-1.2, 0.1, 0]} s={[1.6, 0.6, 1.2]} c="#2e7d4f" />
    <Sph p={[1.4, 0.05, 0]} s={[1.4, 0.5, 1.0]} c="#2e7d4f" />
    {/* mercusuar */}
    <Cyl p={[0.6, 1.0, 0]} s={[0.18, 0.24, 1.2, 0]} c="#f5f2ea" seg={10} />
    <Cyl p={[0.6, 1.7, 0]} s={[0.2, 0.2, 0.25, 0]} c={FLAG_RED} seg={10} />
    <Sph p={[0.6, 1.9, 0]} s={[0.28, 0.28, 0.28]} c="#f2d98a" op={0.25 + Math.sin(local * 0.2) * 0.08} />
    {void local}
  </group>
);

/** Meja perundingan NATO (S8): meja + dokumen + bendera NATO biru +
 *  papan KEFLAVIK + kartu truf. */
const NatoTable: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.9, 0]} s={[3.4, 0.2, 1.8]} c="#6a4a2a" />
    <B p={[-1.4, 0.45, -0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    <B p={[1.4, 0.45, -0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    <B p={[-1.4, 0.45, 0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    <B p={[1.4, 0.45, 0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    {/* dokumen perjanjian terbuka + segel */}
    <B p={[0, 1.05, 0.2]} s={[1.4, 0.05, 1.0]} c="#ffffff" r={[0, 0.1, 0]} />
    <Cyl p={[0.4, 1.1, 0.2]} s={[0.14, 0.14, 0.06, 0]} c="#c23a12" seg={10} />
    {/* bendera NATO: tiang + biru + bintang putih */}
    <Cyl p={[-1.5, 1.5, 0]} s={[0.06, 0.06, 1.1, 0]} c="#1a1426" seg={6} />
    <B p={[-1.15, 1.75, 0]} s={[0.6, 0.45, 0.04]} c="#1d5a8a" />
    <Sph p={[-1.15, 1.75, 0.06]} s={[0.1, 0.1, 0.03]} c="#f5f2ea" />
    {/* papan KEFLAVIK */}
    <B p={[1.2, 1.3, -0.4]} s={[1.0, 0.5, 0.08]} c="#f5f2ea" r={[0, -0.2, 0]} />
    <B p={[1.2, 1.3, -0.36]} s={[0.9, 0.08, 0.09]} c="#123a5c" />
    {/* kartu truf putih di atas meja */}
    <B p={[0.9, 1.08, 0.5]} s={[0.7, 0.05, 0.5]} c="#ffffff" r={[0, 0.3, 0]} />
    <B p={[0.9, 1.1, 0.5]} s={[0.5, 0.05, 0.08]} c="#123a5c" />
    {/* lilin menyala */}
    <Cyl p={[0, 1.15, -0.6]} s={[0.08, 0.1, 0.3, 0]} c="#f5f2ea" seg={8} />
    <FlameTongue p={[0, 1.3, -0.6]} h={0.35} w={0.12} c="#e85d1f" />
    {void local}
  </group>
);

/** Pangkalan Keflavik di latar (S8): hangar + menara kontrol + landasan. */
const KeflavikBase: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    {/* landasan */}
    <B p={[0, 0.06, 2]} s={[10, 0.12, 3]} c="#3a3a3a" />
    {[-3.5, -1.2, 1.2, 3.5].map((px, i) => (
      <B key={i} p={[px, 0.14, 2]} s={[1.0, 0.05, 0.3]} c="#f5f2ea" />
    ))}
    {/* hangar */}
    <B p={[-3, 1.4, -2]} s={[4, 2.8, 3]} c="#5a4a3a" />
    <B p={[-3, 2.9, -2]} s={[4.4, 0.3, 3.4]} c="#3a2a1a" />
    <B p={[-3, 1.0, -0.45]} s={[2.6, 2.0, 0.1]} c="#2a2018" />
    {/* menara kontrol */}
    <B p={[3.5, 1.6, -2]} s={[0.9, 3.2, 0.9]} c="#8a7a5a" />
    <B p={[3.5, 3.5, -2]} s={[1.6, 0.9, 1.6]} c="#4a7a9a" />
    <B p={[3.5, 4.1, -2]} s={[0.4, 0.4, 0.4]} c="#c23a12" />
    {void local}
  </group>
);

const CFGS: Cfg[] = [
  // S1 hook malam: laut gelap, bulan, kapal patroli vs fregat
  { skyTop: "#0a1224", skyHor: "#1d2a44", fog: "#101a2a", groundTex: seaTex, groundColor: "#1d5a8a", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.9, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S2 garis 12 mil siang: langit biru cerah, laut tenang
  { skyTop: "#2a6ab8", skyHor: "#cfe8f8", fog: "#7a9ab8", groundTex: seaTex, groundColor: "#1d5a8a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.6, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S3 trawler + fregat siang: laut biru, awan
  { skyTop: "#3a7ab8", skyHor: "#d8e8f2", fog: "#8a9aab", groundTex: seaTex, groundColor: "#1d5a8a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.6, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S4 tujuh kapal siang: laut ramai, ombak
  { skyTop: "#2a6ab8", skyHor: "#d8e8f2", fog: "#7a9ab8", groundTex: seaTex, groundColor: "#1d5a8a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S5 pemotong jaring siang: laut dekat, jaring
  { skyTop: "#3a7ab8", skyHor: "#d8e8f2", fog: "#8a9aab", groundTex: seaTex, groundColor: "#1d5a8a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S6 cincin membesar senja: langit jingga di cakrawala
  { skyTop: "#2a3a5a", skyHor: "#f2a93b", fog: "#8a6a4a", groundTex: seaTex, groundColor: "#1d5a8a", sunPos: [6, 5, -55], sunR: 3.2, sunColor: "#f2a93b", camPos: [0, 3.2, 14], camLook: [0, 1.6, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [8, 10, 6], dirInt: 1.5, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S7 tabrakan senja gelap: laut bergelombang, langit merah
  { skyTop: "#2a1a24", skyHor: "#e85d1f", fog: "#5a2a1a", groundTex: seaTex, groundColor: "#123a5c", sunPos: [6, 4, -55], sunR: 3.4, sunColor: "#e4572e", camPos: [0, 3.2, 14], camLook: [0, 1.6, -5], fov: 46, dirColor: "#ffb09e", dirPos: [8, 10, 6], dirInt: 1.4, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S8 meja perundingan siang tenang: plaza batu + pangkalan
  { skyTop: "#3a7ab8", skyHor: "#d8e0e8", fog: "#8a9aab", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.0, fogNear: 26, fogFar: 90 },
  // S9 di balik peta: langit cerah + laut tenang
  { skyTop: "#2a5a8a", skyHor: "#b8d0ec", fog: "#7a9ab8", groundTex: seaTex, groundColor: "#1d5a8a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 26, fogFar: 90 },
  // S10 di balik foto: interior gelap hangat
  { skyTop: "#1a1410", skyHor: "#2a2018", fog: "#241c14", groundTex: woodTex, groundColor: "#c7b89a", sunPos: [-8, 12, -55], sunR: 1.5, sunColor: "#f2a93b", camPos: [0, 3.0, 12], camLook: [0, 1.4, -4], fov: 46, dirColor: "#ffb36b", dirPos: [4, 10, 6], dirInt: 1.3, amb: 0.9, fogNear: 22, fogFar: 80 },
  // S11 laut tenang senja: cod melompat, matahari rendah
  { skyTop: "#3a2a3a", skyHor: "#f2a93b", fog: "#8a5a3a", groundTex: seaTex, groundColor: "#1d5a8a", sunPos: [6, 6, -55], sunR: 3.2, sunColor: "#f2a93b", camPos: [0, 3.4, 14], camLook: [0, 2.0, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.5, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S12 end card golden hour: laut tenang + kapal berlayar pergi
  { skyTop: "#3a2a3a", skyHor: "#f2a93b", fog: "#8a5a3a", groundTex: seaTex, groundColor: "#1d5a8a", sunPos: [6, 6, -55], sunR: 3.2, sunColor: "#f2a93b", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.5, amb: 0.9, fogNear: 26, fogFar: 90 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars extra />
    <Ground cfg={cfg} />
    <PatrolBoat x={-3.5} z={-6} local={local} s={1.0} />
    <Frigate x={3.5} z={-7} local={local} s={1.0} />
    <Cod3D p={[0, 0.5, -3]} s={1.2} r={[0, 0.4, 0]} />
    <Wave x={-5} z={-2} local={local} s={1.0} phase={0} />
    <Wave x={2} z={-1} local={local} s={1.2} phase={2} />
    <Wave x={5} z={-4} local={local} s={0.9} phase={4} />
    <Bird x={-4} y={9} z={-20} local={local} phase={0} />
    <Parapet />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Island3D x={-4.5} z={-12} local={local} s={1.0} />
    <PatrolBoat x={0} z={-5} local={local} s={1.0} />
    <Ring p={[0, 0.1, -5]} inner={1.7} outer={1.9} c="#f5f2ea" op={0.9} />
    <Cod3D p={[1.2, 0.4, -4]} s={0.9} r={[0, -0.3, 0]} />
    <Wave x={-4} z={-2} local={local} s={1.0} phase={1} />
    <Wave x={4} z={-3} local={local} s={1.1} phase={3} />
    <Bird x={3} y={10} z={-22} local={local} phase={2} />
    <Parapet />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Trawler x={-1.5} z={-5} local={local} s={1.0} />
    <Frigate x={3.5} z={-9} local={local} s={0.9} />
    <Cod3D p={[2.5, 0.4, -2]} s={0.8} r={[0, 0.5, 0]} />
    <Wave x={-5} z={-2} local={local} s={1.0} phase={0} />
    <Wave x={1} z={-1} local={local} s={1.2} phase={2} />
    <Wave x={5} z={-3} local={local} s={0.9} phase={4} />
    <Parapet />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  const boats = [-6, -4, -2, 0, 2, 4, 6];
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Ground cfg={cfg} />
      <Frigate x={0} z={-10} local={local} s={1.1} />
      {boats.map((bx, i) => (
        <PatrolBoat key={i} x={bx} z={-4 - (i % 2) * 1.5} local={local + i * 7} s={0.7} />
      ))}
      <Wave x={-5} z={-1} local={local} s={1.0} phase={0} />
      <Wave x={3} z={-2} local={local} s={1.1} phase={3} />
      <Parapet />
    </group>
  );
};

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Hook menarik kabel trawl selama adegan (cut 0 -> 1).
  const cut = Math.max(0, Math.min(1, (local - 30) / 60));
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Ground cfg={cfg} />
      <Trawler x={2.5} z={-6} local={local} s={1.0} net={cut < 0.6} />
      <PatrolBoat x={-2.5} z={-4} local={local} s={1.0} cut={cut} />
      {/* kabel penarik antara kapal patroli dan jaring trawler */}
      <B p={[0, 0.9, -5]} s={[4.5, 0.05, 0.05]} c="#3a2a1a" r={[0, 0, 0.1 - cut * 0.15]} />
      <Cod3D p={[0.5, 0.4, -2]} s={0.9} r={[0, 0.3, 0]} />
      <Wave x={-4} z={-1} local={local} s={1.0} phase={1} />
      <Wave x={4} z={-2} local={local} s={1.1} phase={3} />
      <Parapet />
    </group>
  );
};

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Island3D x={0} z={-10} local={local} s={1.2} />
    <ZoneRings x={0} z={-6} local={local} s={1.0} />
    <Cod3D p={[3, 0.4, -3]} s={0.9} r={[0, -0.4, 0]} />
    <Wave x={-5} z={-1} local={local} s={1.0} phase={0} />
    <Wave x={5} z={-2} local={local} s={1.1} phase={2} />
    <Parapet />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Fregat meluncur menabrak kapal patroli (ram 0 -> 1).
  const ram = Math.max(0, Math.min(1, (local - 20) / 40));
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Ground cfg={cfg} />
      <Frigate x={2.5} z={-6} local={local} s={1.0} ram={ram} />
      <PatrolBoat x={-1.5} z={-5} local={local} s={1.0} dent={ram > 0.5} />
      <Wave x={-4} z={-1} local={local} s={1.2} phase={1} />
      <Wave x={4} z={-2} local={local} s={1.2} phase={3} />
      <Smoke x={0} y={1} z={-5} local={local} s={0.7} color="#eaf4ff" />
      <Parapet />
    </group>
  );
};

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <KeflavikBase x={0} z={-10} local={local} s={1.0} />
    <NatoTable x={0.5} z={-3} local={local} s={1.1} />
    <CourtyardScatter seed={55} count={0} fg={false} />
    <Parapet />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Island3D x={0} z={-10} local={local} s={1.2} />
    <ZoneRings x={0} z={-6} local={local} s={1.0} />
    <Bird x={0} y={10} z={-20} local={local} phase={0} />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <B p={[0, 2.5, -8]} s={[16, 5, 0.6]} c="#3a2a1a" />
    <B p={[0, 5.2, -8]} s={[16, 0.4, 0.8]} c="#5a3a1a" />
    {/* Halo cahaya dingin di belakang bingkai foto. */}
    <Disc p={[0, 3.2, -7.6]} s={3.2} c="#9fc4e0" op={0.1} />
    <TorchPole x={-3.8} z={-5} local={local} s={1.0} />
    <TorchPole x={3.8} z={-5} local={local} s={1.0} />
    <B p={[0, 0.06, 1.5]} s={[5, 0.08, 7]} c="#123a5c" />
    <CourtyardScatter seed={58} count={6} />
    <Parapet tone="#1e212b" />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Cod melompat: busur naik-turun (sama dengan Scene11 2D).
  const jumpT = Math.max(0, Math.min(1, (local - 10) / 60));
  const jumpY = 0.5 + Math.sin(jumpT * Math.PI) * 2.2;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Ground cfg={cfg} />
      <Cod3D p={[3.5, jumpY, -7]} s={0.9} r={[0, 0.3, -0.5 + jumpT * 1.0]} />
      <Wave x={-3} z={-2} local={local} s={1.0} phase={0} />
      <Wave x={3} z={-3} local={local} s={1.1} phase={2} />
      <Island3D x={-5} z={-12} local={local} s={0.9} />
      <Bird x={-4} y={9} z={-20} local={local} phase={1} />
      <Parapet />
    </group>
  );
};

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars extra />
    <Ground cfg={cfg} />
    <Trawler x={-3} z={-7} local={local} s={0.9} />
    <PatrolBoat x={3} z={-6} local={local} s={0.9} />
    <Cod3D p={[0, 0.5, -3]} s={1.0} r={[0, 0.4, 0]} />
    <Island3D x={0} z={-12} local={local} s={1.0} />
    <Wave x={-4} z={-1} local={local} s={1.0} phase={0} />
    <Wave x={4} z={-2} local={local} s={1.1} phase={2} />
    <Parapet />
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
  const [warmHandle] = useState(() => delayRender("cod3d warmup"));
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
      <ambientLight intensity={cfg.amb} color="#fff4e0" />
      <hemisphereLight args={["#cfe4ff", "#8a6a4a", 0.5]} />
      <directionalLight position={cfg.dirPos} color={cfg.dirColor} intensity={cfg.dirInt} />
      <World local={local} cfg={cfg} />
    </group>
  );
};

/** Dunia 3D untuk satu adegan. Dipakai Video35 di bawah overlay karakter. */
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
