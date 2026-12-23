import { useEffect, useState } from "react";
import type { PracticalGuide } from "../data/practicalActivities";

type Props = { subject: string; grade: string; guides: PracticalGuide[]; onAddToLogbook?: (title: string, notes: string) => void };
type Tab = "demo" | "materials" | "scenario";

export function PracticalClassroomTools({ subject, grade, guides, onAddToLogbook }: Props) {
  const [tab, setTab] = useState<Tab>("demo");
  const [guideTitle, setGuideTitle] = useState(guides[0]?.title ?? "");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [scenarioSaved, setScenarioSaved] = useState(false);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const guide = guides.find((item) => item.title === guideTitle) ?? guides[0];
  const steps = guide?.steps ?? [];
  const materials = guide?.materials ?? [];
  const storageKey = "kasukulu_practical_classroom_" + grade + "_" + subject.toLowerCase().replace(/[^a-z0-9]+/g, "_");

  useEffect(() => {
    try { const saved = JSON.parse(localStorage.getItem(storageKey) || "{}"); setChecked(saved.checked || {}); }
    catch { /* Local storage may be unavailable; all guides still work. */ }
  }, [storageKey]);
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify({ checked })); }
    catch { /* Keep the checklist usable if storage is unavailable. */ }
  }, [storageKey, checked]);
  useEffect(() => { setStep(0); setAnswers({}); setScenarioSaved(false); }, [guideTitle]);

  return <section className="space-y-3 rounded-2xl border border-emerald-200 bg-white p-3 sm:p-4">
    <div><h3 className="text-base font-black text-slate-900">Practical classroom</h3><p className="mt-1 text-xs text-slate-600">Guided demonstrations, materials preparation and exam-style scenarios for {subject}. Your materials checklist is saved on this device for offline revision after the page has loaded.</p></div>
    <div className="flex gap-2 overflow-x-auto pb-1">
      <button type="button" onClick={() => setTab("demo")} className={"shrink-0 rounded-full px-3 py-2 text-xs font-bold " + (tab === "demo" ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-700")}>Step-by-step demo</button>
      <button type="button" onClick={() => setTab("materials")} className={"shrink-0 rounded-full px-3 py-2 text-xs font-bold " + (tab === "materials" ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-700")}>Materials checklist</button>
      <button type="button" onClick={() => setTab("scenario")} className={"shrink-0 rounded-full px-3 py-2 text-xs font-bold " + (tab === "scenario" ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-700")}>Exam scenario</button>
    </div>
    <label className="block text-xs font-bold text-slate-700">Choose a practical<select value={guideTitle} onChange={(event) => setGuideTitle(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-2.5 text-sm">{guides.map((item) => <option key={item.title} value={item.title}>{item.title}</option>)}</select></label>
    {!guide ? <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900">No prepared activity is available yet. Ask your teacher to demonstrate the required task.</p> : <>
      {tab === "demo" && <div className="space-y-3 rounded-xl bg-emerald-50 p-3">
        <div className="flex items-center justify-between gap-2"><h4 className="text-sm font-black text-emerald-950">Teacher demonstration sequence</h4><span className="text-xs font-bold text-emerald-800">Step {Math.min(step + 1, steps.length)} of {steps.length}</span></div>
        <p className="text-xs text-emerald-900">Ask your teacher to demonstrate unfamiliar or hazardous techniques first. Observe before practising, and only handle equipment when authorised.</p>
        {steps.length > 0 && <div className="rounded-2xl border border-emerald-200 bg-white p-4"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-700 text-lg font-black text-white">{step + 1}</div><p className="mt-3 text-sm font-semibold leading-relaxed text-slate-800">{steps[step]}</p><div className="mt-4 flex items-center justify-between gap-2"><button type="button" disabled={step === 0} onClick={() => setStep((n) => Math.max(0, n - 1))} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold disabled:opacity-40">Previous</button><button type="button" disabled={step >= steps.length - 1} onClick={() => setStep((n) => Math.min(steps.length - 1, n + 1))} className="rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white disabled:opacity-40">Next step</button></div></div>}
        <div className="flex flex-wrap gap-1.5">{steps.map((item, index) => <button key={item} type="button" onClick={() => setStep(index)} className={"h-8 min-w-8 rounded-lg px-2 text-xs font-bold " + (step === index ? "bg-emerald-800 text-white" : "bg-white text-slate-700")}>{index + 1}</button>)}</div>
      </div>}
      {tab === "materials" && <div className="space-y-3 rounded-xl bg-slate-50 p-3"><div><h4 className="text-sm font-black text-slate-900">Prepare before starting</h4><p className="mt-1 text-xs text-slate-600">Check availability and condition with your teacher. Your ticks are saved locally on this device.</p></div>{materials.map((item) => <label key={item} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-700"><input type="checkbox" checked={!!checked[guide.title + "|" + item]} onChange={(event) => setChecked((all) => ({ ...all, [guide.title + "|" + item]: event.target.checked }))} />{item}</label>)}<p className="rounded-xl bg-emerald-100 p-3 text-xs font-bold text-emerald-950">{materials.filter((item) => checked[guide.title + "|" + item]).length} of {materials.length} materials checked</p><p className="text-[11px] text-amber-900">Never substitute or handle chemicals, blades, hot equipment, machinery or electrical items without teacher approval.</p></div>}
      {tab === "scenario" && <div className="space-y-3 rounded-xl bg-slate-50 p-3"><h4 className="text-sm font-black text-slate-900">Practical examination scenario</h4><p className="text-xs text-slate-600">Revision exercise only; this is not an official ECZ paper or marking scheme.</p><div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-950"><b>Candidate task:</b> You have been asked to carry out {guide.title}. Explain how you would prepare, work safely, follow the method and record reliable evidence.</div>{[["aim","1. State the aim."],["apparatus","2. Name the main apparatus and materials."],["safety","3. Give two safety precautions."],["method","4. Describe the method in order."],["evidence","5. State the observations or results to record."],["conclusion","6. Explain how you would conclude from the evidence."]].map(([key,label]) => <label key={key} className="block text-xs font-bold text-slate-700">{label}<textarea value={answers[key] || ""} onChange={(event) => setAnswers((all) => ({ ...all, [key]: event.target.value }))} rows={2} className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 font-normal" /></label>)}<button type="button" disabled={!Object.values(answers).some((value) => value.trim())} onClick={() => { const notes = Object.entries(answers).map(([key,value]) => key.toUpperCase() + ": " + value).join("\n\n"); if (onAddToLogbook) onAddToLogbook("Practical scenario: " + guide.title, notes); else { try { const k = "kasukulu_gce_practical_logbook_v1"; const old = JSON.parse(localStorage.getItem(k) || "[]"); old.unshift({ subject, grade, activity: guide.title, notes, date: new Date().toISOString() }); localStorage.setItem(k, JSON.stringify(old.slice(0, 100))); } catch { /* GCE scenario remains available for review on screen. */ } } setScenarioSaved(true); }} className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white disabled:opacity-40">Save answers to logbook</button>{scenarioSaved && <p className="text-xs font-bold text-emerald-800">Saved to your practical logbook.</p>}</div>}
    </>}
  </section>;
}
