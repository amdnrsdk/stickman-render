// world3d.tsx — DUNIA 3D Night Witches (Video24, History Rush #15).
// Pola dari v23/world3d.tsx: ThreeCanvas Remotion + three.js,
// kamera LOCKED-OFF per adegan (aturan kamera bill 28 Nov — tidak ada
// drift kamera 3D sama sekali; satu-satunya gerakan kamera adalah
// 2 push-in di wrapper 2D Video24.tsx).
// Semua prop dibangun dari kode (box/cone/cylinder/sphere + tekstur
// canvas prosedural). TIDAK ADA prop GLB Kenney (folder public/bridge/
// tidak ada). Karakter 2D bean-head tetap overlay DOM di depan
// canvas ini (lihat Video24.tsx); titik pijakan karakter ada di z = 0.
// Lokasi: Front Timur 1942-1945 (lapangan terbang malam + kamp Jerman).
// Palet komplementer KONSISTEN: biru malam indigo #0E1A2E lawan amber
// hangat #F2A93B (cahaya bulan vs api/lentera). Motif yang diulang:
// biplan Po-2 (S1 siluet di langit, S2 parkir, S3 close-up, S4
// meluncur senyap, S5 menjatuhkan bom, S9 siluet ke matahari terbenam).
// Kepribadian gerak ENERGETIC untuk whoosh/bom, CALM untuk glide:
// ease-out-expo untuk cincin whoosh, ease-in untuk bom jatuh,
// ease-in-out untuk glide (tanpa bobbing, baling-baling MATI di S4).
// Acuan anatomy: fig1 Po-2 (65 bagian), fig2 searchlight (53 bagian),
// fig3 lapangan terbang (53 bagian). Acuan Hairline: po2.js (throttle
// 0 = mesin mati, meluncur senyap).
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

const grassTex = (base: string, speck: string) =>
  canvasTex(`grass24-${base}-${speck}`, 256, 256, (g) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 256, 256);
    const r = rng(24);
    for (let i = 0; i < 1400; i++) {
      g.fillStyle = speck;
      g.globalAlpha = 0.25 + r() * 0.5;
      g.fillRect(r() * 256, r() * 256, 3, 2);
    }
    g.globalAlpha = 1;
  });

const dirtTex = () =>
  canvasTex("dirt24", 256, 256, (g) => {
    g.fillStyle = "#5a4a34";
    g.fillRect(0, 0, 256, 256);
    const r = rng(44);
    for (let i = 0; i < 1100; i++) {
      const v = 90 + Math.floor(r() * 60);
      g.fillStyle = `rgb(${v},${v - 15},${v - 45})`;
      g.fillRect(r() * 256, r() * 256, 2, 2);
    }
  });

/** Serat kayu Po-2: papan cokelat + garis serat gelap horizontal. */
const woodTex = () =>
  canvasTex("wood24", 256, 256, (g) => {
    g.fillStyle = "#8a6a42";
    g.fillRect(0, 0, 256, 256);
    const r = rng(72);
    for (let i = 0; i < 26; i++) {
      g.strokeStyle = i % 3 === 0 ? "#6a4a2a" : "#9a7a52";
      g.globalAlpha = 0.35 + r() * 0.4;
      g.lineWidth = 1 + r() * 2;
      const y = r() * 256;
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(80, y + (r() - 0.5) * 10, 170, y + (r() - 0.5) * 10, 256, y);
      g.stroke();
    }
    g.globalAlpha = 1;
  });

const skyTex = (top: string, hor: string) =>
  canvasTex(`sky24-${top}-${hor}`, 16, 256, (g) => {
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
/* Potongan bersama: langit malam, bulan, bintang, awan, bukit, tanah, */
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

/** Bintang malam: titik-titik putih kecil di langit. `extra`: 34 bintang
 *  tambahan (seed lain) untuk S4 yang langitnya kosong (bill 29 Nov). */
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
  let m = lamCache.get("cloud24");
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color: "#8a90b0", emissive: "#2a3048", emissiveIntensity: 0.6 });
    lamCache.set("cloud24", m);
  }
  return m;
};
const Cloud = ({ x, y, z, s, local, phase }: { x: number; y: number; z: number; s: number; local: number; phase: number }) => (
  <group position={[x + drift(local, 0.9, 0.02, phase), y, z]}>
    <mesh position={[0, 0, 0]} scale={[2.2 * s, 0.9 * s, 1.2 * s]} material={cloudMat()}>
      <sphereGeometry args={[1, 20, 14]} />
    </mesh>
    <mesh position={[1.8 * s, -0.15 * s, 0]} scale={[1.6 * s, 0.7 * s, 1 * s]} material={cloudMat()}>
      <sphereGeometry args={[1, 20, 14]} />
    </mesh>
    <mesh position={[-1.8 * s, -0.2 * s, 0]} scale={[1.4 * s, 0.65 * s, 1 * s]} material={cloudMat()}>
      <sphereGeometry args={[1, 20, 14]} />
    </mesh>
  </group>
);

