// 07_cta — native 1920×1080 figures
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, Tag, EIO, TEAL, GOLD, LILAC } from "../hooks";
import { Svg, L, Big, P, W, gauss, draw, LIN } from "./A05";

type F = { t: number; b?: number[] };

// 1 · Predicting harder fails: two Lorenz trajectories 10⁻⁵ apart diverge (sensitive dependence)
const lorenz = (x0: number, n: number) => { const s = 10, r = 28, bb = 8 / 3, h = 0.01; let [x, y, z] = [x0, 1, 20]; const o: [number, number, number][] = [];
  const f = (a: number, b2: number, c: number) => [s * (b2 - a), a * (r - c) - b2, a * b2 - bb * c];
  for (let i = 0; i < n; i++) { const k1 = f(x, y, z), k2 = f(x + h / 2 * k1[0], y + h / 2 * k1[1], z + h / 2 * k1[2]), k3 = f(x + h / 2 * k2[0], y + h / 2 * k2[1], z + h / 2 * k2[2]), k4 = f(x + h * k3[0], y + h * k3[1], z + h * k3[2]);
    x += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); z += h / 6 * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]); o.push([x, y, z]); } return o; };
export const Lorenz: React.FC<F> = ({ t, b = [2.48] }) => {
  const N = 2600; const A = React.useMemo(() => lorenz(1, N), []), B = React.useMemo(() => lorenz(1.00001, N), []);
  const cx = 620, sc = 15, X = (p: number[]) => cx + p[0] * sc, Y = (p: number[]) => 880 - p[2] * sc;
  const na = Math.floor(lerp(0, 1100, rp(t, 0, b[0], LIN)) + lerp(0, N - 1100, rp(t, b[0], 3.0, LIN))); const nb = t > b[0] ? na : 0;
  const pa = (P2: [number, number, number][], n: number) => P2.slice(0, Math.max(2, n)).filter((_, i) => i % 2 === 0).map((p, i) => `${i ? "L" : "M"}${X(p).toFixed(1)},${Y(p).toFixed(1)}`).join(" ");
  const dist = A.map((p, i) => Math.hypot(p[0] - B[i][0], p[1] - B[i][1], p[2] - B[i][2]));
  const gx0 = 1240, gx1 = 1760, gy = 820, gh = 300; const GX = (i: number) => gx0 + (i / N) * (gx1 - gx0), GY = (d: number) => gy - ((Math.log10(Math.max(1e-6, d)) + 6) / 8) * gh;
  const ca = A[Math.max(0, na - 1)], cb = B[Math.max(0, nb - 1)];
  return <Svg>
    <path d={pa(A, na)} fill="none" stroke={W(0.75)} strokeWidth={1.4} />
    {nb > 0 && <path d={pa(B, nb)} fill="none" stroke={NEG} strokeWidth={1.4} opacity={0.85} />}
    <circle cx={X(ca)} cy={Y(ca)} r={9} fill="#fff" />{nb > 0 && <circle cx={X(cb)} cy={Y(cb)} r={9} fill={NEG} />}
    <L x={1240} y={240} s="ẋ = σ(y − x)" c="#fff" size={34} a="start" o={rp(t, 0.2)} />
    <L x={1240} y={290} s="ẏ = x(ρ − z) − y" c="#fff" size={34} a="start" o={rp(t, 0.35)} />
    <L x={1240} y={340} s="ż = xy − βz" c="#fff" size={34} a="start" o={rp(t, 0.5)} />
    <g opacity={rp(t, b[0], 0.5)}><L x={1240} y={430} s="Δx₀ = 10⁻⁵" c={NEG} size={34} a="start" />
      <line x1={gx0} x2={gx1} y1={gy} y2={gy} stroke={W(0.4)} /><line x1={gx0} x2={gx0} y1={gy} y2={gy - gh} stroke={W(0.4)} />
      {[-4, -2, 0, 2].map((e) => <L key={e} x={gx0 - 12} y={GY(Math.pow(10, e)) + 8} s={`10${["⁻⁴", "⁻²", "⁰", "²"][[-4, -2, 0, 2].indexOf(e)]}`} a="end" size={22} />)}
      <path d={dist.slice(0, nb).filter((_, i) => i % 4 === 0).map((d, i) => `${i ? "L" : "M"}${GX(i * 4).toFixed(1)},${GY(d).toFixed(1)}`).join(" ")} fill="none" stroke={NEG} strokeWidth={2.5} />
      <L x={gx1} y={gy + 40} s="|δ(t)| ∝ e^(λt)" c={W(0.85)} size={28} a="end" /></g>
  </Svg>;
};

