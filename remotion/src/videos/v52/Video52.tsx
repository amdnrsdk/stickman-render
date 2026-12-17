// "Video52": Toledo War (1835-1836), History Rush #26.
// "Ohio and Michigan Almost Went to War. Nobody Died."
// 12 adegan (span PROVISIONAL di story.ts — timing final menunggu
// WhisperX dari agen VO), 3 beat, 2 lokasi (Toledo Strip + Upper
// Peninsula).
// 1787: Northwest Ordinance + Mitchell Map salah -> survei Harris 1817
// (Ohio) vs Fulton 1818 (Michigan) -> Toledo Strip 468 sq mi +
// pelabuhan Toledo. 1835: Lucas 54 vs Mason 23 ("Boy Governor");
// anggaran Ohio $300.000 vs Michigan $315.000 (total $615.000);
// 600 milisi Ohio (Bell, Perrysburg) vs 1.000 Michigan (Brown, Toledo);
// Phillips Corners 26 Apr: tembakan ke udara, 9 surveyor ditangkap,
// 0 korban; 15 Jul: Two Stickney menusuk Deputy Joseph Wood dengan
// penknife (sisi tubuh), Wood selamat — satu-satunya luka. 29 Agu:
// Jackson memecat Mason. 7 Sep: hakim Ohio sidang tengah malam di
// Toledo, risalah dalam topi panitera — TEWAS NOL. Des 1836:
// Frostbitten Convention menerima tukar guling; Michigan negara bagian
// ke-26 (26 Jan 1837) + Upper Peninsula 9.000 sq mi; 1840-an tembaga
// dan besi menjadikan hadiah itu hadiah sesungguhnya.
// Fakta terverifikasi di RESEARCH-BRIEF.md. BENDERA 1835: AS 24
// bintang, JANGAN 50 bintang. JANGAN bendera negara bagian
// Ohio/Michigan modern.
// KARAKTER: lucas (54, jas gelap, topi tinggi 1830-an, tenang),
// mason (23, muda, jas biru Michigan, bersemangat), bell (jenderal
// milisi Ohio, shako), brown (jenderal milisi Michigan, shako biru),
// wood (deputy sheriff, campaign hat + lencana), stickney (pemuda
// Ohio, topi jerami, penknife kecil), judge (hakim Ohio, jubah hitam),
// surveyor (topi lebar, tongkat ukur).
// NADA: RINGAN — perang hampir tanpa darah, absurd tapi tetap hormat.
// S8 penknife: TANPA darah, TANPA tusukan grafis. GERAK: WRY BRISK
// (MOTION.md — ease-out-expo, masuk 200-350 ms, overshoot 5-10% hanya
// untuk kata beat/angka). ATURAN KEJELASAN GERAK (bill 1 Des 2026,
// MENGIKAT): setiap gerakan JELAS dan bermaksud. Jalan = kaki
// naik-turun bergantian DAN badan maju jelas. Snap ekspresi =
// mata/mulut berubah seketika dan besar. Prop = arah + tujuan
// kelihatan. LARANGAN KERAS: TIDAK ADA sin(local*...) bebas pada
// badan atau kepala; kepala hanya menoleh ke arah yang jelas; TIDAK
// ADA loop kedip idle; TIDAK ADA pointPump. KAMERA GLIDING 90% (bill
// 4 Des 2026): tiap shot kamera bergerak pelan dan halus sepanjang
// shot (smootherstep dolly-in + pan kecil bermaksud), bukan locked-off.
// S1 hook tetap punch cepat 1->1.16 dalam 10 f lalu creep pelan; S11
// twist push-in 1.02->1.08. Zoom dijaga 1.02-1.19 dan pan maks 16 px
// supaya tepi frame tetap tertutup dan kepala/prop tidak terpotong.
// ADEGAN JALAN KAKI (S7): panX = 0, kamera JANGAN drift kiri-kanan.
// Motif yang diulang: PETA / GARIS SURVEI (S1 -> S2-S4 -> S10-S12) +
// PENKNIFE sekali saja di S8. Palet komplementer KONSISTEN: BIRU DANAU
// ~#1F4E79 lawan ORANYE PANEN ~#E07B39; Strip tegang oranye-biru ->
// Upper Peninsula dingin membiru -> kilau tembaga oranye hangat.
// VISUAL: TIDAK ADA Parapet / pita gelap di dasar frame; foreground
// organik; TIDAK ADA kotak hitam / bidang gelap polos di frame mana pun.
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3).
// TOTAL_FRAMES = 1800. world3d.tsx v52 — file ini HANYA memakai export
// World3D-nya, tidak menulis ulang dunianya.

import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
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
const LAKE_BLUE = "#1f4e79";
const HARVEST = "#e07b39";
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

type CharKind = "lucas" | "mason" | "bell" | "brown" | "wood" | "stickney" | "judge" | "surveyor";
type CharPose = "stand" | "surrender" | "walk" | "point" | "pointL" | "cross" | "carry" | "raise" | "duck" | "sit" | "clutch" | "musketUp";
type Expr = "stern" | "angry" | "laugh" | "worried" | "shock" | "smile";