const Hills = ({ colors, z1 = -30, trees = true }: { colors: [string, string, string]; z1?: number; trees?: boolean }) => (
  <group>
    <Sph p={[-13, -1.5, z1]} s={[13, 4.2, 5]} c={colors[0]} />
    <Sph p={[11, -1.8, z1 - 3]} s={[14, 4.8, 5]} c={colors[1]} />
    <Sph p={[0, -2.2, z1 - 7]} s={[16, 5.2, 5]} c={colors[2]} />
    {trees && (
      <>
        <Sph p={[-8, 0.9, z1 + 1]} s={[1.1, 1.1, 1.1]} c="#1e3a24" />
        <Sph p={[-4, 1.2, z1]} s={[0.9, 0.9, 0.9]} c="#1e3a24" />
        <Sph p={[7, 1.0, z1 - 1]} s={[1.2, 1.2, 1.2]} c="#1e3a24" />
        <Sph p={[9.5, 0.8, z1 + 1]} s={[0.9, 0.9, 0.9]} c="#24442c" />
      </>
    )}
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

const Foreground = ({ local, tone = "dark" }: { local: number; tone?: "dark" | "green" | "sand" }) => (
  <group>
    <Sph p={[-1.7, 0.18, 8.6]} s={[0.6, 0.32, 0.45]} c={tone === "dark" ? "#2a241c" : tone === "sand" ? "#c9bfa8" : "#3a4a2a"} />
    <Sph p={[1.7, 0.2, 8.4]} s={[0.65, 0.35, 0.45]} c={tone === "dark" ? "#2a241c" : tone === "sand" ? "#c9bfa8" : "#3a4a2a"} />
    {[-1.4, 1.3, -0.4].map((x, i) => (
      <group key={i} position={[x, 0, 8.6]} rotation={[0, 0, Math.sin(local * 0.07 + i) * 0.05]}>
        <Cone p={[0, 0.35, 0]} s={[0.28, 0.7, 0]} c={tone === "dark" ? "#2a3a2a" : "#3e5a2e"} seg={6} />
        <Cone p={[0.3, 0.3, 0.1]} s={[0.22, 0.55, 0]} c={tone === "dark" ? "#2a3a2a" : "#4e7a3a"} seg={6} />
        <Cone p={[-0.3, 0.3, -0.1]} s={[0.22, 0.55, 0]} c={tone === "dark" ? "#2a3a2a" : "#4e7a3a"} seg={6} />
      </group>
    ))}
  </group>
);

/* ------------------------------------------------------------------ */
/* Prop — semua dibangun dari kode (box/cone/cylinder/sphere).         */
/* Motif: biplan Po-2 kayu.                                            */
/* ------------------------------------------------------------------ */

const WOOD = "#8a6a42";
const WOOD_DARK = "#6a4a2a";
const CANVAS = "#c9b896";
const METAL = "#3a3a34";
const IRON = "#2a2a2e";
const RED_STAR = "#c23a12";

/** Cincin whoosh: annulus tipis yang mengembang dan memudar, menghadap
 *  kamera. Suara sapu penyihir yang ditakuti prajurit Jerman (L1, L5).
 *  Dulu cakram penuh di v23 — terbaca matahari; sekarang annulus. */
const WhooshRings = ({ x, y, z, local, color = "#cfe3f2" }: { x: number; y: number; z: number; local: number; color?: string }) => (
  <group>
    {[0, 1, 2].map((i) => {
      const ph = ((local + i * 18) % 54) / 54;
      const r = 0.5 + ph * 1.6;
      return (
        <mesh key={i} position={[x, y, z]} material={basic(color, 0.7 * (1 - ph))}>
          <ringGeometry args={[r - 0.1, r, 32]} />
        </mesh>
      );
    })}
  </group>
);

/** Lidah api bentuk teardrop (lathe): lebar di pangkal, meruncing
 *  LANCIP ke atas. Versi lama (kerucut + bola kuning di ujung) terbaca
 *  seperti telur di atas cone lalu lintas — bill 29 Nov 00:15 "api blm
 *  kaya api". Dipakai HANYA oleh api big S9; api biasa (S1/S5/S6/S8)
 *  sudah disetujui bill dan tidak disentuh. */
const flameProfile = (h: number, w: number): THREE.Vector2[] => [
  new THREE.Vector2(0.001, 0),
  new THREE.Vector2(w * 0.62, h * 0.06),
  new THREE.Vector2(w, h * 0.26),
  new THREE.Vector2(w * 0.88, h * 0.48),
  new THREE.Vector2(w * 0.62, h * 0.68),
  new THREE.Vector2(w * 0.34, h * 0.86),
  new THREE.Vector2(w * 0.12, h * 0.96),
  new THREE.Vector2(0.001, h),
];

const FlameTongue = ({ p, h, w, c, em, ei = 0.6, r, sy = 1 }: {
  p: [number, number, number]; h: number; w: number; c: string; em: string;
  ei?: number; r?: [number, number, number]; sy?: number;
}) => {
  const pts = useMemo(() => flameProfile(h, w), [h, w]);
  return (
    <mesh position={p} rotation={r ?? [0, 0, 0]} scale={[1, sy, 1]}
      material={lam(c, null, { emissive: em, emissiveIntensity: ei })}>
      <latheGeometry args={[pts, 16]} />
    </mesh>
  );
};

/** Api unggun kamp Jerman: bara + kayu bersilang + api berlapis yang
 *  berkedip (bukan satu kerucut oranye polos — itu terbaca seperti cone
 *  lalu lintas). Kayu sengaja menjulur keluar supaya terbaca kayu bakar.
 *  `big`: api S9 DIBANGUN ULANG total (bill 29 Nov 00:15) — tiga lidah
 *  api teardrop berlapis (merah-oranye luar, amber tengah, kuning inti)
 *  + satu lidah samping miring + asap tipis, tanpa bola kuning di atas. */
const Campfire = ({ x, z, local, s = 1, big = false }: { x: number; z: number; local: number; s?: number; big?: boolean }) => {
  const flick = 1 + Math.sin(local * 0.5) * 0.08;
  const flick2 = 1 + Math.sin(local * 0.5 + 1.3) * 0.1;
  const flick3 = 1 + Math.sin(local * 0.5 + 2.6) * 0.12;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Disc p={[0, 0.06, 0]} s={1.3} c="#f2a93b" op={0.3} r={[-Math.PI / 2, 0, 0]} />
      {/* kayu bakar bersilang, menjulur keluar dari api */}
      {[0.5, -0.5, 0].map((dx, i) => (
        <Cyl key={i} p={[dx, 0.22, 0.3 - i * 0.3]} s={[big ? 0.11 : 0.09, big ? 0.11 : 0.09, 1.5, 0]} c="#4a3220" r={[0, 0, Math.PI / 2 - 0.4 + i * 0.35]} seg={6} />
      ))}
      {/* bara */}
      <Sph p={[0, 0.12, 0]} s={[0.4, 0.16, 0.34]} c="#3a2a1a" />
      {big ? (
        <>
          {/* api S9: lidah teardrop berlapis, ujung lancip, bukan telur */}
          <FlameTongue p={[0.05, 0.05, 0]} h={1.25} w={0.42} c="#e85d1a" em="#c23a12" ei={0.55} r={[0, 0, 0.06]} sy={flick} />
          <FlameTongue p={[-0.06, 0.05, 0.05]} h={1.05} w={0.27} c="#f2a93b" em="#e85d1a" ei={0.65} r={[0, 0, -0.1]} sy={flick2} />
          <FlameTongue p={[0.04, 0.05, 0.02]} h={0.8} w={0.16} c="#ffd84a" em="#f2a93b" ei={0.8} r={[0, 0, 0.08]} sy={flick3} />
          {/* lidah samping miring — api berkobar tidak simetris */}
          <FlameTongue p={[0.28, 0.05, -0.05]} h={0.55} w={0.15} c="#f2a93b" em="#e85d1a" ei={0.6} r={[0, 0, 0.42]} sy={flick2} />
          {/* bara menyala di pangkal */}
          <Sph p={[-0.28, 0.16, 0.22]} s={[0.09, 0.06, 0.09]} c="#ff8a2a" />
          <Sph p={[0.3, 0.15, -0.18]} s={[0.08, 0.05, 0.08]} c="#ff7a2a" />
          <Sph p={[0.05, 0.15, 0.3]} s={[0.07, 0.05, 0.07]} c="#ffb03a" />
          {/* asap tipis naik, memudar — deterministik dari `local` */}
          {[0, 1].map((i) => {
            const rise = (local * 0.015 + i * 0.5) % 1;
            return (
              <Sph key={i} p={[0.15 + drift(local, 0.12, 0.03, i * 2), 1.7 + rise * 0.9, 0.1]} s={[0.14 + rise * 0.1, 0.18 + rise * 0.12, 0.14]} c="#8a8a8a" op={0.22 * (1 - rise)} />
            );
          })}
        </>
      ) : (
        <>
          {/* api biasa — SUDAH DISETUJUI bill, jangan diubah */}
          <Cone p={[0.05, 0.55 * flick, 0]} s={[0.42, 0.85 * flick, 0]} c="#e85d1a" r={[0, 0, 0.08]} seg={8} />
          <Cone p={[-0.06, 0.42 * flick2, 0.05]} s={[0.28, 0.6 * flick2, 0]} c="#f2a93b" r={[0, 0, -0.1]} seg={8} />
          <Sph p={[0, 0.85 * flick, 0]} s={[0.14, 0.2, 0.14]} c="#ffd84a" />
        </>
      )}
    </group>
  );
};

/** Lampu sorot Jerman (fig2 anatomy): alas + tiang + drum + sorot
 *  kerucut cahaya yang menyapu langit. Drum berputar mencari Po-2. */
const Searchlight = ({ x, z, local, s = 1 }: { x: number; z: number; local: number; s?: number }) => {
  const sweep = Math.sin(local * 0.03) * 0.5;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <B p={[0, 0.25, 0]} s={[1.6, 0.5, 1.6]} c="#3a3a34" />
      <Cyl p={[0, 1.0, 0]} s={[0.18, 0.22, 1.4, 0]} c="#4a463c" seg={8} />
      <group position={[0, 1.9, 0]} rotation={[0, sweep, 0.5]}>
        <Cyl p={[0, 0, 0]} s={[0.55, 0.65, 0.9, 0]} c="#5a5648" r={[0, 0, Math.PI / 2]} seg={14} />
        <Disc p={[0.48, 0, 0]} s={0.5} c="#f2ead8" r={[0, Math.PI / 2, 0]} />
        {/* sorot cahaya: DUA kerucut tembus pandang bersarang (luar sangat
            samar, dalam lebih terang) + dipersempit dan dipanjangkan
            supaya terbaca sebagai berkas cahaya yang memudar, bukan
            segitiga abu-abu padat (bill 29 Nov — f1400 S8). */}
        <mesh position={[2.6, 0.9, 0]} rotation={[0, 0, -0.6]} material={basic("#f2ead8", 0.07)}>
          <coneGeometry args={[0.85, 7.5, 16, 1, true]} />
        </mesh>
        <mesh position={[2.2, 0.75, 0]} rotation={[0, 0, -0.6]} material={basic("#fff8e8", 0.16)}>
          <coneGeometry args={[0.45, 6.5, 16, 1, true]} />
        </mesh>
      </group>
    </group>
  );
};

/** Bom jatuh: silinder gelap + sirip, jatuh dengan ease-in (makin cepat).
 *  `drop` 0..1: 0 = masih di bawah sayap, 1 = sudah di tanah. */
const FallingBomb = ({ x, y0, z, drop, s = 1 }: { x: number; y0: number; z: number; drop: number; s?: number }) => {
  const d = Math.min(Math.max(drop, 0), 1);
  const y = y0 - d * d * y0;
  return (
    <group position={[x, y, z]} scale={[s, s, s]} rotation={[0, 0, d * 0.4]}>
      <Cyl p={[0, 0, 0]} s={[0.16, 0.16, 0.7, 0]} c={IRON} seg={10} />
      <Cone p={[0, -0.45, 0]} s={[0.16, 0.25, 0]} c={IRON} r={[Math.PI, 0, 0]} seg={10} />
      <B p={[0, 0.45, 0]} s={[0.34, 0.18, 0.04]} c={METAL} />
      <B p={[0, 0.45, 0]} s={[0.04, 0.18, 0.34]} c={METAL} />
    </group>
  );
};

