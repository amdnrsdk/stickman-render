// world3d.tsx — DUNIA 3D Anglo-Zanzibar War (Video26, History Rush #17).
// Pola dari v25/world3d.tsx: ThreeCanvas Remotion + three.js,
// kamera LOCKED-OFF per adegan (aturan kamera bill 28 Nov — tidak ada
// drift kamera 3D sama sekali; satu-satunya gerakan kamera adalah
// 2 push-in di wrapper 2D Video26.tsx).
// Semua prop dibangun dari kode (box/cone/cylinder/sphere + tekstur
// canvas prosedural). TIDAK ADA prop GLB Kenney (folder public/bridge/
// tidak ada). Karakter 2D bean-head tetap overlay DOM di depan
// canvas ini (lihat Video26.tsx); titik pijakan karakter ada di z = 0.
// Lokasi: pelabuhan + istana Sultan, Zanzibar Town, 27 Agustus 1896.
// Palet komplementer KONSISTEN: laut turquoise #1F8A8C lawan api coral
// #E4572E. Motif yang diulang: MENARA JAM (09:00 di S1, 09:02 di S6,
// 09:40 di S7, kembali 09:00 di S9) + BENDERA MERAH (naik S2,
// menantang S4, turun S7/S8) + lima kapal perang Inggris.
// Acuan anatomy: fig1 kapal perang 1896 (72 bagian), fig2 artileri
// Khalid (76 bagian), fig3 istana + pelabuhan (71 bagian). Acuan
// Hairline: zanzibar-clock.js (jam 09:00->09:40, bendera turun).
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

/** Tanjung jauh di seberang teluk: tiga punggung membulat. Dipakai
 *  sebagai siluet senja di S9 (tanpa pohon — Zanzibar datar). */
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
/* Prop Zanzibar — semua dibangun dari kode.                           */
/* Motif: JAM (menara jam 09:00 -> 09:02 -> 09:40 -> 09:00) +          */
/* BENDERA MERAH (naik S2, menantang S4, turun S7/S8) + lima kapal     */
/* perang Inggris di laut turquoise.                                   */
/* Acuan anatomy: fig1 kapal perang Inggris 1896 (72 bagian), fig2     */
/* artileri Khalid (76 bagian), fig3 istana + pelabuhan (71 bagian).   */
/* Acuan Hairline: zanzibar-clock.js (jam 09:00->09:40, bendera turun).*/
/* ------------------------------------------------------------------ */

const METAL = "#3a3a34";
const BRASS = "#c9a13a";
const PALACE_W = "#f2ead8";
const TEAK = "#4a3220";

const seaTex = () =>
  canvasTex("sea26", 256, 256, (g) => {
    g.fillStyle = "#1f8a8c";
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "rgba(255,255,255,0.25)";
    g.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      g.beginPath();
      const y = 20 + i * 30;
      for (let x = 0; x <= 256; x += 16) g.lineTo(x, y + Math.sin(x * 0.05 + i) * 4);
      g.stroke();
    }
  });

/** Tekstur batu dermaga abu-abu (bukan tanah cokelat dataran tinggi). */
const stoneTex = () =>
  canvasTex("stone26", 256, 256, (g) => {
    g.fillStyle = "#9a938a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(77);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = r() < 0.5 ? "#8a8378" : "#a89f94";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    g.strokeStyle = "#7a7268";
    g.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.moveTo(0, 64 * (i + 1));
      g.lineTo(256, 64 * (i + 1));
      g.stroke();
    }
  });

/** Batu kecil (dipakai GroundScatter di kepala file). */
const Rock: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <Sph p={[x, 0.12 * s, z]} s={[0.4 * s, 0.24 * s, 0.32 * s]} c="#8a8a82" />
);

/** Lidah api segitiga (teardrop sederhana, dua lapis): api harus
 *  terbaca sebagai api, bukan gumpalan warna (aturan bill 29 Nov). */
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

/** Api unggun kecil: kayu bersilang + lidah api + batu. */
const Campfire: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => {
  const fl = 1 + Math.sin(local * 0.25) * 0.12;
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <Cyl p={[-0.3, 0.15, 0]} s={[0.08, 0.08, 0.9, 0]} c={TEAK} r={[0, 0, Math.PI / 2 - 0.3]} seg={6} />
      <Cyl p={[0.3, 0.15, 0]} s={[0.08, 0.08, 0.9, 0]} c={TEAK} r={[0, 0, Math.PI / 2 + 0.3]} seg={6} />
      <FlameTongue p={[0, 0.15, 0]} h={0.9 * fl} w={0.32} c="#e4572e" />
      <FlameTongue p={[0.15, 0.15, 0.1]} h={0.6 * fl} w={0.2} c="#e4572e" />
      <Sph p={[-0.5, 0.12, 0.3]} s={[0.18, 0.12, 0.15]} c="#8a8a82" />
      <Sph p={[0.5, 0.12, 0.3]} s={[0.18, 0.12, 0.15]} c="#8a8a82" />
    </group>
  );
};

/** Lentera amber berdenyut pelan (cahaya hangat S2/S8). */
const Lantern: React.FC<{ x: number; z: number; y?: number; local: number; s?: number }> = ({ x, z, y = 0, local, s = 1 }) => {
  const glow = 0.85 + Math.sin(local * 0.2) * 0.15;
  return (
    <group position={[x, y, z]} scale={[s, s, s]}>
      <Cyl p={[0, 0.3, 0]} s={[0.16, 0.2, 0.5, 0]} c="#2a2a26" seg={8} />
      <mesh position={[0, 0.3, 0]} material={new THREE.MeshBasicMaterial({ color: "#ffcf7a", fog: false, transparent: true, opacity: glow })}>
        <boxGeometry args={[0.22, 0.34, 0.22]} />
      </mesh>
      <Cyl p={[0, 0.62, 0]} s={[0.05, 0.16, 0.12, 0]} c="#2a2a26" seg={8} />
    </group>
  );
};

