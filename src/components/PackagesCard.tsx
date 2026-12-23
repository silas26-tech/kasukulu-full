import { useEffect, useState } from "react";
import { CheckCircle2, Clock, Package, Sparkles, X } from "lucide-react";
import { getDeviceId } from "../utils/deviceId";
import { KASUKULU_FREE_TRIAL, PAY_NETWORKS, PAY_TO_NAME, PAY_TO_NUMBER, PRODUCTS, type Product } from "../data/payments";
import { ECZ_TOPICS } from "../data/curriculum";
import { loadGce } from "../utils/gce";
import { WALLET_EVENT, activeSubjects, useWallet } from "../utils/access";
import { OPEN_STORE_EVENT } from "./PaywallGate";

const ORDERS_KEY = "kasukulu_token_orders_v1";
const STORE_CLOSED_EVENT = "kasukulu:store-closed";

interface OrderRef {
  id: string;
  pack: string;
  amount: number;
  at: string;
}

function loadOrders(): OrderRef[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.slice(-10) : [];
  } catch {
    return [];
  }
}

const dateLabel = (ms: number) => new Date(ms).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

/** Lives once in App. Opens the packages window from anywhere (Home, a locked page, or when free time runs out). */
export function StoreHost({ name, grade }: { name: string; grade: string }) {
  const [open, setOpen] = useState(false);
  const [initial, setInitial] = useState<string | null>(null);
  useEffect(() => {
    const openIt = (e: Event) => {
      const d = (e as CustomEvent<{ product?: string } | undefined>).detail;
      setInitial(d?.product ?? null);
      setOpen(true);
    };
    window.addEventListener(OPEN_STORE_EVENT, openIt);
    return () => window.removeEventListener(OPEN_STORE_EVENT, openIt);
  }, []);
  if (!open) return null;
  return (
    <StoreModal
      wallet={getDeviceId()}
      name={name}
      grade={grade}
      initialProduct={initial}
      onClose={() => {
        setOpen(false);
        window.dispatchEvent(new Event(STORE_CLOSED_EVENT));
      }}
    />
  );
}

export function PackagesCard({ name: _name, grade: _grade }: { name: string; grade: string }) {
  const { wallet, refresh } = useWallet();
  const [orders, setOrders] = useState<(OrderRef & { status: string })[]>([]);

  const loadStatuses = async () => {
    try {
      const response = await fetch("/api/me/orders", { cache: "no-store" });
      if (!response.ok) throw new Error("status unavailable");
      const body = await response.json();
      const statuses = new Map<string, string>((body.orders ?? []).map((o: { id: string; status: string }) => [o.id, o.status]));
      setOrders(loadOrders().map((o) => ({ ...o, status: statuses.get(o.id) ?? "pending" })).reverse());
    } catch {
      setOrders(loadOrders().map((o) => ({ ...o, status: "status unavailable" })).reverse());
    }
  };

  useEffect(() => {
    void loadStatuses();
    const again = () => void loadStatuses();
    window.addEventListener(STORE_CLOSED_EVENT, again);
    return () => window.removeEventListener(STORE_CLOSED_EVENT, again);
  }, []);

  const now = Date.now();
  const mySubjects = Object.entries(wallet?.subjects ?? {}).filter(([, until]) => until > now);
  const active: string[] = mySubjects.map(([n, until]) => `${n} until ${dateLabel(until)}`);
  const waiting = orders.filter((o) => o.status === "pending").length;

  return (
    <section aria-label="Packages" className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 inline-flex items-center gap-2">
            <Package className="w-4 h-4 text-emerald-600" /> Packages
          </h2>
          <p className="text-xs text-slate-600">Monthly packages. Choose your subjects and pay by mobile money.</p>
        </div>
        <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_STORE_EVENT))} className="shrink-0 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer">
          See packages
        </button>
      </div>
      {KASUKULU_FREE_TRIAL && (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-900">
          Kasukulu is currently in its free trial. All learners can use all available features and subjects at no charge. Paid packages will begin when schools reopen; no payment is needed now.
        </p>
      )}
      {active.length > 0 && <p className="text-xs font-semibold text-slate-700">Your subjects</p>}
      {active.length > 0 && (
        <ul className="text-xs text-emerald-800 space-y-0.5">
          {active.map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5 mr-3">
              <CheckCircle2 className="w-3.5 h-3.5" /> {t}
            </li>
          ))}
        </ul>
      )}
      {waiting > 0 && (
        <p className="text-xs rounded-lg bg-amber-50 border border-amber-200 text-amber-900 p-2.5 inline-flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" /> {waiting} payment waiting to be checked. This can take a few hours.
        </p>
      )}
      {orders.some((o) => o.status === "rejected") && (
        <p className="text-xs rounded-lg bg-red-50 border border-red-200 text-red-800 p-2.5">
          A payment could not be matched. Check the phone number and amount and send it again, or message us on WhatsApp.
        </p>
      )}
      <button
        type="button"
        onClick={() => {
          refresh();
          window.dispatchEvent(new Event(WALLET_EVENT));
          void loadStatuses();
        }}
        className="text-xs text-slate-500 underline cursor-pointer"
      >
        Refresh my packages
      </button>
    </section>
  );
}

