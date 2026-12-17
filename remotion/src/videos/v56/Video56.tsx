// "Video56": Nika Riot (532), History Rush #30.
// "The Empress Would Not Run."
// 12 adegan (timing FINAL WhisperX di story.ts — mix md5
// 04f523ef19a78107e0b698d4c9020346, 60,000 dtk), 3 beat, 2 lokasi
// (Hippodrome + Konstantinopel / Hagia Sophia baru).
// 532: Konstantinopel tergila-gila balapan kereta; dua faksi
// pendukung — Blues dan Greens — menguasai tribun; 10 Jan dua pria
// selamat dari tiang gantungan dan kaisar menolak mengampuni; 13 Jan
// balapan ke-22 kedua kubu meneriakkan "Nika" bersama; kota terbakar
// (hampir setengah, termasuk Hagia Sophia); Justinian memecat tiga
// menteri, massa menobatkan Hypatius; Justinian menyiapkan kapal,
// Theodora menolak lari (PARAFRASE — JANGAN jadikan kutipan
// "Royalty is a fine burial shroud" di teks layar/caption); Narses
// menyuap Blues dengan emas; Belisarius + Mundus menjebak massa di
// Hippodrome; About 30,000 tewas; Justinian memerintah 33 tahun
// lagi dan membangun ulang Hagia Sophia — gereja yang dibakar masih
// berdiri. Fakta terverifikasi di RESEARCH-BRIEF.md.
// KARAKTER: blue (pendukung Blues, tunik #1F4E9C + ikat kepala
// biru), green (pendukung Greens, tunik #1E7A46 + ikat kepala
// hijau), justinian (kaisar, ungu #6B2D8F + mahkota emas),
// theodora (permaisuri, ungu + mahkota + kerudung), hypatius
// (pria tua berjanggut putih, jubah ungu + rantai emas), narses
// (kasim, jubah gelap + selempang emas), soldier (prajurit
// kekaisaran, helm kettle baja + tombak), monk (biarawan, jubah
// cokelat + tudung), charioteer (kusir Blues, tunik biru + topi
// kulit).
// NADA: SERIUS dengan hormat — ini pembantaian ~30.000 orang, bukan
// bahan tertawaan (S10 serius, TANPA overshoot, TANPA tawa).
// GERAK: WRY BRISK (MOTION.md — ease-out-expo, masuk 200-350 ms,
// overshoot 5-10% hanya untuk kata beat/angka, TANPA overshoot di
// S6/S10).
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
// tertutup dan kepala/prop tidak terpotong. ADEGAN JALAN KAKI (S6
// lari, S9 keluar arena, S10 pasukan maju): panX = 0, kamera JANGAN
// drift kiri-kanan.
// ATURAN KAKI (#28, WAJIB): kaki SEMUA karakter HARUS menapak
// tanah/lantai di SETIAP shot — tidak ada kaki melayang, tidak ada
// kaki di atas tiang/tembok/prop. Prop foreground 2D (dinding rendah,
// semak) hanya di tepi bawah frame, JAUH dari x kaki karakter.
// Motif yang diulang: OBELISK HIPPODROME (S1 saat balapan -> S6 di
// tengah api -> S11 foto obelisk yang sama masih berdiri -> S12 di
// depan Hagia Sophia baru), makin besar tiap muncul. Bentuk obelisk
// dari anatomy/chariot-obelisk.html: plinth 2 tangga + alas marmer
// relief + shaft meruncing + 3 pita hieroglif + pyramidion.
// Palet komplementer KONSISTEN: BIRU Blues #1F4E9C lawan HIJAU
// Greens #1E7A46, aksen UNGU kekaisaran #6B2D8F. Siang cerah ramai
// (balapan) -> merah-oranye api (kebakaran) -> gelap dingin (jebakan
// di arena) -> cahaya emas hangat (Hagia Sophia baru). VISUAL: TIDAK
// ADA Parapet / pita gelap di dasar frame; foreground organik;
// TIDAK ADA kotak hitam / bidang gelap polos di frame mana pun.
// FOTO PD (S11): dua obelisk Hippodrome, foto Guillaume Berggren
// abad ke-19, CC0, 1024x812, md5 685bed32c5674ec8f08483d3213e37f8.
// File public/hippodrome-obelisks-berggren-cc0.jpg, dimuat via
// staticFile seperti v55. Caption jujur: "THE OBELISKS OF THE
// HIPPODROME — STILL STANDING TODAY, ISTANBUL" + "PHOTOGRAPHED IN
// THE 1800s. THESE OBELISKS STOOD ON THE TRACK IN 532."
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3).
// TOTAL_FRAMES = 1800. world3d.tsx v56 — file ini HANYA memakai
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
const BLUE = "#1f4e9c"; // Blues
const GREEN = "#1e7a46"; // Greens
const PURPLE = "#6b2d8f"; // ungu kekaisaran
// Easing WRY BRISK (MOTION.md): ease-out-expo, masuk 200-350 ms,
// overshoot 5-10% hanya untuk kata beat/angka.
const ENERGETIC = Easing.out(Easing.exp);

/* ------------------------------------------------------------------ */
/* Character: BEAN-HEAD (basis v55/Video55.tsx + v01/toon.ts).         */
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

type CharKind = "blue" | "green" | "justinian" | "theodora" | "hypatius" | "narses" | "soldier" | "monk" | "charioteer" | "mary" | "courtier";
type CharPose = "stand" | "surrender" | "walk" | "point" | "pointL" | "cross" | "carry" | "raise" | "duck" | "sit" | "clutch" | "spearUp" | "spread";
type Expr = "stern" | "angry" | "laugh" | "worried" | "shock" | "smile";

const starPath = (cx: number, cy: number, ro = 16, ri = 6.5): string =>
  `M ${cx} ${cy - ro} L ${cx + ri * 0.7} ${cy - ri * 0.7} L ${cx + ro} ${cy} ` +
  `L ${cx + ri * 0.7} ${cy + ri * 0.7} L ${cx} ${cy + ro} L ${cx - ri * 0.7} ${cy + ri * 0.7} ` +
  `L ${cx - ro} ${cy} L ${cx - ri * 0.7} ${cy - ri * 0.7} Z`;

/** Helm kettle baja (prajurit kekaisaran). */
const kettleHelm = (fill: string) => (
  <>
    <path d="M112,76 C110,32 142,14 180,14 C218,14 250,32 248,76 C232,58 208,50 180,50 C152,50 128,58 112,76 Z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={180} cy={76} rx={96} ry={9} fill={fill} stroke={INK} strokeWidth={4} />
    <path d="M180,16 L180,50" stroke={INK} strokeWidth={3} />
    <circle cx={180} cy={32} r={6} fill={BRASS} stroke={INK} strokeWidth={2} />
  </>
);

/** Mahkota emas kaisar/permaisuri: ban emas + 3 duri + permata merah. */
const crown = () => (
  <>
    <path d="M118,62 Q180,44 242,62" fill="none" stroke={BRASS} strokeWidth={7} strokeLinecap="round" />
    <path d="M140,56 L148,28 L162,52 Z" fill={BRASS} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M168,50 L180,20 L192,50 Z" fill={BRASS} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M198,52 L212,28 L220,56 Z" fill={BRASS} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
    <circle cx={180} cy={52} r={6} fill="#a81e2a" stroke={INK} strokeWidth={2} />
    <circle cx={148} cy={58} r={4.5} fill="#a81e2a" stroke={INK} strokeWidth={2} />
    <circle cx={212} cy={58} r={4.5} fill="#a81e2a" stroke={INK} strokeWidth={2} />
  </>
);

