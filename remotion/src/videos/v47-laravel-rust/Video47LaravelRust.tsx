// "DiBalikLayarLaravelRust": format "Di Balik Layar" EP 12.
// Laravel Rust, framework web baru dari tim Laravel.
// Naskah bill 12 kalimat, 120 kata. 62,37 detik, 1871 frame @30fps.
// VO adalah file audio bill (bukan Alvar/Edge TTS), pace 120,0 kata/mnt
// (DALAM target 120-135). Timing kata HASIL WhisperX + forced alignment,
// captions47.ts (VERIFIKASI_OK kata per kata vs SCRIPT.md; token angka
// "1.774" dan "97" token tunggal).
// Gaya KOMBINASI EP 07 v4 (mockup UI animasi + efek ketik + checklist +
// count-up + pecah slide hard cut), TANPA pil bernomor dan TANPA pil
// akhir, TANPA efek distorsi. Acuan: Video46GithubRepos EP 11 (FORMAT.md
// it-ep11-repos). JANGAN salin mentah: video ini 1 topik, 12 kalimat,
// struktur slide beda.
// Palet hanya 4 warna: hitam pekat #0D0D0D, krem kertas #F2EAD8,
// putih/abu-abu, merah terang #E5484D. Dua latar sebagai tanda baca:
// krem = hook/penutup, hitam = narasi.
// Tipografi 3 tingkat: konteks kecil abu-abu Poppins, isi besar Anton
// 76px, kata kunci statis merah Anton 90-180px + underline coretan.
// Caption karaoke verbatim per kalimat: kata pop sinkron VO (timing kata
// WhisperX), kata yang sedang dibaca berwarna ORANYE #F97316, hanya
// kalimat aktif yang tampil. Satu efek teks ketik: baris kode
// `laravel new example-app --rust` (S4).
// Transisi antar kalimat TRANS EP 01-05 (14 frame). Pecah hard cut di
// dalam kalimat panjang (pola EP 07/09/11): tiap irisan kata tampil di
// slide sendiri supaya tidak ada satu slide statis yang terlalu lama.
// STRUKTUR ANTI TUMPAH (pelajaran EP 10 v1/v2, 9 sub-slide cacat):
// SEMUA visual di zona atas (y 210-950), caption SELALU di zona bawah
// (top 980, maks 5 baris, bawah y=1458), tidak ada elemen di bawah
// caption. Jadi caption yang tumbuh saat kata terakhir pop tidak
// mungkin menabrak apa pun. Audit tiap irisan di audit47.py.
// Semua diagram dari div/SVG, tanpa prop GLB, tanpa karakter, tanpa
// logo tempel (logo "newdev" tengah ditempel belakangan pakai
// ffmpeg). Zona aman bawah 400 px kosong (konten berakhir y=1458).
// FAKTA yang dipakai (sudah terverifikasi, RESEARCH.md 3 Des 2026):
// Laravel Rust beta 1 Des 2026, tim Laravel (Taylor Otwell), MIT,
// dokumentasi laravel.com/rust, install `laravel new example-app
// --rust`, dibangun di atas Axum dan Tokio, async end-to-end, fitur
// routing/middleware/auth/ORM/migrasi/queue/mail/Inertia; benchmark
// resmi Laravel 1.774 vs 97 req/dtk (18x, jendela 10 dtk terbaik, API
// read-only, instance 4 GB sama); caveat vendor + aplikasi kecil
// read-only; stabil ~6-8 minggu; Laravel PHP tetap dikembangkan
// paralel. JANGAN karang fitur; mockup browser hanya menampilkan
// nama/URL/fakta ASLI, bukan UI palsu aplikasi.
// Acuan prop anatomy-mesin-benchmark.md: dua menara (Rust tinggi, PHP
// pendek) = diagram batang S7, dial 0-1.774 + readout = count-up S7,
// batang perbandingan = pola batang S7, roda penghitung = angka "1.774".
// Acuan hairline benchmark-bars: 2 batang (Rust 18 titik, PHP 1 titik)
// = diagram batang S7.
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
import { CAPTIONS, type KaraokeWord } from "./captions47";

