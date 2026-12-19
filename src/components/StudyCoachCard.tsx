import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { buildWeeklyChartData } from "../data/curriculum";
import type { StudyProgress } from "../data/curriculum";

interface Plan {
  summary: string;
  focus: { topic: string; why: string }[];
  days: { day: string; task: string }[];
  encouragement: string;
}

const KEY = "kasukulu_coach_plan_v1";

function load(): { date: string; plan: Plan } | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

interface Props {
  name: string;
  grade: string;
  progress: StudyProgress;
  studyStreak: number;
}

export function StudyCoachCard({ name, grade, progress, studyStreak }: Props) {
  const saved = load();
  const [plan, setPlan] = useState<Plan | null>(saved?.plan ?? null);
  const [madeOn, setMadeOn] = useState<string | null>(saved?.date ?? null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // A new plan can be made once a day. This keeps the free AI allowance for lessons.
  const canMake = madeOn !== todayKey();

  const make = async () => {
    setBusy(true);
    setError(null);
    try {
      const last7 = buildWeeklyChartData(progress).map((p) => ({
        date: p.dateKey,
        sessions: p.sessions,
        quizAnswered: p.quizAnswered,
        quizCorrect: p.quizCorrect,
      }));
      const res = await fetch("/api/tutor/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          grade,
          sessions: progress.sessionsCompleted,
          quizAnswered: progress.quizAnswered,
          quizCorrect: progress.quizCorrect,
          streak: studyStreak,
          recentTopics: (progress.topicsStudied ?? []).slice(-12),
          weakSpots: (progress.weaknesses ?? []).map((w) => `${w.subject}: ${w.title}`).slice(0, 10),
          last7,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "busy");
      setPlan(data as Plan);
      setMadeOn(todayKey());
      try {
        localStorage.setItem(KEY, JSON.stringify({ date: todayKey(), plan: data }));
      } catch {
        // ignore
      }
    } catch {
      setError("The coach is busy right now. Please try again in a few minutes.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-label="Study coach" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" /> Your study coach
          </h2>
          <p className="text-xs text-slate-600">A weekly plan made from your own lessons and quizzes.</p>
        </div>
        <button
          type="button"
          onClick={() => void make()}
          disabled={busy || !canMake}
          className="shrink-0 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer inline-flex items-center gap-1.5"
        >
          {busy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          {plan ? (canMake ? "Update my plan" : "Updated today") : "Make my plan"}
        </button>
      </div>
      {error && <p className="text-xs text-red-700">{error}</p>}
      {plan && (
        <div className="space-y-3 text-sm text-slate-800">
          <p>{plan.summary}</p>
          {plan.focus.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1">Focus on</p>
              <ul className="space-y-1">
                {plan.focus.map((f, i) => (
                  <li key={i}>
                    <span className="font-semibold">{f.topic}</span>
                    <span className="text-slate-600"> · {f.why}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {plan.days.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1">This week</p>
              <ul className="space-y-1">
                {plan.days.map((d, i) => (
                  <li key={i}>
                    <span className="font-semibold">{d.day}:</span> {d.task}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="text-emerald-800 font-medium">{plan.encouragement}</p>
        </div>
      )}
    </section>
  );
}
