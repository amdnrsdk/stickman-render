// "DiBalikLayarUmami": format "Di Balik Layar" EP 06, gaya KINETIC TYPE.
// Topik: umami CVE-2026-138445, SQL injection di Reports API.
// 5 slide + penutup, 72,58 detik, 2178 frame @30fps. (VO 136 kata,
// 127.6 kata/mnt, mix v6 parsial 72.580 dtk; penutup dibacakan VO L6,
// tail 2,40 dtk pola EP 07.)
// Gaya dipelajari 30 Nov 2026 dari TikTok @anonimustz (Alfaraby).
// Palet HANYA 4 warna: hitam pekat #0D0D0D, krem kertas #F2EAD8,
// putih #F7F2E9 / abu-abu #AB9E8A, merah terang #E5484D.
// Dua latar sebagai tanda baca: krem = hook (S1), bukti (S4), penutup;
// hitam = narasi cepat (S2, S3, S5).
// Tipografi 3 tingkat, satu font tebal: isi besar (Poppins 60px bold),
// kata kunci jauh lebih besar merah (Anton 130-260px) plus underline
// coretan merah. (Label konteks kecil abu-abu di bawah header sudah
// disembunyikan 30 Nov 2026 atas permintaan bill; lihat Chrome.)
// Teks adalah visual utama: kata muncul satu per satu pop/scale
// 0,2-0,4 detik sinkron VO (timing kata HASIL WhisperX, captions37.ts),
// BUKAN karaoke (tidak ada bar caption terpisah, tidak ada highlight
// kata oranye). Satu kata kunci per slide. Bukti ditempel scrapbook:
// kartu bukti berbingkai selotip plus label tanggal dan kredit sumber.
// Satu perbandingan kunci jadi diagram dua kolom (S3), label muncul
// satu per satu (satu-satunya pelambatan). Punchline diulang visual
// ("DIBACA TANPA IZIN" di kartu S4). Penutup: tanda tanya raksasa
// merah di belakang pertanyaan besar plus ajakan komentar.
// Pacing: transisi masuk tiap slide 14 frame (fade + naik 16px,
// ease-out-cubic, pola EP 01-05; perbaikan 30 Nov 2026 atas permintaan
// bill, sebelumnya hard cut); pop kata ease-out-back (overshoot 15%),
// kata kunci ease-out-expo (25%), pil geser masuk 250ms, underline
// tergambar 300ms, tekstur kertas drift 8 detik per siklus sine.
// Zona aman bawah 400px kosong.
// PERBAIKAN TRANSISI + LABEL 30 Nov 2026 (permintaan bill: label
// konteks HOOK/MEKANISME/... terlihat penonton dan cut antar slide
// terasa kasar): label konteks di Chrome disembunyikan
// (visibility hidden, elemen dipertahankan supaya layout tidak
// bergeser); tiap slide masuk dengan transisi 14 frame (slide baru
// opacity 0 ke 1 + naik 16px ke 0, slide lama naik 90px + fade out,
// pola TRANS dari EP 01-05). Timing, VO, mix, caption TIDAK berubah.
// PERBAIKAN LATAR 30 Nov 2026 (permintaan bill: latar terasa sepi):
// grain kertas diperkuat (opacity krem 0.11, hitam 0.08,
// baseFrequency 0.5, 3 oktaf), latar hitam ditambah 4 busur konsentris
// (pusat 540,2050, r 800-1400) + 2 garis diagonal + garis lengkung
// dipertebal; S1 tambah kartu bukti ditempel (CVE, skor, tanggal,
// sumber); S2 pil naik + strip kode skematik filter.prefix;
// S3 kolom naik + chip dua syarat; S5 kata kunci naik + kartu
// checklist 3 langkah; penutup tambah pil rekap CVE + skor.
// Semua teks di elemen baru berasal dari naskah/REFERENCES.md,
// tidak ada fakta atau narasi baru. Timing, VO, mix, caption
// TIDAK berubah.
// FAKTA (riset 30 Nov 2026, NVD + VulnCheck + GitHub Releases):
// CVE-2026-138445, CVSS 4.0 9.4 menurut VulnCheck (CVSS 3.1 9.9),
// CWE-89 SQL injection, umami sampai 3.5.0, Reports API object
// filters, kolom prefix diracik, getFilterQuery menempel mentah ke
// klausa WHERE Postgres; syarat: pegang token berbagi laporan ATAU
// akun login biasa, tanpa admin; terbit 29 Nov 2026, belum ada
// serangan yang diketahui, belum masuk KEV CISA; perbaikan sudah ada
// di kode (commit 98937e7) tapi belum jadi rilis resmi. Angka yang
// TIDAK dipakai: jumlah host terekspos, jumlah serangan, EPSS, klaim
// dieksploitasi aktif, nomor versi perbaikan.
// VO: ElevenLabs Alvar (8py0rPdIK626Y4I858QV), eleven_v4, 1 take per
// baris, spread median pitch 1.91 st (L1-L5 127-138 Hz, L6 142 Hz),
// pace 136.8 kata/mnt (lihat audio/PITCH.md; di atas target sekitar
// 120, dicatat untuk parent). L6 direkam 1 Des 2026 (v3).
// Semua diagram dari div/SVG, tanpa prop GLB, tanpa karakter, tanpa
// watermark (watermark "</> newdev" ditempel belakangan pakai ffmpeg).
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
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import { CAPTIONS, type KaraokeWord } from "./captions37";

