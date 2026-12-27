import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  FileQuestion,
  FolderPlus,
  GraduationCap,
  Landmark,
  Lightbulb,
  LogIn,
  Plus,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  BLOOM_LEVELS,
  MATH_GRADE_LEVELS,
  MATH_TRICK_TOPICS,
} from '../data/demoDashboard';
import { MATH_TRICKS_CATALOG } from '../data/mathTricksCatalog';
import type { CustomCategory, NavId } from '../types/navigation';
import type { ErrorCategory, NewMistakeInput, QuestionItem } from '../types/user';
import {
  AcademicDiagramRenderer,
  inferDiagramFromText,
  parseDiagramJson,
} from './AcademicDiagramRenderer';
import { AccountSettingsView } from './AccountSettingsView';
import { ChapterStudyRoomView } from './ChapterStudyRoomView';
import { CumulativeExamView } from './CumulativeExamView';
import { MathText } from './MathText';

interface SectionPageProps {
  activeNav: NavId;
  customCategories: CustomCategory[];
  onNavigate: (id: NavId) => void;
  onDeleteCustomCategory?: (id: string) => void;
  onOpenRecordModal: () => void;
}

const ERROR_LABELS: Record<ErrorCategory, string> = {
  konsep: 'Pemahaman Konsep',
  perhitungan: 'Langkah Perhitungan / Rumus',
  grafik_bangun: 'Membaca Bangun / Grafik',
  ketelitian: 'Ketelitian Membaca Soal',
};

function categoryToNav(category: string): NavId {
  const c = category.toLowerCase();
  if (c.includes('matematika')) return 'matematika';
  if (c.includes('ppkn') || c.includes('pancasila')) return 'ppkn';
  if (c.includes('pedagogik')) return 'pedagogik';
  return 'bank-soal';
}

function SimplePageHeader({
  title,
  subtitle,
  onBackToDashboard,
  primaryAction,
}: {
  title: string;
  subtitle: string;
  onBackToDashboard: () => void;
  primaryAction?: { label: string; onClick: () => void };
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#C89B3C]/45 bg-[#F3EDE0] p-5">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2547]">{title}</h1>
        <p className="mt-1.5 text-sm text-[#4A5568] max-w-2xl">{subtitle}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        {primaryAction && (
          <button
            type="button"
            onClick={primaryAction.onClick}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors whitespace-nowrap"
          >
            <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
            <span>{primaryAction.label}</span>
          </button>
        )}
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F2547] hover:bg-[#FAF7F0] transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Dashboard</span>
        </button>
      </div>
    </div>
  );
}

