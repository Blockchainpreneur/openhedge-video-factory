// 05_trade — the trade: $10,000 spot long + $10,000 perp short (mirror lattices), payoff lines summing to flat,
// +20 % / −50 % P&L, Δ = 0 vectors, β = 0 scatter, the funding staircase, landlord + 8-hour rent clock,
// and the Wall Street version (spot ETF vs CME futures, January 2024, the basis gap). Illustrative shapes carry no numbers.
import React from "react";
import { Easing } from "remotion";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, Tag, EIO, GOLD, TEAL } from "../../gpt2/hooks";
import { Svg, L, Hero, Arrow, gauss, cloud, yOf } from "../../gpt2/figs/A08";
import { LogoAt, hasLogo } from "../../gpt2/media";
import { SRC } from "../data";

const W1 = "rgba(255,255,255,0.35)";
type P2 = [number, number];
const pathOf = (pts: P2[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const upto = (p: P2[], u: number) => p.slice(0, Math.max(2, Math.floor(p.length * c01(u))));
const pulse = (t: number, t0: number, d = 0.8) => { const p = c01((t - t0) / d); return p > 0 && p < 1 ? p : 0; };
const money = (v: number) => `${v < 0 ? "−" : "+"}$${fmt(Math.abs(v))}`;

// ───────── 1 · The other side of the rent, with no price risk (σ√t cone collapses to a line) ─────────
const TEN = (() => { const q = rng(55); return Array.from({ length: 34 }, () => [gauss(q), gauss(q)] as P2); })();
export const OtherSide: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const ux = 1040, uy = 470; const col = rp(t, beats[0], 1.2, EIO); const e = rp(t, 0, 0.6);
  const cone = (k: number) => { const s = (k - 4) / 4; return Array.from({ length: 30 }, (_, j) => [ux + 60 + j * 24, uy - s * Math.sqrt(j / 29) * 230 * (1 - col)] as P2); };
  return <Svg>
    {TEN.map(([a, b], i) => { const x = 360 + a * 90, y = uy + b * 120; const ph = (t * 0.6 + i * 0.137) % 1; return <g key={i} opacity={e}>
      <circle cx={x} cy={y} r={11} fill={POS} opacity={0.75} />
      <circle cx={lerp(x, ux, ph)} cy={lerp(y, uy, ph)} r={5} fill={GOLD} opacity={0.8 * (1 - ph * 0.5)} /></g>; })}
    <Tag x={360} y={uy + 330} s="longs" bg={POS} size={30} o={e} />
    {Array.from({ length: 9 }, (_, k) => <path key={k} d={smoothPath(cone(k))} fill="none" stroke={k < 4 ? NEG : k > 4 ? POS : "#fff"} strokeOpacity={k === 4 ? 0.9 : 0.5} strokeWidth={k === 4 ? 4 : 2} strokeDasharray={k === 4 ? undefined : "4 7"} />)}
    <circle cx={ux} cy={uy} r={62} fill={C.peach} fillOpacity={0.2} stroke={C.peach} strokeWidth={4} />
    <circle cx={ux} cy={uy} r={62 + 30 * ((t * 1.2) % 1)} fill="none" stroke={C.peach} opacity={1 - ((t * 1.2) % 1)} />
    <Tag x={ux} y={uy + 110} s="you" bg={C.peach} size={32} o={e} />
    <L x={ux + 60 + 29 * 24 + 16} y={uy - 230 * (1 - col) + 10} s="σ√t" a="start" c="#fff" size={34} o={1 - col} />
    <g opacity={col}><Hero x={ux + 760} y={uy - 70} s="0" size={130} a="end" c="#fff" /><Tag x={ux + 620} y={uy + 70} s="price risk" size={30} /></g>
  </Svg>;
};

// ───────── 2 · $10,000 of real coins: a 10 × 10 lattice ─────────
const GRID = Array.from({ length: 100 }, (_, i) => [i % 10, Math.floor(i / 10)] as P2).sort((a, b) => Math.hypot(a[0] - 4.5, a[1] - 4.5) - Math.hypot(b[0] - 4.5, b[1] - 4.5));
const Lattice: React.FC<{ t: number; cx: number; cy: number; s: number; c: string; at: number; solid: number; dash?: boolean; o?: number }> = ({ t, cx, cy, s, c, at, solid, dash, o = 1 }) => <g opacity={o}>
  {GRID.map(([i, j], k) => { const e = rp(t, at + k * 0.012, 0.35); return <circle key={k} cx={cx + (i - 4.5) * s} cy={cy + (j - 4.5) * s} r={s * 0.38 * e} fill={c} fillOpacity={0.15 + 0.7 * solid} stroke={c} strokeWidth={2} strokeDasharray={dash ? "4 4" : undefined} />; })}
</g>;
export const SpotLong: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const solid = rp(t, beats[0], 0.6); const g = pulse(t, beats[0], 1.0);
  return <><Svg>
    <Lattice t={t} cx={760} cy={540} s={52} c={POS} at={0.1} solid={solid} />
    {g > 0 && <rect x={760 - 5 * 52 - 10} y={540 - 5 * 52 - 10} width={10 * 52 + 20} height={10 * 52 + 20} rx={12} fill="none" stroke={POS} strokeWidth={3} opacity={1 - g} />}
    <path d={`M${760 + 5 * 52 + 40},${540 - 5 * 52} h30 v${10 * 52} h-30`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} opacity={rp(t, 1.0)} />
    <Hero x={1150} y={570} s="$10,000" size={130} a="start" c={POS} o={rp(t, 0.6)} />
    <Tag x={1300} y={640} s="spot · long" bg={POS} size={30} o={rp(t, 0.9)} />
  </Svg><LogoAt slug="bitcoin" t={t} at={0.2} x={760} y={175} h={80} /></>;
};

