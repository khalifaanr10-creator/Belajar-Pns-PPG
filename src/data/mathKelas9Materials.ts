import type {
  BloomCode,
  BookRecord,
  ErrorCategory,
  MaterialUnit,
} from '../types/user';

export const K9_CREATED_MS = 1736035200000;
export const K9_BOOK_ID = 'builtin-mat-k9';
export const K9_BOOK_TITLE = 'Matematika untuk SMP/MTs Kelas IX';
export const K9_BOOK_AUTHOR =
  'Yosep Dwi Kristanto, Muhammad Taqiyuddin, Elyda Yulfiana, Indra Rukmana';

export const KELAS_9_BOOK: BookRecord = {
  id: K9_BOOK_ID,
  ownerId: 'builtin',
  title: K9_BOOK_TITLE,
  category: 'Matematika',
  author: K9_BOOK_AUTHOR,
  publisher: 'Pusat Perbukuan Kemendikbudristek',
  publishYear: '2022',
  roleType: 'utama',
  fileName: 'Matematika_BS_KLS_IX_9a62db8b.pdf',
  unreadablePages: '-',
  summary:
    'Buku teks resmi Kurikulum Merdeka Matematika SMP/MTs Kelas IX (ISBN 978-602-427-918-9) mencakup 4 bab: Sistem Persamaan Linear Dua Variabel, Bangun Ruang, Transformasi Geometri, serta Peluang dan Pemilihan Sampel.',
  status: 'approved',
  createdAtMs: K9_CREATED_MS,
  updatedAtMs: K9_CREATED_MS,
};

