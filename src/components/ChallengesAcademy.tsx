import { useEffect, useMemo, useState } from "react";
import {
  Atom, Award, BookOpen, Brain, CheckCircle2, ChevronDown, ChevronRight,
  ClipboardList, Cpu, FlaskConical, Lightbulb, Leaf, Microscope, Rocket,
  Trophy, Wrench, XCircle,
} from "lucide-react";
import type { LearnerProfile } from "../data/curriculum";

type Track = "jets" | "olympiad";
type Domain = { id: string; title: string; summary: string; examples: string[]; icon: typeof Leaf };
type Question = { id: string; subject: string; level: string; prompt: string; options: string[]; answer: number; explanation: string };
const PROJECT_STAGES = ["Idea", "Research", "Design", "Build", "Testing", "Improvement", "Presentation"];

const JETS_DOMAINS: Domain[] = [
  { id: "sse", title: "Sustainable Systems & Environment", summary: "Design solutions for climate resilience, clean energy, water, waste and environmental protection.", examples: ["Low-cost household water filter (with safe testing)", "Solar food dryer", "Plastic-waste sorting and reuse system"], icon: Leaf },
  { id: "hfws", title: "Health, Food & Human Wellbeing Systems", summary: "Investigate nutrition, food security, public health, sanitation and safer communities.", examples: ["Handwashing station with a water-saving design", "Food storage improvement for a local market", "Nutrition data investigation"], icon: FlaskConical },
  { id: "dris", title: "Digital, Robotics & Intelligent Systems", summary: "Build software, robotics, automation, electronics and responsible AI solutions.", examples: ["School attendance prototype", "Soil-moisture alert using a sensor", "Simple assistive learning app"], icon: Cpu },
  { id: "edps", title: "Engineering, Design & Production Systems", summary: "Create and test useful products, structures, machines and manufacturing ideas.", examples: ["Low-cost crop planter", "Bridge model with load testing", "Improved charcoal-saving stove model"], icon: Wrench },
  { id: "mmsi", title: "Mathematical Modelling & Investigation", summary: "Use mathematics, data, simulation and evidence to understand and solve real problems.", examples: ["Household water-use survey and model", "School waste data analysis", "Rainfall and crop-growth investigation"], icon: Brain },
];

const SKILLS = ["Civil engineering", "Mechanical engineering", "Electronics services", "Fashion technology", "Cosmetology"];

const QUESTIONS: Question[] = [
  { id: "m1", subject: "Mathematics", level: "Junior", prompt: "A water tank is 3/5 full. After 120 litres are added, it is 4/5 full. What is the tank's total capacity?", options: ["300 L", "400 L", "500 L", "600 L"], answer: 2, explanation: "The added 120 L represents 4/5 − 3/5 = 1/5 of the tank. Total capacity = 120 × 5 = 600 L. Correct option: 600 L." },
  { id: "m2", subject: "Mathematics", level: "Senior", prompt: "If x + 1/x = 3, what is x² + 1/x²?", options: ["5", "7", "9", "11"], answer: 1, explanation: "Square both sides: (x + 1/x)² = x² + 2 + 1/x² = 9. Therefore x² + 1/x² = 9 − 2 = 7." },
  { id: "p1", subject: "Physics", level: "Senior", prompt: "A 2 kg trolley accelerates at 3 m/s². What resultant force acts on it?", options: ["1.5 N", "5 N", "6 N", "9 N"], answer: 2, explanation: "Newton's second law: F = ma = 2 × 3 = 6 N." },
  { id: "c1", subject: "Chemistry", level: "Senior", prompt: "How many moles are present in 9 g of water (H₂O)? (H=1, O=16)", options: ["0.25 mol", "0.5 mol", "1 mol", "2 mol"], answer: 1, explanation: "Molar mass of H₂O = (2 × 1) + 16 = 18 g/mol. Moles = mass ÷ molar mass = 9 ÷ 18 = 0.5 mol." },
  { id: "b1", subject: "Biology", level: "Junior", prompt: "Which structure controls the movement of substances into and out of a cell?", options: ["Cell wall", "Cell membrane", "Nucleus", "Vacuole"], answer: 1, explanation: "The cell membrane is selectively permeable and regulates the movement of substances into and out of the cell." },
  { id: "cs1", subject: "Computer Science", level: "Senior", prompt: "What is the value of binary 1011 in denary (base 10)?", options: ["9", "10", "11", "13"], answer: 2, explanation: "1011₂ = (1×8) + (0×4) + (1×2) + (1×1) = 11₁₀." },
  { id: "p2", subject: "Physics", level: "Junior", prompt: "A student measures a distance of 150 m in 30 s. What is the average speed?", options: ["3 m/s", "5 m/s", "30 m/s", "180 m/s"], answer: 1, explanation: "Average speed = distance ÷ time = 150 ÷ 30 = 5 m/s." },
  { id: "c2", subject: "Chemistry", level: "Junior", prompt: "Which method is most suitable for separating an insoluble solid from a liquid?", options: ["Distillation", "Filtration", "Chromatography", "Crystallisation"], answer: 1, explanation: "Filtration uses a porous filter to retain an insoluble solid while the liquid passes through." },
  { id: "b2", subject: "Biology", level: "Senior", prompt: "Which process produces genetically varied gametes through the exchange of genetic material?", options: ["Binary fission", "Crossing over in meiosis", "Mitosis", "Budding"], answer: 1, explanation: "During prophase I of meiosis, homologous chromosomes can exchange sections of genetic material. This crossing over contributes to genetic variation." },
  { id: "cs2", subject: "Computer Science", level: "Junior", prompt: "Which of these is an example of an algorithm?", options: ["A computer monitor", "A step-by-step recipe", "A keyboard", "A storage device"], answer: 1, explanation: "An algorithm is a finite, ordered set of steps for solving a problem or completing a task. A recipe is a familiar example." },
];

