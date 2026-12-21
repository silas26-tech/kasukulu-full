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
  track: "school" | "gce"; // who the package is for
  title: string; // the package name learners see
  tagline: string; // one short line under the name
  desc: string;
  amount: number; // kwacha
  minutes: number; // voice minutes added (0 if none)
  days: number; // access length in days
  subjects: number; // how many subjects the learner chooses (0 = every subject of their grade)
  grants: ("all" | Feature)[]; // older whole-app access (not used by subject packages)
}

// Prices. If you change a price here, change the same price in firestore.rules too.
export const PRODUCTS: Product[] = [
  { id: "subj1", track: "school", title: "Focus", tagline: "1 subject", desc: "Pick one subject and go deep.", amount: 75, minutes: 0, days: PACK_DAYS, subjects: 1, grants: [] },
  { id: "subj3", track: "school", title: "Trio", tagline: "3 major subjects", desc: "Pick three subjects. Our most popular pack.", amount: 150, minutes: 0, days: PACK_DAYS, subjects: 3, grants: [] },
  { id: "subj5", track: "school", title: "High Five", tagline: "5 subjects", desc: "Pick five subjects and cover most of your timetable.", amount: 250, minutes: 0, days: PACK_DAYS, subjects: 5, grants: [] },
  { id: "subj_all", track: "school", title: "Complete", tagline: "All subjects", desc: "Every subject for your grade. Nothing to choose.", amount: 350, minutes: 0, days: PACK_DAYS, subjects: 0, grants: [] },
  // GCE candidates (people writing the GCE as private candidates)
  { id: "gce1", track: "gce", title: "GCE Focus", tagline: "1 subject", desc: "Pick one GCE subject and go deep.", amount: 85, minutes: 0, days: PACK_DAYS, subjects: 1, grants: [] },
  { id: "gce3", track: "gce", title: "GCE Trio", tagline: "3 subjects", desc: "Pick three GCE subjects.", amount: 200, minutes: 0, days: PACK_DAYS, subjects: 3, grants: [] },
  { id: "gce5", track: "gce", title: "GCE High Five", tagline: "5 subjects", desc: "Pick five GCE subjects.", amount: 300, minutes: 0, days: PACK_DAYS, subjects: 5, grants: [] },
  { id: "gce_all", track: "gce", title: "GCE Complete", tagline: "All subjects", desc: "Every GCE subject. Nothing to choose.", amount: 400, minutes: 0, days: PACK_DAYS, subjects: 0, grants: [] },
];

// School packages are for school (internal) candidates. GCE candidates have their own prices. A-Level is "coming soon".
export const COMING_SOON = [{ id: "alevel", title: "A-Level packages", desc: "Coming soon" }];

// Which parts of the app need a package. Keep everything false while you test with your first learners.
export const PAYWALL: Record<Feature, boolean> = {
  lessons: false,
  papers: false,
};
