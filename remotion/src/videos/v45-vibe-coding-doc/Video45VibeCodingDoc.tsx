// "DiBalikLayarVibeCodingDoc": format "Di Balik Layar" EP 10 (baru).
// Dokumenter vibe coding, PENGGANTI EP 10 lama v1 (3 repo GitHub).
// Naskah bill 15 baris, 7 scene, 553 kata lisan / 549 kata caption.
// 264,90 detik, 7947 frame @30fps. VO ElevenLabs Alvar, pace 132,5
// kata/mnt (dalam target 120-135), spread F0 1,70 st (dalam target < 2).
// Gaya KOMBINASI EP 07 v4 (mockup UI animasi + efek ketik + checklist
// + count-up + pecah slide hard cut), TANPA pil bernomor dan TANPA pil
// akhir (bill, 1 Des 20:30 WIB). Acuan: Video44VibeCodingChecklist EP 11
// (FORMAT.md it-ep11) + FORMAT.md it-ep10-doc. JANGAN salin mentah:
// video ini 4 menit, 7 scene, struktur slide beda.
// Palet hanya 4 warna: hitam pekat #0D0D0D, krem kertas #F2EAD8,
// putih/abu-abu, merah terang #E5484D. Dua latar sebagai tanda baca:
// krem = hook/penutup, hitam = narasi.
// Tipografi 3 tingkat: konteks kecil abu-abu Poppins, isi besar Anton
// 76px, kata kunci statis merah Anton 90-120px + underline coretan.
// Teks adalah visual utama: kata muncul satu per satu pop sinkron VO
// (timing kata HASIL WhisperX + forced alignment, captions45.ts).
// Satu efek teks: Scramble pada kata kunci "Vibe" (S1), pola EP 11.
// Glitch dan Wave DILARANG (bill menolak). Transisi antar baris HALUS
// 14 frame (pola TRANS EP 01-05). Pecah hard cut di dalam baris panjang
// (pola EP 07/09/11 2A/2B): tiap irisan kata tampil di slide sendiri
// supaya tidak ada satu slide statis yang terlalu lama. Tanpa gerakan
// kamera. Semua diagram dari div/SVG, tanpa prop GLB, tanpa karakter,
// tanpa watermark (watermark "newdev" tengah ditempel belakangan pakai
// ffmpeg). Zona aman bawah 400 px kosong (konten di atas y=1520).
// FAKTA yang dipakai (sudah terverifikasi, riset EP 10/11): istilah vibe
// coding dari Andrej Karpathy (X, 2 Feb 2025); Lovable CVE-2025-48757
// Matt Palmer, 170 dari 1.645 aplikasi kritis, RLS mati; Escape.tech
// Okt 2025, 5.600 aplikasi, 2.000+ kerentanan berdampak tinggi, 400+
// secret bocor; trio repo EP 10 lama bolt.diy ~20 ribu, Cline ~72 ribu,
// Dyad ~22 ribu star, sebagai contoh alat. Tidak ada angka/klaim lain.
// Acuan prop anatomy-meja-vibe-coding.md: corong prompt = corong S1,
// mockup aplikasi keuangan = jendela mockup S1/S3/S5, kartu retak +
// tetesan = kartu bukti Lovable S5, rel 4 chip bercentang = checklist
// 4 pemeriksaan L13 S6, dial 0-4 = pil count-up S6. Acuan hairline
// alur-ide-aplikasi: 5 blok menanjak (ide, prompt, kode, aplikasi,
// periksa) = alur S3 video ini.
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
import { CAPTIONS, type KaraokeWord } from "./captions45";

const FPS = 30;
const BLACK = "#0D0D0D";
const CREAM = "#F2EAD8";
const PAPER = "#FBF6EA";
const WHITE = "#FFFFFF";
const GREY = "#9A938A";
const GREY_DARK = "#6E675C";
const RED = "#E5484D";
const GREEN = "#3FA34D";
const DISPLAY = "'Anton', 'Arial Narrow', sans-serif";
const SANS = "'Poppins', Arial, Helvetica, sans-serif";
const MONO = "'JetBrains Mono', Menlo, Consolas, monospace";

// Batas baris (frame): penempatan VO 0,00 / 11,11 / 22,69 / 37,91 /
// 51,81 / 77,22 / 93,41 / 115,32 / 133,61 / 158,64 / 173,36 / 199,03 /
// 211,28 / 230,68 / 245,95 dtk. Durasi total 7947 frame (264,90 dtk).
const SLIDES = [0, 333, 681, 1137, 1554, 2317, 2802, 3460, 4008, 4759, 5201, 5971, 6338, 6920, 7379];
const slideIndex = (frame: number): number => {
  if (frame < 333) return 0;
  if (frame < 681) return 1;
  if (frame < 1137) return 2;
  if (frame < 1554) return 3;
  if (frame < 2317) return 4;
  if (frame < 2802) return 5;
  if (frame < 3460) return 6;
  if (frame < 4008) return 7;
  if (frame < 4759) return 8;
  if (frame < 5201) return 9;
  if (frame < 5971) return 10;
  if (frame < 6338) return 11;
  if (frame < 6920) return 12;
  if (frame < 7379) return 13;
  return 14;
};

// Napas 0..1 (0,5 di tengah), periode `period` frame, fase `phase` frame.
const breathe = (frame: number, period: number, phase = 0): number =>
  0.5 + 0.5 * Math.sin((2 * Math.PI * (frame + phase)) / period);

// Melayang pelan plus/minus `amp` px, periode 105 frame (3,5 dtk), fase
// `phase` frame (beda tiap elemen, arahan kepadatan animasi EP 09).
const floatY = (frame: number, phase = 0, amp = 4, period = 105): number =>
  amp * Math.sin((2 * Math.PI * (frame + phase)) / period);

// Pop dengan spring (kata): scale 0.6 ke 1 dengan overshoot kecil.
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

// Satu kata kinetik: pop saat waktunya tiba, lalu diam.
type Role = "body" | "ctx" | "key";

// Efek animasi teks: Scramble/decode 8 frame, huruf acak lalu settle
// kiri ke kanan. Dipakai hanya pada kata kunci "Vibe" (S1).
// Glitch dan Wave DILARANG (bill menolak 1 Des 2026).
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
// satu baris. Video ini memakai kata kunci STATIS (komponen Keyword),
// bukan role "key" di aliran kata, supaya caption irisan panjang tidak
// meluber (pelajaran EP 11 S3/S4).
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

