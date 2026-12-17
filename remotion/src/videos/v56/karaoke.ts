// karaoke.ts - Timing TERUKUR WhisperX untuk Video56 Nika Riot (History Rush #30).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model SMALL sebagai primer + cross-check model tiny, CPU, int8): tiap frasa
// = kata pertama start s.d. kata terakhir end, frame = round(detik * 30).
// Kata-kata SAMA PERSIS dengan naskah L1-L10 (164 kata, hook skor 92 STRONG).
// Small lengkap 164/164; tiny 160/164 (4 mismatch tiny-only, small benar
// semua: sacked, Hypatius, Theodora, Hippodrome).
// Normalisasi angka WhisperX ("twenty-two" -> "22", "thirty-three" -> "33")
// dan ejaan fonetik TTS "Winn!" (L4, small menulis "win") TIDAK mengubah
// teks frasa: frasa memakai ejaan naskah.
// Tidak ada perbaikan timing per klip: batas antar baris bersih di aligner
// small (L4 'Win!' berakhir 26.03, L5 'The' mulai 27.58; L9 'cheered.'
// berakhir 52.65, L10 'Justinian' mulai 54.40).
// Packing frasa: dynamic programming (bukan greedy): tiap frasa maks 35
// karakter DAN span >= 31 frame. SATU-SATUNYA sumber timing teks; komposisi
// membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "Your team shouted \"Nika\"", startFrame: 2, endFrame: 45, line: 1 },
  { phrase: "in 532, and your emperor almost", startFrame: 49, endFrame: 96, line: 1 },
  { phrase: "fled. Before it ended, 30,000", startFrame: 98, endFrame: 155, line: 1 },
  { phrase: "were dead. But why? Constantinople", startFrame: 155, endFrame: 245, line: 1 },
  { phrase: "loved chariot racing, and two rival", startFrame: 248, endFrame: 308, line: 2 },
  { phrase: "gangs ran the stands: the Blues and", startFrame: 309, endFrame: 364, line: 2 },
  { phrase: "the Greens. On 10 January, two men", startFrame: 365, endFrame: 448, line: 2 },
  { phrase: "survived the hangman's rope, one", startFrame: 450, endFrame: 496, line: 3 },
  { phrase: "Blue, one Green, and the emperor", startFrame: 497, endFrame: 546, line: 3 },
  { phrase: "would not pardon them. Three", startFrame: 548, endFrame: 611, line: 3 },
  { phrase: "days later, at race twenty-two,", startFrame: 613, endFrame: 653, line: 4 },
  { phrase: "the rivals did the unthinkable:", startFrame: 660, endFrame: 700, line: 4 },
  { phrase: "they chanted together, \"Nika,\"", startFrame: 708, endFrame: 750, line: 4 },
  { phrase: "which means \"Win!\" The city burned.", startFrame: 756, endFrame: 848, line: 4 },
  { phrase: "Nearly half of Constantinople", startFrame: 857, endFrame: 891, line: 5 },
  { phrase: "went up in flames, including", startFrame: 892, endFrame: 932, line: 5 },
  { phrase: "Hagia Sophia. Justinian sacked", startFrame: 934, endFrame: 1002, line: 5 },
  { phrase: "his three most hated ministers. It", startFrame: 1003, endFrame: 1059, line: 6 },
  { phrase: "was not enough. The crowd crowned", startFrame: 1060, endFrame: 1107, line: 6 },
  { phrase: "a new emperor, Hypatius. Justinian", startFrame: 1108, endFrame: 1186, line: 6 },
  { phrase: "readied his ships to flee. His", startFrame: 1190, endFrame: 1230, line: 7 },
  { phrase: "wife Theodora refused. So his", startFrame: 1231, endFrame: 1320, line: 7 },
  { phrase: "generals laid a trap. A bag of gold", startFrame: 1321, endFrame: 1370, line: 8 },
  { phrase: "split the Blues away, and soldiers", startFrame: 1376, endFrame: 1423, line: 8 },
  { phrase: "sealed the Hippodrome. About", startFrame: 1428, endFrame: 1485, line: 8 },
  { phrase: "30,000 people were killed inside", startFrame: 1492, endFrame: 1542, line: 9 },
  { phrase: "the arena where they had cheered.", startFrame: 1543, endFrame: 1580, line: 9 },
  { phrase: "Justinian ruled thirty-three more", startFrame: 1632, endFrame: 1674, line: 10 },
  { phrase: "years, and rebuilt Hagia", startFrame: 1675, endFrame: 1711, line: 10 },
  { phrase: "Sophia greater than before. The", startFrame: 1712, endFrame: 1759, line: 10 },
  { phrase: "church they burned still stands.", startFrame: 1759, endFrame: 1797, line: 10 },
];
