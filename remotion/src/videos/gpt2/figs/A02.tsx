// A02 · 02_language — native 1920×1080 figures.
import React from "react";
import { rng } from "../hooks";
import { TICKS, wordOf, MKTS10 } from "../data";
import { Svg, L, Hero, P, poly, W30, W15, W55, gauss, nrm, rp, lerp, c01, fmt, Tag, EIO, smoothPath, POS, NEG, C } from "./A01";
const LILAC = "#C9B8F0", TEAL = "#7FD1D9", GOLD = "#E9C77B";
const GRP = [C.peach, C.peach, C.peach, C.peach, GOLD, GOLD, TEAL, TEAL, LILAC, LILAC];

// 1 · markets — polar rose r = |cos 5θ|: ten petals, one per market; equities light as they are named
export const Rose: React.FC<{ t: number; on: number[] }> = ({ t, on }) => {
  const cx = 720, cy = 490, R = 360; const rot = t * 0.035; const draw = rp(t, 0.05, 1.2, EIO);
  return <Svg>
    {[0.25, 0.5, 0.75, 1].map((f) => <circle key={f} cx={cx} cy={cy} r={R * f} fill="none" stroke={W15} strokeDasharray="3 9" />)}
    {Array.from({ length: 10 }, (_, k) => { const th = -Math.PI / 2 + (k * Math.PI) / 5 + rot; const e = c01(draw * 10 - k); if (e <= 0) return null;
      const pts = Array.from({ length: 41 }, (_, i) => { const a = th - Math.PI / 10 + (i / 40) * (Math.PI / 5); return P(cx, cy, R * Math.cos(5 * (a - th)) * e, a); });
      const lit = k < 4 ? rp(t, on[k], 0.45) : 0; const [lx, ly] = P(cx, cy, R + 52, th);
      return <g key={k}><path d={poly(pts) + " Z"} fill={GRP[k]} fillOpacity={0.08 + 0.55 * lit} stroke={k < 4 ? C.peach : W55} strokeWidth={1.5 + 2 * lit} />
        <L x={lx} y={ly + 11} s={MKTS10[k]} size={k < 4 ? 30 + 6 * lit : 28} c={lit > 0.5 ? C.peach : "#fff"} w={lit > 0.5 ? 500 : 400} o={c01(e * 2 - 1)} />
        {lit > 0 && <circle cx={P(cx, cy, R * e, th)[0]} cy={P(cx, cy, R * e, th)[1]} r={9 + 30 * (1 - lit)} fill="none" stroke="#fff" opacity={1 - lit} />}</g>; })}
    <circle cx={cx} cy={cy} r={6} fill="#fff" />
    <g opacity={rp(t, 0.5)}><Hero x={1290} y={470} s="10" size={170} /><L x={1296} y={540} s="r = |cos 5θ|" a="start" size={36} c="#fff" /><L x={1296} y={588} s="one petal per market" a="start" size={28} /></g>
    <g opacity={rp(t, on[0])}><circle cx={1306} cy={650} r={10} fill={C.peach} /><L x={1328} y={660} s="equity index" a="start" size={28} c={C.peach} /></g>
  </Svg>;
};

// 2 · com / fx — paired markets as bivariate clouds with their covariance ellipses (eigen-axes)
const cloud = (seed: number, rho: number) => { const q = rng(seed); return Array.from({ length: 240 }, () => { const a = nrm(q), b = nrm(q); return [a, rho * a + Math.sqrt(1 - rho * rho) * b] as const; }); };
const CL1 = cloud(31, 0.45), CL2 = cloud(57, -0.62);
export const PairClouds: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const panel = (cx: number, cy: number, pts: readonly (readonly [number, number])[], rho: number, t0: number, xs: string, ys: string, col: string) => { const s = 78; const n = Math.floor(pts.length * rp(t, t0, 1.2)); const el = rp(t, t0 + 0.9, 0.7, EIO); const ang = rho > 0 ? -45 : 45; const l1 = Math.sqrt(1 + Math.abs(rho)), l2 = Math.sqrt(1 - Math.abs(rho));
    return <g opacity={rp(t, t0 - 0.1, 0.4)}>
      <line x1={cx - 280} x2={cx + 280} y1={cy} y2={cy} stroke={W30} /><line x1={cx} x2={cx} y1={cy - 280} y2={cy + 280} stroke={W30} />
      <L x={cx + 290} y={cy + 10} s={xs} a="start" size={32} c="#fff" w={500} /><L x={cx} y={cy - 296} s={ys} size={32} c="#fff" w={500} />
      {pts.slice(0, n).map(([x, y], i) => <circle key={i} cx={cx + x * s} cy={cy - y * s} r={i > n - 12 ? 6 : 3.6} fill={i > n - 12 ? "#fff" : col} opacity={0.8} />)}
      {[1, 2].map((k) => <ellipse key={k} cx={cx} cy={cy} rx={k * l1 * s * el} ry={k * l2 * s * el} transform={`rotate(${ang} ${cx} ${cy})`} fill="none" stroke="#fff" strokeWidth={k === 1 ? 3 : 1.6} strokeDasharray={k === 2 ? "6 7" : undefined} />)}
      <g transform={`rotate(${ang} ${cx} ${cy})`} opacity={rp(t, t0 + 1.4, 0.5)}>
        <line x1={cx} y1={cy} x2={cx + 2 * l1 * s} y2={cy} stroke={col} strokeWidth={4} /><line x1={cx} y1={cy} x2={cx} y2={cy - 2 * l2 * s} stroke={col} strokeWidth={4} />
      </g>
      <L x={cx + Math.cos((ang * Math.PI) / 180) * (2 * l1 * s + 34)} y={cy + Math.sin((ang * Math.PI) / 180) * (2 * l1 * s + 34) + 10} s="λ₁" c={col} size={34} o={rp(t, t0 + 1.4, 0.5)} />
    </g>; };
  return <Svg>
    {panel(600, 480, CL1, 0.45, 0.05, "CL", "GC", GOLD)}
    {panel(1320, 480, CL2, -0.62, b, "6E", "6J", TEAL)}
    <L x={960} y={860} s="Σ v = λ v" size={38} c="#fff" o={rp(t, 1.2)} />
  </Svg>;
};

