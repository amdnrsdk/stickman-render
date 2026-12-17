// story.ts — SHOT PLAN Video35 Cod Wars (History Rush #21).
// 12 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7, S8 L8,
// S9 L9 peta, S10 L9 foto Coventry City + ICGV Albert 1958, S11 L10 laut
// tenang + twist, S12 end card), 3 beat, 2 lokasi (laut Atlantik Utara +
// meja perundingan).
// Timing adegan = onset TERUKUR WhisperX (audio/TIMING.md — v1, 30 Nov 2026:
// L1 0.09-5.22, L2 6.38-12.08, L3 13.02-17.32, L4 18.53-23.03,
// L5 24.07-28.49, L6 29.60-35.64, L7 36.58-40.43, L8 41.59-46.85,
// L9 47.80-53.66, L10 54.62-59.67; mix v1 md5 5272d75eb5f1332dbcd2007031d26a35).
// MAP_A/MAP_B = 1434-1506 (di dalam S9, L9: peta Atlantik Utara —
// Islandia, Inggris, cincin zona 12/50/200 mil yang membesar).
// PHOTO_A = 1507 (S10 = frame foto PD Coventry City + ICGV Albert,
// Westfjords 1958; di dalam L9).
// Naskah VO TIDAK BOLEH diubah (script/SCRIPT.md, 152 kata, 10 baris).
// Fakta terverifikasi di RESEARCH-BRIEF.md: tiga Cod Wars (1958-61,
// 1972-73, 1975-76), BUKAN perang yang dideklarasikan; Islandia 1 Sep 1958
// memperluas ke 12 mil; Inggris menolak, trawler masuk dikawal Royal Navy;
// Islandia tanpa navy: 7 kapal penjaga pantai kecil, masing-masing satu
// meriam (1958); trawl cutter pertama dipakai 5 Sep 1972, 82+ jaring
// dipotong di Perang Cod kedua; 1972 -> 50 mil, 1975 -> 200 mil (berlaku
// 15 Okt 1975); fregat menabrak kapal patroli, kedua pihak rusak; kartu
// truf Islandia: keluar NATO, tutup pangkalan AS Keflavik (celah GIUK);
// Feb 1976 Islandia putus hubungan diplomatik; Juni 1976 Inggris menerima
// zona 200 mil; sejak 1982 EEZ 200 mil jadi standar internasional (UNCLOS).
// Satu korban jiwa terkonfirmasi: insinyur Islandia 1973, memperbaiki
// kapal patroli Aegir setelah tabrakan dengan fregat Apollo — TIDAK
// dipakai di naskah (bukan bagian rantai utama).
// TIDAK dipakai: hitungan EMPAT konfrontasi (termasuk proto-Cod War
// 1952-56); tanggal akhir Perang Ketiga yang diperselisihkan (1 vs 2 Juni
// 1976 — naskah hanya bilang "In June nineteen seventy-six").
// NADA: perang absurd di permukaan, serius di isinya; twist akhir serius.
// Kepribadian gerak ENERGETIC (MOTION.md, Tahap 5, 30 Nov 2026):
// 100-250 ms per gerak, ease-out-expo, overshoot 15-30% di pop.
// KAMERA (aturan kamera bill 28 Nov, desain.md): LOCKED-OFF statis;
// framing berubah lewat hard cut; hanya 2 push-in per video (cepat di
// hook S1, lambat ke ikan cod melompat S11); tidak ada pan/tilt/tracking.
// MULUT: tidak ada dialog; mulut bentuk tetap sesuai ekspresi, tidak
// pernah bergerak mengikuti narasi. TIDAK ADA prop speaking.
// VISUAL (bill 29 Nov 2026): harus tajam, hidup, tidak kaku, tidak jelek.
// Karakter pose dinamis dan ekspresif, latar detail dan berisi, cahaya
// dan bayangan terbaca, bukan gambar datar kosong. Berlaku untuk semua
// render selanjutnya.

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  beat: 1 | 2 | 3;
  location: "Sea" | "Map" | "Photo" | "Table";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 190, beat: 1, location: "Sea", shot: "Hook: laut malam Atlantik Utara, kapal patroli kecil Islandia berhadapan dengan fregat besar Inggris, ikan cod besar di tengah; kata besar COD WARS", camera: "Locked-off + fast push-in hook (1 -> 1.16)", keyAction: "Hook: pulau kecil tanpa tentara mengalahkan Royal Navy tiga kali, soal ikan; label '1958, North Atlantic'" },
  { scene: 2, line: 2, startFrame: 191, endFrame: 390, beat: 1, location: "Sea", shot: "Kapal penjaga pantai Islandia menggambar garis di laut, ikan cod di dalam garis; kata besar 12 MILES", camera: "Locked-off", keyAction: "1958 Islandia menggambar garis 12 mil, cod di dalamnya milik Islandia; label '1958, North Atlantic'" },
  { scene: 3, line: 3, startFrame: 391, endFrame: 555, beat: 1, location: "Sea", shot: "Trawler Inggris dengan jaring + fregat Royal Navy di belakang, kapten Inggris tertawa; kata besar ROYAL NAVY", camera: "Locked-off", keyAction: "Inggris tertawa, trawler masuk dikawal kapal perang Royal Navy; label '1958, North Atlantic'" },
  { scene: 4, line: 4, startFrame: 556, endFrame: 721, beat: 1, location: "Sea", shot: "Tujuh kapal patroli kecil melawan satu fregat besar; kata besar SEVEN BOATS", camera: "Locked-off", keyAction: "Islandia tanpa navy: tujuh kapal penjaga pantai kecil, masing-masing satu meriam; label '1958, North Atlantic'" },
  { scene: 5, line: 5, startFrame: 722, endFrame: 887, beat: 2, location: "Sea", shot: "Hook pemotong jaring memotong tali trawl, jaring terbuka, ikan cod berenang bebas; kata besar THE CUTTER", camera: "Locked-off", keyAction: "Jawaban Islandia: hook yang memotong jaring trawler, tangkapan bebas; label '1972, North Atlantic'" },
  { scene: 6, line: 6, startFrame: 888, endFrame: 1096, beat: 2, location: "Sea", shot: "Cincin zona membesar 12 -> 50 -> 200 mil di laut, satu demi satu; kata besar 200 MILES", camera: "Locked-off", keyAction: "1972 garis didorong ke 50 mil, 1975 ke 200 mil; label '1972-1975, North Atlantic'" },
  { scene: 7, line: 7, startFrame: 1097, endFrame: 1247, beat: 2, location: "Sea", shot: "Fregat menabrak kapal patroli, cipratan air besar, kapal patroli tetap memotong jaring; kata besar RAMMED", camera: "Locked-off", keyAction: "Fregat Inggris menabrak kapal patroli kecil; Islandia terus memotong jaring; label '1975-1976, North Atlantic'" },
  { scene: 8, line: 8, startFrame: 1248, endFrame: 1433, beat: 3, location: "Table", shot: "Bendera NATO + pangkalan Keflavik, Islandia memegang kartu truf di meja perundingan; kata besar NATO", camera: "Locked-off", keyAction: "Kartu truf Islandia: keluar NATO, tutup pangkalan Amerika di Keflavik; label '1976, Keflavik, Iceland'" },
  { scene: 9, line: 9, startFrame: 1434, endFrame: 1506, beat: 3, location: "Map", shot: "Shot peta Atlantik Utara: Islandia, Inggris, cincin zona 12/50/200 mil yang membesar, label Reykjavik, Keflavik, London; caption 'ICELAND WINS. THE WORLD FOLLOWS.'", camera: "Locked-off", keyAction: "Peta: Islandia menang, zona 200 mil, dunia mengikuti; label 'June 1976, North Atlantic'" },
  { scene: 10, line: 9, startFrame: 1507, endFrame: 1638, beat: 3, location: "Photo", shot: "Frame foto asli (PUBLIC DOMAIN, Wikimedia Commons): trawler Coventry City melewati ICGV Albert, Westfjords, 1958; label jujur 'British trawler Coventry City passes ICGV Albert, Westfjords, 1958'", camera: "Locked-off", keyAction: "Bukti sezaman: foto Perang Cod pertama, 1958; label '1958, Westfjords, Iceland'" },
  { scene: 11, line: 10, startFrame: 1639, endFrame: 1739, beat: 3, location: "Sea", shot: "Laut tenang saat senja, satu ikan cod melompat, teks twist 'A COUNTRY WITH NO ARMY WON THREE WARS WITH A PAIR OF SCISSORS.'", camera: "Locked-off + slow push-in ke ikan cod melompat (1 -> 1.08)", keyAction: "Twist penutup loop kembali ke hook: menang tiga perang dengan gunting; label '1976'" },
  { scene: 12, line: 10, startFrame: 1740, endFrame: 1800, beat: 3, location: "Sea", shot: "End card: nelayan memegang ikan cod + 'History Rush' + judul 'Iceland Beat Britain in a War Over Fish'", camera: "Locked-off", keyAction: "End card History Rush" },
];

