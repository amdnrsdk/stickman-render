// story.ts — SHOT PLAN Video29 Defenestration of Prague (History Rush #18).
// 12 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7, S8 L8 peta,
// S9 L9 montase, S10 L9 foto Merian, S11 L10 jendela kosong, S12 end card),
// 3 beat, 2 lokasi (Kastil Praha + Eropa).
// Timing adegan = onset TERUKUR WhisperX (audio/TIMING.md — v2, 29 Nov 2026:
// L1 0.86-4.93, L2 6.17-12.39, L3 12.91-19.90, L4 20.20-25.66, L5 26.64-28.86,
// L6 30.07-34.05, L7 35.47-38.55, L8 39.81-44.96, L9 46.24-52.24,
// L10 53.44-57.48; mix v2 md5 ee27557d01f0ede8f95b90751e5ec617).
// v2 hanya mengubah L3 (rekam ulang nama Ceko dengan ejaan fonetik);
// baris lain identik dengan v1 (mix v1 md5 ac33f4e8852be4ecf8fc9c9154d5c3bc).
// MAP_A/MAP_B = 1290-1385 (di dalam S8, L8: peta Bohemia di Kekaisaran Romawi
// Suci + Eropa).
// PHOTO_A = 1494 (S10 = frame ukiran Merian; di dalam L9).
// Naskah VO TIDAK BOLEH diubah (SCRIPT.md, 152 kata, 10 baris).
// Fakta terverifikasi di RESEARCH-BRIEF.md: 23 Mei 1618, Kastil Praha
// (Bohemian Chancellery); dilempar dua regent Katolik Jaroslav Borita von
// Martinice dan Vilem Slavata + sekretaris Philip Fabricius — TIGA orang,
// bukan dua; dipimpin Count Heinrich Matthias von Thurn; jatuh 21 meter
// (~70 kaki); ketiganya selamat; Katolik bilang malaikat menangkap mereka,
// Protestan bilang mendarat di tumpukan kotoran — KEDUANYA KLAIM, bukan
// fakta; hasil: pemberontakan Bohemia jadi Perang Tiga Puluh Tahun
// (1618-1648); korban hanya disebut "millions", tanpa angka pasti.
// TIDAK dipakai: dialog/quote karangan, angka korban pasti, klaim malaikat
// atau kotoran sebagai fakta.
// NADA: serius dengan satu momen absurd yang dibiarkan bicara sendiri.
// Kepribadian gerak PREMIUM penuh (MOTION.md, Tahap 5, 29 Nov 2026):
// cubic-bezier(0.4,0,0.2,1), 350-600 ms, overshoot 0%. Cerita perang
// dengan akhir muram tidak boleh memantul. Catatan lama "ENERGETIC +
// momen PREMIUM di L5" DITIMPA oleh MOTION.md — bukan lagi berlaku.
// Jatuh = ease-in gravitasi lalu berhenti keras tanpa pantulan.
// KAMERA (aturan kamera bill 28 Nov, desain.md): LOCKED-OFF statis;
// framing berubah lewat hard cut; hanya 2 push-in per video (cepat di
// hook S1, lambat ke jendela S11); tidak ada pan/tilt/tracking.
// MULUT: tidak ada dialog; mulut bentuk tetap sesuai ekspresi, tidak
// pernah bergerak mengikuti narasi. TIDAK ADA prop speaking.

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  beat: 1 | 2 | 3;
  location: "Castle" | "Courtyard" | "Bohemia" | "Europe" | "Map" | "Engraving";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 182, beat: 1, location: "Castle", shot: "Hook: jendela kastil malam, tiga siluet jatuh dari ambang, bulan + atap Praha di belakang; kata besar OUT THE WINDOW", camera: "Locked-off + fast push-in hook (1 -> 1.16)", keyAction: "Hook: tiga orang dilempar dari jendela. Itu memulai perang tiga puluh tahun; label 'May 23, 1618, Prague Castle'" },
  { scene: 2, line: 2, startFrame: 183, endFrame: 386, beat: 1, location: "Castle", shot: "Kastil Praha siang: tembok + menara + katedral St Vitus, para lord Protestan berbaris ke gerbang; kata besar PRAGUE 1618", camera: "Locked-off", keyAction: "Mei 1618, Praha. Para lord Protestan Bohemia sudah muak diperintah Wina Katolik; label 'May 1618, Prague, Bohemia'" },
  { scene: 3, line: 3, startFrame: 387, endFrame: 597, beat: 1, location: "Castle", shot: "Ruang sidang: dua regent diseret ke jendela oleh para lord, obor di dinding, karpet merah; pill MARTINICE / SLAVATA", camera: "Locked-off", keyAction: "Mereka menyerbu Kastil Praha dan menyeret dua regent kerajaan ke jendela: Jaroslav Martinice dan Vilem Slavata; label 'May 23, 1618, Prague Castle'" },
  { scene: 4, line: 4, startFrame: 598, endFrame: 769, beat: 1, location: "Castle", shot: "Lemparan: tiga orang jatuh 21 meter dari jendela, jatuh searah putaran, tinggi akhir beda; kata besar 21 METRES", camera: "Locked-off", keyAction: "Lalu mereka melempar ketiganya. Dua puluh satu meter ke bawah. Sekretaris mereka, Philip Fabricius, menyusul; label 'May 23, 1618, Prague Castle'" },
  { scene: 5, line: 5, startFrame: 770, endFrame: 892, beat: 1, location: "Courtyard", shot: "Ketiganya berdiri di bawah di halaman kastil, kerumunan terdiam kaget; kata besar THEY LIVED", camera: "Locked-off", keyAction: "Ketiganya seharusnya mati. Ketiganya selamat; label 'May 23, 1618, Prague Castle'" },
  { scene: 6, line: 6, startFrame: 893, endFrame: 1085, beat: 1, location: "Courtyard", shot: "Split dua klaim: kiri malaikat bersayap di awan emas, kanan tumpukan kotoran dengan lalat; kata besar ANGELS? / DUNG?", camera: "Locked-off", keyAction: "Katolik bilang malaikat menangkap mereka. Protestan bilang mereka mendarat di tumpukan kotoran — keduanya KLAIM; label 'Two claims, 1618'" },
  { scene: 7, line: 7, startFrame: 1086, endFrame: 1185, beat: 2, location: "Bohemia", shot: "Pemberontakan: panji Bohemia (putih-merah + mahkota) diangkat tinggi, kerumunan mengangkat tangan; kata besar BOHEMIA RISES", camera: "Locked-off", keyAction: "Bagaimanapun, para lelaki itu pergi. Dan Bohemia bangkit memberontak; label '1618, Bohemia'" },
  { scene: 8, line: 8, startFrame: 1186, endFrame: 1385, beat: 2, location: "Map", shot: "Tentara berbaris dengan tombak + shot peta Bohemia/Eropa f1290-1385; kata besar WAR SPREADS", camera: "Locked-off", keyAction: "Kaisar mengirim tentara untuk menghancurkan mereka. Eropa Protestan mengirim bantuan. Eropa Katolik mengirim lebih banyak; label '1618-1620, Europe'" },
  { scene: 9, line: 9, startFrame: 1386, endFrame: 1493, beat: 3, location: "Europe", shot: "Montase perang: desa terbakar, asap, tentara siluet di senja gelap; kata besar THIRTY YEARS", camera: "Locked-off", keyAction: "Yang berawal sebagai pertikaian agama satu kerajaan menjadi perang yang menelan satu benua. Tiga puluh tahun lamanya; label '1618-1648, Europe'" },
  { scene: 10, line: 9, startFrame: 1494, endFrame: 1599, beat: 3, location: "Engraving", shot: "Frame ukiran Merian (domain publik): ruang sidang, para pria diseret ke jendela kanan; label jujur 'Engraving of the defenestration, 1618'", camera: "Locked-off", keyAction: "Bukti sezaman: ukiran Matthaus Merian tentang defenestrasi, 1618; label 'Engraving of the defenestration, 1618'" },
  { scene: 11, line: 10, startFrame: 1600, endFrame: 1724, beat: 3, location: "Castle", shot: "Jendela kosong lagi di malam hari, gagak di ambang, teks 'THREE MEN FELL. MILLIONS DID NOT.'", camera: "Locked-off + slow push-in ke jendela (1 -> 1.08)", keyAction: "Twist penutup loop kembali ke hook: tiga orang jatuh dari jendela dan hidup. Jutaan tidak selamat dari perang yang dimulai kejatuhan mereka; label '1618-1648'" },
  { scene: 12, line: 10, startFrame: 1725, endFrame: 1800, beat: 3, location: "Castle", shot: "End card: jendela kecil + 'History Rush' + judul 'A War Started by Throwing People Out a Window'", camera: "Locked-off", keyAction: "End card History Rush" },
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
  { scene: 1, text: "May 23, 1618, Prague Castle" },
  { scene: 2, text: "May 1618, Prague, Bohemia" },
  { scene: 3, text: "May 23, 1618, Prague Castle" },
  { scene: 4, text: "May 23, 1618, Prague Castle" },
  { scene: 5, text: "May 23, 1618, Prague Castle" },
  { scene: 6, text: "Two claims, 1618" },
  { scene: 7, text: "1618, Bohemia" },
  { scene: 8, text: "1618-1620, Europe" },
  { scene: 9, text: "1618-1648, Europe" },
  { scene: 10, text: "Engraving of the defenestration, 1618" },
  { scene: 11, text: "1618-1648" },
  { scene: 12, text: "" },
];

/** Jendela peta Bohemia di Kekaisaran Romawi Suci + Eropa (di dalam adegan 8, L8). */
export const MAP_A = 1290;
export const MAP_B = 1385;

/** Frame ukiran Merian mulai tampil (S10 = adegan foto, di dalam L9). */
export const PHOTO_A = 1494;
