import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Lock,
  Play,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  EXAM_TIERS,
  JENJANG_GROUPS,
  buildTieredExam,
  getNextUnlockedTarget,
  isGradeUnlocked,
  isJenjangExamUnlocked,
  normalizeGradeLevel,
  type ExamSectionQuestion,
  type ExamTierId,
  type JenjangGroup,
} from '../utils/examBuilder';
import { TieredExamRunner, type TieredExamResult } from './TieredExamRunner';

interface CumulativeExamViewProps {
  onOpenMaterialsClick: () => void;
  onReviewWeaknessClick: () => void;
}

type ExamMode = 'kelas' | 'jenjang' | 'ppg';

interface ActiveExamState {
  mode: ExamMode;
  tier: ExamTierId;
  title: string;
  subtitle: string;
  items: ExamSectionQuestion[];
  completionKey?: string;
  targetGrade?: string;
  jenjangGroup?: JenjangGroup;
}

export function CumulativeExamView({
  onOpenMaterialsClick,
  onReviewWeaknessClick,
}: CumulativeExamViewProps) {
  const {
    firebaseUser,
    profile,
    questions,
    learningProgress,
    toggleGradeCompleted,
    recordAssessment,
    recordMistakes,
  } = useAuth();

  const [selectedMode, setSelectedMode] = useState<ExamMode>('kelas');
  const [selectedGrade, setSelectedGrade] = useState<string>('Kelas 4 SD');
  const [selectedJenjangId, setSelectedJenjangId] = useState<'SD' | 'SMP' | 'SMA'>('SD');
  const [lockNotice, setLockNotice] = useState<string>('');
  const [activeExam, setActiveExam] = useState<ActiveExamState | null>(null);

  const targetMastery = Math.max(90, profile?.masteryStandardTarget ?? 90);
  const selectedJenjang =
    JENJANG_GROUPS.find((j) => j.id === selectedJenjangId) ?? JENJANG_GROUPS[0];

  const markPassedKeyIfNeeded = async (key?: string) => {
    if (!key) return;
    if (learningProgress.completedGrades.includes(key)) return;
    await toggleGradeCompleted(key);
  };

  const countQuestionsForGrade = (grade: string) =>
    questions.filter((q) => normalizeGradeLevel(q.gradeLevel) === grade).length;

  const countQuestionsForJenjang = (group: JenjangGroup) =>
    questions.filter((q) => group.grades.includes(normalizeGradeLevel(q.gradeLevel))).length;

  const activePool = useMemo(() => {
    if (selectedMode === 'ppg') return questions;
    if (selectedMode === 'jenjang') {
      const matched = questions.filter((q) =>
        selectedJenjang.grades.includes(normalizeGradeLevel(q.gradeLevel))
      );
      return matched.length > 0 ? matched : questions;
    }
    const matched = questions.filter(
      (q) => normalizeGradeLevel(q.gradeLevel) === selectedGrade
    );
    return matched.length > 0 ? matched : questions;
  }, [selectedMode, selectedGrade, selectedJenjang, questions]);

  const handleSelectGrade = (grade: string) => {
    setLockNotice('');
    const lock = isGradeUnlocked(grade, learningProgress.completedGrades);
    if (!lock.unlocked) {
      setLockNotice(lock.reason ?? `Selesaikan jenjang sebelumnya untuk membuka ${grade}.`);
      return;
    }
    setSelectedMode('kelas');
    setSelectedGrade(grade);
  };

  const handleSelectJenjang = (group: JenjangGroup) => {
    setLockNotice('');
    const lock = isJenjangExamUnlocked(group, learningProgress.completedGrades);
    if (!lock.unlocked) {
      setLockNotice(lock.reason ?? `Selesaikan seluruh kelas di ${group.title} terlebih dahulu.`);
      return;
    }
    setSelectedMode('jenjang');
    setSelectedJenjangId(group.id);
  };

  const handleStartExam = () => {
    setLockNotice('');
    if (questions.length === 0) return;

    if (selectedMode === 'kelas') {
      const lock = isGradeUnlocked(selectedGrade, learningProgress.completedGrades);
      if (!lock.unlocked) {
        setLockNotice(lock.reason ?? `Selesaikan jenjang sebelumnya untuk membuka ${selectedGrade}.`);
        return;
      }
      const items = buildTieredExam(activePool, 'kelas', `kelas::${selectedGrade}::${Date.now()}`);
      setActiveExam({
        mode: 'kelas',
        tier: 'kelas',
        title: `Ujian Naik Kelas · ${selectedGrade}`,
        subtitle: `Gabungan seluruh bab ${selectedGrade} · 80 Soal (50 PG + 20 Isian Singkat + 10 Esai)`,
        items,
        completionKey: selectedGrade,
        targetGrade: selectedGrade,
      });
      return;
    }

    if (selectedMode === 'jenjang') {
      const lock = isJenjangExamUnlocked(selectedJenjang, learningProgress.completedGrades);
      if (!lock.unlocked) {
        setLockNotice(lock.reason ?? `Selesaikan seluruh kelas pada ${selectedJenjang.title}.`);
        return;
      }
      const items = buildTieredExam(
        activePool,
        'jenjang',
        `jenjang::${selectedJenjang.id}::${Date.now()}`
      );
      setActiveExam({
        mode: 'jenjang',
        tier: 'jenjang',
        title: selectedJenjang.exitExamTitle,
        subtitle: `Gabungan ${selectedJenjang.grades.join(', ')} · 100 Soal (70 PG + 20 Isian Singkat + 10 Esai)`,
        items,
        completionKey: selectedJenjang.completionKey,
        jenjangGroup: selectedJenjang,
      });
      return;
    }

    const items = buildTieredExam(questions, 'jenjang', `ppg::${Date.now()}`);
    setActiveExam({
      mode: 'ppg',
      tier: 'jenjang',
      title: 'Simulasi Lengkap PPG & PNS',
      subtitle: 'Gabungan seluruh jenjang & bank soal · 100 Soal (70 PG + 20 Isian Singkat + 10 Esai)',
      items,
    });
  };

  const handleFinishExam = async (result: TieredExamResult) => {
    if (!activeExam) return;
    if (firebaseUser) {
      await recordAssessment({
        subject: 'Campuran',
        topicTitle: activeExam.title,
        activityType: 'simulasi',
        bloomLevel: 'C4',
        questionsCount: result.total,
        correctCount: result.correct,
        durationSeconds: result.durationSeconds,
        notes: result.passed
          ? `Lulus ${activeExam.title} (${result.score}%).`
          : `Skor ${result.score}% · Perlu review ${result.mistakes.length} soal.`,
      });
      if (result.mistakes.length > 0) {
        await recordMistakes(result.mistakes);
      }
    }
    if (result.passed && activeExam.completionKey) {
      await markPassedKeyIfNeeded(activeExam.completionKey);
    }
  };

  const handlePassStatusChange = async (passed: boolean) => {
    if (!activeExam || !passed || !activeExam.completionKey) return;
    await markPassedKeyIfNeeded(activeExam.completionKey);
  };

  const getPassNextAction = () => {
    if (!activeExam) return { label: undefined, handler: undefined };
    if (activeExam.mode === 'kelas' && activeExam.targetGrade) {
      const next = getNextUnlockedTarget(activeExam.targetGrade);
      if (next.type === 'jenjang') {
        const jg = JENJANG_GROUPS.find((j) => j.exitGrade === activeExam.targetGrade);
        if (jg) {
          return {
            label: `Lanjut ke ${jg.exitExamTitle} (100 Soal)`,
            handler: () => {
              setActiveExam(null);
              setSelectedMode('jenjang');
              setSelectedJenjangId(jg.id);
            },
          };
        }
      }
      if (next.type === 'kelas' && next.grade) {
        return {
          label: `Lanjut ke ${next.grade}`,
          handler: () => {
            setActiveExam(null);
            setSelectedMode('kelas');
            setSelectedGrade(next.grade!);
          },
        };
      }
    }
    if (activeExam.mode === 'jenjang' && activeExam.jenjangGroup) {
      const idx = JENJANG_GROUPS.findIndex((j) => j.id === activeExam.jenjangGroup!.id);
      if (idx >= 0 && idx + 1 < JENJANG_GROUPS.length) {
        const nextGrade = JENJANG_GROUPS[idx + 1].grades[0];
        return {
          label: `Lanjut ke ${nextGrade}`,
          handler: () => {
            setActiveExam(null);
            setSelectedMode('kelas');
            setSelectedGrade(nextGrade);
          },
        };
      }
    }
    return {
      label: 'Lihat Laporan & Peta Kelemahan',
      handler: () => {
        setActiveExam(null);
        onReviewWeaknessClick();
      },
    };
  };

  if (activeExam) {
    const nextAction = getPassNextAction();
    return (
      <TieredExamRunner
        title={activeExam.title}
        subtitle={activeExam.subtitle}
        tier={activeExam.tier}
        items={activeExam.items}
        passingScore={targetMastery}
        onCancel={() => setActiveExam(null)}
        onFinish={handleFinishExam}
        onPassStatusChange={handlePassStatusChange}
        passNextLabel={nextAction.label}
        onPassNext={nextAction.handler}
      />
    );
  }

  const activeTierCfg = selectedMode === 'kelas' ? EXAM_TIERS.kelas : EXAM_TIERS.jenjang;

  return (
    <div className="space-y-6">
      {/* Inline Lock Notice */}
      {lockNotice && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-[#C89B3C]/50 bg-[#F3EDE0] px-4 py-3 text-xs sm:text-sm text-[#0F2547]"
        >
          <Lock className="h-4 w-4 text-[#9A7220] shrink-0 mt-0.5" />
          <p className="font-medium">{lockNotice}</p>
        </div>
      )}

      {/* Visual Progression Map grouped by SD / SMP / SMA */}
      <section className="space-y-4">
        {JENJANG_GROUPS.map((group) => {
          const jenjangLock = isJenjangExamUnlocked(group, learningProgress.completedGrades);
          const jenjangDone = learningProgress.completedGrades.includes(group.completionKey);
          const isJenjangSelected =
            selectedMode === 'jenjang' && selectedJenjangId === group.id;

          return (
            <div
              key={group.id}
              className="rounded-xl border border-[#E5DEC9] bg-white p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DEC9]">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-[#9A7220]" />
                  <h2 className="font-display text-lg font-bold text-[#0F2547]">{group.title}</h2>
                </div>
                <span className="font-mono-nums text-xs text-[#4A5568]">
                  {
                    group.grades.filter((g) =>
                      learningProgress.completedGrades.some((cg) => normalizeGradeLevel(cg) === g)
                    ).length
                  }
                  /{group.grades.length} kelas lulus
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {group.grades.map((grade) => {
                  const lock = isGradeUnlocked(grade, learningProgress.completedGrades);
                  const done = learningProgress.completedGrades.some(
                    (g) => normalizeGradeLevel(g) === grade
                  );
                  const isSel = selectedMode === 'kelas' && selectedGrade === grade;
                  const qCount = countQuestionsForGrade(grade);

                  return (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => handleSelectGrade(grade)}
                      className={`rounded-xl border p-4 text-left transition-colors space-y-1.5 ${
                        isSel
                          ? 'border-[#0F2547] bg-[#0F2547] text-white'
                          : done
                          ? 'border-[#15803D]/40 bg-[#15803D]/[0.07] text-[#0F2547] hover:bg-[#15803D]/12'
                          : lock.unlocked
                          ? 'border-[#E5DEC9] bg-[#FAF7F0] text-[#0F2547] hover:bg-[#F3EDE0]'
                          : 'border-[#E5DEC9] bg-[#F8FAFC] text-[#64748B] hover:bg-[#F1F5F9]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold">
                        <span>{grade}</span>
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                        ) : !lock.unlocked ? (
                          <Lock className="h-3.5 w-3.5" />
                        ) : null}
                      </div>
                      <p
                        className={`text-[11px] font-medium ${
                          isSel ? 'text-[#C89B3C]' : 'text-[#9A7220]'
                        }`}
                      >
                        Ujian Naik Kelas · 80 Soal
                      </p>
                      <p
                        className={`font-mono-nums text-[11px] ${
                          isSel ? 'text-[#E5DEC9]' : 'text-[#64748B]'
                        }`}
                      >
                        {qCount} soal tersedia
                      </p>
                    </button>
                  );
                })}

                {/* Ujian Naik Jenjang Exit Card */}
                <button
                  type="button"
                  onClick={() => handleSelectJenjang(group)}
                  className={`rounded-xl border p-4 text-left transition-colors space-y-1.5 ${
                    isJenjangSelected
                      ? 'border-[#0F2547] bg-[#0F2547] text-white'
                      : jenjangDone
                      ? 'border-[#15803D]/45 bg-[#15803D]/10 text-[#0F2547] hover:bg-[#15803D]/15'
                      : jenjangLock.unlocked
                      ? 'border-[#C89B3C]/60 bg-[#F3EDE0] text-[#0F2547] hover:bg-[#EAE1CE]'
                      : 'border-[#E5DEC9] bg-[#F8FAFC] text-[#64748B] hover:bg-[#F1F5F9]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="truncate">{group.exitExamTitle}</span>
                    {jenjangDone ? (
                      <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" />
                    ) : !jenjangLock.unlocked ? (
                      <Lock className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <Award className="h-4 w-4 text-[#9A7220] shrink-0" />
                    )}
                  </div>
                  <p
                    className={`text-[11px] font-medium ${
                      isJenjangSelected ? 'text-[#C89B3C]' : 'text-[#9A7220]'
                    }`}
                  >
                    Ujian Naik Jenjang · 100 Soal
                  </p>
                  <p
                    className={`font-mono-nums text-[11px] ${
                      isJenjangSelected ? 'text-[#E5DEC9]' : 'text-[#64748B]'
                    }`}
                  >
                    {countQuestionsForJenjang(group)} soal gabungan · {group.nextLabel}
                  </p>
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Simulasi Lengkap PPG & PNS option */}
      <button
        type="button"
        onClick={() => {
          setLockNotice('');
          setSelectedMode('ppg');
        }}
        className={`w-full rounded-xl border p-5 text-left transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          selectedMode === 'ppg'
            ? 'border-[#0F2547] bg-[#0F2547] text-white'
            : 'border-[#C89B3C]/45 bg-[#F3EDE0] text-[#0F2547] hover:bg-[#EAE1CE]'
        }`}
      >
        <div className="flex items-start gap-3">
          <Sparkles
            className={`h-5 w-5 shrink-0 mt-0.5 ${
              selectedMode === 'ppg' ? 'text-[#C89B3C]' : 'text-[#9A7220]'
            }`}
          />
          <div>
            <p className="font-display text-base font-bold">
              Simulasi Lengkap PPG & PNS (Seluruh Bank Soal)
            </p>
            <p
              className={`text-xs sm:text-sm mt-0.5 ${
                selectedMode === 'ppg' ? 'text-[#E5DEC9]' : 'text-[#4A5568]'
              }`}
            >
              100 soal campuran (70 PG + 20 Isian Singkat + 10 Esai) dari seluruh kelas 4–12 dan kategori PPG/PNS.
            </p>
          </div>
        </div>
        <span
          className={`font-mono-nums text-xs font-bold shrink-0 ${
            selectedMode === 'ppg' ? 'text-[#C89B3C]' : 'text-[#9A7220]'
          }`}
        >
          {questions.length} butir tersedia
        </span>
      </button>

      {/* Selected Exam Launch Card */}
      <section className="rounded-xl border border-[#C89B3C]/50 bg-white p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold text-[#9A7220]">Paket Ujian Dipilih</p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F2547]">
              {selectedMode === 'kelas'
                ? `Ujian Naik Kelas · ${selectedGrade}`
                : selectedMode === 'jenjang'
                ? selectedJenjang.exitExamTitle
                : 'Simulasi Lengkap PPG & PNS'}
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5568]">
              Durasi <strong className="text-[#0F2547]">{activeTierCfg.minutes} menit</strong> ·
              Target lulus <strong className="text-[#0F2547]">{targetMastery}%</strong> ·
              Cakupan{' '}
              {selectedMode === 'kelas'
                ? `seluruh bab di ${selectedGrade}`
                : selectedMode === 'jenjang'
                ? selectedJenjang.grades.join(', ')
                : 'seluruh materi Kelas 4–12 & PPG/PNS'}
            </p>
          </div>

          <button
            type="button"
            disabled={activePool.length === 0}
            onClick={handleStartExam}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F2547] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1A365D] disabled:opacity-50 transition-colors shrink-0"
          >
            <Play className="h-4 w-4 text-[#C89B3C]" />
            <span>Mulai Ujian ({activeTierCfg.total} Soal)</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4">
            <p className="font-mono-nums text-2xl font-bold text-[#0F2547]">{activeTierCfg.pg}</p>
            <p className="text-xs text-[#4A5568] mt-0.5">Bag. A · Pilihan Ganda</p>
          </div>
          <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4">
            <p className="font-mono-nums text-2xl font-bold text-[#0F2547]">
              {activeTierCfg.isianSingkat}
            </p>
            <p className="text-xs text-[#4A5568] mt-0.5">Bag. B · Isian Singkat</p>
          </div>
          <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4">
            <p className="font-mono-nums text-2xl font-bold text-[#0F2547]">
              {activeTierCfg.uraian}
            </p>
            <p className="text-xs text-[#4A5568] mt-0.5">Bag. C · Isian / Esai</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E5DEC9]">
          <button
            type="button"
            onClick={onOpenMaterialsClick}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2547] hover:underline"
          >
            <ClipboardCheck className="h-4 w-4 text-[#9A7220]" />
            <span>Pelajari Materi per Bab Dulu</span>
          </button>
          <button
            type="button"
            onClick={onReviewWeaknessClick}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2547] hover:underline"
          >
            <span>Lihat Peta Kelemahan di Laporan</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
