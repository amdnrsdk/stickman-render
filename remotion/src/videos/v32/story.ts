// story.ts — SHOT PLAN Video32 YANG IKUT PULANG (video test, 120 detik).
// 15 shot, 3600 frame, 30 fps, 9:16, 1080x1920.
// Batas shot v3 (29 Nov 2026, perintah bill "sekalian perbaiki sinkronnya"):
// mengikuti ONSET VO v3 ElevenLabs (stitch log /tmp/vo3/stitch_log.json,
// toleransi <0,3 dtk), BUKAN grid 8 detik. VO v3 109,92 detik; sisa ~10
// detik jadi ekor S15 hitam + SFX. Line spans TERUKUR WhisperX di
// audio120/TIMING-120-v3.md. S12 hanya 62 frame karena D2 cuma 1,6 detik.
// Naskah VO TIDAK BOLEH diubah (SCRIPT-120.md, 13 baris + D1/D2, 222 kata).
// NADA: horor lambat-tegang. Kepribadian gerak PREMIUM lambat
// (ANIMATION-120.md): cubic-bezier(0.4,0,0.2,1), 350-600 ms, overshoot 0%.
// KAMERA (aturan kamera bill 28 Nov, desain.md): LOCKED-OFF statis;
// framing berubah lewat hard cut; hanya 2 push-in (cepat di hook S1,
// lambat ke wajah hantu S14); tidak ada pan/tilt/tracking.
// MULUT (aturan baru bill 29 Nov 2026): pas NARASI tidak ada mulut yang
// bergerak. Pas DIALOG, HANYA mulut pembicara yang bergerak (buka-tutup
// ~5 Hz selama dialognya): nenek D1 di S3, ibu D2 di S12, hantu L13 di S14.
// Implementasi: prop speak=[start,end] (frame lokal) di BeanHead Video32.tsx.
// Palet komplementer KONSISTEN: biru malam dingin lawan kuning hangat
// lampu teras. Motif berulang: SPION MOTOR + JENDELA.
// Teks layar Bahasa Indonesia (video Indonesia).

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  location: "Sawah" | "RumahNenek" | "Jalan" | "Rumah" | "PosRonda" | "Hitam";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 3600;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 220, location: "Jalan", shot: "Hook: Ardi naik motor merah profil samping di jalan sawah jam 02:13, bulan + kabut; kata besar PULANG", camera: "Locked-off + fast push-in hook (1 -> 1.14)", keyAction: "Jam 02:13, Ardi pulang sendirian melewati jalan sawah sepi; label '02:13, Jalan Sawah, Jawa'" },
  { scene: 2, line: 2, startFrame: 221, endFrame: 440, location: "Sawah", shot: "Ardi menoleh ragu ke sawah, kabut menebal, bisikan 'Ardi...'; kata besar ARDI?", camera: "Locked-off", keyAction: "Suara memanggil nama Ardi pakai suara ibunya; label '02:15, Jalan Sawah, Jawa'" },
  { scene: 3, line: 3, startFrame: 441, endFrame: 720, location: "RumahNenek", shot: "Flashback sepia: nenek memberi peringatan, ruangan terisi (meja kecil + tikar + jendela + lampu minyak + foto); kata besar JANGAN MENOLEH di ATAS", camera: "Locked-off", keyAction: "Pesan nenek: kalau ada yang memanggil dari tengah sawah setelah malam, jangan pernah menoleh; label 'Dulu, di rumah nenek'" },
  { scene: 4, line: 4, startFrame: 721, endFrame: 945, location: "Jalan", shot: "Close-up Ardi profil, telinga terlihat, 5-7 helai rambut hantu TIPIS masuk tepi kanan, uap napas; kata besar DI BELAKANGMU", camera: "Locked-off", keyAction: "Bisikan tepat di belakang telinga Ardi; label '02:17, Jalan Sawah, Jawa'" },
  { scene: 5, line: 5, startFrame: 946, endFrame: 1243, location: "PosRonda", shot: "Pos ronda kayu + lampu gantung berkedip, anjing menggonggong lalu diam menatap sawah, Ardi melambat; kata besar POS RONDA", camera: "Locked-off", keyAction: "Anjing tetangga menggonggong keras lalu diam mendadak; label '02:20, Pos Ronda, Jalan Sawah'" },
  { scene: 6, line: 6, startFrame: 1244, endFrame: 1496, location: "Jalan", shot: "Close-up spion: bayangan perempuan di kaca, lalu Ardi menoleh, jalan kosong; kata besar SPION", camera: "Locked-off", keyAction: "Bayangan hanya ada di spion, tidak ada saat menoleh; label '02:21, Jalan Sawah, Jawa'" },
  { scene: 7, line: 7, startFrame: 1497, endFrame: 1799, location: "Jalan", shot: "Motor batuk lalu mati, Ardi men-starter 3 kali, lampu jalan padam satu-satu; kata besar MOGOK", camera: "Locked-off", keyAction: "Motor mati dan tidak mau menyala, lampu jalan padam berurutan; label '02:23, Jalan Sawah, Jawa'" },
  { scene: 8, line: 8, startFrame: 1800, endFrame: 2184, location: "Jalan", shot: "Close-up HP di tangan Ardi, layar menyala 'Ibu', tidak diangkat; kata besar TIDAK DIANGKAT", camera: "Locked-off", keyAction: "Ardi menelepon ibu dua kali, tidak diangkat; label '02:24, Jalan Sawah, Jawa'" },
  { scene: 9, line: 9, startFrame: 2185, endFrame: 2446, location: "Jalan", shot: "Ardi ngebut, badan condong ke depan, sawah kabur, garis kecepatan; kata besar KABUR", camera: "Locked-off", keyAction: "Ardi menarik gas, jantung berdebar; label '02:26, Jalan Sawah, Jawa'" },
  { scene: 10, line: 10, startFrame: 2447, endFrame: 2730, location: "Rumah", shot: "Rumah kayu Jawa wide, lampu teras berkedip, motor mendekat dari kiri; kata besar RUMAH", camera: "Locked-off", keyAction: "Rumah terlihat, lampu teras berkedip; label '02:31, Rumah Ardi'" },
  { scene: 11, line: 11, startFrame: 2731, endFrame: 2997, location: "Rumah", shot: "Ibu BESAR di pintu, Ardi di kiri menghadap ibu, lampu teras berkedip; kata besar BERKEDIP", camera: "Locked-off", keyAction: "Ibu cerita lampu berkedip + anjing diam sejak sore; label '02:31, Rumah Ardi'" },
  { scene: 12, line: 12, startFrame: 2998, endFrame: 3059, location: "Rumah", shot: "Ibu kiri + Ardi kanan, keduanya besar di tengah frame, ibu bertanya (D2, 62 frame saja); kata besar SENDIRIAN?", camera: "Locked-off", keyAction: "Ibu: 'Kamu pulang sendirian, kan?' (dialog, mulut ibu bergerak); Ardi mengangguk di S13; label '02:32, Rumah Ardi'" },
  { scene: 13, line: 12, startFrame: 3060, endFrame: 3203, location: "Rumah", shot: "Ardi lega tersenyum + mengangguk snap 1x di awal (L12), helm di tangan, ibu memegang bahu, lampu teras tenang; kata besar LEGA", camera: "Locked-off", keyAction: "Ardi mengangguk pelan. Lega rasanya sudah sampai di rumah; label '02:33, Rumah Ardi'" },
  { scene: 14, line: 13, startFrame: 3204, endFrame: 3386, location: "Rumah", shot: "Hantu muncul DI BELAKANG Ardi, tangan panjang mencengkeram bahu di posisi sama dengan tangan ibu S13, Ardi membeku; kata besar MASIH DI SINI. v3: S14 3204-3386, L13 penuh di 3204-3297 (stitch), mulut hantu bergerak local 0-93, lalu hantu menahan 3 detik sebelum hitam", camera: "Locked-off + slow push-in ke wajah hantu (1 -> 1.08)", keyAction: "Hantu: 'Belum, Bu. Aku masih di sini.'; label '02:34, Rumah Ardi'" },
  { scene: 15, line: 13, startFrame: 3387, endFrame: 3599, location: "Hitam", shot: "CUT TO BLACK total (213 frame, 7.1 detik), judul 'YANG IKUT PULANG' putih di hitam", camera: "Locked-off", keyAction: "Judul, bisikan terakhir 'Ardi...' (~110.5 dtk), impact, hening" },
];

