import type { QuestionItem } from '../types/user';
import {
  K10_BOOK_ID,
  K10_BOOK_TITLE,
  K10_CREATED_MS,
  KELAS_10_BOOK,
  KELAS_10_MATERIALS,
} from './mathKelas10Materials';
import { RAW_K10_QUESTIONS_A } from './mathKelas10QuestionsA';
import { RAW_K10_QUESTIONS_B } from './mathKelas10QuestionsB';

const ALL_RAW_K10 = [...RAW_K10_QUESTIONS_A, ...RAW_K10_QUESTIONS_B];
const pkgCounters = new Map<string, number>();

export { KELAS_10_BOOK, KELAS_10_MATERIALS };

export const KELAS_10_QUESTIONS: QuestionItem[] = ALL_RAW_K10.map((q, idx) => {
  const key = `${q.chapterNumber}-${q.subPackageIndex}`;
  const num = (pkgCounters.get(key) ?? 0) + 1;
  pkgCounters.set(key, num);
  return {
    id: `builtin-mat-k10-b${q.chapterNumber}-p${q.subPackageIndex}-q${String(num).padStart(2, '0')}`,
    ownerId: 'builtin',
    bookId: K10_BOOK_ID,
    bookTitle: K10_BOOK_TITLE,
    category: 'Matematika',
    gradeLevel: 'Kelas 10 SMA',
    chapterNumber: q.chapterNumber,
    chapterTitle: q.chapterTitle,
    subPackageIndex: q.subPackageIndex,
    pageNumber: q.pageNumber,
    bloomLevel: q.bloomLevel,
    questionType: 'pilihan_ganda',
    sourceType: q.subPackageIndex === 4 ? 'asli_buku' : 'pengembangan_buku',
    errorFocus: q.errorFocus,
    indicator: q.indicator,
    prompt: q.prompt,
    options: q.options,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    diagramJson: q.diagramJson || '',
    createdAtMs: K10_CREATED_MS + idx,
  };
});
