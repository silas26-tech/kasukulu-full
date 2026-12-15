import type { ReactNode } from "react";
import { Svg, Txt } from "./DiagramParts";

const INK = "#0f172a";

/** Draws x and y axes with a light grid. Maps maths coordinates to SVG coordinates. */
function Axes({
  xmin, xmax, ymin, ymax, ox, oy, w, h, sx, sy, children,
}: {
  xmin: number; xmax: number; ymin: number; ymax: number;
  ox: number; oy: number; w: number; h: number; sx: number; sy: number; children: ReactNode;
}) {
  const X = (x: number) => ox + (x - xmin) * sx;
  const Y = (y: number) => oy + h - (y - ymin) * sy;
  const xs: number[] = [];
  for (let x = Math.ceil(xmin); x <= xmax; x++) xs.push(x);
  const ys: number[] = [];
  for (let y = Math.ceil(ymin); y <= ymax; y++) ys.push(y);
  return (
    <g>
      {xs.map((x) => <line key={"gx" + x} x1={X(x)} y1={Y(ymin)} x2={X(x)} y2={Y(ymax)} stroke="#e2e8f0" strokeWidth={1} />)}
      {ys.map((y) => <line key={"gy" + y} x1={X(xmin)} y1={Y(y)} x2={X(xmax)} y2={Y(y)} stroke="#e2e8f0" strokeWidth={1} />)}
      <line x1={X(xmin)} y1={Y(0)} x2={X(xmax)} y2={Y(0)} stroke={INK} strokeWidth={2} />
      <line x1={X(0)} y1={Y(ymin)} x2={X(0)} y2={Y(ymax)} stroke={INK} strokeWidth={2} />
      {xs.filter((x) => x !== 0).map((x) => <Txt key={"tx" + x} x={X(x)} y={Y(0) + 15} size={11} weight={500}>{x}</Txt>)}
      {ys.filter((y) => y !== 0).map((y) => <Txt key={"ty" + y} x={X(0) - 8} y={Y(y) + 4} size={11} weight={500} anchor="end">{y}</Txt>)}
      <Txt x={X(xmax) + 2} y={Y(0) - 6} size={13} anchor="end">x</Txt>
      <Txt x={X(0) + 8} y={Y(ymax) + 4} size={13} anchor="start">y</Txt>
      {children}
    </g>
  );
}

export function PythagorasTriangle() {
  const k = 52, x0 = 110, y0 = 240;
  const A = [x0, y0], B = [x0 + 4 * k, y0], C = [x0, y0 - 3 * k];
  return (
    <Svg label="A right-angled triangle with sides 3, 4 and 5" h={290}>
      <path d={`M${A} L${B} L${C} Z`} fill="#dbeafe" stroke="#1d4ed8" strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${x0} ${y0 - 18} h18 v18`} fill="none" stroke={INK} strokeWidth={2} />
      <Txt x={x0 + 2 * k} y={y0 + 24} size={15}>4 cm (b)</Txt>
      <Txt x={x0 - 12} y={y0 - 1.5 * k + 5} size={15} anchor="end">3 cm (a)</Txt>
      <Txt x={x0 + 2 * k + 22} y={y0 - 1.5 * k - 12} size={15} anchor="start">5 cm (c)</Txt>
      <Txt x={x0 + 2 * k + 22} y={y0 - 1.5 * k + 4} size={11.5} anchor="start" fill="#475569" weight={500}>hypotenuse</Txt>
      <Txt x={x0 + 2 * k + 22} y={y0 - 1.5 * k + 18} size={11.5} anchor="start" fill="#475569" weight={500}>(longest side)</Txt>
      <rect x={270} y={20} width={116} height={68} rx={10} fill="#fef3c7" stroke="#b45309" strokeWidth={1.5} />
      <Txt x={328} y={44} size={14}>a² + b² = c²</Txt>
      <Txt x={328} y={62} size={12} weight={500}>9 + 16 = 25</Txt>
      <Txt x={328} y={78} size={12} weight={500}>3² + 4² = 5²  ✓</Txt>
    </Svg>
  );
}

export function TrigTriangle() {
  const x0 = 30, y0 = 244, w = 230, h = 140;
  const B = [x0 + w, y0], C = [x0 + w, y0 - h];
  return (
    <Svg label="Right-angled triangle showing opposite, adjacent and hypotenuse" h={290}>
      <path d={`M${x0} ${y0} L${B} L${C} Z`} fill="#dcfce7" stroke="#15803d" strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${x0 + w - 18} ${y0} v-18 h18`} fill="none" stroke={INK} strokeWidth={2} />
      <path d={`M${x0 + 40} ${y0} A40 40 0 0 0 ${x0 + 34.5} ${y0 - 20}`} fill="none" stroke="#dc2626" strokeWidth={2.5} />
      <Txt x={x0 + 54} y={y0 - 8} size={16} fill="#dc2626" anchor="start">θ</Txt>
      <Txt x={x0 + w / 2} y={y0 + 26} size={14}>Adjacent (next to θ)</Txt>
      <Txt x={x0 + w + 12} y={y0 - h / 2} size={15} anchor="start">Opposite</Txt>
      <Txt x={x0 + w + 12} y={y0 - h / 2 + 16} size={11.5} anchor="start" fill="#475569" weight={500}>(across from θ)</Txt>
      <Txt x={x0 + w / 2 - 34} y={y0 - h / 2 - 14} size={15}>Hypotenuse</Txt>
      <rect x={14} y={14} width={372} height={40} rx={10} fill="#fef3c7" stroke="#b45309" strokeWidth={1.5} />
      <Txt x={80} y={39} size={14}>sin θ = O/H</Txt>
      <Txt x={200} y={39} size={14}>cos θ = A/H</Txt>
      <Txt x={320} y={39} size={14}>tan θ = O/A</Txt>
    </Svg>
  );
}

