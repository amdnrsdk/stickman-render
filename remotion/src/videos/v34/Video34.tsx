// "Video34": Soccer War, History Rush #20.
// "A Soccer Match Started a War."
// 12 adegan (span TERUKUR WhisperX di story.ts), 3 beat, 2 lokasi
// (stadion/perbatasan + ladang/kota). Tidak ada tokoh bernama di VO.
// 1969: tiga laga kualifikasi Piala Dunia Juni 1969, sepak bola hanya
// pemicu; akar = tanah + migrasi (300.000+ Salvador di Honduras);
// UU reformasi tanah 1962 ditegakkan 1967, tanah diambil kembali,
// keluarga diusir; El Salvador menyerang 14 Juli 1969; maju 40 km
// sehari, merebut Nueva Ocotepeque; sekitar 100 jam perang; gencatan
// senjata OAS 18 Juli; korban 2.000-3.000 jiwa (kisaran); pengungsi
// sampai 130.000. Fakta terverifikasi di RESEARCH-BRIEF.md.
// KARAKTER: fanS (fans El Salvador, jersey biru), fanH (fans Honduras,
// jersey putih), player (pemain, jersey biru + ikat kepala), farmer
// (petani, topi jerami + kemeja cokelat), official (pejabat, jas gelap
// + dasi), soldier (tentara, seragam zaitun + helm), child (anak, baju
// kuning, skala 0.8 = 64% tinggi dewasa).
// NADA: perang absurd di permukaan, serius di isinya. GERAK: PREMIUM
// penuh (MOTION.md — cubic-bezier(0.4,0,0.2,1), 350-600 ms, overshoot
// 0%); komentar "ENERGETIC" di story.ts DITIMPA oleh MOTION.md, jangan
// pakai easing bouncy/overshoot.
// KAMERA (aturan kamera bill 28 Nov): LOCKED-OFF; hanya 2 push-in
// (cepat 1->1.16 di hook S1, lambat 1->1.08 ke lapangan kosong S11);
// panX = 0, panY = 0. Motif yang diulang: BOLA SEPAK (S1, S2, S5, S11,
// S12).
// Palet komplementer KONSISTEN: hijau lapangan #2E7D4F lawan merah bata
// tanah kering #B4552D.
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3 / Peshtigo / Wojtek).
// TOTAL_FRAMES = 1800. world3d.tsx v34 SUDAH ADA — file ini HANYA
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
const FAN_BLUE = "#2a4a9a"; // jersey biru fans/pemain El Salvador
const FAN_BLUE_TRIM = "#f5f2ea"; // trim putih jersey biru
const FAN_WHITE = "#f5f2ea"; // jersey putih fans Honduras
const FAN_WHITE_TRIM = "#2a4a9a"; // trim biru jersey putih
const FARMER_BROWN = "#8a6a3a"; // kemeja cokelat petani
const FARMER_HAT = "#d8b25a"; // topi jerami petani
const OFFICIAL_GREY = "#3a3a40"; // jas gelap pejabat
const OFFICIAL_TIE = "#c23a12"; // dasi merah pejabat
const SOLDIER_GREEN = "#4a5a2a"; // seragam zaitun tentara
const SOLDIER_TRIM = "#8a8a5a"; // trim seragam tentara
const CHILD_YELLOW = "#f2a93b"; // baju kuning anak
const TROUSER = "#4a3826";
const TROUSER_DARK = "#33261a";
const BOOT = "#3a2a1a";
const SWEAT = "#9fd4ff";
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

