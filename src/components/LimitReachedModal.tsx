import { useEffect, useState } from "react";
import { CheckCircle2, Clock, Moon } from "lucide-react";
import { OPEN_STORE_EVENT } from "./PaywallGate";
import { PRODUCTS } from "../data/payments";
import { loadGce } from "../utils/gce";

export const AI_LIMIT_EVENT = "kasukulu:ai-limit";

export interface AiLimitDetail {
  message: string;
  retryAfterSec: number;
}

/** A friendly screen when the free tutor time (or the tutors' capacity) runs out. */
export function LimitReachedModal({ suppress = false }: { suppress?: boolean }) {
  const [info, setInfo] = useState<AiLimitDetail | null>(null);

  useEffect(() => {
    const onLimit = (e: Event) => {
      const detail = (e as CustomEvent<AiLimitDetail>).detail;
      if (detail) setInfo(detail);
    };
    window.addEventListener(AI_LIMIT_EVENT, onLimit);
    return () => window.removeEventListener(AI_LIMIT_EVENT, onLimit);
  }, []);

  if (!info || suppress) return null;

  const daily = /free tutor time/i.test(info.message);
  const busy = !daily && info.retryAfterSec >= 1800;
  const waitMin = Math.max(1, Math.ceil(info.retryAfterSec / 60));

  const title = daily
    ? "Your free time is finished"
    : busy
    ? "The tutors are very busy today"
    : "Please slow down a little";
  const text = daily
    ? "To continue studying with your tutors, you need to pay for a package. Choose one below. Without a package, your free time starts again tomorrow morning (midnight, Zambia time)."
    : busy
    ? "Many learners are studying right now. Please try again later today or tomorrow."
    : `Please wait about ${waitMin} minute${waitMin === 1 ? "" : "s"} and try again.`;
  const Icon = daily ? Moon : Clock;

  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center" role="dialog" aria-label={title}>
      <button type="button" aria-label="Close" onClick={() => setInfo(null)} className="absolute inset-0 bg-slate-900/60" />
      <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl space-y-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
          <Icon className="w-8 h-8" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-xl font-extrabold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{text}</p>
        </div>
        {daily ? (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-left space-y-2">
            <p className="text-xs font-bold text-amber-900">Packages</p>
            {PRODUCTS.filter((p) => p.track === (loadGce().enabled ? "gce" : "school")).map((p) => (
              <p key={p.id} className="text-sm text-slate-900 flex justify-between gap-3">
                <span><b>{p.title}</b> · {p.tagline}</span>
                <b>K{p.amount}</b>
              </p>
            ))}
            <p className="text-xs text-slate-600">Packs last one month. A-Level packages are coming soon.</p>
          </div>
        ) : null}
        {!daily && (
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-left space-y-2">
          <p className="text-xs font-bold text-slate-800">You can still:</p>
          {[
            "Open lessons you saved on your phone",
            "Use the calculator and the symbols bar",
            "Look at your streak, badges and progress",
          ].map((t) => (
            <p key={t} className="text-xs text-slate-700 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              {t}
            </p>
          ))}
        </div>
        )}
        {daily && (
          <button
            type="button"
            onClick={() => {
              setInfo(null);
              window.dispatchEvent(new CustomEvent(OPEN_STORE_EVENT, { detail: { product: loadGce().enabled ? "gce3" : "subj3" } }));
            }}
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold cursor-pointer"
          >
            Choose a package to continue
          </button>
        )}
        <button
          type="button"
          onClick={() => setInfo(null)}
          className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold cursor-pointer"
        >
          {daily ? "Not now" : "OK"}
        </button>
      </div>
    </div>
  );
}
