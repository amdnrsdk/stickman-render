// world3d.tsx — DUNIA 3D Defenestration of Prague (Video29, History Rush #18).
// Pola dari v26/world3d.tsx: ThreeCanvas Remotion + three.js,
// kamera LOCKED-OFF per adegan (aturan kamera bill 28 Nov — tidak ada
// drift kamera 3D sama sekali; satu-satunya gerakan kamera adalah
// 2 push-in di wrapper 2D Video29.tsx).
// Semua prop dibangun dari kode (box/cone/cylinder/sphere + tekstur
// canvas prosedural). TIDAK ADA prop GLB Kenney (folder public/bridge/
// tidak ada). Karakter 2D bean-head tetap overlay DOM di depan
// canvas ini (lihat Video29.tsx); titik pijakan karakter ada di z = 0.
// Lokasi: Kastil Praha + halaman kastil + Bohemia/Eropa, 1618-1648.
// Palet komplementer KONSISTEN: abu batu dingin lawan merah-oranye obor
// (dari motlab lib.js: STONE #3A3F4A lawan TORCH #E85D1F).
// Motif yang diulang: JENDELA (hook S1, ruang sidang S3, lemparan S4,
// kosong lagi S11, end card S12) + PANJI BOHEMIA (S7).
// Acuan anatomy: fig1 jendela defenestrasi (54 bagian), fig2 Kastil Praha
// (51 bagian), fig3 panji pemberontakan (43 bagian).
// Acuan Hairline: defenestration-window.js (jendela tiga daun, mullion +
// transom, ambang menjorok, anak tangga dasar).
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

/** Api unggun kecil: kayu bersilang + lidah api + batu. */
const Campfire: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => {
  const fl = 1 + Math.sin(local * 0.25) * 0.12;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[-0.3, 0.15, 0]} s={[0.08, 0.08, 0.9, 0]} c="#3a2a18" r={[0, 0, Math.PI / 2 - 0.3]} seg={6} />
      <Cyl p={[0.3, 0.15, 0]} s={[0.08, 0.08, 0.9, 0]} c="#3a2a18" r={[0, 0, Math.PI / 2 + 0.3]} seg={6} />
      <FlameTongue p={[0, 0.15, 0]} h={0.9 * fl} w={0.32} c="#e4572e" />
      <FlameTongue p={[0.15, 0.15, 0.1]} h={0.6 * fl} w={0.2} c="#e4572e" />
      <Sph p={[-0.5, 0.12, 0.3]} s={[0.18, 0.12, 0.15]} c="#7a7f86" />
      <Sph p={[0.5, 0.12, 0.3]} s={[0.18, 0.12, 0.15]} c="#7a7f86" />
    </group>
  );
};

