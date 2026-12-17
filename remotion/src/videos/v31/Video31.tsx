// "Video31": Pastry War, History Rush #19.
// "France Went to War Over a Pastry Shop."
// 12 adegan (span TERUKUR WhisperX di story.ts), 3 beat, 2 lokasi
// (Tacubaya / Mexico City + Veracruz). 2 tokoh bernama: Remontel
// (baker Prancis), Santa Anna (jenderal Meksiko). 1838-1839: toko
// pastry dijarah, Prancis menuntut 600.000 peso, blokade + bombardir
// San Juan de Ulua 27 Nov 1838, perdamaian 9 Mar 1839, uangnya TIDAK
// PERNAH dibayar (twist). Fakta terverifikasi di RESEARCH-BRIEF.md.
// KARAKTER: baker Remontel (topi koki + celemek putih), officer
// Meksiko (seragam hijau gelap + shako), envoy Prancis (jas biru +
// topi tinggi), marine Prancis (seragam biru + topi pelaut), general
// Santa Anna (seragam ornamen + bicorne + kumis), kerumunan.
// NADA: perang absurd, boleh ringan. GERAK: PREMIUM penuh (MOTION.md
// — cubic-bezier(0.4,0,0.2,1), 350-600 ms, overshoot 0%); komentar
// "ENERGETIC" di story.ts DITIMPA oleh MOTION.md, jangan pakai
// easing bouncy/overshoot.
// KAMERA (aturan kamera bill 28 Nov): LOCKED-OFF; hanya 2 push-in
// (cepat 1->1.16 di hook S1, lambat 1->1.08 ke toko kosong S11);
// panX = 0, panY = 0. Motif yang diulang: PASTRY (etalase S1,
// meja perdamaian S9, tangan Remontel S12).
// Palet komplementer KONSISTEN: krem pastry hangat #E8C87A/#C98A3A
// lawan biru laut dalam #1E4A6B/#274B63.
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3 / Peshtigo / Wojtek).
// TOTAL_FRAMES = 1800. world3d.tsx v31 SUDAH ADA — file ini HANYA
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
const BAKER_WHITE = "#f5f2ea"; // celemek putih baker Remontel
const BAKER_TRIM = "#c98a3a"; // trim emas pastry baker
const OFFICER_GREEN = "#2a4a2e"; // seragam hijau gelap officer Meksiko
const OFFICER_TRIM = "#c9a93b"; // trim emas officer
const ENVOY_BLUE = "#274b63"; // jas biru laut envoy Prancis
const MARINE_BLUE = "#1e4a6b"; // seragam biru laut marine Prancis
const GENERAL_RED = "#7a1f14"; // seragam merah general Santa Anna
const CROWD_TAN = "#8a7a5a"; // tunik polos kerumunan
const TROUSER = "#4a3826";
const TROUSER_DARK = "#33261a";
const BOOT = "#3a2a1a";
const SWEAT = "#9fd4ff";
const AMBER = "#f2a93b";
// Easing PREMIUM (MOTION.md): cubic-bezier(0.4,0,0.2,1), overshoot 0%.
const PREMIUM = Easing.bezier(0.4, 0, 0.2, 1);

/* ------------------------------------------------------------------ */
/* Character: BEAN-HEAD (basis v20/Video20.tsx + v01/toon.ts).          */
/* Kotak natural 360 x 520 (kaki menapak y=500). Kepala bean 200x192   */
/* = 38% tinggi total. Badan ramping 130x190.                           */
/* Gerakan (aturan bill 27 Nov): kaki jalan KANAN lalu KIRI bergantian */
/* MENGANGKAT KE ATAS (vertikal, sinus 12 f/langkah, lift 20 px);      */
/* badan maju ke depan lewat y/scale di Scene (bukan di komponen);     */
/* bob berdiri = 0 (karakter diam benar-benar diam); bob jalan hanya   */
/* untuk pose "walk". Lengan berlawanan dengan kaki (6 px).            */
/* MULUT: bentuk tetap sesuai ekspresi, TIDAK PERNAH bergerak mengikuti */
/* narasi (aturan mulut bill 28 Nov). TIDAK ADA prop speaking.         */
/* ------------------------------------------------------------------ */

