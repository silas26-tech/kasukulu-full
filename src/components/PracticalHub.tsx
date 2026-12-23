import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, BookOpen, CheckCircle2, ClipboardCheck, ClipboardList, Plus, Save, Sprout } from "lucide-react";
import type { GradeLevel, SyllabusTopic } from "../data/curriculum";
import { getPracticalGradeInfo } from "../data/practicalCurriculumMap";
import { PRACTICAL_GUIDES } from "../data/practicalActivities";
import { PracticalLearningTools } from "./PracticalLearningTools";
import { PracticalReference } from "./PracticalReference";
import { PracticalExamGuide } from "./PracticalExamGuide";
import { PracticalClassroomTools } from "./PracticalClassroomTools";
import { PracticalGraphPlotter } from "./PracticalGraphPlotter";
import { listenToMyPracticalLogbooks, saveMyPracticalLogbook, type PracticalLogbooks } from "../firebase";

type Props = { grade: GradeLevel; topics: SyllabusTopic[]; uid?: string | null; onBackHome: () => void };

type LogEntry = { id: string; activity: string; date: string; status: "planned" | "in-progress" | "completed"; observations: string; conclusion: string };

const PRACTICAL_SUBJECTS = [
  { name: "Biology", group: "Sciences" },
  { name: "Chemistry", group: "Sciences" },
  { name: "Physics", group: "Sciences" },
  { name: "Agricultural Science", group: "Sciences" },
  { name: "Geography", group: "Humanities" },
  { name: "Computer Studies", group: "Technology" },
  { name: "Art and Design", group: "Creative" },
  { name: "Musical Arts Education", group: "Creative" },
  { name: "Design and Technology", group: "Creative" },
  { name: "Fashion and Fabrics", group: "Creative" },
  { name: "Food and Nutrition", group: "Home and Life Skills" },
  { name: "Hospitality Management", group: "Home and Life Skills" },
  { name: "Travel and Tourism", group: "Humanities" },
  { name: "Home Management", group: "Home and Life Skills" },
  { name: "Physical Education", group: "Sport" },
] as const;

const STORAGE_KEY = "kasukulu_my_practicals_v1";
const subjectDocId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const subjectNameFromDocId = (id: string) => PRACTICAL_SUBJECTS.find((s) => subjectDocId(s.name) === id)?.name;
function loadLogbooks(): Record<string, LogEntry[]> {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch { return {}; }
}
function today() { return new Date().toISOString().slice(0, 10); }

