import type {
  BloomCode,
  BookRecord,
  ErrorCategory,
  MaterialUnit,
} from '../types/user';

export const K5_CREATED_MS = 1735776000000;
export const K5_BOOK_ID = 'builtin-mat-k5';
export const K5_BOOK_TITLE = 'Matematika untuk SD/MI Kelas V';
export const K5_BOOK_AUTHOR = 'Meita Fitrianawati, Ika Surtiani, Afit Istiandaru';

export const KELAS_5_BOOK: BookRecord = {
  id: K5_BOOK_ID,
  ownerId: 'builtin',
  title: K5_BOOK_TITLE,
  category: 'Matematika',
  author: K5_BOOK_AUTHOR,
  publisher: 'Pusat Perbukuan Kemendikbudristek',
  publishYear: '2022',
  roleType: 'utama',
  fileName: 'Matematika-BS-KLS-V.pdf',
  unreadablePages: '-',
  summary:
    'Buku teks resmi Kurikulum Merdeka Matematika SD/MI Kelas V (ISBN 978-602-427-916-5) mencakup 9 bab: Bilangan Cacah Sampai 100.000, KPK dan FPB, Bilangan Pecahan, Keliling Bangun Datar, Luas Daerah Bangun Datar, Sudut, Membandingkan Ciri-Ciri Bangun Datar, Data, serta Bilangan Cacah Sampai 1.000.000.',
  status: 'approved',
  createdAtMs: K5_CREATED_MS,
  updatedAtMs: K5_CREATED_MS,
};

export interface RawK5Question {
  chapterNumber: number;
  chapterTitle: string;
  subPackageIndex: 1 | 2 | 3 | 4;
  pageNumber: string;
  bloomLevel: BloomCode;
  errorFocus: ErrorCategory;
  indicator: string;
  prompt: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanation: string;
  diagramJson?: string;
}

