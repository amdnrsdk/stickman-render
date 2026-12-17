// "Video26": Anglo-Zanzibar War, History Rush #17.
// "The Shortest War in History Lasted 38 Minutes"
// 9 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7 peta,
// S8 L8, S9 L9+L10 foto), 3 beat: L1-L3 (hook + penobatan + ultimatum),
// L4-L6 (penolakan + bombardir + runtuh), L7-L10 (500 lawan 1 +
// takhta baru + twist). 2 lokasi: pelabuhan + istana Zanzibar Town +
// peta pulau Zanzibar. 5 tokoh: Khalid, Hamud, perwira Inggris,
// penjaga Zanzibar (fez merah + tombak), pelaut Inggris.
// BATAS KEJUJURAN: semua fakta dari RESEARCH.md; tidak ada adegan/
// dialog/quote karangan. NADA: kagum dan ringan (perang absurd), tapi
// korban 500 dinyatakan datar dan hormat, bukan lelucon. Kepribadian
// gerak ENERGETIC + momen PREMIUM di L7 (Tahap 7): ease-out entrance,
// ease-in exit, ambient sine (ombak, kibar bendera, denyut jam).
// TIDAK ADA karakter duduk di video ini (aturan duduk TIDAK BERLAKU).
// TIDAK ADA anak di video ini (aturan anak TIDAK BERLAKU).
// TIDAK ADA karakter host/time-traveler.
// KAMERA (aturan kamera bill 28 Nov): LOCKED-OFF; hanya 2 push-in
// (cepat 1->1.18 di hook S1, lambat 1->1.08 ke meriam S5);
// panX = 0, panY = 0.
// GAYA @tauugaksih (aturan bill 28 Nov, berlaku semua video selanjutnya):
// palet komplementer KONSISTEN laut turquoise #1F8A8C lawan api coral
// #E4572E; SATU kata kunci BESAR per beat (38 MINUTES, CROWNED,
// ONE HOUR, REFUSED, FIRE, TWO MINUTES, 500 TO 1, NEW SULTAN,
// 38 MINUTES, SHORTEST WAR) di tengah frame di samping karaoke;
// kedalaman tiga lapis dengan foreground framing (palem, batu, karung
// pasir); motif yang diulang: JAM (09:00 di S1, 09:02 di S6, 09:40 di
// S7, kembali ke 09:00 di S9) + BENDERA MERAH (naik S2, menantang S4,
// turun S7); ekspresi SNAP (mata "> <" marah, "^ ^" tertawa,
// mulut "O" kaget); S9 suasana menghangat ke emas matahari terbenam
// (payoff twist).
// TIMING: karaoke.ts + captions.ts TERUKUR WhisperX Tahap 9.
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3 / Peshtigo / Wojtek).
// TOTAL_FRAMES = 1800.
import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { KARAOKE } from "./karaoke";
import { World3D } from "./world3d";
import { MAP_A, MAP_B, PHOTO_A } from "./story";

const INK = "#241726"; // plum ink, bean-head canon (v01/toon.ts)
const SKIN_DARK = "#8a5a3a"; // kulit Khalid, Hamud, penjaga Zanzibar
const SKIN_DARK_SHADE = "#6a4228";
const SKIN = "#ffe2c2"; // kulit perwira + pelaut Inggris
const SKIN_SHADE = "#f0c09e";
const MOUTH_DARK = "#5a1e28";
const SHAMMA = "#f5f2ea"; // jubah putih Zanzibar
const SHAMMA_SHADE = "#e8e2d0";
const GOLD = "#f2c94a"; // kopiah + trim Khalid/Hamud + lencana perwira
const GREEN_DEEP = "#1e5a3a"; // hijau dalam (dipakai selempang penjaga)
const SEA_TURQ = "#1f8a8c"; // laut turquoise (pasangan komplementer)
const CORAL = "#e4572e"; // api coral (pasangan komplementer)
const NAVY = "#2e3a4a"; // seragam perwira + pelaut Inggris
const NAVY_DARK = "#1e2a3a";
const FEZ = "#c23a12"; // fez merah penjaga Zanzibar
const KHAKI = "#8a8a6a"; // seragam penjaga Zanzibar
const KHAKI_DARK = "#6a6a52";
const TROUSER_DARK = "#2a3010";
const BOOT = "#3a2a1a";
const SWEAT = "#9fd4ff";

