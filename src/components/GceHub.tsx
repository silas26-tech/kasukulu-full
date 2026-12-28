import { useEffect, useState } from "react";
import {
  CalendarClock,
  CheckSquare,
  BookOpen,
  ClipboardCheck,
  FileText,
  ListChecks,
  MapPinned,
  ChevronDown,
  GraduationCap,
  Square,
  Sparkles,
} from "lucide-react";
import { ECZ_TOPICS, type StudyProgress } from "../data/curriculum";
import { GCE_SUBJECTS, GCE_MAX_EXAM_SUBJECTS } from "../data/gceSubjects";
import { PRACTICAL_GUIDES } from "../data/practicalActivities";
import { PracticalReference } from "./PracticalReference";
import { PracticalExamGuide } from "./PracticalExamGuide";
import { PracticalClassroomTools } from "./PracticalClassroomTools";
import { PracticalGraphPlotter } from "./PracticalGraphPlotter";
import { GCE_EVENT, loadGce, saveGce, type GceDetails } from "../utils/gce";

const CHECKLIST: { id: string; text: string }[] = [
  { id: "subjects", text: "Choose the subjects you will write" },
  { id: "centre", text: "Find an examination centre near you" },
  { id: "id", text: "Prepare your National Registration Card (NRC) or valid passport" },
  { id: "fee", text: "Confirm the current entry fee and payment process with ECZ" },
  { id: "register", text: "Contact a registered GCE examination centre; the centre enters your details in ECZ OCRS" },
  { id: "practical-centre", text: "If entering a practical subject, confirm the centre has the required facilities for School Based Assessment" },
  { id: "slip", text: "Collect and check your examination slip" },
  { id: "papers", text: "Complete at least three practice papers for each subject" },
  { id: "mock", text: "Sit a timed mock examination" },
];

const GCE_PRACTICAL_GUIDE_KEYS: Record<string, string> = {
  "Biology": "Biology", "Chemistry": "Chemistry", "Physics": "Physics",
  "Agricultural Science": "Agricultural Science", "Geography": "Geography",
  "Computer Studies": "Computer Studies", "Art and Design": "Art and Design",
  "Musical Arts Education": "Musical Arts Education", "Musical Arts": "Musical Arts Education",
  "Design and Technology": "Design and Technology", "Fashion and Fabrics": "Fashion and Fabrics",
  "Food and Nutrition": "Food and Nutrition", "Hospitality Management": "Hospitality Management", "Travel and Tourism": "Travel and Tourism", "Home Management": "Home Management",
  "Physical Education": "Physical Education",
};

const WHAT_GCE_ASKS: string[] = [
  "GCE is the ECZ examination route for private candidates. A candidate must be entered through a registered examination centre; the centre confirms the entry with ECZ. The Grade 12 learning catalogue in Kasukulu supports subject revision.",
  "The 2027 ECZ registration guidelines require an NRC or valid passport. A GCE candidate may enter one or more subjects, up to a maximum of nine.",
  "GCE results may be accumulated across GCE sittings under ECZ rules. School Certificate and GCE results are separate and cannot be combined.",
  "Paper structure and question formats differ by subject. Check the current ECZ syllabus and examination instructions for the papers you are entering.",
  "Pay close attention to command words such as state, define, describe, explain, calculate and discuss.",
  "In Mathematics and Sciences, show the method and intermediate working where required; do not rely on a final answer alone.",
  "Use the marks and instructions to plan your time. Leave time to review your answers.",
  "Registration dates, fees, entry requirements and examination arrangements can change. Confirm current information directly with ECZ or an authorised examination centre.",
];

function daysUntil(date: string): number | null {
  if (!date) return null;
  const t = new Date(`${date}T00:00:00`).getTime();
  if (Number.isNaN(t)) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((t - today.getTime()) / 86400000);
}

interface Props {
  grade: string;
  progress: StudyProgress;
  isAdmin?: boolean;
  onOpenAdmin?: () => void;
  onExitGce?: () => void;
  onOpenPractice?: (tab: "quiz" | "exams") => void;
}

