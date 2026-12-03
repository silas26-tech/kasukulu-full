import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { getLocalDateKey } from "../data/curriculum";
import { getDeviceId } from "./deviceId";

// Anonymous usage counts so the owner can see how many learners use the app and come back.
// Only a random device code and counts are saved: no names, phone numbers or emails.

const FIRST_KEY = "kasukulu_first_seen_v1";
const OPENS_KEY = "kasukulu_opens_v1";
const MIN_GAP_MS = 3 * 60 * 1000;

export interface ActivityInfo {
  grade: string;
  signedIn: boolean;
  sessions: number;
  quizAnswered: number;
}

let countedOpenThisLoad = false;
let lastSentAt = 0;
let lastSentJson = "";
let timer: number | null = null;
let latest: ActivityInfo | null = null;

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore
  }
}

function firstSeen(today: string): string {
  const existing = safeGet(FIRST_KEY);
  if (existing && /^\d{4}-\d{2}-\d{2}$/.test(existing)) return existing;
  safeSet(FIRST_KEY, today);
  return today;
}

function opensToday(today: string): number {
  let count = 0;
  try {
    const raw = JSON.parse(safeGet(OPENS_KEY) ?? "{}");
    if (raw && raw.date === today && typeof raw.count === "number") count = raw.count;
  } catch {
    count = 0;
  }
  if (!countedOpenThisLoad) {
    countedOpenThisLoad = true;
    count += 1;
    safeSet(OPENS_KEY, JSON.stringify({ date: today, count }));
  }
  return Math.min(count, 500);
}

async function send(): Promise<void> {
  timer = null;
  const info = latest;
  if (!info) return;
  const today = getLocalDateKey();
  const learner = getDeviceId();
  const payload = {
    date: today,
    learner,
    grade: String(info.grade).slice(0, 20),
    signedIn: info.signedIn,
    firstDate: firstSeen(today),
    opens: opensToday(today),
    sessions: Math.min(Math.max(0, Math.floor(info.sessions)), 500),
    quizAnswered: Math.min(Math.max(0, Math.floor(info.quizAnswered)), 5000),
  };
  const json = JSON.stringify(payload);
  if (json === lastSentJson) return;
  try {
    await setDoc(
      doc(db, "activity", `${today}_${learner}`),
      { ...payload, updatedAt: serverTimestamp() },
      { merge: true }
    );
    lastSentJson = json;
    lastSentAt = Date.now();
  } catch {
    // offline or not allowed yet: try again later
  }
}

/** Records today's activity for this device, at most once every few minutes. */
export function recordActivity(info: ActivityInfo): void {
  latest = info;
  if (timer !== null) return;
  const wait = Math.max(0, MIN_GAP_MS - (Date.now() - lastSentAt));
  timer = window.setTimeout(() => void send(), wait === MIN_GAP_MS ? 2000 : wait);
}