// ───────── 3 · …and short $10,000 of the perpetual: the mirror lattice ─────────
export const PerpShort: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const m = rp(t, beats[0], 1.0, EIO); const ax = 960;
  return <Svg>
    <Lattice t={t} cx={560} cy={500} s={44} c={POS} at={-1} solid={1} />
    <line x1={ax} x2={ax} y1={220} y2={790} stroke="#fff" strokeWidth={2} strokeDasharray="6 8" opacity={0.7} />
    {GRID.slice(0, 100).map(([i, j], k) => { if (k % 9) return null; const x0 = 560 + (i - 4.5) * 44, y = 500 + (j - 4.5) * 44, x1 = 2 * ax - x0; return <line key={k} x1={x0} x2={lerp(x0, x1, m)} y1={y} y2={y} stroke="#fff" strokeOpacity={0.18} />; })}
    <Lattice t={t} cx={1360} cy={500} s={44} c={NEG} at={beats[0]} solid={0.2} dash />
    <Hero x={560} y={850} s="+$10,000" size={64} c={POS} o={rp(t, 0.1)} /><Hero x={1360} y={850} s="−$10,000" size={64} c={NEG} o={rp(t, beats[0] + 0.6)} />
    <Tag x={560} y={200} s="spot" bg={POS} size={30} /><Tag x={1360} y={200} s="perp · short" bg={NEG} size={30} o={rp(t, beats[0] + 0.4)} />
  </Svg>;
};

// ───────── 4 · Payoff lines: +20 % → +2,000 / −2,000 ─────────
const PX0 = 300, PXW = 1180, PY = 520, PK = 0.052; // y px per $; x from −60 % to +40 %
const PXm = (m: number) => PX0 + ((m + 60) / 100) * PXW, PYv = (v: number) => PY - v * PK;
const PayAxes: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}>
  <line x1={PX0} x2={PX0 + PXW} y1={PY} y2={PY} stroke={W1} /><line x1={PXm(0)} x2={PXm(0)} y1={PYv(6000)} y2={PYv(-6000)} stroke={W1} />
  {[-50, -20, 20].map((m) => <L key={m} x={PXm(m)} y={PY + 40} s={`${m > 0 ? "+" : "−"}${Math.abs(m)}%`} size={26} />)}
  <L x={PX0 + PXW} y={PY - 16} s="BTC" a="end" c="#fff" size={28} /><L x={PXm(0) + 14} y={PYv(6000)} s="P&L" a="start" c="#fff" size={28} />
