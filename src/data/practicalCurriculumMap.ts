import type { GradeLevel } from "./curriculum";

/**
 * ECZ 2026 CBC SBA mapping:
 * Grade 8 = Form 1, Grade 9 = Form 2, Grade 10 = Form 3, Grade 11 = Form 4.
 * ECZ requires SBA in Forms 1–3 and explicitly states there is no SBA in Form 4.
 * The practical guides are supplementary learning activities, not official SBA tasks.
 */
export type PracticalGradeInfo = {
  stage: string;
  title: string;
  message: string;
  sbaLabel: string;
  subjects: string[];
};

const CBC_PRACTICAL_SUBJECTS = [
  "Biology", "Chemistry", "Physics", "Agricultural Science",
  "Art and Design", "Musical Arts Education", "Design and Technology",
  "Fashion and Fabrics", "Food and Nutrition", "Hospitality Management", "Travel and Tourism", "Physical Education",
];

export function getPracticalGradeInfo(grade: GradeLevel): PracticalGradeInfo {
  if (grade === "Grade 8" || grade === "Grade 9" || grade === "Grade 10") {
    const form = grade === "Grade 8" ? "Form 1" : grade === "Grade 9" ? "Form 2" : "Form 3";
    return {
      stage: form,
      title: `${grade} · ${form} practical learning`,
      message: "These guides support practical skills at this stage. ECZ's 2026 SBA guidelines place school-based assessment in Forms 1, 2 and 3. Your teacher and school must set, supervise, assess and record the official SBA tasks.",
      sbaLabel: "SBA stage · teacher assessed",
      subjects: CBC_PRACTICAL_SUBJECTS,
    };
  }
  if (grade === "Grade 11") {
    return {
      stage: "Form 4",
      title: "Grade 11 · Form 4 examination preparation",
      message: "Use these guides to revise practical methods and examination skills. ECZ's 2026 CBC SBA guidelines state that Form 4 is the examination year and has no SBA tasks. Do not treat a Kasukulu activity as an SBA submission.",
      sbaLabel: "Revision only · no Form 4 SBA",
      subjects: CBC_PRACTICAL_SUBJECTS,
    };
  }
  if (grade === "Grade 12") {
    return {
      stage: "Grade 12 / GCE",
      title: "Grade 12 · ECZ practical revision",
      message: "These are supplementary practice guides. Grade 12 School Certificate and GCE subjects follow their applicable ECZ examination syllabuses and paper instructions. Candidates taking a subject with a practical component must confirm an appropriately equipped, approved centre.",
      sbaLabel: "ECZ examination revision",
      subjects: ["Biology", "Chemistry", "Physics", "Agricultural Science", "Geography", "Computer Studies", "Art and Design", "Musical Arts Education", "Design and Technology", "Fashion and Fabrics", "Food and Nutrition", "Home Management", "Physical Education"],
    };
  }
  return {
    stage: grade,
    title: `${grade} · practical guide alignment`,
    message: "Subject-specific practical activities for this grade have not yet been checked against the applicable Zambian syllabus. To avoid showing the wrong work for your grade, the practical guide library is not displayed here yet.",
    sbaLabel: "Grade mapping pending",
    subjects: [],
  };
}