/** Laut turquoise + buih di garis pantai (z -10). */
const Sea: React.FC<{ local: number; z?: number }> = ({ local, z = -30 }) => {
  const tex = useMemo(() => {
    const t = seaTex();
    t.repeat.set(6, 2);
    return t;
  }, []);
  return (
    <group>
      <mesh position={[0, 0.06, z]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#1f8a8c", tex)}>
        <planeGeometry args={[140, 40]} />
      </mesh>
      <Disc p={[-4, 0.08, -11]} s={2.2} c="#e8f4f4" op={0.35} r={[-Math.PI / 2, 0, 0]} />
      <Disc p={[3, 0.08, -11.5]} s={1.8} c="#e8f4f4" op={0.3} r={[-Math.PI / 2, 0, 0]} />
      <Disc p={[0, 0.08, -12]} s={1.4} c="#ffffff" op={0.25} r={[-Math.PI / 2, 0, 0]} />
    </group>
  );
};

/** Kapal perang Inggris 1896 (cruiser): lambung gelap, 2 cerobong
 *  kuningan, 2 tiang, meriam haluan + buritan, bendera putih.
 *  Bergoyang pelan (bob + roll sinus dari `local`). */
const Warship: React.FC<{ x: number; z: number; local: number; s?: number; fire?: number }> = ({ x, z, local, s = 1, fire = 0 }) => {
  const bob = Math.sin(local * 0.05 + x) * 0.06;
  const roll = Math.sin(local * 0.04 + x) * 0.015;
  return (
    <group position={[x, bob, z]} rotation={[0, 0, roll]} scale={[s, s, s]}>
      <B p={[0, 0.5, 0]} s={[1.6, 0.7, 5.2]} c="#2a2a26" />
      <B p={[0, 0.5, 2.9]} s={[1.2, 0.6, 1.2]} c="#2a2a26" r={[0, Math.PI / 4, 0]} />
      <B p={[0, 0.95, 0]} s={[1.2, 0.3, 4.4]} c={METAL} />
      <B p={[0, 1.25, -0.6]} s={[0.9, 0.5, 1.6]} c="#e8e2d0" />
      <B p={[0, 1.25, 1.4]} s={[0.8, 0.4, 1.0]} c="#e8e2d0" />
      <Cyl p={[-0.25, 1.7, -0.2]} s={[0.22, 0.28, 0.9, 0]} c={BRASS} seg={10} />
      <Cyl p={[0.25, 1.7, -0.2]} s={[0.22, 0.28, 0.9, 0]} c={BRASS} seg={10} />
      <Cyl p={[-0.25, 2.2, -0.2]} s={[0.24, 0.24, 0.12, 0]} c="#2a2a26" seg={10} />
      <Cyl p={[0.25, 2.2, -0.2]} s={[0.24, 0.24, 0.12, 0]} c="#2a2a26" seg={10} />
      <Cyl p={[0, 2.2, 1.8]} s={[0.05, 0.07, 1.6, 0]} c={TEAK} seg={8} />
      <Cyl p={[0, 2.2, -1.8]} s={[0.05, 0.07, 1.6, 0]} c={TEAK} seg={8} />
      <B p={[0, 2.6, 1.8]} s={[0.7, 0.05, 0.05]} c={TEAK} />
      <B p={[0, 2.6, -1.8]} s={[0.7, 0.05, 0.05]} c={TEAK} />
      <B p={[0.35, 2.9, -1.8]} s={[0.5, 0.3, 0.02]} c="#f5f2ea" />
      <Cyl p={[0, 1.2, 2.2]} s={[0.16, 0.2, 0.5, 0]} c={METAL} r={[Math.PI / 2, 0, 0]} seg={10} />
      <Cyl p={[0, 1.35, 2.6]} s={[0.06, 0.08, 1.1, 0]} c={METAL} r={[Math.PI / 2 - 0.15, 0, 0]} seg={8} />
      <Cyl p={[0, 1.2, -2.2]} s={[0.16, 0.2, 0.5, 0]} c={METAL} r={[Math.PI / 2, 0, 0]} seg={10} />
      <Cyl p={[0, 1.35, -2.6]} s={[0.06, 0.08, 1.1, 0]} c={METAL} r={[Math.PI / 2 + 0.15, 0, 0]} seg={8} />
      {fire > 0 && (
        <group position={[0, 1.4, 3.3]}>
          <Sph p={[0, 0, 0]} s={[0.35, 0.35, 0.35]} c="#ffd94a" />
          <Sph p={[0, 0, 0.2]} s={[0.55, 0.55, 0.55]} c="#e4572e" op={0.7} />
        </group>
      )}
      <Sph p={[-0.25, 2.6, -0.2]} s={[0.3, 0.3, 0.3]} c="#c9c9c9" op={0.35} />
      <Sph p={[0.25, 2.6, -0.2]} s={[0.28, 0.28, 0.28]} c="#c9c9c9" op={0.3} />
    </group>
  );
};

/** Kapal meriam kecil (gunboat): 1 cerobong, 1 tiang, 1 meriam. */
const Gunboat: React.FC<{ x: number; z: number; local: number; s?: number; fire?: number }> = ({ x, z, local, s = 1, fire = 0 }) => {
  const bob = Math.sin(local * 0.06 + x * 2) * 0.06;
  return (
    <group position={[x, bob, z]} scale={[s, s, s]}>
      <B p={[0, 0.45, 0]} s={[1.2, 0.6, 3.6]} c="#2a2a26" />
      <B p={[0, 0.45, 2.0]} s={[0.9, 0.5, 0.9]} c="#2a2a26" r={[0, Math.PI / 4, 0]} />
      <B p={[0, 0.85, 0]} s={[0.9, 0.25, 3.0]} c={METAL} />
      <B p={[0, 1.1, -0.4]} s={[0.7, 0.4, 1.2]} c="#e8e2d0" />
      <Cyl p={[0, 1.5, -0.2]} s={[0.18, 0.22, 0.8, 0]} c={BRASS} seg={10} />
      <Cyl p={[0, 1.95, -0.2]} s={[0.2, 0.2, 0.1, 0]} c="#2a2a26" seg={10} />
      <Cyl p={[0, 1.9, 1.3]} s={[0.04, 0.06, 1.3, 0]} c={TEAK} seg={8} />
      <B p={[0.3, 2.4, 1.3]} s={[0.4, 0.25, 0.02]} c="#f5f2ea" />
      <Cyl p={[0, 1.05, 1.5]} s={[0.13, 0.16, 0.4, 0]} c={METAL} r={[Math.PI / 2, 0, 0]} seg={10} />
      <Cyl p={[0, 1.18, 1.85]} s={[0.05, 0.07, 0.9, 0]} c={METAL} r={[Math.PI / 2 - 0.15, 0, 0]} seg={8} />
      {fire > 0 && (
        <group position={[0, 1.25, 2.4]}>
          <Sph p={[0, 0, 0]} s={[0.28, 0.28, 0.28]} c="#ffd94a" />
          <Sph p={[0, 0, 0.15]} s={[0.45, 0.45, 0.45]} c="#e4572e" op={0.7} />
        </group>
      )}
      <Sph p={[0, 2.3, -0.2]} s={[0.24, 0.24, 0.24]} c="#c9c9c9" op={0.35} />
    </group>
  );
};

/** Istana Sultan (putih, 2 lantai + balkon). `ruin` = dinding miring
 *  + puing + asap (S6/S7/S9). */
const Palace: React.FC<{ x: number; z: number; local: number; s?: number; ruin?: boolean }> = ({ x, z, local, s = 1, ruin = false }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 1.6, 0]} s={[7, 3.2, 2.4]} c={ruin ? "#b8a894" : PALACE_W} />
    <B p={[0, 3.5, 0]} s={[7.4, 0.35, 2.8]} c={ruin ? "#8a7a62" : "#e8dcc0"} />
    <B p={[0, 4.1, 0]} s={[5.4, 1.4, 2.0]} c={ruin ? "#b8a894" : PALACE_W} />
    <B p={[0, 4.9, 0]} s={[5.8, 0.3, 2.4]} c={ruin ? "#8a7a62" : "#e8dcc0"} />
    {[-2.6, -1.3, 0, 1.3, 2.6].map((wx, i) => (
      <B key={i} p={[wx, 1.7, 1.25]} s={[0.7, 1.4, 0.1]} c="#2a241c" />
    ))}
    {[-1.8, 0, 1.8].map((wx, i) => (
      <B key={i} p={[wx, 4.1, 1.05]} s={[0.6, 1.0, 0.1]} c="#2a241c" />
    ))}
    <B p={[0, 0.9, 1.25]} s={[1.1, 1.8, 0.1]} c="#3a2a1a" />
    <B p={[0, 3.0, 1.5]} s={[3.2, 0.18, 0.9]} c="#e8dcc0" />
    {ruin && (
      <>
        <B p={[-2.2, 1.2, 1.6]} s={[1.8, 2.4, 0.4]} c="#a89878" r={[0, 0, 0.35]} />
        <B p={[2.4, 0.7, 1.5]} s={[1.4, 1.4, 0.5]} c="#a89878" r={[0, 0, -0.3]} />
        <Sph p={[-2.8, 0.3, 1.8]} s={[0.7, 0.4, 0.5]} c="#8a7a62" />
        <Sph p={[2.8, 0.25, 1.7]} s={[0.6, 0.35, 0.5]} c="#8a7a62" />
      </>
    )}
  </group>
);

