import type { NavId } from '../types/navigation';

export interface MasteryTopicDemo {
  id: string;
  title: string;
  subject: string;
  accuracy: number;
  consecutiveCorrect: number;
  targetNavId: NavId;
  sourceNote: string;
}

export interface RecentActivityDemo {
  id: string;
  timestamp: string;
  subject: string;
  activity: string;
  detail: string;
  scoreLabel: string;
  status: 'baik' | 'perlu-ulang' | 'progres';
}

export interface ProgressPointDemo {
  label: string;
  accuracy: number;
  questionsAnswered: number;
}

export const DEMO_USER_SUMMARY = {
  userName: 'Calon Pendidik & ASN',
  studyStreakLabel: 'Pratinjau Data DEMO (Tahap 1)',
  materialsStudied: 12,
  totalMaterialsPlanned: 36,
  questionsAnswered: 148,
  correctAnswers: 120,
  accuracyPercentage: 81.1,
  averageTimeSeconds: 54,
  masteryStandardTarget: 90,
};

export const DEMO_MASTERED_TOPICS: MasteryTopicDemo[] = [
  {
    id: 'm1',
    title: 'Konsep Dasar Perkalian sebagai Penjumlahan Berulang',
    subject: 'Matematika · Kelas 4 SD',
    accuracy: 92,
    consecutiveCorrect: 5,
    targetNavId: 'matematika',
    sourceNote: 'Data Contoh DEMO',
  },
  {
    id: 'm2',
    title: 'Nilai-Nilai Dasar Pancasila dalam Kehidupan Sehari-hari',
    subject: 'PPKn / Pendidikan Pancasila',
    accuracy: 88,
    consecutiveCorrect: 4,
    targetNavId: 'ppkn',
    sourceNote: 'Data Contoh DEMO',
  },
  {
    id: 'm3',
    title: 'Prinsip Pembelajaran Berdiferensiasi di Kelas',
    subject: 'Pedagogik · Studi Kasus',
    accuracy: 85,
    consecutiveCorrect: 4,
    targetNavId: 'pedagogik',
    sourceNote: 'Data Contoh DEMO',
  },
];

export const DEMO_REVIEW_TOPICS: MasteryTopicDemo[] = [
  {
    id: 'r1',
    title: 'Hubungan Perkalian dan Pembagian Bersisa',
    subject: 'Matematika · Kelas 4–5 SD',
    accuracy: 58,
    consecutiveCorrect: 1,
    targetNavId: 'matematika',
    sourceNote: 'Data Contoh DEMO',
  },
  {
    id: 'r2',
    title: 'Analisis Soal C4: Kewenangan Lembaga Negara Pasca-Amandemen',
    subject: 'PPKn / Pendidikan Pancasila',
    accuracy: 64,
    consecutiveCorrect: 1,
    targetNavId: 'ppkn',
    sourceNote: 'Data Contoh DEMO',
  },
];

export const DEMO_RECENT_ACTIVITIES: RecentActivityDemo[] = [
  {
    id: 'a1',
    timestamp: 'Hari ini · 08:40',
    subject: 'Matematika',
    activity: 'Latihan Adaptif: Pembagian Dasar',
    detail: '10 soal dikerjakan · 2 pengulangan variasi angka',
    scoreLabel: '60%',
    status: 'perlu-ulang',
  },
  {
    id: 'a2',
    timestamp: 'Kemarin · 20:15',
    subject: 'Pedagogik',
    activity: 'Studi Kasus C4: Asesmen Formatif',
    detail: '8 soal berbasis kasus pembelajaran',
    scoreLabel: '87,5%',
    status: 'baik',
  },
  {
    id: 'a3',
    timestamp: '2 hari lalu · 19:30',
    subject: 'PPKn / Pancasila',
    activity: 'Membaca Konsep: Kedudukan Pembukaan UUD 1945',
    detail: 'Bab 2 · Ringkasan & latihan pemahaman C2',
    scoreLabel: '90%',
    status: 'baik',
  },
  {
    id: 'a4',
    timestamp: '3 hari lalu · 16:10',
    subject: 'Matematika',
    activity: 'Tips & Trik: Perkalian Bilangan Puluhan Dekat Basis 100',
    detail: 'Membandingkan cara biasa dan cara cepat',
    scoreLabel: 'Selesai',
    status: 'progres',
  },
];