// Corong prompt kecil (acuan anatomy): corong menirus + 3 chip kata
// prompt yang jatuh satu per satu ke dalam corong, lalu diam di dasar.
// `starts` = frame absolut tiap chip mulai jatuh; `frozen` = semua chip
// sudah ditelan (kondisi akhir, dipakai slide lanjutan).
const Funnel: React.FC<{ frame: number; frozen: boolean; starts: [number, number, number] }> = ({
  frame,
  frozen,
  starts,
}) => {
  const chips = ["BUATKAN", "TAMBAH", "PERBAIKI"];
  return (
    <div style={{ position: "relative", width: 260, height: 340 }}>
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
// "vibe coding". Isi terverifikasi (riset EP 11).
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
      Menerima semua saran dari AI tanpa membaca kodenya.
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
        {"ISTILAH\u00A0BARU"}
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

// Kata kunci STATIS (bukan role "key" di aliran kata): pop sekali saat
// diucapkan, lalu menetap, dengan underline coretan merah. Dipakai
// supaya caption irisan panjang tidak meluber menabrak visual
// (pelajaran EP 11 S3/S4). `lines` = baris teks, `size` = ukuran Anton.
const Keyword: React.FC<{
  frame: number;
  startF: number;
  lines: string[];
  size?: number;
  top?: number;
  fx?: Fx;
}> = ({ frame, startF, lines, size = 110, top = 200, fx }) => {
  const st = popStyle(frame, startF, true, true);
  const u = interpolate(frame - startF - 8, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        textAlign: "center",
        fontFamily: DISPLAY,
        fontSize: size,
        lineHeight: 1.05,
        letterSpacing: 2,
        color: RED,
        ...st,
      }}
    >
      {lines.map((ln, i) => (
        <div key={i}>
          {fx === "scramble" && i === 0 && frame - startF >= 0 && frame - startF < 8
            ? scrambleText(ln, frame - startF, startF)
            : ln}
        </div>
      ))}
      <span
        style={{
          display: "block",
          width: 340,
          height: 10,
          backgroundColor: RED,
          borderRadius: 5,
          margin: "6px auto 0",
          transform: `scaleX(${u.toFixed(3)})`,
        }}
      />
    </div>
  );
};

// Pil teks biasa (bukan pil bernomor, bukan pil penutup): outline putih
// atau merah, satu baris, pop saat diucapkan.
const Pill: React.FC<{
  frame: number;
  local: number;
  delay: number;
  children: React.ReactNode;
  red?: boolean;
  filled?: boolean;
  size?: number;
  style?: React.CSSProperties;
}> = ({ frame, local, delay, children, red, filled, size = 36, style }) => (
  <div
    style={{
      border: `2px solid ${red ? RED : WHITE}`,
      background: filled ? RED : "transparent",
      borderRadius: 999,
      padding: "16px 30px",
      fontFamily: DISPLAY,
      fontSize: size,
      letterSpacing: 1,
      color: filled ? WHITE : red ? RED : WHITE,
      whiteSpace: "nowrap",
      ...enterPopStyle(local, delay, frame, 0, 12),
      ...style,
    }}
  >
    {children}
  </div>
);

// Chip isi: kotak gelap dengan nomor + label + centang hijau atau silang
// merah. Dipakai untuk tahap alur, contoh, peran, dan pemeriksaan.
// Nomor di sini adalah isi naskah (Pertama/Kedua/Ketiga/Keempat,
// 4 pemeriksaan L13), bukan pil bernomor gaya lama.
const ItemChip: React.FC<{
  frame: number;
  landF: number;
  num: string;
  label: string;
  mark?: "check" | "cross" | "none";
  red?: boolean;
  wide?: boolean;
}> = ({ frame, landF, num, label, mark = "none", red, wide }) => {
  const st = enterPopStyle(frame - landF, 0, frame, landF % 60, 14);
  const mE = enter(frame - landF, 8, 8);
  return (
    <div
      style={{
        position: "relative",
        width: wide ? 440 : 296,
        minHeight: 104,
        backgroundColor: "#1E1A16",
        border: `2px solid ${red ? RED : "#3A332C"}`,
        borderRadius: 16,
        padding: "12px 18px",
        boxSizing: "border-box",
        opacity: st.opacity,
        transform: st.transform,
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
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
          }}
        >
          {label}
        </span>
      </div>
      {mark !== "none" && (
        <div
          style={{
            marginTop: 8,
            fontFamily: SANS,
            fontSize: 44,
            fontWeight: 800,
            lineHeight: 1,
            color: mark === "check" ? GREEN : RED,
            opacity: mE,
          }}
        >
          {mark === "check" ? "\u2713" : "\u2715"}
        </div>
      )}
    </div>
  );
};

// Pil count-up: angka berubah mengikuti apa yang sudah disebut.
const CountPill: React.FC<{
  frame: number;
  startF: number;
  text: string;
}> = ({ frame, startF, text }) => {
  const st = enterPopStyle(frame - startF, 0, frame, 0, 12);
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
      {text}
    </div>
  );
};

/* ---------------------------------------------------------------- */
/* S1 HOOK (krem L1, hitam L2-L3). 1A: dulu, 4 hal harus dipelajari */
/* sendiri. 1B: satu kalimat prompt diketik ke AI + corong. 1C: AI  */
/* membangun aplikasi, lalu kata kunci VIBE CODING + pertanyaan.    */
/* ---------------------------------------------------------------- */
const Line1: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(20).fill("body");
  const rows: [string, number][] = [
    ["BAHASA PEMROGRAMAN", 139],
    ["DATABASE", 194],
    ["TAMPILAN", 231],
    ["ERROR", 302],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} context="HOOK" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={0} roles={roles} onCream frame={frame} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 970,
        }}
      >
        <MockWindow title="DULU">
          {rows.map(([name, f], i) => (
            <div
              key={name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: MONO,
                fontSize: 26,
                fontWeight: 500,
                color: WHITE,
                padding: "10px 0",
                borderBottom: "1px solid #2E2E2E",
                ...enterStyle(frame, f, 8),
              }}
            >
              <span>{name}</span>
              <span style={{ color: RED, fontWeight: 700 }}>
                {i === 3 ? "PERBAIKI SENDIRI" : "PELAJARI SENDIRI"}
              </span>
            </div>
          ))}
        </MockWindow>
      </div>
    </AbsoluteFill>
  );
};