const FPS = 30;
const BLACK = "#0D0D0D";
const CREAM = "#F2EAD8";
const PAPER = "#F7F2E9";
const GREY = "#AB9E8A";
const RED = "#E5484D";
const DISPLAY = "'Anton', 'Arial Narrow', sans-serif";
const SANS = "'Poppins', Arial, Helvetica, sans-serif";
const MONO = "'JetBrains Mono', monospace";

// Slide dimulai di frame: S1 0, S2 411, S3 841, S4 1170, S5 1526,
// penutup 1904 (saat VO L5 berakhir, 63.45 dtk). Durasi total 2178
// (VO L6 64.15-70.18 dtk, tail 2,40 dtk, pola EP 07).
// v5 (1 Des 2026): L1 rekam ulang (0,34 dtk lebih pendek), hold +1,00 dtk
// setelah L2. S2 -10 frame, S3-S5 +20 frame, penutup +20 frame.
// v6 PARSIAL (1 Des 2026, pilihan bill "Jalan dulu v6 dengan L2 lama"):
// L1 BARU dieja ("C V E dua nol dua enam satu tiga delapan empat empat
// lima", 4,33 dtk), L2 LAMA (take v5; kuota ElevenLabs habis, ejaan
// "es ku el" ditunda). L2-L6 geser +4,42 dtk (+133 frame). S2 279 ke 411,
// S3 709 ke 841, S4 1038 ke 1170, S5 1394 ke 1526, penutup 1771 ke 1904.
const SLIDES = [0, 411, 841, 1170, 1526, 1904];
const DURATION = 2178;

const slideIndex = (frame: number): number => {
  if (frame < 411) return 0;
  if (frame < 841) return 1;
  if (frame < 1170) return 2;
  if (frame < 1526) return 3;
  if (frame < 1904) return 4;
  return 5;
};