/** Kolom asap: 4 bola naik + hanyut pelan. */
const Smoke: React.FC<{ x: number; y?: number; z: number; local: number; s?: number }> = ({ x, y = 0, z, local, s = 1 }) => (
  <group position={[x, y, z]} scale={[s, s, s]}>
    {[0, 1, 2, 3].map((i) => (
      <Sph key={i} p={[drift(local, 0.25, 0.05, i * 1.7), 0.9 + i * 0.8 + Math.sin(local * 0.04 + i) * 0.12, -i * 0.2]} s={[0.55 + i * 0.2, 0.55 + i * 0.2, 0.55 + i * 0.2]} c="#6a6a62" op={0.32 - i * 0.05} />
    ))}
  </group>
);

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
const CourtyardScatter: React.FC<{ seed: number; count?: number }> = ({ seed, count = 8 }) => {
  const r = rng(seed);
  const items: { x: number; z: number; kind: number; s: number; rot: number }[] = [];
  for (let i = 0; i < count; i++) {
    items.push({ x: -3 + r() * 6, z: 0.5 + r() * 5.5, kind: r(), s: 0.7 + r() * 0.7, rot: r() * Math.PI });
  }
  return (
    <group>
      <Disc p={[-2, 0.05, 3]} s={1.8} c="#5a5f66" op={0.25} r={[-Math.PI / 2, 0, 0]} />
      <Disc p={[2, 0.05, 4.5]} s={1.5} c="#6a6f76" op={0.25} r={[-Math.PI / 2, 0, 0]} />
      <B p={[-1.2, 0.35, 7.6]} s={[0.8, 0.7, 0.8]} c="#5a4632" r={[0, 0.4, 0]} />
      <B p={[1.1, 0.3, 8.0]} s={[0.7, 0.6, 0.7]} c="#6a5a3a" r={[0, -0.3, 0]} />
      <Cyl p={[0.2, 0.35, 7.8]} s={[0.3, 0.34, 0.7, 0]} c="#4a3a26" seg={10} />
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
/* Prop Praha — semua dibangun dari kode.                              */
/* Motif: JENDELA (S1/S3/S4/S11/S12) + PANJI BOHEMIA (S7).             */
/* Acuan anatomy: fig1 jendela defenestrasi (54 bagian), fig2 Kastil   */
/* Praha (51 bagian), fig3 panji pemberontakan (43 bagian).            */
/* Acuan Hairline: defenestration-window.js (jendela tiga daun).       */
/* ------------------------------------------------------------------ */

const STONE = "#3a3f4a";
const STONE_DARK = "#262a33";
const STONE_MID = "#565c68";
const STONE_LIGHT = "#8b919c";
const STONE_PALE = "#c7cbd2";
const ROOF_RED = "#8a3a22";
const ROOF_DARK = "#6a2a18";
const WOOD_DARK = "#3a2a18";
const PARCH = "#e9dcc0";

/** Jendela kastil (motif utama) — DIBANGUN ULANG 29 Nov 2026 (keluhan
 *  bill: jendela lama kebaca seperti pintu besar berpanel emas/hitam).
 *  Sekarang: bukaan KECIL dan TINGGI (ambang y=2.6, jauh di atas
 *  halaman — pintu menyentuh lantai, jendela tidak), dinding batu
 *  penuh di sekelilingnya, kaca LANGIT MALAM gelap berbintang + bulan
 *  (bukan cahaya emas), kusen batu terang + palang silang (mullion +
 *  transom), ambang menjorok + korbel. `lit` = cahaya hangat menetes
 *  di ambang saja (S1/S4 malam); S11 redup (lit=false). */
const CastleWindow: React.FC<{ x: number; z: number; local: number; s?: number; lit?: boolean }> = ({ x, z, local, s = 1, lit = true }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    {/* dinding batu penuh mengelilingi bukaan (bukaan x -2.1..2.1,
        y 2.6..6.0): sayap kiri-kanan + bawah ambang + atas */}
    <B p={[-3.45, 3.75, -0.35]} s={[2.7, 7.5, 0.7]} c={STONE} />
    <B p={[3.45, 3.75, -0.35]} s={[2.7, 7.5, 0.7]} c={STONE} />
    <B p={[0, 1.3, -0.35]} s={[4.2, 2.6, 0.7]} c={STONE} />
    <B p={[0, 6.75, -0.35]} s={[4.2, 1.5, 0.7]} c={STONE} />
    {/* balok batu menonjol (ashlar) supaya dinding tidak datar */}
    <B p={[-3.6, 1.0, 0.02]} s={[1.0, 0.55, 0.12]} c={STONE_MID} />
    <B p={[3.3, 5.2, 0.02]} s={[1.1, 0.55, 0.12]} c={STONE_MID} />
    <B p={[-3.4, 5.6, 0.02]} s={[0.9, 0.5, 0.12]} c={STONE_LIGHT} />
    <B p={[3.6, 0.8, 0.02]} s={[0.9, 0.5, 0.12]} c={STONE_LIGHT} />
    <B p={[-1.0, 0.9, 0.02]} s={[1.2, 0.55, 0.12]} c={STONE_MID} />
    <B p={[1.2, 1.9, 0.02]} s={[1.0, 0.5, 0.12]} c={STONE_MID} />
    {/* kaca langit malam (lebih lebar dari bukaan supaya tidak ada
        celah di tepi) + bulan + bintang di balik kaca */}
    <B p={[0, 4.3, -0.25]} s={[4.6, 3.8, 0.3]} c="#16233d" />
    <Disc p={[-1.4, 5.3, -0.08]} s={0.32} c="#e8eaf2" op={0.95} />
    <Disc p={[-1.4, 5.3, -0.08]} s={0.5} c="#e8eaf2" op={0.18} />
    <Disc p={[0.8, 5.5, -0.08]} s={0.07} c="#e8e8d0" op={0.9} />
    <Disc p={[1.5, 5.2, -0.08]} s={0.06} c="#e8e8d0" op={0.9} />
    <Disc p={[-0.7, 3.3, -0.08]} s={0.07} c="#e8e8d0" op={0.9} />
    <Disc p={[-1.6, 4.6, -0.08]} s={0.06} c="#e8e8d0" op={0.9} />
    <Disc p={[1.7, 3.9, -0.08]} s={0.06} c="#e8e8d0" op={0.9} />
    {/* kusen batu terang mengelilingi bukaan */}
    <B p={[-2.28, 4.3, 0.1]} s={[0.36, 3.76, 0.3]} c={STONE_LIGHT} />
    <B p={[2.28, 4.3, 0.1]} s={[0.36, 3.76, 0.3]} c={STONE_LIGHT} />
    <B p={[0, 6.18, 0.1]} s={[4.92, 0.36, 0.3]} c={STONE_LIGHT} />
    {/* palang silang: mullion vertikal + transom horizontal */}
    <B p={[0, 4.3, 0.12]} s={[0.22, 3.4, 0.18]} c={STONE_PALE} />
    <B p={[0, 4.3, 0.12]} s={[4.2, 0.22, 0.18]} c={STONE_PALE} />
    {/* ambang menjorok + korbel di bawahnya */}
    <B p={[0, 2.45, 0.35]} s={[5.0, 0.35, 1.3]} c={STONE_PALE} />
    <B p={[-1.6, 2.05, 0.2]} s={[0.4, 0.5, 0.6]} c={STONE_MID} />
    <B p={[1.6, 2.05, 0.2]} s={[0.4, 0.5, 0.6]} c={STONE_MID} />
    {/* cahaya hangat menetes di ambang saja (bukan di kaca) */}
    {lit && <B p={[0, 2.64, 0.45]} s={[4.6, 0.05, 1.1]} c="#f2a93b" op={0.3} />}
    {void local}
  </group>
);

/** Kastil Praha: tembok panjang + 2 menara beratap kerucut + katedral
 *  St Vitus (badan + 2 menara lonceng bermahkota) + gerbang gelap. */
const Castle: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 1.4, 0]} s={[11, 2.8, 2.2]} c={STONE} />
    <B p={[0, 3.0, 0]} s={[11.4, 0.3, 2.5]} c={STONE_DARK} />
    {[-4.6, -3.4, -2.2, -1, 0.2, 1.4, 2.6, 3.8, 4.8].map((wx, i) => (
      <B key={i} p={[wx, 3.3, 0.4]} s={[0.5, 0.6, 0.5]} c={STONE_MID} />
    ))}
    {/* menara kiri + kanan */}
    <Cyl p={[-5.2, 2.6, 0]} s={[0.9, 1.1, 5.2, 0]} c={STONE_MID} seg={12} />
    <Cone p={[-5.2, 5.9, 0]} s={[1.2, 1.8, 0]} c={ROOF_DARK} seg={12} />
    <Cyl p={[5.2, 2.6, 0]} s={[0.9, 1.1, 5.2, 0]} c={STONE_MID} seg={12} />
    <Cone p={[5.2, 5.9, 0]} s={[1.2, 1.8, 0]} c={ROOF_DARK} seg={12} />
    {/* katedral St Vitus di tengah-belakang */}
    <B p={[0, 4.6, -1.2]} s={[4.6, 3.6, 2.0]} c={STONE_LIGHT} />
    <B p={[0, 6.6, -1.2]} s={[5.0, 0.3, 2.3]} c={STONE_DARK} />
    <Cyl p={[-1.6, 6.8, -1.2]} s={[0.45, 0.55, 3.2, 0]} c={STONE_MID} seg={10} />
    <Cone p={[-1.6, 8.9, -1.2]} s={[0.6, 1.4, 0]} c={STONE_DARK} seg={10} />
    <Cyl p={[1.6, 6.8, -1.2]} s={[0.45, 0.55, 3.2, 0]} c={STONE_MID} seg={10} />
    <Cone p={[1.6, 8.9, -1.2]} s={[0.6, 1.4, 0]} c={STONE_DARK} seg={10} />
    <B p={[0, 4.6, -0.15]} s={[0.7, 1.6, 0.1]} c="#0e0f14" />
    {/* gerbang gelap + jendela kecil berderet */}
    <B p={[0, 0.9, 1.15]} s={[1.4, 1.8, 0.1]} c="#0e0f14" />
    {[-3.8, -2.2, 2.2, 3.8].map((wx, i) => (
      <B key={i} p={[wx, 1.8, 1.15]} s={[0.4, 0.9, 0.08]} c="#0e0f14" />
    ))}
    {void local}
  </group>
);

