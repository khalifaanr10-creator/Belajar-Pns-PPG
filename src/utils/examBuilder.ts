import { MaterialUnit, QuestionItem } from '../types/user';

export type ExamTierId = 'subbab' | 'bab' | 'kelas' | 'jenjang';
export type ExamSectionKey = 'A' | 'B' | 'C';

export interface ExamTierConfig {
  id: ExamTierId;
  label: string;
  shortLabel: string;
  pg: number;
  isianSingkat: number;
  uraian: number;
  total: number;
  minutes: number;
}

export const EXAM_TIERS: Record<ExamTierId, ExamTierConfig> = {
  subbab: {
    id: 'subbab',
    label: 'Ujian Naik Subbab',
    shortLabel: 'Naik Subbab',
    pg: 5,
    isianSingkat: 5,
    uraian: 5,
    total: 15,
    minutes: 25,
  },
  bab: {
    id: 'bab',
    label: 'Ujian Naik Bab',
    shortLabel: 'Naik Bab',
    pg: 10,
    isianSingkat: 10,
    uraian: 10,
    total: 30,
    minutes: 45,
  },
  kelas: {
    id: 'kelas',
    label: 'Ujian Naik Kelas',
    shortLabel: 'Naik Kelas',
    pg: 50,
    isianSingkat: 20,
    uraian: 10,
    total: 80,
    minutes: 100,
  },
  jenjang: {
    id: 'jenjang',
    label: 'Ujian Naik Jenjang',
    shortLabel: 'Naik Jenjang',
    pg: 70,
    isianSingkat: 20,
    uraian: 10,
    total: 100,
    minutes: 120,
  },
};

export interface JenjangGroup {
  id: 'SD' | 'SMP' | 'SMA';
  completionKey: string;
  title: string;
  exitExamTitle: string;
  nextLabel: string;
  grades: string[];
  exitGrade: string;
}

export const ORDERED_GRADES: string[] = [
  'Kelas 4 SD',
  'Kelas 5 SD',
  'Kelas 6 SD',
  'Kelas 7 SMP',
  'Kelas 8 SMP',
  'Kelas 9 SMP',
  'Kelas 10 SMA',
  'Kelas 11 SMA',
  'Kelas 12 SMA',
];

export const JENJANG_GROUPS: JenjangGroup[] = [
  {
    id: 'SD',
    completionKey: 'jenjang:SD',
    title: 'Jenjang Sekolah Dasar (SD)',
    exitExamTitle: 'Ujian Naik Jenjang SD → SMP',
    nextLabel: 'Membuka Kelas 7 SMP',
    grades: ['Kelas 4 SD', 'Kelas 5 SD', 'Kelas 6 SD'],
    exitGrade: 'Kelas 6 SD',
  },
  {
    id: 'SMP',
    completionKey: 'jenjang:SMP',
    title: 'Jenjang Sekolah Menengah Pertama (SMP)',
    exitExamTitle: 'Ujian Naik Jenjang SMP → SMA',
    nextLabel: 'Membuka Kelas 10 SMA',
    grades: ['Kelas 7 SMP', 'Kelas 8 SMP', 'Kelas 9 SMP'],
    exitGrade: 'Kelas 9 SMP',
  },
  {
    id: 'SMA',
    completionKey: 'jenjang:SMA',
    title: 'Jenjang Sekolah Menengah Atas (SMA)',
    exitExamTitle: 'Ujian Naik Jenjang Akhir SMA (Lulus Kurikulum)',
    nextLabel: 'Selesai seluruh jenjang Matematika',
    grades: ['Kelas 10 SMA', 'Kelas 11 SMA', 'Kelas 12 SMA'],
    exitGrade: 'Kelas 12 SMA',
  },
];

export interface ExamSectionQuestion {
  instanceId: string;
  section: ExamSectionKey;
  sectionLabel: string;
  question: QuestionItem;
}

