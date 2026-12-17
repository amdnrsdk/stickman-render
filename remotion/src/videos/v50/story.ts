// story.ts — SHOT PLAN Video50 Aroostook War (History Rush #24).
// 12 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7,
// S8 L8, S9 L9 peta, S10 L10 foto PD, S11 L10 twist, S12 end card),
// 3 beat, 2 lokasi (hutan perbatasan Maine-New Brunswick + Washington
// DC 1842). Timing adegan = onset TERUKUR WhisperX (audio/TIMING.md —
// 5 Des 2026, total ucapan 56,37 dtk; L10 berakhir 59,88 dtk):
// L1 0.03-8.06 (f1-242), L2 8.78-13.12 (f263-394), L3 13.71-17.69
// (f411-531), L4 18.17-21.55 (f545-647), L5 22.27-27.46 (f668-824),
// L6 27.88-32.84 (f836-985), L7 33.30-37.56 (f999-1127),
// L8 38.20-44.37 (f1146-1331), L9 44.78-49.60 (f1343-1488),
// L10 50.01-59.88 (f1500-1796).
// MAP_A/MAP_B = 1343-1499 (di dalam S9, L9: peta digambar Maine +
// New Brunswick + Sungai St. John + garis klaim merah AS / biru
// Inggris + garis akhir 1842 + angka pembagian 7.015 / 5.012 mil²).
// PHOTO_A = 1500 (S10 = frame foto PD peta klaim perbatasan
// MaineBoundaryDispute.jpg, Wikimedia Commons, PUBLIC DOMAIN; di
// dalam L10).
// Flag pelafalan (info saja, naskah TIDAK diubah): WhisperX tiny+small
// mendengar "lumbermen" sebagai "lumberman" (L5 dan L10) — dilaporkan
// ke parent. "warship masts" benar di model small.
// Naskah VO (script/SCRIPT.md, 10 baris, 165 kata, hook 91 STRONG):
// L1 hook "Your country almost went to war over trees in 1839...";
// L2 traktat 1783, kata "highlands"; L3 kedua pihak klaim hutan pinus
// yang sama; L4 pinus putih = tiang kapal perang; L5 Battle of
// Caribou 29 Des 1838, beruang menyerang; L6 pihak Inggris menembak
// beruang, Amerika menembak balik dan meleset; L7 McIntire diseret
// dalam rantai, Maine kirim 10.000 tentara; L8 Kongres 50.000 +
// $10 juta, Inggris berbaris dari Quebec; L9 Scott-Harvey gencatan;
// L10 traktat 1842 membagi hutan, satu-satunya korban tembakan adalah
// beruang, julukan Pork and Beans War diciptakan 1947.
// Fakta terverifikasi di RESEARCH-BRIEF.md: Battle of Caribou
// 29 Des 1838 (satu-satunya korban tembakan: beruang; 2 penebang luka
// karena beruang, bukan tembakan); McIntire ditangkap Feb 1839 dan
// dibawa dalam rantai ke Woodstock; Maine 10.000 milisi; Kongres
// 50.000 + $10 juta (otorisasi, tidak semua dikerahkan); empat kompi
// Resimen ke-11 berbaris dari Quebec City; gencatan Scott-Harvey
// 21 Mar 1839; Webster-Ashburton Treaty 9 Agu 1842 (7.015 mil² AS,
// 5.012 mil² Inggris); julukan "Pork and Beans War" diciptakan
// Thomas LeDuc 1947; ~38 milisi meninggal bukan karena tempur —
// naskah TIDAK menulis "nobody died", hanya "the only casualty of
// the shooting was a bear".
// TIDAK dipakai: angka infobox 6.000 vs 15.000 (bertentangan dengan
// narasi), angka 38 di naskah, peta rahasia Franklin, klaim "Maine
// berperang melawan Kanada" (lawan formalnya Inggris).
// BENDERA 1839: AS 26 bintang (Michigan negara bagian ke-26, Jan
// 1837), Union Jack 1801 aman; JANGAN bendera Kanada daun maple
// (baru 1965).
// NADA: perang absurd yang tidak pernah terjadi, boleh ringan; twist
// akhir bisa dikutip: satu-satunya korban tembakan adalah beruang,
// dan nama perangnya diciptakan seabad kemudian untuk kacang yang
// nyaris tidak dimakan.
// Kepribadian gerak ENERGETIC (MOTION.md, Tahap 5): 100-250 ms per
// gerak, ease-out-expo, overshoot 15-30% di pop.
// ATURAN KEJELASAN GERAK (bill 1 Des 2026, MENGIKAT): setiap gerakan
// JELAS dan bermaksud, langsung kebaca penonton pertama kali. Jalan =
// kaki naik-turun bergantian DAN badan maju jelas. Menebang = kapak
// naik lalu ayun ke bawah + serpihan terlempar. Snap ekspresi =
// mata/mulut berubah seketika dan besar. Prop = arah + tujuan
// kelihatan. LARANGAN KERAS: TIDAK ADA sin(local*...) bebas pada
// badan atau kepala; kepala hanya menoleh ke arah yang jelas; TIDAK
// ADA loop kedip idle; TIDAK ADA pointPump osilasi.
// KAMERA GLIDING 90% (bill 4 Des 2026, skill cartoon_3d_short):
// tiap shot kamera bergerak pelan dan halus sepanjang shot
// (smootherstep dolly-in + pan kecil bermaksud), bukan locked-off.
// S1 hook tetap punch cepat 1 -> 1.16 dalam 10 f lalu creep pelan;
// S11 twist push-in 1.02 -> 1.08. Zoom dijaga 1.02-1.19, pan maks
// 16 px supaya tepi frame tetap tertutup dan tidak ada kepala/prop
// terpotong. ADEGAN JALAN KAKI (S7, S8): panX = 0, kamera JANGAN
// drift kiri-kanan. Detail per-shot ada di tabel CAMS di Video50.tsx.
// MULUT: tidak ada dialog; mulut bentuk tetap sesuai ekspresi, tidak
// pernah bergerak mengikuti narasi. TIDAK ADA prop speaking.
// VISUAL (bill 4 Des 2026, VISUAL-COMPARISON.md): HAPUS Parapet /
// pita gelap dasar frame. Foreground organik (semak pinus bersalju,
// batang kayu, tumpukan gelondongan, tunggul). Salju TERANG, langit
// biru es dingin, aksen oranye hangat (flanel, lentera, api unggun).
// TIDAK ADA kotak hitam / bidang gelap polos di frame mana pun.
// Palet komplementer KONSISTEN: biru es/salju lawan oranye hangat.
// Motif berulang: BERUANG HITAM (S5 insiden -> S11 twist) + BATANG
// PINUS PUTIH (S1 hutan -> S4 gelondongan -> S12 hutan yang dibagi).
// Tokoh 45-55% tinggi frame, kepala besar, utuh di frame.

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  beat: 1 | 2 | 3;
  location: "Forest" | "Map" | "Photo";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 262, beat: 1, location: "Forest", shot: "Hook: hutan pinus bersalju, Yankee memanggul kapak di depan pinus putih besar + tumpukan gelondongan; kata besar 1839", camera: "Gliding: punch 1->1.16 (10 f) lalu creep 1.16->1.185 + pan naik 12 px", keyAction: "Hook: negaramu hampir berperang gara-gara pohon di 1839; label '1839, AROOSTOOK FOREST'" },
  { scene: 2, line: 2, startFrame: 263, endFrame: 410, beat: 1, location: "Forest", shot: "Scroll traktat 1783 di atas tunggul pinus, dua penebang menunjuk bukit berkabut; kata besar HIGHLANDS", camera: "Gliding: dolly 1.02->1.06 + pan kanan 10 px ke arah bukit", keyAction: "1783, traktat menggambar perbatasan dengan satu kata kabur: highlands; label '1783, TREATY OF PARIS'" },
  { scene: 3, line: 3, startFrame: 411, endFrame: 544, beat: 1, location: "Forest", shot: "Yankee vs Brit berhadapan di seberang pinus putih yang sama, kapak di tangan; kata besar SAME FOREST", camera: "Gliding: dolly 1.02->1.07 + pan kanan 8 px mengikuti pinus", keyAction: "Tidak ada yang tahu bukit mana yang dimaksud, jadi kedua pihak mengklaim hutan pinus yang sama; label 'WINTER 1838, AROOSTOOK FOREST'" },
  { scene: 4, line: 4, startFrame: 545, endFrame: 667, beat: 1, location: "Forest", shot: "Yankee menebang pinus putih (kapak naik lalu ayun, serpihan terlempar), gelondongan + tiang kapal di belakang; kata besar WARSHIP MASTS", camera: "Gliding: dolly 1.02->1.07 + pan kanan 10 px mengikuti ayunan kapak", keyAction: "Pinus putih jadi tiang kapal perang. Kedua pihak menebang pohon yang sama; label 'WINTER 1838, AROOSTOOK FOREST'" },
  { scene: 5, line: 5, startFrame: 668, endFrame: 835, beat: 2, location: "Forest", shot: "Desember 1838: dua kelompok penebang bersenjata berhadapan, BERUANG HITAM menyerang dari semak; kata besar A BEAR", camera: "Gliding: dolly 1.02->1.08 ke beruang di tengah (tanpa pan lateral)", keyAction: "Penebang bersenjata berhadapan soal kayu curian. Beruang menyerang; label 'DECEMBER 1838, CARIBOU'" },
  { scene: 6, line: 6, startFrame: 836, endFrame: 998, beat: 2, location: "Forest", shot: "Brit menembak beruang (muzzle flash), Amerika menembak balik dan meleset (peluru ke salju); kata besar THEY MISSED", camera: "Gliding: dolly 1.02->1.06 ke arah tembakan (tanpa pan lateral)", keyAction: "Pihak Inggris menembak beruang. Amerika mengira merekalah yang ditembaki dan menembak balik. Mereka meleset; label 'DECEMBER 1838, CARIBOU'" },
  { scene: 7, line: 7, startFrame: 999, endFrame: 1145, beat: 2, location: "Forest", shot: "McIntire diseret dalam rantai oleh Brit, milisi Maine berbaris di belakang; kata besar 10,000", camera: "Gliding: dolly 1.02->1.06, TANPA pan lateral (adegan jalan kaki)", keyAction: "Agen tanah Maine diseret dalam rantai. Maine mengirim 10.000 tentara ke utara; label 'FEBRUARY 1839, MAINE'" },
  { scene: 8, line: 8, startFrame: 1146, endFrame: 1342, beat: 3, location: "Forest", shot: "Kolom milisi berbaris di salju + bendera AS 26 bintang, benteng kayu di kejauhan; kata besar 50,000", camera: "Gliding: dolly 1.02->1.07, TANPA pan lateral (adegan jalan kaki)", keyAction: "Kongres mengesahkan 50.000 tentara dan sepuluh juta dolar. Inggris berbaris dari Quebec. Perang tampak pasti; label 'SPRING 1839'" },
  { scene: 9, line: 9, startFrame: 1343, endFrame: 1499, beat: 3, location: "Map", shot: "Shot peta digambar: Maine + New Brunswick + Sungai St. John, garis klaim merah AS / biru Inggris + garis akhir 1842 + angka 7,015 / 5,012 mil²; kata besar TRUCE", camera: "Gliding: dolly 1.02->1.08 + pan ke wilayah sengketa (16,14)", keyAction: "Peta: Scott merundingkan gencatan dengan Harvey; label 'MARCH 1839'" },
  { scene: 10, line: 10, startFrame: 1500, endFrame: 1623, beat: 3, location: "Photo", shot: "Frame foto asli (PUBLIC DOMAIN, Wikimedia Commons): peta klaim perbatasan MaineBoundaryDispute.jpg; label jujur 'BOUNDARY CLAIMS MAP / Blue line: British proposal / Red line: American proposal / Map: Public Domain, Wikimedia Commons'", camera: "Gliding: dolly sangat pelan 1.02->1.05 ke peta (tanpa pan)", keyAction: "Bukti sezaman: peta klaim perbatasan (bukan foto peristiwa — tidak ada foto dari 1839); label '1842, WASHINGTON, D.C.'" },
  { scene: 11, line: 10, startFrame: 1624, endFrame: 1720, beat: 3, location: "Forest", shot: "Api unggun di kamp: beruang + panci kacang + Yankee tertawa; teks twist 'THE ONLY CASUALTY / OF THE SHOOTING / WAS A BEAR.'", camera: "Gliding: dolly 1.02->1.08 + pan kiri 10 px (api unggun aman)", keyAction: "Twist penutup: satu-satunya korban tembakan adalah beruang; julukan Pork and Beans War diciptakan 1947; label '1842, WASHINGTON, D.C.'" },
  { scene: 12, line: 10, startFrame: 1721, endFrame: 1799, beat: 3, location: "Forest", shot: "End card: beruang + pinus putih + bendera AS 26 bintang + Union Jack + 'History Rush' + judul 'America and Britain Almost Went to War. Over Trees.'", camera: "Gliding: dolly 1.02->1.06 + naik 6 px (tanpa pan lateral)", keyAction: "End card History Rush" },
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
  { scene: 1, text: "1839, AROOSTOOK FOREST" },
  { scene: 2, text: "1783, TREATY OF PARIS" },
  { scene: 3, text: "WINTER 1838, AROOSTOOK FOREST" },
  { scene: 4, text: "WINTER 1838, AROOSTOOK FOREST" },
  { scene: 5, text: "DECEMBER 1838, CARIBOU" },
  { scene: 6, text: "DECEMBER 1838, CARIBOU" },
  { scene: 7, text: "FEBRUARY 1839, MAINE" },
  { scene: 8, text: "SPRING 1839, AROOSTOOK" },
  { scene: 9, text: "MARCH 1839" },
  { scene: 10, text: "1842, WASHINGTON, D.C." },
  { scene: 11, text: "1842, WASHINGTON, D.C." },
  { scene: 12, text: "" },
];

/** Jendela peta Aroostook (S9 = adegan peta penuh, L9). */
export const MAP_A = 1343;
export const MAP_B = 1500;

/** Frame foto peta PD mulai tampil (S10 = adegan foto, di dalam L10). */
export const PHOTO_A = 1500;
