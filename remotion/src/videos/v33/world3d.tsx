// world3d.tsx — DUNIA 3D Penumpang Terakhir (Video33, video test).
// Pola dari v32/world3d.tsx: ThreeCanvas Remotion + three.js,
// kamera LOCKED-OFF per adegan (aturan kamera bill 28 Nov — tidak ada
// drift kamera 3D sama sekali; satu-satunya gerakan kamera adalah
// 2 push-in di wrapper 2D Video33.tsx).
// Semua prop dibangun dari kode (box/cone/cylinder/sphere + tekstur
// canvas prosedural). TIDAK ADA prop GLB Kenney (folder public/bridge/
// tidak ada). Karakter 2D bean-head tetap overlay DOM di depan
// canvas ini (lihat Video33.tsx); titik pijakan karakter ada di z = 0.
// Lokasi: ujung gang kota malam + rumah kosong Gang Melati No. 7.
// Palet komplementer KONSISTEN: teal/biru malam dingin (#16233D/#0E1424)
// lawan kuning hangat lampu jalan (#F2A93B/#FFD94A). Aksen merah:
// lampu rem motor + angka 7 di pagar.
// Motif yang diulang: SPION MOTOR (S7) + UANG 1987 (S11, S13).
// Acuan anatomy: ANATOMY.md (motor matic 40+ bagian, rumah 40+ bagian,
// uang 1987 40+ bagian). Acuan Hairline: hairline-motor-ojek.html.
// Semua animasi adalah fungsi deterministik dari `local` (frame sejak
// adegan mulai) supaya still Remotion stabil.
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

const asphaltTex = () =>
  canvasTex("asphalt33", 256, 256, (g) => {
    g.fillStyle = "#2e2e34";
    g.fillRect(0, 0, 256, 256);
    const r = rng(33);
    for (let i = 0; i < 1400; i++) {
      const v = 35 + Math.floor(r() * 45);
      g.fillStyle = `rgb(${v},${v},${v + 4})`;
      g.fillRect(r() * 256, r() * 256, 2, 2);
    }
  });

const wallTex = () =>
  canvasTex("wall33", 256, 256, (g) => {
    g.fillStyle = "#4a4438";
    g.fillRect(0, 0, 256, 256);
    const r = rng(34);
    for (let i = 0; i < 900; i++) {
      const v = 60 + Math.floor(r() * 30);
      g.fillStyle = `rgb(${v},${v - 4},${v - 12})`;
      g.fillRect(r() * 256, r() * 256, 3, 2);
    }
    g.fillStyle = "#3a3428";
    for (let i = 0; i < 6; i++) g.fillRect(0, 40 + i * 42, 256, 3);
  });


const dirtTex = () =>
  canvasTex("dirt33", 256, 256, (g) => {
    g.fillStyle = "#4a3826";
    g.fillRect(0, 0, 256, 256);
    const r = rng(35);
    for (let i = 0; i < 1100; i++) {
      const v = 70 + Math.floor(r() * 50);
      g.fillStyle = `rgb(${v},${v - 15},${v - 35})`;
      g.fillRect(r() * 256, r() * 256, 2, 2);
    }
  });

const skyTex = (top: string, hor: string) =>
  canvasTex(`sky33-${top}-${hor}`, 16, 256, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, hor);
    gr.addColorStop(0.35, hor);
    gr.addColorStop(0.62, top);
    gr.addColorStop(1, top);
    g.fillStyle = gr;
    g.fillRect(0, 0, 16, 256);
  });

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