// Pop kata: spring, scale 0.7 -> 1 dengan overshoot 15%, 0,2-0,4 dtk.
const wordPop = (frame: number, startSec: number): React.CSSProperties => {
  const f = frame - Math.round(startSec * FPS);
  const raw = spring({
    frame: f,
    fps: FPS,
    config: { damping: 14, stiffness: 300, mass: 0.6 },
  });
  const s = Math.min(1.15, Math.max(0, raw));
  return {
    opacity: interpolate(s, [0, 0.6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    transform: `scale(${(0.7 + 0.3 * s).toFixed(3)})`,
    display: "inline-block",
  };
};

// Pop kata kunci: overshoot 25%, mulai dari scale 0.5.
const keywordPop = (
  frame: number,
  startSec: number,
): React.CSSProperties => {
  const f = frame - Math.round(startSec * FPS);
  const raw = spring({
    frame: f,
    fps: FPS,
    config: { damping: 9, stiffness: 200, mass: 0.7 },
  });
  const s = Math.min(1.25, Math.max(0, raw));
  return {
    opacity: interpolate(s, [0, 0.5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    transform: `scale(${(0.5 + 0.5 * s).toFixed(3)})`,
    display: "inline-block",
  };
};

// Masuk pelan (konteks, label, kartu): fade + naik 16px, 12 frame.
const enterStyle = (
  frame: number,
  delay: number,
  rise = 16,
): React.CSSProperties => {
  const e = interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return {
    opacity: e,
    transform: `translateY(${((1 - e) * rise).toFixed(1)}px)`,
  };
};

/* ---------------------------------------------------------------- */
/* Tekstur: kertas krem (feTurbulence halus) dan lengkung samar di    */
/* latar hitam. Semua deterministik dari nomor frame.                 */
/* ---------------------------------------------------------------- */

const PaperGrain: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <svg
    width={1080}
    height={1920}
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", left: 0, top: 0, opacity: dark ? 0.09 : 0.13 }}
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
    <path
      d="M-100 260 L1180 80"
      fill="none"
      stroke="#202020"
      strokeWidth={2}
    />
    <path
      d="M-100 1780 L1180 1600"
      fill="none"
      stroke="#202020"
      strokeWidth={2}
    />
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

// Underline coretan merah: garis bergelombang yang tergambar 300ms
// setelah kata kunci muncul.
const Scribble: React.FC<{ frame: number; startSec: number; width: number }> = ({
  frame,
  startSec,
  width,
}) => {
  const p = interpolate(frame - (Math.round(startSec * FPS) + 6), [0, 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const len = width + 120;
  const d = `M10 22 C ${width * 0.25} 6, ${width * 0.5} 34, ${width * 0.75} 12 S ${width - 10} 26, ${width + 40} 16`;
  return (
    <svg
      width={width + 60}
      height={44}
      viewBox={`0 0 ${width + 60} 44`}
      style={{ display: "block", margin: "2px auto 0", overflow: "visible" }}
    >
      <path
        d={d}
        fill="none"
        stroke={RED}
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - p)}
        opacity={0.95}
      />
    </svg>
  );
};

/* ---------------------------------------------------------------- */
/* Chrome: latar, tekstur drift, kicker + chip EP 06. Zona aman      */
/* bawah 400px kosong (konten berakhir sebelum y=1520).               */
/* ---------------------------------------------------------------- */

const Chrome: React.FC<{
  cream: boolean;
  context: string;
  children: React.ReactNode;
}> = ({ cream, context, children }) => {
  const frame = useCurrentFrame();
  const drift = 6 * Math.sin((2 * Math.PI * frame) / 240);
  return (
    <AbsoluteFill style={{ background: cream ? CREAM : BLACK, fontFamily: SANS }}>
      {cream ? <PaperGrain /> : <BlackArcs />}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          transform: `translateY(${drift.toFixed(2)}px)`,
        }}
      >
        <PaperGrain dark={!cream} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 92,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: 5,
          color: cream ? BLACK : PAPER,
          ...enterStyle(frame - SLIDES[slideIndex(frame)], 0, 10),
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
          fontSize: 26,
          fontWeight: 800,
          letterSpacing: 2,
          color: RED,
          ...enterStyle(frame - SLIDES[slideIndex(frame)], 3, 10),
        }}
      >
        EP 06
      </div>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 168,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 6,
          color: cream ? "rgba(13,13,13,0.55)" : GREY,
          // Label konteks (HOOK/MEKANISME/...) adalah penanda internal
          // dan DISEMBUNYIKAN atas permintaan bill 30 Nov 2026: penonton
          // tidak boleh melihatnya. Elemen dipertahankan (bukan dihapus)
          // supaya posisi semua elemen lain tidak bergeser.
          visibility: "hidden",
          ...enterStyle(frame - SLIDES[slideIndex(frame)], 6, 10),
        }}
      >
        {context}
      </div>
      {children}
    </AbsoluteFill>
  );
};

// Teks kinetik: kata-kata VO muncul satu per satu (pop) sinkron VO.
// Kata tetap tampil setelah muncul (teks menumpuk sampai kalimat lengkap).
const KineticText: React.FC<{
  words: KaraokeWord[];
  frame: number;
  color: string;
  size?: number;
  top: number;
}> = ({ words, frame, color, size = 60, top }) => (
  <div
    style={{
      position: "absolute",
      left: 70,
      top,
      width: 940,
      textAlign: "center",
      fontSize: size,
      fontWeight: 700,
      lineHeight: 1.28,
      letterSpacing: -0.5,
      color,
    }}
  >
    {words.map((w, i) => (
      <span key={i} style={wordPop(frame, w.start)}>
        {w.t}
        {i < words.length - 1 ? " " : ""}
      </span>
    ))}
  </div>
);

