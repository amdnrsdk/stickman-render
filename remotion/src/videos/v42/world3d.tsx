// world3d.tsx — Dunia 3D Karansebes (#22, Video42).
// 2D cartoon bean-head di atas dunia 3D yang detail, vertikal 9:16.
// Dipakai Video42 (12 adegan, durasi 60 detik, 1800 frame, 30 fps).
//
// Peringatan: JANGAN pakai prop kit GLB (folder public/bridge/ tidak
// ada, semua 404). Semua prop dibangun dari kode di sini:
// tenda, api unggun, tong schnapps, gerobak, meriam lapangan, sungai
// Timis, kota Karansebes — dari boxGeo + primitif three.js. Warna:
// biru malam dalam lawan jingga api unggun (komplementer konsisten).
//
// Kamera hampir selalu diam: satu posisi per adegan, tanpa pan/tilt/
// tracking. Gerakan datang dari isi adegan (api, asap, sungai, meriam),
// bukan dari kamera.
//
// Komposisi lokal (Video42) — TIDAK untuk diunggah ke repo tanpa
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

/** Tanah kamp: cokelat-biru GELAP malam + bintik + jejak (ronde 3:
 *  alas Lambert dikali warna material — warna gelap x tekstur gelap =
 *  hitam pekat, jadi tekstur dibuat terang dan material tanah memakai
 *  putih; ronde 2 menaikkan terlalu jauh sampai terbaca seperti siang,
 *  ronde 3 menurunkan ke cokelat-biru gelap malam yang tetap terlihat
 *  bertekstur, bukan hitam). */
const campGroundTex = () =>
  canvasTex("camp42", 256, 256, (g) => {
    g.fillStyle = "#463a30";
    g.fillRect(0, 0, 256, 256);
    const r = rng(42);
    for (let i = 0; i < 700; i++) {
      g.fillStyle = r() < 0.5 ? "#382e24" : "#574839";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    // Ronde 2: garis "jejak" bezier DIHAPUS — setelah diterangkan,
    // garis itu mengulang 8x4 dan terbaca sebagai lantai papan kayu,
    // bukan tanah. Tanah cukup bintik saja.
  });

/** Sungai Timis: biru malam PEKAT + garis kilau bulan yang halus
 *  (ronde 3: biru cerah jenuh ronde 2 terbaca seperti sungai siang;
 *  kini biru malam pekat, kilau lebih redup supaya terbaca sebagai
 *  pantulan bulan, bukan garis siang). */
const riverTex = () =>
  canvasTex("river42", 256, 256, (g) => {
    g.fillStyle = "#142c46";
    g.fillRect(0, 0, 256, 256);
    const r = rng(43);
    for (let i = 0; i < 36; i++) {
      g.strokeStyle = r() < 0.5 ? "#2a5a8a" : "#5a8ab8";
      g.lineWidth = 1 + r() * 2;
      g.globalAlpha = 0.2 + r() * 0.25;
      g.beginPath();
      const y = r() * 256;
      g.moveTo(0, y);
      g.bezierCurveTo(80, y - 8 + r() * 16, 170, y - 8 + r() * 16, 256, y);
      g.stroke();
    }
    g.globalAlpha = 1;
  });

/** Tanah kota (strip belakang): lebih gelap, berbatu — tapi tetap terbaca
 *  (ronde 3: ikut digelapkan supaya tidak lebih terang dari tanah kamp). */
const townGroundTex = () =>
  canvasTex("town42", 256, 256, (g) => {
    g.fillStyle = "#3a322a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(44);
    for (let i = 0; i < 600; i++) {
      g.fillStyle = r() < 0.5 ? "#2e2822" : "#473d30";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
  });

const woodTex = () =>
  canvasTex("wood42", 256, 256, (g) => {
    g.fillStyle = "#6a4a2a";
    g.fillRect(0, 0, 256, 256);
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
  });

const skyTex = (top: string, hor: string) =>
  canvasTex(`sky42-${top}-${hor}`, 16, 256, (g) => {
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
/** Bola TANPA cahaya (basic): warnanya tampil apa adanya — untuk asap,
 *  yang dengan Lambert malam jadi gelap dan terbaca sebagai elips
 *  datar gelap (ronde fix visual 1 Des 2026). */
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
/* Potongan bersama: langit, bulan, bintang, tanah 3 strip, latar.    */
/* ------------------------------------------------------------------ */

/** Kilau air / asap: gerakan ambient yang maksudnya jelas (air mengalir,
 *  asap naik) — bukan goyangan acak. */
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

/** Tanah 3 strip (hairline karansebes-camp): Sungai Timis di depan,
 *  kamp Austria di tengah, kota Karansebes di belakang. Tiga bidang
 *  terpisah, bukan satu slab — supaya tiap strip terbaca. */
const Ground3Strips: React.FC = () => {
  const camp = useMemo(() => {
    const t = campGroundTex();
    t.repeat.set(8, 4);
    return t;
  }, []);
  const river = useMemo(() => {
    const t = riverTex();
    t.repeat.set(8, 2);
    return t;
  }, []);
  const town = useMemo(() => {
    const t = townGroundTex();
    t.repeat.set(8, 2);
    return t;
  }, []);
  return (
    <group>
      {/* sungai depan (z 3..17): diperpanjang ke arah kamera supaya pita
          air biru jelas melintasi dasar frame, bukan cuma di tepi bawah.
          Warna material PUTIH supaya tekstur tidak dikali-gelapkan. */}
      <mesh position={[0, 0.03, 10]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", river)}>
        <planeGeometry args={[140, 14]} />
      </mesh>
      {/* kamp tengah (z -9..9) */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", camp)}>
        <planeGeometry args={[140, 18]} />
      </mesh>
      {/* kota belakang (z -16..-8) */}
      <mesh position={[0, -0.03, -12]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", town)}>
        <planeGeometry args={[140, 8]} />
      </mesh>
    </group>
  );
};

/** Kilau sungai: garis terang yang hanyut ke satu arah (air mengalir).
 *  Ronde 2: pindah ke z 4.5..6 (pita y ~1630-1800, jelas di atas tepi
 *  bawah, bukan di bawah frame). Ronde 2b: DIPERKECIL drastis (dulu
 *  3.4 x 0.28, op 0.9 — terbaca sebagai papan putih raksasa); kini
 *  kilau tipis pendek, samar, seperti pantulan bulan di air. */
const RiverShimmer: React.FC<{ local: number }> = ({ local }) => (
  <group>
    {[0, 1, 2, 3].map((i) => (
      <B
        key={i}
        p={[drift(local, 1.4, 0.03, i * 1.9) - 4 + i * 2.6, 0.14, 4.6 + i * 0.5]}
        s={[1.2, 0.05, 0.14]}
        c="#7a9ab8"
        op={0.4}
      />
    ))}
  </group>
);

/** Batu kecil. */
const Rock: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <Sph p={[x, 0.12 * s, z]} s={[0.4 * s, 0.24 * s, 0.32 * s]} c="#7a7f86" />
);

/** Lidah api segitiga (teardrop dua lapis): api harus terbaca sebagai
 *  api, bukan gumpalan warna. Api berkedip naik-turun = gerakan api
 *  yang maksudnya jelas (diizinkan aturan gerak 1 Des). */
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

/** Api unggun: 3 kayu bersilang + 2 lidah api berkedip + bara + glow.
 *  fl = tinggi lidah api (1 = normal, >1 = menyala lebih besar). */
const Campfire: React.FC<{ x: number; z: number; local: number; s?: number; flare?: number }> = ({ x, z, local, s = 1, flare = 1 }) => {
  const fl = (1 + Math.sin(local * 0.3) * 0.14) * flare;
  const fl2 = (1 + Math.sin(local * 0.3 + 1.4) * 0.18) * flare;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[-0.35, 0.15, 0]} s={[0.09, 0.11, 1.1, 0]} c="#3a2a18" seg={8} r={[0, 0, 1.1]} />
      <Cyl p={[0.35, 0.15, 0]} s={[0.09, 0.11, 1.1, 0]} c="#2e2114" seg={8} r={[0, 0, -1.1]} />
      <Cyl p={[0, 0.15, 0.3]} s={[0.09, 0.11, 1.0, 0]} c="#3a2a18" seg={8} r={[1.1, 0, 0]} />
      <Sph p={[-0.2, 0.12, 0.1]} s={[0.18, 0.12, 0.18]} c="#c23a12" />
      <Sph p={[0.22, 0.1, -0.08]} s={[0.15, 0.1, 0.15]} c="#e85d1f" />
      <FlameTongue p={[0, 0.2, 0]} h={0.9 * fl} w={0.32} c="#e85d1f" />
      <FlameTongue p={[0.25, 0.15, 0.1]} h={0.6 * fl2} w={0.22} c="#f27a1f" />
      {/* genangan cahaya api di tanah sekitar api unggun */}
      <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]} material={basic("#ff7a2e", 0.18, THREE.DoubleSide)}>
        <circleGeometry args={[1.8, 32]} />
      </mesh>
    </group>
  );
};

/** Obor di tiang: gagang + mangkuk + lidah api + glow. */
const TorchPole: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => {
  const fl = 1 + Math.sin(local * 0.3) * 0.14;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[0, 1.1, 0]} s={[0.07, 0.09, 2.2, 0]} c="#3a2a18" seg={8} />
      <Cyl p={[0, 2.25, 0]} s={[0.22, 0.14, 0.25, 0]} c="#2a2a26" seg={10} />
      <FlameTongue p={[0, 2.35, 0]} h={0.85 * fl} w={0.3} c="#e85d1f" />
    </group>
  );
};