// 2 · Stacking many small edges: the sum's mean grows like N, its noise like √N → P(loss) = Φ(−IC·√N)
export const Stack: React.FC<F> = ({ t }) => {
  const cx = 560, y0 = 760, sx = 105, H = 380; const lnN = lerp(0, Math.log(4000), rp(t, 0.3, 3.2, EIO)); const N = Math.round(Math.exp(lnN)); const ic = 0.05; const m = ic * Math.sqrt(N);
  const pdf = (z: number) => Math.exp(-((z - m) ** 2) / 2); const xs = Array.from({ length: 181 }, (_, i) => -4 + (i / 180) * 11);
  const pts = xs.map((z) => [cx + z * sx, y0 - pdf(z) * H] as const); const lossPts = pts.filter((_, i) => xs[i] <= 0);
  const ghosts = [1, 30, 300].map((n) => ic * Math.sqrt(n));
  return <Svg>
    <line x1={cx - 4 * sx} x2={cx + 7 * sx} y1={y0} y2={y0} stroke={W(0.45)} />
    <line x1={cx} x2={cx} y1={y0 + 20} y2={y0 - H - 40} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" /><L x={cx} y={y0 + 50} s="0" size={28} c="#fff" />
    {ghosts.map((g, i) => g < m - 0.05 ? <path key={i} d={smoothPath(xs.map((z) => [cx + z * sx, y0 - Math.exp(-((z - g) ** 2) / 2) * H] as const))} fill="none" stroke={W(0.18)} strokeWidth={1.5} /> : null)}
    {lossPts.length > 1 && <path d={`${smoothPath(lossPts)} L${cx},${y0} L${lossPts[0][0]},${y0} Z`} fill={NEG} opacity={0.45} />}
    <path d={`${smoothPath(pts.filter((_, i) => xs[i] >= 0))} L${pts[pts.length - 1][0]},${y0} L${cx},${y0} Z`} fill={POS} opacity={0.3} />
    <path d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth={3.5} />
    <line x1={cx + m * sx} x2={cx + m * sx} y1={y0} y2={y0 - H} stroke={POS} strokeWidth={2.5} />
    <L x={cx + 7 * sx} y={y0 + 50} s="P&L / σ" size={26} a="end" />
    <Big x={1460} y={330} s={fmt(N)} size={120} /><L x={1466} y={380} s="small edges · N" a="start" size={28} />
    <L x={1460} y={520} s="IR = IC · √N" c="#fff" size={46} a="start" o={rp(t, 0.6)} />
    <L x={1460} y={590} s="P(loss) = Φ(−IC·√N)" c={NEG} size={34} a="start" o={rp(t, 1.4)} />
  </Svg>;
};

// 3 · Rules do the rest: elementary cellular automaton, rule 30, grown from one cell
export const Rule30: React.FC<F> = ({ t, b = [1.81] }) => {
  const R = 52, Wc = 2 * R + 1, cs = 11, x0 = 960 - (Wc * cs) / 2, y0 = 210; const rows = React.useMemo(() => { const o: number[][] = []; let r = new Array(Wc).fill(0); r[R] = 1; for (let i = 0; i < R; i++) { o.push(r); const nr = r.map((_, j) => { const l = r[j - 1] ?? 0, c = r[j], rr = r[j + 1] ?? 0; return (30 >> (l * 4 + c * 2 + rr)) & 1; }); r = nr; } return o; }, []);
  const shown = rp(t, 0.4, 2.6, LIN) * R; const pats = [7, 6, 5, 4, 3, 2, 1, 0];
  return <Svg>
    <g opacity={rp(t, 0, 0.5)}>{pats.map((p, k) => { const bx = 470 + k * 130; return <g key={k}>{[2, 1, 0].map((bit, j) => <rect key={j} x={bx + j * 22} y={120} width={20} height={20} rx={3} fill={(p >> bit) & 1 ? "#fff" : "none"} stroke={W(0.6)} />)}
      <rect x={bx + 22} y={146} width={20} height={20} rx={3} fill={(30 >> p) & 1 ? C.peach : "none"} stroke={C.peach} /></g>; })}</g>
    {rows.map((r, i) => i < shown ? r.map((v, j) => v ? <rect key={`${i}-${j}`} x={x0 + j * cs} y={y0 + i * cs} width={cs - 1.5} height={cs - 1.5} rx={1.5} fill={i > shown - 2 ? "#fff" : C.peach} opacity={0.88} /> : null) : null)}
    <L x={1660} y={170} s="rule 30" c="#fff" size={34} a="start" o={rp(t, 0.3)} />
    <Tag x={960} y={y0 + R * cs + 50} s="OpenHedge" size={36} o={rp(t, b[0], 0.5)} />
  </Svg>;
};