/* ------------------------------------------------------------------ */
/* Character: BEAN-HEAD (basis v24/Video24.tsx + v01/toon.ts).          */
/* Kotak natural 360 x 520 (kaki menapak y=500). Kepala bean 200x192   */
/* = 38% tinggi total. Badan ramping 130x190.                           */
/* Gerakan (aturan bill 27 Nov): kaki jalan KANAN lalu KIRI bergantian */
/* MENGANGKAT KE ATAS (vertikal, sinus 12 f/langkah, lift 20 px);      */
/* badan maju ke depan lewat y/scale di Scene (bukan di komponen);     */
/* bob berdiri = 0 (karakter diam benar-benar diam); bob jalan hanya   */
/* untuk pose "walk". Lengan berlawanan dengan kaki (6 px).            */
/* MULUT: bentuk tetap sesuai ekspresi, TIDAK PERNAH bergerak mengikuti */
/* narasi (aturan mulut bill 28 Nov). TIDAK ADA prop speaking.         */
/* Topi: kopiah putih + pita emas Khalid vs sorban putih Hamud vs     */
/* topi berpuncak navy perwira vs fez merah penjaga vs topi pelaut     */
/* putih. Jenggot: goatee lancip putih Hamud, goatee pendek hitam      */
/* Khalid (bentuk gumpalan bundar kebaca seperti mulut senyum — jangan */
/* dipakai).                                                           */
/* ------------------------------------------------------------------ */

