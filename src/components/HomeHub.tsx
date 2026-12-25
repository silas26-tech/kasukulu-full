import { useEffect, useState } from "react";
import { gradeLabel } from "../data/curriculum";
import { ParentReportCard } from "./ParentReportCard";
import { ReminderCard } from "./ReminderCard";
import { SchoolTimetableCard } from "./SchoolTimetableCard";
import { PackagesCard } from "./PackagesCard";
import { WhatsAppShareCard } from "./WhatsAppShareCard";
import { StudyCoachCard } from "./StudyCoachCard";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckSquare,
  ClipboardCheck,
  Clock,
  FileText,
  Flame,
  Flag,
  GraduationCap,
  LifeBuoy,
  PenTool,
  PhoneCall,
  ShoppingBag,
  Trophy,
} from "lucide-react";
import { OPEN_STORE_EVENT } from "./PaywallGate";
import {
  calculateStudyStreak,
  getDailyStudyQuote,
  getStreakMilestones,
  type LearnerProfile,
  type StudyProgress,
  type SyllabusTopic,
} from "../data/curriculum";
import {
  getGreetingForLanguageAndTime,
  getLanguageByLanguageAid,
} from "../data/greetings";
import {
  findNextStudySession,
  formatTime12h,
  getNextUpcomingExam,
  parseLocalDateKey,
  type StudyCalendarState,
} from "../data/studyCalendar";
import { DailyGoalCard } from "./DailyGoalCard";
import { DistinctionRoad } from "./DistinctionRoad";
import { ExamPlanCard } from "./ExamPlanCard";
import { StreakCelebration } from "./StreakCelebration";
import { ContinueStudyingCard } from "./ContinueStudyingCard";
import { LevelAndBadgesCard } from "./LevelAndBadgesCard";
import type { StudyTab } from "./RightStudyPanel";
import deskBannerImg from "../assets/images/banner_kasukulu_desk_1794757601425.jpg";

export type HomeDestination = {
  tab: StudyTab;
  voiceMode?: "live" | "turn";
};

interface HomeHubProps {
  profile: LearnerProfile;
  progress: StudyProgress;
  activeTutorId: string;
  calendar: StudyCalendarState;
  isReturningLearner?: boolean;
  onOpenDestination: (dest: HomeDestination) => void;
  onSelectTutorAndEnter: (tutorId: string) => void;
  onOpenCompetitions: () => void;
  onOpenCalendar: () => void;
  onOpenVideos: () => void;
  onStartScheduledStudy: (tutorId: string, topicNote?: string) => void;
  onOpenProfile: () => void;
  onContinueTopic: (topic: SyllabusTopic) => void;
}

