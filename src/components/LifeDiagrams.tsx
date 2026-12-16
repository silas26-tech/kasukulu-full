import { Lbl, Svg, Txt } from "./DiagramParts";

const Defs = ({ id, color = "#0f172a" }: { id: string; color?: string }) => (
  <defs>
    <marker id={id} markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={13} markerHeight={13} orient="auto">
      <path d="M0 0 L10 5 L0 10 Z" fill={color} />
    </marker>
  </defs>
);

export function CarbonCycle() {
  const Box = ({ x, y, w, h, t, fill }: { x: number; y: number; w: number; h: number; t: string[]; fill: string }) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} stroke="#334155" strokeWidth={2} />
      {t.map((line, i) => (
        <Txt key={i} x={x + w / 2} y={y + h / 2 + 4 + (i - (t.length - 1) / 2) * 15} size={12.5}>{line}</Txt>
      ))}
    </g>
  );
  const A = (x1: number, y1: number, x2: number, y2: number, c = "#0f172a") => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={2.5} markerEnd="url(#cc)" />
  );
  return (
    <Svg label="The carbon cycle" h={320}>
      <Defs id="cc" />
      <Box x={120} y={14} w={160} h={44} t={["Carbon dioxide", "in the air"]} fill="#e2e8f0" />
      <Box x={10} y={134} w={110} h={44} t={["Green plants"]} fill="#bbf7d0" />
      <Box x={280} y={134} w={110} h={44} t={["Animals"]} fill="#fed7aa" />
      <Box x={130} y={252} w={140} h={44} t={["Decomposers", "(bacteria, fungi)"]} fill="#e7e5e4" />
      <Box x={296} y={20} w={98} h={44} t={["Burning fuels", "and forests"]} fill="#fecaca" />
      {A(112, 58, 40, 132, "#15803d")}
      {A(90, 132, 140, 58, "#0f172a")}
      {A(300, 132, 260, 58)}
      {A(296, 42, 282, 42, "#b91c1c")}
      {A(122, 156, 278, 156, "#0f172a")}
      {A(60, 180, 140, 250)}
      {A(340, 180, 262, 250)}
      {A(200, 250, 200, 60, "#7c3aed")}
      <Txt x={8} y={78} size={11.5} anchor="start" fill="#15803d">Photosynthesis</Txt>
      <Txt x={104} y={116} size={11.5} anchor="start">Respiration</Txt>
      <Txt x={296} y={112} size={11.5} anchor="start">Respiration</Txt>
      <Txt x={160} y={146} size={11.5}>Feeding</Txt>
      <Txt x={8} y={216} size={11} anchor="start" fill="#475569" weight={500}>Dead plants</Txt>
      <Txt x={392} y={216} size={11} anchor="end" fill="#475569" weight={500}>Dead animals, waste</Txt>
      <Txt x={206} y={200} size={11} anchor="start" fill="#6d28d9">Decay</Txt><Txt x={206} y={214} size={11} anchor="start" fill="#6d28d9">releases CO₂</Txt>
      <Txt x={200} y={314} size={11} fill="#475569" weight={500}>Carbon moves between the air, living things and the soil.</Txt>
    </Svg>
  );
}

