// "Video35": Cod Wars, History Rush #21.
// "Iceland Beat Britain in a War Over Fish."
// 12 adegan (span TERUKUR WhisperX di story.ts), 3 beat, 2 lokasi
// (laut Atlantik Utara + meja perundingan). Tidak ada tokoh bernama di VO.
// 1958-1976: tiga Cod Wars (BUKAN perang yang dideklarasikan); Islandia
// 1 Sep 1958 memperluas ke 12 mil; Inggris menolak, trawler masuk dikawal
// Royal Navy; Islandia tanpa navy: 7 kapal penjaga pantai kecil,
// masing-masing satu meriam; trawl cutter pertama 5 Sep 1972, 82+ jaring
// dipotong di Perang Cod kedua; 1972 -> 50 mil, 1975 -> 200 mil; fregat
// menabrak kapal patroli; kartu truf: keluar NATO, tutup pangkalan AS
// Keflavik; Juni 1976 Inggris menerima zona 200 mil; sejak 1982 EEZ 200
// mil jadi standar internasional. Fakta terverifikasi di RESEARCH-BRIEF.md.
// KARAKTER: captain (perwira Royal Navy, seragam biru laut + topi
// berpuncak emas), guard (penjaga pantai Islandia, jaket jingga + topi),
// fisher (nelayan, jas hujan kuning + topi sou'wester), sailor (awak
// trawler, baju garis biru-putih), diplomat (jas gelap + dasi merah).
// NADA: perang absurd di permukaan, serius di isinya. GERAK: ENERGETIC
// (MOTION.md — ease-out-expo, 100-250 ms, overshoot 15-30% di pop).
// KAMERA (aturan kamera bill 28 Nov): LOCKED-OFF; hanya 2 push-in
// (cepat 1->1.16 di hook S1, lambat 1->1.08 ke ikan cod melompat S11);
// panX = 0, panY = 0. Motif yang diulang: IKAN COD (S1, S2, S5, S11,
// S12).
// Palet komplementer KONSISTEN: biru laut dalam #123a5c lawan jingga cod
// #e86a1f.
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3 / Peshtigo / Wojtek).
// TOTAL_FRAMES = 1800. world3d.tsx v35 SUDAH ADA — file ini HANYA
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
const SEA_MID = "#1d5a8a"; // biru laut tengah
const COD_ORANGE = "#e86a1f"; // jingga cod (palet lawan)
const NAVY = "#1a2a4a"; // seragam Royal Navy
const NAVY_GOLD = "#d8b25a"; // trim emas perwira
const GUARD_ORANGE = "#e86a1f"; // jaket jingga penjaga pantai
const FISHER_YELLOW = "#f2c230"; // jas hujan kuning nelayan
const SAILOR_BLUE = "#2a4a6a"; // baju garis awak trawler
const SAILOR_STRIPE = "#f5f2ea"; // garis putih baju awak
const DIP_GREY = "#3a3a40"; // jas gelap diplomat
const DIP_TIE = "#c23a12"; // dasi merah diplomat
const TROUSER = "#4a3826";
const TROUSER_DARK = "#33261a";
const BOOT = "#3a2a1a";
const SWEAT = "#9fd4ff";
// Easing ENERGETIC (MOTION.md): ease-out-expo, overshoot di pop.
const ENERGETIC = Easing.out(Easing.exp);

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

