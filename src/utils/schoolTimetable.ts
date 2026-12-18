// The learner's real SCHOOL timetable (class periods). Kept on this device.
// This is separate from the study timetable in the Calendar tab.
const KEY = "kasukulu_school_timetable_v1";
export const SCHOOL_TT_EVENT = "kasukulu:school-timetable-changed";

export interface SchoolLesson {
  id: string;
  day: 1 | 2 | 3 | 4 | 5 | 6; // 1 = Monday ... 6 = Saturday
  start: string; // "07:30"
  end: string; // "08:10"
  subject: string;
  room: string;
}

export const SCHOOL_DAYS: { day: SchoolLesson["day"]; short: string; full: string }[] = [
  { day: 1, short: "Mon", full: "Monday" },
  { day: 2, short: "Tue", full: "Tuesday" },
  { day: 3, short: "Wed", full: "Wednesday" },
  { day: 4, short: "Thu", full: "Thursday" },
  { day: 5, short: "Fri", full: "Friday" },
  { day: 6, short: "Sat", full: "Saturday" },
];

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export function loadSchoolTimetable(): SchoolLesson[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr
      .filter(
        (l) =>
          l &&
          typeof l.id === "string" &&
          [1, 2, 3, 4, 5, 6].includes(l.day) &&
          TIME.test(String(l.start)) &&
          TIME.test(String(l.end)) &&
          typeof l.subject === "string"
      )
      .map((l) => ({ id: l.id, day: l.day, start: l.start, end: l.end, subject: String(l.subject).slice(0, 60), room: String(l.room ?? "").slice(0, 30) }))
      .slice(0, 120);
  } catch {
    return [];
  }
}

export function saveSchoolTimetable(lessons: SchoolLesson[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(lessons.slice(0, 120)));
  } catch {
    // storage blocked: kept until the page closes
  }
  window.dispatchEvent(new Event(SCHOOL_TT_EVENT));
}

export const byStart = (a: SchoolLesson, b: SchoolLesson) => a.start.localeCompare(b.start);

export function lessonsOn(lessons: SchoolLesson[], day: number): SchoolLesson[] {
  return lessons.filter((l) => l.day === day).sort(byStart);
}

export function minutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function time12(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function newLessonId(): string {
  return `l${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
