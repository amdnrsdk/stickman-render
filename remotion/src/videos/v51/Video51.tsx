// "Video51": Battle of Athens (1946), History Rush #25.
// "WWII Veterans Came Home. Then They Had to Fight a Battle in Their Own Town."
// 12 adegan (span onset TERUKUR WhisperX di story.ts), 3 beat, 2 lokasi
// (kota Athens, Tennessee + penjara McMinn County).
// 1-2 Agu 1946: mesin Sheriff Paul Cantrell berkuasa 10 tahun (fee
// ~$300.000, DOJ selidiki 1940/1942/1944 tanpa tindakan); 3.000 veteran
// pulang, membentuk GI Non-Partisan League (Mei 1946). 1 Agu: ~200
// deputi bersenjata di TPS, kotak suara dibawa ke penjara; Tom
// Gillespie, petani kulit hitam, dipukul brass knuckles lalu ditembak
// dari belakang karena mau memilih — selamat. Malam itu 60 veteran
// mengambil 70 rifle + 2 Thompson dari National Guard Armory dan
// mengepung penjara; ~6 jam tembak-menembak; dinamit meledakkan pintu
// penjara; deputi menyerah 03:30, 2 Agu — TEWAS NOL. Knox Henry menang
// 2.175 vs 1.270 (selisih 905). 4 Jan 1947 para pemimpin GI mengakui:
// "We abolished one machine only to replace it with another."
// Fakta terverifikasi di RESEARCH-BRIEF.md. BENDERA 1946: AS 48
// bintang, JANGAN 50 bintang.
// KARAKTER: gi (seragam olive drab + overseas cap + rifle), henry
// (GI + chevron sersan), cantrell (setelan gelap + topi sheriff lebar
// + lencana bintang), deputy (seragam gelap + campaign hat + lencana),
// gillespie (petani kulit hitam + kemeja kerja + topi jerami).
// NADA: HORMAT — pemberontakan bersenjata sungguhan melawan korupsi
// pemilu, bukan perang konyol/absurd. S6 Gillespie bermartabat, tanpa
// darah/gore, tanpa kilat tembakan. GERAK: SOLEMN STEADY (MOTION.md —
// ease-out-expo, masuk 250-400 ms, overshoot 0-5%). ATURAN KEJELASAN
// GERAK (bill 1 Des 2026, MENGIKAT): setiap gerakan JELAS dan
// bermaksud. Jalan = kaki naik-turun bergantian DAN badan maju jelas.
// Snap ekspresi = mata/mulut berubah seketika dan besar. Prop = arah +
// tujuan kelihatan. LARANGAN KERAS: TIDAK ADA sin(local*...) bebas pada
// badan atau kepala; kepala hanya menoleh ke arah yang jelas; TIDAK
// ADA loop kedip idle; TIDAK ADA pointPump. KAMERA GLIDING 90% (bill
// 4 Des 2026): tiap shot kamera bergerak pelan dan halus sepanjang
// shot (smootherstep dolly-in + pan kecil bermaksud), bukan locked-off.
// S1 hook tetap punch cepat 1->1.16 dalam 10 f lalu creep pelan; S11
// twist push-in 1.02->1.08. Zoom dijaga 1.02-1.19 dan pan maks 16 px
// supaya tepi frame tetap tertutup dan kepala/prop tidak terpotong.
// ADEGAN JALAN KAKI (S4, S7): panX = 0, kamera JANGAN drift
// kiri-kanan. Motif yang diulang: KOTAK SUARA (dicuri S5 -> direbut
// S9 -> dihitung S10) + DINAMIT (S7-S8). Palet komplementer KONSISTEN:
// biru malam/baja lawan oranye hangat/kuning lentera; malam pengepungan
// dingin membiru -> pagi kemenangan lebih hangat. VISUAL: TIDAK ADA
// Parapet / pita gelap di dasar frame; foreground organik; TIDAK ADA
// kotak hitam / bidang gelap polos di frame mana pun.
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3).
// TOTAL_FRAMES = 1800. world3d.tsx v51 — file ini HANYA memakai export
// World3D-nya, tidak menulis ulang dunianya.

import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { KARAOKE } from "./karaoke";
import { World3D } from "./world3d";
import { BEAT_LABELS, MAP_A, MAP_B, SHOTS, shotAt } from "./story";

const INK = "#241726"; // plum ink, bean-head canon (v01/toon.ts)
const SKIN = "#ffe2c2";
const SKIN_SHADE = "#f0c09e";
const SKIN_DARK = "#8a5a3a"; // Tom Gillespie
const SKIN_DARK_SHADE = "#6a4226";
const MOUTH_DARK = "#5a1e28";
const BRASS = "#d8b25a"; // kancing kuningan + lencana
const RIFLE_WOOD = "#6a4a2a";
const RIFLE_STEEL = "#2a2a26";
const TROUSER = "#4a3826";
const TROUSER_DARK = "#33261a";
const BOOT = "#3a2a1a";
// Easing SOLEMN STEADY (MOTION.md): ease-out-expo, masuk 250-400 ms,
// overshoot 0-5% (bukan 15-30% seperti #24).
const ENERGETIC = Easing.out(Easing.exp);

/* ------------------------------------------------------------------ */
/* Character: BEAN-HEAD (basis v50/Video50.tsx + v01/toon.ts).         */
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