const starPath = (cx: number, cy: number, ro = 16, ri = 6.5): string =>
  `M ${cx} ${cy - ro} L ${cx + ri * 0.7} ${cy - ri * 0.7} L ${cx + ro} ${cy} ` +
  `L ${cx + ri * 0.7} ${cy + ri * 0.7} L ${cx} ${cy + ro} L ${cx - ri * 0.7} ${cy + ri * 0.7} ` +
  `L ${cx - ro} ${cy} L ${cx - ri * 0.7} ${cy - ri * 0.7} Z`;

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
  kind = "lucas",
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

  // Lengan: lookup per pose (tangan = ujung lengan, lingkaran INK).
  const ARM_L: Record<string, { d: string; hand: [number, number] }> = {
    carry: { d: "M115,228 Q95,280 150,315", hand: [150, 315] },
    pointL: { d: "M115,228 Q71,198 49,166", hand: [49, 166] },
    cross: { d: "M115,228 Q150,290 215,310", hand: [215, 310] },
    duck: { d: "M115,228 Q80,280 60,320", hand: [60, 320] },
    raise: { d: "M115,228 Q82,300 102,352", hand: [102, 352] },
    surrender: { d: "M115,228 Q60,160 48,80", hand: [48, 80] },
    clutch: { d: "M115,228 Q140,285 168,318", hand: [168, 318] },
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
    kind === "lucas"
      ? "#2a2a32"
      : kind === "mason"
        ? "#1f4e79"
        : kind === "bell"
          ? "#3a4a5a"
          : kind === "brown"
            ? "#1f4e79"
            : kind === "wood"
              ? "#3a3a44"
              : kind === "stickney"
                ? "#6a7a5a"
                : kind === "judge"
                  ? "#1a1a1a"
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
        {(kind === "lucas" || kind === "mason" || kind === "bell" || kind === "brown") && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <path d="M172,214 L188,214 L184,300 L176,300 Z" fill={kind === "lucas" ? "#1a1a1a" : "#a81e2a"} stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* bell/brown: epaulette jenderal milisi */}
        {(kind === "bell" || kind === "brown") && (
          <>
            <ellipse cx={122} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={238} cy={212} rx={16} ry={8} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <rect x={128} y={240} width={104} height={12} rx={6} fill="#2a2a32" stroke={INK} strokeWidth={2.5} />
            <rect x={128} y={324} width={104} height={12} rx={6} fill="#2a2a32" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* wood: lencana bintang deputy sheriff */}
        {kind === "wood" && (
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
        {kind === "stickney" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#3a2a18" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <path d="M150,206 L146,352 M210,206 L214,352" stroke="#3a2a18" strokeWidth={10} strokeLinecap="round" />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <rect x={192} y={250} width={30} height={32} rx={4} fill="#5a6a4a" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* judge: jubah hitam + kerah putih hakim */}
        {kind === "judge" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#0a0a0a" stroke={INK} strokeWidth={3} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <rect x={168} y={224} width={10} height={44} rx={3} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
            <rect x={182} y={224} width={10} height={44} rx={3} fill="#f5f2ea" stroke={INK} strokeWidth={2} />
          </>
        )}
        {/* surveyor: rompi + kancing */}
        {kind === "surveyor" && (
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

        {/* topi per kind */}
        {kind === "lucas" && (
          <>
            {/* topi tinggi era 1830-an: mahkota tinggi + tepi sempit */}
            <ellipse cx={180} cy={70} rx={88} ry={10} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <path d="M132,70 C128,10 150,-18 180,-18 C210,-18 232,10 228,70 C214,54 198,48 180,48 C162,48 146,54 132,70 Z" fill="#241726" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M132,52 Q180,38 228,52" fill="none" stroke="#4a4a52" strokeWidth={4} />
            <rect x={132} y={44} width={96} height={10} fill="#1a1a1a" stroke={INK} strokeWidth={2} />
          </>
        )}
        {kind === "mason" && (
          <>
            {/* topi forage biru muda: rendah, dengan visor kecil */}
            <path d="M104,76 C104,38 136,18 180,18 C224,18 256,38 256,76 C238,54 212,46 180,46 C148,46 122,54 104,76 Z" fill="#2a5a8a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M104,76 Q180,54 256,76 L256,84 Q180,64 104,84 Z" fill="#1f4e79" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={32} r={5} fill={BRASS} stroke={INK} strokeWidth={2} />
            {/* rambut muda di bawah topi */}
            <path d="M120,80 Q180,64 240,80" fill="none" stroke="#3a2a1a" strokeWidth={5} strokeLinecap="round" />
          </>
        )}
        {(kind === "bell" || kind === "brown") && (
          <>
            {/* shako militer: silinder tinggi + visor + pelat kuningan */}
            <ellipse cx={180} cy={72} rx={90} ry={10} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <path d="M130,72 C128,16 150,-6 180,-6 C210,-6 232,16 230,72 C216,56 198,50 180,50 C162,50 144,56 130,72 Z" fill={kind === "brown" ? "#1f4e79" : "#2a2a32"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M130,56 Q180,42 230,56" fill="none" stroke={BRASS} strokeWidth={4} />
            <circle cx={180} cy={30} r={7} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={180} cy={78} rx={34} ry={7} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "wood" && (
          <>
            {/* campaign hat: mahkota runcing 4 sisi */}
            <ellipse cx={180} cy={76} rx={96} ry={11} fill="#b89a6a" stroke={INK} strokeWidth={4} />
            <path d="M128,76 C126,34 150,12 180,12 C210,12 234,34 232,76 C218,58 200,52 180,52 C160,52 142,58 128,76 Z" fill="#c9ab7a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M180,12 L168,52 M180,12 L192,52" stroke="#8a6a3a" strokeWidth={3} />
            <path d="M128,62 Q180,48 232,62" fill="none" stroke="#8a6a3a" strokeWidth={4} />
          </>
        )}
        {kind === "stickney" && (
          <>
            {/* topi jerami: tepi lebar + pita gelap */}
            <ellipse cx={180} cy={76} rx={104} ry={12} fill="#d8c98a" stroke={INK} strokeWidth={4} />
            <path d="M128,76 C126,36 150,16 180,16 C210,16 234,36 232,76 C218,60 200,54 180,54 C160,54 142,60 128,76 Z" fill="#e8d89a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M128,64 Q180,50 232,64" fill="none" stroke="#a89a5a" strokeWidth={3} />
            <rect x={128} y={58} width={104} height={10} fill="#3a2a18" stroke={INK} strokeWidth={2} />
          </>
        )}
        {kind === "judge" && (
          <>
            {/* kopiah hitam hakim + rambut putih di sisi */}
            <path d="M110,72 C110,34 140,14 180,14 C220,14 250,34 250,72 C232,52 208,44 180,44 C152,44 128,52 110,72 Z" fill="#1a1a1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M112,76 Q118,100 124,112" fill="none" stroke="#f5f2ea" strokeWidth={7} strokeLinecap="round" />
            <path d="M248,76 Q242,100 236,112" fill="none" stroke="#f5f2ea" strokeWidth={7} strokeLinecap="round" />
          </>
        )}
        {kind === "surveyor" && (
          <>
            {/* topi lebar surveyor: tepi sangat lebar */}
            <ellipse cx={180} cy={74} rx={106} ry={12} fill="#b89a6a" stroke={INK} strokeWidth={4} />
            <path d="M124,74 C120,28 146,8 180,8 C214,8 240,28 236,74 C222,58 200,52 180,52 C160,52 138,58 124,74 Z" fill="#c9ab7a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M124,58 Q180,44 236,58" fill="none" stroke="#8a7a5a" strokeWidth={4} />
          </>
        )}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
        {/* kumis tipis Lucas (bentuk tetap) + uban di pelipis */}
        {kind === "lucas" && (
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

/** Teks twist S11: tiga baris reveal bertahap. S11 hanya 25 f
 *  (f1735-1759, ucapan berakhir f1797) jadi reveal dipadatkan:
 *  baris 1 f0-5, baris 2 f8-13, baris 3 f12-17 — ketiganya tampil
 *  penuh sejak local 17. */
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
      {line(r1, "COPPER AND IRON")}
      {line(r2, "MADE IT")}
      {line(r3, "THE REAL PRIZE.", 54)}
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
          maxWidth: 860,
          fontFamily: "Poppins, sans-serif",
          fontWeight: 800,
          fontSize: 46,
          lineHeight: 1.3,
          color: "#ffe2c2",
          textAlign: "center",
          textShadow: OUTLINE,
        }}
      >
        Ohio and Michigan Almost Went to War. Nobody Died.
      </div>
    </div>
  );
};

/** Karaoke text: satu frasa, Poppins ExtraBold, putih outline hitam tebal,
 *  satu baris, bawah-tengah (bottom 430, zona aman TikTok). Ukuran
 *  menyesuaikan frasa ke ~920 px (cap 46 px, floor 30 px). */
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

/** Frame peta tua S2 (Mitchell Map yang salah, 1787) — DIGAMBAR DARI
 *  KODE: perkamen + Danau Michigan digambar terlalu ke utara + garis
 *  Ordinance putus-putus + tanda silang merah di garis yang salah. */
const OldMapFrame: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const inE = (d: number) => interpolate(local, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const lineGrow = interpolate(local, [20, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#1f4e79", zIndex: 5 }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(120,180,220,0.35), rgba(31,78,121,0) 70%)" }} />
      {/* FIX judul terpotong (5 Des, ronde 2): judul 55->68, frame
          100->160 — frame harus ikut turun, kalau tidak judul
          menabrak bingkai atas peta. */}
      <div style={{ position: "absolute", top: 68, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, letterSpacing: 3, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
        THE MITCHELL MAP — 1755
      </div>
      <div
        style={{
          position: "absolute",
          left: 30,
          top: 160,
          width: 1020,
          border: "10px solid #f5f2ea",
          boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
          transform: `scale(${interpolate(local, [0, 18], [0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC })})`,
          opacity: interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <svg width="100%" viewBox="0 0 1000 880" style={{ display: "block" }} role="img" aria-label="The Mitchell Map of 1755, redrawn from code: Lake Michigan drawn too far north, the wrong Ordinance line">
          <rect x={0} y={0} width={1000} height={880} fill="#efe8d2" />
          <g stroke="#d8cdb2" strokeWidth={2} opacity={0.8}>
            <path d="M0,150 L1000,150 M0,300 L1000,300 M0,450 L1000,450 M0,600 L1000,600 M0,750 L1000,750" />
          </g>
          {/* Danau Michigan DIGAMBAR TERLALU KE UTARA (salah) */}
          <path d="M120,60 C180,60 210,120 200,200 C190,280 140,300 120,240 C100,180 90,90 120,60 Z" fill="#7fb2dd" stroke="#1f4e79" strokeWidth={3} />
          <text x={160} y={190} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#1f4e79" textAnchor="middle" transform="rotate(-70 160 190)">LAKE MICHIGAN</text>
          {/* "(TOO FAR NORTH)" di luar danau (QA ronde 1: menabrak label
              LAKE MICHIGAN di dalam danau). */}
          <text x={160} y={335} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#a81e2a" textAnchor="middle">(TOO FAR NORTH)</text>
          {/* Danau Erie */}
          <path d="M560,180 C680,150 840,170 900,220 C940,260 880,300 780,295 C670,290 540,270 545,225 C547,205 550,190 560,180 Z" fill="#7fb2dd" stroke="#1f4e79" strokeWidth={3} />
          <text x={720} y={240} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#1f4e79" textAnchor="middle">LAKE ERIE</text>
          {/* posisi sebenarnya ujung danau (garis putus-putus hijau) */}
          <path d="M120,420 C180,420 210,480 200,560 C190,640 140,660 120,600 C100,540 90,450 120,420 Z" fill="none" stroke="#4a7a32" strokeWidth={4} strokeDasharray="12 8" />
          <text x={160} y={560} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#4a7a32" textAnchor="middle" transform="rotate(-70 160 560)">REAL LAKE</text>
          {/* garis Ordinance 1787 yang salah (dari ujung danau yang salah) */}
          <line x1={160} y1={120} x2={950} y2={120} stroke="#a81e2a" strokeWidth={6} strokeDasharray="18 10" opacity={lineGrow} />
          <text x={560} y={100} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={24} fill="#a81e2a" textAnchor="middle" opacity={inE(60)}>THE 1787 LINE — WRONG</text>
          {/* silang merah di garis yang salah */}
          <g opacity={inE(80)} stroke="#a81e2a" strokeWidth={8} strokeLinecap="round">
            <line x1={820} y1={90} x2={880} y2={150} />
            <line x1={880} y1={90} x2={820} y2={150} />
          </g>
          {/* panah: danau sebenarnya bermil-mil lebih ke selatan */}
          <g opacity={inE(60)}>
            <line x1={300} y1={300} x2={300} y2={420} stroke="#4a7a32" strokeWidth={5} markerEnd="url(#arrGreen)" />
            <defs>
              <marker id="arrGreen" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="#4a7a32" />
              </marker>
            </defs>
            <text x={330} y={380} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#4a7a32">MILES FARTHER SOUTH</text>
          </g>
          {/* label daratan (QA ronde 1: perkamen tengah kosong) */}
          <text x={560} y={470} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={26} fill="#5a4a3a" textAnchor="middle" letterSpacing={2}>MICHIGAN TERRITORY</text>
          <text x={760} y={640} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={26} fill="#5a4a3a" textAnchor="middle" letterSpacing={2}>OHIO</text>
          {/* kompas */}
          <g transform="translate(920 800)">
            <circle r={26} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
            <path d="M0,-26 L6,0 L0,26 L-6,0 Z" fill="#1f4e79" stroke="#241726" strokeWidth={2} />
            <text y={-34} fontFamily="Poppins, sans-serif" fontSize={18} fontWeight={900} fill="#241726" textAnchor="middle">N</text>
          </g>
          <text x={40} y={850} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#5a4a3a">MITCHELL MAP, 1755 — THE MAP CONGRESS TRUSTED</text>
        </svg>
      </div>
      <div style={{ position: "absolute", top: 1080, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", opacity: inE(20) }}>
        A BAD MAP STARTED IT
      </div>
      <div style={{ position: "absolute", top: 1130, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#e8d5a8", opacity: inE(40) }}>
        THE LAKE LAY MILES FARTHER SOUTH
      </div>
      {/* Atribusi dipendekkan + font 22 (QA ronde 1: terpotong kedua tepi). */}
      <div style={{ position: "absolute", top: 1500, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: 2, color: "#9fc4e0" }}>
        Map redrawn from code after the Mitchell Map (1755)
      </div>
    </div>
  );
};

/** Frame peta utama (S4, f530-663) — DIGAMBAR ULANG DARI KODE.
 *  Geometri disalin dari File:Disputed_Toledo_Strip.png (Commons,
 *  Drdpw 2013 — lisensi tidak terkonfirmasi, hanya acuan) + peta
 *  Talcott/Hood 1835 (dokumen Kongres, PD): Danau Michigan (kiri
 *  atas), Danau Erie (kanan), Sungai Maumee + Toledo, Strip baji di
 *  antara HARRIS LINE (oranye, "HARRIS LINE — OHIO 1817") dan FULTON
 *  LINE (biru, "FULTON LINE — MICHIGAN 1818"), lebar 5-8 mi, panjang
 *  70 mi, label "TOLEDO STRIP — 468 SQ MI". Caption jujur: tidak ada
 *  foto peristiwa 1835 karena fotografi baru sampai ke AS 1839. */
const MapFrame: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const inE = (d: number) => interpolate(local, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#1f4e79", zIndex: 5 }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(120,180,220,0.35), rgba(31,78,121,0) 70%)" }} />
      <div style={{ position: "absolute", top: 55, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, letterSpacing: 3, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
        THE TOLEDO STRIP — 1835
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
        <svg width="100%" viewBox="0 0 1000 860" style={{ display: "block" }} role="img" aria-label="Schematic map of the Toledo Strip, redrawn from code: the wedge between the Harris Line (Ohio, 1817) and the Fulton Line (Michigan, 1818), with the Maumee River, Toledo and Lake Erie">
          <rect x={0} y={0} width={1000} height={860} fill="#fdfdf8" />
          {/* Danau Michigan */}
          <path d="M70,40 C130,40 165,110 150,200 C135,280 80,300 65,230 C50,150 45,70 70,40 Z" fill="#7fb2dd" stroke="#1f4e79" strokeWidth={3} />
          <text x={108} y={175} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#1f4e79" textAnchor="middle" transform="rotate(-70 108 175)">LAKE</text>
          <text x={120} y={195} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#1f4e79" textAnchor="middle" transform="rotate(-70 120 195)">MICHIGAN</text>
          {/* Danau Erie */}
          <path d="M560,60 C680,30 840,50 910,100 C960,140 900,190 790,185 C670,180 540,160 545,110 C547,90 550,70 560,60 Z" fill="#7fb2dd" stroke="#1f4e79" strokeWidth={3} />
          <text x={725} y={128} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={24} fill="#1f4e79" textAnchor="middle">LAKE ERIE</text>
          {/* Sungai Maumee */}
          <path d="M180,860 C200,760 280,700 360,640 C440,580 520,500 600,420 C650,370 690,330 715,300" fill="none" stroke="#4a90c4" strokeWidth={20} strokeLinecap="round" />
          <path d="M180,860 C200,760 280,700 360,640 C440,580 520,500 600,420 C650,370 690,330 715,300" fill="none" stroke="#7fb2dd" strokeWidth={11} strokeLinecap="round" />
          <text x={330} y={700} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill="#1f4e79" transform="rotate(-38 330 700)">MAUMEE RIVER</text>
          {/* Strip baji */}
          <polygon points="150,430 715,300 755,355 180,520" fill="#f2c14e" stroke="#241726" strokeWidth={3} />
          {/* Harris Line (oranye, Ohio) */}
          <line x1={130} y1={430} x2={730} y2={298} stroke="#e07b39" strokeWidth={8} strokeLinecap="round" />
          <line x1={130} y1={430} x2={730} y2={298} stroke="#241726" strokeWidth={8} strokeDasharray="1 16" strokeLinecap="round" opacity={0.35} />
          {/* Fulton Line (biru, Michigan) */}
          <line x1={160} y1={520} x2={770} y2={358} stroke="#1f4e79" strokeWidth={8} strokeLinecap="round" />
          <line x1={160} y1={520} x2={770} y2={358} stroke="#241726" strokeWidth={8} strokeDasharray="1 16" strokeLinecap="round" opacity={0.35} />
          {/* Toledo di muara Maumee */}
          <circle cx={715} cy={300} r={11} fill="#e07b39" stroke="#241726" strokeWidth={3.5} />
          <text x={735} y={290} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={26} fill="#241726">TOLEDO</text>
          <text x={735} y={318} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#5a4a3a">PORT</text>
          {/* label garis: di ATAS garis masing-masing (QA ronde 1: garis
              menabrak tengah teks). */}
          <text x={300} y={370} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={24} fill="#c25a1a" textAnchor="middle" opacity={inE(20)}>HARRIS LINE — OHIO 1817</text>
          <text x={700} y={560} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={24} fill="#1f4e79" textAnchor="middle" opacity={inE(40)}>FULTON LINE — MICHIGAN 1818</text>
          {/* label Strip: satu baris sejajar kemiringan baji (-13 derajat),
              di tengah baji (QA ronde 1: dua baris ditabrak garis Fulton). */}
          <text x={450} y={410} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={24} fill="#241726" textAnchor="middle" opacity={inE(60)} transform="rotate(-13 450 410)">TOLEDO STRIP — 468 SQ MI</text>
          {/* skala */}
          <line x1={180} y1={800} x2={520} y2={800} stroke="#404040" strokeWidth={3} />
          {[180, 293, 407, 520].map((x) => (
            <line key={x} x1={x} y1={792} x2={x} y2={808} stroke="#404040" strokeWidth={3} />
          ))}
          <text x={180} y={782} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#404040" textAnchor="middle">0</text>
          <text x={293} y={782} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#404040" textAnchor="middle">20 MI</text>
          <text x={407} y={782} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#404040" textAnchor="middle">40 MI</text>
          <text x={520} y={782} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#404040" textAnchor="middle">60 MI</text>
          <text x={240} y={832} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={18} fill="#404040">STRIP: 5–8 MI WIDE · 70 MI LONG</text>
          {/* kompas */}
          <g transform="translate(930 780)">
            <circle r={26} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
            <path d="M0,-26 L6,0 L0,26 L-6,0 Z" fill="#1f4e79" stroke="#241726" strokeWidth={2} />
            <text y={-34} fontFamily="Poppins, sans-serif" fontSize={18} fontWeight={900} fill="#241726" textAnchor="middle">N</text>
          </g>
        </svg>
      </div>
      {/* inset: muncul sejak local 15 (QA ronde 1: inE(80) membuat inset
          tak terlihat di tengah shot, menyisakan bidang biru kosong). */}
      <div style={{ position: "absolute", top: 1040, left: 30, width: 1020, height: 195, backgroundColor: "#f5f2ea", border: "4px solid #241726", borderRadius: 14, boxShadow: "0 10px 30px rgba(0,0,0,0.45)", opacity: inE(15) }}>
        <div style={{ marginTop: 12, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 24, letterSpacing: 1, color: "#1d4a8a" }}>
          ONE STRIP, TWO LINES — AND A PORT IN BETWEEN
        </div>
        <div style={{ marginTop: 10, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, color: "#241726" }}>
          <span style={{ color: "#c25a1a" }}>HARRIS 1817</span> · <span style={{ color: "#1f4e79" }}>FULTON 1818</span> · <span>468 SQ MI</span>
        </div>
        <div style={{ marginTop: 8, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, color: "#5a4a3a" }}>
          Ohio's line put Toledo in Ohio. Michigan's line put it in Michigan.
        </div>
      </div>
      <div style={{ position: "absolute", top: 1255, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", opacity: inE(20) }}>
        468 SQUARE MILES — AND TOLEDO'S PORT
      </div>
      <div style={{ position: "absolute", top: 1302, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#e8d5a8", opacity: inE(40) }}>
        HARRIS LINE (OHIO) vs FULTON LINE (MICHIGAN)
      </div>
      <div style={{ position: "absolute", top: 1555, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#9fc4e0" }}>
        Map redrawn from code after the 1835 survey maps
      </div>
      {/* Caption jujur: font 22 supaya muat satu baris (QA ronde 1:
          font 26 terpotong kedua tepi frame). */}
      <div style={{ position: "absolute", top: 1605, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: 2, color: "#9fc4e0" }}>
        No photograph of the 1835 war exists — photography reached America in 1839.
      </div>
    </div>
  );
};

/** Kartu peta kecil (motif S1/S12): wedge Strip mini. Acuan anatomy Fig 1. */
const MapCard2D: React.FC<{ x: number; y: number; w?: number; tilt?: number }> = ({ x, y, w = 300, tilt = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.72, transform: `rotate(${tilt}deg)`, zIndex: 6 }}>
    <svg width={w} height={w * 0.72} viewBox="0 0 200 144" style={{ display: "block" }}>
      <rect x={6} y={6} width={188} height={132} rx={8} fill="#f5f2ea" stroke={INK} strokeWidth={4} />
      <polygon points="30,80 170,40 178,58 38,100" fill="#f2c14e" stroke={INK} strokeWidth={3} />
      <line x1={28} y1={80} x2={172} y2={38} stroke={HARVEST} strokeWidth={6} strokeLinecap="round" />
      <line x1={36} y1={100} x2={180} y2={58} stroke={LAKE_BLUE} strokeWidth={6} strokeLinecap="round" />
      <circle cx={168} cy={40} r={7} fill={HARVEST} stroke={INK} strokeWidth={2.5} />
      <text x={100} y={128} fontSize={15} fontWeight={900} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={2}>468 SQ MI</text>
    </svg>
  </div>
);

/** Dua garis survei yang digambar (S3): garis oranye Harris tumbuh
 *  f20-60, garis biru Fulton tumbuh f60-100. Acuan anatomy Fig 1. */
const LinesDraw2D: React.FC<{ x: number; y: number; local: number; w?: number }> = ({ x, y, local, w = 900 }) => {
  const harris = interpolate(local, [20, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const fulton = interpolate(local, [60, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const h = w * 0.5;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, zIndex: 6 }}>
      <svg width={w} height={h} viewBox="0 0 900 450" style={{ display: "block" }}>
        <rect x={6} y={6} width={888} height={438} rx={10} fill="#f5f2ea" stroke={INK} strokeWidth={4} />
        <path d="M60,80 C110,80 130,140 120,200 C110,260 70,270 60,220 C50,160 45,100 60,80 Z" fill="#7fb2dd" stroke={LAKE_BLUE} strokeWidth={3} />
        <text x={90} y={180} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill={LAKE_BLUE} textAnchor="middle" transform="rotate(-70 90 180)">LAKE MICHIGAN</text>
        <path d="M560,90 C680,60 830,80 880,130 C920,170 860,210 760,205 C650,200 540,180 545,135 C547,115 550,100 560,90 Z" fill="#7fb2dd" stroke={LAKE_BLUE} strokeWidth={3} />
        <text x={710} y={150} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={22} fill={LAKE_BLUE} textAnchor="middle">LAKE ERIE</text>
        <polygon points="120,280 700,180 730,220 150,330" fill="#f2c14e" stroke={INK} strokeWidth={3} />
        <line x1={110} y1={280} x2={110 + 600 * harris} y2={280 - 100 * harris} stroke={HARVEST} strokeWidth={8} strokeLinecap="round" />
        <line x1={140} y1={330} x2={140 + 600 * fulton} y2={330 - 110 * fulton} stroke={LAKE_BLUE} strokeWidth={8} strokeLinecap="round" />
        {/* label di luar garis (QA ronde 1: garis menabrak tengah teks) */}
        <text x={420} y={205} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={24} fill="#c25a1a" textAnchor="middle">HARRIS — OHIO 1817</text>
        <text x={450} y={360} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={24} fill={LAKE_BLUE} textAnchor="middle">FULTON — MICHIGAN 1818</text>
        <text x={420} y={318} fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={26} fill="#241726" textAnchor="middle">TOLEDO STRIP</text>
      </svg>
    </div>
  );
};

/** Kartu umur (S5): "54" vs "23". */
const AgeCard2D: React.FC<{ x: number; y: number; local: number; age: string; color: string; label: string; delay: number }> = ({ x, y, local, age, color, label, delay }) => {
  const inE = interpolate(local, [delay, delay + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 220, zIndex: 6, opacity: inE }}>
      <div style={{ backgroundColor: "#f5f2ea", border: `5px solid ${INK}`, borderRadius: 16, padding: "16px 20px", boxShadow: "0 10px 30px rgba(0,0,0,0.35)", textAlign: "center" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 64, color, lineHeight: 1 }}>{age}</div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 22, color: INK, marginTop: 6 }}>{label}</div>
      </div>
    </div>
  );
};

/** Dua tumpukan uang (S6): Ohio $300,000 (oranye) vs Michigan $315,000
 *  (biru, tumbuh lebih tinggi f40-90). Acuan v51 MoneyStack. */
const MoneyStacks2D: React.FC<{ x: number; y: number; local: number }> = ({ x, y, local }) => {
  const grow = interpolate(local, [40, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const pile = (cx: number, color: string, label: string, amount: string, tall: boolean, delay: number, lx = 0, ly = 0) => {
    const inE = interpolate(local, [delay, delay + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
    const coins = tall ? 7 : 6;
    return (
      <g opacity={inE}>
        {Array.from({ length: coins }, (_, i) => (
          <ellipse key={i} cx={cx + (i % 2) * 8} cy={150 - i * 14 - (tall ? grow * 14 : 0)} rx={34} ry={10} fill={color} stroke={INK} strokeWidth={3} />
        ))}
        <rect x={cx - 70} y={120} width={140} height={56} rx={6} fill="#8aaa6a" stroke={INK} strokeWidth={4} />
        <circle cx={cx} cy={148} r={18} fill="#6a8a4a" stroke={INK} strokeWidth={3} />
        <text x={cx} y={157} fontSize={24} fontWeight={900} fill="#f5f2ea" fontFamily="Poppins, sans-serif" textAnchor="middle">$</text>
        {/* FIX label OHIO (5 Des, ronde 2): kanan 60 / bawah 40 —
            ronde 1 (kanan 50 / bawah 15) malah menabrak sepatu Lucas.
            Label kini di bawah sepatu + di kanan tiang lentera, di
            atas rumput. SVG ditinggikan 260->300 supaya nominal
            tidak terpotong viewBox. */}
        <text x={cx + lx} y={205 + ly} fontSize={28} fontWeight={900} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">{label}</text>
        <text x={cx + lx} y={235 + ly} fontSize={26} fontWeight={800} fill={color === HARVEST ? "#c25a1a" : LAKE_BLUE} fontFamily="Poppins, sans-serif" textAnchor="middle">{amount}</text>
      </g>
    );
  };
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 700, height: 300, zIndex: 6 }}>
      <svg width={700} height={300} viewBox="0 0 700 300" style={{ display: "block" }}>
        {pile(150, HARVEST, "OHIO", "$300,000", false, 0, 60, 40)}
        {pile(550, LAKE_BLUE, "MICHIGAN", "$315,000", true, 20)}
      </svg>
    </div>
  );
};

/** Asap tembakan ke udara (S8): awan asap putih naik dari ujung laras. */
const MusketSmoke2D: React.FC<{ x: number; y: number; local: number; at: number }> = ({ x, y, local, at }) => {
  if (local < at) return null;
  const t = Math.min(1, (local - at) / 30);
  const op = 1 - t * 0.7;
  return (
    <div style={{ position: "absolute", left: x - 60, top: y - 120 - t * 60, width: 120, height: 100, zIndex: 8, opacity: op }}>
      <svg width={120} height={100} viewBox="0 0 120 100" style={{ display: "block" }}>
        <circle cx={60} cy={50} r={26 + t * 14} fill="#e8e8e8" stroke={INK} strokeWidth={2.5} />
        <circle cx={38} cy={62} r={18 + t * 10} fill="#f5f5f5" stroke={INK} strokeWidth={2.5} />
        <circle cx={84} cy={60} r={20 + t * 10} fill="#d8d8d8" stroke={INK} strokeWidth={2.5} />
      </svg>
    </div>
  );
};

/** Penknife kecil 2D (S8, motif sekunder): bilah + gagang, terlihat
 *  sekilas saja. Acuan anatomy Fig 1: penknife lipat kecil, BUKAN
 *  pisau besar, TANPA darah. */
const Penknife2D: React.FC<{ x: number; y: number; local: number; at: number; dur?: number }> = ({ x, y, local, at, dur = 40 }) => {
  if (local < at || local > at + dur) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 140, height: 60, transform: "rotate(-14deg)", zIndex: 7 }}>
      <svg width={140} height={60} viewBox="0 0 140 60" style={{ display: "block" }}>
        <path d="M6,34 L52,22 L58,30 L12,44 Z" fill="#c8ccd2" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <rect x={58} y={20} width={10} height={22} rx={2} fill={BRASS} stroke={INK} strokeWidth={2} />
        <rect x={68} y={18} width={66} height={26} rx={12} fill="#5a3a20" stroke={INK} strokeWidth={3} />
        <circle cx={84} cy={31} r={3.5} fill={BRASS} stroke={INK} strokeWidth={1.5} />
        <circle cx={120} cy={31} r={3.5} fill={BRASS} stroke={INK} strokeWidth={1.5} />
      </svg>
    </div>
  );
};

/** Topi tinggi panitera + risalah (S9): topi dengan kertas. */
const ClerkHat2D: React.FC<{ x: number; y: number; local: number; w?: number }> = ({ x, y, local, w = 260 }) => {
  const paper = interpolate(local, [60, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.9, zIndex: 6 }}>
      <svg width={w} height={w * 0.9} viewBox="0 0 200 180" style={{ display: "block" }}>
        {/* kertas risalah keluar dari topi */}
        <g opacity={paper} transform={`translate(0 ${-paper * 20})`}>
          <rect x={70} y={6} width={60} height={76} rx={3} fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          <line x1={80} y1={26} x2={120} y2={26} stroke={INK} strokeWidth={2.5} />
          <line x1={80} y1={40} x2={120} y2={40} stroke={INK} strokeWidth={2.5} />
          <line x1={80} y1={54} x2={110} y2={54} stroke={INK} strokeWidth={2.5} />
        </g>
        {/* topi tinggi panitera */}
        <ellipse cx={100} cy={150} rx={86} ry={12} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
        <path d="M56,150 C52,84 72,52 100,52 C128,52 148,84 144,150 C130,134 116,128 100,128 C84,128 70,134 56,150 Z" fill="#241726" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M56,128 Q100,114 144,128" fill="none" stroke="#4a4a52" strokeWidth={4} />
      </svg>
    </div>
  );
};

/** Kartu tukar guling (S10): Frostbitten Convention + inset 468 vs 9.000. */
const TradeCard: React.FC<{ x: number; y: number; local: number; w?: number }> = ({ x, y, local, w = 760 }) => {
  const inE = (d: number) => interpolate(local, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, zIndex: 6 }}>
      <div style={{ backgroundColor: "#f5f2ea", border: `5px solid ${INK}`, borderRadius: 16, padding: "22px 28px", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 32, letterSpacing: 2, color: INK, textAlign: "center", opacity: inE(0) }}>FROSTBITTEN CONVENTION — DECEMBER 1836</div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, opacity: inE(15) }}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 36, color: "#c25a1a" }}>MICHIGAN GIVES UP</div>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 36, color: "#c25a1a" }}>468 SQ MI</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, opacity: inE(30) }}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 36, color: LAKE_BLUE }}>MICHIGAN GETS INSTEAD</div>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 36, color: LAKE_BLUE }}>9,000 SQ MI</div>
        </div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 28, color: INK, textAlign: "center", marginTop: 14, opacity: inE(45) }}>STATEHOOD: JANUARY 26, 1837</div>
      </div>
    </div>
  );
};

