import { useEffect, useState } from "react";
import {
  CalendarClock,
  CheckSquare,
  ChevronDown,
  ClipboardList,
  FileText,
  GraduationCap,
  Square,
  Sparkles,
} from "lucide-react";
import { ECZ_TOPICS, type StudyProgress } from "../data/curriculum";
import { GCE_SUBJECTS, GCE_MAX_EXAM_SUBJECTS } from "../data/gceSubjects";
import { PRACTICAL_GUIDES } from "../data/practicalActivities";
import { GCE_EVENT, loadGce, saveGce, type GceDetails } from "../utils/gce";
import type { HomeDestination } from "./HomeHub";

const CHECKLIST: { id: string; text: string }[] = [
  { id: "subjects", text: "Choose the subjects you will write" },
  { id: "centre", text: "Find an examination centre near you" },
  { id: "id", text: "Get your identity document ready (confirm accepted documents with ECZ)" },
  { id: "fee", text: "Confirm the current entry fee and payment process with ECZ" },
  { id: "register", text: "Register with ECZ before the published deadline" },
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
  "Food and Nutrition": "Food and Nutrition", "Home Management": "Home Management",
  "Physical Education": "Physical Education",
};

const WHAT_GCE_ASKS: string[] = [
  "GCE is the ECZ examination route for private candidates. The Grade 12 learning catalogue in Kasukulu is used as the starting point for revision.",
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
  onOpenDestination: (dest: HomeDestination) => void;
}

