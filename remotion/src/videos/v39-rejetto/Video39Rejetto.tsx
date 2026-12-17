// "DiBalikLayarRejetto": format "Di Balik Layar" EP 08, gaya KINETIC TYPE.
// Topik: Rejetto HFS CVE-2026-61500, session key dari Math.random().
// 5 slide + penutup, 77,73 detik, 2332 frame @30fps. (VO 138 kata,
// 117.5 kata/mnt, mix 77.730 dtk; penutup dibacakan VO L6,
// tail 2,40 dtk pola EP 07.)
// Gaya dipelajari 30 Nov 2026 dari TikTok @anonimustz (Alfaraby),
// sama seperti EP 06 dan EP 07.
// Palet HANYA 4 warna: hitam pekat #0D0D0D, krem kertas #F2EAD8,
// putih #F7F2E9 / abu-abu #AB9E8A, merah terang #E5484D.
// Dua latar sebagai tanda baca: krem = hook (S1), bukti (S4), penutup;
// hitam = narasi cepat (S2, S3, S5).
// Tipografi 3 tingkat, satu font tebal: isi besar (Poppins 56-60px bold),
// kata kunci jauh lebih besar merah (Anton 130-200px) plus underline
// coretan merah. (Label konteks kecil abu-abu di bawah header sudah
// disembunyikan atas permintaan bill 30 Nov 2026; lihat Chrome.)
// Teks adalah visual utama: kata muncul satu per satu pop/scale
// 0,2-0,4 detik sinkron VO (timing kata HASIL WhisperX, captions39.ts,
// forced alignment untuk token ejaan), BUKAN karaoke (tidak ada bar
// caption terpisah, tidak ada highlight kata oranye). Satu kata kunci
// per slide. Bukti ditempel scrapbook: kartu bukti berbingkai selotip
// plus label tanggal dan kredit sumber. Satu perbandingan kunci jadi
// diagram dua kolom (S3), label muncul satu per satu (satu-satunya
// pelambatan). Punchline diulang visual ("TANPA LOGIN" di kartu S4,
// "KUNCI" di diagram S2). Penutup: tanda tanya raksasa merah di
// belakang pertanyaan besar plus ajakan komentar.
// Pacing: transisi masuk tiap slide 14 frame (fade + naik 16px,
// ease-out-cubic, pola EP 01-05); pop kata ease-out-back (overshoot
// 15%), kata kunci ease-out-expo (25%), pil geser masuk 250ms,
// underline tergambar 300ms, tekstur kertas drift 8 detik per siklus
// sine. Zona aman bawah 400px kosong.
// KEPADATAN ANIMASI 1 Des 2026 (permintaan bill: visual sudah oke,
// tambah animasi supaya penonton tidak bosan; naskah, VO, mix, dan
// durasi TIDAK berubah): diagram S2 beranimasi (titik merah bergerak
// sepanjang panah antar pil, loop 4 dtk, fade di ujung; pil berdenyut
// halus skala 1 ke 1.03 setelah masuk, fase berbeda); kartu/pil/chip
// melayang pelan (plus minus 4 px, periode 3,5 dtk, fase berbeda,
// transform digabung jadi SATU dengan enter supaya tidak menimpa
// spring, pelajaran EP 02); busur hitam drift pelan (plus minus 3 px,
// periode 12 dtk); chip EP glow berdenyut; tiap elemen masuk dengan
// naik + fade + sedikit overshoot spring (livelyEnter), stagger antar
// elemen. Caption (KineticText) dan strip kode TIDAK digerakkan.
// ANIMASI TEKS v2 (1 Des 2026, permintaan bill: tambah animasi teks
// seperti Glitch, Liquid fill, dan yang cocok; naskah, VO, mix,
// caption, durasi TIDAK berubah): S3 nilai kolom merah "akses admin
// penuh" scramble/decode 15 frame; S4 angka hero 9.8 liquid fill
// naik 20 frame; S5 keyword UPDATE outline-to-fill 18 frame. Glitch
// S1 DIBUANG 1 Des 2026 11:46 WIB: bill menolak efek yang sama di
// EP 09 ("jlk bgt", "jelek bgtt"), jadi S1 kembali pop bersih v1.
// Tiap slide maksimal 1 efek baru; S2 dan penutup tetap seperti v1.
// Semua efek frame-driven via useCurrentFrame, transform digabung
// jadi SATU per elemen (pelajaran EP 02).
// GAYA KOMBINASI v3 (2 Des 2026, permintaan bill: samakan gaya EP 07;
// EP 09 v3 sudah lebih dulu, pola yang sama): TANPA pil langkah
// bernomor dan TANPA pil PENUTUP (bill minta dihapus di EP 07 v4).
// S2 dipecah 2A/2B di frame 640 (batas kalimat L2): 2A teks kinetik
// kata 0-16 + jendela HFS dengan efek ngetik Math.random(); 2B teks
// kinetik kata 17-35 + kata kunci COOKIE PALSU + mockup ALUR SERANGAN
// (pil ANGKA -> KUNCI -> COOKIE + titik bergerak + baris status
// bertahap). S4 baris "Batas federal 3 Desember 2026" jadi pil merah
// berdenyut. S5 panel checklist jadi 3 chip centang (ala EP 09 5A).
// Naskah, VO, mix, caption, durasi, penempatan slide TIDAK berubah.
// FAKTA (riset 1 Des 2026, NVD + CISA KEV + VulnCheck + Horizon3):
// CVE-2026-61500, CVSS 3.1 9.8 menurut VulnCheck (CVSS 4.0 9.3),
// CWE-338 Weak PRNG, Rejetto HFS 3.0.0-3.2.0, kunci penanda sesi
// dibuat dari Math.random() (xorshift128+, V8) dan keluarannya bocor
// ke klien tanpa login saat login SRP; penyerang kumpulkan belasan
// jawaban login, pulihkan state generator, dapatkan kunci, palsukan
// cookie admin, RCE lewat fitur server_code. Ditemukan peneliti
// Horizon3 Zach Hanley pakai model AI Anthropic Mythos (Juni 2026).
// Dieksploitasi aktif sejak 1-2 Okt 2026 (sensor VulnCheck). Masuk
// CISA KEV 30 Nov 2026, batas federal 3 Des 2026. Perbaikan 3.2.1
// (13 Juli 2026). Angka yang TIDAK dipakai: jumlah host terekspos,
// jumlah serangan, EPSS, klaim ransomware, nama penyerang, "ditemukan
// AI saja" (peneliti + Mythos, bukan model saja).
// VO: ElevenLabs Alvar (8py0rPdIK626Y4I858QV), eleven_v4, 1 take per
// baris, L6 take 2 (median 152 Hz); spread median pitch total
// 129-152 Hz = 2.84 st, DI ATAS target di bawah 2 st (L6 tinggi
// sistematis di 3 take, lihat audio/PITCH.md; dicatat jujur untuk
// parent). Pace 117.5 kata/mnt. Nomor CVE dieja digit per digit,
// KEV dieja huruf per huruf (aturan EP 06 v6).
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
import { CAPTIONS, type KaraokeWord } from "./captions39";

