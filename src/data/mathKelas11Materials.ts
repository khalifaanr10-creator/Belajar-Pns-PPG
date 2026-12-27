import type {
  BloomCode,
  BookRecord,
  ErrorCategory,
  MaterialUnit,
} from '../types/user';

export const K11_CREATED_MS = 1736208000000;
export const K11_BOOK_ID = 'builtin-mat-k11';
export const K11_BOOK_TITLE = 'Matematika Tingkat Lanjut untuk SMA/MA Kelas XI (Edisi Revisi)';
export const K11_BOOK_AUTHOR =
  'Yosep Dwi Kristanto, Muhammad Taqiyuddin, Al Azhary Masta, Elyda Yulfiana';

export const KELAS_11_BOOK: BookRecord = {
  id: K11_BOOK_ID,
  ownerId: 'builtin',
  title: K11_BOOK_TITLE,
  category: 'Matematika',
  author: K11_BOOK_AUTHOR,
  publisher: 'Pusat Perbukuan Kemendikbudristek',
  publishYear: '2024',
  roleType: 'utama',
  fileName: 'Matematika_BS_KLS_XI_TL_Rev_4c77de35.pdf',
  unreadablePages: '-',
  summary:
    'Buku teks resmi Kurikulum Merdeka Matematika Tingkat Lanjut SMA/MA Kelas XI Edisi Revisi (ISBN 978-623-388-335-1) mencakup 6 bab: Matriks, Polinomial, Fungsi Trigonometri, Vektor, Transformasi Geometri, serta Fungsi dan Pemodelannya.',
  status: 'approved',
  createdAtMs: K11_CREATED_MS,
  updatedAtMs: K11_CREATED_MS,
};