type CharKind = "khalid" | "hamud" | "officer" | "guard" | "sailor";
type CharPose = "stand" | "point" | "pointL" | "walk" | "worried" | "salute" | "wave" | "stop" | "scope" | "spear" | "rifle";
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
}> = ({
  x,
  y,
  scale = 1,
  kind = "guard",
  pose = "stand",
  expr = "smile",
  local = 0,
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
  const blink = local % 90 < 4;
  // Lambaian tangan (pose wave): naik-turun pelan, bukan putaran.
  const waveY = pose === "wave" ? Math.sin(local * 0.25) * 8 : 0;

  const EX = 152;
  const EX2 = 208;
  const EY = 118;
  const MX = 180;
  const MY = 152;

  const darkSkin = kind === "khalid" || kind === "hamud" || kind === "guard";
  const skinFill = darkSkin ? SKIN_DARK : SKIN;
  const skinShade = darkSkin ? SKIN_DARK_SHADE : SKIN_SHADE;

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

  // Lengan: kiri menggantung / mengayun, atau menunjuk ke kiri (pose
  // "pointL"); kanan menggantung, menunjuk, memberi hormat (ke pelipis),
  // melambai, khawatir, menolak (pose "stop"), memegang teropong
  // (pose "scope": kedua tangan naik ke mata), memegang tombak
  // (pose "spear": tangan kanan naik memegang tombak) atau senapan
  // (pose "rifle": tangan kanan memegang senapan vertikal).
  const armLPath =
    pose === "pointL"
      ? "M115,228 Q71,198 49,166"
      : pose === "scope"
        ? "M115,228 Q92,182 118,138"
        : pose === "worried"
          ? "M115,228 Q89,276 85,322"
          : "M115,228 Q101,282 107,336";
  const armLHand: [number, number] = pose === "pointL" ? [49, 166] : pose === "scope" ? [118, 138] : pose === "worried" ? [85, 322] : [107, 336];
  const armRPath =
    pose === "point"
      ? "M245,228 Q289,198 311,166"
      : pose === "salute"
        ? "M245,228 Q305,175 292,108"
        : pose === "wave"
          ? "M245,228 Q292,190 306,140"
          : pose === "stop"
            ? "M245,228 Q296,176 304,120"
            : pose === "scope"
              ? "M245,228 Q268,182 242,138"
              : pose === "spear"
                ? "M245,228 Q292,190 306,150"
                : pose === "rifle"
                  ? "M245,228 Q282,240 288,280"
                  : pose === "worried"
                    ? "M245,228 Q271,276 275,322"
                    : "M245,228 Q259,282 253,336";
  const armRHand: [number, number] =
    pose === "point" ? [311, 166] : pose === "salute" ? [292, 108] : pose === "wave" ? [306, 140] : pose === "stop" ? [304, 120] : pose === "scope" ? [242, 138] : pose === "spear" ? [306, 150] : pose === "rifle" ? [288, 280] : pose === "worried" ? [275, 322] : [253, 336];

  // Badan: jubah putih (Khalid/Hamud) vs navy (perwira/pelaut) vs
  // khaki (penjaga). Khalid: trim emas; Hamud: trim emas; perwira:
  // kerah emas + papan bahu; penjaga: selempang merah.
  const bodyFill = kind === "khalid" || kind === "hamud" ? SHAMMA : kind === "guard" ? KHAKI : NAVY;
  const beltFill = kind === "khalid" || kind === "hamud" ? GOLD : kind === "officer" ? GOLD : darkSkin ? "#8a6a42" : NAVY_DARK;
  const trouserFill = kind === "khalid" || kind === "hamud" ? SHAMMA_SHADE : kind === "guard" ? KHAKI_DARK : NAVY_DARK;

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
      <svg width={360} height={520} viewBox="0 0 360 520">
        <defs>
          <clipPath id={`head-${uid}`}>
            <path d="M180,6 C235,6 278,48 278,100 C278,150 250,192 180,200 C110,192 82,150 82,100 C82,48 125,6 180,6 Z" />
          </clipPath>
          <clipPath id={`body-${uid}`}>
            <path d="M180,198 C220,198 245,228 245,286 C245,340 220,388 180,388 C140,388 115,340 115,286 C115,228 140,198 180,198 Z" />
          </clipPath>
        </defs>

        {/* kaki: celana + sepatu bot (semua karakter) */}
        <g transform={`translate(0 ${-liftL})`}>
          <line x1={160} y1={378} x2={157} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
          <line x1={160} y1={378} x2={157} y2={490} stroke={trouserFill} strokeWidth={10} strokeLinecap="round" />
          <rect x={138} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
        </g>
        <g transform={`translate(0 ${-liftR})`}>
          <line x1={200} y1={378} x2={203} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
          <line x1={200} y1={378} x2={203} y2={490} stroke={trouserFill} strokeWidth={10} strokeLinecap="round" />
          <rect x={184} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
        </g>

        {/* badan ramping: kapsul 130x190, outline plum */}
        <path
          d="M180,198 C220,198 245,228 245,286 C245,340 220,388 180,388 C140,388 115,340 115,286 C115,228 140,198 180,198 Z"
          fill={bodyFill}
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        {/* ikat pinggang + kancing + kerah (warna ikut kind) */}
        <rect x={122} y={352} width={116} height={16} rx={5} fill={beltFill} stroke={INK} strokeWidth={3} />
        <circle cx={180} cy={360} r={4} fill={kind === "khalid" || kind === "hamud" || kind === "officer" ? GOLD : "#c9c9c9"} stroke={INK} strokeWidth={2.5} />
        <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
        <circle cx={180} cy={252} r={4} fill={beltFill} stroke={INK} strokeWidth={2.5} />
        <circle cx={180} cy={296} r={4} fill={beltFill} stroke={INK} strokeWidth={2.5} />
        <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill={kind === "khalid" || kind === "hamud" || kind === "officer" ? GOLD : kind === "guard" ? FEZ : "#f2ead8"} stroke={INK} strokeWidth={3} />
        {/* selempang merah penjaga / papan bahu emas perwira */}
        {kind === "guard" && (
          <path d="M130,220 L230,380 L212,388 L116,232 Z" fill={FEZ} stroke={INK} strokeWidth={3} opacity={0.9} />
        )}
        {kind === "officer" && (
          <>
            <rect x={120} y={208} width={34} height={12} rx={5} fill={GOLD} stroke={INK} strokeWidth={2.5} />
            <rect x={206} y={208} width={34} height={12} rx={5} fill={GOLD} stroke={INK} strokeWidth={2.5} />
          </>
        )}

        {/* kepala bean */}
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
        <path d="M262,60 C276,100 272,150 238,182" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={0.55} />

        {/* penutup kepala per kind — RONDE 2 (fix 29 Nov, bill:
            "belum rapih itu ga pas di kepalanya"): ronde 1 masih
            seperti balok kecil DITEMPEL di puncak kepala — topi lebih
            sempit dari kepala (124 px vs kepala ~178 px di y=60),
            duduk terlalu tinggi, tepi bawah lurus datar sementara
            kepala bulat. Ronde 2: SATU kubah dasar yang sama, LEBAR
            (tepi bawah 84-276, selebar kepala di ketinggian itu),
            RENDAH (menutupi sepertiga atas kepala, tepi bawah y=72
            di sisi dan y=80 di tengah), dan tepi bawah MELENGKUNG
            (busur senyum mengikuti lengkung kepala) supaya topi
            MEMBUNGKUS kepala, bukan bertengger. Topi digambar setelah
            kepala dan lebih lebar dari kepala di semua ketinggian itu,
            jadi garis outline kepala di bagian atas tertutup isi topi.
            Pita/visor/brim mengikuti busur yang sama. */}
        {kind === "khalid" && (
          <>
            {/* kopiah putih + pita emas: topi sultan Zanzibar */}
            <path d="M84,72 C83,58 88,44 96,32 C104,20 120,8 140,5 C155,3 168,3 180,3 C192,3 205,3 220,5 C240,8 256,20 264,32 C272,44 277,58 276,72 Q180,88 84,72 Z" fill={SHAMMA} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <rect x={92} y={58} width={176} height={12} fill={GOLD} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={44} r={4} fill={FEZ} stroke={INK} strokeWidth={2} />
          </>
        )}
        {kind === "hamud" && (
          <>
            {/* sorban putih + simpul di atas */}
            <path d="M84,72 C83,58 88,44 96,32 C104,20 120,8 140,5 C155,3 168,3 180,3 C192,3 205,3 220,5 C240,8 256,20 264,32 C272,44 277,58 276,72 Q180,88 84,72 Z" fill={SHAMMA} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <circle cx={180} cy={8} r={8} fill={SHAMMA} stroke={INK} strokeWidth={3} />
            <rect x={92} y={58} width={176} height={12} fill={GOLD} stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {kind === "officer" && (
          <>
            {/* topi berpuncak navy: visor hitam melengkung + kubah +
                lencana emas */}
            <path d="M104,68 Q180,80 256,68 L256,80 Q180,92 104,80 Z" fill="#1a1a18" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d="M84,72 C83,58 88,44 96,32 C104,20 120,8 140,5 C155,3 168,3 180,3 C192,3 205,3 220,5 C240,8 256,20 264,32 C272,44 277,58 276,72 Q180,88 84,72 Z" fill={NAVY} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <circle cx={180} cy={40} r={5} fill={GOLD} stroke={INK} strokeWidth={2} />
          </>
        )}
        {kind === "guard" && (
          <>
            {/* fez merah: kerucut terpotong, puncak DATAR, sisi lurus,
                tepi bawah busur senyum mengikuti lengkung kepala.
                Puncak di y=3 (di ATAS puncak kepala y=6) supaya ujung
                kepala tidak menyembul di atas topi. */}
            <path d="M84,72 L97,28 Q100,8 118,3 L242,3 Q260,8 263,28 L276,72 Q180,88 84,72 Z" fill={FEZ} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </>
        )}
        {kind === "sailor" && (
          <>
            {/* topi pelaut putih: pinggiran melengkung + pita navy */}
            <path d="M80,68 Q180,80 280,68 L280,80 Q180,92 80,80 Z" fill={SHAMMA} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d="M84,72 C83,58 88,44 96,32 C104,20 120,8 140,5 C155,3 168,3 180,3 C192,3 205,3 220,5 C240,8 256,20 264,32 C272,44 277,58 276,72 Q180,88 84,72 Z" fill={SHAMMA} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <rect x={92} y={58} width={176} height={12} fill={NAVY} stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
        {/* jenggot Hamud: GOATEE LANCIP putih jelas menempel di dagu,
            terpisah dari garis mulut (di atasnya ada celah kulit).
            Bentuk gumpalan bundar + garis vertikal di tengah kebaca
            seperti mulut senyum terbuka bergigi — jangan dipakai. */}
        {kind === "hamud" && (
          <path d="M148,166 L180,216 L212,166 C202,176 192,180 180,180 C168,180 158,176 148,166 Z" fill={SHAMMA} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        )}
        {/* jenggot pendek hitam Khalid: goatee lancip yang sama, gelap */}
        {kind === "khalid" && (
          <path d="M152,168 L180,210 L208,168 C200,176 190,180 180,180 C170,180 160,176 152,168 Z" fill="#2a1e10" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        )}
        {sweat && (
          <ellipse cx={262} cy={92} rx={7} ry={11} fill={SWEAT} stroke={INK} strokeWidth={2.5} />
        )}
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
        {/* tombak (pose spear): gagang panjang + mata tombak segitiga */}
        {pose === "spear" && (
          <g>
            <line x1={306} y1={150} x2={348} y2={40} stroke="#4a3220" strokeWidth={7} strokeLinecap="round" />
            <path d="M348,40 L358,14 L366,42 Z" fill="#c9c9c9" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          </g>
        )}
        {/* senapan (pose rifle): laras vertikal di tangan kanan */}
        {pose === "rifle" && (
          <g>
            <rect x={282} y={150} width={12} height={180} rx={5} fill="#3a3a34" stroke={INK} strokeWidth={3} />
            <rect x={280} y={140} width={16} height={14} rx={3} fill="#8a6a42" stroke={INK} strokeWidth={3} />
            <rect x={282} y={330} width={12} height={40} rx={4} fill="#6a4a2e" stroke={INK} strokeWidth={3} />
          </g>
        )}
        {/* teropong (pose scope): dua lensa gelap di depan mata */}
        {pose === "scope" && (
          <g>
            <rect x={136} y={100} width={30} height={34} rx={8} fill="#1a1a18" stroke={INK} strokeWidth={3} />
            <rect x={194} y={100} width={30} height={34} rx={8} fill="#1a1a18" stroke={INK} strokeWidth={3} />
            <rect x={162} y={108} width={36} height={10} rx={4} fill="#2a2a22" stroke={INK} strokeWidth={2.5} />
            <circle cx={151} cy={117} r={8} fill="#7a9ab8" stroke={INK} strokeWidth={2} />
            <circle cx={209} cy={117} r={8} fill="#7a9ab8" stroke={INK} strokeWidth={2} />
          </g>
        )}
      </svg>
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
const BeatWord: React.FC<{ word: string; local: number; top?: number; fontSize?: number }> = ({ word, local, top = 380, fontSize = 110 }) => {
  const pop = local < 12 ? interpolate(local, [0, 6, 12], [0.85, 1.06, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        width: 1080,
        textAlign: "center",
        fontFamily: "Poppins, sans-serif",
        fontWeight: 900,
        fontSize,
        letterSpacing: 6,
        color: "#ffffff",
        textShadow: "6px 0 0 #241726, -6px 0 0 #241726, 0 6px 0 #241726, 0 -6px 0 #241726, 4px 4px 0 #241726, -4px -4px 0 #241726, 4px -4px 0 #241726, -4px 4px 0 #241726, 0 10px 18px rgba(0,0,0,0.45)",
        transform: `scale(${pop})`,
        zIndex: 5,
      }}
    >
      {word}
    </div>
  );
};

/** Shot peta (S7, f1150-1260): pulau Zanzibar + pantai Afrika Timur
 *  1896 — daratan (Afrika Timur) di kiri, Samudra Hindia di kanan,
 *  pulau Zanzibar + Pemba, bintang merah di Zanzibar Town, panah
 *  skuadron Inggris, dan penghitung 500 lawan 1. Palet peta ikut
 *  pasangan komplementer: laut turquoise lawan coral. Semua label
 *  bahasa Inggris. Bentuk daratan disederhanakan (bukan peta akurat),
 *  ditandai "Not to scale" seperti peta v24/v25. */
const MapOverlay: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", top: 180, left: 40, width: 1000, height: 1180, zIndex: 4 }}>
    <svg width={1000} height={1180} viewBox="0 0 1080 1180" style={{ display: "block" }}>
      <rect x={0} y={0} width={1080} height={1180} rx={18} fill="#f5f2ea" stroke="#241726" strokeWidth={5} />
      <text x={540} y={62} fontSize={32} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">ZANZIBAR AND THE EAST AFRICAN COAST, 1896</text>
      {/* Samudra Hindia (kanan) */}
      <path d="M760,100 L1020,100 L1020,1060 L760,1060 Z" fill={SEA_TURQ} stroke="#241726" strokeWidth={4} />
      <text x={890} y={150} fontSize={22} fontWeight={900} fill="#145a5c" textAnchor="middle" fontFamily="Poppins, sans-serif">INDIAN OCEAN</text>
      {/* daratan Afrika Timur (kiri) */}
      <polygon points="120,140 720,120 760,300 700,520 740,800 640,1020 300,1040 180,820 140,500 160,260" fill="#d8c49a" stroke="#241726" strokeWidth={4} />
      <text x={420} y={600} fontSize={28} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">MAINLAND</text>
      <text x={420} y={640} fontSize={24} fontWeight={800} fill="#5a4a2a" textAnchor="middle" fontFamily="Poppins, sans-serif">EAST AFRICA</text>
      {/* pulau Pemba (kecil, utara) */}
      <polygon points="800,280 850,290 855,350 820,370 795,330" fill="#8a9a5a" stroke="#241726" strokeWidth={4} />
      <text x={828} y={410} fontSize={22} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">PEMBA</text>
      {/* pulau Zanzibar (hijau) */}
      <polygon points="800,520 860,540 880,640 860,760 820,800 790,720 785,600" fill={GREEN_DEEP} stroke="#241726" strokeWidth={4} />
      <text x={835} y={500} fontSize={26} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">ZANZIBAR</text>
      {/* Zanzibar Town: bintang coral di pantai barat pulau */}
      <circle cx={812} cy={640} r={22} fill={CORAL} stroke="#241726" strokeWidth={4} />
      <text x={812} y={640} fontSize={26} fontWeight={900} fill="#ffffff" textAnchor="middle" fontFamily="Poppins, sans-serif">★</text>
      <text x={835} y={845} fontSize={24} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">ZANZIBAR TOWN</text>
      <text x={835} y={880} fontSize={22} fontWeight={800} fill={CORAL} textAnchor="middle" fontFamily="Poppins, sans-serif">AUGUST 27, 1896</text>
      {/* panah skuadron Inggris: laut -> pulau */}
      <line x1={950} y1={640} x2={892} y2={640} stroke={CORAL} strokeWidth={10} strokeLinecap="round" strokeDasharray="18 10" />
      <path d="M908,622 L884,640 L908,658" fill="none" stroke={CORAL} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <text x={915} y={590} fontSize={20} fontWeight={800} fill={CORAL} textAnchor="middle" fontFamily="Poppins, sans-serif">BRITISH SQUADRON</text>
      {/* caption bawah */}
      <rect x={90} y={1090} width={900} height={64} rx={32} fill={CORAL} stroke="#241726" strokeWidth={4} />
      <text x={540} y={1132} fontSize={26} fontWeight={900} fill="#ffffff" textAnchor="middle" fontFamily="Poppins, sans-serif">500 TO 1 — THE SHORTEST WAR IN HISTORY</text>
    </svg>
    <div style={{ textAlign: "center", marginTop: 8, fontFamily: "Poppins, sans-serif", fontSize: 20, color: "#cfe3f2", opacity: 0.6 }}>Not to scale</div>
  </div>
);

/** Frame foto asli domain publik (f1700-1800): reruntuhan istana
 *  Sultan Zanzibar setelah bombardir Inggris 27 Agustus 1896, foto
 *  Coutinho Brothers, Zanzibar, 1896-1897, Rijksmuseum object
 *  RP-F-F00999-DI, lisensi CC0 (domain publik, terverifikasi lewat
 *  Wikimedia Commons). Foto ini LANDSKAP (4788x3468) — frame dibuat
 *  lebar (760) supaya reruntuhan terbaca. Motif yang diulang: istana
 *  + menara jam yang sama muncul sebagai prop 3D di S1-S6, lalu
 *  sebagai foto asli di akhir — "balasan" visual untuk twist. */
const PhotoFrame: React.FC = () => (
  <div style={{ position: "absolute", top: 560, left: 90, width: 700, zIndex: 4, transform: "rotate(-1.5deg)" }}>
    <div style={{ background: "#f5f2ea", padding: 16, paddingBottom: 10, boxShadow: "0 12px 32px rgba(0,0,0,0.45)", borderRadius: 6 }}>
      <img src={staticFile("zanzibar-palace-ruin.jpg")} alt="The Sultan's palace in ruins after the British bombardment of Zanzibar, 1896" style={{ width: "100%", display: "block", borderRadius: 3 }} />
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 26, fontWeight: 700, color: "#241726", textAlign: "center", marginTop: 12, lineHeight: 1.3 }}>
        The Sultan&apos;s palace after the bombardment, 1896
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 20, fontWeight: 600, color: "#5a5a5a", textAlign: "center", marginTop: 4 }}>
        Coutinho Brothers, Rijksmuseum — public domain (CC0)
      </div>
    </div>
  </div>
);

