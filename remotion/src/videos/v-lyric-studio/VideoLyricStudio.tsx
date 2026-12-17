// "DiBalikLayarLyricStudio": format "Di Balik Layar" tanpa nomor EP.
// VS Code Lyric Studio, repo github.com/adityaputrabramasta/vscode-lyric-studio.
// Naskah bill 5 baris, 52 kata. 56,43 detik, 1693 frame @30fps.
// VO file audio bill (22,52 dtk) + demo penuh 31,50 dtk + kartu akhir 2,40 dtk.
// Gaya KOMBINASI Di Balik Layar (mockup UI animasi + typing kode +
// checklist + diagram pipeline), TANPA pil bernomor dan TANPA pil akhir,
// TANPA efek distorsi. Chip "DI BALIK LAYAR" saja, tanpa nomor EP.
// Demo: studio/public/lyric-studio/screen-demo.mp4 (1080x1920, 120fps,
// 31,5 dtk) lewat staticFile + komponen Remotion <Video>. Di 30fps video
// diputar durasi natural (sampling tiap frame ke-4), tanpa perubahan
// kecepatan. S1: demo 0-3,5 dtk, volume 0, TANPA overlay apa pun.
// S6: demo PENUH 0-31,5 dtk dari awal, TANPA overlay apa pun.
// Caption karaoke verbatim per kalimat (captionsLyric.ts, PLACEHOLDER
// timing rata; worker audio menimpa dengan timing WhisperX): kata yang
// sedang dibaca oranye #F97316, hanya di S2-S5, tidak di S1 dan S6.
// STRUKTUR ANTI TUMPAH (pelajaran EP 10 v1/v2): SEMUA visual di zona
// atas (y 200-950), caption SELALU di zona bawah (top 980), tidak ada
// elemen di bawah caption. Konten berakhir sebelum y=1520.
// Link repo tampil di S2 (bilah URL kecil), S3 (LinkCard 34px mono,
// dua baris supaya terbaca penuh) dan S7 (kartu besar + follow newdev).
// Palet: hitam #0A0A0A, krem #F7F2E9, oranye #F97316, merah #E5484D,
// mint #35C48D. Font: Anton (judul), Poppins (tubuh), JetBrains Mono (kode).
// FAKTA yang dipakai (terverifikasi, RESEARCH.md 5 Des 2026): repo publik,
// 37 star, 2 fork, lisensi MIT, 26 commit, rilis v1.4.0, dibuat 1 Des 2026.
// Fitur: ghost text + pil [Tab], IntelliSense 3D, Live Replace, Error Lens,
// pipeline Audio -> LRCLIB -> Whisper -> choreography.js -> master 120fps
// -> TikTok 60fps, 1080x1920 @120fps. Lagu demo "Menungso Ora Toto".
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  Video,
} from "remotion";
import "@fontsource/anton/400.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import { CAPTIONS, type KaraokeWord } from "./captionsLyric";

const FPS = 30;
const BLACK = "#0A0A0A";
const CREAM = "#F7F2E9";
const PAPER = "#FBF6EA";
const WHITE = "#FFFFFF";
const GREY = "#9A938A";
const RED = "#E5484D";
const ORANGE = "#F97316";
const MINT = "#35C48D";
const GREEN = "#3FA34D";
const BLUE = "#569CD6";
const YELLOW = "#DCDCAA";
const PURPLE = "#C586C0";
const PANEL = "#1E1A16";
const BORDER = "#3A332C";
const DISPLAY = "'Anton', 'Arial Narrow', sans-serif";
const SANS = "'Poppins', Arial, Helvetica, sans-serif";
const MONO = "'JetBrains Mono', Menlo, Consolas, monospace";
const DEMO = "lyric-studio/screen-demo.mp4";
const REPO_URL = "github.com/adityaputrabramasta/vscode-lyric-studio";
const REPO_URL_1 = "github.com/adityaputrabramasta/";
const REPO_URL_2 = "vscode-lyric-studio";

