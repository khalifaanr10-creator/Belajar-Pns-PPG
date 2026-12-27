import type {
  BloomCode,
  BookRecord,
  ErrorCategory,
  MaterialUnit,
} from '../types/user';

export const K6_CREATED_MS = 1735776000000;
export const K6_BOOK_ID = 'builtin-mat-k6';
export const K6_BOOK_TITLE = 'Matematika untuk SD/MI Kelas VI';
export const K6_BOOK_AUTHOR =
  'Dicky Susanto, Savitri Sihombing, Ambarsari Kusuma Wardani, Ummy Salmah, Eunice Salim';

export const KELAS_6_BOOK: BookRecord = {
  id: K6_BOOK_ID,
  ownerId: 'builtin',
  title: K6_BOOK_TITLE,
  category: 'Matematika',
  author: K6_BOOK_AUTHOR,
  publisher: 'Pusat Perbukuan Kemendikbudristek',
  publishYear: '2022',
  roleType: 'utama',
  fileName: 'Matematika_BS_KLS_VI.pdf',
  unreadablePages: '-',
  summary:
    'Buku teks resmi Kurikulum Merdeka Matematika SD/MI Kelas VI (ISBN 978-602-427-917-2) mencakup 4 bab: Pecahan dan Desimal, Rasio, Kubus dan Balok, serta Peluang.',
  status: 'approved',
  createdAtMs: K6_CREATED_MS,
  updatedAtMs: K6_CREATED_MS,
};

