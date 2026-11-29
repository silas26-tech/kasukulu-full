import type { LearnerProfile, SyllabusTopic } from "../data/curriculum";
import { readJsonLoose } from "./readJson";

// A broad topic such as "Banking, Insurance, Advertising & Warehousing" is split into small parts.
// Each part is one short lesson, so a learner studies one idea per session.

export interface LessonPart {
  title: string;
  blurb: string;
}

const PARTS_PREFIX = "kasukulu_parts_v1:";
const DONE_KEY = "kasukulu_parts_done_v1";

export function partsStorageKey(topic: SyllabusTopic): string {
  return PARTS_PREFIX + topic.id;
}

export function readCachedParts(topic: SyllabusTopic): LessonPart[] | null {
  try {
    const raw = localStorage.getItem(partsStorageKey(topic));
    if (!raw) return null;
    const list = JSON.parse(raw);
    return isParts(list) ? list : null;
  } catch {
    return null;
  }
}

function isParts(v: unknown): v is LessonPart[] {
  return (
    Array.isArray(v) &&
    v.length > 0 &&
    v.every((p) => p && typeof p.title === "string" && typeof p.blurb === "string")
  );
}

/** Gets the small parts of a topic. Remembered on the phone, so it works offline after the first time. */
export async function loadLessonParts(
  profile: LearnerProfile,
  topic: SyllabusTopic,
  signal?: AbortSignal
): Promise<LessonPart[]> {
  const cached = readCachedParts(topic);
  if (cached) return cached;
  const res = await fetch("/api/tutor/lesson-parts", {
    method: "POST",
    signal,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tutorId: topic.tutorId, profile, topicId: topic.id }),
  });
  const data = await readJsonLoose(res);
  if (!res.ok || data?.error || !isParts(data?.parts)) {
    throw new Error(data?.error || "Could not split this topic into parts.");
  }
  try {
    localStorage.setItem(partsStorageKey(topic), JSON.stringify(data.parts));
  } catch {
    // storage full: still works this time
  }
  return data.parts as LessonPart[];
}

/** Same format the Lesson tab uses to save a lesson (see LessonPanel). */
export function lessonKeyFor(
  profile: LearnerProfile,
  topic: SyllabusTopic,
  part: string
): string {
  const base = `${profile.grade}|${profile.languageAid ?? ""}|${topic.id}|`;
  return part ? `${base}|${part}` : base;
}

function readDone(): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(DONE_KEY) ?? "[]");
    return Array.isArray(list) ? list.filter((k) => typeof k === "string") : [];
  } catch {
    return [];
  }
}

export function isPartDone(key: string): boolean {
  return readDone().includes(key);
}

export function markPartDone(key: string): void {
  try {
    const list = readDone();
    if (list.includes(key)) return;
    localStorage.setItem(DONE_KEY, JSON.stringify([...list, key].slice(-400)));
  } catch {
    // ignore
  }
}

/** How many lesson parts the learner has finished, for keys that start with the given text (for example "Grade 12|"). */
export function countDoneParts(prefix: string): number {
  return readDone().filter((k) => k.startsWith(prefix) && k.includes("||")).length;
}
