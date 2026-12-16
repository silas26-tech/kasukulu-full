import { useEffect, useState } from "react";
import { CalendarClock, CheckSquare, ChevronDown, ClipboardList, FileText, GraduationCap, Square } from "lucide-react";
import { ECZ_TOPICS, type StudyProgress } from "../data/curriculum";
import { GCE_EVENT, loadGce, saveGce, type GceDetails } from "../utils/gce";
import type { HomeDestination } from "./HomeHub";

const CHECKLIST: { id: string; text: string }[] = [
  { id: "subjects", text: "Choose the subjects you will write" },
  { id: "centre", text: "Find an examination centre near you" },
  { id: "id", text: "Get your identity document ready (ask ECZ which ones they accept)" },
  { id: "fee", text: "Find out this year's entry fee and how to pay it" },
  { id: "register", text: "Register with ECZ before the deadline" },
  { id: "slip", text: "Collect your examination slip" },
  { id: "papers", text: "Finish at least 3 past papers for each subject" },
  { id: "mock", text: "Sit a timed mock exam" },
];

const WHAT_GCE_ASKS: string[] = [
  "GCE is the ECZ examination for private candidates. It follows the Grade 12 syllabus, so you study the same topics as school learners.",
  "Most subjects have more than one paper, for example Paper 1 and Paper 2. Papers mix short questions with longer structured questions. Some Paper 2 questions let you choose which ones to answer, so read the instructions first.",
  "Read the command word: state, define, name, explain, describe, calculate, show that, discuss. Each one asks for a different kind of answer.",
  "In Maths and Sciences, show all your working. Marks are given for the method as well as the final answer.",
  "Manage your time: look at the marks for each question and spend your time in line with them.",
  "Rules for registering, fees, dates and what to bring change from year to year. Always confirm with ECZ or your nearest examination centre.",
];

function daysUntil(date: string): number | null {
  if (!date) return null;
  const t = new Date(`${date}T00:00:00`).getTime();
  if (Number.isNaN(t)) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((t - today.getTime()) / 86400000);
}

interface Props {
  grade: string;
  progress: StudyProgress;
  onOpenDestination: (dest: HomeDestination) => void;
}

export function GceHub({ grade, progress, onOpenDestination }: Props) {
  const [gce, setGce] = useState<GceDetails>(loadGce);
  const [showAsks, setShowAsks] = useState(false);

  useEffect(() => {
    const sync = () => setGce(loadGce());
    window.addEventListener(GCE_EVENT, sync);
    return () => window.removeEventListener(GCE_EVENT, sync);
  }, []);

  if (!gce.enabled || grade !== "Grade 12") return null;

  const update = (patch: Partial<GceDetails>) => {
    const next = { ...gce, ...patch };
    setGce(next);
    saveGce(next);
  };

  const studied = new Set(progress.topicsStudied ?? []);
  const rows = gce.subjects.map((sub) => {
    const topics = ECZ_TOPICS.filter((t) => t.grade === "Grade 12" && t.subject === sub);
    const done = topics.filter((t) => studied.has(t.title) || studied.has(t.id)).length;
    return { sub, total: topics.length, done };
  });
  const left = rows.reduce((n, r) => n + Math.max(0, r.total - r.done), 0);
  const days = daysUntil(gce.examDate);
  const weeks = days !== null && days > 0 ? Math.max(1, Math.ceil(days / 7)) : null;
  const perWeek = weeks ? Math.ceil(left / weeks) : null;

  return (
    <section aria-label="GCE corner" className="rounded-2xl border border-amber-300 bg-white p-5 shadow-2xs space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 inline-flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-amber-600" /> GCE corner
          </h2>
          <p className="text-xs text-slate-600">
            For private candidates writing the ECZ GCE ({gce.attempt === "resit" ? "rewriting" : "first time"}).
          </p>
        </div>
      </div>

      {gce.registered === "not-yet" && (
        <p className="text-xs rounded-lg bg-amber-50 border border-amber-200 text-amber-900 p-2.5">
          You said you have not registered yet. Ask ECZ or your nearest examination centre for this year's dates, fees and deadline (ecz.gov.zm). Do this early so you do not miss the deadline.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <CalendarClock className="w-4 h-4 text-slate-600" />
        <label className="text-xs text-slate-700 inline-flex items-center gap-2">
          Exam date
          <input
            type="date"
            value={gce.examDate}
            onChange={(e) => update({ examDate: e.target.value })}
            className="rounded-lg border border-slate-300 px-2 py-1 text-xs text-slate-900"
          />
        </label>
        {days !== null && days > 0 && (
          <span className="text-sm font-bold text-slate-900">
            {days} days left ({weeks} weeks)
          </span>
        )}
        {days !== null && days <= 0 && <span className="text-xs text-slate-600">That date has passed. Pick your new date.</span>}
      </div>
      {perWeek !== null && left > 0 && (
        <p className="text-sm text-slate-800">
          You have <span className="font-bold">{left}</span> topics left in your subjects. To finish in time, aim for about{" "}
          <span className="font-bold">{perWeek}</span> topics a week, then use the last weeks for past papers.
        </p>
      )}

      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1.5">Your subjects</p>
        {rows.length === 0 ? (
          <p className="text-xs text-slate-600">
            You have not chosen subjects yet. Open Profile to add them, or tap Browse topics and start with the subjects you will write.
          </p>
        ) : (
          <ul className="space-y-2">
            {rows.map((r) => (
              <li key={r.sub}>
                <div className="flex justify-between text-xs text-slate-800">
                  <span className="font-semibold">{r.sub}</span>
                  <span>
                    {r.done}/{r.total} topics
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-emerald-600" style={{ width: `${r.total ? Math.round((r.done / r.total) * 100) : 0}%` }} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => onOpenDestination({ tab: "papers" })} className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
          <FileText className="w-3.5 h-3.5" /> GCE past papers
        </button>
        <button type="button" onClick={() => onOpenDestination({ tab: "exams" })} className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
          <ClipboardList className="w-3.5 h-3.5" /> Mock exam
        </button>
        <button type="button" onClick={() => onOpenDestination({ tab: "topics" })} className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-semibold cursor-pointer">
          Browse topics
        </button>
      </div>

      <div>
        <button
          type="button"
          onClick={() => setShowAsks((v) => !v)}
          aria-expanded={showAsks}
          className="w-full flex items-center justify-between text-sm font-bold text-slate-900 cursor-pointer"
        >
          What the GCE asks
          <ChevronDown className={`w-4 h-4 transition-transform ${showAsks ? "rotate-180" : ""}`} />
        </button>
        {showAsks && (
          <ul className="mt-2 space-y-2 text-sm text-slate-700 list-disc pl-5">
            {WHAT_GCE_ASKS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1.5">Your GCE checklist</p>
        <ul className="space-y-1.5">
          {CHECKLIST.map((c) => {
            const on = gce.done.includes(c.id);
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => update({ done: on ? gce.done.filter((x) => x !== c.id) : [...gce.done, c.id] })}
                  className="flex items-start gap-2 text-left text-sm text-slate-800 cursor-pointer"
                >
                  {on ? <CheckSquare className="w-4 h-4 mt-0.5 text-emerald-700 shrink-0" /> : <Square className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />}
                  <span className={on ? "line-through text-slate-500" : ""}>{c.text}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <button type="button" onClick={() => update({ enabled: false })} className="text-xs text-slate-500 underline cursor-pointer">
        I am not writing GCE (hide this)
      </button>
    </section>
  );
}
