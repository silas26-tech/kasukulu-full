import { deleteDoc, doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { mergeJson } from "./mergeJson";

// A learner's progress (streaks, quiz scores, lessons finished, mistakes, flashcards...) is copied to
// their account, so it comes back when they sign in on another phone.

const COLLECTION = "learner_data";
const OWNER_KEY = "kasukulu_sync_uid_v1";
const RELOADED_KEY = "kasukulu_sync_reloaded_v1";
const PROGRESS_KEY = "lubuto_study_progress_v1";
const GCE_KEY = "kasukulu_gce_v1";

export const SYNC_KEYS = [
  PROGRESS_KEY,
  "kasukulu_parts_done_v1",
  "kasukulu_resume_v1",
  "kasukulu_topic_mastery_v1",
  "kasukulu_mistake_bank_v1",
  "kasukulu_exam_history_v1",
  "kasukulu_badges_v1",
  "kasukulu_flashcards_v1",
  "kasukulu_alevel_checklist_v1",
  "kasukulu_streak_celebrated_v1",
  "kasukulu_tour_done_v1",
  GCE_KEY,
];

const MAX_VALUE = 150_000;
const MAX_TOTAL = 800_000;

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string | null): void {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
}

/** Keeps the copy small enough for the account: only the newest notes and weak topics. */
function shrinkProgress(raw: string): string {
  if (raw.length <= MAX_VALUE) return raw;
  try {
    const p = JSON.parse(raw);
    if (Array.isArray(p.savedNotes)) p.savedNotes = p.savedNotes.slice(-30);
    if (Array.isArray(p.weaknesses)) p.weaknesses = p.weaknesses.slice(-100);
    return JSON.stringify(p);
  } catch {
    return raw;
  }
}

function collect(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of SYNC_KEYS) {
    let v = read(key);
    if (!v) continue;
    if (key === PROGRESS_KEY) v = shrinkProgress(v);
    if (v.length > MAX_VALUE) continue;
    out[key] = v;
  }
  let total = Object.values(out).reduce((n, v) => n + v.length, 0);
  while (total > MAX_TOTAL) {
    const biggest = Object.keys(out).sort((a, b) => out[b].length - out[a].length)[0];
    if (!biggest) break;
    total -= out[biggest].length;
    delete out[biggest];
  }
  return out;
}

export interface PullResult {
  /** True when this phone's saved data changed, so the app should reload to show it. */
  changed: boolean;
}

/**
 * Brings the account's saved progress onto this phone, joined with what is already here.
 * If another learner's data is on this phone, it is cleared first so accounts never mix.
 */
export async function pullAndMerge(uid: string): Promise<PullResult> {
  let changed = false;
  const owner = read(OWNER_KEY);
  if (owner && owner !== uid) {
    for (const key of SYNC_KEYS) write(key, null);
    changed = true;
  }
  write(OWNER_KEY, uid);

  const snap = await getDoc(doc(db, COLLECTION, uid));
  const cloud = snap.exists() ? (snap.data()?.sync as Record<string, unknown> | undefined) : undefined;
  if (cloud && typeof cloud === "object") {
    for (const key of SYNC_KEYS) {
      const cloudRaw = cloud[key];
      if (typeof cloudRaw !== "string") continue;
      const localRaw = read(key);
      if (key === GCE_KEY) {
        const timestamp = (raw: string | null): number => {
          try {
            const value = raw ? JSON.parse(raw) as { updatedAt?: unknown } : null;
            return value && typeof value.updatedAt === "number" ? value.updatedAt : 0;
          } catch {
            return 0;
          }
        };
        if (!localRaw || timestamp(cloudRaw) > timestamp(localRaw)) {
          write(key, cloudRaw);
          changed = true;
        }
        continue;
      }
      if (!localRaw) {
        write(key, cloudRaw);
        changed = true;
        continue;
      }
      try {
        const merged = JSON.stringify(mergeJson(JSON.parse(localRaw), JSON.parse(cloudRaw)));
        if (merged !== localRaw) {
          write(key, merged);
          changed = true;
        }
      } catch {
        // unreadable copy: keep this phone's data
      }
    }
  }
  return { changed };
}

/** True once per sign-in session, so the page reloads at most one time after syncing. */
export function shouldReloadAfterSync(uid: string): boolean {
  try {
    if (sessionStorage.getItem(RELOADED_KEY) === uid) return false;
    sessionStorage.setItem(RELOADED_KEY, uid);
    return true;
  } catch {
    return false;
  }
}

/** Saves this phone's progress to the account now and then. Returns a function that stops it. */
export function startAutoSync(uid: string): () => void {
  let last = "";
  let busy = false;
  const push = async () => {
    if (busy) return;
    const data = collect();
    if (Object.keys(data).length === 0) return;
    const s = JSON.stringify(data);
    if (s === last) return;
    busy = true;
    try {
      await setDoc(doc(db, COLLECTION, uid), { sync: data, updatedAt: serverTimestamp() });
      last = s;
    } catch {
      // offline or not allowed: try again next time
    } finally {
      busy = false;
    }
  };
  const onHide = () => {
    if (document.visibilityState === "hidden") void push();
  };
  const onGceUpdated = () => void push();
  void push();
  const timer = window.setInterval(() => void push(), 45_000);
  document.addEventListener("visibilitychange", onHide);
  window.addEventListener("pagehide", () => void push());
  window.addEventListener("kasukulu-gce-updated", onGceUpdated);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onHide);
    window.removeEventListener("kasukulu-gce-updated", onGceUpdated);
  };
}

export async function deleteCloudSync(uid: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, uid));
}
