// 05_sizes — native 1920×1080 figures. Shared helpers for a2's acts (A05, A06, A07, A11) live at the top.
import React from "react";
import { Easing } from "remotion";
import { C, display, mono, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, TXT, Tag, EZ, EIO, LILAC, TEAL, GOLD } from "../hooks";
import { SRC } from "../data";

export const FW = 1920, FH = 1080;
export const LIN = Easing.linear;
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={FW} height={FH} viewBox={`0 0 ${FW} ${FH}`} style={{ overflow: "visible" }}>{children}</svg>;
export const L = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number }) => <TXT {...p} size={p.size ?? 28} />;
export const Big = (p: { x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number }) =>
  <text x={p.x} y={p.y} fill={p.c ?? "#fff"} fontFamily={display} fontWeight={300} fontSize={p.size ?? 120} letterSpacing="-0.04em" textAnchor={p.a ?? "start"} opacity={p.o ?? 1} style={{ fontVariantNumeric: "tabular-nums" }}>{p.s}</text>;
export const Code = (p: { x: number; y: number; s: string; size?: number; c?: string; o?: number; a?: "start" | "middle" | "end" }) =>
  <text x={p.x} y={p.y} fill={p.c ?? "#fff"} fontFamily={mono} fontSize={p.size ?? 34} textAnchor={p.a ?? "start"} opacity={p.o ?? 1}>{p.s}</text>;
export const P = (a: number, r: number, cx: number, cy: number) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
export const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => { if (Math.abs(a1 - a0) < 1e-4) return ""; const [x0, y0] = P(a0, r, cx, cy), [x1, y1] = P(a1, r, cx, cy); return `M${x0},${y0} A${r} ${r} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} ${a1 > a0 ? 1 : 0} ${x1},${y1}`; };
export const wedge = (cx: number, cy: number, r: number, a0: number, a1: number) => { if (Math.abs(a1 - a0) < 1e-4) return ""; const [x0, y0] = P(a0, r, cx, cy), [x1, y1] = P(a1, r, cx, cy); return `M${cx},${cy} L${x0},${y0} A${r} ${r} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} 1 ${x1},${y1} Z`; };
export const lg = Math.log10;
export const sup = (n: number) => String(n).split("").map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹⁻"[d === "-" ? 10 : +d]).join("");
export const W = (a: number) => `rgba(255,255,255,${a})`;
// gaussian-ish noise
export const gauss = (q: () => number) => { let s = 0; for (let i = 0; i < 6; i++) s += q(); return (s - 3) / 0.7071; };
export const walk = (seed: number, n: number, vol = 1, drift = 0) => { const q = rng(seed); const o = [0]; for (let i = 1; i < n; i++) o.push(o[i - 1] + gauss(q) * vol + drift); return o; };
// draw-on helper for a path
export const draw = (d: string, e: number, stroke: string, sw = 3, extra: React.SVGProps<SVGPathElement> = {}) => <path d={d} fill="none" stroke={stroke} strokeWidth={sw} pathLength={1} strokeDasharray={`${Math.max(0, e)} 1`} strokeLinecap="round" strokeLinejoin="round" {...extra} />;
// log axis helper: ticks at each decade
export const LogAxisX = (p: { x0: number; x1: number; y: number; d0: number; d1: number; o?: number; lab?: boolean; sub?: boolean }) => {
  const X = (d: number) => p.x0 + ((d - p.d0) / (p.d1 - p.d0)) * (p.x1 - p.x0);
  const out: React.ReactNode[] = [<line key="ax" x1={p.x0} x2={p.x1} y1={p.y} y2={p.y} stroke={W(0.45)} strokeWidth={1.5} />];
  for (let d = p.d0; d <= p.d1; d++) { out.push(<line key={d} x1={X(d)} x2={X(d)} y1={p.y} y2={p.y + 12} stroke={W(0.6)} />); if (p.lab !== false) out.push(<L key={`l${d}`} x={X(d)} y={p.y + 44} s={`10${sup(d)}`} size={26} />);
    if (p.sub !== false && d < p.d1) for (let m = 2; m < 10; m++) out.push(<line key={`${d}-${m}`} x1={X(d + lg(m))} x2={X(d + lg(m))} y1={p.y} y2={p.y + 6} stroke={W(0.3)} />); }
  return <g opacity={p.o ?? 1}>{out}</g>;
};
// 60-minute dial used for training times
export const Dial = (p: { x: number; y: number; r: number; min: number; e: number; prev?: number[]; o?: number; col?: string }) => {
  const a0 = -Math.PI / 2; const A = (m: number) => a0 + (m / 60) * Math.PI * 2;
  return <g opacity={p.o ?? 1}>
    <circle cx={p.x} cy={p.y} r={p.r} fill="none" stroke={W(0.18)} strokeWidth={2} />
    {Array.from({ length: 60 }, (_, i) => { const [x1, y1] = P(A(i), p.r - 4, p.x, p.y), [x2, y2] = P(A(i), p.r - (i % 5 === 0 ? 22 : 11), p.x, p.y); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(i % 15 === 0 ? 0.8 : 0.35)} strokeWidth={i % 5 === 0 ? 2.5 : 1.2} />; })}
    {(p.prev ?? []).map((m, i) => <path key={i} d={wedge(p.x, p.y, p.r - 30, a0, A(m))} fill={W(0.1)} stroke={W(0.3)} />)}
    <path d={wedge(p.x, p.y, p.r - 30, a0, A(p.min * p.e))} fill={p.col ?? C.peach} fillOpacity={0.35} stroke={p.col ?? C.peach} strokeWidth={2.5} />
    {(() => { const [hx, hy] = P(A(p.min * p.e), p.r - 26, p.x, p.y); return <><line x1={p.x} y1={p.y} x2={hx} y2={hy} stroke="#fff" strokeWidth={4} strokeLinecap="round" /><circle cx={p.x} cy={p.y} r={7} fill="#fff" /></>; })()}
  </g>;
};
export const PARAMS = SRC.sizes.map((s) => s[1]);
export const SIZE_COL = [TEAL, LILAC, C.peach, GOLD];
export const SIZE_LAB = ["134K", "861K", "4.9M", "25.5M"];

type F = { t: number; b?: number[] };

// 1 · Four sizes as nested squares, area ∝ parameters
export const FourSquares: React.FC<F> = ({ t, b = [1.84] }) => {
  const S = 640, x0 = 520, y0 = 880; const side = PARAMS.map((p) => S * Math.sqrt(p / PARAMS[3])); const g = rp(t, 0, 1.4, EIO);
  const n = side.filter((_, i) => t > b[0] + i * 0.42).length;
  return <Svg>
    {Array.from({ length: 21 }, (_, i) => <g key={i}><line x1={x0 + i * 32} x2={x0 + i * 32} y1={y0} y2={y0 - S * g} stroke={W(0.07)} /><line x1={x0} x2={x0 + S * g} y1={y0 - i * 32} y2={y0 - i * 32} stroke={W(0.07)} /></g>)}
    <line x1={x0} y1={y0} x2={x0 + (S + 40) * g} y2={y0 - (S + 40) * g} stroke={W(0.35)} strokeDasharray="4 8" />
    {side.map((s, i) => { const e = rp(t, b[0] + i * 0.42, 0.6, EIO); const col = SIZE_COL[i];
      return <g key={i} opacity={c01(e * 3)}><rect x={x0} y={y0 - s * e} width={s * e} height={s * e} fill={col} fillOpacity={0.1} stroke={col} strokeWidth={2.5} />
        <circle cx={x0 + s * e} cy={y0 - s * e} r={8} fill={col} />
        <L x={x0 + s * e + 18} y={y0 - s * e - 12 + (i < 2 ? (i === 0 ? 22 : 0) : 0)} s={SIZE_LAB[i]} c={col} size={30} a="start" o={rp(t, b[0] + i * 0.42 + 0.3)} /></g>; })}
    <L x={x0 - 18} y={y0 + 8} s="0" a="end" size={24} o={g} />
    <Big x={1330} y={560} s={String(Math.max(n, 0))} size={260} o={rp(t, b[0] - 0.2)} />
    <L x={1340} y={630} s="sizes" a="start" size={32} o={rp(t, b[0])} />
    <L x={1340} y={720} s="side = √N" a="start" c="#fff" size={40} o={rp(t, 0.4)} />
    <L x={1340} y={770} s="area = N" a="start" size={30} o={rp(t, 0.7)} />
  </Svg>;
};

