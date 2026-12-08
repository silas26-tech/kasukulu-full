import { useEffect, useState } from "react";
import { Check, Copy, MessageCircle, Share2, UserPlus, X } from "lucide-react";
import { copyText, whatsappShareUrl } from "../utils/challenge";

export const OPEN_INVITE_EVENT = "kasukulu:open-invite";

/** Lets a learner invite friends. Opens on the "kasukulu:open-invite" event. */
export function InviteFriendsModal({ suppress = false }: { suppress?: boolean }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const openIt = () => {
      setCopied(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_INVITE_EVENT, openIt);
    return () => window.removeEventListener(OPEN_INVITE_EVENT, openIt);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open || suppress) return null;

  const link = window.location.origin;
  const message = `Hi! I am studying for my ECZ exams on Kasukulu. You get lessons, past papers, quizzes and an AI tutor that talks to you. Try it here: ${link}`;
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  const copy = async () => {
    const ok = await copyText(message);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 2500);
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title: "Kasukulu", text: message, url: link });
    } catch {
      // the learner closed the share sheet
    }
  };

  return (
    <div className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center" role="dialog" aria-label="Invite a friend">
      <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute inset-0 bg-slate-900/60" />
      <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-emerald-700" /> Invite a friend
          </h2>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm text-slate-700">Studying with friends helps you keep going. Send them this message:</p>
        <p className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-sm text-slate-800 break-words">{message}</p>
        <div className="space-y-2">
          <a
            href={whatsappShareUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" /> Send on WhatsApp
          </a>
          {canShare && (
            <button
              type="button"
              onClick={nativeShare}
              className="w-full py-3 rounded-xl border border-slate-300 text-slate-800 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Share2 className="w-4 h-4" /> Share another way
            </button>
          )}
          <button
            type="button"
            onClick={copy}
            className="w-full py-3 rounded-xl border border-slate-300 text-slate-800 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied" : "Copy message"}
          </button>
        </div>
      </div>
    </div>
  );
}
