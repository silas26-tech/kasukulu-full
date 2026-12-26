import { useMemo, useState } from "react";
import { gradeLabel } from "../data/curriculum";
import { KASUKULU_FREE_TRIAL } from "../data/payments";
import { ArrowLeft, ArrowRight, BookOpen, Search } from "lucide-react";
import { describeResume, getResume } from "../utils/resume";
import { ZAMBIAN_LANGS, getZLang, setZLang } from "../utils/zlang";
import { diagramsFor } from "../data/diagramLibrary";
import { getPracticalGradeInfo } from "../data/practicalCurriculumMap";
import { PracticalSubjectResources } from "./PracticalSubjectResources";
import { useWallet } from "../utils/access";
import { buildMonthlyStudyPlan, getUnlockedTopicIdsThroughStage } from "../data/monthlyStudyPlan";
import { CBC_PATHWAYS, CBC_SUBJECTS, getCbcSubjectsForPathway, type CbcPathway } from "../data/cbcCurriculum";
import {
  ECZ_TOPICS,
  CBC_FORM_TOPICS,
  ZAMBIAN_SUBJECTS_BY_GRADE,
  type GradeLevel,
  formForGrade,
  type SyllabusTopic,
} from "../data/curriculum";

interface SubjectsPanelProps {
  defaultGrade: GradeLevel;
  activeTopicId?: string | null;
  onSelectTopic: (topic: SyllabusTopic) => void;
  onStartCustomSubjectTopic: (
    subject: string,
    grade: GradeLevel,
    customTopicTitle: string
  ) => void;
}

type LevelName = "All" | "Primary" | "Secondary" | "A-Level";
const LEVEL_OPTIONS: LevelName[] = ["All", "Primary", "Secondary", "A-Level"];
const LEVEL_GRADES: Record<Exclude<LevelName, "All">, GradeLevel[]> = {
  Primary: ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7"],
  Secondary: ["Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"],
  "A-Level": ["A-Level"],
};
function levelOfGrade(g: "All" | GradeLevel): LevelName {
  if (g === "All") return "All";
  if (g === "A-Level") return "A-Level";
  return Number(g.replace("Grade ", "")) <= 7 ? "Primary" : "Secondary";
}

function normalizeGradeSubjectName(raw: string): string {
  if (raw.startsWith("Zambian Languages")) return "Zambian Languages";
  if (raw === "Chemistry / Science") return "Chemistry";
  return raw;
}

function getCanonicalTopicSubject(topic: SyllabusTopic): string {
  if (topic.grade === "A-Level") {
    if (
      topic.subject === "Pure Mathematics" ||
      topic.subject === "Mathematics (Mechanics)" ||
      topic.subject === "Mathematics (Statistics)"
    ) {
      return "A-Level Mathematics (9709)";
    }
    if (topic.subject === "Further Mathematics") {
      return "A-Level Further Mathematics (9231)";
    }
    if (topic.subject === "Chemistry") {
      return "A-Level Chemistry (9701)";
    }
    if (topic.subject === "Physics") {
      return "A-Level Physics (9702)";
    }
    if (topic.subject === "Biology") {
      return "A-Level Biology (9700)";
    }
    if (topic.subject === "Economics") {
      return "A-Level Economics (9708)";
    }
    if (topic.subject === "Accounting") {
      return "A-Level Accounting (9706)";
    }
    if (topic.subject === "Computer Science") {
      return "A-Level Computer Science (9618)";
    }
  }
  return normalizeGradeSubjectName(topic.subject);
}

interface SubjectEntry {
  name: string;
  topics: SyllabusTopic[];
  grades: GradeLevel[];
  hasExactGradeMatch: boolean;
  auditStatus?: "scope-checked" | "pending" | "not-added";
}

function matchesSearch(topic: SyllabusTopic, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    topic.title.toLowerCase().includes(q) ||
    topic.subject.toLowerCase().includes(q) ||
    getCanonicalTopicSubject(topic).toLowerCase().includes(q) ||
    topic.summary.toLowerCase().includes(q) ||
    topic.keyTerms.some((term) => term.toLowerCase().includes(q))
  );
}