</g>;
export const PayoffUp: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const dl = rp(t, 0.1, 0.9, EIO), ds = rp(t, 0.5, 0.9, EIO); const mv = 20 * rp(t, beats[0], 1.0, EIO); const a = rp(t, beats[1], 0.5), b = rp(t, beats[2], 0.5);
  const lon: P2[] = [[PXm(-60), PYv(-6000)], [PXm(40), PYv(4000)]], sho: P2[] = [[PXm(-60), PYv(6000)], [PXm(40), PYv(-4000)]];
  const lp = (p: P2[], u: number): P2[] => [p[0], [lerp(p[0][0], p[1][0], u), lerp(p[0][1], p[1][1], u)]];
  return <Svg>
    <PayAxes />
    <path d={pathOf(lp(lon, dl))} stroke={POS} strokeWidth={5} /><path d={pathOf(lp(sho, ds))} stroke={NEG} strokeWidth={5} />
    <L x={PXm(40) + 14} y={PYv(4000) + 10} s="coins" a="start" c={POS} size={30} o={dl} /><L x={PXm(40) + 14} y={PYv(-4000) + 10} s="short" a="start" c={NEG} size={30} o={ds} />
    <line x1={PXm(mv)} x2={PXm(mv)} y1={PYv(5500)} y2={PYv(-5500)} stroke="#fff" strokeWidth={2} strokeDasharray="5 6" opacity={rp(t, beats[0])} />
    <circle cx={PXm(mv)} cy={PY} r={10} fill="#fff" opacity={rp(t, beats[0])} />
    <g opacity={a}><circle cx={PXm(20)} cy={PYv(2000)} r={14} fill={POS} /><line x1={PXm(0)} x2={PXm(20)} y1={PYv(2000)} y2={PYv(2000)} stroke={POS} strokeDasharray="4 6" />
      <Hero x={PXm(20) - 30} y={PYv(2000) - 30} s={money(SRC.upPnl)} size={72} a="end" c={POS} /></g>
    <g opacity={b}><circle cx={PXm(20)} cy={PYv(-2000)} r={14} fill={NEG} /><line x1={PXm(0)} x2={PXm(20)} y1={PYv(-2000)} y2={PYv(-2000)} stroke={NEG} strokeDasharray="4 6" />
      <Hero x={PXm(20) - 30} y={PYv(-2000) + 84} s={money(-SRC.upPnl)} size={72} a="end" c={NEG} /></g>
    <g opacity={rp(t, beats[3], 0.6)}><line x1={PX0} x2={PX0 + PXW} y1={PY} y2={PY} stroke="#fff" strokeWidth={7} />
      <circle cx={PXm(20)} cy={PY} r={16 + 40 * pulse(t, beats[3], 1)} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - pulse(t, beats[3], 1)} />
      <Hero x={PXm(-55)} y={PY - 30} s="Σ = 0" size={80} a="start" c="#fff" /></g>
    <Hero x={PXm(-55)} y={230} s="+20%" size={96} a="start" c="#fff" o={rp(t, beats[0] + 0.3)} />
  </Svg>;
};

// ───────── 5 · +2,000 and −2,000 on a beam: Σ = 0 ─────────
export const Balance: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const e = rp(t, 0, 0.5, EIO), n = rp(t, beats[0], 0.5, EIO), s = rp(t, beats[1], 0.7, EIO); const cy = 520, H = 240;
  return <Svg>
    <line x1={420} x2={1500} y1={cy} y2={cy} stroke="#fff" strokeWidth={4} transform={`rotate(${lerp(-6 * e, 0, n) + Math.sin(t * 5) * 2 * (1 - s)} 960 ${cy})`} />
    <path d={`M920,${cy + 110} L960,${cy + 6} L1000,${cy + 110} Z`} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.8} />
    <rect x={lerp(560, 800, s)} y={cy - H * e} width={120} height={H * e} rx={8} fill={POS} opacity={lerp(1, 0.3, s)} />
    <rect x={lerp(1240, 800, s)} y={cy} width={120} height={H * n} rx={8} fill={NEG} opacity={lerp(1, 0.3, s)} />
    <Hero x={lerp(620, 860, s)} y={cy - H - 30} s={money(SRC.upPnl)} size={64} c={POS} o={e * (1 - s * 0.6)} /><Hero x={lerp(1300, 860, s)} y={cy + H + 80} s={money(-SRC.upPnl)} size={64} c={NEG} o={n * (1 - s * 0.6)} />
    <g opacity={s}><circle cx={960} cy={cy} r={20 + 40 * ((t * 1.2) % 1)} fill="none" stroke="#fff" opacity={1 - ((t * 1.2) % 1)} /><Hero x={1180} y={cy - 40} s="Σ = 0" size={110} a="start" c="#fff" /></g>
  </Svg>;
};

// ───────── 6 · Bitcoin crashes 50 %: coins lose 5,000, the short makes 5,000, the sum stays flat ─────────
const CR_N = 160; const CR = (() => { const q = rng(2020); let w = 0; const ws = Array.from({ length: CR_N }, () => (w += gauss(q))); const wn = ws[CR_N - 1];
  return ws.map((v, i) => { const u = i / (CR_N - 1); const k = c01((u - 0.2) / 0.8); const sm = k * k * (3 - 2 * k); return 1 - 0.5 * sm + (v - wn * u) * 0.006; }); })();
