// "Video29": Defenestration of Prague, History Rush #18.
// "A War Started by Throwing People Out a Window."
// 12 adegan (span TERUKUR WhisperX di story.ts), 3 beat, 2 lokasi
// (Kastil Praha + Eropa). 3 tokoh bernama: Martinice, Slavata,
// Fabricius. 23 Mei 1618, jatuh 21 meter, ketiganya selamat.
// Klaim malaikat vs tumpukan kotoran disajikan sebagai KLAIM, bukan
// fakta. Korban perang hanya "millions", tanpa angka pasti.
// KARAKTER: regent Katolik (jubah gelap + topi lebar), lord Protestan
// (pakaian lebih sederhana + topi datar), sekretaris Fabricius
// (jubah biru-abu + topi kecil), prajurit (helm baja), malaikat
// (jubah putih + sayap + halo), kerumunan (tunik polos).
// NADA: serius, akhir muram. GERAK: PREMIUM penuh (MOTION.md —
// cubic-bezier(0.4,0,0.2,1), 350-600 ms, overshoot 0%); komentar
// "ENERGETIC" di story.ts DITIMPA oleh MOTION.md, jangan pakai
// easing bouncy/overshoot. Cerita perang serius tidak boleh memantul.
// KAMERA (aturan kamera bill 28 Nov): LOCKED-OFF; hanya 2 push-in
// (cepat 1->1.16 di hook S1, lambat 1->1.08 ke jendela S11);
// panX = 0, panY = 0. Motif yang diulang: JENDELA (S1 dan S11).
// Palet komplementer KONSISTEN: abu batu dingin #5B6B7A/#2E3A46
// lawan merah-oranye obor #E4572E/#F2A93B.
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3 / Peshtigo / Wojtek).
// TOTAL_FRAMES = 1800. world3d.tsx SUDAH ADA (agen paralel
// motion-effect, 29 Nov 2026 07:43 WIB) — file ini HANYA memakai
// export World3D-nya, tidak menulis ulang dunianya.
import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { KARAOKE } from "./karaoke";
import { World3D } from "./world3d";
import { BEAT_LABELS, MAP_A, MAP_B, PHOTO_A, SHOTS, shotAt } from "./story";

const INK = "#241726"; // plum ink, bean-head canon (v01/toon.ts)
const SKIN = "#ffe2c2";
const SKIN_SHADE = "#f0c09e";
const MOUTH_DARK = "#5a1e28";
const REGENT_DARK = "#2e2a33"; // jubah gelap regent Katolik
const REGENT_TRIM = "#8a2a1a"; // trim merah tua regent
const LORD_BROWN = "#6a4a2a"; // pakaian sederhana lord Protestan
const SECRETARY_BLUE = "#3a4a5c"; // jubah biru-abu sekretaris Fabricius
const SOLDIER_GREY = "#565c68"; // baju besi prajurit
const ANGEL_WHITE = "#f5f2ea"; // jubah putih malaikat
const CROWD_TAN = "#8a7a5a"; // tunik polos kerumunan
const HAT_DARK = "#1f1b22"; // topi lebar regent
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

