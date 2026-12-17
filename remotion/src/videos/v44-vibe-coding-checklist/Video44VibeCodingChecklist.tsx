// "DiBalikLayarVibeCodingChecklist": format "Di Balik Layar" EP 11.
// Topik: pemula vibe coding yang pede promosi produk padahal 12 tahap
// dilewati (dipilih bill 2 Des 18:29 WIB; sudut SEMUA 12 tahap dipilih
// bill 2 Des 18:34 WIB). Riset di projects/it-ep10/RESEARCH.md
// bagian EP 11 (Karpathy 2 Feb 2025; Lovable CVE-2025-48757 Matt
// Palmer, 170 dari 1.645 aplikasi kritis, CVSS 8.26; Escape.tech Okt
// 2025, 5.600 aplikasi, 2.000+ kerentanan berdampak tinggi, 400+
// secret bocor).
// 6 slide (5 isi + penutup), 63,667 detik, 1910 frame @30fps. (VO 125
// kata lisan / 108 kata caption, 131,5 kata/mnt, dalam target 120-135.)
// Gaya KOMBINASI EP 07 v4 (mockup UI animasi + efek ketik + checklist
// + count-up + pecah slide hard cut), TANPA pil bernomor dan TANPA pil
// akhir (bill, 1 Des 20:30 WIB). Acuan: Video43VibeCodingRepos EP 10
// (md5 ef9cf4e7abbc46129b794501bb2406ac, final v1) + FORMAT.md EP 10.
// Palet hanya 4 warna: hitam pekat #0D0D0D, krem kertas #F2EAD8,
// putih/abu-abu, merah terang #E5484D. Dua latar sebagai tanda baca:
// krem = hook/penutup, hitam = narasi cepat.
// Tipografi 3 tingkat: konteks kecil abu-abu Poppins, isi besar Anton
// 76px, kata kunci jauh lebih besar merah Anton 150px + underline
// coretan. Teks adalah visual utama: kata muncul satu per satu pop
// sinkron VO (timing kata HASIL WhisperX + forced alignment RMS,
// captions44.ts). Satu efek teks: Scramble pada kata kunci "vibe"
// (S2, 8 frame, pola EP 10 BOLT.DIY). Glitch dan Wave DILARANG (bill
// menolak). Transisi antar slide HALUS 14 frame (pola TRANS EP 01-05).
// Pecah hard cut: S2 dipecah 2A/2B frame 406, S4 dipecah 4A/4B frame
// 1012, S5 dipecah 5A/5B frame 1424 (pola EP 07/09/10). Tanpa gerakan kamera. Semua diagram dari
// div/SVG, tanpa prop GLB, tanpa karakter, tanpa watermark (watermark
// "newdev" tengah ditempel belakangan pakai ffmpeg). Zona aman bawah
// 400 px kosong (konten di atas y=1520).
// VO ElevenLabs Alvar, 1 take per baris, spread median pitch 3,00 st
// (di atas target < 2 st, lihat audio/build_mix.py). Mix 63,667 dtk,
// -15,0 LUFS. Penempatan VO: 0.00 / 6,12 / 19,94 / 29,68 / 39,29 /
// 55,89 dtk, tail 2,40 dtk (pola EP 07). Angka dieja di VO ("seratus
// tujuh puluh" dst), caption menggabung jadi "170" / "1.645" / "2.000"
// / "5.600" / "RLS" (aturan EP 06 v6).
// FAKTA (riset 1-2 Des 2026, lihat SCRIPT.md): istilah vibe coding
// dari Andrej Karpathy (X, 2 Feb 2025), maksud awal proyek akhir pekan
// sekali pakai; 12 tahap dilewati: auth, validasi input, keamanan,
// testing, backup, legal, scaling, monitoring, error handling,
// maintenance, deployment aman, dokumentasi; kebijakan RLS Supabase
// yang tidak pernah ditulis (strip kode menampilkan kebijakan yang
// seharusnya ada, sebagai masalah, bukan solusi seperti EP 10).
// Acuan prop anatomy-checklist-pipeline.md (5 pemakaian): gerbang
// terbuka = chip tahap S3/S4 (silang merah saat mendarat, pintu
// berayun kecil sekali, TIDAK dicentang), dial = count-up 0-12 S4,
// tangki bocor = kartu Lovable S5 (tetesan data keluar), kotak DEMO
// tipis berkilau S1 + kotak PRODUK tebal terkunci S6, corong prompt =
// latar kecil S2 (3 chip jatuh satu per satu). Acuan hairline
// checklist: 12 baris, silang bright saat dipilih.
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
import { CAPTIONS, type KaraokeWord } from "./captions44";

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