const Scene1: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Hook fajar di pelabuhan: penjaga Zanzibar di kiri, pelaut
        Inggris di kanan, lima kapal perang 3D di laut turquoise.
        Keduanya berdiri diam (bob 0). */}
    <ContactShadow x={120} y={720} scale={1.15} />
    <BeanHead x={120} y={720} scale={1.15} kind="guard" pose="spear" expr="stern" local={local} />
    <ContactShadow x={700} y={720} scale={1.15} />
    <BeanHead x={660} y={720} scale={1.15} kind="sailor" pose="stand" expr="amazed" local={local} />
  </AbsoluteFill>
);

const Scene2: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Penobatan Khalid: Khalid di tengah dengan kopiah emas, penjaga
        bertombak di kiri. Istana + bendera merah naik sepenuhnya 3D.
        Keduanya berdiri diam. */}
    <ContactShadow x={330} y={700} scale={1.25} />
    <BeanHead x={330} y={700} scale={1.25} kind="khalid" pose="stand" expr="content" local={local} />
    <ContactShadow x={700} y={720} scale={1.1} />
    <BeanHead x={700} y={720} scale={1.1} kind="guard" pose="spear" expr="stern" local={local} />
  </AbsoluteFill>
);

const Scene3: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Ultimatum: perwira Inggris menunjuk dokumen (3D: jam kecil
        09:00 + dokumen), penjaga khawatir di kiri. Kapal perang
        sepenuhnya 3D di belakang mereka. */}
    <ContactShadow x={120} y={720} scale={1.1} />
    <BeanHead x={120} y={720} scale={1.1} kind="guard" pose="stand" expr="worried" local={local} />
    <ContactShadow x={660} y={700} scale={1.2} />
    <BeanHead x={660} y={700} scale={1.2} kind="officer" pose="pointL" expr="stern" local={local} />
  </AbsoluteFill>
);

