import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  FileQuestion,
  Info,
  Lightbulb,
  LogIn,
  Pencil,
  Plus,
  RotateCcw,
  TrendingUp,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  DEMO_CHART_SERIES,
  DEMO_MASTERED_TOPICS,
  DEMO_RECENT_ACTIVITIES,
  DEMO_RECOMMENDATION,
  DEMO_REVIEW_TOPICS,
  DEMO_USER_SUMMARY,
} from '../data/demoDashboard';
import type { NavId } from '../types/navigation';
import { SCHEMA_LIMITS } from '../types/user';

interface DashboardViewProps {
  onNavigate: (id: NavId) => void;
  onOpenRecordModal: () => void;
}

type ChartMode = 'harian' | 'mingguan' | 'mapel';

function subjectToNav(subject: string): NavId {
  const s = subject.toLowerCase();
  if (s.includes('matematika')) return 'matematika';
  if (s.includes('ppkn') || s.includes('pancasila')) return 'ppkn';
  if (s.includes('pedagogik')) return 'pedagogik';
  return 'laporan';
}

export function DashboardView({ onNavigate, onOpenRecordModal }: DashboardViewProps) {
  const {
    authReady,
    firebaseUser,
    profile,
    rememberedSession,
    assessments,
    books,
    materials,
    questions,
    authLoading,
    signInWithGoogle,
    updateUserProfile,
  } = useAuth();

  const [chartMode, setChartMode] = useState<ChartMode>('harian');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);

  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [savingName, setSavingName] = useState(false);
  const [nameError, setNameError] = useState('');

  const isSignedIn = Boolean(firebaseUser && profile);
  const hasRealData = isSignedIn && assessments.length > 0;
  const targetMastery = Math.max(90, profile?.masteryStandardTarget ?? 90);

  const realSummary = useMemo(() => {
    if (!hasRealData) return null;
    const uniqueTopics = new Set(assessments.map((a) => `${a.subject}:${a.topicTitle}`)).size;
    const totalQuestions = assessments.reduce((acc, a) => acc + a.questionsCount, 0);
    const totalCorrect = assessments.reduce((acc, a) => acc + a.correctCount, 0);
    const totalSeconds = assessments.reduce((acc, a) => acc + a.durationSeconds, 0);
    const accuracy = totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0;
    const avgSec = totalQuestions > 0 ? Math.round(totalSeconds / totalQuestions) : 0;

    let trendLabel = 'Belum cukup data';
    let trendDetail = 'Minimal 2 riwayat penilaian';
    if (assessments.length >= 2) {
      const latest = assessments[0].scorePercentage;
      const previous = assessments[1].scorePercentage;
      const diff = latest - previous;
      if (diff >= 2) {
        trendLabel = 'Meningkat';
        trendDetail = `+${diff.toFixed(1).replace('.', ',')}% dari latihan sebelumnya`;
      } else if (diff <= -2) {
        trendLabel = 'Menurun';
        trendDetail = `${diff.toFixed(1).replace('.', ',')}% dari latihan sebelumnya`;
      } else {
        trendLabel = 'Stabil';
        trendDetail = 'Konsisten dengan latihan sebelumnya';
      }
    }

    return {
      uniqueTopics,
      totalQuestions,
      accuracy,
      avgSec,
      trendLabel,
      trendDetail,
    };
  }, [assessments, hasRealData]);

  const realMastered = useMemo(
    () => assessments.filter((a) => a.scorePercentage >= targetMastery).slice(0, 4),
    [assessments, targetMastery]
  );

  const realReview = useMemo(
    () => assessments.filter((a) => a.scorePercentage < targetMastery).slice(0, 4),
    [assessments, targetMastery]
  );

  const chartSeries = useMemo(() => {
    if (!isSignedIn) {
      return DEMO_CHART_SERIES[chartMode];
    }
    if (assessments.length === 0) {
      return [];
    }
    if (chartMode === 'mapel') {
      const bySubject = new Map<string, { sumCorrect: number; sumTotal: number }>();
      assessments.forEach((a) => {
        const cur = bySubject.get(a.subject) || { sumCorrect: 0, sumTotal: 0 };
        cur.sumCorrect += a.correctCount;
        cur.sumTotal += a.questionsCount;
        bySubject.set(a.subject, cur);
      });
      return Array.from(bySubject.entries()).map(([label, v]) => ({
        label: label.length > 14 ? `${label.slice(0, 12)}…` : label,
        accuracy: Math.round((v.sumCorrect / Math.max(1, v.sumTotal)) * 100),
        questionsAnswered: v.sumTotal,
      }));
    }
    const ordered = [...assessments].slice(0, 7).reverse();
    return ordered.map((a, i) => ({
      label: `#${i + 1} (${a.bloomLevel})`,
      accuracy: Math.round(a.scorePercentage),
      questionsAnswered: a.questionsCount,
    }));
  }, [assessments, chartMode, isSignedIn]);

  const chartWidth = 640;
  const chartHeight = 220;
  const padLeft = 42;
  const padRight = 24;
  const padTop = 20;
  const padBottom = 34;
  const innerW = chartWidth - padLeft - padRight;
  const innerH = chartHeight - padTop - padBottom;
  const minVal = 0;
  const maxVal = 100;

  const points = chartSeries.map((pt, idx) => {
    const x =
      chartSeries.length === 1
        ? padLeft + innerW / 2
        : padLeft + (idx / (chartSeries.length - 1)) * innerW;
    const clamped = Math.max(minVal, Math.min(maxVal, pt.accuracy));
    const y = padTop + ((maxVal - clamped) / (maxVal - minVal)) * innerH;
    return { ...pt, x, y };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`
      : '';

  const activePoint =
    points.length > 0
      ? hoveredIdx !== null && points[hoveredIdx]
        ? points[hoveredIdx]
        : points[points.length - 1]
      : null;

  const handleStartEditName = () => {
    if (!profile) return;
    setDraftName(profile.displayName);
    setNameError('');
    setEditingName(true);
  };

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    if (draftName.trim().length < SCHEMA_LIMITS.DISPLAY_NAME_MIN) {
      setNameError('Nama minimal 2 karakter.');
      return;
    }
    setSavingName(true);
    try {
      await updateUserProfile({
        displayName: draftName,
        targetExam: profile.targetExam,
        masteryStandardTarget: profile.masteryStandardTarget,
      });
      setEditingName(false);
    } catch (err) {
      setNameError(err instanceof Error ? err.message : 'Gagal menyimpan nama.');
    } finally {
      setSavingName(false);
    }
  };

  const formatTimestamp = (ms: number) =>
    new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));

  return (
    <div className="space-y-8">
      {/* Top Status Notice */}
      {!isSignedIn ? (
        rememberedSession ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#C89B3C]/45 bg-[#F3EDE0] px-4 py-3 text-xs sm:text-sm text-[#0F2547]">
            <div className="flex items-start sm:items-center gap-2.5">
              <Info className="h-4 w-4 shrink-0 text-[#9A7220] mt-0.5 sm:mt-0" />
              <p>
                <strong className="font-semibold">
                  Sesi tersimpan di perangkat ini ({rememberedSession.displayName}):
                </strong>{' '}
                Sesi Google Anda sebelumnya siap dilanjutkan langsung tanpa memilih ulang akun.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void signInWithGoogle(rememberedSession.email)}
              disabled={authLoading || !authReady}
              className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1A365D] transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <LogIn className="h-3.5 w-3.5 text-[#C89B3C]" />
              <span>
                {authLoading
                  ? 'Melanjutkan...'
                  : `Lanjutkan sebagai ${rememberedSession.displayName}`}
              </span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#C89B3C]/45 bg-[#F3EDE0] px-4 py-3 text-xs sm:text-sm text-[#0F2547]">
            <div className="flex items-start sm:items-center gap-2.5">
              <Info className="h-4 w-4 shrink-0 text-[#9A7220] mt-0.5 sm:mt-0" />
              <p>
                <strong className="font-semibold">Perangkat Baru / Mode Pratinjau (DATA DEMO):</strong>{' '}
                Masuk dengan akun Google sekali saja untuk memulihkan riwayat dari perangkat lain atau menyimpan progres belajar Anda di perangkat ini.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              disabled={authLoading || !authReady}
              className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1A365D] transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <LogIn className="h-3.5 w-3.5 text-[#C89B3C]" />
              <span>{authLoading ? 'Menghubungkan...' : 'Masuk dengan Akun Google'}</span>
            </button>
          </div>
        )
      ) : (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#15803D]/30 bg-white px-4 py-3 text-xs sm:text-sm text-[#0F2547]">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />
            <p>
              <strong className="font-semibold">Akun Google Terhubung ({profile?.email}):</strong>{' '}
              {books.length} buku · {materials.length} bab materi · {questions.length} soal tersedia.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenRecordModal}
            className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1A365D] transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5 text-[#C89B3C]" />
            <span>Catat Penilaian</span>
          </button>
        </div>
      )}

      {/* 1. Hero Greeting & Primary Action */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-xl border border-[#E5DEC9] bg-white overflow-hidden">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#9A7220] tracking-wide">
              Bismillah PPG dan PNS · {isSignedIn ? 'Akun Terverifikasi' : DEMO_USER_SUMMARY.studyStreakLabel}
            </p>

            {!editingName ? (
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F2547] leading-tight">
                  Assalamu&apos;alaikum,{' '}
                  {isSignedIn && profile ? profile.displayName : DEMO_USER_SUMMARY.userName}
                </h1>
                {isSignedIn && (
                  <button
                    type="button"
                    onClick={handleStartEditName}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-2.5 py-1.5 text-xs font-semibold text-[#0F2547] hover:bg-[#F3EDE0] transition-colors whitespace-nowrap"
                  >
                    <Pencil className="h-3.5 w-3.5 text-[#9A7220]" />
                    <span>Ubah Nama</span>
                  </button>
                )}
              </div>
            ) : (
              <form onSubmit={handleSaveName} className="mt-2 space-y-2 max-w-md">
                <label htmlFor="inline-name-input" className="block text-xs font-semibold text-[#0F2547]">
                  Ubah Nama Tampilan Anda
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="inline-name-input"
                    type="text"
                    minLength={SCHEMA_LIMITS.DISPLAY_NAME_MIN}
                    maxLength={SCHEMA_LIMITS.DISPLAY_NAME_MAX}
                    value={draftName}
                    onChange={(e) => {
                      setDraftName(e.target.value);
                      setNameError('');
                    }}
                    className="flex-1 rounded-lg border border-[#0F2547] bg-[#FAF7F0] px-3 py-2 text-sm font-medium text-[#0F2547] focus:outline-none"
                    autoFocus
                  />
                  <button
                    type="submit"
                    disabled={savingName}
                    aria-label="Simpan nama"
                    className="rounded-lg bg-[#0F2547] p-2 text-white hover:bg-[#1A365D] disabled:opacity-50"
                  >
                    <Check className="h-4 w-4 text-[#C89B3C]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingName(false)}
                    aria-label="Batal ubah nama"
                    className="rounded-lg border border-[#E5DEC9] bg-white p-2 text-[#4A5568] hover:bg-[#F3EDE0]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                {nameError && <p className="text-xs text-[#DC2626]">{nameError}</p>}
              </form>
            )}

            <p className="mt-3 text-base sm:text-lg text-[#0F2547]/85 font-medium">
              &ldquo;Belajar dari Dasar, Memahami dengan Benar, dan Mempersiapkan Masa Depan.&rdquo;
            </p>
            <p className="mt-3 text-sm text-[#4A5568] leading-relaxed max-w-2xl">
              Pelajari materi Matematika Kelas 4–6 SD, 7–9 SMP, &amp; 10–12 SMA terstruktur per bab lengkap dengan visual bangun dan diagram, tips hitung cepat, latihan 3×10 soal C1–C6, serta uji kompetensi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E5DEC9]">
            <button
              type="button"
              onClick={() => onNavigate('matematika')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4 text-[#C89B3C]" />
              <span>Mulai Belajar Matematika</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('bank-soal')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-4 py-2.5 text-sm font-semibold text-[#0F2547] hover:bg-[#F3EDE0] transition-colors whitespace-nowrap shrink-0"
            >
              <FileQuestion className="h-4 w-4 text-[#9A7220]" />
              <span>Kerjakan Bank Soal</span>
            </button>

            {!isSignedIn && (
              <button
                type="button"
                onClick={() => void signInWithGoogle(rememberedSession?.email)}
                disabled={authLoading || !authReady}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2547] hover:bg-[#F3EDE0] transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="h-4 w-4 text-[#9A7220]" />
                <span>
                  {rememberedSession
                    ? `Lanjutkan: ${rememberedSession.displayName}`
                    : 'Masuk Akun Google'}
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[#0F2547]">
          {!heroImgError ? (
            <img
              src="/src/assets/images/hero_academic_study_1797563271592.jpg"
              alt="Ilustrasi meja belajar Matematika dan Pendidikan Pancasila dengan buku terbuka"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          ) : (
            <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-[#0F2547] text-[#FAF7F0]">
              <Compass className="h-10 w-10 text-[#C89B3C] mb-3" />
              <p className="font-display text-lg font-semibold">Ruang Belajar Mandiri</p>
              <p className="text-xs text-[#FAF7F0]/75 mt-1">
                Matematika · Pendidikan Pancasila · Pedagogik
              </p>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F2547]/90 via-[#0F2547]/45 to-transparent p-4 sm:p-5 text-white">
            <p className="text-xs font-medium text-[#F3EDE0]">
              Standar Penguasaan Adaptif · Minimal {targetMastery}%
            </p>
          </div>
        </div>
      </section>

      {/* Simple 3-Card Quick Start Shortcut */}
      <section aria-label="Panduan Cepat Penggunaan" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('matematika')}
          className="text-left rounded-xl border border-[#E5DEC9] bg-white p-5 hover:border-[#C89B3C] transition-colors flex flex-col justify-between gap-3"
        >
          <div>
            <div className="flex items-center gap-2 text-[#9A7220] text-xs font-semibold">
              <BookOpen className="h-4 w-4" />
              <span>Langkah 1 · Materi Kurikulum</span>
            </div>
            <h2 className="mt-1.5 font-display text-lg font-bold text-[#0F2547]">
              Materi Kelas 4–6 SD, 7–9 SMP, &amp; 10–12 SMA
            </h2>
            <p className="mt-1 text-xs text-[#4A5568]">
              Pelajari bab Matematika resmi lengkap dengan penjelasan konsep, visual bangun, dan contoh soal.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2547]">
            <span>Buka Ruang Bab ({materials.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('tips-trik')}
          className="text-left rounded-xl border border-[#E5DEC9] bg-white p-5 hover:border-[#C89B3C] transition-colors flex flex-col justify-between gap-3"
        >
          <div>
            <div className="flex items-center gap-2 text-[#9A7220] text-xs font-semibold">
              <Lightbulb className="h-4 w-4" />
              <span>Langkah 2 · Trik Hitung Cepat</span>
            </div>
            <h2 className="mt-1.5 font-display text-lg font-bold text-[#0F2547]">
              Tips &amp; Trik Per Bab
            </h2>
            <p className="mt-1 text-xs text-[#4A5568]">
              Kuasai cara biasa vs cara cepat hitung Matematika untuk tiap bab agar lebih teliti.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2547]">
            <span>Buka Tips &amp; Trik</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('bank-soal')}
          className="text-left rounded-xl border border-[#E5DEC9] bg-white p-5 hover:border-[#C89B3C] transition-colors flex flex-col justify-between gap-3"
        >
          <div>
            <div className="flex items-center gap-2 text-[#9A7220] text-xs font-semibold">
              <FileQuestion className="h-4 w-4" />
              <span>Langkah 3 · Uji Kemampuan</span>
            </div>
            <h2 className="mt-1.5 font-display text-lg font-bold text-[#0F2547]">
              Latihan Soal C1–C6
            </h2>
            <p className="mt-1 text-xs text-[#4A5568]">
              Kerjakan soal dari buku lengkap dengan pembahasan dan simpan nilainya.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2547]">
            <span>Buka Bank Soal ({questions.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </section>

      {/* 2–5. 4-Column KPI Summary Strip */}
      <section aria-label="Ringkasan Perkembangan Belajar">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-xl font-bold text-[#0F2547]">
            Ringkasan Perkembangan Belajar
          </h2>
          <span className="text-xs text-[#4A5568]">
            {isSignedIn ? 'Data Tersimpan di Akun Anda' : 'Label: Data Contoh DEMO'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#E5DEC9] bg-white p-5">
            <p className="text-xs font-medium text-[#4A5568]">Total Materi Dinilai</p>
            <p className="mt-2 font-mono-nums text-2xl font-bold text-[#0F2547] tabular-nums">
              {isSignedIn ? realSummary?.uniqueTopics ?? 0 : DEMO_USER_SUMMARY.materialsStudied}{' '}
              <span className="text-sm font-normal text-[#4A5568]">
                {isSignedIn ? 'Topik' : `/ ${DEMO_USER_SUMMARY.totalMaterialsPlanned} Bab`}
              </span>
            </p>
            <p className="mt-2 text-xs text-[#4A5568]">
              {isSignedIn ? `${assessments.length} sesi tercatat` : 'Matematika · PPKn · Pedagogik (DEMO)'}
            </p>
          </div>

          <div className="rounded-xl border border-[#E5DEC9] bg-white p-5">
            <p className="text-xs font-medium text-[#4A5568]">Jumlah Soal Dikerjakan</p>
            <p className="mt-2 font-mono-nums text-2xl font-bold text-[#0F2547] tabular-nums">
              {isSignedIn ? realSummary?.totalQuestions ?? 0 : DEMO_USER_SUMMARY.questionsAnswered}{' '}
              <span className="text-sm font-normal text-[#4A5568]">Soal</span>
            </p>
            <p className="mt-2 text-xs text-[#4A5568] tabular-nums">
              Rata-rata{' '}
              {isSignedIn
                ? realSummary?.avgSec ?? 0
                : DEMO_USER_SUMMARY.averageTimeSeconds}{' '}
              detik/soal {!isSignedIn && '(DEMO)'}
            </p>
          </div>

          <div className="rounded-xl border border-[#E5DEC9] bg-white p-5">
            <p className="text-xs font-medium text-[#4A5568]">Persentase Jawaban Benar</p>
            <p
              className={`mt-2 font-mono-nums text-2xl font-bold tabular-nums ${
                (isSignedIn ? realSummary?.accuracy ?? 0 : DEMO_USER_SUMMARY.accuracyPercentage) >=
                targetMastery
                  ? 'text-[#15803D]'
                  : 'text-[#0F2547]'
              }`}
            >
              {(isSignedIn ? realSummary?.accuracy ?? 0 : DEMO_USER_SUMMARY.accuracyPercentage)
                .toFixed(1)
                .replace('.', ',')}
              %
            </p>
            <p className="mt-2 text-xs text-[#4A5568]">
              Target penguasaan {targetMastery}% {!isSignedIn && '(DEMO)'}
            </p>
          </div>

          <div className="rounded-xl border border-[#E5DEC9] bg-white p-5">
            <p className="text-xs font-medium text-[#4A5568]">Tren Kemampuan</p>
            <p className="mt-2 font-mono-nums text-2xl font-bold text-[#0F2547] tabular-nums">
              {isSignedIn ? realSummary?.trendLabel ?? 'Belum Ada Data' : 'Meningkat'}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D]">
              <TrendingUp className="h-3.5 w-3.5 shrink-0" />
              <span>
                {isSignedIn
                  ? realSummary?.trendDetail ?? 'Catat minimal 2 penilaian'
                  : '+6,2% dari minggu lalu (DEMO)'}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 9 & 10. Chart & Next Recommendation */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 rounded-xl border border-[#E5DEC9] bg-white p-5 sm:p-6 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F2547]">
                Grafik Perkembangan Kemampuan
              </h2>
              <p className="text-xs text-[#4A5568] mt-0.5">
                {isSignedIn
                  ? 'Berdasarkan riwayat penilaian tersimpan di akun Anda'
                  : 'Persentase ketepatan jawaban · Data DEMO'}
              </p>
            </div>

            <div
              className="inline-flex items-center gap-1 rounded-lg bg-[#FAF7F0] p-1 border border-[#E5DEC9] self-start"
              role="tablist"
              aria-label="Pilih rentang grafik"
            >
              {(
                [
                  { id: 'harian', label: isSignedIn ? 'Sesi Terbaru' : 'Harian' },
                  { id: 'mingguan', label: isSignedIn ? 'Kronologis' : 'Mingguan' },
                  { id: 'mapel', label: 'Per Mapel' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={chartMode === tab.id}
                  onClick={() => {
                    setChartMode(tab.id);
                    setHoveredIdx(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    chartMode === tab.id
                      ? 'bg-[#0F2547] text-white'
                      : 'text-[#4A5568] hover:text-[#0F2547]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {points.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-12 text-center space-y-3">
              <p className="text-sm font-semibold text-[#0F2547]">
                Belum ada data penilaian pada akun {profile?.displayName}
              </p>
              <p className="text-xs text-[#4A5568] max-w-md">
                Buka Ruang Bab Matematika dan kerjakan soalnya, atau catat hasil belajar pertama Anda agar grafik muncul otomatis.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('matematika')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1A365D]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#C89B3C]" />
                  <span>Mulai Belajar &amp; Latihan</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenRecordModal}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-4 py-2 text-xs font-semibold text-[#0F2547] hover:bg-[#F3EDE0]"
                >
                  <Plus className="h-3.5 w-3.5 text-[#9A7220]" />
                  <span>Catat Nilai Manual</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {activePoint && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5568]">
                  <span>
                    Titik Terpilih: <strong className="text-[#0F2547]">{activePoint.label}</strong>
                  </span>
                  <span className="font-mono-nums tabular-nums">
                    Ketepatan: <strong className="text-[#0F2547]">{activePoint.accuracy}%</strong> ·{' '}
                    {activePoint.questionsAnswered} soal dikerjakan
                  </span>
                </div>
              )}

              <div className="mt-3 w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="w-full h-56 min-w-[420px]"
                  role="img"
                  aria-label="Grafik garis perkembangan akurasi belajar"
                >
                  <defs>
                    <linearGradient id="navyGoldArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C89B3C" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#C89B3C" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  {[0, 25, 50, 80, 100].map((tick) => {
                    const y = padTop + ((maxVal - tick) / (maxVal - minVal)) * innerH;
                    return (
                      <g key={tick}>
                        <line
                          x1={padLeft}
                          y1={y}
                          x2={chartWidth - padRight}
                          y2={y}
                          stroke={tick === 80 ? '#C89B3C' : '#E5DEC9'}
                          strokeDasharray={tick === 80 ? '4 4' : undefined}
                          strokeWidth="1"
                        />
                        <text
                          x={padLeft - 8}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-[#4A5568] text-[11px] font-mono-nums"
                        >
                          {tick}%
                        </text>
                      </g>
                    );
                  })}

                  {areaPath && <path d={areaPath} fill="url(#navyGoldArea)" />}
                  {linePath && (
                    <path
                      d={linePath}
                      fill="none"
                      stroke="#0F2547"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}

                  {points.map((pt, idx) => {
                    const isSelected =
                      hoveredIdx !== null ? hoveredIdx === idx : idx === points.length - 1;
                    return (
                      <g
                        key={`${pt.label}-${idx}`}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onClick={() => setHoveredIdx(idx)}
                      >
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 6 : 4}
                          fill={isSelected ? '#C89B3C' : '#FFFFFF'}
                          stroke="#0F2547"
                          strokeWidth="2.2"
                        />
                        <text
                          x={pt.x}
                          y={chartHeight - 10}
                          textAnchor="middle"
                          className="fill-[#4A5568] text-[11px]"
                        >
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              <p className="mt-2 text-[11px] text-[#4A5568]">
                Garis putus-putus emas menunjukkan batas standar penguasaan minimal ({targetMastery}%).
              </p>
            </>
          )}
        </div>

        {/* 9. Adaptive Next Recommendation */}
        <div className="lg:col-span-4 rounded-xl border border-[#E5DEC9] bg-[#0F2547] text-white p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div>
            <p className="text-xs font-semibold text-[#C89B3C]">
              Rekomendasi Belajar Selanjutnya
            </p>
            {isSignedIn && realReview.length > 0 ? (
              <>
                <h2 className="mt-2 font-display text-xl font-bold leading-snug text-white">
                  Ulangi Materi: {realReview[0].topicTitle}
                </h2>
                <p className="mt-3 text-sm text-[#FAF7F0]/85 leading-relaxed">
                  Pada penilaian terakhir untuk {realReview[0].subject} (Level {realReview[0].bloomLevel}), capaian Anda adalah {realReview[0].scorePercentage.toFixed(1)}% (di bawah standar {targetMastery}%).
                </p>
              </>
            ) : isSignedIn && questions.length > 0 ? (
              <>
                <h2 className="mt-2 font-display text-xl font-bold leading-snug text-white">
                  Latih {questions.length} Soal Kurikulum Resmi
                </h2>
                <p className="mt-3 text-sm text-[#FAF7F0]/85 leading-relaxed">
                  Tersedia {books.length} buku kurikulum dengan {questions.length} soal C1–C6 siap dikerjakan di Bank Soal atau Ruang Bab.
                </p>
              </>
            ) : (
              <>
                <h2 className="mt-2 font-display text-xl font-bold leading-snug text-white">
                  {DEMO_RECOMMENDATION.title}
                </h2>
                <p className="mt-3 text-sm text-[#FAF7F0]/85 leading-relaxed">
                  {DEMO_RECOMMENDATION.reason}
                </p>
              </>
            )}
          </div>

          <div className="space-y-2.5 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={() =>
                onNavigate(
                  isSignedIn && realReview.length > 0
                    ? subjectToNav(realReview[0].subject)
                    : isSignedIn && questions.length > 0
                    ? 'bank-soal'
                    : DEMO_RECOMMENDATION.primaryTarget
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#C89B3C] px-4 py-2.5 text-sm font-semibold text-[#0F2547] hover:bg-[#D9AE4E] transition-colors whitespace-nowrap"
            >
              <span>
                {isSignedIn && realReview.length > 0
                  ? `Buka ${realReview[0].subject}`
                  : isSignedIn && questions.length > 0
                  ? 'Buka Bank Soal'
                  : DEMO_RECOMMENDATION.primaryCtaLabel}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('laporan')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <span>Lihat Laporan Lengkap</span>
            </button>
          </div>
        </div>
      </section>

      {/* 6 & 7. Mastered Topics vs Topics Needing Review */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-[#15803D] shrink-0" />
              <h2 className="font-display text-lg font-bold text-[#0F2547]">
                Materi yang Sudah Dikuasai
              </h2>
            </div>
            <span className="text-xs font-medium text-[#15803D] whitespace-nowrap">
              {isSignedIn ? `${realMastered.length} Topik` : `${DEMO_MASTERED_TOPICS.length} Topik · DEMO`}
            </span>
          </div>

          {isSignedIn ? (
            realMastered.length === 0 ? (
              <p className="py-6 text-sm text-[#4A5568]">
                Belum ada materi yang mencapai standar penguasaan {targetMastery}%.
              </p>
            ) : (
              <ul className="divide-y divide-[#E5DEC9]">
                {realMastered.map((rec) => (
                  <li key={rec.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F2547] leading-snug">
                        {rec.topicTitle}
                      </p>
                      <p className="mt-1 text-xs text-[#4A5568]">
                        {rec.subject} · Level {rec.bloomLevel} · {rec.correctCount}/{rec.questionsCount} benar
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono-nums text-sm font-bold text-[#15803D] tabular-nums">
                        {rec.scorePercentage.toFixed(0)}%
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate(subjectToNav(rec.subject))}
                        className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3 py-1.5 text-xs font-semibold text-[#0F2547] hover:bg-[#F3EDE0] transition-colors whitespace-nowrap"
                      >
                        Ulas
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )
          ) : (
            <ul className="divide-y divide-[#E5DEC9]">
              {DEMO_MASTERED_TOPICS.map((topic) => (
                <li key={topic.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0F2547] leading-snug">
                      {topic.title}
                    </p>
                    <p className="mt-1 text-xs text-[#4A5568]">
                      {topic.subject} · {topic.consecutiveCorrect}x benar berturut-turut · {topic.sourceNote}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono-nums text-sm font-bold text-[#15803D] tabular-nums">
                      {topic.accuracy}%
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(topic.targetNavId)}
                      className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3 py-1.5 text-xs font-semibold text-[#0F2547] hover:bg-[#F3EDE0] transition-colors whitespace-nowrap"
                    >
                      Ulas
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-[#D97706] shrink-0" />
              <h2 className="font-display text-lg font-bold text-[#0F2547]">
                Materi yang Perlu Diulang
              </h2>
            </div>
            <span className="text-xs font-medium text-[#D97706] whitespace-nowrap">
              {isSignedIn ? `${realReview.length} Topik` : `${DEMO_REVIEW_TOPICS.length} Topik · DEMO`}
            </span>
          </div>

          {isSignedIn ? (
            realReview.length === 0 ? (
              <p className="py-6 text-sm text-[#4A5568]">
                Tidak ada topik yang perlu diulang saat ini.
              </p>
            ) : (
              <ul className="divide-y divide-[#E5DEC9]">
                {realReview.map((rec) => (
                  <li key={rec.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F2547] leading-snug">
                        {rec.topicTitle}
                      </p>
                      <p className="mt-1 text-xs text-[#4A5568]">
                        {rec.subject} · Level {rec.bloomLevel} · Perlu penguatan konsep
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono-nums text-sm font-bold text-[#DC2626] tabular-nums">
                        {rec.scorePercentage.toFixed(0)}%
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate(subjectToNav(rec.subject))}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1A365D] transition-colors whitespace-nowrap"
                      >
                        <RotateCcw className="h-3.5 w-3.5 text-[#C89B3C]" />
                        <span>Ulangi</span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )
          ) : (
            <ul className="divide-y divide-[#E5DEC9]">
              {DEMO_REVIEW_TOPICS.map((topic) => (
                <li key={topic.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0F2547] leading-snug">
                      {topic.title}
                    </p>
                    <p className="mt-1 text-xs text-[#4A5568]">
                      {topic.subject} · Perlu penguatan konsep dasar · {topic.sourceNote}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono-nums text-sm font-bold text-[#DC2626] tabular-nums">
                      {topic.accuracy}%
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(topic.targetNavId)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1A365D] transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="h-3.5 w-3.5 text-[#C89B3C]" />
                      <span>Ulangi</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 8. Aktivitas Belajar Terakhir */}
      <section className="rounded-xl border border-[#E5DEC9] bg-white p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#9A7220] shrink-0" />
            <h2 className="font-display text-lg font-bold text-[#0F2547]">
              Aktivitas & Riwayat Penilaian Terakhir
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(isSignedIn ? 'pengaturan' : 'laporan')}
            className="text-xs font-semibold text-[#0F2547] hover:text-[#9A7220] underline underline-offset-4 self-start sm:self-center whitespace-nowrap"
          >
            {isSignedIn ? 'Kelola Riwayat di Akun' : 'Buka Laporan Lengkap'}
          </button>
        </div>

        {isSignedIn && assessments.length === 0 ? (
          <div className="py-8 text-center space-y-2">
            <p className="text-sm text-[#4A5568]">
              Belum ada aktivitas penilaian tersimpan untuk akun <strong>{profile?.displayName}</strong>.
            </p>
            <button
              type="button"
              onClick={onOpenRecordModal}
              className="text-xs font-semibold text-[#0F2547] underline underline-offset-4"
            >
              Catat Penilaian Sekarang
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto mt-2">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[#E5DEC9] text-xs font-semibold text-[#4A5568]">
                  <th className="py-3 pr-4">Waktu</th>
                  <th className="py-3 pr-4">Mata Pelajaran</th>
                  <th className="py-3 pr-4">Aktivitas & Keterangan</th>
                  <th className="py-3 text-right">
                    {isSignedIn ? 'Nilai Tersimpan' : 'Capaian (DEMO)'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DEC9] text-sm">
                {isSignedIn
                  ? assessments.slice(0, 6).map((act) => (
                      <tr key={act.id} className="hover:bg-[#FAF7F0]/70 transition-colors">
                        <td className="py-3.5 pr-4 text-xs text-[#4A5568] whitespace-nowrap font-mono-nums tabular-nums">
                          {formatTimestamp(act.createdAtMs)}
                        </td>
                        <td className="py-3.5 pr-4 font-medium text-[#0F2547] whitespace-nowrap">
                          {act.subject}
                        </td>
                        <td className="py-3.5 pr-4">
                          <p className="font-medium text-[#0F2547]">{act.topicTitle}</p>
                          <p className="text-xs text-[#4A5568] mt-0.5">
                            {act.activityType.toUpperCase()} · Level {act.bloomLevel} ·{' '}
                            {act.correctCount}/{act.questionsCount} benar
                          </p>
                        </td>
                        <td className="py-3.5 text-right whitespace-nowrap font-mono-nums tabular-nums">
                          {act.masteryStatus === 'dikuasai' && (
                            <span className="font-semibold text-[#15803D]">
                              Dikuasai · {act.scorePercentage.toFixed(0)}%
                            </span>
                          )}
                          {act.masteryStatus === 'perlu_diulang' && (
                            <span className="font-semibold text-[#D97706]">
                              Perlu Ulang · {act.scorePercentage.toFixed(0)}%
                            </span>
                          )}
                          {act.masteryStatus === 'dalam_proses' && (
                            <span className="font-semibold text-[#0F2547]">
                              Proses · {act.scorePercentage.toFixed(0)}%
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  : DEMO_RECENT_ACTIVITIES.map((act) => (
                      <tr key={act.id} className="hover:bg-[#FAF7F0]/70 transition-colors">
                        <td className="py-3.5 pr-4 text-xs text-[#4A5568] whitespace-nowrap font-mono-nums tabular-nums">
                          {act.timestamp}
                        </td>
                        <td className="py-3.5 pr-4 font-medium text-[#0F2547] whitespace-nowrap">
                          {act.subject}
                        </td>
                        <td className="py-3.5 pr-4">
                          <p className="font-medium text-[#0F2547]">{act.activity}</p>
                          <p className="text-xs text-[#4A5568] mt-0.5">{act.detail}</p>
                        </td>
                        <td className="py-3.5 text-right whitespace-nowrap font-mono-nums tabular-nums">
                          {act.status === 'baik' && (
                            <span className="font-semibold text-[#15803D]">
                              Benar {act.scoreLabel}
                            </span>
                          )}
                          {act.status === 'perlu-ulang' && (
                            <span className="font-semibold text-[#D97706]">
                              Perlu Ulang · {act.scoreLabel}
                            </span>
                          )}
                          {act.status === 'progres' && (
                            <span className="font-semibold text-[#0F2547]">{act.scoreLabel}</span>
                          )}
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