// Batas slide (frame): penempatan VO 0.00 / 6,12 / 19,94 / 29,68 /
// 39,29 / 55,89 dtk. Durasi total 1910 frame (63,667 dtk) dicatat di
// Composition.tsx saat staging.
const SLIDES = [0, 184, 599, 891, 1179, 1677];
const slideIndex = (frame: number): number => {
  if (frame < 184) return 0;
  if (frame < 599) return 1;
  if (frame < 891) return 2;
  if (frame < 1179) return 3;
  if (frame < 1677) return 4;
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
// (Poppins 800, 28px) + chip "EP 11" outline merah + glow berdenyut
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
        EP 11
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

// Satu kata kinetik: pop saat waktunya tiba, lalu diam.
type Role = "body" | "ctx" | "key";

// Efek animasi teks (permintaan bill, EP 08/09): Scramble/decode 8 frame,
// huruf acak lalu settle kiri ke kanan. Dipakai hanya pada kata kunci
// "vibe" (S2). Glitch dan Wave DILARANG (bill menolak 1 Des 2026).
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


/* ---------------------------------------------------------------- */
/* Chip gerbang tahap (acuan anatomy + hairline): satu gerbang       */
/* terbuka per chip. Nama tahap di palang atas, pintu di samping     */
/* berayun kecil sekali saat chip mendarat (ayunan sinus teredam,   */
/* 1 ayunan), lalu diam terbuka. Silang merah bright muncul saat     */
/* chip mendarat +8 frame. TIDAK dicentang, TIDAK tertutup.          */
/* ---------------------------------------------------------------- */
const GateChip: React.FC<{
  frame: number;
  landF: number;
  num: string;
  label: string;
  sub?: string;
  red?: boolean;
}> = ({ frame, landF, num, label, sub, red }) => {
  const st = enterPopStyle(frame - landF, 0, frame, landF % 60, 14);
  // Ayunan pintu: sinus teredam, mulai saat mendarat.
  const dt = frame - landF;
  const swing =
    dt >= 0 ? 16 * Math.sin(dt * 0.55) * Math.exp(-dt / 9) : 0;
  // Silang merah muncul 8 frame setelah mendarat.
  const xE = enter(frame - landF, 8, 8);
  return (
    <div
      style={{
        position: "relative",
        width: 296,
        height: 104,
        backgroundColor: "#1E1A16",
        border: `2px solid ${red ? RED : "#3A332C"}`,
        borderRadius: 16,
        padding: "12px 18px",
        boxSizing: "border-box",
        opacity: st.opacity,
        transform: st.transform,
        overflow: "hidden",
      }}
    >
      {/* Palang atas gerbang */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: MONO,
            fontSize: 22,
            fontWeight: 700,
            color: RED,
          }}
        >
          {num}
        </span>
        <span
          style={{
            fontFamily: DISPLAY,
            fontSize: 30,
            letterSpacing: 1,
            color: WHITE,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
      </div>
      {/* Baris bawah: tiang + pintu terbuka + sub label */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginTop: 10,
        }}
      >
        {/* Ikon gerbang: dua tiang + pintu terbuka berayun */}
        <span
          style={{
            position: "relative",
            display: "inline-block",
            width: 52,
            height: 34,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 4,
              height: 34,
              backgroundColor: GREY,
            }}
          />
          <span
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              width: 4,
              height: 34,
              backgroundColor: GREY,
            }}
          />
          <span
            style={{
              position: "absolute",
              left: 4,
              top: 0,
              width: 4,
              height: 34,
              backgroundColor: WHITE,
              transformOrigin: "left top",
              transform: `rotate(${(28 + swing).toFixed(1)}deg)`,
            }}
          />
          <span
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 52,
              height: 4,
              backgroundColor: GREY,
            }}
          />
        </span>
        <span
          style={{
            fontFamily: SANS,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 2,
            color: GREY,
          }}
        >
          {sub ?? "DILEWATI"}
        </span>
      </div>
      {/* Silang merah bright menutupi chip saat tahap dilewati */}
      <svg
        width={296}
        height={104}
        viewBox="0 0 296 104"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          opacity: xE,
          pointerEvents: "none",
        }}
      >
        <line x1={18} y1={12} x2={278} y2={92} stroke={RED} strokeWidth={7} strokeLinecap="round" />
        <line x1={278} y1={12} x2={18} y2={92} stroke={RED} strokeWidth={7} strokeLinecap="round" />
      </svg>
    </div>
  );
};

