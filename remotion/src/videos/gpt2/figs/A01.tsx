// a1 kit (native 1920×1080 helpers) + new A01 figures (bill → end).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, fmt, TXT, Tag, EZ, EIO } from "../hooks";
import { smoothPath } from "../../../scenes/common";
export { rp, lerp, c01, fmt, Tag, EZ, EIO, smoothPath, POS, NEG, C, display };

export const W = 1920, H = 1080;
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
type LP = { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number };
export const L = (p: LP) => TXT({ size: 28, ...p });
export const Hero = (p: LP) => <text x={p.x} y={p.y} fill={p.c ?? "#fff"} fontFamily={display} fontSize={p.size ?? 140} fontWeight={p.w ?? 300} textAnchor={p.a ?? "start"} opacity={p.o ?? 1} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
export const P = (cx: number, cy: number, r: number, a: number) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
export const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => { const [x0, y0] = P(cx, cy, r, a0), [x1, y1] = P(cx, cy, r, a1); return `M${x0},${y0} A${r} ${r} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} ${a1 > a0 ? 1 : 0} ${x1},${y1}`; };
export const poly = (pts: readonly (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
export const W30 = "rgba(255,255,255,0.3)", W15 = "rgba(255,255,255,0.15)", W55 = "rgba(255,255,255,0.55)";
export const gauss = (x: number) => Math.exp(-x * x / 2);
// Box–Muller from a seeded uniform source
export const nrm = (q: () => number) => Math.sqrt(-2 * Math.log(q() + 1e-9)) * Math.cos(2 * Math.PI * q());

// ── bill · logarithmic slide-rule spiral: one turn = ×1000, the cursor climbs to 10⁹
export const LogSpiral: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 740, cy = 500; const R = (d: number) => 58 + d * 33; const A = (d: number) => -Math.PI / 2 + (d / 3) * Math.PI * 2; // d = log10($)
  const draw = rp(t, 0.05, 1.2, EIO) * 9.6; const cur = rp(t, 0.3, Math.max(0.6, b - 0.1), EIO) * 9;
  const ticks: React.ReactNode[] = [];
  for (let e = 0; e < 10; e++) for (let m = 1; m <= 9; m++) { const d = e + Math.log10(m); if (d > draw || d > 9.6) continue; const major = m === 1; const [x0, y0] = P(cx, cy, R(d) - (major ? 16 : 8), A(d)), [x1, y1] = P(cx, cy, R(d) + (major ? 16 : 8), A(d));
    ticks.push(<line key={`${e}-${m}`} x1={x0} y1={y0} x2={x1} y2={y1} stroke={d <= cur ? C.peach : W55} strokeWidth={major ? 3 : 1.6} opacity={d <= cur ? 1 : 0.7} />); }
  const sp = Array.from({ length: 200 }, (_, i) => { const d = (i / 199) * Math.min(9.6, draw); return P(cx, cy, R(d), A(d)); });
  const done = Array.from({ length: 120 }, (_, i) => { const d = (i / 119) * cur; return P(cx, cy, R(d), A(d)); });
  const labels: [number, string][] = [[0, "$1"], [3, "$1K"], [6, "$1M"], [9, "$1B"]];
  const [hx, hy] = P(cx, cy, R(cur), A(cur)); const bil = rp(t, b, 0.5);
  return <Svg>
    <path d={smoothPath(sp)} fill="none" stroke={W30} strokeWidth={1.5} />
    <path d={smoothPath(done)} fill="none" stroke={C.peach} strokeWidth={5} strokeLinecap="round" />
    {ticks}
    {labels.map(([d, s]) => { const [x, y] = P(cx, cy, R(d) + (d === 9 ? 84 : 46), A(d)); return <g key={s} opacity={c01((draw - d) * 3)}><L x={x} y={y + 10} s={s} c={d === 9 ? GOLDc : "#fff"} size={d === 9 ? 40 : 30} w={d === 9 ? 500 : 400} /></g>; })}
    {[1, 2].map((k) => <L key={k} x={P(cx, cy, R(k * 3 - 1.5), A(k * 3 - 1.5))[0]} y={P(cx, cy, R(k * 3 - 1.5) - 42, A(k * 3 - 1.5))[1]} s="×1000" size={24} o={0.55 * c01((draw - k * 3) * 2)} />)}
    <circle cx={hx} cy={hy} r={12} fill="#fff" /><circle cx={hx} cy={hy} r={12 + 26 * ((t * 1.4) % 1)} fill="none" stroke="#fff" opacity={0.7 * (1 - ((t * 1.4) % 1))} />
    <circle cx={hx} cy={hy} r={50 * bil} fill="none" stroke={GOLDc} strokeWidth={3} opacity={bil} />
    <g opacity={rp(t, 0.4)}>
      <Hero x={1290} y={470} s={`10`} size={170} /><Hero x={1290 + 182} y={350} s={`${Math.min(9, Math.floor(cur + 0.02))}`} size={90} c={bil > 0.5 ? GOLDc : "#fff"} />
      <L x={1296} y={540} s="r = a + b·log₁₀ $" a="start" size={34} c="#fff" />
      <L x={1296} y={590} s="one turn = ×1000" a="start" size={28} />
    </g>
    <Tag x={1390} y={680} s="hedge funds · $ billions" bg={C.peach} size={28} o={bil} />
  </Svg>;
};
const GOLDc = "#E9C77B";

// ── gpus · isometric slab 50 × 50 × 10 = 25,000 cells, filling row by row
export const GpuSlab: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const s = 10.4, ox = 560, oy = 300; const cs = 0.866 * s, sn = 0.5 * s;
  const X = (i: number, j: number) => ox + (i - j) * cs, Y = (i: number, j: number, k: number) => oy + (i + j) * sn - k * s;
  const N = 25000; const n = Math.round(N * rp(t, 0.25, Math.max(1, b - 0.2), EIO)); const Lr = Math.floor(n / 2500), rem = n - Lr * 2500, R = Math.floor(rem / 50), Cc = rem % 50;
  const face = (pts: [number, number, number][], fill: string, key: string) => <path key={key} d={poly(pts.map(([i, j, k]) => [X(i, j), Y(i, j, k)] as const)) + " Z"} fill={fill} />;
  const box = (i0: number, i1: number, j0: number, j1: number, k0: number, k1: number, key: string, hot = false) => { if (i1 <= i0 || j1 <= j0 || k1 <= k0) return null; const g: React.ReactNode[] = [];
    g.push(face([[i0, j0, k1], [i1, j0, k1], [i1, j1, k1], [i0, j1, k1]], hot ? "rgba(255,255,255,0.85)" : "rgba(242,211,190,0.62)", key + "t"));
    g.push(face([[i1, j0, k0], [i1, j1, k0], [i1, j1, k1], [i1, j0, k1]], hot ? "rgba(255,255,255,0.55)" : "rgba(242,211,190,0.34)", key + "r"));
    g.push(face([[i0, j1, k0], [i1, j1, k0], [i1, j1, k1], [i0, j1, k1]], hot ? "rgba(255,255,255,0.4)" : "rgba(242,211,190,0.2)", key + "l"));
    const ln: string[] = [];
    for (let i = i0; i <= i1; i++) ln.push(`M${X(i, j0)},${Y(i, j0, k1)} L${X(i, j1)},${Y(i, j1, k1)} L${X(i, j1)},${Y(i, j1, k0)}`);
    for (let j = j0; j <= j1; j++) ln.push(`M${X(i0, j)},${Y(i0, j, k1)} L${X(i1, j)},${Y(i1, j, k1)} L${X(i1, j)},${Y(i1, j, k0)}`);
    for (let k = k0; k <= k1; k++) ln.push(`M${X(i1, j0)},${Y(i1, j0, k)} L${X(i1, j1)},${Y(i1, j1, k)} L${X(i0, j1)},${Y(i0, j1, k)}`);
    g.push(<path key={key + "g"} d={ln.join(" ")} fill="none" stroke="rgba(4,9,13,0.55)" strokeWidth={0.9} />);
    return <g key={key}>{g}</g>; };
  const ghost = [[0, 0, 10], [50, 0, 10], [50, 50, 10], [0, 50, 10]] as [number, number, number][];
  const ghostD = poly(ghost.map(([i, j, k]) => [X(i, j), Y(i, j, k)] as const)) + " Z" + ` M${X(50, 0)},${Y(50, 0, 10)} L${X(50, 0)},${Y(50, 0, 0)} L${X(50, 50)},${Y(50, 50, 0)} L${X(0, 50)},${Y(0, 50, 0)} L${X(0, 50)},${Y(0, 50, 10)} M${X(50, 50)},${Y(50, 50, 0)} L${X(50, 50)},${Y(50, 50, 10)}`;
  const done = n >= N; const glow = rp(t, b, 0.5);
  return <Svg>
    <path d={ghostD} fill="none" stroke="rgba(255,255,255,0.35)" strokeDasharray="6 8" strokeWidth={1.5} />
    {box(0, 50, 0, 50, 0, Lr, "base")}
    {!done && box(0, R, 0, 50, Lr, Lr + 1, "rows")}
    {!done && box(R, R + 1, 0, Cc, Lr, Lr + 1, "cur", true)}
    {/* dimension callouts */}
    <g opacity={rp(t, 0.3)}>
      <L x={(X(50, 0) + X(50, 50)) / 2 + 40} y={(Y(50, 0, 0) + Y(50, 50, 0)) / 2 + 52} s="50" c="#fff" size={30} />
      <L x={(X(0, 50) + X(50, 50)) / 2 - 40} y={(Y(0, 50, 0) + Y(50, 50, 0)) / 2 + 52} s="50" c="#fff" size={30} />
      <L x={X(0, 50) - 40} y={(Y(0, 50, 0) + Y(0, 50, 10)) / 2 + 10} s="10" c="#fff" size={30} />
    </g>
    <g opacity={rp(t, 0.2)}>
      <Hero x={1150} y={470} s={fmt(n)} size={150} c={done ? C.peach : "#fff"} />
      <L x={1158} y={540} s="50 × 50 × 10" a="start" size={36} c="#fff" />
      <L x={1158} y={590} s="1 cell = 1 GPU" a="start" size={28} />
    </g>
    <Tag x={1290} y={680} s="one firm · 25,000+ GPUs" bg={C.peach} size={28} o={glow} />
  </Svg>;
};

