// "Video55": War of the Bucket (1325), History Rush #29.
// "Bologna Never Got Its Bucket Back."
// 12 adegan (timing FINAL WhisperX di story.ts — mix md5
// 007a9ed9254c9c2393815296d8f8d0e9, 60,000 dtk), 3 beat, 2 lokasi
// (dataran Emilia-Romagna / Zappolino / gerbang Bologna + Modena,
// menara Ghirlandina).
// 1325: Bologna (Guelph, dukung Paus) vs Modena (Ghibelline, dukung
// Kaisar) — rival 300+ tahun; Sep 1325 Modena merebut Monteveglio
// lewat pengkhianatan dua castellan; Bologna kerahkan 32.000 vs
// 7.000 Modena; 15 Nov 1325 Zappolino, dua jam, pasukan kecil
// menghancurkan yang besar; ~2.000 tewas kedua pihak; Modena kejar
// sampai gerbang Bologna, menggelar palio ejekan (TIDAK mengepung);
// SESUDAH menang mereka mengambil ember kayu dari sumur di luar
// Porta San Felice sebagai TROFI; damai 28 Jan 1326 kembalikan
// Monteveglio tapi BUKAN ember; 700 tahun kemudian ember masih di
// Modena (yang asli di Palazzo Comunale, di menara hanya REPLIKA).
// Fakta terverifikasi di RESEARCH-BRIEF.md.
// KOREKSI FAKTA (mengikat): ember = TROFI sesudah pertempuran, BUKAN
// penyebab perang. S1-S3 boleh tunjukkan legenda sebagai umpan (S3
// diberi pil "LEGEND SAYS..." yang eksplisit), tapi S4 menampilkan
// penyebab nyata (gerbang Monteveglio dibuka dari dalam), S8
// menampilkan pengambilan ember SESUDAH menang (gerbang tertutup,
// tidak ada yang bertarung), S12 menutup "THE WAR WAS REAL. THE
// BUCKET WAS THE TROPHY."
// KARAKTER: modena (prajurit Modena, tunik jingga bata #D96C2C,
// helm kettle baja, tombak), bologna (prajurit Bologna, tunik tosca
// #14707A, helm kettle baja, tombak), modenaLeader (Passerino,
// jingga + trim emas + jubah merah), bolognaLeader (tosca + tabard
// putih salib merah + circlet emas), envoy (utusan, jubah cokelat +
// tudung), hooded (sosok berkerudung gelap, pengkhianat Monteveglio).
// NADA: RINGAN dengan hormat — absurditasnya legenda ember, bukan
// kematian ~2.000 orang (S6-S7 serius, TANPA overshoot).
// GERAK: WRY BRISK (MOTION.md — ease-out-expo, masuk 200-350 ms,
// overshoot 5-10% hanya untuk kata beat/angka, TANPA overshoot di
// S6/S7).
// ATURAN KEJELASAN GERAK (bill 1 Des 2026, MENGIKAT): setiap gerakan
// JELAS dan bermaksud. Jalan = kaki naik-turun bergantian DAN badan
// maju jelas. Snap ekspresi = mata/mulut berubah seketika dan besar.
// Prop = arah + tujuan kelihatan. LARANGAN KERAS: TIDAK ADA
// sin(local*...) bebas pada badan atau kepala; kepala hanya menoleh
// ke arah yang jelas; TIDAK ADA loop kedip idle; TIDAK ADA pointPump.
// KAMERA GLIDING 90% (bill 4 Des 2026): tiap shot kamera bergerak
// pelan dan halus sepanjang shot (smootherstep dolly-in + pan kecil
// bermaksud), bukan locked-off. S1 hook tetap punch cepat 1->1.16
// dalam 10 f lalu creep pelan; S11 twist push-in 1.02->1.08. Zoom
// dijaga 1.02-1.19 dan pan maks 16 px supaya tepi frame tetap
// tertutup dan kepala/prop tidak terpotong. ADEGAN JALAN KAKI (S4,
// S7): panX = 0, kamera JANGAN drift kiri-kanan.
// ATURAN KAKI (#28, WAJIB): kaki SEMUA karakter HARUS menapak
// tanah/rumput di SETIAP shot — tidak ada kaki melayang, tidak ada
// kaki di atas tiang/tembok/prop. Prop foreground 2D (dinding rendah,
// semak) hanya di tepi bawah frame, JAUH dari x kaki karakter.
// Motif yang diulang: EMBER KAYU (S1 sumur -> S3 legenda -> S8
// dirampas -> S9 di meja -> S11-S12 di menara), makin besar tiap
// muncul. Bentuk ember dari anatomy/bucket-ghirlandina.html: 12
// staves oak + 3 iron bands + rim + tali + 2 iron ears.
// Palet komplementer KONSISTEN: JINGGA BATA MODENA ~#D96C2C lawan
// BIRU TOSCA BOLOGNA ~#14707A. Siang cerah (legenda) -> tegang ->
// senja keemasan lalu gelap dingin (pertempuran) -> cahaya hangat
// museum (trofi di menara). VISUAL: TIDAK ADA Parapet / pita gelap
// di dasar frame; foreground organik; TIDAK ADA kotak hitam / bidang
// gelap polos di frame mana pun.
// FOTO PD (S11): panel "Chamber of the Stolen Bucket" di dalam
// Ghirlandina, foto 2018 SIG SG 510, CC0, md5
// 3cf0a08a8559661ca62475eb4798724a. File
// public/ghirlandina-interior-2018-01-cc0.jpg, dimuat via staticFile
// seperti v54. Caption jujur: "THE CHAMBER OF THE STOLEN BUCKET —
// GHIRLANDINA TOWER, MODENA" + "THE ORIGINAL IS IN THE TOWN HALL —
// THE BUCKET HERE IS A REPLICA".
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3).
// TOTAL_FRAMES = 1800. world3d.tsx v55 — file ini HANYA memakai
// export World3D-nya, tidak menulis ulang dunianya.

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
const SPEAR_WOOD = "#6a4a2a";
const SPEAR_STEEL = "#8a8a86";
const TROUSER = "#4a3826";
const TROUSER_DARK = "#33261a";
const BOOT = "#3a2a1a";
const MODENA = "#d96c2c"; // jingga bata Modena / Ghibelline
const BOLOGNA = "#14707a"; // biru tosca Bologna / Guelph
// Easing WRY BRISK (MOTION.md): ease-out-expo, masuk 200-350 ms,
// overshoot 5-10% hanya untuk kata beat/angka.
const ENERGETIC = Easing.out(Easing.exp);

/* ------------------------------------------------------------------ */
/* Character: BEAN-HEAD (basis v54/Video54.tsx + v01/toon.ts).         */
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

type CharKind = "modena" | "bologna" | "modenaLeader" | "bolognaLeader" | "envoy" | "hooded";
type CharPose = "stand" | "surrender" | "walk" | "point" | "pointL" | "cross" | "carry" | "raise" | "duck" | "sit" | "clutch" | "spearUp";
type Expr = "stern" | "angry" | "laugh" | "worried" | "shock" | "smile";