/** Glow bulan radial (lembut, tanpa tepi keras). */
const moonGlowTex = () =>
  canvasTex("moonglow33", 128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,248,224,0.30)");
    gr.addColorStop(0.45, "rgba(255,248,224,0.10)");
    gr.addColorStop(1, "rgba(255,248,224,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  });

const Sky: React.FC<{ cfg: Cfg; local: number }> = ({ cfg }) => (
  <group>
    <color attach="background" args={[cfg.skyTop]} />
    <fog attach="fog" args={[cfg.fog, cfg.fogNear, cfg.fogFar]} />
    <mesh position={[0, 16, -58]} material={new THREE.MeshBasicMaterial({ map: skyTex(cfg.skyTop, cfg.skyHor), fog: false })}>
      <planeGeometry args={[220, 120]} />
    </mesh>
    <Disc p={cfg.sunPos} s={cfg.sunR} c={cfg.sunColor} />
    <mesh position={[cfg.sunPos[0], cfg.sunPos[1], cfg.sunPos[2] + 0.2]} material={new THREE.MeshBasicMaterial({ map: moonGlowTex(), transparent: true, fog: false, depthWrite: false })}>
      <planeGeometry args={[cfg.sunR * 5.2, cfg.sunR * 5.2]} />
    </mesh>
  </group>
);

const Stars: React.FC = () => {
  const pts: [number, number, number, number][] = [];
  const r = rng(99);
  for (let i = 0; i < 80; i++) {
    pts.push([-20 + r() * 40, 6 + r() * 12, -30 - r() * 18, 0.05 + r() * 0.09]);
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

/** Kabut: gumpalan putih-biru transparan, hanyut pelan. */
const FogPuff: React.FC<{ x: number; y: number; z: number; local: number; s?: number; phase?: number }> = ({ x, y, z, local, s = 1, phase = 0 }) => (
  <group position={[x + drift(local, 0.6, 0.03, phase), y, z]} scale={[s, s, s]}>
    <Sph p={[0, 0, 0]} s={[1.6, 0.5, 0.9]} c="#a8b8d0" op={0.035} />
    <Sph p={[1.2, 0.1, 0.2]} s={[1.1, 0.4, 0.7]} c="#a8b8d0" op={0.03} />
    <Sph p={[-1.2, 0.05, -0.2]} s={[1.0, 0.35, 0.6]} c="#a8b8d0" op={0.03} />
  </group>
);

/* ------------------------------------------------------------------ */
/* Prop gang malam + rumah kosong — semua dibangun dari kode.           */
/* Motif: SPION MOTOR (S7) + UANG 1987 (S11, S13).                     */
/* ------------------------------------------------------------------ */

const ROAD = "#2e2e34";
const WALL = "#4a4438";
const WOOD_DARK = "#3a2410";
const ROOF = "#5a3a22";
const LAMP = "#f2a93b";

/** Jalan aspal HORIZONTAL kiri-kanan, searah motor profil. */
const RoadH: React.FC = () => (
  <group>
    <B p={[0, 0.05, -1.5]} s={[70, 0.08, 3.6]} c={ROAD} />
    <B p={[0, 0.1, -1.5]} s={[70, 0.03, 3.0]} c="#3a3a40" op={0.5} />
    {[-3.0, -1.8, -0.6, 0.6, 1.8, 3.0].map((dx, i) => (
      <B key={i} p={[dx, 0.12, -1.5]} s={[0.7, 0.03, 0.14]} c="#d8d2c2" />
    ))}
    <B p={[0, 0.11, -3.2]} s={[70, 0.02, 0.12]} c="#6a5a42" />
    <B p={[0, 0.11, 0.2]} s={[70, 0.02, 0.12]} c="#6a5a42" />
  </group>
);

/** Dinding rumah sepanjang gang (latar belakang, z jauh). */
const AlleyWall: React.FC<{ x: number; z: number; w?: number; h?: number; winLit?: boolean }> = ({ x, z, w = 8, h = 4.5, winLit = false }) => (
  <group position={[x, 0, z]}>
    <B p={[0, h / 2, 0]} s={[w, h, 0.5]} c={WALL} map={wallTex()} />
    <B p={[0, h + 0.15, 0]} s={[w + 0.4, 0.3, 0.7]} c={WOOD_DARK} />
    {/* jendela kecil: gelap, atau menyala hangat kalau winLit, lengkap
        dengan glow kuning di sekelilingnya (bokeh hangat di close-up) */}
    <B p={[-w / 4, 2.4, 0.28]} s={[1.1, 1.3, 0.08]} c={winLit ? "#ffd94a" : "#10141f"} />
    {winLit && <B p={[-w / 4, 2.4, 0.32]} s={[3.0, 2.9, 0.02]} c="#f2a93b" op={0.18} />}
    <B p={[-w / 4, 2.4, 0.32]} s={[0.1, 1.3, 0.05]} c={WOOD_DARK} />
    <B p={[-w / 4, 2.4, 0.32]} s={[1.1, 0.1, 0.05]} c={WOOD_DARK} />
    <B p={[w / 4, 2.4, 0.28]} s={[1.1, 1.3, 0.08]} c="#10141f" />
    <B p={[w / 4, 2.4, 0.32]} s={[0.1, 1.3, 0.05]} c={WOOD_DARK} />
    <B p={[w / 4, 2.4, 0.32]} s={[1.1, 0.1, 0.05]} c={WOOD_DARK} />
  </group>
);

/** Glow lampu radial (tekstur kanvas, seperti moonGlowTex): pusat kuning
 *  hangat yang memudar ke transparan. Dipakai lampu jalan supaya
 *  glow-nya lembut, bukan cakram cokelat berlumpur (bug still v2fix). */
const lampGlowTex = () =>
  canvasTex("lampglow33", 128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,214,100,0.6)");
    gr.addColorStop(0.4, "rgba(242,169,59,0.25)");
    gr.addColorStop(1, "rgba(242,169,59,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  });

/** Tiang lampu jalan + lampu berkedip (fl = 0..1, berkedip kasar). */
const StreetLamp3D: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => {
  const fl = Math.sin(local * 0.5) > 0.3 ? 1 : 0.25;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[0, 2.2, 0]} s={[0.12, 0.16, 4.4, 0]} c="#1a1a18" seg={8} />
      <B p={[0.5, 4.4, 0]} s={[1.1, 0.12, 0.12]} c="#1a1a18" />
      <Cone p={[1.0, 4.2, 0]} s={[0.4, 0.18, 0]} c="#2a2a26" seg={10} />
      <Sph p={[1.0, 4.0, 0]} s={[0.3 * fl + 0.1, 0.34 * fl + 0.1, 0.3 * fl + 0.1]} c="#ffd94a" />
      {/* glow: bidang bertekstur radial (lembut, tepi memudar), bukan bola
          Lambert yang jadi cakram cokelat berlumpur di render */}
      <mesh position={[1.0, 4.0, 0.05]} material={new THREE.MeshBasicMaterial({ map: lampGlowTex(), transparent: true, fog: false, depthWrite: false, opacity: fl })}>
        <planeGeometry args={[2.8, 2.8]} />
      </mesh>
      <B p={[1.0, 0.06, 0]} s={[3.6, 0.04, 2.4]} c={LAMP} op={0.32 * fl} />
    </group>
  );
};

/** Pohon gelap siluet di ujung gang. */
const DarkTree: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 2.0, 0]} s={[0.35, 0.5, 4.0, 0]} c="#141a12" seg={8} />
    <Sph p={[0, 4.6, 0]} s={[2.6, 1.8, 2.0]} c="#101a10" />
    <Sph p={[-1.8, 3.8, 0.5]} s={[1.6, 1.2, 1.4]} c="#141f12" />
    <Sph p={[1.8, 3.9, -0.4]} s={[1.5, 1.1, 1.3]} c="#0e160e" />
  </group>
);