// 4 · How it is built: a directed pipeline — 100 funds → filter → agent → trades; the next-minute guess is struck out
export const Pipeline: React.FC<F> = ({ t, b = [2.16] }) => {
  const fx = 300, nodes = Array.from({ length: 100 }, (_, i) => [fx + (i % 10) * 26, 260 + Math.floor(i / 10) * 50] as const);
  const F2 = [820, 500], AG = [1160, 500], TR = [1520, 500]; const e1 = rp(t, 0.3, 0.9, EIO), e2 = rp(t, 0.9, 0.6, EIO), e3 = rp(t, 1.3, 0.6, EIO); const no = rp(t, b[0], 0.6, EIO);
  const flow = (t * 0.9) % 1;
  return <Svg>
    {nodes.map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r={6} fill={TEAL} opacity={rp(t, i * 0.004, 0.3)} />{i % 7 === 0 && <line x1={p[0]} y1={p[1]} x2={lerp(p[0], F2[0], e1)} y2={lerp(p[1], F2[1], e1)} stroke={TEAL} strokeOpacity={0.25} />}</g>)}
    <L x={fx + 117} y={790} s="100 funds" c={TEAL} size={30} o={rp(t, 0.2)} />
    <g opacity={e1}><path d={`M${F2[0] - 60},${F2[1] - 70} L${F2[0] + 60},${F2[1] - 70} L${F2[0] + 14},${F2[1] + 10} L${F2[0] + 14},${F2[1] + 70} L${F2[0] - 14},${F2[1] + 60} L${F2[0] - 14},${F2[1] + 10} Z`} fill={W(0.1)} stroke="#fff" strokeWidth={2.5} /><L x={F2[0]} y={F2[1] + 120} s="filter" size={30} c="#fff" /></g>
    {draw(`M${F2[0] + 70},${F2[1]} L${AG[0] - 80},${AG[1]}`, e2, "#fff", 3)}
    <g opacity={e2}><circle cx={AG[0]} cy={AG[1]} r={70} fill={C.peach} fillOpacity={0.2} stroke={C.peach} strokeWidth={3} />{Array.from({ length: 6 }, (_, k) => { const [x, y] = P((k / 6) * Math.PI * 2 + t * 0.6, 44, AG[0], AG[1]); return <circle key={k} cx={x} cy={y} r={7} fill={C.peach} />; })}<L x={AG[0]} y={AG[1] + 120} s="agent" size={30} c={C.peach} /></g>
    {draw(`M${AG[0] + 80},${AG[1]} L${TR[0] - 50},${TR[1]}`, e3, "#fff", 3)}
    <g opacity={e3}><path d={`M${TR[0] - 30},${TR[1] + 30} L${TR[0]},${TR[1] - 30} L${TR[0] + 30},${TR[1] + 30} Z`} fill={POS} /><L x={TR[0]} y={TR[1] + 120} s="trades" size={30} c={POS} /></g>
    {e3 > 0.5 && [0, 1, 2].map((k) => { const u = (flow + k / 3) % 1; return <circle key={k} cx={lerp(F2[0] + 70, TR[0] - 50, u)} cy={F2[1]} r={6} fill="#fff" opacity={0.9} />; })}
    <g opacity={no} transform={`translate(${AG[0]} 230)`}><path d="M-120,40 L0,40" stroke="#fff" strokeWidth={2.5} /><path d="M0,40 L110,-30 M0,40 L110,110" stroke={W(0.6)} strokeWidth={2} strokeDasharray="5 6" /><path d="M0,40 L110,-30 L110,110 Z" fill={W(0.08)} />
      <path d="M30,-20 L90,100 M90,-20 L30,100" stroke={NEG} strokeWidth={6} strokeLinecap="round" /><L x={50} y={-48} s="next minute" c={NEG} size={28} /></g>
    <Tag x={960} y={120} s="OpenHedge" size={30} />
  </Svg>;
};

