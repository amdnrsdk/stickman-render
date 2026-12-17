// world3d.tsx — DUNIA 3D Battle of Adwa (Video25, History Rush #16).
// Pola dari v24/world3d.tsx: ThreeCanvas Remotion + three.js,
// kamera LOCKED-OFF per adegan (aturan kamera bill 28 Nov — tidak ada
// drift kamera 3D sama sekali; satu-satunya gerakan kamera adalah
// 2 push-in di wrapper 2D Video25.tsx).
// Semua prop dibangun dari kode (box/cone/cylinder/sphere + tekstur
// canvas prosedural). TIDAK ADA prop GLB Kenney (folder public/bridge/
// tidak ada). Karakter 2D bean-head tetap overlay DOM di depan
// canvas ini (lihat Video25.tsx); titik pijakan karakter ada di z = 0.
// Lokasi: dataran tinggi Adwa, Tigray, Etiopia 1896.
// Palet komplementer KONSISTEN: emas dataran tinggi #F2A93B lawan hijau
// dalam #1E5A3A. Motif yang diulang: Menelik berkuda (S1 di bukit, S3
// di depan pasukan — kuda 3D, S5 di punggung bukit, S9 siluet ke
// matahari). Kepribadian gerak PREMIUM (Tahap 7): ease-out cubic,
// tanpa bounce, khidmat.
// Acuan anatomy: fig1 senapan modern (60 bagian), fig2 meriam gunung
// (52 bagian), fig3 medan perang Adwa (53 bagian). Acuan Hairline:
// adwa-rifle.js (bagian senapan terangkat + menyala saat dipilih).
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
  canvasTex(`grass25-${base}-${speck}`, 256, 256, (g) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 256, 256);
    const r = rng(25);
    for (let i = 0; i < 1400; i++) {
      g.fillStyle = speck;
      g.globalAlpha = 0.25 + r() * 0.5;
      g.fillRect(r() * 256, r() * 256, 3, 2);
    }
    g.globalAlpha = 1;
  });

const dirtTex = () =>
  canvasTex("dirt25", 256, 256, (g) => {
    g.fillStyle = "#7a5a34";
    g.fillRect(0, 0, 256, 256);
    const r = rng(45);
    for (let i = 0; i < 1100; i++) {
      const v = 110 + Math.floor(r() * 60);
      g.fillStyle = `rgb(${v},${v - 20},${v - 55})`;
      g.fillRect(r() * 256, r() * 256, 2, 2);
    }
  });

const skyTex = (top: string, hor: string) =>
  canvasTex(`sky25-${top}-${hor}`, 16, 256, (g) => {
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

/** Teks dokumen traktat: panel krem + kata besar + garis tulisan.
 *  Dipakai meja traktat S2 (MUST lawan COULD) dan papan 70% S7. */
const docTex = (word: string, color: string) =>
  canvasTex(`doc25-${word}-${color}`, 256, 256, (g) => {
    g.fillStyle = "#f5f2ea";
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "#8a7a5a";
    g.lineWidth = 4;
    g.strokeRect(10, 10, 236, 236);
    g.fillStyle = color;
    g.font = "900 64px Poppins, Arial, sans-serif";
    g.textAlign = "center";
    g.fillText(word, 128, 110);
    g.fillStyle = "#5a4a30";
    g.globalAlpha = 0.7;
    for (let i = 0; i < 5; i++) {
      g.fillRect(40, 140 + i * 20, 176 - (i % 2) * 30, 4);
    }
    g.globalAlpha = 1;
    // stempel merah bundar
    g.strokeStyle = "#c23a12";
    g.lineWidth = 6;
    g.beginPath();
    g.arc(196, 196, 28, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = "#c23a12";
    g.font = "900 20px Poppins, Arial, sans-serif";
    g.fillText("★", 196, 203);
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

/* ------------------------------------------------------------------ */
/* Potongan bersama: langit, matahari, bintang, awan, bukit, tanah,   */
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
  let m = lamCache.get("cloud25");
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color: "#c9b896", emissive: "#5a4a30", emissiveIntensity: 0.4 });
    lamCache.set("cloud25", m);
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

/** Bukit dataran tinggi Adwa: tiga punggung membulat + akasia di atasnya. */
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

/** Foreground framing (aturan @tauugaksih): batu + akasia kecil +
 *  semak di tepi bawah frame supaya paruh bawah tidak kosong. */
const Foreground = ({ local, tone = "sand" }: { local: number; tone?: "dark" | "green" | "sand" }) => (
  <group>
    <Sph p={[-1.7, 0.18, 8.6]} s={[0.6, 0.32, 0.45]} c={tone === "dark" ? "#2a241c" : tone === "sand" ? "#8a7a52" : "#3a4a2a"} />
    <Sph p={[1.7, 0.2, 8.4]} s={[0.65, 0.35, 0.45]} c={tone === "dark" ? "#2a241c" : tone === "sand" ? "#8a7a52" : "#3a4a2a"} />
    {[-1.4, 1.3, -0.4].map((x, i) => (
      <group key={i} position={[x, 0, 8.6]} rotation={[0, 0, Math.sin(local * 0.07 + i) * 0.05]}>
        <Cone p={[0, 0.35, 0]} s={[0.28, 0.7, 0]} c={tone === "dark" ? "#2a3a2a" : "#3e5a2e"} seg={6} />
        <Cone p={[0.3, 0.3, 0.1]} s={[0.22, 0.55, 0]} c={tone === "dark" ? "#2a3a2a" : "#4e7a3a"} seg={6} />
        <Cone p={[-0.3, 0.3, -0.1]} s={[0.22, 0.55, 0]} c={tone === "dark" ? "#2a3a2a" : "#4e7a3a"} seg={6} />
      </group>
    ))}
  </group>
);

/** Detail tanah (perbaikan 29 Nov — Beer Flood checklist no 7):
 *  separuh bawah frame lama kosong, cuma tanah polos. Rumpun rumput,
 *  batu kecil, semak, dan tombak jatuh tersebar di tanah depan-tengah
 *  (z 0..6) supaya tiap frame padat sampai ke bawah. `seed` beda per
 *  adegan supaya sebarannya tidak sama. */
const GrassTuft = ({ x, z, s = 1, c1 = "#4e7a3a", c2 = "#6a8a42" }: {
  x: number; z: number; s?: number; c1?: string; c2?: string;
}) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cone p={[0, 0.3, 0]} s={[0.14, 0.6, 0]} c={c1} seg={5} />
    <Cone p={[0.18, 0.24, 0.08]} s={[0.11, 0.48, 0]} c={c2} seg={5} r={[0, 0, -0.25]} />
    <Cone p={[-0.16, 0.22, -0.06]} s={[0.11, 0.44, 0]} c={c1} seg={5} r={[0, 0, 0.25]} />
  </group>
);

const FallenSpear = ({ x, z, rot = 0.6, s = 1 }: { x: number; z: number; rot?: number; s?: number }) => (
  <group position={[x, 0.08, z]} rotation={[0, rot, 0]} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} s={[0.04, 0.04, 1.8, 0]} c="#4a3220" r={[Math.PI / 2, 0, 0]} seg={6} />
    <Cone p={[0, 0, 1.0]} s={[0.07, 0.3, 0]} c="#c9c9c9" r={[Math.PI / 2, 0, 0]} seg={6} />
  </group>
);

const GroundScatter = ({ seed, tone = "sand", count = 10 }: { seed: number; tone?: "dark" | "green" | "sand"; count?: number }) => {
  const r = rng(seed);
  const items: { x: number; z: number; kind: number; s: number; rot: number }[] = [];
  for (let i = 0; i < count; i++) {
    // x ±3 saja: frustum menyempit dengan z, |x| > 3.5 di z > 2 sudah
    // di luar frame dan muncul setengah terpotong di tepi (temuan
    // still_30/900: batu dan tombak terpotong tepi kiri).
    items.push({ x: -3 + r() * 6, z: 0.5 + r() * 5.5, kind: r(), s: 0.7 + r() * 0.7, rot: r() * Math.PI });
  }
  // warna rumput mengikuti tone (malam = hijau gelap, bukan hijau terang)
  const gc1 = tone === "dark" ? "#2a4a24" : "#4e7a3a";
  const gc2 = tone === "dark" ? "#3a5a2a" : "#6a8a42";
  return (
    <group>
      {/* bercak tanah gelap/terang supaya tekstur tidak rata */}
      <Disc p={[-2, 0.05, 3]} s={1.8} c={tone === "dark" ? "#1a2416" : "#6a5a34"} op={0.25} r={[-Math.PI / 2, 0, 0]} />
      <Disc p={[2, 0.05, 4.5]} s={1.5} c={tone === "dark" ? "#22301c" : "#8a7a4a"} op={0.25} r={[-Math.PI / 2, 0, 0]} />
      {/* pita bawah frame (z 6.5..8.5, di bawah teks karaoke): di still
          ronde 1 pita ini masih kosong. Frustum menyempit dekat
          kamera, jadi |x| kecil. Posisi di-jitter dari seed supaya
          tiap adegan tidak identik. */}
      <GrassTuft x={-1.0 + (r() - 0.5) * 0.6} z={7.5} s={1.3} c1={gc1} c2={gc2} />
      <GrassTuft x={0.9 + (r() - 0.5) * 0.6} z={8.2} s={1.1} c1={gc1} c2={gc2} />
      {/* batu foreground dikecilkan (0.7/0.55, bukan 0.9/0.7): di ronde 2
          batu ini terlalu dominan di still_250/650. */}
      <Rock x={-0.4 + (r() - 0.5) * 0.5} z={6.8} s={0.7} />
      <Rock x={1.2 + (r() - 0.5) * 0.5} z={7.0} s={0.55} />
      {/* tombak foreground diagonal (0.5..1.3 rad), bukan sembarang
          sudut: kalau hampir horizontal ia terpotong tepi kanan seperti
          di still_30/100 ronde 2. */}
      <FallenSpear x={0.2 + (r() - 0.5) * 0.6} z={8.0} rot={0.5 + r() * 0.8} s={0.7} />
      {items.map((it, i) =>
        it.kind < 0.45 ? (
          <GrassTuft key={i} x={it.x} z={it.z} s={it.s} />
        ) : it.kind < 0.7 ? (
          <Rock key={i} x={it.x} z={it.z} s={it.s * 0.7} />
        ) : it.kind < 0.85 ? (
          <FallenSpear key={i} x={it.x} z={it.z} rot={it.rot} s={it.s} />
        ) : (
          <Sph key={i} p={[it.x, 0.12, it.z]} s={[0.35 * it.s, 0.2 * it.s, 0.3 * it.s]} c={tone === "dark" ? "#2a3a24" : "#5a6a3a"} />
        )
      )}
    </group>
  );
};

/* ------------------------------------------------------------------ */
/* Prop Adwa — semua dibangun dari kode.                               */
/* Motif: Menelik berkuda + senapan modern + meriam gunung.            */
/* ------------------------------------------------------------------ */

const METAL = "#3a3a34";
const HORSE_BROWN = "#8a6240";
const HORSE_DARK = "#2a1e10";
const SHAMMA_W = "#f5f2ea";
const KHAKI_I = "#8a8a6a";

/** Lidah api bentuk teardrop (lathe): lebar di pangkal, meruncing
 *  LANCIP ke atas. Versi lama (kerucut + bola kuning di ujung) terbaca
 *  seperti kerucut lalu lintas — bill 29 Nov 00:15 "api blm kaya api"
 *  (dulu di v24, diperbaiki di sana). Port dari v24/world3d.tsx. */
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
      <latheGeometry args={[pts, 24]} />
    </mesh>
  );
};

