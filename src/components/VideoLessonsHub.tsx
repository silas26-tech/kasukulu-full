import { useMemo, useState } from "react";
import { ArrowLeft, ExternalLink, PlayCircle, Search, Youtube } from "lucide-react";
import type { GradeLevel, SyllabusTopic } from "../data/curriculum";

type Props = {
  grade: GradeLevel;
  topics: SyllabusTopic[];
  onBackHome: () => void;
};

export function VideoLessonsHub({ grade, topics, onBackHome }: Props) {
  const subjects = useMemo(
    () => Array.from(new Set(topics.map((topic) => topic.subject))).sort((a, b) => a.localeCompare(b)),
    [topics]
  );
  const [subject, setSubject] = useState(subjects[0] ?? "");
  const subjectTopics = useMemo(
    () => topics.filter((topic) => topic.subject === subject),
    [topics, subject]
  );
  const [topicTitle, setTopicTitle] = useState(subjectTopics[0]?.title ?? "");
  const [customTopic, setCustomTopic] = useState("");

  const selectedTopic = customTopic.trim() || topicTitle;
  const searchVideos = () => {
    if (!subject || !selectedTopic) return;
    const query = `${grade} ${subject} ${selectedTopic} Zambia ECZ lesson explanation`;
    window.open(
      `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <button type="button" onClick={onBackHome} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </button>

      <section className="overflow-hidden rounded-3xl border border-rose-200 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-5 text-white shadow-lg sm:p-7">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-200">
          <PlayCircle className="h-4 w-4" /> Kasukulu Video Classroom
        </div>
        <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">Learn by watching</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200">
          Find video explanations for your exact grade, subject and syllabus topic. Choose a topic below to find lessons that support your ECZ revision.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-white/10 px-3 py-1.5">{grade}</span>
          <span className="rounded-full bg-white/10 px-3 py-1.5">Topic-focused search</span>
          <span className="rounded-full bg-white/10 px-3 py-1.5">No extra AI generation</span>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Find a video for your lesson</h2>
          <p className="mt-1 text-xs text-slate-500">Select your subject and topic. Kasukulu will search for matching educational videos.</p>
        </div>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">Subject</span>
          <select
            value={subject}
            onChange={(event) => {
              const nextSubject = event.target.value;
              setSubject(nextSubject);
              setTopicTitle(topics.find((topic) => topic.subject === nextSubject)?.title ?? "");
              setCustomTopic("");
            }}
            className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          >
            {subjects.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">Syllabus topic</span>
          <select
            value={topicTitle}
            onChange={(event) => {
              setTopicTitle(event.target.value);
              setCustomTopic("");
            }}
            className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          >
            {subjectTopics.map((topic) => <option key={topic.id} value={topic.title}>{topic.title}</option>)}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">Or enter another topic (optional)</span>
          <input
            value={customTopic}
            onChange={(event) => setCustomTopic(event.target.value)}
            placeholder="e.g. Photosynthesis"
            className="min-h-12 w-full rounded-xl border border-slate-300 px-3 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          />
        </label>

        <button
          type="button"
          onClick={searchVideos}
          disabled={!subject || !selectedTopic}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Youtube className="h-5 w-5" /> Find video lessons <ExternalLink className="h-4 w-4" />
        </button>
      </section>

      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white"><Search className="h-5 w-5" /></div>
          <div>
            <h2 className="text-sm font-bold text-emerald-950">Study smart and save data</h2>
            <p className="mt-1 text-xs leading-relaxed text-emerald-900">
              Video results open on YouTube. Choose a clear lesson that matches your grade and topic. Video streaming uses internet data; return to Kasukulu afterwards to read your notes and practise ECZ questions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