// Napas 0..1 (0,5 di tengah), periode `period` frame.
const breathe = (frame: number, period: number, phase = 0): number =>
  0.5 + 0.5 * Math.sin((2 * Math.PI * (frame + phase)) / period);

// Melayang pelan plus/minus `amp` px, periode 105 frame (3,5 dtk).
const floatY = (frame: number, phase = 0, amp = 4, period = 105): number =>
  amp * Math.sin((2 * Math.PI * (frame + phase)) / period);

// Pop dengan spring (kata): scale 0.6 ke 1 dengan overshoot kecil.
const popStyle = (frame: number, startF: number): React.CSSProperties => {
  const raw = spring({
    frame: frame - startF,
    fps: FPS,
    config: { damping: 12, stiffness: 200, mass: 0.55 },
  });
  const s = Math.min(1.08, Math.max(0, raw));
  return {
    opacity: interpolate(raw, [0, 0.6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    transform: `scale(${(0.6 + 0.4 * s).toFixed(4)})`,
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

// Entrance hidup: naik 16 px + fade + overshoot spring, lalu melayang
// pelan plus/minus 4 px. Semua gerak digabung dalam SATU transform.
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

// Chip "DI BALIK LAYAR" saja, tanpa nomor EP. Tampil mulai S2.
const Kicker: React.FC<{ frame: number }> = ({ frame }) => (
  <div
    style={{
      position: "absolute",
      left: 70,
      top: 92,
      fontFamily: SANS,
      fontSize: 28,
      fontWeight: 800,
      letterSpacing: 5,
      color: PAPER,
      ...enterStyle(frame, 0, 10),
    }}
  >
    DI BALIK LAYAR
  </div>
);

// Satu kata karaoke: pop saat waktunya tiba, lalu diam. Kata yang sedang
// dibaca berwarna oranye, lalu kembali ke warna dasar.
const Word: React.FC<{ word: KaraokeWord; frame: number }> = ({
  word,
  frame,
}) => {
  const startF = Math.round(word.start * FPS);
  const endF = Math.round(word.end * FPS);
  const text = word.t.trim();
  const active = frame >= startF && frame < endF;
  return (
    <span
      style={{
        fontFamily: DISPLAY,
        fontSize: 76,
        lineHeight: 1.12,
        color: active ? ORANGE : WHITE,
        display: "inline-block",
        ...popStyle(frame, startF),
      }}
    >
      {text}
    </span>
  );
};

// Zona caption: SELALU top 980, rata atas. Visual semua di atas
// (y 200-950), jadi caption tidak pernah menabrak apa pun.
const Cap: React.FC<{
  sentence: number;
  frame: number;
  slice?: [number, number];
}> = ({ sentence, frame, slice }) => {
  const all = CAPTIONS[sentence];
  const words = slice ? all.slice(slice[0], slice[1]) : all;
  return (
    <div
      style={{
        position: "absolute",
        top: 980,
        left: 64,
        right: 64,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "baseline",
        justifyContent: "center",
        columnGap: 26,
        rowGap: 16,
      }}
    >
      {words.map((w, i) => (
        <Word key={i} word={w} frame={frame} />
      ))}
    </div>
  );
};

// Pil teks biasa (bukan pil bernomor, bukan pil akhir): outline, satu
// baris, pop saat muncul.
const Pill: React.FC<{
  frame: number;
  local: number;
  delay: number;
  children: React.ReactNode;
  red?: boolean;
  filled?: boolean;
  mint?: boolean;
  size?: number;
  mono?: boolean;
  style?: React.CSSProperties;
}> = ({ frame, local, delay, children, red, filled, mint, size = 36, mono, style }) => (
  <div
    style={{
      border: `2px solid ${red ? RED : mint ? MINT : WHITE}`,
      background: filled ? (red ? RED : MINT) : "transparent",
      borderRadius: 999,
      padding: "16px 30px",
      fontFamily: mono ? MONO : DISPLAY,
      fontSize: size,
      letterSpacing: mono ? 0 : 1,
      color: filled ? BLACK : red ? RED : mint ? MINT : WHITE,
      whiteSpace: "nowrap",
      ...enterPopStyle(local, delay, frame, 0, 12),
      ...style,
    }}
  >
    {children}
  </div>
);

// Jendela mockup UI kombinasi: jendela gelap dengan tiga titik + judul
// mono + slot kanan, isi gelap.
const MockWindow: React.FC<{
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ title, right, children, style }) => (
  <div
    style={{
      backgroundColor: PANEL,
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

// Lencana kecil (Public / MIT / star) di mockup browser.
const Badge: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = GREY,
}) => (
  <span
    style={{
      border: `2px solid ${color}`,
      borderRadius: 999,
      padding: "8px 18px",
      fontFamily: SANS,
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: 1,
      color,
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </span>
);

// Kartu link repo: URL mono dua baris (34 px, terbaca penuh: baris 1
// 31 karakter, baris 2 19 karakter) di dalam kartu krem berdenyut.
const LinkCard: React.FC<{
  frame: number;
  local: number;
  delay: number;
  top: number;
  size?: number;
}> = ({ frame, local, delay, top, size = 34 }) => {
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
          fontSize: size,
          fontWeight: 700,
          color: BLACK,
          lineHeight: 1.35,
        }}
      >
        {REPO_URL_1}
        <br />
        {REPO_URL_2}
      </div>
    </div>
  );
};

// Baris kode dengan efek typing: karakter muncul satu per satu selama
// `dur` frame, lalu kursor berkedip.
const TypeCode: React.FC<{
  local: number;
  delay: number;
  code: string;
  frame: number;
  dur?: number;
  size?: number;
}> = ({ local, delay, code, frame, dur = 45, size = 30 }) => {
  const shown = Math.floor(
    interpolate(local - delay, [0, dur], [0, code.length], {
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
          height: size + 4,
          backgroundColor: cursor ? RED : "transparent",
          verticalAlign: "middle",
          marginLeft: 4,
        }}
      />
    </div>
  );
};

// S1 (f0-119, hold sampai S2): demo full-bleed, volume 0, TANPA overlay.
const SlideHook: React.FC<{ frame: number }> = () => (
  <AbsoluteFill style={{ backgroundColor: BLACK }}>
    <Sequence from={0} durationInFrames={120} name="demo-hook">
      <Video
        src={staticFile(DEMO)}
        volume={0}
        style={{ width: 1080, height: 1920, objectFit: "cover" }}
      />
    </Sequence>
  </AbsoluteFill>
);

// S2 (f120-269): mockup browser GitHub + typing git clone + caption L2.
const SlideRepo: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 120;
  const cloneCmd = `git clone https://github.com/adityaputrabramasta/vscode-lyric-studio.git`;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <Kicker frame={frame} />
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 200,
          ...enterPopStyle(local, 0, frame, 0, 14),
        }}
      >
        <MockWindow title={REPO_URL}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span
              style={{
                width: 72,
                height: 72,
                borderRadius: 36,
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
              A
            </span>
            <span
              style={{
                fontFamily: MONO,
                fontSize: 32,
                fontWeight: 700,
                color: WHITE,
                lineHeight: 1.3,
                wordBreak: "break-all",
              }}
            >
              adityaputrabramasta /<br />
              vscode-lyric-studio
            </span>
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              marginTop: 22,
              ...enterStyle(local, 20, 10),
            }}
          >
            <Badge>Public</Badge>
            <Badge color={MINT}>MIT</Badge>
            <Badge color={YELLOW}>37 star</Badge>
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: SANS,
              fontSize: 28,
              fontWeight: 600,
              lineHeight: 1.4,
              color: CREAM,
              ...enterStyle(local, 30, 10),
            }}
          >
            3D Curved OLED VS Code kinetic coding typography engine,
            1080x1920 @ 120fps
          </div>
          <div
            style={{
              marginTop: 22,
              backgroundColor: BLACK,
              border: `2px solid ${BORDER}`,
              borderRadius: 12,
              padding: "18px 20px",
            }}
          >
            <TypeCode
              local={local}
              delay={40}
              code={cloneCmd}
              frame={frame}
              dur={80}
              size={26}
            />
          </div>
        </MockWindow>
      </div>
      <Cap sentence={1} frame={frame} />
    </AbsoluteFill>
  );
};

