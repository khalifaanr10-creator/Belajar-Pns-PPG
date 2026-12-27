import type { QuestionItem } from '../types/user';
import {
  K5_BOOK_ID,
  K5_BOOK_TITLE,
  K5_CREATED_MS,
  KELAS_5_BOOK,
  KELAS_5_MATERIALS,
} from './mathKelas5Materials';
import { RAW_K5_QUESTIONS_A } from './mathKelas5QuestionsA';
import { RAW_K5_QUESTIONS_B } from './mathKelas5QuestionsB';

const ALL_RAW_K5 = [...RAW_K5_QUESTIONS_A, ...RAW_K5_QUESTIONS_B];
const pkgCounters = new Map<string, number>();

export { KELAS_5_BOOK, KELAS_5_MATERIALS };

export const KELAS_5_QUESTIONS: QuestionItem[] = ALL_RAW_K5.map((q, idx) => {
  const key = `${q.chapterNumber}-${q.subPackageIndex}`;
  const num = (pkgCounters.get(key) ?? 0) + 1;
  pkgCounters.set(key, num);
  return {
    id: `builtin-mat-k5-b${q.chapterNumber}-p${q.subPackageIndex}-q${String(num).padStart(2, '0')}`,
    ownerId: 'builtin',
    bookId: K5_BOOK_ID,
    bookTitle: K5_BOOK_TITLE,
    category: 'Matematika',
    gradeLevel: 'Kelas 5 SD',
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
    createdAtMs: K5_CREATED_MS + idx,
  };
});
