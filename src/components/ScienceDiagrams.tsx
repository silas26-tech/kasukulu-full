import { Lbl, Svg, Txt } from "./DiagramParts";
import type * as React from "react";

export function KidneyDiagram() {
  const kidney = "M160 30 C90 30 60 100 70 160 C80 220 130 250 185 235 C200 230 205 215 190 205 C165 190 165 150 188 130 C205 115 205 100 190 85 C185 50 175 30 160 30 Z";
  return (
    <Svg label="The kidney and urinary system" h={360}>
      <path d={kidney} fill="#fca5a5" stroke="#b91c1c" strokeWidth={3} />
      <g transform="translate(36 34) scale(0.72)">
        <path d={kidney} fill="#ef4444" stroke="#991b1b" strokeWidth={2} opacity={0.85} />
      </g>
      <ellipse cx={176} cy={150} rx={16} ry={26} fill="#fde68a" stroke="#a16207" strokeWidth={2} />
      {/* renal artery and vein */}
      <path d="M260 120 L196 138" stroke="#dc2626" strokeWidth={9} strokeLinecap="round" />
      <path d="M260 164 L196 156" stroke="#2563eb" strokeWidth={9} strokeLinecap="round" />
      {/* ureter */}
      <path d="M176 176 C176 220 200 240 200 276" fill="none" stroke="#ca8a04" strokeWidth={7} strokeLinecap="round" />
      {/* bladder */}
      <path d="M170 276 H230 C236 316 214 332 200 332 C186 332 164 316 170 276 Z" fill="#fef08a" stroke="#a16207" strokeWidth={2.5} />
      <path d="M200 332 V352" stroke="#a16207" strokeWidth={6} strokeLinecap="round" />
      <Lbl x={82} y={70} tx={60} ty={16} text="Cortex" anchor="start" />
      <Lbl x={110} y={140} tx={30} ty={190} text="Medulla" />
      <Lbl x={178} y={150} tx={300} ty={206} text="Renal pelvis" anchor="start" />
      <Lbl x={250} y={124} tx={394} ty={72} text="Renal artery" />
      <Lbl x={250} y={162} tx={394} ty={110} text="Renal vein" />
      <Lbl x={190} y={240} tx={300} ty={250} text="Ureter" anchor="start" />
      <Lbl x={230} y={304} tx={300} ty={304} text="Bladder" anchor="start" />
      <Lbl x={200} y={346} tx={290} ty={346} text="Urethra" anchor="start" />
      <Txt x={8} y={326} size={11} anchor="start" fill="#475569" weight={500}>Red = blood rich in oxygen</Txt>
      <Txt x={8} y={340} size={11} anchor="start" fill="#475569" weight={500}>Blue = blood low in oxygen</Txt>
    </Svg>
  );
}