// Corong prompt kecil (acuan anatomy): corong menirus + 3 chip kata
// prompt yang jatuh satu per satu ke dalam corong, lalu diam di dasar.
// frozen = semua chip sudah mendarat (bagian B).
const Funnel: React.FC<{ frame: number; frozen: boolean }> = ({
  frame,
  frozen,
}) => {
  const chips = ["BUATKAN", "TAMBAH", "PERBAIKI"];
  const starts = [300, 340, 380];
  return (
    <div style={{ position: "relative", width: 260, height: 340 }}>
      {/* Chip prompt jatuh satu per satu ke dalam corong, lalu memudar
          saat masuk mulut corong (ditelan, tidak menumpuk di atas label).
          frozen = semua chip sudah ditelan. */}
      {chips.map((c, i) => {
        const p = frozen
          ? 1
          : interpolate(frame - starts[i], [0, 36], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.in(Easing.quad),
            });
        const y = -10 + p * 130;
        const fade = 1 - interpolate(p, [0.7, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const appear = interpolate(frame - starts[i], [0, 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={c}
            style={{
              position: "absolute",
              left: 70 + (i - 1) * 14,
              top: y,
              backgroundColor: PAPER,
              borderRadius: 999,
              padding: "8px 18px",
              fontFamily: MONO,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1,
              color: BLACK,
              opacity: appear * fade,
              zIndex: 2,
            }}
          >
            {c}
          </div>
        );
      })}
      {/* Badan corong */}
      <svg
        width={260}
        height={170}
        viewBox="0 0 260 170"
        style={{ position: "absolute", left: 0, top: 130 }}
      >
        <path
          d="M10 10 L250 10 L190 130 L70 130 Z"
          fill="#2A2A2A"
          stroke="#3A332C"
          strokeWidth={3}
        />
        <path
          d="M70 130 L190 130 L190 160 L70 160 Z"
          fill="#1E1A16"
          stroke="#3A332C"
          strokeWidth={3}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 308,
          textAlign: "center",
          fontFamily: SANS,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 3,
          color: GREY,
        }}
      >
        PROMPT MASUK
      </div>
    </div>
  );
};

// Kartu post X (mockup): Andrej Karpathy, 2 Feb 2025, kutipan singkat
// "vibe coding", tag PROYEK AKHIR PEKAN.
const XCard: React.FC<{ frame: number; local: number }> = ({
  frame,
  local,
}) => (
  <div
    style={{
      flex: 1.7,
      backgroundColor: "#1E1A16",
      border: "3px solid #3A332C",
      borderRadius: 18,
      padding: "26px 30px",
      ...enterFloatStyle(local, 10, frame, 20, 16),
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 32,
          backgroundColor: RED,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: DISPLAY,
          fontSize: 30,
          color: WHITE,
          flexShrink: 0,
        }}
      >
        AK
      </div>
      <div>
        <div
          style={{
            fontFamily: SANS,
            fontSize: 30,
            fontWeight: 800,
            color: WHITE,
          }}
        >
          Andrej Karpathy
        </div>
        <div
          style={{
            fontFamily: MONO,
            fontSize: 22,
            fontWeight: 500,
            color: GREY,
            marginTop: 4,
          }}
        >
          @karpathy - 2 Feb 2025
        </div>
      </div>
    </div>
    <div
      style={{
        fontFamily: DISPLAY,
        fontSize: 58,
        lineHeight: 1.1,
        color: WHITE,
        letterSpacing: 1,
        marginTop: 22,
        ...enterStyle(local, 40, 10),
      }}
    >
      &ldquo;vibe coding&rdquo;
    </div>
    <div
      style={{
        fontFamily: SANS,
        fontSize: 24,
        fontWeight: 600,
        lineHeight: 1.4,
        color: GREY,
        marginTop: 12,
        ...enterStyle(local, 55, 10),
      }}
    >
      Menerima semua saran mesin tanpa membaca kodenya.
    </div>
    <div style={{ marginTop: 20, ...enterPopStyle(local, 70, frame, 0, 10) }}>
      <span
        style={{
          border: `2px solid ${RED}`,
          color: RED,
          fontFamily: DISPLAY,
          fontSize: 26,
          letterSpacing: 2,
          padding: "8px 20px",
          borderRadius: 999,
          whiteSpace: "nowrap",
        }}
      >
        {"PROYEK\u00A0AKHIR\u00A0PEKAN"}
      </span>
    </div>
  </div>
);

// Kartu bukti ditempel selotip (aturan latar EP 06): judul + angka +
// sumber. crack = retakan RLS di sisi kartu (Lovable), drips = tetesan
// data mengalir keluar dari bawah kartu (tangki bocor).
const EvidenceCard: React.FC<{
  frame: number;
  local: number;
  title: string;
  line: string;
  source: string;
  crack?: boolean;
  drips?: boolean;
  style?: React.CSSProperties;
}> = ({ frame, local, title, line, source, crack, drips, style }) => (
  <div
    style={{
      position: "relative",
      background: PAPER,
      border: "2px solid rgba(13,13,13,0.25)",
      borderRadius: 8,
      boxShadow:
        "8px 10px 0 rgba(13,13,13,0.10), 8px 14px 28px rgba(0,0,0,0.22)",
      padding: "26px 36px 24px",
      boxSizing: "border-box",
      textAlign: "center",
      ...enterFloatStyle(local, 5, frame, 0, 16),
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        left: -30,
        top: -20,
        width: 140,
        height: 42,
        background: "rgba(251,246,234,0.75)",
        border: "1px solid rgba(13,13,13,0.12)",
        transform: "rotate(-14deg)",
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
      }}
    />
    <div
      style={{
        position: "absolute",
        right: -30,
        top: -20,
        width: 140,
        height: 42,
        background: "rgba(251,246,234,0.75)",
        border: "1px solid rgba(13,13,13,0.12)",
        transform: "rotate(11deg)",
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
      {title}
    </div>
    <div
      style={{
        fontFamily: SANS,
        fontSize: 28,
        fontWeight: 700,
        color: BLACK,
        marginTop: 10,
        lineHeight: 1.3,
      }}
    >
      {line}
    </div>
    <div
      style={{
        fontFamily: SANS,
        fontSize: 24,
        color: GREY_DARK,
        marginTop: 8,
      }}
    >
      {source}
    </div>
    {/* Retakan RLS di sisi kanan kartu */}
    {crack && (
      <svg
        width={60}
        height={180}
        viewBox="0 0 60 180"
        style={{
          position: "absolute",
          right: 6,
          top: 30,
          opacity: enter(local, 40, 10),
          pointerEvents: "none",
        }}
      >
        <polyline
          points="30,0 22,45 38,80 24,120 32,180"
          fill="none"
          stroke={RED}
          strokeWidth={4}
        />
        <polyline
          points="38,80 52,95 58,88"
          fill="none"
          stroke={RED}
          strokeWidth={3}
        />
      </svg>
    )}
    {/* Tetesan data keluar dari bawah kartu ke genangan */}
    {drips && (
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "100%",
          height: 110,
          pointerEvents: "none",
        }}
      >
        <Dots frame={frame} x0={540} y0={6} x1={540} y1={86} n={3} color={RED} />
        <div
          style={{
            position: "absolute",
            left: 480,
            top: 88,
            width: 120,
            height: 18,
            borderRadius: 9,
            backgroundColor: "rgba(229,72,77,0.35)",
          }}
        />
      </div>
    )}
  </div>
);