type CharKind = "fanS" | "fanH" | "player" | "farmer" | "official" | "soldier" | "child";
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
  kind = "fanS",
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
  // HIDUP (aturan bill 30 Nov 2026): karakter berdiri tidak boleh diam
  // total, tapi badan yang berdiri diam tetap TIDAK BOLEH bergoyang
  // (bob = 0, lean statis — lihat di bawah, keduanya tidak disentuh).
  // - idleHead: kepala menoleh pelan (sinus lambat, ±2°) — hanya pose
  //   diam, bukan walk (kepala pelari sudah ikut lean/headTilt).
  // - snap: alis terangkat singkat tiap 120 frame (local 48-59) =
  //   snap ekspresi. MULUT tidak disentuh: bentuk tetap sesuai ekspresi,
  //   tidak ada animasi mulut ikut narasi.
  // - pump: lengan gestur berdenyut pelan (menunjuk / bersorak /
  //   memegang). raise/salute/holdHat dikecualikan dari pump supaya
  //   tangan tidak lepas dari bola/topi/dahi.
  const standing = !walking;
  const idleHead = standing ? Math.sin(local * 0.06 + x * 0.01) * 2 : 0;
  const snap = standing && local % 120 >= 48 && local % 120 < 60;
  const snapLift = snap ? -6 : 0;
  const pump = (speed: number, amp: number) => (standing ? Math.sin(local * speed) * amp : 0);
  const pumpL =
    pose === "pointL" || pose === "bellyPointL"
      ? pump(0.15, 5)
      : pose === "cheer"
        ? pump(0.2, 6)
        : pose === "carry" || pose === "worried"
          ? pump(0.08, 3)
          : 0;
  const pumpR =
    pose === "point" || pose === "bellyPointR"
      ? pump(0.15, 5)
      : pose === "cheer"
        ? pump(0.2, 6)
        : pose === "carry" || pose === "worried"
          ? pump(0.08, 3)
          : 0;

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
    kind === "fanS"
      ? FAN_BLUE
      : kind === "fanH"
        ? FAN_WHITE
        : kind === "player"
          ? FAN_BLUE
          : kind === "farmer"
            ? FARMER_BROWN
            : kind === "official"
              ? OFFICIAL_GREY
              : kind === "soldier"
                ? SOLDIER_GREEN
                : CHILD_YELLOW;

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
        {/* fanS: jersey biru El Salvador + garis putih + nomor 9 */}
        {kind === "fanS" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill={FAN_BLUE_TRIM} stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={FAN_BLUE_TRIM} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={FAN_BLUE_TRIM} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill={FAN_BLUE_TRIM} stroke={INK} strokeWidth={3} />
            <text x={180} y={330} fontSize={34} fontWeight={900} fill={FAN_BLUE_TRIM} textAnchor="middle" fontFamily="Poppins, sans-serif">9</text>
          </>
        )}
        {/* fanH: jersey putih Honduras + garis biru + nomor 10 */}
        {kind === "fanH" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill={FAN_WHITE_TRIM} stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={FAN_WHITE_TRIM} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={FAN_WHITE_TRIM} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill={FAN_WHITE_TRIM} stroke={INK} strokeWidth={3} />
            <text x={180} y={330} fontSize={34} fontWeight={900} fill={FAN_WHITE_TRIM} textAnchor="middle" fontFamily="Poppins, sans-serif">10</text>
          </>
        )}
        {/* player: jersey biru + pita kepala putih + nomor 7 */}
        {kind === "player" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill={FAN_BLUE_TRIM} stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={FAN_BLUE_TRIM} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={FAN_BLUE_TRIM} stroke={INK} strokeWidth={2.5} />
            <path d={`M 132 252 Q 180 282 228 252`} fill="none" stroke={FAN_BLUE_TRIM} strokeWidth={5} strokeLinecap="round" />
            <text x={180} y={330} fontSize={34} fontWeight={900} fill={FAN_BLUE_TRIM} textAnchor="middle" fontFamily="Poppins, sans-serif">7</text>
          </>
        )}
        {/* farmer: kemeja cokelat + saku + kancing kayu */}
        {kind === "farmer" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#d8b25a" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#d8b25a" stroke={INK} strokeWidth={2.5} />
            <rect x={132} y={232} width={30} height={24} rx={4} fill="#c9a86a" stroke={INK} strokeWidth={3} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* official: jas gelap + dasi merah + segel di dada */}
        {kind === "official" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#141c30" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#8a7a5a" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#8a7a5a" stroke={INK} strokeWidth={2.5} />
            <path d="M172,206 L180,224 L188,206 L186,250 L180,262 L174,250 Z" fill={OFFICIAL_TIE} stroke={INK} strokeWidth={3} />
            <circle cx={214} cy={246} r={10} fill="#c23a12" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* soldier: seragam zaitun + epaulette + sabuk + tali dada */}
        {kind === "soldier" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#2a3a1a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={SOLDIER_TRIM} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={SOLDIER_TRIM} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={SOLDIER_TRIM} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={128} cy={216} rx={16} ry={8} fill={SOLDIER_TRIM} stroke={INK} strokeWidth={3} />
            <ellipse cx={232} cy={216} rx={16} ry={8} fill={SOLDIER_TRIM} stroke={INK} strokeWidth={3} />
            <path d={`M 132 252 Q 180 282 228 252`} fill="none" stroke={SOLDIER_TRIM} strokeWidth={5} strokeLinecap="round" />
          </>
        )}
        {/* child: baju kuning + garis putih + kancing */}
        {kind === "child" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#c98a3a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#f5f2ea" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#f5f2ea" stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* kepala bean — dibungkus grup headTilt (ronde hidup): kepala
            miring/menoleh, putar di leher (180,195); topi + wajah ikut.
            idleHead (aturan 30 Nov 2026): kepala menoleh pelan ±2°
            supaya karakter berdiri tidak diam total. */}
        <g transform={`rotate(${headTilt + idleHead} 180 195)`}>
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

        {/* topi per kind: fanS syal biru di kepala (bandana); fanH
            bandana putih; player pita kepala putih; farmer topi jerami
            lebar; official rambut rapi (tanpa topi); soldier helm baja
            zaitun; child rambut gelap + poni. */}
        {kind === "fanS" && (
          <>
            <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill={FAN_BLUE} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M96,60 Q180,30 264,60 L264,70 Q180,44 96,70 Z" fill={FAN_BLUE_TRIM} stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "fanH" && (
          <>
            <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill={FAN_WHITE} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M96,60 Q180,30 264,60 L264,70 Q180,44 96,70 Z" fill={FAN_WHITE_TRIM} stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "player" && (
          <>
            <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill="#3a2a1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M98,52 Q180,28 262,52 L262,64 Q180,42 98,64 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "farmer" && (
          <>
            {/* topi jerami: brim lebar + kubah rendah, tali gelap */}
            <ellipse cx={180} cy={52} rx={108} ry={12} fill={FARMER_HAT} stroke={INK} strokeWidth={4} />
            <path d="M132,52 C132,18 154,8 180,8 C206,8 228,18 228,52 L228,56 L132,56 Z" fill={FARMER_HAT} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d="M132,44 Q180,30 228,44" fill="none" stroke="#6a4a2a" strokeWidth={4} />
          </>
        )}
        {kind === "official" && (
          <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill="#1f1b22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        )}
        {kind === "soldier" && (
          <>
            {/* helm baja zaitun: kubah + brim, tali dagu */}
            <path d="M92,58 C92,14 134,4 180,4 C226,4 268,14 268,58 L268,62 L92,62 Z" fill={SOLDIER_GREEN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <ellipse cx={180} cy={60} rx={96} ry={8} fill="#2a3a1a" stroke={INK} strokeWidth={4} />
            <line x1={180} y1={6} x2={180} y2={40} stroke={SOLDIER_TRIM} strokeWidth={3} opacity={0.6} />
          </>
        )}
        {kind === "child" && (
          <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill="#3a2a1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        )}
        {/* wajah — alis dibungkus snapLift: snap ekspresi (aturan
            30 Nov 2026), alis terangkat singkat tiap 120 frame. */}
        <g transform={`translate(0 ${snapLift})`}>{brows()}</g>
        {eyes()}
        {mouth()}
        {sweat && (
          <ellipse cx={262} cy={92} rx={7} ry={11} fill={SWEAT} stroke={INK} strokeWidth={2.5} />
        )}
        </g>
        {/* lengan digambar SETELAH kepala supaya lengan hormat (tangan di
            pelipis) terlihat di depan wajah, bukan tertutup kepala */}
        <g transform={`translate(0 ${-armLiftL + pumpL})`}>
          <path d={armLPath} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <circle cx={armLHand[0]} cy={armLHand[1]} r={6.5} fill={INK} />
        </g>
        <g transform={`translate(0 ${-armLiftR + waveY + pumpR})`}>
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


/** Kartu perintah pengusiran (S5): kertas putih + "EVICTION ORDER"
 *  besar + "LAND REFORM LAW" + segel merah. Dipegang official
 *  (pose carry). */
const DocCard: React.FC<{ x: number; y: number; local: number; delay?: number; rotate?: number }> = ({ x, y, local, delay = 0, rotate = -4 }) => {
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
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 52, letterSpacing: 2, color: "#7a1f14", lineHeight: 1.1, whiteSpace: "nowrap" }}>
        EVICTION ORDER
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: 3, color: "#241726", marginTop: 8, whiteSpace: "nowrap" }}>
        LAND REFORM LAW
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", backgroundColor: "#c23a12", border: "3px solid #241726" }} />
      </div>
    </div>
  );
};
/** Bola sepak 2D (motif berulang): dipakai S1 (di tengah dua fans),
 *  S2 (ditendang melintasi lapangan), S11 (jatuh dari tangan petani),
 *  S12 (diangkat anak). Pola pentagon hitam di atas putih, outline
 *  plum tebal. */