/** Kolom asap BERVOLUME: 4 kepul bertumpuk naik dari api + hanyut
 *  pelan ke ATAS (maksud jelas). Ronde fix visual 1 Des 2026 (bill:
 *  asap 2 elips datar gelap di S3/S6, tidak kebaca sebagai asap):
 *  tiap kepul 2 bola tumpang-tindih (siluet tidak beraturan, bukan
 *  satu elips), bola TEGAK (bukan pipih 0.19), material BASIC terang
 *  (Lambert malam meredupkan #c8d8e8 jadi abu gelap), makin ke atas
 *  makin besar + makin samar. */
const Smoke: React.FC<{ x: number; y?: number; z: number; local: number; s?: number; color?: string }> = ({ x, y = 0, z, local, s = 1, color = "#d5deea" }) => (
  <group position={[x, y, z]} scale={[s, s, s]}>
    {[0, 1, 2, 3].map((i) => (
      <group key={i}>
        <SphBasic
          p={[drift(local, 0.22, 0.05, i * 1.7) + (i % 2 === 0 ? -0.14 : 0.16), 0.55 + i * 0.62 + Math.sin(local * 0.04 + i * 1.3) * 0.08, -i * 0.18]}
          s={[0.4 + i * 0.09, 0.3 + i * 0.06, 0.32 + i * 0.05]}
          c={color}
          op={0.3 - i * 0.055}
          r={[0, 0, i % 2 === 0 ? 0.3 : -0.35]}
        />
        <SphBasic
          p={[drift(local, 0.22, 0.05, i * 1.7 + 0.9) + (i % 2 === 0 ? 0.2 : -0.18), 0.62 + i * 0.62 + Math.sin(local * 0.04 + i * 1.3 + 0.7) * 0.08, -i * 0.18 - 0.12]}
          s={[0.3 + i * 0.07, 0.24 + i * 0.05, 0.26 + i * 0.04]}
          c={color}
          op={0.26 - i * 0.05}
          r={[0, 0, i % 2 === 0 ? -0.25 : 0.3]}
        />
      </group>
    ))}
  </group>
);

/** Parapet foreground gelap di dasar frame: pita gelap + lis terang,
 *  memberi kedalaman. */
const Parapet: React.FC<{ tone?: string }> = ({ tone = "#101d29" }) => (
  // Tepi sungai Timis, RENDAH (bukan kotak kosong besar): strip air
  // biru gelap + lis atas disinari bulan + rumput/batu di tepi dekat.
  // Ronde 2: digeser ke z 7.5 (dulu 9.0, di bawah frame sehingga tidak
  // terlihat) supaya rumput/batu tepi sungainya masuk frame bawah.
  // Ronde 3: tone + lis digelapkan (lis biru-pucat terang ronde 2
  // terbaca seperti siang; kini biru-abu redup).
  <group>
    <B p={[0, 0.12, 7.5]} s={[16, 0.24, 1.0]} c={tone} />
    <B p={[0, 0.27, 7.5]} s={[16, 0.07, 1.05]} c="#5a7a94" />
    {/* rumput + batu di tepi dekat supaya strip terbaca sebagai tepi sungai */}
    {[-6, -3.5, -1, 1.5, 4, 6.5].map((gx, i) => (
      <Cone key={i} p={[gx, 0.42, 7.2]} s={[0.22, 0.45, 0.22]} c="#33401f" seg={6} />
    ))}
    {[-4.8, 0.2, 3.2, 5.6].map((rx, i) => (
      <Sph key={i} p={[rx, 0.32, 7.2]} s={[0.3, 0.16, 0.24]} c="#7a7f86" />
    ))}
  </group>
);

