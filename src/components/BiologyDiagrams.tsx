import { Lbl, Svg, Txt } from "./DiagramParts";

export function RespiratorySystem() {
  return (
    <Svg label="The human respiratory system" h={340}>
      <ellipse cx={200} cy={34} rx={26} ry={16} fill="#fde68a" stroke="#b45309" strokeWidth={2} />
      <rect x={192} y={50} width={16} height={100} rx={4} fill="#bae6fd" stroke="#0369a1" strokeWidth={2} />
      {[62, 74, 86, 98, 110, 122, 134].map((y) => (
        <line key={y} x1={192} y1={y} x2={208} y2={y} stroke="#0369a1" strokeWidth={1.5} />
      ))}
      <path d="M186 96 C118 92 84 170 94 262 C98 296 150 300 184 276 C194 210 192 150 186 96 Z" fill="#fbcfe8" stroke="#be185d" strokeWidth={2.5} />
      <path d="M214 96 C282 92 316 170 306 262 C302 296 250 300 216 276 C206 210 208 150 214 96 Z" fill="#fbcfe8" stroke="#be185d" strokeWidth={2.5} />
      <path d="M200 150 L160 190" stroke="#0369a1" strokeWidth={9} strokeLinecap="round" fill="none" />
      <path d="M200 150 L240 190" stroke="#0369a1" strokeWidth={9} strokeLinecap="round" fill="none" />
      <g stroke="#0ea5e9" strokeWidth={3} strokeLinecap="round" fill="none">
        <path d="M160 190 L132 220 M160 190 L150 240 M160 190 L120 196 M132 220 L112 236 M150 240 L146 262" />
        <path d="M240 190 L268 220 M240 190 L250 240 M240 190 L280 196 M268 220 L288 236 M250 240 L254 262" />
      </g>
      {[[112, 236], [146, 262], [120, 196], [288, 236], [254, 262], [280, 196]].map(([x, y], i) => (
        <g key={i} fill="#fda4af" stroke="#be123c" strokeWidth={1.2}>
          <circle cx={x - 5} cy={y - 3} r={5} />
          <circle cx={x + 5} cy={y - 3} r={5} />
          <circle cx={x} cy={y + 5} r={5} />
        </g>
      ))}
      <path d="M66 300 Q200 252 334 300" fill="none" stroke="#7c3aed" strokeWidth={6} strokeLinecap="round" />
      <Lbl x={176} y={34} tx={110} ty={22} text="Nasal cavity" />
      <Lbl x={206} y={72} tx={250} ty={44} text="Trachea (windpipe)" anchor="start" />
      <Lbl x={168} y={178} tx={80} ty={140} text="Bronchus" />
      <Lbl x={296} y={140} tx={386} ty={110} text="Lung" />
      <Lbl x={132} y={222} tx={92} ty={170} text="Bronchiole" />
      <Lbl x={106} y={240} tx={74} ty={284} text="Alveoli" />
      <Lbl x={330} y={298} tx={384} ty={326} text="Diaphragm" />
      <Txt x={200} y={334} size={11} fill="#475569" weight={500}>Gas exchange happens in the alveoli</Txt>
    </Svg>
  );
}

