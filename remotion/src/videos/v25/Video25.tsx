// "Video25": Battle of Adwa, History Rush #16.
// "The African Country That Beat a European Empire"
// 9 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7 peta,
// S8 L8, S9 L9+L10 foto), 3 beat: L1-L3 (hook + traktat + pasukan),
// L4-L6 (pawai malam + menunggu + pertempuran), L7-L10 (70% + traktat
// baru + tidak pernah jatuh + twist). 2 lokasi: dataran tinggi Adwa +
// peta Etiopia/Tanduk Afrika. 4 tokoh: Menelik II, Taytu, prajurit
// Ethiopia (shamma putih + tombak/senapan), Baratieri + prajurit Italia
// (khaki + helm pith).
// BATAS KEJUJURAN: semua fakta dari RESEARCH.md; tidak ada adegan/
// dialog/quote karangan. NADA: penuh kagum dan hormat (pertempuran
// berdarah, seperti Yamaguchi). Kepribadian gerak PREMIUM (Tahap 7):
// ease-out cubic, tanpa bounce, khidmat dan terkendali.
// TIDAK ADA karakter duduk di video ini (aturan duduk TIDAK BERLAKU).
// TIDAK ADA anak di video ini (aturan anak TIDAK BERLAKU).
// TIDAK ADA karakter host/time-traveler.
// KAMERA (aturan kamera bill 28 Nov): LOCKED-OFF; hanya 2 push-in
// (cepat 1->1.18 di hook S1, lambat 1->1.08 ke meriam S6);
// panX = 0, panY = 0.
// GAYA @tauugaksih (aturan bill 28 Nov, berlaku semua video selanjutnya):
// palet komplementer KONSISTEN emas dataran tinggi #F2A93B lawan hijau
// dalam #1E5A3A; SATU kata kunci BESAR per beat (ADWA, ONE WORD, 100,000,
// THREE COLUMNS, WAITING, BY AFTERNOON, 70%, FREE, NEVER FELL, ONE BATTLE)
// di tengah frame di samping karaoke; kedalaman tiga lapis dengan
// foreground framing (akasia, batu, semak); motif yang diulang: Menelik
// berkuda (S1 di bukit, S3 di depan pasukan, S9 siluet ke matahari,
// foto asli S9); ekspresi SNAP (mata "> <" marah, "^ ^" tertawa,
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
const SKIN_DARK = "#8a5a3a"; // kulit Menelik, Taytu, prajurit Ethiopia
const SKIN_DARK_SHADE = "#6a4228";
const SKIN = "#ffe2c2"; // kulit Italia
const SKIN_SHADE = "#f0c09e";
const MOUTH_DARK = "#5a1e28";
const SHAMMA = "#f5f2ea"; // shamma putih Ethiopia
const SHAMMA_SHADE = "#e8e2d0";
const GOLD = "#f2c94a"; // mahkota + trim Menelik
const GREEN_DEEP = "#1e5a3a"; // hijau dalam (pasangan komplementer)
const KHAKI = "#8a8a6a"; // seragam Italia
const KHAKI_DARK = "#6a6a52";
const PITH = "#c9b896"; // helm pith Italia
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
/* Topi: mahkota emas Menelik (jenggot putih) vs penutup kepala putih  */
/* Taytu vs ikat kepala putih prajurit vs helm pith Italia vs topi     */
/* berpuncak Baratieri (kumis abu-abu).                                */
/* ------------------------------------------------------------------ */