type CharKind = "baker" | "officer" | "envoy" | "marine" | "general" | "crowd";
type CharPose = "stand" | "point" | "pointL" | "walk" | "worried" | "salute" | "wave" | "stop" | "drag" | "fall" | "cheer" | "carry" | "limp" | "hips" | "bellyPointR" | "bellyPointL" | "raise" | "wipe" | "holdHat" | "cross";
type Expr = "amazed" | "stern" | "worried" | "shock" | "star" | "smile" | "content" | "sad" | "angry" | "laugh";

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
  boff?: number;
  // HIDUP (ronde perbaikan bill 29 Nov 19:07 WIB, "jangan kaku"):
  // lean = badan miring (derajat, putar di titik kaki supaya kaki
  // tetap menapak); headTilt = kepala miring/menoleh (derajat,
  // putar di leher). Minimal 2 dari 4 (miring, siku/lutut tekuk,
  // kepala menoleh) di tiap pose karakter.
  lean?: number;
  headTilt?: number;
}> = ({
  x,
  y,
  scale = 1,
  kind = "crowd",
  pose = "stand",
  expr = "smile",
  local = 0,
  boff = 0,
  lean = 0,
  headTilt = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  const walking = pose === "walk";
  const stepIdx = Math.floor(local / 12);
  const stepT = (local % 12) / 12;
  const liftPhase = Math.sin(stepT * Math.PI);
  const LIFT = 20;
  const leftLifting = stepIdx % 2 === 0;
  const liftL = walking && leftLifting ? LIFT * liftPhase : 0;
  const liftR = walking && !leftLifting ? LIFT * liftPhase : 0;
  // Bob berdiri = 0 (koreksi bill 27 Nov): karakter diam tidak boleh
  // bergoyang; bob hanya untuk pose "walk".
  const bob = walking ? -Math.abs(Math.sin(local * 0.26)) * 12 : 0;
  const armLiftL = walking && !leftLifting ? 6 * liftPhase : 0;
  const armLiftR = walking && leftLifting ? 6 * liftPhase : 0;
  // Kedip di-offset posisi x supaya tidak semua karakter berkedip
  // di frame yang sama (di still S1 ketiganya berkedip bersamaan).
  // boff = offset tambahan untuk karakter yang dibungkus wrapper
  // (komponen yang membungkus BeanHead di x=0, jadi offset harus dilewat prop).
  const blink = (local + Math.floor(x / 50) + boff) % 90 < 4;
  // Lambaian tangan (pose wave): naik-turun pelan, bukan putaran.
  const waveY = pose === "wave" ? Math.sin(local * 0.25) * 8 : 0;

  const EX = 152;
  const EX2 = 208;
  const EY = 118;
  const MX = 180;
  const MY = 152;

  const eyes = () => {
    if (blink) {
      return (
        <>
          <line x1={EX - 13} y1={EY} x2={EX + 13} y2={EY} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <line x1={EX2 - 13} y1={EY} x2={EX2 + 13} y2={EY} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </>
      );
    }
    switch (expr) {
      case "amazed":
      case "shock": {
        const r = expr === "shock" ? 17 : 15;
        return (
          <>
            <ellipse cx={EX} cy={EY} rx={r} ry={r + 1} fill="#ffffff" stroke={INK} strokeWidth={4} />
            <ellipse cx={EX2} cy={EY} rx={r} ry={r + 1} fill="#ffffff" stroke={INK} strokeWidth={4} />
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
      case "sad":
        return (
          <>
            <ellipse cx={EX} cy={EY} rx={5.5} ry={8} fill={INK} />
            <ellipse cx={EX2} cy={EY} rx={5.5} ry={8} fill={INK} />
          </>
        );
      case "star":
        return (
          <>
            <path d={starPath(EX, EY)} fill="#ffd84a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d={starPath(EX2, EY)} fill="#ffd84a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          </>
        );
      case "smile":
      case "content":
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
      case "amazed":
      case "shock":
      case "star":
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
      case "sad":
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
      case "amazed":
        return <ellipse cx={MX + 4} cy={MY} rx={7} ry={8} fill={MOUTH_DARK} stroke={INK} strokeWidth={3} />;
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
        // mulut garis datar (tegas) — dulu busur senyum kecil, bentrok
        // dengan mata sipit + alis miring "stern" di still S3/S6
        return <path d={`M ${MX - 13} ${MY + 2} L ${MX + 13} ${MY + 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "worried":
        return <path d={`M ${MX - 14} ${MY} Q ${MX - 7} ${MY - 5} ${MX} ${MY} Q ${MX + 7} ${MY + 5} ${MX + 14} ${MY}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />;
      case "sad":
        return <path d={`M ${MX - 12} ${MY + 4} A 13 9 0 0 1 ${MX + 12} ${MY + 4}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      case "star":
      case "smile":
        return <path d={`M ${MX - 20} ${MY - 4} A 20 12 0 0 0 ${MX + 20} ${MY - 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "content":
        return <path d={`M ${MX - 14} ${MY - 2} A 14 9 0 0 0 ${MX + 14} ${MY - 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      default:
        return <line x1={MX - 12} y1={MY} x2={MX + 12} y2={MY - 1} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    }
  };

  const sweat = expr === "stern" || expr === "worried";

  // Lengan: lookup per pose (tangan = ujung lengan, lingkaran INK).
  // "hips": dua tangan di pinggang. "bellyPointR/L": satu tangan di
  // perut (ketawa) + satu menunjuk. "raise": tangan kanan terangkat
  // tinggi + kiri di pinggang. "wipe": tangan kanan mengusap keringat
  // di pelipis. "holdHat": tangan kanan memegang topi. "cross": lengan
  // menyilang di dada. "limp": tangan kanan memegang kruk.
  const ARM_L: Record<string, { d: string; hand: [number, number] }> = {
    carry: { d: "M115,228 Q95,280 150,315", hand: [150, 315] },
    pointL: { d: "M115,228 Q71,198 49,166", hand: [49, 166] },
    worried: { d: "M115,228 Q89,276 85,322", hand: [85, 322] },
    drag: { d: "M115,228 Q70,240 42,210", hand: [42, 210] },
    fall: { d: "M115,228 Q80,170 66,110", hand: [66, 110] },
    cheer: { d: "M115,228 Q80,170 66,110", hand: [66, 110] },
    hips: { d: "M115,228 Q82,300 102,352", hand: [102, 352] },
    bellyPointR: { d: "M115,228 Q85,290 150,320", hand: [150, 320] },
    bellyPointL: { d: "M115,228 Q71,198 49,166", hand: [49, 166] },
    raise: { d: "M115,228 Q82,300 102,352", hand: [102, 352] },
    wipe: { d: "M115,228 Q95,290 100,340", hand: [100, 340] },
    holdHat: { d: "M115,228 Q101,282 107,336", hand: [107, 336] },
    cross: { d: "M115,228 Q150,290 215,310", hand: [215, 310] },
  };
  const ARM_R: Record<string, { d: string; hand: [number, number] }> = {
    carry: { d: "M245,228 Q265,280 210,315", hand: [210, 315] },
    limp: { d: "M245,228 Q285,300 302,382", hand: [302, 382] },
    point: { d: "M245,228 Q289,198 311,166", hand: [311, 166] },
    salute: { d: "M245,228 Q305,175 292,108", hand: [292, 108] },
    wave: { d: "M245,228 Q292,190 306,140", hand: [306, 140] },
    stop: { d: "M245,228 Q296,176 304,120", hand: [304, 120] },
    worried: { d: "M245,228 Q271,276 275,322", hand: [275, 322] },
    drag: { d: "M245,228 Q290,240 318,210", hand: [318, 210] },
    fall: { d: "M245,228 Q280,170 294,110", hand: [294, 110] },
    cheer: { d: "M245,228 Q280,170 294,110", hand: [294, 110] },
    hips: { d: "M245,228 Q278,300 258,352", hand: [258, 352] },
    bellyPointR: { d: "M245,228 Q289,198 311,166", hand: [311, 166] },
    bellyPointL: { d: "M245,228 Q275,290 210,320", hand: [210, 320] },
    raise: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
    wipe: { d: "M245,228 Q300,150 262,95", hand: [262, 95] },
    holdHat: { d: "M245,228 Q300,130 268,62", hand: [268, 62] },
    cross: { d: "M245,228 Q210,290 145,310", hand: [145, 310] },
  };
  const armL = ARM_L[pose] ?? { d: "M115,228 Q101,282 107,336", hand: [107, 336] as [number, number] };
  const armR = ARM_R[pose] ?? { d: "M245,228 Q259,282 253,336", hand: [253, 336] as [number, number] };
  const armLPath = armL.d;
  const armLHand = armL.hand;
  const armRPath = armR.d;
  const armRHand = armR.hand;

  // Lutut menekuk (ronde hidup): pose berdiri yang miring (lean != 0)
  // menekuk satu lutut — kaki di sisi arah miring tertekuk (paha +
  // betis dua segmen), kaki lain lurus. Tidak berlaku untuk walk/limp/
  // fall yang sudah punya logika kaki sendiri.
  const dynamicPose = pose !== "walk" && pose !== "limp" && pose !== "fall";
  const leftBent = dynamicPose && lean < 0;
  const rightBent = dynamicPose && lean > 0;

  const bodyFill =
    kind === "baker"
      ? BAKER_WHITE
      : kind === "officer"
        ? OFFICER_GREEN
        : kind === "envoy"
          ? ENVOY_BLUE
          : kind === "marine"
            ? MARINE_BLUE
            : kind === "general"
              ? GENERAL_RED
              : CROWD_TAN;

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
          kaki tetap menapak di tanah saat badan miring. (CATATAN: JANGAN
          gabung rotate ke transform luar: origin harus dalam koordinat
          kotak TIDAK diskala; origin (180*s, 500*s) di luar menggeser
          seluruh karakter ke atas-kiri dan kaki lepas dari bayangan.) */}
      <div style={{ width: 360, height: 520, transform: `rotate(${lean}deg)`, transformOrigin: "180px 500px" }}>
      {/* svg 560 tinggi, viewBox mulai y=-40: ruang 40px di atas kepala
          untuk mahkota toque baker yang tinggi; marginTop -40 menjaga
          kaki tetap di koordinat yang sama (kaki di y=500 tak berubah). */}
      <svg width={360} height={560} viewBox="0 -40 360 560" style={{ marginTop: -40, display: "block" }}>
        <defs>
          <clipPath id={`head-${uid}`}>
            <path d="M180,6 C235,6 278,48 278,100 C278,150 250,192 180,200 C110,192 82,150 82,100 C82,48 125,6 180,6 Z" />
          </clipPath>
          <clipPath id={`body-${uid}`}>
            <path d="M180,198 C220,198 245,228 245,286 C245,340 220,388 180,388 C140,388 115,340 115,286 C115,228 140,198 180,198 Z" />
          </clipPath>
        </defs>

        {/* kaki: celana panjang gelap + sepatu bot (semua karakter).
            Pose "fall": kaki direntang ke samping (meronta di udara),
            bukan lurus ke bawah — kalau lurus, figur jatuh terbaca
            seperti berdiri di ambang jendela (cacat still S1/S4). */}
        {leftBent ? (
          // Lutut kiri menekuk (pose miring): paha + betis dua segmen,
          // lutut maju ke depan, sepatu tetap menapak.
          <g>
            <line x1={160} y1={378} x2={176} y2={432} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={176} y2={432} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={176} y1={432} x2={162} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={176} y1={432} x2={162} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={143} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : (
          <g transform={`translate(0 ${-liftL})`}>
            <line x1={160} y1={378} x2={pose === "fall" ? 135 : 157} y2={pose === "fall" ? 470 : 490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={pose === "fall" ? 135 : 157} y2={pose === "fall" ? 470 : 490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={pose === "fall" ? 116 : 138} y={pose === "fall" ? 464 : 484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        )}
        {pose === "limp" ? (
          // Kaki kanan pincang: lutut tertekuk (paha + betis dua
          // segmen), perban putih di betis, sepatu menapak.
          <g>
            <line x1={200} y1={378} x2={228} y2={435} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={228} y2={435} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={228} y1={435} x2={205} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={228} y1={435} x2={205} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={210} y={448} width={30} height={14} rx={5} fill="#f5f2ea" stroke={INK} strokeWidth={2.5} transform="rotate(75 225 455)" />
            <rect x={186} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : rightBent ? (
          // Lutut kanan menekuk (pose miring ke kanan): paha + betis
          // dua segmen, lutut maju, sepatu tetap menapak.
          <g>
            <line x1={200} y1={378} x2={218} y2={432} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={218} y2={432} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <line x1={218} y1={432} x2={206} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={218} y1={432} x2={206} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={187} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : (
          <g transform={`translate(0 ${-liftR})`}>
            <line x1={200} y1={378} x2={pose === "fall" ? 225 : 203} y2={pose === "fall" ? 470 : 490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={200} y1={378} x2={pose === "fall" ? 225 : 203} y2={pose === "fall" ? 470 : 490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={pose === "fall" ? 206 : 184} y={pose === "fall" ? 464 : 484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        )}

        {/* badan ramping: kapsul 130x190, outline plum */}
        <path
          d="M180,198 C220,198 245,228 245,286 C245,340 220,388 180,388 C140,388 115,340 115,286 C115,228 140,198 180,198 Z"
          fill={bodyFill}
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        {/* rim light (ronde hidup): garis cahaya hangat di tepi kanan
            badan — matahari dari kanan atas di hampir semua adegan. */}
        <path d="M240,228 C246,278 242,330 230,372" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        {/* baker: celemek putih + trim emas + kancing + saku dada */}
        {kind === "baker" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill={BAKER_TRIM} stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BAKER_TRIM} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BAKER_TRIM} stroke={INK} strokeWidth={2.5} />
            <rect x={132} y={232} width={30} height={24} rx={4} fill="#e8d5a8" stroke={INK} strokeWidth={3} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* officer: seragam hijau + epaulette emas + sabuk + kancing */}
        {kind === "officer" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#1a2a1e" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={OFFICER_TRIM} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={OFFICER_TRIM} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={OFFICER_TRIM} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={128} cy={216} rx={16} ry={8} fill={OFFICER_TRIM} stroke={INK} strokeWidth={3} />
            <ellipse cx={232} cy={216} rx={16} ry={8} fill={OFFICER_TRIM} stroke={INK} strokeWidth={3} />
            <path d={`M 132 252 Q 180 282 228 252`} fill="none" stroke={OFFICER_TRIM} strokeWidth={5} strokeLinecap="round" />
          </>
        )}
        {/* envoy: jas biru + dasi putih + segel lilin merah di dada */}
        {kind === "envoy" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#141c30" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#8a7a5a" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#8a7a5a" stroke={INK} strokeWidth={2.5} />
            <path d="M172,206 L180,224 L188,206 L186,250 L180,262 L174,250 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <circle cx={214} cy={246} r={10} fill="#c23a12" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* marine: seragam biru + kerah pelaut putih + sabuk */}
        {kind === "marine" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#2a1e10" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#c9c9c9" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={252} r={4} fill="#c9c9c9" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#c9c9c9" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* general: seragam merah + tali emas + medali + epaulette */}
        {kind === "general" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill={AMBER} stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#f5f2ea" stroke={INK} strokeWidth={2.5} />
            {/* selempang emas diagonal: penanda jenderal yang langsung
                kebaca — seragam merah saja bisa dikira prajurit biasa. */}
            <path d="M140,205 L166,205 L230,375 L204,375 Z" fill={AMBER} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={AMBER} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={AMBER} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={128} cy={216} rx={16} ry={8} fill={AMBER} stroke={INK} strokeWidth={3} />
            <ellipse cx={232} cy={216} rx={16} ry={8} fill={AMBER} stroke={INK} strokeWidth={3} />
            <path d={`M 132 252 Q 180 282 228 252`} fill="none" stroke={AMBER} strokeWidth={5} strokeLinecap="round" />
            <circle cx={180} cy={272} r={7} fill={AMBER} stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* crowd: ikat pinggang tali polos */}
        {kind === "crowd" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#6a5a42" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
          </>
        )}

        {/* kepala bean — dibungkus grup headTilt (ronde hidup): kepala
            miring/menoleh, putar di leher (180,195); topi + wajah ikut. */}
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

        {/* topi per kind: baker topi koki putih tinggi; officer
            shako hijau gelap + pita emas; envoy topi tinggi biru;
            marine topi pelaut putih datar; general bicorne hitam
            + kokade; crowd tanpa topi (rambut gelap). */}
        {kind === "baker" && (
          <>
            {/* toque koki: mahkota putih TINGGI dan mengembang (3 lobus,
                puncak y=-36), duduk tegak simetris di tengah kepala.
                Bukan topi datar: tanpa pinggiran panjang menjulur. */}
            <path d="M122,38 C110,20 112,2 124,-12 C130,-24 140,-30 150,-28 C158,-26 162,-20 164,-14 C166,-24 172,-36 180,-36 C188,-36 194,-24 196,-14 C198,-20 202,-26 210,-28 C220,-30 230,-24 236,-12 C248,2 250,20 238,38 L122,38 Z" fill="#ffffff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            {/* lipatan kain mahkota */}
            <path d="M146,30 C142,8 146,-8 156,-16" fill="none" stroke={INK} strokeWidth={3} opacity={0.3} />
            <path d="M214,30 C218,8 214,-8 204,-16" fill="none" stroke={INK} strokeWidth={3} opacity={0.3} />
            <path d="M180,32 C180,12 180,-2 180,-14" fill="none" stroke={INK} strokeWidth={3} opacity={0.3} />
            {/* pita dasar toque */}
            <path d="M124,58 L124,32 Q124,28 130,28 L230,28 Q236,28 236,32 L236,58 Z" fill="#ffffff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <line x1={128} y1={45} x2={232} y2={45} stroke={INK} strokeWidth={2.5} opacity={0.3} />
          </>
        )}
        {kind === "officer" && (
          <>
            {/* shako: silinder tinggi tegak (puncak y=-8), sisi lurus,
                bukan kubah pipih; pinggiran dipersempit jadi visor. */}
            <path d="M134,54 C134,22 138,2 148,-6 L212,-6 C222,2 226,22 226,54 L226,58 L134,58 Z" fill={OFFICER_GREEN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <ellipse cx={180} cy={56} rx={90} ry={8} fill="#1a2a1e" stroke={INK} strokeWidth={4} />
            <line x1={138} y1={44} x2={222} y2={44} stroke={OFFICER_TRIM} strokeWidth={5} />
            <circle cx={180} cy={24} r={6} fill={OFFICER_TRIM} stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {kind === "envoy" && (
          <>
            <ellipse cx={180} cy={52} rx={96} ry={10} fill="#141c30" stroke={INK} strokeWidth={4} />
            <path d="M132,52 C132,16 154,8 180,8 C206,8 228,16 228,52 L228,56 L132,56 Z" fill={ENVOY_BLUE} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </>
        )}
        {kind === "marine" && (
          <>
            <ellipse cx={180} cy={52} rx={98} ry={9} fill="#ffffff" stroke={INK} strokeWidth={4} />
            <path d="M136,52 C136,30 156,22 180,22 C204,22 224,30 224,52 L224,56 L136,56 Z" fill="#f5f2ea" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <line x1={140} y1={46} x2={220} y2={46} stroke={MARINE_BLUE} strokeWidth={5} />
          </>
        )}
        {kind === "general" && (
          <>
            <path d="M84,56 C84,18 130,6 180,6 C230,6 276,18 276,56 L276,60 L84,60 Z" fill="#1f1b22" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            {/* trim emas di bicorne: topi jenderal, bukan topi biasa */}
            <path d="M100,48 Q180,22 260,48" fill="none" stroke={AMBER} strokeWidth={4} opacity={0.9} />
            <ellipse cx={180} cy={56} rx={108} ry={10} fill="#1f1b22" stroke={INK} strokeWidth={4} />
            <circle cx={180} cy={30} r={8} fill="#c23a12" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={30} r={3.5} fill={AMBER} />
          </>
        )}
        {kind === "crowd" && (
          <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill="#3a2a1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        )}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
        {/* general: kumis tebal Santa Anna di atas mulut */}
        {kind === "general" && (
          <path d="M156,140 Q168,132 180,140 Q192,132 204,140 Q192,150 180,148 Q168,150 156,140 Z" fill="#1f1b22" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        )}
        {sweat && (
          <ellipse cx={262} cy={92} rx={7} ry={11} fill={SWEAT} stroke={INK} strokeWidth={2.5} />
        )}
        </g>
        {/* lengan digambar SETELAH kepala supaya lengan hormat (tangan di
            pelipis) terlihat di depan wajah, bukan tertutup kepala */}
        <g transform={`translate(0 ${-armLiftL})`}>
          <path d={armLPath} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <circle cx={armLHand[0]} cy={armLHand[1]} r={6.5} fill={INK} />
        </g>
        <g transform={`translate(0 ${-armLiftR + waveY})`}>
          <path d={armRPath} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <circle cx={armRHand[0]} cy={armRHand[1] + waveY} r={6.5} fill={INK} />
        </g>
        {/* kruk kayu (pose limp): dari tangan kanan ke tanah */}
        {pose === "limp" && (
          <g>
            <line x1={302} y1={382} x2={332} y2={502} stroke="#6a4a2a" strokeWidth={9} strokeLinecap="round" />
            <line x1={288} y1={392} x2={316} y2={392} stroke="#6a4a2a" strokeWidth={7} strokeLinecap="round" />
          </g>
        )}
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

/** Pil nama (S3/S8): nama tokoh di layar, huruf kapital tebal, masuk
 *  stagger 100 ms (PREMIUM, tanpa overshoot). */
const NamePill: React.FC<{ x: number; y: number; text: string; local: number; delay?: number }> = ({ x, y, text, local, delay = 0 }) => {
  const t = Math.max(0, local - delay);
  const enter = interpolate(t, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translateY(${(1 - enter) * 20}px) scale(${0.97 + enter * 0.03})`,
        opacity: enter,
        backgroundColor: "rgba(20,16,20,0.82)",
        border: "4px solid #f2a93b",
        borderRadius: 999,
        padding: "10px 26px",
        fontFamily: "Poppins, sans-serif",
        fontWeight: 900,
        fontSize: 40,
        letterSpacing: 3,
        color: "#ffffff",
        textShadow: "2px 2px 0 #000000",
        whiteSpace: "nowrap",
        zIndex: 6,
      }}
    >
      {text}
    </div>
  );
};

/** Kartu tagihan besar (S3): kertas putih + "60,000 PESOS" besar +
 *  "TO BE PAID BY MEXICO" + segel merah. Dipegang baker (pose carry). */
const BillCard: React.FC<{ x: number; y: number; local: number; delay?: number; rotate?: number }> = ({ x, y, local, delay = 0, rotate = -4 }) => {
  const t = Math.max(0, local - delay);
  const enter = interpolate(t, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `rotate(${rotate}deg) translateY(${(1 - enter) * 20}px) scale(${0.97 + enter * 0.03})`,
        opacity: enter,
        backgroundColor: "#ffffff",
        border: "5px solid #241726",
        borderRadius: 12,
        padding: "22px 30px 18px",
        textAlign: "center",
        boxShadow: "0 10px 24px rgba(0,0,0,0.4)",
        zIndex: 6,
      }}
    >
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 56, letterSpacing: 2, color: "#7a1f14", lineHeight: 1.1, whiteSpace: "nowrap" }}>
        60,000 PESOS
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 3, color: "#241726", marginTop: 8, whiteSpace: "nowrap" }}>
        TO BE PAID BY MEXICO
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", backgroundColor: "#c23a12", border: "3px solid #241726" }} />
      </div>
    </div>
  );
};

