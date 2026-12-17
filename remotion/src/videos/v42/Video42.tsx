// "Video42": Karansebes, History Rush #22.
// "The Army That Defeated Itself."
// 12 adegan (span TERUKUR WhisperX di story.ts), 3 beat, 2 lokasi
// (kamp Austria di Karansebes + kota Karansebes (peta)).
// Malam 21-22 Sep 1788: pasukan Austria 80.000-100.000 berkemah dekat
// Karansebes (Rumania sekarang), Austro-Turkish War 1788-1791; Ottoman:
// TIDAK ADA malam itu; hussar beli schnapps dari pedagang lokal;
// infanteri menyeberangi sungai menuntut minuman, hussar menolak; satu
// tembakan; teriakan "Turcii! Turcii!"; Jenderal Colloredo mengira
// serangan kavaleri Ottoman, memerintahkan artileri menembak; Joseph II
// jatuh dari kuda dan memerintahkan mundur (detail tradisional,
// diperdebatkan — L10 menegaskan perdebatan sejarawan); Ottoman datang
// dua hari kemudian dan merebut kota; korban diperdebatkan 150-10.000,
// semua oleh pihak sendiri; catatan lengkap pertama 1831 (40+ tahun
// kemudian). BUKAN perang yang dideklarasikan: insiden friendly fire.
// Fakta terverifikasi di RESEARCH-BRIEF.md.
// KARAKTER: hussar (dolman merah + busby + sabel), infantryman (mantel
// putih/abu + tricorn + musket), trader (sipil Rumania + apron + topi
// kain), colloredo (perwira + epaulet emas + bicorne), emperor (seragam
// putih + trim emas, Joseph II; di S8 di atas kuda 2D).
// NADA: perang absurd, boleh ringan; twist akhir bisa dikutip. GERAK:
// ENERGETIC (MOTION.md — ease-out-expo, 100-250 ms, overshoot 15-30%
// di pop). ATURAN KEJELASAN GERAK (bill 1 Des 2026, MENGIKAT): setiap
// gerakan JELAS dan bermaksud. Jalan = kaki naik-turun bergantian DAN
// badan maju jelas. Menunjuk = lengan terangkat lurus ke arah yang
// jelas. Snap ekspresi = mata/mulut berubah seketika dan besar. Prop =
// arah + tujuan kelihatan. LARANGAN KERAS: TIDAK ADA sin(local*...)
// bebas pada badan atau kepala; kepala hanya menoleh ke arah yang
// jelas (headTilt dihitung scene per scene lewat interpolate, bukan
// osilasi); TIDAK ADA loop kedip idle; TIDAK ADA pointPump osilasi.
// Api berkedip dan asap hanyut boleh (gerakan api/asap yang maksudnya
// jelas). KAMERA (aturan kamera bill 28 Nov): LOCKED-OFF; hanya 2
// push-in (cepat 1->1.16 dalam 10 f di hook S1, lambat 1->1.08 di twist
// S11); panX = 0, panY = 0. Motif yang diulang: TONG SCHNAPPS
// (S1, S3/S4, S11, S12).
// Palet komplementer KONSISTEN: biru malam dalam #0a1224 lawan jingga
// api unggun #e85d1f.
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3 / Peshtigo / Wojtek).
// TOTAL_FRAMES = 1800. world3d.tsx v42 SUDAH ADA — file ini HANYA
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
const FIRE_ORANGE = "#e85d1f"; // jingga api unggun (palet lawan)
const HUSSAR_RED = "#a81e2a"; // dolman merah hussar
const HUSSAR_GOLD = "#d8b25a"; // braid emas dolman
const INF_WHITE = "#e8e4da"; // mantel putih/abu infanteri
const INF_BLUE = "#2a3a5a"; // aksen biru infanteri
const TRADER_BROWN = "#7a5a34"; // baju sipil pedagang
const APRON = "#f5f2ea"; // apron pedagang
const OFFICER_BLUE = "#1a2a4a"; // seragam perwira Colloredo
const OFFICER_GOLD = "#d8b25a"; // epaulet emas
const EMP_WHITE = "#f5f2ea"; // seragam putih kaisar
const EMP_RED = "#a81e2a"; // selempang merah kaisar
const TROUSER = "#4a3826";
const TROUSER_DARK = "#33261a";
const BOOT = "#3a2a1a";
const SWEAT = "#9fd4ff";
const MUSKET_WOOD = "#6a4a2a";
// Easing ENERGETIC (MOTION.md): ease-out-expo, overshoot di pop.
const ENERGETIC = Easing.out(Easing.exp);

/* ------------------------------------------------------------------ */
/* Character: BEAN-HEAD (basis v35/Video35.tsx + v01/toon.ts).         */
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

