import type { QuestionItem } from '../types/user';
import {
  K6_BOOK_ID,
  K6_BOOK_TITLE,
  K6_CREATED_MS,
  KELAS_6_BOOK,
  KELAS_6_MATERIALS,
} from './mathKelas6Materials';
import { RAW_K6_QUESTIONS_A } from './mathKelas6QuestionsA';
import { RAW_K6_QUESTIONS_B } from './mathKelas6QuestionsB';

const ALL_RAW_K6 = [...RAW_K6_QUESTIONS_A, ...RAW_K6_QUESTIONS_B];
const pkgCounters = new Map<string, number>();

export { KELAS_6_BOOK, KELAS_6_MATERIALS };

export const KELAS_6_QUESTIONS: QuestionItem[] = ALL_RAW_K6.map((q, idx) => {
  const key = `${q.chapterNumber}-${q.subPackageIndex}`;
  const num = (pkgCounters.get(key) ?? 0) + 1;
  pkgCounters.set(key, num);
  return {
    id: `builtin-mat-k6-b${q.chapterNumber}-p${q.subPackageIndex}-q${String(num).padStart(2, '0')}`,
    ownerId: 'builtin',
    bookId: K6_BOOK_ID,
    bookTitle: K6_BOOK_TITLE,
    category: 'Matematika',
    gradeLevel: 'Kelas 6 SD',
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
    createdAtMs: K6_CREATED_MS + idx,
  };
});
