// "Video24": Night Witches, History Rush #15.
// "The Night Witches Who Terrified Hitler's Army"
// 9 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7 peta,
// S8 L8, S9 L9+L10 foto), 3 beat: L1-L3 (hook + siapa mereka + pesawat),
// L4-L6 (taktik meluncur senyap + skala semalam), L7-L10 (skala perang +
// ketakutan Jerman + harga + twist). 2 lokasi: lapangan terbang Soviet +
// kamp Jerman, keduanya di Front Timur 1942-1945. 3 tokoh: prajurit Jerman
// (field grey), pilot Jerman (field grey, S8), 2 pilot perempuan Soviet
// (seragam biru gelap + topi kulit + goggle, S2 + S9).
// BATAS KEJUJURAN: semua fakta dari RESEARCH.md; tidak ada adegan/
// dialog/quote karangan. NADA: penuh kagum dan hormat (WWII, unit perempuan).
// TIDAK ADA karakter duduk di video ini (aturan duduk TIDAK BERLAKU).
// TIDAK ADA anak di video ini (aturan anak TIDAK BERLAKU).
// TIDAK ADA karakter host/time-traveler.
// KAMERA (aturan kamera bill 28 Nov): LOCKED-OFF; hanya 2 push-in
// (cepat 1->1.18 di hook S1, lambat 1->1.08 ke Po-2 S3);
// panX = 0, panY = 0.
// GAYA @tauugaksih (aturan bill 28 Nov, berlaku semua video selanjutnya):
// palet komplementer KONSISTEN indigo malam #0E1A2E lawan amber hangat
// #F2A93B (cahaya bulan vs api/lentera); SATU kata kunci BESAR per beat
// (NIGHT WITCHES, ALL WOMEN, WOODEN PLANE, SILENT GLIDE, WHOOSH, SLEEPLESS,
// 23,000, IRON CROSS, NEVER STOPPED, HEROES) di tengah frame di samping
// karaoke; kedalaman tiga lapis dengan foreground framing (semak, pohon,
// parit); motif yang diulang: biplan Po-2 (S1 siluet di langit, S2 parkir,
// S3 close-up, S4 meluncur, S5 menjatuhkan bom, S9 siluet ke matahari);
// ekspresi SNAP (mata "> <" marah, "^ ^" tertawa, mulut "O" kaget);
// S9 suasana menghangat ke amber matahari terbenam (payoff twist).
// TIMING: karaoke.ts + captions.ts TERUKUR WhisperX Tahap 7.
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3 / Peshtigo / Wojtek).
// TOTAL_FRAMES = 1800.
import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { KARAOKE } from "./karaoke";
import { World3D } from "./world3d";
import { MAP_A, MAP_B, PHOTO_A } from "./story";

const INK = "#241726"; // plum ink, bean-head canon (v01/toon.ts)
const SKIN = "#ffe2c2";
const SKIN_SHADE = "#f0c09e";
const MOUTH_DARK = "#5a1e28";
const GERMAN_GREY = "#6a6a62"; // seragam field grey prajurit Jerman
const GERMAN_DARK = "#54544a";
const PILOT_NAVY = "#2a3a5a"; // seragam biru gelap pilot Soviet
const PILOT_DARK = "#1e2c46";
const LEATHER = "#4a3220"; // topi terbang kulit pilot Soviet
const TROUSER = "#3a4218";
const TROUSER_DARK = "#2a3010";
const BOOT = "#3a2a1a";
const SWEAT = "#9fd4ff";
const AMBER = "#f2a93b";
const SCARF = "#c23a12"; // syal merah pilot Soviet

/* ------------------------------------------------------------------ */
/* Character: BEAN-HEAD (basis v23/Video23.tsx + v01/toon.ts).          */
/* Kotak natural 360 x 520 (kaki menapak y=500). Kepala bean 200x192   */
/* = 38% tinggi total. Badan ramping 130x190.                           */
/* Gerakan (aturan bill 27 Nov): kaki jalan KANAN lalu KIRI bergantian */
/* MENGANGKAT KE ATAS (vertikal, sinus 12 f/langkah, lift 20 px);      */
/* badan maju ke depan lewat y/scale di Scene (bukan di komponen);     */
/* bob berdiri = 0 (karakter diam benar-benar diam); bob jalan hanya   */
/* untuk pose "walk". Lengan berlawanan dengan kaki (6 px).            */
/* MULUT: bentuk tetap sesuai ekspresi, TIDAK PERNAH bergerak mengikuti */
/* narasi (aturan mulut bill 28 Nov). TIDAK ADA prop speaking.         */
/* Topi: Stahlhelm Jerman (grey, pinggiran lebar) vs topi terbang      */
/* kulit pilot Soviet (cokelat + goggle di dahi + syal merah).         */
/* ------------------------------------------------------------------ */

