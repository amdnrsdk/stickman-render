// karaoke.ts - Timing TERUKUR WhisperX untuk Video49 335-Year War (History Rush #23).
// Dibangun dari alignment kata WhisperX pada mix.wav (audio/TIMING.md,
// model tiny + cross-check model small, CPU, int8): tiap frasa = kata pertama
// start s.d. kata terakhir end, frame = round(detik * 30). Kata-kata SAMA
// PERSIS dengan naskah L1-L10 (166 kata, hook skor 91 STRONG, 4 Des 2026).
// Normalisasi angka WhisperX (335, 1651, 1986, 1985, 17, "Silly" -> "Scilly",
// "335" -> "three hundred thirty-five") TIDAK mengubah
// teks frasa: frasa memakai ejaan naskah.
// v2 (4 Des 2026): L7 direkam ulang ("Three hundred, thirty-five", koma);
// frasa L7 di-align ulang word-level (realign_l7.py) karena aligner mix
// mengempiskan token '335' jadi 0,08 dtk.
// v3 (4 Des 2026): L3 direkam ulang atas pilihan bill ("The Dutch admiral
// demanded payment." ganti "Admiral Tromp demanded payment." - Casper
// tidak bisa melafalkan "Tromp", 18 varian ejaan semua terdengar "Trump");
// L3 baru 0,1920 dtk lebih pendek, jeda setelah L3 0,02 -> 0,2120 dtk
// sehingga L4-L10 mulai di waktu yang sama persis dengan v2. Frasa L7
// tetap di-align ulang word-level seperti v2.
// 28 frasa, maks 35 karakter, 1 baris 46px (spesifikasi Lustig v3).
// SATU-SATUNYA sumber timing teks; komposisi membaca file ini.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "Your country was at war for 335", startFrame: 3, endFrame: 68, line: 1 },
  { phrase: "years, and nobody told you. How did", startFrame: 75, endFrame: 147, line: 1 },
  { phrase: "a war from 1651 leave nobody dead", startFrame: 149, endFrame: 235, line: 1 },
  { phrase: "before peace came in 1986? March", startFrame: 237, endFrame: 304, line: 1 },
  { phrase: "1651. In England's civil war, a", startFrame: 309, endFrame: 395, line: 2 },
  { phrase: "Dutch admiral sailed to the Isles", startFrame: 398, endFrame: 452, line: 2 },
  { phrase: "of Scilly. Royalist ships from the", startFrame: 453, endFrame: 497, line: 2 },
  { phrase: "islands seized Dutch merchantmen.", startFrame: 500, endFrame: 552, line: 3 },
  { phrase: "The Dutch admiral demanded payment.", startFrame: 563, endFrame: 614, line: 3 },
  { phrase: "The answer was no, so one letter", startFrame: 624, endFrame: 677, line: 4 },
  { phrase: "says he declared war. Not England.", startFrame: 680, endFrame: 748, line: 4 },
  { phrase: "Only the islands. Months later, an", startFrame: 759, endFrame: 811, line: 4 },
  { phrase: "English fleet forced the Royalists", startFrame: 815, endFrame: 860, line: 5 },
  { phrase: "to surrender. The Dutch sailed home", startFrame: 862, endFrame: 916, line: 5 },
  { phrase: "without firing a shot. No battle", startFrame: 917, endFrame: 972, line: 5 },
  { phrase: "followed. Nobody died. No peace was", startFrame: 973, endFrame: 1041, line: 6 },
  { phrase: "signed, so on paper the war kept", startFrame: 1042, endFrame: 1106, line: 6 },
  { phrase: "going. Decades became centuries.", startFrame: 1107, endFrame: 1160, line: 6 },
  { phrase: "Three hundred thirty-five years", startFrame: 1170, endFrame: 1217, line: 7 },
  { phrase: "passed. The war was still on. In", startFrame: 1218, endFrame: 1292, line: 7 },
  { phrase: "1985, historian Roy Duncan wrote to", startFrame: 1292, endFrame: 1362, line: 8 },
  { phrase: "the Dutch embassy: are we still at", startFrame: 1363, endFrame: 1421, line: 8 },
  { phrase: "war? April 17, 1986: the Dutch", startFrame: 1422, endFrame: 1516, line: 8 },
  { phrase: "ambassador flew in by helicopter", startFrame: 1517, endFrame: 1564, line: 9 },
  { phrase: "with a scroll and declared peace.", startFrame: 1565, endFrame: 1618, line: 9 },
  { phrase: "Historians still argue whether the", startFrame: 1624, endFrame: 1671, line: 10 },
  { phrase: "war was real. One letter is the", startFrame: 1672, endFrame: 1728, line: 10 },
  { phrase: "only proof. One question ended it.", startFrame: 1733, endFrame: 1797, line: 10 },
];