export const DEMO_RECOMMENDATION = {
  title: 'Perkuat Pemahaman Pembagian sebelum Melanjutkan ke Pecahan',
  reason:
    'Penguasaan konsep perkalian Anda sudah baik (92%), tetapi ketepatan pada pembagian dasar masih di angka 58%. Sistem adaptif menyarankan mengulang konsep hubungan perkalian dan pembagian terlebih dahulu.',
  primaryCtaLabel: 'Buka Materi Matematika',
  primaryTarget: 'matematika' as NavId,
  secondaryCtaLabel: 'Latih di Bank Soal',
  secondaryTarget: 'bank-soal' as NavId,
};

export const DEMO_CHART_SERIES: Record<'harian' | 'mingguan' | 'mapel', ProgressPointDemo[]> = {
  harian: [
    { label: 'Sen', accuracy: 68, questionsAnswered: 18 },
    { label: 'Sel', accuracy: 72, questionsAnswered: 22 },
    { label: 'Rab', accuracy: 71, questionsAnswered: 15 },
    { label: 'Kam', accuracy: 76, questionsAnswered: 24 },
    { label: 'Jum', accuracy: 79, questionsAnswered: 21 },
    { label: 'Sab', accuracy: 83, questionsAnswered: 28 },
    { label: 'Min', accuracy: 81, questionsAnswered: 20 },
  ],
  mingguan: [
    { label: 'Minggu 1', accuracy: 64, questionsAnswered: 32 },
    { label: 'Minggu 2', accuracy: 71, questionsAnswered: 38 },
    { label: 'Minggu 3', accuracy: 77, questionsAnswered: 42 },
    { label: 'Minggu 4', accuracy: 81, questionsAnswered: 36 },
  ],
  mapel: [
    { label: 'Matematika', accuracy: 75, questionsAnswered: 56 },
    { label: 'PPKn', accuracy: 84, questionsAnswered: 44 },
    { label: 'Pedagogik', accuracy: 86, questionsAnswered: 48 },
  ],
};

export const MATH_GRADE_LEVELS = [
  'Kelas 4 SD',
  'Kelas 5 SD',
  'Kelas 6 SD',
  'Kelas 7 SMP',
  'Kelas 8 SMP',
  'Kelas 9 SMP',
  'Kelas 10 SMA',
  'Kelas 11 SMA',
  'Kelas 12 SMA',
] as const;

export const MATH_CHAPTER_STRUCTURE = [
  '1. Pengantar materi',
  '2. Tujuan pembelajaran',
  '3. Definisi dan pengertian',
  '4. Konsep dasar',
  '5. Sifat dan karakteristik',
  '6. Rumus matematika & makna simbol',
  '7. Penjelasan penggunaan rumus',
  '8. Contoh soal',
  '9. Penyelesaian langkah demi langkah',
  '10. Tips dan trik pengerjaan cepat',
  '11. Latihan soal bertahap',
  '12. Evaluasi penguasaan materi',
];

export const MATH_TRICK_TOPICS = [
  'Penjumlahan cepat',
  'Pengurangan cepat',
  'Perkalian cepat',
  'Pembagian cepat',
  'Pecahan',
  'Desimal',
  'Persentase',
  'FPB dan KPK',
  'Pangkat dan akar',
  'Aljabar',
  'Geometri',
  'Trigonometri',
  'Statistika',
  'Peluang',
];

export const BLOOM_LEVELS = [
  { code: 'C1', name: 'Mengingat', desc: 'Mengenali istilah, definisi, atau fakta dasar sesuai buku sumber.' },
  { code: 'C2', name: 'Memahami', desc: 'Menjelaskan makna konsep dengan bahasa sendiri dan memberi contoh.' },
  { code: 'C3', name: 'Menerapkan', desc: 'Menggunakan rumus, prinsip, atau prosedur pada situasi nyata.' },
  { code: 'C4', name: 'Menganalisis', desc: 'Menguraikan hubungan antarbagian, sebab-akibat, dan studi kasus.' },
  { code: 'C5', name: 'Mengevaluasi', desc: 'Menilai ketepatan argumen, solusi, atau strategi berdasarkan kriteria.' },
  { code: 'C6', name: 'Mencipta', desc: 'Tugas terbuka/konstruktif untuk merancang strategi atau solusi baru.' },
];