export const Crash: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 260, XW = 1180, Y = (v: number) => 800 - (v / 12000) * 600; const X = (i: number) => X0 + (i / (CR_N - 1)) * XW;
  const d = rp(t, 0.2, beats[0] + 0.1, Easing.bezier(0.3, 0, 0.6, 1)); const n = Math.max(2, Math.floor(CR_N * d));
  const coins: P2[] = CR.slice(0, n).map((p, i) => [X(i), Y(10000 * p)]), shrt: P2[] = CR.slice(0, n).map((p, i) => [X(i), Y(10000 * (1 - p))]), tot: P2[] = CR.slice(0, n).map((_, i) => [X(i), Y(10000)]);
  const a = rp(t, beats[0], 0.5), b = rp(t, beats[1], 0.5); const hc = coins[coins.length - 1], hs = shrt[shrt.length - 1];
  return <Svg>
    <line x1={X0} x2={X0 + XW} y1={Y(0)} y2={Y(0)} stroke={W1} />
    {[0, 5000, 10000].map((v) => <L key={v} x={X0 - 16} y={Y(v) + 9} s={`$${fmt(v)}`} a="end" size={26} />)}
    <path d={pathOf(tot)} fill="none" stroke="#fff" strokeWidth={6} />
    <path d={smoothPath(coins)} fill="none" stroke={POS} strokeWidth={4} /><path d={smoothPath(shrt)} fill="none" stroke={NEG} strokeWidth={4} />
    <circle cx={hc[0]} cy={hc[1]} r={9} fill={POS} /><circle cx={hs[0]} cy={hs[1]} r={9} fill={NEG} />
    <L x={X0 + 8} y={Y(10000) - 18} s="coins + short" a="start" c="#fff" size={28} o={rp(t, 0.6)} />
    <g opacity={a}><Arrow x1={X(CR_N - 1) + 40} y1={Y(10000)} x2={X(CR_N - 1) + 40} y2={Y(5000)} c={NEG} w={4} /><Hero x={X(CR_N - 1) + 70} y={Y(7500) + 20} s={money(-SRC.crashPnl)} size={64} a="start" c={NEG} /></g>
    <g opacity={b}><Arrow x1={X(CR_N - 1) + 40} y1={Y(0)} x2={X(CR_N - 1) + 40} y2={Y(5000)} c={POS} w={4} /><Hero x={X(CR_N - 1) + 70} y={Y(2500) + 20} s={money(SRC.crashPnl)} size={64} a="start" c={POS} /></g>
    <Hero x={X0} y={200} s="−50%" size={96} a="start" c={NEG} o={rp(t, 0.3)} />
  </Svg>;
};

// ───────── 7 · Delta: V(S) of the pair is flat; its slope ∂V/∂S = 0 ─────────
export const DeltaV: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 360, XW = 1000, Y0 = 520; const e1 = rp(t, 0.1, 0.7, EIO), e2 = rp(t, 0.4, 0.7, EIO), e3 = rp(t, 0.9, 0.7, EIO); const tg = rp(t, beats[0], 0.6);
  const sx = X0 + XW * (0.5 + 0.3 * Math.sin(t * 1.3));
  return <Svg>
    <line x1={X0} x2={X0 + XW} y1={Y0 + 300} y2={Y0 + 300} stroke={W1} /><L x={X0 + XW} y={Y0 + 344} s="S" a="end" c="#fff" size={34} />
    <line x1={X0} x2={X0 + XW * e1} y1={Y0 + 260} y2={Y0 + 260 - 520 * e1} stroke={POS} strokeWidth={4} opacity={0.75} />
    <line x1={X0} x2={X0 + XW * e2} y1={Y0 - 260} y2={Y0 - 260 + 520 * e2} stroke={NEG} strokeWidth={4} opacity={0.75} />
    <line x1={X0} x2={X0 + XW * e3} y1={Y0} y2={Y0} stroke="#fff" strokeWidth={7} />
    <L x={X0 - 16} y={Y0 + 10} s="V" a="end" c="#fff" size={36} o={e3} />
    <g opacity={tg}><line x1={sx - 160} x2={sx + 160} y1={Y0} y2={Y0} stroke={GOLD} strokeWidth={4} /><circle cx={sx} cy={Y0} r={14} fill={GOLD} />
      <line x1={sx} x2={sx} y1={Y0} y2={Y0 + 300} stroke={GOLD} strokeDasharray="4 6" opacity={0.6} /></g>
    <Hero x={960} y={200} s="Δ = ∂V/∂S = 0" size={96} c={GOLD} o={tg} />
  </Svg>;
};

