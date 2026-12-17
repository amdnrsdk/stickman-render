// "DiBalikLayarCacheStampede": format "Di Balik Layar" EP 07.
// Topik: Cache Stampede (thundering herd), konsep backend (BUKAN CVE).
// 5 slide, 67,5 detik, 2025 frame @30fps. (VO 135 kata, 130,8 kata/mnt,
// durasi mengikuti VO)
// Gaya KINETIC TYPE (STYLE.md di projects/style-kinetic-type/), dipelajari
// dari TikTok @anonimustz 30 Nov 2026, dipakai mulai EP 06. Gaya kertas
// cokelat EP 01-05 TIDAK dipakai lagi.
// Palet hanya 4 warna: hitam pekat #121110, krem kertas #F2E8D5,
// putih/abu-abu, merah terang #E5484D. Dua latar sebagai tanda baca:
// krem = hook/bukti/penutup, hitam = narasi cepat.
// Tipografi 3 tingkat, satu font tebal: konteks kecil abu-abu, isi besar
// (Anton), kata kunci jauh lebih besar merah + underline coretan.
// Teks adalah visual utama: layar penuh, kata muncul satu per satu
// pop/scale 0,2-0,4 detik sinkron VO (timing kata HASIL WhisperX,
// captions38.ts). Bukan karaoke.
// Bukti ditempel scrapbook (kartu Facebook berbingkai selotip + label
// tanggal + kredit sumber). Satu perbandingan kunci jadi diagram pil
// dua kolom. Punchline diulang visual ("40.000" dari slide 4 muncul
// lagi di diagram). Penutup tanda tanya raksasa merah + ajakan komentar.
// Pacing 15-20 beat, tiap beat 2-4 detik, satu pelambatan di diagram
// slide 5. Transisi antar slide halus 14 frame (pola EP 06 v2). Tanpa gerakan kamera.
// VO ElevenLabs Alvar (voice_id 8py0rPdIK626Y4I858QV, model eleven_v4),
// 1 take per baris: L1t1 / L2t2 / L3t1 / L4t1 / L5t1, spread median
// pitch 1,12 st. Mix 67,500 dtk, -15,0 LUFS.
// PENYELARASAN KE EP 06 (30 Nov 2026): header gaya EP 06 (teks
// "DI BALIK LAYAR" polos + chip "EP 07" outline merah) di semua slide,
// grain kertas diperkuat + lapis drift (aturan latar EP 06), busur
// hitam gaya EP 06 (pusat 540,2050), elemen pengisi di area kosong
// (kartu S1, baris rumus S4, chip 5A, baris 5B, pil rekap penutup).
// Script, VO, mix, caption, timing slide, durasi 2025 frame TIDAK berubah.
// VERSI v2 GAYA KOMBINASI (1 Des 2026): gaya @galihry.id di-port
// dari video percobaan gaya kombinasi (mockup UI beranimasi, efek
// ketik di code strip, pil langkah bernomor, chip checklist dengan
// centang). Identitas dipertahankan: palet krem-hitam-merah, keyword
// raksasa Anton, kinetic type pop sinkron VO, kartu bukti ditempel,
// "?" raksasa + "Tulis di komentar", zona aman bawah 400 px. S3
// dipecah 3A/3B (hard cut frame 615), S4 dipecah 4A/4B (hard cut
// frame 1062) + kinetic text L4 + animasi rumus (titik, denyut pil,
// count-up 40.000, kartu melayang). Chip header kembali "EP 07".
// v1 diarsipkan di Video38CacheStampede-v1.tsx.
// Semua diagram dari div/SVG, tanpa prop GLB, tanpa karakter, tanpa
// watermark (watermark "newdev" tengah ditempel belakangan pakai ffmpeg).
// Zona aman bawah 400 px kosong (konten di atas y=1520).
// FAKTA (riset 30 Nov 2026, lihat REFERENCES.md): cache stampede =
// satu key kedaluwarsa lalu ribuan request serbu DB barengan; di lokal
// tidak terasa karena 1 pengguna; hit rate 99,9 persen artinya DB cuma
// melihat 1 dari 1.000 request; Facebook down 2,5 jam 23 Sep 2010 karena
// herd; rumus query = laju request x waktu rebuild; ilustrasi 50.000
// req/detik x 0,8 detik = 40.000 query (ILUSTRASI, bukan benchmark);
// perbaikan lock sebelum rebuild + stale-while-revalidate; kode satu
// baris SET lock:produk:42 1 NX PX 5000.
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
import { CAPTIONS, type KaraokeWord } from "./captions38";

const FPS = 30;
const BLACK = "#121110";
const CREAM = "#F2E8D5";
const PAPER = "#FBF6EA";
const WHITE = "#FFFFFF";
const GREY = "#9A938A";
const GREY_DARK = "#6E675C";
const RED = "#E5484D";
const DISPLAY = "'Anton', 'Arial Narrow', sans-serif";
const SANS = "'Poppins', Arial, Helvetica, sans-serif";
const MONO = "'JetBrains Mono', Menlo, Consolas, monospace";

// Batas slide (frame): penempatan VO rapat 0.00 / 7.95 / 16.09 / 29.50 / 47.88 dtk.
// Durasi total 2025 frame (67,5 dtk). slideIndex tidak dipakai lagi
// (komponen utama memakai SLIDE_STARTS + SlideShell), dihapus.