/** Croissant 2D (bentuk sabit): dipakai S1 (berserakan di lantai)
 *  dan S12 (di tangan Remontel). */
const CroissantSVG: React.FC<{ width?: number; rotate?: number }> = ({ width = 70, rotate = 0 }) => (
  <svg width={width} height={width * 0.66} viewBox="0 0 70 46" style={{ transform: `rotate(${rotate}deg)`, display: "block" }}>
    <path d="M6,34 A32,32 0 0 1 64,34 Q35,46 6,34 Z" fill="#e8a93b" stroke="#241726" strokeWidth={3} strokeLinejoin="round" />
    <path d="M22,14 Q24,26 22,36 M35,10 Q36,24 35,40 M48,14 Q46,26 48,36" fill="none" stroke="#a86a1a" strokeWidth={2.5} strokeLinecap="round" />
  </svg>
);

/** Teks twist S11: tiga baris reveal bertahap (baris 2 +30,
 *  baris 3 +60 frame), PREMIUM 350 ms tiap baris. */
const TwistText: React.FC<{ local: number }> = ({ local }) => {
  const r1 = interpolate(local, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  const r2 = interpolate(local, [30, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  const r3 = interpolate(local, [60, 72], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  const line = (opacity: number, text: string, fs = 76) => (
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
    <div style={{ position: "absolute", top: 530, left: 0, width: 1080, zIndex: 6 }}>
      {/* top 530 (dulu 560): toque baru lebih tinggi, teks naik 30px
          supaya puncak topi tidak menembus baris 3. */}
      {line(r1, "A SHOP WORTH LESS")}
      {line(r2, "THAN 1,000 PESOS.")}
      {line(r3, "THE MONEY WAS NEVER PAID.", 60)}
    </div>
  );
};

/** End card S12: "History Rush" + judul video. */
const EndCard: React.FC<{ local: number }> = ({ local }) => {
  const inAt = (delay: number) =>
    interpolate(local - delay, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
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
        France Went to War Over a Pastry Shop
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
  // PREMIUM (MOTION.md): masuk dari bawah 20 px + scale 0.97 -> 1,
  // cubic-bezier(0.4,0,0.2,1), overshoot 0%. Bukan pop 1.06 ala v22.
  const enter = local < 12 ? interpolate(local, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM }) : 1;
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
        transform: `scale(${0.97 + enter * 0.03})`,
        opacity: enter,
        zIndex: 5,
      }}
    >
      {word}
    </div>
  );
};

/** Shot peta (S9, f1456-1540): Teluk Meksiko 1838 — Prancis di
 *  seberang Atlantik, Veracruz di pantai barat Teluk, panah blokade
 *  di sepanjang pantai Meksiko (Yucatan -> Rio Grande); caption bawah
 *  "A BLOCKADE BECOMES A WAR". Palet ikut pasangan komplementer:
 *  laut biru lawan panah merah-oranye. */
const MapOverlay: React.FC<{ local?: number }> = ({ local = 0 }) => {
  // Panah blokade stagger 80 ms (MOTION.md S9), PREMIUM tanpa overshoot.
  const arrowIn = (delay: number) =>
    interpolate(local - delay, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  return (
    <div style={{ position: "absolute", top: 180, left: 40, width: 1000, height: 1180, zIndex: 4 }}>
      <svg width={1000} height={1180} viewBox="0 0 1080 1180" style={{ display: "block" }}>
        <rect x={0} y={0} width={1080} height={1180} rx={18} fill="#f5f2ea" stroke="#241726" strokeWidth={5} />
        <text x={540} y={62} fontSize={34} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">THE GULF OF MEXICO, 1838</text>
        {/* Laut: seluruh bidang peta */}
        <rect x={60} y={100} width={960} height={960} fill="#8ab8d8" stroke="#241726" strokeWidth={4} />
        {/* Amerika Serikat (pita atas, kiri) */}
        <rect x={60} y={100} width={640} height={180} fill="#d8d2c2" stroke="#241726" strokeWidth={4} />
        <text x={380} y={200} fontSize={28} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">UNITED STATES</text>
        {/* Florida (semenanjung kanan atas) */}
        <path d="M820,280 L1020,280 L1020,420 L880,420 Z" fill="#d8d2c2" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        <text x={930} y={360} fontSize={22} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">FLORIDA</text>
        {/* Meksiko (kiri-bawah) + Yucatan (tonjolan kanan-bawah) */}
        <path d="M60,280 L480,280 L480,1060 L60,1060 Z" fill="#c7b89a" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        <path d="M480,820 L640,840 L620,980 L480,980 Z" fill="#c7b89a" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        <text x={270} y={640} fontSize={34} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">MEXICO</text>
        <text x={560} y={920} fontSize={24} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">YUCATAN</text>
        <text x={270} y={1020} fontSize={24} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">MEXICO CITY</text>
        {/* Veracruz: bintang emas di pantai barat Teluk — berdenyut
            pelan (gerak) supaya mata tertuju ke sana. */}
        <g transform={`translate(500 620) scale(${1 + 0.1 * Math.sin(local * 0.12)}) translate(-500 -620)`}>
          <path d={starPath(500, 620, 26, 11)} fill="#f2a93b" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        </g>
        {/* Kapal Prancis berlayar dari laut menuju Veracruz, mengikuti
            arah panah blokade (gerak sepanjang adegan). */}
        <g transform={`translate(${840 - 240 * Math.min(1, local / 70)} ${920 - 220 * Math.min(1, local / 70)}) rotate(-28)`} opacity={arrowIn(0)}>
          <path d="M0,-34 L20,0 L-20,0 Z" fill="#f5f2ea" stroke="#241726" strokeWidth={3} strokeLinejoin="round" />
          <rect x={-22} y={0} width={44} height={10} rx={3} fill="#6a4a2a" stroke="#241726" strokeWidth={3} />
        </g>
        <text x={660} y={600} fontSize={28} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">VERACRUZ</text>
        <text x={500} y={690} fontSize={20} fontWeight={700} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">SAN JUAN DE ULUA</text>
        {/* Rio Grande (ujung utara pantai) */}
        <text x={700} y={340} fontSize={22} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">RIO GRANDE</text>
        {/* Prancis: kotak tricolore di seberang Atlantik (kanan atas) */}
        <g>
          <rect x={760} y={110} width={200} height={80} fill="#f5f2ea" stroke="#241726" strokeWidth={4} />
          <rect x={760} y={110} width={66} height={80} fill="#2a4a9a" />
          <rect x={893} y={110} width={67} height={80} fill="#c23a12" />
          <text x={860} y={230} fontSize={26} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">FRANCE</text>
        </g>
        <text x={760} y={520} fontSize={26} fontWeight={800} fill="#1e4a6b" textAnchor="middle" fontFamily="Poppins, sans-serif">GULF OF MEXICO</text>
        <text x={760} y={560} fontSize={22} fontWeight={700} fill="#1e4a6b" textAnchor="middle" fontFamily="Poppins, sans-serif">ATLANTIC OCEAN</text>
        {/* Kapal Prancis di Teluk */}
        <g opacity={arrowIn(0)}>
          <path d="M700,480 L760,480 L730,440 Z" fill="#2a4a9a" stroke="#241726" strokeWidth={3} strokeLinejoin="round" />
          <rect x={716} y={480} width={28} height={10} fill="#6a4a2a" stroke="#241726" strokeWidth={3} />
        </g>
        {/* Panah blokade: dari laut ke pantai, stagger */}
        <g opacity={arrowIn(3)}>
          <path d="M640,900 L560,800" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" />
          <path d="M580,812 L560,800 L590,786" fill="none" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g opacity={arrowIn(6)}>
          <path d="M720,820 L640,720" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" />
          <path d="M660,732 L640,720 L670,706" fill="none" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g opacity={arrowIn(9)}>
          <path d="M800,740 L720,640" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" />
          <path d="M740,652 L720,640 L750,626" fill="none" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* caption bawah */}
        <rect x={180} y={1090} width={720} height={64} rx={32} fill="#1e4a6b" stroke="#241726" strokeWidth={4} />
        <text x={540} y={1132} fontSize={32} fontWeight={900} fill="#ffffff" textAnchor="middle" fontFamily="Poppins, sans-serif">A BLOCKADE BECOMES A WAR</text>
      </svg>
      <div style={{ textAlign: "center", marginTop: 8, fontFamily: "Poppins, sans-serif", fontSize: 20, color: "#cfe3f2", opacity: 0.6 }}>Not to scale</div>
    </div>
  );
};

/** Frame lukisan domain publik (S10, f1541-1625): lukisan Horace
 *  Vernet tentang penangkapan Benteng San Juan de Ulua, 27 Nov 1838
 *  ("Episode of the Mexican expedition in 1838", cat minyak 1841,
 *  Istana Versailles, domain publik — pelukis wafat 1863).
 *  File: studio/public/pastry-war-vernet-1838.jpg (2000x1457).
 *  Label jujur "Painting of the bombardment, 1838" — BUKAN foto,
 *  karena tidak ada foto sezaman dari 1838. */
const PhotoFrame: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", top: 520, left: 90, width: 900, zIndex: 4, transform: "rotate(-1.5deg)" }}>
    <div style={{ background: "#f5f2ea", padding: 16, paddingBottom: 10, boxShadow: "0 12px 32px rgba(0,0,0,0.45)", borderRadius: 6, position: "relative" }}>
      <img src={staticFile("pastry-war-vernet-1838.jpg")} alt="Painting of the capture of Fort San Juan de Ulua, 27 November 1838" style={{ width: "100%", display: "block", borderRadius: 3 }} />
      {/* Cahaya lampu hangat bergerak halus di atas lukisan + debu
          mengambang (ronde hidup — lukisannya sendiri tidak diubah). */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 45% at 30% 20%, rgba(242,217,138,0.28) 0%, rgba(242,217,138,0) 70%)", opacity: 0.7 + 0.3 * Math.sin(local * 0.08), pointerEvents: "none" }} />
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 120 + i * 300 + Math.sin(local * 0.05 + i * 2) * 14, top: 180 + i * 140 + Math.cos(local * 0.04 + i) * 10, width: 7, height: 7, borderRadius: "50%", background: "#ffe9b0", opacity: 0.55, pointerEvents: "none" }} />
      ))}
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 30, fontWeight: 700, color: "#241726", textAlign: "center", marginTop: 12, lineHeight: 1.3 }}>
        Painting of the bombardment, 1838
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 20, fontWeight: 600, color: "#5a5a5a", textAlign: "center", marginTop: 4 }}>
        Painting: Horace Vernet, 1841, public domain
      </div>
    </div>
  </div>
);

