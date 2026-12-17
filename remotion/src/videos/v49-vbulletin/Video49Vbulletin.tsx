// "DiBalikLayarVbulletin": format "Di Balik Layar" EP 15.
// vBulletin2Shell, CVE-2026-137330, PHP object injection di lampiran BBCode.
// Naskah bill 6 kalimat, 129 kata. 69,23 detik, 2077 frame @30fps.
// VO ElevenLabs Alvar (flow qOmKAibLXPEbZf6cByBf), pace 156,2 kata/mnt
// (DI ATAS target 120-135; L1/L3 direkam ulang tetap 168 wpm, diterima
// apa adanya atas keputusan bill, tayang 7 Des 2026 jam 10.00 WIB).
// Timing kata HASIL forced alignment, captions49.ts (0 mismatch vs
// SCRIPT.md; token ejaan "CVE-2026-137330", "9,8", "BBCode.", "PHP,",
// "RCE,", "shell_exec", "19", "6.2.2,", "6.2.3,", "6.2.4," token tunggal).
// Gaya KOMBINASI EP 07 v4 (mockup UI animasi + efek ketik + checklist +
// count-up + pecah slide hard cut), TANPA pil bernomor dan TANPA pil
// akhir, TANPA efek distorsi. Acuan: Video48Forma EP 13 (FORMAT.md
// it-ep13-forma). JANGAN salin mentah: video ini 1 topik, 6 kalimat,
// visual utamanya diagram rantai serangan dari kode/div (acuan figur
// anatomy "Mesin vBulletin2Shell", 54 bagian).
// Palet hanya 4 warna: hitam pekat #0D0D0D, krem kertas #F2EAD8,
// putih/abu-abu, merah terang #E5484D. Dua latar sebagai tanda baca:
// krem = hook/penutup, hitam = narasi.
// Tipografi 3 tingkat: konteks kecil abu-abu Poppins, isi besar Anton
// 76px, kata kunci statis merah Anton 110-170px + underline coretan.
// Caption karaoke verbatim per kalimat: kata pop sinkron VO (timing kata
// forced alignment), kata yang sedang dibaca berwarna ORANYE #F97316,
// hanya kalimat aktif yang tampil. Satu baris kode ketik:
// `<meta name="generator" content="vBulletin 6.2.1" />` (S6B, cek versi).
// Transisi antar kalimat TRANS EP 01-05 (14 frame). Pecah hard cut di
// dalam kalimat panjang (pola EP 07/09/11/12): tiap irisan kata tampil di
// slide sendiri supaya tidak ada satu slide statis yang terlalu lama.
// STRUKTUR ANTI TUMPAH (pelajaran EP 10 v1/v2, 9 sub-slide cacat):
// SEMUA visual di zona atas (y 210-950), caption SELALU di zona bawah
// (top 980, maks 5 baris, bawah y=1458), tidak ada elemen di bawah
// caption. Jadi caption yang tumbuh saat kata terakhir pop tidak
// mungkin menabrak apa pun. Audit tiap irisan di audit49.py.
// Semua diagram dari div/SVG, tanpa prop GLB, tanpa karakter, tanpa
// logo tempel (logo "newdev" tengah ditempel belakangan pakai
// ffmpeg). Zona aman bawah 400 px kosong (konten berakhir y=1458).
// FAKTA yang dipakai (sudah terverifikasi, RESEARCH.md 5 Des 2026):
// CVE-2026-137330 vBulletin2Shell, skor 9,8 CVSS 3.1 / 9,3 CVSS 4.0
// menurut VulnCheck; PHP object injection (CWE-502) di pemrosesan
// pengaturan lampiran BBCode, endpoint /ajax/render/contententry_editor;
// satu POST tanpa login cukup untuk RCE sebagai user web server;
// rantai gadget FileCookieJar -> PumpStream -> HandlerStack::resolve()
// -> constant(shell_exec("id")); output base64 di pesan error JSON
// ("uid=33(www-data)"); dampak baca config forum lalu database (pesan
// pribadi, alamat email, hash password); Patch Level 1 rilis 19 Nov 2026
// untuk 6.2.2, 6.2.3, 6.2.4; TIDAK masuk CISA KEV; belum ada serangan
// terkonfirmasi. JANGAN klaim serangan aktif, JANGAN sebut tanggal PoC,
// JANGAN sebut EPSS atau nama penyerang.
// Acuan prop anatomy-mesin-vbulletin.md: corong POST + amplop merah =
// S1; roda gigi parser berlawanan arah + pelat [ATTACH=CONFIG]n1[/ATTACH]
// = S3; roda unserialize + gerbang kelas TERBUKA + lampu merah = S3;
// 4 mata rantai Guzzle terangkat berurutan = S4; tuas shell_exec +
// lonceng + terminal uid=33 = S4; pita base64 + pipa balik hijau = S4;
// dial gauge 9,8 = S2; pelat nama + tag meta generator = S6.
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
import { CAPTIONS, type KaraokeWord } from "./captions49";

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

