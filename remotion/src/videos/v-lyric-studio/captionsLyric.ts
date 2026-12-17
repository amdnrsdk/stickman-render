// Timing kata HASIL WhisperX per kalimat (tiny, CPU, int8, bahasa id;
// forced alignment untuk kata yang tiny salah dengar/gabung,
// lihat audio/WHISPERX.md).
// VO file bill (audio/vo-full.wav, md5 ce1e139b01224e3cca6d53d38fbd3aab,
// mono 24 kHz, 22,52 dtk), satu file, bukan per baris; isi VO tidak diubah.
// Mix 56,43 dtk (1693 frame), -15,0 LUFS, demo penuh 22,53-54,03 dtk,
// hening kartu penutup 54,03-56,43 dtk (lihat audio/build_mix.py).
// Naskah 52 kata caption / 52 kata lisan, pace 138,7 kata/mnt,
// SEDIKIT DI ATAS target 120-135 (lihat audio/MEASURE.md).
// Timing absolut file VO = timing mix (VO mulai 0.00 di mix).
// Kata dan urutan kalimat TIDAK berubah dari SCRIPT.md (teks ketikan bill).
// Token ejaan pakai forced alignment: "coding aesthetic" (diucapkan
// "koding esetik"), "Lyric Studio" (diucapkan "Lirik Studio"),
// "3D" (diucapkan "tiga D"), lihat audio/WHISPERX.md.
// L5 caption memakai teks ketikan "Nah, seperti ini hasilnya!"
// (tanda seru), meski diucapkan tanpa tanda seru.
export type KaraokeWord = { t: string; start: number; end: number };

export const CAPTIONS: KaraokeWord[][] = [
  [
    { t: "Mau ", start: 0.04, end: 0.18 },
    { t: "bikin ", start: 0.23, end: 0.53 },
    { t: "video ", start: 0.62, end: 0.86 },
    { t: "lyrics ", start: 0.9, end: 1.14 },
    { t: "lagu ", start: 1.17, end: 1.43 },
    { t: "dengan ", start: 1.47, end: 1.67 },
    { t: "tampilan ", start: 1.71, end: 2.07 },
    { t: "coding ", start: 2.12, end: 2.32 },
    { t: "aesthetic ", start: 2.36, end: 2.68 },
    { t: "seperti ", start: 2.73, end: 2.99 },
    { t: "ini?", start: 3.05, end: 3.31 },
  ],
  [
    { t: "Ternyata, ", start: 4.01, end: 4.85 },
    { t: "ada ", start: 5.29, end: 5.55 },
    { t: "repository ", start: 5.59, end: 6.11 },
    { t: "GitHub ", start: 6.17, end: 6.58 },
    { t: "yang ", start: 6.62, end: 6.78 },
    { t: "bisa ", start: 6.86, end: 7.09 },
    { t: "membantu ", start: 7.16, end: 7.47 },
    { t: "kamu ", start: 7.51, end: 7.71 },
    { t: "membuatnya.", start: 7.75, end: 8.27 },
  ],
  [
    { t: "Namanya ", start: 8.94, end: 9.42 },
    { t: "VS ", start: 9.76, end: 10.24 },
    { t: "Code ", start: 10.26, end: 10.42 },
    { t: "Lyric ", start: 10.5, end: 10.7 },
    { t: "Studio.", start: 10.76, end: 11.18 },
  ],
  [
    { t: "Dengan ", start: 11.75, end: 11.97 },
    { t: "tools ", start: 12.01, end: 12.23 },
    { t: "ini, ", start: 12.28, end: 12.62 },
    { t: "kamu ", start: 12.94, end: 13.12 },
    { t: "bisa ", start: 13.16, end: 13.34 },
    { t: "mengubah ", start: 13.39, end: 13.67 },
    { t: "lirik ", start: 13.69, end: 13.89 },
    { t: "lagu ", start: 13.94, end: 14.14 },
    { t: "menjadi ", start: 14.18, end: 14.5 },
    { t: "animasi ", start: 14.6, end: 15.1 },
    { t: "kode ", start: 15.22, end: 15.46 },
    { t: "bergaya ", start: 15.51, end: 15.93 },
    { t: "VS ", start: 16.07, end: 16.54 },
    { t: "Code, ", start: 16.55, end: 16.75 },
    { t: "lengkap ", start: 17.14, end: 17.36 },
    { t: "dengan ", start: 17.4, end: 17.56 },
    { t: "efek ", start: 17.64, end: 17.8 },
    { t: "kamera ", start: 17.84, end: 18.16 },
    { t: "3D ", start: 18.22, end: 18.58 },
    { t: "dan ", start: 18.7, end: 18.86 },
    { t: "visual ", start: 18.98, end: 19.4 },
    { t: "yang ", start: 19.42, end: 19.54 },
    { t: "cinematic.", start: 19.6, end: 20.03 },
  ],
  [
    { t: "Nah, ", start: 20.84, end: 21.02 },
    { t: "seperti ", start: 21.4, end: 21.66 },
    { t: "ini ", start: 21.7, end: 21.8 },
    { t: "hasilnya!", start: 21.84, end: 22.2 },
  ],
];
