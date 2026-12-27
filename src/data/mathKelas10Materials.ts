import type {
  BloomCode,
  BookRecord,
  ErrorCategory,
  MaterialUnit,
} from '../types/user';

export const K10_CREATED_MS = 1736121600000;
export const K10_BOOK_ID = 'builtin-mat-k10';
export const K10_BOOK_TITLE = 'Matematika untuk SMA/MA/SMK/MAK Kelas X (Edisi Revisi)';
export const K10_BOOK_AUTHOR =
  'Dicky Susanto, Theja Kurniawan, Savitri K. Sihombing, Eunice Salim, Marianna Magdalena Radjawane, Ummy Salmah, Ambarsari Kusuma Wardani';

export const KELAS_10_BOOK: BookRecord = {
  id: K10_BOOK_ID,
  ownerId: 'builtin',
  title: K10_BOOK_TITLE,
  category: 'Matematika',
  author: K10_BOOK_AUTHOR,
  publisher: 'Pusat Perbukuan Kemendikbudristek',
  publishYear: '2023',
  roleType: 'utama',
  fileName: 'Matematika_BS_KLS_X_Rev_0e79554a.pdf',
  unreadablePages: '-',
  summary:
    'Buku teks resmi Kurikulum Merdeka Matematika SMA/MA/SMK/MAK Kelas X Edisi Revisi (ISBN 978-623-118-558-7) mencakup 7 bab: Eksponen (+ Pengayaan Logaritma), Barisan dan Deret, Perbandingan Trigonometri, Sistem Persamaan dan Pertidaksamaan Linear, Persamaan dan Fungsi Kuadrat, Representasi dan Interpretasi Data, serta Peluang.',
  status: 'approved',
  createdAtMs: K10_CREATED_MS,
  updatedAtMs: K10_CREATED_MS,
};

