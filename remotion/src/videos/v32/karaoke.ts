// karaoke.ts - Timing TERUKUR WhisperX untuk Video32 YANG IKUT PULANG (VO v3).
// Dibangun dari alignment kata WhisperX pada voice120-v3-alvar.wav
// (audio120/TIMING-120-v3.md, model tiny, CPU, int8): tiap frasa = kata
// pertama start s.d. kata terakhir end, frame = round(detik * 30).
// Kata-kata SAMA PERSIS dengan SCRIPT-120.md (15 segmen: L1-L13 + D1/D2).
// Frasa bertanda ESTIMASI mengandung kata yang tidak ter-align WhisperX
// (kata bergabung di transkrip, mis. 'Ardipulong', 'disini'); span-nya
// diinterpolasi dari kata ter-align terdekat.
export type KaraokePhrase = { phrase: string; startFrame: number; endFrame: number; line: number };

export const KARAOKE: KaraokePhrase[] = [

  { phrase: "Jam dua tiga belas dini", startFrame: 11, endFrame: 53, line: 1 }, // ESTIMASI
  { phrase: "hari.", startFrame: 53, endFrame: 68, line: 1 },
  { phrase: "Ardi pulang sendirian,", startFrame: 86, endFrame: 121, line: 1 }, // ESTIMASI
  { phrase: "melewati jalan sawah yang sepi", startFrame: 134, endFrame: 186, line: 1 }, // ESTIMASI
  { phrase: "dan gelap.", startFrame: 188, endFrame: 202, line: 1 }, // ESTIMASI
  { phrase: "Angin berdesir di antara padi.", startFrame: 222, endFrame: 283, line: 2 },
  { phrase: "Lalu, ada yang memanggil namanya.", startFrame: 302, endFrame: 362, line: 2 },
  { phrase: "Suara itu suara ibunya.", startFrame: 383, endFrame: 425, line: 2 },
  { phrase: "Ardi teringat pesan neneknya.", startFrame: 442, endFrame: 502, line: 3 }, // ESTIMASI
  { phrase: "Kalau ada yang memanggil dari", startFrame: 522, endFrame: 577, line: 3 },
  { phrase: "tengah sawah setelah malam,", startFrame: 579, endFrame: 632, line: 3 }, // ESTIMASI
  { phrase: "jangan pernah menoleh.", startFrame: 658, endFrame: 713, line: 3 }, // ESTIMASI
  { phrase: "Ia menahan napas.", startFrame: 713, endFrame: 765, line: 4 }, // ESTIMASI
  { phrase: "Suara itu datang lagi,", startFrame: 782, endFrame: 819, line: 4 },
  { phrase: "kali ini tepat di belakang", startFrame: 831, endFrame: 886, line: 4 }, // ESTIMASI
  { phrase: "telinganya.", startFrame: 886, endFrame: 911, line: 4 }, // ESTIMASI
  { phrase: "Ardi merinding.", startFrame: 911, endFrame: 945, line: 4 }, // ESTIMASI
  { phrase: "Di pos ronda, lampunya berkedip.", startFrame: 945, endFrame: 1012, line: 5 }, // ESTIMASI
  { phrase: "Anjing tetangga menggonggong keras,", startFrame: 1027, endFrame: 1079, line: 5 }, // ESTIMASI
  { phrase: "lalu diam mendadak,", startFrame: 1087, endFrame: 1114, line: 5 }, // ESTIMASI
  { phrase: "seperti melihat sesuatu yang tidak", startFrame: 1124, endFrame: 1170, line: 5 },
  { phrase: "terlihat di kegelapan ujung jalan.", startFrame: 1172, endFrame: 1221, line: 5 },
  { phrase: "Ardi melirik spionnya.", startFrame: 1246, endFrame: 1288, line: 6 },
  { phrase: "Di kaca itu,", startFrame: 1306, endFrame: 1328, line: 6 },
  { phrase: "ada bayangan perempuan berambut panjang.", startFrame: 1341, endFrame: 1402, line: 6 }, // ESTIMASI
  { phrase: "Ia menoleh, jalanan kosong.", startFrame: 1423, endFrame: 1481, line: 6 }, // ESTIMASI
  { phrase: "Tiba-tiba motornya batuk,", startFrame: 1499, endFrame: 1551, line: 7 },
  { phrase: "lalu mati dan tidak mau", startFrame: 1567, endFrame: 1614, line: 7 },
  { phrase: "menyala lagi.", startFrame: 1615, endFrame: 1635, line: 7 }, // ESTIMASI
  { phrase: "Lampu jalan di belakangnya padam", startFrame: 1653, endFrame: 1701, line: 7 }, // ESTIMASI
  { phrase: "satu-satu, seperti ada yang berjalan", startFrame: 1701, endFrame: 1764, line: 7 }, // ESTIMASI
  { phrase: "melewatinya.", startFrame: 1765, endFrame: 1781, line: 7 },
  { phrase: "Tangannya gemetar menelepon ibu.", startFrame: 1802, endFrame: 1867, line: 8 }, // ESTIMASI
  { phrase: "Tidak diangkat.", startFrame: 1880, endFrame: 1903, line: 8 },
  { phrase: "Ia menelepon sekali lagi,", startFrame: 1923, endFrame: 1961, line: 8 }, // ESTIMASI
  { phrase: "hanya bunyi tut yang panjang.", startFrame: 1969, endFrame: 2018, line: 8 }, // ESTIMASI
  { phrase: "Ia mencoba starter sekali lagi,", startFrame: 2036, endFrame: 2082, line: 8 },
  { phrase: "yang keempat,", startFrame: 2090, endFrame: 2106, line: 8 },
  { phrase: "dan motor itu batuk lalu", startFrame: 2119, endFrame: 2164, line: 8 },
  { phrase: "hidup.", startFrame: 2165, endFrame: 2173, line: 8 },
  { phrase: "Tanpa pikir panjang,", startFrame: 2186, endFrame: 2221, line: 9 },
  { phrase: "Ardi menarik gas sekuat-kuatnya.", startFrame: 2237, endFrame: 2296, line: 9 }, // ESTIMASI
  { phrase: "Jantungnya berdebar kencang,", startFrame: 2314, endFrame: 2365, line: 9 }, // ESTIMASI
  { phrase: "sawah berlalu begitu cepat di", startFrame: 2365, endFrame: 2416, line: 9 }, // ESTIMASI
  { phrase: "belakangnya.", startFrame: 2417, endFrame: 2445, line: 9 },
  { phrase: "Akhirnya rumah yang sudah ia", startFrame: 2448, endFrame: 2499, line: 10 },
  { phrase: "kenal seumur hidupnya terlihat.", startFrame: 2500, endFrame: 2551, line: 10 },
  { phrase: "Lampu teras menyala hangat,", startFrame: 2565, endFrame: 2607, line: 10 }, // ESTIMASI
  { phrase: "tapi berkedip,", startFrame: 2619, endFrame: 2648, line: 10 },
  { phrase: "seperti baru saja disentuh seseorang.", startFrame: 2660, endFrame: 2716, line: 10 }, // ESTIMASI
  { phrase: "Ibunya sudah menunggu di pintu.", startFrame: 2734, endFrame: 2789, line: 11 },
  { phrase: "Katanya, lampu teras berkedip sejak", startFrame: 2804, endFrame: 2871, line: 11 },
  { phrase: "tadi, dan anjing tetangga diam", startFrame: 2873, endFrame: 2938, line: 11 }, // ESTIMASI
  { phrase: "sejak Ardi pergi sore tadi.", startFrame: 2940, endFrame: 2985, line: 11 },
  { phrase: "Kamu pulang sendirian, kan?", startFrame: 3000, endFrame: 3043, line: 12 }, // ESTIMASI
  { phrase: "Ardi mengangguk pelan.", startFrame: 3061, endFrame: 3101, line: 12 }, // ESTIMASI
  { phrase: "Lega rasanya sudah sampai di", startFrame: 3120, endFrame: 3165, line: 12 },
  { phrase: "rumah.", startFrame: 3166, endFrame: 3177, line: 12 },
  { phrase: "Belum, Bu.", startFrame: 3206, endFrame: 3231, line: 13 }, // ESTIMASI
  { phrase: "Aku masih di sini.", startFrame: 3251, endFrame: 3277, line: 13 }, // ESTIMASI
];