// 5 · Reading 100 funds: a bipartite ring — positions as chords; the filter keeps only consensus
export const Funds: React.FC<F> = ({ t, b = [3.54] }) => {
  const cx = 760, cy = 500, R = 360, r = 120, nA = 14; const q = rng(21); const cons = Array.from({ length: nA }, (_, k) => (k === 2 || k === 7 || k === 11 ? 1 : 0));
  const links = React.useMemo(() => { const o: [number, number, number][] = []; for (let i = 0; i < 100; i++) for (let m = 0; m < 4; m++) { const k = q() < 0.45 ? [2, 7, 11][Math.floor(q() * 3)] : Math.floor(q() * nA); o.push([i, k, cons[k] ? 1 : q() < 0.5 ? 1 : -1]); } return o; }, []);
  const fl = rp(t, b[0], 0.8, EIO); const n = Math.floor(rp(t, 0.1, 1.6, EIO) * 100);
  const FP = (i: number) => P((i / 100) * Math.PI * 2 - Math.PI / 2 + t * 0.03, R, cx, cy), AP = (k: number) => P((k / nA) * Math.PI * 2 - Math.PI / 2, r, cx, cy);
  return <Svg>
    {links.map(([i, k, s], j) => { if (i >= n) return null; const [x1, y1] = FP(i), [x2, y2] = AP(k); const keep = cons[k]; const o = keep ? lerp(0.22, 0.55, fl) : lerp(0.2, 0.02, fl);
      return <path key={j} d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} fill="none" stroke={s > 0 ? POS : NEG} strokeOpacity={o} strokeWidth={keep ? lerp(1.2, 2.2, fl) : 1.2} />; })}
    {Array.from({ length: 100 }, (_, i) => { const [x, y] = FP(i); return <circle key={i} cx={x} cy={y} r={6} fill={TEAL} opacity={i < n ? 0.9 : 0.1} />; })}
    {Array.from({ length: nA }, (_, k) => { const [x, y] = AP(k); return <circle key={k} cx={x} cy={y} r={cons[k] ? lerp(10, 22, fl) : lerp(10, 5, fl)} fill={cons[k] ? POS : W(0.6)} opacity={cons[k] ? 1 : lerp(0.9, 0.3, fl)} />; })}
    <Big x={1300} y={420} s={String(n)} size={150} c={TEAL} /><L x={1306} y={480} s="hedge funds · positions" a="start" size={28} />
    <g opacity={fl}><L x={1300} y={620} s="noise ↓ · consensus ↑" c={POS} size={34} a="start" /><L x={1300} y={670} s="signal = Σ positions" a="start" size={28} /></g>
  </Svg>;
};

