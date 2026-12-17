// "Video32": YANG IKUT PULANG (video test, 60 detik, horor Indonesia).
// Ardi pulang jam 02:13, suara memanggil pakai suara ibu, pesan nenek,
// bisikan di telinga, kabur, ibu bertanya, hantu muncul di belakang.
// 8 adegan (span TERUKUR WhisperX di story.ts), 2 lokasi (jalan sawah
// + rumah Ardi). Teks layar Bahasa Indonesia.
// KARAKTER (CHARACTER-SHEET.md): Ardi (hoodie abu gelap, rambut messy,
// motor merah), Ibu (sanggul, batik coklat), Nenek (sanggul abu,
// kebaya), Hantu (rambut hitam sangat panjang, wajah pucat, baju putih
// kotor, jari panjang).
// NADA: horor lambat-tegang. GERAK: PREMIUM lambat (MOTION.md —
// cubic-bezier(0.4,0,0.2,1), 350-600 ms, overshoot 0%). Tanpa pantulan.
// KAMERA (aturan kamera bill 28 Nov): LOCKED-OFF; hanya 2 push-in
// (cepat 1->1.14 di hook S1, lambat 1->1.08 ke hantu S8);
// panX = 0, panY = 0. Motif yang diulang: SPION MOTOR (S1/S4/S5) +
// JENDELA (S6/S7/S8).
// Palet komplementer KONSISTEN: biru malam dingin lawan kuning hangat
// lampu teras.
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 46px,
// maxWidth 920, bottom 430 (spesifikasi Lustig v3 / Peshtigo / Wojtek).
// TOTAL_FRAMES = 1800. world3d.tsx dunia malam sawah + rumah Jawa.
import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { KARAOKE } from "./karaoke";
import { World3D } from "./world3d";
import { BEAT_LABELS, BLACK_AT, SHOTS, shotAt } from "./story";

const INK = "#241726"; // plum ink, bean-head canon (v01/toon.ts)
const SKIN = "#ffe2c2";
const SKIN_SHADE = "#f0c09e";
const MOUTH_DARK = "#5a1e28"; // jubah gelap regent Katolik // trim merah tua regent // pakaian sederhana lord Protestan // jubah biru-abu sekretaris Fabricius // baju besi prajurit // jubah putih malaikat
const CROWD_TAN = "#8a7a5a"; // tunik polos kerumunan // topi lebar regent
const TROUSER = "#4a3826";
const TROUSER_DARK = "#33261a";
const BOOT = "#3a2a1a";
// Easing PREMIUM (MOTION.md): cubic-bezier(0.4,0,0.2,1), overshoot 0%.
const PREMIUM = Easing.bezier(0.4, 0, 0.2, 1);

