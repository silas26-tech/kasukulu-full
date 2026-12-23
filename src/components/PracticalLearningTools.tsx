import { useEffect, useMemo, useState } from "react";
import type { PracticalGuide } from "../data/practicalActivities";

type Props = { subject: string; grade: string; guides: PracticalGuide[]; onAddToLogbook: (title: string, notes: string) => void };
type ToolTab = "exam" | "lab" | "report" | "glossary" | "checklist";

const GLOSSARY: Record<string, string[]> = [
  ["Aim", "The purpose of an investigation: what you want to find out."],
  ["Apparatus", "The equipment and instruments used to carry out a practical."],
  ["Hypothesis", "A testable prediction about what may happen and why."],
  ["Independent variable", "The factor deliberately changed during an investigation."],
  ["Dependent variable", "The factor measured or observed as the independent variable changes."],
  ["Controlled variables", "Other factors kept the same to make a fair test."],
  ["Observation", "A fact noticed using the senses or an instrument; avoid guessing."],
  ["Measurement", "A quantity recorded with a number and an appropriate unit."],
  ["Accuracy", "How close a measurement is to the accepted or true value."],
  ["Reliability", "How consistent results are when a method is repeated."],
  ["Anomaly", "A result that does not fit the general pattern of the other results."],
  ["Conclusion", "A statement answering the aim using evidence from the results."],
  ["Evaluation", "A review of the method, limitations, errors and improvements."],
  ["Variable", "A factor that can change in an investigation."],
  ["Precaution", "An action taken to reduce risk and keep people or equipment safe."],
];

