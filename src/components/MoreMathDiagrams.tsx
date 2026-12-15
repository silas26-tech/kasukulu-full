import type { ReactNode } from "react";
import { Svg, Txt } from "./DiagramParts";

const INK = "#0f172a";

export function BearingsDiagram() {
  const cx = 200, cy = 180, R = 120;
  const pt = (deg: number, r = R) => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];
  const B = pt(65), C = pt(230);
  const a1 = pt(65, 44), a2 = pt(230, 62);
  return (
    <Svg label="Bearings measured clockwise from north" h={350}>
      <defs>
        <marker id="bg" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={12} markerHeight={12} orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="#dc2626" />
        </marker>
      </defs>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#e2e8f0" strokeWidth={2} />
      <line x1={cx} y1={cy - R - 18} x2={cx} y2={cy + R + 10} stroke="#64748b" strokeWidth={1.5} strokeDasharray="5 4" />
      <line x1={cx - R - 10} y1={cy} x2={cx + R + 10} y2={cy} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="5 4" />
      <path d={`M${cx} ${cy - R - 16} l-5 10 h10 Z`} fill={INK} />
      <Txt x={cx} y={cy - R - 22} size={15}>N</Txt>
      <Txt x={cx + R + 20} y={cy + 5} size={13} weight={500}>E</Txt>
      <Txt x={cx} y={cy + R + 26} size={13} weight={500}>S</Txt>
      <Txt x={cx - R - 20} y={cy + 5} size={13} weight={500}>W</Txt>
      <line x1={cx} y1={cy} x2={B[0]} y2={B[1]} stroke="#dc2626" strokeWidth={3} markerEnd="url(#bg)" />
      <line x1={cx} y1={cy} x2={C[0]} y2={C[1]} stroke="#2563eb" strokeWidth={3} />
      <path d={`M${cx} ${cy - 44} A44 44 0 0 1 ${a1[0]} ${a1[1]}`} fill="none" stroke="#dc2626" strokeWidth={2.5} />
      <path d={`M${cx} ${cy - 62} A62 62 0 1 1 ${a2[0]} ${a2[1]}`} fill="none" stroke="#2563eb" strokeWidth={2.5} />
      <circle cx={cx} cy={cy} r={5} fill={INK} />
      <Txt x={cx - 12} y={cy + 20} size={14} anchor="end">A</Txt>
      <Txt x={B[0] + 6} y={B[1] - 6} size={14} anchor="start" fill="#b91c1c">B</Txt>
      <Txt x={C[0] - 8} y={C[1] + 14} size={14} anchor="end" fill="#1d4ed8">C</Txt>
      <Txt x={cx + 28} y={cy - 52} size={12.5} anchor="start" fill="#b91c1c">065°</Txt>
      <Txt x={cx + 40} y={cy + 76} size={12.5} anchor="start" fill="#1d4ed8">230°</Txt>
      <Txt x={14} y={20} size={12} anchor="start" fill="#475569" weight={500}>Bearing of B from A = 065°</Txt>
      <Txt x={14} y={36} size={12} anchor="start" fill="#475569" weight={500}>Bearing of C from A = 230°</Txt>
      <Txt x={200} y={344} size={11.5} fill="#475569" weight={500}>Measure clockwise from North · write three figures</Txt>
    </Svg>
  );
}

export function TriangleTypes() {
  const tick = (x1: number, y1: number, x2: number, y2: number) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy);
    const nx = (-dy / l) * 6, ny = (dx / l) * 6;
    return <line x1={mx - nx} y1={my - ny} x2={mx + nx} y2={my + ny} stroke="#dc2626" strokeWidth={2.5} />;
  };
  const tri = (a: number[], b: number[], c: number[], fill: string) => (
    <path d={`M${a} L${b} L${c} Z`} fill={fill} stroke="#1d4ed8" strokeWidth={2.5} strokeLinejoin="round" />
  );
  return (
    <Svg label="Types of triangles" h={362}>
      <g>
        {tri([30, 130], [150, 130], [90, 26], "#dbeafe")}
        {tick(30, 130, 150, 130)}{tick(30, 130, 90, 26)}{tick(150, 130, 90, 26)}
        <Txt x={90} y={154} size={13}>Equilateral</Txt>
        <Txt x={90} y={170} size={11} fill="#475569" weight={500}>3 equal sides · 3 angles of 60°</Txt>
      </g>
      <g>
        {tri([230, 130], [350, 130], [290, 26], "#dcfce7")}
        {tick(230, 130, 290, 26)}{tick(350, 130, 290, 26)}
        <Txt x={290} y={154} size={13}>Isosceles</Txt>
        <Txt x={290} y={170} size={11} fill="#475569" weight={500}>2 equal sides · 2 equal base angles</Txt>
      </g>
      <g>
        {tri([30, 300], [150, 300], [120, 206], "#fef3c7")}
        <Txt x={90} y={324} size={13}>Scalene</Txt>
        <Txt x={90} y={340} size={11} fill="#475569" weight={500}>no equal sides · no equal angles</Txt>
      </g>
      <g>
        {tri([230, 300], [350, 300], [230, 206], "#fce7f3")}
        <path d="M230 286 h14 v14" fill="none" stroke={INK} strokeWidth={2} />
        <Txt x={290} y={324} size={13}>Right-angled</Txt>
        <Txt x={290} y={340} size={11} fill="#475569" weight={500}>one angle of 90°</Txt>
      </g>
    </Svg>
  );
}

