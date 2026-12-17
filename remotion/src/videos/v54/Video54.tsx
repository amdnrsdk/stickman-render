// "Video54": War of the Stray Dog (1925), History Rush #28.
// "A Dog Crossed a Border. Greece Paid £45,000."
// 12 adegan (timing FINAL WhisperX di story.ts — mix md5
// 89a1d31b544925ea02e3063044553b19, 60,000 dtk), 3 beat, 2 lokasi
// (perbatasan Belasitsa + Petrich/Jenewa).
// Okt 1925: tentara Yunani mengejar anjingnya melewati perbatasan
// Demir Kapia, penjaga Bulgaria menembaknya; kapten berbendera putih
// (Vassiliadis) ditembak juga; Pangalos ultimatum 48 jam (maaf, hukum
// penembak, 2 juta franc); Bulgaria menawarkan penyelidikan, Pangalos
// menolak, 20.000 tentara masuk 22 Okt tanpa deklarasi perang;
// berbaris ke Petrich — kota TIDAK pernah direbut (gencatan Liga
// datang beberapa jam sebelum serangan ke kota); Liga menghentikan
// perang, putusan Dewan 14 Des 1925 — Yunani pelanggar Piagam,
// membayar Bulgaria £45.000; dua tahun sebelumnya Italia menginvasi
// Corfu dan Yunani membayar Italia — kini Yunani membayar lagi.
// Total korban >170 (50 Bulgaria + 121 Yunani, klaim Bulgaria).
// Fakta terverifikasi di RESEARCH-BRIEF.md. BENDERA 1925: Yunani =
// salib biru di putih (1822-1978). Bulgaria = triwarna
// putih-hijau-merah (1878-1946, tanpa emblem komunis). Liga
// Bangsa-Bangsa TIDAK punya bendera resmi 1925 — JANGAN karang
// bendera Liga; pakai plakat "LEAGUE OF NATIONS" + peta.
// KARAKTER: greek (tentara Yunani, seragam khaki/hijau zaitun 1925,
// helm Adrian, senapan bolt-action), bulgarian (penjaga Bulgaria,
// seragam hijau gelap, topi), captain (perwira, bendera putih —
// TANPA adegan penembakan grafis, hanya bendera putih jatuh /
// kapten terkulai), pangalos (jenderal berkumis, seragam gala +
// medali — acuan foto PD pangalos-1925.jpg), league (delegasi Liga,
// jas gelap, Jenewa), italian (perwira Italia, Corfu 1923),
// civilian (warga sipil Balkan, gerobak pengungsi), DOG (anjing
// gembala Balkan cokelat-amber, ukuran sedang, ekor melengkung —
// motif utama, bentuk/warna HARUS konsisten di semua shot).
// NADA: RINGAN dengan hormat — absurditasnya anjing, bukan kematian
// 170 orang (S3-S4 dan S8 serius, TANPA overshoot).
// GERAK: WRY BRISK (MOTION.md — ease-out-expo, masuk 200-350 ms,
// overshoot 5-10% hanya untuk kata beat/angka, TANPA overshoot di
// S3/S4/S8).
// ATURAN KEJELASAN GERAK (bill 1 Des 2026, MENGIKAT): setiap gerakan
// JELAS dan bermaksud. Jalan = kaki naik-turun bergantian DAN badan
// maju jelas. Snap ekspresi = mata/mulut berubah seketika dan besar.
// Prop = arah + tujuan kelihatan. LARANGAN KERAS: TIDAK ADA
// sin(local*...) bebas pada badan atau kepala; kepala hanya menoleh ke
// arah yang jelas; TIDAK ADA loop kedip idle; TIDAK ADA pointPump.
// KAMERA GLIDING 90% (bill 4 Des 2026): tiap shot kamera bergerak pelan
// dan halus sepanjang shot (smootherstep dolly-in + pan kecil
// bermaksud), bukan locked-off. S1 hook tetap punch cepat 1->1.16
// dalam 10 f lalu creep pelan; S11 twist push-in 1.02->1.08. Zoom dijaga
// 1.02-1.19 dan pan maks 16 px supaya tepi frame tetap tertutup dan
// kepala/prop tidak terpotong. ADEGAN JALAN KAKI (S7): panX = 0,
// kamera JANGAN drift kiri-kanan.
// ADEGAN SENSITIF: penembakan L2-L3 TIDAK DIGAMBARKAN (tidak ada darah,
// tidak ada luka tembak, tidak ada mayat dekat) — hanya dentuman jauh
// + tentara terkulai + bendera putih jatuh. Korban sipil L7: desa
// kosong/dievakuasi + gerobak pengungsi, TANPA mayat grafis.
// Motif yang diulang: ANJING (S1 -> S2-S3 -> S11-S12) + GARIS
// PERBATASAN (garis putih di tanah, tiang penanda, garis di peta).
// Palet komplementer KONSISTEN: HIJAU PINUS DALAM ~#1E4D3B lawan AMBER
// PANEN ~#E0A030; S8-S9 dingin membiru -> S11-S12 kilau amber hangat
// saat "All because a dog crossed a border". VISUAL: TIDAK ADA Parapet
// / pita gelap di dasar frame; foreground organik; TIDAK ADA kotak
// hitam / bidang gelap polos di frame mana pun.
// FOTO PD (S3): Agence Meurisse, 1 November 1925, lokasi perbatasan
// tempat insiden bermula (7000x5055, md5
// fcc75459950528eb0b1482287a73bffd, Public domain). File
// public/border-site-meurisse-1925.jpg, dimuat via staticFile seperti
// v50/v53. Caption jujur: "The border post, photographed
// November 1925." POTRET PD (S5): Pangalos 1925
// (public/pangalos-1925.jpg, md5 1c60b586cb3b85c4612e9a3e9cee90a5).
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3).
// TOTAL_FRAMES = 1800. world3d.tsx v54 — file ini HANYA memakai export
// World3D-nya, tidak menulis ulang dunianya.

import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { KARAOKE } from "./karaoke";
import { World3D } from "./world3d";
import { BEAT_LABELS, MAP_A, MAP_B, SHOTS, shotAt } from "./story";

const INK = "#241726"; // plum ink, bean-head canon (v01/toon.ts)
const SKIN = "#ffe2c2";
const SKIN_SHADE = "#f0c09e";
const MOUTH_DARK = "#5a1e28";
const BRASS = "#d8b25a"; // kancing kuningan + lencana
const MUSKET_WOOD = "#6a4a2a";
const MUSKET_STEEL = "#2a2a26";
const TROUSER = "#4a3826";
const TROUSER_DARK = "#33261a";
const BOOT = "#3a2a1a";
// Easing WRY BRISK (MOTION.md): ease-out-expo, masuk 200-350 ms,
// overshoot 5-10% hanya untuk kata beat/angka.
const ENERGETIC = Easing.out(Easing.exp);

/* ------------------------------------------------------------------ */
/* Character: BEAN-HEAD (basis v53/Video53.tsx + v01/toon.ts).         */
/* Kotak natural 360 x 520 (kaki menapak y=500). Kepala bean 200x192   */
/* = 38% tinggi total. Badan ramping 130x190.                           */
/* Gerakan (aturan bill 27 Nov + 1 Des 2026): kaki jalan KANAN lalu    */
/* KIRI bergantian MENGANGKAT KE ATAS (vertikal, 12 f/langkah, lift    */
/* 32 px) + lutut menekuk jelas di kaki yang terangkat; badan maju ke  */
/* depan lewat x di Scene (bukan di komponen); bob berdiri = 0         */
/* (karakter diam benar-benar diam); bob jalan hanya untuk pose         */
/* "walk". Kepala HANYA menoleh ke arah yang jelas: headTilt dihitung  */
/* scene lewat interpolate (snap ke arah, lalu ditahan) — TIDAK ADA    */
/* osilasi sinus pada kepala. TIDAK ADA kedip idle, TIDAK ADA          */
/* pointPump. MULUT: bentuk tetap sesuai ekspresi, TIDAK PERNAH        */
/* bergerak mengikuti narasi (aturan mulut bill 28 Nov). TIDAK ADA     */
/* prop speaking.                                                       */
/* ------------------------------------------------------------------ */

type CharKind = "greek" | "bulgarian" | "captain" | "pangalos" | "league" | "italian" | "civilian";
type CharPose = "stand" | "surrender" | "walk" | "point" | "pointL" | "cross" | "carry" | "raise" | "duck" | "sit" | "clutch" | "musketUp";
type Expr = "stern" | "angry" | "laugh" | "worried" | "shock" | "smile";

const starPath = (cx: number, cy: number, ro = 16, ri = 6.5): string =>
  `M ${cx} ${cy - ro} L ${cx + ri * 0.7} ${cy - ri * 0.7} L ${cx + ro} ${cy} ` +
  `L ${cx + ri * 0.7} ${cy + ri * 0.7} L ${cx} ${cy + ro} L ${cx - ri * 0.7} ${cy + ri * 0.7} ` +
  `L ${cx - ro} ${cy} L ${cx - ri * 0.7} ${cy - ri * 0.7} Z`;

/** Helm Adrian 1925 (tentara Yunani + Italia): kubah baja + tepi
 *  lebar + jambul depan. */
const adrianHelmet = (fill: string) => (
  <>
    <path d="M118,74 C116,30 144,12 180,12 C216,12 244,30 242,74 C228,58 206,50 180,50 C154,50 132,58 118,74 Z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={180} cy={74} rx={92} ry={10} fill={fill} stroke={INK} strokeWidth={4} />
    <path d="M180,14 L180,52" stroke={INK} strokeWidth={3} />
    <circle cx={180} cy={30} r={6} fill={BRASS} stroke={INK} strokeWidth={2} />
  </>
);