type CharKind = "gi" | "henry" | "cantrell" | "deputy" | "gillespie";
type CharPose = "stand" | "surrender" | "walk" | "point" | "pointL" | "cross" | "carry" | "raise" | "duck" | "sit";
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
  // rifle: senapan M1 tersandang di bahu. Default: tampil hanya
  // saat pose "carry". Bisa dipaksa tampil (rifle) atau disembunyikan
  // (rifle={false}) lepas dari pose — dipakai S5 ronde 3 (5 Des 2026):
  // deputi pembawa kotak TIDAK bawa senapan (larasnya melintasi wajah
  // GI di belakangnya); senapan dipindah ke deputi kiri yang berdiri.
  rifle?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  kind = "gi",
  pose = "stand",
  expr = "stern",
  local = 0,
  lean = 0,
  headTilt = 0,
  flip = false,
  rifle,
}) => {
  const uid = useId().replace(/:/g, "");
  const walking = pose === "walk";
  const stepLen = 12;
  const stepIdx = Math.floor(local / stepLen);
  const stepT = (local % stepLen) / stepLen;
  // Lift kaki per langkah: amplop naik-turun SATU langkah (bukan
  // osilasi bebas) — kaki kanan lalu kiri bergantian mengangkat.
  const liftPhase = Math.sin(stepT * Math.PI);
  const LIFT = 32;
  const leftLifting = stepIdx % 2 === 0;
  const liftL = walking && leftLifting ? LIFT * liftPhase : 0;
  const liftR = walking && !leftLifting ? LIFT * liftPhase : 0;
  // Bob berdiri = 0 (koreksi bill 27 Nov): karakter diam tidak boleh
  // bergoyang; bob hanya untuk pose jalan (walk), terikat langkah.
  const bob = pose === "walk" ? -Math.abs(Math.sin(local * 0.26)) * 12 : 0;
  const armLiftL = walking && !leftLifting ? 6 * liftPhase : 0;
  const armLiftR = walking && leftLifting ? 6 * liftPhase : 0;

  const EX = 152;
  const EX2 = 208;
  const EY = 118;
  const MX = 180;
  const MY = 152;

  const skinFill = kind === "gillespie" ? SKIN_DARK : SKIN;
  const skinShade = kind === "gillespie" ? SKIN_DARK_SHADE : SKIN_SHADE;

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
  const ARM_L: Record<string, { d: string; hand: [number, number] }> = {
    carry: { d: "M115,228 Q95,280 150,315", hand: [150, 315] },
    pointL: { d: "M115,228 Q71,198 49,166", hand: [49, 166] },
    cross: { d: "M115,228 Q150,290 215,310", hand: [215, 310] },
    duck: { d: "M115,228 Q80,280 60,320", hand: [60, 320] },
    raise: { d: "M115,228 Q82,300 102,352", hand: [102, 352] },
    surrender: { d: "M115,228 Q60,160 48,80", hand: [48, 80] },
  };
  const ARM_R: Record<string, { d: string; hand: [number, number] }> = {
    carry: { d: "M245,228 Q265,280 210,315", hand: [210, 315] },
    point: { d: "M245,228 Q289,198 311,166", hand: [311, 166] },
    cross: { d: "M245,228 Q210,290 145,310", hand: [145, 310] },
    duck: { d: "M245,228 Q280,280 300,320", hand: [300, 320] },
    raise: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
    surrender: { d: "M245,228 Q300,160 312,80", hand: [312, 80] },
  };
  const armL = ARM_L[pose] ?? { d: "M115,228 Q101,282 107,336", hand: [107, 336] as [number, number] };
  const armR = ARM_R[pose] ?? { d: "M245,228 Q259,282 253,336", hand: [253, 336] as [number, number] };
  const armLPath = armL.d;
  const armLHand = armL.hand;
  const armRPath = armR.d;
  const armRHand = armR.hand;

  // Lutut menekuk (ronde hidup): pose berdiri yang miring (lean != 0)
  // menekuk satu lutut — kaki di sisi arah miring tertekuk (paha +
  // betis dua segmen), kaki lain lurus. Tidak berlaku untuk walk/
  // duck/sit yang sudah punya logika kaki sendiri.
  const dynamicPose = pose !== "walk" && pose !== "duck" && pose !== "sit";
  const leftBent = dynamicPose && lean < 0;
  const rightBent = dynamicPose && lean > 0;
  // duck: badan turun 55 px (merunduk di balik tong).
  const duckShift = pose === "duck" ? 55 : 0;

  const bodyFill =
    kind === "gi" || kind === "henry"
      ? "#4a5a34"
      : kind === "cantrell"
        ? "#2a2a32"
        : kind === "deputy"
          ? "#3a3a44"
          : "#6a7a5a";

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

        {/* kaki: celana panjang gelap + sepatu bot (semua karakter). */}
        {pose === "sit" ? (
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
            <line x1={160} y1={378} x2={157} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
            <line x1={160} y1={378} x2={157} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
            <rect x={138} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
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
        {/* rim light (ronde hidup): garis cahaya hangat di tepi kanan
            badan — lentera dari kanan di hampir semua adegan. */}
        <path d="M240,228 C246,278 242,330 230,372" fill="none" stroke="#ffe9b0" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        {/* gi/henry: seragam olive drab + saku dada + kancing kuningan + sabuk */}
        {(kind === "gi" || kind === "henry") && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#2a3418" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#3a4a28" stroke={INK} strokeWidth={3} />
            <rect x={128} y={240} width={40} height={34} rx={4} fill="#3a4a28" stroke={INK} strokeWidth={2.5} />
            <rect x={192} y={240} width={40} height={34} rx={4} fill="#3a4a28" stroke={INK} strokeWidth={2.5} />
            {/* chevron sersan Henry di lengan kiri */}
            {kind === "henry" && (
              <g stroke={BRASS} strokeWidth={5} strokeLinecap="round" fill="none">
                <path d="M122,290 L134,278 L146,290" />
                <path d="M122,306 L134,294 L146,306" />
                <path d="M122,322 L134,310 L146,322" />
              </g>
            )}
          </>
        )}
        {/* cantrell: setelan gelap + kemeja putih + dasi + lencana bintang sheriff */}
        {kind === "cantrell" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#14141a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <path d="M172,214 L188,214 L184,300 L176,300 Z" fill="#a81e2a" stroke={INK} strokeWidth={3} />
            {/* lencana bintang sheriff di dada kiri */}
            <path d={starPath(140, 262, 14, 6)} fill={BRASS} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            <rect x={200} y={250} width={26} height={30} rx={4} fill="#1a1a1a" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* deputy: seragam gelap + lencana bintang + sabuk + kancing */}
        {kind === "deputy" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#1a1a20" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <path d={starPath(140, 262, 13, 5.5)} fill={BRASS} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            <rect x={128} y={240} width={104} height={12} rx={6} fill="#2a2a32" stroke={INK} strokeWidth={2.5} />
            <rect x={128} y={324} width={104} height={12} rx={6} fill="#2a2a32" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* gillespie: kemeja kerja + suspender + saku */}
        {kind === "gillespie" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#3a2a18" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={BRASS} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            {/* suspender */}
            <path d="M150,206 L146,352 M210,206 L214,352" stroke="#3a2a18" strokeWidth={10} strokeLinecap="round" />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <rect x={192} y={250} width={30} height={32} rx={4} fill="#5a6a4a" stroke={INK} strokeWidth={2.5} />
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

        {/* topi per kind: gi/henry overseas cap olive; cantrell topi
            sheriff lebar; deputy campaign hat; gillespie topi jerami. */}
        {(kind === "gi" || kind === "henry") && (
          <>
            {/* overseas cap (garrison cap): lipatan di tengah */}
            <path d="M100,78 C100,34 136,14 180,14 C224,14 260,34 260,78 C240,54 212,46 180,46 C148,46 120,54 100,78 Z" fill="#3a4a28" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M100,78 Q180,52 260,78 L260,88 Q180,64 100,88 Z" fill="#2a3418" stroke={INK} strokeWidth={3} />
            <path d="M180,16 L180,44" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={30} r={5} fill={BRASS} stroke={INK} strokeWidth={2} />
          </>
        )}
        {kind === "cantrell" && (
          <>
            {/* topi sheriff lebar (Stetson): mahkota tinggi + tepi lebar */}
            <ellipse cx={180} cy={74} rx={102} ry={12} fill="#c9b896" stroke={INK} strokeWidth={4} />
            <path d="M124,74 C120,28 146,8 180,8 C214,8 240,28 236,74 C222,58 200,52 180,52 C160,52 138,58 124,74 Z" fill="#d8cba8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M124,58 Q180,44 236,58" fill="none" stroke="#8a7a5a" strokeWidth={4} />
            <path d="M124,74 Q180,58 236,74" fill="none" stroke={INK} strokeWidth={3} />
          </>
        )}
        {kind === "deputy" && (
          <>
            {/* campaign hat (Montana peak): mahkota runcing 4 sisi */}
            <ellipse cx={180} cy={76} rx={96} ry={11} fill="#b89a6a" stroke={INK} strokeWidth={4} />
            <path d="M128,76 C126,34 150,12 180,12 C210,12 234,34 232,76 C218,58 200,52 180,52 C160,52 142,58 128,76 Z" fill="#c9ab7a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M180,12 L168,52 M180,12 L192,52" stroke="#8a6a3a" strokeWidth={3} />
            <path d="M128,62 Q180,48 232,62" fill="none" stroke="#8a6a3a" strokeWidth={4} />
          </>
        )}
        {kind === "gillespie" && (
          <>
            {/* topi jerami petani: tepi lebar + pita gelap */}
            <ellipse cx={180} cy={76} rx={104} ry={12} fill="#d8c98a" stroke={INK} strokeWidth={4} />
            <path d="M128,76 C126,36 150,16 180,16 C210,16 234,36 232,76 C218,60 200,54 180,54 C160,54 142,60 128,76 Z" fill="#e8d89a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M128,64 Q180,50 232,64" fill="none" stroke="#a89a5a" strokeWidth={3} />
            <rect x={128} y={58} width={104} height={10} fill="#3a2a18" stroke={INK} strokeWidth={2} />
          </>
        )}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
        {/* kumis tipis Cantrell (bentuk tetap) */}
        {kind === "cantrell" && (
          <path d="M158,158 Q180,150 202,158 Q180,166 158,158 Z" fill="#3a2a1a" stroke={INK} strokeWidth={2.5} />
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
        {/* RIFLE M1 di bahu (pose carry, atau rifle={true} eksplisit):
            laras miring di punggung, popor kayu di pinggul, laras baja
            di atas bahu kanan. rifle={false} menyembunyikannya walau
            pose carry (S5 ronde 3: laras pembawa kotak melintasi wajah
            GI — senapan dipindah ke deputi kiri). */}
        {(rifle ?? pose === "carry") && (
          <g transform="rotate(-38 180 280)">
            <rect x={172} y={120} width={16} height={150} rx={4} fill={RIFLE_WOOD} stroke={INK} strokeWidth={3} />
            <rect x={172} y={60} width={16} height={64} rx={3} fill={RIFLE_STEEL} stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={56} r={5} fill={RIFLE_STEEL} stroke={INK} strokeWidth={2} />
            <rect x={166} y={200} width={28} height={18} rx={4} fill={RIFLE_WOOD} stroke={INK} strokeWidth={3} />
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

/** Teks twist S11: tiga baris reveal bertahap (baris 2 +25,
 *  baris 3 +50 frame), SOLEMN STEADY 250 ms tiap baris. */
const TwistText: React.FC<{ local: number }> = ({ local }) => {
  const r1 = interpolate(local, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const r2 = interpolate(local, [25, 33], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  const r3 = interpolate(local, [30, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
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
      {line(r1, "THEY ABOLISHED")}
      {line(r2, "ONE MACHINE")}
      {line(r3, "ONLY TO REPLACE IT.", 54)}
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
        WWII Veterans Came Home. Then They Had to Fight a Battle in Their Own Town.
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
  // SOLEMN STEADY (MOTION.md): masuk dari bawah 20 px + scale 0.94 -> 1.02
  // -> 1 (overshoot kecil), ease-out-expo, 8 frame.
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

/** Frame peta (S2, f273-432) — DIGAMBAR ULANG DARI KODE, ronde 3
 *  (5 Des 2026). Alasan: label jalan peta CC0 aslinya berbahasa Rusia
 *  (transliterasi Kiril: КОЛЛЕДЖ-АВЕНЮ dst.) sehingga penonton AS tidak
 *  bisa membaca satu pun nama jalan; file JPG peta TIDAK lagi dipakai
 *  di video (staticFile dihapus; file JPG tetap disimpan di
 *  proyek/photo/ sebagai sumber acuan, JANGAN dihapus).
 *  Geometri blok jalan + nomor lokasi 1-10 + scale bar disalin dari
 *  peta CC0 (File:Battle_of_Athens_(1946)_location_map.svg, CC0,
 *  Wikimedia Commons, 2017, berdasarkan Tennessee Mountain Traveler,
 *  Summer 2014); semua label jalan kini Bahasa Inggris. Nomor lokasi
 *  (RESEARCH-BRIEF.md §2.2): 1 GI standout, 2 Post office, 3 Jail,
 *  4 Dixie Cafe, 5 Otto Kennedy printshop, 6 City hall, 7 Foree
 *  Clinic, 8 GI HQ (116 E. Washington), 9 County court,
 *  10 Robert Lee Hotel. Garis merah = garis tembak dari peta asli.
 *  Inset Tennessee memvisualkan "HALFWAY BETWEEN KNOXVILLE AND
 *  CHATTANOOGA" (Athens ~50 mil dari tiap kota, RESEARCH-BRIEF §3).
 *  Caption jujur dipertahankan, kini "Map based on CC0 location map"
 *  karena peta digambar ulang. Bidang kosong gelap bawah diisi:
 *  peta diperbesar + inset Tennessee + legenda lengkap 1-10. */
const MapFrame: React.FC<{ local?: number }> = ({ local = 0 }) => {
  const inE = (d: number) => interpolate(local, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  // Blok jalan peta CC0 (viewBox 0 0 1300 1120; grid: kolom 280/200/
  // 120/200/280, baris 160/200/200/120/200, celah jalan 40; margin
  // kiri-kanan 30 untuk label Hill St / Green St).
  const BLOCKS: [number, number, number, number][] = [
    // baris A (atas; blok ke-4 dipotong jalan diagonal)
    [30, 0, 120, 160], [190, 0, 120, 160], [350, 0, 200, 160],
    // baris B
    [30, 200, 280, 200], [350, 200, 200, 200], [590, 200, 120, 200], [750, 200, 200, 200], [990, 200, 280, 200],
    // baris C
    [30, 440, 280, 200], [350, 440, 200, 200], [590, 440, 120, 200], [750, 440, 200, 200], [990, 440, 280, 200],
    // baris D (lebih pendek)
    [30, 680, 280, 120], [350, 680, 200, 120], [590, 680, 120, 120], [750, 680, 200, 120], [990, 680, 280, 120],
    // baris E (bawah)
    [30, 840, 280, 200], [350, 840, 200, 200], [590, 840, 120, 200], [750, 840, 200, 200], [990, 840, 280, 200],
  ];
  // Lokasi bernomor (kotak merah muda + angka, seperti peta asli).
  const SITES: { n: string; x: number; y: number; w: number; h: number }[] = [
    { n: "2", x: 650, y: 210, w: 50, h: 50 }, // Post office
    { n: "4", x: 600, y: 450, w: 51, h: 52 }, // Dixie Cafe
    { n: "5", x: 1000, y: 451, w: 51, h: 52 }, // Otto Kennedy printshop
    { n: "6", x: 759, y: 523, w: 51, h: 52 }, // City hall
    { n: "7", x: 248, y: 579, w: 51, h: 52 }, // Foree Clinic
    { n: "8", x: 825, y: 579, w: 51, h: 52 }, // GI HQ
    { n: "10", x: 761, y: 689, w: 58, h: 101 }, // Robert Lee Hotel
  ];
  const street = { fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 30, fill: "#404040", textAnchor: "middle" } as const;
  const streetV = { fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, fill: "#404040", textAnchor: "middle" } as const;
  const siteNo = { fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, fill: "#241726", textAnchor: "middle" } as const;
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#0e2438", zIndex: 5 }}>
      {/* cahaya dingin dari atas */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 700px 500px at 540px 300px, rgba(120,180,220,0.35), rgba(14,36,56,0) 70%)" }} />
      <div style={{ position: "absolute", top: 55, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, letterSpacing: 3, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726" }}>
        ATHENS, TENNESSEE — AUGUST 1946
      </div>
      {/* peta skematik digambar dari kode */}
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
        <svg width="100%" viewBox="0 0 1300 1120" style={{ display: "block" }} role="img" aria-label="Schematic map of downtown Athens, Tennessee, August 1946, redrawn from the CC0 location map: numbered sites of the Battle of Athens">
          <defs>
            <marker id="arrRed" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#ed0000" />
            </marker>
          </defs>
          <rect x={0} y={0} width={1300} height={1120} fill="#fdfdf8" />
          {/* blok jalan */}
          {BLOCKS.map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} fill="#eaeaea" stroke="#404040" strokeWidth={2.5} />
          ))}
          {/* blok kanan-atas, dipotong jalan diagonal */}
          <polygon points="608,0 1270,0 1270,160 668,160" fill="#eaeaea" stroke="#404040" strokeWidth={2.5} />
          {/* label jalan horizontal (avenue) */}
          <text x={650} y={190} {...street}>COLLEGE AVE</text>
          <text x={650} y={430} {...street}>HORNSBY ST</text>
          <text x={650} y={670} {...street}>WASHINGTON AVE</text>
          <text x={650} y={830} {...street}>MADISON AVE</text>
          {/* label jalan vertikal */}
          <text x={15} y={520} transform="rotate(-90 15 520)" {...streetV}>HILL ST</text>
          <text x={330} y={520} transform="rotate(-90 330 520)" {...streetV}>CHURCH ST</text>
          <text x={570} y={520} transform="rotate(-90 570 520)" {...streetV}>WHITE ST</text>
          <text x={730} y={520} transform="rotate(-90 730 520)" {...streetV}>JACKSON ST</text>
          <text x={970} y={520} transform="rotate(-90 970 520)" {...streetV}>LONG ST</text>
          <text x={1285} y={520} transform="rotate(-90 1285 520)" {...streetV}>GREEN ST</text>
          {/* 3 The Jail: gedung pink bentuk salib */}
          <polygon points="470,255 510,255 510,280 535,280 535,320 510,320 510,345 470,345 470,320 445,320 445,280 470,280" fill="#ffd5d5" stroke="#404040" strokeWidth={2.5} strokeLinejoin="round" />
          <text x={490} y={313} {...siteNo}>3</text>
          {/* 1 GI standout: nomor saja (seperti peta asli) */}
          <text x={622} y={250} {...siteNo}>1</text>
          {/* garis merah: garis tembak penjara -> GI standout */}
          <line x1={575} y1={291} x2={637} y2={251} stroke="#ed0000" strokeWidth={3} markerEnd="url(#arrRed)" />
          <line x1={637} y1={264} x2={577} y2={304} stroke="#ed0000" strokeWidth={3} markerEnd="url(#arrRed)" />
          <line x1={575} y1={321} x2={637} y2={281} stroke="#ed0000" strokeWidth={3} markerEnd="url(#arrRed)" />
          <line x1={637} y1={235} x2={577} y2={275} stroke="#ed0000" strokeWidth={3} markerEnd="url(#arrRed)" />
          {/* lokasi bernomor lain (kotak pink) */}
          {SITES.map((s) => (
            <g key={s.n}>
              <rect x={s.x} y={s.y} width={s.w} height={s.h} fill="#ffd5d5" stroke="#404040" strokeWidth={2.5} />
              <text x={s.x + s.w / 2} y={s.y + s.h / 2 + (s.n === "10" ? 11 : 12)} {...siteNo} fontSize={s.n === "10" ? 30 : 34}>{s.n}</text>
            </g>
          ))}
          {/* 9 County court: gedung pink bertingkat */}
          <polygon points="605,765 605,715 630,715 630,695 670,695 670,715 695,715 695,765" fill="#ffd5d5" stroke="#404040" strokeWidth={2.5} strokeLinejoin="round" />
          <text x={650} y={752} {...siteNo}>9</text>
          {/* scale bar: 0-300 m + kaki */}
          <line x1={370} y1={1075} x2={965} y2={1075} stroke="#404040" strokeWidth={3} />
          {[370, 568, 767, 965].map((x) => (
            <line key={x} x1={x} y1={1067} x2={x} y2={1083} stroke="#404040" strokeWidth={3} />
          ))}
          <text x={370} y={1062} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={24} fill="#404040" textAnchor="middle">0</text>
          <text x={568} y={1062} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={24} fill="#404040" textAnchor="middle">100 m</text>
          <text x={767} y={1062} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={24} fill="#404040" textAnchor="middle">200 m</text>
          <text x={965} y={1062} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={24} fill="#404040" textAnchor="middle">300 m</text>
          <text x={370} y={1108} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#404040" textAnchor="middle">0</text>
          <text x={568} y={1108} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#404040" textAnchor="middle">≈330 ft</text>
          <text x={767} y={1108} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#404040" textAnchor="middle">≈660 ft</text>
          <text x={965} y={1108} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={20} fill="#404040" textAnchor="middle">≈1,000 ft</text>
        </svg>
      </div>
      {/* inset Tennessee: Athens di tengah Knoxville-Chattanooga */}
      <div
        style={{
          position: "absolute",
          left: 30,
          top: 1040,
          width: 1020,
          height: 195,
          backgroundColor: "#f5f2ea",
          border: "4px solid #241726",
          borderRadius: 14,
          boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
          opacity: inE(10),
        }}
      >
        <div style={{ marginTop: 12, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 24, letterSpacing: 1, color: "#1d4a8a" }}>
          HALFWAY BETWEEN KNOXVILLE AND CHATTANOOGA
        </div>
        <div style={{ marginTop: 4, paddingLeft: 10, paddingRight: 10 }}>
          <svg width="100%" height={130} viewBox="0 0 1000 130" style={{ display: "block" }} role="img" aria-label="Inset map of Tennessee: Athens halfway between Knoxville and Chattanooga">
            <polygon points="20,45 960,35 985,72 950,112 700,120 400,116 120,120 30,108 8,72" fill="#bcd6e8" stroke="#1d4a8a" strokeWidth={3} strokeLinejoin="round" />
            <polyline points="170,72 500,80 830,92" fill="none" stroke="#a81e2a" strokeWidth={4} />
            <circle cx={170} cy={72} r={10} fill="#1d4a8a" stroke="#ffffff" strokeWidth={2} />
            <circle cx={500} cy={80} r={12} fill="#c23a12" stroke="#ffffff" strokeWidth={2} />
            <circle cx={830} cy={92} r={10} fill="#1d4a8a" stroke="#ffffff" strokeWidth={2} />
            <text x={170} y={28} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#241726" textAnchor="middle">KNOXVILLE</text>
            <text x={500} y={28} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#c23a12" textAnchor="middle">ATHENS</text>
            <text x={830} y={28} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={20} fill="#241726" textAnchor="middle">CHATTANOOGA</text>
            <text x={335} y={66} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={17} fill="#a81e2a" textAnchor="middle">≈50 MI</text>
            <text x={665} y={76} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={17} fill="#a81e2a" textAnchor="middle">≈50 MI</text>
          </svg>
        </div>
      </div>
      {/* legenda Inggris (lengkap 1-10; kunci 1-10 dipecah dua baris
          supaya tidak terpotong tepi — ronde 3b) */}
      <div style={{ position: "absolute", top: 1255, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 2, color: "#ffffff", textShadow: "4px 0 0 #241726, -4px 0 0 #241726, 0 4px 0 #241726, 0 -4px 0 #241726", opacity: inE(20) }}>
        3 THE JAIL — 8 GI HEADQUARTERS
      </div>
      <div style={{ position: "absolute", top: 1302, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#e8d5a8", opacity: inE(40) }}>
        4 DIXIE CAFE — 9 COUNTY COURT
      </div>
      <div style={{ position: "absolute", top: 1348, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 22, letterSpacing: 1, color: "#e8d5a8", opacity: inE(60) }}>
        1 GI STANDOUT · 2 POST OFFICE · 5 PRINTSHOP · 6 CITY HALL
      </div>
      <div style={{ position: "absolute", top: 1384, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 22, letterSpacing: 1, color: "#e8d5a8", opacity: inE(75) }}>
        7 FOREE CLINIC · 10 ROBERT LEE HOTEL
      </div>
      <div style={{ position: "absolute", top: 1555, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#9fc4e0" }}>
        Map based on CC0 location map, Wikimedia Commons
      </div>
      <div style={{ position: "absolute", top: 1605, left: 0, width: 1080, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#9fc4e0" }}>
        No verified public-domain photograph of the 1946 battle exists.
      </div>
    </div>
  );
};

/** Kotak suara 2D (motif berulang S5/S9/S10/S12): peti kayu + tutup +
 *  slot + gembok + stensil VOTE. Acuan anatomy Fig 1. */
const BallotBox2D: React.FC<{ x: number; y: number; w?: number; tilt?: number }> = ({ x, y, w = 300, tilt = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.72, transform: `rotate(${tilt}deg)`, zIndex: 6 }}>
    <svg width={w} height={w * 0.72} viewBox="0 0 200 144" style={{ display: "block" }}>
      {/* tutup + slot */}
      <path d="M14,44 L186,44 L176,26 L24,26 Z" fill="#a87c4a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <rect x={80} y={30} width={40} height={7} rx={3.5} fill="#241726" />
      {/* badan peti */}
      <rect x={18} y={44} width={164} height={92} fill="#8a6238" stroke={INK} strokeWidth={4} />
      <path d="M18,74 L182,74 M18,104 L182,104" stroke="#5a3a20" strokeWidth={3} />
      <rect x={18} y={44} width={12} height={92} fill="#4a4a52" stroke={INK} strokeWidth={2.5} />
      <rect x={170} y={44} width={12} height={92} fill="#4a4a52" stroke={INK} strokeWidth={2.5} />
      {/* stensil VOTE */}
      <text x={100} y={116} fontSize={30} fontWeight={900} fill="#f5f2ea" stroke={INK} strokeWidth={1} fontFamily="Poppins, sans-serif" textAnchor="middle" letterSpacing={4}>VOTE</text>
      {/* gembok */}
      <path d="M92,56 L92,48 Q92,40 100,40 Q108,40 108,48 L108,56" fill="none" stroke="#8a8a92" strokeWidth={5} />
      <rect x={88} y={54} width={24} height={20} rx={4} fill="#d8b25a" stroke={INK} strokeWidth={3} />
      <circle cx={100} cy={62} r={3} fill="#241726" />
    </svg>
  </div>
);

/** Bundel dinamit 2D (motif S7-S8): 3 batang merah + pita + sumbu.
 *  Acuan anatomy Fig 1: 2-3 batang per bundel, tiga muatan (NYT). */
const Dynamite2D: React.FC<{ x: number; y: number; local: number; s?: number; tilt?: number }> = ({ x, y, local, s = 1, tilt = 0 }) => {
  const spark = 1 + Math.sin(local * 0.4) * 0.15;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 220 * s, height: 150 * s, transform: `rotate(${tilt}deg)`, zIndex: 6 }}>
      <svg width={220 * s} height={150 * s} viewBox="0 0 220 150" style={{ display: "block" }}>
        {/* sumbu + percikan */}
        <path d="M150,18 Q170,8 186,20" fill="none" stroke="#241726" strokeWidth={5} strokeLinecap="round" />
        <g transform={`translate(190 22) scale(${spark})`}>
          <path d="M0,-14 L4,-4 L14,-6 L7,2 L14,10 L4,8 L0,18 L-4,8 L-14,10 L-7,2 L-14,-6 L-4,-4 Z" fill="#ffd94a" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        </g>
        {/* 3 batang */}
        <rect x={20} y={30} width={26} height={104} rx={12} fill="#c23a12" stroke={INK} strokeWidth={4} />
        <rect x={50} y={24} width={26} height={110} rx={12} fill="#d84a1a" stroke={INK} strokeWidth={4} />
        <rect x={80} y={30} width={26} height={104} rx={12} fill="#a82a0e" stroke={INK} strokeWidth={4} />
        <ellipse cx={33} cy={32} rx={13} ry={6} fill="#e8d5a8" stroke={INK} strokeWidth={3} />
        <ellipse cx={63} cy={26} rx={13} ry={6} fill="#f5eeda" stroke={INK} strokeWidth={3} />
        <ellipse cx={93} cy={32} rx={13} ry={6} fill="#e8d5a8" stroke={INK} strokeWidth={3} />
        {/* pita */}
        <rect x={16} y={66} width={94} height={22} fill="#d8cba8" stroke={INK} strokeWidth={3} />
        <rect x={16} y={104} width={94} height={22} fill="#d8cba8" stroke={INK} strokeWidth={3} />
      </svg>
    </div>
  );
};

/** Kartu hasil pemilu (S10): Knox Henry 2,175 vs Cantrell 1,270. */
const TallyCard: React.FC<{ x: number; y: number; local: number; w?: number }> = ({ x, y, local, w = 760 }) => {
  const inE = (d: number) => interpolate(local, [d, d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, zIndex: 6 }}>
      <div style={{ backgroundColor: "#f5f2ea", border: `5px solid ${INK}`, borderRadius: 16, padding: "22px 28px", boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 34, letterSpacing: 3, color: INK, textAlign: "center", opacity: inE(0) }}>SHERIFF — McMINN COUNTY</div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, opacity: inE(10) }}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, color: "#1d4a8a" }}>KNOX HENRY</div>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, color: "#1d4a8a" }}>2,175</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, opacity: inE(20) }}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, color: "#a81e2a" }}>PAUL CANTRELL</div>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 44, color: "#a81e2a" }}>1,270</div>
        </div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 30, color: INK, textAlign: "center", marginTop: 14, opacity: inE(32) }}>HENRY WINS BY 905 VOTES</div>
      </div>
    </div>
  );
};

