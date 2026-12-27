import type {
  BloomCode,
  BookRecord,
  ErrorCategory,
  MaterialUnit,
} from '../types/user';

export const K12_CREATED_MS = 1736294400000;
export const K12_BOOK_ID = 'builtin-mat-k12';
export const K12_BOOK_TITLE = 'Matematika Tingkat Lanjut untuk SMA/MA Kelas XII (Edisi Revisi)';
export const K12_BOOK_AUTHOR =
  'Sri Adi Widodo, Wikan Budi Utami, Fitria Sulistyowati, Atiek Sandrawati';

export const KELAS_12_BOOK: BookRecord = {
  id: K12_BOOK_ID,
  ownerId: 'builtin',
  title: K12_BOOK_TITLE,
  category: 'Matematika',
  author: K12_BOOK_AUTHOR,
  publisher: 'Pusat Perbukuan Kemendikdasmen',
  publishYear: '2025',
  roleType: 'utama',
  fileName: 'Matematika_BS_XII_TL_Rev_ac458f42.pdf',
  unreadablePages: '-',
  summary:
    'Buku teks resmi Kurikulum Merdeka Matematika Tingkat Lanjut SMA/MA Kelas XII Edisi Revisi (ISBN 978-634-00-3296-3) mencakup 4 bab: Lingkaran, Elips, dan Garis Singgung Lingkaran; Turunan Fungsi; Integral; serta Analisis Data dan Peluang.',
  status: 'approved',
  createdAtMs: K12_CREATED_MS,
  updatedAtMs: K12_CREATED_MS,
};