/** Api unggun kamp Ethiopia: bara + kayu bersilang + tiga lidah api
 *  teardrop berlapis (merah-oranye luar, amber tengah, kuning inti)
 *  + satu lidah samping miring + asap tipis, tanpa bola kuning di atas.
 *  Kayu sengaja menjulur keluar supaya terbaca kayu bakar. */
const Campfire = ({ x, z, local, s = 1 }: { x: number; z: number; local: number; s?: number }) => {
  const flick = 1 + Math.sin(local * 0.5) * 0.08;
  const flick2 = 1 + Math.sin(local * 0.5 + 1.3) * 0.1;
  const flick3 = 1 + Math.sin(local * 0.5 + 2.6) * 0.12;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Disc p={[0, 0.06, 0]} s={1.3} c="#f2a93b" op={0.3} r={[-Math.PI / 2, 0, 0]} />
      {/* kayu bersilang: z 0.1/-0.2/-0.5 (bukan 0.3/0/-0.3): kayu depan
          di z 0.3 ujungnya menembus permukaan api dan kebaca segitiga
          gelap di muka api (temuan zoom still_1600). */}
      {[0.5, -0.5, 0].map((dx, i) => (
        <Cyl key={i} p={[dx, 0.22, 0.1 - i * 0.3]} s={[0.09, 0.09, 1.5, 0]} c="#4a3220" r={[0, 0, Math.PI / 2 - 0.4 + i * 0.35]} seg={6} />
      ))}
      <Sph p={[0, 0.12, 0]} s={[0.4, 0.16, 0.34]} c="#3a2a1a" />
      {/* api: lidah teardrop berlapis, ujung lancip, bukan kerucut.
          emissive tinggi (0.9-1.0) supaya api menyala merata dan tidak
          ada facet gelap di muka api (temuan still_30/1400/1600/1750:
          segitiga gelap kecil di muka api dari shading Lambert). */}
      <FlameTongue p={[0.05, 0.05, 0]} h={1.25} w={0.42} c="#e85d1a" em="#c23a12" ei={0.9} r={[0, 0, 0.06]} sy={flick} />
      <FlameTongue p={[-0.06, 0.05, 0.05]} h={1.05} w={0.27} c="#f2a93b" em="#e85d1a" ei={0.9} r={[0, 0, -0.1]} sy={flick2} />
      <FlameTongue p={[0.04, 0.05, 0.02]} h={0.8} w={0.16} c="#ffd84a" em="#f2a93b" ei={1.0} r={[0, 0, 0.08]} sy={flick3} />
      {/* lidah samping miring — jelas di LUAR siluet lidah utama
          (x ±0.42, w kecil) supaya kebaca lidah api terpisah, bukan
          segitiga gelap di muka api (temuan still_1600/1750). */}
      <FlameTongue p={[0.42, 0.05, -0.05]} h={0.45} w={0.12} c="#f2a93b" em="#e85d1a" ei={0.9} r={[0, 0, 0.5]} sy={flick2} />
      <FlameTongue p={[-0.42, 0.05, -0.05]} h={0.45} w={0.12} c="#e85d1a" em="#c23a12" ei={0.9} r={[0, 0, -0.5]} sy={flick3} />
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
    </group>
  );
};

/** Lentera: kotak kaca amber + cahaya. Dipakai kolom Italia S4 dan kamp. */
const Lantern = ({ x, z, y = 0, local, s = 1 }: { x: number; z: number; y?: number; local: number; s?: number }) => (
  <group position={[x, y, z]} scale={[s, s, s]}>
    <Disc p={[0, 0.3, 0]} s={0.8} c="#f2a93b" op={0.18} r={[-Math.PI / 2, 0, 0]} />
    <B p={[0, 0.3, 0]} s={[0.28, 0.5, 0.28]} c="#2a2a22" />
    <B p={[0, 0.3, 0.15]} s={[0.2, 0.34, 0.02]} c="#f2a93b" />
    <B p={[0, 0.58, 0]} s={[0.34, 0.08, 0.34]} c="#1a1a18" />
    <Cyl p={[0, 0.68, 0]} s={[0.03, 0.03, 0.2, 0]} c="#1a1a18" seg={6} />
  </group>
);

/** Pohon akasia dataran tinggi: batang miring + tajuk datar lebar TAPI
 *  bervolume (bukan satu elips pipih — itu kebaca seperti awan hijau
 *  di still_250). */
