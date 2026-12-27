import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  BUILTIN_BOOKS,
  BUILTIN_MATERIALS,
  BUILTIN_QUESTIONS,
} from '../data/builtinCurriculum';
import {
  auth,
  authPersistenceReady,
  createGoogleProvider,
  db,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import type { CustomCategory, NavId } from '../types/navigation';
import {
  SCHEMA_LIMITS,
  type AssessmentRecord,
  type BloomCode,
  type BookRecord,
  type ErrorCategory,
  type ExtractedQuestionDraft,
  type LearningProgressState,
  type MasteryStatus,
  type MaterialUnit,
  type MistakeRecord,
  type NewAssessmentInput,
  type NewMistakeInput,
  type QuestionItem,
  type SaveApprovedBookInput,
  type TargetExam,
  type UserProfile,
} from '../types/user';

const DEVICE_SESSION_KEY = 'bismillah_device_session_v1';

export interface DeviceSessionHint {
  uid: string;
  displayName: string;
  email: string;
  lastActiveNav: NavId;
  savedAt: number;
}

function readDeviceSessionHint(): DeviceSessionHint | null {
  try {
    const raw = window.localStorage.getItem(DEVICE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DeviceSessionHint>;
    if (!parsed.uid || !parsed.email) return null;
    return {
      uid: parsed.uid,
      displayName: parsed.displayName || 'Peserta Belajar',
      email: parsed.email,
      lastActiveNav: parsed.lastActiveNav || 'dashboard',
      savedAt: Number(parsed.savedAt || Date.now()),
    };
  } catch {
    return null;
  }
}

function writeDeviceSessionHint(hint: DeviceSessionHint | null): void {
  try {
    if (!hint) {
      window.localStorage.removeItem(DEVICE_SESSION_KEY);
    } else {
      window.localStorage.setItem(DEVICE_SESSION_KEY, JSON.stringify(hint));
    }
  } catch {
    // Ignore storage quota or private mode issues
  }
}

interface AuthContextValue {
  authReady: boolean;
  firebaseUser: User | null;
  profile: UserProfile | null;
  rememberedSession: DeviceSessionHint | null;
  assessments: AssessmentRecord[];
  customCategories: CustomCategory[];
  books: BookRecord[];
  materials: MaterialUnit[];
  questions: QuestionItem[];
  learningProgress: LearningProgressState;
  mistakes: MistakeRecord[];
  authLoading: boolean;
  dataLoading: boolean;
  authError: string;
  signInWithGoogle: (loginHint?: string) => Promise<void>;
  logout: () => Promise<void>;
  saveLastActiveNav: (navId: NavId) => void;
  updateUserProfile: (updates: {
    displayName: string;
    targetExam: TargetExam;
    masteryStandardTarget: number;
  }) => Promise<void>;
  recordAssessment: (input: NewAssessmentInput) => Promise<AssessmentRecord>;
  deleteAssessment: (assessmentId: string) => Promise<void>;
  addCustomCategory: (name: string, description: string) => Promise<CustomCategory>;
  deleteCustomCategory: (categoryId: string) => Promise<void>;
  saveApprovedBook: (input: SaveApprovedBookInput) => Promise<BookRecord>;
  appendChapterQuestions: (
    meta: { bookId: string; bookTitle: string; category: string; gradeLevel: string },
    newQuestions: ExtractedQuestionDraft[]
  ) => Promise<QuestionItem[]>;
  updateMaterialUnitDetails: (
    materialId: string,
    updates: Partial<
      Pick<MaterialUnit, 'mathTricks' | 'diagramJson' | 'gradeLevel' | 'summary' | 'formulas'>
    >
  ) => Promise<void>;
  toggleGradeCompleted: (gradeLevel: string) => Promise<void>;
  markChapterCompleted: (chapterKey: string) => Promise<void>;
  markSubPackageCompleted: (subKey: string) => Promise<void>;
  recordMistakes: (inputs: NewMistakeInput[]) => Promise<void>;
  updateBookRole: (bookId: string, roleType: 'utama' | 'pendukung') => Promise<void>;
  deleteBookAndRelated: (bookId: string) => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function sanitizeString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function timestampToMs(ts: unknown): number {
  if (ts instanceof Timestamp) {
    return ts.toMillis();
  }
  return Date.now();
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [rememberedSession, setRememberedSession] = useState<DeviceSessionHint | null>(() =>
    readDeviceSessionHint()
  );
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);
  const [customCategories, setCustomCategories] = useState<CustomCategory[]>([]);
  const [userBooks, setUserBooks] = useState<BookRecord[]>([]);
  const [userMaterials, setUserMaterials] = useState<MaterialUnit[]>([]);
  const [userQuestions, setUserQuestions] = useState<QuestionItem[]>([]);
  const [learningProgress, setLearningProgress] = useState<LearningProgressState>({
    completedGrades: [],
    completedChapters: [],
    completedSubPackages: [],
  });
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [authLoading, setAuthLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const books = useMemo(
    () => [...BUILTIN_BOOKS, ...userBooks.filter((b) => !b.id.startsWith('builtin-'))],
    [userBooks]
  );
  const materials = useMemo(
    () => [...BUILTIN_MATERIALS, ...userMaterials.filter((m) => !m.id.startsWith('builtin-'))],
    [userMaterials]
  );
  const questions = useMemo(
    () => [...BUILTIN_QUESTIONS, ...userQuestions.filter((q) => !q.id.startsWith('builtin-'))],
    [userQuestions]
  );

  const persistDeviceHint = useCallback((p: UserProfile, navOverride?: NavId) => {
    const existing = readDeviceSessionHint();
    const nextHint: DeviceSessionHint = {
      uid: p.uid,
      displayName: p.displayName,
      email: p.email,
      lastActiveNav:
        navOverride ?? (existing && existing.uid === p.uid ? existing.lastActiveNav : 'dashboard'),
      savedAt: Date.now(),
    };
    writeDeviceSessionHint(nextHint);
    setRememberedSession(nextHint);
  }, []);

  const ensureAndLoadUserData = useCallback(
    async (user: User) => {
      setDataLoading(true);
      const uid = user.uid;
      const userDocPath = `users/${uid}`;
      const userRef = doc(db, 'users', uid);

      try {
        const snap = await getDoc(userRef);
        let loadedProfile: UserProfile;

        if (!snap.exists()) {
          const rawName = user.displayName || user.email?.split('@')[0] || 'Peserta PPG & PNS';
          const safeName =
            sanitizeString(rawName, SCHEMA_LIMITS.DISPLAY_NAME_MAX).length >=
            SCHEMA_LIMITS.DISPLAY_NAME_MIN
              ? sanitizeString(rawName, SCHEMA_LIMITS.DISPLAY_NAME_MAX)
              : 'Peserta Belajar';
          const safeEmail = sanitizeString(user.email || 'user@example.com', 160);
          const safePhoto = sanitizeString(user.photoURL || '', 500);

          await setDoc(userRef, {
            uid,
            displayName: safeName,
            email: safeEmail,
            photoUrl: safePhoto,
            targetExam: 'PPG_DAN_PNS',
            masteryStandardTarget: 90,
            role: 'peserta',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          const nowMs = Date.now();
          loadedProfile = {
            uid,
            displayName: safeName,
            email: safeEmail,
            photoUrl: safePhoto,
            targetExam: 'PPG_DAN_PNS',
            masteryStandardTarget: 90,
            role: 'peserta',
            createdAtMs: nowMs,
            updatedAtMs: nowMs,
          };
        } else {
          const d = snap.data();
          loadedProfile = {
            uid: String(d.uid || uid),
            displayName: String(d.displayName || 'Peserta Belajar'),
            email: String(d.email || user.email || ''),
            photoUrl: String(d.photoUrl || ''),
            targetExam:
              d.targetExam === 'PPG' || d.targetExam === 'PNS' || d.targetExam === 'PPG_DAN_PNS'
                ? d.targetExam
                : 'PPG_DAN_PNS',
            masteryStandardTarget: Number(d.masteryStandardTarget ?? 90),
            role: d.role === 'admin' ? 'admin' : 'peserta',
            createdAtMs: timestampToMs(d.createdAt),
            updatedAtMs: timestampToMs(d.updatedAt),
          };
        }

        setProfile(loadedProfile);
        persistDeviceHint(loadedProfile);

        const [aSnap, cSnap, bSnap, mSnap, qSnap, lpSnap, mkSnap] = await Promise.all([
          getDocs(
            query(collection(db, 'users', uid, 'assessments'), orderBy('createdAt', 'desc'), limit(60))
          ).catch((err) => handleFirestoreError(err, OperationType.LIST, `users/${uid}/assessments`)),
          getDocs(
            query(collection(db, 'users', uid, 'categories'), orderBy('createdAt', 'asc'), limit(30))
          ).catch((err) => handleFirestoreError(err, OperationType.LIST, `users/${uid}/categories`)),
          getDocs(
            query(collection(db, 'users', uid, 'books'), orderBy('createdAt', 'desc'), limit(30))
          ).catch((err) => handleFirestoreError(err, OperationType.LIST, `users/${uid}/books`)),
          getDocs(
            query(collection(db, 'users', uid, 'materials'), orderBy('createdAt', 'desc'), limit(120))
          ).catch((err) => handleFirestoreError(err, OperationType.LIST, `users/${uid}/materials`)),
          getDocs(
            query(collection(db, 'users', uid, 'questions'), orderBy('createdAt', 'desc'), limit(400))
          ).catch((err) => handleFirestoreError(err, OperationType.LIST, `users/${uid}/questions`)),
          getDoc(doc(db, 'users', uid, 'learningProgress', 'main')).catch((err) =>
            handleFirestoreError(err, OperationType.GET, `users/${uid}/learningProgress/main`)
          ),
          getDocs(
            query(collection(db, 'users', uid, 'mistakes'), orderBy('createdAt', 'desc'), limit(100))
          ).catch((err) => handleFirestoreError(err, OperationType.LIST, `users/${uid}/mistakes`)),
        ]);

        setAssessments(
          aSnap.docs.map((docSnap) => {
            const d = docSnap.data();
            return {
              id: docSnap.id,
              ownerId: String(d.ownerId || uid),
              subject: String(d.subject || ''),
              topicTitle: String(d.topicTitle || ''),
              activityType: d.activityType || 'latihan',
              bloomLevel: d.bloomLevel || 'C1',
              questionsCount: Number(d.questionsCount || 1),
              correctCount: Number(d.correctCount || 0),
              scorePercentage: Number(d.scorePercentage || 0),
              durationSeconds: Number(d.durationSeconds || 1),
              masteryStatus: d.masteryStatus || 'dalam_proses',
              notes: String(d.notes || ''),
              createdAtMs: timestampToMs(d.createdAt),
            };
          })
        );

        setCustomCategories(
          cSnap.docs.map((docSnap) => {
            const d = docSnap.data();
            return {
              id: docSnap.id,
              name: String(d.name || ''),
              description: String(d.description || ''),
              createdAt: new Date(timestampToMs(d.createdAt)).toISOString(),
            };
          })
        );

        setUserBooks(
          bSnap.docs.map((docSnap) => {
            const d = docSnap.data();
            return {
              id: docSnap.id,
              ownerId: String(d.ownerId || uid),
              title: String(d.title || ''),
              category: String(d.category || 'Matematika'),
              author: String(d.author || ''),
              publisher: String(d.publisher || ''),
              publishYear: String(d.publishYear || ''),
              roleType: d.roleType === 'pendukung' ? 'pendukung' : 'utama',
              fileName: String(d.fileName || ''),
              unreadablePages: String(d.unreadablePages || '-'),
              summary: String(d.summary || ''),
              status: d.status === 'draft' ? 'draft' : 'approved',
              createdAtMs: timestampToMs(d.createdAt),
              updatedAtMs: timestampToMs(d.updatedAt),
            };
          })
        );

        setUserMaterials(
          mSnap.docs.map((docSnap, idx) => {
            const d = docSnap.data();
            return {
              id: docSnap.id,
              ownerId: String(d.ownerId || uid),
              bookId: String(d.bookId || ''),
              bookTitle: String(d.bookTitle || ''),
              bookAuthor: String(d.bookAuthor || ''),
              bookYear: String(d.bookYear || ''),
              category: String(d.category || ''),
              gradeLevel: String(d.gradeLevel || 'Umum'),
              chapterNumber: Number(d.chapterNumber || idx + 1),
              chapterTitle: String(d.chapterTitle || ''),
              subchapterTitle: String(d.subchapterTitle || ''),
              pageRange: String(d.pageRange || ''),
              summary: String(d.summary || ''),
              definitions: String(d.definitions || ''),
              formulas: String(d.formulas || '-'),
              examples: String(d.examples || ''),
              mathTricks: String(d.mathTricks || '-'),
              diagramJson: String(d.diagramJson || ''),
              createdAtMs: timestampToMs(d.createdAt),
            };
          })
        );

        setUserQuestions(
          qSnap.docs.map((docSnap) => {
            const d = docSnap.data();
            const rawFocus = String(d.errorFocus || 'konsep');
            const safeFocus: ErrorCategory =
              rawFocus === 'perhitungan' ||
              rawFocus === 'grafik_bangun' ||
              rawFocus === 'ketelitian'
                ? rawFocus
                : 'konsep';
            const bloomRaw = String(d.bloomLevel || 'C1') as BloomCode;
            const subPkg = Number(d.subPackageIndex);
            const fallbackPkg =
              bloomRaw === 'C1' || bloomRaw === 'C2'
                ? 1
                : bloomRaw === 'C3' || bloomRaw === 'C4'
                  ? 2
                  : 3;

            return {
              id: docSnap.id,
              ownerId: String(d.ownerId || uid),
              bookId: String(d.bookId || ''),
              bookTitle: String(d.bookTitle || ''),
              category: String(d.category || ''),
              gradeLevel: String(d.gradeLevel || 'Umum'),
              chapterNumber: Number(d.chapterNumber || 1),
              chapterTitle: String(d.chapterTitle || ''),
              subPackageIndex: subPkg >= 1 && subPkg <= 4 ? subPkg : fallbackPkg,
              pageNumber: String(d.pageNumber || ''),
              bloomLevel: bloomRaw,
              questionType: d.questionType || 'pilihan_ganda',
              sourceType: d.sourceType === 'asli_buku' ? 'asli_buku' : 'pengembangan_buku',
              errorFocus: safeFocus,
              indicator: String(d.indicator || ''),
              prompt: String(d.prompt || ''),
              options: Array.isArray(d.options) ? d.options.map(String) : [],
              correctAnswer: String(d.correctAnswer || ''),
              explanation: String(d.explanation || ''),
              diagramJson: String(d.diagramJson || ''),
              createdAtMs: timestampToMs(d.createdAt),
            };
          })
        );

        if (lpSnap.exists()) {
          const lp = lpSnap.data();
          setLearningProgress({
            completedGrades: Array.isArray(lp.completedGrades) ? lp.completedGrades.map(String) : [],
            completedChapters: Array.isArray(lp.completedChapters) ? lp.completedChapters.map(String) : [],
            completedSubPackages: Array.isArray(lp.completedSubPackages)
              ? lp.completedSubPackages.map(String)
              : [],
          });
        } else {
          setLearningProgress({
            completedGrades: [],
            completedChapters: [],
            completedSubPackages: [],
          });
        }

        setMistakes(
          mkSnap.docs.map((docSnap) => {
            const d = docSnap.data();
            const rawCat = String(d.errorCategory || 'konsep');
            const safeCat: ErrorCategory =
              rawCat === 'perhitungan' || rawCat === 'grafik_bangun' || rawCat === 'ketelitian'
                ? rawCat
                : 'konsep';
            return {
              id: docSnap.id,
              ownerId: String(d.ownerId || uid),
              gradeLevel: String(d.gradeLevel || 'Umum'),
              category: String(d.category || ''),
              chapterTitle: String(d.chapterTitle || ''),
              bloomLevel: (d.bloomLevel || 'C1') as BloomCode,
              errorCategory: safeCat,
              questionPrompt: String(d.questionPrompt || ''),
              detailNote: String(d.detailNote || ''),
              createdAtMs: timestampToMs(d.createdAt),
            };
          })
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, userDocPath);
      } finally {
        setDataLoading(false);
      }
    },
    [persistDeviceHint]
  );

  useEffect(() => {
    let active = true;
    let unsubscribe = () => {};

    void authPersistenceReady.then(() => {
      if (!active) return;
      unsubscribe = onAuthStateChanged(auth, (user) => {
        setFirebaseUser(user);
        setAuthReady(true);
        if (user) {
          void ensureAndLoadUserData(user);
        } else {
          setProfile(null);
          setAssessments([]);
          setUserBooks([]);
          setUserMaterials([]);
          setUserQuestions([]);
          setLearningProgress({
            completedGrades: [],
            completedChapters: [],
            completedSubPackages: [],
          });
          setMistakes([]);
          setDataLoading(false);
        }
      });
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [ensureAndLoadUserData]);

  const saveLastActiveNav = useCallback(
    (navId: NavId) => {
      if (!firebaseUser || !profile) return;
      persistDeviceHint(profile, navId);
    },
    [firebaseUser, profile, persistDeviceHint]
  );

  const signInWithGoogle = async (loginHint?: string) => {
    setAuthLoading(true);
    setAuthError('');
    try {
      const hint = loginHint ?? rememberedSession?.email;
      await signInWithPopup(auth, createGoogleProvider(hint));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('popup-closed-by-user') || msg.includes('cancelled-popup-request')) {
        setAuthError('Proses masuk dengan Google dibatalkan.');
      } else if (msg.includes('popup-blocked')) {
        setAuthError('Jendela login Google diblokir peramban. Izinkan pop-up lalu coba lagi.');
      } else {
        setAuthError(`Gagal masuk dengan akun Google: ${msg}`);
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    setAuthLoading(true);
    setAuthError('');
    try {
      await signOut(auth);
      writeDeviceSessionHint(null);
      setRememberedSession(null);
      setCustomCategories([]);
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Gagal keluar dari akun.');
    } finally {
      setAuthLoading(false);
    }
  };

  const updateUserProfile = async (updates: {
    displayName: string;
    targetExam: TargetExam;
    masteryStandardTarget: number;
  }) => {
    if (!firebaseUser || !profile) {
      throw new Error('Silakan masuk dengan akun Google terlebih dahulu.');
    }
    const cleanName = sanitizeString(updates.displayName, SCHEMA_LIMITS.DISPLAY_NAME_MAX);
    if (cleanName.length < SCHEMA_LIMITS.DISPLAY_NAME_MIN) {
      throw new Error('Nama pengguna minimal 2 karakter.');
    }
    const clampedTarget = Math.max(
      SCHEMA_LIMITS.MASTERY_MIN,
      Math.min(SCHEMA_LIMITS.MASTERY_MAX, Math.round(updates.masteryStandardTarget))
    );
    const cleanPhoto = sanitizeString(firebaseUser.photoURL || profile.photoUrl || '', 500);

    const userDocPath = `users/${firebaseUser.uid}`;
    try {
      await updateDoc(doc(db, 'users', firebaseUser.uid), {
        displayName: cleanName,
        photoUrl: cleanPhoto,
        targetExam: updates.targetExam,
        masteryStandardTarget: clampedTarget,
        updatedAt: serverTimestamp(),
      });
      await updateProfile(firebaseUser, { displayName: cleanName }).catch(() => undefined);

      const updated: UserProfile = {
        ...profile,
        displayName: cleanName,
        photoUrl: cleanPhoto,
        targetExam: updates.targetExam,
        masteryStandardTarget: clampedTarget,
        updatedAtMs: Date.now(),
      };
      setProfile(updated);
      persistDeviceHint(updated);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, userDocPath);
    }
  };

  const recordAssessment = async (input: NewAssessmentInput): Promise<AssessmentRecord> => {
    if (!firebaseUser || !profile) {
      throw new Error('Silakan masuk dengan akun Google untuk menyimpan riwayat penilaian.');
    }

    const uid = firebaseUser.uid;
    const cleanSubject = sanitizeString(input.subject, SCHEMA_LIMITS.SUBJECT_MAX);
    const cleanTopic = sanitizeString(input.topicTitle, SCHEMA_LIMITS.TOPIC_TITLE_MAX);
    const cleanNotes = sanitizeString(input.notes || '', SCHEMA_LIMITS.NOTES_MAX);

    if (cleanSubject.length < SCHEMA_LIMITS.SUBJECT_MIN) {
      throw new Error('Mata pelajaran minimal 2 karakter.');
    }
    if (cleanTopic.length < SCHEMA_LIMITS.TOPIC_TITLE_MIN) {
      throw new Error('Judul materi/topik minimal 2 karakter.');
    }

    const qCount = Math.max(
      SCHEMA_LIMITS.QUESTIONS_MIN,
      Math.min(SCHEMA_LIMITS.QUESTIONS_MAX, Math.round(input.questionsCount))
    );
    const cCount = Math.max(0, Math.min(qCount, Math.round(input.correctCount)));
    const dSecs = Math.max(
      SCHEMA_LIMITS.DURATION_MIN,
      Math.min(SCHEMA_LIMITS.DURATION_MAX, Math.round(input.durationSeconds))
    );
    const scorePct = Math.round((cCount / qCount) * 1000) / 10;
    const target = Math.max(90, profile.masteryStandardTarget || 90);
    const masteryStatus: MasteryStatus =
      scorePct >= target ? 'dikuasai' : scorePct >= 65 ? 'dalam_proses' : 'perlu_diulang';

    const newRef = doc(collection(db, 'users', uid, 'assessments'));
    const docPath = `users/${uid}/assessments/${newRef.id}`;

    try {
      await setDoc(newRef, {
        ownerId: uid,
        subject: cleanSubject,
        topicTitle: cleanTopic,
        activityType: input.activityType,
        bloomLevel: input.bloomLevel,
        questionsCount: qCount,
        correctCount: cCount,
        scorePercentage: scorePct,
        durationSeconds: dSecs,
        masteryStatus,
        notes: cleanNotes,
        createdAt: serverTimestamp(),
      });

      const created: AssessmentRecord = {
        id: newRef.id,
        ownerId: uid,
        subject: cleanSubject,
        topicTitle: cleanTopic,
        activityType: input.activityType,
        bloomLevel: input.bloomLevel,
        questionsCount: qCount,
        correctCount: cCount,
        scorePercentage: scorePct,
        durationSeconds: dSecs,
        masteryStatus,
        notes: cleanNotes,
        createdAtMs: Date.now(),
      };

      setAssessments((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, docPath);
    }
  };

  const deleteAssessment = async (assessmentId: string) => {
    if (!firebaseUser) return;
    const uid = firebaseUser.uid;
    const docPath = `users/${uid}/assessments/${assessmentId}`;
    try {
      await deleteDoc(doc(db, 'users', uid, 'assessments', assessmentId));
      setAssessments((prev) => prev.filter((item) => item.id !== assessmentId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, docPath);
    }
  };

  const addCustomCategory = async (name: string, description: string): Promise<CustomCategory> => {
    const cleanName = sanitizeString(name, SCHEMA_LIMITS.CATEGORY_NAME_MAX);
    const cleanDesc = sanitizeString(
      description || `Ruang belajar mandiri untuk materi ${cleanName} terstruktur per bab.`,
      SCHEMA_LIMITS.CATEGORY_DESC_MAX
    );

    if (cleanName.length < SCHEMA_LIMITS.CATEGORY_NAME_MIN) {
      throw new Error('Nama kategori minimal 2 karakter.');
    }

    if (firebaseUser) {
      const uid = firebaseUser.uid;
      const newRef = doc(collection(db, 'users', uid, 'categories'));
      const docPath = `users/${uid}/categories/${newRef.id}`;
      try {
        await setDoc(newRef, {
          ownerId: uid,
          name: cleanName,
          description: cleanDesc,
          createdAt: serverTimestamp(),
        });
        const created: CustomCategory = {
          id: newRef.id,
          name: cleanName,
          description: cleanDesc,
          createdAt: new Date().toISOString(),
        };
        setCustomCategories((prev) => [...prev, created]);
        return created;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, docPath);
      }
    }

    const localCreated: CustomCategory = {
      id: `cat-${Date.now().toString(36)}`,
      name: cleanName,
      description: cleanDesc,
      createdAt: new Date().toISOString(),
    };
    setCustomCategories((prev) => [...prev, localCreated]);
    return localCreated;
  };

  const deleteCustomCategory = async (categoryId: string) => {
    if (firebaseUser) {
      const uid = firebaseUser.uid;
      const docPath = `users/${uid}/categories/${categoryId}`;
      try {
        await deleteDoc(doc(db, 'users', uid, 'categories', categoryId));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, docPath);
      }
    }
    setCustomCategories((prev) => prev.filter((c) => c.id !== categoryId));
  };

  const saveApprovedBook = async (input: SaveApprovedBookInput): Promise<BookRecord> => {
    if (!firebaseUser) {
      throw new Error('Silakan masuk dengan akun Google terlebih dahulu agar buku dan soal tersimpan.');
    }

    const uid = firebaseUser.uid;
    const cleanTitle = sanitizeString(input.title, SCHEMA_LIMITS.BOOK_TITLE_MAX) || 'Buku Referensi';
    const cleanCategory = sanitizeString(input.category, SCHEMA_LIMITS.SUBJECT_MAX) || 'Matematika';
    const cleanAuthor = sanitizeString(input.author || '-', SCHEMA_LIMITS.BOOK_AUTHOR_MAX);
    const cleanPublisher = sanitizeString(input.publisher || '-', SCHEMA_LIMITS.BOOK_PUBLISHER_MAX);
    const cleanYear = sanitizeString(input.publishYear || '-', SCHEMA_LIMITS.BOOK_YEAR_MAX);
    const cleanFileName = sanitizeString(input.fileName || 'dokumen.pdf', 180);
    const cleanUnreadable = sanitizeString(input.unreadablePages || '-', 120);
    const cleanSummary = sanitizeString(input.summary || '-', SCHEMA_LIMITS.BOOK_SUMMARY_MAX);

    const bookRef = doc(collection(db, 'users', uid, 'books'));
    const bookId = bookRef.id;
    const batch = writeBatch(db);

    batch.set(bookRef, {
      ownerId: uid,
      title: cleanTitle,
      category: cleanCategory,
      author: cleanAuthor,
      publisher: cleanPublisher,
      publishYear: cleanYear,
      roleType: input.roleType,
      fileName: cleanFileName,
      unreadablePages: cleanUnreadable,
      summary: cleanSummary,
      status: 'approved',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    const newMaterials: MaterialUnit[] = [];
    for (let idx = 0; idx < input.chapters.slice(0, 12).length; idx++) {
      const ch = input.chapters[idx];
      const mRef = doc(collection(db, 'users', uid, 'materials'));
      const mPayload = {
        ownerId: uid,
        bookId,
        bookTitle: cleanTitle,
        bookAuthor: cleanAuthor,
        bookYear: cleanYear,
        category: cleanCategory,
        gradeLevel: sanitizeString(ch.gradeLevel || 'Umum', 40),
        chapterNumber: Math.max(1, Math.min(100, Number(ch.chapterNumber) || idx + 1)),
        chapterTitle: sanitizeString(ch.chapterTitle || `Bab ${idx + 1}`, 140),
        subchapterTitle: sanitizeString(ch.subchapterTitle || '-', 140),
        pageRange: sanitizeString(ch.pageRange || '-', 40),
        summary: sanitizeString(ch.summary || '-', SCHEMA_LIMITS.MATERIAL_SUMMARY_MAX),
        definitions: sanitizeString(ch.definitions || '-', SCHEMA_LIMITS.MATERIAL_SUMMARY_MAX),
        formulas: sanitizeString(ch.formulas || '-', SCHEMA_LIMITS.FORMULAS_MAX),
        examples: sanitizeString(ch.examples || '-', SCHEMA_LIMITS.MATERIAL_SUMMARY_MAX),
        mathTricks: sanitizeString(ch.mathTricks || '-', SCHEMA_LIMITS.MATH_TRICKS_MAX),
        diagramJson: sanitizeString(ch.diagramJson || '', SCHEMA_LIMITS.DIAGRAM_JSON_MAX),
        createdAt: serverTimestamp(),
      };
      batch.set(mRef, mPayload);
      newMaterials.push({
        id: mRef.id,
        ...mPayload,
        createdAtMs: Date.now(),
      });
    }

    const newQuestions: QuestionItem[] = [];
    for (const q of input.questions.slice(0, 36)) {
      const promptClean = sanitizeString(q.prompt, SCHEMA_LIMITS.PROMPT_MAX);
      if (promptClean.length < 5) continue;
      const qRef = doc(collection(db, 'users', uid, 'questions'));
      const cleanOptions = Array.isArray(q.options)
        ? q.options.slice(0, 6).map((opt) => sanitizeString(String(opt), 240))
        : [];
      const qPayload = {
        ownerId: uid,
        bookId,
        bookTitle: cleanTitle,
        category: cleanCategory,
        gradeLevel: sanitizeString(q.gradeLevel || 'Umum', 40),
        chapterNumber: Math.max(1, Math.min(100, Number(q.chapterNumber) || 1)),
        chapterTitle: sanitizeString(q.chapterTitle || 'Umum', 140),
        subPackageIndex: Math.max(1, Math.min(4, Number(q.subPackageIndex) || 1)),
        pageNumber: sanitizeString(q.pageNumber || '-', 40),
        bloomLevel: q.bloomLevel,
        questionType: q.questionType,
        sourceType: q.sourceType,
        errorFocus: q.errorFocus || 'konsep',
        indicator: sanitizeString(q.indicator || '-', 200),
        prompt: promptClean,
        options: cleanOptions,
        correctAnswer: sanitizeString(q.correctAnswer || '-', SCHEMA_LIMITS.ANSWER_MAX),
        explanation: sanitizeString(q.explanation || '-', SCHEMA_LIMITS.PROMPT_MAX),
        diagramJson: sanitizeString(q.diagramJson || '', SCHEMA_LIMITS.DIAGRAM_JSON_MAX),
        createdAt: serverTimestamp(),
      };
      batch.set(qRef, qPayload);
      newQuestions.push({
        id: qRef.id,
        ...qPayload,
        createdAtMs: Date.now(),
      });
    }

    try {
      await batch.commit();
      const createdBook: BookRecord = {
        id: bookId,
        ownerId: uid,
        title: cleanTitle,
        category: cleanCategory,
        author: cleanAuthor,
        publisher: cleanPublisher,
        publishYear: cleanYear,
        roleType: input.roleType,
        fileName: cleanFileName,
        unreadablePages: cleanUnreadable,
        summary: cleanSummary,
        status: 'approved',
        createdAtMs: Date.now(),
        updatedAtMs: Date.now(),
      };
      setUserBooks((prev) => [createdBook, ...prev]);
      setUserMaterials((prev) => [...newMaterials, ...prev]);
      setUserQuestions((prev) => [...newQuestions, ...prev]);
      return createdBook;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${uid}/books/${bookId}`);
    }
  };

  const appendChapterQuestions = async (
    meta: { bookId: string; bookTitle: string; category: string; gradeLevel: string },
    newQs: ExtractedQuestionDraft[]
  ): Promise<QuestionItem[]> => {
    if (!firebaseUser) {
      throw new Error('Silakan masuk dengan akun Google terlebih dahulu.');
    }
    const uid = firebaseUser.uid;
    const batch = writeBatch(db);
    const saved: QuestionItem[] = [];

    for (const q of newQs.slice(0, 40)) {
      const promptClean = sanitizeString(q.prompt, SCHEMA_LIMITS.PROMPT_MAX);
      if (promptClean.length < 5) continue;
      const qRef = doc(collection(db, 'users', uid, 'questions'));
      const cleanOptions = Array.isArray(q.options)
        ? q.options.slice(0, 6).map((opt) => sanitizeString(String(opt), 240))
        : [];
      const qPayload = {
        ownerId: uid,
        bookId: meta.bookId || 'manual',
        bookTitle: sanitizeString(meta.bookTitle || 'Buku Referensi', SCHEMA_LIMITS.BOOK_TITLE_MAX),
        category: sanitizeString(meta.category || 'Matematika', SCHEMA_LIMITS.SUBJECT_MAX),
        gradeLevel: sanitizeString(q.gradeLevel || meta.gradeLevel || 'Umum', 40),
        chapterNumber: Math.max(1, Math.min(100, Number(q.chapterNumber) || 1)),
        chapterTitle: sanitizeString(q.chapterTitle || 'Bab Utama', 140),
        subPackageIndex: Math.max(1, Math.min(4, Number(q.subPackageIndex) || 1)),
        pageNumber: sanitizeString(q.pageNumber || '-', 40),
        bloomLevel: q.bloomLevel,
        questionType: q.questionType,
        sourceType: q.sourceType,
        errorFocus: q.errorFocus || 'konsep',
        indicator: sanitizeString(q.indicator || '-', 200),
        prompt: promptClean,
        options: cleanOptions,
        correctAnswer: sanitizeString(q.correctAnswer || '-', SCHEMA_LIMITS.ANSWER_MAX),
        explanation: sanitizeString(q.explanation || '-', SCHEMA_LIMITS.PROMPT_MAX),
        diagramJson: sanitizeString(q.diagramJson || '', SCHEMA_LIMITS.DIAGRAM_JSON_MAX),
        createdAt: serverTimestamp(),
      };
      batch.set(qRef, qPayload);
      saved.push({
        id: qRef.id,
        ...qPayload,
        createdAtMs: Date.now(),
      });
    }

    try {
      await batch.commit();
      setUserQuestions((prev) => [...saved, ...prev]);
      return saved;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${uid}/questions`);
    }
  };

  const updateMaterialUnitDetails = async (
    materialId: string,
    updates: Partial<
      Pick<MaterialUnit, 'mathTricks' | 'diagramJson' | 'gradeLevel' | 'summary' | 'formulas'>
    >
  ) => {
    if (!firebaseUser || materialId.startsWith('builtin-')) return;
    const uid = firebaseUser.uid;
    const existing = userMaterials.find((m) => m.id === materialId);
    if (!existing || existing.ownerId === 'builtin') return;

    const merged: MaterialUnit = {
      ...existing,
      gradeLevel: sanitizeString(updates.gradeLevel ?? existing.gradeLevel, 40),
      summary: sanitizeString(updates.summary ?? existing.summary, SCHEMA_LIMITS.MATERIAL_SUMMARY_MAX),
      formulas: sanitizeString(updates.formulas ?? existing.formulas, SCHEMA_LIMITS.FORMULAS_MAX),
      mathTricks: sanitizeString(updates.mathTricks ?? existing.mathTricks, SCHEMA_LIMITS.MATH_TRICKS_MAX),
      diagramJson: sanitizeString(updates.diagramJson ?? existing.diagramJson, SCHEMA_LIMITS.DIAGRAM_JSON_MAX),
    };

    const docPath = `users/${uid}/materials/${materialId}`;
    try {
      await updateDoc(doc(db, 'users', uid, 'materials', materialId), {
        chapterNumber: merged.chapterNumber,
        gradeLevel: merged.gradeLevel,
        summary: merged.summary,
        formulas: merged.formulas,
        mathTricks: merged.mathTricks,
        diagramJson: merged.diagramJson,
      });
      setUserMaterials((prev) => prev.map((m) => (m.id === materialId ? merged : m)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, docPath);
    }
  };

  const saveLearningProgress = async (next: LearningProgressState) => {
    if (!firebaseUser) {
      setLearningProgress(next);
      return;
    }
    const uid = firebaseUser.uid;
    const docRef = doc(db, 'users', uid, 'learningProgress', 'main');
    try {
      await setDoc(docRef, {
        ownerId: uid,
        completedGrades: next.completedGrades.slice(0, 20),
        completedChapters: next.completedChapters.slice(0, 300),
        completedSubPackages: next.completedSubPackages.slice(0, 900),
        updatedAt: serverTimestamp(),
      });
      setLearningProgress(next);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${uid}/learningProgress/main`);
    }
  };

  const toggleGradeCompleted = async (gradeLevel: string) => {
    const exists = learningProgress.completedGrades.includes(gradeLevel);
    const nextGrades = exists
      ? learningProgress.completedGrades.filter((g) => g !== gradeLevel)
      : [...learningProgress.completedGrades, gradeLevel];
    await saveLearningProgress({ ...learningProgress, completedGrades: nextGrades });
  };

  const markChapterCompleted = async (chapterKey: string) => {
    if (learningProgress.completedChapters.includes(chapterKey)) return;
    await saveLearningProgress({
      ...learningProgress,
      completedChapters: [...learningProgress.completedChapters, chapterKey],
    });
  };

  const markSubPackageCompleted = async (subKey: string) => {
    if (learningProgress.completedSubPackages.includes(subKey)) return;
    await saveLearningProgress({
      ...learningProgress,
      completedSubPackages: [...learningProgress.completedSubPackages, subKey],
    });
  };

  const recordMistakes = async (inputs: NewMistakeInput[]) => {
    if (!firebaseUser || inputs.length === 0) return;
    const uid = firebaseUser.uid;
    const batch = writeBatch(db);
    const createdList: MistakeRecord[] = [];

    for (const item of inputs.slice(0, 30)) {
      const mRef = doc(collection(db, 'users', uid, 'mistakes'));
      const payload = {
        ownerId: uid,
        gradeLevel: sanitizeString(item.gradeLevel || 'Umum', 40),
        category: sanitizeString(item.category || 'Umum', 80),
        chapterTitle: sanitizeString(item.chapterTitle || 'Bab Utama', 140),
        bloomLevel: item.bloomLevel,
        errorCategory: item.errorCategory,
        questionPrompt: sanitizeString(item.questionPrompt || '-', 300),
        detailNote: sanitizeString(item.detailNote || '-', 300),
        createdAt: serverTimestamp(),
      };
      batch.set(mRef, payload);
      createdList.push({
        id: mRef.id,
        ...payload,
        createdAtMs: Date.now(),
      });
    }

    try {
      await batch.commit();
      setMistakes((prev) => [...createdList, ...prev].slice(0, 100));
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${uid}/mistakes`);
    }
  };

  const updateBookRole = async (bookId: string, roleType: 'utama' | 'pendukung') => {
    if (!firebaseUser || bookId.startsWith('builtin-')) return;
    const uid = firebaseUser.uid;
    const bookPath = `users/${uid}/books/${bookId}`;
    try {
      await updateDoc(doc(db, 'users', uid, 'books', bookId), {
        roleType,
        updatedAt: serverTimestamp(),
      });
      setUserBooks((prev) =>
        prev.map((b) => (b.id === bookId ? { ...b, roleType, updatedAtMs: Date.now() } : b))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, bookPath);
    }
  };

  const deleteBookAndRelated = async (bookId: string) => {
    if (!firebaseUser || bookId.startsWith('builtin-')) return;
    const uid = firebaseUser.uid;
    const batch = writeBatch(db);
    batch.delete(doc(db, 'users', uid, 'books', bookId));
    userMaterials
      .filter((m) => m.bookId === bookId && !m.id.startsWith('builtin-'))
      .forEach((m) => batch.delete(doc(db, 'users', uid, 'materials', m.id)));
    userQuestions
      .filter((q) => q.bookId === bookId && !q.id.startsWith('builtin-'))
      .forEach((q) => batch.delete(doc(db, 'users', uid, 'questions', q.id)));

    try {
      await batch.commit();
      setUserBooks((prev) => prev.filter((b) => b.id !== bookId));
      setUserMaterials((prev) => prev.filter((m) => m.bookId !== bookId));
      setUserQuestions((prev) => prev.filter((q) => q.bookId !== bookId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `users/${uid}/books/${bookId}`);
    }
  };

  const clearAuthError = () => setAuthError('');

  return (
    <AuthContext.Provider
      value={{
        authReady,
        firebaseUser,
        profile,
        rememberedSession,
        assessments,
        customCategories,
        books,
        materials,
        questions,
        learningProgress,
        mistakes,
        authLoading,
        dataLoading,
        authError,
        signInWithGoogle,
        logout,
        saveLastActiveNav,
        updateUserProfile,
        recordAssessment,
        deleteAssessment,
        addCustomCategory,
        deleteCustomCategory,
        saveApprovedBook,
        appendChapterQuestions,
        updateMaterialUnitDetails,
        toggleGradeCompleted,
        markChapterCompleted,
        markSubPackageCompleted,
        recordMistakes,
        updateBookRole,
        deleteBookAndRelated,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus dipanggil di dalam AuthProvider.');
  }
  return ctx;
}
