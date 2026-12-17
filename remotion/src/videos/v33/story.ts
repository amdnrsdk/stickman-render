// story.ts — SHOT PLAN Video33 PENUMPANG TERAKHIR (video test, 60 detik).
// 15 shot, 1800 frame, 30 fps, 9:16, 1080x1920.
// Gaya Lorong Sebelas: kamera 90%+ statis, hard cut di pergantian frasa,
// shot 3-4 detik, close-up hanya saat emosi memuncak, detail shot benda
// sebagai tanda baca sebelum twist, akhir loop balik ke framing S1.
// Naskah VO: SCRIPT.md (L1-L10 narasi, L11 teks saja di S15).
// Batas shot MENGIKUTI ONSET VO terukur WhisperX (audio/TIMING-33.md),
// VO lokal Casper speed 97. Bukan grid 120 frame lagi.
// NADA: horor tenang-tegang, VO Casper pelan. Gerak: PREMIUM lambat
// (cubic-bezier(0.4,0,0.2,1), 350-600 ms, overshoot 0%).
// KAMERA (aturan kamera bill 28 Nov, desain.md): LOCKED-OFF statis;
// framing berubah lewat hard cut; hanya 2 push-in (cepat di hook S1,
// lambat ke wajah penumpang S5); satu paralaks jalan malam S6;
// tidak ada pan/tilt/tracking/shake.
// MULUT (aturan tetap): narasi saja, TIDAK ADA dialog. Mulut = bentuk
// tetap sesuai ekspresi, tidak bergerak mengikuti narasi. Tidak ada
// prop speak di video ini.
// Palet komplementer KONSISTEN: teal/biru malam dingin lawan kuning
// hangat lampu jalan. Aksen merah: lampu rem + angka 7.
// Motif berulang: SPION MOTOR (S7) + UANG 1987 (S11, S13).
// Teks layar Bahasa Indonesia (video Indonesia).

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  location: "Gang" | "Rumah" | "Jalan";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 73, location: "Gang", shot: "Hook: Joko di atas motor di ujung gang gelap, lampu jalan berkedip, bulan + kabut; kata besar MALAM", camera: "Locked-off + fast push-in hook (1 -> 1.14)", keyAction: "Jam setengah dua belas malam, Joko masih mangkal di ujung gang; label '23:30, Ujung Gang'" },
  { scene: 2, line: 1, startFrame: 74, endFrame: 149, location: "Gang", shot: "Joko menunggu di motor, idle: napas, kedip, goyang kecil, tangan di stang; kata besar MANGKAL", camera: "Locked-off", keyAction: "Joko masih mangkal di ujung gang; label '23:30, Ujung Gang'" },
  { scene: 3, line: 2, startFrame: 150, endFrame: 254, location: "Gang", shot: "Perempuan berdiri di bawah lampu berkedip, rambut panjang, gaun putih kotor; kata besar MELAMBAI", camera: "Locked-off", keyAction: "Perempuan berdiri di bawah lampu yang berkedip; label '23:32, Ujung Gang'" },
  { scene: 4, line: 2, startFrame: 255, endFrame: 307, location: "Gang", shot: "Detail: tangan perempuan melambai pelan, jari panjang pucat; kata besar PELAN", camera: "Locked-off", keyAction: "Perempuan melambai pelan; label '23:32, Ujung Gang'" },
  { scene: 5, line: 3, startFrame: 308, endFrame: 463, location: "Gang", shot: "Close-up wajah perempuan pucat, mata gelap, ekspresi kosong; kata besar GANG MELATI", camera: "Locked-off + slow push-in (1 -> 1.08)", keyAction: "Minta diantar ke Gang Melati nomor tujuh; label '23:33, Ujung Gang'" },
  { scene: 6, line: 4, startFrame: 464, endFrame: 626, location: "Jalan", shot: "Joko mengangguk lalu jalan, paralaks jalan malam: latar bergeser, motor profil; kata besar SEPI", camera: "Locked-off + paralaks latar", keyAction: "Joko mengangguk, jalanan sepi; label '23:35, Jalan Gang'" },
  { scene: 7, line: 5, startFrame: 627, endFrame: 792, location: "Jalan", shot: "Close-up spion: kaca memantulkan jok belakang KOSONG; kata besar SPION", camera: "Locked-off", keyAction: "Spion menunjukkan jok belakang kosong; label '23:37, Jalan Gang'" },
  { scene: 8, line: 6, startFrame: 793, endFrame: 925, location: "Jalan", shot: "Close-up profil Joko, tangan pucat dingin menempel di bahunya; kata besar DINGIN", camera: "Locked-off", keyAction: "Tangan ringan dan dingin di bahu Joko; label '23:38, Jalan Gang'" },
  { scene: 9, line: 7, startFrame: 926, endFrame: 1027, location: "Rumah", shot: "Rumah gelap di ujung gang, pagar berdebu, jendela hitam, bulan; kata besar RUMAH KOSONG", camera: "Locked-off", keyAction: "Rumah gelap dan berdebu di alamat itu; label '23:45, Gang Melati No. 7'" },
  { scene: 10, line: 7, startFrame: 1028, endFrame: 1087, location: "Rumah", shot: "Detail: angka 7 di pagar, sarang laba-laba, debu tebal; kata besar TAK BERPENGHUNI", camera: "Locked-off", keyAction: "Rumah sudah lama tak berpenghuni; label '23:45, Gang Melati No. 7'" },
  { scene: 11, line: 8, startFrame: 1088, endFrame: 1241, location: "Rumah", shot: "Detail: tangan Joko menerima uang seratus rupiah tahun 1987; kata besar 1987", camera: "Locked-off", keyAction: "Perempuan membayar dengan uang 1987; label '23:46, Gang Melati No. 7'" },
  { scene: 12, line: 9, startFrame: 1242, endFrame: 1419, location: "Rumah", shot: "Joko menoleh ke jok belakang: kosong, kaget, motor diam; kata besar HILANG", camera: "Locked-off", keyAction: "Joko menoleh, perempuan sudah tidak ada; label '23:46, Gang Melati No. 7'" },
  { scene: 13, line: 9, startFrame: 1420, endFrame: 1491, location: "Rumah", shot: "Close-up tangan Joko memegang uang 1987, wajahnya shock; kata besar HANYA UANG", camera: "Locked-off", keyAction: "Hanya uang itu di tangannya; label '23:47, Gang Melati No. 7'" },
  { scene: 14, line: 10, startFrame: 1492, endFrame: 1679, location: "Gang", shot: "Ujung gang malam berikutnya, perempuan melambai lagi dari jauh; kata besar LAGI", camera: "Locked-off", keyAction: "Malam berikutnya perempuan yang sama melambai lagi; label '23:30, Ujung Gang'" },
  { scene: 15, line: 11, startFrame: 1680, endFrame: 1799, location: "Gang", shot: "LOOP: framing sama seperti S1, Joko mangkal lagi, lampu berkedip; L11 hanya teks di layar, tanpa VO", camera: "Locked-off", keyAction: "Kalimat pembuka kembali, loop; label '23:30, Ujung Gang'" },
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
  { scene: 1, text: "23:30, Ujung Gang" },
  { scene: 2, text: "23:30, Ujung Gang" },
  { scene: 3, text: "23:32, Ujung Gang" },
  { scene: 4, text: "23:32, Ujung Gang" },
  { scene: 5, text: "23:33, Ujung Gang" },
  { scene: 6, text: "23:35, Jalan Gang" },
  { scene: 7, text: "23:37, Jalan Gang" },
  { scene: 8, text: "23:38, Jalan Gang" },
  { scene: 9, text: "23:45, Gang Melati No. 7" },
  { scene: 10, text: "23:45, Gang Melati No. 7" },
  { scene: 11, text: "23:46, Gang Melati No. 7" },
  { scene: 12, text: "23:46, Gang Melati No. 7" },
  { scene: 13, text: "23:47, Gang Melati No. 7" },
  { scene: 14, text: "23:30, Ujung Gang" },
  { scene: 15, text: "23:30, Ujung Gang" },
];