// ───────── 8 · +1 BTC and −1 BTC: tip-to-tail vectors, net 0 ─────────
export const Vectors: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const ox = 560, oy = 560, U = 620; const a = rp(t, 0.05, 0.8, EIO), b = rp(t, beats[0], 0.8, EIO), z = rp(t, beats[1], 0.5); const zp = (t - beats[1]) * 1.2 % 1;
  return <Svg>
    <line x1={ox - 200} x2={ox + U + 200} y1={oy} y2={oy} stroke={W1} />
    {[0, 1].map((k) => <line key={k} x1={ox + k * U} x2={ox + k * U} y1={oy - 12} y2={oy + 12} stroke="#fff" strokeOpacity={0.6} />)}
    <L x={ox} y={oy + 50} s="0" c="#fff" size={30} /><L x={ox + U} y={oy + 50} s="1" c="#fff" size={30} />
    <Arrow x1={ox} y1={oy - 60} x2={ox + U * a} y2={oy - 60} c={POS} w={9} h={34} />
    <Hero x={ox + U * a * 0.5} y={oy - 100} s="+1 BTC" size={64} c={POS} o={a} />
    <g opacity={b}><Arrow x1={ox + U} y1={oy + 90} x2={ox + U - U * b} y2={oy + 90} c={NEG} w={9} h={34} />
      <Hero x={ox + U - U * b * 0.5} y={oy + 180} s="−1 BTC" size={64} c={NEG} /></g>
    <g opacity={z}><circle cx={ox} cy={oy} r={18} fill="#fff" /><circle cx={ox} cy={oy} r={18 + 70 * zp} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - zp} />
      <Hero x={ox + U + 120} y={oy + 40} s="Δ = 0" size={130} a="start" c="#fff" /></g>
  </Svg>;
};

// ───────── 9 · Price doesn't matter anymore: daily P&L vs BTC move, β 1 → 0 ─────────
const CL = cloud(180, 505);
export const FlatScatter: React.FC<{ t: number }> = ({ t }) => {
  const cx = 820, cy = 520, S = 120; const m = rp(t, 0.9, 1.2, EIO); const r = lerp(0.97, 0, m); const sl = lerp(1, 0, m); const sh = lerp(1, 0.12, m);
  return <Svg>
    <line x1={cx - 420} x2={cx + 420} y1={cy} y2={cy} stroke={W1} /><line x1={cx} x2={cx} y1={cy - 340} y2={cy + 340} stroke={W1} />
    <L x={cx + 420} y={cy + 44} s="BTC move" a="end" size={28} /><L x={cx + 14} y={cy - 320} s="P&L" a="start" c="#fff" size={28} />
    {CL.xs.map((x, i) => { const y = yOf(x, CL.zs[i], r) * sh; const e = rp(t, i * 0.003, 0.3); return <circle key={i} cx={cx + x * S} cy={cy - y * S} r={6} fill={m > 0.5 ? GOLD : POS} opacity={0.75 * e} />; })}
    <line x1={cx - 400} x2={cx + 400} y1={cy + 400 * sl} y2={cy - 400 * sl} stroke="#fff" strokeWidth={4} />
    <Hero x={1380} y={500} s="β = 1" size={96} a="start" c={POS} o={rp(t, 0.3) * (1 - m)} /><Hero x={1380} y={500} s="β = 0" size={96} a="start" c="#fff" o={m} />
  </Svg>;
};

