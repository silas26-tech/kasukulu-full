import { useEffect, useState } from "react";
import { gradeLabel } from "../data/curriculum";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import type { User } from "firebase/auth";
import { accountLabel, subscribeToAuth } from "../firebase";
import { saveCloudAccount } from "../utils/cloudProfile";
import { SignInPanel } from "./SignInPanel";
import {
  A_LEVEL_TUTORS,
  ECZ_SCHOOL_TUTORS,
  ECZ_TOPICS,
  ZAMBIAN_PROVINCES,
  ZAMBIAN_SUBJECTS_BY_GRADE,
  type GradeLevel,
  formForGrade,
  type LanguageAid,
  type LearnerProfile,
  type LearningPace,
} from "../data/curriculum";
import { TutorPortrait } from "./TutorPortrait";
import { loadGce, saveGce, type GceDetails } from "../utils/gce";
import { PWAInstallButton } from "./PWAInstallButton";
import { LegalModal, type LegalTab } from "./LegalModal";
import { ECZ_DISCLAIMER_SHORT } from "../data/legal";
import { A_LEVEL_PATHWAYS } from "../data/alevelGuidelines";
import heroStudyImg from "../assets/images/hero_kasukulu_study_1794757601720.jpg";
import appLogoImg from "../assets/images/app_logo_kasukulu_1794875593858.jpg";

interface WelcomeOnboardingProps {
  initialProfile: LearnerProfile;
  onComplete: (profile: LearnerProfile, tutorId: string) => void;
}

const PRIMARY_GRADES: GradeLevel[] = ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7"];
const GRADES: GradeLevel[] = [
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
];
const LANGUAGES: LanguageAid[] = [
  "English Only",
  "English + Bemba",
  "English + Nyanja",
  "English + Tonga",
  "English + Lozi",
  "English + Kaonde",
  "English + Luvale",
  "English + Lunda",
  "English + French",
  "English + Swahili",
];
const PACES: { value: LearningPace; detail: string }[] = [
  {
    value: "Step-by-step",
    detail: "One concept at a time with comprehension checks",
  },
  {
    value: "Exam Revision",
    detail: "ECZ marking-scheme tips and past-paper focus",
  },
  {
    value: "Challenge Me",
    detail: "Guided problem solving before showing answers",
  },
];

function gceSubjectChoices(): string[] {
  return Array.from(new Set(ECZ_TOPICS.filter((t) => t.grade === "Grade 12").map((t) => t.subject))).sort();
}