export interface RawK10Question {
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

export const KELAS_10_MATERIALS: MaterialUnit[] = [
  {
    id: 'builtin-mat-k10-bab1',
    ownerId: 'builtin',
    bookId: K10_BOOK_ID,
    bookTitle: K10_BOOK_TITLE,
    bookAuthor: K10_BOOK_AUTHOR,
    bookYear: '2023',
    category: 'Matematika',
    gradeLevel: 'Kelas 10 SMA',
    chapterNumber: 1,
    chapterTitle: 'Eksponen',
    subchapterTitle:
      'Definisi & Sifat Eksponen, Fungsi Eksponensial (Pertumbuhan & Peluruhan), Bentuk Akar, serta Pengayaan Logaritma',
    pageRange: 'hal. 1–34',
    summary:
      'Bab ini membahas definisi eksponen sebagai perkalian berulang, sifat-sifat operasi pangkat (bulat positif, nol, negatif, dan rasional), fungsi eksponensial f(x) = n·aˣ untuk memodelkan pertumbuhan (a > 1) dan peluruhan (0 < a < 1), penyederhanaan serta merasionalkan bentuk akar, ditambah pengayaan logaritma sebagai invers dari eksponen.',
    definitions:
      '1. Eksponen: jika a bilangan real dan n bilangan bulat positif, maka aⁿ adalah perkalian berulang a sebanyak n faktor.\n2. Fungsi Eksponensial: fungsi berbentuk f(x) = n·aˣ dengan n ≠ 0, a > 0, dan a ≠ 1.\n3. Pertumbuhan Eksponensial: terjadi jika basis a > 1 (mis. pembelahan bakteri, bunga majemuk).\n4. Peluruhan Eksponensial: terjadi jika 0 < a < 1 (mis. peluruhan zat radioaktif, eliminasi obat).\n5. Bentuk Akar & Pangkat Rasional: untuk a ≥ 0 dan bilangan bulat positif m, n berlaku a^(m/n) = (ⁿ√a)ᵐ = ⁿ√(aᵐ).\n6. Logaritma (Pengayaan): ᵃlog b = c ⇔ b = aᶜ, dengan basis a > 0, a ≠ 1, dan numerus b > 0.',
    formulas:
      '• Sifat-sifat Eksponen (a, b ≠ 0):\n  – aᵐ · aⁿ = aᵐ⁺ⁿ  |  aᵐ / aⁿ = aᵐ⁻ⁿ  |  (aᵐ)ⁿ = aᵐⁿ\n  – (ab)ᵐ = aᵐbᵐ  |  (a/b)ᵐ = aᵐ/bᵐ\n  – a⁰ = 1  |  a⁻ⁿ = 1/aⁿ = (1/a)ⁿ  |  a^(m/n) = ⁿ√(aᵐ)\n• Pertumbuhan/Peluruhan:\n  – Pertumbuhan: f(x) = f₀ · (1 + r)ˣ\n  – Peluruhan: f(x) = f₀ · (1 − r)ˣ\n• Merasionalkan Penyebut:\n  – c/√a = (c√a)/a\n  – c/(a ± √b) = c(a ∓ √b)/(a² − b)\n• Sifat Logaritma (Pengayaan):\n  – ᵃlog a = 1  |  ᵃlog 1 = 0  |  ᵃlog aⁿ = n\n  – ᵃlog(bc) = ᵃlog b + ᵃlog c  |  ᵃlog(b/c) = ᵃlog b − ᵃlog c\n  – ᵃlog(bⁿ) = n · ᵃlog b  |  ᵃlog b = (ᶜlog b)/(ᶜlog a)  |  ᵃlog b · ᵇlog c = ᵃlog c',
    examples:
      '1) Contoh 1 (hal. 8): (2⁵ × 2³) / 2² = 2⁵⁺³⁻² = 2⁶ = 64.\n2) Contoh 2 (hal. 8): (x^(1/3))² × x^(4/3) = x^(2/3 + 4/3) = x^(6/3) = x².\n3) Contoh 3 (hal. 12): Bakteri awal 30 membelah menjadi 2 kali lipat tiap 30 menit → f(x) = 30·2ˣ. Setelah 5 jam (x = 10 fase), banyak bakteri = 30 × 2¹⁰ = 30.720.\n4) Contoh 4 (hal. 13): Diketahui x₂ = 8.000 dan x₄ = 32.000 pada xₙ = x₀·aⁿ → a² = 4 ⇒ a = 2, x₀ = 2.000, dan x₁₀ = 2.000 × 2¹⁰ = 2.048.000.\n5) Contoh 5 (hal. 16): Dosis obat 50 μg meluruh setengah tiap jam → f(x) = 50·(½)ˣ. Setelah 3 jam sisa = 50 × ⅛ = 6,25 μg.\n6) Contoh 6 (hal. 22): (2√x)(3∛x) = 6·x^(1/2)·x^(1/3) = 6·x^(5/6).\n7) Contoh 8 (hal. 29): ²log 16 + ²log 8 = ²log(16 × 8) = ²log 128 = 7 (atau 4 + 3 = 7).\n8) Latihan 2.5 #7: Digit satuan 7¹²³ mengikuti siklus (7, 9, 3, 1); 123 mod 4 = 3 → digit satuan adalah 3.',
    mathTricks:
      '• Trik Basis Sama: ubah semua angka seperti 4, 8, 16, 32 menjadi pangkat 2 (atau 9, 27, 81 menjadi pangkat 3) sebelum memakai sifat eksponen.\n• Trik Siklus Satuan: pangkat besar seperti 7ⁿ memiliki siklus 4 pada angka satuannya (7, 9, 3, 1). Cukup bagi n dengan 4 dan lihat sisanya!\n• Trik Cepat Logaritma: ingat ᵃlog(aⁿ) = n dan gunakan sifat penjumlahan/pengurangan untuk menggabung numerus sebelum menghitung.\n• Trik Peluruhan 50%: setiap satu waktu paruh, cukup bagi jumlah saat itu dengan 2 secara berulang.',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Grafik Pertumbuhan Bakteri: f(x) = 30 · 2ˣ',
      subtitle: 'Setiap 30 menit (1 fase), jumlah bakteri menjadi dua kali lipat',
      labels: ['Fase 0', 'Fase 1', 'Fase 2', 'Fase 3', 'Fase 4'],
      values: [30, 60, 120, 240, 480],
      unit: ' bakt.',
    }),
    createdAtMs: K10_CREATED_MS,
  },
  {
    id: 'builtin-mat-k10-bab2',
    ownerId: 'builtin',
    bookId: K10_BOOK_ID,
    bookTitle: K10_BOOK_TITLE,
    bookAuthor: K10_BOOK_AUTHOR,
    bookYear: '2023',
    category: 'Matematika',
    gradeLevel: 'Kelas 10 SMA',
    chapterNumber: 2,
    chapterTitle: 'Barisan dan Deret',
    subchapterTitle:
      'Barisan Aritmetika & Geometri, Deret Aritmetika, Deret Geometri, Deret Tak Hingga, serta Bunga Tunggal & Majemuk',
    pageRange: 'hal. 35–70',
    summary:
      'Bab ini membahas pola bilangan sebagai barisan aritmetika (beda konstan) dan barisan geometri (rasio konstan), jumlah suku pada deret aritmetika dan deret geometri (termasuk deret geometri tak hingga konvergen), serta penerapannya pada perhitungan bunga tunggal dan bunga majemuk dalam keuangan sehari-hari.',
    definitions:
      '1. Barisan Aritmetika: barisan bilangan dengan selisih (beda, b) dua suku berurutan selalu tetap: b = Uₙ − Uₙ₋₁.\n2. Barisan Geometri: barisan bilangan dengan perbandingan (rasio, r) dua suku berurutan selalu tetap: r = Uₙ / Uₙ₋₁.\n3. Deret: jumlah berurutan suku-suku suatu barisan (Sₙ = U₁ + U₂ + … + Uₙ).\n4. Deret Geometri Tak Hingga Konvergen: deret geometri dengan |r| < 1 (−1 < r < 1) yang memiliki jumlah hingga S∞ = a / (1 − r).\n5. Bunga Tunggal: bunga yang hanya dihitung dari modal awal M₀ pada setiap periode.\n6. Bunga Majemuk: bunga yang dihitung dari modal beserta bunga yang telah terakumulasi pada periode sebelumnya.',
    formulas:
      '• Barisan Aritmetika: Uₙ = a + (n − 1)b  |  b = (U_q − U_p) / (q − p)\n• Deret Aritmetika: Sₙ = (n/2)(a + Uₙ) = (n/2)(2a + (n − 1)b)\n• Barisan Geometri: Uₙ = a · rⁿ⁻¹  |  r^(q−p) = U_q / U_p\n• Deret Geometri:\n  – Sₙ = a(rⁿ − 1) / (r − 1) untuk r > 1\n  – Sₙ = a(1 − rⁿ) / (1 − r) untuk r < 1\n• Deret Geometri Tak Hingga (|r| < 1): S∞ = a / (1 − r)\n• Panjang Lintasan Bola Memantul (jatuh dari h, rasio r): L = h · (1 + r) / (1 − r)\n• Bunga Tunggal: Mₙ = M₀(1 + n·i)  |  Bunga Majemuk: Mₙ = M₀(1 + i)ⁿ',
    examples:
      '1) Contoh 1 (hal. 40): Barisan aritmetika dengan U₃ = 9 dan U₆ = 18 → 3b = 9 ⇒ b = 3, a = 3, sehingga Uₙ = 3n.\n2) Contoh 2 (hal. 42): Gaji tahun ke-5 = Rp70.000, tahun ke-9 = Rp90.000 → 4b = 20.000 ⇒ b = 5.000, modal awal U₁ = Rp50.000.\n3) Contoh 4 (hal. 46): Tali dipotong 5 bagian geometri dengan a = 16 cm dan U₅ = 81 cm → r⁴ = 81/16 ⇒ r = 3/2, U₃ = 16 × 9/4 = 36 cm.\n4) Contoh 5 (hal. 51): Deret 13 + 16 + 19 + … → S₃₀ = 15(26 + 29×3) = 15 × 113 = 1.695.\n5) Contoh 6 (hal. 55): Bakteri a = 120, U₄ = 3.240 → r³ = 27 ⇒ r = 3, S₅ = 120(243 − 1)/2 = 14.520.\n6) Latihan 2.5 #9: Bola jatuh dari 8 m, memantul 3/5 tinggi sebelumnya → total lintasan = 8 × (1 + 3/5)/(1 − 3/5) = 8 × (8/5)/(2/5) = 32 m.\n7) Bunga tunggal Rp1.000.000, 5%/thn, 4 thn → Rp1.200.000. Bunga majemuk Rp1.000.000, 5%/thn, 2 thn → Rp1.102.500.',
    mathTricks:
      '• Trik Beda Cepat: tanpa sistem persamaan panjang, langsung hitung b = (U_q − U_p) / (q − p).\n• Trik Bola Memantul: gunakan rumus instan L = h × (b + a) / (b − a) untuk rasio pantul a/b! Contoh h = 8, r = 3/5 → L = 8 × (5 + 3)/(5 − 3) = 8 × 4 = 32 m.\n• Trik Suku Tengah Aritmetika: jika tiga suku berurutan atau simetris, rata-ratanya sama dengan suku tengah. Contoh: U₂ + U₅ + U₂₀ = 54 → rata-rata indeks (2+5+20)/3 = 9 ⇒ U₉ = 54/3 = 18!\n• Trik Bunga Majemuk vs Tunggal: bunga majemuk selalu lebih besar dari bunga tunggal untuk n ≥ 2 karena ada "bunga di atas bunga".',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Kapasitas Kursi Gedung Pertunjukan (Barisan Aritmetika)',
      subtitle: 'Pola: a = 20 kursi, beda b = 4 kursi per baris (20, 24, 28, 32, 36)',
      labels: ['Baris 1', 'Baris 2', 'Baris 3', 'Baris 4', 'Baris 5'],
      values: [20, 24, 28, 32, 36],
      unit: ' kursi',
    }),
    createdAtMs: K10_CREATED_MS + 1,
  },
  {
    id: 'builtin-mat-k10-bab3',
    ownerId: 'builtin',
    bookId: K10_BOOK_ID,
    bookTitle: K10_BOOK_TITLE,
    bookAuthor: K10_BOOK_AUTHOR,
    bookYear: '2023',
    category: 'Matematika',
    gradeLevel: 'Kelas 10 SMA',
    chapterNumber: 3,
    chapterTitle: 'Perbandingan Trigonometri',
    subchapterTitle:
      'Penamaan Sisi Segitiga Siku-Siku, Sinus, Kosinus, Tangen, Identitas Dasar, Sudut Istimewa, dan Kebalikannya',
    pageRange: 'hal. 71–106',
    summary:
      'Bab ini mempelajari rasio panjang sisi-sisi pada segitiga siku-siku terhadap sudut lancip θ: sisi depan (de), samping (sa), dan miring (mi). Mencakup definisi sin θ, cos θ, tan θ, perbandingan kebalikan (csc, sec, cot), identitas Pythagoras sin²α + cos²α = 1, nilai sudut istimewa (30°, 45°, 60°), sudut komplemen, dan aplikasi sudut elevasi/depresi.',
    definitions:
      '1. Sisi Miring (hipotenusa): sisi terpanjang pada segitiga siku-siku yang terletak tepat di depan sudut 90°.\n2. Sisi Depan (de): sisi yang berhadapan langsung dengan sudut acuan θ.\n3. Sisi Samping (sa): sisi siku-siku yang bersebelahan/mengapit sudut acuan θ bersama hipotenusa.\n4. Sudut Elevasi: sudut antara garis pandang mendatar dan arah pandangan naik ke atas.\n5. Sudut Depresi: sudut antara garis pandang mendatar dan arah pandangan turun ke bawah.\n6. Sudut Komplemen: dua sudut lancip yang jumlahnya 90°, sehingga berlaku sin α = cos(90° − α) dan cos α = sin(90° − α).',
    formulas:
      '• Perbandingan Utama (SOH–CAH–TOA / SinDeMi–CosSaMi–TanDeSa):\n  – sin θ = de / mi   |   cos θ = sa / mi   |   tan θ = de / sa\n• Perbandingan Kebalikan:\n  – csc θ = 1 / sin θ = mi / de\n  – sec θ = 1 / cos θ = mi / sa\n  – cot θ = 1 / tan θ = sa / de\n• Identitas Dasar:\n  – tan θ = sin θ / cos θ   |   sin²θ + cos²θ = 1\n• Nilai Sudut Istimewa:\n  – 30°: sin = ½, cos = ½√3, tan = ⅓√3\n  – 45°: sin = ½√2, cos = ½√2, tan = 1\n  – 60°: sin = ½√3, cos = ½, tan = √3',
    examples:
      '1) Segitiga siku-siku dengan sisi 5 cm, 12 cm, 13 cm (Latihan 3.7 #2): jika de = 12 dan sa = 5 maka sin θ = 12/13, cos θ = 5/13, tan θ = 12/5.\n2) Piramida Giza: θ = 41°, miring = 600 m (sin 41° ≈ 0,66; cos 41° ≈ 0,75) → tinggi ≈ 0,66 × 600 = 396 m, alas setengah ≈ 0,75 × 600 = 450 m.\n3) Latihan 3.6 #1: Segitiga siku-siku sama kaki dengan kaki 8 cm → sisi miring = 8√2 cm (perbandingan 1 : 1 : √2).\n4) Latihan 3.7 #5: Pengamat berjarak 120 m dengan sudut elevasi 30° → tinggi = 120 × tan 30° = 120 × ⅓√3 = 40√3 m ≈ 69,3 m.\n5) UK #1 (hal. 103): cos x = 20/29 → de = √(29² − 20²) = √(841 − 400) = √441 = 21 ⇒ sin x = 21/29, tan x = 21/20.\n6) UK #4: Pada △ABC siku-siku di C, sudut A + B = 90° sehingga cos B = sin A (benar).',
    mathTricks:
      '• Trik Hafal Kilat: "SinDeMi, CosSaMi, TanDeSa" — tentukan hipotenusa (miring) dulu agar tidak tertukar antara depan dan samping ketika sudut acuan berpindah!\n• Trik Tangan Sudut Istimewa: sin(0°, 30°, 45°, 60°, 90°) = ½√0, ½√1, ½√2, ½√3, ½√4. Untuk cos, balik urutannya!\n• Trik Tripel Pythagoras: hafal pasangan (3,4,5), (5,12,13), (8,15,17), (7,24,25), dan (20,21,29) agar mencari sisi ketiga tidak perlu berlama-lama menghitung akar.',
    diagramJson: JSON.stringify({
      kind: 'segitiga',
      title: 'Segitiga Siku-Siku (Tripel 5–12–13)',
      subtitle: 'sin θ = 12/13  ·  cos θ = 5/13  ·  tan θ = 12/5  (miring = 13 cm)',
      dimensions: { alas: '5 cm', tinggi: '12 cm' },
    }),
    createdAtMs: K10_CREATED_MS + 2,
  },
  {
    id: 'builtin-mat-k10-bab4',
    ownerId: 'builtin',
    bookId: K10_BOOK_ID,
    bookTitle: K10_BOOK_TITLE,
    bookAuthor: K10_BOOK_AUTHOR,
    bookYear: '2023',
    category: 'Matematika',
    gradeLevel: 'Kelas 10 SMA',
    chapterNumber: 4,
    chapterTitle: 'Sistem Persamaan dan Pertidaksamaan Linear',
    subchapterTitle:
      'SPLTV (Pemodelan, Eliminasi-Substitusi, Tiga Kasus Solusi) serta Pertidaksamaan Linear Dua Variabel (SPtLDV)',
    pageRange: 'hal. 107–128',
    summary:
      'Bab ini memperluas penyelesaian sistem persamaan linear ke tiga variabel (SPLTV) untuk memodelkan masalah nyata (paket barang, massa benda, panjang tongkat, harga tiket, komposisi buah), mengklasifikasikan tiga kemungkinan banyak solusi (satu, tidak ada, tak hingga), serta membahas sistem pertidaksamaan linear dua variabel (SPtLDV) dan penentuan daerah himpunan penyelesaiannya secara grafis.',
    definitions:
      '1. SPLTV (Sistem Persamaan Linear Tiga Variabel): sistem yang terdiri atas tiga persamaan linear dengan tiga variabel (umumnya x, y, z) berbentuk ax + by + cz = d.\n2. Solusi Tunggal: satu tripel terurut (x, y, z) yang memenuhi ketiga persamaan sekaligus.\n3. Tanpa Solusi (Inkonisten): saat eliminasi menghasilkan pernyataan salah seperti 0 = −3 atau 0 = 5.\n4. Banyak Solusi (Tak Hingga): saat eliminasi menghasilkan identitas benar seperti 0 = 0.\n5. SPtLDV (Sistem Pertidaksamaan Linear Dua Variabel): kumpulan dua atau lebih pertidaksamaan linear dua variabel (<, ≤, >, ≥) yang daerah penyelesaiannya adalah irisan semua daerah arsir.',
    formulas:
      '• Bentuk Umum SPLTV:\n  a₁x + b₁y + c₁z = d₁\n  a₂x + b₂y + c₂z = d₂\n  a₃x + b₃y + c₃z = d₃\n• Strategi Penyelesaian SPLTV:\n  1) Pilih 1 variabel paling mudah untuk dieliminasi dari pasangan (1,2) dan (1,3) atau (2,3).\n  2) Selesaikan SPLDV yang terbentuk.\n  3) Substitusi balik untuk mendapatkan variabel ketiga.\n• Aturan Grafik SPtLDV:\n  – Tanda ≤ atau ≥ → garis batas UTUH (titik pada garis termasuk solusi).\n  – Tanda < atau > → garis batas PUTUS-PUTUS (titik pada garis tidak termasuk solusi).\n  – Uji titik mudah seperti (0, 0) (jika tidak dilalui garis) untuk menentukan daerah arsir.',
    examples:
      '1) Promo alat tulis (hal. 110): 5b + 2p = 18.000 dan b + 2p = 10.000 → kurangkan → 4b = 8.000 ⇒ b = 2.000, p = 4.000.\n2) Eksplorasi 4.1 (hal. 110): 2x + y + 3z = 2.500, x + 2y + 2z = 2.050, 2x + z = 1.550 → x = 650 g (basket), y = 450 g (kaki), z = 250 g (voli).\n3) Tabel 4.1 (hal. 114): 2x − y = −4 dan x + 2y = 3 → (−1, 2) [1 solusi]; 3x − 2y = 1 dan 6x − 4y = 7 → 0 solusi; 2x + 3y = 1 dan 4x + 6y = 2 → banyak solusi.\n4) Latihan 4.1 #1 (hal. 116): tongkat kuning k = 55 cm, hijau h = 90 cm, biru b = 110 cm.\n5) UK #3 (hal. 126): tiket anak a = Rp90.000, dewasa d = Rp100.000, lansia l = Rp80.000.\n6) UK #4 (hal. 126): buah s = 1/12 kg, m = 1/3 kg, j = 0,1 kg (100 g).',
    mathTricks:
      '• Trik Jumlahkan Semua Persamaan: jika pola koefisien simetris (mis. x+y=a, y+z=b, x+z=c), jumlahkan ketiga persamaan → 2(x+y+z) = a+b+c → bagi 2 untuk mendapat x+y+z, lalu kurangkan satu per satu!\n• Trik Uji Cepat Tanpa Solusi/Banyak Solusi: periksa apakah ada satu persamaan yang menjadi kelipatan persamaan lain. Jika koefisien variabel sebanding tapi konstanta berbeda → 0 solusi; jika semua sebanding → banyak solusi.\n• Trik Uji (0, 0) di SPtLDV: substitusi x = 0 dan y = 0. Jika pernyataan bernilai benar, arsir sisi yang memuat titik asal (0, 0); jika salah, arsir sisi seberangnya.',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Garis Batas Pertidaksamaan 2x + 5y ≤ 10',
      subtitle: 'Titik potong sumbu-x (5, 0) dan sumbu-y (0, 2); titik (0, 0) memenuhi karena 0 ≤ 10',
      labels: ['x = 0', 'x = 1', 'x = 2', 'x = 3', 'x = 5'],
      values: [2, 1.6, 1.2, 0.8, 0],
      unit: '',
    }),
    createdAtMs: K10_CREATED_MS + 3,
  },
  {
    id: 'builtin-mat-k10-bab5',
    ownerId: 'builtin',
    bookId: K10_BOOK_ID,
    bookTitle: K10_BOOK_TITLE,
    bookAuthor: K10_BOOK_AUTHOR,
    bookYear: '2023',
    category: 'Matematika',
    gradeLevel: 'Kelas 10 SMA',
    chapterNumber: 5,
    chapterTitle: 'Persamaan dan Fungsi Kuadrat',
    subchapterTitle:
      'Menyelesaikan Persamaan Kuadrat, Diskriminan, Rumus Vieta, Grafik Parabola, 3 Bentuk Fungsi Kuadrat, & Optimasi',
    pageRange: 'hal. 129–176',
    summary:
      'Bab ini mengkaji persamaan kuadrat (faktorisasi, melengkapkan kuadrat sempurna, rumus ABC), analisis jenis akar melalui diskriminan D = b² − 4ac, hubungan jumlah dan hasil kali akar (Vieta), karakteristik grafik parabola fungsi kuadrat (arah bukaan, titik potong sumbu, sumbu simetri, titik puncak), menyusun fungsi kuadrat dari tiga bentuk utama, serta masalah optimasi nilai maksimum/minimum.',
    definitions:
      '1. Persamaan Kuadrat: persamaan berderajat dua berbentuk ax² + bx + c = 0 dengan a ≠ 0.\n2. Diskriminan (D): nilai D = b² − 4ac yang menentukan jenis akar real (D > 0 dua akar real berbeda; D = 0 satu akar real kembar; D < 0 tidak ada akar real).\n3. Fungsi Kuadrat: fungsi f(x) = ax² + bx + c (a ≠ 0) yang grafiknya berbentuk parabola.\n4. Sumbu Simetri: garis vertikal x = −b / (2a) yang membagi parabola menjadi dua bagian simetris.\n5. Titik Puncak (Ekstrem): titik terendah (minimum, jika a > 0) atau tertinggi (maksimum, jika a < 0) pada parabola.',
    formulas:
      '• Rumus Kuadrat (ABC): x₁,₂ = (−b ± √(b² − 4ac)) / (2a)\n• Diskriminan: D = b² − 4ac\n• Rumus Jumlah & Hasil Kali Akar (Vieta):\n  – x₁ + x₂ = −b / a   |   x₁ · x₂ = c / a\n• Karakteristik Parabola f(x) = ax² + bx + c:\n  – a > 0 → terbuka ke atas (memiliki nilai minimum)\n  – a < 0 → terbuka ke bawah (memiliki nilai maksimum)\n  – Potong sumbu-y: (0, c)\n  – Sumbu simetri: xₚ = −b / (2a)   |   Nilai optimum: yₚ = f(xₚ) = −D / (4a)\n• Tiga Bentuk Fungsi Kuadrat:\n  – Standar: f(x) = ax² + bx + c\n  – Faktor: f(x) = a(x − p)(x − q)\n  – Puncak: f(x) = a(x − h)² + k',
    examples:
      '1) Faktorisasi: x² + 3x + 2 = 0 ⇒ (x+1)(x+2)=0 → x = −1, −2;  2x² + 5x − 3 = 0 ⇒ (2x−1)(x+3)=0 → x = ½, −3.\n2) Latihan 5.2 #10: Dua pipa mengisi bersama 24 menit; pipa A 36 menit lebih cepat dari B → 1/(t−36) + 1/t = 1/24 → t² − 84t + 864 = 0 ⇒ t = 72 menit (pipa B) dan 36 menit (pipa A).\n3) Contoh (hal. 161): Parabola melalui K(−1, 0), L(0, −3), M(1, −4) → f(x) = x² − 2x − 3.\n4) UK #2: x² − 5x − 14 = 0 (p+q = 5, pq = −14). Persamaan baru berakar (p+3, q+3): x² − 11x + 10 = 0.\n5) UK #8: y = 2x² − 4x − 16 → potong-x (−2, 0) & (4, 0), potong-y (0, −16), simetri x = 1, minimum y = −18.\n6) UK #9: Tinggi bola h(t) = −5t² + 40t → tₚ = 4 detik, h_max = −5(16) + 160 = 80 m.',
    mathTricks:
      '• Trik Persamaan Kuadrat Baru (Akar p+k, q+k): ganti saja variabel x dengan (x − k) di persamaan lama! Contoh: x² − 5x − 14 = 0 untuk akar p+3, q+3 → (x−3)² − 5(x−3) − 14 = x² − 11x + 10 = 0.\n• Trik Cek Cepat Nilai Optimum: cari xₚ = −b/(2a) dulu lalu substitusikan ke f(x) — jauh lebih jarang salah hitung daripada rumus −D/(4a).\n• Trik "Buka Atas vs Bawah": ingat simbol positif (+) seperti senyum (terbuka ke atas, punya titik minimum) dan negatif (−) seperti cemberut (terbuka ke bawah, punya titik maksimum).\n• Trik Vieta untuk p² + q²: gunakan identitas (p + q)² − 2pq.',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Kurva Parabola Dasar: f(x) = x²',
      subtitle: 'a = 1 > 0 terbuka ke atas · sumbu simetri x = 0 · titik puncak minimum (0, 0)',
      labels: ['x = −2', 'x = −1', 'x = 0', 'x = 1', 'x = 2'],
      values: [4, 1, 0, 1, 4],
      unit: '',
    }),
    createdAtMs: K10_CREATED_MS + 4,
  },
  {
    id: 'builtin-mat-k10-bab6',
    ownerId: 'builtin',
    bookId: K10_BOOK_ID,
    bookTitle: K10_BOOK_TITLE,
    bookAuthor: K10_BOOK_AUTHOR,
    bookYear: '2023',
    category: 'Matematika',
    gradeLevel: 'Kelas 10 SMA',
    chapterNumber: 6,
    chapterTitle: 'Representasi dan Interpretasi Data',
    subchapterTitle:
      'Histogram vs Diagram Batang, Pemusatan Data (Mean, Median, Modus), Kuartil & Persentil, Box Plot, Diagram Pencar, & Simpangan Baku',
    pageRange: 'hal. 177–238',
    summary:
      'Bab ini mengulas penyajian data dalam histogram dan diagram batang, ukuran pemusatan data tunggal dan berkelompok (modus, median, mean), ukuran letak (kuartil Q₁, Q₂, Q₃ dan persentil), visualisasi box plot serta deteksi pencilan (outlier), interpretasi korelasi melalui diagram pencar (scatter plot), dan pengayaan ukuran penyebaran (jangkauan, IQR, varians, simpangan baku).',
    definitions:
      '1. Histogram: penyajian distribusi frekuensi data numerik kontinu/berkelompok berupa batang yang saling berimpit (tanpa celah).\n2. Diagram Batang: penyajian data kategorikal dengan jarak/celah antar batang.\n3. Frekuensi Relatif: perbandingan frekuensi suatu kelas terhadap total data (fᵢ / n).\n4. Kuartil & IQR: Q₁, Q₂ (median), Q₃ membagi data terurut menjadi 4 bagian sama banyak; jangkauan interkuartil IQR = Q₃ − Q₁.\n5. Pencilan (Outlier): nilai di bawah Q₁ − 1,5·IQR atau di atas Q₃ + 1,5·IQR.\n6. Diagram Pencar: grafik titik (x, y) untuk melihat arah dan kekuatan korelasi linear dua variabel.',
    formulas:
      '• Mean (rata-rata): data tunggal x̄ = Σx / n  |  data berkelompok x̄ = Σ(fᵢ·xᵢ) / Σfᵢ\n• Mean Gabungan: x̄_gab = (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂)\n• Interpolasi Median / Kuartil / Persentil Data Kelompok:\n  – Q_k = L_b + ((k·n/4 − F_k) / f_k) × p\n  – P_k = L_b + ((k·n/100 − F_k) / f_k) × p\n  (L_b = tepi bawah kelas, F_k = frekuensi kumulatif sebelum kelas, f_k = frekuensi kelas, p = panjang kelas)\n• Penyebaran:\n  – Jangkauan R = x_max − x_min  |  IQR = Q₃ − Q₁\n  – Varians (populasi): σ² = Σ(xᵢ − x̄)² / n = (Σxᵢ² / n) − x̄²\n  – Simpangan baku: σ = √(σ²)',
    examples:
      '1) Tabel 6.5 (hal. 198): Ukuran sepatu n = 30, Σ(f·x) = 1.278 → x̄ = 1.278 / 30 = 42,6; median interpolasi = 42,875; Q₁ = 41.\n2) Eksplorasi 6.7 (hal. 225–227): n = 49, P₆₅ = 48,31 dan P₉₀ = 57,3.\n3) Eksplorasi 6.8–6.9 (hal. 232–235): Kelompok 1 memiliki mean = 16, R = 5, IQR = 2, σ² = 2, σ ≈ 1,41.\n4) Eksplorasi 6.10 (hal. 236): Σf = 80, Σfx = 1.645, Σfx² = 35.375 → σ² ≈ 19,37, σ ≈ 4,4.\n5) UK #3: Data 81, 79, 90, 70 → urutkan 70, 79, 81, 90 → mean = 80, median = (79+81)/2 = 80.\n6) UK #4: Mean gabungan 8 siswa (rata-rata 65) dan 12 siswa (rata-rata 72) = (520 + 864)/20 = 69,2.\n7) Latihan 6.7 #3: Σx = 24, Σx² = 78, n = 8 → x̄ = 3, σ² = 78/8 − 9 = 0,75, σ = √0,75.',
    mathTricks:
      '• Trik Mean Gabungan "Geser & Timbang": jika rata-rata dua kelompok 65 dan 72 dengan rasio 8 : 12 = 2 : 3, geser 3/5 dari selisih (7) dari 65 → 65 + 4,2 = 69,2!\n• Trik Varians Cepat: pakai σ² = (Σx² / n) − x̄² daripada menghitung selisih (xᵢ − x̄)² satu per satu jika angkanya bulat.\n• Trik Bedakan Histogram vs Diagram Batang: ingat "Histo = Rapat (tanpa spasi, data interval)", "Batang = Berjarak (ada spasi, data kategori)".\n• Trik Membaca Korelasi Diagram Pencar: titik naik kiri→kanan = positif; turun kiri→kanan = negatif; menyebar acak = tidak berkorelasi.',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Distribusi Ukuran Sepatu (Tabel 6.5, n = 30)',
      subtitle: 'Rata-rata x̄ = 42,6  ·  Kelas modus 43–45 (16 pasang)',
      labels: ['37–39', '40–42', '43–45', '46–48'],
      values: [2, 11, 16, 1],
      unit: ' psg',
    }),
    createdAtMs: K10_CREATED_MS + 5,
  },
  {
    id: 'builtin-mat-k10-bab7',
    ownerId: 'builtin',
    bookId: K10_BOOK_ID,
    bookTitle: K10_BOOK_TITLE,
    bookAuthor: K10_BOOK_AUTHOR,
    bookYear: '2023',
    category: 'Matematika',
    gradeLevel: 'Kelas 10 SMA',
    chapterNumber: 7,
    chapterTitle: 'Peluang',
    subchapterTitle:
      'Ruang Sampel, Distribusi Peluang, Frekuensi Relatif & Harapan, Aturan Penjumlahan, dan Aturan Perkalian',
    pageRange: 'hal. 239–270',
    summary:
      'Bab ini mengulas ruang sampel dan kejadian majemuk, distribusi peluang (jumlah seluruh peluang kejadian elementer sama dengan 1), hubungan frekuensi relatif dan frekuensi harapan, aturan penjumlahan untuk kejadian saling lepas maupun tidak saling lepas, serta aturan perkalian untuk kejadian saling bebas.',
    definitions:
      '1. Ruang Sampel (S): himpunan semua hasil yang mungkin dari suatu percobaan acak, dengan banyak anggota n(S).\n2. Distribusi Peluang: daftar semua hasil yang mungkin beserta peluangnya, dengan syarat 0 ≤ P(x) ≤ 1 dan ΣP(x) = 1.\n3. Frekuensi Relatif: perbandingan banyak kemunculan suatu kejadian terhadap total percobaan.\n4. Kejadian Saling Lepas: dua kejadian A dan B yang tidak mungkin terjadi bersamaan (A ∩ B = ∅).\n5. Kejadian Tidak Saling Lepas: dua kejadian yang memiliki irisan (A ∩ B ≠ ∅).\n6. Kejadian Saling Bebas: dua kejadian A dan B di mana terjadinya A tidak memengaruhi peluang terjadinya B.',
    formulas:
      '• Peluang Klasik: P(A) = n(A) / n(S)\n• Komplemen: P(Aᶜ) = 1 − P(A)\n• Frekuensi Harapan: F_h(A) = P(A) × N  (N = banyak percobaan)\n• Aturan Penjumlahan:\n  – Saling lepas: P(A ∪ B) = P(A) + P(B)\n  – Tidak saling lepas: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)\n• Aturan Perkalian (Saling Bebas):\n  – P(A ∩ B) = P(A) × P(B)',
    examples:
      '1) Dua dadu bersisi 6 (n(S) = 36, hal. 244–245): jumlah 11 → 2/36 = 1/18; angka sama dan jumlah 8 → (4,4) = 1/36; angka sama atau jumlah 8 → 6/36 + 5/36 − 1/36 = 10/36 = 5/18.\n2) Latihan 7.3 #1: Dadu dilempar 100×, angka 5 muncul 14× → f_rel = 14/100 = 7/50 (14%). Prediksi dari 200 lemparan: F_h = 0,14 × 200 = 28 kali.\n3) Latihan 7.3 #3: Survei 80 responden genre film (Petualangan = 28, Horor = 5) → peluang Petualangan = 28/80 = 35%; prediksi Horor dari 480 orang = (5/80) × 480 = 30 orang.\n4) Latihan 7.3 #4: Peluang kidal 0,23 → tidak kidal = 0,77; dari 10.000 orang ≈ 7.700 orang.\n5) Latihan 7.5 #2: Peluang lulus Sani = 0,1 dan Oka = 0,2 (saling bebas) → keduanya = 0,02; Sani masuk & Oka tidak = 0,1 × 0,8 = 0,08.\n6) UK #2 (2 dadu oktahedral 1–8, n(S) = 64): jumlah 8 = 7/64; selisih mutlak 6 = 4/64 = 1/16; selisih ≥ 6 = 6/64 = 3/32.',
    mathTricks:
      '• Trik Kata Kunci "ATAU vs DAN": kata "atau" berarti tambah (periksa irisan agar tidak dihitung dua kali!), kata "dan" untuk kejadian saling bebas berarti kali.\n• Trik Hitung Jumlah Dadu (Segitiga Simetris): untuk 2 dadu 6 sisi, banyak pasangan jumlah 2..12 selalu 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1!\n• Trik Komplemen "Paling Sedikit 1": daripada menghitung semua kasus berhasil, langsung hitung 1 − P(tidak ada sama sekali).\n• Trik Cek Cepat Distribusi Peluang: pastikan tidak ada peluang negatif dan jumlah seluruh baris tepat 1 (100%).',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Survei Genre Film Favorit (Latihan 7.3 #3, n = 80)',
      subtitle: 'Petualangan tertinggi (28/80 = 35%) · Horor terendah (5/80 = 6,25%)',
      labels: ['Komedi', 'Petualangan', 'Aksi', 'Horor', 'Lain-lain'],
      values: [14, 28, 20, 5, 13],
      unit: ' org',
    }),
    createdAtMs: K10_CREATED_MS + 6,
  },
];