/** Topi perwira berpuncak (kapten + Pangalos): kubah + puncak hitam
 *  + pita emas. */
const peakedCap = (fill: string, band: string) => (
  <>
    <path d="M112,76 C110,36 142,18 180,18 C218,18 250,36 248,76 C232,58 208,50 180,50 C152,50 128,58 112,76 Z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M112,62 Q180,48 248,62" fill="none" stroke={band} strokeWidth={5} />
    <ellipse cx={180} cy={78} rx={70} ry={8} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
    <circle cx={180} cy={36} r={7} fill={band} stroke={INK} strokeWidth={2} />
  </>
);

/** Topi lapangan Bulgaria (hijau gelap, puncak kecil). */
const bulgarianCap = () => (
  <>
    <path d="M112,76 C110,38 142,20 180,20 C218,20 250,38 248,76 C232,58 208,50 180,50 C152,50 128,58 112,76 Z" fill="#2a4a2a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={180} cy={78} rx={62} ry={7} fill="#1a2a1a" stroke={INK} strokeWidth={3} />
    <circle cx={180} cy={38} r={6} fill="#d8b25a" stroke={INK} strokeWidth={2} />
  </>
);

/** Topi bowler delegasi Liga (Jenewa). */
const bowler = () => (
  <>
    <path d="M128,72 C126,30 150,12 180,12 C210,12 234,30 232,72 C218,56 200,50 180,50 C160,50 142,56 128,72 Z" fill="#1a1a1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={180} cy={74} rx={88} ry={9} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
    <path d="M128,60 Q180,46 232,60" fill="none" stroke="#3a3a3a" strokeWidth={4} />
  </>
);

/** Topi datar warga sipil Balkan (cokelat). */
const flatCap = () => (
  <>
    <path d="M108,76 C108,32 138,8 180,8 C222,8 252,32 252,76 C234,58 208,50 180,50 C152,50 126,58 108,76 Z" fill="#7a5a3a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={222} cy={76} rx={34} ry={7} fill="#5a3a22" stroke={INK} strokeWidth={3} />
  </>
);

