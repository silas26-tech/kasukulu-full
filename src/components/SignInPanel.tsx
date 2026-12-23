import { useEffect, useState } from "react";
import { Loader2, LogIn, Phone } from "lucide-react";
import {
  friendlyAuthError,
  isValidPin,
  isStrongNewPin,
  normalizeZambianPhone,
  signInWithGoogle,
  signInWithPhonePin,
  signUpWithPhonePin,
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
    if (mode === "new" ? !isStrongNewPin(pin) : !isValidPin(pin)) {
      setError(mode === "new"
        ? "Choose a 6-digit PIN. Avoid repeated or counting numbers."
        : "Enter your 6 to 8 digit PIN.");
      return;
    }
    setBusy("phone");
    setError(null);
    try {
      if (mode === "new") await signUpWithPhonePin(phone, pin);
      else await signInWithPhonePin(phone, pin);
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
        maxLength={mode === "new" ? 6 : 8}
        value={value}
        onChange={(e) => set(e.target.value.replace(/\D/g, "").slice(0, mode === "new" ? 6 : 8))}
        placeholder={mode === "new" ? "6 digits" : "Your PIN"}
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
        {pinInput(pin, setPin, mode === "new" ? "Create a 6-digit PIN" : "Your PIN", "kasukulu-pin")}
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
          {busy === "phone" ? "Please wait..." : mode === "new" ? "Create account" : "Sign in"}
        </button>
        {mode === "new" ? (
          <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            No SMS is sent. Choose a 6-digit PIN, keep it private, and save it in Google Password Manager or write it somewhere safe. Each phone number can have only one account.
          </p>
        ) : (
          <p className="text-[11px] text-slate-500">
            Enter the phone number and PIN you used when registering.
          </p>
        )}
      </form>

      {mode === "existing" && (
        <>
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
            Continue with Google
          </button>
        </>
      )}

      {error && (
        <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}
      <p className="text-[11px] text-slate-500 leading-relaxed">
        New learners register with their phone number and full names. Phone ownership is not checked by SMS, so enter your own number.
      </p>
    </div>
  );
}