function StoreModal({ wallet, name, grade, initialProduct, onClose }: { wallet: string; name: string; grade: string; initialProduct?: string | null; onClose: () => void }) {
  const { wallet: w } = useWallet();
  const initialTrack: Product["track"] = loadGce().enabled ? "gce" : grade === "A-Level" ? "alevel" : /^Grade [1-7]$/.test(grade) ? "primary" : "secondary";
  const [pick, setPick] = useState<Product | null>(() => {
    const want = PRODUCTS.find((p) => p.id === initialProduct);
    return want && want.track === initialTrack ? want : null;
  });
  const [chosen, setChosen] = useState<string[]>([]);
  const [phone, setPhone] = useState("");
  const [reference, setReference] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const isALevel = grade === "A-Level";
  const isGce = loadGce().enabled;
  const packageTrack: Product["track"] = isGce ? "gce" : isALevel ? "alevel" : /^Grade [1-7]$/.test(grade) ? "primary" : "secondary";
  const subjects = Array.from(new Set(ECZ_TOPICS.filter((t) => t.grade === grade).map((t) => t.subject))).sort();
  const owned = new Set(activeSubjects(w));
  const takesAll = !!pick && pick.subjects === 0 && pick.track !== "alevel";
  const needed = !pick ? 0 : pick.subjects === 0 ? (pick.track === "alevel" ? 4 : subjects.length) : pick.subjects;
  const finalChosen = takesAll ? subjects : chosen;
  const ready = !!pick && pick.track === packageTrack && (takesAll ? subjects.length > 0 : chosen.length === needed);

  const choosePack = (p: Product) => {
    setPick(p);
    const required = p.subjects === 0 ? (p.track === "alevel" ? 4 : subjects.length) : p.subjects;
    setChosen((c) => c.slice(0, required));
    setError(null);
  };
  const toggle = (s: string) => {
    if (!pick || owned.has(s)) return;
    setChosen((c) => (c.includes(s) ? c.filter((x) => x !== s) : c.length >= needed ? c : [...c, s]));
  };

  const submit = async () => {
    if (!pick || !ready) return;
    // The transaction ID is optional. We find the payment by phone number, amount and time.
    const ref = reference.trim().length >= 4 ? reference.trim() : "no-id";
    const ph = phone.trim();
    if (ph.replace(/\D/g, "").length < 9) return setError("Enter the phone number you paid from.");
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.slice(0, 60),
          grade: String(grade).slice(0, 20),
          phone: ph.slice(0, 20),
          product: pick.id,
          subjects: finalChosen,
          reference: ref.slice(0, 40),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.id) throw new Error(result.error || "Could not submit order.");
      try {
        const prev = loadOrders();
        prev.push({ id: result.id, pack: pick.title, amount: pick.amount, at: new Date().toISOString() });
        localStorage.setItem(ORDERS_KEY, JSON.stringify(prev.slice(-10)));
      } catch {
        // ignore
      }
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send. Check your internet and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center" role="dialog" aria-label="Kasukulu packages">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-slate-900/50" />
      <div className="relative w-full sm:max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[94vh] overflow-y-auto p-5 sm:p-7 space-y-5">
        <div className="flex items-center justify-between">
          <div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700">Learn it. Practise it. Own it.</p><h3 className="text-xl font-extrabold text-slate-950">Choose your Kasukulu package</h3><p className="mt-1 text-xs text-slate-500">Simple monthly access, made for your learning level.</p></div>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        {done ? (
          <div className="space-y-3 text-sm text-slate-800">
            <p className="inline-flex items-center gap-2 font-semibold text-emerald-700">
              <CheckCircle2 className="w-5 h-5" /> Payment details sent.
            </p>
            <p>We will check your payment and switch on: <b>{finalChosen.join(", ")}</b>. This can take a few hours. Then tap "Refresh my packages" on Home.</p>
            <button type="button" onClick={onClose} className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">
              OK
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Step 1 · choose your package</p><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-800">30-day access</span></div>
              <div className="grid gap-2 sm:grid-cols-2">
                {PRODUCTS.filter((p) => p.track === packageTrack).map((p) => {
                  const selected = pick?.id === p.id;
                  const featured = p.subjects === 0;
                  return (
                    <button key={p.id} type="button" aria-pressed={selected} onClick={() => choosePack(p)} className={`group relative min-h-[132px] rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${selected ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-600/15 shadow-sm" : featured ? "border-emerald-200 bg-gradient-to-br from-emerald-50 to-white hover:border-emerald-400" : "border-slate-200 bg-white hover:border-emerald-300"}`}>
                      {featured && <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-white"><Sparkles className="h-3 w-3" /> Full access</span>}
                      <span className="block pr-20 text-sm font-extrabold text-slate-900">{p.title}</span>
                      <span className="mt-0.5 block text-[11px] font-semibold text-emerald-800">{p.subjects === 0 ? `${p.track === "alevel" ? 4 : subjects.length} ${p.track === "alevel" || subjects.length !== 1 ? "subjects" : "subject"}` : `${p.subjects} ${p.subjects === 1 ? "subject" : "subjects"}`}</span>
                      <span className="mt-2 block text-xs leading-relaxed text-slate-600">{p.desc}</span>
                      <span className="mt-3 flex items-baseline gap-1"><strong className="text-2xl font-extrabold tracking-tight text-slate-950">K{p.amount}</strong><span className="text-[10px] font-medium text-slate-500">/ month</span></span>
                      {selected && <CheckCircle2 className="absolute bottom-4 right-4 h-5 w-5 text-emerald-700" />}
                    </button>
                  );
                })}
              </div>
            </div>            {pick && !takesAll && (
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Step 2: choose your {needed === 1 ? "subject" : `${needed} subjects`} ({chosen.length} of {needed})
                </p>
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2">
                  Your choice is locked when you pay. You cannot change these subjects until the package ends.
                </p>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((s) => {
                    const on = chosen.includes(s);
                    const mine = owned.has(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        disabled={mine}
                        aria-pressed={on}
                        onClick={() => toggle(s)}
                        className={`px-3 py-2 rounded-full border text-xs font-semibold cursor-pointer ${on ? "bg-emerald-600 text-white border-emerald-600" : mine ? "bg-slate-100 text-slate-400 border-slate-200" : "bg-white text-slate-800 border-slate-300"}`}
                      >
                        {s}
                        {mine ? " (yours)" : ""}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {takesAll && pick && (
              <p className="rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs p-3">
                {pick.title} opens all {subjects.length} subjects for {grade}: {subjects.join(", ")}.
              </p>
            )}
            {KASUKULU_FREE_TRIAL && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <p className="font-bold">Everything is free during the Kasukulu trial.</p>
                <p className="mt-1 text-xs">You do not need to select a paid package or send mobile money. Explore all subjects and features now.</p>
              </div>
            )}
            {!KASUKULU_FREE_TRIAL && ready && pick && (
              <div className="space-y-3 rounded-xl bg-slate-50 border border-slate-200 p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{takesAll ? "Step 2: pay" : "Step 3: pay"}</p>
                <ol className="text-sm text-slate-800 space-y-1.5 list-decimal pl-5">
                  <li>
                    Send <b>K{pick.amount}</b> for {pick.title} by {PAY_NETWORKS} to <b>{PAY_TO_NUMBER}</b>. The name will show as <b>{PAY_TO_NAME}</b>.
                  </li>
                  <li>Type the phone number you paid from below and tap the green button. You do not need to copy anything.</li>
                </ol>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" maxLength={20} placeholder="Phone number you paid from" className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900" />
                <input value={reference} onChange={(e) => setReference(e.target.value)} maxLength={40} placeholder="Transaction ID (optional, helps us find it faster)" className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900" />
                {error && <p className="text-xs text-red-700">{error}</p>}
                <button type="button" disabled={busy} onClick={() => void submit()} className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold shadow-sm transition-colors disabled:opacity-50 cursor-pointer">
                  {busy ? "Sending…" : `I have paid K${pick.amount}. Send.`}
                </button>
                <p className="text-[11px] text-slate-500">Only send money to the number shown here. Kasukulu will never ask for your PIN.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