type CharKind = "german" | "pilot";
type CharPose = "stand" | "point" | "pointL" | "walk" | "worried" | "salute" | "wave" | "stop" | "scope";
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
  kind = "german",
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
  // melambai, khawatir, menolak (pose "stop"), atau memegang teropong
  // (pose "scope": kedua tangan naik ke mata).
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
              : pose === "worried"
                ? "M245,228 Q271,276 275,322"
                : "M245,228 Q259,282 253,336";
  const armRHand: [number, number] =
    pose === "point" ? [311, 166] : pose === "salute" ? [292, 108] : pose === "wave" ? [306, 140] : pose === "stop" ? [304, 120] : pose === "scope" ? [242, 138] : pose === "worried" ? [275, 322] : [253, 336];

  const bodyFill = kind === "pilot" ? PILOT_NAVY : GERMAN_GREY;
  const beltFill = kind === "pilot" ? PILOT_DARK : "#3a3a34";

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

        {/* kaki: celana panjang gelap + sepatu bot (semua karakter) */}
        <g transform={`translate(0 ${-liftL})`}>
          <line x1={160} y1={378} x2={157} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
          <line x1={160} y1={378} x2={157} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
          <rect x={138} y={484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
        </g>
        <g transform={`translate(0 ${-liftR})`}>
          <line x1={200} y1={378} x2={203} y2={490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
          <line x1={200} y1={378} x2={203} y2={490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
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
        <circle cx={180} cy={360} r={4} fill={kind === "pilot" ? AMBER : "#c9c9c9"} stroke={INK} strokeWidth={2.5} />
        <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
        <circle cx={180} cy={252} r={4} fill={beltFill} stroke={INK} strokeWidth={2.5} />
        <circle cx={180} cy={296} r={4} fill={beltFill} stroke={INK} strokeWidth={2.5} />
        <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill={kind === "pilot" ? "#c9b896" : "#8a8a82"} stroke={INK} strokeWidth={3} />
        {/* saku dada pilot / lencana Jerman */}
        {kind === "pilot" ? (
          <rect x={132} y={232} width={30} height={24} rx={4} fill="#3a4a6a" stroke={INK} strokeWidth={3} />
        ) : (
          <rect x={196} y={232} width={26} height={20} rx={3} fill="#8a8a82" stroke={INK} strokeWidth={3} />
        )}
        {/* syal merah pilot Soviet */}
        {kind === "pilot" && (
          <>
            <path d="M150,196 Q180,214 210,196 L210,212 Q180,228 150,212 Z" fill={SCARF} stroke={INK} strokeWidth={3} />
            <path d="M196,210 Q206,240 198,262" fill="none" stroke={SCARF} strokeWidth={10} strokeLinecap="round" />
          </>
        )}

        {/* kepala bean */}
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
        <path d="M262,60 C276,100 272,150 238,182" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={0.55} />

        {/* topi: Stahlhelm Jerman (grey, pinggiran lebar) atau topi
            terbang kulit pilot Soviet (cokelat + goggle di dahi). */}
        {kind === "pilot" ? (
          <>
            <path d="M118,62 C118,18 146,8 180,8 C214,8 242,18 242,62 L242,66 L118,66 Z" fill={LEATHER} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <line x1={180} y1={10} x2={180} y2={60} stroke="#2a1e10" strokeWidth={3} opacity={0.6} />
            {/* goggle di dahi */}
            <circle cx={152} cy={58} r={13} fill="#1a2a3a" stroke={INK} strokeWidth={3.5} />
            <circle cx={208} cy={58} r={13} fill="#1a2a3a" stroke={INK} strokeWidth={3.5} />
            <circle cx={152} cy={58} r={5} fill="#7a9ab8" stroke={INK} strokeWidth={2} />
            <circle cx={208} cy={58} r={5} fill="#7a9ab8" stroke={INK} strokeWidth={2} />
            <line x1={139} y1={58} x2={118} y2={58} stroke={INK} strokeWidth={4} strokeLinecap="round" />
            <line x1={221} y1={58} x2={242} y2={58} stroke={INK} strokeWidth={4} strokeLinecap="round" />
            {/* penutup telinga kulit */}
            <ellipse cx={120} cy={90} rx={10} ry={16} fill={LEATHER} stroke={INK} strokeWidth={3} />
            <ellipse cx={240} cy={90} rx={10} ry={16} fill={LEATHER} stroke={INK} strokeWidth={3} />
          </>
        ) : (
          <>
            <ellipse cx={180} cy={58} rx={118} ry={12} fill={GERMAN_DARK} stroke={INK} strokeWidth={4} />
            <path d="M116,58 C116,16 144,6 180,6 C216,6 244,16 244,58 L244,62 L116,62 Z" fill={GERMAN_GREY} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <line x1={180} y1={8} x2={180} y2={54} stroke={GERMAN_DARK} strokeWidth={3} opacity={0.6} />
          </>
        )}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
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

/** Shot peta (S7, f1170-1290): Front Timur 1942-1945 — garis depan,
 *  tiga kota kunci (Stalingrad, Kursk, Berlin), panah serbuan Soviet
 *  1943-1945, dan jalur misi malam Po-2. Palet peta ikut pasangan
 *  komplementer: darat indigo lawan panah amber. Semua label bahasa
 *  Inggris. */
const MapOverlay: React.FC<{ local?: number }> = ({ local = 0 }) => (
  <div style={{ position: "absolute", top: 180, left: 40, width: 1000, height: 1180, zIndex: 4 }}>
    <svg width={1000} height={1180} viewBox="0 0 1080 1180" style={{ display: "block" }}>
      <rect x={0} y={0} width={1080} height={1180} rx={18} fill="#f5f2ea" stroke="#241726" strokeWidth={5} />
      <text x={540} y={62} fontSize={34} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">EASTERN FRONT, 1942-1945</text>
      {/* darat (indigo muda) + garis depan bergerigi */}
      <polygon points="60,100 1020,100 1020,1060 60,1060" fill="#c9c2b8" stroke="#241726" strokeWidth={4} />
      <path d="M80,420 L220,380 L360,440 L520,390 L680,430 L840,380 L1000,420" fill="none" stroke="#c23a12" strokeWidth={6} strokeLinecap="round" strokeDasharray="18 12" />
      <text x={540} y={350} fontSize={26} fontWeight={900} fill="#c23a12" textAnchor="middle" fontFamily="Poppins, sans-serif">GERMAN FRONT LINE, 1942</text>
      {/* kota kunci: Stalingrad, Kursk, Berlin */}
      <circle cx={700} cy={700} r={16} fill="#c23a12" stroke="#241726" strokeWidth={4} />
      <text x={700} y={770} fontSize={28} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">STALINGRAD</text>
      <circle cx={420} cy={560} r={14} fill="#241726" stroke="#f2a93b" strokeWidth={4} />
      <text x={420} y={520} fontSize={28} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">KURSK</text>
      <circle cx={240} cy={260} r={14} fill="#241726" stroke="#f2a93b" strokeWidth={4} />
      <text x={240} y={220} fontSize={28} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">BERLIN</text>
      {/* panah serbuan Soviet 1943-1945 (amber, barat) */}
      <line x1={820} y1={780} x2={320} y2={300} stroke="#f2a93b" strokeWidth={12} strokeLinecap="round" />
      <path d="M360,330 L315,295 L365,275" fill="none" stroke="#f2a93b" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      <text x={430} y={800} fontSize={26} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">SOVIET ADVANCE 1943-1945</text>
      {/* jalur misi malam Po-2: bintang kecil di sepanjang garis depan */}
      {[180, 300, 430, 560, 690, 820, 940].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={410 + (i % 2 === 0 ? 18 : -14)} r={9} fill="#f2a93b" stroke="#241726" strokeWidth={3} />
        </g>
      ))}
      <text x={540} y={880} fontSize={26} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">NIGHT MISSIONS ALONG THE FRONT</text>
      {/* caption bawah */}
      <rect x={90} y={1090} width={900} height={64} rx={32} fill="#0e1a2e" stroke="#241726" strokeWidth={4} />
      <text x={540} y={1132} fontSize={28} fontWeight={900} fill="#ffffff" textAnchor="middle" fontFamily="Poppins, sans-serif">23,000+ NIGHT MISSIONS IN THREE YEARS</text>
    </svg>
    <div style={{ textAlign: "center", marginTop: 8, fontFamily: "Poppins, sans-serif", fontSize: 20, color: "#cfe3f2", opacity: 0.6 }}>Not to scale</div>
  </div>
);

/** Frame foto asli domain publik (f1700-1800): grup Resimen Garda ke-46
 *  di depan Po-2, Gelendzhik, 15 Sep 1943, fotografer tak dikenal.
 *  File: studio/public/night-witches-regiment.jpg (Wikimedia Commons,
 *  public domain, terverifikasi lewat Commons API). Motif yang diulang:
 *  Po-2 yang sama muncul sebagai prop 3D di S1-S5/S9, lalu sebagai foto
 *  asli di akhir — "balasan" visual untuk twist. */
const PhotoFrame: React.FC = () => (
  <div style={{ position: "absolute", top: 560, left: 240, width: 600, zIndex: 4, transform: "rotate(-1.5deg)" }}>
    <div style={{ background: "#f5f2ea", padding: 16, paddingBottom: 10, boxShadow: "0 12px 32px rgba(0,0,0,0.45)", borderRadius: 6 }}>
      <img src={staticFile("night-witches-regiment.jpg")} alt="The 46th Guards Night Bomber Regiment in front of a Po-2" style={{ width: "100%", display: "block", borderRadius: 3 }} />
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 26, fontWeight: 700, color: "#241726", textAlign: "center", marginTop: 12, lineHeight: 1.3 }}>
        The 46th Guards, 1943
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 20, fontWeight: 600, color: "#5a5a5a", textAlign: "center", marginTop: 4 }}>
        Photo: public domain (Wikimedia Commons)
      </div>
    </div>
  </div>
);