/** Tumpukan uang fee (S3): koin emas + lembaran dolar. */
const MoneyStack: React.FC<{ x: number; y: number; local: number; s?: number }> = ({ x, y, local, s = 1 }) => {
  const slide = interpolate(local, [20, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ENERGETIC });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 340 * s, height: 200 * s, zIndex: 6 }}>
      <svg width={340 * s} height={200 * s} viewBox="0 0 340 200" style={{ display: "block" }}>
        {/* lembaran dolar */}
        <g transform={`translate(${slide * 30} 0)`}>
          <rect x={60} y={110} width={180} height={70} rx={6} fill="#7a9a5a" stroke={INK} strokeWidth={4} />
          <circle cx={150} cy={145} r={22} fill="#5a7a3a" stroke={INK} strokeWidth={3} />
          <text x={150} y={154} fontSize={26} fontWeight={900} fill="#f5f2ea" fontFamily="Poppins, sans-serif" textAnchor="middle">$</text>
        </g>
        <rect x={80} y={86} width={180} height={70} rx={6} fill="#8aaa6a" stroke={INK} strokeWidth={4} />
        <circle cx={170} cy={121} r={22} fill="#6a8a4a" stroke={INK} strokeWidth={3} />
        <text x={170} y={130} fontSize={26} fontWeight={900} fill="#f5f2ea" fontFamily="Poppins, sans-serif" textAnchor="middle">$</text>
        {/* koin emas */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <ellipse cx={270 + (i % 2) * 8} cy={170 - i * 12} rx={24} ry={8} fill="#d8b25a" stroke={INK} strokeWidth={3} />
          </g>
        ))}
        <circle cx={60} cy={176} r={14} fill="#d8b25a" stroke={INK} strokeWidth={3} />
        <circle cx={88} cy={182} r={12} fill="#d8b25a" stroke={INK} strokeWidth={3} />
      </svg>
    </div>
  );
};