const Line2A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[1];
  const roles: Role[] = new Array(11).fill("body");
  const quote = CAPTIONS[1].slice(11, 25);
  const shown = quote.filter((w) => frame >= Math.round(w.start * FPS));
  const typed = shown.map((w) => w.t.trim()).join(" ");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="HOOK" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={1} roles={roles} onCream={false} frame={frame} slice={[0, 11]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 840,
          display: "flex",
          alignItems: "flex-start",
          gap: 24,
        }}
      >
        <MockWindow title="PROMPT" style={{ flex: 1.7 }}>
          <div
            style={{
              fontFamily: MONO,
              fontWeight: 500,
              fontSize: 30,
              lineHeight: 1.5,
              color: WHITE,
              minHeight: 180,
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
                opacity: Math.floor(frame / 12) % 2 === 0 ? 1 : 0,
              }}
            />
          </div>
        </MockWindow>
        <div style={{ ...enterFloatStyle(local, 30, frame, 40, 16), flexShrink: 0 }}>
          <Funnel frame={frame} frozen={false} starts={[488, 520, 552]} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Line 2: 2A [333,488), 2B [488,681). Hard cut di frame 488: "Buatkan"
// mulai pop di f488, jadi tidak ada jeda teks kosong.
const Line2B: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(14).fill("body");
  const quote = CAPTIONS[1].slice(11, 25);
  const shown = quote.filter((w) => frame >= Math.round(w.start * FPS));
  const typed = shown.map((w) => w.t.trim()).join(" ");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="HOOK" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={1} roles={roles} onCream={false} frame={frame} slice={[11, 25]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 840,
          display: "flex",
          alignItems: "flex-start",
          gap: 24,
        }}
      >
        <MockWindow title="PROMPT" style={{ flex: 1.7 }}>
          <div
            style={{
              fontFamily: MONO,
              fontWeight: 500,
              fontSize: 30,
              lineHeight: 1.5,
              color: WHITE,
              minHeight: 180,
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
                opacity: Math.floor(frame / 12) % 2 === 0 ? 1 : 0,
              }}
            />
          </div>
        </MockWindow>
        <div style={{ flexShrink: 0 }}>
          <Funnel frame={frame} frozen={false} starts={[488, 520, 552]} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Line2: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 488 ? <Line2A frame={frame} /> : <Line2B frame={frame} />;

const Line3A: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(14).fill("body");
  const bars = [90, 140, 190];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="HOOK" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={2} roles={roles} onCream={false} frame={frame} slice={[0, 14]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 840,
        }}
      >
        <MockWindow title="APLIKASI KEUANGAN">
          <div style={{ display: "flex", gap: 24, alignItems: "flex-end" }}>
            <div style={{ flex: 1 }}>
              {[
                ["Dashboard", 30],
                ["Saldo", 70],
                ["Pengeluaran", 110],
              ].map(([name, d]) => (
                <div
                  key={name as string}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: MONO,
                    fontSize: 24,
                    fontWeight: 500,
                    color: WHITE,
                    padding: "9px 0",
                    borderBottom: "1px solid #2E2E2E",
                    ...enterStyle(frame, d as number, 8),
                  }}
                >
                  <span>{name}</span>
                  <span style={{ color: GREEN, fontWeight: 700 }}>AKTIF</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-end", height: 210 }}>
              {bars.map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 44,
                    height: h,
                    backgroundColor: i === 2 ? RED : WHITE,
                    borderRadius: "6px 6px 0 0",
                    ...enterStyle(frame, 150 + i * 30, 10),
                  }}
                />
              ))}
            </div>
          </div>
        </MockWindow>
      </div>
    </AbsoluteFill>
  );
};

const Line3B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 864;
  const roles: Role[] = new Array(19).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="HOOK" />
      <Keyword frame={frame} startF={932} lines={["VIBE CODING"]} size={120} top={195} fx="scramble" />
      <div
        style={{
          position: "absolute",
          top: 400,
          left: 64,
          right: 64,
          height: 440,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={2} roles={roles} onCream={false} frame={frame} slice={[14, 33]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1020,
        }}
      >
        <MockWindow title="APLIKASI KEUANGAN">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: MONO,
              fontSize: 24,
              fontWeight: 500,
              color: WHITE,
              padding: "9px 0",
              borderBottom: "1px solid #2E2E2E",
            }}
          >
            <span>Dashboard</span>
            <span style={{ color: GREEN, fontWeight: 700 }}>AKTIF</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: MONO,
              fontSize: 24,
              fontWeight: 500,
              color: WHITE,
              padding: "9px 0",
            }}
          >
            <span>Laporan pengeluaran</span>
            <span style={{ color: GREEN, fontWeight: 700 }}>AKTIF</span>
          </div>
        </MockWindow>
      </div>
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
        <Pill frame={frame} local={local} delay={121} size={30}>
          {"SIAPA\u00A0PUN\u00A0BISA\u00A0JADI\u00A0PROGRAMMER?"}
        </Pill>
      </div>
    </AbsoluteFill>
  );
};

// Line 3: 3A [681,864), 3B [864,1137). Hard cut di frame 864:
// "Fenomena" mulai pop di f864, jadi tidak ada jeda teks kosong.
const Line3: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 864 ? <Line3A frame={frame} /> : <Line3B frame={frame} />;

