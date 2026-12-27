import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { BLOOM_LEVELS } from '../data/demoDashboard';
import {
  SCHEMA_LIMITS,
  type ActivityType,
  type BloomCode,
} from '../types/user';

interface AssessmentRecorderModalProps {
  open: boolean;
  onClose: () => void;
  availableSubjects: string[];
}

export function AssessmentRecorderModal({
  open,
  onClose,
  availableSubjects,
}: AssessmentRecorderModalProps) {
  const { recordAssessment } = useAuth();
  const [subject, setSubject] = useState(availableSubjects[0] || 'Matematika');
  const [topicTitle, setTopicTitle] = useState('');
  const [activityType, setActivityType] = useState<ActivityType>('latihan');
  const [bloomLevel, setBloomLevel] = useState<BloomCode>('C2');
  const [questionsCount, setQuestionsCount] = useState(10);
  const [correctCount, setCorrectCount] = useState(8);
  const [durationSeconds, setDurationSeconds] = useState(300);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (topicTitle.trim().length < SCHEMA_LIMITS.TOPIC_TITLE_MIN) {
      setErrorMsg('Judul materi/topik minimal 2 karakter.');
      return;
    }
    if (correctCount > questionsCount) {
      setErrorMsg('Jumlah jawaban benar tidak boleh melebihi jumlah soal.');
      return;
    }

    setSaving(true);
    try {
      await recordAssessment({
        subject,
        topicTitle,
        activityType,
        bloomLevel,
        questionsCount,
        correctCount,
        durationSeconds,
        notes,
      });
      setTopicTitle('');
      setNotes('');
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menyimpan riwayat penilaian.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2547]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-catat-penilaian"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl border border-[#E5DEC9] bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5DEC9]">
          <div>
            <h2 id="modal-catat-penilaian" className="font-display text-lg font-bold text-[#0F2547]">
              Catat Riwayat Penilaian Belajar
            </h2>
            <p className="mt-1 text-xs text-[#4A5568]">
              Hasil penilaian disimpan permanen ke akun Google Anda di database Firestore.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="rounded-lg p-1.5 text-[#4A5568] hover:bg-[#F3EDE0] hover:text-[#0F2547]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rec-subject" className="block text-xs font-semibold text-[#0F2547] mb-1">
                Mata Pelajaran
              </label>
              <select
                id="rec-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3 py-2 text-sm text-[#0F2547] focus:border-[#0F2547] focus:outline-none"
              >
                {availableSubjects.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="rec-type" className="block text-xs font-semibold text-[#0F2547] mb-1">
                Jenis Penilaian
              </label>
              <select
                id="rec-type"
                value={activityType}
                onChange={(e) => setActivityType(e.target.value as ActivityType)}
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3 py-2 text-sm text-[#0F2547] focus:border-[#0F2547] focus:outline-none"
              >
                <option value="latihan">Latihan Soal</option>
                <option value="evaluasi">Evaluasi Bab</option>
                <option value="simulasi">Simulasi Ujian</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="rec-topic" className="block text-xs font-semibold text-[#0F2547] mb-1">
              Judul Materi / Topik
            </label>
            <input
              id="rec-topic"
              type="text"
              maxLength={SCHEMA_LIMITS.TOPIC_TITLE_MAX}
              value={topicTitle}
              onChange={(e) => setTopicTitle(e.target.value)}
              placeholder="Contoh: Operasi Hitung Pecahan Campuran"
              className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3.5 py-2 text-sm text-[#0F2547] focus:border-[#0F2547] focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label htmlFor="rec-bloom" className="block text-xs font-semibold text-[#0F2547] mb-1">
                Level Bloom
              </label>
              <select
                id="rec-bloom"
                value={bloomLevel}
                onChange={(e) => setBloomLevel(e.target.value as BloomCode)}
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-2.5 py-2 text-sm text-[#0F2547] focus:border-[#0F2547] focus:outline-none"
              >
                {BLOOM_LEVELS.map((b) => (
                  <option key={b.code} value={b.code}>
                    {b.code}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="rec-total" className="block text-xs font-semibold text-[#0F2547] mb-1">
                Total Soal
              </label>
              <input
                id="rec-total"
                type="number"
                min={SCHEMA_LIMITS.QUESTIONS_MIN}
                max={SCHEMA_LIMITS.QUESTIONS_MAX}
                value={questionsCount}
                onChange={(e) => {
                  const val = Math.max(1, Number(e.target.value) || 1);
                  setQuestionsCount(val);
                  if (correctCount > val) setCorrectCount(val);
                }}
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3 py-2 text-sm font-mono-nums text-[#0F2547] focus:border-[#0F2547] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="rec-correct" className="block text-xs font-semibold text-[#0F2547] mb-1">
                Benar
              </label>
              <input
                id="rec-correct"
                type="number"
                min={0}
                max={questionsCount}
                value={correctCount}
                onChange={(e) =>
                  setCorrectCount(Math.max(0, Math.min(questionsCount, Number(e.target.value) || 0)))
                }
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3 py-2 text-sm font-mono-nums text-[#0F2547] focus:border-[#0F2547] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="rec-duration" className="block text-xs font-semibold text-[#0F2547] mb-1">
                Durasi (dtk)
              </label>
              <input
                id="rec-duration"
                type="number"
                min={1}
                max={SCHEMA_LIMITS.DURATION_MAX}
                value={durationSeconds}
                onChange={(e) => setDurationSeconds(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3 py-2 text-sm font-mono-nums text-[#0F2547] focus:border-[#0F2547] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="rec-notes" className="block text-xs font-semibold text-[#0F2547] mb-1">
              Catatan Belajar (Opsional)
            </label>
            <textarea
              id="rec-notes"
              rows={2}
              maxLength={SCHEMA_LIMITS.NOTES_MAX}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ringkasan bagian yang sudah paham atau perlu diulang"
              className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3.5 py-2 text-sm text-[#0F2547] focus:border-[#0F2547] focus:outline-none"
            />
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-[#DC2626]" role="alert">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E5DEC9]">
            <span className="text-xs font-mono-nums text-[#4A5568]">
              Nilai: <strong className="text-[#0F2547]">{((correctCount / Math.max(1, questionsCount)) * 100).toFixed(1)}%</strong>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[#E5DEC9] bg-white px-4 py-2 text-sm font-medium text-[#0F2547] hover:bg-[#F3EDE0]"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1A365D] disabled:opacity-50"
              >
                <CheckCircle2 className="h-4 w-4 text-[#C89B3C]" />
                <span>{saving ? 'Menyimpan...' : 'Simpan Penilaian'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