/** Surat suara di tangan (S6 Gillespie): kertas putih + kotak centang. */
const BallotPaper2D: React.FC<{ x: number; y: number; tilt?: number }> = ({ x, y, tilt = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 90, height: 120, transform: `rotate(${tilt}deg)`, zIndex: 7 }}>
    <svg width={90} height={120} viewBox="0 0 90 120" style={{ display: "block" }}>
      <rect x={6} y={6} width={78} height={108} rx={4} fill="#f5f2ea" stroke={INK} strokeWidth={3.5} />
      <line x1={18} y1={28} x2={72} y2={28} stroke={INK} strokeWidth={3} />
      <line x1={18} y1={44} x2={72} y2={44} stroke={INK} strokeWidth={3} />
      <line x1={18} y1={60} x2={60} y2={60} stroke={INK} strokeWidth={3} />
      <rect x={18} y={76} width={22} height={22} fill="none" stroke="#a81e2a" strokeWidth={3.5} />
      <path d="M22,88 L29,95 L40,80" fill="none" stroke="#a81e2a" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

/** Meja kantor sheriff (S3): meja kayu + laci + kaki. */
const Desk2D: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 560 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.42, zIndex: 5 }}>
    <svg width={w} height={w * 0.42} viewBox="0 0 200 84" style={{ display: "block" }}>
      <rect x={6} y={10} width={188} height={16} rx={4} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
      <rect x={14} y={26} width={60} height={50} rx={4} fill="#5a3a20" stroke={INK} strokeWidth={3.5} />
      <rect x={126} y={26} width={60} height={50} rx={4} fill="#5a3a20" stroke={INK} strokeWidth={3.5} />
      <rect x={26} y={38} width={36} height={12} rx={3} fill="#8a6238" stroke={INK} strokeWidth={2.5} />
      <rect x={26} y={56} width={36} height={12} rx={3} fill="#8a6238" stroke={INK} strokeWidth={2.5} />
      <rect x={138} y={38} width={36} height={12} rx={3} fill="#8a6238" stroke={INK} strokeWidth={2.5} />
      <rect x={138} y={56} width={36} height={12} rx={3} fill="#8a6238" stroke={INK} strokeWidth={2.5} />
      <circle cx={44} cy={44} r={3} fill={BRASS} stroke={INK} strokeWidth={1.5} />
      <circle cx={156} cy={44} r={3} fill={BRASS} stroke={INK} strokeWidth={1.5} />
    </svg>
  </div>
);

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