export function LinearGraph() {
  const sx = 40, sy = 22, ox = 40, oy = 20, w = 7 * sx, h = 13 * sy;
  const X = (x: number) => ox + (x + 3) * sx;
  const Y = (y: number) => oy + h - (y + 4) * sy;
  return (
    <Svg label="Graph of y = 2x + 1" h={320}>
      <Axes xmin={-3} xmax={4} ymin={-4} ymax={9} ox={ox} oy={oy} w={w} h={h} sx={sx} sy={sy}>
        <line x1={X(-2.5)} y1={Y(-4)} x2={X(4)} y2={Y(9)} stroke="#2563eb" strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={X(0)} cy={Y(1)} r={5} fill="#dc2626" />
        <circle cx={X(-0.5)} cy={Y(0)} r={5} fill="#16a34a" />
        <path d={`M${X(1)} ${Y(3)} H${X(2)} V${Y(5)}`} fill="none" stroke="#f59e0b" strokeWidth={2.5} />
        <Txt x={X(1.5)} y={Y(3) + 15} size={12} fill="#b45309">run = 1</Txt>
        <Txt x={X(2) + 6} y={Y(4)} size={12} fill="#b45309" anchor="start">rise = 2</Txt>
      </Axes>
      <rect x={214} y={236} width={176} height={80} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
      <Txt x={224} y={256} size={14} anchor="start" fill="#1d4ed8">y = 2x + 1</Txt>
      <Txt x={224} y={273} size={11.5} anchor="start">y = mx + c</Txt>
      <Txt x={224} y={290} size={11.5} anchor="start" fill="#b45309">m = gradient = 2</Txt>
      <Txt x={224} y={307} size={11.5} anchor="start" fill="#dc2626">c = y-intercept = 1</Txt>
    </Svg>
  );
}