export function HeartDiagram() {
  return (
    <Svg label="The human heart" w={440} h={350}>
      {/* vena cava */}
      <rect x={100} y={24} width={22} height={100} rx={8} fill="#60a5fa" stroke="#1d4ed8" strokeWidth={2} />
      {/* pulmonary artery */}
      <path d="M192 112 L192 80 C192 58 236 52 264 40" fill="none" stroke="#6366f1" strokeWidth={16} strokeLinecap="round" />
      {/* aorta */}
      <path d="M236 112 C236 58 296 50 318 90" fill="none" stroke="#b91c1c" strokeWidth={22} strokeLinecap="round" />
      {/* pulmonary vein */}
      <path d="M300 130 L352 120" fill="none" stroke="#f87171" strokeWidth={14} strokeLinecap="round" />
      {/* chambers */}
      <rect x={118} y={110} width={82} height={74} rx={26} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={2.5} />
      <rect x={210} y={110} width={96} height={74} rx={26} fill="#fca5a5" stroke="#b91c1c" strokeWidth={2.5} />
      <path d="M118 194 H200 V270 C200 296 150 300 128 270 C118 254 118 220 118 194 Z" fill="#60a5fa" stroke="#1d4ed8" strokeWidth={2.5} />
      <path d="M210 194 H306 C310 250 280 300 248 298 C220 296 210 270 210 194 Z" fill="#f87171" stroke="#b91c1c" strokeWidth={2.5} />
      <line x1={205} y1={106} x2={205} y2={290} stroke="#0f172a" strokeWidth={3} />
      <Txt x={159} y={142} size={12.5} fill="#1e3a8a">Right</Txt>
      <Txt x={159} y={158} size={12.5} fill="#1e3a8a">atrium</Txt>
      <Txt x={258} y={142} size={12.5} fill="#7f1d1d">Left</Txt>
      <Txt x={258} y={158} size={12.5} fill="#7f1d1d">atrium</Txt>
      <Txt x={160} y={246} size={12.5} fill="#1e3a8a">Right</Txt>
      <Txt x={160} y={262} size={12.5} fill="#1e3a8a">ventricle</Txt>
      <Txt x={260} y={246} size={12.5} fill="#7f1d1d">Left</Txt>
      <Txt x={260} y={262} size={12.5} fill="#7f1d1d">ventricle</Txt>
      <Lbl x={111} y={44} tx={70} ty={18} text="Vena cava" w={440} />
      <Lbl x={226} y={52} tx={176} ty={16} text="Pulmonary artery" anchor="start" w={440} />
      <Lbl x={318} y={72} tx={434} ty={60} text="Aorta" w={440} />
      <Lbl x={346} y={121} tx={434} ty={150} text="Pulmonary vein" w={440} />
      <Lbl x={205} y={300} tx={205} ty={322} text="Septum (wall)" anchor="middle" w={440} />
      <Txt x={220} y={344} size={11} fill="#475569" weight={500}>Blue = blood low in oxygen · Red = blood rich in oxygen</Txt>
    </Svg>
  );
}

export function AnimalCell() {
  const T = (x: number, y: number): [number, number] => [x * 0.78 + 44, y * 0.78 + 30];
  const lbl = (px: number, py: number, tx: number, ty: number, text: string) => {
    const [x, y] = T(px, py);
    return <Lbl x={x} y={y} tx={tx} ty={ty} text={text} />;
  };
  return (
    <Svg label="An animal cell" h={300}>
      <g transform="translate(44 30) scale(0.78)">
        <ellipse cx={200} cy={150} rx={150} ry={112} fill="#fef3c7" stroke="#b45309" strokeWidth={6} />
        <ellipse cx={200} cy={150} rx={142} ry={104} fill="#fffbeb" />
        <circle cx={190} cy={140} r={44} fill="#c4b5fd" stroke="#6d28d9" strokeWidth={3} />
        <circle cx={196} cy={136} r={14} fill="#7c3aed" />
        {[[276, 110, 20], [112, 196, -25], [262, 206, 15]].map(([x, y, r], i) => (
          <g key={i} transform={`rotate(${r} ${x} ${y})`}>
            <ellipse cx={x} cy={y} rx={24} ry={11} fill="#fdba74" stroke="#c2410c" strokeWidth={2} />
            <path d={`M${x - 16} ${y} q4 -6 8 0 t8 0 t8 0`} fill="none" stroke="#c2410c" strokeWidth={1.5} />
          </g>
        ))}
        {[[130, 110], [140, 100], [250, 170], [300, 160], [150, 220], [228, 224], [105, 150]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3.5} fill="#0f766e" />
        ))}
      </g>
      {lbl(52, 160, 80, 22, "Cell membrane")}
      {lbl(178, 120, 36, 120, "Nucleus")}
      {lbl(290, 70, 380, 20, "Cytoplasm")}
      {lbl(276, 110, 394, 64, "Mitochondrion")}
      {lbl(300, 160, 394, 150, "Ribosome")}
      {lbl(196, 140, 300, 282, "Nucleolus")}
    </Svg>
  );
}

