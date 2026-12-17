// "DiBalikLayarVibeCodingRepos": format "Di Balik Layar" EP 10.
// Topik: 3 repo GitHub untuk vibe coding (bolt.diy + Cline + Dyad,
// dipilih bill 2 Des 18:34 WIB; opencode DIGANTI Dyad). Riset di
// projects/it-ep10/RESEARCH-REPOS.md (star per 1-2 Des 2026, dicek live).
// 6 slide (5 isi + penutup), 63,567 detik, 1907 frame @30fps. (VO 131 kata
// lisan / 110 kata caption, 137,8 kata/mnt, di atas target 120-135.)
// Gaya KOMBINASI EP 07 v4 (mockup UI animasi + efek ngetik + checklist
// + count-up + pecah slide hard cut), TANPA pil langkah bernomor dan
// TANPA pil PENUTUP (bill, 1 Des 20:30 WIB). Acuan: Video38CacheStampede
// v4 (md5 de5814101375e1d1fc816daf9a1af959) dan Video40RetryStorm v3
// (md5 1a29d713efbf4aed31d6e809838bf7d9) + FORMAT.md test kombinasi.
// Palet hanya 4 warna: hitam pekat #0D0D0D, krem kertas #F2EAD8,
// putih/abu-abu, merah terang #E5484D. Dua latar sebagai tanda baca:
// krem = hook/penutup, hitam = narasi cepat.
// Tipografi 3 tingkat: konteks kecil abu-abu Poppins, isi besar Anton
// 76px, kata kunci jauh lebih besar merah Anton 150px + underline
// coretan. Teks adalah visual utama: kata muncul satu per satu pop/scale
// sinkron VO (timing kata HASIL WhisperX + forced alignment RMS,
// captions43.ts). Satu efek teks: Scramble pada kata kunci BOLT.DIY
// (S2, 8 frame, sudah disetujui bill di EP 08/09). Glitch dan Wave
// DILARANG (bill menolak). Transisi antar slide HALUS 14 frame (pola
// TRANS EP 01-05). Pecah hard cut: S3 dipecah 3A/3B frame 700 (pola
// EP 07/09). Tanpa gerakan kamera. Semua diagram dari div/SVG, tanpa
// prop GLB, tanpa karakter, tanpa watermark (watermark "newdev" tengah
// ditempel belakangan pakai ffmpeg). Zona aman bawah 400 px kosong
// (konten di atas y=1520).
// VO ElevenLabs Alvar (voice_id 8py0rPdIK626Y4I858QV, model eleven_v4),
// 1 take per baris, spread median pitch 2,97 st (di atas target < 2 st,
// lihat audio/PITCH.md). Mix 63,567 dtk, -15,0 LUFS. Penempatan VO:
// 0.00 / 8.90 / 20.04 / 30.09 / 40.26 / 55.70 dtk, tail 2,41 dtk
// (pola EP 07). Angka star dieja di VO ("Dua puluh ribu" dst), caption
// menggabung jadi "20 ribu" / "72 ribu" / "22 ribu" (aturan EP 06 v6).
// Token kode L5 dibaca dalam bentuk lisan dan caption menampilkan token
// SQL aslinya sebagai satu kata, sejajar strip kode yang diketik.
// FAKTA (riset 2 Des 2026, lihat RESEARCH-REPOS.md): bolt.diy
// (stackblitz-labs/bolt.diy, ~20 ribu star, MIT, aktif) app builder di
// browser, prompt jadi aplikasi full-stack, 22+ provider model, API key
// di .env jangan di-commit; Cline (cline/cline, ~72 ribu star, Apache
// 2.0, sangat aktif) agen coding di VS Code, tiap aksi minta approval,
// mode Plan lalu Act; Dyad (dyad-sh/dyad, ~22 ribu star, Apache 2.0
// inti + FSL 1.1 src/pro, sangat aktif, rilis v1.24.0 23 Nov 2026) app
// builder lokal di desktop, unduh di dyad.sh tanpa sign-up, API key
// sendiri atau model lokal Ollama/LM Studio, kode di disk lokal,
// integrasi Supabase dan Neon; template starter Dyad membawa 59 advisory
// yang diketahui (mrtechking.com, 3 Okt 2026). Latar: Lovable
// CVE-2025-48757, RLS Supabase mati, 170 dari 1.645 aplikasi kritis
// (Matt Palmer). Istilah vibe coding dari Andrej Karpathy (X, 2 Feb 2025).
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
} from "remotion";
// Font terbundel lokal lewat Fontsource, sama seperti EP 01-05.
import "@fontsource/anton/400.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import { CAPTIONS, type KaraokeWord } from "./captions43";

const FPS = 30;
const BLACK = "#0D0D0D";
const CREAM = "#F2EAD8";
const PAPER = "#FBF6EA";
const WHITE = "#FFFFFF";
const GREY = "#9A938A";
const GREY_DARK = "#6E675C";
const RED = "#E5484D";
const DISPLAY = "'Anton', 'Arial Narrow', sans-serif";
const SANS = "'Poppins', Arial, Helvetica, sans-serif";
const MONO = "'JetBrains Mono', Menlo, Consolas, monospace";

// Batas slide (frame): penempatan VO 0.00 / 8.90 / 20.04 / 30.09 / 40.26 /
// 55.70 dtk. Durasi total 1907 frame (63,567 dtk) dicatat di
// Composition.tsx saat staging.
const SLIDES = [0, 267, 601, 903, 1208, 1671];
const slideIndex = (frame: number): number => {
  if (frame < 267) return 0;
  if (frame < 601) return 1;
  if (frame < 903) return 2;
  if (frame < 1208) return 3;
  if (frame < 1671) return 4;
  return 5;
};

// Napas 0..1 (0,5 di tengah), periode `period` frame, fase `phase` frame.
const breathe = (frame: number, period: number, phase = 0): number =>
  0.5 + 0.5 * Math.sin((2 * Math.PI * (frame + phase)) / period);

// Melayang pelan plus/minus `amp` px, periode 105 frame (3,5 dtk), fase
// `phase` frame (beda tiap elemen, arahan kepadatan animasi EP 09).
const floatY = (frame: number, phase = 0, amp = 4, period = 105): number =>
  amp * Math.sin((2 * Math.PI * (frame + phase)) / period);