export interface RawK11Question {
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

export const KELAS_11_MATERIALS: MaterialUnit[] = [
  {
    id: 'builtin-mat-k11-bab1',
    ownerId: 'builtin',
    bookId: K11_BOOK_ID,
    bookTitle: K11_BOOK_TITLE,
    bookAuthor: K11_BOOK_AUTHOR,
    bookYear: '2024',
    category: 'Matematika',
    gradeLevel: 'Kelas 11 SMA',
    chapterNumber: 1,
    chapterTitle: 'Matriks',
    subchapterTitle:
      'Jenis-Jenis & Transpos Matriks, Kesamaan Dua Matriks, Penjumlahan/Pengurangan, Perkalian Skalar & Dua Matriks, serta Determinan & Invers (2×2 dan 3×3)',
    pageRange: 'hal. 1–46',
    summary:
      'Bab ini membahas penyajian data dalam bentuk matriks berordo m × n, klasifikasi jenis matriks dan matriks transpos, kesamaan dua matriks, operasi penjumlahan, pengurangan, perkalian skalar, dan perkalian dua matriks, hingga determinan (metode Sarrus & ekspansi kofaktor), aturan Cramer untuk SPLDV/SPLTV, serta invers matriks berordo 2 × 2 dan 3 × 3.',
    definitions:
      '1. Matriks: susunan bilangan berbentuk persegi panjang terdiri atas baris dan kolom; matriks berordo m × n memiliki m baris dan n kolom dengan elemen aᵢⱼ.\n2. Jenis Matriks: matriks baris (1 × n), matriks kolom (m × 1), matriks persegi (m = n), matriks datar (m < n), matriks tegak (m > n), segitiga atas/bawah, diagonal, identitas (I), nol (O), dan simetris (aᵢⱼ = aⱼᵢ).\n3. Matriks Transpos (Aᵗ atau Aᵀ): matriks baru hasil pertukaran baris menjadi kolom dan kolom menjadi baris.\n4. Kesamaan Dua Matriks: A = B jika dan hanya jika ordonya sama dan setiap elemen seletak sama (aᵢⱼ = bᵢⱼ).\n5. Matriks Singular vs Nonsingular: matriks persegi A disebut singular jika |A| = 0 (tidak punya invers) dan nonsingular jika |A| ≠ 0.\n6. Invers Matriks: matriks A⁻¹ yang memenuhi A · A⁻¹ = A⁻¹ · A = I.',
    formulas:
      '• Penjumlahan/Pengurangan (ordo sama): cᵢⱼ = aᵢⱼ ± bᵢⱼ (A − B = A + (−B)).\n• Perkalian Skalar: setiap elemen matriks A dikali bilangan real k.\n• Perkalian Dua Matriks: Aₘₓₙ · Bₙₓₚ = Cₘₓₚ dengan cᵢⱼ = ∑ aᵢₖbₖⱼ (umumnya AB ≠ BA).\n• Determinan 2 × 2: |A| = ad − bc untuk A = [a b; c d].\n• Determinan 3 × 3 (Sarrus / Kofaktor): kᵢⱼ = (−1)^(i+j) · Mᵢⱼ, |A| = ∑ aᵢⱼkᵢⱼ.\n• Sifat Determinan: |AB| = |A| · |B|, |Aᵗ| = |A|, |A⁻¹| = 1/|A|, |kA| = kⁿ|A|.\n• Invers 2 × 2: A⁻¹ = (1/(ad − bc)) [d −b; −c a].\n• Invers 3 × 3: A⁻¹ = (1/|A|) Adjoin(A), dengan Adjoin(A) = K(A)ᵗ.\n• Penyelesaian SPL: X = A⁻¹B atau Aturan Cramer (x = Dₓ/D, y = Dᵧ/D, z = D_z/D).',
    examples:
      '1) Contoh 1.1 (hal. 8): C = [2; 3] (matriks kolom 2×1) → transpos Cᵗ = [2 3] (matriks baris 1×2).\n2) Contoh 1.2 (hal. 11): [−x 2; −3y z²] = [−1 2; 6 9] → x = 1, y = −2, dan z = ±3.\n3) Contoh 1.3 & 1.4 (hal. 15–16): [−2 9; 3 −1] + [−1 −3; −1 1] = [−3 6; 2 0]; [5 2; 1 3] − [−1 −2; 1 −1] = [6 4; 0 4].\n4) Contoh 1.6 (hal. 22): P = [−1 1/4 −1/2; −6 1 −4] → 2P = [−2 1/2 −1; −12 2 −8].\n5) Contoh 1.8 (hal. 29): det[−1 3; −7 −5] = 5 − (−21) = 26; SPLDV 2x − y = 7 dan x − 4y = 14 → x = −14/−7 = 2, y = 21/−7 = −3.\n6) Contoh 1.9 (hal. 32): P = [1 3 2; 2 6 2; 5 9 4] → |P| = 24 + 30 + 36 − 60 − 18 − 24 = −12.\n7) Contoh 1.10 (hal. 35): A = [3 −7; −1 2] → |A| = −1, A⁻¹ = [−2 −7; −1 −3].\n8) Uji Kompetensi #13 (hal. 42): A = [2 5; −1 −2] memenuhi A² = −I → A²⁰¹⁷ + A²⁰²⁰ + A²⁰²³ = A + I + (−A) = I.',
    mathTricks:
      '• Trik Ordo Perkalian: tulis berdampingan (m × n)(n × p). Angka tengah harus sama untuk bisa dikalikan, dan angka luar (m × p) adalah ordo hasilnya!\n• Trik Determinan Beruntun: manfaatkan |AB| = |A||B|, |Aᵗ| = |A|, dan |A⁻¹| = 1/|A| tanpa perlu mengalikan atau menginvers matriks terlebih dahulu.\n• Trik Invers 2 × 2: "Diagonal utama tukar tempat, diagonal samping ganti tanda, lalu bagi determinan."\n• Trik Pangkat Besar: hitung A² dan A⁴ terlebih dahulu; jika A² = ±I atau A² = kA, pangkat ribuan bisa disederhanakan dengan modulo.',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Sumber Berita Utama Masyarakat Indonesia 2023 (Gambar 1.2)',
      subtitle: 'Baris ketiga matriks data A pada hal. 3–4 (dalam persen responden)',
      labels: ['Media Online', 'Media Sosial', 'Televisi', 'Media Cetak'],
      values: [84, 65, 54, 15],
      unit: '%',
    }),
    createdAtMs: K11_CREATED_MS,
  },
  {
    id: 'builtin-mat-k11-bab2',
    ownerId: 'builtin',
    bookId: K11_BOOK_ID,
    bookTitle: K11_BOOK_TITLE,
    bookAuthor: K11_BOOK_AUTHOR,
    bookYear: '2024',
    category: 'Matematika',
    gradeLevel: 'Kelas 11 SMA',
    chapterNumber: 2,
    chapterTitle: 'Polinomial',
    subchapterTitle:
      'Pengertian & Perilaku Ujung Fungsi Polinomial, Operasi Aljabar, Pembagian Bersusun & Metode Horner, Teorema Sisa, Teorema Faktor, Pembuat Nol Rasional, serta Identitas Polinomial',
    pageRange: 'hal. 47–98',
    summary:
      'Bab ini mengkaji polinomial dan fungsi polinomial beserta derajat, koefisien utama, dan perilaku ujung grafiknya; operasi penjumlahan, pengurangan, dan perkalian; pembagian dengan cara bersusun dan metode Horner; Teorema Sisa, Teorema Faktor, dan Teorema Pembuat Nol Rasional; serta pembuktian dan pemfaktoran menggunakan identitas polinomial.',
    definitions:
      '1. Monomial & Polinomial: monomial adalah bilangan, variabel berpangkat bilangan cacah, atau hasil kalinya; polinomial adalah monomial atau jumlah dua/lebih monomial.\n2. Derajat Polinomial: derajat tertinggi dari suku-suku polinomial (derajat monomial beberapa variabel = jumlah eksponen semua variabelnya).\n3. Fungsi Polinomial: P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀ dengan aₙ ≠ 0 dan n bilangan cacah.\n4. Perilaku Ujung: arah grafik saat x → ±∞ ditentukan oleh derajat n dan tanda koefisien utama aₙ.\n5. Algoritma Pembagian: P(x) = Q(x) · H(x) + S(x), dengan derajat S(x) < derajat Q(x) atau S(x) = 0.\n6. Identitas Polinomial: persamaan polinomial yang bernilai benar untuk semua nilai variabelnya.',
    formulas:
      '• Perilaku Ujung (suku utama aₙxⁿ):\n  – n genap, aₙ > 0: (↖, ↗)  |  n genap, aₙ < 0: (↙, ↘)\n  – n ganjil, aₙ > 0: (↙, ↗)  |  n ganjil, aₙ < 0: (↖, ↘)\n• Teorema Sisa: sisa pembagian P(x) oleh (x − c) adalah S = P(c). Untuk (ax − b), sisa = P(b/a).\n• Teorema Faktor: P(c) = 0 ⇔ (x − c) merupakan faktor dari P(x).\n• Pembuat Nol Rasional: jika p/q akar rasional P(x) berkoefisien bulat, p faktor a₀ dan q faktor aₙ.\n• Tujuh Identitas Polinomial (Sifat 2.6):\n  – a² − b² = (a + b)(a − b)\n  – (a ± b)² = a² ± 2ab + b²\n  – a³ ± b³ = (a ± b)(a² ∓ ab + b²)\n  – (a ± b)³ = a³ ± 3a²b + 3ab² ± b³',
    examples:
      '1) Contoh 2.1 (hal. 51): 4x³y − 3x² adalah polinomial; x + 2√x dan 2x³ − 5x⁻² + 1 bukan polinomial.\n2) Contoh 2.2 (hal. 53): 8x³ − 36x² + 54x − 27 berderajat 3.\n3) Contoh 2.4 (hal. 58): x⁴ + 2x³ − 2x − 3 berperilaku ujung (↖, ↗), −x³ + 2x² − x + 1 berperilaku (↖, ↘).\n4) Contoh 2.6 (hal. 67): (x² − 2x + 7)(2x − 5) = 2x³ − 9x² + 24x − 35.\n5) Contoh 2.8 (hal. 74): (2x³ + 5x² + 6) : (x + 3) dengan Horner → H(x) = 2x² − x + 3, sisa −3.\n6) Contoh 2.9 (hal. 77): P(x) = 2x⁵ + 5x⁴ − 10x³ + 9x² − 10 dibagi (x + 4) sisa P(−4) = 6.\n7) Contoh 2.10 (hal. 82): x³ + 2x² − 13x + 10 = (x − 1)(x − 2)(x + 5).\n8) Latihan C #8 (hal. 80): dibagi (x − 2) sisa −3 dan dibagi (x + 3) sisa −13 → dibagi (x² + x − 6) sisa 2x − 7.',
    mathTricks:
      '• Trik Faktor Instan (x − 1) dan (x + 1): jika jumlah seluruh koefisien + konstanta = 0, maka (x − 1) pasti faktor. Jika jumlah koefisien pangkat genap = jumlah koefisien pangkat ganjil, maka (x + 1) pasti faktor!\n• Trik Sisa Pembagi Kuadrat: jika pembagi berbentuk (x − a)(x − b), misalkan sisa S(x) = px + q, lalu substitusi P(a) = pa + q dan P(b) = pb + q.\n• Trik Horner Koefisien Hilang: jangan lupa menyisipkan angka 0 untuk suku yang tidak tertulis (mis. 2x³ + 5x² + 6 → koefisien 2, 5, 0, 6).\n• Trik Uji Identitas: untuk membuktikan suatu persamaan BUKAN identitas, cukup pilih satu angka sederhana seperti x = 0 atau x = 1 sebagai contoh penyangkal.',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Contoh Nilai Fungsi Polinomial P(x) = x³ + 2 (x = 0 s.d. 3)',
      subtitle: 'Pertumbuhan cepat fungsi kubik berkoefisien utama positif',
      labels: ['x=0', 'x=1', 'x=2', 'x=3'],
      values: [2, 3, 10, 29],
      unit: '',
    }),
    createdAtMs: K11_CREATED_MS + 1,
  },
  {
    id: 'builtin-mat-k11-bab3',
    ownerId: 'builtin',
    bookId: K11_BOOK_ID,
    bookTitle: K11_BOOK_TITLE,
    bookAuthor: K11_BOOK_AUTHOR,
    bookYear: '2024',
    category: 'Matematika',
    gradeLevel: 'Kelas 11 SMA',
    chapterNumber: 3,
    chapterTitle: 'Fungsi Trigonometri',
    subchapterTitle:
      'Radian & Lingkaran Satuan, Bilangan Acuan, Grafik Sinus/Kosinus/Tangen & Transformasinya, Identitas Trigonometri, Aturan Sinus, serta Aturan Kosinus',
    pageRange: 'hal. 99–158',
    summary:
      'Bab ini memperluas trigonometri ke seluruh bilangan real menggunakan sudut radian dan lingkaran satuan, bilangan acuan di keempat kuadran, sifat fungsi genap/ganjil, grafik fungsi y = a sin k(x − b) + c, cos, dan tan beserta amplitudo, periode, dan pemodelan pasang surut/kincir ria, identitas Pythagoras serta jumlah/selisih sudut, hingga Aturan Sinus dan Aturan Kosinus.',
    definitions:
      '1. Radian: 1 rad adalah sudut pusat yang menghadap busur sepanjang jari-jari lingkaran (s = rθ); 180° = π rad.\n2. Lingkaran Satuan: lingkaran berpusat di O(0, 0) berjari-jari 1. Titik P(x, y) pada sudut t memenuhi cos t = x, sin t = y, tan t = y/x.\n3. Bilangan Acuan (t̄): panjang busur terpendek antara titik sudut t pada lingkaran satuan dan sumbu-x.\n4. Fungsi Genap & Ganjil: cos dan sec genap (f(−t) = f(t)); sin, csc, tan, cot ganjil (f(−t) = −f(t)).\n5. Amplitudo & Periode: pada y = a sin k(x − b) + c atau cos, amplitudo A = |a| = ½|M − m| dan periode T = 2π/k. Pada y = tan x, periode = π dan asimtot vertikal x = π/2 + nπ.\n6. Identitas Trigonometri: persamaan trigonometri yang berlaku untuk semua sudut dalam daerah asalnya.',
    formulas:
      '• Konversi Sudut: derajat → radian (× π/180°); radian → derajat (× 180°/π).\n• Luas Segitiga (2 sisi dan sudut apit): L = ½ ab sin θ.\n• Identitas Dasar (Sifat 3.4):\n  – sin²t + cos²t = 1  |  tan²t + 1 = sec²t  |  1 + cot²t = csc²t\n  – tan t = sin t / cos t  |  sec t = 1/cos t  |  csc t = 1/sin t\n• Jumlah & Selisih Sudut:\n  – cos(A ± B) = cos A cos B ∓ sin A sin B\n  – sin(A ± B) = sin A cos B ± cos A sin B\n  – tan(A ± B) = (tan A ± tan B) / (1 ∓ tan A tan B)\n• Aturan Sinus: a / sin A = b / sin B = c / sin C = 2R.\n• Aturan Kosinus: a² = b² + c² − 2bc cos A  ⇔  cos A = (b² + c² − a²) / (2bc).',
    examples:
      '1) Contoh 3.2 (hal. 106): 30° = π/6 rad; 5π/3 rad = 300°.\n2) Contoh 3.5–3.6 (hal. 113–114): bilangan acuan 4π/3 adalah π/3; cos(3π/4) = −√2/2; sin(19π/6) = −1/2.\n3) Contoh 3.7 (hal. 115): t = 5π/3 (kuadran IV) → sec t = 2, csc t = −(2/3)√3, cot t = −(1/3)√3.\n4) Contoh 3.12 (hal. 132): pasang surut Teluk Kupang y = 0,4 sin((π/6)x); pada pukul 16.00, y = 0,4 sin(8π/3) = (1/5)√3 ≈ 0,35 m.\n5) Contoh 3.15 (hal. 143): △PQR dengan PQ = 10 cm, ∠P = 60°, ∠Q = 75° → ∠R = 45°, QR = 10·sin60°/sin45° = 5√6 cm.\n6) Contoh 3.17 (hal. 149): sisi 10, 5, 7 → cos P = (10² + 5² − 7²)/(2·10·5) = 76/100 = 19/25.\n7) UK #17 (hal. 154): kincir ria h(t) = 24 + 22 sin((π/7)t) → diameter = 2 × 22 = 44 m, periode = 2π/(π/7) = 14 menit.',
    mathTricks:
      '• Trik Tanda Kuadran "Semua–Sin–Tan–Cos": Kuadran I semua positif, II sin/csc positif, III tan/cot positif, IV cos/sec positif.\n• Trik Kapan Pakai Sinus vs Kosinus: pakai Aturan Sinus bila diketahui pasangan (sisi, sudut di depannya); pakai Aturan Kosinus bila diketahui S–Sd–S (dua sisi & sudut apit) atau S–S–S (ketiga sisi).\n• Trik Cepat Periode: cukup bagi 2π dengan koefisien x (k). Jika ada bentuk (π/p)x, maka periodenya langsung T = 2p!\n• Trik Jenis Segitiga dari Sisi Terpanjang c: jika a² + b² < c² maka tumpul, a² + b² = c² siku-siku, a² + b² > c² lancip.',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Profil Gelombang Trigonometri y = 1 + sin(x) (0 s.d. 2π)',
      subtitle: 'Satu periode penuh (2π) dengan amplitudo 1 dan nilai tengah y = 1',
      labels: ['0', 'π/2', 'π', '3π/2', '2π'],
      values: [1, 2, 1, 0, 1],
      unit: '',
    }),
    createdAtMs: K11_CREATED_MS + 2,
  },
  {
    id: 'builtin-mat-k11-bab4',
    ownerId: 'builtin',
    bookId: K11_BOOK_ID,
    bookTitle: K11_BOOK_TITLE,
    bookAuthor: K11_BOOK_AUTHOR,
    bookYear: '2024',
    category: 'Matematika',
    gradeLevel: 'Kelas 11 SMA',
    chapterNumber: 4,
    chapterTitle: 'Vektor',
    subchapterTitle:
      'Notasi & Bentuk Komponen Vektor, Panjang & Vektor Satuan Baku (i, j), Operasi Vektor, Hasil Kali Titik (Dot Product), Sudut & Ortogonalitas, Proyeksi Skalar/Vektor, Usaha, serta Pembuktian Geometris',
    pageRange: 'hal. 159–200',
    summary:
      'Bab ini mempelajari besaran vektor pada bidang 2D dalam bentuk komponen ⟨v₁, v₂⟩ dan kombinasi vektor satuan baku v₁i + v₂j, penjumlahan/pengurangan dan perkalian skalar, panjang dan normalisasi vektor satuan, hasil kali titik (dot product) beserta sudut antarvektor dan syarat ortogonalitas, proyeksi skalar dan proyeksi vektor untuk menghitung usaha fisika, serta pembuktian teorema geometri dengan vektor.',
    definitions:
      '1. Vektor: besaran yang memiliki nilai (panjang) dan arah; dua vektor ekuivalen jika komponennya sama.\n2. Bentuk Komponen: vektor dari pangkal (x₁, y₁) ke ujung (x₂, y₂) ditulis v = ⟨x₂ − x₁, y₂ − y₁⟩.\n3. Vektor Satuan: vektor dengan panjang 1 satuan yang searah dengan v (dilambangkan v̂). Basis baku: i = ⟨1, 0⟩ dan j = ⟨0, 1⟩.\n4. Hasil Kali Titik (Dot Product): operasi dua vektor yang menghasilkan skalar u · v = u₁v₁ + u₂v₂.\n5. Vektor Ortogonal: dua vektor tak nol yang saling tegak lurus (θ = 90°), berlaku u · v = 0.\n6. Proyeksi Skalar & Vektor: komp_u v adalah panjang berarah proyeksi v pada u; proy_u v adalah vektor hasil proyeksinya.',
    formulas:
      '• Panjang Vektor: ‖v‖ = √(v₁² + v₂²)  |  ‖cv‖ = |c| · ‖v‖.\n• Operasi: u ± v = ⟨u₁ ± v₁, u₂ ± v₂⟩  |  cv = ⟨cv₁, cv₂⟩.\n• Vektor Satuan: v̂ = v / ‖v‖.\n• Hasil Kali Titik: u · v = u₁v₁ + u₂v₂ = ‖u‖ · ‖v‖ · cos θ  |  v · v = ‖v‖².\n• Sudut Antarvektor: cos θ = (u · v) / (‖u‖ · ‖v‖), 0 ≤ θ ≤ π.\n• Proyeksi v ke u:\n  – Proyeksi skalar: komp_u v = (u · v) / ‖u‖\n  – Proyeksi vektor: proy_u v = ((u · v) / ‖u‖²) · u\n• Usaha: W = F · D = ‖F‖ · ‖D‖ · cos θ.\n• Pembagian Ruas Garis (PQ : QR = m : n): q = (mr + np) / (m + n).',
    examples:
      '1) Contoh 4.1 (hal. 163): P(3, 1) → Q(7, 4) menghasilkan v = ⟨4, 3⟩ dengan ‖v‖ = √(4² + 3²) = 5.\n2) Contoh 4.3 (hal. 169): u = ⟨32, −12⟩, v = ⟨−7, 18⟩ → u + 2v = ⟨18, 24⟩, ‖u + 2v‖ = 30.\n3) Contoh 4.6 (hal. 175): v = ⟨3, 4⟩ → ‖v‖ = 5, vektor satuan v̂ = ⟨3/5, 4/5⟩.\n4) Contoh 4.8 (hal. 179): ⟨2, 5⟩ · ⟨−3, 3⟩ = −6 + 15 = 9; (2i − j) · (3i + 6j) = 6 − 6 = 0 (ortogonal).\n5) Contoh 4.12 (hal. 185): ⟨−2, 2⟩ ⊥ ⟨2, p⟩ → −4 + 2p = 0 ⇒ p = 2.\n6) Contoh 4.13 (hal. 189): a = −2i + 6j, b = 2i − j → komp_b a = −10/√5 = −2√5, proy_b a = −4i + 2j.\n7) UK #10 (hal. 198): gerobak ditarik F = 80 N bersudut 60° sejauh 30 m → W = 80 × 30 × cos 60° = 1.200 J.',
    mathTricks:
      '• Trik Cepat Tegak Lurus (2D): untuk mendapat vektor yang tegak lurus ⟨a, b⟩, cukup tukar posisi lalu ganti satu tanda: ⟨−b, a⟩ atau ⟨b, −a⟩!\n• Trik Tanda Dot Product: langsung tentukan jenis sudut tanpa arccos: u · v > 0 (lancip), u · v = 0 (siku-siku), u · v < 0 (tumpul).\n• Trik Proyeksi "Pada": perhatikan kata "ke u" atau "pada u" → vektor u yang menjadi penyebut (dibagi ‖u‖ untuk skalar, dibagi ‖u‖² lalu dikali u untuk vektor).\n• Trik Tripel Pythagoras: hafalkan (3,4,5), (5,12,13), (8,15,17), (7,24,25) beserta kelipatannya (18,24,30) untuk menghitung panjang vektor seketika.',
    diagramJson: JSON.stringify({
      kind: 'segitiga',
      title: 'Ilustrasi Komponen Vektor v = ⟨3, 4⟩',
      subtitle: 'Komponen horizontal 3 satuan, vertikal 4 satuan, panjang ‖v‖ = 5 satuan',
      dimensions: { alas: '3 satuan', tinggi: '4 satuan' },
    }),
    createdAtMs: K11_CREATED_MS + 3,
  },
  {
    id: 'builtin-mat-k11-bab5',
    ownerId: 'builtin',
    bookId: K11_BOOK_ID,
    bookTitle: K11_BOOK_TITLE,
    bookAuthor: K11_BOOK_AUTHOR,
    bookYear: '2024',
    category: 'Matematika',
    gradeLevel: 'Kelas 11 SMA',
    chapterNumber: 5,
    chapterTitle: 'Transformasi Geometri',
    subchapterTitle:
      'Refleksi terhadap Garis y = mx + c & ax + by + c = 0, Translasi, Rotasi Pusat O(0,0) & P(a,b), Dilatasi Pusat C(a,b), Matriks Transformasi 2×2, serta Komposisi Transformasi',
    pageRange: 'hal. 201–242',
    summary:
      'Bab ini memperdalam empat transformasi geometri (pencerminan/refleksi terhadap garis umum y = mx + c dan ax + by + c = 0, translasi, rotasi terhadap O dan sembarang pusat P(a, b), serta dilatasi terhadap C(a, b)), merepresentasikannya dengan matriks 2 × 2, serta menyelesaikan komposisi transformasi berurutan melalui perkalian matriks T₂ ∘ T₁ = M₂ · M₁.',
    definitions:
      '1. Refleksi (Pencerminan): memetakan P(x, y) ke Q(x′, y′) sehingga garis refleksi l menjadi garis sumbu tegak lurus dan membagi dua segmen PQ sama panjang.\n2. Translasi (Pergeseran): menggeser setiap titik oleh vektor (a, b) menjadi (x + a, y + b) tanpa mengubah bentuk/ukuran.\n3. Rotasi (Perputaran): memutar titik sejauh sudut berarah θ terhadap pusat C (positif = berlawanan jarum jam).\n4. Dilatasi: mengubah jarak titik terhadap pusat C dengan faktor skala k ≠ 0 (CA′ = k · CA); mengubah ukuran dengan rasio panjang 1 : |k| dan luas 1 : k².\n5. Komposisi Transformasi: penerapan T₁ dilanjutkan T₂ ditulis T₂ ∘ T₁ (urutan perkalian matriks dari kanan ke kiri).',
    formulas:
      '• Refleksi garis y = mx + c: R = (2d − a, 2md + 2c − b) dengan d = (a + m(b − c))/(m² + 1).\n• Refleksi garis ax + by + c = 0: x′ = x₀ − 2a(ax₀ + by₀ + c)/(a² + b²), y′ = y₀ − 2b(ax₀ + by₀ + c)/(a² + b²).\n• Rotasi pusat O(0,0) sebesar θ: M = [cos θ −sin θ; sin θ cos θ].\n• Rotasi pusat (a, b): [x′; y′] = [cos θ −sin θ; sin θ cos θ][x − a; y − b] + [a; b].\n• Dilatasi pusat (a, b) faktor k: [x′; y′] = [k 0; 0 k][x − a; y − b] + [a; b].\n• Matriks Refleksi Baku: sumbu-x [1 0; 0 −1], sumbu-y [−1 0; 0 1], y = x [0 1; 1 0], y = −x [0 −1; −1 0].\n• Komposisi T₁ lalu T₂: M_(T₂∘T₁) = M₂ · M₁.',
    examples:
      '1) Contoh 5.1 & 5.3 (hal. 205–210): titik (3, 2) dicerminkan terhadap garis y = 2x + 1 (2x − y + 1 = 0) → (−1, 4).\n2) Contoh 5.4 (hal. 212): lingkaran x² + y² = 9 ditranslasi (6, 4) → (x − 6)² + (y − 4)² = 9.\n3) Contoh 5.5 (hal. 215): P(4, 2) rotasi (O, 30°) → (2√3 − 1, 2 + √3).\n4) Contoh 5.7 (hal. 221): A(1, 2) dilatasi pusat C(−1, −2) faktor k = 3 → (5, 10).\n5) Contoh 5.15 (hal. 232): (2, 4) dilatasi pusat (1, 1), k = 2 → (3, 7).\n6) Contoh 5.16 (hal. 235): (2, 5) refleksi sumbu-x lalu sumbu-y → M = [−1 0; 0 −1] → (−2, −5).\n7) UK #13 (hal. 239): x² + y² − 2y − 3 = 0 (r = 2, L = 4π) didilatasi D_{O,3} → luas bayangan = 3² × 4π = 36π.',
    mathTricks:
      '• Trik Urutan Komposisi: baca kalimat "T₁ dilanjutkan T₂" → kalikan matriks terbalik: M₂ di kiri, M₁ di kanan (M₂M₁[x; y])!\n• Trik Luas Bangun Transformasi: cukup kalikan luas awal dengan |det(M)|! Untuk dilatasi faktor k, luas bayangan langsung k² × L_awal.\n• Trik Persamaan Kurva Hasil Translasi: saat menggeser titik sejauh (+a, +b), ganti x dengan (x − a) dan y dengan (y − b) pada persamaan kurva.\n• Trik Uji Cepat Refleksi Garis: titik asal dan bayangan selalu memiliki gradien tegak lurus dengan garis cermin, dan titik tengahnya pasti berada tepat pada garis cermin.',
    diagramJson: JSON.stringify({
      kind: 'persegi',
      title: 'Perbandingan Luas Dilatasi Faktor k = 2 (Contoh 5.8)',
      subtitle: 'Sisi/jari-jari membesar 2 kali (1 : 2), sedangkan luas membesar k² = 4 kali (1 : 4)',
      dimensions: { sisi: 'k × s' },
    }),
    createdAtMs: K11_CREATED_MS + 4,
  },
  {
    id: 'builtin-mat-k11-bab6',
    ownerId: 'builtin',
    bookId: K11_BOOK_ID,
    bookTitle: K11_BOOK_TITLE,
    bookAuthor: K11_BOOK_AUTHOR,
    bookYear: '2024',
    category: 'Matematika',
    gradeLevel: 'Kelas 11 SMA',
    chapterNumber: 6,
    chapterTitle: 'Fungsi dan Pemodelannya',
    subchapterTitle:
      'Fungsi Logaritma & Pemodelannya, Fungsi Rasional (Domain, Range, Asimtot Vertikal/Horizontal/Miring), Fungsi Akar, serta Fungsi Non-Aljabar (Eksponensial, Nilai Mutlak, Tangga, Sesepenggal)',
    pageRange: 'hal. 243–290',
    summary:
      'Bab penutup ini memadukan beragam keluarga fungsi untuk memodelkan fenomena dunia nyata: fungsi logaritma sebagai invers eksponen (skala Richter, pH, pengisian baterai, peluruhan), fungsi aljabar (rasional beserta asimtot vertikal/horizontal/miring, serta fungsi akar), dan fungsi non-aljabar (eksponensial, nilai mutlak, fungsi tangga, dan fungsi sesepenggal).',
    definitions:
      '1. Fungsi Logaritma: f(x) = ᵇlog x dengan b > 0, b ≠ 1, domain x > 0, range ℝ; merupakan invers dari fungsi eksponensial (y = ᵇlog x ⇔ x = bʸ). Notasi log x = ¹⁰log x dan ln x = ᵉlog x.\n2. Fungsi Rasional: f(x) = P(x)/Q(x) dengan Q(x) ≠ 0.\n3. Asimtot: garis yang terus didekati kurva tanpa menyentuhnya (vertikal x = a, horizontal y = b, miring y = mx + b).\n4. Fungsi Akar: f(x) = ⁿ√g(x); bila n genap maka domain mensyaratkan g(x) ≥ 0, bila n ganjil berlaku untuk semua domain g(x).\n5. Fungsi Nilai Mutlak: f(x) = a|x − h| + k dengan titik puncak (h, k).\n6. Fungsi Tangga & Sesepenggal: fungsi tangga bernilai konstan pada tiap interval (mis. fungsi atap ⌈x⌉, lantai ⌊x⌋); fungsi sesepenggal didefinisikan dengan beberapa rumus pada interval domain berbeda.',
    formulas:
      '• Identitas Logaritma: ᵇlog(MN) = ᵇlog M + ᵇlog N  |  ᵇlog(M/N) = ᵇlog M − ᵇlog N  |  ᵇlog(Mᵖ) = p·ᵇlog M  |  ᵇlog M = (ᵃlog M)/(ᵃlog b).\n• Aplikasi Logaritma:\n  – Skala Richter: R = log(I/I₀)  |  pH = −log[H⁺]\n  – Waktu isi baterai: t = −(1/k) ln(1 − C/C₀)\n• Aturan Asimtot Horizontal f(x) = P(x)/Q(x):\n  – deg P < deg Q → y = 0 (sumbu-x)\n  – deg P = deg Q → y = rasio koefisien utama (aₙ/bₘ)\n  – deg P = deg Q + 1 → tidak ada AH, punya asimtot miring hasil bagi P(x) : Q(x).\n• Fungsi Eksponensial: f(x) = a · bˣ (a ≠ 0, b > 0, b ≠ 1).',
    examples:
      '1) Contoh 6.1 (hal. 247): f(x) = ³log x → f(3) = 1 dan f(81) = 4.\n2) Contoh 6.3 (hal. 252): log 80 + log y = 4 → 80y = 10⁴ ⇒ y = 125; jika ³log 5 ≈ 1,46 maka ³log 75 = 1 + 2(1,46) = 3,92.\n3) Contoh 6.6 (hal. 256): gempa dengan intensitas I = 10⁷I₀ memiliki kekuatan R = log 10⁷ = 7 skala Richter.\n4) Contoh 6.10 (hal. 264): g(x) = (2x + 1)/(x − 3) memiliki AV x = 3 dan AH y = 2; h(x) = (x² + 5x + 6)/(x − 1) memiliki AV x = 1 dan AM y = x + 6.\n5) Contoh 6.12 (hal. 270): f(x) = √(x − 2) memiliki D_f = {x | x ≥ 2} dan R_f = {y | y ≥ 0}.\n6) Contoh 6.14 (hal. 274): f(t) = 100 · 2ᵗ → f(10) = 102.400 bakteri.\n7) Contoh 6.17 (hal. 280): tarif telepon f(x) = 250⌈x⌉ → f(1,3) = Rp500 dan 3 jam (180 menit) = Rp45.000.',
    mathTricks:
      '• Trik Skala Richter: setiap kenaikan 1 skala Richter berarti intensitas gempa menjadi 10× lipat; selisih ΔR = 2 berarti perbandingan intensitas 10² = 100×!\n• Trik Cepat Asimtot Rasional: faktorkan pembilang & penyebut terlebih dahulu. Faktor yang tercoret menghasilkan "lubang" (bukan asimtot), sedangkan sisa pembuat nol penyebut adalah asimtot vertikal.\n• Trik Monoton Logaritma: basis b > 1 berarti grafik naik (pertidaksamaan tetap); 0 < b < 1 berarti grafik turun (tanda pertidaksamaan dibalik!).\n• Trik Puncak Nilai Mutlak: bentuk y = a|x − h| + k langsung punya puncak di (h, k) tanpa perlu menggambar tabel.',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Grafik Fungsi Nilai Mutlak Jarak: f(x) = |x − 30| (Contoh 6.15)',
      subtitle: 'Jarak Robi ke rumah nenek terhadap jarak tempuh dari rumah (titik puncak di x = 30)',
      labels: ['0 km', '15 km', '30 km', '45 km', '60 km'],
      values: [30, 15, 0, 15, 30],
      unit: ' km',
    }),
    createdAtMs: K11_CREATED_MS + 5,
  },
];