/** Croissant yang JATUH dari etalase (S2): lima croissant
 *  jatuh satu-satu (stagger 12 frame), ease-in quad (jatuh makin
 *  cepat, tanpa pantulan), tumbling (miring makin besar saat jatuh),
 *  melebar ke samping. startY = di rak etalase, endY = lantai toko. */
const FallingCroissants: React.FC<{ local: number; startY: number; endY: number; fallSpan?: number }> = ({ local, startY, endY, fallSpan = 100 }) => {
  const items = [
    { x: 220, delay: 0, rot: -28, dy: 30 },
    { x: 380, delay: 12, rot: 18, dy: 0 },
    { x: 540, delay: 24, rot: 34, dy: -30 },
    { x: 700, delay: 36, rot: -18, dy: 10 },
    { x: 840, delay: 48, rot: 24, dy: -20 },
  ];
  return (
    <>
      {items.map((m, i) => {
        const t = Math.max(0, local - m.delay);
        const fall = interpolate(t, [0, fallSpan], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
        const y = startY + m.dy + (endY - startY - m.dy) * fall;
        const rot = m.rot + Math.sign(m.rot) * 14 * fall;
        const dx = (i - 2) * 16 * fall;
        return (
          <div key={i} style={{ position: "absolute", left: m.x + dx, top: y, transform: `rotate(${rot}deg)`, opacity: 1 }}>
            <CroissantSVG width={76} />
          </div>
        );
      })}
    </>
  );
};

/** Croissant + pecahan kaca jatuh dari etalase pecah (S1): satu
 *  croissant + dua serpih kaca, ease-in quad, berputar saat jatuh. */
const FallingBits: React.FC<{ local: number }> = ({ local }) => {
  const fall = interpolate(local, [0, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  return (
    <>
      <div style={{ position: "absolute", left: 600, top: 700 + 420 * fall, transform: `rotate(${20 + 40 * fall}deg)` }}>
        <CroissantSVG width={76} />
      </div>
      <div style={{ position: "absolute", left: 420, top: 760 + 380 * fall, width: 26, height: 6, background: "#cfe3f2", transform: `rotate(${30 + 60 * fall}deg)`, borderRadius: 3, opacity: 0.95 }} />
      <div style={{ position: "absolute", left: 520, top: 720 + 420 * fall, width: 20, height: 5, background: "#e8f4ff", transform: `rotate(${-40 - 50 * fall}deg)`, borderRadius: 3, opacity: 0.9 }} />
    </>
  );
};

const Scene1: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Hook: toko pastry malam (3D, etalase pecah) + Remontel kaget
        di tengah, officer menunjuk etalase pecah, croissant
        berserakan di lantai. HIDUP (ronde bill 29 Nov): baker
        menunjuk etalase pecah + badan miring + kepala menoleh,
        officer condong ke baker, croissant + kaca jatuh di udara. */}
    <FallingBits local={local} />
    <ContactShadow x={360} y={900} scale={1.3} />
    <BeanHead x={360} y={900} scale={1.3} kind="baker" pose="point" expr="shock" local={local} lean={-5} headTilt={-6} />
    <ContactShadow x={80} y={950} scale={1.1} />
    <BeanHead x={80} y={950} scale={1.1} kind="officer" pose="point" expr="stern" local={local} lean={4} headTilt={5} />
    <div style={{ position: "absolute", left: 180, top: 1380 }}>
      <CroissantSVG width={70} rotate={-18} />
    </div>
    <div style={{ position: "absolute", left: 320, top: 1420 }}>
      <CroissantSVG width={64} rotate={24} />
    </div>
    <div style={{ position: "absolute", left: 760, top: 1400 }}>
      <CroissantSVG width={70} rotate={8} />
    </div>
    <div style={{ position: "absolute", left: 880, top: 1440 }}>
      <CroissantSVG width={60} rotate={-30} />
    </div>
  </AbsoluteFill>
);

const Scene2: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Penjarahan: dua officer Meksiko mengambil roti, croissant
        JATUH dari etalase satu-satu (FallingCroissants, ease-in,
        tumbling). HIDUP: officer ketawa dengan tangan di perut +
        menunjuk etalase, badan miring bergoyang ketawa (lean
        berlawanan), kepala menoleh. */}
    <FallingCroissants local={local} startY={560} endY={1250} />
    <ContactShadow x={120} y={880} scale={1.2} />
    <BeanHead x={120} y={880} scale={1.2} kind="officer" pose="bellyPointR" expr="laugh" local={local} lean={-5} headTilt={5} />
    <ContactShadow x={700} y={880} scale={1.2} />
    <BeanHead x={700} y={880} scale={1.2} kind="officer" pose="bellyPointL" expr="laugh" local={local + 6} lean={5} headTilt={-5} />
  </AbsoluteFill>
);

