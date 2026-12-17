// world3d.tsx — Dunia 3D Soccer War (#20, Video34).
// 2D cartoon bean-head di atas dunia 3D yang detail, vertikal 9:16.
// Dipakai Video34 (12 adegan, durasi 60 detik, 1800 frame, 30 fps).
//
// Peringatan: JANGAN pakai prop kit GLB (folder public/bridge/ tidak
// ada, semua 404). Semua prop dibangun dari kode di sini:
// stadion, ladang petani, pesawat pembom, kota Nueva Ocotepeque,
// jam 100 jam — dari boxGeo + primitif three.js. Warna: hijau
// lapangan lawan merah bata tanah kering.
//
// Kamera hampir selalu diam: satu posisi per adegan, tanpa pan/tilt/
// tracking. Gerakan datang dari isi adegan (ombak, asap, layar
// mengembang, tembakan meriam), bukan dari kamera.
//
// Komposisi lokal (Video34) — TIDAK untuk diunggah ke repo tanpa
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

const dirtTex = () =>
  canvasTex("dirt29", 256, 256, (g) => {
    g.fillStyle = "#5a4632";
    g.fillRect(0, 0, 256, 256);
    const r = rng(45);
    for (let i = 0; i < 1100; i++) {
      const v = 90 + Math.floor(r() * 60);
      g.fillStyle = `rgb(${v},${v - 20},${v - 45})`;
      g.fillRect(r() * 256, r() * 256, 2, 2);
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

const Hills = ({ colors, z1 = -30 }: { colors: [string, string, string]; z1?: number }) => (
  <group>
    <Sph p={[-13, -1.5, z1]} s={[13, 4.2, 5]} c={colors[0]} />
    <Sph p={[11, -1.8, z1 - 3]} s={[14, 4.8, 5]} c={colors[1]} />
    <Sph p={[0, -2.2, z1 - 7]} s={[16, 5.2, 5]} c={colors[2]} />
  </group>
);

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
/* Prop Soccer War — semua dibangun dari kode.                         */
/* Motif: BOLA SEPAK (S1/S2/S5/S11/S12) + STADION (S1/S2) + LADANG    */
/* (S3/S4/S5) + PESAWAT PEMBOM (S6) + KOTA NUEVA OCOTEPEQUE (S7) +    */
/* JAM 100 JAM (S8).                                                   */
/* Acuan anatomy: fig1 stadion (42 bagian), fig2 ladang (40 bagian),  */
/* fig3 pesawat (41 bagian).                                           */
/* Acuan Hairline: soccer-land.js (tanah tiga petak + bola).           */
/* ------------------------------------------------------------------ */

const FIELD_GREEN = "#2e7d4f";
const FIELD_LIGHT = "#358a58";
const DIRT_DARK = "#7a3418";
const STAND_GREY = "#5a606e";
const STAND_LIGHT = "#767c8a";
const FLOOD_YELLOW = "#f2d98a";
const PLANE_GREEN = "#4a5a2a";
const PLANE_DARK = "#2a3a1a";

/** Bola sepak 3D: bola putih + bercak hitam (pentagon). Harus langsung
 *  kebaca BOLA SEPAK, bukan bola putih polos. */
const SoccerBall3D: React.FC<{ p: [number, number, number]; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Sph p={[0, 0, 0]} s={[0.32, 0.32, 0.32]} c="#f5f2ea" />
    <Sph p={[0, 0, 0.3]} s={[0.1, 0.1, 0.05]} c="#1a1426" />
    <Sph p={[0.28, 0.1, 0.08]} s={[0.09, 0.09, 0.05]} c="#1a1426" />
    <Sph p={[-0.28, 0.1, 0.08]} s={[0.09, 0.09, 0.05]} c="#1a1426" />
    <Sph p={[0, -0.22, 0.18]} s={[0.09, 0.09, 0.05]} c="#1a1426" />
    <Sph p={[0, 0.28, -0.12]} s={[0.09, 0.09, 0.05]} c="#1a1426" />
  </group>
);

/** Tiang lampu sorot stadion: tiang + kepala lampu + cahaya. */
const Floodlight: React.FC<{ x: number; z: number; local: number; s?: number; on?: boolean }> = ({ x, z, local, s = 1, on = true }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 3.5, 0]} s={[0.12, 0.16, 7, 0]} c="#2a2a26" seg={8} />
    <B p={[0, 7.1, 0]} s={[1.6, 0.7, 0.5]} c="#3a2a18" />
    <B p={[-0.5, 7.1, 0.26]} s={[0.4, 0.45, 0.06]} c={on ? FLOOD_YELLOW : "#5a5a4a"} />
    <B p={[0, 7.1, 0.26]} s={[0.4, 0.45, 0.06]} c={on ? FLOOD_YELLOW : "#5a5a4a"} />
    <B p={[0.5, 7.1, 0.26]} s={[0.4, 0.45, 0.06]} c={on ? FLOOD_YELLOW : "#5a5a4a"} />
    {on && <Sph p={[0, 7.1, 0.4]} s={[1.1, 0.8, 0.8]} c={FLOOD_YELLOW} op={0.14 + Math.sin(local * 0.2) * 0.03} />}
    {void local}
  </group>
);

/** Stadion sepak bola — DIBANGUN dari fig1 anatomy (42 bagian).
 *  Tribun bertingkat kiri/kanan/belakang, 2 tiang lampu sorot,
 *  lapangan hijau bergaris (lajur, garis tengah, lingkaran tengah,
 *  kotak penalti), 2 gawang + jaring, papan skor, pagar pembatas.
 *  night = lampu menyala + langit gelap. */
const Stadium: React.FC<{ x: number; z: number; local: number; s?: number; night?: boolean; score?: string }> = ({ x, z, local, s = 1, night = false, score = "1 - 0" }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    {/* lapangan hijau + lajur rumput */}
    <B p={[0, 0.06, 0]} s={[13, 0.12, 7]} c={FIELD_GREEN} />
    <B p={[-3.3, 0.09, 0]} s={[3.2, 0.06, 7]} c={FIELD_LIGHT} />
    <B p={[3.3, 0.09, 0]} s={[3.2, 0.06, 7]} c={FIELD_LIGHT} />
    {/* garis lapangan putih: tengah, lingkaran, kotak penalti */}
    <B p={[0, 0.14, 0]} s={[0.12, 0.05, 7]} c="#f5f2ea" />
    <Cyl p={[0, 0.14, 0]} s={[1.1, 1.1, 0.05, 0]} c="#f5f2ea" seg={24} r={[0, 0, 0]} />
    <B p={[-5.6, 0.14, 0]} s={[1.4, 0.05, 3.4]} c="#f5f2ea" />
    <B p={[5.6, 0.14, 0]} s={[1.4, 0.05, 3.4]} c="#f5f2ea" />
    {/* gawang kiri + kanan: tiang putih + jaring */}
    <B p={[-6.3, 0.5, -1.1]} s={[0.12, 1.0, 0.12]} c="#f5f2ea" />
    <B p={[-6.3, 0.5, 1.1]} s={[0.12, 1.0, 0.12]} c="#f5f2ea" />
    <B p={[-6.3, 1.0, 0]} s={[0.12, 0.12, 2.3]} c="#f5f2ea" />
    <B p={[-6.55, 0.5, 0]} s={[0.5, 0.9, 2.0]} c="#cfe3f2" op={0.45} />
    <B p={[6.3, 0.5, -1.1]} s={[0.12, 1.0, 0.12]} c="#f5f2ea" />
    <B p={[6.3, 0.5, 1.1]} s={[0.12, 1.0, 0.12]} c="#f5f2ea" />
    <B p={[6.3, 1.0, 0]} s={[0.12, 0.12, 2.3]} c="#f5f2ea" />
    <B p={[6.55, 0.5, 0]} s={[0.5, 0.9, 2.0]} c="#cfe3f2" op={0.45} />
    {/* tribun belakang: 4 tingkat kursi */}
    <B p={[0, 1.0, -6.5]} s={[14, 2.0, 1.2]} c={STAND_GREY} />
    <B p={[0, 2.2, -6.8]} s={[14, 0.5, 1.0]} c={STAND_LIGHT} />
    <B p={[0, 3.0, -7.1]} s={[14, 0.5, 1.0]} c={STAND_GREY} />
    <B p={[0, 3.8, -7.4]} s={[14, 0.5, 1.0]} c={STAND_LIGHT} />
    <B p={[0, 4.6, -7.7]} s={[14, 0.5, 1.0]} c={STAND_GREY} />
    {/* atap tribun */}
    <B p={[0, 5.2, -7.0]} s={[14.5, 0.3, 2.6]} c="#241726" />
    {/* tribun kiri + kanan (samping, lebih rendah) */}
    <B p={[-8.2, 1.0, 0]} s={[1.2, 2.0, 8]} c={STAND_GREY} />
    <B p={[-8.5, 2.2, 0]} s={[1.0, 0.5, 8]} c={STAND_LIGHT} />
    <B p={[8.2, 1.0, 0]} s={[1.2, 2.0, 8]} c={STAND_GREY} />
    <B p={[8.5, 2.2, 0]} s={[1.0, 0.5, 8]} c={STAND_LIGHT} />
    {/* kerumunan penonton: titik-titik warna di tribun */}
    {[-5, -3, -1, 1, 3, 5].map((px, i) => (
      <Sph key={i} p={[px, 2.6, -6.6]} s={[0.22, 0.22, 0.22]} c={i % 3 === 0 ? "#c23a12" : i % 3 === 1 ? "#f5f2ea" : "#2a4a9a"} />
    ))}
    {[-5, -1, 3].map((px, i) => (
      <Sph key={`l${i}`} p={[px, 2.6, -6.6]} s={[0.18, 0.18, 0.18]} c="#f2a93b" />
    ))}
    {/* lampu sorot */}
    <Floodlight x={-7} z={-5} local={local} s={1.0} on={night} />
    <Floodlight x={7} z={-5} local={local} s={1.0} on={night} />
    {/* pagar pembatas lapangan */}
    <B p={[0, 0.5, 4.2]} s={[14, 0.1, 0.1]} c="#8a8a8a" />
    <B p={[-7, 0.5, 4.2]} s={[0.1, 1.0, 0.1]} c="#8a8a8a" />
    <B p={[7, 0.5, 4.2]} s={[0.1, 1.0, 0.1]} c="#8a8a8a" />
    {void score}
  </group>
);

/** Rumah kayu petani — DIBANGUN dari fig2 anatomy (40 bagian).
 *  Dinding kayu, atap seng, cerobong + asap, pintu, 2 jendela menyala. */
const FarmHouse: React.FC<{ x: number; z: number; local: number; s?: number; lit?: boolean }> = ({ x, z, local, s = 1, lit = false }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 1.3, 0]} s={[3.4, 2.6, 2.4]} c="#a8763e" />
    <B p={[0, 2.75, 0]} s={[3.8, 0.3, 2.8]} c={DIRT_DARK} />
    <Cone p={[0, 3.9, 0]} s={[2.6, 1.6, 0]} c={DIRT_DARK} seg={4} r={[0, Math.PI / 4, 0]} />
    <B p={[1.2, 3.6, -0.3]} s={[0.5, 1.0, 0.5]} c="#8a5a3a" />
    <Smoke x={1.2} y={4.1} z={-0.3} local={local} s={0.4} />
    <B p={[0, 0.9, 1.22]} s={[0.8, 1.8, 0.1]} c="#5a3418" />
    <Sph p={[0.25, 0.9, 1.28]} s={[0.07, 0.07, 0.07]} c={FLOOD_YELLOW} />
    <B p={[-1.0, 1.3, 1.22]} s={[0.7, 0.8, 0.1]} c={lit ? FLOOD_YELLOW : "#2a2a30"} />
    <B p={[1.0, 1.3, 1.22]} s={[0.7, 0.8, 0.1]} c={lit ? FLOOD_YELLOW : "#2a2a30"} />
    {void local}
  </group>
);

