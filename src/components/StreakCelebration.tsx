import { useEffect, useState } from "react";
import { Flame, Share2, X } from "lucide-react";
import { getStreakMilestones } from "../data/curriculum";
import { whatsappShareUrl } from "../utils/challenge";

const CELEBRATED_KEY = "kasukulu_streak_celebrated_v1";

function loadCelebrated(): number {
  try {
    const n = Number(localStorage.getItem(CELEBRATED_KEY) ?? "0");
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

function saveCelebrated(days: number): void {
  try {
    localStorage.setItem(CELEBRATED_KEY, String(days));
  } catch {
    // ignore: it may celebrate again next visit
  }
}

/** A short congratulation the first time a learner reaches a new streak milestone. */
export function StreakCelebration({ studyStreak }: { studyStreak: number }) {
  const [show, setShow] = useState<{ days: number; label: string } | null>(null);

  useEffect(() => {
    const reached = getStreakMilestones(studyStreak).filter((m) => m.unlocked);
    const top = reached[reached.length - 1];
    if (!top) return;
    if (top.days > loadCelebrated()) {
      setShow({ days: top.days, label: top.label });
      saveCelebrated(top.days);
    }
  }, [studyStreak]);

  if (!show) return null;

  const text = `🔥 I'm on a ${show.days}-day study streak on Kasukulu! ${show.label} unlocked. Join me and prepare for your ECZ exams: ${window.location.origin}`;

  return (
    <div
      role="status"
      className="rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-100 via-amber-50 to-white p-4 flex items-start justify-between gap-3 shadow-2xs"
    >
      <div className="flex items-start gap-3 min-w-0">
        <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0">
          <Flame className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-extrabold text-slate-900">
            🎉 {show.days}-day streak! You unlocked “{show.label}”.
          </p>
          <p className="text-xs text-slate-700 mt-0.5">
            You studied {show.days} days in a row. Come back tomorrow to keep it going.
          </p>
          <a
            href={whatsappShareUrl(text)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share on WhatsApp
          </a>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setShow(null)}
        aria-label="Close"
        className="p-1.5 rounded-lg text-slate-500 hover:bg-amber-100 cursor-pointer shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
