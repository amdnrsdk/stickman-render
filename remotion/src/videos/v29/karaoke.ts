// karaoke.ts - Timing TERUKUR WhisperX untuk Video29 Defenestration of Prague (History Rush #18).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model tiny, CPU, int8): tiap frasa = kata pertama start s.d. kata terakhir
// end, frame = round(detik * 30). Kata-kata SAMA PERSIS dengan SCRIPT.md
// L1-L10 (152 kata). Normalisasi angka WhisperX (thirty->30, Twenty-one->21)
// TIDAK mengubah teks frasa: frasa memakai ejaan naskah.
// 31 frasa, maks 35 karakter, 1 baris 46px (spesifikasi Lustig v3).
// SATU-SATUNYA sumber timing teks; komposisi membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "Three men were thrown out of a", startFrame: 26, endFrame: 59, line: 1 },
  { phrase: "window. It started a war that", startFrame: 60, endFrame: 114, line: 1 },
  { phrase: "lasted thirty years.", startFrame: 115, endFrame: 148, line: 1 },
  { phrase: "May 1618. Prague. The Protestant", startFrame: 185, endFrame: 278, line: 2 },
  { phrase: "lords of Bohemia were done being", startFrame: 279, endFrame: 331, line: 2 },
  { phrase: "ruled by Catholic Vienna.", startFrame: 333, endFrame: 372, line: 2 },
  { phrase: "They stormed Prague Castle and", startFrame: 387, endFrame: 437, line: 3 },
  { phrase: "dragged two royal regents to the", startFrame: 438, endFrame: 482, line: 3 },
  { phrase: "window: Jaroslav Martinice and", startFrame: 483, endFrame: 570, line: 3 },
  { phrase: "Vilem Slavata.", startFrame: 572, endFrame: 597, line: 3 },
  { phrase: "Then they threw them out.", startFrame: 606, endFrame: 633, line: 4 },
  { phrase: "Twenty-one metres down. And their", startFrame: 645, endFrame: 701, line: 4 },
  { phrase: "secretary, Philip Fabricius, went", startFrame: 702, endFrame: 758, line: 4 },
  { phrase: "after them.", startFrame: 760, endFrame: 770, line: 4 },
  { phrase: "All three should have died. All", startFrame: 799, endFrame: 844, line: 5 },
  { phrase: "three survived.", startFrame: 844, endFrame: 866, line: 5 },
  { phrase: "The Catholics said angels caught", startFrame: 902, endFrame: 942, line: 6 },
  { phrase: "them. The Protestants said they", startFrame: 942, endFrame: 989, line: 6 },
  { phrase: "landed in a dung heap.", startFrame: 990, endFrame: 1022, line: 6 },
  { phrase: "Either way, the men walked away.", startFrame: 1064, endFrame: 1105, line: 7 },
  { phrase: "And Bohemia rose in revolt.", startFrame: 1116, endFrame: 1157, line: 7 },
  { phrase: "The emperor sent an army to crush", startFrame: 1194, endFrame: 1242, line: 8 },
  { phrase: "them. Protestant Europe sent help.", startFrame: 1243, endFrame: 1298, line: 8 },
  { phrase: "Catholic Europe sent more.", startFrame: 1313, endFrame: 1349, line: 8 },
  { phrase: "What began as a fight over one", startFrame: 1387, endFrame: 1433, line: 9 },
  { phrase: "kingdom's religion became a war", startFrame: 1435, endFrame: 1483, line: 9 },
  { phrase: "that swallowed a continent. Thirty", startFrame: 1484, endFrame: 1550, line: 9 },
  { phrase: "years of it.", startFrame: 1552, endFrame: 1567, line: 9 },
  { phrase: "Three men fell out of a window and", startFrame: 1603, endFrame: 1638, line: 10 },
  { phrase: "lived. Millions did not survive the", startFrame: 1640, endFrame: 1694, line: 10 },
  { phrase: "war their fall began.", startFrame: 1695, endFrame: 1724, line: 10 },
];