export function GceHub({ grade, progress, onOpenDestination }: Props) {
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

  const update = (patch: Partial<GceDetails>) => {
    const next = { ...gce, ...patch };
    setGce(next);
    saveGce(next);
  };

  if (!gce.enabled) {
    return (
      <section aria-label="GCE Wing setup" className="relative overflow-hidden rounded-3xl border border-amber-300 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-5 sm:p-7 text-white shadow-lg space-y-5">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-amber-400/15 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
              <Sparkles className="h-3.5 w-3.5" /> Separate private-candidate pathway
            </span>
            <h2 className="flex items-center gap-2 text-2xl font-black tracking-tight">
              <GraduationCap className="h-7 w-7 text-amber-300" /> GCE Wing
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300">
              Prepare for your ECZ General Certificate of Education as a private candidate with a subject-based study plan, guided revision, practice papers and mock exams.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 sm:min-w-36">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">Study pathway</p>
            <p className="mt-1 text-sm font-bold text-amber-200">Grade 12 GCE</p>
            <p className="text-xs text-slate-400">Private candidates</p>
          </div>
        </div>

        {!setupOpen ? (
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-amber-300/25 bg-white/5 p-4">
            <div>
              <p className="font-bold text-white">Are you writing the ECZ GCE?</p>
              <p className="mt-1 text-xs text-slate-300">Set up your subjects and attempt type to open your GCE dashboard.</p>
            </div>
            <button type="button" onClick={openSetup} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-300 px-5 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-200">
              Set up my GCE Wing <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : (
          <div className="relative space-y-4 rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-5">
            <div>
              <h3 className="text-base font-bold text-white">Set up your GCE study profile</h3>
              <p className="mt-1 text-xs text-slate-300">Choose the subjects you intend to enter. You can update these later.</p>
            </div>
            <fieldset className="space-y-2">
              <legend className="text-xs font-bold uppercase tracking-wide text-amber-200">Your subjects ({draftSubjects.length}/{GCE_MAX_EXAM_SUBJECTS} maximum)</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {availableSubjects.map((subject) => {
                  const checked = draftSubjects.includes(subject.name);
                  const atLimit = draftSubjects.length >= GCE_MAX_EXAM_SUBJECTS && !checked;
                  return (
                    <label key={subject.id} className={`flex cursor-pointer items-start gap-2 rounded-xl border px-3 py-2.5 text-sm transition ${checked ? "border-amber-300 bg-amber-300/15 text-white" : "border-white/10 bg-slate-900/50 text-slate-200 hover:border-white/30"} ${atLimit ? "opacity-50" : ""}`}>
                      <input type="checkbox" checked={checked} disabled={atLimit} onChange={() => setDraftSubjects((prev) => checked ? prev.filter((s) => s !== subject.name) : prev.length < GCE_MAX_EXAM_SUBJECTS ? [...prev, subject.name] : prev)} className="mt-0.5 h-4 w-4 accent-amber-400" />
                      <span className="min-w-0 flex-1"><span className="block">{subject.name}</span><span className="block text-[10px] text-slate-400">ECZ {subject.code} · {subject.syllabusStatus === "partial" ? "Kasukulu topics available — syllabus audit pending" : "Kasukulu lessons not yet built"}</span></span>
                    </label>
                  );
                })}
              </div>
              {availableSubjects.length === 0 && <p className="text-xs text-amber-100">The GCE subject catalogue is not available right now. Please try again later.</p>}
            </fieldset>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="space-y-1.5 text-xs font-semibold text-slate-200">
                Are you writing for the first time or rewriting?
                <select value={draftAttempt} onChange={(e) => setDraftAttempt(e.target.value as "first" | "resit")} className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2.5 text-sm text-white">
                  <option value="first">First attempt</option>
                  <option value="resit">Rewriting / resit</option>
                </select>
              </label>
              <label className="space-y-1.5 text-xs font-semibold text-slate-200">
                Have you registered with ECZ?
                <select value={draftRegistered} onChange={(e) => setDraftRegistered(e.target.value as "yes" | "not-yet" | "")} className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2.5 text-sm text-white">
                  <option value="">Not sure / not answered</option>
                  <option value="yes">Yes, I have registered</option>
                  <option value="not-yet">Not yet</option>
                </select>
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={draftSubjects.length === 0} onClick={saveSetup} className="min-h-10 rounded-xl bg-amber-300 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-40">Save and open GCE Wing</button>
              <button type="button" onClick={() => setSetupOpen(false)} className="min-h-10 rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10">Cancel</button>
            </div>
            {draftSubjects.length === 0 && <p className="text-xs text-amber-100">Select between one and nine subjects to continue.</p>}
            <p className="text-[11px] leading-relaxed text-slate-400">The subjects shown are those currently available in Kasukulu's Grade 12 catalogue. Confirm your examination entries and subject codes with ECZ.</p>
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
    return { sub, total: topics.length, done };
  });
  const left = rows.reduce((n, r) => n + Math.max(0, r.total - r.done), 0);
  const days = daysUntil(gce.examDate);
  const weeks = days !== null && days > 0 ? Math.max(1, Math.ceil(days / 7)) : null;
  const perWeek = weeks ? Math.ceil(left / weeks) : null;

  return (
    <section aria-label="GCE Wing" className="relative overflow-hidden rounded-3xl border border-amber-300 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-5 sm:p-7 text-white shadow-lg space-y-5">
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-amber-400/15 blur-3xl" />
      {setupOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/70 p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="gce-edit-title">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-amber-200 bg-slate-950 p-5 text-white shadow-2xl sm:p-6">
            <div className="mb-4"><h3 id="gce-edit-title" className="text-lg font-black">Edit your GCE study profile</h3><p className="mt-1 text-xs text-slate-300">Update the subjects and registration details for your GCE preparation.</p></div>
            <fieldset className="space-y-2"><legend className="text-xs font-bold uppercase tracking-wide text-amber-200">Subjects ({draftSubjects.length}/{GCE_MAX_EXAM_SUBJECTS} maximum)</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {availableSubjects.map((subject) => {
                  const checked = draftSubjects.includes(subject.name);
                  const atLimit = draftSubjects.length >= GCE_MAX_EXAM_SUBJECTS && !checked;
                  return <label key={subject.id} className={checked ? "flex cursor-pointer items-start gap-2 rounded-xl border border-amber-300 bg-amber-300/15 px-3 py-2.5 text-sm" : "flex cursor-pointer items-start gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm"}><input type="checkbox" checked={checked} disabled={atLimit} onChange={() => setDraftSubjects((prev) => checked ? prev.filter((s) => s !== subject.name) : prev.length < GCE_MAX_EXAM_SUBJECTS ? [...prev, subject.name] : prev)} className="mt-0.5 h-4 w-4 accent-amber-400" /><span><span className="block">{subject.name}</span><span className="block text-[10px] text-slate-400">ECZ {subject.code} · {subject.syllabusStatus === "partial" ? "Syllabus audit pending" : "Lessons not yet built"}</span></span></label>;
                })}
              </div>
            </fieldset>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs font-semibold text-slate-200">Attempt<select value={draftAttempt} onChange={(e) => setDraftAttempt(e.target.value as "first" | "resit")} className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-sm text-white"><option value="first">First attempt</option><option value="resit">Rewriting / resit</option></select></label>
              <label className="space-y-1.5 text-xs font-semibold text-slate-200">ECZ registration<select value={draftRegistered} onChange={(e) => setDraftRegistered(e.target.value as "yes" | "not-yet" | "")} className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-sm text-white"><option value="">Not sure / not answered</option><option value="yes">Registered</option><option value="not-yet">Not yet</option></select></label>
            </div>
            <div className="mt-5 flex flex-wrap gap-2"><button type="button" disabled={draftSubjects.length === 0} onClick={saveSetup} className="rounded-xl bg-amber-300 px-4 py-2.5 text-sm font-bold text-slate-950 disabled:opacity-40">Save changes</button><button type="button" onClick={() => setSetupOpen(false)} className="rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white">Cancel</button></div>
          </div>
        </div>
      )}
      <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
            <GraduationCap className="h-3.5 w-3.5" /> ECZ private candidates
          </span>
          <h2 className="text-2xl font-black tracking-tight">Your GCE Wing</h2>
          <p className="text-sm text-slate-300">A focused revision space for your {gce.attempt === "resit" ? "GCE resit" : "first GCE attempt"}.</p>
        </div>
        <button type="button" onClick={openSetup} className="min-h-10 rounded-xl border border-amber-200/30 bg-white/5 px-4 py-2 text-xs font-bold text-amber-100 hover:bg-white/10">Edit GCE profile</button>
      </div>

      {gce.registered === "not-yet" && (
        <p className="rounded-xl border border-amber-200/30 bg-amber-300/10 p-3 text-xs leading-relaxed text-amber-100">
          You have not registered yet. Confirm this year's dates, fees, entry requirements and deadline directly with ECZ or an authorised examination centre.
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3"><p className="text-[10px] uppercase tracking-wide text-slate-400">Subjects</p><p className="mt-1 text-2xl font-black text-amber-200 tabular-nums">{gce.subjects.length}</p></div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3"><p className="text-[10px] uppercase tracking-wide text-slate-400">Topics left</p><p className="mt-1 text-2xl font-black text-white tabular-nums">{left}</p></div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3"><p className="text-[10px] uppercase tracking-wide text-slate-400">Topics per week</p><p className="mt-1 text-2xl font-black text-white tabular-nums">{perWeek ?? "—"}</p></div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3"><p className="text-[10px] uppercase tracking-wide text-slate-400">Registration</p><p className="mt-1 text-sm font-bold text-white">{gce.registered === "yes" ? "Registered" : gce.registered === "not-yet" ? "Not yet" : "Not set"}</p></div>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
        <CalendarClock className="h-4 w-4 text-amber-200" />
        <label className="inline-flex items-center gap-2 text-xs text-slate-200">Exam date
          <input type="date" value={gce.examDate} onChange={(e) => update({ examDate: e.target.value })} className="rounded-lg border border-white/15 bg-slate-950 px-2 py-1.5 text-xs text-white" />
        </label>
        {days !== null && days > 0 && <span className="text-sm font-bold text-amber-200">{days} days left ({weeks} weeks)</span>}
        {days !== null && days <= 0 && <span className="text-xs text-slate-300">That date has passed. Update your exam date.</span>}
      </div>

      <section className="rounded-2xl border border-emerald-300/25 bg-emerald-300/10 p-4 space-y-3">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-emerald-200">ECZ 2027 candidate update</p>
          <p className="mt-1 text-sm font-bold text-white">Registration: 16 November 2026 – 26 February 2027</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-200">The published 2027 ECZ guidelines state that GCE candidates may enter up to 9 subjects, must have an NRC or valid passport, and must be entered through a registered examination centre. Verify your details when ECZ sends the SMS/email link. The published GCE examination fee is K200 per subject.</p>
          <p className="mt-2 text-[11px] text-amber-100">These are 2027 registration details, not a guarantee that registration is still open after the published deadline. Always check ECZ for later notices.</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <a href="https://www.exams-council.org.zm/wp-content/uploads/2026/11/2027-GUIDELINES-AND-REGULATIONS-ON-CANDIDATE-REGISTRATION.pdf" target="_blank" rel="noreferrer" className="rounded-lg bg-emerald-300 px-3 py-2 font-bold text-slate-950">Read official 2027 rules ↗</a>
          <a href="https://www.exams-council.org.zm/gce/" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-3 py-2 font-semibold text-white">ECZ GCE updates ↗</a>
          <a href="https://www.exams-council.org.zm/approved-centres/" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-3 py-2 font-semibold text-white">ECZ approved centres ↗</a>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-amber-200">Find an examination centre near your community</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">Enter your town, township or district. Kasukulu will open a nearby centre search in Maps. Check the centre against ECZ's approved-centres list and confirm that it is accepting GCE candidates for your subjects, especially practical subjects.</p>
        </div>
        <label className="block text-xs font-semibold text-slate-200">Your town / community / district
          <input value={gce.community ?? ""} onChange={(e) => update({ community: e.target.value })} placeholder="e.g. Chilenje, Lusaka or Chongwe" className="mt-1.5 w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder:text-slate-500" />
        </label>
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`ECZ GCE examination centres near ${gce.community || "Lusaka"}, Zambia`)}`} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center rounded-xl bg-amber-300 px-4 py-2 text-xs font-extrabold text-slate-950">Search nearby GCE centres in Maps ↗</a>
        <p className="text-[10px] leading-relaxed text-slate-400">Maps results are discovery leads, not ECZ approval. Confirm the centre's current approval directly with ECZ before paying or registering.</p>
      </section>

      <section className="rounded-2xl border border-red-300/20 bg-red-300/5 p-4 space-y-2">
        <p className="text-xs font-black uppercase tracking-wide text-red-200">ECZ examination room rules</p>
        <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-200">
          <li>Do not take phones, notes, textbooks, unauthorised printed material or programmable calculators into the examination room.</li>
          <li>Do not start before the invigilator's instruction or continue after the stop instruction.</li>
          <li>Do not communicate, copy, exchange scripts, impersonate another candidate or receive unauthorised help.</li>
          <li>Do not remove question papers or answer booklets; submit your script to the invigilator.</li>
          <li>Write your examination number correctly and follow all instructions on the paper and answer booklet.</li>
        </ul>
        <p className="text-[10px] leading-relaxed text-slate-400">ECZ warns that malpractice can lead to cancellation of results and other penalties. Read the official candidate warning before the examination.</p>
        <a href="https://www.exams-council.org.zm/wp-content/uploads/2024/07/CANDIDATES-BEWARE-2.pdf" target="_blank" rel="noreferrer" className="text-xs font-bold text-amber-200 underline">Open ECZ candidate warning ↗</a>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2">
        <p className="text-xs font-black uppercase tracking-wide text-amber-200">Registration steps learners should follow</p>
        <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-slate-200">
          <li>Contact an ECZ-registered GCE examination centre and confirm it can enter your selected subjects.</li>
          <li>Prepare your NRC or valid passport details, full names and a clear passport-style portrait.</li>
          <li>Ask the centre to pre-enter your details and subjects in ECZ's Online Candidate Registration System (OCRS).</li>
          <li>Check the verification link sent by SMS/email. Correct any mistakes before confirming.</li>
          <li>Pay only through the official ECZ payment channels after checking your entries; keep the receipt.</li>
          <li>Confirm that the centre/ECZ has accepted your entry and later check your examination slip and timetable.</li>
        </ol>
        <a href="https://systems.exams-council.org.zm/" target="_blank" rel="noreferrer" className="text-xs font-bold text-amber-200 underline">Open ECZ candidate systems ↗</a>
      </section>

      <section className="space-y-3 rounded-2xl border border-amber-300/30 bg-amber-300/5 p-4">
        <div><p className="text-xs font-black uppercase tracking-wide text-amber-200">Practical preparation · GCE Wing</p><h3 className="mt-1 text-base font-black text-white">Read the guide before each practical</h3><p className="mt-1 text-xs leading-relaxed text-slate-300">Guides appear for your selected GCE subjects where Kasukulu has a matching practice activity. They are revision aids, not official ECZ practical tasks or a substitute for centre-based assessment.</p></div>
        <div className="space-y-2">
          {gce.subjects.filter((subject) => GCE_PRACTICAL_GUIDE_KEYS[subject] && (PRACTICAL_GUIDES[GCE_PRACTICAL_GUIDE_KEYS[subject]] ?? []).length > 0).map((subject) => {
            const key = GCE_PRACTICAL_GUIDE_KEYS[subject];
            const guides = PRACTICAL_GUIDES[key] ?? [];
            return <details key={subject} className="rounded-xl border border-white/10 bg-slate-950/60 p-3">
              <summary className="cursor-pointer text-sm font-bold text-white">{subject} · {guides.length} practice guides</summary>
              <div className="mt-3 space-y-3">
                <div className="rounded-lg bg-amber-300/10 p-3 text-xs text-amber-100"><strong>Before you begin:</strong> confirm the exact paper/component with your ECZ syllabus and examination centre; read the objective, materials, safety notes and method; practise recording real results and explaining conclusions. Never carry out hazardous work without qualified supervision.</div>
                {guides.map((guide) => <details key={guide.title} className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <summary className="cursor-pointer text-xs font-semibold text-amber-100">{guide.title}</summary>
                  <div className="mt-2 space-y-2 text-xs leading-relaxed text-slate-200">
                    <p><strong className="text-white">Aim:</strong> {guide.objective}</p>
                    <div><strong className="text-white">Materials:</strong><ul className="list-disc pl-5">{guide.materials.map((item) => <li key={item}>{item}</li>)}</ul></div>
                    <div><strong className="text-white">Method:</strong><ol className="list-decimal pl-5">{guide.steps.map((step) => <li key={step}>{step}</li>)}</ol></div>
                    <div><strong className="text-white">Record:</strong> {guide.record.join(" · ")}</div>
                    <div><strong className="text-white">Check your understanding:</strong><ol className="list-decimal pl-5">{guide.questions.map((question) => <li key={question}>{question}</li>)}</ol></div>
                    <div className="rounded-lg bg-red-300/10 p-2 text-red-100"><strong>Safety:</strong><ul className="list-disc pl-5">{guide.safety.map((rule) => <li key={rule}>{rule}</li>)}</ul></div>
                  </div>
                </details>)}
              </div>
            </details>;
          })}
          {gce.subjects.every((subject) => !GCE_PRACTICAL_GUIDE_KEYS[subject] || !(PRACTICAL_GUIDES[GCE_PRACTICAL_GUIDE_KEYS[subject]] ?? []).length) && <p className="rounded-xl bg-white/5 p-3 text-xs text-slate-300">No prepared practical guide matches your selected subjects yet. Your written revision resources remain available.</p>}
        </div>
        <p className="text-[11px] leading-relaxed text-amber-100">ECZ's published GCE registration guidance says candidates taking subjects with a practical component should enter through centres with facilities for conducting the practical. Confirm the subject, component and centre directly with ECZ before registration.</p>
      </section>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2"><p className="text-xs font-bold uppercase tracking-wide text-amber-200">Your subject progress</p><span className="text-[11px] text-slate-400">{rows.length} selected</span></div>
        {rows.map((r) => (
          <div key={r.sub} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex justify-between gap-3 text-xs"><span className="font-semibold text-white">{r.sub}</span><span className="text-slate-300">{r.done}/{r.total} topics</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-emerald-400 transition-all" style={{ width: `${r.total ? Math.round((r.done / r.total) * 100) : 0}%` }} /></div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => onOpenDestination({ tab: "papers" })} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-amber-300 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-200"><FileText className="h-4 w-4" /> GCE past papers</button>
        <button type="button" onClick={() => onOpenDestination({ tab: "exams" })} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"><ClipboardList className="h-4 w-4" /> Mock exam</button>
        <button type="button" onClick={() => onOpenDestination({ tab: "topics" })} className="min-h-10 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/10">Open My Classroom</button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <button type="button" onClick={() => setShowAsks((v) => !v)} aria-expanded={showAsks} className="flex w-full items-center justify-between text-left text-sm font-bold text-white">
          How to approach GCE questions <ChevronDown className={`h-4 w-4 transition-transform ${showAsks ? "rotate-180" : ""}`} />
        </button>
        {showAsks && <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-slate-300">{WHAT_GCE_ASKS.map((t) => <li key={t}>{t}</li>)}</ul>}
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-amber-200">Your GCE checklist</p>
        <ul className="space-y-2">
          {CHECKLIST.map((item) => {
            const on = gce.done.includes(item.id);
            return <li key={item.id}><button type="button" onClick={() => update({ done: on ? gce.done.filter((x) => x !== item.id) : [...gce.done, item.id] })} className="flex items-start gap-2 text-left text-xs leading-relaxed text-slate-200"><span className="mt-0.5 shrink-0">{on ? <CheckSquare className="h-4 w-4 text-emerald-300" /> : <Square className="h-4 w-4 text-slate-500" />}</span><span className={on ? "text-slate-400 line-through" : ""}>{item.text}</span></button></li>;
          })}
        </ul>
      </div>
      <button type="button" onClick={() => update({ enabled: false })} className="text-[11px] text-slate-400 underline hover:text-white">I am not writing GCE (hide this wing)</button>
    </section>
  );
}