export function normalizeGradeLevel(raw: string): string {
  const s = (raw ?? '').trim().toLowerCase();
  if (/\b4\b|\biv\b/.test(s) && s.includes('sd')) return 'Kelas 4 SD';
  if (/\b5\b|\bv\b/.test(s) && s.includes('sd')) return 'Kelas 5 SD';
  if (/\b6\b|\bvi\b/.test(s) && s.includes('sd')) return 'Kelas 6 SD';
  if (/\b7\b|\bvii\b/.test(s)) return 'Kelas 7 SMP';
  if (/\b8\b|\bviii\b/.test(s)) return 'Kelas 8 SMP';
  if (/\b9\b|\bix\b/.test(s)) return 'Kelas 9 SMP';
  if (/\b10\b|\bx\b/.test(s) && !s.includes('xi') && !s.includes('xii')) return 'Kelas 10 SMA';
  if (/\b11\b|\bxi\b/.test(s) && !s.includes('xii')) return 'Kelas 11 SMA';
  if (/\b12\b|\bxii\b/.test(s)) return 'Kelas 12 SMA';
  return raw;
}

export function getChapterKey(mat: Pick<MaterialUnit, 'bookId' | 'chapterNumber' | 'chapterTitle'>): string {
  return `${mat.bookId}::bab${mat.chapterNumber}::${mat.chapterTitle}`;
}

export function getJenjangForExitGrade(grade: string): JenjangGroup | undefined {
  const norm = normalizeGradeLevel(grade);
  return JENJANG_GROUPS.find((j) => j.exitGrade === norm);
}

/**
 * Sequential unlocking rule:
 * - Kelas 4 SD is always unlocked.
 * - Kelas 5 SD requires Kelas 4 SD completed; Kelas 6 SD requires Kelas 5 SD completed.
 * - Kelas 7 SMP requires Kelas 6 SD completed AND 'jenjang:SD' completed.
 * - Kelas 10 SMA requires Kelas 9 SMP completed AND 'jenjang:SMP' completed.
 */
export function isGradeUnlocked(grade: string, completedGrades: string[]): { unlocked: boolean; reason?: string } {
  const norm = normalizeGradeLevel(grade);
  const idx = ORDERED_GRADES.indexOf(norm);
  if (idx <= 0) return { unlocked: true };

  const prevGrade = ORDERED_GRADES[idx - 1];
  const prevDone = completedGrades.some((g) => normalizeGradeLevel(g) === prevGrade);
  if (!prevDone) {
    return { unlocked: false, reason: `Selesaikan Ujian Naik Kelas ${prevGrade} terlebih dahulu.` };
  }

  const exitJenjang = getJenjangForExitGrade(prevGrade);
  if (exitJenjang && !completedGrades.includes(exitJenjang.completionKey)) {
    return {
      unlocked: false,
      reason: `Lulus ${exitJenjang.exitExamTitle} terlebih dahulu untuk membuka ${norm}.`,
    };
  }

  return { unlocked: true };
}

export function isJenjangExamUnlocked(group: JenjangGroup, completedGrades: string[]): { unlocked: boolean; reason?: string } {
  const missing = group.grades.filter(
    (g) => !completedGrades.some((cg) => normalizeGradeLevel(cg) === g)
  );
  if (missing.length > 0) {
    return {
      unlocked: false,
      reason: `Selesaikan Ujian Naik Kelas: ${missing.join(', ')}.`,
    };
  }
  return { unlocked: true };
}

export function isChapterUnlocked(
  chapterIndex: number,
  completedChapters: string[],
  chaptersInGrade: Array<Pick<MaterialUnit, 'bookId' | 'chapterNumber' | 'chapterTitle'>>
): { unlocked: boolean; reason?: string } {
  if (chapterIndex <= 0) return { unlocked: true };
  const prev = chaptersInGrade[chapterIndex - 1];
  if (!prev) return { unlocked: true };
  const prevKey = getChapterKey(prev);
  if (!completedChapters.includes(prevKey)) {
    return {
      unlocked: false,
      reason: `Selesaikan Ujian Naik Bab ${prev.chapterNumber} (${prev.chapterTitle}) terlebih dahulu.`,
    };
  }
  return { unlocked: true };
}

