import { useState } from "react";
import { BookOpen, FileText, Mic } from "lucide-react";

export const TOUR_DONE_KEY = "kasukulu_tour_done_v1";

const SLIDES = [
  {
    icon: BookOpen,
    title: "Learn one small lesson at a time",
    text: "Each topic is split into short parts with simple words and examples like the ones ECZ asks. Finish a part, then move to the next.",
  },
  {
    icon: Mic,
    title: "Ask a tutor with your voice",
    text: "Stuck? Pick a tutor and talk to them like in class. They explain slowly and in simple English.",
  },
  {
    icon: FileText,
    title: "Practise and see your progress",
    text: "Try quizzes, past papers and timed mock exams. Your streak and scores are saved when you sign in.",
  },
] as const;

interface WelcomeTourProps {
  onClose: () => void;
  onStart: () => void;
}

/** A three-step welcome shown once to a brand-new learner. */
export function WelcomeTour({ onClose, onStart }: WelcomeTourProps) {
  const [step, setStep] = useState(0);
  const slide = SLIDES[step];
  const Icon = slide.icon;
  const last = step === SLIDES.length - 1;

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center" role="dialog" aria-label="Welcome to Kasukulu">
      <div className="absolute inset-0 bg-slate-900/60" />
      <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl space-y-5 text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
          <Icon className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-900">{slide.title}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{slide.text}</p>
        </div>
        <div className="flex justify-center gap-1.5" aria-hidden="true">
          {SLIDES.map((_, i) => (
            <span key={i} className={`h-2 rounded-full transition-all ${i === step ? "w-6 bg-emerald-700" : "w-2 bg-slate-300"}`} />
          ))}
        </div>
        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={onClose} className="text-xs font-semibold text-slate-500 hover:text-slate-800 px-2 py-2 cursor-pointer">
            Skip
          </button>
          {last ? (
            <button type="button" onClick={onStart} className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold cursor-pointer">
              Let's start
            </button>
          ) : (
            <button type="button" onClick={() => setStep(step + 1)} className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold cursor-pointer">
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