export function PlantCell() {
  const T = (x: number, y: number): [number, number] => [x * 0.74 + 52, y * 0.74 + 36];
  const lbl = (px: number, py: number, tx: number, ty: number, text: string, anchor?: "start" | "end" | "middle") => {
    const [x, y] = T(px, py);
    return <Lbl x={x} y={y} tx={tx} ty={ty} text={text} anchor={anchor} />;
  };
  return (
    <Svg label="A plant cell" h={300}>
      <g transform="translate(52 36) scale(0.74)">
        <rect x={50} y={34} width={300} height={232} rx={24} fill="#bbf7d0" stroke="#166534" strokeWidth={9} />
        <rect x={59} y={43} width={282} height={214} rx={18} fill="#f0fdf4" stroke="#16a34a" strokeWidth={2.5} />
        <path d="M150 90 C150 60 250 60 262 100 C272 150 250 218 190 226 C140 230 128 150 150 90 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth={2.5} />
        <circle cx={100} cy={176} r={26} fill="#c4b5fd" stroke="#6d28d9" strokeWidth={3} />
        <circle cx={104} cy={172} r={8} fill="#7c3aed" />
        {[[300, 86], [304, 150], [296, 220], [96, 90], [200, 244]].map(([x, y], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={20} ry={11} fill="#4ade80" stroke="#15803d" strokeWidth={2} />
            <line x1={x - 12} y1={y} x2={x + 12} y2={y} stroke="#15803d" strokeWidth={1.5} />
          </g>
        ))}
        <ellipse cx={206} cy={62} rx={16} ry={8} fill="#fdba74" stroke="#c2410c" strokeWidth={2} />
      </g>
      {lbl(50, 90, 70, 14, "Cell wall")}
      {lbl(60, 200, 50, 280, "Cell membrane")}
      {lbl(100, 176, 40, 168, "Nucleus")}
      {lbl(206, 140, 200, 288, "Large vacuole", "middle")}
      {lbl(304, 150, 396, 150, "Chloroplast")}
      {lbl(206, 62, 396, 40, "Mitochondrion")}
      {lbl(340, 230, 394, 250, "Cytoplasm")}
    </Svg>
  );
}

export function DigestiveSystem() {
  return (
    <Svg label="The human digestive system" h={360}>
      {/* mouth */}
      <ellipse cx={170} cy={28} rx={30} ry={15} fill="#fecaca" stroke="#b91c1c" strokeWidth={2} />
      {/* oesophagus */}
      <path d="M170 42 L170 110" stroke="#f87171" strokeWidth={12} strokeLinecap="round" />
      {/* liver */}
      <path d="M92 110 C120 90 200 100 214 118 C206 150 150 158 96 140 C84 130 84 118 92 110 Z" fill="#a16207" stroke="#713f12" strokeWidth={2} />
      {/* stomach */}
      <path d="M168 104 C220 96 262 112 262 150 C262 190 214 196 196 170 C186 156 176 136 168 104 Z" fill="#fca5a5" stroke="#b91c1c" strokeWidth={2.5} />
      {/* pancreas */}
      <path d="M196 196 C226 186 262 190 282 202 C270 216 226 214 196 206 Z" fill="#fde68a" stroke="#b45309" strokeWidth={2} />
      {/* large intestine */}
      <path d="M118 190 L118 320 L300 320 L300 190 L118 190" fill="none" stroke="#a16207" strokeWidth={20} strokeLinejoin="round" />
      {/* small intestine */}
      <path d="M152 222 q40 -14 80 0 t0 22 q-40 14 -80 0 t0 22 q40 -14 80 0 t0 22 q-40 14 -80 0" fill="none" stroke="#f9a8d4" strokeWidth={13} strokeLinecap="round" />
      {/* rectum */}
      <path d="M209 320 L209 340" stroke="#78350f" strokeWidth={14} strokeLinecap="round" />
      <Lbl x={150} y={28} tx={96} ty={22} text="Mouth" />
      <Lbl x={170} y={76} tx={92} ty={70} text="Oesophagus" />
      <Lbl x={110} y={122} tx={60} ty={150} text="Liver" />
      <Lbl x={248} y={140} tx={346} ty={126} text="Stomach" anchor="start" />
      <Lbl x={278} y={204} tx={346} ty={196} text="Pancreas" anchor="start" />
      <Lbl x={192} y={238} tx={346} ty={256} text="Small intestine" anchor="start" />
      <Lbl x={120} y={250} tx={98} ty={304} text="Large intestine" anchor="end" />
      <Lbl x={209} y={338} tx={290} ty={350} text="Rectum and anus" anchor="start" />
    </Svg>
  );
}