type CharKind = "menelik" | "taytu" | "soldier" | "italian" | "baratieri";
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
  kind = "soldier",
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

  const darkSkin = kind === "menelik" || kind === "taytu" || kind === "soldier";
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

  // Badan: shamma putih (Menelik/Taytu/prajurit) vs khaki Italia.
  // Menelik: trim emas; Taytu: selempang hijau; Baratieri: kerah merah.
  const bodyFill = darkSkin ? SHAMMA : KHAKI;
  const beltFill = kind === "menelik" ? GOLD : darkSkin ? "#8a6a42" : KHAKI_DARK;
  const trouserFill = darkSkin ? SHAMMA_SHADE : KHAKI_DARK;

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
        <circle cx={180} cy={360} r={4} fill={kind === "menelik" ? GOLD : "#c9c9c9"} stroke={INK} strokeWidth={2.5} />
        <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
        <circle cx={180} cy={252} r={4} fill={beltFill} stroke={INK} strokeWidth={2.5} />
        <circle cx={180} cy={296} r={4} fill={beltFill} stroke={INK} strokeWidth={2.5} />
        <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill={kind === "baratieri" ? "#c23a12" : kind === "menelik" ? GOLD : "#c9b896"} stroke={INK} strokeWidth={3} />
        {/* selempang hijau Taytu / lencana Italia */}
        {kind === "taytu" && (
          <path d="M130,220 L230,380 L212,388 L116,232 Z" fill={GREEN_DEEP} stroke={INK} strokeWidth={3} opacity={0.9} />
        )}
        {kind === "italian" && (
          <rect x={196} y={232} width={26} height={20} rx={3} fill="#8a8a82" stroke={INK} strokeWidth={3} />
        )}
        {kind === "baratieri" && (
          <rect x={132} y={232} width={30} height={24} rx={4} fill="#5a5a42" stroke={INK} strokeWidth={3} />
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

        {/* penutup kepala per kind */}
        {kind === "menelik" && (
          <>
            {/* mahkota emas: pita di dahi + puncak segitiga kecil */}
            <path d="M118,58 L242,58 L242,70 L118,70 Z" fill={GOLD} stroke={INK} strokeWidth={3} />
            <path d="M168,58 L180,38 L192,58 Z" fill={GOLD} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <circle cx={180} cy={44} r={4} fill="#c23a12" stroke={INK} strokeWidth={2} />
          </>
        )}
        {kind === "taytu" && (
          <>
            {/* penutup kepala putih + simpul di atas */}
            <path d="M118,62 C118,18 146,8 180,8 C214,8 242,18 242,62 L242,66 L118,66 Z" fill={SHAMMA} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <circle cx={180} cy={10} r={9} fill={SHAMMA} stroke={INK} strokeWidth={3} />
            {/* anting emas */}
            <circle cx={118} cy={108} r={5} fill={GOLD} stroke={INK} strokeWidth={2} />
            <circle cx={242} cy={108} r={5} fill={GOLD} stroke={INK} strokeWidth={2} />
          </>
        )}
        {kind === "soldier" && (
          <>
            {/* ikat kepala putih */}
            <path d="M118,56 L242,56 L242,68 L118,68 Z" fill={SHAMMA} stroke={INK} strokeWidth={3} />
            <path d="M236,56 L252,44 L246,62 Z" fill={SHAMMA} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
          </>
        )}
        {kind === "italian" && (
          <>
            {/* helm pith: pinggiran lebar + kubah khaki terang */}
            <ellipse cx={180} cy={58} rx={118} ry={12} fill={PITH} stroke={INK} strokeWidth={4} />
            <path d="M116,58 C116,16 144,6 180,6 C216,6 244,16 244,58 L244,62 L116,62 Z" fill={PITH} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <line x1={180} y1={8} x2={180} y2={54} stroke="#8a7a52" strokeWidth={3} opacity={0.6} />
          </>
        )}
        {kind === "baratieri" && (
          <>
            {/* topi berpuncak: kubah khaki + visor hitam */}
            <path d="M118,58 C118,20 146,10 180,10 C214,10 242,20 242,58 L242,62 L118,62 Z" fill={KHAKI} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <ellipse cx={180} cy={60} rx={70} ry={9} fill="#1a1a18" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={34} r={5} fill={GOLD} stroke={INK} strokeWidth={2} />
          </>
        )}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
        {/* jenggot putih Menelik: GOATEE LANCIP jelas menempel di dagu,
            terpisah dari garis mulut (di atasnya ada celah kulit).
            Bentuk lama (gumpalan bundar + garis vertikal di tengah)
            kebaca seperti mulut senyum terbuka bergigi di still_250/
            450/900/1400 — jangan dikembalikan. */}
        {kind === "menelik" && (
          <path d="M148,166 L180,216 L212,166 C202,176 192,180 180,180 C168,180 158,176 148,166 Z" fill={SHAMMA} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        )}
        {/* kumis abu-abu Baratieri */}
        {kind === "baratieri" && (
          <path d="M158,136 Q170,144 180,136 Q190,144 202,136" fill="none" stroke="#8a8a82" strokeWidth={5} strokeLinecap="round" />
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

/** Shot peta (S7, f1170-1290): Etiopia + Tanduk Afrika 1896 — Eritrea
 *  (Italia) di utara, panah serbuan Italia ke Adwa, Addis Ababa, dan
 *  penghitung 70%. Palet peta ikut pasangan komplementer: perkamen
 *  emas lawan hijau dalam + merah Italia. Semua label bahasa Inggris.
 *  Bentuk daratan disederhanakan (bukan peta akurat), ditandai
 *  "Not to scale" seperti peta v24. */
const MapOverlay: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", top: 180, left: 40, width: 1000, height: 1180, zIndex: 4 }}>
    <svg width={1000} height={1180} viewBox="0 0 1080 1180" style={{ display: "block" }}>
      <rect x={0} y={0} width={1080} height={1180} rx={18} fill="#f5f2ea" stroke="#241726" strokeWidth={5} />
      <text x={540} y={62} fontSize={34} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">ETHIOPIA AND THE HORN, 1896</text>
      {/* Laut Merah (kanan atas) + Teluk Aden (kanan bawah) */}
      <path d="M820,100 L1020,100 L1020,1060 L940,1060 L860,700 L820,420 Z" fill="#7aa8c9" stroke="#241726" strokeWidth={4} />
      <text x={950} y={300} fontSize={24} fontWeight={900} fill="#1a3a5a" textAnchor="middle" fontFamily="Poppins, sans-serif" transform="rotate(90 950 300)">RED SEA</text>
      {/* daratan Etiopia (hijau muda) */}
      <polygon points="280,180 700,160 820,300 860,520 800,820 640,1010 430,1040 300,880 230,620 250,340" fill="#c9d8a8" stroke="#241726" strokeWidth={4} />
      {/* Eritrea (Italia) di utara — merah */}
      <polygon points="280,180 700,160 760,240 640,300 420,290 300,240" fill="#c23a12" stroke="#241726" strokeWidth={4} />
      <text x={500} y={240} fontSize={26} fontWeight={900} fill="#ffffff" textAnchor="middle" fontFamily="Poppins, sans-serif">ERITREA</text>
      <text x={500} y={272} fontSize={22} fontWeight={800} fill="#ffffff" textAnchor="middle" fontFamily="Poppins, sans-serif">(ITALIAN)</text>
      {/* Adwa: bintang merah di utara Etiopia */}
      <circle cx={540} cy={400} r={22} fill="#c23a12" stroke="#241726" strokeWidth={4} />
      <text x={540} y={400} fontSize={26} fontWeight={900} fill="#ffffff" textAnchor="middle" fontFamily="Poppins, sans-serif">★</text>
      <text x={540} y={460} fontSize={30} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">ADWA</text>
      <text x={540} y={496} fontSize={24} fontWeight={800} fill="#c23a12" textAnchor="middle" fontFamily="Poppins, sans-serif">MARCH 1, 1896</text>
      {/* panah serbuan Italia: Eritrea -> Adwa */}
      <line x1={520} y1={300} x2={538} y2={372} stroke="#c23a12" strokeWidth={10} strokeLinecap="round" />
      <path d="M524,350 L540,380 L556,350" fill="none" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <text x={700} y={330} fontSize={24} fontWeight={800} fill="#c23a12" textAnchor="middle" fontFamily="Poppins, sans-serif">ITALIAN ADVANCE</text>
      {/* Addis Ababa */}
      <circle cx={520} cy={640} r={14} fill="#1e5a3a" stroke="#241726" strokeWidth={4} />
      <text x={520} y={700} fontSize={28} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">ADDIS ABABA</text>
      {/* garis batas selatan Etiopia */}
      <path d="M300,880 L430,1040 L640,1010" fill="none" stroke="#241726" strokeWidth={4} strokeDasharray="16 10" />
      <text x={470} y={960} fontSize={24} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">ETHIOPIA</text>
      {/* caption bawah */}
      <rect x={90} y={1090} width={900} height={64} rx={32} fill="#1e5a3a" stroke="#241726" strokeWidth={4} />
      <text x={540} y={1132} fontSize={28} fontWeight={900} fill="#ffffff" textAnchor="middle" fontFamily="Poppins, sans-serif">70% OF THE ITALIAN ARMY GONE</text>
    </svg>
    <div style={{ textAlign: "center", marginTop: 8, fontFamily: "Poppins, sans-serif", fontSize: 20, color: "#cfe3f2", opacity: 0.6 }}>Not to scale</div>
  </div>
);

/** Frame foto asli domain publik (f1700-1800): sampul Le Petit Journal
 *  28 Agustus 1898, Menelik II di Pertempuran Adwa, ukiran Fortune
 *  Meaulle. File: studio/public/adwa-menelik.jpg (Wikimedia Commons,
 *  public domain, terverifikasi lewat Commons API). Foto ini POTRET
 *  TINGGI (1600x2253) — frame dibuat sempit (480 lebar) supaya tidak
 *  menutupi seluruh layar. Motif yang diulang: Menelik berkuda yang
 *  sama muncul sebagai prop 3D di S1/S3/S9, lalu sebagai foto asli di
 *  akhir — "balasan" visual untuk twist. */
const PhotoFrame: React.FC = () => (
  <div style={{ position: "absolute", top: 600, left: 300, width: 480, zIndex: 4, transform: "rotate(-1.5deg)" }}>
    <div style={{ background: "#f5f2ea", padding: 16, paddingBottom: 10, boxShadow: "0 12px 32px rgba(0,0,0,0.45)", borderRadius: 6 }}>
      <img src={staticFile("adwa-menelik.jpg")} alt="Menelik II at the Battle of Adwa, Le Petit Journal 1898" style={{ width: "100%", display: "block", borderRadius: 3 }} />
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 26, fontWeight: 700, color: "#241726", textAlign: "center", marginTop: 12, lineHeight: 1.3 }}>
        Menelik II at Adwa, 1898
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 20, fontWeight: 600, color: "#5a5a5a", textAlign: "center", marginTop: 4 }}>
        Le Petit Journal cover — public domain
      </div>
    </div>
  </div>
);