/** Bongkahan tembaga 2D (S11): kilau oranye hangat. */
const CopperNuggets2D: React.FC<{ x: number; y: number; local: number }> = ({ x, y, local }) => {
  const glow = 0.6 + 0.4 * Math.abs(Math.sin(local * 0.08));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 420, height: 200, zIndex: 6 }}>
      <svg width={420} height={200} viewBox="0 0 420 200" style={{ display: "block" }}>
        <ellipse cx={210} cy={170} rx={180} ry={22} fill="#e07b39" opacity={0.35 * glow} />
        <ellipse cx={120} cy={140} rx={70} ry={46} fill="#b85a1a" stroke={INK} strokeWidth={4} />
        <ellipse cx={120} cy={128} rx={46} ry={24} fill="#e07b39" stroke={INK} strokeWidth={3} />
        <ellipse cx={210} cy={150} rx={80} ry={52} fill="#c96a22" stroke={INK} strokeWidth={4} />
        <ellipse cx={210} cy={136} rx={52} ry={26} fill="#f09a4a" stroke={INK} strokeWidth={3} />
        <ellipse cx={300} cy={142} rx={62} ry={42} fill="#b85a1a" stroke={INK} strokeWidth={4} />
        <ellipse cx={300} cy={130} rx={40} ry={20} fill="#e07b39" stroke={INK} strokeWidth={3} />
        <path d="M180,100 L190,84 L200,100 L216,94 L206,108 L216,120 L200,114 L190,128 L182,114 L166,118 L176,106 Z" fill="#ffd94a" stroke={INK} strokeWidth={2} opacity={glow} />
      </svg>
    </div>
  );
};