/* ---------------------------------------------------------------- */
/* Slide 1: hook, latar krem. Kata kunci DIBACA SIAPA SAJA merah    */
/* raksasa + denyut halus. Di bawahnya: laptop dengan aplikasi yang  */
/* jalan, data mengalir keluar ke kotak DEMO tipis berkilau          */
/* (acuan anatomy: DEMO tipis, PRODUK tebal terkunci tidak terisi).  */
/* ---------------------------------------------------------------- */
const Slide1: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = [
    "body", "body", "body", "body", "body", "body", "body", "body",
    "key", "key", "key",
  ];
  // Kilau kotak DEMO menyapu kiri ke kanan, siklus 90 frame.
  const shineX = interpolate(frame % 90, [0, 90], [-80, 320], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const demoSt = enterPopStyle(frame, 69, frame, 0, 16);
  const laptopSt = enterFloatStyle(frame, 20, frame, 0, 16);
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
        {/* Denyut halus (pola EP 09 v2 kedua): kata kunci "dibaca" (idx
            8), "siapa" (idx 9), "saja." (idx 10) berdenyut pelan
            setelah pop settle. */}
        <WordFlow
          slide={0}
          roles={roles}
          onCream
          frame={frame}
          breathe={[
            undefined, undefined, undefined, undefined, undefined, undefined,
            undefined, undefined, true, true, true,
          ]}
        />
      </div>
      {/* Baris mockup hook: laptop - data mengalir - kotak DEMO. */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1010,
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        {/* Laptop: layar aplikasi yang jalan + alas. */}
        <div style={{ flex: 1.5, ...laptopSt }}>
          <div
            style={{
              backgroundColor: "#1E1A16",
              border: "3px solid #3A332C",
              borderRadius: 18,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 20px",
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
                APLIKASIKU
              </span>
              <span style={{ flex: 1 }} />
              <span
                style={{
                  border: `2px solid ${WHITE}`,
                  color: WHITE,
                  fontFamily: SANS,
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: 2,
                  padding: "6px 14px",
                  borderRadius: 999,
                }}
              >
                BERJALAN
              </span>
            </div>
            <div style={{ padding: "16px 22px" }}>
              {[
                ["Dashboard", "AKTIF"],
                ["Data pengguna", "1.645 BARIS"],
                ["Pembayaran", "AKTIF"],
              ].map(([name, val], i) => (
                <div
                  key={name}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: MONO,
                    fontSize: 22,
                    fontWeight: 500,
                    color: WHITE,
                    padding: "7px 0",
                    borderBottom: "1px solid #2E2E2E",
                    ...enterStyle(frame, 30 + i * 12, 8),
                  }}
                >
                  <span>{name}</span>
                  <span style={{ color: GREY }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Alas laptop */}
          <div
            style={{
              width: 340,
              height: 16,
              margin: "0 auto",
              backgroundColor: "#3A332C",
              borderRadius: "0 0 12px 12px",
            }}
          />
        </div>
        {/* Data mengalir keluar dari laptop ke production (titik saja,
            tanpa panah: panah menumpuk titik di still v1). */}
        <div style={{ position: "relative", width: 90, height: 200, flexShrink: 0 }}>
          <Dots frame={frame} x0={8} y0={100} x1={82} y1={100} n={3} color={BLACK} />
        </div>
        {/* Kotak DEMO tipis berkilau: muncul saat "production," diucapkan
            (f69). */}
        <div
          style={{
            flex: 1,
            position: "relative",
            background: "linear-gradient(135deg, #FBF6EA 0%, #EFE6CE 55%, #E2D6B4 100%)",
            border: "3px solid #3A332C",
            borderRadius: 12,
            height: 190,
            overflow: "hidden",
            opacity: demoSt.opacity,
            transform: demoSt.transform,
            boxShadow: "6px 8px 0 rgba(13,13,13,0.10)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: shineX,
              top: -20,
              width: 60,
              height: 240,
              backgroundColor: "rgba(255,255,255,0.65)",
              transform: "rotate(18deg)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 44,
              textAlign: "center",
              fontFamily: DISPLAY,
              fontSize: 52,
              letterSpacing: 2,
              color: BLACK,
            }}
          >
            DEMO
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 116,
              textAlign: "center",
              fontFamily: MONO,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 2,
              color: GREY_DARK,
            }}
          >
            production
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 2: Karpathy + vibe coding, latar hitam. Dipecah 2A/2B hard  */
/* cut f406 (pola EP 09 3A/3B, EP 10 2A/2B): "dari" mulai pop di     */
/* f406. 2A: kata 0-12 + kartu post X + corong prompt (3 chip jatuh  */
/* satu per satu). 2B: kata 13-26 + mockup beku (kondisi akhir 2A).  */
/* Kata kunci "vibe" efek Scramble, satu-satunya efek teks.         */
/* ---------------------------------------------------------------- */
const Slide2A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[1];
  const roles: Role[] = [
    "body", "key", "key",
    "body", "body", "body", "body", "body", "body", "body", "body",
    "body", "body",
  ];
  const fx: (Fx | undefined)[] = [
    undefined, "scramble", undefined,
    undefined, undefined, undefined, undefined, undefined, undefined,
    undefined, undefined, undefined, undefined,
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="KARPATHY" />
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
        <WordFlow slide={1} roles={roles} onCream={false} frame={frame} slice={[0, 13]} fx={fx} />
      </div>
      {/* Baris mockup: kartu post X + corong prompt */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 860,
          display: "flex",
          alignItems: "flex-start",
          gap: 24,
        }}
      >
        <XCard frame={frame} local={local} />
        <div style={{ ...enterFloatStyle(local, 30, frame, 40, 16), flexShrink: 0 }}>
          <Funnel frame={frame} frozen={false} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Slide2B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[1];
  const roles: Role[] = new Array(14).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="KARPATHY" />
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
        <WordFlow slide={1} roles={roles} onCream={false} frame={frame} slice={[13, 27]} />
      </div>
      {/* Mockup beku: kartu post X + corong dengan 3 chip sudah ditelan
          (kondisi akhir 2A, delay 0 = entrance sudah settled). */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 860,
          display: "flex",
          alignItems: "flex-start",
          gap: 24,
        }}
      >
        <XCard frame={frame} local={local} />
        <div style={{ flexShrink: 0 }}>
          <Funnel frame={frame} frozen />
        </div>
      </div>
      {/* Pil penegas maksud awal: masuk saat "sekali pakai," diucapkan
          (f527), mengisi sepertiga bawah yang kosong di still v1. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1330,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            border: `2px solid ${WHITE}`,
            borderRadius: 999,
            padding: "16px 30px",
            fontFamily: DISPLAY,
            fontSize: 36,
            letterSpacing: 1,
            color: WHITE,
            whiteSpace: "nowrap",
            ...enterPopStyle(local, 343, frame, 0, 12),
          }}
        >
          {"SEKALI\u00A0PAKAI,\u00A0BUKAN\u00A0PRODUK"}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Slide 2: 2A [184,406), 2B [406,599). Hard cut di frame 406:
// "dari" mulai pop di f406, jadi tidak ada jeda teks kosong.
const Slide2: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 406 ? <Slide2A frame={frame} /> : <Slide2B frame={frame} />;

/* ---------------------------------------------------------------- */
/* Slide 3: 12 tahap 1-6, latar hitam. Kata kunci "12 TAHAP" statis */
/* merah raksasa di atas aliran kata (kata caption "dua belas tahap" */
/* tetap tampil sebagai kata biasa). 6 chip gerbang muncul satu per */
/* satu mengikuti VO, tiap chip mendapat silang merah saat mendarat  */
/* + pintu gerbang berayun kecil sekali. Sabuk konveyor ber titik di */
/* bawah chip (acuan anatomy).                                       */
/* ---------------------------------------------------------------- */
const Slide3: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[2];
  const roles: Role[] = new Array(17).fill("body");
  // Chip mendarat saat nama tahap diucapkan: Auth f732, validasi f750,
  // keamanan f783, testing f809, backup f832, legal f858.
  const chips = [
    { landF: 732, num: "01", label: "AUTH", red: true },
    { landF: 750, num: "02", label: "VALIDASI INPUT" },
    { landF: 783, num: "03", label: "KEAMANAN" },
    { landF: 809, num: "04", label: "TESTING" },
    { landF: 832, num: "05", label: "BACKUP" },
    { landF: 858, num: "06", label: "LEGAL", sub: "UU PDP" },
  ];
  // Kata kunci statis "12 TAHAP" pop saat "dua belas" diucapkan (f678).
  const keySt = popStyle(frame, 678, true);
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="TAHAP 1-6" />
      {/* Kata kunci statis (120px, bukan 150px: caption 5 baris butuh
          ruang; 150px membuat baris caption ke-5 menabrak chip di
          still v1). */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 200,
          textAlign: "center",
          fontFamily: DISPLAY,
          fontSize: 120,
          lineHeight: 1.05,
          letterSpacing: 2,
          color: RED,
          ...keySt,
        }}
      >
        {"12\u00A0TAHAP"}
        <span
          style={{
            display: "block",
            width: 340,
            height: 10,
            backgroundColor: RED,
            borderRadius: 5,
            margin: "6px auto 0",
            transform: `scaleX(${interpolate(frame - 686, [0, 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            }).toFixed(3)})`,
          }}
        />
      </div>
      {/* Caption rata atas (bukan tengah): isi 5 baris, kalau di tengah
          blok 489px meluber ke atas menabrak underline dan ke bawah
          menabrak chip (still v1 f850). */}
      <div
        style={{
          position: "absolute",
          top: 350,
          left: 64,
          right: 64,
          height: 490,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={2} roles={roles} onCream={false} frame={frame} />
      </div>
      {/* Grid chip gerbang 2 baris x 3 kolom */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 870,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 18,
        }}
      >
        {chips.map((c) => (
          <GateChip
            key={c.num}
            frame={frame}
            landF={c.landF}
            num={c.num}
            label={c.label}
            sub={c.sub}
            red={c.red}
          />
        ))}
      </div>
      {/* Sabuk konveyor: garis + titik bergerak di bawah chip. Masuk
          bersama chip pertama (f732), bukan sejak awal slide: di still
          v1 f650 sabuk melayang sendirian di ruang kosong. */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1120,
          height: 40,
          opacity: enter(local, 130, 12),
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 18,
            height: 4,
            backgroundColor: "#3A332C",
            borderRadius: 2,
          }}
        />
        <Dots frame={frame} x0={20} y0={20} x1={916} y1={20} n={5} color={WHITE} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1190,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: 3,
          color: GREY,
          ...enterStyle(local, 267, 12),
        }}
      >
        6 DARI 12 TAHAP DILEWATI
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 4: 12 tahap 7-12, latar hitam. Dipecah 4A/4B hard cut f1012  */
/* (pola EP 09 3A/3B, EP 10 2A/2B): "deployment" mulai pop di f1012.  */
/* Alasan pecah: caption penuh 6 baris + kata kunci 150px = 763px,   */
/* meluber ke atas menabrak header dan ke bawah menabrak chip (still */
/* v1 f950/f1050/f1150). 4A: kata 0-5 + chip 07-10 + count-up 2-8.    */
/* 4B: kata 6-14 (kata kunci "dilewati.") + chip 11-12 + count-up    */
/* 10-12 + label penutup. Pil count-up naik 2 tiap tahap disebut     */
/* (acuan dial anatomy), berhenti di 12 saat "dokumentasi."          */
/* ---------------------------------------------------------------- */
// Pil count-up tahap (dipakai 4A dan 4B): angka = 2 x tahap yang sudah
// disebut, berhenti di 12.
const CountPill: React.FC<{ frame: number; countVal: number }> = ({
  frame,
  countVal,
}) => {
  const st = enterPopStyle(frame - 902, 0, frame, 0, 12);
  return (
    <div
      style={{
        opacity: st.opacity,
        transform: st.transform,
        background: RED,
        borderRadius: 999,
        padding: "16px 36px",
        fontFamily: DISPLAY,
        fontSize: 46,
        letterSpacing: 1,
        color: WHITE,
        whiteSpace: "nowrap",
        boxShadow: "0 0 22px rgba(229,72,77,0.45)",
      }}
    >
      {countVal} DARI 12 TAHAP
    </div>
  );
};