export function SkeletonDiagram() {
  const bone = { fill: "#fef3c7", stroke: "#78350f", strokeWidth: 2 };
  return (
    <Svg label="The human skeleton" h={420}>
      <circle cx={200} cy={40} r={24} {...bone} />
      <rect x={186} y={60} width={28} height={10} rx={5} {...bone} />
      {/* backbone */}
      {Array.from({ length: 13 }).map((_, i) => (
        <rect key={i} x={193} y={72 + i * 12} width={14} height={9} rx={3} {...bone} />
      ))}
      {/* clavicles and shoulders */}
      <path d="M160 86 Q200 76 240 86" fill="none" stroke="#78350f" strokeWidth={4} strokeLinecap="round" />
      {/* ribs */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} fill="none" stroke="#78350f" strokeWidth={3} strokeLinecap="round">
          <path d={`M196 ${100 + i * 14} Q150 ${104 + i * 14} ${158 + i * 3} ${136 + i * 14}`} />
          <path d={`M204 ${100 + i * 14} Q250 ${104 + i * 14} ${242 - i * 3} ${136 + i * 14}`} />
        </g>
      ))}
      <rect x={196} y={98} width={8} height={62} rx={3} {...bone} />
      {/* arms */}
      <path d="M160 88 L132 176" stroke="#78350f" strokeWidth={9} strokeLinecap="round" />
      <path d="M160 88 L132 176" stroke="#fef3c7" strokeWidth={5} strokeLinecap="round" />
      <path d="M130 180 L114 262 M138 180 L124 262" stroke="#78350f" strokeWidth={5} strokeLinecap="round" />
      <path d="M240 88 L268 176" stroke="#78350f" strokeWidth={9} strokeLinecap="round" />
      <path d="M240 88 L268 176" stroke="#fef3c7" strokeWidth={5} strokeLinecap="round" />
      <path d="M270 180 L286 262 M262 180 L276 262" stroke="#78350f" strokeWidth={5} strokeLinecap="round" />
      {/* pelvis */}
      <path d="M160 226 Q200 262 240 226 L254 250 Q200 292 146 250 Z" {...bone} />
      {/* legs */}
      <path d="M172 262 L168 340" stroke="#78350f" strokeWidth={12} strokeLinecap="round" />
      <path d="M172 262 L168 340" stroke="#fef3c7" strokeWidth={7} strokeLinecap="round" />
      <path d="M228 262 L232 340" stroke="#78350f" strokeWidth={12} strokeLinecap="round" />
      <path d="M228 262 L232 340" stroke="#fef3c7" strokeWidth={7} strokeLinecap="round" />
      <circle cx={168} cy={346} r={8} {...bone} />
      <circle cx={232} cy={346} r={8} {...bone} />
      <path d="M168 356 L166 408 M232 356 L234 408" stroke="#78350f" strokeWidth={8} strokeLinecap="round" />
      <path d="M168 356 L166 408 M232 356 L234 408" stroke="#fef3c7" strokeWidth={4} strokeLinecap="round" />
      <Lbl x={178} y={34} tx={100} ty={22} text="Skull" />
      <Lbl x={207} y={150} tx={330} ty={60} text="Backbone" anchor="start" />
      <Lbl x={246} y={120} tx={330} ty={100} text="Ribs" anchor="start" />
      <Lbl x={140} y={130} tx={70} ty={110} text="Humerus" />
      <Lbl x={118} y={230} tx={60} ty={226} text="Radius / ulna" />
      <Lbl x={200} y={238} tx={330} ty={226} text="Pelvis" anchor="start" />
      <Lbl x={230} y={300} tx={330} ty={300} text="Femur" anchor="start" />
      <Lbl x={232} y={346} tx={330} ty={346} text="Patella (knee cap)" anchor="start" />
      <Lbl x={166} y={384} tx={90} ty={384} text="Tibia" />
    </Svg>
  );
}

export function AtomDiagram() {
  const cx = 125, cy = 156;
  const shells = [34, 68, 102];
  const e = (r: number, deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
  const electrons: number[][] = [];
  [0, 180].forEach((d) => electrons.push(e(34, d + 20)));
  for (let i = 0; i < 8; i++) electrons.push(e(68, i * 45 + 10));
  electrons.push(e(102, 300));
  return (
    <Svg label="A sodium atom with shells and electrons" h={320}>
      {shells.map((r) => (
        <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4 3" />
      ))}
      <circle cx={cx} cy={cy} r={20} fill="#fca5a5" stroke="#b91c1c" strokeWidth={2.5} />
      <Txt x={cx} y={cy - 2} size={9.5} fill="#7f1d1d">11 p</Txt>
      <Txt x={cx} y={cy + 10} size={9.5} fill="#1e293b">12 n</Txt>
      {electrons.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={5.5} fill="#38bdf8" stroke="#0369a1" strokeWidth={1.5} />
      ))}
      <Lbl x={cx} y={cy - 14} tx={258} ty={36} text="Nucleus" w={400} anchor="start" />
      <Lbl x={e(34, 200)[0]} y={e(34, 200)[1]} tx={258} ty={76} text="Electron" anchor="start" />
      <Lbl x={cx + 68} y={cy} tx={258} ty={120} text="Electron shell" anchor="start" />
      <Txt x={258} y={140} size={11} anchor="start" fill="#475569" weight={500}>(energy level)</Txt>
      <Txt x={258} y={186} size={12.5} anchor="start" fill="#b91c1c">p = protons (+)</Txt>
      <Txt x={258} y={204} size={12.5} anchor="start" fill="#334155">n = neutrons (0)</Txt>
      <Txt x={258} y={222} size={12.5} anchor="start" fill="#0369a1">e = electrons (−)</Txt>
      <rect x={10} y={278} width={380} height={34} rx={8} fill="#fef3c7" stroke="#b45309" strokeWidth={1.5} />
      <Txt x={200} y={300} size={13}>Sodium: 11 protons · 11 electrons · arrangement 2, 8, 1</Txt>
    </Svg>
  );
}