// S3 (f270-344): nama besar + LinkCard + caption L3.
const SlideName: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 270;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <Kicker frame={frame} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 260,
          textAlign: "center",
          fontFamily: DISPLAY,
          fontSize: 150,
          lineHeight: 1.05,
          letterSpacing: 2,
          color: WHITE,
          ...popStyle(frame, 270),
        }}
      >
        VS CODE
        <br />
        LYRIC STUDIO
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 600,
          textAlign: "center",
          fontFamily: SANS,
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: 2,
          color: GREY,
          ...enterStyle(local, 15, 10),
        }}
      >
        REPO-NYA ADA DI SINI
      </div>
      <LinkCard frame={frame} local={local} delay={25} top={660} size={34} />
      <Cap sentence={2} frame={frame} />
    </AbsoluteFill>
  );
};

// S4A (f345-449): ghost text + pil [Tab] + caret mengetik + caption L4 [0,10].
const SlideGhost: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 345;
  const line1 = "async function menungsoOraToto() {";
  const shown = Math.floor(
    interpolate(local - 5, [0, 40], [0, line1.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }),
  );
  const ghostOn = local >= 50;
  const caretOn = breathe(frame, 30) > 0.5;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <Kicker frame={frame} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 200,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={5} size={40} filled>
          GHOST TEXT
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 300,
          ...enterPopStyle(local, 10, frame, 0, 14),
        }}
      >
        <MockWindow title="menungso-ora-toto.ts">
          <div
            style={{
              fontFamily: MONO,
              fontSize: 34,
              fontWeight: 500,
              lineHeight: 1.6,
              color: WHITE,
              wordBreak: "break-all",
            }}
          >
            <span style={{ color: BLUE }}>async </span>
            <span style={{ color: BLUE }}>function </span>
            <span style={{ color: YELLOW }}>
              {line1.slice(15, 15 + Math.max(0, shown - 15))}
            </span>
            <span
              style={{
                display: "inline-block",
                width: 16,
                height: 38,
                backgroundColor: caretOn ? ORANGE : "transparent",
                verticalAlign: "middle",
                marginLeft: 4,
              }}
            />
          </div>
          <div
            style={{
              marginTop: 18,
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontFamily: MONO,
              fontSize: 34,
              fontWeight: 500,
              lineHeight: 1.6,
              opacity: ghostOn ? 1 : 0,
            }}
          >
            <span style={{ color: GREY, fontStyle: "italic" }}>
              jare.mehNgancani()
            </span>
            <span
              style={{
                border: `2px solid ${MINT}`,
                borderRadius: 8,
                padding: "4px 14px",
                fontFamily: MONO,
                fontSize: 28,
                fontWeight: 700,
                color: MINT,
              }}
            >
              [Tab]
            </span>
            <span
              style={{
                display: "inline-block",
                width: 16,
                height: 38,
                backgroundColor: caretOn ? ORANGE : "transparent",
                verticalAlign: "middle",
              }}
            />
          </div>
          <div
            style={{
              marginTop: 26,
              borderTop: `2px solid ${BORDER}`,
              paddingTop: 16,
              fontFamily: MONO,
              fontSize: 26,
              fontWeight: 500,
              color: GREY,
            }}
          >
            TypeScript | 120fps | 0 errors
          </div>
        </MockWindow>
      </div>
      <Cap sentence={3} frame={frame} slice={[0, 10]} />
    </AbsoluteFill>
  );
};