const Scene4: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Khalid menantang di balkon: Khalid menunjuk ke depan dengan
        marah, penjaga bertombak di samping. Meriam 12-pounder + Maxim
        sepenuhnya 3D di depan istana. */}
    <ContactShadow x={330} y={700} scale={1.25} />
    <BeanHead x={330} y={700} scale={1.25} kind="khalid" pose="point" expr="angry" local={local} />
    <ContactShadow x={700} y={720} scale={1.1} />
    <BeanHead x={700} y={720} scale={1.1} kind="guard" pose="spear" expr="stern" local={local} />
  </AbsoluteFill>
);

const Scene5: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Bombardir: perwira meneropong ke istana, pelaut khawatir di
        samping. Meriam kapal 3D menembak (push-in lambat ke meriam). */}
    <ContactShadow x={360} y={700} scale={1.25} />
    <BeanHead x={360} y={700} scale={1.25} kind="officer" pose="scope" expr="stern" local={local} />
    <ContactShadow x={700} y={720} scale={1.1} />
    <BeanHead x={700} y={720} scale={1.1} kind="sailor" pose="stand" expr="worried" local={local} />
  </AbsoluteFill>
);

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // Istana runtuh: dua penjaga berjalan MAJU ke depan (x bertambah
  // dengan local, kaki kanan-kiri bergantian naik mengikuti aturan
  // jalan bill 27 Nov), perwira khawatir di kanan. Istana roboh +
  // tiang Glasgow miring sepenuhnya 3D (push-in lambat dari S5
  // berhenti di sini — kamera kembali locked-off).
  const x1 = 60 + local * 1.1;
  const x2 = 380 + local * 1.1;
  return (
    <AbsoluteFill>
      <ContactShadow x={x1} y={720} scale={1.1} />
      <BeanHead x={x1} y={720} scale={1.1} kind="guard" pose="walk" expr="worried" local={local} />
      <ContactShadow x={x2} y={720} scale={1.1} />
      <BeanHead x={x2} y={720} scale={1.1} kind="guard" pose="walk" expr="worried" local={local} />
      <ContactShadow x={720} y={720} scale={1.1} />
      <BeanHead x={720} y={720} scale={1.1} kind="officer" pose="worried" expr="worried" local={local} />
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta pulau Zanzibar + pantai Afrika Timur (f1150-1260) tampil
        lewat MapOverlay; sebelum peta buka, kata kunci 500 TO 1
        tampil di atas dunia 3D. */}
  </AbsoluteFill>
);

