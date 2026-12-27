import type { QuestionItem } from '../types/user';
import {
  K12_BOOK_ID,
  K12_BOOK_TITLE,
  K12_CREATED_MS,
  KELAS_12_BOOK,
  KELAS_12_MATERIALS,
} from './mathKelas12Materials';
import { RAW_K12_QUESTIONS_A } from './mathKelas12QuestionsA';
import { RAW_K12_QUESTIONS_B } from './mathKelas12QuestionsB';

const ALL_RAW_K12 = [...RAW_K12_QUESTIONS_A, ...RAW_K12_QUESTIONS_B];
const pkgCounters = new Map<string, number>();

export { KELAS_12_BOOK, KELAS_12_MATERIALS };

export const KELAS_12_QUESTIONS: QuestionItem[] = ALL_RAW_K12.map((q, idx) => {
  const key = `${q.chapterNumber}-${q.subPackageIndex}`;
  const num = (pkgCounters.get(key) ?? 0) + 1;
  pkgCounters.set(key, num);
  return {
    id: `builtin-mat-k12-b${q.chapterNumber}-p${q.subPackageIndex}-q${String(num).padStart(2, '0')}`,
    ownerId: 'builtin',
    bookId: K12_BOOK_ID,
    bookTitle: K12_BOOK_TITLE,
    category: 'Matematika',
    gradeLevel: 'Kelas 12 SMA',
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
    createdAtMs: K12_CREATED_MS + idx,
  };
});
