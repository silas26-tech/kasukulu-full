import { Svg, Txt } from "./DiagramParts";

export function LogicGates() {
  const Row = ({ y, name, rows, shape }: { y: number; name: string; rows: string[]; shape: "and" | "or" | "not" }) => (
    <g>
      <Txt x={14} y={y - 34} size={13} anchor="start">{name}</Txt>
      {shape === "and" && <path d={`M60 ${y - 22} H88 A22 22 0 0 1 88 ${y + 22} H60 Z`} fill="#bfdbfe" stroke="#1d4ed8" strokeWidth={2.5} />}
      {shape === "or" && <path d={`M60 ${y - 22} Q96 ${y - 22} 114 ${y} Q96 ${y + 22} 60 ${y + 22} Q74 ${y} 60 ${y - 22} Z`} fill="#bbf7d0" stroke="#15803d" strokeWidth={2.5} />}
      {shape === "not" && (
        <g>
          <path d={`M60 ${y - 20} L106 ${y} L60 ${y + 20} Z`} fill="#fde68a" stroke="#b45309" strokeWidth={2.5} />
          <circle cx={112} cy={y} r={5} fill="#fff" stroke="#b45309" strokeWidth={2.5} />
        </g>
      )}
      {shape === "not" ? (
        <g><line x1={26} y1={y} x2={60} y2={y} stroke="#0f172a" strokeWidth={2.5} /><line x1={117} y1={y} x2={140} y2={y} stroke="#0f172a" strokeWidth={2.5} /><Txt x={20} y={y + 4} size={12}>A</Txt><Txt x={150} y={y + 4} size={12}>Q</Txt></g>
      ) : (
        <g>
          <line x1={26} y1={y - 12} x2={64} y2={y - 12} stroke="#0f172a" strokeWidth={2.5} />
          <line x1={26} y1={y + 12} x2={64} y2={y + 12} stroke="#0f172a" strokeWidth={2.5} />
          <line x1={shape === "and" ? 110 : 114} y1={y} x2={140} y2={y} stroke="#0f172a" strokeWidth={2.5} />
          <Txt x={18} y={y - 8} size={12}>A</Txt><Txt x={18} y={y + 16} size={12}>B</Txt><Txt x={150} y={y + 4} size={12}>Q</Txt>
        </g>
      )}
      {rows.map((r, i) => <Txt key={i} x={240} y={y - 24 + i * 16} size={12} anchor="start" fill="#334155" weight={500}>{r}</Txt>)}
    </g>
  );
  return (
    <Svg label="Logic gates AND, OR and NOT with truth tables" h={340}>
      <Txt x={240} y={16} size={12} anchor="start" fill="#475569">A  B  → Q</Txt>
      <Row y={70} name="AND gate" shape="and" rows={["0  0  → 0", "0  1  → 0", "1  0  → 0", "1  1  → 1"]} />
      <Row y={176} name="OR gate" shape="or" rows={["0  0  → 0", "0  1  → 1", "1  0  → 1", "1  1  → 1"]} />
      <Row y={278} name="NOT gate (A → Q)" shape="not" rows={["0  → 1", "1  → 0"]} />
    </Svg>
  );
}