const FPS = 30;
const BLACK = "#0D0D0D";
const CREAM = "#F2EAD8";
const PAPER = "#FBF6EA";
const WHITE = "#FFFFFF";
const GREY = "#9A938A";
const GREY_DARK = "#6E675C";
const RED = "#E5484D";
const ORANGE = "#F97316";
const GREEN = "#3FA34D";
const DISPLAY = "'Anton', 'Arial Narrow', sans-serif";
const SANS = "'Poppins', Arial, Helvetica, sans-serif";
const MONO = "'JetBrains Mono', Menlo, Consolas, monospace";

// Batas kalimat (frame): penempatan VO 0,00 / 3,83 / 6,03 / 8,20 /
// 14,52 / 24,48 / 30,61 / 42,45 / 48,84 / 52,02 / 55,76 / 58,92 dtk.
// Durasi total 1871 frame (62,37 dtk). Kata terakhir "bagaimana?"
// berakhir 59,96 dtk, tail hening 2,40 dtk (pola EP 07).
const SLIDES = [0, 115, 181, 246, 436, 734, 918, 1274, 1465, 1561, 1673, 1768];
const slideIndex = (frame: number): number => {
  if (frame < 115) return 0;
  if (frame < 181) return 1;
  if (frame < 246) return 2;
  if (frame < 436) return 3;
  if (frame < 734) return 4;
  if (frame < 918) return 5;
  if (frame < 1274) return 6;
  if (frame < 1465) return 7;
  if (frame < 1561) return 8;
  if (frame < 1673) return 9;
  if (frame < 1768) return 10;
  return 11;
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
        EP 12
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

// Satu kata kinetik: pop saat waktunya tiba, lalu diam. Kata yang sedang
// dibaca berwarna oranye (karaoke), lalu kembali ke warna dasar.
type Role = "body" | "ctx" | "key";

const Word: React.FC<{
  word: KaraokeWord;
  role: Role;
  onCream: boolean;
  frame: number;
  breatheKey?: boolean;
}> = ({ word, role, onCream, frame, breatheKey }) => {
  const startF = Math.round(word.start * FPS);
  const endF = Math.round(word.end * FPS);
  const text = word.t.trim();
  const active = frame >= startF && frame < endF;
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
            color: active ? ORANGE : onCream ? BLACK : WHITE,
            display: "inline-block",
          };
  const u = interpolate(frame - startF - 8, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <span style={{ ...base, ...style }}>
      {text}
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
const WordFlow: React.FC<{
  slide: number;
  roles: Role[];
  onCream: boolean;
  frame: number;
  slice?: [number, number];
  breathe?: (boolean | undefined)[];
}> = ({ slide, roles, onCream, frame, slice, breathe }) => {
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
// tidak pernah menabrak apa pun. Lihat audit47.py.
const Cap: React.FC<{
  slide: number;
  onCream: boolean;
  frame: number;
  slice: [number, number];
}> = ({ slide, onCream, frame, slice }) => (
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

// Daftar checklist vertikal: item masuk satu per satu. `delays` opsional:
// kalau diisi, tiap item masuk mengikuti timing kata VO-nya sendiri.
const CheckList: React.FC<{
  frame: number;
  local: number;
  items: string[];
  onCream?: boolean;
  top: number;
  size?: number;
  delays?: number[];
}> = ({ frame, local, items, onCream, top, size, delays }) => (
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
        delay={delays ? delays[i] : i * 12}
        label={label}
        onCream={onCream}
        size={size}
      />
    ))}
  </div>
);

// Pil count-up: angka 0 ke target dalam 45 frame, lalu diam. Angka
// diformat gaya Indonesia (1.774, bukan 1774).
const CountUp: React.FC<{
  frame: number;
  startF: number;
  target: number;
  label: string;
  dur?: number;
}> = ({ frame, startF, target, label, dur = 45 }) => {
  const n = Math.round(
    interpolate(frame, [startF, startF + dur], [0, target], {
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
      {n.toLocaleString("id-ID")} {label}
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

// Mockup browser: judul URL + baris fakta (label mono kiri, nilai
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

// Baris kode dengan efek typing: karakter muncul satu per satu selama
// 45 frame, lalu kursor berkedip. Satu-satunya baris kode di video:
// `laravel new example-app --rust` (RESEARCH.md, perintah install).
const TypeCode: React.FC<{
  local: number;
  delay: number;
  code: string;
  frame: number;
}> = ({ local, delay, code, frame }) => {
  const shown = Math.floor(
    interpolate(local - delay, [0, 45], [0, code.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }),
  );
  const cursor = breathe(frame, 30) > 0.5;
  return (
    <div
      style={{
        fontFamily: MONO,
        fontSize: 30,
        fontWeight: 500,
        color: WHITE,
        lineHeight: 1.5,
        wordBreak: "break-all",
      }}
    >
      <span style={{ color: GREEN }}>$ </span>
      {code.slice(0, shown)}
      <span
        style={{
          display: "inline-block",
          width: 16,
          height: 34,
          backgroundColor: cursor ? RED : "transparent",
          verticalAlign: "middle",
          marginLeft: 4,
        }}
      />
    </div>
  );
};

// Diagram batang benchmark S7 (acuan anatomy-mesin-benchmark.md dan
// hairline benchmark-bars): batang Rust tumbuh ke 480 px, batang PHP
// ke 60 px. Kolom PHP memudar masuk saat kata "97" diucapkan (f1168).
// Di 7B (`solo`) hanya kolom Rust yang dirender, di tengah, supaya
// separuh kanan frame tidak kosong sebelum kolom PHP muncul.
const BenchmarkBars: React.FC<{ frame: number; solo?: boolean }> = ({ frame, solo }) => {
  const rustH = interpolate(frame, [1019, 1049], [0, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const phpH = interpolate(frame, [1168, 1198], [0, 60], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const phpIn = interpolate(frame, [1168, 1180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const bar = (h: number, bg: string): React.CSSProperties => ({
    width: 260,
    height: Math.max(0, h),
    backgroundColor: bg,
    borderRadius: "14px 14px 0 0",
    boxShadow: bg === RED ? "0 0 30px rgba(229,72,77,0.45)" : "none",
  });
  const label: React.CSSProperties = {
    fontFamily: DISPLAY,
    fontSize: 40,
    letterSpacing: 1,
    color: WHITE,
    textAlign: "center",
    marginTop: 16,
  };
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 230,
        height: 620,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        gap: 120,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ marginBottom: 18 }}>
          <CountUp frame={frame} startF={1019} target={1774} label="req/detik" />
        </div>
        <div style={bar(rustH, RED)} />
        <div style={label}>LARAVEL RUST</div>
      </div>
      {!solo && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: phpIn,
          }}
        >
          <div style={{ marginBottom: 18 }}>
            <CountUp frame={frame} startF={1168} target={97} label="req/detik" dur={30} />
          </div>
          <div style={bar(phpH, GREY)} />
          <div style={label}>LARAVEL PHP</div>
        </div>
      )}
    </div>
  );
};

// Line 1: 1A [0,115). Hook: "Bayangkan Laravel, tetapi bukan
// menggunakan PHP." Keyword BUKAN PHP + mockup bayangan.
const Line1A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[0];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={3} lines={["BUKAN PHP"]} size={150} top={250} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 560 }}>
        <MockWindow title="bayangkan">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 500,
              color: WHITE,
              padding: "12px 0",
              borderBottom: "1px solid #2E2E2E",
              ...enterStyle(local, 30, 8),
            }}
          >
            <span style={{ color: GREY }}>FRAMEWORK</span>
            <span style={{ color: RED, fontWeight: 700 }}>Laravel</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 500,
              color: WHITE,
              padding: "12px 0",
              ...enterStyle(local, 50, 8),
            }}
          >
            <span style={{ color: GREY }}>BAHASA</span>
            <span style={{ color: RED, fontWeight: 700 }}>bukan PHP</span>
          </div>
        </MockWindow>
      </div>
      <Cap slide={0} onCream frame={frame} slice={[0, 6]} />
    </AbsoluteFill>
  );
};

