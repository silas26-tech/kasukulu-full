import { useEffect, useMemo, useState } from "react";
import { BookOpen, CalendarDays, Copy, Pencil, Plus, Trash2, X } from "lucide-react";
import { ZAMBIAN_SUBJECTS_BY_GRADE, type GradeLevel } from "../data/curriculum";
import type { HomeDestination } from "./HomeHub";
import {
  SCHOOL_DAYS,
  SCHOOL_TT_EVENT,
  byStart,
  lessonsOn,
  loadSchoolTimetable,
  minutes,
  newLessonId,
  saveSchoolTimetable,
  time12,
  type SchoolLesson,
} from "../utils/schoolTimetable";

interface Props {
  grade: string;
  onOpenDestination: (dest: HomeDestination) => void;
}

function todayIndex(d = new Date()): number {
  return d.getDay(); // 0 = Sunday
}

export function SchoolTimetableCard({ grade, onOpenDestination }: Props) {
  const [lessons, setLessons] = useState<SchoolLesson[]>(loadSchoolTimetable);
  const [editing, setEditing] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const sync = () => setLessons(loadSchoolTimetable());
    window.addEventListener(SCHOOL_TT_EVENT, sync);
    const t = window.setInterval(() => setNow(new Date()), 60000);
    return () => {
      window.removeEventListener(SCHOOL_TT_EVENT, sync);
      window.clearInterval(t);
    };
  }, []);

  const today = todayIndex(now);
  const todays = useMemo(() => lessonsOn(lessons, today), [lessons, today]);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const current = todays.find((l) => minutes(l.start) <= nowMin && nowMin < minutes(l.end));
  const next = todays.find((l) => minutes(l.start) > nowMin);

  // After school (or on Sunday) show the next school day instead.
  const showNextDay = todays.length === 0 || (!current && !next);
  let previewDay = today;
  if (showNextDay && lessons.length > 0) {
    for (let i = 1; i <= 7; i++) {
      const d = (today + i) % 7;
      if (d !== 0 && lessonsOn(lessons, d).length > 0) {
        previewDay = d;
        break;
      }
    }
  }
  const shown = showNextDay ? lessonsOn(lessons, previewDay) : todays;
  const shownLabel = showNextDay
    ? previewDay === (today + 1) % 7
      ? "Tomorrow"
      : SCHOOL_DAYS.find((d) => d.day === previewDay)?.full ?? ""
    : "Today";

  return (
    <section aria-label="School timetable" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 inline-flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-sky-600" /> My school timetable
          </h2>
          <p className="text-xs text-slate-600">Your real classes, so you can see them here too.</p>
        </div>
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="shrink-0 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          {lessons.length ? <Pencil className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {lessons.length ? "Edit" : "Add my timetable"}
        </button>
      </div>

      {lessons.length === 0 && (
        <p className="text-sm text-slate-700">Add your lessons for each school day. Kasukulu will show what is on now, what is next, and help you revise what you learn at school.</p>
      )}

      {current && (
        <p className="text-sm rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 p-2.5">
          <span className="font-bold">Now:</span> {current.subject} until {time12(current.end)}
          {current.room ? ` · ${current.room}` : ""}
        </p>
      )}
      {!current && next && (
        <p className="text-sm rounded-lg bg-sky-50 border border-sky-200 text-sky-900 p-2.5">
          <span className="font-bold">Next:</span> {next.subject} at {time12(next.start)}
          {next.room ? ` · ${next.room}` : ""}
        </p>
      )}

      {lessons.length > 0 && (
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1.5">{shownLabel}</p>
          {shown.length === 0 ? (
            <p className="text-sm text-slate-600">No lessons added for this day.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {shown.map((l) => {
                const active = current?.id === l.id;
                return (
                  <li key={l.id} className={`py-2 flex items-center justify-between gap-3 ${active ? "font-semibold" : ""}`}>
                    <span className="text-sm text-slate-900">
                      <span className="text-xs text-slate-500 tabular-nums mr-2">
                        {time12(l.start)} to {time12(l.end)}
                      </span>
                      {l.subject}
                      {l.room ? <span className="text-xs text-slate-500"> · {l.room}</span> : null}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenDestination({ tab: "topics" })}
                      className="shrink-0 text-xs text-emerald-700 font-semibold inline-flex items-center gap-1 cursor-pointer"
                      aria-label={`Study ${l.subject}`}
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Revise
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {editing && <TimetableEditor grade={grade} lessons={lessons} onClose={() => setEditing(false)} />}
    </section>
  );
}

function TimetableEditor({ grade, lessons, onClose }: { grade: string; lessons: SchoolLesson[]; onClose: () => void }) {
  const subjects = useMemo(() => {
    const list = ZAMBIAN_SUBJECTS_BY_GRADE[grade as GradeLevel] ?? [];
    return Array.from(new Set(list)).sort();
  }, [grade]);
  const [day, setDay] = useState<SchoolLesson["day"]>(((new Date().getDay() || 1) > 6 ? 1 : new Date().getDay() || 1) as SchoolLesson["day"]);
  const [list, setList] = useState<SchoolLesson[]>(lessons);
  const [subject, setSubject] = useState("");
  const [custom, setCustom] = useState("");
  const [start, setStart] = useState("07:30");
  const [end, setEnd] = useState("08:10");
  const [room, setRoom] = useState("");
  const [error, setError] = useState<string | null>(null);

  const commit = (next: SchoolLesson[]) => {
    setList(next);
    saveSchoolTimetable(next);
  };

  const add = () => {
    const name = (custom.trim() || subject).trim();
    if (!name) return setError("Choose a subject or type one.");
    if (minutes(end) <= minutes(start)) return setError("The end time must be after the start time.");
    setError(null);
    const lesson: SchoolLesson = { id: newLessonId(), day, start, end, subject: name.slice(0, 60), room: room.trim().slice(0, 30) };
    commit([...list, lesson].sort((a, b) => a.day - b.day || byStart(a, b)));
    // Next period usually starts when this one ends.
    setStart(end);
    const [h, m] = end.split(":").map(Number);
    const t = Math.min(23 * 60 + 59, h * 60 + m + 40);
    setEnd(`${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`);
    setCustom("");
    setSubject("");
  };

  const copyTo = (target: SchoolLesson["day"]) => {
    const source = lessonsOn(list, day);
    if (source.length === 0 || target === day) return;
    const kept = list.filter((l) => l.day !== target);
    const copies = source.map((l) => ({ ...l, id: newLessonId(), day: target }));
    commit([...kept, ...copies].sort((a, b) => a.day - b.day || byStart(a, b)));
  };

  const dayLessons = lessonsOn(list, day);

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center" role="dialog" aria-label="Edit school timetable">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-slate-900/50" />
      <div className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] overflow-y-auto p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">My school timetable</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-6 gap-1" role="tablist">
          {SCHOOL_DAYS.map((d) => (
            <button
              key={d.day}
              type="button"
              role="tab"
              aria-selected={day === d.day}
              onClick={() => setDay(d.day)}
              className={`py-2 rounded-lg text-xs font-semibold cursor-pointer ${day === d.day ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700"}`}
            >
              {d.short}
              <span className="block text-[10px] font-normal opacity-70">{lessonsOn(list, d.day).length || ""}</span>
            </button>
          ))}
        </div>

        <ul className="space-y-1.5">
          {dayLessons.length === 0 && <li className="text-sm text-slate-600">No lessons on {SCHOOL_DAYS.find((d) => d.day === day)?.full} yet.</li>}
          {dayLessons.map((l) => (
            <li key={l.id} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm">
              <span className="text-slate-900">
                <span className="text-xs text-slate-500 tabular-nums mr-2">
                  {time12(l.start)} to {time12(l.end)}
                </span>
                {l.subject}
                {l.room ? <span className="text-xs text-slate-500"> · {l.room}</span> : null}
              </span>
              <button type="button" onClick={() => commit(list.filter((x) => x.id !== l.id))} aria-label={`Delete ${l.subject}`} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer">
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2.5">
          <p className="text-xs font-bold text-slate-700">Add a lesson</p>
          <select value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900">
            <option value="">Choose a subject</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            maxLength={60}
            placeholder="Or type your own (for example Library, Sports, Assembly)"
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
          />
          <div className="grid grid-cols-3 gap-2">
            <label className="text-xs text-slate-700">
              Starts
              <input type="time" value={start} onChange={(e) => setStart(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900" />
            </label>
            <label className="text-xs text-slate-700">
              Ends
              <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900" />
            </label>
            <label className="text-xs text-slate-700">
              Room
              <input value={room} onChange={(e) => setRoom(e.target.value)} maxLength={30} placeholder="Optional" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900" />
            </label>
          </div>
          {error && <p className="text-xs text-red-700">{error}</p>}
          <button type="button" onClick={add} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer">
            <Plus className="w-4 h-4" /> Add lesson
          </button>
        </div>

        {dayLessons.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-slate-700 inline-flex items-center gap-1">
              <Copy className="w-3.5 h-3.5" /> Same lessons on another day? Copy {SCHOOL_DAYS.find((d) => d.day === day)?.short} to:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SCHOOL_DAYS.filter((d) => d.day !== day).map((d) => (
                <button key={d.day} type="button" onClick={() => copyTo(d.day)} className="px-2.5 py-1 rounded-full border border-slate-300 text-xs text-slate-700 hover:bg-slate-50 cursor-pointer">
                  {d.short}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500">Copying replaces that day's lessons.</p>
          </div>
        )}

        <button type="button" onClick={onClose} className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">
          Done
        </button>
      </div>
    </div>
  );
}
