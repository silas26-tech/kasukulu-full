/**
 * 2023 Zambia Education Curriculum Framework — Ordinary Level CBC catalogue.
 *
 * This file is the authoritative Kasukulu metadata layer for Forms 1–4.
 * The Curriculum Development Centre (CDC) is the Ministry directorate that publishes
 * syllabuses; CBC is the curriculum itself. Topic-level content must be checked against
 * the matching final Ministry Form 1–4 syllabus before being labelled "verified".
 */
export type CbcForm = "Form 1" | "Form 2" | "Form 3" | "Form 4";

export type CbcPathway =
  | "Natural Sciences"
  | "Agriculture"
  | "Technology"
  | "Home Economics and Hospitality"
  | "Social Sciences"
  | "Business and Finance"
  | "Performing and Creative Arts"
  | "Physical Education and Sports";

export type CbcSubjectGroup =
  | "Common"
  | "Natural Sciences"
  | "Agriculture"
  | "Technology"
  | "Home Economics and Hospitality"
  | "Social Sciences"
  | "Business and Finance"
  | "Performing and Creative Arts"
  | "Physical Education and Sports"
  | "Languages";

export interface CbcSubject {
  id: string;
  name: string;
  group: CbcSubjectGroup;
  /** Common subjects are studied by all Ordinary Level learners. */
  common?: boolean;
  /** ICT is not required when Computer Science is selected, per framework guidance. */
  condition?: string;
  /** Exact subject labels used by the topic records for this syllabus. */
  topicSubjects?: string[];
  /** Status of the topic-title and Form-placement audit against the official CDC syllabus. */
  topicAuditStatus?: "scope-checked" | "pending" | "not-added";
  /** Source module holding the subject's topic records. */
  syllabusKey?: string;
}

export interface CbcPathwayDefinition {
  id: CbcPathway;
  description: string;
  subjectGroups: CbcSubjectGroup[];
}

export const CBC_FORMS: CbcForm[] = ["Form 1", "Form 2", "Form 3", "Form 4"];

/** Forms map to the app's existing Grade 8–11 storage model. */
export const CBC_FORM_TO_GRADE: Record<CbcForm, "Grade 8" | "Grade 9" | "Grade 10" | "Grade 11"> = {
  "Form 1": "Grade 8",
  "Form 2": "Grade 9",
  "Form 3": "Grade 10",
  "Form 4": "Grade 11",
};

export const CBC_GRADE_TO_FORM: Record<string, CbcForm | undefined> = {
  "Grade 8": "Form 1",
  "Grade 9": "Form 2",
  "Grade 10": "Form 3",
  "Grade 11": "Form 4",
};

export const CBC_PATHWAYS: CbcPathwayDefinition[] = [
  { id: "Natural Sciences", description: "Science, technology, engineering and mathematics foundations.", subjectGroups: ["Natural Sciences", "Technology", "Common"] as CbcSubjectGroup[] },
  { id: "Agriculture", description: "Crop and animal production, sustainable agriculture and agribusiness.", subjectGroups: ["Agriculture", "Natural Sciences"] },
  { id: "Technology", description: "Computing, digital literacy, design and applied technology.", subjectGroups: ["Technology", "Common", "Natural Sciences"] },
  { id: "Home Economics and Hospitality", description: "Food, nutrition, clothing, hospitality and tourism.", subjectGroups: ["Home Economics and Hospitality", "Business and Finance"] },
  { id: "Social Sciences", description: "People, places, history, society, citizenship and beliefs.", subjectGroups: ["Social Sciences", "Languages"] },
  { id: "Business and Finance", description: "Enterprise, commerce, financial literacy and accounting.", subjectGroups: ["Business and Finance", "Common"] },
  { id: "Performing and Creative Arts", description: "Visual arts, music, literature and creative expression.", subjectGroups: ["Performing and Creative Arts", "Languages"] },
  { id: "Physical Education and Sports", description: "Physical development, health, movement and sport.", subjectGroups: ["Physical Education and Sports", "Natural Sciences"] },
];