export function WelcomeOnboarding({
  initialProfile,
  onComplete,
}: WelcomeOnboardingProps) {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState<"welcome" | "signup">("welcome");
  const [name, setName] = useState(
    initialProfile.name === "Mutale" ? "" : initialProfile.name
  );
  const [school, setSchool] = useState(initialProfile.school ?? "");
  const [grade, setGrade] = useState<GradeLevel>(initialProfile.grade);
  const [province, setProvince] = useState(initialProfile.province);
  const [provinceConfirmed, setProvinceConfirmed] = useState(false);
  const [gradeConfirmed, setGradeConfirmed] = useState(false);
  const [languageConfirmed, setLanguageConfirmed] = useState(false);
  const [paceConfirmed, setPaceConfirmed] = useState(false);
  const [pathwayConfirmed, setPathwayConfirmed] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [gceAttemptConfirmed, setGceAttemptConfirmed] = useState(false);
  const [district, setDistrict] = useState(initialProfile.district ?? "");
  const [languageAid, setLanguageAid] = useState<LanguageAid>(
    initialProfile.languageAid
  );
  const [pace, setPace] = useState<LearningPace>(initialProfile.pace);
  const [tutorId, setTutorId] = useState<string>(
    initialProfile.grade === "A-Level" ? "kaluba" : "chanda"
  );
  const [gce, setGce] = useState<GceDetails>(() => loadGce());
  const [aLevelPathwayId, setALevelPathwayId] = useState(A_LEVEL_PATHWAYS[0].id);
  const [aLevelSubjects, setALevelSubjects] = useState<string[]>([]);
  const selectedALevelPathway = A_LEVEL_PATHWAYS.find((p) => p.id === aLevelPathwayId) ?? A_LEVEL_PATHWAYS[0];
  const [nameError, setNameError] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [agreeError, setAgreeError] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [signInProblem, setSignInProblem] = useState(false);
  const [accountError, setAccountError] = useState(false);

  useEffect(() => subscribeToAuth(setUser), []);
  useEffect(() => {
    const first = user?.displayName?.trim().split(/\s+/)[0];
    if (first) setName((n) => n || first);
  }, [user]);

  const visibleSignupTutors =
    grade === "A-Level" ? A_LEVEL_TUTORS : ECZ_SCHOOL_TUTORS;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingProfile) return;
    const cleanName = name.trim();
    if (cleanName.split(/\s+/).filter(Boolean).length < 2) {
      setNameError("Please enter your full names (at least first name and surname).");
      return;
    }
    if (school.trim().length < 2) {
      setNameError("Please enter the full name of your school. GCE private candidates may enter \"Private Candidate\".");
      return;
    }
    if (district.trim().length < 2) {
      setNameError("Please enter your district.");
      return;
    }
    if (!gradeConfirmed) {
      setNameError("Please confirm your learning level and grade.");
      return;
    }
    if (!provinceConfirmed) {
      setNameError("Please select and confirm your province.");
      return;
    }
    if (!languageConfirmed) {
      setNameError("Please choose your preferred language support.");
      return;
    }
    if (!paceConfirmed) {
      setNameError("Please choose how your tutor should teach you.");
      return;
    }
    if (gce.enabled && grade === "Grade 12" && !gceAttemptConfirmed) {
      setNameError("Please confirm whether this is your first GCE attempt or a rewrite.");
      return;
    }
    if (gce.enabled && grade === "Grade 12" && gce.subjects.length < 1) {
      setNameError("Please select at least one GCE examination subject.");
      return;
    }
    if (gce.enabled && grade === "Grade 12" && !gce.registered) {
      setNameError("Please tell us whether you have registered with ECZ.");
      return;
    }
    if (!user) {
      setAccountError(true);
      return;
    }
    if (!agreed) {
      setAgreeError(true);
      return;
    }
    if (grade === "A-Level" && !pathwayConfirmed) {
      setNameError("Please confirm your A-Level pathway.");
      return;
    }
    if (grade === "A-Level" && aLevelSubjects.length !== 4) {
      setNameError("Please select exactly four subjects for your A-Level pathway.");
      return;
    }
    setNameError(null);
    saveGce({ ...gce, enabled: gce.enabled && grade === "Grade 12" });
    if (grade === "A-Level") {
      localStorage.setItem("kasukulu_alevel_subject_selection_v1", JSON.stringify({
        pathwayId: selectedALevelPathway.id,
        pathway: selectedALevelPathway.title,
        subjects: aLevelSubjects,
        intake: "February 2027",
      }));
    }
    const completedProfile: LearnerProfile = {
      name: cleanName,
      school: school.trim(),
      grade,
      province,
      district: district.trim(),
      languageAid,
      pace,
    };
    setSavingProfile(true);
    try {
      // Persist the completed profile before granting access to the study area.
      await saveCloudAccount(user.uid, completedProfile, tutorId);
      onComplete(completedProfile, tutorId);
    } catch (error) {
      setNameError(
        error instanceof Error
          ? `We could not save your learner profile. Check your connection and try again. ${error.message}`
          : "We could not save your learner profile. Check your connection and try again."
      );
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Minimal Top Bar */}
      <header className="bg-white/95 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-8">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
              <img
                src={appLogoImg}
                alt="Kasukulu Study Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
              Kasukulu
            </span>
          </div>
          <div className="flex items-center gap-3">
            <PWAInstallButton />
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-semibold tracking-wide uppercase hidden sm:inline">
              100% Free Public Access
            </span>
            <span className="hidden md:inline text-xs text-slate-500 whitespace-nowrap shrink-0">
              No Billing Required
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        {step === "welcome" ? (
          <motion.div
            key="welcome-stage"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-6xl space-y-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                <div className="text-xs font-medium text-emerald-800">English, Bemba, Nyanja, Tonga & Lozi</div>

                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] text-balance">
                  Welcome to Kasukulu — study aloud with patient Zambian AI tutors
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  Have calm, live phone calls with subject tutors who explain one
                  step at a time, show writings on your phone, and wait until
                  you understand — so with Kasukulu, you enter your ECZ exams
                  ready to pass with flying colors.
                </p>

                {/* Hero Welcome Button */}
                <div className="pt-1 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setStep("signup")}
                    className="group relative inline-flex items-center gap-3.5 px-7 py-4 rounded-2xl bg-[#2F8F3A] hover:bg-[#247A30] active:scale-[0.99] text-white text-base font-extrabold shadow-xl shadow-[#276D32]/25 ring-2 ring-[#78BD70]/50 ring-offset-2 ring-offset-[#F4F8F0] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Sparkles
                      className="w-5 h-5 text-amber-300 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Welcome — Set Up Your Study Profile</span>
                    <ArrowRight
                      className="w-5 h-5 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  <span className="text-xs text-slate-500">
                    First-time setup takes 20 seconds
                  </span>
                </div>

                {/* Quiet Proof Strip */}
                <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-4 max-w-xl">
                  <div>
                    <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                      04
                    </div>
                    <div className="text-xs text-slate-600">
                      Zambian Voice Tutors
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-lg font-bold text-emerald-800 tabular-nums">
                      ECZ
                    </div>
                    <div className="text-xs text-slate-600">
                      Past Papers & Pad
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-lg font-bold text-amber-700 tabular-nums">
                      05
                    </div>
                    <div className="text-xs text-slate-600">
                      Zambian Languages
                    </div>
                  </div>
                </div>
              </div>

              {/* Editorial Photography Showcase */}
              <div className="lg:col-span-5">
                <div className="relative h-full min-h-[280px] sm:min-h-[340px] rounded-3xl overflow-hidden border border-slate-200 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 shadow-sm">
                  {!heroImgFailed && (
                    <img
                      src={heroStudyImg}
                      alt="Zambian secondary school student studying mathematics with headphones and notebook"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-1.5">
                    <div className="text-xs font-medium text-emerald-300">
                      Built for Zambia · Grade 1 to 7, Form 1 to 4, Grade 12 & A-Level
                    </div>
                    <p className="text-sm font-medium leading-snug text-slate-100">
                      Listen, write out your steps on the study pad, and revise
                      ECZ past papers until every concept clicks.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Zambian Tutor Introductions */}
            <section aria-label="Meet your tutors" className="space-y-4">
              <div className="text-xs font-semibold text-slate-600">
                Your Personalized Voice Tutors
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {ECZ_SCHOOL_TUTORS.map((tutor) => (
                  <div
                    key={tutor.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 hover:border-emerald-600/60 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <TutorPortrait
                        tutorId={tutor.id}
                        name={tutor.name}
                        sizeClass="w-12 h-12"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900 truncate">
                          {tutor.name}
                        </div>
                        <div className="text-xs text-emerald-800 truncate">
                          {tutor.subjectFocus}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {tutor.zambianContext}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="signup-stage"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl"
          >
            {!user ? (
              <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8 space-y-5">
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setStep("welcome")}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to Welcome
                  </button>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Create your account
                  </h1>
                  <p className="text-sm text-slate-600">
                    It takes a few seconds. Then you pick your grade and start learning.
                  </p>
                </div>
                <SignInPanel onProblem={setSignInProblem} />
                {signInProblem && (
                  <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                    An account is required to protect learner records and limit duplicate accounts. Please try Google sign-in again or use your existing phone-and-PIN account.
                  </p>
                )}
              </div>
            ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setStep("welcome")}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Welcome
                </button>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Now tell us about you
                </h1>
                <p className="text-sm text-slate-600">
                  Tell your tutors your grade and preferred language so every
                  phone call and blackboard note helps you master each topic and
                  pass with flying colors.
                </p>
              </div>

              <p className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-900">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Account saved. Signed in as <span className="font-semibold">{accountLabel(user)}</span>.
                </span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-sm font-medium text-slate-700 mb-1.5">
                    Your Full Names
                  </span>
                  <input
                    type="text"
                    autoFocus
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (nameError) setNameError(null);
                    }}
                    placeholder="e.g. Chileshe Banda"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                  {nameError && (
                    <span className="mt-1 block text-xs text-red-700">
                      {nameError}
                    </span>
                  )}
                </label>

                <label className="block">
                  <span className="block text-sm font-medium text-slate-700 mb-1.5">
                    Full School Name
                  </span>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    placeholder="Enter the full registered school name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-sm font-medium text-slate-700 mb-1.5">
                    Which level are you in?
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl mb-3">
                    {([
                      { label: "Primary", sub: "Grade 1 to 7", key: "primary" },
                      { label: "Secondary", sub: "Form 1 to 4, Grade 12", key: "secondary" },
                      { label: "A-Level", sub: "Sixth form", key: "alevel" },
                    ] as const).map((o) => {
                      const cur =
                        grade === "A-Level" ? "alevel" : PRIMARY_GRADES.includes(grade) ? "primary" : "secondary";
                      const active = cur === o.key;
                      return (
                        <button
                          key={o.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setGradeConfirmed(true);
                            if (o.key === "alevel") {
                              setGrade("A-Level");
                              if (!A_LEVEL_TUTORS.some((t) => t.id === tutorId)) setTutorId(A_LEVEL_TUTORS[0].id);
                            } else {
                              if (o.key === "primary") setGrade("Grade 5");
                              else if (cur !== "secondary") setGrade("Grade 10");
                              if (!ECZ_SCHOOL_TUTORS.some((t) => t.id === tutorId)) setTutorId(ECZ_SCHOOL_TUTORS[0].id);
                            }
                          }}
                          className={`py-2 px-1 rounded-lg transition-colors ${
                            active
                              ? o.key === "primary"
                                ? "bg-orange-500 text-white shadow-xs"
                                : "bg-white text-slate-900 shadow-xs"
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          <span className="block text-xs font-bold leading-tight">{o.label}</span>
                          <span className="block text-[10px] font-normal opacity-80 leading-tight">{o.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                  {grade !== "A-Level" && (
                    <>
                  <span className="block text-sm font-medium text-slate-700 mb-1.5">
                    ECZ Grade Level
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl">
                    {(PRIMARY_GRADES.includes(grade) ? PRIMARY_GRADES : GRADES).map((g) => {
                      const active = grade === g;
                      return (
                        <button
                          key={g}
                          type="button"
                          onClick={() => {
                            setGradeConfirmed(true);
                            setGrade(g);
                            if (g === "A-Level") {
                              if (!A_LEVEL_TUTORS.some((t) => t.id === tutorId)) {
                                setTutorId(A_LEVEL_TUTORS[0].id);
                              }
                            } else if (
                              !ECZ_SCHOOL_TUTORS.some((t) => t.id === tutorId)
                            ) {
                              setTutorId(ECZ_SCHOOL_TUTORS[0].id);
                            }
                          }}
                          className={`py-2 px-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                            active
                              ? "bg-[#2F8F3A] text-white shadow-md ring-2 ring-[#B9E3B4]"
                              : "bg-white text-[#35613A] hover:bg-[#EDF7E9] hover:text-[#205E2B]"
                          }`}
                        >
                          <span className="block leading-tight">{gradeLabel(g)}</span>
                          {false && (
                            <span className="block text-[10px] font-normal opacity-70 leading-tight">{formForGrade(g)}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                    </>
                  )}
                  {grade === "Grade 12" && (
                    <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                      Grade 12 continues on the existing ECZ Grade 12 syllabus track. It is not Form 6. The new national A-Level programme is a separate Forms 5–6 route beginning in February 2027.
                    </p>
                  )}
                  {grade !== "A-Level" && !PRIMARY_GRADES.includes(grade) && (
                    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 space-y-3">
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={gce.enabled}
                          onChange={(e) => {
                            setGce((g) => ({ ...g, enabled: e.target.checked }));
                            if (e.target.checked) {
                              setSchool("Private Candidate");
                              setGrade("Grade 12");
                              setGradeConfirmed(true);
                            } else if (school === "Private Candidate") {
                              setSchool("");
                            }
                            if (e.target.checked) {
                              if (!ECZ_SCHOOL_TUTORS.some((t) => t.id === tutorId)) setTutorId(ECZ_SCHOOL_TUTORS[0].id);
                            }
                          }}
                          className="mt-0.5"
                        />
                        <span className="text-sm text-slate-800">
                          <span className="font-semibold">I am writing GCE</span> (private candidate, not in a school class)
                        </span>
                      </label>
                      {gce.enabled && (
                        <div className="space-y-3 text-sm text-slate-800">
                          <div>
                            <span className="block text-xs font-semibold mb-1">Is this your first time?</span>
                            <div className="grid grid-cols-2 gap-1.5">
                              {([["first", "First time"], ["resit", "I am rewriting"]] as const).map(([v, label]) => (
                                <button
                                  key={v}
                                  type="button"
                                  aria-pressed={gce.attempt === v}
                                  onClick={() => {
                                      setGceAttemptConfirmed(true);
                                      setGce((g) => ({ ...g, attempt: v }));
                                    }}
                                  className={`py-1.5 rounded-lg text-xs font-medium border ${gce.attempt === v ? "bg-white border-amber-500 text-slate-900" : "border-transparent bg-amber-100 text-slate-700"}`}
                                >
                                  {label}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="block text-xs font-semibold mb-1">Subjects you will write (tap to choose)</span>
                            <div className="flex flex-wrap gap-1.5">
                              {gceSubjectChoices().map((sub) => {
                                const on = gce.subjects.includes(sub);
                                return (
                                  <button
                                    key={sub}
                                    type="button"
                                    aria-pressed={on}
                                    onClick={() =>
                                      setGce((g) => ({
                                        ...g,
                                        subjects: on ? g.subjects.filter((x) => x !== sub) : [...g.subjects, sub].slice(0, 12),
                                      }))
                                    }
                                    className={`px-2.5 py-1 rounded-full text-xs border ${on ? "bg-emerald-700 text-white border-emerald-700" : "bg-white text-slate-700 border-slate-300"}`}
                                  >
                                    {sub}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                          <div>
                            <span className="block text-xs font-semibold mb-1">Have you registered with ECZ yet?</span>
                            <div className="grid grid-cols-2 gap-1.5">
                              {([["yes", "Yes"], ["not-yet", "Not yet"]] as const).map(([v, label]) => (
                                <button
                                  key={v}
                                  type="button"
                                  aria-pressed={gce.registered === v}
                                  onClick={() => setGce((g) => ({ ...g, registered: v }))}
                                  className={`py-1.5 rounded-lg text-xs font-medium border ${gce.registered === v ? "bg-white border-amber-500 text-slate-900" : "border-transparent bg-amber-100 text-slate-700"}`}
                                >
                                  {label}
                                </button>
                              ))}
                            </div>
                          </div>
                          <label className="block">
                            <span className="block text-xs font-semibold mb-1">Your exam month (if you know it, optional)</span>
                            <input
                              type="date"
                              value={gce.examDate}
                              onChange={(e) => setGce((g) => ({ ...g, examDate: e.target.value }))}
                              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                            />
                          </label>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="block">
                  <span className="block text-sm font-medium text-slate-700 mb-1.5">
                    Province <span className="text-red-600">*</span>
                  </span>
                  <select
                    value={province}
                    onChange={(e) => {
                      setProvince(e.target.value);
                      setProvinceConfirmed(false);
                    }}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {ZAMBIAN_PROVINCES.map((prov) => (
                      <option key={prov} value={prov}>
                        {prov}
                      </option>
                    ))}
                  </select>
                  <label className="mt-2 flex items-center gap-2 text-xs text-slate-700">
                    <input
                      type="checkbox"
                      checked={provinceConfirmed}
                      onChange={(e) => setProvinceConfirmed(e.target.checked)}
                      className="accent-emerald-700"
                    />
                    I confirm this is my current province.
                  </label>
                </div>
                <label className="block">
                  <span className="block text-sm font-medium text-slate-700 mb-1.5">
                    District
                  </span>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={60}
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Enter your district"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </label>
              </div>

              {grade === "A-Level" && (
                <section className="rounded-xl border border-amber-300 bg-amber-50 p-4 space-y-3">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">A-Level pathway and subject choices</h2>
                    <p className="text-xs text-slate-700 mt-1">The first national A-Level intake starts in February 2027. Select your specialisation, then choose four subjects from its subject list.</p>
                  </div>
                  <div className="block">
                    <span className="block text-xs font-semibold text-slate-800 mb-1">Choose one of the 12 Ministry-announced pathways <span className="text-red-600">*</span></span>
                    <select
                      value={aLevelPathwayId}
                      onChange={(e) => {
                        setPathwayConfirmed(true);
                        setALevelPathwayId(e.target.value);
                        setALevelSubjects([]);
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {A_LEVEL_PATHWAYS.map((pathway) => <option key={pathway.id} value={pathway.id}>{pathway.title}</option>)}
                    </select>
                    <label className="mt-2 flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={pathwayConfirmed}
                        onChange={(e) => setPathwayConfirmed(e.target.checked)}
                        className="accent-emerald-700"
                      />
                      I confirm this is my intended A-Level pathway.
                    </label>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-800">Choose exactly four subjects</span>
                    <span className="text-xs font-bold tabular-nums text-emerald-800">{aLevelSubjects.length}/4 selected</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedALevelPathway.subjectOptions.map((subject) => {
                      const checked = aLevelSubjects.includes(subject);
                      const disabled = !checked && aLevelSubjects.length >= 4;
                      return (
                        <label key={subject} className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${checked ? "border-emerald-700 bg-emerald-50" : "border-slate-200 bg-white"} ${disabled ? "opacity-50" : "cursor-pointer"}`}>
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={disabled}
                            onChange={(e) => setALevelSubjects((current) => e.target.checked ? [...current, subject] : current.filter((item) => item !== subject))}
                            className="accent-emerald-700"
                          />
                          <span>{subject}</span>
                        </label>
                      );
                    })}
                  </div>
                  <p className="text-[11px] leading-relaxed text-amber-950">Important: the Ministry framework allows 3–4 subjects and says combinations will be guided by pathway. Kasukulu asks you to select four as requested. This list is a pathway-based selection guide, not a confirmation that every possible four-subject combination has been formally approved.</p>
                </section>
              )}

              <div>
                <span className="block text-sm font-medium text-slate-700 mb-2">
                  All Zambian Subjects Covered ({grade})
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  {ZAMBIAN_SUBJECTS_BY_GRADE[grade]?.map((subject) => (
                    <span
                      key={subject}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-800 shadow-2xs"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-700 mb-2">
                  Language Support <span className="text-red-600">*</span>
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {LANGUAGES.map((lang) => {
                    const active = languageAid === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => {
                          setLanguageAid(lang);
                          setLanguageConfirmed(true);
                        }}
                        className={`py-2 px-3 rounded-xl border text-xs font-medium text-left transition-colors ${
                          active
                            ? "border-emerald-700 bg-emerald-50 text-emerald-950"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-700 mb-2">
                  How Should Your Tutor Pace Lessons? <span className="text-red-600">*</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {PACES.map((item) => {
                    const active = pace === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => {
                          setPace(item.value);
                          setPaceConfirmed(true);
                        }}
                        className={`rounded-xl border p-3 text-left transition-colors ${
                          active
                            ? "border-emerald-700 bg-emerald-50"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <div className="text-xs font-semibold text-slate-900">
                          {item.value}
                        </div>
                        <div className="text-[11px] text-slate-600 mt-1 leading-snug">
                          {item.detail}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-700 mb-2">
                  {grade === "A-Level"
                    ? "Choose Your A-Level Specialist Tutor"
                    : "Choose Your First Tutor"}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {visibleSignupTutors.map((tutor) => {
                    const active = tutorId === tutor.id;
                    return (
                      <button
                        key={tutor.id}
                        type="button"
                        onClick={() => setTutorId(tutor.id)}
                        className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors ${
                          active
                            ? "border-emerald-700 bg-emerald-50"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <TutorPortrait
                          tutorId={tutor.id}
                          name={tutor.name}
                          sizeClass="w-10 h-10"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 truncate">
                            {tutor.name}
                          </div>
                          <div className="text-[11px] text-slate-600 truncate">
                            {tutor.subjectFocus}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => {
                      setAgreed(e.target.checked);
                      if (e.target.checked) setAgreeError(false);
                    }}
                    className="mt-1 w-5 h-5 accent-emerald-700 shrink-0"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    I agree to the{" "}
                    <button
                      type="button"
                      onClick={() => setLegalTab("terms")}
                      className="underline font-semibold text-emerald-800 cursor-pointer"
                    >
                      Terms
                    </button>{" "}
                    and{" "}
                    <button
                      type="button"
                      onClick={() => setLegalTab("privacy")}
                      className="underline font-semibold text-emerald-800 cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                    . If I am under 18, my parent or guardian knows I am using Kasukulu.
                  </span>
                </label>
                {agreeError && (
                  <p role="alert" className="text-xs text-red-700">
                    Please tick the box to continue.
                  </p>
                )}
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {ECZ_DISCLAIMER_SHORT}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap min-h-[48px] cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                >
                  <span>{savingProfile ? "Saving your profile…" : "Complete Registration & Enter"}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
            )}
          </motion.div>
        )}
      </main>
      <LegalModal
        open={legalTab !== null}
        initialTab={legalTab ?? "privacy"}
        onClose={() => setLegalTab(null)}
      />
    </div>
  );
}