/** Menara jam istana. `minutes` = menit sejak 09:00 (S1/S5/S9 = 0,
 *  S6 = 2, S7 = 40). Jarum dihitung deterministik dari `minutes`. */
const ClockTower: React.FC<{ x: number; z: number; minutes: number; s?: number; faceY?: number }> = ({ x, z, minutes, s = 1, faceY = 4.6 }) => {
  const minA = minutes * 6;
  const hrA = 270 + minutes * 0.5;
  const hand = (deg: number, len: number, w: number) => {
    const rad = (deg * Math.PI) / 180;
    const dx = (Math.sin(rad) * len) / 2;
    const dy = (Math.cos(rad) * len) / 2;
    return <B p={[dx, faceY + dy, 0.95]} s={[w, len, 0.06]} c="#241726" r={[0, 0, -rad]} />;
  };
  return (
    <group position={[x, 0, z]} scale={[s, s, s]}>
      <B p={[0, 2.8, 0]} s={[1.7, 5.6, 1.7]} c={PALACE_W} />
      <B p={[0, 5.7, 0]} s={[2.0, 0.3, 2.0]} c={BRASS} />
      <Disc p={[0, faceY, 0.88]} s={0.82} c="#241726" />
      <Disc p={[0, faceY, 0.9]} s={0.72} c="#f5f2ea" />
      {hand(minA, 0.55, 0.07)}
      {hand(hrA, 0.4, 0.09)}
      <Sph p={[0, faceY, 0.98]} s={[0.06, 0.06, 0.06]} c="#c23a12" />
    </group>
  );
};

