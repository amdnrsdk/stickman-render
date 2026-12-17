// world3d.tsx — Dunia 3D Pastry War (#19, Video31).
// 2D cartoon bean-head di atas dunia 3D yang detail, vertikal 9:16.
// Dipakai Video31 (12 adegan, durasi 60 detik, 1800 frame, 30 fps).
//
// Peringatan: JANGAN pakai prop kit GLB (folder public/bridge/ tidak
// ada, semua 404). Semua prop dibangun dari kode di sini: toko pastry
// Remontel, kapal perang Prancis, benteng San Juan de Ulua, jalanan
// Veracruz — dari boxGeo + primitif three.js. Warna: biru laut +
// emas pastry.
//
// Kamera hampir selalu diam: satu posisi per adegan, tanpa pan/tilt/
// tracking. Gerakan datang dari isi adegan (ombak, asap, layar
// mengembang, tembakan meriam), bukan dari kamera.
//
// Komposisi lokal (Video31) — TIDAK untuk diunggah ke repo tanpa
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

const cloudMat = () => {
  let m = lamCache.get("cloud29");
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color: "#8a8f9a", emissive: "#2a2e38", emissiveIntensity: 0.5 });
    lamCache.set("cloud29", m);
  }
  return m;
};
const Cloud = ({ x, y, z, s, local, phase }: { x: number; y: number; z: number; s: number; local: number; phase: number }) => (
  <group position={[x + drift(local, 0.9, 0.02, phase), y, z]}>
    <mesh position={[0, 0, 0]} scale={[2.2 * s, 0.6 * s, 1.2 * s]} material={cloudMat()}>
      <sphereGeometry args={[1, 20, 14]} />
    </mesh>
    <mesh position={[1.8 * s, -0.15 * s, 0]} scale={[1.6 * s, 0.5 * s, 1 * s]} material={cloudMat()}>
      <sphereGeometry args={[1, 20, 14]} />
    </mesh>
    <mesh position={[-1.8 * s, -0.2 * s, 0]} scale={[1.4 * s, 0.45 * s, 1 * s]} material={cloudMat()}>
      <sphereGeometry args={[1, 20, 14]} />
    </mesh>
  </group>
);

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

/** Percikan air: kerucut putih + cincin buih, tinggi berdenyut —
 *  tembakan meriam yang jatuh ke laut (S6) dan ombak pecah di
 *  haluan kapal (S5). Penonton langsung tahu lautnya "hidup". */
const Splash: React.FC<{ x: number; z: number; local: number; s?: number; phase?: number }> = ({ x, z, local, s = 1, phase = 0 }) => {
  const h = 0.7 + Math.abs(Math.sin(local * 0.12 + phase)) * 0.7;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cone p={[0, h / 2, 0]} s={[0.45, h, 0]} c="#e8f4fc" seg={10} />
      <Sph p={[0, 0.1, 0]} s={[0.9, 0.12, 0.9]} c="#bfe3f2" op={0.7} />
    </group>
  );
};

/** Parapet foreground gelap di dasar frame (pola fgBand motlab ronde 2):
 *  dinding rendah + atap kecil supaya paruh bawah tidak menganga. */
const Parapet: React.FC<{ tone?: string }> = ({ tone = "#262a33" }) => (
  <group>
    <B p={[0, 0.35, 8.6]} s={[16, 0.7, 1.0]} c={tone} />
    <B p={[0, 0.8, 8.6]} s={[16, 0.18, 1.1]} c="#565c68" />
    <B p={[-5.5, 1.0, 8.6]} s={[1.6, 0.5, 1.0]} c="#3a3f4a" r={[0, 0, 0.12]} />
    <B p={[5.5, 1.0, 8.6]} s={[1.6, 0.5, 1.0]} c="#3a3f4a" r={[0, 0, -0.12]} />
    <B p={[0, 1.0, 8.6]} s={[1.4, 0.45, 1.0]} c="#3a3f4a" />
  </group>
);

/** Detail halaman kastil (bukan rumput): batu, peti, tong, papan jatuh,
 *  tersebar dari seed supaya tiap adegan tidak identik. Pita bawah frame
 *  (z 7.5-8) berisi peti + tong supaya paruh bawah tidak kosong (bug #7). */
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
/* Prop Pastry War — semua dibangun dari kode.                         */
/* Motif: KUE PASTRY (S1/S2/S3/S11/S12) + BENTENG SAN JUAN DE ULUA    */
/* (S6/S7) + KAPAL PERANG (S5/S6/S7).                                 */
/* Acuan anatomy: fig1 toko pastry (40 bagian), fig2 benteng (42      */
/* bagian), fig3 kapal perang (40 bagian).                             */
/* Acuan Hairline: pastry-shop.js (etalase tiga rak).                  */
/* ------------------------------------------------------------------ */

const CREAM = "#e8d5a8";
const CREAM_DARK = "#c9a86a";
const SHOP_RED = "#a83a1a";
const PASTRY_GOLD = "#e8a93b";
const FORT_STONE = "#8a8f96";
const FORT_DARK = "#5a5f66";
const FLAG_GREEN = "#2a7a3a";
const FLAG_RED = "#c23a12";

/** Tekstur air: biru dalam + garis ombak putih tipis. */
const waterTex = () =>
  canvasTex("water31", 256, 256, (g) => {
    g.fillStyle = "#2a6a9a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(31);
    for (let i = 0; i < 260; i++) {
      g.fillStyle = r() < 0.5 ? "#3a8ac2" : "#1e4a6b";
      g.fillRect(r() * 256, r() * 256, 4, 2);
    }
    g.strokeStyle = "#a8d8f2";
    g.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.moveTo(0, 40 * (i + 1));
      g.bezierCurveTo(80, 40 * (i + 1) - 8, 170, 40 * (i + 1) + 8, 256, 40 * (i + 1));
      g.stroke();
    }
  });

/** Reruntuhan batu kecil. */
const Rubble: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.15, 0]} s={[0.5, 0.3, 0.4]} c={FORT_DARK} r={[0, 0.4, 0]} />
    <B p={[0.4, 0.1, 0.2]} s={[0.35, 0.2, 0.3]} c={FORT_STONE} r={[0, -0.3, 0]} />
    <B p={[-0.35, 0.08, 0.25]} s={[0.3, 0.16, 0.25]} c="#6a6f76" r={[0, 0.8, 0]} />
    {void local}
  </group>
);

