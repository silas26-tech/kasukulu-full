import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { SignInPanel } from "./SignInPanel";

export const SIGN_IN_EVENT = "kasukulu:signin";

/** Any screen can call this to ask the app to show the sign-in window. */
export function requestSignIn(): void {
  window.dispatchEvent(new Event(SIGN_IN_EVENT));
}

export function SignInModal() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(SIGN_IN_EVENT, on);
    return () => window.removeEventListener(SIGN_IN_EVENT, on);
  }, []);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-slate-900/50 p-3"
      role="dialog"
      aria-modal="true"
      aria-label="Sign in"
    >
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">Sign in to Kasukulu</h2>
            <p className="text-xs text-slate-600 mt-0.5">Use your phone number or Google.</p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <SignInPanel onSignedIn={() => setOpen(false)} />
      </div>
    </div>
  );
}