// Tahap 7-12: frame mulai tiap tahap disebut.
const STAGE_STARTS = [902, 929, 957, 987, 1012, 1054];
const countFor = (frame: number): number =>
  Math.min(12, STAGE_STARTS.filter((s) => frame >= s).length * 2);

const Slide4A: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(6).fill("body");
  const chips = [
    { landF: 902, num: "07", label: "SCALING", red: true },
    { landF: 929, num: "08", label: "MONITORING" },
    { landF: 957, num: "09", label: "ERROR HANDLING" },
    { landF: 987, num: "10", label: "MAINTENANCE" },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="TAHAP 7-12" />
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
        <WordFlow slide={3} roles={roles} onCream={false} frame={frame} slice={[0, 6]} />
      </div>
      {/* Grid chip gerbang 2 baris (3 + 1) */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 700,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 18,
        }}
      >
        {chips.map((c) => (
          <GateChip
            key={c.num}
            frame={frame}
            landF={c.landF}
            num={c.num}
            label={c.label}
            red={c.red}
          />
        ))}
      </div>
      {/* Pil count-up: 2, 4, 6, 8 seiring tahap 7-10 disebut */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 990,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CountPill frame={frame} countVal={countFor(frame)} />
      </div>
    </AbsoluteFill>
  );
};