/** Bendera merah Zanzibar di tiang. `raise` 1 = berkibar di atas
 *  (S2/S4), 0.15 = diturunkan (S8). Berkibar pelan dari `local`. */
const RedFlag: React.FC<{ x: number; z: number; local: number; raise?: number; y?: number; s?: number }> = ({ x, z, local, raise = 1, y = 0, s = 1 }) => {
  const wave = Math.sin(local * 0.08) * 0.06;
  const fy = 0.4 + raise * 2.2;
  return (
    <group position={[x, y, z]} scale={[s, s, s]}>
      <Cyl p={[0, 1.6, 0]} s={[0.05, 0.07, 3.4, 0]} c={TEAK} seg={8} />
      <Sph p={[0, 3.35, 0]} s={[0.09, 0.09, 0.09]} c={BRASS} />
      <B p={[0.5, fy, 0]} s={[0.95, 0.55, 0.04]} c="#c23a12" r={[0, 0, wave]} />
    </group>
  );
};

/** Meriam lapangan 12-pounder Khalid: roda kayu, laras ke arah laut,
 *  kilat moncong saat `fire` > 0. `tilt` = roboh miring (S6). */
const Cannon12: React.FC<{ x: number; z: number; local: number; s?: number; fire?: number; rot?: number; tilt?: number }> = ({ x, z, local, s = 1, fire = 0, rot = 0, tilt = 0 }) => (
  <group position={[x, 0, z]} rotation={[0, rot, tilt]} scale={[s, s, s]}>
    <Cyl p={[-0.55, 0.45, 0]} s={[0.45, 0.45, 0.12, 0]} c="#6a4a2a" r={[0, 0, Math.PI / 2]} seg={12} />
    <Cyl p={[0.55, 0.45, 0]} s={[0.45, 0.45, 0.12, 0]} c="#6a4a2a" r={[0, 0, Math.PI / 2]} seg={12} />
    <B p={[0, 0.7, 0]} s={[0.5, 0.5, 1.2]} c={TEAK} />
    <Cyl p={[0, 0.95, 0.6]} s={[0.11, 0.14, 1.5, 0]} c={METAL} r={[Math.PI / 2 - 0.08, 0, 0]} seg={12} />
    {fire > 0 && (
      <group position={[0, 1.05, 1.5]}>
        <Sph p={[0, 0, 0]} s={[0.3, 0.3, 0.3]} c="#ffd94a" />
        <Sph p={[0, 0, 0.15]} s={[0.45, 0.45, 0.45]} c="#e4572e" op={0.7} />
      </group>
    )}
  </group>
);

/** Senapan Maxim Khalid di tripod + perisai. */
const MaximGun: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[-0.3, 0.3, 0]} s={[0.04, 0.04, 0.9, 0]} c={TEAK} r={[0, 0, 0.5]} seg={6} />
    <Cyl p={[0.3, 0.3, 0]} s={[0.04, 0.04, 0.9, 0]} c={TEAK} r={[0, 0, -0.5]} seg={6} />
    <Cyl p={[0, 0.3, -0.3]} s={[0.04, 0.04, 0.9, 0]} c={TEAK} r={[0.5, 0, 0]} seg={6} />
    <Cyl p={[0, 0.75, 0.2]} s={[0.12, 0.12, 1.0, 0]} c={METAL} r={[Math.PI / 2 - 0.05, 0, 0]} seg={10} />
    <B p={[0, 0.75, -0.3]} s={[0.5, 0.4, 0.06]} c="#6a6a52" />
  </group>
);

/** Meriam perunggu abad ke-17 Khalid: laras pendek gemuk kuningan. */
const BronzeCannon: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[-0.5, 0.4, 0]} s={[0.4, 0.4, 0.1, 0]} c="#6a4a2a" r={[0, 0, Math.PI / 2]} seg={12} />
    <Cyl p={[0.5, 0.4, 0]} s={[0.4, 0.4, 0.1, 0]} c="#6a4a2a" r={[0, 0, Math.PI / 2]} seg={12} />
    <Cyl p={[0, 0.85, 0.4]} s={[0.2, 0.26, 1.1, 0]} c="#7a6a3a" r={[Math.PI / 2 - 0.1, 0, 0]} seg={12} />
    <Sph p={[0, 0.85, 1.0]} s={[0.24, 0.24, 0.24]} c="#7a6a3a" />
  </group>
);

