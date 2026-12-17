// "DiBalikLayarForma": format "Di Balik Layar" EP 13.
// Forma, engine 3D modeling Rust untuk AI Agent.
// Naskah bill 10 kalimat, 131 kata. 60,27 detik, 1808 frame @30fps.
// VO adalah file audio bill (bukan Alvar/Edge TTS), pace 135,7 kata/mnt
// (SEDIKIT DI ATAS target 120-135; dicatat, bukan diperbaiki). Timing kata
// HASIL WhisperX + forced alignment, captions48.ts (VERIFIKASI_OK kata per
// kata vs SCRIPT.md; token angka "1,7", "0,8", "77" token tunggal; kata
// pertama "Pernah" 0,00-0,22 dipastikan forced alignment).
// Gaya KOMBINASI EP 07 v4 (screenshot repo asli + mockup UI animasi +
// efek ketik + checklist + count-up + pecah slide hard cut), TANPA pil
// bernomor dan TANPA pil akhir, TANPA efek distorsi. Acuan:
// Video47LaravelRust EP 12 (FORMAT.md it-ep12-laravel-rust). JANGAN salin
// mentah: video ini 1 topik, 10 kalimat, visual utamanya screenshot repo
// asli github.com/wrong-nebula/forma (ditangkap 3 Des 2026 20:20-20:24 WIB,
// lihat assets/screenshots/README.md).
// Palet hanya 4 warna: hitam pekat #0D0D0D, krem kertas #F2EAD8,
// putih/abu-abu, merah terang #E5484D. Dua latar sebagai tanda baca:
// krem = hook/penutup, hitam = narasi.
// Tipografi 3 tingkat: konteks kecil abu-abu Poppins, isi besar Anton
// 76px, kata kunci statis merah Anton 110-180px + underline coretan.
// Caption karaoke verbatim per kalimat: kata pop sinkron VO (timing kata
// WhisperX), kata yang sedang dibaca berwarna ORANYE #F97316, hanya
// kalimat aktif yang tampil. Satu efek teks ketik: baris kode
// `npx -y forma-3d eval` (S7).
// Transisi antar kalimat TRANS EP 01-05 (14 frame). Pecah hard cut di
// dalam kalimat panjang (pola EP 07/09/11/12): tiap irisan kata tampil di
// slide sendiri supaya tidak ada satu slide statis yang terlalu lama.
// STRUKTUR ANTI TUMPAH (pelajaran EP 10 v1/v2, 9 sub-slide cacat):
// SEMUA visual di zona atas (y 210-950), caption SELALU di zona bawah
// (top 980, maks 5 baris, bawah y=1458), tidak ada elemen di bawah
// caption. Jadi caption yang tumbuh saat kata terakhir pop tidak
// mungkin menabrak apa pun. Audit tiap irisan di audit48.py.
// Screenshot dimuat sebagai aset lokal dari public/v48-forma/ lewat
// staticFile/Img (pola aset lokal studio, mis. v08). Semua screenshot
// adalah tangkapan ASLI halaman GitHub repo, di-crop ke area relevan
// (satu baris tabel, satu blok kode, satu panel) supaya teks tetap
// terbaca, BUKAN gambar utuh diperkecil. Bingkai tiap screenshot seperti
// jendela browser dengan label URL github.com/wrong-nebula/forma.
// Semua diagram dari div/SVG, tanpa prop GLB, tanpa karakter, tanpa
// logo tempel (logo "newdev" tengah ditempel belakangan pakai
// ffmpeg). Zona aman bawah 400 px kosong (konten berakhir y=1458).
// FAKTA yang dipakai (sudah terverifikasi, RESEARCH.md 3 Des 2026):
// repo wrong-nebula/forma, publik, dibuat 2 Des 2026, lisensi GPL-3.0,
// binary native ~1,7 MB, WASM ~0,8 MB, benchmark README Cold-Start Eval
// + GLB Export 1.306,8 ms (Blender 5.3 bpy) vs 16,9 ms (Forma) =
// ~77x-89x lebih cepat, binary ~530x lebih kecil dari Blender 953 MB,
// MCP server 4 tool (eval, inspect, tx, export), 789 token, fitur
// Forma-Pipe, boolean manifold, renderer 4-view tanpa GPU (~4 ms),
// export GLB/OBJ/STL/STEP/3MF/SVG/PNG. PERINGATAN: hero banner menulis
// "1.2 MB" (binary musl statis); naskah memakai angka README 1,7/0,8,
// sudah benar, JANGAN diubah. Di video JANGAN tulis angka star eksak;
// pakai "3,1rb star" sesuai screenshot. JANGAN karang fitur; mockup
// browser hanya menampilkan nama/URL/fakta ASLI, bukan UI palsu aplikasi.
// Acuan prop anatomy-mesin-forma.md: corong MCP + pipa Forma-Pipe +
// kernel boolean = alur S7, kernel 3 segmen = menara utama S4/S5,
// renderer 4 kubus = ShotWindow quad-views S6B, tiga kotak export =
// checklist EXPORT GLB/STL/OBJ S6C, dial 0-1,7 MB = count-up desimal S5B.
// Acuan hairline forma-benchmark-bars: 2 batang waktu (Blender tinggi
// 48 dengan 13 titik, Forma pendek 12 dengan 1 titik) = diagram batang
// waktu S8B.
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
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
import { CAPTIONS, type KaraokeWord } from "./captions48";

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