// Pop dengan spring (kata): scale 0.6 ke 1 dengan overshoot kecil.
// Kata kunci (big): 0.5 ke 1 dengan overshoot 15 persen, lalu menetap
// di 1.0 (BUKAN 1.15: rumus lama base 0.5 + span 0.65 menetap di 1.15,
// kata kunci 15 persen lebih lebar dari kotak layoutnya sehingga celah
// antar kata kunci termakan dan kata menyatu, pelajaran EP 09).
// Denyut halus (EP 09 v2 kedua): setelah pop settle, scale berdenyut
// pelan 1 ke 1.02 (breathe periode 75 frame = 2,5 dtk), bobot naik 0 ke
// 1 pada frame lokal 18-33 supaya tidak melawan overshoot spring.
const popStyle = (frame: number, startF: number, big = false, breatheKey = false): React.CSSProperties => {
  const raw = spring({
    frame: frame - startF,
    fps: FPS,
    config: { damping: 12, stiffness: 200, mass: 0.55 },
  });
  const s = Math.min(big ? 1.3 : 1.08, Math.max(0, raw));
  const base = big ? 0.5 : 0.6;
  const span = big ? 0.5 : 0.4;
  let scale = base + span * s;
  if (breatheKey) {
    const w = interpolate(frame - startF, [18, 33], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    scale *= 1 + 0.02 * breathe(frame, 75) * w;
  }
  return {
    opacity: interpolate(raw, [0, 0.6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    transform: `scale(${scale.toFixed(4)})`,
  };
};

// Entrance 0..1, ease-out cubic, durasi ~12 frame (400ms).
const enter = (local: number, delay: number, dur = 12): number =>
  interpolate(local - delay, [0, dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

const enterStyle = (
  local: number,
  delay: number,
  rise = 20,
): React.CSSProperties => {
  const e = enter(local, delay);
  return {
    opacity: e,
    transform: `translateY(${((1 - e) * rise).toFixed(1)}px)`,
  };
};

// Entrance hidup (kepadatan animasi EP 09): naik 16 px + fade + overshoot
// 15 persen (spring), lalu melayang pelan plus/minus 4 px. Semua gerak
// digabung dalam SATU transform (pelajaran EP 01-05: spread menimpa
// transform membunuh spring).
const enterPopStyle = (
  local: number,
  delay: number,
  frame: number,
  phase = 0,
  rise = 16,
): React.CSSProperties => {
  const raw = spring({
    frame: local - delay,
    fps: FPS,
    config: { damping: 14, stiffness: 180, mass: 0.6 },
  });
  const s = Math.min(1.15, Math.max(0, raw));
  const e = enter(local, delay);
  return {
    opacity: e,
    transform: `translateY(${((1 - e) * rise + floatY(frame, phase)).toFixed(1)}px) scale(${s.toFixed(4)})`,
  };
};

// Entrance + melayang untuk elemen yang sudah punya transform sendiri
// (misal kartu dengan rotate): panggil dengan transform dasar tambahan.
const enterFloatStyle = (
  local: number,
  delay: number,
  frame: number,
  phase = 0,
  rise = 16,
): React.CSSProperties => {
  const e = enter(local, delay);
  return {
    opacity: e,
    transform: `translateY(${((1 - e) * rise + floatY(frame, phase)).toFixed(1)}px)`,
  };
};

// Tekstur kertas: noise fractal, aturan latar EP 06 (baseFrequency 0.5,
// 3 oktaf, matriks alpha 0.75, opacity 0.20 di krem / 0.09 di hitam).
const PaperGrain: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <svg
    width={1080}
    height={1920}
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", left: 0, top: 0, opacity: dark ? 0.09 : 0.2 }}
  >
    <filter id="paperNoise">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.5"
        numOctaves="3"
        stitchTiles="stitch"
      />
      <feColorMatrix
        type="matrix"
        values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.26  0 0 0 0.75 0"
      />
    </filter>
    <rect width={1080} height={1920} filter="url(#paperNoise)" />
  </svg>
);

// Lapisan grain: satu statis + satu drift plus/minus 6px (siklus 8 detik),
// aturan EP 06. Krem dapat satu lapis lagi (counter-drift) supaya tekstur
// kertas benar-benar kelihatan. Hitam tetap 2 lapis.
const GrainLayer: React.FC<{ frame: number; dark?: boolean }> = ({
  frame,
  dark,
}) => {
  const drift = 6 * Math.sin((2 * Math.PI * frame) / 240);
  return (
    <>
      <PaperGrain dark={dark} />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          transform: `translateY(${drift.toFixed(2)}px)`,
        }}
      >
        <PaperGrain dark={dark} />
      </div>
      {!dark && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translateY(${(-drift).toFixed(2)}px)`,
          }}
        >
          <PaperGrain dark={dark} />
        </div>
      )}
    </>
  );
};

// Busur konsentris + diagonal + lengkung samar di latar hitam, aturan EP 06
// (pusat 540,2050, jari-jari 800/1000/1200/1400). Drift plus/minus 3 px
// siklus 12 dtk (kepadatan animasi EP 09).
const BlackArcs: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = 3 * Math.sin((2 * Math.PI * frame) / 360);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translateY(${drift.toFixed(2)}px)`,
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", left: 0, top: 0, opacity: 0.85 }}
      >
        <circle cx={540} cy={2050} r={800} fill="none" stroke="#242424" strokeWidth={2.5} />
        <circle cx={540} cy={2050} r={1000} fill="none" stroke="#242424" strokeWidth={2.5} />
        <circle cx={540} cy={2050} r={1200} fill="none" stroke="#202020" strokeWidth={2.5} />
        <circle cx={540} cy={2050} r={1400} fill="none" stroke="#202020" strokeWidth={2.5} />
        <path d="M-100 260 L1180 80" fill="none" stroke="#202020" strokeWidth={2} />
        <path d="M-100 1780 L1180 1600" fill="none" stroke="#202020" strokeWidth={2} />
        <path
          d="M-100 420 C 300 340, 700 500, 1180 400"
          fill="none"
          stroke="#2B2B2B"
          strokeWidth={3}
        />
        <path
          d="M-100 900 C 300 820, 700 980, 1180 880"
          fill="none"
          stroke="#2B2B2B"
          strokeWidth={3}
        />
        <path
          d="M-100 1420 C 300 1340, 700 1500, 1180 1400"
          fill="none"
          stroke="#242424"
          strokeWidth={3}
        />
        <path
          d="M-100 1700 C 300 1640, 700 1760, 1180 1680"
          fill="none"
          stroke="#242424"
          strokeWidth={3}
        />
      </svg>
    </div>
  );
};

// Busur konsentris + diagonal + lengkung samar di latar krem, cerminan
// BlackArcs (aturan EP 07). Drift plus/minus 3 px siklus 12 dtk (EP 09).
const CreamArcs: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = 3 * Math.sin((2 * Math.PI * frame) / 360);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translateY(${drift.toFixed(2)}px)`,
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", left: 0, top: 0, opacity: 0.9 }}
      >
        <circle cx={540} cy={2050} r={1500} fill="none" stroke="#D8CCAF" strokeWidth={3} />
        <circle cx={540} cy={2050} r={1700} fill="none" stroke="#D3C6A6" strokeWidth={3} />
        <circle cx={540} cy={2050} r={1900} fill="none" stroke="#CFC3A8" strokeWidth={3} />
        <circle cx={540} cy={2050} r={2050} fill="none" stroke="#C9BB96" strokeWidth={3} />
        <path d="M-100 420 L1180 240" fill="none" stroke="#CFC3A8" strokeWidth={2.5} />
        <path d="M-100 1780 L1180 1600" fill="none" stroke="#CFC3A8" strokeWidth={2.5} />
        <path
          d="M-100 620 C 300 540, 700 700, 1180 600"
          fill="none"
          stroke="#D8CCAF"
          strokeWidth={3}
        />
        <path
          d="M-100 1700 C 300 1640, 700 1760, 1180 1680"
          fill="none"
          stroke="#D8CCAF"
          strokeWidth={3}
        />
      </svg>
    </div>
  );
};

// Header gaya EP 06 di semua slide: teks "DI BALIK LAYAR" polos
// (Poppins 800, 28px) + chip "EP 10" outline merah + glow berdenyut
// (badgeGlow, periode 2,5 dtk = 75 frame, kepadatan animasi EP 09).
// Label konteks di bawah header DISEMBUNYIKAN (visibility hidden) atas
// permintaan bill di EP 06 v2; elemen dipertahankan supaya layout tidak
// bergeser.
const Header: React.FC<{
  onCream: boolean;
  frame: number;
  context: string;
}> = ({ onCream, frame, context }) => {
  const glow = breathe(frame, 75);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 92,
          fontFamily: SANS,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: 5,
          color: onCream ? BLACK : PAPER,
          ...enterStyle(frame, 0, 10),
        }}
      >
        DI BALIK LAYAR
      </div>
      <div
        style={{
          position: "absolute",
          right: 70,
          top: 84,
          border: `2px solid ${RED}`,
          borderRadius: 999,
          padding: "10px 22px",
          fontFamily: SANS,
          fontSize: 26,
          fontWeight: 800,
          letterSpacing: 2,
          color: RED,
          boxShadow: `0 0 ${(10 + 12 * glow).toFixed(0)}px rgba(229,72,77,${(0.2 + 0.25 * glow).toFixed(2)})`,
          ...enterStyle(frame, 4, 10),
        }}
      >
        EP 10
      </div>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 168,
          fontFamily: SANS,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 6,
          color: onCream ? "rgba(13,13,13,0.55)" : GREY,
          visibility: "hidden",
          ...enterStyle(frame, 6, 10),
        }}
      >
        {context}
      </div>
    </>
  );
};

// Jendela mockup UI kombinasi (elemen 1, pola EP 07 v2): jendela gelap
// dengan tiga titik + judul mono + slot kanan, isi gelap.
const MockWindow: React.FC<{
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ title, right, children, style }) => (
  <div
    style={{
      backgroundColor: "#1E1A16",
      border: "3px solid #3A332C",
      borderRadius: 18,
      overflow: "hidden",
      ...style,
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "14px 22px",
        borderBottom: "2px solid #3A332C",
      }}
    >
      <span
        style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: RED }}
      />
      <span
        style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: GREY }}
      />
      <span
        style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: WHITE }}
      />
      <span
        style={{
          fontFamily: MONO,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 2,
          color: GREY,
          marginLeft: 8,
        }}
      >
        {title}
      </span>
      <span style={{ flex: 1 }} />
      {right}
    </div>
    <div style={{ padding: "24px 28px" }}>{children}</div>
  </div>
);

// Kombinasi (elemen 4): lingkaran centang, pop dengan spring.
const Check: React.FC<{ frame: number; startF: number; color: string }> = ({
  frame,
  startF,
  color,
}) => {
  const s = popStyle(frame, startF, false);
  return (
    <span
      style={{
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: color,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        ...s,
      }}
    >
      <svg width={19} height={19} viewBox="0 0 22 22">
        <polyline
          points="4,11 9,16 18,6"
          fill="none"
          stroke={WHITE}
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
};

// Chip checklist kombinasi (elemen 4): border pil + centang pop.
// startF/checkF frame absolut. Warna merah hanya chip pertama.
const CheckChip: React.FC<{
  frame: number;
  startF: number;
  checkF: number;
  label: string;
  red?: boolean;
}> = ({ frame, startF, checkF, label, red }) => (
  <div
    style={{
      border: `2px solid ${red ? RED : GREY}`,
      borderRadius: 999,
      padding: "10px 16px",
      fontFamily: SANS,
      fontSize: 20,
      fontWeight: 800,
      letterSpacing: 1,
      color: red ? RED : PAPER,
      display: "flex",
      alignItems: "center",
      whiteSpace: "nowrap",
      gap: 12,
      ...enterStyle(frame - startF, 0, 10),
    }}
  >
    <Check frame={frame} startF={checkF} color={RED} />
    {label}
  </div>
);

// Satu kata kinetik: pop saat waktunya tiba, lalu diam.
type Role = "body" | "ctx" | "key";

// Efek animasi teks (permintaan bill, EP 08/09): Scramble/decode 8 frame,
// huruf acak lalu settle kiri ke kanan. Dipakai hanya pada kata kunci
// BOLT.DIY (S2). Glitch dan Wave DILARANG (bill menolak 1 Des 2026).
type Fx = "scramble";
const SCRAMBLE_CHARS = "0123456789#%&@$!?<>/";
const scrambleText = (text: string, g: number, seed: number): string => {
  const reveal = Math.floor(((g + 1) / 8) * text.length);
  let out = "";
  for (let i = 0; i < text.length; i++) {
    if (i < reveal) {
      out += text[i];
    } else {
      out +=
        SCRAMBLE_CHARS[(seed + g * 5 + i * 7) % SCRAMBLE_CHARS.length];
    }
  }
  return out;
};

const Word: React.FC<{
  word: KaraokeWord;
  role: Role;
  onCream: boolean;
  frame: number;
  fx?: Fx;
  breatheKey?: boolean;
}> = ({ word, role, onCream, frame, fx, breatheKey }) => {
  const startF = Math.round(word.start * FPS);
  const g = frame - startF;
  const text = word.t.trim();
  // Scramble aktif 8 frame pertama kata kunci (S2).
  const display =
    fx === "scramble" && g >= 0 && g < 8
      ? scrambleText(text, g, startF)
      : text;
  const style = popStyle(frame, startF, role === "key", breatheKey === true);
  const base: React.CSSProperties =
    role === "key"
      ? {
          fontFamily: DISPLAY,
          fontSize: 150,
          lineHeight: 1.05,
          color: RED,
          position: "relative",
          display: "inline-block",
          // Margin samping ekstra: Anton sangat rapat, tanpa ini kata
          // kunci berurutan menyatu (pelajaran EP 07/09).
          marginLeft: 14,
          marginRight: 14,
        }
      : role === "ctx"
        ? {
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: 44,
            lineHeight: 1.3,
            color: onCream ? GREY_DARK : GREY,
            display: "inline-block",
          }
        : {
            fontFamily: DISPLAY,
            fontSize: 76,
            lineHeight: 1.12,
            color: onCream ? BLACK : WHITE,
            display: "inline-block",
          };
  // Underline coretan merah digambar setelah kata kunci pop (10 frame).
  const u = interpolate(frame - startF - 8, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <span style={{ ...base, ...style }}>
      {display}
      {role === "key" && (
        <span
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: -6,
            height: 10,
            backgroundColor: RED,
            borderRadius: 5,
            transform: `scaleX(${u.toFixed(3)})`,
            transformOrigin: "left center",
          }}
        />
      )}
    </span>
  );
};

// Aliran kata satu slide: flex-wrap, tengah, baseline sejajar.
// Kata kunci (role "key") selalu mulai di baris baru: kata 150px yang
// berbagi baris dengan kata 44/76px akan menimpa baris tetangga
// (terlihat di still v1 EP 07). Break hanya sebelum kata kunci pertama
// dari satu rangkaian kata kunci berurutan, jadi "VIBE CODING" tetap
// satu baris.
const WordFlow: React.FC<{
  slide: number;
  roles: Role[];
  onCream: boolean;
  frame: number;
  slice?: [number, number];
  fx?: (Fx | undefined)[];
  breathe?: (boolean | undefined)[];
}> = ({ slide, roles, onCream, frame, slice, fx, breathe }) => {
  const all = CAPTIONS[slide];
  const words = slice ? all.slice(slice[0], slice[1]) : all;
  const items: React.ReactNode[] = [];
  words.forEach((w, i) => {
    const role = roles[i] ?? "body";
    if (role === "key" && (i === 0 || roles[i - 1] !== "key")) {
      items.push(
        <div key={`br-${i}`} style={{ flexBasis: "100%", height: 0 }} />,
      );
    }
    items.push(
      <Word
        key={i}
        word={w}
        role={role}
        onCream={onCream}
        frame={frame}
        fx={fx?.[i]}
        breatheKey={breathe?.[i]}
      />,
    );
  });
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "baseline",
        justifyContent: "center",
        columnGap: 26,
        rowGap: 16,
        width: "100%",
      }}
    >
      {items}
    </div>
  );
};

// Pil label diagram: entrance pop + melayang, berdenyut halus (scale 1 ke
// 1.04, periode 1,2 dtk = 36 frame) selama jendela aktif [activeF0,
// activeF1] yaitu saat kata yang diwakilinya diucapkan (kepadatan animasi
// EP 09). Di luar jendela, pil tetap melayang tapi tidak berdenyut.
const Pill: React.FC<{
  frame: number;
  startF: number;
  label: string;
  bg: string;
  color: string;
  border?: string;
  phase?: number;
  activeF0?: number;
  activeF1?: number;
}> = ({ frame, startF, label, bg, color, border, phase = 0, activeF0, activeF1 }) => {
  const raw = spring({
    frame: frame - startF,
    fps: FPS,
    config: { damping: 14, stiffness: 180, mass: 0.6 },
  });
  const s = Math.min(1.15, Math.max(0, raw));
  const e = enter(frame - startF, 0);
  const active =
    activeF0 !== undefined &&
    activeF1 !== undefined &&
    frame >= activeF0 &&
    frame <= activeF1;
  const pulse = active ? 1 + 0.04 * breathe(frame, 36) : 1;
  return (
    <div
      style={{
        opacity: e,
        transform: `translateY(${((1 - e) * 16 + floatY(frame, phase)).toFixed(1)}px) scale(${(s * pulse).toFixed(4)})`,
        backgroundColor: bg,
        color,
        border: border ?? "none",
        borderRadius: 999,
        padding: "16px 30px",
        fontFamily: DISPLAY,
        fontSize: 40,
        letterSpacing: 1,
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
};

// Titik-titik kecil bergerak sepanjang satu lintasan lurus (horizontal
// atau vertikal), sine ping-pong periode 60 frame (~2 dtk per lintasan),
// loop selama slide aktif (kepadatan animasi EP 09). Bukan linear.
// PENTING: left/top HARUS angka (React menambah "px"); string hasil
// .toFixed() tanpa satuan adalah CSS tidak valid dan diabaikan browser
// (pelajaran EP 09 v3).
const Dots: React.FC<{
  frame: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  n?: number;
  color?: string;
}> = ({ frame, x0, y0, x1, y1, n = 3, color = WHITE }) => {
  const dots = [];
  for (let i = 0; i < n; i++) {
    const u = 0.5 - 0.5 * Math.cos((2 * Math.PI * (frame / 60 + i / n)));
    dots.push(
      <div
        key={i}
        style={{
          position: "absolute",
          left: x0 + (x1 - x0) * u - 7,
          top: y0 + (y1 - y0) * u - 7,
          width: 14,
          height: 14,
          borderRadius: 7,
          backgroundColor: i % 2 === 0 ? color : RED,
          opacity: 0.95,
        }}
      />,
    );
  }
  return <>{dots}</>;
};

// Pil count-up angka star (kombinasi, pola EP 09 3B): angka naik 0 ke
// target selama jendela [startF, startF + durF], lalu menetap.
const StarPill: React.FC<{
  frame: number;
  startF: number;
  durF: number;
  target: number;
  label: string;
}> = ({ frame, startF, durF, target, label }) => {
  const e = interpolate(frame - startF, [0, durF], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const val = Math.round(target * e);
  const st = enterPopStyle(frame - startF, 0, frame, 0, 12);
  return (
    <div
      style={{
        opacity: st.opacity,
        transform: st.transform,
        background: RED,
        borderRadius: 999,
        padding: "14px 30px",
        fontFamily: DISPLAY,
        fontSize: 44,
        letterSpacing: 1,
        color: WHITE,
        whiteSpace: "nowrap",
        boxShadow: `0 0 ${Math.round(18 * e)}px rgba(229,72,77,${(0.45 * e).toFixed(2)})`,
      }}
    >
      {val} RIBU STAR {label}
    </div>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 1: hook, latar krem. Kata kunci VIBE CODING merah raksasa  */
/* + denyut halus. Di bawahnya: prompt diketik, panah, aplikasi     */
/* muncul lalu retak + tag RAPUH (arti hook: aplikasi jadi tapi      */
/* rapuh, tidak tahu bagian mana yang bocor).                        */
/* ---------------------------------------------------------------- */
const Slide1: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = [
    "body", "body", "body", "body", "body", "body", "body", "body",
    "key", "key",
    "body", "body", "body", "body", "body", "body", "body", "body",
    "body", "body",
  ];
  // Prompt diketik frame 30-120 (30 karakter, 3 frame/huruf), sebelum
  // kata kunci "vibe" (f126) dan "coding" (f132) pop.
  const PROMPT = "Buatkan aplikasi kasir online";
  const typedCount = Math.max(
    0,
    Math.min(PROMPT.length, Math.floor((frame - 30) / 3) + 1),
  );
  const typed = PROMPT.slice(0, typedCount);
  const cursorOn = Math.floor(frame / 12) % 2 === 0;
  const crackE = enter(frame, 150, 10);
  const appSt = enterPopStyle(frame, 125, frame, 0, 16);
  const tagSt = enterPopStyle(frame, 160, frame, 0, 10);
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} context="HOOK" />
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 64,
          right: 64,
          height: 620,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Denyut halus (pola EP 09 v2 kedua): kata kunci "vibe" (idx 8)
            dan "coding" (idx 9) berdenyut pelan setelah pop settle. */}
        <WordFlow
          slide={0}
          roles={roles}
          onCream
          frame={frame}
          breathe={[
            undefined, undefined, undefined, undefined, undefined, undefined,
            undefined, undefined, true, true,
            undefined, undefined, undefined, undefined, undefined, undefined,
            undefined, undefined, undefined, undefined,
          ]}
        />
      </div>
      {/* Baris mockup hook: kartu prompt - panah - jendela aplikasi retak. */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1010,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        {/* Kartu prompt (kertas): teks diketik huruf demi huruf. */}
        <div
          style={{
            flex: 1.4,
            background: PAPER,
            border: "2px solid rgba(13,13,13,0.25)",
            borderRadius: 12,
            padding: "24px 28px",
            boxShadow: "6px 8px 0 rgba(13,13,13,0.10)",
            ...enterFloatStyle(frame, 20, frame, 0, 16),
          }}
        >
          <div
            style={{
              fontFamily: SANS,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 3,
              color: GREY_DARK,
              marginBottom: 12,
            }}
          >
            PROMPT
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 30,
              fontWeight: 500,
              lineHeight: 1.35,
              color: BLACK,
            }}
          >
            {typed}
            <span
              style={{
                display: "inline-block",
                width: 16,
                height: 32,
                backgroundColor: RED,
                marginLeft: 4,
                verticalAlign: "-5px",
                opacity: cursorOn ? 1 : 0,
              }}
            />
          </div>
        </div>
        {/* Panah prompt ke aplikasi. */}
        <div
          style={{
            fontFamily: DISPLAY,
            fontSize: 72,
            lineHeight: 1,
            color: RED,
            flexShrink: 0,
            ...enterStyle(frame, 120, 10),
          }}
        >
          →
        </div>
        {/* Jendela aplikasi: muncul saat kata kunci pop, retak saat
            "rapuh," diucapkan (f152), tag RAPUH pop f160. */}
        <div
          style={{
            flex: 1,
            position: "relative",
            backgroundColor: "#1E1A16",
            border: "3px solid #3A332C",
            borderRadius: 18,
            overflow: "visible",
            opacity: appSt.opacity,
            transform: appSt.transform,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "14px 20px",
              borderBottom: "2px solid #3A332C",
            }}
          >
            <span style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: RED }} />
            <span style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: GREY }} />
            <span style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: WHITE }} />
            <span
              style={{
                fontFamily: MONO,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 2,
                color: GREY,
                marginLeft: 6,
              }}
            >
              KASIR
            </span>
          </div>
          <div style={{ padding: "18px 22px", position: "relative" }}>
            {[
              ["Kopi", "Rp 18.000"],
              ["Roti", "Rp 12.000"],
              ["Teh", "Rp 8.000"],
            ].map(([name, price]) => (
              <div
                key={name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: MONO,
                  fontSize: 22,
                  fontWeight: 500,
                  color: WHITE,
                  padding: "8px 0",
                  borderBottom: "1px solid #2E2E2E",
                }}
              >
                <span>{name}</span>
                <span style={{ color: GREY }}>{price}</span>
              </div>
            ))}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: MONO,
                fontSize: 22,
                fontWeight: 700,
                color: RED,
                paddingTop: 10,
              }}
            >
              <span>TOTAL</span>
              <span>Rp 38.000</span>
            </div>
            {/* Retakan: dua garis patah putih di atas jendela. */}
            <svg
              width={300}
              height={180}
              viewBox="0 0 300 180"
              style={{
                position: "absolute",
                left: 10,
                top: 0,
                opacity: crackE,
                pointerEvents: "none",
              }}
            >
              <polyline
                points="150,0 140,45 165,80 145,120 160,180"
                fill="none"
                stroke={WHITE}
                strokeWidth={3}
                opacity={0.85}
              />
              <polyline
                points="165,80 200,95 230,85"
                fill="none"
                stroke={WHITE}
                strokeWidth={3}
                opacity={0.7}
              />
            </svg>
          </div>
          {/* Tag RAPUH menempel miring di sudut jendela. */}
          <div
            style={{
              position: "absolute",
              top: -20,
              right: 14,
              background: RED,
              color: WHITE,
              fontFamily: DISPLAY,
              fontSize: 30,
              letterSpacing: 2,
              padding: "8px 20px",
              borderRadius: 999,
              transform: `rotate(-6deg) ${tagSt.transform as string}`,
              opacity: tagSt.opacity,
              boxShadow: "0 6px 18px rgba(229,72,77,0.5)",
            }}
          >
            RAPUH
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 2: bolt.diy, latar hitam. Dipecah 2A/2B hard cut f472      */
/* (pola EP 09 3A/3B): teks penuh 6 baris menabrak mockup (f580,   */
/* "source." terpotong tepi jendela) dan pil star menabrak bawah    */
/* jendela. 2A: kata 0-9 + mockup browser (typing + preview).      */
/* 2B: kata 10-18 + mockup beku + pil count-up 20 RIBU STAR +      */
/* 3 chip fakta. Cut f472: "tanpa" mulai pop di f472. Mockup beku   */
/* di 2B = kondisi akhir 2A, jadi cut mulus.                         */
/* ---------------------------------------------------------------- */
const PROMPT_BOLT = "Buatkan aplikasi kasir online";

/* Mockup browser bolt.diy, dipakai 2A (hidup) dan 2B (beku). */
const BoltMockup: React.FC<{
  frame: number;
  local: number;
  typed: string;
  previewSt: React.CSSProperties;
}> = ({ frame, local, typed, previewSt }) => {
  const cursorOn = Math.floor(frame / 12) % 2 === 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 860,
        ...enterFloatStyle(local, 10, frame, 20, 16),
      }}
    >
      <MockWindow
        title="BOLT.DIY"
        right={
          <span
            style={{
              border: `2px solid ${GREY}`,
              color: PAPER,
              fontFamily: SANS,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 2,
              padding: "8px 18px",
              borderRadius: 999,
            }}
          >
            BROWSER
          </span>
        }
      >
        {/* Bar URL */}
        <div
          style={{
            backgroundColor: "#161616",
            border: "2px solid #2E2E2E",
            borderRadius: 8,
            padding: "10px 20px",
            fontFamily: MONO,
            fontSize: 24,
            fontWeight: 500,
            color: GREY,
            marginBottom: 18,
          }}
        >
          https://bolt.diy
        </div>
        {/* Baris prompt yang diketik */}
        <div
          style={{
            fontFamily: MONO,
            fontWeight: 500,
            fontSize: 30,
            color: WHITE,
            whiteSpace: "nowrap",
            marginBottom: 18,
          }}
        >
          <span style={{ color: RED }}>&gt; </span>
          {typed}
          <span
            style={{
              display: "inline-block",
              width: 16,
              height: 32,
              backgroundColor: RED,
              marginLeft: 4,
              verticalAlign: "-5px",
              opacity: cursorOn ? 1 : 0,
            }}
          />
        </div>
        {/* Preview aplikasi: muncul saat "jalan," diucapkan. */}
        <div
          style={{
            backgroundColor: "#161616",
            border: "2px solid #2E2E2E",
            borderRadius: 12,
            padding: "18px 24px",
            opacity: previewSt.opacity,
            transform: previewSt.transform,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <span style={{ fontFamily: DISPLAY, fontSize: 34, color: WHITE, letterSpacing: 1 }}>
              KASIR
            </span>
            <span style={{ fontFamily: MONO, fontSize: 26, fontWeight: 700, color: RED }}>
              Rp 38.000
            </span>
          </div>
          {[
            ["Kopi", "Rp 18.000"],
            ["Roti", "Rp 12.000"],
            ["Teh", "Rp 8.000"],
          ].map(([name, price]) => (
            <div
              key={name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: MONO,
                fontSize: 24,
                fontWeight: 500,
                color: WHITE,
                padding: "7px 0",
                borderBottom: "1px solid #2E2E2E",
              }}
            >
              <span>{name}</span>
              <span style={{ color: GREY }}>{price}</span>
            </div>
          ))}
        </div>
      </MockWindow>
    </div>
  );
};

const Slide2A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[1];
  const roles: Role[] = [
    "body", "key",
    "body", "body", "body", "body", "body", "body", "body", "body",
  ];
  const fx: (Fx | undefined)[] = [
    undefined, "scramble",
    undefined, undefined, undefined, undefined, undefined, undefined,
  ];
  // Prompt diketik sinkron "Tulis prompt di browser" (f364-400),
  // 30 karakter selama f364-450 (~2,9 frame/huruf).
  const typedCount = Math.max(
    0,
    Math.min(PROMPT_BOLT.length, Math.floor((frame - 364) / 2.9) + 1),
  );
  const typed = PROMPT_BOLT.slice(0, typedCount);
  // Preview aplikasi muncul saat "jalan," diucapkan (f454).
  const previewSt = enterPopStyle(local, 187, frame, 0, 16);
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="BOLT.DIY" />
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 64,
          right: 64,
          height: 480,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={1} roles={roles} onCream={false} frame={frame} slice={[0, 10]} fx={fx} />
      </div>
      <BoltMockup frame={frame} local={local} typed={typed} previewSt={previewSt} />
    </AbsoluteFill>
  );
};

const Slide2B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[1];
  const roles: Role[] = [
    "body", "body", "body", "body", "body", "body", "body", "body", "body",
  ];
  // Mockup beku: prompt lengkap, preview sudah masuk (kondisi akhir 2A).
  // Delay 0 = spring sudah settled, hanya floatY yang jalan (ambient).
  const previewSt = enterPopStyle(local, 0, frame, 0, 16);
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="BOLT.DIY" />
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 64,
          right: 64,
          height: 400,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={1} roles={roles} onCream={false} frame={frame} slice={[10, 19]} />
      </div>
      <BoltMockup frame={frame} local={local} typed={PROMPT_BOLT} previewSt={previewSt} />
      {/* Pil count-up star: 0 ke 20 sinkron "20 ribu star," (f506-532). */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1360,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <StarPill frame={frame} startF={506} durF={24} target={20} label="" />
      </div>
      {/* Chip fakta: masuk saat "gratis dan open source" (f542+). */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1450,
          display: "flex",
          justifyContent: "center",
          gap: 12,
        }}
      >
        <CheckChip frame={frame} startF={542} checkF={552} label="GRATIS" red />
        <CheckChip frame={frame} startF={550} checkF={560} label="OPEN SOURCE" />
        <CheckChip frame={frame} startF={558} checkF={568} label="TANPA INSTALL" />
      </div>
    </AbsoluteFill>
  );
};

// Slide 2: 2A [267,472), 2B [472,601). Hard cut di frame 472:
// "tanpa" mulai pop di f472, jadi tidak ada jeda teks kosong.
const Slide2: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 472 ? <Slide2A frame={frame} /> : <Slide2B frame={frame} />;

/* ---------------------------------------------------------------- */
/* Slide 3: Cline, latar hitam. Dipecah 3A/3B hard cut frame 700    */
/* (pola EP 07/09): "editor," berakhir f696, "Tiap" mulai f705.    */
/* 3A: kata 0-6 + mockup VS Code (sidebar + editor + chip PLAN).    */
/* 3B: kata 7-19 + kartu approval + stempel DISETUJUI + pil PLAN    */
/*     ke ACT + count-up 72 RIBU STAR.                              */
/* ---------------------------------------------------------------- */
// 3A frame 601-699: kata 0-6 ("Kedua, Cline. Agen coding di dalam
// editor,").
const Slide3A: React.FC<{ frame: number }> = ({ frame }) => {
  const rolesA: Role[] = [
    "body", "key", "body", "body", "body", "body", "body",
  ];
  const local = frame - SLIDES[2];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="CLINE" />
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 64,
          right: 64,
          height: 480,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={2} roles={rolesA} onCream={false} frame={frame} slice={[0, 7]} />
      </div>
      {/* Mockup VS Code: sidebar explorer + editor + chip MODE: PLAN. */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 820,
          ...enterFloatStyle(local, 10, frame, 20, 16),
        }}
      >
        <MockWindow
          title="VS CODE - CLINE"
          right={
            <span
              style={{
                border: `2px solid ${RED}`,
                color: RED,
                fontFamily: SANS,
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: 2,
                padding: "8px 18px",
                borderRadius: 999,
              }}
            >
              MODE: PLAN
            </span>
          }
        >
          <div style={{ display: "flex", gap: 0 }}>
            {/* Sidebar explorer */}
            <div
              style={{
                width: 250,
                flexShrink: 0,
                borderRight: "2px solid #2E2E2E",
                paddingRight: 20,
              }}
            >
              <div
                style={{
                  fontFamily: SANS,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 3,
                  color: GREY,
                  marginBottom: 16,
                }}
              >
                EXPLORER
              </div>
              {[
                { name: "src/", dim: false, folder: true },
                { name: "App.tsx", dim: false, folder: false, active: true },
                { name: "api.ts", dim: true, folder: false },
                { name: "styles.css", dim: true, folder: false },
              ].map((f) => (
                <div
                  key={f.name}
                  style={{
                    fontFamily: MONO,
                    fontSize: 24,
                    fontWeight: f.active ? 700 : 500,
                    color: f.active ? WHITE : GREY,
                    backgroundColor: f.active ? "#2A2A2A" : "transparent",
                    borderRadius: 6,
                    padding: "8px 12px",
                    marginBottom: 6,
                  }}
                >
                  {f.folder ? "▸ " : "  "}
                  {f.name}
                </div>
              ))}
            </div>
            {/* Editor */}
            <div style={{ flex: 1, paddingLeft: 24 }}>
              {[
                { text: "function App() {", color: WHITE },
                { text: "  const [user] = useAuth();", color: GREY },
                { text: "  return (", color: WHITE },
                { text: "    <Kasir user={user} />", color: RED },
                { text: "  );", color: WHITE },
                { text: "}", color: WHITE },
              ].map((l, i) => (
                <div
                  key={i}
                  style={{
                    fontFamily: MONO,
                    fontSize: 24,
                    fontWeight: 500,
                    color: l.color,
                    lineHeight: 1.5,
                    ...enterStyle(local, 20 + i * 6, 8),
                  }}
                >
                  {l.text}
                </div>
              ))}
              {/* Baris rencana di bawah editor. */}
              <div
                style={{
                  marginTop: 18,
                  borderTop: "2px solid #2E2E2E",
                  paddingTop: 14,
                  fontFamily: SANS,
                  fontSize: 22,
                  fontWeight: 600,
                  color: GREY,
                  ...enterStyle(local, 60, 10),
                }}
              >
                Rencana: tambah login dulu, baru ubah App.tsx
              </div>
            </div>
          </div>
        </MockWindow>
      </div>
    </AbsoluteFill>
  );
};

// 3B frame 700-902: kata 7-19 ("Tiap edit, minta izin dulu,
// rencananya dibuat dulu baru dieksekusi. 72 ribu star.").
const Slide3B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 700;
  const rolesB: Role[] = new Array(13).fill("body");
  // Stempel DISETUJUI pop saat "baru dieksekusi" mulai (f806).
  const stampSt = enterPopStyle(local, 106, frame, 0, 10);
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="CLINE" />
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 64,
          right: 64,
          height: 440,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={2} roles={rolesB} onCream={false} frame={frame} slice={[7, 20]} />
      </div>
      {/* Kartu approval (kertas, selotip, pola EP 09 3B): Cline minta
          izin sebelum mengubah apa pun. */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 720,
          ...enterFloatStyle(local, 5, frame, 0, 16),
        }}
      >
        <div
          style={{
            backgroundColor: PAPER,
            borderRadius: 8,
            padding: "36px 48px 32px",
            transform: "rotate(-1deg)",
            boxShadow: "0 18px 40px rgba(13,13,13,0.28)",
            position: "relative",
            textAlign: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -22,
              left: 60,
              width: 180,
              height: 44,
              backgroundColor: "rgba(255,255,255,0.55)",
              transform: "rotate(-4deg)",
              boxShadow: "0 2px 6px rgba(13,13,13,0.18)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -22,
              right: 60,
              width: 180,
              height: 44,
              backgroundColor: "rgba(255,255,255,0.55)",
              transform: "rotate(5deg)",
              boxShadow: "0 2px 6px rgba(13,13,13,0.18)",
            }}
          />
          <div
            style={{
              fontFamily: DISPLAY,
              fontSize: 56,
              lineHeight: 1.05,
              color: BLACK,
              letterSpacing: 1,
            }}
          >
            CLINE MINTA IZIN
          </div>
          <div
            style={{
              fontFamily: SANS,
              fontWeight: 700,
              fontSize: 32,
              color: BLACK,
              marginTop: 16,
            }}
          >
            Edit App.tsx ?
          </div>
          <div
            style={{
              fontFamily: SANS,
              fontWeight: 500,
              fontSize: 26,
              color: GREY_DARK,
              marginTop: 8,
            }}
          >
            Tambah login Supabase
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 20,
              marginTop: 26,
            }}
          >
            <div
              style={{
                background: RED,
                borderRadius: 999,
                padding: "14px 34px",
                fontFamily: DISPLAY,
                fontSize: 34,
                letterSpacing: 1,
                color: WHITE,
              }}
            >
              IZINKAN
            </div>
            <div
              style={{
                border: `3px solid ${BLACK}`,
                borderRadius: 999,
                padding: "14px 34px",
                fontFamily: DISPLAY,
                fontSize: 34,
                letterSpacing: 1,
                color: BLACK,
              }}
            >
              TOLAK
            </div>
          </div>
          {/* Stempel DISETUJUI menempel miring di atas kartu. */}
          <div
            style={{
              position: "absolute",
              top: -28,
              right: 30,
              border: `4px solid ${RED}`,
              borderRadius: 12,
              padding: "8px 22px",
              fontFamily: DISPLAY,
              fontSize: 40,
              letterSpacing: 2,
              color: RED,
              backgroundColor: "rgba(251,246,234,0.9)",
              transform: `rotate(8deg) ${stampSt.transform as string}`,
              opacity: stampSt.opacity,
            }}
          >
            DISETUJUI
          </div>
        </div>
      </div>
      {/* Pil alur PLAN ke ACT: masuk saat "rencananya dibuat dulu"
          (f757) dan "baru dieksekusi" (f806). */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1150,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        <Pill frame={frame} startF={757} label="PLAN DULU" bg="transparent" color={WHITE} border={`3px solid ${WHITE}`} phase={0} />
        <div
          style={{
            fontFamily: DISPLAY,
            fontSize: 44,
            color: GREY,
            padding: "0 18px",
            ...enterStyle(local, 70, 10),
          }}
        >
          →
        </div>
        <Pill frame={frame} startF={806} label="BARU ACT" bg={RED} color={WHITE} phase={35} />
      </div>
      {/* Pil count-up star: 0 ke 72 sinkron "72 ribu star." (f847-883). */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1280,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <StarPill frame={frame} startF={847} durF={24} target={72} label="" />
      </div>
    </AbsoluteFill>
  );
};

// Slide 3: 3A [601,700), 3B [700,903). Hard cut di frame 700:
// "editor," berakhir f696, "Tiap" mulai f705. Pola pecah slide EP 07.
const Slide3: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= 700) return <Slide3B frame={frame} />;
  return <Slide3A frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* Slide 4: Dyad, latar hitam. Dipecah 4A/4B hard cut f1031        */
/* (pola EP 09 3A/3B): teks penuh 6 baris menabrak mockup (f1130,  */
/* "Supabase." terpotong tepi jendela). 4A: kata 0-8 + mockup      */
/* desktop (disk lokal + titik mengalir + Supabase). 4B: kata      */
/* 9-19 + mockup beku + pil count-up 22 RIBU STAR. Cut f1031:      */
/* "kodenya" mulai pop di f1031.                                     */
/* ---------------------------------------------------------------- */

/* Mockup desktop Dyad, dipakai 4A (hidup) dan 4B (beku). frozen = */
/* semua entrance sudah settled (delay 0), titik tetap mengalir.   */
const DyadMockup: React.FC<{
  frame: number;
  local: number;
  frozen: boolean;
}> = ({ frame, local, frozen }) => {
  const panelLocalSt = frozen
    ? enterPopStyle(local, 0, frame, 0, 12)
    : enterPopStyle(local, 30, frame, 0, 12);
  const panelSupaSt = frozen
    ? enterPopStyle(local, 0, frame, 35, 12)
    : enterPopStyle(local, 55, frame, 35, 12);
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 880,
        ...enterFloatStyle(local, 10, frame, 20, 16),
      }}
    >
      <MockWindow
        title="DYAD"
        right={
          <span
            style={{
              border: `2px solid ${GREY}`,
              color: PAPER,
              fontFamily: SANS,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 2,
              padding: "8px 18px",
              borderRadius: 999,
            }}
          >
            DESKTOP
          </span>
        }
      >
        <div style={{ display: "flex", alignItems: "stretch", gap: 20 }}>
          {/* Panel disk lokal */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#161616",
              border: "2px solid #2E2E2E",
              borderRadius: 12,
              padding: "20px 22px",
              ...panelLocalSt,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                marginBottom: 12,
              }}
            >
              {/* Ikon hard disk */}
              <div
                style={{
                  width: 64,
                  height: 44,
                  border: `3px solid ${WHITE}`,
                  borderRadius: 8,
                  position: "relative",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 10,
                    top: 16,
                    width: 12,
                    height: 12,
                    borderRadius: 6,
                    backgroundColor: RED,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    right: 10,
                    top: 18,
                    width: 22,
                    height: 5,
                    borderRadius: 3,
                    backgroundColor: WHITE,
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 26,
                  fontWeight: 700,
                  color: WHITE,
                }}
              >
                kasir-app/
              </span>
            </div>
            <div
              style={{
                fontFamily: SANS,
                fontSize: 22,
                fontWeight: 600,
                color: GREY,
                lineHeight: 1.4,
              }}
            >
              Kode tersimpan di disk lokal, bukan di server orang
            </div>
          </div>
          {/* Jalur titik: dari disk lokal ke Supabase. */}
          <div style={{ width: 60, position: "relative", flexShrink: 0 }}>
            <div
              style={{
                position: "absolute",
                left: 28,
                top: 20,
                bottom: 20,
                width: 4,
                backgroundColor: "#3A332C",
                borderRadius: 2,
              }}
            />
            <Dots frame={frame} x0={30} y0={30} x1={30} y1={170} n={3} color={WHITE} />
          </div>
          {/* Panel Supabase */}
          <div
            style={{
              flex: 1,
              backgroundColor: PAPER,
              borderRadius: 12,
              padding: "20px 22px",
              ...panelSupaSt,
            }}
          >
            <div
              style={{
                fontFamily: DISPLAY,
                fontSize: 32,
                color: BLACK,
                letterSpacing: 1,
                marginBottom: 12,
              }}
            >
              SUPABASE
            </div>
            {["DATABASE", "LOGIN"].map((row, i) => (
              <div
                key={row}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: SANS,
                  fontSize: 24,
                  fontWeight: 800,
                  letterSpacing: 1,
                  color: BLACK,
                  padding: "6px 0",
                  ...(frozen
                    ? enterStyle(local, 0, 8)
                    : enterStyle(local, 70 + i * 10, 8)),
                }}
              >
                <Check
                  frame={frame}
                  startF={frozen ? 0 : SLIDES[3] + 70 + i * 10 + 10}
                  color={RED}
                />
                {row}
              </div>
            ))}
          </div>
        </div>
      </MockWindow>
    </div>
  );
};

const Slide4A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[3];
  const roles: Role[] = [
    "body", "key",
    "body", "body", "body", "body", "body", "body", "body",
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="DYAD" />
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 64,
          right: 64,
          height: 480,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={3} roles={roles} onCream={false} frame={frame} slice={[0, 9]} />
      </div>
      <DyadMockup frame={frame} local={local} frozen={false} />
    </AbsoluteFill>
  );
};

const Slide4B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[3];
  const roles: Role[] = [
    "body", "body", "body", "body", "body", "body",
    "body", "body", "body", "body", "body",
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="DYAD" />
      <div
        style={{
          position: "absolute",
          top: 360,
          left: 64,
          right: 64,
          height: 400,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={3} roles={roles} onCream={false} frame={frame} slice={[9, 20]} />
      </div>
      <DyadMockup frame={frame} local={local} frozen={true} />
      {/* Pil count-up star: 0 ke 22 sinkron "22 ribu star." (f1149-1186). */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1300,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <StarPill frame={frame} startF={1149} durF={26} target={22} label="" />
      </div>
    </AbsoluteFill>
  );
};

// Slide 4: 4A [903,1031), 4B [1031,1208). Hard cut di frame 1031:
// "kodenya" mulai pop di f1031, jadi tidak ada jeda teks kosong.
const Slide4: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 1031 ? <Slide4A frame={frame} /> : <Slide4B frame={frame} />;

/* ---------------------------------------------------------------- */
/* Slide 5: cek sebelum pamer + kode RLS, latar hitam. Kata L5 0-15 */
/* (token kode idx 16 TIDAK dirender sebagai kata caption, pola      */
/* EP 09: token kode divisualkan oleh strip yang diketik). Checklist */
/* 3 cek, jendela TERMINAL dengan efek ngetik sinkron token kode     */
/* (f1439-1642), kartu bukti Lovable ditempel selotip.               */
/* ---------------------------------------------------------------- */
const Slide5: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[4];
  const roles: Role[] = new Array(16).fill("body");
  // Kode diketik huruf demi huruf selama token kode diucapkan
  // (f1439-1642, 92 karakter, ~2,21 frame/huruf).
  const CODE =
    'create policy "users hanya\nbaca data sendiri" on users\nfor select using (auth.uid() = id);';
  const typedCount = Math.max(
    0,
    Math.min(CODE.length, Math.floor((frame - 1439) / 2.21) + 1),
  );
  const typed = CODE.slice(0, typedCount);
  const cursorOn = Math.floor(frame / 12) % 2 === 0;
  // Glow pulse strip kode selama token kode dibacakan (pola EP 09 5B).
  const tokenGlow =
    frame >= 1439
      ? 0.5 + 0.5 * Math.sin(((frame - 1439) * 2 * Math.PI) / 45)
      : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="CEK" />
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 64,
          right: 64,
          height: 400,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={4} roles={roles} onCream={false} frame={frame} slice={[0, 16]} />
      </div>
      {/* Label checklist. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 720,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: 3,
          color: GREY,
          ...enterStyle(local, 10, 12),
        }}
      >
        CEK SEBELUM DEPLOY
      </div>
      {/* Checklist 3 cek: masuk saat "Satu baris ini memastikan"
          (f1291) dan kalimat berikutnya. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 780,
          display: "flex",
          justifyContent: "center",
          gap: 12,
        }}
      >
        <CheckChip frame={frame} startF={1291} checkF={1301} label="RLS AKTIF" red />
        <CheckChip frame={frame} startF={1330} checkF={1340} label="TEMPLATE DIPERBARUI" />
        <CheckChip frame={frame} startF={1370} checkF={1380} label="API KEY TIDAK DI-COMMIT" />
      </div>
      {/* Jendela kode RLS yang diketik. */}
      <div
        style={{
          position: "absolute",
          top: 870,
          left: 72,
          right: 72,
        }}
      >
        <div
          style={{
            ...enterStyle(local, 150, 20),
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 32,
            letterSpacing: 3,
            color: GREY,
            marginBottom: 14,
          }}
        >
          SATU BARIS KODE
        </div>
        <div style={{ ...enterStyle(local, 150, 20) }}>
          <MockWindow title="TERMINAL">
            <div
              style={{
                fontFamily: MONO,
                fontWeight: 700,
                fontSize: 30,
                lineHeight: 1.5,
                color: WHITE,
                whiteSpace: "pre-wrap",
                textShadow: `0 0 ${(24 * tokenGlow).toFixed(0)}px rgba(229,72,77,${(0.35 * tokenGlow).toFixed(2)})`,
              }}
            >
              <span style={{ color: RED }}>&gt; </span>
              {typed}
              <span
                style={{
                  display: "inline-block",
                  width: 18,
                  height: 34,
                  backgroundColor: RED,
                  marginLeft: 6,
                  verticalAlign: "-6px",
                  opacity: cursorOn ? 1 : 0,
                }}
              />
            </div>
          </MockWindow>
        </div>
      </div>
      {/* Kartu bukti Lovable ditempel selotip (aturan latar EP 06):
          masuk saat "memastikan data user hanya bisa dibaca pemiliknya"
          (f1316), lalu melayang pelan. */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 1220,
          width: 800,
          background: PAPER,
          border: "2px solid rgba(13,13,13,0.25)",
          borderRadius: 8,
          boxShadow: "8px 10px 0 rgba(13,13,13,0.10), 8px 14px 28px rgba(0,0,0,0.22)",
          padding: "26px 36px 24px",
          boxSizing: "border-box",
          textAlign: "center",
          ...enterFloatStyle(frame - 1316, 0, frame, 0, 16),
          transform: `rotate(-1deg) ${(enterFloatStyle(frame - 1316, 0, frame, 0, 16).transform as string)}`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -36,
            top: -20,
            width: 150,
            height: 44,
            background: "rgba(251,246,234,0.75)",
            border: "1px solid rgba(13,13,13,0.12)",
            transform: "rotate(-16deg)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 686,
            top: -20,
            width: 150,
            height: 44,
            background: "rgba(251,246,234,0.75)",
            border: "1px solid rgba(13,13,13,0.12)",
            transform: "rotate(12deg)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          }}
        />
        <div
          style={{
            fontFamily: DISPLAY,
            fontSize: 44,
            lineHeight: 1.1,
            color: BLACK,
            letterSpacing: 1,
          }}
        >
          LOVABLE
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: BLACK,
            marginTop: 10,
          }}
        >
          170 dari 1.645 aplikasi kritis karena RLS mati
        </div>
        <div
          style={{
            fontSize: 24,
            color: GREY_DARK,
            marginTop: 8,
          }}
        >
          Sumber: Matt Palmer - CVE-2025-48757
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 6: penutup, latar krem. Tanda tanya raksasa berdenyut +     */
/* pertanyaan dibacakan (kata kunci "lain?") + pil "Tulis di         */
/* komentar." + pil rekap 3 repo. TANPA pil PENUTUP (bill, 1 Des).   */
/* ---------------------------------------------------------------- */
const Slide6: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[5];
  const q = breathe(frame, 75);
  const qRoles: Role[] = [
    "body", "body", "body", "body", "body", "body", "body", "body",
    "body", "body", "key",
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} context="AKHIR" />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 360,
          textAlign: "center",
          fontFamily: DISPLAY,
          fontSize: 900,
          lineHeight: 1,
          color: RED,
          opacity: 0.16 + 0.05 * q,
          transform: `scale(${(1 + 0.03 * q).toFixed(4)})`,
        }}
      >
        ?
      </div>
      <div
        style={{
          position: "absolute",
          top: 480,
          left: 64,
          right: 64,
          bottom: 560,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
        }}
      >
        {/* Denyut halus: kata kunci "lain?" (idx 10) berdenyut pelan
            setelah pop settle, sama seperti S1. */}
        <WordFlow
          slide={5}
          roles={qRoles}
          onCream
          frame={frame}
          slice={[0, 11]}
          breathe={[
            undefined, undefined, undefined, undefined, undefined, undefined,
            undefined, undefined, undefined, undefined, true,
          ]}
        />
      </div>
      {/* Pil "Tulis di komentar." */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1180,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            border: `2px solid ${BLACK}`,
            borderRadius: 999,
            padding: "16px 30px",
            fontFamily: SANS,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: 1,
            color: BLACK,
            ...enterPopStyle(local, 150, frame, 0, 12),
          }}
        >
          Tulis di komentar.
        </div>
      </div>
      {/* Pil rekap 3 repo (aturan penutup EP 06). */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 1300,
          width: 1080,
          display: "flex",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            border: `2px solid ${BLACK}`,
            borderRadius: 999,
            padding: "14px 26px",
            fontFamily: SANS,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 2,
            color: BLACK,
            ...enterPopStyle(local, 174, frame, 15, 12),
          }}
        >
          BOLT.DIY - 20 RIBU
        </div>
        <div
          style={{
            border: `2px solid ${BLACK}`,
            borderRadius: 999,
            padding: "14px 26px",
            fontFamily: SANS,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 2,
            color: BLACK,
            ...enterPopStyle(local, 182, frame, 50, 12),
          }}
        >
          CLINE - 72 RIBU
        </div>
        <div
          style={{
            background: RED,
            borderRadius: 999,
            padding: "14px 26px",
            fontFamily: SANS,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 2,
            color: WHITE,
            ...enterPopStyle(local, 190, frame, 85, 12),
          }}
        >
          DYAD - 22 RIBU
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- */
/* Transisi antar slide: pola TRANS EP 01-05 (14 frame, ease-out-     */
/* cubic): slide baru opacity 0 ke 1 + naik 16 px, slide lama naik    */
/* 90 px + fade out di bawahnya. Dipulihkan di EP 06 v2 atas          */
/* permintaan bill. Slide menerima `frame` sebagai prop supaya slide  */
/* lama bisa dirender beku selama transisi.                           */
/* ---------------------------------------------------------------- */
const TRANS = 14;

export const Video43VibeCodingRepos: React.FC = () => {
  const frame = useCurrentFrame();
  const idx = slideIndex(frame);
  const local = frame - SLIDES[idx];
  const renderSlide = (i: number, f: number) => {
    if (i === 0) return <Slide1 frame={f} />;
    if (i === 1) return <Slide2 frame={f} />;
    if (i === 2) return <Slide3 frame={f} />;
    if (i === 3) return <Slide4 frame={f} />;
    if (i === 4) return <Slide5 frame={f} />;
    return <Slide6 frame={f} />;
  };
  if (local < TRANS) {
    const p = interpolate(local, [0, TRANS], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const entering = (
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: p,
          transform: `translateY(${((1 - p) * 16).toFixed(1)}px)`,
        }}
      >
        {renderSlide(idx, frame)}
      </div>
    );
    if (idx === 0) return entering;
    return (
      <>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateY(${(-90 * p).toFixed(1)}px)`,
            opacity: 1 - p,
          }}
        >
          {renderSlide(idx - 1, SLIDES[idx] + local)}
        </div>
        {entering}
      </>
    );
  }
  return renderSlide(idx, frame);
};
