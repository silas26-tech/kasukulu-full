import { useEffect, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Home,
  Menu,
  Mic,
  ShieldCheck,
  SlidersHorizontal,
  Trophy,
  X,
} from "lucide-react";

export type BottomNavTarget =
  | "home"
  | "lessons"
  | "studio"
  | "subjects"
  | "papers"
  | "calendar"
  | "competitions"
  | "admin"
  | "videos"
  | "kids"\n  | "profile";

type Props = {
  isALevel: boolean;
  isAdmin: boolean;
  /** Which section is open right now. */
  current: BottomNavTarget | "alevel" | "other";
  onGo: (target: BottomNavTarget) => void;
};

/**
 * Phone-only bar fixed to the bottom of the screen: the five things a learner
 * needs most, with everything else tucked under "More".
 */
export function BottomNav({ isALevel, isAdmin, current, onGo }: Props) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [typing, setTyping] = useState(false);

  // Hide the bar while the keyboard is up so it never covers what is being typed.
  useEffect(() => {
    const isField = (el: EventTarget | null) => {
      const t = el as HTMLElement | null;
      if (!t || !t.tagName) return false;
      const tag = t.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || t.isContentEditable;
    };
    const onIn = (e: FocusEvent) => {
      if (isField(e.target)) setTyping(true);
    };
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  useEffect(() => {
    setMoreOpen(false);
  }, [current]);

  const main: { id: BottomNavTarget; label: string; icon: typeof Home }[] = isALevel
    ? [
        { id: "home", label: "Home", icon: Home },
        { id: "subjects", label: "Classroom", icon: BookOpen },
        { id: "papers", label: "Papers", icon: FileText },
        { id: "calendar", label: "Calendar", icon: CalendarDays },
      ]
    : [
        { id: "home", label: "Home", icon: Home },
        { id: "lessons", label: "Lessons", icon: GraduationCap },
        { id: "studio", label: "Tutor", icon: Mic },
        { id: "papers", label: "Papers", icon: FileText },
      ];

  const more: { id: BottomNavTarget; label: string; hint: string; icon: typeof Home }[] = [
    ...(isALevel
      ? []
      : [
          { id: "subjects" as const, label: "My Classroom", hint: "Subjects & topics", icon: BookOpen },
          { id: "calendar" as const, label: "Calendar", hint: "Study plan", icon: CalendarDays },
        ]),
    { id: "videos", label: "My Practicals", hint: "Practical subjects and logbooks", icon: ClipboardCheck },
    { id: "competitions", label: "Challenges", hint: "JETS, Olympiads and contests", icon: Trophy },
    { id: "profile", label: "Settings", hint: "Profile, account, music", icon: SlidersHorizontal },
    ...(isAdmin
      ? [{ id: "admin" as const, label: "Admin", hint: "Owner only", icon: ShieldCheck }]
      : []),
  ];

  const moreIds = more.map((m) => m.id as string);
  const moreActive = moreOpen || moreIds.includes(current as string);

  if (typing) return null;

  return (
    <>
      {moreOpen && (
        <div className="md:hidden fixed inset-0 z-40" role="dialog" aria-label="More sections">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMoreOpen(false)}
            className="absolute inset-0 bg-slate-900/50"
          />
          <div className="absolute left-0 right-0 bottom-16 mx-3 mb-2 rounded-[1.75rem] bg-[#F5F8F2] shadow-2xl border border-emerald-100 p-3">
            <div className="flex items-center justify-between px-2 pb-2">
              <span className="text-sm font-bold text-slate-900">More</span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Close"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {more.map((item) => {
                const Icon = item.icon;
                const active = current === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      onGo(item.id);
                    }}
                    className={`flex flex-col items-start gap-1 rounded-2xl p-3 text-left border transition-colors ${
                      active
                        ? "bg-emerald-700 border-emerald-700 text-white"
                        : "bg-white border-emerald-100 text-emerald-950 active:bg-emerald-50"
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${active ? "text-[#DCE9D1]" : "text-emerald-700"}`} />
                    <span className="text-sm font-bold leading-tight">{item.label}</span>
                    <span className={`text-[11px] leading-tight ${active ? "text-emerald-100" : "text-slate-500"}`}>
                      {item.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <nav
        aria-label="Main navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FAFCF8]/96 backdrop-blur-xl border-t border-emerald-100 shadow-[0_-8px_28px_rgba(7,83,51,0.12)]"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="grid grid-cols-5 h-16 max-w-xl mx-auto">
          {main.map((item) => {
            const Icon = item.icon;
            const active = current === item.id || (item.id === "home" && current === "alevel");
            return (
              <li key={item.id} className="contents">
                <button
                  type="button"
                  onClick={() => {
                    setMoreOpen(false);
                    onGo(item.id);
                  }}
                  aria-current={active ? "page" : undefined}
                  className="flex flex-col items-center justify-center gap-0.5 active:bg-slate-100"
                >
                  <span
                    className={`flex items-center justify-center w-12 h-7 rounded-full transition-colors ${
                      active ? "bg-emerald-100 ring-1 ring-emerald-200" : ""
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${active ? "text-emerald-900" : "text-emerald-700"}`} />
                  </span>
                  <span
                    className={`text-[11px] leading-none ${
                      active ? "font-extrabold text-emerald-900" : "font-semibold text-slate-600"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
          <li className="contents">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className="flex flex-col items-center justify-center gap-0.5 active:bg-slate-100"
            >
              <span
                className={`flex items-center justify-center w-12 h-7 rounded-full transition-colors ${
                  moreActive ? "bg-emerald-100" : ""
                }`}
              >
                <Menu className={`w-5 h-5 ${moreActive ? "text-emerald-800" : "text-slate-500"}`} />
              </span>
              <span
                className={`text-[11px] leading-none ${
                  moreActive ? "font-bold text-emerald-800" : "font-medium text-slate-600"
                }`}
              >
                More
              </span>
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
