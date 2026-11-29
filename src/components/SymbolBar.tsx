import { useEffect, useState } from "react";
import { Calculator as CalculatorIcon } from "lucide-react";
import { insertFraction, insertIntoAnswerField, installAnswerFieldTracking } from "../utils/answerField";
import { subjectUsesCalculator } from "../data/calculatorSubjects";
import { Calculator } from "./Calculator";

const MATHS = ["÷", "×", "−", "±", "√", "π", "²", "³", "^", "⁻¹", "°", "≤", "≥", "≠", "≈", "∠", "θ", "Δ", "∞", "½", "¼", "∴", "→", "(", ")"];
const SCIENCE = ["°C", "Ω", "µ", "Δ", "λ", "ρ", "→", "⇌", "⁺", "⁻", "²", "³", "₂", "₃", "₄", "×", "÷", "±", "π", "θ", "√"];

const SCIENCE_WORDS = /physic|chemist|biolog|science/i;

interface SymbolBarProps {
  subject?: string;
  /** Show a calculator right above the answer box. Defaults to on for calculator subjects. */
  calculator?: boolean;
}

export function SymbolBar({ subject = "", calculator }: SymbolBarProps) {
  const showCalculator = calculator ?? subjectUsesCalculator(subject);
  const [calcOpen, setCalcOpen] = useState(false);
  const [tab, setTab] = useState<"maths" | "science">(SCIENCE_WORDS.test(subject) ? "science" : "maths");
  const [hint, setHint] = useState(false);

  useEffect(() => {
    installAnswerFieldTracking();
  }, []);

  const symbols = tab === "maths" ? MATHS : SCIENCE;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-2 py-1.5" role="group" aria-label="Symbols for your answer">
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
        {(["maths", "science"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setTab(t)}
            className={`shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer min-h-[36px] ${
              tab === t ? "bg-emerald-700 text-white" : "bg-white text-slate-600 border border-slate-300"
            }`}
          >
            {t === "maths" ? "Maths" : "Science"}
          </button>
        ))}
        <span className="shrink-0 w-px h-6 bg-slate-300 mx-0.5" aria-hidden="true" />
        {showCalculator && (
          <button
            type="button"
            aria-expanded={calcOpen}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setCalcOpen((v) => !v)}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-lg border text-xs font-bold cursor-pointer ${
              calcOpen
                ? "bg-emerald-700 text-white border-emerald-800"
                : "bg-white text-slate-800 border-slate-300 hover:bg-emerald-50 hover:border-emerald-500"
            }`}
          >
            <CalculatorIcon className="w-4 h-4" />
            Calculator
          </button>
        )}
        {tab === "maths" && (
          <button
            type="button"
            aria-label="Insert a division line: the whole top, a line, then the bottom"
            title="Division line: type the whole top in the first brackets, then the bottom under the line"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setHint(!insertFraction())}
            className="shrink-0 inline-flex flex-col items-center justify-center px-3 min-h-[40px] rounded-lg bg-white border border-slate-300 hover:bg-emerald-50 hover:border-emerald-500 cursor-pointer select-none leading-none"
          >
            <span className="text-[10px] font-semibold text-slate-700">top</span>
            <span className="block w-8 border-t-2 border-slate-800 my-0.5" />
            <span className="text-[10px] font-semibold text-slate-700">bottom</span>
          </button>
        )}
        {symbols.map((s) => (
          <button
            key={s}
            type="button"
            aria-label={`Insert ${s}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setHint(!insertIntoAnswerField(s))}
            className="shrink-0 min-w-[40px] min-h-[40px] px-2 rounded-lg bg-white border border-slate-300 text-base font-semibold text-slate-900 hover:bg-emerald-50 hover:border-emerald-500 cursor-pointer select-none"
          >
            {s}
          </button>
        ))}
      </div>
      {showCalculator && calcOpen && (
        <div className="mt-2" onMouseDown={(e) => { if ((e.target as HTMLElement).closest("button") === null) e.preventDefault(); }}>
          <Calculator compact />
        </div>
      )}
      {hint && (
        <p role="status" className="text-[11px] text-amber-800 mt-1">
          Tap inside your answer box first, then tap a symbol.
        </p>
      )}
    </div>
  );
}