/* ---------------------------------------------------------------- */
/* S2 APA ITU VIBE CODING? 4A: Karpathy + kartu post X + corong.    */
/* 4B: kata kunci BAHASA SEHARI-HARI + gelembung chat. 5A: putaran   */
/* jelaskan-kode-coba-ubah. 5B: dua contoh perubahan. 5C: contoh     */
/* ketiga + corong beku + pil penegas.                              */
/* ---------------------------------------------------------------- */
const Line4A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[3];
  const roles: Role[] = new Array(10).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="KARPATHY" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={3} roles={roles} onCream={false} frame={frame} slice={[0, 10]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 840,
          display: "flex",
          alignItems: "flex-start",
          gap: 24,
        }}
      >
        <XCard frame={frame} local={local} />
        <div style={{ ...enterFloatStyle(local, 30, frame, 40, 16), flexShrink: 0 }}>
          <Funnel frame={frame} frozen={false} starts={[1208, 1240, 1272]} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Line4B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1316;
  const roles: Role[] = new Array(15).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="KARPATHY" />
      <Keyword frame={frame} startF={1316} lines={["BAHASA", "SEHARI-HARI"]} size={100} top={195} />
      <div
        style={{
          position: "absolute",
          top: 470,
          left: 64,
          right: 64,
          height: 360,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={3} roles={roles} onCream={false} frame={frame} slice={[10, 25]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 990,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <div
          style={{
            alignSelf: "flex-end",
            backgroundColor: PAPER,
            borderRadius: "24px 24px 6px 24px",
            padding: "20px 28px",
            fontFamily: SANS,
            fontSize: 30,
            fontWeight: 700,
            color: BLACK,
            maxWidth: 760,
            ...enterPopStyle(local, 10, frame, 0, 12),
          }}
        >
          Buatkan aplikasi keuangan.
        </div>
        <div
          style={{
            alignSelf: "flex-start",
            backgroundColor: "#1E1A16",
            border: "3px solid #3A332C",
            borderRadius: "24px 24px 24px 6px",
            padding: "20px 28px",
            fontFamily: SANS,
            fontSize: 30,
            fontWeight: 700,
            color: WHITE,
            maxWidth: 760,
            ...enterPopStyle(local, 60, frame, 20, 12),
          }}
        >
          Siap, saya buatkan.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Line 4: 4A [1137,1316), 4B [1316,1554). Hard cut di frame 1316:
// "Sederhananya," mulai pop di f1316.
const Line4: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 1316 ? <Line4A frame={frame} /> : <Line4B frame={frame} />;

const Line5A: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(20).fill("body");
  const nodes: [string, number][] = [
    ["JELASKAN", 1564],
    ["AI BUAT KODE", 1637],
    ["COBA", 1694],
    ["UBAH", 1729],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="CARA KERJA" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={4} roles={roles} onCream={false} frame={frame} slice={[0, 20]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 900,
          display: "flex",
          gap: 16,
        }}
      >
        {nodes.map(([label, f], i) => {
          const on = frame >= f;
          return (
            <div
              key={label}
              style={{
                flex: 1,
                backgroundColor: "#1E1A16",
                border: `3px solid ${on ? RED : "#3A332C"}`,
                borderRadius: 16,
                padding: "22px 10px",
                textAlign: "center",
                fontFamily: DISPLAY,
                fontSize: 30,
                letterSpacing: 1,
                color: on ? WHITE : GREY,
                ...enterPopStyle(frame - 1554, i * 20, frame, i * 15, 14),
              }}
            >
              {label}
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1080,
          height: 40,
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
          top: 1160,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: 3,
          color: GREY,
          ...enterStyle(frame - 1554, 220, 12),
        }}
      >
        PUTARAN YANG TERUS BERULANG
      </div>
    </AbsoluteFill>
  );
};

const Line5B: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(23).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="CARA KERJA" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={4} roles={roles} onCream={false} frame={frame} slice={[20, 43]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 970,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <ItemChip frame={frame} landF={2034} num="01" label="UBAH WARNA TOMBOL" mark="check" wide />
        <ItemChip frame={frame} landF={2075} num="02" label="TAMBAH HALAMAN LOGIN" mark="check" wide />
      </div>
    </AbsoluteFill>
  );
};

const Line5C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 2120;
  const roles: Role[] = new Array(12).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="CARA KERJA" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={4} roles={roles} onCream={false} frame={frame} slice={[43, 55]} />
      </div>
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
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24, paddingTop: 40 }}>
          <ItemChip frame={frame} landF={2129} num="03" label="BUAT FITUR PENCARIAN" mark="check" wide />
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Pill frame={frame} local={local} delay={154} size={32}>
              {"SESUAI\u00A0KEINGINAN"}
            </Pill>
          </div>
        </div>
        <div style={{ flexShrink: 0 }}>
          <Funnel frame={frame} frozen starts={[0, 0, 0]} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Line 5: 5A [1554,1822), 5B [1822,2120), 5C [2120,2317). Hard cut di
// f1822 ("Jadi,") dan f2120 ("atau").
const Line5: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 1822) return <Line5A frame={frame} />;
  if (frame < 2120) return <Line5B frame={frame} />;
  return <Line5C frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* S3 BAGAIMANA CARA KERJANYA? 6A: dua tahap pertama + hitung 1-2.   */
/* 6B: dua tahap berikut + kata kunci IDE JADI APLIKASI + hitung 3-4.*/
/* 7A: perbaikan tampilan dan error. 7B: putaran berulang. 7C: tiga   */
/* prototype + kata kunci PROTOTYPE.                                 */
/* ---------------------------------------------------------------- */
const Line6A: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(16).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="CARA KERJA" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={5} roles={roles} onCream={false} frame={frame} slice={[0, 16]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 880,
          display: "flex",
          justifyContent: "center",
          gap: 18,
        }}
      >
        <ItemChip frame={frame} landF={2396} num="1" label="IDE" mark="none" />
        <ItemChip frame={frame} landF={2463} num="2" label="JELASKAN KE AI" mark="none" wide />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1080,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CountPill frame={frame} startF={2396} text={frame >= 2463 ? "2 DARI 4" : "1 DARI 4"} />
      </div>
    </AbsoluteFill>
  );
};

const Line6B: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(15).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="CARA KERJA" />
      <Keyword frame={frame} startF={2560} lines={["IDE JADI", "APLIKASI"]} size={100} top={195} />
      <div
        style={{
          position: "absolute",
          top: 470,
          left: 64,
          right: 64,
          height: 360,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={5} roles={roles} onCream={false} frame={frame} slice={[16, 31]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 990,
          display: "flex",
          justifyContent: "center",
          gap: 18,
        }}
      >
        <ItemChip frame={frame} landF={2560} num="3" label="AI MEMBANGUN" mark="none" />
        <ItemChip frame={frame} landF={2679} num="4" label="JALANKAN APLIKASI" mark="none" wide />
      </div>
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
        <CountPill frame={frame} startF={2560} text={frame >= 2679 ? "4 DARI 4" : "3 DARI 4"} />
      </div>
    </AbsoluteFill>
  );
};