// ───────── 10 · What's left: the funding, three times a day (staircase of payments, no forecast) ─────────
export const Stairs3: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 260, Y0 = 780, sx = 26, sy = 13; const n = Math.min(45, Math.floor(t * 14)); const f = rp(t, beats[0], 0.6);
  let d = `M${X0},${Y0}`; for (let k = 1; k <= n; k++) d += ` H${X0 + k * sx} V${Y0 - k * sy}`;
  const fx = 1560, fy = 600;
  return <Svg>
    <line x1={X0} x2={X0 + 45 * sx + 40} y1={Y0} y2={Y0} stroke={W1} />
    {Array.from({ length: 16 }, (_, dd) => <line key={dd} x1={X0 + dd * 3 * sx} x2={X0 + dd * 3 * sx} y1={Y0} y2={Y0 + (dd % 1 === 0 ? 16 : 8)} stroke="#fff" strokeOpacity={0.5} />)}
    <L x={X0 + 1.5 * sx} y={Y0 + 50} s="day" size={26} />
    <path d={d} fill="none" stroke={GOLD} strokeWidth={4} />
    {Array.from({ length: n }, (_, k) => <circle key={k} cx={X0 + (k + 1) * sx} cy={Y0 - (k + 1) * sy} r={k === n - 1 ? 9 : 5} fill={GOLD} />)}
    <Hero x={X0} y={300} s="3 × day" size={90} a="start" c={GOLD} o={rp(t, 0.2)} />
    {/* no forecast: the direction fan is struck out */}
    <g opacity={rp(t, beats[0] - 0.6)}>{Array.from({ length: 7 }, (_, k) => { const s = (k - 3) / 3; return <path key={k} d={`M${fx - 120},${fy} Q${fx},${fy - s * 30} ${fx + 140},${fy - s * 130}`} fill="none" stroke={s > 0 ? POS : s < 0 ? NEG : "#fff"} strokeOpacity={0.6} strokeWidth={2.5} strokeDasharray="4 6" />; })}
      <L x={fx + 10} y={fy + 190} s="forecast" size={30} />
      <line x1={fx - 150} y1={fy + 150} x2={lerp(fx - 150, fx + 170, f)} y2={lerp(fy + 150, fy - 160, f)} stroke={NEG} strokeWidth={9} strokeLinecap="round" /></g>
  </Svg>;
};

// ───────── 11 · Tenants and landlord: a ring of leveraged longs paying into the centre ─────────
const RINGN = 24;
const Tenants: React.FC<{ t: number; cx: number; cy: number; R: number; o: number }> = ({ t, cx, cy, R, o }) => <g opacity={o}>
  {Array.from({ length: RINGN }, (_, k) => { const a = (k / RINGN) * 2 * Math.PI + t * 0.08; return <circle key={k} cx={cx + Math.cos(a) * R} cy={cy + Math.sin(a) * R} r={14} fill={POS} opacity={0.8} />; })}
</g>;
export const Landlord: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const cx = 960, cy = 520, R = 330; const e = rp(t, 0, 0.8, EIO), y = rp(t, beats[0], 0.6);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.15} strokeDasharray="3 9" />
    <Tenants t={t} cx={cx} cy={cy} R={R * e} o={e} />
    {Array.from({ length: RINGN }, (_, k) => { const a = (k / RINGN) * 2 * Math.PI + t * 0.08; return <line key={k} x1={cx + Math.cos(a) * (R - 24)} y1={cy + Math.sin(a) * (R - 24)} x2={cx + Math.cos(a) * 90} y2={cy + Math.sin(a) * 90} stroke={GOLD} strokeOpacity={0.35 * y} strokeDasharray="6 10" strokeDashoffset={t * 40} />; })}
    <circle cx={cx} cy={cy} r={lerp(30, 80, y)} fill={C.peach} fillOpacity={0.25} stroke={C.peach} strokeWidth={4} />
    <Tag x={cx + R + 120} y={cy - 220} s="tenants" bg={POS} size={32} o={rp(t, 0.5)} />
    <Tag x={cx} y={cy + 5} s="you" bg={C.peach} size={34} o={y} />
  </Svg>;
};

// ───────── 12 · The rent is due every eight hours: clock hand, three payment waves per turn ─────────
export const RentClock: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 520, R = 330, Rc = 170; const w = 2.4; const hand = -Math.PI / 2 + t * w; const per = (2 * Math.PI) / 3 / w; const k = Math.floor(t / per);
  return <Svg>
    <Tenants t={t} cx={cx} cy={cy} R={R} o={1} />
    <circle cx={cx} cy={cy} r={Rc} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
    {Array.from({ length: 24 }, (_, h) => { const a = -Math.PI / 2 + (h / 24) * 2 * Math.PI; return <line key={h} x1={cx + Math.cos(a) * (h % 8 ? Rc - 10 : Rc - 26)} y1={cy + Math.sin(a) * (h % 8 ? Rc - 10 : Rc - 26)} x2={cx + Math.cos(a) * Rc} y2={cy + Math.sin(a) * Rc} stroke="#fff" strokeOpacity={h % 8 ? 0.35 : 1} strokeWidth={h % 8 ? 2 : 4} />; })}
    <Arrow x1={cx} y1={cy} x2={cx + Math.cos(hand) * (Rc - 34)} y2={cy + Math.sin(hand) * (Rc - 34)} c="#fff" w={5} />
    {[k, k - 1].map((j) => { if (j < 0) return null; const p = c01((t - j * per) / 0.9); if (p >= 1) return null;
      return <g key={j}>{Array.from({ length: RINGN }, (_, q) => { const a = (q / RINGN) * 2 * Math.PI + t * 0.08; const r = lerp(R - 20, 40, p); return <circle key={q} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={7} fill={GOLD} opacity={1 - p * 0.5} />; })}
        <circle cx={cx} cy={cy} r={30 + 120 * p} fill="none" stroke={GOLD} strokeWidth={3} opacity={1 - p} /></g>; })}
    <circle cx={cx} cy={cy} r={30} fill={C.peach} />
    <Hero x={1560} y={560} s="8h" size={130} a="start" c="#fff" o={rp(t, 0.3)} />
  </Svg>;
};

