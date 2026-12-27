import type {
  BloomCode,
  BookRecord,
  ErrorCategory,
  MaterialUnit,
} from '../types/user';

export const K8_CREATED_MS = 1735948800000;
export const K8_BOOK_ID = 'builtin-mat-k8';
export const K8_BOOK_TITLE = 'Matematika untuk SMP/MTs Kelas VIII';
export const K8_BOOK_AUTHOR =
  "Mohammad Tohir, Abdur Rahman As'ari, Ahmad Choirul Anam, Ibnu Taufiq";

export const KELAS_8_BOOK: BookRecord = {
  id: K8_BOOK_ID,
  ownerId: 'builtin',
  title: K8_BOOK_TITLE,
  category: 'Matematika',
  author: K8_BOOK_AUTHOR,
  publisher: 'Pusat Perbukuan Kemendikbudristek',
  publishYear: '2022',
  roleType: 'utama',
  fileName: 'Matematika-BS-KLS-VIII-Baru_2ac571d2.pdf',
  unreadablePages: '-',
  summary:
    'Buku teks resmi Kurikulum Merdeka Matematika SMP/MTs Kelas VIII (ISBN 978-602-427-919-6) mencakup 6 bab: Bilangan Berpangkat, Teorema Pythagoras, Persamaan Linier dan Pertidaksamaan Linier Satu Variabel, Relasi dan Fungsi, Persamaan Garis Lurus, serta Statistika.',
  status: 'approved',
  createdAtMs: K8_CREATED_MS,
  updatedAtMs: K8_CREATED_MS,
};

