// story.ts — SHOT PLAN Video24 Night Witches (History Rush #15).
// 9 adegan (S1 L1 hook, S2 L2, S3 L3, S4 L4, S5 L5, S6 L6, S7 L7 peta,
// S8 L8, S9 L9+L10 foto), 3 beat, 2 lokasi (lapangan terbang Soviet +
// kamp Jerman, keduanya di Front Timur).
// Timing adegan = onset TERUKUR WhisperX Tahap 7 (28 Nov 2026 — L1 0.06-4.21,
// L2 5.58-10.07, L3 12.00-17.93, L4 19.39-24.34, L5 25.46-30.50,
// L6 31.66-35.87, L7 37.25-43.31, L8 44.47-49.14, L9 50.84-55.23,
// L10 56.39-59.68; alignment per baris, mix v1).
// MAP_A/MAP_B = 1170-1290 (di dalam S7, L7: peta Front Timur).
// PHOTO_A = 1700 (di dalam S9, L10: foto grup resimen 1943 domain publik,
// Wikimedia Commons).
// Naskah VO TIDAK BOLEH diubah (SCRIPT.md, 159 kata, 10 baris).
// Fakta terverifikasi di RESEARCH.md: Resimen Pembom Malam ke-588,
// seluruhnya perempuan, dibentuk Marina Raskova (perintah 8 Okt 1941),
// misi tempur pertama Juni 1942, jadi Resimen Garda ke-46 "Taman" Feb 1943,
// komandan Yevdokiya Bershanskaya, bubar 15 Okt 1945; Po-2 (U-2) biplan
// kayu-kanvas desain 1927, latih/crop-duster, kru 2 perempuan (pilot
// depan, navigator belakang), 2 bom, ~60 mph bermuatan, tanpa radio,
// tanpa parasut (sampai 1944), satu-satunya bagian logam padat motor M-11,
// "peti mati bersayap", terlalu kecil untuk radar; taktik: matikan mesin,
// meluncur senyap, desir seperti sapu → Jerman menamai "Nachthexen";
// 8-18 sorti semalam, 30-50 menit tiap sorti; ~23.672 sorti, 28.676 jam
// terbang, 3.000+ ton bom; 261 bertugas, 32 gugur (termasuk Raskova,
// 4 Jan 1943); 23 Pahlawan Uni Soviet (terbanyak dari unit perempuan
// Soviet mana pun); pilot Jerman yang menembak jatuh satu Po-2 otomatis
// dapat Iron Cross. TIDAK dipakai: tonase bom 23.000 vs 3.000 (sumber
// bentrok); kecepatan 90 vs 60 mph (sumber bentrok); nama pilot individu;
// adegan/dialog/quote karangan apa pun.
// NADA: penuh kagum dan hormat (WWII, unit perempuan).
// Kepribadian gerak ENERGETIC untuk whoosh/bom, CALM untuk glide
// (MOTION Tahap 5): ease-out-expo cincin whoosh, ease-in bom jatuh,
// ease-in-out glide tanpa bobbing, baling-baling MATI di S4.
// KAMERA (aturan kamera bill 28 Nov, desain.md): LOCKED-OFF statis;
// framing berubah lewat hard cut; hanya 2 push-in per video (cepat di
// hook S1, lambat ke Po-2 S3); tidak ada pan/tilt/tracking.
// MULUT: tidak ada dialog; mulut bentuk tetap sesuai ekspresi, tidak
// pernah bergerak mengikuti narasi. TIDAK ADA prop speaking.

