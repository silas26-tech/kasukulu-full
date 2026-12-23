import { useEffect, useRef, useState } from "react";
import { ECZ_TOPICS, gradeLabel } from "../data/curriculum";
import { readJsonLoose } from "../utils/readJson";
import {
  isPartDone,
  loadLessonParts,
  markPartDone,
  readCachedParts,
  type LessonPart,
} from "../utils/lessonParts";
import { saveResume } from "../utils/resume";
import { getDeviceId } from "../utils/deviceId";
import { getKasukuluAuthHeaders } from "../firebase";
import { useWallet } from "../utils/access";
import { KASUKULU_FREE_TRIAL } from "../data/payments";
import { OfflineLessonsCard } from "./OfflineLessonsCard";
import { SymbolBar } from "./SymbolBar";
import { LessonDiagrams } from "./LessonDiagrams";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  Loader2,
  PenLine,
  RefreshCw,
  Volume2,
  WifiOff,
  XCircle,
  Camera,
  ArrowLeft,
} from "lucide-react";
import type {
  LearnerProfile,
  QuizQuestion,
  SyllabusTopic,
  TutorPersona,
} from "../data/curriculum";

interface LessonSection {
  heading: string;
  explanation: string;
  example: string;
  exampleSteps?: string[];
  keyPoint: string;
  checkQuestion?: string;
  checkAnswer?: string;
}

interface WrittenQuestion {
  question: string;
  maxMarks: number;
  markingPoints: string[];
  modelAnswer: string;
}

interface Lesson {
  title: string;
  objective: string;
  introduction: string;
  estimatedMinutes: number;
  sections: LessonSection[];
  summary: string[];
  mustKnow?: string[];
  examTip?: string;
  definitions?: { term: string; meaning: string }[];
  eczExamples?: { question: string; answer: string }[];
  part?: string;
  mcq: QuizQuestion[];
  written: WrittenQuestion[];
}

interface WrittenResult {
  id: string;
  score: number;
  maxMarks: number;
  feedback: string;
  modelAnswer: string;
  matchedPoints?: string[];
  missingPoints?: string[];
  keyTerms?: string[];
}

type Phase = "idle" | "loading" | "reading" | "exercise" | "marking" | "results";

interface SavedProgress {
  phase: "reading" | "exercise";
  sectionIndex?: number;
  exerciseIndex?: number;
  mcqAnswers: Record<number, number>;
  writtenAnswers: Record<number, string>;
}

interface BoardInteraction { action: string; detail: string; at: number; }

interface SavedLesson {
  lesson: Lesson;
  savedAt: number;
  progress: SavedProgress | null;
  submittedMcq?: Record<number, number>;
  submittedWritten?: Record<number, string>;
  writtenResults?: WrittenResult[] | null;
  completedAt?: number;
  expiresAt?: number;
  boardInteractions?: BoardInteraction[];
}

interface LessonPanelProps {
  tutor: TutorPersona;
  profile: LearnerProfile;
  activeTopic: SyllabusTopic | null;
  customTopic: string;
  autoStart: boolean;
  onAutoStartHandled: () => void;
  onChooseAnotherTopic: () => void;
  onAskTutorText: (prompt: string) => void;
  onRecordQuizAnswer: (isCorrect: boolean, question?: QuizQuestion) => void;
  onSpeakText: (text: string, id: string) => void;
  speakingId: string | null;
  /** Tells the screen whether a lesson is open, so it can hide the tutor cards. */
  onActiveChange?: (open: boolean) => void;
  /** Opens the camera to scan an exam question and go through it with the tutor. */
  onScanQuestion?: () => void;
}

function ScanQuestionCard({ onScan, tutorName }: { onScan: () => void; tutorName: string }) {
  return (
    <section
      aria-label="Scan an exam question"
      className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 flex flex-wrap items-center gap-3"
    >
      <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center shrink-0">
        <Camera className="w-5 h-5" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-bold text-slate-900">Got an exam question?</h3>
        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
          Take a photo of it. {tutorName} reads it and goes through it with you step by step, so you try each step yourself.
        </p>
      </div>
      <button
        type="button"
        onClick={onScan}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-semibold min-h-[44px] cursor-pointer"
      >
        <Camera className="w-4 h-4" />
        Scan a question
      </button>
    </section>
  );
}

// ---------- On-device storage (so lessons work offline and can be resumed) ----------
const STORE_PREFIX = "kasukulu_lesson_v2:";
const STORE_INDEX = "kasukulu_lesson_index_v2";
const STORE_LAST_PREFIX = "kasukulu_last_lesson_v2:";
const MAX_SAVED_LESSONS = 40;

function isValidLesson(v: unknown): v is Lesson {
  const l = v as Lesson;
  return (
    !!l &&
    typeof l.title === "string" &&
    Array.isArray(l.sections) &&
    l.sections.length > 0 &&
    Array.isArray(l.mcq) &&
    Array.isArray(l.written) &&
    Array.isArray(l.summary)
  );
}

function readSaved(key: string): SavedLesson | null {
  try {
    const raw = localStorage.getItem(STORE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedLesson;
    if (!KASUKULU_FREE_TRIAL && !(Number(parsed.expiresAt) > Date.now())) {
      localStorage.removeItem(STORE_PREFIX + key);
      return null;
    }
    return isValidLesson(parsed?.lesson) ? parsed : null;
  } catch {
    return null;
  }
}

function writeSaved(key: string, value: SavedLesson): void {
  try {
    localStorage.setItem(STORE_PREFIX + key, JSON.stringify(value));
    const index: string[] = JSON.parse(localStorage.getItem(STORE_INDEX) ?? "[]");
    const next = [key, ...index.filter((k) => k !== key)];
    for (const old of next.slice(MAX_SAVED_LESSONS)) {
      localStorage.removeItem(STORE_PREFIX + old);
    }
    localStorage.setItem(STORE_INDEX, JSON.stringify(next.slice(0, MAX_SAVED_LESSONS)));
  } catch {
    // Storage full or blocked: the lesson still works, it just won't be kept.
  }
}

// Models tend to put the right answer in the same slot. Shuffle so it can't be guessed by position.
function shuffleQuestion(q: QuizQuestion): QuizQuestion {
  const order = q.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    ...q,
    options: order.map((i) => q.options[i]),
    correctIndex: order.indexOf(q.correctIndex),
  };
}

