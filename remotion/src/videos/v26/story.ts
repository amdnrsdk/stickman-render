// story.ts — SHOT PLAN Video26 Anglo-Zanzibar War (History Rush #17).
// 9 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7 peta,
// S8 L8, S9 L9+L10 foto), 3 beat, 2 lokasi (pelabuhan + istana Zanzibar
// Town + peta Zanzibar).
// Timing adegan = onset TERUKUR WhisperX Tahap 9 (29 Nov 2026 — L1 0.30-4.91,
// L2 6.11-12.38, L3 13.18-18.28, L4 19.48-24.46, L5 25.66-28.98,
// L6 29.78-35.00, L7 36.20-42.07, L8 43.27-48.59, L9 49.79-53.10,
// L10 53.90-59.14; alignment per baris, mix md5
// db1b099d191c1f62d6f393c2aa463d31).
// MAP_A/MAP_B = 1150-1260 (di dalam S7, L7: peta pulau Zanzibar + pantai
// Afrika Timur).
// PHOTO_A = 1700 (di dalam S9, L10: reruntuhan istana Sultan setelah
// bombardir, foto Coutinho Brothers 1896-1897, Rijksmuseum RP-F-F00999-DI,
// CC0 / domain publik).
// Naskah VO TIDAK BOLEH diubah (SCRIPT.md, 164 kata, 10 baris).
// Fakta terverifikasi di RESEARCH.md: Perang Anglo-Zanzibar 27 Agu 1896,
// perang tersingkat dalam sejarah (~38 menit, Britannica "no longer than
// 40 minutes", History Today "around 38 minutes"); Hamad wafat 25 Agu
// 1896; Khalid bin Barghash merebut istana; Inggris memilih Hamud bin
// Mohammed; ultimatum tenggat 09:00 27 Agu (dikeluarkan ~08:00, satu
// jam); Khalid menolak, tidak mau menurunkan bendera, tidak percaya
// Inggris akan menembak; 09:00 Racoon, Thrush, Sparrow membuka api;
// 09:02 penyangga kayu istana runtuh, sebagian besar artileri hancur;
// Glasgow (satu-satunya kapal Khalid) tenggelam, awak diselamatkan,
// tiangnya terlihat di atas air 18 tahun; tembakan berhenti 09:40,
// bendera diturunkan; ~500 pihak Khalid tewas/luka, 1 pelaut Inggris
// luka berat (pulih); Khalid lari ke konsulat Jerman, lalu ditangkap
// dan dibuang ke St Helena; Hamud naik takhta sore harinya, memerintah
// sampai 1902. TIDAK dipakai: spekulasi pembunuhan Hamad, kekerabatan
// Khalid-Hamad (sumber konflik), durasi 40/43 menit, nama kapal/perwira
// di naskah, kutipan verbatim apa pun.
// NADA: kagum dan ringan (perang absurd), tapi korban 500 dinyatakan
// datar dan hormat, bukan lelucon.
// Kepribadian gerak ENERGETIC + momen PREMIUM di L7 (Tahap 7):
// ease-out untuk entrance, ease-in untuk exit, ambient sine.
// KAMERA (aturan kamera bill 28 Nov, desain.md): LOCKED-OFF statis;
// framing berubah lewat hard cut; hanya 2 push-in per video (cepat di
// hook S1, lambat ke meriam S5); tidak ada pan/tilt/tracking.
// MULUT: tidak ada dialog; mulut bentuk tetap sesuai ekspresi, tidak
// pernah bergerak mengikuti narasi. TIDAK ADA prop speaking.

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  beat: 1 | 2 | 3;
  location: "Harbour" | "Palace" | "Map";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 182, beat: 1, location: "Harbour", shot: "Fajar di pelabuhan: lima kapal perang di laut turquoise, menara jam besar 09:00, istana putih di tepi dermaga; kata besar 38 MINUTES", camera: "Locked-off + fast push-in hook (1 -> 1.18)", keyAction: "Hook: perang dimulai dan berakhir dalam tiga puluh delapan menit; label 'August 27, 1896, Zanzibar'" },
  { scene: 2, line: 2, startFrame: 183, endFrame: 394, beat: 1, location: "Palace", shot: "Khalid dinobatkan di balkon istana: mahkota emas, bendera merah naik, penjaga bersenjatakan tombak; kata besar CROWNED", camera: "Locked-off", keyAction: "Dua hari sebelumnya, Sultan Zanzibar wafat. Khalid bin Barghash merebut istana dan menobatkan dirinya sultan; label 'August 25, 1896, Zanzibar'" },
  { scene: 3, line: 3, startFrame: 395, endFrame: 583, beat: 1, location: "Harbour", shot: "Perwira Inggris di dek kapal + dokumen ultimatum: jam kecil 09:00, kapal perang di belakang; kata besar ONE HOUR", camera: "Locked-off", keyAction: "Inggris sudah memilih orang lain. Mereka memberi Khalid satu jam untuk meninggalkan istana; label 'August 27, 1896'" },
  { scene: 4, line: 4, startFrame: 584, endFrame: 769, beat: 2, location: "Palace", shot: "Khalid menantang di balkon: bendera merah berkibar, meriam 12-pounder + Maxim di depan istana; kata besar REFUSED", camera: "Locked-off", keyAction: "Khalid menolak. Dia tidak mau menurunkan benderanya, dan tidak percaya Inggris akan menembak; label 'August 27, 1896, 8:00 AM'" },
  { scene: 5, line: 5, startFrame: 770, endFrame: 892, beat: 2, location: "Harbour", shot: "Bombardir: meriam kapal menembak ke istana, kilat moncong + asap, bendera merah masih berkibar; kata besar FIRE", camera: "Locked-off + slow push-in ke meriam (1 -> 1.08)", keyAction: "Pukul sembilan pagi, lima kapal perang Inggris membuka api ke istana; label 'August 27, 1896, 9:00 AM'" },
  { scene: 6, line: 6, startFrame: 893, endFrame: 1085, beat: 2, location: "Palace", shot: "Istana runtuh: dinding roboh + asap, meriam hancur, tiang Glasgow miring ke air; kata besar TWO MINUTES", camera: "Locked-off", keyAction: "Dalam dua menit, istana runtuh. Meriamnya hilang, dan satu-satunya kapalnya tenggelam; label 'August 27, 1896, 9:02 AM'" },
  { scene: 7, line: 7, startFrame: 1086, endFrame: 1297, beat: 3, location: "Map", shot: "PETA pulau Zanzibar + pantai Afrika Timur f1150-1260: Zanzibar Town ditandai, penghitung 500 lawan 1; kata besar 500 TO 1", camera: "Locked-off", keyAction: "Pukul sembilan empat puluh, semuanya selesai. Lima ratus orang Khalid tewas atau luka. Satu pelaut Inggris terluka; label 'August 27, 1896, 9:40 AM'" },
  { scene: 8, line: 8, startFrame: 1298, endFrame: 1493, beat: 3, location: "Palace", shot: "Konsulat Jerman + Hamud di takhta: bendera merah turun, mahkota turun ke kepala Hamud; kata besar NEW SULTAN", camera: "Locked-off", keyAction: "Khalid melarikan diri ke konsulat Jerman. Sore harinya, Hamud duduk di takhta, sultan pilihan Inggris; label 'August 27, 1896, afternoon'" },
  { scene: 9, line: 9, startFrame: 1494, endFrame: 1800, beat: 3, location: "Harbour", shot: "Matahari terbenam di pelabuhan: tiang Glasgow di atas air, jam kembali ke 09:00; foto asli f1700-1800 (reruntuhan istana, Coutinho Brothers 1896, CC0); kata besar 38 MINUTES lalu SHORTEST WAR", camera: "Locked-off", keyAction: "Twist penutup loop kembali ke hook: tiga puluh delapan menit. Hanya itu waktu yang dibutuhkan sebuah kekaisaran untuk memilih raja. Perang tersingkat dalam sejarah tidak dimenangkan oleh tentara. Dimenangkan oleh jam dan lima kapal perang; label '1896, Zanzibar'" },
];