// Kata kunci raksasa merah + coretan bawah.
const Keyword: React.FC<{
  frame: number;
  startSec: number;
  text: string;
  size: number;
  top: number;
  width: number;
}> = ({ frame, startSec, text, size, top, width }) => (
  <div
    style={{
      position: "absolute",
      left: 70,
      top,
      width: 940,
      textAlign: "center",
    }}
  >
    <div
      style={{
        fontFamily: DISPLAY,
        fontSize: size,
        lineHeight: 1,
        color: RED,
        whiteSpace: "nowrap",
        ...keywordPop(frame, startSec),
      }}
    >
      {text}
    </div>
    <Scribble frame={frame} startSec={startSec} width={width} />
  </div>
);

// Selotip untuk kartu bukti: strip putih tembus pandang, miring.
const Tape: React.FC<{ left: number; top: number; rotate: number }> = ({
  left,
  top,
  rotate,
}) => (
  <div
    style={{
      position: "absolute",
      left,
      top,
      width: 150,
      height: 44,
      background: "rgba(247,242,233,0.75)",
      border: "1px solid rgba(13,13,13,0.12)",
      transform: `rotate(${rotate}deg)`,
      boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
    }}
  />
);

/* ---------------------------------------------------------------- */
/* Slide 1: hook, krem. Kata kunci TANPA IZIN.                       */
/* ---------------------------------------------------------------- */

const Slide1: React.FC<{ frame: number }> = ({ frame }) => {
  const kw = CAPTIONS[0][7].start; // "tanpa"
  const cardIn = enterStyle(frame, Math.round((kw + 1.2) * FPS), 16);
  return (
    <Chrome cream context="HOOK">
      <KineticText words={CAPTIONS[0]} frame={frame} color={BLACK} top={330} />
      <Keyword
        frame={frame}
        startSec={kw}
        text="TANPA IZIN"
        size={168}
        top={1020}
        width={760}
      />
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 1290,
          width: 800,
          background: PAPER,
          border: "2px solid rgba(13,13,13,0.25)",
          borderRadius: 8,
          boxShadow: "8px 10px 0 rgba(13,13,13,0.10), 8px 14px 28px rgba(0,0,0,0.22)",
          padding: "26px 36px 24px",
          boxSizing: "border-box",
          textAlign: "center",
          opacity: cardIn.opacity,
          transform: `rotate(-1deg) translateY(${((1 - (cardIn.opacity as number)) * 16).toFixed(1)}px)`,
        }}
      >
        <Tape left={-36} top={-20} rotate={-16} />
        <Tape left={686} top={-20} rotate={12} />
        <div
          style={{
            fontFamily: DISPLAY,
            fontSize: 48,
            lineHeight: 1.1,
            color: BLACK,
          }}
        >
          CVE-2026-138445
        </div>
        <div
          style={{
            fontSize: 29,
            fontWeight: 700,
            color: BLACK,
            marginTop: 10,
          }}
        >
          Skor 9.4 menurut VulnCheck
        </div>
        <div
          style={{
            fontSize: 24,
            color: "rgba(13,13,13,0.55)",
            marginTop: 8,
          }}
        >
          Terbit 29 November 2026 · Sumber: NVD
        </div>
      </div>
    </Chrome>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 2: mekanisme, hitam. Diagram tiga pil FILTER -> QUERY ->    */
/* DATABASE, pil tengah merah. Kata kunci PERINTAH SQL.               */
/* ---------------------------------------------------------------- */