/** Rangkaian bohlam kuning hangat melintang di atas gang (aksen hangat
 *  ala lapak pasar Lorong Sebelas; saat close-up diblur jadi bokeh).
 *  Kabel melengkung ke bawah, 7 bohlam, satu-dua berkedip pelan. */
const BulbString: React.FC<{ x?: number; y?: number; z?: number; w?: number; sag?: number; local: number }> = ({ x = 0, y = 5.4, z = -6, w = 11, sag = 0.9, local }) => {
  const n = 7;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    pts.push([x - w / 2 + t * w, y - Math.sin(t * Math.PI) * sag]);
  }
  return (
    <group position={[0, 0, z]}>
      {pts.slice(0, -1).map(([px, py], i) => {
        const [qx, qy] = pts[i + 1];
        const mx = (px + qx) / 2;
        const my = (py + qy) / 2;
        const len = Math.hypot(qx - px, qy - py);
        const ang = Math.atan2(qy - py, qx - px);
        return <B key={`seg${i}`} p={[mx, my, 0]} s={[len + 0.06, 0.05, 0.05]} c="#141410" r={[0, 0, ang]} />;
      })}
      {pts.map(([px, py], i) => {
        const fl = Math.sin(local * 0.4 + i * 1.7) > -0.6 ? 1 : 0.35;
        return (
          <group key={`bulb${i}`}>
            <Sph p={[px, py - 0.24, 0]} s={[0.13, 0.17, 0.13]} c="#ffd94a" />
            <Sph p={[px, py - 0.24, 0]} s={[0.42, 0.42, 0.42]} c="#f2a93b" op={0.24 * fl} />
          </group>
        );
      })}
    </group>
  );
};