/** Circlet emas kecil (Hypatius yang dinobatkan). */
const circlet = () => (
  <>
    <path d="M118,62 Q180,44 242,62" fill="none" stroke={BRASS} strokeWidth={7} strokeLinecap="round" />
    <circle cx={180} cy={50} r={7} fill={BRASS} stroke={INK} strokeWidth={2} />
    <circle cx={150} cy={56} r={5} fill="#a81e2a" stroke={INK} strokeWidth={2} />
    <circle cx={210} cy={56} r={5} fill="#a81e2a" stroke={INK} strokeWidth={2} />
  </>
);

/** Rambut gelap bowl-cut (pendukung faksi + kusir). Tepi pelipis dibulatkan
    (ujung sisi di y=86, bukan titik tajam di y=96) supaya garis rambut
    rata dan bersih. */
const hairDark = () => (
  <path d="M106,86 C100,28 136,6 180,6 C224,6 260,28 254,86 C246,56 216,44 180,44 C144,44 114,56 106,86 Z" fill="#2a1a12" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
);

/** Rambut putih tipis (Hypatius tua, di bawah circlet). */
const hairWhite = () => (
  <path d="M106,86 C100,28 136,6 180,6 C224,6 260,28 254,86 C246,56 216,44 180,44 C144,44 114,56 106,86 Z" fill="#e8e2d4" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
);

/** Ikat kepala faksi (Blues biru / Greens hijau) di atas rambut.
    Pita bersih tanpa ekor segitiga: ekor lama menjulur keluar dari
    kepala seperti panah/bendera kecil dan tampak tidak rapih. */
const headband = (color: string) => (
  <path d="M108,72 Q180,52 252,72" fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" />
);

/** Topi kulit kusir. */
const leatherCap = () => (
  <path d="M112,76 C110,32 142,14 180,14 C218,14 250,32 248,76 C232,58 208,50 180,50 C152,50 128,58 112,76 Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
);

/** Topi gelap Narses / penasihat: kopiah kubah rapi menutupi ubun-ubun.
    Bentuk lama hanya sabit tipis di dahi yang terbaca seperti garis
    rambut nyasar di kepala botak. */
const darkCap = () => (
  <path d="M104,80 C100,30 136,8 180,8 C224,8 260,30 256,80 C246,58 216,46 180,46 C144,46 114,58 104,80 Z" fill="#3a2a2a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
);

/** Tudung (biarawan cokelat). */
const hood = (fill: string) => (
  <>
    <path d="M104,96 C100,30 136,6 180,6 C224,6 260,30 256,96 C244,60 216,46 180,46 C144,46 116,60 104,96 Z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M104,96 C116,60 144,46 180,46 C216,46 244,60 256,96 L240,110 C228,76 206,62 180,62 C154,62 132,76 120,110 Z" fill="#000000" opacity={0.35} />
  </>
);

/** Kerudung ungu Theodora (di atas rambut, di bawah mahkota).
    Tepi pelipis dibulatkan seperti rambut, bukan titik tajam. */
