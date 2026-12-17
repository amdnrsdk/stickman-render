// karaoke.ts - Timing TERUKUR WhisperX untuk Video24 Night Witches (History Rush #15).
// Dibangun dari alignment PER BARIS (audio/wx-lines/lineN.json, model tiny,
// CPU, int8) yang dipetakan ke waktu mix lewat build_mix.py VO+SPANS (mix v1):
// tiap frasa = kata pertama start s.d. kata terakhir end, frame = round(detik * 30).
// Kata-kata SAMA PERSIS dengan SCRIPT.md L1-L10 (159 kata). Pemetaan posisi dipakai
// untuk kata yang dieja WhisperX berbeda tapi bunyinya sama (whoosh->wish di L1,
// whoosh->woosh di L5, an all-women->and all women's di L2, crop-dusters->crop
// dusters, Two->though di L3, eight->8, eighteen->18, Twenty-three->23,
// Thirty-two->32); teks frasa TIDAK diubah.
// 34 frasa, maks 35 karakter, 1 baris 46px (spesifikasi Lustig v3).
// SATU-SATUNYA sumber timing teks; komposisi membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "German soldiers feared a sound in", startFrame: 2, endFrame: 50, line: 1 },
  { phrase: "the dark. It was the whoosh of a", startFrame: 51, endFrame: 104, line: 1 },
  { phrase: "witch's broom.", startFrame: 105, endFrame: 126, line: 1 },
  { phrase: "The sound came from the Night", startFrame: 167, endFrame: 202, line: 2 },
  { phrase: "Witches: an all-women Soviet bomber", startFrame: 203, endFrame: 265, line: 2 },
  { phrase: "regiment, flying since 1942.", startFrame: 266, endFrame: 302, line: 2 },
  { phrase: "Their planes were wooden", startFrame: 360, endFrame: 390, line: 3 },
  { phrase: "crop-dusters from the 1920s.", startFrame: 391, endFrame: 440, line: 3 },
  { phrase: "Two bombs. No parachutes.", startFrame: 454, endFrame: 498, line: 3 },
  { phrase: "Slower than a car.", startFrame: 513, endFrame: 538, line: 3 },
  { phrase: "Every night,", startFrame: 582, endFrame: 595, line: 4 },
  { phrase: "they cut their engines and glided", startFrame: 601, endFrame: 652, line: 4 },
  { phrase: "in silence, so the Germans could", startFrame: 653, endFrame: 703, line: 4 },
  { phrase: "not hear them coming.", startFrame: 705, endFrame: 730, line: 4 },
  { phrase: "The only warning was a whoosh,", startFrame: 764, endFrame: 806, line: 5 },
  { phrase: "like a broom sweeping the sky.", startFrame: 816, endFrame: 867, line: 5 },
  { phrase: "Then the bombs fell.", startFrame: 885, endFrame: 915, line: 5 },
  { phrase: "They flew eight to eighteen", startFrame: 950, endFrame: 985, line: 6 },
  { phrase: "missions a night,", startFrame: 987, endFrame: 1006, line: 6 },
  { phrase: "and kept the Germans awake,", startFrame: 1016, endFrame: 1045, line: 6 },
  { phrase: "night after night.", startFrame: 1052, endFrame: 1076, line: 6 },
  { phrase: "In three years,", startFrame: 1118, endFrame: 1139, line: 7 },
  { phrase: "they flew more than 23,000", startFrame: 1145, endFrame: 1201, line: 7 },
  { phrase: "missions. Twenty-three of them", startFrame: 1202, endFrame: 1252, line: 7 },
  { phrase: "became Heroes of the Soviet Union.", startFrame: 1254, endFrame: 1299, line: 7 },
  { phrase: "The Germans feared them so much,", startFrame: 1334, endFrame: 1374, line: 8 },
  { phrase: "any pilot who shot one down was", startFrame: 1387, endFrame: 1434, line: 8 },
  { phrase: "promised an Iron Cross.", startFrame: 1436, endFrame: 1474, line: 8 },
  { phrase: "Thirty-two of the women never came", startFrame: 1525, endFrame: 1567, line: 9 },
  { phrase: "home. But the regiment never", startFrame: 1569, endFrame: 1631, line: 9 },
  { phrase: "stopped flying.", startFrame: 1634, endFrame: 1657, line: 9 },
  { phrase: "They were called witches.", startFrame: 1692, endFrame: 1722, line: 10 },
  { phrase: "They were the most honored women's", startFrame: 1737, endFrame: 1771, line: 10 },
  { phrase: "unit of the war.", startFrame: 1773, endFrame: 1790, line: 10 },
];