const BeanHead: React.FC<{
  x: number;
  y: number;
  scale?: number;
  kind?: CharKind;
  pose?: CharPose;
  expr?: Expr;
  local?: number;
  lean?: number;
  headTilt?: number;
  flip?: boolean;
  musket?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  kind = "greek",
  pose = "stand",
  expr = "stern",
  local = 0,
  lean = 0,
  headTilt = 0,
  flip = false,
  musket,
}) => {
  const uid = useId().replace(/:/g, "");
  const walking = pose === "walk";
  const stepLen = 12;
  const stepIdx = Math.floor(local / stepLen);
  const stepT = (local % stepLen) / stepLen;
  const liftPhase = Math.sin(stepT * Math.PI);
  const LIFT = 32;
  const leftLifting = stepIdx % 2 === 0;
  const liftL = walking && leftLifting ? LIFT * liftPhase : 0;
  const liftR = walking && !leftLifting ? LIFT * liftPhase : 0;
  const bob = pose === "walk" ? -Math.abs(Math.sin(local * 0.26)) * 12 : 0;
  const armLiftL = walking && !leftLifting ? 6 * liftPhase : 0;
  const armLiftR = walking && leftLifting ? 6 * liftPhase : 0;

  const EX = 152;
  const EX2 = 208;
  const EY = 118;
  const MX = 180;
  const MY = 152;

  const skinFill = SKIN;
  const skinShade = SKIN_SHADE;

  const eyes = () => {
    switch (expr) {
      case "shock": {
        return (
          <>
            <ellipse cx={EX} cy={EY} rx={17} ry={18} fill="#ffffff" stroke={INK} strokeWidth={4} />
            <ellipse cx={EX2} cy={EY} rx={17} ry={18} fill="#ffffff" stroke={INK} strokeWidth={4} />
            <circle cx={EX} cy={EY + 1} r={5} fill={INK} />
            <circle cx={EX2} cy={EY + 1} r={5} fill={INK} />
          </>
        );
      }
      case "stern":
        return (
          <>
            <path d={`M ${EX - 14} ${EY} A 14 12 0 0 1 ${EX + 14} ${EY} Z`} fill={INK} />
            <line x1={EX - 15} y1={EY} x2={EX + 15} y2={EY} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d={`M ${EX2 - 14} ${EY} A 14 12 0 0 1 ${EX2 + 14} ${EY} Z`} fill={INK} />
            <line x1={EX2 - 15} y1={EY} x2={EX2 + 15} y2={EY} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </>
        );
      case "angry":
        return (
          <>
            <path d={`M ${EX - 12} ${EY - 10} L ${EX + 12} ${EY} L ${EX - 12} ${EY + 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${EX2 + 12} ${EY - 10} L ${EX2 - 12} ${EY} L ${EX2 + 12} ${EY + 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case "laugh":
        return (
          <>
            <path d={`M ${EX - 14} ${EY + 4} Q ${EX} ${EY - 14} ${EX + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <path d={`M ${EX2 - 14} ${EY + 4} Q ${EX2} ${EY - 14} ${EX2 + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          </>
        );
      case "worried":
        return (
          <>
            <ellipse cx={EX} cy={EY} rx={5.5} ry={8} fill={INK} />
            <ellipse cx={EX2} cy={EY} rx={5.5} ry={8} fill={INK} />
          </>
        );
      case "smile":
        return (
          <>
            <path d={`M ${EX - 14} ${EY + 4} A 15 12 0 0 1 ${EX + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <path d={`M ${EX2 - 14} ${EY + 4} A 15 12 0 0 1 ${EX2 + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            <ellipse cx={EX} cy={EY} rx={7} ry={10} fill={INK} />
            <ellipse cx={EX2} cy={EY} rx={7} ry={10} fill={INK} />
          </>
        );
    }
  };

  const brows = () => {
    const sw = 6;
    switch (expr) {
      case "shock":
        return (
          <>
            <path d={`M ${EX - 14} ${EY - 24} Q ${EX} ${EY - 32} ${EX + 14} ${EY - 24}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
            <path d={`M ${EX2 - 14} ${EY - 24} Q ${EX2} ${EY - 32} ${EX2 + 14} ${EY - 24}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          </>
        );
      case "angry":
        return (
          <>
            <line x1={EX - 14} y1={EY - 28} x2={EX + 14} y2={EY - 12} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
            <line x1={EX2 + 14} y1={EY - 28} x2={EX2 - 14} y2={EY - 12} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          </>
        );
      case "stern":
        return (
          <>
            <line x1={EX - 14} y1={EY - 24} x2={EX + 14} y2={EY - 16} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
            <line x1={EX2 + 14} y1={EY - 24} x2={EX2 - 14} y2={EY - 16} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          </>
        );
      case "worried":
        return (
          <>
            <line x1={EX - 14} y1={EY - 16} x2={EX + 14} y2={EY - 24} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
            <line x1={EX2 + 14} y1={EY - 16} x2={EX2 - 14} y2={EY - 24} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            <path d={`M ${EX - 13} ${EY - 20} Q ${EX} ${EY - 25} ${EX + 13} ${EY - 20}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
            <path d={`M ${EX2 - 13} ${EY - 20} Q ${EX2} ${EY - 25} ${EX2 + 13} ${EY - 20}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          </>
        );
    }
  };

  // MULUT: bentuk TETAP sesuai ekspresi saja (aturan mulut bill 28 Nov).
  // Tidak ada animasi mulut mengikuti narasi; tidak ada prop speaking.
  const mouth = () => {
    switch (expr) {
      case "shock":
        return <ellipse cx={MX} cy={MY + 2} rx={15} ry={18} fill={MOUTH_DARK} stroke={INK} strokeWidth={4} />;
      case "angry":
        return <path d={`M ${MX - 14} ${MY + 2} L ${MX + 14} ${MY + 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "laugh":
        return (
          <>
            <path d={`M ${MX - 22} ${MY - 6} A 22 14 0 0 0 ${MX + 22} ${MY - 6} Z`} fill={MOUTH_DARK} stroke={INK} strokeWidth={4} />
            <rect x={MX - 16} y={MY - 5} width={32} height={9} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
            <line x1={MX - 5} y1={MY - 5} x2={MX - 5} y2={MY + 4} stroke={INK} strokeWidth={2} />
            <line x1={MX + 6} y1={MY - 5} x2={MX + 6} y2={MY + 4} stroke={INK} strokeWidth={2} />
          </>
        );
      case "stern":
        return <path d={`M ${MX - 13} ${MY + 2} L ${MX + 13} ${MY + 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "worried":
        return <path d={`M ${MX - 14} ${MY} Q ${MX - 7} ${MY - 5} ${MX} ${MY} Q ${MX + 7} ${MY + 5} ${MX + 14} ${MY}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />;
      case "smile":
        return <path d={`M ${MX - 20} ${MY - 4} A 20 12 0 0 0 ${MX + 20} ${MY - 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      default:
        return <line x1={MX - 12} y1={MY} x2={MX + 12} y2={MY - 1} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    }
  };

  const sweat = expr === "stern" || expr === "worried";

  const ARM_L: Record<string, { d: string; hand: [number, number] }> = {
    carry: { d: "M115,228 Q95,280 150,315", hand: [150, 315] },
    pointL: { d: "M115,228 Q71,198 49,166", hand: [49, 166] },
    cross: { d: "M115,228 Q150,290 215,310", hand: [215, 310] },
    duck: { d: "M115,228 Q80,280 60,320", hand: [60, 320] },
    raise: { d: "M115,228 Q82,300 102,352", hand: [102, 352] },
    surrender: { d: "M115,228 Q60,160 48,80", hand: [48, 80] },
    clutch: { d: "M115,228 Q95,170 128,118", hand: [128, 118] },
    musketUp: { d: "M115,228 Q101,282 107,336", hand: [107, 336] },
  };
  const ARM_R: Record<string, { d: string; hand: [number, number] }> = {
    carry: { d: "M245,228 Q265,280 210,315", hand: [210, 315] },
    point: { d: "M245,228 Q289,198 311,166", hand: [311, 166] },
    cross: { d: "M245,228 Q210,290 145,310", hand: [145, 310] },
    duck: { d: "M245,228 Q280,280 300,320", hand: [300, 320] },
    raise: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
    surrender: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
    clutch: { d: "M245,228 Q259,282 253,336", hand: [253, 336] },
    musketUp: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
  };
  const armL = ARM_L[pose] ?? { d: "M115,228 Q101,282 107,336", hand: [107, 336] as [number, number] };
  const armR = ARM_R[pose] ?? { d: "M245,228 Q259,282 253,336", hand: [253, 336] as [number, number] };
  const armLPath = armL.d;
  const armLHand = armL.hand;
  const armRPath = armR.d;
  const armRHand = armR.hand;

  const dynamicPose = pose !== "walk" && pose !== "duck" && pose !== "sit";
  const leftBent = dynamicPose && lean < 0;
  const rightBent = dynamicPose && lean > 0;
  const duckShift = pose === "duck" ? 55 : 0;

  const bodyFill =
    kind === "greek"
      ? "#6a6a42"
      : kind === "bulgarian"
        ? "#2a4a2a"
        : kind === "captain"
          ? "#3a4a5a"
          : kind === "pangalos"
            ? "#2a3a5a"
            : kind === "league"
              ? "#2a2a32"
              : kind === "italian"
                ? "#6a7a6a"
                : "#7a5a3a";

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + bob,
        width: 360,
        height: 520,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
      }}
    >
      <div style={{ width: 360, height: 520, transform: `rotate(${lean}deg)`, transformOrigin: "180px 500px" }}>
      <svg width={360} height={560} viewBox="0 -40 360 560" style={{ marginTop: -40, display: "block" }}>
        <defs>
          <clipPath id={`head-${uid}`}>
            <path d="M180,6 C235,6 278,48 278,100 C278,150 250,192 180,200 C110,192 82,150 82,100 C82,48 125,6 180,6 Z" />
          </clipPath>
          <clipPath id={`body-${uid}`}>
            <path d="M180,198 C220,198 245,228 245,286 C245,340 220,388 180,388 C140,388 115,340 115,286 C115,228 140,198 180,198 Z" />
          </clipPath>
        </defs>
        <g transform={flip ? "translate(360 0) scale(-1 1)" : undefined}>

        {/* kaki: celana panjang gelap + sepatu bot (semua karakter). */}
        {pose === "sit" ? (
          <g>
            <line x1={160} y1={378} x2={104} y2={384} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={104} y2={384} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={104} y1={384} x2={102} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={104} y1={384} x2={102} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <circle cx={104} cy={384} r={8} fill={TROUSER} stroke={INK} strokeWidth={2.5} />
            <rect x={82} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
            <line x1={200} y1={378} x2={256} y2={384} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={256} y2={384} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={256} y1={384} x2={258} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={256} y1={384} x2={258} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <circle cx={256} cy={384} r={8} fill={TROUSER} stroke={INK} strokeWidth={2.5} />
            <rect x={238} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : pose === "duck" ? (
          <g>
            <line x1={160} y1={378} x2={182} y2={438} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={182} y2={438} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={182} y1={438} x2={162} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={182} y1={438} x2={162} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={143} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
            <line x1={200} y1={378} x2={222} y2={438} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={222} y2={438} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={222} y1={438} x2={206} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={222} y1={438} x2={206} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={187} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : leftBent ? (
          <g>
            <line x1={160} y1={378} x2={176} y2={432} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={176} y2={432} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={176} y1={432} x2={162} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={176} y1={432} x2={162} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={143} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : walking && leftLifting && liftL > 4 ? (
          <g>
            <line x1={160} y1={378} x2={180} y2={432} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={180} y2={432} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={180} y1={432} x2={164} y2={490 - liftL} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={180} y1={432} x2={164} y2={490 - liftL} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={145} y={484 - liftL} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : (
          <g transform={`translate(0 ${-liftL})`}>
            <line x1={160} y1={378} x2={157} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={157} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={138} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        )}
        {rightBent ? (
          <g>
            <line x1={200} y1={378} x2={218} y2={432} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={218} y2={432} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={218} y1={432} x2={206} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={218} y1={432} x2={206} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={187} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : walking && !leftLifting && liftR > 4 ? (
          <g>
            <line x1={200} y1={378} x2={220} y2={432} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={220} y2={432} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={220} y1={432} x2={204} y2={490 - liftR} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={220} y1={432} x2={204} y2={490 - liftR} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={185} y={484 - liftR} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : (
          <g transform={`translate(0 ${-liftR})`}>
            <line x1={200} y1={378} x2={203} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={203} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={184} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        )}

        {/* badan + kepala + lengan digeser ke bawah saat duck */}
        <g transform={`translate(0 ${duckShift})`}>
        {/* badan ramping: kapsul 130x190, outline plum */}
        <path
          d="M180,198 C220,198 245,228 245,286 C245,340 220,388 180,388 C140,388 115,340 115,286 C115,228 140,198 180,198 Z"
          fill={bodyFill}
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        {/* rim light: garis cahaya hangat di tepi kanan badan */}
        <path d="M240,228 C246,278 242,330 230,372" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        {/* detail badan per kind */}
        {(kind === "greek" || kind === "bulgarian" || kind === "captain" || kind === "italian") && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            {/* tali senapan diagonal (tentara) */}
            <path d="M138,212 L222,352" stroke="#3a2a18" strokeWidth={10} strokeLinecap="round" />
            <rect x={192} y={250} width={30} height={32} rx={4} fill="#5a6a4a" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* PANGALOS: seragam gala + medali + epaulette emas */}
        {kind === "pangalos" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <ellipse cx={122} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={238} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            {/* tiga medali di dada kiri */}
            <circle cx={148} cy={272} r={10} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d={starPath(148, 272, 7, 3)} fill="#a81e2a" />
            <circle cx={172} cy={284} r={10} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={172} cy={284} r={4} fill="#a81e2a" stroke={INK} strokeWidth={1.5} />
            <circle cx={196} cy={272} r={10} fill="#e8e8e8" stroke={INK} strokeWidth={2.5} />
            <path d={starPath(196, 272, 7, 3)} fill="#1f4e79" />
            <path d="M148,262 L148,246 M172,274 L172,258 M196,262 L196,246" stroke="#a81e2a" strokeWidth={4} />
          </>
        )}
        {/* KAPTEN: epaulette perwira + kerah putih */}
        {kind === "captain" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <ellipse cx={122} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={238} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* LEAGUE: jas gelap + dasi */}
        {kind === "league" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#0a0a0a" stroke={INK} strokeWidth={3} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <path d="M172,214 L188,214 L184,300 L176,300 Z" fill="#1f4e79" stroke={INK} strokeWidth={3} />
            <rect x={168} y={224} width={10} height={44} rx={3} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
            <rect x={182} y={224} width={10} height={44} rx={3} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
          </>
        )}
        {/* CIVILIAN: mantel cokelat + syal */}
        {kind === "civilian" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#3a2a18" stroke={INK} strokeWidth={3} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#e0a030" stroke={INK} strokeWidth={3} />
            <path d="M140,232 Q180,252 220,232" fill="none" stroke="#a81e2a" strokeWidth={10} strokeLinecap="round" />
          </>
        )}
        {/* kepala bean — dibungkus grup headTilt: kepala menoleh ke
            arah yang jelas, putar di leher (180,195); topi + wajah
            ikut. headTilt dihitung scene (interpolate), BUKAN osilasi. */}
        <g transform={`rotate(${headTilt} 180 195)`}>
        <path
          d="M180,6 C235,6 278,48 278,100 C278,150 250,192 180,200 C110,192 82,150 82,100 C82,48 125,6 180,6 Z"
          fill={skinFill}
          stroke={INK}
          strokeWidth={7}
          strokeLinejoin="round"
        />
        <g clipPath={`url(#head-${uid})`}>
          <path d="M252,36 C276,72 280,132 250,188 C264,140 264,82 252,36 Z" fill={skinShade} opacity={0.7} />
        </g>
        {/* rim light kepala: garis cahaya hangat di tepi kanan kepala. */}
        <path d="M264,62 C278,100 274,150 244,184" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        <path d="M262,60 C276,100 272,150 238,182" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={0.55} />

        {/* topi per kind (Video54, Balkan 1925) */}
        {kind === "greek" && adrianHelmet("#5a6a72")}
        {kind === "italian" && adrianHelmet("#6a7a72")}
        {kind === "bulgarian" && bulgarianCap()}
        {kind === "captain" && peakedCap("#3a4a5a", "#d9a441")}
        {kind === "pangalos" && peakedCap("#2a3a5a", "#d9a441")}
        {kind === "league" && bowler()}
        {kind === "civilian" && flatCap()}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
        {/* PANGALOS: kumis tebal jenderal (bentuk tetap) */}
        {kind === "pangalos" && (
          <>
            <path d="M156,158 Q180,148 204,158 Q180,170 156,158 Z" fill="#3a2a1a" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {sweat && (
          <ellipse cx={262} cy={92} rx={7} ry={11} fill="#9fd4ff" stroke={INK} strokeWidth={2.5} />
        )}
        </g>
        {/* lengan digambar SETELAH kepala supaya lengan terangkat
            terlihat di depan wajah, bukan tertutup kepala */}
        <g transform={`translate(0 ${-armLiftL})`}>
          <path d={armLPath} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <circle cx={armLHand[0]} cy={armLHand[1]} r={6.5} fill={INK} />
        </g>
        <g transform={`translate(0 ${-armLiftR})`}>
          <path d={armRPath} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <circle cx={armRHand[0]} cy={armRHand[1]} r={6.5} fill={INK} />
        </g>
        {/* MUSKET: pose musketUp -> laras ke LANGIT di tangan terangkat.
            Pose lain (walk/stand) -> senapan dibawa di SISI BADAN (sejajar
            lengan kanan yang menggantung), bukan melayang di samping kepala
            (bug still v1-v2: musket di (312,80) terlepas dari badan). */}
        {(musket ?? pose === "musketUp") &&
          (pose === "musketUp" ? (
            <g transform="rotate(-14 312 100)">
              <rect x={304} y={14} width={16} height={120} rx={4} fill={MUSKET_STEEL} stroke={INK} strokeWidth={3} />
              <rect x={304} y={134} width={16} height={80} rx={4} fill={MUSKET_WOOD} stroke={INK} strokeWidth={3} />
              <circle cx={312} cy={10} r={5} fill={MUSKET_STEEL} stroke={INK} strokeWidth={2} />
              <rect x={298} y={180} width={28} height={18} rx={4} fill={MUSKET_WOOD} stroke={INK} strokeWidth={3} />
            </g>
          ) : (
            <g transform="rotate(6 270 320)">
              <rect x={262} y={228} width={16} height={120} rx={4} fill={MUSKET_STEEL} stroke={INK} strokeWidth={3} />
              <rect x={262} y={348} width={16} height={78} rx={4} fill={MUSKET_WOOD} stroke={INK} strokeWidth={3} />
              <circle cx={270} cy={224} r={5} fill={MUSKET_STEEL} stroke={INK} strokeWidth={2} />
              <rect x={256} y={394} width={28} height={18} rx={4} fill={MUSKET_WOOD} stroke={INK} strokeWidth={3} />
            </g>
          ))}
        </g>
        </g>
      </svg>
      </div>
    </div>
  );
};

/** Bayangan kontak kecil di bawah kaki supaya karakter "menapak".
 *  foot = offset kaki dalam kotak komponen (BeanHead 500). */
const ContactShadow: React.FC<{ x: number; y: number; scale?: number; foot?: number }> = ({ x, y, scale = 1, foot = 500 }) => {
  const w = 130 * scale;
  return (
    <div
      style={{
        position: "absolute",
        left: x + 180 * scale - w / 2,
        top: y + (foot - 4) * scale,
        width: w,
        height: 22 * scale,
        background: "radial-gradient(ellipse at center, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0) 70%)",
        borderRadius: "50%",
      }}
    />
  );
};

/** Bayangan kontak anjing (S1-S4): tanpa ini anjing terbaca melayang
 *  di atas rumput — kaki anjing tidak menyentuh bidang yang jelas. */
const DogShadow: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 280 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: 22,
      background: "radial-gradient(ellipse at center, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0) 70%)",
      borderRadius: "50%",
      zIndex: 5,
    }}
  />
);

const fitFontSize = (phrase: string): number => {
  const est = phrase.length * 0.68;
  return Math.max(30, Math.min(46, Math.floor(920 / est)));
};

const OUTLINE =
  "0 3px 0 #000000, 3px 0 0 #000000, -3px 0 0 #000000, 0 -3px 0 #000000, 2px 2px 0 #000000, -2px 2px 0 #000000, 2px -2px 0 #000000, -2px -2px 0 #000000, 0 6px 12px rgba(0,0,0,0.55)";

const KaraokeText: React.FC<{ phrase: string }> = ({ phrase }) => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 430, display: "flex", justifyContent: "center", paddingLeft: 30, paddingRight: 30, textAlign: "center" }}>
    <div style={{ fontFamily: "Poppins, 'Poppins ExtraBold', Arial, sans-serif", fontWeight: 800, fontSize: fitFontSize(phrase), lineHeight: 1.05, color: "#ffffff", textShadow: OUTLINE, whiteSpace: "nowrap" }}>
      {phrase}
    </div>
  </div>
);

/** Label tahun + tempat (wajib sejak video 5): tampil di awal tiap beat. */
const DateLabel: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", justifyContent: "center" }}>
    <div style={{ fontFamily: "Poppins, 'Poppins ExtraBold', Arial, sans-serif", fontWeight: 800, fontSize: 44, lineHeight: 1.15, color: "#ffffff", textShadow: OUTLINE, backgroundColor: "rgba(0,0,0,0.45)", borderRadius: 18, padding: "14px 28px", textAlign: "center" }}>
      {text}
    </div>
  </div>
);

/** SATU KATA KUNCI BESAR per beat (aturan @tauugaksih, berlaku semua video
 *  selanjutnya): satu kata per beat, huruf tebal Poppins ExtraBold putih
 *  outline hitam, di tengah frame di samping karaoke. Kata mengatur ritme,
 *  bukan gerakan karakter. Muncul dengan pop kecil lalu diam. */
const BeatWord: React.FC<{ word: string; local: number; top?: number; fontSize?: number; left?: number; width?: number }> = ({ word, local, top = 380, fontSize = 110, left = 0, width = 1080 }) => {
  const enter = local < 8 ? interpolate(local, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC }) : 1;
  const pop = local < 14 ? interpolate(local, [8, 11, 14], [1, 1.02, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  return (
    <div
      style={{
        position: "absolute",
        top: top + (1 - enter) * 20,
        left,
        width,
        textAlign: "center",
        fontFamily: "Poppins, sans-serif",
        fontWeight: 900,
        fontSize,
        letterSpacing: 6,
        color: "#ffffff",
        textShadow: "6px 0 0 #241726, -6px 0 0 #241726, 0 6px 0 #241726, 0 -6px 0 #241726, 4px 4px 0 #241726, -4px -4px 0 #241726, 4px -4px 0 #241726, -4px 4px 0 #241726, 0 10px 18px rgba(0,0,0,0.45)",
        transform: `scale(${(0.94 + enter * 0.06) * pop})`,
        opacity: enter,
        zIndex: 5,
      }}
    >
      {word}
    </div>
  );
};

/** ANJING (motif utama, dari anatomy/dog-border.html): anjing gembala
 *  Balkan cokelat-amber, ukuran sedang, ekor terangkat melengkung,
 *  telinga floppy, dada krem, saddle patch gelap. Bentuk/warna HARUS
 *  konsisten di semua shot (S1, S2, S3, S11, S12). Pose: walk (kaki
 *  depan terangkat melangkahi garis), wait (berdiri, menoleh), sit
 *  (duduk di garis). */
const Dog2D: React.FC<{ x: number; y: number; w?: number; pose?: "walk" | "wait" | "sit"; flip?: boolean; local?: number }> = ({ x, y, w = 520, pose = "walk", flip = false, local = 0 }) => {
  const stepT = (local % 12) / 12;
  const liftPhase = Math.sin(stepT * Math.PI);
  const frontLift = pose === "walk" ? 26 * liftPhase : 0;
  const bob = pose === "walk" ? -Math.abs(Math.sin(local * 0.26)) * 8 : 0;
  const h = w * (240 / 360);
  return (
    <div style={{ position: "absolute", left: x, top: y + bob, width: w, height: h, zIndex: 6 }}>
      <svg width={w} height={h} viewBox="0 0 360 240" style={{ display: "block", transform: flip ? "scaleX(-1)" : undefined }}>
        {/* ekor terangkat melengkung */}
        <path d="M52,118 Q14,88 30,50 Q40,34 56,44" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <path d="M52,118 Q14,88 30,50 Q40,34 56,44" fill="none" stroke="#c98a3a" strokeWidth={10} strokeLinecap="round" />
        {/* kaki belakang: hanya saat tidak duduk (saat duduk tertutup haunch) */}
        {pose !== "sit" && (
          <>
            <line x1={100} y1={150} x2={94} y2={214} stroke={INK} strokeWidth={17} strokeLinecap="round" />
            <line x1={100} y1={150} x2={94} y2={214} stroke="#a86a20" strokeWidth={11} strokeLinecap="round" />
            <line x1={128} y1={152} x2={134} y2={214} stroke={INK} strokeWidth={17} strokeLinecap="round" />
            <line x1={128} y1={152} x2={134} y2={214} stroke="#a86a20" strokeWidth={11} strokeLinecap="round" />
          </>
        )}
        {pose === "sit" ? (
          <>
            {/* duduk: paha belakang menekuk jadi haunch — menempel badan,
                tidak menggantung seperti bola */}
            <ellipse cx={108} cy={170} rx={46} ry={26} fill="#a86a20" stroke={INK} strokeWidth={4} />
            <line x1={120} y1={186} x2={128} y2={214} stroke={INK} strokeWidth={17} strokeLinecap="round" />
            <line x1={120} y1={186} x2={128} y2={214} stroke="#a86a20" strokeWidth={11} strokeLinecap="round" />
            <line x1={238} y1={150} x2={234} y2={214} stroke={INK} strokeWidth={17} strokeLinecap="round" />
            <line x1={238} y1={150} x2={234} y2={214} stroke="#c98a3a" strokeWidth={11} strokeLinecap="round" />
            <line x1={266} y1={152} x2={270} y2={214} stroke={INK} strokeWidth={17} strokeLinecap="round" />
            <line x1={266} y1={152} x2={270} y2={214} stroke="#c98a3a" strokeWidth={11} strokeLinecap="round" />
          </>
        ) : (
          <>
            {/* kaki depan: satu terangkat saat walk */}
            <line x1={238} y1={150} x2={234} y2={214} stroke={INK} strokeWidth={17} strokeLinecap="round" />
            <line x1={238} y1={150} x2={234} y2={214} stroke="#c98a3a" strokeWidth={11} strokeLinecap="round" />
            <line x1={266} y1={152} x2={272 - frontLift * 0.6} y2={214 - frontLift} stroke={INK} strokeWidth={17} strokeLinecap="round" />
            <line x1={266} y1={152} x2={272 - frontLift * 0.6} y2={214 - frontLift} stroke="#c98a3a" strokeWidth={11} strokeLinecap="round" />
          </>
        )}
        {/* badan */}
        <path d="M58,112 C58,78 100,60 158,60 C216,60 258,76 262,108 C264,138 230,158 158,158 C96,158 58,142 58,112 Z" fill="#c98a3a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* saddle patch gelap */}
        <path d="M92,66 C142,56 200,58 240,80 C220,96 180,100 140,96 C110,92 92,82 92,66 Z" fill="#8a5a20" opacity={0.85} />
        {/* dada krem */}
        <path d="M226,102 C246,112 248,140 228,152 C210,158 200,140 205,118 C208,108 216,100 226,102 Z" fill="#f5e6c8" stroke={INK} strokeWidth={3} />
        {/* rim light amber di punggung */}
        <path d="M84,72 C140,58 200,60 244,84" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        {/* kepala */}
        <path d="M252,58 C280,44 312,52 320,78 C326,98 318,118 296,122 C272,126 252,110 250,88 C248,74 248,66 252,58 Z" fill="#c98a3a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* moncong + hidung */}
        <path d="M312,84 L348,96 L344,112 L310,108 Z" fill="#d8a04a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <ellipse cx={346} cy={100} rx={8} ry={6} fill="#2a2018" />
        {/* telinga floppy */}
        <path d="M258,56 C246,40 232,44 236,66 C240,84 254,88 260,76 Z" fill="#8a5a20" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {/* mata */}
        <ellipse cx={292} cy={78} rx={6} ry={8} fill={INK} />
        <path d="M282,66 Q292,60 302,66" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        {/* mulut anjing: garis tetap (tidak bergerak ikut narasi) */}
        <path d="M316,112 Q330,116 342,108" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      </svg>
    </div>
  );
};

/** Bendera putih kapten (S4): tiang + kain putih berkibar pelan.
 *  `fall` 0..1 = bendera jatuh ke tanah (tanpa overshoot, serius). */
const WhiteFlag2D: React.FC<{ x: number; y: number; local: number; fall?: number }> = ({ x, y, local, fall = 0 }) => {
  const wave = Math.sin(local * 0.12) * 3;
  const dropY = fall * 220;
  // tilt 35 (bukan 68): di 68 kain jatuh keluar frame kanan di f510
  // (kain mendarat x ~996-1102); di 35 kain mendarat x ~855-961.
  const tilt = fall * 35;
  return (
    <div style={{ position: "absolute", left: x, top: y + dropY, width: 200, height: 420, transform: `rotate(${tilt}deg)`, transformOrigin: "100px 400px", zIndex: 6 }}>
      <svg width={200} height={420} viewBox="0 0 200 420" style={{ display: "block" }}>
        <rect x={92} y={0} width={12} height={420} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
        <circle cx={98} cy={10} r={9} fill="#d9a441" stroke={INK} strokeWidth={3} />
        <g transform={`translate(104 30) rotate(${wave})`}>
          <rect width={88} height={60} fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          <path d="M0,30 Q22,22 44,30 Q66,38 88,30" fill="none" stroke="#c9c2b2" strokeWidth={3} />
        </g>
      </svg>
    </div>
  );
};

/** Tiang perbatasan 2D foreground (dari anatomy + hairline). */
const BorderPost2D: React.FC<{ x: number; y: number; w?: number; tilt?: number }> = ({ x, y, w = 120, tilt = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 2.2, transform: `rotate(${tilt}deg)`, zIndex: 6 }}>
    <svg width={w} height={w * 2.2} viewBox="0 0 100 220" style={{ display: "block" }}>
      <rect x={32} y={10} width={36} height={200} fill="#4a3220" stroke={INK} strokeWidth={4} />
      <rect x={30} y={10} width={40} height={40} fill="#f5f2ea" stroke={INK} strokeWidth={4} />
      <rect x={24} y={4} width={52} height={10} fill="#2a2018" stroke={INK} strokeWidth={3} />
      <rect x={30} y={90} width={40} height={55} fill="#e8dcc8" stroke={INK} strokeWidth={3} />
    </svg>
  </div>
);

/** Pagar batu Balkan 2D (foreground). */
const StoneWall2D: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 340 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.32, zIndex: 6 }}>
    <svg width={w} height={w * 0.32} viewBox="0 0 340 110" style={{ display: "block" }}>
      <rect x={6} y={10} width={328} height={90} rx={8} fill="#9a8a6a" stroke={INK} strokeWidth={4} />
      {[30, 90, 150, 210, 270].map((cx) => (
        <rect key={cx} x={cx} y={10} width={60} height={40} fill="#b8a888" stroke={INK} strokeWidth={3} />
      ))}
      {[60, 120, 180, 240, 300].map((cx) => (
        <rect key={cx} x={cx} y={55} width={60} height={40} fill="#8a7a5a" stroke={INK} strokeWidth={3} />
      ))}
    </svg>
  </div>
);

/** Gerobak pengungsi 2D (S8, foreground bawah). */
const Cart2D: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 320 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.6, zIndex: 6 }}>
    <svg width={w} height={w * 0.6} viewBox="0 0 320 190" style={{ display: "block" }}>
      <rect x={40} y={30} width={220} height={70} rx={8} fill="#8a6238" stroke={INK} strokeWidth={4} />
      <rect x={60} y={50} width={180} height={40} rx={6} fill="#c9b896" stroke={INK} strokeWidth={3} />
      <circle cx={90} cy={140} r={42} fill="#5a3a20" stroke={INK} strokeWidth={4} />
      <circle cx={90} cy={140} r={10} fill="#d9a441" stroke={INK} strokeWidth={3} />
      <line x1={90} y1={100} x2={90} y2={180} stroke="#d9a441" strokeWidth={4} />
      <line x1={50} y1={140} x2={130} y2={140} stroke="#d9a441" strokeWidth={4} />
      <circle cx={240} cy={140} r={42} fill="#5a3a20" stroke={INK} strokeWidth={4} />
      <circle cx={240} cy={140} r={10} fill="#d9a441" stroke={INK} strokeWidth={3} />
      <line x1={240} y1={100} x2={240} y2={180} stroke="#d9a441" strokeWidth={4} />
      <line x1={200} y1={140} x2={280} y2={140} stroke="#d9a441" strokeWidth={4} />
      <path d="M260,60 L310,40" stroke="#6a4a2a" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={140} cy={45} rx={30} ry={18} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
      <ellipse cx={200} cy={45} rx={26} ry={16} fill="#7a5230" stroke={INK} strokeWidth={3} />
    </svg>
  </div>
);

/** Kartu teks besar (48 HOURS / CEASEFIRE / GREECE PAID ITALY). */
const BigCard: React.FC<{ x: number; y: number; local: number; title: string; sub?: string; w?: number }> = ({ x, y, local, title, sub, w = 620 }) => {
  const enter = interpolate(local, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: enter, transform: `scale(${0.94 + enter * 0.06})`, zIndex: 6 }}>
      <div style={{ backgroundColor: "#f5eeda", border: `5px solid ${INK}`, borderRadius: 16, padding: "18px 24px", textAlign: "center", boxShadow: "0 12px 30px rgba(0,0,0,0.45)" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 58, letterSpacing: 3, color: INK, lineHeight: 1.1 }}>{title}</div>
        {sub && <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 1, color: "#5a4a3a", marginTop: 8, lineHeight: 1.25 }}>{sub}</div>}
      </div>
    </div>
  );
};