/** Tanaman pot di depan dinding gang (prop tengah, isi frame). */
const PotPlant: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 0.35, 0]} s={[0.45, 0.35, 0.7, 0]} c="#7a3a22" seg={10} />
    <Sph p={[0, 1.0, 0]} s={[0.7, 0.55, 0.6]} c="#1e3a1e" />
    <Sph p={[0.4, 0.8, 0.2]} s={[0.45, 0.35, 0.4]} c="#2a4a26" />
    <Sph p={[-0.4, 0.85, -0.1]} s={[0.4, 0.32, 0.35]} c="#16241a" />
  </group>
);

/** Tong sampah besi di tepi gang (prop tengah, isi frame). */
const TrashBin: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 0.55, 0]} s={[0.5, 0.42, 1.1, 0]} c="#2a2a26" seg={12} />
    <Cyl p={[0, 1.15, 0]} s={[0.54, 0.54, 0.12, 0]} c="#1e1e1c" seg={12} />
    <B p={[0, 0.9, 0.48]} s={[0.3, 0.2, 0.04]} c="#4a3a28" />
  </group>
);

/** Rumah kosong Gang Melati No. 7: dinding kusam, atap miring, jendela
 *  hitam semua, pintu berdebu setengah terbuka, pagar + angka 7 merah,
 *  sarang laba-laba di sudut pagar, tanaman liar di halaman. */
const EmptyHouse: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    {/* badan rumah */}
    <B p={[0, 1.8, 0]} s={[6.4, 3.6, 3.8]} c="#4a4438" map={wallTex()} />
    <B p={[0, 3.7, 0]} s={[6.8, 0.25, 4.2]} c={WOOD_DARK} />
    {/* atap miring (satu sisi lebih rendah, rumah tua) */}
    <B p={[0, 4.6, 0]} s={[7.2, 0.3, 4.6]} c={ROOF} r={[0, 0, 0.06]} />
    <B p={[0, 5.0, 0]} s={[1.8, 0.5, 1.2]} c="#3a2012" />
    {/* jendela hitam: dua, tanpa cahaya sama sekali */}
    <B p={[-1.9, 2.0, 1.95]} s={[1.4, 1.5, 0.1]} c="#16233d" />
    <B p={[-1.9, 2.0, 2.0]} s={[0.12, 1.5, 0.06]} c={WOOD_DARK} />
    <B p={[-1.9, 2.0, 2.0]} s={[1.4, 0.12, 0.06]} c={WOOD_DARK} />
    <B p={[1.9, 2.0, 1.95]} s={[1.4, 1.5, 0.1]} c="#16233d" />
    <B p={[1.9, 2.0, 2.0]} s={[0.12, 1.5, 0.06]} c={WOOD_DARK} />
    <B p={[1.9, 2.0, 2.0]} s={[1.4, 0.12, 0.06]} c={WOOD_DARK} />
    {/* pintu setengah terbuka, gelap di dalam */}
    <B p={[0, 1.5, 1.95]} s={[1.3, 3.0, 0.1]} c="#05070a" />
    <B p={[-0.85, 1.5, 1.98]} s={[0.5, 3.0, 0.08]} c={WOOD_DARK} r={[0, 0.45, 0]} />
    {/* pagar depan + angka 7 merah */}
    <B p={[0, 0.6, 3.4]} s={[7.0, 1.2, 0.2]} c="#2a2a26" />
    {[-3, -1.5, 0, 1.5, 3].map((dx, i) => (
      <B key={i} p={[dx, 1.4, 3.4]} s={[0.18, 0.6, 0.18]} c="#2a2a26" />
    ))}
    {/* sarang laba-laba HANYA di HouseNumber7 (2D); di 3D ini jadi X
        nyasar di tepi kiri frame di still S10-S13 — dihapus. */}
    {/* tanaman liar di halaman */}
    <Cone p={[-2.4, 0.5, 2.6]} s={[0.06, 1.0, 0]} c="#16241a" seg={5} />
    <Cone p={[2.6, 0.45, 2.7]} s={[0.06, 0.9, 0]} c="#16241a" seg={5} />
    <Cone p={[1.4, 0.4, 3.0]} s={[0.05, 0.8, 0]} c="#1a2a1e" seg={5} />
    {void local}
  </group>
);