/** Pohon pisang: batang + daun lebar. */
const BananaTree: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => {
  const sway = Math.sin(local * 0.03) * 0.05;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]} rotation={[0, 0, sway]}>
      <Cyl p={[0, 1.5, 0]} s={[0.16, 0.22, 3.0, 0]} c="#6a4a2a" seg={8} />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <B
            key={i}
            p={[Math.cos(a) * 0.9, 3.1, Math.sin(a) * 0.9]}
            s={[1.8, 0.08, 0.6]}
            c="#2e7d4f"
            r={[0, -a, 0.4]}
          />
        );
      })}
      <Sph p={[0, 3.0, 0]} s={[0.35, 0.25, 0.35]} c="#4a7a3a" />
    </group>
  );
};

/** Petak tanah ladang: tanah merah + baris tanaman + pagar kayu.
 *  taken = petak yang diambil kembali (tanaman layu, pagar miring). */
const FarmPlot: React.FC<{ x: number; z: number; local: number; s?: number; taken?: boolean }> = ({ x, z, local, s = 1, taken = false }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.12, 0]} s={[3.6, 0.24, 2.6]} c={taken ? "#6a3a1a" : "#8a5a2a"} />
    {/* baris tanaman hijau (atau cokelat layu kalau diambil) */}
    {[0, 1, 2].map((i) => (
      <B key={i} p={[0, 0.3, -0.8 + i * 0.8]} s={[3.2, 0.12, 0.3]} c={taken ? "#7a5a2a" : "#2e7d4f"} />
    ))}
    {/* pagar kayu di tepi petak */}
    <B p={[-1.8, 0.5, 0]} s={[0.12, 1.0, 2.6]} c="#6a4a2a" />
    <B p={[1.8, 0.5, 0]} s={[0.12, 1.0, 2.6]} c="#6a4a2a" r={taken ? [0, 0, 0.2] : [0, 0, 0]} />
    <B p={[0, 0.7, -1.3]} s={[3.7, 0.1, 0.12]} c="#6a4a2a" />
    <B p={[0, 0.7, 1.3]} s={[3.7, 0.1, 0.12]} c="#6a4a2a" />
    {void local}
  </group>
);