const PROJECT_KEY = "kasukulu_jets_project_planner_v1";
const SCORE_KEY = "kasukulu_olympiad_practice_v1";
const MOCK_HISTORY_KEY = "kasukulu_olympiad_mock_history_v1";
type MockResult = { date: string; subject: string; level: string; correct: number; total: number; secondsUsed: number };

function loadProjects(): Array<{ title: string; problem: string; domain: string; stage: string }> {
  try { return JSON.parse(localStorage.getItem(PROJECT_KEY) || "[]"); } catch { return []; }
}
function loadScores(): Record<string, number> {
  try { return JSON.parse(localStorage.getItem(SCORE_KEY) || "{}"); } catch { return {}; }
}
function loadMockHistory(): MockResult[] {
  try { const value = JSON.parse(localStorage.getItem(MOCK_HISTORY_KEY) || "[]"); return Array.isArray(value) ? value : []; } catch { return []; }
}

export function ChallengesAcademy({ profile }: { profile: LearnerProfile }) {
  const [track, setTrack] = useState<Track>("jets");
  const [selectedDomain, setSelectedDomain] = useState(JETS_DOMAINS[0].id);
  const [projectTitle, setProjectTitle] = useState("");
  const [projectProblem, setProjectProblem] = useState("");
  const [projects, setProjects] = useState(loadProjects);
  const [subject, setSubject] = useState("Mathematics");
  const [level, setLevel] = useState("Junior");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [scores, setScores] = useState(loadScores);
  const [showGuide, setShowGuide] = useState(false);
  const [mockHistory, setMockHistory] = useState<MockResult[]>(loadMockHistory);\n  const [mockActive, setMockActive] = useState(false);\n  const [mockFinished, setMockFinished] = useState(false);\n  const [mockSeconds, setMockSeconds] = useState(8 * 60);\n  const [mockAnswers, setMockAnswers] = useState<Record<string, number>>({});
  const [mockSaved, setMockSaved] = useState(false);\n\n  const mockQuestions = useMemo(() => QUESTIONS.filter(q => q.level === level), [level]);\n  const mockCorrect = mockQuestions.filter(q => mockAnswers[q.id] === q.answer).length;\n  const mockAttempted = mockQuestions.filter(q => mockAnswers[q.id] !== undefined).length;\n  const totalMockCorrect = mockHistory.reduce((sum, item) => sum + item.correct, 0);\n  const totalMockQuestions = mockHistory.reduce((sum, item) => sum + item.total, 0);\n  const averageMockAccuracy = totalMockQuestions ? Math.round(totalMockCorrect / totalMockQuestions * 100) : 0;\n\n  useEffect(() => {\n    if (!mockActive || mockFinished) return;\n    const timer = window.setInterval(() => setMockSeconds(seconds => {\n      if (seconds <= 1) { setMockActive(false); setMockFinished(true); return 0; }\n      return seconds - 1;\n    }), 1000);\n    return () => window.clearInterval(timer);\n  }, [mockActive, mockFinished]);\n\n  useEffect(() => {
    if (!mockFinished || mockSaved) return;
    const result: MockResult = { date: new Date().toISOString(), subject: "Mixed subjects", level, correct: mockCorrect, total: mockQuestions.length, secondsUsed: 8 * 60 - mockSeconds };
    const next = [result, ...mockHistory].slice(0, 30);
    setMockHistory(next);
    setMockSaved(true);
    try { localStorage.setItem(MOCK_HISTORY_KEY, JSON.stringify(next)); } catch { /* keep result visible */ }
  }, [mockFinished, mockSaved, level, mockCorrect, mockQuestions.length, mockSeconds, mockHistory]);

  const startMock = () => { setMockAnswers({}); setMockSeconds(8 * 60); setMockFinished(false); setMockSaved(false); setMockActive(true); };\n  const finishMock = () => {\n    if (!mockActive || mockFinished) return;\n    const result: MockResult = { date: new Date().toISOString(), subject: "Mixed subjects", level, correct: mockCorrect, total: mockQuestions.length, secondsUsed: 8 * 60 - mockSeconds };\n    const next = [result, ...mockHistory].slice(0, 30);\n    setMockHistory(next);\n    try { localStorage.setItem(MOCK_HISTORY_KEY, JSON.stringify(next)); } catch { /* keep session result visible */ }\n    setMockSaved(true);\n    setMockActive(false); setMockFinished(true);\n  };

  const questions = useMemo(() => QUESTIONS.filter(q => q.subject === subject && q.level === level), [subject, level]);
  const question = questions[questionIndex % Math.max(questions.length, 1)];
  const domain = JETS_DOMAINS.find(d => d.id === selectedDomain) ?? JETS_DOMAINS[0];
  const grade = profile.grade || "your grade";

  const saveProjects = (next: typeof projects) => {
    setProjects(next);
    try { localStorage.setItem(PROJECT_KEY, JSON.stringify(next)); } catch { /* keep current session usable */ }
  };
  const saveScores = (next: Record<string, number>) => {
    setScores(next);
    try { localStorage.setItem(SCORE_KEY, JSON.stringify(next)); } catch { /* keep current session usable */ }
  };
  const updateProjectStage = (index: number, stage: string) => {
    saveProjects(projects.map((project, i) => i === index ? { ...project, stage } : project));
  };
  const submitProject = () => {
    if (!projectTitle.trim() || !projectProblem.trim()) return;
    saveProjects([{ title: projectTitle.trim(), problem: projectProblem.trim(), domain: domain.title, stage: "Idea" }, ...projects]);
    setProjectTitle("");
    setProjectProblem("");
  };
  const answerQuestion = () => {
    if (choice === null || !question || revealed) return;
    const correct = choice === question.answer;
    saveScores({ ...scores, [question.id]: (scores[question.id] ?? 0) + (correct ? 1 : 0) });
    setRevealed(true);
  };
  const nextQuestion = () => {
    setQuestionIndex(i => i + 1);
    setChoice(null);
    setRevealed(false);
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 pb-8">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#155E32] via-[#19733A] to-[#2C8C48] p-5 text-white shadow-lg sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide"><Trophy className="h-4 w-4" /> KASUKULU CHALLENGES</div>
            <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">Think bigger. Build solutions. Compete.</h1>
            <p className="mt-2 text-sm leading-relaxed text-white/90">Explore practical innovation through JETS preparation and strengthen advanced problem-solving for Olympiads. Your work is saved on this device.</p>
            <p className="mt-3 text-xs font-semibold text-white/80">{profile.name || "Learner"} · {grade}</p>
          </div>
          <div className="hidden h-20 w-20 items-center justify-center rounded-3xl bg-white/15 sm:flex"><Rocket className="h-10 w-10" /></div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button onClick={() => setTrack("jets")} className={`rounded-2xl px-4 py-3 text-left transition ${track === "jets" ? "bg-white text-[#155E32] shadow" : "bg-white/10 text-white hover:bg-white/20"}`}>
            <span className="flex items-center gap-2 text-sm font-extrabold"><Lightbulb className="h-4 w-4" /> JETS & Innovation</span><span className="mt-1 block text-xs opacity-80">Projects and experiments</span>
          </button>
          <button onClick={() => setTrack("olympiad")} className={`rounded-2xl px-4 py-3 text-left transition ${track === "olympiad" ? "bg-white text-[#155E32] shadow" : "bg-white/10 text-white hover:bg-white/20"}`}>
            <span className="flex items-center gap-2 text-sm font-extrabold"><Award className="h-4 w-4" /> Olympiad Academy</span><span className="mt-1 block text-xs opacity-80">Advanced practice</span>
          </button>
        </div>
      </section>

      {track === "jets" ? (
        <div className="space-y-4">
          <section className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-start gap-3"><div className="rounded-xl bg-emerald-50 p-2 text-emerald-700"><Microscope className="h-5 w-5" /></div><div><h2 className="text-lg font-black text-slate-900">Prepare for Zambia's JETS programme</h2><p className="mt-1 text-sm leading-relaxed text-slate-600">Explore the five integrated innovation domains used in the 2026 national framework. Choose a domain to see project ideas and begin a project plan.</p></div></div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {JETS_DOMAINS.map(d => { const Icon = d.icon; return <button key={d.id} onClick={() => setSelectedDomain(d.id)} className={`rounded-xl border p-3 text-left transition ${selectedDomain === d.id ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-200" : "border-slate-200 hover:border-emerald-300"}`}><Icon className="h-5 w-5 text-emerald-700" /><span className="mt-2 block text-sm font-bold text-slate-900">{d.title}</span><span className="mt-1 block text-xs text-slate-500">{d.summary}</span></button>; })}
            </div>
          </section>

          <section className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <h3 className="flex items-center gap-2 font-extrabold text-slate-900"><Lightbulb className="h-5 w-5 text-amber-500" /> {domain.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{domain.summary}</p>
              <h4 className="mt-4 text-xs font-black uppercase tracking-wide text-slate-500">Starter project ideas</h4>
              <ul className="mt-2 space-y-2">{domain.examples.map((idea, i) => <li key={idea} className="flex gap-2 text-sm text-slate-700"><span className="font-black text-emerald-700">{i + 1}.</span>{idea}</li>)}</ul>
              <button onClick={() => setShowGuide(v => !v)} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-800">{showGuide ? "Hide" : "Show"} project report guide <ChevronDown className={`h-4 w-4 transition ${showGuide ? "rotate-180" : ""}`} /></button>
              {showGuide && <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-slate-600"><li>Identify a real problem and explain who is affected.</li><li>Research existing solutions and identify what you will improve.</li><li>Write a testable aim, objectives and method.</li><li>Build or conduct the investigation safely with teacher supervision.</li><li>Record measurements, results, limitations and improvements.</li><li>Prepare a clear report, labelled diagrams and a short pitch.</li></ol>}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <h3 className="flex items-center gap-2 font-extrabold text-slate-900"><ClipboardList className="h-5 w-5 text-emerald-700" /> Start a project plan</h3>
              <label className="mt-3 block text-xs font-bold text-slate-600">Project title<input value={projectTitle} onChange={e => setProjectTitle(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" placeholder="e.g. Low-cost water filter" /></label>
              <label className="mt-3 block text-xs font-bold text-slate-600">Problem you want to solve<textarea value={projectProblem} onChange={e => setProjectProblem(e.target.value)} rows={3} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" placeholder="Describe the problem in your community..." /></label>
              <button onClick={submitProject} disabled={!projectTitle.trim() || !projectProblem.trim()} className="mt-3 rounded-xl bg-[#176D2E] px-4 py-2.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">Save project idea</button>
              <p className="mt-2 text-xs text-slate-500">Project ideas are stored locally on this device. Do not build, test electrical equipment, chemicals or tools without a teacher or qualified adult supervising.</p>
            </div>
          </section>

          {projects.length > 0 && <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><h3 className="font-extrabold text-slate-900">My project notebook <span className="text-xs font-semibold text-slate-500">({projects.length})</span></h3><div className="mt-3 space-y-2">{projects.map((p, i) => <div key={i} className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 p-3"><div><p className="text-sm font-bold text-slate-800">{p.title}</p><p className="mt-1 text-xs text-slate-500">{p.domain}</p><label className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">Project stage<select aria-label={`Stage for ${p.title}`} value={p.stage} onChange={e => updateProjectStage(i, e.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs">{PROJECT_STAGES.map(stage => <option key={stage}>{stage}</option>)}</select></label><p className="mt-2 text-sm text-slate-600">{p.problem}</p></div><button aria-label="Remove project" onClick={() => saveProjects(projects.filter((_, n) => n !== i))} className="rounded-lg p-2 text-slate-400 hover:bg-white hover:text-red-600"><XCircle className="h-4 w-4" /></button></div>)}</div></section>}

          <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4"><h3 className="font-extrabold text-amber-950">JETS participation pathway</h3><p className="mt-1 text-sm leading-relaxed text-amber-900">Kasukulu prepares learners; it does not register schools or certify projects for the national fair. Ask your school's JETS teacher or district organiser about school, district, provincial and national entry requirements.</p><a href="https://www.dnsc.gov.zm/jets26/index.php" target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-emerald-900 underline">Official DNSC JETS & TETS information <ChevronRight className="h-4 w-4" /></a><a href="https://www.dnsc.gov.zm/jets26/public/guidelines.php" target="_blank" rel="noreferrer" className="mt-2 block text-sm font-bold text-emerald-900 underline">Read the 2026 JETS guidelines</a></section>
          <section className="rounded-2xl border border-slate-200 bg-white p-4"><h3 className="font-bold text-slate-900">Skills exhibition areas</h3><p className="mt-1 text-sm text-slate-600">The national framework also has a practical Skills category for secondary learners.</p><div className="mt-3 flex flex-wrap gap-2">{SKILLS.map(s => <span key={s} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{s}</span>)}</div></section>
        </div>
      ) : (
        <div className="space-y-4">
          <section className="rounded-2xl border border-violet-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-start gap-3"><div className="rounded-xl bg-violet-50 p-2 text-violet-700"><Brain className="h-5 w-5" /></div><div><h2 className="text-lg font-black text-slate-900">Olympiad Academy</h2><p className="mt-1 text-sm leading-relaxed text-slate-600">Go beyond routine class exercises. Practise unfamiliar problems, logical reasoning, proof, modelling and multi-step solutions.</p></div></div>
            <div className="mt-4 flex flex-wrap gap-2">{["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science"].map(s => <button key={s} onClick={() => { setSubject(s); setQuestionIndex(0); setChoice(null); setRevealed(false); }} className={`rounded-full px-3 py-2 text-xs font-bold transition ${subject === s ? "bg-violet-700 text-white" : "bg-violet-50 text-violet-900 hover:bg-violet-100"}`}>{s}</button>)}</div>
            <div className="mt-3 flex flex-wrap items-center gap-3"><span className="text-xs font-bold text-slate-600">Difficulty</span><select value={level} disabled={mockActive} onChange={e => { setLevel(e.target.value); setQuestionIndex(0); setChoice(null); setRevealed(false); }} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"><option>Junior</option><option>Senior</option></select><span className="text-xs text-slate-500">Starter practice set · more verified questions can be added by subject and grade.</span></div>
          </section>

          <section className="rounded-2xl border border-violet-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h3 className="font-extrabold text-slate-900">Timed Olympiad mock</h3><p className="mt-1 text-sm text-slate-600">Eight minutes · {mockQuestions.length} mixed {level.toLowerCase()} questions · review every explanation afterwards.</p></div>
              <div className="rounded-xl bg-violet-50 px-3 py-2 text-sm font-black tabular-nums text-violet-900">{Math.floor(mockSeconds / 60)}:{String(mockSeconds % 60).padStart(2, "0")}</div>
            </div>
            {!mockActive && !mockFinished && <button onClick={startMock} className="mt-4 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-bold text-white">Start timed mock</button>}
            {mockActive && <div className="mt-4 space-y-4">
              {mockQuestions.map((q, index) => <div key={q.id} className="rounded-xl border border-slate-200 p-3"><p className="text-xs font-bold text-violet-800">Question {index + 1} · {q.subject}</p><p className="mt-2 text-sm font-semibold text-slate-900">{q.prompt}</p><div className="mt-2 grid gap-2 sm:grid-cols-2">{q.options.map((option, i) => <button key={option} onClick={() => setMockAnswers(previous => ({ ...previous, [q.id]: i }))} className={`rounded-lg border px-3 py-2 text-left text-sm ${mockAnswers[q.id] === i ? "border-violet-500 bg-violet-50 text-violet-900" : "border-slate-200 text-slate-700"}`}>{String.fromCharCode(65+i)}. {option}</button>)}</div></div>)}
              <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs text-slate-500">{mockAttempted} of {mockQuestions.length} answered</span><button onClick={finishMock} className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white">Submit mock</button></div>
            </div>}
            {mockFinished && <div className="mt-4 rounded-xl bg-violet-50 p-3"><p className="font-extrabold text-violet-950">Mock result: {mockCorrect}/{mockQuestions.length} ({Math.round(mockCorrect / Math.max(mockQuestions.length, 1) * 100)}%)</p><p className="mt-1 text-sm text-violet-900">Attempted {mockAttempted} questions. Review the worked explanations and retry when ready.</p><div className="mt-3 space-y-3">{mockQuestions.map((q,index) => <div key={q.id} className="rounded-lg border border-violet-100 bg-white p-3"><p className="text-xs font-bold text-slate-500">Question {index + 1} · {q.subject}</p><p className="mt-1 text-sm font-semibold text-slate-900">{q.prompt}</p><p className="mt-1 text-xs text-slate-700">Your answer: {mockAnswers[q.id] === undefined ? "Not answered" : q.options[mockAnswers[q.id]]} · Correct answer: {q.options[q.answer]}</p><p className="mt-2 text-sm leading-relaxed text-slate-600">{q.explanation}</p></div>)}</div><button onClick={startMock} className="mt-3 rounded-lg bg-violet-700 px-3 py-2 text-xs font-bold text-white">Try again</button></div>}
            <div className="mt-4 border-t border-slate-100 pt-3"><div className="flex flex-wrap gap-4 text-xs text-slate-600"><span>Completed mocks: <b className="text-slate-900">{mockHistory.length}</b></span><span>Average accuracy: <b className="text-slate-900">{averageMockAccuracy}%</b></span></div>
              {mockHistory.length > 0 && <div className="mt-2 space-y-1">{mockHistory.slice(0,3).map((result,index) => <p key={result.date + index} className="text-xs text-slate-500">{new Date(result.date).toLocaleDateString()} · {result.level} · {result.correct}/{result.total} correct</p>)}</div>}
            </div>
          </section>

          {question ? <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-800">{question.subject} · {question.level}</span><span className="text-xs font-semibold text-slate-500">Question {questionIndex + 1}</span></div>
            <h3 className="mt-4 text-base font-bold leading-relaxed text-slate-900">{question.prompt}</h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">{question.options.map((option, i) => <button key={option} disabled={revealed} onClick={() => setChoice(i)} className={`rounded-xl border p-3 text-left text-sm font-semibold transition ${revealed && i === question.answer ? "border-emerald-500 bg-emerald-50 text-emerald-900" : choice === i ? "border-violet-500 bg-violet-50 text-violet-900" : "border-slate-200 text-slate-700 hover:border-violet-300"}`}><span className="mr-2 font-black">{String.fromCharCode(65+i)}.</span>{option}{revealed && i === question.answer && <CheckCircle2 className="ml-2 inline h-4 w-4" />}{revealed && choice === i && i !== question.answer && <XCircle className="ml-2 inline h-4 w-4 text-red-600" />}</button>)}</div>
            {!revealed ? <button onClick={answerQuestion} disabled={choice === null} className="mt-4 rounded-xl bg-violet-700 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-40">Check answer</button> : <div className="mt-4 rounded-xl bg-slate-50 p-4"><p className="text-sm font-extrabold text-slate-900">{choice === question.answer ? "Correct — well done!" : "Not quite. Study the solution below."}</p><p className="mt-2 text-sm leading-relaxed text-slate-700">{question.explanation}</p><button onClick={nextQuestion} className="mt-3 rounded-xl bg-violet-700 px-4 py-2 text-sm font-bold text-white">Next challenge</button></div>}
            <p className="mt-3 text-xs text-slate-500">Correct answers recorded on this device: {scores[question.id] ?? 0}</p>
          </section> : <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600">No starter question is available for this subject and level yet. Try another subject or difficulty.</section>}

          <section className="rounded-2xl border border-violet-200 bg-violet-50 p-4"><h3 className="font-extrabold text-violet-950">Preparing for recognised Olympiads</h3><p className="mt-1 text-sm leading-relaxed text-violet-950">Kasukulu provides preparation and practice, not official selection or entry. Eligibility, national team selection, registration and competition dates are controlled by each recognised organiser and the relevant national body. Ask your school or subject teacher to confirm the current route before applying.</p><p className="mt-2 text-xs text-violet-900">This academy's starter questions are original practice items, not official past Olympiad papers.</p></section>
        </div>
      )}
    </div>
  );
}