const starPath = (cx: number, cy: number, ro = 16, ri = 6.5): string =>
  `M ${cx} ${cy - ro} L ${cx + ri * 0.7} ${cy - ri * 0.7} L ${cx + ro} ${cy} ` +
  `L ${cx + ri * 0.7} ${cy + ri * 0.7} L ${cx} ${cy + ro} L ${cx - ri * 0.7} ${cy + ri * 0.7} ` +
  `L ${cx - ro} ${cy} L ${cx - ri * 0.7} ${cy - ri * 0.7} Z`;

/** Helm kettle abad 14 (prajurit Modena + Bologna): kubah baja +
 *  tepi lebar. */
const kettleHelm = (fill: string) => (
  <>
    <path d="M112,76 C110,32 142,14 180,14 C218,14 250,32 248,76 C232,58 208,50 180,50 C152,50 128,58 112,76 Z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={180} cy={76} rx={96} ry={9} fill={fill} stroke={INK} strokeWidth={4} />
    <path d="M180,16 L180,50" stroke={INK} strokeWidth={3} />
    <circle cx={180} cy={32} r={6} fill={BRASS} stroke={INK} strokeWidth={2} />
  </>
);

/** Circlet emas pemimpin (Passerino + pemimpin Bologna). */
const circlet = () => (
  <>
    <path d="M118,62 Q180,44 242,62" fill="none" stroke={BRASS} strokeWidth={7} strokeLinecap="round" />
    <circle cx={180} cy={50} r={7} fill={BRASS} stroke={INK} strokeWidth={2} />
    <circle cx={150} cy={56} r={5} fill="#a81e2a" stroke={INK} strokeWidth={2} />
    <circle cx={210} cy={56} r={5} fill="#a81e2a" stroke={INK} strokeWidth={2} />
  </>
);

/** Rambut bowl-cut pemimpin (Passerino + pemimpin Bologna): tanpa
 *  rambut, circlet saja membuat kepala terbaca botak (bug still S02
 *  v1). Rambut digambar di bawah circlet. */
const hairLeader = () => (
  <path d="M104,96 C100,28 136,6 180,6 C224,6 260,28 256,96 C244,58 216,44 180,44 C144,44 116,58 104,96 Z" fill="#3a2a1a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
);