export function HomeHub({
  profile,
  progress,
  calendar,
  isReturningLearner = false,
  onOpenDestination,
  onOpenCompetitions,
  onOpenCalendar,
  onOpenVideos,
  onStartScheduledStudy,
  onOpenProfile,
  onContinueTopic,
}: HomeHubProps) {
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const nextExamInfo = getNextUpcomingExam(calendar.exams);
  const nextStudySession = findNextStudySession(calendar.timetable);
  const studyStreak = calculateStudyStreak(progress.dailyActivity);
  const milestones = getStreakMilestones(studyStreak);

  const accuracyPct =
    progress.quizAnswered > 0
      ? Math.round((progress.quizCorrect / progress.quizAnswered) * 100)
      : 0;

  const scrollToId = (id: string) => {
    try {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      // ignore
    }
  };
  const tiles: Array<{
    id: string;
    label: string;
    icon: typeof PhoneCall;
    tone: string;
    onClick: () => void;
  }> = [
    { id: "lessons", label: "My Classroom", icon: BookOpen, tone: "from-emerald-500 to-emerald-700", onClick: () => onOpenDestination({ tab: "topics" }) },
    { id: "papers", label: "Past papers", icon: FileText, tone: "from-emerald-500 to-green-700", onClick: () => onOpenDestination({ tab: "papers" }) },
    { id: "videos", label: "My Practicals", icon: ClipboardCheck, tone: "from-emerald-600 to-teal-700", onClick: onOpenVideos },
    { id: "quiz", label: "Exercise tests", icon: CheckSquare, tone: "from-green-500 to-emerald-700", onClick: () => onOpenDestination({ tab: "quiz" }) },
    { id: "mock-exams", label: "Mock exams", icon: GraduationCap, tone: "from-lime-500 to-emerald-700", onClick: () => onOpenDestination({ tab: "exams" }) },
    { id: "voice", label: "Voice class", icon: PhoneCall, tone: "from-teal-400 to-emerald-600", onClick: () => onOpenDestination({ tab: "blackboard", voiceMode: "live" }) },
    { id: "pad", label: "Study pad", icon: PenTool, tone: "from-teal-500 to-emerald-800", onClick: () => onOpenDestination({ tab: "pad" }) },
    { id: "progress", label: "My progress", icon: BarChart3, tone: "from-emerald-400 to-green-700", onClick: () => onOpenDestination({ tab: "progress" }) },
    { id: "timetable", label: "School timetable", icon: Clock, tone: "from-green-700 to-emerald-950", onClick: () => scrollToId("school-timetable") },
    { id: "calendar", label: "Study calendar", icon: CalendarDays, tone: "from-teal-400 to-emerald-700", onClick: onOpenCalendar },
    { id: "competition", label: "Competition", icon: Trophy, tone: "from-lime-400 to-green-700", onClick: onOpenCompetitions },
    { id: "packages", label: "Packages", icon: ShoppingBag, tone: "from-lime-500 to-green-700", onClick: () => window.dispatchEvent(new Event(OPEN_STORE_EVENT)) },
    { id: "help", label: "Help", icon: LifeBuoy, tone: "from-emerald-400 to-green-600", onClick: () => window.dispatchEvent(new Event("kasukulu:open-help")) },
  ];

  const dailyQuote = getDailyStudyQuote();
  const langItem = getLanguageByLanguageAid(profile.languageAid);
  const timeGreeting = getGreetingForLanguageAndTime(langItem.id);

  return (
    <div className="space-y-5 sm:space-y-7">
      {/* Welcome */}
      <section className="relative rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-br from-[#BDF2CF] via-[#63D994] to-[#E5F8B0] text-emerald-950 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-[0_24px_60px_-24px_rgba(13,159,91,0.55)] ring-1 ring-emerald-400/60">
        <div aria-hidden="true" className="absolute top-0 inset-x-0 h-1.5 flex z-10 opacity-90">
          <span className="flex-1 bg-emerald-400" />
          <span className="flex-1 bg-red-500" />
          <span className="flex-1 bg-slate-950" />
          <span className="flex-1 bg-orange-400" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full border-[28px] border-white/20 bg-white/10 blur-[1px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-12 w-56 h-56 rounded-full bg-lime-100/35 blur-3xl" />
        <div className="relative lg:col-span-8 p-5 sm:p-8 lg:p-9 pt-7 sm:pt-9 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/95 px-3.5 py-1.5 text-xs font-bold tracking-wide text-white shadow-lg shadow-emerald-950/15 ring-1 ring-white/25">
            <span aria-hidden="true">🇿🇲</span> Made in Zambia · Kasukulu ku chalo
          </div>
          <div className="text-sm font-bold text-emerald-950/90">
            {langItem.id === "english"
              ? timeGreeting.phrase
              : `${timeGreeting.phrase} (${timeGreeting.translation})`}
            <span aria-hidden="true"> · </span>
            {gradeLabel(profile.grade)}
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tighter leading-[1.02] text-balance drop-shadow-sm">
            {isReturningLearner ? "Welcome back to " : "Welcome to "}
            <span className="text-emerald-950 underline decoration-lime-200 decoration-4 underline-offset-[6px]">Kasukulu</span>
          </h1>
          <p className="text-sm sm:text-base font-black uppercase tracking-[0.14em] text-orange-800">Learn it. Practise it. Own it.</p>
          <p className="text-base sm:text-lg font-semibold text-emerald-950 max-w-xl leading-relaxed">
            Hello {profile.name || "Learner"}! Your tutors, lessons and ECZ past papers for {gradeLabel(profile.grade)} are all here, ready whenever you are. Study a little every day and watch yourself improve. Kasukulu ku chalo: school right here in Zambia. Tap anything below to begin.
          </p>
          <button type="button" onClick={onOpenProfile} className="inline-flex items-center rounded-full bg-white/35 hover:bg-white/60 px-4 py-2 mt-1 text-sm font-bold text-emerald-950 underline underline-offset-2 transition-colors cursor-pointer ring-1 ring-white/40">
            Edit profile
          </button>
        </div>

        <div className="relative block h-48 sm:h-60 lg:h-auto lg:col-span-4 lg:min-h-[240px] bg-emerald-950 overflow-hidden">
          {!bannerImgFailed && (
            <img
              src={deskBannerImg}
              alt="Zambian student study desk with algebra graphs, brass compass, and audio lesson on smartphone"
              referrerPolicy="no-referrer"
              onError={() => setBannerImgFailed(true)}
              className="w-full h-full object-cover scale-[1.02] transition-transform duration-700 hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/30 via-transparent to-transparent lg:bg-gradient-to-r lg:from-emerald-950/50 lg:via-emerald-950/10" />
        </div>
      </section>

      <section aria-label="ECZ syllabus alignment" className="rounded-2xl border border-[#B8EDCF] bg-gradient-to-r from-[#F0FBF5] via-white to-[#E6F8ED] p-4 sm:p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#16B86A] to-[#075333] text-white shadow-sm"><GraduationCap className="h-5 w-5" /></span>
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-wide text-[#087B55]">Learning with the ECZ syllabus in mind</p>
            <h2 className="mt-1 text-base font-extrabold text-slate-900">Built around Zambia’s ECZ syllabi and examination standards</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">Kasukulu organises learning, revision and practice around the relevant ECZ subject content and exam skills. Check the official ECZ syllabus and current examination instructions alongside your studies, as syllabus coverage and paper requirements can vary by grade and subject.</p>
          </div>
        </div>
      </section>

      {/* Today at a glance */}
      <section aria-label="Your progress today" className="grid grid-cols-3 gap-2.5 sm:gap-3 -mt-3">
        {[
          { e: "🔥", v: String(studyStreak), l: studyStreak === 1 ? "day streak" : "day streak" },
          { e: "🎯", v: `${accuracyPct}%`, l: "quiz accuracy" },
          { e: "📚", v: String(progress.sessionsCompleted), l: "sessions" },
        ].map((x) => (
          <div key={x.l} className="rounded-2xl bg-white/95 border border-emerald-100 shadow-[0_8px_24px_-14px_rgba(6,95,55,0.35)] px-2 py-3.5 text-center transition-transform hover:-translate-y-0.5">
            <div className="text-lg leading-none">{x.e}</div>
            <div className="mt-1 text-lg sm:text-xl font-extrabold text-slate-900 tabular-nums leading-none">{x.v}</div>
            <div className="mt-1 text-[10px] sm:text-xs text-slate-600 font-medium">{x.l}</div>
          </div>
        ))}
      </section>

      <StreakCelebration studyStreak={studyStreak} />

      <ContinueStudyingCard grade={profile.grade} onContinue={onContinueTopic} />

      {/* Everything in Kasukulu, one tap away */}
      <section aria-label="Everything in Kasukulu" className="space-y-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">Everything in Kasukulu</h2>
          <p className="text-xs text-slate-600">Tap any one to start.</p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
          {tiles.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={t.onClick}
                className="rounded-2xl border border-emerald-100/90 bg-gradient-to-b from-white to-[#F5FBF7] px-1.5 py-3 sm:py-4 flex flex-col items-center justify-start gap-2 text-center shadow-[0_6px_18px_-12px_rgba(6,95,55,0.35)] hover:border-emerald-400 hover:shadow-[0_14px_28px_-14px_rgba(6,95,55,0.38)] hover:-translate-y-1 active:scale-[0.97] transition-all duration-200 cursor-pointer min-h-[104px]"
              >
                <span className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${t.tone} text-white shadow-md flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </span>
                <span className="text-[11px] sm:text-sm font-semibold text-slate-900 leading-tight text-balance">{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Daily study goal */}
      <DailyGoalCard
        progress={progress}
        onContinue={() =>
          onOpenDestination({ tab: "blackboard", voiceMode: "live" })
        }
      />


      {/* Daily Encouragement Quote Banner */}
      <section
        aria-label="Daily Study Encouragement"
        className="rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50 via-white to-amber-50/70 p-5 shadow-2xs flex items-start gap-4"
      >
        <div className="w-10 h-10 rounded-xl bg-emerald-700 text-amber-300 flex items-center justify-center shrink-0 mt-0.5 font-serif text-xl font-bold">
          “
        </div>
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Daily Study Encouragement · Before You Begin
          </div>
          <blockquote className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed italic">
            "{dailyQuote.quote}"
          </blockquote>
          <div className="text-xs text-slate-600 font-medium">
            — {dailyQuote.author}{" "}
            <span className="text-slate-400">({dailyQuote.context})</span>
          </div>
        </div>
      </section>


      <div id="school-timetable" className="scroll-mt-4">
        <SchoolTimetableCard grade={profile.grade} onOpenDestination={onOpenDestination} />
      </div>

      <details className="group rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none">
          <span>
            <span className="block text-base font-semibold text-slate-900">My progress</span>
            <span className="block text-xs text-slate-600">Streak, level, badges, distinction road and parent report</span>
          </span>
          <span aria-hidden="true" className="text-slate-500 text-sm transition-transform group-open:rotate-180">▾</span>
        </summary>
        <div className="space-y-4 px-4 pb-5">
      {/* Study Streak Tracker Banner */}
      <section
        aria-label="Study Streak Tracker"
        className="rounded-2xl border border-amber-300/80 bg-gradient-to-r from-amber-50 via-emerald-50/40 to-white p-5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-xs font-bold tabular-nums">
                {studyStreak} {studyStreak === 1 ? "DAY STREAK" : "DAYS STREAK"} 🔥
              </span>
              <span className="text-sm font-semibold text-slate-900">
                {studyStreak > 0 ? "You're on fire!" : "Start your streak today!"}
              </span>
            </div>
            <p className="text-xs text-slate-600">
              {studyStreak > 0
                ? `You have completed study sessions on ${studyStreak} consecutive ${studyStreak === 1 ? "day" : "days"}. Keep your daily revision habit burning!`
                : "Complete a live voice class or practice quiz today to start your daily study streak and build winning exam habits."}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpenDestination({ tab: "blackboard", voiceMode: "live" })}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Continue Studying</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* The learner's road to a distinction */}
      <DistinctionRoad
        profile={profile}
        progress={progress}
        studyStreak={studyStreak}
        onGo={onOpenDestination}
      />

      {/* Level, points and badges */}
      <LevelAndBadgesCard progress={progress} studyStreak={studyStreak} />

      {/* Streak Milestones & Rewards */}
      <section aria-label="Streak Milestones" className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-sm font-semibold text-slate-900">
            Streak Milestones & Rewards
          </h2>
          <span className="text-xs text-slate-500">
            Unlock exclusive rewards as you build your study habit
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {milestones.map((m) => (
            <div
              key={m.days}
              className={`rounded-xl border p-4 flex flex-col justify-between gap-2 transition-colors ${
                m.unlocked
                  ? "border-emerald-300 bg-gradient-to-br from-emerald-50/70 to-white"
                  : "border-slate-200 bg-white opacity-70"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">
                  {m.label} ({m.days} Days)
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    m.unlocked
                      ? "bg-emerald-700 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {m.unlocked ? "Unlocked" : `${Math.max(0, m.days - studyStreak)} days left`}
                </span>
              </div>
              <div className="text-xs text-slate-600 font-medium">
                Reward: <span className="text-slate-900 font-semibold">{m.reward}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ParentReportCard profile={profile} progress={progress} />
        </div>
      </details>

      <details className="group rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none">
          <span>
            <span className="block text-base font-semibold text-slate-900">Plan and exams</span>
            <span className="block text-xs text-slate-600">Study coach, timetable, exam countdown, reminders and mock exams</span>
          </span>
          <span aria-hidden="true" className="text-slate-500 text-sm transition-transform group-open:rotate-180">▾</span>
        </summary>
        <div className="space-y-4 px-4 pb-5">
      <StudyCoachCard name={profile.name} grade={profile.grade} progress={progress} studyStreak={studyStreak} />

      {/* Exams and weak-spot practice */}
      <section
        aria-label="Exams and practice"
        className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-wrap items-center justify-between gap-3 shadow-2xs"
      >
        <div>
          <h2 className="text-sm font-bold text-slate-900">Test yourself</h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Sit a 20-minute mock exam, or practise the questions you keep missing.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenDestination({ tab: "exams" })}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
        >
          <span>Open Exams</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* Study Timetable & Exam Countdown Spotlight */}
      <section
        aria-label="Study Timetable and Exam Countdown"
        className="rounded-2xl border border-slate-200 bg-white px-5 py-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
      >
        <div className="md:col-span-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 mt-0.5">
            <Flag className="w-5 h-5" />
          </div>
          <div className="min-w-0 space-y-0.5">
            {nextExamInfo ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-500 text-white text-[11px] font-bold tabular-nums">
                    {nextExamInfo.daysLeft === 0
                      ? "EXAM TODAY"
                      : `${nextExamInfo.daysLeft} ${
                          nextExamInfo.daysLeft === 1 ? "DAY" : "DAYS"
                        } LEFT`}
                  </span>
                  <span className="text-sm font-semibold text-slate-900 truncate">
                    {nextExamInfo.exam.title}
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  {parseLocalDateKey(
                    nextExamInfo.exam.examDate
                  ).toLocaleDateString(undefined, {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                  {nextExamInfo.exam.targetGoal
                    ? ` · Goal: ${nextExamInfo.exam.targetGoal}`
                    : ""}
                </p>
              </>
            ) : (
              <>
                <div className="text-sm font-semibold text-slate-900">
                  Set Your Exam Date & Stay Eager
                </div>
                <p className="text-xs text-slate-600">
                  Add your upcoming ECZ or mock exam date for a live countdown.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="md:col-span-4 flex items-start gap-3 md:border-l md:border-slate-200 md:pl-4">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
            <Clock className="w-4 h-4" />
          </div>
          <div className="min-w-0 space-y-0.5">
            {nextStudySession ? (
              <>
                <div className="text-xs font-semibold text-slate-900 truncate">
                  Next Study: {nextStudySession.dayLabel} at{" "}
                  {formatTime12h(nextStudySession.slot.startTime)}
                </div>
                <p className="text-xs text-slate-600 truncate">
                  {nextStudySession.slot.subject} (
                  {nextStudySession.slot.durationMinutes} min)
                </p>
              </>
            ) : (
              <>
                <div className="text-xs font-semibold text-slate-900">
                  No Study Time Set Yet
                </div>
                <p className="text-xs text-slate-600">
                  Pick your best daily study hours on your timetable.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="md:col-span-3 flex flex-wrap md:justify-end gap-2">
          {nextStudySession && (
            <button
              type="button"
              onClick={() =>
                onStartScheduledStudy(
                  nextStudySession.slot.tutorId,
                  nextStudySession.slot.topicNote ||
                    nextStudySession.slot.subject
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Study Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onOpenCalendar}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:border-emerald-700 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <CalendarDays className="w-3.5 h-3.5 text-emerald-700" />
            <span>Open Calendar</span>
          </button>
        </div>
      </section>

      {nextExamInfo && (
        <ExamPlanCard
          daysLeft={nextExamInfo.daysLeft}
          examTitle={nextExamInfo.exam.title}
          weaknesses={progress.weaknesses ?? []}
          onOpenDestination={onOpenDestination}
        />
      )}

      <ReminderCard />
        </div>
      </details>

      <details className="group rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none">
          <span>
            <span className="block text-base font-semibold text-slate-900">Packages, competition and sharing</span>
            <span className="block text-xs text-slate-600">Buy packages, nationwide competition, tell friends</span>
          </span>
          <span aria-hidden="true" className="text-slate-500 text-sm transition-transform group-open:rotate-180">▾</span>
        </summary>
        <div className="space-y-4 px-4 pb-5">
      <PackagesCard name={profile.name} grade={profile.grade} />

      {/* Nationwide Competitions & Prizes Spotlight */}
      <section aria-label="Nationwide ECZ Competitions" className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50/90 via-white to-amber-50/80 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 mt-0.5">
            <Trophy className="w-5 h-5 text-amber-300" />
          </div>
          <div className="space-y-1">
            <div className="text-sm font-semibold text-slate-900">
              Nationwide ECZ Competition Dashboard & Prizes
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
              Record your name and school, sit timed tests for your grade
              marked right inside Kasukulu, and compete for study tablets,
              50 GB data bundles, and Pioneer Passes.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenCompetitions}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
        >
          <Trophy className="w-4 h-4 text-amber-300" />
          <span>Enter Nationwide Competition</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>

      <WhatsAppShareCard name={profile.name} />
        </div>
      </details>
    </div>
  );
}