const Slide4B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1012;
  const roles: Role[] = [
    "body", "body", "body", "body", "body", "body", "body", "body", "key",
  ];
  const chips = [
    { landF: 1012, num: "11", label: "DEPLOYMENT AMAN", red: true },
    { landF: 1054, num: "12", label: "DOKUMENTASI" },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="TAHAP 7-12" />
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
        <WordFlow
          slide={3}
          roles={roles}
          onCream={false}
          frame={frame}
          slice={[6, 15]}
          breathe={[
            undefined, undefined, undefined, undefined, undefined, undefined,
            undefined, undefined, true,
          ]}
        />
      </div>
      {/* Chip gerbang 11-12, satu baris */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 720,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 18,
        }}
      >
        {chips.map((c) => (
          <GateChip
            key={c.num}
            frame={frame}
            landF={c.landF}
            num={c.num}
            label={c.label}
            red={c.red}
          />
        ))}
      </div>
      {/* Pil count-up: 10 lalu 12 saat "dokumentasi." diucapkan */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 900,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CountPill frame={frame} countVal={countFor(frame)} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1030,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: 3,
          color: GREY,
          ...enterStyle(local, 110, 12),
        }}
      >
        SEMUANYA DILEWATI
      </div>
    </AbsoluteFill>
  );
};

