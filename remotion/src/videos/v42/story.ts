// story.ts — SHOT PLAN Video42 Karansebes (History Rush #22).
// 12 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7, S8 L8,
// S9 L9 peta Banat, S10 L9 foto potret Joseph II, S11 L10 kamp hancur +
// twist, S12 end card), 3 beat, 2 lokasi (kamp Austria di Karansebes +
// kota Karansebes (peta)).
// Timing adegan = onset TERUKUR WhisperX (audio/TIMING.md — v2, 1 Des 2026,
// hook baru L1 skor 91 STRONG; L1 0.07-7.89, L2 8.79-15.12, L3 15.94-20.34,
// L4 21.12-25.60, L5 26.54-29.83, L6 30.63-34.65, L7 35.43-39.24,
// L8 40.08-43.94, L9 44.74-47.66, L10 48.42-59.47;
// mix v2 md5 f6011ab5c18fdfd2b754c54fb54e1404).
// MAP_A/MAP_B = 1342-1387 (di dalam S9, L9: peta Banat — Sungai Timis,
// Karansebes, Timisoara, Arad; panah Ottoman masuk dari selatan).
// PHOTO_A = 1387 (S10 = frame foto PD potret Joseph II oleh Jean-Herman
// Faber, abad ke-18; di dalam L9).
// Naskah VO v2 (script/SCRIPT.md, 165 kata, 10 baris): L1 diganti 1 Des 2026
// (hook lama "An army of one hundred thousand men fought a battle. The
// enemy never showed up." skor 38 WEAK -> hook baru "Your army of 100,000
// men went to war in 1788, but the Turks never arrived. Why did your men
// start shooting before dawn?" skor 91 STRONG, pilihan bill). L2-L10
// TIDAK berubah kata-katanya.
// Fakta terverifikasi di RESEARCH-BRIEF.md: malam 21-22 Sep 1788,
// pasukan Austria 80.000-100.000 berkemah dekat Karansebes (Rumania
// sekarang), Austro-Turkish War 1788-1791; Ottoman: TIDAK ADA (none)
// malam itu; hussar beli schnapps dari pedagang lokal; infanteri
// menyeberangi sungai menuntut minuman, hussar menolak; satu tembakan;
// teriakan "Turcii! Turcii!" (Turks! Turks!); Jenderal Colloredo mengira
// serangan kavaleri Ottoman, memerintahkan artileri menembak; Joseph II
// jatuh dari kuda dalam kekacauan dan memerintahkan mundur (detail
// tradisional, diperdebatkan — L10 menegaskan perdebatan sejarawan);
// Ottoman datang dua hari kemudian dan merebut kota; korban
// diperdebatkan 150-10.000, semua oleh pihak sendiri; catatan lengkap
// pertama ditulis lebih dari 40 tahun kemudian (1831). BUKAN perang yang
// dideklarasikan: insiden friendly fire.
// TIDAK dipakai: angka korban tunggal (naskah memakai rentang 150-10.000);
// nama Colloredo tidak disebut di VO (hanya "a general").
// NADA: perang absurd, boleh ringan; twist akhir bisa dikutip.
// Kepribadian gerak ENERGETIC (MOTION.md, Tahap 5, 1 Des 2026):
// 100-250 ms per gerak, ease-out-expo, overshoot 15-30% di pop.
// ATURAN KEJELASAN GERAK (bill 1 Des 2026, MENGIKAT): setiap gerakan
// JELAS dan bermaksud, langsung kebaca penonton pertama kali. Jalan =
// kaki naik-turun bergantian DAN badan maju jelas. Menunjuk = lengan
// terangkat lurus ke arah yang jelas. Snap ekspresi = mata/mulut berubah
// seketika dan besar. Prop = arah + tujuan kelihatan. LARANGAN KERAS:
// TIDAK ADA sin(local*...) bebas pada badan atau kepala; kepala hanya
// menoleh ke arah yang jelas; TIDAK ADA loop kedip idle; api berkedip
// dan asap hanyut boleh (gerakan api/asap yang maksudnya jelas).
// KAMERA (aturan kamera bill 28 Nov, desain.md): LOCKED-OFF statis;
// framing berubah lewat hard cut; hanya 2 push-in per video (cepat
// 1 -> 1.16 dalam 10 f di hook S1, lambat 1 -> 1.08 di twist S11);
// tidak ada pan/tilt/tracking/shake (kecuali goyang prop 2 f di S7
// recoil meriam, itu goyang prop bukan kamera).
// MULUT: tidak ada dialog; mulut bentuk tetap sesuai ekspresi, tidak
// pernah bergerak mengikuti narasi. TIDAK ADA prop speaking.
// VISUAL (bill 29 Nov 2026): harus tajam, hidup, tidak kaku, tidak jelek.
// Karakter pose dinamis dan ekspresif, latar detail dan berisi, cahaya
// dan bayangan terbaca, bukan gambar datar kosong. Berlaku untuk semua
// render selanjutnya. Palet komplementer KONSISTEN: biru malam dalam
// lawan jingga api unggun. Motif berulang: TONG SCHNAPPS (S1, S3/S4,
// S11, S12).

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  beat: 1 | 2 | 3;
  location: "Camp" | "Map" | "Photo";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 263, beat: 1, location: "Camp", shot: "Hook: kamp Austria malam, tenda + api unggun + bulan, tong schnapps besar di foreground, hussar berjalan masuk; kata besar NEVER ARRIVED", camera: "Locked-off + fast push-in hook (1 -> 1.16 dalam 10 f)", keyAction: "Hook: pasukanmu 100.000 orang berangkat perang 1788, tapi Turki tidak pernah datang; label 'SEPTEMBER 1788, KARANSEBES'" },
  { scene: 2, line: 2, startFrame: 264, endFrame: 477, beat: 1, location: "Camp", shot: "Tentara Austria berbaris masuk kamp di tepi Sungai Timis; kata besar 1788", camera: "Locked-off", keyAction: "September 1788, tentara Austria berkemah dekat Karansebes, Rumania sekarang, menunggu Ottoman; label 'SEPTEMBER 1788, KARANSEBES'" },
  { scene: 3, line: 3, startFrame: 478, endFrame: 633, beat: 1, location: "Camp", shot: "Hussar patroli membeli schnapps dari pedagang, tong di tengah, keran diputar, schnapps mengalir ke gelas, hussar minum dan tertawa; kata besar SCHNAPPS", camera: "Locked-off", keyAction: "Malam itu hussar patroli membeli schnapps dari pedagang lokal, lalu minum; label 'NIGHT, AUSTRIAN CAMP'" },
  { scene: 4, line: 4, startFrame: 634, endFrame: 795, beat: 1, location: "Camp", shot: "Infanteri menyeberangi sungai menuntut minuman, hussar menjaga tong dan menolak; kata besar NO!", camera: "Locked-off", keyAction: "Infanteri menyeberangi sungai menuntut minuman; hussar berkata tidak; label 'NIGHT, AUSTRIAN CAMP'" },
  { scene: 5, line: 5, startFrame: 796, endFrame: 918, beat: 2, location: "Camp", shot: "Satu tembakan meletus (kilat moncong besar + asap), seseorang berteriak sambil menunjuk ke pepohonan gelap; kata besar TURKS!", camera: "Locked-off", keyAction: "Satu tentara menembak; seseorang berteriak 'Turks! Turks!'; label 'NIGHT, AUSTRIAN CAMP'" },
  { scene: 6, line: 6, startFrame: 919, endFrame: 1062, beat: 2, location: "Camp", shot: "Seluruh kamp saling tembak, kilatan moncong kiri-kanan bergantian, satu tentara merunduk di balik tong; kata besar FRIENDLY FIRE", camera: "Locked-off", keyAction: "Seluruh kamp bangun dan menembak; Austria menembaki Austria semalaman; label 'NIGHT, AUSTRIAN CAMP'" },
  { scene: 7, line: 7, startFrame: 1063, endFrame: 1201, beat: 2, location: "Camp", shot: "Jenderal Colloredo memerintahkan meriam, meriam menembak dan recoil ke belakang, roda berputar mundur, asap besar; kata besar CANNONS", camera: "Locked-off", keyAction: "Seorang jenderal mengira serangan kavaleri Ottoman, memerintahkan meriam menembak; label 'NIGHT, AUSTRIAN CAMP'" },
  { scene: 8, line: 8, startFrame: 1202, endFrame: 1341, beat: 3, location: "Camp", shot: "Kaisar Joseph II jatuh dari kuda yang rear dalam kekacauan, ajudan berlari masuk; kata besar THE EMPEROR", camera: "Locked-off", keyAction: "Kaisar jatuh dari kudanya dalam kekacauan, memerintahkan mundur; label 'NIGHT, AUSTRIAN CAMP'" },
  { scene: 9, line: 9, startFrame: 1342, endFrame: 1386, beat: 3, location: "Map", shot: "Shot peta Banat: Sungai Timis, Karansebes, Timisoara, Arad; panah Ottoman masuk dari selatan; zona menyala berurutan sungai -> kamp -> kota; caption 'TWO DAYS LATER. THE OTTOMANS TOOK THE TOWN.'", camera: "Locked-off", keyAction: "Peta: dua hari kemudian Ottoman datang dan merebut kota; label 'TWO DAYS LATER, BANAT'" },
  { scene: 10, line: 9, startFrame: 1387, endFrame: 1452, beat: 3, location: "Photo", shot: "Frame foto asli (PUBLIC DOMAIN, Wikimedia Commons): potret Kaisar Joseph II oleh Jean-Herman Faber, abad ke-18; label jujur 'EMPEROR JOSEPH II / Portrait by Jean-Herman Faber, 18th century / Photo: Public Domain, Wikimedia Commons'", camera: "Locked-off", keyAction: "Bukti sezaman: potret kaisar (bukan foto peristiwa — tidak ada foto dari 1788); label 'TWO DAYS LATER, BANAT'" },
  { scene: 11, line: 10, startFrame: 1453, endFrame: 1650, beat: 3, location: "Camp", shot: "Kamp hancur saat fajar dingin, tong tergeletak miring, gagak terbang melintasi reruntuhan, teks twist '150 TO 10,000. ALL KILLED BY THEIR OWN SIDE.'", camera: "Locked-off + slow push-in ke tong tergeletak (1 -> 1.08)", keyAction: "Twist penutup: korban 150 sampai 10.000, semua dibunuh pihak sendiri; label '1788'" },
  { scene: 12, line: 10, startFrame: 1651, endFrame: 1799, beat: 3, location: "Camp", shot: "End card: hussar mengangkat tong schnapps + 'History Rush' + judul 'The Army That Defeated Itself', bendera kamp turun setengah tiang saat fajar", camera: "Locked-off", keyAction: "End card History Rush" },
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
  { scene: 1, text: "SEPTEMBER 1788, KARANSEBES" },
  { scene: 2, text: "SEPTEMBER 1788, KARANSEBES" },
  { scene: 3, text: "NIGHT, AUSTRIAN CAMP" },
  { scene: 4, text: "NIGHT, AUSTRIAN CAMP" },
  { scene: 5, text: "NIGHT, AUSTRIAN CAMP" },
  { scene: 6, text: "NIGHT, AUSTRIAN CAMP" },
  { scene: 7, text: "NIGHT, AUSTRIAN CAMP" },
  { scene: 8, text: "NIGHT, AUSTRIAN CAMP" },
  { scene: 9, text: "TWO DAYS LATER, BANAT" },
  { scene: 10, text: "TWO DAYS LATER, BANAT" },
  { scene: 11, text: "1788" },
  { scene: 12, text: "" },
];

/** Jendela peta Banat (S9 = adegan peta penuh, L9). */
export const MAP_A = 1342;
export const MAP_B = 1387;

/** Frame foto potret Joseph II mulai tampil (S10 = adegan foto, di dalam L9). */
export const PHOTO_A = 1387;