/** Deretan atap merah Praha (latar S1/S2): rumah + atap pelana. */
const Rooftops: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    {[-4.5, -2.2, 0, 2.2, 4.5].map((hx, i) => (
      <group key={i} position={[hx, 0, (i % 2) * -1.2]}>
        <B p={[0, 0.9, 0]} s={[1.9, 1.8, 1.6]} c={i % 2 ? "#c7b89a" : "#b8a888"} />
        <Cone p={[0, 2.4, 0]} s={[1.5, 1.2, 0]} c={i % 2 ? ROOF_RED : ROOF_DARK} seg={4} r={[0, Math.PI / 4, 0]} />
        <B p={[0, 1.0, 0.85]} s={[0.4, 0.7, 0.08]} c="#0e0f14" />
        {i % 3 === 0 && <B p={[0.5, 2.6, -0.3]} s={[0.25, 0.8, 0.25]} c={STONE_DARK} />}
      </group>
    ))}
    {void local}
  </group>
);

/** Rumah desa Bohemia (S9): dinding + atap + pintu gelap. */
const VillageHouse: React.FC<{ x: number; z: number; local: number; s?: number; burning?: boolean }> = ({ x, z, local, s = 1, burning = false }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.9, 0]} s={[2.6, 1.8, 2.2]} c={burning ? "#5a3a26" : "#c7b89a"} />
    <Cone p={[0, 2.4, 0]} s={[2.0, 1.2, 0]} c={burning ? "#3a1a10" : ROOF_RED} seg={4} r={[0, Math.PI / 4, 0]} />
    <B p={[0, 0.8, 1.15]} s={[0.6, 1.2, 0.08]} c="#0e0f14" />
    <B p={[-0.8, 1.1, 1.15]} s={[0.4, 0.6, 0.08]} c="#0e0f14" />
    {burning && (
      <>
        <FlameTongue p={[0, 2.2, 0.3]} h={1.6} w={0.5} c="#e4572e" />
        <FlameTongue p={[0.7, 1.8, 0.5]} h={1.0} w={0.35} c="#e4572e" />
        <Smoke x={0} y={3.2} z={0} local={local} s={1.0} />
      </>
    )}
  </group>
);

