import { useEffect, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { CheckCircle2, MessageSquarePlus, X } from "lucide-react";
import { db } from "../firebase";

type FeedbackType = "problem" | "idea" | "praise";

const TYPES: { id: FeedbackType; label: string; emoji: string; placeholder: string }[] = [
  { id: "problem", label: "Something is wrong", emoji: "🐞", placeholder: "What happened? What were you trying to do?" },
  { id: "idea", label: "I have an idea", emoji: "💡", placeholder: "What would make Kasukulu better for you?" },
  { id: "praise", label: "I like it", emoji: "💚", placeholder: "What did you like?" },
];

const CONTACT_KEY = "kasukulu_feedback_contact_v1";

interface FeedbackButtonProps {
  grade: string;
  signedIn: boolean;
  /** Which part of the app the learner is in, e.g. "studio:lesson". */
  screen: string;
}

function loadContact(): string {
  try {
    return localStorage.getItem(CONTACT_KEY) ?? "";
  } catch {
    return "";
  }
}

export function FeedbackButton({ grade, signedIn, screen }: FeedbackButtonProps) {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<FeedbackType>("problem");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState(loadContact);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const openIt = (e: Event) => {
      const d = (e as CustomEvent<{ type?: FeedbackType; message?: string } | undefined>).detail;
      if (d?.type) setType(d.type);
      if (d?.message) setMessage(d.message);
      setSent(false);
      setOpen(true);
    };
    window.addEventListener("kasukulu:open-feedback", openIt);
    return () => window.removeEventListener("kasukulu:open-feedback", openIt);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    if (sent) {
      setSent(false);
      setMessage("");
    }
    setError(null);
  };

  const submit = async () => {
    const text = message.trim();
    if (text.length < 3) {
      setError("Please write a little more so we can understand.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await addDoc(collection(db, "feedback"), {
        type,
        message: text.slice(0, 1500),
        contact: contact.trim().slice(0, 120),
        grade: String(grade).slice(0, 20),
        screen: screen.slice(0, 60),
        device: `${window.innerWidth}x${window.innerHeight} ${navigator.userAgent}`.slice(0, 200),
        signedIn,
        createdAt: serverTimestamp(),
      });
      try {
        localStorage.setItem(CONTACT_KEY, contact.trim());
      } catch {
        // ignore
      }
      setSent(true);
    } catch {
      setError("Could not send. Check your internet and try again. Your message is still here.");
    } finally {
      setBusy(false);
    }
  };

  const current = TYPES.find((t) => t.id === type) ?? TYPES[0];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Send feedback"
        className="fixed right-3 bottom-20 md:bottom-5 z-40 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-lg active:scale-95 cursor-pointer"
      >
        <MessageSquarePlus className="w-4 h-4 text-amber-300" />
        Feedback
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center" role="dialog" aria-label="Send feedback">
          <button type="button" aria-label="Close" onClick={close} className="absolute inset-0 bg-slate-900/50" />
          <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Tell us what you think</h2>
                <p className="text-xs text-slate-600">We read every message. It helps us fix Kasukulu for you.</p>
              </div>
              <button type="button" onClick={close} aria-label="Close" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {sent ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <p className="text-base font-bold text-slate-900">Thank you!</p>
                <p className="text-sm text-slate-600">Your message was sent.</p>
                <button
                  type="button"
                  onClick={close}
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-2">
                  {TYPES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setType(t.id)}
                      className={`rounded-xl border p-2.5 text-center text-[11px] leading-tight font-semibold cursor-pointer ${
                        type === t.id
                          ? "border-emerald-700 bg-emerald-50 text-emerald-900"
                          : "border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      <span className="block text-xl mb-0.5">{t.emoji}</span>
                      {t.label}
                    </button>
                  ))}
                </div>

                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={current.placeholder}
                  maxLength={1500}
                  rows={5}
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700">Phone or email (optional, if you want a reply)</span>
                  <input
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    maxLength={120}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </label>

                {error && <p className="text-xs font-semibold text-red-700">{error}</p>}

                <button
                  type="button"
                  onClick={() => void submit()}
                  disabled={busy}
                  className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-sm font-bold cursor-pointer"
                >
                  {busy ? "Sending..." : "Send"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