export function PeriodicTable() {
  const c = 20, x0 = 28, y0 = 34;
  const colors: Record<string, string> = { alk: "#fca5a5", earth: "#fdba74", metal: "#fde68a", meta: "#99f6e4", non: "#86efac", hal: "#a5b4fc", noble: "#d8b4fe", h: "#86efac" };
  // [symbol, atomic number, group, period, type]
  const els: [string, number, number, number, string][] = [
    ["H", 1, 1, 1, "h"], ["He", 2, 18, 1, "noble"],
    ["Li", 3, 1, 2, "alk"], ["Be", 4, 2, 2, "earth"], ["B", 5, 13, 2, "meta"], ["C", 6, 14, 2, "non"], ["N", 7, 15, 2, "non"], ["O", 8, 16, 2, "non"], ["F", 9, 17, 2, "hal"], ["Ne", 10, 18, 2, "noble"],
    ["Na", 11, 1, 3, "alk"], ["Mg", 12, 2, 3, "earth"], ["Al", 13, 13, 3, "metal"], ["Si", 14, 14, 3, "meta"], ["P", 15, 15, 3, "non"], ["S", 16, 16, 3, "non"], ["Cl", 17, 17, 3, "hal"], ["Ar", 18, 18, 3, "noble"],
    ["K", 19, 1, 4, "alk"], ["Ca", 20, 2, 4, "earth"],
  ];
  const X = (g: number) => x0 + (g - 1) * c;
  const Y = (p: number) => y0 + (p - 1) * (c + 6);
  const legend: [string, string][] = [["alk", "Group 1: alkali metals"], ["earth", "Group 2: alkaline earth"], ["metal", "Other metal"], ["meta", "Metalloid"], ["non", "Non-metal"], ["hal", "Group 17: halogens"], ["noble", "Group 18: noble gases"]];
  return (
    <Svg label="The first 20 elements of the periodic table" h={300}>
      <Txt x={200} y={16} size={13}>Periodic table: the first 20 elements</Txt>
      {Array.from({ length: 18 }).map((_, i) => (
        <Txt key={i} x={X(i + 1) + c / 2} y={y0 - 5} size={8.5} fill="#475569" weight={500}>{i + 1}</Txt>
      ))}
      {[1, 2, 3, 4].map((p) => (
        <Txt key={p} x={x0 - 8} y={Y(p) + 16} size={9.5} fill="#475569" weight={500}>{p}</Txt>
      ))}
      <rect x={X(3)} y={Y(4)} width={10 * c} height={c + 4} fill="#e2e8f0" stroke="#94a3b8" />
      <Txt x={X(3) + 5 * c} y={Y(4) + 15} size={9.5} fill="#475569" weight={500}>Transition metals</Txt>
      {els.map(([s, n, g, p, t]) => (
        <g key={s}>
          <rect x={X(g)} y={Y(p)} width={c} height={c + 4} fill={colors[t]} stroke="#334155" strokeWidth={0.8} />
          <Txt x={X(g) + c / 2} y={Y(p) + 7.5} size={6} fill="#334155" weight={500}>{n}</Txt>
          <Txt x={X(g) + c / 2} y={Y(p) + 19} size={9.5}>{s}</Txt>
        </g>
      ))}
      {legend.map(([k, label], i) => (
        <g key={k}>
          <rect x={14 + (i % 2) * 190} y={178 + Math.floor(i / 2) * 22} width={14} height={14} fill={colors[k]} stroke="#334155" strokeWidth={0.8} />
          <Txt x={34 + (i % 2) * 190} y={190 + Math.floor(i / 2) * 22} size={11.5} anchor="start" weight={500}>{label}</Txt>
        </g>
      ))}
      <Txt x={200} y={284} size={11} fill="#475569" weight={500}>Groups are columns and periods are rows. Elements in a group behave alike.</Txt>
    </Svg>
  );
}