const Scene1: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Hook: prajurit Jerman berdiri diam (bob 0) menengadah ketakutan
        ke langit malam; Po-2 jauh melintas + cincin whoosh sepenuhnya 3D. */}
    <ContactShadow x={360} y={700} scale={1.3} />
    <BeanHead x={360} y={700} scale={1.3} kind="german" pose="worried" expr="shock" local={local} />
  </AbsoluteFill>
);

const Scene2: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Resimen diperkenalkan: dua pilot perempuan Soviet di lapangan
        terbang; satu melambai, satu memberi hormat. Keduanya berdiri diam
        (bob 0). Po-2 parkir sepenuhnya 3D di tengah. */}
    <ContactShadow x={120} y={720} scale={1.15} />
    <BeanHead x={120} y={720} scale={1.15} kind="pilot" pose="wave" expr="smile" local={local} />
    <ContactShadow x={700} y={720} scale={1.15} />
    <BeanHead x={700} y={720} scale={1.15} kind="pilot" pose="salute" expr="content" local={local} />
  </AbsoluteFill>
);

const Scene3: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Close-up Po-2 kayu sepenuhnya 3D (motif hero, push-in lambat). */}
  </AbsoluteFill>
);

const Scene4: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Meluncur senyap sepenuhnya 3D: Po-2 melintas, baling-baling MATI. */}
  </AbsoluteFill>
);