const Acacia = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 1.2, 0]} s={[0.16, 0.24, 2.4, 0]} c="#4a3220" r={[0, 0, 0.12]} seg={8} />
    <Cyl p={[0.5, 2.2, 0]} s={[0.08, 0.12, 1.2, 0]} c="#4a3220" r={[0, 0, -0.7]} seg={6} />
    <Sph p={[0.2, 2.6, 0]} s={[1.8, 0.7, 1.2]} c="#3a5a2e" />
    <Sph p={[-0.6, 2.85, 0.2]} s={[1.1, 0.55, 0.9]} c="#4e7a3a" />
    <Sph p={[0.9, 2.8, -0.2]} s={[1.0, 0.5, 0.85]} c="#2a4a24" />
    <Sph p={[0.1, 3.05, 0]} s={[0.8, 0.4, 0.7]} c="#5a8a42" />
  </group>
);

/** Batu dataran tinggi: bongkahan abu-abu pipih. */
const Rock = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Sph p={[0, 0.2, 0]} s={[0.7, 0.4, 0.55]} c="#6a6a62" />
    <Sph p={[0.4, 0.14, 0.2]} s={[0.4, 0.25, 0.3]} c="#7a7a72" />
  </group>
);

/** Tenda kamp Ethiopia: kanvas krem + tiang + pintu gelap. */
const Tent = ({ x, z, local, s = 1 }: { x: number; z: number; local: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.9, 0]} s={[3.4, 1.8, 2.4]} c="#c9b896" />
    <Cone p={[0, 2.4, 0]} s={[2.2, 1.2, 0]} c="#8a7a52" r={[0, 0, 0]} seg={4} />
    <B p={[0, 0.7, 1.22]} s={[0.9, 1.4, 0.06]} c="#2a241c" />
    <Cyl p={[1.2, 1.0, 1.0]} s={[0.05, 0.05, 1.0, 0]} c="#4a3a22" seg={6} />
    <Cyl p={[-1.2, 1.0, 1.0]} s={[0.05, 0.05, 1.0, 0]} c="#4a3a22" seg={6} />
  </group>
);

/** Genderang perang Ethiopia: silinder kayu + kulit atas + tali. */
const WarDrum = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 0.55, 0]} s={[0.5, 0.55, 1.1, 0]} c="#6a4a2e" seg={14} />
    <Cyl p={[0, 1.12, 0]} s={[0.52, 0.52, 0.06, 0]} c="#e8ddc0" seg={14} />
    <Cyl p={[0, 0.85, 0]} s={[0.54, 0.54, 0.08, 0]} c="#4a3220" seg={14} />
  </group>
);

/** Bendera Ethiopia: tiang + tiga garis hijau-kuning-merah yang
 *  berkibar pelan. `raise` 0..1: bendera naik ke atas tiang (S8). */
const EthFlag = ({ x, z, local, s = 1, raise = 1 }: { x: number; z: number; local: number; s?: number; raise?: number }) => {
  const wave = Math.sin(local * 0.06) * 0.04;
  const fy = 2.2 + raise * 1.6;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[0, 2.2, 0]} s={[0.05, 0.06, 4.4, 0]} c="#8a7a52" seg={8} />
      <Sph p={[0, 4.45, 0]} s={[0.1, 0.1, 0.1]} c="#f2c94a" />
      <group position={[0, fy, 0]} rotation={[0, 0, wave]}>
        <B p={[0.55, 0.22, 0]} s={[1.1, 0.22, 0.03]} c="#1e5a3a" />
        <B p={[0.55, 0, 0]} s={[1.1, 0.22, 0.03]} c="#f2c94a" />
        <B p={[0.55, -0.22, 0]} s={[1.1, 0.22, 0.03]} c="#c23a12" />
      </group>
    </group>
  );
};

/** Tumpukan senapan (fig1 anatomy): tiga senapan bersandar, bayonet ke atas. */
const RifleStack = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    {[-0.35, 0, 0.35].map((dx, i) => (
      <group key={i} rotation={[0, 0, dx * 0.5]}>
        <Cyl p={[dx, 1.0, 0]} s={[0.07, 0.07, 2.0, 0]} c={METAL} seg={8} />
        <B p={[dx, 0.6, 0]} s={[0.16, 0.9, 0.1]} c="#6a4a2e" />
        <Cone p={[dx, 2.15, 0]} s={[0.06, 0.35, 0]} c="#c9c9c9" seg={6} />
      </group>
    ))}
    <Cyl p={[0, 0.5, 0]} s={[0.1, 0.1, 0.5, 0]} c="#4a3220" r={[0, 0, Math.PI / 2]} seg={6} />
  </group>
);

/** Meja traktat (S2 + S8): meja kayu + dua dokumen (MUST merah lawan
 *  COULD hijau) + segel lilin merah + lentera. Dokumen memakai tekstur
 *  canvas bertuliskan kata — bukan teks 2D. */
const TreatyTable = ({ x, z, local, s = 1 }: { x: number; z: number; local: number; s?: number }) => {
  const must = useMemo(() => docTex("MUST", "#c23a12"), []);
  const could = useMemo(() => docTex("COULD", "#1e5a3a"), []);
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <B p={[0, 0.9, 0]} s={[3.2, 0.12, 1.8]} c="#6a4a2e" />
      {[-1.4, 1.4].map((dx) => (
        <B key={dx} p={[dx, 0.45, 0.7]} s={[0.14, 0.9, 0.14]} c="#4a3220" />
      ))}
      {[-1.4, 1.4].map((dx) => (
        <B key={`b-${dx}`} p={[dx, 0.45, -0.7]} s={[0.14, 0.9, 0.14]} c="#4a3220" />
      ))}
      {/* dokumen Italia (MUST) di kiri, dokumen Amharik (COULD) di kanan:
          ditegakkan miring ke kamera (seperti easel) supaya kata MUST /
          COULD terbaca — dokumen datar di meja tidak terbaca dari
          sudut kamera rendah (temuan still_250). */}
      <mesh position={[-0.75, 1.28, 0.1]} rotation={[-1.15, 0, 0.12]} material={lam("#f5f2ea", must)}>
        <planeGeometry args={[1.4, 1.4]} />
      </mesh>
      <mesh position={[0.75, 1.28, 0.1]} rotation={[-1.15, 0, -0.12]} material={lam("#f5f2ea", could)}>
        <planeGeometry args={[1.4, 1.4]} />
      </mesh>
      {/* penyangga easel di belakang tiap dokumen */}
      <B p={[-0.75, 1.15, -0.35]} s={[0.1, 1.3, 0.08]} c="#4a3220" r={[-0.35, 0, 0]} />
      <B p={[0.75, 1.15, -0.35]} s={[0.1, 1.3, 0.08]} c="#4a3220" r={[-0.35, 0, 0]} />
      <Sph p={[0, 1.0, 0.75]} s={[0.14, 0.08, 0.14]} c="#c23a12" />
      <Lantern x={1.3} z={-0.6} y={0.96} local={local} s={0.9} />
    </group>
  );
};

/** Meriam gunung Italia (fig2 anatomy): laras + sungsang + roda kayu
 *  + ekor + paku. `fire` 0..1: kilatan moncong + asap saat menembak. */
