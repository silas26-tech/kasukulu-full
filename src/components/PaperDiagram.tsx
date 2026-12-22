import React from "react";
import type { PaperQuestion } from "../data/realPaperQuestions";

function DiagramSketch({ description }: { description: string }) {
  const d = description.toLowerCase();
  const common = { fill: "none", stroke: "#334155", strokeWidth: 2.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (/venn|overlapping circles/.test(d)) return <svg viewBox="0 0 360 210" role="img" aria-label="Schematic Venn diagram" className="w-full h-auto max-h-56"><rect x="20" y="12" width="320" height="184" rx="8" {...common}/><circle cx="135" cy="82" r="63" {...common}/><circle cx="225" cy="82" r="63" {...common}/><circle cx="180" cy="137" r="55" {...common}/><g fill="#0f766e" fontSize="14" fontWeight="700"><text x="85" y="27">A / P</text><text x="266" y="27">B / Q</text><text x="185" y="198">C / R</text></g></svg>;
  if (/speed.?time|speed \(m\/s\)/.test(d)) return <svg viewBox="0 0 360 210" role="img" aria-label="Schematic speed-time graph" className="w-full h-auto max-h-56"><path d="M48 15 V174 H340" {...common}/><path d="M48 174 L104 55 L278 55 L326 174" fill="none" stroke="#0f766e" strokeWidth="4" strokeLinejoin="round"/><g fill="#334155" fontSize="12"><text x="12" y="22">Speed</text><text x="300" y="198">Time</text><text x="34" y="188">0</text></g></svg>;
  if (/parabola|quadratic/.test(d)) return <svg viewBox="0 0 360 210" role="img" aria-label="Schematic parabola graph" className="w-full h-auto max-h-56"><path d="M25 112 H340 M180 12 V194" {...common}/><path d="M65 30 Q180 235 300 30" fill="none" stroke="#0f766e" strokeWidth="4"/><g fill="#334155" fontSize="12"><text x="345" y="116">x</text><text x="188" y="16">y</text><text x="185" y="128">O</text></g></svg>;
  if (/flow ?chart|flowchart/.test(d)) return <svg viewBox="0 0 360 230" role="img" aria-label="Schematic flowchart" className="w-full h-auto max-h-56"><g {...common}><rect x="135" y="8" width="90" height="28" rx="14"/><path d="M180 36 V58 M180 92 V112 M180 148 V168 M180 202 V214"/><path d="M180 58 L225 75 L180 92 L135 75 Z"/><rect x="120" y="112" width="120" height="36" rx="3"/><rect x="120" y="168" width="120" height="34" rx="3"/></g><g fill="#0f766e" fontSize="12" textAnchor="middle"><text x="180" y="27">Start</text><text x="180" y="79">Decision</text><text x="180" y="134">Instruction</text><text x="180" y="190">Output</text></g></svg>;
  if (/circle|sector|tangent|circumference/.test(d)) return <svg viewBox="0 0 360 210" role="img" aria-label="Schematic circle geometry" className="w-full h-auto max-h-56"><circle cx="180" cy="105" r="78" {...common}/><path d="M180 105 L180 27 M180 105 L247 144 M180 105 L102 144" {...common}/><circle cx="180" cy="105" r="3" fill="#0f766e"/><g fill="#0f766e" fontSize="13" fontWeight="700"><text x="190" y="102">O</text><text x="170" y="19">A</text><text x="253" y="151">B</text><text x="85" y="151">C</text></g></svg>;
  if (/triangle|pyramid|frustum|cone/.test(d)) return <svg viewBox="0 0 360 210" role="img" aria-label="Schematic geometry figure" className="w-full h-auto max-h-56"><path d="M65 172 L180 24 L300 172 Z" {...common}/><path d="M180 24 V172 M65 172 H300" stroke="#0f766e" strokeWidth="2" strokeDasharray="5 4" fill="none"/><g fill="#0f766e" fontSize="13" fontWeight="700"><text x="48" y="188">A</text><text x="177" y="17">B</text><text x="304" y="188">C</text></g></svg>;
  if (/x-y axes|coordinate|graph paper|grid|unshaded region|inequalit/.test(d)) return <svg viewBox="0 0 360 210" role="img" aria-label="Schematic coordinate axes" className="w-full h-auto max-h-56"><path d="M28 105 H340 M180 12 V194" {...common}/><path d="M75 164 L290 35" stroke="#0f766e" strokeWidth="3" fill="none"/><g fill="#334155" fontSize="12"><text x="344" y="109">x</text><text x="188" y="16">y</text><text x="187" y="119">O</text></g></svg>;
  return <svg viewBox="0 0 360 150" role="img" aria-label="Diagram description supplied for this question" className="w-full h-auto max-h-40"><rect x="8" y="8" width="344" height="134" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2"/><path d="M48 112 L110 40 L174 112 Z M195 112 L250 40 L315 112" stroke="#0f766e" strokeWidth="3" fill="none" strokeLinejoin="round"/></svg>;
}

export function PaperDiagram({ question }: { question: PaperQuestion }) {
  if (!question.diagram?.trim()) return null;
  return (
    <figure className="my-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <figcaption className="text-xs font-bold text-slate-800">Question diagram</figcaption>
        <span className="rounded-full bg-amber-100 px-2 py-1 text-[10px] font-semibold text-amber-900">Schematic reconstruction · not to scale</span>
      </div>
      <div className="px-3 pt-3"><DiagramSketch description={question.diagram} /></div>
      <div className="px-3 pb-3">
        <p className="text-xs font-semibold text-slate-700">What the paper describes</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">{question.diagram}</p>
        <p className="mt-2 text-[11px] leading-relaxed text-amber-800">Use the labels, measurements and exact positions printed in the original ECZ paper. This teaching sketch is a visual aid, not a replacement for the source diagram.</p>
      </div>
    </figure>
  );
}