// 3 · bonds — Nelson–Siegel yield curve over maturity τ; ZN at 10y, ZB at 30y
export const YieldCurve: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X0 = 300, X1 = 1560, Yb = 760, Yt = 250; const X = (tau: number) => X0 + (tau / 30) * (X1 - X0); const Yv = (v: number) => Yb - (v / 5) * (Yb - Yt);
  const lam = 2.2; const L1 = (tau: number) => { const x = Math.max(1e-4, tau / lam); return (1 - Math.exp(-x)) / x; }, L2 = (tau: number) => L1(tau) - Math.exp(-Math.max(1e-4, tau / lam));
  const b0 = 3.2, b1 = -1.6 * Math.cos(t * 0.9), b2 = 2.2 * Math.sin(t * 0.7 + 0.6); const y = (tau: number) => b0 + b1 * L1(tau) + b2 * L2(tau);
  const draw = rp(t, 0.05, 1.0, EIO); const pts = Array.from({ length: 121 }, (_, i) => { const tau = 0.05 + (i / 120) * 29.95 * draw; return [X(tau), Yv(y(tau))] as const; });
  const load = (f: (x: number) => number, k: number) => smoothPath(Array.from({ length: 61 }, (_, i) => { const tau = 0.05 + (i / 60) * 29.95; return [X(tau), Yb - 30 - f(tau) * 150 - k * 0] as const; }));
  return <Svg>
    <line x1={X0} x2={X1 + 30} y1={Yb} y2={Yb} stroke={W55} strokeWidth={2} /><line x1={X0} x2={X0} y1={Yb} y2={Yt - 40} stroke={W55} strokeWidth={2} />
    {[0, 5, 10, 20, 30].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={Yb} y2={Yb + 12} stroke={W55} /><L x={X(v)} y={Yb + 48} s={`${v}y`} size={28} /></g>)}
    <L x={X0 - 20} y={Yt - 50} s="yield" a="end" size={28} /><L x={X1 + 40} y={Yb + 48} s="τ" a="start" size={34} c="#fff" />
    <g opacity={0.5 * rp(t, 0.6)}><path d={load(() => 1, 0)} fill="none" stroke={LILAC} strokeDasharray="4 8" /><path d={load(L1, 1)} fill="none" stroke={LILAC} strokeDasharray="4 8" /><path d={load(L2, 2)} fill="none" stroke={LILAC} strokeDasharray="4 8" /></g>
    <path d={smoothPath(pts)} fill="none" stroke={LILAC} strokeWidth={5} strokeLinecap="round" />
    {([[10, "ZN", b[0]], [30, "ZB", b[1]]] as [number, string, number][]).map(([tau, s, t0]) => { const e = rp(t, t0, 0.5); return <g key={s} opacity={e}>
      <line x1={X(tau)} x2={X(tau)} y1={Yb} y2={Yv(y(tau))} stroke="#fff" strokeDasharray="5 7" /><circle cx={X(tau)} cy={Yv(y(tau))} r={12} fill="#fff" /><circle cx={X(tau)} cy={Yv(y(tau))} r={12 + 30 * (1 - e)} fill="none" stroke="#fff" opacity={1 - e} />
      <Tag x={X(tau)} y={Yv(y(tau)) - 52} s={s} bg={LILAC} size={30} /></g>; })}
    <g opacity={rp(t, 0.4)}><L x={X0 + 30} y={170} s="y(τ) = β₀ + β₁·(1 − e^(−τ/λ))/(τ/λ) + β₂·(…)" a="start" size={32} c="#fff" /><L x={X0 + 30} y={214} s="Nelson–Siegel" a="start" size={28} /></g>
  </Svg>;
};

// 4 · years + rth — Archimedean calendar spiral (1 turn = 1 year, 2020 → Oct 2026) and a 24 h dial (RTH arc)
export const YearSpiral: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 600, cy = 490, r0 = 50, dr = 52; const TOT = 6.83; const prog = rp(t, 0.1, Math.max(1, b[0]), EIO) * TOT;
  const A = (y: number) => -Math.PI / 2 + y * 2 * Math.PI; const Rr = (y: number) => r0 + y * dr;
  const sp = (y1: number) => { const m = Math.max(2, Math.ceil(y1 * 60)); return Array.from({ length: m }, (_, i) => { const y = (i / (m - 1)) * y1; return P(cx, cy, Rr(y), A(y)); }); };
  const months: React.ReactNode[] = []; for (let m = 0; m <= Math.floor(prog * 12); m++) { const y = m / 12; const [x0, y0] = P(cx, cy, Rr(y) - (m % 12 ? 7 : 16), A(y)), [x1, y1] = P(cx, cy, Rr(y) + (m % 12 ? 7 : 16), A(y)); months.push(<line key={m} x1={x0} y1={y0} x2={x1} y2={y1} stroke={m % 12 ? W55 : "#fff"} strokeWidth={m % 12 ? 1.5 : 3} />); }
  const [hx, hy] = P(cx, cy, Rr(prog), A(prog));
  const dcx = 1440, dcy = 470, DR = 220; const H = (h: number) => -Math.PI / 2 + (h / 24) * Math.PI * 2; const sw = rp(t, b[1], 1.0, EIO); const h1 = 9.5 + 6.5 * sw;
  const rth = sw > 0 ? (() => { const [x0, y0] = P(dcx, dcy, DR, H(9.5)), [x1, y1] = P(dcx, dcy, DR, H(h1)); return `M${x0},${y0} A${DR} ${DR} 0 ${h1 - 9.5 > 12 ? 1 : 0} 1 ${x1},${y1}`; })() : "";
  return <Svg>
    <path d={smoothPath(sp(TOT))} fill="none" stroke={W15} strokeWidth={1.5} />
    <path d={smoothPath(sp(Math.max(0.01, prog)))} fill="none" stroke={C.peach} strokeWidth={4} />
    {months}
    {[0, 1, 2, 3, 4, 5, 6].map((k) => <L key={k} x={cx - 14} y={cy - Rr(k) - 14} s={`${2020 + k}`} a="end" size={k === 6 ? 30 : 24} c={k === 6 ? C.peach : "#fff"} o={c01((prog - k) * 3)} />)}
    <circle cx={hx} cy={hy} r={11} fill="#fff" />
    <Tag x={hx + 20} y={hy + 58} s={prog > TOT - 0.01 ? "Oct 2026" : `${2020 + Math.floor(prog)}`} size={28} o={rp(t, 0.3)} />
    <g opacity={rp(t, 0.6)}>
      <circle cx={dcx} cy={dcy} r={DR} fill="none" stroke={W30} strokeWidth={2} />
      {Array.from({ length: 96 }, (_, i) => { const a = H(i / 4); const big = i % 4 === 0; const [x0, y0] = P(dcx, dcy, DR - (big ? 18 : 8), a), [x1, y1] = P(dcx, dcy, DR, a); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W55} strokeWidth={big ? 2 : 1} />; })}
      {[0, 6, 12, 18].map((h) => { const [x, y] = P(dcx, dcy, DR - 46, H(h)); return <L key={h} x={x} y={y + 10} s={`${String(h).padStart(2, "0")}h`} size={26} />; })}
      {sw > 0 && <path d={rth} fill="none" stroke={C.peach} strokeWidth={26} strokeLinecap="butt" />}
      {sw > 0 && <line x1={dcx} y1={dcy} x2={P(dcx, dcy, DR - 30, H(h1))[0]} y2={P(dcx, dcy, DR - 30, H(h1))[1]} stroke="#fff" strokeWidth={3} />}
      <circle cx={dcx} cy={dcy} r={7} fill="#fff" />
    </g>
    <g opacity={sw}><L x={P(dcx, dcy, DR + 60, H(9.5))[0]} y={P(dcx, dcy, DR + 60, H(9.5))[1] + 10} s="09:30" c="#fff" size={30} /><L x={P(dcx, dcy, DR + 60, H(16))[0]} y={P(dcx, dcy, DR + 60, H(16))[1] + 10} s="16:00" c="#fff" size={30} />
      <L x={dcx} y={dcy + 360} s="390 min · RTH" c={C.peach} size={34} /></g>
    <L x={dcx} y={dcy + 360} s="1 candle = 1 min" size={30} o={rp(t, 0.6) * (1 - sw)} />
  </Svg>;
};

