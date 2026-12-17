// "Video53": War of Jenkins' Ear (1739-1748), History Rush #27.
// "Britain Went to War Over an Ear. It Won Nothing."
// 12 adegan (timing FINAL WhisperX di story.ts — mix md5
// dbeadb181f4f539b0afc49efa1f6e30d, 60,000 dtk), 3 beat, 2 lokasi
// (Karibia + London).
// 1731: telinga kiri Jenkins dipotong penjaga pantai Spanyol (nama
// pemotong + lokasi diperselisihkan — TIDAK masuk naskah); Mar 1738
// Jenkins menunjukkan telinga ke Parlemen; 1739 perang dideklarasikan;
// 20-22 Nov 1739 Vernon merebut Porto Bello dengan 6 kapal dalam 1
// hari ("Rule, Britannia!" 1740, Portobello Road, medali terbanyak
// abad ke-18); Mar-Mei 1741 Cartagena — Inggris ~200 kapal +
// ~30.000 orang vs Lezo Half-Man + 3.000 orang; demam kuning membunuh
// >9.000 Inggris; Lezo wafat 7 Sep 1741 tanpa penghargaan; 18 Okt 1748
// Treaty of Aix-la-Chapelle mengembalikan semuanya; yang tersisa hanya
// nama: grog + Portobello Road. Total korban Inggris ~20.000 tewas ATAU
// luka (JANGAN tulis "20.000 tewas").
// Fakta terverifikasi di RESEARCH-BRIEF.md. BENDERA 1739-1741: Inggris
// Red Ensign / Union Jack 1606 (St George + St Andrew SAJA, tanpa
// saltire St Patrick 1801). JANGAN bendera Union Jack modern. Spanyol
// = salib Burgundy. JANGAN bendera Spanyol modern.
// KARAKTER: jenkins (kapten Welsh, mantel biru laut, tricorn, telinga
// kiri diperban — TANPA gore, TANPA darah, TANPA adegan pemotongan),
// vernon (laksamana, wig putih, mantel biru AL #16365c, mantel grogram
// cokelat sebagai prop "Old Grog"), lezo (mata kiri keruh/buta TANPA
// penutup mata karena ia menolak memakainya, kaki kayu, lengan kanan
// lumpuh — bermartabat, bukan komikal), wentworth (jenderal Inggris,
// mantel merah), eslava (viceroy Spanyol, tricorn + kokarde merah),
// sailor (pelaut, bandana merah), soldier (prajurit Inggris, shako),
// mp (anggota Parlemen, wig putih), clerk (panitera, tricorn gelap).
// NADA: RINGAN dengan hormat — absurditasnya telinga, bukan kematian
// ribuan orang karena demam kuning (S8 serius, TANPA overshoot).
// GERAK: WRY BRISK (MOTION.md — ease-out-expo, masuk 200-350 ms,
// overshoot 5-10% hanya untuk kata beat/angka, TANPA overshoot di S8).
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
// kepala/prop tidak terpotong. ADEGAN KAPAL BERLAYAR (S6): panX = 0,
// kamera JANGAN drift kiri-kanan.
// ADEGAN SENSITIF: pemotongan telinga TIDAK DIGAMBARKAN (tidak ada pisau
// menyentuh telinga, tidak ada darah) — hanya Jenkins memegangi sisi
// kepala. Demam kuning: tentara terkulai/lemas + kabut hijau-kuning
// tipis + bendera setengah tiang, TANPA mayat grafis.
// Motif yang diulang: TELINGA (S1 -> S2-S3 -> S12) + KAPAL (6 kapal
// S4-S5 -> ~200 kapal S6 -> armada pulang kalah S8-S9). Palet
// komplementer KONSISTEN: BIRU LAUT DALAM ~#16365C lawan EMAS ~#D9A441;
// S8 hijau-kuning sakit -> S9 dingin membiru -> S10-S12 kilau emas
// hangat saat "except the name". VISUAL: TIDAK ADA Parapet / pita gelap
// di dasar frame; foreground organik; TIDAK ADA kotak hitam / bidang
// gelap polos di frame mana pun.
// LUKISAN PD (S5): Samuel Scott "The Capture of Puerto Bello", 1740,
// NMM BHC0354 — Public Domain (PD-Art, PD-old-100-expired; Scott wafat
// 1772). File public/porto-bello-scott-1740.jpg (1280x958, md5
// 765173080b09892067b2f0fde05d4b56), dimuat via staticFile seperti v50.
// Caption jujur: "Painted in 1740 — no photographs existed yet."
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3).
// TOTAL_FRAMES = 1800. world3d.tsx v53 — file ini HANYA memakai export
// World3D-nya, tidak menulis ulang dunianya.

import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { KARAOKE } from "./karaoke";
import { World3D } from "./world3d";
import { BEAT_LABELS, MAP_A, MAP_B, PAINTING_A, PAINTING_B, SHOTS, shotAt } from "./story";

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
/* Character: BEAN-HEAD (basis v51/Video51.tsx + v01/toon.ts).         */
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

type CharKind = "jenkins" | "vernon" | "lezo" | "wentworth" | "eslava" | "sailor" | "soldier" | "mp" | "clerk";
type CharPose = "stand" | "surrender" | "walk" | "point" | "pointL" | "cross" | "carry" | "raise" | "duck" | "sit" | "clutch" | "musketUp";
type Expr = "stern" | "angry" | "laugh" | "worried" | "shock" | "smile";

const starPath = (cx: number, cy: number, ro = 16, ri = 6.5): string =>
  `M ${cx} ${cy - ro} L ${cx + ri * 0.7} ${cy - ri * 0.7} L ${cx + ro} ${cy} ` +
  `L ${cx + ri * 0.7} ${cy + ri * 0.7} L ${cx} ${cy + ro} L ${cx - ri * 0.7} ${cy + ri * 0.7} ` +
  `L ${cx - ro} ${cy} L ${cx - ri * 0.7} ${cy - ri * 0.7} Z`;

const tricorn = (fill: string, trim: string) => (
  <>
    {/* mahkota tricorn: lebih sempit dari tepi, supaya tepi lebar terbaca */}
    <path d="M132,72 C130,30 152,12 180,12 C208,12 230,30 228,72 C214,58 198,52 180,52 C162,52 146,58 132,72 Z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {/* tepi lebar + ujung kiri-kanan terangkat ke atas (ciri tricorn) */}
    <path d="M76,80 Q180,52 284,80 Q272,94 252,90 Q180,70 108,90 Q88,94 76,80 Z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M76,80 L92,50 L106,76 Z" fill={fill} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M284,80 L268,50 L254,76 Z" fill={fill} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M132,62 Q180,48 228,62" fill="none" stroke={trim} strokeWidth={4} />
    <circle cx={180} cy={32} r={6} fill={trim} stroke={INK} strokeWidth={2} />
  </>
);

