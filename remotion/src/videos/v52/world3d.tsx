// world3d.tsx — Dunia 3D Toledo War (#26, Video52).
// 2D cartoon bean-head di atas dunia 3D yang detail, vertikal 9:16.
// Dipakai Video52 (12 adegan, durasi 60 detik, 1800 frame, 30 fps).
//
// REWORK DUNIA v2 (5 Des 2026, worker rework — BUKAN v1):
// - TERRAIN: bidang datar diganti PlaneGeometry yang vertex-nya
//   di-displace (terrainH: rolling halus seeded amplitudo ~0.35,
//   kanal Sungai Maumee SUNKEN air y=-0.4 + tepi pasir miring +
//   reeds, cekungan Danau Erie air y=-0.15, tanggul jauh). Pita kaki
//   karakter (elips pusat (0,-0.5)) didatarkan ke ±0.05 supaya kaki
//   DOM tetap terbaca menapak.
// - SKY DOME: sphere besar BackSide + gradient canvas (ganti plane
//   z=-58); sun disc + halo menempel di dome; awan = cluster sphere
//   3D di z -30..-50.
// - FOG: fogNear 18, fogFar 70 (aerial perspective, warna = horizon).
// - POHON: Oak dibangun ulang (kanopi 6 sphere offset x/y/z beda,
//   batang tapered + 1 cabang rendah + gundukan akar); varian kedua
//   TallOak (lebih tinggi, lebih ramping). Bush 4 sphere + 2 titik
//   oranye. Semua prop dapat CONTACT SHADOW disc di tanah.
// - BANGUNAN: atap overhang/eave, porch + anak tangga, frame jendela
//   (bingkai gelap recessed + kaca + mullion), cerobong + pot, plinth
//   fondasi, pintu geser gudang + rel, peti bertumpuk bercelah,
//   palisade variasi tinggi + gerbang + platform jaga, menara lonceng
//   sekolah dengan lonceng terlihat.
// - CAHAYA: directional + ambient + hemisphere dipertahankan; S9
//   malam tambah 2 THREE.PointLight hangat di posisi lentera +
//   glow disc di tanah.
// - BACKGROUND TREE LINE: deret pohon kecil siluet hijau gelap di
//   z -17..-19.5, di belakang danau, horizon berlapis.
// - KAMERA 3D ASLI (parallax): prop `drift` dari Video52 (t
//   smootherstep per scene + arah pan CSS) — kamera = camPos + drift
//   (lateral maks ±0.35m, vertikal ±0.12m, dolly -0.5m di z),
//   lookAt ikut bergeser 0.5x. S7 lateral NOL (hanya dolly, diatur
//   di Video52).
//
// Keputusan pendekatan (Tahap 0, SKILL_CHECKLIST.md):
// - Perbatasan Ohio-Michigan 1835: Sungai Maumee, Danau Erie di
//   horizon, Toledo + pelabuhan (rumah kayu, gudang, dermaga),
//   Perrysburg/Fort Miami (palisade kayu), jalan tanah, pagar kayu,
//   pohon ek.
// - TIDAK ADA pita gelap di dasar frame. Foreground organik ala v17:
//   pagar kayu, tong, penanda survei, pohon ek, semak — berwarna,
//   bertekstur.
// - Palet: BIRU DANAU ~#1F4E79 (Maumee, Danau Erie/Michigan, pihak
//   Michigan) lawan ORANYE PANEN ~#E07B39 (tanah pertanian Strip,
//   musim gugur, pihak Ohio). Siang biru tenang; malam sidang dingin
//   membiru; twist akhir kilau tembaga oranye hangat.
// - Tekstur tanah TERANG di siang (jalan tanah 180-220, rumput
//   150-200); malam lebih gelap tapi jendela + lentera tetap hangat.
// - JANGAN pakai prop kit GLB (folder public/bridge/ tidak ada, semua
//   404). Semua prop dibangun dari kode di sini: rumah kayu, gudang
//   pelabuhan, dermaga, palisade Fort Miami, sekolah tua, pohon ek,
//   bukit, pagar, penanda survei.
// - Kamera gliding 90%: dolly-in + pan kecil bermaksud per shot +
//   drift kamera 3D (parallax) di sini. Gerakan dunia datang dari
//   isi adegan (asap cerobong, air Maumee mengalir, bendera berkibar,
//   daun jatuh), bukan hanya dari kamera.
//
// Komposisi lokal (Video52) — TIDAK untuk diunggah ke repo tanpa
// proses staging yang benar (lihat SKILL github_render_workflows).
// Render masih, bukan video. Karakter DOM di atas canvas 3D ini;
// kontak kaki di z = 0.