/** Pohon palem: batang + 6 pelepah + kelapa, bergoyang pelan. */
const Palm: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => {
  const sway = Math.sin(local * 0.03 + x) * 0.03;
  return (
    <group position={[x, 0, z]} rotation={[0, 0, sway]} scale={[s, s, s]}>
      <Cyl p={[0, 1.4, 0]} s={[0.14, 0.22, 2.8, 0]} c="#6a4a2a" seg={8} />
      <Cyl p={[0.1, 2.6, 0]} s={[0.1, 0.14, 1.0, 0]} c="#6a4a2a" r={[0, 0, -0.2]} seg={8} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <group key={i} position={[0.2, 3.1, 0]} rotation={[0.5, 0, a]}>
            <B p={[0.9, 0, 0]} s={[1.8, 0.06, 0.32]} c="#3e6a2e" r={[0, 0, -0.5]} />
          </group>
        );
      })}
      <Sph p={[0.2, 3.0, 0]} s={[0.25, 0.2, 0.25]} c="#5a4a2a" />
    </group>
  );
};

/** Dermaga batu di garis pantai (z -10) + bollard. */
const HarbourWall: React.FC = () => (
  <group>
    <B p={[0, 0.35, -10]} s={[16, 0.7, 1.2]} c="#9a8a6a" />
    <B p={[0, 0.75, -10]} s={[16, 0.15, 1.3]} c="#b8a888" />
    {[-5, 0, 5].map((x, i) => (
      <Cyl key={i} p={[x, 1.0, -10]} s={[0.14, 0.18, 0.5, 0]} c={METAL} seg={8} />
    ))}
  </group>
);

/** Puing istana roboh: dinding miring + batu + bercak debu. */
const Rubble: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.5, 0]} s={[1.6, 1.0, 1.0]} c="#a89878" r={[0, 0.2, 0.25]} />
    <B p={[0.9, 0.3, 0.4]} s={[1.0, 0.6, 0.8]} c="#8a7a62" r={[0.3, 0.5, 0.1]} />
    <B p={[-0.8, 0.25, 0.5]} s={[0.9, 0.5, 0.7]} c="#b8a888" r={[0.1, -0.4, 0.15]} />
    <Sph p={[0, 0.15, 0.8]} s={[0.5, 0.25, 0.4]} c="#8a7a62" />
    <Disc p={[0, 0.05, 0.6]} s={1.6} c="#8a7a5a" op={0.3} r={[-Math.PI / 2, 0, 0]} />
  </group>
);

/** Kolom asap: 4 bola naik + hanyut pelan. */
const Smoke: React.FC<{ x: number; y?: number; z: number; local: number; s?: number }> = ({ x, y = 0, z, local, s = 1 }) => (
  <group position={[x, y, z]} scale={[s, s, s]}>
    {[0, 1, 2, 3].map((i) => (
      <Sph key={i} p={[drift(local, 0.25, 0.05, i * 1.7), 0.9 + i * 0.8 + Math.sin(local * 0.04 + i) * 0.12, -i * 0.2]} s={[0.55 + i * 0.2, 0.55 + i * 0.2, 0.55 + i * 0.2]} c="#6a6a62" op={0.32 - i * 0.05} />
    ))}
  </group>
);

/** Tiang kapal Glasgow yang tenggelam, miring keluar dari air —
 *  terlihat di atas air 18 tahun setelah tenggelam (RESEARCH.md). */
const GlasgowMasts: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[-0.4, 1.3, 0]} s={[0.1, 0.13, 3.2, 0]} c={TEAK} r={[0, 0, 0.35 + Math.sin(local * 0.03) * 0.02]} seg={8} />
    <Cyl p={[0.5, 1.0, -0.3]} s={[0.09, 0.12, 2.6, 0]} c={TEAK} r={[0, 0, -0.3]} seg={8} />
    <B p={[-0.75, 2.7, 0]} s={[0.9, 0.08, 0.08]} c={TEAK} r={[0, 0, 0.35]} />
    <B p={[-1.05, 2.85, 0]} s={[0.45, 0.3, 0.03]} c="#f5f2ea" r={[0, 0, 0.35]} />
    <Sph p={[0, 0.1, 0]} s={[1.1, 0.3, 0.7]} c="#2a2a26" />
    <Disc p={[0, 0.08, 0]} s={1.6} c="#e8f4f4" op={0.3} r={[-Math.PI / 2, 0, 0]} />
  </group>
);

/** Takhta emas Hamud: kursi tinggi + bantal merah + anak tangga. */
const Throne: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.5, 0]} s={[1.8, 1.0, 1.4]} c={BRASS} />
    <B p={[0, 1.6, -0.6]} s={[1.8, 2.4, 0.3]} c={BRASS} />
    <Sph p={[0, 2.9, -0.6]} s={[0.35, 0.3, 0.2]} c={BRASS} />
    <B p={[0, 1.05, 0.1]} s={[1.4, 0.25, 1.1]} c="#c23a12" />
    <B p={[-0.85, 1.2, 0]} s={[0.2, 0.4, 1.2]} c={BRASS} />
    <B p={[0.85, 1.2, 0]} s={[0.2, 0.4, 1.2]} c={BRASS} />
    <B p={[0, 0.15, 0.9]} s={[2.2, 0.3, 1.6]} c="#8a7a52" />
  </group>
);

/** Penjaga Zanzibar 3D kecil: fez merah + tombak (latar S2/S4). */
const Guard3D: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[-0.18, 0.35, 0]} s={[0.09, 0.11, 0.7, 0]} c="#2a1e10" seg={6} />
    <Cyl p={[0.18, 0.35, 0]} s={[0.09, 0.11, 0.7, 0]} c="#2a1e10" seg={6} />
    <Cyl p={[0, 1.05, 0]} s={[0.32, 0.38, 0.9, 0]} c="#8a8a6a" seg={10} />
    <B p={[0, 1.15, 0]} s={[0.7, 0.14, 0.1]} c="#c23a12" />
    <Sph p={[0, 1.75, 0]} s={[0.26, 0.28, 0.26]} c="#8a5a3a" />
    <Cyl p={[0, 2.0, 0]} s={[0.24, 0.28, 0.3, 0]} c="#c23a12" seg={10} />
    <Cyl p={[0.45, 1.2, 0]} s={[0.03, 0.03, 2.2, 0]} c={TEAK} seg={6} />
    <Cone p={[0.45, 2.35, 0]} s={[0.06, 0.25, 0]} c="#c9c9c9" seg={6} />
  </group>
);

