export type TargetExam = 'PPG' | 'PNS' | 'PPG_DAN_PNS';
export type ActivityType = 'latihan' | 'simulasi' | 'evaluasi';
export type BloomCode = 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6';
export type MasteryStatus = 'dikuasai' | 'perlu_diulang' | 'dalam_proses';
export type QuestionFormat = 'pilihan_ganda' | 'benar_salah' | 'isian_singkat' | 'uraian' | 'kasus';
export type QuestionSourceType = 'asli_buku' | 'pengembangan_buku';
export type ErrorCategory = 'konsep' | 'perhitungan' | 'grafik_bangun' | 'ketelitian';

export type VisualDiagramKind =
  | 'none'
  | 'persegi'
  | 'persegi_panjang'
  | 'segitiga'
  | 'lingkaran'
  | 'jajargenjang'
  | 'trapesium'
  | 'belah_ketupat'
  | 'kubus'
  | 'balok'
  | 'tabung'
  | 'kerucut'
  | 'limas'
  | 'prisma_segitiga'
  | 'bola'
  | 'diagram_batang'
  | 'diagram_garis'
  | 'diagram_lingkaran'
  | 'grafik_koordinat'
  | 'pecahan_visual';

export interface VisualDiagramSpec {
  kind: VisualDiagramKind;
  title: string;
  subtitle?: string;
  dimensions?: {
    panjang?: string;
    lebar?: string;
    tinggi?: string;
    alas?: string;
    sisi?: string;
    jariJari?: string;
    diameter?: string;
    diagonal1?: string;
    diagonal2?: string;
    atas?: string;
    bawah?: string;
    pecahanPembilang?: number;
    pecahanPenyebut?: number;
  };
  labels?: string[];
  values?: number[];
  unit?: string;
}

export const SCHEMA_LIMITS = {
  DISPLAY_NAME_MIN: 2,
  DISPLAY_NAME_MAX: 80,
  SUBJECT_MIN: 2,
  SUBJECT_MAX: 80,
  TOPIC_TITLE_MIN: 2,
  TOPIC_TITLE_MAX: 140,
  NOTES_MAX: 300,
  CATEGORY_NAME_MIN: 2,
  CATEGORY_NAME_MAX: 60,
  CATEGORY_DESC_MAX: 240,
  QUESTIONS_MIN: 1,
  QUESTIONS_MAX: 200,
  DURATION_MIN: 1,
  DURATION_MAX: 14400,
  MASTERY_MIN: 60,
  MASTERY_MAX: 100,
  BOOK_TITLE_MAX: 140,
  BOOK_AUTHOR_MAX: 100,
  BOOK_PUBLISHER_MAX: 100,
  BOOK_YEAR_MAX: 20,
  BOOK_SUMMARY_MAX: 600,
  MATERIAL_SUMMARY_MAX: 1200,
  FORMULAS_MAX: 1000,
  MATH_TRICKS_MAX: 1500,
  DIAGRAM_JSON_MAX: 2000,
  PROMPT_MAX: 1200,
  ANSWER_MAX: 400,
} as const;

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoUrl: string;
  targetExam: TargetExam;
  masteryStandardTarget: number;
  role: 'peserta' | 'admin';
  createdAtMs: number;
  updatedAtMs: number;
}

export interface AssessmentRecord {
  id: string;
  ownerId: string;
  subject: string;
  topicTitle: string;
  activityType: ActivityType;
  bloomLevel: BloomCode;
  questionsCount: number;
  correctCount: number;
  scorePercentage: number;
  durationSeconds: number;
  masteryStatus: MasteryStatus;
  notes: string;
  createdAtMs: number;
}

export interface NewAssessmentInput {
  subject: string;
  topicTitle: string;
  activityType: ActivityType;
  bloomLevel: BloomCode;
  questionsCount: number;
  correctCount: number;
  durationSeconds: number;
  notes: string;
}

export interface BookRecord {
  id: string;
  ownerId: string;
  title: string;
  category: string;
  author: string;
  publisher: string;
  publishYear: string;
  roleType: 'utama' | 'pendukung';
  fileName: string;
  unreadablePages: string;
  summary: string;
  status: 'draft' | 'approved';
  createdAtMs: number;
  updatedAtMs: number;
}

export interface MaterialUnit {
  id: string;
  ownerId: string;
  bookId: string;
  bookTitle: string;
  bookAuthor: string;
  bookYear: string;
  category: string;
  gradeLevel: string;
  chapterNumber: number;
  chapterTitle: string;
  subchapterTitle: string;
  pageRange: string;
  summary: string;
  definitions: string;
  formulas: string;
  examples: string;
  mathTricks: string;
  diagramJson: string;
  createdAtMs: number;
}

export interface QuestionItem {
  id: string;
  ownerId: string;
  bookId: string;
  bookTitle: string;
  category: string;
  gradeLevel: string;
  chapterNumber: number;
  chapterTitle: string;
  subPackageIndex: number;
  pageNumber: string;
  bloomLevel: BloomCode;
  questionType: QuestionFormat;
  sourceType: QuestionSourceType;
  errorFocus: ErrorCategory;
  indicator: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  diagramJson: string;
  createdAtMs: number;
}

export interface ExtractedChapterDraft {
  gradeLevel: string;
  chapterNumber: number;
  chapterTitle: string;
  subchapterTitle: string;
  pageRange: string;
  summary: string;
  definitions: string;
  formulas: string;
  examples: string;
  mathTricks: string;
  diagramJson: string;
}

export interface ExtractedQuestionDraft {
  gradeLevel: string;
  chapterNumber: number;
  chapterTitle: string;
  subPackageIndex: number;
  pageNumber: string;
  bloomLevel: BloomCode;
  questionType: QuestionFormat;
  sourceType: QuestionSourceType;
  errorFocus: ErrorCategory;
  indicator: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  diagramJson: string;
}

export interface SaveApprovedBookInput {
  title: string;
  category: string;
  author: string;
  publisher: string;
  publishYear: string;
  roleType: 'utama' | 'pendukung';
  fileName: string;
  unreadablePages: string;
  summary: string;
  chapters: ExtractedChapterDraft[];
  questions: ExtractedQuestionDraft[];
}

export interface LearningProgressState {
  completedGrades: string[];
  completedChapters: string[];
  completedSubPackages: string[];
}

export interface MistakeRecord {
  id: string;
  ownerId: string;
  gradeLevel: string;
  category: string;
  chapterTitle: string;
  bloomLevel: BloomCode;
  errorCategory: ErrorCategory;
  questionPrompt: string;
  detailNote: string;
  createdAtMs: number;
}

export interface NewMistakeInput {
  gradeLevel: string;
  category: string;
  chapterTitle: string;
  bloomLevel: BloomCode;
  errorCategory: ErrorCategory;
  questionPrompt: string;
  detailNote: string;
}