const Scene8: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Takhta baru: Hamud berdiri di takhta (3D), perwira memberi
        hormat di samping. Bendera merah turun (3D). Keduanya berdiri
        diam (bob 0). Karakter direnggangkan ke tepi supaya takhta di
        tengah utuh terbaca. */}
    <ContactShadow x={60} y={700} scale={1.0} />
    <BeanHead x={60} y={700} scale={1.0} kind="hamud" pose="stand" expr="content" local={local} />
    <ContactShadow x={700} y={700} scale={1.0} />
    <BeanHead x={700} y={700} scale={1.0} kind="officer" pose="salute" expr="stern" local={local} />
  </AbsoluteFill>
);

const Scene9: React.FC<{ local: number }> = ({ local }) => {
  // Penutup: matahari terbenam hangat 3D + kata kunci 38 MINUTES lalu
  // SHORTEST WAR, lalu foto asli reruntuhan istana (f1700-1800).
  // Satu pelaut melambai perpisahan di senja, hilang saat foto asli
  // tampil (local >= 206).
  const show = local < 206;
  return (
    <AbsoluteFill>
      {show && (
        <>
          <ContactShadow x={120} y={700} scale={0.9} />
          <BeanHead x={120} y={700} scale={0.9} kind="sailor" pose="wave" expr="smile" local={local} />
        </>
      )}
    </AbsoluteFill>
  );
};