/** Wig putih era 1739 (Vernon + anggota Parlemen): topi rambut putih
 *  + ikal di kedua sisi wajah. */
const wig = () => (
  <>
    <path d="M108,84 C106,30 138,10 180,10 C222,10 254,30 252,84 C236,58 210,48 180,48 C150,48 124,58 108,84 Z" fill="#f5f2ea" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={100} cy={118} r={11} fill="#f5f2ea" stroke={INK} strokeWidth={3} />
    <circle cx={260} cy={118} r={11} fill="#f5f2ea" stroke={INK} strokeWidth={3} />
    <circle cx={102} cy={144} r={8} fill="#f5f2ea" stroke={INK} strokeWidth={3} />
    <circle cx={258} cy={144} r={8} fill="#f5f2ea" stroke={INK} strokeWidth={3} />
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
  kind = "jenkins",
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
    // LEZO: mata kiri keruh/buta (Toulon 1707), TANPA penutup mata
    // karena ia menolak memakainya. Digambarkan bermartabat.
    if (kind === "lezo") {
      return (
        <>
          <ellipse cx={EX} cy={EY} rx={14} ry={12} fill="#d8d8d0" stroke={INK} strokeWidth={4} />
          <circle cx={EX} cy={EY} r={4} fill="#9a9a90" />
          <ellipse cx={EX2} cy={EY} rx={7} ry={10} fill={INK} />
        </>
      );
    }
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

  // Lengan: lookup per pose (tangan = ujung lengan, lingkaran INK).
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
  // LEZO: lengan kanan lumpuh (Barcelona 1714) — selalu menggantung,
  // apa pun pose-nya. Tidak pernah mengangkat tangan kanan.
  const armR =
    kind === "lezo"
      ? { d: "M245,228 Q259,282 253,336", hand: [253, 336] as [number, number] }
      : ARM_R[pose] ?? { d: "M245,228 Q259,282 253,336", hand: [253, 336] as [number, number] };
  const armLPath = armL.d;
  const armLHand = armL.hand;
  const armRPath = armR.d;
  const armRHand = armR.hand;

  const dynamicPose = pose !== "walk" && pose !== "duck" && pose !== "sit";
  const leftBent = dynamicPose && lean < 0;
  const rightBent = dynamicPose && lean > 0;
  const duckShift = pose === "duck" ? 55 : 0;

  const bodyFill =
    kind === "jenkins"
      ? "#1f3a5a"
      : kind === "vernon"
        ? "#16365c"
        : kind === "wentworth"
          ? "#a81e2a"
          : kind === "eslava"
            ? "#2a3a5a"
            : kind === "sailor"
              ? "#2a4a6a"
              : kind === "soldier"
                ? "#a81e2a"
                : kind === "lezo"
          ? "#2a3a5a"
          : kind === "mp"
            ? "#2a2a32"
            : "#7a6a4a";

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
        ) : kind === "lezo" ? null : (
          <g transform={`translate(0 ${-liftR})`}>
            <line x1={200} y1={378} x2={203} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={203} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={184} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        )}

        {/* LEZO: kaki kayu (kaki kiri hilang Vélez-Málaga 1704) —
            pasak kayu meruncing TANPA sepatu, warna terang kontras
            supaya terbaca jelas sebagai kayu di frame penuh.
            Kaki celana di cabang default di atas tidak digambar
            untuk lezo; pasak ini menggantikannya penuh. */}
        {kind === "lezo" && (
          <g>
            <path
              d="M192,378 L208,378 L206,486 Q206,499 200,499 Q194,499 194,486 Z"
              fill="#dca95c"
              stroke={INK}
              strokeWidth={3}
              strokeLinejoin="round"
            />
            {/* highlight serat terang di sisi kiri pasak */}
            <line x1={197} y1={392} x2={196} y2={480} stroke="#f0cd8a" strokeWidth={2.5} strokeLinecap="round" opacity={0.8} />
            {/* 3 garis serat kayu horizontal */}
            <path d="M194,420 Q200,423 206,420" fill="none" stroke="#8a6238" strokeWidth={2.5} strokeLinecap="round" />
            <path d="M194,446 Q200,449 206,446" fill="none" stroke="#8a6238" strokeWidth={2.5} strokeLinecap="round" />
            <path d="M194,470 Q200,473 206,470" fill="none" stroke="#8a6238" strokeWidth={2.5} strokeLinecap="round" />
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
        {(kind === "jenkins" || kind === "vernon" || kind === "lezo" || kind === "wentworth" || kind === "eslava") && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <path d="M172,214 L188,214 L184,300 L176,300 Z" fill={kind === "jenkins" ? "#1a1a1a" : "#a81e2a"} stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* bell/brown: epaulette jenderal milisi */}
        {(kind === "wentworth" || kind === "eslava") && (
          <>
            <ellipse cx={122} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={238} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <rect x={128} y={240} width={104} height={12} rx={6} fill="#2a2a32" stroke={INK} strokeWidth={2.5} />
            <rect x={128} y={324} width={104} height={12} rx={6} fill="#2a2a32" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* wood: lencana bintang deputy sheriff */}
        {kind === "sailor" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#1a1a20" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <path d={starPath(140, 262, 13, 5.5)} fill={BRASS} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
          </>
        )}
        {/* stickney: kemeja kerja + suspender */}
        {kind === "soldier" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#3a2a18" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <path d="M138,212 L222,352" stroke="#f5f2ea" strokeWidth={12} strokeLinecap="round" />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <rect x={192} y={250} width={30} height={32} rx={4} fill="#5a6a4a" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* judge: jubah hitam + kerah putih hakim */}
        {kind === "mp" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#0a0a0a" stroke={INK} strokeWidth={3} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <rect x={168} y={224} width={10} height={44} rx={3} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
            <rect x={182} y={224} width={10} height={44} rx={3} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
          </>
        )}
        {/* surveyor: rompi + kancing */}
        {kind === "clerk" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#3a2a18" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <rect x={128} y={240} width={40} height={34} rx={4} fill="#5a4a2a" stroke={INK} strokeWidth={2.5} />
            <rect x={192} y={240} width={40} height={34} rx={4} fill="#5a4a2a" stroke={INK} strokeWidth={2.5} />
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

{/* topi per kind (Video53, era 1739-1741: tricorn, wig putih,
            bandana pelaut, shako prajurit) */}
        {kind === "jenkins" && tricorn("#16365c", "#d9a441")}
        {kind === "lezo" && tricorn("#1a1a1a", "#d9a441")}
        {kind === "vernon" && wig()}
        {kind === "wentworth" && tricorn("#1a1a1a", "#d9a441")}
        {kind === "eslava" && (
          <>
            {tricorn("#1a1a1a", "#a81e2a")}
            <circle cx={180} cy={30} r={8} fill="#a81e2a" stroke={INK} strokeWidth={2} />
          </>
        )}
        {kind === "sailor" && (
          <>
            {/* bandana merah pelaut + simpul di sisi */}
            <path d="M108,78 C108,40 140,22 180,22 C220,22 252,40 252,78 C236,58 210,50 180,50 C150,50 124,58 108,78 Z" fill="#a81e2a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M250,66 L272,56 L262,78 Z" fill="#a81e2a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d="M250,78 L270,84 L256,92 Z" fill="#8a1a22" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          </>
        )}
        {kind === "soldier" && (
          <>
            {/* shako prajurit Inggris: silinder hitam + pelat kuningan */}
            <ellipse cx={180} cy={72} rx={90} ry={10} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <path d="M130,72 C128,16 150,-6 180,-6 C210,-6 232,16 230,72 C216,56 198,50 180,50 C162,50 144,56 130,72 Z" fill="#1a1a1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M130,56 Q180,42 230,56" fill="none" stroke={BRASS} strokeWidth={4} />
            <circle cx={180} cy={30} r={7} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={180} cy={78} rx={34} ry={7} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "mp" && wig()}
        {kind === "clerk" && tricorn("#2a2a32", "#d9a441")}
                {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
        {/* JENKINS: perban di sisi telinga kiri (bukan luka berdarah —
            hanya perban krem + jahitan, tanpa gore). */}
        {kind === "jenkins" && (
          <g transform="rotate(-18 112 112)">
            <rect x={94} y={100} width={36} height={24} rx={6} fill="#f5eeda" stroke={INK} strokeWidth={3} />
            <line x1={100} y1={112} x2={124} y2={112} stroke="#a89a7a" strokeWidth={2.5} />
            <line x1={106} y1={104} x2={106} y2={120} stroke="#a89a7a" strokeWidth={2} />
            <line x1={118} y1={104} x2={118} y2={120} stroke="#a89a7a" strokeWidth={2} />
          </g>
        )}
        {/* kumis tipis Lucas (bentuk tetap) + uban di pelipis */}
        {kind === "jenkins" && (
          <>
            <path d="M158,158 Q180,150 202,158 Q180,166 158,158 Z" fill="#e8e2d2" stroke={INK} strokeWidth={2.5} />
            <path d="M112,84 Q118,64 130,52" fill="none" stroke="#e8e2d2" strokeWidth={6} strokeLinecap="round" />
            <path d="M248,84 Q242,64 230,52" fill="none" stroke="#e8e2d2" strokeWidth={6} strokeLinecap="round" />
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
        {/* MUSKET di tangan kanan yang terangkat (pose musketUp,
            atau musket={true} eksplisit): laras ke LANGIT — tembakan
            ke udara di Phillips Corners, bukan ke orang. */}
        {(musket ?? pose === "musketUp") && (
          <g transform="rotate(-14 312 100)">
            <rect x={304} y={14} width={16} height={120} rx={4} fill={MUSKET_STEEL} stroke={INK} strokeWidth={3} />
            <rect x={304} y={134} width={16} height={80} rx={4} fill={MUSKET_WOOD} stroke={INK} strokeWidth={3} />
            <circle cx={312} cy={10} r={5} fill={MUSKET_STEEL} stroke={INK} strokeWidth={2} />
            <rect x={298} y={180} width={28} height={18} rx={4} fill={MUSKET_WOOD} stroke={INK} strokeWidth={3} />
          </g>
        )}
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

/** Kartu telinga Jenkins (dari anatomy/ear-ship.html): telinga digambar
 *  UTUH — helix satu kurva tebal + antihelix Y + concha mangkuk; garis
 *  putus-putus merah HANYA penanda tempat telinga dipotong 1731.
 *  TANPA gore, TANPA darah, TANPA adegan pemotongan. */
const EarCard2D: React.FC<{ x: number; y: number; local: number; w?: number; tilt?: number }> = ({ x, y, local, w = 300, tilt = 0 }) => {
  const enter = interpolate(local, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `rotate(${tilt}deg) scale(${0.94 + enter * 0.06})`, opacity: enter, zIndex: 6 }}>
      <svg width={w} height={w * 1.25} viewBox="0 0 200 250" style={{ display: "block" }}>
        <rect x={4} y={4} width={192} height={242} rx={12} fill="#f5eeda" stroke={INK} strokeWidth={5} />
        {/* telinga: helix luar tebal */}
        <path d="M128,52 C92,54 66,84 62,130 C59,172 68,212 92,230 C110,243 132,238 140,220 C146,204 144,180 143,150 C146,120 144,92 138,72 C134,58 132,52 128,52 Z" fill="#f2c9a0" stroke={INK} strokeWidth={4} />
        <path d="M124,66 C98,70 82,98 80,136 C78,172 86,202 102,220 C114,231 128,232 136,224" fill="none" stroke="#c98a5a" strokeWidth={9} strokeLinecap="round" />
        <path d="M124,196 C120,172 119,156 118,140 M118,140 C110,124 102,116 94,110 M118,140 C124,124 130,114 136,104" fill="none" stroke="#c98a5a" strokeWidth={6} strokeLinecap="round" />
        <path d="M108,136 C96,148 98,172 110,184 C120,192 132,188 134,174 C136,158 128,142 116,136" fill="none" stroke="#8a5a30" strokeWidth={4} strokeLinecap="round" />
        {/* garis cut putus-putus merah di tepi tempel telinga */}
        <path d="M152,80 C155,120 156,170 153,210" fill="none" stroke="#a81e2a" strokeWidth={3} strokeDasharray="8 6" />
        <text x={100} y={238} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={17} fill={INK} textAnchor="middle">JENKINS' EAR — 1731</text>
      </svg>
    </div>
  );
};

/** Tong rum 2D (foreground organik Karibia). */
const Barrel2D: React.FC<{ x: number; y: number; w?: number; tilt?: number }> = ({ x, y, w = 220, tilt = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.9, transform: `rotate(${tilt}deg)`, zIndex: 6 }}>
    <svg width={w} height={w * 0.9} viewBox="0 0 200 180" style={{ display: "block" }}>
      <path d="M60,10 C40,60 40,120 60,170 L140,170 C160,120 160,60 140,10 Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} />
      <path d="M52,50 L148,50 M48,90 L152,90 M52,130 L148,130" stroke="#3a2a18" strokeWidth={5} />
      <path d="M60,10 C80,4 120,4 140,10 M60,170 C80,176 120,176 140,170" fill="none" stroke="#8a6a42" strokeWidth={4} />
      <ellipse cx={100} cy={10} rx={40} ry={8} fill="#8a6a42" stroke={INK} strokeWidth={3} />
    </svg>
  </div>
);

/** Peti kayu 2D (foreground). */
const Crate2D: React.FC<{ x: number; y: number; w?: number; tilt?: number }> = ({ x, y, w = 220, tilt = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.7, transform: `rotate(${tilt}deg)`, zIndex: 6 }}>
    <svg width={w} height={w * 0.7} viewBox="0 0 200 140" style={{ display: "block" }}>
      <rect x={10} y={10} width={180} height={120} rx={6} fill="#8a6238" stroke={INK} strokeWidth={4} />
      <path d="M10,10 L190,130 M190,10 L10,130" stroke="#6a4a2a" strokeWidth={4} />
      <circle cx={30} cy={26} r={4} fill={INK} /><circle cx={170} cy={26} r={4} fill={INK} />
      <circle cx={30} cy={114} r={4} fill={INK} /><circle cx={170} cy={114} r={4} fill={INK} />
      <rect x={60} y={50} width={80} height={40} rx={6} fill="#d9a441" stroke={INK} strokeWidth={3} />
      <text x={100} y={78} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={22} fill={INK} textAnchor="middle">RUM</text>
    </svg>
  </div>
);

/** Gulungan tali tambang 2D (foreground dek kapal). */
const RopeCoil2D: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 200 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.5, zIndex: 6 }}>
    <svg width={w} height={w * 0.5} viewBox="0 0 200 100" style={{ display: "block" }}>
      <ellipse cx={100} cy={55} rx={85} ry={38} fill="#c9b896" stroke={INK} strokeWidth={4} />
      <ellipse cx={100} cy={55} rx={60} ry={26} fill="none" stroke="#a89a7a" strokeWidth={4} />
      <ellipse cx={100} cy={55} rx={36} ry={15} fill="none" stroke="#a89a7a" strokeWidth={4} />
      <ellipse cx={100} cy={55} rx={14} ry={6} fill="#8a7a5a" stroke={INK} strokeWidth={3} />
    </svg>
  </div>
);