export function ReflexArc() {
  return (
    <Svg label="A reflex arc" h={320}>
      <Defs id="ra" color="#dc2626" />
      {/* spinal cord */}
      <circle cx={200} cy={110} r={64} fill="#e2e8f0" stroke="#475569" strokeWidth={3} />
      <path d="M200 70 C230 80 230 100 214 110 C230 120 230 140 200 150 C170 140 170 120 186 110 C170 100 170 80 200 70 Z" fill="#94a3b8" stroke="#475569" strokeWidth={2} />
      {/* skin and stimulus */}
      <rect x={14} y={262} width={120} height={30} rx={6} fill="#fcd9b6" stroke="#b45309" strokeWidth={2} />
      <path d="M40 262 L28 222 L52 244 Z" fill="#fde047" stroke="#a16207" strokeWidth={2} />
      <circle cx={70} cy={268} r={6} fill="#a855f7" stroke="#6b21a8" strokeWidth={2} />
      {/* muscle */}
      <ellipse cx={330} cy={262} rx={52} ry={22} fill="#fca5a5" stroke="#b91c1c" strokeWidth={2.5} />
      {/* sensory neurone */}
      <path d="M72 262 C80 200 130 160 176 128" fill="none" stroke="#2563eb" strokeWidth={4} markerEnd="url(#ra)" />
      {/* relay neurone */}
      <path d="M190 120 L210 108" fill="none" stroke="#16a34a" strokeWidth={4} />
      {/* motor neurone */}
      <path d="M222 116 C270 150 320 200 330 238" fill="none" stroke="#ea580c" strokeWidth={4} markerEnd="url(#ra)" />
      <Lbl x={36} y={236} tx={14} ty={196} text="Stimulus" anchor="start" />
      <Lbl x={70} y={268} tx={150} ty={310} text="Receptor (in skin)" anchor="start" />
      <Lbl x={110} y={200} tx={14} ty={150} text="Sensory neurone" anchor="start" />
      <Lbl x={200} y={92} tx={290} ty={34} text="Spinal cord" anchor="start" />
      <Lbl x={200} y={114} tx={290} ty={74} text="Relay neurone" anchor="start" />
      <Lbl x={290} y={180} tx={394} ty={150} text="Motor neurone" />
      <Lbl x={346} y={258} tx={394} ty={218} text="Effector (muscle)" />
      <Txt x={200} y={20} size={12} fill="#475569" weight={500}>Stimulus → receptor → neurones → effector</Txt>
    </Svg>
  );
}

export function SeedGermination() {
  return (
    <Svg label="Structure of a seed and stages of germination" h={345}>
      <Txt x={110} y={18} size={13}>Inside a bean seed</Txt>
      <path d="M50 120 C50 50 170 50 170 120 C170 190 50 190 50 120 Z" fill="#fde68a" stroke="#92400e" strokeWidth={4} />
      <path d="M58 120 C58 62 162 62 162 120 C162 178 58 178 58 120 Z" fill="#fef3c7" stroke="#b45309" strokeWidth={1.5} />
      <path d="M110 70 C74 90 74 150 110 170" fill="none" stroke="#b45309" strokeWidth={2} />
      <path d="M110 70 C146 90 146 150 110 170" fill="none" stroke="#b45309" strokeWidth={2} />
      <path d="M110 170 L110 196" stroke="#4ade80" strokeWidth={9} strokeLinecap="round" />
      <path d="M110 96 L108 74" stroke="#16a34a" strokeWidth={6} strokeLinecap="round" />
      <circle cx={170} cy={140} r={3} fill="#0f172a" />
      <Lbl x={54} y={100} tx={14} ty={60} text="Seed coat" anchor="start" />
      <Lbl x={90} y={130} tx={14} ty={226} text="Cotyledon" anchor="start" size={12.5} />
      <Lbl x={110} y={188} tx={130} ty={232} text="Radicle" anchor="start" size={12.5} />
      <Lbl x={108} y={82} tx={140} ty={28} text="Plumule" anchor="start" size={12.5} />
      <Lbl x={170} y={140} tx={196} ty={112} text="Micropyle" anchor="start" size={12.5} />
      {/* germination stages */}
      <Txt x={300} y={18} size={13}>Germination</Txt>
      <rect x={210} y={260} width={180} height={70} fill="#a16207" />
      <line x1={210} y1={260} x2={390} y2={260} stroke="#713f12" strokeWidth={3} />
      <ellipse cx={236} cy={276} rx={12} ry={8} fill="#fde68a" stroke="#92400e" strokeWidth={2} />
      <path d="M236 284 L238 300" stroke="#f8fafc" strokeWidth={3} strokeLinecap="round" />
      <ellipse cx={300} cy={272} rx={10} ry={7} fill="#fde68a" stroke="#92400e" strokeWidth={2} />
      <path d="M300 279 C298 298 306 304 310 310 M300 279 L292 296" stroke="#f8fafc" strokeWidth={3} strokeLinecap="round" fill="none" />
      <path d="M300 266 L300 244" stroke="#16a34a" strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={364} cy={288} rx={8} ry={5} fill="#fde68a" stroke="#92400e" strokeWidth={2} />
      <path d="M364 293 C362 310 372 316 376 322 M364 293 L354 312" stroke="#f8fafc" strokeWidth={3} strokeLinecap="round" fill="none" />
      <path d="M364 282 L364 210" stroke="#16a34a" strokeWidth={5} strokeLinecap="round" />
      <path d="M364 226 C340 214 338 238 364 236 M364 216 C388 204 392 228 364 226" fill="#4ade80" stroke="#15803d" strokeWidth={2} />
      <Txt x={236} y={254} size={11.5}>1 Water in</Txt>
      <Txt x={300} y={332} size={11.5}>2 Root grows</Txt>
      <Txt x={360} y={198} size={11.5}>3 Shoot up</Txt>
      <Txt x={110} y={300} size={11.5} fill="#475569" weight={500}>A seed needs water, air</Txt>
      <Txt x={110} y={316} size={11.5} fill="#475569" weight={500}>and warmth to germinate.</Txt>
    </Svg>
  );
}