// 5 · tick / move — one minute of price (Brownian bridge) → candle → Δ in ticks → word
const BRIDGE = (() => { const q = rng(77); const n = 120; let w = 0; const raw: number[] = [0]; for (let i = 1; i <= n; i++) { w += nrm(q) * 1.6; raw.push(w); } const dev = raw.map((v, i) => v - raw[n] * (i / n)); const m = Math.max(...dev.map(Math.abs)); return dev.map((d, i) => 15 * (i / n) + (d / m) * 5.5); })();
export const MinuteWord: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X0 = 240, X1 = 1120, y0 = 680, ts = 24; const Yk = (k: number) => y0 - k * ts; const n = BRIDGE.length - 1;
  const draw = rp(t, 0.05, 1.3, EIO); const hi = Math.max(...BRIDGE), lo = Math.min(...BRIDGE); const pts = BRIDGE.map((v, i) => [X0 + (i / n) * (X1 - X0), Yk(v)] as const);
  const cnd = rp(t, b[0], 0.6, EIO); const mv = rp(t, b[1], 1.3, EIO); const cnt = Math.round(15 * mv); const cx = 1300; const tok = rp(t, b[1] + 1.4, 0.5);
  return <Svg>
    {Array.from({ length: 26 }, (_, k) => k - 6).map((k) => <line key={k} x1={X0 - 20} x2={1420} y1={Yk(k)} y2={Yk(k)} stroke={k === 0 || k === 15 ? W55 : W15} strokeWidth={k === 0 || k === 15 ? 1.5 : 1} />)}
    <clipPath id="a1-mw"><rect x={0} y={0} width={X0 + (X1 - X0) * draw + 4} height={1080} /></clipPath>
    <path d={poly(pts)} fill="none" stroke="#fff" strokeWidth={2.5} clipPath="url(#a1-mw)" strokeLinejoin="round" />
    <circle cx={X0} cy={Yk(0)} r={9} fill="#fff" /><L x={X0 - 18} y={Yk(0) + 9} s="open" a="end" size={26} />
    {draw >= 1 && <><circle cx={X1} cy={Yk(15)} r={9} fill={POS} /><L x={X1 + 18} y={Yk(15) + 40} s="close" a="start" size={26} c={POS} /></>}
    <L x={X0} y={y0 + 200} s="0 s" size={26} /><L x={X1} y={y0 + 200} s="60 s" size={26} /><line x1={X0} x2={X1} y1={y0 + 160} y2={y0 + 160} stroke={W30} />
    {/* candle */}
    <g opacity={cnd}><line x1={cx} x2={cx} y1={Yk(hi)} y2={Yk(lo)} stroke={POS} strokeWidth={3} /><rect x={cx - 30} y={Yk(15)} width={60} height={(Yk(0) - Yk(15)) * cnd} rx={6} fill={POS} />
      {[0, 15].map((k) => <line key={k} x1={X1} x2={cx - 34} y1={Yk(k)} y2={Yk(k)} stroke="#fff" strokeOpacity={0.4} strokeDasharray="4 6" />)}</g>
    {mv > 0 && <g>
      {Array.from({ length: cnt }, (_, k) => <rect key={k} x={cx + 56} y={Yk(k + 1) + 2} width={30} height={ts - 4} rx={4} fill={C.peach} opacity={0.85} />)}
      <L x={cx + 108} y={Yk(cnt) + 10} s={`+${cnt}`} a="start" size={44} c="#fff" w={300} />
      <L x={cx + 108} y={Yk(cnt) + 46} s="ticks" a="start" size={26} />
    </g>}
    <g opacity={tok}><path d={`M${cx + 190},${Yk(7.5)} L${cx + 330},${Yk(7.5)}`} stroke="#fff" strokeWidth={3} /><path d={`M${cx + 320},${Yk(7.5) - 10} L${cx + 334},${Yk(7.5)} L${cx + 320},${Yk(7.5) + 10}`} fill="none" stroke="#fff" strokeWidth={3} />
      <Tag x={cx + 420} y={Yk(7.5) + 4} s={`w${wordOf(15)}`} size={44} bg={C.peach} /></g>
    <L x={240} y={150} s="Δ = (close − open) / tick" a="start" size={36} c="#fff" o={rp(t, b[1])} />
  </Svg>;
};