// Slide 4: 4A [891,1012), 4B [1012,1179). Hard cut di frame 1012:
// "deployment" mulai pop di f1012, jadi tidak ada jeda teks kosong.
const Slide4: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 1012 ? <Slide4A frame={frame} /> : <Slide4B frame={frame} />;

/* ---------------------------------------------------------------- */
/* Slide 5: bukti Lovable + Escape + kode RLS yang tidak pernah      */
/* ditulis, latar hitam. Dipecah 5A/5B hard cut f1424 (pola EP 09    */
/* 3A/3B, EP 10 2A/2B): "Escape" mulai pop di f1424.                 */
/* 5A: kata 0-10 + kartu Lovable (retak RLS + tetesan data keluar +  */
/* genangan) + placeholder kosong berlabel "KEBIJAKAN RLS: TIDAK     */
/* PERNAH DITULIS". 5B: kata 11-26 + kartu Lovable beku (ringkas) + */
/* kartu Escape.tech + strip kode yang mengetik kebijakan yang       */
/* seharusnya ditulis.                                               */
/* ---------------------------------------------------------------- */
const RLS_CODE =
  'create policy "users hanya\nbaca data sendiri" on users\nfor select using (auth.uid() = id);';

const Slide5A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[4];
  // Irisan [0,11]: kata 0-10 ("Buktinya," s.d. "mati."). "Escape"
  // (idx 11) milik 5B: irisan lama [0,12] membuat "Escape" tidak pernah
  // tampil (pop di f1424, padahal 5A berakhir f1423; still v1 f1600).
  const roles: Role[] = new Array(11).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="BUKTI" />
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 64,
          right: 64,
          height: 380,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={4} roles={roles} onCream={false} frame={frame} slice={[0, 11]} />
      </div>
      {/* Kartu bukti Lovable: retak RLS + tetesan data + genangan */}
      <EvidenceCard
        frame={frame}
        local={local}
        title="LOVABLE"
        line="170 dari 1.645 aplikasi kritis karena RLS mati"
        source="Sumber: Matt Palmer - CVE-2025-48757"
        crack
        drips
        style={{ position: "absolute", left: 140, top: 660, width: 800 }}
      />
      {/* Placeholder kosong: kebijakan RLS yang tidak pernah ditulis */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1150,
          border: "3px dashed #3A332C",
          borderRadius: 18,
          padding: "22px 28px",
          ...enterStyle(local, 180, 20),
        }}
      >
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 28,
            letterSpacing: 2,
            color: RED,
          }}
        >
          KEBIJAKAN RLS: TIDAK PERNAH DITULIS
        </div>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              height: 22,
              backgroundColor: "#2A2A2A",
              borderRadius: 6,
              marginTop: 16,
              width: `${88 - i * 18}%`,
              opacity: 0.7,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Slide5B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1424;
  // Irisan [11,27]: kata 11-26 ("Escape" s.d. "login.").
  const roles: Role[] = new Array(16).fill("body");
  // Kode diketik huruf demi huruf selama 5B (f1440-1642, 92 karakter,
  // ~2,2 frame/huruf), pola EP 10 S5.
  const typedCount = Math.max(
    0,
    Math.min(RLS_CODE.length, Math.floor((frame - 1440) / 2.2) + 1),
  );
  const typed = RLS_CODE.slice(0, typedCount);
  const cursorOn = Math.floor(frame / 12) % 2 === 0;
  const tokenGlow =
    frame >= 1440
      ? 0.5 + 0.5 * Math.sin(((frame - 1440) * 2 * Math.PI) / 45)
      : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="BUKTI" />
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 64,
          right: 64,
          height: 360,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={4} roles={roles} onCream={false} frame={frame} slice={[11, 27]} />
      </div>
      {/* Kartu Lovable beku (ringkas): kondisi akhir 5A. Turun ke 700:
          teks 5B 5 baris berakhir ~654, bar di 630 akan tertabrak. */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 700,
          width: 800,
          background: PAPER,
          border: "2px solid rgba(13,13,13,0.25)",
          borderRadius: 8,
          padding: "16px 30px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: DISPLAY,
            fontSize: 34,
            letterSpacing: 1,
            color: BLACK,
          }}
        >
          LOVABLE
        </span>
        <span
          style={{
            fontFamily: SANS,
            fontSize: 26,
            fontWeight: 700,
            color: BLACK,
            marginLeft: 16,
          }}
        >
          170 dari 1.645 aplikasi kritis karena RLS mati
        </span>
      </div>
      {/* Kartu bukti Escape.tech */}
      <EvidenceCard
        frame={frame}
        local={local}
        title="ESCAPE.TECH"
        line="2.000+ kerentanan berdampak tinggi di 5.600 aplikasi"
        source="400+ secret bocor - Okt 2025"
        style={{ position: "absolute", left: 140, top: 800, width: 800 }}
      />
      {/* Strip kode: kebijakan yang seharusnya ditulis */}
      <div
        style={{
          position: "absolute",
          top: 1100,
          left: 72,
          right: 72,
        }}
      >
        <div
          style={{
            ...enterStyle(local, 10, 20),
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: 2,
            color: RED,
            marginBottom: 14,
          }}
        >
          KEBIJAKAN YANG SEHARUSNYA DITULIS
        </div>
        <div style={{ ...enterStyle(local, 10, 20) }}>
          <MockWindow title="TERMINAL">
            <div
              style={{
                fontFamily: MONO,
                fontWeight: 700,
                fontSize: 28,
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
                  height: 32,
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
    </AbsoluteFill>
  );
};