const Scene3: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Tuntutan: Remontel memegang kartu tagihan BESAR 60,000 PESOS
        (BillCard di depan dada, pose carry); officer kanan cemas.
        Tangan baker di (150,315)/(210,315) kotak 360x520 skala 1.3:
        tangan absolut x=360+195=555 dan 360+273=633, y=700+410=1110.
        Kartu di x=420, y=990 menutupi dada + tangan. HIDUP: baker
        miring marah ke officer + kepala menoleh, kartu lebih miring;
        officer mengusap keringat + badan condong. */}
    <ContactShadow x={360} y={700} scale={1.3} />
    <BeanHead x={360} y={700} scale={1.3} kind="baker" pose="carry" expr="angry" local={local} lean={-5} headTilt={-6} />
    <BillCard x={420} y={990} local={local} delay={8} rotate={-8} />
    <ContactShadow x={60} y={800} scale={1.05} />
    <BeanHead x={60} y={800} scale={1.05} kind="officer" pose="wipe" expr="worried" local={local} lean={4} headTilt={8} />
    {/* nama tokoh: y=560 — kepala baker 1.3x + lean sampai y~710, pill
        di 620 menutupi matanya */}
    <NamePill x={400} y={560} text="REMONTEL" local={local} delay={10} />
  </AbsoluteFill>
);

