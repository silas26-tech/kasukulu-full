// Turns the detailed Form 1 to Form 4 syllabi into normal syllabus topics, so each grade
// shows them in Subjects, lessons and quizzes.
//
// Form to grade: Form 1 = Grade 8, Form 2 = Grade 9, Form 3 = Grade 10 and 11, Form 4 = Grade 12.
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

const FORM_TO_GRADES: Record<string, GradeLevel[]> = {
  "Form 1": ["Grade 8"],
  "Form 2": ["Grade 9"],
  "Form 3": ["Grade 10", "Grade 11"],
  "Form 4": ["Grade 12"],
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
}

const SPECS: Spec[] = [
  { raw: PHYSICS_FORM_1_TO_4_TOPICS, subject: "Physics", tutorId: "phiri", jointSubject: "Integrated Science" },
  { raw: BIOLOGY_FORM_1_TO_4_TOPICS, subject: "Biology", tutorId: "mwansa", jointSubject: "Integrated Science" },
  { raw: CHEMISTRY_FORM_TOPICS, subject: "Chemistry", tutorId: "mwansa", jointSubject: "Integrated Science" },
  { raw: ICT_FORM_1_TO_4_TOPICS, subject: "Computer Studies / ICT", tutorId: "chisanga" },
  { raw: ENGLISH_FORM_1_TO_4_TOPICS, subject: "English Language", tutorId: "banda" },
  { raw: LITERATURE_FORM_TOPICS, subject: "Literature in English", tutorId: "mumba", jointSubject: "English Language" },
  { raw: MATHEMATICS_FORM_TOPICS, subject: "Mathematics", tutorId: "chanda" },
  { raw: ADDITIONAL_MATHEMATICS_FORM_TOPICS, subject: "Additional Mathematics", tutorId: "chanda" },
  { raw: COMBINED_SCIENCE_FORM_TOPICS, subject: "Combined Science", tutorId: "phiri" },
  { raw: GEOGRAPHY_FORM_TOPICS, subject: "Geography", tutorId: "ngandu", jointSubject: "Social Studies" },
  { raw: HISTORY_FORM_TOPICS, subject: "History", tutorId: "banda", jointSubject: "Social Studies" },
  { raw: RELIGIOUS_EDUCATION_FORM_TOPICS, subject: "Religious Education", tutorId: "banda", jointSubject: "Social Studies" },
  { raw: SOCIAL_STUDIES_FORM_TOPICS, subject: "Social Studies", tutorId: "banda" },
  { raw: CIVIC_EDUCATION_FORM_TOPICS, subject: "Civic Education", tutorId: "banda" },
  { raw: AGRICULTURAL_SCIENCE_FORM_TOPICS, subject: "Agricultural Science", tutorId: "ngandu" },
  { raw: PRINCIPLES_OF_ACCOUNTS_FORM_TOPICS, subject: "Principles of Accounts", tutorId: "mulenga", jointSubject: "Business Studies" },
  { raw: COMMERCE_FORM_TOPICS, subject: "Commerce", tutorId: "mulenga", jointSubject: "Business Studies" },
  { raw: BUSINESS_STUDIES_FORM_TOPICS, subject: "Business Studies", tutorId: "mulenga" },
  { raw: ZAMBIAN_LANGUAGES_FORM_TOPICS, subject: "Zambian Languages", tutorId: "mumba" },
  { raw: ART_AND_DESIGN_FORM_TOPICS, subject: "Art and Design", tutorId: "mumba", jointSubject: "Creative & Technology Studies" },
  { raw: CREATIVE_TECHNOLOGY_STUDIES_FORM_TOPICS, subject: "Creative & Technology Studies", tutorId: "chisanga" },
];

function convert(spec: Spec): SyllabusTopic[] {
  const out: SyllabusTopic[] = [];
  for (const t of spec.raw as RawFormTopic[]) {
    const grades = FORM_TO_GRADES[t.form];
    if (!grades || !t.title || !t.summary) continue;
    for (const grade of grades) {
      // Label topics with the Form that matches the grade (Grade 8 = Form 1 ... Grade 12 = Form 5).
      const formName = `Form ${Number(grade.replace("Grade ", "")) - 7}`;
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
