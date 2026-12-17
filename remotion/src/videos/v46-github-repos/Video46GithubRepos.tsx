// "DiBalikLayarGithubRepos": format "Di Balik Layar" EP 11 (BARU).
// Lima repository GitHub yang wajib diketahui developer.
// Naskah bill 20 baris, 7 scene, 612 kata lisan / 592 kata caption.
// 288,00 detik, 8640 frame @30fps. VO ElevenLabs Alvar (eleven_v4),
// akun baru (login ulang 3 Des 14:36 WIB), pace 137,0 kata/mnt
// (DI ATAS target 120-135; L20 take 2). Gaya KOMBINASI EP 07 v4 (mockup UI animasi
// + efek ketik + checklist + count-up + pecah slide hard cut), TANPA
// pil bernomor dan TANPA pil akhir (bill, 1 Des 20:30 WIB). Acuan:
// Video45VibeCodingDoc EP 10 (FORMAT.md it-ep10-doc). JANGAN salin
// mentah: video ini 5 repo, 20 baris, struktur slide beda.
// Palet hanya 4 warna: hitam pekat #0D0D0D, krem kertas #F2EAD8,
// putih/abu-abu, merah terang #E5484D. Dua latar sebagai tanda baca:
// krem = hook/penutup, hitam = narasi.
// Tipografi 3 tingkat: konteks kecil abu-abu Poppins, isi besar Anton
// 76px, kata kunci statis merah Anton 90-150px + underline coretan.
// Teks adalah visual utama: kata muncul satu per satu pop sinkron VO
// (timing kata HASIL WhisperX + forced alignment, captions46.ts).
// Satu efek teks: Scramble pada kata "gratis." (L2). Dua efek lain
// yang pernah ditolak bill tidak dipakai di sini. Transisi antar baris
// TRANS EP 01-05). Pecah hard cut di dalam baris panjang (pola EP
// 07/09/11): tiap irisan kata tampil di slide sendiri supaya tidak
// ada satu slide statis yang terlalu lama. Tanpa gerakan kamera.
// STRUKTUR ANTI TUMPAH (pelajaran EP 10 v1/v2, 9 sub-slide cacat):
// SEMUA visual di zona atas (y 210-950), caption SELALU di zona bawah
// (top 980, maks 5 baris, bawah y=1458), tidak ada elemen di bawah
// caption. Jadi caption yang tumbuh saat kata terakhir pop tidak
// mungkin menabrak apa pun. Audit tiap irisan di audit46.py.
// Semua diagram dari div/SVG, tanpa prop GLB, tanpa karakter, tanpa
// logo tempel (logo "newdev" tengah ditempel belakangan pakai
// ffmpeg). Zona aman bawah 400 px kosong (konten berakhir y=1458).
// FAKTA yang dipakai (sudah terverifikasi, RESEARCH.md 3 Des 2026):
// Recordly 37.833 star AGPL-3.0 (auto zoom, cursor polish, Mac/
// Windows/Linux); Claude Red 11.846 star MIT, 78 skill; VoiceStudio
// 121.841 star AGPL-3.0, OmniVoice non-komersial CC-BY-NC, 646 bahasa;
// Open Code Review 57.900 star Apache-2.0, asal asisten internal
// Alibaba; God's Eye View 67.870 star, layer penerbangan/kapal/
// satelit/gempa/kebakaran/cuaca + cockpit view + peringatan data
// tidak selalu real-time. JANGAN karang fitur; mockup browser hanya
// menampilkan nama/URL/star ASLI, bukan UI palsu aplikasi.
// Acuan prop anatomy-globe-gods-eye.md: globe 9 cincin lintang +
// cincin orbit + 5 pin penanda = globe S6, panel kontrol + dial 0-7
// = pil count-up S6 dan chip layer L16, rel 5 chip bercentang = pola
// checklist S2/S3/S4. Acuan hairline lima-repo: 5 balok menanjak =
// 5 repo S1/S7.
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
import { CAPTIONS, type KaraokeWord } from "./captions46";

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

// Batas baris (frame): penempatan VO 0,00 / 21,09 / 30,66 / 42,09 /
// 54,33 / 65,53 / 77,29 / 95,22 / 104,58 / 118,80 / 133,85 / 149,53 /
// 161,18 / 180,02 / 196,84 / 210,13 / 229,35 / 249,95 / 265,86 /
// 276,80 dtk. Durasi total 8640 frame (288,00 dtk).
const SLIDES = [0, 633, 920, 1263, 1630, 1966, 2319, 2857, 3137, 3564, 4016, 4486, 4835, 5401, 5905, 6304, 6881, 7499, 7976, 8304];
const slideIndex = (frame: number): number => {
  if (frame < 633) return 0;
  if (frame < 920) return 1;
  if (frame < 1263) return 2;
  if (frame < 1630) return 3;
  if (frame < 1966) return 4;
  if (frame < 2319) return 5;
  if (frame < 2857) return 6;
  if (frame < 3137) return 7;
  if (frame < 3564) return 8;
  if (frame < 4016) return 9;
  if (frame < 4486) return 10;
  if (frame < 4835) return 11;
  if (frame < 5401) return 12;
  if (frame < 5905) return 13;
  if (frame < 6304) return 14;
  if (frame < 6881) return 15;
  if (frame < 7499) return 16;
  if (frame < 7976) return 17;
  if (frame < 8304) return 18;
  return 19;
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
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g fill="none" stroke="#2A2622" strokeWidth="2">
          <circle cx="540" cy="2050" r="800" />
          <circle cx="540" cy="2050" r="1000" />
          <circle cx="540" cy="2050" r="1200" />
          <circle cx="540" cy="2050" r="1400" />
        </g>
        <g stroke="#2A2622" strokeWidth="2" opacity="0.6">
          <line x1="0" y1="300" x2="1080" y2="700" />
          <line x1="0" y1="1700" x2="1080" y2="1300" />
        </g>
      </svg>
    </div>
  );
};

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
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g fill="none" stroke="#D8CDB8" strokeWidth="2">
          <circle cx="540" cy="2050" r="800" />
          <circle cx="540" cy="2050" r="1000" />
          <circle cx="540" cy="2050" r="1200" />
          <circle cx="540" cy="2050" r="1400" />
        </g>
        <g stroke="#D8CDB8" strokeWidth="2" opacity="0.6">
          <line x1="0" y1="300" x2="1080" y2="700" />
          <line x1="0" y1="1700" x2="1080" y2="1300" />
        </g>
      </svg>
    </div>
  );
};

