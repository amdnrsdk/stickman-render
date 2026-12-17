// "DiBalikLayarTeamCity": format "Di Balik Layar" EP 16.
// TeamCity, CVE-2026-136858, auth bypass di registrasi build agent.
// Naskah bill 6 kalimat, 123 kata. 64,10 detik, 1923 frame @30fps.
// VO bill (satu file audio/vo-full.wav, mono 24 kHz, 60,29 dtk, rekaman
// 7 Des 2026), pace 128,3 kata/mnt MASUK target 120-135.
// Timing kata HASIL forced alignment, captions50.ts (0 mismatch vs
// SCRIPT.md; token ejaan "CVE-2026-136858", "9,1", "ID" (2x), "1,",
// "2026.1.7,", "2026.2.3,", "2026.3," token tunggal).
// Gaya KOMBINASI EP 07 v4 (mockup UI animasi + efek ketik + checklist +
// count-up + pecah slide hard cut), TANPA pil bernomor dan TANPA pil
// akhir, TANPA efek distorsi. Acuan: Video49Vbulletin EP 15 (FORMAT.md
// it-ep14-vbulletin). JANGAN salin mentah: video ini 1 topik, 6 kalimat,
// visual utamanya diagram rantai serangan dari kode/div (acuan figur
// anatomy "Mesin TeamCity", 54 bagian, dan hairline "rantai-agent").
// Palet hanya 4 warna: hitam pekat #0D0D0D, krem kertas #F2EAD8,
// putih/abu-abu, merah terang #E5484D. Dua latar sebagai tanda baca:
// krem = hook/penutup, hitam = narasi.
// Tipografi 3 tingkat: konteks kecil abu-abu Poppins, isi besar Anton
// 76px, kata kunci statis merah Anton 110-170px + underline coretan.
// Caption karaoke verbatim per kalimat: kata pop sinkron VO (timing kata
// forced alignment), kata yang sedang dibaca berwarna ORANYE #F97316,
// hanya kalimat aktif yang tampil. Satu baris kode ketik:
// `POST /app/agents  id=1` (S3B, tebak ID dari 1).
// Transisi antar kalimat TRANS EP 01-05 (14 frame). Pecah hard cut di
// dalam kalimat panjang (pola EP 07/09/11/12): tiap irisan kata tampil di
// slide sendiri supaya tidak ada satu slide statis yang terlalu lama.
// STRUKTUR ANTI TUMPAH (pelajaran EP 10 v1/v2, 9 sub-slide cacat):
// SEMUA visual di zona atas (y 210-950), caption SELALU di zona bawah
// (top 980, maks 5 baris, bawah y=1458), tidak ada elemen di bawah
// caption. Jadi caption yang tumbuh saat kata terakhir pop tidak
// mungkin menabrak apa pun. Audit tiap irisan di audit50.py.
// Semua diagram dari div/SVG, tanpa prop GLB, tanpa karakter, tanpa
// logo tempel (logo "newdev" tengah ditempel belakangan pakai
// ffmpeg). Zona aman bawah 400 px kosong (konten berakhir y=1458).
// FAKTA yang dipakai (sudah terverifikasi, RESEARCH.md 6 Des 2026):
// CVE-2026-136858, skor 9,1 CVSS 3.1 menurut JetBrains; auth bypass di
// registrasi build agent lewat endpoint /app/agents; penyerang tanpa
// akun cukup menebak ID agent sah (ID dimulai dari 1, naik berurutan)
// lalu mendaftar dengan token berbeda; server mengira penyerang agent
// asli, menggeser agent sah, menyerahkan build beserta secret; dampak
// baca credential, palsukan hasil build, selipkan kode jahat ke artifact
// yang dipakai build lain; fix 2026.1.7 / 2026.2.3 / 2026.3 atau patch
// plugin tanpa restart (2021.2+); mitigasi batasi /app/agents di reverse
// proxy; disclosure 2 Des 2026; watchTowr mencatat PERCOBAAN serangan di
// honeypot sehari setelah disclosure (3 Des). JANGAN klaim serangan
// aktif di organisasi nyata, JANGAN klaim korban, JANGAN sebut CISA KEV
// (tidak masuk KEV per 5 Des), JANGAN sebut tanggal PoC, JANGAN sebut EPSS.
// Acuan prop anatomy-mesin-teamcity.md: corong penyerang tanpa login =
// S1; dial ID berhenti di angka 1 = S3; gerbang registrasi /app/agents
// terbuka = S3; kartu agent palsu menggeser agent sah dari rel = S4;
// conveyor build menyerahkan kotak build = S4; brankas secret terbuka =
// S4; press artifact menstempel artifact yang diubah = S5; jarum gauge
// naik ke 9,1 = S2.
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
import { CAPTIONS, type KaraokeWord } from "./captions50";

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