export function MosquitoCycle() {
  const Arrow = ({ d }: { d: string }) => <path d={d} fill="none" stroke="#0f172a" strokeWidth={3} markerEnd="url(#mq)" />;
  return (
    <Svg label="Life cycle of the Anopheles mosquito" h={330}>
      <Defs id="mq" />
      <rect x={10} y={150} width={290} height={150} rx={10} fill="#bae6fd" />
      <Txt x={155} y={170} size={12} fill="#0c4a6e">Still water (pools, puddles, old tyres)</Txt>
      {/* egg */}
      {[[40, 226], [56, 232], [72, 226], [48, 244], [64, 246]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={7} ry={4} fill="#fef3c7" stroke="#92400e" strokeWidth={1.5} />)}
      <Txt x={58} y={272} size={13}>1 Eggs</Txt>
      {/* larva */}
      <path d="M120 216 q10 -10 20 0 t20 0 t20 0" fill="none" stroke="#7c2d12" strokeWidth={6} strokeLinecap="round" />
      <circle cx={118} cy={216} r={6} fill="#7c2d12" />
      <line x1={118} y1={204} x2={118} y2={190} stroke="#0f172a" strokeWidth={2} />
      <Txt x={150} y={272} size={13}>2 Larva</Txt>
      <Txt x={150} y={288} size={11} fill="#0c4a6e" weight={500}>hangs from the surface</Txt>
      {/* pupa */}
      <path d="M236 206 C236 190 270 190 270 214 C270 236 250 244 242 232 C238 224 236 216 236 206 Z" fill="#a16207" stroke="#451a03" strokeWidth={2.5} />
      <Txt x={254} y={272} size={13}>3 Pupa</Txt>
      {/* adult */}
      <g transform="translate(338 70)">
        <ellipse cx={0} cy={0} rx={26} ry={8} fill="#57534e" stroke="#1c1917" strokeWidth={2} />
        <circle cx={-30} cy={-2} r={7} fill="#57534e" stroke="#1c1917" strokeWidth={2} />
        <line x1={-36} y1={0} x2={-54} y2={10} stroke="#1c1917" strokeWidth={2.5} />
        <path d="M-6 -6 C-4 -30 22 -34 24 -14 C16 -8 4 -6 -6 -6 Z" fill="#e2e8f0" stroke="#475569" strokeWidth={1.5} />
        <path d="M-14 8 L-22 28 M0 8 L-2 30 M14 8 L22 28" stroke="#1c1917" strokeWidth={2} />
      </g>
      <Txt x={338} y={124} size={13}>4 Adult</Txt>
      <Txt x={338} y={140} size={11} fill="#7f1d1d" weight={500}>female bites and</Txt>
      <Txt x={338} y={154} size={11} fill="#7f1d1d" weight={500}>spreads malaria</Txt>
      <Arrow d="M80 240 C94 232 100 230 112 226" />
      <Arrow d="M186 230 C206 232 218 226 232 222" />
      <Arrow d="M262 190 C290 160 310 130 320 100" />
      <Arrow d="M300 60 C220 50 40 60 40 204" />
      <Txt x={170} y={26} size={11} fill="#475569" weight={500}>Female lays eggs on water</Txt>
      <Txt x={200} y={318} size={11.5} fill="#475569" weight={500}>Drain stagnant water to break the life cycle.</Txt>
    </Svg>
  );
}
