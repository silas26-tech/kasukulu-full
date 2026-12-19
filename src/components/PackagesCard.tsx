import { useEffect, useState } from "react";
import { addDoc, collection, doc, getDoc, serverTimestamp } from "firebase/firestore";
import { CheckCircle2, Clock, Package, X } from "lucide-react";
import { db } from "../firebase";
import { getDeviceId } from "../utils/deviceId";
import { PAY_NETWORKS, PAY_TO_NAME, PAY_TO_NUMBER, PRODUCTS, type Product } from "../data/payments";
import { WALLET_EVENT, useWallet } from "../utils/access";
import { OPEN_STORE_EVENT } from "./PaywallGate";

const ORDERS_KEY = "kasukulu_token_orders_v1";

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

export function PackagesCard({ name, grade }: { name: string; grade: string }) {
  const { wallet, refresh } = useWallet();
  const [open, setOpen] = useState(false);
  const [orders, setOrders] = useState<(OrderRef & { status: string })[]>([]);

  const loadStatuses = async () => {
    const mine = loadOrders();
    const withStatus = await Promise.all(
      mine.map(async (o) => {
        try {
          const s = await getDoc(doc(db, "token_orders", o.id));
          return { ...o, status: s.exists() ? String(s.data().status) : "pending" };
        } catch {
          return { ...o, status: "pending" };
        }
      })
    );
    setOrders(withStatus.reverse());
  };

  useEffect(() => {
    void loadStatuses();
    const openIt = () => setOpen(true);
    window.addEventListener(OPEN_STORE_EVENT, openIt);
    return () => window.removeEventListener(OPEN_STORE_EVENT, openIt);
  }, []);

  const now = Date.now();
  const active: string[] = [];
  const a = wallet?.access ?? {};
  if ((a.all ?? 0) > now) active.push(`Everything until ${dateLabel(a.all)}`);
  if ((a.lessons ?? 0) > now) active.push(`Lessons and quizzes until ${dateLabel(a.lessons)}`);
  if ((a.papers ?? 0) > now) active.push(`Past papers and mocks until ${dateLabel(a.papers)}`);
  const waiting = orders.filter((o) => o.status === "pending").length;

  return (
    <section aria-label="Packages" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 inline-flex items-center gap-2">
            <Package className="w-4 h-4 text-violet-600" /> Packages
          </h2>
          <p className="text-xs text-slate-600">Pay by mobile money for lessons, past papers, mock exams, GCE and voice minutes.</p>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="shrink-0 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold cursor-pointer">
          See packages
        </button>
      </div>
      <p className="text-sm text-slate-800">
        <span className="font-bold">{wallet ? wallet.minutes : "…"}</span> voice minutes
      </p>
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
          A payment could not be matched. Check the transaction ID and send it again, or message us on WhatsApp.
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
      {open && (
        <StoreModal
          wallet={getDeviceId()}
          name={name}
          grade={grade}
          onClose={() => {
            setOpen(false);
            void loadStatuses();
          }}
        />
      )}
    </section>
  );
}

function StoreModal({ wallet, name, grade, onClose }: { wallet: string; name: string; grade: string; onClose: () => void }) {
  const [pick, setPick] = useState<Product | null>(null);
  const [phone, setPhone] = useState("");
  const [reference, setReference] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const submit = async () => {
    if (!pick) return;
    const ref = reference.trim();
    const ph = phone.trim();
    if (ph.replace(/\D/g, "").length < 9) return setError("Enter the phone number you paid from.");
    if (ref.length < 4) return setError("Enter the transaction ID from your payment message.");
    setBusy(true);
    setError(null);
    try {
      const created = await addDoc(collection(db, "token_orders"), {
        wallet,
        name: name.slice(0, 60),
        grade: String(grade).slice(0, 20),
        phone: ph.slice(0, 20),
        product: pick.id,
        minutes: pick.minutes,
        days: pick.days,
        amount: pick.amount,
        reference: ref.slice(0, 40),
        status: "pending",
        createdAt: serverTimestamp(),
      });
      try {
        const prev = loadOrders();
        prev.push({ id: created.id, pack: pick.title, amount: pick.amount, at: new Date().toISOString() });
        localStorage.setItem(ORDERS_KEY, JSON.stringify(prev.slice(-10)));
      } catch {
        // ignore
      }
      setDone(true);
    } catch {
      setError("Could not send. Check your internet and try again.");
    } finally {
      setBusy(false);
    }
  };

  const group = (title: string, items: Product[]) => (
    <div className="space-y-2">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{title}</p>
      {items.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={pick?.id === p.id}
          onClick={() => setPick(p)}
          className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left cursor-pointer ${pick?.id === p.id ? "border-emerald-600 bg-emerald-50" : "border-slate-200"}`}
        >
          <span>
            <span className="block font-semibold text-slate-900 text-sm">{p.title}</span>
            <span className="block text-xs text-slate-600">{p.desc}</span>
          </span>
          <span className="font-bold text-slate-900 shrink-0">K{p.amount}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center" role="dialog" aria-label="Kasukulu packages">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-slate-900/50" />
      <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] overflow-y-auto p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Kasukulu packages</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        {done ? (
          <div className="space-y-3 text-sm text-slate-800">
            <p className="inline-flex items-center gap-2 font-semibold text-emerald-700">
              <CheckCircle2 className="w-5 h-5" /> Payment details sent.
            </p>
            <p>We will check your payment and switch your package on. This can take a few hours. Then tap "Refresh my packages" on Home.</p>
            <button type="button" onClick={onClose} className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">
              OK
            </button>
          </div>
        ) : (
          <>
            {group("Study packages", PRODUCTS.filter((p) => p.days > 0))}
            {group("Voice minutes", PRODUCTS.filter((p) => p.minutes > 0))}
            {pick && (
              <div className="space-y-3 rounded-xl bg-slate-50 border border-slate-200 p-3">
                <ol className="text-sm text-slate-800 space-y-1.5 list-decimal pl-5">
                  <li>
                    Send <b>K{pick.amount}</b> by {PAY_NETWORKS} to <b>{PAY_TO_NUMBER}</b>. The name will show as <b>{PAY_TO_NAME}</b>.
                  </li>
                  <li>
                    Copy the <b>transaction ID</b> from the confirmation message.
                  </li>
                  <li>Type it below and send.</li>
                </ol>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" maxLength={20} placeholder="Phone number you paid from" className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900" />
                <input value={reference} onChange={(e) => setReference(e.target.value)} maxLength={40} placeholder="Transaction ID" className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900" />
                {error && <p className="text-xs text-red-700">{error}</p>}
                <button type="button" disabled={busy} onClick={() => void submit()} className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold disabled:opacity-50 cursor-pointer">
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
