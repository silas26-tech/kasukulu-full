import { MessageCircle } from "lucide-react";
import { whatsappShareUrl } from "../utils/challenge";

// Kasukulu team WhatsApp number (Zambia +260). Change it here if it ever changes.
const TEAM_WHATSAPP = "260978716728";

/** A green "share on WhatsApp" button learners can tap to tell friends about Kasukulu. */
export function WhatsAppShareCard({ name }: { name?: string }) {
  const link = typeof window !== "undefined" ? window.location.origin : "";
  const first = (name ?? "").trim().split(/\s+/)[0];
  const text =
    `${first ? `Hi! ${first} here. ` : "Hi! "}I am studying for my ECZ exams on Kasukulu. ` +
    `You get lessons with diagrams, past papers, quizzes and AI tutors that talk to you, for Grade 7 to A-Level. ` +
    `Try it free: ${link}`;
  return (
    <section aria-label="Share Kasukulu on WhatsApp" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
      <div>
        <h2 className="text-base font-bold text-slate-900">Tell your friends</h2>
        <p className="text-xs text-slate-600">Studying together helps everyone keep going.</p>
      </div>
      <div className="flex flex-wrap gap-2">
      <a
        href={whatsappShareUrl(`Hello Kasukulu team, I need help with: `, TEAM_WHATSAPP)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#25D366] bg-white text-emerald-800 text-sm font-bold active:scale-95"
      >
        <MessageCircle className="w-4 h-4" />
        Chat with us
      </a>
      <a
        href={whatsappShareUrl(text)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-sm font-bold shadow-sm active:scale-95"
      >
        <MessageCircle className="w-4 h-4" />
        Share on WhatsApp
      </a>
      </div>
    </section>
  );
}