// Batas kalimat (frame): penempatan VO 0,00 / 8,21 / 20,27 / 29,22 /
// 42,35 / 51,58 dtk. Durasi total 2077 frame (69,23 dtk). Kata terakhir
// "komentar." berakhir 66,84 dtk, tail hening 2,39 dtk (pola EP 07).
const SLIDES = [0, 248, 610, 878, 1272, 1549];
const slideIndex = (frame: number): number => {
  if (frame < 248) return 0;
  if (frame < 610) return 1;
  if (frame < 878) return 2;
  if (frame < 1272) return 3;
  if (frame < 1549) return 4;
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
        EP 15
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
// tidak pernah menabrak apa pun. Lihat audit49.py.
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
// "9,8", bukan "9.8") dalam 45 frame, lalu diam. Dipakai S2C (gauge skor).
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

// Baris kode dengan efek typing: karakter muncul satu per satu selama
// 45 frame, lalu kursor berkedip.
const TypeCode: React.FC<{
  local: number;
  delay: number;
  code: string;
  frame: number;
  size?: number;
}> = ({ local, delay, code, frame, size = 30 }) => {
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
        fontSize: size,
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

// Roda gigi SVG (acuan anatomy: dua roda gigi parser BBCode berputar
// berlawanan arah). Gigi 8, putaran searah/berlawanan lewat `dir`.
const Gear: React.FC<{
  frame: number;
  size: number;
  color: string;
  dir: 1 | -1;
  phase?: number;
}> = ({ frame, size, color, dir, phase = 0 }) => {
  const angle = dir * frame * 1.2 + phase;
  const teeth = [];
  for (let i = 0; i < 8; i++) {
    teeth.push(
      <rect
        key={i}
        x={size / 2 - 9}
        y={2}
        width={18}
        height={22}
        rx={4}
        fill={color}
        transform={`rotate(${i * 45} ${size / 2} ${size / 2})`}
      />,
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ transform: `rotate(${angle.toFixed(1)}deg)` }}
    >
      {teeth}
      <circle cx={size / 2} cy={size / 2} r={size * 0.32} fill={color} />
      <circle cx={size / 2} cy={size / 2} r={size * 0.12} fill={BLACK} />
    </svg>
  );
};

// Rantai gadget Guzzle (acuan anatomy + hairline "rantai-gadget"): 4 mata
// rantai vertikal, masuk satu per satu mengikuti timing, mata ke-4 merah
// karena memicu constant() yang menjalankan shell_exec.
const ChainList: React.FC<{
  frame: number;
  local: number;
  items: string[];
  top: number;
  delays: number[];
}> = ({ frame, local, items, top, delays }) => (
  <div
    style={{
      position: "absolute",
      left: 72,
      right: 72,
      top,
      display: "flex",
      flexDirection: "column",
      gap: 16,
    }}
  >
    {items.map((label, i) => {
      const st = enterPopStyle(local, delays[i], frame, i * 20, 14);
      const last = i === items.length - 1;
      return (
        <div
          key={label}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            backgroundColor: "#1E1A16",
            border: `2px solid ${last ? RED : "#3A332C"}`,
            borderRadius: 16,
            padding: "18px 26px",
            boxSizing: "border-box",
            opacity: st.opacity,
            transform: st.transform,
          }}
        >
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 17,
              border: `3px solid ${last ? RED : WHITE}`,
              backgroundColor: "transparent",
              flexShrink: 0,
              boxSizing: "border-box",
            }}
          />
          <span
            style={{
              fontFamily: MONO,
              fontSize: 34,
              fontWeight: 700,
              color: last ? RED : WHITE,
            }}
          >
            {label}
          </span>
          {last && (
            <span
              style={{
                marginLeft: "auto",
                fontFamily: DISPLAY,
                fontSize: 28,
                letterSpacing: 1,
                color: RED,
              }}
            >
              MEMICU
            </span>
          )}
        </div>
      );
    })}
  </div>
);