/** Tudung gelap (utusan + sosok berkerudung Monteveglio). */
const hood = (fill: string) => (
  <>
    <path d="M104,96 C100,30 136,6 180,6 C224,6 260,30 256,96 C244,60 216,46 180,46 C144,46 116,60 104,96 Z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M104,96 C116,60 144,46 180,46 C216,46 244,60 256,96 L240,110 C228,76 206,62 180,62 C154,62 132,76 120,110 Z" fill="#000000" opacity={0.35} />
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
  spear?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  kind = "modena",
  pose = "stand",
  expr = "stern",
  local = 0,
  lean = 0,
  headTilt = 0,
  flip = false,
  spear,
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

  const skinFill = kind === "hooded" ? "#3a2a22" : SKIN;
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
    spearUp: { d: "M115,228 Q101,282 107,336", hand: [107, 336] },
  };
  const ARM_R: Record<string, { d: string; hand: [number, number] }> = {
    carry: { d: "M245,228 Q265,280 210,315", hand: [210, 315] },
    point: { d: "M245,228 Q289,198 311,166", hand: [311, 166] },
    cross: { d: "M245,228 Q210,290 145,310", hand: [145, 310] },
    duck: { d: "M245,228 Q280,280 300,320", hand: [300, 320] },
    raise: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
    surrender: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
    clutch: { d: "M245,228 Q259,282 253,336", hand: [253, 336] },
    spearUp: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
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
    kind === "modena"
      ? MODENA
      : kind === "bologna"
        ? BOLOGNA
        : kind === "modenaLeader"
          ? MODENA
          : kind === "bolognaLeader"
            ? BOLOGNA
            : kind === "envoy"
              ? "#7a5a3a"
              : "#3a2a2a";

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
        {(kind === "modena" || kind === "bologna") && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            {/* surcoat: panel dada warna lawan */}
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            {/* tali tombak diagonal */}
            <path d="M138,212 L222,352" stroke="#3a2a18" strokeWidth={10} strokeLinecap="round" />
            <rect x={192} y={250} width={30} height={32} rx={4} fill="#5a6a4a" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* MODENA LEADER (Passerino): trim emas + jubah merah + medali */}
        {kind === "modenaLeader" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <ellipse cx={122} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={238} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={148} cy={272} r={10} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d={starPath(148, 272, 7, 3)} fill="#a81e2a" />
            <circle cx={172} cy={284} r={10} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={172} cy={284} r={4} fill="#a81e2a" stroke={INK} strokeWidth={1.5} />
            <circle cx={196} cy={272} r={10} fill="#e8e8e8" stroke={INK} strokeWidth={2.5} />
            <path d={starPath(196, 272, 7, 3)} fill="#1f4e79" />
            <path d="M148,262 L148,246 M172,274 L172,258 M196,262 L196,246" stroke="#a81e2a" strokeWidth={4} />
            {/* jubah merah di bahu kiri */}
            <path d="M115,210 Q100,300 108,380 L130,380 Q122,300 132,220 Z" fill="#a81e2a" stroke={INK} strokeWidth={3} opacity={0.9} />
          </>
        )}
        {/* BOLOGNA LEADER: tabard putih salib merah + trim emas */}
        {kind === "bolognaLeader" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            {/* salib merah di dada */}
            <rect x={172} y={250} width={16} height={70} fill="#a81e2a" stroke={INK} strokeWidth={2.5} />
            <rect x={148} y={272} width={64} height={16} fill="#a81e2a" stroke={INK} strokeWidth={2.5} />
            <ellipse cx={122} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={238} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* ENVOY: jubah cokelat + syal + gulungan di pinggang */}
        {kind === "envoy" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#3a2a18" stroke={INK} strokeWidth={3} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#e0a030" stroke={INK} strokeWidth={3} />
            <path d="M140,232 Q180,252 220,232" fill="none" stroke="#a81e2a" strokeWidth={10} strokeLinecap="round" />
            <rect x={196} y={300} width={34} height={14} rx={6} fill="#e8dcc8" stroke={INK} strokeWidth={2.5} transform="rotate(20 213 307)" />
          </>
        )}
        {/* HOODED: jubah gelap polos, tanpa detail */}
        {kind === "hooded" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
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

        {/* topi per kind (Video55, Italia 1325) */}
        {(kind === "modena" || kind === "bologna") && kettleHelm("#8a8a86")}
        {kind === "modenaLeader" && (<>{hairLeader()}{circlet()}</>)}
        {kind === "bolognaLeader" && (<>{hairLeader()}{circlet()}</>)}
        {kind === "envoy" && hood("#6a4a2a")}
        {kind === "hooded" && hood("#2a2a2a")}
        {/* wajah — hooded: mata saja yang kelihatan di balik tudung */}
        {kind === "hooded" ? (
          <>
            <ellipse cx={EX} cy={EY} rx={7} ry={5} fill="#ffd94a" stroke={INK} strokeWidth={2} />
            <ellipse cx={EX2} cy={EY} rx={7} ry={5} fill="#ffd94a" stroke={INK} strokeWidth={2} />
          </>
        ) : (
          <>
            {brows()}
            {eyes()}
            {mouth()}
          </>
        )}
        {/* MODENA LEADER: kumis tipis Passerino (bentuk tetap) */}
        {kind === "modenaLeader" && (
          <path d="M156,158 Q180,148 204,158 Q180,170 156,158 Z" fill="#3a2a1a" stroke={INK} strokeWidth={2.5} />
        )}
        {sweat && kind !== "hooded" && (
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
        {/* TOMBAK: pose spearUp -> ujung ke LANGIT di tangan terangkat.
            Pose lain (walk/stand) -> tombak dibawa di SISI BADAN
            (sejajar lengan kanan yang menggantung), bukan melayang di
            samping kepala (bug still v1-v2 v54: musket di (312,80)
            terlepas dari badan). */}
        {(spear ?? pose === "spearUp") &&
          (pose === "spearUp" ? (
            <g transform="rotate(-14 312 100)">
              <rect x={306} y={14} width={12} height={120} rx={4} fill={SPEAR_WOOD} stroke={INK} strokeWidth={3} />
              <path d="M312,4 L322,34 L312,26 L302,34 Z" fill={SPEAR_STEEL} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
              <rect x={306} y={134} width={12} height={80} rx={4} fill={SPEAR_WOOD} stroke={INK} strokeWidth={3} />
              <rect x={300} y={180} width={24} height={18} rx={4} fill={SPEAR_WOOD} stroke={INK} strokeWidth={3} />
            </g>
          ) : (
            <g transform="rotate(6 270 320)">
              <rect x={264} y={228} width={12} height={120} rx={4} fill={SPEAR_WOOD} stroke={INK} strokeWidth={3} />
              <path d="M270,218 L280,248 L270,240 L260,248 Z" fill={SPEAR_STEEL} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
              <rect x={264} y={348} width={12} height={78} rx={4} fill={SPEAR_WOOD} stroke={INK} strokeWidth={3} />
              <rect x={258} y={394} width={24} height={18} rx={4} fill={SPEAR_WOOD} stroke={INK} strokeWidth={3} />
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

/** Pil label kecil (mis. LEGEND SAYS... di S3): pil krem gelap. */
const Pill: React.FC<{ text: string; top?: number }> = ({ text, top = 210 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", zIndex: 5 }}>
    <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 40, letterSpacing: 4, color: "#241726", backgroundColor: "#f5eeda", border: `4px solid ${INK}`, borderRadius: 999, padding: "10px 30px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}>
      {text}
    </div>
  </div>
);

/** EMBER KAYU 2D (motif utama, dari anatomy/bucket-ghirlandina.html):
 *  12 staves oak (warna selang-seling) + 3 iron bands + rim + air
 *  gelap + tali pegangan + 2 iron ears. Bentuk/warna HARUS konsisten
 *  di semua shot (S1, S3, S8, S9, S12). `w` = lebar ember; tinggi
 *  ~1.1x lebar termasuk tali. */
const Bucket2D: React.FC<{ x: number; y: number; w?: number; swing?: number }> = ({ x, y, w = 300, swing = 0 }) => {
  const h = w * 1.1;
  const staves = ["#b98a4e", "#c79a5c", "#b98a4e", "#d8ab6d", "#b98a4e", "#c79a5c", "#b98a4e", "#d8ab6d", "#b98a4e", "#c79a5c", "#b98a4e", "#d8ab6d"];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, zIndex: 6, transform: `rotate(${swing}deg)`, transformOrigin: "50% 0%" }}>
      <svg width={w} height={h} viewBox="0 0 300 330" style={{ display: "block" }}>
        {/* tali pegangan */}
        <path d="M60,70 Q150,-10 240,70" fill="none" stroke="#8a6a42" strokeWidth={10} strokeLinecap="round" />
        {/* 2 iron ears */}
        <circle cx={60} cy={72} r={10} fill="#2a2a26" stroke={INK} strokeWidth={3} />
        <circle cx={240} cy={72} r={10} fill="#2a2a26" stroke={INK} strokeWidth={3} />
        {/* badan ember: 12 staves, atas lebih lebar dari bawah */}
        {staves.map((c, i) => {
          const x0 = 45 + (i * 17.5);
          const x1 = 55 + (i * 16.2);
          const x2 = 55 + ((i + 1) * 16.2);
          const x3 = 45 + ((i + 1) * 17.5);
          return <path key={i} d={`M${x0},70 L${x1},300 L${x2},300 L${x3},70 Z`} fill={c} stroke={INK} strokeWidth={2.5} />;
        })}
        {/* air gelap di dalam */}
        <ellipse cx={150} cy={76} rx={102} ry={14} fill="#1f4a5a" stroke={INK} strokeWidth={3} />
        {/* rim atas */}
        <path d="M45,70 Q150,48 255,70 Q150,92 45,70 Z" fill="#8a6238" stroke={INK} strokeWidth={3} />
        <ellipse cx={150} cy={70} rx={105} ry={12} fill="none" stroke={INK} strokeWidth={3} />
        {/* 3 iron bands */}
        <path d="M52,130 Q150,148 248,130 L246,152 Q150,170 54,152 Z" fill="#2a2a26" stroke={INK} strokeWidth={2.5} />
        <path d="M54,200 Q150,218 246,200 L244,222 Q150,240 56,222 Z" fill="#2a2a26" stroke={INK} strokeWidth={2.5} />
        <path d="M56,268 Q150,286 244,268 L242,290 Q150,308 58,290 Z" fill="#2a2a26" stroke={INK} strokeWidth={2.5} />
        {/* rivet di band tengah */}
        {[80, 120, 160, 200, 235].map((cx, i) => (
          <circle key={i} cx={cx} cy={210 + (i % 2) * 4} r={4} fill="#8a8a86" stroke={INK} strokeWidth={1.5} />
        ))}
        {/* rim light hangat di tepi kanan */}
        <path d="M248,90 Q258,180 240,290" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      </svg>
    </div>
  );
};

/** Bayangan kontak ember (di bawah ember, di tanah/lantai). */
const BucketShadow: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 260 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: 22,
      background: "radial-gradient(ellipse at center, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 70%)",
      borderRadius: "50%",
      zIndex: 5,
    }}
  />
);

/** Kuda kavaleri Modena (S6): kuda cokelat berlari kencang
 *  (gallop: kaki depan terentang ke depan, kaki belakang ke
 *  belakang) + penunggang jingga dengan tombak. v1 terbaca gumpalan
 *  cokelat — digambar ulang: leher + kepala memanjang jelas,
 *  surai, telinga, 4 kaki dengan kuku, pelana jingga. */
const Horse2D: React.FC<{ x: number; y: number; w?: number; flip?: boolean; local?: number }> = ({ x, y, w = 420, flip = false, local = 0 }) => {
  const stepT = (local % 12) / 12;
  const liftPhase = Math.sin(stepT * Math.PI);
  const frontLift = 22 * liftPhase;
  const backLift = 20 * Math.sin((stepT + 0.5) * Math.PI);
  const bob = -Math.abs(Math.sin(local * 0.26)) * 6;
  const h = w * (340 / 460);
  return (
    <div style={{ position: "absolute", left: x, top: y + bob, width: w, height: h, zIndex: 6 }}>
      <svg width={w} height={h} viewBox="0 -40 460 340" style={{ display: "block", transform: flip ? "scaleX(-1)" : undefined }}>
        {/* ekor terentang ke belakang */}
        <path d="M72,128 Q28,140 18,190 Q14,214 30,212 Q40,196 44,170 Q52,146 72,138 Z" fill="#3a2a1a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {/* kaki belakang: terentang ke belakang saat gallop */}
        <line x1={118} y1={182} x2={82 - backLift * 0.4} y2={272 - backLift * 0.3} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={118} y1={182} x2={82 - backLift * 0.4} y2={272 - backLift * 0.3} stroke="#6a4a2a" strokeWidth={12} strokeLinecap="round" />
        <line x1={158} y1={186} x2={150} y2={272} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={158} y1={186} x2={150} y2={272} stroke="#6a4a2a" strokeWidth={12} strokeLinecap="round" />
        {/* kaki depan: terentang ke depan saat gallop */}
        <line x1={298} y1={186} x2={292} y2={272} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={298} y1={186} x2={292} y2={272} stroke="#6a4a2a" strokeWidth={12} strokeLinecap="round" />
        <line x1={332} y1={182} x2={382 + frontLift * 0.4} y2={252 - frontLift} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={332} y1={182} x2={382 + frontLift * 0.4} y2={252 - frontLift} stroke="#6a4a2a" strokeWidth={12} strokeLinecap="round" />
        {/* kuku */}
        <rect x={72 - backLift * 0.4} y={262 - backLift * 0.3} width={20} height={12} rx={4} fill="#2a2018" stroke={INK} strokeWidth={2} />
        <rect x={140} y={262} width={20} height={12} rx={4} fill="#2a2018" stroke={INK} strokeWidth={2} />
        <rect x={282} y={262} width={20} height={12} rx={4} fill="#2a2018" stroke={INK} strokeWidth={2} />
        <rect x={372 + frontLift * 0.4} y={242 - frontLift} width={20} height={12} rx={4} fill="#2a2018" stroke={INK} strokeWidth={2} />
        {/* badan */}
        <path d="M70,132 C70,96 128,76 200,76 C272,76 328,96 336,130 C342,162 312,190 232,192 C152,194 70,172 70,132 Z" fill="#7a5230" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* rim light di punggung */}
        <path d="M96,102 C160,82 260,82 318,106" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
        {/* leher tebal naik ke kepala */}
        <path d="M296,116 C318,82 344,58 372,48 C392,40 410,48 408,68 C406,90 388,108 362,116 C340,122 312,124 296,116 Z" fill="#7a5230" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* surai gelap di sepanjang leher */}
        <path d="M306,104 C326,74 348,56 372,46 L380,56 C358,68 336,88 318,112 Z" fill="#3a2a1a" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        {/* kepala memanjang + telinga */}
        <path d="M372,48 L388,28 L396,50 Z" fill="#7a5230" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M396,58 C414,52 432,58 436,72 C440,86 428,98 410,98 C392,98 382,84 384,70 C385,64 390,60 396,58 Z" fill="#7a5230" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* moncong + lubang hidung + mata */}
        <path d="M424,72 L440,78 L436,92 L420,90 Z" fill="#8a6238" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <ellipse cx={434} cy={84} rx={4} ry={3} fill="#2a2018" />
        <ellipse cx={400} cy={66} rx={6} ry={8} fill={INK} />
        {/* pelana jingga Modena */}
        <path d="M168,80 C206,70 248,72 280,86 C272,112 240,124 200,122 C168,120 156,98 168,80 Z" fill={MODENA} stroke={INK} strokeWidth={3} />
        {/* penunggang Modena: badan + helm kettle + tombak ke depan */}
        <path d="M196,80 C196,42 210,22 230,22 C250,22 262,42 262,80 C244,72 214,72 196,80 Z" fill={MODENA} stroke={INK} strokeWidth={4} />
        <circle cx={229} cy={14} r={26} fill={SKIN} stroke={INK} strokeWidth={4} />
        <path d="M201,16 C199,-8 216,-18 229,-18 C242,-18 259,-8 257,16 C245,4 213,4 201,16 Z" fill="#8a8a86" stroke={INK} strokeWidth={3} />
        <ellipse cx={229} cy={16} rx={32} ry={6} fill="#8a8a86" stroke={INK} strokeWidth={3} />
        <ellipse cx={221} cy={12} rx={3.5} ry={5} fill={INK} />
        <ellipse cx={237} cy={12} rx={3.5} ry={5} fill={INK} />
        {/* lengan + tombak mengarah ke depan (kanan) */}
        <line x1={256} y1={46} x2={300} y2={10} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <line x1={300} y1={10} x2={352} y2={-14} stroke={SPEAR_WOOD} strokeWidth={8} strokeLinecap="round" />
        <path d="M352,-14 L368,-30 L360,-8 Z" fill={SPEAR_STEEL} stroke={INK} strokeWidth={2.5} />
      </svg>
    </div>
  );
};