export interface RawK6Question {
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

export const KELAS_6_MATERIALS: MaterialUnit[] = [
  {
    id: 'builtin-mat-k6-bab1',
    ownerId: 'builtin',
    bookId: K6_BOOK_ID,
    bookTitle: K6_BOOK_TITLE,
    bookAuthor: K6_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 6 SD',
    chapterNumber: 1,
    chapterTitle: 'Pecahan dan Desimal',
    subchapterTitle:
      'Perkalian Pecahan, Pembagian Pecahan, serta Mengubah, Membandingkan, dan Mengurutkan Bilangan Desimal',
    pageRange: 'hal. 1–44',
    summary:
      'Bab ini membahas operasi perkalian dan pembagian yang melibatkan bilangan asli dan pecahan, tanpa perlu menyamakan penyebut. Mengalikan bilangan asli dengan pecahan berarti menggandakan bagian pecahan, sedangkan mengalikan pecahan dengan bilangan asli berarti mencari bagian tertentu dari suatu kumpulan objek. Pembagian pecahan dengan bilangan asli membagi nilai setiap bagian menjadi lebih kecil, sedangkan pembagian bilangan asli dengan pecahan menghitung banyaknya bagian pecahan yang termuat di dalamnya. Selanjutnya, pecahan dapat diubah menjadi bilangan desimal (persepuluhan dan perseratusan) untuk dibandingkan dan diurutkan berdasarkan nilai tempatnya.',
    definitions:
      '1. Perkalian a × b/c: menggandakan pecahan b/c sebanyak a kali (hasilnya (a × b) / c).\n2. Perkalian a/c × b: menentukan bagian a/c dari b objek (hasilnya (a × b) / c).\n3. Bilangan Kebalikan (Resiprokal): kebalikan dari pecahan b/c adalah c/b.\n4. Nilai Tempat Desimal: angka di sebelah kiri koma menunjukkan bilangan asli (satuan, puluhan), sedangkan di kanan koma menunjukkan persepuluhan (1/10) dan perseratusan (1/100).',
    formulas:
      '• Perkalian bilangan asli dan pecahan: a × b/c = (a × b) / c  |  a/c × b = (a × b) / c\n• Pembagian pecahan dengan bilangan asli: 1/a ÷ b = 1/a × 1/b = 1/(a × b)  |  a/c ÷ b = a/(c × b)\n• Pembagian bilangan asli dengan pecahan: a ÷ b/c = a/1 × c/b = (a × c) / b\n• Pengubahan ke desimal: ubah penyebut ke 10 atau 100 (contoh: 1/2 = 5/10 = 0,5; 1/5 = 2/10 = 0,2; 3/4 = 75/100 = 0,75).',
    examples:
      '1) 2 × 3/5 = 6/5 = 1 1/5 (luas kebun yang disiram 2 ember kecil berkapasitas 3/5 m²).\n2) 2/3 × 15 pohon mangga = 10 pohon mangga manalagi.\n3) 1/2 liter ÷ 3 gelas = 1/2 × 1/3 = 1/6 liter per gelas; 3 liter ÷ 2/5 liter = 3 × 5/2 = 15/2 = 7 1/2 botol.\n4) Suhu rata-rata tertinggi (BPS 2015): Sulawesi Tengah 38,5°C > Sumatra Selatan 37,2°C > Kalimantan Utara 36,8°C > NTT 36,6°C > Sumatra Utara 33,3°C.',
    mathTricks:
      '• Trik Bagi Dulu Sebelum Kali: pada a/c × b, jika b habis dibagi c, bagi b dengan c dulu lalu kalikan a (contoh: 2/3 × 15 = 2 × 5 = 10).\n• Trik Pembagian Pecahan "Tetap–Ubah–Balik": bilangan depan TETAP, tanda bagi UBAH jadi kali, pecahan pembagi DIBALIK.\n• Trik Samakan Digit Desimal: saat membandingkan 2,49 dengan 2,9, tambahkan nol di belakang sehingga menjadi 2,49 vs 2,90 — langsung terlihat 2,90 lebih besar!\n• Trik Pecahan–Desimal Kilat: 1/2 = 0,5 | 1/4 = 0,25 | 3/4 = 0,75 | 1/5 = 0,2 | 2/5 = 0,4 | 4/5 = 0,8.',
    diagramJson: JSON.stringify({
      kind: 'pecahan_visual',
      title: 'Visualisasi Pecahan 3/5 m² (Satu Ember Kecil)',
      subtitle: '2 ember kecil = 2 × 3/5 = 6/5 m² bagian kebun yang disiram (hal. 11–12)',
      numerator: 3,
      denominator: 5,
    }),
    createdAtMs: K6_CREATED_MS,
  },
  {
    id: 'builtin-mat-k6-bab2',
    ownerId: 'builtin',
    bookId: K6_BOOK_ID,
    bookTitle: K6_BOOK_TITLE,
    bookAuthor: K6_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 6 SD',
    chapterNumber: 2,
    chapterTitle: 'Rasio',
    subchapterTitle:
      'Konsep Rasio, Kesamaan Rasio & Rasio Satuan, Rasio Bagian–Keseluruhan, dan Rasio Durasi Waktu',
    pageRange: 'hal. 45–74',
    summary:
      'Rasio adalah perbandingan dua besaran yang dapat ditulis sebagai a : b atau a/b. Urutan penulisan sangat penting karena a : b berbeda maknanya dengan b : a. Untuk dua besaran yang sama, rasio ditulis tanpa satuan dan disederhanakan menggunakan FPB. Kesamaan rasio diperoleh dengan mengalikan atau membagi kedua nilai rasio dengan bilangan yang sama (prinsip pecahan senilai) dan sangat mudah dianalisis dengan tabel rasio. Bab ini juga membahas rasio satuan (salah satu besaran bernilai 1), rasio bagian terhadap bagian, bagian terhadap keseluruhan, serta rasio pada durasi waktu dengan satuan yang disamakan.',
    definitions:
      '1. Rasio (a : b): perbandingan antara besaran a dan besaran b; urutan penyebutan menentukan posisi angka.\n2. Kesamaan Rasio: dua atau lebih rasio yang memiliki nilai perbandingan sama (diperoleh dengan × atau ÷ bilangan sama).\n3. Rasio Satuan: rasio yang salah satu kuantitasnya sama dengan 1 (contoh: harga Rp12.500 untuk 1 bibit, kecepatan 50 km/jam).\n4. Bagian terhadap Bagian vs Keseluruhan: rasio tanaman hias : obat (4 : 5) adalah bagian-ke-bagian; hias : seluruh tanaman (4 : 9) adalah bagian-ke-keseluruhan.',
    formulas:
      '• Menyederhanakan rasio: a : b = (a ÷ FPB) : (b ÷ FPB)\n• Kesamaan rasio: a : b = (a × m) : (b × m) = (a ÷ n) : (b ÷ n)\n• Nilai bagian dari total: Bagian A = [rA / (rA + rB)] × Total\n• Konversi waktu penting: 1 menit = 60 detik | 1 jam = 60 menit | 1 hari = 24 jam | 1 minggu = 7 hari | 1 bulan = 4 minggu | 1 tahun = 12 bulan = 365 hari | 1 lustrum = 5 th | 1 windu = 8 th | 1 dasawarsa = 10 th | 1 abad = 100 th.',
    examples:
      '1) 4 pohon pucuk merah dan 6 pohon cemara → rasio pucuk merah : cemara = 4 : 6 = 2 : 3.\n2) Harga 3 bibit jahe merah Rp37.500 (Rp12.500/bibit) vs 5 bibit Rp58.000 (Rp11.600/bibit) → paket 5 bibit lebih hemat.\n3) Total penjualan 72 bibit dengan rasio hias : obat = 4 : 5 (jumlah rasio = 9) → 1 bagian = 72 ÷ 9 = 8 bibit, sehingga hias = 32 bibit dan obat = 40 bibit.\n4) Ayah menanam 10 menit, Tigor 2/3 jam (= 40 menit) → rasio waktu Ayah : Tigor = 10 : 40 = 1 : 4.',
    mathTricks:
      '• Trik "Cari Nilai 1 Bagian": pada soal jumlah total atau selisih rasio, selalu bagi nilai nyata dengan jumlah (atau selisih) angka rasio untuk menemukan nilai 1 bagian, lalu kalikan.\n• Trik Harga Satuan untuk Belanja Hemat: jangan hanya melihat harga termurah; selalu bagi Harga ÷ Jumlah Isi.\n• Trik Samakan Satuan ke yang Lebih Kecil: pada rasio waktu (misal menit dan jam), ubah jam ke menit agar tidak muncul pecahan/desimal.\n• Trik Tabel Rasio: sejajarkan baris Rasio dan baris Jumlah Sebenarnya untuk langsung melihat faktor pengali atau pembagi.',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Masa Panen Tanaman Obat Khas Daerah (dalam Bulan)',
      subtitle: 'Perbandingan durasi waktu dengan satuan disamakan (Tabel 2.7, hal. 69)',
      labels: ['Kemangi', 'Kumis K.', 'Jahe M.', 'Kencur', 'Lengkuas', 'Buah M.'],
      values: [1, 3, 3, 6, 18, 36],
      unit: ' bln',
    }),
    createdAtMs: K6_CREATED_MS + 1,
  },
  {
    id: 'builtin-mat-k6-bab3',
    ownerId: 'builtin',
    bookId: K6_BOOK_ID,
    bookTitle: K6_BOOK_TITLE,
    bookAuthor: K6_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 6 SD',
    chapterNumber: 3,
    chapterTitle: 'Kubus dan Balok',
    subchapterTitle:
      'Mengonstruksi dan Mengurai Bangun Ruang, Visualisasi Spasial (Tampak 3 Arah), serta Sistem Berpetak & Lokasi',
    pageRange: 'hal. 75–98',
    summary:
      'Bangun ruang seperti kubus dan balok dapat digabungkan (konstruksi) membentuk struktur baru maupun diuraikan (dekomposisi) menjadi kubus atau balok satuan. Satu susunan kubus dapat terlihat berbeda jika dipandang dari depan, samping kanan, atau atas (visualisasi spasial). Untuk menyatakan posisi suatu titik atau objek secara presisi pada peta atau denah, digunakan sistem berpetak yang memadukan garis vertikal berlabel huruf (A, B, C, …) dan garis horizontal berlabel angka (1, 2, 3, …), sehingga kita juga bisa menentukan jalur dan jarak mendatar maupun tegak antartitik.',
    definitions:
      '1. Konstruksi & Dekomposisi Bangun Ruang: menyusun kubus/balok menjadi bangun gabungan atau mengurai bangun gabungan menjadi bagian-bagian penyusunnya.\n2. Visualisasi Spasial: cara melihat dan menggambar bangun ruang 3D ke dalam tampilan 2D dari berbagai sudut pandang (tampak depan, samping kanan, dan atas).\n3. Sistem Berpetak (Lokasi): pasangan (Huruf, Angka) dari perpotongan garis kolom mendatar (berlabel huruf) dan garis baris tegak (berlabel angka).\n4. Jarak Jalur Berpetak: total langkah mendatar (horizontal) ditambah langkah tegak (vertikal) tanpa melangkah diagonal.',
    formulas:
      '• Unsur kubus & balok: masing-masing memiliki 6 sisi, 12 rusuk, dan 8 titik sudut\n• Dadu standar: jumlah mata dadu pada dua sisi berlawanan selalu 7 (1 ↔ 6, 2 ↔ 5, 3 ↔ 4)\n• Jarak terpendek sistem berpetak dari (H₁, V₁) ke (H₂, V₂): |selisih kolom huruf| + |selisih baris angka|\n• Banyak jalur terpendek (kanan/atas) untuk h langkah mendatar dan v langkah tegak: ikuti pola segitiga Pascal / kombinasi C(h + v, h).',
    examples:
      '1) Fort Rotterdam di Makassar tersusun atas gabungan balok (bagian dinding) dan prisma segitiga (bagian atap).\n2) Pada sistem berpetak, Makassar terletak di petak C2; tanda X pada Gambar 3.13 berada di (B,4) dan O berada di (D,1).\n3) Jarak jalur dari P(B,5) ke Q(E,1): B → E = 3 langkah ke kanan, 5 → 1 = 4 langkah ke bawah, sehingga jarak minimal = 3 + 4 = 7 langkah.\n4) Dari K(A,1) ke L(D,5): 3 langkah ke kanan dan 4 langkah ke atas → jarak 7 langkah dengan C(7,3) = 35 kemungkinan jalur terpendek.',
    mathTricks:
      '• Trik Hitung Tumpukan Kubus Berlapis: hitung jumlah kubus per kolom tinggi (depan/belakang) atau per lantai (lantai 1, lantai 2, dst.), lalu jumlahkan agar kubus tersembunyi tidak terlewat.\n• Trik Tampak Atas = Denah Dasar: saat menggambar tampak atas, abaikan tinggi tumpukan — cukup lihat kotak mana saja yang terisi kubus paling atas.\n• Trik Urutan Lokasi "Huruf Dulu, Baru Angka": bayangkan berjalan ke samping dulu (A, B, C, …), lalu naik ke atas (1, 2, 3, …).\n• Trik Cepat Jarak Berpetak: ganti huruf menjadi urutan angka (A=1, B=2, C=3, …), lalu tambahkan selisih mutlaknya dengan selisih baris.',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Ilustrasi Jalur Sistem Berpetak (Kolom B→E)',
      subtitle: 'Jarak horizontal + vertikal dari P(B,5) ke Q(E,1) = 3 + 4 = 7 langkah (hal. 94)',
      labels: ['B(2)', 'C(3)', 'D(4)', 'E(5)'],
      values: [5, 5, 3, 1],
    }),
    createdAtMs: K6_CREATED_MS + 2,
  },
  {
    id: 'builtin-mat-k6-bab4',
    ownerId: 'builtin',
    bookId: K6_BOOK_ID,
    bookTitle: K6_BOOK_TITLE,
    bookAuthor: K6_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 6 SD',
    chapterNumber: 4,
    chapterTitle: 'Peluang',
    subchapterTitle:
      'Skala Peluang, Membandingkan Peluang dalam Permainan Adil/Kurang Adil, dan Peluang Kejadian Sehari-hari',
    pageRange: 'hal. 99–130',
    summary:
      'Peluang adalah ukuran seberapa mungkin suatu kejadian akan terjadi. Pada skala peluang kualitatif, kejadian dikelompokkan menjadi lima tingkat: tidak mungkin, kurang mungkin, mungkin, sangat mungkin, dan pasti. Dalam permainan (koin, dadu, roda putar), permainan disebut adil apabila setiap pemain memiliki kesempatan menang yang sama besar, dan kurang adil jika berbeda. Peluang juga digunakan untuk mengambil keputusan sehari-hari dengan membandingkan rasio kemungkinan yang diharapkan terhadap seluruh kemungkinan.',
    definitions:
      '1. Peluang: perhitungan atau perkiraan tentang seberapa mungkin terjadinya suatu kejadian.\n2. Skala Peluang: rentang urutan tingkat kemungkinan kejadian: Tidak mungkin → Kurang mungkin → Mungkin → Sangat mungkin → Pasti.\n3. Permainan Adil: permainan saat setiap pemain memiliki peluang menang yang sama besar.\n4. Permainan Kurang Adil: permainan saat kemungkinan menang antarpemain tidak sama besar (misalnya luas juring roda putar berbeda atau jumlah dadu berbeda).',
    formulas:
      '• Rasio peluang sederhana: (banyak hasil yang diinginkan) dari (total seluruh kemungkinan hasil)\n• Koin standar: peluang angka = 1 dari 2 (1/2) | peluang gambar = 1 dari 2 (1/2)\n• Dadu kubus 6 sisi: peluang tiap angka = 1 dari 6 (1/6)\n• Variasi sandi (pengayaan): PIN angka n digit = 10ⁿ kemungkinan; jika tiap karakter memiliki k pilihan, total variasi = kⁿ.',
    examples:
      '1) Rak buku Dhien berisi 3 buku putih, 6 buku merah, dan 1 buku kuning (total 10): buku hitam = tidak mungkin, kuning = kurang mungkin (1/10), putih = mungkin (3/10), merah = sangat mungkin (6/10).\n2) Pada permainan lempar koin, peluang menang 1 dari 2 (1/2); pada lempar 1 dadu untuk dapat angka 6, peluang menang 1 dari 6 (1/6) → lebih besar koin.\n3) Toko Sukamaju: Kotak Mantap (4 bola biru dari 7) lebih besar peluangnya daripada Kotak Spektakuler (3 bola biru dari 7).\n4) Pada dadu 8 sisi bertuliskan semua angka 5, peluang muncul angka 5 adalah pasti.',
    mathTricks:
      '• Trik Bandingkan Pecahan Peluang: jika total bola sama, pilih kotak dengan bola target lebih banyak; jika total berbeda, bandingkan rasio atau ubah ke pecahan senilai/desimal.\n• Trik Cek Adil Secara Cepat: hitung berapa sisi/juring/kombinasi yang membuat masing-masing pemain menang. Sama banyak dari total yang sama = ADIL.\n• Trik Waspada "Pasti vs Sangat Mungkin": selama masih ada 1 saja kemungkinan lain (sekalipun 1 dari 100), kejadian itu belum PASTI — hanya sangat mungkin.\n• Trik Cek Keamanan Sandi: menambah panjang karakter melipatgandakan kombinasi secara eksponensial (misal 3 digit angka = 1.000 variasi, 5 digit angka+huruf = 36⁵ variasi).',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Kejadian Bencana Alam per Desa/Kelurahan di Sulawesi Tengah',
      subtitle: 'Contoh data nyata untuk menyusun skala peluang (Latihan 4.1, hal. 110)',
      labels: ['Longsor', 'Banjir', 'Gempa', 'Tsunami', 'G. Meletus'],
      values: [133, 567, 556, 0, 0],
      unit: '',
    }),
    createdAtMs: K6_CREATED_MS + 3,
  },
];