// 6 · ticks — price lives on the lattice tick·ℤ: continuous curve, its staircase, and the uniform rounding error (Δ²/12)
export const TickLattice: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 220, X1 = 1700, yc = 400, g = 34; const f = (u: number) => 3.2 * Math.sin(u * 5.1) + 1.7 * Math.sin(u * 13.3 + 1) + 0.8 * Math.sin(u * 29 + 2) + 2.2 * u;
  const n = 300; const us = Array.from({ length: n + 1 }, (_, i) => i / n); const draw = rp(t, 0.05, 1.1, EIO); const st = rp(t, 0.9, 1.0, EIO); const er = rp(t, 1.7, 0.9, EIO);
  const Y = (v: number) => yc - (v - 1.2) * g; const X = (u: number) => X0 + u * (X1 - X0);
  const cur = us.filter((u) => u <= draw).map((u) => [X(u), Y(f(u))] as const);
  const stair: string[] = []; let pq = NaN; us.filter((u) => u <= st).forEach((u, i) => { const q = Math.round(f(u)); if (i === 0) stair.push(`M${X(u)},${Y(q)}`); else if (q !== pq) stair.push(`L${X(u)},${Y(pq)} L${X(u)},${Y(q)}`); else stair.push(`L${X(u)},${Y(q)}`); pq = q; });
  const ey = 790, eh = 60; const errPts = us.filter((u) => u <= er).map((u) => [X(u), ey - (f(u) - Math.round(f(u))) * 2 * eh] as const);
  return <Svg>
    {Array.from({ length: 13 }, (_, k) => k - 6).map((k) => <g key={k}><line x1={X0} x2={X1} y1={Y(k + 1.2 + 0) - 0} y2={Y(k + 1.2)} stroke="none" /><line x1={X0} x2={X1} y1={Y(k)} y2={Y(k)} stroke={W15} /></g>)}
    {Array.from({ length: 13 }, (_, k) => k - 6).map((k) => <circle key={k} cx={X0 - 24} cy={Y(k)} r={4} fill={W55} />)}
    <L x={X0 - 44} y={Y(5) + 10} s="p ∈ tick·ℤ" a="end" size={32} c="#fff" o={rp(t, 0.3)} />
    <path d={smoothPath(cur)} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={2.5} />
    <path d={stair.join(" ")} fill="none" stroke={C.peach} strokeWidth={4.5} strokeLinejoin="round" />
    {st > 0 && st < 1 && <circle cx={X(st)} cy={Y(Math.round(f(st)))} r={10} fill="#fff" />}
    <g opacity={rp(t, 1.3)}><line x1={X(0.62)} x2={X(0.62)} y1={Y(Math.round(f(0.62)))} y2={Y(Math.round(f(0.62)) + 1)} stroke={C.peach} strokeWidth={3} /><L x={X(0.62) + 16} y={(Y(Math.round(f(0.62))) + Y(Math.round(f(0.62)) + 1)) / 2 + 10} s="1 tick" a="start" size={30} c={C.peach} /></g>
    <g opacity={er > 0 ? 1 : 0}><line x1={X0} x2={X1} y1={ey} y2={ey} stroke={W30} />{[-1, 1].map((s) => <line key={s} x1={X0} x2={X1} y1={ey - s * eh} y2={ey - s * eh} stroke={W15} strokeDasharray="4 8" />)}
      <path d={poly(errPts)} fill="none" stroke={TEAL} strokeWidth={2} /><L x={X0 - 20} y={ey + 10} s="e" a="end" size={32} c={TEAL} />
      <L x={X1} y={ey - eh - 18} s="Var(e) = Δ²/12" a="end" size={32} c="#fff" o={rp(t, 2.3)} /></g>
  </Svg>;
};

// 7 · up / down / flat — hops on the tick line land in slots of the 64-word vocabulary
export const MovesToWords: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const lx0 = 960, du = 110, ly = 330; const LX = (k: number) => lx0 + k * du; const vx0 = 200, vw = (1720 - 200) / 64, vy = 680; const VX = (w: number) => vx0 + (w + 0.5) * vw;
  const ev: [number, number][] = [[3, b[0]], [-1, b[1]], [0, b[2]]];
  const lit = new Map<number, number>(); ev.forEach(([k, t0]) => { const e = rp(t, t0 + 1.25, 0.4); if (e > 0) lit.set(wordOf(k), e); });
  return <Svg>
    <line x1={LX(-6.4)} x2={LX(6.4)} y1={ly} y2={ly} stroke={W55} strokeWidth={2} />
    {Array.from({ length: 13 }, (_, i) => i - 6).map((k) => <g key={k}><line x1={LX(k)} x2={LX(k)} y1={ly - 12} y2={ly + 12} stroke={k === 0 ? "#fff" : W55} strokeWidth={k === 0 ? 3 : 1.5} /><L x={LX(k)} y={ly + 50} s={k > 0 ? `+${k}` : k < 0 ? `−${-k}` : "0"} size={28} c={k === 0 ? "#fff" : undefined} /></g>)}
    <L x={LX(6.4) + 20} y={ly + 10} s="ticks" a="start" size={28} />
    {Array.from({ length: 64 }, (_, w) => { const e = lit.get(w) ?? 0; return <rect key={w} x={vx0 + w * vw + 1.5} y={vy - 40 - e * 20} width={vw - 3} height={80 + e * 20} rx={5} fill={e > 0 ? C.peach : "rgba(255,255,255,0.12)"} opacity={e > 0 ? 0.4 + 0.6 * e : 1} />; })}
    {[0, 16, 32, 48, 63].map((w) => <L key={w} x={VX(w)} y={vy + 82} s={`w${w}`} size={26} />)}
    <L x={vx0 - 16} y={vy + 10} s="64" a="end" size={34} c="#fff" />
    {ev.map(([k, t0], i) => { const e = rp(t, t0, 0.25); if (t < t0) return null; const hop = c01((t - t0 - 0.1) / 0.75); const steps = Math.abs(k); const pos = k === 0 ? 0 : Math.sign(k) * hop * steps; const ph = (hop * steps) % 1;
      const hx = LX(pos), hy = ly - (k === 0 ? 0 : Math.sin(ph * Math.PI) * 50 * (hop < 1 ? 1 : 0)); const fall = rp(t, t0 + 0.85, 0.45, EIO); const w = wordOf(k);
      const sx = LX(k), sy = ly, ex = VX(w), ey = vy - 60; const mx = (sx + ex) / 2 + (i - 1) * 120, my = (sy + ey) / 2 - 40; const bx = (1 - fall) ** 2 * sx + 2 * (1 - fall) * fall * mx + fall ** 2 * ex, by = (1 - fall) ** 2 * sy + 2 * (1 - fall) * fall * my + fall ** 2 * ey;
      const done = t > (i < 2 ? ev[i + 1][1] : 1e9); const o = done ? 0.55 : 1;
      return <g key={i} opacity={e * o}>
        {k !== 0 && Array.from({ length: Math.floor(hop * steps + 1e-6) }, (_, j) => { const a0 = Math.sign(k) * j, a1 = Math.sign(k) * (j + 1); return <path key={j} d={`M${LX(a0)},${ly} Q${(LX(a0) + LX(a1)) / 2},${ly - 100} ${LX(a1)},${ly}`} fill="none" stroke={k > 0 ? POS : NEG} strokeWidth={3} />; })}
        {fall > 0 && <path d={`M${sx},${sy} Q${mx},${my} ${ex},${ey}`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeDasharray="4 7" />}
        <circle cx={fall > 0 ? bx : hx} cy={fall > 0 ? by : hy} r={13} fill={k > 0 ? POS : k < 0 ? NEG : "#fff"} />
        {k === 0 && <circle cx={LX(0)} cy={ly} r={13 + 40 * ((t - t0) % 0.8)} fill="none" stroke="#fff" opacity={1 - ((t - t0) % 0.8) / 0.8} />}
        <g opacity={rp(t, t0 + 1.25, 0.4)}><Tag x={VX(w) + [150, -150, 0][i]} y={vy - [140, 140, 215][i]} s={`${k > 0 ? "+" : k < 0 ? "−" : ""}${Math.abs(k)} → w${w}`} size={30} bg={k > 0 ? POS : k < 0 ? NEG : "#fff"} /></g>
      </g>; })}
    <L x={960} y={180} s="w = f(Δ ticks)" size={38} c="#fff" o={rp(t, 0.3)} />
  </Svg>;
};

