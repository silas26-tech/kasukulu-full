import { useEffect, useState } from "react";
import { diagramsFor } from "../data/diagramLibrary";

/** Shows ready-made diagrams that match what the current lesson section is about. Tap to enlarge. */
export function LessonDiagrams({
  text,
  subjectHint,
  onAsk,
}: {
  text: string;
  subjectHint: string;
  onAsk?: (question: string) => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const list = diagramsFor(text, subjectHint, 2);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (list.length === 0) return null;
  const big = list.find((d) => d.id === open) ?? null;

  return (
    <div className="space-y-3">
      {list.map((d) => (
        <figure key={d.id} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => setOpen(d.id)}
            className="block w-full cursor-zoom-in"
            aria-label={`Enlarge diagram: ${d.title}`}
          >
            {d.render()}
          </button>
          <figcaption className="px-3.5 py-2.5 bg-slate-50 border-t border-slate-200 space-y-1.5">
            <div className="text-xs font-bold text-slate-900">{d.title}</div>
            <p className="text-xs text-slate-600 leading-relaxed">{d.caption}</p>
            <div className="flex flex-wrap gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => setOpen(d.id)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px] font-semibold text-slate-700 min-h-[36px] cursor-pointer"
              >
                Tap to enlarge
              </button>
              {onAsk && (
                <button
                  type="button"
                  onClick={() => onAsk(`Please explain this diagram step by step as if I am looking at it: ${d.title}. ${d.caption}`)}
                  className="px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-[11px] font-semibold text-emerald-800 min-h-[36px] cursor-pointer"
                >
                  Explain this diagram
                </button>
              )}
            </div>
          </figcaption>
        </figure>
      ))}

      {big && (
        <div
          className="fixed inset-0 z-[80] bg-black/80 flex flex-col items-center justify-center p-3"
          role="dialog"
          aria-modal="true"
          aria-label={big.title}
          onClick={() => setOpen(null)}
        >
          <div className="w-full max-w-2xl max-h-[85vh] overflow-auto rounded-2xl bg-white" onClick={(e) => e.stopPropagation()}>
            {big.render()}
          </div>
          <button
            type="button"
            onClick={() => setOpen(null)}
            className="mt-3 px-5 py-2.5 rounded-xl bg-white text-slate-900 text-sm font-semibold min-h-[44px] cursor-pointer"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