const veil = () => (
  <path d="M102,94 C96,30 136,4 180,4 C224,4 264,30 258,94 C250,58 218,40 180,40 C142,40 110,58 102,94 Z" fill={PURPLE} stroke={INK} strokeWidth={3} strokeLinejoin="round" opacity={0.55} />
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
  kind = "blue",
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

  const skinFill = kind === "monk" ? SKIN : SKIN;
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
    clutch: { d: "M115,228 Q108,282 158,308", hand: [158, 308] },
    spearUp: { d: "M115,228 Q101,282 107,336", hand: [107, 336] },
    spread: { d: "M115,228 Q62,252 34,282", hand: [34, 282] },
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
    spread: { d: "M245,228 Q298,252 326,282", hand: [326, 282] },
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
    kind === "blue"
      ? BLUE
      : kind === "green"
        ? GREEN
        : kind === "justinian"
          ? PURPLE
          : kind === "theodora"
            ? PURPLE
            : kind === "hypatius"
              ? PURPLE
              : kind === "narses"
                ? "#3a2a2a"
                : kind === "mary"
                  ? "#7a4a6a"
                  : kind === "courtier"
                    ? "#3a4a5a"
                    : kind === "soldier"
                  ? "#5a2a4a"
                  : kind === "monk"
                    ? "#7a5a3a"
                    : BLUE;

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
        {(kind === "blue" || kind === "green") && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            {/* syal faksi di leher */}
            <path d="M140,212 Q180,232 220,212 L220,228 Q180,248 140,228 Z" fill={kind === "blue" ? "#2f6fb8" : "#2fae6a"} stroke={INK} strokeWidth={3} />
            <path d="M150,232 Q180,252 210,232" fill="none" stroke={kind === "blue" ? "#2f6fb8" : "#2fae6a"} strokeWidth={10} strokeLinecap="round" />
          </>
        )}
        {/* JUSTINIAN: trim emas + medali + jubah ungu */}
        {kind === "justinian" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <ellipse cx={122} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={238} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={272} r={12} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d={starPath(180, 272, 7, 3)} fill="#a81e2a" />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            {/* jubah ungu di bahu kiri */}
            <path d="M115,210 Q100,300 108,380 L130,380 Q122,300 132,220 Z" fill="#4a1a6a" stroke={INK} strokeWidth={3} opacity={0.9} />
          </>
        )}
        {/* THEODORA: kalung mutiara + trim emas */}
        {kind === "theodora" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={150} cy={240} r={5} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
            <circle cx={180} cy={248} r={5} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
            <circle cx={210} cy={240} r={5} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
            <circle cx={180} cy={280} r={9} fill="#a81e2a" stroke={BRASS} strokeWidth={3} />
            <ellipse cx={122} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={238} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* MARY (istri Hypatius): gaun plum + kalung, tanpa mahkota */}
        {kind === "mary" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={150} cy={240} r={5} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
            <circle cx={180} cy={248} r={5} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
            <circle cx={210} cy={240} r={5} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
          </>
        )}
        {/* COURTIER (penasihat istana): jubah biru-abu + kancing */}
        {kind === "courtier" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* HYPATIUS: rantai emas + jubah tua */}
        {kind === "hypatius" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M140,210 Q180,260 220,210" fill="none" stroke={BRASS} strokeWidth={6} strokeLinecap="round" />
            <circle cx={180} cy={252} r={9} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={252} r={4} fill="#a81e2a" stroke={INK} strokeWidth={1.5} />
            <line x1={180} y1={270} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
          </>
        )}
        {/* NARSES: selempang emas + kantong di pinggang */}
        {kind === "narses" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#3a2a18" stroke={INK} strokeWidth={3} />
            <path d="M140,232 Q180,252 220,232" fill="none" stroke={BRASS} strokeWidth={10} strokeLinecap="round" />
            <rect x={196} y={300} width={34} height={14} rx={6} fill="#e8dcc8" stroke={INK} strokeWidth={2.5} transform="rotate(20 213 307)" />
            <circle cx={180} cy={272} r={7} fill={BRASS} stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* SOLDIER: sabuk + pelindung dada */}
        {kind === "soldier" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#8a8a86" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* MONK: jubah polos + tali pinggang */}
        {kind === "monk" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#3a2a18" stroke={INK} strokeWidth={3} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={360} r={5} fill="#c9b896" stroke={INK} strokeWidth={2} />
          </>
        )}
        {/* CHARIOTEER: sabuk kulit + tali kendali di pinggang */}
        {kind === "charioteer" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M140,212 Q180,232 220,212 L220,228 Q180,248 140,228 Z" fill="#2f6fb8" stroke={INK} strokeWidth={3} />
            <path d="M138,212 L222,352" stroke="#3a2a18" strokeWidth={10} strokeLinecap="round" />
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
        {/* rim light kepala: garis cahaya hangat di tepi kanan kepala.
            Jalur lama menyimpang ke dalam pipi di bagian bawah (y 150-184,
            sampai 14 px di dalam garis kepala) sehingga terbaca seperti
            sehelai rambut / tali nyasar di pipi. Jalur baru menempel di
            tepi kepala dan berakhir di y=168. */}
        <path d="M264,62 C278,100 277,138 267,168" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        <path d="M262,60 C276,98 277,136 266,166" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={0.55} />

        {/* penutup kepala per kind (Konstantinopel 532) */}
        {kind === "blue" && (<>{hairDark()}{headband(BLUE)}</>)}
        {kind === "green" && (<>{hairDark()}{headband(GREEN)}</>)}
        {kind === "justinian" && (<>{hairDark()}{crown()}</>)}
        {kind === "theodora" && (<>{hairDark()}{veil()}{crown()}</>)}
        {kind === "hypatius" && (<>{hairWhite()}{circlet()}</>)}
        {kind === "narses" && darkCap()}
        {kind === "soldier" && kettleHelm("#8a8a86")}
        {kind === "monk" && hood("#6a4a2a")}
        {kind === "charioteer" && (<>{hairDark()}{leatherCap()}</>)}
        {kind === "mary" && hairDark()}
        {kind === "courtier" && darkCap()}
        {/* wajah — monk: mata + mulut sesuai ekspresi (fix #30:
            mulut biarawan sempat polos tanpa mulut di S3) */}
        {kind === "monk" ? (
          <>
            <ellipse cx={EX} cy={EY} rx={8} ry={10} fill={INK} />
            <ellipse cx={EX2} cy={EY} rx={8} ry={10} fill={INK} />
            <ellipse cx={EX} cy={EY - 3} rx={3} ry={4} fill="#fff" opacity={0.85} />
            <ellipse cx={EX2} cy={EY - 3} rx={3} ry={4} fill="#fff" opacity={0.85} />
            {mouth()}
          </>
        ) : (
          <>
            {brows()}
            {eyes()}
            {mouth()}
          </>
        )}
        {/* HYPATIUS: janggut putih di bawah mulut (bentuk tetap) */}
        {kind === "hypatius" && (
          <path d="M148,156 Q180,208 212,156 L204,188 Q180,204 156,188 Z" fill="#e8e2d4" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        )}
        {sweat && kind !== "monk" && (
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
            samping kepala (bug still v1-v2 v54). */}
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

/** Satu kuda quadriga (dari anatomy/chariot-obelisk.html + pola
 *  Horse2D v55): leher + kepala memanjang jelas, surai, telinga,
 *  4 kaki gallop + kuku, pelana warna faksi. `phase` menggeser
 *  langkah supaya 4 kuda tidak serentak. */
const HorseShape: React.FC<{ x: number; y: number; w?: number; body?: string; dark?: string; local?: number; phase?: number }> = ({ x, y, w = 420, body = "#7a5230", dark = "#3a2a1a", local = 0, phase = 0 }) => {
  const stepT = ((local + phase) % 12) / 12;
  const liftPhase = Math.sin(stepT * Math.PI);
  const frontLift = 22 * liftPhase;
  const backLift = 20 * Math.sin((stepT + 0.5) * Math.PI);
  const bob = -Math.abs(Math.sin((local + phase) * 0.26)) * 6;
  const h = w * (340 / 460);
  return (
    <div style={{ position: "absolute", left: x, top: y + bob, width: w, height: h, zIndex: 6 }}>
      <svg width={w} height={h} viewBox="0 -40 460 340" style={{ display: "block" }}>
        <path d="M72,128 Q28,140 18,190 Q14,214 30,212 Q40,196 44,170 Q52,146 72,138 Z" fill={dark} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <line x1={118} y1={182} x2={82 - backLift * 0.4} y2={272 - backLift * 0.3} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={118} y1={182} x2={82 - backLift * 0.4} y2={272 - backLift * 0.3} stroke="#6a4a2a" strokeWidth={12} strokeLinecap="round" />
        <line x1={158} y1={186} x2={150} y2={272} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={158} y1={186} x2={150} y2={272} stroke="#6a4a2a" strokeWidth={12} strokeLinecap="round" />
        <line x1={298} y1={186} x2={292} y2={272} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={298} y1={186} x2={292} y2={272} stroke="#6a4a2a" strokeWidth={12} strokeLinecap="round" />
        <line x1={332} y1={182} x2={382 + frontLift * 0.4} y2={252 - frontLift} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={332} y1={182} x2={382 + frontLift * 0.4} y2={252 - frontLift} stroke="#6a4a2a" strokeWidth={12} strokeLinecap="round" />
        <rect x={72 - backLift * 0.4} y={262 - backLift * 0.3} width={20} height={12} rx={4} fill="#2a2018" stroke={INK} strokeWidth={2} />
        <rect x={140} y={262} width={20} height={12} rx={4} fill="#2a2018" stroke={INK} strokeWidth={2} />
        <rect x={282} y={262} width={20} height={12} rx={4} fill="#2a2018" stroke={INK} strokeWidth={2} />
        <rect x={372 + frontLift * 0.4} y={242 - frontLift} width={20} height={12} rx={4} fill="#2a2018" stroke={INK} strokeWidth={2} />
        <path d="M70,132 C70,96 128,76 200,76 C272,76 328,96 336,130 C342,162 312,190 232,192 C152,194 70,172 70,132 Z" fill={body} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M96,102 C160,82 260,82 318,106" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
        <path d="M296,116 C318,82 344,58 372,48 C392,40 410,48 408,68 C406,90 388,108 362,116 C340,122 312,124 296,116 Z" fill={body} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M306,104 C326,74 348,56 372,46 L380,56 C358,68 336,88 318,112 Z" fill={dark} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M372,48 L388,28 L396,50 Z" fill={body} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M396,58 C414,52 432,58 436,72 C440,86 428,98 410,98 C392,98 382,84 384,70 C385,64 390,60 396,58 Z" fill={body} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M424,72 L440,78 L436,92 L420,90 Z" fill="#8a6238" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <ellipse cx={434} cy={84} rx={4} ry={3} fill="#2a2018" />
        <ellipse cx={400} cy={66} rx={6} ry={8} fill={INK} />
        <path d="M168,80 C206,70 248,72 280,86 C272,112 240,124 200,122 C168,120 156,98 168,80 Z" fill={BLUE} stroke={INK} strokeWidth={3} />
      </svg>
    </div>
  );
};

/** Kereta quadriga 2D (motif S1 + S4, dari anatomy/chariot-obelisk.html):
 *  4 kuda (near pair penuh + far pair di belakang, fase langkah
 *  berbeda) + kereta 2 roda 8-spoke + pole + yoke + reins. Kusir
 *  (BeanHead charioteer) dipasang terpisah di Scene supaya kakinya
 *  menapak lantai kereta. `local` = 0 saat kereta berhenti (S4). */
const Chariot2D: React.FC<{ x: number; y: number; w?: number; local?: number }> = ({ x, y, w = 860, local = 0 }) => {
  const h = w * 0.48;
  const wheelR = w * 0.085;
  const spin = local * 0.35;
  const spokes = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4 + spin);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, zIndex: 6 }}>
      {/* far pair: lebih kecil + lebih gelap, di belakang near pair */}
      <HorseShape x={w * 0.42} y={w * 0.06} w={w * 0.44} body="#5a3a22" dark="#2a1a10" local={local} phase={3} />
      <HorseShape x={w * 0.48} y={w * 0.08} w={w * 0.44} body="#6a4526" dark="#33241a" local={local} phase={9} />
      {/* near pair: penuh, fase berbeda */}
      <HorseShape x={w * 0.38} y={w * 0.11} w={w * 0.5} body="#7a5230" dark="#3a2a1a" local={local} phase={0} />
      <HorseShape x={w * 0.46} y={w * 0.14} w={w * 0.5} body="#8a6238" dark="#3a2a1a" local={local} phase={6} />
      {/* pole + yoke dari kereta ke kuda */}
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: 0, top: 0, display: "block" }}>
        <line x1={w * 0.22} y1={h * 0.62} x2={w * 0.42} y2={h * 0.5} stroke="#6a4a2a" strokeWidth={10} strokeLinecap="round" />
        <line x1={w * 0.22} y1={h * 0.62} x2={w * 0.42} y2={h * 0.5} stroke={INK} strokeWidth={2} strokeDasharray="6 4" />
        {/* SATU tali kendali: dari tepi kereta (di bawah kepala kusir) ke mulut kuda.
            Dulu 3 garis dari y h*0.30 — menembus wajah kusir. */}
        <line x1={w * 0.28} y1={h * 0.5} x2={w * 0.62} y2={h * 0.32} stroke="#3a2a18" strokeWidth={3.5} />
      </svg>
      {/* kereta: bak kayu + roda besar 8-spoke */}
      <div style={{ position: "absolute", left: w * 0.06, top: h * 0.42, width: w * 0.22, height: h * 0.42, zIndex: 7 }}>
        <svg width={w * 0.22} height={h * 0.42} viewBox="0 0 200 180" style={{ display: "block" }}>
          <path d="M10,30 L190,30 L170,160 L30,160 Z" fill="#8a6238" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M10,30 L190,30 L185,60 L15,60 Z" fill={BLUE} stroke={INK} strokeWidth={4} />
          <circle cx={100} cy={95} r={16} fill={BRASS} stroke={INK} strokeWidth={3} />
          <path d="M100,95 m-8,0 a8,8 0 1,0 16,0 a8,8 0 1,0 -16,0" fill="#a81e2a" />
          <line x1={30} y1={160} x2={170} y2={160} stroke={INK} strokeWidth={4} />
        </svg>
      </div>
      {/* roda dekat (besar, berputar mengikuti stride) */}
      <div style={{ position: "absolute", left: w * 0.1, top: h * 0.55, width: wheelR * 2, height: wheelR * 2, zIndex: 8 }}>
        <svg width={wheelR * 2} height={wheelR * 2} viewBox="0 0 200 200" style={{ display: "block" }}>
          <circle cx={100} cy={100} r={92} fill="none" stroke={INK} strokeWidth={10} />
          <circle cx={100} cy={100} r={82} fill="none" stroke="#6a4a2a" strokeWidth={12} />
          {spokes.map((a, i) => (
            <line key={i} x1={100} y1={100} x2={100 + 80 * Math.cos(a)} y2={100 + 80 * Math.sin(a)} stroke="#6a4a2a" strokeWidth={10} strokeLinecap="round" />
          ))}
          <circle cx={100} cy={100} r={18} fill={BRASS} stroke={INK} strokeWidth={4} />
        </svg>
      </div>
      {/* roda jauh (lebih kecil, di belakang) */}
      <div style={{ position: "absolute", left: w * 0.16, top: h * 0.5, width: wheelR * 1.6, height: wheelR * 1.6, zIndex: 5, opacity: 0.85 }}>
        <svg width={wheelR * 1.6} height={wheelR * 1.6} viewBox="0 0 200 200" style={{ display: "block" }}>
          <circle cx={100} cy={100} r={92} fill="none" stroke={INK} strokeWidth={10} />
          <circle cx={100} cy={100} r={82} fill="none" stroke="#5a3a22" strokeWidth={12} />
          {spokes.map((a, i) => (
            <line key={i} x1={100} y1={100} x2={100 + 80 * Math.cos(a + 0.4)} y2={100 + 80 * Math.sin(a + 0.4)} stroke="#5a3a22" strokeWidth={10} strokeLinecap="round" />
          ))}
          <circle cx={100} cy={100} r={18} fill={BRASS} stroke={INK} strokeWidth={4} />
        </svg>
      </div>
    </div>
  );
};