function InteractiveQuestionBank({
  questions,
  onOpenMaterialsClick,
}: {
  questions: QuestionItem[];
  onOpenMaterialsClick: () => void;
}) {
  const { firebaseUser, recordAssessment, recordMistakes } = useAuth();
  const [selectedBloom, setSelectedBloom] = useState<string>('ALL');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [savingScore, setSavingScore] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');

  const filtered =
    selectedBloom === 'ALL'
      ? questions
      : questions.filter((q) => q.bloomLevel === selectedBloom);

  const handleSaveSessionScore = async () => {
    if (!firebaseUser || filtered.length === 0) return;
    const answeredIds = filtered.filter((q) => checked[q.id]);
    if (answeredIds.length === 0) {
      setSaveNotice('Periksa minimal 1 jawaban soal terlebih dahulu.');
      return;
    }

    const mistakeInputs: NewMistakeInput[] = [];
    const correctCount = answeredIds.filter((q) => {
      const userAns = (answers[q.id] || '').trim().toLowerCase();
      const keyAns = q.correctAnswer.trim().toLowerCase();
      const ok =
        q.options.length > 0
          ? userAns.length > 0 && userAns === keyAns
          : userAns.length >= 4;
      if (!ok) {
        mistakeInputs.push({
          gradeLevel: q.gradeLevel || 'Umum',
          category: q.category || 'Campuran',
          chapterTitle: q.chapterTitle || 'Bank Soal',
          bloomLevel: q.bloomLevel,
          errorCategory: q.errorFocus,
          questionPrompt: q.prompt.slice(0, 260),
          detailNote: `Latihan Bank Soal · ${ERROR_LABELS[q.errorFocus]}`,
        });
      }
      return ok;
    }).length;

    setSavingScore(true);
    setSaveNotice('');
    try {
      await recordAssessment({
        subject: filtered[0].category || 'Campuran',
        topicTitle: `Latihan Bank Soal (${filtered[0].bookTitle})`,
        activityType: 'latihan',
        bloomLevel: filtered[0].bloomLevel,
        questionsCount: answeredIds.length,
        correctCount,
        durationSeconds: answeredIds.length * 45,
        notes: 'Hasil latihan langsung dari Bank Soal kurikulum.',
      });
      if (mistakeInputs.length > 0) {
        await recordMistakes(mistakeInputs);
      }
      setSaveNotice(
        `Nilai (${correctCount}/${answeredIds.length} benar) berhasil disimpan beserta analisis kelemahan.`
      );
    } catch (err) {
      setSaveNotice(err instanceof Error ? err.message : 'Gagal menyimpan nilai.');
    } finally {
      setSavingScore(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-[#0F2547]">
            Filter Tingkat Kognitif (C1–C6)
          </h2>
          <span className="text-xs text-[#4A5568]">Total soal tersedia: {questions.length}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedBloom('ALL')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              selectedBloom === 'ALL'
                ? 'bg-[#0F2547] text-white'
                : 'bg-[#FAF7F0] border border-[#E5DEC9] text-[#0F2547]'
            }`}
          >
            Semua ({questions.length})
          </button>
          {BLOOM_LEVELS.map((lvl) => (
            <button
              key={lvl.code}
              type="button"
              onClick={() => setSelectedBloom(lvl.code)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                selectedBloom === lvl.code
                  ? 'bg-[#0F2547] text-white'
                  : 'bg-[#FAF7F0] border border-[#E5DEC9] text-[#0F2547]'
              }`}
            >
              {lvl.code} · {lvl.name}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-8 text-center space-y-3">
          <FileQuestion className="h-8 w-8 text-[#9A7220] mx-auto" />
          <h3 className="font-display text-lg font-bold text-[#0F2547]">
            Belum Ada Soal pada Kategori Ini
          </h3>
          <p className="text-sm text-[#4A5568] max-w-lg mx-auto">
            Belum ada soal pada filter ini. Pilih filter Semua atau buka Ruang Matematika untuk mempelajari bab yang tersedia.
          </p>
          <button
            type="button"
            onClick={onOpenMaterialsClick}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D]"
          >
            <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
            <span>Buka Ruang Matematika</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {firebaseUser && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5DEC9] bg-[#F3EDE0] px-4 py-3">
              <p className="text-xs text-[#0F2547]">
                Setelah memeriksa jawaban, simpan hasil agar kelemahan dan akurasi C1–C6 tercatat.
              </p>
              <button
                type="button"
                onClick={() => void handleSaveSessionScore()}
                disabled={savingScore}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1A365D] disabled:opacity-50"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#C89B3C]" />
                <span>{savingScore ? 'Menyimpan...' : 'Simpan Nilai & Kelemahan'}</span>
              </button>
            </div>
          )}

          {saveNotice && (
            <p className="text-xs font-semibold text-[#15803D]" role="status">
              {saveNotice}
            </p>
          )}

          {filtered.map((q, idx) => {
            const isChecked = Boolean(checked[q.id]);
            const userVal = answers[q.id] || '';
            const isCorrect =
              isChecked &&
              userVal.trim().length > 0 &&
              userVal.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
            const qDiag = parseDiagramJson(q.diagramJson) || inferDiagramFromText(q.prompt);

            return (
              <div
                key={q.id}
                className="rounded-xl border border-[#E5DEC9] bg-white p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5568]">
                  <span className="font-semibold text-[#9A7220]">
                    Soal #{idx + 1} · {q.gradeLevel} · Bab {q.chapterNumber} · Level {q.bloomLevel}
                  </span>
                  <span>
                    {q.bookTitle} ({q.pageNumber})
                  </span>
                </div>

                {qDiag && <AcademicDiagramRenderer spec={qDiag} compact />}

                <div className="text-sm sm:text-base font-medium text-[#0F2547] leading-relaxed">
                  <MathText text={q.prompt} />
                </div>

                {q.options.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => (
                      <label
                        key={optIdx}
                        className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                          userVal === opt
                            ? 'border-[#0F2547] bg-[#FAF7F0] font-medium'
                            : 'border-[#E5DEC9] hover:bg-[#FAF7F0]/60'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q-${q.id}`}
                          value={opt}
                          checked={userVal === opt}
                          onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                          className="mt-0.5 accent-[#0F2547]"
                        />
                        <span><MathText text={opt} /></span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <textarea
                    rows={3}
                    value={userVal}
                    onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                    placeholder="Tuliskan jawaban atau rancangan solusi Anda..."
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#0F2547]"
                  />
                )}

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setChecked({ ...checked, [q.id]: true })}
                    className="rounded-lg bg-[#0F2547] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1A365D]"
                  >
                    Periksa Jawaban & Pembahasan
                  </button>
                </div>

                {isChecked && (
                  <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-4 space-y-1.5 text-sm">
                    {q.options.length > 0 && (
                      <p className={`font-semibold ${isCorrect ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>
                        {isCorrect ? 'Jawaban Anda Tepat!' : 'Belum Tepat — Pelajari Pembahasan:'}
                      </p>
                    )}
                    <div className="text-[#0F2547]">
                      <strong>Kunci Jawaban:</strong> <MathText text={q.correctAnswer} />
                    </div>
                    <div className="text-[#4A5568] leading-relaxed">
                      <strong>Pembahasan:</strong> <MathText text={q.explanation} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function SectionPreviewPages({
  activeNav,
  customCategories,
  onNavigate,
  onDeleteCustomCategory,
  onOpenRecordModal,
}: SectionPageProps) {
  const {
    firebaseUser,
    profile,
    rememberedSession,
    assessments,
    materials,
    questions,
    learningProgress,
    mistakes,
    toggleGradeCompleted,
    signInWithGoogle,
    authLoading,
  } = useAuth();
  const [selectedTrick, setSelectedTrick] = useState<string>(MATH_TRICK_TOPICS[0]);

  const chapterTricks = useMemo(
    () =>
      materials
        .filter((m) => m.mathTricks && m.mathTricks !== '-')
        .sort((a, b) => a.chapterNumber - b.chapterNumber),
    [materials]
  );

  const errorBreakdown = useMemo(() => {
    const counts: Record<ErrorCategory, number> = {
      perhitungan: 0,
      konsep: 0,
      grafik_bangun: 0,
      ketelitian: 0,
    };
    const byChapter = new Map<string, { category: string; chapter: string; count: number }>();

    for (const m of mistakes) {
      counts[m.errorCategory] += 1;
      const key = `${m.category}::${m.chapterTitle}`;
      const cur = byChapter.get(key) || {
        category: m.category,
        chapter: m.chapterTitle,
        count: 0,
      };
      cur.count += 1;
      byChapter.set(key, cur);
    }

    return {
      counts: (Object.entries(counts) as Array<[ErrorCategory, number]>).sort((a, b) => b[1] - a[1]),
      weakChapters: Array.from(byChapter.values()).sort((a, b) => b.count - a.count).slice(0, 6),
    };
  }, [mistakes]);

  if (activeNav === 'pengaturan') {
    return <AccountSettingsView onOpenRecordModal={onOpenRecordModal} />;
  }

  if (activeNav === 'matematika') {
    const mathMaterials = materials.filter((m) => m.category.toLowerCase().includes('matematika'));
    const mathQuestions = questions.filter((q) => q.category.toLowerCase().includes('matematika'));
    return (
      <div className="space-y-6">
        <SimplePageHeader
          title="Ruang Belajar Matematika (Kelas 4–12)"
          subtitle="Mulai berurutan dari Kelas 4 SD: Materi & Animasi Interaktif → Tips Trik → Ujian Naik Subbab (15 Soal) → Ujian Naik Bab (30 Soal) → Ujian Naik Kelas (80 Soal) → Ujian Naik Jenjang (100 Soal)."
          onBackToDashboard={() => onNavigate('dashboard')}
          primaryAction={{
            label: 'Ujian Naik Kelas & Jenjang',
            onClick: () => onNavigate('simulasi-ujian'),
          }}
        />
        <ChapterStudyRoomView
          materials={mathMaterials}
          questions={mathQuestions}
          subjectLabel="Matematika"
          showGradeTrack
          onOpenCumulativeExam={() => onNavigate('simulasi-ujian')}
        />
      </div>
    );
  }

  if (activeNav === 'ppkn') {
    const ppknMaterials = materials.filter(
      (m) => m.category.toLowerCase().includes('ppkn') || m.category.toLowerCase().includes('pancasila')
    );
    const ppknQuestions = questions.filter(
      (q) => q.category.toLowerCase().includes('ppkn') || q.category.toLowerCase().includes('pancasila')
    );
    return (
      <div className="space-y-6">
        <SimplePageHeader
          title="Ruang Belajar PPKn / Pendidikan Pancasila"
          subtitle="Materi terstruktur per bab lengkap dengan strategi analisis soal, latihan bertahap, dan uji kompetensi."
          onBackToDashboard={() => onNavigate('dashboard')}
        />
        <div className="flex items-center gap-2 text-xs text-[#4A5568]">
          <Landmark className="h-4 w-4 text-[#9A7220]" />
          <span>Setiap materi bab dilengkapi rujukan halaman buku dan evaluasi pemahaman C1–C6.</span>
        </div>
        <ChapterStudyRoomView
          materials={ppknMaterials}
          questions={ppknQuestions}
          subjectLabel="PPKn / Pendidikan Pancasila"
        />
      </div>
    );
  }

  if (activeNav === 'pedagogik') {
    const pedMaterials = materials.filter((m) => m.category.toLowerCase().includes('pedagogik'));
    const pedQuestions = questions.filter((q) => q.category.toLowerCase().includes('pedagogik'));
    return (
      <div className="space-y-6">
        <SimplePageHeader
          title="Ruang Belajar Pedagogik & PPG"
          subtitle="Ruang belajar per bab untuk teori belajar, asesmen, dan studi kasus kelas persiapan PPG & ASN."
          onBackToDashboard={() => onNavigate('dashboard')}
        />
        <div className="flex items-center gap-2 text-xs text-[#4A5568]">
          <GraduationCap className="h-4 w-4 text-[#9A7220]" />
          <span>Ikuti urutan Materi → Trik Kasus → Latihan 3×10 Soal → Uji Kompetensi Bab.</span>
        </div>
        <ChapterStudyRoomView
          materials={pedMaterials}
          questions={pedQuestions}
          subjectLabel="Pedagogik"
        />
      </div>
    );
  }

  if (activeNav === 'bank-soal') {
    return (
      <div className="space-y-6">
        <SimplePageHeader
          title="Bank Soal C1–C6"
          subtitle="Kumpulan soal dari seluruh buku kurikulum dan bab lengkap dengan gambar bangun/grafik, kunci jawaban, dan pembahasan."
          onBackToDashboard={() => onNavigate('dashboard')}
          primaryAction={{
            label: 'Buka Ruang Matematika',
            onClick: () => onNavigate('matematika'),
          }}
        />
        <InteractiveQuestionBank
          questions={questions}
          onOpenMaterialsClick={() => onNavigate('matematika')}
        />
      </div>
    );
  }

  if (activeNav === 'tips-trik') {
    const guide = MATH_TRICKS_CATALOG[selectedTrick];
    return (
      <div className="space-y-6">
        <SimplePageHeader
          title="Ruang Tips & Trik Hitung Cepat"
          subtitle="Trik menghitung cepat per bab kurikulum, dipadukan dengan 14 teknik berhitung dasar hingga lanjut."
          onBackToDashboard={() => onNavigate('dashboard')}
          primaryAction={{
            label: 'Latih Soal per Bab',
            onClick: () => onNavigate('matematika'),
          }}
        />

        {/* Section A: Per-Chapter Tricks */}
        <section className="rounded-xl border border-[#E5DEC9] bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DEC9]">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#9A7220]" />
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F2547]">
                Tips & Trik dari Kurikulum (Per Ruang Bab · {chapterTricks.length})
              </h2>
            </div>
          </div>

          {chapterTricks.length === 0 ? (
            <p className="text-sm text-[#4A5568]">
              Saat ini belum ada trik per bab tambahan yang tersedia.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chapterTricks.map((mat) => (
                <div
                  key={mat.id}
                  className="rounded-xl border border-[#C89B3C]/40 bg-[#FAF7F0] p-4 space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold text-[#9A7220]">
                      Bab {mat.chapterNumber} · {mat.bookTitle} ({mat.gradeLevel})
                    </p>
                    <h3 className="font-display text-base font-bold text-[#0F2547]">
                      {mat.chapterTitle}
                    </h3>
                    <div className="text-xs sm:text-sm text-[#0F2547] leading-relaxed whitespace-pre-line">
                      <MathText text={mat.mathTricks} block />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(categoryToNav(mat.category))}
                    className="self-start inline-flex items-center gap-1 text-xs font-semibold text-[#0F2547] hover:underline pt-2"
                  >
                    <span>Buka Ruang Bab {mat.chapterNumber}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section B: 14 Master Math Trick Topics with Real Examples */}
        <section className="rounded-xl border border-[#E5DEC9] bg-white p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Lightbulb className="h-5 w-5 text-[#9A7220]" />
            <h2 className="font-display text-xl font-bold text-[#0F2547]">
              14 Kelompok Teknik Berhitung Cepat (Cara Biasa vs Cara Cepat)
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {MATH_TRICK_TOPICS.map((topic, idx) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTrick(topic)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedTrick === topic
                    ? 'bg-[#0F2547] text-white font-semibold'
                    : 'bg-[#FAF7F0] border border-[#E5DEC9] text-[#0F2547] hover:bg-[#F3EDE0]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}. {topic}
              </button>
            ))}
          </div>

          {guide && (
            <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E5DEC9]">
                <h3 className="font-display text-xl font-bold text-[#0F2547]">{guide.topic}</h3>
                <span className="font-mono-nums text-xs font-semibold text-[#9A7220]">
                  <MathText text={guide.formula} />
                </span>
              </div>

              <div className="text-sm text-[#0F2547]"><MathText text={guide.concept} /></div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg border border-[#E5DEC9] bg-white p-4 space-y-1">
                  <p className="text-xs font-bold text-[#4A5568]">Cara Biasa</p>
                  <div className="text-sm text-[#0F2547]"><MathText text={guide.standardMethod} /></div>
                </div>
                <div className="rounded-lg border border-[#15803D]/40 bg-[#15803D]/5 p-4 space-y-1">
                  <p className="text-xs font-bold text-[#15803D]">Trik Hitung Cepat</p>
                  <div className="text-sm font-medium text-[#0F2547]"><MathText text={guide.fastTrick} /></div>
                </div>
              </div>

              {guide.diagram && <AcademicDiagramRenderer spec={guide.diagram} compact />}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#4A5568]">
                <p>
                  <strong className="text-[#0F2547]">Alasan Matematis:</strong> <MathText text={guide.mathReason} />
                </p>
                <p>
                  <strong className="text-[#0F2547]">Syarat Penggunaan:</strong> <MathText text={guide.condition} />
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  if (activeNav === 'simulasi-ujian') {
    return (
      <div className="space-y-6">
        <SimplePageHeader
          title="Ujian Naik Kelas & Naik Jenjang"
          subtitle="Ujian Naik Kelas (80 soal: 50 PG + 20 Isian Singkat + 10 Esai) menggabungkan seluruh bab di kelas tersebut, lalu Ujian Naik Jenjang (100 soal: 70 PG + 20 Isian Singkat + 10 Esai) menggabungkan 3 kelas per jenjang."
          onBackToDashboard={() => onNavigate('dashboard')}
          primaryAction={{
            label: 'Buka Bank Soal',
            onClick: () => onNavigate('bank-soal'),
          }}
        />

        <CumulativeExamView
          onOpenMaterialsClick={() => onNavigate('matematika')}
          onReviewWeaknessClick={() => onNavigate('laporan')}
        />
      </div>
    );
  }

  if (activeNav === 'laporan') {
    const bloomStats = BLOOM_LEVELS.map((lvl) => {
      const items = assessments.filter((a) => a.bloomLevel === lvl.code);
      const totalQ = items.reduce((s, a) => s + a.questionsCount, 0);
      const totalC = items.reduce((s, a) => s + a.correctCount, 0);
      return {
        ...lvl,
        sessions: items.length,
        accuracy: totalQ > 0 ? Math.round((totalC / totalQ) * 100) : null,
      };
    });

    return (
      <div className="space-y-6">
        <SimplePageHeader
          title="Laporan Perkembangan & Peta Kelemahan"
          subtitle="Pantau jenjang Kelas 4–12 yang sudah dicentang selesai, riwayat nilai C1–C6, serta di bagian mana Anda masih sering salah hitung."
          onBackToDashboard={() => onNavigate('dashboard')}
        />

        {/* Grade 4-12 Completion Checklist */}
        <section className="rounded-xl border border-[#E5DEC9] bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DEC9]">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F2547]">
                Riwayat Jenjang Kelas 4 – Kelas 12
              </h2>
              <p className="text-xs text-[#4A5568]">
                Centang jenjang yang sudah Anda selesaikan. Kelas yang sudah dilalui tetap ikut diujikan pada ujian kenaikan kelas berikutnya.
              </p>
            </div>
            <span className="font-mono-nums text-xs font-bold text-[#15803D]">
              {learningProgress.completedGrades.length}/{MATH_GRADE_LEVELS.length} Selesai
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {MATH_GRADE_LEVELS.map((grade) => {
              const done = learningProgress.completedGrades.includes(grade);
              return (
                <button
                  key={grade}
                  type="button"
                  onClick={() => void toggleGradeCompleted(grade)}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                    done
                      ? 'border-[#15803D]/40 bg-[#15803D]/10 text-[#15803D]'
                      : 'border-[#E5DEC9] bg-[#FAF7F0] text-[#0F2547] hover:bg-[#F3EDE0]'
                  }`}
                >
                  <span>{grade}</span>
                  <CheckCircle2 className={`h-4 w-4 ${done ? 'text-[#15803D]' : 'text-[#CBD5E1]'}`} />
                </button>
              );
            })}
          </div>
        </section>

        {firebaseUser && profile ? (
          <>
            {/* Weakness & Calculation Error Map */}
            <section className="rounded-xl border border-[#E5DEC9] bg-white p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DEC9]">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-[#D97706]" />
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F2547]">
                      Analisis Kelemahan & Kesalahan Perhitungan
                    </h2>
                    <p className="text-xs text-[#4A5568]">
                      Mengukur di bagian mana Anda paling sering keliru agar pengulangan materi tepat sasaran.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#4A5568]">
                  {mistakes.length} catatan kesalahan tercatat
                </span>
              </div>

              {mistakes.length === 0 ? (
                <p className="text-sm text-[#4A5568]">
                  Belum ada catatan kesalahan. Kerjakan latihan sub-paket atau uji kompetensi bab agar sistem dapat memetakan letak kelemahan hitung dan konsep Anda.
                </p>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="space-y-2.5">
                    <p className="text-xs font-bold text-[#0F2547]">Pola Kesalahan Terbanyak</p>
                    {errorBreakdown.counts.map(([cat, count]) => (
                      <div
                        key={cat}
                        className="flex items-center justify-between rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-4 py-2.5 text-xs sm:text-sm"
                      >
                        <span className="font-medium text-[#0F2547]">{ERROR_LABELS[cat]}</span>
                        <span className="font-mono-nums font-bold text-[#DC2626]">{count} kali</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-xs font-bold text-[#0F2547]">Bab yang Perlu Diulang</p>
                    {errorBreakdown.weakChapters.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-4 py-2.5 text-xs sm:text-sm"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-[#0F2547] truncate">{item.chapter}</p>
                          <p className="text-[11px] text-[#4A5568]">
                            {item.category} · {item.count} kesalahan
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onNavigate(categoryToNav(item.category))}
                          className="shrink-0 rounded-lg bg-[#0F2547] px-3 py-1.5 text-[11px] font-semibold text-white"
                        >
                          Ulangi Bab
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {mistakes.length > 0 && (
                <div className="pt-4 border-t border-[#E5DEC9] space-y-2.5">
                  <p className="text-xs font-bold text-[#0F2547]">
                    Rincian Kesalahan Terbaru yang Tetap Dihitung dalam Analisis ({Math.min(8, mistakes.length)} terbaru)
                  </p>
                  <div className="space-y-2">
                    {mistakes.slice(0, 8).map((m) => (
                      <div
                        key={m.id}
                        className="rounded-lg border border-[#DC2626]/25 bg-[#DC2626]/5 px-4 py-2.5 text-xs space-y-1"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-[#DC2626]">{m.detailNote}</span>
                          <span className="text-[#4A5568]">
                            {m.gradeLevel} · {m.chapterTitle} · {m.bloomLevel}
                          </span>
                        </div>
                        <div className="text-[#0F2547] line-clamp-2"><MathText text={m.questionPrompt} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* C1-C6 Mastery Recap */}
            <div className="rounded-xl border border-[#E5DEC9] bg-white p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0F2547]">
                    Rekap Penguasaan C1–C6 · {profile.displayName}
                  </h2>
                  <p className="text-xs text-[#4A5568] mt-0.5">
                    Dihitung dari {assessments.length} riwayat penilaian yang tersimpan di akun Google Anda.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenRecordModal}
                  className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1A365D]"
                >
                  <Plus className="h-4 w-4 text-[#C89B3C]" />
                  <span>Catat Penilaian</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {bloomStats.map((st) => (
                  <div
                    key={st.code}
                    className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#0F2547]">
                        {st.code} · {st.name}
                      </p>
                      <p className="text-xs text-[#4A5568] mt-0.5">{st.sessions} sesi penilaian</p>
                    </div>
                    <span className="font-mono-nums text-base font-bold text-[#0F2547]">
                      {st.accuracy !== null ? `${st.accuracy}%` : '—'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-[#E5DEC9] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F2547]">
                {rememberedSession
                  ? `Lanjutkan Sesi ${rememberedSession.displayName}`
                  : 'Tautkan Akun Google untuk Menyimpan Laporan'}
              </h2>
              <p className="text-sm text-[#4A5568] mt-1">
                {rememberedSession
                  ? 'Klik lanjutkan untuk memulihkan rekap penguasaan C1–C6, peta kelemahan, dan riwayat nilai Anda.'
                  : 'Masuk sekali dengan akun Google agar rekap penguasaan C1–C6 dan peta kelemahan Anda tersimpan permanen.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void signInWithGoogle(rememberedSession?.email)}
              disabled={authLoading}
              className="self-start sm:self-center inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D] whitespace-nowrap"
            >
              <LogIn className="h-4 w-4 text-[#C89B3C]" />
              <span>
                {authLoading
                  ? 'Menghubungkan...'
                  : rememberedSession
                    ? `Lanjutkan: ${rememberedSession.displayName}`
                    : 'Masuk Akun Google'}
              </span>
            </button>
          </div>
        )}

        <div className="rounded-xl border border-[#E5DEC9] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#9A7220]" />
            <h2 className="font-display text-xl font-bold text-[#0F2547]">
              Klasifikasi Status Perkembangan
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-4">
              <p className="font-semibold text-[#15803D]">Meningkat</p>
              <p className="mt-1 text-xs text-[#4A5568]">Akurasi naik pada soal dengan kesulitan setara.</p>
            </div>
            <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-4">
              <p className="font-semibold text-[#0F2547]">Stabil</p>
              <p className="mt-1 text-xs text-[#4A5568]">Konsisten mempertahankan target penguasaan.</p>
            </div>
            <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-4">
              <p className="font-semibold text-[#D97706]">Menurun</p>
              <p className="mt-1 text-xs text-[#4A5568]">Perlu pengulangan konsep dasar sebelum lanjut.</p>
            </div>
            <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-4">
              <p className="font-semibold text-[#4A5568]">Belum Cukup Data</p>
              <p className="mt-1 text-xs text-[#4A5568]">Jumlah latihan belum memadai untuk kesimpulan tren.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Dynamic Custom Category View
  const customId = activeNav.replace('kategori:', '');
  const category = customCategories.find((c) => c.id === customId);
  const customMaterials = category
    ? materials.filter((m) => m.category.toLowerCase() === category.name.toLowerCase())
    : [];
  const customQuestions = category
    ? questions.filter((q) => q.category.toLowerCase() === category.name.toLowerCase())
    : [];

  return (
    <div className="space-y-6">
      <SimplePageHeader
        title={category ? category.name : 'Kategori Materi Tambahan'}
        subtitle={
          category
            ? category.description
            : 'Kategori materi yang dapat ditambahkan dan dikembangkan.'
        }
        onBackToDashboard={() => onNavigate('dashboard')}
      />

      <ChapterStudyRoomView
        materials={customMaterials}
        questions={customQuestions}
        subjectLabel={category?.name || 'Kategori Ini'}
      />

      {category && onDeleteCustomCategory && (
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#4A5568]">
            <FolderPlus className="h-4 w-4 text-[#9A7220]" />
            <span>Ingin menghapus kategori tambahan ini dari menu navigasi?</span>
          </div>
          <button
            type="button"
            onClick={() => {
              onDeleteCustomCategory(category.id);
              onNavigate('dashboard');
            }}
            className="rounded-lg border border-[#DC2626]/30 px-3.5 py-1.5 text-xs font-semibold text-[#DC2626] hover:bg-[#DC2626]/5 transition-colors"
          >
            Hapus Kategori Ini
          </button>
        </div>
      )}
    </div>
  );
}