const Line1: React.FC<{ frame: number }> = ({ frame }) => <Line1A frame={frame} />;

// Line 2: 2A [115,181). "Kali ini menggunakan Rust!" Keyword RUST!
// + dua pil LARAVEL dan RUST.
const Line2A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[1];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={153} lines={["RUST!"]} size={180} top={260} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 580,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Pill frame={frame} local={local} delay={10} size={40} onCream>
          LARAVEL
        </Pill>
        <span
          style={{
            fontFamily: DISPLAY,
            fontSize: 64,
            color: RED,
            ...enterStyle(local, 30, 10),
          }}
        >
          +
        </span>
        <Pill frame={frame} local={local} delay={40} size={40} onCream filled>
          RUST
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={780} x1={940} y1={780} n={3} color={BLACK} />
      <Cap slide={1} onCream frame={frame} slice={[0, 4]} />
    </AbsoluteFill>
  );
};

const Line2: React.FC<{ frame: number }> = ({ frame }) => <Line2A frame={frame} />;

// Line 3: 3A [181,246). "Kenalkan, Laravel Rust." Mockup browser
// laravel.com/rust: beta, tim, lisensi (RESEARCH.md).
const Line3A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[2];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={181} lines={["LARAVEL RUST"]} size={120} top={240} />
      <RepoMock
        frame={frame}
        local={local}
        url="laravel.com/rust"
        rows={[
          ["BETA", "1 DES 2026"],
          ["TIM", "LARAVEL"],
          ["LISENSI", "MIT"],
        ]}
        top={520}
      />
      <Cap slide={2} onCream={false} frame={frame} slice={[0, 3]} />
    </AbsoluteFill>
  );
};