import * as THREE from "three";
import { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";

/* Tekstur canvas prosedural.                                        */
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

/** Jalan tanah: cokelat hangat + bintik kerikil + jejak roda. */
const dirtTex = () =>
  canvasTex("dirt52", 256, 256, (g) => {
    g.fillStyle = "#c9a876";
    g.fillRect(0, 0, 256, 256);
    const r = rng(52);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = r() < 0.5 ? "#b89868" : "#d8bc8a";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    for (let i = 0; i < 40; i++) {
      g.fillStyle = "#a8885e";
      g.beginPath();
      g.arc(r() * 256, r() * 256, 2 + r() * 3, 0, Math.PI * 2);
      g.fill();
    }
    g.strokeStyle = "#a8885e";
    g.lineWidth = 5;
    g.globalAlpha = 0.5;
    g.beginPath();
    g.moveTo(60, 0);
    g.lineTo(70, 256);
    g.moveTo(190, 0);
    g.lineTo(180, 256);
    g.stroke();
    g.globalAlpha = 1;
  });

/** Rumput musim gugur Strip: hijau-keemasan + bintik daun.
 *  Kotak 8x8 dibuat SANGAT samar supaya tidak terbaca grid di still. */
const grassTex = () =>
  canvasTex("grass52", 256, 256, (g) => {
    g.fillStyle = "#8aa84a";
    g.fillRect(0, 0, 256, 256);
    const r = rng(53);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        g.fillStyle = (x + y) % 2 === 0 ? "#87a648" : "#8dab4d";
        g.fillRect(x * 32, y * 32, 32, 32);
      }
    }
    for (let i = 0; i < 500; i++) {
      g.fillStyle = r() < 0.5 ? "#7a9a3e" : "#a8c05e";
      g.fillRect(r() * 256, r() * 256, 3, 3);
    }
    for (let i = 0; i < 24; i++) {
      g.fillStyle = r() < 0.5 ? "#e07b39" : "#e8a83a";
      g.beginPath();
      g.arc(r() * 256, r() * 256, 2.5, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Tekstur dedaunan: bintik grayscale — dikalikan warna sphere
 *  (oranye/hijau) supaya kanopi/semak tidak terbaca "bola polos". */
const leafTex = () =>
  canvasTex("leaf52", 128, 128, (g) => {
    g.fillStyle = "#cfcfcf";
    g.fillRect(0, 0, 128, 128);
    const r = rng(55);
    for (let i = 0; i < 700; i++) {
      g.fillStyle = r() < 0.5 ? "#9a9a9a" : "#e8e8e8";
      g.fillRect(r() * 128, r() * 128, 3, 3);
    }
    for (let i = 0; i < 60; i++) {
      g.fillStyle = "#7a7a7a";
      g.beginPath();
      g.arc(r() * 128, r() * 128, 1.5 + r() * 2, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Air Maumee: biru danau + garis arus. */
const waterTex = () =>
  canvasTex("water52", 256, 256, (g) => {
    g.fillStyle = "#4a90c4";
    g.fillRect(0, 0, 256, 256);
    const r = rng(54);
    for (let i = 0; i < 60; i++) {
      g.strokeStyle = r() < 0.5 ? "#7fb2dd" : "#3a7ab0";
      g.lineWidth = 2;
      g.globalAlpha = 0.6;
      const y = r() * 256;
      g.beginPath();
      g.moveTo(r() * 100, y);
      g.lineTo(120 + r() * 136, y);
      g.stroke();
    }
    g.globalAlpha = 1;
  });

const woodTex = () =>
  canvasTex("wood52", 256, 256, (g) => {
    g.fillStyle = "#8a6238";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? "#7a5230" : "#9a7040";
      g.fillRect(0, i * 32, 256, 30);
    }
    g.strokeStyle = "#5a3a20";
    g.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      g.beginPath();
      g.moveTo(0, i * 32);
      g.lineTo(256, i * 32);
      g.stroke();
    }
  });

const mix2 = (a: string, b: string): string => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round((((A >> s) & 255) + ((B >> s) & 255)) / 2).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
};

/** Gradien langit untuk sky dome (sphere): atas = skyTop, tengah
 *  (horizon) = skyHor, bawah = horizon yang digelapkan. */
const skyDomeTex = (top: string, hor: string) =>
  canvasTex(`skydome52-${top}-${hor}`, 32, 512, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, top);
    gr.addColorStop(0.38, mix2(hor, top));
    gr.addColorStop(0.5, hor);
    gr.addColorStop(0.62, hor);
    gr.addColorStop(1, mix2(hor, "#1a2a3a"));
    g.fillStyle = gr;
    g.fillRect(0, 0, 32, 512);
  });

/* ------------------------------------------------------------------ */
/* Terrain: tinggi tanah di (x, z).                                    */
/* Rolling halus (frekuensi rendah, amplitudo maks ~0.35) + kanal      */
/* Sungai Maumee (pusat z=-6, turun ke -0.55) + cekungan Danau Erie    */
/* (pusat z=-14, turun ke -0.35) + tanggul jauh (z<-16.5, naik +0.28). */
/* Pita kaki karakter didatarkan: elips pusat (0,-0.5), rx 7, rz 4.5  */
/* -> rolling tinggal ±0.05 di sana, kaki DOM tetap menapak.           */
/* ------------------------------------------------------------------ */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth01 = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const terrainH = (x: number, z: number): number => {
  const dzR = (z + 6) / 2.0;
  const riverF = Math.exp(-dzR * dzR);
  const dzL = (z + 14) / 2.2;
  const lakeF = Math.exp(-dzL * dzL);
  const dzB = (z + 6) / 3.5;
  const band = 1 - 0.8 * Math.exp(-dzB * dzB);
  const ed = Math.sqrt(((x / 7) * (x / 7)) + (((z + 0.5) / 4.5) * ((z + 0.5) / 4.5)));
  const mask = 0.12 + 0.88 * smooth01(0.45, 1.0, ed);
  const amp = 0.35 * (1 - 0.85 * riverF) * (1 - 0.85 * lakeF) * band * mask;
  const rolling =
    amp *
    (0.57 * Math.sin(x * 0.32 + 1.7) * Math.sin(z * 0.21 + 0.6) +
      0.29 * Math.sin(x * 0.13 + 4.0) * Math.sin(z * 0.29 + 2.0) +
      0.14 * Math.sin(x * 0.85 + z * 0.5 + 1.0));
  const carve = -0.55 * riverF - 0.35 * lakeF;
  const farBank = 0.28 * smooth01(0, 1, clamp01((-16.5 - z) / 2.5));
  // Alur jalan tanah (z 3.5..9.5): rumput turun 0.08 di sana supaya
  // jalan (roadH = terrainH + 0.02, mesh y +0.02) terbaca sedikit
  // lebih rendah dari rumput sekitar, bukan tertutup rumput.
  const rut = -0.08 * smooth01(3.0, 4.0, z) * (1 - smooth01(9.0, 10.0, z));
  return rolling + carve + farBank + rut;
};

/** Jalan tanah: alur (rut) di terrainH menurunkan rumput 0.08 di
 *  jalur jalan; jalan sendiri di terrainH + 0.04 (mesh y +0.02) —
 *  0.04 DI ATAS dasar alur (supaya terlihat) dan 0.04 DI BAWAH
 *  rumput sekitar (sedikit lebih rendah, mengikuti terrain). */
const roadH = (x: number, z: number): number => terrainH(x, z) + 0.02;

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

/** Contact shadow: disc hitam di tanah, di bawah prop. Dipakai di
 *  dalam group prop (group y = terrainH), jadi disc di y +0.03
 *  selalu menempel tanah di bawah prop itu. */
const GroundShadow: React.FC<{ rx?: number; rz?: number; op?: number }> = ({ rx = 1, rz = 1, op = 0.25 }) => (
  <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[rx, rz, 1]} material={basic("#000000", op)}>
    <circleGeometry args={[1, 24]} />
  </mesh>
);

/** Jendela berbingkai: bingkai gelap recessed + kaca + mullion silang. */
const Window2: React.FC<{ p: [number, number, number]; w?: number; h?: number; lit?: boolean }> = ({ p, w = 0.45, h = 0.55, lit = false }) => (
  <group position={p}>
    <B p={[0, 0, -0.02]} s={[w + 0.12, h + 0.12, 0.04]} c="#2a2018" />
    <B p={[0, 0, 0.01]} s={[w, h, 0.04]} c={lit ? "#ffd94a" : "#3a4a5a"} />
    <B p={[0, 0, 0.035]} s={[0.04, h, 0.02]} c="#2a2018" />
    <B p={[0, 0, 0.035]} s={[w, 0.04, 0.02]} c="#2a2018" />
  </group>
);

/* ------------------------------------------------------------------ */
/* Potongan bersama: langit, matahari/bulan, awan, tanah + sungai.    */
/* ------------------------------------------------------------------ */

const sway = (local: number, amp: number, speed: number, phase = 0) => Math.sin(local * speed + phase) * amp;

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
    {/* Sky dome: sphere besar BackSide + gradient canvas (ganti plane
        datar z=-58 v1). Horizon dome sejajar horizon dunia. */}
    <mesh material={new THREE.MeshBasicMaterial({ map: skyDomeTex(cfg.skyTop, cfg.skyHor), side: THREE.BackSide, fog: false })}>
      <sphereGeometry args={[130, 32, 20]} />
    </mesh>
    <Disc p={cfg.sunPos} s={cfg.sunR} c={cfg.sunColor} />
    <Disc p={cfg.sunPos} s={cfg.sunR * 1.5} c={cfg.sunColor} op={0.2} />
    <Disc p={cfg.sunPos} s={cfg.sunR * 2.2} c={cfg.sunColor} op={0.12} />
  </group>
);

/** Awan siang: cluster 6 bola putih di kedalaman bervariasi (bukan
 *  3 bola datar). Melayang pelan ke satu arah. */
const Cloud: React.FC<{ x: number; y: number; z: number; local: number; s?: number }> = ({ x, y, z, local, s = 1 }) => (
  <group position={[x + sway(local, 0.8, 0.01), y, z]} scale={[s, s, s]}>
    <SphBasic p={[0, 0, 0]} s={[1.6, 0.8, 0.9]} c="#ffffff" op={0.95} />
    <SphBasic p={[-1.2, -0.15, 0.5]} s={[1.0, 0.6, 0.7]} c="#ffffff" op={0.95} />
    <SphBasic p={[1.3, -0.1, -0.5]} s={[1.1, 0.65, 0.75]} c="#f2f7ff" op={0.95} />
    <SphBasic p={[0.4, 0.4, 0.7]} s={[0.9, 0.55, 0.6]} c="#ffffff" op={0.9} />
    <SphBasic p={[-0.5, 0.35, -0.8]} s={[0.8, 0.5, 0.55]} c="#f2f7ff" op={0.9} />
    <SphBasic p={[2.1, -0.2, 0.2]} s={[0.7, 0.45, 0.5]} c="#ffffff" op={0.9} />
  </group>
);

/** Bidang terrain yang vertex-nya di-displace mengikuti hFn
 *  (PlaneGeometry -> local z = hFn(worldX, worldZ), lalu
 *  computeVertexNormals supaya rolling terbaca lewat shading). */