// Napas 0..1 (0,5 di tengah), periode `period` frame, fase `phase` frame.
const breathe = (frame: number, period: number, phase = 0): number =>
  0.5 + 0.5 * Math.sin((2 * Math.PI * (frame + phase)) / period);

// Pop dengan spring (kata): scale 0.6 ke 1 dengan overshoot kecil.
const popStyle = (frame: number, startF: number, big = false): React.CSSProperties => {
  const raw = spring({
    frame: frame - startF,
    fps: FPS,
    config: { damping: 12, stiffness: 200, mass: 0.55 },
  });
  const s = Math.min(big ? 1.15 : 1.08, Math.max(0, raw));
  const base = big ? 0.5 : 0.6;
  const span = big ? 0.65 : 0.4;
  return {
    opacity: interpolate(raw, [0, 0.6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    transform: `scale(${(base + span * s).toFixed(4)})`,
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

// Tekstur kertas: noise fractal, aturan latar EP 06 (baseFrequency 0.5,
// 3 oktaf, matriks alpha 0.75, opacity 0.20 di krem / 0.09 di hitam).
// Krem dinaikkan dari 0.13 (30 Nov 2026, bill: latar krem masih polos).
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

// Lapisan grain: satu statis + satu drift ±6px (siklus 8 detik), aturan EP 06.
// Krem dapat satu lapis lagi (counter-drift) supaya tekstur kertas benar-benar
// kelihatan (30 Nov 2026, bill: latar krem masih polos). Hitam tetap 2 lapis.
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
// (pusat 540,2050, jari-jari 800/1000/1200/1400).
const BlackArcs: React.FC = () => (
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
);

// Busur konsentris + diagonal + lengkung samar di latar krem, cerminan
// BlackArcs (30 Nov 2026, bill: latar krem masih polos). Jari-jari besar
// (1500-2050, pusat 540,2050) supaya busur menyapu pita kosong atas
// (y 150-450 di S1) yang tidak terjangkau busur hitam. Tone krem gelap
// #C9BB96-#D8CCAF, cukup kontras untuk kelihatan di still, tetap halus.
const CreamArcs: React.FC = () => (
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
);

// Header gaya EP 06 di semua slide: teks "DI BALIK LAYAR" polos
// (Poppins 800, 28px) + chip "EP 07" outline merah.
const Header: React.FC<{ onCream: boolean; frame: number }> = ({
  onCream,
  frame,
}) => (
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
        ...enterStyle(frame, 4, 10),
      }}
    >
      EP 07
    </div>
  </>
);

// Kombinasi (elemen 1): jendela mockup UI dari div.
// Bilah judul: 3 titik + nama jendela mono + pil status kanan.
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

// Satu kata kinetik: pop saat waktunya tiba, lalu diam.
type Role = "body" | "ctx" | "key";
const Word: React.FC<{
  word: KaraokeWord;
  role: Role;
  onCream: boolean;
  frame: number;
}> = ({ word, role, onCream, frame }) => {
  const startF = Math.round(word.start * FPS);
  const style = popStyle(frame, startF, role === "key");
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
          // kunci berurutan menyatu jadi "1dari1.000" (still v2).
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
      {word.t.trim()}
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
// (terlihat di still v1: "serbu" menutup "request", "cache" menabrak
// "kodenya. Namanya"). Break hanya sebelum kata kunci pertama dari
// satu rangkaian kata kunci berurutan, jadi "1 dari 1.000" tetap
// satu baris.
const WordFlow: React.FC<{
  slide: number;
  roles: Role[];
  onCream: boolean;
  slice?: [number, number];
}> = ({ slide, roles, onCream, slice }) => {
  const frame = useCurrentFrame();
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
      <Word key={i} word={w} role={role} onCream={onCream} frame={frame} />,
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

// Pil label diagram: pop + naik.
const Pill: React.FC<{
  frame: number;
  startF: number;
  label: string;
  bg: string;
  color: string;
  border?: string;
}> = ({ frame, startF, label, bg, color, border }) => {
  const e = enter(frame, startF, 8);
  return (
    <div
      style={{
        opacity: e,
        transform: `translateY(${((1 - e) * 24).toFixed(1)}px)`,
        backgroundColor: bg,
        color,
        border: border ?? "none",
        borderRadius: 999,
        padding: "16px 30px",
        fontFamily: DISPLAY,
        fontSize: 40,
        letterSpacing: 1,
        textAlign: "center",
      }}
    >
      {label}
    </div>
  );
};

// transisi halus 14 frame (pola EP 06 v2) antar slide.
// Slide masuk: opacity 0 ke 1 + naik 16 px. Slide keluar: naik 90 px
// + memudar di bawahnya. Dipakai SlideShell di komponen utama.
const TRANS = 14;
const SLIDE_STARTS = [0, 239, 483, 885, 1436];
// Hard cut di dalam slide (pola 5A/5B), revisi v2 1 Des 2026.
// 3A -> 3B frame 615: "cepat." berakhir 20.29 dtk (frame 609),
// "Cache" mulai 20.73 dtk (frame 622). 4A -> 4B frame 1062:
// "2010." berakhir 35.18 dtk (frame 1055), "Rumusnya:" mulai
// 35.64 dtk (frame 1069).
const SPLIT3 = 615;
const SPLIT4 = 1062;

const SlideShell: React.FC<{ index: number; children: React.ReactNode }> = ({
  index,
  children,
}) => {
  const frame = useCurrentFrame();
  const start = SLIDE_STARTS[index];
  const end = index < 4 ? SLIDE_STARTS[index + 1] : 2025;
  const inP =
    index === 0
      ? 1
      : interpolate(frame - (start - TRANS), [0, TRANS], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
  const outP =
    index === 4
      ? 1
      : interpolate(frame - (end - TRANS), [0, TRANS], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
  const opacity = Math.min(inP, outP);
  const rise = (1 - inP) * 16 + (1 - outP) * 90;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        transform: `translateY(${(-rise).toFixed(1)}px)`,
      }}
    >
      {children}
    </div>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 1: hook, latar krem. Kata kunci CACHE STAMPEDE merah raksasa. */
/* ---------------------------------------------------------------- */
const Slide1: React.FC = () => {
  const frame = useCurrentFrame();
  const roles: Role[] = [
    "body", "body", "body", "body", "body", "body", "body", "body",
    "body", "body", "ctx", "ctx", "ctx", "ctx", "key", "key",
  ];
  const kw = CAPTIONS[0][14].start; // "cache"
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 64,
          right: 64,
          bottom: 500,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={0} roles={roles} onCream />
      </div>
      {/* Kartu bukti ditempel di bawah kata kunci (aturan latar EP 06):
          masuk saat kata kunci "cache" muncul, isi dari naskah L2/L4. */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 1290,
          width: 800,
          background: PAPER,
          border: "2px solid rgba(18,17,16,0.25)",
          borderRadius: 8,
          boxShadow: "8px 10px 0 rgba(18,17,16,0.10), 8px 14px 28px rgba(0,0,0,0.22)",
          padding: "26px 36px 24px",
          boxSizing: "border-box",
          textAlign: "center",
          opacity: enterStyle(frame, Math.round(kw * FPS), 16).opacity,
          transform: `rotate(-1deg) translateY(${((1 - (enterStyle(frame, Math.round(kw * FPS), 16).opacity as number)) * 16).toFixed(1)}px)`,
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
            border: "1px solid rgba(18,17,16,0.12)",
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
            border: "1px solid rgba(18,17,16,0.12)",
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
          SATU KEY KEDALUWARSA
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: BLACK,
            marginTop: 10,
          }}
        >
          ribuan request serbu DB barengan
        </div>
        <div
          style={{
            fontSize: 24,
            color: GREY_DARK,
            marginTop: 8,
          }}
        >
          Contoh nyata: Facebook down 2,5 jam · 23 Sep 2010
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 2: mekanisme, latar hitam. Titik request menyerbu kotak DB,  */
/* kotak DB bergetar merah saat kata "serbu" diucapkan.              */
/* ---------------------------------------------------------------- */
const Slide2: React.FC = () => {
  const frame = useCurrentFrame();
  const roles: Role[] = [
    "body", "body", "body", "body", "body", "body", "body", "body",
    "key", "body", "body", "body", "body", "body", "body", "body",
    "body", "body",
  ];
  // Jendela kata "serbu": 11.22-11.56 dtk = frame 337-347.
  const shaking = frame >= 337 && frame <= 352;
  const shakeX = shaking ? 10 * Math.sin((frame - 337) * 1.8) : 0;
  const dots = [0, 1, 2, 3, 4, 5, 6, 7];
  // counter request naik 0 ke 50.000 selama slide 2 (angka dari
  // ilustrasi L4: 50.000 req/detik).
  const reqCount = Math.round(
    interpolate(frame, [239, 480], [0, 50000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const loadPct = Math.round((reqCount / 50000) * 100);
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div
        style={{
          position: "absolute",
          top: 330,
          left: 64,
          right: 64,
          height: 620,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={1} roles={roles} onCream={false} />
      </div>
      {/* Kombinasi (elemen 1): dashboard cache sebagai mockup UI.
          Counter REQUEST/DETIK naik 0 ke 50.000 seiring VO (angka dari
          ilustrasi L4), jalur titik mengalir ke kotak DB yang bergetar
          merah saat kata "serbu", bar DB LOAD terisi merah, pil
          "KEY EXPIRED" muncul saat kata "kedaluwarsa" (frame 268). */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1060,
        }}
      >
        <MockWindow
          title="CACHE DASHBOARD"
          right={
            <span
              style={{
                backgroundColor: RED,
                color: WHITE,
                fontFamily: SANS,
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: 2,
                padding: "8px 18px",
                borderRadius: 999,
                opacity: enter(frame, 268, 10),
              }}
            >
              KEY EXPIRED
            </span>
          }
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            {/* Counter request */}
            <div style={{ width: 300, flexShrink: 0 }}>
              <div
                style={{
                  fontFamily: DISPLAY,
                  fontSize: 84,
                  lineHeight: 1,
                  color: RED,
                }}
              >
                {reqCount.toLocaleString("id-ID")}
              </div>
              <div
                style={{
                  fontFamily: SANS,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: GREY,
                  marginTop: 10,
                }}
              >
                REQUEST / DETIK
              </div>
            </div>
            {/* Jalur titik request */}
            <div
              style={{
                flex: 1,
                height: 120,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 58,
                  height: 4,
                  backgroundColor: "#3A332C",
                  borderRadius: 2,
                }}
              />
              {dots.map((i) => {
                const x = ((frame - 239) * 5 + i * 55) % 300;
                const fade = interpolate(x, [220, 290], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: x,
                      top: 49,
                      width: 22,
                      height: 22,
                      borderRadius: 11,
                      backgroundColor: i % 2 === 0 ? WHITE : RED,
                      opacity: fade,
                    }}
                  />
                );
              })}
            </div>
            {/* Kotak database */}
            <div
              style={{
                width: 160,
                height: 150,
                flexShrink: 0,
                border: `5px solid ${shaking ? RED : WHITE}`,
                borderRadius: 18,
                backgroundColor: "#121110",
                transform: `translateX(${shakeX.toFixed(1)}px)`,
                boxShadow: shaking ? `0 0 34px ${RED}88` : "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 90,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: shaking ? RED : WHITE,
                }}
              />
              <div
                style={{
                  width: 90,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: shaking ? RED : WHITE,
                }}
              />
              <div
                style={{
                  width: 90,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: shaking ? RED : WHITE,
                }}
              />
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: 24,
                  fontWeight: 700,
                  color: shaking ? RED : WHITE,
                  marginTop: 8,
                }}
              >
                DB
              </div>
            </div>
          </div>
          {/* Bar DB LOAD */}
          <div style={{ marginTop: 22 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: SANS,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 2,
                color: GREY,
                marginBottom: 8,
              }}
            >
              <span>DB LOAD</span>
              <span style={{ color: RED }}>{loadPct}%</span>
            </div>
            <div
              style={{
                height: 16,
                backgroundColor: "#3A332C",
                borderRadius: 8,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${loadPct}%`,
                  backgroundColor: RED,
                  borderRadius: 8,
                }}
              />
            </div>
          </div>
        </MockWindow>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 3: kenapa tidak terasa, latar hitam. Revisi v2: dipecah    */
/* 3A/3B (hard cut frame 615) karena 27 kata sekaligus terlalu      */
/* panjang. 3A: kalimat pertama saja. 3B: kalimat kedua + ketiga    */
/* + mockup DB MONITOR. "1.000" dicoret jadi "1".                   */
/* ---------------------------------------------------------------- */
// 3A frame 483-614: kalimat pertama L3 (kata 0-10).
const Slide3A: React.FC = () => {
  const frame = useCurrentFrame();
  const rolesA: Role[] = new Array(11).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 64,
          right: 64,
          bottom: 500,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={2} roles={rolesA} onCream={false} slice={[0, 11]} />
      </div>
    </AbsoluteFill>
  );
};

// 3B frame 615-884: kalimat kedua dan ketiga L3 (kata 11-26) +
// mockup DB MONITOR. Timing mockup tetap absolut (vis 815, strike
// 827, pil kaki 827) karena timing VO tidak berubah.
const Slide3B: React.FC = () => {
  const frame = useCurrentFrame();
  const rolesB: Role[] = [
    "ctx", "ctx", "ctx", "ctx", "body", "body", "body", "body", "body",
    "ctx", "ctx", "ctx", "key", "key", "key", "body",
  ];
  // Kata kunci "1" mulai frame 815 (27.17 dtk).
  const vis = enter(frame, 815, 10);
  const strike = interpolate(frame - 827, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 64,
          right: 64,
          height: 600,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={2} roles={rolesB} onCream={false} slice={[11, 27]} />
      </div>
      {/* Kombinasi (elemen 1): "1.000 dicoret jadi 1" dibungkus
          jendela monitor DB, dengan pil "HIT RATE 99,9%" dan pil kaki
          "REQUEST DITERIMA 1.000" / "YANG DILIHAT DB: 1". */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1040,
          opacity: vis,
        }}
      >
        <MockWindow
          title="DB MONITOR"
          right={
            <span
              style={{
                backgroundColor: RED,
                color: WHITE,
                fontFamily: SANS,
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: 2,
                padding: "8px 18px",
                borderRadius: 999,
                opacity: enter(frame, 718, 10),
              }}
            >
              HIT RATE 99,9%
            </span>
          }
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 40,
            }}
          >
            <div style={{ position: "relative" }}>
              <span
                style={{
                  fontFamily: DISPLAY,
                  fontSize: 150,
                  color: GREY,
                  lineHeight: 1,
                }}
              >
                1.000
              </span>
              <span
                style={{
                  position: "absolute",
                  left: -10,
                  right: -10,
                  top: "52%",
                  height: 12,
                  backgroundColor: RED,
                  borderRadius: 6,
                  transform: `scaleX(${strike.toFixed(3)})`,
                  transformOrigin: "left center",
                }}
              />
            </div>
            <span
              style={{
                fontFamily: DISPLAY,
                fontSize: 110,
                color: WHITE,
                lineHeight: 1,
              }}
            >
              →
            </span>
            <span
              style={{
                fontFamily: DISPLAY,
                fontSize: 210,
                color: RED,
                lineHeight: 1,
              }}
            >
              1
            </span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 16,
              marginTop: 28,
              opacity: enter(frame, 827, 10),
            }}
          >
            <span
              style={{
                border: `2px solid ${GREY}`,
                borderRadius: 999,
                padding: "12px 22px",
                fontFamily: SANS,
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: 1,
                color: PAPER,
                whiteSpace: "nowrap",
              }}
            >
              REQUEST DITERIMA 1.000
            </span>
            <span
              style={{
                backgroundColor: RED,
                borderRadius: 999,
                padding: "12px 22px",
                fontFamily: SANS,
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: 1,
                color: WHITE,
                whiteSpace: "nowrap",
              }}
            >
              YANG DILIHAT DB: 1
            </span>
          </div>
        </MockWindow>
      </div>
    </AbsoluteFill>
  );
};

// Slide 3: 3A [483,615), 3B [615,885). Hard cut di frame 615:
// "cepat." berakhir 20.29 dtk (frame 609), "Cache" mulai 20.73 dtk
// (frame 622).
const Slide3: React.FC = () => {
  const frame = useCurrentFrame();
  const renderA = frame >= 483 && frame < SPLIT3;
  const renderB = frame >= SPLIT3 && frame < 885;
  return (
    <>
      {renderA && <Slide3A />}
      {renderB && <Slide3B />}
    </>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 4: dampak, latar krem. Revisi v2: dipecah 4A/4B (hard cut  */
/* frame 1062) dan ditambah kinetic text L4 seperti slide lain.     */
/* 4A: kalimat pertama + kartu scrapbook FACEBOOK/DOWN 2,5 JAM      */
/* yang dipadatkan + subtitle v3 (kalimat pertama L4 utuh) di bawah */
/* kartu, y1240. 4B: kalimat rumus + ilustrasi + visual rumus:      */
/* titik merah menyusuri baris pil, pil hasil berdenyut, angka       */
/* 40.000 menghitung naik, kartu melayang pelan. Baris kecil        */
/* abu-abu y1330 v1 DIHAPUS karena sudah diganti kinetic text.      */
/* ---------------------------------------------------------------- */
// 4A frame 885-1061: kalimat pertama L4 (kata 0-12) + kartu
// scrapbook FACEBOOK/DOWN 2,5 JAM yang dipadatkan (tanggal tetap).
const Slide4A: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - 885;
  const rolesA: Role[] = new Array(13).fill("body");
  // Kartu melayang pelan +-3 px, periode 240 frame (8 dtk), fase 0.
  const floatY = 3 * Math.sin((2 * Math.PI * frame) / 240);
  const cardE = enter(local, 0);
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 64,
          right: 64,
          height: 460,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={3} roles={rolesA} onCream slice={[0, 13]} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 800,
          left: 80,
          right: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            opacity: cardE,
            width: 920,
            backgroundColor: PAPER,
            borderRadius: 8,
            padding: "52px 56px 44px",
            transform: `translateY(${((1 - cardE) * 24 + floatY).toFixed(1)}px) rotate(-2deg)`,
            boxShadow: "0 18px 40px rgba(18,17,16,0.28)",
            position: "relative",
          }}
        >
          {/* Selotip */}
          <div
            style={{
              position: "absolute",
              top: -22,
              left: 60,
              width: 180,
              height: 44,
              backgroundColor: "rgba(255,255,255,0.55)",
              transform: "rotate(-4deg)",
              boxShadow: "0 2px 6px rgba(18,17,16,0.18)",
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
              boxShadow: "0 2px 6px rgba(18,17,16,0.18)",
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span
              style={{
                fontFamily: DISPLAY,
                fontSize: 54,
                color: BLACK,
                letterSpacing: 1,
              }}
            >
              FACEBOOK
            </span>
            <span
              style={{
                backgroundColor: RED,
                color: WHITE,
                fontFamily: DISPLAY,
                fontSize: 30,
                letterSpacing: 1,
                padding: "8px 20px",
                borderRadius: 999,
              }}
            >
              23 SEPTEMBER 2010
            </span>
          </div>
          <div
            style={{
              ...enterStyle(local, 21, 16),
              fontFamily: DISPLAY,
              fontSize: 118,
              lineHeight: 1.05,
              color: BLACK,
              marginTop: 34,
            }}
          >
            DOWN 2,5 JAM
          </div>
          <div
            style={{
              fontFamily: SANS,
              fontWeight: 500,
              fontSize: 26,
              color: GREY_DARK,
              marginTop: 34,
            }}
          >
            Sumber: engineering.fb.com
          </div>
        </div>
      </div>
      {/* Subtitle v3: kalimat pertama L4 utuh di bawah kartu FACEBOOK. */}
      <div
        style={{
          position: "absolute",
          top: 1240,
          left: 80,
          right: 80,
          opacity: cardE,
          fontFamily: SANS,
          fontWeight: 500,
          fontSize: 30,
          lineHeight: 1.4,
          color: GREY_DARK,
          textAlign: "center",
        }}
      >
        Facebook pernah down dua setengah jam karena herd seperti ini, 23
        September 2010.
      </div>
    </AbsoluteFill>
  );
};

// 4B frame 1062-1435: kalimat rumus + ilustrasi L4 (kata 13-34) +
// visual rumus: kartu rumus (count-up 40.000), rel titik di atas
// baris pil, pil hasil berdenyut. Hanya "40.000" kata kunci (kata
// "query." tetap body supaya frasa muat satu baris).
const Slide4B: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - 1062;
  const rolesB: Role[] = [
    "body", "body", "body", "body", "body", "body", "body", "body", "body", "body",
    "body", "body", "body", "body", "body", "body", "body", "body", "body", "body",
    "key", "body",
  ];
  // Kartu rumus melayang pelan +-3 px, periode 240 frame, fase 120
  // (beda dengan kartu 4A supaya tidak serempak).
  const floatY = 3 * Math.sin((2 * Math.PI * (frame + 120)) / 240);
  const cardE = enter(local, 0);
  // Count-up 40.000: 0 ke 40.000 selama frame 1385-1415, sinkron
  // dengan kata "40.000" (diucapkan 1385-1404) + "query." (1405-1415).
  const countE = interpolate(frame - 1385, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const countVal = Math.round(40000 * countE);
  // Denyut pil hasil: mulai saat kata "40.000" diucapkan (1385),
  // berdenyut pelan sesudahnya (periode 75 frame).
  const pulse = frame >= 1385 ? breathe(frame, 75) : 0;
  // Titik merah menyusuri baris pil rumus, sinkron kata yang
  // diucapkan: "50.000" 1247, "0,8" 1325, "40.000" 1385.
  const dotX = interpolate(
    frame,
    [1247, 1325, 1385],
    [262, 575, 853],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const dotScale = frame >= 1385 ? 1 + 0.15 * breathe(frame, 75) : 1;
  // Masuk pil hasil, sinkron kata "40.000" (1385).
  const resE = enter(frame, 1385, 8);
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} />
      <div
        style={{
          position: "absolute",
          top: 190,
          left: 64,
          right: 64,
          height: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={3} roles={rolesB} onCream slice={[13, 35]} />
      </div>
      {/* Kartu rumus */}
      <div
        style={{
          position: "absolute",
          top: 1010,
          left: 80,
          right: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            opacity: cardE,
            width: 920,
            backgroundColor: PAPER,
            borderRadius: 8,
            padding: "40px 56px 36px",
            transform: `translateY(${((1 - cardE) * 24 + floatY).toFixed(1)}px) rotate(-1deg)`,
            boxShadow: "0 18px 40px rgba(18,17,16,0.28)",
            position: "relative",
          }}
        >
          {/* Selotip */}
          <div
            style={{
              position: "absolute",
              top: -22,
              left: 60,
              width: 180,
              height: 44,
              backgroundColor: "rgba(255,255,255,0.55)",
              transform: "rotate(-4deg)",
              boxShadow: "0 2px 6px rgba(18,17,16,0.18)",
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
              boxShadow: "0 2px 6px rgba(18,17,16,0.18)",
            }}
          />
          <div
            style={{
              ...enterStyle(frame, 1069, 16),
              fontFamily: MONO,
              fontSize: 36,
              fontWeight: 500,
              color: BLACK,
            }}
          >
            query = laju request × waktu rebuild
          </div>
          <div
            style={{
              ...enterStyle(frame, 1385, 10),
              fontFamily: DISPLAY,
              fontSize: 128,
              lineHeight: 1.05,
              color: RED,
              marginTop: 22,
            }}
          >
            {countVal.toLocaleString("id-ID")} QUERY
          </div>
          <div
            style={{
              ...enterStyle(frame, 1218, 12),
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 32,
              color: GREY_DARK,
              marginTop: 18,
            }}
          >
            Ilustrasi: 50.000 request/detik × 0,8 detik
          </div>
        </div>
      </div>
      {/* Rel titik di atas baris pil rumus */}
      <div
        style={{
          position: "absolute",
          left: 100,
          right: 100,
          top: 1392,
          height: 4,
          backgroundColor: "#D8CCAF",
          borderRadius: 2,
          opacity: enter(frame, 1218, 10),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: dotX - 9,
          top: 1385,
          width: 18,
          height: 18,
          borderRadius: 9,
          backgroundColor: RED,
          opacity: frame >= 1247 ? 1 : 0,
          transform: `scale(${dotScale.toFixed(3)})`,
          boxShadow: `0 0 12px ${RED}`,
        }}
      />
      {/* Baris pil rumus */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1410,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            ...enterStyle(frame, 1247, 12),
            background: PAPER,
            border: `2px solid ${BLACK}`,
            borderRadius: 999,
            padding: "14px 24px",
            fontFamily: SANS,
            fontSize: 30,
            fontWeight: 800,
            color: BLACK,
            whiteSpace: "nowrap",
          }}
        >
          50.000 req/detik
        </div>
        <span
          style={{
            ...enterStyle(frame, 1290, 12),
            fontFamily: DISPLAY,
            fontSize: 40,
            color: RED,
          }}
        >
          ×
        </span>
        <div
          style={{
            ...enterStyle(frame, 1325, 12),
            background: PAPER,
            border: `2px solid ${BLACK}`,
            borderRadius: 999,
            padding: "14px 24px",
            fontFamily: SANS,
            fontSize: 30,
            fontWeight: 800,
            color: BLACK,
            whiteSpace: "nowrap",
          }}
        >
          0,8 DETIK
        </div>
        <span
          style={{
            ...enterStyle(frame, 1360, 12),
            fontFamily: DISPLAY,
            fontSize: 40,
            color: RED,
          }}
        >
          =
        </span>
        <div
          style={{
            opacity: resE,
            transform: `translateY(${((1 - resE) * 24).toFixed(1)}px) scale(${(1 + 0.04 * pulse).toFixed(4)})`,
            boxShadow: `0 0 ${(18 * pulse).toFixed(0)}px rgba(229,72,77,${(0.45 * pulse).toFixed(2)})`,
            background: RED,
            border: `2px solid ${RED}`,
            borderRadius: 999,
            padding: "14px 24px",
            fontFamily: SANS,
            fontSize: 30,
            fontWeight: 800,
            color: WHITE,
            whiteSpace: "nowrap",
          }}
        >
          40.000 QUERY
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Slide 4: 4A [885,1062), 4B [1062,1436). Hard cut di frame 1062:
// "2010." berakhir 35.18 dtk (frame 1055), "Rumusnya:" mulai
// 35.64 dtk (frame 1069).
const Slide4: React.FC = () => {
  const frame = useCurrentFrame();
  const renderA = frame >= 885 && frame < SPLIT4;
  const renderB = frame >= SPLIT4 && frame < 1436;
  return (
    <>
      {renderA && <Slide4A />}
      {renderB && <Slide4B />}
    </>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 5: perbaikan + diagram + penutup.                           */
/*  5A frame 1436-1692: kata L5 0-19, latar hitam.                   */
/*  5B frame 1693-1831: strip kode + diagram dua kolom, latar hitam. */
/*  5C frame 1832-2024: pertanyaan + ajakan komentar, latar krem.    */
/* ---------------------------------------------------------------- */
// Slide 5 dipecah jadi 5A/5B/5C supaya 5B ke 5C bisa crossfade
// 14 frame (pola EP 06 v2). 5A ke 5B tetap hard cut (satu latar hitam).
const Slide5C: React.FC = () => {
  const frame = useCurrentFrame();
  {
    // Bagian C: penutup, latar krem, tanda tanya raksasa berdenyut.
    // Kata 24-31 (pertanyaan, "stampede?" kata kunci), kata 32-34
    // ("Tulis di komentar.") tampil sebagai baris ajakan terpisah.
    const q = breathe(frame, 75);
    const qRoles: Role[] = [
      "body", "body", "body", "body", "body", "body", "body", "key",
    ];
    return (
      <AbsoluteFill style={{ backgroundColor: CREAM }}>
        <CreamArcs />
        <GrainLayer frame={frame} />
        <Header onCream frame={frame} />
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
          <WordFlow slide={4} roles={qRoles} onCream slice={[24, 32]} />
          <div
            style={{
              ...enterStyle(frame, 1931, 14),
              fontFamily: SANS,
              fontWeight: 800,
              fontSize: 56,
              color: BLACK,
              textAlign: "center",
            }}
          >
            Tulis di komentar.
          </div>
        </div>
        {/* Pil rekap (aturan penutup EP 06): masuk setelah ajakan komentar. */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 1360,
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
              ...enterStyle(frame, 1940, 12),
            }}
          >
            CACHE STAMPEDE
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
              ...enterStyle(frame, 1948, 12),
            }}
          >
            40.000 QUERY
          </div>
        </div>
      </AbsoluteFill>
    );
  }
};

const Slide5B: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - 1436;
  {
    // Bagian B: strip kode + diagram dua kolom, latar hitam.
    // Denyut glow halus di strip kode selama token dibacakan (frame
    // 1736-1818) sampai akhir bagian: ekor setelah pil terakhir
    // (1784) sampai cut (1831) jadi tidak diam, tanpa ubah layout.
    const tokenGlow =
      frame >= 1736
        ? 0.5 + 0.5 * Math.sin(((frame - 1736) * 2 * Math.PI) / 45)
        : 0;
    // Kombinasi (elemen 2): kode diketik huruf demi huruf selama
    // token diucapkan (frame 1736-1818, 31 karakter, ~2,65 frame/huruf).
    const CODE = "SET lock:produk:42 1 NX PX 5000";
    const typedCount = Math.max(
      0,
      Math.min(CODE.length, Math.floor((frame - 1736) / 2.65) + 1),
    );
    const typed = CODE.slice(0, typedCount);
    const cursorOn = Math.floor(frame / 12) % 2 === 0;
    return (
      <AbsoluteFill style={{ backgroundColor: BLACK }}>
        <BlackArcs />
        <GrainLayer frame={frame} dark />
        <Header onCream={false} frame={frame} />
        <div
          style={{
            position: "absolute",
            top: 300,
            left: 72,
            right: 72,
          }}
        >
          <div
            style={{
              ...enterStyle(local, 257, 20),
              fontFamily: SANS,
              fontWeight: 700,
              fontSize: 32,
              letterSpacing: 3,
              color: GREY,
              marginBottom: 18,
            }}
          >
            SATU BARIS KODE
          </div>
          {/* Kombinasi (elemen 1+2): strip kode jadi jendela
              "REDIS CLI" dan kodenya diketik huruf demi huruf dengan
              kursor blok merah berkedip, sinkron dengan token yang
              diucapkan. Denyut glow halus dipertahankan dari EP 07. */}
          <div style={{ ...enterStyle(local, 257, 20) }}>
            <MockWindow title="REDIS CLI">
              <div
                style={{
                  fontFamily: MONO,
                  fontWeight: 700,
                  fontSize: 40,
                  color: WHITE,
                  whiteSpace: "nowrap",
                  textShadow: `0 0 ${(24 * tokenGlow).toFixed(0)}px rgba(229,72,77,${(0.35 * tokenGlow).toFixed(2)})`,
                }}
              >
                <span style={{ color: RED }}>&gt; </span>
                {typed}
                <span
                  style={{
                    display: "inline-block",
                    width: 20,
                    height: 44,
                    backgroundColor: RED,
                    marginLeft: 6,
                    verticalAlign: "-8px",
                    opacity: cursorOn ? 1 : 0,
                  }}
                />
              </div>
            </MockWindow>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            top: 760,
            left: 72,
            right: 72,
            display: "flex",
            gap: 36,
          }}
        >
          {/* Kolom kiri: tanpa lock */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#2A1512",
              border: `3px solid ${RED}55`,
              borderRadius: 20,
              padding: "34px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 22,
              alignItems: "center",
            }}
          >
            <div
              style={{
                ...enterStyle(local, 264, 14),
                fontFamily: DISPLAY,
                fontSize: 42,
                color: RED,
                letterSpacing: 1,
              }}
            >
              TANPA LOCK
            </div>
            <Pill
              frame={frame}
              startF={1740}
              label="40.000 QUERY"
              bg={RED}
              color={WHITE}
            />
            <Pill
              frame={frame}
              startF={1752}
              label="DB KEOK"
              bg="transparent"
              color={RED}
              border={`3px solid ${RED}`}
            />
          </div>
          {/* Kolom kanan: dengan lock */}
          <div
            style={{
              flex: 1,
              backgroundColor: PAPER,
              borderRadius: 20,
              padding: "34px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 22,
              alignItems: "center",
            }}
          >
            <div
              style={{
                ...enterStyle(local, 270, 14),
                fontFamily: DISPLAY,
                fontSize: 42,
                color: BLACK,
                letterSpacing: 1,
              }}
            >
              DENGAN LOCK
            </div>
            <Pill
              frame={frame}
              startF={1764}
              label="1 QUERY"
              bg={BLACK}
              color={WHITE}
            />
            <Pill
              frame={frame}
              startF={1776}
              label="SISANYA TUNGGU"
              bg="transparent"
              color={BLACK}
              border={`3px solid ${BLACK}`}
            />
          </div>
        </div>
        {/* Baris perbaikan kedua (pengisi area kosong bawah, verbatim L5). */}
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 72,
            top: 1300,
            textAlign: "center",
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: 32,
            color: GREY,
            ...enterStyle(local, 320, 12),
          }}
        >
          Atau sajikan data lama sambil refresh di belakang layar.
        </div>
      </AbsoluteFill>
    );
  }
};

const Slide5A: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - 1436;
  // Bagian A: kata L5 0-19, latar hitam.
  const rolesA: Role[] = new Array(20).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} />
      <div
        style={{
          position: "absolute",
          top: 420,
          left: 64,
          right: 64,
          bottom: 420,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={4} roles={rolesA} onCream={false} slice={[0, 20]} />
      </div>
      {/* Kombinasi (elemen 4): tiga chip checklist dengan centang,
          masuk berurutan (local 140/150/160), centang pop 10 frame
          setelah chipnya. Semua kata dari L5. */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1350,
          display: "flex",
          justifyContent: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            border: `2px solid ${RED}`,
            borderRadius: 999,
            padding: "10px 16px",
            fontFamily: SANS,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 1,
            color: RED,
            display: "flex",
            alignItems: "center",
            whiteSpace: "nowrap",
            gap: 12,
            ...enterStyle(local, 140, 10),
          }}
        >
          <Check frame={frame} startF={1586} color={RED} />
          KUNCI DULU
        </div>
        <div
          style={{
            border: `2px solid ${GREY}`,
            borderRadius: 999,
            padding: "10px 16px",
            fontFamily: SANS,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 1,
            color: PAPER,
            display: "flex",
            alignItems: "center",
            whiteSpace: "nowrap",
            gap: 12,
            ...enterStyle(local, 150, 10),
          }}
        >
          <Check frame={frame} startF={1596} color={RED} />
          HITUNG ULANG
        </div>
        <div
          style={{
            border: `2px solid ${GREY}`,
            borderRadius: 999,
            padding: "10px 16px",
            fontFamily: SANS,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 1,
            color: PAPER,
            display: "flex",
            alignItems: "center",
            whiteSpace: "nowrap",
            gap: 12,
            ...enterStyle(local, 160, 10),
          }}
        >
          <Check frame={frame} startF={1606} color={RED} />
          SAJIKAN DATA LAMA
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Slide 5: 5A [1436,1693), 5B [1693,1832), 5C [1818,2025).
// 5B ke 5C crossfade 14 frame (1818-1831); 5A ke 5B hard cut.
const Slide5: React.FC = () => {
  const frame = useCurrentFrame();
  const renderA = frame >= 1436 && frame < 1693;
  const renderB = frame >= 1693 && frame < 1832;
  const renderC = frame >= 1818;
  const cIn = interpolate(frame - 1818, [0, TRANS], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const bOut = interpolate(frame - 1818, [0, TRANS], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <>
      {renderA && <Slide5A />}
      {renderB && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: bOut,
            transform: `translateY(${((1 - bOut) * 90).toFixed(1)}px)`,
          }}
        >
          <Slide5B />
        </div>
      )}
      {renderC && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: cIn,
            transform: `translateY(${((1 - cIn) * 16).toFixed(1)}px)`,
          }}
        >
          <Slide5C />
        </div>
      )}
    </>
  );
};

/* ---------------------------------------------------------------- */
export const Video38CacheStampede: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Slide1 />, <Slide2 />, <Slide3 />, <Slide4 />, <Slide5 />];
  return (
    <AbsoluteFill style={{ width: 1080, height: 1920 }}>
      {slides.map((s, i) => {
        const start = SLIDE_STARTS[i];
        const end = i < 4 ? SLIDE_STARTS[i + 1] : 2025;
        if (frame < start - TRANS || frame >= end) {
          return null;
        }
        return (
          <SlideShell key={i} index={i}>
            {s}
          </SlideShell>
        );
      })}
    </AbsoluteFill>
  );
};