// Batas kalimat (frame): penempatan VO 0,00 / 5,53 / 7,03 / 11,82 /
// 16,52 / 24,02 / 33,95 / 41,82 / 49,84 / 53,35 dtk.
// Durasi total 1808 frame (60,27 dtk). Kata terakhir "Forma."
// berakhir 57,88 dtk, tail hening 2,40 dtk (pola EP 07).
const SLIDES = [0, 166, 211, 355, 496, 721, 1019, 1255, 1495, 1601];
const slideIndex = (frame: number): number => {
  if (frame < 166) return 0;
  if (frame < 211) return 1;
  if (frame < 355) return 2;
  if (frame < 496) return 3;
  if (frame < 721) return 4;
  if (frame < 1019) return 5;
  if (frame < 1255) return 6;
  if (frame < 1495) return 7;
  if (frame < 1601) return 8;
  return 9;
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
        EP 13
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
// tidak pernah menabrak apa pun. Lihat audit48.py.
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
  mono?: boolean;
  style?: React.CSSProperties;
}> = ({ frame, local, delay, children, red, filled, size = 36, onCream, mono, style }) => (
  <div
    style={{
      border: `2px solid ${red ? RED : onCream ? BLACK : WHITE}`,
      background: filled ? RED : "transparent",
      borderRadius: 999,
      padding: "16px 30px",
      fontFamily: mono ? MONO : DISPLAY,
      fontSize: size,
      letterSpacing: mono ? 0 : 1,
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

// Count-up desimal: angka 0 ke target (satu desimal, format id-ID:
// "1,7", bukan "1.7") dalam 45 frame, lalu diam. Dipakai S5B.
const CountUpDec: React.FC<{
  frame: number;
  startF: number;
  target: number;
  unit: string;
  label: string;
  dur?: number;
}> = ({ frame, startF, target, unit, label, dur = 45 }) => {
  const v = interpolate(frame, [startF, startF + dur], [0, target], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const st = enterPopStyle(frame - startF, 0, frame, 0, 12);
  return (
    <div
      style={{
        opacity: st.opacity,
        transform: st.transform,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontFamily: DISPLAY,
          fontSize: 130,
          lineHeight: 1,
          letterSpacing: 1,
          color: RED,
        }}
      >
        {v.toLocaleString("id-ID", {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })}{" "}
        {unit}
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: SANS,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 3,
          color: GREY,
        }}
      >
        {label}
      </div>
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

// Baris kode dengan efek typing: karakter muncul satu per satu selama
// 45 frame, lalu kursor berkedip. Satu-satunya baris kode di video:
// `npx -y forma-3d eval` (quickstart README, Option 1).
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

// Jendela screenshot: bingkai seperti jendela browser (tiga titik +
// label URL) dengan satu gambar crop tangkapan ASLI halaman GitHub.
// `imgH` adalah tinggi area gambar pada lebar `width` (crop sudah
// dipotong ke aspek itu, jadi objectFit cover tidak memotong lagi).
const ShotWindow: React.FC<{
  frame: number;
  local: number;
  delay?: number;
  title: string;
  src: string;
  width: number;
  imgH: number;
  top: number;
  center?: boolean;
}> = ({ frame, local, delay = 0, title, src, width, imgH, top, center }) => {
  const st = enterPopStyle(local, delay, frame, 0, 14);
  return (
    <div
      style={{
        position: "absolute",
        left: center ? Math.round((1080 - width) / 2) : 72,
        top,
        width,
        backgroundColor: "#1E1A16",
        border: "3px solid #3A332C",
        borderRadius: 18,
        overflow: "hidden",
        opacity: st.opacity,
        transform: st.transform,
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
      </div>
      <Img
        src={staticFile(src)}
        style={{ width: "100%", height: imgH, objectFit: "cover", display: "block" }}
      />
    </div>
  );
};

// Label konteks kecil abu-abu di atas visual (satu baris, Poppins).
const CtxLabel: React.FC<{
  frame: number;
  local: number;
  delay: number;
  top: number;
  children: React.ReactNode;
}> = ({ frame, local, delay, top, children }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      top,
      textAlign: "center",
      fontFamily: SANS,
      fontSize: 30,
      fontWeight: 600,
      letterSpacing: 2,
      color: GREY,
      ...enterStyle(local, delay, 10),
    }}
  >
    {children}
  </div>
);

// Diagram batang horizontal: dua baris (label, batang, nilai). Batang
// tumbuh dari 0 ke `frac` dari lebar trek dalam 30 frame. Nilai minimum
// 10 px supaya batang yang sangat kecil tetap kelihatan (acuan hairline
// forma-benchmark-bars: Blender tinggi, Forma pendek).
const SizeBars: React.FC<{
  frame: number;
  startF: number;
  top: number;
  rows: { label: string; value: string; frac: number; color: string }[];
}> = ({ frame, startF, top, rows }) => {
  const trackW = 400;
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top,
        display: "flex",
        flexDirection: "column",
        gap: 22,
      }}
    >
      {rows.map((row, i) => {
        const w = Math.max(
          10,
          interpolate(frame, [startF + i * 12, startF + i * 12 + 30], [0, row.frac * trackW], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }),
        );
        return (
          <div
            key={row.label}
            style={{ display: "flex", alignItems: "center", gap: 16 }}
          >
            <span
              style={{
                width: 190,
                textAlign: "right",
                fontFamily: MONO,
                fontSize: 26,
                fontWeight: 700,
                color: WHITE,
              }}
            >
              {row.label}
            </span>
            <span
              style={{
                width: trackW,
                height: 44,
                backgroundColor: "#2A2622",
                borderRadius: 8,
                overflow: "hidden",
              }}
            >
              <span
                style={{
                  display: "block",
                  width: w,
                  height: 44,
                  backgroundColor: row.color,
                  borderRadius: 8,
                  boxShadow:
                    row.color === RED ? "0 0 22px rgba(229,72,77,0.45)" : "none",
                }}
              />
            </span>
            <span
              style={{
                fontFamily: DISPLAY,
                fontSize: 34,
                letterSpacing: 1,
                color: row.color === RED ? RED : WHITE,
                whiteSpace: "nowrap",
              }}
            >
              {row.value}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// Kartu link penutup: URL mono di dalam kartu merah berdenyut selama
// tail 2,40 dtk (pola EP 07 diadaptasi dari "?" besar ke kartu link,
// karena penutup ini BUKAN pertanyaan).
const LinkCard: React.FC<{
  frame: number;
  local: number;
  delay: number;
  top: number;
}> = ({ frame, local, delay, top }) => {
  const st = enterPopStyle(local, delay, frame, 0, 14);
  const pulse = 1 + 0.03 * breathe(frame, 75);
  const glow = breathe(frame, 75);
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top,
        backgroundColor: PAPER,
        border: `3px solid ${RED}`,
        borderRadius: 18,
        padding: "30px 32px",
        boxSizing: "border-box",
        textAlign: "center",
        opacity: st.opacity,
        transform: `translateY(${((1 - (st.opacity as number)) * 14).toFixed(1)}px) scale(${pulse.toFixed(3)})`,
        boxShadow: `0 0 ${(14 + 16 * glow).toFixed(0)}px rgba(229,72,77,${(0.25 + 0.3 * glow).toFixed(2)})`,
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontSize: 34,
          fontWeight: 700,
          color: BLACK,
        }}
      >
        github.com/wrong-nebula/forma
      </div>
    </div>
  );
};

// Line 1: 1A [0,86), 1B [86,166). Hard cut di frame 86 ("tanpa").
// 1A: keyword AI BIKIN 3D? + hero banner utuh (Blender vs Forma).
// 1B: keyword TANPA BLENDER? + crop panel Blender (953 MB, 1.307 ms).
const Line1A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[0];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={3} lines={["AI BIKIN 3D?"]} size={120} top={200} />
      <ShotWindow
        frame={frame}
        local={local}
        delay={10}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/hero.png"
        width={936}
        imgH={527}
        top={350}
      />
      <Cap slide={0} onCream frame={frame} slice={[0, 7]} />
    </AbsoluteFill>
  );
};

const Line1B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 86;
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={86} lines={["TANPA BLENDER?"]} size={120} top={200} />
      <ShotWindow
        frame={frame}
        local={local}
        delay={10}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/hero-blender.png"
        width={936}
        imgH={405}
        top={350}
      />
      <Dots frame={frame} x0={140} y0={880} x1={940} y1={880} n={3} color={BLACK} />
      <Cap slide={0} onCream frame={frame} slice={[7, 13]} />
    </AbsoluteFill>
  );
};