/** Kantong emas Narses (S9): karung uang terikat + koin tumpah.
 *  FIX #30: desain lama terbaca seperti wajah burung hantu (dua
 *  koin sejajar + titik merah = mata, koin ketiga = paruh). Desain
 *  baru: koin bertingkat dari mulut karung (tinggi berbeda-beda,
 *  tanpa titik tengah), leher karung diikat simpul + tali, satu
 *  koin tumpah di dasar. */
const GoldBag2D: React.FC<{ x: number; y: number; w?: number; tilt?: number }> = ({ x, y, w = 150, tilt = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 1.1, zIndex: 7, transform: `rotate(${tilt}deg)` }}>
    <svg width={w} height={w * 1.1} viewBox="0 0 150 165" style={{ display: "block" }}>
      {/* koin tumpah dari mulut karung — bertingkat, bukan sejajar */}
      <circle cx={48} cy={24} r={12} fill="#ffd94a" stroke={INK} strokeWidth={3} />
      <circle cx={48} cy={24} r={6} fill="none" stroke="#b8860b" strokeWidth={2} />
      <circle cx={80} cy={14} r={11} fill="#ffd94a" stroke={INK} strokeWidth={3} />
      <circle cx={80} cy={14} r={5.5} fill="none" stroke="#b8860b" strokeWidth={2} />
      <circle cx={108} cy={28} r={11} fill="#ffd94a" stroke={INK} strokeWidth={3} />
      <circle cx={108} cy={28} r={5.5} fill="none" stroke="#b8860b" strokeWidth={2} />
      {/* badan karung */}
      <path d="M42,44 Q75,28 108,44 L118,78 Q124,118 75,144 Q26,118 32,78 Z" fill="#8a6a42" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M60,60 Q55,100 62,130" fill="none" stroke="#6a4a2a" strokeWidth={3} opacity={0.5} strokeLinecap="round" />
      {/* leher terikat: pita + simpul + dua ujung tali */}
      <path d="M40,40 Q75,26 110,40 L106,52 Q75,40 44,52 Z" fill="#6a4a2a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={75} cy={30} r={7} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
      <line x1={72} y1={25} x2={62} y2={10} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <line x1={78} y1={25} x2={88} y2={10} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      {/* satu koin tumpah di dasar karung */}
      <circle cx={120} cy={130} r={12} fill="#e0a030" stroke={INK} strokeWidth={3} />
      <circle cx={120} cy={130} r={6} fill="none" stroke="#b8860b" strokeWidth={2} />
      {/* kilau emas */}
      <path d="M38,92 L42,100 L50,104 L42,108 L38,116 L34,108 L26,104 L34,100 Z" fill="#ffe9b0" stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  </div>
);