/** Croissant 3D: bola tengah + dua ujung lebih kecil, emas pastry. */
const Croissant3D: React.FC<{ p: [number, number, number]; s?: number; r?: [number, number, number] }> = ({ p, s = 1, r = [0, 0, 0] }) => (
  <group position={p} rotation={r} scale={[s, s, s]}>
    <Sph p={[0, 0, 0]} s={[0.22, 0.14, 0.14]} c={PASTRY_GOLD} />
    <Sph p={[-0.2, 0.02, 0.05]} s={[0.13, 0.1, 0.1]} c={PASTRY_GOLD} />
    <Sph p={[0.2, 0.02, -0.05]} s={[0.13, 0.1, 0.1]} c={PASTRY_GOLD} />
  </group>
);

/** Lampu jalan: tiang + lampu + cahaya hangat (berkedip halus). */
const StreetLamp: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 1.4, 0]} s={[0.06, 0.08, 2.8, 0]} c="#2a2a26" seg={8} />
    <B p={[0, 2.9, 0]} s={[0.5, 0.35, 0.5]} c="#3a2a18" />
    <B p={[0, 2.85, 0]} s={[0.34, 0.25, 0.34]} c="#f2d98a" />
    <Sph p={[0, 2.85, 0]} s={[0.5, 0.5, 0.5]} c="#f2d98a" op={0.16 + Math.sin(local * 0.25) * 0.05} />
    {void local}
  </group>
);

/** Pohon palem Veracruz: batang + 5 pelepah. */
const PalmTree: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => {
  const sway = Math.sin(local * 0.03) * 0.05;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]} rotation={[0, 0, sway]}>
      <Cyl p={[0, 1.8, 0]} s={[0.14, 0.2, 3.6, 0]} c="#6a4a2a" seg={8} />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <B
            key={i}
            p={[Math.cos(a) * 0.9, 3.7, Math.sin(a) * 0.9]}
            s={[1.7, 0.08, 0.5]}
            c="#2a7a3a"
            r={[0, -a, 0.35]}
          />
        );
      })}
      <Sph p={[0, 3.6, 0]} s={[0.3, 0.22, 0.3]} c="#4a7a3a" />
    </group>
  );
};

/** Burung camar: dua sayap tipis bentuk V. */
const Seagull: React.FC<{ x: number; y: number; z: number; local: number; phase?: number }> = ({ x, y, z, local, phase = 0 }) => (
  <group position={[x + drift(local, 1.2, 0.02, phase), y + Math.sin(local * 0.05 + phase) * 0.2, z]}>
    <B p={[-0.18, 0, 0]} s={[0.36, 0.04, 0.08]} c="#1a1426" r={[0, 0, 0.4]} />
    <B p={[0.18, 0, 0]} s={[0.36, 0.04, 0.08]} c="#1a1426" r={[0, 0, -0.4]} />
  </group>
);

/** Rumah jalanan Veracruz: dinding warna + atap merah + jendela. */
const StreetHouse: React.FC<{ x: number; z: number; local: number; s?: number; color?: string; lit?: boolean }> = ({ x, z, local, s = 1, color = "#e8c87a", lit = false }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 1.3, 0]} s={[3.2, 2.6, 2.0]} c={color} />
    <B p={[0, 2.75, 0]} s={[3.5, 0.3, 2.3]} c={SHOP_RED} />
    <Cone p={[0, 3.6, 0]} s={[2.2, 1.4, 0]} c={SHOP_RED} seg={4} r={[0, Math.PI / 4, 0]} />
    <B p={[-0.8, 1.1, 1.02]} s={[0.6, 0.9, 0.1]} c={lit ? "#f2d98a" : "#2a2a30"} />
    <B p={[0.8, 1.1, 1.02]} s={[0.6, 0.9, 0.1]} c={lit ? "#f2d98a" : "#2a2a30"} />
    <B p={[0, 0.9, 1.02]} s={[0.8, 1.8, 0.1]} c="#4a3826" />
    <B p={[-0.8, 1.85, 1.02]} s={[0.6, 0.08, 0.1]} c={CREAM_DARK} />
    <B p={[0.8, 1.85, 1.02]} s={[0.6, 0.08, 0.1]} c={CREAM_DARK} />
    {void local}
  </group>
);

/** Toko pastry Remontel — DIBANGUN dari fig1 anatomy (40 bagian).
 *  Fasad krem, papan nama, awning garis, etalase kaca 3 rak roti,
 *  pintu kayu, cerobong + asap, tong + karung di trotoar.
 *  night = lampu menyala + langit gelap; broken = kaca pecah (retak
 *  + croissant berserakan di trotoar); empty = etalase kosong. */