export function PhotosynthesisDiagram() {
  return (
    <Svg label="Photosynthesis in a plant" h={340}>
      <defs>
        <marker id="pa" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={13} markerHeight={13} orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="#0f172a" />
        </marker>
      </defs>
      <rect width={400} height={340} fill="#e0f2fe" />
      <rect y={236} width={400} height={104} fill="#a16207" />
      <circle cx={56} cy={48} r={26} fill="#fde047" stroke="#f59e0b" strokeWidth={3} />
      {/* roots */}
      <path d="M200 236 L170 290 M200 236 L200 300 M200 236 L232 290 M170 290 L150 310 M232 290 L252 312" stroke="#fde68a" strokeWidth={4} strokeLinecap="round" fill="none" />
      {/* stem and leaves */}
      <rect x={194} y={110} width={12} height={130} fill="#15803d" />
      <path d="M200 160 C130 120 110 170 150 190 C180 200 196 180 200 160 Z" fill="#4ade80" stroke="#166534" strokeWidth={2.5} />
      <path d="M200 132 C270 90 300 140 258 160 C228 172 204 156 200 132 Z" fill="#4ade80" stroke="#166534" strokeWidth={2.5} />
      <g fill="none" stroke="#0f172a" strokeWidth={3} markerEnd="url(#pa)" strokeLinecap="round">
        <path d="M84 70 L134 124" stroke="#f59e0b" />
        <path d="M64 200 L132 182" />
        <path d="M296 140 L336 112" />
        <path d="M226 300 L206 262" stroke="#0369a1" />
      </g>
      <Txt x={14} y={108} size={12} anchor="start" fill="#92400e">Sunlight</Txt>
      <Txt x={14} y={222} size={12} anchor="start">Carbon dioxide</Txt>
      <Txt x={14} y={236} size={11} anchor="start" fill="#475569" weight={500}>enters through stomata</Txt>
      <Txt x={390} y={72} size={12} anchor="end" fill="#0f172a">Oxygen</Txt>
      <Txt x={390} y={88} size={11} anchor="end" fill="#475569" weight={500}>leaves the leaf</Txt>
      <Txt x={386} y={286} size={12} anchor="end" fill="#e0f2fe">Water and minerals</Txt>
      <Txt x={386} y={302} size={11} anchor="end" fill="#e0f2fe" weight={500}>taken in by roots</Txt>
      <Txt x={290} y={180} size={11.5} anchor="start" fill="#14532d">Chlorophyll in the</Txt>
      <Txt x={290} y={195} size={11.5} anchor="start" fill="#14532d">leaf traps light.</Txt>
      <rect x={14} y={312} width={372} height={22} rx={6} fill="#fef3c7" stroke="#b45309" strokeWidth={1.2} />
      <Txt x={200} y={328} size={11}>carbon dioxide + water → glucose + oxygen</Txt>
    </Svg>
  );
}

export function LightRays() {
  const aMark = (x: number, y: number, r: number, from: number, to: number, col: string) => {
    const p = (d: number) => [x + r * Math.sin((d * Math.PI) / 180), y - r * Math.cos((d * Math.PI) / 180)];
    const [x1, y1] = p(from), [x2, y2] = p(to);
    return <path d={`M${x1} ${y1} A${r} ${r} 0 0 ${to > from ? 1 : 0} ${x2} ${y2}`} fill="none" stroke={col} strokeWidth={2.5} />;
  };
  return (
    <Svg label="Reflection and refraction of light" h={400}>
      <defs>
        <marker id="la" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={12} markerHeight={12} orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="#dc2626" />
        </marker>
      </defs>
      <Txt x={200} y={18} size={14}>Reflection from a plane mirror</Txt>
      <line x1={80} y1={176} x2={320} y2={176} stroke="#0f172a" strokeWidth={5} />
      {Array.from({ length: 13 }).map((_, i) => (
        <line key={i} x1={86 + i * 19} y1={176} x2={78 + i * 19} y2={188} stroke="#64748b" strokeWidth={2} />
      ))}
      <line x1={200} y1={176} x2={200} y2={40} stroke="#64748b" strokeWidth={2} strokeDasharray="6 4" />
      <line x1={110} y1={76} x2={200} y2={176} stroke="#dc2626" strokeWidth={3} markerEnd="url(#la)" />
      <line x1={200} y1={176} x2={290} y2={76} stroke="#dc2626" strokeWidth={3} markerEnd="url(#la)" />
      {aMark(200, 176, 52, -42, 0, "#16a34a")}
      {aMark(200, 176, 52, 0, 42, "#2563eb")}
      <Txt x={176} y={126} size={14} fill="#15803d">i</Txt>
      <Txt x={224} y={126} size={14} fill="#1d4ed8">r</Txt>
      <Txt x={86} y={70} size={12} anchor="start">Incident ray</Txt>
      <Txt x={316} y={70} size={12} anchor="end">Reflected ray</Txt>
      <Txt x={206} y={36} size={12} anchor="start">Normal</Txt>
      <Txt x={200} y={210} size={12.5}>Mirror · angle of incidence i = angle of reflection r</Txt>

      <Txt x={200} y={248} size={14}>Refraction from air into glass</Txt>
      <rect x={60} y={310} width={280} height={70} fill="#bae6fd" stroke="#0369a1" strokeWidth={2} />
      <Txt x={90} y={372} size={12} anchor="start" fill="#0c4a6e">Glass (denser)</Txt>
      <Txt x={90} y={298} size={12} anchor="start" fill="#475569" weight={500}>Air</Txt>
      <line x1={200} y1={262} x2={200} y2={372} stroke="#64748b" strokeWidth={2} strokeDasharray="6 4" />
      <line x1={110} y1={262} x2={200} y2={310} stroke="#dc2626" strokeWidth={3} />
      <line x1={200} y1={310} x2={256} y2={372} stroke="#dc2626" strokeWidth={3} markerEnd="url(#la)" />
      <Txt x={206} y={276} size={12} anchor="start">Normal</Txt>
      <Txt x={70} y={334} size={11.5} anchor="start" fill="#7f1d1d">Light bends towards</Txt>
      <Txt x={70} y={348} size={11.5} anchor="start" fill="#7f1d1d">the normal</Txt>
    </Svg>
  );
}

