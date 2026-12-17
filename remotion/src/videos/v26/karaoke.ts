// karaoke.ts - Timing TERUKUR WhisperX untuk Video26 Anglo-Zanzibar War (History Rush #17).
// Dibangun dari alignment PER BARIS (audio/wx-lines/lineN.json, model tiny,
// CPU, int8) yang dipetakan ke waktu mix lewat build_mix.py VO+SPANS:
// tiap frasa = kata pertama start s.d. kata terakhir end, frame = round(detik * 30).
// Kata-kata SAMA PERSIS dengan SCRIPT.md L1-L10 (164 kata). Pemetaan posisi dipakai
// untuk kata yang dieja WhisperX berbeda tapi bunyinya sama (the 27th->27,
// thirty-eight->38, Barghash->Bargash, nine->9, nine forty->940,
// Five hundred->500, Thirty-eight->38); teks frasa TIDAK diubah.
// 37 frasa, maks 35 karakter, 1 baris 46px (spesifikasi Lustig v3).
// SATU-SATUNYA sumber timing teks; komposisi membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "On August the 27th,", startFrame: 12, endFrame: 25, line: 1 },
  { phrase: "1896, a war started and ended in", startFrame: 26, endFrame: 52, line: 1 },
  { phrase: "thirty-eight minutes.", startFrame: 53, endFrame: 65, line: 1 },
  { phrase: "Two days earlier,", startFrame: 185, endFrame: 205, line: 2 },
  { phrase: "the Sultan of Zanzibar had died.", startFrame: 211, endFrame: 256, line: 2 },
  { phrase: "Khalid bin Barghash seized the", startFrame: 271, endFrame: 317, line: 2 },
  { phrase: "palace and crowned himself sultan.", startFrame: 318, endFrame: 369, line: 2 },
  { phrase: "Britain had already chosen another", startFrame: 397, endFrame: 445, line: 3 },
  { phrase: "man. They gave Khalid one hour to", startFrame: 447, endFrame: 521, line: 3 },
  { phrase: "leave the palace.", startFrame: 523, endFrame: 545, line: 3 },
  { phrase: "Khalid refused.", startFrame: 586, endFrame: 613, line: 4 },
  { phrase: "He would not lower his flag,", startFrame: 625, endFrame: 664, line: 4 },
  { phrase: "and he did not believe the British", startFrame: 674, endFrame: 715, line: 4 },
  { phrase: "would fire.", startFrame: 716, endFrame: 731, line: 4 },
  { phrase: "At nine in the morning,", startFrame: 772, endFrame: 796, line: 5 },
  { phrase: "five British warships opened fire", startFrame: 802, endFrame: 849, line: 5 },
  { phrase: "on the palace.", startFrame: 851, endFrame: 867, line: 5 },
  { phrase: "In two minutes,", startFrame: 896, endFrame: 914, line: 6 },
  { phrase: "the palace was collapsing.", startFrame: 921, endFrame: 956, line: 6 },
  { phrase: "His guns were gone,", startFrame: 968, endFrame: 994, line: 6 },
  { phrase: "and his only ship was sinking.", startFrame: 1001, endFrame: 1047, line: 6 },
  { phrase: "By nine forty,", startFrame: 1087, endFrame: 1106, line: 7 },
  { phrase: "it was over.", startFrame: 1112, endFrame: 1154, line: 7 },
  { phrase: "Five hundred of Khalid's men lay", startFrame: 1156, endFrame: 1186, line: 7 },
  { phrase: "dead or wounded.", startFrame: 1188, endFrame: 1210, line: 7 },
  { phrase: "One British sailor was hurt.", startFrame: 1229, endFrame: 1259, line: 7 },
  { phrase: "Khalid fled to the German", startFrame: 1299, endFrame: 1329, line: 8 },
  { phrase: "consulate. By the afternoon,", startFrame: 1330, endFrame: 1377, line: 8 },
  { phrase: "Hamud sat on the throne,", startFrame: 1384, endFrame: 1415, line: 8 },
  { phrase: "Britain's chosen sultan.", startFrame: 1421, endFrame: 1454, line: 8 },
  { phrase: "Thirty-eight minutes.", startFrame: 1501, endFrame: 1514, line: 9 },
  { phrase: "That is all it took for an empire", startFrame: 1527, endFrame: 1567, line: 9 },
  { phrase: "to pick a king.", startFrame: 1569, endFrame: 1588, line: 9 },
  { phrase: "The shortest war in history was not", startFrame: 1618, endFrame: 1663, line: 10 },
  { phrase: "won by an army.", startFrame: 1665, endFrame: 1690, line: 10 },
  { phrase: "It was won by a clock and five", startFrame: 1702, endFrame: 1754, line: 10 },
  { phrase: "warships.", startFrame: 1756, endFrame: 1770, line: 10 },
];