// ───────── 13 · Wall Street: F = S·e^{r(T−t)}, futures converge to spot at expiry ─────────
const SPW = (() => { const q = rng(1313); let w = 0; return Array.from({ length: 200 }, () => (w += gauss(q) * 0.012)); })();
export const FutCurves: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 260, XW = 1220, Y = (v: number) => 640 - v * 260; const X = (i: number) => X0 + (i / 199) * XW; const d = rp(t, 0, 1.4, EIO); const n = Math.max(2, Math.floor(200 * d));
  const spot: P2[] = SPW.slice(0, n).map((v, i) => [X(i), Y(v)]);
  const fut = (T: number) => SPW.slice(0, Math.min(n, T + 1)).map((v, i) => [X(i), Y(v + 0.6 * (T - i) / 199)] as P2);
  return <Svg>
    {[66, 132, 199].map((T, k) => <g key={T}><path d={smoothPath(fut(T))} fill="none" stroke={[TEAL, GOLD, C.peach][k]} strokeWidth={3} opacity={0.85} />
      <line x1={X(T)} x2={X(T)} y1={Y(-0.8)} y2={Y(1.1)} stroke="#fff" strokeOpacity={0.18} strokeDasharray="4 8" /><L x={X(T)} y={Y(-0.8) + 34} s={`T${k + 1}`} size={26} /></g>)}
    <path d={smoothPath(spot)} fill="none" stroke="#fff" strokeWidth={4} />
    <text x={X0} y={230} fill="#fff" fontFamily="Geist" fontWeight={300} fontSize={86} letterSpacing="-0.03em" opacity={rp(t, 0.2)}>F = S · e<tspan dy={-38} fontSize={50}>r(T−t)</tspan></text>
  </Svg>;
};

// ───────── 14–16 · Spot ETF vs CME futures (Jan 2024), the basis gap; then the same geometry in crypto ─────────
const WS_N = 220; const WS = (() => { const q = rng(2401); let w = 0; return Array.from({ length: WS_N }, (_, i) => { w += gauss(q) * 0.011 + 0.004; return w; }); })();
const WX0 = 220, WXW = 1240; const WX = (i: number) => WX0 + (i / (WS_N - 1)) * WXW; const WY = (v: number) => 760 - v * 300;
const JAN = 40; // index of January 2024 on the illustrative axis (Oct 2023 → Dec 2024)
const basis = (i: number) => { const T = [95, 158, 219].find((x) => x >= i) ?? 219; const T0 = [JAN, 95, 158].filter((x) => x < i).slice(-1)[0] ?? JAN; return 0.13 * ((T - i) / (T - T0 || 1)) * (0.8 + 0.2 * Math.sin(i * 0.3)); };
const ETF: P2[] = WS.map((v, i) => [WX(i), WY(v)]);
/** spot ETF line: dim before the January 2024 launch, solid after. */
const EtfLine: React.FC<{ p?: P2[] }> = ({ p = ETF }) => <g>
  <path d={smoothPath(p.slice(0, JAN + 1))} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={2.5} strokeDasharray="3 6" />
  {p.length > JAN + 1 && <path d={smoothPath(p.slice(JAN))} fill="none" stroke="#fff" strokeWidth={4} />}
</g>; const FUT: P2[] = WS.map((v, i) => [WX(i), WY(v + (i >= JAN ? basis(i) : 0.06))]);
const WsAxis: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}><line x1={WX0} x2={WX0 + WXW} y1={800} y2={800} stroke={W1} />
  {[["2024", JAN], ["2025", WS_N - 1]].map(([s, i]) => <L key={s as string} x={WX(i as number)} y={842} s={s as string} size={26} />)}</g>;