/** Planform sayap dengan ujung MEMBULAT (bukan potongan kotak datar):
 *  persegi panjang chord x span dengan keempat sudut membulat (r 0.4).
 *  Versi lama (kotak) dari samping murni terbaca seperti pelat/papan
 *  tanpa ujung — bill 29 Nov 00:40 bertanya "ini pesawat?" di f450 S3. */
const wingShape = (chord: number, span: number): THREE.Shape => {
  const s = new THREE.Shape();
  const hc = chord / 2, hs = span / 2, r = 0.4;
  s.moveTo(-hc + r, -hs);
  s.lineTo(hc - r, -hs);
  s.quadraticCurveTo(hc, -hs, hc, -hs + r);
  s.lineTo(hc, hs - r);
  s.quadraticCurveTo(hc, hs, hc - r, hs);
  s.lineTo(-hc + r, hs);
  s.quadraticCurveTo(-hc, hs, -hc, hs - r);
  s.lineTo(-hc, -hs + r);
  s.quadraticCurveTo(-hc, -hs, -hc + r, -hs);
  s.closePath();
  return s;
};

/** Sayap dari planform extrude: tebal 0.14 ke arah vertikal (sumbu y),
 *  ujung membulat, bukan kotak. `p` = posisi tengah sayap. */
const Wing = ({ p, chord, span, c }: { p: [number, number, number]; chord: number; span: number; c: string }) => {
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(wingShape(chord, span), { depth: 0.14, bevelEnabled: false });
    g.translate(0, 0, -0.07);
    return g;
  }, [chord, span]);
  return (
    <mesh position={p} rotation={[-Math.PI / 2, 0, 0]} material={lam(c)} geometry={geo} />
  );
};

/** Sirip ekor vertikal berbentuk sapuan ke belakang dengan puncak
 *  membulat (bukan kotak datar): profil extrude di bidang XY, tebal
 *  0.08. Versi lama (kotak 0.9 x 0.7) terbaca seperti papan di ujung
 *  ekor — bill 29 Nov 00:40 di f450 S3. */
const finShape = (): THREE.Shape => {
  const s = new THREE.Shape();
  s.moveTo(-0.5, 0);
  s.lineTo(0.45, 0);
  s.lineTo(0.45, 0.5);
  s.quadraticCurveTo(0.15, 0.72, -0.3, 0.55);
  s.lineTo(-0.5, 0.35);
  s.closePath();
  return s;
};

/** Biplan Po-2 (motif hero, acuan anatomy fig1 65 bagian + Hairline
 *  po2.js): badan kayu + sayap atas/bawah kanvas + tiang + baling-
 *  baling + 2 bom + 2 awak + bintang merah. `engine` 0 = mesin MATI
 *  (baling-baling diam, tanpa blur — taktik meluncur senyap S4),
 *  1 = mesin penuh (baling-baling berputar + cakram blur).
 *  Pesawat menghadap +x; `y` = ketinggian terbang. */
const Po2Plane = ({
  x, z, y = 0, local, s = 1, engine = 1, bank = 0, yaw = 0, lit = false,
}: {
  x: number; z: number; y?: number; local: number; s?: number; engine?: number; bank?: number; yaw?: number; lit?: boolean;
}) => {
  const wood = useMemo(() => woodTex(), []);
  const spin = engine > 0.5 ? local * 0.55 : 0.5;
  // `lit`: pesawat parkir di adegan malam gelap (S7) — badan kayu gelap
  // (warna #8a6a42 DIKALI tekstur kayu #8a6a42) menyatu dengan latar
  // hitam dan penonton tidak tahu itu pesawat. Mode terang memakai
  // warna putih (tekstur tampil penuh) + emissive kayu hangat supaya
  // badan, hidung, ekor, dan tiang terbaca sebagai biplan.
  const litFuselageMat = useMemo(
    () =>
      new THREE.MeshLambertMaterial({
        color: "#ffffff",
        map: wood,
        emissive: "#6a4420",
        emissiveIntensity: 0.5,
      }),
    [wood],
  );
  const darkWood = lit ? "#a08050" : WOOD_DARK;
  const strutWood = lit ? "#8a6a42" : WOOD_DARK;
  const finGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(finShape(), { depth: 0.08, bevelEnabled: false });
    g.translate(0, 0, -0.04);
    return g;
  }, []);
  return (
    <group position={[x, y, z]} scale={[s, s, s]} rotation={[bank, yaw, 0]}>
      {/* badan kayu + hidung + ekor */}
      <mesh position={[0, 0.9, 0]} material={lit ? litFuselageMat : lam(WOOD, wood)}>
        <boxGeometry args={[4.4, 0.8, 0.9]} />
      </mesh>
      <B p={[2.2, 0.9, 0]} s={[0.5, 0.7, 0.8]} c={darkWood} />
      <B p={[-2.2, 0.9, 0]} s={[0.6, 0.6, 0.7]} c={darkWood} />
      {/* ekor: stabilisator horizontal ujung membulat + sirip vertikal
          menyapu ke belakang dengan puncak membulat (bukan kotak datar) */}
      <Wing p={[-2.5, 1.15, 0]} chord={1.0} span={1.6} c={CANVAS} />
      <mesh position={[-2.5, 1.2, 0]} material={lam(CANVAS)} geometry={finGeo} />
      {/* bintang merah di badan (tanda Soviet) */}
      <Disc p={[0.6, 0.95, 0.48]} s={0.22} c={RED_STAR} r={[0, 0, 0]} />
      <Disc p={[0.6, 0.95, -0.48]} s={0.22} c={RED_STAR} r={[0, Math.PI, 0]} />
      {/* sayap bawah + sayap atas (kanvas, rentang lebar, UJUNG MEMBULAT
          — kotak lama terbaca seperti pelat datar di f450 S3) */}
      <Wing p={[0.2, 0.55, 0]} chord={2.6} span={5.6} c={CANVAS} />
      <Wing p={[0.2, 2.15, 0]} chord={2.6} span={6.4} c={CANVAS} />
      <Disc p={[0.2, 2.23, 2.0]} s={0.2} c={RED_STAR} r={[-Math.PI / 2, 0, 0]} />
      <Disc p={[0.2, 2.23, -2.0]} s={0.2} c={RED_STAR} r={[-Math.PI / 2, 0, 0]} />
      {/* tiang antar-sayap (4 tiang, dipertebal supaya celah sayap terbaca) */}
      {[-1.6, 1.6].map((dx) =>
        [-1.9, 1.9].map((dz) => (
          <Cyl key={`${dx}-${dz}`} p={[dx, 1.35, dz]} s={[0.07, 0.07, 1.5, 0]} c={strutWood} seg={6} />
        )),
      )}
      {/* kokpit: 2 awak berhelm kulit (pilot depan, navigator belakang) */}
      <Sph p={[0.9, 1.35, 0]} s={[0.25, 0.25, 0.25]} c="#5a4028" />
      <Sph p={[-0.7, 1.35, 0]} s={[0.25, 0.25, 0.25]} c="#5a4028" />
      <B p={[0.9, 1.15, 0]} s={[0.5, 0.2, 0.5]} c={WOOD_DARK} />
      <B p={[-0.7, 1.15, 0]} s={[0.5, 0.2, 0.5]} c={WOOD_DARK} />
      {/* 2 bom di bawah sayap bawah: sumbu searah terbang (x), baja
          terang supaya terbaca bahkan di sisi bayangan, sirip ekor
          kecil di ujung belakang. */}
      <Cyl p={[0.2, 0.12, 1.35]} s={[0.22, 0.22, 0.7, 0]} c="#9a9a90" r={[0, 0, Math.PI / 2]} seg={10} />
      <Cyl p={[0.2, 0.12, -1.35]} s={[0.22, 0.22, 0.7, 0]} c="#9a9a90" r={[0, 0, Math.PI / 2]} seg={10} />
      <B p={[-0.2, 0.12, 1.35]} s={[0.3, 0.34, 0.04]} c="#55554e" />
      <B p={[-0.2, 0.12, 1.35]} s={[0.3, 0.04, 0.34]} c="#55554e" />
      <B p={[-0.2, 0.12, -1.35]} s={[0.3, 0.34, 0.04]} c="#55554e" />
      <B p={[-0.2, 0.12, -1.35]} s={[0.3, 0.04, 0.34]} c="#55554e" />
      {/* roda pendarat tetap (baja TERANG supaya terbaca di malam hari —
          roda lama #4a4a44 nyaris tidak kelihatan di f450 S3; roda kini
          digeser ke depan (x 1.5) + ke luar (z ±1.5) supaya tidak
          tertutup bom dari sudut 3/4, lebih besar (r 0.42) dan lebih
          terang supaya terbaca jelas di bawah badan pesawat) */}
      <Cyl p={[1.5, 0.35, 1.5]} s={[0.42, 0.42, 0.12, 0]} c="#a8a8a0" r={[Math.PI / 2, 0, 0]} seg={12} />
      <Cyl p={[1.5, 0.35, -1.5]} s={[0.42, 0.42, 0.12, 0]} c="#a8a8a0" r={[Math.PI / 2, 0, 0]} seg={12} />
      <Disc p={[1.5, 0.35, 1.57]} s={0.16} c="#f2ead8" />
      <Disc p={[1.5, 0.35, -1.57]} s={0.16} c="#f2ead8" r={[0, Math.PI, 0]} />
      <Cyl p={[1.5, 0.55, 1.5]} s={[0.05, 0.05, 0.7, 0]} c={WOOD_DARK} r={[0.5, 0, 0.4]} seg={6} />
      <Cyl p={[1.5, 0.55, -1.5]} s={[0.05, 0.05, 0.7, 0]} c={WOOD_DARK} r={[-0.5, 0, 0.4]} seg={6} />
      {/* baling-baling di hidung: hub + 2 bilah kayu TERANG yang LEBAR
          dengan ujung bilah putih (penanda putaran) supaya terbaca
          dari samping — di f450 S3 bilah lama (#a08050, tipis, diam di
          sudut ~316°) terbaca seperti tiang penyangga diagonal (bill
          29 Nov 00:40). Bilah kini lebih lebar + lebih terang, hub
          lebih besar, cakram blur lebih besar + lebih jelas (op 0.45). */}
      <group position={[2.55, 0.9, 0]} rotation={[spin, 0, 0]}>
        <Cyl p={[0, 0, 0]} s={[0.22, 0.22, 0.26, 0]} c="#5a5a52" r={[0, 0, Math.PI / 2]} seg={10} />
        <B p={[0, 0.85, 0]} s={[0.3, 1.7, 0.26]} c="#d8b078" />
        <B p={[0, -0.85, 0]} s={[0.3, 1.7, 0.26]} c="#d8b078" />
        <B p={[0, 1.6, 0]} s={[0.32, 0.26, 0.28]} c="#f2ead8" />
        <B p={[0, -1.6, 0]} s={[0.32, 0.26, 0.28]} c="#f2ead8" />
      </group>
      {engine > 0.5 && (
        <Disc p={[2.58, 0.9, 0]} s={1.55} c="#e8f2fa" op={0.2} r={[0, Math.PI / 2, 0]} side={THREE.DoubleSide} />
      )}
    </group>
  );
};