// ── answer · a hypothesis test: null bell, rejection tails, the estimate still a "?"
export const Answer: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 300, X1 = 1620, by = 760, sx = (X1 - X0) / 8, hy = 520; const X = (z: number) => (X0 + X1) / 2 + z * sx; const Yd = (z: number) => by - gauss(z) * hy;
  const draw = rp(t, 0.05, 0.9, EIO); const pts = Array.from({ length: 161 }, (_, i) => { const z = -4 + (i / 160) * 8 * draw; return [X(z), Yd(z)] as const; });
  const tail = (s: number) => { const zs = Array.from({ length: 30 }, (_, i) => s * (1.96 + (i / 29) * 2.04)); return poly([[X(zs[0]), by], ...zs.map((z) => [X(z), Yd(z)] as const), [X(zs[29]), by]]) + " Z"; };
  const tl = rp(t, 0.9, 0.5); const scan = rp(t, 1.2, 0.4); const mz = 2.6 * Math.sin(t * 2.3) * Math.exp(-Math.max(0, t - 1.2) * 0.25); const ci = 1.0;
  return <Svg>
    <line x1={X0 - 30} x2={X1 + 30} y1={by} y2={by} stroke={W55} strokeWidth={2} />
    {[-3, -2, -1, 0, 1, 2, 3].map((z) => <g key={z}><line x1={X(z)} x2={X(z)} y1={by} y2={by + 12} stroke={W55} /><L x={X(z)} y={by + 46} s={z === 0 ? "0" : `${z > 0 ? "+" : "−"}${Math.abs(z)}σ`} size={26} /></g>)}
    <path d={tail(1)} fill={NEG} opacity={0.35 * tl} /><path d={tail(-1)} fill={POS} opacity={0.35 * tl} />
    <path d={smoothPath(pts)} fill="none" stroke={C.peach} strokeWidth={4} />
    <line x1={X(0)} x2={X(0)} y1={by} y2={by - hy - 30} stroke="#fff" strokeOpacity={0.4} strokeDasharray="5 8" />
    <g opacity={tl}><L x={X(2.7)} y={Yd(2.7) - 30} s="2.5%" c={NEG} size={30} /><L x={X(-2.7)} y={Yd(-2.7) - 30} s="2.5%" c={POS} size={30} /><L x={X(1.96)} y={by + 84} s="1.96" c="#fff" size={26} /><L x={X(-1.96)} y={by + 84} s="−1.96" c="#fff" size={26} /></g>
    <g opacity={scan}>
      <line x1={X(mz - ci)} x2={X(mz + ci)} y1={by - 120} y2={by - 120} stroke="#fff" strokeWidth={4} />
      {[-1, 1].map((s) => <line key={s} x1={X(mz + s * ci)} x2={X(mz + s * ci)} y1={by - 136} y2={by - 104} stroke="#fff" strokeWidth={4} />)}
      <circle cx={X(mz)} cy={by - 120} r={14} fill="#fff" />
      <circle cx={X(mz)} cy={by - 200} r={36} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="6 6" /><L x={X(mz)} y={by - 186} s="?" c="#fff" size={44} />
    </g>
    <g opacity={rp(t, 0.3)}><L x={X0} y={200} s="H₀ : edge = 0" a="start" size={46} c="#fff" /><L x={X0} y={252} s="z = μ̂ / σ̂" a="start" size={34} /></g>
  </Svg>;
};