const Line1: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 86 ? <Line1A frame={frame} /> : <Line1B frame={frame} />;

// Line 2: 2A [166,211). "Kenalkan, Forma." Keyword dua baris +
// strip judul repo + strip Star 3,1rb / Fork 244 (screenshot asli).
const Line2A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[1];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={166} lines={["KENALKAN,", "FORMA."]} size={130} top={210} />
      <ShotWindow
        frame={frame}
        local={local}
        delay={12}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/header-title.png"
        width={936}
        imgH={146}
        top={510}
      />
      <ShotWindow
        frame={frame}
        local={local}
        delay={25}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/header-stars.png"
        width={936}
        imgH={141}
        top={735}
      />
      <Cap slide={1} onCream frame={frame} slice={[0, 2]} />
    </AbsoluteFill>
  );
};

const Line2: React.FC<{ frame: number }> = ({ frame }) => <Line2A frame={frame} />;

// Line 3: 3A [211,279), 3B [279,355). Hard cut di frame 279
// ("menggunakan"). 3A: keyword OPEN-SOURCE + strip judul repo + pil
// link. 3B: crop About (deskripsi + topik + GPL-3.0).
const Line3A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[2];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={211} lines={["OPEN-SOURCE"]} size={120} top={230} />
      <ShotWindow
        frame={frame}
        local={local}
        delay={20}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/header-title.png"
        width={936}
        imgH={146}
        top={480}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 730,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={30} mono>
          github.com/wrong-nebula/forma
        </Pill>
      </div>
      <Cap slide={2} onCream={false} frame={frame} slice={[0, 5]} />
    </AbsoluteFill>
  );
};