// Batas kalimat (frame): penempatan VO 0,00 / 7,93 / 19,27 / 29,09 /
// 36,77 / 44,01 dtk. Durasi total 1923 frame (64,10 dtk). Kata terakhir
// "komentar." berakhir 61,70 dtk, tail hening 2,40 dtk (pola EP 07).
const SLIDES = [0, 238, 578, 873, 1103, 1320];
const slideIndex = (frame: number): number => {
  if (frame < 238) return 0;
  if (frame < 578) return 1;
  if (frame < 873) return 2;
  if (frame < 1103) return 3;
  if (frame < 1320) return 4;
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
        EP 16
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
// tidak pernah menabrak apa pun. Lihat audit50.py.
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
// "9,1", bukan "9.1") dalam 45 frame, lalu diam. Dipakai S2C (gauge skor).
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

// Dial ID agent (acuan anatomy: dial berputar lalu berhenti di angka 1):
// lingkaran dengan 10 titik (0-9), jarum berputar 2 putaran lalu berhenti
// di titik "1" (kanan atas), angka "1" raksasa merah di tengah. Jarum
// berhenti tepat saat kata "1," diucapkan (frame `stopF`).
const DialId: React.FC<{
  frame: number;
  local: number;
  stopF: number;
  size?: number;
}> = ({ frame, local, stopF, size = 280 }) => {
  const spin = interpolate(local, [0, stopF], [0, 720 + 36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const st = enterPopStyle(local, 0, frame, 0, 14);
  const dots = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * 2 * Math.PI - Math.PI / 2;
    const r = size / 2 - 26;
    dots.push(
      <div
        key={i}
        style={{
          position: "absolute",
          left: size / 2 + r * Math.cos(a) - 8,
          top: size / 2 + r * Math.sin(a) - 8,
          width: 16,
          height: 16,
          borderRadius: 8,
          backgroundColor: i === 1 ? RED : "#3A332C",
        }}
      />,
    );
  }
  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        opacity: st.opacity,
        transform: st.transform,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: "4px solid #3A332C",
          backgroundColor: "#1E1A16",
          boxSizing: "border-box",
        }}
      />
      {dots}
      <div
        style={{
          position: "absolute",
          left: size / 2 - 6,
          top: 18,
          width: 12,
          height: size / 2 - 18,
          transformOrigin: "6px bottom",
          transform: `rotate(${spin.toFixed(1)}deg)`,
        }}
      >
        <div
          style={{
            width: 12,
            height: size / 2 - 30,
            backgroundColor: RED,
            borderRadius: 6,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: size / 2 - 14,
          top: size / 2 - 14,
          width: 28,
          height: 28,
          borderRadius: 14,
          backgroundColor: WHITE,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: size / 2 + 30,
          textAlign: "center",
          fontFamily: DISPLAY,
          fontSize: 100,
          lineHeight: 1,
          color: RED,
        }}
      >
        1
      </div>
    </div>
  );
};