export function PracticalLearningTools({ subject, grade, guides, onAddToLogbook }: Props) {
  const [tab, setTab] = useState<ToolTab>("exam");
  const [examGuide, setExamGuide] = useState(guides[0]?.title ?? "");
  const [started, setStarted] = useState(false);
  const [seconds, setSeconds] = useState(15 * 60);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [selfMarks, setSelfMarks] = useState<Record<number, boolean>>({});
  const [solution, setSolution] = useState("plain");
  const [ph, setPh] = useState(7);
  const [circuitOn, setCircuitOn] = useState(false);
  const [report, setReport] = useState({ aim: "", hypothesis: "", variables: "", method: "", results: "", analysis: "", conclusion: "", evaluation: "" });
  const [resultSheets, setResultSheets] = useState<Record<string, string[]>>({});
  const [checklist, setChecklist] = useState<Record<string, boolean>>({});
  const currentGuide = guides.find((g) => g.title === examGuide) ?? guides[0];
  const questions = useMemo(() => currentGuide?.questions ?? [], [currentGuide]);
  const completedMarks = Object.values(selfMarks).filter(Boolean).length;

  useEffect(() => {
    if (!started || seconds <= 0) return;
    const timer = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [started, seconds > 0]);

  const resetExam = () => { setStarted(false); setSeconds(15 * 60); setAnswers({}); setSelfMarks({}); };
  const saveReport = () => {
    const text = ["PRACTICAL REPORT", `Subject: ${subject} · ${grade}`, `Activity: ${currentGuide?.title ?? "Practical investigation"}`, ...Object.entries(report).map(([key, value]) => `${key.toUpperCase()}: ${value}`)].join("\n\n");
    onAddToLogbook(`Practical report: ${currentGuide?.title ?? subject}`, text);
  };
  const tabs: { id: ToolTab; label: string }[] = [
    { id: "exam", label: "Exam practice" }, { id: "lab", label: "Virtual lab" }, { id: "report", label: "Report writer" }, { id: "glossary", label: "Glossary" }, { id: "checklist", label: "Self-check" },
  ];

  return <section className="space-y-3 rounded-2xl border border-emerald-200 bg-white p-3 sm:p-4">
    <div><h3 className="text-base font-black text-slate-900">Practical learning tools</h3><p className="mt-1 text-xs text-slate-600">Extra practice for {subject}. These activities run on the device and do not use AI generation.</p></div>
    <div className="flex gap-2 overflow-x-auto pb-1">{tabs.map((t) => <button key={t.id} type="button" onClick={() => setTab(t.id)} className={`shrink-0 rounded-full px-3 py-2 text-xs font-bold ${tab === t.id ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-700"}`}>{t.label}</button>)}</div>

    {tab === "exam" && <div className="space-y-3 rounded-xl bg-slate-50 p-3">
      <div><h4 className="text-sm font-bold text-slate-900">Timed practical revision</h4><p className="text-xs text-slate-600">Answer the questions, then use the guide to check your work. Self-mark honestly; the score is for revision, not an official ECZ mark.</p></div>
      <label className="block text-xs font-semibold text-slate-700">Choose a practical<select value={examGuide} onChange={(e) => { setExamGuide(e.target.value); resetExam(); }} className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 text-sm">{guides.map((g) => <option key={g.title} value={g.title}>{g.title}</option>)}</select></label>
      {currentGuide ? <>
        <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-bold text-slate-700">Time: {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</span><span className="text-xs text-slate-600">Questions: {questions.length} · Self-marked: {completedMarks}/{questions.length}</span></div>
        {!started ? <button type="button" onClick={() => setStarted(true)} className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white">Start 15-minute practice</button> : <button type="button" onClick={() => setStarted(false)} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700">Pause timer</button>}
        {seconds === 0 && <p className="rounded-lg bg-amber-100 p-2 text-xs font-semibold text-amber-900">Time is up. Review your answers and self-assess below.</p>}
        {questions.map((q, i) => <div key={q} className="space-y-2 rounded-xl border border-slate-200 bg-white p-3"><p className="text-xs font-bold text-slate-800">{i + 1}. {q}</p><textarea value={answers[i] ?? ""} onChange={(e) => setAnswers((a) => ({ ...a, [i]: e.target.value }))} rows={2} placeholder="Write your answer here…" className="w-full rounded-lg border border-slate-300 p-2 text-xs" /><label className="flex items-start gap-2 text-xs text-slate-700"><input type="checkbox" checked={!!selfMarks[i]} onChange={(e) => setSelfMarks((m) => ({ ...m, [i]: e.target.checked }))} /> I have answered this and checked it against my notes or teacher's guidance.</label></div>)}
        <button type="button" onClick={resetExam} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700">Reset practice</button>
      </> : <p className="text-xs text-slate-600">No guide is available for this subject yet. You can still use the report writer and glossary.</p>}
    </div>}

    {tab === "lab" && <div className="space-y-3 rounded-xl bg-slate-50 p-3">
      <h4 className="text-sm font-bold text-slate-900">Interactive concept demonstrations</h4>
      {subject === "Biology" && <div className="space-y-3 rounded-xl border bg-white p-3"><p className="text-xs font-bold">Osmosis model</p><p className="text-xs text-slate-600">Choose the solution around a plant cell and predict the direction of water movement.</p><select value={solution} onChange={(e) => setSolution(e.target.value)} className="w-full rounded-lg border p-2 text-sm"><option value="plain">Very dilute solution (e.g. plain water)</option><option value="balanced">Similar concentration to cell sap</option><option value="concentrated">Concentrated salt or sugar solution</option></select><div className="rounded-xl bg-emerald-50 p-3 text-xs text-emerald-950">{solution === "plain" ? "Water moves into the cell by osmosis. The plant cell becomes turgid as the vacuole expands." : solution === "balanced" ? "There is no large net movement of water because the concentrations are similar." : "Water moves out of the cell by osmosis. The cell contents shrink and the cell may become plasmolysed."}</div><p className="text-[11px] text-slate-500">Concept model only; it does not replace a supervised practical using real plant tissue.</p></div>}
      {subject === "Chemistry" && <div className="space-y-3 rounded-xl border bg-white p-3"><p className="text-xs font-bold">pH indicator model</p><label className="block text-xs">Move the pH value: <strong>{ph}</strong><input type="range" min="0" max="14" value={ph} onChange={(e) => setPh(Number(e.target.value))} className="mt-2 w-full" /></label><div className="rounded-xl p-3 text-center text-sm font-bold" style={{ backgroundColor: ph < 7 ? "#fee2e2" : ph === 7 ? "#dcfce7" : "#dbeafe" }}>{ph < 7 ? "Acidic solution" : ph === 7 ? "Neutral solution" : "Alkaline solution"}</div><p className="text-xs text-slate-600">At room temperature, pH below 7 is acidic, 7 is neutral and above 7 is alkaline. This is a number-line model, not a real chemical test.</p></div>}
      {subject === "Physics" && <div className="space-y-3 rounded-xl border bg-white p-3"><p className="text-xs font-bold">Simple circuit model</p><button type="button" onClick={() => setCircuitOn((v) => !v)} className={`rounded-lg px-4 py-2 text-xs font-bold ${circuitOn ? "bg-emerald-700 text-white" : "bg-slate-200 text-slate-800"}`}>{circuitOn ? "Open the switch" : "Close the switch"}</button><div className="flex items-center justify-center gap-3 rounded-xl bg-slate-50 p-5"><span className="rounded border border-slate-400 px-3 py-2 text-xs">Cell</span><span className="text-slate-400">────</span><span className={`rounded-full border-2 p-3 text-lg ${circuitOn ? "border-amber-400 bg-amber-100" : "border-slate-300 bg-slate-100"}`}>{circuitOn ? "💡" : "○"}</span></div><p className="text-xs text-slate-700">{circuitOn ? "The circuit is complete in this model, so current flows and the bulb lights." : "The switch is open, so the circuit is broken and the bulb is off."}</p><p className="text-[11px] text-amber-800">Use only low-voltage batteries in real practical work. Never use a mains socket.</p></div>}
      {!["Biology", "Chemistry", "Physics"].includes(subject) && <div className="rounded-xl border bg-white p-3 text-xs text-slate-700"><p className="font-bold">Observation and measurement practice</p><p className="mt-1">Use one of the subject guides above. Identify the aim, list the materials, follow the procedure, record observations with units where appropriate, then write an evidence-based conclusion. Subject-specific interactive models will be added as verified activities are prepared.</p></div>}
    </div>}

    {tab === "report" && <div className="space-y-3 rounded-xl bg-slate-50 p-3"><div><h4 className="text-sm font-bold text-slate-900">Practical report writer</h4><p className="text-xs text-slate-600">Complete each section in order. Your report can be added to your practical logbook.</p></div>{([
      ["aim", "1. Aim / purpose", "What are you investigating?"],
      ["hypothesis", "2. Hypothesis / prediction", "What do you think will happen? Give a reason."],
      ["variables", "3. Variables", "State the independent, dependent and controlled variables, where applicable."],
      ["method", "4. Method", "Describe the apparatus and steps clearly in the order followed."],
      ["results", "5. Results / observations", "Enter measurements, units, tables or labelled observations."],
      ["analysis", "6. Analysis / discussion", "Describe patterns, explain results and identify possible errors."],
      ["conclusion", "7. Conclusion", "Answer the aim using evidence from your results."],
      ["evaluation", "8. Evaluation / improvements", "State limitations, precautions and how the method could be improved."],
    ] as const).map(([key, label, hint]) => <label key={key} className="block text-xs font-bold text-slate-700">{label}<span className="mt-1 block font-normal text-slate-500">{hint}</span><textarea value={report[key]} onChange={(e) => setReport((r) => ({ ...r, [key]: e.target.value }))} rows={2} className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 text-xs" /></label>)}<button type="button" onClick={saveReport} disabled={!Object.values(report).some((v) => v.trim())} className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white disabled:opacity-40">Save report to my logbook</button></div>}

    {tab === "glossary" && <div className="space-y-2 rounded-xl bg-slate-50 p-3"><h4 className="text-sm font-bold text-slate-900">Practical science and assessment glossary</h4>{GLOSSARY.map(([term, meaning]) => <div key={term} className="rounded-lg border border-slate-200 bg-white p-2"><p className="text-xs font-bold text-emerald-800">{term}</p><p className="mt-1 text-xs text-slate-700">{meaning}</p></div>)}</div>}

    {tab === "checklist" && <div className="space-y-3 rounded-xl bg-slate-50 p-3"><h4 className="text-sm font-bold text-slate-900">Before you submit a practical</h4><p className="text-xs text-slate-600">Tick each skill when you can demonstrate it confidently.</p>{["I can state the aim clearly.", "I can identify apparatus and materials.", "I can explain the safety precautions.", "I can follow the method in the correct order.", "I can identify variables and keep a fair test where needed.", "I can record observations accurately, with units.", "I can present results in a suitable table, graph or labelled drawing.", "I can explain patterns using scientific or subject vocabulary.", "I can write a conclusion supported by evidence.", "I can identify errors and suggest realistic improvements."] .map((item, i) => <label key={item} className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-2 text-xs text-slate-700"><input type="checkbox" checked={!!checklist[item]} onChange={(e) => setChecklist((c) => ({ ...c, [item]: e.target.checked }))} />{item}</label>)}<p className="text-xs font-bold text-emerald-800">{Object.values(checklist).filter(Boolean).length}/10 skills checked</p></div>}
  </section>;
}