/** Burung di langit (S10): dua busur sayap, bergerak pelan. */
const Bird2D: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 60 * s, height: 30 * s, zIndex: 4 }}>
    <svg width={60 * s} height={30 * s} viewBox="0 0 60 30" style={{ display: "block" }}>
      <path d="M4,20 Q16,6 30,18 Q44,6 56,20" fill="none" stroke="#241726" strokeWidth={4} strokeLinecap="round" />
    </svg>
  </div>
);

/** Meja perundingan 2D (S9): meja kayu + taplak + gulungan. */
const Table2D: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 500 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.36, zIndex: 6 }}>
    <svg width={w} height={w * 0.36} viewBox="0 0 500 180" style={{ display: "block" }}>
      <rect x={20} y={20} width={460} height={26} rx={6} fill="#5a3a20" stroke={INK} strokeWidth={4} />
      <rect x={20} y={46} width={460} height={30} fill="#f5f2ea" stroke={INK} strokeWidth={3} />
      <rect x={50} y={76} width={24} height={90} fill="#4a3220" stroke={INK} strokeWidth={3} />
      <rect x={426} y={76} width={24} height={90} fill="#4a3220" stroke={INK} strokeWidth={3} />
      <rect x={90} y={26} width={90} height={16} rx={8} fill="#e8dcc8" stroke={INK} strokeWidth={2.5} transform="rotate(-4 135 34)" />
      <rect x={320} y={26} width={90} height={16} rx={8} fill="#d8c8a8" stroke={INK} strokeWidth={2.5} transform="rotate(3 365 34)" />
      <rect x={230} y={30} width={40} height={8} rx={4} fill="#d9a441" stroke={INK} strokeWidth={2} />
    </svg>
  </div>
);

