// world3d.tsx — DUNIA 3D Yang Ikut Pulang (Video32, video test).
// Pola dari v29/world3d.tsx: ThreeCanvas Remotion + three.js,
// kamera LOCKED-OFF per adegan (aturan kamera bill 28 Nov — tidak ada
// drift kamera 3D sama sekali; satu-satunya gerakan kamera adalah
// 2 push-in di wrapper 2D Video32.tsx).
// Semua prop dibangun dari kode (box/cone/cylinder/sphere + tekstur
// canvas prosedural). TIDAK ADA prop GLB Kenney (folder public/bridge/
// tidak ada). Karakter 2D bean-head tetap overlay DOM di depan
// canvas ini (lihat Video32.tsx); titik pijakan karakter ada di z = 0.
// Lokasi: jalan sawah malam + rumah kayu Jawa, Jawa.
// Palet komplementer KONSISTEN: biru malam dingin (#16233D/#0E1424)
// lawan kuning hangat lampu teras (#F2A93B/#FFD94A).
// Motif yang diulang: SPION MOTOR (S1/S4/S5) + JENDELA (S6/S7/S8).
// Acuan anatomy: fig1 motor merah Ardi (52 bagian), fig2 rumah kayu
// Jawa (48 bagian), fig3 jendela teras (41 bagian) — ANATOMY.md.
// Acuan Hairline: hairline-motor.html (motor merah).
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

const dirtTex = () =>
  canvasTex("dirt30", 256, 256, (g) => {
    g.fillStyle = "#4a3826";
    g.fillRect(0, 0, 256, 256);
    const r = rng(30);
    for (let i = 0; i < 1100; i++) {
      const v = 70 + Math.floor(r() * 50);
      g.fillStyle = `rgb(${v},${v - 15},${v - 35})`;
      g.fillRect(r() * 256, r() * 256, 2, 2);
    }
  });

const paddyTex = () =>
  canvasTex("paddy30", 256, 256, (g) => {
    g.fillStyle = "#1e3a1e";
    g.fillRect(0, 0, 256, 256);
    const r = rng(31);
    for (let i = 0; i < 1400; i++) {
      const v = 30 + Math.floor(r() * 45);
      g.fillStyle = `rgb(${v * 0.6},${v},${v * 0.6})`;
      g.fillRect(r() * 256, r() * 256, 2, 3);
    }
  });

const woodTex = () =>
  canvasTex("wood30", 256, 256, (g) => {
    g.fillStyle = "#5a4026";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? "#4a3018" : "#6a4c2e";
      g.fillRect(0, i * 32, 256, 30);
    }
    g.strokeStyle = "#3a2410";
    g.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      g.beginPath();
      g.moveTo(0, i * 32);
      g.lineTo(256, i * 32);
      g.stroke();
    }
  });