export function SoilProfile() {
  const bands: [number, number, string, string][] = [
    [80, 60, "#451a03", "Topsoil"],
    [140, 70, "#92400e", "Subsoil"],
    [210, 60, "#b45309", "Weathered rock"],
    [270, 60, "#78716c", "Bedrock"],
  ];
  return (
    <Svg label="A soil profile" h={340}>
      <rect width={400} height={340} fill="#e0f2fe" />
      <rect x={30} y={80} width={200} height={250} fill="#d6d3d1" />
      {bands.map(([y, h, col]) => (
        <rect key={y} x={30} y={y} width={200} height={h} fill={col} />
      ))}
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={40 + ((i * 53) % 180)} cy={90 + ((i * 37) % 230)} r={2.2} fill="#000" opacity={0.25} />
      ))}
      {/* surface plants */}
      {[60, 110, 160, 205].map((x) => (
        <g key={x} stroke="#16a34a" strokeWidth={3} strokeLinecap="round">
          <path d={`M${x} 80 L${x} 40`} />
          <path d={`M${x} 60 L${x - 14} 44 M${x} 54 L${x + 14} 38`} />
        </g>
      ))}
      {/* roots */}
      <path d="M110 80 L100 120 M110 80 L124 118 M160 80 L150 122 M160 80 L176 116" stroke="#fde68a" strokeWidth={2.5} strokeLinecap="round" fill="none" />
      {[[110, "Topsoil", "dark, rich in humus"], [175, "Subsoil", "clay and minerals"], [240, "Weathered rock", "parent material"], [300, "Bedrock", "solid rock"]].map(([y, t, d]) => (
        <g key={String(t)}>
          <line x1={230} y1={Number(y)} x2={246} y2={Number(y)} stroke="#334155" strokeWidth={1.2} />
          <Txt x={250} y={Number(y) - 2} size={12.5} anchor="start">{t}</Txt>
          <Txt x={250} y={Number(y) + 13} size={11} anchor="start" fill="#475569" weight={500}>{d}</Txt>
        </g>
      ))}
      <Txt x={130} y={20} size={13}>Layers of the soil</Txt>
    </Svg>
  );
}

