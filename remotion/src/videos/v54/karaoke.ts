// karaoke.ts - Timing TERUKUR WhisperX untuk Video54 Stray Dog (History Rush #28).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model tiny + cross-check model small, CPU, int8): tiap frasa = kata pertama
// start s.d. kata terakhir end, frame = round(detik * 30). Kata-kata SAMA
// PERSIS dengan naskah L1-L10 (165 kata, hook skor 92 STRONG).
// Normalisasi WhisperX ("sentries" -> "centuries" tiny-only,
// "Sofia" -> "Sophia" tiny-only, "apologize, punish" -> "apologized,
// punished" artefak LM konteks mix, "£45,000" -> "45,000 pounds")
// TIDAK mengubah teks frasa: frasa memakai ejaan naskah. Ejaan fonetik
// TTS L6/L7 "Petrich" -> "Peh-tritch" + koma L7 "stopped it, hours"
// (lihat TIMING.md) juga TIDAK mengubah teks frasa.
// Tidak ada perbaikan timing per klip: batas L6/L7 bersih di aligner mix
// (L6 'Nations.' berakhir 35.98, L7 'The' mulai 37.10, kedua model sepakat).
// Packing frasa: dynamic programming (bukan greedy): tiap frasa maks 35
// karakter DAN span >= 31 frame. SATU-SATUNYA sumber timing teks; komposisi
// membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "In 1925, your dog crossed your", startFrame: 2, endFrame: 64, line: 1 },
  { phrase: "border, and 20,000 soldiers went", startFrame: 65, endFrame: 124, line: 1 },
  { phrase: "to war over it. Before it ended,", startFrame: 125, endFrame: 173, line: 1 },
  { phrase: "170 people were dead. But why? A", startFrame: 173, endFrame: 285, line: 1 },
  { phrase: "Greek soldier chased his dog", startFrame: 287, endFrame: 323, line: 2 },
  { phrase: "across the border. Bulgarian", startFrame: 324, endFrame: 360, line: 2 },
  { phrase: "sentries shot him dead. A captain", startFrame: 362, endFrame: 428, line: 2 },
  { phrase: "walked out under a white flag to", startFrame: 430, endFrame: 462, line: 3 },
  { phrase: "talk. He was shot too. Greece's", startFrame: 464, endFrame: 545, line: 3 },
  { phrase: "dictator, General Pangalos,", startFrame: 546, endFrame: 585, line: 4 },
  { phrase: "gave Bulgaria 48 hours: apologize,", startFrame: 594, endFrame: 656, line: 4 },
  { phrase: "punish the shooters, and pay 2", startFrame: 656, endFrame: 703, line: 4 },
  { phrase: "million francs. Bulgaria called it", startFrame: 706, endFrame: 771, line: 4 },
  { phrase: "a misunderstanding and offered an", startFrame: 775, endFrame: 817, line: 5 },
  { phrase: "inquiry. Pangalos refused, and sent", startFrame: 818, endFrame: 877, line: 5 },
  { phrase: "20,000 soldiers in. They marched", startFrame: 881, endFrame: 951, line: 5 },
  { phrase: "on Petrich. Outnumbered, Bulgaria's", startFrame: 952, endFrame: 1007, line: 6 },
  { phrase: "army held back, and Sofia", startFrame: 1009, endFrame: 1050, line: 6 },
  { phrase: "called the League of Nations. The", startFrame: 1052, endFrame: 1115, line: 6 },
  { phrase: "League stopped it hours before the", startFrame: 1116, endFrame: 1156, line: 7 },
  { phrase: "attack on Petrich. In 10 days, more", startFrame: 1156, endFrame: 1214, line: 7 },
  { phrase: "than 170 people were dead. Then", startFrame: 1215, endFrame: 1288, line: 7 },
  { phrase: "came the bill. The League ordered", startFrame: 1289, endFrame: 1334, line: 8 },
  { phrase: "Greece to pay Bulgaria £45,000.", startFrame: 1336, endFrame: 1389, line: 8 },
  { phrase: "Two years earlier, Italy had", startFrame: 1423, endFrame: 1462, line: 9 },
  { phrase: "invaded Greece's Corfu, and Greece", startFrame: 1464, endFrame: 1520, line: 9 },
  { phrase: "had paid Italy. Now Greece paid", startFrame: 1521, endFrame: 1579, line: 9 },
  { phrase: "again. Greece demanded 2 million", startFrame: 1580, endFrame: 1680, line: 9 },
  { phrase: "francs, and paid £45,000 instead.", startFrame: 1681, endFrame: 1744, line: 10 },
  { phrase: "All because a dog crossed a border.", startFrame: 1756, endFrame: 1797, line: 10 },
];
