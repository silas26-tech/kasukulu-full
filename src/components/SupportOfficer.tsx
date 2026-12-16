import { useEffect, useRef, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { CheckCircle2, HelpCircle, Send, X } from "lucide-react";
import { db } from "../firebase";

interface Msg {
  role: "learner" | "officer";
  text: string;
  needsHuman?: boolean;
  question?: string;
}

interface SupportOfficerProps {
  name: string;
  grade: string;
}

const STARTERS = ["How do I continue where I stopped?", "Why is the tutor busy?", "How do I install Kasukulu?"];

export function SupportOfficer({ name, grade }: SupportOfficerProps) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "officer", text: "Hi! I am the Kasukulu help officer. Ask me how to use the app. For school questions, use your subject tutor." },
  ]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [contact, setContact] = useState("");
  const [sentFor, setSentFor] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [msgs, open]);

  useEffect(() => {
    const openIt = () => setOpen(true);
    window.addEventListener("kasukulu:open-help", openIt);
    return () => window.removeEventListener("kasukulu:open-help", openIt);
  }, []);

  const ask = async (q: string) => {
    const question = q.trim();
    if (question.length < 2 || busy) return;
    setText("");
    const history = msgs.slice(-4).map((m) => ({ role: m.role, text: m.text }));
    setMsgs((m) => [...m, { role: "learner", text: question }]);
    setBusy(true);
    try {
      const res = await fetch("/api/tutor/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, grade, history }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "busy");
      setMsgs((m) => [...m, { role: "officer", text: data.answer, needsHuman: Boolean(data.needsHuman), question }]);
    } catch {
      setMsgs((m) => [
        ...m,
        { role: "officer", text: "Sorry, I could not answer right now. You can send your message to the Kasukulu team.", needsHuman: true, question },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const sendToTeam = async (msg: Msg) => {
    const message = (msg.question || "").trim();
    if (!message) return;
    setBusy(true);
    try {
      await addDoc(collection(db, "support_messages"), {
        name: name.slice(0, 60),
        grade: String(grade).slice(0, 20),
        contact: contact.trim().slice(0, 120),
        message: message.slice(0, 1200),
        question: message.slice(0, 600),
        answer: msg.text.slice(0, 800),
        status: "new",
        createdAt: serverTimestamp(),
      });
      void fetch("/api/support/escalate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, grade, contact: contact.trim(), message }),
      }).catch(() => undefined);
      setSentFor(message);
    } catch {
      setMsgs((m) => [...m, { role: "officer", text: "I could not send it. Check your internet and try again." }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Help"
        className="fixed right-3 bottom-[8.25rem] md:bottom-[4.5rem] z-40 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-emerald-600 text-white text-xs font-semibold shadow-lg active:scale-95 cursor-pointer"
      >
        <HelpCircle className="w-4 h-4" />
        Help
      </button>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center" role="dialog" aria-label="Help officer">
          <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute inset-0 bg-slate-900/50" />
          <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col h-[75vh] sm:h-[34rem] max-h-[90vh]">
            <div className="flex items-center justify-between gap-3 p-4 border-b border-slate-200">
              <div>
                <h2 className="text-base font-bold text-slate-900">Kasukulu Help</h2>
                <p className="text-[11px] text-slate-500">An AI helper. It can make mistakes.</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {msgs.map((m, i) => (
                <div key={i} className={m.role === "learner" ? "flex justify-end" : "flex justify-start"}>
                  <div className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm ${m.role === "learner" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-900"}`}>
                    <p className="whitespace-pre-wrap">{m.text}</p>
                    {m.needsHuman && m.question && (
                      <div className="mt-2 space-y-2">
                        {sentFor === m.question ? (
                          <p className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 className="w-4 h-4" /> Sent. The team will read it.
                          </p>
                        ) : (
                          <>
                            <input
                              value={contact}
                              onChange={(e) => setContact(e.target.value)}
                              maxLength={120}
                              placeholder="Phone or email (optional)"
                              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                            />
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void sendToTeam(m)}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold disabled:opacity-50 cursor-pointer"
                            >
                              Send to the Kasukulu team
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {busy && <p className="text-xs text-slate-500">Thinking...</p>}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-2">
                  {STARTERS.map((s) => (
                    <button key={s} type="button" onClick={() => void ask(s)} className="px-3 py-1.5 rounded-full border border-slate-300 text-xs text-slate-700 hover:bg-slate-50 cursor-pointer">
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void ask(text);
              }}
              className="p-3 border-t border-slate-200 flex gap-2"
            >
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={600}
                placeholder="Type your question"
                className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              <button type="submit" disabled={busy || text.trim().length < 2} aria-label="Send" className="px-3 rounded-xl bg-slate-900 text-white disabled:opacity-40 cursor-pointer">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