const TerrainPlane: React.FC<{ w: number; d: number; cx: number; cz: number; y?: number; hFn: (x: number, z: number) => number; tex?: THREE.Texture | null; color?: string }> = ({ w, d, cx, cz, y = 0, hFn, tex, color = "#ffffff" }) => {
  const geo = useMemo(() => {
    const segW = Math.max(8, Math.round(w / 1.2));
    const segD = Math.max(4, Math.round(d / 1.2));
    const g = new THREE.PlaneGeometry(w, d, segW, segD);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const ly = pos.getY(i);
      pos.setZ(i, hFn(cx + lx, cz - ly));
    }
    g.computeVertexNormals();
    return g;
  }, [w, d, cx, cz, hFn]);
  return (
    <mesh position={[cx, y, cz]} rotation={[-Math.PI / 2, 0, 0]} geometry={geo} material={lam(color, tex ?? null)} />
  );
};

/** Reeds: rumpun alang-alang tipis (cone) di kedua tepi sungai. */
const Reeds: React.FC = () => {
  const spots: [number, number][] = [
    [-9, -4.0], [-5.5, -4.0], [-2, -4.0], [1.5, -4.0], [5, -4.0], [8.5, -4.0],
    [-7, -8.5], [-3, -8.5], [0.5, -8.5], [4, -8.5], [7.5, -8.5],
  ];
  return (
    <group>
      {spots.map(([x, z], i) => (
        <group key={i} position={[x, -0.3, z]}>
          {[0, 1, 2].map((j) => (
            <Cone key={j} p={[(j - 1) * 0.22, 0.35 + (j % 2) * 0.12, (j - 1) * 0.12]} s={[0.05, 0.7 + (j % 3) * 0.18, 0.05]} c={j % 2 ? "#8a9a4a" : "#5a7a3a"} seg={6} />
          ))}
          <Cone p={[0.35, 0.3, 0.1]} s={[0.05, 0.55, 0.05]} c="#c9a86a" seg={6} />
        </group>
      ))}
    </group>
  );
};

/** Tanah Strip: rumput musim gugur ber-rolling + jalan tanah sedikit
 *  lebih rendah + Sungai Maumee SUNKEN (air y=-0.4, tepi pasir miring
 *  turun + reeds) + Danau Erie di horizon (air y=-0.15, dasar danau
 *  bercekung) + apron belakang sungai. */
const StripGround: React.FC<{ local: number }> = ({ local }) => {
  const dirt = useMemo(() => {
    const t = dirtTex();
    t.repeat.set(8, 4);
    return t;
  }, []);
  const grass = useMemo(() => {
    const t = grassTex();
    t.repeat.set(14, 7);
    return t;
  }, []);
  const water = useMemo(() => {
    const t = waterTex();
    t.repeat.set(10, 1);
    return t;
  }, []);
  // arus: tekstur air bergeser pelan ke satu arah
  const flow = (local % 120) / 120;
  return (
    <group>
      {/* rumput Strip (z -4..17), ber-rolling */}
      <TerrainPlane w={140} d={21} cx={0} cz={6.5} hFn={terrainH} tex={grass} />
      {/* jalan tanah depan (z 3..10), sedikit lebih rendah dari rumput */}
      <TerrainPlane w={140} d={7} cx={0} cz={6.5} y={0.02} hFn={roadH} tex={dirt} />
      {/* apron tanah belakang sungai (z -12..-8): rumput, bukan
          tanah — supaya pita beige di antara sungai dan danau tidak
          selebar v1 */}
      <TerrainPlane w={140} d={4} cx={0} cz={-10} hFn={terrainH} tex={grass} />
      {/* dasar Danau Erie (z -20..-12), bercekung + tanggul jauh */}
      <TerrainPlane w={140} d={8} cx={0} cz={-16} hFn={terrainH} tex={grass} />
      {/* Sungai Maumee SUNKEN (z -8.2..-3.8): air mengalir di y=-0.4 */}
      <mesh position={[-flow * 4, -0.4, -6]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", water)}>
        <planeGeometry args={[148, 4.4]} />
      </mesh>
      {/* tepi sungai: pasir miring turun (tengah z -3.5 / -8.9,
          tepi luar y +0.02, tepi air y -0.43 — air menyelip di bawah) */}
      <mesh position={[0, -0.205, -3.5]} rotation={[-Math.PI / 2 - 0.256, 0, 0]} material={lam("#d8c89a")}>
        <planeGeometry args={[140, 1.8]} />
      </mesh>
      <mesh position={[0, -0.205, -8.9]} rotation={[-Math.PI / 2 + 0.256, 0, 0]} material={lam("#d8c89a")}>
        <planeGeometry args={[140, 1.8]} />
      </mesh>
      {/* Danau Erie di horizon (z -16..-12), air y=-0.15, bertekstur */}
      <mesh position={[0, -0.15, -14]} rotation={[-Math.PI / 2, 0, 0]} material={lam("#ffffff", water)}>
        <planeGeometry args={[140, 4]} />
      </mesh>
      <Reeds />
    </group>
  );
};

/** Bukit hijau di horizon: bukit berlapis + pohon ek kecil.
 *  Duduk di terrain (y = terrainH), di depan danau (z -11) supaya
 *  danau tetap terlihat di celah tengah. */
const Hills: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, terrainH(x, z), z]} scale={[s, s, s]}>
    <Sph p={[0, 0.1, 0]} s={[3.2, 0.9, 1.2]} c="#5a8a3a" map={leafTex()} />
    <Sph p={[-2.2, 0.15, 0]} s={[1.8, 0.7, 1.0]} c="#4a7a32" map={leafTex()} />
    <Sph p={[2.4, 0.1, 0]} s={[1.5, 0.55, 1.0]} c="#6a9a44" map={leafTex()} />
    <Oak x={-1.5} z={0.3} s={0.5} gy={0} shadow={false} />
    <Oak x={1.8} z={0.2} s={0.45} gy={0} shadow={false} />
  </group>
);

/** Background tree line: deret pohon kecil siluet hijau gelap di
 *  z -17..-19.5, di belakang danau — horizon berlapis. Cluster
 *  sphere (bukan cone) + warna kebiruan pudar (aerial perspective),
 *  supaya terbaca pepohonan jauh, bukan segitiga datar. */
const TreeLine: React.FC = () => {
  const r = rng(77);
  const trees = Array.from({ length: 13 }, (_, i) => {
    const x = -15 + i * 2.5 + (r() - 0.5) * 1.2;
    const z = -17 - r() * 2.5;
    const h = 0.9 + r() * 0.9;
    return { x, z, h, c: ["#4a6a4e", "#55705a", "#3f5f52"][i % 3] };
  });
  return (
    <group>
      {trees.map((t, i) => (
        <group key={i} position={[t.x, terrainH(t.x, t.z), t.z]}>
          <Cyl p={[0, 0.35, 0]} s={[0.06, 0.09, 0.7, 0]} c="#3a2a1a" seg={6} />
          <Sph p={[0, 0.7 + t.h * 0.55, 0]} s={[0.55, 0.45, 0.45]} c={t.c} map={leafTex()} />
          <Sph p={[-0.35, 0.6 + t.h * 0.4, 0.1]} s={[0.35, 0.3, 0.3]} c={t.c} map={leafTex()} />
          <Sph p={[0.35, 0.6 + t.h * 0.4, -0.05]} s={[0.35, 0.3, 0.3]} c={t.c} map={leafTex()} />
          <Sph p={[0, 0.7 + t.h * 0.85, 0]} s={[0.3, 0.25, 0.25]} c={t.c} map={leafTex()} />
          <GroundShadow rx={0.6} rz={0.5} op={0.2} />
        </group>
      ))}
    </group>
  );
};

/** Pohon ek: batang tapered + 1 cabang rendah + gundukan akar +
 *  kanopi 6 sphere di offset x/y/z berbeda (hijau-oranye bervariasi).
 *  Duduk di terrain (y = terrainH) + contact shadow. */
