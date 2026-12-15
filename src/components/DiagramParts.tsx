import type { ReactNode } from "react";

/** A label with a thin leader line pointing at a part of a diagram. (x,y) is the part, (tx,ty) is where the text sits. */
export function Lbl({
  x,
  y,
  tx,
  ty,
  text,
  anchor,
  size = 13,
  w = 400,
}: {
  x: number;
  y: number;
  tx: number;
  ty: number;
  text: string;
  anchor?: "start" | "end" | "middle";
  size?: number;
  /** Width of the drawing, so the text can be kept inside it. */
  w?: number;
}) {
  const a = anchor ?? (tx < x ? "end" : "start");
  const gap = a === "end" ? -4 : a === "start" ? 4 : 0;
  const tw = text.length * size * 0.56 + 8;
  if (a === "end") tx = Math.max(tx, tw);
  else if (a === "start") tx = Math.min(tx, w - tw);
  else tx = Math.min(Math.max(tx, tw / 2 + 4), w - tw / 2 - 4);
  return (
    <g>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke="#334155" strokeWidth={1} />
      <circle cx={x} cy={y} r={2.2} fill="#334155" />
      <text x={tx + gap} y={ty + 4} textAnchor={a} fontSize={size} fill="#0f172a" fontFamily="system-ui, sans-serif" fontWeight={600}>
        {text}
      </text>
    </g>
  );
}

export function Txt({
  x,
  y,
  children,
  size = 13,
  anchor = "middle",
  fill = "#0f172a",
  weight = 600,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  anchor?: "start" | "end" | "middle";
  fill?: string;
  weight?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={fill} fontFamily="system-ui, sans-serif" fontWeight={weight}>
      {children}
    </text>
  );
}

export function Svg({ children, w = 400, h = 320, label }: { children: ReactNode; w?: number; h?: number; label: string }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="w-full h-auto block" xmlns="http://www.w3.org/2000/svg">
      <rect width={w} height={h} fill="#ffffff" />
      {children}
    </svg>
  );
}