// 8 · vocab / range — word frequencies on a log axis: fat tails vs a Gaussian
export const FatTails: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 240, X1 = 1680, yb = 760, dec = 75; const bw = (X1 - X0) / 64; const lf = (w: number) => 6.2 - 2.7 * Math.log10(1 + ((w - 31.5) / 2.6) ** 2); const lg = (w: number) => 6.2 - (((w - 31.5) / 3.6) ** 2) * 0.217;
  const grow = rp(t, 0.05, 1.3, EIO); const ga = rp(t, 1.1, 0.8, EIO); const rg = rp(t, b, 0.5);
  return <Svg>
    {[0, 2, 4, 6].map((d) => <line key={d} x1={X0} x2={X1} y1={yb - d * dec} y2={yb - d * dec} stroke={W15} strokeDasharray="3 9" />)}
    <line x1={X0} x2={X1} y1={yb} y2={yb} stroke={W55} strokeWidth={2} />
    <L x={X0 - 20} y={yb - 6 * dec + 10} s="log count" a="end" size={26} />
    {Array.from({ length: 64 }, (_, w) => { const v = Math.max(0.15, lf(w)) * grow; const tail = w < 6 || w > 57; const mid = w === 31 || w === 32; return <rect key={w} x={X0 + w * bw + 2} y={yb - v * dec} width={bw - 4} height={v * dec} rx={3} fill={mid && rg > 0.5 ? "#fff" : tail && rg > 0.5 ? GOLD : w < 32 ? NEG : POS} opacity={0.8} />; })}
    <path d={smoothPath(Array.from({ length: 64 }, (_, w) => w).filter((w) => lg(w) > 0.02).map((w) => [X0 + (w + 0.5) * bw, yb - lg(w) * dec * ga] as const))} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="8 7" opacity={ga} />
    {[0, 16, 31, 48, 63].map((w) => <L key={w} x={X0 + (w + 0.5) * bw} y={yb + 44} s={`w${w}`} size={26} />)}
    <g opacity={ga}><L x={X1} y={200} s="p(k) ∝ (1 + k²/ν)^−(ν+1)/2" a="end" size={34} c="#fff" /><L x={X1} y={244} s="- - Gaussian" a="end" size={28} /></g>
    <g opacity={rg}><Tag x={X0 + 32 * bw} y={yb - 6.2 * dec - 50} s="silence" size={30} /><Tag x={X0 + 3 * bw + 40} y={yb - 2.3 * dec - 60} s="tariff headline" bg={GOLD} size={30} /><Tag x={X0 + 61 * bw - 40} y={yb - 2.3 * dec - 60} s="tariff headline" bg={GOLD} size={30} /></g>
    <L x={X0} y={200} s="64 words" a="start" size={44} c="#fff" o={rp(t, 0.3)} />
  </Svg>;
};

// 9 · day — one sentence = 390 minute-words as a polar bar chart
export const PolarDay: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 720, cy = 490, r0 = 150; const gap = 0.5; const A = (i: number) => -Math.PI / 2 + gap / 2 + (i / 390) * (Math.PI * 2 - gap); const n = Math.min(390, Math.floor(390 * rp(t, 0.1, Math.max(1, b), EIO)));
  const bars: React.ReactNode[] = []; for (let i = 0; i < n; i++) { const k = TICKS[i]; const len = 6 + Math.min(230, Math.abs(k) * 0.85); const [x0, y0] = P(cx, cy, r0, A(i)), [x1, y1] = P(cx, cy, r0 + len, A(i)); bars.push(<line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={i === n - 1 ? "#fff" : k >= 0 ? POS : NEG} strokeWidth={i === n - 1 ? 5 : 2.6} opacity={0.85} />); }
  const last = TICKS[Math.max(0, n - 1)];
  return <Svg>
    <circle cx={cx} cy={cy} r={r0 - 8} fill="none" stroke={W30} />
    {bars}
    {([["09:30", 0, "start"], ["12:00", 150, "middle"], ["14:00", 270, "middle"], ["16:00", 390, "end"]] as [string, number, "start" | "middle" | "end"][]).map(([s, i, an]) => { const [x, y] = P(cx, cy, r0 - 34, A(i)); return <L key={s} x={x + (an === "start" ? -6 : an === "end" ? 6 : 0)} y={y + 14} s={s} a={an} size={24} />; })}
    <g opacity={n > 0 ? 1 : 0}><L x={cx} y={cy + 14} s={`w${wordOf(last)}`} c="#fff" size={40} /></g>
    <g opacity={rp(t, 0.2)}><Hero x={1250} y={470} s={fmt(n)} size={170} /><L x={1258} y={540} s="words · 1 day" a="start" size={34} c="#fff" /><L x={1258} y={588} s="1 bar = 1 minute" a="start" size={28} /></g>
  </Svg>;
};