/** Meja sidang panjang + kursi + karpet merah + kertas (S3 interior). */
const CouncilTable: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.75, 0]} s={[4.6, 0.14, 1.6]} c={WOOD_DARK} />
    <B p={[0, 0.85, 0]} s={[4.0, 0.08, 1.3]} c="#7a1f14" />
    {[-2.0, 2.0].map((lx, i) => (
      <B key={i} p={[lx, 0.35, -0.6]} s={[0.14, 0.7, 0.14]} c={WOOD_DARK} />
    ))}
    {[-2.0, 2.0].map((lx, i) => (
      <B key={i} p={[lx, 0.35, 0.6]} s={[0.14, 0.7, 0.14]} c={WOOD_DARK} />
    ))}
    {/* kertas + lilin di atas meja */}
    <B p={[-1.2, 0.93, 0.2]} s={[0.7, 0.04, 0.5]} c={PARCH} r={[0, 0.2, 0]} />
    <B p={[0.6, 0.93, -0.2]} s={[0.7, 0.04, 0.5]} c={PARCH} r={[0, -0.15, 0]} />
    <Cyl p={[1.6, 1.05, 0.3]} s={[0.06, 0.08, 0.3, 0]} c={PARCH} seg={8} />
    <FlameTongue p={[1.6, 1.2, 0.3]} h={0.3} w={0.1} c="#e85d1f" />
    {/* kursi kayu di belakang meja */}
    {[-1.5, 0, 1.5].map((cx, i) => (
      <group key={i} position={[cx, 0, -1.1]}>
        <B p={[0, 0.45, 0]} s={[0.8, 0.1, 0.7]} c={WOOD_DARK} />
        <B p={[0, 1.0, -0.3]} s={[0.8, 1.1, 0.1]} c={WOOD_DARK} />
      </group>
    ))}
    {void local}
  </group>
);

/** Panji Bohemia (S7): tiang + kain putih-merah + mahkota emas.
 *  `raise` 0..1 = kain naik di tiang; berkibar pelan dari `local`. */
