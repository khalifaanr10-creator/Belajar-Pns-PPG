import type { QuestionItem } from '../types/user';
import {
  K11_BOOK_ID,
  K11_BOOK_TITLE,
  K11_CREATED_MS,
  KELAS_11_BOOK,
  KELAS_11_MATERIALS,
} from './mathKelas11Materials';
import { RAW_K11_QUESTIONS_A } from './mathKelas11QuestionsA';
import { RAW_K11_QUESTIONS_B } from './mathKelas11QuestionsB';

const ALL_RAW_K11 = [...RAW_K11_QUESTIONS_A, ...RAW_K11_QUESTIONS_B];
const pkgCounters = new Map<string, number>();

export { KELAS_11_BOOK, KELAS_11_MATERIALS };

export const KELAS_11_QUESTIONS: QuestionItem[] = ALL_RAW_K11.map((q, idx) => {
  const key = `${q.chapterNumber}-${q.subPackageIndex}`;
  const num = (pkgCounters.get(key) ?? 0) + 1;
  pkgCounters.set(key, num);
  return {
    id: `builtin-mat-k11-b${q.chapterNumber}-p${q.subPackageIndex}-q${String(num).padStart(2, '0')}`,
    ownerId: 'builtin',
    bookId: K11_BOOK_ID,
    bookTitle: K11_BOOK_TITLE,
    category: 'Matematika',
    gradeLevel: 'Kelas 11 SMA',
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
    createdAtMs: K11_CREATED_MS + idx,
  };
});