const Line3B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 279;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <ShotWindow
        frame={frame}
        local={local}
        delay={10}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/about-crop.png"
        width={560}
        imgH={622}
        top={210}
        center
      />
      <Dots frame={frame} x0={140} y0={915} x1={940} y1={915} n={3} />
      <Cap slide={2} onCream={false} frame={frame} slice={[5, 9]} />
    </AbsoluteFill>
  );
};

const Line3: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 279 ? <Line3A frame={frame} /> : <Line3B frame={frame} />;

// Line 4: 4A [355,427), 4B [427,496). Hard cut di frame 427
// ("dirancang"). 4A: keyword ENGINE 3D + pil RINGAN. 4B: crop panel
// Forma-Pipe hero + strip bullet Forma-Pipe README + pil UNTUK AI AGENT.
const Line4A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[3];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={355} lines={["ENGINE 3D"]} size={140} top={250} />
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
        <Pill frame={frame} local={local} delay={30} size={40} filled>
          RINGAN
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={700} x1={940} y1={700} n={3} />
      <Cap slide={3} onCream={false} frame={frame} slice={[0, 7]} />
    </AbsoluteFill>
  );
};

const Line4B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 427;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <ShotWindow
        frame={frame}
        local={local}
        delay={10}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/hero-pipe.png"
        width={936}
        imgH={401}
        top={230}
      />
      <ShotWindow
        frame={frame}
        local={local}
        delay={30}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/features-bullet1.png"
        width={936}
        imgH={82}
        top={710}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 870,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36} filled>
          UNTUK AI AGENT
        </Pill>
      </div>
      <Cap slide={3} onCream={false} frame={frame} slice={[7, 12]} />
    </AbsoluteFill>
  );
};

