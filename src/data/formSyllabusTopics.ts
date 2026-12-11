// Turns the detailed Form 1 to Form 4 syllabi (Physics, Biology, ICT, English) into
// normal syllabus topics, so each grade shows them in Subjects, lessons and quizzes.
//
// Form to grade: Form 1 = Grade 8, Form 2 = Grade 9, Form 3 = Grade 10 and 11, Form 4 = Grade 12.
import type { SyllabusTopic, GradeLevel } from "./curriculum.ts";
import { PHYSICS_FORM_1_TO_4_TOPICS } from "./physicsFormSyllabus.ts";
import { BIOLOGY_FORM_1_TO_4_TOPICS } from "./biologyFormSyllabus.ts";
import { ICT_FORM_1_TO_4_TOPICS } from "./ictFormSyllabus.ts";
import { ENGLISH_FORM_1_TO_4_TOPICS } from "./englishFormSyllabus.ts";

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
}

function convert(
  raw: RawFormTopic[],
  subject: string,
  tutorId: string
): SyllabusTopic[] {
  const out: SyllabusTopic[] = [];
  for (const t of raw) {
    const grades = FORM_TO_GRADES[t.form];
    if (!grades || !t.title || !t.summary) continue;
    for (const grade of grades) {
      // Grades 8 and 9 study Integrated Science, so Physics and Biology topics are listed there.
      const inIntegrated = (grade === "Grade 8" || grade === "Grade 9") && (subject === "Physics" || subject === "Biology");
      out.push({
        id: `${t.id}-g${grade.replace("Grade ", "")}`,
        tutorId,
        grade,
        subject: inIntegrated ? "Integrated Science" : subject,
        title: inIntegrated ? `${subject}: ${t.title}` : t.title,
        summary: t.summary,
        keyTerms: [t.unit ?? t.component ?? subject, t.form],
        starterPrompt: `Teach me "${t.title}" from the ${t.form} ${subject} syllabus. Start simply and give me an example.`,
      });
    }
  }
  return out;
}

export function buildFormSyllabusTopics(): SyllabusTopic[] {
  return [
    ...convert(PHYSICS_FORM_1_TO_4_TOPICS as RawFormTopic[], "Physics", "phiri"),
    ...convert(BIOLOGY_FORM_1_TO_4_TOPICS as RawFormTopic[], "Biology", "mwansa"),
    ...convert(ICT_FORM_1_TO_4_TOPICS as RawFormTopic[], "Computer Studies / ICT", "chisanga"),
    ...convert(ENGLISH_FORM_1_TO_4_TOPICS as unknown as RawFormTopic[], "English Language", "banda"),
  ];
}
