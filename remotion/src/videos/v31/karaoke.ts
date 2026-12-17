// karaoke.ts - Timing TERUKUR WhisperX untuk Video31 Pastry War (History Rush #19).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model tiny, CPU, int8): tiap frasa = kata pertama start s.d. kata terakhir
// end, frame = round(detik * 30). Kata-kata SAMA PERSIS dengan SCRIPT.md
// L1-L10 (157 kata). Normalisasi angka WhisperX (sixty thousand->60,000,
// November twenty-seventh, eighteen thirty-eight->November 27, 1838,
// one thousand->1,000, six hundred thousand->600,000) TIDAK mengubah teks
// frasa: frasa memakai ejaan naskah.
// 30 frasa, maks 35 karakter, 1 baris 46px (spesifikasi Lustig v3).
// SATU-SATUNYA sumber timing teks; komposisi membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "A pastry shop was looted. France", startFrame: 3, endFrame: 66, line: 1 },
  { phrase: "declared war. In Tacubaya, near", startFrame: 68, endFrame: 144, line: 1 },
  { phrase: "Mexico City, Mexican officers", startFrame: 146, endFrame: 197, line: 2 },
  { phrase: "ransacked the pastry shop of a", startFrame: 199, endFrame: 241, line: 2 },
  { phrase: "French baker named Remontel.", startFrame: 242, endFrame: 286, line: 2 },
  { phrase: "Remontel demanded sixty thousand", startFrame: 305, endFrame: 367, line: 3 },
  { phrase: "pesos. His shop was worth less than", startFrame: 369, endFrame: 439, line: 3 },
  { phrase: "one thousand. France added up every", startFrame: 444, endFrame: 515, line: 3 },
  { phrase: "French claim in Mexico, and", startFrame: 517, endFrame: 563, line: 4 },
  { phrase: "demanded six hundred thousand", startFrame: 564, endFrame: 585, line: 4 },
  { phrase: "pesos. Mexico refused to pay. So", startFrame: 587, endFrame: 707, line: 4 },
  { phrase: "France sent warships to blockade", startFrame: 709, endFrame: 758, line: 5 },
  { phrase: "every port on the Gulf of Mexico.", startFrame: 762, endFrame: 808, line: 5 },
  { phrase: "On November twenty-seventh,", startFrame: 829, endFrame: 858, line: 6 },
  { phrase: "eighteen thirty-eight, French guns", startFrame: 858, endFrame: 920, line: 6 },
  { phrase: "bombarded the fortress of San Juan", startFrame: 922, endFrame: 979, line: 6 },
  { phrase: "de Ulua, guarding Veracruz. The", startFrame: 980, endFrame: 1057, line: 6 },
  { phrase: "fortress surrendered the next day.", startFrame: 1057, endFrame: 1100, line: 7 },
  { phrase: "French troops marched into", startFrame: 1112, endFrame: 1142, line: 7 },
  { phrase: "Veracruz, and Mexico declared war.", startFrame: 1143, endFrame: 1212, line: 7 },
  { phrase: "Mexico called on its fiercest", startFrame: 1235, endFrame: 1284, line: 8 },
  { phrase: "general, Santa Anna. He rode to", startFrame: 1286, endFrame: 1349, line: 8 },
  { phrase: "Veracruz, and lost a leg to French", startFrame: 1350, endFrame: 1410, line: 8 },
  { phrase: "grapeshot. Less than four months", startFrame: 1412, endFrame: 1477, line: 8 },
  { phrase: "later, Britain brokered a peace.", startFrame: 1479, endFrame: 1521, line: 9 },
  { phrase: "Mexico agreed to pay the six", startFrame: 1534, endFrame: 1570, line: 9 },
  { phrase: "hundred thousand pesos. All of it,", startFrame: 1570, endFrame: 1638, line: 9 },
  { phrase: "over a pastry shop worth less than", startFrame: 1652, endFrame: 1699, line: 10 },
  { phrase: "a thousand pesos. The money was", startFrame: 1701, endFrame: 1769, line: 10 },
  { phrase: "never even paid.", startFrame: 1770, endFrame: 1793, line: 10 },
];