// 10 · total — raster of minutes × days for 10 markets (intraday U-shaped volatility), counter to 6,432,660
const RAST = (() => { const q = rng(2024); const cols = 110, rows = 60; return Array.from({ length: rows }, (_, r) => { const vm = 0.6 + q() * 0.8; return Array.from({ length: cols }, (_, c) => { const u = 1 + 1.8 * Math.exp(-c / 7) + 0.9 * Math.exp(-(cols - 1 - c) / 5); return Math.min(1, Math.abs(nrm(q)) * 0.28 * u * vm); }); }); })();
export const Raster: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 300, Y0 = 270, cw = 12, rh = 9.4; const prog = rp(t, 0.05, 2.2, EIO); const shownRows = prog * 60;
  return <Svg>
    {RAST.map((row, r) => r > shownRows ? null : row.map((v, c) => <rect key={`${r}-${c}`} x={X0 + c * cw} y={Y0 + r * rh + Math.floor(r / 6) * 3} width={cw - 1.5} height={rh - 1.5} fill={C.peach} opacity={(0.1 + v * 0.9) * c01(shownRows - r)} />))}
    {MKTS10.map((m, i) => <L key={m} x={X0 - 20} y={Y0 + (i * 6 + 3) * rh + i * 3 + 8} s={m} a="end" size={24} c="#fff" o={c01(shownRows / 6 - i)} />)}
    <L x={X0} y={Y0 + 60 * rh + 70} s="09:30" a="start" size={26} /><L x={X0 + 110 * cw} y={Y0 + 60 * rh + 70} s="16:00" a="end" size={26} />
    <Hero x={X0 - 8} y={210} s={fmt(Math.round(6432660 * prog))} size={130} />
    <L x={X0 + 110 * cw} y={200} s="words · 2020 → 2026" a="end" size={30} o={rp(t, 0.3)} />
  </Svg>;
};

// 11 · short / human — 6.4M on a log ruler, then the same count as a life-in-weeks grid (≈ 7 years)
export const BookYears: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 220, X1 = 1700, ry = 250; const X = (d: number) => X0 + (d / 9) * (X1 - X0); const lr = rp(t, 0.05, 0.8, EIO); const mk = rp(t, 0.5, 0.9, EIO);
  const cs = 30, gx = 190, gy = 440; const weeks = Math.floor(352 * rp(t, b + 0.1, 2.2, EIO));
  return <Svg>
    <g opacity={1 - 0.6 * rp(t, b, 0.5)}>
      <line x1={X0} x2={X0 + (X1 - X0) * lr} y1={ry} y2={ry} stroke={W55} strokeWidth={2} />
      {Array.from({ length: 9 }, (_, e) => [1, 2, 3, 4, 5, 6, 7, 8, 9].map((m) => { const d = e + Math.log10(m); if (d / 9 > lr) return null; return <line key={`${e}${m}`} x1={X(d)} x2={X(d)} y1={ry - (m === 1 ? 18 : 9)} y2={ry + (m === 1 ? 18 : 9)} stroke={m === 1 ? "#fff" : W55} strokeWidth={m === 1 ? 2.5 : 1.2} />; }))}
      {[0, 3, 6, 9].map((e) => <L key={e} x={X(e)} y={ry + 56} s={`10${["⁰", "", "", "³", "", "", "⁶", "", "", "⁹"][e]}`} size={30} o={c01(lr * 9 - e + 0.5)} />)}
      <L x={X1 + 20} y={ry + 10} s="words" a="start" size={28} />
      <g opacity={mk}><line x1={X(6.808)} x2={X(6.808)} y1={ry - 60} y2={ry + 20} stroke={C.peach} strokeWidth={4} /><circle cx={X(6.808)} cy={ry} r={11} fill={C.peach} /><Tag x={X(6.808)} y={ry - 86} s="6.4M" bg={C.peach} size={32} /></g>
    </g>
    {weeks > 0 && <g>
      {Array.from({ length: 7 }, (_, r) => <L key={r} x={gx - 20} y={gy + r * cs + 18} s={`${r + 1}`} a="end" size={22} />)}
      {Array.from({ length: 7 * 52 }, (_, i) => { const r = Math.floor(i / 52), c = i % 52; const on = i < weeks; return <rect key={i} x={gx + c * cs} y={gy + r * cs} width={cs - 5} height={cs - 5} rx={4} fill={on ? (i === weeks - 1 ? "#fff" : C.peach) : "rgba(255,255,255,0.1)"} opacity={on ? 0.9 : 1} />; })}
      <L x={gx} y={gy - 24} s="1 cell = 1 week" a="start" size={26} />
      <Hero x={gx} y={gy + 7 * cs + 150} s="≈ 7 years" size={110} c={C.peach} o={c01((weeks - 200) / 150)} />
    </g>}
  </Svg>;
};