const PastryShop: React.FC<{ x: number; z: number; local: number; s?: number; night?: boolean; broken?: boolean; empty?: boolean }> = ({ x, z, local, s = 1, night = false, broken = false, empty = false }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    {/* dinding fasad + atap genteng */}
    <B p={[0, 2.6, 0]} s={[10, 5.2, 1.2]} c={CREAM} />
    <B p={[0, 5.4, 0]} s={[10.6, 0.5, 1.6]} c={SHOP_RED} />
    <Cone p={[0, 6.4, 0]} s={[6.5, 1.6, 0]} c={SHOP_RED} seg={4} r={[0, Math.PI / 4, 0]} />
    {/* papan nama */}
    <B p={[0, 4.9, 0.65]} s={[6.5, 0.7, 0.15]} c="#3a2a1a" />
    <B p={[0, 4.9, 0.73]} s={[6.1, 0.08, 0.05]} c="#f2d98a" />
    <B p={[0, 4.9, 0.73]} s={[0.08, 0.5, 0.05]} c="#f2d98a" />
    {/* awning garis krem-merah */}
    <B p={[0, 4.15, 0.9]} s={[7.6, 0.12, 1.6]} c={SHOP_RED} r={[0.25, 0, 0]} />
    <B p={[-2.5, 4.15, 0.9]} s={[1.2, 0.12, 1.6]} c="#f5f2ea" r={[0.25, 0, 0]} />
    <B p={[0, 4.15, 0.9]} s={[1.2, 0.12, 1.6]} c="#f5f2ea" r={[0.25, 0, 0]} />
    <B p={[2.5, 4.15, 0.9]} s={[1.2, 0.12, 1.6]} c="#f5f2ea" r={[0.25, 0, 0]} />
    {/* etalase kaca kiri: bingkai + kaca + 3 rak */}
    <B p={[-2.6, 2.1, 0.62]} s={[0.25, 3.2, 0.15]} c="#5a3a1a" />
    <B p={[1.0, 2.1, 0.62]} s={[0.25, 3.2, 0.15]} c="#5a3a1a" />
    <B p={[-0.8, 3.65, 0.62]} s={[3.85, 0.25, 0.15]} c="#5a3a1a" />
    <B p={[-0.8, 0.55, 0.62]} s={[3.85, 0.25, 0.15]} c="#5a3a1a" />
    <B p={[-0.8, 2.1, 0.6]} s={[3.6, 2.9, 0.08]} c={night ? "#3a2a1a" : "#bfe3f2"} op={broken ? 0.25 : 0.75} />
    {broken && (
      <>
        <B p={[-1.6, 2.9, 0.68]} s={[0.08, 1.6, 0.05]} c="#1a1426" r={[0, 0, 0.5]} />
        <B p={[-0.4, 1.6, 0.68]} s={[0.08, 1.8, 0.05]} c="#1a1426" r={[0, 0, -0.4]} />
        <B p={[-0.8, 2.4, 0.68]} s={[2.2, 0.08, 0.05]} c="#1a1426" r={[0, 0, 0.2]} />
      </>
    )}
    {!empty && (
      <>
        <B p={[-0.8, 1.35, 0.5]} s={[3.3, 0.12, 0.7]} c="#8a6a3a" />
        <B p={[-0.8, 2.15, 0.5]} s={[3.3, 0.12, 0.7]} c="#8a6a3a" />
        <B p={[-0.8, 2.95, 0.5]} s={[3.3, 0.12, 0.7]} c="#8a6a3a" />
        {broken ? (
          // Dijarah: rak hampir kosong, sisa 2 croissant di TENGAH
          // etalase (di belakang badan baker, tidak mengintip dari
          // sisi badannya seperti "sayap" di still_30 pertama).
          <>
            <Croissant3D p={[-0.8, 1.5, 0.5]} s={0.9} />
            <Croissant3D p={[0.3, 2.3, 0.5]} s={0.9} r={[0, 0.5, 0]} />
          </>
        ) : (
          <>
            <Croissant3D p={[-1.9, 1.5, 0.5]} s={0.9} />
            <Croissant3D p={[-0.8, 1.5, 0.5]} s={0.9} r={[0, 0.5, 0]} />
            <Croissant3D p={[0.3, 1.5, 0.5]} s={0.9} />
            <Croissant3D p={[-1.9, 2.3, 0.5]} s={0.9} r={[0, -0.4, 0]} />
            <Croissant3D p={[-0.2, 2.3, 0.5]} s={0.9} />
            <Croissant3D p={[-1.4, 3.1, 0.5]} s={0.9} />
            <Croissant3D p={[0.1, 3.1, 0.5]} s={0.9} r={[0, 0.7, 0]} />
          </>
        )}
      </>
    )}
    {/* pintu kayu kanan + anak tangga */}
    <B p={[3.4, 1.9, 0.62]} s={[1.9, 3.8, 0.2]} c="#6a4a2a" />
    <B p={[3.4, 2.9, 0.72]} s={[1.4, 1.2, 0.06]} c="#7a5a35" />
    <B p={[3.4, 1.2, 0.72]} s={[1.4, 1.2, 0.06]} c="#7a5a35" />
    <Sph p={[4.1, 1.9, 0.75]} s={[0.12, 0.12, 0.12]} c="#f2a93b" />
    <B p={[3.4, 0.15, 0.9]} s={[2.4, 0.3, 1.0]} c="#9a9fa6" />
    {/* lampu depan toko (menyala saat malam) */}
    <B p={[1.8, 3.9, 0.9]} s={[0.4, 0.4, 0.4]} c={night ? "#f2d98a" : "#c98a3a"} />
    {night && <Sph p={[1.8, 3.9, 0.9]} s={[0.6, 0.6, 0.6]} c="#f2d98a" op={0.2} />}
    {/* cerobong + asap */}
    <B p={[4.2, 6.2, -0.2]} s={[0.8, 1.4, 0.8]} c="#8a5a5a" />
    <Smoke x={4.2} y={6.9} z={-0.2} local={local} s={0.5} />
    {/* tong tepung + karung di trotoar */}
    <Cyl p={[-4.6, 0.4, 1.2]} s={[0.45, 0.5, 0.9, 0]} c="#8a6a3a" seg={10} r={[0, 0, broken ? 1.2 : 0]} />
    <B p={[-3.4, 0.35, 1.2]} s={[0.7, 0.7, 0.7]} c="#d8cba8" r={[0, 0.3, 0]} />
    {broken && (
      // Croissant berserakan di trotoar — digeser ke TEPI dan lebih
      // dekat ke kamera (z 3.0-3.6, proyeksinya lebih rendah) supaya
      // tidak mengintip dari balik badan baker seperti "sayap"
      // (still_30 pertama: croissant di z 2.1-2.6 jatuh tepat di
      // ketinggian bahu baker).
      <>
        <Croissant3D p={[-3.4, 0.15, 3.2]} s={1.0} r={[0, 0.8, 0.4]} />
        <Croissant3D p={[0.2, 0.15, 3.6]} s={1.0} r={[0, -0.5, -0.3]} />
        <Croissant3D p={[2.8, 0.15, 3.0]} s={1.0} r={[0, 0.2, 0.5]} />
        <B p={[-3.0, 0.08, 2.0]} s={[1.2, 0.06, 0.9]} c="#f5f2ea" op={0.7} />
      </>
    )}
    {void local}
  </group>
);

