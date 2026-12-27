import type { QuestionItem } from '../types/user';
import {
  K8_BOOK_ID,
  K8_BOOK_TITLE,
  K8_CREATED_MS,
  KELAS_8_BOOK,
  KELAS_8_MATERIALS,
} from './mathKelas8Materials';
import { RAW_K8_QUESTIONS_A } from './mathKelas8QuestionsA';
import { RAW_K8_QUESTIONS_B } from './mathKelas8QuestionsB';

const ALL_RAW_K8 = [...RAW_K8_QUESTIONS_A, ...RAW_K8_QUESTIONS_B];
const pkgCounters = new Map<string, number>();

export { KELAS_8_BOOK, KELAS_8_MATERIALS };

export const KELAS_8_QUESTIONS: QuestionItem[] = ALL_RAW_K8.map((q, idx) => {
  const key = `${q.chapterNumber}-${q.subPackageIndex}`;
  const num = (pkgCounters.get(key) ?? 0) + 1;
  pkgCounters.set(key, num);
  return {
    id: `builtin-mat-k8-b${q.chapterNumber}-p${q.subPackageIndex}-q${String(num).padStart(2, '0')}`,
    ownerId: 'builtin',
    bookId: K8_BOOK_ID,
    bookTitle: K8_BOOK_TITLE,
    category: 'Matematika',
    gradeLevel: 'Kelas 8 SMP',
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
    createdAtMs: K8_CREATED_MS + idx,
  };
});