export interface RawK9Question {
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

export const KELAS_9_MATERIALS: MaterialUnit[] = [
  {
    id: 'builtin-mat-k9-bab1',
    ownerId: 'builtin',
    bookId: K9_BOOK_ID,
    bookTitle: K9_BOOK_TITLE,
    bookAuthor: K9_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 9 SMP',
    chapterNumber: 1,
    chapterTitle: 'Sistem Persamaan Linear Dua Variabel',
    subchapterTitle:
      'Konsep PLDV, Sistem Persamaan Linear Dua Variabel, Metode Grafik, Substitusi, Eliminasi, dan Campuran',
    pageRange: 'hal. 1–40',
    summary:
      'Bab ini membahas persamaan linear dua variabel (PLDV) dan sistem persamaan linear dua variabel (SPLDV), cara memodelkan masalah kontekstual (harga barang, jumlah tiket, laju gerak, campuran vitamin, investasi, dan angin), serta empat metode penyelesaiannya: grafik, substitusi, eliminasi, dan campuran. Selain itu dipelajari tiga kasus banyak penyelesaian SPLDV berdasarkan kedudukan dua garis lurus (berpotongan, sejajar, dan berimpit).',
    definitions:
      '1. Persamaan Linear Dua Variabel (PLDV): persamaan berbentuk ax + by = c dengan a, b, c bilangan real serta a dan b keduanya tidak nol.\n2. Sistem Persamaan Linear Dua Variabel (SPLDV): dua atau lebih PLDV dengan variabel yang sama yang diselesaikan secara bersamaan untuk memperoleh pasangan terurut (x, y) yang memenuhi semua persamaan.\n3. Penyelesaian Tunggal (Berpotongan): tepat satu solusi (x, y), terjadi ketika kedua garis memiliki gradien berbeda.\n4. Tanpa Penyelesaian (Sejajar): tidak ada solusi, terjadi ketika perbandingan koefisien x dan y sama tetapi konstantanya tidak sebanding.\n5. Tak Hingga Penyelesaian (Berimpit): banyak solusi, terjadi ketika kedua persamaan merupakan kelipatan satu sama lain.',
    formulas:
      '• Bentuk umum PLDV: ax + by = c (a ≠ 0 atau b ≠ 0)\n• Bentuk umum SPLDV: { ax + by = c  ;  px + qy = r }\n• Uji banyak solusi SPLDV (untuk p, q, r ≠ 0):\n  – Tepat 1 solusi (berpotongan): a/p ≠ b/q\n  – 0 solusi / tanpa solusi (sejajar): a/p = b/q ≠ c/r\n  – Tak hingga solusi (berimpit): a/p = b/q = c/r\n• Metode penyelesaian:\n  1) Grafik: cari titik potong dua garis pada bidang Kartesius.\n  2) Substitusi: nyatakan satu variabel dalam variabel lain lalu masukkan ke persamaan kedua.\n  3) Eliminasi: samakan koefisien satu variabel lalu jumlahkan atau kurangkan.\n  4) Campuran: eliminasi untuk satu variabel, lanjutkan substitusi untuk variabel lainnya.',
    examples:
      '1) Belanja Rp120.000 untuk x kg beras merah (Rp20.000/kg) dan y kg tepung terigu (Rp10.000/kg): 20.000x + 10.000y = 120.000 ⇔ 2x + y = 12.\n2) Penyelesaian bilangan cacah untuk 2x + y = 8: {(0, 8), (1, 6), (2, 4), (3, 2), (4, 0)}.\n3) Metode grafik (hal. 18): 4x − 3y = 24 dan 2x − y = 10 berpotongan di (3, −4).\n4) Metode substitusi (hal. 21): 25 sepeda (gunung Rp1,5 jt, balap Rp2 jt) senilai Rp42 jt → x + y = 25 dan 1,5x + 2y = 42 → x = 16 sepeda gunung, y = 9 sepeda balap.\n5) Metode eliminasi (hal. 24): 3x − 4y = 15 dan 5x + 2y = 12 → kalikan persamaan kedua dengan 2 → 13x = 39 → x = 3, y = −1½.\n6) Putri (60 km/jam, pukul 08.00) dan Akbar (80 km/jam, pukul 08.30): y = 60x dan y = 80x − 40 → berpotongan di (2 jam, 120 km), yaitu pukul 10.00.',
    mathTricks:
      '• Trik Bagi KPK di Awal: sederhanakan persamaan besar seperti 20.000x + 10.000y = 120.000 dengan membagi 10.000 menjadi 2x + y = 12 agar hitungan cepat.\n• Trik Pilih Metode Tercepat: jika ada variabel berkoefisien 1 atau −1 (misalnya x + y = 25), substitusi lebih ringkas. Jika semua koefisien besar, eliminasi atau campuran lebih aman.\n• Trik Uji Sejajar/Berimpit: langsung bandingkan rasio a/p, b/q, dan c/r tanpa menggambar grafik!\n• Trik Arus/Angin (Kecepatan): v_searah = v_benda + v_arus dan v_lawan = v_benda − v_arus. Tambahkan keduanya lalu bagi 2 untuk v_benda; kurangkan lalu bagi 2 untuk v_arus.',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Grafik Jarak Tempuh Putri: y = 60x',
      subtitle: 'Hubungan waktu tempuh (jam) terhadap jarak (km); Akbar menyusul pada (2 jam, 120 km)',
      labels: ['0,5 jam', '1 jam', '1,5 jam', '2 jam'],
      values: [30, 60, 90, 120],
      unit: ' km',
    }),
    createdAtMs: K9_CREATED_MS,
  },
  {
    id: 'builtin-mat-k9-bab2',
    ownerId: 'builtin',
    bookId: K9_BOOK_ID,
    bookTitle: K9_BOOK_TITLE,
    bookAuthor: K9_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 9 SMP',
    chapterNumber: 2,
    chapterTitle: 'Bangun Ruang',
    subchapterTitle:
      'Klasifikasi & Euler, Luas & Volume Sisi Datar, Lingkaran, serta Luas & Volume Sisi Lengkung (+ Pengaruh Skala)',
    pageRange: 'hal. 41–134',
    summary:
      'Bab ini menyajikan kajian lengkap bangun ruang: klasifikasi polihedron dan non-polihedron, jaring-jaring serta rumus Euler, luas permukaan dan volume bangun ruang sisi datar (kubus, balok, prisma, limas), sifat unsur lingkaran (keliling, luas, panjang busur, luas juring), hingga luas permukaan dan volume bangun ruang sisi lengkung (tabung, kerucut, bola). Disertai pula pengaruh perubahan skala panjang k terhadap luas (k²) dan volume (k³).',
    definitions:
      '1. Polihedron (Bangun Ruang Sisi Datar): bangun ruang yang seluruh sisinya berupa poligon datar (kubus, balok, prisma, limas).\n2. Bangun Ruang Sisi Lengkung: bangun ruang yang memiliki minimal satu sisi lengkung (tabung, kerucut, bola).\n3. Rumus Euler: untuk setiap polihedron cembung berlaku hubungan banyak sisi (S), titik sudut (T), dan rusuk (R), yaitu S + T − R = 2.\n4. Busur & Juring Lingkaran: busur adalah bagian keliling lingkaran, sedangkan juring adalah daerah yang dibatasi dua jari-jari dan satu busur dengan sudut pusat θ.',
    formulas:
      '• Euler: S + T − R = 2\n• Bangun Ruang Sisi Datar:\n  – Kubus: L = 6s²  |  V = s³\n  – Balok: L = 2(pl + pt + lt)  |  V = p × l × t\n  – Prisma: L = 2L_alas + K_alas × t  |  V = L_alas × t\n  – Limas: L = L_alas + ΣL_sisi tegak  |  V = ⅓ × L_alas × t\n• Lingkaran (π ≈ 22/7 atau 3,14):\n  – Keliling K = 2πr = πd  |  Luas L = πr²\n  – Panjang busur = (θ/360°) × 2πr  |  Luas juring = (θ/360°) × πr²\n• Bangun Ruang Sisi Lengkung:\n  – Tabung: L = 2πr(r + t)  |  V = πr²t\n  – Kerucut: s² = r² + t²  |  L = πr(r + s)  |  V = ⅓πr²t\n  – Bola: L = 4πr²  |  V = ⁴⁄₃πr³\n• Pengaruh Perubahan Skala k: L_baru = k² × L_awal  |  V_baru = k³ × V_awal',
    examples:
      '1) Limas persegi dengan rusuk alas 6 cm dan tinggi sisi tegak 5 cm → L = 6² + 4(½ × 6 × 5) = 36 + 60 = 96 cm².\n2) Kubus s = 2 m diperbesar skala k = 2 → luas permukaan naik dari 24 m² menjadi 2² × 24 = 96 m² (4×).\n3) Kubus s = 3 cm diperbesar skala k = 3 → volume naik dari 27 cm³ menjadi 3³ × 27 = 729 cm³ (27×).\n4) Busur lingkaran r = 50 m, θ = 75° → (75/360) × 2π(50) = 125π/6 ≈ 65,42 m.\n5) Drum berdiameter 58 cm (r = 29) dan tinggi 93 cm → L = 2π(29)(29 + 93) = 7.076π ≈ 22.218,64 cm² ≈ 2,22 m².\n6) Kerucut di dalam prisma persegi s = 12 cm, t = 16 cm → V_sisa = 12²×16 − ⅓(3,14)(6²)(16) = 2.304 − 602,88 = 1.701,12 cm³.',
    mathTricks:
      '• Trik Skala Super Cepat: jangan hitung ulang seluruh dimensi jika soal menanyakan rasio/nilai baru setelah skala k! Cukup kalikan LUAS dengan k² dan kalikan VOLUME dengan k³.\n• Trik Pilih Nilai π: jika r atau d kelipatan 7, pakai π = 22/7. Jika bukan (mis. 10, 15, 20, 30), pakai π = 3,14 atau biarkan dalam simbol π sampai akhir.\n• Trik Perbandingan Volume di Wadah Sama (r & t sama): V_kerucut : V_bola (t=2r) : V_tabung = 1 : 2 : 3! Jadi V_tabung = 3 × V_kerucut.\n• Trik Pipa Berlubang: gunakan selisih kuadrat V = π(R² − r²)t = π(R − r)(R + r)t agar hitungan lebih ringan.',
    diagramJson: JSON.stringify({
      kind: 'tabung',
      title: 'Unsur Bangun Ruang Tabung',
      subtitle: 'Luas = 2πr(r + t)  ·  Volume = πr²t  ·  Selimut = 2πrt',
      dimensions: { jariJari: 'r', tinggi: 't' },
    }),
    createdAtMs: K9_CREATED_MS + 1,
  },
  {
    id: 'builtin-mat-k9-bab3',
    ownerId: 'builtin',
    bookId: K9_BOOK_ID,
    bookTitle: K9_BOOK_TITLE,
    bookAuthor: K9_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 9 SMP',
    chapterNumber: 3,
    chapterTitle: 'Transformasi Geometri',
    subchapterTitle:
      'Translasi (Pergeseran), Refleksi (Pencerminan), Rotasi (Perputaran), Kekongruenan, dan Dilatasi (Perkalian)',
    pageRange: 'hal. 135–214',
    summary:
      'Bab ini membahas empat jenis transformasi pada bidang koordinat Kartesius—translasi (pergeseran), refleksi (pencerminan), rotasi (perputaran), dan dilatasi (perbesaran/pengecilan)—serta konsep kekongruenan bangun datar dan syarat kekongruenan segitiga. Translasi, refleksi, dan rotasi disebut transformasi kaku (isometri) karena mempertahankan bentuk dan ukuran, sedangkan dilatasi mengubah ukuran sesuai faktor skala k.',
    definitions:
      '1. Translasi (Pergeseran): transformasi yang memindahkan setiap titik dengan jarak dan arah yang sama menurut vektor (a, b).\n2. Refleksi (Pencerminan): transformasi yang memetakan setiap titik ke bayangan simetrisnya terhadap suatu garis cermin (atau titik pusat).\n3. Rotasi (Perputaran): transformasi yang memutar setiap titik sebesar sudut θ terhadap titik pusat tertentu (+θ berlawanan arah jarum jam, −θ searah jarum jam).\n4. Dilatasi: transformasi yang memperbesar atau memperkecil bangun terhadap pusat P dengan faktor skala k.\n5. Kekongruenan: dua bangun kongruen jika memiliki bentuk dan ukuran yang sama persis (sisi-sisi dan sudut-sudut bersesuaian sama besar).',
    formulas:
      '• Translasi T(a, b): (x, y) → (x + a, y + b)\n• Refleksi:\n  – Sumbu x: (x, −y)  |  Sumbu y: (−x, y)  |  Titik asal (0,0): (−x, −y)\n  – Garis y = x: (y, x)  |  Garis y = −x: (−y, −x)\n  – Garis x = k: (2k − x, y)  |  Garis y = h: (x, 2h − y)\n• Rotasi pusat O(0, 0):\n  – +90° (CCW) atau −270°: (−y, x)\n  – −90° (CW) atau +270°: (y, −x)\n  – ±180°: (−x, −y)\n• Dilatasi:\n  – Pusat O(0, 0) skala k: (kx, ky)\n  – Pusat P(a, b) skala k: (k(x − a) + a, k(y − b) + b)\n  – Luas bayangan = k² × Luas asal\n• Syarat Kongruen Segitiga: S.S.S · S.Sd.S · Sd.S.Sd (S.S.Sd bukan jaminan kongruen!)',
    examples:
      '1) Titik (5, 4) ditranslasi oleh (−8, −6) → (5 − 8, 4 − 6) = (−3, −2).\n2) Garis 2x + 3y = 6 ditranslasi oleh (3, −4): substitusi x → x\' − 3 dan y → y\' + 4 → 2(x\' − 3) + 3(y\' + 4) = 6 → 2x + 3y = 0.\n3) Refleksi P(−3, 2) terhadap garis y = 3 → (−3, 2(3) − 2) = (−3, 4).\n4) Rotasi P(5, −3) sebesar +90° (berlawanan jarum jam) terhadap O(0, 0) → (−(−3), 5) = (3, 5).\n5) Dilatasi [O, 2] pada A(−2, 1) → (−4, 2); dilatasi [P(2, 3), 2] pada E(1, 0) → (2(1−2)+2, 2(0−3)+3) = (0, −3).\n6) Segitiga siku-siku bersisi 8, 15, 17 cm (L = 60 cm²) didilatasi k = 3 → luas bayangan = 3² × 60 = 540 cm².',
    mathTricks:
      '• Trik Translasi Garis (Lawan Tanda!): untuk mencari bayangan persamaan garis oleh T(a, b), ganti x menjadi (x − a) dan y menjadi (y − b) — tanda selalu KEBALIKAN vektor!\n• Trik Cermin x = k / y = h: cukup ingat rumus "DUA KALI CERMIN KURANGI ASAL" → (2k − x) atau (2h − y).\n• Trik Rotasi 180° = Refleksi Titik Asal (0, 0): keduanya langsung membalik kedua tanda → (−x, −y)!\n• Trik Luas Dilatasi Negatif: meskipun faktor skala k negatif (mis. k = −2), luas bayangan tetap dikalikan k² = 4 (positif) karena bangun hanya terbalik orientasinya.',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Koordinat Titik Sudut Segitiga ABC Sebelum Transformasi',
      subtitle: 'Translasi, refleksi, dan rotasi mempertahankan bentuk dan luas (isometri)',
      labels: ['A(1,1)', 'B(2,3)', 'C(4,2)'],
      values: [1, 3, 2],
      unit: '',
    }),
    createdAtMs: K9_CREATED_MS + 2,
  },
  {
    id: 'builtin-mat-k9-bab4',
    ownerId: 'builtin',
    bookId: K9_BOOK_ID,
    bookTitle: K9_BOOK_TITLE,
    bookAuthor: K9_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 9 SMP',
    chapterNumber: 4,
    chapterTitle: 'Peluang dan Pemilihan Sampel',
    subchapterTitle:
      'Ruang Sampel & Peluang Teoretis, Peluang Empiris (Frekuensi Relatif), Frekuensi Harapan, serta Populasi & Sampel',
    pageRange: 'hal. 215–282',
    summary:
      'Bab ini membahas peluang suatu kejadian dari ruang sampel dan titik sampel (termasuk kejadian pasti, mustahil, dan komplemen), peluang empiris (frekuensi relatif) berdasarkan hasil percobaan berulang, frekuensi harapan untuk memperkirakan banyak kemunculan kejadian pada N percobaan, serta konsep populasi dan sampel dalam statistika (memilih sampel acak yang representatif dan menghindari bias).',
    definitions:
      '1. Ruang Sampel (S): himpunan seluruh hasil yang mungkin terjadi pada suatu percobaan; banyaknya dinyatakan dengan n(S).\n2. Kejadian (A) & Peluang Teoretis: bagian dari ruang sampel dengan peluang P(A) = n(A)/n(S), bernilai 0 ≤ P(A) ≤ 1.\n3. Peluang Empiris (Frekuensi Relatif): rasio banyak kejadian A muncul terhadap total percobaan, f_r(A) = n_percobaan(A)/N.\n4. Frekuensi Harapan (F_h): taksiran banyak kemunculan kejadian A dalam N kali percobaan, F_h(A) = P(A) × N.\n5. Populasi & Sampel: populasi adalah seluruh objek yang diamati; sampel adalah sebagian anggota populasi yang dipilih secara acak (representatif) agar kesimpulannya tidak bias.',
    formulas:
      '• Peluang teoretis: P(A) = n(A) / n(S)\n• Rentang peluang: 0 ≤ P(A) ≤ 1  (P = 0 mustahil · P = 1 pasti)\n• Peluang komplemen (bukan A): P(A\') = 1 − P(A)\n• Frekuensi relatif (empiris): f_r(A) = frekuensi(A) / total percobaan (N)\n• Frekuensi harapan: F_h(A) = P(A) × N\n• Dugaan isi wadah dari percobaan: taksiran jumlah warna i ≈ f_r(i) × total benda\n• Banyak titik sampel gabungan:\n  – k koin → n(S) = 2ᵏ\n  – k dadu → n(S) = 6ᵏ',
    examples:
      '1) 5 burung maleo dan 3 komodo: peluang terambil komodo = 3/(5 + 3) = 3/8 = 0,375 = 37,5%.\n2) Roda putar 40 kali (1:7, 2:6, 3:11, 4:5, 5:11) → f_r(5) = 11/40 = 27,5%.\n3) Dugaan isi 10 bola dari 200 percobaan (merah 36, kuning 62, hijau 102) → merah ≈ 0,18×10 ≈ 2, kuning ≈ 0,31×10 ≈ 3, hijau ≈ 0,51×10 ≈ 5.\n4) Dadu dilempar 300 kali, frekuensi harapan muncul mata dadu > 3 ({4, 5, 6}) = (3/6) × 300 = 150 kali.\n5) 3 koin dilempar sekaligus (n(S) = 8): peluang maksimal 1 gambar ({AAA, GAA, AGA, AAG}) = 4/8 = 1/2.\n6) Survei minuman favorit siswa satu sekolah paling representatif jika diambil sampel acak dari semua kelas, bukan hanya dari satu tim ekskul.',
    mathTricks:
      '• Trik Peluang Komplemen: jika soal menyebut "paling sedikit 1" atau "selain X", hitung 1 − P(kebalikannya)! Jauh lebih cepat daripada mendaftar semua kasus.\n• Trik Hukum Bilangan Besar: semakin banyak percobaan dilakukan, peluang empiris (frekuensi relatif) akan semakin mendekati peluang teoretisnya.\n• Trik Cek Jumlah Peluang = 1: pada tabel frekuensi relatif atau dugaan isi bola, pastikan jumlah taksiran seluruh kategori tepat sama dengan total benda!\n• Trik Mengenali Sampel Bias: waspadai sampel yang hanya diambil dari satu tempat/kelompok khusus (misalnya menanyakan olahraga favorit hanya di depan lapangan basket).',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Frekuensi Hasil Putaran Roda 40 Kali (Contoh 4.4)',
      subtitle: 'f_r(angka 5) = 11/40 = 27,5% · total percobaan N = 40',
      labels: ['1', '2', '3', '4', '5'],
      values: [7, 6, 11, 5, 11],
      unit: '×',
    }),
    createdAtMs: K9_CREATED_MS + 3,
  },
];