const Line3: React.FC<{ frame: number }> = ({ frame }) => <Line3A frame={frame} />;

// Line 4: 4A [246,320), 4B [320,436). Hard cut di frame 320 ("yang").
// 4A: typing perintah install. 4B: ekosistem, pil Axum/Tokio/async.
const Line4A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[3];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 300 }}>
        <MockWindow title="terminal">
          <TypeCode
            local={local}
            delay={10}
            code="laravel new example-app --rust"
            frame={frame}
          />
        </MockWindow>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 620,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36}>
          BARU DARI TIM LARAVEL
        </Pill>
      </div>
      <Cap slide={3} onCream={false} frame={frame} slice={[0, 6]} />
    </AbsoluteFill>
  );
};

const Line4B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 320;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={320} lines={["EKOSISTEM"]} size={130} top={240} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          display: "flex",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <Pill frame={frame} local={local} delay={10} size={36}>
          AXUM
        </Pill>
        <Pill frame={frame} local={local} delay={30} size={36}>
          TOKIO
        </Pill>
        <Pill frame={frame} local={local} delay={50} size={36} red>
          ASYNC
        </Pill>
      </div>
      <Cap slide={3} onCream={false} frame={frame} slice={[6, 14]} />
    </AbsoluteFill>
  );
};

const Line4: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 320 ? <Line4A frame={frame} /> : <Line4B frame={frame} />;

// Line 5: 5A [436,545), 5B [545,610), 5C [610,734). Hard cut di frame
// 545 ("mulai") dan 610 ("authentication,"). Checklist 5 fitur, tiap
// item masuk mengikuti timing kata VO-nya.
const Line5A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[4];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={436} lines={["FITUR", "FAMILIAR"]} size={120} top={260} />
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
          UNTUK DEVELOPER
        </Pill>
      </div>
      <Cap slide={4} onCream={false} frame={frame} slice={[0, 9]} />
    </AbsoluteFill>
  );
};