// Line 6: 6A [2317,2560), 6B [2560,2802). Hard cut di frame 2560:
// "Ketiga," mulai pop di f2560.
const Line6: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 2560 ? <Line6A frame={frame} /> : <Line6B frame={frame} />;

const Line7A: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(20).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="CARA KERJA" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={6} roles={roles} onCream={false} frame={frame} slice={[0, 20]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 860,
        }}
      >
        <MockWindow title="PERBAIKAN">
          <div
            style={{
              fontFamily: MONO,
              fontSize: 26,
              fontWeight: 500,
              color: WHITE,
              padding: "9px 0",
              borderBottom: "1px solid #2E2E2E",
              ...enterStyle(frame, 30, 8),
            }}
          >
            TAMPILAN KURANG MENARIK <span style={{ color: RED }}>{"->"}</span> INSTRUKSI BARU
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 26,
              fontWeight: 500,
              color: WHITE,
              padding: "9px 0",
              ...enterStyle(frame, 111, 8),
            }}
          >
            ERROR <span style={{ color: RED }}>{"->"}</span> KIRIM KE AI
          </div>
        </MockWindow>
      </div>
    </AbsoluteFill>
  );
};

const Line7B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 3074;
  const roles: Role[] = new Array(11).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="CARA KERJA" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={6} roles={roles} onCream={false} frame={frame} slice={[20, 31]} />
      </div>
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
        <Pill frame={frame} local={local} delay={10} size={40}>
          {"PROSES\u00A0BERULANG"}
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1060,
          height: 40,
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
          top: 1140,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: 3,
          color: GREY,
          ...enterStyle(local, 60, 12),
        }}
      >
        SAMPAI SESUAI KEINGINAN
      </div>
    </AbsoluteFill>
  );
};

const Line7C: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(18).fill("body");
  const cards: [string, number][] = [
    ["WEBSITE", 3280],
    ["APLIKASI SEDERHANA", 3348],
    ["DASHBOARD", 3348],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="CARA KERJA" />
      <Keyword frame={frame} startF={3266} lines={["PROTOTYPE"]} size={110} top={195} />
      <div
        style={{
          position: "absolute",
          top: 400,
          left: 64,
          right: 64,
          height: 440,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={6} roles={roles} onCream={false} frame={frame} slice={[31, 49]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1020,
          display: "flex",
          gap: 16,
        }}
      >
        {cards.map(([label, f], i) => (
          <div
            key={label}
            style={{
              flex: 1,
              backgroundColor: "#1E1A16",
              border: "3px solid #3A332C",
              borderRadius: 16,
              padding: "40px 10px",
              textAlign: "center",
              fontFamily: DISPLAY,
              fontSize: 30,
              letterSpacing: 1,
              color: WHITE,
              ...enterPopStyle(frame - 3206, 20 + i * 20, frame, i * 15, 14),
              opacity: frame >= f ? enterPopStyle(frame - 3206, 20 + i * 20, frame, i * 15, 14).opacity : 0,
            }}
          >
            {label}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Line 7: 7A [2802,3074), 7B [3074,3206), 7C [3206,3460). Hard cut di
// f3074 ("Proses") dan f3206 ("Menariknya,").
const Line7: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 3074) return <Line7A frame={frame} />;
  if (frame < 3206) return <Line7B frame={frame} />;
  return <Line7C frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* S4 APAKAH PROGRAMMER MASIH DIBUTUHKAN? 8A: perdebatan, peluang.   */
/* 8B: tanpa pengalaman, tapi belum tentu berkualitas. 9A: tiga cacat */
/* kode AI. 9B: dua peran programmer. 9C: kata kunci MASIH PENTING.  */
/* ---------------------------------------------------------------- */
const Line8A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[7];
  const roles: Role[] = new Array(16).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="PERDEBATAN" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={7} roles={roles} onCream={false} frame={frame} slice={[0, 16]} />
      </div>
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
        <Pill frame={frame} local={local} delay={155} size={40}>
          {"KESEMPATAN\u00A0UNTUK\u00A0SIAPA\u00A0PUN"}
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1080,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: 3,
          color: GREY,
          ...enterStyle(local, 200, 12),
        }}
      >
        MEMBUAT SOFTWARE TANPA PENGALAMAN?
      </div>
    </AbsoluteFill>
  );
};

const Line8B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 3663;
  const roles: Role[] = new Array(24).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="PERDEBATAN" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={7} roles={roles} onCream={false} frame={frame} slice={[16, 40]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1070,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={55} size={36}>
          {"TANPA\u00A0PENGALAMAN\u00A0PROGRAMMING"}
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1190,
        }}
      >
        <MockWindow title="APLIKASIKU">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: MONO,
              fontSize: 24,
              fontWeight: 500,
              color: WHITE,
              padding: "9px 0",
            }}
          >
            <span>Aplikasi</span>
            <span style={{ color: GREEN, fontWeight: 700 }}>BERJALAN</span>
          </div>
        </MockWindow>
      </div>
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
        <Pill frame={frame} local={local} delay={301} size={36} red>
          {"BELUM\u00A0TENTU\u00A0BERKUALITAS"}
        </Pill>
      </div>
    </AbsoluteFill>
  );
};

// Line 8: 8A [3460,3663), 8B [3663,4008). Hard cut di frame 3663:
// "untuk" mulai pop di f3663.
const Line8: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 3663 ? <Line8A frame={frame} /> : <Line8B frame={frame} />;

const Line9A: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(19).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="PERAN PROGRAMMER" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={8} roles={roles} onCream={false} frame={frame} slice={[0, 19]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 860,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <ItemChip frame={frame} landF={4163} num="01" label="KESALAHAN LOGIKA" mark="cross" wide />
        <ItemChip frame={frame} landF={4201} num="02" label="STRUKTUR BURUK" mark="cross" wide />
        <ItemChip frame={frame} landF={4248} num="03" label="CELAH KEAMANAN" mark="cross" red wide />
      </div>
    </AbsoluteFill>
  );
};

const Line9B: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(17).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="PERAN PROGRAMMER" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={8} roles={roles} onCream={false} frame={frame} slice={[19, 36]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 880,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <ItemChip frame={frame} landF={4459} num="01" label="PAHAM SISTEM" mark="check" wide />
        <ItemChip frame={frame} landF={4504} num="02" label="KELOLA DATA" mark="check" wide />
      </div>
    </AbsoluteFill>
  );
};

