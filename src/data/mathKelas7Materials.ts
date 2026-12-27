import type {
  BloomCode,
  BookRecord,
  ErrorCategory,
  MaterialUnit,
} from '../types/user';

export const K7_CREATED_MS = 1735862400000;
export const K7_BOOK_ID = 'builtin-mat-k7';
export const K7_BOOK_TITLE = 'Matematika untuk SMP/MTs Kelas VII';
export const K7_BOOK_AUTHOR =
  'Dicky Susanto, Savitri Sihombing, Marianna Magdalena Radjawane, Ambarsari Kusuma Wardani, Theja Kurniawan, Yulian Candra, Sinta Mulyani';

export const KELAS_7_BOOK: BookRecord = {
  id: K7_BOOK_ID,
  ownerId: 'builtin',
  title: K7_BOOK_TITLE,
  category: 'Matematika',
  author: K7_BOOK_AUTHOR,
  publisher: 'Pusat Perbukuan Kemendikbudristek',
  publishYear: '2022',
  roleType: 'utama',
  fileName: 'Matematika-BS-KLS-VII.pdf',
  unreadablePages: '-',
  summary:
    'Buku teks resmi Kurikulum Merdeka Matematika SMP/MTs Kelas VII (ISBN 978-602-244-883-9) mencakup 6 bab: Bilangan Bulat, Bilangan Rasional, Rasio, Bentuk Aljabar, Kesebangunan, serta Data dan Diagram.',
  status: 'approved',
  createdAtMs: K7_CREATED_MS,
  updatedAtMs: K7_CREATED_MS,
};