/** Bendera AS 1835: 24 bintang (4 baris x 6), 13 garis.
 *  24 bintang = Michigan belum masuk; Arkansas masuk Jun 1836
 *  sebagai negara bagian ke-25. */
const US24Flag2D: React.FC<{ x: number; y: number; local: number; s?: number }> = ({ x, y, local, s = 1 }) => {
  const flutter = Math.sin(local * 0.12) * 4;
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 6 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 14, height: 560 * s, backgroundColor: "#6a4a2a", border: `3px solid ${INK}`, borderRadius: 7 }} />
      <div style={{ position: "absolute", left: 14, top: 10, transform: `rotate(${flutter}deg)`, transformOrigin: "left center" }}>
        <svg width={230 * s} height={130 * s} viewBox="0 0 230 130" style={{ display: "block", border: `3px solid ${INK}` }}>
          {Array.from({ length: 13 }, (_, i) => (
            <rect key={i} x={0} y={i * 10} width={230} height={10} fill={i % 2 === 0 ? "#a81e2a" : "#f5f2ea"} />
          ))}
          <rect x={0} y={0} width={92} height={50} fill="#1d4a8a" stroke={INK} strokeWidth={2} />
          {Array.from({ length: 4 }, (_, r) =>
            Array.from({ length: 6 }, (_, c) => (
              <path key={`${r}-${c}`} d={starPath(11 + c * 14, 9 + r * 11, 5, 2.1)} fill="#ffffff" />
            )),
          )}
        </svg>
      </div>
    </div>
  );
};