export function QuadraticGraph() {
  const sx = 40, sy = 26, ox = 40, oy = 16, h = 11 * sy;
  const X = (x: number) => ox + (x + 3) * sx;
  const Y = (y: number) => oy + h - (y + 5) * sy;
  const pts: string[] = [];
  for (let x = -2; x <= 4.01; x += 0.1) pts.push(`${X(x).toFixed(1)},${Y(x * x - 2 * x - 3).toFixed(1)}`);
  return (
    <Svg label="Graph of y = x squared minus 2x minus 3" h={330}>
      <Axes xmin={-3} xmax={5} ymin={-5} ymax={6} ox={ox} oy={oy} w={8 * sx} h={h} sx={sx} sy={sy}>
        <line x1={X(1)} y1={Y(-5)} x2={X(1)} y2={Y(6)} stroke="#a855f7" strokeWidth={2} strokeDasharray="6 5" />
        <polyline points={pts.join(" ")} fill="none" stroke="#2563eb" strokeWidth={3.5} strokeLinejoin="round" />
        <circle cx={X(-1)} cy={Y(0)} r={5} fill="#16a34a" />
        <circle cx={X(3)} cy={Y(0)} r={5} fill="#16a34a" />
        <circle cx={X(0)} cy={Y(-3)} r={5} fill="#dc2626" />
        <circle cx={X(1)} cy={Y(-4)} r={6} fill="#f59e0b" />
      </Axes>
      <Txt x={X(1) + 8} y={Y(-4) + 18} size={12} anchor="start" fill="#b45309">Turning point (1, −4)</Txt>
      <Txt x={X(-1.3)} y={Y(0) - 10} size={12} anchor="end" fill="#15803d">Root x = −1</Txt>
      <Txt x={X(3.3)} y={Y(0) - 10} size={12} anchor="start" fill="#15803d">Root x = 3</Txt>
      <Txt x={X(-0.3)} y={Y(-3) + 18} size={12} anchor="end" fill="#dc2626">y-intercept −3</Txt>
      <Txt x={X(1) + 6} y={Y(5.4)} size={11.5} anchor="start" fill="#7e22ce">Line of symmetry x = 1</Txt>
      <Txt x={X(2.9)} y={Y(-2.5)} size={14} anchor="start" fill="#1d4ed8">y = x² − 2x − 3</Txt>
    </Svg>
  );
}

export function AnglesDiagram() {
  return (
    <Svg label="Angles on a straight line and parallel lines" h={366}>
      <Txt x={200} y={20} size={14}>Angles on a straight line add up to 180°</Txt>
      <line x1={20} y1={100} x2={380} y2={100} stroke={INK} strokeWidth={3} />
      <line x1={200} y1={100} x2={270} y2={44} stroke="#2563eb" strokeWidth={3} />
      <path d="M166 100 A34 34 0 0 1 226.5 78.7" fill="none" stroke="#dc2626" strokeWidth={2.5} />
      <path d="M226.5 78.7 A34 34 0 0 1 234 100" fill="none" stroke="#16a34a" strokeWidth={2.5} />
      <Txt x={190} y={86} size={15} fill="#dc2626">a</Txt>
      <Txt x={256} y={92} size={15} fill="#16a34a">b</Txt>
      <Txt x={320} y={84} size={14}>a + b = 180°</Txt>

      <Txt x={200} y={150} size={14}>Parallel lines cut by a transversal</Txt>
      <line x1={30} y1={196} x2={370} y2={196} stroke={INK} strokeWidth={3} />
      <line x1={30} y1={276} x2={370} y2={276} stroke={INK} strokeWidth={3} />
      <path d="M96 190 l8 6 l-8 6 M96 270 l8 6 l-8 6" fill="none" stroke={INK} strokeWidth={2} />
      <line x1={150} y1={160} x2={250} y2={312} stroke="#2563eb" strokeWidth={3} />
      <Txt x={198} y={190} size={15} fill="#dc2626">1</Txt>
      <Txt x={250} y={268} size={15} fill="#dc2626">1</Txt>
      <Txt x={200} y={222} size={15} fill="#16a34a">2</Txt>
      <Txt x={204} y={266} size={15} fill="#16a34a">2</Txt>
      <Txt x={60} y={236} size={12} fill="#475569" weight={500}>Co-interior angles</Txt>
      <Txt x={60} y={252} size={12} fill="#475569" weight={500}>add up to 180°</Txt>
      <Txt x={200} y={336} size={12} fill="#dc2626">Corresponding angles are equal (both marked 1)</Txt>
      <Txt x={200} y={354} size={12} fill="#15803d">Alternate angles are equal (both marked 2)</Txt>
    </Svg>
  );
}

