// karaoke.ts - Timing TERUKUR WhisperX untuk Video55 War of the Bucket (History Rush #29).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model SMALL sebagai primer + cross-check model tiny, CPU, int8): tiap frasa
// = kata pertama start s.d. kata terakhir end, frame = round(detik * 30).
// Kata-kata SAMA PERSIS dengan naskah L1-L10 (165 kata, hook skor 93 STRONG).
// Aligner tiny MENJATUHKAN kata L2+L3 (136 token vs 166 small), jadi tiny
// TIDAK dipakai sebagai sumber timing di video ini; small lengkap 165/165.
// Normalisasi WhisperX ("neighbour" -> "neighbor" x2) dan ejaan fonetik TTS
// "Monteveglio" -> "Monte-vay-LEE-oh" (small menulis "Montevay-Lio" /
// "Montevay Leo") TIDAK mengubah teks frasa: frasa memakai ejaan naskah.
// Tidak ada perbaikan timing per klip: batas antar baris bersih di aligner
// small (L9 'bucket.' berakhir 51.42, L10 'Seven' mulai 53.06).
// Packing frasa: dynamic programming (bukan greedy): tiap frasa maks 35
// karakter DAN span >= 31 frame. SATU-SATUNYA sumber timing teks; komposisi
// membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "Your neighbour stole your bucket", startFrame: 2, endFrame: 38, line: 1 },
  { phrase: "in 1325, so you sent", startFrame: 41, endFrame: 86, line: 1 },
  { phrase: "32,000 men to war. Before it ended,", startFrame: 92, endFrame: 154, line: 1 },
  { phrase: "2,000 were dead. But why? Bologna", startFrame: 160, endFrame: 259, line: 1 },
  { phrase: "and Modena were neighbours, rivals:", startFrame: 261, endFrame: 307, line: 2 },
  { phrase: "Bologna backed the Pope, Modena", startFrame: 318, endFrame: 362, line: 2 },
  { phrase: "the Emperor. Legend says Modena", startFrame: 364, endFrame: 431, line: 2 },
  { phrase: "stole a bucket from a Bologna", startFrame: 433, endFrame: 470, line: 3 },
  { phrase: "well, and Bologna demanded it back.", startFrame: 471, endFrame: 526, line: 3 },
  { phrase: "But the real spark was a castle:", startFrame: 556, endFrame: 592, line: 4 },
  { phrase: "in September 1325, Modena seized", startFrame: 604, endFrame: 671, line: 4 },
  { phrase: "Monteveglio, Bologna's fortress.", startFrame: 674, endFrame: 728, line: 4 },
  { phrase: "Bologna raised 32,000 men to", startFrame: 752, endFrame: 810, line: 5 },
  { phrase: "take it back. Modena fielded only", startFrame: 811, endFrame: 858, line: 5 },
  { phrase: "7,000. On 15 November 1325, they", startFrame: 860, endFrame: 964, line: 5 },
  { phrase: "met at Zappolino. In two hours,", startFrame: 965, endFrame: 1019, line: 6 },
  { phrase: "the smaller army smashed the bigger", startFrame: 1024, endFrame: 1069, line: 6 },
  { phrase: "one. About 2,000 men were killed,", startFrame: 1071, endFrame: 1140, line: 6 },
  { phrase: "and Modena chased the survivors to", startFrame: 1147, endFrame: 1191, line: 7 },
  { phrase: "Bologna's gates. At a well outside", startFrame: 1192, endFrame: 1272, line: 7 },
  { phrase: "Porta San Felice, the winners", startFrame: 1272, endFrame: 1317, line: 8 },
  { phrase: "grabbed a wooden bucket and took", startFrame: 1319, endFrame: 1359, line: 8 },
  { phrase: "it home. In January 1326, peace", startFrame: 1360, endFrame: 1450, line: 8 },
  { phrase: "returned Monteveglio to Bologna.", startFrame: 1452, endFrame: 1507, line: 9 },
  { phrase: "But not the bucket. Seven hundred", startFrame: 1515, endFrame: 1604, line: 9 },
  { phrase: "years later, the bucket is still in", startFrame: 1605, endFrame: 1650, line: 10 },
  { phrase: "Modena. Bologna never got it back.", startFrame: 1651, endFrame: 1701, line: 10 },
  { phrase: "The war was real, but the bucket", startFrame: 1713, endFrame: 1759, line: 10 },
  { phrase: "was the trophy, not the cause.", startFrame: 1761, endFrame: 1797, line: 10 },
];
