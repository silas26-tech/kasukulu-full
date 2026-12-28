import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp,
} from "firebase/firestore";
import firebaseConfig from "../firebase-applet-config.json";
import type { CompetitionLeaderboardEntry } from "./data/competitions";
import type { GradeLevel } from "./data/curriculum";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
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
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const STARTUP_TIMEOUT_MS = 3000;

export function subscribeToAuth(
  callback: (user: User | null) => void
): () => void {
  let resolvedInitial = false;
  const timeoutId = window.setTimeout(() => {
    if (!resolvedInitial) {
      resolvedInitial = true;
      callback(auth.currentUser ?? null);
    }
  }, STARTUP_TIMEOUT_MS);

  const unsubscribe = onAuthStateChanged(
    auth,
    (user) => {
      if (!resolvedInitial) {
        resolvedInitial = true;
        window.clearTimeout(timeoutId);
      }
      callback(user);
    },
    () => {
      if (!resolvedInitial) {
        resolvedInitial = true;
        window.clearTimeout(timeoutId);
      }
      callback(null);
    }
  );

  return () => {
    window.clearTimeout(timeoutId);
    unsubscribe();
  };
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

/**
 * Turns what a learner types into an international Zambian number, or null if it cannot be one.
 * Accepts 0977123456, 977123456, +260977123456 and 260 977 123 456.
 */
export function normalizeZambianPhone(input: string): string | null {
  let d = input.replace(/[^\d+]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  else if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("260")) d = d.slice(3);
  else if (d.startsWith("0")) d = d.slice(1);
  // Zambian mobile numbers are 9 digits after the country code and start with 7 or 9.
  if (!/^[79]\d{8}$/.test(d)) return null;
  return `+260${d}`;
}

/** Phone sign-in without SMS: the number plus a 6-digit PIN. Free, no code is sent. */
export const PHONE_EMAIL_DOMAIN = "phone.kasukulu.app";

function phoneToEmail(phone: string): string {
  return `${phone.replace("+", "")}@${PHONE_EMAIL_DOMAIN}`;
}

export function isValidPin(pin: string): boolean {
  return /^\d{6,8}$/.test(pin);
}

/** New accounts use a 6-digit PIN; reject obvious repeated and counting patterns. */
export function isStrongNewPin(pin: string): boolean {
  if (!/^\d{6}$/.test(pin)) return false;
  if (/^(\d)\1{5}$/.test(pin)) return false;
  if (pin === "012345" || pin === "123456" || pin === "654321" || pin === "543210") return false;
  return true;
}

export async function signUpWithPhonePin(phone: string, pin: string): Promise<User> {
  const result = await createUserWithEmailAndPassword(auth, phoneToEmail(phone), pin);
  return result.user;
}

export async function signInWithPhonePin(phone: string, pin: string): Promise<User> {
  const result = await signInWithEmailAndPassword(auth, phoneToEmail(phone), pin);
  return result.user;
}

/** Plain-language message for a Firebase sign-in error. */
export function friendlyAuthError(err: unknown): string {
  const code = String((err as { code?: string })?.code ?? "");
  switch (code) {
    case "auth/invalid-phone-number":
      return "That phone number does not look right. Use a Zambian number like 0977 123 456.";
    case "auth/too-many-requests":
      return "Too many tries. Please wait a few minutes and try again.";
    case "auth/email-already-in-use":
      return "This number already has an account. Choose \"I already have an account\" and enter your PIN.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
    case "auth/invalid-login-credentials":
      return "Wrong phone number or PIN. Check them and try again.";
    case "auth/weak-password":
      return "Your PIN must be 6 digits.";
    case "auth/operation-not-allowed":
    case "auth/billing-not-enabled":
      return "Phone sign-in is not switched on yet. Please use Google sign-in for now.";
    case "auth/network-request-failed":
      return "No internet connection. Check your data or Wi-Fi and try again.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Sign-in was cancelled.";
    case "auth/popup-blocked":
      return "Your browser blocked the Google window. Allow popups and try again.";
    case "auth/captcha-check-failed":
    case "auth/missing-client-identifier":
      return "We could not confirm you are not a robot. Refresh the page and try again.";
    default:
      return err instanceof Error && err.message
        ? "Sign-in did not work. Please try again."
        : "Sign-in did not work. Please try again.";
  }
}

/** A short label for the signed-in learner: their phone number or email. */
export function accountLabel(user: User | null | undefined): string {
  if (!user) return "";
  const email = user.email ?? "";
  if (email.endsWith(`@${PHONE_EMAIL_DOMAIN}`)) return `+${email.split("@")[0]}`;
  return user.phoneNumber || email || user.displayName || "Signed in";
}

/** True when the learner has no email at all (phone sign-in). */
export function isPhoneAccount(user: User | null | undefined): boolean {
  return !!user && (!!user.phoneNumber || (user.email ?? "").endsWith(`@${PHONE_EMAIL_DOMAIN}`));
}

export async function signOutLearner(): Promise<void> {
  await signOut(auth);
}

/** Leaderboard entries are written only by the verified server endpoint. */
export type VerifiedRecordResult =
  | { ok: true; entryId: string }
  | { ok: false; notConfigured: boolean; error: string };

/**
 * Asks the server to record a verified score. The server checks the Google sign-in and the
 * signed receipt from marking, then writes the entry itself, so the browser cannot make up a score.
 * If the server is not set up for this yet, notConfigured is true and publishing stays disabled.
 */
export async function recordVerifiedEntry(input: {
  receipt: string;
  receiptSignature: string;
  learnerName: string;
  schoolName: string;
  province: string;
  timeTakenSeconds: number;
}): Promise<VerifiedRecordResult> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    return {
      ok: false,
      notConfigured: false,
      error: "Please sign in before recording your score.",
    };
  }
  try {
    const idToken = await currentUser.getIdToken();
    const res = await fetch("/api/competitions/record", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify(input),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && typeof data.entryId === "string") {
      return { ok: true, entryId: data.entryId };
    }
    return {
      ok: false,
      notConfigured: res.status === 503 && data?.code === "not_configured",
      error: data?.error || "Could not save your score. Please try again.",
    };
  } catch {
    return {
      ok: false,
      notConfigured: false,
      error: "Could not reach Kasukulu. Check your connection and try again.",
    };
  }
}

