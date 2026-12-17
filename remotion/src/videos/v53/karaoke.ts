// karaoke.ts - Timing TERUKUR WhisperX untuk Video53 Jenkins' Ear (History Rush #27).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model tiny + cross-check model small, CPU, int8): tiap frasa = kata pertama
// start s.d. kata terakhir end, frame = round(detik * 30). Kata-kata SAMA
// PERSIS dengan naskah L1-L10 (164 kata, hook skor 82 STRONG).
// Normalisasi angka WhisperX ("1739", "1731", "1748", "20,000",
// "two hundred" -> "200", "thirty thousand" -> "30,000",
// "three thousand" -> "3,000", "nine thousand" -> "9,000",
// "Porto Bello" -> "Portobello") TIDAK mengubah teks frasa:
// frasa memakai ejaan naskah. Ejaan fonetik TTS L9 "Lezo" -> "Leh-zoh"
// (lihat TIMING.md) juga TIDAK mengubah teks frasa.
// Tidak ada perbaikan timing per klip: batas L6/L7 bersih di aligner mix
// (L6 'men.' berakhir 35.17, L7 'Waiting' mulai 35.99, kedua model sepakat).
// Packing frasa: dynamic programming (bukan greedy): tiap frasa maks 35
// karakter DAN span >= 31 frame. SATU-SATUNYA sumber timing teks; komposisi
// membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "In 1739, your", startFrame: 3, endFrame: 47, line: 1 },
  { phrase: "country went to war over an", startFrame: 48, endFrame: 82, line: 1 },
  { phrase: "ear. Before it ended, 20,000", startFrame: 83, endFrame: 153, line: 1 },
  { phrase: "were dead or wounded. What did they", startFrame: 154, endFrame: 203, line: 1 },
  { phrase: "win? Robert Jenkins was a smuggler.", startFrame: 205, endFrame: 312, line: 1 },
  { phrase: "In 1731, Spanish coast guards", startFrame: 314, endFrame: 358, line: 2 },
  { phrase: "cut off his ear. Seven years later,", startFrame: 362, endFrame: 433, line: 2 },
  { phrase: "Jenkins showed Parliament his ear.", startFrame: 440, endFrame: 485, line: 3 },
  { phrase: "War followed. Admiral Edward Vernon", startFrame: 500, endFrame: 578, line: 3 },
  { phrase: "boasted he could take the Spanish", startFrame: 584, endFrame: 622, line: 4 },
  { phrase: "port of Porto Bello with just six", startFrame: 623, endFrame: 672, line: 4 },
  { phrase: "ships. He did it in one day. London", startFrame: 674, endFrame: 762, line: 4 },
  { phrase: "went wild: medals, a street, and", startFrame: 763, endFrame: 820, line: 5 },
  { phrase: "a song, \"Rule, Britannia!\" Drunk", startFrame: 821, endFrame: 898, line: 5 },
  { phrase: "on victory, Britain sent everything", startFrame: 899, endFrame: 952, line: 6 },
  { phrase: "to Cartagena: nearly two hundred", startFrame: 953, endFrame: 991, line: 6 },
  { phrase: "ships, almost thirty thousand men.", startFrame: 1000, endFrame: 1055, line: 6 },
  { phrase: "Waiting for them was Blas de Lezo,", startFrame: 1080, endFrame: 1124, line: 7 },
  { phrase: "the Half-Man: one eye, one arm,", startFrame: 1129, endFrame: 1185, line: 7 },
  { phrase: "one leg, and three thousand men.", startFrame: 1194, endFrame: 1247, line: 7 },
  { phrase: "Yellow fever did what Spanish guns", startFrame: 1272, endFrame: 1320, line: 8 },
  { phrase: "could not. More than nine thousand", startFrame: 1322, endFrame: 1373, line: 8 },
  { phrase: "British died. The fleet sailed home", startFrame: 1374, endFrame: 1426, line: 8 },
  { phrase: "defeated. Lezo died weeks later,", startFrame: 1427, endFrame: 1507, line: 8 },
  { phrase: "unrewarded. In 1748, the treaty", startFrame: 1514, endFrame: 1580, line: 9 },
  { phrase: "gave everything back. Britain won", startFrame: 1581, endFrame: 1649, line: 9 },
  { phrase: "nothing, except the name. Vernon's", startFrame: 1651, endFrame: 1703, line: 10 },
  { phrase: "watered rum is still grog. And", startFrame: 1705, endFrame: 1756, line: 10 },
  { phrase: "London still has Portobello Road.", startFrame: 1758, endFrame: 1799, line: 10 },
];