/** Gerobak barang bawaan: bak kayu + 2 roda + karung. */
const Cart3D: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.7, 0]} s={[1.8, 0.5, 1.0]} c="#8a5a2a" />
    <B p={[-1.1, 0.5, 0]} s={[0.6, 0.08, 0.08]} c="#6a4a2a" r={[0, 0, 0.4]} />
    <Cyl p={[-0.5, 0.3, 0.55]} s={[0.3, 0.3, 0.1, 0]} c="#1a1426" seg={10} r={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0.5, 0.3, 0.55]} s={[0.3, 0.3, 0.1, 0]} c="#1a1426" seg={10} r={[Math.PI / 2, 0, 0]} />
    <Cyl p={[-0.5, 0.3, -0.55]} s={[0.3, 0.3, 0.1, 0]} c="#1a1426" seg={10} r={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0.5, 0.3, -0.55]} s={[0.3, 0.3, 0.1, 0]} c="#1a1426" seg={10} r={[Math.PI / 2, 0, 0]} />
    <Sph p={[-0.4, 1.1, 0]} s={[0.4, 0.28, 0.4]} c="#d8cba8" />
    <Sph p={[0.4, 1.1, 0]} s={[0.35, 0.25, 0.35]} c="#c9b892" />
    {void local}
  </group>
);

/** Pesawat pembom P-51 generik — DIBANGUN dari fig3 anatomy (41 bagian).
 *  Fuselage hijau, baling-baling 3 bilah (berputar), sayap + ujung merah,
 *  kanopi, roda terlipat, 2 bom. x/y/z digerakkan dari Scene (menukik). */