const Header: React.FC<{
  onCream: boolean;
  frame: number;
}> = ({ onCream, frame }) => {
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
// kiri ke kanan. Dipakai hanya pada kata "gratis." (L2).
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
// dari satu rangkaian kata kunci berurutan. Video ini memakai kata
// kunci STATIS (komponen Keyword), bukan role "key" di aliran kata,
// supaya caption irisan panjang tidak meluber (pelajaran EP 11 S3/S4).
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

// Zona caption: SELALU top 980, rata atas. Visual semua di atas
// (y 210-950), jadi caption yang tumbuh sampai 5 baris (bawah y=1458)
// tidak pernah menabrak apa pun. Lihat audit46.py.
const Cap: React.FC<{
  slide: number;
  onCream: boolean;
  frame: number;
  slice: [number, number];
  fx?: (Fx | undefined)[];
}> = ({ slide, onCream, frame, slice, fx }) => (
  <div
    style={{
      position: "absolute",
      top: 980,
      left: 64,
      right: 64,
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
    }}
  >
    <WordFlow
      slide={slide}
      roles={new Array(slice[1] - slice[0]).fill("body")}
      onCream={onCream}
      frame={frame}
      slice={slice}
      fx={fx}
    />
  </div>
);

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

// Kata kunci statis besar merah + underline coretan, pop spring.
const Keyword: React.FC<{
  frame: number;
  startF: number;
  lines: string[];
  size?: number;
  top?: number;
  color?: string;
}> = ({ frame, startF, lines, size = 110, top = 200, color = RED }) => {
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
        color,
        ...st,
      }}
    >
      {lines.map((ln, i) => (
        <div key={i}>{ln}</div>
      ))}
      <span
        style={{
          display: "block",
          width: 340,
          height: 10,
          backgroundColor: color,
          borderRadius: 5,
          margin: "6px auto 0",
          transform: `scaleX(${u.toFixed(3)})`,
        }}
      />
    </div>
  );
};

// Pil teks biasa (bukan pil bernomor, bukan pil penutup): outline, satu
// baris, pop saat diucapkan. Di krem: garis dan teks hitam.
const Pill: React.FC<{
  frame: number;
  local: number;
  delay: number;
  children: React.ReactNode;
  red?: boolean;
  filled?: boolean;
  size?: number;
  onCream?: boolean;
  style?: React.CSSProperties;
}> = ({ frame, local, delay, children, red, filled, size = 36, onCream, style }) => (
  <div
    style={{
      border: `2px solid ${red ? RED : onCream ? BLACK : WHITE}`,
      background: filled ? RED : "transparent",
      borderRadius: 999,
      padding: "16px 30px",
      fontFamily: DISPLAY,
      fontSize: size,
      letterSpacing: 1,
      color: filled ? WHITE : red ? RED : onCream ? BLACK : WHITE,
      whiteSpace: "nowrap",
      ...enterPopStyle(local, delay, frame, 0, 12),
      ...style,
    }}
  >
    {children}
  </div>
);

// Baris checklist: kartu gelap + centang hijau + label. Tanpa nomor:
// ini daftar fitur, bukan pil bernomor gaya lama.
const CheckItem: React.FC<{
  frame: number;
  local: number;
  delay: number;
  label: string;
  onCream?: boolean;
  size?: number;
}> = ({ frame, local, delay, label, onCream, size = 34 }) => {
  const st = enterPopStyle(local, delay, frame, 0, 14);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        backgroundColor: onCream ? PAPER : "#1E1A16",
        border: `2px solid ${onCream ? "#D8CDB8" : "#3A332C"}`,
        borderRadius: 16,
        padding: "20px 26px",
        boxSizing: "border-box",
        opacity: st.opacity,
        transform: st.transform,
      }}
    >
      <span
        style={{
          fontFamily: SANS,
          fontSize: 44,
          fontWeight: 800,
          lineHeight: 1,
          color: GREEN,
        }}
      >
        {"\u2713"}
      </span>
      <span
        style={{
          fontFamily: DISPLAY,
          fontSize: size,
          letterSpacing: 1,
          color: onCream ? BLACK : WHITE,
        }}
      >
        {label}
      </span>
    </div>
  );
};

// Daftar checklist vertikal: item masuk satu per satu (stagger 12 frame).
const CheckList: React.FC<{
  frame: number;
  local: number;
  items: string[];
  onCream?: boolean;
  top: number;
  size?: number;
}> = ({ frame, local, items, onCream, top, size }) => (
  <div
    style={{
      position: "absolute",
      left: 72,
      right: 72,
      top,
      display: "flex",
      flexDirection: "column",
      gap: 18,
    }}
  >
    {items.map((label, i) => (
      <CheckItem
        key={label}
        frame={frame}
        local={local}
        delay={i * 12}
        label={label}
        onCream={onCream}
        size={size}
      />
    ))}
  </div>
);

// Pil count-up: angka 0 ke target dalam 45 frame, lalu diam.
const CountUp: React.FC<{
  frame: number;
  startF: number;
  target: number;
  label: string;
}> = ({ frame, startF, target, label }) => {
  const n = Math.round(
    interpolate(frame, [startF, startF + 45], [0, target], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }),
  );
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
      {n} {label}
    </div>
  );
};

// Kartu peringatan: garis merah + lencana "!" + judul + baris isi.
const WarningCard: React.FC<{
  frame: number;
  local: number;
  delay: number;
  title: string;
  lines: string[];
  top: number;
}> = ({ frame, local, delay, title, lines, top }) => {
  const st = enterPopStyle(local, delay, frame, 0, 14);
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top,
        backgroundColor: "#1E1A16",
        border: `3px solid ${RED}`,
        borderRadius: 18,
        padding: "28px 32px",
        boxSizing: "border-box",
        opacity: st.opacity,
        transform: st.transform,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <span
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: RED,
            color: WHITE,
            fontFamily: DISPLAY,
            fontSize: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          !
        </span>
        <span
          style={{
            fontFamily: DISPLAY,
            fontSize: 44,
            letterSpacing: 1,
            color: RED,
          }}
        >
          {title}
        </span>
      </div>
      <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
        {lines.map((ln) => (
          <div
            key={ln}
            style={{
              fontFamily: SANS,
              fontSize: 32,
              fontWeight: 600,
              lineHeight: 1.35,
              color: WHITE,
            }}
          >
            {ln}
          </div>
        ))}
      </div>
    </div>
  );
};