// 6 · Asymmetric trades: a convex payoff — capped loss, open upside — turns a symmetric market into a right-skewed P&L
export const Convex: React.FC<F> = ({ t }) => {
  const cx = 760, cy = 520, sx = 110, sy = 110; const m = rp(t, 0.5, 1.0, EIO); const pay = (x: number) => lerp(x, Math.log(1 + Math.exp(2.2 * x)) / 2.2 * 1.6 - 0.6, m);
  const xs = Array.from({ length: 121 }, (_, i) => -3.5 + (i / 120) * 6.5); const pdf = (x: number) => Math.exp(-x * x / 2);
  const sk = rp(t, 1.0, 0.9, EIO);
  const hist = Array.from({ length: 30 }, (_, i) => { const y = -1 + i * 0.15; let s = 0; for (const x of xs) { const v = pay(x); if (v >= y && v < y + 0.15) s += pdf(x); } return [y, s]; }); const hm = Math.max(...hist.map((h) => h[1]));
  return <Svg>
    <line x1={cx - 3.6 * sx} x2={cx + 3.6 * sx} y1={cy} y2={cy} stroke={W(0.4)} /><line x1={cx} x2={cx} y1={cy + 2 * sy} y2={cy - 3.4 * sy} stroke={W(0.4)} />
    <path d={smoothPath(xs.map((x) => [cx + x * sx, cy + 1.6 * sy - pdf(x) * 120] as const))} fill="none" stroke={W(0.35)} strokeWidth={2} /><L x={cx - 3.6 * sx} y={cy + 1.6 * sy + 34} s="market move" a="start" size={26} />
    {draw(smoothPath(xs.map((x) => [cx + x * sx, cy - Math.max(-2, Math.min(4.2, pay(x))) * sy] as const)), rp(t, 0, 0.6, EIO), C.peach, 5)}
    <g opacity={m}><line x1={cx - 3.6 * sx} x2={cx} y1={cy + 0.6 * sy} y2={cy + 0.6 * sy} stroke={NEG} strokeWidth={2} strokeDasharray="6 6" /><L x={cx - 3.6 * sx} y={cy + 0.6 * sy - 14} s="loss capped" c={NEG} size={28} a="start" />
      <L x={cx - 2.2 * sx} y={cy - 2.4 * sy} s="f″(x) > 0" c="#fff" size={38} /></g>
    <g opacity={sk}>{hist.map(([y, s], i) => <rect key={i} x={1340} y={cy - (y + 0.15) * sy} width={(s / hm) * 300 * sk} height={0.15 * sy - 3} rx={3} fill={y < 0 ? NEG : POS} opacity={0.8} />)}
      <line x1={1340} x2={1340} y1={cy - 3.4 * sy} y2={cy + 1.4 * sy} stroke={W(0.4)} /><L x={1340} y={cy + 1.4 * sy + 40} s="P&L distribution" a="start" size={26} /><L x={1700} y={cy - 2.6 * sy} s="skew > 0" c={POS} size={32} a="end" /></g>
  </Svg>;
};

// 7 · Leverage and hard rules: the payoff slope scales by L, a hard floor clips the downside
export const Lever2: React.FC<F> = ({ t }) => {
  const cx = 820, cy = 520, sx = 120, sy = 90; const Lm = lerp(1, 3, rp(t, 0.3, 1.6, EIO)); const fl = rp(t, 1.3, 0.6, EIO); const floor = -1.2;
  const xs = Array.from({ length: 81 }, (_, i) => -3 + (i / 80) * 6.4); const base = (x: number) => Math.log(1 + Math.exp(2.2 * x)) / 2.2 * 1.6 - 0.6;
  const curve = (L2: number) => xs.map((x) => [cx + x * sx, cy - Math.max(fl > 0 ? lerp(-9, floor, fl) : -9, Math.min(6, base(x) * L2)) * sy] as const);
  return <Svg>
    <line x1={cx - 3.2 * sx} x2={cx + 3.6 * sx} y1={cy} y2={cy} stroke={W(0.4)} /><line x1={cx} x2={cx} y1={cy + 3.4 * sy} y2={cy - 4.6 * sy} stroke={W(0.4)} />
    <clipPath id="lvC"><rect x={0} y={cy - 4.6 * sy} width={1920} height={900} /></clipPath>
    {[1, 2].map((l) => l < Lm - 0.05 ? <path key={l} clipPath="url(#lvC)" d={smoothPath(curve(l))} fill="none" stroke={W(0.25)} strokeWidth={2} /> : null)}
    <path d={smoothPath(curve(Lm))} fill="none" stroke={C.peach} strokeWidth={5} clipPath="url(#lvC)" />
    <g opacity={fl}><line x1={cx - 3.2 * sx} x2={cx + 3.6 * sx} y1={cy - floor * sy} y2={cy - floor * sy} stroke={NEG} strokeWidth={3} /><rect x={cx - 3.2 * sx} y={cy - floor * sy} width={6.8 * sx} height={2.0 * sy} fill={NEG} opacity={0.1} />
      <L x={cx - 3.2 * sx} y={cy - floor * sy + 44} s="hard rule" c={NEG} size={30} a="start" /></g>
    <Big x={1400} y={360} s={`L × ${fmt(Lm, 1)}`} size={96} c={C.peach} /><L x={1406} y={420} s="slope scales" a="start" size={28} />
    <L x={1400} y={560} s="max(−s, L·f(x))" c="#fff" size={40} a="start" o={fl} />
  </Svg>;
};

