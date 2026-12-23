import { useEffect, useState } from "react";
import { Loader2, LogIn, Phone } from "lucide-react";
import {
  friendlyAuthError,
  isValidPin,
  normalizeZambianPhone,
  signInWithGoogle,
  signInWithPhonePin,
} from "../firebase";

interface Props {
  /** Called when sign-in worked. */
  onSignedIn?: () => void;
  /** Called with true when an error happened (lets the caller offer a way to continue). */
  onProblem?: (hasProblem: boolean) => void;
}

export function SignInPanel({ onSignedIn, onProblem }: Props) {
  const [mode, setMode] = useState<"new" | "existing">("new");
  const [phoneText, setPhoneText] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [busy, setBusy] = useState<"" | "phone" | "google">("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    onProblem?.(!!error);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  const submit = async () => {
    const phone = normalizeZambianPhone(phoneText);
    if (!phone) {
      setError("Enter a Zambian mobile number, like 0977 123 456.");
      return;
    }
    if (mode !== "existing" || !isValidPin(pin)) {
      setError("Enter your 6 to 8 digit PIN.");
      return;
    }
    setBusy("phone");
    setError(null);
    try {
      await signInWithPhonePin(phone, pin);
      onSignedIn?.();
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy("");
    }
  };

  const google = async () => {
    setBusy("google");
    setError(null);
    try {
      await signInWithGoogle();
      onSignedIn?.();
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy("");
    }
  };

  const pinInput = (value: string, set: (v: string) => void, label: string, id: string) => (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-slate-700 mb-1">
        {label}
      </label>
      <input
        id={id}
        type={showPin ? "text" : "password"}
        inputMode="numeric"
        autoComplete={mode === "new" ? "new-password" : "current-password"}
        maxLength={8}
        value={value}
        onChange={(e) => set(e.target.value.replace(/\D/g, "").slice(0, 8))}
        placeholder="6 to 8 digits"
        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm tracking-[0.3em] text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
      />
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl">
        {(
          [
            ["new", "I am new"],
            ["existing", "I already have an account"],
          ] as const
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => {
              setMode(m);
              setError(null);
            }}
            className={`py-2 px-2 rounded-lg text-xs font-medium cursor-pointer ${
              mode === m ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "new" ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-2">
          <p className="text-sm font-semibold text-emerald-950">Create a protected account with Google</p>
          <p className="text-xs leading-relaxed text-emerald-900">
            New accounts use a Google-verified email. This prevents someone from registering a phone number that belongs to another person. Existing phone-and-PIN learners can still sign in using the existing-account tab.
          </p>
        </div>
      ) : (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
        className="space-y-2.5"
      >
        <div>
          <label htmlFor="kasukulu-phone" className="block text-xs font-medium text-slate-700 mb-1">
            Your phone number
          </label>
          <div className="flex gap-2">
            <span className="inline-flex items-center px-3 rounded-xl border border-slate-300 bg-slate-100 text-sm text-slate-700">
              +260
            </span>
            <input
              id="kasukulu-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              value={phoneText}
              onChange={(e) => setPhoneText(e.target.value)}
              placeholder="977 123 456"
              className="flex-1 min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>
        {pinInput(pin, setPin, "Your 6–8 digit PIN", "kasukulu-pin")}
        <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
          <input type="checkbox" checked={showPin} onChange={(e) => setShowPin(e.target.checked)} />
          Show my PIN
        </label>
        <button
          type="submit"
          disabled={busy !== ""}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold min-h-[46px] cursor-pointer disabled:opacity-60"
        >
          {busy === "phone" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Phone className="w-4 h-4" />}
          "Sign in"
        </button>
        <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          We do not send SMS codes. Keep your PIN private; forgotten PINs cannot be reset by text.
        </p>
      </form>
      )}

      <div className="flex items-center gap-3 text-[11px] text-slate-500">
        <span className="flex-1 h-px bg-slate-200" />
        or
        <span className="flex-1 h-px bg-slate-200" />
      </div>

      <button
        type="button"
        onClick={() => void google()}
        disabled={busy !== ""}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold min-h-[46px] cursor-pointer disabled:opacity-60"
      >
        {busy === "google" ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
        {mode === "new" ? "Create account with Google" : "Continue with Google"}
      </button>

      {error && (
        <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}
      <p className="text-[11px] text-slate-500 leading-relaxed">
        Phone-and-PIN sign-in is available for existing accounts only. New accounts must use Google sign-in; phone numbers are not verified by SMS.
      </p>
    </div>
  );
}