const Line9C: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(15).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="PERAN PROGRAMMER" />
      <Keyword frame={frame} startF={4708} lines={["MASIH PENTING"]} size={110} top={195} />
      <div
        style={{
          position: "absolute",
          top: 400,
          left: 64,
          right: 64,
          height: 440,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={8} roles={roles} onCream={false} frame={frame} slice={[36, 51]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 920,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <ItemChip frame={frame} landF={4459} num="01" label="PAHAM SISTEM" mark="check" wide />
        <ItemChip frame={frame} landF={4504} num="02" label="KELOLA DATA" mark="check" wide />
        <ItemChip frame={frame} landF={4595} num="03" label="JAMIN AMAN" mark="check" wide />
      </div>
    </AbsoluteFill>
  );
};

// Line 9: 9A [4008,4289), 9B [4289,4511), 9C [4511,4759). Hard cut di
// f4289 ("Seorang") dan f4511 ("dikelola,").
const Line9: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 4289) return <Line9A frame={frame} />;
  if (frame < 4511) return <Line9B frame={frame} />;
  return <Line9C frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* S5 SISI GELAP VIBE CODING. L10: aplikasi keuangan tampak bagus,  */
/* lalu retak dan kata kunci CELAH KEAMANAN. L11: tidak terlihat     */
/* dari luar, bukti Lovable + Escape, lalu peringatan.               */
/* ---------------------------------------------------------------- */
const Line10A: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(15).fill("body");
  const rows: [string, number][] = [
    ["TAMPILAN BAGUS", 4877],
    ["LOGIN BERFUNGSI", 4925],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="SISI GELAP" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={9} roles={roles} onCream={false} frame={frame} slice={[0, 15]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 840,
        }}
      >
        <MockWindow title="APLIKASI KEUANGAN">
          {rows.map(([name, f]) => (
            <div
              key={name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: MONO,
                fontSize: 26,
                fontWeight: 500,
                color: WHITE,
                padding: "10px 0",
                borderBottom: "1px solid #2E2E2E",
                ...enterStyle(frame, f, 8),
              }}
            >
              <span>{name}</span>
              <span style={{ color: GREEN, fontWeight: 700 }}>{"\u2713"}</span>
            </div>
          ))}
        </MockWindow>
      </div>
    </AbsoluteFill>
  );
};

// Line 10: 10A [4759,4992), 10B [4992,5201). Hard cut di frame 4992:
// "berhasil" mulai pop di f4992, jadi tidak ada jeda teks kosong.
const Line10B: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(14).fill("body");
  const rows: [string, number][] = [
    ["TAMPILAN BAGUS", 4877],
    ["LOGIN BERFUNGSI", 4925],
    ["DATA TERSIMPAN", 5007],
  ];
  const crackE = enter(frame - 5075, 0, 10);
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="SISI GELAP" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={9} roles={roles} onCream={false} frame={frame} slice={[15, 29]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 840,
        }}
      >
        <MockWindow title="APLIKASI KEUANGAN">
          {rows.map(([name, f]) => (
            <div
              key={name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: MONO,
                fontSize: 26,
                fontWeight: 500,
                color: WHITE,
                padding: "10px 0",
                borderBottom: "1px solid #2E2E2E",
                ...enterStyle(frame, f, 8),
              }}
            >
              <span>{name}</span>
              <span style={{ color: GREEN, fontWeight: 700 }}>{"\u2713"}</span>
            </div>
          ))}
        </MockWindow>
        <svg
          width={60}
          height={180}
          viewBox="0 0 60 180"
          style={{
            position: "absolute",
            right: 10,
            top: 60,
            opacity: crackE,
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
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1250,
          textAlign: "center",
          fontFamily: DISPLAY,
          fontSize: 90,
          lineHeight: 1.05,
          letterSpacing: 2,
          color: RED,
          ...popStyle(frame, 5075, true, true),
        }}
      >
        CELAH KEAMANAN
      </div>
    </AbsoluteFill>
  );
};

const Line10: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 4992 ? <Line10A frame={frame} /> : <Line10B frame={frame} />;

const Line11A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[10];
  const roles: Role[] = new Array(21).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="BUKTI" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={10} roles={roles} onCream={false} frame={frame} slice={[0, 21]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 900,
        }}
      >
        <MockWindow title="APLIKASI KEUANGAN">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: MONO,
              fontSize: 24,
              fontWeight: 500,
              color: WHITE,
              padding: "9px 0",
              borderBottom: "1px solid #2E2E2E",
            }}
          >
            <span>Tampilan</span>
            <span style={{ color: GREEN, fontWeight: 700 }}>BAGUS</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: MONO,
              fontSize: 24,
              fontWeight: 500,
              color: WHITE,
              padding: "9px 0",
            }}
          >
            <span>Keamanan</span>
            <span style={{ color: RED, fontWeight: 700 }}>TIDAK TERLIHAT</span>
          </div>
        </MockWindow>
      </div>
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
        <Pill frame={frame} local={local} delay={10} size={32}>
          {"TIDAK\u00A0TERLIHAT\u00A0DARI\u00A0LUAR"}
        </Pill>
      </div>
    </AbsoluteFill>
  );
};

const Line11B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 5470;
  const roles: Role[] = new Array(17).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="BUKTI" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={10} roles={roles} onCream={false} frame={frame} slice={[21, 38]} />
      </div>
      <EvidenceCard
        frame={frame}
        local={local}
        title="LOVABLE"
        line="170 dari 1.645 aplikasi kritis karena RLS mati"
        source="Sumber: Matt Palmer - CVE-2025-48757"
        crack
        style={{ position: "absolute", left: 140, top: 880, width: 800 }}
      />
      <EvidenceCard
        frame={frame}
        local={local}
        title="ESCAPE.TECH"
        line="2.000+ kerentanan berdampak tinggi di 5.600 aplikasi"
        source="400+ secret bocor - Okt 2025"
        style={{ position: "absolute", left: 140, top: 1130, width: 800 }}
      />
    </AbsoluteFill>
  );
};

