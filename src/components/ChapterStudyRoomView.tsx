import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Lightbulb,
  Loader2,
  Lock,
  Play,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import type {
  BloomCode,
  ErrorCategory,
  ExtractedQuestionDraft,
  MaterialUnit,
  QuestionItem,
  VisualDiagramSpec,
} from '../types/user';
import {
  EXAM_TIERS,
  ORDERED_GRADES,
  buildTieredExam,
  getChapterKey,
  getJenjangForExitGrade,
  isChapterUnlocked,
  isGradeUnlocked,
  normalizeGradeLevel,
  type ExamSectionQuestion,
} from '../utils/examBuilder';
import {
  AcademicDiagramRenderer,
  inferDiagramFromText,
  parseDiagramJson,
} from './AcademicDiagramRenderer';
import { InteractiveMathAnimation } from './InteractiveMathAnimation';
import { MathFormulaBlock, MathText } from './MathText';
import { TieredExamRunner, type TieredExamResult } from './TieredExamRunner';

interface ChapterStudyRoomViewProps {
  materials: MaterialUnit[];
  questions: QuestionItem[];
  subjectLabel: string;
  showGradeTrack?: boolean;
  onOpenCumulativeExam?: () => void;
}

type RoomTab = 'materi' | 'trik' | 'subbab' | 'bab';

const PASSING_MIN_SCORE = 90;

function serializeDiag(diag?: VisualDiagramSpec): string {
  if (!diag || !diag.kind || diag.kind === 'none') return '';
  try {
    return JSON.stringify(diag).slice(0, 1950);
  } catch {
    return '';
  }
}