const Scene1: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Fajar di dataran tinggi: Menelik berkuda 3D di punggung bukit,
        dua prajurit Ethiopia di foreground (kiri bertombak, kanan
        menengadah kagum). Keduanya berdiri diam (bob 0). */}
    <ContactShadow x={120} y={720} scale={1.15} />
    <BeanHead x={120} y={720} scale={1.15} kind="soldier" pose="spear" expr="stern" local={local} />
    <ContactShadow x={700} y={720} scale={1.15} />
    <BeanHead x={700} y={720} scale={1.15} kind="soldier" pose="stand" expr="amazed" local={local} />
  </AbsoluteFill>
);

const Scene2: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Traktat Wuchale: Menelik membaca dengan marah, Baratieri menunjuk
        dokumen (3D: meja + dua panel MUST/COULD). Keduanya berdiri diam. */}
    <ContactShadow x={60} y={700} scale={1.2} />
    <BeanHead x={60} y={700} scale={1.2} kind="menelik" pose="stand" expr="angry" local={local} />
    <ContactShadow x={730} y={700} scale={1.2} />
    <BeanHead x={730} y={700} scale={1.2} kind="baratieri" pose="pointL" expr="stern" local={local} />
  </AbsoluteFill>
);

const Scene3: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Seratus ribu pasukan: Menelik menunjuk ke depan, Taytu di
        samping. Pasukan besar sepenuhnya 3D di belakang mereka. */}
    <ContactShadow x={330} y={680} scale={1.25} />
    <BeanHead x={330} y={680} scale={1.25} kind="menelik" pose="point" expr="stern" local={local} />
    <ContactShadow x={700} y={700} scale={1.15} />
    <BeanHead x={700} y={700} scale={1.15} kind="taytu" pose="stand" expr="content" local={local} />
  </AbsoluteFill>
);

