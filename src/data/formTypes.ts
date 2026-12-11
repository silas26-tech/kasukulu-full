export type FormName = 'Form 1' | 'Form 2' | 'Form 3' | 'Form 4';

export interface FormTopic {
  id: string;        // e.g. 'math-f1-03'  (prefix-fFORMNUMBER-two digit counter, unique)
  form: FormName;
  unit: string;      // the syllabus unit/theme, e.g. '2. Algebra'
  title: string;     // short topic title, e.g. 'Solving linear equations'
  summary: string;   // one plain-English sentence on what the learner will learn
  keyPoints?: string[]; // 2 to 4 short learning points
}
