// Packages learners can buy, and where they send their mobile money.
// CHANGE THE NUMBER AND NAME BELOW if the money should go to a different account, then push.
export const PAY_TO_NUMBER = "0978716728";
export const PAY_TO_NAME = "Silas Kabosha";
export const PAY_NETWORKS = "Airtel Money or MTN Money";

export type Feature = "lessons" | "papers";

/** How long a subject package lasts (one school term). Change here, and the same number in firestore.rules. */
export const PACK_DAYS = 90;

export interface Product {
  id: string;
  title: string;
  desc: string;
  amount: number; // kwacha
  minutes: number; // voice minutes added (0 if none)
  days: number; // access length in days
  subjects: number; // how many subjects the learner chooses (they are locked once paid)
  grants: ("all" | Feature)[]; // older whole-app access (not used by subject packages)
}

// Prices. If you change a price here, change the same price in firestore.rules too.
export const PRODUCTS: Product[] = [
  { id: "subj3", title: "3 major subjects", desc: "Choose 3 subjects. They open for one school term and cannot be changed after you pay.", amount: 150, minutes: 0, days: PACK_DAYS, subjects: 3, grants: [] },
  { id: "subj1", title: "1 subject", desc: "Choose 1 subject. It opens for one school term and cannot be changed after you pay.", amount: 75, minutes: 0, days: PACK_DAYS, subjects: 1, grants: [] },
];

// Shown in the store as "coming soon". Price and details to be set later.
export const COMING_SOON = [
  { id: "alevel", title: "A-Level packages", desc: "Coming soon" },
  { id: "full", title: "Full package: all subjects", desc: "Coming soon" },
];

// Which parts of the app need a package. Keep everything false while you test with your first learners.
export const PAYWALL: Record<Feature, boolean> = {
  lessons: false,
  papers: false,
};
