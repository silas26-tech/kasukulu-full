import type { SyllabusTopic } from "./curriculum";

/**
 * ECZ GCE private-candidate catalogue.
 * Names and paper codes follow the official 2026 GCE timetable, the latest
 * published timetable used for this baseline. The 2027 ECZ registration
 * guidelines set a maximum of nine GCE subject entries.
 *
 * "partial" means Kasukulu has some Grade 12 topic records, not that the
 * complete official syllabus has been independently verified.
 */
export type GceSyllabusStatus = "partial" | "not-built";
export interface GceSubject {
  id: string;
  name: string;
  code: string;
  paperCodes: string[];
  group: "Languages" | "Humanities" | "Mathematics" | "Sciences" | "Business" | "Creative & Practical";
  syllabusStatus: GceSyllabusStatus;
  note?: string;
  /** Grade 12 topic subject label when it differs from the learner-facing catalogue name. */
  topicSubject?: string;
}
export const GCE_MAX_EXAM_SUBJECTS = 9;
export const GCE_CATALOGUE_BASELINE_YEAR = 2026;

export const GCE_SUBJECTS: GceSubject[] = [
  { id: "english-language", name: "English Language", code: "1121", paperCodes: ["1121/1", "1121/2"], group: "Languages", syllabusStatus: "partial" },
  { id: "literature-english", name: "Literature in English", code: "2011", paperCodes: ["2011/1", "2011/2"], group: "Languages", syllabusStatus: "partial" },
  { id: "french", name: "French", code: "3016", paperCodes: ["3016/1"], group: "Languages", syllabusStatus: "partial" },
  { id: "chinese", name: "Chinese", code: "3017", paperCodes: ["3017/1"], group: "Languages", syllabusStatus: "partial" },
  { id: "lunda", name: "Lunda", code: "3147", paperCodes: ["3147/1", "3147/2"], group: "Languages", syllabusStatus: "partial" },
  { id: "luvale", name: "Luvale", code: "3148", paperCodes: ["3148/1", "3148/2"], group: "Languages", syllabusStatus: "partial" },
  { id: "kiikaonde", name: "Kiikaonde", code: "3149", paperCodes: ["3149/1", "3149/2"], group: "Languages", syllabusStatus: "partial" },
  { id: "icibemba", name: "Icibemba", code: "3153", paperCodes: ["3153/1", "3153/2"], group: "Languages", syllabusStatus: "partial" },
  { id: "chitonga", name: "Chitonga", code: "3154", paperCodes: ["3154/1", "3154/2"], group: "Languages", syllabusStatus: "partial" },
  { id: "cinyanja", name: "Cinyanja", code: "3156", paperCodes: ["3156/1", "3156/2"], group: "Languages", syllabusStatus: "partial" },
  { id: "silozi", name: "Silozi", code: "3160", paperCodes: ["3160/1", "3160/2"], group: "Languages", syllabusStatus: "partial" },

  { id: "mathematics", name: "Mathematics", code: "4024", paperCodes: ["4024/1", "4024/2"], group: "Mathematics", syllabusStatus: "partial" },
  { id: "additional-mathematics", name: "Additional Mathematics", code: "4030", paperCodes: ["4030/1", "4030/2"], group: "Mathematics", syllabusStatus: "partial" },

  { id: "biology", name: "Biology", code: "5090", paperCodes: ["5090/1", "5090/2"], group: "Sciences", syllabusStatus: "partial" },
  { id: "chemistry", name: "Chemistry", code: "5070", paperCodes: ["5070/1", "5070/2"], group: "Sciences", syllabusStatus: "partial" },
  { id: "physics", name: "Physics", code: "5054", paperCodes: ["5054/1", "5054/2"], group: "Sciences", syllabusStatus: "partial" },
  { id: "science", name: "Science", code: "5124", paperCodes: ["5124/1", "5124/2"], group: "Sciences", syllabusStatus: "partial", note: "ECZ lists this as the combined Physical Science option. Check entry rules before combining it with separate Physics and Chemistry entries." },
  { id: "agricultural-science", name: "Agricultural Science", code: "5037", paperCodes: ["5037/1"], group: "Sciences", syllabusStatus: "partial" },

  { id: "civic-education", name: "Civic Education", code: "2030", paperCodes: ["2030/1"], group: "Humanities", syllabusStatus: "partial" },
  { id: "history", name: "History", code: "2167", paperCodes: ["2167/1", "2167/2"], group: "Humanities", syllabusStatus: "partial" },
  { id: "geography", name: "Geography", code: "2218", paperCodes: ["2218/1", "2218/2"], group: "Humanities", syllabusStatus: "partial" },
  { id: "religious-education-2044", name: "Religious Education (2044)", topicSubject: "Religious Education 2044", code: "2044", paperCodes: ["2044/1"], group: "Humanities", syllabusStatus: "partial" },
  { id: "religious-education-2046", name: "Religious Education (2046)", topicSubject: "Religious Education 2046", code: "2046", paperCodes: ["2046/1"], group: "Humanities", syllabusStatus: "partial" },

  { id: "commerce", name: "Commerce", code: "7100", paperCodes: ["7100/1"], group: "Business", syllabusStatus: "partial" },
  { id: "principles-of-accounts", name: "Principles of Accounts", code: "7110", paperCodes: ["7110/1", "7110/2"], group: "Business", syllabusStatus: "partial" },
  { id: "computer-studies", name: "Computer Studies", code: "7010", paperCodes: ["7010/1"], group: "Business", syllabusStatus: "partial" },

  { id: "art-and-design", name: "Art and Design", code: "6010", paperCodes: ["6010/1"], group: "Creative & Practical", syllabusStatus: "partial" },
  { id: "musical-arts-education", name: "Musical Arts Education", code: "6020", paperCodes: ["6020/1"], group: "Creative & Practical", syllabusStatus: "partial" },
  { id: "design-and-technology", name: "Design and Technology", code: "6045", paperCodes: ["6045/1"], group: "Creative & Practical", syllabusStatus: "partial" },
  { id: "fashion-and-fabrics", name: "Fashion and Fabrics", code: "6050", paperCodes: ["6050/1"], group: "Creative & Practical", syllabusStatus: "partial" },
  { id: "food-and-nutrition", name: "Food and Nutrition", code: "6065", paperCodes: ["6065/1"], group: "Creative & Practical", syllabusStatus: "partial" },
  { id: "home-management", name: "Home Management", code: "6075", paperCodes: ["6075/1"], group: "Creative & Practical", syllabusStatus: "partial" },
  { id: "physical-education", name: "Physical Education", code: "6080", paperCodes: ["6080/1"], group: "Creative & Practical", syllabusStatus: "partial" },
];

export function getGceSubjectTopicCount(subject: string, topics: SyllabusTopic[]): number {
  const topicSubject = GCE_SUBJECTS.find((item) => item.name === subject)?.topicSubject ?? subject;
  return topics.filter((topic) => topic.grade === "Grade 12" && topic.subject === topicSubject).length;
}
