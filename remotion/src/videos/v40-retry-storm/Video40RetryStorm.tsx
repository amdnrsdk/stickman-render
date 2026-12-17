// "DiBalikLayarRetryStorm": format "Di Balik Layar" EP 09.
// Topik: Retry Storm, konsep backend (BUKAN CVE). Riset ke sumber SRE
// kredibel: Google SRE Book Bab 22 (Addressing Cascading Failures) dan
// Bab 21 (Handling Overload), AWS Well-Architected REL05-BP03, Marc
// Brooker "Exponential Backoff and Jitter", dan insiden nyata Facebook
// 4 Okt 2021 (Cloudflare blog: query naik 30x lipat, down ~6 jam).
// 6 slide (5 isi + penutup), 64,3 detik, 1929 frame @30fps. (VO 138 kata
// lisan / 118 kata caption, 145,2 kata/mnt, di atas target 120-135.)
// Gaya KINETIC TYPE (STYLE.md di projects/style-kinetic-type/), dipakai
// mulai EP 06. Gaya kertas cokelat EP 01-05 TIDAK dipakai lagi.
// Palet hanya 4 warna: hitam pekat #0D0D0D, krem kertas #F2EAD8,
// putih/abu-abu, merah terang #E5484D. Dua latar sebagai tanda baca:
// krem = hook/bukti/penutup, hitam = narasi cepat.
// Tipografi 3 tingkat: konteks kecil abu-abu Poppins, isi besar Anton
// 76px (seperti EP 06/07 yang sudah disetujui bill; FORMAT.md menyebut
// Poppins 64-72px tapi komponen yang dibangun memakai Anton 76px),
// kata kunci jauh lebih besar merah Anton 150px + underline coretan.
// Teks adalah visual utama: kata muncul satu per satu pop/scale
// 0,2-0,4 detik sinkron VO (timing kata HASIL WhisperX, captions40.ts).
// Bukti ditempel scrapbook (kartu retry storm + kartu Facebook).
// Satu perbandingan kunci jadi diagram pil dua kolom. Punchline diulang
// visual ("64" dari slide 3 muncul lagi di kolom kiri slide 5B).
// Penutup tanda tanya raksasa merah + ajakan komentar.
// Pacing 15-20 beat, tiap beat 2-4 detik, satu pelambatan di diagram
// slide 3 dan 5B. Transisi antar slide HALUS 14 frame (pola TRANS
// EP 01-05, dipulihkan di EP 06 v2 atas permintaan bill). Tanpa gerakan
// kamera. Semua diagram dari div/SVG, tanpa prop GLB, tanpa karakter,
// tanpa watermark (watermark "newdev" tengah ditempel belakangan
// pakai ffmpeg). Zona aman bawah 400 px kosong (konten di atas y=1520).
// VO ElevenLabs Alvar (voice_id 8py0rPdIK626Y4I858QV, model eleven_v4),
// 1 take per baris: L1t1 / L2t1 / L3t1 / L4t1 / L5t1 / L6t2, spread
// median pitch 5,30 st (di atas target < 2 st, lihat audio/PITCH.md).
// Mix 64,300 dtk, -15,0 LUFS. Penempatan VO: 0.00 / 8.24 / 18.35 /
// 28.95 / 41.67 / 55.96 dtk, tail 2,40 dtk (pola EP 07).
// KEPADATAN ANIMASI (1 Des 2026, arahan bill: "visual sudah oke, tinggal
// tambah animasi supaya penonton tidak bosan"), tanpa ubah naskah/VO/mix:
// (1) titik bergerak sepanjang panah antar pil (S2, S3, S5B, periode
// ~2 dtk, sine ping-pong, bukan linear), pil aktif berdenyut scale 1 ke
// 1.04 periode 1,2 dtk saat katanya diucapkan; (2) kartu/pil/chip
// melayang pelan plus/minus 4 px periode 3,5 dtk fase berbeda, grain
// drift plus/minus 6 px siklus 8 dtk, busur drift plus/minus 3 px siklus
// 12 dtk, chip EP 09 glow berdenyut periode 2,5 dtk; (3) entrance naik
// 16 px + fade + overshoot 15 persen (spring), stagger 8-10 frame.
// Caption (teks kinetik) dan strip kode TIDAK digerakkan (keterbacaan);
// strip kode hanya glow pulse saat token kode dibacakan.
// PEMBAGIAN SLIDE 5: 5A frame 1250-1502 (kata L5 0-17 sampai "Kodenya:"
// + kata kunci visual JITTER + chip KUNCI DULU/HITUNG ULANG), 5B frame
// 1503-1677 (label + strip kode + diagram dua kolom; strip adalah visual
// untuk token kode yang dibacakan frame 1513-1648, jadi strip tinggal di
// 5B seperti EP 07), 5C frame 1678-1928 (penutup krem).
// v2 (1 Des 2026, permintaan bill: animasi teks Glitch, Liquid fill, dan
// yang cocok): S1 glitch pada "retry storm." (f195-217), S3 scramble pada
// "64 percobaan" (f703-731), 5A liquid fill pada JITTER (f1352-1372),
// 5C wave per huruf pada "retry?" (f1810-1834). Naskah, VO, mix, caption,
// dan durationInFrames 1929 TIDAK berubah.
// REVISI v2 (1 Des 2026 11:46 WIB, bill menolak dari stills): Glitch S1
// dan Wave 5C DIBUANG ("jlk bgt", "jelek bgtt"). Scramble S3 dan Liquid
// fill 5A dipertahankan.
// REVISI v2 KEDUA (1 Des 2026 11:58 WIB, bill menolak v2 "apa adanya":
// "lah jng apa adanya"): S1 dan 5C tambah denyut HALUS pada kata kunci
// setelah pop settle (breathing scale 1 ke 1.02, periode 2,5 dtk).
// Scramble S3 dan Liquid fill 5A TIDAK disentuh. Coretan bawah sudah
// digambar masuk 10 frame sejak v1 (bukan instan), tidak diubah.
// v3 (2 Des 2026, bill: gaya kombinasi EP 07 untuk EP 09; EP 08 tetap
// gaya lama): TANPA pil langkah bernomor dan TANPA pil PENUTUP (bill
// minta dihapus di EP 07 v4). Baru: (a) S3 dipecah 3A/3B hard cut frame
// 703, 3A mockup SERVER LOAD (1 client, tenang), 3B kartu count-up 1
// ke 64 + pil hasil "4 PANGKAT 3 = 64" berdenyut; (b) S2 bar beban
// server naik 0 ke 100 persen selama cascade; (c) 5B strip kode jadi
// jendela TERMINAL dengan efek ngetik sinkron token kode; (d) 5A
// checklist 5 perbaikan dengan centang (BACKOFF + JITTER, CIRCUIT
// BREAKER, RETRY BUDGET, TIMEOUT, IDEMPOTENCY), gantikan chip KUNCI
// DULU/HITUNG ULANG v2. Naskah, VO, mix, caption, dan durationInFrames
// 1929 TIDAK berubah.
// FAKTA (riset 1 Des 2026, lihat REFERENCES.md): retry storm = satu
// layanan melambat lalu semua client retry barengan, retry adalah beban
// baru yang melipatgandakan beban; Google SRE Book Bab 22: 3 lapis
// masing-masing retry 3 kali (4 percobaan) = 64 percobaan ke database
// (4 pangkat 3), retry 100 QPS jadi 200 lalu 300 QPS; Facebook hilang
// ~6 jam 4 Okt 2021, aplikasi retry barengan, query ke Cloudflare naik
// 30x lipat; perbaikan: exponential backoff + jitter (sleep = random(0,
// min(cap, base * 2**attempt))), circuit breaker, retry budget, timeout,
// idempotency. Angka 64 adalah hitungan SRE Book, bukan benchmark.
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
import { CAPTIONS, type KaraokeWord } from "./captions40";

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

