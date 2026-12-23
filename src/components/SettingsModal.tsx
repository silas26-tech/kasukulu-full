import { useEffect, useState, type ReactNode } from "react";
import {
  ChevronRight,
  FileText,
  LogIn,
  LogOut,
  MessageSquarePlus,
  Sparkles,
  Music,
  ShieldCheck,
  Smartphone,
  Type,
  UserPlus,
  UserRound,
  X,
} from "lucide-react";
import { PWAInstallButton } from "./PWAInstallButton";
import { AccountSecurityPanel } from "./AccountSecurityPanel";
import { isAppInstalled } from "../utils/installPrompt";
import { getTextSize, setTextSize, type TextSize } from "../utils/textSize";

export const OPEN_FEEDBACK_EVENT = "kasukulu:open-feedback";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  name: string;
  gradeLabel: string;
  accountName: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenProfile: () => void;
  musicEnabled: boolean;
  musicDisabled: boolean;
  onToggleMusic: () => void;
  onOpenLegal: () => void;
  isAdmin: boolean;
  onOpenAdmin: () => void;
}

const SIZES: { id: TextSize; label: string }[] = [
  { id: "normal", label: "Normal" },
  { id: "large", label: "Large" },
  { id: "xlarge", label: "Extra large" },
];

function Row({
  icon: Icon,
  title,
  hint,
  onClick,
  right,
}: {
  icon: typeof Type;
  title: string;
  hint?: string;
  onClick?: () => void;
  right?: ReactNode;
}) {
  const body = (
    <>
      <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
        <Icon className="w-4.5 h-4.5" />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block text-sm font-semibold text-slate-900">{title}</span>
        {hint && <span className="block text-xs text-slate-600 mt-0.5">{hint}</span>}
      </span>
      {right ?? (onClick ? <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" /> : null)}
    </>
  );
  const cls = "w-full flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 last:border-b-0";
  return onClick ? (
    <button type="button" onClick={onClick} className={`${cls} hover:bg-slate-50 cursor-pointer`}>
      {body}
    </button>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** One place for the learner's settings: profile, account, music, text size, help. */
export function SettingsModal(props: SettingsModalProps) {
  const { open, onClose } = props;
  const [size, setSize] = useState<TextSize>(getTextSize);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[65] flex items-end sm:items-center justify-center" role="dialog" aria-label="Settings">
      <button type="button" aria-label="Close settings" onClick={onClose} className="absolute inset-0 bg-slate-900/50" />
      <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 z-10 bg-white flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h2 className="text-lg font-extrabold text-slate-900">Settings</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <section className="rounded-2xl border border-slate-200 overflow-hidden">
            <Row
              icon={UserRound}
              title={props.name || "My profile"}
              hint={`${props.gradeLabel} · Change name, school, grade, language`}
              onClick={() => {
                onClose();
                props.onOpenProfile();
              }}
            />
            {props.accountName ? (
              <Row
                icon={LogOut}
                title={`Signed in: ${props.accountName}`}
                hint="Your progress is saved to this account."
                right={
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      props.onSignOut();
                    }}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    Sign out
                  </button>
                }
              />
            ) : (
              <Row
                icon={LogIn}
                title="Sign in"
                hint="Keep your progress when you change phones."
                onClick={() => {
                  onClose();
                  props.onSignIn();
                }}
              />
            )}
          {props.accountName && <AccountSecurityPanel />}
          </section>

          <section className="rounded-2xl border border-slate-200 overflow-hidden">
            <Row
              icon={Music}
              title="Study music"
              hint={props.musicDisabled ? "Paused during a live voice class" : "Soft background music while you study"}
              right={
                <button
                  type="button"
                  role="switch"
                  aria-checked={props.musicEnabled}
                  disabled={props.musicDisabled}
                  onClick={props.onToggleMusic}
                  className={`relative w-12 h-7 rounded-full transition-colors shrink-0 disabled:opacity-50 cursor-pointer ${
                    props.musicEnabled ? "bg-emerald-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all ${
                      props.musicEnabled ? "left-[22px]" : "left-0.5"
                    }`}
                  />
                </button>
              }
            />
            <div className="px-4 py-3.5 border-b border-slate-100 space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <Type className="w-4.5 h-4.5" />
                </span>
                <span className="block">
                  <span className="block text-sm font-semibold text-slate-900">Text size</span>
                  <span className="block text-xs text-slate-600 mt-0.5">Make words bigger if they are hard to read.</span>
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSize(s.id);
                      setTextSize(s.id);
                    }}
                    className={`py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                      size === s.id
                        ? "border-emerald-700 bg-emerald-50 text-emerald-900"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            <Row
              icon={Smartphone}
              title={isAppInstalled() ? "Kasukulu is on your device" : "Put Kasukulu on your home screen"}
              hint={
                isAppInstalled()
                  ? "Installed. You can open it from your home screen."
                  : "Open it like an app, and use saved lessons faster."
              }
              right={isAppInstalled() ? undefined : <PWAInstallButton />}
            />
          </section>

          <section className="rounded-2xl border border-slate-200 overflow-hidden">
            <Row
              icon={Sparkles}
              title="Plans and study time"
              hint="See how much tutor time you have left today."
              onClick={() => {
                onClose();
                window.dispatchEvent(new Event("kasukulu:open-plans"));
              }}
            />
            <Row
              icon={UserPlus}
              title="Invite a friend"
              hint="Send Kasukulu to a friend on WhatsApp."
              onClick={() => {
                onClose();
                window.dispatchEvent(new Event("kasukulu:open-invite"));
              }}
            />
            <Row
              icon={MessageSquarePlus}
              title="Send feedback"
              hint="Tell us what is wrong or what you want."
              onClick={() => {
                onClose();
                window.dispatchEvent(new Event(OPEN_FEEDBACK_EVENT));
              }}
            />
            <Row
              icon={FileText}
              title="Privacy and Terms"
              hint="How Kasukulu uses your information."
              onClick={() => {
                onClose();
                props.onOpenLegal();
              }}
            />
            {props.isAdmin && (
              <Row
                icon={ShieldCheck}
                title="Admin"
                hint="Owner tools"
                onClick={() => {
                  onClose();
                  props.onOpenAdmin();
                }}
              />
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