export function SubjectsPanel({
  defaultGrade,
  activeTopicId,
  onSelectTopic,
  onStartCustomSubjectTopic,
}: SubjectsPanelProps) {
  const [gradeFilter, setGradeFilter] = useState<"All" | GradeLevel>(
    defaultGrade
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [levelTab, setLevelTab] = useState<LevelName>(levelOfGrade(defaultGrade));
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [subjectGradeSubFilter, setSubjectGradeSubFilter] = useState<
    "All" | GradeLevel
  >("All");
  const [customTopicTitle, setCustomTopicTitle] = useState("");
  const [zLangChoice, setZLangChoice] = useState<string>(() => getZLang());
  const [selectedPathway, setSelectedPathway] = useState<CbcPathway | "All pathways">("All pathways");
  const { wallet } = useWallet();

  const subjectEntries = useMemo<SubjectEntry[]>(() => {
    const trimmedQuery = searchQuery.trim().toLowerCase();
    const isCbcGrade = gradeFilter === "Grade 8" || gradeFilter === "Grade 9" || gradeFilter === "Grade 10" || gradeFilter === "Grade 11";

    if (gradeFilter === "All") {
      const approvedCbcSubjects = new Set(
        CBC_SUBJECTS
          .filter((subject) => subject.topicAuditStatus === "scope-checked")
          .flatMap((subject) => subject.topicSubjects ?? [subject.name])
      );
      const approvedCbcTopicIds = new Set(
        CBC_FORM_TOPICS
          .filter((topic) => approvedCbcSubjects.has(topic.subject))
          .map((topic) => topic.id)
      );
      const grouped = new Map<string, SyllabusTopic[]>();
      for (const topic of ECZ_TOPICS) {
        const isCbcTopicGrade = topic.grade === "Grade 8" || topic.grade === "Grade 9" || topic.grade === "Grade 10" || topic.grade === "Grade 11";
        if (isCbcTopicGrade && !approvedCbcTopicIds.has(topic.id)) continue;
        const key = getCanonicalTopicSubject(topic);
        const list = grouped.get(key) ?? [];
        list.push(topic);
        grouped.set(key, list);
      }

      const entries: SubjectEntry[] = [];
      for (const [name, allTopics] of grouped.entries()) {
        const nameMatches =
          !trimmedQuery || name.toLowerCase().includes(trimmedQuery);
        const matchingTopics = nameMatches
          ? allTopics
          : allTopics.filter((t) => matchesSearch(t, trimmedQuery));

        if (matchingTopics.length === 0) continue;

        const grades = Array.from(
          new Set(allTopics.map((t) => t.grade))
        ) as GradeLevel[];

        entries.push({
          name,
          topics: matchingTopics,
          grades,
          hasExactGradeMatch: true,
        });
      }
      return entries;
    }

    if (isCbcGrade) {
      const pathwaySubjects = selectedPathway === "All pathways"
        ? CBC_SUBJECTS
        : getCbcSubjectsForPathway(selectedPathway);
      const entries: SubjectEntry[] = [];

      for (const subject of pathwaySubjects) {
        // Only show topic records after their headings and Form placement have been
        // checked against the official CDC scope and sequence.
        const approvedTopicSubjects = subject.topicAuditStatus === "scope-checked"
          ? (subject.topicSubjects ?? [subject.name])
          : [];
        const exactTopics = CBC_FORM_TOPICS.filter(
          (topic) => topic.grade === gradeFilter && approvedTopicSubjects.includes(topic.subject)
        );
        const nameMatches = !trimmedQuery || subject.name.toLowerCase().includes(trimmedQuery);
        const matchingTopics = nameMatches
          ? exactTopics
          : exactTopics.filter((topic) => matchesSearch(topic, trimmedQuery));

        if (trimmedQuery && !nameMatches && matchingTopics.length === 0) continue;

        entries.push({
          name: subject.name,
          topics: matchingTopics,
          grades: [gradeFilter],
          hasExactGradeMatch: exactTopics.length > 0,
          auditStatus: subject.topicAuditStatus,
        });
      }

      return entries;
    }

    const rawSubjects = ZAMBIAN_SUBJECTS_BY_GRADE[gradeFilter] ?? [];
    const seenNames = new Set<string>();
    const orderedSubjectNames: string[] = [];
    for (const raw of rawSubjects) {
      const normalized = normalizeGradeSubjectName(raw);
      if (!seenNames.has(normalized)) {
        seenNames.add(normalized);
        orderedSubjectNames.push(normalized);
      }
    }

    const entries: SubjectEntry[] = [];
    for (const subjectName of orderedSubjectNames) {
      const exactTopics = ECZ_TOPICS.filter(
        (t) =>
          t.grade === gradeFilter &&
          getCanonicalTopicSubject(t) === subjectName
      );

      const fallbackTopics =
        exactTopics.length > 0
          ? exactTopics
          : ECZ_TOPICS.filter(
              (t) =>
                (gradeFilter === "A-Level"
                  ? t.grade === "A-Level"
                  : t.grade !== "A-Level") &&
                getCanonicalTopicSubject(t) === subjectName
            );

      if (fallbackTopics.length === 0) {
        // Keep the subject discoverable even while its detailed syllabus topics are being added.
        if (isCbcGrade) {
          const nameMatches = !trimmedQuery || subjectName.toLowerCase().includes(trimmedQuery);
          if (nameMatches) entries.push({ name: subjectName, topics: [], grades: [gradeFilter], hasExactGradeMatch: false });
        }
        continue;
      }

      const nameMatches =
        !trimmedQuery || subjectName.toLowerCase().includes(trimmedQuery);
      const matchingTopics = nameMatches
        ? fallbackTopics
        : fallbackTopics.filter((t) => matchesSearch(t, trimmedQuery));

      if (matchingTopics.length === 0) continue;

      const grades = Array.from(
        new Set(fallbackTopics.map((t) => t.grade))
      ) as GradeLevel[];

      entries.push({
        name: subjectName,
        topics: matchingTopics,
        grades,
        hasExactGradeMatch: exactTopics.length > 0,
      });
    }

    return entries;
  }, [gradeFilter, searchQuery, selectedPathway]);

  const activeSubjectEntry = useMemo(
    () => subjectEntries.find((s) => s.name === selectedSubject) ?? null,
    [selectedSubject, subjectEntries]
  );

  const visibleSubjectTopics = useMemo(() => {
    if (!activeSubjectEntry) return [];
    if (subjectGradeSubFilter === "All") {
      return activeSubjectEntry.topics;
    }
    const filtered = activeSubjectEntry.topics.filter(
      (t) => t.grade === subjectGradeSubFilter
    );
    return filtered.length > 0 ? filtered : activeSubjectEntry.topics;
  }, [activeSubjectEntry, subjectGradeSubFilter]);

  const scheduleTopics = useMemo(() => {
    const targetGrade = subjectGradeSubFilter !== "All"
      ? subjectGradeSubFilter
      : activeSubjectEntry?.grades.includes(defaultGrade)
        ? defaultGrade
        : visibleSubjectTopics[0]?.grade;
    const first = visibleSubjectTopics.find((topic) => topic.grade === targetGrade) ?? visibleSubjectTopics[0];
    return first ? ECZ_TOPICS.filter((topic) => topic.grade === first.grade && topic.subject === first.subject) : [];
  }, [visibleSubjectTopics, subjectGradeSubFilter, activeSubjectEntry, defaultGrade]);
  const scheduleSubject = scheduleTopics[0]?.subject ?? activeSubjectEntry?.name ?? "";
  const scheduleGrade = scheduleTopics[0]?.grade ?? (activeSubjectEntry?.grades.includes(defaultGrade) ? defaultGrade : activeSubjectEntry?.grades[0]);
  const currentStageIndex = scheduleSubject ? wallet?.subjectStages?.[scheduleSubject] ?? 0 : 0;
  const packageExpiry = scheduleSubject ? Math.max(wallet?.subjects?.[scheduleSubject] ?? 0, wallet?.access?.all ?? 0) : 0;
  const gradeMatchesPackage = !scheduleSubject || !wallet?.subjectGrades?.[scheduleSubject] || wallet.subjectGrades[scheduleSubject] === scheduleGrade;
  const hasSubjectPackage = KASUKULU_FREE_TRIAL || (packageExpiry > Date.now() && gradeMatchesPackage);
  const monthlyStages = useMemo(() => buildMonthlyStudyPlan(scheduleTopics), [scheduleTopics]);
  const totalVisibleTopics = useMemo(
    () => subjectEntries.reduce((sum, entry) => sum + entry.topics.length, 0),
    [subjectEntries]
  );

  const handleSelectSubject = (subjectName: string) => {
    setSelectedSubject(subjectName);
    setSubjectGradeSubFilter("All");
    setCustomTopicTitle("");
  };

  const handleGradeFilterChange = (nextGrade: "All" | GradeLevel) => {
    setGradeFilter(nextGrade);
    setLevelTab(levelOfGrade(nextGrade));
    setSelectedSubject(null);
    setSubjectGradeSubFilter("All");
    if (nextGrade === "All" || nextGrade === "A-Level" || (nextGrade !== "Grade 8" && nextGrade !== "Grade 9" && nextGrade !== "Grade 10" && nextGrade !== "Grade 11")) {
      setSelectedPathway("All pathways");
    }
  };

  const resolveCustomTargetGrade = (): GradeLevel => {
    if (gradeFilter !== "All") return gradeFilter;
    if (
      activeSubjectEntry &&
      activeSubjectEntry.grades.includes("A-Level") &&
      activeSubjectEntry.grades.length === 1
    ) {
      return "A-Level";
    }
    if (subjectGradeSubFilter !== "All") return subjectGradeSubFilter;
    if (activeSubjectEntry?.grades.includes(defaultGrade)) return defaultGrade;
    return activeSubjectEntry?.grades[0] ?? defaultGrade;
  };

  if (activeSubjectEntry) {
    const showGradeSubFilter =
      gradeFilter === "All" && activeSubjectEntry.grades.length > 1;
    const customTargetGrade = resolveCustomTargetGrade();

    return (
      <div className="space-y-6">
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              setSelectedSubject(null);
              setSubjectGradeSubFilter("All");
              setCustomTopicTitle("");
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to My Classroom
          </button>

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                <span>
                  {gradeFilter === "All"
                    ? activeSubjectEntry.grades.map(gradeLabel).join(" · ")
                    : activeSubjectEntry.topics.length === 0 || activeSubjectEntry.hasExactGradeMatch
                    ? gradeLabel(gradeFilter)
                    : `${gradeLabel(gradeFilter)} · Related ${activeSubjectEntry.grades.map(gradeLabel).join(", ")} topics`}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-medium text-emerald-700">
                  {visibleSubjectTopics.length}{" "}
                  {visibleSubjectTopics.length === 1 ? "topic" : "topics"}
                </span>
              </div>
              <h2 className="mt-1 text-xl font-semibold text-slate-900">
                {activeSubjectEntry.name}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Choose any topic below to start studying it with worked notes
                and practice questions.
              </p>
            </div>
          </div>

          {activeSubjectEntry.name === "Zambian Languages" && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5">
              <div className="text-sm font-bold text-emerald-900">Which Zambian language do you study?</div>
              <p className="text-xs text-emerald-800/90 mt-0.5">Choose one. Your tutor will teach you in it.</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ZAMBIAN_LANGS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => {
                      setZLang(l);
                      setZLangChoice(l);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                      zLangChoice === l
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "bg-white border-emerald-300 text-emerald-800 hover:bg-emerald-100"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Filter topics in ${activeSubjectEntry.name}...`}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
            />
          </div>

          {showGradeSubFilter && (
            <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setSubjectGradeSubFilter("All")}
                className={`py-1.5 px-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subjectGradeSubFilter === "All"
                    ? "bg-white text-slate-900 shadow-xs font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                All Grades
              </button>
              {activeSubjectEntry.grades.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setSubjectGradeSubFilter(g)}
                  className={`py-1.5 px-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    subjectGradeSubFilter === g
                      ? "bg-white text-slate-900 shadow-xs font-semibold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {gradeLabel(g)}
                </button>
              ))}
            </div>
          )}
        </div>

        {scheduleTopics.length > 0 && (
          <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-emerald-800">Kasukulu term learning plan</div>
                <h3 className="mt-1 text-sm font-bold text-slate-900">{hasSubjectPackage ? `Term ${monthlyStages[currentStageIndex]?.term} · Month ${monthlyStages[currentStageIndex]?.month}` : "Monthly learning stages"}</h3>
                <p className="mt-1 text-xs text-slate-600">Topics stay in syllabus order. Each month opens the next part of the subject.</p>
              </div>
              <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-emerald-800 border border-emerald-200">{KASUKULU_FREE_TRIAL ? "Free trial · all topics open" : hasSubjectPackage ? "Package active" : "Package required"}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {monthlyStages.map((stage, index) => {
                const opened = KASUKULU_FREE_TRIAL || (hasSubjectPackage && index <= currentStageIndex);
                const current = !KASUKULU_FREE_TRIAL && hasSubjectPackage && index === currentStageIndex;
                return <div key={stage.stage} className={`rounded-xl border p-2.5 ${current ? "border-emerald-600 bg-white" : opened ? "border-emerald-200 bg-emerald-100/70" : "border-slate-200 bg-white/70"}`}>
                  <div className="text-[10px] font-bold text-slate-700">Term {stage.term} · Month {stage.month}</div>
                  <div className="mt-1 text-xs font-semibold text-slate-900">{stage.topicIds.length ? `${stage.topicIds.length} topics` : "Revision & practice"}</div>
                  <div className="mt-1 text-[10px] leading-snug text-slate-600">{stage.topicTitles.length ? stage.topicTitles.slice(0, 2).join(" · ") + (stage.topicTitles.length > 2 ? ` +${stage.topicTitles.length - 2} more` : "") : "Review earlier topics and practise."}</div>
                  <div className="mt-1 text-[10px] text-slate-500">{opened ? "Available" : "Opens with renewal"}</div>
                </div>;
              })}
            </div>
            <p className="text-[10px] text-slate-500">Pacing is a Kasukulu recommendation where the official syllabus does not prescribe term/month allocations or period counts. Schools may follow a different calendar.</p>
          </section>
        )}
        {(gradeFilter === "Grade 8" || gradeFilter === "Grade 9" || gradeFilter === "Grade 10" || gradeFilter === "Grade 11") && visibleSubjectTopics.length === 0 && (
          <div className="rounded-xl border border-dashed border-emerald-200 bg-emerald-50/50 p-4 text-sm text-emerald-950">
            <p className="font-semibold">
              {activeSubjectEntry.auditStatus === "not-added"
                ? "The official subject is listed; its Kasukulu topic list has not been added yet."
                : "This subject's topic list is being checked against the official CDC syllabus."}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-900/80">
              We are holding back unverified topic lists so learners are not taught topics under the wrong subject or Form. You can use the custom-topic box below in the meantime.
            </p>
          </div>
        )}
        {scheduleGrade && getPracticalGradeInfo(scheduleGrade).subjects.includes(activeSubjectEntry.name) && (
          <PracticalSubjectResources subject={activeSubjectEntry.name} grade={scheduleGrade} />
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {visibleSubjectTopics.map((topic) => {
            const isActive = topic.id === activeTopicId;
            const topicPlan = ECZ_TOPICS.filter((item) => item.grade === topic.grade && item.subject === topic.subject);
            const topicStage = wallet?.subjectStages?.[topic.subject] ?? 0;
            const topicExpiry = Math.max(wallet?.subjects?.[topic.subject] ?? 0, wallet?.access?.all ?? 0);
            const topicGradeMatches = !wallet?.subjectGrades?.[topic.subject] || wallet.subjectGrades[topic.subject] === topic.grade;
            const topicUnlocked = KASUKULU_FREE_TRIAL || getUnlockedTopicIdsThroughStage(topicPlan, topicStage).includes(topic.id);
            const isLocked = !KASUKULU_FREE_TRIAL && (topicExpiry <= Date.now() || !topicGradeMatches || !topicUnlocked);
            const resume = getResume(topic.id);
            const topicDiagrams = diagramsFor(
              topic.title,
              `${topic.subject} ${topic.title}`,
              2
            );
            return (
              <div
                key={topic.id}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-3.5 transition-colors ${
                  isActive
                    ? "border-emerald-700 bg-emerald-50/30"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">
                      {gradeLabel(topic.grade)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{topic.keyTerms.slice(0, 3).join(" · ")}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {topic.summary}
                  </p>
                  {topicDiagrams.length > 0 && (
                    <p className="text-[11px] font-medium text-sky-800 bg-sky-50 border border-sky-100 rounded-md px-2 py-1 inline-block">
                      Diagram: {topicDiagrams.map((d) => d.title).join(" · ")}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500 truncate">
                    {resume ? `Stopped at: ${describeResume(resume)}` : isActive ? "Active topic" : "Ready for revision"}
                  </span>
                  <button
                    type="button"
                    disabled={isLocked}
                    onClick={() => onSelectTopic(topic)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isLocked ? "bg-slate-200 text-slate-500 cursor-not-allowed" : isActive
                        ? "bg-emerald-700 text-white hover:bg-emerald-800"
                        : "bg-slate-900 text-white hover:bg-emerald-700"
                    }` }
                  >
                    <span>{isLocked ? "Locked" : resume && resume.state !== "done" ? "Continue" : "Study Topic"}</span>
                    {isLocked ? <span aria-hidden="true">🔒</span> : <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom topic under this subject */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const clean = customTopicTitle.trim();
            if (!clean) return;
            onStartCustomSubjectTopic(
              activeSubjectEntry.name,
              customTargetGrade,
              clean
            );
          }}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
        >
          <div className="text-xs font-semibold text-slate-900">
            Have a specific {activeSubjectEntry.name} topic or homework question?
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={customTopicTitle}
              onChange={(e) => setCustomTopicTitle(e.target.value)}
              placeholder={`Type any topic in ${activeSubjectEntry.name} (${customTargetGrade})...`}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <button
              type="submit"
              disabled={!customTopicTitle.trim() || !hasSubjectPackage}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <span>{hasSubjectPackage ? "Study Custom Topic" : "Package required"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-700 p-5 sm:p-7 text-white shadow-lg">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-emerald-300/15 blur-2xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 right-1/3 h-36 w-36 rounded-full bg-teal-300/15 blur-2xl" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-50">
              <BookOpen className="h-3.5 w-3.5 text-emerald-300" /> Your learning space
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">My Classroom</h2>
            <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-emerald-50/90">
              Choose your learning level, explore a subject and open any topic to study with Kasukulu.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:min-w-[220px]">
            <div className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-sm">
              <div className="text-2xl font-black tabular-nums text-white">{subjectEntries.length}</div>
              <div className="text-[11px] font-semibold text-emerald-100">Subjects</div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-sm">
              <div className="text-2xl font-black tabular-nums text-white">{totalVisibleTopics}</div>
              <div className="text-[11px] font-semibold text-emerald-100">Topics</div>
            </div>
          </div>
        </div>
      </section>

      {/* Grade Filter & Search */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-4 gap-1.5 p-1.5 bg-slate-100 border border-slate-200/80 rounded-xl">
          {LEVEL_OPTIONS.map((lv) => {
            const active = levelTab === lv;
            return (
              <button
                key={lv}
                type="button"
                onClick={() => {
                  setLevelTab(lv);
                  if (lv === "All") {
                    handleGradeFilterChange("All");
                  } else {
                    const list = LEVEL_GRADES[lv];
                    handleGradeFilterChange(list.includes(defaultGrade) ? defaultGrade : list[list.length - 1]);
                  }
                }}
                className={`py-2 px-1 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? lv === "Primary"
                      ? "bg-orange-500 text-white shadow-xs"
                      : lv === "A-Level"
                      ? "bg-slate-900 text-emerald-300 shadow-xs"
                      : "bg-emerald-700 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
                }`}
              >
                {lv}
              </button>
            );
          })}
        </div>

        {levelTab !== "All" && levelTab !== "A-Level" && (
          <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl overflow-x-auto no-scrollbar">
            {LEVEL_GRADES[levelTab].map((grade) => {
              const active = gradeFilter === grade;
              return (
                <button
                  key={grade}
                  type="button"
                  onClick={() => handleGradeFilterChange(grade)}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? levelTab === "Primary"
                        ? "bg-orange-500 text-white shadow-xs font-semibold"
                        : "bg-emerald-700 text-white shadow-xs font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
                  }`}
                >
                  {levelTab === "Primary" ? grade.replace("Grade ", "Gr ") : gradeLabel(grade)}
                </button>
              );
            })}
          </div>
        )}

        {(gradeFilter === "Grade 8" || gradeFilter === "Grade 9" || gradeFilter === "Grade 10" || gradeFilter === "Grade 11") && (
          <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-emerald-950">CBC learning pathways</h3>
                <p className="text-xs text-emerald-900/80">Explore subjects linked to each Form 1–4 pathway. Existing class subjects remain visible while pathway mapping is completed; schools may offer different combinations.</p>
              </div>
              <span className="rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[10px] font-bold text-emerald-800">2023 CBC</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              <button type="button" onClick={() => setSelectedPathway("All pathways")} className={`shrink-0 rounded-full border px-3 py-2 text-xs font-bold transition-colors ${selectedPathway === "All pathways" ? "border-emerald-700 bg-emerald-700 text-white shadow-sm" : "border-emerald-200 bg-white text-emerald-900 hover:bg-emerald-100"}`}>All pathways</button>
              {CBC_PATHWAYS.map((pathway) => (
                <button key={pathway.id} type="button" onClick={() => setSelectedPathway(pathway.id)} className={`shrink-0 rounded-full border px-3 py-2 text-xs font-bold transition-colors ${selectedPathway === pathway.id ? "border-emerald-700 bg-emerald-700 text-white shadow-sm" : "border-emerald-200 bg-white text-emerald-900 hover:bg-emerald-100"}`}>{pathway.id}</button>
              ))}
            </div>
            {selectedPathway !== "All pathways" && (
              <p className="text-xs leading-relaxed text-emerald-900">{CBC_PATHWAYS.find((pathway) => pathway.id === selectedPathway)?.description}</p>
            )}
          </section>
        )}

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any subject or topic (e.g. Mathematics, Stoichiometry, Circle Theorems, Python)..."
            aria-label="Search subjects and topics"
            className="w-full min-h-11 rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
          />
        </div>
      </div>

      {subjectEntries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center space-y-2.5">
          <BookOpen className="w-6 h-6 text-slate-400 mx-auto" />
          <h3 className="text-sm font-semibold text-slate-900">
            No matching subjects or topics found
          </h3>
          <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            Try clearing your search or switching the grade filter to "All".
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              handleGradeFilterChange("All");
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-medium hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
          >
            Show All Subjects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {subjectEntries.map((entry, index) => {
            const previewTitles = entry.topics
              .slice(0, 3)
              .map((t) => t.title)
              .join(" · ");
            return (
              <button
                key={entry.name}
                type="button"
                onClick={() => handleSelectSubject(entry.name)}
                className="group text-left rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-950/5 hover:-translate-y-0.5 transition-all duration-200 flex min-h-[190px] flex-col justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl shadow-sm ${[
                      "bg-emerald-100 text-emerald-800",
                      "bg-emerald-100 text-emerald-800",
                      "bg-sky-100 text-sky-800",
                      "bg-violet-100 text-violet-800",
                      "bg-rose-100 text-rose-800",
                      "bg-teal-100 text-teal-800",
                    ][index % 6]}`}>
                      <BookOpen className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-800">
                      {entry.topics.length > 0 ? `${entry.topics.length} ${entry.topics.length === 1 ? "topic" : "topics"}` : "CBC subject"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span>
                      {gradeFilter === "All"
                        ? entry.grades.length > 2
                          ? `${gradeLabel(entry.grades[0])} – ${gradeLabel(entry.grades[entry.grades.length - 1])}`
                          : entry.grades.map(gradeLabel).join(" · ")
                        : gradeLabel(gradeFilter)}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {entry.name}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {previewTitles || "Official syllabus subject · topic list is not yet cleared for learners."}
                  </p>
                  {entry.auditStatus && (
                    <p className="text-[10px] font-medium text-emerald-800">
                      {entry.auditStatus === "scope-checked"
                        ? "Topic headings and Form placement checked"
                        : entry.auditStatus === "not-added"
                        ? "Official topic list not yet added"
                        : "Topic list awaiting syllabus check"}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 inline-flex items-center justify-between gap-2 text-xs font-semibold text-emerald-700 group-hover:text-emerald-900">
                  <span>Explore Subject</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
