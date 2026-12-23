import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  buildMonthlyStudyPlan,
  getPaidStageIndex,
  getUnlockedTopicIdsThroughStage,
  MONTHLY_STAGE_DAYS,
} from "../src/data/monthlyStudyPlan.ts";

const makeTopics = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    id: `topic-${index + 1}`,
    grade: "Grade 9",
    subject: "Mathematics",
    title: `Topic ${index + 1}`,
  }));

const day = 86_400_000;
const start = 1_800_000_000_000;
const nine = buildMonthlyStudyPlan(makeTopics(9));
assert.equal(nine.length, 9, "The plan must always contain nine stages.");
assert.deepEqual(nine.map((stage) => [stage.term, stage.month]), [
  [1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3],
]);
assert.deepEqual(nine.map((stage) => stage.topicIds[0]), makeTopics(9).map((topic) => topic.id));
assert.equal(nine.flatMap((stage) => stage.topicIds).length, 9, "Every topic must appear once.");
assert.deepEqual(getUnlockedTopicIdsThroughStage(makeTopics(9), 0), ["topic-1"]);
assert.deepEqual(getUnlockedTopicIdsThroughStage(makeTopics(9), 8), makeTopics(9).map((topic) => topic.id));

const eighteen = buildMonthlyStudyPlan(makeTopics(18));
assert.ok(eighteen.every((stage) => stage.topicIds.length === 2), "Eighteen topics should distribute evenly.");
assert.equal(buildMonthlyStudyPlan(makeTopics(1))[0].topicIds[0], "topic-1");
assert.ok(buildMonthlyStudyPlan([]).every((stage) => stage.topicIds.length === 0));

const unlocks = Array.from({ length: 9 }, (_, index) => start + index * MONTHLY_STAGE_DAYS * day);
assert.equal(getPaidStageIndex(unlocks, start - 1), 0, "Before the first payment unlock, the safe default is stage one index.");
assert.equal(getPaidStageIndex(unlocks, start), 0, "First payment unlocks stage one immediately.");
assert.equal(getPaidStageIndex(unlocks, start + MONTHLY_STAGE_DAYS * day - 1), 0, "The next stage stays locked before its date.");
assert.equal(getPaidStageIndex(unlocks, start + MONTHLY_STAGE_DAYS * day), 1, "The next stage unlocks at the exact renewal timestamp.");
assert.equal(getPaidStageIndex(unlocks, start + 8 * MONTHLY_STAGE_DAYS * day), 8, "The ninth payment unlocks the final stage.");

const serverSource = readFileSync(new URL("../server.ts", import.meta.url), "utf8");
const paymentsSource = readFileSync(new URL("../src/data/payments.ts", import.meta.url), "utf8");
assert.match(paymentsSource, /export const KASUKULU_FREE_TRIAL = true;/, "The public trial must be enabled for this release.");
assert.match(serverSource, /if \(KASUKULU_FREE_TRIAL\)/, "Server topic and paper checks must respect the free-trial switch.");
assert.match(paymentsSource, /lessons: !KASUKULU_FREE_TRIAL,[\s\S]*papers: !KASUKULU_FREE_TRIAL/, "Client paywalls must use the same free-trial switch.");
function routeSource(start: string, end: string): string {
  const from = serverSource.indexOf(start);
  const to = serverSource.indexOf(end, from + start.length);
  assert.ok(from >= 0 && to > from, `Route boundary missing: ${start}`);
  return serverSource.slice(from, to);
}
const topicDrillRoute = routeSource('app.post("/api/tutor/topic-drill"', 'app.post("/api/tutor/blackboard"');
const partsRoute = routeSource('app.post("/api/tutor/lesson-parts"', 'app.post("/api/tutor/lesson"');
const quizRoute = routeSource('app.post("/api/tutor/quiz"', 'app.post("/api/tutor/mock"');
const mockRoute = routeSource('app.post("/api/tutor/mock"', 'app.post("/api/tutor/practice"');
const practiceRoute = routeSource('app.post("/api/tutor/practice"', 'app.post("/api/tutor/speak"');
assert.ok(topicDrillRoute.includes("requireMonthlyTopicAccess"), "Topic drills must enforce monthly topic access.");
assert.ok(partsRoute.indexOf("requireMonthlyTopicAccess") < partsRoute.indexOf("readJsonFromDisk"), "Lesson-part access must be checked before serving cached content.");
assert.ok(quizRoute.includes("requireMonthlyTopicAccess"), "Topic quizzes must enforce monthly topic access.");
assert.ok(mockRoute.includes("getMonthlyTopicAccess") && mockRoute.includes("unlockedTopics"), "Mock papers must use only currently released topics.");
assert.ok(mockRoute.includes('"mock-v2"') && mockRoute.includes("unlockedTopics.map"), "Mock-paper cache keys must include the released topic set.");
assert.ok(practiceRoute.includes("requireMonthlyTopicAccess"), "Weak-spot practice must enforce monthly topic access.");
const paperAccessStart = serverSource.indexOf("async function hasPaidPaperAccess");
const paperAccessEnd = serverSource.indexOf("function deviceOrAccountKey", paperAccessStart);
const paperAccessHelper = serverSource.slice(paperAccessStart, paperAccessEnd);
assert.ok(paperAccessHelper.includes("storedGrade === paper.grade"), "Guided past-paper access must match the purchased grade.");

console.log("Monthly access audit: nine-stage order, balanced allocation, empty/small subjects, payment boundaries, and tutor-route enforcement passed.");