const Line5B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 545;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CheckList
        frame={frame}
        local={local}
        items={["ROUTING", "ORM"]}
        top={300}
        delays={[18, 39]}
      />
      <Cap slide={4} onCream={false} frame={frame} slice={[9, 13]} />
    </AbsoluteFill>
  );
};

const Line5C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 610;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CheckList
        frame={frame}
        local={local}
        items={[
          "ROUTING",
          "ORM",
          "AUTHENTICATION",
          "DATABASE MIGRATION",
          "BACKGROUND JOBS",
        ]}
        top={240}
        delays={[0, 0, 0, 35, 84]}
      />
      <Cap slide={4} onCream={false} frame={frame} slice={[13, 19]} />
    </AbsoluteFill>
  );
};

const Line5: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 545) return <Line5A frame={frame} />;
  if (frame < 610) return <Line5B frame={frame} />;
  return <Line5C frame={frame} />;
};

// Line 6: 6A [734,801), 6B [801,918). Hard cut di frame 801 ("untuk").
// Kalimat 13 kata dipecah supaya caption maks 3 baris per irisan
// (satu slide penuh = 5 baris, bawah y=1469, di atas batas aman 1458).
// 6A: keyword MENARIKNYA. 6B: keyword FULL-STACK + pil PERFORMA TINGGI.
const Line6A: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: BLACK }}>
    <BlackArcs frame={frame} />
    <GrainLayer frame={frame} dark />
    <Header onCream={false} frame={frame} />
    <Keyword frame={frame} startF={734} lines={["MENARIKNYA"]} size={140} top={280} />
    <Dots frame={frame} x0={140} y0={640} x1={940} y1={640} n={3} />
    <Cap slide={5} onCream={false} frame={frame} slice={[0, 5]} />
  </AbsoluteFill>
);

const Line6B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 801;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={844} lines={["FULL-STACK"]} size={140} top={260} />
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
        <Pill frame={frame} local={local} delay={69} size={40} filled>
          PERFORMA TINGGI
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={760} x1={940} y1={760} n={3} />
      <Cap slide={5} onCream={false} frame={frame} slice={[5, 13]} />
    </AbsoluteFill>
  );
};

const Line6: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 801 ? <Line6A frame={frame} /> : <Line6B frame={frame} />;

// Line 7: 7A [918,1019), 7B [1019,1168), 7C [1168,1274). HERO
// BENCHMARK. Hard cut di frame 1019 ("1.774") dan 1168 ("97").
// 7A: keyword + sumber. 7B: batang Rust tumbuh + count-up 1.774.
// 7C: batang PHP + count-up 97 + pil 18x.
const Line7A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[6];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={918} lines={["BENCHMARK"]} size={140} top={260} />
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
          RESMI LARAVEL
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 700,
          textAlign: "center",
          fontFamily: SANS,
          fontSize: 30,
          fontWeight: 600,
          color: GREY,
          ...enterStyle(local, 40, 10),
        }}
      >
        Sumber: blog Laravel, 1 Des 2026
      </div>
      <Cap slide={6} onCream={false} frame={frame} slice={[0, 8]} />
    </AbsoluteFill>
  );
};

const Line7B: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: BLACK }}>
    <BlackArcs frame={frame} />
    <GrainLayer frame={frame} dark />
    <Header onCream={false} frame={frame} />
    <BenchmarkBars frame={frame} solo />
    <Cap slide={6} onCream={false} frame={frame} slice={[8, 16]} />
  </AbsoluteFill>
);

const Line7C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1168;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <BenchmarkBars frame={frame} />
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
        <Pill frame={frame} local={local} delay={60} size={36} filled>
          18x LEBIH CEPAT
        </Pill>
      </div>
      <Cap slide={6} onCream={false} frame={frame} slice={[16, 24]} />
    </AbsoluteFill>
  );
};

const Line7: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 1019) return <Line7A frame={frame} />;
  if (frame < 1168) return <Line7B frame={frame} />;
  return <Line7C frame={frame} />;
};