// Slide 5: 5A [1179,1424), 5B [1424,1677). Hard cut di frame 1424:
// "Escape" mulai pop di f1424, jadi tidak ada jeda teks kosong.
const Slide5: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 1424 ? <Slide5A frame={frame} /> : <Slide5B frame={frame} />;

/* ---------------------------------------------------------------- */
/* Slide 6: penutup, latar krem. Tanda tanya raksasa berdenyut +     */
/* pertanyaan dibacakan (kata kunci "jadi?") + pil "Tulis di         */
/* komentar." + pil rekap 12 TAHAP DILEWATI + kotak PRODUK tebal     */
/* terkunci (gembok tidak pernah dibuka, acuan anatomy).             */
/* ---------------------------------------------------------------- */
const Slide6: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[5];
  const q = breathe(frame, 75);
  const qRoles: Role[] = [
    "body", "body", "body", "body", "body", "body", "body", "key",
    "body", "body", "body",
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
        {/* Denyut halus: kata kunci "jadi?" (idx 7) berdenyut pelan
            setelah pop settle, sama seperti S1. */}
        <WordFlow
          slide={5}
          roles={qRoles}
          onCream
          frame={frame}
          slice={[0, 11]}
          breathe={[
            undefined, undefined, undefined, undefined, undefined, undefined,
            undefined, true,
            undefined, undefined, undefined,
          ]}
        />
      </div>
      {/* Pil "Tulis di komentar." */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1120,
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
      {/* Pil rekap 12 tahap dilewati */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1230,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: RED,
            borderRadius: 999,
            padding: "16px 36px",
            fontFamily: DISPLAY,
            fontSize: 40,
            letterSpacing: 1,
            color: WHITE,
            ...enterPopStyle(local, 174, frame, 15, 12),
          }}
        >
          {"12\u00A0TAHAP\u00A0DILEWATI"}
        </div>
      </div>
      {/* Kotak PRODUK tebal terkunci: gembok tidak pernah dibuka */}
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
        <div
          style={{
            position: "relative",
            width: 460,
            height: 130,
            background: "linear-gradient(135deg, #FBF6EA 0%, #EFE6CE 60%, #E2D6B4 100%)",
            border: "5px solid #3A332C",
            borderRadius: 12,
            boxShadow: "8px 10px 0 rgba(13,13,13,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            ...enterPopStyle(local, 200, frame, 30, 12),
          }}
        >
          {/* Gembok */}
          <span style={{ position: "relative", width: 56, height: 64, flexShrink: 0 }}>
            <span
              style={{
                position: "absolute",
                left: 10,
                top: 0,
                width: 36,
                height: 30,
                border: "6px solid #3A332C",
                borderBottom: "none",
                borderRadius: "18px 18px 0 0",
                boxSizing: "border-box",
              }}
            />
            <span
              style={{
                position: "absolute",
                left: 0,
                top: 26,
                width: 56,
                height: 38,
                backgroundColor: RED,
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: WHITE,
                }}
              />
            </span>
          </span>
          <span
            style={{
              fontFamily: DISPLAY,
              fontSize: 44,
              letterSpacing: 2,
              color: BLACK,
            }}
          >
            PRODUK
          </span>
          <span
            style={{
              fontFamily: SANS,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 2,
              color: RED,
            }}
          >
            TERKUNCI
          </span>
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

export const Video44VibeCodingChecklist: React.FC = () => {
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