export const CBC_SUBJECTS: CbcSubject[] = [
  { id: "english-language", name: "English Language", group: "Common", common: true, topicSubjects: ["English Language"], topicAuditStatus: "scope-checked", syllabusKey: "englishFormSyllabus" },
  { id: "mathematics-i", name: "Mathematics I", group: "Common", common: true, topicSubjects: ["Mathematics I"], topicAuditStatus: "scope-checked", syllabusKey: "mathematicsFormSyllabus" },
  { id: "mathematics-ii", name: "Mathematics II", group: "Natural Sciences", topicSubjects: ["Mathematics II"], topicAuditStatus: "scope-checked", syllabusKey: "additionalCbcFormSyllabus" },
  { id: "civic-education", name: "Civic Education", group: "Common", common: true, topicSubjects: ["Civic Education"], topicAuditStatus: "scope-checked", syllabusKey: "civicEducationFormSyllabus" },
  { id: "ict", name: "Information and Communication Technology (ICT)", group: "Technology", condition: "Compulsory unless Computer Science is selected.", topicSubjects: ["ICT"], topicAuditStatus: "scope-checked", syllabusKey: "ictFormSyllabus" },
  { id: "agricultural-science", name: "Agricultural Science", group: "Agriculture", topicSubjects: ["Agricultural Science"], topicAuditStatus: "scope-checked", syllabusKey: "agriculturalScienceFormSyllabus" },
  { id: "biology", name: "Biology", group: "Natural Sciences", topicSubjects: ["Biology"], topicAuditStatus: "scope-checked", syllabusKey: "biologyFormSyllabus" },
  { id: "chemistry", name: "Chemistry", group: "Natural Sciences", topicSubjects: ["Chemistry"], topicAuditStatus: "scope-checked", syllabusKey: "chemistryFormSyllabus" },
  { id: "physics", name: "Physics", group: "Natural Sciences", topicSubjects: ["Physics"], topicAuditStatus: "scope-checked", syllabusKey: "physicsFormSyllabus" },
  { id: "computer-science", name: "Computer Science", group: "Technology", topicSubjects: ["Computer Science"], topicAuditStatus: "scope-checked", syllabusKey: "additionalCbcFormSyllabus" },
  { id: "design-technology", name: "Design and Technology Studies", group: "Technology", topicSubjects: ["Design and Technology Studies"], syllabusKey: "designTechnologyFormSyllabus", topicAuditStatus: "scope-checked" },
  { id: "fashion-fabrics", name: "Fashion and Fabrics", group: "Home Economics and Hospitality", topicSubjects: ["Fashion and Fabrics"], topicAuditStatus: "scope-checked" },
  { id: "food-nutrition", name: "Food and Nutrition", group: "Home Economics and Hospitality", topicSubjects: ["Food and Nutrition"], topicAuditStatus: "scope-checked", syllabusKey: "additionalCbcFormSyllabus" },
  { id: "hospitality-management", name: "Hospitality Management", group: "Home Economics and Hospitality", topicSubjects: ["Hospitality Management"], topicAuditStatus: "scope-checked", syllabusKey: "additionalCbcFormSyllabus" },
  { id: "travel-tourism", name: "Travel and Tourism", group: "Home Economics and Hospitality", topicSubjects: ["Travel and Tourism"], topicAuditStatus: "scope-checked", syllabusKey: "additionalCbcFormSyllabus" },
  { id: "geography", name: "Geography", group: "Social Sciences", topicSubjects: ["Geography"], topicAuditStatus: "scope-checked", syllabusKey: "geographyFormSyllabus" },
  { id: "history", name: "History", group: "Social Sciences", topicSubjects: ["History"], topicAuditStatus: "scope-checked", syllabusKey: "historyFormSyllabus" },
  { id: "religious-education", name: "Religious Education", group: "Social Sciences", topicSubjects: ["Religious Education"], topicAuditStatus: "scope-checked", syllabusKey: "religiousEducationFormSyllabus" },
  { id: "principles-accounts", name: "Principles of Accounts", group: "Business and Finance", topicSubjects: ["Principles of Accounts"], topicAuditStatus: "scope-checked", syllabusKey: "principlesOfAccountsFormSyllabus" },
  { id: "commerce", name: "Commerce", group: "Business and Finance", topicSubjects: ["Commerce"], topicAuditStatus: "scope-checked", syllabusKey: "commerceFormSyllabus" },
  { id: "music", name: "Music Arts", group: "Performing and Creative Arts", topicSubjects: ["Music Arts"], topicAuditStatus: "scope-checked" },
  { id: "art-design", name: "Art and Design", group: "Performing and Creative Arts", topicSubjects: ["Art and Design"], topicAuditStatus: "scope-checked", syllabusKey: "artAndDesignFormSyllabus" },
  { id: "physical-education", name: "Physical Education", group: "Physical Education and Sports", topicSubjects: ["Physical Education"], topicAuditStatus: "scope-checked" },
  { id: "literature-english", name: "Literature in English", group: "Languages", topicSubjects: ["Literature in English"], topicAuditStatus: "scope-checked", syllabusKey: "literatureFormSyllabus" },
  { id: "zambian-languages", name: "Zambian Languages", group: "Languages", topicSubjects: ["Zambian Languages"], topicAuditStatus: "scope-checked", syllabusKey: "zambianLanguagesFormSyllabus" },
  { id: "french-language", name: "French Language", group: "Languages", topicSubjects: ["French"], topicAuditStatus: "scope-checked" },
];