/** Adegan aktif pada frame f (di luar rentang VO: tahan adegan terakhir). */
export const shotAt = (f: number): Shot => {
  const s = SHOTS.find((x) => f >= x.startFrame && f <= x.endFrame);
  if (s) return s;
  if (f < SHOTS[0].startFrame) return SHOTS[0];
  return SHOTS[SHOTS.length - 1];
};

/** Label tahun + tempat per beat (wajib sejak video 5). */
export const BEAT_LABELS: { scene: number; text: string }[] = [
  { scene: 1, text: "August 27, 1896, Zanzibar" },
  { scene: 2, text: "August 25, 1896, Zanzibar" },
  { scene: 3, text: "August 27, 1896" },
  { scene: 4, text: "August 27, 1896, 8:00 AM" },
  { scene: 5, text: "August 27, 1896, 9:00 AM" },
  { scene: 6, text: "August 27, 1896, 9:02 AM" },
  { scene: 7, text: "August 27, 1896, 9:40 AM" },
  { scene: 8, text: "August 27, 1896, afternoon" },
  { scene: 9, text: "1896, Zanzibar" },
];

/** Jendela peta pulau Zanzibar + pantai Afrika Timur (di dalam adegan 7, L7). */
export const MAP_A = 1150;
export const MAP_B = 1260;

/** Frame foto asli mulai tampil (di dalam L10). */
export const PHOTO_A = 1700;