const Warplane: React.FC<{ p: [number, number, number]; local: number; s?: number; roll?: number }> = ({ p, local, s = 1, roll = 0 }) => {
  const spin = local * 0.9;
  return (
    <group position={p} scale={[s, s, s]} rotation={[0, 0, roll]}>
      {/* fuselage */}
      <Cyl p={[0, 0, 0]} s={[0.35, 0.45, 4.6, 0]} c={PLANE_GREEN} seg={12} r={[Math.PI / 2, 0, 0]} />
      <Cone p={[0, 0, 2.6]} s={[0.45, 0.9, 0]} c={PLANE_DARK} seg={12} r={[Math.PI / 2, 0, 0]} />
      <Cone p={[0, 0, -2.6]} s={[0.4, 0.8, 0]} c={PLANE_GREEN} seg={12} r={[-Math.PI / 2, 0, 0]} />
      {/* sayap utama + ujung merah */}
      <B p={[0, -0.05, 0.2]} s={[5.4, 0.12, 1.1]} c="#5a6a32" />
      <B p={[-2.6, -0.05, 0.2]} s={[0.3, 0.13, 1.1]} c="#c23a12" />
      <B p={[2.6, -0.05, 0.2]} s={[0.3, 0.13, 1.1]} c="#c23a12" />
      {/* ekor */}
      <B p={[0, 0, -2.4]} s={[1.8, 0.1, 0.6]} c="#3a4a22" />
      <B p={[0, 0.4, -2.4]} s={[0.12, 0.9, 0.6]} c="#3a4a22" />
      {/* kanopi kokpit */}
      <Sph p={[0, 0.35, 0.9]} s={[0.32, 0.28, 0.7]} c="#8ab8d8" />
      {/* baling-baling: 3 bilah berputar di hidung */}
      <group position={[0, 0, 3.1]} rotation={[0, 0, spin]}>
        <B p={[0, 0.8, 0]} s={[0.14, 1.6, 0.06]} c="#1a1a1a" />
        <B p={[0.7, -0.4, 0]} s={[0.14, 1.6, 0.06]} c="#1a1a1a" r={[0, 0, -1.05]} />
        <B p={[-0.7, -0.4, 0]} s={[0.14, 1.6, 0.06]} c="#1a1a1a" r={[0, 0, 1.05]} />
      </group>
      <Sph p={[0, 0, 3.1]} s={[0.14, 0.14, 0.14]} c="#8a8a8a" />
      {/* bintang lambang di sayap */}
      <Sph p={[1.2, 0.03, 0.2]} s={[0.22, 0.05, 0.22]} c="#f5f2ea" />
      {/* asap knalpot */}
      <Sph p={[0.4, 0.1, 1.8]} s={[0.2, 0.2, 0.4]} c="#8a8a8a" op={0.5} />
      {/* 2 bom di bawah sayap */}
      <Cyl p={[-1.2, -0.35, 0.2]} s={[0.14, 0.14, 0.7, 0]} c="#2a2a2a" seg={8} r={[Math.PI / 2, 0, 0]} />
      <Cyl p={[1.2, -0.35, 0.2]} s={[0.14, 0.14, 0.7, 0]} c="#2a2a2a" seg={8} r={[Math.PI / 2, 0, 0]} />
    </group>
  );
};

/** Landasan udara Toncontin: landasan + marka, hangar, menara, drum. */
const Airfield: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    {/* landasan pacu abu-abu + marka putih */}
    <B p={[0, 0.06, 0]} s={[14, 0.12, 4]} c="#3a3a3a" />
    {[-5, -2.5, 0, 2.5, 5].map((px, i) => (
      <B key={i} p={[px, 0.14, 0]} s={[1.2, 0.05, 0.3]} c="#f5f2ea" />
    ))}
    {/* hangar */}
    <B p={[-5, 1.4, -4]} s={[4, 2.8, 3]} c="#5a4a3a" />
    <B p={[-5, 2.9, -4]} s={[4.4, 0.3, 3.4]} c="#3a2a1a" />
    <B p={[-5, 1.0, -2.45]} s={[2.6, 2.0, 0.1]} c="#2a2018" />
    {/* menara kontrol */}
    <B p={[5.5, 1.6, -4]} s={[0.9, 3.2, 0.9]} c="#8a7a5a" />
    <B p={[5.5, 3.5, -4]} s={[1.6, 0.9, 1.6]} c="#4a7a9a" />
    <B p={[5.5, 4.1, -4]} s={[0.4, 0.4, 0.4]} c="#c23a12" />
    {/* drum bahan bakar */}
    <Cyl p={[2.5, 0.4, -3]} s={[0.35, 0.4, 0.8, 0]} c="#2a4a6b" seg={10} />
    <Cyl p={[3.3, 0.4, -3]} s={[0.35, 0.4, 0.8, 0]} c="#6a2a1a" seg={10} />
    <Cyl p={[2.9, 0.4, -2.2]} s={[0.35, 0.4, 0.8, 0]} c="#2a4a6b" seg={10} />
    {/* penunjuk angin */}
    <Cyl p={[-2, 1.5, -3]} s={[0.05, 0.05, 3, 0]} c="#555555" seg={6} />
    <B p={[-1.6, 2.9, -3]} s={[0.8, 0.25, 0.1]} c="#c23a12" r={[0, 0, Math.sin(local * 0.1) * 0.08]} />
    {void local}
  </group>
);