const Line4: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 427 ? <Line4A frame={frame} /> : <Line4B frame={frame} />;

// Line 5: 5A [496,574), 5B [574,721). HERO UKURAN. Hard cut di frame
// 574 ("1,7"). 5A: keyword MENARIKNYA. 5B: count-up desimal 1,7 MB dan
// 0,8 MB + batang Blender 953 MB lawan Forma 1,7 MB + pil ~530x +
// crop baris Binary tabel benchmark.
const Line5A: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: BLACK }}>
    <BlackArcs frame={frame} />
    <GrainLayer frame={frame} dark />
    <Header onCream={false} frame={frame} />
    <Keyword frame={frame} startF={496} lines={["MENARIKNYA"]} size={140} top={280} />
    <Dots frame={frame} x0={140} y0={640} x1={940} y1={640} n={3} />
    <Cap slide={4} onCream={false} frame={frame} slice={[0, 6]} />
  </AbsoluteFill>
);

const Line5B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 574;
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
          top: 230,
          display: "flex",
          justifyContent: "center",
          gap: 90,
        }}
      >
        <CountUpDec frame={frame} startF={574} target={1.7} unit="MB" label="NATIVE" />
        <CountUpDec frame={frame} startF={670} target={0.8} unit="MB" label="WASM" dur={45} />
      </div>
      <SizeBars
        frame={frame}
        startF={574}
        top={470}
        rows={[
          { label: "BLENDER", value: "953 MB", frac: 1, color: GREY },
          { label: "FORMA", value: "1,7 MB", frac: 1.7 / 953, color: RED },
        ]}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 650,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={60} size={36} filled>
          ~530x LEBIH KECIL
        </Pill>
      </div>
      <ShotWindow
        frame={frame}
        local={local}
        delay={80}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/table-binary.png"
        width={936}
        imgH={70}
        top={760}
      />
      <Cap slide={4} onCream={false} frame={frame} slice={[6, 14]} />
    </AbsoluteFill>
  );
};

const Line5: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 574 ? <Line5A frame={frame} /> : <Line5B frame={frame} />;

// Line 6: 6A [721,815), 6B [815,914), 6C [914,1019). Hard cut di frame
// 815 ("Boolean") dan 914 ("export"). 6A: keyword FITUR + checklist
// PEMBUATAN OBJEK 3D. 6B: crop panel 4-view (preview tanpa GPU).
// 6C: checklist EXPORT GLB/STL/OBJ mengikuti timing kata VO.
const Line6A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[5];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={721} lines={["FITUR"]} size={140} top={240} />
      <CheckList
        frame={frame}
        local={local}
        items={["PEMBUATAN OBJEK 3D"]}
        top={520}
        delays={[46]}
      />
      <Dots frame={frame} x0={140} y0={700} x1={940} y1={700} n={3} />
      <Cap slide={5} onCream={false} frame={frame} slice={[0, 8]} />
    </AbsoluteFill>
  );
};

const Line6B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 815;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={10} top={215}>
        RENDERING PREVIEW TANPA GPU
      </CtxLabel>
      <ShotWindow
        frame={frame}
        local={local}
        delay={20}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/quad-panel.png"
        width={800}
        imgH={630}
        top={250}
        center
      />
      <Cap slide={5} onCream={false} frame={frame} slice={[8, 15]} />
    </AbsoluteFill>
  );
};

const Line6C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 914;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CheckList
        frame={frame}
        local={local}
        items={["EXPORT GLB", "EXPORT STL", "EXPORT OBJ"]}
        top={300}
        delays={[28, 54, 77]}
      />
      <Dots frame={frame} x0={140} y0={700} x1={940} y1={700} n={3} />
      <Cap slide={5} onCream={false} frame={frame} slice={[15, 22]} />
    </AbsoluteFill>
  );
};