export type Shot = {
  scene: number;
  line: number;
  startFrame: number;
  endFrame: number;
  beat: 1 | 2 | 3;
  location: "Airfield" | "Camp" | "Map";
  shot: string;
  camera: string;
  keyAction: string;
};

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SHOTS: Shot[] = [
  { scene: 1, line: 1, startFrame: 0, endFrame: 166, beat: 1, location: "Camp", shot: "Langit malam: prajurit Jerman menengadah ketakutan, bulan pucat, Po-2 jauh melintas, cincin whoosh; kata besar NIGHT WITCHES", camera: "Locked-off + fast push-in hook (1 -> 1.18)", keyAction: "Hook: prajurit Jerman takut pada suara di kegelapan — desir sapu penyihir; label '1942-1945, Eastern Front'" },
  { scene: 2, line: 2, startFrame: 167, endFrame: 359, beat: 1, location: "Airfield", shot: "Lapangan terbang senja: dua pilot perempuan + Po-2 parkir, tenda, drum, windsock, meja peta + lentera; kata besar ALL WOMEN", camera: "Locked-off", keyAction: "Suara itu dari Night Witches: resimen pembom Soviet seluruhnya perempuan, terbang sejak 1942; label 'June 1942, Eastern Front'" },
  { scene: 3, line: 3, startFrame: 360, endFrame: 581, beat: 1, location: "Airfield", shot: "Close-up Po-2 kayu: serat kayu, dua bom di bawah sayap, baling-baling; kata besar WOODEN PLANE", camera: "Locked-off + slow push-in ke Po-2 (1 -> 1.08)", keyAction: "Pesawat mereka crop-duster kayu dari 1920-an. Dua bom. Tanpa parasut. Lebih lambat dari mobil; label '1942, Eastern Front'" },
  { scene: 4, line: 4, startFrame: 582, endFrame: 763, beat: 2, location: "Camp", shot: "Po-2 meluncur senyap di atas ladang gelap, baling-baling MATI, bulan pucat; kata besar SILENT GLIDE", camera: "Locked-off", keyAction: "Tiap malam, mereka mematikan mesin dan meluncur senyap, supaya Jerman tidak mendengar mereka datang; label '1942-1945, Eastern Front'" },
  { scene: 5, line: 5, startFrame: 764, endFrame: 949, beat: 2, location: "Camp", shot: "Cincin whoosh di langit, lampu sorot menyapu, dua bom jatuh ke kamp Jerman, kilau ledakan; kata besar WHOOSH", camera: "Locked-off", keyAction: "Satu-satunya peringatan adalah desir, seperti sapu menyapu langit. Lalu bom jatuh; label '1942-1945, Eastern Front'" },
  { scene: 6, line: 6, startFrame: 950, endFrame: 1117, beat: 2, location: "Camp", shot: "Prajurit Jerman terjaga di parit, papan penghitung misi bertambah 8-18, bulan; kata besar SLEEPLESS", camera: "Locked-off", keyAction: "Mereka terbang delapan sampai delapan belas misi semalam, dan membuat Jerman terjaga, malam demi malam; label '1942-1945, Eastern Front'" },
  { scene: 7, line: 7, startFrame: 1118, endFrame: 1333, beat: 3, location: "Map", shot: "PETA Front Timur f1170-1290: garis depan 1942-1945 + penghitung 23,000 + papan medali; kata besar 23,000", camera: "Locked-off", keyAction: "Dalam tiga tahun, mereka terbang lebih dari 23.000 misi. Dua puluh tiga dari mereka jadi Pahlawan Uni Soviet; label '1942-1945, Eastern Front'" },
  { scene: 8, line: 8, startFrame: 1334, endFrame: 1524, beat: 3, location: "Camp", shot: "Close-up Iron Cross besar + pilot Jerman; kata besar IRON CROSS", camera: "Locked-off", keyAction: "Jerman sangat takut pada mereka, pilot mana pun yang menembak jatuh satu dijanjikan Iron Cross; label '1942-1945, Eastern Front'" },
  { scene: 9, line: 9, startFrame: 1525, endFrame: 1800, beat: 3, location: "Airfield", shot: "Matahari terbenam hangat: Po-2 siluet terbang ke matahari; foto asli f1700-1800 (grup resimen 1943, domain publik); kata besar NEVER STOPPED lalu HEROES", camera: "Locked-off", keyAction: "Twist penutup loop kembali ke hook: 32 perempuan tidak pernah pulang. Tapi resimen tidak pernah berhenti terbang. Mereka dipanggil penyihir. Mereka unit perempuan paling dihormati dalam perang; label '1943-1945'" },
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
  { scene: 1, text: "1942-1945, Eastern Front" },
  { scene: 2, text: "June 1942, Eastern Front" },
  { scene: 3, text: "1942, Eastern Front" },
  { scene: 4, text: "1942-1945, Eastern Front" },
  { scene: 5, text: "1942-1945, Eastern Front" },
  { scene: 6, text: "1942-1945, Eastern Front" },
  { scene: 7, text: "1942-1945, Eastern Front" },
  { scene: 8, text: "1942-1945, Eastern Front" },
  { scene: 9, text: "1943-1945" },
];

/** Jendela peta Front Timur (di dalam adegan 7, L7). */
export const MAP_A = 1170;
export const MAP_B = 1290;

/** Frame foto asli mulai tampil (di dalam L10). */
export const PHOTO_A = 1700;
