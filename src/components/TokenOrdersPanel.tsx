import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, RefreshCw, Wallet, XCircle } from "lucide-react";
import { PRODUCTS } from "../data/payments";
import { auth } from "../firebase";

async function adminHeaders(json = false): Promise<Record<string, string>> {
  const user = auth.currentUser;
  if (!user) throw new Error("Please sign in with the approved administrator account.");
  const token = await user.getIdToken();
  return { ...(json ? { "Content-Type": "application/json" } : {}), "X-Kasukulu-Auth": token };
}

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
      const response = await fetch("/api/admin/orders", { cache: "no-store", headers: await adminHeaders() });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || "Could not load package orders.");
      setOrders((body.orders ?? []).map((x: any) => ({
        id: String(x.id), wallet: String(x.wallet ?? ""), name: String(x.name ?? ""),
        grade: String(x.grade ?? ""), phone: String(x.phone ?? ""), product: String(x.product ?? ""),
        minutes: Number(x.minutes) || 0, days: Number(x.days) || 0, amount: Number(x.amount) || 0,
        reference: String(x.reference ?? ""), subjects: Array.isArray(x.subjects) ? x.subjects.map(String).slice(0, 30) : [],
        status: String(x.status ?? "pending"), at: x.at ? new Date(x.at) : null,
      })));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load package orders. Sign in with the approved admin account.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const decide = async (o: Order, decision: "approved" | "rejected") => {
    if (decision === "approved") {
      const title = PRODUCTS.find((p) => p.id === o.product)?.title ?? "package";
      if (!window.confirm(`Confirm you received K${o.amount} (ID ${o.reference}) and activate ${title}: ${o.subjects.join(", ")}?`)) return;
    } else if (!window.confirm("Reject this payment request?")) return;
    setError(null);
    try {
      const response = await fetch(`/api/admin/orders/${encodeURIComponent(o.id)}/decision`, {
        method: "POST", headers: await adminHeaders(true), body: JSON.stringify({ decision }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || "Could not update this order.");
      setOrders((current) => current.map((item) => item.id === o.id ? { ...item, status: decision } : item));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update this order.");
    }
  };

  const gift = async () => {
    const mins = Math.floor(Number(giftMinutes));
    if (!/^[a-f0-9]{32}$/i.test(giftWallet.trim()) || !(mins > 0 && mins <= 600)) {
      setError("Enter a valid 32-character wallet ID and minutes between 1 and 600.");
      return;
    }
    try {
      const response = await fetch("/api/admin/wallet/gift", {
        method: "POST", headers: await adminHeaders(true),
        body: JSON.stringify({ wallet: giftWallet.trim(), minutes: mins }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || "Could not add minutes.");
      setGiftWallet("");
      setError(null);
      window.alert(`Added ${mins} minutes.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add minutes.");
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
                <button type="button" onClick={() => void decide(o, "approved")} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Approve and switch on
                </button>
                <button type="button" onClick={() => void decide(o, "rejected")} className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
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
          <input value={giftWallet} onChange={(e) => setGiftWallet(e.target.value)} placeholder="32-character wallet ID" className="flex-1 min-w-[10rem] rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900" />
          <input value={giftMinutes} onChange={(e) => setGiftMinutes(e.target.value)} inputMode="numeric" className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900" />
          <button type="button" onClick={() => void gift()} className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer">Add</button>
        </div>
      </div>
    </section>
  );
}