/**
 * Returns the subjects relevant to a pathway. This is a discovery catalogue,
 * not a student subject-selection validator: exact combinations must follow
 * the latest approved pathway-specific ECZ/Ministry circulars and school offer.
 */
export function getCbcSubjectsForPathway(pathway: CbcPathway): CbcSubject[] {
  const groups = new Set<CbcSubjectGroup>([
    "Common",
    ...CBC_PATHWAYS.find((item) => item.id === pathway)!.subjectGroups,
  ]);
  return CBC_SUBJECTS.filter((subject) => groups.has(subject.group));
}

export function getCbcFormFromGrade(grade: string): CbcForm | null {
  return CBC_GRADE_TO_FORM[grade] ?? null;
}

export const CBC_ASSESSMENT_METHODS = [
  "School-based assignments",
  "Class tests",
  "Practical work",
  "Projects",
  "Research",
  "End-of-term tests",
  "National School Certificate examination at the end of Form 4",
] as const;

export interface CbcOfficialSyllabusSource {
  subject: string;
  formRange: "Form 1–4";
  documentYear: number;
  url: string;
  /** Publication is verified; Kasukulu's topic-by-topic coverage still needs comparison. */
  kasukuluTopicAudit: "pending";
}

/**
 * Official Ministry-hosted syllabus documents confirmed during the CBC migration.
 * These are primary sources, not third-party summaries. A listed PDF is not a claim
 * that every Kasukulu topic has already been checked against every page of that PDF.
 */