const Line11C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 5698;
  const roles: Role[] = new Array(19).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="BUKTI" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={10} roles={roles} onCream={false} frame={frame} slice={[38, 57]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 880,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={10} size={36} red>
          {"TANPA\u00A0PEMERIKSAAN"}
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1020,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={149} size={36}>
          {"BUKAN\u00A0KEPUTUSAN\u00A0BIJAK"}
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1200,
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
              fontSize: 40,
              letterSpacing: 2,
              color: BLACK,
            }}
          >
            DATA PENTING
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

// Line 11: 11A [5201,5470), 11B [5470,5698), 11C [5698,5971). Hard cut
// di f5470 ("Bahkan,") dan f5698 ("Jadi,").
const Line11: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 5470) return <Line11A frame={frame} />;
  if (frame < 5698) return <Line11B frame={frame} />;
  return <Line11C frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* S6 JADI, HARUS BAGAIMANA? L12: tidak perlu dihindari, tiga        */
/* kegunaan. L13: asisten bukan pengganti + 4 pemeriksaan + hitung.  */
/* ---------------------------------------------------------------- */
const Line12A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[11];
  const roles: Role[] = new Array(13).fill("body");
  const q = breathe(frame, 75);
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="JADI BAGAIMANA" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={11} roles={roles} onCream={false} frame={frame} slice={[0, 13]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 820,
          textAlign: "center",
          fontFamily: DISPLAY,
          fontSize: 300,
          lineHeight: 1,
          color: RED,
          opacity: 0.12 + 0.04 * q,
        }}
      >
        ?
      </div>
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
        <Pill frame={frame} local={local} delay={67} size={44} filled>
          {"TENTU\u00A0TIDAK"}
        </Pill>
      </div>
    </AbsoluteFill>
  );
};

// Line 12: 12A [5971,6124), 12B [6124,6338). Hard cut di frame 6124:
// "sangat" mulai pop di f6124, jadi tidak ada jeda teks kosong.
const Line12B: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(14).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="JADI BAGAIMANA" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={11} roles={roles} onCream={false} frame={frame} slice={[13, 27]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1040,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <ItemChip frame={frame} landF={6212} num="01" label="PROTOTYPE" mark="check" wide />
        <ItemChip frame={frame} landF={6235} num="02" label="UJI IDE" mark="check" wide />
        <ItemChip frame={frame} landF={6269} num="03" label="KURANGI PEKERJAAN BERULANG" mark="check" wide />
      </div>
    </AbsoluteFill>
  );
};

const Line12: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 6124 ? <Line12A frame={frame} /> : <Line12B frame={frame} />;

const Line13A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[12];
  const roles: Role[] = new Array(9).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="JADI BAGAIMANA" />
      <Keyword frame={frame} startF={6402} lines={["ASISTEN", "BUKAN PENGGANTI"]} size={90} top={195} />
      <div
        style={{
          position: "absolute",
          top: 470,
          left: 64,
          right: 64,
          height: 360,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={12} roles={roles} onCream={false} frame={frame} slice={[0, 9]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 900,
          display: "flex",
          gap: 18,
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: "#1E1A16",
            border: `3px solid ${GREEN}`,
            borderRadius: 16,
            padding: "30px 10px",
            textAlign: "center",
            ...enterPopStyle(local, 64, frame, 0, 14),
          }}
        >
          <div style={{ fontFamily: DISPLAY, fontSize: 44, letterSpacing: 1, color: WHITE }}>
            ASISTEN
          </div>
          <div style={{ fontFamily: SANS, fontSize: 44, fontWeight: 800, color: GREEN, marginTop: 8 }}>
            {"\u2713"}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: "#1E1A16",
            border: `3px solid ${RED}`,
            borderRadius: 16,
            padding: "30px 10px",
            textAlign: "center",
            ...enterPopStyle(local, 96, frame, 20, 14),
          }}
        >
          <div style={{ fontFamily: DISPLAY, fontSize: 44, letterSpacing: 1, color: WHITE }}>
            PENGGANTI
          </div>
          <div style={{ fontFamily: SANS, fontSize: 44, fontWeight: 800, color: RED, marginTop: 8 }}>
            {"\u2715"}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Line13B: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(17).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="JADI BAGAIMANA" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={12} roles={roles} onCream={false} frame={frame} slice={[9, 26]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 880,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <ItemChip frame={frame} landF={6498} num="01" label="PELAJARI KODE" mark="check" wide />
        <ItemChip frame={frame} landF={6552} num="02" label="PAHAMI ALUR" mark="check" wide />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1220,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CountPill frame={frame} startF={6498} text={frame >= 6552 ? "2 DARI 4" : "1 DARI 4"} />
      </div>
    </AbsoluteFill>
  );
};

const Line13C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 6736;
  const roles: Role[] = new Array(13).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="JADI BAGAIMANA" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={12} roles={roles} onCream={false} frame={frame} slice={[26, 39]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 880,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <ItemChip frame={frame} landF={6603} num="03" label="LAKUKAN PENGUJIAN" mark="check" wide />
        <ItemChip frame={frame} landF={6646} num="04" label="PERIKSA KEAMANAN" mark="check" wide />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1220,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CountPill frame={frame} startF={6736} text="4 DARI 4" />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1360,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 26,
          letterSpacing: 2,
          color: GREY,
          ...enterStyle(local, 40, 12),
        }}
      >
        SEMAKIN BESAR TANGGUNG JAWAB, SEMAKIN PENTING PEMERIKSAAN
      </div>
    </AbsoluteFill>
  );
};

// Line 13: 13A [6338,6498), 13B [6498,6736), 13C [6736,6920). Hard cut
// di f6498 ("Pelajari") dan f6736 ("lain.").
const Line13: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 6498) return <Line13A frame={frame} />;
  if (frame < 6736) return <Line13B frame={frame} />;
  return <Line13C frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* S7 CLOSING (krem). L14: dulu, perintah lewat bahasa pemrograman.  */
/* L15: sekarang, arahkan AI + dua pertanyaan penutup + pil komentar.*/
/* ---------------------------------------------------------------- */
const Line14A: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = new Array(15).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} context="AKHIR" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={13} roles={roles} onCream frame={frame} slice={[0, 15]} />
      </div>
    </AbsoluteFill>
  );
};