/** Singgasana emas kathisma (S7): sandaran tinggi + bantalan ungu. */
const Throne2D: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 460 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 1.3 }}>
    <svg width={w} height={w * 1.3} viewBox="0 0 460 600" style={{ display: "block" }}>
      <rect x={60} y={20} width={340} height={420} rx={18} fill={BRASS} stroke={INK} strokeWidth={5} />
      <rect x={90} y={50} width={280} height={360} rx={12} fill={PURPLE} stroke={INK} strokeWidth={4} />
      <circle cx={230} cy={120} r={28} fill="#a81e2a" stroke={BRASS} strokeWidth={5} />
      <path d="M230,92 m-14,0 a14,14 0 1,0 28,0 a14,14 0 1,0 -28,0" fill="#ffd94a" />
      <rect x={40} y={420} width={380} height={60} rx={12} fill={BRASS} stroke={INK} strokeWidth={5} />
      <rect x={70} y={400} width={320} height={50} rx={10} fill={PURPLE} stroke={INK} strokeWidth={4} />
      <rect x={60} y={480} width={30} height={100} fill={BRASS} stroke={INK} strokeWidth={4} />
      <rect x={370} y={480} width={30} height={100} fill={BRASS} stroke={INK} strokeWidth={4} />
      <rect x={40} y={440} width={50} height={16} rx={8} fill={BRASS} stroke={INK} strokeWidth={3} />
      <rect x={370} y={440} width={50} height={16} rx={8} fill={BRASS} stroke={INK} strokeWidth={3} />
    </svg>
  </div>
);

/** Burung di langit: dua busur sayap, bergerak pelan. */
const Bird2D: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 60 * s, height: 30 * s, zIndex: 4 }}>
    <svg width={60 * s} height={30 * s} viewBox="0 0 60 30" style={{ display: "block" }}>
      <path d="M4,20 Q16,6 30,18 Q44,6 56,20" fill="none" stroke="#241726" strokeWidth={4} strokeLinecap="round" />
    </svg>
  </div>
);

/** Frame foto PD dua obelisk (S11): foto Berggren abad ke-19 CC0.
 *  File 1024x812 di public/hippodrome-obelisks-berggren-cc0.jpg. */
const PhotoFrame: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", left: 160, top: 380, width: 760, zIndex: 6, opacity: interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
    <div style={{ border: "10px solid #f5f2ea", boxShadow: "0 16px 40px rgba(0,0,0,0.6)", backgroundColor: "#f5f2ea" }}>
      <img src={staticFile("hippodrome-obelisks-berggren-cc0.jpg")} alt="The two obelisks of the Hippodrome, photographed in the 1800s by Guillaume Berggren" style={{ width: "100%", display: "block" }} />
      <div style={{ padding: "12px 16px", textAlign: "center" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 28, color: INK }}>THE OBELISKS OF THE HIPPODROME</div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, color: "#5a4a3a", marginTop: 4 }}>STILL STANDING TODAY, ISTANBUL</div>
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
    <div style={{ position: "absolute", top: 350, left: 0, width: 1080, zIndex: 6 }}>
      {line(r1, "THE CHURCH THEY BURNED", 46)}
      {line(r2, "STILL STANDS.", 46)}
    </div>
  );
};

/** Kilau api (S6): overlay merah-oranye di atas dunia, di bawah karakter. */
const FireGlow: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 700px 500px at 540px 900px, rgba(232,74,26,0.32), rgba(232,74,26,0.10) 60%, rgba(232,74,26,0) 100%)",
      zIndex: 3,
    }}
  />
);

/** Kabut dingin membiru (S10): overlay di atas dunia, di bawah karakter. */
const ColdMist: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 700px 500px at 540px 900px, rgba(22,34,46,0.35), rgba(22,34,46,0.12) 60%, rgba(22,34,46,0) 100%)",
      zIndex: 3,
    }}
  />
);

/** Kilau emas hangat (S12): overlay radial di atas dunia. */
const WarmGlow: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 700px 500px at 540px 700px, rgba(255,217,74,0.28), rgba(255,217,74,0.08) 60%, rgba(255,217,74,0) 100%)",
      zIndex: 3,
    }}
  />
);

/** Suasana ungu dingin (S8): overlay di atas dunia istana. */
const PurpleGlow: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 700px 500px at 540px 900px, rgba(107,45,143,0.28), rgba(107,45,143,0.10) 60%, rgba(107,45,143,0) 100%)",
      zIndex: 3,
    }}
  />
);

/** Layar meredup (S10): overlay gelap yang menebal di akhir shot. */
const DimOverlay: React.FC<{ local: number }> = ({ local }) => {
  const op = interpolate(local, [60, 132], [0, 0.55], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#0a0e18",
        opacity: op,
        zIndex: 4,
      }}
    />
  );
};

/** Frame peta Konstantinopel (S5) — DIGAMBAR DARI KODE: Hippodrome
 *  — Great Palace — Hagia Sophia — Forum of Constantine —
 *  Praetorium; api menyebar Praetorium -> Chalke -> Senate ->
 *  Hagia Sophia. GARIS PETA TIDAK MENABRAK TEKS LABEL (pelajaran
 *  #28): label di ruang kosong, garis rute di jalur sendiri. */
