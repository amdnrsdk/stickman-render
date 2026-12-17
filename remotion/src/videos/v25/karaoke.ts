// karaoke.ts - Timing TERUKUR WhisperX untuk Video25 Battle of Adwa (History Rush #16).
// Dibangun dari alignment PER BARIS (audio/wx-lines/lineN.json, model tiny,
// CPU, int8) yang dipetakan ke waktu mix lewat build_mix.py VO+SPANS:
// tiap frasa = kata pertama start s.d. kata terakhir end, frame = round(detik * 30).
// Kata-kata SAMA PERSIS dengan SCRIPT.md L1-L10 (164 kata). Pemetaan posisi dipakai
// untuk kata yang dieja WhisperX berbeda tapi bunyinya sama (the Second->II,
// one hundred thousand->100,000, the 29th->29, fourteen thousand->14,000,
// Adwa->Ottawa, Six thousand->6,000, lay->laid, four thousand->4,000,
// Seventy percent->70%, five thousand->5,000); teks frasa TIDAK diubah.
// 36 frasa, maks 35 karakter, 1 baris 46px (spesifikasi Lustig v3).
// SATU-SATUNYA sumber timing teks; komposisi membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "In 1896, Europe believed Africa was", startFrame: 2, endFrame: 82, line: 1 },
  { phrase: "already theirs.", startFrame: 86, endFrame: 108, line: 1 },
  { phrase: "One battle proved them wrong.", startFrame: 124, endFrame: 167, line: 1 },
  { phrase: "Italy claimed Ethiopia as its", startFrame: 186, endFrame: 227, line: 2 },
  { phrase: "colony, all because of one word in", startFrame: 228, endFrame: 284, line: 2 },
  { phrase: "a treaty that was translated wrong.", startFrame: 284, endFrame: 333, line: 2 },
  { phrase: "Emperor Menelik the Second refused", startFrame: 353, endFrame: 403, line: 3 },
  { phrase: "to accept it.", startFrame: 405, endFrame: 421, line: 3 },
  { phrase: "He called his people to arms,", startFrame: 431, endFrame: 463, line: 3 },
  { phrase: "and one hundred thousand Ethiopians", startFrame: 469, endFrame: 519, line: 3 },
  { phrase: "answered.", startFrame: 523, endFrame: 531, line: 3 },
  { phrase: "On the night of February the 29th,", startFrame: 554, endFrame: 604, line: 4 },
  { phrase: "the Italian general marched", startFrame: 617, endFrame: 654, line: 4 },
  { phrase: "fourteen thousand men toward Adwa", startFrame: 659, endFrame: 712, line: 4 },
  { phrase: "in three columns.", startFrame: 718, endFrame: 744, line: 4 },
  { phrase: "But the columns lost their way in", startFrame: 762, endFrame: 805, line: 5 },
  { phrase: "the dark and split apart.", startFrame: 806, endFrame: 847, line: 5 },
  { phrase: "By morning, the Ethiopians were", startFrame: 864, endFrame: 909, line: 5 },
  { phrase: "already waiting.", startFrame: 912, endFrame: 933, line: 5 },
  { phrase: "By early afternoon,", startFrame: 950, endFrame: 974, line: 6 },
  { phrase: "it was over.", startFrame: 986, endFrame: 1023, line: 6 },
  { phrase: "Six thousand Italians lay dead,", startFrame: 1024, endFrame: 1063, line: 6 },
  { phrase: "and nearly four thousand were taken", startFrame: 1074, endFrame: 1113, line: 6 },
  { phrase: "prisoner.", startFrame: 1115, endFrame: 1124, line: 6 },
  { phrase: "Seventy percent of the Italian army", startFrame: 1150, endFrame: 1197, line: 7 },
  { phrase: "was gone. Ethiopia had lost five", startFrame: 1198, endFrame: 1271, line: 7 },
  { phrase: "thousand of its own sons.", startFrame: 1271, endFrame: 1311, line: 7 },
  { phrase: "In October, Italy signed a new", startFrame: 1331, endFrame: 1378, line: 8 },
  { phrase: "treaty, recognizing Ethiopia as", startFrame: 1381, endFrame: 1435, line: 8 },
  { phrase: "free and independent.", startFrame: 1438, endFrame: 1471, line: 8 },
  { phrase: "Across Africa,", startFrame: 1490, endFrame: 1509, line: 9 },
  { phrase: "nation after nation fell to Europe.", startFrame: 1517, endFrame: 1570, line: 9 },
  { phrase: "Ethiopia never did.", startFrame: 1583, endFrame: 1615, line: 9 },
  { phrase: "One mistranslated word started a", startFrame: 1636, endFrame: 1690, line: 10 },
  { phrase: "war. One battle ended an empire's", startFrame: 1696, endFrame: 1774, line: 10 },
  { phrase: "dream.", startFrame: 1775, endFrame: 1784, line: 10 },
];
