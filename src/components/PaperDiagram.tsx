import { useId } from "react";
import type { PaperQuestion } from "../data/realPaperQuestions";

function DiagramSvg({ description }: { description: string }) {
  const diagramId = useId().replace(/:/g, "");
  const triangleMatch = description.match(/triangle\s+([A-Z])([A-Z])([A-Z])/i);
  const triangleLabels = triangleMatch ? triangleMatch.slice(1, 4).map((v) => v.toUpperCase()) : null;
  const d = description.toLowerCase();
  const base = { fill: "none", stroke: "#334155", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const label = { fill: "#0f172a", fontSize: 13, fontWeight: 600 as const };
  if (/venn|overlapping circles/.test(d)) return (
    <svg viewBox="0 0 420 250" role="img" aria-label="Three-set Venn diagram reconstruction" className="mx-auto h-auto w-full max-h-72">
      <defs><clipPath id={`${diagramId}-venn-q`}><circle cx="260" cy="96" r="76"/></clipPath><clipPath id={`${diagramId}-venn-r`}><circle cx="210" cy="157" r="68"/></clipPath><mask id={`${diagramId}-venn-out-p`}><rect width="420" height="250" fill="white"/><circle cx="160" cy="96" r="76" fill="black"/></mask></defs>
      <rect x="20" y="12" width="380" height="224" rx="7" {...base}/>
      <g clipPath={`url(#${diagramId}-venn-q)`} mask={`url(#${diagramId}-venn-out-p)`}><circle cx="210" cy="157" r="68" fill="#5eead4" fillOpacity=".8" stroke="#0f766e" strokeWidth="2"/></g>
      <circle cx="160" cy="96" r="76" {...base}/><circle cx="260" cy="96" r="76" {...base}/><circle cx="210" cy="157" r="68" {...base}/>
      <g {...label}>{/\bP\b/.test(description) ? <><text x="102" y="30">P</text><text x="294" y="30">Q</text><text x="211" y="232" textAnchor="middle">R</text></> : <><text x="102" y="30">A</text><text x="294" y="30">B</text><text x="211" y="232" textAnchor="middle">C</text></>}<text x="28" y="29">Universal set</text></g>
    </svg>
  );
  if (/bearing|north line|north arrow/.test(d)) return (
    <svg viewBox="0 0 420 270" role="img" aria-label="Bearing triangle reconstruction" className="mx-auto h-auto w-full max-h-72">
      <path d="M95 220 L95 28 M87 42 L95 26 L103 42" {...base}/><text x="108" y="34" {...label}>N</text>
      <path d="M95 220 L190 55 L315 185 Z" {...base}/><path d="M95 220 L315 185" {...base}/>
      <path d="M95 180 A40 40 0 0 1 115 185" stroke="#0f766e" strokeWidth="2" fill="none"/>
      <text x="121" y="178" {...label}>030°</text><text x="271" y="165" {...label}>40°</text>
      <text x="80" y="239" {...label}>O</text><text x="185" y="47" {...label}>A</text><text x="322" y="194" {...label}>B</text>
      <text x="185" y="225" fill="#0f766e" fontSize="12">OB = AB</text>
    </svg>
  );
  if (/speed.?time|speed \(m\/s\)/.test(d)) return (
    <svg viewBox="0 0 420 260" role="img" aria-label="Speed-time graph reconstruction" className="mx-auto h-auto w-full max-h-72">
      <path d="M58 20 V205 H390" {...base}/><path d="M58 55 H390 M58 205 V55" stroke="#cbd5e1" strokeDasharray="4 4" fill="none"/>
      <path d="M58 205 L112 75 L330 75 L370 165" fill="none" stroke="#0f766e" strokeWidth="4" strokeLinejoin="round"/>
      <path d="M112 75 V205 M330 75 V205 M58 75 H112" stroke="#94a3b8" strokeDasharray="4 4" fill="none"/>
      <g {...label}><text x="8" y="24">Speed (m/s)</text><text x="350" y="238">Time (s)</text><text x="42" y="222">0</text><text x="105" y="222">4</text><text x="319" y="222">20</text><text x="359" y="222">25</text><text x="28" y="80">9</text><text x="28" y="164">U</text></g>
    </svg>
  );
  if (/parabola|quadratic/.test(d)) return (
    <svg viewBox="0 0 420 250" role="img" aria-label="Downward-opening parabola reconstruction" className="mx-auto h-auto w-full max-h-72">
      <path d="M28 190 H395 M205 15 V230" {...base}/><path d="M65 190 Q205 -125 350 190" fill="none" stroke="#0f766e" strokeWidth="3.5"/>
      <circle cx="205" cy="27" r="3.5" fill="#0f766e"/><g {...label}><text x="398" y="194">x</text><text x="213" y="18">y</text><text x="211" y="207">O</text><text x="55" y="208">A</text><text x="348" y="208">B</text><text x="218" y="35">C</text></g>
    </svg>
  );
  if (/flow ?chart/.test(d)) return (
    <svg viewBox="0 0 420 310" role="img" aria-label="Flowchart reconstruction" className="mx-auto h-auto w-full max-h-80">
      <g {...base}><rect x="160" y="8" width="100" height="30" rx="15"/><path d="M210 38 V58"/><path d="M210 58 L270 83 L210 108 L150 83 Z"/><path d="M210 108 V127"/><rect x="145" y="127" width="130" height="38" rx="3"/><path d="M210 165 V185"/><rect x="145" y="185" width="130" height="38" rx="3"/><path d="M210 223 V245"/><rect x="160" y="245" width="100" height="30" rx="15"/></g>
      <g {...label} textAnchor="middle"><text x="210" y="28">Start</text><text x="210" y="88">Decision</text><text x="210" y="150">Input / process</text><text x="210" y="208">Output</text><text x="210" y="265">Stop</text></g>
    </svg>
  );
  if (/globe|sphere|earth|latitude|longitude|meridian/.test(d)) return (
    <svg viewBox="0 0 420 270" role="img" aria-label="Globe with latitude and longitude reconstruction" className="mx-auto h-auto w-full max-h-72">
      <ellipse cx="210" cy="135" rx="100" ry="116" {...base}/><path d="M210 19 C150 70 150 200 210 251 M210 19 C270 70 270 200 210 251 M110 135 H310" {...base}/>
      <ellipse cx="210" cy="88" rx="91" ry="25" stroke="#0f766e" strokeWidth="2" fill="none"/><ellipse cx="210" cy="188" rx="91" ry="25" stroke="#0f766e" strokeWidth="2" fill="none"/>
      <path d="M210 19 V251" stroke="#94a3b8" strokeDasharray="4 4" fill="none"/>
      <g {...label}><text x="198" y="14">N</text><text x="198" y="268">S</text><text x="315" y="91">Latitude</text><text x="315" y="188">Latitude</text><text x="320" y="138">Longitude</text></g>
    </svg>
  );
  if (/square pyramid|pyramid/.test(d)) return (
    <svg viewBox="0 0 420 270" role="img" aria-label="Square pyramid reconstruction" className="mx-auto h-auto w-full max-h-72">
      <path d="M210 28 L90 175 L210 232 L330 175 L210 118 Z M210 28 L210 232 M90 175 L330 175 M210 28 L210 175" {...base}/><path d="M150 203 L210 28" stroke="#0f766e" strokeWidth="3" fill="none"/><circle cx="150" cy="203" r="3" fill="#0f766e"/><g {...label}><text x="196" y="20">E</text><text x="75" y="187">A</text><text x="334" y="187">B</text><text x="198" y="250">C</text><text x="213" y="116">D</text><text x="132" y="218">F</text><text x="120" y="160">EF = 5 cm</text><text x="245" y="210">Base = 6 cm</text></g>
    </svg>
  );
  if (/frustum|cone/.test(d)) return (
    <svg viewBox="0 0 420 260" role="img" aria-label="Cone or frustum reconstruction" className="mx-auto h-auto w-full max-h-72">
      <ellipse cx="210" cy="65" rx="52" ry="17" {...base}/><path d="M158 65 L105 205 M262 65 L315 205" {...base}/><ellipse cx="210" cy="205" rx="105" ry="30" {...base}/><path d="M210 65 V205" stroke="#0f766e" strokeWidth="2" strokeDasharray="5 4" fill="none"/><path d="M210 65 H262 M210 205 H315" stroke="#0f766e" strokeWidth="2" fill="none"/>
      <g {...label}><text x="274" y="61">{description.match(/top[^,.;]*?radius\s*(?:of\s*)?([\d.]+)\s*cm/i)?.[1] ? `Top radius ${description.match(/top[^,.;]*?radius\s*(?:of\s*)?([\d.]+)\s*cm/i)?.[1]} cm` : "Top radius"}</text><text x="322" y="207">{description.match(/(?:base|bottom)[^,.;]*?radius\s*(?:of\s*)?([\d.]+)\s*cm/i)?.[1] ? `Base radius ${description.match(/(?:base|bottom)[^,.;]*?radius\s*(?:of\s*)?([\d.]+)\s*cm/i)?.[1]} cm` : "Base radius"}</text><text x="220" y="139">{description.match(/height\s+(?:of\s+)?([\d.]+)\s*cm/i)?.[1] ? `Height ${description.match(/height\s+(?:of\s+)?([\d.]+)\s*cm/i)?.[1]} cm` : "Height"}</text></g>
    </svg>
  );
  if (/table with|table \(/.test(d)) {
    const values = [...description.matchAll(/(?:x|y|p|q|r)\s*=\s*([^,;.]+)/gi)].map(m=>m[1].trim()).slice(0,8);
    return <svg viewBox="0 0 420 180" role="img" aria-label="Values table reconstruction" className="mx-auto h-auto w-full max-h-52"><rect x="18" y="22" width="384" height="136" rx="5" {...base}/><path d="M18 90 H402 M210 22 V158" {...base}/><g {...label}><text x="114" y="63" textAnchor="middle">Given values</text><text x="306" y="63" textAnchor="middle">Related values</text><text x="114" y="122" textAnchor="middle">{values.slice(0,3).join("   ") || "Values from question"}</text><text x="306" y="122" textAnchor="middle">{values.slice(3,6).join("   ") || "Complete as asked"}</text></g></svg>;
  }
  if (/circle|sector|tangent|circumference/.test(d)) return (
    <svg viewBox="0 0 420 260" role="img" aria-label="Circle geometry reconstruction" className="mx-auto h-auto w-full max-h-72">
      <circle cx="205" cy="130" r="96" {...base}/><path d="M205 130 L205 34 M205 130 L287 180 M205 130 L112 168 M112 168 L205 34 M112 168 L287 180" {...base}/>
      <circle cx="205" cy="130" r="3.5" fill="#0f766e"/><g {...label}><text x="215" y="127">Centre</text></g>
    </svg>
  );
  if (/rectangle/.test(d)) return (
    <svg viewBox="0 0 420 230" role="img" aria-label="Rectangle with internal division reconstruction" className="mx-auto h-auto w-full max-h-64">
      <rect x="75" y="35" width="270" height="155" {...base}/><path d="M185 35 V190" stroke="#0f766e" strokeWidth="3" fill="none"/><g {...label}><text x="61" y="31">A</text><text x="350" y="31">B</text><text x="350" y="207">C</text><text x="61" y="207">D</text><text x="174" y="27">E</text><text x="174" y="207">F</text></g>
    </svg>
  );
  if (/right.?angled triangle/.test(d)) return (
    <svg viewBox="0 0 420 240" role="img" aria-label="Right-angled triangle reconstruction" className="mx-auto h-auto w-full max-h-64">
      <path d="M105 35 V190 H330 Z" {...base}/><path d="M105 170 H125 V190" stroke="#0f766e" strokeWidth="2" fill="none"/><path d="M105 190 L330 190 L105 35" stroke="#0f766e" strokeWidth="3" fill="none"/><g {...label}><text x="88" y="30">P</text><text x="335" y="204">Q</text><text x="87" y="207">R</text><text x="270" y="175">x°</text><text x="190" y="98">{description.match(/PQ\s*=\s*([\d.]+\s*cm)/i)?.[1] || "PQ"}</text></g>
    </svg>
  );
  if (/triangle/.test(d)) return (
    <svg viewBox="0 0 420 240" role="img" aria-label="Triangle geometry reconstruction" className="mx-auto h-auto w-full max-h-64">
      <path d="M70 190 L180 35 L345 190 Z" {...base}/><path d="M180 35 V190" stroke="#0f766e" strokeWidth="2" strokeDasharray="5 4" fill="none"/>{triangleLabels && <g {...label}><text x="55" y="205">{triangleLabels[0]}</text><text x="174" y="25">{triangleLabels[1]}</text><text x="350" y="205">{triangleLabels[2]}</text></g>}
    </svg>
  );
  if (/x-y axes|coordinate|graph paper|grid|unshaded region|inequalit|curve/.test(d)) return (
    <svg viewBox="0 0 420 250" role="img" aria-label="Coordinate graph reconstruction" className="mx-auto h-auto w-full max-h-72">
      <defs><pattern id="coord-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0 H0 V20" fill="none" stroke="#e2e8f0" strokeWidth="1"/></pattern></defs><rect x="40" y="12" width="350" height="220" fill="url(#coord-grid)"/><path d="M40 122 H395 M210 12 V232" {...base}/><path d="M90 200 L330 45" stroke="#0f766e" strokeWidth="3" fill="none"/><g {...label}><text x="398" y="126">x</text><text x="218" y="15">y</text><text x="216" y="139">O</text></g>
    </svg>
  );
  if (/bearing|north/.test(d)) return <svg viewBox="0 0 420 220" role="img" aria-label="Direction diagram reconstruction" className="mx-auto h-auto w-full max-h-64"><path d="M90 190 V20 M82 35 L90 18 L98 35 M90 190 L260 75" {...base}/><g {...label}><text x="105" y="25">N</text><text x="75" y="207">O</text><text x="265" y="75">A</text></g></svg>;
  return <svg viewBox="0 0 420 180" role="img" aria-label="Schematic figure; see exact paper description" className="mx-auto h-auto w-full max-h-52"><rect x="15" y="12" width="390" height="156" rx="8" stroke="#cbd5e1" fill="#f8fafc" strokeWidth="2"/><path d="M70 140 L150 35 L240 140 Z M250 140 L300 45 L360 140" stroke="#0f766e" strokeWidth="3" fill="none"/></svg>;
}

function getDiagramTeachingNote(description: string) {
  const d = description.toLowerCase();
  if (/venn|overlapping circles/.test(d)) return "Read the labels on each circle first. A shaded overlap belongs to every set whose circles cover that region; check which circle areas are excluded before writing set notation.";
  if (/bearing|north line|north arrow/.test(d)) return "A bearing is measured clockwise from the north line at the starting point and written as a three-digit angle. Follow the direction of travel before reading the angle.";
  if (/speed.?time/.test(d)) return "On a speed-time graph, the gradient represents acceleration and the area under the graph represents distance travelled. Read the time intervals and speed values carefully.";
  if (/parabola|quadratic/.test(d)) return "Identify the axes, x-intercepts and turning point. For a downward-opening parabola, the turning point is the maximum; use the labels shown in the source question.";
  if (/flow ?chart/.test(d)) return "Follow the arrows from Start to Stop. A decision diamond branches according to its Yes/No condition; rectangles show processing and parallelograms commonly show input or output.";
  if (/globe|latitude|longitude|meridian/.test(d)) return "Latitude measures north or south of the Equator. Longitude measures east or west of the Greenwich Meridian. Check the hemisphere and direction before calculating.";
  if (/frustum|cone|pyramid/.test(d)) return "Separate the solid into its faces, edges, radii and perpendicular height. Do not confuse a slant height with a vertical height; use the exact dimensions in the paper.";
  if (/right.?angled triangle/.test(d)) return "Locate the right angle first. The hypotenuse is opposite it. For cosine, use adjacent ÷ hypotenuse, then substitute the values printed in the question.";
  if (/circle|sector|tangent|circumference/.test(d)) return "Locate the centre, radii, chords and any tangent. Apply the relevant circle theorem only after identifying which points and angles the question names.";
  if (/coordinate|x-y axes|graph paper|inequalit|unshaded region/.test(d)) return "Read the scale on both axes before plotting or interpreting points. For inequalities, use the boundary lines and the shading to decide which region satisfies all conditions.";
  if (/rectangle/.test(d)) return "Use the side labels and the internal division exactly as shown. For similar rectangles, match corresponding sides in the same orientation before forming a ratio.";
  if (/table/.test(d)) return "Read each row and column heading before using the values. Keep the given entries in their original positions and fill only the quantities requested.";
  if (/triangle/.test(d)) return "Identify the vertices and the side or angle information first. Use the exact measurements and markings in the source paper; the sketch is not a scale drawing.";
  return "Start by identifying the labels and given information in the source-paper description. The sketch helps you recognise the figure; use the original paper for exact measurements and positions.";
}

export function PaperDiagram({ question }: { question: PaperQuestion }) {
  if (!question.diagram?.trim()) return null;
  return (
    <figure className="my-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <figcaption className="text-xs font-bold text-slate-800">ECZ question diagram</figcaption>
        <span className="rounded-full bg-amber-100 px-2 py-1 text-[10px] font-semibold text-amber-900">Teaching reconstruction · schematic</span>
      </div>
      <div className="px-3 pt-3"><DiagramSvg description={question.diagram} /></div>
      <div className="px-3 pb-3">
        <p className="text-xs font-semibold text-slate-700">Source-paper description</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">{question.diagram}</p>
        <div className="mt-3 rounded-lg bg-teal-50 px-3 py-2"><p className="text-xs font-semibold text-teal-900">How to read this diagram</p><p className="mt-1 text-xs leading-relaxed text-teal-900">{getDiagramTeachingNote(question.diagram)}</p></div><p className="mt-2 text-[11px] leading-relaxed text-amber-800">This is a schematic teaching reconstruction, not a verified copy of the original ECZ figure. Use the source paper for exact labels, dimensions, angles, shading and positions.</p>
      </div>
    </figure>
  );
}