/** Tenda lapangan terbang (fig3): kanvas + tiang + pintu gelap. */
const Tent = ({ x, z, local, s = 1 }: { x: number; z: number; local: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.9, 0]} s={[3.4, 1.8, 2.4]} c="#7a6a48" />
    <Cone p={[0, 2.4, 0]} s={[2.2, 1.2, 0]} c="#5a4a30" r={[0, 0, 0]} seg={4} />
    <B p={[0, 0.7, 1.22]} s={[0.9, 1.4, 0.06]} c="#2a241c" />
    <Cyl p={[1.2, 1.0, 1.0]} s={[0.05, 0.05, 1.0, 0]} c="#4a3a22" seg={6} />
    <Cyl p={[-1.2, 1.0, 1.0]} s={[0.05, 0.05, 1.0, 0]} c="#4a3a22" seg={6} />
  </group>
);

/** Drum bahan bakar (fig3): silinder baja + tutup + tumpahan. */
const FuelDrum = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 0.55, 0]} s={[0.45, 0.45, 1.1, 0]} c="#5a4a30" seg={14} />
    <Cyl p={[0, 1.12, 0]} s={[0.46, 0.46, 0.06, 0]} c="#3a2a1a" seg={14} />
    <Cyl p={[0, 0.85, 0]} s={[0.47, 0.47, 0.08, 0]} c="#6a5a3a" seg={14} />
  </group>
);

/** Kincir angin / windsock lapangan terbang (fig3): tiang + kerucut
 *  oranye yang bergoyang pelan mengikuti angin. */
const Windsock = ({ x, z, local, s = 1 }: { x: number; z: number; local: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 1.8, 0]} s={[0.06, 0.08, 3.6, 0]} c="#c9c9c9" seg={8} />
    <group position={[0, 3.5, 0]} rotation={[0, 0, -0.35 + Math.sin(local * 0.05) * 0.06]}>
      <Cone p={[0.7, 0, 0]} s={[0.22, 1.4, 0]} c="#e85d1a" r={[0, 0, -Math.PI / 2]} seg={10} />
      <B p={[0.05, 0, 0]} s={[0.16, 0.3, 0.3]} c="#f5f2ea" />
    </group>
  </group>
);

/** Lentera lapangan terbang (fig3): kotak kaca amber + cahaya. */
const Lantern = ({ x, z, y = 0, local, s = 1 }: { x: number; z: number; y?: number; local: number; s?: number }) => (
  <group position={[x, y, z]} scale={[s, s, s]}>
    <Disc p={[0, 0.3, 0]} s={0.8} c="#f2a93b" op={0.18} r={[-Math.PI / 2, 0, 0]} />
    <B p={[0, 0.3, 0]} s={[0.28, 0.5, 0.28]} c="#2a2a22" />
    <B p={[0, 0.3, 0.15]} s={[0.2, 0.34, 0.02]} c="#f2a93b" />
    <B p={[0, 0.58, 0]} s={[0.34, 0.08, 0.34]} c="#1a1a18" />
    <Cyl p={[0, 0.68, 0]} s={[0.03, 0.03, 0.2, 0]} c="#1a1a18" seg={6} />
  </group>
);

/** Meja peta + lentera (fig3): meja kayu + peta krem + lentera di atas. */
const MapTable = ({ x, z, local, s = 1 }: { x: number; z: number; local: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.9, 0]} s={[2.4, 0.12, 1.4]} c="#6a4a2e" />
    {[-1.0, 1.0].map((dx) => (
      <B key={dx} p={[dx, 0.45, 0.55]} s={[0.12, 0.9, 0.12]} c="#4a3220" />
    ))}
    {[-1.0, 1.0].map((dx) => (
      <B key={`b-${dx}`} p={[dx, 0.45, -0.55]} s={[0.12, 0.9, 0.12]} c="#4a3220" />
    ))}
    <B p={[0, 1.0, 0]} s={[2.0, 0.04, 1.1]} c="#e8ddc0" />
    <B p={[-0.4, 1.02, 0]} s={[0.7, 0.02, 0.5]} c="#2a5a8a" r={[0, 0.3, 0]} />
    <B p={[0.5, 1.02, 0.1]} s={[0.5, 0.02, 0.3]} c="#8a5a3a" r={[0, -0.2, 0]} />
    <Lantern x={0.8} z={-0.3} y={0.96} local={local} s={0.9} />
  </group>
);

/** Bendera merah Soviet (fig3): tiang + bendera berkibar pelan. */
const RedFlag = ({ x, z, local, s = 1 }: { x: number; z: number; local: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 2.2, 0]} s={[0.05, 0.06, 4.4, 0]} c="#c9c9c9" seg={8} />
    <group rotation={[0, 0, Math.sin(local * 0.06) * 0.04]}>
      <B p={[0.55, 4.0, 0]} s={[1.1, 0.6, 0.03]} c="#c23a12" />
      <Disc p={[0.35, 4.0, 0.02]} s={0.12} c="#f2a93b" />
    </group>
  </group>
);

/** Troli bom (fig3): bak datar + 2 bom + 4 roda. */
const BombTrolley = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.5, 0]} s={[1.8, 0.16, 1.0]} c="#4a3a22" />
    <Cyl p={[-0.4, 0.75, 0]} s={[0.14, 0.14, 0.7, 0]} c={IRON} r={[Math.PI / 2, 0, 0]} seg={10} />
    <Cyl p={[0.4, 0.75, 0]} s={[0.14, 0.14, 0.7, 0]} c={IRON} r={[Math.PI / 2, 0, 0]} seg={10} />
    {[[-0.7, 0.45], [0.7, 0.45], [-0.7, -0.45], [0.7, -0.45]].map(([dx, dz], i) => (
      <Cyl key={i} p={[dx, 0.22, dz]} s={[0.22, 0.22, 0.1, 0]} c={IRON} r={[Math.PI / 2, 0, 0]} seg={10} />
    ))}
  </group>
);