/** Meja tuntutan: meja kayu + tumpukan kertas klaim + tinta + lilin. */
const ClaimTable: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.9, 0]} s={[3.4, 0.2, 1.8]} c="#6a4a2a" />
    <B p={[-1.4, 0.45, -0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    <B p={[1.4, 0.45, -0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    <B p={[-1.4, 0.45, 0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    <B p={[1.4, 0.45, 0.6]} s={[0.25, 0.9, 0.25]} c="#4a3826" />
    {/* tumpukan kertas klaim: makin tinggi ke kanan */}
    <B p={[-1.0, 1.1, 0]} s={[0.9, 0.25, 0.7]} c="#f5f2ea" r={[0, 0.15, 0]} />
    <B p={[0, 1.15, 0.1]} s={[0.9, 0.35, 0.7]} c="#e9dcc0" r={[0, -0.1, 0]} />
    <B p={[1.0, 1.25, 0]} s={[0.9, 0.5, 0.7]} c="#f5f2ea" r={[0, 0.2, 0]} />
    <B p={[1.0, 1.55, 0]} s={[0.9, 0.08, 0.7]} c="#d8cba8" r={[0, 0.2, 0]} />
    {/* kertas berserakan miring (ronde hidup): dua di tepi meja, satu
        jatuh ke lantai depan meja. */}
    <B p={[1.7, 1.02, 0.5]} s={[0.9, 0.04, 0.7]} c="#ffffff" r={[0, 0.5, 0.08]} />
    <B p={[-1.7, 1.02, 0.4]} s={[0.8, 0.04, 0.6]} c="#e9dcc0" r={[0, -0.4, -0.06]} />
    <B p={[2.2, 0.05, 1.6]} s={[0.9, 0.04, 0.7]} c="#f5f2ea" r={[0, 0.9, 0]} />
    {/* kertas tuntutan terbuka di tengah, segel merah */}
    <B p={[0, 1.05, 0.45]} s={[1.1, 0.05, 0.8]} c="#ffffff" r={[0, 0.1, 0]} />
    <Cyl p={[0.4, 1.1, 0.45]} s={[0.14, 0.14, 0.06, 0]} c="#c23a12" seg={10} />
    {/* tempat tinta + lilin menyala */}
    <Cyl p={[-0.5, 1.05, -0.5]} s={[0.12, 0.1, 0.15, 0]} c="#1a1426" seg={8} />
    <Cyl p={[1.5, 1.15, -0.5]} s={[0.08, 0.1, 0.3, 0]} c="#f5f2ea" seg={8} />
    <FlameTongue p={[1.5, 1.3, -0.5]} h={0.35} w={0.12} c="#e85d1f" />
    {void local}
  </group>
);

/** Kapal perang Prancis 1838 — DIBANGUN dari fig3 anatomy (40 bagian).
 *  Lambung kayu, 3 tiang + layar persegi, tricolore, meriam, jangkar. */
const Warship: React.FC<{ x: number; z: number; local: number; s?: number; sailUp?: number }> = ({ x, z, local, s = 1, sailUp = 1 }) => {
  const bob = Math.sin(local * 0.05) * 0.09;
  const heel = Math.sin(local * 0.04) * 0.035;
  return (
    <group position={[x, bob, z]} scale={[s, s, s]} rotation={[0, 0, heel]}>
      {/* lambung + garis meriam + haluan + buritan */}
      <B p={[0, 0.9, 0]} s={[6.5, 1.4, 1.6]} c="#6a4a2a" />
      <B p={[0, 1.25, 0]} s={[6.5, 0.3, 1.7]} c="#f5f2ea" />
      {/* lubang meriam BESAR di lambung (ronde jelas): laras hitam
          menonjol 0.4 dari garis putih, langsung kebaca kapal perang,
          bukan perahu layar biasa. */}
      {[-2.4, -1.2, 0, 1.2, 2.4].map((px, i) => (
        <Cyl key={i} p={[px, 1.25, 0.95]} s={[0.17, 0.17, 0.5, 0]} c="#1a1426" seg={8} r={[Math.PI / 2, 0, 0]} />
      ))}
      {/* buih garis air di sepanjang lambung */}
      <Sph p={[0, 0.12, 0]} s={[3.4, 0.1, 1.0]} c="#bfe3f2" op={0.6} />
      <B p={[3.6, 1.0, 0]} s={[1.2, 0.9, 1.2]} c="#5a3a1a" r={[0, 0, 0.25]} />
      <B p={[-3.6, 1.0, 0]} s={[1.0, 1.2, 1.4]} c="#5a3a1a" />
      <B p={[-3.6, 1.5, 0.75]} s={[0.7, 0.5, 0.1]} c="#f2d98a" />
      {/* geladak + pagar */}
      <B p={[0, 1.7, 0]} s={[6.2, 0.15, 1.5]} c="#8a6a3a" />
      {/* 3 tiang + layar persegi */}
      {[-2.0, 0, 2.0].map((px, i) => {
        const h = i === 1 ? 4.6 : 3.8;
        return (
          <group key={i}>
            <Cyl p={[px, 1.7 + h / 2, 0]} s={[0.09, 0.11, h, 0]} c="#4a3826" seg={8} />
            <B p={[px, 1.7 + h - 0.6, 0]} s={[2.2, 0.12, 0.12]} c="#4a3826" />
            <B p={[px, 1.7 + h - 0.6 - 1.1 * sailUp, 0]} s={[2.0, 1.9 * sailUp, 0.08]} c="#f5f2ea" />
            {/* jahitan layar: layar terbaca kain berlayar, bukan kotak
                putih polos. */}
            <B p={[px - 0.5, 1.7 + h - 0.6 - 1.1 * sailUp, 0.05]} s={[0.04, 1.9 * sailUp, 0.02]} c="#d8cba8" />
            <B p={[px + 0.5, 1.7 + h - 0.6 - 1.1 * sailUp, 0.05]} s={[0.04, 1.9 * sailUp, 0.02]} c="#d8cba8" />
            <B p={[px, 1.7 + h - 0.6, 0]} s={[2.0, 0.1, 0.1]} c="#d8cba8" />
          </group>
        );
      })}
      {/* layar atas tiang tengah */}
      <B p={[0, 6.0, 0]} s={[1.4, 1.0 * sailUp, 0.08]} c="#f5f2ea" />
      {/* tricolore BESAR di puncak tiang tengah — identitas Prancis
          harus langsung kebaca dari jauh (ronde jelas): tiap garis
          0.62x0.72, total 1.86 lebar (dulu 1.35x0.5). */}
      <group position={[1.05, 6.75, 0]} rotation={[0, 0, Math.sin(local * 0.12) * 0.08]}>
        <B p={[-0.62, 0, 0]} s={[0.62, 0.72, 0.05]} c="#2a4a9a" />
        <B p={[0, 0, 0]} s={[0.62, 0.72, 0.05]} c="#f5f2ea" />
        <B p={[0.62, 0, 0]} s={[0.62, 0.72, 0.05]} c="#c23a12" />
      </group>
      {/* tricolore kedua di buritan (ensign): kapal terbaca Prancis
          dari sudut mana pun. */}
      <B p={[-3.6, 2.0, 0]} s={[0.06, 0.9, 0.06]} c="#1a1426" />
      <B p={[-3.3, 2.25, 0]} s={[0.3, 0.45, 0.05]} c="#2a4a9a" />
      <B p={[-3.0, 2.25, 0]} s={[0.3, 0.45, 0.05]} c="#f5f2ea" />
      <B p={[-2.7, 2.25, 0]} s={[0.3, 0.45, 0.05]} c="#c23a12" />
      {/* tali-temali */}
      <B p={[-1.0, 5.2, 0]} s={[0.05, 2.2, 0.05]} c="#1a1426" r={[0, 0, 0.5]} />
      <B p={[1.0, 5.2, 0]} s={[0.05, 2.2, 0.05]} c="#1a1426" r={[0, 0, -0.5]} />
      {/* jangkar + sekoci + roda kemudi */}
      <B p={[3.4, 0.3, 0.85]} s={[0.08, 0.7, 0.08]} c="#1a1426" />
      <B p={[3.4, 0.0, 0.85]} s={[0.5, 0.08, 0.08]} c="#1a1426" />
      <B p={[-2.6, 1.95, 0]} s={[1.0, 0.3, 0.6]} c="#8a6a3a" />
      <Cyl p={[-3.3, 2.1, 0]} s={[0.28, 0.28, 0.08, 0]} c="#6a4a2a" seg={10} r={[Math.PI / 2, 0, 0]} />
      {/* jejak ombak haluan */}
      <Sph p={[4.6, 0.05, 0]} s={[1.0, 0.12, 0.8]} c="#bfe3f2" op={0.5} />
      <Sph p={[-4.6, 0.05, 0]} s={[0.8, 0.12, 0.7]} c="#bfe3f2" op={0.4} />
    </group>
  );
};

/** Benteng San Juan de Ulua — DIBANGUN dari fig2 anatomy (42 bagian).
 *  Pulau karang, tembok batu + merlon, 4 meriam, 2 menara sudut,
 *  bangunan utama, tiang bendera. whiteFlag = bendera putih naik
 *  menggantikan bendera Meksiko (S7). fire = tembakan meriam +
 *  ledakan menara (S6, local-driven). */
const Fortress: React.FC<{ x: number; z: number; local: number; s?: number; whiteFlag?: boolean; fire?: boolean }> = ({ x, z, local, s = 1, whiteFlag = false, fire = false }) => {
  const shot = fire ? Math.max(0, Math.sin((local % 50) * 0.22)) : 0;
  const boom = fire ? Math.max(0, Math.min(1, (local - 40) / 25)) : 0;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      {/* pulau karang + tembok: tekstur batu (kursus batu) supaya
          tembok terbaca BENTENG tebal, bukan gedung abu-abu polos. */}
      <Cyl p={[0, -0.1, 0]} s={[6.5, 7.2, 0.8, 0]} c="#6a5a42" seg={16} />
      <B p={[0, 1.6, 0]} s={[11, 3.2, 3.0]} c={FORT_STONE} map={stoneTex()} />
      <B p={[0, 3.35, 0]} s={[11.4, 0.3, 3.3]} c={FORT_DARK} />
      {[-4.8, -3.2, -1.6, 0, 1.6, 3.2, 4.8].map((wx, i) => (
        <B key={i} p={[wx, 3.8, 0.4]} s={[0.75, 0.85, 0.7]} c={FORT_DARK} />
      ))}
      {/* jendela tembok */}
      {[-3.5, -1.2, 1.2, 3.5].map((wx, i) => (
        <B key={i} p={[wx, 1.8, 1.52]} s={[0.35, 0.9, 0.1]} c="#2a2a30" />
      ))}
      {/* 4 meriam di puncak tembok */}
      {[-4, -1.4, 1.4, 4].map((px, i) => (
        <group key={i}>
          <Cyl p={[px, 3.7, 0.8]} s={[0.16, 0.2, 1.1, 0]} c="#2a2a30" seg={10} r={[Math.PI / 2 - 0.15, 0, 0]} />
          <Cyl p={[px, 3.55, 0.4]} s={[0.3, 0.3, 0.25, 0]} c="#3a3a40" seg={10} />
          {/* kilat moncong meriam: bola api oranye BESAR + inti kuning
              + kepul asap — tembakan harus langsung ketahuan. */}
          {fire && shot > 0.6 && i === (Math.floor(local / 50) % 4) && (
            <>
              <Sph p={[px, 3.85, 1.5]} s={[0.65 * shot, 0.65 * shot, 0.65 * shot]} c="#ff7a2e" op={0.75} />
              <Sph p={[px, 3.85, 1.6]} s={[0.35 * shot, 0.35 * shot, 0.35 * shot]} c="#ffd94a" op={0.9} />
              <Sph p={[px, 4.05, 1.9]} s={[0.55 * shot, 0.55 * shot, 0.55 * shot]} c="#c9c9c0" op={0.45} />
            </>
          )}
        </group>
      ))}
      {/* Bola meriam beterbangan (ronde jelas): tiga bola BESAR di
          udara antara benteng dan kapal, melayang naik-turun. */}
      {fire && (
        <>
          <Sph p={[-6.5 - Math.sin(local * 0.15) * 1.2, 4.4 + Math.sin(local * 0.1) * 0.4, 0.5]} s={[0.3, 0.3, 0.3]} c="#1a1426" />
          <Sph p={[6.8 + Math.sin(local * 0.13 + 1) * 1.2, 4.1 + Math.cos(local * 0.11) * 0.4, 0.5]} s={[0.3, 0.3, 0.3]} c="#1a1426" />
          <Sph p={[0.2 + Math.sin(local * 0.14 + 2) * 1.0, 4.7 + Math.sin(local * 0.09) * 0.35, 0.5]} s={[0.3, 0.3, 0.3]} c="#1a1426" />
        </>
      )}
      {/* percikan air di laut depan benteng: tembakan yang jatuh ke
          laut (ronde jelas) — laut bawah tidak kosong. */}
      {fire && (
        <>
          <Splash x={-4} z={2.5} local={local} s={1.0} phase={0} />
          <Splash x={0.5} z={3.2} local={local} s={1.2} phase={2} />
          <Splash x={4.5} z={2.5} local={local} s={0.9} phase={4} />
        </>
      )}
      {/* tumpukan bola meriam + tong mesiu */}
      <Sph p={[-2.6, 3.65, 0.6]} s={[0.18, 0.18, 0.18]} c="#1a1426" />
      <Sph p={[-2.3, 3.65, 0.6]} s={[0.18, 0.18, 0.18]} c="#1a1426" />
      <Sph p={[-2.45, 3.9, 0.6]} s={[0.18, 0.18, 0.18]} c="#1a1426" />
      <Cyl p={[2.8, 3.7, 0.6]} s={[0.28, 0.3, 0.5, 0]} c="#8a6a3a" seg={10} />
      {/* menara sudut kiri + kanan */}
      <Cyl p={[-5.4, 2.8, 0]} s={[1.0, 1.2, 5.6, 0]} c={FORT_STONE} seg={12} />
      <Cone p={[-5.4, 6.1, 0]} s={[1.3, 1.6, 0]} c={SHOP_RED} seg={12} />
      <Cyl p={[5.4, 2.8, 0]} s={[1.0, 1.2, 5.6, 0]} c={FORT_STONE} seg={12} />
      <Cone p={[5.4, 6.1, 0]} s={[1.3, 1.6, 0]} c={SHOP_RED} seg={12} />
      {/* ledakan menara kanan (momen lukisan Vernet) */}
      {fire && boom > 0 && (
        <group>
          <FlameTongue p={[5.4, 6.4, 0]} h={2.2 * boom} w={1.0 * boom} c="#e85d1f" />
          <Sph p={[5.4, 7.0, 0]} s={[1.2 * boom, 1.2 * boom, 1.2 * boom]} c="#ff7a2e" op={0.35} />
          <Smoke x={5.4} y={6.6} z={0} local={local} s={1.1 * boom} />
        </group>
      )}
      {/* bangunan utama + atap */}
      <B p={[0, 4.4, -0.6]} s={[4.6, 2.4, 2.0]} c="#9a9fa6" />
      <B p={[0, 5.7, -0.6]} s={[5.0, 0.3, 2.3]} c={FORT_DARK} />
      <B p={[-1.2, 4.5, 0.45]} s={[0.7, 0.9, 0.1]} c="#3a2a1a" />
      <B p={[1.2, 4.5, 0.45]} s={[0.7, 0.9, 0.1]} c="#3a2a1a" />
      <B p={[0, 4.0, 0.45]} s={[0.9, 1.4, 0.1]} c="#3a2a1a" />
      {/* menara pengawas + tiang bendera */}
      <Cyl p={[3.6, 5.0, -0.6]} s={[0.4, 0.45, 2.6, 0]} c={FORT_STONE} seg={10} />
      <B p={[3.6, 6.4, -0.6]} s={[1.0, 0.3, 1.0]} c="#2a2a30" />
      {/* tiang bendera lebih tinggi (puncak y=8.2) + bendera BESAR
          yang berkibar di sekitar titik tiang, bukan di sekitar
          pusat benteng. */}
      <Cyl p={[0, 6.8, -0.6]} s={[0.06, 0.06, 2.8, 0]} c="#1a1426" seg={8} />
      {whiteFlag ? (
        // Bendera putih MENYERAH: 2.9x1.3 + bingkai gelap tipis supaya
        // putihnya terbaca sebagai bendera di langit pucat, bukan
        // papan kosong. Berkibar jelas (ayunan 0.12).
        <group position={[0, 7.35, -0.6]} rotation={[0, 0, Math.sin(local * 0.12) * 0.12]}>
          <B p={[1.5, 0, 0]} s={[2.9, 1.3, 0.05]} c="#f5f2ea" />
          <B p={[1.5, 0.68, 0]} s={[2.98, 0.08, 0.06]} c="#2a2a30" />
          <B p={[1.5, -0.68, 0]} s={[2.98, 0.08, 0.06]} c="#2a2a30" />
          <B p={[0.04, 0, 0]} s={[0.08, 1.3, 0.06]} c="#2a2a30" />
          <B p={[2.96, 0, 0]} s={[0.08, 1.3, 0.06]} c="#2a2a30" />
        </group>
      ) : (
        // Bendera Meksiko BESAR: tiap garis 0.65x0.8 (total 1.95
        // lebar, dulu 1.35), berkibar di sekitar titik tiang.
        <group position={[0, 7.3, -0.6]} rotation={[0, 0, Math.sin(local * 0.1) * 0.06]}>
          <B p={[0.35, 0, 0]} s={[0.65, 0.8, 0.05]} c={FLAG_GREEN} />
          <B p={[1.0, 0, 0]} s={[0.65, 0.8, 0.05]} c="#f5f2ea" />
          <B p={[1.65, 0, 0]} s={[0.65, 0.8, 0.05]} c={FLAG_RED} />
        </group>
      )}
      {/* gerbang laut + dermaga */}
      <B p={[0, 0.9, 1.55]} s={[1.4, 1.8, 0.1]} c="#3a2a1a" />
      <B p={[6.8, 0.2, 2.5]} s={[3.0, 0.4, 1.2]} c="#7a7a5a" />
      {/* asap meriam */}
      {fire && <Smoke x={-4} y={3.6} z={1.0} local={local} s={0.9} />}
      {fire && <Smoke x={1.4} y={3.6} z={1.0} local={local + 20} s={0.9} />}
      {/* retakan tembok + reruntuhan (muncul saat bombardir) */}
      {fire && (
        <>
          <B p={[-2.0, 1.6, 1.55]} s={[0.1, 1.6, 0.05]} c="#3a3a40" r={[0, 0, 0.3]} />
          <Rubble x={-2.0} z={2.2} local={local} s={1.0} />
          <Rubble x={2.4} z={2.4} local={local} s={0.8} />
        </>
      )}
    </group>
  );
};

/** Laut: bidang air + ombak bergerak + burung camar. */
const Sea: React.FC<{ cfg: Cfg; local: number }> = ({ cfg, local }) => (
  <group>
    <mesh position={[0, 0, -12]} rotation={[-Math.PI / 2, 0, 0]} material={lam(cfg.groundColor, waterTex())}>
      <planeGeometry args={[160, 80]} />
    </mesh>
    {[-6, -2, 2, 6].map((wx, i) => (
      <Sph key={i} p={[wx + drift(local, 0.5, 0.03, i * 2), 0.08, -6 - (i % 2) * 4]} s={[1.6, 0.14, 0.9]} c="#7ab8e8" op={0.5} />
    ))}
    {[-4, 0, 4].map((wx, i) => (
      <Sph key={i} p={[wx + drift(local, 0.7, 0.025, i * 3), 0.08, 2 + (i % 2) * 3]} s={[1.3, 0.12, 0.8]} c="#bfe3f2" op={0.45} />
    ))}
    {/* Ombak foreground (ronde jelas): paruh bawah laut jangan datar
        kosong — dua baris ombak besar dekat kamera + perahu kecil +
        papan mengambang + tong. */}
    {[-5, -1, 3, 7].map((wx, i) => (
      <Sph key={`fg${i}`} p={[wx + drift(local, 0.8, 0.03, i * 2.5), 0.08, 6 + (i % 2) * 2]} s={[2.4, 0.2, 1.2]} c="#7ab8e8" op={0.6} />
    ))}
    {[-6, -2, 2, 6].map((wx, i) => (
      <Sph key={`fg2-${i}`} p={[wx + drift(local, 0.7, 0.03, i * 3.1), 0.08, 9.5 + (i % 2) * 1.5]} s={[2.2, 0.18, 1.1]} c="#cfe8f8" op={0.55} />
    ))}
    {/* perahu kecil (dayung) di laut depan — isi bidang bawah frame.
        Posisi di tengah-bawah (x=0, z=7.5): di tepi kiri (x=-2.5) ia
        terpotong tepi frame dan kebaca kotak kayu, bukan perahu; di
        z=6 ia menabrak teks karaoke, jadi digeser ke bawah karaoke. */}
    <group position={[0 + drift(local, 0.4, 0.03, 1), 0.1, 7.5]} rotation={[0, 0.4, Math.sin(local * 0.05) * 0.03]}>
      <B p={[0, 0.15, 0]} s={[1.8, 0.35, 0.7]} c="#6a4a2a" />
      <B p={[0, 0.35, 0]} s={[1.5, 0.1, 0.6]} c="#8a6a3a" />
      <B p={[-0.5, 0.5, 0]} s={[0.08, 0.55, 0.08]} c="#4a3826" />
      <B p={[0.5, 0.5, 0]} s={[0.08, 0.55, 0.08]} c="#4a3826" />
      <B p={[0, 0.32, 0.36]} s={[1.2, 0.08, 0.08]} c="#8a6a3a" />
    </group>
    {/* papan mengambang — di dalam frame (x=±1.2; di ±2.8/±4.5
        keduanya jatuh di luar frustum dan tidak terlihat). */}
    <B p={[1.2, 0.08, 6.5]} s={[1.2, 0.06, 0.35]} c="#8a6a3a" r={[0, 0.5, 0]} />
    <B p={[-1.2, 0.08, 7]} s={[1.0, 0.06, 0.3]} c="#6a4a2a" r={[0, -0.3, 0]} />
    <Cyl p={[-3.2, 0.15, 5]} s={[0.3, 0.34, 0.7, 0]} c="#4a3a26" seg={10} r={[0, 0.4, Math.PI / 2]} />
    <Cyl p={[4.4, 0.15, 7]} s={[0.3, 0.34, 0.7, 0]} c="#5a4632" seg={10} r={[0, -0.3, Math.PI / 2]} />
    <Seagull x={-5} y={9} z={-20} local={local} phase={0} />
    <Seagull x={3} y={10} z={-24} local={local} phase={2} />
    <Seagull x={6} y={8} z={-18} local={local} phase={4} />
    <Seagull x={-8} y={11} z={-16} local={local} phase={6} />
    <Seagull x={8} y={12} z={-22} local={local} phase={8} />
  </group>
);

const CFGS: Cfg[] = [
  // S1 hook malam: toko pastry malam, lampu menyala, bulan
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.9, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S2 toko siang: langit biru hangat, toko + rumah tetangga
  { skyTop: "#3a7ab8", skyHor: "#d8e8f2", fog: "#8a9aab", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.6, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S3 toko siang: tagihan besar, toko kecil
  { skyTop: "#3a7ab8", skyHor: "#e8dcc0", fog: "#a89a80", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.6, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S4 plaza tuntutan siang: meja + kertas + rumah
  { skyTop: "#3a7ab8", skyHor: "#d8e0e8", fog: "#8a9aab", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S5 laut blokade siang: kapal + ombak + camar
  { skyTop: "#2a5a8a", skyHor: "#b8d0ec", fog: "#7a9ab8", groundTex: waterTex, groundColor: "#ffffff", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.6, amb: 1.2, fogNear: 26, fogFar: 90 },
  // S6 bombardir senja gelap: benteng + kapal + asap
  { skyTop: "#2a1a24", skyHor: "#e85d1f", fog: "#5a2a1a", groundTex: waterTex, groundColor: "#ffffff", sunPos: [6, 4, -55], sunR: 3.4, sunColor: "#e4572e", camPos: [0, 3.2, 14], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffb09e", dirPos: [8, 10, 6], dirInt: 1.4, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S7 menyerah siang tenang: benteng + bendera putih
  { skyTop: "#3a6a8a", skyHor: "#d8e0e8", fog: "#8a9aab", groundTex: waterTex, groundColor: "#ffffff", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 26, fogFar: 90 },
  // S8 jalanan Veracruz siang: rumah warna + palem + gereja
  { skyTop: "#3a7ab8", skyHor: "#e8dcc0", fog: "#a89a80", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S9 di balik peta: laut tenang + langit cerah
  { skyTop: "#2a5a8a", skyHor: "#b8d0ec", fog: "#7a9ab8", groundTex: waterTex, groundColor: "#ffffff", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 26, fogFar: 90 },
  // S10 di balik lukisan Vernet: interior gelap hangat
  { skyTop: "#1a1410", skyHor: "#2a2018", fog: "#241c14", groundTex: woodTex, groundColor: "#c7b89a", sunPos: [-8, 12, -55], sunR: 1.5, sunColor: "#f2a93b", camPos: [0, 3.0, 12], camLook: [0, 1.4, -4], fov: 46, dirColor: "#ffb36b", dirPos: [4, 10, 6], dirInt: 1.3, amb: 0.9, fogNear: 22, fogFar: 80 },
  // S11 toko kosong siang tenang: etalase kosong, pintu tertutup
  { skyTop: "#3a7ab8", skyHor: "#e8dcc0", fog: "#a89a80", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.0, fogNear: 26, fogFar: 90 },
  // S12 end card golden hour: toko + palem + langit jingga
  { skyTop: "#3a2a3a", skyHor: "#f2a93b", fog: "#8a5a3a", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [6, 6, -55], sunR: 3.2, sunColor: "#f2a93b", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.5, amb: 0.9, fogNear: 26, fogFar: 90 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars extra />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <PastryShop x={0} z={-8} local={local} s={1.0} night broken />
    <StreetHouse x={-7.5} z={-9} local={local} s={0.8} color="#d8a05a" lit />
    <StreetHouse x={7.5} z={-9} local={local} s={0.8} color="#c98a6a" lit />
    <StreetLamp x={-4.5} z={-3} local={local} s={1.0} />
    <StreetLamp x={4.5} z={-3} local={local} s={1.0} />
    <CourtyardScatter seed={31} count={8} />
    <Parapet />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Cloud x={7} y={13} z={-38} s={0.9} local={local} phase={2} />
    <Ground cfg={cfg} />
    <PastryShop x={0} z={-8} local={local} s={1.0} broken />
    <StreetHouse x={-7.5} z={-9} local={local} s={0.8} color="#d8a05a" />
    <StreetHouse x={7.5} z={-9} local={local} s={0.8} color="#c98a6a" />
    <PalmTree x={-6.5} z={-5} local={local} s={0.9} />
    <CourtyardScatter seed={32} count={5} fg={false} />
    <Parapet />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <PastryShop x={0} z={-10} local={local} s={0.85} />
    <StreetHouse x={-7} z={-10} local={local} s={0.75} color="#d8a05a" />
    <StreetHouse x={7} z={-10} local={local} s={0.75} color="#7a9a6a" />
    <PalmTree x={6.5} z={-5} local={local} s={0.9} />
    <CourtyardScatter seed={33} count={6} />
    <Parapet />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    {/* Plaza terbuka: rumah di kiri-kanan (x=±4.0 supaya masuk frame
        — di ±6.5 rumah jatuh di luar frame dan yang tersisa hanya
        dinding kosong besar, still_550). Tanpa dinding belakang. */}
    <ClaimTable x={0} z={-3.5} local={local} s={1.15} />
    <StreetHouse x={-4.0} z={-8} local={local} s={0.9} color="#d8a05a" />
    <StreetHouse x={4.0} z={-8} local={local} s={0.9} color="#c98a6a" />
    <PalmTree x={-3.8} z={-4} local={local} s={0.9} />
    <CourtyardScatter seed={34} count={6} />
    <Parapet />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Layar mengembang selama adegan (blokade dimulai): sailUp 0.4 -> 1.
  const sailUp = Math.min(1, 0.4 + local / 90);
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
      <Cloud x={7} y={13} z={-38} s={0.9} local={local} phase={2} />
      <Sea cfg={cfg} local={local} />
      <Warship x={0} z={-11} local={local} s={0.95} sailUp={sailUp} />
      <Warship x={-6.5} z={-14} local={local} s={0.75} sailUp={sailUp} />
      <Warship x={6.5} z={-15} local={local} s={0.75} sailUp={sailUp} />
      {/* Kapal keempat jauh di cakrawala (ronde hidup): lapisan dalam. */}
      <Warship x={3.5} z={-20} local={local} s={0.5} sailUp={1} />
      {/* percikan ombak pecah di dekat kapal utama (ronde jelas) */}
      <Splash x={-3.5} z={-8.5} local={local} s={1.0} phase={1} />
      <Splash x={4} z={-9} local={local} s={1.1} phase={3} />
      <Hills colors={["#2a4a3a", "#22382e", "#1a2a22"]} z1={-34} />
    </group>
  );
};

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Sea cfg={cfg} local={local} />
    <Fortress x={0} z={-11} local={local} s={0.95} fire />
    <Warship x={-5.5} z={-7} local={local} s={0.85} sailUp={1} />
    <Warship x={5.5} z={-8} local={local} s={0.8} sailUp={1} />
    <Smoke x={0} y={4} z={-11} local={local} s={1.4} />
    <Smoke x={-3} y={4} z={-11} local={local + 30} s={1.2} />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Sea cfg={cfg} local={local} />
    <Fortress x={0} z={-11} local={local} s={0.95} whiteFlag />
    <Warship x={-5} z={-7} local={local} s={0.8} sailUp={1} />
    {/* Kapal kedua mendekat dari kanan (ronde hidup) + asap putih. */}
    <Warship x={5.5} z={-5.5} local={local} s={0.85} sailUp={1} />
    <Smoke x={0} y={4} z={-11} local={local} s={0.8} />
    <Smoke x={-2} y={4.5} z={-11} local={local + 40} s={1.0} color="#e8e8e0" />
    <Seagull x={-4} y={9} z={-20} local={local} phase={1} />
    <Seagull x={4} y={10} z={-22} local={local} phase={3} />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <Hills colors={["#3a4a2a", "#2a3a22", "#22301c"]} z1={-32} />
    <StreetHouse x={-5.5} z={-9} local={local} s={0.9} color="#e8c87a" />
    <StreetHouse x={0} z={-11} local={local} s={1.0} color="#d8a05a" />
    <StreetHouse x={5.5} z={-9} local={local} s={0.9} color="#c98a6a" />
    {/* gereja Veracruz: menara lonceng di tengah-belakang */}
    <B p={[0, 4.6, -12]} s={[3.0, 3.4, 2.0]} c="#e8dcc0" />
    <Cyl p={[0, 7.2, -12]} s={[0.7, 0.8, 2.4, 0]} c="#e8dcc0" seg={10} />
    <Cone p={[0, 9.0, -12]} s={[0.9, 1.4, 0]} c={SHOP_RED} seg={10} />
    <B p={[0, 4.6, -10.95]} s={[0.7, 1.4, 0.1]} c="#2a2a30" />
    <PalmTree x={-7} z={-5} local={local} s={1.0} />
    <PalmTree x={7} z={-5} local={local} s={1.0} />
    <TorchPole x={-3.8} z={-3} local={local} s={0.9} />
    <TorchPole x={3.8} z={-3} local={local} s={0.9} />
    <CourtyardScatter seed={35} count={8} />
    <Parapet />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Sea cfg={cfg} local={local} />
    <Warship x={-6} z={-14} local={local} s={0.7} sailUp={1} />
    <Warship x={6} z={-15} local={local} s={0.7} sailUp={1} />
    <Seagull x={0} y={10} z={-20} local={local} phase={0} />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <B p={[0, 2.5, -8]} s={[16, 5, 0.6]} c="#3a2a1a" />
    <B p={[0, 5.2, -8]} s={[16, 0.4, 0.8]} c="#5a3a1a" />
    {/* Halo cahaya hangat di belakang bingkai lukisan (ronde hidup). */}
    <Disc p={[0, 3.2, -7.6]} s={3.2} c="#f2a93b" op={0.1} />
    <TorchPole x={-3.8} z={-5} local={local} s={1.0} />
    <TorchPole x={3.8} z={-5} local={local} s={1.0} />
    <B p={[0, 0.06, 1.5]} s={[5, 0.08, 7]} c="#7a1f14" />
    <CourtyardScatter seed={36} count={6} />
    <Parapet tone="#1e212b" />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Cloud x={7} y={13} z={-38} s={0.9} local={local} phase={2} />
    <Ground cfg={cfg} />
    <PastryShop x={0} z={-8} local={local} s={1.0} empty />
    <StreetHouse x={-7.5} z={-9} local={local} s={0.8} color="#d8a05a" />
    <StreetHouse x={7.5} z={-9} local={local} s={0.8} color="#c98a6a" />
    <PalmTree x={-6.5} z={-5} local={local} s={0.9} />
    <CourtyardScatter seed={37} count={8} />
    <Parapet />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars extra />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <PastryShop x={0} z={-8} local={local} s={1.0} />
    <StreetHouse x={-7.5} z={-9} local={local} s={0.8} color="#d8a05a" lit />
    <StreetHouse x={7.5} z={-9} local={local} s={0.8} color="#c98a6a" lit />
    <PalmTree x={-6.5} z={-5} local={local} s={1.0} />
    <PalmTree x={6.5} z={-5} local={local} s={1.0} />
    <StreetLamp x={-4.5} z={-3} local={local} s={1.0} />
    <StreetLamp x={4.5} z={-3} local={local} s={1.0} />
    <CourtyardScatter seed={38} count={8} />
    <Parapet />
  </group>
);

const WORLDS: React.FC<{ local: number; cfg: Cfg }>[] = [
  Scene1World, Scene2World, Scene3World, Scene4World, Scene5World,
  Scene6World, Scene7World, Scene8World, Scene9World, Scene10World,
  Scene11World, Scene12World,
];

/* ------------------------------------------------------------------ */

const Inner: React.FC<{ scene: number; local: number }> = ({ scene, local }) => {
  const { camera, advance } = useThree();
  const cfg = CFGS[scene];
  const World = WORLDS[scene];
  const [warmHandle] = useState(() => delayRender("pastry3d warmup"));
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

/** Dunia 3D untuk satu adegan. Dipakai Video31 di bawah overlay karakter. */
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