const MountainGun = ({ x, z, local, s = 1, fire = 0, rot = 0 }: { x: number; z: number; local: number; s?: number; fire?: number; rot?: number }) => {
  const flash = fire > 0 ? Math.max(0, 1 - ((local % 40) / 40)) : 0;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      {/* laras + mulut */}
      <Cyl p={[0.6, 1.0, 0]} s={[0.22, 0.22, 2.6, 0]} c="#4a4a44" r={[0, 0, Math.PI / 2]} seg={12} />
      <Cyl p={[1.95, 1.0, 0]} s={[0.26, 0.26, 0.18, 0]} c="#2a2a24" r={[0, 0, Math.PI / 2]} seg={12} />
      {/* sungsang + tuas */}
      <B p={[-0.8, 1.0, 0]} s={[0.5, 0.55, 0.5]} c="#2a2a24" />
      <B p={[-1.0, 0.75, 0]} s={[0.1, 0.4, 0.1]} c="#6a6a62" r={[0, 0, 0.5]} />
      {/* roda kayu kiri-kanan */}
      <Cyl p={[0, 0.55, 0.75]} s={[0.55, 0.55, 0.12, 0]} c="#5a3a22" r={[Math.PI / 2, 0, 0]} seg={14} />
      <Cyl p={[0, 0.55, -0.75]} s={[0.55, 0.55, 0.12, 0]} c="#5a3a22" r={[Math.PI / 2, 0, 0]} seg={14} />
      <Cyl p={[0, 0.55, 0.82]} s={[0.16, 0.16, 0.06, 0]} c="#2a2a24" r={[Math.PI / 2, 0, 0]} seg={10} />
      <Cyl p={[0, 0.55, -0.82]} s={[0.16, 0.16, 0.06, 0]} c="#2a2a24" r={[Math.PI / 2, 0, 0]} seg={10} />
      {/* ekor ke tanah + paku */}
      <B p={[-1.3, 0.6, 0]} s={[1.2, 0.22, 0.3]} c="#4a4a44" r={[0, 0, -0.35]} />
      <Cone p={[-1.8, 0.2, 0]} s={[0.12, 0.4, 0]} c="#2a2a24" r={[0, 0, Math.PI]} seg={6} />
      {/* peluru di samping */}
      <Cyl p={[1.2, 0.2, 0.9]} s={[0.09, 0.09, 0.5, 0]} c="#c9a94a" seg={8} />
      <Cyl p={[1.4, 0.2, 0.9]} s={[0.09, 0.09, 0.5, 0]} c="#c9a94a" seg={8} />
      {/* kilatan moncong + asap saat menembak */}
      {flash > 0 && (
        <>
          <Sph p={[2.3, 1.0, 0]} s={[0.5 * flash, 0.4 * flash, 0.5 * flash]} c="#ffd84a" op={0.85 * flash} />
          <Sph p={[2.7, 1.1, 0.2]} s={[0.3 + flash * 0.2, 0.35, 0.3]} c="#8a8a8a" op={0.3 * flash} />
        </>
      )}
    </group>
  );
};

/** Kuda + penunggang Menelik (motif hero) — DIBANGUN ULANG 29 Nov:
 *  versi lama (kotak + 4 silinder tipis) kebaca seperti meja/gerobak
 *  di still_30/100/900/1600. Sekarang badan elipsoid membulat + dada
 *  dan pantat terpisah, leher panjang miring ke depan, kepala jelas
 *  dengan moncong gelap + telinga + mata, surai mengikuti leher, ekor
 *  meruncing, kaki dua ruas + kuku gelap, pelana dengan sayap samping,
 *  penunggang DUDUK di pelana (kaki mengangkang di sisi kuda) + tali
 *  kekang dari tangan ke kepala kuda. Kuda menghadap +x. `walk` 0..1:
 *  kaki depan/belakang bergantian naik. */
const Horse = ({ x, z, y = 0, local, s = 1, rider = true, walk = 0 }: {
  x: number; z: number; y?: number; local: number; s?: number; rider?: boolean; walk?: number;
}) => {
  const step = Math.sin(local * 0.3) * 0.12 * walk;
  const leg = (lx: number, lz: number, lift: number) => (
    <group key={`${lx}-${lz}`} position={[lx, 0, lz]}>
      {/* paha atas tebal + betis tipis + kuku gelap */}
      <Cyl p={[0, 0.85, 0]} s={[0.15, 0.12, 0.7, 0]} c={HORSE_BROWN} seg={8} />
      <Cyl p={[0, 0.35 + lift, 0]} s={[0.1, 0.09, 0.6, 0]} c={HORSE_BROWN} seg={8} />
      <B p={[0, 0.07 + lift, 0.02]} s={[0.18, 0.12, 0.2]} c={HORSE_DARK} />
    </group>
  );
  return (
    <group position={[x, y, z]} scale={[s, s, s]}>
      {/* badan elipsoid + dada + pantat — bukan kotak */}
      <Sph p={[0, 1.35, 0]} s={[1.45, 0.68, 0.55]} c={HORSE_BROWN} />
      <Sph p={[0.85, 1.3, 0]} s={[0.6, 0.58, 0.48]} c={HORSE_BROWN} />
      <Sph p={[-0.85, 1.3, 0]} s={[0.6, 0.58, 0.48]} c={HORSE_BROWN} />
      {/* leher panjang miring ke depan */}
      <Cyl p={[1.2, 1.95, 0]} s={[0.22, 0.3, 1.1, 0]} c={HORSE_BROWN} r={[0, 0, -0.6]} seg={10} />
      {/* kepala: kotak memanjang + moncong gelap + telinga + mata */}
      <group position={[1.62, 2.5, 0]} rotation={[0, 0, -0.15]}>
        <B p={[0, 0, 0]} s={[0.6, 0.34, 0.3]} c={HORSE_BROWN} />
        <B p={[0.38, -0.06, 0]} s={[0.3, 0.24, 0.26]} c={HORSE_DARK} />
        <Cone p={[-0.08, 0.3, 0.1]} s={[0.07, 0.28, 0]} c={HORSE_DARK} seg={6} />
        <Cone p={[-0.08, 0.3, -0.1]} s={[0.07, 0.28, 0]} c={HORSE_DARK} seg={6} />
        <Sph p={[0.12, 0.05, 0.17]} s={[0.045, 0.045, 0.03]} c="#1a1a18" />
        <Sph p={[0.12, 0.05, -0.17]} s={[0.045, 0.045, 0.03]} c="#1a1a18" />
      </group>
      {/* surai gelap mengikuti leher */}
      <B p={[0.95, 2.25, 0]} s={[0.12, 0.9, 0.34]} c={HORSE_DARK} r={[0, 0, -0.6]} />
      <B p={[0.6, 1.95, 0]} s={[0.12, 0.6, 0.36]} c={HORSE_DARK} r={[0, 0, -0.25]} />
      {/* ekor meruncing ke bawah */}
      <Cyl p={[-1.35, 1.05, 0]} s={[0.06, 0.14, 1.0, 0]} c={HORSE_DARK} r={[0, 0, 0.25]} seg={8} />
      {/* 4 kaki dua ruas: depan/belakang bergantian naik saat walk */}
      {leg(0.75, 0.2, Math.max(0, step))}
      {leg(0.75, -0.2, Math.max(0, -step))}
      {leg(-0.75, 0.2, Math.max(0, -step))}
      {leg(-0.75, -0.2, Math.max(0, step))}
      {/* pelana merah-emas + sayap samping */}
      <B p={[0, 1.98, 0]} s={[0.95, 0.14, 0.85]} c="#c23a12" />
      <B p={[0, 1.9, 0]} s={[0.99, 0.06, 0.89]} c="#f2c94a" />
      <B p={[0, 1.7, 0.58]} s={[0.9, 0.5, 0.06]} c="#c23a12" />
      <B p={[0, 1.7, -0.58]} s={[0.9, 0.5, 0.06]} c="#c23a12" />
      {rider && (
        <group>
          {/* penunggang DUDUK di pelana: kaki mengangkang di sisi kuda */}
          <Cyl p={[0.15, 1.85, 0.42]} s={[0.09, 0.09, 0.7, 0]} c={SHAMMA_W} r={[0.5, 0, 0.25]} seg={8} />
          <Cyl p={[0.15, 1.85, -0.42]} s={[0.09, 0.09, 0.7, 0]} c={SHAMMA_W} r={[0.5, 0, -0.25]} seg={8} />
          {/* jubah putih Menelik */}
          <Cone p={[0, 2.45, 0]} s={[0.5, 1.0, 0]} c={SHAMMA_W} seg={10} />
          {/* kepala + mahkota emas */}
          <Sph p={[0.05, 3.1, 0]} s={[0.27, 0.29, 0.27]} c="#8a5a3a" />
          <Cyl p={[0.05, 3.32, 0]} s={[0.29, 0.29, 0.08, 0]} c="#f2c94a" seg={12} />
          {/* lengan kanan memegang tombak, lengan kiri memegang kekang */}
          <Cyl p={[0.45, 2.75, 0.28]} s={[0.07, 0.07, 0.8, 0]} c={SHAMMA_W} r={[0.3, 0, 0.35]} seg={8} />
          <Cyl p={[0.5, 2.6, -0.1]} s={[0.07, 0.07, 0.9, 0]} c={SHAMMA_W} r={[0.9, 0, -0.4]} seg={8} />
          {/* tali kekang: tangan kiri -> kepala kuda */}
          <Cyl p={[1.05, 2.5, -0.05]} s={[0.025, 0.025, 1.15, 0]} c="#2a1e10" r={[0, 0, -0.12]} seg={6} />
          {/* tombak di tangan kanan */}
          <Cyl p={[0.55, 2.95, 0.3]} s={[0.04, 0.04, 1.6, 0]} c="#4a3220" r={[0.2, 0, 0.15]} seg={6} />
          <Cone p={[0.62, 3.75, 0.33]} s={[0.07, 0.3, 0]} c="#c9c9c9" seg={6} />
        </group>
      )}
    </group>
  );
};

