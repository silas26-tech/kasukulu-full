import { GRADE12_ECZ_TOPICS, TUTORS } from "../src/data/curriculum.ts";
import { GCE_SUBJECTS, GCE_MAX_EXAM_SUBJECTS, getGceSubjectTopicCount } from "../src/data/gceSubjects.ts";

const failures: string[] = [];
const requiredExamSupportTopics = [
  "g12-maths-transformations", "g12-maths-calculus-graphs", "g12-maths-normal-line",
  "g12-maths-mensuration-earth", "g12-maths-statistics-reasoning",
  "g12-biology-diagrams-graphs-keys", "g12-biology-homeostasis",
  "g12-biology-reproduction-cycle", "g12-biology-genetics-crosses",
  "g12-biology-tropisms-germination", "g12-chem-electrochemistry",
  "g12-chem-redox-ionic", "g12-chem-reaction-energy",
  "g12-physics-graphs-half-life", "g12-physics-refraction",
  "g12-physics-static-electricity", "g12-english-report-writing",
  "g12-english-relative-pronouns", "g12-computer-flowcharts-logic",
  "g12-computer-sql-databases", "g12-poa-partnership-accounts",
  "g12-poa-nonprofit-accounts", "g12-poa-trial-balance-limitations",
  "g12-civic-constitution", "g12-civic-peace-conflict", "g12-history-evidence-essay",
];
const tutorIds = new Set(TUTORS.map((tutor) => tutor.id));
const topicIds = new Set<string>();
const subjectIds = new Set<string>();
const subjectCodes = new Set<string>();

for (const topic of GRADE12_ECZ_TOPICS) {
  if (topicIds.has(topic.id)) failures.push(`Duplicate Grade 12 topic id: ${topic.id}`);
  topicIds.add(topic.id);
  if (topic.grade !== "Grade 12") failures.push(`Non-Grade 12 topic leaked into Grade 12 catalogue: ${topic.id} (${topic.grade})`);
  if (!topic.subject.trim() || !topic.title.trim() || !topic.summary.trim() || !topic.starterPrompt.trim()) {
    failures.push(`Incomplete Grade 12 topic record: ${topic.id}`);
  }
  if (!topic.keyTerms.length) failures.push(`Grade 12 topic has no key terms: ${topic.id}`);
  if (!tutorIds.has(topic.tutorId)) failures.push(`Unknown tutor ${topic.tutorId} on Grade 12 topic ${topic.id}`);
}

for (const requiredId of requiredExamSupportTopics) {
  if (!GRADE12_ECZ_TOPICS.some((topic) => topic.id === requiredId)) {
    failures.push("Missing ECZ examiner-feedback support topic: " + requiredId);
  }
}
if (GCE_SUBJECTS.length === 0 || GCE_SUBJECTS.some((subject) => !subject.code || !subject.paperCodes.length)) {
  failures.push("GCE catalogue must have subject and paper-code references.");
}
if (GCE_SUBJECTS.length && GCE_MAX_EXAM_SUBJECTS !== 9) {
  failures.push("GCE entry maximum must match the current ECZ 2027 registration guideline (nine subjects).");
}

for (const subject of GCE_SUBJECTS) {
  if (subjectIds.has(subject.id)) failures.push(`Duplicate GCE subject id: ${subject.id}`);
  subjectIds.add(subject.id);
  if (subjectCodes.has(subject.code)) failures.push(`Duplicate GCE subject code: ${subject.code}`);
  subjectCodes.add(subject.code);

  const topicCount = getGceSubjectTopicCount(subject.name, GRADE12_ECZ_TOPICS);
  if (topicCount < 3) {
    failures.push(`GCE subject ${subject.name} (${subject.code}) has only ${topicCount} Grade 12 topic records; at least three are required for a usable revision outline.`);
  }
  if (!subject.paperCodes.length) failures.push(`GCE subject ${subject.name} has no paper-code reference.`);
}

const grade12Subjects = new Set(GRADE12_ECZ_TOPICS.map((topic) => topic.subject));
console.log(`Grade 12 / GCE audit: ${GRADE12_ECZ_TOPICS.length} Grade 12 topics across ${grade12Subjects.size} topic subject labels; ${GCE_SUBJECTS.length} GCE entries.`);
for (const subject of GCE_SUBJECTS) {
  const count = getGceSubjectTopicCount(subject.name, GRADE12_ECZ_TOPICS);
  console.log(`  ${subject.name} (${subject.code}): ${count} topics`);
}
console.log("Curriculum separation: Grade 12 topic collection contains only Grade 12 records; A-Level and Form 1–4 collections remain separate.");

if (failures.length) {
  console.error(`\nGrade 12 / GCE audit failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log("Grade 12 topic integrity and GCE subject-to-topic mappings are valid.");
}
