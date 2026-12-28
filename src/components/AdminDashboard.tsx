import { useEffect, useState } from "react";
import { UsageCostCard } from "./UsageCostCard";
import { TesterInsightsPanel } from "./TesterInsightsPanel";
import { SupportMessagesPanel } from "./SupportMessagesPanel";
import { TokenOrdersPanel } from "./TokenOrdersPanel";
import type { User } from "firebase/auth";
import {
  Activity,
  Award,
  BookOpen,
  CheckCircle2,
  Database,
  GraduationCap,
  Home,
  Layers,
  Lock,
  LogIn,
  LogOut,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
  Volume2,
} from "lucide-react";
import {
  A_LEVEL_TOPICS,
  A_LEVEL_TUTORS,
  CBC_FORM_TOPICS,
  ECZ_SCHOOL_TOPICS,
  ECZ_SCHOOL_TUTORS,
  GRADE12_ECZ_TOPICS,
  type LearnerProfile,
  type StudyProgress,
} from "../data/curriculum";
import {
  deleteCompetitionEntry,
  listenToCompetitionLeaderboard,
  listenToLearnerDirectory,
  signInWithGoogle,
  signOutLearner,
  subscribeToAuth,
  getKasukuluAuthHeaders,
} from "../firebase";
import { isUserAdmin, setAdminSession, PRIMARY_ADMIN_EMAIL } from "../utils/adminAuth";
import type { CompetitionLeaderboardEntry } from "../data/competitions";
import type { LearnerDirectoryEntry } from "../firebase";
import { GCE_SUBJECTS, getGceSubjectTopicCount } from "../data/gceSubjects";
import { TutorPortrait } from "./TutorPortrait";

interface AdminDashboardProps {
  profile: LearnerProfile;
  progress: StudyProgress;
  onBackHome: () => void;
  isAdmin: boolean;
  onAdminAuthSuccess: () => void;
  onAdminSignOut: () => void;
}

type AdminTab = "overview" | "wings" | "learners" | "tutors" | "competitions" | "curriculum" | "usage" | "payments" | "messages" | "testers" | "security";

