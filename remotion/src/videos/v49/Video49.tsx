// "Video49": 335-Year War, History Rush #23.
// "The War That Lasted 335 Years. Nobody Died."
// 12 adegan (span SEMENTARA proporsi Karansebes di story.ts — UPDATE ke
// timing WhisperX asli saat audio/TIMING.md muncul), 3 beat, 2 lokasi
// (Kepulauan Scilly / laut + pulau yang sama 1986).
// Maret 1651: Tromp tiba di Scilly menuntut ganti rugi atas kapal dagang
// Belanda yang dirampas Royalist; satu surat bilang dia menyatakan perang
// — khusus kepada Scilly, bukan Inggris (framing alleged war, L10
// menegaskan sejarawan masih berdebat). Juni 1651 Blake memaksa Royalist
// menyerah; Belanda pulang tanpa menembak. Tidak ada damai sampai 1986:
// Roy Duncan menulis ke kedutaan 1985; 17 Apr 1986 Huydecoper datang naik
// helikopter membawa scroll dan menyatakan damai. 1986-1651 = 335 tahun,
// nol pertempuran, nol tembakan (Belanda-Scilly), nol korban.
// Fakta terverifikasi di RESEARCH-BRIEF.md. Bendera 1651 oranye-putih-
// biru (Prinsenvlag), BUKAN merah-putih-biru modern.
// KARAKTER: tromp (mantel biru tua + selempang oranye-putih-biru +
// tricorn + pedang), grenville (mantel cokelat + tricorn, islander),
// blake (mantel biru gelap + bicorne), duncan (kemeja modern + kacamata,
// 1985), huydecoper (jas gelap + dasi, duta besar 1986, membawa scroll).
// NADA: perang absurd yang tidak pernah terjadi, boleh ringan; twist
// akhir bisa dikutip. GERAK: ENERGETIC (MOTION.md — ease-out-expo,
// 100-250 ms, overshoot 15-30% di pop). ATURAN KEJELASAN GERAK (bill
// 1 Des 2026, MENGIKAT): setiap gerakan JELAS dan bermaksud. Jalan =
// kaki naik-turun bergantian DAN badan maju jelas. Menunjuk = lengan
// terangkat lurus ke arah yang jelas. Snap ekspresi = mata/mulut berubah
// seketika dan besar. Prop = arah + tujuan kelihatan. LARANGAN KERAS:
// TIDAK ADA sin(local*...) bebas pada badan atau kepala; kepala hanya
// menoleh ke arah yang jelas; TIDAK ADA loop kedip idle; TIDAK ADA
// pointPump. KAMERA GLIDING 90% (bill 4 Des 2026): tiap shot kamera
// bergerak pelan dan halus sepanjang shot (smootherstep dolly-in +
// pan kecil bermaksud), bukan locked-off. S1 hook tetap punch cepat
// 1->1.16 dalam 10 f lalu creep pelan; S11 twist push-in 1.02->1.08.
// Zoom dijaga 1.02-1.19 dan pan maks 16 px supaya tepi frame tetap
// tertutup dan kepala/prop tidak terpotong. Tidak ada adegan jalan
// kaki di video ini (semua pose stand/point/cross/holdScroll/write/
// raise), jadi larangan drift lateral saat jalan tidak mengikat shot
// mana pun. Motif yang diulang: SCROLL / GULUNGAN
// (S4 deklarasi -> S11 damai) + BENDERA oranye-putih-biru.
// Palet komplementer KONSISTEN: biru laut lawan oranye Belanda.
// VISUAL (VISUAL-COMPARISON.md): TIDAK ADA Parapet / pita gelap di
// dasar frame; foreground organik; langit biru cerah, laut turquoise,
// pasir terang. Teks karaoke Poppins ExtraBold putih outline hitam
// tebal, 46px, maxWidth 920, bottom 430 (spesifikasi Lustig v3).
// TOTAL_FRAMES = 1800. world3d.tsx v49 SUDAH ADA — file ini HANYA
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
const TROMP_GOLD = "#d8b25a"; // kancing emas Tromp
const SASH_ORANGE = "#e8641c"; // selempang oranye-putih-biru Tromp
const SASH_BLUE = "#1d4a8a";
const BLAKE_GOLD = "#d8b25a"; // epaulet emas Blake
const DUNCAN_TIE = "#1d4a8a"; // dasi Duncan
const HUY_TIE = "#a81e2a"; // dasi Huydecoper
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