const skyTex = (top: string, hor: string) =>
  canvasTex(`sky30-${top}-${hor}`, 16, 256, (g) => {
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

/** Glow bulan radial (lembut, tanpa tepi keras): disc polos bikin
 *  cincin seperti target. */
const moonGlowTex = () =>
  canvasTex("moonglow30", 128, 128, (g) => {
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
  for (let i = 0; i < 46; i++) {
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

const cloudMat = () => {
  let m = lamCache.get("cloud30");
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color: "#5a6070", emissive: "#1a1e28", emissiveIntensity: 0.5 });
    lamCache.set("cloud30", m);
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

/** Kabut: gumpalan putih-biru transparan, hanyut pelan. */
const FogPuff: React.FC<{ x: number; y: number; z: number; local: number; s?: number; phase?: number }> = ({ x, y, z, local, s = 1, phase = 0 }) => (
  <group position={[x + drift(local, 0.6, 0.03, phase), y, z]} scale={[s, s, s]}>
    <Sph p={[0, 0, 0]} s={[1.6, 0.5, 0.9]} c="#a8b8d0" op={0.035} />
    <Sph p={[1.2, 0.1, 0.2]} s={[1.1, 0.4, 0.7]} c="#a8b8d0" op={0.03} />
    <Sph p={[-1.2, 0.05, -0.2]} s={[1.0, 0.35, 0.6]} c="#a8b8d0" op={0.03} />
  </group>
);

/* ------------------------------------------------------------------ */
/* Prop sawah + jalan + rumah Jawa — semua dibangun dari kode.         */
/* Motif: SPION MOTOR (S1/S4/S5) + JENDELA (S6/S7/S8).                 */
/* Acuan anatomy: ANATOMY.md (motor 52 bagian, rumah 48, jendela 41).  */
/* ------------------------------------------------------------------ */

const PADDY_DARK = "#1e3a1e";
const PADDY_MID = "#2a4a26";
const ROAD = "#3a2e20";
const WOOD_DARK = "#3a2410";
const WOOD_MID = "#5a4026";
const ROOF = "#6a3a22";
const LAMP = "#f2a93b";

/** Rumpun padi: 7 batang kerucut RUNCING hijau gelap (bukan bulat,
 *  supaya tidak kebaca lolipop di S2 yang berkabut tebal). */
const RiceClump: React.FC<{ x: number; z: number; local: number; s?: number; phase?: number }> = ({ x, z, local, s = 1, phase = 0 }) => {
  const sway = Math.sin(local * 0.05 + phase) * 0.06;
  return (
    <group position={[x, 0, z]} rotation={[0, 0, sway]} scale={[s, s, s]}>
      {[-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36].map((dx, i) => (
        <Cone key={i} p={[dx, 0.52, (i % 2) * 0.12 - 0.06]} s={[0.05, 1.05, 0]} c={i % 2 ? PADDY_MID : PADDY_DARK} seg={5} />
      ))}
    </group>
  );
};

/** Hamparan sawah: rumpun padi jadi LATAR di belakang jalan horizontal
 *  (z -4.5..-26.5). Dulu rumpun ada di kiri-kanan jalan perspektif
 *  (z 8..-22), sebagian di depan jalan (z > 0) sehingga menutupi
 *  pita jalan dan kebaca di depan motor. */
const RiceField: React.FC<{ local: number; seed: number; speed?: number }> = ({ local, seed, speed = 0 }) => {
  const r = rng(seed);
  const clumps: { x: number; z: number; s: number; ph: number }[] = [];
  for (let i = 0; i < 60; i++) {
    const side = r() < 0.5 ? -1 : 1;
    const x = side * (2.2 + r() * 5.5);
    const z = -4.5 - r() * 22;
    clumps.push({ x, z: speed ? -4.5 - ((local * speed + i * 0.9) % 24) : z, s: 0.8 + r() * 0.7, ph: r() * 6 });
  }
  return (
    <group>
      {clumps.map((c, i) => (
        <RiceClump key={i} x={c.x} z={c.z} local={local} s={c.s} phase={c.ph} />
      ))}
    </group>
  );
};

/** Jalan HORIZONTAL kiri-kanan (perbaikan 29 Nov 2026, komplain bill:
 *  "motor sudah benar profil samping, tapi kenapa ngadep samping
 *  padahal jalannya di depan"). Jalan lama pita sumbu Z (perspektif
 *  ke titik hilang di tengah), motor profil menghadap kanan jadi
 *  kebaca melintang / menyebrang jalan. Sekarang pita sepanjang
 *  sumbu X di z=-1.5, searah motor: roda motor 2D (ArdiRiding,
 *  dasar roda layar ~y 1308-1328) menapak tepat di atas pita ini
 *  (pita z -3.3..0.3 = layar ~y 1225..1375 pada kamera S1/S2/S4/S5).
 *  Dipakai S1/S2/S4/S5 saja; S6 tetap pakai Road. */
const RoadH: React.FC = () => (
  <group>
    <B p={[0, 0.05, -1.5]} s={[70, 0.08, 3.6]} c={ROAD} />
    <B p={[0, 0.1, -1.5]} s={[70, 0.03, 3.0]} c="#4a3a28" op={0.5} />
    {/* garis tengah putih putus-putus, searah jalan */}
    {[-3.0, -1.8, -0.6, 0.6, 1.8, 3.0].map((dx, i) => (
      <B key={i} p={[dx, 0.12, -1.5]} s={[0.7, 0.03, 0.14]} c="#d8d2c2" />
    ))}
    {/* tepi jalan atas/bawah pita */}
    <B p={[0, 0.11, -3.2]} s={[70, 0.02, 0.12]} c="#6a5a42" />
    <B p={[0, 0.11, 0.2]} s={[70, 0.02, 0.12]} c="#6a5a42" />
  </group>
);

/** Pohon pisang: batang + 4 daun lebar (siluet malam). */
const BananaTree: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 1.2, 0]} s={[0.16, 0.22, 2.4, 0]} c="#2a4a26" seg={8} />
    {[-0.9, -0.3, 0.3, 0.9].map((a, i) => (
      <B key={i} p={[Math.sin(a) * 1.1, 2.6 - Math.abs(a) * 0.3, Math.cos(a) * 0.4]} s={[1.8, 0.08, 0.6]} c={i % 2 ? PADDY_MID : PADDY_DARK} r={[0.15, a, -0.35]} />
    ))}
    {void local}
  </group>
);

/** Pagar bambu rendah di tepi jalan. */
const BambooFence: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    {[-1.5, -0.75, 0, 0.75, 1.5].map((dx, i) => (
      <Cyl key={i} p={[dx, 0.5, 0]} s={[0.05, 0.05, 1.0, 0]} c="#6a5a34" seg={6} />
    ))}
    <Cyl p={[0, 0.85, 0]} s={[0.04, 0.04, 3.2, 0]} c="#6a5a34" r={[0, 0, Math.PI / 2]} seg={6} />
    <Cyl p={[0, 0.4, 0]} s={[0.04, 0.04, 3.2, 0]} c="#6a5a34" r={[0, 0, Math.PI / 2]} seg={6} />
  </group>
);

