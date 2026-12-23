import {
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";

export const TOUR_DONE_KEY = "kasukulu_tour_done_v1";

interface WelcomeTourProps {
  name?: string;
  grade?: string;
  onClose: () => void;
  onStart: () => void;
}

/** A short, one-screen introduction shown once to a brand-new learner. */
export function WelcomeTour({ name, grade, onClose, onStart }: WelcomeTourProps) {
  const features = [
    {
      icon: BookOpen,
      title: "Learn with guided lessons",
      text: "Explore topics made for your grade and subjects.",
      tone: "bg-emerald-100 text-emerald-800",
    },
    {
      icon: GraduationCap,
      title: "Meet your AI tutors",
      text: "Ask questions and get clear, step-by-step explanations.",
      tone: "bg-sky-100 text-sky-800",
    },
    {
      icon: Camera,
      title: "Snap a question",
      text: "Capture a question and work through the solution.",
      tone: "bg-violet-100 text-violet-800",
    },
    {
      icon: ClipboardList,
      title: "Practise for exams",
      text: "Build confidence with quizzes, revision and past-paper practice.",
      tone: "bg-amber-100 text-amber-800",
    },
    {
      icon: CheckCircle2,
      title: "Track your progress",
      text: "Keep an eye on your study activity and improvement.",
      tone: "bg-teal-100 text-teal-800",
    },
    {
      icon: Trophy,
      title: "Take on challenges",
      text: "Discover competitions and practical learning activities.",
      tone: "bg-rose-100 text-rose-800",
    },
  ];

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto p-3 sm:p-6" role="dialog" aria-modal="true" aria-label="Welcome to Kasukulu">
      <button type="button" aria-label="Close welcome screen" onClick={onClose} className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" />
      <section className="relative my-auto w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_30px_100px_-25px_rgba(2,44,34,0.65)]">
        <div className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-700 px-6 pb-7 pt-7 text-white sm:px-9 sm:pt-9">
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-lime-300/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-44 w-44 rounded-full bg-teal-300/20 blur-2xl" />
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-2 text-white/80 transition hover:bg-white/20 hover:text-white">
            <X className="h-4 w-4" />
          </button>
          <div className="relative flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-lime-200">
            <Sparkles className="h-4 w-4" /> Your learning journey starts here
          </div>
          <h2 className="relative mt-4 max-w-xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            Welcome{name ? `, ${name}` : ""} to <span className="text-lime-200">Kasukulu!</span>
          </h2>
          <p className="relative mt-3 max-w-xl text-sm font-medium leading-relaxed text-emerald-50 sm:text-base">
            Big goals begin with one lesson. Learn at your pace, ask questions without fear, and keep building the confidence to shine in your exams.
          </p>
          <div className="relative mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white">Learn it. Practise it. Own it.</span>
            {grade && <span className="rounded-full bg-lime-300 px-3 py-1.5 text-xs font-extrabold text-emerald-950">{grade}</span>}
          </div>
        </div>

        <div className="px-5 py-6 sm:px-9 sm:py-7">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-700">Inside Kasukulu</p>
              <h3 className="mt-1 text-lg font-black text-slate-900 sm:text-xl">Everything you need to keep moving forward.</h3>
            </div>
            <span className="hidden rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800 sm:inline-flex">Made for learners</span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 transition hover:border-emerald-200 hover:bg-emerald-50/60">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${feature.tone}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-extrabold text-slate-900">{feature.title}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">{feature.text}</span>
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-5 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" onClick={onClose} className="rounded-xl px-4 py-3 text-sm font-bold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800">
              I’ll explore later
            </button>
            <button type="button" onClick={onStart} className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-700 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-900/20 transition hover:-translate-y-0.5 hover:from-emerald-800 hover:to-teal-800 focus:outline-none focus:ring-4 focus:ring-emerald-200">
              Let’s start learning <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-3 text-center text-[11px] font-medium text-slate-400">You can explore these learning tools anytime from your Kasukulu home.</p>
        </div>
      </section>
    </div>
  );
}