// Mockup browser repo: judul URL + baris fakta (label mono kiri, nilai
// kanan). Hanya fakta terverifikasi RESEARCH.md, bukan UI aplikasi.
const RepoMock: React.FC<{
  frame: number;
  local: number;
  url: string;
  rows: [string, string][];
  top: number;
}> = ({ frame, local, url, rows, top }) => (
  <div
    style={{
      position: "absolute",
      left: 72,
      right: 72,
      top,
    }}
  >
    <MockWindow title={url}>
      {rows.map(([k, v], i) => (
        <div
          key={k}
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: MONO,
            fontSize: 28,
            fontWeight: 500,
            color: WHITE,
            padding: "12px 0",
            borderBottom: "1px solid #2E2E2E",
            ...enterStyle(local, i * 10, 8),
          }}
        >
          <span style={{ color: GREY }}>{k}</span>
          <span style={{ color: RED, fontWeight: 700 }}>{v}</span>
        </div>
      ))}
    </MockWindow>
  </div>
);

// Globe 3D dari div + SVG (acuan anatomy-globe-gods-eye.md): bola
// gradasi biru, meridian berputar pelan, titik penanda berdenyut.
const Globe: React.FC<{
  frame: number;
  size?: number;
  top?: number;
  left?: number;
}> = ({ frame, size = 420, top = 460, left }) => {
  const rot = (frame * 0.2).toFixed(2);
  const cx = size / 2;
  const dots: [number, number, number][] = [
    [0.32, 0.28, 0],
    [0.62, 0.22, 20],
    [0.5, 0.55, 40],
    [0.72, 0.6, 10],
    [0.28, 0.68, 30],
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: left ?? (1080 - size) / 2,
        top,
        width: size,
        height: size,
        borderRadius: "50%",
        background:
          "radial-gradient(circle at 35% 30%, #1B4A7A 0%, #0B2A4A 55%, #071A30 100%)",
        border: "3px solid #2E5A8A",
        overflow: "hidden",
        boxShadow: "0 0 60px rgba(46,90,138,0.45)",
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: "absolute", left: 0, top: 0 }}
      >
        <g transform={`rotate(${rot} ${cx} ${cx})`}>
          <ellipse cx={cx} cy={cx} rx={size * 0.16} ry={size / 2} fill="none" stroke="#7FB2E5" strokeWidth="2" opacity="0.55" />
          <ellipse cx={cx} cy={cx} rx={size * 0.32} ry={size / 2} fill="none" stroke="#7FB2E5" strokeWidth="2" opacity="0.45" />
          <ellipse cx={cx} cy={cx} rx={size * 0.45} ry={size / 2} fill="none" stroke="#7FB2E5" strokeWidth="2" opacity="0.35" />
        </g>
        <ellipse cx={cx} cy={cx} rx={size / 2} ry={size * 0.16} fill="none" stroke="#7FB2E5" strokeWidth="2" opacity="0.5" />
        <ellipse cx={cx} cy={cx} rx={size / 2} ry={size * 0.32} fill="none" stroke="#7FB2E5" strokeWidth="2" opacity="0.3" />
      </svg>
      {dots.map(([fx, fy, ph], i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: fx * size - 9,
            top: fy * size - 9,
            width: 18,
            height: 18,
            borderRadius: 9,
            backgroundColor: i % 2 === 0 ? RED : WHITE,
            opacity: 0.55 + 0.45 * breathe(frame, 75, ph),
            boxShadow: "0 0 12px rgba(255,255,255,0.6)",
          }}
        />
      ))}
    </div>
  );
};

/* ---------------------------------------------------------------- */
/* S1 HOOK (krem L1-L2). 1A: GitHub bukan cuma simpan kode + daftar  */
/* 5 repo. 1B: lima repository. 1C: tiga hal menarik. 1D: globe 3D.  */
/* ---------------------------------------------------------------- */
const Line1A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[0];
  const repos: [string, string][] = [
    ["Recordly", "37.833"],
    ["Claude Red", "11.846"],
    ["VoiceStudio", "121.841"],
    ["Open Code Review", "57.900"],
    ["God's Eye View", "67.870"],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={3} lines={["GITHUB"]} size={150} top={250} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 560 }}>
        <MockWindow title="github.com">
          {repos.map(([name, stars], i) => (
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
                ...enterStyle(local, 30 + i * 10, 8),
              }}
            >
              <span>{name}</span>
              <span style={{ color: RED, fontWeight: 700 }}>{"\u2605 "}{stars}</span>
            </div>
          ))}
        </MockWindow>
      </div>
      <Cap slide={0} onCream frame={frame} slice={[0, 13]} />
    </AbsoluteFill>
  );
};

const Line1B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 161;
  const pills = ["RECORDLY", "CLAUDE RED", "VOICESTUDIO", "OPEN CODE REVIEW", "GOD'S EYE VIEW"];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={161} lines={["5 REPOSITORY"]} size={130} top={280} />
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 560,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 20,
        }}
      >
        {pills.map((p, i) => (
          <Pill key={p} frame={frame} local={local} delay={i * 8} size={34} onCream>
            {p}
          </Pill>
        ))}
      </div>
      <Cap slide={0} onCream frame={frame} slice={[13, 26]} />
    </AbsoluteFill>
  );
};

const Line1C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 320;
  const cards: [string, string][] = [
    ["REKAM LAYAR", "video tutorial"],
    ["AI CYBERSECURITY", "membantu pengujian"],
    ["GLOBE 3D", "pantau dunia"],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 320,
          display: "flex",
          gap: 20,
        }}
      >
        {cards.map(([label, sub], i) => (
          <div
            key={label}
            style={{
              flex: 1,
              backgroundColor: PAPER,
              border: "2px solid #D8CDB8",
              borderRadius: 16,
              padding: "28px 22px",
              boxSizing: "border-box",
              ...enterPopStyle(local, i * 12, frame, i * 20, 14),
            }}
          >
            <div
              style={{
                fontFamily: DISPLAY,
                fontSize: 36,
                letterSpacing: 1,
                color: BLACK,
                lineHeight: 1.1,
              }}
            >
              {label}
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: SANS,
                fontSize: 26,
                fontWeight: 600,
                color: GREY_DARK,
              }}
            >
              {sub}
            </div>
          </div>
        ))}
      </div>
      <Cap slide={0} onCream frame={frame} slice={[26, 36]} />
    </AbsoluteFill>
  );
};

const Line1D: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: CREAM }}>
    <CreamArcs frame={frame} />
    <GrainLayer frame={frame} />
    <Header onCream frame={frame} />
    <Keyword frame={frame} startF={441} lines={["MEMANTAU DUNIA"]} size={110} top={240} />
    <Globe frame={frame} size={380} top={470} />
    <Cap slide={0} onCream frame={frame} slice={[36, 48]} />
  </AbsoluteFill>
);

// Line 1: 1A [0,168), 1B [168,333), 1C [333,444), 1D [444,633).
// Hard cut di frame 168 ("Ada"), 333 ("Mulai"), 444 ("pekerjaan").
const Line1: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 161) return <Line1A frame={frame} />;
  if (frame < 320) return <Line1B frame={frame} />;
  if (frame < 441) return <Line1C frame={frame} />;
  return <Line1D frame={frame} />;
};

