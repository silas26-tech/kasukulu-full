import { Lbl, Svg, Txt } from "./DiagramParts";

const Defs = ({ id, color = "#0f172a" }: { id: string; color?: string }) => (
  <defs>
    <marker id={id} markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={13} markerHeight={13} orient="auto">
      <path d="M0 0 L10 5 L0 10 Z" fill={color} />
    </marker>
  </defs>
);

export function BondingDiagram() {
  return (
    <Svg label="Ionic bonding in sodium chloride and covalent bonding in water" h={350}>
      <Defs id="bd" color="#dc2626" />
      <Txt x={200} y={20} size={14}>Ionic bond: sodium chloride (electron transfer)</Txt>
      <circle cx={70} cy={80} r={36} fill="#fecaca" stroke="#b91c1c" strokeWidth={3} />
      <Txt x={70} y={78} size={15}>Na</Txt><Txt x={70} y={96} size={11} weight={500}>2, 8, 1</Txt>
      <circle cx={170} cy={80} r={42} fill="#bfdbfe" stroke="#1d4ed8" strokeWidth={3} />
      <Txt x={170} y={78} size={15}>Cl</Txt><Txt x={170} y={96} size={11} weight={500}>2, 8, 7</Txt>
      <path d="M104 62 C124 42 138 44 150 54" fill="none" stroke="#dc2626" strokeWidth={3} markerEnd="url(#bd)" />
      <Txt x={122} y={34} size={11} fill="#b91c1c">1 electron moves</Txt>
      <path d="M222 80 H250" stroke="#0f172a" strokeWidth={3} markerEnd="url(#bd)" />
      <circle cx={300} cy={80} r={28} fill="#fecaca" stroke="#b91c1c" strokeWidth={3} />
      <Txt x={300} y={78} size={14}>Na⁺</Txt><Txt x={300} y={94} size={10.5} weight={500}>2, 8</Txt>
      <circle cx={364} cy={80} r={30} fill="#bfdbfe" stroke="#1d4ed8" strokeWidth={3} />
      <Txt x={364} y={78} size={14}>Cl⁻</Txt><Txt x={364} y={94} size={10.5} weight={500}>2, 8, 8</Txt>
      <Txt x={200} y={150} size={11.5} fill="#475569" weight={500}>Metal gives electrons · non-metal gains them · opposite charges attract</Txt>
      <line x1={20} y1={170} x2={380} y2={170} stroke="#cbd5e1" strokeWidth={2} />
      <Txt x={200} y={196} size={14}>Covalent bond: water, H₂O (electron sharing)</Txt>
      <circle cx={140} cy={268} r={22} fill="#e2e8f0" stroke="#475569" strokeWidth={2.5} />
      <circle cx={260} cy={268} r={22} fill="#e2e8f0" stroke="#475569" strokeWidth={2.5} />
      <circle cx={200} cy={268} r={40} fill="#bbf7d0" fillOpacity={0.75} stroke="#15803d" strokeWidth={3} />
      <Txt x={200} y={264} size={16}>O</Txt>
      <Txt x={140} y={273} size={13}>H</Txt><Txt x={260} y={273} size={13}>H</Txt>
      {[[166, 262], [166, 276], [234, 262], [234, 276]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill="#dc2626" />)}
      <Txt x={200} y={330} size={11.5} fill="#475569" weight={500}>Each shared pair of electrons (red dots) is one covalent bond</Txt>
    </Svg>
  );
}