/** Medali emas kemenangan Porto Bello (S5). */
const Medal2D: React.FC<{ x: number; y: number; local: number; at?: number }> = ({ x, y, local, at = 70 }) => {
  const enter = interpolate(local, [at, at + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: enter, transform: `scale(${0.9 + enter * 0.1})`, zIndex: 6 }}>
      <svg width={150} height={190} viewBox="0 0 150 190" style={{ display: "block" }}>
        <path d="M55,0 L95,0 L75,60 Z" fill="#a81e2a" stroke={INK} strokeWidth={3} />
        <circle cx={75} cy={120} r={58} fill="#d9a441" stroke={INK} strokeWidth={5} />
        <circle cx={75} cy={120} r={44} fill="none" stroke="#a87c2a" strokeWidth={3} />
        <text x={75} y={112} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={26} fill={INK} textAnchor="middle">PORTO</text>
        <text x={75} y={142} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={26} fill={INK} textAnchor="middle">BELLO</text>
      </svg>
    </div>
  );
};

/** Cangkir grog kayu + uap naik (S10). */
const GrogCup2D: React.FC<{ x: number; y: number; local: number; w?: number }> = ({ x, y, local, w = 260 }) => {
  const steam = interpolate(local, [30, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.9, zIndex: 6 }}>
      <svg width={w} height={w * 0.9} viewBox="0 0 200 180" style={{ display: "block" }}>
        <path d="M60,10 Q70,40 60,60 M100,10 Q110,40 100,60 M140,10 Q150,40 140,60" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.5 * steam} />
        <path d="M50,60 L150,60 L142,160 L58,160 Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} />
        <path d="M50,60 L150,60 L148,84 L52,84 Z" fill="#8a6238" stroke={INK} strokeWidth={3} />
        <path d="M150,80 C175,80 175,120 148,118" fill="none" stroke={INK} strokeWidth={5} />
        <ellipse cx={100} cy={60} rx={50} ry={10} fill="#d9a441" stroke={INK} strokeWidth={3} />
        <text x={100} y={130} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={26} fill="#f5f2ea" textAnchor="middle">GROG</text>
      </svg>
    </div>
  );
};