type CharKind = "tromp" | "grenville" | "blake" | "duncan" | "huydecoper";
type CharPose = "stand" | "surrender" | "walk" | "point" | "pointL" | "cross" | "carry" | "raise" | "drink" | "wade" | "shoot" | "duck" | "fall" | "ride" | "order" | "sit" | "write" | "holdScroll";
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
  kind = "tromp",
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
    kind === "tromp"
      ? "#1d3a5a"
      : kind === "grenville"
        ? "#7a5a34"
        : kind === "blake"
          ? "#16283e"
          : kind === "duncan"
            ? "#7ec8e8"
            : "#2a2a30";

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
        {/* tromp: mantel biru tua + selempang oranye-putih-biru +
            kancing emas + sabuk + pedang di pinggang */}
        {kind === "tromp" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#1a1410" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={TROMP_GOLD} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={TROMP_GOLD} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={TROMP_GOLD} stroke={INK} strokeWidth={2.5} />
            {/* selempang oranye-putih-biru menyilang (Prinsenvlag) */}
            <path d="M138,206 L222,380" stroke={SASH_ORANGE} strokeWidth={14} strokeLinecap="round" />
            <path d="M146,206 L214,380" stroke="#f5f2ea" strokeWidth={5} strokeLinecap="round" />
            <path d="M154,206 L206,380" stroke={SASH_BLUE} strokeWidth={5} strokeLinecap="round" />
            {/* pedang di pinggang kiri */}
            <path d="M124,356 Q110,400 106,444" fill="none" stroke="#3a2a18" strokeWidth={9} strokeLinecap="round" />
            <circle cx={106} cy={448} r={5} fill={TROMP_GOLD} stroke={INK} strokeWidth={2.5} />
            <circle cx={126} cy={352} r={7} fill={TROMP_GOLD} stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* grenville: mantel cokelat + kemeja putih + kancing + sabuk */}
        {kind === "grenville" && (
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
        {/* blake: mantel biru gelap + kerah putih + epaulet emas + kancing */}
        {kind === "blake" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#0a1428" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BLAKE_GOLD} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BLAKE_GOLD} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BLAKE_GOLD} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={128} cy={216} rx={16} ry={8} fill={BLAKE_GOLD} stroke={INK} strokeWidth={3} />
            <ellipse cx={232} cy={216} rx={16} ry={8} fill={BLAKE_GOLD} stroke={INK} strokeWidth={3} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* duncan: kemeja modern biru muda + dasi + saku */}
        {kind === "duncan" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#3a3a44" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={DUNCAN_TIE} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
            <path d="M172,210 L188,210 L184,300 L176,300 Z" fill={DUNCAN_TIE} stroke={INK} strokeWidth={3} />
            <rect x={200} y={250} width={26} height={30} rx={4} fill="#a8d8f0" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* huydecoper: jas gelap + kemeja putih + dasi merah + saku */}
        {kind === "huydecoper" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#1a1a20" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <path d="M172,210 L188,210 L184,300 L176,300 Z" fill={HUY_TIE} stroke={INK} strokeWidth={3} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <rect x={128} y={250} width={26} height={30} rx={4} fill="#f5f2ea" stroke={INK} strokeWidth={2.5} />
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

        {/* topi / rambut per kind: tromp topi lebar + bulu oranye;
            grenville tricorn; blake bicorne; duncan +
            huydecoper rambut modern (tanpa topi). */}
        {kind === "tromp" && (
          <>
            {/* topi lebar biru tua + bulu oranye */}
            <path d="M110,52 C110,22 140,10 180,10 C220,10 250,22 250,52 C220,38 200,34 180,34 C160,34 140,38 110,52 Z" fill="#1d3a5a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={180} cy={52} rx={92} ry={9} fill="#16283e" stroke={INK} strokeWidth={4} />
            <path d="M196,20 Q230,-8 246,14 Q228,26 206,30 Z" fill={SASH_ORANGE} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <circle cx={180} cy={30} r={6} fill={TROMP_GOLD} stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "grenville" && (
          <>
            {/* tricorn cokelat */}
            <path d="M84,52 L112,18 L180,4 L248,18 L276,52 L232,40 L180,30 L128,40 Z" fill="#4a3220" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M128,40 Q180,28 232,40" fill="none" stroke="#f5f2ea" strokeWidth={3} />
            <circle cx={180} cy={18} r={7} fill="#7a5a34" stroke={INK} strokeWidth={3} />
            {/* wig putih DIHAPUS (ronde 5): 2 bola putih di pipi
                terbaca seperti anting; tricorn saja sudah cukup. */}
          </>
        )}
        {kind === "blake" && (
          <>
            {/* bicorne biru gelap + trim emas */}
            <path d="M88,56 C88,20 130,6 180,6 C230,6 272,20 272,56 C246,34 214,26 180,26 C146,26 114,34 88,56 Z" fill="#14141a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M88,56 Q180,26 272,56 L272,66 Q180,40 88,66 Z" fill="#16283e" stroke={INK} strokeWidth={3} />
            <path d="M88,56 Q180,26 272,56" fill="none" stroke={BLAKE_GOLD} strokeWidth={3.5} strokeLinecap="round" />
            <circle cx={180} cy={34} r={8} fill={BLAKE_GOLD} stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "duncan" && (
          <>
            {/* rambut cokelat modern, rapi */}
            <path d="M96,96 C92,40 130,10 180,10 C230,10 268,40 264,96 C250,52 230,38 180,38 C130,38 110,52 96,96 Z" fill="#5a3a22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </>
        )}
        {kind === "huydecoper" && (
          <>
            {/* rambut abu-abu modern, rapi */}
            <path d="M96,96 C92,40 130,10 180,10 C230,10 268,40 264,96 C250,52 230,38 180,38 C130,38 110,52 96,96 Z" fill="#9a9a92" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </>
        )}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
        {kind === "duncan" && (
          <>
            <circle cx={152} cy={118} r={16} fill="none" stroke={INK} strokeWidth={3.5} />
            <circle cx={208} cy={118} r={16} fill="none" stroke={INK} strokeWidth={3.5} />
            <line x1={168} y1={118} x2={192} y2={118} stroke={INK} strokeWidth={3.5} />
            <line x1={136} y1={118} x2={120} y2={110} stroke={INK} strokeWidth={3.5} />
            <line x1={224} y1={118} x2={240} y2={110} stroke={INK} strokeWidth={3.5} />
          </>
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
        {/* gelas schnapps di tangan kanan (pose drink) */}
        {pose === "drink" && (
          <g>
            <rect x={246} y={84} width={30} height={34} rx={5} fill="#f5f2ea" stroke={INK} strokeWidth={3.5} />
            <rect x={250} y={98} width={22} height={16} rx={3} fill="#d8a03a" stroke={INK} strokeWidth={2} />
          </g>
        )}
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
      {line(r1, "ONE LETTER IS")}
      {line(r2, "THE ONLY PROOF.")}
      {line(r3, "ONE QUESTION ENDED IT.", 54)}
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
        The War That Lasted 335 Years. Nobody Died.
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

/** Shot peta (S9, f1432-1520): Scilly + Cornwall + Land's End —
 *  5 pulau berpenghuni (St Mary's, Tresco, St Martin's, Bryher,
 *  St Agnes) + ~140 pulau/batu; panah rute helikopter dari London
 *  (timur) ke Scilly (barat daya, 28 mil dari Land's End); zona
 *  menyala berurutan London -> Land's End -> Scilly; kata PEACE
 *  sebagai banner. Bentuk digambar dari nol (referensi bentuk: peta
 *  Scilly/Cornwall umum). PETA MENGISI FRAME BESAR (pelajaran
 *  Video34): viewBox dipotong rapat; ketinggian SVG 1460 dari 1920. */
const MapOverlay: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const t = Math.max(0, local);
  const inE = (d: number) => interpolate(t, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  // Panah helikopter: dari London (kanan) BERHENTI di Land's End
  // (f8-16), lalu ke Scilly (f24-36); helikopter mengikuti ujung panah.
  const hx = interpolate(t, [0, 8, 16, 24, 36], [880, 700, 700, 380, 300], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hy = interpolate(t, [0, 8, 16, 24, 36], [300, 420, 420, 620, 660], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#123a5c", zIndex: 5 }}>
      <div style={{ position: "absolute", top: 60, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 54, letterSpacing: 4, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726, 0 8px 16px rgba(0,0,0,0.4)" }}>
        ISLES OF SCILLY — APRIL 1986
      </div>
      <div style={{ position: "absolute", top: 150, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 110, letterSpacing: 10, color: "#ffd94a", textShadow: "6px 0 0 #241726, -6px 0 0 #241726, 0 6px 0 #241726, 0 -6px 0 #241726, 0 10px 18px rgba(0,0,0,0.45)", opacity: inE(30), zIndex: 6 }}>
        PEACE
      </div>
      <svg viewBox="0 0 1080 1500" style={{ position: "absolute", top: 280, left: 0, width: 1080, height: 1500, opacity: inE(0) }}>
        {/* laut Atlantik */}
        <rect x={0} y={0} width={1080} height={1500} fill="#2f8ab8" />
        {/* garis pantai Cornwall (tanah) */}
        <path d="M520,0 L1080,0 L1080,1180 L700,1180 C760,900 700,700 620,560 C560,450 520,300 520,0 Z" fill="#d8cba8" />
        <path d="M520,0 C520,300 560,450 620,560 C700,700 760,900 700,1180" fill="none" stroke="#8a7a5a" strokeWidth={5} />
        {/* ombak kecil — garis pertama digeser ke y=235 (ronde 5):
            di y=200 puncaknya menyentuh huruf bawah "OCEAN". */}
        <path d="M120,235 q30,-16 60,0 q30,16 60,0" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        <path d="M120,900 q30,-16 60,0 q30,16 60,0" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        <path d="M180,1050 q30,-16 60,0 q30,16 60,0" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
        <path d="M120,1250 q30,-16 60,0 q30,16 60,0" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
        <path d="M180,1400 q30,-16 60,0 q30,16 60,0" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.4} />
        {/* zona menyala berurutan: London -> Land's End -> Scilly */}
        <circle cx={880} cy={300} r={90} fill="#ffd94a" opacity={0.3 * inE(6)} />
        <circle cx={640} cy={560} r={95} fill="#ffd94a" opacity={0.3 * inE(14)} />
        <circle cx={300} cy={660} r={120} fill="none" stroke="#ffd94a" strokeWidth={6} opacity={inE(26)} />
        {/* gugus Scilly: 5 pulau berpenghuni */}
        <ellipse cx={295} cy={670} rx={52} ry={34} fill="#4a9a3a" stroke="#241726" strokeWidth={4} />
        <circle cx={190} cy={590} r={26} fill="#5cb84a" stroke="#241726" strokeWidth={4} />
        <circle cx={400} cy={590} r={22} fill="#5cb84a" stroke="#241726" strokeWidth={4} />
        <circle cx={230} cy={750} r={20} fill="#6cc45a" stroke="#241726" strokeWidth={4} />
        <circle cx={370} cy={750} r={18} fill="#6cc45a" stroke="#241726" strokeWidth={4} />
        {/* pulau kecil / batu karang */}
        <circle cx={150} cy={700} r={8} fill="#7ac85a" stroke="#241726" strokeWidth={3} />
        <circle cx={440} cy={690} r={7} fill="#7ac85a" stroke="#241726" strokeWidth={3} />
        <circle cx={295} cy={580} r={7} fill="#7ac85a" stroke="#241726" strokeWidth={3} />
        <text x={190} y={545} fontSize={22} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">TRESCO</text>
        <text x={400} y={545} fontSize={22} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">ST MARTIN'S</text>
        <text x={295} y={720} fontSize={24} fontWeight={900} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">ST MARY'S</text>
        <text x={230} y={800} fontSize={22} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">BRYHER</text>
        <text x={370} y={800} fontSize={22} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">ST AGNES</text>
        <text x={300} y={860} fontSize={28} fontWeight={900} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">ISLES OF SCILLY</text>
        {/* Land's End (ujung Cornwall) */}
        <path d={starPath(640, 560, 22, 9)} fill="#e8641c" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        <text x={640} y={490} fontSize={28} fontWeight={900} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">LAND'S END</text>
        <text x={640} y={640} fontSize={24} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">28 MILES</text>
        {/* London */}
        <circle cx={880} cy={300} r={12} fill="#241726" stroke="#f5f2ea" strokeWidth={3} />
        <text x={880} y={260} fontSize={28} fontWeight={900} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">LONDON</text>
        <text x={880} y={395} fontSize={22} fontWeight={800} fill="#241726" fontFamily="Poppins, sans-serif" textAnchor="middle">DUTCH EMBASSY</text>
        {/* label wilayah */}
        <text x={880} y={700} fontSize={30} fontWeight={800} fill="#8a7a5a" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={6}>CORNWALL</text>
        <text x={200} y={150} fontSize={30} fontWeight={800} fill="#bfe3f5" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={6}>ATLANTIC</text>
        <text x={200} y={190} fontSize={30} fontWeight={800} fill="#bfe3f5" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={6}>OCEAN</text>
        {/* rute helikopter London -> Land's End -> Scilly */}
        <path d="M880,300 C760,360 700,420 640,560 C560,640 420,660 300,660" fill="none" stroke="#c23a12" strokeWidth={8} strokeDasharray="22 14" strokeLinecap="round" />
        <g transform={`translate(${hx} ${hy})`}>
          <ellipse cx={0} cy={0} rx={26} ry={12} fill="#e8641c" stroke="#241726" strokeWidth={3} />
          <rect x={-8} y={-22} width={16} height={10} rx={3} fill="#1d4a8a" stroke="#241726" strokeWidth={2.5} />
          <line x1={-30} y1={-24} x2={30} y2={-24} stroke="#241726" strokeWidth={4} strokeLinecap="round" />
          <line x1={26} y1={0} x2={40} y2={-6} stroke="#241726" strokeWidth={4} strokeLinecap="round" />
          <circle cx={-14} cy={2} r={4} fill="#ffffff" stroke="#241726" strokeWidth={2} />
        </g>
        <text x={800} y={430} fontSize={24} fontWeight={900} fill="#c23a12" fontFamily="Poppins, sans-serif" textAnchor="middle">HELICOPTER</text>
        {/* kompas */}
        <g transform="translate(960 1350)">
          <circle r={34} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
          <polygon points="0,-24 8,10 0,4 -8,10" fill="#c23a12" />
          <text y={-40} fontSize={22} fontWeight={900} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">N</text>
        </g>
      </svg>
    </div>
  );
};

/** Frame foto (S10, f1521-1618): potret Admiral Maarten Tromp, after
 *  Jan Lievens, abad ke-17 (Wikimedia Commons, PUBLIC DOMAIN).
 *  Foto potret 1015x1280. Label jujur di layar: ini POTRET Tromp,
 *  BUKAN foto peristiwa (tidak ada foto dari 1651). */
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
      <img src={staticFile("335-year-war-tromp.jpg")} alt="Portrait of Admiral Maarten Tromp, after Jan Lievens, 17th century" style={{ width: "100%", display: "block" }} />
    </div>
    <div style={{ position: "absolute", top: 1120, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
      ADMIRAL MAARTEN TROMP
    </div>
    <div style={{ position: "absolute", top: 1200, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#e8d5a8" }}>
      Portrait after Jan Lievens, 17th century
    </div>
    <div style={{ position: "absolute", top: 1280, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#9fc4e0" }}>
      Photo: Public Domain, Wikimedia Commons
    </div>
    <div style={{ position: "absolute", top: 1360, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#9fc4e0" }}>
      No photograph of the 1651 events exists.
    </div>
    {/* motif scroll di bawah karaoke: isi bidang kosong bawah */}
    <ScrollBig x={390} y={1560} w={300} tilt={-4} />
  </div>
);

/** Peti muatan 2D (S3): kotak kayu + tali + tutup. */
const CrateSVG: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 150 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w, zIndex: 6 }}>
    <svg width={w} height={w} viewBox="0 0 100 100" style={{ display: "block" }}>
      <rect x={6} y={6} width={88} height={88} rx={6} fill="#c9a95a" stroke={INK} strokeWidth={4} />
      <rect x={6} y={6} width={88} height={88} rx={6} fill="none" stroke="#8a6a3a" strokeWidth={2} />
      <line x1={6} y1={50} x2={94} y2={50} stroke="#8a6a3a" strokeWidth={4} />
      <line x1={50} y1={6} x2={50} y2={94} stroke="#8a6a3a" strokeWidth={4} />
      <rect x={40} y={40} width={20} height={20} rx={3} fill="#8a6a3a" stroke={INK} strokeWidth={2.5} />
    </svg>
  </div>
);

/** Gulungan scroll 2D besar (S12 end card + S4 motif): kertas krem +
 *  2 gulungan ujung + pita oranye. */
const ScrollBig: React.FC<{ x: number; y: number; w?: number; tilt?: number }> = ({ x, y, w = 320, tilt = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.62, transform: `rotate(${tilt}deg)`, zIndex: 6 }}>
    <svg width={w} height={w * 0.62} viewBox="0 0 200 124" style={{ display: "block" }}>
      <rect x={18} y={14} width={164} height={96} rx={8} fill="#f5eeda" stroke={INK} strokeWidth={4} />
      <circle cx={18} cy={62} r={16} fill="#e8d5a8" stroke={INK} strokeWidth={4} />
      <circle cx={182} cy={62} r={16} fill="#e8d5a8" stroke={INK} strokeWidth={4} />
      <line x1={44} y1={38} x2={156} y2={38} stroke={INK} strokeWidth={3} />
      <line x1={44} y1={56} x2={156} y2={56} stroke={INK} strokeWidth={3} />
      <line x1={44} y1={74} x2={130} y2={74} stroke={INK} strokeWidth={3} />
      <path d="M100,92 L100,110" stroke="#e8641c" strokeWidth={8} strokeLinecap="round" />
      <circle cx={100} cy={92} r={7} fill="#e8641c" stroke={INK} strokeWidth={3} />
    </svg>
  </div>
);

/** Bendera Prinsenvlag 2D di tiang (S12): oranye-putih-biru. */
const PrinceFlag2D: React.FC<{ x: number; y: number; local: number; s?: number }> = ({ x, y, local, s = 1 }) => {
  const flutter = Math.sin(local * 0.12) * 4;
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 6 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 14, height: 560 * s, backgroundColor: "#6a4a2a", border: `3px solid ${INK}`, borderRadius: 7 }} />
      <div style={{ position: "absolute", left: 14, top: 10, transform: `rotate(${flutter}deg)`, transformOrigin: "left center" }}>
        <div style={{ width: 200 * s, height: 52 * s, backgroundColor: "#e8641c", border: `3px solid ${INK}` }} />
        <div style={{ width: 200 * s, height: 52 * s, backgroundColor: "#f5f2ea", border: `3px solid ${INK}` }} />
        <div style={{ width: 200 * s, height: 52 * s, backgroundColor: "#1d4a8a", border: `3px solid ${INK}` }} />
      </div>
    </div>
  );
};

/** Helikopter kecil 2D (S11, 1986): badan oranye + kaca + rotor
 *  berputar + skid. Rotor berputar = gerakan yang maksudnya jelas. */
const Helicopter2D: React.FC<{ x: number; y: number; local: number; s?: number }> = ({ x, y, local, s = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300 * s, height: 150 * s, zIndex: 6 }}>
    <svg width={300 * s} height={150 * s} viewBox="0 0 300 150" style={{ display: "block" }}>
      {/* rotor berputar */}
      <g transform={`rotate(${local * 28} 150 18)`}>
        <line x1={60} y1={18} x2={240} y2={18} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </g>
      <line x1={150} y1={18} x2={150} y2={38} stroke={INK} strokeWidth={6} />
      {/* badan + kaca + ekor */}
      <ellipse cx={140} cy={75} rx={75} ry={42} fill="#e8641c" stroke={INK} strokeWidth={5} />
      <path d="M80,60 Q100,40 135,42 L150,60 L150,85 L95,88 Z" fill="#bfe3f5" stroke={INK} strokeWidth={4} />
      <path d="M210,70 L285,58 L285,78 L210,88 Z" fill="#e8641c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M270,58 L292,28 L292,58 Z" fill="#1d4a8a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={140} cy={75} r={10} fill="#f5f2ea" stroke={INK} strokeWidth={3} />
      {/* skid */}
      <line x1={90} y1={118} x2={190} y2={118} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={110} y1={118} x2={115} y2={100} stroke={INK} strokeWidth={5} />
      <line x1={170} y1={118} x2={165} y2={100} stroke={INK} strokeWidth={5} />
    </svg>
  </div>
);

/** Meja kayu 2D (S6 + S8): permukaan + 2 kaki + laci. */
const Desk2D: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 960, h = 150 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: 420, zIndex: 6 }}>
    <div style={{ width: w, height: h, backgroundColor: "#8a6238", border: `4px solid ${INK}`, borderRadius: 10 }} />
    <div style={{ width: w, height: 14, backgroundColor: "#6a4a2a", border: `3px solid ${INK}`, marginTop: -4 }} />
    <div style={{ display: "flex", justifyContent: "space-between", padding: "0 40px" }}>
      <div style={{ width: 60, height: 260, backgroundColor: "#6a4a2a", border: `4px solid ${INK}`, borderTop: "none" }} />
      <div style={{ width: 300, height: 120, backgroundColor: "#7a5230", border: `4px solid ${INK}`, borderTop: "none", borderRadius: "0 0 10px 10px" }}>
        <div style={{ width: 40, height: 40, borderRadius: "50%", backgroundColor: "#d8b25a", border: `3px solid ${INK}`, margin: "35px auto 0" }} />
      </div>
      <div style={{ width: 60, height: 260, backgroundColor: "#6a4a2a", border: `4px solid ${INK}`, borderTop: "none" }} />
    </div>
  </div>
);

/** Kursi kayu 2D (S8): sandaran + dudukan + 2 kaki, di belakang Duncan. */
const Chair2D: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 260, height: 420, zIndex: 4 }}>
    <div style={{ position: "absolute", left: 20, top: 0, width: 220, height: 200, backgroundColor: "#7a5230", border: `4px solid ${INK}`, borderRadius: 12 }} />
    <div style={{ position: "absolute", left: 40, top: 40, width: 180, height: 120, backgroundColor: "#a81e2a", border: `3px solid ${INK}`, borderRadius: 8 }} />
    <div style={{ position: "absolute", left: 0, top: 200, width: 260, height: 40, backgroundColor: "#8a6238", border: `4px solid ${INK}`, borderRadius: 8 }} />
    <div style={{ position: "absolute", left: 20, top: 240, width: 30, height: 180, backgroundColor: "#6a4a2a", border: `3px solid ${INK}` }} />
    <div style={{ position: "absolute", left: 210, top: 240, width: 30, height: 180, backgroundColor: "#6a4a2a", border: `3px solid ${INK}` }} />
  </div>
);

const Scene1: React.FC<{ local: number }> = ({ local }) => {
  // Hook: Tromp BESAR di pantai menunjuk ke kapal di horizon (flip =
  // menunjuk ke kiri, ke arah kapal). Kapal Belanda + pulau di dunia 3D.
  // HIDUP: Tromp menoleh ke kapal saat menunjuk (headTilt snap ke -8
  // di local 60); camar + ombak di dunia 3D.
  const headTilt = interpolate(local, [60, 72], [0, -8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={440} y={560} scale={1.7} />
      <BeanHead x={440} y={560} scale={1.7} kind="tromp" pose="point" expr="stern" local={local} lean={-4} headTilt={headTilt} flip />
    </AbsoluteFill>
  );
};

const Scene2: React.FC<{ local: number }> = ({ local }) => {
  // Tromp di pantai menunjuk skuadron yang mendekat; islander di
  // sampingnya menonton dengan cemas. HIDUP: Tromp menunjuk ke kapal
  // (kanan), islander menoleh ke arah yang sama (headTilt snap).
  const tilt = interpolate(local, [40, 52], [0, -6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={110} y={600} scale={1.5} />
      <BeanHead x={110} y={600} scale={1.5} kind="tromp" pose="point" expr="stern" local={local} lean={5} headTilt={-4} />
      <ContactShadow x={640} y={640} scale={1.35} />
      <BeanHead x={640} y={640} scale={1.35} kind="grenville" pose="stand" expr="worried" local={local} lean={-3} headTilt={tilt} />
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ local: number }> = ({ local }) => {
  // Perampasan: Royalist (grenville) menarik tali grappling ke kapal
  // dagang; pelaut Belanda (tromp) mengangkat peti muatan (carry) —
  // peti pindah dari kapal dagang ke kapal Royalist (x bergeser ke
  // kiri selama adegan). HIDUP: peti bergerak + Royalist menarik tali.
  const crateX = interpolate(local, [30, 130], [700, 330], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pull = interpolate(local, [0, 130], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={80} y={620} scale={1.5} />
      <BeanHead x={80} y={620} scale={1.5} kind="grenville" pose="point" expr="angry" local={local} lean={6 + pull * 2} headTilt={-4} />
      {/* tali grappling dari tangan Royalist ke kapal dagang, setinggi
          dada (bukan melintasi wajah) */}
      <div style={{ position: "absolute", left: 500, top: 1060, width: 380, height: 8, backgroundColor: "#3a2a18", border: `3px solid ${INK}`, borderRadius: 4, transform: "rotate(-4deg)", transformOrigin: "left center", zIndex: 6 }} />
      <div style={{ position: "absolute", left: crateX + 10, top: 1386, width: 130, height: 20, background: "radial-gradient(ellipse at center, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0) 70%)", borderRadius: "50%", zIndex: 5 }} />
      <CrateSVG x={crateX} y={1240} w={150} />
      <ContactShadow x={620} y={640} scale={1.45} />
      <BeanHead x={620} y={640} scale={1.45} kind="tromp" pose="stand" expr="worried" local={local} lean={-5} headTilt={-6} />
    </AbsoluteFill>
  );
};

const Scene4: React.FC<{ local: number }> = ({ local }) => {
  // Tromp menuntut bayaran dengan scroll di tangan; islander
  // (Grenville) menggeleng — kepala menggeleng snap kiri-kanan-kiri
  // (headTilt 6 -> -6 -> 6, BUKAN osilasi sinus). Tromp snap marah
  // di local 90 saat jawaban "tidak" datang.
  const shake = local < 40 ? 6 : local < 80 ? -6 : local < 120 ? 6 : -4;
  const trompExpr = local >= 90 ? "angry" : "stern";
  const trompTilt = interpolate(local, [90, 102], [0, -8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={90} y={600} scale={1.5} />
      <BeanHead x={90} y={600} scale={1.5} kind="tromp" pose="holdScroll" expr={trompExpr} local={local} lean={5} headTilt={trompTilt} />
      <ContactShadow x={600} y={630} scale={1.45} />
      <BeanHead x={600} y={630} scale={1.45} kind="grenville" pose="cross" expr="stern" local={local} lean={-4} headTilt={shake} />
    </AbsoluteFill>
  );
};

const Scene5: React.FC<{ local: number }> = ({ local }) => {
  // Blake datang (menunjuk ke kapal Royalist); Royalist menyerah,
  // kedua lengan terangkat (raise) + bendera putih di tiang tengah.
  // Kapal Belanda pulang di dunia 3D. HIDUP: bendera putih naik
  // (local 30-60) + Royalist mengangkat lengan (snap di local 40).
  const flagY = interpolate(local, [30, 60], [120, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const surrender = local >= 40;
  return (
    <AbsoluteFill>
      <ContactShadow x={80} y={600} scale={1.5} />
      <BeanHead x={80} y={600} scale={1.5} kind="blake" pose="point" expr="stern" local={local} lean={5} headTilt={-4} />
      {/* tiang + bendera putih yang naik = menyerah */}
      <div style={{ position: "absolute", left: 520, top: 620, width: 10, height: 700, backgroundColor: "#6a4a2a", border: `3px solid ${INK}`, borderRadius: 5, zIndex: 6 }} />
      <div style={{ position: "absolute", left: 530, top: 620 + flagY, width: 170, height: 110, backgroundColor: "#ffffff", border: `4px solid ${INK}`, zIndex: 6 }} />
      <ContactShadow x={560} y={630} scale={1.4} />
      <BeanHead x={560} y={630} scale={1.4} kind="grenville" pose={surrender ? "surrender" : "stand"} expr="worried" local={local} lean={surrender ? -4 : 3} headTilt={-6} />
    </AbsoluteFill>
  );
};

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // Meja arsip: kertas WAR di tengah + kalender tahun berjalan
  // 1651 -> 1700 -> 1800 -> 1900 (snap per segmen) + debu beterbangan
  // pelan ke bawah + tumpukan kertas + lilin. Tidak ada karakter —
  // perang hanya di atas kertas, tidak ada orangnya.
  const year = local < 40 ? "1651" : local < 75 ? "1700" : local < 105 ? "1800" : "1900";
  const pageTurn = local < 40 ? 0 : local < 75 ? 1 : local < 105 ? 2 : 3;
  return (
    <AbsoluteFill>
      <Desk2D x={60} y={1180} w={960} h={150} />
      {/* kertas WAR besar di tengah meja */}
      <div style={{ position: "absolute", left: 340, top: 1050, width: 400, height: 240, backgroundColor: "#f5eeda", border: `4px solid ${INK}`, borderRadius: 8, transform: "rotate(-2deg)", zIndex: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 92, letterSpacing: 8, color: "#a81e2a" }}>WAR</div>
      </div>
      {/* kalender tahun: 4 kartu, kartu aktif menyala oranye.
          Ronde 6/7: kartu naik 40 px (top 1330 -> 1290) supaya tulisan
          "STILL WAR" tidak tertutup karaoke (karaoke di luar wrapper
          zoom, posisi tetap bottom 430; kartu ikut zoom/pan kamera). */}
      {[["1651", 0], ["1700", 1], ["1800", 2], ["1900", 3]].map(([yr, i]) => (
        <div key={yr as string} style={{ position: "absolute", left: 120 + (i as number) * 200, top: 1290, width: 170, height: 110, backgroundColor: (i as number) === pageTurn ? "#ffd94a" : "#f5f2ea", border: `4px solid ${INK}`, borderRadius: 10, zIndex: 7, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, color: "#241726" }}>{yr}</div>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 20, color: "#8a7a5a" }}>STILL WAR</div>
        </div>
      ))}
      {/* tahun berjalan besar di atas meja */}
      <div style={{ position: "absolute", left: 0, top: 880, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 120, letterSpacing: 6, color: "#ffffff", textShadow: "6px 0 0 #241726, -6px 0 0 #241726, 0 6px 0 #241726, 0 -6px 0 #241726, 0 10px 18px rgba(0,0,0,0.45)", zIndex: 7 }}>
        {year}
      </div>
      {/* tumpukan kertas + tinta + lilin di meja */}
      <div style={{ position: "absolute", left: 120, top: 1120, width: 150, height: 60, backgroundColor: "#e8d5a8", border: `3px solid ${INK}`, borderRadius: 6, transform: "rotate(4deg)", zIndex: 7 }} />
      <div style={{ position: "absolute", left: 130, top: 1090, width: 130, height: 40, backgroundColor: "#f5eeda", border: `3px solid ${INK}`, borderRadius: 6, transform: "rotate(-3deg)", zIndex: 7 }} />
      <div style={{ position: "absolute", left: 830, top: 1100, width: 60, height: 80, backgroundColor: "#f5f2ea", border: `3px solid ${INK}`, borderRadius: "30px 30px 6px 6px", zIndex: 7 }} />
      <div style={{ position: "absolute", left: 850, top: 1080, width: 20, height: 30, backgroundColor: "#ffd94a", border: `3px solid ${INK}`, borderRadius: "50% 50% 0 0", zIndex: 7 }} />
      {/* karpet merah di lantai: isi bidang kosong bawah */}
      <div style={{ position: "absolute", left: 90, top: 1660, width: 900, height: 200, backgroundColor: "#a81e2a", border: `4px solid ${INK}`, borderRadius: "50%", zIndex: 6, opacity: 0.9 }} />
      <div style={{ position: "absolute", left: 190, top: 1700, width: 700, height: 120, backgroundColor: "#c23a12", border: `3px solid ${INK}`, borderRadius: "50%", zIndex: 6, opacity: 0.9 }} />
      {/* debu beterbangan pelan ke bawah (3 titik, turun satu arah) */}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 300 + i * 220, top: 700 + ((local * 2 + i * 90) % 300), width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ffffff", opacity: 0.5, zIndex: 7 }} />
      ))}
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // Pulau yang sama, musim berganti dalam 4 segmen (snap di local
  // 0/35/70/105): cerah hijau -> gugur oranye -> salju tipis ->
  // cerah kembali. Islander menonton perubahan musim; label musim
  // kecil di bawah DateLabel. Daun gugur / salju turun satu arah.
  const seg = local < 35 ? 0 : local < 70 ? 1 : local < 105 ? 2 : 3;
  const season = ["SUMMER 1651", "AUTUMN 1750", "WINTER 1850", "SPRING 1986"][seg];
  const falling = seg === 1 || seg === 2;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: "50%", top: 220, transform: "translateX(-50%)", padding: "10px 36px", borderRadius: 18, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 40, letterSpacing: 4, color: "#ffffff", textShadow: OUTLINE, backgroundColor: "rgba(0,0,0,0.45)", border: `3px solid ${INK}`, zIndex: 6, whiteSpace: "nowrap" }}>
        {season}
      </div>
      {/* daun gugur / salju turun ke bawah, satu arah */}
      {falling && [0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 120 + i * 160 + (seg === 1 ? ((local * 1.5 + i * 70) % 120) : 0),
            top: 300 + ((local * 4 + i * 170) % 900),
            width: seg === 1 ? 26 : 16,
            height: seg === 1 ? 18 : 16,
            borderRadius: seg === 1 ? "50% 50% 0 50%" : "50%",
            backgroundColor: seg === 1 ? ["#e8641c", "#d8a03a", "#c23a12"][i % 3] : "#ffffff",
            border: `2px solid ${INK}`,
            transform: `rotate(${seg === 1 ? (local * 2 + i * 60) % 360 : 0}deg)`,
            zIndex: 6,
          }}
        />
      ))}
      <ContactShadow x={300} y={600} scale={1.5} />
      <BeanHead x={300} y={600} scale={1.5} kind="grenville" pose="stand" expr={seg === 2 ? "worried" : "stern"} local={local} lean={seg === 1 ? 4 : -3} headTilt={seg === 2 ? 6 : -4} />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // 1985: Roy Duncan DUDUK di meja menulis surat (pose write, paha
  // horizontal + lutut 90 derajat + kaki menapak — bug #1). Kursi di
  // belakangnya, meja di kanan (tangan + pena mencapai kertas di meja).
  // Amplop TERBANG ke London (kanan atas) di local 90-139.
  const envX = interpolate(local, [90, 139], [700, 980], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const envY = interpolate(local, [90, 139], [1150, 260], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const envOp = local >= 90 ? interpolate(local, [90, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const envRot = interpolate(local, [90, 139], [0, -18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Chair2D x={260} y={980} />
      <ContactShadow x={180} y={620} scale={1.5} />
      <BeanHead x={180} y={620} scale={1.5} kind="duncan" pose="write" expr="stern" local={local} lean={4} headTilt={-6} />
      <Desk2D x={560} y={1120} w={460} h={130} />
      {/* kertas surat di meja, di bawah pena Duncan */}
      <div style={{ position: "absolute", left: 600, top: 1080, width: 280, height: 120, backgroundColor: "#f5eeda", border: `4px solid ${INK}`, borderRadius: 8, transform: "rotate(-3deg)", zIndex: 7 }}>
        <div style={{ margin: 16, fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 24, color: "#241726", lineHeight: 1.4 }}>
          Dear Dutch Embassy,<br />are we still at war?
        </div>
      </div>
      {/* karpet merah di lantai: isi bidang kosong bawah */}
      <div style={{ position: "absolute", left: 90, top: 1660, width: 900, height: 200, backgroundColor: "#a81e2a", border: `4px solid ${INK}`, borderRadius: "50%", zIndex: 6, opacity: 0.9 }} />
      <div style={{ position: "absolute", left: 190, top: 1700, width: 700, height: 120, backgroundColor: "#c23a12", border: `3px solid ${INK}`, borderRadius: "50%", zIndex: 6, opacity: 0.9 }} />
      {/* lampu meja */}
      <div style={{ position: "absolute", left: 930, top: 1020, width: 16, height: 110, backgroundColor: "#3a2a18", border: `3px solid ${INK}`, zIndex: 7 }} />
      <div style={{ position: "absolute", left: 890, top: 980, width: 96, height: 50, backgroundColor: "#ffd94a", border: `3px solid ${INK}`, borderRadius: "48px 48px 8px 8px", zIndex: 7 }} />
      {/* amplop terbang ke London */}
      {local >= 90 && (
        <div style={{ position: "absolute", left: envX, top: envY, width: 130, height: 90, backgroundColor: "#f5f2ea", border: `4px solid ${INK}`, borderRadius: 8, transform: `rotate(${envRot}deg)`, opacity: envOp, zIndex: 8 }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "linear-gradient(135deg, transparent 49%, #d8cba8 49%, #d8cba8 51%, transparent 51%)" }} />
          <div style={{ position: "absolute", left: 14, top: 12, fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 18, color: "#241726" }}>LONDON</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Scilly (MapOverlay di Video49, bukan di sini). */}
  </AbsoluteFill>
);

const Scene10: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Foto potret Tromp (PhotoFrame di Video49). */}
  </AbsoluteFill>
);

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // Upacara damai 1986: Huydecoper di tengah dengan scroll (motif
  // kembali), Duncan kiri + islander kanan menyaksikan, helikopter
  // kecil masuk dari kanan atas lalu melayang. TwistText di atas.
  // Helikopter berhenti di x=720 (ronde 5): di 760 ekor/sirip
  // menyentuh tepi kanan frame setelah push-in 1.08.
  const heliX = interpolate(local, [0, 60], [1080, 720], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const heliY = interpolate(local, [0, 60], [120, 210], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Helicopter2D x={heliX} y={heliY} local={local} s={0.9} />
      <TwistText local={local} />
      <ContactShadow x={20} y={820} scale={1.15} />
      <BeanHead x={20} y={820} scale={1.15} kind="duncan" pose="stand" expr="smile" local={local} lean={-3} headTilt={-4} />
      <ContactShadow x={250} y={640} scale={1.6} />
      <BeanHead x={250} y={640} scale={1.6} kind="huydecoper" pose="holdScroll" expr="smile" local={local} lean={-4} headTilt={-4} />
      <ContactShadow x={690} y={830} scale={1.05} />
      <BeanHead x={690} y={830} scale={1.05} kind="grenville" pose="stand" expr="smile" local={local} lean={4} headTilt={6} />
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => {
  // End card: Tromp bersorak (raise) + scroll besar + bendera
  // Prinsenvlag + EndCard (History Rush + judul).
  const trompExpr = local >= 25 ? "laugh" : "smile";
  return (
    <AbsoluteFill>
      <PrinceFlag2D x={90} y={900} local={local} s={1.0} />
      <ContactShadow x={360} y={850} scale={1.25} />
      <BeanHead x={360} y={850} scale={1.25} kind="tromp" pose="raise" expr={trompExpr} local={local} lean={-5} headTilt={-4} />
      <ScrollBig x={640} y={1240} w={320} tilt={-8} />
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
 *  kata, local awal tampil, durasi (frame). S9 peta (kata PEACE di
 *  dalam MapOverlay); S10 foto (label foto gantinya); S11 teks twist
 *  (TwistText gantinya); S12 end card. */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number }> = {
  0: { word: "335 YEARS", at: 0, dur: 288, fontSize: 96 },
  1: { word: "1651", at: 0, dur: 180, fontSize: 120 },
  2: { word: "SEIZED", at: 0, dur: 151, fontSize: 110 },
  3: { word: "WAR", at: 0, dur: 162, fontSize: 130 },
  4: { word: "NO SHOT", at: 0, dur: 171, fontSize: 100 },
  5: { word: "ON PAPER", at: 0, dur: 165, fontSize: 96 },
  6: { word: "STILL ON", at: 0, dur: 167, fontSize: 100 },
  7: { word: "ONE QUESTION", at: 0, dur: 148, fontSize: 88 },
};
export const Video49: React.FC = () => {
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
  const smootherstep = (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * x * (x * (x * 6 - 15) + 10);
  };
  // CAMS[scene] = {z0, z1, x0, x1, y0, y1}: zoom + pan awal->akhir.
  // Maksud tiap gerakan:
  // S1 hook: punch ke Tromp lalu naik pelan ke kapal + kata 335 YEARS.
  // S2: dolly ke dua tokoh, pan kanan pelan ke arah kapal mendekat.
  // S3: dolly ke perampasan, pan kanan kecil mengikuti peti yang
  //    digeser ke kiri (kamera mengikuti arah gerak peti).
  // S4: dolly ke Tromp + scroll, pan kanan ke arah scroll.
  // S5: dolly ke bendera putih di tengah (tanpa pan lateral).
  // S6: dolly ke kertas WAR + kalender, turun pelan ke arah meja.
  // S7: dolly ke islander saat musim berganti (tanpa pan lateral).
  // S8: dolly ke Duncan + surat, naik-kanan pelan mengikuti amplop
  //    yang terbang ke London (keluar frame kanan atas = sengaja).
  // S9 peta: dolly + pan ke gugus Scilly, mengikuti rute helikopter.
  // S10 foto: dolly sangat pelan ke potret (tanpa pan).
  // S11: dolly ke upacara + scroll, pan kiri kecil supaya helikopter
  //    di kanan atas tetap aman di frame (arah pan menjauhi tepi).
  // S12: dolly ke Tromp + bendera, naik pelan (tanpa pan lateral).
  const CAMS: { z0: number; z1: number; x0: number; x1: number; y0: number; y1: number }[] = [
    { z0: 1, z1: 1.185, x0: 0, x1: 0, y0: 0, y1: -12 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 10, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 14, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.03, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: 8 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.03, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 16, y0: 0, y1: 14 },
    { z0: 1.02, z1: 1.05, x0: 0, x1: 0, y0: 0, y1: 0 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: -10, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
  ];
  const SCENE_LEN = [288, 180, 151, 162, 171, 165, 167, 148, 89, 98, 102, 79];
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
  // S9 seluruhnya peta (kata PEACE di dalam MapOverlay).
  const showBeatWord = !!bw && !showMap && !showPhoto && local >= bw.at && local < bw.at + bw.dur;

  const Current = SCENES[scene];
  return (
    <AbsoluteFill style={{ background: scene === 5 || scene === 7 ? "#e8d5a8" : "#1d6fb8" }}>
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