export function VennDiagram() {
  return (
    <Svg label="A Venn diagram of two sets A and B" h={300}>
      <defs>
        <clipPath id="clipA"><circle cx={160} cy={150} r={78} /></clipPath>
      </defs>
      <rect x={14} y={30} width={372} height={236} rx={8} fill="#fff" stroke={INK} strokeWidth={2.5} />
      <Txt x={32} y={52} size={15} anchor="start">ξ</Txt>
      <circle cx={160} cy={150} r={78} fill="#bfdbfe" fillOpacity={0.6} stroke="#1d4ed8" strokeWidth={3} />
      <circle cx={240} cy={150} r={78} fill="#fecaca" fillOpacity={0.6} stroke="#dc2626" strokeWidth={3} />
      <circle cx={240} cy={150} r={78} fill="#c4b5fd" stroke="none" clipPath="url(#clipA)" />
      <Txt x={110} y={86} size={16} fill="#1d4ed8">A</Txt>
      <Txt x={290} y={86} size={16} fill="#b91c1c">B</Txt>
      <Txt x={120} y={146} size={15}>1  2</Txt>
      <Txt x={200} y={146} size={15}>3  4</Txt>
      <Txt x={282} y={146} size={15}>5  6</Txt>
      <Txt x={350} y={246} size={15}>7  8</Txt>
      <Txt x={200} y={104} size={12} fill="#4c1d95">A ∩ B</Txt>
      <Txt x={200} y={284} size={11.5} fill="#475569" weight={500}>ξ = {"{1, 2, … 8}"} · A = {"{1, 2, 3, 4}"} · B = {"{3, 4, 5, 6}"} · A ∩ B = {"{3, 4}"}</Txt>
    </Svg>
  );
}

export function SolidShapes() {
  return (
    <Svg label="Cuboid, cylinder, cone and sphere with volume formulae" h={376}>
      {/* cuboid */}
      <g>
        <path d="M30 100 H110 V160 H30 Z" fill="#dbeafe" stroke="#1d4ed8" strokeWidth={2.5} />
        <path d="M30 100 L52 78 H132 L110 100 Z" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth={2.5} />
        <path d="M110 100 L132 78 V138 L110 160 Z" fill="#93c5fd" stroke="#1d4ed8" strokeWidth={2.5} />
        <Txt x={70} y={176} size={12}>l</Txt><Txt x={142} y={116} size={12}>h</Txt><Txt x={30} y={92} size={12}>w</Txt>
        <Txt x={80} y={200} size={13}>Cuboid</Txt>
        <Txt x={80} y={218} size={12} fill="#475569" weight={500}>V = l × w × h</Txt>
      </g>
      {/* cylinder */}
      <g>
        <path d="M250 90 V150 A40 12 0 0 0 330 150 V90" fill="#dcfce7" stroke="#15803d" strokeWidth={2.5} />
        <ellipse cx={290} cy={90} rx={40} ry={12} fill="#bbf7d0" stroke="#15803d" strokeWidth={2.5} />
        <line x1={290} y1={90} x2={330} y2={90} stroke="#dc2626" strokeWidth={2} />
        <Txt x={310} y={84} size={11} fill="#dc2626">r</Txt><Txt x={344} y={126} size={12}>h</Txt>
        <Txt x={290} y={200} size={13}>Cylinder</Txt>
        <Txt x={290} y={218} size={12} fill="#475569" weight={500}>V = πr²h</Txt>
      </g>
      {/* cone */}
      <g>
        <path d="M30 330 L70 262 L110 330" fill="#fef3c7" stroke="#b45309" strokeWidth={2.5} />
        <ellipse cx={70} cy={330} rx={40} ry={11} fill="#fde68a" stroke="#b45309" strokeWidth={2.5} />
        <line x1={70} y1={262} x2={70} y2={330} stroke="#64748b" strokeDasharray="4 3" />
        <Txt x={82} y={300} size={11}>h</Txt>
        <Txt x={70} y={256} size={0.1}> </Txt>
        <Txt x={70} y={354} size={13} >Cone</Txt>
        <Txt x={70} y={246} size={12} fill="#475569" weight={500}>V = ⅓πr²h</Txt>
      </g>
      {/* sphere */}
      <g>
        <circle cx={290} cy={300} r={42} fill="#fce7f3" stroke="#be185d" strokeWidth={2.5} />
        <ellipse cx={290} cy={300} rx={42} ry={11} fill="none" stroke="#be185d" strokeWidth={1.5} strokeDasharray="4 3" />
        <line x1={290} y1={300} x2={332} y2={300} stroke="#dc2626" strokeWidth={2} />
        <Txt x={312} y={294} size={11} fill="#dc2626">r</Txt>
        <Txt x={290} y={354} size={13}>Sphere</Txt>
        <Txt x={290} y={246} size={12} fill="#475569" weight={500}>V = (4/3)πr³</Txt>
      </g>
    </Svg>
  );
}

