import { useEffect, useState } from "react";
import { PaperGuidedTutor, hasGuidedQuestions } from "./PaperGuidedTutor";
import { useWallet } from "../utils/access";
import type { LearnerProfile } from "../data/curriculum";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CloudDownload,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  ShieldCheck,
  Volume2,
  XCircle,
} from "lucide-react";
import { type GradeLevel, type QuizQuestion } from "../data/curriculum";
import {
  A_LEVEL_PAST_PAPERS,
  ECZ_SCHOOL_PAST_PAPERS,
  type EczPastPaper,
  type PastPaperNumber,
  type PastPaperQuestion,
} from "../data/eczPastPapers";

// Must match cacheName in vite.config.ts (workbox runtimeCaching).
const PAPER_CACHE_NAME = "ecz-papers";
type OfflineState = "idle" | "saving" | "saved" | "error";

// Embedded PDFs are unreliable on phones (iOS shows only page 1), so default them off.
function isSmallScreen(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(max-width: 767px)").matches
  );
}

interface PastPapersPanelProps {
  profile: LearnerProfile;
  tutorId: string;
  tutorName: string;
  defaultGrade: GradeLevel;
  wingMode?: "school" | "alevel";
  onRecordQuizAnswer: (isCorrect: boolean, questionObj?: QuizQuestion) => void;
  onSpeakText: (text: string, id: string) => void;
  speakingId: string | null;
  onAddWeakness?: (
    title: string,
    subject: string,
    prompt?: string,
    explanation?: string
  ) => void;
}

const SCHOOL_GRADE_FILTERS: Array<"All" | GradeLevel> = [
  "All",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
];

type SubjectGroup =
  | "All"
  | "Mathematics"
  | "Sciences"
  | "Chemistry"
  | "Physics"
  | "Biology"
  | "English & Civic";

const SCHOOL_SUBJECT_GROUPS: SubjectGroup[] = [
  "All",
  "Mathematics",
  "Sciences",
  "Biology",
  "English & Civic",
];

const ALEVEL_SUBJECT_GROUPS: SubjectGroup[] = [
  "All",
  "Mathematics",
  "Chemistry",
  "Physics",
  "Biology",
];

const SCHOOL_PAPER_FILTERS: Array<"All" | PastPaperNumber> = [
  "All",
  "Paper 1",
  "Paper 2",
  "Composite",
];

const ALEVEL_PAPER_FILTERS: Array<"All" | PastPaperNumber> = [
  "All",
  "Paper 1",
  "Paper 2",
];

function matchesSubjectGroup(subject: string, group: SubjectGroup): boolean {
  if (group === "All") return true;
  const s = subject.toLowerCase();
  if (group === "Mathematics") return s.includes("math");
  if (group === "Chemistry") return s.includes("chem");
  if (group === "Physics") return s.includes("phys");
  if (group === "Biology") return s.includes("bio");
  if (group === "Sciences") {
    return (
      s.includes("science") ||
      s.includes("biology") ||
      s.includes("chemistry") ||
      s.includes("physics")
    );
  }
  return (
    s.includes("english") ||
    s.includes("civic") ||
    s.includes("social") ||
    s.includes("language")
  );
}