/** Peti kayu 2D (foreground S7/S12): peti + jeruji atas. */
const Crate2D: React.FC<{ x: number; y: number; w?: number; tilt?: number }> = ({ x, y, w = 220, tilt = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.8, transform: `rotate(${tilt}deg)`, zIndex: 6 }}>
    <svg width={w} height={w * 0.8} viewBox="0 0 200 160" style={{ display: "block" }}>
      <rect x={14} y={20} width={172} height={124} rx={6} fill="#8a6238" stroke={INK} strokeWidth={4} />
      <path d="M14,62 L186,62 M14,104 L186,104" stroke="#5a3a20" strokeWidth={3} />
      <path d="M60,20 L60,144 M140,20 L140,144" stroke="#5a3a20" strokeWidth={3} />
      <path d="M14,20 L186,144 M186,20 L14,144" stroke="#6a4a2a" strokeWidth={4} />
      <circle cx={30} cy={36} r={4} fill={INK} /><circle cx={170} cy={36} r={4} fill={INK} />
      <circle cx={30} cy={128} r={4} fill={INK} /><circle cx={170} cy={128} r={4} fill={INK} />
    </svg>
  </div>
);

const Scene1: React.FC<{ local: number }> = ({ local }) => {
  // Hook: Lucas BESAR di kiri, Mason di kanan, peta Strip mini di
  // foreground bawah (motif yang akan diperebutkan). Mason menoleh ke
  // Lucas saat menunjuk (headTilt snap f60-72).
  const tilt = interpolate(local, [60, 72], [0, 6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={620} scale={1.45} />
      <BeanHead x={60} y={620} scale={1.45} kind="lucas" pose="cross" expr="stern" local={local} lean={3} headTilt={0} />
      <ContactShadow x={640} y={640} scale={1.35} />
      {/* Mason menunjuk KE Lucas (pose "point" + flip = lengan ke kiri;
          QA ronde 1: "pointL" + flip justru mengarah ke tepi kanan frame). */}
      <BeanHead x={640} y={640} scale={1.35} kind="mason" pose="point" expr="angry" local={local} lean={-3} headTilt={tilt} flip />
      <MapCard2D x={390} y={1560} w={300} tilt={2} />
      <Crate2D x={110} y={1620} w={220} tilt={-3} />
    </AbsoluteFill>
  );
};

const Scene2: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta tua Mitchell (OldMapFrame di Video52, bukan di sini). */}
  </AbsoluteFill>
);