const BohemiaBanner: React.FC<{ x: number; z: number; local: number; s?: number; raise?: number }> = ({ x, z, local, s = 1, raise = 1 }) => {
  const wave = Math.sin(local * 0.09) * 0.05;
  const cy = 1.2 + raise * 2.0;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[0, 2.2, 0]} s={[0.07, 0.09, 4.6, 0]} c={WOOD_DARK} seg={8} />
      <Sph p={[0, 4.55, 0]} s={[0.12, 0.12, 0.12]} c="#e8b34b" />
      <group position={[0.75, cy, 0]} rotation={[0, 0, wave]}>
        <B p={[0, 0.35, 0]} s={[1.4, 0.7, 0.05]} c="#f5f2ea" />
        <B p={[0, -0.35, 0]} s={[1.4, 0.7, 0.05]} c="#c23a12" />
        <B p={[-0.35, 0, 0.04]} s={[0.5, 0.5, 0.04]} c="#e8b34b" />
        <B p={[-0.35, 0.32, 0.04]} s={[0.56, 0.12, 0.04]} c="#e8b34b" />
      </group>
    </group>
  );
};

/** Prajurit 3D kecil: helm baja + tombak (latar S8). */
const Pikeman3D: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[-0.18, 0.35, 0]} s={[0.09, 0.11, 0.7, 0]} c="#2a1e10" seg={6} />
    <Cyl p={[0.18, 0.35, 0]} s={[0.09, 0.11, 0.7, 0]} c="#2a1e10" seg={6} />
    <Cyl p={[0, 1.05, 0]} s={[0.32, 0.38, 0.9, 0]} c="#565c68" seg={10} />
    <B p={[0, 1.15, 0]} s={[0.7, 0.14, 0.1]} c="#c23a12" />
    <Sph p={[0, 1.75, 0]} s={[0.26, 0.28, 0.26]} c="#e8c39a" />
    <Sph p={[0, 1.95, 0]} s={[0.28, 0.16, 0.28]} c="#8a8f96" />
    <Cyl p={[0.45, 1.2, 0]} s={[0.03, 0.03, 2.4, 0]} c={WOOD_DARK} seg={6} />
    <Cone p={[0.45, 2.45, 0]} s={[0.06, 0.28, 0]} c="#c9c9c9" seg={6} />
    {void local}
  </group>
);

/** Tumpukan kotoran (S5/S6): gundukan cokelat + lalat. */
const DungHeap: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 0.35, 0]} s={[1.1, 0.55, 0.9]} c="#4a3220" />
    <Sph p={[-0.6, 0.25, 0.3]} s={[0.6, 0.35, 0.5]} c="#5a4028" />
    <Sph p={[0.6, 0.25, -0.2]} s={[0.55, 0.3, 0.45]} c="#3a2416" />
    <Sph p={[0, 0.7, 0]} s={[0.5, 0.25, 0.4]} c="#5a4028" />
    {[0, 1, 2, 3, 4].map((i) => (
      <Sph key={i} p={[Math.sin(local * 0.12 + i * 2.1) * 0.8, 1.1 + Math.sin(local * 0.2 + i) * 0.2, Math.cos(local * 0.1 + i * 1.7) * 0.5]} s={[0.09, 0.09, 0.09]} c="#1a1a18" />
    ))}
  </group>
);

/** Awan emas malaikat (S6 kiri): gumpalan amber bercahaya. */
const AngelCloud: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 1.2, 0]} s={[1.4, 0.7, 0.8]} c="#f2a93b" op={0.85} />
    <Sph p={[-1.0, 0.9, 0.3]} s={[0.9, 0.55, 0.6]} c="#ffd94a" op={0.85} />
    <Sph p={[1.0, 0.9, -0.2]} s={[0.9, 0.55, 0.6]} c="#e8b34b" op={0.85} />
    <Disc p={[0, 2.4, -0.5]} s={0.55} c="#ffd94a" op={0.9} />
    {void local}
  </group>
);

/** Puing rumah roboh: dinding miring + batu + bercak debu (S9). */
const Rubble: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.5, 0]} s={[1.6, 1.0, 1.0]} c="#8a7a62" r={[0, 0.2, 0.25]} />
    <B p={[0.9, 0.3, 0.4]} s={[1.0, 0.6, 0.8]} c="#6a5a42" r={[0.3, 0.5, 0.1]} />
    <B p={[-0.8, 0.25, 0.5]} s={[0.9, 0.5, 0.7]} c="#a89878" r={[0.1, -0.4, 0.15]} />
    <Sph p={[0, 0.15, 0.8]} s={[0.5, 0.25, 0.4]} c="#6a5a42" />
    <Disc p={[0, 0.05, 0.6]} s={1.6} c="#6a5a42" op={0.3} r={[-Math.PI / 2, 0, 0]} />
    {void local}
  </group>
);