// 12 · amazon / chronos — a probabilistic forecaster: history, then sampled futures and their quantile fan
const HIST = (() => { const q = rng(515); let v = 0; return Array.from({ length: 140 }, () => (v += nrm(q) * 0.9 + 0.03)); })();
const SAMP = Array.from({ length: 36 }, (_, s) => { const q = rng(800 + s); let v = HIST[139]; return Array.from({ length: 70 }, () => (v += nrm(q) * 0.9)); });
export const ChronosFan: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 200, Xn = 1100, X1 = 1700, yc = 470, sy = 16; const Yv = (v: number) => yc - (v - HIST[139]) * sy; const draw = rp(t, 0.05, 1.4, EIO);
  const hp = HIST.map((v, i) => [X0 + (i / 139) * (Xn - X0), Yv(v)] as const).filter((_, i) => i / 139 <= draw);
  const fan = rp(t, b, 1.4, EIO); const band = rp(t, b + 1.2, 0.8, EIO);
  const env = (z: number) => Array.from({ length: 30 }, (_, i) => { const h = (i / 29) * 70; return [Xn + (h / 70) * (X1 - Xn), Yv(HIST[139] - z * 0.9 * Math.sqrt(h))] as const; });
  const up = env(1.28), dn = env(-1.28);
  return <Svg>
    <line x1={Xn} x2={Xn} y1={170} y2={800} stroke="#fff" strokeOpacity={0.4} strokeDasharray="5 8" /><L x={Xn} y={150} s="t" size={32} c="#fff" />
    <path d={poly([...up, ...[...dn].reverse()]) + " Z"} fill={C.peach} opacity={0.14 * band} />
    {[up, dn].map((e, i) => <path key={i} d={smoothPath(e)} fill="none" stroke={C.peach} strokeWidth={2.5} opacity={band} />)}
    {SAMP.map((s, k) => { const m = Math.floor(70 * c01(fan * 1.4 - k / 36 * 0.4)); if (m < 2) return null; return <path key={k} d={poly([[Xn, Yv(HIST[139])], ...s.slice(0, m).map((v, i) => [Xn + ((i + 1) / 70) * (X1 - Xn), Yv(v)] as const)])} fill="none" stroke="#fff" strokeOpacity={0.22} strokeWidth={1.4} />; })}
    <path d={poly(hp)} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
    <g opacity={band}><L x={X1 + 12} y={up[29][1] + 8} s="q10" a="start" size={26} c={C.peach} /><L x={X1 + 12} y={dn[29][1] + 8} s="q90" a="start" size={26} c={C.peach} /></g>
    <L x={X0} y={170} s="p( xₜ₊₁ … xₜ₊ₕ | x₁ … xₜ )" a="start" size={38} c="#fff" o={rp(t, b)} />
    <Tag x={X0 + 170} y={860} s="Amazon · Chronos" bg={C.peach} size={32} o={rp(t, b - 0.2)} />
  </Svg>;
};

// 13 · scale / quant — mean scaling x̃ = x / mean|x|, then uniform binning into a fixed token vocabulary
const SER = (() => { const q = rng(919); let v = 0; return Array.from({ length: 64 }, (_, i) => (v = 0.8 * v + nrm(q) * 0.6) + Math.sin(i / 6) * 1.1); })();
export const ScaleQuant: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 260, X1 = 1400, yc = 480; const mabs = SER.reduce((a, v) => a + Math.abs(v), 0) / SER.length; const sc = rp(t, 0.15, 1.0, EIO);
  const nb = 14, a = 3.5; const bh = 560 / nb; const Yn = (z: number) => yc - (z / a) * 280; const qz = rp(t, b, 1.1, EIO);
  const raw = (v: number) => 230 - v * 26; // raw: offset & unscaled, sitting high
  const bin = (z: number) => Math.max(0, Math.min(nb - 1, Math.floor(((z + a) / (2 * a)) * nb))); const zc = (k: number) => -a + (k + 0.5) * (2 * a / nb);
  const used = new Set(SER.map((v) => bin(v / mabs)));
  return <Svg>
    <g opacity={qz}>{Array.from({ length: nb + 1 }, (_, k) => <line key={k} x1={X0} x2={X1} y1={yc + 280 - k * bh} y2={yc + 280 - k * bh} stroke={W30} strokeDasharray="3 8" />)}</g>
    <g opacity={sc}><line x1={X0} x2={X1} y1={Yn(a)} y2={Yn(a)} stroke={W30} /><line x1={X0} x2={X1} y1={Yn(-a)} y2={Yn(-a)} stroke={W30} /><line x1={X0} x2={X1} y1={yc} y2={yc} stroke={W30} strokeDasharray="6 8" /></g>
    {SER.map((v, i) => { const z = v / mabs; const x = X0 + (i / 63) * (X1 - X0); const y0 = raw(v), y1 = Yn(z), y2 = Yn(zc(bin(z))); const y = lerp(lerp(y0, y1, sc), y2, qz); const k = bin(z);
      return <g key={i} opacity={c01(t * 3 - i / 64)}>{qz > 0 && <line x1={x} x2={x} y1={y1} y2={y} stroke={W30} />}<circle cx={x} cy={y} r={qz > 0.5 ? 8 : 6} fill={qz > 0.5 ? (k >= nb / 2 ? POS : NEG) : "#fff"} /></g>; })}
    <path d={smoothPath(SER.map((v, i) => [X0 + (i / 63) * (X1 - X0), lerp(raw(v), Yn(v / mabs), sc)] as const))} fill="none" stroke="#fff" strokeOpacity={0.4 * (1 - qz)} strokeWidth={2} />
    <g opacity={qz}>{Array.from({ length: nb }, (_, k) => <g key={k}><rect x={1520} y={yc + 280 - (k + 1) * bh + 3} width={120} height={bh - 6} rx={8} fill={used.has(k) ? (k >= nb / 2 ? POS : NEG) : "rgba(255,255,255,0.1)"} opacity={used.has(k) ? 0.85 : 1} /><L x={1580} y={yc + 280 - (k + 0.5) * bh + 9} s={`${k}`} size={24} c={used.has(k) ? "#0A0A0A" : "#fff"} /></g>)}
      <L x={1580} y={yc - 310} s="tokens" size={28} /></g>
    <L x={X0} y={160} s="x̃ = x / mean|x|" a="start" size={40} c="#fff" o={rp(t, 0.2)} />
    <L x={X0} y={900} s="token = ⌊ (x̃ + a) / Δ ⌋" a="start" size={36} c={C.peach} o={qz} />
  </Svg>;
};

