import { useState } from "react";
import { ArrowLeft, BookOpenCheck, ChevronDown, ChevronUp, Loader2, RotateCcw } from "lucide-react";
import { ZAMBIAN_SUBJECTS_BY_GRADE, type LearnerProfile } from "../data/curriculum";
import { readJson } from "../utils/readJson";

interface WrittenQuestion {
  question: string;
  commandWord: string;
  marks: number;
  markingPoints: { criterion: string; marks: number }[];
  modelAnswer: string;
  topic: string;
}

interface WrittenPracticePanelProps {
  profile: LearnerProfile;
  onBack: () => void;
}

export function WrittenPracticePanel({ profile, onBack }: WrittenPracticePanelProps) {
  const subjects = ZAMBIAN_SUBJECTS_BY_GRADE[profile.grade] ?? [];
  const [subject, setSubject] = useState(subjects[0] ?? "");
  const [questions, setQuestions] = useState<WrittenQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!subject || loading) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/tutor/written-practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, subject, variant: Math.floor(Math.random() * 3) }),
      });
      const data = await readJson(res);
      if (!res.ok || data?.error || !Array.isArray(data?.questions)) {
        throw new Error(data?.error || "The written practice paper could not be prepared.");
      }
      setQuestions(data.questions as WrittenQuestion[]);
      setAnswers({});
      setChecked({});
      setRevealed({});
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reach Kasukulu. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const selfAwarded = questions.reduce((sum, q, i) => {
    const awarded = q.markingPoints.reduce((sum, point, p) => sum + (checked[`${i}-${p}`] ? point.marks : 0), 0);
    return sum + Math.min(q.marks, awarded);
  }, 0);
  const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <button type="button" onClick={onBack} aria-label="Back to exams" className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-700">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Written-answer practice</h2>
          <p className="text-xs text-slate-600">Practise structured ECZ-style answers and use the marking guide to review your work.</p>
        </div>
      </div>

      {questions.length === 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <BookOpenCheck className="w-5 h-5" />
          </div>
          <p className="text-sm text-slate-700">Get five original written questions with marks, marking points and model answers. Write your response first, then open the guide to check your work.</p>
          <label htmlFor="written-practice-subject" className="block text-xs font-semibold text-slate-700">Subject</label>
          <select id="written-practice-subject" value={subject} onChange={e => setSubject(e.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900">
            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-800">{error}</p>}
          <button type="button" onClick={() => void generate()} disabled={!subject || loading} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50 min-h-[48px]">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <BookOpenCheck className="h-4 w-4" />}
            {loading ? "Preparing questions…" : "Prepare written questions"}
          </button>
        </section>
      )}

      {questions.length > 0 && (
        <>
          <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="text-xs font-semibold text-emerald-950">{subject} · {questions.length} questions · {totalMarks} marks</div>
            <p className="mt-1 text-xs text-emerald-900">Write your answers before opening each marking guide. Your self-check score is a learning aid, not an official ECZ mark.</p>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-emerald-900">Self-check total</span>
              <strong className="tabular-nums text-emerald-950">{selfAwarded}/{totalMarks}</strong>
            </div>
          </section>

          {questions.map((q, i) => (
            <article key={i} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-500">QUESTION {i + 1} · {q.topic}</span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-800">{q.marks} marks</span>
              </div>
              <p className="text-sm font-semibold text-slate-900">{q.question}</p>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">Command word: {q.commandWord}</p>
              <label htmlFor={`written-answer-${i}`} className="block text-xs font-semibold text-slate-700">Your answer</label>
              <textarea id={`written-answer-${i}`} value={answers[i] ?? ""} onChange={e => setAnswers(prev => ({...prev, [i]: e.target.value}))} rows={5} placeholder="Write your answer here. Show all working where necessary…" className="w-full resize-y rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600" />
              <button type="button" onClick={() => setRevealed(prev => ({...prev, [i]: !prev[i]}))} className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900">
                {revealed[i] ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                {revealed[i] ? "Hide marking guide" : "Show marking guide"}
              </button>
              {revealed[i] && (
                <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Marking points</h4>
                    <p className="mt-1 text-[11px] text-slate-600">Tick a point only when your answer includes it. The marks shown beside each point add up to the question total. This is a self-check, not an official ECZ mark.</p>
                    <ul className="mt-2 space-y-2">
                      {q.markingPoints.map((point, p) => (
                        <li key={p}>
                          <label className="flex items-start gap-2 text-xs text-slate-800">
                            <input type="checkbox" checked={Boolean(checked[`${i}-${p}`])} onChange={e => setChecked(prev => ({...prev, [`${i}-${p}`]: e.target.checked}))} className="mt-0.5 h-4 w-4 accent-emerald-700" />
                            <span>{point.criterion} <strong className="text-slate-500">({point.marks} {point.marks === 1 ? "mark" : "marks"})</strong></span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-slate-200 pt-3">
                    <h4 className="text-xs font-bold text-slate-900">Model answer</h4>
                    <p className="mt-1 whitespace-pre-wrap text-xs leading-6 text-slate-700">{q.modelAnswer}</p>
                  </div>
                </div>
              )}
            </article>
          ))}
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => {setQuestions([]); setAnswers({}); setChecked({}); setRevealed({});}} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-semibold text-slate-700">
              <RotateCcw className="h-4 w-4" /> Choose another subject
            </button>
            <button type="button" onClick={() => void generate()} disabled={loading} className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-xs font-semibold text-white disabled:opacity-50">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RotateCcw className="h-4 w-4" />} New question set
            </button>
          </div>
        </>
      )}
    </div>
  );
}