/** Parit Jerman (S6): galian gelap + karung pasir + papan. */
const Trench = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.15, 0]} s={[7.0, 0.3, 2.2]} c="#14101c" />
    <B p={[0, 0.45, 1.1]} s={[7.0, 0.3, 0.5]} c="#3a2c22" />
    <B p={[0, 0.45, -1.1]} s={[7.0, 0.3, 0.5]} c="#3a2c22" />
    {[-3, -2, -1, 0, 1, 2, 3].map((dx, i) => (
      <Sph key={i} p={[dx, 0.65, 1.15]} s={[0.5, 0.28, 0.35]} c="#8a7a52" />
    ))}
    {[-2.5, 0.5, 2.5].map((dx, i) => (
      <B key={`p-${i}`} p={[dx, 0.4, -1.15]} s={[1.0, 0.25, 0.3]} c="#5a4a30" />
    ))}
  </group>
);

/** Bunker Jerman (S1, S5): beton gelap + celah intip. */
const Bunker = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.8, 0]} s={[2.6, 1.6, 1.8]} c="#4a463c" />
    <B p={[0, 1.7, 0]} s={[2.2, 0.3, 1.5]} c="#3a3a34" />
    <B p={[0, 1.0, 0.92]} s={[1.2, 0.25, 0.06]} c="#14101c" />
    <B p={[-0.7, 0.5, 0.92]} s={[0.5, 0.9, 0.06]} c="#2a2a24" />
  </group>
);

/** Papan penghitung misi (S6): papan gelap + goresan kapur putih
 *  (8-18 misi semalam). Angka besar tampil lewat BeatWord 2D. */
const TallyBoard = ({ x, z, local, s = 1 }: { x: number; z: number; local: number; s?: number }) => {
  const shown = Math.min(Math.floor(local / 8) + 1, 18);
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[-1.0, 1.1, 0]} s={[0.07, 0.07, 2.2, 0]} c="#4a3220" seg={8} />
      <Cyl p={[1.0, 1.1, 0]} s={[0.07, 0.07, 2.2, 0]} c="#4a3220" seg={8} />
      <B p={[0, 1.5, 0]} s={[2.6, 1.6, 0.1]} c="#1a1a18" />
      {Array.from({ length: shown }, (_, i) => {
        const gx = -1.05 + (i % 6) * 0.42;
        const gy = 1.95 - Math.floor(i / 6) * 0.45;
        return (
          <B key={i} p={[gx, gy, 0.06]} s={[0.05, 0.3, 0.02]} c="#f5f2ea" r={[0, 0, (i % 2 === 0 ? 0.15 : -0.15)]} />
        );
      })}
    </group>
  );
};

/** Papan medali (S7): papan + 3 bintang emas Hero of the Soviet Union
 *  + pita merah. Angka 23,000 tampil lewat BeatWord 2D. */
const MedalBoard = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 1.4, 0]} s={[3.2, 2.0, 0.12]} c="#2a2a22" />
    {[-1.0, 0, 1.0].map((dx, i) => (
      <group key={i} position={[dx, 1.6, 0.08]}>
        <B p={[0, -0.35, 0]} s={[0.3, 0.5, 0.03]} c="#c23a12" />
        <Sph p={[0, 0.15, 0]} s={[0.3, 0.3, 0.06]} c="#f2c94a" />
        <B p={[0, 0.15, 0.05]} s={[0.1, 0.1, 0.02]} c="#c23a12" />
      </group>
    ))}
  </group>
);

/** Bentuk salib pattée (lengan MELEBAR ke ujung, seperti Iron Cross
 *  asli): 12 titik, pusat di origin, lengan sepanjang L, setengah
 *  lebar ujung T, setengah lebar pinggang W. */
const crossShape = (scale: number): THREE.Shape => {
  const s = new THREE.Shape();
  const L = 1.1 * scale;
  const T = 0.55 * scale;
  const W = 0.28 * scale;
  s.moveTo(-T, L);
  s.lineTo(T, L);
  s.lineTo(W, W);
  s.lineTo(L, T);
  s.lineTo(L, -T);
  s.lineTo(W, -W);
  s.lineTo(T, -L);
  s.lineTo(-T, -L);
  s.lineTo(-W, -W);
  s.lineTo(-L, -T);
  s.lineTo(-L, T);
  s.lineTo(-W, W);
  s.closePath();
  return s;
};

/** Iron Cross (S8): salib pattée HITAM dengan pinggiran PERAK +
 *  cincin gantung + pita bergaris hitam-putih-merah-putih-hitam.
 *  Dibangun dari bentuk extrude supaya lengan salib melebar ke ujung
 *  seperti medali aslinya. Versi lama (dua kotak abu-abu bersilangan
 *  + kotak merah di atas) terbaca sebagai nisan/tanda plus dan pitanya
 *  seperti cerobong — bill 29 Nov 00:06 bertanya "ini apaan". */
const IronCross = ({ x, y, z, local, s = 1 }: { x: number; y: number; z: number; local: number; s?: number }) => {
  const gleam = 0.75 + Math.sin(local * 0.08) * 0.1;
  const border = useMemo(() => crossShape(1.12), []);
  const cross = useMemo(() => crossShape(1), []);
  return (
    <group position={[x, y, z]} scale={[s, s, s]}>
      {/* pinggiran perak: bentuk sama, sedikit lebih besar, di belakang
          salib hitam supaya tepi perak mengintip di sekeliling salib */}
      <mesh position={[0, 0, -0.04]} material={lam("#d8d8de", null, { transparent: true, opacity: gleam })}>
        <extrudeGeometry args={[border, { depth: 0.06, bevelEnabled: false }]} />
      </mesh>
      {/* salib hitam — #26262e (bukan hitam pekat) supaya isi salib
          tetap terbaca di latar malam, bukan lubang hitam */}
      <mesh position={[0, 0, 0]} material={lam("#26262e")}>
        <extrudeGeometry args={[cross, { depth: 0.12, bevelEnabled: false }]} />
      </mesh>
      {/* cincin gantung perak di ujung lengan atas */}
      <mesh position={[0, 1.28, 0.06]} material={lam("#d8d8de")}>
        <torusGeometry args={[0.12, 0.045, 8, 20]} />
      </mesh>
      {/* pita bergaris (kiri ke kanan: hitam-putih-merah-putih-hitam,
          pita Iron Cross 1939), menggantung dari cincin ke atas */}
      {[
        { dx: -0.12, w: 0.06, c: "#14141a" },
        { dx: -0.065, w: 0.05, c: "#f5f2ea" },
        { dx: 0, w: 0.08, c: "#c23a12" },
        { dx: 0.065, w: 0.05, c: "#f5f2ea" },
        { dx: 0.12, w: 0.06, c: "#14141a" },
      ].map(({ dx, w, c }, i) => (
        <B key={i} p={[dx, 1.62, 0]} s={[w, 0.55, 0.04]} c={c} />
      ))}
    </group>
  );
};

/* ------------------------------------------------------------------ */
/* Konfigurasi per adegan — indigo malam #0E1A2E vs amber #F2A93B      */
/* (palet komplementer konsisten, aturan @tauugaksih). S2 senja di     */
/* lapangan terbang; S9 matahari terbenam hangat (payoff twist).       */
/* ------------------------------------------------------------------ */