// 2 · Parameters are knobs: gradient descent on a loss surface, two dials turning
export const Knobs: React.FC<F> = ({ t }) => {
  const cx = 700, cy = 480, U = 140, th = -Math.PI / 6; const l1 = 1, l2 = 8, eta = 0.2;
  const XY = (u: number, v: number) => [cx + U * (u * Math.cos(th) - v * Math.sin(th)), cy + U * (u * Math.sin(th) + v * Math.cos(th))] as const;
  const path: [number, number][] = [[-2.9, 1.15]]; for (let k = 0; k < 24; k++) { const [u, v] = path[k]; path.push([u * (1 - eta * l1), v * (1 - eta * l2)]); }
  const prog = rp(t, 0.6, 3.3, LIN) * 24; const k = Math.floor(prog), fr = prog - k; const cur = k >= 24 ? path[24] : [lerp(path[k][0], path[k + 1][0], fr), lerp(path[k][1], path[k + 1][1], fr)];
  const lev = rp(t, 0, 1.0, EIO);
  const quiver: React.ReactNode[] = []; for (let gx = -3.4; gx <= 3.41; gx += 0.62) for (let gy = -1.5; gy <= 1.51; gy += 0.5) { const gu = -l1 * gx, gv = -l2 * gy; const m = Math.hypot(gu, gv); const sc = Math.min(0.26, m * 0.05) / (m || 1);
    const [x1, y1] = XY(gx, gy), [x2, y2] = XY(gx + gu * sc, gy + gv * sc); quiver.push(<line key={`${gx}-${gy}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(0.28)} strokeWidth={1.6} markerEnd="url(#kArr)" opacity={rp(t, 0.3 + Math.abs(gx) * 0.08, 0.5)} />); }
  const pts = path.slice(0, Math.min(25, k + 1)).map(([u, v]) => XY(u, v)); const cxy = XY(cur[0], cur[1]);
  const loss = path.map(([u, v]) => 0.5 * (l1 * u * u + l2 * v * v)); const lx = (i: number) => 1250 + (i / 24) * 420, ly = (v: number) => 870 - (v / loss[0]) * 150;
  const dial = (x: number, y: number, val: number, lab: string) => { const a = -Math.PI / 2 + val * 1.1; const [hx, hy] = P(a, 82, x, y);
    return <g>{Array.from({ length: 36 }, (_, i) => { const aa = (i / 36) * Math.PI * 2; const [a1, b1] = P(aa, 100, x, y), [a2, b2] = P(aa, i % 3 ? 92 : 86, x, y); return <line key={i} x1={a1} y1={b1} x2={a2} y2={b2} stroke={W(i % 3 ? 0.3 : 0.7)} strokeWidth={1.5} />; })}
      <circle cx={x} cy={y} r={68} fill="none" stroke={W(0.25)} strokeWidth={10} /><path d={arc(x, y, 68, -Math.PI / 2, a)} fill="none" stroke={C.peach} strokeWidth={10} />
      <line x1={x} y1={y} x2={hx} y2={hy} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><circle cx={x} cy={y} r={9} fill="#fff" /><L x={x} y={y + 150} s={lab} c="#fff" size={40} /></g>; };
  return <Svg>
    <defs><marker id="kArr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill={W(0.5)} /></marker></defs>
    {quiver}
    {Array.from({ length: 9 }, (_, i) => { const rx = U * 0.42 * (i + 1); return <ellipse key={i} cx={cx} cy={cy} rx={rx * c01(lev * 9 - i * 0.6 + 0.6)} ry={rx * Math.sqrt(l1 / l2) * c01(lev * 9 - i * 0.6 + 0.6)} transform={`rotate(${(th * 180) / Math.PI} ${cx} ${cy})`} fill={C.peach} fillOpacity={0.025} stroke={C.peach} strokeOpacity={0.15 + 0.06 * (8 - i)} strokeWidth={1.6} />; })}
    <path d={pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ") + ` L${cxy[0]},${cxy[1]}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" opacity={prog > 0 ? 1 : 0} />
    {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={4.5} fill={C.peach} />)}
    <circle cx={cxy[0]} cy={cxy[1]} r={26} fill={C.peach} opacity={0.2} /><circle cx={cxy[0]} cy={cxy[1]} r={10} fill="#fff" />
    <circle cx={cx} cy={cy} r={6} fill={POS} opacity={lev} />
    <L x={1240} y={190} s="θ ← θ − η ∇L(θ)" c="#fff" size={46} a="start" o={rp(t, 0.2)} />
    <g opacity={rp(t, 0.5)}>{dial(1340, 420, cur[0], "θ₁")}{dial(1640, 420, cur[1] * 1.8, "θ₂")}</g>
    <g opacity={rp(t, 0.8)}><line x1={1250} x2={1670} y1={870} y2={870} stroke={W(0.35)} /><L x={1240} y={730} s="L" a="end" size={28} />
      <path d={smoothPath(loss.slice(0, Math.min(25, k + 2)).map((v, i) => [lx(i), ly(v)] as const))} fill="none" stroke={NEG} strokeWidth={3} /></g>
  </Svg>;
};

// 3 · GPT-3: 175 billion knobs as an isometric cube, refined to 5,593 per edge; the tiny model is one speck at its corner
export const Cube: React.FC<F> = ({ t }) => {
  const a = 290, ox = 560, oy = 470; const I = (x: number, y: number, z: number) => [ox + (x - y) * 0.866 * a, oy + (x + y) * 0.5 * a - z * a] as const;
  const poly = (pts: (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ") + " Z";
  const lvl = rp(t, 0.25, 2.4, EIO) * 6; const n = Math.pow(2, Math.floor(lvl) + 1); const fadeN = lvl - Math.floor(lvl);
  const lines: React.ReactNode[] = []; for (let i = 1; i < n; i++) { const f = i / n; const o = (i % 2 === 1 ? fadeN : 1) * (n > 32 ? 0.35 : 0.55);
    const seg = (p: readonly [number, number], q: readonly [number, number], k: string) => lines.push(<line key={k + i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={W(o)} strokeWidth={n > 32 ? 0.6 : 1} />);
    seg(I(f, 0, 1), I(f, 1, 1), "ta"); seg(I(0, f, 1), I(1, f, 1), "tb"); seg(I(1, f, 0), I(1, f, 1), "ra"); seg(I(1, 0, f), I(1, 1, f), "rb"); seg(I(f, 1, 0), I(f, 1, 1), "la"); seg(I(0, 1, f), I(1, 1, f), "lb"); }
  const e = rp(t, 0, 0.7, EIO); const front = I(1, 1, 0); const v = 175e9 * rp(t, 0.25, 2.4, EIO);
  return <Svg>
    <g opacity={e}>
      <path d={poly([I(0, 0, 1), I(1, 0, 1), I(1, 1, 1), I(0, 1, 1)])} fill={C.peach} fillOpacity={0.2} stroke={C.peach} strokeWidth={2.5} />
      <path d={poly([I(1, 0, 0), I(1, 1, 0), I(1, 1, 1), I(1, 0, 1)])} fill={C.peach} fillOpacity={0.1} stroke={C.peach} strokeWidth={2.5} />
      <path d={poly([I(0, 1, 0), I(1, 1, 0), I(1, 1, 1), I(0, 1, 1)])} fill={C.peach} fillOpacity={0.05} stroke={C.peach} strokeWidth={2.5} />
      {lines}
    </g>
    <g opacity={rp(t, 2.3)}><circle cx={front[0]} cy={front[1]} r={3.5} fill={TEAL} /><circle cx={front[0]} cy={front[1]} r={14 + 26 * ((t * 0.8) % 1)} fill="none" stroke={TEAL} strokeWidth={2} opacity={1 - ((t * 0.8) % 1)} />
      <line x1={front[0] + 10} y1={front[1] + 6} x2={front[0] + 150} y2={front[1] + 60} stroke={W(0.4)} /><L x={front[0] + 160} y={front[1] + 70} s="134K ≈ 51³" c={TEAL} size={32} a="start" /></g>
    <Tag x={1100} y={290} s="GPT-3" size={30} o={rp(t, 0.1)} />
    <Big x={1000} y={450} s={fmt(Math.round(v / 1e6) * 1e6)} size={100} />
    <L x={1004} y={520} s="parameters" a="start" size={30} o={rp(t, 0.3)} />
    <L x={1004} y={640} s={`${n} × ${n} × ${n}`} a="start" size={40} c={W(0.8)} o={rp(t, 0.3) * (1 - rp(t, 2.6))} />
    <L x={1004} y={640} s="≈ 5,593³" a="start" size={56} c={C.peach} o={rp(t, 2.6)} />
  </Svg>;
};

// 4 · Tiny: a 366 × 366 weight matrix filling in; a 2-minute training dial
export const SizeTiny: React.FC<F> = ({ t, b = [3.4] }) => {
  const n = 32, cs = 15.6, x0 = 240, y0 = 220; const rows = rp(t, 0.05, 1.5, LIN) * n; const train = c01((t - b[0]) / 1.1); const ph = Math.min(t, b[0] + 1.1) * 2.2;
  const q = rng(51); const base = Array.from({ length: n * n }, () => q() * 2 - 1);
  const cells: React.ReactNode[] = []; for (let i = 0; i < n; i++) { if (i > rows) break; for (let j = 0; j < n; j++) { const w = 0.55 * Math.sin(i * 0.47 + j * 0.21 + ph * 0.6) * Math.cos(j * 0.37 - i * 0.12) + 0.45 * base[i * n + j] * (1 - 0.5 * train) + (t > b[0] ? 0.15 * Math.sin(ph * 3 + i + j) : 0);
    cells.push(<rect key={i * n + j} x={x0 + j * cs} y={y0 + i * cs} width={cs - 2} height={cs - 2} rx={2} fill={w >= 0 ? POS : NEG} opacity={c01(rows - i) * (0.15 + 0.8 * Math.min(1, Math.abs(w)))} />); } }
  const S = n * cs;
  return <Svg>
    {cells}
    <g opacity={rp(t, 0.6)}><path d={`M${x0},${y0 - 20} L${x0},${y0 - 32} L${x0 + S},${y0 - 32} L${x0 + S},${y0 - 20}`} fill="none" stroke={W(0.5)} /><L x={x0 + S / 2} y={y0 - 46} s="366" c="#fff" size={30} />
      <path d={`M${x0 - 20},${y0} L${x0 - 32},${y0} L${x0 - 32},${y0 + S} L${x0 - 20},${y0 + S}`} fill="none" stroke={W(0.5)} /><L x={x0 - 46} y={y0 + S / 2 + 10} s="366" c="#fff" size={30} a="end" /></g>
    <L x={x0} y={y0 + S + 56} s="1 cell = 1 knob block" a="start" size={24} o={rp(t, 0.9) * 0.8} />
    <Tag x={930} y={250} s="Tiny" size={30} bg={TEAL} o={rp(t, 0.1)} />
    <Big x={860} y={410} s={fmt(Math.round(133952 * rp(t, 0.05, 1.5, EIO)))} size={130} />
    <L x={866} y={470} s="≈ 366²" a="start" size={34} c={W(0.8)} o={rp(t, 1.4)} />
    <Dial x={1520} y={660} r={170} min={2} e={rp(t, b[0], 1.0, EIO)} o={0.35 + 0.65 * rp(t, b[0] - 0.4)} col={TEAL} />
    <L x={1520} y={890} s="< 2 min" c={TEAL} size={44} o={rp(t, b[0] + 0.4)} />
  </Svg>;
};

// 5 · Small: one dot = 1,000 parameters; the tiny square inside, ×6.4; a 9-minute dial
export const SizeSmall: React.FC<F> = ({ t, b = [2.83] }) => {
  const G = 30, sp = 17.5, x0 = 250, y0 = 300; const pts = React.useMemo(() => { const o: [number, number][] = []; for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) o.push([i, j]); return o.sort((p, q) => Math.max(...p) - Math.max(...q) || Math.atan2(p[1] + 0.5, p[0] + 0.5) - Math.atan2(q[1] + 0.5, q[0] + 0.5)).slice(0, 861); }, []);
  const shown = Math.floor(rp(t, 0.05, 1.9, EIO) * 861); const X = (i: number) => x0 + i * sp, Y = (j: number) => y0 + (G - 1 - j) * sp;
  const st = Math.sqrt(134) * sp, ss = Math.sqrt(861) * sp;
  return <Svg>
    {pts.slice(0, shown).map(([i, j], k) => <circle key={k} cx={X(i)} cy={Y(j)} r={k >= shown - 30 ? 5.5 : 4} fill={k < 134 ? TEAL : LILAC} opacity={k < 134 ? 0.95 : 0.8} />)}
    <rect x={x0 - sp / 2} y={Y(0) + sp / 2 - st} width={st} height={st} fill="none" stroke={TEAL} strokeWidth={2.5} opacity={rp(t, 0.5)} />
    <rect x={x0 - sp / 2} y={Y(0) + sp / 2 - ss * rp(t, 1.7, 0.5)} width={ss * rp(t, 1.7, 0.5)} height={ss * rp(t, 1.7, 0.5)} fill="none" stroke={LILAC} strokeWidth={2.5} />
    <L x={x0 + st + 10} y={Y(0) + sp / 2 - st + 30} s="134" c={TEAL} size={28} a="start" o={rp(t, 0.6)} />
    <L x={x0} y={y0 - 34} s="1 dot = 1,000 knobs" a="start" size={26} o={rp(t, 0.3)} />
    <Tag x={930} y={250} s="Small" size={30} bg={LILAC} o={rp(t, 0.1)} />
    <Big x={860} y={410} s={fmt(Math.round(860992 * rp(t, 0.05, 1.9, EIO)))} size={130} />
    <L x={866} y={480} s="× 6.4 the tiny" a="start" size={34} c={LILAC} o={rp(t, 1.8)} />
    <Dial x={1520} y={680} r={160} min={9} e={rp(t, b[0], 0.9, EIO)} prev={[2]} o={0.35 + 0.65 * rp(t, b[0] - 0.5)} col={LILAC} />
    <L x={1290} y={690} s="9 min" c={LILAC} size={48} a="end" o={rp(t, b[0] + 0.4)} />
  </Svg>;
};

// 6 · Medium: polar plot — radius = log N, sweep = training minutes
export const SizeMedium: React.FC<F> = ({ t, b = [2.2] }) => {
  const cx = 660, cy = 520, R0 = 4, R1 = 8, Rm = 360; const r = (p: number) => ((lg(p) - R0) / (R1 - R0)) * Rm; const a0 = -Math.PI / 2; const A = (m: number) => a0 + (m / 60) * Math.PI * 2;
  const g = rp(t, 0, 0.8, EIO); const grow = rp(t, 0.3, 1.4, EIO); const sw = rp(t, b[0], 1.0, EIO);
  return <Svg>
    {[5, 6, 7, 8].map((d) => <g key={d} opacity={g}><circle cx={cx} cy={cy} r={((d - R0) / (R1 - R0)) * Rm} fill="none" stroke={W(0.16)} strokeDasharray="3 7" /><L x={cx + 8} y={cy - ((d - R0) / (R1 - R0)) * Rm - 8} s={`10${sup(d)}`} size={22} a="start" o={0.7} /></g>)}
    {Array.from({ length: 12 }, (_, i) => { const [x1, y1] = P(A(i * 5), 40, cx, cy), [x2, y2] = P(A(i * 5), Rm + 10, cx, cy); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(0.08)} opacity={g} />; })}
    {[0, 15, 30, 45].map((m) => { const [x, y] = P(A(m), Rm + 40, cx, cy); return <L key={m} x={x} y={y + 9} s={`${m}′`} size={24} o={g * 0.8} />; })}
    {[2, 9].map((m, i) => <path key={i} d={wedge(cx, cy, r(PARAMS[i]), a0, A(m))} fill={SIZE_COL[i]} fillOpacity={0.3} stroke={SIZE_COL[i]} strokeWidth={2} opacity={rp(t, 0.15 + i * 0.15)} />)}
    <line x1={cx} y1={cy} x2={cx} y2={cy - r(PARAMS[2]) * grow} stroke={C.peach} strokeWidth={5} strokeLinecap="round" />
    <path d={wedge(cx, cy, r(PARAMS[2]), a0, A(24 * sw))} fill={C.peach} fillOpacity={0.28} stroke={C.peach} strokeWidth={3} />
    <circle cx={cx} cy={cy - r(PARAMS[2]) * grow} r={8} fill="#fff" />
    <L x={cx} y={cy + Rm + 80} s="r = log N · θ = minutes" size={26} o={g * 0.8} />
    <Tag x={1220} y={250} s="Medium" size={30} bg={C.peach} o={rp(t, 0.1)} />
    <Big x={1130} y={420} s={fmt(Math.round(4874304 * grow))} size={130} />
    <Big x={1130} y={600} s="24 min" size={110} c={C.peach} o={sw} />
  </Svg>;
};

// 7 · Large: an Archimedean spiral clock — 61 minutes overruns one full turn
export const SizeLarge: React.FC<F> = ({ t, b = [2.55] }) => {
  const cx = 660, cy = 500; const rr = (m: number) => 110 + m * 3.9; const A = (m: number) => -Math.PI / 2 + (m / 60) * Math.PI * 2;
  const sp = (m0: number, m1: number) => smoothPath(Array.from({ length: Math.max(2, Math.ceil((m1 - m0) * 2)) + 1 }, (_, i) => { const m = m0 + ((m1 - m0) * i) / Math.max(2, Math.ceil((m1 - m0) * 2)); return P(A(m), rr(m), cx, cy); }));
  const g = rp(t, 0, 0.9, EIO); const sw = rp(t, b[0], 1.0, EIO); const pre = rp(t, 0.35, 1.6, EIO) * 61 * 0.0; void pre;
  const end = 61 * Math.max(sw, rp(t, 0.4, 1.8, EIO) * 0.5);
  return <Svg>
    {draw(sp(0, 66), g, W(0.18), 22)}
    {Array.from({ length: 60 }, (_, i) => { const [x1, y1] = P(A(i), rr(66) + 24, cx, cy), [x2, y2] = P(A(i), rr(66) + (i % 5 ? 32 : 42), cx, cy); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(i % 15 ? 0.3 : 0.8)} opacity={g} />; })}
    {[2, 9, 24].map((m, i) => { const [x, y] = P(A(m), rr(m), cx, cy); return <g key={i} opacity={rp(t, 0.2 + i * 0.15)}><path d={sp(0, m)} fill="none" stroke={SIZE_COL[i]} strokeWidth={6 + i * 3} strokeLinecap="round" opacity={0.75} /><circle cx={x} cy={y} r={9} fill={SIZE_COL[i]} /></g>; })}
    <path d={sp(0, end)} fill="none" stroke={GOLD} strokeWidth={18} strokeLinecap="round" opacity={0.9} />
    {(() => { const [x, y] = P(A(end), rr(end), cx, cy); return <><circle cx={x} cy={y} r={24} fill={GOLD} opacity={0.25} /><circle cx={x} cy={y} r={11} fill="#fff" /></>; })()}
    <g opacity={rp(t, b[0] + 0.8)}><line x1={cx} y1={cy - rr(0) + 14} x2={cx} y2={cy - rr(66) - 10} stroke="#fff" strokeWidth={2} strokeDasharray="5 6" /><L x={cx + 16} y={cy - rr(66) - 54} s="60′" c="#fff" size={28} a="start" /></g>
    <L x={cx} y={cy + 12} s="r = a + bθ" size={28} c={W(0.8)} o={g} />
    <Tag x={1210} y={250} s="Large" size={30} bg={GOLD} o={rp(t, 0.1)} />
    <Big x={1130} y={420} s={fmt(Math.round(25490496 * rp(t, 0.1, 1.6, EIO)))} size={124} />
    <Big x={1130} y={600} s="61 min" size={110} c={GOLD} o={sw} />
  </Svg>;
};

// 8 · ×190: hexagonal packing — 190 tiny models fill the large one
export const Pack190: React.FC<F> = ({ t }) => {
  const cx = 640, cy = 500, s = 44; const pts = React.useMemo(() => { const o: [number, number, number][] = []; for (let i = -12; i <= 12; i++) for (let j = -12; j <= 12; j++) { const x = (i + j / 2) * s, y = j * s * 0.866; o.push([x, y, Math.hypot(x, y)]); } return o.sort((a, b) => a[2] - b[2]).slice(0, 190); }, []);
  const R = pts[189][2] + s / 2 + 8; const n = Math.round(rp(t, 0.15, 1.6, EIO) * 190);
  return <Svg>
    {draw(arc(cx, cy, R, -Math.PI / 2, Math.PI * 1.5 - 0.001), rp(t, 0, 0.9, EIO), GOLD, 3)}
    {pts.slice(0, n).map(([x, y], i) => <circle key={i} cx={cx + x} cy={cy + y} r={(s / 2 - 3) * (i >= n - 12 ? 0.75 : 1)} fill={TEAL} fillOpacity={i === 0 ? 0.9 : 0.22} stroke={TEAL} strokeWidth={1.5} />)}
    <Big x={1120} y={560} s={`×${n}`} size={210} c={GOLD} />
    <L x={1130} y={640} s="25.5M ÷ 134K" a="start" size={34} o={rp(t, 1.2)} />
  </Svg>;
};

// 9 · Log ruler: four models crowd one end; GPT-3 is ~7,000× further. On a linear axis all four collapse to zero.
export const LogRuler: React.FC<F> = ({ t }) => {
  const x0 = 170, x1 = 1750, d0 = 5, d1 = 12, y = 430, yl = 760; const X = (p: number) => x0 + ((lg(p) - d0) / (d1 - d0)) * (x1 - x0); const XL = (p: number) => x0 + (p / 175e9) * (x1 - x0);
  const ax = rp(t, 0, 0.8, EIO); const g3 = rp(t, 0.6, 0.6, EIO); const br = rp(t, 1.0, 0.8, EIO); const lin = rp(t, 1.5, 0.6, EIO); const xg = lerp(X(PARAMS[3]), X(175e9), g3);
  const xm = (X(PARAMS[3]) + X(175e9)) / 2, half = (X(175e9) - X(PARAMS[3])) / 2;
  return <Svg>
    <g opacity={ax}><LogAxisX x0={x0} x1={x1} y={y} d0={d0} d1={d1} /><L x={x0 - 20} y={y + 8} s="log" a="end" size={26} /></g>
    {PARAMS.map((p, i) => <g key={i} opacity={rp(t, 0.3 + i * 0.12)}><circle cx={X(p)} cy={y} r={11} fill={SIZE_COL[i]} /><L x={X(p)} y={y - 30 - (i % 2) * 34} s={SIZE_LAB[i]} c={SIZE_COL[i]} size={26} /></g>)}
    <g opacity={g3}><circle cx={xg} cy={y} r={20} fill="#fff" /><circle cx={xg} cy={y} r={34} fill="none" stroke="#fff" strokeOpacity={0.4} /><Tag x={X(175e9) - 20} y={y + 90} s="GPT-3 · 175B" size={26} /></g>
    {draw(`M${X(PARAMS[3])},${y - 24} A${half} ${half * 0.5} 0 0 1 ${X(175e9)},${y - 24}`, br, C.peach, 3)}
    <Big x={xm} y={y - half * 0.5 - 60} s="≈ 7,000×" size={96} c={C.peach} a="middle" o={br} />
    <g opacity={lin}><line x1={x0} x2={x1} y1={yl} y2={yl} stroke={W(0.45)} strokeWidth={1.5} />{[0, 0.25, 0.5, 0.75, 1].map((f) => <line key={f} x1={x0 + f * (x1 - x0)} x2={x0 + f * (x1 - x0)} y1={yl} y2={yl + 12} stroke={W(0.6)} />)}
      <L x={x0 - 20} y={yl + 8} s="linear" a="end" size={26} /><L x={x0} y={yl + 46} s="0" size={26} /><L x={x1} y={yl + 46} s="175B" size={26} />
      {PARAMS.map((p, i) => <circle key={i} cx={XL(p)} cy={yl} r={11 - i} fill={SIZE_COL[i]} opacity={0.9} />)}<circle cx={XL(175e9)} cy={yl} r={20} fill="#fff" />
      <L x={x0 + 26} y={yl - 26} s="all four" a="start" size={24} c={W(0.8)} /></g>
  </Svg>;
};

// Chinchilla loss fit (Hoffmann et al.): L = E + A/N^α + B/D^β, D = C/(6N)
const CH = { E: 1.69, A: 406.4, B: 410.7, al: 0.34, be: 0.28 };
const chL = (N: number, C: number) => CH.E + CH.A / Math.pow(N, CH.al) + CH.B / Math.pow(C / (6 * N), CH.be);
// 10 · Iso-FLOP valleys: for each compute budget the loss is a U in log N; the minima line up
export const IsoFLOP: React.FC<F> = ({ t }) => {
  const x0 = 260, x1 = 1240, yT = 170, yB = 830, d0 = 7, d1 = 11; const X = (d: number) => x0 + ((d - d0) / (d1 - d0)) * (x1 - x0);
  const Cs = [1e18, 1e19, 1e20, 1e21, 1e22]; const Lmin = 1.72, Lmax = 4.0; const Y = (l: number) => yB - ((l - Lmin) / (Lmax - Lmin)) * (yB - yT);
  const curves = Cs.map((Cc) => { const pts: (readonly [number, number])[] = []; let best = [0, 9]; for (let k = 0; k <= 80; k++) { const d = d0 + (k / 80) * (d1 - d0); const l = chL(Math.pow(10, d), Cc); if (l < best[1]) best = [d, l]; if (l < Lmax + 0.3) pts.push([X(d), Y(Math.min(l, Lmax + 0.3))]); } return { pts, best }; });
  const fr = rp(t, 1.9, 0.8, EIO);
  return <Svg>
    <clipPath id="ifC"><rect x={x0} y={yT - 10} width={x1 - x0} height={yB - yT + 10} /></clipPath>
    <g opacity={rp(t, 0, 0.5)}><LogAxisX x0={x0} x1={x1} y={yB} d0={d0} d1={d1} /><line x1={x0} x2={x0} y1={yB} y2={yT} stroke={W(0.45)} /><L x={x0 - 18} y={yT + 10} s="L" a="end" size={30} c="#fff" /><L x={x1 + 20} y={yB + 8} s="N" a="start" size={30} c="#fff" /></g>
    <g clipPath="url(#ifC)">{curves.map((c, i) => <g key={i}>{draw(smoothPath(c.pts), rp(t, 0.15 + i * 0.28, 0.7, EIO), i === 4 ? C.peach : W(0.35 + i * 0.12), 2.6)}</g>)}</g>
    {curves.map((c, i) => <g key={i} opacity={rp(t, 0.7 + i * 0.28, 0.3)}><circle cx={X(c.best[0])} cy={Y(c.best[1])} r={8} fill={GOLD} /><L x={X(c.best[0])} y={Y(c.best[1]) + 40} s={`10${sup(18 + i)}`} size={22} o={0.75} /></g>)}
    {draw(smoothPath(curves.map((c) => [X(c.best[0]), Y(c.best[1])] as const)), fr, GOLD, 3.5, { strokeDasharray: undefined })}
    <L x={1330} y={300} s="C = 6 N D" c="#fff" size={52} a="start" o={rp(t, 0.3)} />
    <L x={1330} y={350} s="FLOPs" a="start" size={28} o={rp(t, 0.4)} />
    <L x={1330} y={480} s="L = E + A/Nᵅ + B/Dᵝ" c={W(0.85)} size={38} a="start" o={rp(t, 0.9)} />
    <Tag x={1430} y={600} s="iso-FLOP" size={28} o={rp(t, 1.2)} />
    <L x={1330} y={700} s="min of each valley" a="start" size={26} c={GOLD} o={fr} />
  </Svg>;
};

// 11 · The compute-optimal frontier on (N, D): iso-FLOP lines (slope −1) cut by D = 20 N (slope +1)
export const Frontier: React.FC<F> = ({ t }) => {
  const x0 = 330, y0 = 840, s = 132, dn0 = 6, dd0 = 7; const X = (n: number) => x0 + (lg(n) - dn0) * s, Y = (d: number) => y0 - (lg(d) - dd0) * s;
  const iso = [17, 18, 19, 20, 21, 22, 23]; const lin = rp(t, 0.9, 1.1, EIO);
  return <Svg>
    <clipPath id="frC"><rect x={x0} y={y0 - 5 * s} width={5 * s} height={5 * s} /></clipPath>
    <g opacity={rp(t, 0, 0.5)}><LogAxisX x0={x0} x1={x0 + 5 * s} y={y0} d0={dn0} d1={dn0 + 5} sub={false} /><line x1={x0} x2={x0} y1={y0} y2={y0 - 5 * s} stroke={W(0.45)} />
      {Array.from({ length: 6 }, (_, i) => <L key={i} x={x0 - 16} y={y0 - i * s + 9} s={`10${sup(dd0 + i)}`} a="end" size={26} />)}
      <L x={x0 + 5 * s + 26} y={y0 + 8} s="N" a="start" size={32} c="#fff" /><L x={x0} y={y0 - 5 * s - 26} s="D" size={32} c="#fff" /></g>
    <g clipPath="url(#frC)">{iso.map((c, i) => { const Cc = Math.pow(10, c); const d = `M${X(1e5)},${Y(Cc / 6 / 1e5)} L${X(1e12)},${Y(Cc / 6 / 1e12)}`; return <g key={c}>{draw(d, rp(t, 0.1 + i * 0.1, 0.6), W(0.25), 1.8, { strokeDasharray: undefined })}</g>; })}
      {draw(`M${X(1e5)},${Y(2e6)} L${X(1e12)},${Y(2e13)}`, lin, GOLD, 4.5)}</g>
    {iso.map((c, i) => { const N = Math.sqrt(Math.pow(10, c) / 120); const D = 20 * N; const vis = X(N) > x0 && X(N) < x0 + 5 * s && Y(D) < y0 && Y(D) > y0 - 5 * s; return vis ? <g key={c} opacity={c01(lin * 7 - i * 0.8)}><circle cx={X(N)} cy={Y(D)} r={9} fill={GOLD} /><circle cx={X(N)} cy={Y(D)} r={20} fill="none" stroke={GOLD} strokeOpacity={0.4} /></g> : null; })}
    <Tag x={1420} y={230} s="Chinchilla" size={28} o={rp(t, 0.2)} />
    <Big x={1250} y={470} s="D ≈ 20 N" size={120} c={GOLD} o={lin} />
    <L x={1258} y={540} s="tokens per parameter" a="start" size={30} o={rp(t, 1.6)} />
    <L x={1258} y={680} s="N* ~ C^½ · D* ~ C^½" a="start" size={34} c={W(0.8)} o={rp(t, 2.6)} />
  </Svg>;
};

// 12 · Our data on the same plane: D = 6.4M tokens meets D = 20 N at N ≈ 320K
export const TokenPlane: React.FC<F> = ({ t, b = [1.44] }) => {
  const x0 = 330, y0 = 840, s = 160, dn0 = 4, dd0 = 5; const X = (n: number) => x0 + (lg(n) - dn0) * s, Y = (d: number) => y0 - (lg(d) - dd0) * s;
  const Dw = SRC.words, Nst = Dw / 20; const h = rp(t, b[0], 0.7, EIO); const hit = rp(t, b[0] + 0.8, 0.6, EIO);
  return <Svg>
    <clipPath id="tpC"><rect x={x0} y={y0 - 4 * s} width={4 * s} height={4 * s} /></clipPath>
    <g opacity={rp(t, 0, 0.5)}><LogAxisX x0={x0} x1={x0 + 4 * s} y={y0} d0={dn0} d1={dn0 + 4} /><line x1={x0} x2={x0} y1={y0} y2={y0 - 4 * s} stroke={W(0.45)} />
      {Array.from({ length: 5 }, (_, i) => <L key={i} x={x0 - 16} y={y0 - i * s + 9} s={`10${sup(dd0 + i)}`} a="end" size={26} />)}
      <L x={x0 + 4 * s + 26} y={y0 + 8} s="N" a="start" size={32} c="#fff" /><L x={x0} y={y0 - 4 * s - 26} s="D" size={32} c="#fff" /></g>
    {PARAMS.map((p, i) => <g key={i} opacity={rp(t, 0.3 + i * 0.1) * 0.85}><line x1={X(p)} x2={X(p)} y1={y0} y2={y0 - 4 * s} stroke={SIZE_COL[i]} strokeOpacity={0.25} strokeDasharray="2 8" /><circle cx={X(p)} cy={y0} r={7} fill={SIZE_COL[i]} /></g>)}
    <g clipPath="url(#tpC)">{draw(`M${X(1e4)},${Y(2e5)} L${X(1e8)},${Y(2e9)}`, rp(t, 0.1, 0.9, EIO), GOLD, 4.5)}
      <line x1={x0} x2={x0 + 4 * s * h} y1={Y(Dw)} y2={Y(Dw)} stroke={C.peach} strokeWidth={3.5} /></g>
    <L x={X(1e8) - 10} y={Y(2e9) + 50} s="D = 20 N" c={GOLD} size={30} a="end" o={rp(t, 0.8)} />
    <L x={x0 + 4 * s - 8} y={Y(Dw) - 18} s="6.4M tokens" c={C.peach} size={30} a="end" o={h} />
    <g opacity={hit}><line x1={X(Nst)} x2={X(Nst)} y1={Y(Dw)} y2={y0} stroke="#fff" strokeWidth={2.5} strokeDasharray="6 6" /><circle cx={X(Nst)} cy={Y(Dw)} r={12} fill="#fff" /><circle cx={X(Nst)} cy={Y(Dw)} r={18 + 20 * ((t * 0.9) % 1)} fill="none" stroke="#fff" opacity={1 - ((t * 0.9) % 1)} /></g>
    <Big x={1180} y={360} s={fmt(Math.round(Dw * h))} size={104} c={C.peach} o={h} />
    <L x={1186} y={420} s="tokens" a="start" size={28} o={h} />
    <Big x={1180} y={610} s="÷ 20 ≈ 320K" size={104} o={hit} />
    <L x={1186} y={670} s="ideal parameters" a="start" size={28} o={hit} />
  </Svg>;
};

// 13 · Every model against the ideal size, in decades of log₁₀(N / N*)
export const OptBars: React.FC<F> = ({ t }) => {
  const Nst = SRC.words / 20; const xc = 760, dec = 330; const X = (r: number) => xc + lg(r) * dec; const labs = ["0.4×", "2.7×", "15×", "≈ 80×"];
  return <Svg>
    <g opacity={rp(t, 0, 0.5)}>{[-1, 0, 1, 2].map((d) => <g key={d}><line x1={X(Math.pow(10, d))} x2={X(Math.pow(10, d))} y1={230} y2={800} stroke={W(d === 0 ? 0.8 : 0.15)} strokeWidth={d === 0 ? 2.5 : 1} strokeDasharray={d === 0 ? undefined : "3 8"} />
      <L x={X(Math.pow(10, d))} y={850} s={d === 0 ? "N*" : `${d > 0 ? "×" : "÷"}10${d === 2 || d === -2 ? "0" : ""}`} size={28} c={d === 0 ? "#fff" : W(0.6)} /></g>)}
      <L x={xc} y={200} s="≈ 320K" c="#fff" size={32} /></g>
    {PARAMS.map((p, i) => { const r = p / Nst; const e = rp(t, 0.4 + i * 0.35, 0.8, EIO); const y = 300 + i * 140; const xe = lerp(xc, X(r), e);
      return <g key={i}><rect x={Math.min(xc, xe)} y={y - 26} width={Math.abs(xe - xc)} height={52} rx={10} fill={SIZE_COL[i]} fillOpacity={0.85} />
        <L x={160} y={y + 10} s={SIZE_LAB[i]} c={SIZE_COL[i]} size={32} a="start" o={rp(t, 0.2 + i * 0.35)} />
        <L x={r < 1 ? xe - 16 : xe + 18} y={y + 12} s={labs[i]} c={i === 3 ? GOLD : "#fff"} size={i === 3 ? 44 : 32} a={r < 1 ? "end" : "start"} o={rp(t, 0.9 + i * 0.35)} /></g>; })}
    <L x={1500} y={220} s="log₁₀ (N / N*)" size={30} c={W(0.8)} o={rp(t, 0.3)} />
  </Svg>;
};

// 14 · 80 iso-cubes of data: we have one; the large model would need eighty
export const DataGap: React.FC<F> = ({ t, b = [3.3] }) => {
  const a = 62, ox = 650, oy = 530; const I = (x: number, y: number, z: number) => [ox + (x - y) * 0.866 * a, oy + (x + y) * 0.5 * a - z * a] as const;
  const poly = (pts: (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") + " Z";
  const cubes = React.useMemo(() => { const o: [number, number, number][] = []; for (let z = 0; z < 4; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 5; x++) o.push([x, y, z]); return o; }, []);
  const ours = 79; const build = (k: number) => (k === ours ? rp(t, 0.05, 0.4) : rp(t, 0.5 + (k / 79) * 2.3, 0.3, EIO));
  const order = cubes.map((c, k) => k).sort((p, q) => (cubes[p][2] - cubes[q][2]) * 100 + (cubes[p][0] + cubes[p][1]) - (cubes[q][0] + cubes[q][1]));
  const gap = rp(t, b[0], 0.6, EIO); const filled = cubes.filter((_, k) => build(k) > 0.5).length;
  return <Svg>
    {order.map((k) => { const [x, y, z] = cubes[k]; const e = build(k); if (e <= 0) return null; const dz = (1 - e) * 1.2; const us = k === ours; const col = us ? POS : lerp(0, 1, gap) > 0.5 ? NEG : C.peach;
      const top = poly([I(x, y, z + 1 + dz), I(x + 1, y, z + 1 + dz), I(x + 1, y + 1, z + 1 + dz), I(x, y + 1, z + 1 + dz)]), rgt = poly([I(x + 1, y, z + dz), I(x + 1, y + 1, z + dz), I(x + 1, y + 1, z + 1 + dz), I(x + 1, y, z + 1 + dz)]), lft = poly([I(x, y + 1, z + dz), I(x + 1, y + 1, z + dz), I(x + 1, y + 1, z + 1 + dz), I(x, y + 1, z + 1 + dz)]);
      const fo = us ? 1 : lerp(1, 0.45, gap); const dash = !us && gap > 0.5 ? "5 5" : undefined;
      return <g key={k} opacity={e * fo}><path d={top} fill={col} fillOpacity={us ? 0.85 : 0.3} stroke={col} strokeWidth={1.4} strokeDasharray={dash} /><path d={rgt} fill={col} fillOpacity={us ? 0.55 : 0.16} stroke={col} strokeWidth={1.4} strokeDasharray={dash} /><path d={lft} fill={col} fillOpacity={us ? 0.35 : 0.08} stroke={col} strokeWidth={1.4} strokeDasharray={dash} /></g>; })}
    {(() => { const [x, y] = I(4.5, 3.5, 4); return <g opacity={rp(t, 0.3)}><line x1={x + 20} y1={y - 30} x2={x + 120} y2={y - 110} stroke={W(0.5)} /><L x={x + 128} y={y - 116} s="6.4M · what exists" c={POS} size={28} a="start" /></g>; })()}
    <Big x={1180} y={520} s={`${fmt(lerp(6.4, 509.8, c01((filled - 1) / 79)), 1)}M`} size={110} c={gap > 0.5 ? NEG : "#fff"} />
    <L x={1186} y={580} s="tokens needed" a="start" size={30} />
    <L x={1186} y={680} s="20 × 25.5M" a="start" size={38} c={W(0.85)} o={rp(t, 1.0)} />
    <Big x={1180} y={850} s="×80" size={150} c={NEG} o={gap} />
  </Svg>;
};

// 15 · Two rules, no network: the tangle dims; a table and a line remain
export const NoAI: React.FC<F> = ({ t }) => {
  const q = rng(77); const layers = [6, 9, 9, 6]; const nx = (l: number) => 250 + l * 160, ny = (l: number, i: number) => 520 + (i - (layers[l] - 1) / 2) * 62;
  const dim = rp(t, 1.1, 0.8, EIO); const edges: React.ReactNode[] = [];
  for (let l = 0; l < 3; l++) for (let i = 0; i < layers[l]; i++) for (let j = 0; j < layers[l + 1]; j++) { const w = q() * 2 - 1; edges.push(<path key={`${l}-${i}-${j}`} d={`M${nx(l)},${ny(l, i)} C${nx(l) + 80},${ny(l, i)} ${nx(l + 1) - 80},${ny(l + 1, j)} ${nx(l + 1)},${ny(l + 1, j)}`} fill="none" stroke={w > 0 ? POS : NEG} strokeOpacity={Math.abs(w) * 0.5 * rp(t, 0.1 + l * 0.2, 0.5)} strokeWidth={1.2} />); }
  const tx = 1050, ty = 260, cs = 34; const r1 = rp(t, 1.4, 0.9, EIO); const r2 = rp(t, 2.4, 0.9, EIO);
  return <Svg>
    <g opacity={lerp(1, 0.18, dim)}>{edges}{layers.map((n, l) => Array.from({ length: n }, (_, i) => <circle key={`${l}-${i}`} cx={nx(l)} cy={ny(l, i)} r={9} fill={C.peach} opacity={rp(t, 0.1 + l * 0.2)} />))}</g>
    <g opacity={dim}><line x1={220} y1={250} x2={760} y2={790} stroke={NEG} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${dim} 1`} /><L x={490} y={870} s="no AI" c={NEG} size={34} /></g>
    <g opacity={r1}><Tag x={tx + 60} y={ty - 50} s="rule 1" size={26} />
      {Array.from({ length: 5 }, (_, i) => Array.from({ length: 8 }, (_, j) => <rect key={`${i}-${j}`} x={tx + j * cs} y={ty + i * cs} width={cs - 4} height={cs - 4} rx={4} fill={C.peach} opacity={c01(r1 * 10 - (i + j) * 0.5) * (0.15 + 0.6 * Math.abs(Math.sin(i * 1.7 + j * 0.9)))} />))}
      <L x={tx + 8 * cs + 30} y={ty + 2.5 * cs + 10} s="count" a="start" size={30} c="#fff" /></g>
    <g opacity={r2}><Tag x={tx + 60} y={ty + 270} s="rule 2" size={26} />
      <line x1={tx} x2={tx + 260} y1={ty + 560} y2={ty + 560} stroke={W(0.4)} /><line x1={tx} x2={tx} y1={ty + 560} y2={ty + 330} stroke={W(0.4)} />
      {draw(`M${tx},${ty + 560} L${tx + 240},${ty + 340}`, r2, TEAL, 4)}
      <L x={tx + 290} y={ty + 460} s="σₜ₊₁ = σ₃₀" a="start" size={34} c="#fff" /></g>
  </Svg>;
};

// 16 · The counting rule's lookup table: time of day × last-30-minute volatility
export const CountTable: React.FC<F> = ({ t, b = [2.0, 3.33] }) => {
  const nc = 13, nr = 10, cs = 56, x0 = 520, y0 = 190; const tod = rp(t, b[0], 0.6), wild = rp(t, b[1], 0.6);
  const val = (c: number, r: number) => { const u = 1 + 0.9 * Math.pow((c - 6) / 6, 2); return c01((0.25 + 0.75 * (r / (nr - 1))) * u * 0.6 + 0.05 * Math.sin(c * 2.1 + r)); };
  const fill = rp(t, 0.1, 1.6, LIN) * (nc + nr); const col = Math.floor(rp(t, b[0] + 0.1, 1.6, LIN) * (nc - 1));
  const q = rng(31);
  return <Svg>
    {Array.from({ length: nr }, (_, r) => Array.from({ length: nc }, (_, c) => { const on = c01(fill - c - (nr - 1 - r)); return <rect key={`${r}-${c}`} x={x0 + c * cs} y={y0 + (nr - 1 - r) * cs} width={cs - 4} height={cs - 4} rx={6} fill={C.peach} opacity={on * (0.05 + 0.92 * Math.pow(val(c, r), 1.7))} stroke={tod > 0 && c === col && t < b[1] + 1.2 ? "#fff" : "none"} strokeOpacity={0.7} />; }))}
    <g opacity={tod}>{[[0, "09:30"], [5, "12:00"], [12, "16:00"]].map(([c, s]) => <L key={s as string} x={x0 + (c as number) * cs + cs / 2 - 2} y={y0 + nr * cs + 40} s={s as string} size={28} c="#fff" />)}
      <L x={x0 + nc * cs + 20} y={y0 + nr * cs + 40} s="time of day" a="start" size={26} />
      <path d={arc(x0 + col * cs + cs / 2 - 2, y0 + nr * cs + 100, 24, -Math.PI / 2, -Math.PI / 2 + (col / 12) * Math.PI * 1.75)} fill="none" stroke={C.peach} strokeWidth={4} /><circle cx={x0 + col * cs + cs / 2 - 2} cy={y0 + nr * cs + 100} r={24} fill="none" stroke={W(0.3)} /></g>
    <g opacity={wild}>{Array.from({ length: nr }, (_, r) => { const amp = 3 + r * 2.4; const ys = Array.from({ length: 16 }, () => gauss(q) * amp * 0.5);
      return <path key={r} d={ys.map((v, i) => `${i ? "L" : "M"}${x0 - 220 + i * 11},${y0 + (nr - 1 - r) * cs + cs / 2 + v}`).join(" ")} fill="none" stroke={r > 6 ? NEG : W(0.7)} strokeWidth={2} opacity={c01(wild * 12 - r)} />; })}
      <L x={x0 - 140} y={y0 - 24} s="σ₃₀" size={36} c="#fff" /><L x={x0 - 140} y={y0 + nr * cs + 40} s="calm" size={26} /></g>
    <L x={1340} y={250} s="P(Δ | t, σ₃₀)" c="#fff" size={46} a="start" o={rp(t, 0.5)} />
    <L x={1340} y={300} s="13 × 10 cells" a="start" size={28} o={rp(t, 0.8)} />
  </Svg>;
};

// 17 · Replay: every past half-hour like this one drops its next move into a histogram
export const HistReplay: React.FC<F> = ({ t }) => {
  const sx = 300, sy = 420, cs = 22; const hx0 = 760, hx1 = 1640, base = 800, nb = 25; const bw = (hx1 - hx0) / nb;
  const N = 240; const q = rng(5); const samp = Array.from({ length: N }, () => { const z = gauss(q); const s = q() < 0.15 ? 2.2 : 1; return Math.max(-12, Math.min(12, Math.round(z * 3.2 * s))); });
  const cnt = new Array(nb).fill(0); const balls: React.ReactNode[] = []; const hh = 13;
  samp.forEach((v, i) => { const st = 0.35 + i * 0.0105; const lt = (t - st) / 0.55; if (lt < 0) return; const bin = v + 12; const bx = hx0 + (bin + 0.5) * bw;
    if (lt >= 1) { cnt[bin]++; return; } const fx = sx + 6 * cs + cs / 2, fy = sy + 3 * cs; const e = EIO(lt); balls.push(<circle key={i} cx={lerp(fx, bx, e)} cy={lerp(fy, base - (cnt[bin] + 1) * hh, e) - Math.sin(e * Math.PI) * 180} r={5} fill="#fff" />); });
  return <Svg>
    {Array.from({ length: 10 }, (_, r) => Array.from({ length: 13 }, (_, c) => <rect key={`${r}-${c}`} x={sx - 120 + c * cs} y={sy - 120 + r * cs} width={cs - 3} height={cs - 3} rx={3} fill={C.peach} opacity={r === 3 && c === 6 ? 1 : 0.12} />))}
    <circle cx={sx - 120 + 6 * cs + cs / 2 - 1.5} cy={sy - 120 + 3 * cs + cs / 2 - 1.5} r={22} fill="none" stroke="#fff" strokeWidth={2.5} />
    {cnt.map((c, i) => Array.from({ length: c }, (_, k) => <rect key={`${i}-${k}`} x={hx0 + i * bw + 4} y={base - (k + 1) * hh} width={bw - 8} height={hh - 3} rx={3} fill={i === 12 ? "#fff" : i < 12 ? NEG : POS} opacity={0.85} />))}
    {balls}
    <line x1={hx0} x2={hx1} y1={base + 4} y2={base + 4} stroke={W(0.5)} strokeWidth={1.5} />
    <L x={hx0 + 12.5 * bw} y={base + 46} s="0" size={28} c="#fff" /><L x={hx0} y={base + 46} s="−" size={34} /><L x={hx1} y={base + 46} s="+" size={34} />
    <L x={(hx0 + hx1) / 2} y={base + 90} s="next-minute move" size={26} o={rp(t, 0.6)} />
    <L x={hx0} y={240} s="P(Δ | cell)" c="#fff" size={46} a="start" o={rp(t, 0.2)} />
    <L x={hx0} y={290} s={`${fmt(cnt.reduce((a, b) => a + b, 0))} past cases`} a="start" size={28} o={rp(t, 0.6)} />
  </Svg>;
};

// 18 · The one-line rule: tomorrow's minute is as wild as the last 30
export const OneLine: React.FC<F> = ({ t, b = [1.98, 5.38] }) => {
  const n = 90, x0 = 180, x1 = 1180; const w = (() => { const q = rng(19); const o = [0]; for (let i = 1; i < n; i++) o.push(o[i - 1] + gauss(q) * (i < 58 ? 0.55 : 1.7)); return o; })(); const wmin = Math.min(...w), wmax = Math.max(...w); const ksc = 400 / (wmax - wmin); const sd = (a: number[]) => { const m = a.reduce((p, c) => p + c, 0) / a.length; return Math.sqrt(a.reduce((p, c) => p + (c - m) ** 2, 0) / a.length); };
  const r = w.map((v, i) => (i ? v - w[i - 1] : 0)); const X = (i: number) => x0 + (i / (n - 1)) * (x1 - x0); const Y = (v: number) => 640 - (v - wmin) * ksc;
  const dr = rp(t, 0, 1.0, EIO); const win = rp(t, 0.9, 0.6, EIO); const pro = rp(t, b[0], 0.8, EIO); const roll = rp(t, 3.4, 1.4, EIO); const code = rp(t, b[1] - 0.2, 0.5, EIO);
  const s30 = sd(r.slice(n - 30)) * ksc; const xa = X(n - 30), xp = X(n - 1) + 120;
  const bell = Array.from({ length: 41 }, (_, i) => { const z = (i - 20) / 7; return [xp + Math.exp(-z * z / 2) * 150 * pro, Y(w[n - 1]) + z * s30] as const; });
  const rs = r.map((_, i) => (i >= 30 ? sd(r.slice(i - 29, i + 1)) : NaN)); const rmax = Math.max(...r.map((_, i) => (i >= 30 ? sd(r.slice(i - 29, i + 1)) : 0))); const rsY = (v: number) => 860 - (v / rmax) * 110;
  return <Svg>
    <rect x={xa} y={200} width={(X(n - 1) - xa) * win} height={460} fill={C.peach} opacity={0.07} />
    {draw(smoothPath(w.map((v, i) => [X(i), Y(v)] as const)), dr, "#fff", 3)}
    <g opacity={win}><path d={`M${xa},${188} L${xa},${172} L${X(n - 1)},${172} L${X(n - 1)},${188}`} fill="none" stroke={C.peach} strokeWidth={2} /><L x={(xa + X(n - 1)) / 2} y={156} s="last 30 min" c={C.peach} size={28} />
      {[-1, 1].map((sg) => <line key={sg} x1={xa} x2={X(n - 1)} y1={Y(w[n - 1]) + sg * s30} y2={Y(w[n - 1]) + sg * s30} stroke={C.peach} strokeDasharray="6 6" strokeWidth={2} />)}</g>
    <g opacity={pro}><line x1={X(n - 1)} x2={xp} y1={Y(w[n - 1])} y2={Y(w[n - 1])} stroke={W(0.4)} strokeDasharray="4 6" /><line x1={xp} x2={xp} y1={Y(w[n - 1]) - 2.6 * s30} y2={Y(w[n - 1]) + 2.6 * s30} stroke={W(0.4)} />
      <path d={smoothPath(bell)} fill={TEAL} fillOpacity={0.2} stroke={TEAL} strokeWidth={3} />{[-1, 1].map((sg) => <line key={sg} x1={X(n - 1)} x2={xp + 60} y1={Y(w[n - 1]) + sg * s30} y2={Y(w[n - 1]) + sg * s30} stroke={TEAL} strokeWidth={2} />)}
      <L x={xp} y={Y(w[n - 1]) + 2.6 * s30 + 40} s="t + 1" c={TEAL} size={30} /></g>
    <L x={1420} y={300} s="σₜ₊₁ ≈ σ₃₀" c="#fff" size={58} a="start" o={pro} />
    <g opacity={roll}><line x1={x0} x2={x1} y1={860} y2={860} stroke={W(0.3)} /><path d={smoothPath(rs.map((v, i) => [X(i), rsY(v)] as const).filter((p) => !isNaN(p[1])).slice(0, Math.max(2, Math.floor(roll * 60))))} fill="none" stroke={TEAL} strokeWidth={2.5} /><L x={x0 - 16} y={866} s="σ₃₀" a="end" size={26} c={TEAL} /></g>
    <g opacity={code}><Code x={1420} y={410} s="r[-30:].std()" size={44} c={C.peach} /><Tag x={1500} y={480} s="1 line" size={28} /></g>
  </Svg>;
};