/** Prajurit Ethiopia 3D: jubah shamma putih + kepala gelap + ikat
 *  kepala putih + tombak atau senapan di tangan + perisai bundar di
 *  sisi kiri + lengan kanan (versi lama cuma kerucut + bola, kebaca
 *  bidak catur di still_450/900). */
const EthSoldier = ({ x, z, local, s = 1, spear = true }: {
  x: number; z: number; local: number; s?: number; spear?: boolean;
}) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cone p={[0, 0.85, 0]} s={[0.55, 1.7, 0]} c={SHAMMA_W} seg={10} />
    <Sph p={[0, 1.85, 0]} s={[0.26, 0.28, 0.26]} c="#8a5a3a" />
    <Cyl p={[0, 2.05, 0]} s={[0.28, 0.28, 0.1, 0]} c={SHAMMA_W} seg={10} />
    {/* lengan kanan ke gagang tombak/senapan */}
    <Cyl p={[0.32, 1.25, 0.18]} s={[0.07, 0.07, 0.7, 0]} c="#8a5a3a" r={[0.2, 0, -0.5]} seg={8} />
    {/* perisai bundar kulit di sisi kiri */}
    <Cyl p={[-0.45, 1.1, 0.1]} s={[0.34, 0.34, 0.06, 0]} c="#8a6a42" r={[0, 0, Math.PI / 2]} seg={14} />
    <Cyl p={[-0.49, 1.1, 0.1]} s={[0.22, 0.22, 0.07, 0]} c="#c23a12" r={[0, 0, Math.PI / 2]} seg={14} />
    <Sph p={[-0.53, 1.1, 0.1]} s={[0.07, 0.07, 0.05]} c="#f2c94a" />
    {spear ? (
      <>
        <Cyl p={[0.45, 1.4, 0]} s={[0.04, 0.04, 2.6, 0]} c="#4a3220" seg={6} />
        <Cone p={[0.45, 2.75, 0]} s={[0.08, 0.35, 0]} c="#c9c9c9" seg={6} />
      </>
    ) : (
      <>
        <Cyl p={[0.45, 1.3, 0]} s={[0.06, 0.06, 1.6, 0]} c={METAL} r={[0, 0, 0.15]} seg={8} />
        <B p={[0.45, 0.8, 0]} s={[0.12, 0.6, 0.08]} c="#6a4a2e" />
      </>
    )}
  </group>
);

/** Prajurit Italia 3D: khaki + helm pith + senapan + lengan. */
const ItSoldier = ({ x, z, local, s = 1 }: { x: number; z: number; local: number; s?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cone p={[0, 0.85, 0]} s={[0.55, 1.7, 0]} c={KHAKI_I} seg={10} />
    <Sph p={[0, 1.85, 0]} s={[0.26, 0.28, 0.26]} c="#ffe2c2" />
    <Cone p={[0, 2.1, 0]} s={[0.34, 0.35, 0]} c="#c9b896" seg={10} />
    <Cyl p={[0, 2.28, 0]} s={[0.36, 0.36, 0.06, 0]} c="#c9b896" seg={10} />
    <Cyl p={[0.32, 1.25, 0.18]} s={[0.07, 0.07, 0.7, 0]} c="#ffe2c2" r={[0.2, 0, -0.5]} seg={8} />
    <Cyl p={[0.45, 1.3, 0]} s={[0.06, 0.06, 1.6, 0]} c={METAL} r={[0, 0, 0.15]} seg={8} />
    <B p={[0.45, 0.8, 0]} s={[0.12, 0.6, 0.08]} c="#6a4a2e" />
  </group>
);

/** Satu kolom Italia yang berbaris (S4): 3 prajurit + 1 bagal pembawa
 *  meriam + lentera. `march` 0..1: posisi maju ke depan (bukan goyang
 *  lateral); bob vertikal kecil saja. */
const Column = ({ x, z, local, s = 1, march = 0 }: {
  x: number; z: number; local: number; s?: number; march?: number;
}) => {
  const mx = x + march * 2.0;
  const bob = Math.abs(Math.sin(local * 0.25)) * 0.05;
  return (
    <group position={[mx, bob, z]} scale={[s, s, s]}>
      <ItSoldier x={-1.2} z={0} local={local} s={0.9} />
      <ItSoldier x={0} z={0.4} local={local} s={0.9} />
      <ItSoldier x={1.2} z={0} local={local} s={0.9} />
      {/* bagal pembawa meriam: kuda kecil abu-abu + laras di punggung */}
      <group position={[0, 0, -1.2]}>
        <B p={[0, 0.9, 0]} s={[1.3, 0.55, 0.5]} c="#6a5a4a" />
        <B p={[0.65, 1.2, 0]} s={[0.35, 0.6, 0.3]} c="#6a5a4a" r={[0, 0, -0.5]} />
        <B p={[0.9, 1.45, 0]} s={[0.4, 0.3, 0.25]} c="#6a5a4a" />
        <Cyl p={[0.5, 0.35, 0.15]} s={[0.06, 0.06, 0.7, 0]} c="#6a5a4a" seg={6} />
        <Cyl p={[0.5, 0.35, -0.15]} s={[0.06, 0.06, 0.7, 0]} c="#6a5a4a" seg={6} />
        <Cyl p={[-0.5, 0.35, 0.15]} s={[0.06, 0.06, 0.7, 0]} c="#6a5a4a" seg={6} />
        <Cyl p={[-0.5, 0.35, -0.15]} s={[0.06, 0.06, 0.7, 0]} c="#6a5a4a" seg={6} />
        <Cyl p={[0, 1.3, 0]} s={[0.14, 0.14, 1.6, 0]} c="#4a4a44" r={[0, 0, Math.PI / 2]} seg={10} />
        <Cyl p={[0, 1.3, 0.6]} s={[0.35, 0.35, 0.08, 0]} c="#5a3a22" r={[Math.PI / 2, 0, 0]} seg={12} />
        <Cyl p={[0, 1.3, -0.6]} s={[0.35, 0.35, 0.08, 0]} c="#5a3a22" r={[Math.PI / 2, 0, 0]} seg={12} />
      </group>
      <Lantern x={-1.2} z={0.9} local={local} s={0.9} />
      <Lantern x={1.2} z={0.9} local={local} s={0.9} />
    </group>
  );
};

/** Papan penghitung korban (S7): papan gelap + goresan kapur + panel
 *  "70%" (tekstur canvas). Angka besar tampil lewat BeatWord 2D. */
const TallyBoard70 = ({ x, z, local, s = 1 }: { x: number; z: number; local: number; s?: number }) => {
  // Tally muncul cepat (4 sudah ada di local 5) supaya papan tidak
  // terlihat kosong di still awal; tebal 0.09 supaya terbaca dari jauh.
  const shown = Math.min(Math.floor(local / 4) + 4, 14);
  const pct = useMemo(() => docTex("70%", "#c23a12"), []);
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[-1.4, 1.1, 0]} s={[0.07, 0.07, 2.2, 0]} c="#4a3220" seg={8} />
      <Cyl p={[1.4, 1.1, 0]} s={[0.07, 0.07, 2.2, 0]} c="#4a3220" seg={8} />
      {/* bingkai kayu + papan hijau gelap (bukan hitam pekat, supaya
          tidak terbaca sebagai lubang hitam di malam hari) */}
      <B p={[0, 1.5, -0.03]} s={[3.4, 2.1, 0.08]} c="#6a4a2e" />
      <B p={[0, 1.5, 0]} s={[3.2, 1.9, 0.1]} c="#274435" />
      {Array.from({ length: shown }, (_, i) => {
        const gx = -1.35 + (i % 7) * 0.45;
        const gy = 1.95 - Math.floor(i / 7) * 0.45;
        return (
          <B key={i} p={[gx, gy, 0.06]} s={[0.09, 0.42, 0.02]} c="#f5f2ea" r={[0, 0, (i % 2 === 0 ? 0.15 : -0.15)]} />
        );
      })}
      <mesh position={[0, 0.62, 0.06]} rotation={[0, 0, 0]} material={lam("#f5f2ea", pct)}>
        <planeGeometry args={[1.1, 1.1]} />
      </mesh>
    </group>
  );
};

