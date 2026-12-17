// "Video33": PENUMPANG TERAKHIR (video test, 60 detik, horor Indonesia).
// Joko tukang ojek mengantar penumpang ke Gang Melati No. 7, rumah kosong,
// penumpang membayar uang 1987 lalu hilang; malam berikutnya ia melambai
// lagi. Gaya Lorong Sebelas: kamera statis, hard cut per frasa, close-up
// hanya saat emosi memuncak, detail shot benda sebelum twist, akhir loop.
// 15 adegan (span grid 120 frame; diganti onset VO terukur WhisperX),
// 2 lokasi (ujung gang + rumah kosong). Teks layar Bahasa Indonesia.
// KARAKTER: Joko (jaket hijau ojek, helm hijau, motor matic merah),
// Penumpang (rambut hitam sangat panjang, wajah pucat, kebaya putih
// kotor, jari panjang). Palet tetap per tokoh.
// NADA: horor tenang-tegang, VO Alvar pelan. GERAK: PREMIUM lambat
// (cubic-bezier(0.4,0,0.2,1), 350-600 ms, overshoot 0%). Tanpa pantulan.
// KAMERA (aturan kamera bill 28 Nov): LOCKED-OFF; hanya 2 push-in
// (cepat 1->1.14 di hook S1, lambat 1->1.08 ke wajah penumpang S5);
// satu paralaks jalan malam S6; panX = 0, panY = 0.
// MULUT (aturan tetap): NARASI SAJA, tidak ada dialog. Mulut = bentuk
// tetap sesuai ekspresi, TIDAK bergerak mengikuti narasi. Tidak ada
// prop speak di video ini.
// Palet komplementer KONSISTEN: teal/biru malam dingin lawan kuning
// hangat lampu jalan. Aksen merah: lampu rem + angka 7.
// Motif yang diulang: SPION MOTOR (S7) + UANG 1987 (S11, S13).
// Teks karaoke Poppins ExtraBold putih outline hitam tebal, 96-100px
// (5-7% tinggi frame, ala Lorong Sebelas), maks 2 baris, kata kunci
// kuning, bottom 150 (di bawah kaki karakter supaya tidak menutupi
// badan). Vignette permanen + blur latar (bokeh) di close-up S5/S8/S13.
// TOTAL_FRAMES = 1800. world3d.tsx dunia gang malam + rumah kosong.
import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { KARAOKE } from "./karaoke";
import { World3D } from "./world3d";
import { BEAT_LABELS, SHOTS, shotAt } from "./story";

const INK = "#241726"; // plum ink, bean-head canon (v01/toon.ts)
const SKIN = "#ffe2c2";
const SKIN_SHADE = "#f0c09e";
const MOUTH_DARK = "#5a1e28";
const TROUSER = "#2e2e34";
const TROUSER_DARK = "#1e1e22";
const BOOT = "#3a2a1a";
const JACKET_GREEN = "#2a6a34";
const JACKET_DARK = "#1e4a26";
const HELMET_GREEN = "#2a7a3a";
// Easing PREMIUM (MOTION.md): cubic-bezier(0.4,0,0.2,1), overshoot 0%.
const PREMIUM = Easing.bezier(0.4, 0, 0.2, 1);