// Line 1: 1A [0,104), 1B [104,248). Hard cut di frame 104 ("dan").
// 1A: keyword 1 REQUEST + jendela POST endpoint + pil TANPA LOGIN.
// 1B: keyword PERINTAH APA PUN + terminal `id` -> uid=33(www-data).
const Line1A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[0];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={3} lines={["1 REQUEST"]} size={140} top={210} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 420 }}>
        <MockWindow title="POST /ajax/render/contententry_editor">
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 500,
              color: WHITE,
              lineHeight: 1.6,
              ...enterStyle(local, 15, 8),
            }}
          >
            <span style={{ color: RED, fontWeight: 700 }}>POST&nbsp;&nbsp;</span>
            dari pengunjung
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 500,
              color: GREY,
              lineHeight: 1.6,
              ...enterStyle(local, 30, 8),
            }}
          >
            tanpa login, tanpa sesi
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
        <Pill frame={frame} local={local} delay={50} size={36} onCream filled>
          TANPA LOGIN
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={880} x1={940} y1={880} n={3} color={BLACK} />
      <Cap slide={0} onCream frame={frame} slice={[0, 9]} />
    </AbsoluteFill>
  );
};

const Line1B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 104;
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={104} lines={["PERINTAH", "APA PUN"]} size={120} top={200} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 500 }}>
        <MockWindow title="terminal - server forummu">
          <TypeCode local={local} delay={10} code="id" frame={frame} />
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 700,
              color: GREEN,
              lineHeight: 1.6,
              marginTop: 8,
              ...enterStyle(local, 60, 8),
            }}
          >
            uid=33(www-data)
          </div>
        </MockWindow>
      </div>
      <Dots frame={frame} x0={140} y0={880} x1={940} y1={880} n={3} color={BLACK} />
      <Cap slide={0} onCream frame={frame} slice={[9, 20]} />
    </AbsoluteFill>
  );
};

const Line1: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 104 ? <Line1A frame={frame} /> : <Line1B frame={frame} />;

// Line 2: 2A [248,310), 2B [310,504), 2C [504,610). Hard cut di frame
// 310 ("celah") dan 504 ("skornya").
// 2A: keyword vBulletin 2SHELL (nama celah). 2B: kartu CVE besar.
// 2C: count-up gauge 9,8 menurut VulnCheck (+ CVSS 4.0: 9,3).
const Line2A: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ backgroundColor: CREAM }}>
    <CreamArcs frame={frame} />
    <GrainLayer frame={frame} />
    <Header onCream frame={frame} />
    <Keyword frame={frame} startF={248} lines={["vBulletin", "2SHELL"]} size={130} top={230} />
    <CtxLabel frame={frame} local={frame - SLIDES[1]} delay={20} top={600}>
      CELAH KRITIS DI SOFTWARE FORUM
    </CtxLabel>
    <Dots frame={frame} x0={140} y0={760} x1={940} y1={760} n={3} color={BLACK} />
    <Cap slide={1} onCream frame={frame} slice={[0, 2]} />
  </AbsoluteFill>
);