export function PracticalHub({ grade, topics, uid, onBackHome }: Props) {
  const [logbooks, setLogbooks] = useState<Record<string, LogEntry[]>>(loadLogbooks);
  const [cloudReady, setCloudReady] = useState(false);
  const [cloudError, setCloudError] = useState("");
  const [cloudSaved, setCloudSaved] = useState(false);
  const [dirty, setDirty] = useState(false);
  const firstSnapshot = useRef(true);
  const [selected, setSelected] = useState<string>(PRACTICAL_SUBJECTS[0].name);
  const [draftActivity, setDraftActivity] = useState("");
  const [draftNotes, setDraftNotes] = useState("");
  const [resultSheets, setResultSheets] = useState<Record<string, string[]>>({});
  useEffect(() => {
    if (!uid) { setCloudReady(false); return; }
    setCloudReady(false);
    setCloudError("");
    firstSnapshot.current = true;
    const stop = listenToMyPracticalLogbooks(uid, (cloudData: PracticalLogbooks) => {
      const cloud: Record<string, LogEntry[]> = {};
      Object.entries(cloudData).forEach(([id, entries]) => {
        const name = subjectNameFromDocId(id);
        if (name) cloud[name] = entries;
      });
      if (firstSnapshot.current) {
        firstSnapshot.current = false;
        const local = loadLogbooks();
        const merged: Record<string, LogEntry[]> = { ...cloud };
        Object.entries(local).forEach(([subject, entries]) => {
          const byId = new Map((merged[subject] ?? []).map((entry) => [entry.id, entry]));
          entries.forEach((entry) => { if (!byId.has(entry.id)) byId.set(entry.id, entry); });
          merged[subject] = Array.from(byId.values()).sort((a, b) => b.date.localeCompare(a.date));
        });
        setLogbooks(merged);
        setDirty(JSON.stringify(merged) !== JSON.stringify(cloud));
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)); } catch { /* cloud remains available */ }
      } else {
        setLogbooks(cloud);
        setDirty(false);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cloud)); } catch { /* cloud remains available */ }
      }
      setCloudReady(true);
      setCloudError("");
    }, (error) => {
      setCloudError(error.message || "Cloud sync is unavailable. Your device copy is still saved.");
      setCloudReady(true);
    });
    return stop;
  }, [uid]);

  useEffect(() => {
    if (!uid || !cloudReady || cloudError || !dirty) return;
    const timer = window.setTimeout(() => {
      const saves = Object.entries(logbooks).filter(([, entries]) => entries.length > 0).map(([subject, entries]) =>
        saveMyPracticalLogbook(uid, subjectDocId(subject), entries)
      );
      Promise.all(saves).then(() => { setCloudSaved(true); setDirty(false); }).catch(() => {
        setCloudSaved(false);
        setCloudError("Could not sync your logbook. Check your connection and Firestore rules.");
      });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [uid, cloudReady, cloudError, logbooks, dirty]);

  const gradeInfo = getPracticalGradeInfo(grade);
  const visiblePracticalSubjects = PRACTICAL_SUBJECTS.filter((s) => gradeInfo.subjects.includes(s.name));
  const subjects = useMemo(() => visiblePracticalSubjects.map((s) => {
    const entries = logbooks[s.name] ?? [];
    return { ...s, entries, completed: entries.filter((e) => e.status === "completed").length };
  }), [logbooks, gradeInfo.subjects.join("|")]);
  const active = subjects.find((s) => s.name === selected) ?? subjects[0] ?? { name: "No grade-mapped subject", group: "", entries: [], completed: 0 };
  const subjectTopics = topics.filter((t) => t.subject.toLowerCase() === selected.toLowerCase());
  const totalEntries = subjects.reduce((n, s) => n + s.entries.length, 0);
  const completedEntries = subjects.reduce((n, s) => n + s.completed, 0);

  const persist = (next: Record<string, LogEntry[]>) => {
    setCloudSaved(false);
    setDirty(true);
    setLogbooks(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* keep current session usable */ }
  };
  const addEntry = (activity: string, notes = draftNotes) => {
    const clean = activity.trim();
    if (!clean) return;
    const entry: LogEntry = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, activity: clean, date: today(), status: "planned", observations: notes.trim(), conclusion: "" };
    persist({ ...logbooks, [selected]: [entry, ...(logbooks[selected] ?? [])] });
    setDraftActivity("");
    setDraftNotes("");
  };
  const updateEntry = (id: string, patch: Partial<LogEntry>) => {
    persist({ ...logbooks, [selected]: (logbooks[selected] ?? []).map((e) => e.id === id ? { ...e, ...patch } : e) });
  };

  return <div className="mx-auto max-w-5xl space-y-5 pb-6">
    <button type="button" onClick={onBackHome} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"><ArrowLeft className="h-4 w-4" /> Back to Home</button>
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-900 p-5 text-white shadow-lg sm:p-7">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-200"><ClipboardCheck className="h-4 w-4" /> Kasukulu practical learning</div>
      <h1 className="mt-3 text-3xl font-black tracking-tight">My Practicals</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-emerald-50">Practise step by step, keep your observations and record your progress in one logbook for each practical subject. No generated videos or AI calls are needed.</p>
      <div className="mt-5 grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-white/10 bg-white/10 p-3"><p className="text-[10px] uppercase text-emerald-100">Subjects</p><p className="mt-1 text-2xl font-black">{subjects.length}</p></div>
        <div className="rounded-2xl border border-white/10 bg-white/10 p-3"><p className="text-[10px] uppercase text-emerald-100">Activities logged</p><p className="mt-1 text-2xl font-black">{totalEntries}</p></div>
        <div className="rounded-2xl border border-white/10 bg-white/10 p-3"><p className="text-[10px] uppercase text-emerald-100">Completed</p><p className="mt-1 text-2xl font-black">{completedEntries}</p></div>
      </div>
    </section>
    <div className={`rounded-2xl border px-4 py-3 text-xs ${!uid ? "border-amber-200 bg-amber-50 text-amber-900" : cloudError ? "border-red-200 bg-red-50 text-red-800" : cloudReady && cloudSaved ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-sky-200 bg-sky-50 text-sky-900"}`}>
      {!uid ? "Sign in to Kasukulu to sync your practical logbooks across your devices. This browser will keep a local copy until you sign in." : cloudError ? cloudError : !cloudReady ? "Connecting your practical logbooks to your Kasukulu account…" : cloudSaved ? "Your practical logbooks are synced to your Kasukulu account." : "Your logbook changes are being saved to your Kasukulu account."}
    </div>
    <section className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div><p className="text-[11px] font-black uppercase tracking-wide text-emerald-800">Read this before starting</p><h2 className="mt-1 text-base font-black text-slate-900">{gradeInfo.title}</h2></div>
        <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold text-emerald-800">{gradeInfo.sbaLabel}</span>
      </div>
      <p className="text-xs leading-relaxed text-slate-700">{gradeInfo.message}</p>
      <ol className="grid gap-2 text-xs text-slate-700 sm:grid-cols-2">
        <li className="rounded-xl bg-white p-3"><strong>1. Understand the task.</strong><span className="mt-1 block">Read the aim, expected outcome and questions before touching equipment.</span></li>
        <li className="rounded-xl bg-white p-3"><strong>2. Check materials and risks.</strong><span className="mt-1 block">Identify each item and read every safety precaution. Never improvise with chemicals, heat, blades or electricity.</span></li>
        <li className="rounded-xl bg-white p-3"><strong>3. Get supervision.</strong><span className="mt-1 block">Ask your teacher or a qualified adult before hands-on work, especially in a laboratory or workshop.</span></li>
        <li className="rounded-xl bg-white p-3"><strong>4. Follow the method.</strong><span className="mt-1 block">Work in order, measure carefully and record what you actually observe. Never invent results.</span></li>
        <li className="rounded-xl bg-white p-3"><strong>5. Present evidence.</strong><span className="mt-1 block">Use tables, units, labelled diagrams or graphs where appropriate.</span></li>
        <li className="rounded-xl bg-white p-3"><strong>6. Explain your findings.</strong><span className="mt-1 block">Answer the questions, state a conclusion supported by evidence and suggest improvements.</span></li>
      </ol>
      <p className="text-[11px] font-semibold text-amber-900">Kasukulu guides are for learning and revision. They do not replace school-supervised SBA, official ECZ practical assessments or centre requirements.</p>
    </section>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]">
      <section className="space-y-3">
        <div><h2 className="text-lg font-black text-slate-900">Practical subjects</h2><p className="text-xs text-slate-500">Choose a subject to open its logbook.</p></div>
        {subjects.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 p-4 text-xs leading-relaxed text-slate-600">No grade-verified practical guide set is available for {grade} yet. This prevents activities from another grade or syllabus from being presented as your required practical work.</p>}
        {subjects.map((s) => <button key={s.name} type="button" onClick={() => setSelected(s.name)} className={`w-full rounded-2xl border p-3 text-left transition ${selected === s.name ? "border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600" : "border-slate-200 bg-white hover:border-emerald-300"}`}>
          <span className="flex items-center justify-between gap-2"><span className="font-bold text-slate-900">{s.name}</span><span className="text-xs font-semibold text-emerald-700">{s.completed}/{s.entries.length} done</span></span>
          <span className="mt-1 block text-[11px] text-slate-500">{s.group}</span>
          <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-slate-100"><span className="block h-full rounded-full bg-emerald-600" style={{ width: `${s.entries.length ? (s.completed / s.entries.length) * 100 : 0}%` }} /></span>
        </button>)}
      </section>
      <section className="min-w-0 space-y-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex items-start gap-3"><span className="rounded-2xl bg-emerald-100 p-3 text-emerald-800"><ClipboardList className="h-6 w-6" /></span><div><p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Learner logbook · {grade}</p><h2 className="text-xl font-black text-slate-900">{active.name}</h2><p className="text-xs text-slate-500">Record what you did, what you observed and what you learned.</p></div></div>
        <PracticalReference subject={active.name} />
        <PracticalExamGuide subject={active.name} grade={grade} />
        <div className="rounded-2xl bg-slate-50 p-3"><h3 className="flex items-center gap-2 text-sm font-bold text-slate-800"><BookOpen className="h-4 w-4" /> Practical activities and guides</h3><p className="mt-1 text-xs text-slate-500">Open an activity for its objective, materials, procedure, results table and revision questions.</p><div className="mt-3 space-y-2">{(PRACTICAL_GUIDES[active.name] ?? []).map((guide) => <details key={guide.title} className="rounded-xl border border-slate-200 bg-white p-3"><summary className="cursor-pointer text-sm font-semibold text-slate-800">{guide.title}</summary><div className="mt-3 space-y-3 text-xs text-slate-700"><div className="rounded-xl border border-amber-200 bg-amber-50 p-3"><p className="font-bold text-amber-900">Before you begin this practical</p><ol className="mt-1 list-inside list-decimal space-y-1 text-amber-900"><li>Read the full method and identify the expected result.</li><li>Check every material and safety precaution.</li><li>Obtain teacher or qualified adult approval before hands-on work.</li><li>Prepare your results table and record only real observations.</li></ol></div><div><p className="font-bold text-emerald-800">Objective</p><p className="mt-1">{guide.objective}</p></div><div><p className="font-bold text-slate-800">Materials and equipment</p><ul className="mt-1 list-inside list-disc space-y-1">{guide.materials.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3"><p className="font-black text-emerald-900">How to carry out the practical · step by step</p><p className="mt-1 text-[11px] text-emerald-800">Read each step in order. Watch your teacher demonstrate unfamiliar techniques before handling equipment.</p><ol className="mt-3 grid gap-2 sm:grid-cols-2">{guide.steps.map((step, index) => <li key={step} className="flex gap-2 rounded-lg bg-white p-2.5 text-xs text-slate-700"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-[10px] font-black text-white">{index + 1}</span><span>{step}</span></li>)}</ol></div><div><p className="font-bold text-slate-800">Record your results</p><div className="mt-1 overflow-x-auto"><table className="min-w-full border-collapse text-left"><thead><tr>{guide.record.map((field) => <th key={field} className="border border-slate-200 bg-slate-50 px-2 py-1">{field}</th>)}</tr></thead><tbody><tr>{guide.record.map((field, index) => <td key={field} className="min-w-28 border border-slate-200 px-2 py-1"><input aria-label={field} value={resultSheets[guide.title]?.[index] ?? ""} onChange={(e) => setResultSheets((all) => ({ ...all, [guide.title]: Object.assign([], all[guide.title] ?? guide.record.map(() => ""), { [index]: e.target.value }) }))} placeholder="Enter result" className="w-full min-w-24 rounded border border-slate-200 px-2 py-1 text-xs" /></td>)}</tr></tbody></table></div></div><div><p className="font-bold text-slate-800">Think and answer</p><ol className="mt-1 list-inside list-decimal space-y-1">{guide.questions.map((question) => <li key={question}>{question}</li>)}</ol></div><div className="rounded-lg bg-amber-50 p-2"><p className="font-bold text-amber-900">Safety precautions</p><ul className="mt-1 list-inside list-disc space-y-1 text-amber-900">{guide.safety.map((rule) => <li key={rule}>{rule}</li>)}</ul></div><div className="flex flex-wrap gap-2"><button type="button" onClick={() => { setDraftActivity(guide.title); setDraftNotes(guide.objective + "\\n\\nResults: " + (resultSheets[guide.title] ?? []).map((value, index) => `${guide.record[index]}: ${value}`).join("; ")); }} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-800"><Plus className="h-4 w-4" /> Prepare logbook entry</button><button type="button" onClick={() => window.print()} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700">Print practical sheet</button></div></div></details>)}</div></div>
        <PracticalLearningTools subject={active.name} grade={grade} guides={PRACTICAL_GUIDES[active.name] ?? []} onAddToLogbook={(title, notes) => addEntry(title, notes)} />
        <PracticalGraphPlotter subject={active.name} grade={String(grade)} onAddToLogbook={(title, notes) => addEntry(title, notes)} />
        <PracticalClassroomTools subject={active.name} grade={grade} guides={PRACTICAL_GUIDES[active.name] ?? []} onAddToLogbook={(title, notes) => addEntry(title, notes)} />
        {subjectTopics.length > 0 && <div className="rounded-xl border border-sky-100 bg-sky-50 p-3"><p className="text-xs font-bold text-sky-900">Related Kasukulu syllabus topics</p><ul className="mt-1 list-inside list-disc space-y-1 text-xs text-sky-800">{subjectTopics.slice(0, 8).map((t) => <li key={t.id}>{t.title}</li>)}</ul></div>}
        <div className="space-y-2 rounded-2xl border border-slate-200 p-3">
          <label className="block text-xs font-bold text-slate-700">Activity / experiment<input value={draftActivity} onChange={(e) => setDraftActivity(e.target.value)} placeholder="Enter the practical you carried out" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-emerald-500" /></label>
          <label className="block text-xs font-bold text-slate-700">Observations / notes<textarea value={draftNotes} onChange={(e) => setDraftNotes(e.target.value)} placeholder="What did you do? What did you observe? Record measurements or results." rows={3} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-emerald-500" /></label>
          <button type="button" onClick={() => addEntry(draftActivity)} disabled={!draftActivity.trim()} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-40"><Plus className="h-4 w-4" /> Add to my logbook</button>
        </div>
        <div className="space-y-3"><div><h3 className="text-base font-black text-slate-900">My progress record</h3><p className="text-xs text-slate-500">Update each activity as you work through it.</p></div>
          {(active.entries ?? []).length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 p-5 text-center"><Sprout className="mx-auto h-7 w-7 text-emerald-600" /><p className="mt-2 text-sm font-bold text-slate-800">Your logbook is ready</p><p className="mt-1 text-xs text-slate-500">Add your first practical activity above.</p></div> : active.entries.map((entry) => <article key={entry.id} className="space-y-2 rounded-2xl border border-slate-200 p-3">
            <div className="flex flex-wrap items-start justify-between gap-2"><div><p className="text-sm font-bold text-slate-900">{entry.activity}</p><p className="text-[11px] text-slate-500">Recorded {entry.date}</p></div><select aria-label={`Progress for ${entry.activity}`} value={entry.status} onChange={(e) => updateEntry(entry.id, { status: e.target.value as LogEntry["status"] })} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-semibold"><option value="planned">Planned</option><option value="in-progress">In progress</option><option value="completed">Completed</option></select></div>
            <textarea aria-label={`Observations for ${entry.activity}`} value={entry.observations} onChange={(e) => updateEntry(entry.id, { observations: e.target.value })} placeholder="Observations and results..." rows={2} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
            <textarea aria-label={`Conclusion for ${entry.activity}`} value={entry.conclusion} onChange={(e) => updateEntry(entry.id, { conclusion: e.target.value })} placeholder="Conclusion: what did you learn?" rows={2} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
            {entry.status === "completed" && <p className="flex items-center gap-1 text-xs font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" /> Activity completed</p>}
          </article>)}
        </div>
        <p className="text-[11px] leading-relaxed text-amber-800">Important: this logbook supports practice and revision. It does not replace any ECZ-required practical or School-Based Assessment at an approved, properly equipped centre.</p>
      </section>
    </div>
  </div>;
}
