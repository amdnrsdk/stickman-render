// story.ts — SHOT PLAN Video49 335-Year War (History Rush #23).
// 12 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7,
// S8 L8, S9 L9 peta Scilly, S10 L9 foto potret Tromp, S11 L10 upacara
// damai 1986 + twist, S12 end card), 3 beat, 2 lokasi (Kepulauan
// Scilly / laut + pulau yang sama 1986).
// Timing adegan = onset TERUKUR WhisperX (audio/TIMING.md — 4 Des 2026,
// total ucapan 59,24 dtk, sangat padat; L10 berakhir 59,89 dtk, tidak ada
// ruang untuk memperpanjang shot):
// L1 0.09-9.55, L2 9.85-15.57, L3 15.68-20.62, L4 20.80-26.00,
// L5 26.24-31.69, L6 31.95-37.20, L7 37.42-42.78, L8 42.88-47.68,
// L9 47.86-53.95, L10 54.13-59.89.
// MAP_A/MAP_B = 1432-1521 (di dalam S9, L9: peta Scilly + Cornwall +
// Land's End; panah rute helikopter).
// PHOTO_A = 1521 (S10 = frame foto PD potret Tromp after Jan Lievens,
// abad ke-17; di dalam L9).
// Flag pelafalan (info saja, naskah TIDAK diubah): WhisperX tiny+small
// mendengar "Tromp" sebagai "Trump" dan "three hundred thirty-five"
// tidak utuh ("three 135" / "Three 35") — dilaporkan ke parent. 
// Naskah VO (script/SCRIPT.md, 10 baris, 165 kata, hook 91 STRONG):
// L1 hook "Your country was at war for 335 years..."; L4 "one letter
// says" = satu-satunya bukti deklarasi (framing alleged war, L10
// menegaskan sejarawan masih berdebat); L5 Belanda pulang tanpa
// menembak; L9 Huydecoper datang naik helikopter membawa scroll.
// Fakta terverifikasi di RESEARCH-BRIEF.md: Tromp tiba 30 Mar 1651,
// menuntut ganti rugi; perang (yang diduga) hanya kepada Scilly,
// bukan Inggris; Juni 1651 Blake memaksa Royalist menyerah; tidak ada
// perjanjian damai sampai 1986; Roy Duncan menulis ke kedutaan 1985;
// 17 Apr 1986 Huydecoper menyatakan damai di Scilly; 1986-1651=335;
// nol pertempuran, nol tembakan (Belanda-Scilly), nol korban.
// TIDAK dipakai: jumlah kapal Tromp (12 vs 13 bertentangan), kata
// "Kingdom" untuk Belanda 1651 (yang benar Dutch Republic).
// BENDERA 1651: oranye-putih-biru (Prinsenvlag), BUKAN merah-putih-
// biru modern.
// NADA: perang absurd yang tidak pernah terjadi, boleh ringan; twist
// akhir bisa dikutip: satu pertanyaan mengakhiri perang.
// Kepribadian gerak ENERGETIC (MOTION.md, Tahap 5): 100-250 ms per
// gerak, ease-out-expo, overshoot 15-30% di pop.
// ATURAN KEJELASAN GERAK (bill 1 Des 2026, MENGIKAT): setiap gerakan
// JELAS dan bermaksud, langsung kebaca penonton pertama kali. Jalan =
// kaki naik-turun bergantian DAN badan maju jelas. Menunjuk = lengan
// terangkat lurus ke arah yang jelas. Snap ekspresi = mata/mulut
// berubah seketika dan besar. Prop = arah + tujuan kelihatan.
// LARANGAN KERAS: TIDAK ADA sin(local*...) bebas pada badan atau
// kepala; kepala hanya menoleh ke arah yang jelas; TIDAK ADA loop
// kedip idle; TIDAK ADA pointPump osilasi.
// KAMERA GLIDING 90% (bill 4 Des 2026, skill cartoon_3d_short):
// tiap shot kamera bergerak pelan dan halus sepanjang shot
// (smootherstep dolly-in + pan kecil bermaksud), bukan locked-off.
// S1 hook tetap punch cepat 1 -> 1.16 dalam 10 f lalu creep pelan;
// S11 twist push-in 1.02 -> 1.08. Zoom dijaga 1.02-1.19, pan maks
// 16 px supaya tepi frame tetap tertutup dan tidak ada kepala/prop
// terpotong. Tidak ada adegan jalan kaki di video ini, jadi larangan
// drift lateral saat jalan tidak mengikat shot mana pun. Detail
// per-shot ada di tabel CAMS di Video49.tsx.
// MULUT: tidak ada dialog; mulut bentuk tetap sesuai ekspresi, tidak
// pernah bergerak mengikuti narasi. TIDAK ADA prop speaking.
// VISUAL (bill 4 Des 2026, VISUAL-COMPARISON.md): HAPUS Parapet /
// pita gelap dasar frame. Foreground organik ala v17 (semak, batu,
// pinus, rumput, batu pantai, gulungan tali, tong — berwarna,
// bertekstur). Tekstur tanah TERANG (pasir 200-255, rumput 175-225).
// Langit biru cerah, laut turquoise, pasir terang. TIDAK ADA kotak
// hitam / bidang gelap polos di frame mana pun. Palet komplementer
// KONSISTEN: biru laut lawan oranye Belanda. Motif berulang: SCROLL /
// GULUNGAN (S4 deklarasi -> S11 damai) + BENDERA oranye-putih-biru.
// Tokoh 45-55% tinggi frame, kepala besar, utuh di frame.

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  beat: 1 | 2 | 3;
  location: "Scilly" | "Map" | "Photo";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 287, beat: 1, location: "Scilly", shot: "Hook: pantai Scilly cerah, kapal Belanda di horizon berbendera oranye-putih-biru, Tromp di dek menunjuk ke pulau; kata besar 335 YEARS", camera: "Gliding: punch 1->1.16 (10 f) lalu creep 1.16->1.185 + pan naik 12 px", keyAction: "Hook: negaramu berperang 335 tahun dan tak ada yang memberitahu; label '1651, ISLES OF SCILLY'" },
  { scene: 2, line: 2, startFrame: 288, endFrame: 467, beat: 1, location: "Scilly", shot: "Skuadron Belanda berlayar mendekat, gugus pulau Scilly; kata besar 1651", camera: "Gliding: dolly 1.02->1.06 + pan kanan 10 px ke arah kapal", keyAction: "Maret 1651, laksamana Belanda berlayar ke Isles of Scilly; label 'MARCH 1651, ISLES OF SCILLY'" },
  { scene: 3, line: 3, startFrame: 468, endFrame: 618, beat: 1, location: "Scilly", shot: "Kapal Royalist merampas kapal dagang Belanda (grappling, peti muatan dipindah); kata besar SEIZED", camera: "Gliding: dolly 1.02->1.07 + pan kanan 8 px mengikuti peti", keyAction: "Kapal Royalist dari pulau merampas kapal dagang Belanda; Tromp menuntut bayaran; label 'MARCH 1651, ISLES OF SCILLY'" },
  { scene: 4, line: 4, startFrame: 619, endFrame: 780, beat: 1, location: "Scilly", shot: "Tromp di pantai Scilly menuntut bayaran, islander menggeleng, scroll di tangan Tromp (motif muncul pertama); kata besar WAR", camera: "Gliding: dolly 1.02->1.06 + pan kanan 14 px ke arah scroll", keyAction: "Jawabannya tidak, jadi satu surat bilang dia menyatakan perang. Bukan kepada Inggris. Hanya kepada pulau-pulau itu; label 'MARCH 1651, ISLES OF SCILLY'" },
  { scene: 5, line: 5, startFrame: 781, endFrame: 951, beat: 2, location: "Scilly", shot: "Armada Inggris Blake datang, Royalist menyerah (bendera putih), kapal Belanda pulang; kata besar NO SHOT", camera: "Gliding: dolly 1.02->1.06 ke bendera putih (tanpa pan lateral)", keyAction: "Berbulan kemudian armada Inggris memaksa Royalist menyerah; Belanda pulang tanpa menembak; label 'JUNE 1651, ISLES OF SCILLY'" },
  { scene: 6, line: 6, startFrame: 952, endFrame: 1116, beat: 2, location: "Scilly", shot: "Meja dengan kertas WAR + kalender tahun berjalan 1651->1700->1800->1900, debu; kata besar ON PAPER", camera: "Gliding: dolly 1.03->1.07 + turun 8 px ke arah meja", keyAction: "Tidak ada pertempuran. Tidak ada yang mati. Tidak ada damai ditandatangani, jadi di atas kertas perang terus berjalan; label 'ON PAPER'" },
  { scene: 7, line: 7, startFrame: 1117, endFrame: 1283, beat: 2, location: "Scilly", shot: "Pulau yang sama, musim/tahun berganti (siang cerah, daun gugur, salju tipis, kembali cerah); kata besar STILL ON", camera: "Gliding: dolly 1.02->1.07 ke islander (tanpa pan lateral)", keyAction: "Dekade jadi abad. Tiga ratus tiga puluh lima tahun berlalu. Perang masih berlangsung; label '1651 - 1986'" },
  { scene: 8, line: 8, startFrame: 1284, endFrame: 1431, beat: 3, location: "Scilly", shot: "1985, Roy Duncan di meja menulis surat, amplop terbang ke London; kata besar ONE QUESTION", camera: "Gliding: dolly 1.03->1.07 + naik-kanan mengikuti amplop", keyAction: "1985, sejarawan Roy Duncan menulis ke kedutaan Belanda: apakah kita masih berperang?; label '1985, ISLES OF SCILLY'" },
  { scene: 9, line: 9, startFrame: 1432, endFrame: 1520, beat: 3, location: "Map", shot: "Shot peta Scilly + Cornwall + Land's End, panah rute helikopter; kata besar PEACE", camera: "Gliding: dolly 1.02->1.08 + pan ke gugus Scilly (16,14)", keyAction: "Peta: 17 April 1986, duta besar Belanda terbang naik helikopter dengan scroll dan menyatakan damai; label 'APRIL 1986'" },
  { scene: 10, line: 9, startFrame: 1521, endFrame: 1618, beat: 3, location: "Photo", shot: "Frame foto asli (PUBLIC DOMAIN, Wikimedia Commons): potret Admiral Maarten Tromp after Jan Lievens, abad ke-17; label jujur 'ADMIRAL MAARTEN TROMP / Portrait after Jan Lievens, 17th century / Photo: Public Domain, Wikimedia Commons' + 'No photograph of the 1651 events exists.'", camera: "Gliding: dolly sangat pelan 1.02->1.05 ke potret (tanpa pan)", keyAction: "Bukti sezaman: potret Tromp (bukan foto peristiwa — tidak ada foto dari 1651); label 'APRIL 1986'" },
  { scene: 11, line: 10, startFrame: 1619, endFrame: 1720, beat: 3, location: "Scilly", shot: "Upacara 1986, duta besar Huydecoper dengan scroll di pulau, islanders, helikopter kecil; kata besar ONE LETTER + teks twist 'ONE LETTER IS THE ONLY PROOF. ONE QUESTION ENDED IT.'", camera: "Gliding: dolly 1.02->1.08 + pan kiri 10 px (helikopter aman)", keyAction: "Twist penutup: sejarawan masih berdebat apakah perang itu nyata; satu surat satu-satunya bukti; satu pertanyaan mengakhirinya; label '17 APRIL 1986, ISLES OF SCILLY'" },
  { scene: 12, line: 10, startFrame: 1721, endFrame: 1799, beat: 3, location: "Scilly", shot: "End card: scroll + bendera oranye-putih-biru + 'History Rush' + judul 'The War That Lasted 335 Years. Nobody Died.'", camera: "Gliding: dolly 1.02->1.06 + naik 6 px (tanpa pan lateral)", keyAction: "End card History Rush" },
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
  { scene: 1, text: "1651, ISLES OF SCILLY" },
  { scene: 2, text: "MARCH 1651, ISLES OF SCILLY" },
  { scene: 3, text: "MARCH 1651, ISLES OF SCILLY" },
  { scene: 4, text: "MARCH 1651, ISLES OF SCILLY" },
  { scene: 5, text: "JUNE 1651, ISLES OF SCILLY" },
  { scene: 6, text: "ON PAPER" },
  { scene: 7, text: "1651 - 1986" },
  { scene: 8, text: "1985, ISLES OF SCILLY" },
  { scene: 9, text: "APRIL 1986" },
  { scene: 10, text: "APRIL 1986" },
  { scene: 11, text: "17 APRIL 1986, ISLES OF SCILLY" },
  { scene: 12, text: "" },
];

/** Jendela peta Scilly (S9 = adegan peta penuh, L9). */
export const MAP_A = 1432;
export const MAP_B = 1521;

/** Frame foto potret Tromp mulai tampil (S10 = adegan foto, di dalam L9). */
export const PHOTO_A = 1521;
