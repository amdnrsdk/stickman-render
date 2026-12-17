// story.ts — SHOT PLAN Video56 Nika Riot (History Rush #30).
// 12 adegan (S1 L1 hook balapan, S2 L2 dua faksi, S3 L3 perancah
// patah, S4 L4 balapan ke-22, S5 L5 peta, S6 L6a kota terbakar,
// S7 L6b Hypatius, S8 L7 Theodora menolak, S9 L8 jebakan,
// S10 L9 pembantaian, S11 L10a frame foto PD obelisk,
// S12 L10b Hagia Sophia baru), 3 beat (NIKA / A NEW EMPEROR /
// THE EMPEROR STAYED), 2 lokasi (Hippodrome + Konstantinopel /
// Hagia Sophia baru).
// Timing adegan = MOTION.md (patokan 1800 frame @30 fps) yang
// mengikuti timing VO FINAL WhisperX (audio/TIMING.md, md5 mix
// 04f523ef19a78107e0b698d4c9020346, 60,000 dtk, -15,0 LUFS;
// karaoke.ts + captions.ts VERBATIM, disalin identik):
// L1 0.07-6.33 (f2-190), L2 7.58-12.64 (f227-379),
// L3 13.66-19.3 (f410-579), L4 20.2-26.03 (f606-781),
// L5 27.58-31.74 (f827-952), L6 32.68-38.16 (f980-1145),
// L7 39.15-42.35 (f1175-1271), L8 43.59-48.41 (f1308-1452),
// L9 49.35-52.65 (f1481-1580), L10 54.4-59.89 (f1632-1797).
// S1 210 f menampung hook L1 (190 f) + jeda; S11 foto 100 f dan
// S12 gereja baru 83 f menumpang ekor L10 (f1632-1797) seperti
// pola #27/#28/#29.
// KOREKSI FAKTA (mengikat, dari RESEARCH-BRIEF.md + SCRIPT.md):
// - JANGAN jadikan "Royalty is a fine burial shroud" kutipan di
//   teks layar/caption; naskah memakai PARAFRASE (Theodora menolak
//   lari). S8 divisualkan lewat pose Theodora menghalangi pintu,
//   TANPA teks kutipan.
// - L9/S10: kata "About" sebelum 30,000 WAJIB ada dan terbaca
//   jelas ("ABOUT 30,000") — angka Procopius, bukan hitungan pasti.
// - S03: tampilkan perancah PATAH + dua orang SELAMAT, JANGAN
//   eksekusi berhasil / orang tergantung.
// - S10: TANPA darah/mayat eksplisit; arena tertutup + layar
//   meredup. Nada serius dan hormat.
// - L5 "Nearly half of Constantinople" — kata "Nearly" WAJIB
//   dipertahankan (ada di VO + karaoke).
// - Nama dua terpidana TIDAK tercatat — naskah tidak memberi nama;
//   visual juga tidak.
// - Justinian TIDAK benar-benar kabur — hanya bersiap (readied his
//   ships). Visual S8: kapal di pelabuhan, bukan kapal berlayar.
// PETA (S5, L5): peta Konstantinopel DIGAMBAR ULANG DARI KODE —
// Hippodrome — Great Palace — Hagia Sophia — Forum of Constantine
// — Praetorium; api menyebar Praetorium -> Chalke -> Senate ->
// Hagia Sophia. GARIS PETA TIDAK MENABRAK TEKS LABEL: label kota
// di ruang kosong, garis rute di jalur sendiri (pelajaran #28).
// FOTO PD (S11, L10b): dua obelisk Hippodrome, foto Guillaume
// Berggren abad ke-19, CC0, 1024x812, md5
// 685bed32c5674ec8f08483d3213e37f8. File
// photo/hippodrome-obelisks-berggren-cc0.jpg disalin identik ke
// studio/public/hippodrome-obelisks-berggren-cc0.jpg, dimuat via
// staticFile seperti v55. Caption jujur di layar: "THE OBELISKS OF
// THE HIPPODROME — STILL STANDING TODAY, ISTANBUL" + sub-caption
// "PHOTOGRAPHED IN THE 1800s. THESE OBELISKS STOOD ON THE TRACK
// IN 532."
// Naskah VO (script/SCRIPT.md, 10 baris, 164 kata, hook 92 STRONG):
// L1 "Your team shouted "Nika" in 532, and your emperor almost
// fled. Before it ended, 30,000 were dead. But why?"; L2 Blues vs
// Greens; L3 10 Jan dua pria selamat dari tiang gantungan; L4 13
// Jan balapan ke-22, teriakan "Nika" bersama ("Win!"); L5 kota
// terbakar, hampir setengah Konstantinopel, termasuk Hagia Sophia;
// L6 tiga menteri dipecat, massa menobatkan Hypatius; L7 Justinian
// siapkan kapal, Theodora menolak; L8 Narses menyuap Blues dengan
// emas, prajurit menutup Hippodrome; L9 About 30,000 tewas di arena;
// L10 Justinian memerintah 33 tahun lagi, Hagia Sophia dibangun
// ulang, gereja yang dibakar masih berdiri.
// NADA: SERIUS dengan hormat — ini pembantaian ~30.000 orang, bukan
// bahan tertawaan (S10 serius, TANPA overshoot, TANPA tawa).
// Kepribadian gerak WRY BRISK (MOTION.md): ease-out-expo, masuk
// 200-350 ms, overshoot 5-10% hanya untuk kata beat/angka, TANPA
// overshoot di S6/S10.
// ATURAN KEJELASAN GERAK (bill 1 Des 2026, MENGIKAT): setiap gerakan
// JELAS dan bermaksud. Jalan = kaki naik-turun bergantian DAN badan
// maju jelas. Snap ekspresi = mata/mulut berubah seketika dan besar.
// Prop = arah + tujuan kelihatan. LARANGAN KERAS: TIDAK ADA
// sin(local*...) bebas pada badan atau kepala; kepala hanya menoleh
// ke arah yang jelas; TIDAK ADA loop kedip idle; TIDAK ADA pointPump.
// KAMERA GLIDING 90% (bill 4 Des 2026): tiap shot kamera bergerak
// pelan dan halus sepanjang shot (smootherstep dolly-in + pan kecil
// bermaksud), bukan locked-off. S1 hook punch cepat 1->1.16 dalam
// 10 f lalu creep pelan; S11 twist push-in 1.02->1.08. Zoom dijaga
// 1.02-1.19 dan pan maks 16 px supaya tepi frame tetap tertutup dan
// kepala/prop tidak terpotong. ADEGAN JALAN KAKI (S6 lari, S9 keluar
// arena): panX = 0, kamera JANGAN drift kiri-kanan.
// ATURAN KAKI (#28, WAJIB): kaki SEMUA karakter HARUS menapak
// tanah/lantai di SETIAP shot — tidak ada kaki melayang, tidak ada
// kaki di atas tiang/tembok/prop. Prop foreground 2D dijauhkan dari
// posisi kaki karakter. Cek tiap still.
// MULUT: tidak ada dialog; mulut bentuk tetap sesuai ekspresi, tidak
// pernah bergerak mengikuti narasi. TIDAK ADA prop speaking.
// VISUAL (bill 4 Des 2026): TIDAK ADA Parapet / pita gelap dasar
// frame. Foreground organik. TIDAK ADA kotak hitam / bidang gelap
// polos di frame mana pun.
// Palet komplementer KONSISTEN: BIRU Blues #1F4E9C lawan HIJAU
// Greens #1E7A46, aksen UNGU kekaisaran #6B2D8F untuk
// Justinian/Theodora. Siang cerah ramai (balapan) -> merah-oranye
// api (kebakaran) -> gelap dingin (jebakan di arena) -> cahaya emas
// hangat (Hagia Sophia baru).
// Motif berulang: OBELISK HIPPODROME (S1 saat balapan -> S6 di
// tengah api -> S11 foto obelisk yang sama masih berdiri -> S12 di
// depan Hagia Sophia baru), makin besar tiap muncul.
// Tokoh 45-55% tinggi frame, kepala besar, utuh di frame.
// ADEGAN SENSITIF: pembantaian S10 TANPA gore/darah/mayat dekat —
// hanya pasukan maju, massa berdesak ke tengah, asap menebal, layar
// meredup. Korban disampaikan lewat kata beat "ABOUT 30,000" +
// arena tertutup, bukan mayat grafis.

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  beat: 1 | 2 | 3;
  location: "Hippodrome" | "Map" | "City" | "Palace" | "HagiaSophia";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 209, beat: 1, location: "Hippodrome", shot: "Hook: Hippodrome penuh, quadriga 4 kuda melesat mengelilingi spina; obelisk Theodosius utuh di tengah; tribun biru vs hijau; kata besar NIKA", camera: "Gliding: punch 1->1.16 (10 f) lalu creep 1.16->1.185 + pan naik 12 px mengikuti kereta ke obelisk", keyAction: "Hook: balapan + obelisk; label '532 — CONSTANTINOPLE'; kuda gallop kaki menapak, debu mengepul" },
  { scene: 2, line: 2, startFrame: 209, endFrame: 385, beat: 1, location: "Hippodrome", shot: "Tribun: kiri massa Blues (biru), kanan massa Greens (hijau), saling menunjuk dan meneriaki; dua pemimpin faksi di depan barisannya; kata NIKA kecil di atas", camera: "Gliding: dolly 1.02->1.07 + pan kanan 8 px", keyAction: "Blues vs Greens: kedua kubu melambaikan syal berlawanan arah; pemimpin menunjuk + snap marah" },
  { scene: 3, line: 3, startFrame: 385, endFrame: 605, beat: 1, location: "City", shot: "Tiang gantungan kayu: perancah PATAH, dua pria (biru + hijau) jatuh hidup ke tanah; biarawan menarik mereka ke pintu gereja St. Laurence; pasukan prefek berjaga; label '10 JANUARY 532'", camera: "Gliding: dolly 1.02->1.07 maju ke tiang gantungan (tanpa pan lateral)", keyAction: "Perancah patah + dua orang SELAMAT (duduk, snap kaget); JANGAN eksekusi berhasil / orang tergantung; pintu gereja terbuka, cahaya dari dalam" },
  { scene: 4, line: 4, startFrame: 605, endFrame: 803, beat: 1, location: "Hippodrome", shot: "Balapan ke-22: tribun yang tadinya bermusuhan berdiri BERSAMA, kedua kubu mengangkat tangan serentak; Justinian di kathisma menoleh kaget; kata besar NIKA; label '13 JANUARY 532 — HIPPODROME'", camera: "Gliding: dolly 1.02->1.08 naik mengikuti tangan terangkat (tanpa pan)", keyAction: "Teriakan bersatu divisualkan lewat gerakan + teks NIKA, bukan mulut bergerak; kereta di lintasan melambat dan berhenti" },
  { scene: 5, line: 5, startFrame: 803, endFrame: 957, beat: 2, location: "Map", shot: "Shot peta: peta Konstantinopel digambar dari kode (Hippodrome — Great Palace — Hagia Sophia — Forum of Constantine — Praetorium; api menyebar Praetorium -> Chalke -> Senate -> Hagia Sophia)", camera: "Gliding: dolly sangat pelan 1.02->1.05 ke peta (tanpa pan)", keyAction: "Api menyala satu per satu mengikuti rute; garis peta TIDAK menabrak teks label; label di ruang kosong" },
  { scene: 6, line: 6, startFrame: 957, endFrame: 1056, beat: 2, location: "City", shot: "Malam, Konstantinopel terbakar: api merah-oranye, asap tebal; Hagia Sophia lama dilalap api; orang lari membawa barang; obelisk di Hippodrome di tengah kobaran api di latar jauh", camera: "Gliding: dolly 1.02->1.07 menyamping mengikuti kobaran api, TANPA pan lateral (adegan lari)", keyAction: "Api berkedip + asap naik membesar; orang berlari walk cycle kanan-kiri, kaki menapak; puing jatuh; TANPA gore" },
  { scene: 7, line: 6, startFrame: 1056, endFrame: 1155, beat: 2, location: "Hippodrome", shot: "Hypatius — pria tua berjanggut, jubah ungu — didudukkan di kathisma, rantai emas, wajah ketakutan; massa Greens bersorak; istrinya Mary menahan tangannya; label 'HYPATIUS'; kata besar A NEW EMPEROR", camera: "Gliding: dolly 1.02->1.08 naik ke kathisma (tanpa pan)", keyAction: "Hypatius korban yang diseret, BUKAN perebut takhta ambisius; didudukkan bertahap, badan miring, tangan menahan" },
  { scene: 8, line: 7, startFrame: 1155, endFrame: 1276, beat: 2, location: "Palace", shot: "Ruang dewan istana, malam: Justinian (ungu) menunjuk kapal di pelabuhan dari jendela; penasihat menunduk; Theodora (ungu, mahkota) BERDIRI TEGAK di depan pintu, tangan terentang menghalangi jalan; kata A NEW EMPEROR kecil", camera: "Gliding: dolly 1.02->1.07 mendekat ke Theodora (tanpa pan)", keyAction: "TIDAK ADA teks kutipan di layar; keputusan divisualkan lewat pose, bukan kata-kata; obor berkedip" },
  { scene: 9, line: 8, startFrame: 1276, endFrame: 1485, beat: 3, location: "Hippodrome", shot: "Narses (sendirian, tanpa senjata) membagikan koin emas ke pemimpin Blues; Blues bangkit dan KELUAR dari arena; Belisarius dan Mundus menutup kedua gerbang; label '18 JANUARY 532'", camera: "Gliding: dolly 1.02->1.07 mengikuti Narses, TANPA pan lateral (adegan jalan keluar)", keyAction: "Koin emas berpindah tangan, berkilau; Blues berjalan keluar walk cycle jelas; gerbang menutup bertahap dari dua sisi" },
  { scene: 10, line: 9, startFrame: 1485, endFrame: 1617, beat: 3, location: "Hippodrome", shot: "Hippodrome gelap dingin: pasukan menyerbu dari dua gerbang; massa terjebak berdesakan ke tengah; asap menebal, layar meredup; kata besar ABOUT 30,000 di akhir shot", camera: "Gliding: dolly mundur 1.02->1.06 mengikuti pasukan maju, TANPA pan lateral", keyAction: "TANPA darah/mayat eksplisit; arena tertutup + pasukan maju + massa terjebak, lalu layar meredup; nada serius dan hormat" },
  { scene: 11, line: 10, startFrame: 1617, endFrame: 1717, beat: 3, location: "Hippodrome", shot: "FRAME FOTO PD: foto CC0 Berggren abad ke-19, dua obelisk Hippodrome, full-frame + caption jujur; kata THE EMPEROR STAYED kecil di atas foto", camera: "Gliding: slow push-in 1.02->1.08 (tanpa pan)", keyAction: "Foto asli domain publik; caption 'THE OBELISKS OF THE HIPPODROME — STILL STANDING TODAY, ISTANBUL'; tidak ada karakter" },
  { scene: 12, line: 10, startFrame: 1717, endFrame: 1800, beat: 3, location: "HagiaSophia", shot: "Hagia Sophia baru menjulang di pagi emas, kubah besar, cahaya hangat, burung beterbangan; obelisk Hippodrome di depan gereja; teks penutup 'THE CHURCH THEY BURNED STILL STANDS.'; kata THE EMPEROR STAYED", camera: "Gliding: dolly 1.02->1.08 naik menyusuri kubah (tanpa pan)", keyAction: "Twist akhir: obelisk yang sama seperti S01 — lingkaran visual tertutup; kubah lengkap di frame, tidak terpotong" },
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
  { scene: 1, text: "532 — CONSTANTINOPLE" },
  { scene: 2, text: "" },
  { scene: 3, text: "10 JANUARY 532" },
  { scene: 4, text: "13 JANUARY 532 — HIPPODROME" },
  { scene: 5, text: "" },
  { scene: 6, text: "" },
  { scene: 7, text: "HYPATIUS" },
  { scene: 8, text: "" },
  { scene: 9, text: "18 JANUARY 532" },
  { scene: 10, text: "" },
  { scene: 11, text: "" },
  { scene: 12, text: "" },
];

/** Jendela peta (S5 = adegan peta penuh, L5). */
export const MAP_A = 803;
export const MAP_B = 957;