export function NetworkTopologies() {
  const Pc = ({ x, y }: { x: number; y: number }) => (
    <g>
      <rect x={x - 12} y={y - 9} width={24} height={16} rx={2} fill="#bfdbfe" stroke="#1d4ed8" strokeWidth={2} />
      <line x1={x - 8} y1={y + 12} x2={x + 8} y2={y + 12} stroke="#1d4ed8" strokeWidth={2.5} />
    </g>
  );
  const ring = [[300, 60], [350, 100], [300, 140], [250, 100]];
  return (
    <Svg label="Star, bus and ring network topologies" h={330}>
      <Txt x={80} y={18} size={13}>Star</Txt>
      {[[80, 50], [30, 100], [130, 100], [80, 150]].map(([x, y], i) => <line key={i} x1={80} y1={100} x2={x} y2={y} stroke="#475569" strokeWidth={2} />)}
      <rect x={66} y={88} width={28} height={24} rx={4} fill="#fde68a" stroke="#b45309" strokeWidth={2.5} />
      {[[80, 50], [30, 100], [130, 100], [80, 150]].map(([x, y], i) => <Pc key={i} x={x} y={y} />)}
      <Txt x={80} y={184} size={11.5} fill="#475569" weight={500}>Central switch/hub</Txt>
      <Txt x={300} y={18} size={13}>Ring</Txt>
      {ring.map(([x, y], i) => { const [nx, ny] = ring[(i + 1) % 4]; return <line key={i} x1={x} y1={y} x2={nx} y2={ny} stroke="#475569" strokeWidth={2} />; })}
      {ring.map(([x, y], i) => <Pc key={i} x={x} y={y} />)}
      <Txt x={300} y={184} size={11.5} fill="#475569" weight={500}>Data travels one way round</Txt>
      <Txt x={200} y={214} size={13}>Bus</Txt>
      <line x1={30} y1={250} x2={370} y2={250} stroke="#475569" strokeWidth={4} />
      {[70, 150, 250, 330].map((x, i) => <g key={i}><line x1={x} y1={250} x2={x} y2={228} stroke="#475569" strokeWidth={2} /><Pc x={x} y={218} /></g>)}
      <rect x={20} y={243} width={8} height={14} fill="#0f172a" /><rect x={372} y={243} width={8} height={14} fill="#0f172a" />
      <Txt x={200} y={284} size={11.5} fill="#475569" weight={500}>One main cable (backbone) with a terminator at each end</Txt>
      <Txt x={200} y={312} size={11.5} fill="#475569" weight={500}>Star: if one cable fails only that computer is affected.</Txt>
    </Svg>
  );
}

export function TransformationsDiagram() {
  const S = 22, ox = 200, oy = 170;
  const X = (v: number) => ox + v * S, Y = (v: number) => oy - v * S;
  const tri = (pts: number[][]) => pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(" ");
  const A = [[1, 1], [5, 1], [1, 4]], B = A.map(([x, y]) => [-x, y]);
  return (
    <Svg label="Reflection of a triangle in the y-axis" h={370}>
      {Array.from({ length: 15 }).map((_, i) => <line key={"v" + i} x1={ox + (i - 7) * S} y1={Y(6)} x2={ox + (i - 7) * S} y2={Y(-3)} stroke="#e2e8f0" />)}
      {Array.from({ length: 10 }).map((_, i) => <line key={"h" + i} x1={X(-7)} y1={Y(-3 + i)} x2={X(7)} y2={Y(-3 + i)} stroke="#e2e8f0" />)}
      <line x1={X(-7)} y1={oy} x2={X(7)} y2={oy} stroke="#0f172a" strokeWidth={2} />
      <line x1={ox} y1={Y(6)} x2={ox} y2={Y(-3)} stroke="#dc2626" strokeWidth={3} />
      <Txt x={ox + 4} y={Y(6) + 12} size={12} anchor="start" fill="#dc2626">y-axis (mirror)</Txt>
      <Txt x={X(7) + 2} y={oy + 14} size={12} anchor="end">x</Txt>
      <polygon points={tri(A)} fill="#bfdbfe" fillOpacity={0.8} stroke="#1d4ed8" strokeWidth={2.5} />
      <polygon points={tri(B)} fill="#fecaca" fillOpacity={0.8} stroke="#b91c1c" strokeWidth={2.5} strokeDasharray="6 3" />
      <Txt x={X(1) - 6} y={Y(1) + 14} size={12}>A</Txt>
      <Txt x={X(5) + 10} y={Y(1) + 4} size={12}>B</Txt>
      <Txt x={X(1) - 8} y={Y(4) - 6} size={12}>C</Txt>
      <Txt x={X(-1) + 6} y={Y(1) + 14} size={12}>A′</Txt>
      <Txt x={X(-5) - 12} y={Y(1) + 4} size={12}>B′</Txt>
      <Txt x={X(-1) + 8} y={Y(4) - 6} size={12}>C′</Txt>
      <rect x={14} y={304} width={372} height={62} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
      <Txt x={22} y={322} size={11.5} anchor="start">Reflection: image is the same distance behind the mirror line</Txt>
      <Txt x={22} y={338} size={11.5} anchor="start">Translation: slide by a vector · Rotation: turn about a centre</Txt>
      <Txt x={22} y={354} size={11.5} anchor="start">Enlargement: scale factor and centre. Shape is similar.</Txt>
    </Svg>
  );
}