export function ChapterStudyRoomView({
  materials,
  questions,
  subjectLabel,
  showGradeTrack = false,
  onOpenCumulativeExam,
}: ChapterStudyRoomViewProps) {
  const {
    firebaseUser,
    profile,
    learningProgress,
    appendChapterQuestions,
    updateMaterialUnitDetails,
    toggleGradeCompleted,
    markChapterCompleted,
    markSubPackageCompleted,
    recordAssessment,
    recordMistakes,
  } = useAuth();

  const [selectedGrade, setSelectedGrade] = useState<string>(
    showGradeTrack ? 'Kelas 4 SD' : 'ALL'
  );
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<RoomTab>('materi');
  const [activeSubPkg, setActiveSubPkg] = useState<1 | 2 | 3>(1);

  const [runningExam, setRunningExam] = useState<{
    tier: 'subbab' | 'bab';
    title: string;
    subtitle: string;
    items: ExamSectionQuestion[];
    subPkg?: 1 | 2 | 3;
    chapterKey: string;
  } | null>(null);

  const [lockNotice, setLockNotice] = useState<string>('');
  const [enrichingId, setEnrichingId] = useState<string>('');
  const [generatingStatus, setGeneratingStatus] = useState<string>('');
  const [roomError, setRoomError] = useState<string>('');

  const targetMastery = Math.max(
    PASSING_MIN_SCORE,
    profile?.masteryStandardTarget ?? PASSING_MIN_SCORE
  );

  const filteredMaterials = useMemo(() => {
    const base =
      selectedGrade === 'ALL'
        ? materials
        : materials.filter((m) => normalizeGradeLevel(m.gradeLevel) === selectedGrade);
    return [...base].sort(
      (a, b) => a.chapterNumber - b.chapterNumber || a.createdAtMs - b.createdAtMs
    );
  }, [materials, selectedGrade]);

  const activeMaterial = useMemo(() => {
    if (filteredMaterials.length === 0) return null;
    const found = filteredMaterials.find((m) => m.id === selectedMaterialId);
    return found ?? filteredMaterials[0];
  }, [filteredMaterials, selectedMaterialId]);

  const isBuiltinChapter = activeMaterial?.ownerId === 'builtin';

  const activeChapterIndex = activeMaterial
    ? filteredMaterials.findIndex((m) => m.id === activeMaterial.id)
    : -1;
  const nextMaterial =
    activeChapterIndex >= 0 && activeChapterIndex + 1 < filteredMaterials.length
      ? filteredMaterials[activeChapterIndex + 1]
      : null;

  const isLastChapterInGrade =
    showGradeTrack &&
    filteredMaterials.length > 0 &&
    activeChapterIndex === filteredMaterials.length - 1;

  const exitJenjangForGrade = showGradeTrack ? getJenjangForExitGrade(selectedGrade) : undefined;

  const chapterQuestions = useMemo(() => {
    if (!activeMaterial) return [];
    return questions.filter(
      (q) =>
        q.bookId === activeMaterial.bookId &&
        (q.chapterNumber === activeMaterial.chapterNumber ||
          q.chapterTitle.toLowerCase() === activeMaterial.chapterTitle.toLowerCase())
    );
  }, [questions, activeMaterial]);

  const sub1Questions = useMemo(
    () => chapterQuestions.filter((q) => q.subPackageIndex === 1),
    [chapterQuestions]
  );
  const sub2Questions = useMemo(
    () => chapterQuestions.filter((q) => q.subPackageIndex === 2),
    [chapterQuestions]
  );
  const sub3Questions = useMemo(
    () => chapterQuestions.filter((q) => q.subPackageIndex === 3),
    [chapterQuestions]
  );

  const activeSubQuestions =
    activeSubPkg === 1 ? sub1Questions : activeSubPkg === 2 ? sub2Questions : sub3Questions;

  const activeDiagram: VisualDiagramSpec | null = useMemo(() => {
    if (!activeMaterial) return null;
    return (
      parseDiagramJson(activeMaterial.diagramJson) ||
      inferDiagramFromText(
        activeMaterial.chapterTitle,
        `${activeMaterial.summary} ${activeMaterial.formulas}`
      )
    );
  }, [activeMaterial]);

  const allChaptersInGradeDone = useMemo(() => {
    if (filteredMaterials.length === 0) return false;
    return filteredMaterials.every((m) =>
      learningProgress.completedChapters.includes(getChapterKey(m))
    );
  }, [filteredMaterials, learningProgress.completedChapters]);

  const activeChapterKey = activeMaterial ? getChapterKey(activeMaterial) : '';

  const isSubDone = (pkg: 1 | 2 | 3) =>
    activeChapterKey
      ? learningProgress.completedSubPackages.includes(`${activeChapterKey}::sub${pkg}`)
      : false;

  const isChapterDone = activeChapterKey
    ? learningProgress.completedChapters.includes(activeChapterKey)
    : false;

  const handleSelectGrade = (grade: string) => {
    setRoomError('');
    setLockNotice('');
    if (showGradeTrack) {
      const status = isGradeUnlocked(grade, learningProgress.completedGrades);
      if (!status.unlocked) {
        setLockNotice(status.reason ?? `Selesaikan jenjang sebelumnya untuk membuka ${grade}.`);
        return;
      }
    }
    setSelectedGrade(grade);
    setSelectedMaterialId('');
    setActiveTab('materi');
    setActiveSubPkg(1);
    setRunningExam(null);
  };

  const handleSelectChapter = (mat: MaterialUnit, idx: number) => {
    setRoomError('');
    setLockNotice('');
    if (showGradeTrack) {
      const lockStatus = isChapterUnlocked(idx, learningProgress.completedChapters, filteredMaterials);
      if (!lockStatus.unlocked) {
        setLockNotice(lockStatus.reason ?? 'Selesaikan bab sebelumnya terlebih dahulu.');
        return;
      }
    }
    setSelectedMaterialId(mat.id);
    setActiveTab('materi');
    setActiveSubPkg(1);
    setRunningExam(null);
  };

  const handleEnrichChapter = async (mat: MaterialUnit) => {
    setRoomError('');
    setEnrichingId(mat.id);
    try {
      const res = await fetch('/api/books/enrich-chapter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookTitle: mat.bookTitle,
          category: mat.category,
          chapterTitle: mat.chapterTitle,
          summary: mat.summary,
          formulas: mat.formulas,
          examples: mat.examples,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        throw new Error(payload.error || 'Gagal menganalisis trik & visual bab.');
      }
      const data = payload.data as { mathTricks?: string; diagram?: VisualDiagramSpec };
      await updateMaterialUnitDetails(mat.id, {
        mathTricks: data.mathTricks || mat.mathTricks,
        diagramJson: serializeDiag(data.diagram) || mat.diagramJson,
      });
    } catch (err) {
      setRoomError(err instanceof Error ? err.message : 'Gagal memperkaya materi bab.');
    } finally {
      setEnrichingId('');
    }
  };

  const generateForSubPackage = async (
    mat: MaterialUnit,
    pkgIdx: 1 | 2 | 3 | 4,
    needed: number
  ) => {
    setRoomError('');
    setGeneratingStatus(`Membuat soal tambahan untuk Subbab ${pkgIdx}...`);
    try {
      const res = await fetch('/api/books/generate-chapter-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookTitle: mat.bookTitle,
          category: mat.category,
          gradeLevel: mat.gradeLevel,
          chapterNumber: mat.chapterNumber,
          chapterTitle: mat.chapterTitle,
          summary: mat.summary,
          definitions: mat.definitions,
          formulas: mat.formulas,
          examples: mat.examples,
          subPackageIndex: pkgIdx,
          count: Math.max(3, Math.min(10, needed)),
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        throw new Error(payload.error || 'Gagal membuat soal sub-paket.');
      }

      const rawList = (payload.data?.questions || []) as Array<{
        bloomLevel?: BloomCode;
        questionType?: ExtractedQuestionDraft['questionType'];
        sourceType?: ExtractedQuestionDraft['sourceType'];
        errorFocus?: ErrorCategory;
        pageNumber?: string;
        indicator?: string;
        prompt?: string;
        options?: string[];
        correctAnswer?: string;
        explanation?: string;
        diagram?: VisualDiagramSpec;
      }>;

      const drafts: ExtractedQuestionDraft[] = rawList.map((q) => ({
        gradeLevel: mat.gradeLevel,
        chapterNumber: mat.chapterNumber,
        chapterTitle: mat.chapterTitle,
        subPackageIndex: pkgIdx,
        pageNumber: q.pageNumber || mat.pageRange || '-',
        bloomLevel: q.bloomLevel || (pkgIdx === 1 ? 'C1' : pkgIdx === 2 ? 'C3' : 'C5'),
        questionType: q.questionType || 'pilihan_ganda',
        sourceType: q.sourceType === 'asli_buku' ? 'asli_buku' : 'pengembangan_buku',
        errorFocus: q.errorFocus || 'konsep',
        indicator: q.indicator || mat.chapterTitle,
        prompt: q.prompt || '',
        options: Array.isArray(q.options) ? q.options.map(String) : [],
        correctAnswer: String(q.correctAnswer || ''),
        explanation: String(q.explanation || ''),
        diagramJson: q.diagram ? JSON.stringify(q.diagram) : '',
      }));

      await appendChapterQuestions(
        {
          bookId: mat.bookId,
          bookTitle: mat.bookTitle,
          category: mat.category,
          gradeLevel: mat.gradeLevel,
        },
        drafts
      );
    } catch (err) {
      setRoomError(err instanceof Error ? err.message : 'Gagal membuat soal otomatis.');
    } finally {
      setGeneratingStatus('');
    }
  };

  const handleStartSubbabExam = (pkg: 1 | 2 | 3) => {
    if (!activeMaterial) return;
    const dedicated =
      pkg === 1 ? sub1Questions : pkg === 2 ? sub2Questions : sub3Questions;
    const pool = dedicated.length > 0 ? [...dedicated, ...chapterQuestions] : chapterQuestions;
    const items = buildTieredExam(
      pool,
      'subbab',
      `${activeChapterKey}::sub${pkg}::${Date.now()}`
    );
    setRunningExam({
      tier: 'subbab',
      title: `Ujian Naik Subbab ${pkg} · Bab ${activeMaterial.chapterNumber}: ${activeMaterial.chapterTitle}`,
      subtitle: `${activeMaterial.gradeLevel} · 15 Soal (${EXAM_TIERS.subbab.pg} PG + ${EXAM_TIERS.subbab.isianSingkat} Isian Singkat + ${EXAM_TIERS.subbab.uraian} Esai)`,
      items,
      subPkg: pkg,
      chapterKey: activeChapterKey,
    });
  };

  const handleStartBabExam = () => {
    if (!activeMaterial) return;
    const items = buildTieredExam(
      chapterQuestions,
      'bab',
      `${activeChapterKey}::bab::${Date.now()}`
    );
    setRunningExam({
      tier: 'bab',
      title: `Ujian Naik Bab ${activeMaterial.chapterNumber}: ${activeMaterial.chapterTitle}`,
      subtitle: `${activeMaterial.gradeLevel} · 30 Soal (${EXAM_TIERS.bab.pg} PG + ${EXAM_TIERS.bab.isianSingkat} Isian Singkat + ${EXAM_TIERS.bab.uraian} Esai)`,
      items,
      chapterKey: activeChapterKey,
    });
  };

  const persistCompletion = async (
    tier: 'subbab' | 'bab',
    chapterKey: string,
    subPkg: 1 | 2 | 3 | undefined,
    passed: boolean
  ) => {
    if (!passed) return;
    if (tier === 'subbab' && subPkg) {
      await markSubPackageCompleted(`${chapterKey}::sub${subPkg}`);
    } else if (tier === 'bab') {
      await markChapterCompleted(chapterKey);
    }
  };

  const handleExamFinish = async (result: TieredExamResult) => {
    if (!runningExam || !activeMaterial) return;
    if (firebaseUser) {
      await recordAssessment({
        subject: activeMaterial.category || subjectLabel,
        topicTitle: runningExam.title,
        activityType: runningExam.tier === 'bab' ? 'evaluasi' : 'latihan',
        bloomLevel: runningExam.tier === 'bab' ? 'C4' : 'C3',
        questionsCount: result.total,
        correctCount: result.correct,
        durationSeconds: result.durationSeconds,
        notes: result.passed
          ? `Lulus ${EXAM_TIERS[runningExam.tier].label} (${result.score}%).`
          : `Skor ${result.score}% · Perlu review ${result.mistakes.length} soal.`,
      });
      if (result.mistakes.length > 0) {
        await recordMistakes(result.mistakes);
      }
    }
    await persistCompletion(
      runningExam.tier,
      runningExam.chapterKey,
      runningExam.subPkg,
      result.passed
    );
  };

  const handleExamPassStatusChange = async (passed: boolean) => {
    if (!runningExam || !passed) return;
    await persistCompletion(
      runningExam.tier,
      runningExam.chapterKey,
      runningExam.subPkg,
      true
    );
  };

  const handleExamPassNext = () => {
    if (!runningExam) return;
    const finished = runningExam;
    setRunningExam(null);
    if (finished.tier === 'subbab') {
      if (finished.subPkg && finished.subPkg < 3) {
        setActiveSubPkg((finished.subPkg + 1) as 1 | 2 | 3);
        setActiveTab('subbab');
      } else {
        setActiveTab('bab');
      }
      return;
    }
    if (nextMaterial) {
      setSelectedMaterialId(nextMaterial.id);
      setActiveTab('materi');
      setActiveSubPkg(1);
    } else if (onOpenCumulativeExam) {
      onOpenCumulativeExam();
    }
  };

  const passNextLabel = runningExam
    ? runningExam.tier === 'subbab'
      ? runningExam.subPkg && runningExam.subPkg < 3
        ? `Lanjut ke Ujian Naik Subbab ${runningExam.subPkg + 1}`
        : 'Lanjut ke Ujian Naik Bab (30 Soal)'
      : nextMaterial
      ? `Lanjut ke Bab ${nextMaterial.chapterNumber}: ${nextMaterial.chapterTitle}`
      : `Lanjut ke Ujian Naik Kelas ${selectedGrade} (80 Soal)`
    : undefined;

  const isMathSubject =
    showGradeTrack || subjectLabel.toLowerCase().includes('matematika');

  return (
    <div className="space-y-5">
      {/* Sequential Grade Track Bar */}
      {showGradeTrack && (
        <section className="rounded-xl border border-[#E5DEC9] bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[#9A7220]" />
              <h2 className="font-display text-sm sm:text-base font-bold text-[#0F2547]">
                Jalur Belajar Berurutan (Kelas 4 SD → Kelas 12 SMA)
              </h2>
            </div>
            <span className="font-mono-nums text-xs text-[#4A5568]">
              {learningProgress.completedGrades.filter((g) => ORDERED_GRADES.includes(g)).length}/
              {ORDERED_GRADES.length} kelas lulus
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {ORDERED_GRADES.map((grade) => {
              const lockStatus = isGradeUnlocked(grade, learningProgress.completedGrades);
              const done = learningProgress.completedGrades.some(
                (g) => normalizeGradeLevel(g) === grade
              );
              const isActive = selectedGrade === grade;

              return (
                <button
                  key={grade}
                  type="button"
                  onClick={() => handleSelectGrade(grade)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-[#0F2547] bg-[#0F2547] text-white'
                      : done
                      ? 'border-[#15803D]/40 bg-[#15803D]/10 text-[#15803D] hover:bg-[#15803D]/15'
                      : lockStatus.unlocked
                      ? 'border-[#E5DEC9] bg-[#FAF7F0] text-[#0F2547] hover:bg-[#F3EDE0]'
                      : 'border-[#E5DEC9] bg-[#F1F5F9] text-[#64748B] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  ) : !lockStatus.unlocked ? (
                    <Lock className="h-3.5 w-3.5 shrink-0" />
                  ) : null}
                  <span>{grade}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Inline Lock / Error Notices */}
      {lockNotice && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-[#C89B3C]/50 bg-[#F3EDE0] px-4 py-3 text-xs sm:text-sm text-[#0F2547]"
        >
          <Lock className="h-4 w-4 text-[#9A7220] shrink-0 mt-0.5" />
          <p className="font-medium">{lockNotice}</p>
        </div>
      )}

      {roomError && (
        <div
          role="alert"
          className="rounded-xl border border-[#DC2626]/35 bg-[#DC2626]/5 px-4 py-3 text-xs sm:text-sm text-[#DC2626] font-medium"
        >
          {roomError}
        </div>
      )}

      {filteredMaterials.length === 0 ? (
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-8 text-center space-y-2">
          <BookOpen className="h-8 w-8 text-[#9A7220] mx-auto" />
          <h3 className="font-display text-lg font-bold text-[#0F2547]">
            Belum Ada Materi untuk {selectedGrade === 'ALL' ? subjectLabel : selectedGrade}
          </h3>
          <p className="text-sm text-[#4A5568]">
            Pilih kelas atau kategori lain yang sudah memiliki buku kurikulum.
          </p>
        </div>
      ) : runningExam ? (
        <TieredExamRunner
          title={runningExam.title}
          subtitle={runningExam.subtitle}
          tier={runningExam.tier}
          items={runningExam.items}
          passingScore={targetMastery}
          onCancel={() => setRunningExam(null)}
          onFinish={handleExamFinish}
          onPassStatusChange={handleExamPassStatusChange}
          passNextLabel={passNextLabel}
          onPassNext={handleExamPassNext}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Chapter List Sidebar */}
          <aside className="lg:col-span-4 rounded-xl border border-[#E5DEC9] bg-white p-4 space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#E5DEC9]">
              <h3 className="font-display text-base font-bold text-[#0F2547]">
                {selectedGrade === 'ALL' ? `Daftar Bab ${subjectLabel}` : `Daftar Bab · ${selectedGrade}`}
              </h3>
              <span className="font-mono-nums text-xs text-[#4A5568]">
                {filteredMaterials.filter((m) =>
                  learningProgress.completedChapters.includes(getChapterKey(m))
                ).length}
                /{filteredMaterials.length}
              </span>
            </div>

            <div className="space-y-2">
              {filteredMaterials.map((mat, idx) => {
                const key = getChapterKey(mat);
                const done = learningProgress.completedChapters.includes(key);
                const lockStatus = showGradeTrack
                  ? isChapterUnlocked(idx, learningProgress.completedChapters, filteredMaterials)
                  : { unlocked: true };
                const isActive = activeMaterial?.id === mat.id;

                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => handleSelectChapter(mat, idx)}
                    className={`w-full text-left rounded-xl border px-3.5 py-3 transition-colors space-y-1 ${
                      isActive
                        ? 'border-[#0F2547] bg-[#0F2547] text-white'
                        : done
                        ? 'border-[#15803D]/35 bg-[#15803D]/[0.06] text-[#0F2547] hover:bg-[#15803D]/10'
                        : lockStatus.unlocked
                        ? 'border-[#E5DEC9] bg-[#FAF7F0] text-[#0F2547] hover:bg-[#F3EDE0]'
                        : 'border-[#E5DEC9] bg-[#F8FAFC] text-[#64748B] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span
                        className={
                          isActive
                            ? 'text-[#C89B3C]'
                            : done
                            ? 'text-[#15803D]'
                            : lockStatus.unlocked
                            ? 'text-[#9A7220]'
                            : 'text-[#64748B]'
                        }
                      >
                        Bab {mat.chapterNumber}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        {done ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Lulus</span>
                          </>
                        ) : !lockStatus.unlocked ? (
                          <>
                            <Lock className="h-3 w-3" />
                            <span>Terkunci</span>
                          </>
                        ) : (
                          <span className="font-normal opacity-80">Aktif</span>
                        )}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold leading-snug line-clamp-2">
                      {mat.chapterTitle}
                    </p>
                  </button>
                );
              })}

              {/* Prominent CTA card after last chapter */}
              {showGradeTrack && (
                <div
                  className={`rounded-xl border p-4 space-y-2.5 mt-3 ${
                    allChaptersInGradeDone
                      ? 'border-[#15803D]/45 bg-[#15803D]/10'
                      : 'border-[#C89B3C]/45 bg-[#F3EDE0]'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <Award
                      className={`h-5 w-5 shrink-0 mt-0.5 ${
                        allChaptersInGradeDone ? 'text-[#15803D]' : 'text-[#9A7220]'
                      }`}
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-[#0F2547]">
                        Lanjut ke Ujian Naik Kelas {selectedGrade} (80 Soal)
                      </p>
                      <p className="text-[11px] text-[#4A5568] leading-relaxed">
                        Gabungan seluruh bab di {selectedGrade} (50 PG + 20 Isian Singkat + 10 Esai).
                        {exitJenjangForGrade
                          ? ` Setelah lulus, dilanjutkan ke ${exitJenjangForGrade.exitExamTitle} (100 Soal).`
                          : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenCumulativeExam?.()}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1A365D] transition-colors"
                    >
                      <span>Buka Ujian Naik Kelas</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#C89B3C]" />
                    </button>
                    {!allChaptersInGradeDone && firebaseUser && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!learningProgress.completedGrades.includes(selectedGrade)) {
                            void toggleGradeCompleted(selectedGrade);
                          }
                        }}
                        className="rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-[11px] font-semibold text-[#4A5568] hover:bg-[#FAF7F0] hidden"
                      >
                        Tandai Selesai
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Main Active Chapter Study Space */}
          {activeMaterial && (
            <section className="lg:col-span-8 rounded-xl border border-[#E5DEC9] bg-white p-5 sm:p-6 space-y-5">
              {/* Chapter Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#9A7220]">
                    {activeMaterial.gradeLevel} · Bab {activeMaterial.chapterNumber} ·{' '}
                    {activeMaterial.bookTitle} (hlm. {activeMaterial.pageRange || '-'})
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2547]">
                    {activeMaterial.chapterTitle}
                  </h2>
                </div>
                {isChapterDone && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D] shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Bab Lulus</span>
                  </span>
                )}
              </div>

              {/* 4 Linear Step Tabs */}
              <nav
                aria-label="Tahapan Belajar Bab"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2"
              >
                {[
                  { id: 'materi' as RoomTab, label: '1. Materi & Animasi', icon: BookOpen },
                  { id: 'trik' as RoomTab, label: '2. Tips & Trik Hitung', icon: Lightbulb },
                  {
                    id: 'subbab' as RoomTab,
                    label: '3. Ujian Naik Subbab',
                    sub: '15 Soal',
                    icon: ClipboardCheck,
                  },
                  {
                    id: 'bab' as RoomTab,
                    label: '4. Ujian Naik Bab',
                    sub: '30 Soal',
                    icon: Award,
                  },
                ].map((step) => {
                  const Icon = step.icon;
                  const active = activeTab === step.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveTab(step.id)}
                      className={`flex flex-col items-start gap-1 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#0F2547] bg-[#0F2547] text-white'
                          : 'border-[#E5DEC9] bg-[#FAF7F0] text-[#0F2547] hover:bg-[#F3EDE0]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold">
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#C89B3C]' : 'text-[#9A7220]'}`} />
                        <span className="truncate">{step.label}</span>
                      </div>
                      {step.sub && (
                        <span
                          className={`font-mono-nums text-[11px] ${
                            active ? 'text-[#E5DEC9]' : 'text-[#64748B]'
                          }`}
                        >
                          {step.sub}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Tab 1: Materi & Animasi */}
              {activeTab === 'materi' && (
                <div className="space-y-5">
                  <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4 sm:p-5 space-y-2">
                    <h3 className="font-display text-base font-bold text-[#0F2547]">
                      Ringkasan Konsep
                    </h3>
                    <div className="text-sm text-[#0F2547] leading-relaxed whitespace-pre-line">
                      <MathText text={activeMaterial.summary} block />
                    </div>
                  </div>

                  {activeMaterial.definitions && (
                    <div className="rounded-xl border border-[#E5DEC9] bg-white p-4 sm:p-5 space-y-2">
                      <h3 className="font-display text-base font-bold text-[#0F2547]">
                        Definisi & Istilah Penting
                      </h3>
                      <div className="text-sm text-[#334155] leading-relaxed whitespace-pre-line">
                        <MathText text={activeMaterial.definitions} block />
                      </div>
                    </div>
                  )}

                  {activeMaterial.formulas && (
                    <div className="rounded-xl border border-[#C89B3C]/40 bg-[#FAF7F0] p-4 sm:p-5 space-y-3">
                      <h3 className="font-display text-base font-bold text-[#0F2547]">
                        Rumus & Persamaan Matematika
                      </h3>
                      <MathFormulaBlock text={activeMaterial.formulas} />
                    </div>
                  )}

                  {isMathSubject && (
                    <InteractiveMathAnimation
                      gradeLevel={activeMaterial.gradeLevel}
                      chapterNumber={activeMaterial.chapterNumber}
                      chapterTitle={activeMaterial.chapterTitle}
                      formulas={activeMaterial.formulas}
                    />
                  )}

                  {activeDiagram && (
                    <div className="rounded-xl border border-[#E5DEC9] bg-white p-4">
                      <AcademicDiagramRenderer spec={activeDiagram} />
                    </div>
                  )}

                  {activeMaterial.examples && (
                    <div className="rounded-xl border border-[#E5DEC9] bg-white p-4 sm:p-5 space-y-2">
                      <h3 className="font-display text-base font-bold text-[#0F2547]">
                        Contoh Soal & Pembahasan
                      </h3>
                      <div className="text-sm text-[#0F2547] leading-relaxed whitespace-pre-line">
                        <MathText text={activeMaterial.examples} block />
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('trik')}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors"
                    >
                      <span>Lanjut: Tips & Trik Hitung</span>
                      <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
                    </button>
                  </div>
                </div>
              )}

              {/* Tab 2: Tips & Trik Hitung */}
              {activeTab === 'trik' && (
                <div className="space-y-5">
                  <div className="rounded-xl border border-[#C89B3C]/45 bg-[#FAF7F0] p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-[#9A7220]" />
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#0F2547]">
                          Tips & Trik Hitung Cepat Bab {activeMaterial.chapterNumber}
                        </h3>
                      </div>

                      {!isBuiltinChapter && (
                        <button
                          type="button"
                          disabled={enrichingId === activeMaterial.id}
                          onClick={() => void handleEnrichChapter(activeMaterial)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#C89B3C]/60 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2547] hover:bg-[#F3EDE0] disabled:opacity-50"
                        >
                          {enrichingId === activeMaterial.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Sparkles className="h-3.5 w-3.5 text-[#9A7220]" />
                          )}
                          <span>Analisis Visual & Trik</span>
                        </button>
                      )}
                    </div>

                    {activeMaterial.mathTricks ? (
                      <div className="text-sm text-[#0F2547] leading-relaxed whitespace-pre-line">
                        <MathText text={activeMaterial.mathTricks} block />
                      </div>
                    ) : (
                      <p className="text-sm text-[#4A5568]">
                        Gunakan konsep dasar pada tab Materi & Animasi untuk mempercepat langkah perhitungan.
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('materi')}
                      className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F2547] hover:bg-[#F3EDE0]"
                    >
                      ← Kembali ke Materi
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('subbab')}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors"
                    >
                      <span>Lanjut: Ujian Naik Subbab (15 Soal)</span>
                      <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
                    </button>
                  </div>
                </div>
              )}

              {/* Tab 3: Ujian Naik Subbab (15 Soal = 5 PG + 5 IS + 5 Esai) */}
              {activeTab === 'subbab' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {([1, 2, 3] as Array<1 | 2 | 3>).map((pkg) => {
                      const done = isSubDone(pkg);
                      const count =
                        pkg === 1
                          ? sub1Questions.length
                          : pkg === 2
                          ? sub2Questions.length
                          : sub3Questions.length;
                      const active = activeSubPkg === pkg;

                      return (
                        <button
                          key={pkg}
                          type="button"
                          onClick={() => setActiveSubPkg(pkg)}
                          className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                            active
                              ? 'border-[#0F2547] bg-[#0F2547] text-white'
                              : done
                              ? 'border-[#15803D]/40 bg-[#15803D]/10 text-[#15803D]'
                              : 'border-[#E5DEC9] bg-[#FAF7F0] text-[#0F2547] hover:bg-[#F3EDE0]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-bold">
                            <span>Subbab {pkg}</span>
                            {done && <CheckCircle2 className="h-4 w-4" />}
                          </div>
                          <p
                            className={`text-[11px] mt-0.5 font-mono-nums ${
                              active ? 'text-[#E5DEC9]' : 'text-[#64748B]'
                            }`}
                          >
                            {count} butir sumber · 15 soal ujian
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-5 space-y-4">
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-bold text-[#0F2547]">
                        Ujian Naik Subbab {activeSubPkg} · 15 Soal ({EXAM_TIERS.subbab.minutes} Menit)
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5568]">
                        Komposisi soal: <strong>{EXAM_TIERS.subbab.pg} Pilihan Ganda</strong> +{' '}
                        <strong>{EXAM_TIERS.subbab.isianSingkat} Isian Singkat</strong> +{' '}
                        <strong>{EXAM_TIERS.subbab.uraian} Isian / Esai</strong>. Target lulus{' '}
                        <span className="font-mono-nums font-bold text-[#0F2547]">
                          {targetMastery}%
                        </span>
                        .
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      <div className="rounded-lg border border-[#E5DEC9] bg-white p-3">
                        <p className="font-mono-nums text-xl font-bold text-[#0F2547]">
                          {EXAM_TIERS.subbab.pg}
                        </p>
                        <p className="text-[11px] text-[#4A5568]">Pilihan Ganda</p>
                      </div>
                      <div className="rounded-lg border border-[#E5DEC9] bg-white p-3">
                        <p className="font-mono-nums text-xl font-bold text-[#0F2547]">
                          {EXAM_TIERS.subbab.isianSingkat}
                        </p>
                        <p className="text-[11px] text-[#4A5568]">Isian Singkat</p>
                      </div>
                      <div className="rounded-lg border border-[#E5DEC9] bg-white p-3">
                        <p className="font-mono-nums text-xl font-bold text-[#0F2547]">
                          {EXAM_TIERS.subbab.uraian}
                        </p>
                        <p className="text-[11px] text-[#4A5568]">Isian / Esai</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        disabled={chapterQuestions.length === 0}
                        onClick={() => handleStartSubbabExam(activeSubPkg)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D] disabled:opacity-50 transition-colors"
                      >
                        <Play className="h-4 w-4 text-[#C89B3C]" />
                        <span>Mulai Ujian Naik Subbab {activeSubPkg} (15 Soal)</span>
                      </button>

                      {!isBuiltinChapter && activeSubQuestions.length < 10 && (
                        <button
                          type="button"
                          disabled={Boolean(generatingStatus)}
                          onClick={() =>
                            void generateForSubPackage(
                              activeMaterial,
                              activeSubPkg,
                              10 - activeSubQuestions.length
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#C89B3C]/60 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2547] hover:bg-[#F3EDE0] disabled:opacity-50"
                        >
                          {generatingStatus ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Sparkles className="h-3.5 w-3.5 text-[#9A7220]" />
                          )}
                          <span>{generatingStatus || 'Tambah Soal Otomatis'}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('trik')}
                      className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F2547] hover:bg-[#F3EDE0]"
                    >
                      ← Kembali ke Tips & Trik
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('bab')}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors"
                    >
                      <span>Lanjut: Ujian Naik Bab (30 Soal)</span>
                      <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
                    </button>
                  </div>
                </div>
              )}

              {/* Tab 4: Ujian Naik Bab (30 Soal = 10 PG + 10 IS + 10 Esai) */}
              {activeTab === 'bab' && (
                <div className="space-y-5">
                  <div className="rounded-xl border border-[#C89B3C]/45 bg-[#FAF7F0] p-5 space-y-4">
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-bold text-[#0F2547]">
                        Ujian Naik Bab {activeMaterial.chapterNumber} · 30 Soal ({EXAM_TIERS.bab.minutes} Menit)
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5568]">
                        Komposisi soal: <strong>{EXAM_TIERS.bab.pg} Pilihan Ganda</strong> +{' '}
                        <strong>{EXAM_TIERS.bab.isianSingkat} Isian Singkat</strong> +{' '}
                        <strong>{EXAM_TIERS.bab.uraian} Isian / Esai</strong>. Lulus minimal{' '}
                        <span className="font-mono-nums font-bold text-[#0F2547]">
                          {targetMastery}%
                        </span>{' '}
                        untuk membuka bab berikutnya secara otomatis.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      <div className="rounded-lg border border-[#E5DEC9] bg-white p-3">
                        <p className="font-mono-nums text-xl font-bold text-[#0F2547]">
                          {EXAM_TIERS.bab.pg}
                        </p>
                        <p className="text-[11px] text-[#4A5568]">Pilihan Ganda</p>
                      </div>
                      <div className="rounded-lg border border-[#E5DEC9] bg-white p-3">
                        <p className="font-mono-nums text-xl font-bold text-[#0F2547]">
                          {EXAM_TIERS.bab.isianSingkat}
                        </p>
                        <p className="text-[11px] text-[#4A5568]">Isian Singkat</p>
                      </div>
                      <div className="rounded-lg border border-[#E5DEC9] bg-white p-3">
                        <p className="font-mono-nums text-xl font-bold text-[#0F2547]">
                          {EXAM_TIERS.bab.uraian}
                        </p>
                        <p className="text-[11px] text-[#4A5568]">Isian / Esai</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        disabled={chapterQuestions.length === 0}
                        onClick={handleStartBabExam}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D] disabled:opacity-50 transition-colors"
                      >
                        <Play className="h-4 w-4 text-[#C89B3C]" />
                        <span>Mulai Ujian Naik Bab (30 Soal)</span>
                      </button>

                      {isChapterDone && nextMaterial && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedMaterialId(nextMaterial.id);
                            setActiveTab('materi');
                            setActiveSubPkg(1);
                          }}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#15803D]/40 bg-[#15803D]/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#15803D] hover:bg-[#15803D]/15"
                        >
                          <span>Lanjut ke Bab {nextMaterial.chapterNumber}</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      )}

                      {isLastChapterInGrade && onOpenCumulativeExam && (
                        <button
                          type="button"
                          onClick={onOpenCumulativeExam}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#C89B3C]/60 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0F2547] hover:bg-[#F3EDE0]"
                        >
                          <Award className="h-4 w-4 text-[#9A7220]" />
                          <span>Lanjut ke Ujian Naik Kelas {selectedGrade} (80 Soal)</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-start">
                    <button
                      type="button"
                      onClick={() => setActiveTab('subbab')}
                      className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F2547] hover:bg-[#F3EDE0]"
                    >
                      ← Kembali ke Ujian Naik Subbab
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
