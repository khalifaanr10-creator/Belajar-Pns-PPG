import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileText,
  HelpCircle,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import type { ErrorCategory, NewMistakeInput } from '../types/user';
import {
  EXAM_TIERS,
  gradeExamAnswer,
  type ExamSectionKey,
  type ExamSectionQuestion,
  type ExamTierId,
} from '../utils/examBuilder';
import {
  AcademicDiagramRenderer,
  inferDiagramFromText,
  parseDiagramJson,
} from './AcademicDiagramRenderer';
import { MathText } from './MathText';

export interface SectionStatSummary {
  section: ExamSectionKey;
  label: string;
  correct: number;
  total: number;
}

export interface TieredExamResult {
  score: number;
  correct: number;
  total: number;
  passed: boolean;
  durationSeconds: number;
  mistakes: NewMistakeInput[];
  sectionStats: SectionStatSummary[];
}

export interface TieredExamRunnerProps {
  title: string;
  subtitle?: string;
  tier: ExamTierId;
  items: ExamSectionQuestion[];
  passingScore: number;
  onCancel?: () => void;
  onFinish: (result: TieredExamResult) => Promise<void> | void;
  onPassStatusChange?: (passed: boolean, result: TieredExamResult) => Promise<void> | void;
  passNextLabel?: string;
  onPassNext?: () => void;
}

const SECTION_META: Record<ExamSectionKey, { title: string; short: string; desc: string }> = {
  A: {
    title: 'Bagian A: Pilihan Ganda',
    short: 'Bag. A · PG',
    desc: 'Pilih satu jawaban paling tepat.',
  },
  B: {
    title: 'Bagian B: Isian Singkat',
    short: 'Bag. B · Isian Singkat',
    desc: 'Tuliskan angka, pecahan (mis. 3/4), atau jawaban singkat.',
  },
  C: {
    title: 'Bagian C: Isian / Esai',
    short: 'Bag. C · Esai',
    desc: 'Tuliskan langkah penyelesaian dan jawaban akhir secara runtut.',
  },
};

const ERROR_LABELS: Record<ErrorCategory, string> = {
  konsep: 'Pemahaman Konsep',
  perhitungan: 'Langkah Perhitungan / Rumus',
  grafik_bangun: 'Membaca Grafik / Bangun',
  ketelitian: 'Ketelitian Membaca Soal',
};

