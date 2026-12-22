/**
 * Kasukulu's recommended nine-month teaching sequence.
 *
 * Topic order is preserved exactly as supplied by the subject syllabus data.
 * Unless a syllabus explicitly supplies term/period allocations, these are
 * recommended pacing allocations, not official ECZ term dates or period counts.
 */
export interface PlannedTopic {
  id: string;
  grade: string;
  subject: string;
  title: string;
}
export interface MonthlyStudyStage {
  term: 1 | 2 | 3;
  month: 1 | 2 | 3;
  stage: number;
  topicIds: string[];
  topicTitles: string[];
  allocation: "recommended";
  totalTopics: number;
}
export const MONTHLY_STAGE_DAYS = 30;
export const STAGES_PER_YEAR = 9;

/** Split the existing syllabus order into nine contiguous, balanced stages. */
export function buildMonthlyStudyPlan<T extends PlannedTopic>(topics: T[]): MonthlyStudyStage[] {
  const stages: MonthlyStudyStage[] = Array.from({ length: STAGES_PER_YEAR }, (_, index) => ({
    term: (Math.floor(index / 3) + 1) as 1 | 2 | 3,
    month: ((index % 3) + 1) as 1 | 2 | 3,
    stage: index + 1, topicIds: [], topicTitles: [],
    allocation: "recommended" as const, totalTopics: topics.length,
  }));
  topics.forEach((topic, index) => {
    const stage = Math.min(STAGES_PER_YEAR - 1, Math.floor(index * STAGES_PER_YEAR / Math.max(1, topics.length)));
    stages[stage].topicIds.push(topic.id);
    stages[stage].topicTitles.push(topic.title);
  });
  return stages;
}
export function getCurrentStageIndex(startedAt: number, now = Date.now()): number {
  const elapsedMonths = Math.max(0, Math.floor((now - startedAt) / (MONTHLY_STAGE_DAYS * 86400000)));
  return elapsedMonths % STAGES_PER_YEAR;
}
export function getUnlockedTopicIds<T extends PlannedTopic>(topics: T[], startedAt: number, now = Date.now()): string[] {
  const plan = buildMonthlyStudyPlan(topics);
  return plan.slice(0, getCurrentStageIndex(startedAt, now) + 1).flatMap((stage) => stage.topicIds);
}

/** Return every topic released through the learner's most recently paid stage. */
export function getUnlockedTopicIdsThroughStage<T extends PlannedTopic>(topics: T[], stageIndex: number): string[] {
  return buildMonthlyStudyPlan(topics)
    .slice(0, Math.max(0, Math.min(STAGES_PER_YEAR - 1, Math.floor(stageIndex))) + 1)
    .flatMap((stage) => stage.topicIds);
}

/** The highest monthly stage whose approved payment period has started. */
export function getPaidStageIndex(unlockDates: number[], now = Date.now()): number {
  let stage = 0;
  for (let index = 0; index < Math.min(STAGES_PER_YEAR, unlockDates.length); index++) {
    if (Number(unlockDates[index]) <= now) stage = index;
    else break;
  }
  return stage;
}
