// story.ts — SHOT PLAN Video34 Soccer War (History Rush #20).
// 12 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7, S8 L8,
// S9 L9 peta, S10 L9 dokumen Mensaje FSH, S11 L10 lapangan kosong + twist,
// S12 end card), 3 beat, 2 lokasi (stadion/perbatasan + ladang/kota).
// Timing adegan = onset TERUKUR WhisperX (audio/TIMING.md — v1, 30 Nov 2026:
// L1 0.03-4.02, L2 4.84-11.83, L3 12.90-16.50, L4 17.34-23.12,
// L5 23.98-30.13, L6 30.99-36.49, L7 37.32-42.24, L8 43.24-49.10,
// L9 49.88-54.73, L10 55.55-59.79; mix v1 md5 35877c9725d8602c1432b7860af5b4d4).
// MAP_A/MAP_B = 1496-1568 (di dalam S9, L9: peta Amerika Tengah —
// El Salvador dan Honduras, panah migrasi + panah serangan 14 Juli).
// PHOTO_A = 1569 (S10 = frame dokumen Mensaje FSH 18 Juli 1969; di dalam L9).
// Naskah VO TIDAK BOLEH diubah (script/SCRIPT.md, 163 kata, 10 baris).
// Fakta terverifikasi di RESEARCH-BRIEF.md: tiga laga kualifikasi Juni 1969
// (8 Juni Tegucigalpa 1-0, 15 Juni San Salvador 3-0, 27 Juni Mexico City 3-2);
// sepak bola hanya pemicu, akar = tanah + migrasi; 300.000+ Salvador di
// Honduras; UU reformasi tanah 1962 ditegakkan 1967, tanah diambil kembali,
// keluarga diusir; 14 Juli 1969 El Salvador menyerang, membom lapangan udara
// (Toncontin) dan menyeberang perbatasan; maju 40 km dalam sehari; merebut
// Nueva Ocotepeque 16 Juli; sekitar 100 jam perang; gencatan senjata OAS
// 18 Juli; korban 2.000-3.000 jiwa (kisaran); pengungsi sampai 130.000.
// TIDAK dipakai: angka korban pasti per pihak, nama komandan/pilot/pesawat
// detail, klaim genosida sepihak, Perang Saudara Salvador + damai 1980.
// NADA: perang absurd di permukaan, serius di isinya; twist akhir serius.
// Kepribadian gerak PREMIUM penuh (MOTION.md, Tahap 5, 30 Nov 2026):
// cubic-bezier(0.4,0,0.2,1), 350-600 ms, overshoot 0%. Cerita perang
// tidak boleh memantul. Bom jatuh / bola ditendang = ease-in lalu berhenti
// keras tanpa pantulan.
// KAMERA (aturan kamera bill 28 Nov, desain.md): LOCKED-OFF statis;
// framing berubah lewat hard cut; hanya 2 push-in per video (cepat di
// hook S1, lambat ke lapangan kosong S11); tidak ada pan/tilt/tracking.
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
  location: "Stadium" | "Field" | "Farm" | "Border" | "Town" | "Clock" | "Map" | "Document";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 144, beat: 1, location: "Stadium", shot: "Hook: stadion malam, dua fans berhadapan, bola di tengah, lampu sorot menyala; kata besar SOCCER WAR", camera: "Locked-off + fast push-in hook (1 -> 1.16)", keyAction: "Hook: dua negara main bola, empat hari kemudian ribuan tewas; label 'June 1969, Central America'" },
  { scene: 2, line: 2, startFrame: 145, endFrame: 386, beat: 1, location: "Stadium", shot: "Pertandingan siang: pemain menendang bola, fans rusuh di tribun, papan skor 1-0; kata besar THREE MATCHES", camera: "Locked-off", keyAction: "Tiga laga kualifikasi Piala Dunia Juni 1969, fans berubah rusuh; label 'June 1969, Tegucigalpa and San Salvador'" },
  { scene: 3, line: 3, startFrame: 387, endFrame: 519, beat: 1, location: "Farm", shot: "Petani Salvador memegang segenggam tanah, api kecil (spark) di samping ladang; kata besar LAND", camera: "Locked-off", keyAction: "Sepak bola hanya pemicu; pertarungan sesungguhnya soal tanah; label '1969, El Salvador'" },
  { scene: 4, line: 4, startFrame: 520, endFrame: 719, beat: 2, location: "Farm", shot: "Ladang sempit penuh keluarga Salvador, petak-petak kecil berpagar, rumah kayu; kata besar 300,000", camera: "Locked-off", keyAction: "El Salvador padat, tanah sedikit; 300.000+ Salvador pindah ke Honduras; label '1969, Honduras'" },
  { scene: 5, line: 5, startFrame: 720, endFrame: 929, beat: 2, location: "Farm", shot: "Pejabat Honduras menunjuk keluar, keluarga Salvador pergi dengan gerobak barang bawaan; kata besar EXPELLED", camera: "Locked-off", keyAction: "UU reformasi tanah mengambil tanah kembali, keluarga diusir dari ladang; label '1967-1969, Honduras'" },
  { scene: 6, line: 6, startFrame: 930, endFrame: 1118, beat: 2, location: "Border", shot: "Pesawat pembom menukik di atas landasan Toncontin, bom jatuh, tentara berbaris menyeberang perbatasan; kata besar JULY 14, 1969", camera: "Locked-off", keyAction: "14 Juli 1969 El Salvador menyerang, membom lapangan udara, pasukan menyeberang; label 'July 14, 1969'" },
  { scene: 7, line: 7, startFrame: 1119, endFrame: 1296, beat: 2, location: "Town", shot: "Tentara maju ke kota Nueva Ocotepeque, bendera berkibar di balai kota; kata besar 40 KILOMETRES", camera: "Locked-off", keyAction: "Pasukan maju 40 km dalam sehari, merebut kota Nueva Ocotepeque; label 'July 16, 1969, Nueva Ocotepeque'" },
  { scene: 8, line: 8, startFrame: 1297, endFrame: 1495, beat: 3, location: "Clock", shot: "Jam besar 100 jam + meja OAS, dua utusan berjabat tangan, gencatan senjata; kata besar 100 HOURS", camera: "Locked-off", keyAction: "Sekitar 100 jam perang; OAS memaksakan gencatan senjata 18 Juli; label 'July 18, 1969'" },
  { scene: 9, line: 9, startFrame: 1496, endFrame: 1568, beat: 3, location: "Map", shot: "Shot peta Amerika Tengah: El Salvador dan Honduras bersebelahan, panah migrasi Salvador -> Honduras, panah serangan 14 Juli, bintang di Nueva Ocotepeque; kata besar CEASEFIRE", camera: "Locked-off", keyAction: "Peta: dua negara, migrasi, serangan, gencatan; label 'July 1969, Central America'" },
  { scene: 10, line: 9, startFrame: 1569, endFrame: 1665, beat: 3, location: "Document", shot: "Frame dokumen Mensaje FSH (Wikimedia Commons, CC BY-SA 3.0): pesan Presiden Fidel Sanchez Hernandez, 18 Juli 1969; label jujur 'President's message, July 18, 1969'", camera: "Locked-off", keyAction: "Bukti sezaman: pesan presiden di hari gencatan senjata; label 'President's message, July 18, 1969'" },
  { scene: 11, line: 10, startFrame: 1666, endFrame: 1739, beat: 3, location: "Stadium", shot: "Lapangan sepak bola kosong saat senja, bola sendirian di tengah, teks twist 'IT WAS NEVER REALLY ABOUT SOCCER. IT WAS ABOUT LAND.'", camera: "Locked-off + slow push-in ke bola sendirian (1 -> 1.08)", keyAction: "Twist penutup loop kembali ke hook: bukan soal bola, soal tanah; label '1969'" },
  { scene: 12, line: 10, startFrame: 1740, endFrame: 1800, beat: 3, location: "Stadium", shot: "End card: anak memegang bola + 'History Rush' + judul 'A Soccer Match Started a War'", camera: "Locked-off", keyAction: "End card History Rush" },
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
  { scene: 1, text: "June 1969, Central America" },
  { scene: 2, text: "June 1969, Tegucigalpa and San Salvador" },
  { scene: 3, text: "1969, El Salvador" },
  { scene: 4, text: "1969, Honduras" },
  { scene: 5, text: "1967-1969, Honduras" },
  { scene: 6, text: "July 14, 1969" },
  { scene: 7, text: "July 16, 1969, Nueva Ocotepeque" },
  { scene: 8, text: "July 18, 1969" },
  { scene: 9, text: "July 1969, Central America" },
  { scene: 10, text: "President's message, July 18, 1969" },
  { scene: 11, text: "1969" },
  { scene: 12, text: "" },
];

/** Jendela peta Amerika Tengah (S9 = adegan peta penuh, L9). */
export const MAP_A = 1496;
export const MAP_B = 1568;

/** Frame dokumen Mensaje FSH mulai tampil (S10 = adegan dokumen, di dalam L9). */
export const PHOTO_A = 1569;
