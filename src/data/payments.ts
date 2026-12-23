// Packages learners can buy, and where they send their mobile money.
// CHANGE THE NUMBER AND NAME BELOW if the money should go to a different account, then push.
export const PAY_TO_NUMBER = "0978716728";
export const PAY_TO_NAME = "Silas Kabosha";
export const PAY_NETWORKS = "Airtel Money or MTN Money";

export type Feature = "lessons" | "papers";

/** How long a package lasts: one month. Change here, and the same number in firestore.rules. */
export const PACK_DAYS = 30;

export interface Product {
  id: string;
  track: "primary" | "secondary" | "alevel" | "gce"; // who the package is for
  title: string; // the package name learners see
  tagline: string; // one short line under the name
  desc: string;
  amount: number; // kwacha
  minutes: number; // voice minutes added (0 if none)
  days: number; // access length in days
  subjects: number; // how many subjects the learner chooses (0 = every subject of their grade)
  grants: ("all" | Feature)[]; // older whole-app access (not used by subject packages)
}

// Prices are enforced again by the server in server.ts.
export const PRODUCTS: Product[] = [
  // Primary: Grades 1–7
  { id: "primary1", track: "primary", title: "Basic Package", tagline: "1 subject", desc: "Build a strong foundation in one subject.", amount: 50, minutes: 0, days: PACK_DAYS, subjects: 1, grants: [] },
  { id: "primary3", track: "primary", title: "Smart Package", tagline: "3 subjects", desc: "Make steady progress across three subjects.", amount: 85, minutes: 0, days: PACK_DAYS, subjects: 3, grants: [] },
  { id: "primary_all", track: "primary", title: "Complete Package", tagline: "All subjects", desc: "Explore every subject in your grade.", amount: 120, minutes: 0, days: PACK_DAYS, subjects: 0, grants: [] },

  // Secondary: Grades 8–12
  { id: "subj1", track: "secondary", title: "Basic Package", tagline: "1 subject", desc: "Give one subject your full attention.", amount: 75, minutes: 0, days: PACK_DAYS, subjects: 1, grants: [] },
  { id: "subj3", track: "secondary", title: "Smart Package", tagline: "3 major subjects", desc: "Choose three major subjects and prepare with purpose.", amount: 150, minutes: 0, days: PACK_DAYS, subjects: 3, grants: [] },
  { id: "subj_all", track: "secondary", title: "Complete Package", tagline: "All subjects", desc: "Unlock every subject in your grade.", amount: 265, minutes: 0, days: PACK_DAYS, subjects: 0, grants: [] },

  // A-Level: one subject or the full four-subject pathway
  { id: "alevel1", track: "alevel", title: "Basic Package", tagline: "1 subject", desc: "Build confidence in one A-Level subject.", amount: 85, minutes: 0, days: PACK_DAYS, subjects: 1, grants: [] },
  { id: "alevel_all", track: "alevel", title: "Complete Package", tagline: "All 4 subjects", desc: "Get access to your full four-subject pathway.", amount: 300, minutes: 0, days: PACK_DAYS, subjects: 0, grants: [] },

  // ECZ GCE private candidates keep a separate package range.
  { id: "gce1", track: "gce", title: "Basic Package", tagline: "1 subject", desc: "Pick one GCE subject and go deep.", amount: 85, minutes: 0, days: PACK_DAYS, subjects: 1, grants: [] },
  { id: "gce3", track: "gce", title: "Smart Package", tagline: "3 subjects", desc: "Pick three GCE subjects.", amount: 200, minutes: 0, days: PACK_DAYS, subjects: 3, grants: [] },
  { id: "gce5", track: "gce", title: "Advance Package", tagline: "5 subjects", desc: "Pick five GCE subjects.", amount: 300, minutes: 0, days: PACK_DAYS, subjects: 5, grants: [] },
  { id: "gce_all", track: "gce", title: "Complete Package", tagline: "All subjects", desc: "Every GCE subject. Nothing to choose.", amount: 400, minutes: 0, days: PACK_DAYS, subjects: 0, grants: [] },
];

// Temporary public trial: every learner can use all learning features without paying.
// Set this to false when the schools reopen and paid packages are launched.
// Keep this flag shared by the browser and server so the UI and API cannot disagree.
export const KASUKULU_FREE_TRIAL = true;

// Which parts of the app need a package once the free trial is switched off.
export const PAYWALL: Record<Feature, boolean> = {
  lessons: !KASUKULU_FREE_TRIAL,
  papers: !KASUKULU_FREE_TRIAL,
};