/** Frame foto PD lokasi perbatasan (S3): Agence Meurisse, 1 Nov 1925.
 *  File 7000x5055 di public/border-site-meurisse-1925.jpg. */
const PhotoFrame: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", left: 160, top: 190, width: 760, zIndex: 6, opacity: interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
    <div style={{ border: "10px solid #f5f2ea", boxShadow: "0 16px 40px rgba(0,0,0,0.6)", backgroundColor: "#f5f2ea" }}>
      <img src={staticFile("border-site-meurisse-1925.jpg")} alt="The border post at Demir Kapia photographed in November 1925" style={{ width: "100%", display: "block" }} />
      <div style={{ padding: "12px 16px", textAlign: "center" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 28, color: INK }}>The border post, photographed November 1925.</div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, color: "#5a4a3a", marginTop: 4 }}>Agence Meurisse, 1 November 1925 — Public Domain</div>
      </div>
    </div>
  </div>
);

/** Frame potret PD Pangalos (S5): 464x668. */
const PortraitFrame: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", left: 70, top: 240, width: 300, zIndex: 6, opacity: interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
    <div style={{ border: "8px solid #f5f2ea", boxShadow: "0 16px 40px rgba(0,0,0,0.6)", backgroundColor: "#f5f2ea" }}>
      <img src={staticFile("pangalos-1925.jpg")} alt="General Theodoros Pangalos in 1925" style={{ width: "100%", display: "block" }} />
      <div style={{ padding: "10px 12px", textAlign: "center" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 22, color: INK, lineHeight: 1.2 }}>General Theodoros Pangalos, 1925</div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 18, color: "#5a4a3a", marginTop: 4 }}>Public Domain</div>
      </div>
    </div>
  </div>
);