const Slide2: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 411;
  const kw = CAPTIONS[1][29].start; // "perintah"
  const pills = [
    { t: "FILTER", red: false },
    { t: "QUERY", red: true },
    { t: "DATABASE", red: false },
  ];
  return (
    <Chrome cream={false} context="MEKANISME">
      <KineticText words={CAPTIONS[1]} frame={frame} color={PAPER} top={300} size={56} />
      <Keyword
        frame={frame}
        startSec={kw}
        text="PERINTAH SQL"
        size={132}
        top={920}
        width={700}
      />
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 1140,
          width: 940,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
        }}
      >
        {pills.map((p, i) => (
          <React.Fragment key={p.t}>
            <div
              style={{
                background: p.red ? RED : "transparent",
                border: `3px solid ${p.red ? RED : PAPER}`,
                borderRadius: 999,
                padding: "20px 30px",
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: 2,
                color: PAPER,
                ...enterStyle(local, 12 + i * 8, 0),
                transform: `translateX(${(1 - (enterStyle(local, 12 + i * 8, 0).opacity as number)) * 30}px)`,
              }}
            >
              {p.t}
            </div>
            {i < 2 && (
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 800,
                  color: RED,
                  ...enterStyle(local, 18 + i * 8, 0),
                }}
              >
                →
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 1295,
          width: 940,
          textAlign: "center",
          fontSize: 28,
          color: GREY,
          ...enterStyle(local, 40, 10),
        }}
      >
        filter laporan ditempel mentah ke query Postgres
      </div>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 1380,
          width: 940,
          display: "flex",
          justifyContent: "center",
          ...enterStyle(local, 55, 10),
        }}
      >
        <div
          style={{
            background: "#161616",
            border: "2px solid #2E2E2E",
            borderRadius: 12,
            padding: "18px 30px",
            fontFamily: MONO,
            fontSize: 30,
            fontWeight: 500,
          }}
        >
          <span style={{ color: RED, fontWeight: 700 }}>filter.prefix</span>
          <span style={{ color: PAPER }}> → WHERE Postgres</span>
        </div>
      </div>
    </Chrome>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 3: syarat, hitam. Diagram dua kolom; label muncul satu per  */
/* satu (pelambatan). Kata kunci TANPA ADMIN. Punchline "data semua  */
/* website" diulang di kolom kanan.                                  */
/* ---------------------------------------------------------------- */

const Slide3: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 841;
  const kw = CAPTIONS[2][18].start; // "Tidak"
  return (
    <Chrome cream={false} context="SYARAT">
      <KineticText words={CAPTIONS[2]} frame={frame} color={PAPER} top={300} size={56} />
      <Keyword
        frame={frame}
        startSec={kw}
        text="TANPA ADMIN"
        size={140}
        top={830}
        width={700}
      />
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 1080,
          width: 940,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            width: 455,
            border: `3px solid ${GREY}`,
            borderRadius: 20,
            padding: "26px 24px",
            boxSizing: "border-box",
            ...enterStyle(local, 15, 16),
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 3, color: GREY }}>
            YANG BOLEH DILIHAT
          </div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: PAPER,
              marginTop: 14,
              lineHeight: 1.25,
            }}
          >
            data websitemu
          </div>
        </div>
        <div
          style={{
            width: 455,
            border: `3px solid ${RED}`,
            borderRadius: 20,
            padding: "26px 24px",
            boxSizing: "border-box",
            background: "rgba(229,72,77,0.10)",
            ...enterStyle(local, 48, 16),
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 3, color: RED }}>
            YANG BISA DIBACA
          </div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: RED,
              marginTop: 14,
              lineHeight: 1.25,
            }}
          >
            data semua website
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 1350,
          width: 940,
          display: "flex",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            border: `2px solid ${GREY}`,
            borderRadius: 999,
            padding: "16px 28px",
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 2,
            color: PAPER,
            ...enterStyle(local, 80, 10),
          }}
        >
          TOKEN BERBAGI
        </div>
        <div
          style={{
            border: `2px solid ${RED}`,
            borderRadius: 999,
            padding: "16px 28px",
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 2,
            color: RED,
            ...enterStyle(local, 95, 10),
          }}
        >
          AKUN LOGIN BIASA
        </div>
      </div>
    </Chrome>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 4: skor dan bukti, krem. Kartu bukti scrapbook (selotip,    */
/* label tanggal, kredit sumber, "9.4" raksasa, punchline "DIBACA    */
/* TANPA IZIN" yang diulang).                                        */
/* ---------------------------------------------------------------- */

const Slide4: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1170;
  const kw = CAPTIONS[3][1].start; // "9.4"
  return (
    <Chrome cream context="SKOR DAN BUKTI">
      <KineticText words={CAPTIONS[3]} frame={frame} color={BLACK} top={270} size={52} />
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 730,
          width: 800,
          background: PAPER,
          border: `2px solid rgba(13,13,13,0.25)`,
          borderRadius: 8,
          boxShadow: "10px 12px 0 rgba(13,13,13,0.12), 10px 18px 34px rgba(0,0,0,0.25)",
          padding: "44px 40px 34px",
          boxSizing: "border-box",
          opacity: enterStyle(local, 10, 18).opacity,
          transform: `rotate(-1.5deg) translateY(${((1 - (enterStyle(local, 10, 18).opacity as number)) * 18).toFixed(1)}px)`,
        }}
      >
        <Tape left={-40} top={-22} rotate={-18} />
        <Tape left={690} top={-22} rotate={14} />
        <div
          style={{
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 4,
            color: "rgba(13,13,13,0.6)",
            textAlign: "center",
          }}
        >
          TERBIT 29 NOVEMBER 2026
        </div>
        <div
          style={{
            fontFamily: DISPLAY,
            fontSize: 250,
            lineHeight: 1,
            color: RED,
            textAlign: "center",
            marginTop: 10,
            ...keywordPop(frame, kw),
          }}
        >
          9.4
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: BLACK,
            textAlign: "center",
            marginTop: 6,
          }}
        >
          menurut VulnCheck
        </div>
        <div
          style={{
            borderTop: "2px dashed rgba(13,13,13,0.35)",
            margin: "22px 0 18px",
          }}
        />
        <div
          style={{
            fontFamily: DISPLAY,
            fontSize: 62,
            lineHeight: 1.05,
            color: RED,
            textAlign: "center",
            ...keywordPop(frame, kw + 0.6),
          }}
        >
          DIBACA TANPA IZIN
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 1330,
          width: 940,
          textAlign: "center",
          ...enterStyle(local, 60, 12),
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, color: BLACK }}>
          Belum ada serangan yang diketahui
        </div>
        <div style={{ fontSize: 34, fontWeight: 700, color: BLACK, marginTop: 8 }}>
          Belum masuk daftar KEV CISA
        </div>
        <div
          style={{
            fontSize: 26,
            color: "rgba(13,13,13,0.55)",
            marginTop: 14,
          }}
        >
          Sumber: NVD
        </div>
      </div>
    </Chrome>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 5: perbaikan, hitam. Kata kunci BATASI.                     */
