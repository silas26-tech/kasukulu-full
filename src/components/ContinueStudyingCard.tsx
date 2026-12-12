import { useEffect, useState } from "react";
import { ArrowRight, BookOpenCheck } from "lucide-react";
import type { SyllabusTopic } from "../data/curriculum";
import { describeResume, recentResumes, type ResumeItem } from "../utils/resume";

/** "Continue where you stopped": the learner's latest topics, one tap to carry on. */
export function ContinueStudyingCard({
  grade,
  onContinue,
}: {
  grade: string;
  onContinue: (topic: SyllabusTopic) => void;
}) {
  const [items, setItems] = useState<ResumeItem[]>(() => recentResumes(grade));

  useEffect(() => {
    const refresh = () => setItems(recentResumes(grade));
    refresh();
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [grade]);

  if (items.length === 0) return null;

  return (
    <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5 space-y-3" aria-label="Continue where you stopped">
      <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
        <BookOpenCheck className="w-4 h-4" />
        Continue where you stopped
      </div>
      <ul className="space-y-2">
        {items.map(({ topic, entry }) => (
          <li key={topic.id}>
            <button
              type="button"
              onClick={() => onContinue(topic)}
              className="w-full text-left rounded-xl bg-white border border-emerald-200 hover:border-emerald-500 px-3.5 py-3 flex items-center gap-3 cursor-pointer min-h-[56px]"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold text-emerald-700 truncate">{topic.subject}</span>
                <span className="block text-sm font-semibold text-slate-900 truncate">{topic.title}</span>
                <span className="block text-xs text-slate-600 truncate">{describeResume(entry)}</span>
              </span>
              <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                Continue <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
