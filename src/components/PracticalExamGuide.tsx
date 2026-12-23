import { Award, BookOpenCheck, ClipboardList, Target } from "lucide-react";
import { PRACTICAL_EXAM_GUIDES, ECZ_NATURAL_SCIENCE_SBA_URL, ECZ_PRACTICAL_SBA_URL, ECZ_ASSESSMENT_SCHEMES_URL } from "../data/practicalExamGuides";

type Props = { subject: string; grade?: string };

export function PracticalExamGuide({ subject, grade = "" }: Props) {
  const guide = PRACTICAL_EXAM_GUIDES[subject];
  if (!guide) return null;
  const isGce = grade.toLowerCase().includes("gce");
  const isForm4 = grade === "Grade 11" || grade.toLowerCase().includes("form 4");
  const science = ["Biology", "Chemistry", "Physics", "Agricultural Science"].includes(subject);
  const officialUrl = science ? ECZ_NATURAL_SCIENCE_SBA_URL : ECZ_PRACTICAL_SBA_URL;
  return <section className="space-y-3 rounded-2xl border border-emerald-200 bg-gradient-to-br from-[#F0FBF5] to-white p-4">
    <div className="flex items-start gap-3">
      <span className="rounded-xl bg-emerald-100 p-2 text-emerald-800"><Award className="h-5 w-5" /></span>
      <div className="min-w-0 flex-1"><p className="text-[10px] font-black uppercase tracking-wider text-emerald-800">ECZ marks and examination guide</p><h3 className="text-base font-black text-slate-900">{subject}: what to prepare for</h3><p className="mt-1 text-xs leading-relaxed text-slate-600">This guide explains the skills and question styles to practise. The actual paper, duration and mark allocation are those in the current ECZ examination instructions for your cohort.</p></div>
    </div>
    {isGce ? <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950"><strong>GCE/private candidates:</strong> do not assume the school-based assessment arrangement for ordinary school candidates applies to you. ECZ states that separate guidance for GCE centres and candidates will be issued for the alternative to SBA. Confirm your subject's current paper/component, practical arrangements and marks with your registered centre and the latest ECZ assessment scheme.</div> : <div className="rounded-xl border border-emerald-200 bg-white p-3">
      <div className="flex items-center gap-2"><Target className="h-4 w-4 text-emerald-700" /><p className="text-xs font-black text-slate-900">Official ECZ weighting · 2026 Ordinary Level CBC</p></div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-emerald-50 p-3"><p className="text-[10px] font-bold uppercase text-emerald-800">School-based assessment</p><p className="mt-1 text-2xl font-black text-emerald-900">30%</p><p className="text-[10px] text-slate-600">Forms 1–3 · teacher assessed</p></div>
        <div className="rounded-lg bg-slate-50 p-3"><p className="text-[10px] font-bold uppercase text-slate-600">Final examination</p><p className="mt-1 text-2xl font-black text-slate-900">70%</p><p className="text-[10px] text-slate-600">Form 4 examination year</p></div>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{isForm4 ? "You are in Form 4: ECZ says there is no Form 4 SBA. Focus on the final examination and revision; do not expect a new Form 4 SBA mark." : "Your teacher sets and scores the SBA tasks using the subject-specific ECZ framework. Your target is to complete every task and aim for the highest score you can; the raw marks per task vary by subject."}</p>
      {guide.officialMarks && <p className="mt-2 rounded-lg bg-emerald-50 p-2 text-[11px] leading-relaxed text-emerald-950">{guide.officialMarks}</p>}
    </div>}
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl bg-white p-3"><h4 className="flex items-center gap-2 text-xs font-black text-slate-900"><ClipboardList className="h-4 w-4 text-emerald-700" /> Practical skills ECZ may assess</h4><ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">{guide.focus.map((item) => <li key={item}>{item}</li>)}</ul></div>
      <div className="rounded-xl bg-white p-3"><h4 className="flex items-center gap-2 text-xs font-black text-slate-900"><BookOpenCheck className="h-4 w-4 text-emerald-700" /> What to expect in the written paper</h4><ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">{guide.writing.map((item) => <li key={item}>{item}</li>)}</ul></div>
    </div>
    <div className="rounded-xl border border-emerald-100 bg-white p-3"><h4 className="text-xs font-black text-emerald-900">How to earn marks</h4><ul className="mt-2 grid gap-2 sm:grid-cols-2">{guide.earn.map((item) => <li key={item} className="flex gap-2 text-xs leading-relaxed text-slate-700"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-black text-emerald-800">✓</span><span>{item}</span></li>)}</ul></div>
    <div className="rounded-xl bg-slate-900 p-3 text-xs leading-relaxed text-white"><strong>Mark-winning habits:</strong> read the command word, answer only what is asked, number answers correctly, show working, use units, label diagrams and graphs, and check every page before handing in. Never invent results or copy another learner's work.</div>
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] font-semibold">
      <a className="text-emerald-800 underline underline-offset-2" href={officialUrl} target="_blank" rel="noreferrer">Official ECZ {science ? "Natural Sciences" : "Practical Subjects"} SBA guide ↗</a>
      <a className="text-emerald-800 underline underline-offset-2" href={ECZ_ASSESSMENT_SCHEMES_URL} target="_blank" rel="noreferrer">ECZ assessment schemes ↗</a>
    </div>
    <p className="text-[10px] leading-relaxed text-slate-500">Kasukulu study guidance, not an ECZ mark scheme. ECZ may revise paper formats and allocations. Always follow the instructions for the examination year you are entering.</p>
  </section>;
}