export async function deleteCompetitionEntry(entryId: string): Promise<void> {
  const path = "competition_entries";
  try {
    await deleteDoc(doc(db, path, entryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${path}/${entryId}`);
  }
}

/** Deletes every leaderboard entry belonging to the signed-in learner. */
export async function deleteMyCompetitionEntries(uid: string): Promise<number> {
  const path = "competition_entries";
  try {
    const snap = await getDocs(
      query(
        collection(db, path),
        where("status", "==", "official"),
        where("uid", "==", uid),
        limit(200)
      )
    );
    await Promise.all(snap.docs.map((d) => deleteDoc(d.ref)));
    return snap.size;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}


export interface LearnerDirectoryEntry {
  id: string;
  name: string;
  school: string;
  grade: string;
  province: string;
  district: string;
  updatedAtMillis: number | null;
}

/**
 * Streams real learner profile documents to the administrator directory.
 * Firestore rules restrict this collection-wide read to the verified admin.
 */
export function listenToLearnerDirectory(
  onLearners: (learners: LearnerDirectoryEntry[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = "learners";
  const q = query(collection(db, path), orderBy("updatedAt", "desc"), limit(500));
  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const learners = snapshot.docs
        .map((docSnap): LearnerDirectoryEntry | null => {
          const data = docSnap.data();
          const profile =
            data.profile && typeof data.profile === "object"
              ? (data.profile as Record<string, unknown>)
              : null;
          if (!profile) return null;
          const updatedAt = data.updatedAt as Timestamp | undefined;
          return {
            id: docSnap.id,
            name: typeof profile.name === "string" ? profile.name : "Unnamed learner",
            school: typeof profile.school === "string" ? profile.school : "",
            grade: typeof profile.grade === "string" ? profile.grade : "Not set",
            province: typeof profile.province === "string" ? profile.province : "Not set",
            district: typeof profile.district === "string" ? profile.district : "Not provided",
            updatedAtMillis:
              updatedAt && typeof updatedAt.toMillis === "function"
                ? updatedAt.toMillis()
                : null,
          };
        })
        .filter((learner): learner is LearnerDirectoryEntry => learner !== null)
        .sort((a, b) => (b.updatedAtMillis ?? 0) - (a.updatedAtMillis ?? 0));
      onLearners(learners);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
  return unsubscribe;
}

export function listenToCompetitionLeaderboard(
  onEntries: (entries: CompetitionLeaderboardEntry[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = "competition_entries";
  const q = query(
    collection(db, path),
    where("status", "==", "official"),
    limit(200)
  );

  let resolvedInitial = false;
  const timeoutId = window.setTimeout(() => {
    if (!resolvedInitial) {
      resolvedInitial = true;
      onEntries([]);
    }
  }, STARTUP_TIMEOUT_MS);

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      if (!resolvedInitial) {
        resolvedInitial = true;
        window.clearTimeout(timeoutId);
      }
      const items: CompetitionLeaderboardEntry[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        const ts = d.submittedAt as Timestamp | undefined;
        const submittedAtMillis =
          ts && typeof ts.toMillis === "function" ? ts.toMillis() : Date.now();
        return {
          id: docSnap.id,
          uid: String(d.uid ?? ""),
          learnerName: String(d.learnerName ?? ""),
          schoolName: String(d.schoolName ?? ""),
          province: String(d.province ?? ""),
          grade: (d.grade as GradeLevel) || "Grade 12",
          competitionId: String(d.competitionId ?? ""),
          competitionTitle: String(d.competitionTitle ?? ""),
          totalScore: Number(d.totalScore ?? 0),
          maxScore: Number(d.maxScore ?? 20),
          percentage: Number(d.percentage ?? 0),
          timeTakenSeconds: Number(d.timeTakenSeconds ?? 0),
          questionsCorrect: Number(d.questionsCorrect ?? 0),
          questionsTotal: Number(d.questionsTotal ?? 0),
          markedSummary: String(d.markedSummary ?? ""),
          status: "official",
          submittedAtMillis,
        };
      });

      items.sort((a, b) => {
        if (b.percentage !== a.percentage) return b.percentage - a.percentage;
        if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
        return a.timeTakenSeconds - b.timeTakenSeconds;
      });

      onEntries(items);
    },
    (error) => {
      if (!resolvedInitial) {
        resolvedInitial = true;
        window.clearTimeout(timeoutId);
      }
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(
          wrapped instanceof Error ? wrapped : new Error(String(wrapped))
        );
      }
    }
  );

  return () => {
    window.clearTimeout(timeoutId);
    unsubscribe();
  };
}

export interface PracticalLogEntry {
  id: string;
  activity: string;
  date: string;
  status: "planned" | "in-progress" | "completed";
  observations: string;
  conclusion: string;
}

export type PracticalLogbooks = Record<string, PracticalLogEntry[]>;

/** Streams only the signed-in learner's practical logbooks from Firestore. */
export function listenToMyPracticalLogbooks(
  uid: string,
  onLogbooks: (logbooks: PracticalLogbooks) => void,
  onError: (error: Error) => void
): () => void {
  const path = `practical_logbooks/${uid}/subjects`;
  return onSnapshot(
    collection(db, "practical_logbooks", uid, "subjects"),
    (snapshot) => {
      const result: PracticalLogbooks = {};
      snapshot.docs.forEach((item) => {
        const data = item.data();
        if (Array.isArray(data.entries)) {
          result[item.id] = data.entries as PracticalLogEntry[];
        }
      });
      onLogbooks(result);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

/** Saves one subject's logbook; Firestore rules enforce ownership and size limits. */
export async function saveMyPracticalLogbook(
  uid: string,
  subjectId: string,
  entries: PracticalLogEntry[]
): Promise<void> {
  const path = `practical_logbooks/${uid}/subjects/${subjectId}`;
  try {
    await setDoc(doc(db, "practical_logbooks", uid, "subjects", subjectId), {
      entries,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/** Headers used by AI endpoints: a verified Firebase ID token plus the device fallback. */
export async function getKasukuluAuthHeaders(): Promise<Record<string, string>> {
  const user = auth.currentUser;
  if (!user) return {};
  try {
    return { "X-Kasukulu-Auth": await user.getIdToken() };
  } catch {
    return {};
  }
}