/** Kartu tagihan Liga (S9): £45,000 besar + plakat LEAGUE OF NATIONS. */
const BillCard: React.FC<{ local: number }> = ({ local }) => {
  const enter = interpolate(local, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: 90, top: 300, width: 900, zIndex: 6, opacity: enter, transform: `scale(${0.94 + enter * 0.06})` }}>
      <div style={{ backgroundColor: "#f5eeda", border: `6px solid ${INK}`, borderRadius: 20, padding: "30px 28px", textAlign: "center", boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 4, color: "#5a4a3a" }}>THE LEAGUE OF NATIONS ORDERS</div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 150, letterSpacing: 2, color: INK, lineHeight: 1.05 }}>£45,000</div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 34, letterSpacing: 2, color: "#1f4e79" }}>GREECE PAYS BULGARIA</div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 24, color: "#5a4a3a", marginTop: 10 }}>DECEMBER 1925 — WITHIN TWO MONTHS</div>
      </div>
    </div>
  );
};

/** Plakat LEAGUE OF NATIONS (S8/S9). */
const LeaguePlaque: React.FC<{ x: number; y: number; local: number; w?: number }> = ({ x, y, local, w = 560 }) => {
  const enter = interpolate(local, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: enter, zIndex: 6 }}>
      <div style={{ backgroundColor: "#1f4e79", border: `5px solid ${INK}`, borderRadius: 14, padding: "16px 20px", textAlign: "center", boxShadow: "0 12px 30px rgba(0,0,0,0.45)" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 40, letterSpacing: 4, color: "#ffffff" }}>LEAGUE OF NATIONS</div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 24, letterSpacing: 2, color: "#c8d8e8" }}>GENEVA — OCTOBER 1925</div>
      </div>
    </div>
  );
};

