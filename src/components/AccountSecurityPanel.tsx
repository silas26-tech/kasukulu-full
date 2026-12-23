import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { Mail, ShieldCheck } from "lucide-react";

type SecurityStatus = { verified: boolean; email: string; pending: boolean; configured: boolean };

export function AccountSecurityPanel() {
  const [status, setStatus] = useState<SecurityStatus>({ verified: false, email: "", pending: false, configured: false });
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "code">("email");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function request<T>(path: string, body?: unknown): Promise<T> {
    const user = auth.currentUser;
    if (!user) throw new Error("Please sign in again.");
    const token = await user.getIdToken();
    const response = await fetch(path, {
      method: body === undefined ? "GET" : "POST",
      headers: { Authorization: `Bearer ${token}`, ...(body === undefined ? {} : { "Content-Type": "application/json" }) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Could not complete this request.");
    return data as T;
  }

  useEffect(() => {
    let active = true;
    if (!auth.currentUser) return;
    void request<SecurityStatus>("/api/account-security/status")
      .then((data) => { if (active) { setStatus(data); if (data.email) setEmail(data.email); } })
      .catch((err: unknown) => { if (active) setError(err instanceof Error ? err.message : "Could not load account security."); });
    return () => { active = false; };
  }, []);

  async function sendCode() {
    setBusy(true); setError(""); setMessage("");
    try {
      await request("/api/account-security/send-code", { email });
      setStep("code");
      setMessage("A six-digit code has been sent to your email. It expires in 10 minutes.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not send the code."); }
    finally { setBusy(false); }
  }

  async function verifyCode() {
    setBusy(true); setError(""); setMessage("");
    try {
      const data = await request<SecurityStatus>("/api/account-security/verify-code", { code });
      setStatus({ ...data, pending: false });
      setEmail(data.email);
      setStep("email");
      setCode("");
      setMessage("Your recovery email is verified.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not verify the code."); }
    finally { setBusy(false); }
  }

  return (
    <div className="px-4 py-4 border-t border-slate-100 space-y-3">
      <div className="flex items-start gap-3">
        <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
          {status.verified ? <ShieldCheck className="w-4.5 h-4.5" /> : <Mail className="w-4.5 h-4.5" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-900">Account recovery email</p>
          <p className="text-xs text-slate-600 mt-0.5">
            {status.verified ? `Verified: ${status.email}` : "Optional, but recommended. Add an email so you have a way to recover your account if you change devices."}
          </p>
        </div>
        {status.verified && <span className="text-xs font-semibold text-emerald-700">Verified</span>}
      </div>
      {!status.configured && !status.verified && <p className="text-xs text-amber-700">Email verification is being set up. You can continue using Kasukulu normally and return here later.</p>}\n      {!status.verified && status.configured && (
        <div className="space-y-2">
          {step === "email" ? (
            <>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" autoComplete="email" className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-600" />
              <button type="button" disabled={busy || !email.trim()} onClick={() => void sendCode()} className="w-full rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
                {busy ? "Sending…" : "Send verification code"}
              </button>
            </>
          ) : (
            <>
              <input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Six-digit code" className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm tracking-[0.3em] outline-none focus:border-emerald-600" />
              <div className="grid grid-cols-2 gap-2">
                <button type="button" disabled={busy || code.length !== 6} onClick={() => void verifyCode()} className="rounded-xl bg-emerald-700 px-3 py-2.5 text-sm font-semibold text-white disabled:opacity-50">{busy ? "Checking…" : "Verify email"}</button>
                <button type="button" disabled={busy} onClick={() => { setStep("email"); setCode(""); setError(""); }} className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold text-slate-700">Change email</button>
              </div>
            </>
          )}
        </div>
      )}
      {message && <p role="status" className="text-xs text-emerald-700">{message}</p>}
      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
      {!status.verified && <p className="text-[11px] leading-relaxed text-slate-500">You can skip this and keep using Kasukulu. Your phone number and PIN will continue to work as usual.</p>}
    </div>
  );
}
