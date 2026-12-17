// "Video50": Aroostook War, History Rush #24.
// "America and Britain Almost Went to War. Over Trees."
// 12 adegan (span onset TERUKUR WhisperX di story.ts), 3 beat, 2 lokasi
// (hutan perbatasan Maine-New Brunswick + Washington DC 1842).
// 1783: Traktat Paris menggambar perbatasan dengan kata kabur
// "highlands"; AS dan Inggris sama-sama mengklaim hutan pinus putih
// yang sama. Pinus putih = tiang kapal perang; penebang kedua sisi
// menebang pohon yang sama musim dingin 1838-39. 29 Des 1838 Battle
// of Caribou: beruang hitam menyerang penebang, pihak Inggris menembak
// beruang itu, Amerika menembak balik dan meleset — tidak ada manusia
// terluka. Feb 1839 McIntire ditangkap dan dibawa dalam rantai ke
// Woodstock. Maine kirim 10.000 milisi; Kongres mengesahkan 50.000
// tentara + $10 juta; Inggris berbaris dari Quebec. 21 Mar 1839 Scott
// dan Harvey menyepakati gencatan. 9 Agu 1842 Webster-Ashburton Treaty
// membagi hutan 7.015 vs 5.012 mil persegi. Satu-satunya korban
// tembakan adalah beruang; julukan "Pork and Beans War" diciptakan
// sejarawan Thomas LeDuc pada 1947.
// Fakta terverifikasi di RESEARCH-BRIEF.md. BENDERA 1839: AS 26
// bintang, Union Jack 1801; JANGAN bendera Kanada daun maple.
// KARAKTER: yankee (flanel oranye kotak-kotak + jenggot + topi wol +
// kapak), brit (mantel hijau gelap + topi bulu, penebang New
// Brunswick), mcintire (mantel cokelat + topi tinggi + rantai),
// scott (seragam jenderal AS biru + epaulet emas + bicorne), harvey
// (mantel merah Inggris + epaulet emas + bicorne), soldier (mantel
// biru milisi + topi forage + musket). BERUANG: komponen BearSVG
// terpisah (quadruped, bukan bean-head).
// NADA: perang absurd yang tidak pernah terjadi, boleh ringan; twist
// akhir bisa dikutip. GERAK: ENERGETIC (MOTION.md — ease-out-expo,
// 100-250 ms, overshoot 15-30% di pop). ATURAN KEJELASAN GERAK (bill
// 1 Des 2026, MENGIKAT): setiap gerakan JELAS dan bermaksud. Jalan =
// kaki naik-turun bergantian DAN badan maju jelas. Menebang = kapak
// naik lalu ayun ke bawah + serpihan terlempar. Snap ekspresi =
// mata/mulut berubah seketika dan besar. Prop = arah + tujuan
// kelihatan. LARANGAN KERAS: TIDAK ADA sin(local*...) bebas pada
// badan atau kepala; kepala hanya menoleh ke arah yang jelas; TIDAK
// ADA loop kedip idle; TIDAK ADA pointPump. KAMERA GLIDING 90% (bill
// 4 Des 2026): tiap shot kamera bergerak pelan dan halus sepanjang
// shot (smootherstep dolly-in + pan kecil bermaksud), bukan
// locked-off. S1 hook tetap punch cepat 1->1.16 dalam 10 f lalu
// creep pelan; S11 twist push-in 1.02->1.08. Zoom dijaga 1.02-1.19
// dan pan maks 16 px supaya tepi frame tetap tertutup dan
// kepala/prop tidak terpotong. ADEGAN JALAN KAKI (S7, S8): panX = 0,
// kamera JANGAN drift kiri-kanan. Motif yang diulang: BERUANG HITAM
// (S5 insiden -> S11 twist) + BATANG PINUS PUTIH (S1 hutan -> S4
// gelondongan -> S12 hutan yang dibagi). Palet komplementer
// KONSISTEN: biru es/salju lawan oranye hangat (flanel, lentera,
// api unggun). VISUAL (VISUAL-COMPARISON.md): TIDAK ADA Parapet /
// pita gelap di dasar frame; foreground organik; salju TERANG.
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3).
// TOTAL_FRAMES = 1800. world3d.tsx v50 SUDAH ADA — file ini HANYA
// memakai export World3D-nya, tidak menulis ulang dunianya.

import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { KARAOKE } from "./karaoke";
import { World3D } from "./world3d";
import { BEAT_LABELS, MAP_A, MAP_B, PHOTO_A, SHOTS, shotAt } from "./story";

const INK = "#241726"; // plum ink, bean-head canon (v01/toon.ts)
const SKIN = "#ffe2c2";
const SKIN_SHADE = "#f0c09e";
const MOUTH_DARK = "#5a1e28";
const YANKEE_GOLD = "#d8b25a"; // kancing kuningan Yankee
const FLANNEL_DARK = "#8a2a0e";
const SCOTT_GOLD = "#d8b25a"; // epaulet emas Scott
const HARVEY_GOLD = "#d8b25a"; // epaulet emas Harvey
const AXE_HEAD = "#4a4a52"; // kepala kapak baja
const AXE_EDGE = "#d8dce2"; // mata kapak tajam
const TROUSER = "#4a3826";
const TROUSER_DARK = "#33261a";
const BOOT = "#3a2a1a";
const SWEAT = "#9fd4ff";
const MUSKET_WOOD = "#6a4a2a";
// Easing ENERGETIC (MOTION.md): ease-out-expo, overshoot di pop.
const ENERGETIC = Easing.out(Easing.exp);

/* ------------------------------------------------------------------ */
/* Character: BEAN-HEAD (basis v49/Video49.tsx + v01/toon.ts).         */
/* Kotak natural 360 x 520 (kaki menapak y=500). Kepala bean 200x192   */
/* = 38% tinggi total. Badan ramping 130x190.                           */
/* Gerakan (aturan bill 27 Nov + 1 Des 2026): kaki jalan KANAN lalu    */
/* KIRI bergantian MENGANGKAT KE ATAS (vertikal, 12 f/langkah, lift    */
/* 32 px; wade 16 f/langkah, lift 38 px) + lutut menekuk jelas di     */
/* kaki yang terangkat; badan maju ke depan lewat                       */
/* x di Scene (bukan di komponen); bob berdiri = 0 (karakter diam      */
/* benar-benar diam); bob jalan hanya untuk pose "walk"/"wade".        */
/* Kepala HANYA menoleh ke arah yang jelas: headTilt dihitung scene   */
/* lewat interpolate (snap ke arah, lalu ditahan) — TIDAK ADA osilasi  */
/* sinus pada kepala. TIDAK ADA kedip idle, TIDAK ADA pointPump.       */
/* MULUT: bentuk tetap sesuai ekspresi, TIDAK PERNAH bergerak mengikuti */
/* narasi (aturan mulut bill 28 Nov). TIDAK ADA prop speaking.         */
/* ------------------------------------------------------------------ */