const Scene4: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Pawai malam: Baratieri meneropong ke dalam gelap, prajurit
        Italia khawatir di samping. Kolom-kolom dengan lentera
        sepenuhnya 3D. */}
    <ContactShadow x={360} y={700} scale={1.25} />
    <BeanHead x={360} y={700} scale={1.25} kind="baratieri" pose="scope" expr="stern" local={local} />
    <ContactShadow x={700} y={720} scale={1.1} />
    <BeanHead x={700} y={720} scale={1.1} kind="italian" pose="stand" expr="worried" local={local} />
  </AbsoluteFill>
);

const Scene5: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Menunggu di bukit: Menelik berdiri tegak, prajurit bertombak
        di samping. Pasukan Ethiopia sepenuhnya 3D di punggung bukit. */}
    <ContactShadow x={360} y={700} scale={1.25} />
    <BeanHead x={360} y={700} scale={1.25} kind="menelik" pose="stand" expr="stern" local={local} />
    <ContactShadow x={700} y={720} scale={1.1} />
    <BeanHead x={700} y={720} scale={1.1} kind="soldier" pose="spear" expr="stern" local={local} />
  </AbsoluteFill>
);

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // Serbuan menuruni bukit: dua prajurit Ethiopia berjalan MAJU ke
  // depan (x bertambah dengan local, kaki kanan-kiri bergantian naik
  // mengikuti aturan jalan bill 27 Nov), Baratieri khawatir di kanan.
  // Meriam Italia sepenuhnya 3D di tengah (push-in lambat ke meriam).
  const x1 = 60 + local * 1.1;
  const x2 = 380 + local * 1.1;
  return (
    <AbsoluteFill>
      <ContactShadow x={x1} y={720} scale={1.1} />
      <BeanHead x={x1} y={720} scale={1.1} kind="soldier" pose="walk" expr="angry" local={local} />
      <ContactShadow x={x2} y={720} scale={1.1} />
      <BeanHead x={x2} y={720} scale={1.1} kind="soldier" pose="walk" expr="angry" local={local} />
      <ContactShadow x={720} y={720} scale={1.1} />
      <BeanHead x={720} y={720} scale={1.1} kind="baratieri" pose="worried" expr="worried" local={local} />
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Etiopia + Tanduk Afrika (f1170-1290) tampil lewat MapOverlay;
        sebelum peta buka, kata kunci 70% tampil di atas dunia 3D. */}
  </AbsoluteFill>
);

