// karaoke.ts - Timing TERUKUR WhisperX untuk Video42 Karansebes (History Rush #22).
// Dibangun dari alignment kata WhisperX pada mix.wav v2 (audio/TIMING.md,
// model tiny + cross-check model small, CPU, int8): tiap frasa = kata pertama
// start s.d. kata terakhir end, frame = round(detik * 30). Kata-kata SAMA
// PERSIS dengan script/SCRIPT.md L1-L10 (165 kata, hook baru L1 skor 91
// STRONG, 1 Des 2026). Normalisasi angka WhisperX (1788, 150, 10,000,
// 40, "Karanzebez" -> "Karansebes", "botched shops" -> "bought schnapps")
// TIDAK mengubah teks frasa: frasa memakai ejaan naskah.
// 30 frasa, maks 35 karakter, 1 baris 46px (spesifikasi Lustig v3).
// SATU-SATUNYA sumber timing teks; komposisi membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "Your army of 100,000 men went to", startFrame: 2, endFrame: 68, line: 1 },
  { phrase: "war in 1788, but the Turks never", startFrame: 69, endFrame: 146, line: 1 },
  { phrase: "arrived. Why did your men start", startFrame: 149, endFrame: 204, line: 1 },
  { phrase: "shooting before dawn? September", startFrame: 207, endFrame: 278, line: 1 },
  { phrase: "seventeen eighty-eight. The", startFrame: 284, endFrame: 326, line: 2 },
  { phrase: "Austrian army camped near", startFrame: 329, endFrame: 362, line: 2 },
  { phrase: "Karansebes, in what is now Romania,", startFrame: 363, endFrame: 418, line: 2 },
  { phrase: "waiting for the Ottomans. That", startFrame: 425, endFrame: 483, line: 2 },
  { phrase: "night, hussars on patrol bought", startFrame: 485, endFrame: 545, line: 3 },
  { phrase: "schnapps from local traders, and", startFrame: 545, endFrame: 588, line: 3 },
  { phrase: "started drinking. Then the infantry", startFrame: 590, endFrame: 665, line: 3 },
  { phrase: "crossed the river and demanded a", startFrame: 667, endFrame: 710, line: 4 },
  { phrase: "drink. The hussars said no. One", startFrame: 712, endFrame: 801, line: 4 },
  { phrase: "soldier fired a shot. Someone", startFrame: 802, endFrame: 852, line: 5 },
  { phrase: "shouted, Turks! Turks! The whole", startFrame: 853, endFrame: 927, line: 5 },
  { phrase: "camp woke up shooting. Austrians", startFrame: 927, endFrame: 980, line: 6 },
  { phrase: "fired at Austrians, all night long.", startFrame: 981, endFrame: 1040, line: 6 },
  { phrase: "A general thought it was an Ottoman", startFrame: 1063, endFrame: 1104, line: 7 },
  { phrase: "cavalry charge, and ordered the", startFrame: 1105, endFrame: 1151, line: 7 },
  { phrase: "cannons to fire. The emperor fell", startFrame: 1152, endFrame: 1226, line: 7 },
  { phrase: "from his horse in the chaos, and", startFrame: 1228, endFrame: 1275, line: 8 },
  { phrase: "ordered the army to pull back. Two", startFrame: 1278, endFrame: 1347, line: 8 },
  { phrase: "days later, the Ottomans arrived,", startFrame: 1348, endFrame: 1399, line: 9 },
  { phrase: "and took the town. Historians still", startFrame: 1406, endFrame: 1476, line: 9 },
  { phrase: "argue about the details. The first", startFrame: 1479, endFrame: 1531, line: 10 },
  { phrase: "full account was written more than", startFrame: 1533, endFrame: 1570, line: 10 },
  { phrase: "forty years later. The dead", startFrame: 1574, endFrame: 1631, line: 10 },
  { phrase: "numbered somewhere between one", startFrame: 1633, endFrame: 1667, line: 10 },
  { phrase: "hundred fifty and ten thousand, all", startFrame: 1667, endFrame: 1743, line: 10 },
  { phrase: "killed by their own side.", startFrame: 1745, endFrame: 1784, line: 10 },
];