type CharKind = "captain" | "guard" | "fisher" | "sailor" | "diplomat";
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
  kind = "guard",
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
  // HIDUP (aturan bill 30 Nov 2026): kepala bergerak kecil + gestur
  // tangan menunjuk, di semua pose. Kepala: osilasi +-2.5 derajat di
  // leher (gerakan kepala, BUKAN goyang badan; bob berdiri tetap 0).
  // Tangan menunjuk (point/pointL/bellyPoint*/raise): pompa vertikal
  // +-5 px — gestur "berbicara" tanpa gerakan mulut. Fase di-offset
  // posisi x supaya karakter tidak bergerak serentak.
  const headPhase = (x % 200) * 0.01 + boff * 0.05;
  const headLive = headTilt + Math.sin(local * 0.07 + headPhase) * 2.5;
  const pointPump = Math.sin(local * 0.16) * 5;
  const isPointR = pose === "point" || pose === "bellyPointR" || pose === "raise";
  const isPointL = pose === "pointL" || pose === "bellyPointL";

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
    kind === "captain"
      ? NAVY
      : kind === "guard"
        ? GUARD_ORANGE
        : kind === "fisher"
          ? FISHER_YELLOW
          : kind === "sailor"
            ? SAILOR_BLUE
            : DIP_GREY;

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
        {/* captain: seragam biru laut + kancing emas + epaulette + sabuk */}
        {kind === "captain" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#0a1428" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={NAVY_GOLD} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={NAVY_GOLD} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={NAVY_GOLD} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={128} cy={216} rx={16} ry={8} fill={NAVY_GOLD} stroke={INK} strokeWidth={3} />
            <ellipse cx={232} cy={216} rx={16} ry={8} fill={NAVY_GOLD} stroke={INK} strokeWidth={3} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* guard: jaket jingga + garis reflektif putih + lencana biru */}
        {kind === "guard" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#8a3410" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#f5f2ea" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#f5f2ea" stroke={INK} strokeWidth={2.5} />
            <path d={`M 132 252 Q 180 282 228 252`} fill="none" stroke="#f5f2ea" strokeWidth={5} strokeLinecap="round" />
            <circle cx={214} cy={246} r={10} fill="#1d5a8a" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* fisher: jas hujan kuning + garis biru + kancing */}
        {kind === "fisher" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#c98a1a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={SEA_MID} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={SEA_MID} stroke={INK} strokeWidth={2.5} />
            <path d={`M 132 252 Q 180 282 228 252`} fill="none" stroke={SEA_MID} strokeWidth={5} strokeLinecap="round" />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* sailor: baju garis biru-putih + kerah putih */}
        {kind === "sailor" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#0a1428" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <rect x={128} y={240} width={104} height={12} rx={6} fill={SAILOR_STRIPE} stroke={INK} strokeWidth={2.5} />
            <rect x={128} y={282} width={104} height={12} rx={6} fill={SAILOR_STRIPE} stroke={INK} strokeWidth={2.5} />
            <rect x={128} y={324} width={104} height={12} rx={6} fill={SAILOR_STRIPE} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* diplomat: jas gelap + dasi merah + segel di dada */}
        {kind === "diplomat" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#141c30" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#8a7a5a" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#8a7a5a" stroke={INK} strokeWidth={2.5} />
            <path d="M172,206 L180,224 L188,206 L186,250 L180,262 L174,250 Z" fill={DIP_TIE} stroke={INK} strokeWidth={3} />
            <circle cx={214} cy={246} r={10} fill="#c23a12" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* kepala bean — dibungkus grup headTilt (ronde hidup): kepala
            miring/menoleh, putar di leher (180,195); topi + wajah ikut. */}
        <g transform={`rotate(${headLive} 180 195)`}>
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

        {/* topi per kind: captain topi berpuncak biru laut + pita emas;
            guard topi jingga + lencana; fisher sou'wester kuning lebar;
            sailor topi putih kecil; diplomat rambut rapi (tanpa topi). */}
        {kind === "captain" && (
          <>
            <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill={NAVY} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={180} cy={58} rx={96} ry={9} fill="#0a1428" stroke={INK} strokeWidth={4} />
            <path d="M96,60 Q180,30 264,60 L264,70 Q180,44 96,70 Z" fill={NAVY_GOLD} stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={40} r={8} fill={NAVY_GOLD} stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "guard" && (
          <>
            <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill={GUARD_ORANGE} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M96,60 Q180,30 264,60 L264,70 Q180,44 96,70 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={40} r={8} fill="#1d5a8a" stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "fisher" && (
          <>
            {/* sou'wester: brim lebar miring ke depan + kubah rendah */}
            <ellipse cx={180} cy={56} rx={110} ry={12} fill={FISHER_YELLOW} stroke={INK} strokeWidth={4} />
            <path d="M134,56 C134,20 156,10 180,10 C204,10 226,20 226,56 L226,60 L134,60 Z" fill={FISHER_YELLOW} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d="M134,48 Q180,34 226,48" fill="none" stroke="#c98a1a" strokeWidth={4} />
          </>
        )}
        {kind === "sailor" && (
          <>
            <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill="#f5f2ea" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M96,60 Q180,30 264,60 L264,70 Q180,44 96,70 Z" fill={SAILOR_BLUE} stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "diplomat" && (
          <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill="#1f1b22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        )}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
        {sweat && (
          <ellipse cx={262} cy={92} rx={7} ry={11} fill={SWEAT} stroke={INK} strokeWidth={2.5} />
        )}
        </g>
        {/* lengan digambar SETELAH kepala supaya lengan hormat (tangan di
            pelipis) terlihat di depan wajah, bukan tertutup kepala */}
        <g transform={`translate(0 ${-armLiftL + (isPointL ? pointPump : 0)})`}>
          <path d={armLPath} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <circle cx={armLHand[0]} cy={armLHand[1]} r={6.5} fill={INK} />
        </g>
        <g transform={`translate(0 ${-armLiftR + waveY + (isPointR ? pointPump : 0)})`}>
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


/** Kartu truf NATO (S8): kartu putih + "TRUMP CARD" besar + "LEAVE NATO
 *  + CLOSE KEFLAVIK" + bendera NATO biru. Dipegang diplomat (pose carry). */
const TrumpCard: React.FC<{ x: number; y: number; local: number; delay?: number; rotate?: number }> = ({ x, y, local, delay = 0, rotate = -4 }) => {
  const t = Math.max(0, local - delay);
  const enter = interpolate(t, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `rotate(${rotate}deg) translateY(${(1 - enter) * 20}px) scale(${0.94 + enter * 0.06})`,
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
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 52, letterSpacing: 2, color: "#123a5c", lineHeight: 1.1, whiteSpace: "nowrap" }}>
        TRUMP CARD
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 3, color: "#241726", marginTop: 8, whiteSpace: "nowrap" }}>
        LEAVE NATO + CLOSE KEFLAVIK
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", backgroundColor: "#1d5a8a", border: "3px solid #241726" }} />
      </div>
    </div>
  );
};
/** Ikan cod 2D (motif berulang): dipakai S1 (besar di antara dua kapal),
 *  S2 (di dalam garis 12 mil), S5 (berenang bebas dari jaring), S11
 *  (melompat saat senja), S12 (diangkat nelayan). Badan jingga, perut
 *  putih, sirip + ekor, mata besar — harus langsung kebaca IKAN COD,
 *  bukan ikan generik. */