/** Rumah kota Nueva Ocotepeque: dinding warna + atap merah + jendela. */
const TownHouse: React.FC<{ x: number; z: number; local: number; s?: number; color?: string; lit?: boolean }> = ({ x, z, local, s = 1, color = "#e8c87a", lit = false }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 1.3, 0]} s={[3.2, 2.6, 2.0]} c={color} />
    <B p={[0, 2.75, 0]} s={[3.5, 0.3, 2.3]} c="#a83a1a" />
    <Cone p={[0, 3.6, 0]} s={[2.2, 1.4, 0]} c="#a83a1a" seg={4} r={[0, Math.PI / 4, 0]} />
    <B p={[-0.8, 1.1, 1.02]} s={[0.6, 0.9, 0.1]} c={lit ? FLOOD_YELLOW : "#2a2a30"} />
    <B p={[0.8, 1.1, 1.02]} s={[0.6, 0.9, 0.1]} c={lit ? FLOOD_YELLOW : "#2a2a30"} />
    <B p={[0, 0.9, 1.02]} s={[0.8, 1.8, 0.1]} c="#4a3826" />
    {void local}
  </group>
);

/** Balai kota + tiang bendera: bendera Honduras berkibar. */
const TownHall: React.FC<{ x: number; z: number; local: number; s?: number; lit?: boolean }> = ({ x, z, local, s = 1, lit = false }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 2.0, 0]} s={[5.0, 4.0, 2.6]} c="#e8dcc0" />
    <B p={[0, 4.15, 0]} s={[5.4, 0.3, 3.0]} c="#a83a1a" />
    <Cone p={[0, 5.2, 0]} s={[3.2, 1.6, 0]} c="#a83a1a" seg={4} r={[0, Math.PI / 4, 0]} />
    <B p={[-1.5, 1.6, 1.32]} s={[0.7, 1.0, 0.1]} c={lit ? FLOOD_YELLOW : "#2a2a30"} />
    <B p={[1.5, 1.6, 1.32]} s={[0.7, 1.0, 0.1]} c={lit ? FLOOD_YELLOW : "#2a2a30"} />
    <B p={[0, 1.4, 1.32]} s={[1.0, 2.4, 0.1]} c="#3a2a1a" />
    <B p={[0, 3.0, 1.32]} s={[2.4, 0.3, 0.1]} c="#c9a86a" />
    {/* tiang bendera Honduras: biru-putih-biru + 5 bintang */}
    <Cyl p={[2.8, 5.6, 0.6]} s={[0.07, 0.07, 3.4, 0]} c="#1a1426" seg={8} />
    <group position={[2.8, 6.9, 0.6]} rotation={[0, 0, Math.sin(local * 0.1) * 0.06]}>
      <B p={[0.75, 0.28, 0]} s={[1.5, 0.3, 0.05]} c="#2a4a9a" />
      <B p={[0.75, 0, 0]} s={[1.5, 0.3, 0.05]} c="#f5f2ea" />
      <B p={[0.75, -0.28, 0]} s={[1.5, 0.3, 0.05]} c="#2a4a9a" />
      <Sph p={[0.75, 0, 0.04]} s={[0.09, 0.09, 0.03]} c="#2a4a9a" />
    </group>
  </group>
);

/** Jam besar 100 jam: menara jam + muka jam + jarum. */
const ClockTower: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => {
  // Jarum jam bergerak pelan selama adegan (100 jam berlalu).
  const minHand = (local / 180) * Math.PI * 2;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <B p={[0, 3.0, 0]} s={[2.2, 6.0, 2.2]} c="#8a7a5a" />
      <B p={[0, 6.2, 0]} s={[2.6, 0.4, 2.6]} c="#5a4a3a" />
      <Cone p={[0, 7.0, 0]} s={[1.8, 1.2, 0]} c="#a83a1a" seg={4} r={[0, Math.PI / 4, 0]} />
      <Cyl p={[0, 5.0, 1.12]} s={[0.95, 0.95, 0.1, 0]} c="#f5f2ea" seg={24} r={[Math.PI / 2, 0, 0]} />
      <Cyl p={[0, 5.0, 1.16]} s={[0.85, 0.85, 0.05, 0]} c="#1a1426" seg={24} r={[Math.PI / 2, 0, 0]} />
      <Cyl p={[0, 5.0, 1.2]} s={[0.78, 0.78, 0.05, 0]} c="#f5f2ea" seg={24} r={[Math.PI / 2, 0, 0]} />
      {/* jarum menit (panjang) + jarum jam (pendek) */}
      <B p={[Math.sin(minHand) * 0.3, 5.0 + Math.cos(minHand) * 0.3, 1.24]} s={[0.06, 0.65, 0.03]} c="#1a1426" r={[0, 0, -minHand]} />
      <B p={[Math.sin(minHand * 0.2) * 0.18, 5.0 + Math.cos(minHand * 0.2) * 0.18, 1.24]} s={[0.08, 0.4, 0.03]} c="#c23a12" r={[0, 0, -minHand * 0.2]} />
      <Sph p={[0, 5.0, 1.26]} s={[0.08, 0.08, 0.05]} c="#1a1426" />
      {/* angka 12/3/6/9 */}
      <B p={[0, 5.65, 1.24]} s={[0.08, 0.14, 0.02]} c="#1a1426" />
      <B p={[0.6, 5.0, 1.24]} s={[0.14, 0.08, 0.02]} c="#1a1426" />
      <B p={[0, 4.35, 1.24]} s={[0.08, 0.14, 0.02]} c="#1a1426" />
      <B p={[-0.6, 5.0, 1.24]} s={[0.14, 0.08, 0.02]} c="#1a1426" />
      {void local}
    </group>
  );
};