/** Meja + dokumen ultimatum Inggris (S3): panel krem + kata ULTIMATUM
 *  + stempel merah (docTex dari kepala file). */
const UltimatumDoc: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <B p={[0, 0.75, 0]} s={[1.6, 0.12, 1.0]} c={TEAK} />
    <B p={[-0.7, 0.35, -0.4]} s={[0.1, 0.7, 0.1]} c={TEAK} />
    <B p={[0.7, 0.35, -0.4]} s={[0.1, 0.7, 0.1]} c={TEAK} />
    <B p={[-0.7, 0.35, 0.4]} s={[0.1, 0.7, 0.1]} c={TEAK} />
    <B p={[0.7, 0.35, 0.4]} s={[0.1, 0.7, 0.1]} c={TEAK} />
    <B p={[0, 0.85, 0]} s={[1.1, 0.06, 0.8]} c="#f5f2ea" map={docTex("ULTIMATUM", "#c23a12")} r={[-0.15, 0, 0]} />
  </group>
);

/** Detail dermaga (bukan rumput): peti + tong + batu, tersebar dari
 *  seed supaya tiap adegan tidak identik. Pita bawah frame (z 7.5-8)
 *  berisi peti + tong supaya paruh bawah tidak kosong (bug #7). */
const QuayScatter: React.FC<{ seed: number; count?: number }> = ({ seed, count = 8 }) => {
  const r = rng(seed);
  const items: { x: number; z: number; kind: number; s: number; rot: number }[] = [];
  for (let i = 0; i < count; i++) {
    items.push({ x: -3 + r() * 6, z: 0.5 + r() * 5.5, kind: r(), s: 0.7 + r() * 0.7, rot: r() * Math.PI });
  }
  return (
    <group>
      <Disc p={[-2, 0.05, 3]} s={1.8} c="#6a5a34" op={0.25} r={[-Math.PI / 2, 0, 0]} />
      <Disc p={[2, 0.05, 4.5]} s={1.5} c="#8a7a4a" op={0.25} r={[-Math.PI / 2, 0, 0]} />
      <B p={[-1.2, 0.35, 7.6]} s={[0.8, 0.7, 0.8]} c="#6a4a2a" r={[0, 0.4, 0]} />
      <B p={[1.1, 0.3, 8.0]} s={[0.7, 0.6, 0.7]} c="#7a5a34" r={[0, -0.3, 0]} />
      <Cyl p={[0.2, 0.35, 7.8]} s={[0.3, 0.34, 0.7, 0]} c="#5a4a2a" seg={10} />
      {items.map((it, i) =>
        it.kind < 0.4 ? (
          <B key={i} p={[it.x, 0.3 * it.s, it.z]} s={[0.6 * it.s, 0.6 * it.s, 0.6 * it.s]} c="#6a4a2a" r={[0, it.rot, 0]} />
        ) : it.kind < 0.7 ? (
          <Cyl key={i} p={[it.x, 0.3 * it.s, it.z]} s={[0.28 * it.s, 0.3 * it.s, 0.6 * it.s, 0]} c="#5a4a2a" seg={10} />
        ) : (
          <Rock key={i} x={it.x} z={it.z} s={it.s * 0.7} />
        )
      )}
    </group>
  );
};