const Line6: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 815) return <Line6A frame={frame} />;
  if (frame < 914) return <Line6B frame={frame} />;
  return <Line6C frame={frame} />;
};

// Line 7: 7A [1019,1087), 7B [1087,1155), 7C [1155,1255). Hard cut di
// frame 1087 ("menggunakan") dan 1155 ("membuat"). 7A: keyword MCP +
// 4 pil tool. 7B: crop blok JSON mcpServers + 4 perintah forma.
// 7C: typing `npx -y forma-3d eval` + pil LEWAT INSTRUKSI.
const Line7A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[6];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={1019} lines={["MCP"]} size={170} top={250} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 580,
          display: "flex",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <Pill frame={frame} local={local} delay={8} size={36}>
          EVAL
        </Pill>
        <Pill frame={frame} local={local} delay={22} size={36}>
          INSPECT
        </Pill>
        <Pill frame={frame} local={local} delay={36} size={36}>
          TX
        </Pill>
        <Pill frame={frame} local={local} delay={50} size={36} red>
          EXPORT
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={740} x1={940} y1={740} n={3} />
      <Cap slide={6} onCream={false} frame={frame} slice={[0, 7]} />
    </AbsoluteFill>
  );
};

const Line7B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1087;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={10} top={230}>
        4 TOOLS, 789 TOKEN
      </CtxLabel>
      <ShotWindow
        frame={frame}
        local={local}
        delay={20}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/mcp-json.png"
        width={936}
        imgH={329}
        top={290}
      />
      <div style={{ position: "absolute", left: 72, right: 72, top: 690 }}>
        <MockWindow title="forma">
          {["forma spec", "forma eval", "forma render", "forma draw"].map((cmd, i) => (
            <div
              key={cmd}
              style={{
                fontFamily: MONO,
                fontSize: 24,
                fontWeight: 500,
                color: WHITE,
                lineHeight: 1.5,
                ...enterStyle(local, 20 + i * 10, 8),
              }}
            >
              <span style={{ color: GREEN }}>$ </span>
              {cmd}
            </div>
          ))}
        </MockWindow>
      </div>
      <Cap slide={6} onCream={false} frame={frame} slice={[7, 12]} />
    </AbsoluteFill>
  );
};

const Line7C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1155;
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
            code="npx -y forma-3d eval"
            frame={frame}
          />
        </MockWindow>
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
        <Pill frame={frame} local={local} delay={50} size={36} filled>
          LEWAT INSTRUKSI
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={720} x1={940} y1={720} n={3} />
      <Cap slide={6} onCream={false} frame={frame} slice={[12, 19]} />
    </AbsoluteFill>
  );
};

const Line7: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 1087) return <Line7A frame={frame} />;
  if (frame < 1155) return <Line7B frame={frame} />;
  return <Line7C frame={frame} />;
};

// Line 8: 8A [1255,1339), 8B [1339,1397), 8C [1397,1495). HERO BENCHMARK.
// Hard cut di frame 1339 ("mengklaim") dan 1397 ("77").
// 8A: keyword BENCHMARK. 8B: crop baris pertama tabel (1.306,8 ms vs
// 16,9 ms, ~77x-89x). 8C: count-up 77x + batang waktu Blender lawan
// Forma (acuan hairline forma-benchmark-bars).
const Line8A: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: BLACK }}>
    <BlackArcs frame={frame} />
    <GrainLayer frame={frame} dark />
    <Header onCream={false} frame={frame} />
    <Keyword frame={frame} startF={1255} lines={["BENCHMARK"]} size={140} top={260} />
    <Dots frame={frame} x0={140} y0={640} x1={940} y1={640} n={3} />
    <Cap slide={7} onCream={false} frame={frame} slice={[0, 6]} />
  </AbsoluteFill>
);

const Line8B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1339;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={10} top={240}>
        DARI PENGEMBANG
      </CtxLabel>
      <ShotWindow
        frame={frame}
        local={local}
        delay={20}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/table-row1.png"
        width={936}
        imgH={72}
        top={330}
      />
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
        <Pill frame={frame} local={local} delay={35} size={36} filled>
          ~77x-89x LEBIH CEPAT
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={720} x1={940} y1={720} n={3} />
      <Cap slide={7} onCream={false} frame={frame} slice={[6, 11]} />
    </AbsoluteFill>
  );
};

