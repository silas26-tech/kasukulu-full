// Remembers where each learner stopped in every topic, so they can carry on later,
// on this phone or (after sign-in) on a new one. Saved on the device and synced with the account.
import { ECZ_TOPICS, type SyllabusTopic } from "../data/curriculum";

export const RESUME_KEY = "kasukulu_resume_v1";

export interface ResumeEntry {
  topicId: string;
  /** When the learner last studied this topic (milliseconds). */
  at: number;
  /** The small part of the topic they were on ("" for a whole-topic lesson). */
  part: string;
  state: "reading" | "exercise" | "done";
  /** Position inside the lesson (0 is the first section). */
  section: number;
  sections: number;
}

function readAll(): Record<string, ResumeEntry> {
  try {
    const raw = JSON.parse(localStorage.getItem(RESUME_KEY) ?? "{}");
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  } catch {
    return {};
  }
}

export function saveResume(entry: ResumeEntry): void {
  try {
    const all = readAll();
    all[entry.topicId] = entry;
    // Keep the newest 80 topics so this never grows without limit.
    const newest = Object.values(all)
      .sort((a, b) => (b.at ?? 0) - (a.at ?? 0))
      .slice(0, 80);
    const next: Record<string, ResumeEntry> = {};
    for (const e of newest) next[e.topicId] = e;
    localStorage.setItem(RESUME_KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: studying still works, the place just is not remembered.
  }
}

export function getResume(topicId: string): ResumeEntry | null {
  const e = readAll()[topicId];
  return e && typeof e.at === "number" ? e : null;
}

export interface ResumeItem {
  topic: SyllabusTopic;
  entry: ResumeEntry;
}

/** The learner's most recently studied topics for their grade, newest first. */
export function recentResumes(grade: string, limit = 3): ResumeItem[] {
  const byId = new Map(ECZ_TOPICS.map((t) => [t.id, t]));
  const items: ResumeItem[] = [];
  for (const entry of Object.values(readAll())) {
    const topic = byId.get(entry?.topicId);
    if (topic && topic.grade === grade) items.push({ topic, entry });
  }
  return items.sort((a, b) => b.entry.at - a.entry.at).slice(0, limit);
}

/** A short line telling the learner where they stopped. */
export function describeResume(entry: ResumeEntry): string {
  const where = entry.part ? `${entry.part} · ` : "";
  if (entry.state === "done") return `${where}finished. Pick the next part.`;
  if (entry.state === "exercise") return `${where}practice questions`;
  const total = Math.max(entry.sections, 1);
  return `${where}section ${Math.min(entry.section + 1, total)} of ${total}`;
}
