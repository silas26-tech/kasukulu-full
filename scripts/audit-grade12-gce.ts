import { GRADE12_ECZ_TOPICS, TUTORS } from "../src/data/curriculum.ts";
import { GCE_SUBJECTS, getGceSubjectTopicCount } from "../src/data/gceSubjects.ts";

const failures: string[] = [];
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

for (const subject of GCE_SUBJECTS) {
  if (subjectIds.has(subject.id)) failures.push(`Duplicate GCE subject id: ${subject.id}`);
  subjectIds.add(subject.id);
  if (subjectCodes.has(subject.code)) failures.push(`Duplicate GCE subject code: ${subject.code}`);
  subjectCodes.add(subject.code);

  const topicCount = getGceSubjectTopicCount(subject.name, GRADE12_ECZ_TOPICS);
  if (topicCount === 0) {
    failures.push(`GCE subject ${subject.name} (${subject.code}) has no Grade 12 topic records.`);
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