// S4B (f450-524): IntelliSense 3D + Live Replace + Error Lens + caption L4 [10,16].
const SlideIntelli: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 450;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <Kicker frame={frame} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 200,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Pill frame={frame} local={local} delay={5} size={40} filled>
          INTELLISENSE 3D
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 300,
          ...enterPopStyle(local, 10, frame, 0, 14),
        }}
      >
        <MockWindow title="menungso-ora-toto.ts">
          <div
            style={{
              fontFamily: MONO,
              fontSize: 32,
              fontWeight: 500,
              lineHeight: 1.7,
              color: WHITE,
            }}
          >
            <div>
              <span style={{ color: PURPLE }}>ngerteni</span>
              <span>: </span>
              <span style={{ color: YELLOW }}>&quot;ora ati&quot;</span>
            </div>
            <div>
              <span style={{ color: YELLOW }}>mbok.sepeleke</span>
              <span style={{ color: GREY }}> (mengetik...)</span>
            </div>
            <div>
              <span style={{ color: GREY }}>sare.kowe(</span>
              <span
                style={{
                  color: RED,
                  textDecoration: "underline wavy",
                  textUnderlineOffset: 6,
                }}
              >
                randue
              </span>
              <span style={{ color: GREY }}>.ati);</span>
              <span
                style={{
                  marginLeft: 14,
                  border: `2px solid ${RED}`,
                  borderRadius: 999,
                  padding: "2px 14px",
                  fontFamily: SANS,
                  fontSize: 24,
                  fontWeight: 700,
                  color: RED,
                }}
              >
                randue
              </span>
            </div>
          </div>
          <div
            style={{
              marginTop: 20,
              backgroundColor: "#10231B",
              border: `2px solid ${MINT}`,
              borderRadius: 12,
              padding: "16px 20px",
              ...enterStyle(local, 30, 10),
            }}
          >
            <div
              style={{
                fontFamily: SANS,
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: 2,
                color: MINT,
              }}
            >
              LIVE REPLACE
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: MONO,
                fontSize: 28,
                fontWeight: 500,
                color: WHITE,
              }}
            >
              ngerteni: &quot;ora ati&quot;
            </div>
          </div>
        </MockWindow>
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          width: 460,
          top: 760,
          backgroundColor: PANEL,
          border: `2px solid ${BORDER}`,
          borderRadius: 12,
          padding: "14px 18px",
          boxSizing: "border-box",
          ...enterPopStyle(local, 40, frame, 0, 12),
        }}
      >
        {["mbok.sepeleke", "aku.ningkene", "TauNggatheke"].map((item, i) => (
          <div
            key={item}
            style={{
              fontFamily: MONO,
              fontSize: 28,
              fontWeight: i === 0 ? 700 : 500,
              lineHeight: 1.5,
              color: i === 0 ? BLACK : WHITE,
              backgroundColor: i === 0 ? MINT : "transparent",
              borderRadius: 8,
              padding: "4px 12px",
            }}
          >
            {item}
          </div>
        ))}
      </div>
      <Cap sentence={3} frame={frame} slice={[10, 16]} />
    </AbsoluteFill>
  );
};