type CharKind = "yankee" | "brit" | "mcintire" | "scott" | "harvey" | "soldier";
type CharPose = "stand" | "surrender" | "walk" | "point" | "pointL" | "cross" | "carry" | "raise" | "chop" | "wade" | "shoot" | "duck" | "fall" | "ride" | "order" | "sit" | "write" | "holdScroll";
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
  // HIDUP (ronde perbaikan bill 29 Nov 19:07 WIB, "jangan kaku"):
  // lean = badan miring (derajat, putar di titik kaki supaya kaki
  // tetap menapak); headTilt = kepala menoleh ke arah yang jelas
  // (derajat, putar di leher — dihitung scene lewat interpolate,
  // BUKAN osilasi). Minimal 2 dari 4 (miring, siku/lutut tekuk,
  // kepala menoleh) di tiap pose karakter.
  lean?: number;
  headTilt?: number;
  // flip = menghadap kiri (cermin horizontal di dalam kotak).
  flip?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  kind = "yankee",
  pose = "stand",
  expr = "stern",
  local = 0,
  lean = 0,
  headTilt = 0,
  flip = false,
}) => {
  const uid = useId().replace(/:/g, "");
  const walking = pose === "walk" || pose === "wade";
  const stepLen = pose === "wade" ? 16 : 12;
  const stepIdx = Math.floor(local / stepLen);
  const stepT = (local % stepLen) / stepLen;
  // Lift kaki per langkah: amplop naik-turun SATU langkah (bukan
  // osilasi bebas) — kaki kanan lalu kiri bergantian mengangkat.
  const liftPhase = Math.sin(stepT * Math.PI);
  const LIFT = pose === "wade" ? 38 : 32;
  const leftLifting = stepIdx % 2 === 0;
  const liftL = walking && leftLifting ? LIFT * liftPhase : 0;
  const liftR = walking && !leftLifting ? LIFT * liftPhase : 0;
  // Bob berdiri = 0 (koreksi bill 27 Nov): karakter diam tidak boleh
  // bergoyang; bob hanya untuk pose jalan (walk/wade), terikat langkah.
  const bob = pose === "walk" ? -Math.abs(Math.sin(local * 0.26)) * 12 : pose === "wade" ? -liftPhase * 6 : 0;
  const armLiftL = walking && !leftLifting ? 6 * liftPhase : 0;
  const armLiftR = walking && leftLifting ? 6 * liftPhase : 0;

  const EX = 152;
  const EX2 = 208;
  const EY = 118;
  const MX = 180;
  const MY = 152;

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
        // mata "> <" (snap, seperti video referensi @tauugaksih)
        return (
          <>
            <path d={`M ${EX - 12} ${EY - 10} L ${EX + 12} ${EY} L ${EX - 12} ${EY + 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${EX2 + 12} ${EY - 10} L ${EX2 - 12} ${EY} L ${EX2 + 12} ${EY + 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case "laugh":
        // mata "^ ^" (snap)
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
        // mulut tertawa lebar + gigi kotak (snap, seperti video referensi)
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
  // "cross": lengan menyilang di dada. "drink": tangan kanan mengangkat
  // gelas ke mulut. "wade": tangan kanan menunjuk ke depan (ke tong),
  // kiri menjaga keseimbangan. "shoot": tangan kanan memegang musket
  // terangkat, kiri menopang. "duck": dua tangan menahan tanah.
  // "ride": tangan memegang kendali. "order": lengan kanan TERANGKAT
  // sampai local 40, lalu MENYAPU KE BAWAH (perintah tembak) — arah jelas.
  const ARM_L: Record<string, { d: string; hand: [number, number] }> = {
    carry: { d: "M115,228 Q95,280 150,315", hand: [150, 315] },
    pointL: { d: "M115,228 Q71,198 49,166", hand: [49, 166] },
    fall: { d: "M115,228 Q80,170 66,110", hand: [66, 110] },
    cross: { d: "M115,228 Q150,290 215,310", hand: [215, 310] },
    wade: { d: "M115,228 Q80,260 70,300", hand: [70, 300] },
    shoot: { d: "M115,228 Q160,222 205,206", hand: [205, 206] },
    duck: { d: "M115,228 Q80,280 60,320", hand: [60, 320] },
    ride: { d: "M115,228 Q95,280 150,315", hand: [150, 315] },
    order: { d: "M115,228 Q82,300 102,352", hand: [102, 352] },
    chop: { d: "M115,228 Q150,290 215,310", hand: [215, 310] },
    raise: { d: "M115,228 Q82,300 102,352", hand: [102, 352] },
    surrender: { d: "M115,228 Q60,160 48,80", hand: [48, 80] },
  };
  const ARM_R: Record<string, { d: string; hand: [number, number] }> = {
    carry: { d: "M245,228 Q265,280 210,315", hand: [210, 315] },
    point: { d: "M245,228 Q289,198 311,166", hand: [311, 166] },
    fall: { d: "M245,228 Q280,170 294,110", hand: [294, 110] },
    cross: { d: "M245,228 Q210,290 145,310", hand: [145, 310] },
    drink: { d: "M245,228 Q300,180 262,110", hand: [262, 110] },
    wade: { d: "M245,228 Q289,198 311,166", hand: [311, 166] },
    shoot: { d: "M245,228 Q290,212 305,196", hand: [305, 196] },
    duck: { d: "M245,228 Q280,280 300,320", hand: [300, 320] },
    ride: { d: "M245,228 Q265,280 210,315", hand: [210, 315] },
    raise: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
    surrender: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
    write: { d: "M245,228 Q290,260 285,300", hand: [285, 300] },
    chop: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
    holdScroll: { d: "M245,228 Q290,240 300,280", hand: [300, 280] },
  };
  const ORDER_UP = { d: "M245,228 Q300,160 312,80", hand: [312, 80] as [number, number] };
  const ORDER_DOWN = { d: "M245,228 Q292,262 312,312", hand: [312, 312] as [number, number] };
  const armL = ARM_L[pose] ?? { d: "M115,228 Q101,282 107,336", hand: [107, 336] as [number, number] };
  const armR = pose === "order" ? (local >= 40 ? ORDER_DOWN : ORDER_UP) : (ARM_R[pose] ?? { d: "M245,228 Q259,282 253,336", hand: [253, 336] as [number, number] });
  const armLPath = armL.d;
  const armLHand = armL.hand;
  const armRPath = armR.d;
  const armRHand = armR.hand;

  // Lutut menekuk (ronde hidup): pose berdiri yang miring (lean != 0)
  // menekuk satu lutut — kaki di sisi arah miring tertekuk (paha +
  // betis dua segmen), kaki lain lurus. Tidak berlaku untuk walk/wade/
  // fall/duck/ride yang sudah punya logika kaki sendiri.
  const dynamicPose = pose !== "walk" && pose !== "wade" && pose !== "fall" && pose !== "duck" && pose !== "ride" && pose !== "sit" && pose !== "write";
  const leftBent = dynamicPose && lean < 0;
  const rightBent = dynamicPose && lean > 0;
  // duck: badan turun 55 px (merunduk di balik tong).
  const duckShift = pose === "duck" ? 55 : 0;

  const bodyFill =
    kind === "yankee"
      ? "#c23a12"
      : kind === "brit"
        ? "#2e5a34"
        : kind === "mcintire"
          ? "#4a3220"
          : kind === "scott"
            ? "#1d3a5a"
            : kind === "harvey"
              ? "#a81e2a"
              : "#2a4a7a";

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
      {/* lean: putar di TITIK KAKI (180,500) di dalam kotak 360x520 —
          kaki tetap menapak di tanah saat badan miring. */}
      <div style={{ width: 360, height: 520, transform: `rotate(${lean}deg)`, transformOrigin: "180px 500px" }}>
      {/* svg 560 tinggi, viewBox mulai y=-40: ruang 40px di atas kepala
          untuk topi yang tinggi; marginTop -40 menjaga kaki tetap di
          koordinat yang sama (kaki di y=500 tak berubah). */}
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

        {/* kaki: celana panjang gelap + sepatu bot (semua karakter).
            Pose "fall": kaki direntang ke samping (meronta di udara).
            Pose "duck": dua lutut menekuk dalam. Pose "ride": kaki
            tertekuk menunggang (telapak terangkat ke perut kuda). */}
        {pose === "sit" || pose === "write" ? (
          // DUDUK (bug #1 Beer Flood): paha HORIZONTAL ke depan, lutut
          // menekuk jelas 90 derajat, betis vertikal ke bawah, kaki
          // menapak di lantai. Kursi digambar di scene.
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
        ) : pose === "ride" ? (
          <g>
            <line x1={160} y1={378} x2={186} y2={436} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={186} y2={436} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={186} y1={436} x2={158} y2={470} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={186} y1={436} x2={158} y2={470} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={138} y={462} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
            <line x1={200} y1={378} x2={218} y2={436} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={218} y2={436} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={218} y1={436} x2={198} y2={470} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={218} y1={436} x2={198} y2={470} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={180} y={462} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : leftBent ? (
          // Lutut kiri menekuk (pose miring): paha + betis dua segmen,
          // lutut maju ke depan, sepatu tetap menapak.
          <g>
            <line x1={160} y1={378} x2={176} y2={432} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={176} y2={432} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={176} y1={432} x2={162} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={176} y1={432} x2={162} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={143} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : walking && leftLifting && liftL > 4 ? (
          // Lutut menekuk jelas di kaki yang terangkat: paha ke depan,
          // betis ke bawah, sepatu terangkat lift penuh.
          <g>
            <line x1={160} y1={378} x2={180} y2={432} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={180} y2={432} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={180} y1={432} x2={164} y2={490 - liftL} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={180} y1={432} x2={164} y2={490 - liftL} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={145} y={484 - liftL} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : (
          <g transform={`translate(0 ${-liftL})`}>
            <line x1={160} y1={378} x2={pose === "fall" ? 135 : 157} y2={pose === "fall" ? 470 : 490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={pose === "fall" ? 135 : 157} y2={pose === "fall" ? 470 : 490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={pose === "fall" ? 116 : 138} y={pose === "fall" ? 464 : 484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        )}
        {rightBent ? (
          // Lutut kanan menekuk (pose miring ke kanan): paha + betis
          // dua segmen, lutut maju, sepatu tetap menapak.
          <g>
            <line x1={200} y1={378} x2={218} y2={432} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={218} y2={432} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={218} y1={432} x2={206} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={218} y1={432} x2={206} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={187} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : walking && !leftLifting && liftR > 4 ? (
          // Lutut menekuk jelas di kaki yang terangkat (kanan).
          <g>
            <line x1={200} y1={378} x2={220} y2={432} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={220} y2={432} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={220} y1={432} x2={204} y2={490 - liftR} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={220} y1={432} x2={204} y2={490 - liftR} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={185} y={484 - liftR} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : (
          <g transform={`translate(0 ${-liftR})`}>
            <line x1={200} y1={378} x2={pose === "fall" ? 225 : 203} y2={pose === "fall" ? 470 : 490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={pose === "fall" ? 225 : 203} y2={pose === "fall" ? 470 : 490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={pose === "fall" ? 206 : 184} y={pose === "fall" ? 464 : 484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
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
        {/* rim light (ronde hidup): garis cahaya hangat di tepi kanan
            badan — api unggun dari kanan di hampir semua adegan. */}
        <path d="M240,228 C246,278 242,330 230,372" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        {/* yankee: flanel oranye kotak-kotak + kancing kuningan + sabuk */}
        {kind === "yankee" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#1a1410" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={YANKEE_GOLD} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={YANKEE_GOLD} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={YANKEE_GOLD} stroke={INK} strokeWidth={2.5} />
            {/* flanel kotak-kotak: garis horizontal + vertikal */}
            <line x1={118} y1={240} x2={242} y2={240} stroke={FLANNEL_DARK} strokeWidth={5} opacity={0.8} />
            <line x1={118} y1={280} x2={242} y2={280} stroke={FLANNEL_DARK} strokeWidth={5} opacity={0.8} />
            <line x1={118} y1={320} x2={242} y2={320} stroke={FLANNEL_DARK} strokeWidth={5} opacity={0.8} />
            <line x1={150} y1={206} x2={150} y2={352} stroke={FLANNEL_DARK} strokeWidth={4} opacity={0.7} />
            <line x1={210} y1={206} x2={210} y2={352} stroke={FLANNEL_DARK} strokeWidth={4} opacity={0.7} />
            {/* kerah flanel + saku dada */}
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <rect x={200} y={250} width={26} height={30} rx={4} fill={FLANNEL_DARK} stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* brit: mantel hijau gelap + kemeja putih + kancing + sabuk */}
        {kind === "brit" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#1a1a22" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#3a2a18" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#3a2a18" stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <rect x={128} y={240} width={104} height={12} rx={6} fill="#c9b896" stroke={INK} strokeWidth={2.5} />
            <rect x={128} y={324} width={104} height={12} rx={6} fill="#c9b896" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* scott: seragam jenderal AS biru + kerah putih + epaulet emas + kancing */}
        {kind === "scott" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#0a1428" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={SCOTT_GOLD} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={SCOTT_GOLD} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={SCOTT_GOLD} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={128} cy={216} rx={16} ry={8} fill={SCOTT_GOLD} stroke={INK} strokeWidth={3} />
            <ellipse cx={232} cy={216} rx={16} ry={8} fill={SCOTT_GOLD} stroke={INK} strokeWidth={3} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* mcintire: mantel cokelat + rompi gelap + dasi + saku */}
        {kind === "mcintire" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#3a3a44" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
            {/* rompi gelap + dasi */}
            <path d="M172,210 L188,210 L184,300 L176,300 Z" fill="#241a14" stroke={INK} strokeWidth={3} />
            <rect x={200} y={250} width={26} height={30} rx={4} fill="#a8d8f0" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* harvey: mantel merah Inggris + epaulet emas + crossbelt putih + kancing */}
        {kind === "harvey" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#1a1a20" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={HARVEY_GOLD} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={HARVEY_GOLD} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={HARVEY_GOLD} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={128} cy={216} rx={16} ry={8} fill={HARVEY_GOLD} stroke={INK} strokeWidth={3} />
            <ellipse cx={232} cy={216} rx={16} ry={8} fill={HARVEY_GOLD} stroke={INK} strokeWidth={3} />
            {/* sabuk putih menyilang (crossbelt perwira Inggris) */}
            <path d="M138,206 L222,380" stroke="#f5f2ea" strokeWidth={12} strokeLinecap="round" />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "soldier" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#0a1428" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            {/* sabuk putih menyilang (milisi Maine) */}
            <path d="M138,206 L222,380" stroke="#f5f2ea" strokeWidth={12} strokeLinecap="round" />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* kepala bean — dibungkus grup headTilt: kepala menoleh ke
            arah yang jelas, putar di leher (180,195); topi + wajah
            ikut. headTilt dihitung scene (interpolate), BUKAN osilasi. */}
        <g transform={`rotate(${headTilt} 180 195)`}>
        <path
          d="M180,6 C235,6 278,48 278,100 C278,150 250,192 180,200 C110,192 82,150 82,100 C82,48 125,6 180,6 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={7}
          strokeLinejoin="round"
        />
        <g clipPath={`url(#head-${uid})`}>
          <path d="M252,36 C276,72 280,132 250,188 C264,140 264,82 252,36 Z" fill={SKIN_SHADE} opacity={0.7} />
        </g>
        {/* rim light kepala: garis cahaya hangat di tepi kanan kepala. */}
        <path d="M264,62 C278,100 274,150 244,184" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        <path d="M262,60 C276,100 272,150 238,182" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={0.55} />

        {/* topi per kind: yankee topi wol oranye; brit topi bulu hitam;
            mcintire topi tinggi; scott bicorne biru; harvey bicorne
            merah; soldier topi forage biru. */}
        {kind === "yankee" && (
          <>
            {/* topi wol oranye rajut + pom-pom */}
            <path d="M96,96 C92,40 130,10 180,10 C230,10 268,40 264,96 C250,52 230,38 180,38 C130,38 110,52 96,96 Z" fill="#e8641c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M96,96 Q180,66 264,96 L264,110 Q180,80 96,110 Z" fill="#c23a12" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={12} r={10} fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "brit" && (
          <>
            {/* topi bulu hitam (penebang New Brunswick) */}
            <path d="M96,96 C92,36 130,8 180,8 C230,8 268,36 264,96 C250,50 230,36 180,36 C130,36 110,50 96,96 Z" fill="#241a14" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M110,60 Q180,40 250,60" fill="none" stroke="#4a3a28" strokeWidth={3} />
          </>
        )}
        {kind === "scott" && (
          <>
            {/* bicorne biru gelap + trim emas (jenderal AS) */}
            <path d="M88,56 C88,20 130,6 180,6 C230,6 272,20 272,56 C246,34 214,26 180,26 C146,26 114,34 88,56 Z" fill="#14141a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M88,56 Q180,26 272,56 L272,66 Q180,40 88,66 Z" fill="#16283e" stroke={INK} strokeWidth={3} />
            <path d="M88,56 Q180,26 272,56" fill="none" stroke={SCOTT_GOLD} strokeWidth={3.5} strokeLinecap="round" />
            <circle cx={180} cy={34} r={8} fill={SCOTT_GOLD} stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "mcintire" && (
          <>
            {/* topi tinggi hitam (agen tanah Maine) */}
            <rect x={128} y={-6} width={104} height={64} rx={6} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <ellipse cx={180} cy={60} rx={100} ry={10} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <rect x={128} y={36} width={104} height={12} fill="#3a3a3a" stroke={INK} strokeWidth={2} />
          </>
        )}
        {kind === "harvey" && (
          <>
            {/* bicorne merah gelap + trim emas (perwira Inggris) */}
            <path d="M88,56 C88,20 130,6 180,6 C230,6 272,20 272,56 C246,34 214,26 180,26 C146,26 114,34 88,56 Z" fill="#5a1414" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M88,56 Q180,26 272,56 L272,66 Q180,40 88,66 Z" fill="#a81e2a" stroke={INK} strokeWidth={3} />
            <path d="M88,56 Q180,26 272,56" fill="none" stroke={HARVEY_GOLD} strokeWidth={3.5} strokeLinecap="round" />
            <circle cx={180} cy={34} r={8} fill={HARVEY_GOLD} stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "soldier" && (
          <>
            {/* topi forage biru (milisi Maine) */}
            <path d="M100,70 C100,30 135,12 180,12 C225,12 260,30 260,70 C240,50 210,44 180,44 C150,44 120,50 100,70 Z" fill="#16283e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={180} cy={70} rx={86} ry={9} fill="#0a1428" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={30} r={6} fill="#d8b25a" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
        {/* jenggot cokelat Yankee (di bawah mulut, bentuk tetap) */}
        {kind === "yankee" && (
          <path d="M138,158 Q180,148 222,158 Q222,196 180,204 Q138,196 138,158 Z" fill="#5a3a22" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        )}
        {sweat && (
          <ellipse cx={262} cy={92} rx={7} ry={11} fill={SWEAT} stroke={INK} strokeWidth={2.5} />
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
        {/* gulungan scroll di tangan kanan (pose holdScroll): kertas
            krem + 2 gulungan ujung + 3 garis tulisan, di tangan */}
        {pose === "holdScroll" && (
          <g>
            <rect x={272} y={252} width={68} height={52} rx={6} fill="#f5eeda" stroke={INK} strokeWidth={3.5} />
            <circle cx={272} cy={278} r={11} fill="#e8d5a8" stroke={INK} strokeWidth={3} />
            <circle cx={340} cy={278} r={11} fill="#e8d5a8" stroke={INK} strokeWidth={3} />
            <line x1={288} y1={266} x2={324} y2={266} stroke={INK} strokeWidth={2.5} />
            <line x1={288} y1={278} x2={324} y2={278} stroke={INK} strokeWidth={2.5} />
            <line x1={288} y1={290} x2={314} y2={290} stroke={INK} strokeWidth={2.5} />
          </g>
        )}
        {/* pena di tangan kanan (pose write) */}
        {pose === "write" && (
          <g transform="rotate(35 285 300)">
            <rect x={280} y={290} width={10} height={28} rx={3} fill="#1d4a8a" stroke={INK} strokeWidth={2.5} />
          </g>
        )}
        {/* KAPAK di tangan kanan (pose chop): gagang kayu + kepala baja.
            Ayun dalam 2 fase per 55 f: naik (local%55 0-20, sudut -60
            -> -50), ayun ke bawah (20-30, -50 -> +40), tahan (30-55).
            Sudut 0 = gagang tegak ke atas dari tangan (312,80). */}
        {pose === "chop" && (
          <g transform={`rotate(${(() => { const c = local % 55; return c < 20 ? -60 + (c / 20) * 10 : c < 30 ? -50 - ((c - 20) / 10) * 90 : 40; })()} 312 80)`}>
            <rect x={306} y={-40} width={13} height={122} rx={5} fill="#c9a05a" stroke={INK} strokeWidth={3} />
            <path d="M306,-40 L319,-40 L319,-8 L306,-8 Z" fill={AXE_HEAD} stroke={INK} strokeWidth={3} />
            <path d="M319,-40 Q342,-32 342,-16 Q342,-4 319,-8 Z" fill={AXE_EDGE} stroke={INK} strokeWidth={3} />
            <rect x={306} y={-40} width={13} height={10} fill={AXE_HEAD} stroke={INK} strokeWidth={2} />
          </g>
        )}
        {/* musket flintlock di tangan (pose shoot): dipegang setinggi
            BAHU/DADA, DI BAWAH dagu (dagu y~200), laras miring ke
            atas-kanan; moncong kotak (357,166) — kilat moncong digambar
            scene di posisi absolut yang sama. Laras TIDAK PERNAH
            melintasi wajah. */}
        {pose === "shoot" && (
          <g transform="rotate(-25 275 210)">
            <rect x={195} y={200} width={170} height={11} rx={3} fill="#2a2a26" stroke={INK} strokeWidth={3} />
            <rect x={195} y={206} width={62} height={19} rx={4} fill={MUSKET_WOOD} stroke={INK} strokeWidth={3} />
            <rect x={250} y={198} width={16} height={15} rx={2} fill="#d8b25a" stroke={INK} strokeWidth={2.5} />
            <circle cx={368} cy={205} r={5} fill="#2a2a26" stroke={INK} strokeWidth={2} />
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

/** Teks twist S11: tiga baris reveal bertahap (baris 2 +40,
 *  baris 3 +80 frame), ENERGETIC 250 ms tiap baris. */
const TwistText: React.FC<{ local: number }> = ({ local }) => {
  const r1 = interpolate(local, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const r2 = interpolate(local, [40, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const r3 = interpolate(local, [80, 88], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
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
      {line(r1, "THE ONLY CASUALTY")}
      {line(r2, "OF THE SHOOTING")}
      {line(r3, "WAS A BEAR.", 54)}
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
        America and Britain Almost Went to War. Over Trees.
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
  // ENERGETIC (MOTION.md): masuk dari bawah 20 px + scale 0.94 -> 1.06
  // -> 1 (overshoot), ease-out-expo, 8 frame.
  const enter = local < 8 ? interpolate(local, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC }) : 1;
  const pop = local < 14 ? interpolate(local, [8, 11, 14], [1, 1.06, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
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

/** Shot peta (S9, f1343-1499): Maine + New Brunswick + Sungai St. John
 *  + garis klaim merah AS / biru Inggris + garis akhir 1842 + angka
 *  pembagian 7.015 / 5.012 mil². Peta digambar dari nol (referensi
 *  bentuk: peta klaim perbatasan di RESEARCH-BRIEF.md). PETA MENGISI
 *  FRAME BESAR (pelajaran Video34): viewBox dipotong rapat;
 *  ketinggian SVG 1460 dari 1920. */
const MapOverlay: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const t = Math.max(0, local);
  const inE = (d: number) => interpolate(t, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#e8d5a8", zIndex: 5 }}>
      <div style={{ position: "absolute", top: 60, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 54, letterSpacing: 4, color: "#241726", textShadow: "3px 0 0 #ffffff, -3px 0 0 #ffffff, 0 3px 0 #ffffff, 0 -3px 0 #ffffff" }}>
        THE DISPUTED FOREST — 1839
      </div>
      <div style={{ position: "absolute", top: 150, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 110, letterSpacing: 10, color: "#1d4a8a", textShadow: "6px 0 0 #241726, -6px 0 0 #241726, 0 6px 0 #241726, 0 -6px 0 #241726, 0 10px 18px rgba(0,0,0,0.45)", opacity: inE(30), zIndex: 6 }}>
        TRUCE
      </div>
      <svg viewBox="0 0 1080 1500" style={{ position: "absolute", top: 280, left: 0, width: 1080, height: 1500, opacity: inE(0) }}>
        {/* tanah: Maine (kanan bawah) + New Brunswick (kiri atas) */}
        <rect x={0} y={0} width={1080} height={1500} fill="#d8cba8" />
        {/* Sungai St. John: mengalir dari Quebec (atas) mengelilingi Maine utara */}
        <path d="M700,0 C660,180 520,300 420,420 C330,520 300,700 340,900 C370,1060 320,1250 260,1500" fill="none" stroke="#2f8ab8" strokeWidth={26} strokeLinecap="round" />
        <path d="M700,0 C660,180 520,300 420,420 C330,520 300,700 340,900 C370,1060 320,1250 260,1500" fill="none" stroke="#7ec8e8" strokeWidth={12} strokeLinecap="round" />
        {/* Sungai Aroostook: anak sungai ke arah timur */}
        <path d="M420,420 C560,460 700,520 830,600" fill="none" stroke="#2f8ab8" strokeWidth={16} strokeLinecap="round" />
        <path d="M420,420 C560,460 700,520 830,600" fill="none" stroke="#7ec8e8" strokeWidth={7} strokeLinecap="round" />
        {/* wilayah sengketa: arsir di antara dua garis klaim */}
        <path d="M180,180 L760,120 L900,700 L560,900 L240,760 Z" fill="#e8641c" opacity={0.12} />
        <path d="M180,180 L760,120 L900,700 L560,900 L240,760 Z" fill="none" stroke="#8a7a5a" strokeWidth={3} strokeDasharray="10 8" />
        {/* garis klaim AS (merah, utara) */}
        <path d="M180,180 L760,120 L900,700" fill="none" stroke="#1d4a8a" strokeWidth={9} strokeDasharray="26 16" strokeLinecap="round" opacity={inE(6)} />
        {/* garis klaim Inggris (biru, selatan) */}
        <path d="M240,760 L560,900 L900,700" fill="none" stroke="#c23a12" strokeWidth={9} strokeDasharray="26 16" strokeLinecap="round" opacity={inE(18)} />
        {/* garis akhir 1842 (solid gelap, di antara keduanya) */}
        <path d="M210,470 L640,500 L880,700" fill="none" stroke="#241726" strokeWidth={8} strokeLinecap="round" opacity={inE(30)} />
        {/* pinus di wilayah sengketa */}
        <g opacity={inE(12)}>
          <path d="M480,420 L500,360 L520,420 Z" fill="#2e7a2e" stroke="#241726" strokeWidth={3} strokeLinejoin="round" />
          <path d="M560,500 L580,440 L600,500 Z" fill="#2e7a2e" stroke="#241726" strokeWidth={3} strokeLinejoin="round" />
          <path d="M640,600 L660,540 L680,600 Z" fill="#2e7a2e" stroke="#241726" strokeWidth={3} strokeLinejoin="round" />
          <path d="M400,560 L420,500 L440,560 Z" fill="#358a34" stroke="#241726" strokeWidth={3} strokeLinejoin="round" />
        </g>
        {/* label wilayah */}
        <text x={880} y={1050} fontSize={34} fontWeight={900} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={4}>MAINE</text>
        <text x={880} y={1095} fontSize={24} fontWeight={800} fill="#8a7a5a" fontFamily="Poppins, sans-serif" textAnchor="middle">UNITED STATES</text>
        <text x={220} y={1040} fontSize={34} fontWeight={900} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={4}>NEW BRUNSWICK</text>
        <text x={220} y={1085} fontSize={24} fontWeight={800} fill="#8a7a5a" fontFamily="Poppins, sans-serif" textAnchor="middle">BRITAIN</text>
        <text x={540} y={90} fontSize={30} fontWeight={900} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={4}>QUEBEC</text>
        <text x={300} y={330} fontSize={28} fontWeight={900} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">DISPUTED FOREST</text>
        <text x={300} y={370} fontSize={22} fontWeight={800} fill="#8a7a5a" fontFamily="Poppins, sans-serif" textAnchor="middle">12,027 SQ MI</text>
        <text x={330} y={220} fontSize={24} fontWeight={800} fill="#1d4a8a" fontFamily="Poppins, sans-serif" textAnchor="middle" transform="rotate(-38 330 220)">ST. JOHN RIVER</text>
        <text x={500} y={445} fontSize={24} fontWeight={800} fill="#1d4a8a" fontFamily="Poppins, sans-serif" textAnchor="middle" transform="rotate(10 500 445)">AROOSTOOK RIVER</text>
        {/* legenda garis klaim */}
        <g opacity={inE(36)}>
          <line x1={80} y1={1230} x2={160} y2={1230} stroke="#1d4a8a" strokeWidth={8} strokeDasharray="18 10" />
          <text x={180} y={1240} fontSize={26} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif">AMERICAN CLAIM</text>
          <line x1={80} y1={1280} x2={160} y2={1280} stroke="#c23a12" strokeWidth={8} strokeDasharray="18 10" />
          <text x={180} y={1290} fontSize={26} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif">BRITISH CLAIM</text>
          <line x1={80} y1={1330} x2={160} y2={1330} stroke="#241726" strokeWidth={8} />
          <text x={180} y={1340} fontSize={26} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif">TREATY LINE 1842</text>
        </g>
        {/* kartu angka pembagian traktat */}
        <g opacity={inE(40)}>
          <rect x={560} y={1180} width={440} height={110} rx={12} fill="#f5f2ea" stroke="#1d4a8a" strokeWidth={5} />
          <text x={780} y={1230} fontSize={44} fontWeight={900} fill="#1d4a8a" fontFamily="Poppins, sans-serif" textAnchor="middle">7,015 SQ MI</text>
          <text x={780} y={1270} fontSize={26} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">TO AMERICA</text>
        </g>
        <g opacity={inE(52)}>
          <rect x={560} y={1310} width={440} height={110} rx={12} fill="#f5f2ea" stroke="#c23a12" strokeWidth={5} />
          <text x={780} y={1360} fontSize={44} fontWeight={900} fill="#c23a12" fontFamily="Poppins, sans-serif" textAnchor="middle">5,012 SQ MI</text>
          <text x={780} y={1400} fontSize={26} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">TO BRITAIN</text>
        </g>
        {/* kompas */}
        <g transform="translate(960 140)">
          <circle r={34} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
          <polygon points="0,-24 8,10 0,4 -8,10" fill="#c23a12" />
          <text y={-40} fontSize={22} fontWeight={900} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">N</text>
        </g>
      </svg>
    </div>
  );
};

/** Frame foto (S10, f1500-1623): peta klaim perbatasan Maine (PUBLIC
 *  DOMAIN, Wikimedia Commons File:MaineBoundaryDispute.jpg, 780x1102).
 *  Foto ini ADALAH peta klaim: garis biru = proposal Inggris, garis
 *  merah = proposal AS. Label jujur di layar: ini PETA klaim, BUKAN
 *  foto peristiwa (tidak ada foto dari 1839). */
const PhotoFrame: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#0e2438", zIndex: 5 }}>
    {/* cahaya dingin dari atas */}
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(120,180,220,0.35), rgba(14,36,56,0) 70%)" }} />
    <div
      style={{
        position: "absolute",
        left: 290,
        top: 220,
        width: 500,
        border: "10px solid #f5f2ea",
        boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
        transform: `scale(${interpolate(local, [0, 18], [0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC })})`,
        opacity: interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}
    >
      <img src={staticFile("maine-boundary-dispute.jpg")} alt="Boundary claims map of Maine and New Brunswick: blue line British proposal, red line American proposal" style={{ width: "100%", display: "block" }} />
    </div>
    <div style={{ position: "absolute", top: 1060, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
      BOUNDARY CLAIMS MAP
    </div>
    <div style={{ position: "absolute", top: 1140, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#e8d5a8" }}>
      Blue line: American proposal — Red line: British proposal
    </div>
    <div style={{ position: "absolute", top: 1220, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#9fc4e0" }}>
      Map: Public Domain, Wikimedia Commons
    </div>
    <div style={{ position: "absolute", top: 1300, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#9fc4e0" }}>
      No photograph of the 1839 events exists.
    </div>
    {/* motif batang pinus di bawah karaoke: isi bidang kosong bawah */}
    <Log2D x={390} y={1620} w={300} tilt={-3} />
  </div>
);

/** Gulungan scroll 2D besar (S2 motif traktat + S12 end card): kertas
 *  krem + 2 gulungan ujung + pita merah. */
const ScrollBig: React.FC<{ x: number; y: number; w?: number; tilt?: number }> = ({ x, y, w = 320, tilt = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.62, transform: `rotate(${tilt}deg)`, zIndex: 6 }}>
    <svg width={w} height={w * 0.62} viewBox="0 0 200 124" style={{ display: "block" }}>
      <rect x={18} y={14} width={164} height={96} rx={8} fill="#f5eeda" stroke={INK} strokeWidth={4} />
      <circle cx={18} cy={62} r={16} fill="#e8d5a8" stroke={INK} strokeWidth={4} />
      <circle cx={182} cy={62} r={16} fill="#e8d5a8" stroke={INK} strokeWidth={4} />
      <line x1={44} y1={38} x2={156} y2={38} stroke={INK} strokeWidth={3} />
      <line x1={44} y1={56} x2={156} y2={56} stroke={INK} strokeWidth={3} />
      <line x1={44} y1={74} x2={130} y2={74} stroke={INK} strokeWidth={3} />
      <path d="M100,92 L100,110" stroke="#a81e2a" strokeWidth={8} strokeLinecap="round" />
      <circle cx={100} cy={92} r={7} fill="#a81e2a" stroke={INK} strokeWidth={3} />
    </svg>
  </div>
);

/** Gelondongan pinus 2D (S1/S4/S11/S12): batang cokelat + ujung
 *  berlingkar + salju di atas. */
const Log2D: React.FC<{ x: number; y: number; w?: number; tilt?: number }> = ({ x, y, w = 300, tilt = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.42, transform: `rotate(${tilt}deg)`, zIndex: 6 }}>
    <svg width={w} height={w * 0.42} viewBox="0 0 200 84" style={{ display: "block" }}>
      <rect x={8} y={18} width={168} height={48} rx={10} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
      <path d="M8,34 L176,34 M8,50 L176,50" stroke="#4a3220" strokeWidth={3} />
      <path d="M60,18 L56,66 M120,18 L124,66" stroke="#4a3220" strokeWidth={2} />
      <ellipse cx={176} cy={42} rx={16} ry={24} fill="#e8c98a" stroke={INK} strokeWidth={4} />
      <ellipse cx={176} cy={42} rx={10} ry={15} fill="none" stroke="#a87c3f" strokeWidth={2.5} />
      <ellipse cx={176} cy={42} rx={4} ry={7} fill="none" stroke="#a87c3f" strokeWidth={2} />
      <path d="M8,18 L176,18 L176,26 Q120,20 60,26 Q30,22 8,26 Z" fill="#ffffff" stroke={INK} strokeWidth={2.5} />
    </svg>
  </div>
);

/** Tunggul pinus 2D (S2): tunggul + lingkaran tumbuh di atas. */
const Stump2D: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 260 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.55, zIndex: 5 }}>
    <svg width={w} height={w * 0.55} viewBox="0 0 200 110" style={{ display: "block" }}>
      <path d="M20,40 L180,40 L172,104 L28,104 Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} />
      <path d="M60,40 L56,104 M120,40 L124,104" stroke="#4a3220" strokeWidth={2.5} />
      <ellipse cx={100} cy={40} rx={80} ry={22} fill="#e8c98a" stroke={INK} strokeWidth={4} />
      <ellipse cx={100} cy={40} rx={58} ry={15} fill="none" stroke="#a87c3f" strokeWidth={2.5} />
      <ellipse cx={100} cy={40} rx={34} ry={9} fill="none" stroke="#a87c3f" strokeWidth={2.5} />
      <ellipse cx={100} cy={40} rx={12} ry={4} fill="none" stroke="#a87c3f" strokeWidth={2} />
      <path d="M20,40 Q100,26 180,40" fill="none" stroke="#ffffff" strokeWidth={4} />
    </svg>
  </div>
);

/** Api unggun 2D (S11): batu + kayu bersilang + api + panci kacang
 *  di atas tripod + uap. Api berkedip pelan (sin kecil hanya pada
 *  api, bukan pada badan karakter). */
const Campfire2D: React.FC<{ x: number; y: number; local: number; s?: number }> = ({ x, y, local, s = 1 }) => {
  const fl = 1 + Math.sin(local * 0.15) * 0.08;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 340 * s, height: 300 * s, zIndex: 6 }}>
      <svg width={340 * s} height={300 * s} viewBox="0 0 340 300" style={{ display: "block" }}>
        {/* tripod */}
        <line x1={120} y1={20} x2={90} y2={200} stroke="#3a2a18" strokeWidth={8} strokeLinecap="round" />
        <line x1={220} y1={20} x2={250} y2={200} stroke="#3a2a18" strokeWidth={8} strokeLinecap="round" />
        <line x1={170} y1={20} x2={170} y2={60} stroke="#3a2a18" strokeWidth={8} strokeLinecap="round" />
        {/* panci kacang menggantung */}
        <ellipse cx={170} cy={88} rx={52} ry={30} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
        <ellipse cx={170} cy={80} rx={44} ry={12} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
        <circle cx={150} cy={78} r={7} fill="#c9a95a" stroke={INK} strokeWidth={2} />
        <circle cx={170} cy={82} r={7} fill="#c9a95a" stroke={INK} strokeWidth={2} />
        <circle cx={190} cy={78} r={7} fill="#c9a95a" stroke={INK} strokeWidth={2} />
        {/* uap naik */}
        <path d="M150,60 Q140,40 150,22" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        <path d="M190,60 Q200,40 190,22" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        {/* batu melingkar */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return <circle key={i} cx={170 + Math.cos(a) * 110} cy={240 + Math.sin(a) * 22} r={20} fill="#b8ab90" stroke={INK} strokeWidth={3} />;
        })}
        {/* kayu bersilang */}
        <line x1={80} y1={250} x2={260} y2={210} stroke="#6a4a2a" strokeWidth={16} strokeLinecap="round" />
        <line x1={260} y1={250} x2={80} y2={210} stroke="#5a3a20" strokeWidth={16} strokeLinecap="round" />
        {/* api: 3 lidah, berkedip pelan */}
        <g transform={`translate(170 210) scale(${fl} 1)`}>
          <path d="M0,0 Q-34,-50 0,-95 Q34,-50 0,0 Z" fill="#e8641c" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M0,-10 Q-18,-44 0,-72 Q18,-44 0,-10 Z" fill="#ffd94a" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        </g>
        {/* bara */}
        <circle cx={150} cy={235} r={8} fill="#e8641c" stroke={INK} strokeWidth={2} />
        <circle cx={190} cy={238} r={7} fill="#ffd94a" stroke={INK} strokeWidth={2} />
      </svg>
    </div>
  );
};

/** BERUANG HITAM 2D (motif berulang S5/S6/S11/S12): quadruped hitam
 *  dengan moncong cokelat + telinga bulat. Pose: "rear" (berdiri di
 *  kaki belakang), "walk" (empat kaki, kaki naik-turun bergantian),
 *  "sit" (duduk), "fall" (terbaring telentang, kaki ke atas, mata X). */
const BearSVG: React.FC<{ x: number; y: number; s?: number; pose?: "rear" | "walk" | "sit" | "fall"; local?: number; flip?: boolean }> = ({ x, y, s = 1, pose = "walk", local = 0, flip = false }) => {
  const walking = pose === "walk";
  const stepLen = 14;
  const stepIdx = Math.floor(local / stepLen);
  const stepT = (local % stepLen) / stepLen;
  const liftPhase = Math.sin(stepT * Math.PI);
  const leftLifting = stepIdx % 2 === 0;
  const liftF = walking && leftLifting ? 14 * liftPhase : 0;
  const liftB = walking && !leftLifting ? 14 * liftPhase : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 400 * s, height: 300 * s, transform: flip ? "scaleX(-1)" : undefined, zIndex: 6 }}>
      <svg width={400 * s} height={300 * s} viewBox="0 0 400 300" style={{ display: "block" }}>
        {pose === "fall" ? (
          /* terbaring telentang di salju: badan horizontal, keempat kaki
           * ke atas, kepala di kanan dengan telinga + moncong cokelat,
           * mata X (pingsan) — langsung kebaca sebagai beruang tanpa
           * konteks. JANGAN diputar: rotate(80) membuat badan jadi
           * oval hitam tegak yang tidak kebaca (bug S6, 5 Des 2026). */
          <g>
            {/* bayangan di salju */}
            <ellipse cx={195} cy={272} rx={150} ry={12} fill="#c9d3dd" />
            {/* kaki ke atas (telentang) */}
            <line x1={120} y1={180} x2={98} y2={108} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            <line x1={152} y1={182} x2={146} y2={100} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            <line x1={248} y1={172} x2={232} y2={100} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            <line x1={276} y1={170} x2={272} y2={94} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            <circle cx={98} cy={106} r={11} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
            <circle cx={146} cy={98} r={11} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
            <circle cx={232} cy={98} r={11} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
            <circle cx={272} cy={92} r={11} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
            {/* badan + ekor */}
            <ellipse cx={190} cy={212} rx={115} ry={58} fill="#1a1a1a" stroke={INK} strokeWidth={5} />
            <circle cx={78} cy={200} r={12} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            {/* kepala + telinga bulat */}
            <circle cx={300} cy={180} r={46} fill="#1a1a1a" stroke={INK} strokeWidth={5} />
            <circle cx={268} cy={142} r={13} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <circle cx={326} cy={136} r={13} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            {/* moncong cokelat + hidung */}
            <ellipse cx={326} cy={196} rx={24} ry={15} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
            <circle cx={336} cy={190} r={6} fill={INK} />
            {/* mata X (pingsan) */}
            <line x1={282} y1={160} x2={296} y2={174} stroke="#ffffff" strokeWidth={4.5} strokeLinecap="round" />
            <line x1={296} y1={160} x2={282} y2={174} stroke="#ffffff" strokeWidth={4.5} strokeLinecap="round" />
            <line x1={306} y1={156} x2={320} y2={170} stroke="#ffffff" strokeWidth={4.5} strokeLinecap="round" />
            <line x1={320} y1={156} x2={306} y2={170} stroke="#ffffff" strokeWidth={4.5} strokeLinecap="round" />
            {/* mulut menganga kecil */}
            <ellipse cx={320} cy={212} rx={11} ry={8} fill="#5a1e28" stroke={INK} strokeWidth={3} />
            {/* rim light hangat di tepi atas kepala */}
            <path d="M262,148 A46,46 0 0 1 338,146" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
            {/* kepulan salju di titik jatuh */}
            <circle cx={64} cy={262} r={12} fill="#eef3f7" stroke={INK} strokeWidth={3} />
            <circle cx={84} cy={268} r={9} fill="#eef3f7" stroke={INK} strokeWidth={3} />
          </g>
        ) : pose === "rear" ? (
          /* berdiri di kaki belakang, cakar depan terangkat (menyerang) */
          <g>
            <ellipse cx={200} cy={210} rx={72} ry={80} fill="#1a1a1a" stroke={INK} strokeWidth={5} />
            <ellipse cx={200} cy={120} rx={48} ry={48} fill="#1a1a1a" stroke={INK} strokeWidth={5} />
            <ellipse cx={222} cy={132} rx={26} ry={17} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
            <circle cx={232} cy={126} r={6} fill={INK} />
            <circle cx={176} cy={76} r={14} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <circle cx={224} cy={76} r={14} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <circle cx={182} cy={112} r={6} fill="#ffffff" stroke={INK} strokeWidth={3} />
            <circle cx={218} cy={112} r={6} fill="#ffffff" stroke={INK} strokeWidth={3} />
            <circle cx={182} cy={113} r={3} fill={INK} />
            <circle cx={218} cy={113} r={3} fill={INK} />
            {/* mulut menganga (marah) */}
            <ellipse cx={222} cy={148} rx={12} ry={9} fill="#5a1e28" stroke={INK} strokeWidth={3} />
            {/* cakar depan terangkat */}
            <line x1={150} y1={180} x2={110} y2={120} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            <line x1={250} y1={180} x2={290} y2={120} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            <circle cx={108} cy={116} r={10} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
            <circle cx={292} cy={116} r={10} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
            {/* kaki belakang menapak */}
            <line x1={160} y1={270} x2={150} y2={292} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            <line x1={240} y1={270} x2={250} y2={292} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            {/* rim light hangat di tepi kanan */}
            <path d="M248,70 C266,120 262,200 240,250" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
          </g>
        ) : pose === "sit" ? (
          /* duduk: badan tegak, kaki depan di tanah, kaki belakang terlipat */
          <g>
            <ellipse cx={200} cy={200} rx={78} ry={72} fill="#1a1a1a" stroke={INK} strokeWidth={5} />
            <ellipse cx={200} cy={112} rx={48} ry={48} fill="#1a1a1a" stroke={INK} strokeWidth={5} />
            <ellipse cx={222} cy={126} rx={26} ry={17} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
            <circle cx={232} cy={120} r={6} fill={INK} />
            <circle cx={176} cy={68} r={14} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <circle cx={224} cy={68} r={14} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <circle cx={182} cy={104} r={6} fill="#ffffff" stroke={INK} strokeWidth={3} />
            <circle cx={218} cy={104} r={6} fill="#ffffff" stroke={INK} strokeWidth={3} />
            <circle cx={182} cy={105} r={3} fill={INK} />
            <circle cx={218} cy={105} r={3} fill={INK} />
            <path d="M206,136 Q222,146 238,136" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
            <line x1={150} y1={230} x2={140} y2={288} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            <line x1={250} y1={230} x2={260} y2={288} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            <ellipse cx={140} cy={280} rx={34} ry={14} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <ellipse cx={260} cy={280} rx={34} ry={14} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <path d="M248,62 C266,112 262,192 240,244" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
          </g>
        ) : (
          /* walk: empat kaki, depan-belakang bergantian mengangkat */
          <g>
            <ellipse cx={200} cy={170} rx={115} ry={62} fill="#1a1a1a" stroke={INK} strokeWidth={5} />
            <circle cx={305} cy={140} r={46} fill="#1a1a1a" stroke={INK} strokeWidth={5} />
            <ellipse cx={330} cy={152} rx={24} ry={15} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
            <circle cx={340} cy={146} r={6} fill={INK} />
            <circle cx={280} cy={100} r={13} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <circle cx={332} cy={100} r={13} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <circle cx={292} cy={132} r={6} fill="#ffffff" stroke={INK} strokeWidth={3} />
            <circle cx={318} cy={132} r={6} fill="#ffffff" stroke={INK} strokeWidth={3} />
            <circle cx={292} cy={133} r={3} fill={INK} />
            <circle cx={318} cy={133} r={3} fill={INK} />
            <path d="M316,162 Q330,170 344,160" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
            {/* kaki depan kiri + kanan (bergantian) */}
            <g transform={`translate(0 ${-liftF})`}>
              <line x1={280} y1={210} x2={272} y2={282} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            </g>
            <g transform={`translate(0 ${-liftB})`}>
              <line x1={305} y1={212} x2={312} y2={282} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            </g>
            {/* kaki belakang */}
            <g transform={`translate(0 ${-liftB})`}>
              <line x1={110} y1={210} x2={102} y2={282} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            </g>
            <g transform={`translate(0 ${-liftF})`}>
              <line x1={140} y1={214} x2={148} y2={282} stroke={INK} strokeWidth={16} strokeLinecap="round" />
            </g>
            {/* ekor kecil */}
            <circle cx={88} cy={160} r={12} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            <path d="M300,80 C330,120 330,190 300,228" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
          </g>
        )}
      </svg>
    </div>
  );
};

/** Kilat moncong musket (S6): bintang 8 ujung kuning-oranye + asap.
 *  Tampil di jendela [at, at+dur], lalu asap mengembang dan hilang. */
const MuzzleFlash: React.FC<{ x: number; y: number; local: number; at: number; dur?: number }> = ({ x, y, local, at, dur = 6 }) => {
  if (local < at || local > at + dur + 18) return null;
  const flash = local <= at + dur ? 1 : 1 - (local - at - dur) / 18;
  return (
    <div style={{ position: "absolute", left: x - 50, top: y - 50, width: 100, height: 100, zIndex: 8, opacity: flash }}>
      <svg width={100} height={100} viewBox="0 0 100 100" style={{ display: "block" }}>
        <path d={starPath(50, 50, 46, 14)} fill="#ffd94a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d={starPath(50, 50, 26, 8)} fill="#e8641c" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <circle cx={50} cy={50} r={10} fill="#ffffff" stroke={INK} strokeWidth={2} />
      </svg>
    </div>
  );
};

/** Rantai besi (S7): mata rantai di sepanjang garis (x1,y1)->(x2,y2). */
const Chains2D: React.FC<{ x1: number; y1: number; x2: number; y2: number }> = ({ x1, y1, x2, y2 }) => {
  const n = 9;
  const pts = Array.from({ length: n }, (_, i) => [x1 + ((x2 - x1) * i) / (n - 1), y1 + ((y2 - y1) * i) / (n - 1)]);
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, zIndex: 7 }}>
      {pts.map(([px, py], i) => (
        <div key={i} style={{ position: "absolute", left: px - 11, top: py - 8, width: 22, height: 16, border: `4px solid ${INK}`, borderRadius: "50%", backgroundColor: "#8a8a92", transform: `rotate(${ang + (i % 2 === 0 ? 0 : 90)}deg)` }} />
      ))}
    </div>
  );
};

/** Bendera AS 1839: 26 bintang (5 baris: 5,5,6,5,5), 13 garis.
 *  26 bintang = Michigan negara bagian ke-26 (Jan 1837). */
const US26Flag2D: React.FC<{ x: number; y: number; local: number; s?: number }> = ({ x, y, local, s = 1 }) => {
  const flutter = Math.sin(local * 0.12) * 4;
  const rows = [5, 5, 6, 5, 5];
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 6 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 14, height: 560 * s, backgroundColor: "#6a4a2a", border: `3px solid ${INK}`, borderRadius: 7 }} />
      <div style={{ position: "absolute", left: 14, top: 10, transform: `rotate(${flutter}deg)`, transformOrigin: "left center" }}>
        <svg width={230 * s} height={130 * s} viewBox="0 0 230 130" style={{ display: "block", border: `3px solid ${INK}` }}>
          {Array.from({ length: 13 }, (_, i) => (
            <rect key={i} x={0} y={i * 10} width={230} height={10} fill={i % 2 === 0 ? "#a81e2a" : "#f5f2ea"} />
          ))}
          <rect x={0} y={0} width={92} height={70} fill="#1d4a8a" stroke={INK} strokeWidth={2} />
          {rows.map((count, r) =>
            Array.from({ length: count }, (_, c) => (
              <path key={`${r}-${c}`} d={starPath(10 + c * 16 + (count === 6 ? 0 : 4), 10 + r * 12, 5.5, 2.2)} fill="#ffffff" />
            )),
          )}
        </svg>
      </div>
    </div>
  );
};

/** Union Jack 1801 (S8/S12): salib + diagonal, bentuk modern. */
const UnionJack2D: React.FC<{ x: number; y: number; local: number; s?: number }> = ({ x, y, local, s = 1 }) => {
  const flutter = Math.sin(local * 0.12 + 1) * 4;
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 6 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 14, height: 560 * s, backgroundColor: "#6a4a2a", border: `3px solid ${INK}`, borderRadius: 7 }} />
      <div style={{ position: "absolute", left: 14, top: 10, transform: `rotate(${flutter}deg)`, transformOrigin: "left center" }}>
        <svg width={230 * s} height={130 * s} viewBox="0 0 230 130" style={{ display: "block", border: `3px solid ${INK}` }}>
          <rect x={0} y={0} width={230} height={130} fill="#1d4a8a" />
          <path d="M0,0 L230,130 M230,0 L0,130" stroke="#ffffff" strokeWidth={22} />
          <path d="M0,0 L230,130 M230,0 L0,130" stroke="#a81e2a" strokeWidth={8} />
          <rect x={100} y={0} width={30} height={130} fill="#ffffff" />
          <rect x={0} y={50} width={230} height={30} fill="#ffffff" />
          <rect x={108} y={0} width={14} height={130} fill="#a81e2a" />
          <rect x={0} y={58} width={230} height={14} fill="#a81e2a" />
        </svg>
      </div>
    </div>
  );
};

const Scene1: React.FC<{ local: number }> = ({ local }) => {
  // Hook: Yankee BESAR di hutan pinus menunjuk ke pinus putih besar
  // (flip = menunjuk ke kiri, ke arah pinus). Gelondongan di dunia 3D.
  // HIDUP: Yankee menoleh ke pinus saat menunjuk (headTilt snap ke -8
  // di local 60); salju turun di dunia 3D.
  const headTilt = interpolate(local, [60, 72], [0, -8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={440} y={560} scale={1.7} />
      <BeanHead x={440} y={560} scale={1.7} kind="yankee" pose="point" expr="stern" local={local} lean={-4} headTilt={headTilt} flip />
      <Log2D x={80} y={1560} w={300} tilt={4} />
    </AbsoluteFill>
  );
};

const Scene2: React.FC<{ local: number }> = ({ local }) => {
  // 1783: scroll traktat di atas tunggul; Yankee menunjuk bukit,
  // Brit di sampingnya menonton dengan cemas. HIDUP: Yankee menunjuk
  // ke bukit (kanan), Brit menoleh ke arah yang sama (headTilt snap).
  const tilt = interpolate(local, [40, 52], [0, -6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Stump2D x={390} y={1180} w={300} />
      <ScrollBig x={380} y={1050} w={320} tilt={-4} />
      <ContactShadow x={110} y={600} scale={1.5} />
      <BeanHead x={110} y={600} scale={1.5} kind="yankee" pose="point" expr="stern" local={local} lean={5} headTilt={-4} />
      <ContactShadow x={640} y={640} scale={1.35} />
      <BeanHead x={640} y={640} scale={1.35} kind="brit" pose="stand" expr="worried" local={local} lean={-3} headTilt={tilt} />
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ local: number }> = ({ local }) => {
  // Dua pihak mengklaim pinus yang sama: Yankee (kiri) dan Brit
  // (kanan) berhadapan, sama-sama menunjuk pinus di tengah. Snap
  // marah di local 60 saat klaim bertabrakan.
  const yankeeExpr = local >= 60 ? "angry" : "stern";
  const britExpr = local >= 60 ? "angry" : "stern";
  return (
    <AbsoluteFill>
      <ContactShadow x={80} y={620} scale={1.5} />
      <BeanHead x={80} y={620} scale={1.5} kind="yankee" pose="point" expr={yankeeExpr} local={local} lean={6} headTilt={-4} />
      <ContactShadow x={620} y={640} scale={1.45} />
      <BeanHead x={620} y={640} scale={1.45} kind="brit" pose="pointL" expr={britExpr} local={local} lean={-6} headTilt={4} flip />
    </AbsoluteFill>
  );
};

const Scene4: React.FC<{ local: number }> = ({ local }) => {
  // Yankee menebang pinus putih (pose chop: kapak naik-ayun 55 f per
  // siklus). Serpihan kayu terlempar saat kapak menghantam (cyc 30-40)
  // ke arah kanan-bawah. Gelondongan + tiang kapal di dunia 3D.
  const cyc = local % 55;
  const chips = cyc >= 30 && cyc <= 45;
  const chipT = cyc >= 30 ? (cyc - 30) / 15 : 0;
  return (
    <AbsoluteFill>
      <ContactShadow x={300} y={600} scale={1.6} />
      <BeanHead x={300} y={600} scale={1.6} kind="yankee" pose="chop" expr="stern" local={local} lean={5} headTilt={-6} />
      {/* serpihan kayu terlempar dari titik hantam */}
      {chips && [0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 830 + chipT * (60 + i * 30), top: 1080 + chipT * (90 + i * 20), width: 18, height: 12, backgroundColor: "#c9a95a", border: `2.5px solid ${INK}`, borderRadius: 3, transform: `rotate(${chipT * (120 + i * 60)}deg)`, zIndex: 7 }} />
      ))}
      <Log2D x={680} y={1580} w={320} tilt={-3} />
    </AbsoluteFill>
  );
};

const Scene5: React.FC<{ local: number }> = ({ local }) => {
  // Desember 1838: dua kelompok berhadapan; BERUANG HITAM muncul dari
  // semak dan berdiri menyerang di tengah (bear rear, muncul f20-50).
  // Kedua penebang snap shock di f50.
  const bearIn = interpolate(local, [20, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const shock = local >= 50;
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={620} scale={1.4} />
      <BeanHead x={60} y={620} scale={1.4} kind="yankee" pose="point" expr={shock ? "shock" : "angry"} local={local} lean={5} headTilt={shock ? -8 : -4} />
      <ContactShadow x={640} y={640} scale={1.35} />
      <BeanHead x={640} y={640} scale={1.35} kind="brit" pose="pointL" expr={shock ? "shock" : "angry"} local={local} lean={-5} headTilt={shock ? 8 : 4} flip />
      <div style={{ opacity: bearIn, transform: `translateY(${(1 - bearIn) * 40}px)` }}>
        <BearSVG x={360} y={935} s={1.25} pose="rear" local={local} />
      </div>
    </AbsoluteFill>
  );
};

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // Brit menembak beruang (flash f30, beruang jatuh f40-60); Yankee
  // menembak balik dan meleset (flash f70, peluru ke salju f80).
  // Moncong musket Brit di (60+357*1.4, 620+206*1.4) = (560, 908).
  // Yankee di-flip (menghadap kiri): moncongnya di kiri, sekitar
  // (620+(400-357)*1.4, 640+206*1.4) = (680, 928). Flash lama di
  // (1010, 939) salah: itu tepi kanan, jauh dari moncong.
  const bearFall = interpolate(local, [40, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={620} scale={1.4} />
      <BeanHead x={60} y={620} scale={1.4} kind="brit" pose="shoot" expr="stern" local={local} lean={4} headTilt={-4} />
      <MuzzleFlash x={575} y={920} local={local} at={30} />
      <div style={{ opacity: 1 - bearFall }}>
        <BearSVG x={360} y={935} s={1.25} pose="rear" local={local} />
      </div>
      {bearFall > 0 && (
        <div style={{ opacity: bearFall }}>
          <BearSVG x={380} y={1080} s={1.25} pose="fall" local={local} />
        </div>
      )}
      <ContactShadow x={620} y={640} scale={1.4} />
      <BeanHead x={620} y={640} scale={1.4} kind="yankee" pose="shoot" expr="angry" local={local} lean={-4} headTilt={-6} flip />
      <MuzzleFlash x={690} y={935} local={local} at={70} />
      {/* peluru meleset: kepulan salju di tempat peluru mendarat */}
      {local >= 80 && (
        <div style={{ position: "absolute", left: 180, top: 1380, width: 90, height: 50, background: "radial-gradient(ellipse at center, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 70%)", borderRadius: "50%", opacity: interpolate(local, [80, 110], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), zIndex: 7 }} />
      )}
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // McIntire diseret dalam rantai (walk, kanan-lalu-kiri, badan maju);
  // Brit di belakang memegang rantai; 2 milisi Maine berbaris di
  // belakang. Kamera TANPA pan lateral (adegan jalan kaki).
  // McIntire berjalan maju: x bergeser 260 -> 340 selama adegan.
  const mcX = interpolate(local, [0, 146], [260, 340], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tilt = interpolate(local, [60, 72], [0, 8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={mcX} y={620} scale={1.5} />
      <BeanHead x={mcX} y={620} scale={1.5} kind="mcintire" pose="walk" expr="worried" local={local} lean={3} headTilt={tilt} />
      {/* rantai dari tangan McIntire ke tangan Brit */}
      <Chains2D x1={mcX + 330} y1={620 + 480} x2={560 + 130} y2={640 + 480} />
      <ContactShadow x={560} y={640} scale={1.2} />
      <BeanHead x={560} y={640} scale={1.2} kind="brit" pose="walk" expr="stern" local={local} lean={-3} headTilt={-4} />
      <ContactShadow x={0} y={700} scale={1.2} />
      <BeanHead x={0} y={700} scale={1.2} kind="soldier" pose="walk" expr="stern" local={local} lean={3} />
      <ContactShadow x={740} y={700} scale={1.1} />
      <BeanHead x={740} y={700} scale={1.1} kind="soldier" pose="walk" expr="stern" local={local} lean={-3} />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // Kolom milisi berbaris di salju (walk, kanan-lalu-kiri, badan maju);
  // barisan maju bersama (stagger 6 f antar prajurit). Bendera AS
  // 26 bintang di kiri, Union Jack di kanan (kedua pihak bersiap).
  // Kamera TANPA pan lateral (adegan jalan kaki).
  const marchX = interpolate(local, [0, 196], [0, 20], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <US26Flag2D x={20} y={820} local={local} s={0.85} />
      <UnionJack2D x={830} y={820} local={local} s={0.85} />
      <ContactShadow x={400 + marchX} y={550} scale={1.05} />
      <BeanHead x={400 + marchX} y={550} scale={1.05} kind="soldier" pose="walk" expr="stern" local={local + 6} lean={-4} />
      <ContactShadow x={200 + marchX} y={640} scale={1.35} />
      <BeanHead x={200 + marchX} y={640} scale={1.35} kind="soldier" pose="walk" expr="stern" local={local} lean={4} />
      <ContactShadow x={600 + marchX} y={640} scale={1.3} />
      <BeanHead x={600 + marchX} y={640} scale={1.3} kind="soldier" pose="walk" expr="stern" local={local + 12} lean={4} />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Aroostook (MapOverlay di Video50, bukan di sini). */}
  </AbsoluteFill>
);

const Scene10: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Foto peta PD (PhotoFrame di Video50). */}
  </AbsoluteFill>
);

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // Twist: api unggun di kamp, beruang duduk di samping panci kacang,
  // Yankee tertawa. TwistText di atas. Beruang motif kembali.
  const yankeeExpr = local >= 25 ? "laugh" : "smile";
  return (
    <AbsoluteFill>
      <Campfire2D x={370} y={1150} local={local} s={1.1} />
      <BearSVG x={80} y={950} s={1.1} pose="sit" local={local} />
      <TwistText local={local} />
      <ContactShadow x={640} y={640} scale={1.5} />
      <BeanHead x={640} y={640} scale={1.5} kind="yankee" pose="raise" expr={yankeeExpr} local={local} lean={-5} headTilt={-4} />
      <Log2D x={120} y={1560} w={300} tilt={3} />
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => {
  // End card: Yankee bersorak (raise) + beruang duduk + pinus +
  // bendera AS 26 bintang + Union Jack + EndCard (History Rush + judul).
  const yankeeExpr = local >= 25 ? "laugh" : "smile";
  return (
    <AbsoluteFill>
      <US26Flag2D x={60} y={900} local={local} s={0.9} />
      <UnionJack2D x={800} y={900} local={local} s={0.9} />
      <BearSVG x={700} y={1150} s={0.9} pose="sit" local={local} />
      <ContactShadow x={330} y={850} scale={1.25} />
      <BeanHead x={330} y={850} scale={1.25} kind="yankee" pose="raise" expr={yankeeExpr} local={local} lean={-5} headTilt={-4} />
      <ScrollBig x={620} y={1240} w={320} tilt={-8} />
      <EndCard local={local} />
    </AbsoluteFill>
  );
};
const SCENES: React.FC<{ local: number }>[] = [
  Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9, Scene10, Scene11, Scene12,
];

/** Span adegan = SHOTS di story.ts (onset TERUKUR WhisperX).
 *  scene index 0-based; story.ts scene 1-based. */
const SCENE_SPANS: [number, number][] = SHOTS.map((s) => [s.startFrame, s.endFrame] as [number, number]);

const sceneFromFrame = (frame: number): number => {
  const s = shotAt(frame);
  return s.scene - 1;
};

/** Label tahun + tempat per adegan (BEAT_LABELS di story.ts). */
const BEAT_LABEL_TEXT: Record<number, string> = Object.fromEntries(BEAT_LABELS.map((b) => [b.scene - 1, b.text]));

/** SATU kata kunci BESAR per beat (aturan @tauugaksih): scene ->
 *  kata, local awal tampil, durasi (frame). S9 peta (kata TRUCE di
 *  dalam MapOverlay); S10 foto (label foto gantinya); S11 teks twist
 *  (TwistText gantinya); S12 end card. */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number; left?: number; width?: number }> = {
  0: { word: "1839", at: 0, dur: 263, fontSize: 120, left: 0, width: 780 },
  1: { word: "HIGHLANDS", at: 0, dur: 148, fontSize: 88 },
  2: { word: "SAME FOREST", at: 0, dur: 134, fontSize: 80 },
  3: { word: "WARSHIP MASTS", at: 0, dur: 123, fontSize: 72 },
  4: { word: "A BEAR", at: 0, dur: 168, fontSize: 110 },
  5: { word: "THEY MISSED", at: 0, dur: 163, fontSize: 88 },
  6: { word: "10,000", at: 0, dur: 147, fontSize: 120 },
  7: { word: "50,000", at: 0, dur: 197, fontSize: 110 },
};

export const Video50: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showPhoto = frame >= PHOTO_A && scene === 9;
  const showLabel = !showMap && !showPhoto && local < 150;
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
  // ADEGAN JALAN KAKI (S7, S8): panX = 0, kamera JANGAN drift
  // kiri-kanan.
  const smootherstep = (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * x * (x * (x * 6 - 15) + 10);
  };
  // CAMS[scene] = {z0, z1, x0, x1, y0, y1}: zoom + pan awal->akhir.
  // Maksud tiap gerakan:
  // S1 hook: punch ke Yankee lalu naik pelan ke pinus + kata 1839.
  // S2: dolly ke dua penebang, pan kanan pelan ke arah bukit.
  // S3: dolly ke dua penebang yang berhadapan, pan kanan kecil ke pinus.
  // S4: dolly ke Yankee menebang, pan kanan mengikuti ayunan kapak.
  // S5: dolly ke beruang di tengah (tanpa pan lateral).
  // S6: dolly ke arah tembakan (tanpa pan lateral).
  // S7: dolly ke McIntire yang diseret, TANPA pan lateral (jalan kaki).
  // S8: dolly ke kolom berbaris, TANPA pan lateral (jalan kaki).
  // S9 peta: dolly + pan ke wilayah sengketa, mengikuti garis klaim.
  // S10 foto: dolly sangat pelan ke peta (tanpa pan).
  // S11: dolly ke api unggun + beruang, pan kiri kecil supaya Yankee
  //    di kanan tetap aman di frame (arah pan menjauhi tepi).
  // S12: dolly ke Yankee + bendera, naik pelan (tanpa pan lateral).
  const CAMS: { z0: number; z1: number; x0: number; x1: number; y0: number; y1: number }[] = [
    { z0: 1, z1: 1.185, x0: 0, x1: 0, y0: 0, y1: -12 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 10, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 10, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 16, y0: 0, y1: 14 },
    { z0: 1.02, z1: 1.05, x0: 0, x1: 0, y0: 0, y1: 0 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: -10, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
  ];
  const SCENE_LEN = [263, 148, 134, 123, 168, 163, 147, 197, 157, 124, 97, 79];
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

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bw = BEAT_WORDS[scene];
  // S9 seluruhnya peta (kata TRUCE di dalam MapOverlay).
  const showBeatWord = !!bw && !showMap && !showPhoto && local >= bw.at && local < bw.at + bw.dur;

  const Current = SCENES[scene];
  return (
    <AbsoluteFill style={{ background: scene === 8 || scene === 9 ? "#e8d5a8" : "#2f6fb8" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, transformOrigin: "50% 55%" }}>
        <World3D scene={scene} local={local} />
        {!showMap && !showPhoto && <Current local={local} />}
        {showMap && <MapOverlay local={frame - MAP_A} />}
        {showPhoto && <PhotoFrame local={local} />}
      </div>
      {showLabel && label && <DateLabel text={label} />}
      {showBeatWord && bw && <BeatWord word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} left={bw.left} width={bw.width} />}
      {phrase && <KaraokeText phrase={phrase.phrase} />}
    </AbsoluteFill>
  );
};