// ── cost / fees / burn / one · area = 17,096 trades × $3.05, burnt to one point
export const CostArea: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [bFees, bBurn, bOne] = b; const X0 = 220, X1 = 1500, Y0 = 760, h = 300; const sweep = rp(t, 0.15, Math.max(0.8, bFees + 0.9), EIO);
  const nx = 56, ny = 13; const cw = (X1 - X0) / nx, ch = h / ny; const burn = rp(t, bBurn, 1.0, EIO); const one = rp(t, bOne, 0.75, EIO);
  const tx = 960, ty = 520; const cells: React.ReactNode[] = [];
  if (burn > 0) for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const d = c01(burn * 1.6 - ((nx - 1 - i) / nx) * 0.6 - (j % 3) * 0.05); const x = X0 + i * cw, y = Y0 - (j + 1) * ch;
    const fx = lerp(x, tx - cw / 2, one), fy = lerp(y - d * 60 * Math.sin(i * 1.3 + j), ty - ch / 2, one);
    cells.push(<rect key={`${i}-${j}`} x={fx} y={fy} width={Math.max(0.5, (cw - 2) * (1 - d * 0.55) * (1 - one * 0.9))} height={Math.max(0.5, (ch - 2) * (1 - d * 0.55) * (1 - one * 0.9))} rx={2} fill={d > 0.5 ? C.peach : NEG} opacity={(1 - d * 0.35) * (1 - one * 0.6)} />); }
  const val = Math.round(52143 * sweep);
  return <Svg><g opacity={1 - one}>
    <line x1={X0} x2={X1 + 40} y1={Y0} y2={Y0} stroke={W55} strokeWidth={2} /><line x1={X0} x2={X0} y1={Y0} y2={Y0 - h - 60} stroke={W55} strokeWidth={2} />
    <L x={X0 - 18} y={Y0 - h + 10} s="$3.05" a="end" c="#fff" size={30} /><L x={X0 - 18} y={Y0 + 10} s="$0" a="end" size={28} />
    <L x={X0} y={Y0 + 50} s="0" size={28} /><L x={X1} y={Y0 + 50} s="17,096" c="#fff" size={30} /><L x={(X0 + X1) / 2} y={Y0 + 50} s="trades · 2026" size={28} />
    <L x={X0 - 18} y={Y0 - h - 40} s="$ / trade" a="end" size={26} /></g>
    {burn <= 0 && <rect x={X0} y={Y0 - h} width={(X1 - X0) * sweep} height={h} fill={NEG} opacity={0.82} />}
    {burn <= 0 && Array.from({ length: Math.floor(nx * sweep) }, (_, i) => <line key={i} x1={X0 + (i + 1) * cw} x2={X0 + (i + 1) * cw} y1={Y0 - h} y2={Y0} stroke="rgba(4,9,13,0.25)" />)}
    {burn <= 0 && sweep < 1 && <line x1={X0 + (X1 - X0) * sweep} x2={X0 + (X1 - X0) * sweep} y1={Y0 - h - 20} y2={Y0 + 10} stroke="#fff" strokeWidth={3} />}
    {cells}
    <g opacity={1 - one}><Hero x={X0} y={330} s={`−$${fmt(val)}`} size={150} c={sweep > 0.98 ? NEG : "#fff"} />
      <L x={X0 + 6} y={392} s="17,096 × $3.05" a="start" size={36} c="#fff" o={rp(t, 0.4)} /></g>
    <Tag x={X0 + 640} y={378} s="paid in fees" bg={NEG} size={30} o={rp(t, bBurn - 0.3) * (1 - one)} />
    <g opacity={one}><circle cx={tx} cy={ty} r={16} fill="#fff" /><circle cx={tx} cy={ty} r={16 + 60 * one} fill="none" stroke="#fff" strokeOpacity={0.5 * (1 - one * 0.5)} strokeWidth={2} />
      <Hero x={tx} y={ty - 70} s="1" size={180} a="middle" /></g>
  </Svg>;
};