const Scene4: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Klaim membengkak: envoy Prancis menunjuk meja tuntutan (3D),
        Remontel kiri marah, officer kanan cemas. HIDUP: envoy condong
        ke depan + menunjuk tegas, baker lengan menyilang + miring
        marah, officer menunduk cemas; kertas di meja berserakan
        miring (ClaimTable). */}
    <ContactShadow x={80} y={900} scale={1.1} />
    <BeanHead x={80} y={900} scale={1.1} kind="baker" pose="cross" expr="angry" local={local} lean={-4} headTilt={5} />
    <ContactShadow x={400} y={850} scale={1.25} />
    <BeanHead x={400} y={850} scale={1.25} kind="envoy" pose="point" expr="stern" local={local} lean={6} headTilt={-4} />
    {/* officer: geser masuk frame (x 780->730, lean -3 ke arah envoy) —
        di 780 bahu kanan terpotong tepi frame */}
    <ContactShadow x={730} y={900} scale={1.1} />
    <BeanHead x={730} y={900} scale={1.1} kind="officer" pose="worried" expr="worried" local={local} lean={-3} headTilt={8} />
  </AbsoluteFill>
);

const Scene5: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Blokade: hanya kapal perang Prancis di laut (3D, layar
        mengembang). Tanpa karakter — laut tidak ada daratan. */}
  </AbsoluteFill>
);