// 8 · Their homework: a funds × assets position matrix; summing the rows gives one consensus vector
export const Homework: React.FC<F> = ({ t, b = [2.81] }) => {
  const nr = 24, nc = 22, cs = 20, x0 = 400, y0 = 170; const q = rng(8); const bias = Array.from({ length: nc }, () => gauss(q) * 0.5);
  const M = React.useMemo(() => Array.from({ length: nr }, () => Array.from({ length: nc }, (_, j) => bias[j] + gauss(q) * 0.7)), []);
  const rows = rp(t, 0.1, 2.2, LIN) * nr; const col = rp(t, b[0], 1.0, EIO); const sums = Array.from({ length: nc }, (_, j) => M.reduce((a, r) => a + r[j], 0) / nr); const mx = Math.max(...sums.map(Math.abs));
  const by = 620;
  return <Svg>
    {M.map((r, i) => i < rows ? r.map((v, j) => { const y = lerp(y0 + i * cs, by - 2, col); return <rect key={`${i}-${j}`} x={x0 + j * (cs + 4)} y={y} width={cs} height={lerp(cs - 3, 4, col)} rx={2} fill={v >= 0 ? POS : NEG} opacity={Math.min(1, Math.abs(v) * 0.7) * (1 - col * 0.85)} />; }) : null)}
    <g opacity={col}>{sums.map((s, j) => <rect key={j} x={x0 + j * (cs + 4)} y={s >= 0 ? by - (s / mx) * 220 * col : by} width={cs} height={(Math.abs(s) / mx) * 220 * col} rx={3} fill={s >= 0 ? POS : NEG} />)}
      <line x1={x0 - 10} x2={x0 + nc * (cs + 4)} y1={by} y2={by} stroke={W(0.5)} /></g>
    <L x={x0 - 24} y={y0 + 16} s="funds ↓" a="end" size={26} o={rp(t, 0.2) * (1 - col)} /><L x={x0} y={y0 - 24} s="assets →" a="start" size={26} o={rp(t, 0.2) * (1 - col)} />
    <L x={1140} y={300} s="w̄ = ¹⁄₁₀₀ Σᵢ wᵢ" c="#fff" size={46} a="start" o={rp(t, b[0] - 0.3)} />
    <L x={1140} y={360} s="one vector" a="start" size={28} o={col} />
    <g opacity={rp(t, 0.3) * (1 - col)}><Big x={1140} y={520} s={`${Math.floor(rows / nr * 100)}`} size={120} c={TEAL} /><L x={1146} y={570} s="funds read" a="start" size={28} /></g>
  </Svg>;
};

// 9 · Link: a vector field converging to one point below
export const LinkDown: React.FC<F> = ({ t }) => {
  const tx = 960, ty = 820; const e = rp(t, 0, 0.6, EIO);
  return <Svg>
    {Array.from({ length: 13 }, (_, i) => Array.from({ length: 7 }, (_, j) => { const x = 240 + i * 120, y = 160 + j * 90; const dx = tx - x, dy = ty - y; const d = Math.hypot(dx, dy); const l = 28 * e; const u = ((t * 1.2 + (d / 400)) % 1);
      return <g key={`${i}-${j}`} opacity={0.25 + 0.5 * (1 - d / 1100)}><line x1={x} y1={y} x2={x + (dx / d) * l} y2={y + (dy / d) * l} stroke={C.peach} strokeWidth={2} /><circle cx={x + (dx / d) * l * u} cy={y + (dy / d) * l * u} r={2.5} fill="#fff" /></g>; }))}
    <Tag x={960} y={480} s="OpenHedge" size={44} o={e} />
    <path d={`M${tx - 30},${ty - 40} L${tx},${ty} L${tx + 30},${ty - 40}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 6)} />
    <L x={tx} y={ty + 50} s="description" c="#fff" size={30} o={rp(t, 0.3)} />
    {void LILAC}{void GOLD}{void c01}
  </Svg>;
};