export function Quadrilaterals() {
  const Q = ({ x, y, name, pts, note }: { x: number; y: number; name: string; pts: string; note: string[] }) => (
    <g transform={`translate(${x} ${y})`}>
      <Txt x={90} y={0} size={13}>{name}</Txt>
      <polygon points={pts} fill="#bfdbfe" fillOpacity={0.8} stroke="#1d4ed8" strokeWidth={2.5} transform="translate(0 10)" />
      {note.map((n, i) => <Txt key={i} x={90} y={96 + i * 14} size={11} fill="#475569" weight={500}>{n}</Txt>)}
    </g>
  );
  return (
    <Svg label="Special quadrilaterals and their properties" h={430}>
      <Q x={10} y={20} name="Square" pts="50,5 130,5 130,75 50,75" note={["4 equal sides, 4 right angles", "Diagonals equal, bisect at 90°"]} />
      <Q x={210} y={20} name="Rectangle" pts="30,10 150,10 150,70 30,70" note={["Opposite sides equal", "4 right angles, equal diagonals"]} />
      <Q x={10} y={160} name="Parallelogram" pts="50,75 150,75 130,5 30,5" note={["Opposite sides equal and parallel", "Opposite angles equal"]} />
      <Q x={210} y={160} name="Rhombus" pts="90,5 140,40 90,75 40,40" note={["4 equal sides", "Diagonals bisect at 90°"]} />
      <Q x={10} y={300} name="Trapezium" pts="70,5 120,5 150,60 30,60" note={["One pair of parallel sides"]} />
      <Q x={210} y={300} name="Kite" pts="90,0 130,25 90,70 50,25" note={["2 pairs of equal adjacent sides", "Diagonals meet at 90°"]} />
    </Svg>
  );
}

export function TAccount() {
  const T = (x: number, title: string) => (
    <g>
      <Txt x={x + 80} y={50} size={13}>{title}</Txt>
      <line x1={x} y1={60} x2={x + 160} y2={60} stroke="#0f172a" strokeWidth={3} />
      <line x1={x + 80} y1={60} x2={x + 80} y2={150} stroke="#0f172a" strokeWidth={3} />
      <Txt x={x + 40} y={80} size={12} fill="#1d4ed8">Debit (Dr)</Txt>
      <Txt x={x + 120} y={80} size={12} fill="#b91c1c">Credit (Cr)</Txt>
    </g>
  );
  return (
    <Svg label="Double entry bookkeeping T-accounts" h={330}>
      <Txt x={200} y={20} size={13}>Cash sale of K500 worth of goods</Txt>
      {T(20, "Cash account")}
      {T(220, "Sales account")}
      <Txt x={60} y={110} size={13} fill="#1d4ed8">K500</Txt>
      <Txt x={260} y={110} size={11.5} fill="#64748b" weight={500}> </Txt>
      <Txt x={340} y={110} size={13} fill="#b91c1c">K500</Txt>
      <path d="M100 124 C120 170 280 170 320 124" fill="none" stroke="#16a34a" strokeWidth={2.5} strokeDasharray="6 4" />
      <Txt x={210} y={182} size={11.5} fill="#15803d">Every debit has an equal credit</Txt>
      <rect x={14} y={206} width={372} height={110} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
      <Txt x={24} y={228} size={12} anchor="start">Debit the account that receives value (Cash)</Txt>
      <Txt x={24} y={250} size={12} anchor="start">Credit the account that gives value (Sales)</Txt>
      <Txt x={24} y={272} size={12} anchor="start">Assets and expenses increase on the debit side</Txt>
      <Txt x={24} y={294} size={12} anchor="start">Income, liabilities and capital increase on the credit side</Txt>
    </Svg>
  );
}