/** Motor 3D DIHAPUS 29 Nov 2026 (komplain bill "ini apaan jir naik
 *  motor?"): motor 3D di belakang + motor 2D di depan jadi DOBEL, dan
 *  cone cahayanya jadi segitiga kuning raksasa seperti megaphone.
 *  Sekarang motor HANYA satu: ArdiRiding 2D profil samping di
 *  Video32.tsx (penunggang + motor satu unit SVG). */

/** Rumah kayu Jawa (fig2 anatomy): tiang, dinding papan, atap limasan,
 *  teras + lampu kuning hangat + jendela (fig3). */
const JavaneseHouse: React.FC<{ x: number; z: number; local: number; s?: number; lampFlicker?: boolean }> = ({ x, z, local, s = 1, lampFlicker = false }) => {
  const fl = lampFlicker ? 0.9 + Math.sin(local * 0.4) * 0.08 : 1;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      {/* tiang teras + lantai teras */}
      <B p={[0, 0.35, 2.2]} s={[6.4, 0.7, 2.4]} c={WOOD_MID} />
      {[-2.8, 2.8].map((tx, i) => (
        <Cyl key={i} p={[tx, 1.4, 2.8]} s={[0.14, 0.16, 2.2, 0]} c={WOOD_DARK} seg={8} />
      ))}
      <B p={[0, 0.1, 3.6]} s={[3.0, 0.2, 1.2]} c={WOOD_MID} />
      {/* badan rumah: dinding papan kayu */}
      <B p={[0, 1.6, 0]} s={[6.0, 3.2, 3.6]} c={WOOD_MID} map={woodTex()} />
      <B p={[0, 3.3, 0]} s={[6.4, 0.25, 4.0]} c={WOOD_DARK} />
      {/* atap limasan + 2 garis sirap di muka atap */}
      <Cone p={[0, 4.6, 0]} s={[4.6, 2.2, 0]} c={ROOF} seg={4} r={[0, Math.PI / 4, 0]} />
      <B p={[0, 4.3, 2.6]} s={[4.4, 0.08, 0.1]} c="#4a2a16" />
      <B p={[0, 5.0, 1.9]} s={[3.0, 0.08, 0.1]} c="#4a2a16" />
      <B p={[0, 5.7, 0]} s={[2.2, 0.18, 0.5]} c="#4a2a16" />
      {/* pintu terbuka + cahaya hangat dari dalam (basic = menyala) */}
      <B p={[-1.2, 1.6, 1.85]} s={[1.2, 2.6, 0.1]} c="#1a1208" />
      <mesh position={[-1.2, 1.6, 1.8]}>
        <boxGeometry args={[1.0, 2.4, 0.06]} />
        <meshBasicMaterial color="#f2a93b" transparent opacity={0.75 * fl} fog={false} />
      </mesh>
      <B p={[-2.1, 1.6, 1.85]} s={[0.5, 2.6, 0.08]} c={WOOD_DARK} r={[0, 0.5, 0]} />
      {/* jendela teras (fig3): kusen + kaca bulan + palang silang */}
      <B p={[1.6, 1.9, 1.85]} s={[1.5, 1.5, 0.1]} c="#16233d" />
      <B p={[1.6, 1.9, 1.92]} s={[0.12, 1.5, 0.06]} c={WOOD_DARK} />
      <B p={[1.6, 1.9, 1.92]} s={[1.5, 0.12, 0.06]} c={WOOD_DARK} />
      <B p={[1.6, 1.9, 1.92]} s={[1.66, 0.14, 0.08]} c="#c7b89a" />
      <B p={[1.6, 2.72, 1.92]} s={[1.66, 0.14, 0.08]} c="#c7b89a" />
      <B p={[1.6, 1.08, 1.92]} s={[1.66, 0.14, 0.08]} c="#c7b89a" />
      {/* kaca gelap POLOS, tanpa lingkaran putih (bug bunga S6/S7 lama) */}
      {/* jendela kedua menyala kuning dari dalam (kiri pintu, basic = menyala) */}
      <mesh position={[-2.7, 1.9, 1.86]}>
        <boxGeometry args={[1.3, 1.4, 0.06]} />
        <meshBasicMaterial color="#f2a93b" fog={false} />
      </mesh>
      <B p={[-2.7, 1.9, 1.92]} s={[0.12, 1.4, 0.06]} c={WOOD_DARK} />
      <B p={[-2.7, 1.9, 1.92]} s={[1.3, 0.12, 0.06]} c={WOOD_DARK} />
      {/* lampu teras gantung: kabel + kap LEBAR DATAR + bohlam BESAR di
          bawah kap + glow KECIL tapi lebih terang. Dulu glow 0.85 op 0.10
          jadi cakram cokelat besar + bohlam kecil = lingkaran cokelat
          titik kuning, kebaca bunga di dinding (bug S12). Sekarang kap
          kebaca kap, bohlam kebaca bohlam, glow kebaca cahaya. */}
      <Cyl p={[0, 3.05, 2.6]} s={[0.03, 0.03, 0.7, 0]} c="#14141a" seg={6} />
      <Cone p={[0, 2.78, 2.6]} s={[0.42, 0.14, 0]} c="#2a2a26" seg={12} />
      <Sph p={[0, 2.62, 2.6]} s={[0.28 * fl, 0.32 * fl, 0.28 * fl]} c="#ffd94a" />
      <Sph p={[0, 2.62, 2.6]} s={[0.5, 0.5, 0.5]} c="#f2a93b" op={0.18 * fl} />
      {/* cahaya hangat di lantai teras */}
      <B p={[0, 0.74, 2.6]} s={[4.0, 0.04, 1.8]} c={LAMP} op={0.22 * fl} />
      {void local}
    </group>
  );
};