const Scene6: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Bombardir: benteng San Juan de Ulua + kapal perang (3D,
        tembakan meriam + ledakan menara). Tanpa karakter. */}
  </AbsoluteFill>
);

const Scene7: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Menyerah: benteng + bendera putih (3D) + kapal Prancis.
        TANPA karakter — adegan ini laut (tidak ada daratan); dua
        karakter di sini sebelumnya "berjalan di atas air"
        (still_1120). Bendera putih yang bercerita. */}
  </AbsoluteFill>
);

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // Santa Anna: berjalan (aturan jalan bill: kaki bergantian ke
  // atas, badan maju) lalu SNAP pincang di local ~100: kaki kanan
  // tertekuk + perban + kruk, ekspresi snap shock -> worried.
  // x berhenti maju cepat saat pincang (0.35 -> 0.1 px/frame).
  // HIDUP: jalan condong ke depan (lean 6), pincang miring ke kruk
  // (lean 8) + kepala menunduk (headTilt 10); marine memberi hormat;
  // debu beterbangan di kaki yang berjalan.
  const limping = local >= 100;
  const x = limping ? 100 + 100 * 0.35 + (local - 100) * 0.1 : 100 + local * 0.35;
  const dust = limping ? 0 : 0.22 + 0.14 * Math.sin(local * 0.35);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: x + 40, top: 1400, width: 60, height: 16, background: "radial-gradient(ellipse at center, rgba(120,100,70,0.55) 0%, rgba(120,100,70,0) 70%)", borderRadius: "50%", opacity: dust }} />
      <div style={{ position: "absolute", left: x + 190, top: 1420, width: 46, height: 12, background: "radial-gradient(ellipse at center, rgba(120,100,70,0.5) 0%, rgba(120,100,70,0) 70%)", borderRadius: "50%", opacity: 0.22 + 0.14 * Math.sin(local * 0.35 + 2) }} />
      <ContactShadow x={x} y={800} scale={1.25} />
      <BeanHead x={x} y={800} scale={1.25} kind="general" pose={limping ? "limp" : "walk"} expr={limping ? "worried" : "stern"} local={local} lean={limping ? 8 : 6} headTilt={limping ? 10 : -3} />
      <ContactShadow x={680} y={850} scale={1.1} />
      <BeanHead x={680} y={850} scale={1.1} kind="marine" pose="salute" expr="stern" local={local} lean={-3} headTilt={4} />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Teluk Meksiko (MapOverlay di Video31, bukan di sini). */}
  </AbsoluteFill>
);