export function getNextUnlockedTarget(grade: string): { type: 'kelas' | 'jenjang' | 'done'; label: string; grade?: string } {
  const norm = normalizeGradeLevel(grade);
  const exitGroup = getJenjangForExitGrade(norm);
  if (exitGroup) {
    return { type: 'jenjang', label: exitGroup.exitExamTitle, grade: norm };
  }
  const idx = ORDERED_GRADES.indexOf(norm);
  if (idx >= 0 && idx < ORDERED_GRADES.length - 1) {
    return { type: 'kelas', label: ORDERED_GRADES[idx + 1], grade: ORDERED_GRADES[idx + 1] };
  }
  return { type: 'done', label: 'Kurikulum Selesai' };
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(arr: T[], seedStr: string): T[] {
  const copy = [...arr];
  const rand = mulberry32(hashSeed(seedStr));
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Selects up to `count` questions distributed proportionally across chapters/grades
 * using round-robin sampling so cumulative exams cover every chapter fairly.
 */
function pickRoundRobin(
  source: QuestionItem[],
  count: number,
  seedKey: string,
  usedIds: Set<string>
): QuestionItem[] {
  const fresh = source.filter((q) => !usedIds.has(q.id));
  const groups = new Map<string, QuestionItem[]>();
  for (const q of fresh) {
    const gKey = `${normalizeGradeLevel(q.gradeLevel)}::${q.chapterNumber}`;
    const list = groups.get(gKey) ?? [];
    list.push(q);
    groups.set(gKey, list);
  }

  const buckets = Array.from(groups.entries()).map(([k, items]) =>
    deterministicShuffle(items, `${seedKey}::${k}`)
  );
  const shuffledBuckets = deterministicShuffle(buckets, `${seedKey}::order`);

  const picked: QuestionItem[] = [];
  let round = 0;
  while (picked.length < count && round < 200) {
    let addedInRound = false;
    for (const b of shuffledBuckets) {
      if (picked.length >= count) break;
      if (round < b.length) {
        const item = b[round];
        if (!usedIds.has(item.id)) {
          usedIds.add(item.id);
          picked.push(item);
          addedInRound = true;
        }
      }
    }
    if (!addedInRound) break;
    round++;
  }
  return picked;
}

function fillSection(
  preferred: QuestionItem[],
  fallbackPool: QuestionItem[],
  count: number,
  seedKey: string,
  usedIds: Set<string>
): QuestionItem[] {
  const first = pickRoundRobin(preferred, count, `${seedKey}:pref`, usedIds);
  if (first.length >= count) return first;

  // Fill remainder from unused fallback questions
  const extra = pickRoundRobin(fallbackPool, count - first.length, `${seedKey}:fb`, usedIds);
  const combined = [...first, ...extra];

  // If pool itself is smaller than requested count (e.g., single subbab with 10 questions
  // needing 15 items = 5 PG + 5 IS + 5 Uraian), reuse items from preferred/fallback gracefully
  // with distinct instanceIds so the learner always gets the full tier structure.
  if (combined.length < count && fallbackPool.length > 0) {
    const pool = deterministicShuffle(
      preferred.length > 0 ? [...preferred, ...fallbackPool] : [...fallbackPool],
      `${seedKey}:recycle`
    );
    let idx = 0;
    while (combined.length < count) {
      combined.push(pool[idx % pool.length]);
      idx++;
    }
  }
  return combined;
}

export function buildTieredExam(
  pool: QuestionItem[],
  tier: ExamTierId,
  seedKey: string
): ExamSectionQuestion[] {
  const cfg = EXAM_TIERS[tier];
  if (pool.length === 0) return [];

  const pgPref = pool.filter(
    (q) =>
      (q.questionType === 'pilihan_ganda' || q.questionType === 'benar_salah') &&
      Array.isArray(q.options) &&
      q.options.length >= 2
  );
  const isPref = pool.filter(
    (q) => q.questionType === 'isian_singkat'
  );
  const uraianPref = pool.filter(
    (q) => q.questionType === 'uraian' || q.questionType === 'kasus'
  );

  // Build fallbacks so questions with options are prioritized for Section A
  const usedIds = new Set<string>();
  const sectionA = fillSection(pgPref, [...pgPref, ...pool], cfg.pg, `${seedKey}:A`, usedIds);
  const sectionB = fillSection(
    isPref.length > 0 ? isPref : pool,
    pool,
    cfg.isianSingkat,
    `${seedKey}:B`,
    usedIds
  );
  const sectionC = fillSection(
    uraianPref.length > 0 ? uraianPref : pool,
    pool,
    cfg.uraian,
    `${seedKey}:C`,
    usedIds
  );

  const out: ExamSectionQuestion[] = [];
  sectionA.forEach((q, idx) =>
    out.push({
      instanceId: `A-${idx + 1}-${q.id}`,
      section: 'A',
      sectionLabel: 'Pilihan Ganda',
      question: q,
    })
  );
  sectionB.forEach((q, idx) =>
    out.push({
      instanceId: `B-${idx + 1}-${q.id}`,
      section: 'B',
      sectionLabel: 'Isian Singkat',
      question: q,
    })
  );
  sectionC.forEach((q, idx) =>
    out.push({
      instanceId: `C-${idx + 1}-${q.id}`,
      section: 'C',
      sectionLabel: 'Isian / Esai',
      question: q,
    })
  );

  return out;
}

function normalizeAnswerText(val: string): string {
  return (val ?? '')
    .toLowerCase()
    .replace(/−/g, '-')
    .replace(/\s+/g, '')
    .replace(/rp\.?/g, '')
    .replace(/[,]/g, '.')
    .replace(/[°%]/g, '')
    .trim();
}

function parseNumericOrFraction(val: string): number | null {
  const cleaned = (val ?? '')
    .replace(/−/g, '-')
    .replace(/rp\.?/gi, '')
    .replace(/[°%\s]/g, '')
    .replace(/,/g, '.')
    .replace(/[^\d./-]/g, '');
  if (!cleaned) return null;
  if (cleaned.includes('/')) {
    const parts = cleaned.split('/');
    if (parts.length !== 2) return null;
    const n = Number(parts[0]);
    const d = Number(parts[1]);
    if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return null;
    return n / d;
  }
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

/**
 * Strips leading option letter prefix like "A. " or "B) " when comparing choice strings.
 */
function stripOptionPrefix(val: string): string {
  return (val ?? '').replace(/^[A-Ea-e][.)]\s*/, '').trim();
}

export function gradeExamAnswer(
  item: ExamSectionQuestion,
  rawUserAnswer: string,
  selfChecked?: boolean
): boolean {
  const answer = (rawUserAnswer ?? '').trim();
  if (!answer) return false;

  const expected = (item.question.correctAnswer ?? '').trim();

  if (item.section === 'A') {
    if (answer === expected) return true;
    if (normalizeAnswerText(answer) === normalizeAnswerText(expected)) return true;
    // Match by option prefix letter ("A" / "B" / "C" / "D")
    const expPrefix = expected.match(/^([A-Ea-e])[.)]\s*/)?.[1]?.toUpperCase();
    const ansPrefix = answer.match(/^([A-Ea-e])[.)]\s*/)?.[1]?.toUpperCase();
    if (expPrefix && ansPrefix && expPrefix === ansPrefix) return true;
    if (normalizeAnswerText(stripOptionPrefix(answer)) === normalizeAnswerText(stripOptionPrefix(expected))) {
      return true;
    }
    return false;
  }

  if (item.section === 'B') {
    const ansNorm = normalizeAnswerText(answer);
    const expNorm = normalizeAnswerText(expected);
    const expStripped = normalizeAnswerText(stripOptionPrefix(expected));
    if (ansNorm === expNorm || ansNorm === expStripped) return true;

    const uNum = parseNumericOrFraction(answer);
    const eNum = parseNumericOrFraction(stripOptionPrefix(expected));
    if (uNum !== null && eNum !== null && Math.abs(uNum - eNum) < 0.01) {
      return true;
    }
    // Accept concise substring match when expected contains units e.g. "24 cm"
    const cleanExpAlpha = expStripped.replace(/[^a-z0-9.-]/g, '');
    const cleanAnsAlpha = ansNorm.replace(/[^a-z0-9.-]/g, '');
    if (cleanExpAlpha && cleanAnsAlpha && cleanAnsAlpha === cleanExpAlpha) return true;
    if (cleanAnsAlpha.length >= 3 && cleanExpAlpha.length >= 3 && cleanExpAlpha.includes(cleanAnsAlpha)) {
      return true;
    }
    return false;
  }

  // Section C: Isian / Esai
  if (typeof selfChecked === 'boolean') return selfChecked;
  const ansNorm = normalizeAnswerText(answer);
  const expNorm = normalizeAnswerText(stripOptionPrefix(expected));
  if (ansNorm === expNorm) return true;
  const uNum = parseNumericOrFraction(answer);
  const eNum = parseNumericOrFraction(stripOptionPrefix(expected));
  if (uNum !== null && eNum !== null && Math.abs(uNum - eNum) < 0.01) {
    return true;
  }
  // Auto-credit substantial written response if keywords overlap with expected answer
  const expWords = stripOptionPrefix(expected)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3);
  if (expWords.length > 0 && answer.length >= 8) {
    const ansLower = answer.toLowerCase();
    const matched = expWords.filter((w) => ansLower.includes(w));
    if (matched.length / expWords.length >= 0.5) return true;
  }
  return false;
}