/* ------------------------------------------------------------------ */
/* Prop Karansebes — semua dibangun dari kode.                         */
/* Motif: TONG SCHNAPPS (S1/S3/S4/S11/S12) + TENDA (kamp) + API       */
/* UNGGUN (menyala terus) + MUSKET (S5/S6, kilat di Video42) +        */
/* MERIAM LAPANGAN (S7) + SUNGAI TIMIS (depan) + KOTA KARANSEBES      */
/* (siluet belakang) + GAGAK (S11).                                   */
/* Acuan anatomy: fig1 tong (50 bagian), fig2 musket (48 bagian),     */
/* fig3 meriam (51 bagian). Acuan Hairline: karansebes-camp.js        */
/* (tiga strip tanah: sungai depan, kamp tengah, kota belakang).      */
/* ------------------------------------------------------------------ */

const WOOD_DARK = "#4a3a26";
const WOOD_MID = "#6a4a2a";
const IRON = "#2a2a26";
const CANVAS = "#d8c9a0";
const CANVAS_DARK = "#a89878";

/** Tong schnapps (fig1 anatomy): badan + 5 stave + 3 lingkar besi +
 *  bung + keran. Dibangun dari silinder kayu + 3 cincin besi.
 *  lying = tergeletak miring (S11), diputar 90 derajat. */
const Barrel3D: React.FC<{ x: number; z: number; s?: number; lying?: boolean; y?: number; rim?: string }> = ({ x, z, s = 1, lying = false, y = 0, rim = "#ffb36b" }) => (
  <group position={[x, y, z]} scale={[s, s, s]} rotation={lying ? [0, 0, Math.PI / 2 - 0.12] : [0, 0, 0]}>
    {/* badan tong: silinder kayu, sedikit menggembung */}
    <Cyl p={[0, 0.55, 0]} s={[0.42, 0.46, 1.0, 0]} c={WOOD_MID} seg={14} map={woodTex()} />
    <Cyl p={[0, 0.55, 0]} s={[0.47, 0.48, 0.35, 0]} c={WOOD_MID} seg={14} map={woodTex()} />
    {/* 5 stave: garis vertikal gelap di badan */}
    {[-0.3, -0.15, 0, 0.15, 0.3].map((dx, i) => (
      <B key={i} p={[dx, 0.55, 0.44]} s={[0.03, 1.0, 0.03]} c="#3a2a18" />
    ))}
    {/* 3 lingkar besi */}
    <Cyl p={[0, 0.95, 0]} s={[0.49, 0.49, 0.09, 0]} c={IRON} seg={14} />
    <Cyl p={[0, 0.55, 0]} s={[0.51, 0.51, 0.09, 0]} c={IRON} seg={14} />
    <Cyl p={[0, 0.15, 0]} s={[0.49, 0.49, 0.09, 0]} c={IRON} seg={14} />
    {/* tutup atas gelap (bukan cakram beige) + bung */}
    <Cyl p={[0, 1.06, 0]} s={[0.4, 0.4, 0.06, 0]} c="#3a2a18" seg={14} />
    {/* strip cahaya api/fajar di sisi depan tong supaya terbaca di gelap */}
    <B p={[-0.38, 0.55, 0.44]} s={[0.07, 0.9, 0.04]} c={rim} />
    <Cyl p={[0, 0.75, 0.46]} s={[0.08, 0.08, 0.06, 0]} c={IRON} seg={8} r={[Math.PI / 2, 0, 0]} />
    {/* keran di bawah + pegangan */}
    <Cyl p={[0, 0.22, 0.47]} s={[0.06, 0.06, 0.18, 0]} c={IRON} seg={8} r={[Math.PI / 2, 0, 0]} />
    <B p={[0, 0.22, 0.58]} s={[0.16, 0.05, 0.05]} c={IRON} />
  </group>
);

/** Gerobak pedagang (fig1): papan + 2 sisi + 2 roda besar berjari-jari
 *  + as + 2 pegangan + jerami + tong di atasnya. push 0..1 = gerobak
 *  didorong maju (roda berputar searah maju). */
const Cart: React.FC<{ x: number; z: number; local: number; s?: number; push?: number }> = ({ x, z, local, s = 1, push = 0 }) => {
  const wheelSpin = -push * 2.2;
  void local;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      {/* papan gerobak + 2 sisi */}
      <B p={[0, 0.85, 0]} s={[2.2, 0.14, 1.2]} c={WOOD_MID} map={woodTex()} />
      <B p={[0, 1.05, 0.55]} s={[2.2, 0.35, 0.1]} c={WOOD_DARK} />
      <B p={[0, 1.05, -0.55]} s={[2.2, 0.35, 0.1]} c={WOOD_DARK} />
      {/* jerami */}
      <B p={[-0.5, 0.95, 0]} s={[0.9, 0.12, 0.9]} c="#c9a95a" />
      {/* as + 2 roda besar berjari-jari */}
      <Cyl p={[0, 0.55, 0]} s={[0.07, 0.07, 1.5, 0]} c={IRON} seg={8} r={[Math.PI / 2, 0, 0]} />
      {[0.72, -0.72].map((wz, i) => (
        <group key={i} position={[0, 0.55, wz]} rotation={[0, 0, wheelSpin]}>
          <Cyl p={[0, 0, 0]} s={[0.55, 0.55, 0.1, 0]} c={WOOD_DARK} seg={16} r={[Math.PI / 2, 0, 0]} />
          <B p={[0, 0, 0.06]} s={[1.0, 0.08, 0.04]} c={WOOD_MID} />
          <B p={[0, 0, 0.06]} s={[0.08, 1.0, 0.04]} c={WOOD_MID} />
          <Cyl p={[0, 0, 0]} s={[0.12, 0.12, 0.14, 0]} c={IRON} seg={8} r={[Math.PI / 2, 0, 0]} />
        </group>
      ))}
      {/* 2 pegangan depan */}
      <B p={[1.5, 0.7, 0.4]} s={[0.9, 0.08, 0.08]} c={WOOD_DARK} r={[0, 0, -0.15]} />
      <B p={[1.5, 0.7, -0.4]} s={[0.9, 0.08, 0.08]} c={WOOD_DARK} r={[0, 0, -0.15]} />
      {/* tong di atas gerobak */}
      <Barrel3D x={0.1} z={0} s={0.85} y={0.95} />
    </group>
  );
};

/** Tenda kamp Austria: dua lereng kanvas + tiang bubungan + pintu
 *  gelap + cahaya hangat dari dalam + tali. sag = kanvas mengendur
 *  ke bawah (S11, kamp hancur). */