const Line2B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 310;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={5} top={230}>
        CELAH
      </CtxLabel>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 330,
          backgroundColor: "#1E1A16",
          border: `3px solid ${RED}`,
          borderRadius: 18,
          padding: "44px 20px",
          boxSizing: "border-box",
          textAlign: "center",
          ...enterPopStyle(local, 11, frame, 0, 14),
        }}
      >
        <span
          style={{
            fontFamily: MONO,
            fontSize: 58,
            fontWeight: 700,
            color: RED,
            whiteSpace: "nowrap",
          }}
        >
          CVE-2026-137330
        </span>
      </div>
      <CtxLabel frame={frame} local={local} delay={40} top={560}>
        DI SOFTWARE FORUM vBULLETIN
      </CtxLabel>
      <Dots frame={frame} x0={140} y0={720} x1={940} y1={720} n={3} />
      <Cap slide={1} onCream={false} frame={frame} slice={[2, 8]} />
    </AbsoluteFill>
  );
};

const Line2C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 504;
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
          top: 240,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CountUpDec frame={frame} startF={504} target={9.8} unit="" label="SKOR CVSS 3.1" />
      </div>
      <CtxLabel frame={frame} local={local} delay={30} top={520}>
        MENURUT VULNCHECK
      </CtxLabel>
      <CtxLabel frame={frame} local={local} delay={50} top={580}>
        CVSS 4.0: 9,3
      </CtxLabel>
      <Dots frame={frame} x0={140} y0={720} x1={940} y1={720} n={3} />
      <Cap slide={1} onCream={false} frame={frame} slice={[8, 12]} />
    </AbsoluteFill>
  );
};

const Line2: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 310) return <Line2A frame={frame} />;
  if (frame < 504) return <Line2B frame={frame} />;
  return <Line2C frame={frame} />;
};

// Line 3: 3A [610,688), 3B [688,878). Hard cut di frame 688 ("Data").
// 3A: keyword BBCODE + dua roda gigi berlawanan arah + pelat tag ATTACH.
// 3B: keyword TANPA BATASAN KELAS + typing unserialize + pil AKAR MASALAH.
const Line3A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[2];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={610} lines={["BBCODE"]} size={140} top={200} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 400,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 60,
          ...enterStyle(local, 15, 14),
        }}
      >
        <Gear frame={frame} size={190} color={WHITE} dir={1} />
        <Gear frame={frame} size={150} color={RED} dir={-1} phase={22} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 660,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={35} size={30} mono>
          [ATTACH=CONFIG]n1[/ATTACH]
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={820} x1={940} y1={820} n={3} />
      <Cap slide={2} onCream={false} frame={frame} slice={[0, 5]} />
    </AbsoluteFill>
  );
};

const Line3B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 688;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={688} lines={["TANPA BATASAN", "KELAS"]} size={90} top={200} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 470 }}>
        <MockWindow title="includes/vb5/template/bbcode.php">
          <TypeCode local={local} delay={10} code="unserialize($settings)" frame={frame} />
        </MockWindow>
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
        <Pill frame={frame} local={local} delay={55} size={36} filled>
          AKAR MASALAH
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={820} x1={940} y1={820} n={3} />
      <Cap slide={2} onCream={false} frame={frame} slice={[5, 19]} />
    </AbsoluteFill>
  );
};

const Line3: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 688 ? <Line3A frame={frame} /> : <Line3B frame={frame} />;

// Line 4: 4A [878,994), 4B [994,1184), 4C [1184,1272). Hard cut di frame
// 994 ("jadi") dan 1184 ("lalu").
// 4A: rantai 4 mata Guzzle terangkat berurutan. 4B: tuas shell_exec jatuh
// + terminal uid=33. 4C: pita base64 di respons JSON yang sama.
const Line4A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[3];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={5} top={210}>
        RANTAI OBJEK GUZZLE
      </CtxLabel>
      <ChainList
        frame={frame}
        local={local}
        items={["FileCookieJar", "PumpStream", "HandlerStack", "constant()"]}
        top={280}
        delays={[10, 30, 50, 70]}
      />
      <Dots frame={frame} x0={140} y0={780} x1={940} y1={780} n={3} />
      <Cap slide={3} onCream={false} frame={frame} slice={[0, 10]} />
    </AbsoluteFill>
  );
};

