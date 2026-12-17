// karaoke.ts - Timing TERUKUR WhisperX untuk Video50 Aroostook War (History Rush #24).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model tiny + cross-check model small, CPU, int8): tiap frasa = kata pertama
// start s.d. kata terakhir end, frame = round(detik * 30). Kata-kata SAMA
// PERSIS dengan naskah L1-L10 (165 kata, hook skor 91 STRONG, 5 Des 2026).
// Normalisasi angka WhisperX ("10,000", "50,000", "ten million" -> "10
// million", "lumbermen" -> "lumberman", "warship masts" -> "worship masks"
// di tiny saja) TIDAK mengubah teks frasa: frasa memakai ejaan naskah.
// Perbaikan timing (pola #23 realign_l7.py): L9/L10 di-align ulang
// word-level per klip (realign_l9_l10.py) karena aligner mix merentangkan
// 'truce.' sampai 50.11 dan 'In' mulai 50.21, padahal envelope RMS mix
// menunjukkan ucapan berakhir ~49.70 dan lanjut ~49.93; L8 'men' dan
// 'dollars.' memakai timing model small (tiny menghilangkan keduanya).
// 29 frasa, maks 35 karakter, 1 baris 46px (spesifikasi Lustig v3).
// SATU-SATUNYA sumber timing teks; komposisi membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "Your country almost went to war", startFrame: 1, endFrame: 39, line: 1 },
  { phrase: "over trees in 1839, and nobody told", startFrame: 41, endFrame: 117, line: 1 },
  { phrase: "you. How did 10,000 soldiers never", startFrame: 118, endFrame: 191, line: 1 },
  { phrase: "fight before the treaty of 1842? In", startFrame: 193, endFrame: 277, line: 1 },
  { phrase: "1783, the treaty drew the border", startFrame: 278, endFrame: 334, line: 2 },
  { phrase: "with one vague word: highlands.", startFrame: 335, endFrame: 394, line: 2 },
  { phrase: "Nobody knew which hills it meant,", startFrame: 411, endFrame: 452, line: 3 },
  { phrase: "so both sides claimed the same pine", startFrame: 459, endFrame: 519, line: 3 },
  { phrase: "forest. White pine made warship", startFrame: 520, endFrame: 581, line: 3 },
  { phrase: "masts. Both sides cut the same", startFrame: 581, endFrame: 636, line: 4 },
  { phrase: "trees. December 1838: armed", startFrame: 638, endFrame: 723, line: 4 },
  { phrase: "lumbermen faced off over stolen", startFrame: 725, endFrame: 777, line: 5 },
  { phrase: "timber. A bear attacked. The", startFrame: 779, endFrame: 839, line: 5 },
  { phrase: "British side shot the bear. The", startFrame: 840, endFrame: 886, line: 6 },
  { phrase: "Americans thought they were under", startFrame: 886, endFrame: 919, line: 6 },
  { phrase: "fire, and fired back. They missed.", startFrame: 920, endFrame: 985, line: 6 },
  { phrase: "Maine's land agent was dragged off", startFrame: 999, endFrame: 1047, line: 7 },
  { phrase: "in chains. Maine sent 10,000", startFrame: 1048, endFrame: 1106, line: 7 },
  { phrase: "soldiers north. Congress authorized", startFrame: 1108, endFrame: 1171, line: 7 },
  { phrase: "50,000 men and ten million dollars.", startFrame: 1175, endFrame: 1239, line: 8 },
  { phrase: "Britain marched in from Quebec. War", startFrame: 1252, endFrame: 1309, line: 8 },
  { phrase: "looked certain. General Winfield", startFrame: 1311, endFrame: 1368, line: 8 },
  { phrase: "Scott talked Sir John Harvey, a", startFrame: 1369, endFrame: 1432, line: 9 },
  { phrase: "wartime acquaintance, into a truce.", startFrame: 1434, endFrame: 1488, line: 9 },
  { phrase: "In 1842, a treaty split the forest.", startFrame: 1500, endFrame: 1569, line: 10 },
  { phrase: "The only casualty of the shooting", startFrame: 1578, endFrame: 1621, line: 10 },
  { phrase: "was a bear. The Pork and Beans War", startFrame: 1624, endFrame: 1684, line: 10 },
  { phrase: "was named in 1947, for beans the", startFrame: 1686, endFrame: 1759, line: 10 },
  { phrase: "lumbermen barely ate.", startFrame: 1762, endFrame: 1796, line: 10 },
];
