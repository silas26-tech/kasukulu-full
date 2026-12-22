import { ECZ_TOPICS, TUTORS } from "../src/data/curriculum.ts";

const failures: string[] = [];
const ids = new Set<string>();
const tutorIds = new Set(TUTORS.map((tutor) => tutor.id));

for (const topic of ECZ_TOPICS) {
  if (!topic.id?.trim()) failures.push("A topic has no id.");
  else if (ids.has(topic.id)) failures.push(`Duplicate topic id: ${topic.id}`);
  else ids.add(topic.id);

  if (!topic.subject?.trim()) failures.push(`Topic ${topic.id} has no subject.`);
  if (!topic.title?.trim()) failures.push(`Topic ${topic.id} has no title.`);
  if (!topic.summary?.trim()) failures.push(`Topic ${topic.id} has no summary.`);
  if (!topic.starterPrompt?.trim()) failures.push(`Topic ${topic.id} has no starter prompt.`);
  if (!Array.isArray(topic.keyTerms)) failures.push(`Topic ${topic.id} has invalid key terms.`);
  if (!topic.tutorId?.trim() || !tutorIds.has(topic.tutorId)) {
    failures.push(`Topic ${topic.id} references an unknown tutor: ${topic.tutorId || "(empty)"}`);
  }
}

const counts = new Map<string, number>();
for (const topic of ECZ_TOPICS) {
  const key = topic.grade;
  counts.set(key, (counts.get(key) ?? 0) + 1);
}

console.log(`Curriculum audit: ${ECZ_TOPICS.length} topic records, ${ids.size} unique ids, ${TUTORS.length} tutor profiles.`);
for (const [grade, count] of [...counts.entries()].sort(([a], [b]) => a.localeCompare(b))) {
  console.log(`  ${grade}: ${count} topics`);
}

if (failures.length) {
  console.error(`\nCurriculum audit failed with ${failures.length} issue(s):`);
  for (const failure of failures.slice(0, 100)) console.error(`- ${failure}`);
  if (failures.length > 100) console.error(`- ...and ${failures.length - 100} more.`);
  process.exitCode = 1;
} else {
  console.log("Curriculum structure and tutor references are valid.");
}