export function MotionGraphs() {
  const panel = (oy: number, title: string, ylab: string, children: React.ReactNode) => (
    <g transform={`translate(0 ${oy})`}>
      <Txt x={200} y={16} size={13}>{title}</Txt>
      <line x1={50} y1={30} x2={50} y2={160} stroke="#0f172a" strokeWidth={2} />
      <line x1={50} y1={160} x2={370} y2={160} stroke="#0f172a" strokeWidth={2} />
      <Txt x={56} y={30} size={11} anchor="start" weight={500}>{ylab}</Txt>
      <Txt x={368} y={176} size={11} anchor="end" weight={500}>time (s)</Txt>
      {children}
    </g>
  );
  return (
    <Svg label="Distance-time and speed-time graphs" h={430}>
      {panel(6, "Distance–time graph", "distance (m)", (
        <g>
          <polyline points="50,160 140,100 230,100 340,36" fill="none" stroke="#2563eb" strokeWidth={4} strokeLinejoin="round" />
          <Txt x={84} y={118} size={11.5} anchor="end" fill="#1d4ed8">steady speed</Txt>
          <Txt x={186} y={90} size={11.5} fill="#b91c1c">stopped</Txt>
          <Txt x={300} y={90} size={11.5} anchor="start" fill="#15803d">faster</Txt>
          <Txt x={200} y={192} size={11} fill="#475569" weight={500}>Gradient = speed</Txt>
        </g>
      ))}
      {panel(214, "Speed–time graph", "speed (m/s)", (
        <g>
          <polyline points="50,160 130,70 250,70 340,160" fill="none" stroke="#dc2626" strokeWidth={4} strokeLinejoin="round" />
          <Txt x={86} y={96} size={11.5} anchor="end" fill="#b91c1c">speeding up</Txt>
          <Txt x={190} y={60} size={11.5} fill="#1d4ed8">constant speed</Txt>
          <Txt x={310} y={104} size={11.5} anchor="start" fill="#15803d">slowing</Txt>
          <Txt x={310} y={118} size={11.5} anchor="start" fill="#15803d">down</Txt>
          <Txt x={200} y={192} size={11} fill="#475569" weight={500}>Gradient = acceleration · Area under graph = distance</Txt>
        </g>
      ))}
    </Svg>
  );
}

export function FiltrationDiagram() {
  return (
    <Svg label="Filtration of a mixture" h={340}>
      <defs>
        <marker id="fi" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={12} markerHeight={12} orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="#0f172a" />
        </marker>
      </defs>
      {/* mixture beaker */}
      <path d="M20 60 L20 140 Q20 150 30 150 L90 150 Q100 150 100 140 L100 60" fill="none" stroke="#334155" strokeWidth={3} />
      <path d="M22 96 L98 96 L98 140 Q98 148 90 148 L30 148 Q22 148 22 140 Z" fill="#d6b88a" />
      {[[34, 130], [50, 120], [70, 134], [84, 122], [44, 108], [66, 110]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3} fill="#92400e" />
      ))}
      <line x1={108} y1={90} x2={150} y2={80} stroke="#0f172a" strokeWidth={3} markerEnd="url(#fi)" />
      {/* funnel */}
      <path d="M140 70 L260 70 L216 160 L216 190 L184 190 L184 160 Z" fill="#f1f5f9" stroke="#334155" strokeWidth={3} />
      <path d="M150 76 L250 76 L200 176 Z" fill="#fefce8" stroke="#a16207" strokeWidth={2} strokeDasharray="5 3" />
      {[[184, 90], [200, 100], [216, 92], [196, 120], [206, 128], [200, 150]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3} fill="#92400e" />
      ))}
      {/* drops */}
      {[200, 200].map((x, i) => <circle key={i} cx={x} cy={206 + i * 26} r={3.5} fill="#38bdf8" />)}
      {/* receiving beaker */}
      <path d="M150 230 L150 310 Q150 320 160 320 L240 320 Q250 320 250 310 L250 230" fill="none" stroke="#334155" strokeWidth={3} />
      <path d="M152 282 L248 282 L248 310 Q248 318 240 318 L160 318 Q152 318 152 310 Z" fill="#bae6fd" />
      <Lbl x={60} y={110} tx={30} ty={30} text="Mixture (sand + water)" anchor="start" />
      <Lbl x={160} y={80} tx={290} ty={50} text="Filter funnel" anchor="start" />
      <Lbl x={236} y={100} tx={290} ty={96} text="Filter paper" anchor="start" />
      <Lbl x={200} y={125} tx={290} ty={140} text="Residue (stays in paper)" anchor="start" size={12} />
      <Lbl x={200} y={300} tx={290} ty={270} text="Filtrate (clean water)" anchor="start" />
      <Lbl x={250} y={240} tx={290} ty={226} text="Beaker" anchor="start" />
    </Svg>
  );
}