type CharKind = "joko" | "penumpang";
type CharPose = "stand" | "point" | "pointL" | "reachL" | "walk" | "worried" | "wave" | "stop";
type Expr = "amazed" | "stern" | "worried" | "shock" | "frozen" | "smile" | "content" | "sad" | "angry" | "laugh";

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
  kind = "joko",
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
  // di frame yang sama.
  const blink = (local + Math.floor(x / 50) + boff) % 90 < 4;
  // Lambaian tangan (pose wave): naik-turun pelan, bukan putaran.
  const waveY = pose === "wave" ? Math.sin(local * 0.25) * 8 : 0;
  // Napas idle: dada naik-turun SANGAT pelan (2px), bukan goyang badan.
  const breathY = pose !== "walk" ? Math.sin(local * 0.06) * 2 : 0;

  const EX = 152;
  const EX2 = 208;
  const EY = 118;
  const MX = 180;
  const MY = 152;

  const eyes = () => {
    if (kind === "penumpang") {
      // Mata penumpang: hitam besar + cekung gelap di bawah, kosong.
      return (
        <>
          <ellipse cx={EX} cy={EY} rx={19} ry={23} fill="#0a0a0a" />
          <ellipse cx={EX2} cy={EY} rx={19} ry={23} fill="#0a0a0a" />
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
        return (
          <>
            <path d={`M ${EX - 12} ${EY - 10} L ${EX + 12} ${EY} L ${EX - 12} ${EY + 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${EX2 + 12} ${EY - 10} L ${EX2 - 12} ${EY} L ${EX2 + 12} ${EY + 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case "laugh":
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

  // MULUT: bentuk TETAP sesuai ekspresi saja (aturan mulut bill).
  // Tidak ada animasi mulut mengikuti narasi. Video ini narasi saja,
  // tidak ada dialog, jadi tidak ada prop speak.
  const mouth = () => {
    if (kind === "penumpang") {
      // Mulut penumpang: garis tipis gelap, hampir tidak ada.
      return <path d={`M ${MX - 10} ${MY + 2} L ${MX + 10} ${MY + 2}`} fill="none" stroke="#3a1a1a" strokeWidth={4} strokeLinecap="round" />;
    }
    switch (expr) {
      case "frozen":
        return <path d={`M ${MX - 13} ${MY + 2} L ${MX + 13} ${MY + 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "amazed":
        return <ellipse cx={MX + 4} cy={MY} rx={7} ry={8} fill={MOUTH_DARK} stroke={INK} strokeWidth={3} />;
      case "shock":
        return <ellipse cx={MX} cy={MY + 2} rx={15} ry={18} fill={MOUTH_DARK} stroke={INK} strokeWidth={4} />;
      case "angry":
        return <path d={`M ${MX - 14} ${MY + 2} L ${MX + 14} ${MY + 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "laugh":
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
      case "smile":
        return <path d={`M ${MX - 20} ${MY - 4} A 20 12 0 0 0 ${MX + 20} ${MY - 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "content":
        return <path d={`M ${MX - 14} ${MY - 2} A 14 9 0 0 0 ${MX + 14} ${MY - 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      default:
        return <line x1={MX - 12} y1={MY} x2={MX + 12} y2={MY - 1} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    }
  };

  const armLPath =
    pose === "pointL"
      ? "M115,228 Q71,198 49,166"
      : pose === "reachL"
        ? "M115,228 Q88,246 70,238"
        : pose === "worried"
          ? "M115,228 Q89,276 85,322"
          : pose === "wave"
            ? "M115,228 Q80,170 66,110"
            : "M115,228 Q101,282 107,336";
  const armLHand: [number, number] = pose === "pointL" ? [49, 166] : pose === "reachL" ? [70, 238] : pose === "worried" ? [85, 322] : pose === "wave" ? [66, 110] : [107, 336];
  const armRPath =
    pose === "point"
      ? "M245,228 Q289,198 311,166"
      : pose === "wave"
        ? "M245,228 Q292,190 306,140"
        : pose === "stop"
          ? "M245,228 Q296,176 304,120"
          : pose === "worried"
            ? "M245,228 Q271,276 275,322"
            : "M245,228 Q259,282 253,336";
  const armRHand: [number, number] =
    pose === "point" ? [311, 166] : pose === "wave" ? [306, 140] : pose === "stop" ? [304, 120] : pose === "worried" ? [275, 322] : [253, 336];

  const bodyFill = kind === "joko" ? JACKET_GREEN : "#d8d2c2";
  // Lengan TEBAL ala Lorong Sebelas (dulu garis tipis 8px + tangan
  // bola r9, kebaca stickman): lengan = tabung berisi warna baju.
  const armFill = kind === "penumpang" ? "#d8d2c2" : JACKET_GREEN;
  const skinFill = kind === "penumpang" ? "#e8e8e0" : SKIN;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + bob + breathY,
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
        </defs>

        {/* kaki: celana gelap TEBAL (dulu garis tipis 10-14px, kebaca
            stickman) + sepatu lebih besar */}
        <g transform={`translate(0 ${-liftL})`}>
          <line x1={160} y1={378} x2={157} y2={490} stroke={TROUSER_DARK} strokeWidth={26} strokeLinecap="round" />
          <line x1={160} y1={378} x2={157} y2={490} stroke={TROUSER} strokeWidth={18} strokeLinecap="round" />
          <rect x={136} y={482} width={46} height={20} rx={8} fill={BOOT} stroke={INK} strokeWidth={3.5} />
        </g>
        <g transform={`translate(0 ${-liftR})`}>
          <line x1={200} y1={378} x2={203} y2={490} stroke={TROUSER_DARK} strokeWidth={26} strokeLinecap="round" />
          <line x1={200} y1={378} x2={203} y2={490} stroke={TROUSER} strokeWidth={18} strokeLinecap="round" />
          <rect x={182} y={482} width={46} height={20} rx={8} fill={BOOT} stroke={INK} strokeWidth={3.5} />
        </g>

        {/* badan kapsul, outline plum */}
        <path
          d="M180,198 C220,198 245,228 245,286 C245,340 220,388 180,388 C140,388 115,340 115,286 C115,228 140,198 180,198 Z"
          fill={bodyFill}
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        {/* rim light 3-6px di sisi sumber cahaya (kanan) */}
        <path d="M240,235 C246,290 232,350 205,382" fill="none" stroke="#c9d4ff" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
        {/* penumpang: kebaya putih kotor panjang menutupi kaki */}
        {kind === "penumpang" && (
          <path
            d="M180,300 C230,300 250,360 248,500 L112,500 C110,360 130,300 180,300 Z"
            fill="#d8d2c2"
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        )}
        {/* joko: logo ojek + kantong jaket */}
        {kind === "joko" && (
          <>
            <circle cx={180} cy={280} r={16} fill="#f2a93b" stroke={INK} strokeWidth={3} />
            <path d="M172,280 L180,272 L188,280 L180,288 Z" fill={INK} />
            <path d="M140,330 L220,330 L215,375 L145,375 Z" fill={JACKET_DARK} stroke={INK} strokeWidth={3} />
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
        {/* rambut / helm per kind */}
        {kind === "joko" && (
          <>
            {/* helm hijau ojek: kubah + visor bening + tali */}
            <path d="M92,84 C92,20 132,4 180,4 C228,4 268,20 268,84 C250,58 220,46 180,46 C140,46 110,58 92,84 Z" fill={HELMET_GREEN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d="M96,84 L264,84 L264,104 C220,92 140,92 96,104 Z" fill="#cfe4ff" stroke={INK} strokeWidth={4} opacity={0.9} />
            <path d="M180,4 L180,44" stroke="#f2a93b" strokeWidth={5} strokeLinecap="round" />
            <path d="M110,150 Q100,190 108,210" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          </>
        )}
        {kind === "penumpang" && (
          <>
            {/* rambut hitam SANGAT panjang menutupi sisi wajah sampai
                bawah bahu, 5-7 helai tipis bergelombang di tepi */}
            <path d="M88,40 C84,-6 130,-10 180,-10 C230,-10 276,-6 272,40 C278,120 272,220 258,300 C250,220 246,140 240,80 C220,44 200,36 180,36 C160,36 140,44 120,80 C114,140 110,220 102,300 C88,220 82,120 88,40 Z" fill="#0a0a0a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M120,60 C130,30 150,22 180,22 C210,22 230,30 240,60" fill="none" stroke="#0a0a0a" strokeWidth={10} strokeLinecap="round" />
          </>
        )}
        {/* rim light tepi kanan kepala */}
        <path d="M268,55 C280,95 276,150 244,184" fill="none" stroke="#c9d4ff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        {/* wajah */}
        {brows()}
        {eyes()}
        {/* pipi merona ala Lorong Sebelas (Joko saja; penumpang tetap
            pipi pucat dingin dari PenumpangFace) */}
        {kind === "joko" && (
          <>
            <ellipse cx={128} cy={146} rx={15} ry={9} fill="#f2a0a0" opacity={0.75} />
            <ellipse cx={232} cy={146} rx={15} ry={9} fill="#f2a0a0" opacity={0.75} />
          </>
        )}
        {mouth()}

        {/* lengan digambar SETELAH kepala supaya tangan terangkat
            terlihat di depan wajah. Lengan TEBAL (outline 30 + isi 22),
            tangan r17 berkulit, bukan titik kecil. */}
        <g transform={`translate(0 ${-armLiftL})`}>
          <path d={armLPath} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
          <path d={armLPath} fill="none" stroke={armFill} strokeWidth={22} strokeLinecap="round" />
          <circle cx={armLHand[0]} cy={armLHand[1]} r={17} fill={skinFill} stroke={INK} strokeWidth={4} />
        </g>
        <g transform={`translate(0 ${-armLiftR + waveY})`}>
          <path d={armRPath} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
          <path d={armRPath} fill="none" stroke={armFill} strokeWidth={22} strokeLinecap="round" />
          <circle cx={armRHand[0]} cy={armRHand[1] + waveY} r={17} fill={skinFill} stroke={INK} strokeWidth={4} />
        </g>
      </svg>
    </div>
  );
};

/** Bayangan kontak kecil di bawah kaki supaya karakter "menapak". */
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

/** Karaoke text ala Lorong Sebelas: huruf BESAR 96-100px (5-7% tinggi
 *  frame 1920), sans-serif tebal membulat, putih outline hitam TEBAL,
 *  kata kunci kuning, 2-5 kata per baris, maks 2 baris, rata tengah di
 *  sepertiga bawah (bottom 150, di bawah kaki karakter supaya tidak
 *  menutupi badan). Dulu 30-46px satu baris nowrap, kekecilan dan
 *  meluber. Font mengecil sampai 64px hanya bila frasa butuh 3 baris. */
const karaokeLayout = (phrase: string): { fontSize: number; lines: string[] } => {
  const words = phrase.split(" ");
  for (let fs = 100; fs >= 64; fs -= 4) {
    const maxChars = Math.floor(980 / (fs * 0.55));
    const lines: string[] = [];
    let cur = "";
    for (const w of words) {
      const next = cur ? `${cur} ${w}` : w;
      if (next.length <= maxChars) cur = next;
      else {
        lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    if (lines.length <= 2) return { fontSize: fs, lines };
  }
  return { fontSize: 64, lines: [phrase] };
};

const OUTLINE =
  "0 3px 0 #000000, 3px 0 0 #000000, -3px 0 0 #000000, 0 -3px 0 #000000, 2px 2px 0 #000000, -2px 2px 0 #000000, 2px -2px 0 #000000, -2px -2px 0 #000000, 0 6px 12px rgba(0,0,0,0.55)";

const OUTLINE_BIG =
  "0 5px 0 #000000, 5px 0 0 #000000, -5px 0 0 #000000, 0 -5px 0 #000000, 3px 3px 0 #000000, -3px 3px 0 #000000, 3px -3px 0 #000000, -3px -3px 0 #000000, 0 8px 16px rgba(0,0,0,0.6)";

const KaraokeText: React.FC<{ phrase: string; highlight?: string }> = ({ phrase, highlight }) => {
  const { fontSize, lines } = karaokeLayout(phrase);
  const renderLine = (line: string, li: number) => {
    if (!highlight || !line.includes(highlight)) {
      return <span key={li}>{line}</span>;
    }
    const parts = line.split(highlight);
    return (
      <span key={li}>
        {parts.map((p, i) => (
          <React.Fragment key={i}>
            {p}
            {i < parts.length - 1 && <span style={{ color: "#ffd94a" }}>{highlight}</span>}
          </React.Fragment>
        ))}
      </span>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, display: "flex", flexDirection: "column", alignItems: "center", paddingLeft: 30, paddingRight: 30, textAlign: "center", zIndex: 6 }}>
      {lines.map((line, li) => (
        <div key={li} style={{ fontFamily: "Poppins, 'Poppins ExtraBold', Arial, sans-serif", fontWeight: 800, fontSize, lineHeight: 1.12, color: "#ffffff", textShadow: OUTLINE_BIG, whiteSpace: "nowrap" }}>
          {renderLine(line, li)}
        </div>
      ))}
    </div>
  );
};

/** Label tahun + tempat (wajib sejak video 5): tampil di awal tiap beat. */
const DateLabel: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", justifyContent: "center" }}>
    <div style={{ fontFamily: "Poppins, 'Poppins ExtraBold', Arial, sans-serif", fontWeight: 800, fontSize: 44, lineHeight: 1.15, color: "#ffffff", textShadow: OUTLINE, backgroundColor: "rgba(0,0,0,0.45)", borderRadius: 18, padding: "14px 28px", textAlign: "center" }}>
      {text}
    </div>
  </div>
);

/** SATU KATA KUNCI BESAR per beat (aturan @tauugaksih): satu kata per beat,
 *  huruf tebal Poppins ExtraBold putih outline hitam, di tengah frame.
 *  Muncul dengan masuk dari bawah 20 px + scale 0.97 -> 1, PREMIUM. */
const BeatWord: React.FC<{ word: string; local: number; top?: number; fontSize?: number; left?: number; width?: number }> = ({ word, local, top = 380, fontSize = 110, left = 0, width = 1080 }) => {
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

/** Isi bawah frame: aspal + rumput liar tepi gang atau debu halaman,
 *  supaya tidak ada bidang gelap kosong >25% frame. */
const BottomFill: React.FC<{ kind?: "asphalt" | "dust"; y?: number }> = ({ kind = "asphalt", y = 1560 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, height: 1920 - y, zIndex: 2, pointerEvents: "none" }}>
    {kind === "asphalt" ? (
      <svg width={1080} height={1920 - y} viewBox={`0 0 1080 ${1920 - y}`}>
        <ellipse cx={540} cy={(1920 - y) / 2} rx={520} ry={(1920 - y) / 2} fill="#2a3a55" opacity={0.25} />
        {[60, 180, 300, 430, 560, 680, 800, 920, 1020].map((x, i) => (
          <g key={i}>
            <path d={`M ${x} ${1920 - y} L ${x + 8} ${1920 - y - 90 - (i % 3) * 30} L ${x + 16} ${1920 - y}`} fill={i % 2 ? "#1e3a1e" : "#2a4a26"} stroke="#12200f" strokeWidth={2} />
            <path d={`M ${x + 20} ${1920 - y} L ${x + 26} ${1920 - y - 60 - (i % 2) * 25} L ${x + 32} ${1920 - y}`} fill="#1e3a1e" stroke="#12200f" strokeWidth={2} />
          </g>
        ))}
        {[150, 480, 760, 1000].map((x, i) => (
          <ellipse key={`st${i}`} cx={x} cy={1920 - y - 16} rx={36 - (i % 2) * 10} ry={14} fill="#3a3a36" stroke="#22221f" strokeWidth={3} />
        ))}
        {/* sampah kertas + daun kering di tepi gang */}
        <rect x={220} y={1920 - y - 40} width={46} height={30} rx={4} fill="#c9b89a" stroke="#6a5a42" strokeWidth={2} transform="rotate(-12 220 300)" />
        <rect x={820} y={1920 - y - 52} width={40} height={26} rx={4} fill="#8a7a5a" stroke="#4a3a28" strokeWidth={2} transform="rotate(9 820 300)" />
      </svg>
    ) : (
      <svg width={1080} height={1920 - y} viewBox={`0 0 1080 ${1920 - y}`}>
        <rect x={0} y={0} width={1080} height={1920 - y} fill="#4a3826" />
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={i} cx={140 + i * 200} cy={60 + (i % 2) * 40} rx={120} ry={18} fill="#5a4630" opacity={0.5} />
        ))}
        {[100, 350, 620, 900].map((x, i) => (
          <path key={i} d={`M ${x} ${1920 - y} L ${x + 6} ${1920 - y - 70 - (i % 2) * 20} L ${x + 12} ${1920 - y}`} fill="#1e3a1e" stroke="#12200f" strokeWidth={2} />
        ))}
        <ellipse cx={540} cy={40} rx={300} ry={16} fill="#f2a93b" opacity={0.12} />
      </svg>
    )}
  </div>
);

/** Vignette PERMANEN ala Lorong Sebelas: tepi frame gelap lembut di
 *  SEMUA shot (dulu hanya detak jantung di S8/S13). */
const Vignette: React.FC = () => (
  <div style={{ position: "absolute", inset: -40, background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 52%, rgba(5,5,12,0.38) 100%)", zIndex: 4, pointerEvents: "none" }} />
);

/** Detak jantung visual: vignette mengencang seirama detak. */
const HeartbeatVignette: React.FC<{ local: number; period?: number }> = ({ local, period = 27 }) => {
  const ph = (local % period) / period;
  const beat = ph < 0.25 ? Math.sin((ph / 0.25) * Math.PI) : 0;
  return (
    <div style={{ position: "absolute", inset: -40, background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(10,0,0,0.5) 100%)", transform: `scale(${1 + beat * 0.04})`, zIndex: 4, pointerEvents: "none" }} />
  );
};

/** Joko + motor matic SATU unit profil samping (pola ArdiRiding v32):
 *  Joko duduk di jok (pinggul di atas jok), tangan di stang, kaki menekuk
 *  menapak footrest, kedua roda sejajar di satu garis tanah (y=480).
 *  Motor matic MERAH, jaket hijau, helm hijau. `lean` = badan condong.
 *  `lookBack` = kepala menoleh ke belakang (S12). */
const JokoRiding: React.FC<{
  x: number;
  y: number;
  scale?: number;
  local?: number;
  expr?: "stern" | "worried" | "shock" | "content";
  lookBack?: boolean;
  lean?: number;
  fast?: boolean;
}> = ({ x, y, scale = 1, local = 0, expr = "stern", lookBack = false, lean = 0, fast = false }) => {
  const vib = Math.sin(local * 0.9) * 2;
  const eye =
    expr === "shock" ? (
      <>
        <ellipse cx={428} cy={108} rx={13} ry={14} fill="#ffffff" stroke={INK} strokeWidth={4} />
        <circle cx={429} cy={109} r={5} fill={INK} />
      </>
    ) : expr === "worried" ? (
      <ellipse cx={428} cy={108} rx={5.5} ry={8} fill={INK} />
    ) : expr === "content" ? (
      <path d="M416,108 A12 10 0 0 1 440,108 Z" fill={INK} />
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
    ) : expr === "content" ? (
      <path d="M430,148 Q443,158 456,148" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    ) : (
      <line x1={432} y1={150} x2={452} y2={150} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    );
  return (
    <div style={{ position: "absolute", left: x, top: y + vib, width: 760, height: 560, transform: `scale(${scale})`, transformOrigin: "top left", zIndex: 3 }}>
      <svg width={760} height={560} viewBox="0 0 760 560">
        {/* garis kecepatan (hanya saat fast, S6): putih di kiri motor,
            di atas roda belakang supaya kelihatan di latar gelap */}
        {fast && (
          <g>
            {[0, 1, 2, 3].map((i) => {
              const x1 = 10 + ((local * 9 + i * 53) % 80);
              const y = 295 + i * 45;
              return <line key={i} x1={x1} y1={y} x2={x1 + 95} y2={y} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.65 - i * 0.1} />;
            })}
          </g>
        )}
        {/* bayangan kontak + genangan cahaya lampu */}
        <ellipse cx={380} cy={486} rx={255} ry={12} fill="#000000" opacity={0.28} />
        <ellipse cx={695} cy={486} rx={70} ry={9} fill="#ffd94a" opacity={0.14} />
        {/* roda matic: sejajar, satu garis tanah y=480 */}
        <circle cx={170} cy={420} r={60} fill="#14141a" stroke={INK} strokeWidth={6} />
        <circle cx={590} cy={420} r={60} fill="#14141a" stroke={INK} strokeWidth={6} />
        <circle cx={170} cy={420} r={24} fill="#8a8f96" stroke={INK} strokeWidth={4} />
        <circle cx={170} cy={420} r={8} fill="#565c68" />
        <circle cx={590} cy={420} r={24} fill="#8a8f96" stroke={INK} strokeWidth={4} />
        <circle cx={590} cy={420} r={8} fill="#565c68" />
        {/* bodi matic merah: deck rata + jok panjang (jok belakang KOSONG,
            penting untuk S7/S12: tidak ada penumpang di jok) */}
        <path d="M170,420 L285,345 L515,345 L590,420" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M300,330 L480,322 L545,350 L535,398 L320,398 Z" fill="#c23a12" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M320,340 L470,334 L500,352 L330,358 Z" fill="#e4572e" opacity={0.8} />
        {/* jok matic panjang, kosong */}
        <path d="M215,318 L350,308 L355,332 L220,340 Z" fill="#14141a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M520,325 L558,332 L552,372 L518,368 Z" fill="#c23a12" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* mesin + knalpot + lampu rem merah (aksen) */}
        <rect x={385} y={398} width={85} height={42} rx={8} fill="#565c68" stroke={INK} strokeWidth={4} />
        <path d="M470,428 L575,428" stroke="#8a8f96" strokeWidth={12} strokeLinecap="round" />
        <circle cx={578} cy={428} r={7} fill="#565c68" stroke={INK} strokeWidth={3} />
        <ellipse cx={168} cy={360} rx={10} ry={16} fill="#c23a12" stroke={INK} strokeWidth={3} />
        {/* garpu depan + setang + SPION (motif) + lampu bulat kecil */}
        <line x1={540} y1={335} x2={590} y2={420} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <path d="M535,340 L548,278 L584,272" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <line x1={560} y1={275} x2={586} y2={270} stroke="#14141a" strokeWidth={10} strokeLinecap="round" />
        <line x1={548} y1={278} x2={562} y2={228} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={567} cy={218} rx={17} ry={11} fill="#c9c9c9" stroke={INK} strokeWidth={4} />
        <circle cx={552} cy={348} r={20} fill="#ffd94a" opacity={0.25} />
        <circle cx={552} cy={348} r={13} fill="#fff3b0" stroke={INK} strokeWidth={4} />
        {/* footrest */}
        <rect x={425} y={424} width={36} height={10} rx={4} fill="#2a2a26" stroke={INK} strokeWidth={3} />
        {/* PENUNGGANG profil samping (menghadap kanan), condong ke depan */}
        <g transform={`rotate(${lean} 320 300)`}>
          {/* kaki jauh (lebih gelap, di belakang) */}
          <line x1={300} y1={300} x2={410} y2={372} stroke={INK} strokeWidth={24} strokeLinecap="round" />
          <line x1={300} y1={300} x2={410} y2={372} stroke="#1e1e22" strokeWidth={16} strokeLinecap="round" />
          <line x1={410} y1={372} x2={420} y2={418} stroke={INK} strokeWidth={24} strokeLinecap="round" />
          <line x1={410} y1={372} x2={420} y2={418} stroke="#1e1e22" strokeWidth={16} strokeLinecap="round" />
          <rect x={408} y={412} width={40} height={14} rx={6} fill="#2a1e10" stroke={INK} strokeWidth={3} />
          {/* badan: kapsul jaket hijau condong ke depan */}
          <g transform={`rotate(${16 + (fast ? 14 : 0)} 320 300)`}>
            <rect x={284} y={148} width={80} height={165} rx={34} fill={JACKET_GREEN} stroke={INK} strokeWidth={6} />
            <circle cx={324} cy={230} r={13} fill="#f2a93b" stroke={INK} strokeWidth={3} />
            <path d="M300,285 L348,285 L344,320 L304,320 Z" fill={JACKET_DARK} stroke={INK} strokeWidth={3} />
          </g>
          {/* lengan jauh (di belakang badan) */}
          <line x1={350} y1={185} x2={560} y2={268} stroke={INK} strokeWidth={20} strokeLinecap="round" />
          <line x1={350} y1={185} x2={560} y2={268} stroke={JACKET_DARK} strokeWidth={13} strokeLinecap="round" />
          {/* kaki dekat: paha ke depan-bawah, betis ke footrest, sepatu DI footrest */}
          <line x1={315} y1={295} x2={435} y2={368} stroke={INK} strokeWidth={28} strokeLinecap="round" />
          <line x1={315} y1={295} x2={435} y2={368} stroke={TROUSER} strokeWidth={20} strokeLinecap="round" />
          <line x1={435} y1={368} x2={448} y2={420} stroke={INK} strokeWidth={28} strokeLinecap="round" />
          <line x1={435} y1={368} x2={448} y2={420} stroke={TROUSER} strokeWidth={20} strokeLinecap="round" />
          <rect x={430} y={416} width={48} height={17} rx={7} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          {/* lengan dekat ke stang */}
          <line x1={368} y1={178} x2={575} y2={268} stroke={INK} strokeWidth={26} strokeLinecap="round" />
          <line x1={368} y1={178} x2={575} y2={268} stroke={JACKET_GREEN} strokeWidth={18} strokeLinecap="round" />
          <circle cx={576} cy={269} r={9} fill={SKIN} stroke={INK} strokeWidth={3} />
          {/* kepala profil + HELM HIJAU (menghadap kanan), menoleh =
              putar ke belakang; ngebut = menunduk ke depan 14 derajat. */}
          <g transform={lookBack ? "rotate(-12 370 160)" : fast ? "rotate(14 398 150)" : undefined}>
            <ellipse cx={398} cy={112} rx={56} ry={60} fill={SKIN} stroke={INK} strokeWidth={7} />
            {/* helm: kubah hijau menutupi atas kepala + visor bening */}
            <path d="M346,96 C344,52 372,42 400,44 C434,46 456,68 452,100 C442,74 422,64 400,66 C376,68 356,76 346,96 Z" fill={HELMET_GREEN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M348,96 L452,96 L452,112 C420,104 380,104 348,112 Z" fill="#cfe4ff" stroke={INK} strokeWidth={3} opacity={0.9} />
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

/** Close-up kepala Joko profil (S8): kepala besar menghadap kanan,
 *  helm hijau, bahu jaket hijau. Kepala ~440 unit, total 820 unit. */
const JokoProfile: React.FC<{ x: number; y: number; scale?: number; local?: number; expr?: "stern" | "worried" | "shock" | "content" }> = ({ x, y, scale = 1.5, local = 0, expr = "shock" }) => {
  const eye =
    expr === "shock" ? (
      <>
        <ellipse cx={452} cy={278} rx={26} ry={28} fill="#ffffff" stroke={INK} strokeWidth={6} />
        <circle cx={454} cy={280} r={10} fill={INK} />
      </>
    ) : expr === "worried" ? (
      <ellipse cx={452} cy={278} rx={11} ry={16} fill={INK} />
    ) : expr === "content" ? (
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
      <>
        <ellipse cx={462} cy={432} rx={30} ry={40} fill={MOUTH_DARK} stroke={INK} strokeWidth={5} />
        <ellipse cx={462} cy={436} rx={18} ry={27} fill="#1a0508" />
      </>
    ) : expr === "worried" ? (
      <path d="M450,402 Q462,392 474,402 Q484,412 494,402" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    ) : expr === "content" ? (
      <path d="M448,398 Q472,424 496,398" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    ) : (
      <line x1={450} y1={404} x2={492} y2={404} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 700, height: 820, transform: `scale(${scale})`, transformOrigin: "top left", zIndex: 3 }}>
      <svg width={700} height={820} viewBox="0 0 700 820">
        {/* bahu + jaket hijau */}
        {/* bahu LEBIH LEBAR dari kepala (dulu 340px < kepala 400px,
            kebaca mangkuk hijau di still S13) */}
        <path d="M120,820 L120,700 C120,630 230,600 350,600 C470,600 580,630 580,700 L580,820 Z" fill={JACKET_GREEN} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={350} cy={700} r={22} fill="#f2a93b" stroke={INK} strokeWidth={4} />
        {/* leher */}
        <rect x={310} y={500} width={90} height={130} fill={SKIN} stroke={INK} strokeWidth={6} />
        {/* kepala profil menghadap kanan */}
        <ellipse cx={340} cy={300} rx={200} ry={220} fill={SKIN} stroke={INK} strokeWidth={9} />
        {/* helm hijau + visor */}
        <path d="M150,280 C140,140 220,80 340,80 C460,80 530,150 528,270 C500,190 460,160 410,170 C380,130 300,125 270,165 C220,150 170,200 150,280 Z" fill={HELMET_GREEN} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* visor pendek di dahi kanan saja (dulu selebar wajah + garis
            kuning tengah, wajah kebaca depan bermata satu di still S8) */}
        <path d="M430,238 L545,238 L545,268 C505,258 465,254 430,252 Z" fill="#cfe4ff" stroke={INK} strokeWidth={4} opacity={0.9} />
        {/* telinga: bump "D" di tepi kiri kepala */}
        <path d="M152,308 C178,294 198,312 196,338 C194,362 174,376 150,368" fill={SKIN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M170,320 Q182,338 170,354" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
        {/* rim light bulan di tepi kanan kepala */}
        <path d="M520,180 C540,250 538,340 505,410" fill="none" stroke="#c9d4ff" strokeWidth={7} strokeLinecap="round" opacity={0.85} />
        {/* hidung profil MENONJOL keluar dari tepi wajah (dulu garis
            kecil di dalam wajah, profil tidak kebaca) */}
        <path d="M516,296 Q556,318 548,348 Q540,370 520,360" fill={SKIN} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {brow}
        {eye}
        {mouth}
      </svg>
    </div>
  );
};

/** Close-up wajah penumpang (S5): wajah pucat besar menghadap depan,
 *  mata hitam besar kosong, rambut hitam membingkai wajah, kebaya putih.
 *  Kepala ~500 unit, total 900 unit. */
const PenumpangFace: React.FC<{ x: number; y: number; scale?: number; local?: number }> = ({ x, y, scale = 1.4, local = 0 }) => {
  const sway = Math.sin(local * 0.07) * 6;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 760, height: 900, transform: `scale(${scale})`, transformOrigin: "top left", zIndex: 3 }}>
      <svg width={760} height={900} viewBox="0 0 760 900">
        {/* rambut belakang: massa hitam lebar sampai bawah bahu */}
        <path d="M380,40 C240,40 180,160 190,340 C196,480 180,640 200,820 L220,820 C210,640 220,480 216,340 L544,340 C540,480 550,640 540,820 L560,820 C580,640 564,480 570,340 C580,160 520,40 380,40 Z" fill="#0a0a0a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* bahu + kebaya putih kotor */}
        <path d="M180,900 L180,760 C180,690 270,660 380,660 C490,660 580,690 580,760 L580,900 Z" fill="#d8d2c2" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {/* kerah V kebaya: garis tipis, bukan kotak abu-abu (bug still S5) */}
        <path d="M340,680 L380,730 L420,680" fill="none" stroke="#b8b2a2" strokeWidth={5} strokeLinecap="round" />
        <path d="M250,800 Q380,830 510,800" fill="none" stroke="#b8b2a2" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
        {/* leher pucat */}
        <rect x={340} y={560} width={80} height={120} fill="#e8e8e0" stroke={INK} strokeWidth={6} />
        {/* wajah pucat */}
        <ellipse cx={380} cy={330} rx={190} ry={220} fill="#e8e8e0" stroke={INK} strokeWidth={9} />
        {/* poni rambut menutupi dahi */}
        <path d="M200,300 C210,170 290,120 380,120 C470,120 550,170 560,300 C530,220 480,190 380,190 C280,190 230,220 200,300 Z" fill="#0a0a0a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* dua helai rambut di depan bahu, bergoyang pelan */}
        <g transform={`translate(${sway} 0)`}>
          <path d="M230,320 C210,450 220,580 205,700" fill="none" stroke="#0a0a0a" strokeWidth={16} strokeLinecap="round" />
        </g>
        <g transform={`translate(${-sway} 0)`}>
          <path d="M530,320 C550,450 540,580 555,700" fill="none" stroke="#0a0a0a" strokeWidth={16} strokeLinecap="round" />
        </g>
        {/* rim light bulan di tepi kanan wajah */}
        <path d="M555,190 C575,260 572,380 535,450" fill="none" stroke="#c9d4ff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
        {/* mata hitam besar kosong + cekung gelap */}
        <ellipse cx={310} cy={330} rx={26} ry={32} fill="#0a0a0a" />
        <ellipse cx={450} cy={330} rx={26} ry={32} fill="#0a0a0a" />
        <path d="M286,366 Q310,376 334,366" fill="none" stroke="#8a8a86" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        <path d="M426,366 Q450,376 474,366" fill="none" stroke="#8a8a86" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        {/* alis tipis lurus */}
        <path d="M280,272 Q310,262 340,272" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M420,272 Q450,262 480,272" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        {/* mulut: garis tipis gelap */}
        <path d="M362,452 L398,452" stroke="#3a1a1a" strokeWidth={5} strokeLinecap="round" />
        {/* pipi pucat dingin */}
        <ellipse cx={300} cy={420} rx={26} ry={14} fill="#c9c9c2" opacity={0.5} />
        <ellipse cx={460} cy={420} rx={26} ry={14} fill="#c9c9c2" opacity={0.5} />
      </svg>
    </div>
  );
};

/** Spion besar (S7): kaca memantulkan JOK BELAKANG KOSONG.
 *  DIBANGUN ULANG v2: dulu MirrorShot menutup seluruh frame dengan
 *  latar #0a0e1a + lingkaran gelap + strip jalan mengambang, separuh
 *  frame void kosong. Sekarang transparan: dunia 3D gang malam
 *  (jalan, dinding, lampu, bulan) tembus di belakang kaca, hanya
 *  spion + BottomFill yang digambar di depan. Pantulan di kaca dibuat
 *  lebih terang: jok kosong jelas, lampu rem menyala, pantulan lampu
 *  jalan kuning di sudut kaca, garis jalan terang. */
const MirrorShot: React.FC<{ local: number }> = ({ local }) => {
  const shake = Math.sin(local * 0.35) * 1.5;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, width: 900, height: 640, transform: `rotate(${shake}deg)`, transformOrigin: "50% 50%", zIndex: 3, marginLeft: 90 }}>
        <svg width={800} height={560} viewBox="0 0 800 560">
          <defs>
            <clipPath id="mirrorGlass33">
              <ellipse cx={400} cy={260} rx={300} ry={185} />
            </clipPath>
          </defs>
          <line x1={400} y1={540} x2={400} y2={470} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <ellipse cx={400} cy={260} rx={330} ry={210} fill="#c9c9c9" stroke={INK} strokeWidth={8} />
          <ellipse cx={400} cy={260} rx={300} ry={185} fill="#1a2438" stroke={INK} strokeWidth={4} />
          <g clipPath="url(#mirrorGlass33)">
            {/* pantulan: langit malam + jalan + kabut di kaca, LEBIH TERANG */}
            <ellipse cx={400} cy={410} rx={280} ry={42} fill="#3a4258" opacity={0.95} />
            <ellipse cx={300} cy={385} rx={90} ry={18} fill="#a8b8d0" opacity={0.22} />
            <ellipse cx={520} cy={375} rx={70} ry={14} fill="#a8b8d0" opacity={0.16} />
            {/* pantulan lampu jalan kuning di sudut kiri atas kaca */}
            <ellipse cx={180} cy={130} rx={70} ry={46} fill="#f2a93b" opacity={0.35} />
            <circle cx={180} cy={130} r={18} fill="#ffd94a" opacity={0.85} />
            {/* jok belakang KOSONG dari belakang: jok lebar + sandaran
                tegak + lampu rem MENYALA + lengkung roda belakang,
                tidak ada orang. Siluet lebih terang supaya kebaca. */}
            <path d="M250,300 L550,300 L560,340 L240,340 Z" fill="#2e2e34" stroke="#8a8f96" strokeWidth={4} strokeLinejoin="round" />
            <path d="M270,300 L300,240 L500,240 L530,300 Z" fill="#3a3a40" stroke="#8a8f96" strokeWidth={3} strokeLinejoin="round" />
            <path d="M300,240 Q400,210 500,240" fill="none" stroke="#565c68" strokeWidth={10} strokeLinecap="round" />
            <ellipse cx={400} cy={360} rx={22} ry={11} fill="#e4572e" stroke={INK} strokeWidth={3} />
            <ellipse cx={400} cy={360} rx={34} ry={18} fill="#e4572e" opacity={0.25} />
            <path d="M280,380 Q400,340 520,380" fill="none" stroke="#14141a" strokeWidth={16} strokeLinecap="round" />
            {/* garis putus jalan di kaca, lebih terang */}
            <line x1={200} y1={430} x2={600} y2={430} stroke="#e8e2d2" strokeWidth={7} strokeDasharray="40 30" opacity={0.85} />
          </g>
          <path d="M140,150 L260,110" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
        </svg>
      </div>
      <BottomFill y={1500} />
    </AbsoluteFill>
  );
};

/** Tangan pucat dingin di bahu Joko (S8): telapak pipih + pergelangan
 *  lengan dari belakang leher + 4 jari pendek melengkung ke dalam
 *  (mencengkeram ringan). Dulu telapak bundar + jari panjang sejajar
 *  tanpa lengan, kebaca laba-laba/ubur-ubur di still S8 (crop zoom). */
const ColdHand: React.FC<{ x: number; y: number; local: number; scale?: number }> = ({ x, y, local, scale = 1 }) => {
  const enter = interpolate(local, [20, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM });
  const chill = Math.sin(local * 0.12) * 3;
  return (
    <div style={{ position: "absolute", left: x, top: y + chill, opacity: enter, zIndex: 5, pointerEvents: "none", transform: `scale(${scale})`, transformOrigin: "top left" }}>
      <svg width={300} height={320} viewBox="0 0 300 320">
        {/* pergelangan + lengan bawah datang dari belakang leher (kanan
            atas), LEBAR dan MENEMPEL ke telapak tanpa celah: ini tangan,
            bukan laba-laba (bug still v2fix: lengan lama tipis terpisah) */}
        <path d="M200,-10 L296,12 L262,128 L182,108 Z" fill="#e8e8e0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* telapak BESAR miring menempel di atas bahu */}
        <ellipse cx={140} cy={122} rx={78} ry={46} fill="#e8e8e0" stroke={INK} strokeWidth={5} transform="rotate(-12 140 122)" />
        {/* ibu jari TEBAL di sisi kiri, melengkung ke dalam */}
        <path d="M72,118 Q44,142 42,174" fill="none" stroke={INK} strokeWidth={23} strokeLinecap="round" />
        <path d="M72,118 Q44,142 42,174" fill="none" stroke="#e8e8e0" strokeWidth={15} strokeLinecap="round" />
        {/* 4 jari TEBAL dan PENDEK, mencengkeram ke bawah melewati bahu,
            jarak rapat (bukan kipas lebar), ujung melengkung ke dalam */}
        {[
          { fx: 96, dx: -14, len: 200, w: 17 },
          { fx: 122, dx: -8, len: 214, w: 18 },
          { fx: 148, dx: 0, len: 204, w: 17 },
          { fx: 172, dx: 6, len: 184, w: 15 },
        ].map((f, i) => {
          const d = `M ${f.fx} ${152} Q ${f.fx - 2} ${180} ${f.fx + f.dx} ${f.len}`;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke={INK} strokeWidth={f.w + 7} strokeLinecap="round" />
              <path d={d} fill="none" stroke="#e8e8e0" strokeWidth={f.w} strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Uang seratus rupiah 1987 (S11, S13): lembar merah-cokelat, angka 100
 *  besar, tulisan "1987" jelas, sedikit kusut (lipatan). */
const Money1987: React.FC<{ x: number; y: number; scale?: number; rotate?: number }> = ({ x, y, scale = 1, rotate = -8 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${scale}) rotate(${rotate}deg)`, transformOrigin: "center", zIndex: 4 }}>
    <svg width={420} height={220} viewBox="0 0 420 220">
      <rect x={8} y={8} width={404} height={204} rx={10} fill="#a83a2a" stroke={INK} strokeWidth={5} />
      <rect x={22} y={22} width={376} height={176} rx={6} fill="none" stroke="#e8d8b8" strokeWidth={3} />
      <circle cx={110} cy={110} r={52} fill="#e8d8b8" stroke={INK} strokeWidth={4} />
      <text x={110} y={128} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={56} fill="#a83a2a">100</text>
      <text x={300} y={100} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={40} fill="#e8d8b8">SERATUS</text>
      <text x={300} y={150} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={40} fill="#e8d8b8">RUPIAH</text>
      <text x={300} y={52} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={34} fill="#ffd94a">1987</text>
      {/* lipatan kusut */}
      <path d="M30,60 L120,90" stroke="#7a2a1e" strokeWidth={3} opacity={0.7} />
      <path d="M360,160 L300,180" stroke="#7a2a1e" strokeWidth={3} opacity={0.7} />
    </svg>
  </div>
);

/** Detail angka 7 di pagar (S10): pelat nomor rumah + sarang laba-laba. */
const HouseNumber7: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${scale})`, transformOrigin: "top left", zIndex: 4 }}>
    <svg width={520} height={420} viewBox="0 0 520 420">
      {/* pagar besi gelap */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={30 + i * 80} y={40} width={16} height={340} fill="#2a2a26" stroke={INK} strokeWidth={3} />
      ))}
      <rect x={10} y={120} width={500} height={18} fill="#2a2a26" stroke={INK} strokeWidth={3} />
      <rect x={10} y={300} width={500} height={18} fill="#2a2a26" stroke={INK} strokeWidth={3} />
      {/* pelat nomor + angka 7 merah */}
      <rect x={170} y={150} width={180} height={130} rx={10} fill="#e8d8b8" stroke={INK} strokeWidth={5} />
      <text x={260} y={258} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={110} fill="#c23a12">7</text>
      {/* sarang laba-laba di sudut */}
      <g stroke="#c9c9c9" strokeWidth={2.5} opacity={0.8}>
        <line x1={30} y1={40} x2={110} y2={40} />
        <line x1={30} y1={40} x2={30} y2={130} />
        <line x1={30} y1={40} x2={95} y2={105} />
        <path d="M55,40 Q60,70 45,95" fill="none" />
        <path d="M80,40 Q82,80 62,108" fill="none" />
      </g>
      {/* debu tebal di bawah pagar */}
      <ellipse cx={260} cy={395} rx={220} ry={16} fill="#6a5a42" opacity={0.5} />
    </svg>
  </div>
);


const Scene1: React.FC<{ local: number }> = ({ local }) => (
  // Hook: Joko di atas motor matic merah di ujung gang, lampu jalan
  // berkedip di 3D, bulan + kabut. Skala 1.78 supaya motor ~770px.
  <AbsoluteFill>
    <BottomFill y={1560} />
    <JokoRiding x={-140} y={506} scale={1.78} local={local} expr="stern" />
  </AbsoluteFill>
);

const Scene2: React.FC<{ local: number }> = ({ local }) => (
  // Joko menunggu: duduk di motor, idle (napas + kedip dari BeanHead
  // tidak dipakai di sini; getar motor + lampu berkedip 3D yang hidup),
  // tangan di stang, helm menoleh sedikit ke kiri-kanan mencari penumpang.
  <AbsoluteFill>
    <BottomFill y={1560} />
    <JokoRiding x={-300} y={430} scale={2.05} local={local} expr="stern" lean={-4} />
  </AbsoluteFill>
);

const Scene3: React.FC<{ local: number }> = ({ local }) => (
  // Perempuan BESAR di bawah lampu (skala 1.7 = 884px, 46% frame),
  // rambut panjang sampai bawah bahu, gaun putih kotor, tangan kanan
  // terangkat melambai (pose wave). Lampu berkedip dari 3D di atasnya.
  <AbsoluteFill>
    <BottomFill y={1560} />
    <ContactShadow x={360} y={640} scale={1.7} />
    <BeanHead x={360} y={640} scale={1.7} kind="penumpang" pose="wave" expr="sad" local={local} />
  </AbsoluteFill>
);

const Scene4: React.FC<{ local: number }> = ({ local }) => (
  // Medium shot penumpang melambai: badan + tangan terangkat kelihatan,
  // bukan tangan melayang. Dulu WavingHand saja, lengan tanpa badan.
  <AbsoluteFill>
    <BottomFill y={1560} />
    <ContactShadow x={300} y={500} scale={2.0} />
    <BeanHead x={300} y={500} scale={2.0} kind="penumpang" pose="wave" expr="sad" local={local} />
  </AbsoluteFill>
);

const Scene5: React.FC<{ local: number }> = ({ local }) => (
  // Close-up wajah penumpang pucat (kepala ~500 unit x 1.4 = 700px,
  // 36% frame; total figur ~1260px, 65% frame). Mata hitam kosong,
  // helai rambut bergoyang pelan, rim light bulan di tepi kanan.
  <AbsoluteFill>
    <BottomFill y={1700} />
    <PenumpangFace x={160} y={380} scale={1.4} local={local} />
  </AbsoluteFill>
);

const Scene6: React.FC<{ local: number }> = ({ local }) => (
  // Joko mengangguk (lean 2) lalu jalan: motor profil, paralaks dari
  // 3D (dinding + lampu bergeser), garis kecepatan tipis di belakang.
  <AbsoluteFill>
    <BottomFill y={1560} />
    <JokoRiding x={-140} y={506} scale={1.78} local={local} expr="stern" lean={2} fast />
  </AbsoluteFill>
);

const Scene7: React.FC<{ local: number }> = ({ local }) => {
  // Dua fase: spion (local<90) memantulkan jok KOSONG, lalu Joko
  // menoleh dan jalan kosong. Split di local 90.
  if (local < 90) {
    return <MirrorShot local={local} />;
  }
  return (
    <AbsoluteFill>
      <BottomFill y={1560} />
      <JokoRiding x={-140} y={506} scale={1.78} local={local} expr="worried" lookBack />
    </AbsoluteFill>
  );
};

const Scene8: React.FC<{ local: number }> = ({ local }) => (
  // Close-up profil Joko (kepala ~660px), tangan pucat dingin menempel
  // di bahunya dari belakang (ColdHand di x 640 y 1180 = bahu kanan
  // profil), detak jantung vignette.
  <AbsoluteFill>
    <BottomFill y={1700} />
    <JokoProfile x={90} y={400} scale={1.5} local={local} expr="shock" />
    <ColdHand x={600} y={1240} local={local} scale={1.5} />
    <HeartbeatVignette local={local} period={27} />
  </AbsoluteFill>
);

const Scene9: React.FC<{ local: number }> = ({ local }) => (
  // Rumah kosong wide: Joko di kiri di atas motor menatap rumah,
  // rumah gelap di kanan (3D), bulan, kabut.
  <AbsoluteFill>
    <BottomFill kind="dust" y={1500} />
    <JokoRiding x={-120} y={640} scale={1.25} local={local} expr="worried" />
  </AbsoluteFill>
);

const Scene10: React.FC<{ local: number }> = ({ local }) => (
  // Detail: angka 7 di pagar + sarang laba-laba + debu.
  <AbsoluteFill>
    <BottomFill kind="dust" y={1500} />
    <HouseNumber7 x={280} y={560} scale={1.0} />
  </AbsoluteFill>
);

const Scene11: React.FC<{ local: number }> = ({ local }) => (
  // Detail: uang 1987 dipegang DUA tangan asli — tangan pucat penumpang
  // dari atas (jari panjang menjuntai ke bawah menutupi tepi uang) dan
  // tangan Joko dari bawah (jari menekuk ke atas menutupi tepi uang).
  // Dulu dua lengan pipa + bola; jari-jari lama terpotong viewBox
  // (y 138-185 di viewBox 140), kebaca pengait di still S11.
  <AbsoluteFill>
    <BottomFill kind="dust" y={1500} />
    <Money1987 x={330} y={760} scale={1.15} rotate={-8} />
    {/* lengan kebaya putih penumpang dari atas */}
    <div style={{ position: "absolute", left: 480, top: 560, width: 220, height: 280, zIndex: 5 }}>
      <svg width={220} height={280} viewBox="0 0 220 280">
        <path d="M110,0 L110,90 C110,130 100,150 90,165" fill="none" stroke={INK} strokeWidth={52} strokeLinecap="round" />
        <path d="M110,0 L110,90 C110,130 100,150 90,165" fill="none" stroke="#d8d2c2" strokeWidth={40} strokeLinecap="round" />
        <ellipse cx={88} cy={178} rx={40} ry={30} fill="#e8e8e0" stroke={INK} strokeWidth={5} />
        {[0, 1, 2, 3].map((f) => {
          const fx = 58 + f * 20;
          return (
            <g key={f}>
              <path d={`M ${fx} ${200} Q ${fx - 3} ${232} ${fx - 6} ${258}`} fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
              <path d={`M ${fx} ${200} Q ${fx - 3} ${232} ${fx - 6} ${258}`} fill="none" stroke="#e8e8e0" strokeWidth={9} strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
    </div>
    {/* lengan jaket hijau Joko dari bawah */}
    <div style={{ position: "absolute", left: 480, top: 990, width: 220, height: 280, zIndex: 5 }}>
      <svg width={220} height={280} viewBox="0 -60 220 280">
        <path d="M110,220 L110,130 C110,90 100,70 90,55" fill="none" stroke={INK} strokeWidth={52} strokeLinecap="round" />
        <path d="M110,220 L110,130 C110,90 100,70 90,55" fill="none" stroke={JACKET_GREEN} strokeWidth={40} strokeLinecap="round" />
        <ellipse cx={88} cy={42} rx={40} ry={30} fill={SKIN} stroke={INK} strokeWidth={5} />
        {[0, 1, 2, 3].map((f) => {
          const fx = 58 + f * 20;
          return (
            <g key={f}>
              <path d={`M ${fx} ${20} Q ${fx - 3} ${-8} ${fx - 6} ${-28}`} fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
              <path d={`M ${fx} ${20} Q ${fx - 3} ${-8} ${fx - 6} ${-28}`} fill="none" stroke={SKIN} strokeWidth={9} strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
    </div>
  </AbsoluteFill>
);

const Scene12: React.FC<{ local: number }> = ({ local }) => (
  // Joko menoleh ke jok belakang (lookBack), jok kosong, kaget.
  // Rumah gelap di belakang (3D).
  <AbsoluteFill>
    <BottomFill kind="dust" y={1500} />
    <JokoRiding x={-140} y={506} scale={1.78} local={local} expr="shock" lookBack />
  </AbsoluteFill>
);

const Scene13: React.FC<{ local: number }> = ({ local }) => (
  // Close-up tangan Joko memegang uang 1987 + wajahnya shock di atas.
  // Uang besar di bawah, JokoProfile kecil di atas kanan. Tangan memegang
  // dari bawah, jari menutupi tepi bawah uang (uang tidak melayang).
  <AbsoluteFill>
    <BottomFill kind="dust" y={1500} />
    <JokoProfile x={430} y={340} scale={0.8} local={local} expr="shock" />
    <Money1987 x={300} y={1150} scale={1.2} rotate={-6} />
    <HoldingHand x={430} y={1330} />
    <HeartbeatVignette local={local} period={18} />
  </AbsoluteFill>
);

/** Tangan Joko memegang uang dari bawah (S13): lengan hijau, telapak
 *  kulit, 4 jari TEBAL menekuk ke atas menutupi tepi bawah uang. */
const HoldingHand: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div style={{ position: "absolute", left: x, top: y, zIndex: 5, pointerEvents: "none" }}>
    <svg width={260} height={230} viewBox="0 0 260 230">
      {/* lengan bawah hijau dari bawah frame */}
      <path d="M112,230 L112,150 C112,128 104,118 98,106" fill="none" stroke={INK} strokeWidth={58} strokeLinecap="round" />
      <path d="M112,230 L112,150 C112,128 104,118 98,106" fill="none" stroke={JACKET_GREEN} strokeWidth={46} strokeLinecap="round" />
      {/* telapak */}
      <ellipse cx={94} cy={94} rx={48} ry={34} fill={SKIN} stroke={INK} strokeWidth={5} transform="rotate(-8 94 94)" />
      {/* 4 jari TEBAL menekuk ke atas menutupi tepi bawah uang */}
      {[0, 1, 2, 3].map((f) => {
        const fx = 58 + f * 23;
        const d = `M ${fx} ${74} Q ${fx - 2} ${42} ${fx - 7} ${16}`;
        return (
          <g key={f}>
            <path d={d} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
            <path d={d} fill="none" stroke={SKIN} strokeWidth={13} strokeLinecap="round" />
          </g>
        );
      })}
    </svg>
  </div>
);

const Scene14: React.FC<{ local: number }> = ({ local }) => (
  // Ujung gang malam berikutnya: perempuan melambai lagi DARI JAUH
  // (skala 0.85 = 442px, kecil di kejauhan), Joko di kiri foreground
  // di atas motor menatapnya.
  <AbsoluteFill>
    <BottomFill y={1560} />
    <ContactShadow x={660} y={1000} scale={0.85} />
    <BeanHead x={660} y={1000} scale={0.85} kind="penumpang" pose="wave" expr="sad" local={local} />
    <JokoRiding x={-120} y={640} scale={1.25} local={local} expr="worried" />
  </AbsoluteFill>
);

const Scene15: React.FC<{ local: number }> = ({ local }) => (
  // LOOP: framing sama seperti S1, Joko mangkal lagi, lampu berkedip.
  <AbsoluteFill>
    <BottomFill y={1560} />
    <JokoRiding x={-140} y={506} scale={1.78} local={local} expr="stern" />
  </AbsoluteFill>
);

const SCENES: React.FC<{ local: number }>[] = [
  Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8,
  Scene9, Scene10, Scene11, Scene12, Scene13, Scene14, Scene15,
];

/** Span adegan = SHOTS di story.ts (grid 120 frame; diganti onset VO). */
const SCENE_SPANS: [number, number][] = SHOTS.map((s) => [s.startFrame, s.endFrame] as [number, number]);

const sceneFromFrame = (frame: number): number => {
  const s = shotAt(frame);
  return s.scene - 1;
};

/** Label waktu + tempat per adegan (BEAT_LABELS di story.ts). */
const BEAT_LABEL_TEXT: Record<number, string> = Object.fromEntries(BEAT_LABELS.map((b) => [b.scene - 1, b.text]));

/** SATU kata kunci BESAR per beat (aturan @tauugaksih, Bahasa Indonesia). */
const BEAT_WORDS: Record<number, { word: string; at: number; dur: number; fontSize?: number; top?: number; left?: number }> = {
  0: { word: "MALAM", at: 0, dur: 200, fontSize: 130, top: 300 },
  1: { word: "MANGKAL", at: 0, dur: 200, fontSize: 120, top: 300 },
  2: { word: "MELAMBAI", at: 0, dur: 200, fontSize: 110 },
  3: { word: "PELAN", at: 0, dur: 200, fontSize: 130 },
  4: { word: "GANG MELATI", at: 0, dur: 200, fontSize: 76, top: 220 },
  5: { word: "SEPI", at: 0, dur: 200, fontSize: 130 },
  6: { word: "SPION", at: 0, dur: 200, fontSize: 120, top: 300 },
  7: { word: "DINGIN", at: 0, dur: 200, fontSize: 120 },
  8: { word: "RUMAH KOSONG", at: 0, dur: 200, fontSize: 76, top: 220 },
  9: { word: "TAK BERPENGHUNI", at: 0, dur: 200, fontSize: 64, top: 240 },
  10: { word: "1987", at: 0, dur: 200, fontSize: 130 },
  11: { word: "HILANG", at: 0, dur: 200, fontSize: 130 },
  12: { word: "HANYA UANG", at: 0, dur: 200, fontSize: 96, top: 240 },
  13: { word: "LAGI", at: 0, dur: 200, fontSize: 130 },
};

export const Video33: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = sceneFromFrame(frame);
  const [start] = SCENE_SPANS[scene];
  const local = frame - start;
  const label = BEAT_LABEL_TEXT[scene] ?? "";
  const showLabel = local < 150;
  // KAMERA LOCKED-OFF (aturan kamera bill 28 Nov): hanya 2 push-in.
  // S1 hook: cepat 1 -> 1.14 dalam 60 frame; S5 wajah penumpang:
  // lambat 1 -> 1.08.
  const zoom =
    scene === 0
      ? interpolate(local, [0, 60], [1, 1.14], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM })
      : scene === 4
        ? interpolate(local, [0, 120], [1, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM })
        : 1;

  const phrase = KARAOKE.find((p) => frame >= p.startFrame && frame <= p.endFrame);
  const bw = BEAT_WORDS[scene];
  const showBeatWord = !!bw && local >= bw.at && local < bw.at + bw.dur;
  // Close-up (S5 wajah penumpang, S8 profil Joko, S13 uang + wajah):
  // latar 3D diburamkan (bokeh) supaya tokoh menonjol, ala Lorong Sebelas.
  const isCloseUp = scene === 4 || scene === 7 || scene === 12;

  const Current = SCENES[scene];
  return (
    <AbsoluteFill style={{ background: "#0e1424" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "50% 55%" }}>
        <div style={{ position: "absolute", inset: 0, filter: isCloseUp ? "blur(7px) brightness(0.88) saturate(1.15)" : undefined }}>
          <World3D scene={scene} local={local} />
        </div>
        <Current local={local} />
      </div>
      <Vignette />
      {showLabel && label && <DateLabel text={label} />}
      {showBeatWord && bw && <BeatWord word={bw.word} local={local - bw.at} fontSize={bw.fontSize} top={bw.top} left={bw.left} />}
      {phrase && <KaraokeText phrase={phrase.phrase} highlight={phrase.highlight} />}
    </AbsoluteFill>
  );
};
