// generated from work/words.json (user voiceover, script-aligned)
export const SUBS = [
{"a": 0, "b": 49, "t": "Orang ini digaji hampir"},
{"a": 50, "b": 109, "t": "300 juta rupiah…"},
{"a": 110, "b": 156, "t": "cuma buat rebahan."},
{"a": 161, "b": 191, "t": "Ini bukan bercanda."},
{"a": 192, "b": 268, "t": "Lowongan ini beneran dibuka NASA."},
{"a": 272, "b": 307, "t": "Syaratnya cuma satu:"},
{"a": 309, "b": 363, "t": "kamu harus tiduran di kasur…"},
{"a": 365, "b": 413, "t": "selama 70 hari."},
{"a": 414, "b": 444, "t": "Nonstop."},
{"a": 445, "b": 512, "t": "Kedengarannya kayak kerjaan impian, kan?"},
{"a": 513, "b": 551, "t": "Tapi tunggu dulu."},
{"a": 552, "b": 590, "t": "Kasurnya nggak datar."},
{"a": 591, "b": 615, "t": "Kepalanya dibuat lebih"},
{"a": 616, "b": 651, "t": "rendah dari kaki."},
{"a": 652, "b": 698, "t": "Dan kamu nggak boleh bangun."},
{"a": 699, "b": 716, "t": "Sama."},
{"a": 717, "b": 741, "t": "Sekali."},
{"a": 755, "b": 768, "t": "Makan?"},
{"a": 769, "b": 803, "t": "Di kasur."},
{"a": 804, "b": 812, "t": "Mandi?"},
{"a": 813, "b": 837, "t": "Sambil tiduran."},
{"a": 838, "b": 872, "t": "Ke toilet?"},
{"a": 873, "b": 906, "t": "…ya, di kasur juga."},
{"a": 908, "b": 963, "t": "Bahkan di salah satu penelitian"},
{"a": 964, "b": 1000, "t": "satu bahu harus selalu"},
{"a": 1001, "b": 1028, "t": "nempel ke kasur"},
{"a": 1029, "b": 1092, "t": "24 jam sehari."},
{"a": 1101, "b": 1132, "t": "Minggu pertama"},
{"a": 1133, "b": 1202, "t": "kepala pusing dan wajah bengkak."},
{"a": 1203, "b": 1219, "t": "Lama-lama"},
{"a": 1220, "b": 1253, "t": "ototnya mengecil…"},
{"a": 1254, "b": 1312, "t": "dan tulangnya mulai melemah."},
{"a": 1313, "b": 1383, "t": "Follow buat kisah aneh berikutnya…"},
{"a": 1385, "b": 1424, "t": "karena alasan NASA melakukan"},
{"a": 1425, "b": 1485, "t": "ini ternyata bukan main-main."},
{"a": 1492, "b": 1513, "t": "Ternyata"},
{"a": 1514, "b": 1567, "t": "tiduran dengan kepala di bawah"},
{"a": 1568, "b": 1610, "t": "bikin tubuh mengalami hal yang"},
{"a": 1611, "b": 1659, "t": "sama persis dengan astronot"},
{"a": 1660, "b": 1689, "t": "di luar angkasa."},
{"a": 1695, "b": 1741, "t": "Cairan naik ke kepala"},
{"a": 1742, "b": 1785, "t": "otot dan tulang melemah karena"},
{"a": 1786, "b": 1828, "t": "tidak menahan berat badan."},
{"a": 1829, "b": 1883, "t": "Jadi NASA bisa menguji obat"},
{"a": 1884, "b": 1933, "t": "dan olahraga untuk astronot…"},
{"a": 1934, "b": 1964, "t": "tanpa harus terbang"},
{"a": 1965, "b": 1998, "t": "ke luar angkasa."},
{"a": 2002, "b": 2030, "t": "Semua ini buat"},
{"a": 2031, "b": 2076, "t": "persiapan misi panjang"},
{"a": 2077, "b": 2117, "t": "termasuk ke Mars."},
{"a": 2127, "b": 2159, "t": "Setelah 70 hari"},
{"a": 2160, "b": 2192, "t": "mereka harus belajar jalan"},
{"a": 2193, "b": 2231, "t": "lagi dari awal."},
{"a": 2233, "b": 2243, "t": "Jadi…"},
{"a": 2244, "b": 2301, "t": "masih mau digaji buat rebahan?"}
];
// binary search: active cue text at frame f, or '' between cues
export const subAt = (f) => {
  let lo = 0, hi = SUBS.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1, c = SUBS[mid];
    if (f < c.a) hi = mid - 1;
    else if (f > c.b) lo = mid + 1;
    else return c.t;
  }
  return '';
};
