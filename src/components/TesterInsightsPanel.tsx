import { useCallback, useEffect, useMemo, useState } from "react";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { RefreshCw, Trash2 } from "lucide-react";
import { db } from "../firebase";
import { getLocalDateKey } from "../data/curriculum";

interface ActivityDoc {
  date: string;
  learner: string;
  grade: string;
  signedIn: boolean;
  firstDate: string;
  opens: number;
  sessions: number;
  quizAnswered: number;
}

interface FeedbackDoc {
  id: string;
  type: string;
  message: string;
  contact: string;
  grade: string;
  screen: string;
  device: string;
  signedIn: boolean;
  at: Date | null;
}

const DAYS = 14;

function addDays(key: string, n: number): string {
  const [y, m, d] = key.split("-").map(Number);
  return getLocalDateKey(new Date(y, m - 1, d + n));
}

const TYPE_STYLE: Record<string, string> = {
  problem: "bg-red-100 text-red-800",
  idea: "bg-amber-100 text-amber-900",
  praise: "bg-emerald-100 text-emerald-900",
};

export function TesterInsightsPanel() {
  const [activity, setActivity] = useState<ActivityDoc[]>([]);
  const [feedback, setFeedback] = useState<FeedbackDoc[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "problem" | "idea" | "praise">("all");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const from = addDays(getLocalDateKey(), -(DAYS - 1));
      const [actSnap, fbSnap] = await Promise.all([
        getDocs(query(collection(db, "activity"), where("date", ">=", from))),
        getDocs(query(collection(db, "feedback"), orderBy("createdAt", "desc"), limit(100))),
      ]);
      setActivity(actSnap.docs.map((d) => d.data() as ActivityDoc));
      setFeedback(
        fbSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            type: String(x.type ?? ""),
            message: String(x.message ?? ""),
            contact: String(x.contact ?? ""),
            grade: String(x.grade ?? ""),
            screen: String(x.screen ?? ""),
            device: String(x.device ?? ""),
            signedIn: Boolean(x.signedIn),
            at: x.createdAt?.toDate ? x.createdAt.toDate() : null,
          };
        })
      );
    } catch {
      setError("Could not load. Make sure the latest Firestore rules are published and you are signed in as the admin.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const stats = useMemo(() => {
    const today = getLocalDateKey();
    const days: string[] = [];
    for (let i = 0; i < DAYS; i++) days.push(addDays(today, -i));
    const byDate = new Map<string, ActivityDoc[]>();
    for (const a of activity) {
      const list = byDate.get(a.date) ?? [];
      list.push(a);
      byDate.set(a.date, list);
    }
    const rows = days.map((date) => {
      const list = byDate.get(date) ?? [];
      return {
        date,
        active: list.length,
        fresh: list.filter((a) => a.firstDate === date).length,
        quiz: list.reduce((n, a) => n + a.quizAnswered, 0),
        sessions: list.reduce((n, a) => n + a.sessions, 0),
        opens: list.reduce((n, a) => n + a.opens, 0),
      };
    });
    const learnerDates = new Map<string, Set<string>>();
    const learnerFirst = new Map<string, string>();
    const learnerGrade = new Map<string, string>();
    for (const a of activity) {
      if (!learnerDates.has(a.learner)) learnerDates.set(a.learner, new Set());
      learnerDates.get(a.learner)!.add(a.date);
      learnerFirst.set(a.learner, a.firstDate);
      learnerGrade.set(a.learner, a.grade);
    }
    const total = learnerDates.size;
    const returning = Array.from(learnerDates.values()).filter((s) => s.size >= 2).length;
    // Next-day return: learners first seen at least 1 day ago who were active the day after.
    let eligible = 0;
    let came = 0;
    learnerFirst.forEach((first, learner) => {
      if (first >= today || first < days[days.length - 1]) return;
      eligible += 1;
      if (learnerDates.get(learner)?.has(addDays(first, 1))) came += 1;
    });
    const grades: Record<string, number> = {};
    learnerGrade.forEach((g) => {
      grades[g] = (grades[g] ?? 0) + 1;
    });
    return { rows, total, returning, eligible, came, grades };
  }, [activity]);

  const removeFeedback = async (id: string) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await deleteDoc(doc(db, "feedback", id));
      setFeedback((list) => list.filter((f) => f.id !== id));
    } catch {
      setError("Could not delete that message.");
    }
  };

  const shown = feedback.filter((f) => filter === "all" || f.type === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Testers: usage and feedback</h2>
          <p className="text-xs text-slate-600">Anonymous counts for the last {DAYS} days, and what testers wrote.</p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800 disabled:opacity-60 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {error && <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-800">{error}</p>}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Learners (14 days)", value: stats.total },
          { label: "Came back on another day", value: stats.returning },
          {
            label: "Returned next day",
            value: stats.eligible ? `${Math.round((stats.came / stats.eligible) * 100)}%` : "–",
          },
          { label: "Active today", value: stats.rows[0]?.active ?? 0 },
        ].map((c) => (
          <div key={c.label} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums">{c.value}</div>
            <div className="text-[11px] text-slate-600 mt-0.5">{c.label}</div>
          </div>
        ))}
      </div>

      {Object.keys(stats.grades).length > 0 && (
        <p className="text-xs text-slate-700">
          By level:{" "}
          {Object.entries(stats.grades)
            .map(([g, n]) => `${g}: ${n}`)
            .join(" · ")}
        </p>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left p-3">Date</th>
              <th className="p-3">Active learners</th>
              <th className="p-3">New</th>
              <th className="p-3">App opens</th>
              <th className="p-3">Tutor sessions</th>
              <th className="p-3">Quiz answers</th>
            </tr>
          </thead>
          <tbody>
            {stats.rows.map((r) => (
              <tr key={r.date} className="border-t border-slate-100 text-center tabular-nums">
                <td className="p-3 text-left font-semibold">{r.date}</td>
                <td className="p-3">{r.active}</td>
                <td className="p-3">{r.fresh}</td>
                <td className="p-3">{r.opens}</td>
                <td className="p-3">{r.sessions}</td>
                <td className="p-3">{r.quiz}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-bold text-slate-900">Messages ({feedback.length})</h3>
          {(["all", "problem", "idea", "praise"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${
                filter === f ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-700 border-slate-300"
              }`}
            >
              {f === "all" ? "All" : f === "problem" ? "Problems" : f === "idea" ? "Ideas" : "Praise"}
            </button>
          ))}
        </div>
        {shown.length === 0 && <p className="text-xs text-slate-500">No messages yet.</p>}
        {shown.map((f) => (
          <article key={f.id} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${TYPE_STYLE[f.type] ?? "bg-slate-100 text-slate-800"}`}>
                  {f.type}
                </span>
                <span className="text-[11px] text-slate-500">
                  {f.at ? f.at.toLocaleString() : ""} · {f.grade} · {f.screen}
                  {f.signedIn ? " · signed in" : ""}
                </span>
              </div>
              <button
                type="button"
                onClick={() => void removeFeedback(f.id)}
                aria-label="Delete message"
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-700 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-900 whitespace-pre-wrap">{f.message}</p>
            {f.contact && <p className="text-xs text-slate-700">Contact: <span className="font-semibold">{f.contact}</span></p>}
            <p className="text-[10px] text-slate-400 break-all">{f.device}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
