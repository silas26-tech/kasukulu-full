import { useEffect, useState } from "react";
import { CheckCircle2, Clock, Mic, Sparkles, X } from "lucide-react";

export const OPEN_PLANS_EVENT = "kasukulu:open-plans";

interface Allowance {
  used: number;
  limit: number;
  left: number;
  voiceClassesLeft: number;
  voiceMinutesEach: number;
  resetsInMinutes: number;
}

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "K0",
    points: ["Lessons, quizzes and past papers", "A little tutor time every day", "Short voice classes"],
  },
  {
    id: "standard",
    name: "Standard",
    price: "K75 / month",
    points: ["More tutor chat every day", "More lesson time", "Some voice class minutes"],
  },
  {
    id: "plus",
    name: "Plus",
    price: "K150 / month",
    points: ["Everything in Standard", "Many more voice class minutes", "Best for exam months"],
  },
];

function leftText(mins: number): string {
  if (mins >= 120) return `${Math.round(mins / 60)} hours`;
  if (mins >= 60) return "about 1 hour";
  return `${mins} minutes`;
}

/** Shows the plans and how much free tutor time is left today. Opens on "kasukulu:open-plans". */
export function PlansModal({ suppress = false }: { suppress?: boolean }) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<Allowance | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const openIt = () => setOpen(true);
    window.addEventListener(OPEN_PLANS_EVENT, openIt);
    return () => window.removeEventListener(OPEN_PLANS_EVENT, openIt);
  }, []);

  useEffect(() => {
    if (!open) return;
    setFailed(false);
    let alive = true;
    fetch("/api/me/allowance")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("bad"))))
      .then((d: Allowance) => alive && setData(d))
      .catch(() => alive && setFailed(true));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      alive = false;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open || suppress) return null;

  const pct = data ? Math.max(0, Math.min(100, Math.round((data.left / Math.max(1, data.limit)) * 100))) : 0;

  const interested = (plan: string, price: string) => {
    setOpen(false);
    window.dispatchEvent(
      new CustomEvent("kasukulu:open-feedback", {
        detail: { type: "idea", message: `I am interested in the ${plan} plan (${price}). ` },
      })
    );
  };

  return (
    <div className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center" role="dialog" aria-label="Plans and study time">
      <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute inset-0 bg-slate-900/60" />
      <div className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" /> Plans and study time
          </h2>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
          <p className="text-xs font-bold text-emerald-900">Your tutor time today</p>
          {data ? (
            <>
              <div className="h-3 rounded-full bg-emerald-100 overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${pct}%` }} />
              </div>
              <p className="text-sm font-bold text-slate-900">{pct}% left today</p>
              <p className="text-xs text-slate-700 flex items-start gap-2">
                <Mic className="w-4 h-4 text-emerald-700 shrink-0" />
                {data.voiceClassesLeft > 0
                  ? `About ${data.voiceClassesLeft} voice class${data.voiceClassesLeft === 1 ? "" : "es"} left (up to ${data.voiceMinutesEach} minutes each), or many written questions.`
                  : "Not enough left for a voice class today. Written questions may still work."}
              </p>
              <p className="text-xs text-slate-700 flex items-start gap-2">
                <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
                Refills in {leftText(data.resetsInMinutes)} (midnight, Zambia time).
              </p>
            </>
          ) : failed ? (
            <p className="text-xs text-slate-700">Could not check your time right now. Check your internet and try again.</p>
          ) : (
            <p className="text-xs text-slate-600">Checking…</p>
          )}
        </div>

        <div className="space-y-3">
          {PLANS.map((p) => (
            <div key={p.id} className={`rounded-2xl border p-4 space-y-2 ${p.id === "free" ? "border-emerald-300 bg-white" : "border-slate-200"}`}>
              <div className="flex items-baseline justify-between">
                <p className="font-extrabold text-slate-900">{p.name}</p>
                <p className="text-sm font-bold text-emerald-800">{p.price}</p>
              </div>
              {p.points.map((t) => (
                <p key={t} className="text-xs text-slate-700 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  {t}
                </p>
              ))}
              {p.id === "free" ? (
                <p className="text-xs font-bold text-emerald-700">Your plan now</p>
              ) : (
                <button
                  type="button"
                  onClick={() => interested(p.name, p.price)}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold cursor-pointer"
                >
                  I'm interested
                </button>
              )}
            </div>
          ))}
        </div>
        <p className="text-[11px] text-slate-500 text-center">
          Paid plans with mobile money (MTN, Airtel) are coming soon. Prices may change before they start.
        </p>
      </div>
    </div>
  );
}