// 14 · kronos / klines — Hilbert space-filling curve of order n holds 4ⁿ candles; 12B+ ≈ 4^16.8
const d2xy = (n: number, d: number) => { let x = 0, y = 0, t = d; for (let s = 1; s < n; s *= 2) { const rx = 1 & (t / 2), ry = 1 & (t ^ rx); if (ry === 0) { if (rx === 1) { x = s - 1 - x; y = s - 1 - y; } const tmp = x; x = y; y = tmp; } x += s * rx; y += s * ry; t = Math.floor(t / 4); } return [x, y] as const; };
const HIL = [1, 2, 3, 4, 5, 6].map((o) => { const n = 2 ** o; return Array.from({ length: n * n }, (_, d) => d2xy(n, d)); });
const UPDN = (() => { const q = rng(3131); return Array.from({ length: 4096 }, () => q() > 0.5); })();
export const Hilbert: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const S = 640, X0 = 260, Y0 = 170; const ord = Math.min(6, 1 + Math.floor(rp(t, 0.1, Math.max(1.5, b - 0.6), EIO) * 5.999)); const n = 2 ** ord; const cs = S / n; const pts = HIL[ord - 1];
  const big = rp(t, b, 0.6, EIO); const age = c01(((t - 0.1) / Math.max(1.5, b - 0.6)) * 6 - (ord - 1));
  return <Svg>
    {pts.map(([x, y], d) => <rect key={d} x={X0 + x * cs + 1} y={Y0 + (n - 1 - y) * cs + 1} width={cs - 2} height={cs - 2} rx={Math.min(6, cs * 0.15)} fill={UPDN[(d * 7) % 4096] ? POS : NEG} opacity={0.32} />)}
    <path d={poly(pts.map(([x, y]) => [X0 + (x + 0.5) * cs, Y0 + (n - 1 - y + 0.5) * cs] as const))} fill="none" stroke="#fff" strokeWidth={Math.max(1.5, 5 - ord * 0.6)} strokeLinejoin="round" opacity={0.9} pathLength={1} strokeDasharray={`${Math.min(1, 0.3 + age)} 1`} />
    <g opacity={1 - big}><Hero x={1060} y={430} s={fmt(4 ** ord)} size={150} /><L x={1068} y={500} s={`order ${ord} · 4ⁿ candles`} a="start" size={34} c="#fff" /></g>
    <g opacity={big}><Hero x={1060} y={430} s="12B+" size={190} c={C.peach} /><L x={1068} y={500} s="candles ≈ 4^16.8" a="start" size={34} c="#fff" /></g>
    <Tag x={1220} y={620} s="Tsinghua · Kronos" bg={C.peach} size={32} o={rp(t, 0.6)} />
  </Svg>;
};

// 15 · exch / serious — 45 exchanges as a Fibonacci lattice on a rotating sphere, then a preferential-attachment network grows
const FIB = Array.from({ length: 45 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 45, r = Math.sqrt(1 - y * y), ph = i * 2.39996323; return [Math.cos(ph) * r, y, Math.sin(ph) * r] as const; });
const BA = (() => { const q = rng(4545); const deg = new Array(45).fill(0); const E: [number, number][] = [[0, 1], [1, 2], [0, 2]]; deg[0] = 2; deg[1] = 2; deg[2] = 2;
  for (let v = 3; v < 45; v++) { const ch = new Set<number>(); while (ch.size < 2) { const tot = deg.slice(0, v).reduce((a, d) => a + d, 0); let r = q() * tot; let u = 0; for (; u < v; u++) { r -= deg[u]; if (r <= 0) break; } ch.add(Math.min(u, v - 1)); } ch.forEach((u) => { E.push([u, v]); deg[u]++; deg[v]++; }); }
  return E; })();
export const Exchanges: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 720, cy = 480, R = 330; const rot = t * 0.4, tilt = 0.38; const pr = ([x, y, z]: readonly [number, number, number]) => { const x1 = x * Math.cos(rot) + z * Math.sin(rot), z1 = -x * Math.sin(rot) + z * Math.cos(rot); const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt), z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt); return [cx + x1 * R, cy - y2 * R, z2] as const; };
  const nPts = Math.floor(45 * rp(t, 0.05, 1.3, EIO)); const ne = Math.floor(BA.length * rp(t, b, 1.6, EIO)); const deg = new Array(45).fill(0); BA.slice(0, ne).forEach(([u, v]) => { deg[u]++; deg[v]++; });
  const grat: React.ReactNode[] = [];
  for (let m = 0; m < 6; m++) { const ph = (m / 6) * Math.PI; const pts = Array.from({ length: 49 }, (_, i) => { const th = (i / 48) * Math.PI * 2; return pr([Math.cos(th) * Math.cos(ph), Math.sin(th), Math.cos(th) * Math.sin(ph)]); }); grat.push(<path key={`m${m}`} d={poly(pts.map((p) => [p[0], p[1]] as const))} fill="none" stroke="rgba(255,255,255,0.12)" />); }
  for (let l = -2; l <= 2; l++) { const la = (l / 6) * Math.PI; const pts = Array.from({ length: 49 }, (_, i) => { const th = (i / 48) * Math.PI * 2; return pr([Math.cos(la) * Math.cos(th), Math.sin(la), Math.cos(la) * Math.sin(th)]); }); grat.push(<path key={`l${l}`} d={poly(pts.map((p) => [p[0], p[1]] as const))} fill="none" stroke="rgba(255,255,255,0.12)" />); }
  const pp = FIB.map(pr);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.35)" stroke={W30} strokeWidth={2} />
    {grat}
    {BA.slice(0, ne).map(([u, v], i) => { const a = pp[u], bb = pp[v]; const mx = (a[0] + bb[0]) / 2, my = (a[1] + bb[1]) / 2; const k = 1.18; const qx = cx + (mx - cx) * k, qy = cy + (my - cy) * k; const z = (a[2] + bb[2]) / 2;
      return <path key={i} d={`M${a[0]},${a[1]} Q${qx},${qy} ${bb[0]},${bb[1]}`} fill="none" stroke={C.peach} strokeWidth={1.8} opacity={0.25 + 0.5 * c01(z + 0.6)} />; })}
    {pp.slice(0, nPts).map(([x, y, z], i) => <circle key={i} cx={x} cy={y} r={(6 + Math.sqrt(deg[i]) * 3.2) * (0.7 + 0.3 * c01(z + 1))} fill={z > -0.1 ? "#fff" : W30} opacity={z > -0.1 ? 0.95 : 0.6} />)}
    <g opacity={rp(t, 0.2)}><Hero x={1250} y={460} s={`${nPts}`} size={190} /><L x={1258} y={530} s="exchanges" a="start" size={34} c="#fff" /><L x={1258} y={578} s="Fibonacci lattice" a="start" size={28} /></g>
    <g opacity={rp(t, b + 0.4)}><L x={1258} y={680} s="P(k) ∝ k⁻³" a="start" size={40} c={C.peach} /><L x={1258} y={724} s="preferential attachment" a="start" size={28} /></g>
  </Svg>;
};