export const EtfLaunch: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const d = rp(t, 0.2, 2.8, Easing.linear); const j = rp(t, beats[1], 0.6); const p = upto(ETF, d); const h = p[p.length - 1];
  return <><Svg>
    <WsAxis />
    <EtfLine p={p} /><circle cx={h[0]} cy={h[1]} r={9} fill="#fff" />
    <g opacity={j}><line x1={WX(JAN)} x2={WX(JAN)} y1={240} y2={800} stroke={GOLD} strokeWidth={3} /><circle cx={WX(JAN)} cy={WY(WS[JAN])} r={12 + 30 * pulse(t, beats[1], 1)} fill="none" stroke={GOLD} strokeWidth={3} />
      <Hero x={WX(JAN) + 24} y={300} s="Jan 2024" size={72} a="start" c={GOLD} /></g>
    <Tag x={h[0] + 10} y={h[1] + 50} s="spot ETF" size={28} o={rp(t, beats[0])} />
  </Svg><LogoAt slug="blackrock" t={t} at={beats[0]} x={1640} y={160} h={60} /></>;
};
export const CmeShort: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const d = rp(t, 0.1, 1.6, EIO); const f = upto(FUT, d); const a = rp(t, beats[0], 0.5), b = rp(t, beats[1], 0.5);
  return <><Svg>
    <WsAxis />
    <line x1={WX(JAN)} x2={WX(JAN)} y1={240} y2={800} stroke={GOLD} strokeWidth={2} opacity={0.5} />
    <EtfLine />
    <path d={smoothPath(f.slice(Math.min(JAN, f.length - 2)))} fill="none" stroke={C.peach} strokeWidth={4} strokeDasharray="10 6" />
    {[95, 158].map((T) => <g key={T} opacity={d}><circle cx={WX(T)} cy={WY(WS[T])} r={8} fill={C.peach} /><L x={WX(T)} y={WY(WS[T]) + 44} s="expiry" size={22} /></g>)}
    <Tag x={WX(WS_N - 1) + 60} y={WY(WS[WS_N - 1]) + 40} s="ETF · long" bg={POS} size={26} o={a} />
    <Tag x={WX(WS_N - 1) + 60} y={WY(WS[WS_N - 1] + basis(WS_N - 2)) - 50} s="futures · short" bg={NEG} size={26} o={b} />
  </Svg><LogoAt slug="blackrock" t={t} at={-1} x={1640} y={160} h={60} />{!hasLogo("cme-group") ? null : <LogoAt slug="cme-group" t={t} at={beats[2]} x={1100} y={160} h={60} />}</>;
};
export const BasisGap: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const g = rp(t, 0.2, 1.2, EIO); const s = rp(t, beats[0], 0.8, EIO); const k = Math.floor(JAN + (WS_N - 1 - JAN) * g);
  const band = `${pathOf(FUT.slice(JAN, k + 1))} L${ETF.slice(JAN, k + 1).reverse().map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L")} Z`;
  return <><Svg>
    <WsAxis o={1 - s} />
    <path d={band} fill={GOLD} fillOpacity={0.3} />
    <EtfLine />
    <path d={smoothPath(FUT.slice(JAN))} fill="none" stroke={C.peach} strokeWidth={4} strokeDasharray="10 6" />
    {[70, 128, 190].map((i, q) => <g key={i} opacity={rp(t, 0.6 + q * 0.3)}><Arrow x1={WX(i)} y1={WY(WS[i]) - 4} x2={WX(i)} y2={WY(WS[i] + basis(i)) + 4} c={GOLD} w={3} h={12} /><Arrow x1={WX(i)} y1={WY(WS[i] + basis(i)) + 4} x2={WX(i)} y2={WY(WS[i]) - 4} c={GOLD} w={3} h={12} /></g>)}
    <Hero x={WX0} y={230} s="F − S" size={96} a="start" c={GOLD} o={rp(t, 0.4)} />
    <Tag x={WX(WS_N - 1) + 70} y={WY(WS[WS_N - 1]) + 40} s={s > 0.5 ? "spot" : "ETF"} bg={s > 0.5 ? POS : "#fff"} size={28} />
    <Tag x={WX(WS_N - 1) + 70} y={WY(WS[WS_N - 1] + basis(WS_N - 2)) - 50} s={s > 0.5 ? "perp" : "CME"} bg={s > 0.5 ? NEG : "#fff"} size={28} />
    <g opacity={s}><Hero x={WX0 + 360} y={230} s="= perp − spot" size={96} a="start" c={C.peach} /></g>
  </Svg>
    <div style={{ position: "absolute", inset: 0, opacity: 1 - s }}><LogoAt slug="cme-group" t={t} at={-1} x={1100} y={160} h={60} /><LogoAt slug="blackrock" t={t} at={-1} x={1640} y={160} h={60} /></div>
    <LogoAt slug="binance" t={t} at={beats[0] + 0.3} x={1460} y={160} h={64} />
  </>;
};