const Scene8: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Traktat Addis Ababa: Menelik + Taytu berdiri, bendera Ethiopia
        berkibar naik (3D). Keduanya berdiri diam (bob 0). Karakter
        dikecilkan (scale 1.0) dan direnggangkan ke tepi supaya dokumen
        MUST + COULD di meja (tengah) utuh terbaca — di still_1400 lama
        MUST tertutup kepala Menelik. */}
    <ContactShadow x={60} y={700} scale={1.0} />
    <BeanHead x={60} y={700} scale={1.0} kind="menelik" pose="stand" expr="content" local={local} />
    <ContactShadow x={700} y={700} scale={1.0} />
    <BeanHead x={700} y={700} scale={1.0} kind="taytu" pose="wave" expr="smile" local={local} />
  </AbsoluteFill>
);

const Scene9: React.FC<{ local: number }> = ({ local }) => {
  // Penutup: matahari terbenam hangat 3D + kata kunci NEVER FELL lalu
  // ONE BATTLE, lalu foto asli Menelik (f1700-1800). Satu prajurit
  // melambai perpisahan di senja, hilang saat foto asli tampil
  // (local >= 212).
  const show = local < 212;
  return (
    <AbsoluteFill>
      {show && (
        <>
          <ContactShadow x={120} y={700} scale={0.9} />
          <BeanHead x={120} y={700} scale={0.9} kind="soldier" pose="wave" expr="smile" local={local} />
        </>
      )}
    </AbsoluteFill>
  );
};