const CFGS: Cfg[] = [
  // S1 hook fajar pelabuhan: laut turquoise, matahari emas, 5 kapal perang
  { skyTop: "#2a4a6a", skyHor: "#f2c94a", fog: "#8a9a8a", groundTex: stoneTex, groundColor: "#e8e0d0", sunPos: [7, 4, -55], sunR: 3.2, sunColor: "#f2c94a", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [8, 10, 6], dirInt: 1.6, amb: 1.1, fogNear: 26, fogFar: 90 },
  // S2 penobatan siang hangat: istana putih + bendera merah naik
  { skyTop: "#3a6a8a", skyHor: "#e8d8a8", fog: "#a8a080", groundTex: stoneTex, groundColor: "#e8e0d0", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 2.8, 12], camLook: [0, 1.0, -4], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.7, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S3 ultimatum pagi: kapal perang dekat + dokumen di dermaga
  { skyTop: "#2a5a8a", skyHor: "#c9d8e8", fog: "#8a9a8a", groundTex: stoneTex, groundColor: "#e8e0d0", sunPos: [8, 15, -55], sunR: 2.6, sunColor: "#f2ead8", camPos: [0, 2.6, 13], camLook: [0, 1.0, -4], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.6, amb: 1.0, fogNear: 26, fogFar: 90 },
  // S4 penolakan pagi: istana + artileri Khalid di depan
  { skyTop: "#3a6a8a", skyHor: "#e8d8a8", fog: "#a8a080", groundTex: stoneTex, groundColor: "#e8e0d0", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 2.8, 12], camLook: [0, 1.0, -4], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 12, 8], dirInt: 1.7, amb: 1.0, fogNear: 24, fogFar: 85 },
  // S5 bombardir: langit berasap, horizon coral api
  { skyTop: "#4a3a3a", skyHor: "#e4572e", fog: "#8a5a4a", groundTex: stoneTex, groundColor: "#e8e0d0", sunPos: [7, 6, -55], sunR: 3.0, sunColor: "#e4572e", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffb09e", dirPos: [8, 10, 6], dirInt: 1.6, amb: 0.9, fogNear: 24, fogFar: 85 },
  // S6 runtuh: istana roboh + asap + tiang Glasgow di air (tanah berdebu)
  { skyTop: "#5a4a3a", skyHor: "#d8a05a", fog: "#8a7a5a", groundTex: dirtTex, groundColor: "#e8e0d0", sunPos: [8, 12, -55], sunR: 2.6, sunColor: "#f2ead8", camPos: [0, 3.0, 13], camLook: [0, 1.0, -4], fov: 46, dirColor: "#ffe9b0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 0.95, fogNear: 24, fogFar: 85 },
  // S7 di balik peta: senja gelap + asap, cahaya dinaikkan supaya
  // prop di belakang peta tetap terbaca
  { skyTop: "#1a2440", skyHor: "#4a3a5a", fog: "#2a3048", groundTex: stoneTex, groundColor: "#e8e0d0", sunPos: [-8, 10, -55], sunR: 2.6, sunColor: "#e8e8d0", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#c9a06a", dirPos: [3, 12, 10], dirInt: 1.7, amb: 1.0, fogNear: 26, fogFar: 90 },
  // S8 takhta baru sore hangat: takhta emas + bendera turun (taman konsulat)
  { skyTop: "#2a5a7a", skyHor: "#f2c94a", fog: "#a89a6a", groundTex: () => grassTex("#7a7a42", "#5a5a30"), groundColor: "#e8e0d0", sunPos: [6, 8, -55], sunR: 3.0, sunColor: "#f2c94a", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffdf9e", dirPos: [6, 10, 6], dirInt: 1.6, amb: 0.95, fogNear: 26, fogFar: 90 },
  // S9 matahari terbenam amber — twist penutup (payoff): jam kembali 09:00
  { skyTop: "#7a3a1a", skyHor: "#f2a93b", fog: "#c98a5a", groundTex: stoneTex, groundColor: "#e8e0d0", sunPos: [6, 3, -55], sunR: 4.0, sunColor: "#f2a93b", camPos: [0, 3.2, 14], camLook: [0, 1.0, -6], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 8, 6], dirInt: 1.5, amb: 0.8, fogNear: 28, fogFar: 95 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan. Foreground framing (aturan @tauugaksih): palem,   */
/* peti, tong, batu di tepi frame. Motif yang diulang: menara jam +    */
/* bendera merah + lima kapal perang. Paruh bawah frame tidak boleh    */
/* kosong (bug Beer Flood #7): tiap adegan punya peti/tong/palem di    */
/* tanah depan.                                                        */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Cloud x={7} y={13} z={-38} s={0.9} local={local} phase={2} />
    <Ground cfg={cfg} />
    <Sea local={local} />
    <Warship x={2.5} z={-17} local={local} s={1.0} />
    <Gunboat x={5.5} z={-20} local={local} s={0.8} />
    <Gunboat x={0.8} z={-22} local={local} s={0.7} />
    <HarbourWall />
    <Palace x={-3.0} z={-9} local={local} s={0.8} />
    <ClockTower x={0.65} z={-9.5} minutes={0} faceY={3.4} />
    <Palm x={-5.5} z={-6} local={local} s={1.0} />
    <Palm x={6} z={-7} local={local} s={0.9} />
    <QuayScatter seed={11} count={8} />
    <Foreground local={local} tone="sand" />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <Palace x={0} z={-9} local={local} s={1.0} />
    <ClockTower x={3.6} z={-9.5} minutes={0} />
    <RedFlag x={-4.2} z={-8} local={local} raise={1} />
    <Cannon12 x={-2.6} z={-3} local={local} s={1.0} />
    <MaximGun x={2.4} z={-3} local={local} s={1.0} />
    <BronzeCannon x={-4.2} z={-2} local={local} s={1.0} />
    <Guard3D x={-1.5} z={-5} local={local} s={1.0} />
    <Lantern x={-5} z={-4} local={local} s={1.0} />
    <Palm x={-6} z={-6} local={local} s={0.9} />
    <Palm x={6} z={-7} local={local} s={1.0} />
    <GroundScatter seed={12} tone="sand" count={8} />
    <Foreground local={local} tone="sand" />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <Sea local={local} />
    <Warship x={0} z={-13} local={local} s={1.15} />
    <Gunboat x={-5} z={-20} local={local} s={0.7} />
    <HarbourWall />
    <UltimatumDoc x={0.6} z={-3.5} local={local} s={1.0} />
    <Palm x={5.5} z={-6} local={local} s={1.0} />
    <Palm x={-5.8} z={-7} local={local} s={0.9} />
    <QuayScatter seed={13} count={8} />
    <Foreground local={local} tone="sand" />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    <Palace x={0} z={-9} local={local} s={1.0} />
    <ClockTower x={3.6} z={-9.5} minutes={0} />
    <RedFlag x={-4.2} z={-8} local={local} raise={1} />
    <Cannon12 x={-2.6} z={-3} local={local} s={1.0} />
    <MaximGun x={2.4} z={-3} local={local} s={1.0} />
    <BronzeCannon x={4.2} z={-2.5} local={local} s={1.0} />
    <Guard3D x={-1.5} z={-5} local={local} s={1.0} />
    <Lantern x={-5} z={-4} local={local} s={1.0} />
    <GroundScatter seed={14} tone="sand" count={8} />
    <Foreground local={local} tone="sand" />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => {
  // Kilat moncong berdenyut dua kali (local 12-26 dan 48-62): tembakan
  // salvo kapal Inggris ke istana. Meriam Khalid membalas sekali
  // (local 30-40).
  const fire = (local > 12 && local < 26) || (local > 48 && local < 62) ? 1 : 0;
  const reply = local > 30 && local < 40 ? 1 : 0;
  return (
    <group>
      <Sky cfg={cfg} local={local} />
      <Ground cfg={cfg} />
      <Sea local={local} />
      <Warship x={2.5} z={-17} local={local} s={1.0} fire={fire} />
      <Gunboat x={5.5} z={-21} local={local} s={0.8} fire={fire} />
      <Gunboat x={0.8} z={-23} local={local} s={0.7} fire={fire} />
      <HarbourWall />
      <Palace x={-3.0} z={-9} local={local} s={0.8} />
      <ClockTower x={4.2} z={-9.5} minutes={0} />
      <RedFlag x={-4.2} z={-8} local={local} raise={1} />
      <Smoke x={-2} y={4.5} z={-9} local={local} s={1.0} />
      <Smoke x={2} y={4} z={-9} local={local} s={0.9} />
      <Cannon12 x={-2.6} z={-3} local={local} s={1.0} fire={reply} />
      <MaximGun x={2.4} z={-3} local={local} s={1.0} />
      <GroundScatter seed={15} tone="sand" count={8} />
      <Foreground local={local} tone="sand" />
    </group>
  );
};

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Ground cfg={cfg} />
    <Sea local={local} />
    <GlasgowMasts x={-4.5} z={-16} local={local} s={1.0} />
    <HarbourWall />
    <Palace x={0} z={-9} local={local} s={1.0} ruin />
    <ClockTower x={4.2} z={-9.5} minutes={2} />
    <RedFlag x={-4.2} z={-8} local={local} raise={0.6} />
    <Rubble x={-2.5} z={-4} local={local} s={1.0} />
    <Rubble x={2.8} z={-5} local={local} s={0.9} />
    <Campfire x={-3.6} z={-2.5} local={local} s={0.9} />
    <Campfire x={3.6} z={-3} local={local} s={0.8} />
    <Smoke x={-2} y={4} z={-9} local={local} s={1.1} />
    <Smoke x={2.5} y={3.5} z={-9} local={local} s={1.0} />
    <Cannon12 x={-2.6} z={-3} local={local} s={1.0} tilt={0.4} />
    <MaximGun x={2.4} z={-3} local={local} s={1.0} />
    <GroundScatter seed={16} tone="sand" count={8} />
    <Foreground local={local} tone="sand" />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Stars extra />
    <Ground cfg={cfg} />
    <Sea local={local} />
    <Warship x={-4.2} z={-20} local={local} s={0.9} />
    <Gunboat x={4} z={-23} local={local} s={0.7} />
    <HarbourWall />
    <Palace x={0} z={-10} local={local} s={0.8} ruin />
    <ClockTower x={4.2} z={-10} minutes={40} s={0.9} />
    <Smoke x={0} y={4} z={-9} local={local} s={1.0} />
    <Palm x={-5.5} z={-6} local={local} s={0.9} />
    <Foreground local={local} tone="dark" />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-8} y={12} z={-34} s={1.0} local={local} phase={0} />
    <Ground cfg={cfg} />
    {/* dinding konsulat di belakang takhta */}
    <B p={[0, 1.75, -7]} s={[8, 3.5, 0.4]} c={PALACE_W} />
    <B p={[0, 3.6, -7]} s={[8.4, 0.3, 0.6]} c="#e8dcc0" />
    <Throne x={0} z={-5} local={local} s={1.0} />
    <RedFlag x={-3.5} z={-6} local={local} raise={0.15} />
    <Lantern x={-2.5} z={-3} local={local} s={1.0} />
    <Lantern x={2.5} z={-3} local={local} s={1.0} />
    <Palm x={5.5} z={-6} local={local} s={1.0} />
    <Palm x={-5.8} z={-6} local={local} s={0.9} />
    <GroundScatter seed={18} tone="sand" count={8} />
    <Foreground local={local} tone="sand" />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Hills colors={["#5a3a22", "#4a2c1c", "#3a2216"]} z1={-34} trees={false} />
    <Ground cfg={cfg} />
    <Sea local={local} />
    <GlasgowMasts x={1.0} z={-16} local={local} s={1.0} />
    <GlasgowMasts x={2.2} z={-19} local={local} s={0.8} />
    <Warship x={5.2} z={-22} local={local} s={0.7} />
    <HarbourWall />
    <Palace x={-3.0} z={-10} local={local} s={0.8} ruin />
    <ClockTower x={4.2} z={-9.5} minutes={0} faceY={3.6} />
    <Palm x={-5.5} z={-6} local={local} s={1.0} />
    <Palm x={6.5} z={-9} local={local} s={0.9} />
    <QuayScatter seed={19} count={8} />
    <Foreground local={local} tone="sand" />
  </group>
);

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
  const [warmHandle] = useState(() => delayRender("zanzibar3d warmup"));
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

/** Dunia 3D untuk satu adegan. Dipakai Video26 di bawah overlay karakter. */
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