const Line4B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 994;
  const lever = interpolate(local, [108, 120], [0, -28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={5} top={210}>
        RCE: EKSEKUSI PERINTAH DI SERVER
      </CtxLabel>
      <div style={{ position: "absolute", left: 72, right: 72, top: 280 }}>
        <MockWindow title="terminal - user web server">
          <TypeCode local={local} delay={110} code='shell_exec("id")' frame={frame} />
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 700,
              color: GREEN,
              lineHeight: 1.6,
              marginTop: 8,
              ...enterStyle(local, 160, 8),
            }}
          >
            uid=33(www-data)
          </div>
        </MockWindow>
      </div>
      <div
        style={{
          position: "absolute",
          left: 240,
          top: 600,
          width: 220,
          height: 16,
          borderRadius: 8,
          backgroundColor: RED,
          transformOrigin: "left center",
          transform: `translateY(${((1 - enter(local, 30)) * 10).toFixed(1)}px) rotate(${lever.toFixed(1)}deg)`,
          boxShadow: "0 0 22px rgba(229,72,77,0.45)",
          opacity: enter(local, 30),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 232,
          top: 592,
          width: 32,
          height: 32,
          borderRadius: 16,
          backgroundColor: WHITE,
          ...enterStyle(local, 30, 10),
        }}
      />
      <Dots frame={frame} x0={140} y0={820} x1={940} y1={820} n={3} />
      <Cap slide={3} onCream={false} frame={frame} slice={[10, 24]} />
    </AbsoluteFill>
  );
};

const Line4C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1184;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={5} top={210}>
        JAWABAN KEMBALI DI RESPONS YANG SAMA
      </CtxLabel>
      <div style={{ position: "absolute", left: 72, right: 72, top: 290 }}>
        <MockWindow title="respons JSON">
          <div
            style={{
              fontFamily: MONO,
              fontSize: 26,
              fontWeight: 500,
              color: GREY,
              lineHeight: 1.6,
              wordBreak: "break-all",
              ...enterStyle(local, 10, 8),
            }}
          >
            {'{ "errors": [["unexpected_error",'}
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 26,
              fontWeight: 700,
              color: RED,
              lineHeight: 1.6,
              wordBreak: "break-all",
              ...enterStyle(local, 30, 8),
            }}
          >
            {'"Undefined constant "dWlkPTMz...""}]]}'}
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 26,
              fontWeight: 700,
              color: GREEN,
              lineHeight: 1.6,
              marginTop: 10,
              ...enterStyle(local, 55, 8),
            }}
          >
            base64 decode = uid=33(www-data)
          </div>
        </MockWindow>
      </div>
      <Dots frame={frame} x0={140} y0={700} x1={940} y1={700} n={3} />
      <Cap slide={3} onCream={false} frame={frame} slice={[24, 31]} />
    </AbsoluteFill>
  );
};

const Line4: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 994) return <Line4A frame={frame} />;
  if (frame < 1184) return <Line4B frame={frame} />;
  return <Line4C frame={frame} />;
};

// Line 5: 5A [1272,1378), 5B [1378,1549). Hard cut di frame 1378
// ("lalu"; potong di sini supaya kata terakhir 5A "forum," sempat tampil
// penuh sebelum cut, pelajaran still v1: "ke" di f1398 hanya sempat
// mid-pop). 5A: file config forum. 5B: checklist isi database.
const Line5A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[4];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={5} top={210}>
        FILE KONFIGURASI FORUM
      </CtxLabel>
      <div style={{ position: "absolute", left: 72, right: 72, top: 290 }}>
        <MockWindow title="config.php">
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 500,
              color: WHITE,
              lineHeight: 1.7,
              ...enterStyle(local, 10, 8),
            }}
          >
            $db_host = &quot;localhost&quot;;
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 500,
              color: WHITE,
              lineHeight: 1.7,
              ...enterStyle(local, 26, 8),
            }}
          >
            $db_user = &quot;forum_admin&quot;;
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 700,
              color: RED,
              lineHeight: 1.7,
              ...enterStyle(local, 42, 8),
            }}
          >
            $db_pass = &quot;••••••••&quot;;
          </div>
        </MockWindow>
      </div>
      <Dots frame={frame} x0={140} y0={700} x1={940} y1={700} n={3} />
      <Cap slide={4} onCream={false} frame={frame} slice={[0, 7]} />
    </AbsoluteFill>
  );
};