const NIGHT: Omit<Cfg, "camPos" | "camLook"> = {
  skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: asphaltTex,
  groundColor: "#c7cbd2", sunPos: [7, 14.5, -55], sunR: 1.6, sunColor: "#e8eaf2",
  fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.9, amb: 0.85,
  fogNear: 26, fogFar: 90,
};
const NIGHT_DARK: Omit<Cfg, "camPos" | "camLook"> = {
  ...NIGHT, skyTop: "#0a0e1a", skyHor: "#1a2233", fog: "#10141f",
  sunR: 1.4, sunColor: "#d8dce8", dirColor: "#b9c4dd", dirInt: 0.8, amb: 0.82,
  fogNear: 20, fogFar: 65,
};
const NIGHT_WARM: Omit<Cfg, "camPos" | "camLook"> = {
  ...NIGHT, dirColor: "#ffb36b", dirPos: [5, 10, 6], dirInt: 1.0, amb: 0.9,
};

const CFGS: Cfg[] = [
  // S1 ujung gang malam: bulan besar, kabut tipis, lampu berkedip
  { ...NIGHT, camPos: [0, 3.4, 14], camLook: [0, 2.0, -5] },
  // S2 gang, lebih dekat
  { ...NIGHT_WARM, camPos: [0, 3.2, 13], camLook: [0, 1.9, -5] },
  // S3 perempuan di bawah lampu
  { ...NIGHT_WARM, camPos: [0, 3.2, 13], camLook: [0, 1.8, -5] },
  // S4 detail tangan: latar gelap
  { ...NIGHT_DARK, camPos: [0, 3.0, 12], camLook: [0, 1.8, -4] },
  // S5 close-up wajah: paling gelap
  { ...NIGHT_DARK, camPos: [0, 3.0, 12], camLook: [0, 1.8, -4] },
  // S6 jalan malam paralaks
  { ...NIGHT, camPos: [0, 3.4, 14], camLook: [0, 2.0, -5] },
  // S7 spion: gelap
  { ...NIGHT_DARK, camPos: [0, 3.2, 13], camLook: [0, 2.0, -5] },
  // S8 profil Joko: gelap, close
  { ...NIGHT_DARK, camPos: [0, 3.2, 13], camLook: [0, 2.0, -5] },
  // S9 rumah kosong wide
  { ...NIGHT, groundTex: dirtTex, groundColor: "#c7b89a", camPos: [0, 3.4, 14], camLook: [0, 2.0, -5] },
  // S10 pagar + angka 7: lebih dekat
  { ...NIGHT_DARK, groundTex: dirtTex, groundColor: "#c7b89a", camPos: [0, 3.0, 12], camLook: [0, 1.6, -4] },
  // S11 detail uang: latar gelap
  { ...NIGHT_DARK, groundTex: dirtTex, groundColor: "#c7b89a", camPos: [0, 3.0, 12], camLook: [0, 1.6, -4] },
  // S12 Joko menoleh: rumah di belakang
  { ...NIGHT, groundTex: dirtTex, groundColor: "#c7b89a", camPos: [0, 3.2, 13], camLook: [0, 1.8, -5] },
  // S13 close-up uang di tangan
  { ...NIGHT_DARK, groundTex: dirtTex, groundColor: "#c7b89a", camPos: [0, 3.0, 12], camLook: [0, 1.6, -4] },
  // S14 ujung gang malam berikutnya
  { ...NIGHT, camPos: [0, 3.4, 14], camLook: [0, 2.0, -5] },
  // S15 loop, sama seperti S1
  { ...NIGHT, camPos: [0, 3.4, 14], camLook: [0, 2.0, -5] },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const GangBase: React.FC<{ local: number; cfg: Cfg; lampX?: number }> = ({ local, cfg, lampX = 3.2 }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <RoadH />
    <AlleyWall x={-6.5} z={-8} w={9} h={4.5} winLit={false} />
    <AlleyWall x={5.5} z={-9} w={9} h={4.5} winLit />
    <StreetLamp3D x={lampX} z={-4} local={local} />
    <BulbString z={-6} local={local} />
    <PotPlant x={-4.2} z={-6.5} />
    <TrashBin x={4.6} z={-6.5} />
    <DarkTree x={-6.8} z={-10} s={1.1} />
    <DarkTree x={7.2} z={-12} s={0.9} />
    <FogPuff x={-3} y={0.8} z={-6} local={local} s={1.2} phase={0} />
    <FogPuff x={3.5} y={0.7} z={-10} local={local} s={1.0} phase={2} />
  </group>
);

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <GangBase local={local} cfg={cfg} lampX={3.2} />
);
const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <GangBase local={local} cfg={cfg} lampX={-3.4} />
);
const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <RoadH />
    <AlleyWall x={-6.5} z={-8} w={9} h={4.5} />
    <AlleyWall x={5.5} z={-9} w={9} h={4.5} winLit />
    {/* lampu TEPAT di atas perempuan (x=0): sorot kuning dari atas */}
    <StreetLamp3D x={0.4} z={-4.5} local={local} />
    <BulbString z={-6} local={local} />
    <PotPlant x={-4.2} z={-6.5} />
    <TrashBin x={4.6} z={-6.5} />
    <DarkTree x={-6.8} z={-10} s={1.1} />
    <FogPuff x={-2} y={0.8} z={-5} local={local} s={1.1} phase={1} />
    <FogPuff x={2.5} y={0.9} z={-8} local={local} s={1.0} phase={3} />
  </group>
);
const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <RoadH />
    <AlleyWall x={0} z={-8} w={12} h={4.5} />
    <StreetLamp3D x={0.4} z={-4.5} local={local} />
    <BulbString z={-6} local={local} />
    <PotPlant x={-4.2} z={-6.5} />
    <TrashBin x={4.6} z={-6.5} />
    <FogPuff x={0} y={0.8} z={-5} local={local} s={1.0} phase={0} />
  </group>
);
const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <AlleyWall x={-6.5} z={-8} w={9} h={4.5} />
    <AlleyWall x={5.5} z={-9} w={9} h={4.5} winLit />
    <StreetLamp3D x={0.4} z={-4.5} local={local} />
    <BulbString z={-6} local={local} />
    <PotPlant x={-4.2} z={-6.5} />
    <FogPuff x={-2} y={0.8} z={-5} local={local} s={1.2} phase={0} />
    <FogPuff x={2} y={0.9} z={-7} local={local} s={1.0} phase={2} />
  </group>
);
const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <RoadH />
    <AlleyWall x={-6.5} z={-8} w={9} h={4.5} />
    <AlleyWall x={5.5} z={-9} w={9} h={4.5} winLit />
    <StreetLamp3D x={3.2} z={-4} local={local} />
    <StreetLamp3D x={-4.5} z={-7} local={local} />
    <BulbString z={-6} local={local} />
    <PotPlant x={-4.2} z={-6.5} />
    <TrashBin x={4.6} z={-6.5} />
    <DarkTree x={-6.8} z={-10} s={1.1} />
    <FogPuff x={-3} y={0.8} z={-6} local={local} s={1.2} phase={0} />
  </group>
);
const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  // DIBANGUN ULANG v2: dulu hanya 1 dinding + kabut, latar spion void.
  // Sekarang gang malam penuh: 2 dinding (satu jendela menyala),
  // lampu jalan, rangkaian bohlam, tanaman, pohon, kabut, bulan.
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <RoadH />
    <AlleyWall x={-6.5} z={-8} w={9} h={4.5} />
    <AlleyWall x={5.5} z={-9} w={9} h={4.5} winLit />
    <StreetLamp3D x={3.2} z={-4} local={local} />
    <BulbString z={-6} local={local} />
    <PotPlant x={-4.2} z={-6.5} />
    <TrashBin x={4.6} z={-6.5} />
    <DarkTree x={-6.8} z={-10} s={1.1} />
    <DarkTree x={7.2} z={-12} s={0.9} />
    <FogPuff x={-2} y={0.8} z={-5} local={local} s={1.1} phase={1} />
    <FogPuff x={2.5} y={0.9} z={-8} local={local} s={1.0} phase={3} />
  </group>
);
const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <RoadH />
    <AlleyWall x={-6.5} z={-8} w={9} h={4.5} />
    <AlleyWall x={5.5} z={-9} w={9} h={4.5} winLit />
    <StreetLamp3D x={3.2} z={-4} local={local} />
    <BulbString z={-6} local={local} />
    <PotPlant x={-4.2} z={-6.5} />
    <FogPuff x={-2} y={0.8} z={-5} local={local} s={1.2} phase={0} />
  </group>
);
const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <EmptyHouse x={0} z={-8} local={local} s={1.05} />
    <DarkTree x={-6.5} z={-10} s={1.2} />
    <DarkTree x={6.8} z={-11} s={1.0} />
    <RoadH />
    {/* lampu jalan hangat di depan rumah gelap (kontras dingin-hangat) */}
    <StreetLamp3D x={-4.5} z={-4} local={local} />
    <BulbString z={-6} local={local} />
    <PotPlant x={4.6} z={-6.5} />
    <FogPuff x={-3} y={0.7} z={-5} local={local} s={1.1} phase={0} />
    <FogPuff x={3} y={0.8} z={-8} local={local} s={1.0} phase={2} />
  </group>
);
const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <EmptyHouse x={0} z={-8} local={local} s={1.05} />
    <RoadH />
    <StreetLamp3D x={-4.5} z={-4} local={local} />
    <BulbString z={-6} local={local} />
    <FogPuff x={0} y={0.7} z={-5} local={local} s={1.0} phase={1} />
  </group>
);
const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <EmptyHouse x={0} z={-8} local={local} s={1.05} />
    <RoadH />
    <StreetLamp3D x={-4.5} z={-4} local={local} />
    <BulbString z={-6} local={local} />
    <FogPuff x={-2} y={0.7} z={-5} local={local} s={0.9} phase={0} />
  </group>
);
const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <EmptyHouse x={0} z={-8} local={local} s={1.05} />
    <DarkTree x={-6.5} z={-10} s={1.2} />
    <RoadH />
    <StreetLamp3D x={-4.5} z={-4} local={local} />
    <BulbString z={-6} local={local} />
    <PotPlant x={4.6} z={-6.5} />
    <FogPuff x={3} y={0.7} z={-5} local={local} s={1.0} phase={2} />
  </group>
);
const Scene13World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <EmptyHouse x={0} z={-8} local={local} s={1.05} />
    <RoadH />
    <StreetLamp3D x={-4.5} z={-4} local={local} />
    <BulbString z={-6} local={local} />
    <FogPuff x={0} y={0.7} z={-5} local={local} s={0.9} phase={0} />
  </group>
);
const Scene14World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <GangBase local={local} cfg={cfg} lampX={3.2} />
);
const Scene15World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <GangBase local={local} cfg={cfg} lampX={3.2} />
);

const WORLDS: React.FC<{ local: number; cfg: Cfg }>[] = [
  Scene1World, Scene2World, Scene3World, Scene4World, Scene5World,
  Scene6World, Scene7World, Scene8World, Scene9World, Scene10World,
  Scene11World, Scene12World, Scene13World, Scene14World, Scene15World,
];

/* Inner: kamera + cahaya per adegan. KAMERA LOCKED-OFF (aturan kamera
 * bill 28 Nov): posisi kamera TETAP cfg.camPos, tidak ada drift,
 * tidak ada dolly. Warmup delayRender ala v14 supaya still tidak blank. */

const Inner: React.FC<{ scene: number; local: number }> = ({ scene, local }) => {
  const { camera, advance } = useThree();
  const cfg = CFGS[scene];
  const World = WORLDS[scene];
  const [warmHandle] = useState(() => delayRender("penumpang3d warmup"));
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

/** Dunia 3D untuk satu adegan. Dipakai Video33 di bawah overlay karakter. */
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