export function PastPapersPanel({ profile, tutorId, tutorName,
  defaultGrade,
  wingMode = "school",
  onRecordQuizAnswer,
  onSpeakText,
  speakingId,
  onAddWeakness,
}: PastPapersPanelProps) {
  const [gradeFilter, setGradeFilter] = useState<"All" | GradeLevel>(
    wingMode === "alevel"
      ? "A-Level"
      : defaultGrade === "A-Level"
      ? "Grade 12"
      : defaultGrade
  );
  const [subjectFilter, setSubjectFilter] = useState<SubjectGroup>("All");
  const [exactSubjectFilter, setExactSubjectFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState<"All" | number>("All");
  const [paperFilter, setPaperFilter] = useState<"All" | PastPaperNumber>(
    "All"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState<"All" | "Practice" | "Listings">("All");
  const [selectedPaperId, setSelectedPaperId] = useState<string | null>(null);
  const [showPdfViewer, setShowPdfViewer] = useState<boolean>(() => !isSmallScreen());
  const [offlineStates, setOfflineStates] = useState<Record<string, OfflineState>>({});
  const [revealedGuides, setRevealedGuides] = useState<Record<string, boolean>>(
    {}
  );
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [flaggedWeaknessKeys, setFlaggedWeaknessKeys] = useState<
    Record<string, boolean>
  >({});
  const { wallet, loading: walletLoading } = useWallet();

  const allPapers =
    wingMode === "alevel" ? A_LEVEL_PAST_PAPERS : ECZ_SCHOOL_PAST_PAPERS;

  const availableYears = Array.from(
    new Set(allPapers.map((paper) => paper.year))
  ).sort((a, b) => b - a);
  const availableSubjects = Array.from(
    new Set(allPapers.map((paper) => paper.subject))
  ).sort((a, b) => a.localeCompare(b));

  // Newest year first; inside a year, Paper 1 comes before Paper 2, real papers before practice ones.
  const paperRank = (n: string) => (n === "Paper 1" ? 1 : n === "Paper 2" ? 2 : 3);
  const filteredPapers = allPapers
    .filter((paper) => {
    if (
      wingMode === "school" &&
      gradeFilter !== "All" &&
      paper.grade !== gradeFilter
    ) {
      return false;
    }
    if (!matchesSubjectGroup(paper.subject, subjectFilter)) return false;
    if (exactSubjectFilter !== "All" && paper.subject !== exactSubjectFilter) return false;
    if (yearFilter !== "All" && paper.year !== yearFilter) return false;
    if (paperFilter !== "All" && paper.paperNumber !== paperFilter) return false;
    if (sourceFilter === "Practice" && paper.questions.length === 0) return false;
    if (sourceFilter === "Listings" && paper.questions.length > 0) return false;
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      const searchable = [paper.title, paper.subject, paper.paperCode, paper.grade, paper.year.toString(), paper.paperNumber].join(" ").toLowerCase();
      if (!searchable.includes(query)) return false;
    }
    return true;
  })
    .slice()
    .sort(
      (a, b) =>
        b.year - a.year ||
        Number(b.verified) - Number(a.verified) ||
        paperRank(a.paperNumber) - paperRank(b.paperNumber) ||
        a.title.localeCompare(b.title)
    );

  const activePaper: EczPastPaper | null =
    allPapers.find((p) => p.id === selectedPaperId) ?? null;

  const activePdfUrl = activePaper?.pdfUrl;
  const activePaperId = activePaper?.id;

  // Check whether the open paper is already saved on this device.
  useEffect(() => {
    if (!activePdfUrl || !activePaperId || typeof caches === "undefined") return;
    let cancelled = false;
    caches
      .open(PAPER_CACHE_NAME)
      .then((cache) => cache.match(activePdfUrl))
      .then((hit) => {
        if (!cancelled && hit) {
          setOfflineStates((prev) => ({ ...prev, [activePaperId]: "saved" }));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [activePdfUrl, activePaperId]);

  const savePaperOffline = async (paperId: string, url: string) => {
    if (typeof caches === "undefined") {
      setOfflineStates((prev) => ({ ...prev, [paperId]: "error" }));
      return;
    }
    setOfflineStates((prev) => ({ ...prev, [paperId]: "saving" }));
    try {
      const res = await fetch(url);
      const type = res.headers.get("content-type") ?? "";
      if (!res.ok || !type.includes("pdf")) throw new Error("Not a PDF");
      const cache = await caches.open(PAPER_CACHE_NAME);
      await cache.put(url, res);
      setOfflineStates((prev) => ({ ...prev, [paperId]: "saved" }));
    } catch {
      setOfflineStates((prev) => ({ ...prev, [paperId]: "error" }));
    }
  };

  const toggleGuide = (key: string) => {
    setRevealedGuides((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleMcqPick = (
    key: string,
    optIdx: number,
    question: PastPaperQuestion
  ) => {
    if (mcqAnswers[key] !== undefined) return;
    setMcqAnswers((prev) => ({ ...prev, [key]: optIdx }));
    if (typeof question.correctIndex === "number") {
      const isCorrect = optIdx === question.correctIndex;
      onRecordQuizAnswer(isCorrect, {
        question: question.prompt,
        options: question.options || [],
        correctIndex: question.correctIndex,
        explanation: question.markingGuide.join(". "),
      });
    }
  };

  const handleResetFilters = () => {
    setGradeFilter(wingMode === "alevel" ? "A-Level" : "All");
    setSubjectFilter("All");
    setExactSubjectFilter("All");
    setYearFilter("All");
    setPaperFilter("All");
    setSearchQuery("");
    setSourceFilter("All");
  };

  if (activePaper) {
    return (
      <div className="space-y-5">
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              setSelectedPaperId(null);
              setShowPdfViewer(false);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Past Papers
          </button>

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {activePaper.verified ? "ECZ-authenticated copy" : activePaper.questions.length > 0 ? "Kasukulu practice paper" : "Unverified listing"}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {activePaper.year}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activePaper.grade}</span>
                <span aria-hidden="true">·</span>
                <span>{activePaper.paperNumber}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{activePaper.paperCode}</span>
                {activePaper.totalMarks > 0 && (
                  <span aria-hidden="true">·</span>
                )}
                {activePaper.totalMarks > 0 && (
                  <span className="font-mono tabular-nums">
                    {activePaper.totalMarks} marks
                  </span>
                )}
              </div>
              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                {activePaper.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {activePaper.sourceLabel}{activePaper.durationMinutes > 0 ? ` · ${activePaper.durationMinutes} min` : ""}
              </p>
            </div>

            {activePaper.pdfUrl && !hasGuidedQuestions(activePaper.id) && (
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowPdfViewer((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    showPdfViewer
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  {showPdfViewer ? "Hide Paper PDF" : "View Paper PDF"}
                </button>
                <a
                  href={activePaper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Full PDF
                </a>
                <button
                  type="button"
                  disabled={offlineStates[activePaper.id] === "saving"}
                  onClick={() =>
                    void savePaperOffline(activePaper.id, activePaper.pdfUrl as string)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
                >
                  <CloudDownload className="w-3.5 h-3.5" />
                  {offlineStates[activePaper.id] === "saved"
                    ? "Saved offline ✓"
                    : offlineStates[activePaper.id] === "saving"
                    ? "Saving…"
                    : offlineStates[activePaper.id] === "error"
                    ? "Couldn't save, retry"
                    : "Save for offline"}
                </button>
                <a
                  href={activePaper.pdfUrl}
                  download={`${activePaper.id}.pdf`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
              </div>
            )}
          </div>
        </div>

        {showPdfViewer && activePaper.pdfUrl && !hasGuidedQuestions(activePaper.id) && (
          <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-100 shadow-xs">
            <div className="px-4 py-2.5 bg-slate-900 text-slate-100 flex items-center justify-between text-xs">
              <span className="font-medium">
                {activePaper.paperCode} ({activePaper.year}) — Original Past Paper PDF
              </span>
              <span className="font-mono text-[11px] text-slate-300">
                {activePaper.durationMinutes > 0 ? `${activePaper.durationMinutes} min · ` : ""}{activePaper.totalMarks > 0 ? `${activePaper.totalMarks} marks` : ""}
              </span>
            </div>
            <iframe
              src={`${activePaper.pdfUrl}#view=FitH`}
              title={`${activePaper.title} PDF`}
              className="w-full h-[70vh] sm:h-[860px] bg-white"
            />
            <div className="px-4 py-2.5 bg-white border-t border-slate-200 text-[11px] text-slate-600">
              Not showing on your phone?{" "}
              <a
                href={activePaper.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-800 underline"
              >
                Open the PDF in a new tab
              </a>
              .
            </div>
          </div>
        )}

        {hasGuidedQuestions(activePaper.id) && (
          walletLoading ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">Checking your subject package…</div>
          ) : wallet && (
            (wallet.subjects[activePaper.subject] ?? 0) > Date.now() ||
            (wallet.access?.all ?? 0) > Date.now() ||
            (wallet.access?.papers ?? 0) > Date.now()
          ) ? (
            <PaperGuidedTutor
              paperId={activePaper.id}
              profile={profile}
              tutorId={tutorId}
              tutorName={tutorName}
            />
          ) : (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 space-y-2">
              <div className="flex items-center gap-2 text-amber-900 font-bold"><ShieldCheck className="w-5 h-5" /> Tutor-guided practice is a paid feature</div>
              <p className="text-sm text-amber-950">Work through each question step by step with {tutorName}. An active package for <strong>{activePaper.subject}</strong> unlocks the tutor and guided explanations.</p>
              <button type="button" onClick={() => window.dispatchEvent(new Event("kasukulu:open-store"))} className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white">View packages</button>
              {!wallet && <p className="text-xs text-amber-900">We couldn't verify your package. Check your connection and refresh your packages.</p>}
            </div>
          )
        )}

        <div className="space-y-4">
          {activePaper.questions.map((q, idx) => {
            const qKey = `${activePaper.id}-${idx}`;
            const guideOpen = Boolean(revealedGuides[qKey]);
            const chosen = mcqAnswers[qKey];
            const answered = chosen !== undefined;
            const isCorrect =
              typeof q.correctIndex === "number" && chosen === q.correctIndex;
            const speakKey = `paper-guide-${qKey}`;

            return (
              <div
                key={qKey}
                className="rounded-xl border border-slate-200 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-800">
                      {q.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      [{q.marks} {q.marks === 1 ? "mark" : "marks"}]
                    </span>
                  </div>
                  {answered && typeof q.correctIndex === "number" && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        isCorrect ? "text-emerald-700" : "text-amber-800"
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Correct
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />
                          Review Guide
                        </>
                      )}
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-900 leading-relaxed">
                  {q.prompt}
                </p>

                {q.type === "mcq" && q.options && q.options.length > 0 && (
                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isRightOpt = q.correctIndex === optIdx;
                      let style =
                        "border-slate-200 bg-white text-slate-700 hover:border-slate-300";
                      if (answered) {
                        if (isRightOpt) {
                          style =
                            "border-emerald-600 bg-emerald-50 text-emerald-950 font-medium";
                        } else if (isSelected) {
                          style = "border-red-400 bg-red-50 text-red-900";
                        } else {
                          style =
                            "border-slate-200 bg-slate-50 text-slate-500";
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={answered}
                          onClick={() => handleMcqPick(qKey, optIdx, q)}
                          className={`w-full text-left px-3.5 py-2 rounded-lg border text-xs transition-colors flex items-center gap-2.5 ${style}`}
                        >
                          <span className="font-mono text-xs opacity-70 shrink-0">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {guideOpen && q.markingGuide.length > 0 && (
                  <div className="rounded-lg bg-slate-900 text-slate-50 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-emerald-300">
                        Kasukulu Suggested Guide
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onSpeakText(
                            `${q.number}. ${q.markingGuide.join(". ")}`,
                            speakKey
                          )
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-200 hover:text-emerald-300 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        {speakingId === speakKey ? "Stop audio" : "Listen"}
                      </button>
                    </div>
                    <ol className="space-y-1.5 font-mono text-xs text-slate-100 leading-relaxed">
                      {q.markingGuide.map((line, sIdx) => (
                        <li key={sIdx}>{line}</li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <button
                    type="button"
                    onClick={() => toggleGuide(qKey)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {guideOpen ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Hide Guide
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Marking Guide
                      </>
                    )}
                  </button>

                  {onAddWeakness && (
                    <button
                      type="button"
                      onClick={() => {
                        onAddWeakness(
                          `${activePaper.subject}: ${activePaper.paperCode} ${q.number}`,
                          activePaper.subject,
                          q.prompt,
                          q.markingGuide.join(". ") || "Flagged from ECZ Past Paper for targeted revision."
                        );
                        setFlaggedWeaknessKeys((prev) => ({ ...prev, [qKey]: true }));
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 hover:text-amber-900 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                      {flaggedWeaknessKeys[qKey] ? "Saved in Weaknesses" : "Save to Weaknesses"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
        <strong>Copyright & authenticity:</strong> ECZ papers remain the property of their rights holder. Kasukulu does not reproduce third-party scans or claim that an unverified listing is an official ECZ release. Use authorised copies; Kasukulu-written practice questions are clearly labelled.
      </div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            {wingMode === "alevel"
              ? "A-Level Past Papers & Practice"
              : "ECZ Past Papers & Practice"}
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            {wingMode === "alevel"
              ? "Browse paper listings and Kasukulu practice. Check the source and rights status before relying on or sharing any document."
              : "Browse past-paper listings and original Kasukulu practice. A listing is not proof of ECZ authentication or permission to reproduce a paper."}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 shrink-0">
          <ShieldCheck className="w-4 h-4" />
          {filteredPapers.length}{" "}
          {filteredPapers.length === 1 ? "result" : "results"}
        </span>
      </div>

      {/* Search and source filters */}
      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-2">
        <label className="relative block">
          <span className="sr-only">Search past papers</span>
          <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search subject, year, paper code or title…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600"
          />
        </label>
        <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1" aria-label="Paper source filter">
          {([["All", "All"], ["Practice", "Practice"], ["Listings", "Unverified listings"]] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setSourceFilter(value)}
              aria-pressed={sourceFilter === value}
              className={`rounded-lg px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${sourceFilter === value ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:bg-white/70"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Subject directory: each card opens that subject\x27s archive view. */}
      <section className="space-y-2" aria-labelledby="past-paper-subject-directory">
        <div className="flex items-center justify-between gap-2">
          <h3 id="past-paper-subject-directory" className="text-sm font-semibold text-slate-900">Browse by subject</h3>
          {exactSubjectFilter !== "All" && (
            <button type="button" onClick={() => setExactSubjectFilter("All")} className="text-xs font-medium text-emerald-800 hover:underline">Show all subjects</button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {availableSubjects.map((subject) => {
            const subjectPapers = allPapers.filter((paper) => paper.subject === subject);
            const practiceCount = subjectPapers.filter((paper) => paper.questions.length > 0).length;
            const listingCount = subjectPapers.filter((paper) => paper.questions.length === 0).length;
            const selected = exactSubjectFilter === subject;
            return (
              <button key={subject} type="button" onClick={() => { setSubjectFilter("All"); setExactSubjectFilter(subject); setSearchQuery(""); setYearFilter("All"); setPaperFilter("All"); setSourceFilter("All"); }} aria-pressed={selected}
                className={"rounded-xl border p-3 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600/30 " + (selected ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50")}>
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900">{subject}</span>
                  <span className="text-xs font-mono text-slate-500">{subjectPapers.length} papers</span>
                </span>
                <span className="mt-2 flex flex-wrap gap-1.5">
                  {practiceCount > 0 && <span className="rounded-md bg-emerald-100 px-2 py-1 text-[10px] font-medium text-emerald-800">{practiceCount} practice {practiceCount === 1 ? "paper" : "papers"}</span>}
                  {listingCount > 0 && <span className="rounded-md bg-amber-100 px-2 py-1 text-[10px] font-medium text-amber-900">{listingCount} unverified {listingCount === 1 ? "listing" : "listings"}</span>}
                  {subjectPapers.some((paper) => Boolean(paper.pdfUrl)) && <span className="rounded-md bg-sky-100 px-2 py-1 text-[10px] font-medium text-sky-800">PDF link available</span>}
                </span>
                <span className="mt-2 block text-[11px] font-medium text-emerald-800">Open {subject} archive →</span>
              </button>
            );
          })}
        </div>
      </section>
      {exactSubjectFilter !== "All" && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2.5">
          <p className="text-xs font-semibold text-emerald-950">{exactSubjectFilter} archive</p>
          <p className="mt-0.5 text-[11px] text-emerald-900">Showing this subject\x27s papers for the selected grade, year and paper filters. Practice content is written by Kasukulu; unverified listings are metadata only unless an authorised document link is explicitly provided.</p>
        </div>
      )}

      {/* Filters: Grade, Subject, Year, Paper */}
      <div className="space-y-2">
        {wingMode === "school" && (
          <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl overflow-x-auto no-scrollbar">
            {SCHOOL_GRADE_FILTERS.map((grade) => {
              const active = gradeFilter === grade;
              return (
                <button
                  key={grade}
                  type="button"
                  onClick={() => setGradeFilter(grade)}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-emerald-700 text-white shadow-xs font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
                  }`}
                >
                  {grade}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl overflow-x-auto no-scrollbar">
          {(wingMode === "alevel"
            ? ALEVEL_SUBJECT_GROUPS
            : SCHOOL_SUBJECT_GROUPS
          ).map((group) => {
            const active = subjectFilter === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setSubjectFilter(group)}
                className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? wingMode === "alevel"
                      ? "bg-slate-900 text-amber-300 shadow-xs font-semibold"
                      : "bg-slate-900 text-white shadow-xs font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <label className="block">
            <span className="sr-only">Filter by exact subject</span>
            <select
              value={exactSubjectFilter}
              onChange={(event) => setExactSubjectFilter(event.target.value)}
              aria-label="Filter by exact subject"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600"
            >
              <option value="All">All exact subjects</option>
              {availableSubjects.map((subject) => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </label>
          <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setYearFilter("All")}
              className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                yearFilter === "All"
                  ? "bg-white text-slate-900 shadow-xs font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
              }`}
            >
              All Years
            </button>
            {availableYears.map((yr) => {
              const active = yearFilter === yr;
              return (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setYearFilter(yr)}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-mono font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? "bg-white text-slate-900 shadow-xs font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
                  }`}
                >
                  {yr}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl overflow-x-auto no-scrollbar">
            {(wingMode === "alevel"
              ? ALEVEL_PAPER_FILTERS
              : SCHOOL_PAPER_FILTERS
            ).map((pType) => {
              const active = paperFilter === pType;
              return (
                <button
                  key={pType}
                  type="button"
                  onClick={() => setPaperFilter(pType)}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-white text-slate-900 shadow-xs font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
                  }`}
                >
                  {pType === "All" ? "All Papers" : pType}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filteredPapers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center space-y-2.5">
          <FileText className="w-6 h-6 text-slate-400 mx-auto" />
          <h3 className="text-sm font-semibold text-slate-900">
            No paper here yet
          </h3>
          <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            No paper matches your search and selected filters. Try a different keyword or reset the filters.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-medium hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {filteredPapers.map((paper) => (
            <button
              key={paper.id}
              type="button"
              onClick={() => {
                setSelectedPaperId(paper.id);
                setShowPdfViewer(!isSmallScreen());
              }}
              className="w-full text-left py-3.5 px-3 hover:bg-slate-50 transition-colors flex items-start justify-between gap-3 cursor-pointer"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                  <span className="font-mono font-medium text-slate-700 tabular-nums">
                    {paper.year}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{paper.grade}</span>
                  <span aria-hidden="true">·</span>
                  <span>{paper.subject}</span>
                  <span aria-hidden="true">·</span>
                  <span>{paper.paperNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{paper.paperCode}</span>
                  {paper.pdfUrl && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-700 font-medium">
                        PDF Available
                      </span>
                    </>
                  )}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900">
                  {paper.title}
                </div>
                <div className="mt-1 text-xs text-slate-500 tabular-nums">
                  {paper.verified ? "ECZ-authenticated copy" : paper.questions.length > 0 ? `${paper.questions.length} Kasukulu practice questions` : "Unverified listing · no paper file hosted"}
                  <span aria-hidden="true"> · </span>
                  {paper.durationMinutes > 0 ? `${paper.durationMinutes} min paper` : "Open the PDF"}
                  {paper.totalMarks > 0 ? ` · ${paper.totalMarks} marks total` : ""}
                </div>
              </div>
              <FileText className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
