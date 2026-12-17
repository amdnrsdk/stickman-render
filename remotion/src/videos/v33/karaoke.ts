// karaoke.ts - Timing TERUKUR WhisperX untuk Video33 PENUMPANG TERAKHIR.
// Frasa = cluster kata WhisperX (audio/TIMING-33.md), VO lokal Casper speed 97.
// "Joko menoleh." (L9): onset 43,53 dtk dari penempatan stitch, ujung 44,51
// dtk terverifikasi silencedetect (WhisperX melewat 2 kata ini).
// L8 dipecah 3 frasa pendek supaya tidak meluber keluar frame (S11).
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number; highlight?: string };

export const KARAOKE: KaraokePhrase[] = [
  { phrase: "Jam setengah dua belas malam,", startFrame: 11, endFrame: 60, line: 1 },
  { phrase: "Joko masih mangkal di ujung gang.", startFrame: 74, endFrame: 134, line: 1 },
  { phrase: "Seorang perempuan berdiri", startFrame: 150, endFrame: 195, line: 2 },
  { phrase: "di bawah lampu yang berkedip,", startFrame: 196, endFrame: 244, line: 2 },
  { phrase: "lalu melambai pelan.", startFrame: 255, endFrame: 292, line: 2 },
  { phrase: "Tolong antar saya", startFrame: 308, endFrame: 333, line: 3 },
  { phrase: "ke Gang Melati nomor tujuh,", startFrame: 334, endFrame: 385, line: 3, highlight: "tujuh," },
  { phrase: "katanya, pelan sekali.", startFrame: 399, endFrame: 446, line: 3 },
  { phrase: "Joko mengangguk.", startFrame: 464, endFrame: 494, line: 4 },
  { phrase: "Jalanan sepi,", startFrame: 514, endFrame: 540, line: 4 },
  { phrase: "hanya suara motornya", startFrame: 554, endFrame: 583, line: 4 },
  { phrase: "yang terdengar.", startFrame: 584, endFrame: 613, line: 4 },
  { phrase: "Di tengah jalan,", startFrame: 627, endFrame: 652, line: 5 },
  { phrase: "Joko melirik spionnya.", startFrame: 664, endFrame: 707, line: 5, highlight: "spionnya." },
  { phrase: "Jok belakang kosong.", startFrame: 738, endFrame: 778, line: 5, highlight: "kosong." },
  { phrase: "Tapi di bahunya terasa ada", startFrame: 793, endFrame: 850, line: 6 },
  { phrase: "tangan yang ringan. Dingin.", startFrame: 851, endFrame: 908, line: 6, highlight: "Dingin." },
  { phrase: "Sampai di alamat itu,", startFrame: 926, endFrame: 974, line: 7 },
  { phrase: "rumahnya gelap dan berdebu,", startFrame: 975, endFrame: 1022, line: 7 },
  { phrase: "sudah lama tak berpenghuni.", startFrame: 1033, endFrame: 1074, line: 7 },
  { phrase: "Perempuan itu turun,", startFrame: 1088, endFrame: 1124, line: 8 },
  { phrase: "membayar dengan uang", startFrame: 1134, endFrame: 1169, line: 8 },
  { phrase: "seratus rupiah tahun 1987.", startFrame: 1172, endFrame: 1229, line: 8, highlight: "1987." },
  { phrase: "Joko menoleh.", startFrame: 1306, endFrame: 1335, line: 9 },
  { phrase: "Perempuan itu sudah tidak ada.", startFrame: 1357, endFrame: 1408, line: 9 },
  { phrase: "Hanya uang itu di tangannya.", startFrame: 1433, endFrame: 1478, line: 9 },
  { phrase: "Keesokan malamnya,", startFrame: 1492, endFrame: 1527, line: 10 },
  { phrase: "di ujung gang yang sama,", startFrame: 1541, endFrame: 1585, line: 10 },
  { phrase: "perempuan itu melambai lagi.", startFrame: 1600, endFrame: 1653, line: 10, highlight: "lagi." },
  // L11 teks saja (tanpa VO), tampil sepanjang S15 sebagai subtitle loop.
  { phrase: "Jam setengah dua belas malam,", startFrame: 1680, endFrame: 1740, line: 11 },
  { phrase: "Joko masih mangkal di ujung gang.", startFrame: 1740, endFrame: 1799, line: 11 },
];