// Line 2: 2A [633,784), 2B [784,912). Hard cut di frame 784
// ("Berikut"). Scramble pada kata "gratis." (indeks 10) di 2A.
const Line2A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[1];
  const fx: (Fx | undefined)[] = new Array(11).fill(undefined);
  fx[10] = "scramble";
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={740} lines={["GRATIS"]} size={150} top={260} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 600,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={100} size={36} onCream>
          TANPA BAYAR
        </Pill>
      </div>
      <Cap slide={1} onCream frame={frame} slice={[0, 11]} fx={fx} />
    </AbsoluteFill>
  );
};

const Line2B: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: CREAM }}>
    <CreamArcs frame={frame} />
    <GrainLayer frame={frame} />
    <Header onCream frame={frame} />
    <Keyword frame={frame} startF={772} lines={["5 REPOSITORY", "WAJIB DIKETAHUI"]} size={110} top={280} />
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 640,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Pill frame={frame} local={frame - 772} delay={40} size={36} onCream filled>
        IKUTI SAMPAI AKHIR
      </Pill>
    </div>
    <Cap slide={1} onCream frame={frame} slice={[11, 21]} />
  </AbsoluteFill>
);

const Line2: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 772 ? <Line2A frame={frame} /> : <Line2B frame={frame} />;

/* ---------------------------------------------------------------- */
/* S2 RECORDLY (hitam L3-L5). 3A: mockup repo + count-up 37 RIBU.   */
/* 3B: pertanyaan membosankan. 4A: mockup aplikasi. 4B: demo auto    */
/* zoom. 5A: checklist fitur. 5B: kata kunci presentasi.            */
/* ---------------------------------------------------------------- */
const Line3A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[2];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <RepoMock
        frame={frame}
        local={local}
        url="github.com/webadderallorg/Recordly"
        rows={[
          ["BINTANG", "37.833"],
          ["LISENSI", "AGPL-3.0"],
          ["PLATFORM", "MAC / WINDOWS / LINUX"],
        ]}
        top={260}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 680,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CountUp frame={frame} startF={965} target={37} label="RIBU" />
      </div>
      <Cap slide={2} onCream={false} frame={frame} slice={[0, 11]} />
    </AbsoluteFill>
  );
};

const Line3B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1087;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={1140} lines={["MEMBOSANKAN?"]} size={120} top={300} />
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 560,
          height: 140,
          backgroundColor: "#26221E",
          border: "2px solid #3A332C",
          borderRadius: 16,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          ...enterStyle(local, 20, 12),
        }}
      >
        <span style={{ fontFamily: MONO, fontSize: 30, fontWeight: 500, color: GREY }}>
          REKAMAN LAYAR DATAR
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 760,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={60} size={36} red>
          SOLUSI: RECORDLY
        </Pill>
      </div>
      <Cap slide={2} onCream={false} frame={frame} slice={[11, 23]} />
    </AbsoluteFill>
  );
};

// Line 3: 3A [912,1098), 3B [1098,1295). Hard cut di frame 1098
// ("tetapi").
const Line3: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 1087 ? <Line3A frame={frame} /> : <Line3B frame={frame} />;

const Line4A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[3];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 260 }}>
        <MockWindow title="RECORDLY">
          {(
            [
              ["AUTO ZOOM", "OTOMATIS"],
              ["CURSOR POLISH", "HALUS"],
              ["BACKGROUND", "GRADIEN / BLUR"],
            ] as [string, string][]
          ).map(([k, v], i) => (
            <div
              key={k}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: MONO,
                fontSize: 28,
                fontWeight: 500,
                color: WHITE,
                padding: "12px 0",
                borderBottom: "1px solid #2E2E2E",
                ...enterStyle(local, i * 10, 8),
              }}
            >
              <span style={{ color: GREY }}>{k}</span>
              <span style={{ color: RED, fontWeight: 700 }}>{v}</span>
            </div>
          ))}
        </MockWindow>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 640,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36}>
          REKAM + EDIT
        </Pill>
      </div>
      <Cap slide={3} onCream={false} frame={frame} slice={[0, 12]} />
    </AbsoluteFill>
  );
};