/* ------------------------------------------------------------------ */
/* Konfigurasi per adegan — emas dataran tinggi #F2A93B vs hijau       */
/* dalam #1E5A3A (palet komplementer konsisten, aturan @tauugaksih).   */
/* S1 fajar emas, S4 malam gelap (lentera amber), S9 matahari terbenam */
/* hangat (payoff twist).                                              */
/* ------------------------------------------------------------------ */

const CFGS: Cfg[] = [
  // S1 hook fajar: Menelik berkuda di bukit, kolom Italia di kabut lembah
  { skyTop: "#2a3a5a", skyHor: "#e8a34a", fog: "#8a7a5a", groundTex: () => grassTex("#8a7a4a", "#6a5a34"), groundColor: "#e8e0d0", sunPos: [7, 4, -55], sunR: 3.2, sunColor: "#f2a93b", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [8, 10, 6], dirInt: 1.6, amb: 1.1, fogNear: 26, fogFar: 90 },
  // S2 traktat siang: meja di bawah akasia, cahaya hangat
  { skyTop: "#3a6a8a", skyHor: "#e8d8a8", fog: "#a8a080", groundTex: dirtTex, groundColor: "#e8e0d0", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 2.8, 12], camLook: [0, 1.0, -4], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.7, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S3 pasukan siang cerah: barisan besar di lereng
  { skyTop: "#2a5a8a", skyHor: "#c9d8e8", fog: "#8a9a8a", groundTex: () => grassTex("#7a7a42", "#5a5a30"), groundColor: "#e8e0d0", sunPos: [8, 15, -55], sunR: 2.6, sunColor: "#f2ead8", camPos: [0, 2.6, 13], camLook: [0, 1.0, -4], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.6, amb: 1.0, fogNear: 26, fogFar: 90 },
  // S4 pawai malam: gelap, bulan pucat, lentera amber
  { skyTop: "#0a1424", skyHor: "#22304a", fog: "#16223a", groundTex: () => grassTex("#2e3a24", "#22301c"), groundColor: "#e8e0d0", sunPos: [8, 15, -55], sunR: 2.6, sunColor: "#e8e8d0", camPos: [0, 3.4, 15], camLook: [0, 2.0, -6], fov: 46, dirColor: "#8aa0c0", dirPos: [8, 12, 6], dirInt: 1.1, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S5 fajar menunggu: emas pagi, kabut lembah
  { skyTop: "#3a4a6a", skyHor: "#f2a93b", fog: "#a88a5a", groundTex: () => grassTex("#8a7a4a", "#6a5a34"), groundColor: "#e8e0d0", sunPos: [7, 5, -55], sunR: 3.4, sunColor: "#f2a93b", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [8, 10, 6], dirInt: 1.6, amb: 0.95, fogNear: 26, fogFar: 90 },
  // S6 pertempuran siang berdebu: meriam close-up (kamera lebih dekat)
  { skyTop: "#4a6a8a", skyHor: "#d8c49a", fog: "#a89a7a", groundTex: dirtTex, groundColor: "#e8e0d0", sunPos: [8, 14, -55], sunR: 2.6, sunColor: "#f2ead8", camPos: [1.5, 2.7, 12.5], camLook: [0.5, 0.9, -4], fov: 46, dirColor: "#ffe9b0", dirPos: [6, 12, 8], dirInt: 1.8, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S7 di balik peta: kamp malam + lentera, cahaya dinaikkan supaya
  // prop di belakang peta tetap terbaca
  { skyTop: "#1a2440", skyHor: "#4a3a5a", fog: "#2a3048", groundTex: dirtTex, groundColor: "#e8e0d0", sunPos: [-8, 10, -55], sunR: 2.6, sunColor: "#e8e8d0", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#c9a06a", dirPos: [3, 12, 10], dirInt: 1.7, amb: 1.0, fogNear: 26, fogFar: 90 },
  // S8 traktat baru sore hangat: bendera naik
  { skyTop: "#2a5a7a", skyHor: "#f2c94a", fog: "#a89a6a", groundTex: () => grassTex("#7a7a42", "#5a5a30"), groundColor: "#e8e0d0", sunPos: [6, 8, -55], sunR: 3.0, sunColor: "#f2c94a", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 10, 6], dirInt: 1.6, amb: 0.95, fogNear: 26, fogFar: 90 },
  // S9 matahari terbenam hangat amber — twist penutup (payoff)
  { skyTop: "#7a3a1a", skyHor: "#f2a93b", fog: "#c98a5a", groundTex: () => grassTex("#6a5a34", "#4a3a26"), groundColor: "#e8e0d0", sunPos: [6, 3, -55], sunR: 4.0, sunColor: "#f2a93b", camPos: [0, 3.2, 14], camLook: [0, 1.0, -6], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 8, 6], dirInt: 1.5, amb: 0.8, fogNear: 28, fogFar: 95 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan. Foreground framing (aturan @tauugaksih): akasia, */
/* batu, semak di tepi frame. Motif yang diulang: Menelik berkuda     */
/* (S1, S5, S9). Paruh bawah frame tidak boleh kosong (bug Beer Flood  */
/* #7): tiap adegan punya api/lentera/batu/akasia di tanah.            */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Cloud x={7} y={13} z={-38} s={0.9} local={local} phase={2} />
    <Hills colors={["#5a4a2a", "#4a3a22", "#3a2c1c"]} z1={-34} trees />
    <Ground cfg={cfg} />
    {/* kabut lembah: cakram putih tembus pandang di bawah bukit */}
    <Disc p={[0, 0.4, -12]} s={6} c="#e8dcc0" op={0.25} r={[-Math.PI / 2, 0, 0]} />
    <Disc p={[-4, 0.35, -9]} s={4} c="#e8dcc0" op={0.2} r={[-Math.PI / 2, 0, 0]} />
    {/* Menelik berkuda di punggung bukit (motif hero, tengah frame) */}
    <Horse x={0} z={-6} y={0.4} local={local} s={1.15} rider />
    {/* kolom Italia kecil di kabut lembah (siluet jauh + lentera) */}
    <Column x={-3.5} z={-13} local={local} s={0.5} march={0.2} />
    <Column x={1.5} z={-15} local={local} s={0.45} march={0.15} />
    {/* kamp Ethiopia: bendera + tenda + api unggun + akasia */}
    <EthFlag x={-3.2} z={-7} local={local} s={1.0} />
    <Tent x={-5.5} z={-9} local={local} s={0.9} />
    {/* api unggun di KIRI (bukan kanan): di posisi lama (2.8, -3)
        apinya tertutup badan prajurit 2D kanan di still_30/100,
        cuma kayunya yang kelihatan. x -2.7 (bukan -3.2): di -3.2
        api setengah terpotong tepi kiri di still_30/100 ronde 2. */}
    <Campfire x={-2.7} z={-2} local={local} s={1.0} />
    <Acacia x={-6.5} z={-4} s={1.1} />
    <Acacia x={6} z={-8} s={0.9} />
    <Rock x={-2.5} z={-2} s={1.0} />
    <Rock x={4} z={-1.5} s={0.8} />
    <GroundScatter seed={11} tone="sand" count={10} />
    <Foreground local={local} tone="sand" />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Hills colors={["#5a4a2a", "#4a3a22", "#3a2c1c"]} z1={-34} trees />
    <Ground cfg={cfg} />
    {/* Meja traktat di tengah (MUST lawan COULD), di bawah akasia */}
    <TreatyTable x={0.6} z={-4} local={local} s={1.1} />
    <Acacia x={-2.5} z={-7} s={1.2} />
    <Acacia x={4} z={-8} s={1.0} />
    <Tent x={-5.5} z={-9} local={local} s={0.9} />
    <EthFlag x={4.5} z={-6} local={local} s={1.0} />
    <RifleStack x={-2.5} z={-1.5} s={1.0} />
    <WarDrum x={2.2} z={-1} s={1.0} />
    <Rock x={-4} z={-2} s={0.9} />
    <GroundScatter seed={22} tone="sand" count={9} />
    <Foreground local={local} tone="sand" />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Hills colors={["#5a4a2a", "#4a3a22", "#3a2c1c"]} z1={-34} trees />
    <Ground cfg={cfg} />
    {/* Pasukan Ethiopia besar: 3 baris prajurit (tombak + senapan),
        bendera di tengah barisan, genderang + tenda di belakang. */}
    {[-5.5, -4, -2.5, -1, 0.5, 2, 3.5, 5].map((x, i) => (
      <EthSoldier key={`a-${i}`} x={x} z={-3} local={local} s={1.0} spear={i % 2 === 0} />
    ))}
    {[-4.5, -2.5, -0.5, 1.5, 3.5].map((x, i) => (
      <EthSoldier key={`b-${i}`} x={x} z={-6} local={local} s={0.95} spear={i % 2 === 1} />
    ))}
    {[-3.5, -1, 1.5, 4].map((x, i) => (
      <EthSoldier key={`c-${i}`} x={x} z={-9} local={local} s={0.9} spear={i % 2 === 0} />
    ))}
    <EthFlag x={-1.5} z={-7} local={local} s={1.1} />
    <EthFlag x={2.5} z={-8} local={local} s={1.0} />
    <WarDrum x={-2.4} z={-1.5} s={1.0} />
    <WarDrum x={2.4} z={-1} s={0.9} />
    <Tent x={-4.8} z={-10} local={local} s={0.9} />
    <Tent x={4.8} z={-10} local={local} s={0.9} />
    <Acacia x={-6.5} z={-5} s={1.0} />
    <Rock x={4.5} z={-2} s={0.9} />
    <GroundScatter seed={33} tone="sand" count={11} />
    <Foreground local={local} tone="sand" />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Pawai malam: tiga kolom Italia berbaris maju perlahan di celah
  // gunung (march 0..1 selama adegan), lentera amber menyala, bulan
  // pucat + bintang. Tanpa goyang lateral — kolom maju lurus ke depan.
  const m1 = Math.min(Math.max(local / 180, 0), 1);
  const m2 = Math.min(Math.max((local - 20) / 180, 0), 1);
  const m3 = Math.min(Math.max((local - 40) / 180, 0), 1);
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Stars extra />
      <Hills colors={["#141c14", "#101810", "#0c140c"]} z1={-34} trees={false} />
      <Ground cfg={cfg} />
      {/* tiga kolom di tiga celah: kiri, tengah, kanan */}
      <Column x={-4.5} z={-6} local={local} s={1.0} march={m1} />
      <Column x={0} z={-9} local={local} s={0.95} march={m2} />
      <Column x={4.5} z={-12} local={local} s={0.9} march={m3} />
      {/* celah gunung: batu besar di sisi kiri-kanan tiap kolom */}
      <Rock x={-6.5} z={-6} s={1.6} />
      <Rock x={-2.5} z={-6} s={1.3} />
      <Rock x={2.5} z={-9} s={1.4} />
      <Rock x={6.5} z={-9} s={1.5} />
      <Rock x={-6} z={-12} s={1.4} />
      <Rock x={6} z={-12} s={1.3} />
      <Acacia x={-7} z={-3} s={0.9} />
      <Acacia x={7} z={-4} s={0.8} />
      {/* lentera depan masuk frame (bukan terpotong tepi): kiri, tengah, kanan */}
      <Lantern x={-2.2} z={1.5} local={local} s={1.0} />
      <Lantern x={0} z={2} local={local} s={1.0} />
      <Lantern x={2.2} z={1} local={local} s={1.0} />
      {/* kedalaman malam: lentera tengah + barisan belakang jauh */}
      <Lantern x={-4.5} z={-2} local={local} s={0.9} />
      <Lantern x={4.5} z={-2.5} local={local} s={0.9} />
      <Lantern x={-1} z={-4} local={local} s={0.9} />
      {[-6, -3, 0, 3, 6].map((x, i) => (
        <ItSoldier key={`bg-${i}`} x={x} z={-15} local={local} s={0.7} />
      ))}
      {/* cahaya hangat di tengah supaya kolom tidak tenggelam gelap */}
      <pointLight position={[0, 2.5, -1]} color="#f2a93b" intensity={25} distance={14} decay={2} />
      <GroundScatter seed={44} tone="dark" count={10} />
      <Foreground local={local} tone="dark" />
    </group>
  );
};

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Hills colors={["#5a4a2a", "#4a3a22", "#3a2c1c"]} z1={-34} trees />
    <Ground cfg={cfg} />
    {/* kabut pagi di lembah */}
    <Disc p={[0, 0.4, -12]} s={6} c="#f2d8a0" op={0.3} r={[-Math.PI / 2, 0, 0]} />
    {/* Menelik berkuda di punggung bukit + barisan menunggu di belakang.
        Kuda di x -2.5 (bukan 0) supaya tidak tertutup kepala 2D Menelik
        yang ada di tengah frame (temuan still_900). */}
    {/* Kuda di x -3.5 (bukan -2.5): di posisi lama kepala kuda
        tertutup kepala Menelik 2D di tengah (still_900). */}
    <Horse x={-3.5} z={-6} y={0.4} local={local} s={1.15} rider />
    {[-5, -3.5, -2, 2, 3.5, 5].map((x, i) => (
      <EthSoldier key={i} x={x} z={-8} local={local} s={1.0} spear={false} />
    ))}
    {[-4, -1.5, 1, 3.5].map((x, i) => (
      <EthSoldier key={`b-${i}`} x={x} z={-11} local={local} s={0.95} spear />
    ))}
    <EthFlag x={-3.2} z={-7} local={local} s={1.0} />
    <RifleStack x={3.5} z={-3} s={1.0} />
    <Acacia x={-6.5} z={-4} s={1.1} />
    <Acacia x={6} z={-8} s={0.9} />
    <Rock x={-2.5} z={-2} s={1.0} />
    <GroundScatter seed={55} tone="sand" count={10} />
    <Foreground local={local} tone="sand" />
  </group>
);

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Pertempuran: meriam Italia menembak (kilatan tiap 40 frame),
  // prajurit Ethiopia menyerbu menuruni bukit (maju ke depan, tanpa
  // goyang lateral), debu beterbangan, bendera di belakang.
  const charge = Math.min(Math.max(local / 150, 0), 1);
  const ease = charge * charge * (3 - 2 * charge);
  // Serbuan mulai dari x -3 (bukan -6) supaya di tengah adegan sudah
  // tersebar di celah antar karakter 2D, bukan menumpuk di tepi kiri
  // (temuan still_1000: hanya 1-2 prajurit terlihat).
  const cx = -3 + ease * 4;
  const fire = local % 40 < 12 ? 1 : 0;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={1} />
      <Hills colors={["#5a4a2a", "#4a3a22", "#3a2c1c"]} z1={-34} trees />
      <Ground cfg={cfg} />
      {/* meriam Italia UTUH di dalam frame (kiri-tengah, bukan setengah
          keluar tepi kiri seperti still_1000): laras + roda + ekor
          semua terlihat. Kilatan moncong tetap terlihat. */}
      <MountainGun x={-2.2} z={-2.5} local={local} s={1.2} fire={fire} rot={-0.35} />
      {/* meriam kedua di kanan, sedang ditarik mundur — digeser masuk
          (3.5, bukan 4.6) dan diputar lebih ke kamera (rot 0.35, bukan
          0.6) supaya larasnya tidak terpotong tepi kanan di still_1000.
          x 3.5 (bukan 3.8): di 3.8 rodanya masih menyentuh tepi kanan. */}
      <MountainGun x={3.5} z={-6} local={local} s={1.0} fire={0} rot={0.35} />
      {/* serbuan Ethiopia menuruni bukit: 7 prajurit selebar frame di
          z -5 (lebih dekat + lebih besar) supaya terlihat di celah
          antar karakter 2D, bukan cuma di belakang mereka. */}
      {[-6, -4.2, -2.4, -0.6, 1.2, 3, 4.8].map((ox, i) => (
        <EthSoldier key={i} x={cx + ox} z={-5 - (i % 2)} local={local} s={1.0} spear={i % 2 === 0} />
      ))}
      {[0, 1, 2].map((i) => (
        <EthSoldier key={`b-${i}`} x={cx - 2 + i * 2.2} z={-10} local={local} s={0.9} spear={false} />
      ))}
      {/* baris ketiga jauh: pasukan terus mengalir dari bukit */}
      {[-5, -2, 1, 4].map((ox, i) => (
        <EthSoldier key={`c-${i}`} x={ox} z={-13} local={local} s={0.85} spear={i % 2 === 0} />
      ))}
      {/* debu serbuan: gumpalan cokelat tembus pandang di kaki penyerbu */}
      {[0, 1, 2, 3].map((i) => {
        const ph = ((local + i * 15) % 60) / 60;
        return (
          <Sph key={i} p={[cx - 3 + i * 2.2, 0.3 + ph * 0.4, -4.5 + (i % 2)]} s={[0.7 + ph * 0.5, 0.45 + ph * 0.35, 0.7]} c="#c9b896" op={0.35 * (1 - ph)} />
        );
      })}
      {/* asap tembakan meriam: gumpalan abu-abu di moncong */}
      {[0, 1].map((i) => {
        const ph = ((local + i * 30) % 60) / 60;
        return (
          <Sph key={`sm-${i}`} p={[-0.6 + ph * 1.2, 1.4 + ph * 0.5, -2.2]} s={[0.4 + ph * 0.5, 0.35 + ph * 0.4, 0.4]} c="#9a9a9a" op={0.3 * (1 - ph)} />
        );
      })}
      {/* prajurit Italia mundur di kanan (lebih dekat + lebih besar) */}
      <ItSoldier x={5.2} z={-5} local={local} s={1.0} />
      <ItSoldier x={6.4} z={-6.5} local={local} s={0.95} />
      <EthFlag x={-3.2} z={-8} local={local} s={1.0} />
      <Acacia x={-6.5} z={-4} s={1.0} />
      <Rock x={-3} z={-2} s={1.0} />
      <Rock x={4.5} z={-1.5} s={0.9} />
      <GroundScatter seed={66} tone="sand" count={12} />
      <Foreground local={local} tone="sand" />
    </group>
  );
};

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground cfg={cfg} />
    {/* Di balik peta Etiopia (DOM overlay): papan 70% + tumpukan
        senapan + bendera + lentera, supaya dunia di belakang peta
        tetap hidup. */}
    <TallyBoard70 x={0} z={-7} local={local} s={1.1} />
    <RifleStack x={-3.5} z={-5} s={1.0} />
    <RifleStack x={3.5} z={-5} s={1.0} />
    <EthFlag x={-2.5} z={-8} local={local} s={1.0} />
    <EthFlag x={2.5} z={-8} local={local} s={1.0} />
    <Tent x={-4.5} z={-9} local={local} s={0.9} />
    <Tent x={4.5} z={-9} local={local} s={0.9} />
    <Lantern x={-2} z={2.5} local={local} s={1.0} />
    <Lantern x={2} z={2.5} local={local} s={1.0} />
    <pointLight position={[0, 3.0, -2.5]} color="#f2a93b" intensity={35} distance={16} decay={2} />
    <GroundScatter seed={77} tone="dark" count={8} />
    <Foreground local={local} tone="dark" />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Traktat Addis Ababa: meja traktat + bendera Ethiopia NAIK ke atas
  // tiang selama adegan (raise 0..1), tenda + akasia + api unggun.
  const raise = Math.min(Math.max(local / 120, 0), 1);
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
      <Hills colors={["#5a4a2a", "#4a3a22", "#3a2c1c"]} z1={-34} trees />
      <Ground cfg={cfg} />
      {/* Meja di celah antara Menelik dan Taytu (x -0.2, z -3): di
          posisi lama (x -0.8, z -4) dokumen MUST tertutup kepala
          Menelik 2D di still_1400. Karakter 2D S8 juga dikecilkan
          (scale 1.0) dan direnggangkan supaya MUST + COULD sama-sama
          utuh di antara mereka. */}
      <TreatyTable x={-0.2} z={-3} local={local} s={1.1} />
      <EthFlag x={2.8} z={-6} local={local} s={1.15} raise={raise} />
      <Tent x={-4.8} z={-9} local={local} s={0.9} />
      <Acacia x={-6.5} z={-4} s={1.1} />
      <Acacia x={6} z={-8} s={0.9} />
      <Campfire x={-3.0} z={-2} local={local} s={1.0} />
      <WarDrum x={2.2} z={-1.5} s={1.0} />
      <Rock x={-2} z={-1} s={0.9} />
      <GroundScatter seed={88} tone="sand" count={10} />
      <Foreground local={local} tone="sand" />
    </group>
  );
};

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Matahari terbenam hangat: Menelik berkuda siluet bergerak pelan
  // ke arah matahari (motif penutup, sama seperti hook S1), tenda +
  // api unggun + bendera. Jalur kuda digeser ke kanan (-5..+3) supaya
  // di tengah adegan tidak tertutup prajurit 2D di kiri
  // (temuan still_1600) dan TIDAK terpotong tepi kanan di akhir
  // (still_1750 lama: kuda di px +5 terpotong).
  const t = Math.min(Math.max(local / 250, 0), 1);
  const px = -5 + t * 8;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Cloud x={-8} y={11} z={-34} s={1} local={local} phase={1} />
      <Hills colors={["#5a3a22", "#4a2e1c", "#3a2416"]} z1={-34} trees />
      <Ground cfg={cfg} />
      <Horse x={px} z={-10} y={0.4} local={local} s={0.9} rider walk={0.5} />
      <Tent x={-4.5} z={-8} local={local} s={0.9} />
      <WarDrum x={-3} z={-2} s={1.0} />
      {/* api unggun di (3.0, -3, s 0.85): di (4.6, -3) apinya keluar
          frame kanan (cuma cakram cahaya yang kelihatan di still_1600/
          1750 ronde 2); di posisi lama (2.8, -1, s 1.3) apinya raksasa. */}
      <Campfire x={3.0} z={-3} local={local} s={0.85} />
      <pointLight position={[2.8, 1.5, 0]} color="#f2a93b" intensity={20} distance={10} decay={2} />
      <EthFlag x={3.2} z={-6} local={local} s={1.0} />
      <Acacia x={-6.5} z={-4} s={1.0} />
      <GroundScatter seed={99} tone="sand" count={10} />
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
  const [warmHandle] = useState(() => delayRender("adwa3d warmup"));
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

/** Dunia 3D untuk satu adegan. Dipakai Video25 di bawah overlay karakter. */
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
