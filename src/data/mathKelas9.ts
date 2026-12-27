import type { QuestionItem } from '../types/user';
import {
  K9_BOOK_ID,
  K9_BOOK_TITLE,
  K9_CREATED_MS,
  KELAS_9_BOOK,
  KELAS_9_MATERIALS,
} from './mathKelas9Materials';
import { RAW_K9_QUESTIONS_A } from './mathKelas9QuestionsA';
import { RAW_K9_QUESTIONS_B } from './mathKelas9QuestionsB';

const ALL_RAW_K9 = [...RAW_K9_QUESTIONS_A, ...RAW_K9_QUESTIONS_B];
const pkgCounters = new Map<string, number>();

export { KELAS_9_BOOK, KELAS_9_MATERIALS };

export const KELAS_9_QUESTIONS: QuestionItem[] = ALL_RAW_K9.map((q, idx) => {
  const key = `${q.chapterNumber}-${q.subPackageIndex}`;
  const num = (pkgCounters.get(key) ?? 0) + 1;
  pkgCounters.set(key, num);
  return {
    id: `builtin-mat-k9-b${q.chapterNumber}-p${q.subPackageIndex}-q${String(num).padStart(2, '0')}`,
    ownerId: 'builtin',
    bookId: K9_BOOK_ID,
    bookTitle: K9_BOOK_TITLE,
    category: 'Matematika',
    gradeLevel: 'Kelas 9 SMP',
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
    createdAtMs: K9_CREATED_MS + idx,
  };
});
