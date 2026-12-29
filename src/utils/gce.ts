// GCE candidates are private candidates who write the ECZ General Certificate of Education
// (Grade 12 level) outside a normal school class. Their settings are kept in the learner's private sync record.
const KEY = "kasukulu_gce_v1";

export interface GceDetails {
  enabled: boolean;
  attempt: "first" | "resit";
  subjects: string[];
  examDate: string; // YYYY-MM-DD, or ""
  community: string;
  registered: "yes" | "not-yet" | "";
  done: string[]; // ticked checklist ids
  updatedAt: number;
}

export const GCE_EVENT = "kasukulu:gce-changed";

const EMPTY: GceDetails = { enabled: false, attempt: "first", subjects: [], examDate: "", community: "", registered: "", done: [], updatedAt: 0 };

export function loadGce(): GceDetails {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...EMPTY };
    const p = JSON.parse(raw) as Partial<GceDetails>;
    return {
      enabled: Boolean(p.enabled),
      attempt: p.attempt === "resit" ? "resit" : "first",
      subjects: Array.isArray(p.subjects) ? p.subjects.map(String).slice(0, 9) : [],
      examDate: typeof p.examDate === "string" ? p.examDate.slice(0, 10) : "",
      community: typeof p.community === "string" ? p.community.slice(0, 100) : "",
      registered: p.registered === "yes" || p.registered === "not-yet" ? p.registered : "",
      done: Array.isArray(p.done) ? p.done.map(String).slice(0, 30) : [],
      updatedAt: typeof p.updatedAt === "number" && Number.isFinite(p.updatedAt) ? p.updatedAt : 0,
    };
  } catch {
    return { ...EMPTY };
  }
}

export function saveGce(d: GceDetails): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...d, updatedAt: Date.now() }));
  } catch {
    // storage blocked: the choice lasts until the page is closed
  }
  window.dispatchEvent(new Event(GCE_EVENT));
}

export function isGceCandidate(): boolean {
  return loadGce().enabled;
}