const SoccerBallSVG: React.FC<{ width?: number; rotate?: number }> = ({ width = 70, rotate = 0 }) => (
  <svg width={width} height={width} viewBox="0 0 70 70" style={{ transform: `rotate(${rotate}deg)`, display: "block" }}>
    <circle cx={35} cy={35} r={32} fill="#f5f2ea" stroke="#241726" strokeWidth={3.5} />
    <polygon points="35,24 45,31 41,43 29,43 25,31" fill="#241726" />
    <line x1={35} y1={24} x2={35} y2={10} stroke="#241726" strokeWidth={3} strokeLinecap="round" />
    <line x1={45} y1={31} x2={60} y2={27} stroke="#241726" strokeWidth={3} strokeLinecap="round" />
    <line x1={41} y1={43} x2={52} y2={55} stroke="#241726" strokeWidth={3} strokeLinecap="round" />
    <line x1={29} y1={43} x2={18} y2={55} stroke="#241726" strokeWidth={3} strokeLinecap="round" />
    <line x1={25} y1={31} x2={10} y2={27} stroke="#241726" strokeWidth={3} strokeLinecap="round" />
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
      {line(r1, "IT WAS NEVER REALLY")}
      {line(r2, "ABOUT SOCCER.")}
      {line(r3, "IT WAS ABOUT LAND.", 60)}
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
        A Soccer Match Started a War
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

/** Shot peta (S9, f1496-1568): Amerika Tengah, Juli 1969 — El Salvador
 *  kecil di pantai Pasifik, Honduras lebih besar di sebelahnya; panah
 *  migrasi (garis putus) dan panah serbuan 14 Juli (panah merah tebal)
 *  masuk ke Honduras; bintang = San Salvador, Tegucigalpa, dan
 *  Nueva Ocotepeque. Bentuk digambar dari nol (referensi bentuk:
 *  Wikipedia "Honduras and El Salvador map.png", CC BY-SA 4.0). */
const MapOverlay: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const t = Math.max(0, local);
  const inE = (d: number) => interpolate(t, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#1d3a5f", zIndex: 5 }}>
      <div style={{ position: "absolute", top: 60, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 58, letterSpacing: 4, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726, 0 8px 16px rgba(0,0,0,0.4)" }}>
        CENTRAL AMERICA, JULY 1969
      </div>
      <svg viewBox="20 100 800 1080" style={{ position: "absolute", top: 140, left: 0, width: 1080, height: 1460, opacity: inE(0) }}>
        {/* laut: Karibia kanan atas, Pasifik kiri bawah */}
        <rect x={0} y={0} width={1080} height={1180} fill="#3d7ab8" />
        {/* Meksiko (abu-abu, konteks) */}
        <path d="M60,170 L340,170 L380,260 L300,330 L180,300 L80,260 Z" fill="#8a8a7a" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        {/* Guatemala */}
        <path d="M180,300 L300,330 L340,420 L300,520 L200,500 L150,400 Z" fill="#c9b98a" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        {/* Honduras (oranye — negara yang diserang) */}
        <path d="M340,420 L520,400 L660,440 L700,520 L620,600 L480,590 L360,540 L340,470 Z" fill="#d8722c" stroke="#241726" strokeWidth={5} strokeLinejoin="round" />
        {/* El Salvador (biru — negara penyerang, kecil di pantai) */}
        <path d="M300,520 L360,540 L350,600 L280,600 L260,560 Z" fill="#2a4a9a" stroke="#241726" strokeWidth={5} strokeLinejoin="round" />
        {/* Nikaragua */}
        <path d="M480,590 L620,600 L700,520 L780,560 L800,700 L640,760 L520,700 Z" fill="#c9b98a" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        {/* label laut */}
        <text x={690} y={250} fontSize={26} fontWeight={800} fill="#eaf4ff" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={2}>CARIBBEAN SEA</text>
        <text x={170} y={940} fontSize={30} fontWeight={800} fill="#eaf4ff" fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={2}>PACIFIC OCEAN</text>
        {/* label negara */}
        <text x={200} y={240} fontSize={26} fontWeight={800} fill="#3a3a2a" fontFamily="Poppins, sans-serif" textAnchor="middle">MEXICO</text>
        <text x={240} y={420} fontSize={24} fontWeight={800} fill="#3a3a2a" fontFamily="Poppins, sans-serif" textAnchor="middle">GUATEMALA</text>
        <text x={520} y={500} fontSize={30} fontWeight={900} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">HONDURAS</text>
        <text x={310} y={655} fontSize={22} fontWeight={800} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">EL SALVADOR</text>
        <text x={640} y={680} fontSize={24} fontWeight={800} fill="#3a3a2a" fontFamily="Poppins, sans-serif" textAnchor="middle">NICARAGUA</text>
        {/* panah migrasi: Salvador -> Honduras (garis putus kuning) */}
        <line x1={330} y1={580} x2={470} y2={530} stroke="#f2d03b" strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" opacity={inE(14)} />
        <text x={380} y={628} fontSize={22} fontWeight={800} fill="#f2d03b" fontFamily="Poppins, sans-serif">300,000 MIGRANTS</text>
        {/* panah serbuan 14 Juli: Salvador -> pedalaman Honduras */}
        <line x1={360} y1={560} x2={430} y2={510} stroke="#c23a12" strokeWidth={9} strokeLinecap="round" opacity={inE(28)} />
        <polygon points="430,510 404,500 410,528" fill="#c23a12" opacity={inE(28)} />
        {/* bintang kota */}
        <g opacity={inE(40)}>
          <circle cx={320} cy={565} r={10} fill="#ffffff" stroke="#241726" strokeWidth={3} />
          <text x={320} y={600} fontSize={20} fontWeight={800} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">SAN SALVADOR</text>
          <circle cx={580} cy={530} r={10} fill="#ffffff" stroke="#241726" strokeWidth={3} />
          <text x={580} y={562} fontSize={20} fontWeight={800} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">TEGUCIGALPA</text>
          <circle cx={400} cy={480} r={9} fill="#f2d03b" stroke="#241726" strokeWidth={3} />
          <text x={400} y={440} fontSize={20} fontWeight={800} fill="#f2d03b" fontFamily="Poppins, sans-serif" textAnchor="middle">NUEVA OCOTEPEQUE</text>
        </g>
        {/* ombak di laut bawah (tekstur, bukan bidang kosong) */}
        <g stroke="#8fb9de" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.55}>
          <path d="M360,1010 q22,-14 44,0 q22,14 44,0" />
          <path d="M480,1030 q22,-14 44,0 q22,14 44,0" />
          <path d="M300,1040 q22,-14 44,0 q22,14 44,0" />
        </g>
        {/* kompas */}
        <g transform="translate(760 940)">
          <circle r={34} fill="#f5f2ea" stroke="#241726" strokeWidth={3} />
          <polygon points="0,-24 8,10 0,4 -8,10" fill="#c23a12" />
          <text y={-40} fontSize={22} fontWeight={900} fill="#ffffff" fontFamily="Poppins, sans-serif" textAnchor="middle">N</text>
        </g>
      </svg>
      <div style={{ position: "absolute", bottom: 120, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 40, letterSpacing: 3, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", opacity: inE(50) }}>
        TWO COUNTRIES. ONE BORDER. ONE SOCCER MATCH.
      </div>
    </div>
  );
};
/** Frame dokumen (S10, f1569-1665): pesan tercetak Presiden Fidel
 *  Sanchez Hernandez, 18 Juli 1969 (Wikimedia Commons, "Mensaje FSH.JPG",
 *  CC BY-SA 3.0, fotografer Efegé 2010). BUKAN domain publik murni:
 *  tidak ada foto perang ini yang berlisensi bebas, jadi label lisensi
 *  ditulis jujur di layar. Foto portrait 1894x2723. */
const PhotoFrame: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#2a1f16", zIndex: 5 }}>
    {/* cahaya hangat dari atas */}
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(242,201,90,0.35), rgba(42,31,22,0) 70%)" }} />
    <div
      style={{
        position: "absolute",
        left: 190,
        top: 330,
        width: 700,
        border: "10px solid #f5f2ea",
        boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
        transform: `scale(${interpolate(local, [0, 18], [0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM })})`,
        opacity: interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}
    >
      <img src={staticFile("soccer-war-mensaje-1969.jpg")} alt="President's message, July 18, 1969" style={{ width: "100%", display: "block" }} />
    </div>
    <div style={{ position: "absolute", top: 1360, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 40, letterSpacing: 3, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
      PRESIDENT'S MESSAGE, JULY 18, 1969
    </div>
    <div style={{ position: "absolute", top: 1510, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#e8d5a8" }}>
      Document: Wikimedia Commons, CC BY-SA 3.0
    </div>
    {/* debu melayang (ambient) */}
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: 200 + i * 320,
          top: 500 + i * 260 + Math.sin((local + i * 40) / 30) * 14,
          width: 7,
          height: 7,
          borderRadius: "50%",
          backgroundColor: "#f2d03b",
          opacity: 0.5,
        }}
      />
    ))}
  </div>
);
/** Bola yang DITENDANG melintasi lapangan (S2): bola bergerak
 *  kiri-kanan di garis rumput (y ~1350), berputar, 120 frame, ease
 *  linear (tendangan keras), pantul kecil tiap 30 frame. */
const BallRoll: React.FC<{ local: number }> = ({ local }) => {
  const t = interpolate(local, [0, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const x = interpolate(t, [0, 1], [150, 830]);
  const bounce = Math.abs(Math.sin(t * Math.PI * 4)) * 26 * (1 - t * 0.4);
  const rot = t * 540;
  return (
    <div style={{ position: "absolute", left: x, top: 1350 - bounce, zIndex: 5 }}>
      <SoccerBallSVG width={76} rotate={rot} />
    </div>
  );
};
const Scene1: React.FC<{ local: number }> = ({ local }) => {
  // Hook: dua fans berhadapan di stadion malam, bola di tengah. HIDUP:
  // kedua fans menunjuk satu sama lain (point / pointL), badan
  // condong (lean +-6), kepala menoleh, tanda "!" merah berdenyut di
  // atas kepala mereka; bola di tengah lapangan.
  const pulse = 1 + 0.12 * Math.sin(local * 0.25);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 330, top: 760, fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 80, color: "#ff4a3a", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", transform: `scale(${pulse})` }}>!</div>
      <div style={{ position: "absolute", left: 750, top: 760, fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 80, color: "#ff4a3a", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", transform: `scale(${pulse})` }}>!</div>
      <ContactShadow x={100} y={880} scale={1.2} />
      <BeanHead x={100} y={880} scale={1.2} kind="fanS" pose="point" expr="angry" local={local} lean={-6} headTilt={-6} />
      <ContactShadow x={620} y={880} scale={1.2} />
      <BeanHead x={620} y={880} scale={1.2} kind="fanH" pose="pointL" expr="angry" local={local} lean={6} headTilt={6} />
      <div style={{ position: "absolute", left: 490, top: 1320, zIndex: 5 }}>
        <SoccerBallSVG width={84} />
      </div>
    </AbsoluteFill>
  );
};

const Scene2: React.FC<{ local: number }> = ({ local }) => {
  // Pertandingan: dua pemain berlari mengejar bola yang ditendang
  // melintasi lapangan (BallRoll). HIDUP: jalan condong ke depan
  // (lean 6), lengan berayun, bola memantul tiap 30 frame.
  // Aturan 30 Nov 2026: badan HARUS maju ke depan saat berjalan —
  // pemain biru mengejar ke kanan 0.5 px/frame (cap 90 px), pemain
  // putih bergerak ke KIRI 0.25 px/frame (cap 30 px) memotong jalur
  // bola — keduanya maju, bukan jalan di tempat. Pemain putih TIDAK
  // boleh maju ke kanan: lean +6 menggeser kepalanya ~+41 px ke
  // kanan sehingga di x=730 kepalanya terpotong tepi frame (dicek
  // piksel kulit di x=1079 pada still_380); dengan lean -4 (condong
  // ke arah larinya) + gerak kiri, kepalanya aman di dalam frame.
  // Bayangan ikut x yang sama. Kamera tetap locked-off, tidak ada
  // geser wrapper.
  const advL = Math.min(local, 180) * 0.5;
  const advR = Math.min(local, 120) * 0.25;
  return (
    <AbsoluteFill>
      <ContactShadow x={120 + advL} y={880} scale={1.25} />
      <BeanHead x={120 + advL} y={880} scale={1.25} kind="player" pose="walk" expr="stern" local={local} lean={6} headTilt={-3} />
      <ContactShadow x={700 - advR} y={880} scale={1.2} />
      <BeanHead x={700 - advR} y={880} scale={1.2} kind="fanH" pose="walk" expr="stern" local={local} lean={-4} headTilt={-3} />
      <BallRoll local={local} />
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ local: number }> = ({ local }) => {
  // Petani memegang segenggam tanah; api kecil (percikan) menyala di
  // sampingnya. HIDUP: pose carry (tangan ke depan memegang tanah),
  // badan condong (lean -4), kepala menoleh ke api, api berdenyut.
  const flick = 1 + 0.15 * Math.sin(local * 0.5);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 830, top: 940, width: 64, height: 96, borderRadius: "50% 50% 50% 50% / 62% 62% 38% 38%", background: "radial-gradient(circle at 50% 75%, #f2d03b 0%, #f28c1a 45%, #c23a12 100%)", transform: `scaleY(${flick})`, opacity: 0.95, zIndex: 5 }} />
      <div style={{ position: "absolute", left: 730, top: 1000, width: 76, height: 46, borderRadius: "50%", background: "#6a4a2a", border: "4px solid #241726", zIndex: 6 }} />
      <ContactShadow x={360} y={700} scale={1.3} />
      <BeanHead x={360} y={700} scale={1.3} kind="farmer" pose="carry" expr="worried" local={local} lean={-4} headTilt={6} />
    </AbsoluteFill>
  );
};

const Scene4: React.FC<{ local: number }> = ({ local }) => {
  // Ladang sesak: dua petani + satu anak di antara petak-petak kecil.
  // HIDUP: petani kiri berdiri cemas, petani tengah memegang tanah
  // (carry), anak menunduk sedih; semua condong, kepala menoleh.
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={900} scale={1.1} />
      <BeanHead x={60} y={900} scale={1.1} kind="farmer" pose="stand" expr="worried" local={local} lean={-3} headTilt={6} />
      <div style={{ position: "absolute", left: 750, top: 1140, width: 70, height: 42, borderRadius: "50%", background: "#6a4a2a", border: "4px solid #241726", zIndex: 6 }} />
      <ContactShadow x={400} y={850} scale={1.25} />
      <BeanHead x={400} y={850} scale={1.25} kind="farmer" pose="carry" expr="worried" local={local} lean={3} headTilt={-4} />
      <ContactShadow x={770} y={1010} scale={0.8} />
      <BeanHead x={770} y={1010} scale={0.8} kind="child" pose="stand" expr="sad" local={local} lean={-4} headTilt={10} />
    </AbsoluteFill>
  );
};

const Scene5: React.FC<{ local: number }> = ({ local }) => {
  // Pengusiran: pejabat menunjuk keluarga yang berjalan pergi dengan
  // kartu perintah pengusiran di tangan. HIDUP: keluarga berjalan
  // maju pelan (x +0.4/frame, kaki kanan-lalu-kiri), pejabat menunjuk
  // (pointL) dengan ekspresi tegas, kartu masuk PREMIUM.
  const wx = 0.4 * local;
  return (
    <AbsoluteFill>
      <DocCard x={520} y={560} local={local} delay={10} rotate={-4} />
      <ContactShadow x={60 + wx} y={900} scale={1.1} />
      <BeanHead x={60 + wx} y={900} scale={1.1} kind="farmer" pose="walk" expr="sad" local={local} lean={5} headTilt={8} />
      <ContactShadow x={280 + wx} y={1010} scale={0.8} />
      <BeanHead x={280 + wx} y={1010} scale={0.8} kind="child" pose="walk" expr="sad" local={local} lean={5} headTilt={8} />
      <ContactShadow x={640} y={850} scale={1.25} />
      <BeanHead x={640} y={850} scale={1.25} kind="official" pose="pointL" expr="stern" local={local} lean={-3} headTilt={-4} />
    </AbsoluteFill>
  );
};

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // Serbuan: dua tentara berbaris melintasi landasan (pesawat menukik
  // di dunia 3D). HIDUP: jalan condong ke depan (lean 6), debu di
  // kaki yang berbaris, maju 0.5 px/frame.
  const dust = 0.22 + 0.14 * Math.sin(local * 0.35);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 140 + local * 0.5, top: 1420, width: 60, height: 16, background: "radial-gradient(ellipse at center, rgba(120,100,70,0.55) 0%, rgba(120,100,70,0) 70%)", borderRadius: "50%", opacity: dust }} />
      <div style={{ position: "absolute", left: 640 + local * 0.5, top: 1420, width: 60, height: 16, background: "radial-gradient(ellipse at center, rgba(120,100,70,0.55) 0%, rgba(120,100,70,0) 70%)", borderRadius: "50%", opacity: 0.22 + 0.14 * Math.sin(local * 0.35 + 2) }} />
      <ContactShadow x={100 + local * 0.5} y={900} scale={1.15} />
      <BeanHead x={100 + local * 0.5} y={900} scale={1.15} kind="soldier" pose="walk" expr="stern" local={local} lean={6} headTilt={-3} />
      <ContactShadow x={600 + local * 0.5} y={900} scale={1.15} />
      <BeanHead x={600 + local * 0.5} y={900} scale={1.15} kind="soldier" pose="walk" expr="stern" local={local} lean={6} headTilt={-3} />
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // Kota direbut: tentara bersorak di depan balai kota (bendera
  // Honduras di dunia 3D). HIDUP: cheer kedua tangan ke atas +
  // ekspresi laugh, tentara kedua memberi hormat.
  return (
    <AbsoluteFill>
      <ContactShadow x={360} y={850} scale={1.25} />
      <BeanHead x={360} y={850} scale={1.25} kind="soldier" pose="cheer" expr="laugh" local={local} lean={-4} headTilt={-6} />
      <ContactShadow x={700} y={900} scale={1.1} />
      <BeanHead x={700} y={900} scale={1.1} kind="soldier" pose="salute" expr="stern" local={local} lean={3} headTilt={4} />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // 100 jam: dua pejabat di meja OAS (menara jam di dunia 3D).
  // HIDUP: pejabat kiri cemas (worried, kepala menunduk), pejabat
  // kanan melambai (wave, senyum) — gencatan senjata disepakati.
  return (
    <AbsoluteFill>
      <ContactShadow x={120} y={900} scale={1.1} />
      <BeanHead x={120} y={900} scale={1.1} kind="official" pose="worried" expr="worried" local={local} lean={3} headTilt={8} />
      <ContactShadow x={700} y={900} scale={1.1} />
      <BeanHead x={700} y={900} scale={1.1} kind="official" pose="wave" expr="smile" local={local} lean={-3} headTilt={-4} />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Amerika Tengah (MapOverlay di Video34, bukan di sini). */}
  </AbsoluteFill>
);