// Line 8: 8A [1274,1465). Caveat: hasil benchmark bisa berbeda
// tergantung konfigurasi dan kebutuhan aplikasi.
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
        lines={[
          "Hasil benchmark bisa berbeda",
          "tergantung konfigurasi dan",
          "kebutuhan aplikasi.",
        ]}
        top={300}
      />
      <Cap slide={7} onCream={false} frame={frame} slice={[0, 12]} />
    </AbsoluteFill>
  );
};

const Line8: React.FC<{ frame: number }> = ({ frame }) => <Line8A frame={frame} />;

// Line 9: 9A [1465,1561). Beta: pill BETA + stabil ~6-8 minggu.
const Line9A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[8];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={1465} lines={["BETA"]} size={170} top={260} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 580,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={30} size={38} filled>
          STABIL ~6-8 MINGGU
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 720,
          textAlign: "center",
          fontFamily: SANS,
          fontSize: 30,
          fontWeight: 600,
          color: GREY,
          ...enterStyle(local, 50, 10),
        }}
      >
        API dan konfigurasi bisa berubah sebelum 1.0
      </div>
      <Cap slide={8} onCream={false} frame={frame} slice={[0, 8]} />
    </AbsoluteFill>
  );
};

const Line9: React.FC<{ frame: number }> = ({ frame }) => <Line9A frame={frame} />;

// Line 10: 10A [1561,1673). Closing krem: "?" besar + "ERA BARU?"
const Line10A: React.FC<{ frame: number }> = ({ frame }) => (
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
    <Keyword frame={frame} startF={1561} lines={["ERA BARU?"]} size={130} top={420} />
    <Cap slide={9} onCream frame={frame} slice={[0, 7]} />
  </AbsoluteFill>
);

const Line10: React.FC<{ frame: number }> = ({ frame }) => <Line10A frame={frame} />;

// Line 11: 11A [1673,1768). "Atau PHP tetap menjadi pilihan utama
// developer?"
const Line11A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[10];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={1673} lines={["PHP TETAP?"]} size={130} top={300} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 580,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={30} size={36} onCream>
          PILIHAN UTAMA DEVELOPER
        </Pill>
      </div>
      <Cap slide={10} onCream frame={frame} slice={[0, 7]} />
    </AbsoluteFill>
  );
};

const Line11: React.FC<{ frame: number }> = ({ frame }) => <Line11A frame={frame} />;

// Line 12: 12A [1768,1871). "Menurut kamu, bagaimana?" Tanda "?"
// besar berdenyut selama tail 2,40 dtk (pola EP 07).
const Line12A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[11];
  const pulse = 1 + 0.04 * breathe(frame, 75);
  return (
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
          opacity: 0.25,
          transform: `scale(${pulse.toFixed(3)})`,
        }}
      >
        ?
      </div>
      <Keyword frame={frame} startF={1768} lines={["MENURUT KAMU?"]} size={110} top={420} />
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
        <Pill frame={frame} local={local} delay={30} size={36} onCream filled>
          TULIS DI KOLOM KOMENTAR
        </Pill>
      </div>
      <Cap slide={11} onCream frame={frame} slice={[0, 3]} />
    </AbsoluteFill>
  );
};

const Line12: React.FC<{ frame: number }> = ({ frame }) => <Line12A frame={frame} />;

/* ---------------------------------------------------------------- */
/* Transisi antar kalimat: pola TRANS EP 01-05 (14 frame, ease-out-  */
/* cubic): slide baru opacity 0 ke 1 + naik 16 px, slide lama naik   */
/* 90 px + fade out di bawahnya. Slide menerima `frame` sebagai prop */
/* supaya slide lama bisa dirender beku selama transisi. Pecah di    */
/* dalam kalimat adalah hard cut (tanpa transisi), pola EP 07/09/11. */
/* ---------------------------------------------------------------- */
const TRANS = 14;

export const Video47LaravelRust: React.FC = () => {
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
    return <Line12 frame={f} />;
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