/** Pos ronda kayu (S5): 4 tiang + lantai panggung + atap + lampu gantung
 *  berkedip (genangan cahaya skala, bukan hanya opacity) + bangku. */
const PosRonda: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => {
  const fl = 0.55 + (Math.sin(local * 0.5) > 0.3 ? 0.45 : 0);
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <B p={[0, 0.5, 0]} s={[3.4, 1.0, 2.6]} c={WOOD_MID} map={woodTex()} />
      {[-1.5, 1.5].map((tx, i) => (
        <Cyl key={i} p={[tx, 1.8, 1.1]} s={[0.12, 0.14, 2.6, 0]} c={WOOD_DARK} seg={8} />
      ))}
      {[-1.5, 1.5].map((tx, i) => (
        <Cyl key={`b${i}`} p={[tx, 1.8, -1.1]} s={[0.12, 0.14, 2.6, 0]} c={WOOD_DARK} seg={8} />
      ))}
      <Cone p={[0, 4.0, 0]} s={[2.8, 1.6, 0]} c={ROOF} seg={4} r={[0, Math.PI / 4, 0]} />
      <B p={[0, 1.1, 0.8]} s={[2.6, 0.12, 0.8]} c={WOOD_DARK} />
      <Cyl p={[0, 2.6, 0.6]} s={[0.03, 0.03, 0.5, 0]} c="#14141a" seg={6} />
      <Sph p={[0, 2.3, 0.6]} s={[0.18 * fl, 0.22 * fl, 0.18 * fl]} c="#ffd94a" />
      <Sph p={[0, 2.3, 0.6]} s={[0.6 * fl, 0.6 * fl, 0.6 * fl]} c="#f2a93b" op={0.2 * fl} />
      <B p={[0, 1.06, 0.6]} s={[2.2, 0.04, 1.0]} c={LAMP} op={0.2 * fl} />
    </group>
  );
};