const SCENES: React.FC<{ local: number }>[] = [
  Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9,
];

const SCENE_SPANS: [number, number][] = [
  [0, 182], [183, 394], [395, 583], [584, 769], [770, 892], [893, 1085], [1086, 1297], [1298, 1493], [1494, 1800],
];

const sceneFromFrame = (frame: number): number => {
  const i = SCENE_SPANS.findIndex(([a, b]) => frame >= a && frame <= b);
  return i < 0 ? 0 : i;
};

const BEAT_LABEL_TEXT: Record<number, string> = {
  0: "August 27, 1896, Zanzibar",
  1: "August 25, 1896, Zanzibar",
  2: "August 27, 1896",
  3: "August 27, 1896, 8:00 AM",
  4: "August 27, 1896, 9:00 AM",
  5: "August 27, 1896, 9:02 AM",
  6: "August 27, 1896, 9:40 AM",
  7: "August 27, 1896, afternoon",
  8: "1896, Zanzibar",
};

/** Satu kata kunci BESAR per beat (aturan @tauugaksih): scene -> daftar
 *  kata, local awal tampil, durasi (frame). S7 500 TO 1 tampil sebelum
 *  peta buka (local 0-60, peta f1150 = local 64); S9 SHORTEST WAR
 *  tampil bersamaan foto f1700 (local 206; kata di top 380, foto di
 *  top 560 — tidak bertabrakan). */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number }[]> = {
  0: [{ word: "38 MINUTES", at: 0, dur: 150, fontSize: 88 }],
  1: [{ word: "CROWNED", at: 0, dur: 150 }],
  2: [{ word: "ONE HOUR", at: 0, dur: 150 }],
  3: [{ word: "REFUSED", at: 0, dur: 150 }],
  4: [{ word: "FIRE", at: 0, dur: 110 }],
  5: [{ word: "TWO MINUTES", at: 0, dur: 150, fontSize: 88 }],
  6: [{ word: "500 TO 1", at: 0, dur: 60 }],
  7: [{ word: "NEW SULTAN", at: 0, dur: 150, fontSize: 88 }],
  8: [
    { word: "38 MINUTES", at: 0, dur: 150, fontSize: 88 },
    { word: "SHORTEST WAR", at: 206, dur: 100, fontSize: 84 },
  ],
};

