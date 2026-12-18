// Packages learners can buy, and where they send their mobile money.
// CHANGE THE NUMBER AND NAME BELOW if the money should go to a different account, then push.
export const PAY_TO_NUMBER = "0978716728";
export const PAY_TO_NAME = "Silas Kabosha";
export const PAY_NETWORKS = "Airtel Money or MTN Money";

export type Feature = "lessons" | "papers";

export interface Product {
  id: string;
  title: string;
  desc: string;
  amount: number; // kwacha
  minutes: number; // voice minutes added (0 if none)
  days: number; // access length in days (0 if none)
  grants: ("all" | Feature)[]; // what the access covers
}

// Starting prices. They are guesses: change them after you see real costs.
// If you change a price here, change the same price in firestore.rules too.
export const PRODUCTS: Product[] = [
  { id: "plus_month", title: "Kasukulu Plus: 1 month", desc: "Everything: lessons, quizzes, past papers, mock exams, GCE corner", amount: 50, minutes: 0, days: 30, grants: ["all"] },
  { id: "plus_term", title: "Kasukulu Plus: 3 months", desc: "Everything for one school term", amount: 120, minutes: 0, days: 90, grants: ["all"] },
  { id: "papers_term", title: "Past papers and mocks: 3 months", desc: "All guided past papers and mock exams", amount: 40, minutes: 0, days: 90, grants: ["papers"] },
  { id: "lessons_term", title: "Lessons and quizzes: 3 months", desc: "All subject lessons, diagrams and quizzes", amount: 40, minutes: 0, days: 90, grants: ["lessons"] },
  { id: "gce_pass", title: "GCE pass: 6 months", desc: "Everything, for GCE candidates preparing to write", amount: 150, minutes: 0, days: 180, grants: ["all"] },
  { id: "voice_10", title: "10 voice minutes", desc: "For live voice classes", amount: 15, minutes: 10, days: 0, grants: [] },
  { id: "voice_30", title: "30 voice minutes", desc: "For live voice classes", amount: 40, minutes: 30, days: 0, grants: [] },
  { id: "voice_90", title: "90 voice minutes", desc: "For live voice classes", amount: 90, minutes: 90, days: 0, grants: [] },
];

// Which parts of the app need a package. Keep everything false while you test with your first learners.
// Set a part to true to lock it for people without a package.
export const PAYWALL: Record<Feature, boolean> = {
  lessons: false,
  papers: false,
};