const SCENES: React.FC<{ local: number }>[] = [
  Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9,
];

const SCENE_SPANS: [number, number][] = [
  [0, 184], [185, 349], [350, 551], [552, 761], [762, 949], [950, 1144], [1145, 1328], [1329, 1487], [1488, 1800],
];

const sceneFromFrame = (frame: number): number => {
  const i = SCENE_SPANS.findIndex(([a, b]) => frame >= a && frame <= b);
  return i < 0 ? 0 : i;
};

const BEAT_LABEL_TEXT: Record<number, string> = {
  0: "1896, Ethiopia",
  1: "1889, Ethiopia",
  2: "1895, Ethiopia",
  3: "February 29, 1896",
  4: "March 1, 1896, Adwa",
  5: "March 1, 1896, Adwa",
  6: "March 1, 1896",
  7: "October 1896, Addis Ababa",
  8: "1896, Ethiopia",
};

/** Satu kata kunci BESAR per beat (aturan @tauugaksih): scene -> daftar
 *  kata, local awal tampil, durasi (frame). S7 70% tampil sebelum
 *  peta buka (local 0-24, peta f1170 = local 25); S9 ONE BATTLE tampil
 *  bersamaan foto f1700 (local 212; kata di top 380, foto di top 600 —
 *  tidak bertabrakan). */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number }[]> = {
  0: [{ word: "ADWA", at: 0, dur: 150, fontSize: 96 }],
  1: [{ word: "ONE WORD", at: 0, dur: 150, fontSize: 96 }],
  2: [{ word: "100,000", at: 0, dur: 150 }],
  3: [{ word: "THREE COLUMNS", at: 0, dur: 150, fontSize: 88 }],
  4: [{ word: "WAITING", at: 0, dur: 150 }],
  5: [{ word: "BY AFTERNOON", at: 0, dur: 150, fontSize: 88 }],
  6: [{ word: "70%", at: 0, dur: 25 }],
  7: [{ word: "FREE", at: 0, dur: 150 }],
  8: [
    { word: "NEVER FELL", at: 0, dur: 150, fontSize: 92 },
    { word: "ONE BATTLE", at: 212, dur: 100, fontSize: 92 },
  ],
};

export const Video25: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showPhoto = frame >= PHOTO_A;
  const showLabel = !showMap && !showPhoto && local < 150;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  // KAMERA LOCKED-OFF (aturan kamera bill 28 Nov): hanya 2 push-in.
  // S1 hook: cepat 1 -> 1.18 dalam 60 frame; S6 meriam: lambat 1 -> 1.08.
  const zoom =
    scene === 0
      ? interpolate(local, [0, 60], [1, 1.18], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) })
      : scene === 5
        ? interpolate(local, [0, 180], [1, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) })
        : 1;
  const panX = 0;
  const panY = 0;

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bws = BEAT_WORDS[scene] ?? [];
  // Kata kunci disembunyikan saat peta tampil; S9 ONE BATTLE sengaja tetap
  // tampil saat foto muncul (kata di top 380, foto di top 600).
  const activeBeatWords = bws.filter((bw) => !showMap && local >= bw.at && local < bw.at + bw.dur);

  const Current = SCENES[scene];
  return (
    <AbsoluteFill style={{ background: "#1e5a3a" }}>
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