/** Bendera AS 1946: 48 bintang (6 baris x 8), 13 garis.
 *  48 bintang = Arizona/New Mexico negara bagian ke-47/48 (1912). */
const US48Flag2D: React.FC<{ x: number; y: number; local: number; s?: number }> = ({ x, y, local, s = 1 }) => {
  const flutter = Math.sin(local * 0.12) * 4;
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 6 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 14, height: 560 * s, backgroundColor: "#6a4a2a", border: `3px solid ${INK}`, borderRadius: 7 }} />
      <div style={{ position: "absolute", left: 14, top: 10, transform: `rotate(${flutter}deg)`, transformOrigin: "left center" }}>
        <svg width={230 * s} height={130 * s} viewBox="0 0 230 130" style={{ display: "block", border: `3px solid ${INK}` }}>
          {Array.from({ length: 13 }, (_, i) => (
            <rect key={i} x={0} y={i * 10} width={230} height={10} fill={i % 2 === 0 ? "#a81e2a" : "#f5f2ea"} />
          ))}
          <rect x={0} y={0} width={92} height={70} fill="#1d4a8a" stroke={INK} strokeWidth={2} />
          {Array.from({ length: 6 }, (_, r) =>
            Array.from({ length: 8 }, (_, c) => (
              <path key={`${r}-${c}`} d={starPath(10 + c * 10.5, 9 + r * 10.5, 4.5, 1.9)} fill="#ffffff" />
            )),
          )}
        </svg>
      </div>
    </div>
  );
};