/** Papan nama jalan Portobello Road (S11). */
const StreetSign2D: React.FC<{ x: number; y: number; local: number; w?: number }> = ({ x, y, local, w = 620 }) => {
  const enter = interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: enter, transform: `scale(${0.94 + enter * 0.06})`, zIndex: 6 }}>
      <svg width={w} height={w * 0.32} viewBox="0 0 620 200" style={{ display: "block" }}>
        <rect x={310} y={90} width={14} height={110} fill="#2a2a26" stroke={INK} strokeWidth={3} />
        <rect x={10} y={10} width={600} height={84} rx={10} fill="#1f4e2a" stroke={INK} strokeWidth={5} />
        <rect x={20} y={20} width={580} height={64} rx={6} fill="none" stroke="#f5f2ea" strokeWidth={2} />
        <text x={310} y={68} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={44} fill="#f5f2ea" textAnchor="middle" letterSpacing={4}>PORTOBELLO ROAD</text>
      </svg>
    </div>
  );
};

/** Gulungan traktat 1748 yang terbuka (S9). */
const TreatyScroll2D: React.FC<{ x: number; y: number; local: number; w?: number }> = ({ x, y, local, w = 700 }) => {
  const open = interpolate(local, [30, 70], [0.3, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.5, transform: `scaleX(${open})`, transformOrigin: "center", zIndex: 6 }}>
      <svg width={w} height={w * 0.5} viewBox="0 0 700 350" style={{ display: "block" }}>
        <rect x={40} y={30} width={620} height={290} rx={10} fill="#f5eeda" stroke={INK} strokeWidth={5} />
        <circle cx={40} cy={175} r={34} fill="#e8d5a8" stroke={INK} strokeWidth={4} />
        <circle cx={660} cy={175} r={34} fill="#e8d5a8" stroke={INK} strokeWidth={4} />
        <text x={350} y={100} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={40} fill={INK} textAnchor="middle">TREATY OF</text>
        <text x={350} y={150} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={40} fill={INK} textAnchor="middle">AIX-LA-CHAPELLE</text>
        <text x={350} y={210} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={30} fill="#5a4a3a" textAnchor="middle">1748 — EVERYTHING GIVEN BACK</text>
        <path d="M200,250 L500,250" stroke="#a81e2a" strokeWidth={4} />
        <circle cx={350} cy={272} r={16} fill="#a81e2a" stroke={INK} strokeWidth={3} />
      </svg>
    </div>
  );
};

/** Bendera Red Ensign di setengah tiang (S8, serius): turun pelan
 *  60 f, TANPA overshoot, TANPA pop. */