export function TrigGraphs() {
  const ox = 44, oy = 120, w = 320, amp = 70;
  const X = (d: number) => ox + (d / 360) * w;
  const Y = (v: number) => oy - v * amp;
  const pts = (f: (r: number) => number) => {
    const out: string[] = [];
    for (let d = 0; d <= 360; d += 5) out.push(`${X(d).toFixed(1)},${Y(f((d * Math.PI) / 180)).toFixed(1)}`);
    return out.join(" ");
  };
  return (
    <Svg label="Graphs of sine and cosine from 0 to 360 degrees" h={270}>
      {[-1, 0, 1].map((v) => <line key={v} x1={ox} y1={Y(v)} x2={ox + w} y2={Y(v)} stroke={v === 0 ? INK : "#e2e8f0"} strokeWidth={v === 0 ? 2 : 1} />)}
      {[0, 90, 180, 270, 360].map((d) => (
        <g key={d}>
          <line x1={X(d)} y1={Y(1) - 6} x2={X(d)} y2={Y(-1) + 6} stroke={d === 0 ? INK : "#e2e8f0"} strokeWidth={d === 0 ? 2 : 1} />
          <Txt x={X(d)} y={Y(-1) + 24} size={11.5} weight={500}>{d}°</Txt>
        </g>
      ))}
      {[-1, 1].map((v) => <Txt key={v} x={ox - 6} y={Y(v) + 4} size={11.5} anchor="end" weight={500}>{v}</Txt>)}
      <polyline points={pts(Math.sin)} fill="none" stroke="#2563eb" strokeWidth={3.5} />
      <polyline points={pts(Math.cos)} fill="none" stroke="#dc2626" strokeWidth={3.5} strokeDasharray="7 4" />
      <Txt x={X(45)} y={Y(1) - 4} size={13} fill="#1d4ed8" anchor="start">y = sin x</Txt>
      <Txt x={X(300)} y={Y(1) - 4} size={13} fill="#b91c1c" anchor="start">y = cos x</Txt>
      <Txt x={200} y={236} size={11.5} fill="#475569" weight={500}>Both graphs repeat every 360° and stay between −1 and 1</Txt>
      <Txt x={200} y={254} size={11.5} fill="#475569" weight={500}>sin 90° = 1 · cos 0° = 1 · sin 180° = 0</Txt>
    </Svg>
  );
}