/** Kartu teks besar (THE REAL SPARK / 32,000 vs 7,000). */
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

/** Frame foto PD panel menara (S11): Ghirlandina interior CC0 2018.
 *  File 3968x2976 di public/ghirlandina-interior-2018-01-cc0.jpg. */
const PhotoFrame: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", left: 160, top: 380, width: 760, zIndex: 6, opacity: interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
    <div style={{ border: "10px solid #f5f2ea", boxShadow: "0 16px 40px rgba(0,0,0,0.6)", backgroundColor: "#f5f2ea" }}>
      <img src={staticFile("ghirlandina-interior-2018-01-cc0.jpg")} alt="The Chamber of the Stolen Bucket inside the Ghirlandina tower, Modena" style={{ width: "100%", display: "block" }} />
      <div style={{ padding: "12px 16px", textAlign: "center" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 28, color: INK }}>THE CHAMBER OF THE STOLEN BUCKET</div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, color: "#5a4a3a", marginTop: 4 }}>GHIRLANDINA TOWER, MODENA — PHOTO CC0, 2018</div>
      </div>
    </div>
  </div>
);

/** Teks twist S12: dua baris penutup bertahap. */
const ClosingText: React.FC<{ local: number }> = ({ local }) => {
  const r1 = interpolate(local, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const r2 = interpolate(local, [8, 13], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const line = (opacity: number, text: string, fs = 54) => (
    <div
      style={{
        opacity,
        fontFamily: "Poppins, sans-serif",
        fontWeight: 900,
        fontSize: fs,
        letterSpacing: 3,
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
    <div style={{ position: "absolute", top: 600, left: 0, width: 1080, zIndex: 6 }}>
      {line(r1, "THE WAR WAS REAL.")}
      {line(r2, "THE BUCKET WAS THE TROPHY.", 48)}
    </div>
  );
};

/** Kilau hangat museum (S11-S12): overlay radial di atas dunia,
 *  di bawah karakter. */
const WarmGlow: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 700px 500px at 540px 900px, rgba(217,108,44,0.30), rgba(217,108,44,0.10) 60%, rgba(217,108,44,0) 100%)",
      zIndex: 3,
    }}
  />
);

/** Kabut dingin membiru (S7): overlay di atas dunia, di bawah
 *  karakter — serius, tanpa gerak cepat. */
const ColdMist: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 700px 500px at 540px 900px, rgba(20,112,122,0.30), rgba(20,112,122,0.10) 60%, rgba(20,112,122,0) 100%)",
      zIndex: 3,
    }}
  />
);

/** Senja keemasan (S6): overlay hangat di atas dunia. */
const SunsetGlow: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 700px 500px at 540px 700px, rgba(242,168,90,0.28), rgba(242,168,90,0.08) 60%, rgba(242,168,90,0) 100%)",
      zIndex: 3,
    }}
  />
);

/** Frame peta Emilia-Romagna (S5) — DIGAMBAR DARI KODE: Bologna
 *  (tosca) — Zappolino — Monteveglio — Modena (jingga), Sungai
 *  Panaro, panah 32.000 ke Monteveglio, titik 7.000 di Zappolino.
 *  GARIS PETA TIDAK MENABRAK TEKS LABEL (pelajaran #28): label kota
 *  di ruang kosong, garis rute di jalur sendiri. */