export const Video26: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showPhoto = frame >= PHOTO_A;
  const showLabel = !showMap && !showPhoto && local < 150;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  // KAMERA LOCKED-OFF (aturan kamera bill 28 Nov): hanya 2 push-in.
  // S1 hook: cepat 1 -> 1.18 dalam 60 frame; S5 meriam: lambat 1 -> 1.08.
  const zoom =
    scene === 0
      ? interpolate(local, [0, 60], [1, 1.18], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) })
      : scene === 4
        ? interpolate(local, [0, 180], [1, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) })
        : 1;
  const panX = 0;
  const panY = 0;

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bws = BEAT_WORDS[scene] ?? [];
  // Kata kunci disembunyikan saat peta tampil; S9 SHORTEST WAR sengaja tetap
  // tampil saat foto muncul (kata di top 380, foto di top 560).
  const activeBeatWords = bws.filter((bw) => !showMap && local >= bw.at && local < bw.at + bw.dur);

  const Current = SCENES[scene];
  return (
    <AbsoluteFill style={{ background: "#0f4a4c" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, transformOrigin: "50% 55%" }}>
        <World3D scene={scene} local={local} />
        {!showMap && !showPhoto && <Current local={local} />}
        {showMap && <MapOverlay local={local} />}
        {showPhoto && <PhotoFrame />}
      </div>
      {showLabel && label && <DateLabel text={label} />}
      {activeBeatWords.map((bw) => (
        <BeatWord key={bw.word} word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} />
      ))}
      {phrase && <KaraokeText phrase={phrase.phrase} />}
    </AbsoluteFill>
  );
};