function slice(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1} Z`;
}

export function StatisticsCharts() {
  const bars: [string, number, string][] = [["Maths", 12, "#60a5fa"], ["English", 9, "#4ade80"], ["Science", 15, "#fbbf24"], ["Social St.", 6, "#f87171"]];
  const total = 42;
  const cols = ["#60a5fa", "#4ade80", "#fbbf24", "#f87171"];
  let acc = 0;
  const slices = bars.map(([name, v], i) => {
    const a0 = (acc / total) * Math.PI * 2;
    acc += v;
    const a1 = (acc / total) * Math.PI * 2;
    const mid = (a0 + a1) / 2;
    return { name, v, a0, a1, mid, col: cols[i] };
  });
  const sy = 8;
  const ground = ((): ReactNode => null)();
  return (
    <Svg label="A bar chart and a pie chart of favourite subjects" h={430}>
      {ground}
      <Txt x={200} y={18} size={13}>Bar chart: favourite subject of 42 learners</Txt>
      <line x1={60} y1={30} x2={60} y2={190} stroke={INK} strokeWidth={2} />
      <line x1={60} y1={190} x2={370} y2={190} stroke={INK} strokeWidth={2} />
      {[0, 5, 10, 15].map((v) => (
        <g key={v}>
          <line x1={56} y1={190 - v * sy} x2={370} y2={190 - v * sy} stroke="#e2e8f0" strokeWidth={1} />
          <Txt x={50} y={194 - v * sy} size={10.5} anchor="end" weight={500}>{v}</Txt>
        </g>
      ))}
      <Txt x={66} y={30} size={10.5} weight={500} anchor="start">Frequency</Txt>
      {bars.map(([name, v, col], i) => (
        <g key={name}>
          <rect x={76 + i * 74} y={190 - v * sy} width={50} height={v * sy} fill={col} stroke="#334155" strokeWidth={1.5} />
          <Txt x={101 + i * 74} y={186 - v * sy} size={11.5}>{v}</Txt>
          <Txt x={101 + i * 74} y={206} size={11} weight={500}>{name}</Txt>
        </g>
      ))}
      <Txt x={200} y={246} size={13}>Pie chart of the same data</Txt>
      <g transform="translate(110 340)">
        {slices.map((s) => <path key={s.name} d={slice(0, 0, 70, s.a0, s.a1)} fill={s.col} stroke="#fff" strokeWidth={2} />)}
        {slices.map((s) => (
          <Txt key={s.name} x={Math.sin(s.mid) * 44} y={-Math.cos(s.mid) * 44 + 4} size={11.5}>{Math.round((s.v / total) * 360)}°</Txt>
        ))}
      </g>
      {slices.map((s, i) => (
        <g key={s.name}>
          <rect x={220} y={290 + i * 24} width={14} height={14} fill={s.col} stroke="#334155" strokeWidth={0.8} />
          <Txt x={242} y={302 + i * 24} size={12} anchor="start">{s.name}: {s.v}</Txt>
        </g>
      ))}
      <Txt x={300} y={406} size={11} fill="#475569" weight={500}>angle = (frequency ÷ total) × 360°</Txt>
    </Svg>
  );
}

export function DemandSupply() {
  return (
    <Svg label="Demand and supply curves meeting at the equilibrium price" h={320}>
      <line x1={60} y1={20} x2={60} y2={270} stroke={INK} strokeWidth={2} />
      <line x1={60} y1={270} x2={370} y2={270} stroke={INK} strokeWidth={2} />
      <Txt x={64} y={22} size={12.5} anchor="start">Price (K)</Txt>
      <Txt x={370} y={292} size={12.5} anchor="end">Quantity</Txt>
      <line x1={90} y1={50} x2={330} y2={250} stroke="#2563eb" strokeWidth={4} strokeLinecap="round" />
      <line x1={90} y1={250} x2={330} y2={50} stroke="#dc2626" strokeWidth={4} strokeLinecap="round" />
      <Txt x={338} y={254} size={14} anchor="start" fill="#1d4ed8">D</Txt>
      <Txt x={338} y={50} size={14} anchor="start" fill="#b91c1c">S</Txt>
      <line x1={60} y1={150} x2={210} y2={150} stroke="#64748b" strokeWidth={1.5} strokeDasharray="6 4" />
      <line x1={210} y1={150} x2={210} y2={270} stroke="#64748b" strokeWidth={1.5} strokeDasharray="6 4" />
      <circle cx={210} cy={150} r={6} fill="#f59e0b" stroke="#92400e" strokeWidth={2} />
      <Txt x={52} y={154} size={12} anchor="end">P*</Txt>
      <Txt x={210} y={288} size={12}>Q*</Txt>
      <line x1={216} y1={150} x2={296} y2={150} stroke="#92400e" strokeWidth={1.2} />
      <Txt x={300} y={154} size={12.5} anchor="start" fill="#92400e">Equilibrium</Txt>
      <Txt x={200} y={312} size={11.5} fill="#475569" weight={500}>Where D and S meet, quantity demanded = quantity supplied</Txt>
    </Svg>
  );
}