export function ElectrolysisCell() {
  return (
    <Svg label="An electrolysis cell" h={330}>
      {/* battery */}
      <line x1={150} y1={34} x2={150} y2={62} stroke="#0f172a" strokeWidth={3} />
      <line x1={170} y1={44} x2={170} y2={52} stroke="#0f172a" strokeWidth={8} />
      <line x1={170} y1={48} x2={250} y2={48} stroke="#0f172a" strokeWidth={2.5} />
      <line x1={150} y1={48} x2={80} y2={48} stroke="#0f172a" strokeWidth={2.5} />
      <Txt x={134} y={38} size={15} fill="#1d4ed8">−</Txt>
      <Txt x={182} y={38} size={15} fill="#b91c1c">+</Txt>
      <Txt x={212} y={28} size={12} anchor="start">Power supply</Txt>
      <path d="M80 48 V150 M250 48 V150" stroke="#0f172a" strokeWidth={2.5} fill="none" />
      {/* beaker */}
      <path d="M40 150 V290 Q40 304 54 304 H276 Q290 304 290 290 V150" fill="none" stroke="#334155" strokeWidth={3.5} />
      <path d="M42 190 H288 V290 Q288 302 276 302 H54 Q42 302 42 290 Z" fill="#e0f2fe" />
      {/* electrodes */}
      <rect x={70} y={130} width={20} height={130} fill="#64748b" stroke="#0f172a" strokeWidth={2} />
      <rect x={240} y={130} width={20} height={130} fill="#64748b" stroke="#0f172a" strokeWidth={2} />
      {/* bubbles */}
      {[[80, 200], [84, 224], [76, 244]].map(([x, y], i) => <circle key={"a" + i} cx={x} cy={y} r={4} fill="#fff" stroke="#0369a1" />)}
      {[[250, 210], [254, 232], [246, 250]].map(([x, y], i) => <circle key={"b" + i} cx={x} cy={y} r={4} fill="#fff" stroke="#0369a1" />)}
      {/* ions */}
      {[[140, 220], [170, 250], [120, 260]].map(([x, y], i) => <g key={"p" + i}><circle cx={x} cy={y} r={9} fill="#fecaca" stroke="#b91c1c" /><Txt x={x} y={y + 4} size={11}>+</Txt></g>)}
      {[[190, 210], [210, 255], [150, 245]].map(([x, y], i) => <g key={"n" + i}><circle cx={x} cy={y} r={9} fill="#bfdbfe" stroke="#1d4ed8" /><Txt x={x} y={y + 4} size={11}>−</Txt></g>)}
      <path d="M130 270 H100" stroke="#b91c1c" strokeWidth={2.5} />
      <path d="M200 270 H226" stroke="#1d4ed8" strokeWidth={2.5} />
      <Lbl x={80} y={140} tx={12} ty={112} text="Cathode (−)" anchor="start" />
      <Lbl x={250} y={140} tx={388} ty={112} text="Anode (+)" />
      <Lbl x={165} y={196} tx={388} ty={170} text="Electrolyte" />
      <Txt x={316} y={226} size={11.5} anchor="start" fill="#b91c1c">+ ions go to</Txt>
      <Txt x={316} y={240} size={11.5} anchor="start" fill="#b91c1c">the cathode</Txt>
      <Txt x={316} y={262} size={11.5} anchor="start" fill="#1d4ed8">− ions go to</Txt>
      <Txt x={316} y={276} size={11.5} anchor="start" fill="#1d4ed8">the anode</Txt>
      <Txt x={165} y={322} size={11} fill="#475569" weight={500}>Metals form at the cathode · non-metals form at the anode</Txt>
    </Svg>
  );
}

export function WaveDiagram() {
  const pts: string[] = [];
  for (let x = 0; x <= 340; x += 4) pts.push(`${40 + x},${100 - 40 * Math.sin((x / 340) * Math.PI * 4)}`);
  return (
    <Svg label="Transverse and longitudinal waves" h={330}>
      <Txt x={200} y={18} size={13}>Transverse wave</Txt>
      <line x1={40} y1={100} x2={380} y2={100} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 4" />
      <polyline points={pts.join(" ")} fill="none" stroke="#2563eb" strokeWidth={3.5} />
      <line x1={125} y1={100} x2={125} y2={60} stroke="#dc2626" strokeWidth={2.5} />
      <Txt x={132} y={82} size={11.5} anchor="start" fill="#b91c1c">amplitude</Txt>
      <line x1={125} y1={150} x2={295} y2={150} stroke="#16a34a" strokeWidth={2.5} />
      <Txt x={210} y={168} size={12} fill="#15803d">wavelength (λ)</Txt>
      <Txt x={125} y={50} size={11.5} fill="#475569" weight={500}>crest</Txt>
      <Txt x={208} y={138} size={11.5} fill="#475569" weight={500}>trough</Txt>
      <Txt x={200} y={196} size={13}>Longitudinal wave (sound)</Txt>
      {Array.from({ length: 34 }).map((_, i) => {
        const x = 40 + i * 10 + 4 * Math.sin((i / 34) * Math.PI * 8);
        return <line key={i} x1={x} y1={216} x2={x} y2={256} stroke="#0f172a" strokeWidth={2.5} />;
      })}
      <Txt x={96} y={276} size={11.5} fill="#b91c1c">compression</Txt>
      <Txt x={176} y={276} size={11.5} fill="#1d4ed8">rarefaction</Txt>
      <Txt x={200} y={304} size={11.5} fill="#475569" weight={500}>Wave speed = frequency × wavelength (v = fλ)</Txt>
    </Svg>
  );
}