const Oak: React.FC<{ x: number; z: number; s?: number; shadow?: boolean; gy?: number }> = ({ x, z, s = 1, shadow = true, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <Sph p={[0, 0.06, 0]} s={[0.5, 0.18, 0.45]} c="#5a4630" />
    <Cyl p={[0, 0.9, 0]} s={[0.16, 0.28, 1.8, 0]} c="#6a4a2a" seg={8} />
    <Cyl p={[0.35, 1.35, 0.1]} s={[0.06, 0.09, 0.9, 0]} c="#6a4a2a" r={[0, 0, -0.7]} seg={6} />
    {/* crease kulit batang: garis gelap vertikal di depan batang */}
    <B p={[0.1, 0.9, 0.24]} s={[0.03, 1.6, 0.02]} c="#4a3220" />
    <Sph p={[0, 2.5, 0]} s={[1.15, 0.85, 1.05]} c="#c97a2a" map={leafTex()} />
    <Sph p={[-0.75, 2.1, 0.25]} s={[0.75, 0.6, 0.7]} c="#e07b39" map={leafTex()} />
    <Sph p={[0.8, 2.2, -0.15]} s={[0.8, 0.65, 0.7]} c="#a85a20" map={leafTex()} />
    <Sph p={[0.1, 3.05, 0.1]} s={[0.65, 0.5, 0.6]} c="#d88a3a" map={leafTex()} />
    <Sph p={[-0.3, 2.3, -0.55]} s={[0.6, 0.5, 0.55]} c="#7a8a32" map={leafTex()} />
    <Sph p={[0.55, 2.6, 0.5]} s={[0.55, 0.45, 0.5]} c="#e8a83a" map={leafTex()} />
    {shadow && <GroundShadow rx={1.3} rz={1.1} op={0.26} />}
  </group>
);

/** Varian pohon kedua: lebih tinggi, lebih ramping (kanopi lebih
 *  kecil, lebih tinggi). Dipakai untuk pohon kanan (x 6.4) tiap scene. */
const TallOak: React.FC<{ x: number; z: number; s?: number; shadow?: boolean; gy?: number }> = ({ x, z, s = 1, shadow = true, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <Sph p={[0, 0.06, 0]} s={[0.45, 0.16, 0.4]} c="#5a4630" />
    <Cyl p={[0, 1.5, 0]} s={[0.13, 0.24, 3.0, 0]} c="#6a4a2a" seg={8} />
    <Cyl p={[0.3, 2.2, 0.05]} s={[0.05, 0.08, 0.8, 0]} c="#6a4a2a" r={[0, 0, -0.6]} seg={6} />
    <B p={[0.08, 1.5, 0.2]} s={[0.03, 2.6, 0.02]} c="#4a3220" />
    <Sph p={[0, 3.6, 0]} s={[0.85, 0.7, 0.8]} c="#c97a2a" map={leafTex()} />
    <Sph p={[-0.55, 3.2, 0.2]} s={[0.55, 0.45, 0.5]} c="#e07b39" map={leafTex()} />
    <Sph p={[0.6, 3.3, -0.1]} s={[0.55, 0.45, 0.5]} c="#7a8a32" map={leafTex()} />
    <Sph p={[0, 4.15, 0]} s={[0.5, 0.4, 0.45]} c="#d88a3a" map={leafTex()} />
    {shadow && <GroundShadow rx={1.1} rz={0.9} op={0.26} />}
  </group>
);

/** Semak hijau-oranye: 4 bola bervariasi + 2 titik oranye. */
const Bush: React.FC<{ x: number; z: number; s?: number; shadow?: boolean; gy?: number }> = ({ x, z, s = 1, shadow = true, gy }) => (
  <group position={[x, gy ?? terrainH(x, z), z]} scale={[s, s, s]}>
    <Sph p={[0, 0.35, 0]} s={[0.55, 0.4, 0.5]} c="#7a8a32" map={leafTex()} />
    <Sph p={[-0.42, 0.28, 0.12]} s={[0.4, 0.32, 0.36]} c="#a85a20" map={leafTex()} />
    <Sph p={[0.42, 0.28, -0.08]} s={[0.4, 0.32, 0.36]} c="#5a7a28" map={leafTex()} />
    <Sph p={[0.1, 0.62, 0.15]} s={[0.35, 0.28, 0.32]} c="#8aa84a" map={leafTex()} />
    <Sph p={[0.28, 0.55, 0.3]} s={[0.09, 0.09, 0.09]} c="#e07b39" />
    <Sph p={[-0.2, 0.6, 0.25]} s={[0.08, 0.08, 0.08]} c="#e8a83a" />
    {shadow && <GroundShadow rx={0.8} rz={0.65} op={0.24} />}
  </group>
);

/** Batu tepi jalan: abu terang + lumut. */
const Rock: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, terrainH(x, z), z]} scale={[s, s, s]}>
    <Sph p={[0, 0.12, 0]} s={[0.4, 0.24, 0.32]} c="#9aa8a0" />
    <Sph p={[0, 0.3, 0]} s={[0.3, 0.12, 0.24]} c="#b8c4b8" />
    <GroundShadow rx={0.5} rz={0.4} op={0.22} />
  </group>
);

/** Rumah kayu kecil 1835: dinding + atap miring + cerobong + asap
 *  naik + plinth + porch + anak tangga + jendela berbingkai. */