const MapFrame: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const inE = (d: number) => interpolate(local, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const routeGrow = interpolate(local, [20, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const fireDot = (d: number, x: number, y: number) => (
    <g opacity={inE(d)}>
      <circle cx={x} cy={y} r={16} fill="#e84a1a" opacity={0.35} />
      <circle cx={x} cy={y} r={10} fill="#e84a1a" stroke="#241726" strokeWidth={2.5} />
      <circle cx={x} cy={y} r={4} fill="#ffd94a" />
    </g>
  );
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#1f4e9c", zIndex: 5 }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(107,45,143,0.25), rgba(31,78,156,0) 70%)" }} />
      <div style={{ position: "absolute", top: 55, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, letterSpacing: 3, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
        CONSTANTINOPLE — 532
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
        <svg width="100%" viewBox="0 0 1000 880" style={{ display: "block" }} role="img" aria-label="Map of Constantinople redrawn from code: Hippodrome, Great Palace, Hagia Sophia, Forum of Constantine, Praetorium, with the fire spreading">
          <rect x={0} y={0} width={1000} height={880} fill="#e8dcc8" />
          {/* Laut: Bosphorus kanan, Golden Horn atas-kanan, Marmara bawah */}
          <path d="M820,0 L1000,0 L1000,880 L880,880 L820,600 L800,300 Z" fill="#2f6a8a" />
          <path d="M620,0 L1000,180 L1000,260 L700,120 L600,60 Z" fill="#2f6a8a" />
          <rect x={0} y={800} width={1000} height={80} fill="#2f6a8a" />
          <text x={920} y={420} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#e8f2f8" textAnchor="middle" transform="rotate(90 920 420)">BOSPHORUS</text>
          <text x={500} y={845} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#e8f2f8" textAnchor="middle">SEA OF MARMARA</text>
          <text x={790} y={110} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#e8f2f8" textAnchor="middle">GOLDEN HORN</text>
          {/* Tembok kota (kiri) */}
          <path d="M60,60 L60,780" stroke="#8a7a5a" strokeWidth={10} strokeDasharray="20 8" />
          <text x={110} y={430} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#8a7a5a" textAnchor="middle" transform="rotate(-90 110 430)">CITY WALLS</text>
          {/* Mese (jalan utama): Forum -> Praetorium -> Hagia Sophia -> Palace.
              Garis tipis abu, di jalur sendiri, tidak menabrak label. */}
          <path d="M220,220 L480,180 L520,420 L520,600" fill="none" stroke="#8a7a5a" strokeWidth={6} strokeDasharray="14 8" />
          {/* Forum of Constantine (kiri atas) */}
          <circle cx={220} cy={220} r={12} fill="#6b2d8f" stroke="#241726" strokeWidth={3} />
          <text x={220} y={200} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={28} fill="#6b2d8f" textAnchor="middle">FORUM OF CONSTANTINE</text>
          {/* Praetorium (tengah atas) */}
          <circle cx={480} cy={180} r={12} fill="#a81e2a" stroke="#241726" strokeWidth={3} />
          <text x={480} y={140} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={28} fill="#a81e2a" textAnchor="middle">PRAETORIUM</text>
          {/* Hagia Sophia (tengah) */}
          <circle cx={520} cy={420} r={12} fill="#d9a441" stroke="#241726" strokeWidth={3} />
          <text x={580} y={400} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={28} fill="#8a6a42" textAnchor="start">HAGIA SOPHIA</text>
          <text x={580} y={432} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#8a6a42" textAnchor="start">THE GREAT CHURCH</text>
          {/* Chalke (gerbang istana) */}
          <circle cx={460} cy={520} r={10} fill="#a81e2a" stroke="#241726" strokeWidth={2.5} />
          <text x={330} y={545} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={28} fill="#a81e2a" textAnchor="end">CHALKE</text>
          {/* Senate */}
          <circle cx={380} cy={480} r={10} fill="#a81e2a" stroke="#241726" strokeWidth={2.5} />
          <text x={280} y={450} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={28} fill="#a81e2a" textAnchor="end">SENATE</text>
          {/* Hippodrome (bawah tengah-kiri): oval memanjang */}
          <ellipse cx={300} cy={620} rx={110} ry={42} fill="none" stroke="#1f4e9c" strokeWidth={8} />
          <ellipse cx={300} cy={620} rx={70} ry={18} fill="none" stroke="#1f4e9c" strokeWidth={4} />
          <text x={300} y={700} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={32} fill="#1f4e9c" textAnchor="middle">HIPPODROME</text>
          <text x={300} y={732} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#1f4e9c" textAnchor="middle">THE RACE TRACK</text>
          {/* Great Palace (kanan bawah) */}
          <rect x={490} y={570} width={60} height={60} fill="#6b2d8f" stroke="#241726" strokeWidth={3} />
          <text x={600} y={690} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={26} fill="#6b2d8f" textAnchor="start">GREAT PALACE</text>
          {/* Rute api (garis merah putus-putus, tumbuh bertahap):
              Praetorium -> Chalke -> Senate -> Hagia Sophia */}
          <g opacity={routeGrow}>
            <line x1={480} y1={180} x2={460} y2={520} stroke="#e84a1a" strokeWidth={7} strokeDasharray="16 10" />
            <line x1={460} y1={520} x2={380} y2={480} stroke="#e84a1a" strokeWidth={7} strokeDasharray="16 10" />
            <line x1={380} y1={480} x2={520} y2={420} stroke="#e84a1a" strokeWidth={7} strokeDasharray="16 10" />
            <path d="M520,420 L492,418 L508,442 Z" fill="#e84a1a" stroke="#241726" strokeWidth={2} />
          </g>
          {/* Titik api menyala satu per satu */}
          {fireDot(10, 480, 180)}
          {fireDot(30, 460, 520)}
          {fireDot(50, 380, 480)}
          {fireDot(70, 520, 420)}
          {/* kompas */}
          <g transform="translate(60 65)">
            <circle r={30} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
            <path d="M0,-30 L7,0 L0,30 L-7,0 Z" fill="#1f4e9c" stroke="#241726" strokeWidth={2} />
            <text y={-38} fontFamily="Poppins, sans-serif" fontSize={20} fontWeight={900} fill="#241726" textAnchor="middle">N</text>
          </g>
          <text x={80} y={780} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#8a7a5a">MAP REDRAWN FROM CODE — AFTER A 6TH-CENTURY PLAN</text>
        </svg>
      </div>
      <div style={{ position: "absolute", top: 1080, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", opacity: inE(20) }}>
        THE FIRE SPREAD FROM THE PRAETORIUM
      </div>
      <div style={{ position: "absolute", top: 1130, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#ffd9a0", opacity: inE(40) }}>
        NEARLY HALF THE CITY BURNED
      </div>
      <div style={{ position: "absolute", top: 1300, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 2, color: "#e0a030", opacity: inE(60) }}>
        HIPPODROME — PALACE — HAGIA SOPHIA — FORUM
      </div>
      <div style={{ position: "absolute", top: 1350, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 2, color: "#e0a030", opacity: inE(70) }}>
        FIVE DAYS OF FIRE — JANUARY 532
      </div>
      <div style={{ position: "absolute", top: 1500, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: 2, color: "#9fc4d8" }}>
        Map redrawn from code — no photograph of 532 exists
      </div>
    </div>
  );
};

const Scene1: React.FC<{ local: number }> = ({ local }) => {
  // Hook: quadriga 4 kuda melesat mengelilingi spina; obelisk 3D di
  // tengah; kusir Blues berdiri di kereta. Beat NIKA di akhir shot.
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 250, top: 1330, width: 600, height: 24, background: "radial-gradient(ellipse at center, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0) 70%)", borderRadius: "50%", zIndex: 5 }} />
      <Chariot2D x={110} y={950} w={860} local={local} />
      {/* kusir berdiri di lantai kereta (kaki menapak bak kereta) */}
      <BeanHead x={200} y={1030} scale={0.5} kind="charioteer" pose="stand" expr="angry" local={local} lean={-2} headTilt={4} />
    </AbsoluteFill>
  );
};

const Scene2: React.FC<{ local: number }> = ({ local }) => {
  // L2: dua pemimpin faksi saling menunjuk — Blues (biru) vs Greens
  // (hijau); dua pendukung di belakang melambaikan syal. Beat NIKA
  // kecil tetap di atas.
  return (
    <AbsoluteFill>
      <ContactShadow x={20} y={650} scale={1.5} />
      <BeanHead x={20} y={650} scale={1.5} kind="blue" pose="point" expr="angry" local={local} lean={2} headTilt={-4} />
      <ContactShadow x={520} y={650} scale={1.5} />
      <BeanHead x={520} y={650} scale={1.5} kind="green" pose="pointL" expr="angry" local={local} lean={-2} headTilt={4} flip />
      <ContactShadow x={200} y={950} scale={0.85} />
      <BeanHead x={200} y={950} scale={0.85} kind="blue" pose="raise" expr="laugh" local={local} lean={2} />
      <ContactShadow x={700} y={950} scale={0.8} />
      <BeanHead x={700} y={950} scale={0.8} kind="green" pose="raise" expr="laugh" local={local} lean={-2} flip />
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ local: number }> = ({ local }) => {
  // L3 — perancah PATAH (3D): dua pria selamat DUDUK di tanah (satu
  // biru, satu hijau, snap kaget); biarawan menarik mereka ke pintu
  // gereja; prajurit prefek berjaga. JANGAN eksekusi berhasil.
  return (
    <AbsoluteFill>
      <ContactShadow x={320} y={800} scale={1.0} />
      <BeanHead x={320} y={800} scale={1.0} kind="monk" pose="point" expr="stern" local={local} lean={2} headTilt={-4} />
      <ContactShadow x={90} y={880} scale={0.95} />
      <BeanHead x={90} y={880} scale={0.95} kind="blue" pose="sit" expr="shock" local={local} lean={3} headTilt={6} />
      <ContactShadow x={620} y={880} scale={0.95} />
      <BeanHead x={620} y={880} scale={0.95} kind="green" pose="sit" expr="shock" local={local} lean={-3} headTilt={-6} flip />
      <ContactShadow x={800} y={850} scale={0.95} />
      <BeanHead x={800} y={850} scale={0.95} kind="soldier" pose="stand" expr="stern" local={local} lean={-2} flip spear />
    </AbsoluteFill>
  );
};

const Scene4: React.FC<{ local: number }> = ({ local }) => {
  // L4 — balapan ke-22: kedua kubu yang tadinya bermusuhan berdiri
  // BERSAMA mengangkat tangan serentak; Justinian di kathisma
  // menoleh kaget; kereta melambat di lintasan (local=0, diam).
  // Teriakan divisualkan lewat gerakan + teks NIKA, bukan mulut.
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={700} scale={1.4} />
      <BeanHead x={60} y={700} scale={1.4} kind="blue" pose="raise" expr="laugh" local={local} lean={3} headTilt={-4} />
      <ContactShadow x={560} y={700} scale={1.4} />
      <BeanHead x={560} y={700} scale={1.4} kind="green" pose="raise" expr="laugh" local={local} lean={-3} headTilt={4} flip />
      <ContactShadow x={360} y={480} scale={0.85} />
      <BeanHead x={360} y={480} scale={0.85} kind="justinian" pose="stand" expr="shock" local={local} lean={-3} headTilt={-8} />
      <Chariot2D x={315} y={1155} w={450} local={0} />
    </AbsoluteFill>
  );
};

const Scene5: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Konstantinopel utama (MapFrame di Video56, bukan di sini). */}
  </AbsoluteFill>
);

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // L5: kota terbakar — dua orang LARI membawa barang (walk cycle
  // kanan-kiri, kaki menapak); api + asap di dunia 3D. SERIUS,
  // tanpa overshoot. TANPA gore.
  const runX = local * 1.0;
  const runX2 = local * 0.8;
  return (
    <AbsoluteFill>
      <ContactShadow x={80 + runX} y={800} scale={1.2} />
      <BeanHead x={80 + runX} y={800} scale={1.2} kind="blue" pose="walk" expr="worried" local={local} lean={6} headTilt={6} />
      <ContactShadow x={480 + runX2} y={850} scale={1.1} />
      <BeanHead x={480 + runX2} y={850} scale={1.1} kind="green" pose="walk" expr="worried" local={local} lean={5} headTilt={-4} />
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // L6b — Hypatius didudukkan di kathisma: pria tua berjanggut,
  // jubah ungu, rantai emas, wajah KETAKUTAN (bukan bangga);
  // singgasana emas di belakangnya; Mary menahan tangan; pendukung
  // Greens bersorak. Hypatius korban yang diseret.
  return (
    <AbsoluteFill>
      <Throne2D x={310} y={720} w={460} />
      <ContactShadow x={360} y={560} scale={1.5} />
      <BeanHead x={360} y={560} scale={1.5} kind="hypatius" pose="sit" expr="worried" local={local} lean={-2} headTilt={-4} />
      <ContactShadow x={60} y={950} scale={0.9} />
      <BeanHead x={60} y={950} scale={0.9} kind="mary" pose="clutch" expr="worried" local={local} lean={3} headTilt={6} />
      <ContactShadow x={760} y={950} scale={0.85} />
      <BeanHead x={760} y={950} scale={0.85} kind="green" pose="raise" expr="laugh" local={local} lean={-4} headTilt={-6} flip />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // L7 — ruang dewan: Justinian menunjuk ke arah kapal (jendela
  // kiri, 3D); penasihat menunduk; Theodora BERDIRI TEGAK di depan
  // pintu (kanan), tangan terentang menghalangi jalan. TIDAK ADA
  // teks kutipan di layar. Keputusan divisualkan lewat pose.
  return (
    <AbsoluteFill>
      <ContactShadow x={100} y={650} scale={1.4} />
      <BeanHead x={100} y={650} scale={1.4} kind="justinian" pose="pointL" expr="worried" local={local} lean={2} headTilt={-6} />
      <ContactShadow x={560} y={600} scale={1.5} />
      <BeanHead x={560} y={600} scale={1.5} kind="theodora" pose="spread" expr="stern" local={local} lean={0} headTilt={0} />
      <ContactShadow x={20} y={1000} scale={0.85} />
      <BeanHead x={20} y={1000} scale={0.85} kind="courtier" pose="duck" expr="worried" local={local} lean={4} headTilt={6} />
      <ContactShadow x={430} y={1000} scale={0.7} />
      <BeanHead x={430} y={1000} scale={0.7} kind="soldier" pose="cross" expr="worried" local={local} lean={-3} headTilt={-4} />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = ({ local }) => {
  // L8 — jebakan: Narses (sendirian, tanpa senjata) membagikan koin
  // emas ke pemimpin Blues; Blues bangkit dan KELUAR dari arena
  // (walk cycle jelas); prajurit menutup gerbang (3D, menutup
  // bertahap). Label 18 JANUARY 532.
  // penggemar keluar di tepi bawah (hanya di depan kaki, bukan badan)
  const exitX = local * 0.4;
  return (
    <AbsoluteFill>
      <ContactShadow x={150} y={700} scale={1.3} />
      <BeanHead x={150} y={700} scale={1.3} kind="narses" pose="stand" expr="stern" local={local} lean={2} headTilt={-4} />
      <GoldBag2D x={430} y={980} w={150} tilt={-10} />
      <ContactShadow x={500} y={700} scale={1.3} />
      <BeanHead x={500} y={700} scale={1.3} kind="blue" pose="clutch" expr="stern" local={local} lean={-2} headTilt={4} flip />
      <ContactShadow x={880 - exitX} y={1100} scale={0.7} />
      <BeanHead x={880 - exitX} y={1100} scale={0.7} kind="blue" pose="walk" expr="worried" local={local} lean={4} headTilt={-4} flip />
      <ContactShadow x={30 + exitX} y={1100} scale={0.7} />
      <BeanHead x={30 + exitX} y={1100} scale={0.7} kind="green" pose="walk" expr="worried" local={local} lean={-3} headTilt={4} />
      <ContactShadow x={0} y={950} scale={0.9} />
      <BeanHead x={0} y={950} scale={0.9} kind="soldier" pose="spearUp" expr="stern" local={local} lean={2} spear />
      <ContactShadow x={880} y={950} scale={0.9} />
      <BeanHead x={880} y={950} scale={0.9} kind="soldier" pose="spearUp" expr="stern" local={local} lean={-2} flip spear />
    </AbsoluteFill>
  );
};

const Scene10: React.FC<{ local: number }> = ({ local }) => {
  // L9 — pembantaian: pasukan maju dari dua gerbang (walk cycle);
  // massa terjebak berdesak ke tengah; asap menebal, layar meredup.
  // TANPA darah/mayat eksplisit. Nada serius dan hormat.
  const advX = local * 0.7;
  return (
    <AbsoluteFill>
      <ContactShadow x={60 + advX} y={800} scale={1.2} />
      <BeanHead x={60 + advX} y={800} scale={1.2} kind="soldier" pose="walk" expr="stern" local={local} lean={4} headTilt={4} spear />
      <ContactShadow x={780 - advX} y={800} scale={1.2} />
      <BeanHead x={780 - advX} y={800} scale={1.2} kind="soldier" pose="walk" expr="stern" local={local} lean={-4} headTilt={-4} flip spear />
      <ContactShadow x={300} y={1000} scale={0.75} />
      <BeanHead x={300} y={1000} scale={0.75} kind="blue" pose="duck" expr="worried" local={local} lean={3} headTilt={6} />
      <ContactShadow x={450} y={1020} scale={0.75} />
      <BeanHead x={450} y={1020} scale={0.75} kind="green" pose="cross" expr="worried" local={local} lean={-2} headTilt={-4} />
      <ContactShadow x={600} y={1000} scale={0.75} />
      <BeanHead x={600} y={1000} scale={0.75} kind="blue" pose="duck" expr="shock" local={local} lean={-3} headTilt={-6} flip />
    </AbsoluteFill>
  );
};

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // L10a: FRAME FOTO PD dua obelisk Berggren + caption jujur (foto
  // 1800-an, bukan foto 532). Tidak ada karakter — foto yang bicara.
  return (
    <AbsoluteFill>
      <PhotoFrame local={local} />
      <div style={{ position: "absolute", top: 1090, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 24, letterSpacing: 1, color: "#ffd9a0", textShadow: OUTLINE, zIndex: 6 }}>
        PHOTOGRAPHED IN THE 1800s. THESE OBELISKS STOOD ON THE TRACK IN 532.
      </div>
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => {
  // L10b: twist akhir — Hagia Sophia baru (3D) + obelisk (3D) di
  // depan gereja; burung beterbangan; teks penutup. Lingkaran visual
  // tertutup dari S01.
  return (
    <AbsoluteFill>
      <ClosingText local={local} />
      <Bird2D x={150 + local * 0.8} y={480} s={1.0} />
      <Bird2D x={850 - local * 0.6} y={380} s={0.8} />
      <Bird2D x={400 + local * 0.4} y={300} s={0.7} />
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
 *  di dalam MapFrame); S6 tanpa beat word (api yang bicara); S9
 *  jebakan tanpa kata besar; S12 teks penutup (ClosingText). */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number; left?: number; width?: number }> = {
  0: { word: "NIKA", at: 150, dur: 59, fontSize: 110, top: 380 },
  1: { word: "NIKA", at: 0, dur: 100, fontSize: 56, top: 120 },
  3: { word: "NIKA", at: 60, dur: 100, fontSize: 100, top: 280 },
  6: { word: "A NEW EMPEROR", at: 20, dur: 79, fontSize: 84, top: 340 },
  7: { word: "A NEW EMPEROR", at: 0, dur: 121, fontSize: 48, top: 120 },
  9: { word: "ABOUT 30,000", at: 90, dur: 42, fontSize: 96, top: 380 },
  10: { word: "THE EMPEROR STAYED", at: 0, dur: 100, fontSize: 48, top: 120 },
  11: { word: "THE EMPEROR STAYED", at: 0, dur: 83, fontSize: 72, top: 200 },
};

export const Video56: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showLabel = !showMap && local < 170;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  // KAMERA GLIDING 90% (bill 4 Des 2026, skill cartoon_3d_short):
  // tiap shot kamera bergerak pelan dan halus sepanjang shot, bukan
  // locked-off. Dolly-in smootherstep + pan kecil yang bermaksud per
  // shot (mendekati subjek / mengikuti arah aksi). Gerakan 100% durasi
  // video (12/12 shot bergerak dari frame pertama sampai terakhir).
  // Batas aman framing: zoom 1.02-1.19, pan maks 16 px — tepi frame
  // tetap tertutup (pan selalu di dalam anggaran 540*(z-1)/z px) dan
  // tidak ada kepala/prop yang terpotong. S1 hook: punch cepat 1->1.16
  // dalam 10 f (dipertahankan), lalu creep pelan; S11 twist push-in 1.02->1.08.
  // ADEGAN JALAN KAKI (S6 lari, S9 keluar arena, S10 pasukan maju):
  // panX = 0, kamera JANGAN drift kiri-kanan. S6 halus, tanpa shake
  // (smootherstep).
  const smootherstep = (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * x * (x * (x * 6 - 15) + 10);
  };
  // CAMS[scene] = {z0, z1, x0, x1, y0, y1}: zoom + pan awal->akhir.
  // Maksud tiap gerakan:
  // S1 hook: punch ke kereta + obelisk lalu naik pelan.
  // S2: dolly ke dua pemimpin, pan kanan kecil.
  // S3: dolly maju ke tiang gantungan (tanpa pan lateral).
  // S4: dolly naik mengikuti tangan terangkat (tanpa pan).
  // S5 peta: dolly sangat pelan ke peta (tanpa pan).
  // S6: dolly menyamping mengikuti kobaran api, TANPA pan lateral (lari).
  // S7: dolly naik ke kathisma (tanpa pan).
  // S8: dolly mendekat ke Theodora (tanpa pan).
  // S9: dolly mengikuti Narses, TANPA pan lateral (adegan jalan keluar).
  // S10: dolly mundur mengikuti pasukan, TANPA pan lateral.
  // S11: push-in pelan ke foto (tanpa pan).
  // S12: dolly naik menyusuri kubah (tanpa pan).
  const CAMS: { z0: number; z1: number; x0: number; x1: number; y0: number; y1: number }[] = [
    { z0: 1, z1: 1.185, x0: 0, x1: 0, y0: 0, y1: -12 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.05, x0: 0, x1: 0, y0: 0, y1: 0 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
  ];
  const SCENE_LEN = [210, 177, 221, 199, 155, 100, 100, 122, 210, 133, 101, 84];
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
  // S6 + S9 + S10 adegan jalan/lari/maju: lateral NOL + vertikal NOL,
  // hanya dolly. Zoom/pan CSS di bawah TIDAK diubah — framing +
  // karakter + peta tetap.
  const walkScene = scene === 5 || scene === 8 || scene === 9;
  const drift = {
    x: walkScene ? 0 : -Math.sign(cam.x1 - cam.x0) * 0.35 * t,
    y: walkScene ? 0 : -((cam.y1 - cam.y0) / 12) * 0.12 * t,
    z: -0.5 * t,
  };

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bw = BEAT_WORDS[scene];
  // S5 seluruhnya peta Konstantinopel (judul + legenda di dalam MapFrame).
  const showBeatWord = !!bw && !showMap && local >= bw.at && local < bw.at + bw.dur;

  const Current = SCENES[scene];
  const bg = scene === 2 ? "#3a5a8a" : scene === 5 ? "#1a1210" : scene === 6 ? "#2f6fb8" : scene === 7 ? "#2a1a3a" : scene === 9 ? "#16222e" : scene === 10 ? "#3a2a1a" : scene === 11 ? "#3a6ab8" : "#2f6fb8";
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, transformOrigin: "50% 55%" }}>
        <World3D scene={scene} local={local} drift={drift} />
        {scene === 5 && <FireGlow />}
        {scene === 7 && <PurpleGlow />}
        {scene === 9 && <ColdMist />}
        {scene === 11 && <WarmGlow />}
        {scene === 9 && <DimOverlay local={local} />}
        {!showMap && <Current local={local} />}
        {showMap && <MapFrame local={frame - MAP_A} />}
      </div>
      {showLabel && label && <DateLabel text={label} />}
      {showBeatWord && bw && <BeatWord word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} left={bw.left} width={bw.width} />}
      {phrase && <KaraokeText phrase={phrase.phrase} />}
    </AbsoluteFill>
  );
};