const Scene5: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Whoosh + bom jatuh sepenuhnya 3D: lampu sorot, kamp Jerman. */}
  </AbsoluteFill>
);

const Scene6: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Dua prajurit Jerman terjaga di parit (bob 0): satu khawatir
        memegangi kepala, satu murung. Papan penghitung misi 3D di
        belakang parit. */}
    <ContactShadow x={120} y={760} scale={1.1} />
    <BeanHead x={120} y={760} scale={1.1} kind="german" pose="worried" expr="worried" local={local} />
    <ContactShadow x={680} y={760} scale={1.0} />
    <BeanHead x={680} y={760} scale={1.0} kind="german" pose="stand" expr="sad" local={local} />
  </AbsoluteFill>
);

const Scene7: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Peta Front Timur (f1170-1290) tampil lewat MapOverlay; sebelum peta
        buka, kata kunci 23,000 tampil di atas dunia 3D lapangan terbang. */}
  </AbsoluteFill>
);

const Scene8: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Pilot Jerman menunjuk ke Iron Cross besar (3D, tengah frame).
        Berdiri diam (bob 0). */}
    <ContactShadow x={650} y={720} scale={1.15} />
    <BeanHead x={650} y={720} scale={1.15} kind="german" pose="pointL" expr="stern" local={local} />
  </AbsoluteFill>
);