export function CircleParts() {
  const cx = 150, cy = 160, r = 110;
  return (
    <Svg label="Parts of a circle" h={320}>
      {/* sector shading */}
      <path d={`M${cx} ${cy} L${cx + r} ${cy} A${r} ${r} 0 0 0 ${cx + r * Math.cos(-0.9)} ${cy + r * Math.sin(-0.9)} Z`} fill="#fde68a" opacity={0.8} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1d4ed8" strokeWidth={3.5} />
      {/* diameter */}
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={INK} strokeWidth={2} />
      {/* radius to top-right */}
      <line x1={cx} y1={cy} x2={cx + r * Math.cos(-0.9)} y2={cy + r * Math.sin(-0.9)} stroke="#dc2626" strokeWidth={2.5} />
      {/* chord */}
      <line x1={cx - 78} y1={cy - 78} x2={cx + 78} y2={cy - 78} stroke="#16a34a" strokeWidth={2.5} />
      {/* tangent at bottom */}
      <line x1={cx - 90} y1={cy + r} x2={cx + 90} y2={cy + r} stroke="#7c3aed" strokeWidth={2.5} />
      <circle cx={cx} cy={cy} r={4} fill={INK} />
      <circle cx={cx} cy={cy + r} r={4} fill="#7c3aed" />
      <Txt x={cx - 8} y={cy + 18} size={13} anchor="end">Centre</Txt>
      <Txt x={cx + 12} y={cy + 4 + 18} size={13} anchor="start">Diameter</Txt>
      <Txt x={cx + 34} y={cy - 46} size={13} anchor="end" fill="#dc2626">Radius</Txt>
      <Txt x={cx} y={cy - 88} size={13} fill="#15803d">Chord</Txt>
      <Txt x={cx} y={cy + r + 22} size={13} fill="#6d28d9">Tangent (touches once)</Txt>
      <Txt x={cx + r + 14} y={cy - 6} size={13} anchor="start" fill="#92400e">Sector</Txt>
      <Txt x={cx + r + 14} y={cy + 52} size={13} anchor="start" fill="#1d4ed8">Circumference</Txt>
      <Txt x={cx + r + 14} y={cy + 68} size={11} anchor="start" fill="#475569" weight={500}>(distance around)</Txt>
      <rect x={290} y={20} width={100} height={72} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
      <Txt x={340} y={42} size={12}>d = 2r</Txt>
      <Txt x={340} y={60} size={12}>C = πd = 2πr</Txt>
      <Txt x={340} y={78} size={12}>A = πr²</Txt>
    </Svg>
  );
}

export function NumberLineInequality() {
  const x0 = 30, step = 32, y = 120;
  const X = (n: number) => x0 + (n + 5) * step;
  const ticks: ReactNode[] = [];
  for (let n = -5; n <= 5; n++) {
    ticks.push(<line key={"t" + n} x1={X(n)} y1={y - 7} x2={X(n)} y2={y + 7} stroke={INK} strokeWidth={2} />);
    ticks.push(<Txt key={"l" + n} x={X(n)} y={y + 26} size={13} weight={500}>{n}</Txt>);
  }
  return (
    <Svg label="Number line showing the inequality minus 1 less than or equal to x less than 3" h={230}>
      <Txt x={200} y={30} size={15}>−1 ≤ x &lt; 3</Txt>
      <line x1={x0 - 14} y1={y} x2={X(5) + 14} y2={y} stroke={INK} strokeWidth={2.5} />
      <path d={`M${X(5) + 14} ${y} l-9 -5 v10 Z M${x0 - 14} ${y} l9 -5 v10 Z`} fill={INK} />
      {ticks}
      <line x1={X(-1)} y1={y} x2={X(3)} y2={y} stroke="#2563eb" strokeWidth={6} strokeLinecap="butt" />
      <circle cx={X(-1)} cy={y} r={8} fill="#2563eb" stroke="#1d4ed8" strokeWidth={2} />
      <circle cx={X(3)} cy={y} r={8} fill="#fff" stroke="#1d4ed8" strokeWidth={3} />
      <Txt x={X(-1)} y={y - 22} size={12} fill="#1d4ed8">filled dot: −1 is included</Txt>
      <Txt x={392} y={y - 22} size={12} fill="#1d4ed8" anchor="end">open dot: 3 is not included</Txt>
      <Txt x={200} y={196} size={12} fill="#475569" weight={500}>≤ and ≥ use a filled dot · &lt; and &gt; use an open dot</Txt>
    </Svg>
  );
}
