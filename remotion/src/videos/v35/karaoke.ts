// karaoke.ts - Timing TERUKUR WhisperX untuk Video35 Cod Wars (History Rush #21).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model tiny + cross-check model small, CPU, int8): tiap frasa = kata pertama
// start s.d. kata terakhir end, frame = round(detik * 30). Kata-kata SAMA
// PERSIS dengan script/SCRIPT.md L1-L10 (152 kata). Normalisasi angka
// WhisperX (1958->nineteen fifty-eight, 1972->nineteen seventy-two,
// 1975->nineteen seventy-five, 1976->nineteen seventy-six, 12->twelve,
// 50->fifty, 200->two hundred, "trawler's"->"trawlers'") TIDAK mengubah
// teks frasa: frasa memakai ejaan naskah.
// 27 frasa, maks 35 karakter, 1 baris 46px (spesifikasi Lustig v3).
// SATU-SATUNYA sumber timing teks; komposisi membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "A tiny island with no army beat the", startFrame: 3, endFrame: 61, line: 1 },
  { phrase: "Royal Navy. Three times. Over fish.", startFrame: 63, endFrame: 157, line: 1 },
  { phrase: "In nineteen fifty-eight, Iceland", startFrame: 191, endFrame: 238, line: 2 },
  { phrase: "drew a line twelve miles out, and", startFrame: 240, endFrame: 299, line: 2 },
  { phrase: "said: the cod inside is ours.", startFrame: 301, endFrame: 362, line: 2 },
  { phrase: "Britain laughed, and sent its", startFrame: 391, endFrame: 432, line: 3 },
  { phrase: "trawlers in anyway, guarded by", startFrame: 434, endFrame: 484, line: 3 },
  { phrase: "Royal Navy warships. Iceland had no", startFrame: 486, endFrame: 580, line: 3 },
  { phrase: "navy. Just seven small coast guard", startFrame: 582, endFrame: 645, line: 4 },
  { phrase: "boats, each with one gun. Iceland", startFrame: 646, endFrame: 731, line: 4 },
  { phrase: "had one answer: a hook that cut the", startFrame: 732, endFrame: 797, line: 5 },
  { phrase: "trawlers' nets, and set the catch", startFrame: 799, endFrame: 845, line: 5 },
  { phrase: "free. In nineteen seventy-two,", startFrame: 846, endFrame: 914, line: 5 },
  { phrase: "Iceland pushed the line to fifty", startFrame: 929, endFrame: 976, line: 6 },
  { phrase: "miles. In nineteen seventy-five, to", startFrame: 977, endFrame: 1055, line: 6 },
  { phrase: "two hundred. British frigates", startFrame: 1061, endFrame: 1117, line: 6 },
  { phrase: "rammed the little patrol boats. The", startFrame: 1121, endFrame: 1173, line: 7 },
  { phrase: "Icelanders kept cutting nets. Then", startFrame: 1175, endFrame: 1253, line: 7 },
  { phrase: "Iceland played its trump card:", startFrame: 1264, endFrame: 1304, line: 8 },
  { phrase: "leave NATO, and close the American", startFrame: 1316, endFrame: 1373, line: 8 },
  { phrase: "base at Keflavik. In June nineteen", startFrame: 1374, endFrame: 1462, line: 8 },
  { phrase: "seventy-six, Britain gave in.", startFrame: 1462, endFrame: 1507, line: 9 },
  { phrase: "Iceland kept its two hundred miles,", startFrame: 1521, endFrame: 1565, line: 9 },
  { phrase: "and the whole world followed. A", startFrame: 1571, endFrame: 1640, line: 9 },
  { phrase: "country with no army won three wars", startFrame: 1641, endFrame: 1708, line: 10 },
  { phrase: "with a pair of scissors. All over a", startFrame: 1712, endFrame: 1780, line: 10 },
  { phrase: "fish.", startFrame: 1784, endFrame: 1790, line: 10 },
];
