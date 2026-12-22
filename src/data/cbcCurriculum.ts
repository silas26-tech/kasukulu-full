/**
 * 2023 Zambia Education Curriculum Framework — Ordinary Level CBC catalogue.
 *
 * This file is the authoritative Kasukulu metadata layer for Forms 1–4.
 * Topic-level syllabus content remains in the subject files and must be checked
 * against the matching CDC subject syllabus before being labelled "verified".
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
  /** Topic data currently available in Kasukulu's detailed Form syllabus library. */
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
  { id: "Natural Sciences", description: "Science, technology, engineering and mathematics foundations.", subjectGroups: ["Natural Sciences", "Technology", "Mathematics"] as CbcSubjectGroup[] },
  { id: "Agriculture", description: "Crop and animal production, sustainable agriculture and agribusiness.", subjectGroups: ["Agriculture", "Natural Sciences"] },
  { id: "Technology", description: "Computing, digital literacy, design and applied technology.", subjectGroups: ["Technology", "Mathematics", "Natural Sciences"] },
  { id: "Home Economics and Hospitality", description: "Food, nutrition, clothing, hospitality and tourism.", subjectGroups: ["Home Economics and Hospitality", "Business and Finance"] },
  { id: "Social Sciences", description: "People, places, history, society, citizenship and beliefs.", subjectGroups: ["Social Sciences", "Languages"] },
  { id: "Business and Finance", description: "Enterprise, commerce, financial literacy and accounting.", subjectGroups: ["Business and Finance", "Mathematics"] },
  { id: "Performing and Creative Arts", description: "Visual arts, music, literature and creative expression.", subjectGroups: ["Performing and Creative Arts", "Languages"] },
  { id: "Physical Education and Sports", description: "Physical development, health, movement and sport.", subjectGroups: ["Physical Education and Sports", "Natural Sciences"] },
];

export const CBC_SUBJECTS: CbcSubject[] = [
  { id: "english-language", name: "English Language", group: "Common", common: true, syllabusKey: "englishFormSyllabus" },
  { id: "mathematics", name: "Mathematics", group: "Common", common: true, syllabusKey: "mathematicsFormSyllabus" },
  { id: "civic-education", name: "Civic Education", group: "Common", common: true, syllabusKey: "civicEducationFormSyllabus" },
  { id: "ict", name: "Information and Communication Technology (ICT)", group: "Technology", condition: "Compulsory unless Computer Science is selected.", syllabusKey: "ictFormSyllabus" },
  { id: "agricultural-science", name: "Agricultural Science", group: "Agriculture", syllabusKey: "agriculturalScienceFormSyllabus" },
  { id: "biology", name: "Biology", group: "Natural Sciences", syllabusKey: "biologyFormSyllabus" },
  { id: "chemistry", name: "Chemistry", group: "Natural Sciences", syllabusKey: "chemistryFormSyllabus" },
  { id: "physics", name: "Physics", group: "Natural Sciences", syllabusKey: "physicsFormSyllabus" },
  { id: "computer-science", name: "Computer Science", group: "Technology" },
  { id: "design-technology", name: "Design and Technology", group: "Technology", syllabusKey: "moreSubjectsSyllabus" },
  { id: "fashion-fabrics", name: "Fashion and Fabrics", group: "Home Economics and Hospitality", syllabusKey: "moreSubjectsSyllabus" },
  { id: "food-nutrition", name: "Food and Nutrition", group: "Home Economics and Hospitality", syllabusKey: "moreSubjectsSyllabus" },
  { id: "hospitality-management", name: "Hospitality Management", group: "Home Economics and Hospitality" },
  { id: "travel-tourism", name: "Travel and Tourism", group: "Home Economics and Hospitality", syllabusKey: "moreSubjectsSyllabus" },
  { id: "geography", name: "Geography", group: "Social Sciences", syllabusKey: "geographyFormSyllabus" },
  { id: "history", name: "History", group: "Social Sciences", syllabusKey: "historyFormSyllabus" },
  { id: "religious-education", name: "Religious Education", group: "Social Sciences", syllabusKey: "religiousEducationFormSyllabus" },
  { id: "principles-accounts", name: "Principles of Accounts", group: "Business and Finance", syllabusKey: "principlesOfAccountsFormSyllabus" },
  { id: "commerce", name: "Commerce", group: "Business and Finance", syllabusKey: "commerceFormSyllabus" },
  { id: "music", name: "Music", group: "Performing and Creative Arts", syllabusKey: "moreSubjectsSyllabus" },
  { id: "art-design", name: "Art and Design", group: "Performing and Creative Arts", syllabusKey: "artAndDesignFormSyllabus" },
  { id: "physical-education", name: "Physical Education", group: "Physical Education and Sports", syllabusKey: "moreSubjectsSyllabus" },
  { id: "literature-english", name: "Literature in English", group: "Languages", syllabusKey: "literatureFormSyllabus" },
  { id: "zambian-languages", name: "Zambian Languages", group: "Languages", syllabusKey: "zambianLanguagesFormSyllabus" },
  { id: "foreign-languages", name: "Foreign Languages (French, Chinese, Portuguese, Swahili)", group: "Languages", syllabusKey: "moreSubjectsSyllabus" },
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

export const CBC_SOURCE = {
  title: "2023 Zambia Education Curriculum Framework",
  publisher: "Ministry of Education / Curriculum Development Centre",
  url: "https://library.cdcrepository.info/general-resource.php?download=1&id=1",
  status: "Framework-level catalogue; subject topic maps require syllabus-by-syllabus verification.",
} as const;