export interface RawK7Question {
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

export const KELAS_7_MATERIALS: MaterialUnit[] = [
  {
    id: 'builtin-mat-k7-bab1',
    ownerId: 'builtin',
    bookId: K7_BOOK_ID,
    bookTitle: K7_BOOK_TITLE,
    bookAuthor: K7_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 7 SMP',
    chapterNumber: 1,
    chapterTitle: 'Bilangan Bulat',
    subchapterTitle:
      'Memahami Bilangan Bulat, Operasi Hitung Bilangan Bulat, serta Faktor, FPB, dan KPK',
    pageRange: 'hal. 1–34',
    summary:
      'Bilangan bulat terdiri atas bilangan bulat negatif, nol, dan bilangan bulat positif yang dapat digambarkan pada garis bilangan. Operasi penjumlahan dan pengurangan mengikuti sifat tanda (termasuk sifat komutatif dan asosiatif pada penjumlahan), sedangkan perkalian dan pembagian dua bilangan bertanda sama menghasilkan positif dan berbeda tanda menghasilkan negatif. Bab ini juga membahas faktor bilangan bulat (positif maupun negatif), faktorisasi prima, FPB, dan KPK untuk memecahkan masalah kontekstual.',
    definitions:
      '1. Bilangan Bulat (ℤ): himpunan {…, −3, −2, −1, 0, 1, 2, 3, …} yang mencakup bulat negatif, nol, dan bulat positif.\n2. Nilai di Bawah Nol / Kedalaman / Debit: dinyatakan dengan tanda negatif (−), misalnya suhu −3°C, kedalaman laut −10.000 m.\n3. Faktor Bilangan Bulat: bilangan bulat p yang membagi habis bilangan bulat n (dalam ℤ, jika p faktor n maka −p juga faktor n).\n4. FPB & KPK: FPB adalah faktor positif terbesar persekutuan, sedangkan KPK adalah kelipatan positif terkecil persekutuan.',
    formulas:
      '• Aturan tanda penjumlahan/pengurangan: a + (−b) = a − b | a − (−b) = a + b\n• Sifat penjumlahan: Komutatif (a + b = b + a) | Asosiatif (a + (b + c) = (a + b) + c)\n• Tanda perkalian & pembagian: (+) × (+) = (+) | (−) × (−) = (+) | (+) × (−) = (−) | (−) × (+) = (−)\n• Urutan operasi: tanda kurung → perkalian/pembagian (kiri ke kanan) → penjumlahan/pengurangan (kiri ke kanan)\n• Hubungan bilangan prima: FPB ambil faktor prima sekutu pangkat terkecil; KPK ambil semua faktor prima pangkat terbesar.',
    examples:
      '1) Suhu Oymyakon (−31°C) lebih dingin daripada Titlis (−14°C), Seoul (−2°C), Tokyo (6°C), New Delhi (11°C), dan Kupang (30°C).\n2) Operasi tanda: 5 + (−8) = −3; (−4) − (−7) = −4 + 7 = 3; (−6) × 4 = −24; (−24) : (−8) = 3.\n3) Faktor bulat dari 12 adalah ±1, ±2, ±3, ±4, ±6, ±12. Faktorisasi prima 24 = 2³ × 3 dan 32 = 2⁵ → FPB(24, 32) = 2³ = 8.\n4) Kapal selam turun 180 m dalam 3 jam → perubahan kedalaman rata-rata = −180 : 3 = −60 m/jam.',
    mathTricks:
      '• Trik Tanda Kembar vs Beda: tanda berdekatan yang SAMA (+ + atau − −) lebur jadi PLUS (+); yang BEDA (+ − atau − +) lebur jadi MINUS (−).\n• Trik Hitung Negatif Seperti Utang–Bayar: −7 + 12 bayangkan utang 7 dibayar 12, tersisa uang +5; −7 − 5 = utang 7 tambah utang 5 = −12.\n• Trik Pasangkan ke Nol atau Puluhan: saat menjumlah banyak bilangan bulat, pasangkan bilangan berlawanan (misal −8 + 8 = 0) atau berjumlah bulat terlebih dulu.\n• Trik Cepat FPB–KPK: jika 2 bilangan tidak punya faktor prima sama, FPB = 1 dan KPK = hasil kali keduanya.',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Perbandingan Jarak Suhu Kota Dunia dari 0°C',
      subtitle: 'Oymyakon (−31°C), Titlis (−14°C), Seoul (−2°C), Tokyo (6°C), New Delhi (11°C), Kupang (30°C)',
      labels: ['Oymyakon', 'Titlis', 'Seoul', 'Tokyo', 'N. Delhi', 'Kupang'],
      values: [31, 14, 2, 6, 11, 30],
      unit: '°C',
    }),
    createdAtMs: K7_CREATED_MS,
  },
  {
    id: 'builtin-mat-k7-bab2',
    ownerId: 'builtin',
    bookId: K7_BOOK_ID,
    bookTitle: K7_BOOK_TITLE,
    bookAuthor: K7_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 7 SMP',
    chapterNumber: 2,
    chapterTitle: 'Bilangan Rasional',
    subchapterTitle:
      'Pengertian Bilangan Rasional, Pecahan & Desimal, Membandingkan, dan Operasi Hitung',
    pageRange: 'hal. 35–82',
    summary:
      'Bilangan rasional adalah bilangan yang dapat dinyatakan sebagai pecahan a/b dengan a dan b bilangan bulat serta b ≠ 0. Bilangan asli, cacah, dan bulat semuanya termasuk bilangan rasional, sedangkan √2 dan π termasuk bilangan irasional. Setiap bilangan rasional dapat diubah ke bentuk desimal terbatas atau desimal tak terbatas berulang, dibandingkan pada garis bilangan, serta dihitung menggunakan operasi tambah, kurang, kali, dan bagi.',
    definitions:
      '1. Bilangan Rasional (ℚ): bilangan berbentuk a/b dengan a, b ∈ ℤ dan b ≠ 0.\n2. Desimal Terbatas & Berulang: desimal terbatas berhenti (misal 1/4 = 0,25), sedangkan desimal berulang memiliki pola digit berulang tanpa akhir (misal 1/3 = 0,333…).\n3. Bilangan Irasional: bilangan real yang tidak dapat ditulis sebagai a/b dengan a, b bulat (misal √2, π).\n4. Resiprokal (Kebalikan): dua bilangan tak nol yang hasil kalinya 1 (kebalikan dari c/d adalah d/c).',
    formulas:
      '• Penjumlahan & pengurangan: a/b ± c/d = (ad ± bc) / (bd)\n• Perkalian pecahan: a/b × c/d = (a × c) / (b × d)\n• Pembagian pecahan: a/b : c/d = a/b × d/c (c ≠ 0)\n• Indeks Massa Tubuh (IMT): IMT = Berat Badan (kg) / [Tinggi Badan (m)]²',
    examples:
      '1) 5/8 = 0,625 (desimal terbatas); 1/3 = 0,333… (desimal berulang).\n2) Penyimpanan HP Adi: Sistem 10,74 + Lainnya 9,5 + Aplikasi 8,92 + Dokumen 1,84 + Gambar 1,45 + Sisa 0,71 = 33,16 GB.\n3) Gantungan dinding mampu menahan 4,5 kg; beban terpasang 2,75 + 1,4 = 4,15 kg, sisa kapasitas = 0,35 kg.\n4) (−2/35) : (2/7) = (−2/35) × (7/2) = −14/70 = −1/5.',
    mathTricks:
      '• Trik Coret Silang Sebelum Mengali: pada perkalian atau pembagian (setelah dibalik), sederhanakan angka pembilang dan penyebut secara silang terlebih dulu agar angkanya kecil.\n• Trik Desimal Bagi Desimal: geser koma pembilang dan penyebut ke kanan dengan jumlah langkah yang SAMA hingga pembaginya bilangan bulat (2,4 : 0,2 = 24 : 2 = 12).\n• Trik Hafal Pecahan–Desimal Kunci: 1/8 = 0,125 | 1/4 = 0,25 | 3/8 = 0,375 | 1/2 = 0,5 | 5/8 = 0,625 | 3/4 = 0,75 | 7/8 = 0,875.\n• Trik Bandingkan Bilangan Negatif: di sebelah kiri nol, angka yang besar justru bernilai LEBIH KECIL (−3/4 < −1/2).',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Pemakaian Penyimpanan Ponsel Adi (GB)',
      subtitle: 'Contoh penerapan penjumlahan & pengurangan bilangan desimal (hal. 57)',
      labels: ['Sistem', 'Lainnya', 'Aplikasi', 'Dokumen', 'Gambar', 'Sisa'],
      values: [10.74, 9.5, 8.92, 1.84, 1.45, 0.71],
      unit: 'GB',
    }),
    createdAtMs: K7_CREATED_MS + 1,
  },
  {
    id: 'builtin-mat-k7-bab3',
    ownerId: 'builtin',
    bookId: K7_BOOK_ID,
    bookTitle: K7_BOOK_TITLE,
    bookAuthor: K7_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 7 SMP',
    chapterNumber: 3,
    chapterTitle: 'Rasio',
    subchapterTitle:
      'Konsep Rasio, Rasio Ekuivalen & Skala, serta Laju Perubahan Satuan',
    pageRange: 'hal. 83–122',
    summary:
      'Rasio membandingkan dua besaran melalui pembagian/perkalian (a : b), berbeda dari membandingkan dengan selisih (pengurangan). Untuk membandingkan besaran sejenis dalam rasio, satuannya harus disamakan terlebih dahulu. Rasio ekuivalen membentuk skala dan proporsi (a/b = c/d) seperti pada perbesaran foto, denah rumah, dan peta. Jika dua besaran bersatuan berbeda dibandingkan (misal km/L, Rp/gram, g/cm³), diperoleh laju perubahan satuan.',
    definitions:
      '1. Rasio (a : b): perbandingan perkalian antara dua besaran sejenis dengan b ≠ 0 (disederhanakan dengan membagi FPB).\n2. Rasio Ekuivalen: dua rasio yang bernilai sama karena dikali atau dibagi bilangan positif yang sama.\n3. Skala: rasio ukuran gambar/denah/peta terhadap ukuran sebenarnya (misal 1 : 100 berarti 1 cm mewakili 100 cm).\n4. Laju Perubahan Satuan: perbandingan dua besaran berbeda satuan per 1 satuan pembanding (misal km per liter, jiwa per km²).',
    formulas:
      '• Bentuk paling sederhana: a : b = (a : FPB) : (b : FPB)\n• Proporsi / rasio ekuivalen: a/b = c/d ⇔ a × d = b × c\n• Skala = Ukuran pada gambar / Ukuran sebenarnya (satuan sama)\n• Laju satuan = Total Besaran A / Total Besaran B (misal Efisiensi BBM = Jarak / Volume BBM)',
    examples:
      '1) 4 gelas susu dan 6 gelas cokelat → rasio susu : cokelat = 4 : 6 = 2 : 3.\n2) Jarak komodo 11,2 km dibandingkan 2.000 m → 11.200 : 2.000 = 28 : 5.\n3) Sampel A: 400 g / 80 cm³ = 5 g/cm³; Sampel B: 360 g / 60 cm³ = 6 g/cm³ (B lebih rapat).\n4) Efisiensi BBM: Mobil A 138 km / 10 L = 13,8 km/L; B 165 / 15 = 11 km/L; C 185 / 20 = 9,25 km/L; D 330 / 25 = 13,2 km/L.',
    mathTricks:
      '• Trik Samakan Satuan Sebelum Menyederhanakan: km ke m (×1.000), kg ke g (×1.000), jam ke menit (×60). Jangan langsung membandingkan angka berbeda satuan!\n• Trik Bandingkan Rasio dengan Kali Silang: membandingkan 2/3 dan 3/5 cukup bandingkan 2×5 = 10 dengan 3×3 = 9 → karena 10 > 9, maka 2 : 3 lebih besar!\n• Trik Cari Nilai Lebih Hemat: selalu ubah ke "harga per 1 unit" (Rp/g atau Rp/mL) atau "jarak per 1 L", bukan melihat harga termurah semata.',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Perbandingan Efisiensi BBM Empat Mobil (km/L)',
      subtitle: 'Laju perubahan satuan jarak tempuh terhadap volume bahan bakar (hal. 117)',
      labels: ['Mobil A', 'Mobil B', 'Mobil C', 'Mobil D'],
      values: [13.8, 11, 9.25, 13.2],
      unit: 'km/L',
    }),
    createdAtMs: K7_CREATED_MS + 2,
  },
  {
    id: 'builtin-mat-k7-bab4',
    ownerId: 'builtin',
    bookId: K7_BOOK_ID,
    bookTitle: K7_BOOK_TITLE,
    bookAuthor: K7_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 7 SMP',
    chapterNumber: 4,
    chapterTitle: 'Bentuk Aljabar',
    subchapterTitle:
      'Unsur-Unsur Bentuk Aljabar, Sifat-Sifat & Operasi Aljabar, serta Pemodelan',
    pageRange: 'hal. 123–158',
    summary:
      'Bentuk aljabar menggunakan huruf (variabel) untuk menyatakan nilai yang belum diketahui atau dapat berubah, serta memodelkan pola dan masalah kehidupan nyata. Unsur pentingnya meliputi suku, variabel, koefisien, dan konstanta. Penyederhanaan dan manipulasi bentuk aljabar bertumpu pada pengelompokan suku sejenis serta sifat distributif, komutatif, dan asosiatif (termasuk menjabarkan dan memfaktorkan).',
    definitions:
      '1. Variabel: simbol/huruf yang mewakili bilangan yang belum diketahui nilainya (misal x, y, n, t).\n2. Koefisien: bilangan pengali tepat di depan variabel (pada −3x + 5, koefisien x adalah −3).\n3. Konstanta: suku berupa bilangan tetap tanpa variabel (pada −3x + 5, konstantanya 5).\n4. Suku Sejenis: suku-suku yang memiliki variabel sama dan pangkat variabel sama (misal 5x dan −2x).',
    formulas:
      '• Sifat distributif: a(b + c) = ab + ac dan a(b − c) = ab − ac\n• Suku sejenis: ax + bx = (a + b)x\n• Sifat komutatif & asosiatif: a + b = b + a | ab = ba | (a + b) + c = a + (b + c)\n• Penjabaran dua faktor linear: (x + p)(x + q) = x² + (p + q)x + pq\n• Pola korek api persegi Nyoman: banyak batang = 1 + 3n',
    examples:
      '1) Pola korek api: 1 persegi = 4 batang, 2 = 7, 3 = 10, 4 = 13 → rumus umum 1 + 3n; untuk n = 10 butuh 31 batang.\n2) Substitusi m = 3: −2m + 7 = −2(3) + 7 = 1; 10 − 5m = 10 − 15 = −5.\n3) Pemfaktoran: 12x + 6 = 6(2x + 1); x² + 5x + 6 = (x + 2)(x + 3).\n4) Tarif ojek (jarak x km): Gogo = 5.000 + 1.500x; Gaga = 2.000x; Gugu = 3.000 + 1.800x. Pada 5 km Gaga termurah (Rp10.000), sedangkan pada 20 km Gogo termurah (Rp35.000).',
    mathTricks:
      '• Trik Warna/Lingkari Suku Sejenis: tandai setiap suku BERSAMA tanda + atau − di depannya! Misalnya pada 5x − 3y − 2x + 7y, kelompokkan (5x − 2x) + (−3y + 7y) = 3x + 4y.\n• Trik Uji Hasil Penyederhanaan dengan Substitusi: masukkan angka kecil seperti x = 2 ke soal awal dan ke jawaban akhirmu; jika sama, manipulasimu benar!\n• Trik Pelangi / Kotak Luas Distributif: untuk (x + p)(x + q), jumlahkan p + q sebagai koefisien x dan kalikan p × q sebagai konstanta.\n• Trik Pemodelan Pola Linier: jika setiap langkah naik tetap d, tulis dulu d·n, lalu sesuaikan konstanta dengan suku pertama (n = 1).',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Pola Korek Api Persegi Berjajar (1 + 3n)',
      subtitle: 'Banyak batang korek api untuk 1 sampai 5 persegi (hal. 127)',
      labels: ['n=1', 'n=2', 'n=3', 'n=4', 'n=5'],
      values: [4, 7, 10, 13, 16],
      unit: 'btg',
    }),
    createdAtMs: K7_CREATED_MS + 3,
  },
  {
    id: 'builtin-mat-k7-bab5',
    ownerId: 'builtin',
    bookId: K7_BOOK_ID,
    bookTitle: K7_BOOK_TITLE,
    bookAuthor: K7_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 7 SMP',
    chapterNumber: 5,
    chapterTitle: 'Kesebangunan',
    subchapterTitle:
      'Hubungan Antar Sudut, Arti Kesebangunan Bangun Datar, dan Kesebangunan Segitiga',
    pageRange: 'hal. 159–184',
    summary:
      'Hubungan antar sudut mencakup berpenyiku (90°), berpelurus (180°), bertolak belakang (sama besar), serta pasangan sudut ketika dua garis sejajar dipotong garis transversal (sehadap, dalam berseberangan, luar berseberangan, dalam sepihak, dan luar sepihak). Dua bangun datar disebut sebangun apabila semua sudut yang bersesuaian sama besar dan perbandingan panjang sisi-sisi yang bersesuaian bernilai sama (proporsional). Pada segitiga, jika dua pasang sudut bersesuaian sama besar, maka segitiga tersebut pasti sebangun.',
    definitions:
      '1. Sudut Berpenyiku & Berpelurus: berpenyiku jumlahnya 90°; berpelurus jumlahnya 180°.\n2. Garis Sejajar Dipotong Transversal: sudut sehadap, dalam berseberangan, dan luar berseberangan sama besar; sudut dalam sepihak dan luar sepihak berjumlah 180°.\n3. Sebangun (~): memiliki bentuk sama meskipun ukuran berbeda (sudut bersesuaian sama besar & rasio sisi bersesuaian sama).\n4. Faktor Skala: perbandingan tetap antara sisi bangun bayangan/perbesaran dengan bangun asal.',
    formulas:
      '• Jumlah sudut dalam segitiga: ∠A + ∠B + ∠C = 180°\n• Syarat kesebangunan △ABC ~ △DEF: ∠A = ∠D, ∠B = ∠E, ∠C = ∠F serta AB/DE = BC/EF = AC/DF\n• Pada △ABC siku-siku di B dengan garis tinggi BD ke AC: △ABC ~ △ADB ~ △BDC\n• Aplikasi bayangan: Tinggi benda₁ / Bayangan₁ = Tinggi benda₂ / Bayangan₂',
    examples:
      '1) Pas foto 2×3 cm sebangun dengan 4×6 cm (faktor skala 2), tetapi TIDAK sebangun dengan 3×4 cm (2/3 ≠ 3/4).\n2) Jajargenjang ABCD dengan ∠A = 130° memiliki sudut berurutan 130°, 50°, 130°, 50°.\n3) Segitiga siku-siku ABC dengan AB = 4 cm, BC = 3 cm, AC = 5 cm dan garis tinggi BD → luas = 6 cm², BD = 12/5 = 2,4 cm, DC = 9/5 = 1,8 cm.\n4) Siswa 150 cm berbayangan 100 cm; gedung berbayangan 300 cm → tinggi gedung = 450 cm = 4,5 m.',
    mathTricks:
      '• Trik Huruf F, Z, U pada Garis Sejajar: bentuk F → sudut sehadap (sama); bentuk Z → dalam berseberangan (sama); bentuk U → dalam sepihak (jumlah 180°).\n• Trik Pasangan Sisi Sebangun dari Urutan Nama: jika tertulis △ABC ~ △DEF, maka otomatis AB↔DE, BC↔EF, AC↔DF — tak perlu menebak dari rotasi gambar!\n• Trik Cek Cepat Foto/Persegi Panjang Sebangun: selalu pasangkan (pendek : pendek) dan (panjang : panjang), lalu cek hasil kali silangnya.\n• Trik Bayangan Sekejap: lihat kelipatan bayangannya dulu! Jika bayangan gedung 3× bayangan siswa, tinggi gedung langsung 3× tinggi siswa.',
    diagramJson: JSON.stringify({
      kind: 'segitiga',
      title: 'Kesebangunan Segitiga Siku-Siku (ABC)',
      subtitle: 'AB = 4 cm, BC = 3 cm, sisi miring AC = 5 cm → BD = 2,4 cm (hal. 179)',
      dimensions: { alas: '4 cm', tinggi: '3 cm' },
    }),
    createdAtMs: K7_CREATED_MS + 4,
  },
  {
    id: 'builtin-mat-k7-bab6',
    ownerId: 'builtin',
    bookId: K7_BOOK_ID,
    bookTitle: K7_BOOK_TITLE,
    bookAuthor: K7_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 7 SMP',
    chapterNumber: 6,
    chapterTitle: 'Data dan Diagram',
    subchapterTitle:
      'Investigasi Statistika, Macam Data, Diagram Batang, Diagram Garis, Diagram Lingkaran, dan Memilih Diagram Tepat',
    pageRange: 'hal. 185–228',
    summary:
      'Investigasi statistika mengikuti empat tahap: formulasi pertanyaan, pengumpulan data, analisis data, dan interpretasi hasil. Data dibagi menjadi data kategorik (kualitatif/label) dan data numerik (kuantitatif/dapat dihitung). Penyajian data yang jujur wajib mencantumkan judul, label sumbu, skala konsisten mulai dari 0, serta legenda bila perlu. Diagram batang cocok untuk membandingkan kategori, diagram garis untuk perubahan terhadap waktu, dan diagram lingkaran untuk proporsi bagian terhadap keseluruhan 100% (360°).',
    definitions:
      '1. Data Kategorik: data berupa kategori/kelompok/label (meskipun ditulis angka seperti nomor absen, kode kelas 7-1, atau peringkat).\n2. Data Numerik: data berupa ukuran/cacahan angka yang bermakna bila dijumlahkan atau dirata-rata.\n3. Diagram Batang Ganda: membandingkan dua kelompok data berbeda pada kategori yang sama.\n4. Diagram Lingkaran: lingkaran penuh mewakili 100% atau 360° untuk menunjukkan bagian terhadap satu keseluruhan.',
    formulas:
      '• Persentase juring = (Frekuensi kategori / Total data) × 100%\n• Sudut pusat juring = (Frekuensi kategori / Total data) × 360°\n• Frekuensi dari sudut = (Sudut juring / 360°) × Total data\n• Frekuensi dari persen = (Persentase / 100%) × Total data',
    examples:
      '1) Kapasitas hard disk 500 TB dengan juring terpakai 216° → 216/360 = 60% = 300 TB.\n2) Lomba matematika: 55% laki-laki = 55% × 360° = 198°; 45% perempuan = 162°.\n3) Kaus HUT RI (30 buah): Merah 9 (108°), Putih 12 (144°), Hitam 6 (72°), Kuning 3 (36°). Total = 360°.\n4) Panjang password (40 responden): 8-angka = 20 (50%), 6-angka = 12 (108°), 9-angka = 5 (45°), 7-angka = 3 (27°).',
    mathTricks:
      '• Trik Sudut–Persen Super Cepat: ingat 1% = 3,6° dan 10% = 36°! Contoh: 25% = 90°, 50% = 180°, 45% = 4,5 × 36° = 162°.\n• Trik Waspada Sumbu Terpotong: sebelum membandingkan tinggi batang "terlihat 2× lebih tinggi", selalu cek angka paling bawah sumbu tegak — harus mulai dari 0!\n• Trik Cek Data Numerik vs Kategorik: tanyakan "apakah masuk akal jika dua data ini dijumlahkan?" Jika tidak masuk akal (misal nomor absen atau kelas 7-1), itu data KATEGORIK!\n• Trik Pilih Diagram 3 Detik: beda kategori → Batang | tren waktu → Garis | bagian dari total 100% → Lingkaran.',
    diagramJson: JSON.stringify({
      kind: 'diagram_lingkaran',
      title: 'Distribusi Panjang Password (40 Responden)',
      subtitle: '8-angka: 20 (180°), 6-angka: 12 (108°), 9-angka: 5 (45°), 7-angka: 3 (27°)',
      labels: ['8-angka', '6-angka', '9-angka', '7-angka'],
      values: [20, 12, 5, 3],
    }),
    createdAtMs: K7_CREATED_MS + 5,
  },
];
