// karaoke.ts - Timing TERUKUR WhisperX untuk Video34 Soccer War (History Rush #20).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model tiny, CPU, int8; cross-check model small): tiap frasa = kata pertama
// start s.d. kata terakhir end, frame = round(detik * 30). Kata-kata SAMA
// PERSIS dengan script/SCRIPT.md L1-L10 (163 kata). Normalisasi angka
// WhisperX (1969->nineteen sixty-nine, 300,000->three hundred thousand,
// 100->one hundred, 130,000->one hundred thirty thousand, 3,000->three
// thousand, 40->forty, 14->fourteenth, 18th->eighteenth) TIDAK mengubah
// teks frasa: frasa memakai ejaan naskah.
// 30 frasa, maks 35 karakter, 1 baris 46px (spesifikasi Lustig v3).
// SATU-SATUNYA sumber timing teks; komposisi membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "Two countries played soccer. Four", startFrame: 1, endFrame: 63, line: 1 },
  { phrase: "days later, thousands were dead. In", startFrame: 64, endFrame: 148, line: 1 },
  { phrase: "June nineteen sixty-nine, El", startFrame: 150, endFrame: 205, line: 2 },
  { phrase: "Salvador and Honduras played three", startFrame: 207, endFrame: 265, line: 2 },
  { phrase: "World Cup qualifiers, and the fans", startFrame: 268, endFrame: 328, line: 2 },
  { phrase: "turned violent. But the soccer was", startFrame: 333, endFrame: 409, line: 2 },
  { phrase: "only the spark. The real fight was", startFrame: 413, endFrame: 475, line: 3 },
  { phrase: "over land. El Salvador was crowded,", startFrame: 477, endFrame: 553, line: 3 },
  { phrase: "with too little land, so more than", startFrame: 559, endFrame: 608, line: 4 },
  { phrase: "three hundred thousand Salvadorans", startFrame: 619, endFrame: 656, line: 4 },
  { phrase: "had moved to Honduras. Then a", startFrame: 661, endFrame: 736, line: 4 },
  { phrase: "Honduran land reform law took that", startFrame: 737, endFrame: 801, line: 5 },
  { phrase: "land back and expelled Salvadoran", startFrame: 803, endFrame: 867, line: 5 },
  { phrase: "families from their farms. On July", startFrame: 868, endFrame: 938, line: 5 },
  { phrase: "fourteenth, nineteen sixty-nine, El", startFrame: 941, endFrame: 991, line: 6 },
  { phrase: "Salvador attacked, bombing Honduran", startFrame: 992, endFrame: 1046, line: 6 },
  { phrase: "airfields and marching across the", startFrame: 1048, endFrame: 1085, line: 6 },
  { phrase: "border. Its troops pushed forty", startFrame: 1086, endFrame: 1153, line: 6 },
  { phrase: "kilometres in a single day, and", startFrame: 1153, endFrame: 1196, line: 7 },
  { phrase: "captured the town of Nueva", startFrame: 1198, endFrame: 1241, line: 7 },
  { phrase: "Ocotepeque. For about one hundred", startFrame: 1248, endFrame: 1325, line: 7 },
  { phrase: "hours they fought, until the", startFrame: 1327, endFrame: 1369, line: 8 },
  { phrase: "Organization of American States", startFrame: 1371, endFrame: 1411, line: 8 },
  { phrase: "forced a ceasefire on July", startFrame: 1414, endFrame: 1458, line: 8 },
  { phrase: "eighteenth. Between two and three", startFrame: 1459, endFrame: 1525, line: 8 },
  { phrase: "thousand people were dead, and up", startFrame: 1525, endFrame: 1572, line: 9 },
  { phrase: "to one hundred thirty thousand", startFrame: 1573, endFrame: 1590, line: 9 },
  { phrase: "Salvadorans had fled. It was never", startFrame: 1606, endFrame: 1680, line: 9 },
  { phrase: "really about soccer. It was about", startFrame: 1683, endFrame: 1734, line: 10 },
  { phrase: "land, and who gets to live on it.", startFrame: 1737, endFrame: 1794, line: 10 },
];