const House: React.FC<{ x: number; z: number; s?: number; local: number; lit?: boolean; rot?: number }> = ({ x, z, s = 1, local, lit = false, rot = 0 }) => {
  const smokeT = (local % 90) / 90;
  return (
    <group position={[x, terrainH(x, z), z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      {/* plinth fondasi (lebih lebar, masuk ke tanah) */}
      <B p={[0, 0, 0]} s={[2.4, 0.5, 2.0]} c="#7a6a52" />
      <B p={[0, 0.9, 0]} s={[2.2, 1.8, 1.8]} c="#c9b896" map={woodTex()} />
      {/* eave: lis atap menjorok keluar */}
      <B p={[0, 1.82, 0]} s={[2.5, 0.08, 2.1]} c="#6a4a32" />
      <Cone p={[0, 2.4, 0]} s={[1.8, 1.2, 1.8]} c="#8a5a42" r={[0, Math.PI / 4, 0]} seg={4} />
      {/* seam atap: garis gelap di puncak atap */}
      <B p={[0, 2.98, 0]} s={[0.08, 0.06, 2.4]} c="#5a3a2a" r={[0, Math.PI / 4, 0]} />
      <B p={[0.6, 2.7, 0.2]} s={[0.25, 0.8, 0.25]} c="#8a7a6a" />
      {/* pot cerobong */}
      <Cyl p={[0.6, 3.18, 0.2]} s={[0.12, 0.16, 0.25, 0]} c="#5a4a3a" seg={8} />
      <SphBasic p={[0.6, 3.4 + smokeT * 1.4, 0.2]} s={[0.22, 0.22, 0.22]} c="#ffffff" op={0.4 * (1 - smokeT)} />
      <SphBasic p={[0.75, 3.7 + smokeT * 1.4, 0.2]} s={[0.18, 0.18, 0.18]} c="#ffffff" op={0.3 * (1 - smokeT)} />
      <Window2 p={[-0.55, 0.9, 0.92]} lit={lit} />
      <Window2 p={[0.55, 0.9, 0.92]} lit={lit} />
      {/* pintu + bingkai + porch + anak tangga */}
      <B p={[0, 0.65, 0.9]} s={[0.62, 1.42, 0.04]} c="#2a2018" />
      <B p={[0, 0.65, 0.93]} s={[0.5, 1.3, 0.06]} c="#4a3220" />
      <B p={[0, 1.95, 1.05]} s={[2.0, 0.08, 0.7]} c="#8a5a42" />
      <B p={[-0.85, 1.55, 1.3]} s={[0.1, 0.8, 0.1]} c="#5a3a20" />
      <B p={[0.85, 1.55, 1.3]} s={[0.1, 0.8, 0.1]} c="#5a3a20" />
      <B p={[0, 0.14, 1.2]} s={[0.9, 0.28, 0.3]} c="#9a8a6a" />
      <B p={[0, 0.07, 1.5]} s={[1.1, 0.14, 0.35]} c="#8a7a5a" />
      <GroundShadow rx={1.6} rz={1.4} op={0.26} />
    </group>
  );
};

/** Gudang pelabuhan Toledo: besar, atap miring, pintu geser + rel +
 *  peti bertumpuk bercelah + plinth + jendela berbingkai. */
const Warehouse: React.FC<{ x: number; z: number; s?: number; local: number; lit?: boolean; rot?: number }> = ({ x, z, s = 1, local, lit = false, rot = 0 }) => {
  return (
    <group position={[x, terrainH(x, z), z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 0, 0]} s={[3.6, 0.5, 2.4]} c="#6a5a42" />
      <B p={[0, 1.1, 0]} s={[3.4, 2.2, 2.2]} c="#a88a5a" map={woodTex()} />
      <B p={[0, 2.22, 0]} s={[3.7, 0.1, 2.5]} c="#5a3a20" />
      <Cone p={[0, 2.8, 0]} s={[2.4, 1.4, 2.4]} c="#6a4a2a" r={[0, Math.PI / 4, 0]} seg={4} />
      <B p={[0, 3.48, 0]} s={[0.08, 0.06, 3.0]} c="#4a3220" r={[0, Math.PI / 4, 0]} />
      {/* pintu geser besar + bingkai + rel di atas pintu */}
      <B p={[0, 0.9, 1.1]} s={[1.6, 1.9, 0.05]} c="#3a2a18" />
      <B p={[0, 0.9, 1.13]} s={[1.4, 1.8, 0.08]} c="#5a3a20" />
      <B p={[-0.45, 0.9, 1.18]} s={[0.05, 1.8, 0.02]} c="#3a2410" />
      <B p={[0.45, 0.9, 1.18]} s={[0.05, 1.8, 0.02]} c="#3a2410" />
      <B p={[0, 1.95, 1.16]} s={[2.2, 0.14, 0.06]} c="#2a2a26" />
      {/* jendela loteng berbingkai */}
      <Window2 p={[-1.1, 1.9, 1.02]} lit={lit} />
      <Window2 p={[1.1, 1.9, 1.02]} lit={lit} />
      {/* peti di depan: dua bawah bercelah + satu di atas + tong */}
      <B p={[-1.3, 0.25, 1.5]} s={[0.6, 0.5, 0.5]} c="#8a6238" />
      <B p={[1.3, 0.25, 1.5]} s={[0.6, 0.5, 0.5]} c="#7a5230" />
      <B p={[-1.3, 0.75, 1.5]} s={[0.55, 0.5, 0.5]} c="#9a7040" />
      <Cyl p={[1.3, 0.75, 1.5]} s={[0.26, 0.26, 0.5, 0]} c="#7a5230" seg={10} />
      <GroundShadow rx={2.1} rz={1.6} op={0.26} />
      {void local}
    </group>
  );
};

/** Dermaga kayu di tepi Maumee: papan + tiang + tong + peti + tali. */
const Dock: React.FC<{ x: number; z: number; s?: number; local: number; rot?: number }> = ({ x, z, s = 1, local, rot = 0 }) => (
  <group position={[x, terrainH(x, z), z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
    <B p={[0, 0.35, 0]} s={[4.0, 0.3, 1.2]} c="#8a6a42" map={woodTex()} />
    {/* seam papan: garis gelap melintang dek */}
    {[-1.5, -0.5, 0.5, 1.5].map((dx, i) => (
      <B key={i} p={[dx, 0.51, 0]} s={[0.05, 0.02, 1.2]} c="#5a3a20" />
    ))}
    {[-1.8, -0.6, 0.6, 1.8].map((dx, i) => (
      <Cyl key={i} p={[dx, -0.1, 0.5]} s={[0.09, 0.11, 1.0, 0]} c="#5a3a20" seg={8} />
    ))}
    <Cyl p={[-1.4, 0.75, 0.2]} s={[0.28, 0.28, 0.7, 0]} c="#6a4a2a" seg={10} />
    <Cyl p={[1.5, 0.75, -0.2]} s={[0.28, 0.28, 0.7, 0]} c="#6a4a2a" seg={10} />
    {/* peti + gulungan tali di dek */}
    <B p={[-1.9, 0.75, -0.2]} s={[0.5, 0.5, 0.5]} c="#8a6238" />
    <Cyl p={[0.9, 0.56, -0.3]} s={[0.22, 0.24, 0.12, 0]} c="#c9b896" seg={12} />
    <GroundShadow rx={2.2} rz={0.9} op={0.24} />
    {void local}
  </group>
);

/** Palisade Fort Miami: dinding tiang kayu runcing variasi tinggi +
 *  gerbang + platform jaga. */
const Fort: React.FC<{ x: number; z: number; s?: number; local: number; rot?: number }> = ({ x, z, s = 1, local, rot = 0 }) => (
  <group position={[x, terrainH(x, z), z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
    {Array.from({ length: 9 }, (_, i) => {
      const h = 2.0 + (i % 3) * 0.3;
      return (
        <group key={i}>
          <Cyl p={[-2 + i * 0.5, h / 2, 0]} s={[0.16, 0.18, h, 0]} c={i % 2 ? "#7a5230" : "#8a6238"} seg={8} />
          <Cone p={[-2 + i * 0.5, h + 0.17, 0]} s={[0.18, 0.35, 0.18]} c="#6a4a2a" seg={8} />
        </group>
      );
    })}
    {/* gerbang */}
    <B p={[0, 1.0, 0.2]} s={[1.0, 2.0, 0.1]} c="#5a3a20" />
    <B p={[0, 1.0, 0.26]} s={[0.08, 2.0, 0.04]} c="#2a2a26" />
    {/* platform jaga di dalam dinding */}
    <B p={[1.2, 1.15, 0.45]} s={[0.12, 2.3, 0.12]} c="#5a3a20" />
    <B p={[2.0, 1.15, 0.45]} s={[0.12, 2.3, 0.12]} c="#5a3a20" />
    <B p={[1.6, 2.3, 0.45]} s={[1.2, 0.12, 0.8]} c="#8a6a42" />
    <B p={[1.6, 2.8, 0.82]} s={[1.2, 0.08, 0.08]} c="#5a3a20" />
    <GroundShadow rx={2.4} rz={0.9} op={0.26} />
    {void local}
  </group>
);

/** Sekolah tua Toledo (sidang tengah malam): rumah kecil + menara
 *  lonceng TERBUKA dengan lonceng kuningan terlihat + plinth + tangga. */
const Schoolhouse: React.FC<{ x: number; z: number; s?: number; local: number; lit?: boolean; rot?: number }> = ({ x, z, s = 1, local, lit = false, rot = 0 }) => {
  return (
    <group position={[x, terrainH(x, z), z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
      <B p={[0, 0, 0]} s={[2.8, 0.5, 2.2]} c="#7a6a52" />
      <B p={[0, 0.9, 0]} s={[2.6, 1.8, 2.0]} c="#d8cbb2" map={woodTex()} />
      <B p={[0, 1.82, 0]} s={[2.9, 0.08, 2.3]} c="#6a4a32" />
      <Cone p={[0, 2.4, 0]} s={[2.0, 1.2, 2.0]} c="#8a5a42" r={[0, Math.PI / 4, 0]} seg={4} />
      {/* menara lonceng: alas + 4 tiang + lonceng + atap */}
      <B p={[0, 2.85, 0]} s={[0.5, 0.15, 0.5]} c="#e8e2d2" />
      <B p={[-0.16, 3.15, -0.16]} s={[0.08, 0.7, 0.08]} c="#e8e2d2" />
      <B p={[0.16, 3.15, -0.16]} s={[0.08, 0.7, 0.08]} c="#e8e2d2" />
      <B p={[-0.16, 3.15, 0.16]} s={[0.08, 0.7, 0.08]} c="#e8e2d2" />
      <B p={[0.16, 3.15, 0.16]} s={[0.08, 0.7, 0.08]} c="#e8e2d2" />
      <Cone p={[0, 3.05, 0]} s={[0.16, 0.28, 0.16]} c="#d8b25a" seg={10} />
      <Sph p={[0, 2.88, 0]} s={[0.05, 0.06, 0.05]} c="#8a6a2a" />
      <Cone p={[0, 3.75, 0]} s={[0.45, 0.45, 0.45]} c="#6a4a2a" seg={4} />
      <Window2 p={[-0.7, 0.9, 1.02]} lit={lit} />
      <Window2 p={[0.7, 0.9, 1.02]} lit={lit} />
      <B p={[0, 0.65, 1.0]} s={[0.67, 1.42, 0.04]} c="#2a2018" />
      <B p={[0, 0.65, 1.03]} s={[0.55, 1.3, 0.06]} c="#4a3220" />
      <B p={[0, 0.14, 1.3]} s={[0.9, 0.28, 0.3]} c="#9a8a6a" />
      <B p={[0, 0.07, 1.6]} s={[1.1, 0.14, 0.35]} c="#8a7a5a" />
      {lit && (
        <group>
          <SphBasic p={[0, 3.05, 0]} s={[0.3, 0.3, 0.3]} c="#ffd94a" op={0.25} />
        </group>
      )}
      <GroundShadow rx={1.7} rz={1.5} op={0.26} />
      {void local}
    </group>
  );
};

/** Lentera jalan 1835: tiang kayu + lentera kaca + glow tanah saat menyala. */
const Lantern: React.FC<{ x: number; z: number; local: number; lit?: boolean; s?: number }> = ({ x, z, local, lit = false, s = 1 }) => {
  const flick = lit ? 0.92 + Math.sin(local * 0.11) * 0.08 : 1;
  return (
    <group position={[x, terrainH(x, z), z]} scale={[s, s, s]}>
      <Cyl p={[0, 1.6, 0]} s={[0.06, 0.09, 3.2, 0]} c="#4a3220" seg={8} />
      <B p={[0, 2.9, 0]} s={[0.3, 0.42, 0.3]} c={lit ? "#ffd94a" : "#5a6a7a"} />
      <B p={[0, 3.14, 0]} s={[0.4, 0.08, 0.4]} c="#2a2a26" />
      {lit && (
        <group>
          <SphBasic p={[0, 2.9, 0]} s={[0.5 * flick, 0.5 * flick, 0.5 * flick]} c="#ffd94a" op={0.28} />
          <Disc p={[0, 2.9, 0.4]} s={0.6} c="#ffd94a" op={0.12} />
          {/* glow hangat di tanah sekitar lentera */}
          <Disc p={[0, 0.05, 0]} s={1.4} c="#ffb45a" op={0.18} r={[-Math.PI / 2, 0, 0]} />
        </group>
      )}
      <GroundShadow rx={0.5} rz={0.4} op={0.24} />
    </group>
  );
};

/** Penanda survei: tiang + bendera segitiga (oranye Harris / biru Fulton). */
const SurveyMarker: React.FC<{ x: number; z: number; local: number; color: string; s?: number }> = ({ x, z, local, color, s = 1 }) => (
  <group position={[x, terrainH(x, z), z]} scale={[s, s, s]}>
    <Cyl p={[0, 1.0, 0]} s={[0.05, 0.07, 2.0, 0]} c="#f5f2ea" seg={8} />
    <group position={[0, 1.75, 0]} rotation={[0, 0, Math.sin(local * 0.12) * 0.06]}>
      <B p={[0.3, 0, 0]} s={[0.6, 0.35, 0.03]} c={color} />
    </group>
    <GroundShadow rx={0.35} rz={0.3} op={0.22} />
  </group>
);

/** Tiang bendera: tiang + bendera AS 24 bintang sederhana berkibar. */
const FlagPole: React.FC<{ x: number; z: number; local: number; s?: number }> = ({ x, z, local, s = 1 }) => (
  <group position={[x, terrainH(x, z), z]} scale={[s, s, s]}>
    <Cyl p={[0, 2.2, 0]} s={[0.07, 0.09, 4.4, 0]} c="#6a4a2a" seg={8} />
    <Sph p={[0, 4.5, 0]} s={[0.12, 0.12, 0.12]} c="#d8b25a" />
    <group position={[0, 3.9, 0]} rotation={[0, 0, Math.sin(local * 0.12) * 0.06]}>
      <B p={[0.55, 0.18, 0]} s={[1.1, 0.18, 0.04]} c="#a81e2a" />
      <B p={[0.55, 0, 0]} s={[1.1, 0.18, 0.04]} c="#f5f2ea" />
      <B p={[0.55, -0.18, 0]} s={[1.1, 0.18, 0.04]} c="#a81e2a" />
      <B p={[0.2, 0, 0.01]} s={[0.4, 0.54, 0.05]} c="#1d4a8a" />
    </group>
    <GroundShadow rx={0.5} rz={0.4} op={0.24} />
  </group>
);

/** Pagar kayu: tiang + 2 rel. */
const Fence: React.FC<{ x: number; z: number; s?: number; rot?: number }> = ({ x, z, s = 1, rot = 0 }) => (
  <group position={[x, terrainH(x, z), z]} scale={[s, s, s]} rotation={[0, rot, 0]}>
    {[-1.5, -0.5, 0.5, 1.5].map((dx, i) => (
      <B key={i} p={[dx, 0.45, 0]} s={[0.12, 0.9, 0.12]} c="#8a6a42" />
    ))}
    <B p={[0, 0.7, 0]} s={[3.2, 0.1, 0.08]} c="#6a4a2a" />
    <B p={[0, 0.35, 0]} s={[3.2, 0.1, 0.08]} c="#6a4a2a" />
    <GroundShadow rx={1.7} rz={0.5} op={0.24} />
  </group>
);

/** Daun musim gugur jatuh: daun oranye-kuning melayang turun satu arah (loop). */
const FallingLeaves: React.FC<{ local: number; n?: number }> = ({ local, n = 8 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const x = -6 + ((i * 1.9) % 12);
      const z = -6 + ((i * 2.7) % 10);
      const fall = ((local * 0.05 + i * 0.31) % 1) * 7;
      return <SphBasic key={i} p={[x + sway(local, 0.3, 0.05, i), 7 - fall, z]} s={[0.09, 0.05, 0.09]} c={i % 2 ? "#e07b39" : "#e8a83a"} op={0.9} />;
    })}
  </group>
);

/** Kunang-kunang malam: titik kuning melayang pelan. */
const Fireflies: React.FC<{ local: number; n?: number }> = ({ local, n = 10 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const x = -6 + ((i * 1.7) % 12);
      const z = -8 + ((i * 2.3) % 12);
      const glow = 0.4 + 0.6 * Math.abs(Math.sin(local * 0.06 + i * 1.3));
      return <SphBasic key={i} p={[x + sway(local, 0.5, 0.02, i * 2.1), 1.5 + ((i * 0.7) % 3), z]} s={[0.07, 0.07, 0.07]} c="#ffe9a0" op={glow} />;
    })}
  </group>
);

/** Salju tipis (S10, Upper Peninsula dingin): titik putih turun pelan. */
const LightSnow: React.FC<{ local: number; n?: number }> = ({ local, n = 10 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const x = -6 + ((i * 1.9) % 12);
      const z = -6 + ((i * 2.7) % 10);
      const fall = ((local * 0.04 + i * 0.29) % 1) * 7;
      return <SphBasic key={i} p={[x + sway(local, 0.25, 0.04, i), 7 - fall, z]} s={[0.07, 0.07, 0.07]} c="#ffffff" op={0.85} />;
    })}
  </group>
);

/** Foreground organik dasar frame (PENGGANTI Parapet): pagar kayu,
 *  penanda survei, tong, pohon ek, semak — berwarna dan bertekstur.
 *  Posisi DIUKUR dari still v2 #23: layar x ~= 459 + 253 * worldX di
 *  z~5.2, jadi prop hanya utuh bila worldX dalam [-1.5, 2.0] dan
 *  z 4.9-5.4. */
const OrganicForeground: React.FC<{ local: number; night?: boolean; bushL?: [number, number]; bushR?: [number, number] }> = ({ local, night = false, bushL = [-1.0, 5.3], bushR = [1.6, 4.9] }) => (
  <group>
    <Lantern x={-1.4} z={5.3} local={local} lit={night} s={1.0} />
    <Bush x={bushL[0]} z={bushL[1]} s={1.0} />
    <Rock x={0.3} z={5.4} s={1.0} />
    <Fence x={1.05} z={5.3} s={0.75} />
    <Oak x={2.35} z={5.2} s={0.5} />
    <Rock x={-1.5} z={4.9} s={0.8} />
    <Bush x={bushR[0]} z={bushR[1]} s={0.7} />
    <SurveyMarker x={-1.85} z={5.0} local={local} color="#e07b39" s={0.8} />
    <SurveyMarker x={1.85} z={5.0} local={local} color="#1f4e79" s={0.8} />
  </group>
);

const CFGS: Cfg[] = [
  // S1 hook siang: langit biru, Toledo + pelabuhan di belakang
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [-7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S2 di balik peta tua: langit tenang
  { skyTop: "#2a5a8a", skyHor: "#b8d0ec", fog: "#7a9ab8", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 18, fogFar: 70 },
  // S3 survei siang
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S4 di balik peta utama: langit tenang
  { skyTop: "#2a5a8a", skyHor: "#b8d0ec", fog: "#7a9ab8", sunPos: [8, 14, -55], sunR: 2.8, sunColor: "#f2ead8", camPos: [0, 3.2, 14], camLook: [0, 1.2, -5], fov: 46, dirColor: "#ffe9b0", dirPos: [8, 12, 6], dirInt: 1.5, amb: 1.2, fogNear: 18, fogFar: 70 },
  // S5 dua gubernur siang
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [-7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S6 anggaran siang
  { skyTop: "#2f6fb8", skyHor: "#d8e8f8", fog: "#a8c8e8", sunPos: [7, 13, -55], sunR: 2.4, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#fff2d0", dirPos: [6, 12, 8], dirInt: 1.5, amb: 1.35, fogNear: 18, fogFar: 70 },
  // S7 milisi sore: horizon hangat keemasan
  { skyTop: "#3a6fb0", skyHor: "#f2d8a0", fog: "#b8a888", sunPos: [-7, 10, -55], sunR: 2.6, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.5, amb: 1.3, fogNear: 18, fogFar: 70 },
  // S8 Phillips Corners sore
  { skyTop: "#3a6fb0", skyHor: "#f2d8a0", fog: "#b8a888", sunPos: [7, 10, -55], sunR: 2.6, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.5, amb: 1.3, fogNear: 18, fogFar: 70 },
  // S9 sidang tengah malam: langit biru malam, bulan pucat
  { skyTop: "#0e1a3a", skyHor: "#2a3a5a", fog: "#1a2a4a", sunPos: [7, 14, -55], sunR: 1.8, sunColor: "#f2ead8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#9ab0ff", dirPos: [6, 12, 8], dirInt: 0.9, amb: 0.9, fogNear: 18, fogFar: 70 },
  // S10 Upper Peninsula dingin membiru
  { skyTop: "#2a4a6a", skyHor: "#b8c8d8", fog: "#7a9ab8", sunPos: [6, 12, -55], sunR: 2.6, sunColor: "#f2e8d8", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#c8d8e8", dirPos: [6, 10, 6], dirInt: 1.2, amb: 1.1, fogNear: 18, fogFar: 70 },
  // S11 twist: senja hangat tembaga
  { skyTop: "#3a5a8a", skyHor: "#f2c890", fog: "#8a9ab8", sunPos: [-7, 10, -55], sunR: 2.6, sunColor: "#ffd9a0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 8], dirInt: 1.4, amb: 1.25, fogNear: 18, fogFar: 70 },
  // S12 end card pagi hangat
  { skyTop: "#2f6fb8", skyHor: "#e8d8b8", fog: "#a8c8e8", sunPos: [6, 12, -55], sunR: 2.8, sunColor: "#fff2c0", camPos: [0, 3.4, 14], camLook: [0, 2.2, -5], fov: 46, dirColor: "#ffcf9e", dirPos: [6, 10, 6], dirInt: 1.5, amb: 1.3, fogNear: 18, fogFar: 70 },
];

/* ------------------------------------------------------------------ */
/* Dunia per adegan.                                                   */
/* ------------------------------------------------------------------ */

const Scene1World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={11} z={-32} local={local} s={1.3} />
    <Cloud x={5} y={13} z={-48} local={local} s={0.9} />
    <Cloud x={0} y={14} z={-38} local={local} s={0.7} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={-5.5} z={-11} s={1.0} />
    <Hills x={5.0} z={-11.5} s={0.8} />
    {/* Toledo + pelabuhan di belakang: gudang + dermaga + rumah */}
    <Warehouse x={-3.4} z={-9.5} s={1.0} local={local} />
    <Dock x={2.5} z={-8.5} s={1.0} local={local} />
    <House x={4.6} z={-9.5} s={0.9} local={local} rot={-0.08} />
    <House x={-5.2} z={-9} s={0.85} local={local} rot={0.08} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <TallOak x={6.4} z={-3.5} s={0.9} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <SurveyMarker x={-3.4} z={-1} local={local} color="#e07b39" />
    <SurveyMarker x={3.4} z={-1} local={local} color="#1f4e79" />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene2World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={0} z={-11} s={1.2} />
  </group>
);

const Scene3World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <Cloud x={6} y={13} z={-48} local={local} s={0.8} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={-5.5} z={-11} s={1.0} />
    {/* lapangan survei: penanda oranye + biru berbaris */}
    <SurveyMarker x={-4.5} z={-6} local={local} color="#e07b39" />
    <SurveyMarker x={-2.5} z={-7} local={local} color="#e07b39" />
    <SurveyMarker x={2.5} z={-7} local={local} color="#1f4e79" />
    <SurveyMarker x={4.5} z={-6} local={local} color="#1f4e79" />
    <House x={-5.5} z={-9} s={0.8} local={local} rot={0.08} />
    <House x={5.5} z={-9} s={0.8} local={local} rot={-0.08} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <TallOak x={6.4} z={-3.5} s={0.9} />
    <Fence x={-2.8} z={-2} s={1.0} />
    <Fence x={2.8} z={-2} s={1.0} />
    <FallingLeaves local={local} />
    {/* FIX kaki-di-atas-semak (5 Des): semak foreground digeser ke
        tepi frame supaya kaki kedua surveyor menapak di rumput/jalan,
        bukan di atas semak. */}
    <OrganicForeground local={local} bushL={[-1.9, 5.3]} bushR={[2.6, 4.9]} />
  </group>
);

const Scene4World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={0} z={-11} s={1.2} />
  </group>
);

const Scene5World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <Cloud x={6} y={13} z={-48} local={local} s={0.8} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={-5.5} z={-11} s={1.0} />
    {/* Toledo di belakang: rumah + gudang + dermaga */}
    <House x={-4.6} z={-9} s={0.9} local={local} rot={0.08} />
    <Warehouse x={0} z={-9.5} s={0.95} local={local} />
    <House x={4.6} z={-9} s={0.85} local={local} rot={-0.08} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <TallOak x={6.4} z={-3.5} s={0.9} />
    <SurveyMarker x={-3.4} z={-1} local={local} color="#e07b39" />
    <SurveyMarker x={3.4} z={-1} local={local} color="#1f4e79" />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene6World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <Cloud x={6} y={13} z={-48} local={local} s={0.8} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={-5.5} z={-11} s={1.0} />
    {/* kantor perbendaharaan: rumah besar + gudang */}
    <House x={0} z={-9} s={1.1} local={local} />
    <Warehouse x={-4.8} z={-9} s={0.85} local={local} />
    <House x={4.8} z={-9} s={0.8} local={local} rot={-0.08} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <TallOak x={6.4} z={-3.5} s={0.9} />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene7World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <Cloud x={6} y={13} z={-48} local={local} s={0.8} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={-5.5} z={-11} s={1.0} />
    {/* Perrysburg / Fort Miami di seberang Maumee */}
    <Fort x={-3.4} z={-9.5} s={1.0} local={local} />
    <House x={3.4} z={-9.5} s={0.9} local={local} rot={-0.08} />
    <House x={0} z={-10.5} s={0.8} local={local} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <TallOak x={6.4} z={-3.5} s={0.9} />
    <FlagPole x={5.8} z={-4} local={local} s={1.0} />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene8World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <Cloud x={6} y={13} z={-48} local={local} s={0.8} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={-5.5} z={-11} s={1.0} />
    {/* Phillips Corners: ladang + pagar + rumah petani */}
    <House x={-4.8} z={-9} s={0.9} local={local} rot={0.08} />
    <House x={4.8} z={-9} s={0.85} local={local} rot={-0.08} />
    <Fence x={-3.0} z={-2.5} s={1.0} />
    <Fence x={3.0} z={-2.5} s={1.0} />
    <Oak x={-6.2} z={-3} s={1.1} />
    <TallOak x={6.4} z={-3.5} s={1.0} />
    {/* FIX kaki-di-atas-semak (5 Des): dua semak tengah digeser ke
        tepi frame (x -3.6 / +3.8) supaya kaki Brown + Stickney menapak
        di rumput, bukan di atas semak. */}
    <Bush x={-3.6} z={-2} s={1.0} />
    <Bush x={3.8} z={-2} s={0.9} />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene9World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={-5.5} z={-11} s={1.0} />
    {/* malam: sekolah tua Toledo di tengah, lentera menyala */}
    <Schoolhouse x={0} z={-7.5} s={1.1} local={local} lit />
    <House x={-4.8} z={-8} s={0.85} local={local} lit rot={0.08} />
    <House x={4.8} z={-8} s={0.8} local={local} lit rot={-0.08} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <TallOak x={6.4} z={-3.5} s={0.9} />
    <Lantern x={-3.4} z={-1} local={local} lit />
    <Lantern x={3.4} z={-1} local={local} lit />
    {/* PointLight hangat di posisi lentera: jendela/lentera memberi
        glow lokal ke tanah sekitar (three r155+ = physical lights). */}
    <pointLight position={[-3.4, 2.9, -1]} color="#ffb45a" intensity={10} distance={9} decay={2} />
    <pointLight position={[3.4, 2.9, -1]} color="#ffb45a" intensity={10} distance={9} decay={2} />
    <Fireflies local={local} />
    <OrganicForeground local={local} night />
  </group>
);

const Scene10World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <Cloud x={6} y={13} z={-48} local={local} s={0.8} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={-5.5} z={-11} s={1.0} />
    {/* Ann Arbor dingin: rumah + pohon gundul bersalju */}
    <House x={-4.6} z={-9} s={0.9} local={local} rot={0.08} />
    <House x={4.6} z={-9} s={0.85} local={local} rot={-0.08} />
    <House x={0} z={-10.5} s={0.8} local={local} />
    <Oak x={-6.2} z={-3} s={0.9} />
    <TallOak x={6.4} z={-3.5} s={0.85} />
    <LightSnow local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene11World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-5} y={12} z={-38} local={local} s={1.1} />
    <Cloud x={6} y={13} z={-48} local={local} s={0.8} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={-5.5} z={-11} s={1.0} />
    {/* Upper Peninsula senja hangat: bukit + tambang (gerobak + tumpukan) */}
    <House x={-4.8} z={-9} s={0.85} local={local} rot={0.08} />
    <House x={4.8} z={-9} s={0.8} local={local} rot={-0.08} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <TallOak x={6.4} z={-3.5} s={0.9} />
    <Bush x={-2.6} z={-2} s={1.0} />
    <Bush x={2.8} z={-2.5} s={0.9} />
    <FallingLeaves local={local} />
    <OrganicForeground local={local} />
  </group>
);

const Scene12World: React.FC<{ local: number; cfg: Cfg }> = ({ local, cfg }) => (
  <group>
    <Sky cfg={cfg} local={local} />
    <Cloud x={-6} y={12} z={-32} local={local} s={1.2} />
    <Cloud x={5} y={11} z={-48} local={local} s={1.0} />
    <Cloud x={0} y={14} z={-38} local={local} s={0.7} />
    <StripGround local={local} />
    <TreeLine />
    <Hills x={-5.5} z={-11} s={1.0} />
    <Hills x={5.0} z={-11.5} s={0.8} />
    {/* end card: Toledo + pelabuhan pagi hangat */}
    <Warehouse x={-3.4} z={-9.5} s={1.0} local={local} />
    <Dock x={2.5} z={-8.5} s={1.0} local={local} />
    <House x={4.6} z={-9.5} s={0.9} local={local} rot={-0.08} />
    <Oak x={-6.2} z={-3} s={1.0} />
    <TallOak x={6.4} z={-3.5} s={0.9} />
    <FallingLeaves local={local} />
    {/* FIX kaki-di-atas-semak (5 Des): semak foreground digeser ke
        tepi frame supaya kaki Lucas menapak di rumput/jalan, bukan di
        atas semak (end card, paling jelas). */}
    <OrganicForeground local={local} bushL={[-1.9, 5.3]} bushR={[2.6, 4.9]} />
  </group>
);

const WORLDS: React.FC<{ local: number; cfg: Cfg }>[] = [
  Scene1World, Scene2World, Scene3World, Scene4World, Scene5World,
  Scene6World, Scene7World, Scene8World, Scene9World, Scene10World,
  Scene11World, Scene12World,
];

export type CamDrift = { x: number; y: number; z: number };

const Inner: React.FC<{ scene: number; local: number; drift?: CamDrift }> = ({ scene, local, drift }) => {
  const { camera, advance } = useThree();
  const cfg = CFGS[scene];
  const World = WORLDS[scene];
  const [warmHandle] = useState(() => delayRender("toledo warmup"));
  useEffect(() => {
    const id = setTimeout(() => {
      advance(performance.now());
      continueRender(warmHandle);
    }, 0);
    return () => clearTimeout(id);
  }, [advance, warmHandle]);

  const cam = camera as THREE.PerspectiveCamera;
  // Drift kamera 3D (parallax asli): kamera = camPos + drift,
  // lookAt ikut bergeser 0.5x drift. Tanpa drift (stills lama) = 0.
  const dx = drift?.x ?? 0;
  const dy = drift?.y ?? 0;
  const dz = drift?.z ?? 0;
  cam.position.set(cfg.camPos[0] + dx, cfg.camPos[1] + dy, cfg.camPos[2] + dz);
  cam.lookAt(cfg.camLook[0] + dx * 0.5, cfg.camLook[1] + dy * 0.5, cfg.camLook[2]);
  cam.fov = cfg.fov;
  cam.updateProjectionMatrix();

  // Malam: lampu lebih redup supaya jendela + lentera yang bersinar.
  const night = scene === 8;
  return (
    <group>
      <ambientLight intensity={cfg.amb * 1.3} color={night ? "#a8b8e8" : "#fff4e0"} />
      <hemisphereLight args={night ? ["#2a3a5a", "#1a2410", 0.85] : ["#cfe4ff", "#8a9a6a", 0.85]} />
      <directionalLight position={cfg.dirPos} color={cfg.dirColor} intensity={cfg.dirInt * 1.3} />
      <World local={local} cfg={cfg} />
    </group>
  );
};

/** Dunia 3D untuk satu adegan. Dipakai Video52 di bawah overlay karakter.
 *  `drift` = pergeseran kamera 3D per frame (dari Video52, smootherstep
 *  per scene): lateral ±0.35m, vertikal ±0.12m, dolly -0.5m di z. */
export const World3D: React.FC<{ scene: number; local: number; drift?: CamDrift }> = ({ scene, local, drift }) => (
  <AbsoluteFill>
    <ThreeCanvas
      width={1080}
      height={1920}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 46, near: 0.2, far: 400, position: [0, 3.4, 16] }}
    >
      <Inner scene={scene} local={local} drift={drift} />
    </ThreeCanvas>
  </AbsoluteFill>
);
