import { useCallback, useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs, limit, orderBy, query, updateDoc } from "firebase/firestore";
import { CheckCircle2, Inbox, RefreshCw, Trash2 } from "lucide-react";
import { db } from "../firebase";

interface Row {
  id: string;
  name: string;
  grade: string;
  contact: string;
  message: string;
  answer: string;
  status: string;
  at: Date | null;
}

export function SupportMessagesPanel() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDone, setShowDone] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const snap = await getDocs(query(collection(db, "support_messages"), orderBy("createdAt", "desc"), limit(100)));
      setRows(
        snap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            name: String(x.name ?? ""),
            grade: String(x.grade ?? ""),
            contact: String(x.contact ?? ""),
            message: String(x.message ?? ""),
            answer: String(x.answer ?? ""),
            status: String(x.status ?? "new"),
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

  const markDone = async (id: string) => {
    try {
      await updateDoc(doc(db, "support_messages", id), { status: "done" });
      setRows((r) => r.map((x) => (x.id === id ? { ...x, status: "done" } : x)));
    } catch {
      setError("Could not update that message.");
    }
  };

  const remove = async (id: string) => {
    try {
      await deleteDoc(doc(db, "support_messages", id));
      setRows((r) => r.filter((x) => x.id !== id));
    } catch {
      setError("Could not delete that message.");
    }
  };

  const open = rows.filter((r) => r.status !== "done");
  const shown = showDone ? rows : open;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 inline-flex items-center gap-2">
            <Inbox className="w-5 h-5 text-emerald-700" /> Messages from the help officer
          </h2>
          <p className="text-xs text-slate-600">{open.length} waiting. These are questions the officer could not answer.</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-700 inline-flex items-center gap-1.5 cursor-pointer">
            <input type="checkbox" checked={showDone} onChange={(e) => setShowDone(e.target.checked)} /> Show done
          </label>
          <button type="button" onClick={() => void load()} disabled={loading} className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer">
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>
      </div>
      {error && <p className="text-sm text-red-700">{error}</p>}
      {!error && !loading && shown.length === 0 && <p className="text-sm text-slate-600">No messages waiting.</p>}
      <ul className="space-y-3">
        {shown.map((r) => (
          <li key={r.id} className={`rounded-2xl border p-4 bg-white space-y-2 ${r.status === "done" ? "border-slate-200 opacity-70" : "border-emerald-300"}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span className="font-semibold text-slate-900">{r.name || "Learner"} · {r.grade || "grade ?"}</span>
              <span>{r.at ? r.at.toLocaleString() : ""}</span>
            </div>
            <p className="text-sm text-slate-900 whitespace-pre-wrap">{r.message}</p>
            <p className="text-xs text-slate-500">Officer said: {r.answer}</p>
            <p className="text-xs text-slate-700">Contact: {r.contact || "none given"}</p>
            <div className="flex gap-2">
              {r.status !== "done" && (
                <button type="button" onClick={() => void markDone(r.id)} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mark done
                </button>
              )}
              <button type="button" onClick={() => void remove(r.id)} className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