/** Adegan aktif pada frame f (di luar rentang VO: tahan adegan terakhir). */
export const shotAt = (f: number): Shot => {
  const s = SHOTS.find((x) => f >= x.startFrame && f <= x.endFrame);
  if (s) return s;
  if (f < SHOTS[0].startFrame) return SHOTS[0];
  return SHOTS[SHOTS.length - 1];
};

/** Label tahun + tempat per adegan (wajib sejak video 5). */
export const BEAT_LABELS: { scene: number; text: string }[] = [
  { scene: 1, text: "1958, North Atlantic" },
  { scene: 2, text: "1958, North Atlantic" },
  { scene: 3, text: "1958, North Atlantic" },
  { scene: 4, text: "1958, North Atlantic" },
  { scene: 5, text: "1972, North Atlantic" },
  { scene: 6, text: "1972-1975, North Atlantic" },
  { scene: 7, text: "1975-1976, North Atlantic" },
  { scene: 8, text: "1976, Keflavik, Iceland" },
  { scene: 9, text: "June 1976, North Atlantic" },
  { scene: 10, text: "1958, Westfjords, Iceland" },
  { scene: 11, text: "1976" },
  { scene: 12, text: "" },
];

/** Jendela peta Atlantik Utara (S9 = adegan peta penuh, L9). */
export const MAP_A = 1434;
export const MAP_B = 1506;

/** Frame foto Coventry City + ICGV Albert mulai tampil (S10 = adegan foto, di dalam L9). */
export const PHOTO_A = 1507;