export function MagnetField() {
  const loops = [1, 2, 3];
  return (
    <Svg label="Magnetic field lines around a bar magnet" h={270}>
      <Defs id="mf" />
      {loops.map((k) => (
        <g key={k}>
          <path d={`M262 135 C ${300 + k * 10} ${135 - 42 * k}, ${100 - k * 10} ${135 - 42 * k}, 138 135`} fill="none" stroke="#475569" strokeWidth={2} />
          <path d={`M262 135 C ${300 + k * 10} ${135 + 42 * k}, ${100 - k * 10} ${135 + 42 * k}, 138 135`} fill="none" stroke="#475569" strokeWidth={2} />
          <path d={`M206 ${135 - 31.5 * k} L194 ${135 - 31.5 * k - 0.001}`} stroke="#475569" strokeWidth={2} markerEnd="url(#mf)" />
          <path d={`M206 ${135 + 31.5 * k} L194 ${135 + 31.5 * k + 0.001}`} stroke="#475569" strokeWidth={2} markerEnd="url(#mf)" />
        </g>
      ))}
      <rect x={140} y={120} width={60} height={30} fill="#60a5fa" stroke="#0f172a" strokeWidth={2.5} />
      <rect x={200} y={120} width={60} height={30} fill="#f87171" stroke="#0f172a" strokeWidth={2.5} />
      <Txt x={170} y={141} size={16} fill="#fff">S</Txt>
      <Txt x={230} y={141} size={16} fill="#fff">N</Txt>
      <Txt x={200} y={258} size={12} fill="#475569" weight={500}>Field lines leave the North pole and enter the South pole.</Txt>
      <Txt x={200} y={16} size={11.5} fill="#475569" weight={500}>Lines are closest together at the poles.</Txt>
    </Svg>
  );
}

export function LeversDiagram() {
  const lever = (y: number, title: string, fx: number, lx: number, ex: number) => (
    <g>
      <Txt x={14} y={y - 52} size={12.5} anchor="start">{title}</Txt>
      <line x1={40} y1={y} x2={360} y2={y} stroke="#78350f" strokeWidth={8} strokeLinecap="round" />
      <path d={`M${fx} ${y + 4} l-14 26 h28 Z`} fill="#94a3b8" stroke="#334155" strokeWidth={2} />
      <Txt x={fx} y={y + 46} size={11.5}>Fulcrum</Txt>
      <path d={`M${lx} ${y - 4} v-34`} stroke="#b91c1c" strokeWidth={3.5} markerEnd="url(#lv)" transform={`rotate(180 ${lx} ${y - 21})`} />
      <Txt x={lx} y={y + 22} size={11.5} fill="#b91c1c">Load</Txt>
      <path d={`M${ex} ${y + 36} v-30`} stroke="#15803d" strokeWidth={3.5} markerEnd="url(#lv2)" />
      <Txt x={ex} y={y + 52} size={11.5} fill="#15803d">Effort</Txt>
    </g>
  );
  return (
    <Svg label="The three classes of lever" h={420}>
      <defs>
        <marker id="lv" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={13} markerHeight={13} orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#b91c1c" /></marker>
        <marker id="lv2" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={13} markerHeight={13} orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#15803d" /></marker>
      </defs>
      {lever(88, "Class 1: fulcrum in the middle (seesaw, scissors)", 200, 90, 320)}
      {lever(222, "Class 2: load in the middle (wheelbarrow)", 60, 200, 330)}
      {lever(356, "Class 3: effort in the middle (tweezers)", 60, 330, 200)}
    </Svg>
  );
}