/** Kilat ledakan dinamit (S8): bintang 8 ujung kuning-oranye + asap.
 *  Tampil di jendela [at, at+dur], lalu asap mengembang dan hilang.
 *  TIDAK ADA camera shake: ledakan ditunjukkan lewat cahaya + debris. */
const BlastFlash: React.FC<{ x: number; y: number; local: number; at: number; dur?: number }> = ({ x, y, local, at, dur = 8 }) => {
  if (local < at || local > at + dur + 24) return null;
  const flash = local <= at + dur ? 1 : 1 - (local - at - dur) / 24;
  const smoke = local > at + dur ? Math.min(1, (local - at - dur) / 12) : 0;
  return (
    <div style={{ position: "absolute", left: x - 90, top: y - 90, width: 180, height: 180, zIndex: 8, opacity: flash }}>
      <svg width={180} height={180} viewBox="0 0 180 180" style={{ display: "block" }}>
        <path d={starPath(90, 90, 82, 24)} fill="#ffd94a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d={starPath(90, 90, 48, 14)} fill="#e8641c" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <circle cx={90} cy={90} r={18} fill="#ffffff" stroke={INK} strokeWidth={2} />
      </svg>
      {smoke > 0 && (
        <div style={{ position: "absolute", left: 20, top: 30, width: 140, height: 80, background: `radial-gradient(ellipse at center, rgba(120,120,120,${0.7 * smoke}) 0%, rgba(120,120,120,0) 70%)`, borderRadius: "50%" }} />
      )}
    </div>
  );
};

const Scene1: React.FC<{ local: number }> = ({ local }) => {
  // Hook: Sheriff Cantrell BESAR di depan penjara, dua deputi di sisi.
  // Cantrell menatap kamera (stern); deputi kiri menoleh ke Cantrell
  // saat menunjuk (headTilt snap f60-72). Kotak suara di foreground
  // kanan bawah: motif yang akan dicuri. Lampu jalan menyala di dunia.
  const tilt = interpolate(local, [60, 72], [0, 6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={40} y={700} scale={1.2} />
      <BeanHead x={40} y={700} scale={1.2} kind="deputy" pose="stand" expr="stern" local={local} lean={3} headTilt={tilt} />
      <ContactShadow x={340} y={600} scale={1.45} />
      <BeanHead x={340} y={600} scale={1.45} kind="cantrell" pose="cross" expr="stern" local={local} lean={-3} headTilt={0} />
      <ContactShadow x={640} y={720} scale={1.05} />
      <BeanHead x={640} y={720} scale={1.05} kind="deputy" pose="stand" expr="stern" local={local} lean={-3} headTilt={-6} flip />
      <BallotBox2D x={700} y={1600} w={260} tilt={3} />
      <Crate2D x={110} y={1620} w={220} tilt={-3} />
    </AbsoluteFill>
  );
};

const Scene2: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta lokasi CC0 (MapFrame di Video51, bukan di sini). */}
  </AbsoluteFill>
);