// Demo auto zoom: kursor bergerak sine di dalam bingkai, cincin zoom
// berdenyut mengikuti kursor. Gerakan punya maksud: kursor bergerak,
// zoom mengikutinya.
const Line4B: React.FC<{ frame: number }> = ({ frame }) => {
  const cx = 400 + 220 * Math.sin(frame * 0.045);
  const cy = 210 + 70 * Math.sin(frame * 0.03);
  const zoom = 1 + 0.12 * Math.sin(frame * 0.08);
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={1451} lines={["AUTO ZOOM"]} size={110} top={230} />
      <div
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          top: 400,
          height: 420,
          backgroundColor: "#1E1A16",
          border: "3px solid #3A332C",
          borderRadius: 18,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: cx - 75,
            top: cy - 75,
            width: 150,
            height: 150,
            borderRadius: 75,
            border: "3px solid rgba(229,72,77,0.85)",
            transform: `scale(${zoom.toFixed(3)})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: cx - 13,
            top: cy - 13,
            width: 26,
            height: 26,
            borderRadius: 13,
            backgroundColor: RED,
            boxShadow: "0 0 18px rgba(229,72,77,0.8)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            bottom: 28,
            height: 10,
            backgroundColor: "#3A332C",
            borderRadius: 5,
          }}
        >
          <div
            style={{
              width: "40%",
              height: 10,
              backgroundColor: RED,
              borderRadius: 5,
            }}
          />
        </div>
      </div>
      <Cap slide={3} onCream={false} frame={frame} slice={[12, 25]} />
    </AbsoluteFill>
  );
};

// Line 4: 4A [1295,1492), 4B [1492,1654). Hard cut di frame 1492
// ("aplikasi").
const Line4: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 1451 ? <Line4A frame={frame} /> : <Line4B frame={frame} />;

const Line5A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[4];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CheckList
        frame={frame}
        local={local}
        items={["GERAKAN CURSOR", "EFEK ANIMASI", "GANTI BACKGROUND"]}
        top={280}
      />
      <Cap slide={4} onCream={false} frame={frame} slice={[0, 11]} />
    </AbsoluteFill>
  );
};

const Line5B: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: BLACK }}>
    <BlackArcs frame={frame} />
    <GrainLayer frame={frame} dark />
    <Header onCream={false} frame={frame} />
    <Keyword frame={frame} startF={1780} lines={["VIDEO PRESENTASI", "PROFESIONAL"]} size={100} top={300} />
    <Dots frame={frame} x0={200} y0={720} x1={880} y1={720} n={5} />
    <Cap slide={4} onCream={false} frame={frame} slice={[11, 22]} />
  </AbsoluteFill>
);

// Line 5: 5A [1654,1808), 5B [1808,1985). Hard cut di frame 1808
// ("mengganti").
const Line5: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 1780 ? <Line5A frame={frame} /> : <Line5B frame={frame} />;

/* ---------------------------------------------------------------- */
/* S3 CLAUDE RED (hitam L6-L8). 6A: mockup repo + count-up 78. 6B:  */
/* bukan chatbot. 7A: 6 bidang skill. 7B: konteks + panduan. 7C:    */
/* AI membantu pengujian. 8A/8B: peringatan izin.                   */
/* ---------------------------------------------------------------- */
const Line6A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[5];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <RepoMock
        frame={frame}
        local={local}
        url="github.com/SnailSploit/claude-red"
        rows={[
          ["BINTANG", "11.846"],
          ["LISENSI", "MIT"],
          ["SKILL", "78"],
        ]}
        top={260}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 680,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CountUp frame={frame} startF={2009} target={78} label="SKILL" />
      </div>
      <Cap slide={5} onCream={false} frame={frame} slice={[0, 13]} />
    </AbsoluteFill>
  );
};

const Line6B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 2139;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={2139} lines={["BUKAN CHATBOT"]} size={110} top={280} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={20} size={36} red>
          KUMPULAN 78 SKILL
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 680,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36}>
          BERSAMA CLAUDE CODE
        </Pill>
      </div>
      <Cap slide={5} onCream={false} frame={frame} slice={[13, 25]} />
    </AbsoluteFill>
  );
};

// Line 6: 6A [1985,2195), 6B [2195,2355). Hard cut di frame 2195
// ("kumpulan").
const Line6: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 2139 ? <Line6A frame={frame} /> : <Line6B frame={frame} />;

const Line7A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[6];
  const chips = [
    "WEB APP SECURITY",
    "API SECURITY",
    "WIRELESS SECURITY",
    "ACTIVE DIRECTORY",
    "FUZZING",
    "EXPLOIT DEVELOPMENT",
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 260,
          display: "flex",
          flexWrap: "wrap",
          gap: 18,
        }}
      >
        {chips.map((c, i) => (
          <div
            key={c}
            style={{
              width: 440,
              backgroundColor: "#1E1A16",
              border: "2px solid #3A332C",
              borderRadius: 14,
              padding: "22px 24px",
              boxSizing: "border-box",
              fontFamily: DISPLAY,
              fontSize: 28,
              letterSpacing: 1,
              color: WHITE,
              ...enterPopStyle(local, i * 8, frame, i * 15, 12),
            }}
          >
            {c}
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 640,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={60} size={36}>
          BERBAGAI BIDANG
        </Pill>
      </div>
      <Cap slide={6} onCream={false} frame={frame} slice={[0, 11]} />
    </AbsoluteFill>
  );
};

const Line7B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 2462;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={2462} lines={["KONTEKS", "PANDUAN KHUSUS"]} size={110} top={280} />
      <CheckList
        frame={frame}
        local={local}
        items={["KONTEKS KHUSUS", "PANDUAN KHUSUS"]}
        top={620}
      />
      <Cap slide={6} onCream={false} frame={frame} slice={[11, 22]} />
    </AbsoluteFill>
  );
};

const Line7C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 2681;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={2681} lines={["AI MEMBANTU"]} size={110} top={280} />
      <CheckList
        frame={frame}
        local={local}
        items={["PENGUJIAN KEAMANAN", "KONTEKS + PANDUAN"]}
        top={560}
      />
      <Cap slide={6} onCream={false} frame={frame} slice={[22, 34]} />
    </AbsoluteFill>
  );
};

// Line 7: 7A [2355,2498), 7B [2498,2758), 7C [2758,2924).
// Hard cut di frame 2498 ("API"), 2758 ("AI").
const Line7: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 2462) return <Line7A frame={frame} />;
  if (frame < 2681) return <Line7B frame={frame} />;
  return <Line7C frame={frame} />;
};

const Line8A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[7];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <WarningCard
        frame={frame}
        local={local}
        delay={10}
        title="PERLU DIINGAT"
        lines={["TOOLS KEAMANAN HANYA BOLEH", "DIGUNAKAN PADA SISTEM MILIK SENDIRI"]}
        top={280}
      />
      <Cap slide={7} onCream={false} frame={frame} slice={[0, 10]} />
    </AbsoluteFill>
  );
};

const Line8B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 2987;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <WarningCard
        frame={frame}
        local={local}
        delay={10}
        title="IZIN PENGUJIAN"
        lines={["SISTEM YANG MEMILIKI", "IZIN PENGUJIAN"]}
        top={280}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 700,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36} red>
          JANGAN SEMBARANGAN
        </Pill>
      </div>
      <Cap slide={7} onCream={false} frame={frame} slice={[10, 20]} />
    </AbsoluteFill>
  );
};

// Line 8: 8A [2924,3052), 8B [3052,3188). Hard cut di frame 3052
// ("pada").
const Line8: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 2987 ? <Line8A frame={frame} /> : <Line8B frame={frame} />;

/* ---------------------------------------------------------------- */
/* S4 VOICESTUDIO (hitam L9-L11). 9A: mockup repo + count-up 121.   */
/* 9B: jalan lokal. 10A/10B: checklist fitur. 11A/11B/11C:           */
/* peringatan lisensi.                                              */
/* ---------------------------------------------------------------- */
const Line9A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[8];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <RepoMock
        frame={frame}
        local={local}
        url="github.com/debpalash/VoiceStudio"
        rows={[
          ["BINTANG", "121.841"],
          ["LISENSI", "AGPL-3.0"],
          ["BAHASA", "646"],
        ]}
        top={260}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 680,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CountUp frame={frame} startF={3177} target={121} label="RIBU" />
      </div>
      <Cap slide={8} onCream={false} frame={frame} slice={[0, 14]} />
    </AbsoluteFill>
  );
};

const Line9B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 3361;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={3361} lines={["JALAN LOKAL"]} size={120} top={280} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={20} size={36} red>
          TANPA AKUN
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 680,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36}>
          DI PERANGKAT SENDIRI
        </Pill>
      </div>
      <Cap slide={8} onCream={false} frame={frame} slice={[14, 29]} />
    </AbsoluteFill>
  );
};

// Line 9: 9A [3188,3449), 9B [3449,3661). Hard cut di frame 3449
// ("ini").
const Line9: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 3361 ? <Line9A frame={frame} /> : <Line9B frame={frame} />;

const Line10A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[9];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CheckList
        frame={frame}
        local={local}
        items={["VOICE CLONING", "VOICE DESIGN", "VIDEO DUBBING"]}
        top={280}
      />
      <Cap slide={9} onCream={false} frame={frame} slice={[0, 14]} />
    </AbsoluteFill>
  );
};

const Line10B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 3800;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CheckList
        frame={frame}
        local={local}
        items={["SPEECH-TO-TEXT", "TRANSCRIPTION", "AUDIOBOOK"]}
        top={280}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 680,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36} red>
          {"GRATIS \u2022 TANPA AKUN"}
        </Pill>
      </div>
      <Cap slide={9} onCream={false} frame={frame} slice={[14, 26]} />
    </AbsoluteFill>
  );
};

// Line 10: 10A [3661,3893), 10B [3893,4125). Hard cut di frame 3893
// ("audiobook.").
const Line10: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 3800 ? <Line10A frame={frame} /> : <Line10B frame={frame} />;

const Line11A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[10];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <WarningCard
        frame={frame}
        local={local}
        delay={10}
        title="CATATAN PENTING"
        lines={["LISENSI MODEL AI", "BISA BERBEDA-BEDA"]}
        top={280}
      />
      <Cap slide={10} onCream={false} frame={frame} slice={[0, 14]} />
    </AbsoluteFill>
  );
};

const Line11B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 4240;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <WarningCard
        frame={frame}
        local={local}
        delay={10}
        title="OMNIVOICE"
        lines={["MODEL BAWAAN", "LISENSI NON-KOMERSIAL"]}
        top={280}
      />
      <Cap slide={10} onCream={false} frame={frame} slice={[14, 21]} />
    </AbsoluteFill>
  );
};

const Line11C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 4354;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <WarningCard
        frame={frame}
        local={local}
        delay={10}
        title="PEKERJAAN BERBAYAR"
        lines={["PERIKSA LISENSI MODEL", "SEBELUM DIGUNAKAN"]}
        top={280}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 700,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36} red>
          CEK LISENSI DULU
        </Pill>
      </div>
      <Cap slide={10} onCream={false} frame={frame} slice={[21, 28]} />
    </AbsoluteFill>
  );
};

// Line 11: 11A [4125,4371), 11B [4371,4471), 11C [4471,4593).
// Hard cut di frame 4371 ("memiliki"), 4471 ("lisensi").
const Line11: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 4240) return <Line11A frame={frame} />;
  if (frame < 4354) return <Line11B frame={frame} />;
  return <Line11C frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* S5 OPEN CODE REVIEW (hitam L12-L14). 12A: mockup repo + count-up */
/* 57. 12B: code review. 13A: terminal git diff. 13B: diff SQL +    */
/* komentar AI. 13C: komentar review. 14A: 4 aturan. 14B: dari      */
/* Alibaba. 14C: dirilis open-source.                               */
/* ---------------------------------------------------------------- */
const Line12A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[11];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <RepoMock
        frame={frame}
        local={local}
        url="github.com/alibaba/open-code-review"
        rows={[
          ["BINTANG", "57.900"],
          ["LISENSI", "Apache-2.0"],
          ["ASAL", "ALIBABA"],
        ]}
        top={260}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 680,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CountUp frame={frame} startF={4531} target={57} label="RIBU" />
      </div>
      <Cap slide={11} onCream={false} frame={frame} slice={[0, 13]} />
    </AbsoluteFill>
  );
};

const Line12B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 4668;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={4668} lines={["CODE REVIEW"]} size={120} top={280} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={20} size={34}>
          SEBELUM GABUNG BRANCH UTAMA
        </Pill>
      </div>
      <Cap slide={11} onCream={false} frame={frame} slice={[13, 25]} />
    </AbsoluteFill>
  );
};

// Line 12: 12A [4593,4775), 12B [4775,4928). Hard cut di frame 4775
// ("aplikasi").
const Line12: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 4668 ? <Line12A frame={frame} /> : <Line12B frame={frame} />;

const Line13A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[12];
  const lines = [
    "> $ git diff",
    "perubahan kode dibaca baris demi baris",
    "AI menganalisis potensi masalah",
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 260 }}>
        <MockWindow title="TERMINAL">
          {lines.map((ln, i) => (
            <div
              key={ln}
              style={{
                fontFamily: MONO,
                fontSize: 28,
                fontWeight: 500,
                lineHeight: 1.6,
                color: i === 0 ? RED : WHITE,
                ...enterStyle(local, i * 12, 8),
              }}
            >
              {ln}
            </div>
          ))}
        </MockWindow>
      </div>
      <Cap slide={12} onCream={false} frame={frame} slice={[0, 14]} />
    </AbsoluteFill>
  );
};

// Diff ilustratif generik (bukan UI aplikasi): baris rawan SQL Injection
// diganti query berparameter, plus komentar AI. Sesuai narasi L13-L14.
const Line13B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 5030;
  const diffs: [string, string][] = [
    ['- const q = "SELECT * FROM users WHERE id = " + id;', RED],
    ['+ const q = "SELECT * FROM users WHERE id = ?;', GREEN],
    ["+ db.query(q, [id]);", GREEN],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 240 }}>
        <MockWindow title="GIT DIFF">
          {diffs.map(([ln, c], i) => (
            <div
              key={ln}
              style={{
                fontFamily: MONO,
                fontSize: 27,
                fontWeight: 500,
                lineHeight: 1.5,
                color: c,
                ...enterStyle(local, i * 12, 8),
              }}
            >
              {ln}
            </div>
          ))}
          <div
            style={{
              marginTop: 20,
              backgroundColor: "#2E2E2E",
              borderRadius: 12,
              padding: "16px 20px",
              fontFamily: SANS,
              fontSize: 26,
              fontWeight: 600,
              lineHeight: 1.4,
              color: WHITE,
              ...enterStyle(local, 40, 8),
            }}
          >
            AI: id langsung digabung ke query, rawan SQL Injection.
          </div>
        </MockWindow>
      </div>
      <Cap slide={12} onCream={false} frame={frame} slice={[14, 30]} />
    </AbsoluteFill>
  );
};

const Line13C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 5240;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={5240} lines={["KOMENTAR REVIEW"]} size={100} top={280} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={20} size={30}>
          LOKASI KODE YANG PERLU DIPERHATIKAN
        </Pill>
      </div>
      <Cap slide={12} onCream={false} frame={frame} slice={[30, 41]} />
    </AbsoluteFill>
  );
};

// Line 13: 13A [4928,5126), 13B [5126,5346), 13C [5346,5499).
// Hard cut di frame 5126 ("Open"), 5346 ("Hasilnya").
const Line13: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 5030) return <Line13A frame={frame} />;
  if (frame < 5240) return <Line13B frame={frame} />;
  return <Line13C frame={frame} />;
};

const Line14A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[13];
  const chips = ["SQL INJECTION", "XSS", "THREAD SAFETY", "NULL POINTER EXCEPTION"];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 260,
          display: "flex",
          flexWrap: "wrap",
          gap: 18,
        }}
      >
        {chips.map((c, i) => (
          <div
            key={c}
            style={{
              width: 440,
              backgroundColor: "#1E1A16",
              border: `2px solid ${c === "SQL INJECTION" || c === "XSS" ? RED : "#3A332C"}`,
              borderRadius: 14,
              padding: "22px 24px",
              boxSizing: "border-box",
              fontFamily: DISPLAY,
              fontSize: 28,
              letterSpacing: 1,
              color: WHITE,
              ...enterPopStyle(local, i * 8, frame, i * 15, 12),
            }}
          >
            {c}
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36}>
          ATURAN PEMERIKSAAN
        </Pill>
      </div>
      <Cap slide={13} onCream={false} frame={frame} slice={[0, 12]} />
    </AbsoluteFill>
  );
};

const Line14B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 5576;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={5576} lines={["DARI ALIBABA"]} size={120} top={280} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={20} size={36} red>
          ASISTEN INTERNAL ALIBABA
        </Pill>
      </div>
      <Cap slide={13} onCream={false} frame={frame} slice={[12, 23]} />
    </AbsoluteFill>
  );
};

const Line14C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 5746;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={5746} lines={["OPEN-SOURCE"]} size={130} top={280} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={20} size={36} red>
          DIRILIS OPEN-SOURCE
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 680,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36}>
          APACHE-2.0
        </Pill>
      </div>
      <Cap slide={13} onCream={false} frame={frame} slice={[23, 34]} />
    </AbsoluteFill>
  );
};

// Line 14: 14A [5499,5658), 14B [5658,5859), 14C [5859,6014).
// Hard cut di frame 5658 ("XSS,"), 5859 ("dari").
const Line14: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 5576) return <Line14A frame={frame} />;
  if (frame < 5746) return <Line14B frame={frame} />;
  return <Line14C frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* S6 GOD'S EYE VIEW (hitam L15-L17). 15A: keyword + globe. 15B:   */
/* globe besar + count-up 67. 16A: globe + 4 layer. 16B: 3 layer +  */
/* globe. 16C: cockpit view. 17A: open-source. 17B/17C: peringatan  */
/* data.                                                             */
/* ---------------------------------------------------------------- */
const Line15A: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: BLACK }}>
    <BlackArcs frame={frame} />
    <GrainLayer frame={frame} dark />
    <Header onCream={false} frame={frame} />
    <Keyword frame={frame} startF={6010} lines={["GOD'S EYE VIEW"]} size={110} top={240} />
    <Globe frame={frame} size={380} top={470} />
    <Cap slide={14} onCream={false} frame={frame} slice={[0, 13]} />
  </AbsoluteFill>
);

const Line15B: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: BLACK }}>
    <BlackArcs frame={frame} />
    <GrainLayer frame={frame} dark />
    <Header onCream={false} frame={frame} />
    <Globe frame={frame} size={420} top={300} />
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 760,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <CountUp frame={frame} startF={6160} target={67} label="RIBU" />
    </div>
    <Cap slide={14} onCream={false} frame={frame} slice={[13, 28]} />
  </AbsoluteFill>
);

// Line 15: 15A [6014,6227), 15B [6227,6411). Hard cut di frame 6227
// ("kamu").
const Line15: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 6100 ? <Line15A frame={frame} /> : <Line15B frame={frame} />;

const Line16A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[15];
  const layers = ["PENERBANGAN", "KAPAL", "SATELIT", "GEMPA BUMI"];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Globe frame={frame} size={300} top={320} left={70} />
      <div
        style={{
          position: "absolute",
          left: 430,
          right: 72,
          top: 300,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {layers.map((label, i) => (
          <CheckItem
            key={label}
            frame={frame}
            local={local}
            delay={i * 12}
            label={label}
            size={30}
          />
        ))}
      </div>
      <Cap slide={15} onCream={false} frame={frame} slice={[0, 13]} />
    </AbsoluteFill>
  );
};

const Line16B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 6483;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CheckList
        frame={frame}
        local={local}
        items={["KEBAKARAN", "CUACA", "KAMERA PUBLIK"]}
        top={240}
      />
      <Globe frame={frame} size={300} top={620} />
      <Cap slide={15} onCream={false} frame={frame} slice={[13, 27]} />
    </AbsoluteFill>
  );
};

const Line16C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 6701;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 260 }}>
        <MockWindow title="COCKPIT VIEW">
          <div
            style={{
              position: "relative",
              height: 240,
              background: "linear-gradient(#0B2A4A, #071A30)",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <Dots frame={frame} x0={60} y0={150} x1={640} y1={70} n={4} />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 60,
                backgroundColor: "rgba(255,255,255,0.08)",
              }}
            />
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: SANS,
              fontSize: 26,
              fontWeight: 600,
              color: WHITE,
              ...enterStyle(local, 20, 8),
            }}
          >
            MENGIKUTI PESAWAT DARI KOKPIT
          </div>
        </MockWindow>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 700,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36}>
          TAMPILAN COCKPIT
        </Pill>
      </div>
      <Cap slide={15} onCream={false} frame={frame} slice={[27, 38]} />
    </AbsoluteFill>
  );
};

// Line 16: 16A [6411,6594), 16B [6594,6840), 16C [6840,7043).
// Hard cut di frame 6594 ("Kamu"), 6840 ("tertentu.").
const Line16: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 6483) return <Line16A frame={frame} />;
  if (frame < 6701) return <Line16B frame={frame} />;
  return <Line16C frame={frame} />;
};

const Line17A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[16];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={6881} lines={["OPEN-SOURCE"]} size={130} top={280} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={20} size={36}>
          BISA DIKEMBANGKAN SENDIRI
        </Pill>
      </div>
      <Cap slide={16} onCream={false} frame={frame} slice={[0, 14]} />
    </AbsoluteFill>
  );
};

const Line17B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 7075;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <WarningCard
        frame={frame}
        local={local}
        delay={10}
        title="TIDAK SEMUA REAL-TIME"
        lines={["DATA TIDAK SELALU REAL-TIME", "SEBAGIAN DIPERBARUI BERKALA"]}
        top={280}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 700,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36} red>
          JANGAN SALAH ANGGAP
        </Pill>
      </div>
      <Cap slide={16} onCream={false} frame={frame} slice={[14, 29]} />
    </AbsoluteFill>
  );
};

const Line17C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 7278;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <WarningCard
        frame={frame}
        local={local}
        delay={10}
        title="BUKAN NAVIGASI"
        lines={["SEBAGIAN DISIMULASI", "ATAU PERKIRAAN"]}
        top={280}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 700,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={30}>
          BUKAN SISTEM PEMANTAUAN RESMI
        </Pill>
      </div>
      <Cap slide={16} onCream={false} frame={frame} slice={[29, 43]} />
    </AbsoluteFill>
  );
};

// Line 17: 17A [7043,7260), 17B [7260,7471), 17C [7471,7715).
// Hard cut di frame 7260 ("salah"), 7471 ("disimulasikan,").
const Line17: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 7075) return <Line17A frame={frame} />;
  if (frame < 7278) return <Line17B frame={frame} />;
  return <Line17C frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* S7 CLOSING (krem L18-L20). 18A: 5 repository. 18B: rekap 5       */
/* manfaat. 18C: globe 3D. 19A: jangan cuma unggah kode. 19B:       */
/* lebih mudah. 20A: pertanyaan. 20B: follow newdev.                */
/* ---------------------------------------------------------------- */
const Line18A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[17];
  const pills = ["RECORDLY", "CLAUDE RED", "VOICESTUDIO", "OPEN CODE REVIEW", "GOD'S EYE VIEW"];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={7499} lines={["5 REPOSITORY"]} size={120} top={260} />
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 560,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 20,
        }}
      >
        {pills.map((p, i) => (
          <Pill key={p} frame={frame} local={local} delay={i * 8} size={34} onCream>
            {p}
          </Pill>
        ))}
      </div>
      <Cap slide={17} onCream frame={frame} slice={[0, 13]} />
    </AbsoluteFill>
  );
};

const Line18B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 7658;
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <CheckList
        frame={frame}
        local={local}
        items={["VIDEO DEMO", "AI CYBERSECURITY", "PENGOLAHAN SUARA", "CODE REVIEW OTOMATIS", "GLOBE 3D"]}
        onCream
        top={240}
      />
      <Cap slide={17} onCream frame={frame} slice={[13, 26]} />
    </AbsoluteFill>
  );
};

const Line18C: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: CREAM }}>
    <CreamArcs frame={frame} />
    <GrainLayer frame={frame} />
    <Header onCream frame={frame} />
    <Keyword frame={frame} startF={7823} lines={["GLOBE 3D"]} size={130} top={280} />
    <Globe frame={frame} size={360} top={470} />
    <Cap slide={17} onCream frame={frame} slice={[26, 35]} />
  </AbsoluteFill>
);

// Line 18: 18A [7715,7874), 18B [7874,8049), 18C [8049,8201).
// Hard cut di frame 7874 ("Mulai"), 8049 ("otomatis,").
const Line18: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 7658) return <Line18A frame={frame} />;
  if (frame < 7823) return <Line18B frame={frame} />;
  return <Line18C frame={frame} />;
};

const Line19A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[18];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={7976} lines={["JANGAN CUMA", "UNGGAH KODE"]} size={110} top={280} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 600 }}>
        <MockWindow title="github.com/explore">
          {(
            [
              ["JELAJAHI", "REPOSITORY LAIN"],
              ["COBA", "TOOLS BARU"],
            ] as [string, string][]
          ).map(([k, v], i) => (
            <div
              key={k}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: MONO,
                fontSize: 28,
                fontWeight: 500,
                color: WHITE,
                padding: "12px 0",
                borderBottom: "1px solid #2E2E2E",
                ...enterStyle(local, i * 10, 8),
              }}
            >
              <span style={{ color: GREY }}>{k}</span>
              <span style={{ color: RED, fontWeight: 700 }}>{v}</span>
            </div>
          ))}
        </MockWindow>
      </div>
      <Cap slide={18} onCream frame={frame} slice={[0, 12]} />
    </AbsoluteFill>
  );
};

const Line19B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 8149;
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={8149} lines={["LEBIH MUDAH"]} size={130} top={300} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={20} size={34} onCream>
          PEKERJAANMU JAUH LEBIH MUDAH
        </Pill>
      </div>
      <Cap slide={18} onCream frame={frame} slice={[12, 24]} />
    </AbsoluteFill>
  );
};

// Line 19: 19A [8201,8402), 19B [8402,8527). Hard cut di frame 8402
// ("karena").
const Line19: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 8149 ? <Line19A frame={frame} /> : <Line19B frame={frame} />;

const Line20A: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: CREAM }}>
    <CreamArcs frame={frame} />
    <GrainLayer frame={frame} />
    <Header onCream frame={frame} />
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 200,
        textAlign: "center",
        fontFamily: DISPLAY,
        fontSize: 600,
        lineHeight: 1,
        color: RED,
        opacity: 0.18,
      }}
    >
      ?
    </div>
    <Keyword frame={frame} startF={8304} lines={["MANA YANG", "PALING MENARIK?"]} size={100} top={420} />
    <Cap slide={19} onCream frame={frame} slice={[0, 11]} />
  </AbsoluteFill>
);

const Line20B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 8430;
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={8430} lines={["FOLLOW NEWDEV"]} size={120} top={300} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={20} size={36} onCream filled>
          TULIS DI KOLOM KOMENTAR
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 680,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={30} onCream>
          UNTUK INFORMASI TEKNOLOGI LAINNYA
        </Pill>
      </div>
      <Cap slide={19} onCream frame={frame} slice={[11, 23]} />
    </AbsoluteFill>
  );
};

// Line 20: 20A [8304,8430), 20B [8430,8640). Hard cut di frame 8430
// ("di").
const Line20: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 8430 ? <Line20A frame={frame} /> : <Line20B frame={frame} />;

/* ---------------------------------------------------------------- */
/* Transisi antar baris: pola TRANS EP 01-05 (14 frame, ease-out-    */
/* cubic): slide baru opacity 0 ke 1 + naik 16 px, slide lama naik   */
/* 90 px + fade out di bawahnya. Dipulihkan di EP 06 v2 atas         */
/* permintaan bill. Slide menerima `frame` sebagai prop supaya slide  */
/* lama bisa dirender beku selama transisi. Pecah di dalam baris     */
/* adalah hard cut (tanpa transisi), pola EP 07/09/11.               */
/* ---------------------------------------------------------------- */
const TRANS = 14;

export const Video46GithubRepos: React.FC = () => {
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
    if (i === 14) return <Line15 frame={f} />;
    if (i === 15) return <Line16 frame={f} />;
    if (i === 16) return <Line17 frame={f} />;
    if (i === 17) return <Line18 frame={f} />;
    if (i === 18) return <Line19 frame={f} />;
    return <Line20 frame={f} />;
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