const Tent: React.FC<{ x: number; z: number; s?: number; sag?: boolean; lit?: boolean; rot?: number }> = ({ x, z, s = 1, sag = false, lit = true, rot = 0 }) => {
  const slope = sag ? 0.62 : 0.5;
  const ridge = sag ? 1.55 : 1.9;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[-0.85, ridge / 2, 0]} s={[0.12, 2.1, 2.4]} c={CANVAS} r={[0, 0, slope]} />
      <B p={[0.85, ridge / 2, 0]} s={[0.12, 2.1, 2.4]} c={CANVAS_DARK} r={[0, 0, -slope]} />
      {/* Ronde 3: lis rim bulan di tepi depan lereng (bentuk A-frame) —
          strip tipis pucat di muka depan tiap lereng, menempel di
          kanvas (bukan tabung melayang seperti tiang bubungan ronde 2),
          supaya bentuk tenda terbaca di malam dan pintu/jendela duduk
          di dalam segitiga tenda yang terlihat, bukan kotak hitam
          melayang di tepi frame. */}
      <B p={[-0.85, ridge / 2, 1.22]} s={[0.09, 2.05, 0.09]} c="#a8c4d8" r={[0, 0, slope]} />
      <B p={[0.85, ridge / 2, 1.22]} s={[0.09, 2.05, 0.09]} c="#a8c4d8" r={[0, 0, -slope]} />
      <B p={[-1.15, 0.12, 0]} s={[0.1, 0.25, 2.4]} c={CANVAS_DARK} />
      <B p={[1.15, 0.12, 0]} s={[0.1, 0.25, 2.4]} c={CANVAS_DARK} />
      {/* Ronde 2: lis rim bulan di bubungan DIHAPUS — batang 2.5 m
          sepanjang z itu terlihat dari depan sebagai tabung putih kecil
          melayang di tepi frame. Ronde 2b: tiang bubungan JUGA dihapus
          — ujungnya terlihat lewat gable tenda yang terbuka sebagai
          tabung cokelat kecil di sudut bubungan; tenda tetap terbaca
          dari dua lereng kanvas + pintu + tali pancang. */}
      {/* pintu gelap + cahaya hangat dari dalam (jendela lebih besar/terang) */}
      <B p={[0, 0.55, 1.22]} s={[0.7, 1.1, 0.06]} c="#1a1410" />
      {lit && <B p={[0, 0.55, 1.24]} s={[0.55, 0.65, 0.06]} c="#ffc06b" />}
      {/* tali pancang */}
      <B p={[-1.7, 0.5, 0.8]} s={[0.7, 0.04, 0.04]} c="#3a2a1a" r={[0, 0, 0.5]} />
      <B p={[1.7, 0.5, -0.8]} s={[0.7, 0.04, 0.04]} c="#3a2a1a" r={[0, 0, -0.5]} />
    </group>
  );
};

/** Siluet kota Karansebes di belakang: 3 blok rumah + atap runcing +
 *  jendela menyala (kota tidak gelap total). */
const TownSilhouette: React.FC<{ x: number; z: number; s?: number; lit?: boolean }> = ({ x, z, s = 1, lit = true }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    {[-3.2, 0, 3.2].map((hx, i) => (
      <group key={i} position={[hx, 0, (i % 2) * -0.8]}>
        <B p={[0, 1.0, 0]} s={[2.2, 2.0, 1.8]} c="#3a342c" />
        <Cone p={[0, 2.6, 0]} s={[1.7, 1.2, 1.7]} c="#241f1a" r={[0, Math.PI / 4, 0]} seg={4} />
        <B p={[-0.5, 1.0, 0.92]} s={[0.35, 0.5, 0.06]} c={lit ? "#ffb36b" : "#241f1a"} />
        <B p={[0.5, 1.3, 0.92]} s={[0.35, 0.5, 0.06]} c={lit ? "#ffb36b" : "#241f1a"} />
      </group>
    ))}
    {/* menara gereja kota */}
    <B p={[5.6, 1.6, 0]} s={[0.9, 3.2, 0.9]} c="#2e2a26" />
    <Cone p={[5.6, 3.8, 0]} s={[0.7, 1.2, 0.7]} c="#1a1410" seg={4} />
    <B p={[5.6, 1.8, 0.46]} s={[0.3, 0.5, 0.06]} c={lit ? "#ffb36b" : "#241f1a"} />
  </group>
);

/** Pohon gelap di tepi kamp (S5): batang + 2 tajuk gelap. */
const DarkTree: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 1.2, 0]} s={[0.18, 0.26, 2.4, 0]} c="#1a1410" seg={8} />
    <Cone p={[0, 3.4, 0]} s={[1.4, 2.6, 1.4]} c="#141a12" seg={8} />
    <Cone p={[0, 4.6, 0]} s={[1.0, 1.8, 1.0]} c="#10140e" seg={8} />
  </group>
);

/** Tiang bendera kamp: tiang + bendera Austria (merah-putih-merah)
 *  yang berkibar ke arah angin yang sama sepanjang video.
 *  halfMast 0..1 = bendera turun setengah tiang (S12). */
const FlagPole: React.FC<{ x: number; z: number; local: number; s?: number; halfMast?: number }> = ({ x, z, local, s = 1, halfMast = 0 }) => {
  const flutter = Math.sin(local * 0.12) * 0.08;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[0, 2.2, 0]} s={[0.07, 0.09, 4.4, 0]} c={WOOD_DARK} seg={8} />
      <Sph p={[0, 4.5, 0]} s={[0.12, 0.12, 0.12]} c="#d8b25a" />
      <group position={[0, 4.0 - halfMast * 1.1, 0]} rotation={[0, 0, flutter]}>
        <B p={[0.55, 0, 0]} s={[1.1, 0.55, 0.04]} c="#c23a12" />
        <B p={[0.55, 0, 0.02]} s={[1.1, 0.18, 0.05]} c="#f5f2ea" />
      </group>
    </group>
  );
};

/** Meriam lapangan (fig3 anatomy): laras + moncong + kilat + 2 cincin
 *  penguat + cascabel + vent + 2 trunnion + 2 papan carriage + as +
 *  2 roda besar berjari-jari + ekor + 4 bola meriam + tong bubuk.
 *  fire 0..1 = sudah menembak (kilat + asap); recoil 0..1 = carriage
 *  mundur ke BELAKANG + roda berputar mundur (arah jelas). */