/** Teks twist S11: tiga baris reveal bertahap. S11 116 f (f1644-1759):
 *  baris 1 f0-5, baris 2 f8-13, baris 3 f12-17 — ketiganya tampil penuh
 *  sejak local 17. */
const TwistText: React.FC<{ local: number }> = ({ local }) => {
  const r1 = interpolate(local, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const r2 = interpolate(local, [8, 13], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const r3 = interpolate(local, [12, 17], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const line = (opacity: number, text: string, fs = 60) => (
    <div
      style={{
        opacity,
        fontFamily: "Poppins, sans-serif",
        fontWeight: 900,
        fontSize: fs,
        letterSpacing: 4,
        lineHeight: 1.25,
        color: "#ffffff",
        textAlign: "center",
        textShadow: "5px 0 0 #241726, -5px 0 0 #241726, 0 5px 0 #241726, 0 -5px 0 #241726, 4px 4px 0 #241726, -4px -4px 0 #241726, 4px -4px 0 #241726, -4px 4px 0 #241726, 0 10px 18px rgba(0,0,0,0.45)",
      }}
    >
      {text}
    </div>
  );
  return (
    <div style={{ position: "absolute", top: 340, left: 0, width: 1080, zIndex: 6 }}>
      {line(r1, "GREECE DEMANDED")}
      {line(r2, "2 MILLION FRANCS")}
      {line(r3, "PAID £45,000 INSTEAD", 54)}
    </div>
  );
};

/** End card S12: "History Rush" + judul video. */
const EndCard: React.FC<{ local: number }> = ({ local }) => {
  const inAt = (delay: number) =>
    interpolate(local - delay, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", paddingTop: 120, zIndex: 6 }}>
      <div
        style={{
          opacity: inAt(0),
          transform: `translateY(${(1 - inAt(0)) * 20}px)`,
          fontFamily: "Poppins, sans-serif",
          fontWeight: 900,
          fontSize: 120,
          letterSpacing: 6,
          color: "#ffffff",
          textShadow: "6px 0 0 #241726, -6px 0 0 #241726, 0 6px 0 #241726, 0 -6px 0 #241726, 4px 4px 0 #241726, -4px -4px 0 #241726, 4px -4px 0 #241726, -4px 4px 0 #241726, 0 10px 18px rgba(0,0,0,0.45)",
        }}
      >
        History Rush
      </div>
      <div
        style={{
          opacity: inAt(12),
          transform: `translateY(${(1 - inAt(12)) * 20}px)`,
          marginTop: 36,
          maxWidth: 880,
          fontFamily: "Poppins, sans-serif",
          fontWeight: 800,
          fontSize: 42,
          lineHeight: 1.3,
          color: "#ffe2c2",
          textAlign: "center",
          textShadow: OUTLINE,
        }}
      >
        A Dog Crossed a Border. Greece Paid £45,000.
      </div>
    </div>
  );
};

/** Kilau amber hangat (S11-S12): overlay radial di atas dunia,
 *  di bawah karakter. */
const AmberGlow: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 700px 500px at 540px 900px, rgba(224,160,48,0.30), rgba(224,160,48,0.10) 60%, rgba(224,160,48,0) 100%)",
      zIndex: 3,
    }}
  />
);

/** Kabut dingin membiru (S8-S9): overlay di atas dunia, di bawah
 *  karakter — serius, tanpa gerak cepat. */
const ColdMist: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 700px 500px at 540px 900px, rgba(120,150,190,0.28), rgba(80,110,150,0.10) 60%, rgba(80,110,150,0) 100%)",
      zIndex: 3,
    }}
  />
);

/** Frame peta perbatasan Yunani-Bulgaria (S6) — DIGAMBAR DARI KODE:
 *  Belasitsa, Demir Kapia, Petrich, Serres, Lembah Struma, Sofia,
 *  Jenewa (inset jauh); panah rute invasi Serres -> Petrich. */
