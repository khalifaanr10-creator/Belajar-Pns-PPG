export type CoreNavId =
  | 'dashboard'
  | 'matematika'
  | 'ppkn'
  | 'pedagogik'
  | 'bank-soal'
  | 'tips-trik'
  | 'simulasi-ujian'
  | 'laporan'
  | 'pengaturan';

export type NavId = CoreNavId | `kategori:${string}`;

export interface NavItemConfig {
  id: CoreNavId;
  label: string;
  shortLabel: string;
  group: 'utama' | 'materi' | 'evaluasi' | 'sistem';
  description: string;
  stageLabel: string;
}

export interface CustomCategory {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export const CORE_NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    shortLabel: 'Dashboard',
    group: 'utama',
    description: 'Ringkasan capaian belajar, rekomendasi adaptif, dan grafik perkembangan.',
    stageLabel: 'Beranda Belajar',
  },
  {
    id: 'matematika',
    label: 'Matematika',
    shortLabel: 'Matematika',
    group: 'materi',
    description: 'Pembelajaran bertahap Kelas 4 SD hingga Kelas 12 SMA berbasis buku sumber.',
    stageLabel: 'Materi Matematika',
  },
  {
    id: 'ppkn',
    label: 'PPKn / Pancasila',
    shortLabel: 'PPKn / Pancasila',
    group: 'materi',
    description: 'Materi konstitusi, Pancasila, dan kewarganegaraan terverifikasi sumber resmi.',
    stageLabel: 'Materi PPKn',
  },
  {
    id: 'pedagogik',
    label: 'Pedagogik',
    shortLabel: 'Pedagogik',
    group: 'materi',
    description: 'Teori belajar, strategi pembelajaran, dan studi kasus pendidikan PPG.',
    stageLabel: 'Materi Pedagogik',
  },
  {
    id: 'bank-soal',
    label: 'Bank Soal C1–C6',
    shortLabel: 'Bank Soal',
    group: 'evaluasi',
    description: 'Latihan soal terpusat dari buku dengan kunci jawaban dan pembahasan.',
    stageLabel: 'Latihan Soal',
  },
  {
    id: 'tips-trik',
    label: 'Tips & Trik Hitung',
    shortLabel: 'Tips & Trik',
    group: 'evaluasi',
    description: '14 topik berhitung cepat yang tervalidasi secara matematis beserta syaratnya.',
    stageLabel: 'Tips Matematika',
  },
  {
    id: 'simulasi-ujian',
    label: 'Simulasi Ujian',
    shortLabel: 'Simulasi Ujian',
    group: 'evaluasi',
    description: 'Uji coba PPG & Seleksi ASN dengan pengatur waktu dan analisis hasil.',
    stageLabel: 'Simulasi Ujian',
  },
  {
    id: 'laporan',
    label: 'Laporan Belajar',
    shortLabel: 'Laporan',
    group: 'sistem',
    description: 'Rekam jejak penguasaan materi, analisis tren, dan rekap C1–C6.',
    stageLabel: 'Laporan Perkembangan',
  },
  {
    id: 'pengaturan',
    label: 'Akun & Nama',
    shortLabel: 'Akun',
    group: 'sistem',
    description: 'Tautan akun Google, tempat nama pengguna, dan riwayat penilaian.',
    stageLabel: 'Profil & Akun',
  },
];