const Line5B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1378;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CheckList
        frame={frame}
        local={local}
        items={["PESAN PRIBADI", "ALAMAT EMAIL", "HASH PASSWORD"]}
        top={300}
        delays={[47, 78, 115]}
      />
      <Dots frame={frame} x0={140} y0={700} x1={940} y1={700} n={3} />
      <Cap slide={4} onCream={false} frame={frame} slice={[7, 19]} />
    </AbsoluteFill>
  );
};

const Line5: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 1378 ? <Line5A frame={frame} /> : <Line5B frame={frame} />;

// Line 6: 6A [1549,1635), 6B [1635,1884), 6C [1884,2077). Hard cut di
// frame 1635 ("Patch") dan 1884 ("Jadi,").
// 6A: keyword SEJAK 19 NOVEMBER. 6B: checklist Patch Level 1 + 3 versi
// + typing tag meta generator (cek versi). 6C: penutup pertanyaan +
// "?" raksasa berdenyut selama tail hening 2,40 dtk (pola EP 07).
const Line6A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[5];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={1549} lines={["SEJAK", "19 NOVEMBER"]} size={120} top={240} />
      <CtxLabel frame={frame} local={local} delay={25} top={600}>
        PERBAIKAN SUDAH ADA
      </CtxLabel>
      <Dots frame={frame} x0={140} y0={760} x1={940} y1={760} n={3} color={BLACK} />
      <Cap slide={5} onCream frame={frame} slice={[0, 6]} />
    </AbsoluteFill>
  );
};

const Line6B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1635;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CheckList
        frame={frame}
        local={local}
        items={["PATCH LEVEL 1", "VERSI 6.2.2", "VERSI 6.2.3", "VERSI 6.2.4"]}
        top={210}
        delays={[0, 53, 98, 154]}
      />
      <div style={{ position: "absolute", left: 72, right: 72, top: 650 }}>
        <MockWindow title="cek versi: view-source forum">
          <TypeCode
            local={local}
            delay={10}
            code='<meta name="generator" content="vBulletin 6.2.1" />'
            frame={frame}
            size={24}
          />
        </MockWindow>
      </div>
      <Dots frame={frame} x0={140} y0={860} x1={940} y1={860} n={3} />
      <Cap slide={5} onCream={false} frame={frame} slice={[6, 18]} />
    </AbsoluteFill>
  );
};

const Line6C: React.FC<{ frame: number }> = ({ frame }) => {
  const qSt = popStyle(frame, 1945, true, true);
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={1884} lines={["SUDAH", "DI-PATCH?"]} size={110} top={200} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 470,
          textAlign: "center",
          fontFamily: DISPLAY,
          fontSize: 380,
          lineHeight: 1,
          color: RED,
          ...qSt,
        }}
      >
        ?
      </div>
      <Dots frame={frame} x0={140} y0={900} x1={940} y1={900} n={3} color={BLACK} />
      <Cap slide={5} onCream frame={frame} slice={[18, 28]} />
    </AbsoluteFill>
  );
};

const Line6: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 1635) return <Line6A frame={frame} />;
  if (frame < 1884) return <Line6B frame={frame} />;
  return <Line6C frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* Transisi antar kalimat: pola TRANS EP 01-05 (14 frame, ease-out-  */
/* cubic): slide baru opacity 0 ke 1 + naik 16 px, slide lama naik   */
/* 90 px + fade out di bawahnya. Slide menerima `frame` sebagai prop */
/* supaya slide lama bisa dirender beku selama transisi. Pecah di    */
/* dalam kalimat adalah hard cut (tanpa transisi), pola EP 07/09/11. */
/* ---------------------------------------------------------------- */
const TRANS = 14;

export const Video49Vbulletin: React.FC = () => {
  const frame = useCurrentFrame();
  const idx = slideIndex(frame);
  const local = frame - SLIDES[idx];
  const renderSlide = (i: number, f: number) => {
    if (i === 0) return <Line1 frame={f} />;
    if (i === 1) return <Line2 frame={f} />;
    if (i === 2) return <Line3 frame={f} />;
    if (i === 3) return <Line4 frame={f} />;
    if (i === 4) return <Line5 frame={f} />;
    return <Line6 frame={f} />;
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