const CFGS: Cfg[] = [
  // S1 hook malam: prajurit Jerman menengadah, bulan pucat, Po-2 jauh
  { skyTop: "#0e1a2e", skyHor: "#2a3a5a", fog: "#1a2a44", groundTex: () => grassTex("#3a4a2e", "#2a3a20"), groundColor: "#4a5a38", sunPos: [8, 15, -55], sunR: 2.6, sunColor: "#e8e8d0", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#8aa0c0", dirPos: [-8, 12, 6], dirInt: 1.4, amb: 0.8, fogNear: 24, fogFar: 85 },
  // S2 lapangan terbang senja: lentera amber, Po-2 parkir (kamera lebih
  // rendah supaya sayap terlihat dari samping, bukan dari atas)
  { skyTop: "#1a2440", skyHor: "#4a3a5a", fog: "#2a3048", groundTex: dirtTex, groundColor: "#5a4a34", sunPos: [8, 7, -55], sunR: 2.8, sunColor: "#e8e8d0", camPos: [0, 2.3, 15], camLook: [0, 1.0, -5], fov: 46, dirColor: "#c9a06a", dirPos: [8, 10, 6], dirInt: 1.5, amb: 0.85, fogNear: 26, fogFar: 90 },
  // S3 close-up Po-2: kamera DI ATAS sayap (y 2.7) + sedikit dari
  // samping (x 2.5) supaya permukaan ATAS sayap terbaca (bukan edge-on
  // seperti pelat datar) dan hidung/baling-baling masuk dari sudut 3/4
  // — kamera lama setinggi sayap (y 2.0, x 0) membuat sayap terbaca
  // seperti papan dan pesawat seperti peron kayu (bill 29 Nov 00:40
  // "ini pesawat?" di f450). Iterasi ke-2: kamera diturunkan dari
  // y 3.4 ke 2.7 dan dijauhkan ke z 12.5 supaya garis pandang ke
  // baling-baling tidak tertutup ujung sayap dekat; bulan digeser ke
  // [4, 16] supaya tidak terpotong tepi kanan atas (kamera x 2.5
  // menggeser bulan ke kanan frame). Cahaya dari sisi kamera supaya
  // sisi pesawat yang terlihat kena cahaya; tanah diterangkan
  { skyTop: "#0e1a2e", skyHor: "#2a3a5a", fog: "#1a2a44", groundTex: dirtTex, groundColor: "#6a5a40", sunPos: [4, 16, -55], sunR: 2.4, sunColor: "#e8e8d0", camPos: [2.5, 2.7, 12.5], camLook: [0, 0.9, -4], fov: 46, dirColor: "#8aa0c0", dirPos: [6, 10, 8], dirInt: 2.0, amb: 1.1, fogNear: 22, fogFar: 80 },
  // S4 meluncur senyap: langit malam gelap, ladang di bawah, bulan
  { skyTop: "#0a1424", skyHor: "#22304a", fog: "#16223a", groundTex: () => grassTex("#2e3a24", "#22301c"), groundColor: "#3e4a30", sunPos: [8, 15, -55], sunR: 2.6, sunColor: "#e8e8d0", camPos: [0, 3.4, 15], camLook: [0, 2.5, -6], fov: 46, dirColor: "#8aa0c0", dirPos: [8, 12, 6], dirInt: 1.2, amb: 0.85, fogNear: 24, fogFar: 85 },
  // S5 kamp Jerman diserang: lampu sorot menyapu, api unggun, bom jatuh
  { skyTop: "#0e1a2e", skyHor: "#2a3a5a", fog: "#1a2a44", groundTex: () => grassTex("#3a4a2e", "#2a3a20"), groundColor: "#4a5a38", sunPos: [-8, 15, -55], sunR: 2.4, sunColor: "#e8e8d0", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#8aa0c0", dirPos: [-8, 12, 6], dirInt: 1.4, amb: 0.95, fogNear: 24, fogFar: 85 },
  // S6 parit, prajurit terjaga: malam, papan penghitung misi, bulan
  { skyTop: "#0e1a2e", skyHor: "#2a3a5a", fog: "#1a2a44", groundTex: () => grassTex("#3a4a2e", "#2a3a20"), groundColor: "#4a5a38", sunPos: [8, 14, -55], sunR: 2.6, sunColor: "#e8e8d0", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#8aa0c0", dirPos: [8, 12, 6], dirInt: 1.25, amb: 0.85, fogNear: 24, fogFar: 85 },
  // S7 di balik peta: lapangan terbang malam + papan medali. CAHAYA
  // DINAIKKAN (amb 0.75 -> 1.0, dirInt 1.1 -> 1.7, dirPos lebih frontal
  // [3,12,10]) supaya badan Po-2 parkir tidak tenggelam dalam gelap —
  // bill 28 Nov 23:58: penonton tidak tahu itu pesawat.
  { skyTop: "#1a2440", skyHor: "#4a3a5a", fog: "#2a3048", groundTex: dirtTex, groundColor: "#5a4a34", sunPos: [-8, 10, -55], sunR: 2.6, sunColor: "#e8e8d0", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#c9a06a", dirPos: [3, 12, 10], dirInt: 1.7, amb: 1.0, fogNear: 26, fogFar: 90 },
  // S8 Iron Cross close-up: latar gelap, sorot dingin. Cahaya
  // DITERANGKAN (amb 0.75 -> 0.9, dirInt 1.2 -> 1.6) supaya salib
  // hitam dengan pinggiran perak terbaca kontras di latar malam —
  // versi lama terlalu gelap dan tidak terbaca sebagai medali
  // (bill 29 Nov 00:06). 29 Nov: bulan digeser ke [-12, 16.5] supaya
  // tidak menempel huruf I di kata IRON CROSS (geser pertama ke
  // [-11, 14.5] masih menyentuh ujung bawah bulan ke huruf I); warna
  // bulan disamakan putih #e8e8d0 dengan semua adegan malam lain
  // (S2/S7 tadinya kuning #f2a93b); amb 0.9 -> 1.0 + isi tanah supaya
  // paruh bawah tidak kosong gelap.
  { skyTop: "#14141c", skyHor: "#2a2a34", fog: "#1a1a22", groundTex: () => grassTex("#3a3a32", "#2a2a26"), groundColor: "#3a3a32", sunPos: [-12, 16.5, -55], sunR: 2.0, sunColor: "#e8e8d0", camPos: [0, 2.6, 11], camLook: [0, 1.6, -3], fov: 46, dirColor: "#cfe3f2", dirPos: [-4, 10, 8], dirInt: 1.6, amb: 1.0, fogNear: 22, fogFar: 80 },
  // S9 matahari terbenam hangat amber — twist penutup (payoff)
  { skyTop: "#7a3a1a", skyHor: "#f2a93b", fog: "#c98a5a", groundTex: () => grassTex("#6a5a34", "#4a3a26"), groundColor: "#6a5a34", sunPos: [6, 3, -55], sunR: 4.0, sunColor: "#f2a93b", camPos: [0, 3.2, 14], camLook: [0, 1.0, -6], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 8, 6], dirInt: 1.5, amb: 0.65, fogNear: 28, fogFar: 95 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan. Foreground framing (aturan @tauugaksih): semak   */
/* dan pohon di tepi frame. Motif yang diulang: Po-2 (S1, S2, S3,     */
/* S4, S5, S9). Paruh bawah frame tidak boleh kosong (bug Beer Flood  */
/* #7): tiap adegan malam punya api/lentera/parit di tanah.            */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Po-2 jauh di langit bergerak pelan kiri ke kanan (siluet gelap);
  // cincin whoosh mengembang di langit. Jalur DITURUNKAN (y 6.4) supaya
  // pesawat tidak kepotong tepi atas frame dan tidak menabrak label pil
  // "1942-1945, Eastern Front" di f30/f100, tapi tetap di atas kata
  // kunci NIGHT WITCHES.
  const px = -4.2 + local * 0.04;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Stars />
      <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
      <Cloud x={7} y={13} z={-38} s={0.9} local={local} phase={2} />
      <Hills colors={["#1e2a1e", "#182418", "#121c12"]} z1={-34} trees />
      <Ground cfg={cfg} />
      <Po2Plane x={px} z={-14} y={6.4} local={local} s={0.55} engine={0} bank={0.08} />
      <WhooshRings x={px + 1} y={6.4} z={-13} local={local} />
      {/* kamp Jerman di bawah: parit + bunker + api unggun */}
      <Trench x={0} z={-6} s={1.0} />
      <Bunker x={-4.5} z={-9} s={0.9} />
      <Campfire x={3.2} z={-4} local={local} s={1.0} />
      <Searchlight x={4.5} z={-8} local={local} s={0.8} />
      <Foreground local={local} tone="dark" />
    </group>
  );
};

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Hills colors={["#2a3040", "#222838", "#1a2030"]} z1={-34} trees />
    <Ground cfg={cfg} />
    {/* Lapangan terbang malam (fig3): Po-2 parkir di tengah, tenda,
        drum, windsock, meja peta + lentera, bendera merah, troli bom.
        Pesawat digeser sedikit ke kiri (x -1.0) + yaw 0.5 supaya hidung
        dan baling-baling terlihat di celah antara dua pilot, tanpa
        ujung sayap/ekor terpotong tepi kiri frame. */}
    <Po2Plane x={-1.0} z={-4.0} y={0} local={local} s={1.15} engine={0} yaw={0.5} />
    <Tent x={-5.5} z={-8} local={local} s={1.0} />
    <Tent x={5.5} z={-9} local={local} s={0.9} />
    <FuelDrum x={-3.5} z={-1.5} s={1.0} />
    <FuelDrum x={-2.6} z={-1.2} s={0.9} />
    <Windsock x={6.5} z={-3} local={local} s={1.0} />
    <MapTable x={-4.5} z={-2} local={local} s={1.0} />
    <RedFlag x={3.5} z={-7} local={local} s={1.0} />
    <BombTrolley x={3.0} z={-1} s={1.0} />
    <Lantern x={-1.5} z={2.5} y={0} local={local} s={1.0} />
    <Lantern x={2.5} z={2.5} y={0} local={local} s={1.0} />
    <Foreground local={local} tone="dark" />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Close-up Po-2 kayu: baling-baling berputar pelan (mesin idle),
  // 2 bom di bawah sayap terbaca jelas. Kamera rendah setinggi pesawat
  // (lihat CFGS[2]) — Foreground lama TIDAK dipakai di sini karena
  // semaknya ada di belakang kamera baru (z 8.6 > z kamera 9.5 sudah
  // tidak relevan; diganti rumput foreground di depan pesawat).
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Stars />
      <Ground cfg={cfg} />
      {/* landasan tanah terang di bawah pesawat */}
      <B p={[0, 0.03, -4]} s={[7.0, 0.06, 3.4]} c="#7a6a4a" />
      {/* yaw 0.85 + lit: tampilan 3/4 sejati (hidung + baling-baling
          menghadap kamera, permukaan atas sayap terlihat) dan badan
          kayu TERANG melawan langit malam — mode lit yang sama seperti
          S7. Yaw lama 0.55 + badan gelap membuat pesawat terbaca
          seperti peron kayu (bill 29 Nov 00:40). */}
      <Po2Plane x={0} z={-4} y={0} local={local} s={1.0} engine={1} yaw={0.85} lit />
      {/* peralatan lapangan terbang di belakang pesawat (di koridor
          pandang kamera; troli bom TIDAK dipakai di sini supaya tidak
          menabrak baling-baling di tepi kanan frame) */}
      <FuelDrum x={-3.6} z={-7} s={1.0} />
      <FuelDrum x={-2.8} z={-6.6} s={0.9} />
      <FuelDrum x={2.5} z={-8.5} s={0.9} />
      <Lantern x={-3.2} z={-8} y={0} local={local} s={1.1} />
      <Lantern x={2.0} z={-8.5} y={0} local={local} s={1.1} />
      {/* rumput foreground di depan pesawat supaya paruh bawah tidak kosong */}
      {[[-1.0, 3.0], [0.8, 3.5], [-0.3, 2.0], [1.3, 2.2], [-1.6, 1.2], [0.2, 1.0]].map(([x, z], i) => (
        <Cone key={i} p={[x, 0.3, z]} s={[0.35, 0.6, 0]} c="#2a3a2a" seg={6} />
      ))}
    </group>
  );
};

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // MELUNCUR SENYAP (beat kunci): Po-2 melintas kiri ke kanan di atas
  // ladang gelap, MESIN MATI (engine=0: baling-baling diam, tanpa blur).
  // Jalur lurus ease-in-out, satu keyframe turun di tengah (dip 0.4),
  // tanpa bobbing. Bulan pucat + bintang.
  // 29 Nov (bill): pesawat lama terlalu kecil (s 0.8, z -10) dan langit
  // kosong — pesawat diperbesar (s 1.05, z -9), ditambah Po-2 kedua jauh
  // di langit, awan kedua, dan bintang ekstra; tanah diisi pagar +
  // jerami + rumput + lentera supaya paruh bawah tidak kosong gelap.
  const t = Math.min(Math.max(local / 150, 0), 1);
  const ease = t * t * (3 - 2 * t);
  const px = -9 + ease * 18;
  const py = 7.2 - Math.sin(ease * Math.PI) * 0.4;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Stars extra />
      <Cloud x={-6} y={12} z={-34} s={0.9} local={local} phase={1} />
      <Cloud x={6} y={13} z={-36} s={0.8} local={local} phase={3} />
      <Hills colors={["#141c14", "#101810", "#0c140c"]} z1={-34} trees={false} />
      <Ground cfg={cfg} />
      <Po2Plane x={px} z={-9} y={py} local={local} s={1.05} engine={0} bank={0.05} />
      {/* Po-2 kedua jauh di langit (siluet kecil, arah berlawanan) —
          di sisi KIRI supaya tidak menempel bulan di kanan */}
      <Po2Plane x={-6 + local * 0.03} z={-22} y={10.5} local={local} s={0.35} engine={0} bank={-0.05} />
      {/* ladang gelap di bawah: pagar + tumpukan jerami + rumput + lentera
          supaya paruh bawah tidak kosong (prop di ujung: x dijaga di
          dalam frame, z dekat kamera mempersempit lebar pandang) */}
      <B p={[-3.5, 0.4, -2]} s={[3.0, 0.8, 0.3]} c="#3a2c1c" />
      <B p={[3.5, 0.4, -3]} s={[3.0, 0.8, 0.3]} c="#3a2c1c" />
      {[-3.5, -2.5, -1.5, 0, 1.5, 2.5, 3.5].map((x, i) => (
        <B key={i} p={[x, 0.5, -0.5]} s={[0.12, 1.0, 0.12]} c="#2a2016" />
      ))}
      <B p={[0, 0.85, -0.5]} s={[7.5, 0.1, 0.1]} c="#2a2016" />
      <Sph p={[-2.5, 0.35, 1]} s={[0.7, 0.45, 0.6]} c="#5a4a2a" />
      <Sph p={[2.5, 0.35, 0.5]} s={[0.6, 0.4, 0.55]} c="#5a4a2a" />
      <Sph p={[-3.5, 0.3, 2]} s={[0.6, 0.4, 0.55]} c="#5a4a2a" />
      <Sph p={[3.5, 0.3, 2.5]} s={[0.55, 0.38, 0.5]} c="#5a4a2a" />
      {[[-3, 2.5], [-1.5, 3], [1, 2.2], [3, 3], [3.8, 1.8]].map(([x, z], i) => (
        <Cone key={i} p={[x, 0.3, z]} s={[0.3, 0.6, 0]} c="#2a3a2a" seg={6} />
      ))}
      <Lantern x={-2.5} z={1.5} local={local} s={1.0} />
      <Foreground local={local} tone="dark" />
    </group>
  );
};

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Whoosh + bom jatuh ke kamp Jerman: Po-2 di atas kamp (mesin mati),
  // 2 bom jatuh ease-in (mulai local 60), lampu sorot menyapu langit,
  // kilau ledakan amber di tanah saat bom mendarat (local >= 130).
  const drop = Math.min(Math.max((local - 60) / 70, 0), 1);
  const flash = local >= 130 ? Math.max(0, 1 - (local - 130) / 15) : 0;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Stars />
      <Cloud x={-8} y={12} z={-34} s={0.9} local={local} phase={1} />
      <Hills colors={["#1e2a1e", "#182418", "#121c12"]} z1={-34} trees />
      <Ground cfg={cfg} />
      {/* Po-2 diturunkan ke y 6.5 supaya tidak menabrak label pil di f900 */}
      <Po2Plane x={0} z={-12} y={6.5} local={local} s={0.7} engine={0} bank={0.06} />
      <WhooshRings x={0} y={6.5} z={-11} local={local} />
      <FallingBomb x={-0.8} y0={5.5} z={-10} drop={drop} s={1.0} />
      <FallingBomb x={0.8} y0={5.5} z={-10} drop={drop * 0.9} s={1.0} />
      <Searchlight x={4.5} z={-8} local={local} s={0.9} />
      <Trench x={-1} z={-6} s={1.0} />
      <Bunker x={-5} z={-9} s={0.9} />
      <Campfire x={3.2} z={-4} local={local} s={1.0} />
      {/* isi paruh bawah: peti + lentera + rumput supaya tanah kamp tidak
          kosong gelap (bill 29 Nov — f900) */}
      <B p={[-3.8, 0.35, -1.5]} s={[1.1, 0.7, 0.9]} c="#4a3a22" />
      <B p={[-3.7, 0.9, -1.5]} s={[0.8, 0.5, 0.7]} c="#5a4a30" />
      <B p={[2.2, 0.3, 1.5]} s={[1.0, 0.6, 0.8]} c="#4a3a22" />
      <Lantern x={-2} z={1} local={local} s={1.0} />
      {[-4.5, -3.5, -2.5, 3.8, 4.8].map((x, i) => (
        <Cone key={i} p={[x, 0.3, 2.2]} s={[0.3, 0.6, 0]} c="#2a3a2a" seg={6} />
      ))}
      {/* kilau ledakan: cakram amber memudar di tanah kamp */}
      {flash > 0 && (
        <Disc p={[0, 0.1, -5]} s={1.8} c="#f2a93b" op={0.5 * flash} r={[-Math.PI / 2, 0, 0]} />
      )}
      {flash > 0 && (
        <Sph p={[0, 0.6, -5]} s={[0.6 * flash, 0.8 * flash, 0.6 * flash]} c="#e85d1a" op={0.7 * flash} />
      )}
      <Foreground local={local} tone="dark" />
    </group>
  );
};

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Cloud x={-8} y={12} z={-34} s={0.9} local={local} phase={0} />
    <Hills colors={["#1e2a1e", "#182418", "#121c12"]} z1={-34} trees />
    <Ground cfg={cfg} />
    {/* Prajurit Jerman terjaga di parit (2D overlay): papan penghitung
        misi di belakang parit, lampu sorot jauh menyapu, api unggun. */}
    <Trench x={0} z={-5} s={1.1} />
    <TallyBoard x={-2.5} z={-7} local={local} s={1.0} />
    <Searchlight x={4.5} z={-10} local={local} s={0.8} />
    <Campfire x={3.5} z={-2.5} local={local} s={0.9} />
    <Bunker x={-5} z={-10} s={0.85} />
    {/* isi paruh bawah: peti + karung pasir + pagar + rumput + lentera
        supaya tanah parit tidak kosong gelap (bill 29 Nov — f1000) */}
    <B p={[3.8, 0.35, -1]} s={[1.1, 0.7, 0.9]} c="#4a3a22" />
    <B p={[3.9, 0.9, -1]} s={[0.8, 0.5, 0.7]} c="#5a4a30" />
    {[-4.5, -4, -3.5].map((dx, i) => (
      <Sph key={i} p={[dx, 0.28, -0.5]} s={[0.5, 0.28, 0.35]} c="#8a7a52" />
    ))}
    {[-2.5, -1, 0.5, 2].map((x, i) => (
      <B key={i} p={[x, 0.5, 1.5]} s={[0.12, 1.0, 0.12]} c="#2a2016" />
    ))}
    <B p={[-0.25, 0.85, 1.5]} s={[4.9, 0.1, 0.1]} c="#2a2016" />
    <Lantern x={-2} z={1} local={local} s={1.0} />
    {[[-4.8, 2.5], [-0.5, 3], [2.5, 2.2], [4.8, 2.8]].map(([x, z], i) => (
      <Cone key={i} p={[x, 0.3, z]} s={[0.3, 0.6, 0]} c="#2a3a2a" seg={6} />
    ))}
    <Foreground local={local} tone="dark" />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    {/* Di balik peta Front Timur (DOM overlay): papan medali + Po-2
        parkir + lentera, supaya dunia di belakang peta tetap hidup.
        Pesawat digeser ke dalam (x ±3.2 -> ±2.5 -> ±2.2, yaw ±0.3 ->
        ±0.25) supaya hidung/ekor/baling-baling tidak terpotong tepi
        frame: di ±2.5 baling-baling kanan masih ~7px dari tepi kanan
        dan sirip ekor kiri terpotong tepi kiri; di ±2.2 ujung
        stabilisator kiri masih menempel tepi kiri (x ~0); di ±2.0
        keduanya punya jarak aman ~20-60px. Dipakai mode `lit` + 2
        pointLight amber di atas tiap pesawat supaya badan kayu terbaca
        jelas sebagai biplan (bill 28 Nov 23:58). */}
    {/* 29 Nov (bill): pesawat digeser ke x ±1.8, z -7 (dari ±2.0, z -5)
        supaya ujung ekor tidak menyelinap di luar panel peta di f1220;
        papan medali ikut mundur ke z -8 supaya pesawat tetap 1 unit
        DI DEPAN papan (seperti tampilan f1150 yang sudah disetujui) —
        sayap, badan, bintang merah, dan awak tetap terlihat penuh. */}
    <MedalBoard x={0} z={-8} s={1.1} />
    <Po2Plane x={-1.8} z={-7} y={0} local={local} s={0.8} engine={0} yaw={0.25} lit />
    <Po2Plane x={1.8} z={-7} y={0} local={local} s={0.8} engine={0} yaw={-0.25} lit />
    {/* sorot lentera hangat tepat di atas tiap pesawat */}
    <pointLight position={[-1.8, 3.0, -2.5]} color="#f2a93b" intensity={35} distance={16} decay={2} />
    <pointLight position={[1.8, 3.0, -2.5]} color="#f2a93b" intensity={35} distance={16} decay={2} />
    <Lantern x={-2} z={2.5} y={0} local={local} s={1.0} />
    <Lantern x={2} z={2.5} y={0} local={local} s={1.0} />
    <Foreground local={local} tone="dark" />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    {/* Iron Cross di tengah (close-up), lampu sorot menyapu di
        belakang, bunker + api unggun di tanah. Sorot putih dingin
        tepat di depan medali supaya pinggiran peraknya berkilau dan
        salib hitam kontras dengan latar malam. */}
    <IronCross x={0} y={1.2} z={-6} local={local} s={1.4} />
    <pointLight position={[0, 2.5, -2]} color="#e8ecf2" intensity={30} distance={14} decay={2} />
    <Searchlight x={-4.5} z={-8} local={local} s={0.9} />
    <Bunker x={4.5} z={-9} s={0.9} />
    <Campfire x={-3.5} z={-2} local={local} s={0.9} />
    {/* isi paruh bawah: peti + karung pasir + rumput supaya tanah S8
        tidak kosong gelap (bill 29 Nov — f1400); tengah dibiarkan
        kosong supaya Iron Cross tetap dominan */}
    <B p={[4.2, 0.35, -1.5]} s={[1.1, 0.7, 0.9]} c="#4a3a22" />
    <B p={[4.3, 0.9, -1.5]} s={[0.8, 0.5, 0.7]} c="#5a4a30" />
    {[-5, -4.5, -4].map((dx, i) => (
      <Sph key={i} p={[dx, 0.28, 0.5]} s={[0.5, 0.28, 0.35]} c="#8a7a52" />
    ))}
    {[[-3, 2], [-1, 2.5], [1.5, 2], [3.5, 2.5]].map(([x, z], i) => (
      <Cone key={i} p={[x, 0.3, z]} s={[0.3, 0.6, 0]} c="#2a3a2a" seg={6} />
    ))}
    <Foreground local={local} tone="dark" />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Matahari terbenam hangat: Po-2 siluet terbang ke matahari (motif
  // penutup, sama seperti hook S1), lapangan + api unggun.
  const t = Math.min(Math.max(local / 200, 0), 1);
  const px = -8 + t * 12;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Cloud x={-8} y={11} z={-34} s={1} local={local} phase={1} />
      <Hills colors={["#5a3a22", "#4a2e1c", "#3a2416"]} z1={-34} trees />
      <Ground cfg={cfg} />
      <Po2Plane x={px} z={-14} y={7} local={local} s={0.6} engine={1} bank={0.06} />
      <Tent x={-5} z={-8} local={local} s={0.9} />
      <FuelDrum x={-3} z={-2} s={1.0} />
      {/* Api unggun S9: versi big (lapisan api menonjol), diperbesar
          s 1.3 dan digeser ke dalam (x 3.5 -> 2.8, z -2 -> -1) supaya
          terbaca api dari jauh dan tidak menempel tepi kanan; sorot
          amber di atasnya supaya tanah di sekitar api ikut terang. */}
      <Campfire x={2.8} z={-1} local={local} s={1.3} big />
      <pointLight position={[2.8, 1.5, 0]} color="#f2a93b" intensity={20} distance={10} decay={2} />
      {/* Bendera merah digeser ke dalam (x 4.5 -> 3.2) supaya bendera
          utuh di dalam frame; di x 4.5 bendera terpotong tepi kanan
          di f1600/f1750. */}
      <RedFlag x={3.2} z={-6} local={local} s={1.0} />
      <Foreground local={local} tone="sand" />
    </group>
  );
};

const WORLDS: React.FC<{ local: number; cfg: Cfg }>[] = [
  Scene1World, Scene2World, Scene3World, Scene4World, Scene5World,
  Scene6World, Scene7World, Scene8World, Scene9World,
];

/* Inner: kamera + cahaya per adegan. KAMERA LOCKED-OFF (aturan kamera
 * bill 28 Nov): posisi kamera TETAP cfg.camPos, tidak ada drift,
 * tidak ada dolly. Warmup delayRender ala v14 supaya still tidak blank. */
/* ------------------------------------------------------------------ */

const Inner: React.FC<{ scene: number; local: number }> = ({ scene, local }) => {
  const { camera, advance } = useThree();
  const cfg = CFGS[scene];
  const World = WORLDS[scene];
  const [warmHandle] = useState(() => delayRender("nightwitches3d warmup"));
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

/** Dunia 3D untuk satu adegan. Dipakai Video24 di bawah overlay karakter. */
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
