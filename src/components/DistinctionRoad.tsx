import { ArrowRight, CheckCircle2, Circle, Trophy } from "lucide-react";
import type { LearnerProfile, StudyProgress } from "../data/curriculum";
import { countDoneParts } from "../utils/lessonParts";
import type { StudyTab } from "./RightStudyPanel";

interface Props {
  profile: LearnerProfile;
  progress: StudyProgress;
  studyStreak: number;
  onGo: (dest: { tab: StudyTab }) => void;
}

interface Stop {
  id: string;
  title: string;
  detail: string;
  /** 0 to 1 */
  value: number;
  /** Short text such as "2 of 5 lessons" */
  label: string;
  cta: string;
  tab: StudyTab;
}

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** The learner's road from today to a distinction, built from what they have really done in the app. */
export function DistinctionRoad({ profile, progress, studyStreak, onGo }: Props) {
  const lessons = countDoneParts(`${profile.grade}|`);
  const topics = progress.topicsStudied?.length ?? 0;
  const answered = progress.quizAnswered ?? 0;
  const accuracy = answered > 0 ? Math.round((progress.quizCorrect / answered) * 100) : 0;
  const weak = progress.weaknesses?.length ?? 0;

  const stops: Stop[] = [
    {
      id: "start",
      title: "Learn your first lessons",
      detail: "Finish 3 lesson parts. One small idea at a time.",
      value: clamp(lessons / 3),
      label: `${Math.min(lessons, 3)} of 3 lesson parts`,
      cta: "Open a lesson",
      tab: "lesson",
    },
    {
      id: "habit",
      title: "Study 3 days in a row",
      detail: "A little every day beats a lot once a week.",
      value: clamp(studyStreak / 3),
      label: `${Math.min(studyStreak, 3)} of 3 days`,
      cta: "Study today",
      tab: "lesson",
    },
    {
      id: "syllabus",
      title: "Cover 10 topics",
      detail: "Learn across the syllabus, not only your favourite topics.",
      value: clamp(Math.max(topics, lessons / 2) / 10),
      label: `${Math.min(Math.max(topics, Math.floor(lessons / 2)), 10)} of 10 topics`,
      cta: "Pick a topic",
      tab: "topics",
    },
    {
      id: "practice",
      title: "Answer 100 practice questions",
      detail: "Quizzes and lesson exercises count.",
      value: clamp(answered / 100),
      label: `${Math.min(answered, 100)} of 100 questions`,
      cta: "Practise now",
      tab: "quiz",
    },
    {
      id: "accuracy",
      title: "Reach 75% correct",
      detail: "Distinction level is about 75% and above. Needs 50 answers or more.",
      value: answered >= 50 ? clamp(accuracy / 75) : clamp(answered / 50) * clamp(accuracy / 75),
      label: answered >= 50 ? `${accuracy}% correct` : `${accuracy}% so far, answer ${50 - answered} more`,
      cta: "Take a quiz",
      tab: "quiz",
    },
    {
      id: "weak",
      title: "Clear your weak spots",
      detail: "Practise the topics you keep missing until only 2 or fewer are left.",
      value: answered < 20 ? 0 : weak <= 2 ? 1 : clamp(2 / weak),
      label: answered < 20 ? "Starts after 20 answers" : `${weak} weak spot${weak === 1 ? "" : "s"} left`,
      cta: "Fix weak spots",
      tab: "weaknesses",
    },
  ];

  const done = stops.map((s) => s.value >= 1);
  const currentIndex = done.findIndex((d) => !d);
  const allDone = currentIndex === -1;
  const percent = Math.round((stops.reduce((sum, s) => sum + s.value, 0) / stops.length) * 100);

  return (
    <section
      aria-label="My road to a distinction"
      className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-5 sm:p-6 shadow-2xs space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
            {profile.name ? `${profile.name}'s journey` : "Your journey"}
          </div>
          <h2 className="text-lg font-bold text-slate-900 leading-snug">
            My Road to a Distinction with Kasukulu
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            {allDone
              ? "You have reached every stop. Keep practising to stay at distinction level."
              : "Follow the road one stop at a time. Each stop is built from your own study."}
          </p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-2xl font-bold text-emerald-800 tabular-nums">{percent}%</div>
          <div className="text-[11px] text-slate-500">of the road</div>
        </div>
      </div>

      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progress on the road to a distinction"
        className="h-2.5 rounded-full bg-slate-200 overflow-hidden"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-amber-500 transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ol className="space-y-0">
        {stops.map((s, i) => {
          const isDone = done[i];
          const isCurrent = i === currentIndex;
          return (
            <li key={s.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    isDone
                      ? "bg-emerald-700 text-white"
                      : isCurrent
                      ? "bg-amber-400 text-slate-900 ring-4 ring-amber-200"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-3.5 h-3.5" />}
                </div>
                <div className={`w-0.5 flex-1 min-h-[14px] ${isDone ? "bg-emerald-600" : "bg-slate-200"}`} />
              </div>
              <div className={`pb-4 min-w-0 flex-1 ${isCurrent ? "" : "opacity-90"}`}>
                <div className="flex flex-wrap items-center gap-x-2">
                  <span className={`text-sm font-semibold ${isDone ? "text-emerald-900" : "text-slate-900"}`}>
                    {s.title}
                  </span>
                  <span className="text-[11px] text-slate-500">{isDone ? "Done" : s.label}</span>
                </div>
                {!isDone && <p className="text-xs text-slate-600 mt-0.5">{s.detail}</p>}
                {isCurrent && (
                  <>
                    <div className="mt-2 h-1.5 rounded-full bg-slate-200 overflow-hidden max-w-xs">
                      <div className="h-full bg-amber-500" style={{ width: `${Math.round(s.value * 100)}%` }} />
                    </div>
                    <button
                      type="button"
                      onClick={() => onGo({ tab: s.tab })}
                      className="mt-2.5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold min-h-[40px] cursor-pointer"
                    >
                      {s.cta}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>
            </li>
          );
        })}
        <li className="flex gap-3 items-center">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
              allDone ? "bg-amber-400 text-slate-900 ring-4 ring-amber-200" : "bg-slate-200 text-slate-500"
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
          </div>
          <span className={`text-sm font-bold ${allDone ? "text-amber-800" : "text-slate-500"}`}>
            Distinction ready
          </span>
        </li>
      </ol>
      <p className="text-[11px] text-slate-500">
        A guide based on your study in this app. Your real result depends on the exam.
      </p>
    </section>
  );
}