export function FlowerDiagram() {
  return (
    <Svg label="Parts of a flower" h={340}>
      <rect x={193} y={240} width={14} height={90} fill="#4ade80" stroke="#166534" strokeWidth={2} />
      <ellipse cx={200} cy={236} rx={30} ry={12} fill="#86efac" stroke="#166534" strokeWidth={2} />
      <path d="M170 236 C140 250 130 226 150 218 Z" fill="#22c55e" stroke="#166534" strokeWidth={2} />
      <path d="M230 236 C260 250 270 226 250 218 Z" fill="#22c55e" stroke="#166534" strokeWidth={2} />
      <path d="M176 224 C100 200 88 120 150 112 C170 140 178 190 176 224 Z" fill="#f9a8d4" stroke="#be185d" strokeWidth={2} />
      <path d="M224 224 C300 200 312 120 250 112 C230 140 222 190 224 224 Z" fill="#f9a8d4" stroke="#be185d" strokeWidth={2} />
      <ellipse cx={200} cy={208} rx={16} ry={22} fill="#fde047" stroke="#a16207" strokeWidth={2} />
      <circle cx={200} cy={205} r={3} fill="#a16207" />
      <rect x={197} y={120} width={6} height={64} fill="#bef264" stroke="#65a30d" strokeWidth={1.5} />
      <ellipse cx={200} cy={116} rx={10} ry={7} fill="#a3e635" stroke="#4d7c0f" strokeWidth={2} />
      <line x1={176} y1={220} x2={166} y2={140} stroke="#65a30d" strokeWidth={4} />
      <ellipse cx={164} cy={132} rx={8} ry={12} fill="#f59e0b" stroke="#b45309" strokeWidth={2} />
      <line x1={224} y1={220} x2={234} y2={140} stroke="#65a30d" strokeWidth={4} />
      <ellipse cx={236} cy={132} rx={8} ry={12} fill="#f59e0b" stroke="#b45309" strokeWidth={2} />
      <Lbl x={200} y={112} tx={200} ty={16} text="Stigma" anchor="middle" />
      <Lbl x={200} y={150} tx={290} ty={52} text="Style" anchor="start" />
      <Lbl x={212} y={212} tx={330} ty={186} text="Ovary" anchor="start" />
      <Lbl x={162} y={126} tx={100} ty={54} text="Anther" />
      <Lbl x={168} y={176} tx={84} ty={126} text="Filament" />
      <Lbl x={118} y={150} tx={64} ty={190} text="Petal" />
      <Lbl x={148} y={228} tx={80} ty={246} text="Sepal" />
      <Lbl x={226} y={238} tx={330} ty={262} text="Receptacle" anchor="start" />
      <Txt x={8} y={304} size={10.5} fill="#475569" weight={500} anchor="start">Stamen = anther + filament</Txt>
      <Txt x={8} y={320} size={10.5} fill="#475569" weight={500} anchor="start">Carpel = stigma + style + ovary</Txt>
    </Svg>
  );
}

export function EyeDiagram() {
  return (
    <Svg label="The human eye" h={320}>
      <circle cx={190} cy={160} r={110} fill="#fef9c3" stroke="#475569" strokeWidth={4} />
      <circle cx={196} cy={160} r={100} fill="#e0f2fe" opacity={0.7} />
      <path d="M126 82 A110 110 0 0 0 126 238" fill="none" stroke="#dc2626" strokeWidth={6} />
      <path d="M296 108 Q340 160 296 212" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth={3} />
      <path d="M288 112 L288 146" stroke="#92400e" strokeWidth={10} strokeLinecap="round" />
      <path d="M288 174 L288 208" stroke="#92400e" strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={262} cy={160} rx={14} ry={32} fill="#fde68a" stroke="#b45309" strokeWidth={2.5} />
      <path d="M82 170 C60 172 40 176 20 176" stroke="#facc15" strokeWidth={12} strokeLinecap="round" fill="none" />
      <Lbl x={334} y={140} tx={394} ty={50} text="Cornea" />
      <Lbl x={288} y={128} tx={394} ty={96} text="Iris" />
      <Lbl x={288} y={160} tx={394} ty={150} text="Pupil" />
      <Lbl x={266} y={190} tx={394} ty={230} text="Lens" />
      <Lbl x={180} y={170} tx={180} ty={302} text="Vitreous humour" anchor="middle" />
      <Lbl x={94} y={130} tx={40} ty={60} text="Retina" />
      <Lbl x={136} y={68} tx={110} ty={22} text="Sclera (white of eye)" anchor="start" />
      <Lbl x={44} y={176} tx={40} ty={236} text="Optic nerve" anchor="start" />
    </Svg>
  );
}