const HalfMastFlag2D: React.FC<{ x: number; y: number; local: number }> = ({ x, y, local }) => {
  const drop = interpolate(local, [10, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flagY = 40 + drop * 130;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 200, height: 480, zIndex: 6 }}>
      <svg width={200} height={480} viewBox="0 0 200 480" style={{ display: "block" }}>
        <rect x={92} y={0} width={12} height={480} fill="#4a3220" stroke={INK} strokeWidth={3} />
        <circle cx={98} cy={10} r={10} fill="#d9a441" stroke={INK} strokeWidth={3} />
        <g transform={`translate(104 ${flagY})`}>
          <rect width={88} height={56} fill="#a81e2a" stroke={INK} strokeWidth={3} />
          <rect width={38} height={28} fill="#1f4e79" stroke={INK} strokeWidth={2} />
          <path d="M0,0 L38,28 M38,0 L0,28" stroke="#f5f2ea" strokeWidth={3} />
          <path d="M19,0 L19,28 M0,14 L38,14" stroke="#a81e2a" strokeWidth={3} />
        </g>
      </svg>
    </div>
  );
};

/** Kabut hijau-kuning tipis demam kuning (S8): overlay di atas dunia,
 *  di bawah karakter — serius, tanpa gerak cepat. */
const FeverMist: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 700px 500px at 540px 900px, rgba(180,190,80,0.30), rgba(120,140,50,0.12) 60%, rgba(120,140,50,0) 100%)",
      zIndex: 3,
    }}
  />
);

/** Kata beat S8 TANPA overshoot (serius): hanya opacity masuk. */
const BeatWordPlain: React.FC<{ word: string; local: number; fontSize?: number }> = ({ word, local, fontSize = 110 }) => {
  const enter = interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: 380,
        left: 0,
        width: 1080,
        textAlign: "center",
        fontFamily: "Poppins, sans-serif",
        fontWeight: 900,
        fontSize,
        letterSpacing: 6,
        color: "#ffffff",
        textShadow: "6px 0 0 #241726, -6px 0 0 #241726, 0 6px 0 #241726, 0 -6px 0 #241726, 4px 4px 0 #241726, -4px -4px 0 #241726, 4px -4px 0 #241726, -4px 4px 0 #241726, 0 10px 18px rgba(0,0,0,0.45)",
        opacity: enter,
        zIndex: 5,
      }}
    >
      {word}
    </div>
  );
};

/** Teks twist S11: tiga baris reveal bertahap. S11 hanya 25 f
 *  (f1735-1759) jadi reveal dipadatkan: baris 1 f0-5, baris 2 f8-13,
 *  baris 3 f12-17 — ketiganya tampil penuh sejak local 17. */