const Scene10: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Lukisan Vernet (PhotoFrame di Video31, bukan di sini). */}
  </AbsoluteFill>
);

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // Toko kosong lagi (3D, motif berulang) + teks twist reveal
  // bertahap. Remontel sedih sendirian di etalase kosong. HIDUP:
  // bahu turun (lean 4) + kepala menunduk (headTilt 12) + tangan
  // kanan memegang topi; croissant terlepas dari tangan kiri dan
  // jatuh ke lantai (ease-in, sampai lantai di akhir adegan).
  const drop = interpolate(local, [0, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  return (
    <AbsoluteFill>
      {/* croissant terlepas dari tangan kiri (tangan di ~y1210 setelah
          baker naik) dan jatuh ke lantai (y~1405) */}
      <div style={{ position: "absolute", left: 470, top: 1215 + 190 * drop, transform: `rotate(${-10 + 30 * drop}deg)`, opacity: 1 }}>
        <CroissantSVG width={64} />
      </div>
      {/* baker turun y 795->815 + teks twist naik 30px: toque baru
          52px lebih tinggi dari topi lama, puncaknya sempat menembus
          baris 3 teks twist; sekarang puncak ~776, 21px di bawah teks.
          Sepatu di ~1440, masih di atas sudut peti (di 830 sempat
          menyentuh). */}
      <ContactShadow x={360} y={815} scale={1.25} />
      <BeanHead x={360} y={815} scale={1.25} kind="baker" pose="holdHat" expr="sad" local={local} lean={4} headTilt={12} />
      <TwistText local={local} />
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* End card: Remontel memegang croissant (callback motif pastry
        S1) + judul History Rush di atas. HIDUP: croissant DIANGKAT
        tinggi dengan tangan kanan (pose raise), tangan kiri di
        pinggang, badan miring, mata ^ ^ senyum lebar. Tangan kanan
        terangkat di kotak (312,80) skala 1.25: absolut (750,1250);
        croissant di atas tangannya. */}
    <ContactShadow x={360} y={1150} scale={1.25} />
    <BeanHead x={360} y={1150} scale={1.25} kind="baker" pose="raise" expr="smile" local={local} lean={-5} headTilt={-4} />
    <div style={{ position: "absolute", left: 700, top: 1160, zIndex: 7, transform: "rotate(-12deg)" }}>
      <CroissantSVG width={96} />
    </div>
    <EndCard local={local} />
  </AbsoluteFill>
);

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
 *  kata, local awal tampil, durasi (frame). S2 tidak punya kata besar
 *  (croissant jatuh gantinya); S7 tidak punya (bendera putih gantinya);
 *  S9 peta (caption peta gantinya); S10 lukisan (label foto gantinya);
 *  S11 teks twist (TwistText gantinya); S12 end card.
 *  S6 "NOVEMBER 27, 1838" fontSize 64 supaya muat satu baris. */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number }> = {
  0: { word: "PASTRY SHOP", at: 0, dur: 114, fontSize: 100 },
  2: { word: "60,000 PESOS", at: 0, dur: 177, fontSize: 96 },
  3: { word: "600,000 PESOS", at: 0, dur: 171, fontSize: 92 },
  4: { word: "BLOCKADE", at: 0, dur: 173, top: 300 },
  5: { word: "NOVEMBER 27, 1838", at: 0, dur: 224, fontSize: 64, top: 300 },
  7: { word: "SANTA ANNA", at: 0, dur: 220 },
};

export const Video31: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showPhoto = frame >= PHOTO_A && scene === 9;
  const showLabel = !showMap && !showPhoto && local < 150;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  // KAMERA LOCKED-OFF (aturan kamera bill 28 Nov): hanya 2 push-in.
  // S1 hook: cepat 1 -> 1.16 dalam 60 frame; S11 toko kosong: lambat
  // 1 -> 1.08. Easing PREMIUM (MOTION.md), bukan quad.
  const zoom =
    scene === 0
      ? interpolate(local, [0, 60], [1, 1.16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM })
      : scene === 10
        ? interpolate(local, [0, 124], [1, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM })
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
