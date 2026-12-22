// Turns the detailed Form 1 to Form 4 syllabi into normal syllabus topics, so each grade
// shows them in Subjects, lessons and quizzes.
//
// Form to grade: Form 1 = Grade 8, Form 2 = Grade 9, Form 3 = Grade 10, Form 4 = Grade 11. Grade 12 follows the 2013 CDC syllabus;
// where Kasukulu has no separate 2013 list for a subject, Grade 12 uses the Form 4 topics.
// Grades 8 and 9 study joint subjects (Integrated Science, Social Studies, Business Studies,
// English Language, Creative & Technology Studies), so single-subject topics are listed there
// with the subject name in front of the title, for example "Chemistry: Acids and bases".
//
// NOTE: the lists from Mathematics onward were drafted for Kasukulu and need a teacher's review.
import type { SyllabusTopic, GradeLevel } from "./curriculum.ts";
import { PHYSICS_FORM_1_TO_4_TOPICS } from "./physicsFormSyllabus.ts";
import { BIOLOGY_FORM_1_TO_4_TOPICS } from "./biologyFormSyllabus.ts";
import { ICT_FORM_1_TO_4_TOPICS } from "./ictFormSyllabus.ts";
import { ENGLISH_FORM_1_TO_4_TOPICS } from "./englishFormSyllabus.ts";
import { MATHEMATICS_FORM_TOPICS } from "./mathematicsFormSyllabus.ts";
import { ADDITIONAL_MATHEMATICS_FORM_TOPICS } from "./additionalMathematicsFormSyllabus.ts";
import { CHEMISTRY_FORM_TOPICS } from "./chemistryFormSyllabus.ts";
import { COMBINED_SCIENCE_FORM_TOPICS } from "./combinedScienceFormSyllabus.ts";
import { GEOGRAPHY_FORM_TOPICS } from "./geographyFormSyllabus.ts";
import { AGRICULTURAL_SCIENCE_FORM_TOPICS } from "./agriculturalScienceFormSyllabus.ts";
import { HISTORY_FORM_TOPICS } from "./historyFormSyllabus.ts";
import { CIVIC_EDUCATION_FORM_TOPICS } from "./civicEducationFormSyllabus.ts";
import { RELIGIOUS_EDUCATION_FORM_TOPICS } from "./religiousEducationFormSyllabus.ts";
import { SOCIAL_STUDIES_FORM_TOPICS } from "./socialStudiesFormSyllabus.ts";
import { PRINCIPLES_OF_ACCOUNTS_FORM_TOPICS } from "./principlesOfAccountsFormSyllabus.ts";
import { COMMERCE_FORM_TOPICS } from "./commerceFormSyllabus.ts";
import { BUSINESS_STUDIES_FORM_TOPICS } from "./businessStudiesFormSyllabus.ts";
import { LITERATURE_FORM_TOPICS } from "./literatureFormSyllabus.ts";
import { ZAMBIAN_LANGUAGES_FORM_TOPICS } from "./zambianLanguagesFormSyllabus.ts";
import { ART_AND_DESIGN_FORM_TOPICS } from "./artAndDesignFormSyllabus.ts";
import { CREATIVE_TECHNOLOGY_STUDIES_FORM_TOPICS } from "./creativeTechnologyStudiesFormSyllabus.ts";
import {
  RE_2044_TOPICS, RE_2046_TOPICS, GMD_TOPICS, HOME_ECONOMICS_TOPICS, FASHION_TOPICS,
  DESIGN_TECH_TOPICS, PE_TOPICS, MUSIC_TOPICS, WOODWORK_TOPICS, METALWORK_TOPICS,
  FRENCH_TOPICS, CHINESE_TOPICS,
} from "./moreSubjectsSyllabus.ts";

const FORM_TO_GRADES: Record<string, GradeLevel[]> = {
  "Form 1": ["Grade 8"],
  "Form 2": ["Grade 9"],
  "Form 3": ["Grade 10"],
  "Form 4": ["Grade 11", "Grade 12"],
};

interface RawFormTopic {
  id: string;
  form: string;
  title: string;
  summary: string;
  unit?: string;
  component?: string;
  keyPoints?: string[];
}

interface Spec {
  raw: unknown;
  subject: string;
  tutorId: string;
  /** Grades 8 and 9 list this subject under a joint subject, with the subject name in front of the title. */
  jointSubject?: string;
  /** Only use topics from these forms (for example the old Religious Education list stays for Forms 1 and 2). */
  onlyForms?: string[];
  /** Do not use this list for these grades (Biology has its own Grade 12 list from the 2013 syllabus). */
  skipGrades?: string[];
}