/* ---------------------------------------------------------------- */

const Slide5: React.FC<{ frame: number }> = ({ frame }) => {
  const kw = CAPTIONS[4][13].start; // "batasi"
  const steps = [
    "Batasi token berbagi dan akun login",
    "Update begitu rilis baru keluar",
    "Periksa data laporanmu",
  ];
  return (
    <Chrome cream={false} context="PERBAIKAN">
      <KineticText words={CAPTIONS[4]} frame={frame} color={PAPER} top={310} size={56} />
      <Keyword
        frame={frame}
        startSec={kw}
        text="BATASI"
        size={200}
        top={940}
        width={560}
      />
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 1240,
          width: 940,
          background: "#141414",
          border: "2px solid #2E2E2E",
          borderRadius: 20,
          padding: "24px 32px",
          boxSizing: "border-box",
        }}
      >
        {steps.map((s, i) => (
          <div
            key={s}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginTop: i === 0 ? 0 : 14,
              ...enterStyle(frame, Math.round((kw + 0.8) * FPS) + i * 10, 12),
            }}
          >
            <span style={{ color: RED, fontSize: 34, fontWeight: 800 }}>✓</span>
            <span style={{ fontSize: 30, fontWeight: 700, color: PAPER }}>{s}</span>
          </div>
        ))}
      </div>
    </Chrome>
  );
};