/** Adegan aktif pada frame f (di luar rentang: tahan adegan terakhir). */
export const shotAt = (f: number): Shot => {
  const s = SHOTS.find((x) => f >= x.startFrame && f <= x.endFrame);
  if (s) return s;
  if (f < SHOTS[0].startFrame) return SHOTS[0];
  return SHOTS[SHOTS.length - 1];
};

/** Label waktu + tempat per adegan (wajib sejak video 5). */
export const BEAT_LABELS: { scene: number; text: string }[] = [
  { scene: 1, text: "02:13, Jalan Sawah, Jawa" },
  { scene: 2, text: "02:15, Jalan Sawah, Jawa" },
  { scene: 3, text: "Dulu, di rumah nenek" },
  { scene: 4, text: "02:17, Jalan Sawah, Jawa" },
  { scene: 5, text: "02:20, Pos Ronda, Jalan Sawah" },
  { scene: 6, text: "02:21, Jalan Sawah, Jawa" },
  { scene: 7, text: "02:23, Jalan Sawah, Jawa" },
  { scene: 8, text: "02:24, Jalan Sawah, Jawa" },
  { scene: 9, text: "02:26, Jalan Sawah, Jawa" },
  { scene: 10, text: "02:31, Rumah Ardi" },
  { scene: 11, text: "02:31, Rumah Ardi" },
  { scene: 12, text: "02:32, Rumah Ardi" },
  { scene: 13, text: "02:33, Rumah Ardi" },
  { scene: 14, text: "02:34, Rumah Ardi" },
];

/** Frame CUT TO BLACK di S15 (hitam total 3387-3599, v3). */
export const BLACK_AT = 3387;