// Pertukaran agent (acuan anatomy: kartu agent palsu menggeser agent sah
// dari rel): kartu agent sah (putih) tergeser ke kiri dan memudar, kartu
// agent palsu (merah) masuk dari kanan. Gerakan mengikuti kata VO:
// palsu masuk saat "mengira dia agent asli", sah tergeser saat "menggeser".
const AgentSwap: React.FC<{
  frame: number;
  local: number;
}> = ({ frame, local }) => {
  const inX = interpolate(local, [10, 40], [560, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const outX = interpolate(local, [40, 70], [0, -280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const outOp = interpolate(local, [40, 70], [1, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const card = (border: string, label: string, sub: string, color: string): React.CSSProperties => ({
    backgroundColor: "#1E1A16",
    border: `3px solid ${border}`,
    borderRadius: 18,
    padding: "28px 30px",
    boxSizing: "border-box",
    width: 560,
  });
  return (
    <div style={{ position: "absolute", left: 260, right: 260, top: 300 }}>
      <div
        style={{
          ...card(WHITE, "", "", WHITE),
          transform: `translateX(${outX.toFixed(1)}px)`,
          opacity: outOp,
        }}
      >
        <div
          style={{
            fontFamily: DISPLAY,
            fontSize: 44,
            letterSpacing: 1,
            color: local >= 70 ? RED : WHITE,
            textDecoration: local >= 70 ? "line-through" : "none",
          }}
        >
          AGENT SAH
        </div>
        <div style={{ fontFamily: MONO, fontSize: 26, color: GREY, marginTop: 8 }}>
          id=1 &middot; token asli &middot; terdaftar
        </div>
      </div>
      <div
        style={{
          ...card(RED, "", "", RED),
          marginTop: 24,
          transform: `translateX(${inX.toFixed(1)}px)`,
          boxShadow: "0 0 26px rgba(229,72,77,0.4)",
        }}
      >
        <div style={{ fontFamily: DISPLAY, fontSize: 44, letterSpacing: 1, color: RED }}>
          AGENT PALSU
        </div>
        <div style={{ fontFamily: MONO, fontSize: 26, color: GREY, marginTop: 8 }}>
          id=1 &middot; token BERBEDA &middot; tanpa login
        </div>
      </div>
    </div>
  );
};

// Kotak build di conveyor + brankas secret terbuka (acuan anatomy:
// conveyor menyerahkan kotak build, brankas secret terbuka setelahnya).
// Kotak bergerak kanan 120 px lalu berhenti; pintu brankas berputar
// terbuka saat kata "secret" diucapkan.
const VaultBox: React.FC<{
  frame: number;
  local: number;
}> = ({ frame, local }) => {
  const boxX = interpolate(local, [10, 55], [0, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const door = interpolate(local, [55, 75], [0, -105], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const st = enterPopStyle(local, 0, frame, 0, 14);
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 300,
        opacity: st.opacity,
        transform: st.transform,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 56,
          backgroundColor: "#1E1A16",
          border: "3px solid #3A332C",
          borderRadius: 18,
          padding: "26px 28px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 12,
            backgroundColor: "#3A332C",
            border: `3px solid ${WHITE}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: MONO,
            fontSize: 26,
            fontWeight: 700,
            color: WHITE,
            transform: `translateX(${boxX.toFixed(1)}px)`,
            flexShrink: 0,
          }}
        >
          BUILD
        </div>
        <div style={{ fontFamily: MONO, fontSize: 28, color: WHITE, lineHeight: 1.6 }}>
          build #4821 &rarr; artifact.zip
          <div style={{ color: GREY, fontSize: 24 }}>diserahkan ke agent palsu</div>
        </div>
      </div>
      <div
        style={{
          marginTop: 24,
          display: "flex",
          alignItems: "center",
          gap: 24,
          backgroundColor: "#1E1A16",
          border: `3px solid ${RED}`,
          borderRadius: 18,
          padding: "26px 28px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ position: "relative", width: 120, height: 120, flexShrink: 0 }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 12,
              border: `3px solid ${RED}`,
              backgroundColor: "#2A1214",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 120,
              height: 120,
              borderRadius: 12,
              backgroundColor: RED,
              transformOrigin: "left center",
              transform: `rotateY(${door.toFixed(1)}deg)`,
              opacity: door < -90 ? 0 : 1,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: DISPLAY,
              fontSize: 30,
              color: RED,
            }}
          >
            SECRET
          </div>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 28, color: WHITE, lineHeight: 1.6 }}>
          token CI/CD &middot; kunci API
          <div style={{ color: RED, fontSize: 24, fontWeight: 700 }}>
            ikut di dalam build
          </div>
        </div>
      </div>
    </div>
  );
};

// Kartu honeypot watchTowr (S6B): jendela log + radar. Titik radar
// berdenyut saat kata "mencatat" diucapkan.
const HoneypotCard: React.FC<{
  frame: number;
  local: number;
}> = ({ frame, local }) => {
  const ping = 0.5 + 0.5 * Math.sin((2 * Math.PI * frame) / 45);
  const st = enterPopStyle(local, 0, frame, 0, 14);
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 300,
        opacity: st.opacity,
        transform: st.transform,
      }}
    >
      <MockWindow title="honeypot watchTowr - Attacker Eye">
        <div style={{ fontFamily: MONO, fontSize: 28, color: WHITE, lineHeight: 1.7 }}>
          3 Des 2026 &middot; 1 hari setelah disclosure
        </div>
        <div style={{ fontFamily: MONO, fontSize: 28, color: RED, fontWeight: 700, lineHeight: 1.7 }}>
          percobaan serangan tercatat
        </div>
        <div style={{ fontFamily: MONO, fontSize: 24, color: GREY, lineHeight: 1.7 }}>
          POST /app/agents &middot; id tebakan &middot; token berbeda
        </div>
      </MockWindow>
      <div
        style={{
          marginTop: 24,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 18,
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 22,
              height: 22,
              borderRadius: 11,
              backgroundColor: RED,
              opacity: 0.35 + 0.65 * (0.5 + 0.5 * Math.sin((2 * Math.PI * frame) / 45 - i * 1.1)),
              transform: `scale(${(0.8 + 0.4 * ping).toFixed(2)})`,
            }}
          />
        ))}
        <span style={{ fontFamily: SANS, fontSize: 30, fontWeight: 700, color: GREY }}>
          HONEYPOT MENANGKAP PERCOBAAN
        </span>
      </div>
    </div>
  );
};

// Line 1: 1A [0,133), 1B [133,238). Hard cut di frame 133 ("asing,").
// 1A: keyword TANPA LOGIN + jendela server menyerahkan build + pil
// ORANG ASING. 1B: keyword RAHASIA PERUSAHAAN + brankas secret.
const Line1A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[0];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={3} lines={["TANPA LOGIN"]} size={130} top={210} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 420 }}>
        <MockWindow title="server build - teamcity">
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
            build #4821 siap diserahkan
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 700,
              color: RED,
              lineHeight: 1.6,
              ...enterStyle(local, 30, 8),
            }}
          >
            penerima: ??? (tanpa login)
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
          ORANG ASING
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={880} x1={940} y1={880} n={3} color={BLACK} />
      <Cap slide={0} onCream frame={frame} slice={[0, 9]} />
    </AbsoluteFill>
  );
};

const Line1B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 133;
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={133} lines={["RAHASIA", "PERUSAHAAN"]} size={110} top={200} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 500 }}>
        <MockWindow title="brankas secret - server build">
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
            token CI/CD = &quot;••••••••&quot;;
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 700,
              color: RED,
              lineHeight: 1.7,
              ...enterStyle(local, 28, 8),
            }}
          >
            kunci API = &quot;••••••••&quot;;
          </div>
        </MockWindow>
      </div>
      <CtxLabel frame={frame} local={local} delay={45} top={760}>
        DIA TIDAK PERNAH LOGIN SAMA SEKALI
      </CtxLabel>
      <Dots frame={frame} x0={140} y0={880} x1={940} y1={880} n={3} color={BLACK} />
      <Cap slide={0} onCream frame={frame} slice={[9, 17]} />
    </AbsoluteFill>
  );
};

const Line1: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 133 ? <Line1A frame={frame} /> : <Line1B frame={frame} />;

// Line 2: 2A [238,385), 2B [385,502), 2C [502,578). Hard cut di frame
// 385 ("celah") dan 502 ("skornya").
// 2A: kartu CVE besar. 2B: keyword AUTH BYPASS + jendela tanpa akun.
// 2C: count-up gauge 9,1 menurut JetBrains.
const Line2A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[1];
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
          CVE-2026-136858
        </span>
      </div>
      <CtxLabel frame={frame} local={local} delay={40} top={560}>
        DI TEAMCITY ON-PREMISES
      </CtxLabel>
      <Dots frame={frame} x0={140} y0={720} x1={940} y1={720} n={3} />
      <Cap slide={1} onCream={false} frame={frame} slice={[0, 2]} />
    </AbsoluteFill>
  );
};

const Line2B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 385;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={385} lines={["AUTH", "BYPASS"]} size={130} top={210} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 500 }}>
        <MockWindow title="tanpa akun, tanpa password">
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
            tanpa akun, tanpa password
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 700,
              color: RED,
              lineHeight: 1.6,
              ...enterStyle(local, 30, 8),
            }}
          >
            langsung jadi build agent
          </div>
        </MockWindow>
      </div>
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
        <Pill frame={frame} local={local} delay={50} size={36} filled>
          KRITIS
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={880} x1={940} y1={880} n={3} />
      <Cap slide={1} onCream={false} frame={frame} slice={[2, 11]} />
    </AbsoluteFill>
  );
};

const Line2C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 502;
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
        <CountUpDec frame={frame} startF={502} target={9.1} unit="" label="SKOR CVSS 3.1" />
      </div>
      <CtxLabel frame={frame} local={local} delay={30} top={520}>
        MENURUT JETBRAINS
      </CtxLabel>
      <CtxLabel frame={frame} local={local} delay={50} top={580}>
        SKALA 0 SAMPAI 10
      </CtxLabel>
      <Dots frame={frame} x0={140} y0={720} x1={940} y1={720} n={3} />
      <Cap slide={1} onCream={false} frame={frame} slice={[11, 15]} />
    </AbsoluteFill>
  );
};

const Line2: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 385) return <Line2A frame={frame} />;
  if (frame < 502) return <Line2B frame={frame} />;
  return <Line2C frame={frame} />;
};

// Line 3: 3A [578,661), 3B [661,796), 3C [796,873). Hard cut di frame
// 661 ("Penyerang") dan 796 ("lalu").
// 3A: keyword REGISTRASI AGENT + jendela /app/agents.
// 3B: dial ID berhenti di 1 + typing POST /app/agents id=1.
// 3C: keyword TOKEN BERBEDA + jendela token + pil PENDAFTARAN DITERIMA.
const Line3A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[2];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={578} lines={["REGISTRASI", "AGENT"]} size={110} top={200} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 500 }}>
        <MockWindow title="POST /app/agents">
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
            pendaftaran agent baru
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 700,
              color: RED,
              lineHeight: 1.6,
              ...enterStyle(local, 30, 8),
            }}
          >
            tanpa verifikasi identitas
          </div>
        </MockWindow>
      </div>
      <Dots frame={frame} x0={140} y0={820} x1={940} y1={820} n={3} />
      <Cap slide={2} onCream={false} frame={frame} slice={[0, 6]} />
    </AbsoluteFill>
  );
};

const Line3B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 661;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={5} top={210}>
        TEBAK ID AGENT YANG SAH
      </CtxLabel>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 270,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <DialId frame={frame} local={local} stopF={112} />
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 620 }}>
        <MockWindow title="terminal - penyerang">
          <TypeCode local={local} delay={10} code="POST /app/agents  id=1" frame={frame} size={28} />
        </MockWindow>
      </div>
      <CtxLabel frame={frame} local={local} delay={60} top={800}>
        ID DIMULAI DARI ANGKA 1
      </CtxLabel>
      <Dots frame={frame} x0={140} y0={900} x1={940} y1={900} n={3} />
      <Cap slide={2} onCream={false} frame={frame} slice={[6, 19]} />
    </AbsoluteFill>
  );
};

const Line3C: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 796;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={796} lines={["TOKEN", "BERBEDA"]} size={120} top={210} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 470 }}>
        <MockWindow title="token otorisasi">
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 500,
              color: GREY,
              lineHeight: 1.7,
              ...enterStyle(local, 10, 8),
            }}
          >
            token asli: &quot;••••••••&quot;;
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 700,
              color: RED,
              lineHeight: 1.7,
              ...enterStyle(local, 28, 8),
            }}
          >
            token penyerang: &quot;••••••••&quot;;
          </div>
        </MockWindow>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 720,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={50} size={32} filled>
          PENDAFTARAN DITERIMA
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={860} x1={940} y1={860} n={3} />
      <Cap slide={2} onCream={false} frame={frame} slice={[19, 24]} />
    </AbsoluteFill>
  );
};

const Line3: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 661) return <Line3A frame={frame} />;
  if (frame < 796) return <Line3B frame={frame} />;
  return <Line3C frame={frame} />;
};

// Line 4: 4A [873,1002), 4B [1002,1103). Hard cut di frame 1002 ("dan").
// 4A: kartu agent palsu masuk, agent sah tergeser keluar.
// 4B: conveyor build + brankas secret terbuka.
const Line4A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[3];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={5} top={210}>
        SERVER MENGIRA DIA AGENT ASLI
      </CtxLabel>
      <AgentSwap frame={frame} local={local} />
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
        <Pill frame={frame} local={local} delay={75} size={32} filled>
          AGENT #1 DIGESER
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={880} x1={940} y1={880} n={3} />
      <Cap slide={3} onCream={false} frame={frame} slice={[0, 10]} />
    </AbsoluteFill>
  );
};

const Line4B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1002;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={5} top={210}>
        BUILD + SECRET DISERAHKAN
      </CtxLabel>
      <VaultBox frame={frame} local={local} />
      <Dots frame={frame} x0={140} y0={900} x1={940} y1={900} n={3} />
      <Cap slide={3} onCream={false} frame={frame} slice={[10, 19]} />
    </AbsoluteFill>
  );
};

const Line4: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 1002 ? <Line4A frame={frame} /> : <Line4B frame={frame} />;

// Line 5: 5A [1103,1206), 5B [1206,1320). Hard cut di frame 1206
// ("sampai"). 5A: checklist dampak (baca credential, palsukan build).
// 5B: keyword KODE JAHAT + artifact yang dipakai build lain.
const Line5A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[4];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <CtxLabel frame={frame} local={local} delay={5} top={210}>
        DAMPAK SERANGAN
      </CtxLabel>
      <CheckList
        frame={frame}
        local={local}
        items={["BACA CREDENTIAL", "PALSUKAN HASIL BUILD"]}
        top={300}
        delays={[10, 45]}
      />
      <Dots frame={frame} x0={140} y0={700} x1={940} y1={700} n={3} />
      <Cap slide={4} onCream={false} frame={frame} slice={[0, 7]} />
    </AbsoluteFill>
  );
};

const Line5B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1206;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <Keyword frame={frame} startF={1206} lines={["KODE JAHAT"]} size={120} top={210} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 420 }}>
        <MockWindow title="artifact.zip - dipakai build lain">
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
            artifact sudah diubah penyerang
          </div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: 700,
              color: RED,
              lineHeight: 1.6,
              ...enterStyle(local, 30, 8),
            }}
          >
            kode penyerang ikut dieksekusi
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
        <Pill frame={frame} local={local} delay={50} size={36} filled>
          SUPPLY CHAIN
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={880} x1={940} y1={880} n={3} />
      <Cap slide={4} onCream={false} frame={frame} slice={[7, 17]} />
    </AbsoluteFill>
  );
};

const Line5: React.FC<{ frame: number }> = ({ frame }) =>
  frame < 1206 ? <Line5A frame={frame} /> : <Line5B frame={frame} />;

// Line 6: 6A [1320,1584), 6B [1584,1728), 6C [1728,1923). Hard cut di
// frame 1584 ("dan") dan 1728 ("Jadi,").
// 6A: keyword SUDAH DITAMBAL + checklist 3 versi perbaikan.
// 6B: kartu honeypot watchTowr + pil 1 HARI.
// 6C: penutup pertanyaan + "?" raksasa berdenyut selama tail hening
// 2,40 dtk (pola EP 07).
const Line6A: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[5];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={1320} lines={["SUDAH", "DITAMBAL"]} size={120} top={200} />
      <CheckList
        frame={frame}
        local={local}
        items={["VERSI 2026.1.7", "VERSI 2026.2.3", "VERSI 2026.3"]}
        onCream
        top={480}
        delays={[15, 60, 105]}
      />
      <CtxLabel frame={frame} local={local} delay={120} top={850}>
        UPDATE SEKARANG
      </CtxLabel>
      <Dots frame={frame} x0={140} y0={920} x1={940} y1={920} n={3} color={BLACK} />
      <Cap slide={5} onCream frame={frame} slice={[0, 9]} />
    </AbsoluteFill>
  );
};

const Line6B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1584;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <HoneypotCard frame={frame} local={local} />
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
        <Pill frame={frame} local={local} delay={60} size={36} filled>
          1 HARI SETELAH DISCLOSURE
        </Pill>
      </div>
      <Dots frame={frame} x0={140} y0={900} x1={940} y1={900} n={3} />
      <Cap slide={5} onCream={false} frame={frame} slice={[9, 20]} />
    </AbsoluteFill>
  );
};

const Line6C: React.FC<{ frame: number }> = ({ frame }) => {
  const qSt = popStyle(frame, 1810, true, true);
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <Keyword frame={frame} startF={1728} lines={["SUDAH", "DI-PATCH?"]} size={110} top={200} />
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
      <Cap slide={5} onCream frame={frame} slice={[20, 31]} />
    </AbsoluteFill>
  );
};

const Line6: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 1584) return <Line6A frame={frame} />;
  if (frame < 1728) return <Line6B frame={frame} />;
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

export const Video50TeamCity: React.FC = () => {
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