const FPS = 30;
const BLACK = "#0D0D0D";
const CREAM = "#F2EAD8";
const PAPER = "#F7F2E9";
const GREY = "#AB9E8A";
const RED = "#E5484D";
const DISPLAY = "'Anton', 'Arial Narrow', sans-serif";
const SANS = "'Poppins', Arial, Helvetica, sans-serif";
const MONO = "'JetBrains Mono', monospace";

// Slide dimulai di frame: S1 0, S2 347, S3 913, S4 1247, S5 1757,
// penutup 2092 (2 frame sebelum kata pertama tiap baris). Durasi total
// 2332 (mix 77.730 dtk, voice berakhir 75.27 dtk, tail 2,40 dtk).
const SLIDES = [0, 347, 913, 1247, 1757, 2092];
const DURATION = 2332;

const slideIndex = (frame: number): number => {
  if (frame < 347) return 0;
  if (frame < 913) return 1;
  if (frame < 1247) return 2;
  if (frame < 1757) return 3;
  if (frame < 2092) return 4;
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

// Scramble/decode (v2, S3): huruf acak lalu settle kiri ke kanan.
// Deterministik dari nomor frame: karakter ke-i tampil asli setelah
// resolveFrame(i), sebelumnya karakter semu dari SCRAMBLE_CHARS yang
// berubah tiap frame. Spasi tidak pernah diacak.
const SCRAMBLE_CHARS = "01#%&@$?/<>*+=~";
const scrambleString = (text: string, f: number, dur: number): string => {
  const letters = text.split("");
  const total = letters.filter((c) => c !== " ").length;
  let seen = 0;
  return letters
    .map((c, i) => {
      if (c === " ") return c;
      const resolveAt = Math.floor((seen * dur) / total);
      seen += 1;
      if (f >= resolveAt) return c;
      return SCRAMBLE_CHARS[(i * 7 + f * 5) % SCRAMBLE_CHARS.length];
    })
    .join("");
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

// Masuk hidup (kepadatan animasi 1 Des 2026): naik + fade + sedikit
// overshoot spring, lalu melayang pelan dan (opsional) berdenyut halus.
// SEMUA gerak digabung jadi SATU transform supaya float/pulse tidak
// menimpa spring enter (pelajaran EP 02). Dipakai kartu/pil/chip,
// BUKAN caption dan BUKAN strip kode.
const livelyEnter = (
  frame: number,
  delay: number,
  phase: number,
  opts?: { rise?: number; amp?: number; period?: number; rotate?: number; pulse?: boolean },
): React.CSSProperties => {
  const rise = opts?.rise ?? 16;
  const amp = opts?.amp ?? 4;
  const period = opts?.period ?? 105;
  const rotate = opts?.rotate ?? 0;
  const f = frame - delay;
  const raw = spring({
    frame: f,
    fps: FPS,
    config: { damping: 12, stiffness: 220, mass: 0.7 },
  });
  const s = Math.min(1.12, Math.max(0, raw));
  const e = interpolate(f, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const float = amp * Math.sin((2 * Math.PI * (frame + phase)) / period);
  const pulse = opts?.pulse
    ? 1 + 0.03 * Math.sin((2 * Math.PI * (frame - delay + phase)) / period)
    : 1;
  const scale = (0.85 + 0.15 * s) * pulse;
  const rot = rotate ? `rotate(${rotate}deg) ` : "";
  return {
    opacity: e,
    transform: `${rot}translateY(${((1 - e) * rise + float).toFixed(2)}px) scale(${scale.toFixed(3)})`,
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
/* Chrome: latar, tekstur drift, kicker + chip EP 08. Zona aman      */
/* bawah 400px kosong (konten berakhir sebelum y=1520).               */
/* ---------------------------------------------------------------- */

const Chrome: React.FC<{
  cream: boolean;
  context: string;
  children: React.ReactNode;
}> = ({ cream, context, children }) => {
  const frame = useCurrentFrame();
  const drift = 6 * Math.sin((2 * Math.PI * frame) / 240);
  // Busur hitam drift pelan (kepadatan animasi): plus minus 3 px,
  // periode 12 dtk. Chip EP glow berdenyut (box-shadow merah).
  const arcsDrift = 3 * Math.sin((2 * Math.PI * frame) / 360);
  const glow = 6 + 6 * Math.sin((2 * Math.PI * frame) / 90);
  return (
    <AbsoluteFill style={{ background: cream ? CREAM : BLACK, fontFamily: SANS }}>
      {cream ? (
        <PaperGrain />
      ) : (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translateX(${arcsDrift.toFixed(2)}px)`,
          }}
        >
          <BlackArcs />
        </div>
      )}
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
          boxShadow: `0 0 ${glow.toFixed(1)}px rgba(229,72,77,0.55)`,
          ...enterStyle(frame - SLIDES[slideIndex(frame)], 3, 10),
        }}
      >
        EP 08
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
        {/* NBSP eksplisit (bukan spasi biasa): spasi biasa di akhir
            span inline-block diciutkan browser sehingga kata-kata
            menempel ("Serverfileyang..."); nbsp tidak diciutkan.
            Pola yang sama dengan EP 06/07. */}
        {i < words.length - 1 ? " " : ""}
      </span>
    ))}
  </div>
);

// Kata kunci raksasa merah + coretan bawah.
// effect "outlineFill" (v2, S5): outline dulu, lalu terisi penuh.
// Glitch S1 DIBUANG 1 Des 2026 (bill menolak efek yang sama di EP 09);
// keyword tanpa effect tampil pop bersih seperti v1.
const Keyword: React.FC<{
  frame: number;
  startSec: number;
  text: string;
  size: number;
  top: number;
  width: number;
  effect?: "outlineFill";
}> = ({ frame, startSec, text, size, top, width, effect }) => {
  const f = frame - Math.round(startSec * FPS);
  const fillP =
    effect === "outlineFill"
      ? interpolate(f, [6, 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 1;
  return (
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
          position: "relative",
          ...keywordPop(frame, startSec),
        }}
      >
        {effect === "outlineFill" ? (
          <>
            <span style={{ color: "transparent", WebkitTextStroke: `3px ${RED}` }}>
              {text}
            </span>
            <span
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: "100%",
                color: RED,
                opacity: fillP,
              }}
            >
              {text}
            </span>
          </>
        ) : (
          text
        )}
      </div>
      <Scribble frame={frame} startSec={startSec} width={width} />
    </div>
  );
};

// Liquid fill (v2, S4 angka hero 9.8): angka mulai outline saja,
// lalu terisi merah solid dari bawah ke atas seperti cairan naik
// selama f 4-24 dari keyword start. Lapisan isi berjangkar bawah
// dengan tepi atas bergelombang (clip-path, amplitudo mengecil saat
// isi penuh supaya tidak memotong puncak huruf). Posisi dipertahankan
// sama seperti v1 (inline-block, rata kiri dalam kartu).
const LiquidFill: React.FC<{
  frame: number;
  startSec: number;
  text: string;
}> = ({ frame, startSec, text }) => {
  const f = frame - Math.round(startSec * FPS);
  const p = interpolate(f, [4, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const amp = 1 + 5 * (1 - p);
  const wob = (i: number) =>
    (amp * Math.sin(i * 1.7 + frame * 0.45)).toFixed(1);
  return (
    <div
      style={{
        fontFamily: DISPLAY,
        fontSize: 220,
        lineHeight: 1,
        color: RED,
        textAlign: "center",
        marginTop: 10,
        position: "relative",
        ...keywordPop(frame, startSec),
      }}
    >
      <span style={{ color: "transparent", WebkitTextStroke: `4px ${RED}` }}>
        {text}
      </span>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: `${(p * 100).toFixed(1)}%`,
          overflow: "hidden",
          clipPath:
            p < 0.98
              ? `polygon(0% ${wob(0)}px, 25% ${wob(1)}px, 50% ${wob(2)}px, 75% ${wob(3)}px, 100% ${wob(4)}px, 100% 100%, 0% 100%)`
              : undefined,
        }}
      >
        <span
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            color: RED,
            textAlign: "center",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};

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
/* Gaya kombinasi v3 (pola EP 07 v4 / EP 09 v3): jendela mockup      */
/* gelap + chip checklist bercentang. Jendela TIDAK digerakkan       */
/* (keterbacaan), hanya konten di dalamnya yang beranimasi.          */
/* ---------------------------------------------------------------- */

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
        style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: PAPER }}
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

// Lingkaran centang merah, pop dengan spring.
const Check: React.FC<{ frame: number; startF: number }> = ({
  frame,
  startF,
}) => {
  const f = frame - startF;
  const raw = spring({
    frame: f,
    fps: FPS,
    config: { damping: 12, stiffness: 300, mass: 0.6 },
  });
  const s = Math.min(1.12, Math.max(0, raw));
  return (
    <span
      style={{
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: RED,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        opacity: interpolate(s, [0, 0.6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `scale(${(0.5 + 0.5 * s).toFixed(3)})`,
      }}
    >
      <svg width={21} height={21} viewBox="0 0 22 22">
        <polyline
          points="4,11 9,16 18,6"
          fill="none"
          stroke={PAPER}
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
};

// Chip checklist: border pil + centang pop. startF/checkF frame absolut.
// Chip pertama merah (perbaikan utama), sisanya abu-abu.
const CheckChip: React.FC<{
  frame: number;
  startF: number;
  checkF: number;
  label: string;
  red?: boolean;
}> = ({ frame, startF, checkF, label, red }) => (
  <div
    style={{
      border: `2px solid ${red ? RED : "#2E2E2E"}`,
      borderRadius: 999,
      padding: "14px 26px",
      fontSize: 30,
      fontWeight: 700,
      color: red ? RED : PAPER,
      display: "flex",
      alignItems: "center",
      gap: 16,
      whiteSpace: "nowrap",
      ...enterStyle(frame - startF, 0, 12),
    }}
  >
    <Check frame={frame} startF={checkF} />
    {label}
  </div>
);

/* ---------------------------------------------------------------- */
/* Slide 1: hook, krem. Kata kunci TANPA LOGIN.                       */
/* ---------------------------------------------------------------- */

const Slide1: React.FC<{ frame: number }> = ({ frame }) => {
  const kw = CAPTIONS[0][11].start; // "tanpa"
  return (
    <Chrome cream context="HOOK">
      <KineticText words={CAPTIONS[0]} frame={frame} color={BLACK} top={330} />
      <Keyword
        frame={frame}
        startSec={kw}
        text="TANPA LOGIN"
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
          ...livelyEnter(frame, Math.round((kw + 1.2) * FPS), 0, { rotate: -1 }),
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
          CVE-2026-61500
        </div>
        <div
          style={{
            fontSize: 29,
            fontWeight: 700,
            color: BLACK,
            marginTop: 10,
          }}
        >
          Skor 9.8 menurut VulnCheck
        </div>
        <div
          style={{
            fontSize: 24,
            color: "rgba(13,13,13,0.55)",
            marginTop: 8,
          }}
        >
          Masuk KEV CISA 30 November 2026 · Sumber: NVD
        </div>
      </div>
    </Chrome>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 2: mekanisme, hitam. Dipecah 2A/2B di frame 640 (batas      */
/* kalimat L2, pola EP 07 3A/3B dan EP 09 3A/3B): 2A kalimat pertama  */
/* + jendela HFS dengan efek ngetik Math.random(); 2B kalimat kedua  */
/* dan ketiga + kata kunci COOKIE PALSU + mockup ALUR SERANGAN (pil  */
/* ANGKA -> KUNCI -> COOKIE + titik bergerak + baris status          */
/* bertahap). Hard cut di 640, tanpa transisi (pola EP 07).          */
/* ---------------------------------------------------------------- */

const SPLIT2 = 640;

// 2A frame 347-639: kata 0-16 ("HFS 3.0.0 sampai 3.2.0 bikin kunci
// penanda sesi dari fungsi acak bawaan JavaScript yang bukan untuk
// keamanan."). Jendela HFS masuk frame 520; Math.random() diketik
// huruf demi huruf mulai frame 539 (kata "fungsi" diucapkan),
// 12 huruf, 3 frame/huruf, selesai sekitar frame 575; baris kedua
// "-> kunci penanda sesi" masuk frame 590.
const Slide2A: React.FC<{ frame: number }> = ({ frame }) => {
  const CODE = "Math.random()";
  const typedCount = Math.max(
    0,
    Math.min(CODE.length, Math.floor((frame - 539) / 3) + 1),
  );
  const typed = CODE.slice(0, typedCount);
  const cursorOn = Math.floor(frame / 12) % 2 === 0;
  return (
    <Chrome cream={false} context="MEKANISME">
      <KineticText
        words={CAPTIONS[1].slice(0, 17)}
        frame={frame}
        color={PAPER}
        top={300}
        size={52}
      />
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 70,
          top: 760,
          ...enterStyle(frame, 520, 16),
        }}
      >
        <MockWindow title="HFS · Math.random()">
          <div
            style={{
              fontFamily: MONO,
              fontWeight: 700,
              fontSize: 30,
              color: RED,
              whiteSpace: "nowrap",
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
          <div
            style={{
              fontFamily: MONO,
              fontWeight: 500,
              fontSize: 30,
              color: PAPER,
              whiteSpace: "nowrap",
              marginTop: 14,
              ...enterStyle(frame, 590, 10),
            }}
          >
            → kunci penanda sesi
          </div>
        </MockWindow>
      </div>
    </Chrome>
  );
};

// 2B frame 640-912: kata 17-35 ("Saat login, server membocorkan
// angka acak itu. Penyerang kumpulkan beberapa jawaban login,
// hitung ulang kuncinya, lalu palsukan cookie admin.").
const Slide2B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 347;
  const kw = CAPTIONS[1][33].start; // "palsukan"
  const pills = [
    { t: "ANGKA", red: false },
    { t: "KUNCI", red: true },
    { t: "COOKIE", red: false },
  ];
  // Titik merah: meluncur dari pusat pil ANGKA ke pusat pil COOKIE,
  // loop 4 dtk (120 frame), fade di kedua ujung. Posisi x relatif ke
  // baris pil di dalam jendela (lebar konten 884, pil mulai x 139).
  const dotT = (((local % 120) + 120) % 120) / 120;
  const dotX = interpolate(dotT, [0, 1], [214, 660]);
  const dotFade = interpolate(dotT, [0, 0.08, 0.92, 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Baris status bertahap, sinkron kata L2: "membocorkan" frame 679,
  // "hitung ulang" frame 799, "palsukan" frame 850.
  const status =
    frame < 679
      ? { t: "MENUNGGU LOGIN", c: GREY }
      : frame < 799
        ? { t: "ANGKA ACAK BOCOR SAAT LOGIN", c: PAPER }
        : frame < 850
          ? { t: "KUNCI DIHITUNG ULANG", c: PAPER }
          : { t: "COOKIE ADMIN DIPALSUKAN ✓", c: RED };
  return (
    <Chrome cream={false} context="MEKANISME">
      <KineticText
        words={CAPTIONS[1].slice(17, 36)}
        frame={frame}
        color={PAPER}
        top={300}
        size={52}
      />
      <Keyword
        frame={frame}
        startSec={kw}
        text="COOKIE PALSU"
        size={132}
        top={920}
        width={700}
      />
      {/* Kombinasi (elemen 1) v3: alur serangan jadi mockup ALUR
          SERANGAN. Jendela masuk frame 640 (hard cut 2A/2B) dengan
          fade 12 frame; pil di dalamnya sudah masuk (local >= 293).
          Baris status bertahap menggantikan baris abu-abu v2. */}
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 70,
          top: 1120,
          ...enterStyle(frame - 640, 0, 12),
        }}
      >
        <MockWindow title="ALUR SERANGAN">
          <div
            style={{
              position: "relative",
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
                    ...livelyEnter(local, 12 + i * 8, i * 35, { pulse: true }),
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
                      ...livelyEnter(local, 18 + i * 8, 50 + i * 35, { amp: 2 }),
                    }}
                  >
                    →
                  </div>
                )}
              </React.Fragment>
            ))}
            <div
              style={{
                position: "absolute",
                left: dotX - 9,
                top: 29,
                width: 18,
                height: 18,
                borderRadius: 999,
                background: RED,
                boxShadow: "0 0 14px rgba(229,72,77,0.9)",
                opacity: dotFade,
              }}
            />
          </div>
          <div
            style={{
              textAlign: "center",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: 2,
              color: status.c,
              marginTop: 20,
            }}
          >
            {status.t}
          </div>
        </MockWindow>
      </div>
    </Chrome>
  );
};

// Dispatcher 2A/2B: hard cut di frame 640, tanpa transisi.
const Slide2: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < SPLIT2) return <Slide2A frame={frame} />;
  return <Slide2B frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* Slide 3: syarat, hitam. Diagram dua kolom; label muncul satu per  */
/* satu (pelambatan). Kata kunci TANPA AKUN.                          */
/* ---------------------------------------------------------------- */

const Slide3: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 913;
  const kw = CAPTIONS[2][6].start; // "Tidak"
  return (
    <Chrome cream={false} context="SYARAT">
      <KineticText words={CAPTIONS[2]} frame={frame} color={PAPER} top={300} size={56} />
      <Keyword
        frame={frame}
        startSec={kw}
        text="TANPA AKUN"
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
            ...livelyEnter(local, 15, 0),
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 3, color: GREY }}>
            YANG DIBUTUHKAN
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
            tidak ada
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
            ...livelyEnter(local, 48, 70),
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 3, color: RED }}>
            YANG DIDAPAT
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
            {/* v2 scramble/decode: nilai kolom merah terurai dari huruf
                acak selama 15 frame sejak kolom masuk (local 48),
                lalu settle jadi "akses admin penuh". */}
            {scrambleString("akses admin penuh", local - 48, 15)}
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
            ...livelyEnter(local, 80, 20, { amp: 3 }),
          }}
        >
          TIDAK BUTUH PASSWORD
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
            ...livelyEnter(local, 95, 90, { amp: 3 }),
          }}
        >
          TIDAK BUTUH AKUN
        </div>
      </div>
    </Chrome>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 4: skor dan bukti, krem. Kartu bukti scrapbook (selotip,    */
/* label tanggal, kredit sumber, "9.8" raksasa, punchline "TANPA     */
/* LOGIN" yang diulang).                                              */
/* ---------------------------------------------------------------- */

const Slide4: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1247;
  const kw = CAPTIONS[3][1].start; // "9.8"
  return (
    <Chrome cream context="SKOR DAN BUKTI">
      <KineticText words={CAPTIONS[3]} frame={frame} color={BLACK} top={270} size={46} />
      {/* Kartu bukti (v2, tidak berubah). Catatan v3: teks kinetik S4
          dipangkas ke 46 px karena di 52 px baris terakhir ("batasnya
          3 Desember.") menabrak tepi atas kartu (terukur di still
          f1750 v3: baris ke-7 terpotong di y704). Cacat laten v2:
          still v2 tidak ada frame S4 akhir, jadi tidak tertangkap. */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 700,
          width: 800,
          background: PAPER,
          border: `2px solid rgba(13,13,13,0.25)`,
          borderRadius: 8,
          boxShadow: "10px 12px 0 rgba(13,13,13,0.12), 10px 18px 34px rgba(0,0,0,0.25)",
          padding: "44px 40px 34px",
          boxSizing: "border-box",
          ...livelyEnter(local, 10, 10, { rotate: -1.5 }),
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
          TERBIT 13 JULI 2026
        </div>
        <div
          style={{
            fontFamily: DISPLAY,
            fontSize: 56,
            lineHeight: 1.05,
            color: BLACK,
            textAlign: "center",
            marginTop: 10,
          }}
        >
          CVE-2026-61500
        </div>
        <LiquidFill frame={frame} startSec={kw} text="9.8" />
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
            fontSize: 30,
            fontWeight: 700,
            color: BLACK,
            textAlign: "center",
          }}
        >
          Ditemukan pakai model AI Mythos
        </div>
        <div
          style={{
            fontFamily: DISPLAY,
            fontSize: 58,
            lineHeight: 1.05,
            color: RED,
            textAlign: "center",
            marginTop: 10,
            ...keywordPop(frame, kw + 0.6),
          }}
        >
          TANPA LOGIN
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 1350,
          width: 940,
          textAlign: "center",
          ...enterStyle(local, 60, 12),
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, color: BLACK }}>
          Masuk daftar KEV CISA 30 November
        </div>
        {/* Kombinasi (elemen 3) v3: tenggat federal jadi pil merah
            berdenyut, masuk saat "3 Desember" diucapkan (frame 1712). */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 16,
            ...livelyEnter(frame, 1712, 30, { pulse: true, amp: 2 }),
          }}
        >
          <div
            style={{
              background: RED,
              color: PAPER,
              borderRadius: 999,
              padding: "12px 28px",
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            BATAS FEDERAL 3 DESEMBER 2026
          </div>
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
/* Slide 5: perbaikan, hitam. Kata kunci UPDATE.                     */
/* ---------------------------------------------------------------- */

const Slide5: React.FC<{ frame: number }> = ({ frame }) => {
  const kw = CAPTIONS[4][1].start; // "update"
  const steps = [
    "Update ke 3.2.1 atau lebih baru",
    "Batasi akses dari internet",
    "Matikan dulu kalau belum bisa update",
  ];
  return (
    <Chrome cream={false} context="PERBAIKAN">
      <KineticText words={CAPTIONS[4]} frame={frame} color={PAPER} top={310} size={56} />
      <Keyword
        frame={frame}
        startSec={kw}
        text="UPDATE"
        size={200}
        top={940}
        width={560}
        effect="outlineFill"
      />
      {/* Kombinasi (elemen 4) v3: panel checklist v2 jadi 3 chip
          centang (ala EP 09 5A). Chip masuk saat langkahnya
          diucapkan: "update" frame 1786, "batasi" 1937,
          "atau" 2034; centang pop 10 frame kemudian. */}
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 1220,
          width: 940,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        {steps.map((s, i) => (
          <CheckChip
            key={s}
            frame={frame}
            startF={[1786, 1937, 2034][i]}
            checkF={[1796, 1947, 2044][i]}
            label={s}
            red={i === 0}
          />
        ))}
      </div>
    </Chrome>
  );
};

/* ---------------------------------------------------------------- */
/* Penutup: krem, tanda tanya raksasa merah di belakang pertanyaan   */
/* besar plus ajakan komentar. Pertanyaan dibacakan VO L6, kata per   */
/* kata (CAPTIONS[5] kata 1-10); pil "Tulis di komentar" masuk saat  */
/* kata "Tulis" diucapkan (local 144 = 74.53 dtk); pil rekap masuk   */
/* saat kata terakhir L6 selesai (local 166 = 75.27 dtk); hold        */
/* 2,40 dtk. Pola EP 07.                                              */
/* ---------------------------------------------------------------- */

const Closing: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 2092;
  // Napas halus tanda tanya: skala 1 ke 1.015, periode 2,5 detik,
  // memberi gerak selama hold 2,40 dtk.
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
      {/* Pertanyaan dibacakan VO L6, kata per kata (CAPTIONS[5] kata 1-10). */}
      <KineticText
        words={CAPTIONS[5].slice(0, 10)}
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
          ...livelyEnter(local, 144, 40),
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
          ...livelyEnter(local, 166, 100, { amp: 3 }),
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
          CVE-2026-61500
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
          SKOR 9.8
        </div>
      </div>
    </Chrome>
  );
};

/* ---------------------------------------------------------------- */
/* Komposisi utama: transisi masuk tiap slide (pola EP 01-05, TRANS   */
/* 14 frame, ease-out-cubic): slide baru masuk opacity 0 ke 1 + naik  */
/* 16px ke 0; slide lama naik 90px + fade out di bawahnya. Slide 1   */
/* di frame 0 masuk dengan fade + naik yang sama (tanpa slide lama).  */
/* Durasi total, penempatan slide, timing kata, mix, caption TIDAK    */
/* berubah.                                                            */
/* ---------------------------------------------------------------- */

const TRANS = 14;

export const Video39Rejetto: React.FC = () => {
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

export const VIDEO39_DURATION = DURATION;