type CharKind = "regent" | "lord" | "secretary" | "soldier" | "angel" | "crowd";
type CharPose = "stand" | "point" | "pointL" | "walk" | "worried" | "salute" | "wave" | "stop" | "drag" | "fall" | "cheer";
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
}> = ({
  x,
  y,
  scale = 1,
  kind = "crowd",
  pose = "stand",
  expr = "smile",
  local = 0,
  boff = 0,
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
  // (FallingMen: BeanHead x=0, jadi offset harus dilewat prop).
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

  // Lengan: kiri menggantung / mengayun, atau menunjuk ke kiri (pose
  // "pointL" untuk karakter di sisi kanan frame); kanan menggantung,
  // menunjuk, memberi hormat (ke pelipis), melambai, khawatir, atau
  // menolak (pose "stop": tangan kanan terangkat, telapak terbuka).
  // "drag": kedua lengan direntang ke samping (diseret dua orang).
  // "fall"/"cheer": kedua lengan terangkat ke atas (jatuh / bersorak).
  const armLPath =
    pose === "pointL"
      ? "M115,228 Q71,198 49,166"
      : pose === "worried"
        ? "M115,228 Q89,276 85,322"
        : pose === "drag"
          ? "M115,228 Q70,240 42,210"
          : pose === "fall" || pose === "cheer"
            ? "M115,228 Q80,170 66,110"
            : "M115,228 Q101,282 107,336";
  const armLHand: [number, number] = pose === "pointL" ? [49, 166] : pose === "worried" ? [85, 322] : pose === "drag" ? [42, 210] : pose === "fall" || pose === "cheer" ? [66, 110] : [107, 336];
  const armRPath =
    pose === "point"
      ? "M245,228 Q289,198 311,166"
      : pose === "salute"
        ? "M245,228 Q305,175 292,108"
        : pose === "wave"
          ? "M245,228 Q292,190 306,140"
          : pose === "stop"
            ? "M245,228 Q296,176 304,120"
            : pose === "worried"
              ? "M245,228 Q271,276 275,322"
              : pose === "drag"
                ? "M245,228 Q290,240 318,210"
                : pose === "fall" || pose === "cheer"
                  ? "M245,228 Q280,170 294,110"
                  : "M245,228 Q259,282 253,336";
  const armRHand: [number, number] =
    pose === "point" ? [311, 166] : pose === "salute" ? [292, 108] : pose === "wave" ? [306, 140] : pose === "stop" ? [304, 120] : pose === "worried" ? [275, 322] : pose === "drag" ? [318, 210] : pose === "fall" || pose === "cheer" ? [294, 110] : [253, 336];

  const bodyFill =
    kind === "regent"
      ? REGENT_DARK
      : kind === "lord"
        ? LORD_BROWN
        : kind === "secretary"
          ? SECRETARY_BLUE
          : kind === "soldier"
            ? SOLDIER_GREY
            : kind === "angel"
              ? ANGEL_WHITE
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
      <svg width={360} height={520} viewBox="0 0 360 520">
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
        <g transform={`translate(0 ${-liftL})`}>
          <line x1={160} y1={378} x2={pose === "fall" ? 135 : 157} y2={pose === "fall" ? 470 : 490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
          <line x1={160} y1={378} x2={pose === "fall" ? 135 : 157} y2={pose === "fall" ? 470 : 490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
          <rect x={pose === "fall" ? 116 : 138} y={pose === "fall" ? 464 : 484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
        </g>
        <g transform={`translate(0 ${-liftR})`}>
          <line x1={200} y1={378} x2={pose === "fall" ? 225 : 203} y2={pose === "fall" ? 470 : 490} stroke={TROUSER_DARK} strokeWidth={14} strokeLinecap="round" />
          <line x1={200} y1={378} x2={pose === "fall" ? 225 : 203} y2={pose === "fall" ? 470 : 490} stroke={TROUSER} strokeWidth={10} strokeLinecap="round" />
          <rect x={pose === "fall" ? 206 : 184} y={pose === "fall" ? 464 : 484} width={40} height={18} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
        </g>

        {/* badan ramping: kapsul 130x190, outline plum */}
        <path
          d="M180,198 C220,198 245,228 245,286 C245,340 220,388 180,388 C140,388 115,340 115,286 C115,228 140,198 180,198 Z"
          fill={bodyFill}
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        {/* regent: ikat pinggang merah tua + rantai emas + kerah putih */}
        {kind === "regent" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill={REGENT_TRIM} stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill={AMBER} stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill={AMBER} stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill={AMBER} stroke={INK} strokeWidth={2.5} />
            <path d="M150,202 L180,224 L210,202 L210,214 L180,232 L150,214 Z" fill="#f5f2ea" stroke={INK} strokeWidth={3} />
            <path d={`M 132 252 Q 180 282 228 252`} fill="none" stroke={AMBER} strokeWidth={5} strokeLinecap="round" />
            <circle cx={180} cy={272} r={7} fill={AMBER} stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* lord: ikat pinggang tali + kancing kayu + saku dada */}
        {kind === "lord" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#8a7a5a" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#8a7a5a" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#8a7a5a" stroke={INK} strokeWidth={2.5} />
            <rect x={132} y={232} width={30} height={24} rx={4} fill="#b8b09a" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* secretary: ikat pinggang gelap + segel lilin merah di dada */}
        {kind === "secretary" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#141c30" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <circle cx={180} cy={252} r={4} fill="#8a7a5a" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#8a7a5a" stroke={INK} strokeWidth={2.5} />
            <circle cx={214} cy={246} r={10} fill="#c23a12" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* soldier: pelat dada baja + sabuk kulit */}
        {kind === "soldier" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#2a1e10" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#c9c9c9" stroke={INK} strokeWidth={2.5} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.45} />
            <rect x={132} y={232} width={96} height={60} rx={8} fill="#6a6f76" stroke={INK} strokeWidth={3} opacity={0.55} />
            <circle cx={180} cy={252} r={4} fill="#c9c9c9" stroke={INK} strokeWidth={2.5} />
            <circle cx={180} cy={296} r={4} fill="#c9c9c9" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* angel: jubah putih polos + tali emas */}
        {kind === "angel" && (
          <>
            <rect x={122} y={352} width={116} height={12} rx={5} fill={AMBER} stroke={INK} strokeWidth={3} />
            <line x1={180} y1={206} x2={180} y2={344} stroke={INK} strokeWidth={3} opacity={0.3} />
          </>
        )}
        {/* crowd: ikat pinggang tali polos */}
        {kind === "crowd" && (
          <>
            <rect x={122} y={352} width={116} height={16} rx={5} fill="#6a5a42" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={360} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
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

        {/* topi per kind: regent topi lebar gelap + pita merah;
            lord topi datar cokelat; secretary topi kecil gelap;
            soldier helm baja (kubah); angel halo emas (bukan topi);
            crowd tanpa topi (rambut gelap). */}
        {kind === "regent" && (
          <>
            <ellipse cx={180} cy={52} rx={112} ry={12} fill={HAT_DARK} stroke={INK} strokeWidth={4} />
            <path d="M118,52 C118,18 146,8 180,8 C214,8 242,18 242,52 L242,56 L118,56 Z" fill="#2a2a30" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <line x1={122} y1={44} x2={238} y2={44} stroke={REGENT_TRIM} strokeWidth={5} />
          </>
        )}
        {kind === "lord" && (
          <>
            <ellipse cx={180} cy={52} rx={104} ry={11} fill="#4a3826" stroke={INK} strokeWidth={4} />
            <path d="M126,52 C126,24 150,14 180,14 C210,14 234,24 234,52 L234,56 L126,56 Z" fill="#5a4632" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </>
        )}
        {kind === "secretary" && (
          <>
            <ellipse cx={180} cy={52} rx={96} ry={10} fill="#1f1b22" stroke={INK} strokeWidth={4} />
            <path d="M132,52 C132,28 154,18 180,18 C206,18 228,28 228,52 L228,56 L132,56 Z" fill="#2a2a30" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </>
        )}
        {kind === "soldier" && (
          <path d="M96,58 C96,10 130,2 180,2 C230,2 264,10 264,58 L264,62 L96,62 Z" fill="#8a8f96" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        )}
        {kind === "angel" && (
          <>
            <ellipse cx={180} cy={8} rx={42} ry={8} fill="none" stroke={AMBER} strokeWidth={7} />
            <ellipse cx={180} cy={8} rx={42} ry={8} fill="none" stroke={INK} strokeWidth={2} />
          </>
        )}
        {kind === "crowd" && (
          <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill="#3a2a1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        )}
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}
        {/* regent: janggut pendek gelap di bawah mulut */}
        {kind === "regent" && (
          <path d="M162,168 Q180,196 198,168 Q194,182 180,184 Q166,182 162,168 Z" fill="#3a2a2a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        )}
        {/* angel: sayap putih di belakang badan */}
        {kind === "angel" && (
          <>
            <path d="M118,240 C70,190 60,140 78,110 C100,140 118,180 126,230 Z" fill="#ffffff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M242,240 C290,190 300,140 282,110 C260,140 242,180 234,230 Z" fill="#ffffff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </>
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

/** Pil nama (S3): nama regent di layar, huruf kapital tebal, masuk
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

/** Label klaim (S6): "CATHOLICS SAID" / "PROTESTANTS SAID" — kata
 *  "SAID" menegaskan keduanya klaim, bukan fakta. */
const ClaimLabel: React.FC<{ x: number; y: number; text: string; local: number; delay?: number }> = ({ x, y, text, local, delay = 0 }) => {
  const t = Math.max(0, local - delay);
  const enter = interpolate(t, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translateY(${(1 - enter) * 20}px)`,
        opacity: enter,
        fontFamily: "Poppins, sans-serif",
        fontWeight: 900,
        fontSize: 38,
        letterSpacing: 2,
        color: "#ffffff",
        textShadow: OUTLINE,
        whiteSpace: "nowrap",
        zIndex: 6,
      }}
    >
      {text}
    </div>
  );
};

/** Teks twist S11: dua baris reveal bertahap (baris 2 +45 frame),
 *  PREMIUM 350 ms tiap baris. */
const TwistText: React.FC<{ local: number }> = ({ local }) => {
  const r1 = interpolate(local, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  const r2 = interpolate(local, [45, 57], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  const line = (opacity: number, text: string) => (
    <div
      style={{
        opacity,
        fontFamily: "Poppins, sans-serif",
        fontWeight: 900,
        fontSize: 84,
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
    <div style={{ position: "absolute", top: 700, left: 0, width: 1080, zIndex: 6 }}>
      {line(r1, "THREE MEN FELL.")}
      {line(r2, "MILLIONS DID NOT.")}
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
        A War Started by Throwing People Out a Window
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

/** Shot peta (S8, f1290-1385): Bohemia di Kekaisaran Romawi Suci +
 *  Eropa — Praha ditandai bintang, panah menyebar ke utara (bantuan
 *  Protestan) dan selatan (tentara Katolik); caption bawah
 *  "BOHEMIA IN THE HOLY ROMAN EMPIRE". Palet ikut pasangan
 *  komplementer: darat abu-batu lawan panah merah-oranye obor. */
const MapOverlay: React.FC<{ local?: number }> = ({ local = 0 }) => {
  // Panah menyebar stagger 80 ms (MOTION.md S8), PREMIUM tanpa overshoot.
  const arrowIn = (delay: number) =>
    interpolate(local - delay, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  return (
    <div style={{ position: "absolute", top: 180, left: 40, width: 1000, height: 1180, zIndex: 4 }}>
      <svg width={1000} height={1180} viewBox="0 0 1080 1180" style={{ display: "block" }}>
        <rect x={0} y={0} width={1080} height={1180} rx={18} fill="#f5f2ea" stroke="#241726" strokeWidth={5} />
        <text x={540} y={62} fontSize={34} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">BOHEMIA IN THE HOLY ROMAN EMPIRE</text>
        {/* Eropa: darat abu-batu; tanpa laut di tengah peta supaya
            label PROTESTANT/CATHOLIC EUROPE tidak jatuh di atas air. */}
        <rect x={60} y={100} width={960} height={960} fill="#d8d2c2" stroke="#241726" strokeWidth={4} />
        {/* Kekaisaran Romawi Suci (garis putus-putus) */}
        <rect x={180} y={220} width={720} height={560} fill="#c7b89a" stroke="#241726" strokeWidth={4} strokeDasharray="18 12" />
        <text x={540} y={270} fontSize={30} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">HOLY ROMAN EMPIRE</text>
        {/* Bohemia (tengah, merah-oranye) */}
        <path d="M420,420 L660,420 L700,540 L640,660 L460,660 L400,540 Z" fill="#e4572e" stroke="#241726" strokeWidth={5} strokeLinejoin="round" />
        <text x={550} y={530} fontSize={40} fontWeight={900} fill="#ffffff" textAnchor="middle" fontFamily="Poppins, sans-serif">BOHEMIA</text>
        {/* Praha: bintang emas (label di atas tepi poligon) */}
        <path d={starPath(500, 470, 26, 11)} fill="#f2a93b" stroke="#241726" strokeWidth={4} strokeLinejoin="round" />
        <text x={390} y={400} fontSize={26} fontWeight={900} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">PRAGUE</text>
        {/* label arah: Wina / Eropa Protestan (utara) / Eropa Katolik (selatan) */}
        <text x={740} y={840} fontSize={26} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">VIENNA</text>
        <text x={540} y={168} fontSize={26} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">PROTESTANT EUROPE</text>
        <text x={540} y={1005} fontSize={26} fontWeight={800} fill="#241726" textAnchor="middle" fontFamily="Poppins, sans-serif">CATHOLIC EUROPE</text>
        {/* panah menyebar dari Bohemia */}
        <g opacity={arrowIn(0)}>
          <path d="M500,420 L500,300" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" />
          <path d="M485,330 L500,300 L515,330" fill="none" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g opacity={arrowIn(3)}>
          <path d="M660,470 L790,420" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" />
          <path d="M760,410 L790,420 L762,442" fill="none" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g opacity={arrowIn(6)}>
          <path d="M440,470 L310,420" stroke="#2e3a46" strokeWidth={10} strokeLinecap="round" />
          <path d="M340,410 L310,420 L338,442" fill="none" stroke="#2e3a46" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g opacity={arrowIn(9)}>
          <path d="M560,660 L620,760" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" />
          <path d="M600,738 L620,760 L642,740" fill="none" stroke="#c23a12" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* caption bawah */}
        <rect x={180} y={1090} width={720} height={64} rx={32} fill="#2e3a46" stroke="#241726" strokeWidth={4} />
        <text x={540} y={1132} fontSize={32} fontWeight={900} fill="#ffffff" textAnchor="middle" fontFamily="Poppins, sans-serif">A REVOLT BECOMES A WAR</text>
      </svg>
      <div style={{ textAlign: "center", marginTop: 8, fontFamily: "Poppins, sans-serif", fontSize: 20, color: "#cfe3f2", opacity: 0.6 }}>Not to scale</div>
    </div>
  );
};

/** Frame ukiran domain publik (S10, f1494-1599): ukiran Matthaus
 *  Merian tentang defenestrasi (Theatrum Europaeum, abad ke-17).
 *  File: studio/public/defenestration-merian.jpg (1530x1112).
 *  Label jujur "Engraving of the defenestration, 1618" — BUKAN foto,
 *  karena tidak ada foto sezaman dari 1618. */
const PhotoFrame: React.FC = () => (
  <div style={{ position: "absolute", top: 520, left: 90, width: 900, zIndex: 4, transform: "rotate(-1.5deg)" }}>
    <div style={{ background: "#f5f2ea", padding: 16, paddingBottom: 10, boxShadow: "0 12px 32px rgba(0,0,0,0.45)", borderRadius: 6 }}>
      <img src={staticFile("defenestration-merian.jpg")} alt="Engraving of the defenestration of Prague, 1618" style={{ width: "100%", display: "block", borderRadius: 3 }} />
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 30, fontWeight: 700, color: "#241726", textAlign: "center", marginTop: 12, lineHeight: 1.3 }}>
        Engraving of the defenestration, 1618
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 20, fontWeight: 600, color: "#5a5a5a", textAlign: "center", marginTop: 4 }}>
        Engraving: Matthaus Merian, public domain
      </div>
    </div>
  </div>
);

/** Tiga figur DILEMPAR dari jendela (S1/S4) — DIBANGUN ULANG 29 Nov 2026
 *  (keluhan bill: adegan lama tidak kebaca seperti dilempar, figur
 *  tegak lurus melayang di depan "pintu"). Sekarang: badan MIRING
 *  BESAR sejak keluar jendela dan makin miring saat jatuh (tumbling,
 *  sampai ~60 derajat), melebar ke samping (dilempar ke arah berbeda),
 *  dan baru mereda ke condong kecil setelah mendarat (linglung).
 *  startY = di ambang jendela (bukan di langit-langit frame).
 *  x = posisi horizontal, delay = stagger.
 *  Mode headDown (S4 saja, perbaikan 29 Nov 2026 — keluhan bill di
 *  still_650: di S4 ketiganya kebaca NAIK LAGI karena masih di
 *  ketinggian ambang jendela seperti S1, susunan diagonalnya naik ke
 *  kanan). headDown: jatuh head-down (kepala jelas di bawah kaki,
 *  ~150 derajat, pivot tengah) dan startY sudah di bawah ambang sejak
 *  awal shot — di frame 650 kepala ketiganya ratusan px di bawah
 *  ambang jendela, kaki ke atas, jatuhnya tidak ambigu. Tanpa settle:
 *  mereka mendarat head-down dan diam begitu sampai hard cut ke S5
 *  (settle 150 derajat ke tegak di atas tanah akan kebaca seperti
 *  berputar, bug). */
const FallingMen: React.FC<{
  local: number;
  startY: number;
  endY: number;
  scale?: number;
  /** S4 saja: jatuh head-down, pivot tengah, easing linear. */
  headDown?: boolean;
  /** Akhir span jatuh (frame lokal). Default 110 (S1). */
  fallSpan?: number;
}> = ({ local, startY, endY, scale = 0.8, headDown = false, fallSpan = 110 }) => {
  // Tiga orang dilempar SATU-SATU (sesuai naskah: Fabricius "went
  // after them"): jarak x lebar (250 px), ketinggian awal berbeda
  // (dy +40/0/-40) dan stagger 12 frame — di tiap frame ketiganya
  // ada di ketinggian berbeda (kaskade), bukan menumpuk di satu titik.
  const men: { x: number; kind: CharKind; delay: number; rot: number; dy: number }[] = headDown
    ? [
        { x: 300, kind: "regent", delay: 0, rot: 148, dy: 40 },
        { x: 500, kind: "regent", delay: 14, rot: 158, dy: 0 },
        { x: 720, kind: "secretary", delay: 28, rot: 138, dy: -40 },
      ]
    : [
        { x: 250, kind: "regent", delay: 0, rot: -32, dy: 40 },
        { x: 500, kind: "regent", delay: 14, rot: 16, dy: 0 },
        { x: 740, kind: "secretary", delay: 28, rot: 38, dy: -40 },
      ];
  return (
    <>
      {men.map((m, i) => {
        const t = Math.max(0, local - m.delay);
        // S4 headDown: linear (jatuh sudah berjalan sejak awal shot;
        // ease-in quad bikin mereka seperti melayang diam di udara).
        const fall = interpolate(t, [0, fallSpan], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: headDown ? Easing.linear : Easing.in(Easing.quad) });
        const y = startY + m.dy + (endY - startY - m.dy) * fall;
        // Miring besar sejak keluar jendela, makin miring saat jatuh
        // (tumbling); setelah mendarat (t > fallSpan) mereda ke condong
        // kecil selama 25 frame (PREMIUM, tanpa overshoot). headDown:
        // tanpa settle, tetap head-down sampai hard cut ke S5.
        const settle = headDown
          ? 0
          : interpolate(t, [fallSpan, fallSpan + 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
        const lean = Math.sign(m.rot) * 10;
        // headDown: rot dasar sudah ~150 derajat (kepala di bawah),
        // tumbling +12 derajat selama jatuh (semua rot headDown
        // positif, tidak pakai sign).
        const rot = (m.rot + (headDown ? 12 : Math.sign(m.rot) * 14) * fall) * (1 - settle) + lean * settle;
        // Melebar ke samping saat jatuh (dilempar ke arah berbeda).
        const dx = (i - 1) * 24 * fall;
        return (
          <div key={i}>
            {/* bayangan kontak di titik pendaratan (sudah di tanah
                sejak frame 0 — bayangan tubuh yang sedang jatuh). */}
            <ContactShadow x={m.x + (i - 1) * 24} y={endY} scale={scale} />
            <div
              style={{
                position: "absolute",
                left: m.x + dx,
                top: y,
                transform: `rotate(${rot}deg)`,
                // headDown: pivot HARUS dalam px (tengah figur
                // terskala). Div luar ini 0x0 (anak BeanHead
                // position:absolute, tidak mengembang), jadi "50%
                // 50%" jatuh di pojok kiri-atas dan figur berputar
                // di tempat yang salah — itu yang bikin still_650
                // pertama tetap di depan jendela + terpotong tepi.
                transformOrigin: headDown ? `${180 * scale}px ${260 * scale}px` : "50% 30%",
              }}
            >
              <BeanHead x={0} y={0} scale={scale} kind={m.kind} pose="fall" expr="shock" local={local} boff={6 + i * 17} />
            </div>
          </div>
        );
      })}
    </>
  );
};

const Scene1: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Hook: jendela kastil malam (3D) + tiga orang DILEMPAR dari
        ambang jendela (startY 480 = di dalam bukaan jendela). */}
    <FallingMen local={local} startY={480} endY={950} scale={0.8} />
  </AbsoluteFill>
);

const Scene2: React.FC<{ local: number }> = ({ local }) => {
  // Kastil Praha (3D): para lord Protestan berbaris ke gerbang,
  // aturan jalan bill: kaki kanan lalu kiri bergantian ke atas,
  // badan maju (x bertambah dengan local), tanpa goyang lateral.
  // Lord ketiga lebih kecil/jauh (scale 0.8) supaya ketiganya tetap
  // di dalam frame sampai akhir adegan. Ketiganya drift 0.35
  // px/frame (sama) supaya jarak antar kepala tetap: x3=700+0.25
  // masih menabrak kepala lord2 (jarak pusat 127 px, perlu 173 px).
  // Start x=100/460/715: jarak pusat kepala 360/192 px, aman.
  const x1 = 100 + local * 0.35;
  const x2 = 460 + local * 0.35;
  const x3 = 715 + local * 0.35;
  return (
    <AbsoluteFill>
      <ContactShadow x={x1} y={775} scale={1.15} />
      <BeanHead x={x1} y={775} scale={1.15} kind="lord" pose="walk" expr="stern" local={local} />
      <ContactShadow x={x2} y={775} scale={1.15} />
      <BeanHead x={x2} y={775} scale={1.15} kind="lord" pose="walk" expr="angry" local={local + 6} />
      <ContactShadow x={x3} y={825} scale={0.8} />
      <BeanHead x={x3} y={825} scale={0.8} kind="lord" pose="walk" expr="stern" local={local + 3} />
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Ruang sidang: dua regent diseret ke jendela oleh para lord;
        Thurn menunjuk ke jendela. Pill nama stagger 100 ms.
        Empat tokoh skala 0.8 (kotak 288 px) supaya badan tidak saling
        menabrak dan tidak ada yang terpotong tepi frame; pill di
        tengah di atas kepala regent (pusat kepala x=414 / x=674). */}
    <ContactShadow x={20} y={900} scale={0.8} />
    <BeanHead x={20} y={900} scale={0.8} kind="lord" pose="point" expr="angry" local={local} />
    <ContactShadow x={270} y={900} scale={0.8} />
    <BeanHead x={270} y={900} scale={0.8} kind="regent" pose="drag" expr="shock" local={local} />
    <ContactShadow x={530} y={900} scale={0.8} />
    <BeanHead x={530} y={900} scale={0.8} kind="regent" pose="drag" expr="worried" local={local} />
    <ContactShadow x={790} y={900} scale={0.8} />
    <BeanHead x={790} y={900} scale={0.8} kind="lord" pose="pointL" expr="angry" local={local} />
    <NamePill x={210} y={800} text="MARTINICE" local={local} delay={10} />
    <NamePill x={580} y={800} text="SLAVATA" local={local} delay={13} />
  </AbsoluteFill>
);

const Scene4: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Lemparan: tiga orang DILEMPAR 21 meter dari jendela — mode
        headDown (perbaikan 29 Nov 2026, still_650): startY 650 =
        sudah di bawah ambang sejak awal shot (kontinuitas dari S1,
        tidak balik ke jendela lagi), jatuh head-down ~150 derajat,
        kepala jauh di bawah ambang di frame 650. Satu lord di kiri
        (x=10, digeser dari 80 supaya sepatu orang jatuh tidak
        menyentuh kepalanya) menunjuk ke arah mereka; lord kedua di
        kanan DIHAPUS (kotaknya keluar frame dan menabrak figur jatuh
        ketiga). */}
    <FallingMen local={local} startY={650} endY={910} scale={0.85} headDown fallSpan={120} />
    <ContactShadow x={10} y={850} scale={1.0} />
    <BeanHead x={10} y={850} scale={1.0} kind="lord" pose="point" expr="angry" local={local} />
  </AbsoluteFill>
);

const Scene5: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Ketiganya berdiri di bawah di halaman kastil. Kerumunan
        DIHAPUS dari adegan ini: dua anggota kerumunan "di belakang"
        (x=200/780, y=700) kepalanya menumpuk tepat di atas kepala
        para penyintas sehingga terbaca seperti kepala kedua. */}
    {[0, 1, 2].map((i) => {
      const rise = interpolate(local - i * 5, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
      const xs = [60, 380, 700];
      const kinds: CharKind[] = ["regent", "regent", "secretary"];
      return (
        <div key={i}>
          <ContactShadow x={xs[i]} y={775} scale={1.0} />
          <div style={{ position: "absolute", left: xs[i], top: 775 + (1 - rise) * 60, opacity: rise }}>
            <BeanHead x={0} y={0} scale={1.0} kind={kinds[i]} pose="stand" expr="amazed" local={local} />
          </div>
        </div>
      );
    })}
  </AbsoluteFill>
);

const Scene6: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Split dua klaim: kiri malaikat di awan emas, kanan tumpukan
        kotoran dengan lalat (3D). Keduanya KLAIM — label "SAID".
        Regent DIHAPUS dari sisi kanan: badannya menutupi tumpukan
        (still_1000 — heap hanya terlihat sepotong di tepi kanan).
        Sisi kanan sekarang hanya heap + lalat, simetris dengan
        malaikat di kiri. */}
    <ContactShadow x={150} y={800} scale={1.1} />
    <BeanHead x={150} y={800} scale={1.1} kind="angel" pose="stand" expr="content" local={local} />
    <ClaimLabel x={180} y={560} text="CATHOLICS SAID" local={local} delay={6} />
    <ClaimLabel x={650} y={560} text="PROTESTANTS SAID" local={local} delay={9} />
  </AbsoluteFill>
);

const Scene7: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Pemberontakan: panji Bohemia naik di tiang (3D, raise),
        pembawa panji + kerumunan bersorak. */}
    <ContactShadow x={420} y={725} scale={1.25} />
    <BeanHead x={420} y={725} scale={1.25} kind="lord" pose="cheer" expr="angry" local={local} />
    <ContactShadow x={120} y={825} scale={1.05} />
    <BeanHead x={120} y={825} scale={1.05} kind="crowd" pose="cheer" expr="laugh" local={local} />
    <ContactShadow x={700} y={825} scale={1.05} />
    <BeanHead x={700} y={825} scale={1.05} kind="crowd" pose="cheer" expr="angry" local={local} />
  </AbsoluteFill>
);

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // Tentara berbaris (aturan jalan: kaki bergantian ke atas, badan
  // maju dengan x bertambah) + peta f1290-1385 (MapOverlay di Video29,
  // bukan di sini). Tentara hanya terlihat local 0-103 (sebelum peta),
  // jadi drift 0.4 px/frame cukup dan ketiganya tetap di frame.
  const x1 = 80 + local * 0.4;
  const x2 = 380 + local * 0.4;
  const x3 = 660 + local * 0.4;
  return (
    <AbsoluteFill>
      <ContactShadow x={x1} y={750} scale={1.1} />
      <BeanHead x={x1} y={750} scale={1.1} kind="soldier" pose="walk" expr="stern" local={local} />
      <ContactShadow x={x2} y={750} scale={1.1} />
      <BeanHead x={x2} y={750} scale={1.1} kind="soldier" pose="walk" expr="stern" local={local + 6} />
      <ContactShadow x={x3} y={750} scale={1.0} />
      <BeanHead x={x3} y={750} scale={1.0} kind="soldier" pose="walk" expr="stern" local={local + 3} />
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = ({ local }) => {
  // Montase perang: desa terbakar (3D) + tentara berbaris menembus
  // asap di senja gelap. Tentara maju (x bertambah); warga cemas
  // berdiri di kanan (x=740 skala 0.9 supaya kotaknya di frame).
  const x1 = 120 + local * 0.4;
  const x2 = 480 + local * 0.4;
  return (
    <AbsoluteFill>
      <ContactShadow x={x1} y={750} scale={1.1} />
      <BeanHead x={x1} y={750} scale={1.1} kind="soldier" pose="walk" expr="stern" local={local} />
      <ContactShadow x={x2} y={750} scale={1.1} />
      <BeanHead x={x2} y={750} scale={1.1} kind="soldier" pose="walk" expr="stern" local={local + 6} />
      <ContactShadow x={740} y={750} scale={0.9} />
      <BeanHead x={740} y={750} scale={0.9} kind="crowd" pose="worried" expr="sad" local={local} />
    </AbsoluteFill>
  );
};

const Scene10: React.FC<{ local: number }> = () => (
  <AbsoluteFill>
    {/* Frame ukiran Merian (PhotoFrame di Video29, bukan di sini). */}
  </AbsoluteFill>
);

const Scene11: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* Jendela kosong lagi (3D, motif berulang) + teks twist
        reveal bertahap. Gagak di ambang (siluet kecil, diam). */}
    <div style={{ position: "absolute", left: 730, top: 1150, zIndex: 3 }}>
      <svg width={90} height={60} viewBox="0 0 90 60">
        <ellipse cx={45} cy={42} rx={28} ry={14} fill="#14141a" />
        <circle cx={68} cy={26} r={11} fill="#14141a" />
        <path d="M78,24 L90,28 L78,32 Z" fill="#14141a" />
        <path d="M20,48 L4,58 L22,54 Z" fill="#14141a" />
        <circle cx={71} cy={24} r={2.5} fill="#f2a93b" />
      </svg>
    </div>
    <TwistText local={local} />
  </AbsoluteFill>
);

const Scene12: React.FC<{ local: number }> = ({ local }) => (
  <AbsoluteFill>
    {/* End card: ketiganya HIDUP berdiri di bawah jendela (callback
        hook S1, "Three men fell. Millions did not.") + judul
        History Rush di atas. Pola S5 (regent/regent/secretary,
        pose stand, expr amazed, rise bertahap). */}
    {[0, 1, 2].map((i) => {
      const rise = interpolate(local - i * 5, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
      const xs = [60, 380, 700];
      const kinds: CharKind[] = ["regent", "regent", "secretary"];
      return (
        <div key={i}>
          <ContactShadow x={xs[i]} y={1150} scale={1.0} />
          <div style={{ position: "absolute", left: xs[i], top: 1150 + (1 - rise) * 60, opacity: rise }}>
            <BeanHead x={0} y={0} scale={1.0} kind={kinds[i]} pose="stand" expr="amazed" local={local} />
          </div>
        </div>
      );
    })}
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

/** SATU kata kunci BESAR per beat (aturan @tauugaksih): scene -> kata,
 *  local awal tampil, durasi (frame). S3 tidak punya kata besar
 *  (pill nama MARTINICE/SLAVATA gantinya); S6 dua kata (ANGELS? /
 *  DUNG?) di kiri-kanan; S10 ukiran (label foto gantinya); S11 teks
 *  twist (TwistText gantinya); S12 end card.
 *  S1/S4 pakai top 200 + fontSize 84: kata di top default 380 menabrak
 *  wajah figur jatuh (still_30, still_650) — kepala jatuh mulai y=300. */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number }> = {
  0: { word: "OUT THE WINDOW", at: 0, dur: 120, fontSize: 84, top: 200 },
  1: { word: "PRAGUE 1618", at: 0, dur: 120, fontSize: 100 },
  3: { word: "21 METRES", at: 0, dur: 120, fontSize: 84, top: 200 },
  4: { word: "THEY LIVED", at: 0, dur: 110 },
  6: { word: "BOHEMIA RISES", at: 0, dur: 100, fontSize: 96 },
  7: { word: "WAR SPREADS", at: 0, dur: 100 },
  8: { word: "THIRTY YEARS", at: 0, dur: 100, fontSize: 100 },
};

export const Video29: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const showMap = frame >= MAP_A && frame < MAP_B;
  const showPhoto = frame >= PHOTO_A && scene === 9;
  const showLabel = !showMap && !showPhoto && local < 150;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  // KAMERA LOCKED-OFF (aturan kamera bill 28 Nov): hanya 2 push-in.
  // S1 hook: cepat 1 -> 1.16 dalam 60 frame; S11 jendela: lambat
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
  // Kata kunci S8 (WAR SPREADS) disembunyikan saat peta tampil
  // (peta f1290-1385, kata hanya local 0-99 = f1186-1285, tidak
  // bertabrakan); S6 dua kata kiri-kanan, bukan satu BeatWord.
  const showBeatWord = !!bw && !showMap && !showPhoto && local >= bw.at && local < bw.at + bw.dur;

  const Current = SCENES[scene];
  return (
    <AbsoluteFill style={{ background: "#141a28" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, transformOrigin: "50% 55%" }}>
        <World3D scene={scene} local={local} />
        {!showMap && !showPhoto && <Current local={local} />}
        {showMap && <MapOverlay local={frame - MAP_A} />}
        {showPhoto && <PhotoFrame />}
      </div>
      {showLabel && label && <DateLabel text={label} />}
      {showBeatWord && bw && <BeatWord word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} />}
      {scene === 5 && !showMap && (
        <>
          <BeatWord word="ANGELS?" local={local} top={300} fontSize={64} left={110} width={480} />
          <BeatWord word="DUNG?" local={local} top={300} fontSize={64} left={580} width={480} />
        </>
      )}
      {phrase && <KaraokeText phrase={phrase.phrase} />}
    </AbsoluteFill>
  );
};