export interface RawK12Question {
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

export const KELAS_12_MATERIALS: MaterialUnit[] = [
  {
    id: 'builtin-mat-k12-bab1',
    ownerId: 'builtin',
    bookId: K12_BOOK_ID,
    bookTitle: K12_BOOK_TITLE,
    bookAuthor: K12_BOOK_AUTHOR,
    bookYear: '2025',
    category: 'Matematika',
    gradeLevel: 'Kelas 12 SMA',
    chapterNumber: 1,
    chapterTitle: 'Lingkaran, Elips, dan Garis Singgung Lingkaran',
    subchapterTitle:
      'Persamaan Lingkaran, Persamaan Elips (Horizontal & Vertikal), Kedudukan Titik dan Garis terhadap Lingkaran, serta Persamaan Garis Singgung Lingkaran',
    pageRange: 'hal. 1–78',
    summary:
      'Bab ini membahas geometri analitik irisan kerucut fokus pada persamaan lingkaran berpusat di O(0,0) dan P(a,b) beserta bentuk umumnya, persamaan elips horizontal dan vertikal dengan unsur fokus, eksentrisitas, direktriks, dan latus rectum, analisis kedudukan titik serta garis terhadap lingkaran, hingga penentuan persamaan garis singgung lingkaran (melalui titik pada lingkaran, bergradien m, dan dari titik di luar lingkaran).',
    definitions:
      '1. Lingkaran: tempat kedudukan semua titik (x, y) yang berjarak sama (jari-jari r) terhadap satu titik tetap (pusat).\n2. Elips: tempat kedudukan titik-titik yang jumlah jaraknya terhadap dua titik tetap (fokus F₁ dan F₂) selalu konstan sebesar 2a (dengan a > b > 0).\n3. Eksentrisitas Elips (e): perbandingan jarak pusat ke fokus terhadap setengah sumbu mayor, e = c/a, dengan 0 < e < 1.\n4. Latus Rectum Elips: tali busur yang melalui titik fokus dan tegak lurus sumbu mayor, panjangnya 2b²/a.\n5. Kuasa Titik terhadap Lingkaran: nilai substitusi koordinat titik P(x₁, y₁) ke ruas kiri persamaan lingkaran (< 0 di dalam, = 0 pada, > 0 di luar lingkaran).\n6. Garis Polar: garis yang menghubungkan dua titik singgung dari satu titik di luar lingkaran.',
    formulas:
      '• Lingkaran Pusat O(0, 0): x² + y² = r².\n• Lingkaran Pusat P(a, b): (x − a)² + (y − b)² = r².\n• Bentuk Umum Lingkaran: x² + y² + Ax + By + C = 0 ⇒ Pusat (−A/2, −B/2), jari-jari r = √((A/2)² + (B/2)² − C).\n• Elips Pusat O(0, 0): horizontal x²/a² + y²/b² = 1; vertikal x²/b² + y²/a² = 1 (c² = a² − b²).\n• Elips Pusat P(m, n): horizontal (x − m)²/a² + (y − n)²/b² = 1; vertikal (x − m)²/b² + (y − n)²/a² = 1.\n• Unsur Elips: sumbu mayor = 2a, sumbu minor = 2b, e = c/a, direktriks x = m ± a²/c (horizontal) atau y = n ± a²/c (vertikal), latus rectum = 2b²/a.\n• Kedudukan Garis terhadap Lingkaran (diskriminan D = b² − 4ac atau jarak pusat d ke garis):\n  – D > 0 (d < r): memotong di 2 titik | D = 0 (d = r): menyinggung di 1 titik | D < 0 (d > r): tidak memotong/menyinggung.\n• PGS melalui (x₁, y₁) pada lingkaran:\n  – x² + y² = r² ⇒ x₁x + y₁y = r²\n  – (x − a)² + (y − b)² = r² ⇒ (x₁ − a)(x − a) + (y₁ − b)(y − b) = r²\n  – x² + y² + Ax + By + C = 0 ⇒ x₁x + y₁y + (A/2)(x + x₁) + (B/2)(y + y₁) + C = 0.\n• PGS bergradien m: (y − b) = m(x − a) ± r√(m² + 1).',
    examples:
      '1) Lingkaran x² + y² + 8x − 2y − 8 = 0 ⇒ pusat (−4, 1) dan r = √(16 + 1 + 8) = 5.\n2) Elips berpusat di O(0, 0) dengan fokus (0, ±3) dan panjang sumbu mayor 10 ⇒ a = 5, c = 3, b = √(25 − 9) = 4, persamaan vertikal: x²/16 + y²/25 = 1.\n3) Orbit Bumi (hal. 31–32): setengah sumbu mayor a = 93,005 juta mil, c = 1,555 juta mil ⇒ eksentrisitas e = c/a ≈ 0,0167.\n4) PGS x² + y² = 25 di titik (3, 4) pada lingkaran: 3x + 4y = 25.\n5) PGS bergradien m = 2 pada x² + y² = 5: y = 2x ± √5 · √(4 + 1) ⇒ y = 2x ± 5.\n6) Uji Kompetensi #7 (hal. 68): garis sejajar x + 2y − 5 = 0 yang membagi luas lingkaran x² + y² + 10x − 6y − 2 = 0 dua sama besar harus melalui pusat (−5, 3) ⇒ x + 2y − 1 = 0.',
    mathTricks:
      '• Trik Bagi Adil PGS: untuk titik (x₁, y₁) yang terletak PADA lingkaran, ganti x² → x₁x, y² → y₁y, x → (x + x₁)/2, dan y → (y + y₁)/2. Cepat dan berlaku untuk semua bentuk lingkaran!\n• Trik Kedudukan Garis: bandingkan jarak pusat d = |ax₀ + by₀ + c|/√(a² + b²) dengan jari-jari r — sering kali jauh lebih cepat daripada substitusi dan menghitung diskriminan D.\n• Trik Elips Horizontal vs Vertikal: lihat penyebut yang lebih besar! Nilai a² selalu yang lebih besar; jika a² di bawah x² maka horizontal, jika di bawah y² maka vertikal.\n• Trik Pusat Bentuk Umum: bagi dua koefisien x dan y lalu balik tandanya: (−A/2, −B/2).',
    diagramJson: JSON.stringify({
      kind: 'lingkaran',
      title: 'Lingkaran Pusat P(a, b) dan Jari-Jari r',
      subtitle: 'Model lingkaran x² + y² + 8x − 2y − 8 = 0 dengan r = 5 (Uji Kompetensi Bab 1)',
      dimensions: {
        jariJari: '5',
        diameter: '10',
      },
    }),
    createdAtMs: K12_CREATED_MS,
  },
  {
    id: 'builtin-mat-k12-bab2',
    ownerId: 'builtin',
    bookId: K12_BOOK_ID,
    bookTitle: K12_BOOK_TITLE,
    bookAuthor: K12_BOOK_AUTHOR,
    bookYear: '2025',
    category: 'Matematika',
    gradeLevel: 'Kelas 12 SMA',
    chapterNumber: 2,
    chapterTitle: 'Turunan Fungsi',
    subchapterTitle:
      'Limit & Limit Trigonometri, Definisi Turunan, Sifat Turunan Aljabar, Trigonometri, & Eksponensial, Aplikasi Garis Singgung & Ekstrem, serta Optimasi',
    pageRange: 'hal. 79–158',
    summary:
      'Bab ini membangun konsep kalkulus diferensial mulai dari sifat-sifat limit dan limit fungsi trigonometri, kontinuitas, definisi turunan melalui laju perubahan sesaat dan gradien garis tangen, aturan turunan (pangkat, hasil kali, hasil bagi, aturan rantai), turunan fungsi trigonometri dan eksponensial, hingga aplikasi turunan untuk persamaan garis singgung, fungsi naik/turun, titik ekstrem, kecepatan/percepatan, dan masalah optimasi.',
    definitions:
      '1. Limit Fungsi Trigonometri: nilai pendekatan lim_{x→0} (sin ax)/(bx) = a/b dan lim_{x→0} (tan ax)/(bx) = a/b.\n2. Kontinuitas di x = c: f(x) kontinu jika f(c) ada, lim_{x→c} f(x) ada, dan keduanya bernilai sama.\n3. Turunan Pertama f′(x): didefinisikan sebagai f′(x) = lim_{h→0} [f(x + h) − f(x)]/h (jika limitnya ada).\n4. Titik Stasioner: titik di mana f′(x) = 0, dapat berupa nilai balik maksimum, nilai balik minimum, atau titik belok horizontal.\n5. Uji Turunan Kedua: pada titik kritis x₀ dengan f′(x₀) = 0, jika f″(x₀) < 0 maka maksimum lokal; jika f″(x₀) > 0 maka minimum lokal.',
    formulas:
      '• Aturan Pangkat & Konstanta: d/dx(c) = 0, d/dx(axⁿ) = anxⁿ⁻¹.\n• Operasi Turunan: (u ± v)′ = u′ ± v′; (uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v².\n• Aturan Rantai: d/dx[f(g(x))] = f′(g(x)) · g′(x).\n• Turunan Trigonometri: (sin x)′ = cos x; (cos x)′ = −sin x; (tan x)′ = sec²x; (cot x)′ = −csc²x; (sec x)′ = sec x tan x; (csc x)′ = −csc x cot x.\n• Turunan Eksponensial: d/dx(eˣ) = eˣ; d/dx(e^{f(x)}) = f′(x) · e^{f(x)}; d/dx(aˣ) = (ln a) · aˣ.\n• Gradien Garis Singgung Kurva di x₁: m = f′(x₁), PGS: y − y₁ = m(x − x₁).\n• Kecepatan & Percepatan: v(t) = s′(t), a(t) = v′(t) = s″(t).\n• Fungsi Naik: f′(x) > 0 | Fungsi Turun: f′(x) < 0 | Diam/Stasioner: f′(x) = 0.',
    examples:
      '1) Limit trigonometri: lim_{x→0} (sin 6x)/(3x) = 6/3 = 2; lim_{x→0} (1 − cos 2x)/x² = 2(1)² = 2.\n2) Aturan pangkat (perbaikan cetak hal. 104): f(x) = 4x³ − 5x + 2 ⇒ f′(x) = 12x² − 5.\n3) Aturan rantai: f(x) = (2x + 1)⁵ ⇒ f′(x) = 5(2x + 1)⁴ · 2 = 10(2x + 1)⁴.\n4) Turunan trigonometri: y = sin(3x − π) ⇒ y′ = 3 cos(3x − π).\n5) Turunan eksponensial: f(x) = e^{2x²} ⇒ f′(x) = 4x · e^{2x²}.\n6) Contoh 2.13 (hal. 145): f(x) = (1/3)x³ − x² − 3x + 2 ⇒ f′(x) = x² − 2x − 3 = (x − 3)(x + 1) ⇒ stasioner di x = −1 (maks lokal f(−1) = 11/3) dan x = 3 (min lokal f(3) = −7).\n7) Optimasi pagar: keliling 40 m (2p + 2l = 40 ⇒ l = 20 − p), luas L(p) = 20p − p² ⇒ L′(p) = 20 − 2p = 0 ⇒ p = 10 m, l = 10 m, luas maks = 100 m².',
    mathTricks:
      '• Trik Limit Trigonometri Cepat: saat x → 0, ganti sin(ax) ≈ ax, tan(ax) ≈ ax, dan (1 − cos ax) ≈ ½ a²x².\n• Trik Tanda Turunan Co-: semua fungsi trigonometri berawalan "co-" (cos, cot, csc) turunannya selalu bertanda NEGATIF!\n• Trik Optimasi Persegi Panjang: untuk keliling tetap, luas maksimum selalu tercapai saat berbentuk persegi (p = l).\n• Trik Periksa Faktor Pembentuk: untuk f(x) = axⁿ, jangan lupa kalikan pangkat n dengan koefisien a sebelum mengurangi pangkat dengan 1 (anxⁿ⁻¹).',
    diagramJson: JSON.stringify({
      kind: 'grafik_koordinat',
      title: 'Nilai Fungsi Kuadrat f(x) = 6x − x² (Optimasi Area)',
      subtitle: 'Mencapai puncak maksimum lokal pada titik stasioner x = 3 dengan f′(3) = 0',
      labels: ['x=0', 'x=1', 'x=3', 'x=5', 'x=6'],
      values: [0, 5, 9, 5, 0],
      unit: '',
    }),
    createdAtMs: K12_CREATED_MS + 1,
  },
  {
    id: 'builtin-mat-k12-bab3',
    ownerId: 'builtin',
    bookId: K12_BOOK_ID,
    bookTitle: K12_BOOK_TITLE,
    bookAuthor: K12_BOOK_AUTHOR,
    bookYear: '2025',
    category: 'Matematika',
    gradeLevel: 'Kelas 12 SMA',
    chapterNumber: 3,
    chapterTitle: 'Integral',
    subchapterTitle:
      'Integral Tak Tentu, Teknik Substitusi & Parsial, Integral Trigonometri & Eksponensial, Jumlahan Riemann, Teorema Dasar Kalkulus, Luas Daerah, dan Penerapan Integral',
    pageRange: 'hal. 159–220',
    summary:
      'Bab ini mengulas kalkulus integral sebagai antiturunan (integral tak tentu) dan luas bertanda (integral tentu). Materi mencakup sifat-sifat integral, teknik substitusi dan parsial, integral trigonometri dan eksponensial, jumlahan Riemann, Teorema Dasar Kalkulus I & II, perhitungan luas daerah di bawah kurva maupun di antara dua kurva, serta penerapan integral pada bidang ekonomi, fisika, dan kesehatan.',
    definitions:
      '1. Antiturunan (Integral Tak Tentu): F(x) adalah antiturunan dari f(x) jika F′(x) = f(x); ditulis ∫ f(x) dx = F(x) + C.\n2. Integral Tentu: limit jumlah Riemann ∑ f(xᵢ*)Δxᵢ saat n → ∞ pada interval [a, b], ditulis ∫_a^b f(x) dx.\n3. Teorema Dasar Kalkulus II: jika F adalah antiturunan dari fungsi kontinu f pada [a, b], maka ∫_a^b f(x) dx = F(b) − F(a).\n4. Luas Daerah: selalu bernilai non-negatif; daerah di bawah sumbu-x harus diberi tanda negatif atau nilai mutlak |f(x)|.',
    formulas:
      '• Aturan Pangkat (perbaikan cetak hal. 168: n ≠ −1): ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C; untuk n = −1 berlaku ∫ (1/x) dx = ln|x| + C.\n• Integral Substitusi: ∫ f(g(x)) · g′(x) dx = ∫ f(u) du dengan u = g(x).\n• Integral Parsial: ∫ u dv = u · v − ∫ v du.\n• Integral Trigonometri: ∫ sin x dx = −cos x + C; ∫ cos x dx = sin x + C; ∫ sec²x dx = tan x + C.\n• Integral Eksponensial: ∫ eˣ dx = eˣ + C; ∫ e^{ax} dx = (1/a)e^{ax} + C (a ≠ 0).\n• Sifat Integral Tentu:\n  – ∫_a^a f(x) dx = 0  |  ∫_a^b f(x) dx = −∫_b^a f(x) dx\n  – ∫_a^b f(x) dx + ∫_b^c f(x) dx = ∫_a^c f(x) dx.\n• Luas antara Dua Kurva (y₁ ≥ y₂ pada [a, b]): L = ∫_a^b [y₁(x) − y₂(x)] dx.\n• Fisika (Usaha/Hukum Hooke): W = ∫_a^b F(x) dx; jarak/perpindahan: s(t) = ∫ v(t) dt.',
    examples:
      '1) Integral pangkat: ∫ (6x² − 4x + 5) dx = 2x³ − 2x² + 5x + C.\n2) Substitusi: ∫ 2x(x² + 1)³ dx = (1/4)(x² + 1)⁴ + C.\n3) Parsial: ∫ x eˣ dx = xeˣ − eˣ + C.\n4) Integral tentu: ∫₁³ (2x + 1) dx = [x² + x]₁³ = 12 − 2 = 10.\n5) Contoh 3.12 (dikoreksi dengan tanda mutlak): luas daerah kurva y = x³ − 4x terhadap sumbu-x pada [−2, 2] adalah ∫₋₂² |x³ − 4x| dx = 4 + 4 = 8 satuan luas (integral biasa bernilai 0).\n6) Uji Kompetensi Bab 3 C #3 (verifikasi hitungan): ∫₀⁴ (3t² + 2t + 1) dt = [t³ + t² + t]₀⁴ = 64 + 16 + 4 = 84.\n7) Uji Kompetensi Bab 3 C #4: ∫₀⁸ (−t² + 8t) dt = [−t³/3 + 4t²]₀⁸ = −512/3 + 256 = 256/3 ≈ 85,33.',
    mathTricks:
      '• Trik LIATE untuk Integral Parsial: pilih u sesuai urutan prioritas Logaritma, Invers trig, Aljabar (xⁿ), Trigonometri, Eksponensial (eˣ).\n• Trik Luas Parabola-Garis (Cepat): jika daerah dibatasi fungsi kuadrat dan garis yang memiliki diskriminan selisih D, luasnya L = (D√D) / (6a²).\n• Trik Batas Sama & Fungsi Ganjil: ∫_a^a f(x) dx selalu 0; jika f(−x) = −f(x) (fungsi ganjil), maka ∫₋ₐᵃ f(x) dx = 0.\n• Trik Cek Antiturunan: selalu turunkan balik hasil integral Anda — jika kembali ke integran semula, dipastikan benar!',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Aproksimasi Luas Bawah Kurva y = x² pada [0, 4] (Riemann Kanan)',
      subtitle: 'Tinggi 4 subinterval lebar Δx = 1 pada x = 1, 2, 3, 4 (jumlah = 30 vs eksak 64/3 ≈ 21,33)',
      labels: ['x=1', 'x=2', 'x=3', 'x=4'],
      values: [1, 4, 9, 16],
      unit: '',
    }),
    createdAtMs: K12_CREATED_MS + 2,
  },
  {
    id: 'builtin-mat-k12-bab4',
    ownerId: 'builtin',
    bookId: K12_BOOK_ID,
    bookTitle: K12_BOOK_TITLE,
    bookAuthor: K12_BOOK_AUTHOR,
    bookYear: '2025',
    category: 'Matematika',
    gradeLevel: 'Kelas 12 SMA',
    chapterNumber: 4,
    chapterTitle: 'Analisis Data dan Peluang',
    subchapterTitle:
      'Variabel Acak Diskret & Kontinu, Fungsi Peluang, Fungsi Densitas Peluang (PDF/CDF), Distribusi Binomial, dan Distribusi Normal (Skor Z)',
    pageRange: 'hal. 221–282',
    summary:
      'Bab ini mempelajari pemodelan ketidakpastian melalui variabel acak diskret dan kontinu, syarat dan perhitungan fungsi peluang diskret serta fungsi densitas peluang kontinu (menggunakan integral) dan fungsi distribusi kumulatif (CDF), distribusi binomial beserta nilai harapannya, hingga distribusi normal baku (skor z) dan pembacaan tabel luas kurva lonceng.',
    definitions:
      '1. Variabel Acak: fungsi yang memetakan setiap hasil pada ruang sampel ke bilangan real.\n2. Variabel Acak Diskret: variabel yang nilainya dapat dicacah/terhitung (misalnya banyaknya angka pada pelemparan koin).\n3. Variabel Acak Kontinu: variabel yang nilainya berupa selang tak terhingga dalam bilangan real (misalnya tinggi badan, waktu tunggu).\n4. Fungsi Peluang (PMF): peluang setiap nilai diskret x dengan syarat f(x) ≥ 0 dan ∑ f(x) = 1.\n5. Fungsi Densitas Peluang (PDF): fungsi kontinu f(x) ≥ 0 dengan ∫_{−∞}^∞ f(x) dx = 1; peluang pada selang [a, b] adalah luas di bawah kurva ∫_a^b f(x) dx.\n6. Distribusi Binomial: percobaan Bernoulli saling bebas sebanyak n kali dengan dua hasil (sukses berpeluang p, gagal berpeluang q = 1 − p).\n7. Distribusi Normal: distribusi kontinu berbentuk kurva lonceng simetris terhadap rata-rata μ dengan simpangan baku σ.',
    formulas:
      '• Syarat Fungsi Peluang Diskret: 0 ≤ P(X = x) ≤ 1 dan ∑ P(X = x) = 1.\n• Fungsi Peluang Kontinu: P(a ≤ X ≤ b) = ∫_a^b f(x) dx; CDF: F(x) = P(X ≤ x) = ∫_{−∞}^x f(t) dt; untuk kontinu berlaku P(X = c) = 0.\n• Distribusi Binomial (perbaikan cetak hal. 256): P(X = x) = b(x; n, p) = C(n, x) · pˣ · qⁿ⁻ˣ, dengan q = 1 − p.\n• Nilai Harapan & Varians Binomial: E(X) = n · p, Var(X) = n · p · q.\n• Transformasi Normal Baku (Skor Z): Z = (X − μ) / σ, sehingga X ~ N(μ, σ²) dipetakan ke Z ~ N(0, 1).\n• Fungsi Densitas Normal Baku (perbaikan cetak hal. 268): f(z) = (1/√(2π)) · e^{−z²/2}.\n• Aturan Empiris Normal: ±1σ ≈ 68,26%; ±2σ ≈ 95,44%; ±3σ ≈ 99,74%.',
    examples:
      '1) 3 koin dilempar sekaligus, X = banyak gambar: P(X = 0) = 1/8, P(X = 1) = 3/8, P(X = 2) = 3/8, P(X = 3) = 1/8 (jumlah = 1).\n2) Kotak berisi 6 bola hijau dan 4 putih, diambil 2 bola sekaligus: P(0 hijau) = C(4,2)/C(10,2) = 6/45, P(1 hijau) = 24/45, P(2 hijau) = 15/45.\n3) Distribusi seragam kontinu f(x) = 1/8 pada [0, 8]: P(X ≤ 2) = ∫₀² (1/8) dx = 2/8 = 1/4.\n4) Binomial: peluang sukses p = 1/2 dalam n = 4 percobaan, P(X = 3) = C(4,3)(1/2)³(1/2)¹ = 4/16 = 1/4.\n5) Distribusi Normal: μ = 25, σ = 10 ⇒ untuk X = 20, z₁ = −0,5 (Φ(−0,5) = 0,3085); untuk X = 38, z₂ = 1,3 (Φ(1,3) = 0,9032) ⇒ P(20 < X < 38) = 0,9032 − 0,3085 = 0,5947 (terverifikasi dari tabel z, mengoreksi angka buku 0,6453).',
    mathTricks:
      '• Trik Jumlah Peluang = 1: jika ada konstanta k yang tidak diketahui dalam tabel distribusi diskret atau PDF kontinu, langsung buat ∑ f(x) = 1 atau ∫ f(x) dx = 1 untuk menemukan k.\n• Trik Binomial "Paling Sedikit 1": P(X ≥ 1) = 1 − P(X = 0) — jauh lebih singkat daripada menjumlahkan satu per satu!\n• Trik Simetri Kurva Normal: luas total = 1 dan terbagi dua persis di z = 0 (masing-masing 0,5). Gunakan P(Z < −z) = 1 − P(Z < z) dan P(a < Z < b) = Φ(b) − Φ(a).\n• Trik Titik Kontinu: pada distribusi kontinu (termasuk normal), P(X = c) = 0 sehingga tanda "<" dan "≤" menghasilkan peluang yang sama persis.',
    diagramJson: JSON.stringify({
      kind: 'diagram_batang',
      title: 'Distribusi Peluang Banyak Gambar (3 Koin)',
      subtitle: 'Distribusi Binomial B(n = 3, p = 0,5) dalam satuan persen (%)',
      labels: ['X=0', 'X=1', 'X=2', 'X=3'],
      values: [12.5, 37.5, 37.5, 12.5],
      unit: '%',
    }),
    createdAtMs: K12_CREATED_MS + 3,
  },
];