type CharKind = "ardi" | "ibu" | "nenek" | "hantu" | "crowd";
type CharPose = "stand" | "point" | "pointL" | "reachL" | "walk" | "worried" | "salute" | "wave" | "stop" | "drag" | "fall" | "cheer";
type Expr = "amazed" | "stern" | "worried" | "shock" | "frozen" | "star" | "smile" | "content" | "sad" | "angry" | "laugh";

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
  /** Jendela frame lokal saat karakter ini BERBICARA (dialog saja).
   *  Di luar jendela, mulut = bentuk tetap ekspresi. Di dalam jendela,
   *  mulut buka-tutup ~5 Hz. Narasi: jangan isi prop ini. */
  speak?: [number, number];
}> = ({
  x,
  y,
  scale = 1,
  kind = "crowd",
  pose = "stand",
  expr = "smile",
  local = 0,
  boff = 0,
  speak,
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
    if (kind === "hantu") {
      // Mata hantu DIPERBESAR (dulu rx 13, kebaca titik hitam imut):
      // mata hitam besar + titik merah jelas + cekung gelap di bawah.
      return (
        <>
          <ellipse cx={EX} cy={EY} rx={19} ry={23} fill="#0a0a0a" />
          <ellipse cx={EX2} cy={EY} rx={19} ry={23} fill="#0a0a0a" />
          <circle cx={EX} cy={EY - 2} r={4.5} fill="#c23a12" />
          <circle cx={EX2} cy={EY - 2} r={4.5} fill="#c23a12" />
          <path d={`M ${EX - 12} ${EY + 26} Q ${EX} ${EY + 32} ${EX + 12} ${EY + 26}`} fill="none" stroke="#8a8a86" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
          <path d={`M ${EX2 - 12} ${EY + 26} Q ${EX2} ${EY + 32} ${EX2 + 12} ${EY + 26}`} fill="none" stroke="#8a8a86" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
        </>
      );
    }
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
      case "shock":
      case "frozen": {
        const r = expr === "shock" || expr === "frozen" ? 17 : 15;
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
      case "frozen":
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
  // Tidak ada animasi mulut mengikuti narasi. PENGECUALIAN (bill 29 Nov):
  // pas DIALOG, HANYA mulut pembicara yang bergerak (prop speak), yang
  // lain diam. Buka-tutup ~5 Hz (periode 6 frame) selama jendela dialog.
  const mouth = () => {
    const speaking = speak !== undefined && local >= speak[0] && local <= speak[1];
    const jaw = 0.35 + 0.65 * Math.abs(Math.sin((local * Math.PI) / 6));
    if (speaking) {
      if (kind === "hantu") {
        return <ellipse cx={MX} cy={MY + 4} rx={13} ry={19 * jaw} fill="#1a0a0a" stroke={INK} strokeWidth={3} />;
      }
      return <ellipse cx={MX} cy={MY + 2} rx={13} ry={4 + 12 * jaw} fill={MOUTH_DARK} stroke={INK} strokeWidth={3} />;
    }
    if (kind === "hantu") {
      // Mulut hantu DIPERBESAR (dulu rx 9 ry 13, kebaca titik kecil):
      // mulut gelap besar, seram, bukan imut.
      return <ellipse cx={MX} cy={MY + 4} rx={13} ry={19} fill="#1a0a0a" stroke={INK} strokeWidth={3} />;
    }
    switch (expr) {
      case "frozen":
        // Membeku kaget TAPI mulut TERTUTUP (S14: Ardi + ibu diam saat
        // hantu bicara; mulut "O" shock kebaca sedang bicara).
        return <path d={`M ${MX - 13} ${MY + 2} L ${MX + 13} ${MY + 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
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


  // Lengan: kiri menggantung / mengayun, atau menunjuk ke kiri (pose
  // "pointL" untuk karakter di sisi kanan frame); kanan menggantung,
  // menunjuk, memberi hormat (ke pelipis), melambai, khawatir, atau
  // menolak (pose "stop": tangan kanan terangkat, telapak terbuka).
  // "drag": kedua lengan direntang ke samping (diseret dua orang).
  // "fall"/"cheer": kedua lengan terangkat ke atas (jatuh / bersorak).
  const armLPath =
    pose === "pointL"
      ? "M115,228 Q71,198 49,166"
      : pose === "reachL"
        ? "M115,228 Q88,246 70,238"
      : pose === "worried"
        ? "M115,228 Q89,276 85,322"
        : pose === "drag"
          ? "M115,228 Q70,240 42,210"
          : pose === "fall" || pose === "cheer"
            ? "M115,228 Q80,170 66,110"
            : "M115,228 Q101,282 107,336";
  const armLHand: [number, number] = pose === "pointL" ? [49, 166] : pose === "reachL" ? [70, 238] : pose === "worried" ? [85, 322] : pose === "drag" ? [42, 210] : pose === "fall" || pose === "cheer" ? [66, 110] : [107, 336];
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
    kind === "ardi"
      ? "#3a3f4a" // hoodie abu gelap Ardi
      : kind === "ibu"
        ? "#6a4a2a" // batik coklat Ibu
        : kind === "nenek"
          ? "#8a6a4a" // kebaya coklat muda Nenek
          : kind === "hantu"
            ? "#d8d2c2" // baju putih kotor Hantu
            : CROWD_TAN;
  const skinFill = kind === "hantu" ? "#e8e8e0" : kind === "nenek" ? "#f0d0b0" : SKIN;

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
        {/* rim light 3-6px di sisi sumber cahaya (kanan): tepi badan */}
        <path d="M240,235 C246,290 232,350 205,382" fill="none" stroke="#c9d4ff" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
        {/* hantu: gaun putih kotor panjang menutupi kaki */}
        {kind === "hantu" && (
          <path
            d="M180,300 C230,300 250,360 248,500 L112,500 C110,360 130,300 180,300 Z"
            fill="#d8d2c2"
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        )}
        {/* ibu: motif batik garis di badan */}
        {kind === "ibu" && (
          <>
            <path d="M125,260 Q180,280 235,260" fill="none" stroke="#3a2410" strokeWidth={4} />
            <path d="M125,300 Q180,320 235,300" fill="none" stroke="#3a2410" strokeWidth={4} />
            <path d="M125,340 Q180,360 235,340" fill="none" stroke="#3a2410" strokeWidth={4} />
            <circle cx={180} cy={280} r={6} fill="#f2a93b" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* nenek: selendang + kancing */}
        {kind === "nenek" && (
          <>
            <path d="M130,230 L230,230 L230,250 L130,250 Z" fill="#5a3a22" stroke={INK} strokeWidth={3} />
            <circle cx={180} cy={300} r={4} fill="#d8cba8" stroke={INK} strokeWidth={2.5} />
          </>
        )}
        {/* ardi: kantong hoodie + tali */}
        {kind === "ardi" && (
          <>
            <path d="M140,330 L220,330 L215,375 L145,375 Z" fill="#2a2e38" stroke={INK} strokeWidth={3} />
            <line x1={168} y1={205} x2={162} y2={245} stroke="#c9c9c9" strokeWidth={4} strokeLinecap="round" />
            <line x1={192} y1={205} x2={198} y2={245} stroke="#c9c9c9" strokeWidth={4} strokeLinecap="round" />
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
          fill={skinFill}
          stroke={INK}
          strokeWidth={7}
          strokeLinejoin="round"
        />
        <g clipPath={`url(#head-${uid})`}>
          <path d="M252,36 C276,72 280,132 250,188 C264,140 264,82 252,36 Z" fill={SKIN_SHADE} opacity={0.7} />
        </g>
        <path d="M262,60 C276,100 272,150 238,182" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={0.55} />

        {/* rambut per kind: ardi messy hitam; ibu sanggul hitam;
            nenek sanggul abu; hantu rambut hitam SANGAT panjang
            menutupi sisi wajah sampai bawah bahu; crowd rambut gelap. */}
        {kind === "ardi" && (
          <path d="M96,62 C92,14 132,2 180,2 C228,2 268,14 264,62 C250,40 246,30 232,44 C222,26 196,22 180,30 C164,22 138,26 128,44 C114,30 110,40 96,62 Z" fill="#14141a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        )}
        {kind === "ibu" && (
          <>
            <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill="#1a1a18" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <circle cx={180} cy={14} r={22} fill="#1a1a18" stroke={INK} strokeWidth={4} />
            <path d="M164,6 Q180,-6 196,6" fill="none" stroke="#f2a93b" strokeWidth={4} strokeLinecap="round" />
          </>
        )}
        {kind === "nenek" && (
          <>
            <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill="#8a8a86" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <circle cx={180} cy={14} r={20} fill="#8a8a86" stroke={INK} strokeWidth={4} />
            <path d="M100,90 Q96,130 104,150" fill="none" stroke="#8a8a86" strokeWidth={5} strokeLinecap="round" />
            <path d="M260,90 Q264,130 256,150" fill="none" stroke="#8a8a86" strokeWidth={5} strokeLinecap="round" />
          </>
        )}
        {kind === "hantu" && (
          <>
            <path d="M88,40 C84,-6 130,-10 180,-10 C230,-10 276,-6 272,40 C278,120 272,220 258,300 C250,220 246,140 240,80 C220,44 200,36 180,36 C160,36 140,44 120,80 C114,140 110,220 102,300 C88,220 82,120 88,40 Z" fill="#0a0a0a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M120,60 C130,30 150,22 180,22 C210,22 230,30 240,60" fill="none" stroke="#0a0a0a" strokeWidth={10} strokeLinecap="round" />
          </>
        )}
        {kind === "crowd" && (
          <path d="M96,60 C96,18 132,6 180,6 C228,6 264,18 264,60 C240,34 210,26 180,26 C150,26 120,34 96,60 Z" fill="#3a2a1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        )}
        {/* rim light tepi kanan kepala */}
        <path d="M268,55 C280,95 276,150 244,184" fill="none" stroke="#c9d4ff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        {/* wajah */}
        {brows()}
        {eyes()}
        {mouth()}

        {/* lengan digambar SETELAH kepala supaya lengan hormat (tangan di
            pelipis) terlihat di depan wajah, bukan tertutup kepala.
            Tangan berkulit (SKIN), bukan titik hitam: dulu telapak
            tangan fill INK, tidak kelihatan di baju gelap. */}
        <g transform={`translate(0 ${-armLiftL})`}>
          <path d={armLPath} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <circle cx={armLHand[0]} cy={armLHand[1]} r={9} fill={skinFill} stroke={INK} strokeWidth={3} />
          {/* reachL: jari mencengkeram bahu (S13) */}
          {pose === "reachL" && (
            <>
              <path d={`M ${armLHand[0] - 2} ${armLHand[1] + 4} Q ${armLHand[0] + 2} ${armLHand[1] + 20} ${armLHand[0] + 10} ${armLHand[1] + 24}`} fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
              <path d={`M ${armLHand[0] + 6} ${armLHand[1] + 6} Q ${armLHand[0] + 10} ${armLHand[1] + 22} ${armLHand[0] + 18} ${armLHand[1] + 24}`} fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
              <path d={`M ${armLHand[0] + 14} ${armLHand[1] + 4} Q ${armLHand[0] + 18} ${armLHand[1] + 18} ${armLHand[0] + 26} ${armLHand[1] + 18}`} fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
            </>
          )}
        </g>
        <g transform={`translate(0 ${-armLiftR + waveY})`}>
          <path d={armRPath} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <circle cx={armRHand[0]} cy={armRHand[1] + waveY} r={9} fill={skinFill} stroke={INK} strokeWidth={3} />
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


/** Motor 2D (overlay di depan BeanHead Ardi): underbone merah dari
 *  samping, roda + tangki + jok + setang + SPION + lampu depan.
 *  Digambar SETELAH BeanHead supaya kaki Ardi tertutup bodi motor. */
const Motorcycle2D: React.FC<{ x: number; y: number; scale?: number; local?: number; fast?: boolean }> = ({ x, y, scale = 1, local = 0, fast = false }) => {
  const vib = Math.sin(local * 0.9) * 2;
  return (
    <div style={{ position: "absolute", left: x, top: y + vib, transform: `scale(${scale})`, transformOrigin: "top left", zIndex: 3 }}>
      <svg width={560} height={300} viewBox="0 0 560 300">
        {/* roda */}
        <circle cx={110} cy={230} r={58} fill="#14141a" stroke={INK} strokeWidth={6} />
        <circle cx={110} cy={230} r={26} fill="#8a8f96" stroke={INK} strokeWidth={4} />
        <circle cx={450} cy={230} r={58} fill="#14141a" stroke={INK} strokeWidth={6} />
        <circle cx={450} cy={230} r={26} fill="#8a8f96" stroke={INK} strokeWidth={4} />
        {/* rangka + tangki merah + jok */}
        <path d="M110,230 L210,140 L400,140 L450,230" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <path d="M210,140 L280,100 L380,100 L400,140 Z" fill="#c23a12" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M150,140 L230,120 L300,120 L300,142 Z" fill="#14141a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* mesin + knalpot */}
        <rect x={240} y={190} width={90} height={55} rx={10} fill="#565c68" stroke={INK} strokeWidth={4} />
        <path d="M330,220 L460,220 L490,205" fill="none" stroke="#8a8f96" strokeWidth={14} strokeLinecap="round" />
        {/* setang + SPION + lampu */}
        <path d="M400,140 L430,80 L480,80" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <rect x={418} y={38} width={34} height={24} rx={8} fill="#c9c9c9" stroke={INK} strokeWidth={4} />
        <path d="M480,80 L515,95 L500,125 L475,112 Z" fill="#ffd94a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* lampu: glow kecil di depan lampu + genangan cahaya tipis di jalan
            (dulu beam segitiga kuning raksasa, kebaca megaphone) */}
        <circle cx={512} cy={110} r={16} fill="#ffd94a" opacity={0.25} />
        <ellipse cx={520} cy={288} rx={70} ry={8} fill="#ffd94a" opacity={0.14} />
        {/* garis kecepatan (S5) */}
        {fast && (
          <>
            <line x1={20} y1={120} x2={120} y2={120} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
            <line x1={0} y1={170} x2={90} y2={170} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
            <line x1={30} y1={220} x2={110} y2={220} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.4} />
          </>
        )}
      </svg>
    </div>
  );
};

/** Ardi + motor SATU unit profil samping (perbaikan 29 Nov 2026,
 *  komplain bill "ini apaan jir naik motor?"). Dulu: BeanHead front di
 *  atas motor 2D profil + motor 3D dobel di belakang, kaki menggantung,
 *  sorot lampu segitiga raksasa. Sekarang satu SVG: Ardi duduk di jok
 *  (pinggul di atas jok), tangan di stang, kaki menekuk menapak
 *  footrest, kedua roda sejajar di satu garis tanah (y=480), lampu
 *  depan bulat kecil + genangan cahaya tipis di jalan. Tanpa tetes
 *  keringat (dulu kebaca anting). `lookBack` = kepala menoleh ke
 *  belakang (S2), `lean` = badan condong ke depan (S5 ngebut). */
const ArdiRiding: React.FC<{
  x: number;
  y: number;
  scale?: number;
  local?: number;
  expr?: "stern" | "worried" | "shock";
  lookBack?: boolean;
  lean?: number;
  fast?: boolean;
  dead?: boolean;
}> = ({ x, y, scale = 1, local = 0, expr = "stern", lookBack = false, lean = 0, fast = false, dead = false }) => {
  const vib = dead ? 0 : Math.sin(local * (fast ? 1.4 : 0.9)) * (fast ? 3 : 2);
  const eye =
    expr === "shock" ? (
      <>
        <ellipse cx={428} cy={108} rx={13} ry={14} fill="#ffffff" stroke={INK} strokeWidth={4} />
        <circle cx={429} cy={109} r={5} fill={INK} />
      </>
    ) : expr === "worried" ? (
      <ellipse cx={428} cy={108} rx={5.5} ry={8} fill={INK} />
    ) : (
      <>
        <path d="M416,108 A12 10 0 0 1 440,108 Z" fill={INK} />
        <line x1={416} y1={108} x2={440} y2={108} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </>
    );
  const mouth =
    expr === "shock" ? (
      <ellipse cx={443} cy={152} rx={8} ry={11} fill={MOUTH_DARK} stroke={INK} strokeWidth={3} />
    ) : expr === "worried" ? (
      <path d="M430,150 Q438,144 446,150 Q452,156 458,150" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    ) : (
      <line x1={432} y1={150} x2={452} y2={150} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    );
  return (
    <div style={{ position: "absolute", left: x, top: y + vib, width: 760, height: 560, transform: `scale(${scale})`, transformOrigin: "top left", zIndex: 3 }}>
      <svg width={760} height={560} viewBox="0 0 760 560">
        {/* bayangan kontak + genangan cahaya lampu di jalan */}
        <ellipse cx={380} cy={486} rx={255} ry={12} fill="#000000" opacity={0.28} />
        <ellipse cx={695} cy={486} rx={70} ry={9} fill="#ffd94a" opacity={0.14} />
        {/* garis kecepatan (S9 KABUR): di belakang motor, PANJANG dan
            BERGERAK (offset mengikuti local, jadi antar still posisinya
            beda). Dulu garis pendek x 0-115 di kontainer x=-140, jatuh
            di luar frame kiri dan tidak kelihatan sama sekali di still. */}
        {fast && (
          <>
            {[0, 1, 2, 3].map((i) => {
              const y = 295 + i * 45;
              const x1 = 10 + ((local * 9 + i * 53) % 80);
              return (
                <line key={i} x1={x1} y1={y} x2={x1 + 95} y2={y} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.65 - i * 0.1} />
              );
            })}
          </>
        )}
        {/* roda: sejajar, satu garis tanah y=480 */}
        <circle cx={170} cy={420} r={60} fill="#14141a" stroke={INK} strokeWidth={6} />
        <circle cx={590} cy={420} r={60} fill="#14141a" stroke={INK} strokeWidth={6} />
        {/* jari-jari roda (S9 KABUR saja): tanpa ini putaran roda tidak
            kelihatan di still karena ban polos. Putaran penuh 0,35 detik
            = 10,5 frame, jadi 360/10,5 = 34,3 derajat per frame. */}
        {fast && (
          <>
            <g transform={`rotate(${(local * 34.3) % 360} 170 420)`}>
              {[0, 120, 240].map((a) => (
                <line key={a} x1={170} y1={420} x2={170 + 52 * Math.cos((a * Math.PI) / 180)} y2={420 + 52 * Math.sin((a * Math.PI) / 180)} stroke="#565c68" strokeWidth={10} strokeLinecap="round" />
              ))}
            </g>
            <g transform={`rotate(${(local * 34.3) % 360} 590 420)`}>
              {[0, 120, 240].map((a) => (
                <line key={a} x1={590} y1={420} x2={590 + 52 * Math.cos((a * Math.PI) / 180)} y2={420 + 52 * Math.sin((a * Math.PI) / 180)} stroke="#565c68" strokeWidth={10} strokeLinecap="round" />
              ))}
            </g>
          </>
        )}
        <circle cx={170} cy={420} r={24} fill="#8a8f96" stroke={INK} strokeWidth={4} />
        <circle cx={170} cy={420} r={8} fill="#565c68" />
        <circle cx={590} cy={420} r={24} fill="#8a8f96" stroke={INK} strokeWidth={4} />
        <circle cx={590} cy={420} r={8} fill="#565c68" />
        {/* rangka + bodi merah utuh + jok */}
        <path d="M170,420 L285,345 L515,345 L590,420" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M300,330 L480,322 L545,350 L535,398 L320,398 Z" fill="#c23a12" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M320,340 L470,334 L500,352 L330,358 Z" fill="#e4572e" opacity={0.8} />
        <path d="M215,318 L350,308 L355,332 L220,340 Z" fill="#14141a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M520,325 L558,332 L552,372 L518,368 Z" fill="#c23a12" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* mesin + knalpot */}
        <rect x={385} y={398} width={85} height={42} rx={8} fill="#565c68" stroke={INK} strokeWidth={4} />
        <path d="M470,428 L575,428" stroke="#8a8f96" strokeWidth={12} strokeLinecap="round" />
        <circle cx={578} cy={428} r={7} fill="#565c68" stroke={INK} strokeWidth={3} />
        {/* garpu depan + setang + SPION (motif) + lampu bulat kecil */}
        <line x1={540} y1={335} x2={590} y2={420} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <path d="M535,340 L548,278 L584,272" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <line x1={560} y1={275} x2={586} y2={270} stroke="#14141a" strokeWidth={10} strokeLinecap="round" />
        <line x1={548} y1={278} x2={562} y2={228} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={567} cy={218} rx={17} ry={11} fill="#c9c9c9" stroke={INK} strokeWidth={4} />
        {/* lampu depan: MATI saat motor mogok (dead, S7) — dulu selalu
            menyala kuning walau mesin mati, kontradiksi cerita. */}
        <circle cx={552} cy={348} r={20} fill={dead ? "#565c68" : "#ffd94a"} opacity={dead ? 0.15 : 0.25} />
        <circle cx={552} cy={348} r={13} fill={dead ? "#3a3a34" : "#fff3b0"} stroke={INK} strokeWidth={4} />
        {/* footrest: tempat telapak kaki */}
        <rect x={425} y={424} width={36} height={10} rx={4} fill="#2a2a26" stroke={INK} strokeWidth={3} />
        {/* PENUNGGANG profil samping (menghadap kanan), condong ke depan */}
        <g transform={`rotate(${lean} 320 300)`}>
          {/* kaki jauh (lebih gelap, di belakang) */}
          <line x1={300} y1={300} x2={410} y2={372} stroke={INK} strokeWidth={24} strokeLinecap="round" />
          <line x1={300} y1={300} x2={410} y2={372} stroke="#33261a" strokeWidth={16} strokeLinecap="round" />
          <line x1={410} y1={372} x2={420} y2={418} stroke={INK} strokeWidth={24} strokeLinecap="round" />
          <line x1={410} y1={372} x2={420} y2={418} stroke="#33261a" strokeWidth={16} strokeLinecap="round" />
          <rect x={408} y={412} width={40} height={14} rx={6} fill="#2a1e10" stroke={INK} strokeWidth={3} />
          {/* badan: kapsul hoodie condong ke depan. Sudut dasar 16 derajat;
              saat ngebut (fast, S9 KABUR) +14 derajat jadi 30 derajat:
              speed-tuck yang kebaca di still. Dulu lean grup luar hanya
              10 derajat dan memutar kaki juga, jadi tidak bisa ditambah
              tanpa kaki lepas dari footrest; torso di sini tidak
              menggerakkan kaki/tangan (keduanya di luar grup ini). */}
          <g transform={`rotate(${16 + (fast ? 14 : 0)} 320 300)`}>
            <rect x={284} y={148} width={80} height={165} rx={34} fill="#3a3f4a" stroke={INK} strokeWidth={6} />
            <path d="M300,285 L348,285 L344,320 L304,320 Z" fill="#2a2e38" stroke={INK} strokeWidth={3} />
            <line x1={318} y1={158} x2={314} y2={190} stroke="#c9c9c9" strokeWidth={4} strokeLinecap="round" />
            <line x1={336} y1={158} x2={340} y2={190} stroke="#c9c9c9" strokeWidth={4} strokeLinecap="round" />
          </g>
          {/* lengan jauh (di belakang badan) */}
          <line x1={350} y1={185} x2={560} y2={268} stroke={INK} strokeWidth={20} strokeLinecap="round" />
          <line x1={350} y1={185} x2={560} y2={268} stroke="#2a2e38" strokeWidth={13} strokeLinecap="round" />
          {/* kaki dekat: paha ke depan-bawah, betis ke footrest, sepatu DI footrest */}
          <line x1={315} y1={295} x2={435} y2={368} stroke={INK} strokeWidth={28} strokeLinecap="round" />
          <line x1={315} y1={295} x2={435} y2={368} stroke={TROUSER} strokeWidth={20} strokeLinecap="round" />
          <line x1={435} y1={368} x2={448} y2={420} stroke={INK} strokeWidth={28} strokeLinecap="round" />
          <line x1={435} y1={368} x2={448} y2={420} stroke={TROUSER} strokeWidth={20} strokeLinecap="round" />
          <rect x={430} y={416} width={48} height={17} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          {/* lengan dekat ke stang */}
          <line x1={368} y1={178} x2={575} y2={268} stroke={INK} strokeWidth={26} strokeLinecap="round" />
          <line x1={368} y1={178} x2={575} y2={268} stroke="#3a3f4a" strokeWidth={18} strokeLinecap="round" />
          <circle cx={576} cy={269} r={9} fill={SKIN} stroke={INK} strokeWidth={3} />
          {/* kepala profil (menghadap kanan), menoleh = putar ke belakang;
              ngebut (fast, S9 KABUR) = menunduk ke depan 14 derajat. */}
          <g transform={lookBack ? "rotate(-12 370 160)" : fast ? "rotate(14 398 150)" : undefined}>
            <ellipse cx={398} cy={112} rx={56} ry={60} fill={SKIN} stroke={INK} strokeWidth={7} />
            <path d="M346,98 C344,58 372,46 400,48 C434,50 456,72 452,104 C442,78 422,68 400,70 C376,72 356,80 346,98 Z" fill="#14141a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <line x1={414} y1={88} x2={442} y2={84} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            {/* rim light bulan di tepi kanan kepala profil */}
            <path d="M448,62 C458,92 456,130 442,158" fill="none" stroke="#c9d4ff" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
            {eye}
            <path d="M450,122 Q460,130 452,139" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
            {mouth}
          </g>
        </g>
      </svg>
    </div>
  );
};

/** Rambut hantu masuk dari tepi kanan (S4): sekelebat hitam panjang.
 *  Dipertebal 29 Nov 2026 (bug still lama: helai tipis hampir tidak
 *  kelihatan lawan langit gelap). Tiap helai digambar dua lapis:
 *  rim biru-abu gelap lebih lebar di bawah + inti hitam di atas,
 *  supaya ada tepi yang kebaca lawan langit. Masuk lebih jauh ke
 *  frame (right akhir 20, dulu 60) tapi tetap di tepi, tidak
 *  menutupi Ardi. */
const GhostHairStrand: React.FC<{ local: number }> = ({ local }) => {
  const enter = interpolate(local, [20, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  // PERBAIKAN BUG v60 (VISUAL-120.md 0/1.3): rambut hantu = 6 helai TIPIS
  // bergelombang (lebar 6-12px, ujung runcing, panjang beda-beda), BUKAN
  // satu batang tebal lurus. Tiap helai: rim biru tipis 2-3px di bawah
  // (stroke rim = lebar + 5) + inti hitam di atas, supaya kebaca lawan
  // langit gelap. Ujung helai bergoyang 20-35px, pangkal hampir diam.
  const strands: { d: string; w: number; ph: number; len: number }[] = [
    { d: "M200,0 C170,90 225,180 185,280 C150,370 210,470 175,560", w: 10, ph: 0, len: 560 },
    { d: "M225,0 C200,110 245,220 210,340 C180,450 230,560 200,660", w: 7, ph: 1.2, len: 660 },
    { d: "M175,0 C150,80 195,160 160,250 C130,330 175,420 145,500", w: 12, ph: 2.1, len: 500 },
    { d: "M245,0 C225,100 260,200 235,300 C210,400 250,500 225,600", w: 6, ph: 0.6, len: 600 },
    { d: "M155,0 C135,70 170,140 140,220 C115,290 150,360 125,430", w: 8, ph: 1.8, len: 430 },
    { d: "M262,0 C245,120 275,240 250,360 C230,470 265,580 240,700", w: 9, ph: 2.6, len: 700 },
  ];
  return (
    <div style={{ position: "absolute", right: -60 + enter * 80, top: 180, zIndex: 4, opacity: enter }}>
      <svg width={280} height={760} viewBox="0 0 280 760">
        {strands.map((st, i) => {
          const sway = Math.sin(local * 0.09 + st.ph) * 14;
          return (
            <g key={i} transform={`translate(${sway} 0)`}>
              <path d={st.d} fill="none" stroke="#2c3e5e" strokeWidth={st.w + 5} strokeLinecap="round" />
              <path d={st.d} fill="none" stroke="#050505" strokeWidth={st.w} strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Tangan hantu (S14): pucat, jari PANJANG 1,5x mencengkeram bahu Ardi.
 *  DIPERBAIKI TOTAL 29 Nov 2026 (bug: 4 garis putih lurus sejajar,
 *  kebaca rumbai/tassel). Sekarang: telapak + 4 jari MELENGKUNG ke dalam
 *  (mencengkeram), tiap jari digambar 2 lapis (outline gelap di bawah +
 *  pucat di atas, seperti rambut hantu), panjang ~85px, posisi di bahu
 *  Ardi yang sebenarnya (hx1/hx2 = x bahu kiri/kanan Ardi, y = atas bahu). */
const GhostHands: React.FC<{ hx1: number; hx2: number; y: number; local: number }> = ({ hx1, hx2, y, local }) => {
  const enter = interpolate(local, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  const grip = interpolate(local, [18, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  const hand = (bx: number, flip: number) => (
    <g key={bx}>
      {/* telapak */}
      <ellipse cx={bx} cy={y + 22} rx={26} ry={20} fill="#e8e8e0" stroke={INK} strokeWidth={4} />
      {/* 4 jari: melengkung ke dalam (ke arah tengah bahu), ujung
          menutup grip*12 px. Outline gelap + isi pucat per jari. */}
      {[0, 1, 2, 3].map((f) => {
        const fx = bx - 18 + f * 12;
        const hook = (f < 2 ? -1 : 1) * flip * (4 + f * 2);
        const d = `M ${fx} ${y + 36} Q ${fx + hook * 0.4} ${y + 75 + grip * 10} ${fx + hook + grip * 8} ${y + 88 + grip * 6}`;
        return (
          <g key={f}>
            <path d={d} fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
            <path d={d} fill="none" stroke="#e8e8e0" strokeWidth={9} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity: enter, zIndex: 5, pointerEvents: "none" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {hand(hx1, -1)}
        {hand(hx2, 1)}
      </svg>
    </div>
  );
};

/** Teks bisikan kecil di dekat telinga (S4). */
const WhisperText: React.FC<{ local: number; x?: number; y?: number }> = ({ local, x = 620, y = 480 }) => {
  const o = interpolate(local, [70, 82], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: o, fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 44, letterSpacing: 2, color: "#c9d4ff", textShadow: OUTLINE, zIndex: 6 }}>
      Ardi...
    </div>
  );
};

/** Vignette sepia flashback (S3). */
const SepiaVignette: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse at center, rgba(201,168,106,0.12) 0%, rgba(60,40,16,0.55) 100%)",
      zIndex: 4,
      pointerEvents: "none",
    }}
  />
);


/** Isi bawah frame (VISUAL-120.md 2.3): rumput + batu tepi jalan atau
 *  papan kayu teras, supaya tidak ada bidang gelap kosong >25% frame.
 *  Rumput dibuat LEBIH TERANG + LEBIH TINGGI (dulu #16241a, hampir
 *  tidak kelihatan di tanah gelap, bawah frame tetap kebaca kosong). */
const BottomFill: React.FC<{ kind?: "grass" | "plank"; y?: number }> = ({ kind = "grass", y = 1560 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 1920 - y, zIndex: 2, pointerEvents: "none" }}>
    {kind === "grass" ? (
      <svg width={1080} height={1920 - y} viewBox={`0 0 1080 ${1920 - y}`}>
        {/* genangan cahaya bulan tipis di tanah, supaya bawah tidak hitam */}
        <ellipse cx={540} cy={(1920 - y) / 2} rx={520} ry={(1920 - y) / 2} fill="#2a3a55" opacity={0.25} />
        {[40, 130, 230, 330, 430, 530, 640, 740, 850, 950, 1030].map((x, i) => (
          <g key={i}>
            <path d={`M ${x} ${1920 - y} L ${x + 8} ${1920 - y - 130 - (i % 3) * 40} L ${x + 16} ${1920 - y}`} fill={i % 2 ? "#2a5a2e" : "#3a6a34"} stroke="#1e4020" strokeWidth={2} />
            <path d={`M ${x + 18} ${1920 - y} L ${x + 26} ${1920 - y - 90 - (i % 2) * 35} L ${x + 34} ${1920 - y}`} fill="#2a4a26" stroke="#1e4020" strokeWidth={2} />
          </g>
        ))}
        {[120, 420, 700, 980].map((x, i) => (
          <ellipse key={`st${i}`} cx={x} cy={1920 - y - 18} rx={38 - (i % 2) * 10} ry={16} fill="#4a4a42" stroke="#2a2a26" strokeWidth={3} />
        ))}
        {/* rumpun padi dekat di depan, lebih terang */}
        {[200, 600, 900].map((x, i) => (
          <g key={`pd${i}`}>
            {[-14, 0, 14].map((dx, j) => (
              <path key={j} d={`M ${x + dx} ${1920 - y} L ${x + dx + 4} ${1920 - y - 110 - j * 12} L ${x + dx + 8} ${1920 - y}`} fill="#2a5a2e" stroke="#1e4020" strokeWidth={2} />
            ))}
          </g>
        ))}
      </svg>
    ) : (
      <svg width={1080} height={1920 - y} viewBox={`0 0 1080 ${1920 - y}`}>
        <rect x={0} y={0} width={1080} height={1920 - y} fill="#6a4c2e" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={0} y1={i * 60 + 20} x2={1080} y2={i * 60 + 20} stroke="#3a2410" strokeWidth={4} />
        ))}
        <ellipse cx={540} cy={40} rx={300} ry={16} fill="#f2a93b" opacity={0.18} />
      </svg>
    )}
  </div>
);

/** Close-up kepala Ardi profil (S4, S8): kepala besar menghadap kanan,
 *  telinga terlihat, bahu + hoodie. Kepala ~440 unit, total 820 unit. */
const ProfileCloseup: React.FC<{ x: number; y: number; scale?: number; local?: number; expr?: "stern" | "worried" | "shock" | "content"; breath?: boolean }> = ({ x, y, scale = 1.5, local = 0, expr = "shock", breath = false }) => {
  const eye =
    expr === "shock" ? (
      <>
        <ellipse cx={452} cy={278} rx={26} ry={28} fill="#ffffff" stroke={INK} strokeWidth={6} />
        <circle cx={454} cy={280} r={10} fill={INK} />
      </>
    ) : expr === "worried" ? (
      <ellipse cx={452} cy={278} rx={11} ry={16} fill={INK} />
    ) : expr === "content" ? (
      // lega: mata menutup melengkung "^" (senyum)
      <path d="M428,282 Q452,256 476,282" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    ) : (
      <>
        <path d="M428,278 A24 20 0 0 1 476,278 Z" fill={INK} />
        <line x1={428} y1={278} x2={476} y2={278} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      </>
    );
  const brow =
    expr === "shock" ? (
      <path d="M424,232 Q452,214 480,232" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    ) : expr === "worried" ? (
      <line x1={424} y1={222} x2={480} y2={240} stroke={INK} strokeWidth={9} strokeLinecap="round" />
    ) : expr === "content" ? (
      <path d="M424,228 Q452,212 480,228" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    ) : (
      <path d="M424,234 Q452,224 480,234" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    );
  const mouth =
    expr === "shock" ? (
      // Mulut "O" kaget: di DEPAN wajah (bawah hidung, x 505, y 432),
      // lebih besar + ada lubang dalam gelap supaya kebaca MULUT TERBUKA,
      // bukan titik merah di pipi. Dulu di (492,408) kecil, kebaca dot.
      <>
        <ellipse cx={462} cy={432} rx={30} ry={40} fill={MOUTH_DARK} stroke={INK} strokeWidth={5} />
        <ellipse cx={462} cy={436} rx={18} ry={27} fill="#1a0508" />
      </>
    ) : expr === "worried" ? (
      <path d="M450,402 Q462,392 474,402 Q484,412 494,402" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    ) : expr === "content" ? (
      // lega: senyum lebar
      <path d="M448,398 Q472,424 496,398" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    ) : (
      <line x1={450} y1={404} x2={492} y2={404} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    );
  // Uap napas: 1 hembusan, membesar skala 4->22px lalu naik (ANIMATION-120.md 9)
  const br = breath ? interpolate(local, [90, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM }) : 0;
  const brFade = breath ? interpolate(local, [150, 190], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 700, height: 820, transform: `scale(${scale})`, transformOrigin: "top left", zIndex: 3 }}>
      <svg width={700} height={820} viewBox="0 0 700 820">
        {/* bahu + hoodie */}
        <path d="M180,820 L180,700 C180,640 260,610 340,610 C430,610 520,640 520,700 L520,820 Z" fill="#3a3f4a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M300,640 L380,640 L375,690 L305,690 Z" fill="#2a2e38" stroke={INK} strokeWidth={4} />
        {/* leher */}
        <rect x={310} y={500} width={90} height={130} fill={SKIN} stroke={INK} strokeWidth={6} />
        {/* kepala profil menghadap kanan */}
        <ellipse cx={340} cy={300} rx={200} ry={220} fill={SKIN} stroke={INK} strokeWidth={9} />
        {/* rambut messy */}
        <path d="M150,280 C140,140 220,80 340,80 C460,80 530,150 528,270 C500,190 460,160 410,170 C380,130 300,125 270,165 C220,150 170,200 150,280 Z" fill="#14141a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* telinga: BUMP "D" menempel di TEPI KIRI kepala (bukan elips
            utuh mengambang di tengah wajah — itu yang kebaca mata kedua
            di still S4/S8). Bentuk setengah lingkaran + garis dalam. */}
        <path d="M152,308 C178,294 198,312 196,338 C194,362 174,376 150,368" fill={SKIN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M170,320 Q182,338 170,354" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
        {/* rim light bulan di tepi kanan kepala */}
        <path d="M520,180 C540,250 538,340 505,410" fill="none" stroke="#c9d4ff" strokeWidth={7} strokeLinecap="round" opacity={0.85} />
        {/* hidung profil */}
        <path d="M528,320 Q546,345 530,362" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        {brow}
        {eye}
        {mouth}
        {/* uap napas dari mulut */}
        {breath && br > 0 && (
          <ellipse cx={560 + br * 10} cy={420 - br * 15} rx={4 + br * 18} ry={3 + br * 12} fill="#dfe8ff" opacity={0.25 * br * brFade} />
        )}
      </svg>
    </div>
  );
};

/** Anjing tetangga (S5): duduk -> berdiri -> menggonggong 3x -> diam
 *  menatap sawah (ANIMATION-120.md 10). Diam = SNAP, bukan melambat. */
const Dog: React.FC<{ x: number; y: number; scale?: number; local: number }> = ({ x, y, scale = 0.8, local }) => {
  const standing = local >= 30;
  const barking = local >= 40 && local < 130;
  const bark = barking ? Math.sin(local * 0.9) * 6 : 0;
  const earUp = local >= 130 ? -6 : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y + (standing ? -12 : 0), width: 320, height: 220, transform: `scale(${scale})`, transformOrigin: "top left", zIndex: 4 }}>
      <svg width={320} height={220} viewBox="0 0 320 220">
        <ellipse cx={160} cy={205} rx={110} ry={10} fill="#000000" opacity={0.3} />
        {/* badan */}
        <ellipse cx={150} cy={150} rx={95} ry={52} fill="#8a5a30" stroke={INK} strokeWidth={5} />
        {/* kaki */}
        <line x1={90} y1={185} x2={90} y2={205} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <line x1={130} y1={188} x2={130} y2={205} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <line x1={190} y1={188} x2={190} y2={205} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <line x1={225} y1={185} x2={225} y2={205} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        {/* ekor (berhenti saat diam) */}
        <path d={barking ? "M245,120 Q285,100 290,70" : "M245,120 Q280,110 292,88"} fill="none" stroke="#8a5a30" strokeWidth={10} strokeLinecap="round" />
        {/* kepala + telinga tegak saat diam: telinga DIPERBESAR + RUNCING
            (dulu kecil, anjing kebaca kapibara), moncong DIPERPANJANG */}
        <g transform={`translate(0 ${bark})`}>
          <circle cx={248} cy={92} r={42} fill="#8a5a30" stroke={INK} strokeWidth={5} />
          <path d={`M224,62 L214,${14 + earUp} L246,50 Z`} fill="#6a4020" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M262,56 L266,${10 + earUp} L286,48 Z`} fill="#6a4020" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={258} cy={86} r={6} fill={INK} />
          <ellipse cx={292} cy={106} rx={16} ry={11} fill="#a86a3a" stroke={INK} strokeWidth={3} />
          <circle cx={306} cy={100} r={6} fill="#14141a" stroke={INK} strokeWidth={2.5} />
          {barking && <path d="M300,118 Q314,126 300,134" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />}
        </g>
        {/* kalung */}
        <path d="M225,128 Q248,140 268,126" fill="none" stroke="#c23a12" strokeWidth={6} strokeLinecap="round" />
      </svg>
    </div>
  );
};

/** HP di tangan Ardi (S8): layar menyala "Ibu", cahaya putih-biru di wajah.
 *  `scale` untuk mengecilkan HP supaya tidak menutupi setengah wajah. */
const PhoneOverlay: React.FC<{ x: number; y: number; local: number; scale?: number }> = ({ x, y, local, scale = 1 }) => {
  const glow = interpolate(local, [0, 12], [0.5, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  const pulse = 1 + Math.sin(local * 0.21) * 0.03;
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 5, transform: `scale(${scale})`, transformOrigin: "top left" }}>
      {/* genangan cahaya HP di wajah (skala berdenyut seirama tut) */}
      <div style={{ position: "absolute", left: -260, top: -120, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(207,228,255,0.35) 0%, rgba(207,228,255,0) 70%)", transform: `scale(${glow * pulse})` }} />
      <svg width={170} height={300} viewBox="0 0 170 300">
        <rect x={10} y={10} width={150} height={280} rx={22} fill="#14141a" stroke={INK} strokeWidth={5} />
        <rect x={22} y={22} width={126} height={256} rx={14} fill="#cfe4ff" />
        <circle cx={85} cy={80} r={26} fill="#8a8f96" stroke={INK} strokeWidth={3} />
        <circle cx={85} cy={80} r={26} fill="none" stroke="#e8eaf2" strokeWidth={2} />
        <text x={85} y={140} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={30} fill="#1a1a18">Ibu</text>
        {/* font 17 supaya "memanggil..." muat penuh (dulu 20, kepotong) */}
        <text x={85} y={180} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={17} fill="#5a6070">memanggil...</text>
        <circle cx={85} cy={232} r={20} fill="#c23a12" stroke={INK} strokeWidth={3} />
        <path d="M77,232 L93,232 M85,224 L85,240" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
      </svg>
    </div>
  );
};

/** Spion besar (S6): kaca memantulkan bayangan perempuan berambut panjang.
 *  DIPERBAIKI TOTAL 29 Nov 2026 (bug: pantulan kebaca bidak catur putih,
 *  latar hitam kosong). Dulu: wajah + gaun trapesium putih tanpa rambut
 *  yang kebaca, rambut malah jadi tiang hitam di atas spion (tidak
 *  di-clip). Sekarang: siluet perempuan JELAS — massa rambut hitam LEBAR
 *  (lebih lebar dari wajah, turun sampai bahu) di BELAKANG wajah pucat +
 *  gaun panjang, mata gelap, semua di-clip ke kaca supaya tidak bocor.
 *  Latar diisi jalan horizontal + padi, bukan hitam kosong. */
const MirrorShot: React.FC<{ local: number }> = ({ local }) => {
  const shake = Math.sin(local * 0.35) * 1.5;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, background: "#0a0e1a" }} />
      {/* kabut tipis + siluet pohon di pita gelap kiri-kanan spion (dulu
          hitam kosong total; setang melayang di kehampaan). */}
      <div style={{ position: "absolute", left: -60, top: 880, width: 260, height: 340, borderRadius: "50%", background: "#0e1a12", zIndex: 1 }} />
      <div style={{ position: "absolute", right: -60, top: 900, width: 240, height: 320, borderRadius: "50%", background: "#0e1a12", zIndex: 1 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 960, height: 130, background: "radial-gradient(ellipse at center, rgba(168,184,208,0.13) 0%, rgba(168,184,208,0) 70%)", zIndex: 2 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1100, height: 110, background: "radial-gradient(ellipse at center, rgba(168,184,208,0.10) 0%, rgba(168,184,208,0) 70%)", zIndex: 2 }} />
      {/* jalan horizontal di belakang spion (bukan hitam kosong) */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1240, height: 130, background: "#3a2e20", zIndex: 1 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 58, height: 10, background: "repeating-linear-gradient(90deg, #d8d2c2 0 60px, transparent 60px 140px)" }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, width: 800, height: 560, transform: `rotate(${shake}deg)`, transformOrigin: "50% 50%", zIndex: 3, marginLeft: 140 }}>
        <svg width={800} height={560} viewBox="0 0 800 560">
          <defs>
            <clipPath id="mirrorGlass">
              <ellipse cx={400} cy={260} rx={300} ry={185} />
            </clipPath>
          </defs>
          {/* tangkai spion */}
          <line x1={400} y1={540} x2={400} y2={470} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          {/* bingkai krom */}
          <ellipse cx={400} cy={260} rx={330} ry={210} fill="#c9c9c9" stroke={INK} strokeWidth={8} />
          {/* kaca gelap */}
          <ellipse cx={400} cy={260} rx={300} ry={185} fill="#1a2438" stroke={INK} strokeWidth={4} />
          <g clipPath="url(#mirrorGlass)">
            {/* pantulan: jalan + kabut di kaca */}
            <ellipse cx={400} cy={410} rx={280} ry={42} fill="#2a3048" opacity={0.9} />
            <ellipse cx={300} cy={385} rx={90} ry={18} fill="#a8b8d0" opacity={0.14} />
            <ellipse cx={520} cy={375} rx={70} ry={14} fill="#a8b8d0" opacity={0.1} />
            {/* bayangan perempuan: RAMBUT dulu (massa hitam lebar, turun
                sampai bawah gaun), baru wajah + gaun di atasnya */}
            <path d="M400,95 C340,95 318,160 322,240 C324,300 318,360 326,430 L350,430 C344,360 348,300 346,250 L454,250 C452,300 456,360 450,430 L474,430 C482,360 476,300 478,240 C482,160 460,95 400,95 Z" fill="#0a0a0a" stroke="#1a1a22" strokeWidth={3} />
            {/* gaun putih kotor panjang */}
            <path d="M362,250 L438,250 L462,430 L338,430 Z" fill="#d8d2c2" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            {/* dua helai rambut di DEPAN gaun, kiri-kanan */}
            <path d="M362,240 C350,300 352,360 346,420" fill="none" stroke="#0a0a0a" strokeWidth={14} strokeLinecap="round" />
            <path d="M438,240 C450,300 448,360 454,420" fill="none" stroke="#0a0a0a" strokeWidth={14} strokeLinecap="round" />
            {/* wajah pucat + mata gelap + mulut tipis */}
            <ellipse cx={400} cy={185} rx={32} ry={38} fill="#e8e8e0" stroke={INK} strokeWidth={3} />
            <ellipse cx={388} cy={182} rx={5} ry={7} fill="#0a0a0a" />
            <ellipse cx={412} cy={182} rx={5} ry={7} fill="#0a0a0a" />
            <path d="M392,205 L408,205" stroke="#5a1e28" strokeWidth={3} strokeLinecap="round" />
            {/* poni rambut menutupi sebagian dahi */}
            <path d="M370,165 C380,140 420,140 430,165 C420,152 380,152 370,165 Z" fill="#0a0a0a" />
          </g>
          {/* kilau kaca */}
          <path d="M140,150 L260,110" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
        </svg>
      </div>
      {/* setang + tangan Ardi memegang setang di bawah spion: menempel di
          tepi jalan (top 1205, dulu 1160 melayang di kehampaan). */}
      <div style={{ position: "absolute", left: 380, top: 1205, zIndex: 3 }}>
        <svg width={320} height={90} viewBox="0 0 320 90">
          <line x1={10} y1={45} x2={310} y2={45} stroke={INK} strokeWidth={16} strokeLinecap="round" />
          <circle cx={160} cy={45} r={26} fill={SKIN} stroke={INK} strokeWidth={5} />
        </svg>
      </div>
      <BottomFill y={1500} />
    </AbsoluteFill>
  );
};

/** Lampu jalan padam satu-satu (S7): 3 tiang, genangan cahaya mengecil
 *  berurutan dari jauh ke dekat (ANIMATION-120.md 4). Tiang + kepala
 *  DIPERTEBAL (dulu tiang 10px, hampir tidak kelihatan di still). */
const StreetLamps: React.FC<{ local: number }> = ({ local }) => {
  const lamps = [
    { x: 120, off: 50 },
    { x: 480, off: 100 },
    { x: 840, off: 150 },
  ];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 1400, zIndex: 2, pointerEvents: "none" }}>
      {lamps.map((l, i) => {
        const gone = interpolate(local, [l.off, l.off + 12], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.42, 0, 1, 1) });
        return (
          <div key={i} style={{ position: "absolute", left: l.x, top: 0 }}>
            {/* kepala lampu di atas tiang */}
            <div style={{ position: "absolute", left: -8, top: 240, width: 72, height: 34, borderRadius: 14, background: gone > 0.1 ? "#ffd94a" : "#2a2a26", border: `3px solid ${INK}`, boxShadow: gone > 0.1 ? "0 0 36px #ffd94a" : "none" }} />
            {/* tiang naik dari jalan */}
            <div style={{ position: "absolute", left: 21, top: 274, width: 14, height: 1014, background: "#2a2a26" }} />
            {/* genangan cahaya di jalan */}
            <div style={{ position: "absolute", left: -60, top: 1290, width: 200 * gone + 4, height: 20, borderRadius: "50%", background: "#ffd94a", opacity: 0.25 * gone }} />
          </div>
        );
      })}
    </div>
  );
};

/** Helm merah di tangan Ardi (S13). */
const Helmet: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div style={{ position: "absolute", left: x, top: y, zIndex: 4 }}>
    <svg width={150} height={120} viewBox="0 0 150 120">
      <path d="M15,95 C10,40 45,10 75,10 C105,10 140,40 135,95 L135,100 L15,100 Z" fill="#c23a12" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M25,60 L125,60 L125,95 L25,95 Z" fill="#1a2438" stroke={INK} strokeWidth={4} />
      <path d="M60,12 C70,4 85,4 92,12" fill="none" stroke="#ffd94a" strokeWidth={5} strokeLinecap="round" />
    </svg>
  </div>
);

/** Tanaman pot di teras (S11-S14): isi bawah frame teras supaya tidak
 *  papan kayu kosong. Pot tanah + daun hijau tegak. */
const TerasPlant: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, zIndex: 3, transform: `scale(${scale})`, transformOrigin: "top left" }}>
    <svg width={130} height={190} viewBox="0 0 130 190">
      <path d="M35,120 L95,120 L88,185 L42,185 Z" fill="#8a5a30" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M65,120 C50,70 40,50 28,30 C52,40 62,70 65,120 Z" fill="#2a5a2e" stroke="#1e4020" strokeWidth={3} strokeLinejoin="round" />
      <path d="M65,120 C65,60 70,35 78,12 C88,45 82,85 72,120 Z" fill="#3a6a34" stroke="#1e4020" strokeWidth={3} strokeLinejoin="round" />
      <path d="M65,120 C80,75 95,55 108,38 C96,70 82,95 70,120 Z" fill="#2a5a2e" stroke="#1e4020" strokeWidth={3} strokeLinejoin="round" />
    </svg>
  </div>
);

/** Detak jantung visual (S7/S9/S14): vignette mengencang skala 1 -> 1.04
 *  seirama detak (ANIMATION-120.md 7). */
const HeartbeatVignette: React.FC<{ local: number; period?: number }> = ({ local, period = 27 }) => {
  const ph = (local % period) / period;
  const beat = ph < 0.25 ? Math.sin((ph / 0.25) * Math.PI) : 0;
  return (
    <div style={{ position: "absolute", inset: -40, background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(10,0,0,0.5) 100%)", transform: `scale(${1 + beat * 0.04})`, zIndex: 4, pointerEvents: "none" }} />
  );
};

const Scene1: React.FC<{ local: number }> = ({ local }) => (
  // Hook: Ardi profil samping, motor merah, jalan horizontal. Skala 1.78
  // supaya kepala-ke-roda ~770px (VISUAL-120.md 1.1).
  <AbsoluteFill>
    <BottomFill y={1560} />
    <ArdiRiding x={-140} y={506} scale={1.78} local={local} expr="stern" />
  </AbsoluteFill>
);

const Scene2: React.FC<{ local: number }> = ({ local }) => (
  // Ardi menoleh ragu ke sawah (kepala snap ke belakang), bisikan "Ardi...".
  // Bisikan di KIRI kepala dekat telinga (dulu x=420 y=620, menempel di
  // atas kepala). Kepala profil: telinga di kiri (x~470, y~705).
  <AbsoluteFill>
    <BottomFill y={1560} />
    <ArdiRiding x={-140} y={506} scale={1.78} local={local} expr="worried" lookBack />
    <WhisperText local={local} x={300} y={690} />
  </AbsoluteFill>
);

const Scene3: React.FC<{ local: number }> = ({ local }) => (
  // Flashback: nenek BESAR (skala 1.85 = 962px, 50% frame; dulu 1.65),
  // ruangan terisi dari 3D. Kata besar di ATAS, kutipan di TENGAH.
  // ContactShadow y = y BeanHead (dulu 1638 = kaki, bayangan jatuh
  // di luar frame karena rumus +496*scale).
  <AbsoluteFill>
    <ContactShadow x={270} y={780} scale={1.85} />
    <BeanHead x={270} y={780} scale={1.85} kind="nenek" pose="point" expr="stern" local={local} speak={[78, 267]} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 600, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 52, lineHeight: 1.25, color: "#ffe2c2", textShadow: OUTLINE, zIndex: 5, paddingLeft: 60, paddingRight: 60 }}>
      "Kalau ada yang memanggil dari tengah sawah setelah malam, jangan pernah menoleh."
    </div>
    <SepiaVignette />
  </AbsoluteFill>
);

const Scene4: React.FC<{ local: number }> = ({ local }) => (
  // Close-up Ardi profil (kepala ~660px, total ~1230px), 6 helai rambut
  // hantu TIPIS masuk tepi kanan + uap napas 1 hembusan.
  // Bisikan di KIRI kepala dekat telinga (dulu x=640 y=700, menempel
  // di dahi). Telinga profil di (384, 880).
  <AbsoluteFill>
    <BottomFill y={1700} />
    <ProfileCloseup x={90} y={400} scale={1.5} local={local} expr="shock" breath />
    <GhostHairStrand local={local} />
    <WhisperText local={local} x={80} y={850} />
  </AbsoluteFill>
);

const Scene5: React.FC<{ local: number }> = ({ local }) => (
  // Pos ronda: Ardi melambat (badan tegak sedikit, lean -4, bukan pose
  // jalan santai yang sama dengan S1), lampu pos berkedip dari 3D,
  // anjing BESAR (skala 1.15, dulu 0.9 kebaca kapibara) di depan pos.
  <AbsoluteFill>
    <BottomFill y={1560} />
    <ArdiRiding x={-140} y={506} scale={1.78} local={local} expr="worried" lean={-8} />
    <Dog x={700} y={1230} scale={1.15} local={local} />
  </AbsoluteFill>
);

const Scene6: React.FC<{ local: number }> = ({ local }) => {
  // Dua fase dalam satu shot: spion (local<185), lalu Ardi menoleh dan
  // jalan kosong. Split di local 185 = kata "menoleh" v3 (47.62 dtk,
  // WhisperX "menolai"). Mid still (local 126) masih fase spion.
  if (local < 185) {
    return <MirrorShot local={local} />;
  }
  return (
    <AbsoluteFill>
      <BottomFill y={1560} />
      <ArdiRiding x={-140} y={506} scale={1.78} local={local} expr="worried" lookBack />
    </AbsoluteFill>
  );
};

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // Motor mogok: Ardi diam (dead, tanpa getar, lampu depan MATI),
  // tangan starter menekan 3x di dekat stang, lampu jalan padam
  // satu-satu, detak jantung. Jendela tekan 26/71/116: tekan ke-3
  // puncaknya di local 120 = still tengah S7, jadi usaha starter
  // kebaca di still (dulu jendela 30/60/90, still tengah kosong).
  const press = (i: number) => {
    const t0 = 26 + i * 45;
    if (local < t0 || local > t0 + 8) return 0;
    return Math.sin(((local - t0) / 8) * Math.PI) * 8;
  };
  const pressY = press(0) + press(1) + press(2);
  return (
    <AbsoluteFill>
      <StreetLamps local={local} />
      <BottomFill y={1560} />
      {/* Ardi membungkuk ke starter (lean 12, dulu 8 = hampir tegak),
          tangan kanan DI GRIP stang (885,985 = posisi tangan ArdiRiding
          sebenarnya) menekan TOMBOL STARTER merah di bawah grip.
          Dulu tangan lingkaran di (852,952) tanpa tombol, kebaca knop. */}
      <ArdiRiding x={-140} y={506} scale={1.78} local={local} expr="worried" lean={12} dead />
      <div style={{ position: "absolute", left: 892, top: 1000, width: 26, height: 26, borderRadius: "50%", background: "#c23a12", border: `4px solid ${INK}`, zIndex: 4 }} />
      <div style={{ position: "absolute", left: 858, top: 958 + pressY, width: 56, height: 56, borderRadius: "50%", background: SKIN, border: `5px solid ${INK}`, zIndex: 5 }} />
      <HeartbeatVignette local={local} period={27} />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => {
  // LUBANG CERITA diperbaiki 29 Nov 2026 (pilihan bill): STARTER KEEMPAT
  // di S8. Fase v3 (kata TERUKUR WhisperX v3, S8 mulai frame 1800):
  // Fase 1 (local<251): telepon ibu, tidak diangkat, wajah tegang, HP di
  // samping pipi. Fase 2 (251-350): HP diturunkan, tangan menekan starter
  // keempat ("starter" 68.36 dtk -> local 251). HIDUP local>=365 ("hidup"
  // 72.16 dtk -> local 365, lampu depan menyala + motor lebih terang),
  // wajah Ardi lega sebentar (content, 251-350) lalu tegang (worried).
  const phoneO = local < 251 ? 1 : interpolate(local, [251, 266], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const starter = local >= 251 && local < 350;
  const alive = local >= 365;
  const expr: "worried" | "content" = local >= 251 && local < 350 ? "content" : "worried";
  return (
    <AbsoluteFill>
      <BottomFill y={1700} />
      <div style={{ opacity: alive ? 0.6 : 0.35 }}>
        <Motorcycle2D x={60} y={1250} scale={0.7} local={local} />
      </div>
      {/* lampu depan motor menyala saat hidup (setang di (396,1306),
          lampu di (420,1316)) */}
      {alive && (
        <div style={{ position: "absolute", left: 355, top: 1251, width: 130, height: 130, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,217,74,0.5) 0%, rgba(255,217,74,0) 70%)", zIndex: 3 }} />
      )}
      <ProfileCloseup x={90} y={400} scale={1.5} local={local} expr={expr} breath />
      {/* tangan menekan starter keempat di setang motor: LENGAN Ardi dari
          bahu close-up (430,1520) ke setang (400,1300) + tangan BESAR 84px
          + tombol starter merah. Dulu cuma lingkaran 56px tanpa lengan,
          hilang di balik motor kecil, usaha starter tidak kebaca. */}
      {starter && (
        <>
          <svg style={{ position: "absolute", left: 0, top: 0, zIndex: 4 }} width={1080} height={1920} viewBox="0 0 1080 1920">
            <line x1={430} y1={1530} x2={402} y2={1310} stroke={INK} strokeWidth={34} strokeLinecap="round" />
            <line x1={430} y1={1530} x2={402} y2={1310} stroke="#3a3f4a" strokeWidth={26} strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", left: 388, top: 1268, width: 30, height: 30, borderRadius: "50%", background: "#c23a12", border: `4px solid ${INK}`, zIndex: 4 }} />
          <div style={{ position: "absolute", left: 360, top: 1260, width: 84, height: 84, borderRadius: "50%", background: SKIN, border: `6px solid ${INK}`, zIndex: 5 }} />
        </>
      )}
      {/* HP di samping pipi + tangan memegangnya (dulu x=300, menutupi
          setengah wajah; sekarang x=150, tepi kanan HP di x=303, kepala
          mulai x=300, jadi hanya menyentuh tepi kepala) */}
      <div style={{ opacity: phoneO }}>
        <PhoneOverlay x={150} y={920} local={local} scale={0.9} />
        <div style={{ position: "absolute", left: 278, top: 1010, width: 40, height: 40, borderRadius: "50%", background: SKIN, border: `4px solid ${INK}`, zIndex: 5 }} />
      </div>
    </AbsoluteFill>
  );
};

const Scene9: React.FC<{ local: number }> = ({ local }) => (
  // Ardi KABUR ngebut (perbaikan 29 Nov 2026, komplain bill: "ini lagi
  // lari? tapi kaya lagi naikin motor sih"): label LARI -> KABUR, torso
  // condong 30 derajat + kepala menunduk (fast), garis kecepatan panjang
  // bergerak di belakang motor, jari-jari roda berputar 0,35 dtk/putaran.
  // Motor digeser ke kanan (x -40, dulu -140) supaya ada ruang di kiri
  // frame untuk garis kecepatan; dulu garis jatuh di luar frame kiri.
  <AbsoluteFill>
    <BottomFill y={1560} />
    <ArdiRiding x={-40} y={506} scale={1.78} local={local} expr="worried" lean={10} fast />
    <HeartbeatVignette local={local} period={18} />
  </AbsoluteFill>
);

const Scene10: React.FC<{ local: number }> = ({ local }) => (
  // Rumah Joglo wide: motor mendekat dari kiri, lampu teras berkedip (3D).
  // Jalan HORIZONTAL (world3d Scene10World pakai RoadH, dulu Road
  // perspektif). Pose beda dari S1: lean 2, santai lega.
  <AbsoluteFill>
    <BottomFill y={1500} />
    <ArdiRiding x={-100} y={568} scale={1.65} local={local} expr="stern" lean={2} />
  </AbsoluteFill>
);

const Scene11: React.FC<{ local: number }> = ({ local }) => (
  // PERBAIKAN BUG S6 lama: ibu BESAR di pintu (skala 1.55 = 806px,
  // setinggi Ardi), Ardi di kiri menghadap ibu. Karaoke di bawah
  // tidak menutupi dada (dada ibu ~1365, karaoke mulai ~1430).
  // POSE DINAMIS (dulu dua-duanya stand tegak, tangan lurus, muka sama):
  // ibu menunjuk ke Ardi (pointL) sambil bercerita, Ardi mendengarkan
  // takjub (worried + amazed). Bayangan kontak DIPERBAIKI (y = y BeanHead).
  // Tanaman pot isi teras kanan.
  <AbsoluteFill>
    <BottomFill kind="plank" y={1600} />
    <ContactShadow x={10} y={800} scale={1.5} />
    <BeanHead x={10} y={800} scale={1.5} kind="ardi" pose="worried" expr="amazed" local={local} />
    <ContactShadow x={560} y={780} scale={1.55} />
    <BeanHead x={560} y={780} scale={1.55} kind="ibu" pose="pointL" expr="worried" local={local} />
    <TerasPlant x={990} y={1440} scale={0.95} />
  </AbsoluteFill>
);

const Scene12: React.FC<{ local: number }> = ({ local }) => {
  // KONSISTENSI POSISI (bug: S11 Ardi kiri/ibu kanan, S12 ketukar):
  // sekarang S11-S14 SAMA: Ardi kiri, ibu kanan. v3: S12 hanya 62 frame
  // (D2 "Kamu pulang sendirian, kan?" 99.94-101.54 dtk) — ibu bicara,
  // HANYA mulut ibu yang bergerak (speak local 0-48), Ardi diam.
  // Anggukan Ardi pindah ke S13 (L12 mulai local 0 di sana).
  // Tanpa tetes keringat.
  return (
    <AbsoluteFill>
      <BottomFill kind="plank" y={1600} />
      <ContactShadow x={10} y={800} scale={1.5} />
      <BeanHead x={10} y={800} scale={1.5} kind="ardi" pose="stand" expr="worried" local={local} />
      <ContactShadow x={560} y={780} scale={1.55} />
      <BeanHead x={560} y={780} scale={1.55} kind="ibu" pose="pointL" expr="worried" local={local} speak={[0, 48]} />
      <TerasPlant x={990} y={1440} scale={0.95} />
    </AbsoluteFill>
  );
};

const Scene13: React.FC<{ local: number }> = ({ local }) => {
  // Lega palsu: Ardi tersenyum, helm DI TANGAN (dulu di tanah),
  // ibu memegang bahu dengan tangan ASLI (pose reachL: lengan kiri ibu
  // menjulur ke bahu kanan Ardi + jari mencengkeram; dulu ShoulderArm
  // garis cokelat lurus = tongkat). Posisi konsisten S11-S14: Ardi kiri,
  // ibu kanan. Lampu teras menyala tenang (3D, tanpa kedip).
  // v3: anggukan Ardi (L12 "Ardi mengangguk pelan") di awal shot,
  // local 0-18, pindahan dari S12.
  const nod = local < 18 ? Math.sin(interpolate(local, [0, 18], [0, Math.PI], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM })) * 6 : 0;
  return (
  <AbsoluteFill>
    <BottomFill kind="plank" y={1600} />
    <ContactShadow x={300} y={800} scale={1.5} />
    <div style={{ position: "absolute", left: 300, top: 800, transform: `rotate(${nod}deg)`, transformOrigin: "50% 30%" }}>
      <BeanHead x={0} y={0} scale={1.5} kind="ardi" pose="stand" expr="smile" local={local} />
    </div>
    <ContactShadow x={560} y={780} scale={1.55} />
    <BeanHead x={560} y={780} scale={1.55} kind="ibu" pose="reachL" expr="smile" local={local} />
    <Helmet x={620} y={1240} />
    <TerasPlant x={60} y={1440} scale={0.95} />
  </AbsoluteFill>
  );
};

const Scene14: React.FC<{ local: number }> = ({ local }) => (
  // Hantu DI BELAKANG Ardi (dulu di TENGAH antara ibu dan Ardi). v3:
  // hantu BICARA L13 (local 0-93), hanya mulut hantu yang bergerak;
  // ibu + Ardi diam membeku. v3-fix: hantu NAIK (y 560->470) supaya
  // mulutnya tidak tertutup kepala Ardi (mulut y~766, kepala Ardi ~829).
  // Hantu
  // digambar DULU (di belakang), lebih tinggi (y=560, skala 1.9) supaya
  // wajahnya menjulang DI ATAS kepala Ardi, rambut menjuntai di kedua
  // sisi Ardi, jari panjang mencengkeram bahu di posisi SAMA dengan
  // tangan ibu S13 (bahu Ardi: x 472 + 668, y 1162). Ibu di kanan kaget,
  // posisi konsisten S11-S14 (Ardi kiri, ibu kanan). Ardi membeku.
  <AbsoluteFill>
    <BottomFill kind="plank" y={1600} />
    <ContactShadow x={240} y={470} scale={1.9} />
    <BeanHead x={240} y={470} scale={1.9} kind="hantu" pose="stand" expr="shock" local={local} speak={[0, 93]} />
    <ContactShadow x={640} y={890} scale={1.25} />
    <BeanHead x={640} y={890} scale={1.25} kind="ibu" pose="worried" expr="frozen" local={local} />
    <ContactShadow x={300} y={820} scale={1.5} />
    <BeanHead x={300} y={820} scale={1.5} kind="ardi" pose="stand" expr="frozen" local={local} />
    <GhostHands hx1={472} hx2={668} y={1130} local={local} />
    <TerasPlant x={60} y={1440} scale={0.95} />
    <HeartbeatVignette local={local} period={18} />
  </AbsoluteFill>
);

const Scene15: React.FC<{ local: number }> = () => (
  // CUT TO BLACK total: overlay hitam di Video32 menutupi segalanya.
  <AbsoluteFill />
);

const SCENES: React.FC<{ local: number }>[] = [
  Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8,
  Scene9, Scene10, Scene11, Scene12, Scene13, Scene14, Scene15,
];

/** Span adegan = SHOTS di story.ts (v3: batas mengikuti onset VO v3,
 *  bukan 240 frame per shot lagi). */
const SCENE_SPANS: [number, number][] = SHOTS.map((s) => [s.startFrame, s.endFrame] as [number, number]);

const sceneFromFrame = (frame: number): number => {
  const s = shotAt(frame);
  return s.scene - 1;
};

/** Label waktu + tempat per adegan (BEAT_LABELS di story.ts). */
const BEAT_LABEL_TEXT: Record<number, string> = Object.fromEntries(BEAT_LABELS.map((b) => [b.scene - 1, b.text]));

/** SATU kata kunci BESAR per beat (aturan @tauugaksih, Bahasa Indonesia):
 *  satu kata per beat, huruf tebal Poppins ExtraBold putih outline hitam. */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number; left?: number }> = {
  0: { word: "PULANG", at: 0, dur: 200, fontSize: 120 },
  1: { word: "ARDI?", at: 0, dur: 200, fontSize: 120, left: -40, top: 480 }, // top 480: bulan di (860,300) tidak tertutup "?" lagi
  2: { word: "JANGAN MENOLEH", at: 0, dur: 200, fontSize: 64, top: 250 },
  3: { word: "DI BELAKANGMU", at: 0, dur: 200, fontSize: 76, top: 200 },
  4: { word: "POS RONDA", at: 0, dur: 200, fontSize: 96 },
  5: { word: "SPION", at: 0, dur: 200, fontSize: 120 },
  6: { word: "MOGOK", at: 0, dur: 200, fontSize: 120, left: -40 },
  7: { word: "TIDAK DIANGKAT", at: 0, dur: 200, fontSize: 96, left: -40 },
  8: { word: "KABUR", at: 0, dur: 200, fontSize: 130, left: -40 },
  9: { word: "RUMAH", at: 0, dur: 200, fontSize: 120 },
  10: { word: "BERKEDIP", at: 0, dur: 200, fontSize: 110 },
  11: { word: "SENDIRIAN?", at: 0, dur: 200, fontSize: 96 },
  12: { word: "LEGA", at: 0, dur: 200, fontSize: 130 },
  13: { word: "MASIH DI SINI", at: 0, dur: 200, fontSize: 76, top: 220, left: -40 },
};

export const Video32: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  const showLabel = local < 150;
  // KAMERA LOCKED-OFF (aturan kamera bill 28 Nov): hanya 2 push-in.
  // S1 hook: cepat 1 -> 1.14 dalam 60 frame; S14 hantu: lambat 1 -> 1.08.
  const zoom =
    scene === 0
      ? interpolate(local, [0, 60], [1, 1.14], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM })
      : scene === 13
        ? interpolate(local, [0, 120], [1, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM })
        : 1;

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bw = BEAT_WORDS[scene];
  const showBeatWord = !!bw && local >= bw.at && local < bw.at + bw.dur;
  const black = frame >= BLACK_AT;

  const Current = SCENES[scene];
  return (
    <AbsoluteFill style={{ background: "#0e1424" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "50% 55%" }}>
        <World3D scene={scene} local={local} />
        <Current local={local} />
      </div>
      {showLabel && label && !black && <DateLabel text={label} />}
      {showBeatWord && bw && !black && <BeatWord word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} left={bw.left} />}
      {phrase && !black && <KaraokeText phrase={phrase.phrase} />}
      {black && (
        <div style={{ position: "absolute", inset: 0, background: "#000000", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10 }}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 900, fontSize: 84, letterSpacing: 6, color: "#ffffff", textAlign: "center", textShadow: "5px 0 0 #241726, -5px 0 0 #241726, 0 5px 0 #241726, 0 -5px 0 #241726" }}>
            YANG IKUT PULANG
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