// S4C (f525-614): diagram pipeline + 2 pil + caption L4 [16,23].
const SlidePipeline: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 525;
  const nodes = [
    "Audio",
    "LRCLIB",
    "Whisper",
    "choreography.js",
    "120fps master",
    "TikTok 60fps",
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <Kicker frame={frame} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 200,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
        }}
      >
        {nodes.map((node, i) => (
          <React.Fragment key={node}>
            <div
              style={{
                width: 560,
                textAlign: "center",
                backgroundColor: PANEL,
                border: `2px solid ${i === nodes.length - 1 ? MINT : BORDER}`,
                borderRadius: 12,
                padding: "12px 20px",
                fontFamily: MONO,
                fontSize: 30,
                fontWeight: 700,
                color: i === nodes.length - 1 ? MINT : WHITE,
                boxSizing: "border-box",
                ...enterPopStyle(local, i * 10, frame, 0, 10),
              }}
            >
              {node}
            </div>
            {i < nodes.length - 1 && (
              <div
                style={{
                  fontFamily: SANS,
                  fontSize: 26,
                  fontWeight: 800,
                  lineHeight: 1,
                  color: GREY,
                  padding: "2px 0",
                  opacity: enter(local, i * 10 + 6),
                }}
              >
                ↓
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 800,
          display: "flex",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <Pill frame={frame} local={local} delay={55} size={30} mono>
          1080x1920 @120fps
        </Pill>
        <Pill frame={frame} local={local} delay={65} size={30} mono mint>
          TikTok HD 60fps
        </Pill>
      </div>
      <Cap sentence={3} frame={frame} slice={[16, 23]} />
    </AbsoluteFill>
  );
};

// S5 (f615-675): teks besar di latar hitam + caption L5.
const SlideResult: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 615;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <Kicker frame={frame} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 380,
          textAlign: "center",
          fontFamily: DISPLAY,
          fontSize: 110,
          lineHeight: 1.08,
          letterSpacing: 2,
          color: WHITE,
          ...popStyle(frame, 615),
        }}
      >
        NAH, SEPERTI INI
        <br />
        <span style={{ color: ORANGE }}>HASILNYA!</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 680,
          display: "flex",
          justifyContent: "center",
          ...enterStyle(local, 20, 10),
        }}
      >
        <span
          style={{
            display: "block",
            width: 340,
            height: 10,
            backgroundColor: ORANGE,
            borderRadius: 5,
          }}
        />
      </div>
      <Cap sentence={4} frame={frame} />
    </AbsoluteFill>
  );
};