/* ---------------------------------------------------------------- */
/* Penutup: krem, tanda tanya raksasa merah di belakang pertanyaan   */
/* besar plus ajakan komentar.                                        */
/* Perbaikan v3 (1 Des 2026, pola EP 07, permintaan bill): pertanyaan */
/* penutup DIBACAKAN VO L6, kata muncul satu per satu mengikuti VO   */
/* (KineticText, CAPTIONS[5] kata 1-9); pil "Tulis di komentar" masuk  */
/* setelah kata "dicabut?" selesai (local 161 = 64.41 dtk); pil rekap */
/* masuk setelah kata terakhir L6 selesai (local 202 = 65.76 dtk);   */
/* hold 2,40 dtk. Perbaikan v4 (1 Des 2026): hold +1.00 dtk setelah */
/* L1, penutup geser 1721 ke 1751; local timing tidak berubah.        */
/* Perbaikan v5 (1 Des 2026): L1 rekam ulang + hold +1.00 dtk setelah */
/* L2, penutup geser 1751 ke 1771; local timing tidak berubah.        */
/* Perbaikan v6 PARSIAL (1 Des 2026): L1 dieja + L2 lama, penutup     */
/* geser 1771 ke 1904; local timing tidak berubah.                     */
/* ---------------------------------------------------------------- */

const Closing: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1904;
  // Napas halus tanda tanya (audit "jangan slideshow" 30 Nov 2026):
  // penutup kini dibacakan VO L6 (64.15-70.18 dtk), napas tetap
  // memberi gerak selama hold 2,40 dtk. Skala 1 ke 1.015, periode
  // 2,5 detik, hanya ambient, tidak mengubah layout, teks, timing,
  // atau mix.
  const qBreathe = 1 + 0.015 * Math.sin((2 * Math.PI * local) / 75);
  return (
    <Chrome cream context="PENUTUP">
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 300,
          width: 1080,
          textAlign: "center",
          fontFamily: DISPLAY,
          fontSize: 900,
          lineHeight: 1,
          color: RED,
          opacity: 0.16 * (enterStyle(local, 0, 0).opacity as number),
          transform: `scale(${qBreathe.toFixed(4)})`,
        }}
      >
        ?
      </div>
      {/* Pertanyaan dibacakan VO L6, kata per kata (CAPTIONS[5] kata 1-9). */}
      <KineticText
        words={CAPTIONS[5].slice(0, 9)}
        frame={frame}
        color={BLACK}
        size={66}
        top={560}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 1130,
          width: 1080,
          display: "flex",
          justifyContent: "center",
          ...enterStyle(local, 161, 16),
        }}
      >
        <div
          style={{
            background: RED,
            color: PAPER,
            borderRadius: 999,
            padding: "22px 48px",
            fontSize: 40,
            fontWeight: 800,
          }}
        >
          Tulis di komentar
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 1300,
          width: 1080,
          display: "flex",
          justifyContent: "center",
          gap: 20,
          ...enterStyle(local, 202, 16),
        }}
      >
        <div
          style={{
            border: "2px solid rgba(13,13,13,0.6)",
            borderRadius: 999,
            padding: "14px 26px",
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 2,
            color: BLACK,
          }}
        >
          CVE-2026-138445
        </div>
        <div
          style={{
            background: RED,
            borderRadius: 999,
            padding: "14px 26px",
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 2,
            color: PAPER,
          }}
        >
          SKOR 9.4
        </div>
      </div>
    </Chrome>
  );
};

/* ---------------------------------------------------------------- */
/* Komposisi utama: transisi masuk tiap slide (perbaikan 30 Nov 2026, */
/* permintaan bill: hard cut terasa kasar, kembali ke nuansa EP 01-  */
/* 05). Pola EP 01-05 (TRANS 14 frame, ease-out-cubic): slide baru   */
/* masuk opacity 0 ke 1 + naik 16px ke 0; slide lama naik 90px +     */
/* fade out di bawahnya. Slide 1 di frame 0 masuk dengan fade + naik */
/* yang sama (tanpa slide lama). Durasi total, penempatan slide,     */
/* timing kata, mix, caption TIDAK berubah.                          */
/* ---------------------------------------------------------------- */

const TRANS = 14;

export const Video37Umami: React.FC = () => {
  const frame = useCurrentFrame();
  const idx = slideIndex(frame);
  const local = frame - SLIDES[idx];
  const renderSlide = (i: number, f: number) => {
    if (i === 0) return <Slide1 frame={f} />;
    if (i === 1) return <Slide2 frame={f} />;
    if (i === 2) return <Slide3 frame={f} />;
    if (i === 3) return <Slide4 frame={f} />;
    if (i === 4) return <Slide5 frame={f} />;
    return <Closing frame={f} />;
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

export const VIDEO37_DURATION = DURATION;