const Scene9: React.FC<{ local: number }> = ({ local }) => {
  // Penutup: matahari terbenam hangat 3D + kata kunci NEVER STOPPED lalu
  // HEROES, lalu foto asli grup resimen (f1700-1800). Satu pilot
  // melambai perpisahan di senja, hilang saat foto asli tampil
  // (local >= 175).
  const show = local < 175;
  return (
    <AbsoluteFill>
      {show && (
        <>
          <ContactShadow x={120} y={700} scale={0.9} />
          <BeanHead x={120} y={700} scale={0.9} kind="pilot" pose="wave" expr="smile" local={local} />
        </>
      )}
    </AbsoluteFill>
  );
};

const SCENES: React.FC<{ local: number }>[] = [
  Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9,
];

const SCENE_SPANS: [number, number][] = [
  [0, 166], [167, 359], [360, 581], [582, 763], [764, 949], [950, 1117], [1118, 1333], [1334, 1524], [1525, 1800],
];

const sceneFromFrame = (frame: number): number => {
  const i = SCENE_SPANS.findIndex(([a, b]) => frame >= a && frame <= b);
  return i < 0 ? 0 : i;
};

const BEAT_LABEL_TEXT: Record<number, string> = {
  0: "1942-1945, Eastern Front",
  1: "June 1942, Eastern Front",
  2: "1942, Eastern Front",
  3: "1942-1945, Eastern Front",
  4: "1942-1945, Eastern Front",
  5: "1942-1945, Eastern Front",
  6: "1942-1945, Eastern Front",
  7: "1942-1945, Eastern Front",
  8: "1943-1945",
};

/** Satu kata kunci BESAR per beat (aturan @tauugaksih): scene -> daftar
 *  kata, local awal tampil, durasi (frame). S7 23,000 tampil sebelum
 *  peta buka (local 0-51, peta f1170 = local 52); S9 HEROES tampil
 *  bersamaan foto f1700 (local 175; kata di top 380, foto di top 560 —
 *  tidak bertabrakan). */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number }[]> = {
  0: [{ word: "NIGHT WITCHES", at: 0, dur: 150, fontSize: 96 }],
  1: [{ word: "ALL WOMEN", at: 0, dur: 150 }],
  2: [{ word: "WOODEN PLANE", at: 0, dur: 150, fontSize: 96 }],
  3: [{ word: "SILENT GLIDE", at: 0, dur: 150, fontSize: 96, top: 640 }],
  4: [{ word: "WHOOSH", at: 0, dur: 150 }],
  5: [{ word: "SLEEPLESS", at: 0, dur: 150 }],
  6: [{ word: "23,000", at: 0, dur: 52 }],
  7: [{ word: "IRON CROSS", at: 0, dur: 150, fontSize: 96 }],
  8: [
    { word: "NEVER STOPPED", at: 0, dur: 150, fontSize: 92 },
    { word: "HEROES", at: 167, dur: 133 },
  ],
};

export const Video24: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showPhoto = frame >= PHOTO_A;
  const showLabel = !showMap && !showPhoto && local < 150;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  // KAMERA LOCKED-OFF (aturan kamera bill 28 Nov): hanya 2 push-in.
  // S1 hook: cepat 1 -> 1.18 dalam 60 frame; S3 Po-2: lambat 1 -> 1.08.
  const zoom =
    scene === 0
      ? interpolate(local, [0, 60], [1, 1.18], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) })
      : scene === 2
        ? interpolate(local, [0, 180], [1, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) })
        : 1;
  const panX = 0;
  const panY = 0;

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bws = BEAT_WORDS[scene] ?? [];
  // Kata kunci disembunyikan saat peta tampil; S9 HEROES sengaja tetap
  // tampil saat foto muncul (kata di top 380, foto di top 560).
  const activeBeatWords = bws.filter((bw) => !showMap && local >= bw.at && local < bw.at + bw.dur);

  const Current = SCENES[scene];
  return (
    <AbsoluteFill style={{ background: "#0e1a2e" }}>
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