// Batas slide (frame): penempatan VO 0.00 / 8.24 / 18.35 / 28.95 / 41.67 /
// 55.96 dtk. Durasi total 1929 frame (64,3 dtk) dicatat di Composition.tsx
// saat staging.
const SLIDES = [0, 247, 550, 868, 1250, 1678];
const slideIndex = (frame: number): number => {
  if (frame < 247) return 0;
  if (frame < 550) return 1;
  if (frame < 868) return 2;
  if (frame < 1250) return 3;
  if (frame < 1678) return 4;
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
// antar kata kunci termakan dan "retry"+"storm." menyatu jadi
// "retrystorm.", "beban"+"baru," jadi "bebanbaru," di still v1 EP 09).
// Denyut halus (revisi v2 kedua, 1 Des 2026, hanya kata kunci S1/5C):
// setelah pop settle, scale berdenyut pelan 1 ke 1.02 (breathe periode
// 75 frame = 2,5 dtk), bobot naik 0 ke 1 pada frame lokal 18-33 supaya
// tidak melawan overshoot spring. Amplitudo 2 persen muat dalam margin
// samping kata kunci 14 px, jadi tidak ada huruf menumpuk.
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
// (Poppins 800, 28px) + chip "EP 09" outline merah + glow berdenyut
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
        EP 09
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

// Chip checklist kombinasi (elemen 4): border pil + centang pop.
// startF/checkF frame absolut. Warna merah hanya chip pertama.
const CheckChip: React.FC<{
  frame: number;
  startF: number;
  checkF: number;
  label: string;
  red?: boolean;
}> = ({ frame, startF, checkF, label, red }) => (
  <div
    style={{
      border: `2px solid ${red ? RED : GREY}`,
      borderRadius: 999,
      padding: "10px 16px",
      fontFamily: SANS,
      fontSize: 20,
      fontWeight: 800,
      letterSpacing: 1,
      color: red ? RED : PAPER,
      display: "flex",
      alignItems: "center",
      whiteSpace: "nowrap",
      gap: 12,
      ...enterStyle(frame - startF, 0, 10),
    }}
  >
    <Check frame={frame} startF={checkF} color={RED} />
    {label}
  </div>
);

// Satu kata kinetik: pop saat waktunya tiba, lalu diam.
type Role = "body" | "ctx" | "key";

// Efek animasi teks v2 (1 Des 2026, permintaan bill: Glitch, Liquid fill,
// dan yang cocok). Satu efek baru per slide, hanya pada kata kunci.
// REVISI 1 Des 2026 11:46 WIB: Glitch (S1) dan Wave (5C) DIBUANG atas
// penolakan bill dari stills; yang tersisa S3 scramble dan 5A liquid fill
// (di BigKeyword). Semua frame-driven via useCurrentFrame (deterministik
// untuk render). Caption dan strip kode TIDAK digerakkan; naskah, timing
// kata, dan penempatan slide tidak berubah.
type Fx = "scramble";

// Scramble/decode: 8 frame, huruf acak lalu settle kiri ke kanan.
// Cocok tema sistem/retry. Karakter acak deterministik dari seed
// (startF kata) + frame + posisi huruf.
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
  // Scramble aktif 8 frame pertama kata kunci (S3).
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
          // kunci berurutan menyatu jadi "1dari1.000" (still v2 EP 07).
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
// dari satu rangkaian kata kunci berurutan, jadi "64 PERCOBAAN" tetap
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

// Pil label diagram: entrance pop + melayang, berdenyut halus (scale 1 ke
// 1.04, periode 1,2 dtk = 36 frame) selama jendela aktif [activeF0,
// activeF1] yaitu saat kata yang diwakilinya diucapkan (kepadatan animasi
// EP 09). Di luar jendela, pil tetap melayang tapi tidak berdenyut.
const Pill: React.FC<{
  frame: number;
  startF: number;
  label: string;
  bg: string;
  color: string;
  border?: string;
  phase?: number;
  activeF0?: number;
  activeF1?: number;
}> = ({ frame, startF, label, bg, color, border, phase = 0, activeF0, activeF1 }) => {
  const raw = spring({
    frame: frame - startF,
    fps: FPS,
    config: { damping: 14, stiffness: 180, mass: 0.6 },
  });
  const s = Math.min(1.15, Math.max(0, raw));
  const e = enter(frame - startF, 0);
  const active =
    activeF0 !== undefined &&
    activeF1 !== undefined &&
    frame >= activeF0 &&
    frame <= activeF1;
  const pulse = active ? 1 + 0.04 * breathe(frame, 36) : 1;
  return (
    <div
      style={{
        opacity: e,
        transform: `translateY(${((1 - e) * 16 + floatY(frame, phase)).toFixed(1)}px) scale(${(s * pulse).toFixed(4)})`,
        backgroundColor: bg,
        color,
        border: border ?? "none",
        borderRadius: 999,
        padding: "16px 30px",
        fontFamily: DISPLAY,
        fontSize: 40,
        letterSpacing: 1,
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
};

// Titik-titik kecil bergerak sepanjang satu lintasan lurus (horizontal
// atau vertikal), sine ping-pong periode 60 frame (~2 dtk per lintasan),
// loop selama slide aktif (kepadatan animasi EP 09). Bukan linear.
// PENTING: left/top HARUS angka (React menambah "px"); string hasil
// .toFixed() tanpa satuan adalah CSS tidak valid dan diabaikan browser,
// sehingga titik jatuh ke posisi statis flex (tengah kolom, atas) dan
// menempel di judul (ditemukan di still 5B v1: titik merah di atas "J"
// JITTER, bukan di rel kiri kolom).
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

// Kata kunci visual (bukan kata caption, misal "JITTER" di S5A): Anton
// 150px merah + underline coretan, entrance pop saat `startF`.
// Liquid fill (v2, 5A): kata mulai outline saja, lalu terisi merah dari
// bawah ke atas seperti cairan naik selama 20 frame, tepi atas bergelombang
// pelan. Lapisan isi adalah salinan teks yang sama di atas lapisan outline,
// dipotong polygon yang naik; transform entrance tetap satu di div luar.
const BigKeyword: React.FC<{
  frame: number;
  startF: number;
  label: string;
  top: number;
  phase?: number;
  liquid?: boolean;
}> = ({ frame, startF, label, top, phase = 0, liquid = false }) => {
  const st = enterPopStyle(frame - startF, 0, frame, phase, 20);
  const u = interpolate(frame - startF - 8, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fill = liquid
    ? interpolate(frame - startF, [0, 20], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const topY = (1 - fill) * 100;
  const waveY = (x: number) =>
    (
      topY +
      3 * Math.sin((x / 100) * Math.PI * 2 + (frame - startF) * 0.35)
    ).toFixed(1);
  const fillClip = `polygon(0% ${waveY(0)}%, 20% ${waveY(20)}%, 40% ${waveY(40)}%, 60% ${waveY(60)}%, 80% ${waveY(80)}%, 100% ${waveY(100)}%, 100% 100%, 0% 100%)`;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        textAlign: "center",
        opacity: st.opacity,
        transform: st.transform,
      }}
    >
      <span
        style={{
          position: "relative",
          display: "inline-block",
          fontFamily: DISPLAY,
          fontSize: 150,
          lineHeight: 1.05,
          color: liquid ? "transparent" : RED,
          WebkitTextStroke: liquid ? `3px ${RED}` : undefined,
        }}
      >
        {label}
        {liquid && (
          <span
            aria-hidden
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              color: RED,
              whiteSpace: "nowrap",
              clipPath: fillClip,
            }}
          >
            {label}
          </span>
        )}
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
      </span>
    </div>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 1: hook, latar krem. Kata kunci RETRY STORM merah raksasa. */
/* Kartu bukti ditempel selotip di bawah kata kunci.                */
/* ---------------------------------------------------------------- */
const Slide1: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = [
    "body", "body", "body", "body", "body", "body", "body", "body",
    "body", "body", "body", "body", "body", "body", "key", "key",
  ];
  const kw = CAPTIONS[0][14].start; // "retry" frame 195
  const cardF = Math.round(kw * FPS) + 36; // kartu masuk 1,2 dtk setelah kata kunci
  const cardSt = enterFloatStyle(frame - cardF, 0, frame, 0, 16);
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} context="HOOK" />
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
        {/* Denyut halus revisi v2 kedua: kata kunci "retry" (idx 14)
            dan "storm." (idx 15) berdenyut pelan setelah pop settle. */}
        <WordFlow
          slide={0}
          roles={roles}
          onCream
          frame={frame}
          breathe={[
            undefined, undefined, undefined, undefined, undefined, undefined,
            undefined, undefined, undefined, undefined, undefined, undefined,
            undefined, undefined, true, true,
          ]}
        />
      </div>
      {/* Kartu bukti ditempel di bawah kata kunci (aturan latar EP 06):
          masuk 1,2 dtk setelah kata kunci "retry", lalu melayang pelan. */}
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
          opacity: cardSt.opacity,
          transform: `rotate(-1deg) ${cardSt.transform as string}`,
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
            border: "1px solid rgba(13,13,13,0.12)",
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
            border: "1px solid rgba(13,13,13,0.12)",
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
          RETRY STORM
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: BLACK,
            marginTop: 10,
          }}
        >
          Satu klik jadi 64 percobaan ke database
        </div>
        <div
          style={{
            fontSize: 24,
            color: GREY_DARK,
            marginTop: 8,
          }}
        >
          Sumber: Google SRE Book, Bab 22
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 2: mekanisme, latar hitam. Diagram tiga pil dengan titik     */
/* bergerak sepanjang panah; pil berdenyut saat katanya diucapkan.   */
/* ---------------------------------------------------------------- */
const Slide2: React.FC<{ frame: number }> = ({ frame }) => {
  const roles: Role[] = [
    "body", "body", "body", "body", "body", "body", "body", "body",
    "body", "key", "key", "body", "body", "body", "body", "body",
    "body", "body", "body", "body", "body", "body",
  ];
  const local = frame - SLIDES[1];
  // Kombinasi v3: beban server naik 0 ke 100 persen selama cascade,
  // dari "beban baru" (frame 375) sampai "retry." terakhir (frame 526).
  const loadPct = Math.round(
    interpolate(frame, [375, 526], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="MEKANISME" />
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
        <WordFlow slide={1} roles={roles} onCream={false} frame={frame} />
      </div>
      {/* Diagram tiga pil (y 1140): GAGAL -> RETRY -> BEBAN BARU.
          Pil masuk stagger 10/18/26, melayang fase berbeda, berdenyut
          saat kata yang diwakilinya diucapkan (BEBAN BARU f375-406,
          GAGAL f474-498, RETRY f518-538). Titik bergerak di dua celah
          panah (periode ~2 dtk, sine ping-pong). */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1140,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        <Pill frame={frame} startF={SLIDES[1] + 10} label="GAGAL" bg="transparent" color={WHITE} border={`3px solid ${WHITE}`} phase={0} activeF0={474} activeF1={498} />
        <div style={{ position: "relative", width: 110, height: 76, flexShrink: 0 }}>
          <span
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 2,
              textAlign: "center",
              fontFamily: DISPLAY,
              fontSize: 44,
              color: GREY,
              lineHeight: 1,
            }}
          >
            →
          </span>
          <Dots frame={frame} x0={12} y0={66} x1={98} y1={66} n={3} color={WHITE} />
        </div>
        <Pill frame={frame} startF={SLIDES[1] + 18} label="RETRY" bg={RED} color={WHITE} phase={35} activeF0={518} activeF1={538} />
        <div style={{ position: "relative", width: 110, height: 76, flexShrink: 0 }}>
          <span
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 2,
              textAlign: "center",
              fontFamily: DISPLAY,
              fontSize: 44,
              color: GREY,
              lineHeight: 1,
            }}
          >
            →
          </span>
          <Dots frame={frame} x0={12} y0={66} x1={98} y1={66} n={3} color={WHITE} />
        </div>
        <Pill frame={frame} startF={SLIDES[1] + 26} label="BEBAN BARU" bg="transparent" color={RED} border={`3px solid ${RED}`} phase={70} activeF0={375} activeF1={406} />
      </div>
      {/* Kombinasi (elemen 1) v3: bar beban server, naik 0 ke 100 persen
          selama cascade, merah penuh + label OVERLOAD saat mencapai
          100 persen (frame 526). Posisi y1252 (BUKAN 1230: label di
          1230 menimpa tepi bawah pil, terukur di still f450 v3; pil
          berakhir ~1241, verbatim dan strip ikut digeser ke bawah). */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1252,
          ...enterFloatStyle(local, 110, frame, 40, 12),
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: SANS,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 2,
            color: GREY,
            marginBottom: 8,
          }}
        >
          <span>BEBAN SERVER</span>
          <span>
            <span style={{ color: RED }}>{loadPct}%</span>
            {loadPct >= 100 && (
              <span style={{ color: RED, marginLeft: 16 }}>OVERLOAD</span>
            )}
          </span>
        </div>
        <div
          style={{
            height: 14,
            backgroundColor: "#3A332C",
            borderRadius: 7,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${loadPct}%`,
              backgroundColor: RED,
              borderRadius: 7,
              boxShadow: loadPct >= 100 ? `0 0 16px ${RED}` : "none",
            }}
          />
        </div>
      </div>
      {/* Baris kecil verbatim L2 di y 1312 (digeser dari 1295 karena bar
          beban v3). */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1312,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 30,
          color: GREY,
          ...enterFloatStyle(local, 60, frame, 20, 12),
        }}
      >
        Retry itu beban baru
      </div>
      {/* Strip skematik JetBrains Mono di y 1398 (digeser dari 1380
          karena bar beban v3; berakhir ~1510, masih di atas y=1520). */}
      <div
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          top: 1398,
          backgroundColor: "#161616",
          border: "2px solid #2E2E2E",
          borderRadius: 8,
          padding: "24px 32px",
          fontFamily: MONO,
          fontWeight: 500,
          fontSize: 34,
          textAlign: "center",
          whiteSpace: "nowrap",
          ...enterFloatStyle(local, 72, frame, 50, 12),
        }}
      >
        <span style={{ color: RED }}>1 request gagal</span>
        <span style={{ color: WHITE }}> -&gt; semua client retry</span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 3: pelipatgandaan, latar hitam. Diagram empat baris lapis   */
/* dengan titik turun sepanjang panah; chip "3 LAPIS" dan            */
/* "4 PANGKAT 3 = 64".                                               */
/* ---------------------------------------------------------------- */
/* ---------------------------------------------------------------- */
/* Slide 3: pelipatgandaan, latar hitam. v3: dipecah 3A/3B hard cut  */
/* frame 703 (pola EP 07). 3A: kalimat pertama saja + mockup SERVER  */
/* LOAD yang tenang (1 client). 3B: kalimat kedua + kartu count-up   */
/* 1 ke 64 + diagram lapis + chip.                                   */
/* ---------------------------------------------------------------- */
// 3A frame 550-702: kata 0-11 ("Di laptopmu tidak terasa, cuma satu
// client. Di production, satu klik jadi").
const Slide3A: React.FC<{ frame: number }> = ({ frame }) => {
  const rolesA: Role[] = new Array(12).fill("body");
  const dots = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="PELIPATGANDAAN" />
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 64,
          right: 64,
          height: 640,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={2} roles={rolesA} onCream={false} frame={frame} slice={[0, 12]} />
      </div>
      {/* Kombinasi (elemen 1) v3: mockup SERVER LOAD yang tenang,
          cermin dashboard EP 07 S2 tapi keadaan normal: 1 request,
          load 2 persen, kotak DB putih tidak bergetar. Masuk frame
          560, saat "Di laptopmu tidak terasa" diucapkan. */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1080,
          opacity: enter(frame, 560, 12),
        }}
      >
        <MockWindow
          title="SERVER LOAD"
          right={
            <span
              style={{
                border: `2px solid ${GREY}`,
                color: PAPER,
                fontFamily: SANS,
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: 2,
                padding: "8px 18px",
                borderRadius: 999,
              }}
            >
              1 CLIENT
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
                  color: WHITE,
                }}
              >
                1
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
                const x = ((frame - 550) * 5 + i * 55) % 300;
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
            {/* Kotak database, tenang (putih, tidak bergetar) */}
            <div
              style={{
                width: 160,
                height: 150,
                flexShrink: 0,
                border: `5px solid ${WHITE}`,
                borderRadius: 18,
                backgroundColor: BLACK,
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
                  backgroundColor: WHITE,
                }}
              />
              <div
                style={{
                  width: 90,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: WHITE,
                }}
              />
              <div
                style={{
                  width: 90,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: WHITE,
                }}
              />
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: 24,
                  fontWeight: 700,
                  color: WHITE,
                  marginTop: 8,
                }}
              >
                DB
              </div>
            </div>
          </div>
          {/* Bar LOAD */}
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
              <span>LOAD</span>
              <span>2%</span>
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
                  width: "2%",
                  backgroundColor: WHITE,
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

// 3B frame 703-867: kata 12-22 ("64 percobaan ke database kalau tiga
// lapis masing-masing retry tiga kali.") + kartu count-up + diagram
// lapis + chip.
const Slide3B: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 703;
  const rolesB: Role[] = [
    "key", "key", "body", "body", "body", "body", "body", "body",
    "body", "body", "body",
  ];
  // Scramble v2: kata kunci "64" (f703) dan "percobaan" (f724) masuk
  // sebagai decode 8 frame, huruf settle kiri ke kanan.
  const fxB: (Fx | undefined)[] = [
    "scramble", "scramble", undefined, undefined, undefined, undefined,
    undefined, undefined, undefined, undefined, undefined,
  ];
  // Count-up 1 ke 64 (ala kartu rumus EP 07 4B): selama frame 703-737,
  // sinkron kata "64" (703-722) + "percobaan" (724-737).
  const countE = interpolate(frame - 703, [0, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const countVal = Math.round(1 + 63 * countE);
  // Denyut pil hasil: mulai saat "4 PANGKAT 3 = 64" masuk (frame 790),
  // berdenyut pelan sesudahnya (periode 75 frame).
  const pulse = frame >= 790 ? breathe(frame, 75) : 0;
  const resE = enter(frame, 790, 8);
  const rows = [
    { label: "JAVASCRIPT", tag: "×4", bg: "transparent", color: WHITE, border: `3px solid ${WHITE}`, enter: 10 },
    { label: "FRONTEND", tag: "×4", bg: "transparent", color: WHITE, border: `3px solid ${WHITE}`, enter: 18 },
    { label: "BACKEND", tag: "×4", bg: "transparent", color: WHITE, border: `3px solid ${WHITE}`, enter: 26 },
    { label: "DATABASE: 64", tag: "", bg: RED, color: WHITE, border: undefined, enter: 34 },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="PELIPATGANDAAN" />
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 64,
          right: 64,
          height: 440,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={2} roles={rolesB} onCream={false} frame={frame} slice={[12, 23]} fx={fxB} />
      </div>
      {/* Kartu count-up (ala EP 07 4B): angka 1 ke 64 + label. */}
      <div
        style={{
          position: "absolute",
          top: 700,
          left: 80,
          right: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            opacity: enter(frame, 703, 12),
            width: 920,
            backgroundColor: PAPER,
            borderRadius: 8,
            padding: "28px 48px 26px",
            transform: `translateY(${((1 - enter(frame, 703, 12)) * 24).toFixed(1)}px) rotate(-1deg)`,
            boxShadow: "0 18px 40px rgba(13,13,13,0.28)",
            position: "relative",
            textAlign: "center",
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
              boxShadow: "0 2px 6px rgba(13,13,13,0.18)",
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
              boxShadow: "0 2px 6px rgba(13,13,13,0.18)",
            }}
          />
          <div
            style={{
              fontFamily: SANS,
              fontWeight: 700,
              fontSize: 28,
              letterSpacing: 3,
              color: GREY_DARK,
            }}
          >
            SATU KLIK JADI
          </div>
          <div
            style={{
              fontFamily: DISPLAY,
              fontSize: 110,
              lineHeight: 1.05,
              color: RED,
              marginTop: 10,
            }}
          >
            {countVal} PERCOBAAN
          </div>
          <div
            style={{
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 28,
              color: GREY_DARK,
              marginTop: 10,
            }}
          >
            KE DATABASE · 3 LAPIS × RETRY 3 KALI
          </div>
        </div>
      </div>
      {/* Diagram lapis (y 1000): baris masuk berurutan local 10-34.
          Rel vertikal di kiri dengan titik yang turun sepanjang diagram
          (periode ~2 dtk, sine ping-pong). */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1000,
          display: "flex",
          gap: 20,
        }}
      >
        <div style={{ position: "relative", width: 36, flexShrink: 0 }}>
          <div
            style={{
              position: "absolute",
              left: 17,
              top: 10,
              bottom: 10,
              width: 2,
              backgroundColor: "#3A332C",
            }}
          />
          <Dots frame={frame} x0={18} y0={14} x1={18} y1={236} n={3} color={WHITE} />
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {rows.map((r, i) => {
            const st = enterPopStyle(local, r.enter, frame, i * 30, 12);
            return (
              <div key={r.label} style={{ position: "relative" }}>
                <div
                  style={{
                    opacity: st.opacity,
                    transform: st.transform,
                    backgroundColor: r.bg,
                    color: r.color,
                    border: r.border ?? "none",
                    borderRadius: 999,
                    padding: "10px 30px",
                    fontFamily: DISPLAY,
                    fontSize: 36,
                    letterSpacing: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span>{r.label}</span>
                  {r.tag && <span style={{ color: RED }}>{r.tag}</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Chip di y 1380 (BUKAN 1310: diagram berakhir ~1350 karena
          baris 72 px, chip di 1310 menimpa baris DATABASE, terukur di
          still f830 v3; di v2 pun sama, chip y1350 vs diagram berakhir
          ~1410, tidak pernah terverifikasi still). "3 LAPIS" masuk
          saat "tiga" (frame 776), "4 PANGKAT 3 = 64" masuk saat
          "masing-masing retry tiga kali" (frame 790) lalu berdenyut
          sebagai pil hasil (ala EP 07 4B). */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1380,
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
            fontFamily: SANS,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 2,
            color: PAPER,
            ...enterPopStyle(local, 73, frame, 10, 12),
          }}
        >
          3 LAPIS
        </div>
        <div
          style={{
            opacity: resE,
            transform: `translateY(${((1 - resE) * 24).toFixed(1)}px) scale(${(1 + 0.04 * pulse).toFixed(4)})`,
            boxShadow: `0 0 ${(18 * pulse).toFixed(0)}px rgba(229,72,77,${(0.45 * pulse).toFixed(2)})`,
            background: RED,
            borderRadius: 999,
            padding: "16px 28px",
            fontFamily: SANS,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 2,
            color: WHITE,
          }}
        >
          4 PANGKAT 3 = 64
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Slide 3: 3A [550,703), 3B [703,868). Hard cut di frame 703:
// "jadi" berakhir 23.36 dtk (frame 701), "64" mulai 23.43 dtk
// (frame 703). Pola pecah slide EP 07 (3A/3B, 4A/4B).
const Slide3: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= 703) return <Slide3B frame={frame} />;
  return <Slide3A frame={frame} />;
};

/* ---------------------------------------------------------------- */
/* Slide 4: bukti, latar krem. Kartu scrapbook Facebook + baris      */
/* rumus pil + baris verbatim L4.                                    */
/* ---------------------------------------------------------------- */
const Slide4: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - SLIDES[3];
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <CreamArcs frame={frame} />
      <GrainLayer frame={frame} />
      <Header onCream frame={frame} context="BUKTI" />
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 80,
          right: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            ...enterFloatStyle(local, 0, frame, 0, 24),
            width: 920,
            backgroundColor: PAPER,
            borderRadius: 8,
            padding: "52px 56px 44px",
            transform: `translateY(${((1 - enter(local, 0)) * 24 + floatY(frame, 0)).toFixed(1)}px) rotate(-2deg)`,
            boxShadow: "0 18px 40px rgba(13,13,13,0.28)",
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
              boxShadow: "0 2px 6px rgba(13,13,13,0.18)",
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
              boxShadow: "0 2px 6px rgba(13,13,13,0.18)",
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
              4 OKTOBER 2021
            </span>
          </div>
          {/* "HILANG 6 JAM" masuk saat "6" diucapkan (local 28). */}
          <div
            style={{
              ...enterStyle(local, 28, 16),
              fontFamily: DISPLAY,
              fontSize: 118,
              lineHeight: 1.05,
              color: BLACK,
              marginTop: 34,
            }}
          >
            HILANG 6 JAM
          </div>
          {/* "query naik 30x" masuk saat "30x" diucapkan (local 245). */}
          <div
            style={{
              ...enterStyle(local, 245, 16),
              fontFamily: DISPLAY,
              fontSize: 128,
              lineHeight: 1.05,
              color: RED,
              marginTop: 26,
            }}
          >
            query naik 30x
          </div>
          {/* "Aplikasi retry barengan" masuk saat frasa itu diucapkan
              (local 128). */}
          <div
            style={{
              ...enterStyle(local, 128, 12),
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 32,
              color: GREY_DARK,
              marginTop: 18,
            }}
          >
            Aplikasi retry barengan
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
            Sumber: Cloudflare
          </div>
        </div>
      </div>
      {/* Baris rumus pil di y 1150, masuk saat "30x" diucapkan.
          Operator × dan = ikut masuk bersama pil tetangganya (v3:
          di v2 keduanya tanpa enter style sehingga melayang sendiri
          di frame 868-1112, terukur di still f1000 v3). */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1150,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            background: PAPER,
            border: `2px solid ${BLACK}`,
            borderRadius: 999,
            padding: "14px 24px",
            fontFamily: SANS,
            fontSize: 30,
            fontWeight: 800,
            color: BLACK,
            whiteSpace: "nowrap",
            ...enterPopStyle(local, 245, frame, 0, 12),
          }}
        >
          1 GAGAL
        </div>
        <span
          style={{
            fontFamily: DISPLAY,
            fontSize: 40,
            color: RED,
            ...enterPopStyle(local, 245, frame, 0, 12),
          }}
        >
          ×
        </span>
        <div
          style={{
            background: PAPER,
            border: `2px solid ${BLACK}`,
            borderRadius: 999,
            padding: "14px 24px",
            fontFamily: SANS,
            fontSize: 30,
            fontWeight: 800,
            color: BLACK,
            whiteSpace: "nowrap",
            ...enterPopStyle(local, 253, frame, 35, 12),
          }}
        >
          RETRY BARENGAN
        </div>
        <span
          style={{
            fontFamily: DISPLAY,
            fontSize: 40,
            color: RED,
            ...enterPopStyle(local, 253, frame, 35, 12),
          }}
        >
          =
        </span>
        <div
          style={{
            background: RED,
            border: `2px solid ${RED}`,
            borderRadius: 999,
            padding: "14px 24px",
            fontFamily: SANS,
            fontSize: 30,
            fontWeight: 800,
            color: WHITE,
            whiteSpace: "nowrap",
            ...enterPopStyle(local, 261, frame, 70, 12),
          }}
        >
          30X QUERY
        </div>
      </div>
      {/* Baris verbatim L4 di y 1330, masuk saat kalimat terakhir
          diucapkan (local 292). */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1330,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 30,
          color: GREY_DARK,
          ...enterFloatStyle(local, 292, frame, 25, 12),
        }}
      >
        Yang sudah mati, makin sulit bangkit.
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- */
/* Slide 5: perbaikan + diagram + penutup.                           */
/*  5A frame 1250-1502: kata L5 0-17, latar hitam, kata kunci visual  */
/*      JITTER + chip KUNCI DULU / HITUNG ULANG.                     */
/*  5B frame 1503-1677: strip kode + diagram dua kolom, latar hitam. */
/*  5C frame 1678-1928: pertanyaan + ajakan komentar, latar krem.    */
/* ---------------------------------------------------------------- */
const Slide5: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= 1678) {
    // Bagian C: penutup, latar krem, tanda tanya raksasa berdenyut.
    // Kata 0-9 (pertanyaan, "retry?" kata kunci), pil "Tulis di
    // komentar." masuk setelah "retry?" selesai (local 152), pil rekap
    // masuk setelah kata terakhir L6 selesai (local 185/193).
    const q = breathe(frame, 75);
    const qRoles: Role[] = [
      "body", "body", "body", "body", "body", "body", "body", "body",
      "body", "key",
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
          {/* Denyut halus revisi v2 kedua: kata kunci "retry?" (idx 9
              dalam slice) berdenyut pelan setelah pop settle, sama
              seperti S1. Tanda "?" besar sudah berdenyut sejak v1. */}
          <WordFlow
            slide={5}
            roles={qRoles}
            onCream
            frame={frame}
            slice={[0, 10]}
            breathe={[
              undefined, undefined, undefined, undefined, undefined, undefined,
              undefined, undefined, undefined, true,
            ]}
          />
        </div>
        {/* Pil "Tulis di komentar." */}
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
              ...enterPopStyle(frame - 1678, 152, frame, 0, 12),
            }}
          >
            Tulis di komentar.
          </div>
        </div>
        {/* Pil rekap (aturan penutup EP 06). */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 1300,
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
              ...enterPopStyle(frame - 1678, 185, frame, 15, 12),
            }}
          >
            RETRY STORM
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
              ...enterPopStyle(frame - 1678, 193, frame, 50, 12),
            }}
          >
            64 PERCOBAAN
          </div>
        </div>
      </AbsoluteFill>
    );
  }
  if (frame >= 1503) {
    // Bagian B: strip kode + diagram dua kolom, latar hitam.
    // Strip kode TIDAK digerakkan (keterbacaan), hanya glow pulse saat
    // token kode dibacakan (frame 1513-1648).
    const tokenGlow =
      frame >= 1513
        ? 0.5 + 0.5 * Math.sin(((frame - 1513) * 2 * Math.PI) / 45)
        : 0;
    // Kombinasi (elemen 2) v3: kode diketik huruf demi huruf selama
    // token diucapkan (frame 1513-1648, 44 karakter, ~3,07 frame/huruf).
    const CODE = "sleep = random(0, min(cap, base * 2**attempt))";
    const typedCount = Math.max(
      0,
      Math.min(CODE.length, Math.floor((frame - 1513) / 3.07) + 1),
    );
    const typed = CODE.slice(0, typedCount);
    const cursorOn = Math.floor(frame / 12) % 2 === 0;
    const bLocal = frame - 1503;
    return (
      <AbsoluteFill style={{ backgroundColor: BLACK }}>
        <BlackArcs frame={frame} />
        <GrainLayer frame={frame} dark />
        <Header onCream={false} frame={frame} context="PERBAIKAN" />
        <div
          style={{
            position: "absolute",
            top: 270,
            left: 72,
            right: 72,
          }}
        >
          <div
            style={{
              ...enterStyle(bLocal, 0, 20),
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
          {/* Kombinasi (elemen 1+2) v3: strip kode jadi jendela TERMINAL
              dan kodenya diketik huruf demi huruf dengan kursor blok
              merah berkedip, sinkron dengan token yang diucapkan.
              Denyut glow dipertahankan dari v2. */}
          <div style={{ ...enterStyle(bLocal, 0, 20) }}>
            <MockWindow title="TERMINAL">
              <div
                style={{
                  fontFamily: MONO,
                  fontWeight: 700,
                  fontSize: 30,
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
                    width: 18,
                    height: 34,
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
        <div
          style={{
            position: "absolute",
            top: 640,
            left: 72,
            right: 72,
            display: "flex",
            gap: 36,
          }}
        >
          {/* Kolom kiri: tanpa jitter */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#2A1512",
              border: `3px solid ${RED}55`,
              borderRadius: 20,
              padding: "30px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              alignItems: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                ...enterStyle(bLocal, 8, 14),
                fontFamily: DISPLAY,
                fontSize: 40,
                color: RED,
                letterSpacing: 1,
              }}
            >
              TANPA JITTER
            </div>
            <Pill frame={frame} startF={1503 + 16} label="RETRY BARENGAN" bg={RED} color={WHITE} phase={0} activeF0={1503 + 16} activeF1={1503 + 52} />
            <Pill frame={frame} startF={1503 + 24} label="LAYANAN DOWN" bg="transparent" color={RED} border={`3px solid ${RED}`} phase={35} />
            <Pill frame={frame} startF={1503 + 32} label="64 PERCOBAAN" bg={RED} color={WHITE} phase={70} />
            {/* Rel titik di tepi kiri kolom (di luar pil yang terpusat),
                turun sepanjang kolom. */}
            <Dots frame={frame} x0={28} y0={120} x1={28} y1={360} n={2} color={WHITE} />
          </div>
          {/* Kolom kanan: dengan jitter */}
          <div
            style={{
              flex: 1,
              backgroundColor: PAPER,
              borderRadius: 20,
              padding: "30px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              alignItems: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                ...enterStyle(bLocal, 12, 14),
                fontFamily: DISPLAY,
                fontSize: 40,
                color: BLACK,
                letterSpacing: 1,
              }}
            >
              DENGAN JITTER
            </div>
            <Pill frame={frame} startF={1503 + 20} label="RETRY TERSEBAR" bg={BLACK} color={WHITE} phase={20} />
            <Pill frame={frame} startF={1503 + 28} label="LAYANAN PULIH" bg="transparent" color={BLACK} border={`3px solid ${BLACK}`} phase={55} />
            {/* Rel titik di tepi kiri kolom, turun sepanjang kolom. */}
            <Dots frame={frame} x0={28} y0={120} x1={28} y1={270} n={2} color={BLACK} />
          </div>
        </div>
        {/* Baris verbatim L5 (pengisi area kosong bawah). */}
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
            ...enterFloatStyle(bLocal, 60, frame, 30, 12),
          }}
        >
          Tunggu makin lama tiap retry, tambah acak.
        </div>
      </AbsoluteFill>
    );
  }
  // Bagian A: kata L5 0-17, latar hitam + kata kunci visual JITTER.
  const rolesA: Role[] = new Array(18).fill("body");
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <BlackArcs frame={frame} />
      <GrainLayer frame={frame} dark />
      <Header onCream={false} frame={frame} context="PERBAIKAN" />
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 64,
          right: 64,
          height: 640,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WordFlow slide={4} roles={rolesA} onCream={false} frame={frame} slice={[0, 18]} />
      </div>
      {/* Kata kunci visual JITTER, masuk saat "acak" diucapkan (f1352).
          Liquid fill v2: outline dulu, lalu terisi dari bawah selama
          20 frame (f1352-1372). */}
      <BigKeyword frame={frame} startF={1352} label="JITTER" top={1060} phase={10} liquid />
      {/* Kombinasi (elemen 4) v3: checklist 5 perbaikan dengan centang,
          gantikan chip KUNCI DULU/HITUNG ULANG v2 (bahasa EP 07, bukan
          perbaikan EP 09). Chip masuk saat perbaikannya disebut:
          BACKOFF + JITTER saat "tunggu" (f1284), CIRCUIT BREAKER saat
          "Pasang" (f1408), RETRY BUDGET saat "batasi" (f1452); TIMEOUT
          dan IDEMPOTENCY (tidak disebut VO, dari REFERENCES.md) masuk
          berurutan setelahnya (f1440/f1452). Centang pop 10 frame
          setelah chipnya. */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 1340,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <CheckChip frame={frame} startF={1284} checkF={1294} label="BACKOFF + JITTER" red />
          <CheckChip frame={frame} startF={1408} checkF={1418} label="CIRCUIT BREAKER" />
          <CheckChip frame={frame} startF={1452} checkF={1462} label="RETRY BUDGET" />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <CheckChip frame={frame} startF={1440} checkF={1450} label="TIMEOUT" />
          <CheckChip frame={frame} startF={1452} checkF={1462} label="IDEMPOTENCY" />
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

export const Video40RetryStorm: React.FC = () => {
  const frame = useCurrentFrame();
  const idx = slideIndex(frame);
  const local = frame - SLIDES[idx];
  const renderSlide = (i: number, f: number) => {
    if (i === 0) return <Slide1 frame={f} />;
    if (i === 1) return <Slide2 frame={f} />;
    if (i === 2) return <Slide3 frame={f} />;
    if (i === 3) return <Slide4 frame={f} />;
    if (i === 4) return <Slide5 frame={f} />;
    return <Slide5 frame={f} />;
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
