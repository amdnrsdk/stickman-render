// story.ts — SHOT PLAN Video25 Battle of Adwa (History Rush #16).
// 9 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7 peta,
// S8 L8, S9 L9+L10 foto), 3 beat, 2 lokasi (dataran tinggi Adwa +
// peta Etiopia/Tanduk Afrika).
// Timing adegan = onset TERUKUR WhisperX Tahap 9 (29 Nov 2026 — L1 0.00-5.86,
// L2 6.14-11.41, L3 11.65-17.88, L4 18.38-25.08, L5 25.38-31.49,
// L6 31.66-37.83, L7 38.16-43.95, L8 44.30-49.39, L9 49.58-54.15,
// L10 54.37-59.85; alignment per baris, mix md5
// abda48dcf6ecd20cc1dd38cc50164f25).
// MAP_A/MAP_B = 1170-1290 (di dalam S7, L7: peta Etiopia + Tanduk Afrika).
// PHOTO_A = 1700 (di dalam S9, L10: sampul Le Petit Journal 28 Agu 1898,
// Menelik II di Adwa, ukiran Fortune Meaulle, domain publik).
// Naskah VO TIDAK BOLEH diubah (SCRIPT.md, 164 kata, 10 baris).
// Fakta terverifikasi di RESEARCH.md: Adwa 1 Maret 1896, Menelik II vs
// Baratieri; Traktat Wuchale 2 Mei 1889 Pasal XVII "could" (Amharik)
// lawan "must" (Italia); Ethiopia 100.000+ (Britannica), Italia 14.500;
// tiga kolom Italia malam 29 Feb tersesat dan tidak pernah bertemu;
// Ethiopia sudah menunggu; selesai menjelang sore; Italia 6.000+ tewas,
// 3.000-4.000 ditawan, sampai 70% tewas/ditawan; Ethiopia 5.000+ tewas,
// 8.000 luka; Traktat Addis Ababa 26 Okt 1896 mengakui kemerdekaan
// mutlak Ethiopia; pertama kalinya pasukan Afrika menghancurkan kekuatan
// Eropa di era kolonial; Taytu memimpin pasukan sendiri (3.000 senapan,
// 600 kuda, 4 meriam) dan merawat tawanan Italia. TIDAK dipakai: jumlah
// rampasan (senapan/meriam); tanggal perayaan Adwa; nama komandan kolom
// Italia di naskah; kutipan apa pun.
// NADA: penuh kagum dan hormat (pertempuran berdarah, seperti Yamaguchi).
// Kepribadian gerak PREMIUM (Tahap 7): ease-out cubic untuk entrance,
// tanpa bounce, khidmat dan terkendali.
// KAMERA (aturan kamera bill 28 Nov, desain.md): LOCKED-OFF statis;
// framing berubah lewat hard cut; hanya 2 push-in per video (cepat di
// hook S1, lambat ke meriam S6); tidak ada pan/tilt/tracking.
// MULUT: tidak ada dialog; mulut bentuk tetap sesuai ekspresi, tidak
// pernah bergerak mengikuti narasi. TIDAK ADA prop speaking.

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  beat: 1 | 2 | 3;
  location: "Highlands" | "Map";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 184, beat: 1, location: "Highlands", shot: "Fajar di dataran tinggi: Menelik berkuda di punggung bukit, kolom Italia di kabut lembah, bendera Ethiopia; kata besar ADWA", camera: "Locked-off + fast push-in hook (1 -> 1.18)", keyAction: "Hook: Eropa percaya Afrika sudah milik mereka. Satu pertempuran membuktikan mereka salah; label '1896, Ethiopia'" },
  { scene: 2, line: 2, startFrame: 185, endFrame: 349, beat: 1, location: "Highlands", shot: "Dokumen traktat: dua panel MUST lawan COULD, stempel Italia, Menelik membaca; kata besar ONE WORD", camera: "Locked-off", keyAction: "Italia mengklaim Ethiopia sebagai koloninya, semua karena satu kata dalam traktat yang salah terjemah; label '1889, Ethiopia'" },
  { scene: 3, line: 3, startFrame: 350, endFrame: 551, beat: 1, location: "Highlands", shot: "Menelik di depan pasukan Ethiopia yang besar: barisan senapan + tombak + bendera, Taytu berkuda di samping; kata besar 100,000", camera: "Locked-off", keyAction: "Menelik menolak. Dia memanggil rakyatnya, dan seratus ribu orang Ethiopia menjawab; label '1895, Ethiopia'" },
  { scene: 4, line: 4, startFrame: 552, endFrame: 761, beat: 2, location: "Highlands", shot: "Pawai malam: tiga kolom Italia dengan lentera di celah gunung yang gelap, meriam gunung dibongkar bagal; kata besar THREE COLUMNS", camera: "Locked-off", keyAction: "Malam 29 Februari, jenderal Italia menggerakkan empat belas ribu orang ke Adwa dalam tiga kolom; label 'February 29, 1896'" },
  { scene: 5, line: 5, startFrame: 762, endFrame: 949, beat: 2, location: "Highlands", shot: "Fajar: tentara Ethiopia sudah menunggu di punggung bukit, senapan terarah ke lembah, Menelik berkuda; kata besar WAITING", camera: "Locked-off", keyAction: "Tapi kolom-kolom itu tersesat dalam gelap dan terpisah. Pagi harinya, Ethiopia sudah menunggu; label 'March 1, 1896, Adwa'" },
  { scene: 6, line: 6, startFrame: 950, endFrame: 1144, beat: 2, location: "Highlands", shot: "Pertempuran: serbuan Ethiopia menuruni bukit, meriam Italia menembak, debu + bendera; kata besar BY AFTERNOON", camera: "Locked-off + slow push-in ke meriam (1 -> 1.08)", keyAction: "Menjelang sore, semuanya selesai. Enam ribu orang Italia tewas, hampir empat ribu ditawan; label 'March 1, 1896, Adwa'" },
  { scene: 7, line: 7, startFrame: 1145, endFrame: 1328, beat: 3, location: "Map", shot: "PETA Etiopia + Tanduk Afrika f1170-1290: Adwa ditandai, penghitung 70% + papan korban; kata besar 70%", camera: "Locked-off", keyAction: "Tujuh puluh persen tentara Italia hilang. Ethiopia kehilangan lima ribu putranya sendiri; label 'March 1, 1896'" },
  { scene: 8, line: 8, startFrame: 1329, endFrame: 1487, beat: 3, location: "Highlands", shot: "Traktat Addis Ababa + bendera Ethiopia berkibar naik, Menelik + Taytu; kata besar FREE", camera: "Locked-off", keyAction: "Bulan Oktober, Italia menandatangani traktat baru, mengakui Ethiopia bebas dan merdeka; label 'October 1896, Addis Ababa'" },
  { scene: 9, line: 9, startFrame: 1488, endFrame: 1800, beat: 3, location: "Highlands", shot: "Matahari terbenam hangat: Menelik berkuda siluet ke matahari; foto asli f1700-1800 (Le Petit Journal 1898, Menelik di Adwa, domain publik); kata besar NEVER FELL lalu ONE BATTLE", camera: "Locked-off", keyAction: "Twist penutup loop kembali ke hook: di seluruh Afrika, bangsa demi bangsa jatuh ke Eropa. Ethiopia tidak pernah jatuh. Satu kata yang salah terjemah memulai perang. Satu pertempuran mengakhiri mimpi sebuah kekaisaran; label '1896, Ethiopia'" },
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
  { scene: 1, text: "1896, Ethiopia" },
  { scene: 2, text: "1889, Ethiopia" },
  { scene: 3, text: "1895, Ethiopia" },
  { scene: 4, text: "February 29, 1896" },
  { scene: 5, text: "March 1, 1896, Adwa" },
  { scene: 6, text: "March 1, 1896, Adwa" },
  { scene: 7, text: "March 1, 1896" },
  { scene: 8, text: "October 1896, Addis Ababa" },
  { scene: 9, text: "1896, Ethiopia" },
];

/** Jendela peta Etiopia + Tanduk Afrika (di dalam adegan 7, L7). */
export const MAP_A = 1170;
export const MAP_B = 1290;

/** Frame foto asli mulai tampil (di dalam L10). */
export const PHOTO_A = 1700;