const Scene3: React.FC<{ local: number }> = ({ local }) => {
  // Mesin: Cantrell DUDUK di meja kantor sheriff menghitung uang fee;
  // tumpukan uang bergeser (tangan menyapu) f20-50; Cantrell snap
  // senyum puas f55. Deputi berdiri di kanan, mengangguk (headTilt snap).
  const cantrellExpr = local >= 55 ? "smile" : "stern";
  const tilt = interpolate(local, [50, 62], [0, -4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Desk2D x={300} y={1150} w={560} />
      <MoneyStack x={380} y={980} local={local} s={1} />
      <ContactShadow x={360} y={560} scale={1.5} />
      <BeanHead x={360} y={560} scale={1.5} kind="cantrell" pose="sit" expr={cantrellExpr} local={local} lean={4} headTilt={-4} />
      <ContactShadow x={660} y={620} scale={1.25} />
      <BeanHead x={660} y={620} scale={1.25} kind="deputy" pose="stand" expr="stern" local={local} lean={-3} headTilt={tilt} flip />
    </AbsoluteFill>
  );
};

const Scene4: React.FC<{ local: number }> = ({ local }) => {
  // 3.000 veteran pulang: Knox Henry di depan, dua GI di belakang,
  // berbaris (walk, kanan-lalu-kiri, badan maju 25 px). Henry mengangkat
  // tangan menyapa di f40 (pose raise sesaat). Bendera AS 48 bintang.
  // Kamera TANPA pan lateral (adegan jalan kaki).
  const marchX = interpolate(local, [0, 144], [0, 25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const henryPose = local >= 40 && local < 90 ? "raise" : "walk";
  return (
    <AbsoluteFill>
      <US48Flag2D x={60} y={900} local={local} s={0.9} />
      <ContactShadow x={80 + marchX} y={680} scale={1.3} />
      <BeanHead x={80 + marchX} y={680} scale={1.3} kind="gi" pose="walk" expr="stern" local={local + 6} lean={3} />
      <ContactShadow x={400 + marchX} y={600} scale={1.5} />
      <BeanHead x={400 + marchX} y={600} scale={1.5} kind="henry" pose={henryPose} expr="smile" local={local} lean={-4} headTilt={-4} />
      <ContactShadow x={670 + marchX} y={690} scale={1.25} />
      <BeanHead x={670 + marchX} y={690} scale={1.25} kind="gi" pose="walk" expr="stern" local={local + 12} lean={-3} />
    </AbsoluteFill>
  );
};

const Scene5: React.FC<{ local: number }> = ({ local }) => {
  // Pemilu dicuri: barisan deputi di TPS; satu deputi MEMBAWA kotak
  // suara ke penjara (carry, bergerak kanan f30-90). Pemilih mundur
  // di belakang (headTilt + lean menjauh f40).
  // RONDE 3 (5 Des 2026): senapan deputi pembawa kotak DIHILANGKAN
  // (rifle={false}) — laras miringnya melintasi mulut/dagu GI tengah.
  // Senapan tersandang dipindah ke deputi kiri yang berdiri (rifle),
  // larasnya ke kiri atas, jauh dari wajah siapa pun (GI di kanan);
  // lean deputi kiri 5 -> 2 supaya ujung laras tidak menyenggol
  // pipinya sendiri (putaran lean menggeser ujung laras ~35 px).
  const carryX = interpolate(local, [30, 90], [380, 460], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boxX = interpolate(local, [30, 90], [470, 550], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const voterLean = interpolate(local, [40, 55], [0, -6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={120} y={600} scale={1.45} />
      <BeanHead x={120} y={600} scale={1.45} kind="deputy" pose="stand" expr="stern" local={local} lean={2} headTilt={-4} rifle />
      <ContactShadow x={620} y={620} scale={1.4} />
      <BeanHead x={620} y={620} scale={1.4} kind="deputy" pose="stand" expr="angry" local={local} lean={-5} headTilt={4} flip />
      <ContactShadow x={350} y={700} scale={1.2} />
      <BeanHead x={350} y={700} scale={1.2} kind="gi" pose="stand" expr="worried" local={local} lean={voterLean} headTilt={8} />
      <ContactShadow x={carryX} y={780} scale={1.3} />
      <BeanHead x={carryX} y={780} scale={1.3} kind="deputy" pose="carry" expr="stern" local={local} lean={3} rifle={false} />
      <BallotBox2D x={boxX} y={1100} w={240} tilt={-2} />
    </AbsoluteFill>
  );
};

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // Gillespie, BERMARTABAT: berdiri tegak di TPS, menatap lurus
  // (stern); di f50 ia MENGANGKAT surat suara tinggi-tinggi (pose
  // stand -> raise, snap) dan menahannya — keberanian, bukan luka.
  // TIDAK ada darah/gore, TIDAK ada kilat tembakan di shot ini.
  // Dua deputi di tepi frame, membelakangi/menatapnya dari samping.
  const gillespiePose = local >= 50 ? "raise" : "stand";
  return (
    <AbsoluteFill>
      <ContactShadow x={60} y={640} scale={1.35} />
      <BeanHead x={60} y={640} scale={1.35} kind="deputy" pose="stand" expr="angry" local={local} lean={4} headTilt={6} />
      <ContactShadow x={350} y={560} scale={1.55} />
      <BeanHead x={350} y={560} scale={1.55} kind="gillespie" pose={gillespiePose} expr="stern" local={local} lean={-2} headTilt={0} />
      {gillespiePose === "raise" && <BallotPaper2D x={789} y={624} tilt={-8} />}
      <ContactShadow x={700} y={760} scale={1.15} />
      <BeanHead x={700} y={760} scale={1.15} kind="deputy" pose="stand" expr="stern" local={local} lean={-4} headTilt={-6} flip />
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // Malam: kolom GI berbaris ke penjara (walk/carry, rifle di bahu,
  // kanan-lalu-kiri, badan maju 25 px, stagger 6 f). Henry di depan
  // menoleh ke penjara (headTilt snap f90). Kamera TANPA pan lateral.
  const marchX = interpolate(local, [0, 208], [0, 25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tilt = interpolate(local, [90, 102], [0, -8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ContactShadow x={80 + marchX} y={680} scale={1.3} />
      <BeanHead x={80 + marchX} y={680} scale={1.3} kind="gi" pose="carry" expr="stern" local={local + 6} lean={3} />
      <ContactShadow x={380 + marchX} y={600} scale={1.5} />
      <BeanHead x={380 + marchX} y={600} scale={1.5} kind="henry" pose="carry" expr="stern" local={local} lean={-4} headTilt={tilt} />
      <ContactShadow x={670 + marchX} y={690} scale={1.25} />
      <BeanHead x={670 + marchX} y={690} scale={1.25} kind="gi" pose="carry" expr="stern" local={local + 12} lean={-3} />
      <Crate2D x={60} y={1600} w={220} tilt={4} />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // Pengepungan: veteran merangkak (duck) menaruh bundel dinamit di
  // teras penjara; KILAT LEDAKAN f70 (BlastFlash + debris terlempar +
  // asap), TANPA camera shake. Veteran kedua menunduk menahan (duck
  // f70-90); GI ketiga menatap ledakan.
  const duck2 = local >= 70 && local < 110;
  const blastT = local >= 70 ? (local - 70) / 20 : 0;
  return (
    <AbsoluteFill>
      <ContactShadow x={120} y={640} scale={1.35} />
      <BeanHead x={120} y={640} scale={1.35} kind="gi" pose={duck2 ? "duck" : "stand"} expr="worried" local={local} lean={4} headTilt={-6} />
      <ContactShadow x={380} y={700} scale={1.5} />
      <BeanHead x={380} y={700} scale={1.5} kind="gi" pose="duck" expr="stern" local={local} lean={-3} headTilt={-4} />
      <Dynamite2D x={430} y={1150} local={local} s={1} tilt={-4} />
      <BlastFlash x={540} y={1225} local={local} at={70} />
      {/* debris terlempar dari titik ledakan */}
      {local >= 70 && [0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 540 + blastT * (80 + i * 40), top: 1225 - blastT * (120 + i * 30) + blastT * blastT * 160, width: 18, height: 12, backgroundColor: "#6a4a2a", border: `2.5px solid ${INK}`, borderRadius: 3, transform: `rotate(${blastT * (140 + i * 70)}deg)`, zIndex: 7, opacity: 1 - blastT * 0.6 }} />
      ))}
      <ContactShadow x={680} y={660} scale={1.3} />
      <BeanHead x={680} y={660} scale={1.3} kind="gi" pose="stand" expr="shock" local={local} lean={-4} headTilt={-8} flip />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = ({ local }) => {
  // 03:30: dua deputi keluar penjara tangan terangkat (surrender);
  // Henry berdiri tegak di tengah (stern -> smile f100); kotak suara
  // yang direbut diletakkan di tanah di depan (motif kembali).
  const henryExpr = local >= 100 ? "smile" : "stern";
  return (
    <AbsoluteFill>
      <ContactShadow x={200} y={620} scale={1.45} />
      <BeanHead x={200} y={620} scale={1.45} kind="deputy" pose="surrender" expr="worried" local={local} lean={5} headTilt={-4} />
      <ContactShadow x={600} y={640} scale={1.4} />
      <BeanHead x={600} y={640} scale={1.4} kind="deputy" pose="surrender" expr="worried" local={local} lean={-5} headTilt={4} flip />
      <ContactShadow x={400} y={600} scale={1.5} />
      <BeanHead x={400} y={600} scale={1.5} kind="henry" pose="stand" expr={henryExpr} local={local} lean={-3} headTilt={0} />
      <BallotBox2D x={390} y={1500} w={280} tilt={2} />
    </AbsoluteFill>
  );
};

const Scene10: React.FC<{ local: number }> = ({ local }) => {
  // Kemenangan: kartu hasil pemilu di atas (KNOX HENRY 2,175 vs
  // CANTRELL 1,270); Henry mengangkat tangan (raise f40, laugh);
  // dua GI bersorak di sisi.
  const henryExpr = local >= 40 ? "laugh" : "smile";
  const henryPose = local >= 40 ? "raise" : "stand";
  return (
    <AbsoluteFill>
      <TallyCard x={160} y={260} local={local} w={760} />
      <ContactShadow x={80} y={780} scale={1.2} />
      <BeanHead x={80} y={780} scale={1.2} kind="gi" pose="raise" expr="smile" local={local} lean={4} />
      <ContactShadow x={400} y={720} scale={1.45} />
      <BeanHead x={400} y={720} scale={1.45} kind="henry" pose={henryPose} expr={henryExpr} local={local} lean={-4} headTilt={-4} />
      <ContactShadow x={720} y={780} scale={1.2} />
      <BeanHead x={720} y={780} scale={1.2} kind="gi" pose="raise" expr="smile" local={local} lean={-4} flip />
    </AbsoluteFill>
  );
};

const Scene11: React.FC<{ local: number }> = ({ local }) => {
  // Twist 1947: TwistText 3 baris; Henry menunduk (headTilt +6, lean 4,
  // expr worried f60) — kemenangan yang pahit. Cahaya meredup ke biru.
  const tilt = interpolate(local, [60, 72], [0, 6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const henryExpr = local >= 60 ? "worried" : "stern";
  return (
    <AbsoluteFill>
      <TwistText local={local} />
      <ContactShadow x={400} y={700} scale={1.5} />
      <BeanHead x={400} y={700} scale={1.5} kind="henry" pose="stand" expr={henryExpr} local={local} lean={4} headTilt={tilt} />
      <BallotBox2D x={120} y={1560} w={260} tilt={-3} />
      <Crate2D x={760} y={1580} w={220} tilt={3} />
    </AbsoluteFill>
  );
};

const Scene12: React.FC<{ local: number }> = ({ local }) => {
  // End card: Henry bersorak (raise) + GI + kotak suara + bendera AS
  // 48 bintang + EndCard (History Rush + judul).
  const henryExpr = local >= 25 ? "laugh" : "smile";
  return (
    <AbsoluteFill>
      <US48Flag2D x={60} y={900} local={local} s={0.9} />
      <US48Flag2D x={800} y={900} local={local} s={0.9} />
      <ContactShadow x={360} y={850} scale={1.25} />
      <BeanHead x={360} y={850} scale={1.25} kind="henry" pose="raise" expr={henryExpr} local={local} lean={-5} headTilt={-4} />
      <ContactShadow x={180} y={900} scale={1.1} />
      <BeanHead x={180} y={900} scale={1.1} kind="gi" pose="raise" expr="smile" local={local} lean={4} />
      <BallotBox2D x={650} y={1240} w={320} tilt={-8} />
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
 *  kata, local awal tampil, durasi (frame). S2 peta (judul + legenda di
 *  dalam MapFrame); S6 Gillespie (tanpa kata besar, bermartabat);
 *  S10 kartu hasil pemilu (gantinya); S11 teks twist (TwistText
 *  gantinya); S12 end card. */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number; left?: number; width?: number }> = {
  0: { word: "1946", at: 0, dur: 273, fontSize: 120, left: 0, width: 780 },
  2: { word: "MACHINE", at: 0, dur: 141, fontSize: 88 },
  3: { word: "3,000", at: 0, dur: 145, fontSize: 120 },
  4: { word: "STOLEN", at: 0, dur: 158, fontSize: 110 },
  6: { word: "70 RIFLES", at: 0, dur: 209, fontSize: 80 },
  7: { word: "DYNAMITE", at: 0, dur: 138, fontSize: 88 },
  8: { word: "NOBODY DIED", at: 0, dur: 125, fontSize: 72 },
};

export const Video51: React.FC = () => {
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
  // kiri-kanan. TIDAK ADA camera shake saat ledakan S8.
  const smootherstep = (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * x * (x * (x * 6 - 15) + 10);
  };
  // CAMS[scene] = {z0, z1, x0, x1, y0, y1}: zoom + pan awal->akhir.
  // Maksud tiap gerakan:
  // S1 hook: punch ke Cantrell lalu naik pelan ke penjara + kata 1946.
  // S2 peta: dolly sangat pelan ke peta (tanpa pan).
  // S3: dolly ke Cantrell menghitung uang, pan kanan kecil ke uang.
  // S4: dolly ke veteran pulang, TANPA pan lateral (jalan kaki).
  // S5: dolly ke kotak suara yang dibawa (tanpa pan lateral).
  // S6: slow push-in ke Gillespie (tanpa pan).
  // S7: dolly ke kolom berbaris, TANPA pan lateral (jalan kaki).
  // S8: dolly ke pintu penjara + dinamit (tanpa pan, tanpa shake).
  // S9: dolly ke deputi menyerah, pan kanan kecil mengikuti kotak suara.
  // S10: dolly ke Henry + kartu hasil, pan kiri kecil.
  // S11: push-in ke Henry yang menunduk (tanpa pan).
  // S12: dolly ke Henry + bendera, naik pelan (tanpa pan lateral).
  const CAMS: { z0: number; z1: number; x0: number; x1: number; y0: number; y1: number }[] = [
    { z0: 1, z1: 1.185, x0: 0, x1: 0, y0: 0, y1: -12 },
    { z0: 1.02, z1: 1.05, x0: 0, x1: 0, y0: 0, y1: 0 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.09, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -8 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: 8, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.07, x0: 0, x1: -8, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.08, x0: 0, x1: 0, y0: 0, y1: -6 },
    { z0: 1.02, z1: 1.06, x0: 0, x1: 0, y0: 0, y1: -6 },
  ];
  const SCENE_LEN = [273, 160, 141, 145, 158, 175, 209, 138, 125, 110, 87, 79];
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
  // S2 seluruhnya peta (judul + legenda di dalam MapFrame).
  const showBeatWord = !!bw && !showMap && local >= bw.at && local < bw.at + bw.dur;

  const Current = SCENES[scene];
  const bg = scene === 1 ? "#e8d5a8" : scene === 6 || scene === 7 ? "#0e1a3a" : "#2f6fb8";
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, transformOrigin: "50% 55%" }}>
        <World3D scene={scene} local={local} />
        {!showMap && <Current local={local} />}
        {showMap && <MapFrame local={frame - MAP_A} />}
      </div>
      {showLabel && label && <DateLabel text={label} />}
      {showBeatWord && bw && <BeatWord word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} left={bw.left} width={bw.width} />}
      {phrase && <KaraokeText phrase={phrase.phrase} />}
    </AbsoluteFill>
  );
};