const CFGS: Cfg[] = [
  // S1 hook malam: bulan + atap Praha, jendela malam di tengah
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.9, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S2 Kastil Praha siang: langit biru-abu, kastil besar
  { skyTop: "#3a6a8a", skyHor: "#d8e0e8", fog: "#8a9aab", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.6, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S3 ruang sidang malam: interior hangat gelap, lantai kayu
  { skyTop: "#1a1410", skyHor: "#2a2018", fog: "#241c14", groundTex: woodTex, groundColor: "#c7b89a", sunPos: [-8, 12, -55], sunR: 1.5, sunColor: "#f2a93b", camPos: [0, 3.0, 12], camLook: [0, 1.4, -4], fov: 46, dirColor: "#ffb36b", dirPos: [4, 10, 6], dirInt: 1.4, amb: 0.9, fogNear: 22, fogFar: 80 },
  // S4 lemparan malam: jendela lebih besar, halaman gelap di bawah
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.6, 13], camLook: [0, 2.4, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.9, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S5 halaman siang: kastil di belakang, tumpukan kotoran di sisi
  { skyTop: "#4a6a8a", skyHor: "#d8c9a8", fog: "#a89a80", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.6, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S6 senja dua klaim: langit jingga, awan emas kiri + kotoran kanan
  { skyTop: "#2a2438", skyHor: "#e8a05a", fog: "#6a4a3a", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [-7, 8, -55], sunR: 3.0, sunColor: "#f2a93b", camPos: [0, 3.2, 14], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffb36b", dirPos: [6, 10, 8], dirInt: 1.3, amb: 0.95, fogNear: 26, fogFar: 90 },
  // S7 pemberontakan senja oranye: panji + tembok kastil
  { skyTop: "#3a2a3a", skyHor: "#f2a93b", fog: "#8a5a3a", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [6, 6, -55], sunR: 3.2, sunColor: "#f2a93b", camPos: [0, 3.2, 14], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.5, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S8 tentara berbaris siang: barisan tombak + bukit jauh
  { skyTop: "#3a5a7a", skyHor: "#c9d8e8", fog: "#8a9a8a", groundTex: dirtTex, groundColor: "#c7b89a", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.6, amb: 1.0, fogNear: 26, fogFar: 90 },
  // S9 montase perang gelap: desa terbakar, langit merah asap
  { skyTop: "#2a1410", skyHor: "#e4572e", fog: "#5a2a1a", groundTex: dirtTex, groundColor: "#a89878", sunPos: [6, 4, -55], sunR: 3.4, sunColor: "#e4572e", camPos: [0, 3.2, 14], camLook: [0, 1.4, -5], fov: 46, dirColor: "#ffb09e", dirPos: [8, 10, 6], dirInt: 1.4, amb: 0.8, fogNear: 24, fogFar: 85 },
  // S10 di balik foto Merian: interior gelap hangat
  { skyTop: "#1a1410", skyHor: "#2a2018", fog: "#241c14", groundTex: woodTex, groundColor: "#c7b89a", sunPos: [-8, 12, -55], sunR: 1.5, sunColor: "#f2a93b", camPos: [0, 3.0, 12], camLook: [0, 1.4, -4], fov: 46, dirColor: "#ffb36b", dirPos: [4, 10, 6], dirInt: 1.3, amb: 0.9, fogNear: 22, fogFar: 80 },
  // S11 jendela kosong malam: bulan + atap, jendela redup
  { skyTop: "#0e1424", skyHor: "#2a3048", fog: "#141a28", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.9, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S12 end card malam: gelap + bintang + jendela kecil
  { skyTop: "#0a0e1a", skyHor: "#1a2233", fog: "#10141f", groundTex: stoneTex, groundColor: "#c7cbd2", sunPos: [7, 12, -55], sunR: 2.0, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 0.8, amb: 0.85, fogNear: 26, fogFar: 90 },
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
    <Rooftops x={-4} z={-14} local={local} s={0.9} />
    <Rooftops x={4.5} z={-16} local={local} s={0.8} />
    <CastleWindow x={0} z={-8} local={local} s={1.0} lit />
    <TorchPole x={-3.8} z={-4} local={local} s={1.0} />
    <TorchPole x={3.8} z={-4} local={local} s={1.0} />
    <CourtyardScatter seed={21} count={8} />
    <Parapet />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Cloud x={7} y={13} z={-38} s={0.9} local={local} phase={2} />
    <Ground cfg={cfg} />
    <Castle x={0} z={-10} local={local} s={1.0} />
    <Rooftops x={-6.5} z={-7} local={local} s={0.7} />
    <Rooftops x={6.5} z={-8} local={local} s={0.7} />
    <TorchPole x={-3.8} z={-4} local={local} s={0.9} />
    <TorchPole x={3.8} z={-4} local={local} s={0.9} />
    <CourtyardScatter seed={22} count={8} />
    <Parapet />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    {/* dinding belakang ruang sidang */}
    <B p={[0, 2.5, -8]} s={[16, 5, 0.6]} c={STONE} />
    <B p={[0, 5.2, -8]} s={[16, 0.4, 0.8]} c={STONE_DARK} />
    <CastleWindow x={0} z={-7.4} local={local} s={0.85} lit />
    <CouncilTable x={0} z={-3.5} local={local} s={1.0} />
    <TorchPole x={-3.8} z={-5} local={local} s={1.0} />
    <TorchPole x={3.8} z={-5} local={local} s={1.0} />
    {/* karpet merah di lantai */}
    <B p={[0, 0.06, 1.5]} s={[5, 0.08, 7]} c="#7a1f14" />
    <B p={[0, 0.08, 1.5]} s={[4.4, 0.04, 6.4]} c="#8a2a1a" />
    <CourtyardScatter seed={23} count={6} />
    <Parapet tone="#1e212b" />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars extra />
    <Ground cfg={cfg} />
    <Rooftops x={-5} z={-14} local={local} s={0.8} />
    <Rooftops x={5} z={-15} local={local} s={0.75} />
    <CastleWindow x={0} z={-7} local={local} s={1.15} lit />
    <TorchPole x={-3.8} z={-3.5} local={local} s={1.0} />
    <TorchPole x={3.8} z={-3.5} local={local} s={1.0} />
    <DungHeap x={4.2} z={-2} local={local} s={0.8} />
    <CourtyardScatter seed={24} count={8} />
    <Parapet />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <Castle x={0} z={-11} local={local} s={0.9} />
    <DungHeap x={-2.6} z={-2.5} local={local} s={1.0} />
    <Campfire x={2.8} z={-3} local={local} s={0.9} />
    <TorchPole x={-3.8} z={-5} local={local} s={0.9} />
    <TorchPole x={3.8} z={-5} local={local} s={0.9} />
    <CourtyardScatter seed={25} count={8} />
    <Parapet />
  </group>
);

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <B p={[0, 2.5, -9]} s={[16, 5, 0.6]} c={STONE} />
    <AngelCloud x={-2.6} z={-5} local={local} s={1.0} />
    <DungHeap x={2.2} z={-4} local={local} s={1.4} />
    <TorchPole x={0} z={-6} local={local} s={0.9} />
    <CourtyardScatter seed={26} count={6} />
    <Parapet />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Panji naik selama adegan (raise 0.3 -> 1): diangkat tinggi.
  const raise = Math.min(1, 0.3 + local / 60);
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
      <Ground cfg={cfg} />
      <Hills colors={["#4a2c1c", "#3a2216", "#2a1810"]} z1={-32} />
      <B p={[0, 1.75, -8]} s={[12, 3.5, 0.5]} c={STONE} />
      <BohemiaBanner x={0} z={-4} local={local} s={1.1} raise={raise} />
      <BohemiaBanner x={-3.0} z={-6} local={local} s={0.8} raise={0.8} />
      <BohemiaBanner x={3.0} z={-6} local={local} s={0.8} raise={0.8} />
      <TorchPole x={-3.8} z={-3} local={local} s={1.0} />
      <TorchPole x={3.8} z={-3} local={local} s={1.0} />
      <Campfire x={-2.8} z={-2} local={local} s={0.9} />
      <Campfire x={2.8} z={-2.5} local={local} s={0.9} />
      <CourtyardScatter seed={27} count={8} />
      <Parapet />
    </group>
  );
};

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <Hills colors={["#3a4a2a", "#2a3a22", "#22301c"]} z1={-32} />
    {/* barisan tombak latar: dua baris, belakang lebih gelap */}
    {[-3, -1.5, 0, 1.5, 3].map((px, i) => (
      <Pikeman3D key={i} x={px} z={-6 - (i % 2) * 1.5} local={local} s={0.95} />
    ))}
    {[-4, -2, 0, 2, 4].map((px, i) => (
      <Pikeman3D key={`b${i}`} x={px} z={-8.5} local={local} s={0.85} />
    ))}
    <TorchPole x={-3.8} z={-3} local={local} s={0.9} />
    <TorchPole x={3.8} z={-3} local={local} s={0.9} />
    <CourtyardScatter seed={28} count={8} />
    <Parapet />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Hills colors={["#2a1410", "#221010", "#1a0c08"]} z1={-32} />
    <VillageHouse x={-3.5} z={-8} local={local} s={1.1} burning />
    <VillageHouse x={0.5} z={-10} local={local} s={1.0} burning />
    <VillageHouse x={3.8} z={-7} local={local} s={0.9} burning={false} />
    <Smoke x={-3.5} y={3.5} z={-8} local={local} s={1.2} />
    <Smoke x={0.5} y={3.5} z={-10} local={local} s={1.1} />
    <Campfire x={-1.5} z={-3} local={local} s={1.0} />
    <Rubble x={-2.5} z={-4} local={local} s={1.0} />
    <Rubble x={2.8} z={-5} local={local} s={0.9} />
    <CourtyardScatter seed={29} count={8} />
    <Parapet tone="#1e1410" />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <B p={[0, 2.5, -8]} s={[16, 5, 0.6]} c={STONE} />
    <B p={[0, 5.2, -8]} s={[16, 0.4, 0.8]} c={STONE_DARK} />
    <CastleWindow x={0} z={-7.4} local={local} s={0.85} lit />
    <TorchPole x={-3.8} z={-5} local={local} s={1.0} />
    <TorchPole x={3.8} z={-5} local={local} s={1.0} />
    <B p={[0, 0.06, 1.5]} s={[5, 0.08, 7]} c="#7a1f14" />
    <CourtyardScatter seed={30} count={6} />
    <Parapet tone="#1e212b" />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars extra />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <Rooftops x={-4} z={-14} local={local} s={0.9} />
    <Rooftops x={4.5} z={-16} local={local} s={0.8} />
    <CastleWindow x={0} z={-8} local={local} s={1.0} lit={false} />
    <TorchPole x={-3.8} z={-4} local={local} s={0.8} />
    <TorchPole x={3.8} z={-4} local={local} s={0.8} />
    <CourtyardScatter seed={31} count={8} />
    <Parapet />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars extra />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    {/* Jendela BESAR + DEKAT (dulu s=0.55 z=-9, kebaca kecil jauh):
        motif hook, sekarang mengisi tengah frame. */}
    <CastleWindow x={0} z={-7} local={local} s={1.0} lit />
    <TorchPole x={-4.2} z={-4} local={local} s={0.9} />
    <TorchPole x={4.2} z={-4} local={local} s={0.9} />
    <Rooftops x={-7} z={-11} local={local} s={0.9} />
    <Rooftops x={7} z={-11} local={local} s={0.9} />
    <Rubble x={-2.5} z={-4} local={local} s={1.0} />
    <Rubble x={2.8} z={-5} local={local} s={0.9} />
    <CourtyardScatter seed={32} count={8} />
    <Parapet />
  </group>
);

const WORLDS: React.FC<{ local: number; cfg: Cfg }>[] = [
  Scene1World, Scene2World, Scene3World, Scene4World, Scene5World,
  Scene6World, Scene7World, Scene8World, Scene9World, Scene10World,
  Scene11World, Scene12World,
];

/* Inner: kamera + cahaya per adegan. KAMERA LOCKED-OFF (aturan kamera
 * bill 28 Nov): posisi kamera TETAP cfg.camPos, tidak ada drift,
 * tidak ada dolly. Warmup delayRender ala v14 supaya still tidak blank. */
/* ------------------------------------------------------------------ */

const Inner: React.FC<{ scene: number; local: number }> = ({ scene, local }) => {
  const { camera, advance } = useThree();
  const cfg = CFGS[scene];
  const World = WORLDS[scene];
  const [warmHandle] = useState(() => delayRender("prague3d warmup"));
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

/** Dunia 3D untuk satu adegan. Dipakai Video29 di bawah overlay karakter. */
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
