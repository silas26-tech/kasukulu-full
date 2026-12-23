import type { GradeLevel } from "../data/curriculum";
import { PRACTICAL_GUIDES } from "../data/practicalActivities";
import { PracticalReference } from "./PracticalReference";
import { PracticalExamGuide } from "./PracticalExamGuide";
import { PracticalLearningTools } from "./PracticalLearningTools";
import { PracticalClassroomTools } from "./PracticalClassroomTools";
import { PracticalGraphPlotter } from "./PracticalGraphPlotter";

type Props = { subject: string; grade: GradeLevel };

type SavedPracticalEntry = {
  id: string;
  subject: string;
  grade: string;
  title: string;
  notes: string;
  savedAt: string;
};

const STORAGE_KEY = "kasukulu_subject_practical_logbooks_v1";

function savePracticalEntry(subject: string, grade: string, title: string, notes: string) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const entries: SavedPracticalEntry[] = Array.isArray(saved) ? saved : [];
    entries.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      subject,
      grade,
      title,
      notes,
      savedAt: new Date().toISOString(),
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, 150)));
  } catch {
    // The learning tools remain usable if browser storage is unavailable.
  }
}

export function PracticalSubjectResources({ subject, grade }: Props) {
  const guides = PRACTICAL_GUIDES[subject] ?? [];
  const saveToSubjectLogbook = (title: string, notes: string) =>
    savePracticalEntry(subject, grade, title, notes);

  if (!guides.length) return null;

  return (
    <section className="space-y-4 rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-[#F0FBF5] via-white to-white p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-emerald-800">Complete subject resources</p>
          <h3 className="mt-1 text-xl font-black text-slate-950">{subject} practical learning · {grade}</h3>
          <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-600">
            This section brings the practical learning material into your subject page. Study the reference images and equipment, read the safety guidance, follow the practical methods and use the revision tools. These built-in resources do not generate AI content or consume AI tokens.
          </p>
        </div>
        <span className="rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[10px] font-bold text-emerald-800">{guides.length} guided activities</span>
      </div>

      <PracticalReference subject={subject} />
      <PracticalExamGuide subject={subject} grade={grade} />

      <section className="space-y-3 rounded-2xl border border-emerald-200 bg-white p-3 sm:p-4">
        <div>
          <h4 className="text-base font-black text-slate-900">Practical activities · complete study guides</h4>
          <p className="mt-1 text-xs text-slate-600">Each activity includes its aim, materials, ordered method, evidence to record, questions and safety precautions. Open an activity to study the full guide.</p>
        </div>
        <div className="space-y-2">
          {guides.map((guide, index) => (
            <details key={guide.title} open={index === 0} className="rounded-xl border border-slate-200 bg-white p-3">
              <summary className="cursor-pointer text-sm font-bold text-slate-900">{index + 1}. {guide.title}</summary>
              <div className="mt-3 space-y-3 text-xs leading-relaxed text-slate-700">
                <div className="rounded-xl bg-emerald-50 p-3">
                  <p className="font-black text-emerald-900">Objective</p>
                  <p className="mt-1">{guide.objective}</p>
                </div>
                <div>
                  <p className="font-black text-slate-900">Materials and apparatus</p>
                  <ul className="mt-1 list-inside list-disc space-y-1">{guide.materials.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-[#F0FBF5] p-3">
                  <p className="font-black text-emerald-950">How to carry out the practical · step by step</p>
                  <ol className="mt-2 space-y-2">
                    {guide.steps.map((step, stepIndex) => (
                      <li key={step} className="flex gap-2 rounded-lg bg-white p-2.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-[10px] font-black text-white">{stepIndex + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <p className="font-black text-slate-900">Results and observations to record</p>
                  <div className="mt-2 overflow-x-auto">
                    <table className="min-w-full border-collapse text-left">
                      <thead><tr>{guide.record.map((field) => <th key={field} className="border border-slate-200 bg-slate-50 px-2 py-2">{field}</th>)}</tr></thead>
                      <tbody><tr>{guide.record.map((field) => <td key={field} className="min-w-28 border border-slate-200 px-2 py-2 text-slate-400">Record your actual result</td>)}</tr></tbody>
                    </table>
                  </div>
                  <p className="mt-1 text-[10px] text-slate-500">Use your practical logbook to record the actual measurements and observations. Never invent results.</p>
                </div>
                <div>
                  <p className="font-black text-slate-900">Revision and discussion questions</p>
                  <ol className="mt-1 list-inside list-decimal space-y-1">{guide.questions.map((question) => <li key={question}>{question}</li>)}</ol>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
                  <p className="font-black text-amber-950">Safety precautions</p>
                  <ul className="mt-1 list-inside list-disc space-y-1 text-amber-950">{guide.safety.map((rule) => <li key={rule}>{rule}</li>)}</ul>
                </div>
                <button type="button" onClick={() => saveToSubjectLogbook(guide.title, [guide.objective, "Materials: " + guide.materials.join(", "), "Method: " + guide.steps.join(" | "), "Questions: " + guide.questions.join(" | "), "Safety: " + guide.safety.join(" | ")].join("\n\n"))} className="min-h-10 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-800">
                  Save guide to my subject practical logbook
                </button>
              </div>
            </details>
          ))}
        </div>
      </section>

      <PracticalLearningTools subject={subject} grade={grade} guides={guides} onAddToLogbook={saveToSubjectLogbook} />
      <PracticalGraphPlotter subject={subject} grade={grade} onAddToLogbook={saveToSubjectLogbook} />
      <PracticalClassroomTools subject={subject} grade={grade} guides={guides} onAddToLogbook={saveToSubjectLogbook} />

      <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-950">
        Grade alignment: these are supplementary practical learning and revision resources selected for the grade/subject mapping in Kasukulu. Your teacher's current syllabus, instructions and approved practical arrangements take priority. They do not replace official ECZ examinations or supervised School-Based Assessment.
      </p>
    </section>
  );
}