export function HeatTransfer() {
  return (
    <Svg label="Conduction, convection and radiation" h={330}>
      <Defs id="ht" color="#dc2626" />
      {/* conduction */}
      <Txt x={67} y={22} size={13}>Conduction</Txt>
      <rect x={20} y={70} width={100} height={16} rx={4} fill="#94a3b8" stroke="#334155" strokeWidth={2} />
      <path d="M12 88 C0 70 20 66 14 54 C30 66 28 80 12 88 Z" fill="#f97316" stroke="#c2410c" strokeWidth={1.5} />
      <path d="M44 62 H100" stroke="#dc2626" strokeWidth={3} markerEnd="url(#ht)" />
      <Txt x={67} y={118} size={11.5} fill="#475569" weight={500}>Heat travels along</Txt>
      <Txt x={67} y={133} size={11.5} fill="#475569" weight={500}>a solid (metal rod)</Txt>
      {/* convection */}
      <Txt x={200} y={22} size={13}>Convection</Txt>
      <path d="M150 50 V150 Q150 160 160 160 H240 Q250 160 250 150 V50" fill="none" stroke="#334155" strokeWidth={3} />
      <path d="M152 70 H248 V150 Q248 158 240 158 H160 Q152 158 152 150 Z" fill="#e0f2fe" />
      <path d="M200 140 V90 C200 70 230 70 230 90 V140" fill="none" stroke="#dc2626" strokeWidth={3} markerEnd="url(#ht)" />
      <path d="M170 90 V140" stroke="#2563eb" strokeWidth={3} />
      <path d="M178 140 L170 150 L162 140" fill="none" stroke="#2563eb" strokeWidth={3} />
      <path d="M205 176 q-8 -10 0 -18 q8 8 0 18 Z M230 176 q-8 -10 0 -18 q8 8 0 18 Z M180 176 q-8 -10 0 -18 q8 8 0 18 Z" fill="#f97316" />
      <Txt x={200} y={196} size={11.5} fill="#475569" weight={500}>Warm liquid or air rises,</Txt>
      <Txt x={200} y={211} size={11.5} fill="#475569" weight={500}>cool liquid or air sinks</Txt>
      {/* radiation */}
      <Txt x={335} y={22} size={13}>Radiation</Txt>
      <circle cx={300} cy={80} r={22} fill="#fde047" stroke="#f59e0b" strokeWidth={3} />
      <path d="M322 90 q10 8 20 0 t20 0 M326 102 q10 8 20 0 t20 0 M324 114 q10 8 20 0 t20 0" fill="none" stroke="#dc2626" strokeWidth={2.5} />
      <rect x={350} y={130} width={24} height={44} rx={8} fill="#fcd9b6" stroke="#b45309" strokeWidth={2} />
      <Txt x={335} y={196} size={11.5} fill="#475569" weight={500}>Heat travels as waves</Txt>
      <Txt x={335} y={211} size={11.5} fill="#475569" weight={500}>through empty space</Txt>
      <rect x={14} y={240} width={372} height={76} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
      <Txt x={24} y={262} size={12} anchor="start">Conduction: needs particles touching (solids)</Txt>
      <Txt x={24} y={282} size={12} anchor="start">Convection: needs particles that can flow (fluids)</Txt>
      <Txt x={24} y={302} size={12} anchor="start">Radiation: needs no particles (even a vacuum)</Txt>
    </Svg>
  );
}

export function ReliefRainfall() {
  return (
    <Svg label="Relief rainfall" h={310}>
      <Defs id="rr" />
      <rect width={400} height={310} fill="#e0f2fe" />
      <rect y={236} width={110} height={74} fill="#38bdf8" />
      <path d="M110 236 L250 90 L400 236 L400 310 L110 310 Z" fill="#86efac" stroke="#166534" strokeWidth={2.5} />
      <path d="M110 236 L250 90 L370 210" fill="none" stroke="#166534" strokeWidth={0} />
      <path d="M30 210 C80 190 130 170 190 112" fill="none" stroke="#0f172a" strokeWidth={3.5} markerEnd="url(#rr)" />
      <path d="M190 112 L250 90" stroke="none" />
      <g fill="#f8fafc" stroke="#94a3b8" strokeWidth={2}>
        <ellipse cx={226} cy={60} rx={34} ry={16} />
        <ellipse cx={206} cy={54} rx={20} ry={14} />
      </g>
      {[[196, 90], [210, 96], [224, 90]].map(([x, y], i) => <line key={i} x1={x} y1={y} x2={x - 4} y2={y + 16} stroke="#0369a1" strokeWidth={3} strokeLinecap="round" />)}
      <path d="M262 100 C300 120 330 150 350 190" fill="none" stroke="#dc2626" strokeWidth={3} strokeDasharray="6 5" markerEnd="url(#rr)" />
      <Txt x={55} y={270} size={13} fill="#0c4a6e">Sea</Txt>
      <Txt x={8} y={226} size={11.5} anchor="start">Warm, moist wind</Txt>
      <Txt x={8} y={24} size={11.5} anchor="start">Air cools and condenses</Txt>
      <Txt x={8} y={60} size={12} anchor="start" fill="#075985">Rain falls on the</Txt>
      <Txt x={8} y={76} size={12} anchor="start" fill="#075985">windward side</Txt>
      <Txt x={392} y={120} size={11.5} anchor="end" fill="#b91c1c">Dry air sinks</Txt>
      <Txt x={388} y={266} size={12} anchor="end" fill="#14532d">Leeward side:</Txt>
      <Txt x={388} y={282} size={12} anchor="end" fill="#14532d">dry (rain shadow)</Txt>
    </Svg>
  );
}
