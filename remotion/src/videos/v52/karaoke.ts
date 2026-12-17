// karaoke.ts - Timing TERUKUR WhisperX untuk Video52 Toledo War (History Rush #26).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model tiny + cross-check model small, CPU, int8): tiap frasa = kata pertama
// start s.d. kata terakhir end, frame = round(detik * 30). Kata-kata SAMA
// PERSIS dengan naskah L1-L10 (161 kata, hook skor 85 STRONG).
// Normalisasi angka WhisperX ("1835", "1787", "1836", "$615,000", "468",
// "three hundred thousand dollars" -> "$300,000", "Maumee" -> "Mami"
// (ejaan fonetik TTS "Mahmee", lihat TIMING.md) dan "Stickney" ->
// "stickney" (ejaan fonetik TTS "Stikney") TIDAK mengubah teks frasa:
// frasa memakai ejaan naskah.
// Perbaikan timing (pola #25 realign_l3_l4.py): L6/L7 di-align ulang
// word-level per klip (realign_l6_l7.py) karena aligner mix menggabung
// 'three hundred fifteen thousand.' jadi token '$315,000.' dan 'Six
// hundred' jadi '600', lalu merentangkan 'thousand.' sampai 35.44 dan
// 'Six' mulai 35.44, padahal envelope RMS mix menunjukkan ucapan L6
// berakhir ~35.00 dan L7 lanjut ~35.66.
// Packing frasa: dynamic programming (bukan greedy): tiap frasa maks 35
// karakter DAN span >= 31 frame (greedy meninggalkan frasa akhir
// 'real prize.' 15 frame). SATU-SATUNYA sumber timing teks; komposisi
// membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "In 1835, your neighbors", startFrame: 2, endFrame: 43, line: 1 },
  { phrase: "spent $615,000 on a war over", startFrame: 45, endFrame: 113, line: 1 },
  { phrase: "468 square miles. How did nobody", startFrame: 116, endFrame: 186, line: 1 },
  { phrase: "die before it was over? A bad map", startFrame: 187, endFrame: 259, line: 1 },
  { phrase: "started it. In 1787, Congress drew", startFrame: 260, endFrame: 336, line: 2 },
  { phrase: "Ohio's border at Lake Michigan's", startFrame: 339, endFrame: 388, line: 2 },
  { phrase: "southern tip. The lake lay", startFrame: 391, endFrame: 446, line: 2 },
  { phrase: "miles farther south. Harris drew", startFrame: 451, endFrame: 501, line: 3 },
  { phrase: "Ohio's line, Fulton Michigan's.", startFrame: 502, endFrame: 551, line: 3 },
  { phrase: "Between them lay the Toledo Strip:", startFrame: 574, endFrame: 635, line: 4 },
  { phrase: "468 square miles, and Toledo's", startFrame: 637, endFrame: 696, line: 4 },
  { phrase: "port. Ohio's Governor Robert", startFrame: 698, endFrame: 766, line: 4 },
  { phrase: "Lucas, fifty-four, faced Michigan's", startFrame: 767, endFrame: 821, line: 5 },
  { phrase: "Stevens T. Mason, twenty-three,", startFrame: 825, endFrame: 867, line: 5 },
  { phrase: "the Boy Governor. Ohio spent three", startFrame: 871, endFrame: 945, line: 5 },
  { phrase: "hundred thousand dollars. Michigan", startFrame: 946, endFrame: 992, line: 6 },
  { phrase: "answered with three hundred fifteen", startFrame: 995, endFrame: 1036, line: 6 },
  { phrase: "thousand. Six hundred", startFrame: 1037, endFrame: 1088, line: 6 },
  { phrase: "militiamen faced one thousand", startFrame: 1089, endFrame: 1141, line: 7 },
  { phrase: "from Michigan across the Maumee.", startFrame: 1142, endFrame: 1179, line: 7 },
  { phrase: "At Phillips Corners, Michigan", startFrame: 1199, endFrame: 1235, line: 8 },
  { phrase: "fired into the air and arrested", startFrame: 1238, endFrame: 1274, line: 8 },
  { phrase: "nine surveyors. Two Stickney", startFrame: 1277, endFrame: 1325, line: 8 },
  { phrase: "then stabbed deputy Joseph Wood", startFrame: 1330, endFrame: 1373, line: 8 },
  { phrase: "with a penknife. Wood survived.", startFrame: 1374, endFrame: 1425, line: 8 },
  { phrase: "Jackson fired Mason, but Ohio's", startFrame: 1452, endFrame: 1504, line: 9 },
  { phrase: "judges held a secret midnight", startFrame: 1505, endFrame: 1546, line: 9 },
  { phrase: "court in Toledo. Nobody had", startFrame: 1547, endFrame: 1592, line: 9 },
  { phrase: "died. In December 1836, Michigan", startFrame: 1592, endFrame: 1665, line: 9 },
  { phrase: "traded the Strip for statehood and", startFrame: 1666, endFrame: 1707, line: 10 },
  { phrase: "the Upper Peninsula. Then copper", startFrame: 1708, endFrame: 1756, line: 10 },
  { phrase: "and iron made it the real prize.", startFrame: 1757, endFrame: 1797, line: 10 },
];