/** Meja perundingan OAS: meja + kertas + dua bendera kecil + lilin. */
const OASTable: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.9, 0]} s={[3.4, 0.2, 1.8]} c="#6a4a2a" />
    <B p={[-1.4, 0.45, -0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    <B p={[1.4, 0.45, -0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    <B p={[-1.4, 0.45, 0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    <B p={[1.4, 0.45, 0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    {/* dokumen gencatan senjata terbuka + segel */}
    <B p={[0, 1.05, 0.2]} s={[1.4, 0.05, 1.0]} c="#ffffff" r={[0, 0.1, 0]} />
    <Cyl p={[0.4, 1.1, 0.2]} s={[0.14, 0.14, 0.06, 0]} c="#c23a12" seg={10} />
    <B p={[-1.0, 1.1, -0.3]} s={[0.9, 0.25, 0.7]} c="#f5f2ea" r={[0, 0.15, 0]} />
    <B p={[1.0, 1.15, -0.3]} s={[0.9, 0.35, 0.7]} c="#e9dcc0" r={[0, -0.1, 0]} />
    {/* bendera kecil El Salvador (kiri) + Honduras (kanan) */}
    <B p={[-1.5, 1.3, 0]} s={[0.06, 0.7, 0.06]} c="#1a1426" />
    <B p={[-1.2, 1.55, 0]} s={[0.5, 0.4, 0.04]} c="#2a4a9a" />
    <B p={[1.5, 1.3, 0]} s={[0.06, 0.7, 0.06]} c="#1a1426" />
    <B p={[1.2, 1.55, 0]} s={[0.5, 0.4, 0.04]} c="#2a4a9a" />
    <B p={[1.2, 1.55, 0]} s={[0.5, 0.13, 0.05]} c="#f5f2ea" />
    {/* lilin menyala */}
    <Cyl p={[0, 1.15, -0.6]} s={[0.08, 0.1, 0.3, 0]} c="#f5f2ea" seg={8} />
    <FlameTongue p={[0, 1.3, -0.6]} h={0.35} w={0.12} c="#e85d1f" />
    {void local}
  </group>
);

/** Burung: dua sayap tipis bentuk V (pola v31 Seagull). */
const Bird: React.FC<{ x: number; y: number; z: number; local: number; phase?: number }> = ({ x, y, z, local, phase = 0 }) => (
  <group position={[x + drift(local, 1.2, 0.02, phase), y + Math.sin(local * 0.05 + phase) * 0.2, z]}>
    <B p={[-0.18, 0, 0]} s={[0.36, 0.04, 0.08]} c="#1a1426" r={[0, 0, 0.4]} />
    <B p={[0.18, 0, 0]} s={[0.36, 0.04, 0.08]} c="#1a1426" r={[0, 0, -0.4]} />
  </group>
);

/** Lapangan rumput senja: rumput + gawang + bola sendirian (S11). */
const EmptyField: React.FC<{ local: number }> = ({ local }) => (
  <group>
    <B p={[0, 0.06, -2]} s={[16, 0.12, 10]} c="#2a6a42" />
    <B p={[-3.3, 0.09, -2]} s={[3.2, 0.06, 10]} c="#2e7d4f" />
    <B p={[3.3, 0.09, -2]} s={[3.2, 0.06, 10]} c="#2e7d4f" />
    <B p={[0, 0.14, -2]} s={[0.12, 0.05, 10]} c="#f5f2ea" />
    {/* gawang jauh di ujung lapangan */}
    <B p={[-1.1, 0.5, -8]} s={[0.12, 1.0, 0.12]} c="#f5f2ea" />
    <B p={[1.1, 0.5, -8]} s={[0.12, 1.0, 0.12]} c="#f5f2ea" />
    <B p={[0, 1.0, -8]} s={[0.12, 0.12, 2.3]} c="#f5f2ea" />
    <B p={[0, 0.5, -8.3]} s={[0.5, 0.9, 2.0]} c="#cfe3f2" op={0.4} />
    {/* bola sendirian di tengah lapangan */}
    <SoccerBall3D p={[0, 0.4, 1.5]} s={1.0} />
    {/* bayangan panjang bola saat senja */}
    <Disc p={[0.9, 0.05, 1.8]} s={0.7} c="#1a2a1a" op={0.3} r={[-Math.PI / 2, 0, 0]} />
    {void local}
  </group>
);

const CFGS: Cfg[] = [
  // S1 hook malam: stadion malam, lampu sorot menyala, bulan
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.9, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S2 stadion siang: langit biru hangat, tribun penuh
  { skyTop: "#3a7ab8", skyHor: "#d8e8f2", fog: "#8a9aab", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.6, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S3 ladang siang: langit kuning kering, tanah merah
  { skyTop: "#4a7ab8", skyHor: "#f2d8a0", fog: "#c9a86a", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [8, 14, -55], sunR: 3.0, sunColor: "#ffd84a", camPos: [0, 3.0, 13], camLook: [0, 1.6, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S4 ladang ramai siang: petak-petak + rumah + gerobak
  { skyTop: "#3a7ab8", skyHor: "#f2d8a0", fog: "#c9a86a", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S5 pengusiran siang: ladang + jalan tanah + rumah
  { skyTop: "#3a7ab8", skyHor: "#e8dcc0", fog: "#a89a80", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S6 serangan senja gelap: landasan + pesawat + asap
  { skyTop: "#2a1a24", skyHor: "#e89a4a", fog: "#5a2a1a", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [6, 4, -55], sunR: 3.4, sunColor: "#e4572e", camPos: [0, 3.2, 14], camLook: [0, 1.6, -5], fov: 46, dirColor: "#ffb09e", dirPos: [8, 10, 6], dirInt: 1.4, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S7 kota siang: Nueva Ocotepeque, balai kota + bendera
  { skyTop: "#3a6a8a", skyHor: "#d8e0e8", fog: "#8a9aab", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 26, fogFar: 90 },
  // S8 gencatan siang tenang: jam + meja OAS + plaza
  { skyTop: "#3a7ab8", skyHor: "#d8e0e8", fog: "#8a9aab", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.0, fogNear: 26, fogFar: 90 },
  // S9 di balik peta: langit cerah + bukit hijau
  { skyTop: "#2a5a8a", skyHor: "#b8d0ec", fog: "#7a9ab8", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 26, fogFar: 90 },
  // S10 di balik dokumen: interior gelap hangat
  { skyTop: "#1a1410", skyHor: "#2a2018", fog: "#241c14", groundTex: woodTex, groundColor: "#c7b89a", sunPos: [-8, 12, -55], sunR: 1.5, sunColor: "#f2a93b", camPos: [0, 3.0, 12], camLook: [0, 1.4, -4], fov: 46, dirColor: "#ffb36b", dirPos: [4, 10, 6], dirInt: 1.3, amb: 0.9, fogNear: 22, fogFar: 80 },
  // S11 lapangan kosong senja: rumput + gawang jauh + bola
  { skyTop: "#3a2a3a", skyHor: "#f2a93b", fog: "#8a5a3a", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [6, 6, -55], sunR: 3.2, sunColor: "#f2a93b", camPos: [0, 3.4, 14], camLook: [0, 2.0, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.5, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S12 end card golden hour: stadion + rumah + langit jingga
  { skyTop: "#3a2a3a", skyHor: "#f2a93b", fog: "#8a5a3a", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [6, 6, -55], sunR: 3.2, sunColor: "#f2a93b", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.5, amb: 0.9, fogNear: 26, fogFar: 90 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars extra />
    <Ground cfg={cfg} />
    <Stadium x={0} z={-8} local={local} s={1.0} night />
    <TorchPole x={-4.5} z={-3} local={local} s={1.0} />
    <TorchPole x={4.5} z={-3} local={local} s={1.0} />
    <CourtyardScatter seed={41} count={0} fg={false} />
    <Parapet />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Stadium x={0} z={-8} local={local} s={1.0} />
    <Bird x={-5} y={9} z={-20} local={local} phase={0} />
    <Bird x={3} y={10} z={-24} local={local} phase={2} />
    <CourtyardScatter seed={42} count={0} fg={false} />
    <Parapet />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Hills colors={["#c9a86a", "#b89a5e", "#a88a4e"]} z1={-32} />
    <FarmPlot x={-3.5} z={-6} local={local} s={1.0} />
    <FarmPlot x={0.5} z={-6} local={local} s={1.0} />
    <FarmPlot x={4.2} z={-6} local={local} s={1.0} />
    <FarmHouse x={-5.5} z={-10} local={local} s={0.9} lit />
    <BananaTree x={6.5} z={-8} local={local} s={1.0} />
    <BananaTree x={-7.5} z={-7} local={local} s={0.9} />
    <CourtyardScatter seed={43} count={6} />
    <Parapet />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Hills colors={["#c9a86a", "#b89a5e", "#a88a4e"]} z1={-32} />
    <FarmPlot x={-4.5} z={-5} local={local} s={1.0} />
    <FarmPlot x={-0.5} z={-5} local={local} s={1.0} />
    <FarmPlot x={3.5} z={-5} local={local} s={1.0} />
    <FarmPlot x={-2.5} z={-9} local={local} s={0.9} />
    <FarmPlot x={1.5} z={-9} local={local} s={0.9} />
    <FarmHouse x={-6} z={-10} local={local} s={0.9} lit />
    <FarmHouse x={6} z={-10} local={local} s={0.85} lit />
    <BananaTree x={-7.5} z={-6} local={local} s={1.0} />
    <Cart3D x={2} z={1} local={local} s={1.0} />
    <CourtyardScatter seed={44} count={0} fg={false} />
    <Parapet />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Hills colors={["#c9a86a", "#b89a5e", "#a88a4e"]} z1={-32} />
    <FarmPlot x={-3.5} z={-6} local={local} s={1.0} taken />
    <FarmPlot x={0.5} z={-6} local={local} s={1.0} taken />
    <FarmHouse x={-5.5} z={-10} local={local} s={0.9} lit />
    <BananaTree x={6.5} z={-8} local={local} s={1.0} />
    {/* gerobak keluarga yang pergi, di jalan tanah depan */}
    <Cart3D x={1.5} z={2.5} local={local} s={1.1} />
    <CourtyardScatter seed={45} count={0} fg={false} />
    <Parapet />
  </group>
);

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Pesawat menukik dari kanan-atas ke kiri-bawah selama adegan.
  const t = Math.min(1, local / 120);
  const px = 6 - t * 10;
  const py = 7 - t * 3.5;
  const pz = -14 - t * 4;
  const bombT = Math.max(0, Math.min(1, (local - 60) / 50));
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Ground cfg={cfg} />
      <Airfield x={0} z={-8} local={local} s={1.0} />
      <Warplane p={[px, py, pz]} local={local} s={0.9} roll={-0.15} />
      {/* bom jatuh dari pesawat (ease-in, ke landasan) */}
      {bombT > 0 && (
        <>
          <Sph p={[px - 1, py - 2 - bombT * 4.5, pz]} s={[0.2, 0.2, 0.2]} c="#1a1426" />
          <Sph p={[px + 1, py - 2.2 - bombT * 4.5, pz]} s={[0.2, 0.2, 0.2]} c="#1a1426" />
        </>
      )}
      {/* ledakan di landasan saat bom sampai */}
      {bombT >= 1 && (
        <>
          <FlameTongue p={[px, 0.4, pz + 2]} h={2.0} w={0.9} c="#e85d1f" />
          <Smoke x={px} y={0.8} z={pz + 2} local={local} s={1.2} />
        </>
      )}
      <Smoke x={-3} y={3} z={-10} local={local} s={1.0} />
      <Hills colors={["#5a3a22", "#4a2e1a", "#3a2412"]} z1={-34} />
    </group>
  );
};

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Hills colors={["#3a4a2a", "#2a3a22", "#22301c"]} z1={-32} />
    <TownHall x={0} z={-10} local={local} s={1.0} lit />
    <TownHouse x={-5.5} z={-9} local={local} s={0.9} color="#e8c87a" lit />
    <TownHouse x={5.5} z={-9} local={local} s={0.9} color="#c98a6a" lit />
    <TownHouse x={-7.5} z={-6} local={local} s={0.8} color="#7a9a6a" lit />
    <BananaTree x={7.5} z={-5} local={local} s={1.0} />
    <TorchPole x={-3.8} z={-3} local={local} s={0.9} />
    <TorchPole x={3.8} z={-3} local={local} s={0.9} />
    <CourtyardScatter seed={46} count={8} />
    <Parapet />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <ClockTower x={-3.5} z={-8} local={local} s={1.0} />
    <OASTable x={1.5} z={-3.5} local={local} s={1.1} />
    <TownHouse x={5.5} z={-9} local={local} s={0.9} color="#e8c87a" lit />
    <TownHouse x={-7} z={-9} local={local} s={0.85} color="#c98a6a" lit />
    <BananaTree x={7} z={-5} local={local} s={0.9} />
    <CourtyardScatter seed={47} count={0} fg={false} />
    <Parapet />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Hills colors={["#2a4a3a", "#22382e", "#1a2a22"]} z1={-34} />
    <BananaTree x={-6} z={-8} local={local} s={1.0} />
    <BananaTree x={6} z={-8} local={local} s={1.0} />
    <Bird x={0} y={10} z={-20} local={local} phase={0} />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <B p={[0, 2.5, -8]} s={[16, 5, 0.6]} c="#3a2a1a" />
    <B p={[0, 5.2, -8]} s={[16, 0.4, 0.8]} c="#5a3a1a" />
    {/* Halo cahaya hangat di belakang bingkai dokumen (ronde hidup). */}
    <Disc p={[0, 3.2, -7.6]} s={3.2} c="#f2a93b" op={0.1} />
    <TorchPole x={-3.8} z={-5} local={local} s={1.0} />
    <TorchPole x={3.8} z={-5} local={local} s={1.0} />
    <B p={[0, 0.06, 1.5]} s={[5, 0.08, 7]} c="#7a1f14" />
    <CourtyardScatter seed={48} count={6} />
    <Parapet tone="#1e212b" />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <EmptyField local={local} />
    <Hills colors={["#5a3a2a", "#4a2e22", "#3a241a"]} z1={-32} />
    <BananaTree x={-7} z={-6} local={local} s={1.0} />
    <Bird x={-4} y={9} z={-20} local={local} phase={1} />
    <CourtyardScatter seed={49} count={6} />
    <Parapet />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars extra />
    <Ground cfg={cfg} />
    <Stadium x={0} z={-8} local={local} s={1.0} night />
    <SoccerBall3D p={[0, 0.4, 1.5]} s={1.1} />
    <BananaTree x={-7} z={-5} local={local} s={1.0} />
    <BananaTree x={7} z={-5} local={local} s={1.0} />
    <TorchPole x={-4.5} z={-3} local={local} s={1.0} />
    <TorchPole x={4.5} z={-3} local={local} s={1.0} />
    <CourtyardScatter seed={50} count={8} />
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
  const [warmHandle] = useState(() => delayRender("soccer3d warmup"));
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

/** Dunia 3D untuk satu adegan. Dipakai Video34 di bawah overlay karakter. */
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