export interface RawK8Question {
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

export const KELAS_8_MATERIALS: MaterialUnit[] = [
  {
    id: 'builtin-mat-k8-bab1',
    ownerId: 'builtin',
    bookId: K8_BOOK_ID,
    bookTitle: K8_BOOK_TITLE,
    bookAuthor: K8_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 8 SMP',
    chapterNumber: 1,
    chapterTitle: 'Bilangan Berpangkat',
    subchapterTitle:
      'Bilangan Berpangkat Bulat, Bilangan Bentuk Akar & Merasionalkan Penyebut, serta Penulisan Bentuk Baku',
    pageRange: 'hal. 1–44',
    summary:
      'Bab ini membahas bilangan berpangkat bulat (positif, nol, dan negatif), operasi dan sifat-sifat bilangan berpangkat, bilangan bentuk akar (penyederhanaan, penjumlahan, pengurangan, perkalian, pembagian, dan merasionalkan penyebut), serta penulisan notasi ilmiah (bentuk baku) untuk menyatakan bilangan sangat besar maupun sangat kecil seperti kapasitas memori digital, ukuran mikroorganisme, berat Bumi, dan kecepatan cahaya.',
    definitions:
      '1. Bilangan Berpangkat Bulat Positif: perkalian berulang suatu bilangan (basis a) sebanyak eksponen n faktor, ditulis aⁿ = a × a × … × a.\n2. Pangkat Nol & Negatif: untuk a ≠ 0 berlaku a⁰ = 1 dan a⁻ⁿ = 1/aⁿ.\n3. Bentuk Akar: akar pangkat-n dari a adalah bilangan b sehingga bⁿ = a, ditulis ⁿ√a = b. Akar tak rasional (seperti √2, √3, √5) disebut bentuk akar.\n4. Bentuk Baku (Notasi Ilmiah): penulisan bilangan dalam bentuk a × 10ⁿ dengan 1 ≤ a < 10 dan n bilangan bulat.',
    formulas:
      '• Perkalian basis sama: aᵐ × aⁿ = aᵐ⁺ⁿ\n• Pembagian basis sama: aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0)\n• Pangkat dari pangkat: (aᵐ)ⁿ = aᵐˣⁿ\n• Pangkat perkalian & pecahan: (a × b)ᵐ = aᵐ × bᵐ  |  (a/b)ⁿ = aⁿ / bⁿ\n• Pangkat nol & negatif: a⁰ = 1  |  a⁻ⁿ = 1/aⁿ (a ≠ 0)\n• Operasi bentuk akar: a√m ± b√m = (a ± b)√m  |  a√p × b√q = ab√(pq)  |  √a / √b = √(a/b)\n• Merasionalkan penyebut: c/√a = (c√a)/a  |  c/(a + √b) = c(a − √b)/(a² − b)  |  c/(√a + √b) = c(√a − √b)/(a − b)',
    examples:
      '1) Kapasitas memori: 1 KB = 2¹⁰ = 1.024 byte, 1 MB = 2²⁰ byte, 1 GB = 2³⁰ byte.\n2) 2⁸ = 256, 3⁵ = 243, dan diameter amuba 5⁻³ mm = 1/125 mm = 0,008 mm.\n3) 2√8 + 6√18 = 2(2√2) + 6(3√2) = 4√2 + 18√2 = 22√2.\n4) 9√24 ÷ 3√3 = 3√8 = 3(2√2) = 6√2.\n5) Rasionalkan 6/(5 + √3) = 6(5 − √3)/(25 − 3) = (30 − 6√3)/22 = (15 − 3√3)/11.\n6) Bentuk baku: 2.300.000 = 2,3 × 10⁶ dan 0,00000000589 = 5,89 × 10⁻⁹; berat Bumi ≈ 6 × 10¹⁸ ton; kecepatan cahaya ≈ 3 × 10⁸ m/s.',
    mathTricks:
      '• Trik Samakan Basis Prima: pada pecahan pangkat seperti 27⁶/81³, ubah dulu ke basis 3: (3³)⁶/(3⁴)³ = 3¹⁸/3¹² = 3⁶.\n• Trik Tanda Basis Negatif: (−a)ⁿ bernilai positif jika n genap, dan negatif jika n ganjil. Hati-hati: −2⁴ = −16 berbeda dengan (−2)⁴ = 16!\n• Trik Pecah Akar ke Kuadrat Terbesar: untuk menyederhanakan √72, langsung cari faktor kuadrat terbesar (36 × 2) → 6√2.\n• Trik Geser Koma Bentuk Baku: geser koma ke KIRI (+n) untuk bilangan besar; geser ke KANAN (−n) untuk bilangan 0,00…. Jumlah lompatan koma = nilai |n|.',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Pertumbuhan Nilai Bilangan Berpangkat Basis 2',
      subtitle: 'Setiap kenaikan eksponen +1 menggandakan nilai (2¹ sampai 2⁶)',
      labels: ['2¹', '2²', '2³', '2⁴', '2⁵', '2⁶'],
      values: [2, 4, 8, 16, 32, 64],
      unit: '',
    }),
    createdAtMs: K8_CREATED_MS,
  },
  {
    id: 'builtin-mat-k8-bab2',
    ownerId: 'builtin',
    bookId: K8_BOOK_ID,
    bookTitle: K8_BOOK_TITLE,
    bookAuthor: K8_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 8 SMP',
    chapterNumber: 2,
    chapterTitle: 'Teorema Pythagoras',
    subchapterTitle:
      'Konsep & Kebalikan Pythagoras, Tripel Pythagoras, Segitiga Istimewa, Penerapan, dan Rumus Jarak',
    pageRange: 'hal. 45–96',
    summary:
      'Bab ini mengkaji hubungan panjang ketiga sisi pada segitiga siku-siku melalui Teorema Pythagoras, kebalikannya untuk menentukan jenis segitiga (lancip, siku-siku, atau tumpul), pola tiga bilangan bulat yang membentuk Tripel Pythagoras, perbandingan sisi pada segitiga istimewa (45°–45°–90° dan 30°–60°–90°), penerapan pada masalah nyata (lebar sungai, lintasan perahu, tangga, bangun datar), serta rumus jarak dua titik pada bidang Kartesius.',
    definitions:
      '1. Hipotenusa (c): sisi terpanjang pada segitiga siku-siku yang selalu terletak tepat di hadapan sudut siku-siku (90°).\n2. Sisi Siku-siku (a, b): dua sisi yang saling tegak lurus membentuk sudut 90°.\n3. Tripel Pythagoras: tiga bilangan asli (a, b, c) dengan c terbesar yang memenuhi a² + b² = c².\n4. Segitiga Istimewa: segitiga siku-siku bersudut 45°–45°–90° (sama kaki) dan 30°–60°–90° (setengah segitiga sama sisi).',
    formulas:
      '• Teorema Pythagoras: c² = a² + b²  |  a² = c² − b²  |  b² = c² − a²\n• Kebalikan Pythagoras (c sisi terpanjang):\n  – c² = a² + b² → segitiga siku-siku\n  – c² < a² + b² → segitiga lancip\n  – c² > a² + b² → segitiga tumpul\n• Pembangkit Tripel (p > q > 0): (p² − q², 2pq, p² + q²)\n• Segitiga 45°–45°–90°: sisi siku-siku : sisi siku-siku : hipotenusa = 1 : 1 : √2\n• Segitiga 30°–60°–90°: depan 30° : depan 60° : hipotenusa = 1 : √3 : 2\n• Rumus Jarak: AB = √[(x₂ − x₁)² + (y₂ − y₁)²]',
    examples:
      '1) Sisi siku-siku 12 cm dan 5 cm → c = √(12² + 5²) = √(144 + 25) = √169 = 13 cm.\n2) Hipotenusa 34 cm, salah satu sisi 16 cm → sisi lain = √(34² − 16²) = √(1.156 − 256) = √900 = 30 cm.\n3) Segitiga 30°–60°–90° dengan sisi depan sudut 30° = 60 cm → hipotenusa = 2 × 60 = 120 cm, sisi depan 60° = 60√3 cm.\n4) Jarak titik A(−2, −1) ke B(3, 11) = √[(3 − (−2))² + (11 − (−1))²] = √(5² + 12²) = 13 satuan.\n5) Perahu Aldo menempuh 15 km lalu berbelok tegak lurus 20 km → lintasan langsung = 25 km (tripel 3–4–5 × 5).',
    mathTricks:
      '• Trik Hafal 4 Tripel Inti & Kelipatannya: (3,4,5) · (5,12,13) · (7,24,25) · (8,15,17). Misalnya 16, 30, 34 adalah 2 × (8, 15, 17)!\n• Trik Selisih Kuadrat: untuk mencari a² = c² − b², pakai (c − b)(c + b). Contoh: 34² − 16² = (34 − 16)(34 + 16) = 18 × 50 = 900 → √900 = 30.\n• Trik Segitiga 30°–60°–90°: cari dulu sisi TERPENDEK (depan 30°). Ke hipotenusa tinggal ×2, ke depan 60° tinggal ×√3.\n• Trik Segitiga 45°–45°–90°: dari sisi siku-siku ke miring kalikan √2; sebaliknya dari miring ke siku-siku bagi √2 (kalikan ½√2).',
    diagramJson: JSON.stringify({
      kind: 'segitiga',
      title: 'Ilustrasi Teorema Pythagoras: Tripel (5, 12, 13)',
      subtitle: 'Sisi miring c = √(12² + 5²) = √169 = 13 cm',
      dimensions: { alas: '12 cm', tinggi: '5 cm' },
    }),
    createdAtMs: K8_CREATED_MS + 1,
  },
  {
    id: 'builtin-mat-k8-bab3',
    ownerId: 'builtin',
    bookId: K8_BOOK_ID,
    bookTitle: K8_BOOK_TITLE,
    bookAuthor: K8_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 8 SMP',
    chapterNumber: 3,
    chapterTitle: 'Persamaan Linier dan Pertidaksamaan Linier Satu Variabel',
    subchapterTitle:
      'Konsep & Penyelesaian PLSV, serta Konsep & Masalah Kontekstual PtLSV',
    pageRange: 'hal. 97–136',
    summary:
      'Bab ini membahas perbedaan kalimat tertutup (pernyataan benar/salah) dan kalimat terbuka (memuat variabel), konsep dan penyelesaian Persamaan Linier Satu Variabel (PLSV) menggunakan prinsip kesetaraan timbangan seimbang, konsep Pertidaksamaan Linier Satu Variabel (PtLSV) dengan tanda <, >, ≤, dan ≥, aturan pembalikan tanda ketidaksamaan saat dikali atau dibagi bilangan negatif, serta pemodelan masalah sehari-hari.',
    definitions:
      '1. Kalimat Tertutup: kalimat yang sudah dapat ditentukan nilai kebenarannya (benar saja atau salah saja).\n2. Kalimat Terbuka: kalimat yang belum dapat ditentukan nilai kebenarannya karena memuat variabel.\n3. PLSV: kalimat terbuka yang dihubungkan tanda "=" dan hanya mempunyai satu variabel berpangkat satu (bentuk ax + b = c, a ≠ 0).\n4. PtLSV: kalimat terbuka satu variabel berpangkat satu yang dihubungkan tanda ketidaksamaan (<, >, ≤, atau ≥).',
    formulas:
      '• Bentuk umum PLSV: ax + b = c  ⇒  x = (c − b) / a  (a ≠ 0)\n• Kesetaraan PLSV: menambah, mengurangi, mengalikan, atau membagi kedua ruas dengan bilangan yang sama (≠ 0 untuk kali/bagi) tidak mengubah penyelesaian.\n• Bentuk umum PtLSV: ax + b < c (atau >, ≤, ≥)\n• Aturan Pembalikan Tanda PtLSV: jika kedua ruas dikali atau dibagi BILANGAN NEGATIF, maka tanda ketidaksamaan WAJIB dibalik (< ↔ > dan ≤ ↔ ≥).\n• Kata kunci pemodelan:\n  – "paling sedikit / minimal / tidak kurang dari" → ≥\n  – "paling banyak / maksimal / tidak lebih dari" → ≤\n  – "kurang dari / di bawah" → <  |  "lebih dari / di atas" → >',
    examples:
      '1) 4x + 9 = 29 → 4x = 20 → x = 5.\n2) 13 − 7p = 34 → −7p = 21 → p = −3.\n3) −7(x + 3) ≤ 28 → x + 3 ≥ −4 (tanda dibalik karena dibagi −7) → x ≥ −7.\n4) Rata-rata omzet 6 bulan minimal Rp2.000.000. Total 5 bulan pertama = Rp10.100.000 → omzet bulan ke-6 ≥ 12.000.000 − 10.100.000 = Rp1.900.000.\n5) 7 pasang sepatu + 8 pasang sandal = Rp660.000 dengan harga sepatu = 2 × sandal → 7(2s) + 8s = 660.000 → 22s = 660.000 → s = Rp30.000, sepatu = Rp60.000.',
    mathTricks:
      '• Trik "Pindah Suku Ganti Tanda": suku yang melompati tanda "=" atau ketidaksamaan berubah operasi (+ ↔ −).\n• Trik Hindari Pembagi Negatif: pada 2x − 6 ≥ 8x + 5, pindahkan variabel ke ruas yang menghasilkan koefisien POSITIF (−11 ≥ 6x → x ≤ −11/6) supaya tidak lupa membalik tanda.\n• Trik Hapus Pecahan Dulu: kalikan kedua ruas dengan KPK penyebut (mis. pada (4x + 3)/5 = −2, langsung kalikan 5 → 4x + 3 = −10).\n• Trik Cek Cepat: substitusi nilai x hasil hitungan ke persamaan awal; ruas kiri harus sama persis dengan ruas kanan.',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Visualisasi Nilai Ekspresi Linear y = 2x + 1',
      subtitle: 'Setiap kenaikan x sebesar 1 menaikkan nilai y secara konstan (+2)',
      labels: ['x=1', 'x=2', 'x=3', 'x=4', 'x=5'],
      values: [3, 5, 7, 9, 11],
    }),
    createdAtMs: K8_CREATED_MS + 2,
  },
  {
    id: 'builtin-mat-k8-bab4',
    ownerId: 'builtin',
    bookId: K8_BOOK_ID,
    bookTitle: K8_BOOK_TITLE,
    bookAuthor: K8_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 8 SMP',
    chapterNumber: 4,
    chapterTitle: 'Relasi dan Fungsi',
    subchapterTitle:
      'Himpunan & Penyajian Relasi, Fungsi & Nilai/Rumus Fungsi, serta Korespondensi Satu-satu',
    pageRange: 'hal. 137–206',
    summary:
      'Bab ini mengulas konsep dasar himpunan (notasi, kardinalitas), relasi antara dua himpunan dan tiga cara penyajiannya (diagram panah, koordinat Cartesius, himpunan pasangan berurutan), konsep fungsi (pemetaan), domain–kodomain–range, banyak fungsi yang mungkin, lima cara menyajikan fungsi, menentukan nilai dan rumus fungsi linear f(x) = ax + b, serta pengayaan korespondensi satu-satu (bijektif).',
    definitions:
      '1. Himpunan & Kardinalitas n(A): kumpulan objek terdefinisi jelas; n(A) adalah banyak anggota berbeda dari A.\n2. Relasi dari A ke B: aturan yang menghubungkan anggota himpunan A ke anggota himpunan B.\n3. Fungsi (Pemetaan): relasi khusus yang memasangkan SETIAP anggota domain (A) dengan TEPAT SATU anggota kodomain (B).\n4. Domain, Kodomain, Range: domain = daerah asal (A); kodomain = daerah kawan (B); range = daerah hasil (anggota B yang memiliki pasangan).\n5. Korespondensi Satu-satu: fungsi di mana setiap anggota A punya tepat satu pasangan di B dan sebaliknya, sehingga n(A) = n(B).',
    formulas:
      '• Banyak semua fungsi dari A ke B: n(B)ⁿ⁽ᴬ⁾\n• Banyak korespondensi satu-satu (bila n(A) = n(B) = n): n! = n × (n − 1) × … × 2 × 1\n• Rumus fungsi linear: f(x) = ax + b\n• Mencari gradien/koefisien a dari dua nilai fungsi f(x₁) dan f(x₂): a = [f(x₂) − f(x₁)] / (x₂ − x₁)\n• Mencari b: substitusikan salah satu titik → b = f(x₁) − a·x₁',
    examples:
      '1) Tarif taksi B(x) = 3.000x + 7.500: untuk 20 km → 3.000(20) + 7.500 = Rp67.500; jika bayar Rp154.500 → x = (154.500 − 7.500) / 3.000 = 49 km.\n2) Diketahui f(−1) = −4 dan f(2) = 5 → a = (5 − (−4))/(2 − (−1)) = 9/3 = 3; b = 5 − 3(2) = −1, jadi f(x) = 3x − 1.\n3) Jika n(A) = 3 dan n(B) = 2, banyak fungsi dari A ke B = 2³ = 8.\n4) Himpunan M = {−2, −1, 0, 1, 2, 3} dan N = {1, 2, 3, 4, 5, 6} (n = 6) → banyak korespondensi satu-satu = 6! = 720.\n5) Volume air tandon V(t) = at + V₀ dengan V(5) = 25 L dan V(12) = 46 L → a = 21/7 = 3 L/menit, V₀ = 10 L, maka V(27) = 3(27) + 10 = 91 L.',
    mathTricks:
      '• Trik Cek Fungsi dari Pasangan Berurutan: cukup lihat angka PERTAMA (x). Jika tidak ada x yang kembar dan semua anggota A muncul → pasti FUNGSI!\n• Trik Jangan Tertukar Pangkat: banyak fungsi dari A → B adalah "Tujuan pangkat Asal" = Bᴬ.\n• Trik Eliminasi Kilat Rumus Linear: langsung hitung selisih hasil dibagi selisih input: a = Δf / Δx tanpa perlu menulis sistem panjang.\n• Trik Hafal Faktorial Populer: 3! = 6 · 4! = 24 · 5! = 120 · 6! = 720.',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Grafik Tarif Taksi B(x) = 3.000x + 7.500',
      subtitle: 'Biaya tetap Rp7.500 ditambah Rp3.000 per kilometer (dalam rupiah)',
      labels: ['1 km', '2 km', '3 km', '4 km'],
      values: [10500, 13500, 16500, 19500],
    }),
    createdAtMs: K8_CREATED_MS + 3,
  },
  {
    id: 'builtin-mat-k8-bab5',
    ownerId: 'builtin',
    bookId: K8_BOOK_ID,
    bookTitle: K8_BOOK_TITLE,
    bookAuthor: K8_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 8 SMP',
    chapterNumber: 5,
    chapterTitle: 'Persamaan Garis Lurus',
    subchapterTitle:
      'Grafik & Titik Potong Sumbu, Kemiringan (Gradien), Hubungan Sejajar/Tegak Lurus, dan Menyusun Persamaan Garis',
    pageRange: 'hal. 207–254',
    summary:
      'Bab ini mempelajari grafik persamaan garis lurus pada bidang Kartesius (bentuk eksplisit y = mx + c dan bentuk implisit ax + by + c = 0), cara mencari titik potong terhadap sumbu-x dan sumbu-y, konsep kemiringan (gradien m) pada konteks nyata seperti ram kursi roda dan tangga, sifat dua garis sejajar dan tegak lurus, serta menentukan persamaan garis dari gradien & satu titik maupun dari dua titik.',
    definitions:
      '1. Persamaan Garis Lurus: persamaan linear dua variabel yang grafiknya berupa garis lurus.\n2. Titik Potong Sumbu: potong sumbu-x terjadi saat y = 0; potong sumbu-y terjadi saat x = 0 (pada y = mx + c selalu di (0, c)).\n3. Gradien (m): bilangan yang menyatakan tingkat kemiringan suatu garis lurus (perubahan vertikal Δy dibagi perubahan horizontal Δx).\n4. Garis Sejajar vs Tegak Lurus: dua garis sejajar memiliki arah kemiringan sama; dua garis tegak lurus membentuk sudut 90°.',
    formulas:
      '• Bentuk eksplisit: y = mx + c (gradien = m, potong sumbu-y = (0, c))\n• Bentuk implisit: ax + by + c = 0  ⇒  m = −a / b  (b ≠ 0)\n• Gradien melalui (x₁, y₁) dan (x₂, y₂): m = (y₂ − y₁) / (x₂ − x₁)\n• Garis mendatar (sejajar sumbu-x): m = 0  |  Garis tegak (sejajar sumbu-y): m tak terdefinisi\n• Dua garis sejajar: m₁ = m₂\n• Dua garis tegak lurus: m₁ × m₂ = −1  ⇔  m₂ = −1 / m₁\n• Persamaan garis bergradien m melalui (x₁, y₁): y − y₁ = m(x − x₁)\n• Melalui dua titik: (y − y₁) / (y₂ − y₁) = (x − x₁) / (x₂ − x₁)',
    examples:
      '1) Garis 3x − y + 6 = 0 → potong sumbu-x (y = 0): x = −2 → (−2, 0); potong sumbu-y (x = 0): y = 6 → (0, 6).\n2) Ram kursi roda tinggi 90 cm (0,9 m) dan panjang mendatar 7 m → m = 0,9/7 = 9/70 ≈ 0,129 (aman karena ≤ 0,15).\n3) Garis melalui (2, −2) dengan m = 3 → y − (−2) = 3(x − 2) → y = 3x − 8.\n4) Garis melalui (−2, 4) yang tegak lurus y = (1/3)x − 6 → m₂ = −3 → y − 4 = −3(x + 2) → y = −3x − 2.\n5) Titik A(5, −4), B(2, −8), C(k, −12) segaris → m_AB = (−8 + 4)/(2 − 5) = 4/3 → (−12 + 8)/(k − 2) = 4/3 → −4/(k − 2) = 4/3 → k = −1.',
    mathTricks:
      '• Trik Gradien Bentuk ax + by + c = 0: "min A per B" (m = −a/b). Pastikan x dan y berada di RUAS YANG SAMA dulu!\n• Trik Gradien Tegak Lurus "Balik & Ganti Tanda": kalau m₁ = 2/3 maka m₂ = −3/2; kalau m₁ = −1/4 maka m₂ = 4.\n• Trik Cari Titik Potong "Tutup Nol": pada 3x − y + 6 = 0, tutup y (= 0) → 3x = −6 → x = −2; tutup x (= 0) → −y = −6 → y = 6.\n• Trik Cek Cepat Persamaan Garis: langsung masukkan koordinat titik (x₁, y₁) ke pilihan jawaban; hanya satu garis yang benar!',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Grafik Garis Lurus y = ½x + 3',
      subtitle: 'Gradien m = ½ · Memotong sumbu-y di (0, 3)',
      labels: ['(0,3)', '(2,4)', '(4,5)', '(6,6)'],
      values: [3, 4, 5, 6],
    }),
    createdAtMs: K8_CREATED_MS + 4,
  },
  {
    id: 'builtin-mat-k8-bab6',
    ownerId: 'builtin',
    bookId: K8_BOOK_ID,
    bookTitle: K8_BOOK_TITLE,
    bookAuthor: K8_BOOK_AUTHOR,
    bookYear: '2022',
    category: 'Matematika',
    gradeLevel: 'Kelas 8 SMP',
    chapterNumber: 6,
    chapterTitle: 'Statistika',
    subchapterTitle:
      'Ukuran Pemusatan Data (Modus, Median, Mean) dan Ukuran Penyebaran Data (Jangkauan, Kuartil, Simpangan Kuartil)',
    pageRange: 'hal. 255–288',
    summary:
      'Bab ini mengkaji analisis data melalui ukuran pemusatan (modus, median, dan rata-rata/mean) baik dari daftar data tunggal maupun tabel frekuensi/diagram, rata-rata gabungan dan perubahan rata-rata ketika ada data masuk atau keluar, serta ukuran penyebaran data yang meliputi jangkauan (range), kuartil bawah (Q₁), kuartil tengah (Q₂ = median), kuartil atas (Q₃), jangkauan interkuartil (hamparan), dan simpangan kuartil.',
    definitions:
      '1. Modus: nilai data yang paling sering muncul (frekuensi tertinggi).\n2. Median (Q₂): nilai tengah dari sekumpulan data yang SUDAH diurutkan dari terkecil hingga terbesar.\n3. Mean (Rata-rata, x̄): jumlah seluruh nilai data dibagi banyaknya data.\n4. Jangkauan (R): selisih antara nilai data terbesar dan nilai data terkecil.\n5. Kuartil (Q₁, Q₂, Q₃): tiga nilai pembagi data terurut menjadi empat bagian sama banyak.\n6. Jangkauan Interkuartil & Simpangan Kuartil: H = Q₃ − Q₁ dan Qd = ½(Q₃ − Q₁).',
    formulas:
      '• Mean data tunggal: x̄ = (x₁ + x₂ + … + xₙ) / n = Σx / n\n• Mean tabel frekuensi: x̄ = Σ(fᵢ · xᵢ) / Σfᵢ\n• Mean gabungan: x̄_gab = (n₁·x̄₁ + n₂·x̄₂) / (n₁ + n₂)\n• Median data ganjil: data ke-(n + 1)/2  |  genap: rata-rata data ke-(n/2) dan ke-(n/2 + 1)\n• Jangkauan: R = x_max − x_min\n• Jangkauan interkuartil (hamparan): H = Q₃ − Q₁\n• Simpangan kuartil: Qd = ½ × (Q₃ − Q₁)',
    examples:
      '1) Rata-rata 9 anak = 56 kg (total 504 kg). Setelah Domi bergabung, rata-rata 10 anak = 56,7 kg (total 567 kg) → berat Domi = 567 − 504 = 63 kg.\n2) Data terurut 66, 68, 72, 76, 78, 80, 82, 86, 90, 94 (n = 10) → Q₂ = (78 + 80)/2 = 79; Q₁ = median paruh bawah = 72; Q₃ = median paruh atas = 86; H = 14; Qd = 7.\n3) Mean gabungan: kelas A (24 siswa, 78), B (20 siswa, 82), C (22 siswa, 75) → (1.872 + 1.640 + 1.650)/66 = 5.162/66 ≈ 78,21.\n4) Penjualan motor Sen–Jum: 8, 10, 15, 15, 14 (total 62). Agar rata-rata 6 hari = 12 (total 72) → Sabtu = 72 − 62 = 10 unit.',
    mathTricks:
      '• Trik "Total = Banyak × Rata-rata": selalu ubah pernyataan rata-rata menjadi TOTAL nilai terlebih dahulu — soal data masuk, keluar, maupun rata-rata gabungan langsung selesai!\n• Trik Urutkan & Coret Ujung: untuk median dan kuartil, urutkan dulu lalu coret pasangan kiri–kanan secara seimbang agar posisi tengah tak pernah meleset.\n• Trik Simpanan (Deviasi): untuk menghitung rata-rata angka dekat (mis. 78, 82, 75), hitung selisihnya terhadap patokan (78) supaya perkalian jauh lebih kecil.\n• Trik Kuartil Data Genap: belah data tepat di tengah menjadi dua kelompok sama banyak; Q₁ = median kelompok kiri, Q₃ = median kelompok kanan.',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Penjualan Sepeda Motor Senin–Jumat',
      subtitle: 'Total 5 hari = 62 unit · Rata-rata = 12,4 unit/hari (Latihan 6.1, hal. 276)',
      labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'],
      values: [8, 10, 15, 15, 14],
      unit: ' unit',
    }),
    createdAtMs: K8_CREATED_MS + 5,
  },
];