// Line 14: 14A [6920,7120), 14B [7120,7379). Hard cut di frame 7120:
// "cara" mulai pop di f7120, jadi tidak ada jeda teks kosong.
const Line14B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 7120;
  const roles: Role[] = new Array(15).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} context="AKHIR" />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 64,
          right: 64,
          height: 500,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={13} roles={roles} onCream frame={frame} slice={[15, 30]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 880,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #FBF6EA 0%, #EFE6CE 60%, #E2D6B4 100%)",
            border: "3px solid #3A332C",
            borderRadius: 18,
            padding: "28px 30px",
            boxShadow: "8px 10px 0 rgba(13,13,13,0.10)",
            ...enterPopStyle(local, 87, frame, 0, 16),
          }}
        >
          <div
            style={{
              fontFamily: DISPLAY,
              fontSize: 52,
              letterSpacing: 2,
              color: BLACK,
            }}
          >
            DULU
          </div>
          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 20,
            }}
          >
            {["", "", ""].map((_, i) => (
              <div
                key={i}
                style={{
                  width: 90,
                  height: 90,
                  backgroundColor: "#1E1A16",
                  border: "3px solid #3A332C",
                  borderRadius: 12,
                }}
              />
            ))}
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 1,
              color: GREY_DARK,
              marginTop: 20,
            }}
          >
            PERINTAH LEWAT BAHASA PEMROGRAMAN
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Line14: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 7120 ? <Line14A frame={frame} /> : <Line14B frame={frame} />;

// Pil di latar krem: garis dan teks hitam (pil putih tidak terbaca di
// krem). Dipakai hanya di penutup S7.
const CreamPill: React.FC<{
  frame: number;
  local: number;
  delay: number;
  children: React.ReactNode;
  size?: number;
  filled?: boolean;
}> = ({ frame, local, delay, children, size = 36, filled }) => (
  <div
    style={{
      border: `2px solid ${BLACK}`,
      background: filled ? RED : "transparent",
      borderRadius: 999,
      padding: "16px 30px",
      fontFamily: DISPLAY,
      fontSize: size,
      letterSpacing: 1,
      color: filled ? WHITE : BLACK,
      whiteSpace: "nowrap",
      ...enterPopStyle(local, delay, frame, 0, 12),
    }}
  >
    {children}
  </div>
);

const Line15A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[14];
  const q = breathe(frame, 75);
  const roles: Role[] = new Array(16).fill("body");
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
          height: 400,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={14} roles={roles} onCream frame={frame} slice={[0, 16]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1100,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #FBF6EA 0%, #EFE6CE 60%, #E2D6B4 100%)",
            border: "3px solid #3A332C",
            borderRadius: 18,
            padding: "28px 30px",
            boxShadow: "8px 10px 0 rgba(13,13,13,0.10)",
            ...enterPopStyle(local, 10, frame, 0, 16),
          }}
        >
          <div
            style={{
              fontFamily: DISPLAY,
              fontSize: 52,
              letterSpacing: 2,
              color: BLACK,
            }}
          >
            SEKARANG
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 1,
              color: GREY_DARK,
              marginTop: 14,
            }}
          >
            BELAJAR MENGARAHKAN AI
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Line15B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 7622;
  const q = breathe(frame, 75);
  const roles: Role[] = new Array(10).fill("body");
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
          height: 400,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={14} roles={roles} onCream frame={frame} slice={[16, 26]} />
      </div>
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
        <CreamPill frame={frame} local={local} delay={80} size={34}>
          {"LEBIH\u00A0BANYAK\u00A0DEVELOPER?"}
        </CreamPill>
      </div>
    </AbsoluteFill>
  );
};

// Line 15: 15B [7622,7729), 15C [7729,7947). Hard cut di frame 7729:
// "Atau" mulai pop di f7729 (verifikasi langsung captions45.ts).
// Pil 1 dirender settle di 15C supaya layar akhir tetap menampilkan
// ketiga pil.
const Line15C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 7729;
  const q = breathe(frame, 75);
  const roles: Role[] = new Array(12).fill("body");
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
          height: 400,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={14} roles={roles} onCream frame={frame} slice={[26, 38]} />
      </div>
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
        <CreamPill frame={frame} local={local} delay={-100} size={34}>
          {"LEBIH\u00A0BANYAK\u00A0DEVELOPER?"}
        </CreamPill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1250,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CreamPill frame={frame} local={local} delay={77} size={34}>
          {"PROGRAMMING\u00A0MAKIN\u00A0PENTING?"}
        </CreamPill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1380,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CreamPill frame={frame} local={local} delay={97} size={34} filled>
          Tulis di komentar.
        </CreamPill>
      </div>
    </AbsoluteFill>
  );
};

// Line 15: 15A [7379,7622), 15B [7622,7947). Hard cut di frame 7622:
// "Apakah" mulai pop di f7622.
const Line15: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 7622) return <Line15A frame={frame} />;
  if (frame < 7729) return <Line15B frame={frame} />;
  return <Line15C frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* Transisi antar baris: pola TRANS EP 01-05 (14 frame, ease-out-    */
/* cubic): slide baru opacity 0 ke 1 + naik 16 px, slide lama naik   */
/* 90 px + fade out di bawahnya. Dipulihkan di EP 06 v2 atas         */
/* permintaan bill. Slide menerima `frame` sebagai prop supaya slide  */
/* lama bisa dirender beku selama transisi. Pecah di dalam baris     */
/* adalah hard cut (tanpa transisi), pola EP 07/09/11.               */
/* ---------------------------------------------------------------- */
const TRANS = 14;

export const Video45VibeCodingDoc: React.FC = () => {
  const frame = useCurrentFrame();
  const idx = slideIndex(frame);
  const local = frame - SLIDES[idx];
  const renderSlide = (i: number, f: number) => {
    if (i === 0) return <Line1 frame={f} />;
    if (i === 1) return <Line2 frame={f} />;
    if (i === 2) return <Line3 frame={f} />;
    if (i === 3) return <Line4 frame={f} />;
    if (i === 4) return <Line5 frame={f} />;
    if (i === 5) return <Line6 frame={f} />;
    if (i === 6) return <Line7 frame={f} />;
    if (i === 7) return <Line8 frame={f} />;
    if (i === 8) return <Line9 frame={f} />;
    if (i === 9) return <Line10 frame={f} />;
    if (i === 10) return <Line11 frame={f} />;
    if (i === 11) return <Line12 frame={f} />;
    if (i === 12) return <Line13 frame={f} />;
    if (i === 13) return <Line14 frame={f} />;
    return <Line15 frame={f} />;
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
