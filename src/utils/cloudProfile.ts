import { deleteDoc, doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import type { LearnerProfile } from "../data/curriculum";
import { deleteCloudSync } from "./cloudSync";

// The learner's profile (name, grade, level, language) saved to their account, so it comes back
// on a new phone and the A-Level / school level cannot be changed by clearing the browser.

export interface CloudAccount {
  profile: Partial<LearnerProfile>;
  tutorId?: string;
}

const COLLECTION = "learners";

/** Returns the saved account, or null if there is none yet. Throws if it cannot be reached. */
export async function loadCloudAccount(uid: string): Promise<CloudAccount | null> {
  const snap = await getDoc(doc(db, COLLECTION, uid));
  if (!snap.exists()) return null;
  const d = snap.data();
  if (!d || typeof d.profile !== "object" || d.profile === null) return null;
  return {
    profile: d.profile as Partial<LearnerProfile>,
    tutorId: typeof d.tutorId === "string" ? d.tutorId : undefined,
  };
}

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function saveCloudAccount(
  uid: string,
  profile: LearnerProfile,
  tutorId: string
): Promise<void> {
  await setDoc(doc(db, COLLECTION, uid), {
    profile: {
      name: clean(profile.name, 60),
      school: clean(profile.school, 100),
      district: clean(profile.district, 60),
      grade: profile.grade,
      province: clean(profile.province, 40),
      languageAid: profile.languageAid,
      pace: profile.pace,
    },
    tutorId: clean(tutorId, 40),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteCloudAccount(uid: string): Promise<void> {
  try {
    await deleteCloudSync(uid);
  } catch {
    // saved progress could not be removed right now
  }
  await deleteDoc(doc(db, COLLECTION, uid));
}