export function WaterCycle() {
  const arrow = (d: string, color: string) => <path d={d} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" markerEnd="url(#ah)" />;
  return (
    <Svg label="The water cycle" h={320}>
      <defs>
        <marker id="ah" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={14} markerHeight={14} orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="#334155" />
        </marker>
      </defs>
      <rect width={400} height={320} fill="#e0f2fe" />
      <circle cx={344} cy={44} r={26} fill="#fde047" stroke="#f59e0b" strokeWidth={3} />
      <g fill="#f8fafc" stroke="#94a3b8" strokeWidth={2} transform="translate(0 30)">
        <ellipse cx={190} cy={60} rx={50} ry={22} />
        <ellipse cx={160} cy={52} rx={28} ry={20} />
        <ellipse cx={214} cy={48} rx={30} ry={22} />
      </g>
      <path d="M0 250 L60 170 L110 220 L170 140 L240 250 L400 250 L400 320 L0 320 Z" fill="#86efac" stroke="#166534" strokeWidth={2} />
      <path d="M240 250 L400 250 L400 320 L240 320 Z" fill="#38bdf8" />
      {arrow("M330 244 C340 190 310 150 280 112", "#ea580c")}
      {arrow("M176 124 C170 140 168 150 166 160", "#0369a1")}
      {[[150, 122], [172, 122], [128, 122]].map(([x, y], i) => (
        <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 16} stroke="#0369a1" strokeWidth={3} strokeLinecap="round" />
      ))}
      {arrow("M150 196 C190 236 230 252 252 262", "#0891b2")}
      <Txt x={392} y={170} size={13} anchor="end" fill="#9a3412">Evaporation</Txt>
      <Txt x={392} y={186} size={11} anchor="end" fill="#9a3412" weight={500}>(heat from the sun)</Txt>
      <Txt x={190} y={22} size={13}>Condensation</Txt>
      <Txt x={190} y={38} size={11} fill="#475569" weight={500}>(clouds form)</Txt>
      <Txt x={14} y={136} size={13} anchor="start">Precipitation</Txt>
      <Txt x={14} y={152} size={11} anchor="start" fill="#475569" weight={500}>(rain falls)</Txt>
      <Txt x={14} y={276} size={13} anchor="start">Runoff</Txt>
      <Txt x={14} y={292} size={11} anchor="start" fill="#475569" weight={500}>(rivers flow to the sea)</Txt>
      <Txt x={320} y={290} size={13} fill="#0c4a6e">Sea / lake</Txt>
    </Svg>
  );
}