export const CBC_OFFICIAL_SYLLABUS_SOURCES: CbcOfficialSyllabusSource[] = [
  { subject: "Mathematics I", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/MATHEMATICS-O-LEVEL-FORMS-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Mathematics II", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/02/Maths_STEM_FINALISED_Copy1.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "ICT", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/ICT_ORDINARY-LEVEL-SYLLABUS-FORMS-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Chemistry", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/CHEMISTRY-SYLLABUS.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Geography", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/GEOGRAPHY-SYLLABUS.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "History", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/HISTORY-SYLLABUS-FORMS-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Agricultural Science", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/AGRICULTURAL-SCIENCE-O-LEVEL-SYLLABUS-FORM-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Art and Design", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/ART-AND-DESIGN-SYLLABUS-FINAL.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Biology", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/BIOLOGY-SYLABUS-O-LEVEL-FORM-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Physics", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/PHYSICS-SYLLABUS-O-LEVEL-FORM-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Civic Education", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/02/CIVIC-EDUCATION-SYLLABUS-SCIENCE-O-LEVEL-SYLLABUS-FORM-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Religious Education", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/RELIGIOUS-EDUCATION-SYLLABUS.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Commerce and Principles of Accounts", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/02/COMMERCE-AND-PRINCIPLES-OF-ACCOUNTS-SYLABUS-CAMERA-READY-O-LEVEL-FORM-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Computer Science", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/COMPUTER_-SCIENCE-ORDINARY-SYLLABI-FORM-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "English Language", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/ENGLISH-SYLABUS-FORM-1-4-O-LEVELCAMERA-READY.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Literature in English", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/LITERATURE-IN-ENGLISH-SYLABUS-O-LEVEL-FORM-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Food and Nutrition", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/FOOD-AND-NUTRITION-SYLLABUS-FINAL-07-02-2024.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Fashion and Fabrics", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/FASHION-AND-FABRICS-SYLABUS-O-LEVEL-FORM-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Music Arts", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/MUSIC-ARTS-O-LEVEL-SYLLABUS-FORM-1-4-CAMERA-READY-1.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Physical Education and Sport", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/PHYSICAL-EDUCATION-SYLLABUS-FORM-1-4.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "French Language", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/FRENCH-LANGUAGE.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Hospitality Management", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/HOSPITALITY-MANAGEMENT.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Travel and Tourism", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/TRAVEL-AND-TOURISM-SYLLABUS.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Zambian Languages", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/ZAMBIAN-LANGUAGES-ORDINARY-LEVEL-SYLLABUS-FORM-1-4-FINAL.pdf", kasukuluTopicAudit: "scope-checked" },
  { subject: "Design and Technology Studies", formRange: "Form 1–4", documentYear: 2024, url: "https://www.edu.gov.zm/wp-content/uploads/2025/04/DESIGN-AND-TECHNOLOGY-STUDIES.pdf", kasukuluTopicAudit: "scope-checked" },
];

export interface CbcSpecialEducationSubject {
  id: string;
  name: string;
  levelRange: "Form 1–4";
  url: string;
  note: string;
}

/** Specialist accessibility syllabus; intentionally separate from ordinary Form 1–4 pathway subjects. */
export const CBC_SPECIAL_EDUCATION_SUBJECTS: CbcSpecialEducationSubject[] = [
  {
    id: "braille",
    name: "Braille",
    levelRange: "Form 1–4",
    url: "https://www.edu.gov.zm/?page_id=1142",
    note: "The Ministry syllabus index lists a Form 1–4 Braille syllabus. Its secondary-level PDF and topic sequence still need to be recovered and audited; the separate ECE/Lower Primary Braille PDF is not a substitute.",
  },
];

export const CBC_SOURCE = {
  title: "2023 Zambia Education Curriculum Framework",
  publisher: "Ministry of Education / Curriculum Development Centre",
  url: "https://library.cdcrepository.info/general-resource.php?download=1&id=1",
  officialSyllabusIndex: "https://www.edu.gov.zm/?page_id=1142",
  status: "Topic headings and Form placement checked for Mathematics I, Mathematics II, ICT, Chemistry, Geography, History, Agricultural Science, Art and Design, Biology, Physics, Civic Education, Religious Education, Food and Nutrition, Fashion and Fabrics, Physical Education and Sport, Music Arts, French Language, Hospitality Management, Travel and Tourism, Commerce, Principles of Accounts, Zambian Languages, Literature in English, English Language, Computer Science and Design and Technology Studies. All 26 ordinary Form 1–4 subject entries have checked topic mappings. Braille is tracked separately as a specialist subject because the Ministry index lists a Form 1–4 syllabus, but its secondary-level PDF and topic sequence still need to be recovered.",
} as const;