const SPECS: Spec[] = [
  { raw: PHYSICS_FORM_1_TO_4_TOPICS, subject: "Physics", tutorId: "phiri", jointSubject: "Integrated Science" },
  { raw: BIOLOGY_FORM_1_TO_4_TOPICS, subject: "Biology", tutorId: "mwansa", jointSubject: "Integrated Science", skipGrades: ["Grade 12"] },
  { raw: CHEMISTRY_FORM_TOPICS, subject: "Chemistry", tutorId: "lungu", jointSubject: "Integrated Science" },
  { raw: ICT_FORM_1_TO_4_TOPICS, subject: "Computer Studies / ICT", tutorId: "chisanga" },
  { raw: ENGLISH_FORM_1_TO_4_TOPICS, subject: "English Language", tutorId: "banda" },
  { raw: LITERATURE_FORM_TOPICS, subject: "Literature in English", tutorId: "mumba", jointSubject: "English Language" },
  { raw: MATHEMATICS_FORM_TOPICS, subject: "Mathematics", tutorId: "chanda" },
  { raw: ADDITIONAL_MATHEMATICS_FORM_TOPICS, subject: "Additional Mathematics", tutorId: "daka" },
  { raw: COMBINED_SCIENCE_FORM_TOPICS, subject: "Combined Science", tutorId: "phiri" },
  { raw: GEOGRAPHY_FORM_TOPICS, subject: "Geography", tutorId: "ngandu", jointSubject: "Social Studies" },
  { raw: HISTORY_FORM_TOPICS, subject: "History", tutorId: "zulu", jointSubject: "Social Studies" },
  { raw: RELIGIOUS_EDUCATION_FORM_TOPICS, subject: "Religious Education", tutorId: "mwila", jointSubject: "Social Studies", onlyForms: ["Form 1", "Form 2"] },
  { raw: RE_2044_TOPICS, subject: "Religious Education 2044", tutorId: "mwila" },
  { raw: RE_2046_TOPICS, subject: "Religious Education 2046", tutorId: "mwila" },
  { raw: GMD_TOPICS, subject: "Geometrical and Mechanical Drawing", tutorId: "njovu" },
  { raw: HOME_ECONOMICS_TOPICS, subject: "Home Economics", tutorId: "njovu" },
  { raw: FASHION_TOPICS, subject: "Fashion and Fabrics", tutorId: "njovu" },
  { raw: DESIGN_TECH_TOPICS, subject: "Design and Technology", tutorId: "njovu" },
  { raw: PE_TOPICS, subject: "Physical Education", tutorId: "janety" },
  { raw: MUSIC_TOPICS, subject: "Music", tutorId: "janety" },
  { raw: WOODWORK_TOPICS, subject: "Woodwork", tutorId: "njovu" },
  { raw: METALWORK_TOPICS, subject: "Metalwork", tutorId: "njovu" },
  { raw: FRENCH_TOPICS, subject: "French", tutorId: "banda" },
  { raw: CHINESE_TOPICS, subject: "Chinese", tutorId: "banda" },
  { raw: SOCIAL_STUDIES_FORM_TOPICS, subject: "Social Studies", tutorId: "makungu" },
  { raw: CIVIC_EDUCATION_FORM_TOPICS, subject: "Civic Education", tutorId: "janety" },
  { raw: AGRICULTURAL_SCIENCE_FORM_TOPICS, subject: "Agricultural Science", tutorId: "sakala" },
  { raw: PRINCIPLES_OF_ACCOUNTS_FORM_TOPICS, subject: "Principles of Accounts", tutorId: "mulenga", jointSubject: "Business Studies" },
  { raw: COMMERCE_FORM_TOPICS, subject: "Commerce", tutorId: "zimba", jointSubject: "Business Studies" },
  { raw: BUSINESS_STUDIES_FORM_TOPICS, subject: "Business Studies", tutorId: "zimba" },
  { raw: ZAMBIAN_LANGUAGES_FORM_TOPICS, subject: "Zambian Languages", tutorId: "bwalya" },
  { raw: ART_AND_DESIGN_FORM_TOPICS, subject: "Art and Design", tutorId: "njovu", jointSubject: "Creative & Technology Studies" },
  { raw: CREATIVE_TECHNOLOGY_STUDIES_FORM_TOPICS, subject: "Creative & Technology Studies", tutorId: "njovu" },
];

function convert(spec: Spec): SyllabusTopic[] {
  const out: SyllabusTopic[] = [];
  for (const t of spec.raw as RawFormTopic[]) {
    const grades = FORM_TO_GRADES[t.form];
    if (!grades || !t.title || !t.summary) continue;
    if (spec.onlyForms && !spec.onlyForms.includes(t.form)) continue;
    for (const grade of grades) {
      if (spec.skipGrades?.includes(grade)) continue;
      // Label topics with the Form that matches the grade (Grade 8 = Form 1 ... Grade 11 = Form 4); Grade 12 stays Grade 12.
      const formName = grade === "Grade 12" ? "Grade 12" : `Form ${Number(grade.replace("Grade ", "")) - 7}`;
      const joint = (grade === "Grade 8" || grade === "Grade 9") && spec.jointSubject;
      out.push({
        id: `${t.id}-g${grade.replace("Grade ", "")}`,
        tutorId: spec.tutorId,
        grade,
        subject: joint ? (spec.jointSubject as string) : spec.subject,
        title: joint ? `${spec.subject}: ${t.title}` : t.title,
        summary: t.summary,
        keyTerms: [t.unit ?? t.component ?? spec.subject, formName],
        starterPrompt: `Teach me "${t.title}" from the ${formName} ${spec.subject} syllabus. Start simply and give me an example.`,
      });
    }
  }
  return out;
}

export function buildFormSyllabusTopics(): SyllabusTopic[] {
  return SPECS.flatMap(convert);
}