const MapFrame: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const inE = (d: number) => interpolate(local, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const routeGrow = interpolate(local, [20, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#1e4d3b", zIndex: 5 }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(224,160,48,0.25), rgba(30,77,59,0) 70%)" }} />
      <div style={{ position: "absolute", top: 55, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, letterSpacing: 3, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
        THE GREEK-BULGARIAN BORDER — 1925
      </div>
      <div
        style={{
          position: "absolute",
          left: 30,
          top: 125,
          width: 1020,
          border: "10px solid #f5f2ea",
          boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
          transform: `scale(${interpolate(local, [0, 18], [0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC })})`,
          opacity: interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <svg width="100%" viewBox="0 0 1000 880" style={{ display: "block" }} role="img" aria-label="Map of the Greek-Bulgarian border redrawn from code: Belasitsa, Demir Kapia, Petrich, Serres, Struma Valley, Sofia, with the invasion route Serres to Petrich">
          <rect x={0} y={0} width={1000} height={880} fill="#c9d8b8" />
          {/* Bulgaria (atas) */}
          <path d="M0,0 L1000,0 L1000,380 C800,420 600,400 450,380 C300,360 150,400 0,360 Z" fill="#e8d5a8" stroke="#241726" strokeWidth={3} />
          <text x={500} y={80} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={34} fill="#241726" textAnchor="middle" letterSpacing={4}>BULGARIA</text>
          <circle cx={620} cy={180} r={8} fill="#241726" stroke="#f5f2ea" strokeWidth={2} />
          <text x={620} y={150} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={24} fill="#241726" textAnchor="middle">SOFIA</text>
          {/* Yunani (bawah) — digambar SEBELUM Belasitsa + sungai supaya
              tidak menutupi teks STRUMA VALLEY (bug still v1: path Yunani
              menutup teks + sungai). */}
          <path d="M0,420 C150,440 300,450 450,440 C600,430 800,450 1000,420 L1000,880 L0,880 Z" fill="#d8c89a" stroke="#241726" strokeWidth={3} />
          <text x={500} y={830} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={34} fill="#241726" textAnchor="middle" letterSpacing={4}>GREECE</text>
          <text x={250} y={650} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#8a7a4a" textAnchor="middle" letterSpacing={3}>MACEDONIA</text>
          {/* Pegunungan Belasitsa (punggung hijau) */}
          <path d="M0,380 C150,330 300,360 450,340 C600,320 800,350 1000,320 L1000,420 C800,450 600,430 450,440 C300,450 150,440 0,420 Z" fill="#1e4d3b" stroke="#241726" strokeWidth={3} />
          <text x={180} y={392} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#f5f2ea" textAnchor="middle">BELASITSA</text>
          {/* Demir Kapia (pass) */}
          <circle cx={450} cy={388} r={10} fill="#a81e2a" stroke="#241726" strokeWidth={2.5} />
          <text x={450} y={318} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={26} fill="#a81e2a" textAnchor="middle">DEMIR KAPIA</text>
          {/* Lembah Struma (sungai) */}
          <path d="M480,440 C500,520 470,600 490,700 C500,760 490,820 500,880" fill="none" stroke="#3a7a8a" strokeWidth={10} strokeLinecap="round" />
          <text x={640} y={700} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#2a5a6a" textAnchor="middle">STRUMA VALLEY</text>
          {/* Serres */}
          <circle cx={480} cy={680} r={9} fill="#16365c" stroke="#241726" strokeWidth={2.5} />
          <text x={480} y={730} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={26} fill="#16365c" textAnchor="middle">SERRES</text>
          {/* Petrich: label di kiri garis rute (textAnchor end, x=460)
              supaya garis putus-putus tidak menyilang teks. */}
          <circle cx={520} cy={480} r={10} fill="#a81e2a" stroke="#241726" strokeWidth={2.5} />
          <text x={460} y={520} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={26} fill="#a81e2a" textAnchor="end">PETRICH</text>
          <text x={460} y={552} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#a81e2a" textAnchor="end">OCTOBER 1925</text>
          {/* Rute invasi: Serres -> Petrich */}
          <g opacity={routeGrow}>
            <line x1={480} y1={680} x2={520} y2={480} stroke="#d9a441" strokeWidth={7} strokeDasharray="16 10" />
            <path d="M520,480 L500,505 L540,502 Z" fill="#d9a441" stroke="#241726" strokeWidth={2} />
          </g>
          <g opacity={inE(60)}>
            <text x={620} y={580} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#8a6a1a">INVASION ROUTE</text>
            <text x={620} y={612} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#8a6a1a">20,000 SOLDIERS</text>
          </g>
          {/* Inset Jenewa (kanan atas) */}
          <g>
            <rect x={760} y={30} width={210} height={130} rx={8} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
            <text x={865} y={70} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={24} fill="#1f4e79" textAnchor="middle">GENEVA</text>
            <text x={865} y={102} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#241726" textAnchor="middle">LEAGUE OF</text>
            <text x={865} y={130} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#241726" textAnchor="middle">NATIONS</text>
          </g>
          {/* kompas */}
          <g transform="translate(90 120)">
            <circle r={30} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
            <path d="M0,-30 L7,0 L0,30 L-7,0 Z" fill="#1e4d3b" stroke="#241726" strokeWidth={2} />
            <text y={-38} fontFamily="Poppins, sans-serif" fontSize={20} fontWeight={900} fill="#241726" textAnchor="middle">N</text>
          </g>
          <text x={40} y={850} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#5a4a3a">MAP REDRAWN FROM CODE — AFTER A 1925 RELIEF MAP</text>
        </svg>
      </div>
      <div style={{ position: "absolute", top: 1080, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", opacity: inE(20) }}>
        20,000 SOLDIERS MARCHED IN
      </div>
      <div style={{ position: "absolute", top: 1130, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#e8d5a8", opacity: inE(40) }}>
        BULGARIA CALLED THE LEAGUE OF NATIONS
      </div>
      <div style={{ position: "absolute", top: 1300, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 2, color: "#e0a030", opacity: inE(60) }}>
        KULATA • CHUCHULIGOVO • MARINO POLE • LEHOVO
      </div>
      <div style={{ position: "absolute", top: 1350, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 2, color: "#e0a030", opacity: inE(70) }}>
        PETRICH HELD — THE LEAGUE STOPPED THE ATTACK
      </div>
      <div style={{ position: "absolute", top: 1500, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: 2, color: "#9fc4a0" }}>
        Map redrawn from code — no photograph of the march exists
      </div>
      <div style={{ position: "absolute", top: 1620, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 2, color: "#e0a030", opacity: inE(80) }}>
        SOFIA APPEALED TO GENEVA — 22 OCTOBER 1925
      </div>
      <div style={{ position: "absolute", top: 1700, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 2, color: "#e0a030", opacity: inE(90) }}>
        THE LEAGUE MET IN PARIS — 26 OCTOBER 1925
      </div>
    </div>
  );
};

const Scene1: React.FC<{ local: number }> = ({ local }) => {
  // Hook: anjing BESAR melangkahi garis perbatasan (walk) +
  // tentara Yunani mengikuti di belakang + tiang perbatasan.
  return (
    <AbsoluteFill>
      <Dog2D x={90} y={980} w={560} pose="walk" local={local} />
      <DogShadow x={230} y={1302} w={280} />
      <ContactShadow x={500} y={640} scale={1.3} />
      <BeanHead x={500} y={640} scale={1.3} kind="greek" pose="walk" expr="worried" local={local} lean={3} headTilt={-4} musket />
      <BorderPost2D x={820} y={1560} w={120} tilt={3} />
      <StoneWall2D x={60} y={1640} w={320} />
    </AbsoluteFill>
  );
};

const Scene2: React.FC<{ local: number }> = ({ local }) => {
  // "170 dead. But why?": anjing menunggu di garis, menoleh ke
  // tentara (headTilt snap f60-72) + teks BUT WHY?
  const tilt = interpolate(local, [60, 72], [0, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const whyIn = interpolate(local, [20, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: "Poppins, sans-serif",
          fontWeight: 900,
          fontSize: 120,
          letterSpacing: 8,
          color: "#ffffff",
          textShadow: "6px 0 0 #241726, -6px 0 0 #241726, 0 6px 0 #241726, 0 -6px 0 #241726, 4px 4px 0 #241726, -4px -4px 0 #241726, 4px -4px 0 #241726, -4px 4px 0 #241726, 0 10px 18px rgba(0,0,0,0.45)",
          opacity: whyIn,
          zIndex: 5,
        }}
      >
        BUT WHY?
      </div>
      <Dog2D x={260} y={1010} w={600} pose="wait" local={local} />
      <DogShadow x={420} y={1356} w={280} />
      <ContactShadow x={720} y={760} scale={1.0} />
      <BeanHead x={720} y={760} scale={1.0} kind="greek" pose="stand" expr="worried" local={local} lean={-3} headTilt={tilt} flip />
      <BorderPost2D x={120} y={1560} w={120} tilt={-3} />
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ local: number }> = ({ local }) => {
  // L2: tentara Yunani berlari mengejar anjing + penjaga Bulgaria
  // menoleh (snap f50) + FOTO PD lokasi perbatasan. TANPA gore:
  // tentara terkulai (duck) di akhir shot.
  const sentryPose = local >= 50 ? "point" : "stand";
  const soldierPose = local >= 100 ? "duck" : "walk";
  return (
    <AbsoluteFill>
      <PhotoFrame local={local} />
      <ContactShadow x={60} y={980} scale={1.1} />
      <BeanHead x={60} y={980} scale={1.1} kind="greek" pose={soldierPose} expr={local >= 100 ? "shock" : "worried"} local={local} lean={3} headTilt={0} musket />
      <Dog2D x={400} y={1100} w={420} pose="walk" local={local} />
      <DogShadow x={470} y={1339} w={280} />
      <ContactShadow x={700} y={980} scale={1.1} />
      <BeanHead x={700} y={980} scale={1.1} kind="bulgarian" pose={sentryPose} expr="stern" local={local} lean={-3} headTilt={-6} flip musket />
      <BorderPost2D x={880} y={1560} w={120} tilt={3} />
    </AbsoluteFill>
  );
};

const Scene4: React.FC<{ local: number }> = ({ local }) => {
  // L3: kapten berjalan keluar membawa bendera putih (walk sampai
  // f60), lalu bendera jatuh pelan (fall 60-120 f, tanpa overshoot)
  // + kapten terkulai (duck). TANPA gore, TANPA darah.
  const fall = interpolate(local, [60, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const capPose = local >= 60 ? "duck" : "walk";
  return (
    <AbsoluteFill>
      <ContactShadow x={80} y={720} scale={1.25} />
      <BeanHead x={80} y={720} scale={1.25} kind="bulgarian" pose="stand" expr="stern" local={local} lean={3} headTilt={4} />
      <ContactShadow x={360} y={600} scale={1.5} />
      <BeanHead x={360} y={600} scale={1.5} kind="captain" pose={capPose} expr={local >= 60 ? "shock" : "stern"} local={local} lean={local >= 60 ? 5 : -2} headTilt={0} />
      <WhiteFlag2D x={660} y={480} local={local} fall={fall} />
      <Dog2D x={100} y={1150} w={340} pose="wait" local={local} />
      <DogShadow x={150} y={1342} w={240} />
    </AbsoluteFill>
  );
};

const Scene5: React.FC<{ local: number }> = ({ local }) => {
  // L4: Pangalos menunjuk (point snap f50) + potret PD Pangalos +
  // kartu 48 HOURS di bawah.
  const pangalosPose = local >= 50 ? "point" : "stand";
  return (
    <AbsoluteFill>
      <PortraitFrame local={local} />
      <ContactShadow x={420} y={600} scale={1.5} />
      <BeanHead x={420} y={600} scale={1.5} kind="pangalos" pose={pangalosPose} expr="angry" local={local} lean={-2} headTilt={-4} />
      <BigCard x={230} y={1560} local={local} title="48 HOURS" sub="APOLOGIZE • PUNISH THE SHOOTERS • PAY 2 MILLION FRANCS" w={620} />
    </AbsoluteFill>
  );
};

const Scene6: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta perbatasan utama (MapFrame di Video54, bukan di sini). */}
  </AbsoluteFill>
);

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // L6: barisan Yunani berbaris ke Petrich (walk) lalu BERHENTI
  // di depan kota (stop snap f110, pose stand). Penjaga Bulgaria
  // menahan posisi di kanan. TIDAK masuk kota.
  const marching = local < 110;
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={700} scale={1.25} />
      <BeanHead x={60} y={700} scale={1.25} kind="greek" pose={marching ? "walk" : "stand"} expr="stern" local={local} lean={2} headTilt={0} musket />
      <ContactShadow x={360} y={680} scale={1.3} />
      <BeanHead x={360} y={680} scale={1.3} kind="greek" pose={marching ? "walk" : "stand"} expr="stern" local={local} lean={2} headTilt={0} musket />
      <ContactShadow x={660} y={700} scale={1.25} />
      <BeanHead x={660} y={700} scale={1.25} kind="bulgarian" pose="stand" expr="stern" local={local} lean={-3} headTilt={-6} flip musket />
      <StoneWall2D x={80} y={1640} w={320} />
      <BorderPost2D x={860} y={1560} w={120} tilt={-3} />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // L7 — SERIUS: delegasi Liga mengetuk palu (raise snap f60) +
  // plakat LEAGUE OF NATIONS + gerobak pengungsi + desa kosong.
  // TANPA mayat grafis, TANPA overshoot.
  const gavelPose = local >= 60 ? "raise" : "stand";
  return (
    <AbsoluteFill>
      <LeaguePlaque x={260} y={260} local={local} w={560} />
      <ContactShadow x={20} y={700} scale={1.2} />
      <BeanHead x={20} y={700} scale={1.2} kind="league" pose={gavelPose} expr="stern" local={local} lean={3} headTilt={0} />
      <ContactShadow x={380} y={620} scale={1.45} />
      <BeanHead x={380} y={620} scale={1.45} kind="league" pose="stand" expr="stern" local={local} lean={-2} headTilt={0} />
      <ContactShadow x={700} y={700} scale={1.25} />
      <BeanHead x={700} y={700} scale={1.25} kind="civilian" pose="stand" expr="worried" local={local} lean={-4} headTilt={-6} flip />
      <Cart2D x={90} y={1560} w={300} />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = ({ local }) => {
  // L8: kartu tagihan besar £45,000 + delegasi menunduk hormat.
  const tilt = interpolate(local, [80, 92], [0, 6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <BillCard local={local} />
      <ContactShadow x={80} y={900} scale={1.25} />
      <BeanHead x={80} y={900} scale={1.25} kind="league" pose="stand" expr="stern" local={local} lean={4} headTilt={tilt} />
      <ContactShadow x={640} y={900} scale={1.25} />
      <BeanHead x={640} y={900} scale={1.25} kind="league" pose="stand" expr="worried" local={local} lean={-4} headTilt={-tilt} flip />
      <Cart2D x={380} y={1620} w={300} />
    </AbsoluteFill>
  );
};

const Scene10: React.FC<{ local: number }> = ({ local }) => {
  // L9: paralel Corfu 1923 — perwira Italia menunjuk ke kapal +
  // tentara Yunani menunduk + kartu GREECE PAID ITALY.
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={660} scale={1.35} />
      <BeanHead x={60} y={660} scale={1.35} kind="greek" pose="stand" expr="worried" local={local} lean={6} headTilt={8} />
      <ContactShadow x={640} y={640} scale={1.35} />
      <BeanHead x={640} y={640} scale={1.35} kind="italian" pose="point" expr="stern" local={local} lean={-3} headTilt={-4} flip />
      <BigCard x={230} y={1560} local={local} title="GREECE PAID ITALY" sub="CORFU — 1923 • 50 MILLION LIRE" w={620} />
    </AbsoluteFill>
  );
};

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // Twist: TwistText 3 baris + anjing duduk di garis + Pangalos
  // menunduk + kilau amber hangat.
  return (
    <AbsoluteFill>
      <TwistText local={local} />
      <Dog2D x={280} y={1050} w={520} pose="sit" local={local} />
      <DogShadow x={400} y={1349} w={280} />
      <ContactShadow x={80} y={780} scale={1.1} />
      <BeanHead x={80} y={780} scale={1.1} kind="pangalos" pose="stand" expr="worried" local={local} lean={5} headTilt={8} />
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => {
  // End card: anjing duduk di garis + tentara Yunani + penjaga
  // Bulgaria raise (hormat) + EndCard.
  const expr = local >= 25 ? "smile" : "stern";
  return (
    <AbsoluteFill>
      <ContactShadow x={120} y={900} scale={1.1} />
      <BeanHead x={120} y={900} scale={1.1} kind="greek" pose="stand" expr={expr} local={local} lean={4} />
      <ContactShadow x={420} y={900} scale={1.1} />
      <BeanHead x={420} y={900} scale={1.1} kind="bulgarian" pose="raise" expr="smile" local={local} lean={-4} flip />
      <Dog2D x={680} y={1150} w={380} pose="sit" local={local} />
      <DogShadow x={750} y={1365} w={240} />
      <EndCard local={local} />
    </AbsoluteFill>
  );
};
const SCENES: React.FC<{ local: number }>[] = [
  Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9, Scene10, Scene11, Scene12,
];

/** Span adegan = SHOTS di story.ts (timing final WhisperX).
 *  scene index 0-based; story.ts scene 1-based. */
const SCENE_SPANS: [number, number][] = SHOTS.map((s) => [s.startFrame, s.endFrame] as [number, number]);

const sceneFromFrame = (frame: number): number => {
  const s = shotAt(frame);
  return s.scene - 1;
};

/** Label tahun + tempat per adegan (BEAT_LABELS di story.ts). */
const BEAT_LABEL_TEXT: Record<number, string> = Object.fromEntries(BEAT_LABELS.map((b) => [b.scene - 1, b.text]));

/** SATU kata kunci BESAR per beat (aturan @tauugaksih): scene ->
 *  kata, local awal tampil, durasi (frame). S6 peta (judul + legenda
 *  di dalam MapFrame); S8 kartu CEASEFIRE di dalam Scene8 (plakat);
 *  S9 kartu tagihan (BillCard); S11 teks twist (TwistText gantinya);
 *  S12 end card. */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number; left?: number; width?: number }> = {
  0: { word: "ONE DOG", at: 0, dur: 143, fontSize: 110, top: 380 },
  2: { word: "ONE DOG", at: 0, dur: 131, fontSize: 80, top: 850 },
  3: { word: "ONE DOG", at: 0, dur: 120, fontSize: 110, top: 380 },
  4: { word: "20,000 SOLDIERS", at: 0, dur: 212, fontSize: 64, top: 380, left: 360, width: 720 },
  6: { word: "20,000 SOLDIERS", at: 0, dur: 174, fontSize: 84, top: 380 },
  9: { word: "£45,000", at: 0, dur: 221, fontSize: 110, top: 380 },
};

export const Video54: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showLabel = !showMap && local < 150;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  // KAMERA GLIDING 90% (bill 4 Des 2026, skill cartoon_3d_short):
  // tiap shot kamera bergerak pelan dan halus sepanjang shot, bukan
  // locked-off. Dolly-in smootherstep + pan kecil yang bermaksud per
  // shot (mendekati subjek / mengikuti arah aksi). Gerakan 100% durasi
  // video (12/12 shot bergerak dari frame pertama sampai terakhir).
  // Batas aman framing: zoom 1.02-1.19, pan maks 16 px — tepi frame
  // tetap tertutup (pan selalu di dalam anggaran 540*(z-1)/z px) dan
  // tidak ada kepala/prop yang terpotong. S1 hook: punch cepat 1->1.16
  // dalam 10 f (dipertahankan), lalu creep 1.16->1.185.
  // ADEGAN JALAN KAKI (S7): panX = 0, kamera JANGAN drift
  // kiri-kanan. S8 halus, tanpa shake (smootherstep).
  const smootherstep = (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * x * (x * (x * 6 - 15) + 10);
  };
  // CAMS[scene] = {z0, z1, x0, x1, y0, y1}: zoom + pan awal->akhir.
  // Maksud tiap gerakan:
  // S1 hook: punch ke anjing + tentara lalu naik pelan.
  // S2: dolly ke anjing, pan kanan kecil.
  // S3: dolly ke garis perbatasan + foto (tanpa pan).
  // S4: dolly ke bendera putih (tanpa pan).
  // S5: dolly ke Pangalos, pan kiri kecil ke potret.
  // S6 peta: dolly sangat pelan ke peta (tanpa pan).
  // S7: dolly ke barisan, TANPA pan lateral (adegan jalan).
  // S8: dolly sangat pelan ke plakat Liga (tanpa pan).
  // S9: dolly ke kartu tagihan (tanpa pan).
  // S10: dolly ke perwira Italia, pan kanan kecil ke kapal.
  // S11: push-in ke anjing yang duduk (tanpa pan).
  // S12: dolly ke tentara + anjing, naik pelan (tanpa pan lateral).
  const CAMS: { z0: number; z1: number; x0: number; x1: number; y0: number; y1: number }[] = [
    { z0: 1, z1: 1.185, x0: 0, x1: 0, y0: 0, y1: -12 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.07, x0: -8, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.05, x0: 0, x1: 0, y0: 0, y1: 0 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
  ];
  const SCENE_LEN = [143, 142, 131, 120, 212, 191, 174, 169, 141, 221, 116, 40];
  const cam = CAMS[scene];
  const dur = SCENE_LEN[scene];
  const t = smootherstep(local / dur);
  const zoom =
    scene === 0
      ? local <= 10
        ? interpolate(local, [0, 10], [1, 1.16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC })
        : 1.16 + smootherstep((local - 10) / (dur - 10)) * 0.025
      : cam.z0 + t * (cam.z1 - cam.z0);
  const panX = cam.x0 + t * (cam.x1 - cam.x0);
  const panY = cam.y0 + t * (cam.y1 - cam.y0);

  // DRIFT KAMERA 3D (parallax asli, rework dunia v2): nilai t +
  // arah pan CSS diteruskan ke <World3D drift={...} /> — kamera
  // Three.js ikut bergerak sedikit sepanjang shot. Lateral mengikuti
  // arah pan CSS (pan kanan -> kamera geser kiri sedikit, maks 0.35m),
  // vertikal mengikuti panY (maks 0.12m), dolly maju -0.5m di z.
  // S7 barisan berjalan: lateral NOL + vertikal NOL, hanya dolly. S8
  // halus, tanpa shake (smootherstep). Zoom/pan CSS di bawah TIDAK
  // diubah — framing + karakter + peta tetap.
  const drift = {
    x: scene === 6 ? 0 : -Math.sign(cam.x1 - cam.x0) * 0.35 * t,
    y: scene === 6 ? 0 : -((cam.y1 - cam.y0) / 12) * 0.12 * t,
    z: -0.5 * t,
  };

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bw = BEAT_WORDS[scene];
  // S6 seluruhnya peta perbatasan (judul + legenda di dalam MapFrame).
  const showBeatWord = !!bw && !showMap && local >= bw.at && local < bw.at + bw.dur;

  const Current = SCENES[scene];
  const bg = scene === 5 ? "#e8d5a8" : scene === 7 ? "#2a4a6a" : scene === 8 ? "#1a2a4a" : "#1e4d3b";
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, transformOrigin: "50% 55%" }}>
        <World3D scene={scene} local={local} drift={drift} />
        {(scene === 7 || scene === 8) && <ColdMist />}
        {(scene === 10 || scene === 11) && <AmberGlow />}
        {!showMap && <Current local={local} />}
        {showMap && <MapFrame local={frame - MAP_A} />}
      </div>
      {showLabel && label && <DateLabel text={label} />}
      {showBeatWord && bw && <BeatWord word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} left={bw.left} width={bw.width} />}
      {phrase && <KaraokeText phrase={phrase.phrase} />}
    </AbsoluteFill>
  );
};