/** Steps for the worked example. New lessons send them; older saved lessons are split into lines. */
function stepsOf(sec: { example: string; exampleSteps?: string[] }): { problem: string; steps: string[] } {
  if (sec.exampleSteps && sec.exampleSteps.length > 0) {
    return { problem: sec.example, steps: sec.exampleSteps };
  }
  const lines = sec.example
    .split(/\n+/)
    .flatMap((l) => l.split(/(?<=[.;:])\s+(?=Step\s*\d|\d+[.)]\s)/i))
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length >= 3) return { problem: "", steps: lines };
  const sentences = sec.example
    .split(/(?<=[.!?])\s+/)
    .map((l) => l.trim())
    .filter(Boolean);
  return sentences.length >= 3
    ? { problem: sentences[0], steps: sentences.slice(1) }
    : { problem: "", steps: sentences.length ? sentences : [sec.example] };
}

function WorkedSteps({ sec }: { sec: { example: string; exampleSteps?: string[] } }) {
  const { problem, steps } = stepsOf(sec);
  return (
    <div className="space-y-2.5 min-w-0">
      {problem && <p className="text-sm font-semibold text-amber-950 leading-relaxed">{problem}</p>}
      <ol className="space-y-1.5">
        {steps.map((line, i) => {
          const text = line.replace(/^\s*(step\s*\d+\s*[:.)-]?|\d+[.)])\s*/i, "");
          return (
            <li key={i} className="flex items-start gap-2.5 rounded-lg bg-white/80 border border-amber-200 px-3 py-2">
              <span className="shrink-0 w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center tabular-nums">
                {i + 1}
              </span>
              <span className="text-sm text-amber-950 leading-relaxed break-words min-w-0">{text}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Paragraphs({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className={className ?? "text-sm text-slate-800 leading-relaxed"}>
            {p}
          </p>
        ))}
    </>
  );
}

export function LessonPanel({
  tutor,
  profile,
  activeTopic,
  customTopic,
  autoStart,
  onAutoStartHandled,
  onChooseAnotherTopic,
  onAskTutorText,
  onRecordQuizAnswer,
  onSpeakText,
  speakingId,
  onActiveChange,
  onScanQuestion,
}: LessonPanelProps) {
  const { wallet, loading: walletLoading } = useWallet();
  const [phase, setPhase] = useState<Phase>("idle");

  // A lesson is "open" once the learner starts reading it. The screen then hides the tutor cards.
  useEffect(() => {
    onActiveChange?.(phase !== "idle");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);
  useEffect(() => () => onActiveChange?.(false), []);
  const [lesson, setLesson] = useState<Lesson | null>(null);


  // The storage key the current lesson belongs to (so a topic switch can never save it under the wrong topic).
  const [lessonKey, setLessonKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saved, setSaved] = useState<SavedLesson | null>(null);
  useEffect(() => {
    if (!lesson || walletLoading || KASUKULU_FREE_TRIAL) return;
    const subjectTopic = activeTopic ?? ECZ_TOPICS.find((topic) => topic.grade === profile.grade && topic.tutorId === tutor.id);
    if (!subjectTopic) return;
    const expiry = Math.max(wallet?.subjects?.[subjectTopic.subject] ?? 0, wallet?.access?.all ?? 0, saved?.expiresAt ?? 0);
    if (expiry <= Date.now()) {
      setLesson(null);
      setSaved(null);
      setPhase("idle");
      setError("Your package has expired. Renew to continue this lesson.");
      return;
    }
    const timer = window.setTimeout(() => {
      setLesson(null);
      setSaved(null);
      setPhase("idle");
      setError("Your package has expired. Renew to continue this lesson.");
    }, Math.max(0, expiry - Date.now() + 50));
    return () => window.clearTimeout(timer);
  }, [lesson, activeTopic, profile.grade, tutor.id, wallet, walletLoading, saved]);
  const [boardInteractions, setBoardInteractions] = useState<BoardInteraction[]>([]);
  const recordBoardInteraction = (action: string, detail: string) => {
    setBoardInteractions((current) => [...current, { action, detail: detail.slice(0, 240), at: Date.now() }].slice(-100));
  };
  // Taught one part at a time. The learner confirms they understood before moving on.
  const [sectionIndex, setSectionIndex] = useState(0);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [showCheckAnswer, setShowCheckAnswer] = useState(false);
  const readingTopRef = useRef<HTMLDivElement | null>(null);

  const [mcqAnswers, setMcqAnswers] = useState<Record<number, number>>({});
  const [writtenAnswers, setWrittenAnswers] = useState<Record<number, string>>({});
  const [confirmBlank, setConfirmBlank] = useState(false);

  const [writtenResults, setWrittenResults] = useState<WrittenResult[] | null>(null);
  const [markError, setMarkError] = useState<string | null>(null);
  const [submittedMcq, setSubmittedMcq] = useState<Record<number, number>>({});
  const [submittedWritten, setSubmittedWritten] = useState<Record<number, string>>({});

  const topicTitle =
    customTopic.trim() || activeTopic?.title || tutor.subjectFocus;
  const topicKey = `${activeTopic?.id ?? ""}|${customTopic.trim()}`;
  const storageKey = `${profile.grade}|${profile.languageAid ?? ""}|${topicKey}`;
  // One lesson per small part of a topic. The key matches what the offline downloader saves.
  const keyFor = (partTitle: string) => (partTitle ? `${storageKey}|${partTitle}` : storageKey);

  // The topic split into small parts (only for ready-made topics, not custom ones).
  const wantsParts = !!activeTopic && !customTopic.trim();
  const [parts, setParts] = useState<LessonPart[] | null>(null);
  const [partsLoading, setPartsLoading] = useState(false);
  const [partsError, setPartsError] = useState(false);
  const [activePart, setActivePart] = useState("");
  const [partsTick, setPartsTick] = useState(0); // refresh "done / saved" marks

  // Restore the most recent lesson for this topic if the lesson panel was unmounted
  // when the learner switched tabs. During the free trial, lessons have no package expiry.
  useEffect(() => {
    setPhase("idle");
    setLesson(null);
    setLessonKey(null);
    setError(null);
    setNotice(null);
    setActivePart("");
    let lastKey = storageKey;
    try {
      lastKey = localStorage.getItem(STORE_LAST_PREFIX + storageKey) || storageKey;
    } catch {
      // Continue with the base topic key if local storage is unavailable.
    }
    const cached = readSaved(lastKey);
    setSaved(cached);
    if (KASUKULU_FREE_TRIAL && cached) {
      setLesson(cached.lesson);
      setLessonKey(lastKey);
      setActivePart(cached.lesson.part ?? "");
      setBoardInteractions(cached.boardInteractions ?? []);
      setSubmittedMcq(cached.submittedMcq ?? {});
      setSubmittedWritten(cached.submittedWritten ?? {});
      setWrittenResults(cached.writtenResults ?? null);
      setMcqAnswers(cached.progress?.mcqAnswers ?? {});
      setWrittenAnswers(cached.progress?.writtenAnswers ?? {});
      setSectionIndex(cached.progress?.sectionIndex ?? 0);
      setExerciseIndex(cached.progress?.exerciseIndex ?? 0);
      setPhase(
        cached.progress?.phase ??
          (cached.completedAt ? "results" : "reading")
      );
    }
  }, [storageKey]);

  // Split the topic into small parts (remembered on the phone after the first time).
  useEffect(() => {
    setParts(null);
    setPartsError(false);
    if (!wantsParts || !activeTopic) return;
    const cached = readCachedParts(activeTopic);
    if (cached) {
      setParts(cached);
      return;
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setPartsError(true);
      return;
    }
    const controller = new AbortController();
    setPartsLoading(true);
    loadLessonParts(profile, activeTopic, controller.signal)
      .then((list) => setParts(list))
      .catch(() => {
        if (!controller.signal.aborted) setPartsError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setPartsLoading(false);
      });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, wantsParts]);

  // Reaching the results means this part is done.
  useEffect(() => {
    if (phase === "results" && lessonKey) {
      const max = lesson ? lesson.mcq.length + lesson.written.reduce((n, w) => n + w.maxMarks, 0) : 0;
      const score = lesson
        ? lesson.mcq.filter((q, i) => submittedMcq[i] === q.correctIndex).length +
          (writtenResults ?? []).reduce((n, result) => n + result.score, 0)
        : 0;
      if (max > 0 && writtenResults !== null && score / max >= 0.7) markPartDone(lessonKey);
      setPartsTick((n) => n + 1);
    }
  }, [phase, lessonKey, lesson, submittedMcq, writtenResults]);

  // Keep the lesson and the learner's unfinished work on the device.
  useEffect(() => {
    if (!lesson || !lessonKey) return;
    const progress: SavedProgress | null =
      phase === "reading" || phase === "exercise"
        ? { phase, sectionIndex, exerciseIndex, mcqAnswers, writtenAnswers }
        : null;
    const savedTopic = activeTopic ?? ECZ_TOPICS.find((topic) => topic.grade === profile.grade && topic.tutorId === tutor.id);
    const topicExpiry = savedTopic
      ? Math.max(wallet?.subjects?.[savedTopic.subject] ?? 0, wallet?.access?.all ?? 0)
      : 0;
    if (walletLoading || (!KASUKULU_FREE_TRIAL && topicExpiry <= Date.now())) return;
    writeSaved(lessonKey, {
      lesson, savedAt: Date.now(), progress,
      expiresAt: KASUKULU_FREE_TRIAL ? undefined : topicExpiry,
      submittedMcq: phase === "results" ? submittedMcq : undefined,
      submittedWritten: phase === "results" ? submittedWritten : undefined,
      writtenResults: phase === "results" ? writtenResults : undefined,
      completedAt: phase === "results" ? Date.now() : undefined,
      boardInteractions,
    });
    try {
      localStorage.setItem(STORE_LAST_PREFIX + storageKey, lessonKey);
    } catch {
      // The lesson remains available in memory if storage is unavailable.
    }
    // Remember where the learner is in this topic, so "Continue" can bring them back.
    if (
      activeTopic &&
      !customTopic.trim() &&
      lessonKey.startsWith(storageKey) &&
      (phase === "reading" || phase === "exercise" || phase === "marking" || phase === "results")
    ) {
      saveResume({
        topicId: activeTopic.id,
        at: Date.now(),
        part: lesson.part ?? activePart,
        state: phase === "reading" ? "reading" : phase === "exercise" ? "exercise" : "done",
        section: sectionIndex,
        sections: lesson.sections.length,
      });
    }
  }, [lesson, lessonKey, phase, sectionIndex, mcqAnswers, writtenAnswers, submittedMcq, submittedWritten, writtenResults, boardInteractions, exerciseIndex, wallet, walletLoading, activeTopic, profile.grade, tutor.id]);

  const clearAnswers = () => {
    setSectionIndex(0);
    setExerciseIndex(0);
    setShowCheckAnswer(false);
    setMcqAnswers({});
    setWrittenAnswers({});
    setConfirmBlank(false);
    setWrittenResults(null);
    setMarkError(null);
  };

  const openSaved = (entry: SavedLesson, resume: boolean, key: string = storageKey) => {
    clearAnswers();
    setLesson(entry.lesson);
    setLessonKey(key);
    setActivePart(entry.lesson.part ?? "");
    setBoardInteractions(entry.boardInteractions ?? []);
    setSubmittedMcq(entry.submittedMcq ?? {});
    setSubmittedWritten(entry.submittedWritten ?? {});
    setWrittenResults(entry.writtenResults ?? null);
    setError(null);
    if (resume && entry.progress) {
      setMcqAnswers(entry.progress.mcqAnswers ?? {});
      setWrittenAnswers(entry.progress.writtenAnswers ?? {});
      setSectionIndex(
        Math.max(0, Math.min(entry.progress.sectionIndex ?? 0, entry.lesson.sections.length))
      );
      setExerciseIndex(Math.max(0, Math.min(entry.progress.exerciseIndex ?? 0, entry.lesson.mcq.length + entry.lesson.written.length - 1)));
      setPhase(entry.progress.phase);
    } else if (entry.completedAt) {
      setSubmittedMcq(entry.submittedMcq ?? {});
      setSubmittedWritten(entry.submittedWritten ?? {});
      setWrittenResults(entry.writtenResults ?? null);
      setPhase("results");
    } else {
      setPhase("reading");
    }
  };

  const lessonAbort = useRef<AbortController | null>(null);

  const cancelLesson = () => {
    lessonAbort.current?.abort();
    lessonAbort.current = null;
    setPhase("idle");
    setNotice("Lesson cancelled. You can start again when you are ready.");
  };

  const startLesson = async (partTitle = "") => {
    const key = keyFor(partTitle);
    setActivePart(partTitle);
    const controller = new AbortController();
    lessonAbort.current = controller;
    setPhase("loading");
    setError(null);
    setNotice(null);
    clearAnswers();
    // No internet: open the copy saved on this phone straight away instead of waiting for a failure.
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      const offlineNow = readSaved(key);
      if (offlineNow) {
        openSaved(offlineNow, false, key);
        setNotice("You are offline, so this is the lesson saved on your phone.");
        return;
      }
      setError(
        "You are offline and this lesson is not saved on your phone. Connect to the internet, or pick a topic you downloaded."
      );
      setPhase("idle");
      return;
    }
    try {
      const res = await fetch("/api/tutor/lesson", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", "X-Kasukulu-Device": getDeviceId(), ...(await getKasukuluAuthHeaders()) },
        body: JSON.stringify({
          tutorId: tutor.id,
          profile,
          topicId: customTopic.trim() ? null : activeTopic?.id ?? null,
          customTopic: customTopic.trim(),
          part: partTitle,
        }),
      });
      const data = await readJsonLoose(res);
      if (!res.ok || data?.error || !Array.isArray(data?.mcq)) {
        throw new Error(
          data?.error || "The lesson could not be prepared. Please try again."
        );
      }
      if (controller.signal.aborted) return;
      const ready: Lesson = {
        ...data,
        mcq: (data.mcq as QuizQuestion[]).map(shuffleQuestion),
      };
      setLesson(ready);
      setLessonKey(key);
      setPhase("reading");
    } catch (err) {
      if (controller.signal.aborted) return; // the learner cancelled
      const offlineCopy = readSaved(key);
      if (offlineCopy) {
        openSaved(offlineCopy, false, key);
        setNotice(
          "You're offline or the tutor is busy, so here is the lesson you saved earlier."
        );
        return;
      }
      setError(
        err instanceof Error && err.message
          ? err.message
          : "Could not reach Kasukulu. Check your connection and try again."
      );
      setPhase("idle");
    }
  };

  // The Topics tab's "Start lesson" button asks for an immediate start.
  useEffect(() => {
    if (autoStart) {
      onAutoStartHandled();
      // Ready-made topics are studied one small part at a time, so the learner picks a part.
      if (!wantsParts) void startLesson();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);

  const markWritten = async (
    forLesson: Lesson,
    answers: Record<number, string>
  ) => {
    setMarkError(null);
    setWrittenResults(null);
    try {
      const res = await fetch("/api/tutor/lesson/mark", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Kasukulu-Device": getDeviceId(), ...(await getKasukuluAuthHeaders()) },
        body: JSON.stringify({
          tutorId: tutor.id,
          profile,
          topicId: activeTopic?.id ?? null,
          lessonTitle: forLesson.title,
          takeaways: forLesson.summary,
          items: forLesson.written.map((w, i) => ({
            id: `w${i}`,
            question: w.question,
            maxMarks: w.maxMarks,
            markingPoints: w.markingPoints,
            answer: answers[i] ?? "",
          })),
        }),
      });
      const data = await readJsonLoose(res);
      if (!res.ok || data?.error || !Array.isArray(data?.results)) {
        throw new Error(data?.error || "Marking failed. Please try again.");
      }
      setWrittenResults(data.results as WrittenResult[]);
    } catch (err) {
      setMarkError(
        err instanceof Error && err.message
          ? err.message
          : "Could not reach Kasukulu to mark your written answers."
      );
    }
  };

  const currentPartIndex = parts && activePart ? parts.findIndex((pt) => pt.title === activePart) : -1;
  const nextPartTitle =
    parts && currentPartIndex >= 0 && currentPartIndex < parts.length - 1
      ? parts[currentPartIndex + 1].title
      : "";

  const totalQuestions = lesson ? lesson.mcq.length + lesson.written.length : 0;
  const answeredCount = lesson
    ? lesson.mcq.filter((_, i) => mcqAnswers[i] !== undefined).length +
      lesson.written.filter((_, i) => (writtenAnswers[i] ?? "").trim().length >= 2).length
    : 0;
  const blankCount = totalQuestions - answeredCount;

  const submitExercise = async () => {
    if (!lesson) return;
    setConfirmBlank(false);
    setSubmittedMcq(mcqAnswers);
    setSubmittedWritten(writtenAnswers);
    lesson.mcq.forEach((q, i) => {
      if (mcqAnswers[i] !== undefined) {
        onRecordQuizAnswer(mcqAnswers[i] === q.correctIndex, q);
      }
    });
    setPhase("marking");
    await markWritten(lesson, writtenAnswers);
    setPhase("results");
  };

  // ---------- Idle / loading ----------
  if (phase === "idle" || phase === "loading") {
    const resumable = saved?.progress ?? null;
    const partsMode = wantsParts && !!parts;
    void partsTick;
    const nextUp = partsMode
      ? Math.max(0, parts!.findIndex((pt) => !isPartDone(keyFor(pt.title))))
      : -1;
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-amber-50/60 p-5 space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
                {gradeLabel(profile.grade)} · with {tutor.name}
              </div>
              <h3 className="text-base font-bold text-slate-900 mt-0.5 break-words">
                {topicTitle}
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {wantsParts
                  ? "This topic is split into small parts. Study one part at a time: simple definitions, worked examples and the kind of questions ECZ asks, then a short exercise that your tutor marks."
                  : "First you read a full lesson with worked examples, about 15 to 20 minutes. Then you do an exercise with multiple-choice and written questions. Your tutor marks it all and shows you how to improve."}
              </p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-800 flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {onScanQuestion && <ScanQuestionCard onScan={onScanQuestion} tutorName={tutor.name} />}

          {wantsParts && partsLoading && (
            <p role="status" className="text-xs text-slate-600 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Splitting this topic into small parts…
            </p>
          )}

          {partsMode && (
            <ol className="space-y-2" aria-label="Parts of this topic">
              {parts!.map((pt, i) => {
                const key = keyFor(pt.title);
                const done = isPartDone(key);
                const savedCopy = readSaved(key);
                const busyHere = phase === "loading" && activePart === pt.title;
                const isNext = i === nextUp;
                return (
                  <li
                    key={pt.title}
                    className={`rounded-xl border p-3.5 flex items-start gap-3 ${
                      isNext ? "border-emerald-400 bg-white shadow-xs" : "border-slate-200 bg-white/70"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        done ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="text-sm font-semibold text-slate-900 break-words">{pt.title}</div>
                      <p className="text-xs text-slate-600 leading-relaxed">{pt.blurb}</p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          disabled={phase === "loading"}
                          onClick={() => {
                            if (savedCopy?.progress) openSaved(savedCopy, true, key);
                            else void startLesson(pt.title);
                          }}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold min-h-[40px] cursor-pointer disabled:opacity-60 ${
                            isNext
                              ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                              : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {busyHere ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              Writing the lesson…
                            </>
                          ) : savedCopy?.progress ? (
                            "Continue where I stopped"
                          ) : done ? (
                            "Study again"
                          ) : isNext ? (
                            "Start this part"
                          ) : (
                            "Start"
                          )}
                        </button>
                        {savedCopy && !savedCopy.progress && (
                          <button
                            type="button"
                            disabled={phase === "loading"}
                            onClick={() => openSaved(savedCopy, false, key)}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 min-h-[40px] cursor-pointer disabled:opacity-60"
                          >
                            <WifiOff className="w-3.5 h-3.5 text-emerald-700" />
                            Open saved copy
                          </button>
                        )}
                        {done && <span className="text-[11px] font-semibold text-emerald-800">Done</span>}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}

          {wantsParts && partsError && !partsMode && (
            <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              Could not split this topic into parts just now. You can still start the lesson for the whole topic below.
            </p>
          )}

          {!partsMode && saved && phase === "idle" && (
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3 space-y-2">
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <WifiOff className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  {resumable
                    ? "You have a lesson in progress on this phone. It works without internet."
                    : "You saved this lesson on this phone. It works without internet."}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {resumable && (
                  <button
                    type="button"
                    onClick={() => openSaved(saved, true)}
                    className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold min-h-[40px] cursor-pointer"
                  >
                    Continue where I stopped
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => openSaved(saved, false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 min-h-[40px] cursor-pointer"
                >
                  Open saved lesson
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {!partsMode && !(wantsParts && partsLoading) && (
            <button
              type="button"
              onClick={() => void startLesson()}
              disabled={phase === "loading"}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors min-h-[44px] cursor-pointer disabled:opacity-70"
            >
              {phase === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Your tutor is writing the lesson…</span>
                </>
              ) : (
                <>
                  <span>
                    {error ? "Try again" : saved ? "Start a new lesson" : "Start lesson"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
            )}
            <button
              type="button"
              onClick={onChooseAnotherTopic}
              disabled={phase === "loading"}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 min-h-[44px] cursor-pointer disabled:opacity-60"
            >
              Choose another topic
            </button>
          </div>
          {phase === "loading" && (
            <button
              type="button"
              onClick={cancelLesson}
              className="px-4 py-2.5 rounded-xl border border-red-300 bg-white text-red-800 text-xs font-semibold hover:bg-red-50 min-h-[44px] cursor-pointer"
            >
              Cancel lesson
            </button>
          )}
          {phase === "loading" && (
            <p className="text-xs text-slate-500">
              Your lesson takes up to a minute to prepare. Please wait.
            </p>
          )}
        </div>
        <OfflineLessonsCard
          tutor={tutor}
          profile={profile}
          onChanged={() => setSaved(readSaved(storageKey))}
        />
      </div>
    );
  }

  if (!lesson) return null;

  const noticeBar = notice ? (
    <div
      role="status"
      className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 flex items-start gap-2"
    >
      <WifiOff className="w-4 h-4 shrink-0 mt-0.5" />
      <span>{notice}</span>
    </div>
  ) : null;

  // Back to the list of parts (the lesson and unfinished work stay saved on the phone).
  const backToList = () => {
    setPhase("idle");
    setLesson(null);
    setActivePart("");
    setError(null);
    setNotice(null);
    setSaved(readSaved(storageKey));
    setPartsTick((n) => n + 1);
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 30);
  };
  const backBar = (
    <button
      type="button"
      onClick={backToList}
      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 min-h-[36px] cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4" />
      {wantsParts && parts ? "All parts of this topic" : "Back to the lesson start"}
    </button>
  );

  // ---------- Reading the lesson ----------
  if (phase === "reading") {
    const totalParts = lesson.sections.length;
    const finished = sectionIndex >= totalParts;
    const goToPart = (next: number) => {
      recordBoardInteraction("section-opened", lesson.sections[next]?.heading ?? "Lesson summary");
      setSectionIndex(next);
      setShowCheckAnswer(false);
      window.setTimeout(() => {
        readingTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 30);
    };
    return (
      <div ref={readingTopRef} className="space-y-5 scroll-mt-20">
        {backBar}
        {noticeBar}

        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-amber-50/60 p-5 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
            <span>{gradeLabel(profile.grade)}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              About {lesson.estimatedMinutes} minutes to read
            </span>
          </div>
          {lesson.part && (
            <div className="text-[11px] font-semibold uppercase tracking-wide text-amber-800">
              One part of {topicTitle}
            </div>
          )}
          <h3 className="text-lg font-bold text-slate-900 leading-snug">
            {lesson.title}
          </h3>
          {lesson.objective && (
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong className="font-semibold">By the end you will: </strong>
              {lesson.objective}
            </p>
          )}
        </div>

        {!finished && sectionIndex === 0 && (lesson.definitions?.length ?? 0) > 0 && (
          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-sky-950">
              <BookOpen className="w-4 h-4 text-sky-700" />
              Key words in simple English
            </div>
            <dl className="space-y-2">
              {lesson.definitions!.map((d, i) => (
                <div key={i} className="text-sm leading-relaxed">
                  <dt className="inline font-semibold text-slate-900">{d.term}: </dt>
                  <dd className="inline text-slate-800">{d.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {!finished && sectionIndex === 0 && (lesson.mustKnow?.length ?? 0) > 0 && (
          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/70 p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-950">
              <Lightbulb className="w-4 h-4 text-amber-700" />
              What ECZ expects you to know
            </div>
            <ul className="space-y-1.5">
              {lesson.mustKnow!.map((k, i) => (
                <li key={i} className="text-sm text-slate-800 leading-relaxed flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>{k}</span>
                </li>
              ))}
            </ul>
            {lesson.examTip && (
              <p className="text-xs text-amber-950 leading-relaxed pt-1">
                <strong className="font-semibold">Exam tip: </strong>
                {lesson.examTip}
              </p>
            )}
          </div>
        )}

        {!finished && (
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={totalParts}
            aria-valuenow={sectionIndex + 1}
            aria-label="Lesson progress"
            className="space-y-1.5"
          >
            <div className="flex items-center justify-between gap-3 text-xs font-semibold text-slate-600">
              <span>
                Learning step {sectionIndex + 1} of {totalParts}
              </span>
              <span className="tabular-nums text-emerald-800">
                {Math.round(((sectionIndex + 1) / totalParts) * 100)}% complete
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden" aria-hidden="true">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-300"
                style={{ width: `${Math.round(((sectionIndex + 1) / totalParts) * 100)}%` }}
              />
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1" aria-label="Lesson sections">
              {lesson.sections.map((section, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goToPart(index)}
                  aria-current={index === sectionIndex ? "step" : undefined}
                  aria-label={`Go to section ${index + 1}: ${section.heading}`}
                  title={section.heading}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[11px] font-semibold transition-colors min-h-[36px] cursor-pointer ${
                    index === sectionIndex
                      ? "border-emerald-700 bg-emerald-700 text-white"
                      : index < sectionIndex
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                        : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300"
                  }`}
                >
                  <span className="tabular-nums">{index + 1}</span>
                  <span className="max-w-[150px] truncate">{section.heading}</span>
                  {index < sectionIndex && <CheckCircle2 className="h-3.5 w-3.5" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {sectionIndex === 0 && lesson.introduction && (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 space-y-2 shadow-sm">
            <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Before you begin
            </div>
            <Paragraphs text={lesson.introduction} className="text-sm text-slate-700 leading-7" />
          </div>
        )}

        {!finished && [lesson.sections[sectionIndex]].map((sec) => {
          const i = sectionIndex;
          const speakId = `lesson-section-${i}`;
          return (
            <div key={i} className="space-y-4">
            <article
              key={i}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-sm"
            >
              <h4 className="text-base font-bold text-slate-900 leading-snug">
                <span className="text-emerald-700 tabular-nums">{i + 1}.</span>{" "}
                {sec.heading}
              </h4>
              <div className="space-y-2.5">
                <Paragraphs text={sec.explanation} />
              </div>

              <LessonDiagrams
                text={`${sec.heading} ${sec.explanation} ${i === 0 ? `${lesson.title}` : ""}`}
                subjectHint={activeTopic && !customTopic.trim() ? `${activeTopic.subject} ${activeTopic.title}` : ""}
                onAsk={onAskTutorText}
              />

              {sec.example && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-2 min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wide text-amber-800">
                      Worked example
                    </div>
                    <WorkedSteps sec={sec} />
                  </div>
                </div>
              )}

              {sec.keyPoint && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-950 leading-relaxed flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold">Remember: </strong>
                    {sec.keyPoint}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onSpeakText(
                      `${sec.heading}. ${sec.explanation}`.slice(0, 1800),
                      speakId
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium min-h-[40px] cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  {speakingId === speakId ? "Playing…" : "Listen to this part"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAskTutorText(
                      `I did not understand this part of the lesson "${lesson.title}": "${sec.heading}". ${sec.explanation} Please explain it again in an even simpler way with a different example.`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium min-h-[40px] cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  I don't understand
                </button>
              </div>
            </article>

            {sec.checkQuestion && (
              <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wide text-sky-800">
                  Quick check
                </div>
                <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                  {sec.checkQuestion}
                </p>
                {showCheckAnswer ? (
                  <p className="text-sm text-sky-950 leading-relaxed rounded-xl bg-white border border-sky-200 px-3 py-2.5">
                    <strong className="font-semibold">Answer: </strong>
                    {sec.checkAnswer}
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      recordBoardInteraction("quick-check-answer-revealed", sec.heading);
                      setShowCheckAnswer(true);
                    }}
                    className="px-4 py-2 rounded-lg bg-white border border-sky-300 text-sky-900 text-xs font-semibold hover:bg-sky-100 min-h-[40px] cursor-pointer"
                  >
                    Think first, then show the answer
                  </button>
                )}
              </div>
            )}

            <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/60 p-4 space-y-3">
              <p className="text-sm font-semibold text-slate-900">
                Did you understand this part?
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => goToPart(i + 1)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold min-h-[44px] cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {i + 1 < totalParts ? "Yes, go to the next part" : "Yes, I'm ready to finish"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAskTutorText(
                      `I did not understand this part of the lesson "${lesson.title}": "${sec.heading}". ${sec.explanation} Please explain it again in an even simpler way with a different example, then ask me if I understood.`
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50 min-h-[44px] cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                  Not yet. Explain it again
                </button>
              </div>
              {i > 0 && (
                <button
                  type="button"
                  onClick={() => goToPart(i - 1)}
                  className="text-xs font-semibold text-slate-600 underline cursor-pointer"
                >
                  Go back to the previous part
                </button>
              )}
            </div>
            </div>
          );
        })}

        {finished && (
          <>

        {(lesson.mustKnow?.length ?? 0) > 0 && (
          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/70 p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-950">
              <Lightbulb className="w-4 h-4 text-amber-700" />
              What ECZ expects you to know
            </div>
            <ul className="space-y-1.5">
              {lesson.mustKnow!.map((k, i) => (
                <li key={i} className="text-sm text-slate-800 leading-relaxed flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>{k}</span>
                </li>
              ))}
            </ul>
            {lesson.examTip && (
              <p className="text-xs text-amber-950 leading-relaxed pt-1">
                <strong className="font-semibold">Exam tip: </strong>
                {lesson.examTip}
              </p>
            )}
          </div>
        )}

        {(lesson.eczExamples?.length ?? 0) > 0 && (
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-indigo-950">
              <PenLine className="w-4 h-4 text-indigo-700" />
              How ECZ asks this: practice examples
            </div>
            <p className="text-[11px] text-indigo-900">
              These are written in the ECZ exam style to practise with. They are not copied from a real paper.
            </p>
            {lesson.eczExamples!.map((ex, i) => (
              <details key={i} className="rounded-xl bg-white border border-indigo-100 px-3.5 py-3 group">
                <summary className="text-sm font-semibold text-slate-900 cursor-pointer leading-relaxed">
                  {i + 1}. {ex.question}
                </summary>
                <div className="mt-2 text-sm text-slate-800 leading-relaxed">
                  <strong className="font-semibold text-emerald-900">Model answer: </strong>
                  {ex.answer}
                </div>
              </details>
            ))}
          </div>
        )}

        {lesson.summary.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <BookOpen className="w-4 h-4 text-emerald-700" />
              Summary: remember these
            </div>
            <ul className="space-y-1.5">
              {lesson.summary.map((k, i) => (
                <li
                  key={i}
                  className="text-sm text-slate-800 leading-relaxed flex gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{k}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/60 p-5 text-center space-y-3">
          <p className="text-sm text-slate-800 leading-relaxed">
            Finished reading? Do the exercise to test what you learned. There
            are {lesson.mcq.length} multiple-choice and {lesson.written.length}{" "}
            written questions. You will see your marks after you finish.
          </p>
          <button
            type="button"
            onClick={() => {
              setPhase("exercise");
              if (typeof window !== "undefined") window.scrollTo({ top: 0 });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold min-h-[48px] cursor-pointer"
          >
            I've finished reading. Start the exercise
            <ArrowRight className="w-4 h-4" />
          </button>
          <div>
            <button
              type="button"
              onClick={() => goToPart(totalParts - 1)}
              className="text-xs font-semibold text-slate-600 underline cursor-pointer"
            >
              Go back to the last part
            </button>
          </div>
        </div>
          </>
        )}
      </div>
    );
  }

  // ---------- Exercise (answer everything, then submit) ----------
  if (phase === "exercise") {
    return (
      <div className="space-y-5">
        {backBar}
        {noticeBar}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
          <h3 className="text-base font-bold text-slate-900">
            Exercise: {lesson.title}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Answer every question on your own. You will see which answers are
            After submission, review your marks, the ideas you included and the important points you missed. Your answers are saved on this phone as you go.
          </p>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-1.5">
            <div className="text-xs font-bold text-emerald-950">ECZ answer method</div>
            <ol className="list-decimal pl-4 space-y-1 text-xs text-emerald-950 leading-relaxed">
              <li>Identify the command word and what the question is asking.</li>
              <li>Check the marks. Give enough distinct points or working steps where appropriate.</li>
              <li>Use accurate subject vocabulary and answer directly.</li>
              <li>For calculations, show the formula, substitution, working, units and final answer.</li>
            </ol>
            <p className="text-[11px] text-emerald-900">These are general exam techniques. Follow any specific instruction in the question.</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-emerald-800 tabular-nums pt-1">
            <span>Question {Math.min(exerciseIndex + 1, totalQuestions)} of {totalQuestions}</span>
            <span>Answered {answeredCount} of {totalQuestions}</span>
          </div>
          <div className="h-2 rounded-full bg-emerald-100 overflow-hidden" aria-hidden="true">
            <div className="h-full bg-emerald-600 transition-all" style={{ width: `${totalQuestions ? ((exerciseIndex + 1) / totalQuestions) * 100 : 0}%` }} />
          </div>
        </div>

        <section aria-label="Part A: multiple choice" className="space-y-3">
          <h4 className="text-sm font-bold text-slate-900">
            Part A: Multiple choice{" "}
            <span className="font-normal text-slate-500">
              (1 mark each, choose one answer)
            </span>
          </h4>
          {lesson.mcq.map((q, qi) => (
            <fieldset
              key={qi}
              hidden={exerciseIndex !== qi}
              className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3"
            >
              <legend className="sr-only">Question {qi + 1}</legend>
              <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                <span className="text-emerald-700 tabular-nums">A{qi + 1}.</span>{" "}
                {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  const selected = mcqAnswers[qi] === oi;
                  return (
                    <label
                      key={oi}
                      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm leading-snug cursor-pointer transition-colors min-h-[44px] ${
                        selected
                          ? "border-emerald-600 bg-emerald-50 text-emerald-950"
                          : "border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`mcq-${qi}`}
                        checked={selected}
                        onChange={() => {
                          setMcqAnswers((prev) => ({ ...prev, [qi]: oi }));
                          recordBoardInteraction("multiple-choice-selected", `Question A${qi + 1}`);
                          setConfirmBlank(false);
                        }}
                        className="mt-1 accent-emerald-700 shrink-0"
                      />
                      <span className="font-mono text-xs text-slate-500 mt-0.5 shrink-0">
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </section>

        <section aria-label="Part B: written answers" className="space-y-3">
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <PenLine className="w-4 h-4 text-emerald-700" />
            Part B: Written answers{" "}
            <span className="font-normal text-slate-500">
              (explain in your own words)
            </span>
          </h4>
          {lesson.written.map((w, wi) => (
            <div
              key={wi}
              hidden={exerciseIndex !== lesson.mcq.length + wi}
              className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3"
            >
              <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                <span className="text-emerald-700 tabular-nums">B{wi + 1}.</span>{" "}
                {w.question}{" "}
                <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                  [{w.maxMarks} {w.maxMarks === 1 ? "mark" : "marks"}]
                </span>
              </p>
              <label htmlFor={`written-${wi}`} className="sr-only">
                Your answer to question B{wi + 1}
              </label>
              <SymbolBar subject={activeTopic?.subject ?? tutor.subjectFocus} />
              <textarea
                id={`written-${wi}`}
                data-answer-field="true"
                value={writtenAnswers[wi] ?? ""}
                onChange={(e) => {
                  setWrittenAnswers((prev) => ({ ...prev, [wi]: e.target.value }));
                  recordBoardInteraction("written-answer-edited", `Question B${wi + 1}`);
                  setConfirmBlank(false);
                }}
                maxLength={1500}
                rows={5}
                placeholder="Write your answer here. Show your working if you calculate."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          ))}
        </section>

        {confirmBlank && blankCount > 0 && (
          <div
            role="alert"
            className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 space-y-2.5"
          >
            <p>
              You have {blankCount} unanswered{" "}
              {blankCount === 1 ? "question" : "questions"}. Submit anyway?
              Unanswered questions get 0 marks.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setConfirmBlank(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 min-h-[40px] cursor-pointer"
              >
                Keep working
              </button>
              <button
                type="button"
                onClick={() => void submitExercise()}
                className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold min-h-[40px] cursor-pointer"
              >
                Submit anyway
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={exerciseIndex === 0}
              onClick={() => setExerciseIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 min-h-[44px] cursor-pointer disabled:opacity-40"
            >
              Previous question
            </button>
            <button
              type="button"
              onClick={() => setPhase("reading")}
            className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 min-h-[44px] cursor-pointer"
          >
            Back to the lesson
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              if (exerciseIndex < totalQuestions - 1) {
                setExerciseIndex((i) => i + 1);
                return;
              }
              if (blankCount > 0) setConfirmBlank(true);
              else void submitExercise();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold min-h-[48px] cursor-pointer"
          >
            {exerciseIndex < totalQuestions - 1 ? "Save answer & next question" : "Submit for marking"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // ---------- Marking ----------
  if (phase === "marking") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-8 text-center space-y-3">
        <Loader2 className="w-7 h-7 text-emerald-700 mx-auto animate-spin" />
        <div className="text-sm font-semibold text-slate-900">
          {tutor.name} is marking your work…
        </div>
        <p className="text-xs text-slate-600">
          Reading your written answers carefully. This can take up to a minute.
        </p>
      </div>
    );
  }

  // ---------- Results ----------
  const mcqScore = lesson.mcq.filter(
    (q, i) => submittedMcq[i] === q.correctIndex
  ).length;
  const writtenMax = lesson.written.reduce((n, w) => n + w.maxMarks, 0);
  const writtenScore = writtenResults
    ? writtenResults.reduce((n, r) => n + r.score, 0)
    : 0;
  const writtenPending = writtenResults === null;
  const gotMax = lesson.mcq.length + (writtenPending ? 0 : writtenMax);
  const gotScore = mcqScore + writtenScore;
  const pct = gotMax > 0 ? Math.round((gotScore / gotMax) * 100) : 0;
  const strong = pct >= 70;
  const canAdvance = strong && !writtenPending;

  const mistakes: string[] = [
    ...lesson.mcq
      .filter((q, i) => submittedMcq[i] !== q.correctIndex)
      .map((q) => q.question),
    ...lesson.written
      .filter((w, i) => {
        const r = writtenResults?.find((x) => x.id === `w${i}`);
        return r ? r.score < r.maxMarks : false;
      })
      .map((w) => w.question),
  ];

  return (
    <div className="space-y-5">
      {backBar}
      <div
        className={`rounded-2xl border p-5 text-center space-y-2 ${
          strong
            ? "border-emerald-300 bg-gradient-to-br from-emerald-50 to-white"
            : "border-amber-300 bg-gradient-to-br from-amber-50 to-white"
        }`}
      >
        <div className="text-3xl font-bold text-slate-900 tabular-nums">
          {gotScore} / {gotMax}
          <span className="text-base text-slate-500 font-semibold"> · {pct}%</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-700 tabular-nums">
          <span>
            Multiple choice: {mcqScore} / {lesson.mcq.length}
          </span>
          <span>
            Written: {writtenPending ? "not marked yet" : `${writtenScore} / ${writtenMax}`}
          </span>
        </div>
        <div className="text-sm font-semibold text-slate-900">
          {strong
            ? "Well done! You understood this lesson. 🎉"
            : "Good effort. Read the feedback below and review the lesson."}
        </div>
      </div>

      {writtenPending && (
        <div
          role="alert"
          className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 space-y-2"
        >
          <p>
            {markError ??
              "Your written answers could not be marked yet."}{" "}
            Your multiple-choice marks are shown. Your answers are safe.
          </p>
          <button
            type="button"
            onClick={() => {
              setPhase("marking");
              void markWritten(lesson, submittedWritten).then(() =>
                setPhase("results")
              );
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold min-h-[40px] cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Try marking again
          </button>
        </div>
      )}

      <section aria-label="Multiple choice review" className="space-y-3">
        <h4 className="text-sm font-bold text-slate-900">
          Part A: Multiple choice
        </h4>
        {lesson.mcq.map((q, i) => {
          const chosen = submittedMcq[i];
          const right = chosen === q.correctIndex;
          return (
            <div
              key={i}
              className={`rounded-2xl border p-4 space-y-2 ${
                right
                  ? "border-emerald-200 bg-emerald-50/50"
                  : "border-red-200 bg-red-50/40"
              }`}
            >
              <div className="flex items-start gap-2">
                {right ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                )}
                <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                  A{i + 1}. {q.question}
                </p>
              </div>
              <p className="text-xs text-slate-700 pl-6">
                Your answer:{" "}
                <strong className="font-semibold">
                  {chosen === undefined ? "No answer" : q.options[chosen]}
                </strong>
              </p>
              {!right && (
                <p className="text-xs text-emerald-900 pl-6">
                  Correct answer:{" "}
                  <strong className="font-semibold">
                    {q.options[q.correctIndex]}
                  </strong>
                </p>
              )}
              <p className="text-xs text-slate-700 leading-relaxed pl-6">
                {q.explanation}
              </p>
            </div>
          );
        })}
      </section>

      <section aria-label="Written answers review" className="space-y-3">
        <h4 className="text-sm font-bold text-slate-900">Part B: Written answers</h4>
        {lesson.written.map((w, i) => {
          const r = writtenResults?.find((x) => x.id === `w${i}`);
          const mine = (submittedWritten[i] ?? "").trim();
          return (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5"
            >
              <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                B{i + 1}. {w.question}
              </p>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2.5 text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1">
                  Your answer
                </div>
                {mine || "No answer written."}
              </div>
              {r ? (
                <div
                  className={`rounded-xl border px-3.5 py-3 text-sm leading-relaxed space-y-2 ${
                    r.score >= r.maxMarks
                      ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                      : "border-amber-200 bg-amber-50 text-amber-950"
                  }`}
                >
                  <div className="font-bold tabular-nums">
                    {r.score} / {r.maxMarks} marks
                  </div>
                  <p>{r.feedback}</p>
                   {(r.matchedPoints?.length ?? 0) > 0 && <div><strong>What earned marks</strong><ul className="list-disc pl-5 text-xs">{r.matchedPoints!.map((v, i) => <li key={i}>{v}</li>)}</ul></div>}
                   {(r.missingPoints?.length ?? 0) > 0 && <div><strong>Important points to add next time</strong><ul className="list-disc pl-5 text-xs">{r.missingPoints!.map((v, i) => <li key={i}>{v}</li>)}</ul></div>}
                   {(r.keyTerms?.length ?? 0) > 0 && <div className="flex flex-wrap gap-1.5 text-xs"><strong>Useful subject words:</strong>{r.keyTerms!.map((v, i) => <span key={i} className="rounded-full border px-2 py-1">{v}</span>)}</div>}
                   {(r.modelAnswer || w.modelAnswer) && (
                    <p className="text-xs border-t border-black/10 pt-2">
                      <strong className="font-semibold">A good answer: </strong>
                      {r.modelAnswer || w.modelAnswer}
                    </p>
                  )}
                </div>
              ) : (
                <div className="text-xs text-slate-500">Waiting to be marked.</div>
              )}
            </div>
          );
        })}
      </section>

      {!strong && !writtenPending && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          Review the feedback and try again. The next topic unlocks when you score at least 70%, so you move on with the key ideas understood.
        </div>
      )}

      {onScanQuestion && <ScanQuestionCard onScan={onScanQuestion} tutorName={tutor.name} />}

      <div className="flex flex-wrap items-center gap-2">
        {mistakes.length > 0 && (
          <button
            type="button"
            onClick={() =>
              onAskTutorText(
                `I just finished the lesson "${lesson.title}" and lost marks on these questions: ${mistakes
                  .map((m) => `"${m}"`)
                  .join("; ")}. Please explain each one simply and step by step.`
              )
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold min-h-[44px] cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            Ask {tutor.name} about my mistakes
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            setPhase("reading");
            if (typeof window !== "undefined") window.scrollTo({ top: 0 });
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 min-h-[44px] cursor-pointer"
        >
          <BookOpen className="w-4 h-4" />
          Read the lesson again
        </button>
        <button
          type="button"
          onClick={() => {
            clearAnswers();
            setPhase("exercise");
            if (typeof window !== "undefined") window.scrollTo({ top: 0 });
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 min-h-[44px] cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          Try the exercise again
        </button>
        {canAdvance && nextPartTitle ? (
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") window.scrollTo({ top: 0 });
              void startLesson(nextPartTitle);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold min-h-[44px] cursor-pointer"
          >
            Next part: {nextPartTitle}
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : null}
        {canAdvance && (
          <button
            type="button"
            onClick={onChooseAnotherTopic}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold min-h-[44px] cursor-pointer"
          >
            {nextPartTitle ? "Choose another topic" : "Proceed to the next topic"}
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