const TwistText: React.FC<{ local: number }> = ({ local }) => {
  const r1 = interpolate(local, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const r2 = interpolate(local, [8, 13], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const r3 = interpolate(local, [12, 17], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const line = (opacity: number, text: string, fs = 64) => (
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
    <div style={{ position: "absolute", top: 360, left: 0, width: 1080, zIndex: 6 }}>
      {line(r1, "NOTHING BUT")}
      {line(r2, "THE NAME")}
      {line(r3, "LIVES ON.", 54)}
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
        Britain Went to War Over an Ear. It Won Nothing.
      </div>
    </div>
  );
};

/** Frame peta Karibia (S4) — DIGAMBAR DARI KODE: Jamaika (Port Royal),
 *  Kuba (Havana), Porto Bello, Cartagena, La Guaira, Florida/Georgia;
 *  panah rute Vernon Port Royal -> Porto Bello -> Cartagena. */
const MapFrame: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const inE = (d: number) => interpolate(local, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const routeGrow = interpolate(local, [20, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#16365c", zIndex: 5 }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(120,180,220,0.35), rgba(22,54,92,0) 70%)" }} />
      <div style={{ position: "absolute", top: 55, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, letterSpacing: 3, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
        THE CARIBBEAN — 1739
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
        <svg width="100%" viewBox="0 0 1000 880" style={{ display: "block" }} role="img" aria-label="Map of the Caribbean redrawn from code: Jamaica, Cuba, Porto Bello, Cartagena, La Guaira, Florida and Georgia, with Vernon's route">
          <rect x={0} y={0} width={1000} height={880} fill="#7fb2dd" />
          {/* Florida + Georgia (atas) */}
          <path d="M120,0 L420,0 L400,150 C350,170 280,160 220,140 C170,125 130,90 120,0 Z" fill="#e8d5a8" stroke="#241726" strokeWidth={3} />
          <text x={250} y={80} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={26} fill="#241726" textAnchor="middle">FLORIDA</text>
          <text x={330} y={115} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#5a4a3a" textAnchor="middle">GEORGIA</text>
          {/* Kuba (panjang, kiri atas) */}
          <path d="M60,220 C200,190 420,200 560,230 C580,245 570,265 540,268 C380,275 180,270 70,255 C50,250 45,230 60,220 Z" fill="#e8d5a8" stroke="#241726" strokeWidth={3} />
          <text x={300} y={240} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={26} fill="#241726" textAnchor="middle">CUBA</text>
          <circle cx={150} cy={238} r={7} fill="#a81e2a" stroke="#241726" strokeWidth={2} />
          <text x={150} y={285} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#241726" textAnchor="middle">HAVANA</text>
          {/* Hispaniola */}
          <path d="M600,280 C700,260 800,275 830,300 C845,320 800,345 720,340 C650,335 590,310 600,280 Z" fill="#e8d5a8" stroke="#241726" strokeWidth={3} />
          <text x={715} y={312} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#241726" textAnchor="middle">HISPANIOLA</text>
          {/* Jamaika (kecil, di bawah Kuba) */}
          <path d="M380,360 C450,345 540,350 560,368 C570,382 540,395 470,392 C410,390 370,378 380,360 Z" fill="#d9a441" stroke="#241726" strokeWidth={3} />
          <text x={470} y={378} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={22} fill="#241726" textAnchor="middle">JAMAICA</text>
          <circle cx={400} cy={368} r={8} fill="#16365c" stroke="#241726" strokeWidth={2} />
          <text x={400} y={415} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#241726" textAnchor="middle">PORT ROYAL</text>
          {/* Amerika Tengah (bawah): Panama + Porto Bello */}
          <path d="M60,620 C200,560 380,540 520,570 C640,595 760,640 820,700 L820,880 L60,880 Z" fill="#c9b896" stroke="#241726" strokeWidth={3} />
          <text x={300} y={700} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={26} fill="#5a4a3a" textAnchor="middle" letterSpacing={2}>PANAMA</text>
          <circle cx={560} cy={600} r={9} fill="#a81e2a" stroke="#241726" strokeWidth={2.5} />
          <text x={560} y={660} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={26} fill="#a81e2a" textAnchor="middle">PORTO BELLO</text>
          <text x={560} y={695} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#a81e2a" textAnchor="middle">NOVEMBER 1739</text>
          {/* Amerika Selatan (kanan bawah): Cartagena + La Guaira */}
          <path d="M820,640 C880,600 950,590 1000,600 L1000,880 L820,880 Z" fill="#c9b896" stroke="#241726" strokeWidth={3} />
          <circle cx={880} cy={680} r={9} fill="#a81e2a" stroke="#241726" strokeWidth={2.5} />
          <text x={880} y={640} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={26} fill="#a81e2a" textAnchor="middle">CARTAGENA</text>
          <text x={880} y={725} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#a81e2a" textAnchor="middle">1741</text>
          <circle cx={920} cy={780} r={7} fill="#241726" stroke="#f5f2ea" strokeWidth={2} />
          <text x={920} y={820} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#241726" textAnchor="middle">LA GUAIRA</text>
          {/* Laut Karibia */}
          <text x={500} y={480} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={30} fill="#1f4e79" textAnchor="middle" letterSpacing={4}>CARIBBEAN SEA</text>
          {/* Rute Vernon: Port Royal -> Porto Bello -> Cartagena */}
          <g opacity={routeGrow}>
            <line x1={400} y1={368} x2={560} y2={600} stroke="#d9a441" strokeWidth={6} strokeDasharray="16 10" />
            <line x1={560} y1={600} x2={880} y2={680} stroke="#a81e2a" strokeWidth={6} strokeDasharray="16 10" />
            <path d="M560,600 L540,580 L575,578 Z" fill="#d9a441" stroke="#241726" strokeWidth={2} />
            <path d="M880,680 L858,662 L872,656 Z" fill="#a81e2a" stroke="#241726" strokeWidth={2} />
          </g>
          <g opacity={inE(60)}>
            <text x={430} y={520} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#8a6a1a">VERNON'S ROUTE</text>
          </g>
          {/* kompas */}
          <g transform="translate(920 120)">
            <circle r={30} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
            <path d="M0,-30 L7,0 L0,30 L-7,0 Z" fill="#16365c" stroke="#241726" strokeWidth={2} />
            <text y={-38} fontFamily="Poppins, sans-serif" fontSize={20} fontWeight={900} fill="#241726" textAnchor="middle">N</text>
          </g>
          <text x={40} y={850} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#5a4a3a">MAP REDRAWN FROM CODE — AFTER A 1741 CHART OF THE WEST INDIES</text>
        </svg>
      </div>
      <div style={{ position: "absolute", top: 1080, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", opacity: inE(20) }}>
        SIX SHIPS TOOK PORTO BELLO
      </div>
      <div style={{ position: "absolute", top: 1130, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#e8d5a8", opacity: inE(40) }}>
        THEN BRITAIN SENT EVERYTHING TO CARTAGENA
      </div>
      <div style={{ position: "absolute", top: 1300, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 2, color: "#d9a441", opacity: inE(60) }}>
        BURFORD • HAMPTON COURT • WORCESTER
      </div>
      <div style={{ position: "absolute", top: 1350, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 2, color: "#d9a441", opacity: inE(70) }}>
        NORWICH • STRAFFORD • PRINCESS LOUISA
      </div>
      <div style={{ position: "absolute", top: 1500, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: 2, color: "#9fc4e0" }}>
        Map redrawn from code — no photograph of 1739 exists
      </div>
    </div>
  );
};

/** Frame lukisan (S5, f713-890): Samuel Scott "The Capture of Puerto
 *  Bello", 1740, National Maritime Museum BHC0354 — PUBLIC DOMAIN
 *  (PD-Art, PD-old-100-expired; Scott wafat 1772). File JPG 1280x958
 *  di studio public/porto-bello-scott-1740.jpg, dimuat via staticFile
 *  seperti v50 (maine-boundary-dispute.jpg). Caption jujur di layar:
 *  ini LUKISAN 1740, BUKAN foto peristiwa. */
const PaintingFrame: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#16365c", zIndex: 5 }}>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(217,164,65,0.30), rgba(22,54,92,0) 70%)" }} />
    <div style={{ position: "absolute", top: 100, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 42, letterSpacing: 3, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
      THE CAPTURE OF PORTO BELLO
    </div>
    <div
      style={{
        position: "absolute",
        left: 90,
        top: 180,
        width: 900,
        border: "10px solid #f5f2ea",
        boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
        transform: `scale(${interpolate(local, [0, 18], [0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC })})`,
        opacity: interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}
    >
      <img src={staticFile("porto-bello-scott-1740.jpg")} alt="Samuel Scott's 1740 painting The Capture of Puerto Bello: British warships bombarding the Iron Castle at Porto Bello" style={{ width: "100%", display: "block" }} />
    </div>
    <div style={{ position: "absolute", top: 930, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
      SIX SHIPS. ONE DAY.
    </div>
    <div style={{ position: "absolute", top: 1010, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#e8d5a8" }}>
      Samuel Scott, 1740 — Public Domain
    </div>
    <div style={{ position: "absolute", top: 1090, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#9fc4e0" }}>
      Painted in 1740 — no photographs existed yet.
    </div>
    <Medal2D x={880} y={1180} local={local} at={70} />
    <Barrel2D x={80} y={1560} w={200} tilt={-3} />
    <RopeCoil2D x={780} y={1620} w={200} />
  </div>
);

const Scene1: React.FC<{ local: number }> = ({ local }) => {
  // Hook: Jenkins BESAR di kiri memegangi sisi kepala (clutch) +
  // kartu telinga di kanan + tong rum di foreground bawah.
  const tilt = interpolate(local, [60, 72], [0, 6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={620} scale={1.45} />
      <BeanHead x={60} y={620} scale={1.45} kind="jenkins" pose="clutch" expr="worried" local={local} lean={3} headTilt={tilt} />
      <EarCard2D x={700} y={262} local={local} w={260} tilt={3} />
      <RopeCoil2D x={700} y={1660} w={220} />
    </AbsoluteFill>
  );
};

const Scene2: React.FC<{ local: number }> = ({ local }) => {
  // 1731: Jenkins di dek Rebecca (kiri, clutch, sakit) + Eslava
  // (perwira Spanyol) di kanan menunjuk + pelaut latar.
  const eslavaPose = local >= 50 ? "point" : "stand";
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={640} scale={1.4} />
      <BeanHead x={60} y={640} scale={1.4} kind="jenkins" pose="clutch" expr="worried" local={local} lean={4} headTilt={6} />
      <ContactShadow x={640} y={640} scale={1.35} />
      <BeanHead x={640} y={640} scale={1.35} kind="eslava" pose={eslavaPose} expr="stern" local={local} lean={-3} headTilt={-4} flip />
      <ContactShadow x={380} y={780} scale={1.1} />
      <BeanHead x={380} y={780} scale={1.1} kind="sailor" pose="stand" expr="worried" local={local} lean={-2} />
      <RopeCoil2D x={760} y={1640} w={200} />
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ local: number }> = ({ local }) => {
  // Parlemen 1738: Jenkins di tengah mengangkat kartu telinga (raise)
  // + 2 anggota Parlemen menoleh (headTilt snap f60-72).
  const tiltL = interpolate(local, [60, 72], [0, -6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tiltR = interpolate(local, [60, 72], [0, 6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <EarCard2D x={70} y={240} local={local} w={250} tilt={-2} />
      <ContactShadow x={80} y={700} scale={1.25} />
      <BeanHead x={80} y={700} scale={1.25} kind="mp" pose="stand" expr="stern" local={local} lean={4} headTilt={tiltL} />
      <ContactShadow x={360} y={620} scale={1.45} />
      <BeanHead x={360} y={620} scale={1.45} kind="jenkins" pose="raise" expr="stern" local={local} lean={-2} headTilt={0} />
      <ContactShadow x={700} y={700} scale={1.25} />
      <BeanHead x={700} y={700} scale={1.25} kind="mp" pose="point" expr="stern" local={local} lean={-4} headTilt={tiltR} flip />
      <Crate2D x={90} y={1600} w={220} tilt={3} />
    </AbsoluteFill>
  );
};

const Scene4: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Karibia utama (MapFrame di Video53, bukan di sini). */}
  </AbsoluteFill>
);

const Scene5: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Lukisan Scott 1740 (PaintingFrame di Video53, bukan di sini). */}
  </AbsoluteFill>
);

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // Armada ke Cartagena: Vernon (kiri, raise, bersorak) + Wentworth
  // (kanan, point) + pelaut; kapal-kapal di dunia 3D (prinsip hairline:
  // kapal fokus terangkat, tetangga merunduk bergiliran).
  const vernonPose = local >= 40 ? "raise" : "stand";
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={640} scale={1.4} />
      <BeanHead x={60} y={640} scale={1.4} kind="vernon" pose={vernonPose} expr="laugh" local={local} lean={3} headTilt={-4} />
      <ContactShadow x={640} y={640} scale={1.35} />
      <BeanHead x={640} y={640} scale={1.35} kind="wentworth" pose="point" expr="stern" local={local} lean={-3} headTilt={-4} flip />
      <ContactShadow x={380} y={780} scale={1.1} />
      <BeanHead x={380} y={780} scale={1.1} kind="sailor" pose="walk" expr="stern" local={local} lean={2} />
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // Lezo Half-Man di benteng San Felipe: BESAR di tengah (stern,
  // bermartabat) + Eslava di kanan + prajurit di kiri. Lezo menoleh
  // ke armada (headTilt snap f50). TANPA penutup mata, TANPA komedi.
  const tilt = interpolate(local, [50, 62], [0, -8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={80} y={700} scale={1.25} />
      <BeanHead x={80} y={700} scale={1.25} kind="soldier" pose="stand" expr="stern" local={local} lean={3} headTilt={4} />
      <ContactShadow x={360} y={600} scale={1.5} />
      <BeanHead x={360} y={600} scale={1.5} kind="lezo" pose="cross" expr="stern" local={local} lean={-2} headTilt={tilt} />
      <ContactShadow x={700} y={700} scale={1.25} />
      <BeanHead x={700} y={700} scale={1.25} kind="eslava" pose="stand" expr="stern" local={local} lean={-4} headTilt={-6} flip />
      <Crate2D x={90} y={1600} w={220} tilt={-3} />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // Demam kuning — SERIUS: 2 prajurit terkulai (duck, lemas) +
  // Wentworth di tengah memegangi sisi (clutch, worried) + bendera
  // setengah tiang di kanan. TANPA mayat grafis, TANPA overshoot.
  return (
    <AbsoluteFill>
      <HalfMastFlag2D x={830} y={560} local={local} />
      <ContactShadow x={80} y={720} scale={1.25} />
      <BeanHead x={80} y={720} scale={1.25} kind="soldier" pose="duck" expr="worried" local={local} lean={5} headTilt={6} />
      <ContactShadow x={360} y={640} scale={1.45} />
      <BeanHead x={360} y={640} scale={1.45} kind="wentworth" pose="clutch" expr="worried" local={local} lean={-2} headTilt={0} />
      <ContactShadow x={640} y={720} scale={1.25} />
      <BeanHead x={640} y={720} scale={1.25} kind="sailor" pose="duck" expr="worried" local={local} lean={-5} headTilt={-6} flip />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = ({ local }) => {
  // Perjanjian 1748: gulungan traktat di atas + kartu LEZO DIED +
  // Vernon menunduk hormat (headTilt f100) + anggota Parlemen.
  const tilt = interpolate(local, [100, 112], [0, 6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <TreatyScroll2D x={280} y={200} local={local} w={520} />
      <ContactShadow x={80} y={700} scale={1.25} />
      <BeanHead x={80} y={700} scale={1.25} kind="mp" pose="stand" expr="stern" local={local} lean={4} headTilt={0} />
      <ContactShadow x={360} y={620} scale={1.45} />
      <BeanHead x={360} y={620} scale={1.45} kind="vernon" pose="stand" expr="stern" local={local} lean={3} headTilt={tilt} />
      <ContactShadow x={700} y={700} scale={1.25} />
      <BeanHead x={700} y={700} scale={1.25} kind="clerk" pose="stand" expr="worried" local={local} lean={-4} headTilt={-6} flip />
    </AbsoluteFill>
  );
};

const Scene10: React.FC<{ local: number }> = ({ local }) => {
  // Grog: Vernon di tengah menuang rum (carry) + cangkir grog besar
  // di depan + tong rum + pelaut. Kata besar NOTHING.
  return (
    <AbsoluteFill>
      <GrogCup2D x={380} y={1150} local={local} w={320} />
      <ContactShadow x={60} y={640} scale={1.4} />
      <BeanHead x={60} y={640} scale={1.4} kind="vernon" pose="carry" expr="smile" local={local} lean={3} headTilt={4} />
      <ContactShadow x={640} y={640} scale={1.35} />
      <BeanHead x={640} y={640} scale={1.35} kind="sailor" pose="raise" expr="laugh" local={local} lean={-3} headTilt={-4} flip />
      <Barrel2D x={80} y={1620} w={220} tilt={-3} />
      <Crate2D x={760} y={1640} w={220} tilt={3} />
    </AbsoluteFill>
  );
};

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // Twist: TwistText 3 baris + papan PORTOBELLO ROAD + Jenkins
  // tersenyum lebar (laugh f12) + Vernon menoleh (headTilt f16-22).
  // S11 hanya 25 f (f1735-1759): snap lebih awal.
  const jenkinsExpr = local >= 12 ? "laugh" : "smile";
  const tilt = interpolate(local, [16, 22], [0, -8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <TwistText local={local} />
      <StreetSign2D x={230} y={1080} local={local} w={620} />
      <ContactShadow x={400} y={700} scale={1.5} />
      <BeanHead x={400} y={700} scale={1.5} kind="jenkins" pose="raise" expr={jenkinsExpr} local={local} lean={-4} headTilt={-4} />
      <ContactShadow x={80} y={780} scale={1.2} />
      <BeanHead x={80} y={780} scale={1.2} kind="vernon" pose="stand" expr="smile" local={local} lean={4} headTilt={tilt} />
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => {
  // End card: Jenkins + Vernon raise + kartu telinga + EndCard.
  const jenkinsExpr = local >= 25 ? "laugh" : "smile";
  return (
    <AbsoluteFill>
      <ContactShadow x={420} y={850} scale={1.25} />
      <BeanHead x={420} y={850} scale={1.25} kind="jenkins" pose="raise" expr={jenkinsExpr} local={local} lean={-5} headTilt={-4} />
      <ContactShadow x={120} y={900} scale={1.1} />
      <BeanHead x={120} y={900} scale={1.1} kind="vernon" pose="raise" expr="smile" local={local} lean={4} />
      <EarCard2D x={820} y={1080} local={local} w={220} tilt={-6} />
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
 *  kata, local awal tampil, durasi (frame). S4 peta (judul + legenda
 *  di dalam MapFrame); S5 lukisan (judul + caption di dalam
 *  PaintingFrame); S11 teks twist (TwistText gantinya); S12 end card.
 *  S8 memakai BeatWordPlain (tanpa overshoot — serius). */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number; left?: number; width?: number }> = {
  0: { word: "ONE EAR", at: 0, dur: 236, fontSize: 110, top: 430, left: 0, width: 700 },
  1: { word: "ONE EAR", at: 0, dur: 174, fontSize: 110, top: 430 },
  2: { word: "ONE EAR", at: 0, dur: 137, fontSize: 110, top: 430, left: 300, width: 780 },
  5: { word: "200 SHIPS", at: 0, dur: 189, fontSize: 90 },
  6: { word: "HALF-MAN", at: 0, dur: 192, fontSize: 100 },
  7: { word: "9,000", at: 0, dur: 199, fontSize: 110 },
  8: { word: "NOTHING", at: 0, dur: 163, fontSize: 110 },
  9: { word: "NOTHING", at: 0, dur: 101, fontSize: 110 },
};

export const Video53: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showPainting = frame >= PAINTING_A && frame < PAINTING_B;
  const showLabel = !showMap && !showPainting && local < 150;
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
  // ADEGAN KAPAL BERLAYAR (S6): panX = 0, kamera JANGAN drift
  // kiri-kanan. S8 halus, tanpa shake (smootherstep).
  const smootherstep = (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * x * (x * (x * 6 - 15) + 10);
  };
  // CAMS[scene] = {z0, z1, x0, x1, y0, y1}: zoom + pan awal->akhir.
  // Maksud tiap gerakan:
  // S1 hook: punch ke Jenkins + kartu telinga lalu naik pelan.
  // S2: dolly ke Jenkins, pan kanan kecil ke kapal Spanyol (Eslava).
  // S3: dolly ke kartu telinga di Parlemen (tanpa pan).
  // S4 peta: dolly sangat pelan ke peta (tanpa pan).
  // S5 lukisan: dolly sangat pelan ke lukisan (tanpa pan).
  // S6: dolly ke Vernon/Wentworth, TANPA pan lateral (kapal berlayar).
  // S7: dolly ke Lezo (tanpa pan).
  // S8: dolly sangat pelan ke bendera setengah tiang (tanpa pan).
  // S9: dolly ke gulungan traktat, pan kiri kecil.
  // S10: dolly ke cangkir grog (tanpa pan).
  // S11: push-in ke Jenkins yang tersenyum (tanpa pan).
  // S12: dolly ke Jenkins + Vernon, naik pelan (tanpa pan lateral).
  const CAMS: { z0: number; z1: number; x0: number; x1: number; y0: number; y1: number }[] = [
    { z0: 1, z1: 1.185, x0: 0, x1: 0, y0: 0, y1: -12 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.05, x0: 0, x1: 0, y0: 0, y1: 0 },
    { z0: 1.02, z1: 1.05, x0: 0, x1: 0, y0: 0, y1: 0 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: -8, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
  ];
  const SCENE_LEN = [236, 174, 137, 166, 178, 189, 192, 199, 163, 101, 25, 40];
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
  // S6 kapal berlayar: lateral NOL + vertikal NOL, hanya dolly. S8
  // halus, tanpa shake (smootherstep). Zoom/pan CSS di bawah TIDAK
  // diubah — framing + karakter + peta tetap.
  const drift = {
    x: scene === 5 ? 0 : -Math.sign(cam.x1 - cam.x0) * 0.35 * t,
    y: scene === 5 ? 0 : -((cam.y1 - cam.y0) / 12) * 0.12 * t,
    z: -0.5 * t,
  };

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bw = BEAT_WORDS[scene];
  // S4 seluruhnya peta Karibia (judul + legenda di dalam MapFrame).
  // S5 seluruhnya lukisan Scott (judul + caption di dalam PaintingFrame).
  const showBeatWord = !!bw && !showMap && !showPainting && local >= bw.at && local < bw.at + bw.dur;

  const Current = SCENES[scene];
  const bg = scene === 3 ? "#e8d5a8" : scene === 4 ? "#e8d5a8" : scene === 7 ? "#3a4a2a" : scene === 8 ? "#1a2a4a" : "#16365c";
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, transformOrigin: "50% 55%" }}>
        <World3D scene={scene} local={local} drift={drift} />
        {scene === 7 && <FeverMist />}
        {!showMap && !showPainting && <Current local={local} />}
        {showMap && <MapFrame local={frame - MAP_A} />}
        {showPainting && <PaintingFrame local={frame - PAINTING_A} />}
      </div>
      {showLabel && label && <DateLabel text={label} />}
      {showBeatWord && bw && scene !== 7 && <BeatWord word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} left={bw.left} width={bw.width} />}
      {showBeatWord && bw && scene === 7 && <BeatWordPlain word={bw.word} local={local - bw.at} fontSize={bw.fontSize} />}
      {phrase && <KaraokeText phrase={phrase.phrase} />}
    </AbsoluteFill>
  );
};