// S6 (f676-1620): demo PENUH dari awal, TANPA overlay apa pun.
const SlideDemoFull: React.FC<{ frame: number }> = () => (
  <AbsoluteFill style={{ backgroundColor: BLACK }}>
    <Sequence from={676} durationInFrames={945} name="demo-full">
      <Video
        src={staticFile(DEMO)}
        style={{ width: 1080, height: 1920, objectFit: "cover" }}
      />
    </Sequence>
  </AbsoluteFill>
);

// S7 (f1621-1692): kartu link besar + follow newdev, latar hitam.
const SlideClose: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1621;
  return (
    <AbsoluteFill style={{ backgroundColor: BLACK }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 480,
          textAlign: "center",
          fontFamily: SANS,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 4,
          color: GREY,
          ...enterStyle(local, 0, 10),
        }}
      >
        REPO-NYA DI SINI
      </div>
      <LinkCard frame={frame} local={local} delay={8} top={560} size={40} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 900,
          textAlign: "center",
          fontFamily: SANS,
          fontSize: 44,
          fontWeight: 700,
          letterSpacing: 1,
          color: WHITE,
          ...enterStyle(local, 20, 10),
        }}
      >
        follow newdev
      </div>
    </AbsoluteFill>
  );
};

export const VideoLyricStudio: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 120) return <SlideHook frame={frame} />;
  if (frame < 270) return <SlideRepo frame={frame} />;
  if (frame < 345) return <SlideName frame={frame} />;
  if (frame < 450) return <SlideGhost frame={frame} />;
  if (frame < 525) return <SlideIntelli frame={frame} />;
  if (frame < 615) return <SlidePipeline frame={frame} />;
  if (frame < 676) return <SlideResult frame={frame} />;
  if (frame < 1621) return <SlideDemoFull frame={frame} />;
  return <SlideClose frame={frame} />;
};