const Scene10: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Dokumen pesan presiden 18 Juli 1969 (PhotoFrame di Video34). */}
  </AbsoluteFill>
);

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // Lapangan kosong senja (3D, motif berulang) + teks twist reveal
  // bertahap. Petani sedih sendirian. HIDUP: bahu turun (lean 4) +
  // kepala menunduk (headTilt 12) + tangan kanan memegang topi; bola
  // terlepas dari tangan kiri dan jatuh ke tanah (ease-in).
  const drop = interpolate(local, [0, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 470, top: 1215 + 190 * drop, transform: `rotate(${-10 + 30 * drop}deg)`, opacity: 1 }}>
        <SoccerBallSVG width={64} />
      </div>
      <ContactShadow x={360} y={815} scale={1.25} />
      <BeanHead x={360} y={815} scale={1.25} kind="farmer" pose="holdHat" expr="sad" local={local} lean={4} headTilt={12} />
      <TwistText local={local} />
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* End card: pemain mengangkat bola (callback motif bola S1) +
        judul History Rush di atas. HIDUP: bola DIANGKAT tinggi dengan
        tangan kanan (pose raise), tangan kiri di pinggang, badan
        miring, mata ^ ^ senyum lebar. Tangan kanan terangkat di kotak
        (312,80) skala 1.25: absolut (750,1250); bola di atas
        tangannya. */}
    <ContactShadow x={360} y={1150} scale={1.25} />
    <BeanHead x={360} y={1150} scale={1.25} kind="player" pose="raise" expr="smile" local={local} lean={-5} headTilt={-4} />
    <div style={{ position: "absolute", left: 700, top: 1160, zIndex: 7, transform: "rotate(-12deg)" }}>
      <SoccerBallSVG width={96} />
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
 *  (bola ditendang gantinya); S9 peta (caption peta gantinya); S10
 *  dokumen (label foto gantinya); S11 teks twist (TwistText
 *  gantinya); S12 end card.
 *  S6 "JULY 14, 1969" fontSize 64 supaya muat satu baris. */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number }> = {
  0: { word: "SOCCER WAR", at: 0, dur: 114, fontSize: 100 },
  2: { word: "LAND", at: 0, dur: 132, fontSize: 120 },
  3: { word: "300,000", at: 0, dur: 199, fontSize: 96 },
  4: { word: "EXPELLED", at: 0, dur: 209, fontSize: 96 },
  5: { word: "JULY 14, 1969", at: 0, dur: 188, fontSize: 64, top: 300 },
  6: { word: "40 KILOMETRES", at: 0, dur: 177, fontSize: 72 },
  7: { word: "100 HOURS", at: 0, dur: 198, fontSize: 96 },
};
export const Video34: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showPhoto = frame >= PHOTO_A && scene === 9;
  const showLabel = !showMap && !showPhoto && local < 150;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  // KAMERA LOCKED-OFF (aturan kamera bill 28 Nov): hanya 2 push-in.
  // S1 hook: cepat 1 -> 1.16 dalam 60 frame; S11 lapangan kosong: lambat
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