export const KELAS_5_MATERIALS: MaterialUnit[] = [
  {
    id: 'builtin-mat-k5-bab1',
    ownerId: 'builtin',
    bookId: K5_BOOK_ID,
    bookTitle: K5_BOOK_TITLE,
    bookAuthor: K5_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 5 SD',
    chapterNumber: 1,
    chapterTitle: 'Bilangan Cacah Sampai 100.000',
    subchapterTitle:
      'Membaca-Menulis, Nilai Tempat, Membandingkan-Mengurutkan, Komposisi-Dekomposisi, dan Operasi Hitung',
    pageRange: 'hal. 1–28',
    summary:
      'Bilangan cacah 5 angka sampai 100.000 memiliki lima nilai tempat: puluh ribuan, ribuan, ratusan, puluhan, dan satuan. Untuk membandingkan dua bilangan, periksa digit mulai dari nilai tempat terbesar (puluh ribuan) ke kanan. Komposisi menggabungkan nilai tempat (termasuk pecahan uang) menjadi bilangan utuh, sedangkan dekomposisi menguraikannya untuk memudahkan penjumlahan, pengurangan, perkalian, dan pembagian.',
    definitions:
      '1. Puluh Ribuan: nilai tempat kelima dari kanan bernilai kelipatan 10.000.\n2. Komposisi: menyusun angka nilai tempat (atau pecahan uang) menjadi bilangan utuh.\n3. Dekomposisi: menguraikan bilangan menjadi bentuk penjumlahan nilai tempatnya.\n4. Operasi Hitung Cacah: penjumlahan, pengurangan, perkalian, dan pembagian pada bilangan sampai 100.000.',
    formulas:
      '• Dekomposisi abcde = (a × 10.000) + (b × 1.000) + (c × 100) + (d × 10) + e\n• Urutan perbandingan: Puluh Ribuan → Ribuan → Ratusan → Puluhan → Satuan\n• Hubungan perkalian & pembagian: a × b = c ⇔ c : b = a (b ≠ 0)',
    examples:
      '1) Harga obat Asep Rp66.500 dibaca "enam puluh enam ribu lima ratus rupiah".\n2) Kecamatan Kayu Tanam berpenduduk 26.932 jiwa = 13.354 laki-laki + 13.578 perempuan.\n3) Dekomposisi 38.600 = 3×10.000 + 8×1.000 + 6×100 + 0×10 + 0×1.\n4) Uji Kompetensi: 76.598 + 12.456 = 89.054; 67.032 : 147 = 456; 567 × 98 = 55.566.',
    mathTricks:
      '• Trik Pembulatan Kompensasi: 567 × 98 = 567 × (100 − 2) = 56.700 − 1.134 = 55.566!\n• Trik Hitung Uang Belanja: kelompokkan dulu puluhan ribu dan ribuan (misal 2×23.500 + 2×15.000 = 47.000 + 30.000 = 77.000, lalu kembalian dari 100.000 = 23.000).\n• Trik Cek Pembagian Besar: uji digit satuan hasil kali pembagi × hasil bagi (misal 147 × 456 berakhiran 7 × 6 = 42 → satuan 2).',
    diagramJson: '',
    createdAtMs: K5_CREATED_MS,
  },
  {
    id: 'builtin-mat-k5-bab2',
    ownerId: 'builtin',
    bookId: K5_BOOK_ID,
    bookTitle: K5_BOOK_TITLE,
    bookAuthor: K5_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 5 SD',
    chapterNumber: 2,
    chapterTitle: 'KPK dan FPB',
    subchapterTitle:
      'Kelipatan & Faktor Persekutuan, Bilangan Prima, Pohon Faktor, Sengkedan, KPK, dan FPB',
    pageRange: 'hal. 29–62',
    summary:
      'Kelipatan adalah hasil kali bilangan dengan bilangan asli (1, 2, 3, ...; nol bukan kelipatan). Faktor adalah pembagi habis suatu bilangan. Bilangan prima tepat memiliki 2 faktor (1 dan dirinya sendiri; 1 bukan prima). Kelipatan Persekutuan Terkecil (KPK) dipakai untuk masalah jadwal berulang bersama, sedangkan Faktor Persekutuan Terbesar (FPB) dipakai untuk membagi beberapa kelompok barang sama rata.',
    definitions:
      '1. KPK: bilangan kelipatan persekutuan yang paling kecil (≠ 0) dari dua atau lebih bilangan.\n2. FPB: bilangan faktor persekutuan yang paling besar dari dua atau lebih bilangan.\n3. Bilangan Prima: bilangan asli > 1 yang hanya habis dibagi 1 dan dirinya sendiri (contoh: 2, 3, 5, 7, 11, 13...).\n4. Faktorisasi Prima: penguraian bilangan menjadi perkalian faktor-faktor prima.',
    formulas:
      '• KPK (faktorisasi prima) = kalikan SEMUA faktor prima; jika sama pilih PANGKAT TERBESAR\n• FPB (faktorisasi prima) = kalikan faktor prima YANG SAMA saja dengan PANGKAT TERKECIL\n• Sifat Relatif Prima: jika FPB(a, b) = 1, maka KPK(a, b) = a × b\n• Siklus Kalender Jawa-Bali: 7 hari (saptawara) & 5 pasaran (pancawara) → KPK(7, 5) = 35 hari',
    examples:
      '1) Nisa berenang tiap 3 hari, Yohana tiap 4 hari mulai 3 Agustus → KPK(3,4) = 12 → bertemu 15 Agustus.\n2) Dania punya 36 susu, 48 lolipop, 24 biskuit → FPB(36, 48, 24) = 12 bingkisan (@3 susu, 4 lolipop, 2 biskuit).\n3) Lampu menyala tiap 15, 24, 36 detik pukul 15.30 → KPK = 360 detik = 6 menit → pukul 15.36.',
    mathTricks:
      '• Trik Bedakan KPK vs FPB di Soal Cerita: kata kunci KPK = "bersamaan lagi", "setiap ... hari", "pukul berapa lagi"; kata kunci FPB = "sebanyak-banyaknya", "sama banyak", "dibagi rata ke dalam bingkisan/vas".\n• Trik Sengkedan Cepat: bagi terus dengan bilangan prima sama yang membagi SEMUA angka (lingkari untuk FPB), lanjutkan sampai semua jadi 1 lalu kalikan semua pembagi untuk KPK!',
    diagramJson: '',
    createdAtMs: K5_CREATED_MS + 1,
  },
  {
    id: 'builtin-mat-k5-bab3',
    ownerId: 'builtin',
    bookId: K5_BOOK_ID,
    bookTitle: K5_BOOK_TITLE,
    bookAuthor: K5_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 5 SD',
    chapterNumber: 3,
    chapterTitle: 'Bilangan Pecahan',
    subchapterTitle:
      'Membandingkan & Mengurutkan Pecahan serta Penjumlahan dan Pengurangan Pecahan Biasa & Campuran',
    pageRange: 'hal. 63–104',
    summary:
      'Untuk membandingkan dan mengurutkan pecahan berpenyebut berbeda (termasuk pecahan campuran), samakan penyebut menggunakan KPK penyebut atau bandingkan bagian bulatnya lebih dulu. Penjumlahan dan pengurangan pecahan berpenyebut sama langsung mengoperasikan pembilangnya, sedangkan penyebut berbeda harus disamakan terlebih dahulu menggunakan KPK penyebut sebelum dijumlahkan atau dikurangkan.',
    definitions:
      '1. Pecahan Biasa: a/b dengan a pembilang, b penyebut (b ≠ 0).\n2. Pecahan Campuran: gabungan bilangan bulat dan pecahan sejati, misal 2 3/4 = 11/4.\n3. Penyebut Persekutuan (KPK): kelipatan persekutuan terkecil dari penyebut-penyebut pecahan agar dapat dibandingkan atau dijumlah/dikurang.',
    formulas:
      '• Pecahan Campuran ↔ Biasa: c a/b = (c × b + a) / b\n• Penyebut sama: a/c ± b/c = (a ± b)/c\n• Penyebut beda: a/b ± c/d = (ad ± bc)/(bd) atau gunakan KPK(b, d)\n• Pengurangan dari bilangan bulat: 6 − 3 1/8 = 5 8/8 − 3 1/8 = 2 7/8',
    examples:
      '1) Urutkan pita Nisa 2 2/5 m, 2 1/4 m, 2 1/2 m → samakan penyebut 20: 2 8/20, 2 5/20, 2 10/20 → terpendek: 2 1/4, 2 2/5, 2 1/2.\n2) Penjumlahan: 1/2 + 1/3 = 3/6 + 2/6 = 5/6; 2 1/5 + 1 5/8 = 3 + (8 + 25)/40 = 3 33/40.\n3) Pengurangan: 4 1/2 − 2 1/3 = (4 − 2) + (3/6 − 2/6) = 2 1/6.',
    mathTricks:
      '• Trik Pecahan Campuran Tanpa Ubah ke Biasa (saat pecahan kiri ≥ kanan): operasikan bulat dengan bulat dan pecahan dengan pecahan terpisah!\n• Trik Pinjam 1 untuk Pengurangan: jika pecahan kiri < kanan, misal 2 1/3 − 1 5/6 = 1 8/6 − 1 5/6 = 3/6 = 1/2.\n• Trik Kupu-Kupu (2 pecahan): a/b ± c/d → kalikan silang (a×d ± b×c) per (b×d), lalu sederhanakan.',
    diagramJson: JSON.stringify({
      kind: 'pecahan_visual',
      title: 'Visualisasi Pecahan 5/6 (Hasil 1/2 + 1/3)',
      subtitle: '3/6 + 2/6 = 5 bagian dari 6 bagian sama besar',
      dimensions: { pecahanPembilang: 5, pecahanPenyebut: 6 },
    }),
    createdAtMs: K5_CREATED_MS + 2,
  },
  {
    id: 'builtin-mat-k5-bab4',
    ownerId: 'builtin',
    bookId: K5_BOOK_ID,
    bookTitle: K5_BOOK_TITLE,
    bookAuthor: K5_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 5 SD',
    chapterNumber: 4,
    chapterTitle: 'Keliling Bangun Datar',
    subchapterTitle:
      'Keliling Segitiga, Segiempat, Segi Banyak Beraturan, dan Bangun Datar Gabungan',
    pageRange: 'hal. 105–130',
    summary:
      'Keliling bangun datar adalah jumlah panjang seluruh sisi terluar yang membatasi bangun tersebut. Untuk segitiga dan segiempat, jumlahkan semua panjang sisinya. Segi-n beraturan memiliki keliling n × sisi. Pada bangun gabungan, hanya sisi-sisi bagian luar yang dihitung (garis batas atau lipatan di bagian dalam tidak diikutsertakan dalam keliling).',
    definitions:
      '1. Keliling: panjang lintasan mengelilingi tepi terluar suatu bangun datar tertutup.\n2. Segi Banyak Beraturan: segi banyak yang semua panjang sisi dan besar sudutnya sama (segitiga sama sisi, persegi, segilima beraturan, dst.).\n3. Bangun Gabungan: bangun yang tersusun dari dua atau lebih bangun datar; sisi dalam yang berhimpit tidak dihitung sebagai keliling.',
    formulas:
      '• Segitiga sembarang: K = s₁ + s₂ + s₃ | Segitiga sama sisi: K = 3 × s\n• Persegi & Belah Ketupat: K = 4 × s | Persegi Panjang & Jajargenjang: K = 2 × (p + l)\n• Layang-layang: K = 2 × (s₁ + s₂)\n• Trapesium & Segiempat sembarang: K = s₁ + s₂ + s₃ + s₄ (jumlah keempat sisi)\n• Segi-n beraturan: K = n × s',
    examples:
      '1) Lapangan 100 m × 50 m → K = 2 × (100 + 50) = 300 m.\n2) Segitiga sama kaki bersisi 6 cm, 6 cm, 4 cm → K = 16 cm.\n3) Segidelapan beraturan bersisi 10 cm → K = 8 × 10 = 80 cm.\n4) Denah rumah berlekuk siku-siku yang terlingkup kotak 12 m × 12 m → K = 4 × 12 = 48 m.',
    mathTricks:
      '• Trik Tangga / Proyeksi Siku-Siku: untuk denah atau bangun bertangga yang semua sudutnya siku-siku (tanpa lekuk masuk ke dalam dua arah berlawanan), geser sisi-sisi mendatar dan tegak keluar → kelilingnya sama persis dengan keliling persegi panjang terluar!\n• Hati-Hati Jebakan Garis Putus-Putus: diagonal atau batas dalam pada bangun gabungan BUKAN bagian keliling!',
    diagramJson: JSON.stringify({
      kind: 'persegi_panjang',
      title: 'Keliling Lapangan Persegi Panjang',
      subtitle: 'K = p + l + p + l = 2 × (p + l) = 300 m',
      dimensions: { panjang: '100 m', lebar: '50 m' },
    }),
    createdAtMs: K5_CREATED_MS + 3,
  },
  {
    id: 'builtin-mat-k5-bab5',
    ownerId: 'builtin',
    bookId: K5_BOOK_ID,
    bookTitle: K5_BOOK_TITLE,
    bookAuthor: K5_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 5 SD',
    chapterNumber: 5,
    chapterTitle: 'Luas Daerah Bangun Datar',
    subchapterTitle:
      'Luas Persegi Panjang, Persegi, Segitiga, Jajargenjang, Trapesium, Belah Ketupat, Layang-Layang, dan Gabungan',
    pageRange: 'hal. 131–162',
    summary:
      'Luas daerah menyatakan ukuran permukaan di dalam batas bangun datar (satuan cm², m²). Melalui strategi potong-tempel kertas berpetak, rumus luas segitiga, jajargenjang, trapesium, belah ketupat, dan layang-layang diturunkan dari luas persegi panjang. Pada bangun gabungan, luas total dihitung dengan membagi (dekomposisi) menjadi bangun dasar lalu menjumlahkannya, sedangkan keliling sama belum tentu menghasilkan luas yang sama.',
    definitions:
      '1. Luas Daerah: banyaknya satuan luas (misal persegi 1 cm × 1 cm) yang menutup rapat suatu bangun datar.\n2. Alas & Tinggi: dua ruas garis yang selalu saling tegak lurus (membentuk sudut 90°) pada segitiga, jajargenjang, dan trapesium.\n3. Diagonal (d₁, d₂): garis yang menghubungkan dua titik sudut berhadapan pada belah ketupat dan layang-layang.',
    formulas:
      '• Persegi panjang: L = p × l | Persegi: L = s × s\n• Segitiga: L = 1/2 × a × t | Jajargenjang: L = a × t\n• Trapesium: L = 1/2 × (sisi atas + sisi bawah) × t\n• Belah ketupat & Layang-layang: L = 1/2 × d₁ × d₂',
    examples:
      '1) Kamar tidur 3 m × 3 m = 9 m²; dua kamar = 18 m².\n2) Segitiga alas 24 cm, tinggi 18 cm → L = 1/2 × 24 × 18 = 216 cm².\n3) Kawat 60 cm dibuat persegi panjang (p + l = 30 cm): ukuran 20×10 luas 200 cm², sedangkan persegi 15×15 menghasilkan luas maksimum 225 cm².',
    mathTricks:
      '• Trik Bagi 2 Lebih Dulu: untuk rumus ada 1/2 (segitiga, trapesium, belah ketupat, layang-layang), pilih angka GENAP untuk dibagi 2 terlebih dahulu sebelum dikali agar angkanya kecil!\n• Trik Keliling Tetap Luas Maksimum: dari semua persegi panjang berkeliling sama, bentuk PERSEGI (sisi = K : 4) selalu memiliki luas paling besar.\n• Waspada Sisi Miring: pada jajargenjang/segitiga/trapesium, tinggi WAJIB tegak lurus alas, jangan kalikan sisi miringnya!',
    diagramJson: JSON.stringify({
      kind: 'jajargenjang',
      title: 'Luas Jajargenjang = Alas × Tinggi',
      subtitle: 'Tinggi (t) selalu tegak lurus terhadap alas (a)',
      dimensions: { alas: 'a', tinggi: 't' },
    }),
    createdAtMs: K5_CREATED_MS + 4,
  },
  {
    id: 'builtin-mat-k5-bab6',
    ownerId: 'builtin',
    bookId: K5_BOOK_ID,
    bookTitle: K5_BOOK_TITLE,
    bookAuthor: K5_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 5 SD',
    chapterNumber: 6,
    chapterTitle: 'Sudut',
    subchapterTitle:
      'Pengertian & Jenis Sudut, Mengukur dengan Busur Derajat, Sudut Jarum Jam, dan Melukis Sudut',
    pageRange: 'hal. 163–190',
    summary:
      'Sudut terbentuk dari perpotongan dua sinar garis lurus (kaki sudut) tepat di satu titik sudut; pojok benda yang tumpul/melengkung bukan sudut. Berdasarkan besarnya dalam derajat (°), sudut dibagi menjadi nol (0°), lancip (< 90°), siku-siku (90°), tumpul (90° < θ < 180°), lurus (180°), refleks (180° < θ < 360°), dan penuh (360°). Pengukuran dilakukan dengan busur derajat atau dihitung pada jarum jam (tiap 1 angka = 30°).',
    definitions:
      '1. Titik Sudut & Kaki Sudut: titik pangkal pertemuan dan dua sinar garis lurus pembentuk sudut.\n2. Sudut Siku-Siku (90°), Lancip (0° < θ < 90°), Tumpul (90° < θ < 180°), Lurus (180°), Refleks (180° < θ < 360°), Penuh (360°).\n3. Busur Derajat: alat ukur sudut berskala 0° sampai 180° (skala dalam & skala luar).',
    formulas:
      '• Putaran penuh = 360° | Sudut lurus = 180° | Sudut siku-siku = 90°\n• Pergerakan jarum jam 1 angka (5 menit) = 360° : 12 = 30°\n• Pergerakan jarum jam setiap 1 menit = 30° : 60 = 0,5° (untuk jam pendek) dan 6° (untuk jarum panjang)',
    examples:
      '1) Kipas Tari Pakarena terbuka membentuk sudut tumpul 125°.\n2) Pukul 03.00 membentuk sudut siku-siku 3 × 30° = 90°; pukul 08.00 membentuk sudut terkecil 4 × 30° = 120° (tumpul).\n3) Pukul 04.30: jarum panjang di angka 6 (180°), jarum pendek tepat di antara 4 dan 5 (135°), selisihnya 45° (lancip).',
    mathTricks:
      '• Trik Membaca Busur Tanpa Tertukar Skala: selalu mulai membaca dari angka 0° tempat kaki sudut pertama menempel! Jika kaki di kanan pilih skala bawah/dalam (0° di kanan), jika di kiri pilih skala atas/luar (0° di kiri).\n• Trik Sudut Jam Tepat: hitung jarak angka TERPENDEK antar dua jarum, lalu kalikan 30°! Untuk lewat 30 menit, ingat jarum pendek ikut bergeser 15° (setengah langkah).',
    diagramJson: '',
    createdAtMs: K5_CREATED_MS + 5,
  },
  {
    id: 'builtin-mat-k5-bab7',
    ownerId: 'builtin',
    bookId: K5_BOOK_ID,
    bookTitle: K5_BOOK_TITLE,
    bookAuthor: K5_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 5 SD',
    chapterNumber: 7,
    chapterTitle: 'Membandingkan Ciri-Ciri Bangun Datar',
    subchapterTitle:
      'Syarat Pembentukan Segitiga, Sudut Segitiga, Karakteristik Segiempat, dan Penggolongan Inklusif',
    pageRange: 'hal. 191–234',
    summary:
      'Tiga ruas garis hanya dapat membentuk segitiga jika jumlah panjang dua sisi mana pun selalu lebih besar dari sisi ketiga. Jumlah ketiga sudut dalam segitiga selalu 180°. Pada penggolongan inklusif Kelas V: segitiga sama sisi termasuk sama kaki; trapesium memiliki setidaknya sepasang sisi sejajar sehingga jajargenjang termasuk trapesium; persegi panjang & belah ketupat adalah jajargenjang; belah ketupat termasuk layang-layang; dan persegi adalah belah ketupat sekaligus persegi panjang.',
    definitions:
      '1. Ketaksamaan Segitiga: tiga sisi a, b, c membentuk segitiga jika a + b > c, a + c > b, dan b + c > a.\n2. Penggolongan Inklusif Segitiga: Segitiga sama sisi ⊂ segitiga sama kaki.\n3. Trapesium (Kelas V): segiempat dengan setidaknya sepasang sisi sejajar (berlaku inklusif sehingga jajargenjang ⊂ trapesium).\n4. Persegi: belah ketupat yang bersudut siku-siku sekaligus persegi panjang yang semua sisinya sama panjang.',
    formulas:
      '• Syarat segitiga: sisi terpendek + sisi sedang > sisi terpanjang\n• Jumlah sudut dalam segitiga = ∠A + ∠B + ∠C = 180° (masing-masing sudut segitiga sama sisi = 60°)\n• Jumlah sudut dalam segiempat = 360°\n• Hierarki: Persegi ⊂ Belah Ketupat ⊂ Layang-Layang; Persegi ⊂ Persegi Panjang ⊂ Jajargenjang ⊂ Trapesium',
    examples:
      '1) Sisi 5 cm, 4 cm, 12 cm TIDAK membentuk segitiga karena 5 + 4 = 9 < 12; sisi 5, 12, 13 bisa (5 + 12 > 13).\n2) Segitiga siku-siku sama kaki memiliki sudut 90°, 45°, dan 45°.\n3) Jajargenjang tergolong trapesium karena punya 2 pasang (berarti setidaknya 1 pasang) sisi sejajar, tetapi bukan trapesium sama kaki karena tak bersumbu simetri.',
    mathTricks:
      '• Trik Cek Cepat Syarat Segitiga: tidak usah uji 3 kali! Cukup jumlahkan 2 sisi TERPENDEK, lalu bandingkan apakah LEBIH DARI (>) sisi terpanjang. Jika sama (=) atau kurang (<), pasti GAGAL jadi segitiga!\n• Trik Hierarki Keluarga Bangun: semakin ke bawah/khusus (seperti Persegi), ia mewarisi SEMUA sifat induknya di atas.',
    diagramJson: JSON.stringify({
      kind: 'belah_ketupat',
      title: 'Ciri Diagonal Belah Ketupat & Persegi',
      subtitle: 'Keempat sisi sama panjang & diagonal berpotongan tegak lurus',
      dimensions: { diagonal1: 'd₁', diagonal2: 'd₂' },
    }),
    createdAtMs: K5_CREATED_MS + 6,
  },
  {
    id: 'builtin-mat-k5-bab8',
    ownerId: 'builtin',
    bookId: K5_BOOK_ID,
    bookTitle: K5_BOOK_TITLE,
    bookAuthor: K5_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 5 SD',
    chapterNumber: 8,
    chapterTitle: 'Data',
    subchapterTitle:
      'Pengumpulan Data, Tabel Frekuensi & Turus, Piktogram Pecahan/Skala, dan Diagram Batang Ganda',
    pageRange: 'hal. 235–272',
    summary:
      'Data dikumpulkan melalui wawancara, pengamatan, atau kuesioner lalu dirapikan dengan turus (ikatan 5 garis) ke dalam tabel frekuensi. Untuk data besar, digunakan piktogram berskala lengkap atau pecahan gambar (misal 3/4 atau 1/2 gambar sesuai kunci skala), diagram batang tegak/mendatar dengan skala kelipatan tertentu, serta diagram batang ganda untuk membandingkan dua kelompok data sekaligus.',
    definitions:
      '1. Turus: cara mencatat frekuensi dengan garis tegak berikatan 5 (4 garis tegak + 1 garis miring mencoret).\n2. Piktogram Skala Pecahan: bagian gambar utuh atau pecahan mewakili sebagian nilai skala kunci.\n3. Diagram Batang Ganda: dua batang berdampingan per kategori untuk membandingkan dua subkelompok (misal siswa laki-laki dan perempuan).',
    formulas:
      '• Nilai kategori piktogram = (Banyak gambar utuh + pecahan gambar) × Nilai 1 gambar\n• Sisa gambar pecahan pada skala k = (Sisa nilai) / k\n• Perbandingan bagian terhadap total = Nilai kategori / Jumlah seluruh data',
    examples:
      '1) Donat Anggi terjual: Cokelat 30, Keju 25, Stroberi 26, Kacang 10.\n2) Kue apem (1 gambar = 4 kue): hari Kamis terjual 37 kue → 9 gambar utuh (36) + 1/4 gambar (1); total Senin–Sabtu = 198 kue × untung Rp300 = Rp59.400.\n3) Panen Lele Pak Bajuri 5 kolam (32, 28, 21, 16, 25) = 122 kg × Rp22.000 = Rp2.684.000.',
    mathTricks:
      '• Trik Piktogram Skala 4: sisa bagi 1 → 1/4 gambar, sisa 2 → 1/2 gambar, sisa 3 → 3/4 gambar. Jangan pernah keliru antara 1/4 dan 3/4 saat membaca sisa!\n• Trik Cek Turus Cepat: langsung hitung per bundel ikatan (5, 10, 15, ...) lalu tambah garis sisa agar jauh lebih cepat dan minim salah hitung.',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Perolehan Medali Emas Indonesia SEA Games',
      subtitle: '2013 (65), 2015 (47), 2017 (38), 2019 (72), 2021 (69)',
      labels: ['2013', '2015', '2017', '2019', '2021'],
      values: [65, 47, 38, 72, 69],
      unit: 'emas',
    }),
    createdAtMs: K5_CREATED_MS + 7,
  },
  {
    id: 'builtin-mat-k5-bab9',
    ownerId: 'builtin',
    bookId: K5_BOOK_ID,
    bookTitle: K5_BOOK_TITLE,
    bookAuthor: K5_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 5 SD',
    chapterNumber: 9,
    chapterTitle: 'Bilangan Cacah Sampai 1.000.000',
    subchapterTitle:
      'Membaca-Menulis, Nilai Tempat Ratus Ribuan, Membandingkan-Mengurutkan, dan Komposisi-Dekomposisi',
    pageRange: 'hal. 273–296',
    summary:
      'Bilangan cacah 6 angka sampai 1.000.000 menambahkan nilai tempat keenam yaitu ratus ribuan di sebelah kiri puluh ribuan. Tanda titik digunakan memisahkan tiga angka dari kanan untuk memudahkan pembacaan (misal 720.736). Penguasaan nilai tempat ratus ribuan memudahkan membandingkan data sensus penduduk, harga barang elektronik, jumlah wisatawan, serta menyusun/mengurai pecahan uang bernilai ratusan ribu rupiah.',
    definitions:
      '1. Ratus Ribuan: nilai tempat keenam dari kanan bernilai kelipatan 100.000.\n2. Komposisi 6 Angka: menggabungkan nilai ratus ribuan hingga satuan (atau lembaran uang) menjadi bilangan bulat.\n3. Dekomposisi 6 Angka: menguraikan bilangan menjadi bentuk panjang berdasarkan keenam nilai tempatnya.',
    formulas:
      '• Dekomposisi abcdef = a×100.000 + b×10.000 + c×1.000 + d×100 + e×10 + f\n• 1.000.000 = 10 × 100.000 (sepuluh ratus ribuan = satu juta)\n• Kembalian / Sisa = Total Uang − Total Harga Belanja',
    examples:
      '1) Sensus penduduk laki-laki 2020: Bangka Belitung 720.736, Gorontalo 599.198, Papua Barat 599.047.\n2) Uang Yosep: 5×100rb + 4×20rb + 3×10rb + 1×5rb + 4×2rb = 500rb + 80rb + 30rb + 5rb + 8rb = Rp623.000.\n3) Uji Kompetensi: 933.403; beli seragam Rp443.000 bayar Rp450.000 → kembalian Rp7.000.',
    mathTricks:
      '• Trik Baca Bilangan 6 Angka dalam 2 Detik: tutup 3 angka terakhir di belakang titik, baca 3 angka di depan lalu ucapkan "ribu", kemudian baca 3 angka di belakang!\n• Trik Komposisi Uang Pecahan Ganda: jumlahkan tiap pecahan sejenis dulu (lembar × nominal) dari terbesar (100rb → 20rb → 10rb → 5rb → 2rb → 1rb), baru gabungkan totalnya.',
    diagramJson: '',
    createdAtMs: K5_CREATED_MS + 8,
  },
];