export function GceHub({ grade, progress, isAdmin = false, onOpenAdmin, onExitGce, onOpenPractice }: Props) {
  const [gce, setGce] = useState<GceDetails>(loadGce);
  const [showAsks, setShowAsks] = useState(false);
  const [setupOpen, setSetupOpen] = useState(false);
  const [draftSubjects, setDraftSubjects] = useState<string[]>([]);
  const [draftAttempt, setDraftAttempt] = useState<"first" | "resit">("first");
  const [draftRegistered, setDraftRegistered] = useState<"yes" | "not-yet" | "">("");

  useEffect(() => {
    const sync = () => setGce(loadGce());
    window.addEventListener(GCE_EVENT, sync);
    return () => window.removeEventListener(GCE_EVENT, sync);
  }, []);

  const availableSubjects = GCE_SUBJECTS;

  if (grade !== "Grade 12") return null;

  const openSetup = () => {
    setDraftSubjects(gce.subjects.slice(0, GCE_MAX_EXAM_SUBJECTS));
    setDraftAttempt(gce.attempt);
    setDraftRegistered(gce.registered);
    setSetupOpen(true);
  };

  const saveSetup = () => {
    if (draftSubjects.length === 0 || draftSubjects.length > GCE_MAX_EXAM_SUBJECTS) return;
    const next: GceDetails = {
      ...gce,
      enabled: true,
      subjects: draftSubjects,
      attempt: draftAttempt,
      registered: draftRegistered,
    };
    setGce(next);
    saveGce(next);
    setSetupOpen(false);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const update = (patch: Partial<GceDetails>) => {
    const next = { ...gce, ...patch };
    setGce(next);
    saveGce(next);
  };

  if (!gce.enabled) {
    return (
      <section aria-label="GCE Wing setup" className="relative overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-br from-[#98BD7A] via-[#79A85A] to-[#E9F1E3] p-5 sm:p-7 text-slate-900 shadow-[0_18px_45px_rgba(77,115,56,0.14)] space-y-5">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-emerald-400/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-emerald-300/25 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/35 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              <Sparkles className="h-3.5 w-3.5" /> Separate private-candidate pathway
            </span>
            <h2 className="flex items-center gap-2 text-2xl font-black tracking-tight">
              <GraduationCap className="h-7 w-7 text-emerald-800" /> GCE Wing
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600">
              Prepare for your ECZ General Certificate of Education as a private candidate with up to nine selected subjects, a subject-based study plan, guided revision, practice papers and mock exams. Registration is completed through a registered examination centre.
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-white px-4 py-3 sm:min-w-36">
            <p className="text-[11px] uppercase tracking-wide text-slate-500">Study pathway</p>
            <p className="mt-1 text-sm font-bold text-emerald-800">Grade 12 GCE</p>
            <p className="text-xs text-slate-500">Private candidates</p>
          </div>
        </div>

        {!setupOpen ? (
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-white p-4">
            <div>
              <p className="font-bold text-slate-900">Are you writing the ECZ GCE?</p>
              <p className="mt-1 text-xs text-slate-600">Set up your subjects and attempt type to open your GCE dashboard.</p>
            </div>
            <button type="button" onClick={openSetup} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-emerald-800">
              Set up my GCE Wing <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : (
          <div className="relative space-y-4 rounded-2xl border border-emerald-100 bg-white p-4 sm:p-5">
            <div>
              <h3 className="text-base font-bold text-slate-900">Set up your GCE study profile</h3>
              <p className="mt-1 text-xs text-slate-600">Choose the subjects you intend to enter. You can update these later.</p>
            </div>
            <fieldset className="space-y-2">
              <legend className="text-xs font-bold uppercase tracking-wide text-emerald-800">Your subjects ({draftSubjects.length}/{GCE_MAX_EXAM_SUBJECTS} maximum)</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {availableSubjects.map((subject) => {
                  const checked = draftSubjects.includes(subject.name);
                  const atLimit = draftSubjects.length >= GCE_MAX_EXAM_SUBJECTS && !checked;
                  const topicSubject = subject.topicSubject ?? subject.name;
                  const topicCount = ECZ_TOPICS.filter((topic) => topic.grade === "Grade 12" && topic.subject === topicSubject).length;
                  return (
                    <label key={subject.id} className={`flex cursor-pointer items-start gap-2 rounded-xl border px-3 py-2.5 text-sm transition ${checked ? "border-emerald-200 bg-white/35 text-slate-900" : "border-emerald-100 bg-white text-slate-700 hover:border-white/30"} ${atLimit ? "opacity-50" : ""}`}>
                      <input type="checkbox" checked={checked} disabled={atLimit} onChange={() => setDraftSubjects((prev) => checked ? prev.filter((s) => s !== subject.name) : prev.length < GCE_MAX_EXAM_SUBJECTS ? [...prev, subject.name] : prev)} className="mt-0.5 h-4 w-4 accent-emerald-600" />
                      <span className="min-w-0 flex-1"><span className="block">{subject.name}</span><span className="block text-[10px] text-slate-500">ECZ {subject.code} · {topicCount > 0 ? `${topicCount} revision topics · detailed syllabus cross-check underway` : "Topic outline not yet available"}</span></span>
                    </label>
                  );
                })}
              </div>
              {availableSubjects.length === 0 && <p className="text-xs text-emerald-800">The GCE subject catalogue is not available right now. Please try again later.</p>}
            </fieldset>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="space-y-1.5 text-xs font-semibold text-slate-700">
                Are you writing for the first time or rewriting?
                <select value={draftAttempt} onChange={(e) => setDraftAttempt(e.target.value as "first" | "resit")} className="w-full rounded-xl border border-emerald-100 bg-white px-3 py-2.5 text-sm text-slate-900">
                  <option value="first">First attempt</option>
                  <option value="resit">Rewriting / resit</option>
                </select>
              </label>
              <label className="space-y-1.5 text-xs font-semibold text-slate-700">
                Have you registered with ECZ?
                <select value={draftRegistered} onChange={(e) => setDraftRegistered(e.target.value as "yes" | "not-yet" | "")} className="w-full rounded-xl border border-emerald-100 bg-white px-3 py-2.5 text-sm text-slate-900">
                  <option value="">Not sure / not answered</option>
                  <option value="yes">Yes, I have registered</option>
                  <option value="not-yet">Not yet</option>
                </select>
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={draftSubjects.length === 0} onClick={saveSetup} className="min-h-10 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40">Save and open GCE Wing</button>
              <button type="button" onClick={() => setSetupOpen(false)} className="min-h-10 rounded-xl border border-emerald-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50">Cancel</button>
            </div>
            {draftSubjects.length === 0 && <p className="text-xs text-emerald-800">Select between one and nine subjects to continue.</p>}
            <p className="text-[11px] leading-relaxed text-slate-500">The subjects shown are those currently available in Kasukulu's Grade 12 catalogue. Confirm your examination entries and subject codes with ECZ.</p>
          </div>
        )}
      </section>
    );
  }

  const studied = new Set(progress.topicsStudied ?? []);
  const rows = gce.subjects.map((sub) => {
    const catalogueSubject = GCE_SUBJECTS.find((subject) => subject.name === sub);
    const topicSubject = catalogueSubject?.topicSubject ?? sub;
    const topics = ECZ_TOPICS.filter((t) => t.grade === "Grade 12" && t.subject === topicSubject);
    const done = topics.filter((t) => studied.has(t.title) || studied.has(t.id)).length;
    return {
      sub,
      code: catalogueSubject?.code ?? "",
      paperCodes: catalogueSubject?.paperCodes ?? [],
      total: topics.length,
      done,
      syllabusStatus: catalogueSubject?.syllabusStatus ?? "not-built",
    };
  });
  const left = rows.reduce((n, r) => n + Math.max(0, r.total - r.done), 0);
  const days = daysUntil(gce.examDate);
  const weeks = days !== null && days > 0 ? Math.max(1, Math.ceil(days / 7)) : null;
  const perWeek = weeks ? Math.ceil(left / weeks) : null;

  return (
    <section aria-label="GCE Wing" className="relative overflow-hidden rounded-3xl border border-emerald-300 bg-gradient-to-br from-[#E9F1E3] via-[#F5F8F2] to-[#D5E4CA] p-5 sm:p-7 text-slate-900 shadow-[0_22px_55px_rgba(77,115,56,0.20)] space-y-5">
      <div className="relative z-10 rounded-2xl border border-emerald-100 bg-white/90 p-3 text-xs leading-relaxed text-slate-700">
        <strong>Registration reminder:</strong> The 2027 ECZ guidelines require an NRC or valid passport. Your entry must be made through a registered GCE examination centre. Kasukulu is a revision platform, not an ECZ registration portal. <a href="https://www.exams-council.org.zm/wp-content/uploads/2026/11/2027-GUIDELINES-AND-REGULATIONS-ON-CANDIDATE-REGISTRATION.pdf" target="_blank" rel="noreferrer" className="font-bold text-emerald-800 underline">Read ECZ 2027 registration guidelines</a>.
      </div>
      <div className="relative z-10 mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/70 bg-white/90 p-3 shadow-sm">
        <div>
          <p className="text-xs font-bold text-slate-900">GCE candidate workspace</p>
          <p className="text-[11px] text-slate-600">You can switch back to the main Kasukulu wings at any time.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {isAdmin && onOpenAdmin && <button type="button" onClick={onOpenAdmin} className="min-h-9 rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800">Open Admin Dashboard</button>}
          {onExitGce && <button type="button" onClick={onExitGce} className="min-h-9 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-50">Switch to main Kasukulu</button>}
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-emerald-700/10 blur-3xl" />
      {setupOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/65 p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="gce-edit-title">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-emerald-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-6">
            <div className="mb-4"><h3 id="gce-edit-title" className="text-lg font-black">Edit your GCE study profile</h3><p className="mt-1 text-xs text-slate-600">Update the subjects and registration details for your GCE preparation.</p></div>
            <fieldset className="space-y-2"><legend className="text-xs font-bold uppercase tracking-wide text-emerald-800">Subjects ({draftSubjects.length}/{GCE_MAX_EXAM_SUBJECTS} maximum)</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {availableSubjects.map((subject) => {
                  const checked = draftSubjects.includes(subject.name);
                  const atLimit = draftSubjects.length >= GCE_MAX_EXAM_SUBJECTS && !checked;
                  const topicSubject = subject.topicSubject ?? subject.name;
                  const topicCount = ECZ_TOPICS.filter((topic) => topic.grade === "Grade 12" && topic.subject === topicSubject).length;
                  return <label key={subject.id} className={checked ? "flex cursor-pointer items-start gap-2 rounded-xl border border-emerald-200 bg-white/35 px-3 py-2.5 text-sm" : "flex cursor-pointer items-start gap-2 rounded-xl border border-emerald-100 bg-white px-3 py-2.5 text-sm"}><input type="checkbox" checked={checked} disabled={atLimit} onChange={() => setDraftSubjects((prev) => checked ? prev.filter((s) => s !== subject.name) : prev.length < GCE_MAX_EXAM_SUBJECTS ? [...prev, subject.name] : prev)} className="mt-0.5 h-4 w-4 accent-emerald-600" /><span><span className="block">{subject.name}</span><span className="block text-[10px] text-slate-500">ECZ {subject.code} · {topicCount > 0 ? `${topicCount} revision topics · detailed syllabus cross-check underway` : "Topic outline not yet available"}</span></span></label>;
                })}
              </div>
            </fieldset>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs font-semibold text-slate-700">Attempt<select value={draftAttempt} onChange={(e) => setDraftAttempt(e.target.value as "first" | "resit")} className="w-full rounded-xl border border-emerald-100 bg-white px-3 py-2.5 text-sm text-slate-900"><option value="first">First attempt</option><option value="resit">Rewriting / resit</option></select></label>
              <label className="space-y-1.5 text-xs font-semibold text-slate-700">ECZ registration<select value={draftRegistered} onChange={(e) => setDraftRegistered(e.target.value as "yes" | "not-yet" | "")} className="w-full rounded-xl border border-emerald-100 bg-white px-3 py-2.5 text-sm text-slate-900"><option value="">Not sure / not answered</option><option value="yes">Registered</option><option value="not-yet">Not yet</option></select></label>
            </div>
            <div className="mt-5 flex flex-wrap gap-2"><button type="button" disabled={draftSubjects.length === 0} onClick={saveSetup} className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-40">Save changes</button><button type="button" onClick={() => setSetupOpen(false)} className="rounded-xl border border-emerald-200 px-4 py-2.5 text-sm font-semibold text-slate-900">Cancel</button></div>
          </div>
        </div>
      )}
      <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/35 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
            <GraduationCap className="h-3.5 w-3.5" /> ECZ private candidates
          </span>
          <h2 className="text-2xl font-black tracking-tight">Your GCE Wing</h2>
          <p className="text-sm text-slate-600">A focused revision space for your {gce.attempt === "resit" ? "GCE resit" : "first GCE attempt"}.</p>
        </div>
        <button type="button" onClick={openSetup} className="min-h-10 rounded-xl border border-emerald-200 bg-white px-4 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-50">Edit GCE profile</button>
      </div>

      {gce.registered === "not-yet" && (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-800">
          You have not registered yet. Confirm this year's dates, fees, entry requirements and deadline directly with ECZ or an authorised examination centre.
        </p>
      )}
      <section aria-label="GCE syllabus alignment" className="rounded-2xl border border-[#D5E4CA] bg-gradient-to-r from-[#F5F8F2] via-white to-[#E9F1E3] p-4 shadow-sm"><p className="text-xs font-black uppercase tracking-wide text-[#4D7338]">ECZ-aligned preparation</p><h3 className="mt-1 text-base font-black text-slate-900">Study with the ECZ syllabus and examination standards in view</h3><p className="mt-1 text-xs leading-relaxed text-slate-600">Kasukulu supports GCE revision using relevant ECZ subject content, question skills, practical preparation and timed exam practice. It is an independent learning platform, not an ECZ publication or endorsement. Always check the current official syllabus, paper requirements and candidate instructions with ECZ.</p></section>

      <section aria-label="GCE quick access" className="space-y-3">
        <div>
          <h3 className="text-base font-black text-slate-900">Your GCE study tools</h3>
          <p className="mt-1 text-xs text-slate-600">Choose a section to jump straight to what you need.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {[
            { id: "gce-classroom", label: "My Classroom", Icon: BookOpen, tone: "from-emerald-500 to-emerald-700", card: "border-emerald-200 bg-gradient-to-br from-emerald-50 to-white" },
            { id: "gce-practicals", label: "My Practicals", Icon: ClipboardCheck, tone: "from-emerald-500 to-emerald-700", card: "border-emerald-200 bg-gradient-to-br from-emerald-50 to-white" },
            { id: "gce-registration", label: "Registration", Icon: FileText, tone: "from-[#2BAE50] to-[#147A32]", card: "border-[#147A32] bg-gradient-to-br from-[#239B45] to-[#147A32]" },
            { id: "gce-rules", label: "Exam rules", Icon: MapPinned, tone: "from-[#239B45] to-[#126C2C]", card: "border-[#147A32] bg-gradient-to-br from-[#239B45] to-[#147A32]" },
            { id: "gce-question-guide", label: "Exercise tests", Icon: CheckSquare, tone: "from-[#2BAE50] to-[#147A32]", card: "border-[#147A32] bg-gradient-to-br from-[#239B45] to-[#147A32]" },
            { id: "gce-checklist", label: "Mock exams", Icon: GraduationCap, tone: "from-emerald-600 to-green-700", card: "border-emerald-200 bg-gradient-to-br from-emerald-50 to-white" },
          ].map((tile) => (
            <button key={tile.id} type="button" onClick={() => tile.id === "gce-question-guide" ? onOpenPractice?.("quiz") : tile.id === "gce-checklist" ? onOpenPractice?.("exams") : scrollToSection(tile.id)} className={"flex min-h-[108px] flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-3 text-center text-white shadow-[0_8px_20px_-9px_rgba(20,108,44,0.48)] transition-all duration-200 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_14px_28px_-12px_rgba(20,108,44,0.42)] active:scale-[0.97] " + tile.card}>
              <span className={"flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 text-white shadow-inner"}><tile.Icon className="h-5 w-5" /></span>
              <span className="text-xs font-extrabold leading-tight text-white">{tile.label}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-white/95 to-emerald-50/90 p-3 shadow-sm"><p className="text-[10px] uppercase tracking-wide text-slate-500">Subjects</p><p className="mt-1 text-2xl font-black text-emerald-800 tabular-nums">{gce.subjects.length}</p></div>
        <div className="rounded-2xl border border-emerald-100 bg-white p-3"><p className="text-[10px] uppercase tracking-wide text-slate-500">Topics left</p><p className="mt-1 text-2xl font-black text-slate-900 tabular-nums">{left}</p></div>
        <div className="rounded-2xl border border-emerald-100 bg-white p-3"><p className="text-[10px] uppercase tracking-wide text-slate-500">Topics per week</p><p className="mt-1 text-2xl font-black text-slate-900 tabular-nums">{perWeek ?? "—"}</p></div>
        <div className="rounded-2xl border border-emerald-100 bg-white p-3"><p className="text-[10px] uppercase tracking-wide text-slate-500">Registration</p><p className="mt-1 text-sm font-bold text-slate-900">{gce.registered === "yes" ? "Registered" : gce.registered === "not-yet" ? "Not yet" : "Not set"}</p></div>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-emerald-200 bg-gradient-to-r from-white/95 to-emerald-50/90 p-3 shadow-sm">
        <CalendarClock className="h-4 w-4 text-emerald-800" />
        <label className="inline-flex items-center gap-2 text-xs text-slate-700">Exam date
          <input type="date" value={gce.examDate} onChange={(e) => update({ examDate: e.target.value })} className="rounded-lg border border-emerald-100 bg-white px-2 py-1.5 text-xs text-slate-900" />
        </label>
        {days !== null && days > 0 && <span className="text-sm font-bold text-emerald-800">{days} days left ({weeks} weeks)</span>}
        {days !== null && days <= 0 && <span className="text-xs text-slate-600">That date has passed. Update your exam date.</span>}
      </div>

      <section id="gce-registration" className="scroll-mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 space-y-3">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-emerald-800">ECZ 2027 candidate update</p>
          <p className="mt-1 text-sm font-bold text-slate-900">Registration: 16 November 2026 – 26 February 2027</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">The published 2027 ECZ guidelines set the GCE limit at nine subjects. Candidates must have an NRC or valid passport and register through an ECZ-registered examination centre. The centre captures your full names as they should appear on your certificate, date of birth, sex, selected subjects and paper options. A clear portrait photograph is required (white background, no more than 2 MB; ECZ recommends 3 cm × 4 cm). The published GCE examination fee is K200 per subject.</p>
          <p className="mt-2 text-[11px] leading-relaxed text-emerald-800">After the centre enters your details, check the verification link sent by SMS or email and correct errors before confirming. Registration is not complete merely because you have visited a centre: your entry and payment must be processed and accepted under ECZ procedures. The 2027 guidelines state that the closing date is 26 February 2027 and that no extension will be given. Check ECZ for any later official notice.</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <a href="https://www.exams-council.org.zm/wp-content/uploads/2026/11/2027-GUIDELINES-AND-REGULATIONS-ON-CANDIDATE-REGISTRATION.pdf" target="_blank" rel="noreferrer" className="rounded-lg bg-emerald-700 px-3 py-2 font-bold text-white">Read official 2027 rules ↗</a>
          <a href="https://www.exams-council.org.zm/gce/" target="_blank" rel="noreferrer" className="rounded-lg border border-emerald-200 px-3 py-2 font-semibold text-slate-900">ECZ GCE updates ↗</a>
          <a href="https://www.exams-council.org.zm/approved-centres/" target="_blank" rel="noreferrer" className="rounded-lg border border-emerald-200 px-3 py-2 font-semibold text-slate-900">ECZ approved centres ↗</a>
        </div>
      </section>

      <section className="rounded-2xl border border-emerald-100 bg-white p-4 space-y-3">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-emerald-800">Find an examination centre near your community</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">Enter your town, township or district. Kasukulu will open a nearby centre search in Maps. Check the centre against ECZ's approved-centres list and confirm that it is accepting GCE candidates for your subjects, especially practical subjects.</p>
        </div>
        <label className="block text-xs font-semibold text-slate-700">Your town / community / district
          <input value={gce.community ?? ""} onChange={(e) => update({ community: e.target.value })} placeholder="e.g. Chilenje, Lusaka or Chongwe" className="mt-1.5 w-full rounded-xl border border-emerald-100 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-500" />
        </label>
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`ECZ GCE examination centres near ${gce.community || "Lusaka"}, Zambia`)}`} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center rounded-xl bg-emerald-700 px-4 py-2 text-xs font-extrabold text-white">Search nearby GCE centres in Maps ↗</a>
        <p className="text-[10px] leading-relaxed text-slate-500">Maps results are discovery leads, not ECZ approval. Confirm the centre's current approval directly with ECZ before paying or registering.</p>
      </section>

      <section id="gce-rules" className="scroll-mt-5 rounded-2xl border border-red-200 bg-red-300/5 p-4 space-y-2">
        <p className="text-xs font-black uppercase tracking-wide text-red-700">ECZ examination room rules</p>
        <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-700">
          <li>Do not take phones, notes, textbooks, unauthorised printed material or programmable calculators into the examination room.</li>
          <li>Do not start before the invigilator's instruction or continue after the stop instruction.</li>
          <li>Do not communicate, copy, exchange scripts, impersonate another candidate or receive unauthorised help.</li>
          <li>Do not remove question papers or answer booklets; submit your script to the invigilator.</li>
          <li>Write your examination number correctly and follow all instructions on the paper and answer booklet.</li>
        </ul>
        <p className="text-[10px] leading-relaxed text-slate-500">ECZ warns that malpractice can lead to cancellation of results and other penalties. Read the official candidate warning before the examination.</p>
        <a href="https://www.exams-council.org.zm/wp-content/uploads/2024/07/CANDIDATES-BEWARE-2.pdf" target="_blank" rel="noreferrer" className="text-xs font-bold text-emerald-800 underline">Open ECZ candidate warning ↗</a>
      </section>

      <section className="rounded-2xl border border-emerald-100 bg-white p-4 space-y-2">
        <p className="text-xs font-black uppercase tracking-wide text-emerald-800">Registration steps learners should follow</p>
        <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-slate-700">
          <li>Contact an ECZ-registered GCE examination centre and confirm it can enter your selected subjects.</li>
          <li>Prepare your NRC or valid passport details, full names and a clear passport-style portrait.</li>
          <li>Ask the centre to pre-enter your details and subjects in ECZ's Online Candidate Registration System (OCRS).</li>
          <li>Check the verification link sent by SMS/email. Correct any mistakes before confirming.</li>
          <li>Pay only through the official ECZ payment channels after checking your entries; keep the receipt.</li>
          <li>Confirm that the centre/ECZ has accepted your entry and later check your examination slip and timetable.</li>
        </ol>
        <a href="https://systems.exams-council.org.zm/" target="_blank" rel="noreferrer" className="text-xs font-bold text-emerald-800 underline">Open ECZ candidate systems ↗</a>
      </section>

      <section aria-label="GCE study routine" className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-4 space-y-3">
        <div><p className="text-xs font-black uppercase tracking-wide text-sky-800">A simple study routine</p><h3 className="mt-1 text-base font-black text-slate-900">Make every study session count</h3><p className="mt-1 text-xs leading-relaxed text-slate-600">You do not have to study every subject in one day. Choose one topic, learn it carefully, practise it and check what you can remember.</p></div>
        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[
            ["1","Choose one topic","Open a lesson from one of your selected subjects. Read the objectives and key terms first."],
            ["2","Understand the method","Work through the explanation and examples. Write down any step you do not understand."],
            ["3","Practise without looking","Attempt questions on your own before checking the explanation or notes."],
            ["4","Mark and correct","Check every answer, correct mistakes and write why the correct method works."],
            ["5","Review later","Return to difficult ideas after a day or two, then attempt a fresh question."]
          ].map(([number,title,description]) => <li key={number} className="flex gap-3 rounded-xl border border-sky-100 bg-white p-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-700 text-xs font-black text-white">{number}</span><span><strong className="block text-xs text-slate-900">{title}</strong><span className="mt-1 block text-[11px] leading-relaxed text-slate-600">{description}</span></span></li>)}
        </ol>
        <p className="rounded-lg bg-sky-100/70 p-3 text-[11px] leading-relaxed text-sky-900"><strong>Helpful habit:</strong> Keep a small error notebook. Record the question, the mistake, the correct method and one reminder that will help you next time.</p>
      </section>

      <section aria-label="Answering examination questions" className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-4 space-y-3">
        <div><p className="text-xs font-black uppercase tracking-wide text-violet-800">Answering examination questions</p><h3 className="mt-1 text-base font-black text-slate-900">Understand what the question wants</h3><p className="mt-1 text-xs leading-relaxed text-slate-600">Read the command word, identify the topic and answer the task set. The exact paper instructions and mark allocation always take priority.</p></div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[
            ["State / Name","Give the required fact or item clearly. Avoid adding unrelated information."],
            ["Define","Give the accepted meaning of the term, using the important features."],
            ["Describe","Say what happens or what something is like, in a clear sequence where needed."],
            ["Explain","Give the reason or cause and show how it leads to the result."],
            ["Compare","Give similarities and/or differences, making the points directly comparable."],
            ["Calculate","Show the formula or method, substitute values, work carefully and include the correct unit."],
            ["Discuss / Evaluate","Develop relevant points, consider evidence or different sides, then reach a supported conclusion."],
            ["Draw / Label","Make a clear, accurate diagram and place labels where they identify the correct parts."]
          ].map(([word,meaning]) => <div key={word} className="rounded-xl border border-violet-100 bg-white p-3"><strong className="block text-xs text-slate-900">{word}</strong><span className="mt-1 block text-[11px] leading-relaxed text-slate-600">{meaning}</span></div>)}
        </div>
        <p className="text-[10px] leading-relaxed text-slate-500">These are general study explanations of common instruction words, not a promise that every word carries the same mark allocation in every ECZ subject.</p>
      </section>

      <section id="gce-practicals" className="scroll-mt-5 space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
        <div><p className="text-xs font-black uppercase tracking-wide text-emerald-800">Practical preparation · GCE Wing</p><h3 className="mt-1 text-base font-black text-slate-900">Read the guide before each practical</h3><p className="mt-1 text-xs leading-relaxed text-slate-600">Guides appear for your selected GCE subjects where Kasukulu has a matching practice activity. They are revision aids, not official ECZ practical tasks or a substitute for centre-based assessment.</p></div>
        <div className="space-y-2">
          {gce.subjects.filter((subject) => GCE_PRACTICAL_GUIDE_KEYS[subject] && (PRACTICAL_GUIDES[GCE_PRACTICAL_GUIDE_KEYS[subject]] ?? []).length > 0).map((subject) => {
            const key = GCE_PRACTICAL_GUIDE_KEYS[subject];
            const guides = PRACTICAL_GUIDES[key] ?? [];
            return <details key={subject} className="rounded-xl border border-emerald-100 bg-emerald-50 p-3">
              <summary className="cursor-pointer text-sm font-bold text-slate-900">{subject} · {guides.length} practice guides</summary>
              <div className="mt-3 space-y-3">
                <div className="rounded-lg bg-emerald-50 p-3 text-xs text-emerald-800"><strong>Before you begin:</strong> confirm the exact paper/component with your ECZ syllabus and examination centre; read the objective, materials, safety notes and method; practise recording real results and explaining conclusions. Never carry out hazardous work without qualified supervision.</div>
                <PracticalReference subject={key} />
                <PracticalExamGuide subject={key} grade="GCE" />
                <PracticalClassroomTools subject={key} grade="GCE" guides={guides} />
                <PracticalGraphPlotter subject={key} grade="GCE" />
                {guides.map((guide) => <details key={guide.title} className="rounded-lg border border-emerald-100 bg-white p-3">
                  <summary className="cursor-pointer text-xs font-semibold text-emerald-800">{guide.title}</summary>
                  <div className="mt-2 space-y-2 text-xs leading-relaxed text-slate-700">
                    <p><strong className="text-slate-900">Aim:</strong> {guide.objective}</p>
                    <div><strong className="text-slate-900">Materials:</strong><ul className="list-disc pl-5">{guide.materials.map((item) => <li key={item}>{item}</li>)}</ul></div>
                    <div><strong className="text-slate-900">Method:</strong><ol className="list-decimal pl-5">{guide.steps.map((step) => <li key={step}>{step}</li>)}</ol></div>
                    <div><strong className="text-slate-900">Record:</strong> {guide.record.join(" · ")}</div>
                    <div><strong className="text-slate-900">Check your understanding:</strong><ol className="list-decimal pl-5">{guide.questions.map((question) => <li key={question}>{question}</li>)}</ol></div>
                    <div className="rounded-lg bg-red-50 p-2 text-red-700"><strong>Safety:</strong><ul className="list-disc pl-5">{guide.safety.map((rule) => <li key={rule}>{rule}</li>)}</ul></div>
                  </div>
                </details>)}
              </div>
            </details>;
          })}
          {gce.subjects.every((subject) => !GCE_PRACTICAL_GUIDE_KEYS[subject] || !(PRACTICAL_GUIDES[GCE_PRACTICAL_GUIDE_KEYS[subject]] ?? []).length) && <p className="rounded-xl bg-white p-3 text-xs text-slate-600">No prepared practical guide matches your selected subjects yet. Your written revision resources remain available.</p>}
        </div>
        <p className="text-[11px] leading-relaxed text-emerald-800">ECZ's published GCE registration guidance says candidates taking subjects with a practical component should enter through centres with facilities for conducting the practical. Confirm the subject, component and centre directly with ECZ before registration.</p>
      </section>

      <section id="gce-classroom" className="scroll-mt-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-xs font-bold uppercase tracking-wide text-emerald-800">Your subject progress</p><p className="mt-1 text-xs text-slate-600">Use this overview to decide what to revise next.</p></div><span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-600">{rows.length} selected subjects</span></div>
        {rows.map((r) => (
          <div key={r.sub} className="rounded-xl border border-emerald-100 bg-white p-3">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs"><span className="font-bold text-slate-900">{r.sub} <span className="font-normal text-slate-500">· ECZ {r.code}</span></span><span className="text-slate-600">{r.total > 0 ? `${r.done}/${r.total} topics studied` : "Topic tracker being expanded"}</span></div>
            <p className="mb-2 text-[10px] text-slate-500">Paper reference: {r.paperCodes.length ? r.paperCodes.join(", ") : "Check the current ECZ subject instructions"}</p>
            <div className="h-2 overflow-hidden rounded-full bg-emerald-50"><div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${r.total ? Math.round((r.done / r.total) * 100) : 0}%` }} /></div>
            {r.total === 0 && <p className="mt-2 text-[10px] leading-relaxed text-slate-500">This subject is selected in your profile, but its complete topic-by-topic tracker is not yet available in Kasukulu. Use the official ECZ syllabus alongside your revision.</p>}
          </div>
        ))}
      </section>

      <div id="gce-question-guide" className="scroll-mt-5 rounded-2xl border border-emerald-100 bg-white p-4">
        <button type="button" onClick={() => setShowAsks((v) => !v)} aria-expanded={showAsks} className="flex w-full items-center justify-between text-left text-sm font-bold text-slate-900">
          How to approach GCE questions <ChevronDown className={`h-4 w-4 transition-transform ${showAsks ? "rotate-180" : ""}`} />
        </button>
        {showAsks && <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-slate-600">{WHAT_GCE_ASKS.map((t) => <li key={t}>{t}</li>)}</ul>}
      </div>

      <div id="gce-checklist" className="scroll-mt-5 rounded-2xl border border-emerald-100 bg-white p-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-emerald-800">Your GCE checklist</p>
        <ul className="space-y-2">
          {CHECKLIST.map((item) => {
            const on = gce.done.includes(item.id);
            return <li key={item.id}><button type="button" onClick={() => update({ done: on ? gce.done.filter((x) => x !== item.id) : [...gce.done, item.id] })} className="flex items-start gap-2 text-left text-xs leading-relaxed text-slate-700"><span className="mt-0.5 shrink-0">{on ? <CheckSquare className="h-4 w-4 text-emerald-700" /> : <Square className="h-4 w-4 text-slate-500" />}</span><span className={on ? "text-slate-500 line-through" : ""}>{item.text}</span></button></li>;
          })}
        </ul>
      </div>
    </section>
  );
}
