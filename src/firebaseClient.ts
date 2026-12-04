import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  increment,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

const ID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/;

function sanitizeId(raw: unknown, prefix: string): string {
  const cleaned = String(raw || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 128);
  if (cleaned && ID_PATTERN.test(cleaned)) return cleaned;
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function clampInt(val: unknown, min: number, max: number, fallback = min): number {
  const n = Number.parseInt(String(val ?? fallback), 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function clampStr(val: unknown, maxLen: number, fallback = ''): string {
  const s = String(val ?? '').trim();
  const resolved = s || fallback;
  return resolved.slice(0, maxLen);
}

function toIsoString(ts: unknown): string {
  if (ts instanceof Timestamp) return ts.toDate().toISOString();
  if (ts && typeof (ts as { toDate?: () => Date }).toDate === 'function') {
    return (ts as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof ts === 'string' && ts.length >= 10) return ts;
  return new Date().toISOString();
}

export interface CloudUserSummary {
  uid: string;
  email: string;
  displayName: string;
  emailVerified: boolean;
}

export interface LocalQuizPayload {
  id: string;
  ownerUid?: string;
  title: string;
  description?: string;
  topic?: string;
  durationMinutes?: number;
  maxSubmissions?: number;
  questionCount?: number;
  isPublic?: boolean;
  shareCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface LocalQuestionPayload {
  id: string;
  quizId: string;
  order?: number;
  type: 'multiple_choice' | 'true_false' | string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  createdAt?: string;
}

export interface LocalAttemptPayload {
  id: string;
  quizId: string;
  quizTitle: string;
  userId?: string;
  respondentName?: string;
  submittedAt: string;
  timedOut: boolean;
  score: number;
  total: number;
  percentage: number;
  elapsedSeconds: number;
}

export interface LocalSubmissionPayload {
  id: string;
  quizId: string;
  quizOwnerUid: string;
  quizTitle: string;
  respondentName: string;
  submittedAt: string;
  timedOut: boolean;
  score: number;
  total: number;
  percentage: number;
  elapsedSeconds: number;
}

function toUserSummary(user: User | null): CloudUserSummary | null {
  if (!user) return null;
  return {
    uid: user.uid,
    email: user.email || '',
    displayName: user.displayName || (user.email ? user.email.split('@')[0] : 'Utilizador'),
    emailVerified: Boolean(user.emailVerified),
  };
}

export function getCurrentUser(): CloudUserSummary | null {
  return toUserSummary(auth.currentUser);
}

export function onAuthChanged(cb: (user: CloudUserSummary | null) => void): () => void {
  return onAuthStateChanged(auth, (user) => cb(toUserSummary(user)));
}

export async function signInWithGoogle(): Promise<CloudUserSummary | null> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  return toUserSummary(cred.user);
}

export async function signOutCloud(): Promise<void> {
  await signOut(auth);
}

export async function loadMyCloudQuizzes(uid: string): Promise<{
  quizzes: LocalQuizPayload[];
  questions: LocalQuestionPayload[];
}> {
  const cleanUid = sanitizeId(uid, 'usr');
  const quizzesPath = 'quizzes';
  let quizSnap;
  try {
    const q = query(collection(db, quizzesPath), where('ownerUid', '==', cleanUid));
    quizSnap = await getDocs(q);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, quizzesPath);
  }

  const quizzes: LocalQuizPayload[] = [];
  const allQuestions: LocalQuestionPayload[] = [];

  for (const docSnap of quizSnap.docs) {
    const d = docSnap.data();
    const quizId = String(d.id || docSnap.id);
    quizzes.push({
      id: quizId,
      ownerUid: String(d.ownerUid || cleanUid),
      title: String(d.title || ''),
      description: String(d.description || ''),
      topic: String(d.topic || 'Geral'),
      durationMinutes: Number(d.durationMinutes || 0),
      maxSubmissions: Number(d.maxSubmissions || 0),
      questionCount: Number(d.questionCount || 0),
      isPublic: d.isPublic !== false,
      shareCount: Number(d.shareCount || 0),
      createdAt: toIsoString(d.createdAt),
      updatedAt: toIsoString(d.updatedAt),
    });

    const questionsPath = `quizzes/${quizId}/questions`;
    try {
      const qSnap = await getDocs(
        query(collection(db, questionsPath), where('ownerUid', '==', cleanUid))
      );
      const quizQuestions: LocalQuestionPayload[] = [];
      for (const qDoc of qSnap.docs) {
        const qd = qDoc.data();
        quizQuestions.push({
          id: String(qd.id || qDoc.id),
          quizId,
          order: Number(qd.order || 0),
          type: qd.type === 'true_false' ? 'true_false' : 'multiple_choice',
          prompt: String(qd.prompt || ''),
          options: Array.isArray(qd.options) ? qd.options.map((o: unknown) => String(o)) : ['Verdadeiro', 'Falso'],
          correctIndex: Number(qd.correctIndex || 0),
          explanation: String(qd.explanation || ''),
          createdAt: toIsoString(qd.createdAt),
        });
      }
      quizQuestions.sort((a, b) => (a.order || 0) - (b.order || 0));
      allQuestions.push(...quizQuestions);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, questionsPath);
    }
  }

  quizzes.sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
  return { quizzes, questions: allQuestions };
}

export async function saveCloudQuiz(
  quiz: LocalQuizPayload,
  questions: LocalQuestionPayload[]
): Promise<{ quizId: string; syncedAt: string }> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) {
    throw new Error('Autenticação Google verificada necessária para guardar no servidor.');
  }

  const ownerUid = currentUser.uid;
  const quizId = sanitizeId(quiz.id, 'sim');
  const trimmedQuestions = questions.slice(0, 200);
  if (trimmedQuestions.length === 0) {
    throw new Error('O simulado precisa de pelo menos uma pergunta.');
  }

  const isPublic = quiz.isPublic !== false;
  const quizDocRef = doc(db, 'quizzes', quizId);
  const quizPath = `quizzes/${quizId}`;

  let existingSnap;
  try {
    existingSnap = await getDoc(quizDocRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, quizPath);
  }

  const baseQuizFields = {
    title: clampStr(quiz.title, 200, 'Simulado sem título'),
    description: clampStr(quiz.description, 1000, ''),
    topic: clampStr(quiz.topic, 100, 'Geral'),
    durationMinutes: clampInt(quiz.durationMinutes, 0, 360, 0),
    maxSubmissions: clampInt(quiz.maxSubmissions, 0, 999, 0),
    questionCount: clampInt(trimmedQuestions.length, 1, 200, 1),
    isPublic,
    shareCount: clampInt(quiz.shareCount, 0, 1000000, 0),
    updatedAt: serverTimestamp(),
  };

  if (existingSnap.exists()) {
    try {
      await updateDoc(quizDocRef, baseQuizFields);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, quizPath);
    }
  } else {
    try {
      await setDoc(quizDocRef, {
        id: quizId,
        ownerUid,
        ...baseQuizFields,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, quizPath);
    }
  }

  const questionsCollectionPath = `quizzes/${quizId}/questions`;
  let existingQuestionIds = new Set<string>();
  try {
    const existingQSnap = await getDocs(
      query(collection(db, questionsCollectionPath), where('ownerUid', '==', ownerUid))
    );
    existingQuestionIds = new Set(existingQSnap.docs.map((d) => d.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, questionsCollectionPath);
  }

  const normalizedQuestions = trimmedQuestions.map((q, idx) => {
    const qId = sanitizeId(q.id, `q_${idx}`);
    const qType = q.type === 'true_false' ? 'true_false' : 'multiple_choice';
    const rawOpts = Array.isArray(q.options) ? q.options : ['Verdadeiro', 'Falso'];
    const boundedOpts = rawOpts
      .slice(0, 6)
      .map((opt, optIdx) => clampStr(opt, 500, `Opção ${optIdx + 1}`));
    while (boundedOpts.length < 2) {
      boundedOpts.push(`Opção ${boundedOpts.length + 1}`);
    }
    const correctIndex = clampInt(q.correctIndex, 0, boundedOpts.length - 1, 0);
    return {
      id: qId,
      quizId,
      ownerUid,
      isPublic,
      order: clampInt(idx, 0, 500, idx),
      type: qType,
      prompt: clampStr(q.prompt, 2000, `Pergunta ${idx + 1}`),
      options: boundedOpts,
      correctIndex,
      explanation: clampStr(q.explanation, 2000, ''),
    };
  });

  const keepIds = new Set(normalizedQuestions.map((q) => q.id));

  for (const oldId of existingQuestionIds) {
    if (!keepIds.has(oldId)) {
      const delPath = `${questionsCollectionPath}/${oldId}`;
      try {
        await deleteDoc(doc(db, questionsCollectionPath, oldId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, delPath);
      }
    }
  }

  for (const qData of normalizedQuestions) {
    const qPath = `${questionsCollectionPath}/${qData.id}`;
    const qRef = doc(db, questionsCollectionPath, qData.id);
    if (existingQuestionIds.has(qData.id)) {
      try {
        await updateDoc(qRef, {
          order: qData.order,
          type: qData.type,
          prompt: qData.prompt,
          options: qData.options,
          correctIndex: qData.correctIndex,
          explanation: qData.explanation,
          isPublic: qData.isPublic,
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, qPath);
      }
    } else {
      try {
        await setDoc(qRef, {
          ...qData,
          createdAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, qPath);
      }
    }
  }

  return { quizId, syncedAt: new Date().toISOString() };
}

export async function deleteCloudQuiz(quizId: string): Promise<void> {
  const cleanId = sanitizeId(quizId, 'sim');
  const quizPath = `quizzes/${cleanId}`;
  const quizRef = doc(db, 'quizzes', cleanId);

  let quizSnap;
  try {
    quizSnap = await getDoc(quizRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, quizPath);
  }
  if (!quizSnap.exists()) return;

  const ownerUid = auth.currentUser?.uid || '';
  const questionsPath = `quizzes/${cleanId}/questions`;
  try {
    const qSnap = await getDocs(
      query(collection(db, questionsPath), where('ownerUid', '==', ownerUid))
    );
    for (const qDoc of qSnap.docs) {
      const qPath = `${questionsPath}/${qDoc.id}`;
      try {
        await deleteDoc(doc(db, questionsPath, qDoc.id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, qPath);
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, questionsPath);
  }

  const submissionsPath = `quizzes/${cleanId}/submissions`;
  try {
    const sSnap = await getDocs(
      query(collection(db, submissionsPath), where('quizOwnerUid', '==', ownerUid))
    );
    for (const sDoc of sSnap.docs) {
      const sPath = `${submissionsPath}/${sDoc.id}`;
      try {
        await deleteDoc(doc(db, submissionsPath, sDoc.id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, sPath);
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, submissionsPath);
  }

  try {
    await deleteDoc(quizRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, quizPath);
  }
}

export async function fetchPublicQuizFromCloud(quizId: string): Promise<{
  quiz: LocalQuizPayload;
  questions: LocalQuestionPayload[];
} | null> {
  if (!ID_PATTERN.test(quizId)) return null;

  const quizPath = `quizzes/${quizId}`;
  let quizSnap;
  try {
    quizSnap = await getDoc(doc(db, 'quizzes', quizId));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, quizPath);
  }

  if (!quizSnap.exists()) return null;
  const d = quizSnap.data();

  const questionsPath = `quizzes/${quizId}/questions`;
  let qSnap;
  try {
    qSnap = await getDocs(
      query(collection(db, questionsPath), where('isPublic', '==', true))
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, questionsPath);
  }

  const quiz: LocalQuizPayload = {
    id: String(d.id || quizSnap.id),
    ownerUid: String(d.ownerUid || ''),
    title: String(d.title || ''),
    description: String(d.description || ''),
    topic: String(d.topic || 'Geral'),
    durationMinutes: Number(d.durationMinutes || 0),
    maxSubmissions: Number(d.maxSubmissions || 0),
    questionCount: Number(d.questionCount || qSnap.docs.length),
    isPublic: Boolean(d.isPublic),
    shareCount: Number(d.shareCount || 0),
    createdAt: toIsoString(d.createdAt),
    updatedAt: toIsoString(d.updatedAt),
  };

  const questions: LocalQuestionPayload[] = qSnap.docs.map((qDoc) => {
    const qd = qDoc.data();
    return {
      id: String(qd.id || qDoc.id),
      quizId: quiz.id,
      order: Number(qd.order || 0),
      type: qd.type === 'true_false' ? 'true_false' : 'multiple_choice',
      prompt: String(qd.prompt || ''),
      options: Array.isArray(qd.options) ? qd.options.map((o: unknown) => String(o)) : ['Verdadeiro', 'Falso'],
      correctIndex: Number(qd.correctIndex || 0),
      explanation: String(qd.explanation || ''),
      createdAt: toIsoString(qd.createdAt),
    };
  });
  questions.sort((a, b) => (a.order || 0) - (b.order || 0));

  return { quiz, questions };
}

export async function loadCloudAttempts(uid: string): Promise<LocalAttemptPayload[]> {
  const cleanUid = sanitizeId(uid, 'usr');
  const attemptsPath = `users/${cleanUid}/attempts`;
  try {
    const snap = await getDocs(query(collection(db, attemptsPath), where('userId', '==', cleanUid)));
    const items: LocalAttemptPayload[] = snap.docs.map((dSnap) => {
      const d = dSnap.data();
      return {
        id: String(d.id || dSnap.id),
        quizId: String(d.quizId || ''),
        quizTitle: String(d.quizTitle || ''),
        userId: String(d.userId || cleanUid),
        submittedAt: String(d.submittedAt || toIsoString(d.createdAt)),
        timedOut: Boolean(d.timedOut),
        score: Number(d.score || 0),
        total: Number(d.total || 1),
        percentage: Number(d.percentage || 0),
        elapsedSeconds: Number(d.elapsedSeconds || 1),
      };
    });
    items.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, attemptsPath);
  }
}

export async function saveCloudAttempt(uid: string, attempt: LocalAttemptPayload): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified || currentUser.uid !== uid) return;

  const attemptId = sanitizeId(attempt.id, 'att');
  const cleanQuizId = sanitizeId(attempt.quizId, 'sim');
  const path = `users/${uid}/attempts/${attemptId}`;
  const total = clampInt(attempt.total, 1, 200, 1);
  const score = clampInt(attempt.score, 0, total, 0);

  try {
    await setDoc(doc(db, 'users', uid, 'attempts', attemptId), {
      id: attemptId,
      quizId: cleanQuizId,
      quizTitle: clampStr(attempt.quizTitle, 200, 'Simulado'),
      userId: uid,
      submittedAt: clampStr(attempt.submittedAt, 64, new Date().toISOString()),
      timedOut: Boolean(attempt.timedOut),
      score,
      total,
      percentage: clampInt(attempt.percentage, 0, 100, 0),
      elapsedSeconds: clampInt(attempt.elapsedSeconds, 1, 86400, 1),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function incrementQuizShareCount(quizId: string): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) return;
  const cleanId = sanitizeId(quizId, 'sim');
  const quizPath = `quizzes/${cleanId}`;
  const quizRef = doc(db, 'quizzes', cleanId);
  try {
    await updateDoc(quizRef, {
      shareCount: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, quizPath);
  }
}

export async function saveCloudSubmission(
  quizId: string,
  quizOwnerUid: string,
  attempt: LocalAttemptPayload
): Promise<void> {
  const cleanQuizId = sanitizeId(quizId, 'sim');
  const cleanOwnerUid = sanitizeId(quizOwnerUid, 'usr');
  const submissionId = sanitizeId(attempt.id, 'sub');
  const path = `quizzes/${cleanQuizId}/submissions/${submissionId}`;
  const total = clampInt(attempt.total, 1, 200, 1);
  const score = clampInt(attempt.score, 0, total, 0);
  const respondentName = clampStr(attempt.respondentName, 120, '');

  try {
    await setDoc(doc(db, 'quizzes', cleanQuizId, 'submissions', submissionId), {
      id: submissionId,
      quizId: cleanQuizId,
      quizOwnerUid: cleanOwnerUid,
      quizTitle: clampStr(attempt.quizTitle, 200, 'Simulado'),
      respondentName,
      submittedAt: clampStr(attempt.submittedAt, 64, new Date().toISOString()),
      timedOut: Boolean(attempt.timedOut),
      score,
      total,
      percentage: clampInt(attempt.percentage, 0, 100, 0),
      elapsedSeconds: clampInt(attempt.elapsedSeconds, 1, 86400, 1),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function loadCloudSubmissionsForQuizzes(
  uid: string,
  quizIds: string[]
): Promise<LocalSubmissionPayload[]> {
  const cleanUid = sanitizeId(uid, 'usr');
  const uniqueIds = Array.from(new Set(quizIds.filter((id) => ID_PATTERN.test(id))));
  const results: LocalSubmissionPayload[] = [];

  for (const qId of uniqueIds) {
    const subPath = `quizzes/${qId}/submissions`;
    try {
      const snap = await getDocs(
        query(collection(db, subPath), where('quizOwnerUid', '==', cleanUid))
      );
      for (const sDoc of snap.docs) {
        const d = sDoc.data();
        results.push({
          id: String(d.id || sDoc.id),
          quizId: String(d.quizId || qId),
          quizOwnerUid: String(d.quizOwnerUid || cleanUid),
          quizTitle: String(d.quizTitle || 'Simulado'),
          respondentName: String(d.respondentName || ''),
          submittedAt: String(d.submittedAt || toIsoString(d.createdAt)),
          timedOut: Boolean(d.timedOut),
          score: Number(d.score || 0),
          total: Number(d.total || 1),
          percentage: Number(d.percentage || 0),
          elapsedSeconds: Number(d.elapsedSeconds || 1),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, subPath);
    }
  }

  results.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  return results;
}

export async function deleteCloudSubmission(quizId: string, submissionId: string): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) return;
  const cleanQuizId = sanitizeId(quizId, 'sim');
  const cleanSubId = sanitizeId(submissionId, 'sub');
  const subPath = `quizzes/${cleanQuizId}/submissions/${cleanSubId}`;
  try {
    await deleteDoc(doc(db, 'quizzes', cleanQuizId, 'submissions', cleanSubId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, subPath);
  }
}

export function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err || '');
  return msg.toLowerCase().includes('quota exceeded');
}

export function getQuotaUpgradeUrl(): string {
  return `https://console.firebase.google.com/project/${firebaseConfig.projectId}/firestore/databases/${firebaseConfig.firestoreDatabaseId}/data?openUpgradeDialog=true`;
}

export function getProjectConsoleUrl(): string {
  return `https://console.firebase.google.com/project/${firebaseConfig.projectId}/firestore/databases/${firebaseConfig.firestoreDatabaseId}/data`;
}

export const SaberJaCloud = {
  getCurrentUser,
  onAuthChanged,
  signInWithGoogle,
  signOutCloud,
  loadMyCloudQuizzes,
  saveCloudQuiz,
  deleteCloudQuiz,
  fetchPublicQuizFromCloud,
  loadCloudAttempts,
  saveCloudAttempt,
  saveCloudSubmission,
  loadCloudSubmissionsForQuizzes,
  deleteCloudSubmission,
  incrementQuizShareCount,
  isQuotaError,
  getQuotaUpgradeUrl,
  getProjectConsoleUrl,
};

declare global {
  interface Window {
    SaberJaCloud?: typeof SaberJaCloud;
  }
}

window.SaberJaCloud = SaberJaCloud;
window.dispatchEvent(new CustomEvent('saberja-cloud-ready', { detail: SaberJaCloud }));