const Cannon: React.FC<{ x: number; z: number; local: number; s?: number; fire?: number; recoil?: number }> = ({ x, z, local, s = 1, fire = 0, recoil = 0 }) => {
  const back = recoil * 0.9;
  const wheelSpin = -recoil * 2.4;
  return (
    <group position={[x - back, 0, z]} scale={[s, s, s]}>
      {/* 2 papan carriage + ekor */}
      <B p={[0, 0.7, 0.45]} s={[2.0, 0.5, 0.14]} c={WOOD_MID} r={[0, 0, 0.08]} />
      <B p={[0, 0.7, -0.45]} s={[2.0, 0.5, 0.14]} c={WOOD_MID} r={[0, 0, 0.08]} />
      <B p={[-1.3, 0.45, 0]} s={[0.9, 0.18, 0.9]} c={WOOD_MID} r={[0, 0, -0.25]} />
      {/* as + 2 roda besar berjari-jari, berputar mundur saat recoil */}
      <Cyl p={[0.1, 0.55, 0]} s={[0.09, 0.09, 1.3, 0]} c={IRON} seg={8} r={[Math.PI / 2, 0, 0]} />
      {[0.62, -0.62].map((wz, i) => (
        <group key={i} position={[0.1, 0.55, wz]} rotation={[0, 0, wheelSpin]}>
          <Cyl p={[0, 0, 0]} s={[0.55, 0.55, 0.1, 0]} c={WOOD_DARK} seg={16} r={[Math.PI / 2, 0, 0]} />
          <B p={[0, 0, 0.06]} s={[1.0, 0.08, 0.04]} c="#8a6a3a" />
          <B p={[0, 0, 0.06]} s={[0.08, 1.0, 0.04]} c="#8a6a3a" />
          <B p={[0, 0, 0.06]} s={[0.72, 0.08, 0.04]} c="#8a6a3a" r={[0, 0, 0.78]} />
          <B p={[0, 0, 0.06]} s={[0.72, 0.08, 0.04]} c="#8a6a3a" r={[0, 0, -0.78]} />
          <Cyl p={[0, 0, 0]} s={[0.12, 0.12, 0.14, 0]} c="#55554e" seg={8} r={[Math.PI / 2, 0, 0]} />
        </group>
      ))}
      {/* laras meriam + 2 cincin penguat + moncong + cascabel + vent */}
      <Cyl p={[0.7, 1.15, 0]} s={[0.16, 0.22, 1.9, 0]} c="#55554e" seg={12} r={[0, 0, Math.PI / 2 - 0.06]} />
      {/* rim cahaya bulan di atas laras supaya siluet terbaca di malam */}
      <B p={[0.7, 1.36, 0]} s={[1.9, 0.05, 0.08]} c="#cfe0ea" />
      <Cyl p={[1.55, 1.2, 0]} s={[0.24, 0.24, 0.14, 0]} c={IRON} seg={12} r={[0, 0, Math.PI / 2]} />
      <Cyl p={[0.3, 1.12, 0]} s={[0.25, 0.25, 0.12, 0]} c={IRON} seg={12} r={[0, 0, Math.PI / 2]} />
      <Sph p={[-0.35, 1.08, 0]} s={[0.14, 0.14, 0.14]} c={IRON} />
      <Cyl p={[0.55, 1.32, 0]} s={[0.04, 0.04, 0.12, 0]} c="#8a7a5a" seg={6} />
      {/* 2 trunnion */}
      <Cyl p={[0.7, 1.15, 0.5]} s={[0.1, 0.1, 0.18, 0]} c={IRON} seg={8} r={[Math.PI / 2, 0, 0]} />
      <Cyl p={[0.7, 1.15, -0.5]} s={[0.1, 0.1, 0.18, 0]} c={IRON} seg={8} r={[Math.PI / 2, 0, 0]} />
      {/* kilat moncong saat menembak */}
      {fire > 0.05 && (
        <group position={[1.95, 1.22, 0]}>
          <Cone p={[0.35, 0, 0]} s={[0.3, 0.9, 0.3]} c="#ffd94a" r={[0, 0, -Math.PI / 2]} seg={6} />
          <Sph p={[0.5, 0, 0]} s={[0.35 * fire, 0.35 * fire, 0.35 * fire]} c="#ff7a2e" op={0.85} />
        </group>
      )}
      {/* 4 bola meriam + tong bubuk di samping */}
      {[0, 1, 2, 3].map((i) => (
        <Sph key={i} p={[-1.8 + (i % 2) * 0.35, 0.14, 1.1 + Math.floor(i / 2) * 0.35]} s={[0.14, 0.14, 0.14]} c={IRON} />
      ))}
      <Barrel3D x={-1.9} z={-1.2} s={0.55} />
      {void local}
    </group>
  );
};

/** Kilat tembakan di kamp (S6): kilat moncong KECIL di moncong musket —
 *  kerucut pipih ke arah tembak + cakram glow menghadap kamera, bukan
 *  bola besar yang melayang. Ronde 2: bola (r 0.6) diganti burst r ~0.3,
 *  posisi dipindah tepat ke moncong 2D (x 0 / 1.1, y 1.7, z -1), dan
 *  render null bila on < 0.3 supaya tidak ada sisa bola saat kilat mati.
 *  dir +1 = kilat mengarah ke kanan, -1 = ke kiri. */
const FlashGlow: React.FC<{ x: number; z: number; on: number; dir?: number; y?: number }> = ({ x, z, on, dir = 1, y = 1.7 }) => {
  if (on < 0.3) return null;
  return (
    <group position={[x, y, z]}>
      <mesh position={[0.26 * dir, 0, 0]} rotation={[0, 0, dir > 0 ? -Math.PI / 2 : Math.PI / 2]} material={basic("#ffd94a", 0.95)}>
        <coneGeometry args={[0.14, 0.5, 6]} />
      </mesh>
      <Disc p={[0, 0, 0.06]} s={0.2} c="#ffffff" op={0.9} />
      <Disc p={[0, 0, 0.04]} s={0.32} c="#ffd94a" op={0.4} />
    </group>
  );
};

/** Gagak (S11): terbang melintasi kamp yang hancur — jalur jelas kiri
 *  ke kanan, busur naik-turun satu kali (bukan osilasi). */
const Crow: React.FC<{ local: number }> = ({ local }) => {
  const t = Math.max(0, Math.min(1, local / 120));
  const x = -7 + t * 14;
  const y = 7.5 - Math.sin(t * Math.PI) * 1.2;
  const flap = t < 1 ? Math.sin(t * Math.PI * 10) * 0.35 : 0;
  return (
    <group position={[x, y, -14]}>
      <B p={[-0.22, 0, 0]} s={[0.44, 0.05, 0.1]} c="#141210" r={[0, 0, 0.4 + flap]} />
      <B p={[0.22, 0, 0]} s={[0.44, 0.05, 0.1]} c="#141210" r={[0, 0, -0.4 - flap]} />
      <Sph p={[0, 0, 0]} s={[0.12, 0.1, 0.1]} c="#141210" />
    </group>
  );
};