const MapFrame: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const inE = (d: number) => interpolate(local, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const routeGrow = interpolate(local, [20, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#14707a", zIndex: 5 }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(217,108,44,0.25), rgba(20,112,122,0) 70%)" }} />
      <div style={{ position: "absolute", top: 55, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, letterSpacing: 3, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
        EMILIA-ROMAGNA — 1325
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
        <svg width="100%" viewBox="0 0 1000 880" style={{ display: "block" }} role="img" aria-label="Map of Emilia-Romagna redrawn from code: Bologna, Zappolino, Monteveglio, Modena, with the Panaro river">
          <rect x={0} y={0} width={1000} height={880} fill="#e8dcc8" />
          {/* Apennine di bawah (selatan) — 3 lapis ridge (polish 9 Des,
              referensi mountain-layers.jpg): jauh pucat, tengah sedang,
              dekat gelap + pohon kecil di punggung. Puncak tidak
              beraturan, bukan busur halus. */}
          <path d="M0,700 L80,668 L160,690 L260,660 L360,686 L470,652 L580,680 L690,656 L800,684 L900,662 L1000,688 L1000,880 L0,880 Z" fill="#7a9a6a" stroke="#241726" strokeWidth={2.5} />
          <path d="M0,730 L110,694 L220,716 L330,688 L450,712 L560,684 L680,708 L790,686 L900,710 L1000,692 L1000,880 L0,880 Z" fill="#5a7a44" stroke="#241726" strokeWidth={2.5} />
          <path d="M0,760 L90,724 L200,748 L320,720 L430,746 L540,718 L660,744 L760,722 L880,746 L1000,728 L1000,880 L0,880 Z" fill="#3a5a32" stroke="#241726" strokeWidth={3} />
          {/* pohon kecil di ridge dekat */}
          <g fill="#1e4d2a" stroke="#241726" strokeWidth={2}>
            <path d="M150,726 L162,692 L174,726 Z" />
            <path d="M420,732 L432,700 L444,732 Z" />
            <path d="M700,728 L712,694 L724,728 Z" />
            <path d="M920,736 L932,704 L944,736 Z" />
          </g>
          <text x={500} y={820} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={28} fill="#f5f2ea" textAnchor="middle" letterSpacing={4}>APENNINES</text>
          {/* Sungai Panaro: mengalir utara-selatan di tengah-bawah */}
          <path d="M520,120 C540,260 500,420 530,560 C545,630 535,680 540,720" fill="none" stroke="#2f7a8a" strokeWidth={12} strokeLinecap="round" />
          <text x={640} y={420} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#1f5a6a" textAnchor="middle">PANARO RIVER</text>
          {/* Bologna (kiri atas, tosca) */}
          <circle cx={180} cy={200} r={12} fill="#14707a" stroke="#241726" strokeWidth={3} />
          <text x={180} y={160} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={32} fill="#14707a" textAnchor="middle">BOLOGNA</text>
          <text x={180} y={250} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#14707a" textAnchor="middle">GUELPH — POPE</text>
          {/* Modena (kanan atas, jingga) */}
          <circle cx={820} cy={200} r={12} fill="#d96c2c" stroke="#241726" strokeWidth={3} />
          <text x={820} y={160} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={32} fill="#d96c2c" textAnchor="middle">MODENA</text>
          <text x={820} y={250} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#d96c2c" textAnchor="middle">GHIBELLINE — EMPEROR</text>
          {/* Monteveglio (tengah; label di ATAS garis rute, baseline
              268 — v1: garis lurus menembus teks di y 300; label
              diakhiri di x 510 supaya tidak ditabrak sungai Panaro
              di x ~530 — v2: sungai menabrak label di tengah) */}
          <circle cx={500} cy={330} r={10} fill="#a81e2a" stroke="#241726" strokeWidth={2.5} />
          <text x={510} y={268} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={28} fill="#a81e2a" textAnchor="end">MONTEVEGLIO</text>
          {/* SEIZED di kiri sungai Panaro (v1: teks menabrak sungai) */}
          <text x={490} y={360} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#a81e2a" textAnchor="end">SEIZED — SEPT 1325</text>
          {/* Zappolino (tengah-bawah, di kiri sungai) */}
          <circle cx={420} cy={520} r={10} fill="#a81e2a" stroke="#241726" strokeWidth={2.5} />
          <text x={330} y={560} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={28} fill="#a81e2a" textAnchor="end">ZAPPOLINO</text>
          <text x={330} y={592} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#a81e2a" textAnchor="end">15 NOV 1325</text>
          {/* Rute Bologna -> Monteveglio (garis tosca, kiri atas ke tengah) */}
          <g opacity={routeGrow}>
            <line x1={200} y1={215} x2={480} y2={320} stroke="#14707a" strokeWidth={7} strokeDasharray="16 10" />
            <path d="M480,320 L452,318 L470,342 Z" fill="#14707a" stroke="#241726" strokeWidth={2} />
          </g>
          <g opacity={inE(60)}>
            <text x={240} y={300} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={30} fill="#14707a" textAnchor="middle">32,000</text>
            <text x={240} y={332} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#14707a" textAnchor="middle">BOLOGNA MARCHES</text>
          </g>
          {/* Titik Modena 7.000 di Zappolino (kanan bawah, jauh dari label).
              Grup naik 20 px: v2 "MODENA WAITS" dipotong garis bukit
              Apennine (puncak bukit di x 700 ada di y ~645). */}
          <g opacity={inE(70)}>
            <circle cx={700} cy={540} r={9} fill="#d96c2c" stroke="#241726" strokeWidth={2.5} />
            <text x={700} y={600} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={30} fill="#d96c2c" textAnchor="middle">7,000</text>
            <text x={700} y={632} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#d96c2c" textAnchor="middle">MODENA WAITS</text>
          </g>
          {/* kompas (v1 di 90,120 menabrak huruf B BOLOGNA) */}
          <g transform="translate(65 92)">
            <circle r={30} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
            <path d="M0,-30 L7,0 L0,30 L-7,0 Z" fill="#14707a" stroke="#241726" strokeWidth={2} />
            <text y={-38} fontFamily="Poppins, sans-serif" fontSize={20} fontWeight={900} fill="#241726" textAnchor="middle">N</text>
          </g>
          <text x={40} y={850} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#d8c8a8">MAP REDRAWN FROM CODE — AFTER A 1325 RELIEF MAP</text>
        </svg>
      </div>
      <div style={{ position: "absolute", top: 1080, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", opacity: inE(20) }}>
        THE REAL SPARK WAS A CASTLE
      </div>
      <div style={{ position: "absolute", top: 1130, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#ffd9a0", opacity: inE(40) }}>
        NOT A BUCKET
      </div>
      <div style={{ position: "absolute", top: 1300, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 2, color: "#e0a030", opacity: inE(60) }}>
        BOLOGNA — ZAPPOLINO — MONTEVEGLIO — MODENA
      </div>
      <div style={{ position: "absolute", top: 1350, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 2, color: "#e0a030", opacity: inE(70) }}>
        LESS THAN 40 KM APART — RIVALS FOR 300 YEARS
      </div>
      <div style={{ position: "absolute", top: 1500, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: 2, color: "#9fc4a0" }}>
        Map redrawn from code — no photograph of 1325 exists
      </div>
    </div>
  );
};

const Scene1: React.FC<{ local: number }> = ({ local }) => {
  // Hook: ember kayu BESAR di tepi sumur + 2 prajurit Modena
  // mengintip dari balik tembok rendah + 1 prajurit Bologna
  // membelakangi sumur. Beat word A BUCKET muncul di akhir shot.
  return (
    <AbsoluteFill>
      <ContactShadow x={560} y={560} scale={1.3} />
      <BeanHead x={560} y={560} scale={1.3} kind="bologna" pose="stand" expr="stern" local={local} lean={-2} headTilt={-6} flip spear />
      <Bucket2D x={390} y={880} w={300} swing={0} />
      <BucketShadow x={420} y={1215} w={240} />
      <ContactShadow x={30} y={830} scale={1.15} />
      <BeanHead x={30} y={830} scale={1.15} kind="modena" pose="duck" expr="laugh" local={local} lean={4} headTilt={6} spear />
      <ContactShadow x={700} y={830} scale={1.15} />
      <BeanHead x={700} y={830} scale={1.15} kind="modena" pose="duck" expr="laugh" local={local} lean={-4} headTilt={-6} flip spear />
    </AbsoluteFill>
  );
};

const Scene2: React.FC<{ local: number }> = ({ local }) => {
  // L2: dua pemimpin saling menunjuk dari kejauhan — Bologna
  // (tosca, Paus) vs Modena (jingga, Kaisar); dua prajurit di
  // belakang. Beat word A BUCKET tetap di layar.
  return (
    <AbsoluteFill>
      <ContactShadow x={20} y={650} scale={1.5} />
      <BeanHead x={20} y={650} scale={1.5} kind="bolognaLeader" pose="point" expr="angry" local={local} lean={2} headTilt={-4} />
      <ContactShadow x={520} y={650} scale={1.5} />
      <BeanHead x={520} y={650} scale={1.5} kind="modenaLeader" pose="pointL" expr="angry" local={local} lean={-2} headTilt={4} flip />
      <ContactShadow x={200} y={950} scale={0.85} />
      <BeanHead x={200} y={950} scale={0.85} kind="bologna" pose="stand" expr="stern" local={local} lean={2} spear />
      <ContactShadow x={850} y={950} scale={0.85} />
      <BeanHead x={850} y={950} scale={0.85} kind="modena" pose="stand" expr="stern" local={local} lean={-2} flip spear />
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ local: number }> = ({ local }) => {
  // L3 — LEGENDA (bukan fakta): malam, prajurit Modena mengangkat
  // ember seperti trofi; yang lain menahan tawa; prajurit Bologna
  // di kejauhan terbangun + snap kaget. Pil LEGEND SAYS... eksplisit.
  return (
    <AbsoluteFill>
      <Pill text="LEGEND SAYS..." top={210} />
      <ContactShadow x={360} y={640} scale={1.45} />
      <BeanHead x={360} y={640} scale={1.45} kind="modena" pose="raise" expr="laugh" local={local} lean={-3} headTilt={-6} />
      <Bucket2D x={700} y={520} w={220} swing={3} />
      <ContactShadow x={40} y={820} scale={1.1} />
      <BeanHead x={40} y={820} scale={1.1} kind="modena" pose="clutch" expr="laugh" local={local} lean={4} headTilt={6} />
      <ContactShadow x={740} y={950} scale={0.85} />
      <BeanHead x={740} y={950} scale={0.85} kind="bologna" pose="stand" expr="shock" local={local} lean={-3} headTilt={-8} flip spear />
    </AbsoluteFill>
  );
};

const Scene4: React.FC<{ local: number }> = ({ local }) => {
  // L4 — PENYEBAB NYATA: dua sosok berkerudung di gerbang
  // Monteveglio (dibuka dari dalam) + pasukan Modena berjalan masuk.
  // Kartu THE REAL SPARK di atas (zona aman bawah kosong).
  const walkX = local * 0.8;
  return (
    <AbsoluteFill>
      <BigCard x={230} y={260} local={local} title="THE REAL SPARK" sub="A CASTLE, NOT A BUCKET" w={620} />
      {/* pasukan masuk dari tepi (digambar DULU, supaya sosok
          berkerudung di gerbang tetap terlihat di depan mereka;
          v2: pasukan kanan menutupi hooded2 sepenuhnya) */}
      <ContactShadow x={40 + walkX} y={950} scale={0.9} />
      <BeanHead x={40 + walkX} y={950} scale={0.9} kind="modena" pose="walk" expr="stern" local={local} lean={2} spear />
      <ContactShadow x={720 - walkX} y={950} scale={0.9} />
      <BeanHead x={720 - walkX} y={950} scale={0.9} kind="modena" pose="walk" expr="stern" local={local} lean={-2} flip spear />
      {/* dua pengkhianat mengapit gerbang (badan di 422-526 dan
          558-662, gerbang tampak di antara mereka) */}
      <ContactShadow x={330} y={1000} scale={0.8} />
      <BeanHead x={330} y={1000} scale={0.8} kind="hooded" pose="stand" expr="stern" local={local} lean={2} />
      <ContactShadow x={470} y={1000} scale={0.8} />
      <BeanHead x={470} y={1000} scale={0.8} kind="hooded" pose="stand" expr="stern" local={local} lean={-2} flip />
    </AbsoluteFill>
  );
};

const Scene5: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Emilia-Romagna utama (MapFrame di Video55, bukan di sini). */}
  </AbsoluteFill>
);

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // L6: Zappolino senja — barisan Bologna (tosca, besar, berantakan)
  // goyah + snap panik; kavaleri Modena menyerang dari sayap.
  // SERIUS, tanpa overshoot. TANPA gore.
  return (
    <AbsoluteFill>
      {/* barisan Bologna cemas; satu berjongkok shock di tengah,
          satu kecil di DEPAN RENDAH di antara keduanya (ronde fix:
          sebelumnya di x=460 menutup ~60% wajah tengah; kini kepala
          ketiganya terlihat penuh, kaki tetap menapak rumput).
          Kuda kavaleri Modena di sayap kanan. */}
      <ContactShadow x={30} y={780} scale={1.25} />
      <BeanHead x={30} y={780} scale={1.25} kind="bologna" pose="stand" expr="worried" local={local} lean={6} headTilt={8} spear />
      <ContactShadow x={350} y={800} scale={1.2} />
      <BeanHead x={350} y={800} scale={1.2} kind="bologna" pose="duck" expr="shock" local={local} lean={-3} headTilt={-6} spear />
      <ContactShadow x={190} y={1060} scale={0.7} />
      <BeanHead x={190} y={1060} scale={0.7} kind="bologna" pose="stand" expr="worried" local={local} lean={2} headTilt={-4} spear />
      <Horse2D x={680} y={900} w={360} flip local={local} />
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // L7: pasukan Bologna LARI ke gerbang kota (walk/run cycle jelas,
  // kaki kanan-kiri bergantian, menapak); prajurit Modena mengejar.
  // SERIUS, tanpa overshoot. Semua kaki menapak tanah.
  const runX = local * 1.2;
  const chaseX = local * 0.8;
  return (
    <AbsoluteFill>
      {/* burung di langit atas (ronde fix: langit kosong ~35%) */}
      <Bird2D x={150 + local * 0.8} y={200} s={1.0} />
      <Bird2D x={850 - local * 0.6} y={240} s={0.8} />
      <Bird2D x={430 + local * 0.4} y={130} s={0.7} />
      <ContactShadow x={80 + runX} y={780} scale={1.25} />
      <BeanHead x={80 + runX} y={780} scale={1.25} kind="bologna" pose="walk" expr="worried" local={local} lean={6} headTilt={6} spear />
      <ContactShadow x={420 + runX} y={740} scale={1.3} />
      <BeanHead x={420 + runX} y={740} scale={1.3} kind="bologna" pose="walk" expr="shock" local={local} lean={5} headTilt={-4} spear />
      <ContactShadow x={640 + chaseX} y={820} scale={1.15} />
      <BeanHead x={640 + chaseX} y={820} scale={1.15} kind="modena" pose="walk" expr="angry" local={local} lean={4} headTilt={-6} flip spear />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // L8 — EMBER DIRAMPAS SESUDAH MENANG (trofi, bukan penyebab):
  // prajurit Modena mengangkat ember tinggi-tinggi di luar Porta
  // San Felice; pasukan bersorak; gerbang Bologna TERTUTUP di latar
  // (3D), tidak ada yang bertarung.
  return (
    <AbsoluteFill>
      <ContactShadow x={360} y={640} scale={1.45} />
      <BeanHead x={360} y={640} scale={1.45} kind="modena" pose="raise" expr="laugh" local={local} lean={-3} headTilt={-6} />
      <Bucket2D x={700} y={520} w={220} swing={-3} />
      <ContactShadow x={60} y={850} scale={1.1} />
      <BeanHead x={60} y={850} scale={1.1} kind="modena" pose="raise" expr="laugh" local={local} lean={4} headTilt={6} spear />
      <ContactShadow x={760} y={850} scale={1.1} />
      <BeanHead x={760} y={850} scale={1.1} kind="modena" pose="raise" expr="laugh" local={local} lean={-4} headTilt={-6} flip spear />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = ({ local }) => {
  // L9: meja perundingan — utusan Bologna (tosca) menunjuk ke ember,
  // tangan terulur; utusan Modena (jingga) menyeringai, ember kecil
  // tetap di sisinya — TIDAK diserahkan. Label JANUARY 1326.
  return (
    <AbsoluteFill>
      <ContactShadow x={120} y={700} scale={1.35} />
      <BeanHead x={120} y={700} scale={1.35} kind="bolognaLeader" pose="point" expr="worried" local={local} lean={4} headTilt={-4} />
      <ContactShadow x={560} y={700} scale={1.35} />
      <BeanHead x={560} y={700} scale={1.35} kind="modenaLeader" pose="stand" expr="laugh" local={local} lean={-4} headTilt={4} flip />
      <Table2D x={290} y={1150} w={500} />
      <Bucket2D x={480} y={1000} w={170} swing={0} />
      <BucketShadow x={500} y={1148} w={130} />
    </AbsoluteFill>
  );
};

const Scene10: React.FC<{ local: number }> = ({ local }) => {
  // L10a: menara Ghirlandina menjulang (3D); burung beterbangan;
  // lonceng bergoyang (3D). Beat NEVER RETURNED muncul saat kamera
  // sampai puncak. Tidak ada karakter di shot ini — menara yang bicara.
  const b1x = 150 + local * 0.8;
  const b2x = 850 - local * 0.6;
  return (
    <AbsoluteFill>
      <Bird2D x={b1x} y={480} s={1.0} />
      <Bird2D x={b2x} y={380} s={0.8} />
      <Bird2D x={400 + local * 0.4} y={300} s={0.7} />
    </AbsoluteFill>
  );
};

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // L10b: FRAME FOTO PD panel menara + caption jujur (asli di Town
  // Hall, yang di menara replika). Tidak ada karakter — foto yang bicara.
  return (
    <AbsoluteFill>
      <PhotoFrame local={local} />
      <div style={{ position: "absolute", top: 1090, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 24, letterSpacing: 1, color: "#ffd9a0", textShadow: OUTLINE, zIndex: 6 }}>
        THE ORIGINAL IS IN THE TOWN HALL — THE BUCKET HERE IS A REPLICA
      </div>
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => {
  // L10c: twist akhir — ember kayu tergantung rantai di dalam menara
  // (replika), cahaya hangat museum, debu emas. Ember yang sama
  // seperti S01 — lingkaran visual tertutup.
  return (
    <AbsoluteFill>
      <ClosingText local={local} />
      <div style={{ position: "absolute", left: 536, top: 700, width: 8, height: 120, backgroundColor: "#2a2a26", zIndex: 5 }} />
      <Bucket2D x={290} y={820} w={500} swing={1} />
      <BucketShadow x={390} y={1375} w={300} />
    </AbsoluteFill>
  );
};
const SCENES: React.FC<{ local: number }>[] = [
  Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9, Scene10, Scene11, Scene12,
];

/** Span adegan = SHOTS di story.ts (timing MOTION.md + VO final).
 *  scene index 0-based; story.ts scene 1-based. */
const SCENE_SPANS: [number, number][] = SHOTS.map((s) => [s.startFrame, s.endFrame] as [number, number]);

const sceneFromFrame = (frame: number): number => {
  const s = shotAt(frame);
  return s.scene - 1;
};

/** Label tahun + tempat per adegan (BEAT_LABELS di story.ts). */
const BEAT_LABEL_TEXT: Record<number, string> = Object.fromEntries(BEAT_LABELS.map((b) => [b.scene - 1, b.text]));

/** SATU kata kunci BESAR per beat (aturan @tauugaksih): scene ->
 *  kata, local awal tampil, durasi (frame). S5 peta (judul + legenda
 *  di dalam MapFrame); S4 kartu THE REAL SPARK di dalam Scene4;
 *  S9 jeda sunyi (tanpa beat word); S12 teks penutup (ClosingText). */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number; left?: number; width?: number }> = {
  0: { word: "A BUCKET", at: 130, dur: 110, fontSize: 110, top: 380 },
  1: { word: "A BUCKET", at: 0, dur: 142, fontSize: 110, top: 380 },
  2: { word: "A BUCKET", at: 0, dur: 164, fontSize: 110, top: 380 },
  5: { word: "2,000 DEAD", at: 100, dur: 96, fontSize: 100, top: 380 },
  6: { word: "2,000 DEAD", at: 0, dur: 142, fontSize: 100, top: 300 },
  9: { word: "NEVER RETURNED", at: 80, dur: 45, fontSize: 88, top: 380 },
  10: { word: "NEVER RETURNED", at: 0, dur: 100, fontSize: 56, top: 120 },
  11: { word: "NEVER RETURNED", at: 0, dur: 80, fontSize: 84, top: 200 },
};

export const Video55: React.FC = () => {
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
  // ADEGAN JALAN KAKI (S4, S7): panX = 0, kamera JANGAN drift
  // kiri-kanan. S6 halus, tanpa shake (smootherstep).
  const smootherstep = (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * x * (x * (x * 6 - 15) + 10);
  };
  // CAMS[scene] = {z0, z1, x0, x1, y0, y1}: zoom + pan awal->akhir.
  // Maksud tiap gerakan:
  // S1 hook: punch ke ember + prajurit lalu naik pelan.
  // S2: dolly ke dua pemimpin, pan kanan kecil.
  // S3: naik mengikuti ember diangkat (tanpa pan).
  // S4: dolly ke gerbang Monteveglio, TANPA pan lateral (adegan jalan).
  // S5 peta: dolly sangat pelan ke peta (tanpa pan).
  // S6: dolly ke barisan, TANPA pan lateral (kuda berlari).
  // S7: dolly mundur, TANPA pan lateral (adegan lari).
  // S8: naik mengikuti ember diangkat (tanpa pan).
  // S9: dolly ke ember di meja (tanpa pan).
  // S10: naik sepanjang menara (tanpa pan).
  // S11: push-in pelan ke foto (tanpa pan).
  // S12: orbit kecil mengelilingi ember (tanpa pan lateral).
  const CAMS: { z0: number; z1: number; x0: number; x1: number; y0: number; y1: number }[] = [
    { z0: 1, z1: 1.185, x0: 0, x1: 0, y0: 0, y1: -12 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.05, x0: 0, x1: 0, y0: 0, y1: 0 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
  ];
  const SCENE_LEN = [241, 143, 165, 165, 132, 197, 143, 186, 132, 126, 101, 81];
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
  // S4 + S7 adegan jalan/lari: lateral NOL + vertikal NOL, hanya
  // dolly. Zoom/pan CSS di bawah TIDAK diubah — framing + karakter
  // + peta tetap.
  const walkScene = scene === 3 || scene === 6;
  const drift = {
    x: walkScene ? 0 : -Math.sign(cam.x1 - cam.x0) * 0.35 * t,
    y: walkScene ? 0 : -((cam.y1 - cam.y0) / 12) * 0.12 * t,
    z: -0.5 * t,
  };

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bw = BEAT_WORDS[scene];
  // S5 seluruhnya peta Emilia-Romagna (judul + legenda di dalam MapFrame).
  const showBeatWord = !!bw && !showMap && local >= bw.at && local < bw.at + bw.dur;

  const Current = SCENES[scene];
  const bg = scene === 2 ? "#1a2a4a" : scene === 5 ? "#4a5a9a" : scene === 6 ? "#1f3a4a" : scene === 10 ? "#3a2a1a" : scene === 11 ? "#2a1a10" : "#6a7a3a";
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, transformOrigin: "50% 55%" }}>
        <World3D scene={scene} local={local} drift={drift} />
        {scene === 5 && <SunsetGlow />}
        {scene === 6 && <ColdMist />}
        {(scene === 10 || scene === 11) && <WarmGlow />}
        {!showMap && <Current local={local} />}
        {showMap && <MapFrame local={frame - MAP_A} />}
      </div>
      {showLabel && label && <DateLabel text={label} />}
      {showBeatWord && bw && <BeatWord word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} left={bw.left} width={bw.width} />}
      {phrase && <KaraokeText phrase={phrase.phrase} />}
    </AbsoluteFill>
  );
};
