// story.ts — SHOT PLAN Video31 Pastry War (History Rush #19).
// 12 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7, S8 L8,
// S9 L9 peta, S10 L9 foto Vernet, S11 L10 toko kosong + twist,
// S12 end card), 3 beat, 2 lokasi (Tacubaya/Mexico City + Veracruz).
// Timing adegan = onset TERUKUR WhisperX (audio/TIMING.md — v1, 29 Nov 2026:
// L1 0.09-2.85, L2 3.83-9.52, L3 10.18-15.41, L4 16.09-19.71, L5 21.83-26.92,
// L6 27.62-34.42, L7 35.12-40.39, L8 41.17-47.57, L9 48.52-53.43,
// L10 54.19-59.75; mix v1 md5 ae85ef381e56cd95c13f70e461178568).
// MAP_A/MAP_B = 1456-1540 (di dalam S9, L9: peta Teluk Meksiko —
// blokade Prancis dari Yucatan sampai Rio Grande).
// PHOTO_A = 1541 (S10 = frame lukisan Vernet 1841; di dalam L9).
// Naskah VO TIDAK BOLEH diubah (SCRIPT.md, 157 kata, 10 baris).
// Fakta terverifikasi di RESEARCH-BRIEF.md: toko pastry Remontel di
// Tacubaya, dekat Mexico City, dijarah perwira Meksiko; Remontel
// menuntut 60.000 peso, toko bernilai < 1.000 peso; Prancis menuntut
// total 600.000 peso untuk semua klaim warga Prancis; Bustamante tidak
// membayar; blokade semua pelabuhan Teluk Meksiko di bawah Laksamana
// Baudin; 27 Nov 1838 bombardir benteng San Juan de Ulua; benteng
// menyerah keesokan hari; Prancis merebut Veracruz Des 1838; Meksiko
// menyatakan perang; Santa Anna kehilangan kaki karena grapeshot;
// damai 9 Mar 1839 ditengahi Inggris, Meksiko setuju membayar 600.000
// peso; uangnya TIDAK PERNAH dibayar (twist L10).
// TIDAK dipakai: dialog/quote karangan, angka korban pasti, tahun
// penjarahan (sumber berbeda 1828 vs 1832 — label S1-S3 tanpa tahun),
// klaim perang semata-mata soal kue (L4 menjelaskan total klaim).
// NADA: perang absurd, boleh ringan; serius sebentar di bombardir +
// Santa Anna, lalu twist kering di akhir.
// Kepribadian gerak PREMIUM penuh (MOTION.md, Tahap 5, 29 Nov 2026):
// cubic-bezier(0.4,0,0.2,1), 350-600 ms, overshoot 0%. Cerita perang
// tidak boleh memantul. Bombardir/jatuh = ease-in lalu berhenti keras
// tanpa pantulan.
// KAMERA (aturan kamera bill 28 Nov, desain.md): LOCKED-OFF statis;
// framing berubah lewat hard cut; hanya 2 push-in per video (cepat di
// hook S1, lambat ke toko kosong S11); tidak ada pan/tilt/tracking.
// MULUT: tidak ada dialog; mulut bentuk tetap sesuai ekspresi, tidak
// pernah bergerak mengikuti narasi. TIDAK ADA prop speaking.
// VISUAL (bill 29 Nov 2026, dari S6 Yang Ikut Pulang): harus tajam,
// hidup, tidak kaku, tidak jelek. Karakter pose dinamis dan ekspresif,
// latar detail dan berisi, cahaya dan bayangan terbaca, bukan gambar
// datar kosong. Berlaku untuk semua render selanjutnya.

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  beat: 1 | 2 | 3;
  location: "Shop" | "Tacubaya" | "Sea" | "Fortress" | "Veracruz" | "Map" | "Painting";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 114, beat: 1, location: "Shop", shot: "Hook: toko pastry malam, etalase pecah, Remontel kaget di depan toko, croissant berserakan; kata besar PASTRY SHOP", camera: "Locked-off + fast push-in hook (1 -> 1.16)", keyAction: "Hook: toko kue dijarah, Prancis menyatakan perang; label 'Tacubaya, near Mexico City'" },
  { scene: 2, line: 2, startFrame: 115, endFrame: 304, beat: 1, location: "Tacubaya", shot: "Toko siang: perwira Meksiko menjarah etalase, rak miring, croissant jatuh, Remontel menunjuk marah; pill REMONTEL", camera: "Locked-off", keyAction: "Perwira Meksiko menjarah toko pastry Remontel di Tacubaya; label 'Tacubaya, near Mexico City'" },
  { scene: 3, line: 3, startFrame: 305, endFrame: 482, beat: 1, location: "Shop", shot: "Remontel mengangkat tagihan besar di depan toko kecilnya; kata besar 60,000 PESOS", camera: "Locked-off", keyAction: "Remontel menuntut 60.000 peso; toko bernilai kurang dari 1.000; label 'Tacubaya, near Mexico City'" },
  { scene: 4, line: 4, startFrame: 483, endFrame: 654, beat: 1, location: "Shop", shot: "Utusan Prancis menyerahkan tuntutan, tumpukan klaim di meja; kata besar 600,000 PESOS", camera: "Locked-off", keyAction: "Prancis menuntut total 600.000 peso untuk semua klaim; label '1838, Mexico'" },
  { scene: 5, line: 5, startFrame: 655, endFrame: 828, beat: 2, location: "Sea", shot: "Kapal perang Prancis di laut, layar mengembang, garis blokade; kata besar BLOCKADE", camera: "Locked-off", keyAction: "Meksiko menolak membayar; Prancis memblokade semua pelabuhan Teluk Meksiko; label '1838, Gulf of Mexico'" },
  { scene: 6, line: 6, startFrame: 829, endFrame: 1053, beat: 2, location: "Fortress", shot: "Bombardir San Juan de Ulua: meriam menyala, asap, menara meledak, benteng di pulau; kata besar NOVEMBER 27, 1838", camera: "Locked-off", keyAction: "27 Nov 1838 kapal Prancis membombardir benteng penjaga Veracruz; label 'November 27, 1838, Veracruz'" },
  { scene: 7, line: 7, startFrame: 1054, endFrame: 1234, beat: 2, location: "Fortress", shot: "Benteng menyerah: bendera Meksiko turun, bendera putih naik, tentara Prancis masuk Veracruz", camera: "Locked-off", keyAction: "Benteng menyerah keesokan hari; Prancis masuk Veracruz; Meksiko menyatakan perang; label 'December 1838, Veracruz'" },
  { scene: 8, line: 8, startFrame: 1235, endFrame: 1455, beat: 2, location: "Veracruz", shot: "Santa Anna berkuda ke Veracruz lalu pincang dengan tongkat, kaki diperban; kata besar SANTA ANNA", camera: "Locked-off", keyAction: "Santa Anna dipanggil, berkuda ke Veracruz, kehilangan kaki karena grapeshot; label 'December 1838, Veracruz'" },
  { scene: 9, line: 9, startFrame: 1456, endFrame: 1540, beat: 3, location: "Map", shot: "Shot peta Teluk Meksiko: Prancis di seberang Atlantik, Veracruz di pantai barat Teluk, panah blokade Yucatan-Rio Grande; kata besar PEACE", camera: "Locked-off", keyAction: "Inggris menengahi damai; Meksiko setuju membayar; label 'March 9, 1839'" },
  { scene: 10, line: 9, startFrame: 1541, endFrame: 1625, beat: 3, location: "Painting", shot: "Frame lukisan Vernet 1841 (domain publik): bombardir San Juan de Ulua, menara meledak; label jujur 'Painting of the bombardment, 1838'", camera: "Locked-off", keyAction: "Bukti sezaman: lukisan Horace Vernet tentang bombardir, 1841; label 'Painting of the bombardment, 1838'" },
  { scene: 11, line: 10, startFrame: 1626, endFrame: 1739, beat: 3, location: "Shop", shot: "Toko pastry kosong lagi di siang tenang, etalase kosong, teks twist 'A SHOP WORTH LESS THAN 1,000 PESOS. THE MONEY WAS NEVER EVEN PAID.'", camera: "Locked-off + slow push-in ke etalase kosong (1 -> 1.08)", keyAction: "Twist penutup loop kembali ke hook: toko < 1.000 peso, uang tak pernah dibayar; label '1838-1839'" },
  { scene: 12, line: 10, startFrame: 1740, endFrame: 1800, beat: 3, location: "Shop", shot: "End card: Remontel memegang croissant + 'History Rush' + judul 'France Went to War Over a Pastry Shop'", camera: "Locked-off", keyAction: "End card History Rush" },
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
  { scene: 1, text: "Tacubaya, near Mexico City" },
  { scene: 2, text: "Tacubaya, near Mexico City" },
  { scene: 3, text: "Tacubaya, near Mexico City" },
  { scene: 4, text: "1838, Mexico" },
  { scene: 5, text: "1838, Gulf of Mexico" },
  { scene: 6, text: "November 27, 1838, Veracruz" },
  { scene: 7, text: "December 1838, Veracruz" },
  { scene: 8, text: "December 1838, Veracruz" },
  { scene: 9, text: "March 9, 1839" },
  { scene: 10, text: "Painting of the bombardment, 1838" },
  { scene: 11, text: "1838-1839" },
  { scene: 12, text: "" },
];

/** Jendela peta Teluk Meksiko (S9 = adegan peta penuh, L9). */
export const MAP_A = 1456;
export const MAP_B = 1540;

/** Frame lukisan Vernet mulai tampil (S10 = adegan foto, di dalam L9). */
export const PHOTO_A = 1541;
