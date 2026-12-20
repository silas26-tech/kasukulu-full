import { useCallback, useEffect, useState } from "react";
import { collection, doc, getDocs, increment, limit, orderBy, query, runTransaction, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { CheckCircle2, RefreshCw, Wallet, XCircle } from "lucide-react";
import { db } from "../firebase";
import { PRODUCTS } from "../data/payments";

interface Order {
  id: string;
  wallet: string;
  name: string;
  grade: string;
  phone: string;
  product: string;
  minutes: number;
  days: number;
  amount: number;
  reference: string;
  subjects: string[];
  status: string;
  at: Date | null;
}

export function TokenOrdersPanel() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [giftWallet, setGiftWallet] = useState("");
  const [giftMinutes, setGiftMinutes] = useState("10");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const snap = await getDocs(query(collection(db, "token_orders"), orderBy("createdAt", "desc"), limit(200)));
      setOrders(
        snap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            wallet: String(x.wallet ?? ""),
            name: String(x.name ?? ""),
            grade: String(x.grade ?? ""),
            phone: String(x.phone ?? ""),
            product: String(x.product ?? ''),
            minutes: Number(x.minutes) || 0,
            days: Number(x.days) || 0,
            amount: Number(x.amount) || 0,
            reference: String(x.reference ?? ""),
            subjects: Array.isArray(x.subjects) ? x.subjects.map((v: unknown) => String(v)).slice(0, 5) : [],
            status: String(x.status ?? "pending"),
            at: x.createdAt?.toDate ? x.createdAt.toDate() : null,
          };
        })
      );
    } catch {
      setError("Could not load. Publish the latest Firestore rules and sign in as the admin.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const approve = async (o: Order) => {
    const prod = PRODUCTS.find((p) => p.id === o.product);
    const what = prod ? `${prod.title}${o.subjects.length ? ": " + o.subjects.join(", ") : ""}` : `${o.minutes} minutes`;
    if (!window.confirm(`Confirm you received K${o.amount} (ID ${o.reference}) and switch on: ${what}?`)) return;
    try {
      await runTransaction(db, async (tx) => {
        const wRef = doc(db, "token_wallets", o.wallet);
        const snap = await tx.get(wRef);
        const cur = snap.exists() ? snap.data() : {};
        const access: Record<string, number> = { ...(cur.access ?? {}) };
        const now = Date.now();
        if (o.days > 0 && prod) {
          for (const g of prod.grants) {
            const start = Math.max(now, Number(access[g]) || 0);
            access[g] = start + o.days * 86400000;
          }
        }
        // Subject packages: each chosen subject is opened for the package length and locked to this learner.
        const subjectAccess: Record<string, number> = { ...(cur.subjectAccess ?? {}) };
        if (o.days > 0) {
          for (const sub of o.subjects) {
            const start = Math.max(now, Number(subjectAccess[sub]) || 0);
            subjectAccess[sub] = start + o.days * 86400000;
          }
        }
        tx.set(wRef, { minutes: (Number(cur.minutes) || 0) + (o.minutes || 0), access, subjectAccess, updatedAt: serverTimestamp() }, { merge: true });
        tx.update(doc(db, "token_orders", o.id), { status: "approved", decidedAt: serverTimestamp() });
      });
      setOrders((r) => r.map((x) => (x.id === o.id ? { ...x, status: "approved" } : x)));
    } catch {
      setError("Could not approve. Try again.");
    }
  };

  const reject = async (o: Order) => {
    try {
      await updateDoc(doc(db, "token_orders", o.id), { status: "rejected", decidedAt: serverTimestamp() });
      setOrders((r) => r.map((x) => (x.id === o.id ? { ...x, status: "rejected" } : x)));
    } catch {
      setError("Could not reject. Try again.");
    }
  };

  const gift = async () => {
    const mins = Math.floor(Number(giftMinutes));
    if (!giftWallet.trim() || !(mins > 0 && mins <= 600)) return setError("Enter a wallet ID and minutes between 1 and 600.");
    try {
      await setDoc(doc(db, "token_wallets", giftWallet.trim()), { minutes: increment(mins), updatedAt: serverTimestamp() }, { merge: true });
      setGiftWallet("");
      setError(null);
      window.alert(`Added ${mins} minutes.`);
    } catch {
      setError("Could not add minutes.");
    }
  };

  const pending = orders.filter((o) => o.status === "pending");
  const shown = showAll ? orders : pending;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 inline-flex items-center gap-2">
            <Wallet className="w-5 h-5 text-violet-700" /> Package payments
          </h2>
          <p className="text-xs text-slate-600">{pending.length} waiting. Match each payment by phone number, amount and time in your mobile money messages before approving.</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-700 inline-flex items-center gap-1.5 cursor-pointer">
            <input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} /> Show all
          </label>
          <button type="button" onClick={() => void load()} disabled={loading} className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer">
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>
      </div>
      {error && <p className="text-sm text-red-700">{error}</p>}
      {!error && !loading && shown.length === 0 && <p className="text-sm text-slate-600">No payments waiting.</p>}
      <ul className="space-y-3">
        {shown.map((o) => (
          <li key={o.id} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span className="font-semibold text-slate-900">{o.name || "Learner"} · {o.grade}</span>
              <span>{o.at ? o.at.toLocaleString() : ""}</span>
            </div>
            <p className="text-sm text-slate-900">
              <b>K{o.amount}</b> for {PRODUCTS.find((p) => p.id === o.product)?.title ?? `${o.minutes} minutes`}{o.subjects.length ? `: ${o.subjects.join(", ")}` : ""} · Paid from <b>{o.phone}</b> · ID <b>{o.reference}</b>
            </p>
            <p className="text-[11px] text-slate-500 break-all">Wallet: {o.wallet}</p>
            {o.status === "pending" ? (
              <div className="flex gap-2">
                <button type="button" onClick={() => void approve(o)} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Approve and switch on
                </button>
                <button type="button" onClick={() => void reject(o)} className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
                  <XCircle className="w-3.5 h-3.5" /> Reject
                </button>
              </div>
            ) : (
              <p className={`text-xs font-semibold ${o.status === "approved" ? "text-emerald-700" : "text-red-700"}`}>{o.status}</p>
            )}
          </li>
        ))}
      </ul>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
        <p className="text-sm font-bold text-slate-900">Give free minutes (for example to a tester)</p>
        <div className="flex flex-wrap gap-2">
          <input value={giftWallet} onChange={(e) => setGiftWallet(e.target.value)} placeholder="Wallet ID" className="flex-1 min-w-[10rem] rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900" />
          <input value={giftMinutes} onChange={(e) => setGiftMinutes(e.target.value)} inputMode="numeric" className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900" />
          <button type="button" onClick={() => void gift()} className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer">
            Add
          </button>
        </div>
      </div>
    </section>
  );
}