type CharKind = "hussar" | "infantryman" | "trader" | "colloredo" | "emperor";
type CharPose = "stand" | "walk" | "point" | "pointL" | "cross" | "carry" | "raise" | "drink" | "wade" | "shoot" | "duck" | "fall" | "ride" | "order";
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
  kind = "hussar",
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
    raise: { d: "M115,228 Q82,300 102,352", hand: [102, 352] },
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
  const dynamicPose = pose !== "walk" && pose !== "wade" && pose !== "fall" && pose !== "duck" && pose !== "ride";
  const leftBent = dynamicPose && lean < 0;
  const rightBent = dynamicPose && lean > 0;
  // duck: badan turun 55 px (merunduk di balik tong).
  const duckShift = pose === "duck" ? 55 : 0;

  const bodyFill =
    kind === "hussar"
      ? HUSSAR_RED
      : kind === "infantryman"
        ? INF_WHITE
        : kind === "trader"
          ? TRADER_BROWN
          : kind === "colloredo"
            ? OFFICER_BLUE
            : EMP_WHITE;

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
        {pose === "duck" ? (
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
        {/* hussar: dolman merah + braid emas + kancing + sabuk + sabel */}
        {kind === "hussar" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#1a1410" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={HUSSAR_GOLD} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={HUSSAR_GOLD} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={HUSSAR_GOLD} stroke={INK} strokeWidth={2.5} />
            <path d="M132,252 Q180,276 228,252" fill="none" stroke={HUSSAR_GOLD} strokeWidth={5} strokeLinecap="round" />
            <path d="M132,296 Q180,320 228,296" fill="none" stroke={HUSSAR_GOLD} strokeWidth={5} strokeLinecap="round" />
            <path d="M132,336 Q180,360 228,336" fill="none" stroke={HUSSAR_GOLD} strokeWidth={5} strokeLinecap="round" />
            {/* sabel di pinggang kiri: bilah melengkung + gagang emas */}
            <path d="M124,356 Q104,400 96,448" fill="none" stroke="#d8d8d8" strokeWidth={7} strokeLinecap="round" />
            <circle cx={126} cy={352} r={7} fill={HUSSAR_GOLD} stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* infantryman: mantel putih/abu + kerah biru + kancing + sabuk */}
        {kind === "infantryman" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#1a1a22" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={INF_BLUE} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={INF_BLUE} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill={INF_BLUE} stroke={INK} strokeWidth={3} />
            <rect x={128} y={240} width={104} height={12} rx={6} fill="#c9c4b8" stroke={INK} strokeWidth={2.5} />
            <rect x={128} y={324} width={104} height={12} rx={6} fill="#c9c4b8" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* trader: baju cokelat + apron terang + tali apron */}
        {kind === "trader" && (
          <>
            <path d="M140,214 L220,214 L228,380 L132,380 Z" fill={APRON} stroke={INK} strokeWidth={3.5} />
            <line x1={150} y1={214} x2={140} y2={198} stroke={INK} strokeWidth={3} />
            <line x1={210} y1={214} x2={220} y2={198} stroke={INK} strokeWidth={3} />
            <line x1={180} y1={214} x2={180} y2={380} stroke={INK} strokeWidth={2.5} opacity={0.4} />
            <circle cx={180} cy={252} r={4} fill={TRADER_BROWN} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={TRADER_BROWN} stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* colloredo: seragam biru + epaulet emas + kancing emas +
            sabuk putih menyilang (cross-belt) */}
        {kind === "colloredo" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#0a1428" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={OFFICER_GOLD} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={OFFICER_GOLD} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={OFFICER_GOLD} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={128} cy={216} rx={16} ry={8} fill={OFFICER_GOLD} stroke={INK} strokeWidth={3} />
            <ellipse cx={232} cy={216} rx={16} ry={8} fill={OFFICER_GOLD} stroke={INK} strokeWidth={3} />
            <path d="M138,206 L222,380" stroke="#f5f2ea" strokeWidth={12} strokeLinecap="round" />
            <path d="M138,206 L222,380" stroke={INK} strokeWidth={12} strokeLinecap="round" opacity={0.15} />
          </>
        )}
        {/* emperor: seragam putih + trim emas + selempang merah +
            epaulet emas */}
        {kind === "emperor" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#8a7a5a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={OFFICER_GOLD} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={OFFICER_GOLD} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={OFFICER_GOLD} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={128} cy={216} rx={16} ry={8} fill={OFFICER_GOLD} stroke={INK} strokeWidth={3} />
            <ellipse cx={232} cy={216} rx={16} ry={8} fill={OFFICER_GOLD} stroke={INK} strokeWidth={3} />
            <path d="M222,206 L138,380" stroke={EMP_RED} strokeWidth={14} strokeLinecap="round" />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill={OFFICER_GOLD} stroke={INK} strokeWidth={3} />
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

        {/* topi per kind: hussar busby (topi bulu tinggi); infantryman
            tricorn; trader topi kain datar; colloredo + emperor bicorne. */}
        {kind === "hussar" && (
          <>
            {/* busby: topi bulu tinggi menutupi ubun-ubun */}
            <path d="M104,-36 C104,-10 120,4 140,8 L140,34 L220,34 L220,8 C240,4 256,-10 256,-36 C240,-52 210,-56 180,-56 C150,-56 120,-52 104,-36 Z" fill="#241812" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M116,-30 Q180,-44 244,-30" fill="none" stroke="#4a3424" strokeWidth={3} />
            <path d="M128,-20 Q180,-34 232,-20" fill="none" stroke="#4a3424" strokeWidth={3} />
            <path d="M104,-36 Q180,-8 256,-36" fill="none" stroke={HUSSAR_GOLD} strokeWidth={3} />
            <circle cx={180} cy={-18} r={7} fill={HUSSAR_RED} stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "infantryman" && (
          <>
            {/* tricorn: brim tiga sudut terangkat */}
            <path d="M84,52 L112,18 L180,4 L248,18 L276,52 L232,40 L180,30 L128,40 Z" fill="#1a1a22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M128,40 Q180,28 232,40" fill="none" stroke="#f5f2ea" strokeWidth={3} />
            <circle cx={180} cy={18} r={7} fill={INF_BLUE} stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "trader" && (
          <>
            {/* topi kain datar */}
            <path d="M110,52 C110,22 140,10 180,10 C220,10 250,22 250,52 C220,38 200,34 180,34 C160,34 140,38 110,52 Z" fill="#5a4a3a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={180} cy={52} rx={92} ry={9} fill="#4a3a2a" stroke={INK} strokeWidth={4} />
          </>
        )}
        {(kind === "colloredo" || kind === "emperor") && (
          <>
            {/* bicorne: dua ujung terangkat depan-belakang */}
            <path d="M88,56 C88,20 130,6 180,6 C230,6 272,20 272,56 C246,34 214,26 180,26 C146,26 114,34 88,56 Z" fill="#14141a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M88,56 Q180,26 272,56 L272,66 Q180,40 88,66 Z" fill={kind === "emperor" ? OFFICER_GOLD : "#1a1a22"} stroke={INK} strokeWidth={3} />
            <path d="M88,56 Q180,26 272,56" fill="none" stroke={OFFICER_GOLD} strokeWidth={3.5} strokeLinecap="round" />
            <circle cx={180} cy={34} r={8} fill={kind === "emperor" ? EMP_RED : OFFICER_GOLD} stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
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
        {/* gelas schnapps di tangan kanan (pose drink) */}
        {pose === "drink" && (
          <g>
            <rect x={246} y={84} width={30} height={34} rx={5} fill="#f5f2ea" stroke={INK} strokeWidth={3.5} />
            <rect x={250} y={98} width={22} height={16} rx={3} fill="#d8a03a" stroke={INK} strokeWidth={2} />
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

/** Tong schnapps 2D (motif berulang, dari fig1 anatomy): badan + 5
 *  stave + 3 lingkar besi + bung + keran. tapTurn 0..1 = keran diputar
 *  (pegangan keran berputar 90 derajat, arah jelas). */
const BarrelSVG: React.FC<{ x: number; y: number; w?: number; tilt?: number; tapTurn?: number; zIndex?: number }> = ({ x, y, w = 260, tilt = 0, tapTurn = 0, zIndex = 5 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 1.1, transform: `rotate(${tilt}deg)`, zIndex }}>
    <svg width={w} height={w * 1.1} viewBox="0 0 100 110" style={{ display: "block" }}>
      {/* badan tong menggembung */}
      <path d="M15,8 Q5,55 15,102 L85,102 Q95,55 85,8 Z" fill="#6a4a2a" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {/* 5 stave: garis vertikal */}
      <path d="M30,10 Q27,55 30,100" fill="none" stroke="#3a2a18" strokeWidth={2.5} />
      <path d="M45,8 Q44,55 45,102" fill="none" stroke="#3a2a18" strokeWidth={2.5} />
      <path d="M60,8 Q61,55 60,102" fill="none" stroke="#3a2a18" strokeWidth={2.5} />
      <path d="M75,10 Q78,55 75,100" fill="none" stroke="#3a2a18" strokeWidth={2.5} />
      {/* 3 lingkar besi */}
      <path d="M10,22 Q50,28 90,22 L90,30 Q50,36 10,30 Z" fill="#2a2a26" stroke={INK} strokeWidth={2} />
      <path d="M7,51 Q50,57 93,51 L93,59 Q50,65 7,59 Z" fill="#2a2a26" stroke={INK} strokeWidth={2} />
      <path d="M10,82 Q50,88 90,82 L90,90 Q50,96 10,90 Z" fill="#2a2a26" stroke={INK} strokeWidth={2} />
      {/* tutup atas + bung */}
      <ellipse cx={50} cy={8} rx={35} ry={6} fill="#4a3a26" stroke={INK} strokeWidth={3} />
      <circle cx={50} cy={55} r={5} fill="#1a1410" stroke={INK} strokeWidth={2.5} />
      {/* keran di bawah kanan + pegangan yang berputar saat diputar */}
      <rect x={66} y={88} width={12} height={10} rx={2} fill="#2a2a26" stroke={INK} strokeWidth={2.5} />
      <g transform={`rotate(${tapTurn * 90} 72 93)`}>
        <rect x={66} y={90} width={14} height={5} rx={2} fill="#d8b25a" stroke={INK} strokeWidth={2} />
      </g>
    </svg>
  </div>
);

/** Kuda 2D (S8, BeanHead-adjacent, BUKAN GLB): profil samping menghadap
 *  kiri, pelana merah, kaki 4, ekor, surai. rear 0..1 = kuda rear ke
 *  ATAS (putar di kuku belakang); runX = kuda bergerak pergi setelah
 *  kaisar jatuh. */
const HorseSVG: React.FC<{ x: number; y: number; rear?: number; runX?: number }> = ({ x, y, rear = 0, runX = 0 }) => (
  <div
    style={{
      position: "absolute",
      left: x + runX,
      top: y,
      width: 560,
      height: 420,
      transform: `rotate(${-28 * rear}deg)`,
      transformOrigin: "390px 400px",
      zIndex: 4,
    }}
  >
    <svg width={560} height={420} viewBox="0 0 560 420" style={{ display: "block" }}>
      {/* ekor panjang berayun */}
      <path d="M425,175 Q480,200 472,300 Q468,335 452,318 Q462,245 420,200 Z" fill="#2a1a12" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* kaki belakang lurus menapak */}
      <line x1={370} y1={280} x2={375} y2={398} stroke="#4a3220" strokeWidth={22} strokeLinecap="round" />
      <line x1={400} y1={280} x2={405} y2={398} stroke="#5a4028" strokeWidth={22} strokeLinecap="round" />
      <rect x={360} y={392} width={32} height={14} rx={5} fill="#1a1410" stroke={INK} strokeWidth={3} />
      <rect x={390} y={392} width={32} height={14} rx={5} fill="#1a1410" stroke={INK} strokeWidth={3} />
      {/* badan besar + dada */}
      <ellipse cx={280} cy={220} rx={150} ry={78} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
      <ellipse cx={170} cy={225} rx={62} ry={68} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
      {/* leher TEBAL menjulang ke kepala */}
      <path d="M150,260 Q110,180 92,95 L148,72 Q180,150 215,195 L215,260 Z" fill="#6a4a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* kepala BESAR menghadap kiri: moncong + rahang + telinga.
          Ronde fix visual 1 Des 2026 (bill: kepala kuda kecil/gelap
          tidak kebaca): kepala diperbesar 1.35x di sekitar leher,
          warna lebih terang (#8a6238 lawan leher/badan #6a4a2a) +
          rim light bulan di atas tengkorak, supaya langsung kebaca
          sebagai kuda dalam sekali lihat meski sebagian di belakang
          kaki kaisar yang jatuh. */}
      <g transform="translate(105 105) scale(1.35) translate(-105 -105)">
      <path d="M92,95 Q58,68 42,98 Q30,128 58,142 Q92,152 118,132 Q130,110 118,92 Z" fill="#8a6238" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M42,108 Q34,128 52,136 Q66,132 62,114 Z" fill="#5a4028" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M66,72 L76,38 L94,66 Z" fill="#8a6238" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M92,64 L106,34 L120,64 Z" fill="#8a6238" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M52,96 L72,84 L78,104 L58,112 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={78} cy={96} r={8} fill="#ffffff" stroke={INK} strokeWidth={3} />
      <circle cx={78} cy={96} r={4} fill={INK} />
      {/* rim light bulan di atas tengkorak */}
      <path d="M58,84 Q76,60 106,62 Q126,68 130,92" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      </g>
      {/* surai tebal sepanjang leher */}
      <path d="M148,72 Q120,140 96,100 L112,92 Q140,150 175,195 L215,195 Q185,140 148,72 Z" fill="#2a1a12" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {/* kaki depan TERANGKAT menekuk (rearing): paha ke depan-bawah,
          betis terlipat ke atas, kuku di udara */}
      <line x1={180} y1={280} x2={140} y2={340} stroke="#4a3220" strokeWidth={22} strokeLinecap="round" />
      <line x1={140} y1={340} x2={168} y2={292} stroke="#4a3220" strokeWidth={20} strokeLinecap="round" />
      <rect x={152} y={282} width={32} height={14} rx={5} fill="#1a1410" stroke={INK} strokeWidth={3} />
      <line x1={210} y1={280} x2={176} y2={336} stroke="#5a4028" strokeWidth={22} strokeLinecap="round" />
      <line x1={176} y1={336} x2={200} y2={292} stroke="#5a4028" strokeWidth={20} strokeLinecap="round" />
      <rect x={184} y={282} width={32} height={14} rx={5} fill="#1a1410" stroke={INK} strokeWidth={3} />
      {/* pelana merah + trim emas */}
      <path d="M230,138 Q280,120 330,138 L330,168 Q280,152 230,168 Z" fill={HUSSAR_RED} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M230,150 Q280,134 330,150" fill="none" stroke={HUSSAR_GOLD} strokeWidth={4} />
      {/* kendali */}
      <path d="M100,110 Q180,150 250,150" fill="none" stroke="#2a1a12" strokeWidth={4} strokeLinecap="round" />
      {/* rim light jingga di punggung */}
      <path d="M160,160 Q280,140 400,180" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
    </svg>
  </div>
);

/** Kilat moncong 2D (S5/S6): bintang 4 penjuru + lingkaran pijar,
 *  muncul seketika di `start`, padam dalam 20 frame. */
const MuzzleFlash: React.FC<{ x: number; y: number; local: number; start: number }> = ({ x, y, local, start }) => {
  const t = local - start;
  if (t < 0 || t > 20) return null;
  const sc = interpolate(t, [0, 5], [0, 1.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const op = interpolate(t, [5, 20], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x - 70, top: y - 70, width: 140, height: 140, opacity: op, transform: `scale(${sc})`, zIndex: 7 }}>
      <svg width={140} height={140} viewBox="0 0 140 140" style={{ display: "block" }}>
        <polygon points="70,0 80,38 122,16 94,56 140,70 94,84 122,124 80,102 70,140 60,102 18,124 46,84 0,70 46,56 18,16 60,38" fill="#ffd94a" stroke={FIRE_ORANGE} strokeWidth={4} strokeLinejoin="round" />
        <polygon points="70,28 78,58 108,48 86,70 108,92 78,82 70,112 62,82 32,92 54,70 32,48 62,58" fill="#ff9a2e" stroke={FIRE_ORANGE} strokeWidth={2.5} strokeLinejoin="round" />
        <circle cx={70} cy={70} r={26} fill="#ffffff" stroke={FIRE_ORANGE} strokeWidth={4} />
        <circle cx={70} cy={70} r={12} fill={FIRE_ORANGE} />
      </svg>
    </div>
  );
};

/** Kepul asap 2D (S5): 3 bola naik ke ATAS dan memudar (maksud jelas). */
const SmokePuff2D: React.FC<{ x: number; y: number; local: number; start: number }> = ({ x, y, local, start }) => {
  const t = local - start;
  if (t < 0 || t > 50) return null;
  const op = 0.28 * (1 - t / 50);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, zIndex: 7, opacity: op }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x + i * 18 - t * 0.4,
            top: y - t * 2.2 - i * 16,
            width: 30 + i * 14 + t * 0.3,
            height: 30 + i * 14 + t * 0.3,
            borderRadius: "50%",
            backgroundColor: "#b8c8d8",
          }}
        />
      ))}
    </div>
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
    <div style={{ position: "absolute", top: 480, left: 0, width: 1080, zIndex: 6 }}>
      {line(r1, "150 TO 10,000.")}
      {line(r2, "ALL KILLED BY")}
      {line(r3, "THEIR OWN SIDE.", 60)}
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
        The Army That Defeated Itself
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

/** Shot peta (S9, f1342-1386): Banat, dua hari kemudian — Sungai Timis
 *  (biru, berliku), Karansebes (bintang), Timisoara, Arad; panah Ottoman
 *  masuk dari selatan dan berhenti di sungai, lalu kamp, lalu kota
 *  (aturan 1/3: panah tidak meluncur tanpa henti); zona menyala
 *  berurutan sungai -> kamp -> kota (prinsip hairline). Bentuk digambar
 *  dari nol (referensi bentuk: peta Banat umum). PETA MENGISI FRAME
 *  BESAR (pelajaran Video34): viewBox dipotong rapat supaya area kosong
 *  tidak setengah frame; ketinggian SVG 1460 dari 1920 (76% tinggi frame). */
const MapOverlay: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const t = Math.max(0, local);
  const inE = (d: number) => interpolate(t, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  // Panah Ottoman: masuk dari selatan, BERHENTI di sungai (f8-14),
  // lalu kamp (f22-28), lalu kota Karansebes (f40-44).
  const ax = interpolate(t, [0, 8, 14, 22, 28, 40, 44], [700, 688, 688, 650, 650, 624, 622], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ay = interpolate(t, [0, 8, 14, 22, 28, 40, 44], [1150, 980, 980, 760, 760, 620, 608], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#123a5c", zIndex: 5 }}>
      <div style={{ position: "absolute", top: 60, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 58, letterSpacing: 4, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726, 0 8px 16px rgba(0,0,0,0.4)" }}>
        BANAT — TWO DAYS LATER
      </div>
      <svg viewBox="0 0 1080 1180" style={{ position: "absolute", top: 140, left: 0, width: 1080, height: 1460, opacity: inE(0) }}>
        {/* tanah Banat (kertas peta) */}
        <rect x={0} y={0} width={1080} height={1180} fill="#d8cba8" />
        {/* garis batas wilayah (putus-putus) */}
        <path d="M60,60 L1020,60 L1020,1120 L60,1120 Z" fill="none" stroke="#8a7a5a" strokeWidth={4} strokeDasharray="18 12" />
        {/* Sungai Timis: berliku dari timur laut ke barat daya */}
        <path d="M950,60 C880,220 760,320 700,480 C660,600 700,760 620,900 C560,1010 400,1080 280,1120" fill="none" stroke="#1d5a8a" strokeWidth={26} strokeLinecap="round" />
        <path d="M950,60 C880,220 760,320 700,480 C660,600 700,760 620,900 C560,1010 400,1080 280,1120" fill="none" stroke="#8fb9de" strokeWidth={8} strokeLinecap="round" />
        {/* zona menyala berurutan: sungai -> kamp -> kota */}
        <circle cx={650} cy={760} r={95} fill="#ffd94a" opacity={0.3 * inE(12)} />
        <circle cx={622} cy={608} r={105} fill="#e85d1f" opacity={0.35 * inE(24)} />
        {/* kota Arad (utara) */}
        <circle cx={450} cy={180} r={12} fill="#241726" stroke="#f5f2ea" strokeWidth={3} />
        <text x={450} y={150} fontSize={26} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">ARAD</text>
        {/* kota Timisoara (barat) */}
        <circle cx={350} cy={350} r={12} fill="#241726" stroke="#f5f2ea" strokeWidth={3} />
        <text x={350} y={320} fontSize={26} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">TIMISOARA</text>
        {/* kamp Austria (tenda) */}
        <path d="M622,730 L678,730 L650,692 Z" fill="#a81e2a" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        <text x={470} y={770} fontSize={24} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">AUSTRIAN CAMP</text>
        {/* Karansebes (bintang) */}
        <path d={starPath(622, 608, 22, 9)} fill="#e85d1f" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        <text x={470} y={545} fontSize={30} fontWeight={900} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">KARANSEBES</text>
        {/* label sungai */}
        <text x={800} y={880} fontSize={26} fontWeight={800} fill="#123a5c" fontFamily="Poppins, sans-serif" textAnchor="middle" transform="rotate(58 800 880)">TIMIS RIVER</text>
        {/* panah Ottoman dari selatan */}
        <line x1={700} y1={1150} x2={ax} y2={ay} stroke="#c23a12" strokeWidth={10} strokeLinecap="round" />
        <g transform={`translate(${ax} ${ay}) rotate(-30)`}>
          <polygon points="0,-24 15,16 0,8 -15,16" fill="#c23a12" stroke="#241726" strokeWidth={3} strokeLinejoin="round" />
        </g>
        <text x={780} y={1130} fontSize={26} fontWeight={900} fill="#c23a12" fontFamily="Poppins, sans-serif" textAnchor="middle">OTTOMANS</text>
        {/* kompas */}
        <g transform="translate(960 980)">
          <circle r={34} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
          <polygon points="0,-24 8,10 0,4 -8,10" fill="#c23a12" />
          <text y={-40} fontSize={22} fontWeight={900} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">N</text>
        </g>
        {/* label wilayah */}
        <text x={300} y={700} fontSize={30} fontWeight={800} fill="#8a7a5a" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={6}>BANAT</text>
      </svg>
    </div>
  );
};
/** Frame foto (S10, f1387-1452): potret Kaisar Joseph II oleh
 *  Jean-Herman Faber, abad ke-18 (Wikimedia Commons, PUBLIC DOMAIN).
 *  Foto potret 677x999. Label jujur di layar: ini POTRET kaisar,
 *  BUKAN foto peristiwa (tidak ada foto dari 1788). */
const PhotoFrame: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#0e2438", zIndex: 5 }}>
    {/* cahaya dingin dari atas */}
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(120,180,220,0.35), rgba(14,36,56,0) 70%)" }} />
    <div
      style={{
        position: "absolute",
        left: 260,
        top: 240,
        width: 560,
        border: "10px solid #f5f2ea",
        boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
        transform: `scale(${interpolate(local, [0, 18], [0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC })})`,
        opacity: interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}
    >
      <img src={staticFile("karansebes-joseph-ii.jpg")} alt="Portrait of Emperor Joseph II by Jean-Herman Faber, 18th century" style={{ width: "100%", display: "block" }} />
    </div>
    <div style={{ position: "absolute", top: 1120, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
      EMPEROR JOSEPH II
    </div>
    <div style={{ position: "absolute", top: 1200, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#e8d5a8" }}>
      Portrait by Jean-Herman Faber, 18th century
    </div>
    <div style={{ position: "absolute", top: 1280, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#9fc4e0" }}>
      Photo: Public Domain, Wikimedia Commons
    </div>
    <div style={{ position: "absolute", top: 1360, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#9fc4e0" }}>
      No photograph of the 1788 battle exists.
    </div>
  </div>
);

const Scene1: React.FC<{ local: number }> = ({ local }) => {
  // Hook: hussar berjalan MASUK dari kanan (walk cycle, badan maju
  // jelas ke kiri), berhenti di samping tong schnapps besar.
  // HIDUP: hussar menoleh ke tong saat berhenti (headTilt snap ke -8
  // di local 90); api unggun + sungai berkilau di dunia 3D.
  // Ronde fix visual 1 Des 2026 (bill: hussar terpotong tepi kanan
  // di f80): jalan selesai di local 90 (dulu 120) — di f80 dia sudah
  // di x~543, tepi kanan badan sudah masuk frame penuh meski push-in
  // 1.16; posisi berhenti tetap 480, still f140 tidak berubah.
  const walkX = interpolate(local, [0, 90], [1050, 480], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stopped = local >= 90;
  const headTilt = interpolate(local, [90, 102], [0, -8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={120} y={820} scale={0.95} />
      <BeanHead x={120} y={820} scale={0.95} kind="infantryman" pose="stand" expr="stern" local={local} lean={-3} headTilt={6} />
      <BarrelSVG x={420} y={1150} w={340} />
      <ContactShadow x={walkX} y={900} scale={1.2} />
      <BeanHead x={walkX} y={900} scale={1.2} kind="hussar" pose={stopped ? "stand" : "walk"} expr="stern" local={local} lean={stopped ? -4 : 5} headTilt={headTilt} />
    </AbsoluteFill>
  );
};

const Scene2: React.FC<{ local: number }> = ({ local }) => {
  // Tentara Austria berbaris masuk kamp di tepi sungai Timis:
  // kolom 3 infanteri berjalan kiri ke kanan (walk cycle, badan maju
  // jelas, bayangan ikut x yang sama). HIDUP: barisan masuk satu demi
  // satu (stagger 220 px); bendera + sungai di dunia 3D.
  const baseX = interpolate(local, [0, 225], [-80, 900], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // Kolom berbaris dengan KEDALAMAN: skala + garis tanah berbeda per
  // kolom (depan besar/rendah, belakang kecil/tinggi), bukan 3 klon.
  // Ronde 3: seluruh kolom dinaikkan 65 px — kaki kolom depan (y 900)
  // sebelumnya 47 px masuk pita sungai (tepi sungai S2 di ~1435);
  // kini kaki depan di ~1410, jelas di tanah kering di atas sungai.
  const COL = [
    { scale: 1.15, y: 835 },
    { scale: 1.05, y: 813 },
    { scale: 0.95, y: 791 },
  ];
  return (
    <AbsoluteFill>
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <ContactShadow x={baseX - i * 220} y={COL[i].y} scale={COL[i].scale} />
          <BeanHead x={baseX - i * 220} y={COL[i].y} scale={COL[i].scale} kind="infantryman" pose="walk" expr="stern" local={local + i * 4} lean={4} headTilt={-3} />
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ local: number }> = ({ local }) => {
  // Hussar membeli schnapps: pedagang menunjuk tong; hussar memutar
  // keran (tapTurn 40-50), schnapps mengalir TURUN ke gelas (50-80),
  // gelas terisi (60-90), hussar mengangkat gelas dan minum, lalu
  // tertawa (snap laugh di local 100). HIDUP: keran berputar, aliran
  // turun, gelas terisi, kepala hussar menoleh ke pedagang lalu ke gelas.
  const tapTurn = interpolate(local, [40, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const streamH = interpolate(local, [50, 80], [0, 34], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fillH = interpolate(local, [60, 90], [0, 44], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const glassOp = interpolate(local, [90, 100], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const drinking = local >= 90;
  const hussarExpr = local >= 100 ? "laugh" : "stern";
  // Ronde 3: pedagang + hussar + tong + gelas dinaikkan — kaki hussar
  // sebelumnya 25 px masuk pita sungai (tepi sungai S3 di ~1480),
  // gelas 67 px masuk air; kini kaki di ~1435-1455 dan dasar gelas
  // di ~1460, jelas di tanah kering. Tong naik 80 px supaya keran
  // tetap di atas bibir gelas (aliran tetap mengalir TURUN ke gelas).
  return (
    <AbsoluteFill>
      <ContactShadow x={140} y={860} scale={1.15} />
      <BeanHead x={140} y={860} scale={1.15} kind="trader" pose="point" expr="smile" local={local} lean={5} headTilt={-4} />
      <BarrelSVG x={380} y={1120} w={260} tapTurn={tapTurn} />
      {/* aliran schnapps TURUN dari keran ke gelas: emas terang, tebal,
          tepat di bawah keran tong (keran di x~552, y~1372). */}
      {local >= 50 && (
        <div style={{ position: "absolute", left: 544, top: 1368, width: 16, height: streamH, backgroundColor: "#ffd94a", border: `2px solid ${INK}`, zIndex: 6 }} />
      )}
      {/* gelas BESAR di tanah di bawah keran, terisi schnapps + highlight */}
      <div style={{ position: "absolute", left: 508, top: 1378, width: 96, height: 82, opacity: glassOp, zIndex: 6 }}>
        <div style={{ position: "absolute", inset: 0, border: `4px solid ${INK}`, borderRadius: 8, backgroundColor: "rgba(245,242,234,0.9)" }} />
        <div style={{ position: "absolute", left: 6, bottom: 6, width: 84, height: fillH + 14, backgroundColor: "#d8a03a", borderRadius: 4 }} />
        <div style={{ position: "absolute", left: 12, top: 8, width: 10, height: 60, backgroundColor: "#ffffff", opacity: 0.75, borderRadius: 5 }} />
      </div>
      <ContactShadow x={620} y={830} scale={1.25} />
      <BeanHead x={620} y={830} scale={1.25} kind="hussar" pose={drinking ? "drink" : "pointL"} expr={hussarExpr} local={local} lean={drinking ? -5 : 6} headTilt={drinking ? -6 : -10} />
    </AbsoluteFill>
  );
};

const Scene4: React.FC<{ local: number }> = ({ local }) => {
  // Infanteri menyeberangi sungai: berjalan mengarungi (wade, kaki
  // terangkat tinggi bergantian, badan maju jelas), lengan kanan
  // terangkat menunjuk ke tong; cipratan di kaki tiap langkah.
  // Hussar menjaga tong, lengan menyilang, snap ke marah di local 90
  // (saat tuntutan datang) dan menoleh ke infanteri.
  const walkX = interpolate(local, [0, 176], [-150, 280], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stepIdx = Math.floor(local / 16) % 2;
  const infExpr = local >= 100 ? "angry" : "stern";
  const hussarExpr = local >= 90 ? "angry" : "stern";
  const hussarTilt = interpolate(local, [90, 102], [0, -8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // Ronde 3: tepi sungai S4 di ~1371 (terukur di still) — kaki hussar
  // sebelumnya 92 px masuk air, infanteri mengarungi sampai pinggang.
  // Hussar naik 120 px (kaki ~1335, jelas di tanah kering); infanteri
  // naik 135 px (kaki ~1415) supaya garis air di BETIS (air dangkal),
  // bukan menutupi kaki; cipratan ikut ke garis air (~1352-1364).
  // Ronde fix visual 1 Des 2026 (bill: kaki infanteri di tepi air,
  // seperti berdiri DI ATAS garis air): infanteri naik lagi 100 px
  // (y 815 -> 715, kaki ~1315, 56 px DI ATAS garis air) — dia baru
  // melangkah keluar dari sungai ke tepi kering; cipratan tetap di
  // garis air di bawah kakinya (air yang baru diseberangi).
  return (
    <AbsoluteFill>
      {/* cipratan di kaki yang mengarungi, bergantian kiri-kanan */}
      <div style={{ position: "absolute", left: walkX + 170 + (stepIdx === 0 ? 0 : 60), top: 1352, width: 34, height: 20, borderRadius: "50%", backgroundColor: "#eaf4ff", border: `3px solid ${INK}`, opacity: 0.85, zIndex: 5 }} />
      <div style={{ position: "absolute", left: walkX + 230 - (stepIdx === 0 ? 0 : 60), top: 1364, width: 24, height: 14, borderRadius: "50%", backgroundColor: "#9fc4e0", opacity: 0.7, zIndex: 5 }} />
      <ContactShadow x={walkX} y={715} scale={1.2} />
      <BeanHead x={walkX} y={715} scale={1.2} kind="infantryman" pose="wade" expr={infExpr} local={local} lean={5} headTilt={-4} />
      <ContactShadow x={700} y={760} scale={1.15} />
      <BeanHead x={700} y={760} scale={1.15} kind="hussar" pose="cross" expr={hussarExpr} local={local} lean={-4} headTilt={hussarTilt} />
    </AbsoluteFill>
  );
};

const Scene5: React.FC<{ local: number }> = ({ local }) => {
  // Satu tembakan: penembak mengangkat musket (antisipasi), kilat
  // moncong BESAR meletus di local 55, asap mengepul ke ATAS;
  // penyeru menunjuk ke pepohonan gelap dan snap kaget (mulut "O")
  // di local 60. HIDUP: kilat + asap + snap ekspresi + kepala
  // penyeru menoleh ke arah tembakan.
  const shooterExpr = local >= 55 ? "shock" : "stern";
  const shouterExpr = local >= 60 ? "shock" : "worried";
  const shouterTilt = interpolate(local, [55, 63], [0, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={300} y={880} scale={1.25} />
      <BeanHead x={300} y={880} scale={1.25} kind="infantryman" pose="shoot" expr={shooterExpr} local={local} lean={-5} headTilt={-4} />
      {/* moncong musket: kotak (345,58) skala 1.25 di (300,880) */}
      <MuzzleFlash x={746} y={1087} local={local} start={55} />
      <SmokePuff2D x={736} y={1072} local={local} start={58} />
      <ContactShadow x={700} y={900} scale={1.2} />
      <BeanHead x={700} y={900} scale={1.2} kind="infantryman" pose="pointL" expr={shouterExpr} local={local} lean={6} headTilt={shouterTilt} />
    </AbsoluteFill>
  );
};

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // Seluruh kamp saling tembak: dua penembak menghadap berlawanan,
  // kilatan moncong bergantian kiri (20-30, 75-85) lalu kanan (45-55,
  // 100-110); satu tentara merunduk di balik tong di local 30.
  // HIDUP: kilatan bergantian + tentara merunduk ke bawah + asap
  // menebal di dunia 3D.
  const ducking = local >= 30;
  return (
    <AbsoluteFill>
      <ContactShadow x={120} y={880} scale={1.2} />
      <BeanHead x={120} y={880} scale={1.2} kind="infantryman" pose="shoot" expr="angry" local={local} lean={-5} headTilt={-4} />
      <MuzzleFlash x={548} y={1079} local={local} start={20} />
      <MuzzleFlash x={548} y={1079} local={local} start={75} />
      <ContactShadow x={700} y={880} scale={1.2} />
      <BeanHead x={700} y={880} scale={1.2} kind="infantryman" pose="shoot" expr="angry" local={local} lean={5} headTilt={4} flip />
      <MuzzleFlash x={704} y={1079} local={local} start={45} />
      <MuzzleFlash x={704} y={1079} local={local} start={100} />
      <ContactShadow x={480} y={900} scale={1.15} />
      <BeanHead x={480} y={900} scale={1.15} kind="infantryman" pose={ducking ? "duck" : "stand"} expr="worried" local={local} lean={ducking ? 0 : 3} headTilt={ducking ? 8 : 0} />
      {/* Ronde 3: tong dikecilkan (w 300 -> 240) + dinaikkan (y 1300 ->
          1216) — dasar tong sebelumnya ~100 px masuk pita sungai
          (tepi sungai S6 di ~1500); kini dasar di ~1480, jelas di
          tanah kering, dan ujung api unggun tetap terlihat di atas tong. */}
      <BarrelSVG x={420} y={1216} w={240} />
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // Colloredo memerintahkan meriam: lengan kanan TERANGKAT, lalu
  // MENYAPU KE BAWAH di local 40 (pose "order"); juru meriam menunjuk
  // ke meriam; meriam di dunia 3D menembak di local 45 (recoil ke
  // BELAKANG + roda berputar mundur + asap besar).
  // Lengan Colloredo: terangkat + menyapu ke bawah (order, local<40),
  // lalu MENUNJUK LURUS KE MERIAM (point, local>=40) — arah jelas.
  const collPose = local >= 40 ? "point" : "order";
  // Ronde 3: Colloredo + juru meriam dinaikkan 40 px — kaki keduanya
  // sebelumnya 15-25 px masuk pita sungai (tepi sungai S7 di ~1480);
  // kini kaki di ~1455-1465, jelas di tanah kering. Linstock + ujung
  // membara ikut naik 40 px supaya tetap tersambung ke tangan juru.
  return (
    <AbsoluteFill>
      <ContactShadow x={100} y={840} scale={1.25} />
      <BeanHead x={100} y={840} scale={1.25} kind="colloredo" pose={collPose} expr="stern" local={local} lean={-4} headTilt={-4} />
      <ContactShadow x={480} y={880} scale={1.15} />
      <BeanHead x={480} y={880} scale={1.15} kind="infantryman" pose="point" expr="stern" local={local} lean={5} headTilt={-3} />
      {/* linstock juru meriam: tongkat panjang dari tangan juru meriam
          ke vent meriam, ujung membara — meriam di kanan juru meriam. */}
      <div style={{ position: "absolute", left: 838, top: 1065, width: 130, height: 8, backgroundColor: "#3a2a18", border: `3px solid ${INK}`, borderRadius: 4, transform: "rotate(-35deg)", transformOrigin: "left center", zIndex: 6 }} />
      <div style={{ position: "absolute", left: 936, top: 980, width: 26, height: 26, borderRadius: "50%", backgroundColor: "#ffd94a", border: `3px solid ${INK}`, zIndex: 6 }} />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // Kaisar jatuh dari kuda: antisipasi — kuda rear ke ATAS (local
  // 20-32); kaisar snap kaget (local 28), lalu meluncur jatuh ke BAWAH
  // (local 32-60, ease-in); kuda bergerak pergi (local 70-110);
  // ajudan berlari MASUK dari kanan (local 60-110); debu naik di
  // titik jatuh (local 55-90).
  const rear = interpolate(local, [20, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const runX = interpolate(local, [70, 110], [0, 320], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const empY = interpolate(local, [32, 60], [744, 910], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  // Ronde 3: titik akhir jatuh dinaikkan 70 px (980 -> 910) — kaki
  // kaisar yang jatuh sebelumnya ~70 px masuk pita sungai (tepi S8
  // di ~1500); kini kaki di ~1485, jelas di tanah kering. Debu di
  // titik jatuh dibiarkan (sudah sejajar titik pendaratan baru).
  const empX = interpolate(local, [32, 60], [330, 180], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  const empLean = interpolate(local, [32, 60], [0, -35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const empExpr = local >= 28 ? "shock" : "stern";
  const empPose = local < 32 ? "ride" : "fall";
  const aideX = interpolate(local, [60, 110], [1050, 720], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dustOp = interpolate(local, [55, 70, 90], [0, 0.7, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <HorseSVG x={260} y={1050} rear={rear} runX={runX} />
      <ContactShadow x={empX} y={empY} scale={1.15} />
      <BeanHead x={empX} y={empY} scale={1.15} kind="emperor" pose={empPose} expr={empExpr} local={local} lean={empLean} headTilt={0} />
      {/* debu di titik jatuh */}
      <div style={{ position: "absolute", left: 300, top: 1440, width: 90, height: 40, borderRadius: "50%", backgroundColor: "#8a7a5a", opacity: dustOp, zIndex: 5 }} />
      <div style={{ position: "absolute", left: 380, top: 1455, width: 60, height: 28, borderRadius: "50%", backgroundColor: "#a89a7a", opacity: dustOp, zIndex: 5 }} />
      <ContactShadow x={aideX} y={950} scale={1.1} />
      <BeanHead x={aideX} y={950} scale={1.1} kind="infantryman" pose="walk" expr="worried" local={local} lean={5} headTilt={-6} />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Banat (MapOverlay di Video42, bukan di sini). */}
  </AbsoluteFill>
);

const Scene10: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Foto potret Joseph II (PhotoFrame di Video42). */}
  </AbsoluteFill>
);

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // Kamp hancur saat fajar dingin (dunia 3D: tong tergeletak, tenda
  // mengendur, gagak terbang) + teks twist reveal bertahap.
  return (
    <AbsoluteFill>
      <TwistText local={local} />
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => {
  // End card: hussar mengangkat tong schnapps ke atas (pose raise,
  // snap laugh di local 25); bendera turun setengah tiang di dunia 3D.
  const hussarExpr = local >= 25 ? "laugh" : "smile";
  // Ronde 3: hussar + tong dinaikkan — kaki hussar sebelumnya ~30 px
  // masuk pita sungai, dasar tong ~40 px masuk air (tepi sungai S12
  // di ~1500); kini kaki di ~1475 dan dasar tong di ~1470, jelas di
  // tanah kering di atas sungai.
  return (
    <AbsoluteFill>
      <ContactShadow x={360} y={850} scale={1.25} />
      <BeanHead x={360} y={850} scale={1.25} kind="hussar" pose="raise" expr={hussarExpr} local={local} lean={-5} headTilt={-4} />
      {/* tong BERPIJAK DI TANAH di samping hussar (tegak, miring kecil,
          bayangan di bawahnya); lengan terangkat = bersorak/toast. */}
      <ContactShadow x={700} y={1250} scale={0.9} />
      <BarrelSVG x={700} y={1250} w={200} tilt={-8} />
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
 *  kata, local awal tampil, durasi (frame). S9 peta (caption peta
 *  gantinya); S10 foto (label foto gantinya); S11 teks twist (TwistText
 *  gantinya); S12 end card.
 *  S6 "FRIENDLY FIRE" fontSize 88 supaya muat satu baris. */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number }> = {
  0: { word: "NEVER ARRIVED", at: 0, dur: 264, fontSize: 88 },
  1: { word: "1788", at: 0, dur: 214, fontSize: 120 },
  2: { word: "SCHNAPPS", at: 0, dur: 156, fontSize: 100 },
  3: { word: "NO!", at: 0, dur: 162, fontSize: 130 },
  4: { word: "TURKS!", at: 0, dur: 123, fontSize: 120 },
  5: { word: "FRIENDLY FIRE", at: 0, dur: 144, fontSize: 88 },
  6: { word: "CANNONS", at: 0, dur: 139, fontSize: 110 },
  7: { word: "THE EMPEROR", at: 0, dur: 140, fontSize: 88 },
};
export const Video42: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showPhoto = frame >= PHOTO_A && scene === 9;
  const showLabel = !showMap && !showPhoto && local < 150;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  // KAMERA LOCKED-OFF (aturan kamera bill 28 Nov): hanya 2 push-in.
  // S1 hook: cepat 1 -> 1.16 dalam 10 frame; S11 twist: lambat
  // 1 -> 1.08 dalam 100 frame. Easing ENERGETIC (MOTION.md).
  const zoom =
    scene === 0
      ? interpolate(local, [0, 10], [1, 1.16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC })
      : scene === 10
        ? interpolate(local, [0, 100], [1, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC })
        : 1;
  const panX = 0;
  const panY = 0;

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bw = BEAT_WORDS[scene];
  // S9 seluruhnya peta (tidak ada kata kunci — caption peta gantinya).
  const showBeatWord = !!bw && !showMap && !showPhoto && local >= bw.at && local < bw.at + bw.dur;

  const Current = SCENES[scene];
  return (
    <AbsoluteFill style={{ background: "#141a28" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, transformOrigin: "50% 55%" }}>
        <World3D scene={scene} local={local} />
        {!showMap && !showPhoto && <Current local={local} />}
        {showMap && <MapOverlay local={frame - MAP_A} />}
        {showPhoto && <PhotoFrame local={local} />}
      </div>
      {showLabel && label && <DateLabel text={label} />}
      {showBeatWord && bw && <BeatWord word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} />}
      {phrase && <KaraokeText phrase={phrase.phrase} />}
    </AbsoluteFill>
  );
};
