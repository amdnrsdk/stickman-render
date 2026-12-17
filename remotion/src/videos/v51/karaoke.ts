// karaoke.ts - Timing TERUKUR WhisperX untuk Video51 Battle of Athens (History Rush #25).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model tiny + cross-check model small, CPU, int8): tiap frasa = kata pertama
// start s.d. kata terakhir end, frame = round(detik * 30). Kata-kata SAMA
// PERSIS dengan naskah L1-L10 (163 kata, hook skor 82 STRONG (revisi L1, 5 Des 2026)).
// Normalisasi angka WhisperX ("1946", "200", "60", "three hundred thousand
// dollars" -> "$300,000", "Thompsons" -> "tombsons" dan "armory" -> "army"
// di tiny saja) TIDAK mengubah teks frasa: frasa memakai ejaan naskah.
// Perbaikan timing (pola #24 realign_l9_l10.py): L3/L4 di-align ulang
// word-level per klip (realign_l3_l4.py) karena aligner mix merentangkan
// 'fees.' sampai 19.40 dan 'Three' mulai 19.46, padahal envelope RMS mix
// menunjukkan ucapan L3 berakhir ~18.45 dan L4 lanjut ~19.07; setelah
// perbaikan 'fees.' berakhir 18.375 dan 'Three' mulai 19.139.
// 29 frasa, maks 35 karakter, 1 baris 46px (spesifikasi Lustig v3).
// SATU-SATUNYA sumber timing teks; komposisi membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "In 1946, your election was stolen", startFrame: 2, endFrame: 72, line: 1 },
  { phrase: "by 200 armed men. How did 60", startFrame: 74, endFrame: 147, line: 1 },
  { phrase: "veterans win it back in six hours,", startFrame: 148, endFrame: 200, line: 1 },
  { phrase: "before a shot left anybody dead?", startFrame: 210, endFrame: 257, line: 1 },
  { phrase: "Athens, Tennessee, where Sheriff", startFrame: 304, endFrame: 348, line: 2 },
  { phrase: "Paul Cantrell ruled for ten years.", startFrame: 349, endFrame: 410, line: 2 },
  { phrase: "His deputies were paid per arrest,", startFrame: 433, endFrame: 479, line: 3 },
  { phrase: "and took nearly three hundred", startFrame: 486, endFrame: 517, line: 3 },
  { phrase: "thousand dollars in fees. Three", startFrame: 518, endFrame: 581, line: 3 },
  { phrase: "thousand veterans came home and", startFrame: 583, endFrame: 628, line: 4 },
  { phrase: "formed the GI Non-Partisan League.", startFrame: 630, endFrame: 688, line: 4 },
  { phrase: "August first: two hundred deputies", startFrame: 719, endFrame: 776, line: 5 },
  { phrase: "stood at the polls, and the ballot", startFrame: 781, endFrame: 823, line: 5 },
  { phrase: "boxes went to the jail. Tom", startFrame: 823, endFrame: 883, line: 5 },
  { phrase: "Gillespie, a Black farmer, was", startFrame: 884, endFrame: 934, line: 6 },
  { phrase: "beaten and shot in the back for", startFrame: 937, endFrame: 981, line: 6 },
  { phrase: "trying to vote. He survived. That", startFrame: 982, endFrame: 1056, line: 6 },
  { phrase: "night, sixty veterans took seventy", startFrame: 1058, endFrame: 1121, line: 7 },
  { phrase: "rifles and two Thompsons from the", startFrame: 1123, endFrame: 1173, line: 7 },
  { phrase: "armory and surrounded the jail. Six", startFrame: 1174, endFrame: 1267, line: 7 },
  { phrase: "hours of gunfire. Then dynamite", startFrame: 1269, endFrame: 1336, line: 8 },
  { phrase: "blew open the jail doors. At half", startFrame: 1339, endFrame: 1408, line: 8 },
  { phrase: "past three, the deputies", startFrame: 1410, endFrame: 1449, line: 9 },
  { phrase: "surrendered. Nobody had died. Knox", startFrame: 1450, endFrame: 1531, line: 9 },
  { phrase: "Henry won the sheriff's race by", startFrame: 1532, endFrame: 1573, line: 10 },
  { phrase: "nine hundred five votes. But in", startFrame: 1577, endFrame: 1633, line: 10 },
  { phrase: "January 1947, the veterans", startFrame: 1634, endFrame: 1690, line: 10 },
  { phrase: "admitted: we abolished one machine", startFrame: 1691, endFrame: 1748, line: 10 },
  { phrase: "only to replace it with another.", startFrame: 1756, endFrame: 1797, line: 10 },
];