/** Jejak recoil meriam di tanah (S7): dua garis gelap ke belakang. */
const RecoilTrack: React.FC<{ on: number }> = ({ on }) => (
  <group>
    <B p={[-2.2, 0.05, 0.5]} s={[1.6, 0.04, 0.16]} c="#2e2114" op={0.7 * on} />
    <B p={[-2.2, 0.05, -0.5]} s={[1.6, 0.04, 0.16]} c="#2e2114" op={0.7 * on} />
  </group>
);

/** Riak sungai di titik penyeberangan (S4): cincin yang membesar dari
 *  kaki yang mengarungi — membesar satu arah, lalu hilang. */
const Ripple: React.FC<{ x: number; z: number; local: number; delay: number }> = ({ x, z, local, delay }) => {
  const t = Math.max(0, Math.min(1, (local - delay) / 24));
  if (t <= 0) return null;
  return (
    <mesh position={[x, 0.09, z]} rotation={[-Math.PI / 2, 0, 0]} material={basic("#5a7a96", 0.5 * (1 - t), THREE.DoubleSide)}>
      <ringGeometry args={[0.5 * t + 0.05, 0.6 * t + 0.1, 32]} />
    </mesh>
  );
};

const CFGS: Cfg[] = [
  // S1 hook malam: langit biru dalam, bulan, kamp + sungai + kota
  { skyTop: "#0a1224", skyHor: "#1d2a44", fog: "#101a2a", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 1.15, amb: 1.1, fogNear: 26, fogFar: 90 },
  // S2 baris masuk siang-malam: tepi sungai Timis
  { skyTop: "#0e1a34", skyHor: "#2a3a5a", fog: "#16243a", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.2, 14], camLook: [0, 1.8, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 1.2, amb: 1.1, fogNear: 26, fogFar: 90 },
  // S3 schnapps malam: api unggun + gerobak pedagang
  { skyTop: "#0a1224", skyHor: "#1d2a44", fog: "#101a2a", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.0, -5], fov: 46, dirColor: "#ffb36b", dirPos: [6, 10, 8], dirInt: 1.0, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S4 penyeberangan malam: sungai depan menonjol
  { skyTop: "#0a1224", skyHor: "#1d2a44", fog: "#101a2a", sunPos: [-7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.0, 14], camLook: [0, 1.6, -2], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 1.15, amb: 1.1, fogNear: 26, fogFar: 90 },
  // S5 tembakan malam: pepohonan gelap di belakang
  { skyTop: "#0a1224", skyHor: "#1d2a44", fog: "#101a2a", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 1.15, amb: 1.1, fogNear: 26, fogFar: 90 },
  // S6 saling tembak malam: kamp + kilatan
  { skyTop: "#0a1224", skyHor: "#1d2a44", fog: "#101a2a", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 1.15, amb: 1.1, fogNear: 26, fogFar: 90 },
  // S7 meriam malam: api unggun + meriam
  { skyTop: "#0a1224", skyHor: "#1d2a44", fog: "#101a2a", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.0, -5], fov: 46, dirColor: "#ffb36b", dirPos: [6, 10, 8], dirInt: 1.0, amb: 0.9, fogNear: 26, fogFar: 90 },
  // S8 kaisar jatuh malam: tanah lapang + tenda
  { skyTop: "#0a1224", skyHor: "#1d2a44", fog: "#101a2a", sunPos: [7, 12, -55], sunR: 2.2, sunColor: "#e8eaf2", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c9d4ff", dirPos: [6, 12, 8], dirInt: 1.15, amb: 1.1, fogNear: 26, fogFar: 90 },
  // S9 di balik peta: langit cerah + tanah tenang
  { skyTop: "#2a5a8a", skyHor: "#b8d0ec", fog: "#7a9ab8", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 26, fogFar: 90 },
  // S10 di balik foto: interior gelap hangat
  { skyTop: "#1a1410", skyHor: "#2a2018", fog: "#241c14", sunPos: [-8, 12, -55], sunR: 1.5, sunColor: "#f2a93b", camPos: [0, 3.0, 12], camLook: [0, 1.4, -4], fov: 46, dirColor: "#ffb36b", dirPos: [4, 10, 6], dirInt: 1.3, amb: 0.9, fogNear: 22, fogFar: 80 },
  // S11 fajar dingin: kamp hancur, cahaya abu dingin
  { skyTop: "#3a4a5a", skyHor: "#b8c4cc", fog: "#6a7a8a", sunPos: [6, 5, -55], sunR: 3.0, sunColor: "#d8e2ea", camPos: [0, 3.4, 14], camLook: [0, 2.0, -5], fov: 46, dirColor: "#cfe0ea", dirPos: [6, 10, 6], dirInt: 1.2, amb: 1.0, fogNear: 26, fogFar: 90 },
  // S12 fajar hangat: end card, bendera setengah tiang
  { skyTop: "#4a3a4a", skyHor: "#e8b36b", fog: "#8a6a4a", sunPos: [6, 6, -55], sunR: 3.2, sunColor: "#f2a93b", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.4, amb: 1.0, fogNear: 26, fogFar: 90 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars extra />
    <Ground3Strips />
    <RiverShimmer local={local} />
    <TownSilhouette x={0} z={-11} s={1.0} />
    <Tent x={-3.8} z={-6} s={1.0} rot={0.15} />
    <Tent x={3.8} z={-6} s={1.0} rot={-0.15} />
    <Tent x={0} z={-9} s={0.9} rot={0} />
    <Campfire x={0} z={-2} local={local} s={1.1} />
    <Smoke x={0} y={1.2} z={-2} local={local} s={0.7} />
    {/* Ronde fix visual 1 Des 2026 (bill: kaki prajurit kiri S1
        terlihat berdiri DI ATAS tong): tong kiri dimundurkan ke
        z -2.2 (dulu -0.5) — kini lebih kecil + lebih tinggi di frame,
        jelas DI BELAKANG prajurit; kaki prajurit menapak di tanah
        terbuka di depannya. */}
    <Barrel3D x={-1.6} z={-2.2} s={1.1} />
    <Barrel3D x={1.9} z={0} s={1.0} />
    <FlagPole x={5.8} z={-4} local={local} s={1.0} />
    <Rock x={-3.2} z={2.5} s={1.2} />
    <Rock x={3.0} z={2} s={0.9} />
    <Parapet />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground3Strips />
    <RiverShimmer local={local} />
    <TownSilhouette x={0} z={-11} s={1.0} />
    <Tent x={-3.6} z={-6} s={1.0} rot={0.1} />
    <Tent x={3.8} z={-7} s={1.0} rot={-0.1} />
    <Campfire x={-1.5} z={-3} local={local} s={0.9} />
    <Smoke x={-1.5} y={1.0} z={-3} local={local} s={0.6} />
    <FlagPole x={5.8} z={-4} local={local} s={1.0} />
    <Barrel3D x={2.0} z={0.5} s={1.0} />
    <Parapet />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground3Strips />
    <RiverShimmer local={local} />
    <Tent x={-3.8} z={-6} s={1.0} rot={0.15} />
    <Tent x={3.8} z={-6} s={1.0} rot={-0.15} />
    <Campfire x={0} z={-2} local={local} s={1.1} />
    <Smoke x={0} y={1.2} z={-2} local={local} s={0.7} />
    <Cart x={-1.6} z={-1} local={local} s={1.0} />
    <Barrel3D x={1.9} z={0.5} s={1.0} />
    {/* Ronde fix visual 1 Des 2026 (bill: segitiga oranye di tepi
        kiri S3, potongan prop tidak kebaca): obor digeser ke kanan
        (x -4.2 -> -3.5) — tiang + lidah api kini utuh di dalam frame,
        bukan cuma ujung api terpotong tepi. */}
    <TorchPole x={-3.5} z={-3} local={local} s={1.0} />
    <Parapet />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars />
    <Ground3Strips />
    <RiverShimmer local={local} />
    <Ripple x={-1} z={6.5} local={local} delay={10} />
    <Ripple x={0.5} z={6.5} local={local} delay={45} />
    <Ripple x={2} z={6.5} local={local} delay={80} />
    <TownSilhouette x={0} z={-11} s={1.0} />
    <Tent x={-3.8} z={-6} s={1.0} rot={0.15} />
    <Tent x={3.8} z={-6} s={1.0} rot={-0.15} />
    <Campfire x={0} z={-2} local={local} s={1.0} />
    <Smoke x={0} y={1.2} z={-2} local={local} s={0.6} />
    {/* benteng darurat dari tong-tong di sekitar tong pusat */}
    <Barrel3D x={1.8} z={0.5} s={1.2} />
    <Barrel3D x={2.6} z={-0.6} s={1.0} />
    <Barrel3D x={0.8} z={-0.8} s={1.0} />
    <Parapet />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  const flare = local >= 60 && local < 90 ? 1.5 : 1;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Stars extra />
      <Ground3Strips />
      <RiverShimmer local={local} />
      <DarkTree x={-6} z={-9} s={1.2} />
      <DarkTree x={-3.5} z={-10} s={1.0} />
      <DarkTree x={5.5} z={-9} s={1.1} />
      <DarkTree x={3} z={-11} s={0.9} />
      <Tent x={-3.8} z={-6} s={1.0} rot={0.15} />
      <Tent x={3.8} z={-6} s={1.0} rot={-0.15} />
      <Campfire x={0} z={-2} local={local} s={1.0} flare={flare} />
      <Smoke x={0} y={1.2} z={-2} local={local} s={0.7} />
      <Barrel3D x={1.9} z={0.8} s={1.1} />
      <Parapet />
    </group>
  );
};

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Kilatan moncong bergantian kiri-kanan, jendela waktu eksplisit.
  // Ronde 2: jendela 3D DISELARASKAN dengan kilat 2D di Video42
  // (mulai 20/75 kiri, 45/100 kanan, 20 f) supaya kilat 3D tidak
  // muncul 5 f lebih dulu sebagai bola sendirian; asap ekstra di
  // kiri/kanan dihapus — tinggal 1 kolom asap di atas api (2 wisp).
  const flashL = (local >= 20 && local < 40) || (local >= 75 && local < 95) ? 1 : 0;
  const flashR = (local >= 45 && local < 65) || (local >= 100 && local < 120) ? 1 : 0;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Stars extra />
      <Ground3Strips />
      <RiverShimmer local={local} />
      <Tent x={-3.8} z={-6} s={1.0} rot={0.15} />
      <Tent x={3.8} z={-6} s={1.0} rot={-0.15} />
      <Campfire x={0} z={-2} local={local} s={1.0} flare={1.3} />
      <Smoke x={0} y={1.2} z={-2} local={local} s={0.7} />
      <FlashGlow x={0} z={-1} on={flashL} dir={1} />
      <FlashGlow x={1.1} z={-1} on={flashR} dir={-1} />
      <Barrel3D x={1.9} z={0.8} s={1.1} />
      <Parapet />
    </group>
  );
};

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Linstock menyentuh vent di local 40; tembakan di local 45; recoil
  // ke BELAKANG selama 8 frame setelahnya; asap besar mengepul.
  const fired = local >= 45 ? 1 : 0;
  const recoil = local >= 45 ? Math.min(1, (local - 45) / 8) : 0;
  const flash = local >= 45 && local < 55 ? 1 - (local - 45) / 10 : 0;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Stars />
      <Ground3Strips />
      <RiverShimmer local={local} />
      <Tent x={-3.8} z={-7} s={1.0} rot={0.15} />
      <Campfire x={-2.2} z={-2} local={local} s={0.9} />
      <TorchPole x={3.4} z={-1.5} local={local} s={1.0} />
      <Cannon x={1.2} z={-1} local={local} s={1.3} fire={flash} recoil={recoil} />
      <RecoilTrack on={fired} />
      {fired > 0 && <Smoke x={3.6} y={1.2} z={-2} local={local - 45} s={1.4} />}
      <Smoke x={-2.2} y={1.0} z={-2} local={local} s={0.6} />
      <FlagPole x={5.8} z={-4} local={local} s={1.0} />
      <Parapet />
    </group>
  );
};

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Debu naik di titik kaisar jatuh, setelah local 50.
  const dust = local >= 50 ? Math.min(1, (local - 50) / 12) : 0;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Stars extra />
      <Ground3Strips />
      <RiverShimmer local={local} />
      <TownSilhouette x={0} z={-11} s={1.0} />
      <Tent x={-4.0} z={-6} s={1.0} rot={0.15} />
      <Tent x={4.0} z={-7} s={0.9} rot={-0.15} />
      <Campfire x={-3.5} z={-2} local={local} s={0.9} />
      <Smoke x={-3.5} y={1.0} z={-2} local={local} s={0.6} />
      <Barrel3D x={-1.9} z={0.5} s={1.0} />
      {dust > 0 && (
        <>
          <Sph p={[0.5, 0.4 + dust * 0.5, 0]} s={[0.7 * dust, 0.5 * dust, 0.7 * dust]} c="#8a7a5a" op={0.4 * (1 - dust * 0.5)} />
          <Sph p={[-0.3, 0.3 + dust * 0.4, 0.5]} s={[0.5 * dust, 0.4 * dust, 0.5 * dust]} c="#8a7a5a" op={0.35 * (1 - dust * 0.5)} />
        </>
      )}
      <Parapet />
    </group>
  );
};

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground3Strips />
    <TownSilhouette x={0} z={-11} s={1.0} />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground3Strips />
    <B p={[0, 2.5, -8]} s={[16, 5, 0.6]} c="#3a2a1a" />
    <B p={[0, 5.2, -8]} s={[16, 0.4, 0.8]} c="#5a3a1a" />
    {/* Halo cahaya dingin di belakang bingkai foto. */}
    <Disc p={[0, 3.2, -7.6]} s={3.2} c="#9fc4e0" op={0.1} />
    <TorchPole x={-3.8} z={-5} local={local} s={1.0} />
    <TorchPole x={3.8} z={-5} local={local} s={1.0} />
    <B p={[0, 0.06, 1.5]} s={[5, 0.08, 7]} c="#123a5c" />
    <Parapet tone="#1e212b" />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground3Strips />
    <RiverShimmer local={local} />
    <TownSilhouette x={0} z={-11} s={1.0} lit={false} />
    {/* tenda mengendur + satu tenda roboh */}
    <Tent x={-3.8} z={-6} s={1.0} rot={0.15} sag lit={false} />
    <Tent x={3.8} z={-6} s={0.9} rot={-0.4} sag lit={false} />
    {/* bara api tinggal sisa: 3 bara bertumpuk + glow redup di tanah
        TERBUKA di kiri tong tergeletak. Ronde fix visual 1 Des 2026
        (bill: blob merah kecil di ujung tong S11, ambigu): dulu 2
        bara datar di (0,-2) menempel ujung tong, terbaca blob merah;
        kini tumpukan bara di x -0.72 (jauh dari ujung tong) + glow
        oranye redup di bawahnya, jelas kebaca sebagai sisa bara api. */}
    <Sph p={[-0.9, 0.1, -2]} s={[0.28, 0.14, 0.28]} c="#c23a12" />
    <Sph p={[-0.55, 0.12, -1.85]} s={[0.22, 0.12, 0.22]} c="#e85d1f" />
    <Sph p={[-0.72, 0.16, -2.1]} s={[0.16, 0.1, 0.16]} c="#ffd94a" />
    <mesh position={[-0.72, 0.05, -1.95]} rotation={[-Math.PI / 2, 0, 0]} material={basic("#ff7a2e", 0.14, THREE.DoubleSide)}>
      <circleGeometry args={[0.9, 32]} />
    </mesh>
    {/* asap tipis naik dari bara (x ikut tumpukan bara) */}
    <Smoke x={-0.72} y={0.4} z={-2} local={local} s={0.5} />
    {/* tong tergeletak miring di reruntuhan kamp, rim fajar dingin */}
    <Barrel3D x={1.5} z={2.0} s={1.3} lying y={0.45} rim="#cfe0ea" />
    <Barrel3D x={-2.5} z={1.9} s={0.9} lying y={0.32} rim="#cfe0ea" />
    {/* puing di tanah: musket jatuh, topi tricorn, roda gerobak patah, papan.
        Ronde 3: semua puing dipindah ke z < 2.5 (tanah kamp kering) —
        sebelumnya musket/papan/roda di z 3.0-4.0, di atas pita sungai,
        sehingga tampak mengapung di air. */}
    <B p={[-1.2, 0.1, 2.2]} s={[1.6, 0.08, 0.12]} c="#6a4a2a" r={[0, 0.5, 0.06]} />
    <B p={[-1.2, 0.14, 2.2]} s={[0.7, 0.06, 0.06]} c="#2a2a26" r={[0, 0.5, 0.06]} />
    <Cone p={[-3.6, 0.15, 2.3]} s={[0.5, 0.3, 0.5]} c="#1a1a22" seg={10} />
    <Cyl p={[3.4, 0.12, 2.3]} s={[0.55, 0.55, 0.1, 0]} c="#4a3a26" seg={16} r={[Math.PI / 2, 0, 0]} />
    <B p={[3.4, 0.12, 2.3]} s={[1.0, 0.07, 0.05]} c="#6a4a2a" />
    <B p={[0.2, 0.08, 1.6]} s={[1.1, 0.07, 0.3]} c="#5a4632" r={[0, 0.4, 0]} />
    <Rock x={-3.2} z={2.2} s={1.2} />
    <Rock x={3.0} z={2} s={0.9} />
    <Crow local={local} />
    <Parapet tone="#2a2f36" />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Bendera turun setengah tiang selama adegan (halfMast 0 -> 1).
  const halfMast = Math.min(1, local / 60);
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Stars />
      <Ground3Strips />
      <RiverShimmer local={local} />
      <TownSilhouette x={0} z={-11} s={1.0} />
      <Tent x={-3.8} z={-6} s={1.0} rot={0.15} />
      <Tent x={3.8} z={-6} s={1.0} rot={-0.15} />
      <Campfire x={0} z={-2} local={local} s={1.0} />
      <Smoke x={0} y={1.2} z={-2} local={local} s={0.7} />
      <FlagPole x={5.8} z={-4} local={local} s={1.0} halfMast={halfMast} />
      <Parapet />
    </group>
  );
};

const WORLDS: React.FC<{ local: number; cfg: Cfg }>[] = [
  Scene1World, Scene2World, Scene3World, Scene4World, Scene5World,
  Scene6World, Scene7World, Scene8World, Scene9World, Scene10World,
  Scene11World, Scene12World,
];

const Inner: React.FC<{ scene: number; local: number }> = ({ scene, local }) => {
  const { camera, advance } = useThree();
  const cfg = CFGS[scene];
  const World = WORLDS[scene];
  const [warmHandle] = useState(() => delayRender("karansebes warmup"));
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
      {/* Ronde 2: lampu dinaikkan agresif (x1.3 + hemisphere 0.85) karena
          Lambert malam hampir tidak menangkap cahaya; langit (basic)
          dan karakter DOM tidak terpengaruh. */}
      <ambientLight intensity={cfg.amb * 1.3} color="#fff4e0" />
      <hemisphereLight args={["#cfe4ff", "#8a6a4a", 0.85]} />
      <directionalLight position={cfg.dirPos} color={cfg.dirColor} intensity={cfg.dirInt * 1.3} />
      <World local={local} cfg={cfg} />
    </group>
  );
};

/** Dunia 3D untuk satu adegan. Dipakai Video42 di bawah overlay karakter. */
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
