import type { VisualDiagramSpec } from '../types/user';

export interface MathTrickGuide {
  topic: string;
  concept: string;
  formula: string;
  standardMethod: string;
  fastTrick: string;
  mathReason: string;
  condition: string;
  diagram?: VisualDiagramSpec;
}

export const MATH_TRICKS_CATALOG: Record<string, MathTrickGuide> = {
  'Penjumlahan cepat': {
    topic: 'Penjumlahan cepat',
    concept: 'Mengelompokkan bilangan agar membentuk kelipatan 10 atau 100 terlebih dahulu.',
    formula: 'a + b + c = (a + c) + b  (sifat asosiatif & komutatif)',
    standardMethod: '48 + 37 + 52 = (48 + 37) + 52 = 85 + 52 = 137 (butuh simpanan dua kali).',
    fastTrick: 'Pasangkan 48 + 52 = 100 terlebih dahulu, lalu 100 + 37 = 137 (hitungan kepala < 3 detik).',
    mathReason: 'Penjumlahan memenuhi sifat komutatif dan asosiatif sehingga urutan dapat ditukar tanpa mengubah hasil.',
    condition: 'Berlaku untuk semua penjumlahan bilangan bulat maupun desimal.',
  },
  'Pengurangan cepat': {
    topic: 'Pengurangan cepat',
    concept: 'Menggeser kedua bilangan dengan nilai yang sama agar pengurang menjadi kelipatan 10/100.',
    formula: 'a − b = (a + k) − (b + k)',
    standardMethod: '503 − 197 dengan meminjam bertingkat: satuan 3 − 7 meminjam dari puluhan 0 dst.',
    fastTrick: 'Tambahkan +3 ke kedua sisi: (503 + 3) − (197 + 3) = 506 − 200 = 306.',
    mathReason: 'Selisih dua bilangan di garis bilangan tidak berubah bila keduanya digeser sejajar sejauh k.',
    condition: 'Sangat efektif saat pengurang dekat dengan 10, 100, atau 1.000 (akhiran 7, 8, 9).',
  },
  'Perkalian cepat': {
    topic: 'Perkalian cepat',
    concept: 'Memecah bilangan menjadi selisih atau jumlah terhadap kelipatan 10/100 (sifat distributif).',
    formula: 'a × (100 − k) = 100a − ak  |  n × 5 = (n × 10) / 2',
    standardMethod: '48 × 25 dihitung bersusun: 48 × 5 = 240, 48 × 20 = 960, jumlahkan = 1.200.',
    fastTrick: 'Karena 25 = 100 / 4, maka 48 × 25 = (48 ÷ 4) × 100 = 12 × 100 = 1.200.',
    mathReason: '25 = 100/4 dan 5 = 10/2, sehingga perkalian berubah menjadi pembagian sederhana lalu geser nol.',
    condition: 'Cocok saat dikali 5, 25, 125, atau bilangan dekat 100 (mis. 98, 99, 102).',
  },
  'Pembagian cepat': {
    topic: 'Pembagian cepat',
    concept: 'Mengubah pembagi 5 atau 25 menjadi kelipatan 10/100 dengan mengalikan pembilang dan penyebut.',
    formula: 'a ÷ 5 = (2 × a) ÷ 10  |  a ÷ 25 = (4 × a) ÷ 100',
    standardMethod: '340 ÷ 5 dengan porogapit: 34 ÷ 5 = 6 sisa 4, turun 0 → 40 ÷ 5 = 8 → 68.',
    fastTrick: 'Kalikan 340 × 2 = 680, lalu geser koma 1 langkah ke kiri (÷ 10) → 68.',
    mathReason: 'Mengalikan pembilang dan penyebut dengan bilangan sama (2/2) menjaga nilai pecahan tetap ekuivalen.',
    condition: 'Berlaku tepat untuk pembagi 5, 25, 50, atau bilangan desimal 0,5 dan 0,25.',
  },
  'Pecahan': {
    topic: 'Pecahan',
    concept: 'Menyamakan penyebut dengan perkalian silang atau langsung mengubah ke bentuk persen/desimal.',
    formula: 'a/b + c/d = (a·d + b·c) / (b·d)',
    standardMethod: '2/3 + 3/5: cari KPK(3,5)=15 → 10/15 + 9/15 = 19/15 = 1 4/15.',
    fastTrick: 'Kali silang kupu-kupu: pembilang = (2×5)+(3×3) = 19, penyebut = 3×5 = 15 → 19/15.',
    mathReason: 'Perkalian silang menyetarakan kedua penyebut menjadi b×d secara langsung.',
    condition: 'Paling cepat bila penyebut tidak terlalu besar atau saling prima.',
    diagram: {
      kind: 'pecahan_visual',
      title: 'Visualisasi Pecahan Senilai',
      subtitle: '3/4 bagian terarsir dari 4 bagian utuh',
      dimensions: { pecahanPembilang: 3, pecahanPenyebut: 4 },
    },
  },
  'Desimal': {
    topic: 'Desimal',
    concept: 'Menghitung sebagai bilangan bulat dahulu, lalu menghitung total angka di belakang koma.',
    formula: '(a × 10^-m) × (b × 10^-n) = (a × b) × 10^-(m+n)',
    standardMethod: '0,25 × 0,4 dihitung bersusun dengan memperhatikan posisi koma per baris.',
    fastTrick: 'Abaikan koma: 25 × 4 = 100. Hitung digit koma (2 + 1 = 3 angka) → 0,100 = 0,1.',
    mathReason: 'Operasi eksponen basis 10 (10⁻² × 10⁻¹ = 10⁻³) menggeser posisi koma sebanyak jumlah digit.',
    condition: 'Berlaku untuk seluruh perkalian desimal.',
  },
  'Persentase': {
    topic: 'Persentase',
    concept: 'Persen bersifat simetris (A% dari B sama dengan B% dari A).',
    formula: 'A% × B = B% × A',
    standardMethod: '16% dari 50 = (16 / 100) × 50 = 800 / 100 = 8.',
    fastTrick: 'Tukar posisinya: 16% dari 50 = 50% dari 16 = setengah dari 16 = 8!',
    mathReason: 'Karena (A/100) × B = (B/100) × A berdasarkan sifat komutatif perkalian.',
    condition: 'Sangat cepat saat salah satu angka kelipatan mudah persen (50, 25, 20, 10).',
  },
  'FPB dan KPK': {
    topic: 'FPB dan KPK',
    concept: 'Gunakan selisih atau tabel pembagian prima serentak sekaligus mencari FPB dan KPK.',
    formula: 'FPB(a,b) × KPK(a,b) = a × b',
    standardMethod: 'Buat pohon faktor masing-masing bilangan lalu pilih pangkat terkecil/terbesar.',
    fastTrick: 'Untuk FPB(48, 60): kurangkan 60 − 48 = 12. Cek apakah 12 membagi 48 dan 60? Ya! Maka FPB = 12, KPK = (48×60)/12 = 240.',
    mathReason: 'Algoritma Euclid: pembagi persekutuan terbesar dua bilangan pasti membagi selisih keduanya.',
    condition: 'Berlaku untuk setiap pasang bilangan bulat positif.',
  },
  'Pangkat dan akar': {
    topic: 'Pangkat dan akar',
    concept: 'Kuadrat bilangan berakhiran 5: kalikan digit depan n dengan (n+1), lalu tempelkan 25.',
    formula: '(10n + 5)² = 100·n(n + 1) + 25',
    standardMethod: '35 × 35 bersusun = 175 + 1.050 = 1.225.',
    fastTrick: 'Digit depan 3 → 3 × (3 + 1) = 12, tempel 25 → 1.225.',
    mathReason: 'Aljabar: (10n + 5)² = 100n² + 100n + 25 = 100n(n + 1) + 25.',
    condition: 'Khusus kuadrat bilangan positif berakhiran angka 5.',
  },
  'Aljabar': {
    topic: 'Aljabar',
    concept: 'Kenali pola selisih kuadrat untuk menghindari perkalian angka besar secara langsung.',
    formula: 'a² − b² = (a + b)(a − b)',
    standardMethod: '53² − 47² = 2.809 − 2.209 = 600.',
    fastTrick: '(53 + 47) × (53 − 47) = 100 × 6 = 600.',
    mathReason: 'Penjabaran (a + b)(a − b) = a² − ab + ab − b² = a² − b².',
    condition: 'Efektif untuk bentuk selisih dua kuadrat maupun soal perbandingan aljabar.',
  },
  'Geometri': {
    topic: 'Geometri',
    concept: 'Gunakan pasangan Tripel Pythagoras hafalan (3-4-5, 5-12-13, 8-15-17) dan kelipatannya.',
    formula: 'a² + b² = c²  (segitiga siku-siku)',
    standardMethod: 'Sisi siku 15 dan 20 → √(15² + 20²) = √(225 + 400) = √625 = 25.',
    fastTrick: 'Bagi 5: (15:20) = 3:4 → pasangan wajibnya 5 → kalikan 5 = 25.',
    mathReason: 'Segitiga sebangun mempertahankan rasio panjang ketiga sisinya.',
    condition: 'Khusus segitiga siku-siku dengan perbandingan rasional.',
    diagram: {
      kind: 'segitiga',
      title: 'Tripel Pythagoras (3 : 4 : 5)',
      subtitle: 'Kelipatan 5 → 15 : 20 : 25',
      dimensions: { alas: '20 cm', tinggi: '15 cm' },
    },
  },
  'Trigonometri': {
    topic: 'Trigonometri',
    concept: 'Trik jari/akar berurutan √0/2, √1/2, √2/2, √3/2, √4/2 untuk sudut istimewa 0°–90°.',
    formula: 'sin²θ + cos²θ = 1  |  tan θ = sin θ / cos θ',
    standardMethod: 'Menggambar ulang segitiga sama sisi/persegi untuk menurunkan tiap nilai sudut.',
    fastTrick: 'Sudut 0°, 30°, 45°, 60°, 90° untuk sin berurut ½√0, ½√1, ½√2, ½√3, ½√4 (untuk cos dibalik).',
    mathReason: 'Proyeksi vektor satuan pada sumbu Y (sin) meningkat simetris seiring penurunan X (cos).',
    condition: 'Berlaku tepat untuk sudut istimewa kuadran I dan perluasannya.',
  },
  'Statistika': {
    topic: 'Statistika',
    concept: 'Rata-rata sementara (rata-rata duga): cukup hitung selisih tiap data terhadap angka tengah.',
    formula: 'x̄ = x₀ + (Σ(xᵢ − x₀)) / n',
    standardMethod: '(78 + 82 + 85 + 79 + 81) / 5 = 405 / 5 = 81.',
    fastTrick: 'Pilih patokan 80 → selisihnya (-2, +2, +5, -1, +1). Jumlah selisih = +5 → 80 + (5/5) = 81!',
    mathReason: 'Sifat linearitas penjumlahan membuat konstanta patokan dapat dikeluarkan dari sigma.',
    condition: 'Sangat ampuh saat data berkumpul di angka puluhan/ratusan yang berdekatan.',
    diagram: {
      kind: 'diagram_batang',
      title: 'Distribusi Nilai Statistik',
      subtitle: 'Patokan tengah x₀ = 80',
      labels: ['Uji 1', 'Uji 2', 'Uji 3', 'Uji 4', 'Uji 5'],
      values: [78, 82, 85, 79, 81],
    },
  },
  'Peluang': {
    topic: 'Peluang',
    concept: 'Gunakan peluang komplemen (1 − P(gagal)) ketika syarat kejadian memiliki banyak kasus.',
    formula: 'P(A) = 1 − P(Aᶜ)',
    standardMethod: 'Melempar 3 koin, peluang muncul minimal 1 angka: hitung kasus 1A, 2A, dan 3A satu per satu.',
    fastTrick: 'Hitung kebalikannya (tidak ada angka = semua gambar GGG, hanya 1/8) → 1 − 1/8 = 7/8.',
    mathReason: 'Ruang sampel terbagi dua saling lepas: kejadian A dan komplemennya Aᶜ sehingga total peluang = 1.',
    condition: 'Sangat hemat waktu pada soal bertanda kata kunci "minimal satu" atau "paling sedikit".',
  },
};
