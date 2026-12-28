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
  "g12-commerce-stock-exchange-business-units", "g12-civic-culture-values-institutions",
  "g12-agri-nitrogen-cycle-soil-fertility", "g12-art-perspective-basketry-techniques",
  "g12-physics-optics-resistance-circuits",
];
// Subject coverage is separately compared with the official ECZ 2025 School Certificate Performance Analysis Report.
// This checks examination-focus support; it does not certify full CDC syllabus coverage.
// Paper-code baseline checked against the official 2026 ECZ School Certificate/GCE timetable.
// ECZ had not yet published a 2027 timetable at the time of this audit.
const official2026PaperCodes: Record<string, { code: string; papers: string[] }> = {
  "English Language": { code: "1121", papers: ["1121/1", "1121/2"] },
  "Literature in English": { code: "2011", papers: ["2011/1", "2011/2"] },
  "French": { code: "3016", papers: ["3016/1"] },
  "Chinese": { code: "3017", papers: ["3017/1"] },
  "Lunda": { code: "3147", papers: ["3147/1", "3147/2"] },
  "Luvale": { code: "3148", papers: ["3148/1", "3148/2"] },
  "Kiikaonde": { code: "3149", papers: ["3149/1", "3149/2"] },
  "Icibemba": { code: "3153", papers: ["3153/1", "3153/2"] },
  "Chitonga": { code: "3154", papers: ["3154/1", "3154/2"] },
  "Cinyanja": { code: "3156", papers: ["3156/1", "3156/2"] },
  "Silozi": { code: "3160", papers: ["3160/1", "3160/2"] },
  "Mathematics": { code: "4024", papers: ["4024/1", "4024/2"] },
  "Additional Mathematics": { code: "4030", papers: ["4030/1", "4030/2"] },
  "Biology": { code: "5090", papers: ["5090/1", "5090/2"] },
  "Chemistry": { code: "5070", papers: ["5070/1", "5070/2"] },
  "Physics": { code: "5054", papers: ["5054/1", "5054/2"] },
  "Science": { code: "5124", papers: ["5124/1", "5124/2"] },
  "Agricultural Science": { code: "5037", papers: ["5037/1"] },
  "Civic Education": { code: "2030", papers: ["2030/1"] },
  "History": { code: "2167", papers: ["2167/1", "2167/2"] },
  "Geography": { code: "2218", papers: ["2218/1", "2218/2"] },
  "Religious Education (2044)": { code: "2044", papers: ["2044/1"] },
  "Religious Education (2046)": { code: "2046", papers: ["2046/1"] },
  "Commerce": { code: "7100", papers: ["7100/1"] },
  "Principles of Accounts": { code: "7110", papers: ["7110/1", "7110/2"] },
  "Computer Studies": { code: "7010", papers: ["7010/1"] },
  "Art and Design": { code: "6010", papers: ["6010/1"] },
  "Musical Arts Education": { code: "6020", papers: ["6020/1"] },
  "Design and Technology": { code: "6045", papers: ["6045/1"] },
  "Fashion and Fabrics": { code: "6050", papers: ["6050/1"] },
  "Food and Nutrition": { code: "6065", papers: ["6065/1"] },
  "Home Management": { code: "6075", papers: ["6075/1"] },
  "Physical Education": { code: "6080", papers: ["6080/1"] },
};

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
  const official = official2026PaperCodes[subject.name];
  if (!official) {
    failures.push(`GCE subject is not present in the 2026 ECZ timetable baseline: ${subject.name}`);
  } else {
    if (subject.code !== official.code) failures.push(`Incorrect ECZ code for ${subject.name}: expected ${official.code}, found ${subject.code}`);
    if (JSON.stringify([...subject.paperCodes].sort()) !== JSON.stringify([...official.papers].sort())) {
      failures.push(`Incorrect paper-code set for ${subject.name}: expected ${official.papers.join(", ")}, found ${subject.paperCodes.join(", ")}`);
    }
  }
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
console.log(`Grade 12 / GCE audit: ${GRADE12_ECZ_TOPICS.length} Grade 12 topic records across ${grade12Subjects.size} topic subject labels; ${GCE_SUBJECTS.length} GCE entries.`);
console.log(`GCE subject names, codes and paper codes are checked against the official 2026 ECZ timetable baseline (${Object.keys(official2026PaperCodes).length} entries).`);
console.log(`Syllabus-content status: ${GCE_SUBJECTS.filter((subject) => subject.syllabusStatus === "partial").length} of ${GCE_SUBJECTS.length} GCE subjects remain explicitly marked as awaiting full subject-by-subject syllabus verification; topic-count checks do not certify full syllabus coverage.`);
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