function formatDuration(totalSecs: number): string {
  const s = Math.max(0, Math.floor(totalSecs));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function TieredExamRunner({
  title,
  subtitle,
  tier,
  items,
  passingScore,
  onCancel,
  onFinish,
  onPassStatusChange,
  passNextLabel,
  onPassNext,
}: TieredExamRunnerProps) {
  const tierConfig = EXAM_TIERS[tier];
  const initialSeconds = tierConfig.minutes * 60;

  const [phase, setPhase] = useState<'running' | 'result'>('running');
  const [activeSection, setActiveSection] = useState<ExamSectionKey>('A');
  const [activeIndexInSection, setActiveIndexInSection] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selfChecks, setSelfChecks] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(initialSeconds);
  const [elapsedSecs, setElapsedSecs] = useState<number>(0);
  const [confirmUnanswered, setConfirmUnanswered] = useState<boolean>(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedPass, setSubmittedPass] = useState<boolean>(false);
  const [timeUpTriggered, setTimeUpTriggered] = useState<boolean>(false);

  const answersRef = useRef(answers);
  const elapsedRef = useRef(elapsedSecs);
  answersRef.current = answers;
  elapsedRef.current = elapsedSecs;

  const sectionItems = useMemo(() => {
    const map: Record<ExamSectionKey, ExamSectionQuestion[]> = { A: [], B: [], C: [] };
    for (const item of items) {
      map[item.section].push(item);
    }
    return map;
  }, [items]);

  const currentSectionList = sectionItems[activeSection];
  const safeIndex = Math.min(activeIndexInSection, Math.max(0, currentSectionList.length - 1));
  const currentItem = currentSectionList[safeIndex] ?? null;

  const totalAnswered = useMemo(
    () => items.filter((it) => (answers[it.instanceId] ?? '').trim().length > 0).length,
    [items, answers]
  );

  const unansweredCount = items.length - totalAnswered;

  const computeEvaluation = (
    ansMap: Record<string, string>,
    checkMap: Record<string, boolean>,
    duration: number
  ) => {
    const evalRows = items.map((item) => {
      const userAnswer = ansMap[item.instanceId] ?? '';
      const selfVal = item.section === 'C' ? checkMap[item.instanceId] : undefined;
      const isCorrect = gradeExamAnswer(item, userAnswer, selfVal);
      return { item, userAnswer, isCorrect };
    });

    const correct = evalRows.filter((r) => r.isCorrect).length;
    const total = items.length;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    const passed = score >= passingScore;

    const sectionStats: SectionStatSummary[] = (['A', 'B', 'C'] as ExamSectionKey[]).map((sec) => {
      const secRows = evalRows.filter((r) => r.item.section === sec);
      return {
        section: sec,
        label: SECTION_META[sec].title,
        correct: secRows.filter((r) => r.isCorrect).length,
        total: secRows.length,
      };
    });

    const mistakes: NewMistakeInput[] = evalRows
      .filter((r) => !r.isCorrect)
      .map((r) => ({
        gradeLevel: r.item.question.gradeLevel || 'Umum',
        category: r.item.question.category || 'Matematika',
        chapterTitle: r.item.question.chapterTitle || title,
        bloomLevel: r.item.question.bloomLevel,
        errorCategory: r.item.question.errorFocus,
        questionPrompt: r.item.question.prompt.slice(0, 260),
        detailNote: `${tierConfig.label} · ${r.item.sectionLabel} · ${ERROR_LABELS[r.item.question.errorFocus]}`,
      }));

    return {
      evalRows,
      result: {
        score,
        correct,
        total,
        passed,
        durationSeconds: Math.max(10, duration),
        mistakes,
        sectionStats,
      } satisfies TieredExamResult,
    };
  };

  const finalizeExam = async () => {
    if (submitting || phase === 'result') return;
    setSubmitting(true);
    setConfirmUnanswered(false);
    try {
      const { result } = computeEvaluation(answersRef.current, selfChecks, elapsedRef.current);
      setSubmittedPass(result.passed);
      setPhase('result');
      await onFinish(result);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setElapsedSecs((prev) => prev + 1);
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setTimeUpTriggered(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (timeUpTriggered && phase === 'running') {
      void finalizeExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeUpTriggered]);

  const handleRequestSubmit = () => {
    if (unansweredCount > 0) {
      setConfirmUnanswered(true);
      return;
    }
    void finalizeExam();
  };

  const handleSwitchSection = (sec: ExamSectionKey) => {
    setActiveSection(sec);
    setActiveIndexInSection(0);
  };

  const handlePrevQuestion = () => {
    if (safeIndex > 0) {
      setActiveIndexInSection(safeIndex - 1);
      return;
    }
    if (activeSection === 'B' && sectionItems.A.length > 0) {
      setActiveSection('A');
      setActiveIndexInSection(sectionItems.A.length - 1);
    } else if (activeSection === 'C') {
      if (sectionItems.B.length > 0) {
        setActiveSection('B');
        setActiveIndexInSection(sectionItems.B.length - 1);
      } else if (sectionItems.A.length > 0) {
        setActiveSection('A');
        setActiveIndexInSection(sectionItems.A.length - 1);
      }
    }
  };

  const handleNextQuestion = () => {
    if (safeIndex + 1 < currentSectionList.length) {
      setActiveIndexInSection(safeIndex + 1);
      return;
    }
    if (activeSection === 'A' && sectionItems.B.length > 0) {
      setActiveSection('B');
      setActiveIndexInSection(0);
    } else if (activeSection === 'B' && sectionItems.C.length > 0) {
      setActiveSection('C');
      setActiveIndexInSection(0);
    }
  };

  const handleToggleSelfCheck = async (instanceId: string, correctVal: boolean) => {
    const nextChecks = { ...selfChecks, [instanceId]: correctVal };
    setSelfChecks(nextChecks);
    const { result } = computeEvaluation(answers, nextChecks, elapsedSecs);
    if (result.passed !== submittedPass) {
      setSubmittedPass(result.passed);
      if (onPassStatusChange) {
        await onPassStatusChange(result.passed, result);
      }
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setSelfChecks({});
    setSecondsLeft(initialSeconds);
    setElapsedSecs(0);
    setTimeUpTriggered(false);
    setConfirmUnanswered(false);
    setActiveSection('A');
    setActiveIndexInSection(0);
    setReviewFilter('all');
    setSubmittedPass(false);
    setPhase('running');
  };

  const liveEvaluation = useMemo(
    () => (phase === 'result' ? computeEvaluation(answers, selfChecks, elapsedSecs) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [phase, answers, selfChecks, elapsedSecs, items, passingScore]
  );

  const isFirstOverall = activeSection === 'A' && safeIndex === 0;
  const isLastOverall =
    (activeSection === 'C' && safeIndex >= currentSectionList.length - 1) ||
    (activeSection === 'B' && sectionItems.C.length === 0 && safeIndex >= currentSectionList.length - 1);

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-[#E5DEC9] bg-white p-8 text-center space-y-3">
        <HelpCircle className="h-8 w-8 text-[#9A7220] mx-auto" />
        <p className="text-sm text-[#0F2547] font-semibold">Soal ujian belum tersedia pada cakupan ini.</p>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-4 py-2 text-xs font-semibold text-[#0F2547] hover:bg-[#F3EDE0]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali</span>
          </button>
        )}
      </div>
    );
  }

  if (phase === 'result' && liveEvaluation) {
    const { evalRows, result } = liveEvaluation;
    const byGrade = new Map<string, { total: number; correct: number }>();
    const byError: Record<ErrorCategory, number> = {
      konsep: 0,
      perhitungan: 0,
      grafik_bangun: 0,
      ketelitian: 0,
    };

    for (const row of evalRows) {
      const gKey = `${row.item.question.gradeLevel || 'Umum'} · Bab ${row.item.question.chapterNumber}`;
      const prev = byGrade.get(gKey) ?? { total: 0, correct: 0 };
      prev.total += 1;
      if (row.isCorrect) prev.correct += 1;
      byGrade.set(gKey, prev);
      if (!row.isCorrect) {
        byError[row.item.question.errorFocus] += 1;
      }
    }

    const filteredRows = reviewFilter === 'wrong' ? evalRows.filter((r) => !r.isCorrect) : evalRows;
    const essayRows = evalRows.filter((r) => r.item.section === 'C');

    return (
      <div className="space-y-6">
        {/* Summary Banner */}
        <section
          className={`rounded-xl border p-6 space-y-4 ${
            result.passed
              ? 'border-[#15803D]/40 bg-[#15803D]/5'
              : 'border-[#D97706]/45 bg-[#D97706]/5'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              {result.passed ? (
                <Award className="h-8 w-8 text-[#15803D] shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="h-8 w-8 text-[#D97706] shrink-0 mt-0.5" />
              )}
              <div>
                <p
                  className={`text-xs font-bold uppercase tracking-wider ${
                    result.passed ? 'text-[#15803D]' : 'text-[#D97706]'
                  }`}
                >
                  {result.passed ? 'Lulus Ujian' : 'Belum Mencapai Standar Kelulusan'}
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0F2547] mt-0.5">{title}</h2>
                <p className="text-sm text-[#4A5568] mt-1">
                  Target lulus {passingScore}% · Waktu pengerjaan{' '}
                  <span className="font-mono-nums font-semibold text-[#0F2547]">
                    {formatDuration(result.durationSeconds)}
                  </span>
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <p
                className={`font-mono-nums text-4xl font-bold ${
                  result.passed ? 'text-[#15803D]' : 'text-[#0F2547]'
                }`}
              >
                {result.score}%
              </p>
              <p className="font-mono-nums text-xs text-[#4A5568]">
                {result.correct} / {result.total} benar
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {result.passed && onPassNext && passNextLabel && (
              <button
                type="button"
                onClick={onPassNext}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors"
              >
                <span>{passNextLabel}</span>
                <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
              </button>
            )}
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2547] hover:bg-[#FAF7F0] transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulangi Ujian</span>
            </button>
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-4 py-2.5 text-sm font-semibold text-[#0F2547] hover:bg-[#F3EDE0] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali</span>
              </button>
            )}
          </div>
        </section>

        {/* Breakdown per Section A/B/C */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {result.sectionStats.map((stat) => {
            const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
            return (
              <div
                key={stat.section}
                className="rounded-xl border border-[#E5DEC9] bg-white p-4 space-y-2"
              >
                <p className="text-xs font-bold text-[#9A7220]">{SECTION_META[stat.section].short}</p>
                <p className="text-sm font-semibold text-[#0F2547]">{stat.label}</p>
                <div className="flex items-baseline justify-between pt-1">
                  <span className="font-mono-nums text-2xl font-bold text-[#0F2547]">{pct}%</span>
                  <span className="font-mono-nums text-xs text-[#4A5568]">
                    {stat.correct}/{stat.total} benar
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#F3EDE0] overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      pct >= passingScore ? 'bg-[#15803D]' : pct >= 60 ? 'bg-[#D97706]' : 'bg-[#DC2626]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </section>

        {/* Breakdown by Grade/Chapter & Error Focus */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 space-y-3">
            <h3 className="font-display text-base font-bold text-[#0F2547]">
              Akurasi per Kelas & Bab
            </h3>
            <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
              {Array.from(byGrade.entries()).map(([label, st]) => {
                const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
                return (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3.5 py-2 text-xs"
                  >
                    <span className="font-medium text-[#0F2547] truncate">{label}</span>
                    <span
                      className={`font-mono-nums font-bold shrink-0 ${
                        pct >= passingScore ? 'text-[#15803D]' : 'text-[#DC2626]'
                      }`}
                    >
                      {st.correct}/{st.total} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 space-y-3">
            <h3 className="font-display text-base font-bold text-[#0F2547]">
              Fokus Kesalahan yang Perlu Diperbaiki
            </h3>
            <div className="space-y-2">
              {(Object.keys(byError) as ErrorCategory[]).map((cat) => (
                <div
                  key={cat}
                  className="flex items-center justify-between rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3.5 py-2 text-xs"
                >
                  <span className="font-medium text-[#0F2547]">{ERROR_LABELS[cat]}</span>
                  <span
                    className={`font-mono-nums font-bold ${
                      byError[cat] > 0 ? 'text-[#DC2626]' : 'text-[#15803D]'
                    }`}
                  >
                    {byError[cat]} salah
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Self-check prompt for Section C Essay */}
        {essayRows.length > 0 && (
          <section className="rounded-xl border border-[#C89B3C]/45 bg-[#F3EDE0] p-5 space-y-1.5">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#9A7220]" />
              <h3 className="font-display text-base font-bold text-[#0F2547]">
                Koreksi Mandiri Bagian C (Esai)
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#4A5568]">
              Bandingkan langkah jawaban esai Anda dengan pembahasan di bawah. Gunakan tombol{' '}
              <strong className="text-[#15803D]">Saya Benar</strong> atau{' '}
              <strong className="text-[#DC2626]">Perlu Diperbaiki</strong> untuk memperbarui skor akhir secara langsung.
            </p>
          </section>
        )}

        {/* Detailed KaTeX Pembahasan */}
        <section className="rounded-xl border border-[#E5DEC9] bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5DEC9]">
            <h3 className="font-display text-lg font-bold text-[#0F2547]">
              Pembahasan Lengkap ({filteredRows.length} soal)
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  reviewFilter === 'all'
                    ? 'bg-[#0F2547] text-white'
                    : 'border border-[#E5DEC9] bg-[#FAF7F0] text-[#0F2547]'
                }`}
              >
                Semua ({evalRows.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  reviewFilter === 'wrong'
                    ? 'bg-[#DC2626] text-white'
                    : 'border border-[#E5DEC9] bg-[#FAF7F0] text-[#0F2547]'
                }`}
              >
                Salah Saja ({evalRows.filter((r) => !r.isCorrect).length})
              </button>
            </div>
          </div>

          {filteredRows.length === 0 ? (
            <p className="text-sm text-[#15803D] font-semibold py-4 text-center">
              Semua jawaban pada filter ini sudah tepat!
            </p>
          ) : (
            <div className="space-y-4">
              {filteredRows.map(({ item, userAnswer, isCorrect }, idx) => {
                const diag =
                  parseDiagramJson(item.question.diagramJson) ||
                  inferDiagramFromText(item.question.prompt);
                const selfValue = selfChecks[item.instanceId];

                return (
                  <article
                    key={item.instanceId}
                    className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                      isCorrect
                        ? 'border-[#15803D]/35 bg-[#15803D]/[0.03]'
                        : 'border-[#DC2626]/35 bg-[#DC2626]/[0.03]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#9A7220]">
                        {SECTION_META[item.section].short} · #{idx + 1} · {item.question.gradeLevel} · Bab{' '}
                        {item.question.chapterNumber} · {item.question.bloomLevel}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-bold ${
                          isCorrect ? 'text-[#15803D]' : 'text-[#DC2626]'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Benar</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" />
                            <span>Perlu Diperbaiki</span>
                          </>
                        )}
                      </span>
                    </div>

                    {diag && <AcademicDiagramRenderer spec={diag} compact />}

                    <div className="text-sm sm:text-base font-medium text-[#0F2547] leading-relaxed">
                      <MathText text={item.question.prompt} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div className="rounded-lg border border-[#E5DEC9] bg-white p-3 space-y-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                          Jawaban Anda
                        </p>
                        <div className="text-[#0F2547] whitespace-pre-line">
                          {userAnswer.trim() ? (
                            <MathText text={userAnswer} />
                          ) : (
                            <span className="text-[#94A3B8] italic">(Tidak dijawab)</span>
                          )}
                        </div>
                      </div>
                      <div className="rounded-lg border border-[#15803D]/30 bg-white p-3 space-y-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
                          Kunci Jawaban
                        </p>
                        <div className="text-[#0F2547] font-medium">
                          <MathText text={item.question.correctAnswer} />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-3.5 text-xs sm:text-sm text-[#334155] leading-relaxed">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F2547] mb-1">
                        Pembahasan
                      </p>
                      <MathText text={item.question.explanation} />
                    </div>

                    {item.section === 'C' && (
                      <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                        <span className="text-xs text-[#4A5568] mr-1">Koreksi Mandiri Esai:</span>
                        <button
                          type="button"
                          onClick={() => void handleToggleSelfCheck(item.instanceId, true)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            selfValue === true || (selfValue === undefined && isCorrect)
                              ? 'border-[#15803D] bg-[#15803D] text-white'
                              : 'border-[#E5DEC9] bg-white text-[#15803D] hover:bg-[#15803D]/10'
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Saya Benar</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleToggleSelfCheck(item.instanceId, false)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            selfValue === false || (selfValue === undefined && !isCorrect)
                              ? 'border-[#DC2626] bg-[#DC2626] text-white'
                              : 'border-[#E5DEC9] bg-white text-[#DC2626] hover:bg-[#DC2626]/10'
                          }`}
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Perlu Diperbaiki</span>
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // Running phase
  const progressPct = items.length > 0 ? Math.round((totalAnswered / items.length) * 100) : 0;
  const activeDiagram = currentItem
    ? parseDiagramJson(currentItem.question.diagramJson) ||
      inferDiagramFromText(currentItem.question.prompt)
    : null;
  const currentAnswer = currentItem ? answers[currentItem.instanceId] ?? '' : '';
  const isLowTime = secondsLeft <= 180;

  return (
    <div className="space-y-4">
      {/* Sticky distraction-free exam header */}
      <div className="sticky top-0 z-20 rounded-xl border border-[#C89B3C]/50 bg-[#0F2547] text-white p-4 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-display text-base sm:text-lg font-bold truncate">{title}</h2>
            <p className="text-xs text-[#E5DEC9]/90 truncate">
              {subtitle ?? `${tierConfig.label} · ${items.length} soal (${tierConfig.pg} PG + ${tierConfig.isianSingkat} Isian Singkat + ${tierConfig.uraian} Esai)`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-nums text-xs sm:text-sm font-bold ${
                isLowTime
                  ? 'border-[#DC2626] bg-[#DC2626]/20 text-[#FCA5A5]'
                  : 'border-white/20 bg-white/10 text-white'
              }`}
              aria-live="polite"
            >
              <Clock className="h-4 w-4" />
              <span>{formatDuration(secondsLeft)}</span>
            </div>

            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                Keluar
              </button>
            )}

            <button
              type="button"
              disabled={submitting}
              onClick={handleRequestSubmit}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C89B3C] px-3.5 py-1.5 text-xs sm:text-sm font-bold text-[#0F2547] hover:bg-[#D8AD50] transition-colors disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{submitting ? 'Menilai...' : 'Kumpulkan & Nilai'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-[#E5DEC9]">
            <span>Progres Jawaban</span>
            <span className="font-mono-nums font-semibold">
              {totalAnswered} / {items.length} terjawab ({progressPct}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full bg-[#C89B3C] transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Inline unanswered confirmation banner */}
      {confirmUnanswered && (
        <div
          role="alert"
          className="rounded-xl border border-[#D97706]/50 bg-[#D97706]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="h-5 w-5 text-[#D97706] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#0F2547]">
              <p className="font-bold">
                Masih ada {unansweredCount} soal yang belum dijawab.
              </p>
              <p className="text-[#4A5568]">
                Yakin ingin mengumpulkan sekarang? Soal kosong akan dinilai salah.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmUnanswered(false)}
              className="rounded-lg border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2547] hover:bg-[#FAF7F0]"
            >
              Lanjut Mengerjakan
            </button>
            <button
              type="button"
              onClick={() => void finalizeExam()}
              className="rounded-lg bg-[#0F2547] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1A365D]"
            >
              Ya, Kumpulkan Sekarang
            </button>
          </div>
        </div>
      )}

      {/* 3-section tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {(['A', 'B', 'C'] as ExamSectionKey[]).map((sec) => {
          const list = sectionItems[sec];
          const answeredInSec = list.filter((it) => (answers[it.instanceId] ?? '').trim().length > 0).length;
          const isActive = activeSection === sec;
          return (
            <button
              key={sec}
              type="button"
              onClick={() => handleSwitchSection(sec)}
              className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                isActive
                  ? 'border-[#0F2547] bg-[#0F2547] text-white'
                  : 'border-[#E5DEC9] bg-white text-[#0F2547] hover:bg-[#FAF7F0]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-bold">{SECTION_META[sec].title}</span>
                <span
                  className={`font-mono-nums text-xs font-bold ${
                    isActive
                      ? 'text-[#C89B3C]'
                      : answeredInSec === list.length && list.length > 0
                      ? 'text-[#15803D]'
                      : 'text-[#64748B]'
                  }`}
                >
                  {answeredInSec}/{list.length}
                </span>
              </div>
              <p
                className={`mt-0.5 text-[11px] truncate ${
                  isActive ? 'text-[#E5DEC9]/90' : 'text-[#64748B]'
                }`}
              >
                {SECTION_META[sec].desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Compact numbered navigator for active section */}
      {currentSectionList.length > 0 && (
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-3.5 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-[#4A5568]">
            <span className="font-semibold text-[#0F2547]">
              Navigasi Nomor · {SECTION_META[activeSection].title}
            </span>
            <span>Klik nomor untuk berpindah cepat</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {currentSectionList.map((it, idx) => {
              const answered = (answers[it.instanceId] ?? '').trim().length > 0;
              const isCur = idx === safeIndex;
              return (
                <button
                  key={it.instanceId}
                  type="button"
                  onClick={() => setActiveIndexInSection(idx)}
                  aria-label={`Soal ${idx + 1} ${answered ? 'sudah dijawab' : 'belum dijawab'}`}
                  className={`h-8 min-w-[2rem] px-1.5 rounded-md border font-mono-nums text-xs font-bold transition-colors ${
                    isCur
                      ? 'border-[#0F2547] bg-[#0F2547] text-white'
                      : answered
                      ? 'border-[#15803D]/50 bg-[#15803D]/15 text-[#15803D]'
                      : 'border-[#E5DEC9] bg-[#FAF7F0] text-[#4A5568] hover:bg-[#F3EDE0]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active question card */}
      {currentItem && (
        <section className="rounded-xl border border-[#E5DEC9] bg-white p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DEC9] text-xs text-[#4A5568]">
            <span className="font-bold text-[#9A7220]">
              {SECTION_META[currentItem.section].title} · Soal {safeIndex + 1} dari{' '}
              {currentSectionList.length}
            </span>
            <span>
              {currentItem.question.gradeLevel} · Bab {currentItem.question.chapterNumber} · Level{' '}
              {currentItem.question.bloomLevel}
            </span>
          </div>

          {activeDiagram && <AcademicDiagramRenderer spec={activeDiagram} compact />}

          <div className="text-base sm:text-lg font-medium text-[#0F2547] leading-relaxed">
            <MathText text={currentItem.question.prompt} />
          </div>

          {currentItem.section === 'A' && currentItem.question.options.length > 0 ? (
            <div className="grid grid-cols-1 gap-2.5">
              {currentItem.question.options.map((opt, optIdx) => {
                const selected = currentAnswer === opt;
                return (
                  <label
                    key={optIdx}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 text-sm sm:text-base cursor-pointer transition-colors ${
                      selected
                        ? 'border-[#0F2547] bg-[#0F2547]/[0.05] font-medium text-[#0F2547]'
                        : 'border-[#E5DEC9] bg-[#FAF7F0]/60 hover:bg-[#F3EDE0]/70 text-[#0F2547]'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`exam-${currentItem.instanceId}`}
                      value={opt}
                      checked={selected}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentItem.instanceId]: e.target.value,
                        }))
                      }
                      className="mt-1 accent-[#0F2547] shrink-0"
                    />
                    <span className="min-w-0 flex-1">
                      <MathText text={opt} />
                    </span>
                  </label>
                );
              })}
            </div>
          ) : currentItem.section === 'B' ? (
            <div className="space-y-2">
              <label
                htmlFor={`short-${currentItem.instanceId}`}
                className="block text-xs font-semibold text-[#4A5568]"
              >
                Jawaban Singkat (angka, pecahan seperti 3/4, atau kata kunci):
              </label>
              <input
                id={`short-${currentItem.instanceId}`}
                type="text"
                value={currentAnswer}
                onChange={(e) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [currentItem.instanceId]: e.target.value,
                  }))
                }
                placeholder="Ketik jawaban singkat Anda di sini..."
                className="w-full rounded-xl border border-[#C89B3C]/50 bg-[#FAF7F0] px-4 py-3 text-sm sm:text-base font-medium text-[#0F2547] focus:border-[#0F2547] focus:outline-none focus:ring-2 focus:ring-[#0F2547]/15"
              />
            </div>
          ) : (
            <div className="space-y-2">
              <label
                htmlFor={`essay-${currentItem.instanceId}`}
                className="block text-xs font-semibold text-[#4A5568]"
              >
                Jawaban Uraian / Esai (tuliskan langkah perhitungan atau penalaran):
              </label>
              <textarea
                id={`essay-${currentItem.instanceId}`}
                rows={5}
                value={currentAnswer}
                onChange={(e) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [currentItem.instanceId]: e.target.value,
                  }))
                }
                placeholder="Tuliskan langkah penyelesaian Anda secara runtut, misalnya Diketahui -> Ditanya -> Rumus -> Perhitungan -> Kesimpulan..."
                className="w-full rounded-xl border border-[#C89B3C]/50 bg-[#FAF7F0] px-4 py-3 text-sm sm:text-base text-[#0F2547] focus:border-[#0F2547] focus:outline-none focus:ring-2 focus:ring-[#0F2547]/15 leading-relaxed"
              />
            </div>
          )}

          {/* Previous / Next navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E5DEC9]">
            <button
              type="button"
              disabled={isFirstOverall}
              onClick={handlePrevQuestion}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F2547] hover:bg-[#F3EDE0] disabled:opacity-40 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Sebelumnya</span>
            </button>

            <span className="font-mono-nums text-xs text-[#64748B]">
              {currentItem.sectionLabel} · {safeIndex + 1}/{currentSectionList.length}
            </span>

            {isLastOverall ? (
              <button
                type="button"
                disabled={submitting}
                onClick={handleRequestSubmit}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors disabled:opacity-60"
              >
                <Send className="h-4 w-4 text-[#C89B3C]" />
                <span>Selesai & Nilai Ujian</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors"
              >
                <span>Berikutnya</span>
                <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