const CodSVG: React.FC<{ width?: number; rotate?: number; flip?: boolean }> = ({ width = 120, rotate = 0, flip = false }) => (
  <svg width={width} height={width * 0.5} viewBox="0 0 120 60" style={{ transform: `rotate(${rotate}deg) scaleX(${flip ? -1 : 1})`, display: "block" }}>
    {/* ekor */}
    <polygon points="88,30 112,12 112,48" fill={COD_ORANGE} stroke="#241726" strokeWidth={3} strokeLinejoin="round" />
    {/* badan */}
    <ellipse cx={52} cy={30} rx={44} ry={24} fill={COD_ORANGE} stroke="#241726" strokeWidth={3.5} />
    {/* perut putih */}
    <path d="M14,34 Q52,52 88,34 Q52,44 14,34 Z" fill="#f5f2ea" stroke="#241726" strokeWidth={2.5} />
    {/* sirip punggung */}
    <path d="M40,8 Q52,-2 62,8 Q52,12 40,8 Z" fill="#c24a10" stroke="#241726" strokeWidth={2.5} strokeLinejoin="round" />
    {/* sirip bawah */}
    <path d="M46,52 Q56,60 64,50 Q54,52 46,52 Z" fill="#c24a10" stroke="#241726" strokeWidth={2.5} strokeLinejoin="round" />
    {/* bintik cod */}
    <circle cx={40} cy={26} r={3} fill="#8a3410" />
    <circle cx={58} cy={20} r={3} fill="#8a3410" />
    <circle cx={66} cy={32} r={3} fill="#8a3410" />
    {/* mata */}
    <circle cx={20} cy={26} r={7} fill="#ffffff" stroke="#241726" strokeWidth={3} />
    <circle cx={20} cy={26} r={3} fill="#241726" />
    {/* mulut */}
    <path d="M10,36 Q16,40 22,36" fill="none" stroke="#241726" strokeWidth={2.5} strokeLinecap="round" />
    {/* insang */}
    <path d="M32,16 Q28,30 32,44" fill="none" stroke="#8a3410" strokeWidth={2.5} strokeLinecap="round" />
  </svg>
);
/** Teks twist S11: tiga baris reveal bertahap (baris 2 +30,
 *  baris 3 +60 frame), ENERGETIC 250 ms tiap baris. */
