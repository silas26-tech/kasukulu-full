import { ArrowRight, ListChecks } from "lucide-react";
import type { WeaknessItem } from "../data/curriculum";
import type { HomeDestination } from "./HomeHub";

interface ExamPlanCardProps {
  daysLeft: number;
  examTitle: string;
  weaknesses: WeaknessItem[];
  onOpenDestination: (dest: HomeDestination) => void;
}

interface Step {
  text: string;
  button: string;
  dest: HomeDestination;
}

function buildPlan(daysLeft: number, weakTopic: string | null): { stage: string; steps: Step[] } {
  const fix: Step = {
    text: weakTopic ? `Fix a weak spot: ${weakTopic}` : "Review the questions you got wrong",
    button: "My Weaknesses",
    dest: { tab: "weaknesses" },
  };
  if (daysLeft <= 1) {
    return {
      stage: "Rest and be ready",
      steps: [
        { text: "Read through your notes lightly, then stop. Sleep early.", button: "Open Progress", dest: { tab: "progress" } },
        fix,
      ],
    };
  }
  if (daysLeft <= 7) {
    return {
      stage: "Final week: practise like it is the real exam",
      steps: [
        { text: "Sit one timed mock exam", button: "Start a mock", dest: { tab: "exams" } },
        fix,
        { text: "Quick 5-question quiz to finish", button: "Quiz", dest: { tab: "quiz" } },
      ],
    };
  }
  if (daysLeft <= 21) {
    return {
      stage: "Exam practice time",
      steps: [
        { text: "Do a timed mock exam or a topic drill", button: "Exams", dest: { tab: "exams" } },
        fix,
        { text: "Revise one lesson part", button: "Lessons", dest: { tab: "lesson" } },
      ],
    };
  }
  if (daysLeft <= 60) {
    return {
      stage: "Practise and close the gaps",
      steps: [
        { text: "Learn one lesson part", button: "Lessons", dest: { tab: "lesson" } },
        { text: "Answer 5 quiz questions on it", button: "Quiz", dest: { tab: "quiz" } },
        fix,
      ],
    };
  }
  return {
    stage: "Build your base",
    steps: [
      { text: "Learn one new lesson part", button: "Lessons", dest: { tab: "lesson" } },
      { text: "Answer 5 quiz questions", button: "Quiz", dest: { tab: "quiz" } },
    ],
  };
}

/** Today's study plan, based on how many days are left before the exam. */
export function ExamPlanCard({ daysLeft, examTitle, weaknesses, onOpenDestination }: ExamPlanCardProps) {
  const weakTopic = weaknesses.length ? weaknesses[weaknesses.length - 1].title : null;
  const plan = buildPlan(daysLeft, weakTopic);

  return (
    <section
      aria-label="Today's plan for your exam"
      className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-2xs space-y-3"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
          <ListChecks className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-900">Today's plan for {examTitle}</p>
          <p className="text-xs text-slate-600">
            {daysLeft === 0 ? "Exam today" : `${daysLeft} day${daysLeft === 1 ? "" : "s"} to go`} · {plan.stage}
          </p>
        </div>
      </div>
      <ol className="space-y-2">
        {plan.steps.map((s, i) => (
          <li
            key={i}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5"
          >
            <span className="text-xs sm:text-sm text-slate-800">
              <span className="font-bold text-emerald-700 mr-1.5">{i + 1}.</span>
              {s.text}
            </span>
            <button
              type="button"
              onClick={() => onOpenDestination(s.dest)}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
            >
              {s.button}
              <ArrowRight className="w-3 h-3" />
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