const Line8C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1397;
  const n77 = Math.round(
    interpolate(frame, [1397, 1442], [0, 77], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }),
  );
  const bigSt = enterPopStyle(local, 0, frame, 0, 12);
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 220,
          textAlign: "center",
          fontFamily: DISPLAY,
          fontSize: 200,
          lineHeight: 1,
          letterSpacing: 2,
          color: RED,
          opacity: bigSt.opacity,
          transform: bigSt.transform,
        }}
      >
        {n77.toLocaleString("id-ID")}x
      </div>
      <CtxLabel frame={frame} local={local} delay={20} top={450}>
        LEBIH CEPAT DARI HEADLESS BLENDER
      </CtxLabel>
      <SizeBars
        frame={frame}
        startF={1397}
        top={520}
        rows={[
          { label: "BLENDER", value: "1.306,8 ms", frac: 1, color: GREY },
          { label: "FORMA", value: "16,9 ms", frac: 16.9 / 1306.8, color: RED },
        ]}
      />
      <Dots frame={frame} x0={140} y0={760} x1={940} y1={760} n={3} />
      <Cap slide={7} onCream={false} frame={frame} slice={[11, 18]} />
    </AbsoluteFill>
  );
};

const Line8: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 1339) return <Line8A frame={frame} />;
  if (frame < 1397) return <Line8B frame={frame} />;
  return <Line8C frame={frame} />;
};

// Line 9: 9A [1495,1601). Caveat: hasilnya bergantung pada jenis
// pekerjaan dan pengujian.
const Line9A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[8];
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
          "Hasilnya bergantung pada",
          "jenis pekerjaan dan pengujian.",
        ]}
        top={300}
      />
      <Cap slide={8} onCream={false} frame={frame} slice={[0, 8]} />
    </AbsoluteFill>
  );
};

const Line9: React.FC<{ frame: number }> = ({ frame }) => <Line9A frame={frame} />;

// Line 10: 10A [1601,1675), 10B [1675,1808). Hard cut di frame 1675
// ("GitHub"). 10A: keyword WRONG NEBULA FORMA + strip judul repo +
// pil CARI DI GITHUB. 10B: kartu link berdenyut di tail 2,40 dtk
// (pola EP 07, diadaptasi dari "?" besar ke kartu link karena penutup
// ini BUKAN pertanyaan) + crop quickstart Option 2 (git clone).
const Line10A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[9];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={1601} lines={["WRONG NEBULA", "FORMA"]} size={120} top={240} />
      <ShotWindow
        frame={frame}
        local={local}
        delay={20}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/header-title.png"
        width={936}
        imgH={146}
        top={540}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 780,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={40} size={36} onCream filled>
          CARI DI GITHUB
        </Pill>
      </div>
      <Cap slide={9} onCream frame={frame} slice={[0, 8]} />
    </AbsoluteFill>
  );
};

const Line10B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1675;
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <LinkCard frame={frame} local={local} delay={10} top={270} />
      <ShotWindow
        frame={frame}
        local={local}
        delay={30}
        title="github.com/wrong-nebula/forma"
        src="v48-forma/quickstart-opt2.png"
        width={936}
        imgH={163}
        top={440}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 710,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={36} onCream filled>
          COBA SENDIRI
        </Pill>
      </div>
      <Cap slide={9} onCream frame={frame} slice={[8, 14]} />
    </AbsoluteFill>
  );
};

const Line10: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 1675 ? <Line10A frame={frame} /> : <Line10B frame={frame} />;

/* ---------------------------------------------------------------- */
/* Transisi antar kalimat: pola TRANS EP 01-05 (14 frame, ease-out-  */
/* cubic): slide baru opacity 0 ke 1 + naik 16 px, slide lama naik   */
/* 90 px + fade out di bawahnya. Slide menerima `frame` sebagai prop */
/* supaya slide lama bisa dirender beku selama transisi. Pecah di    */
/* dalam kalimat adalah hard cut (tanpa transisi), pola EP 07/09/11. */
/* ---------------------------------------------------------------- */
const TRANS = 14;

export const Video48Forma: React.FC = () => {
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
    return <Line10 frame={f} />;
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