const Scene3: React.FC<{ local: number }> = ({ local }) => {
  // Dua surveyor menggambar garis: Harris (oranye) di kiri, Fulton
  // (biru) di kanan; LinesDraw2D di atas menunjukkan kedua garis
  // tumbuh. Surveyor kiri menunjuk garisnya (point f50).
  return (
    <AbsoluteFill>
      <LinesDraw2D x={90} y={280} local={local} w={900} />
      <ContactShadow x={80} y={980} scale={1.3} />
      <BeanHead x={80} y={980} scale={1.3} kind="surveyor" pose="point" expr="stern" local={local} lean={3} headTilt={-4} />
      <ContactShadow x={640} y={980} scale={1.3} />
      {/* Surveyor kanan menunjuk KE papan (pose "point" + flip = lengan
          ke kiri; QA ronde 1: "pointL" + flip mengarah ke tepi kanan). */}
      <BeanHead x={640} y={980} scale={1.3} kind="surveyor" pose="point" expr="stern" local={local} lean={-3} headTilt={4} flip />
    </AbsoluteFill>
  );
};

const Scene4: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Strip utama (MapFrame di Video52, bukan di sini). */}
  </AbsoluteFill>
);

const Scene5: React.FC<{ local: number }> = ({ local }) => {
  // Lucas 54 vs Mason 23: berhadapan; kartu umur muncul (Lucas f30,
  // Mason f50); Mason mengangkat tangan bersemangat f60; Lucas
  // mengangguk pelan f80.
  const masonPose = local >= 60 ? "raise" : "stand";
  const tilt = interpolate(local, [80, 92], [0, -4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      {/* Kartu umur y 270 (QA ronde 1: kartu di y 300 menabrak kata beat). */}
      <AgeCard2D x={110} y={270} local={local} age="54" color="#2a2a32" label="LUCAS — OHIO" delay={30} />
      <AgeCard2D x={750} y={270} local={local} age="23" color={LAKE_BLUE} label="MASON — MICHIGAN" delay={50} />
      <ContactShadow x={60} y={620} scale={1.45} />
      <BeanHead x={60} y={620} scale={1.45} kind="lucas" pose="stand" expr="stern" local={local} lean={3} headTilt={tilt} />
      <ContactShadow x={640} y={620} scale={1.35} />
      <BeanHead x={640} y={620} scale={1.35} kind="mason" pose={masonPose} expr="smile" local={local} lean={-3} headTilt={-4} flip />
      <MapCard2D x={390} y={1560} w={300} tilt={-2} />
    </AbsoluteFill>
  );
};

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // Anggaran: Lucas menghitung koin di kiri, Mason menunjuk
  // tumpukannya di kanan; tumpukan Michigan tumbuh lebih tinggi.
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={620} scale={1.4} />
      <BeanHead x={60} y={620} scale={1.4} kind="lucas" pose="stand" expr="stern" local={local} lean={4} headTilt={4} />
      <ContactShadow x={640} y={620} scale={1.35} />
      <BeanHead x={640} y={620} scale={1.35} kind="mason" pose="point" expr="smile" local={local} lean={-4} headTilt={-4} flip />
      {/* Tumpukan uang di DEPAN kaki (foreground) supaya terbaca penuh;
          QA ronde 1: tumpukan di belakang kaki nyaris tak terbaca.
          QA final: x=60 supaya tumpukan Ohio di samping Lucas (bukan
          tepat di sumbu badannya) dan Michigan di celah tengah. */}
      <MoneyStacks2D x={60} y={1100} local={local} />
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // Milisi berbaris di seberang Maumee: Bell + 2 Ohio di kiri (oranye
  // panji), Brown + 2 Michigan di kanan (biru); walk kanan-lalu-kiri,
  // badan maju 25 px, stagger 6 f. Kamera TANPA pan lateral.
  const marchX = interpolate(local, [0, 124], [0, 25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tilt = interpolate(local, [90, 102], [0, -8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <US24Flag2D x={60} y={900} local={local} s={0.9} />
      <ContactShadow x={80 + marchX} y={680} scale={1.3} />
      <BeanHead x={80 + marchX} y={680} scale={1.3} kind="bell" pose="walk" expr="stern" local={local + 6} lean={3} />
      <ContactShadow x={380 + marchX} y={600} scale={1.5} />
      <BeanHead x={380 + marchX} y={600} scale={1.5} kind="bell" pose="walk" expr="stern" local={local} lean={-4} headTilt={tilt} />
      <ContactShadow x={670 + marchX} y={690} scale={1.25} />
      <BeanHead x={670 + marchX} y={690} scale={1.25} kind="brown" pose="walk" expr="stern" local={local + 12} lean={-3} />
      <Crate2D x={60} y={1600} w={220} tilt={4} />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // Phillips Corners: Brown menembakkan musket ke UDARA (laras ke
  // langit f40, asap naik); dua surveyor menyerah (surrender f70);
  // Two Stickney menunjukkan penknife kecil sekilas (f120-160);
  // Wood memegangi sisi (clutch), ekspresi kaget -> lega f140.
  // TANPA darah, TANPA tusukan grafis, TANPA kilat.
  const woodExpr = local >= 140 ? "smile" : local >= 100 ? "shock" : "worried";
  return (
    <AbsoluteFill>
      {/* QA ronde 1: 4 karakter berdesakan, surveyor tertutup Wood.
          Disebar + dikecilkan supaya semua wajah terlihat. */}
      <ContactShadow x={40} y={660} scale={1.2} />
      <BeanHead x={40} y={660} scale={1.2} kind="brown" pose="musketUp" expr="angry" local={local} lean={4} headTilt={-6} />
      {/* Asap di ujung laras musket Brown: laras (SVG 291,17, rotate -14)
          -> layar (389,680) pada x=40/y=660/scale 1.2 (QA ronde 1: asap
          200 px di atas laras). */}
      <MusketSmoke2D x={389} y={750} local={local} at={40} />
      <ContactShadow x={280} y={720} scale={1.05} />
      <BeanHead x={280} y={720} scale={1.05} kind="surveyor" pose="surrender" expr="worried" local={local} lean={3} headTilt={6} />
      <ContactShadow x={730} y={680} scale={1.15} />
      <BeanHead x={730} y={680} scale={1.15} kind="stickney" pose="stand" expr="angry" local={local} lean={-4} headTilt={-6} flip />
      {/* Penknife di tangan kiri Stickney (SVG 107,336 -> layar ~853,1066). */}
      <Penknife2D x={830} y={1030} local={local} at={120} dur={40} />
      <ContactShadow x={480} y={640} scale={1.3} />
      <BeanHead x={480} y={640} scale={1.3} kind="wood" pose="clutch" expr={woodExpr} local={local} lean={-3} headTilt={0} />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = ({ local }) => {
  // Sidang tengah malam: hakim di tengah (stern -> smile f100 saat
  // sidang selesai tanpa korban); panitera di kiri memegang topi
  // tinggi berisi risalah; kartu FIRED untuk Mason di kanan.
  const judgeExpr = local >= 100 ? "smile" : "stern";
  const tilt = interpolate(local, [60, 72], [0, 6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ClerkHat2D x={120} y={1150} local={local} w={260} />
      <ContactShadow x={80} y={680} scale={1.3} />
      <BeanHead x={80} y={680} scale={1.3} kind="surveyor" pose="stand" expr="stern" local={local} lean={4} headTilt={tilt} />
      <ContactShadow x={360} y={600} scale={1.5} />
      <BeanHead x={360} y={600} scale={1.5} kind="judge" pose="stand" expr={judgeExpr} local={local} lean={-3} headTilt={0} />
      <ContactShadow x={680} y={660} scale={1.25} />
      <BeanHead x={680} y={660} scale={1.25} kind="mason" pose="stand" expr="worried" local={local} lean={-5} headTilt={-6} flip />
      <AgeCard2D x={700} y={300} local={local} age="FIRED" color="#a81e2a" label="MASON — AUG 29, 1835" delay={20} />
    </AbsoluteFill>
  );
};

const Scene10: React.FC<{ local: number }> = ({ local }) => {
  // Tukar guling: kartu Frostbitten Convention di atas; Mason
  // menandatangani (lean + headTilt f60); Lucas mengangguk di sisi.
  const tilt = interpolate(local, [60, 72], [0, -6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <TradeCard x={160} y={260} local={local} w={760} />
      <ContactShadow x={80} y={780} scale={1.2} />
      <BeanHead x={80} y={780} scale={1.2} kind="lucas" pose="stand" expr="stern" local={local} lean={4} headTilt={tilt} />
      <ContactShadow x={400} y={720} scale={1.45} />
      <BeanHead x={400} y={720} scale={1.45} kind="mason" pose="stand" expr="stern" local={local} lean={-4} headTilt={-4} />
      <ContactShadow x={720} y={780} scale={1.2} />
      <BeanHead x={720} y={780} scale={1.2} kind="surveyor" pose="stand" expr="smile" local={local} lean={-4} flip />
    </AbsoluteFill>
  );
};

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // Twist: TwistText 3 baris; Mason snap senyum lebar (laugh f50);
  // Lucas menoleh kaget (headTilt f70); bongkahan tembaga di bawah.
  // S11 hanya 25 f (f1735-1759): snap lebih awal (dulu f50 / f70-82
  // untuk shot 89 f — tak pernah terjadi di shot 25 f).
  const masonExpr = local >= 12 ? "laugh" : "smile";
  const tilt = interpolate(local, [16, 22], [0, -8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <TwistText local={local} />
      <CopperNuggets2D x={330} y={1150} local={local} />
      <ContactShadow x={400} y={700} scale={1.5} />
      <BeanHead x={400} y={700} scale={1.5} kind="mason" pose="raise" expr={masonExpr} local={local} lean={-4} headTilt={-4} />
      <ContactShadow x={80} y={780} scale={1.2} />
      <BeanHead x={80} y={780} scale={1.2} kind="lucas" pose="stand" expr="shock" local={local} lean={4} headTilt={tilt} />
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => {
  // End card: Mason bersorak (raise) + Lucas + peta Strip + bendera AS
  // 24 bintang + EndCard (History Rush + judul).
  const masonExpr = local >= 25 ? "laugh" : "smile";
  return (
    <AbsoluteFill>
      {/* Bendera dinaikkan (y 900->680) supaya tiang mengisi langit
          kosong di antara EndCard dan kepala karakter (QA ronde 1). */}
      <US24Flag2D x={60} y={680} local={local} s={0.9} />
      <US24Flag2D x={800} y={680} local={local} s={0.9} />
      {/* Lucas/Mason disebar (QA ronde 1: kepala saling menutup). */}
      <ContactShadow x={420} y={850} scale={1.25} />
      <BeanHead x={420} y={850} scale={1.25} kind="mason" pose="raise" expr={masonExpr} local={local} lean={-5} headTilt={-4} />
      <ContactShadow x={120} y={900} scale={1.1} />
      <BeanHead x={120} y={900} scale={1.1} kind="lucas" pose="raise" expr="smile" local={local} lean={4} />
      {/* Kartu peta dinaikkan (y 1240->1150) supaya "468 SQ MI" tidak
          tertutup karaoke frasa terakhir (QA final: karaoke menutupi
          teks kartu di f1780). */}
      <MapCard2D x={650} y={1150} w={320} tilt={-8} />
      <EndCard local={local} />
    </AbsoluteFill>
  );
};
const SCENES: React.FC<{ local: number }>[] = [
  Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9, Scene10, Scene11, Scene12,
];

/** Span adegan = SHOTS di story.ts (onset PROVISIONAL).
 *  scene index 0-based; story.ts scene 1-based. */
const SCENE_SPANS: [number, number][] = SHOTS.map((s) => [s.startFrame, s.endFrame] as [number, number]);

const sceneFromFrame = (frame: number): number => {
  const s = shotAt(frame);
  return s.scene - 1;
};

/** Label tahun + tempat per adegan (BEAT_LABELS di story.ts). */
const BEAT_LABEL_TEXT: Record<number, string> = Object.fromEntries(BEAT_LABELS.map((b) => [b.scene - 1, b.text]));

/** SATU kata kunci BESAR per beat (aturan @tauugaksih): scene ->
 *  kata, local awal tampil, durasi (frame). S2 peta tua (judul +
 *  legenda di dalam OldMapFrame); S3 papan garis (label di dalam
 *  LinesDraw2D); S4 peta utama (judul + legenda di dalam MapFrame);
 *  S10 kartu tukar guling (gantinya); S11 teks twist (TwistText
 *  gantinya); S12 end card. */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number; left?: number; width?: number }> = {
  0: { word: "$615,000", at: 0, dur: 236, fontSize: 110, left: 0, width: 780 },
  4: { word: "54 vs 23", at: 0, dur: 180, fontSize: 110, top: 430 },
  5: { word: "$615,000", at: 0, dur: 155, fontSize: 110 },
  6: { word: "600 vs 1,000", at: 0, dur: 128, fontSize: 80 },
  7: { word: "WOOD SURVIVED", at: 0, dur: 253, fontSize: 72 },
  8: { word: "NOBODY HAD DIED", at: 0, dur: 164, fontSize: 64, top: 470 },
};

export const Video52: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showOldMap = scene === 1;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showLabel = !showMap && !showOldMap && local < 150;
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
  // kiri-kanan. TIDAK ADA camera shake saat tembakan S8.
  const smootherstep = (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * x * (x * (x * 6 - 15) + 10);
  };
  // CAMS[scene] = {z0, z1, x0, x1, y0, y1}: zoom + pan awal->akhir.
  // Maksud tiap gerakan:
  // S1 hook: punch ke Lucas/Mason lalu naik pelan ke peta + kata $615,000.
  // S2 peta tua: dolly sangat pelan ke peta (tanpa pan).
  // S3: dolly ke papan garis, pan kanan kecil mengikuti garis Fulton.
  // S4 peta utama: dolly sangat pelan ke peta (tanpa pan).
  // S5: dolly ke tengah antara Lucas dan Mason (tanpa pan).
  // S6: dolly ke tumpukan uang, pan kanan kecil ke tumpukan Michigan.
  // S7: dolly ke barisan berbaris, TANPA pan lateral (jalan kaki).
  // S8: dolly ke Wood (tanpa pan lateral, TANPA shake).
  // S9: dolly ke topi panitera (tanpa pan).
  // S10: dolly ke kartu tukar guling, pan kiri kecil ke inset UP.
  // S11: push-in ke Mason yang bersorak (tanpa pan).
  // S12: dolly ke Mason + bendera, naik pelan (tanpa pan lateral).
  const CAMS: { z0: number; z1: number; x0: number; x1: number; y0: number; y1: number }[] = [
    { z0: 1, z1: 1.185, x0: 0, x1: 0, y0: 0, y1: -12 },
    { z0: 1.02, z1: 1.05, x0: 0, x1: 0, y0: 0, y1: 0 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.05, x0: 0, x1: 0, y0: 0, y1: 0 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: -8, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
  ];
  const SCENE_LEN = [236, 193, 145, 162, 180, 155, 128, 253, 164, 119, 25, 40];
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
  // S7 jalan kaki: lateral NOL + vertikal NOL, hanya dolly. S8 halus,
  // tanpa shake (smootherstep). Zoom/pan CSS di bawah TIDAK diubah —
  // framing + karakter + peta tetap.
  const drift = {
    x: scene === 6 ? 0 : -Math.sign(cam.x1 - cam.x0) * 0.35 * t,
    y: scene === 6 ? 0 : -((cam.y1 - cam.y0) / 12) * 0.12 * t,
    z: -0.5 * t,
  };

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bw = BEAT_WORDS[scene];
  // S2 seluruhnya peta tua (judul + legenda di dalam OldMapFrame).
  // S4 seluruhnya peta utama (judul + legenda di dalam MapFrame).
  const showBeatWord = !!bw && !showMap && !showOldMap && local >= bw.at && local < bw.at + bw.dur;

  const Current = SCENES[scene];
  const bg = scene === 1 ? "#e8d5a8" : scene === 3 ? "#e8d5a8" : scene === 8 ? "#0e1a3a" : "#2f6fb8";
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, transformOrigin: "50% 55%" }}>
        <World3D scene={scene} local={local} drift={drift} />
        {!showMap && !showOldMap && <Current local={local} />}
        {showMap && <MapFrame local={frame - MAP_A} />}
        {showOldMap && <OldMapFrame local={local} />}
      </div>
      {showLabel && label && <DateLabel text={label} />}
      {showBeatWord && bw && <BeatWord word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} left={bw.left} width={bw.width} />}
      {phrase && <KaraokeText phrase={phrase.phrase} />}
    </AbsoluteFill>
  );
};