export function FoodChain() {
  const Box = ({ x, label, a, b, fill }: { x: number; label: string; a: string; b: string; fill: string }) => (
    <g>
      <rect x={x} y={64} width={82} height={80} rx={14} fill={fill} stroke="#334155" strokeWidth={2} />
      <Txt x={x + 41} y={92} size={11.5}>{label}</Txt>
      <Txt x={x + 41} y={114} size={10.5} fill="#334155" weight={500}>{a}</Txt>
      <Txt x={x + 41} y={128} size={10.5} fill="#334155" weight={500}>{b}</Txt>
    </g>
  );
  return (
    <Svg label="A food chain" h={230}>
      <defs>
        <marker id="fa" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={11} markerHeight={11} orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="#0f172a" />
        </marker>
      </defs>
      <Box x={8} label="Maize" a="Producer" b="(makes food)" fill="#bbf7d0" />
      <Box x={110} label="Grasshopper" a="Primary" b="consumer" fill="#fef08a" />
      <Box x={212} label="Frog" a="Secondary" b="consumer" fill="#fdba74" />
      <Box x={314} label="Snake" a="Tertiary" b="consumer" fill="#fca5a5" />
      {[90, 192, 294].map((x) => (
        <line key={x} x1={x} y1={104} x2={x + 17} y2={104} stroke="#0f172a" strokeWidth={3} markerEnd="url(#fa)" />
      ))}
      <Txt x={200} y={30} size={14}>Energy flows in the direction of the arrows</Txt>
      <Txt x={200} y={176} size={12} fill="#475569" weight={500}>Arrow means "is eaten by". The sun is the source of energy.</Txt>
      <Txt x={200} y={198} size={12} fill="#475569" weight={500}>Decomposers break down dead plants and animals.</Txt>
    </Svg>
  );
}

export function CircuitDiagram() {
  const Bulb = ({ x, y }: { x: number; y: number }) => (
    <g>
      <circle cx={x} cy={y} r={14} fill="#fef08a" stroke="#334155" strokeWidth={2} />
      <path d={`M${x - 9} ${y - 9} L${x + 9} ${y + 9} M${x + 9} ${y - 9} L${x - 9} ${y + 9}`} stroke="#334155" strokeWidth={1.5} />
    </g>
  );
  return (
    <Svg label="Series and parallel circuits" h={300}>
      <Txt x={100} y={22} size={14}>Series circuit</Txt>
      <Txt x={300} y={22} size={14}>Parallel circuit</Txt>
      <line x1={200} y1={34} x2={200} y2={280} stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5 5" />
      {/* series */}
      <g fill="none" stroke="#0f172a" strokeWidth={2.5}>
        <path d="M30 60 H170 V240 H30 Z" />
      </g>
      <rect x={14} y={128} width={32} height={44} fill="#fff" stroke="none" />
      <line x1={22} y1={136} x2={22} y2={164} stroke="#0f172a" strokeWidth={3} />
      <line x1={34} y1={146} x2={34} y2={154} stroke="#0f172a" strokeWidth={6} />
      <rect x={90} y={50} width={30} height={20} fill="#fff" />
      <Bulb x={105} y={60} />
      <rect x={90} y={230} width={30} height={20} fill="#fff" />
      <Bulb x={105} y={240} />
      <rect x={156} y={136} width={28} height={28} fill="#fff" />
      <circle cx={170} cy={150} r={13} fill="#fff" stroke="#0f172a" strokeWidth={2} />
      <Txt x={170} y={155} size={13}>A</Txt>
      <Txt x={100} y={96} size={12} fill="#475569" weight={500}>Same current</Txt>
      <Txt x={104} y={112} size={12} fill="#475569" weight={500}>through all</Txt>
      <Txt x={104} y={276} size={12} fill="#475569" weight={500}>cell · bulbs · ammeter</Txt>
      {/* parallel */}
      <g fill="none" stroke="#0f172a" strokeWidth={2.5}>
        <path d="M230 60 H370 V240 H230 Z" />
        <path d="M290 60 V240 M340 60 V240" />
      </g>
      <rect x={214} y={128} width={32} height={44} fill="#fff" stroke="none" />
      <line x1={222} y1={136} x2={222} y2={164} stroke="#0f172a" strokeWidth={3} />
      <line x1={234} y1={146} x2={234} y2={154} stroke="#0f172a" strokeWidth={6} />
      <rect x={276} y={136} width={28} height={28} fill="#fff" />
      <Bulb x={290} y={150} />
      <rect x={326} y={136} width={28} height={28} fill="#fff" />
      <Bulb x={340} y={150} />
      <Txt x={300} y={264} size={12} fill="#475569" weight={500}>The current splits at the branches.</Txt>
      <Txt x={300} y={280} size={12} fill="#475569" weight={500}>Each bulb has its own path.</Txt>
      <Txt x={40} y={198} size={11} anchor="start">Cell</Txt>
      <Txt x={237} y={198} size={11} anchor="start">Cell</Txt>
    </Svg>
  );
}