export function AdminDashboard({
  profile,
  progress,
  onBackHome,
  isAdmin,
  onAdminAuthSuccess,
  onAdminSignOut,
}: AdminDashboardProps) {
  const [adminTab, setAdminTab] = useState<AdminTab>("overview");
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [leaderboardEntries, setLeaderboardEntries] = useState<CompetitionLeaderboardEntry[]>([]);
  const [loadingEntries, setLoadingEntries] = useState(false);
  const [leaderboardError, setLeaderboardError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [learnerEntries, setLearnerEntries] = useState<LearnerDirectoryEntry[]>([]);
  const [loadingLearners, setLoadingLearners] = useState(false);
  const [learnerDirectoryError, setLearnerDirectoryError] = useState<string | null>(null);
  const [accountStats, setAccountStats] = useState<{
    registeredAccounts: number;
    completedProfiles: number;
    incompleteProfiles: number;
    incompleteAccounts: Array<{
      uidSuffix: string;
      phoneHint: string;
      createdAt?: string;
      missingFields: string[];
    }>;
    checkedAt?: string;
  } | null>(null);
  const [accountStatsLoading, setAccountStatsLoading] = useState(false);
  const [accountStatsError, setAccountStatsError] = useState<string | null>(null);
  const [learnerSearch, setLearnerSearch] = useState("");
  const [selectedWingId, setSelectedWingId] = useState<string | null>(null);
  const learnerGradeCounts = learnerEntries.reduce<Record<string, number>>((counts, learner) => {
    const grade = learner.grade || "Unspecified";
    counts[grade] = (counts[grade] ?? 0) + 1;
    return counts;
  }, {});


  const [deniedEmail, setDeniedEmail] = useState<string | null>(null);

  useEffect(() => {
    const unsub = subscribeToAuth((user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (isUserAdmin(user)) {
        setAdminSession(true);
        onAdminAuthSuccess();
      }
    });
    return () => unsub();
  }, [onAdminAuthSuccess]);

  useEffect(() => {
    if (!authReady || !firebaseUser || !isAdmin) {
      setLeaderboardEntries([]);
      setLoadingEntries(false);
      return;
    }

    setLoadingEntries(true);
    setLeaderboardError(null);
    const unsubscribe = listenToCompetitionLeaderboard(
      (entries) => {
        setLeaderboardEntries(entries);
        setLoadingEntries(false);
      },
      (err) => {
        setLeaderboardError(err.message);
        setLoadingEntries(false);
      }
    );
    return () => unsubscribe();
  }, [authReady, firebaseUser, isAdmin]);

  useEffect(() => {
    if (!authReady || !firebaseUser || !isAdmin) {
      setLearnerEntries([]);
      setLoadingLearners(false);
      setLearnerDirectoryError(null);
      return;
    }
    setLoadingLearners(true);
    setLearnerDirectoryError(null);
    const unsubscribe = listenToLearnerDirectory(
      (entries) => {
        setLearnerEntries(entries);
        setLoadingLearners(false);
      },
      (error) => {
        setLearnerDirectoryError(error.message);
        setLoadingLearners(false);
      }
    );
    return () => unsubscribe();
  }, [authReady, firebaseUser, isAdmin]);

  useEffect(() => {
    if (!authReady || !firebaseUser || !isAdmin) {
      setAccountStats(null);
      setAccountStatsLoading(false);
      setAccountStatsError(null);
      return;
    }

    let cancelled = false;
    const refreshAccountStats = async () => {
      setAccountStatsLoading(true);
      try {
        const headers = await getKasukuluAuthHeaders();
        const response = await fetch("/api/admin/learner-stats", {
          method: "GET",
          headers,
          cache: "no-store",
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(
            typeof payload.error === "string"
              ? payload.error
              : "Account statistics could not be loaded."
          );
        }
        if (!cancelled) {
          setAccountStats({
            registeredAccounts: Number(payload.registeredAccounts) || 0,
            completedProfiles: Number(payload.completedProfiles) || 0,
            incompleteProfiles: Number(payload.incompleteProfiles) || 0,
            incompleteAccounts: Array.isArray(payload.incompleteAccounts)
              ? payload.incompleteAccounts.map((account: { uidSuffix?: unknown; phoneHint?: unknown; createdAt?: unknown; missingFields?: unknown }) => ({
                  uidSuffix: String(account.uidSuffix ?? ""),
                  phoneHint: String(account.phoneHint ?? "Phone not available"),
                  createdAt: typeof account.createdAt === "string" ? account.createdAt : undefined,
                  missingFields: Array.isArray(account.missingFields) ? account.missingFields.map(String) : [],
                }))
              : [],
            checkedAt: typeof payload.checkedAt === "string" ? payload.checkedAt : undefined,
          });
          setAccountStatsError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setAccountStatsError(error instanceof Error ? error.message : "Account statistics could not be loaded.");
        }
      } finally {
        if (!cancelled) setAccountStatsLoading(false);
      }
    };

    void refreshAccountStats();
    const timer = window.setInterval(() => void refreshAccountStats(), 30000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [authReady, firebaseUser, isAdmin]);

  const handleAdminSignIn = async () => {
    setAuthBusy(true);
    setAuthError(null);
    setDeniedEmail(null);
    try {
      const user = await signInWithGoogle();
      if (isUserAdmin(user)) {
        setAdminSession(true);
        onAdminAuthSuccess();
      } else {
        setDeniedEmail(user.email || "Unknown Account");
        setAuthError(
          `Access Denied: The Google account "${user.email}" does not have administrator privileges. Only authorized Kasukulu platform administrators may access this console.`
        );
      }
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : "Google sign-in could not complete. Please allow popups and try again."
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSwitchAccount = async () => {
    await signOutLearner();
    setDeniedEmail(null);
    setAuthError(null);
    void handleAdminSignIn();
  };

  const handleDeleteEntry = async (id: string) => {
    if (!window.confirm("Are you sure you want to remove this leaderboard entry?")) {
      return;
    }
    setDeletingId(id);
    try {
      await deleteCompetitionEntry(id);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete entry.");
    } finally {
      setDeletingId(null);
    }
  };

  const allTutors = [...ECZ_SCHOOL_TUTORS, ...A_LEVEL_TUTORS];
  const allTopics = [...ECZ_SCHOOL_TOPICS, ...A_LEVEL_TOPICS];
  const grade7Topics = ECZ_SCHOOL_TOPICS.filter((topic) => topic.grade === "Grade 7");
  const juniorSecondaryTopics = CBC_FORM_TOPICS.filter((topic) => topic.grade === "Grade 8" || topic.grade === "Grade 9");
  const seniorSecondaryTopics = CBC_FORM_TOPICS.filter((topic) => topic.grade === "Grade 10" || topic.grade === "Grade 11");
  const gceTopicCounts = GCE_SUBJECTS.map((subject) => ({
    ...subject,
    topicCount: getGceSubjectTopicCount(subject.name, GRADE12_ECZ_TOPICS),
  }));
  const wingCards = [
    { id: "primary", title: "Primary Foundation", grades: "Grade 7 records", subjects: new Set(grade7Topics.map((topic) => topic.subject)).size, topics: grade7Topics.length, note: "Primary content currently represented in the catalogue. Check the grade filter for exact coverage." },
    { id: "junior", title: "Junior Secondary", grades: "Grades 8–9 · Forms 1–2", subjects: new Set(juniorSecondaryTopics.map((topic) => topic.subject)).size, topics: juniorSecondaryTopics.length, note: "CBC topic records mapped to the junior secondary levels." },
    { id: "senior", title: "Senior Secondary", grades: "Grades 10–11 · Forms 3–4", subjects: new Set(seniorSecondaryTopics.map((topic) => topic.subject)).size, topics: seniorSecondaryTopics.length, note: "CBC topic records mapped to the senior secondary levels." },
    { id: "gce", title: "GCE Examination Wing", grades: "Grade 12 · ECZ GCE", subjects: GCE_SUBJECTS.length, topics: GRADE12_ECZ_TOPICS.length, note: "Separate GCE catalogue with per-subject topic counts and syllabus status." },
    { id: "alevel", title: "A-Level Wing", grades: "AS & A2 pathway", subjects: new Set(A_LEVEL_TOPICS.map((topic) => topic.subject)).size, topics: A_LEVEL_TOPICS.length, note: "Advanced Level content is kept separate from ECZ Grade 12 GCE." },
  ] as const;

  const selectedWing = wingCards.find((wing) => wing.id === selectedWingId) ?? null;
  const wingSubjects =
    selectedWingId === "primary" ? Array.from(new Set(grade7Topics.map((topic) => topic.subject))).sort() :
    selectedWingId === "junior" ? Array.from(new Set(juniorSecondaryTopics.map((topic) => topic.subject))).sort() :
    selectedWingId === "senior" ? Array.from(new Set(seniorSecondaryTopics.map((topic) => topic.subject))).sort() :
    selectedWingId === "gce" ? GCE_SUBJECTS.map((subject) => subject.name) :
    selectedWingId === "alevel" ? Array.from(new Set(A_LEVEL_TOPICS.map((topic) => topic.subject))).sort() : [];

  const wingFeatures: Record<string, string[]> = {
    primary: ["Grade 7 subject learning and topic catalogue", "AI subject tutors and guided explanations", "Lesson board and learner workpad", "Practice questions and progress tools"],
    junior: ["Grades 8–9 / Forms 1–2 CBC learning", "Subject topic catalogues and AI tutors", "Guided lessons, workpad and practice", "Revision and learner progress tools"],
    senior: ["Grades 10–11 / Forms 3–4 CBC learning", "Subject topic catalogues and AI tutors", "Guided lessons, workpad and practice", "Revision, exam preparation and progress tools"],
    gce: ["Grade 12 ECZ private-candidate pathway", "Candidate subject selection and study profile", "Subject topic progress and weekly study planning", "GCE past papers, mock exams and revision classroom", "Registration guidance, checklist and examination-centre information"],
    alevel: ["AS and A2 advanced-level pathway", "A-Level subject tutors and syllabus topics", "Advanced study studio and guided workpad", "Past papers, flashcards and monthly tests", "Entry guidance and readiness checklist"],
  };

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto py-12 px-4 space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-slate-900 text-amber-300 text-[10px] font-semibold uppercase tracking-wider">
                  Restricted Access
                </span>
                <span className="text-xs text-slate-500 font-mono">Staff & Admins Only</span>
              </div>
              <h1 className="text-xl font-bold text-slate-900 mt-1">
                Administrator Authentication Required
              </h1>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            The Kasukulu Platform Control & Analytics Dashboard contains live learner metrics, moderation tools, and Firebase system security settings. Standard students and learners are not permitted in this area.
          </p>

          {authError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 space-y-2 text-xs text-red-800">
              <div className="font-semibold flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-red-700" />
                <span>Authorization Required</span>
              </div>
              <p>{authError}</p>
              {deniedEmail && (
                <button
                  type="button"
                  onClick={() => void handleSwitchAccount()}
                  className="mt-1 font-semibold text-red-900 underline hover:text-red-950 cursor-pointer block"
                >
                  Sign in with a different Google account
                </button>
              )}
            </div>
          )}

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => void handleAdminSignIn()}
              disabled={authBusy}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shadow-xs"
            >
              <LogIn className="w-4 h-4" />
              <span>{authBusy ? "Authenticating..." : "Sign In with Administrator Google Account"}</span>
            </button>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Return to Student Home</span>
            </button>
            <span className="text-[11px] text-slate-400">
              Primary Admin: {PRIMARY_ADMIN_EMAIL}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header breadcrumb & title */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 hover:text-emerald-950 mb-1.5 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            Back to Home
          </button>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-amber-300 text-[11px] font-semibold uppercase tracking-wider">
              Super Admin Portal
            </span>
            <span className="text-xs text-slate-500 font-mono">
              Database: ai-studio-kasukulu-c21f868a-cf0b-4ca8-aaf6-e1cb0f0f6b69
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mt-1">
            Platform Control & Analytics Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Administrative tools for learner profiles, AI tutors, competition entries, curriculum, payments, and support. Some figures are browser-local; live service health is not yet monitored.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {firebaseUser ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>Admin: {firebaseUser.email}</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 text-xs font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              <span>Session Authenticated</span>
            </span>
          )}
          <button
            type="button"
            onClick={onAdminSignOut}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold transition-colors cursor-pointer"
            title="Exit Admin and return to learner view"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit Admin</span>
          </button>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
            RBAC Secured
          </span>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Admin sections"
        className="flex items-center gap-1.5 p-1.5 bg-slate-100 border border-slate-200 rounded-2xl shadow-2xs overflow-x-auto no-scrollbar"
      >
        {(
          [
            { id: "overview", label: "Overview & KPI", icon: Activity },
            { id: "wings", label: "All Learning Wings", icon: Layers },
            { id: "learners", label: "Learner Directory", icon: Users },
            { id: "tutors", label: "AI Tutors & Voices", icon: Volume2 },
            { id: "competitions", label: "Competition Entries", icon: Award },
            { id: "curriculum", label: "Curriculum & Topics", icon: BookOpen },
            { id: "usage", label: "Usage & Cost", icon: Activity },
            { id: "payments", label: "Payments", icon: Users },
            { id: "messages", label: "Messages", icon: Users },
            { id: "testers", label: "Testers & Feedback", icon: Users },
            { id: "security", label: "Security & Firebase", icon: Database },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = adminTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setAdminTab(tab.id)}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? "bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 border-slate-900 text-white shadow-sm"
                  : "bg-white border-slate-200/80 text-slate-700 hover:text-slate-950 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  active ? "text-amber-300" : "text-slate-600"
                }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW & KPI */}
      {adminTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Registered Accounts</span>
                <Users className="w-4 h-4 text-emerald-700" />
              </div>
              <div className="text-3xl font-bold text-slate-900 tabular-nums">{accountStatsLoading && !accountStats ? "…" : accountStats?.registeredAccounts ?? "—"}</div>
              <div className="text-xs text-slate-600">All Firebase Authentication accounts, counted securely on the server.</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Completed Profiles</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              </div>
              <div className="text-3xl font-bold text-slate-900 tabular-nums">{accountStatsLoading && !accountStats ? "…" : accountStats?.completedProfiles ?? "—"}</div>
              <div className="text-xs text-slate-600">Registered accounts with all required learner details saved.</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Incomplete Registrations</span>
                <ShieldAlert className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-3xl font-bold text-slate-900 tabular-nums">{accountStatsLoading && !accountStats ? "…" : accountStats?.incompleteProfiles ?? "—"}</div>
              <div className="text-xs text-slate-600">Accounts that still need a complete profile. No accounts are deleted.</div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Voice Study Sessions</span>
                <Volume2 className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-3xl font-bold text-slate-900 tabular-nums">
                {progress.sessionsCompleted}
              </div>
              <div className="text-xs text-slate-600">
                Sessions recorded in this browser
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Quiz Accuracy</span>
                <Award className="w-4 h-4 text-emerald-700" />
              </div>
              <div className="text-3xl font-bold text-slate-900 tabular-nums">
                {progress.quizAnswered > 0
                  ? `${Math.round((progress.quizCorrect / progress.quizAnswered) * 100)}%`
                  : "—"}
              </div>
              <div className="text-xs text-slate-600">
                Based on this browser’s recorded answers
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Leaderboard Submissions</span>
                <Layers className="w-4 h-4 text-indigo-600" />
              </div>
              <div className="text-3xl font-bold text-slate-900 tabular-nums">
                {leaderboardEntries.length}
              </div>
              <div className="text-xs text-slate-600">
                Firestore synced competition entries
              </div>
            </div>
          </div>

          {accountStatsError && (
            <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
              Account totals could not be refreshed: {accountStatsError}
            </div>
          )}
          {accountStats && accountStats.incompleteAccounts.length > 0 && (
            <section className="rounded-2xl border border-amber-200 bg-white p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">Incomplete Registrations</h2>
                  <p className="text-xs text-slate-600">These accounts are kept intact. Ask the learners to sign in again and finish the missing details.</p>
                </div>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
                  {accountStats.incompleteAccounts.length} need attention
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {accountStats.incompleteAccounts.map((account) => (
                  <div key={account.uidSuffix + account.phoneHint} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-800">
                        <span>{account.phoneHint.startsWith("••••") ? `Phone ending ${account.phoneHint.slice(-4)}` : account.phoneHint}</span>
                        <span className="text-slate-400 font-normal">Account …{account.uidSuffix}</span>
                        {account.createdAt && (
                          <span className="text-slate-500 font-normal">Created {new Date(account.createdAt).toLocaleDateString()}</span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-amber-800">
                        Missing: {account.missingFields.length ? account.missingFields.join(", ") : "Learner profile"}
                      </p>
                    </div>
                    <span className="text-[11px] text-slate-500">No deletion action available</span>
                  </div>
                ))}
              </div>
            </section>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="text-base font-semibold text-slate-900">
                Recent saved learner profiles by grade
              </h2>
              {loadingLearners ? (
                <p className="text-sm text-slate-500">Loading the learner directory…</p>
              ) : learnerDirectoryError ? (
                <p className="text-sm text-amber-800">The learner directory could not be read. Check the published Firestore rules and administrator sign-in.</p>
              ) : learnerEntries.length === 0 ? (
                <p className="text-sm text-slate-500">No saved learner profiles were returned.</p>
              ) : (
                <div className="space-y-3">
                  {Object.entries(learnerGradeCounts).sort(([a], [b]) => a.localeCompare(b)).map(([grade, count]) => (
                    <div key={grade} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-100 px-3 py-2.5">
                      <span className="text-sm font-medium text-slate-700">{grade}</span>
                      <span className="text-sm font-semibold tabular-nums text-slate-900">{count} profiles</span>
                    </div>
                  ))}
                </div>
              )}
              <p className="text-[11px] text-slate-500">This directory shows the 500 most recently updated saved profiles, so new completions appear first. The account totals above cover all learner Authentication accounts. Incomplete accounts remain in Authentication and are never automatically deleted.</p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="text-base font-semibold text-slate-900">
                Configuration visibility
              </h2>
              <div className="space-y-3 text-xs">
                <div className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-medium text-slate-800">Database</span>
                  <span className="font-mono text-slate-600 text-right">Firestore client configured; live connection not tested here</span>
                </div>
                <div className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-medium text-slate-800">AI service</span>
                  <span className="font-mono text-slate-600 text-right">Gemini server integration; key health not exposed here</span>
                </div>
                <div className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-medium text-slate-800">PWA</span>
                  <span className="font-mono text-slate-600 text-right">Build plugin configured; installability needs browser testing</span>
                </div>
                <div className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-medium text-slate-800">API latency</span>
                  <span className="font-mono text-slate-600 text-right">Not measured by this dashboard</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: ALL LEARNING WINGS */}
      {adminTab === "wings" && (
        <section className="space-y-5" aria-label="All learning wings monitor">
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-amber-50 p-5 sm:p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-800">Platform content monitor</div>
                <h2 className="mt-1 text-xl font-bold text-slate-950">All Kasukulu Learning Wings</h2>
                <p className="mt-1 max-w-3xl text-sm text-slate-600">Check the curriculum footprint of each wing in one place. Counts are read directly from the curriculum data connected to the app.</p>
              </div>
              <button type="button" onClick={() => setAdminTab("curriculum")} className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800">
                <BookOpen className="h-4 w-4 text-amber-300" /> Open full topic register
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3">
            {wingCards.map((wing) => (
              <div key={wing.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900">{wing.title}</h3>
                    <p className="mt-1 text-[11px] text-slate-500">{wing.grades}</p>
                  </div>
                  <span className="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-800">TRACKED</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="text-2xl font-bold tabular-nums text-slate-950">{wing.subjects}</div>
                    <div className="text-[10px] font-medium text-slate-500">Subjects</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="text-2xl font-bold tabular-nums text-slate-950">{wing.topics}</div>
                    <div className="text-[10px] font-medium text-slate-500">Topic records</div>
                  </div>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-slate-600">{wing.note}</p>
                <button type="button" onClick={() => setSelectedWingId(wing.id)} className="mt-3 w-full rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-900 hover:bg-emerald-100">
                  View wing features and subjects
                </button>
              </div>
            ))}
          </div>

          {selectedWing && (
            <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="wing-preview-title">
              <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Administrator feature preview</p>
                    <h3 id="wing-preview-title" className="mt-1 text-xl font-bold text-slate-950">{selectedWing.title}</h3>
                    <p className="mt-1 text-xs text-slate-600">{selectedWing.grades}</p>
                  </div>
                  <button type="button" onClick={() => setSelectedWingId(null)} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">Close</button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-50 p-3"><div className="text-2xl font-bold tabular-nums">{selectedWing.subjects}</div><div className="text-[11px] text-slate-500">Subjects counted</div></div>
                  <div className="rounded-xl bg-slate-50 p-3"><div className="text-2xl font-bold tabular-nums">{selectedWing.topics}</div><div className="text-[11px] text-slate-500">Topic records</div></div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Features in this wing</h4>
                  <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(wingFeatures[selectedWing.id] ?? []).map((feature) => <li key={feature} className="rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-700"><span className="mr-2 text-emerald-700">✓</span>{feature}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Subjects currently listed</h4>
                  {wingSubjects.length ? (
                    <div className="mt-2 flex flex-wrap gap-2">{wingSubjects.map((subject) => <span key={subject} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] text-slate-700">{subject}</span>)}</div>
                  ) : <p className="mt-2 text-xs text-slate-500">No subject records are currently mapped to this wing.</p>}
                </div>
                <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                  <button type="button" onClick={() => { setSelectedWingId(null); setAdminTab("curriculum"); }} className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800">Open curriculum register</button>
                  <button type="button" onClick={() => setSelectedWingId(null)} className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">Back to all wings</button>
                </div>
                <p className="text-[10px] leading-relaxed text-slate-500">This is a read-only administrator overview of the configured learner features and subject catalogue. It does not sign in as or change a learner account.</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-semibold text-slate-500">Total curriculum records</div>
              <div className="mt-1 text-3xl font-bold tabular-nums text-slate-950">{allTopics.length}</div>
              <p className="mt-1 text-[11px] text-slate-500">Across the ECZ school and A-Level collections.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-semibold text-slate-500">GCE subject catalogue</div>
              <div className="mt-1 text-3xl font-bold tabular-nums text-slate-950">{GCE_SUBJECTS.length}</div>
              <p className="mt-1 text-[11px] text-slate-500">Separate Grade 12 examination subject entries.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-semibold text-slate-500">Tutor profiles</div>
              <div className="mt-1 text-3xl font-bold tabular-nums text-slate-950">{allTutors.length}</div>
              <p className="mt-1 text-[11px] text-slate-500">ECZ school and A-Level tutor profiles.</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-950">GCE subject-by-subject monitor</h3>
                <p className="mt-1 text-xs text-slate-600">Spot subjects whose topic records need more work. “Partial” is intentionally not shown as syllabus-complete.</p>
              </div>
              <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-[10px] font-bold text-amber-800">Syllabus verification: in progress</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-xs">
                <thead><tr className="border-b border-slate-200 text-[10px] uppercase tracking-wide text-slate-500">
                  <th className="py-3 pr-3">Subject</th><th className="py-3 pr-3">Code</th><th className="py-3 pr-3">Group</th><th className="py-3 pr-3 text-right">Topic records</th><th className="py-3 text-right">Syllabus status</th>
                </tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {gceTopicCounts.map((subject) => (
                    <tr key={subject.id}>
                      <td className="py-3 pr-3 font-semibold text-slate-900">{subject.name}</td>
                      <td className="py-3 pr-3 font-mono text-slate-600">{subject.code}</td>
                      <td className="py-3 pr-3 text-slate-600">{subject.group}</td>
                      <td className="py-3 pr-3 text-right font-bold tabular-nums text-slate-900">{subject.topicCount}</td>
                      <td className="py-3 text-right"><span className="inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-800">{subject.syllabusStatus}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <h3 className="text-base font-bold text-slate-950">What these numbers mean</h3>
            <ul className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2 text-xs leading-relaxed text-slate-600">
              <li className="rounded-xl bg-slate-50 p-3">Topic counts are records in the connected curriculum data, not learner enrolment or proof of full syllabus coverage.</li>
              <li className="rounded-xl bg-slate-50 p-3">Primary Foundation currently reports Grade 7 records; this panel does not imply Grades 1–6 are fully populated.</li>
              <li className="rounded-xl bg-slate-50 p-3">Junior and Senior Secondary are split by Grades 8–9 and 10–11, matching Forms 1–2 and 3–4.</li>
              <li className="rounded-xl bg-slate-50 p-3">GCE Grade 12 and A-Level are separate pathways and should not be merged when reviewing syllabus updates.</li>
            </ul>
          </div>
        </section>
      )}

      {/* TAB 2: LEARNER DIRECTORY */}
      {adminTab === "learners" && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Live Learner Directory</h2>
              <p className="text-xs text-slate-600 mt-1">
                Live Firestore profiles from learners who have signed in and saved their Kasukulu profile.
                Updates appear automatically.
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2">
              <div className="text-[10px] uppercase tracking-wide font-semibold text-emerald-800">Registered profiles</div>
              <div className="text-2xl font-bold tabular-nums text-emerald-950">{learnerEntries.length}</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="search"
              value={learnerSearch}
              onChange={(event) => setLearnerSearch(event.target.value)}
              placeholder="Search name, grade, school, district or province..."
              aria-label="Search learner directory"
              className="w-full sm:max-w-md rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <div className="text-xs text-slate-500 self-center">
              {loadingLearners ? "Syncing live records…" : "Live updates enabled"}
            </div>
          </div>

          {!firebaseUser ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center space-y-3">
              <p className="text-xs text-slate-600">Sign in with the authorized administrator Google account to view learner records.</p>
              <button
                type="button"
                onClick={() => void handleAdminSignIn()}
                disabled={authBusy}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold disabled:opacity-60"
              >
                <LogIn className="w-3.5 h-3.5" />
                {authBusy ? "Signing in…" : "Sign in with Google"}
              </button>
            </div>
          ) : loadingLearners ? (
            <div className="py-10 text-center text-sm text-slate-500">Loading learner profiles from Firebase…</div>
          ) : learnerDirectoryError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800 space-y-2">
              <div className="font-semibold">Could not load the learner directory.</div>
              <p>{learnerDirectoryError}</p>
              <p>Check that the updated Firestore security rules have been deployed to the Kasukulu database.</p>
            </div>
          ) : learnerEntries.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center space-y-2">
              <Users className="w-8 h-8 mx-auto text-slate-400" />
              <p className="text-sm font-semibold text-slate-800">No saved learner profiles found yet.</p>
              <p className="text-xs text-slate-500 max-w-lg mx-auto">
                Only learners who sign in and save their profile are included. Existing local-only or anonymous profiles are not stored in this directory.
              </p>
            </div>
          ) : (
            (() => {
              const term = learnerSearch.trim().toLowerCase();
              const filtered = learnerEntries.filter((learner) =>
                [learner.name, learner.school, learner.grade, learner.province, learner.district, learner.id]
                  .some((value) => value.toLowerCase().includes(term))
              );
              return filtered.length === 0 ? (
                <div className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">No learners match that search.</div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full min-w-[680px] text-left text-xs">
                    <thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500">
                      <tr>
                        <th className="px-4 py-3">Learner</th>
                        <th className="px-4 py-3">School</th>
                        <th className="px-4 py-3">Grade / Level</th>
                        <th className="px-4 py-3">Province</th>
                        <th className="px-4 py-3">District</th>
                        <th className="px-4 py-3">Last profile update</th>
                        <th className="px-4 py-3">Account ID</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {filtered.map((learner) => (
                        <tr key={learner.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-900">{learner.name}</td>
                          <td className="px-4 py-3">{learner.school || "Not provided"}</td>
                          <td className="px-4 py-3">{learner.grade}</td>
                          <td className="px-4 py-3">{learner.province}</td>
                          <td className="px-4 py-3">{learner.district}</td>
                          <td className="px-4 py-3 text-slate-500">
                            {learner.updatedAtMillis ? new Date(learner.updatedAtMillis).toLocaleString() : "Not recorded"}
                          </td>
                          <td className="px-4 py-3 font-mono text-slate-400">{learner.id.slice(0, 8)}…</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="px-4 py-3 border-t border-slate-100 text-[11px] text-slate-500">
                    Showing {filtered.length} of {learnerEntries.length} saved profiles. Directory reads up to 500 records per live subscription.
                  </div>
                </div>
              );
            })()
          )}
        </section>
      )}

      {/* TAB 3: AI TUTORS & VOICES */}
      {adminTab === "tutors" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              AI Specialist Tutors & Voice Engine Status
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Configured tutor profiles across ECZ School and A-Level wings. Runtime availability is not monitored here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {allTutors.map((tutor) => (
              <div
                key={tutor.id}
                className="rounded-2xl border border-slate-200 p-4 space-y-3 flex flex-col justify-between bg-white"
              >
                <div className="flex items-start gap-3">
                  <TutorPortrait
                    tutorId={tutor.id}
                    name={tutor.name}
                    sizeClass="w-12 h-12"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-slate-900 truncate">
                      {tutor.name}
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      Voice: {tutor.voiceName}
                    </div>
                    <div className="text-xs text-slate-600 line-clamp-2 mt-1">
                      {tutor.subjectFocus}
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-medium">
                    {tutor.isALevelSpecialist ? "A-Level Wing" : "ECZ Wing"}
                  </span>
                  <span className="font-mono text-slate-600 font-semibold">Configured</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: COMPETITIONS */}
      {adminTab === "competitions" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Nationwide Competition Entries & Moderation
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Real-time Firestore records submitted from the Competition Challenge Arena.
              </p>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              Total Entries: {leaderboardEntries.length}
            </span>
          </div>

          {!firebaseUser ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center space-y-3">
              <p className="text-xs text-slate-600">
                Sign in with your Google account to load live Firestore competition entries and moderation controls.
              </p>
              {authError && (
                <p className="text-xs text-red-700">{authError}</p>
              )}
              <button
                type="button"
                onClick={() => void handleAdminSignIn()}
                disabled={authBusy}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{authBusy ? "Signing in..." : "Sign in with Google"}</span>
              </button>
            </div>
          ) : loadingEntries ? (
            <p className="text-xs text-slate-500 py-6 text-center">
              Loading competition leaderboard from Firestore...
            </p>
          ) : leaderboardError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
              Error loading entries: {leaderboardError}
            </div>
          ) : leaderboardEntries.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500">
              No official competition entries recorded in Firestore yet. Complete a competition challenge to populate this table.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                    <th className="py-2.5 pr-4">Rank & Scholar</th>
                    <th className="py-2.5 pr-4">School & Province</th>
                    <th className="py-2.5 pr-4">Grade</th>
                    <th className="py-2.5 pr-4">Competition</th>
                    <th className="py-2.5 pr-4">Score</th>
                    <th className="py-2.5 pr-4">Time</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {leaderboardEntries.map((entry, idx) => (
                    <tr key={entry.id}>
                      <td className="py-3 pr-4 font-semibold text-slate-900">
                        <span className="font-mono text-emerald-800 mr-1.5">#{idx + 1}</span>
                        {entry.learnerName}
                      </td>
                      <td className="py-3 pr-4 text-slate-600">
                        {entry.schoolName} ({entry.province})
                      </td>
                      <td className="py-3 pr-4">{entry.grade}</td>
                      <td className="py-3 pr-4 font-medium text-slate-800">
                        {entry.competitionTitle}
                      </td>
                      <td className="py-3 pr-4 font-mono font-semibold text-emerald-700">
                        {entry.percentage}% ({entry.totalScore}/{entry.maxScore})
                      </td>
                      <td className="py-3 pr-4 font-mono text-slate-500">
                        {Math.floor(entry.timeTakenSeconds / 60)}m {entry.timeTakenSeconds % 60}s
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteEntry(entry.id)}
                          disabled={deletingId === entry.id}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Remove entry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: CURRICULUM */}
      {adminTab === "curriculum" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Curriculum Topics & Syllabus Coverage
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Overview of ECZ Grade 7, Form 1 to 5 (Grades 8 to 12) and A-Level syllabus topics mapped to AI tutors.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                  <th className="py-2.5 pr-4">Topic Title</th>
                  <th className="py-2.5 pr-4">Subject</th>
                  <th className="py-2.5 pr-4">Grade Level</th>
                  <th className="py-2.5">Assigned Tutor ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {allTopics.map((top) => (
                  <tr key={top.id}>
                    <td className="py-3 pr-4 font-semibold text-slate-900">{top.title}</td>
                    <td className="py-3 pr-4 text-slate-600">{top.subject}</td>
                    <td className="py-3 pr-4 font-mono text-emerald-800">{top.grade}</td>
                    <td className="py-3 font-mono text-slate-500">{top.tutorId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 6: SECURITY & FIREBASE */}
      {adminTab === "usage" && <UsageCostCard />}

      {adminTab === "payments" && <TokenOrdersPanel />}
      {adminTab === "messages" && <SupportMessagesPanel />}
      {adminTab === "testers" && <TesterInsightsPanel />}

      {adminTab === "security" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Firebase Security & Firestore Configuration
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Repository security configuration and deployment verification notes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 p-4 space-y-2 bg-slate-50">
              <div className="text-xs font-semibold text-slate-900">Client configuration</div>
              <p className="text-xs text-slate-600 leading-relaxed">Firebase client settings are public identifiers, not administrator credentials. Server-side service credentials must remain in hosting environment variables.</p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 space-y-2 bg-slate-50">
              <div className="text-xs font-semibold text-slate-900">Security Rules Status</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                The repository rules file denies direct client creation of official competition scores. Deployment to Firebase must be confirmed separately; this dashboard cannot verify the live ruleset.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
