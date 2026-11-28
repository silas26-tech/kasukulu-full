import { useEffect, useRef, useState } from "react";
import type { ConfirmationResult } from "firebase/auth";
import { Loader2, LogIn, Phone, ShieldCheck } from "lucide-react";
import {
  confirmPhoneCode,
  friendlyAuthError,
  normalizeZambianPhone,
  sendPhoneCode,
  signInWithGoogle,
} from "../firebase";

interface Props {
  /** Called when sign-in worked. */
  onSignedIn?: () => void;
  /** Called with true when an error happened (lets the caller offer a way to continue). */
  onProblem?: (hasProblem: boolean) => void;
}

const CONTAINER_ID = "kasukulu-recaptcha";
const RESEND_SECONDS = 60;

export function SignInPanel({ onSignedIn, onProblem }: Props) {
  const [phoneText, setPhoneText] = useState("");
  const [code, setCode] = useState("");
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);
  const [sentTo, setSentTo] = useState("");
  const [busy, setBusy] = useState<"" | "send" | "verify" | "google">("");
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const codeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = window.setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => window.clearTimeout(id);
  }, [cooldown]);

  useEffect(() => {
    onProblem?.(!!error);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  const send = async () => {
    const phone = normalizeZambianPhone(phoneText);
    if (!phone) {
      setError("Enter a Zambian mobile number, like 0977 123 456.");
      return;
    }
    setBusy("send");
    setError(null);
    try {
      const result = await sendPhoneCode(phone, CONTAINER_ID);
      setConfirmation(result);
      setSentTo(phone);
      setCode("");
      setCooldown(RESEND_SECONDS);
      window.setTimeout(() => codeRef.current?.focus(), 50);
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy("");
    }
  };

  const verify = async () => {
    if (!confirmation) return;
    if (!/^\d{6}$/.test(code.trim())) {
      setError("Type the 6-digit code from the SMS.");
      return;
    }
    setBusy("verify");
    setError(null);
    try {
      await confirmPhoneCode(confirmation, code);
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

  return (
    <div className="space-y-4">
      {!confirmation ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
          className="space-y-2"
        >
          <label htmlFor="kasukulu-phone" className="block text-sm font-medium text-slate-700">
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
          <button
            type="submit"
            disabled={busy !== ""}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold min-h-[46px] cursor-pointer disabled:opacity-60"
          >
            {busy === "send" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Phone className="w-4 h-4" />}
            Send me a code by SMS
          </button>
        </form>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void verify();
          }}
          className="space-y-2"
        >
          <p className="text-sm text-slate-700">
            We sent a 6-digit code to <span className="font-semibold">{sentTo}</span>.
          </p>
          <input
            ref={codeRef}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="123456"
            aria-label="6-digit code"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-center text-xl tracking-[0.4em] text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <button
            type="submit"
            disabled={busy !== ""}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold min-h-[46px] cursor-pointer disabled:opacity-60"
          >
            {busy === "verify" ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            Confirm code
          </button>
          <div className="flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => {
                setConfirmation(null);
                setError(null);
              }}
              className="text-slate-600 hover:text-slate-900 underline cursor-pointer"
            >
              Change number
            </button>
            <button
              type="button"
              disabled={cooldown > 0 || busy !== ""}
              onClick={() => void send()}
              className="text-emerald-800 font-semibold disabled:text-slate-400 cursor-pointer disabled:cursor-not-allowed"
            >
              {cooldown > 0 ? `Send a new code in ${cooldown}s` : "Send a new code"}
            </button>
          </div>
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
        Continue with Google
      </button>

      {error && (
        <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}
      <div id={CONTAINER_ID} />
      <p className="text-[11px] text-slate-500 leading-relaxed">
        Your number is used only to keep your account safe and your progress saved. Standard SMS rates may apply.
      </p>
    </div>
  );
}