const TwistText: React.FC<{ local: number }> = ({ local }) => {
  const r1 = interpolate(local, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const r2 = interpolate(local, [30, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const r3 = interpolate(local, [60, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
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
      {line(r1, "A COUNTRY WITH NO ARMY")}
      {line(r2, "WON THREE WARS WITH")}
      {line(r3, "A PAIR OF SCISSORS.", 60)}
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
        Iceland Beat Britain in a War Over Fish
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

/** Shot peta (S9, f1434-1506): Atlantik Utara, Juni 1976 — Islandia
 *  (jingga) di kiri atas, Inggris (abu-abu) di kanan bawah; cincin zona
 *  12/50/200 mil membesar di sekitar Islandia (garis putus putih,
 *  kuning, merah); bintang = Reykjavik, Keflavik, London. Bentuk
 *  digambar dari nol (referensi bentuk: peta Atlantik Utara umum).
 *  PETA MENGISI FRAME BESAR (pelajaran Video34): viewBox dipotong rapat
 *  supaya laut kosong tidak setengah frame; ketinggian SVG 1460 dari
 *  1920 (76% tinggi frame). */
const MapOverlay: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const t = Math.max(0, local);
  const inE = (d: number) => interpolate(t, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#123a5c", zIndex: 5 }}>
      <div style={{ position: "absolute", top: 60, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 58, letterSpacing: 4, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726, 0 8px 16px rgba(0,0,0,0.4)" }}>
        NORTH ATLANTIC, JUNE 1976
      </div>
      <svg viewBox="0 0 1080 1180" style={{ position: "absolute", top: 140, left: 0, width: 1080, height: 1460, opacity: inE(0) }}>
        {/* laut Atlantik Utara */}
        <rect x={0} y={0} width={1080} height={1180} fill="#1d5a8a" />
        {/* Greenland (abu-abu, konteks kiri atas) */}
        <path d="M40,60 L330,60 L380,180 L300,280 L120,260 L40,180 Z" fill="#8a8a7a" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        {/* Islandia (jingga — negara yang menang) */}
        <path d="M430,300 L620,280 L700,360 L640,440 L480,440 L410,370 Z" fill="#e86a1f" stroke="#241726" strokeWidth={5} strokeLinejoin="round" />
        {/* Norwegia (krem, konteks kanan atas) */}
        <path d="M780,60 L1020,60 L1040,220 L940,300 L820,240 L780,140 Z" fill="#c9b98a" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        {/* Kepulauan Inggris (abu-abu gelap) */}
        <path d="M520,700 L700,660 L780,780 L720,960 L560,980 L480,860 L480,760 Z" fill="#5a606e" stroke="#241726" strokeWidth={5} strokeLinejoin="round" />
        {/* Irlandia (krem, konteks) */}
        <path d="M300,780 L420,760 L460,880 L380,980 L280,940 L260,840 Z" fill="#c9b98a" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        {/* cincin zona: 12 mil (putih), 50 mil (kuning), 200 mil (merah) */}
        <ellipse cx={555} cy={360} rx={180} ry={130} fill="none" stroke="#f5f2ea" strokeWidth={6} strokeDasharray="16 10" opacity={inE(10)} />
        <ellipse cx={555} cy={360} rx={290} ry={210} fill="none" stroke="#f2d03b" strokeWidth={7} strokeDasharray="18 12" opacity={inE(22)} />
        <ellipse cx={555} cy={360} rx={420} ry={300} fill="none" stroke="#e86a1f" strokeWidth={8} opacity={inE(34)} />
        {/* label cincin */}
        <text x={555} y={215} fontSize={26} fontWeight={800} fill="#f5f2ea" fontFamily="Poppins, sans-serif" textAnchor="middle" opacity={inE(10)}>12 MILES, 1958</text>
        <text x={555} y={130} fontSize={26} fontWeight={800} fill="#f2d03b" fontFamily="Poppins, sans-serif" textAnchor="middle" opacity={inE(22)}>50 MILES, 1972</text>
        <text x={555} y={45} fontSize={28} fontWeight={900} fill="#e86a1f" fontFamily="Poppins, sans-serif" textAnchor="middle" opacity={inE(34)}>200 MILES, 1975</text>
        {/* label laut */}
        <text x={200} y={620} fontSize={30} fontWeight={800} fill="#eaf4ff" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={2}>NORTH ATLANTIC</text>
        <text x={880} y={1080} fontSize={26} fontWeight={800} fill="#eaf4ff" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={2}>CELTIC SEA</text>
        {/* label negara */}
        <text x={200} y={170} fontSize={26} fontWeight={800} fill="#3a3a2a" fontFamily="Poppins, sans-serif" textAnchor="middle">GREENLAND</text>
        <text x={555} y={372} fontSize={30} fontWeight={900} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">ICELAND</text>
        <text x={900} y={170} fontSize={26} fontWeight={800} fill="#3a3a2a" fontFamily="Poppins, sans-serif" textAnchor="middle">NORWAY</text>
        <text x={620} y={830} fontSize={30} fontWeight={900} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">BRITAIN</text>
        <text x={360} y={880} fontSize={24} fontWeight={800} fill="#3a3a2a" fontFamily="Poppins, sans-serif" textAnchor="middle">IRELAND</text>
        {/* bintang kota */}
        <g opacity={inE(46)}>
          <circle cx={500} cy={330} r={10} fill="#ffffff" stroke="#241726" strokeWidth={3} />
          <text x={500} y={300} fontSize={20} fontWeight={800} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">REYKJAVIK</text>
          <circle cx={460} cy={400} r={10} fill="#f2d03b" stroke="#241726" strokeWidth={3} />
          <text x={460} y={440} fontSize={20} fontWeight={800} fill="#f2d03b" fontFamily="Poppins, sans-serif" textAnchor="middle">KEFLAVIK</text>
          <circle cx={640} cy={900} r={10} fill="#ffffff" stroke="#241726" strokeWidth={3} />
          <text x={640} y={940} fontSize={20} fontWeight={800} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">LONDON</text>
        </g>
        {/* ombak di laut (tekstur, bukan bidang kosong) */}
        <g stroke="#8fb9de" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.55}>
          <path d="M120,1060 q22,-14 44,0 q22,14 44,0" />
          <path d="M240,1100 q22,-14 44,0 q22,14 44,0" />
          <path d="M820,540 q22,-14 44,0 q22,14 44,0" />
          <path d="M880,620 q22,-14 44,0 q22,14 44,0" />
        </g>
        {/* kompas */}
        <g transform="translate(960 980)">
          <circle r={34} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
          <polygon points="0,-24 8,10 0,4 -8,10" fill="#c23a12" />
          <text y={-40} fontSize={22} fontWeight={900} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">N</text>
        </g>
      </svg>
      <div style={{ position: "absolute", top: 1400, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 40, letterSpacing: 3, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", opacity: inE(20) }}>
        ICELAND WINS. THE WORLD FOLLOWS.
      </div>
    </div>
  );
};
/** Frame foto (S10, f1507-1638): trawler Inggris Coventry City melewati
 *  kapal penjaga pantai Islandia ICGV Albert, Westfjords, 1958, Perang
 *  Cod pertama (Wikimedia Commons, "CoventryAlbertWestfj.jpg", PUBLIC
 *  DOMAIN). Foto landscape 853x446. Label jujur di layar. */
const PhotoFrame: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#0e2438", zIndex: 5 }}>
    {/* cahaya dingin dari atas (laut malam) */}
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(120,180,220,0.35), rgba(14,36,56,0) 70%)" }} />
    <div
      style={{
        position: "absolute",
        left: 90,
        top: 560,
        width: 900,
        border: "10px solid #f5f2ea",
        boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
        transform: `scale(${interpolate(local, [0, 18], [0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC })})`,
        opacity: interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}
    >
      <img src={staticFile("cod-wars-coventry-albert-1958.jpg")} alt="British trawler Coventry City passes ICGV Albert, Westfjords, 1958" style={{ width: "100%", display: "block" }} />
    </div>
    <div style={{ position: "absolute", top: 1160, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
      BRITISH TRAWLER COVENTRY CITY PASSES ICGV ALBERT
    </div>
    <div style={{ position: "absolute", top: 1240, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#e8d5a8" }}>
      WESTFJORDS, 1958
    </div>
    <div style={{ position: "absolute", top: 1330, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#9fc4e0" }}>
      Photo: Public Domain, Wikimedia Commons
    </div>
    {/* buih laut (ambient) */}
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: 200 + i * 320,
          top: 400 + i * 120 + Math.sin((local + i * 40) / 30) * 14,
          width: 7,
          height: 7,
          borderRadius: "50%",
          backgroundColor: "#9fc4e0",
          opacity: 0.5,
        }}
      />
    ))}
  </div>
);

/** Cincin zona yang membesar (S6): tiga elips konsentris muncul satu demi
 *  satu (12 mil, lalu 50, lalu 200), masing-masing scale 0.6 -> 1 dalam
 *  18 frame, stagger 18 frame. Garis putus putih/kuning/merah. */
const RingExpand: React.FC<{ local: number }> = ({ local }) => {
  const ring = (delay: number, w: number, h: number, color: string, dash: string) => {
    const t = interpolate(local - delay, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
    if (t <= 0) return null;
    return (
      <div
        style={{
          position: "absolute",
          left: 640 - (w / 2) * t,
          top: 1100 - (h / 2) * t,
          width: w * t,
          height: h * t,
          border: `6px dashed ${color}`,
          borderRadius: "50%",
          opacity: t,
          zIndex: 5,
        }}
      >
        <div style={{ position: "absolute", top: -34, left: 0, width: "100%", textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 30, color, textShadow: "3px 0 0 #241726, -3px 0 0 #241726, 0 3px 0 #241726, 0 -3px 0 #241726" }}>{dash}</div>
      </div>
    );
  };
  return (
    <>
      {ring(0, 260, 130, "#f5f2ea", "12 MILES")}
      {ring(18, 500, 250, "#f2d03b", "50 MILES")}
      {ring(36, 760, 380, "#e86a1f", "200 MILES")}
    </>
  );
};
const Scene1: React.FC<{ local: number }> = ({ local }) => {
  // Hook: kapal patroli kecil Islandia berhadapan dengan fregat besar
  // Inggris di laut malam, ikan cod besar di tengah. HIDUP: captain
  // menunjuk guard (point, angry), guard menunjuk balik (pointL,
  // stern), badan condong, tanda "!" merah berdenyut di atas kepala.
  const pulse = 1 + 0.12 * Math.sin(local * 0.25);
  // HIDUP 30 Nov: guard menaikkan emosi di tengah shot (stern -> angry,
  // snap ekspresi; mulut berubah hanya karena snap, bukan lip-sync).
  const guardExpr = local >= 100 ? "angry" : "stern";
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 330, top: 760, fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 80, color: "#ff4a3a", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", transform: `scale(${pulse})` }}>!</div>
      <div style={{ position: "absolute", left: 750, top: 760, fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 80, color: "#ff4a3a", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", transform: `scale(${pulse})` }}>!</div>
      <ContactShadow x={100} y={880} scale={1.2} />
      <BeanHead x={100} y={880} scale={1.2} kind="captain" pose="point" expr="angry" local={local} lean={-6} headTilt={-6} />
      <ContactShadow x={620} y={880} scale={1.2} />
      <BeanHead x={620} y={880} scale={1.2} kind="guard" pose="pointL" expr={guardExpr} local={local} lean={6} headTilt={6} />
      <div style={{ position: "absolute", left: 420, top: 1300, zIndex: 5 }}>
        <CodSVG width={240} />
      </div>
    </AbsoluteFill>
  );
};

const Scene2: React.FC<{ local: number }> = ({ local }) => {
  // Islandia menggambar garis: guard menunjuk garis putus di laut,
  // ikan cod berenang di dalam garis. HIDUP: guard menunjuk (point),
  // badan condong, kepala menoleh ke garis; cod berenang pelan
  // (naik-turun sinus) di dalam lingkaran garis.
  const swim = Math.sin(local * 0.12) * 10;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 560, top: 1080, width: 420, height: 260, border: "6px dashed #f5f2ea", borderRadius: "50%", zIndex: 4 }} />
      <div style={{ position: "absolute", left: 640, top: 1180 + swim, zIndex: 5 }}>
        <CodSVG width={200} />
      </div>
      <ContactShadow x={120} y={880} scale={1.25} />
      <BeanHead x={120} y={880} scale={1.25} kind="guard" pose="point" expr="stern" local={local} lean={6} headTilt={-3} />
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ local: number }> = ({ local }) => {
  // Inggris tertawa: captain tertawa lebar sambil menunjuk (bellyPointR,
  // laugh), awak trawler berjalan membawa jaring. HIDUP: captain
  // condong ke belakang (lean -5), kepala menoleh, tangan di perut.
  // HIDUP 30 Nov: sailor TIDAK lagi jalan di tempat — x bergerak maju
  // 780 -> 640 selama shot (masuk dari kanan, berjalan ke kiri menuju
  // kapten/trawler), walk cycle kaki tetap bergantian naik (12 f/langkah,
  // lift 20 px, satu menapak satu terangkat); bayangan ikut x yang sama.
  // Rentang dipilih supaya kaki selalu di dalam frame (kaki di offset
  // +188/+244 dari x; di 880 kaki keluar tepi kanan dan bukti jalan
  // tidak terbaca) DAN pelaut berhenti sebelum menabrak kapten (kapten
  // di x=360, kepala kanan ~720; kepala pelaut kiri = x+98, jadi akhir
  // 640 memberi jarak ~20 px; akhir 460 di percobaan pertama membuat
  // kedua kepala bertumpuk di f550). Tanpa goyang kiri-kanan (x hanya
  // maju satu arah), tanpa drift kamera.
  const walkX = interpolate(local, [0, 164], [780, 640], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={360} y={850} scale={1.25} />
      <BeanHead x={360} y={850} scale={1.25} kind="captain" pose="bellyPointR" expr="laugh" local={local} lean={-5} headTilt={-6} />
      <ContactShadow x={walkX} y={900} scale={1.2} />
      <BeanHead x={walkX} y={900} scale={1.2} kind="sailor" pose="walk" expr="stern" local={local} lean={6} headTilt={3} />
    </AbsoluteFill>
  );
};

const Scene4: React.FC<{ local: number }> = ({ local }) => {
  // Tujuh kapal patroli kecil (dunia 3D) melawan satu fregat besar.
  // HIDUP: guard berdiri tegas (stand, stern, lean -3), sailor cemas
  // (worried) di sisi lain; keduanya menoleh ke arah fregat.
  // HIDUP 30 Nov: sailor snap worried -> shock di local 80 (melihat
  // fregat besar); mulut berubah hanya karena snap ekspresi.
  const sailorExpr = local >= 80 ? "shock" : "worried";
  return (
    <AbsoluteFill>
      <ContactShadow x={120} y={900} scale={1.15} />
      <BeanHead x={120} y={900} scale={1.15} kind="guard" pose="stand" expr="stern" local={local} lean={-3} headTilt={6} />
      <ContactShadow x={700} y={900} scale={1.15} />
      <BeanHead x={700} y={900} scale={1.15} kind="sailor" pose="worried" expr={sailorExpr} local={local} lean={3} headTilt={-6} />
    </AbsoluteFill>
  );
};

const Scene5: React.FC<{ local: number }> = ({ local }) => {
  // Pemotong jaring: guard memegang hook (carry), jaring trawler
  // terpotong di frame 40 (dua belah jaring jatuh ke bawah), ikan cod
  // berenang bebas ke kanan. HIDUP: hook masuk ENERGETIC, jaring
  // terbelah + jatuh (ease-in), cod melesat (x +3/frame setelah cut).
  const cut = local >= 40 ? Math.min(1, (local - 40) / 20) : 0;
  const codX = 560 + (local >= 40 ? (local - 40) * 3 : 0);
  // HIDUP 30 Nov: hook berayun kecil (+-4 derajat) selagi guard memegangnya.
  const hookSwing = Math.sin(local * 0.1) * 4;
  return (
    <AbsoluteFill>
      {/* jaring: kotak garis putus, terbelah dua setelah cut */}
      <div style={{ position: "absolute", left: 620, top: 1100 + cut * 120, width: 200, height: 120, border: "5px dashed #8a8a7a", borderRadius: 12, transform: `rotate(${-6 - cut * 20}deg)`, opacity: 1 - cut * 0.4, zIndex: 4 }} />
      <div style={{ position: "absolute", left: 830, top: 1100 + cut * 160, width: 180, height: 120, border: "5px dashed #8a8a7a", borderRadius: 12, transform: `rotate(${8 + cut * 24}deg)`, opacity: 1 - cut * 0.4, zIndex: 4 }} />
      {/* hook pemotong: garis + kait, muncul di tangan guard */}
      <div style={{ position: "absolute", left: 590, top: 1180, width: 90, height: 8, backgroundColor: "#d8d8d8", border: "3px solid #241726", borderRadius: 4, transform: `rotate(${-30 + hookSwing}deg)`, zIndex: 6 }} />
      <div style={{ position: "absolute", left: 640, top: 1140, width: 50, height: 50, border: "8px solid #d8d8d8", borderTop: "none", borderLeft: "none", borderRadius: "0 0 50% 0", transform: `rotate(${-30 + hookSwing}deg)`, zIndex: 6 }} />
      <div style={{ position: "absolute", left: Math.min(codX, 900), top: 1240 + Math.sin(local * 0.15) * 8, zIndex: 5 }}>
        <CodSVG width={180} />
      </div>
      <ContactShadow x={360} y={850} scale={1.25} />
      <BeanHead x={360} y={850} scale={1.25} kind="guard" pose="carry" expr="stern" local={local} lean={5} headTilt={-4} />
    </AbsoluteFill>
  );
};

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // Eskalasi: cincin zona membesar 12 -> 50 -> 200 mil (RingExpand),
  // guard menunjuk cincin yang membesar. HIDUP: guard point, badan
  // condong ke depan, kepala menoleh mengikuti cincin terluar.
  return (
    <AbsoluteFill>
      <RingExpand local={local} />
      <ContactShadow x={120} y={700} scale={1.3} />
      <BeanHead x={120} y={700} scale={1.3} kind="guard" pose="point" expr="stern" local={local} lean={6} headTilt={-3} />
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // Tabrakan: fregat menabrak kapal patroli (dunia 3D), cipratan air
  // besar di titik tabrakan. HIDUP: guard cemas (worried, kepala
  // menunduk), captain tegas (stern); cipratan muncul di frame 20
  // lalu jatuh (ease-in).
  const splash = local >= 20 ? Math.min(1, (local - 20) / 12) : 0;
  const fall = local >= 32 ? Math.min(1, (local - 32) / 30) : 0;
  // HIDUP 30 Nov: guard snap worried -> shock saat cipratan muncul
  // (local 20); mulut berubah hanya karena snap ekspresi.
  const guardExpr = local >= 20 ? "shock" : "worried";
  return (
    <AbsoluteFill>
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 480 + i * 40,
            top: 1050 - splash * 140 * (1 - i * 0.12) + fall * 160,
            width: 26,
            height: 26,
            borderRadius: "50%",
            backgroundColor: "#eaf4ff",
            border: "3px solid #241726",
            opacity: splash * (1 - fall * 0.6),
            zIndex: 5,
          }}
        />
      ))}
      <ContactShadow x={120} y={900} scale={1.15} />
      <BeanHead x={120} y={900} scale={1.15} kind="guard" pose="worried" expr={guardExpr} local={local} lean={3} headTilt={8} />
      <ContactShadow x={700} y={900} scale={1.15} />
      <BeanHead x={700} y={900} scale={1.15} kind="captain" pose="stand" expr="stern" local={local} lean={-3} headTilt={-4} />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // Kartu truf: diplomat memegang kartu TRUMP CARD di meja perundingan
  // (dunia 3D), guard menyilangkan lengan di samping. HIDUP: kartu
  // masuk ENERGETIC (delay 10), diplomat condong (lean -3), guard
  // cross + kepala menoleh.
  // HIDUP 30 Nov: diplomat snap stern -> smile di local 70 (kartu truf
  // sudah di tangan, percaya diri); mulut berubah hanya karena snap.
  const dipExpr = local >= 70 ? "smile" : "stern";
  return (
    <AbsoluteFill>
      <TrumpCard x={520} y={560} local={local} delay={10} rotate={-4} />
      <ContactShadow x={120} y={900} scale={1.1} />
      <BeanHead x={120} y={900} scale={1.1} kind="diplomat" pose="carry" expr={dipExpr} local={local} lean={-3} headTilt={-4} />
      <ContactShadow x={700} y={900} scale={1.1} />
      <BeanHead x={700} y={900} scale={1.1} kind="guard" pose="cross" expr="stern" local={local} lean={3} headTilt={4} />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Atlantik Utara (MapOverlay di Video35, bukan di sini). */}
  </AbsoluteFill>
);

const Scene10: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Foto Coventry City + ICGV Albert 1958 (PhotoFrame di Video35). */}
  </AbsoluteFill>
);

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // Laut tenang saat senja (3D) + ikan cod melompat + teks twist reveal
  // bertahap. HIDUP: cod squash (4 f) lalu melompat (busur naik-turun
  // 60 f, ease-out lalu ease-in), cipratan kecil saat mendarat.
  const jumpT = Math.max(0, Math.min(1, (local - 10) / 60));
  const jumpY = -Math.sin(jumpT * Math.PI) * 260;
  const squash = local < 10 ? 1 + (local / 10) * 0.15 : 1;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 440, top: 1150 + jumpY, transform: `scaleY(${squash}) scaleX(${2 - squash})`, zIndex: 5 }}>
        <CodSVG width={200} rotate={-18 + jumpT * 36} />
      </div>
      <TwistText local={local} />
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => {
  // HIDUP 30 Nov: fisher snap smile -> laugh di local 25 (merayakan
  // kemenangan, cod terangkat tinggi); mulut berubah hanya karena snap.
  const fisherExpr = local >= 25 ? "laugh" : "smile";
  return (
  <AbsoluteFill>
    {/* End card: nelayan mengangkat ikan cod (callback motif cod S1) +
        judul History Rush di atas. HIDUP: cod DIANGKAT tinggi dengan
        tangan kanan (pose raise), tangan kiri di pinggang, badan
        miring, mata ^ ^ senyum lebar. Tangan kanan terangkat di kotak
        (312,80) skala 1.25: absolut (750,1250); cod di atas
        tangannya. */}
    <ContactShadow x={360} y={1150} scale={1.25} />
    <BeanHead x={360} y={1150} scale={1.25} kind="fisher" pose="raise" expr={fisherExpr} local={local} lean={-5} headTilt={-4} />
    <div style={{ position: "absolute", left: 700, top: 1160, zIndex: 7, transform: "rotate(-12deg)" }}>
      <CodSVG width={180} />
    </div>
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
 *  S4 "SEVEN BOATS" fontSize 88 supaya muat satu baris. */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number }> = {
  0: { word: "COD WARS", at: 0, dur: 190, fontSize: 100 },
  1: { word: "12 MILES", at: 0, dur: 199, fontSize: 110 },
  2: { word: "ROYAL NAVY", at: 0, dur: 164, fontSize: 96 },
  3: { word: "SEVEN BOATS", at: 0, dur: 165, fontSize: 88 },
  4: { word: "THE CUTTER", at: 0, dur: 165, fontSize: 100 },
  5: { word: "200 MILES", at: 0, dur: 208, fontSize: 110 },
  6: { word: "RAMMED", at: 0, dur: 150, fontSize: 120 },
  7: { word: "NATO", at: 0, dur: 185, fontSize: 130 },
};
export const Video35: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showPhoto = frame >= PHOTO_A && scene === 9;
  const showLabel = !showMap && !showPhoto && local < 150;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  // KAMERA LOCKED-OFF (aturan kamera bill 28 Nov): hanya 2 push-in.
  // S1 hook: cepat 1 -> 1.16 dalam 60 frame; S11 cod melompat: lambat
  // 1 -> 1.08. Easing ENERGETIC (MOTION.md).
  const zoom =
    scene === 0
      ? interpolate(local, [0, 60], [1, 1.16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC })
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
