import type { ReactNode } from "react";
import { Lock, LoaderCircle } from "lucide-react";
import { PAYWALL, type Feature } from "../data/payments";
import { useWallet, hasAccess } from "../utils/access";

export const OPEN_STORE_EVENT = "kasukulu:open-store";

interface Props {
  feature: Feature;
  title: string;
  children: ReactNode;
}

/** Shows protected content only after access has been checked. */
export function PaywallGate({ feature, title, children }: Props) {
  const { wallet, loading } = useWallet();
  if (!PAYWALL[feature]) return <>{children}</>;
  if (loading) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-2" role="status" aria-live="polite">
        <LoaderCircle className="w-7 h-7 mx-auto animate-spin text-emerald-700" />
        <p className="text-sm font-semibold text-emerald-900">Checking your learning access…</p>
        <p className="text-xs text-emerald-800">Your lesson will open as soon as the check is complete.</p>
      </div>
    );
  }
  if (hasAccess(wallet, feature)) return <>{children}</>;
  return (
    <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 space-y-3 text-center">
      <Lock className="w-8 h-8 mx-auto text-amber-600" />
      <h2 className="text-lg font-bold text-slate-900">{title} needs a package</h2>
      <p className="text-sm text-slate-700">Get a Kasukulu package to open this. You pay by mobile money and we switch it on after we check your payment.</p>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(OPEN_STORE_EVENT))}
        className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer"
      >
        See packages
      </button>
      <p className="text-xs text-slate-600">Open Packages on the Home screen if the button does nothing.</p>
    </div>
  );
}