/** Pohon besar siluet di belakang rumah. */
const BigTree: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 2.0, 0]} s={[0.35, 0.5, 4.0, 0]} c="#1a2416" seg={8} />
    <Sph p={[0, 4.6, 0]} s={[2.6, 1.8, 2.0]} c="#16241a" />
    <Sph p={[-1.8, 3.8, 0.5]} s={[1.6, 1.2, 1.4]} c="#1a2a1e" />
    <Sph p={[1.8, 3.9, -0.4]} s={[1.5, 1.1, 1.3]} c="#12201a" />
  </group>
);

const CFGS: Cfg[] = [
  // S1 jalan sawah malam: bulan besar, kabut tipis
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: paddyTex, groundColor: "#c7cbd2", sunPos: [7, 14.5, -55], sunR: 1.6, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.0, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.9, amb: 0.85, fogNear: 26, fogFar: 90 },
  // S2 sawah berkabut: kabut tebal, bulan redup
  { skyTop: "#0e1424", skyHor: "#232a40", fog: "#1a2233", groundTex: paddyTex, groundColor: "#c7cbd2", sunPos: [7, 14.5, -55], sunR: 1.5, sunColor: "#d8dce8", camPos: [0, 3.2, 14], camLook: [0, 1.8, -5], fov: 46, dirColor: "#b9c4dd", dirPos: [6, 12, 8], dirInt: 0.7, amb: 0.8, fogNear: 18, fogFar: 60 },
  // S3 flashback nenek: sepia hangat, siang dalam rumah
  { skyTop: "#3a2a1a", skyHor: "#c9a86a", fog: "#8a6a42", groundTex: woodTex, groundColor: "#c7b89a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#ffd94a", camPos: [0, 3.0, 12], camLook: [0, 1.4, -4], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 12, 8], dirInt: 1.4, amb: 1.0, fogNear: 22, fogFar: 80 },
  // S4 bisikan: malam paling gelap, close
  { skyTop: "#0a0e1a", skyHor: "#1a2233", fog: "#10141f", groundTex: paddyTex, groundColor: "#c7cbd2", sunPos: [7, 14.5, -55], sunR: 1.5, sunColor: "#e8eaf2", camPos: [0, 3.2, 13], camLook: [0, 2.0, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.7, amb: 0.75, fogNear: 22, fogFar: 70 },
  // S5 pos ronda: malam, lampu kuning pos
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: paddyTex, groundColor: "#c7cbd2", sunPos: [7, 14.5, -55], sunR: 1.6, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.0, -5], fov: 46, dirColor: "#ffb36b", dirPos: [5, 10, 6], dirInt: 0.9, amb: 0.85, fogNear: 26, fogFar: 90 },
  // S6 spion: malam, kabut tipis
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: paddyTex, groundColor: "#c7cbd2", sunPos: [7, 14.5, -55], sunR: 1.5, sunColor: "#e8eaf2", camPos: [0, 3.2, 14], camLook: [0, 1.8, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.8, amb: 0.8, fogNear: 22, fogFar: 70 },
  // S7 mogok: malam paling gelap
  { skyTop: "#0a0e1a", skyHor: "#1a2233", fog: "#10141f", groundTex: paddyTex, groundColor: "#c7cbd2", sunPos: [7, 14.5, -55], sunR: 1.4, sunColor: "#d8dce8", camPos: [0, 3.2, 14], camLook: [0, 1.8, -5], fov: 46, dirColor: "#b9c4dd", dirPos: [6, 12, 8], dirInt: 0.6, amb: 0.7, fogNear: 20, fogFar: 60 },
  // S8 telepon: malam gelap, close
  { skyTop: "#0a0e1a", skyHor: "#1a2233", fog: "#10141f", groundTex: paddyTex, groundColor: "#c7cbd2", sunPos: [7, 17, -55], sunR: 1.5, sunColor: "#e8eaf2", camPos: [0, 3.2, 13], camLook: [0, 2.0, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.7, amb: 0.75, fogNear: 22, fogFar: 70 },
  // S9 kabur: malam, jalan panjang
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: paddyTex, groundColor: "#c7cbd2", sunPos: [7, 14.5, -55], sunR: 1.6, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.0, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.9, amb: 0.85, fogNear: 26, fogFar: 90 },
  // S10 rumah: malam + lampu teras hangat
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [7, 18, -55], sunR: 2.0, sunColor: "#e8eaf2", camPos: [0, 3.2, 13], camLook: [0, 1.6, -5], fov: 46, dirColor: "#ffd9a0", dirPos: [6, 12, 8], dirInt: 1.25, amb: 1.1, fogNear: 24, fogFar: 85 },
  // S11 teras berkedip: sama dengan S10, lebih dekat
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [7, 18, -55], sunR: 2.0, sunColor: "#e8eaf2", camPos: [0, 3.0, 12], camLook: [0, 1.6, -4], fov: 46, dirColor: "#ffb36b", dirPos: [4, 10, 6], dirInt: 1.25, amb: 1.1, fogNear: 22, fogFar: 80 },
  // S12 teras: sama dengan S11
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [7, 18, -55], sunR: 2.0, sunColor: "#e8eaf2", camPos: [0, 3.0, 12], camLook: [0, 1.6, -4], fov: 46, dirColor: "#ffb36b", dirPos: [4, 10, 6], dirInt: 1.25, amb: 1.1, fogNear: 22, fogFar: 80 },
  // S13 teras tenang: lampu tidak berkedip
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [7, 18, -55], sunR: 2.0, sunColor: "#e8eaf2", camPos: [0, 3.0, 12], camLook: [0, 1.6, -4], fov: 46, dirColor: "#ffb36b", dirPos: [4, 10, 6], dirInt: 1.25, amb: 1.1, fogNear: 22, fogFar: 80 },
  // S14 hantu: malam dingin, lampu teras meredup
  { skyTop: "#0a0e1a", skyHor: "#1a2233", fog: "#10141f", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [7, 18, -55], sunR: 2.0, sunColor: "#e8eaf2", camPos: [0, 3.2, 12], camLook: [0, 1.8, -4], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.7, amb: 0.8, fogNear: 22, fogFar: 80 },
  // S15 hitam: tidak dipakai (overlay hitam menutupi)
  { skyTop: "#000000", skyHor: "#000000", fog: "#000000", groundTex: dirtTex, groundColor: "#000000", sunPos: [7, 14.5, -55], sunR: 0.1, sunColor: "#000000", camPos: [0, 3.2, 12], camLook: [0, 1.8, -4], fov: 46, dirColor: "#000000", dirPos: [6, 12, 8], dirInt: 0, amb: 0, fogNear: 22, fogFar: 80 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <Hills colors={["#16241a", "#12201a", "#0e1a12"]} z1={-32} />
    <RoadH />
    <RiceField local={local} seed={301} />
    <BananaTree x={-5.5} z={-6} local={local} s={1.1} />
    <BananaTree x={5.8} z={-9} local={local} s={0.9} />
    {/* pagar bambu di belakang jalan (dulu z=-2, menabrak pita jalan) */}
    <BambooFence x={-3.4} z={-4.6} />
    <BambooFence x={3.4} z={-5.2} />
    <FogPuff x={-3} y={0.8} z={-6} local={local} s={1.2} phase={0} />
    <FogPuff x={3.5} y={0.7} z={-10} local={local} s={1.0} phase={2} />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <RoadH />
    <RiceField local={local} seed={302} />
    <BananaTree x={-5.5} z={-6} local={local} s={1.1} />
    <FogPuff x={-2} y={0.8} z={-4} local={local} s={1.1} phase={0} />
    <FogPuff x={2.5} y={0.9} z={-7} local={local} s={1.0} phase={1} />
    <FogPuff x={0} y={0.7} z={-11} local={local} s={1.2} phase={3} />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    {/* dinding dalam rumah nenek: papan kayu + jendela kayu cahaya senja */}
    <B p={[0, 2.5, -8]} s={[16, 5, 0.6]} c={WOOD_MID} map={woodTex()} />
    <B p={[0, 5.2, -8]} s={[16, 0.4, 0.8]} c={WOOD_DARK} />
    {/* jendela DIPERBESAR (1.6 -> 2.1) supaya jelas jendela, bukan kotak */}
    <B p={[-3.5, 2.2, -7.4]} s={[2.1, 2.1, 0.1]} c="#e8b96a" />
    <B p={[-3.5, 2.2, -7.35]} s={[0.14, 2.1, 0.06]} c={WOOD_DARK} />
    <B p={[-3.5, 2.2, -7.35]} s={[2.1, 0.14, 0.06]} c={WOOD_DARK} />
    <B p={[-3.5, 2.2, -7.3]} s={[1.9, 1.9, 0.04]} c="#f2a93b" op={0.35} />
    {/* foto keluarga DIPERBESAR (1.0 -> 1.4) */}
    <B p={[3.2, 2.6, -7.4]} s={[1.4, 1.7, 0.08]} c={WOOD_DARK} />
    <B p={[3.2, 2.6, -7.35]} s={[1.15, 1.45, 0.05]} c="#c9a86a" />
    <Sph p={[3.0, 2.75, -7.3]} s={[0.2, 0.24, 0.1]} c="#5a4026" />
    <Sph p={[3.4, 2.75, -7.3]} s={[0.2, 0.24, 0.1]} c="#6a4a2a" />
    {/* PERBAIKAN BUG v60: meja kayu KECIL RENDAH (bukan trapesium raksasa
        melayang), di lantai, di samping nenek. DIPERBESAR (1.8 -> 2.6)
        + lampu minyak DIPERBESAR supaya ruangan terasa terisi. */}
    <B p={[-1.6, 0.45, -3.2]} s={[2.6, 0.14, 1.2]} c={WOOD_DARK} />
    <B p={[-2.7, 0.2, -3.2]} s={[0.14, 0.4, 0.14]} c={WOOD_DARK} />
    <B p={[-0.5, 0.2, -3.2]} s={[0.14, 0.4, 0.14]} c={WOOD_DARK} />
    <B p={[-1.6, 0.45, -3.2]} s={[2.2, 0.05, 0.9]} c={WOOD_MID} />
    {/* lampu minyak kecil di atas meja + nyala api */}
    <Cyl p={[-1.6, 0.66, -3.2]} s={[0.18, 0.24, 0.26, 0]} c="#3a2a1a" seg={8} />
    <Cone p={[-1.6, 0.94, -3.2]} s={[0.11, 0.32, 0]} c="#ffd94a" seg={8} />
    <Sph p={[-1.6, 0.9, -3.2]} s={[0.45, 0.45, 0.45]} c="#f2a93b" op={0.15} />
    {/* tikar di lantai + tikar kedua berpola di depan nenek */}
    <B p={[0, 0.06, 1.5]} s={[5, 0.08, 6]} c="#8a6a42" />
    <B p={[0, 0.08, 1.5]} s={[4.4, 0.04, 5.4]} c="#a8855a" />
    <B p={[0, 0.1, 3.8]} s={[3.2, 0.04, 1.6]} c="#6a4a2a" />
    <B p={[0, 0.11, 3.8]} s={[2.8, 0.03, 1.2]} c="#c9a86a" />
    <FogPuff x={-2} y={0.8} z={-5} local={local} s={0.8} phase={0} />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <RoadH />
    <RiceField local={local} seed={304} />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <Hills colors={["#16241a", "#12201a", "#0e1a12"]} z1={-32} />
    <RoadH />
    <RiceField local={local} seed={305} />
    {/* pos ronda MASUK frame penuh: dulu x=4.2, hanya atap di tepi kanan.
        x=2.6 z=-5 s=1.15 -> tiang + atap + lampu semua kelihatan. */}
    <PosRonda x={2.6} z={-5} local={local} s={1.15} />
    <BananaTree x={-5.5} z={-6} local={local} s={1.1} />
    <BambooFence x={-3.4} z={-4.6} />
    <FogPuff x={-3} y={0.8} z={-6} local={local} s={1.2} phase={0} />
    <FogPuff x={3} y={0.7} z={-9} local={local} s={1.0} phase={2} />
  </group>
);

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <RoadH />
    <RiceField local={local} seed={306} />
    <FogPuff x={-2} y={0.8} z={-4} local={local} s={1.2} phase={0} />
    <FogPuff x={2.5} y={0.9} z={-7} local={local} s={1.0} phase={1} />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <RoadH />
    <RiceField local={local} seed={307} />
    <BananaTree x={-5.5} z={-6} local={local} s={1.1} />
    <FogPuff x={-2} y={0.8} z={-4} local={local} s={1.3} phase={0} />
    <FogPuff x={3} y={0.9} z={-8} local={local} s={1.1} phase={2} />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <RoadH />
    <RiceField local={local} seed={308} />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <Hills colors={["#16241a", "#12201a", "#0e1a12"]} z1={-32} />
    <RoadH />
    <RiceField local={local} seed={309} speed={0.9} /> {/* S9 KABUR: padi melaju lebih cepat dari shot lain (dulu 0.55) */}
    <BananaTree x={-5.5} z={-6} local={local} s={1.1} />
    <FogPuff x={-3} y={0.8} z={-6} local={local} s={1.2} phase={0} />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <Hills colors={["#16241a", "#12201a", "#0e1a12"]} z1={-32} />
    <JavaneseHouse x={0} z={-7} local={local} s={1.0} lampFlicker />
    <BigTree x={-6.5} z={-9} s={1.2} />
    <BigTree x={6.8} z={-10} s={1.0} />
    <BananaTree x={-4.5} z={-3} local={local} s={0.9} />
    <FogPuff x={3} y={0.7} z={-5} local={local} s={1.0} phase={1} />
    {/* jalan HORIZONTAL kiri-kanan (VISUAL-120.md 2.3): dulu <Road />
        perspektif ke depan, motor jadi melintang. RoadH searah motor. */}
    <RoadH />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    {/* rumah geser kanan: pintu jatuh di bawah ibu (x=560 layar) */}
    <JavaneseHouse x={2.0} z={-7} local={local} s={1.0} lampFlicker />
    <BigTree x={-6.5} z={-9} s={1.2} />
    <BigTree x={6.8} z={-10} s={1.0} />
    <FogPuff x={-3} y={0.7} z={-5} local={local} s={0.9} phase={0} />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <JavaneseHouse x={0} z={-7} local={local} s={1.0} lampFlicker={false} />
    <BigTree x={-6.5} z={-9} s={1.2} />
    <FogPuff x={-3} y={0.7} z={-5} local={local} s={0.9} phase={0} />
  </group>
);

const Scene13World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <JavaneseHouse x={0} z={-7} local={local} s={1.0} lampFlicker={false} />
    <BigTree x={-6.5} z={-9} s={1.2} />
    <BigTree x={6.8} z={-10} s={1.0} />
    <FogPuff x={-3} y={0.7} z={-5} local={local} s={0.9} phase={0} />
  </group>
);

const Scene14World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    <JavaneseHouse x={0} z={-7} local={local} s={1.0} lampFlicker={false} />
    <BigTree x={-6.5} z={-9} s={1.2} />
    <FogPuff x={-2} y={0.8} z={-4} local={local} s={1.4} phase={0} />
    <FogPuff x={2.5} y={0.9} z={-6} local={local} s={1.2} phase={2} />
  </group>
);

const Scene15World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
  </group>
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
  const [warmHandle] = useState(() => delayRender("ikutpulang3d warmup"));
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

/** Dunia 3D untuk satu adegan. Dipakai Video32 di bawah overlay karakter. */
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
