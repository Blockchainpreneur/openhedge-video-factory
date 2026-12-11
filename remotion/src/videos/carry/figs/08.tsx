// 08_mania — the 52-day window, 156 payment pulses (0 negative), the $12,457.76 staircase on a $100,000 short, Δ = 0,
// the 90-day kernel tracing FUNDING90 to its 77 % peak, LPPL bubble + leverage squares, the funding spring,
// the risk premium (skewed density) and the AQR "Carry" paper as small multiples → radar (shapes only).
import React from "react";
import { Easing } from "remotion";
import { C, POS, NEG, display } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, GOLD, TEAL, LILAC } from "../../gpt2/hooks";
import { Svg, L, Hero, Arrow, gauss } from "../../gpt2/figs/A08";
import { SRC, FUNDING90 } from "../data";

const W1 = "rgba(255,255,255,0.35)", W2 = "rgba(255,255,255,0.14)";
const BK = Easing.bezier(0.34, 1.56, 0.64, 1);
type P2 = [number, number];
const pathOf = (p: P2[]) => p.map((q, i) => `${i ? "L" : "M"}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
const upto = <T,>(a: T[], u: number) => a.slice(0, Math.max(2, Math.floor(a.length * c01(u))));

// ───────── FUNDING90 axes (2020.0 … 2026.8) ─────────
const FT0 = 2020, FT1 = 2026.8, FX0 = 200, FX1 = 1700;
const FX = (T: number) => FX0 + ((T - FT0) / (FT1 - FT0)) * (FX1 - FX0);
const FY = (v: number) => 820 - ((v + 2) / 84) * 560;
const FPTS: P2[] = FUNDING90.map((v, i) => [FX(lerp(FT0, FT1, i / (FUNDING90.length - 1))), FY(v)]);
const ARG = FUNDING90.indexOf(Math.max(...FUNDING90));
const FAxes: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}>
  {[0, 20, 40, 60, 80].map((v) => <g key={v}><line x1={FX0} x2={FX1} y1={FY(v)} y2={FY(v)} stroke={v === 0 ? W1 : W2} strokeWidth={v === 0 ? 1.6 : 1} /><L x={FX0 - 16} y={FY(v) + 8} s={`${v}%`} a="end" size={22} c="rgba(255,255,255,0.55)" /></g>)}
  {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y) => <g key={y}><line x1={FX(y)} x2={FX(y)} y1={FY(0) + 6} y2={FY(0) + 16} stroke={W1} /><L x={FX(Math.min(y + 0.5, (y + FT1) / 2))} y={FY(0) + 52} s={String(y)} size={22} c="rgba(255,255,255,0.55)" /></g>)}
</g>;

// ───────── 1 · when it really pays: the curve, then the 52-day window as a calendar ─────────
const WA = 2021, WB = 2021 + 51 / 365;
export const ManiaWindow: React.FC<{ t: number; win: number }> = ({ t, win }) => {
  const d = rp(t, 0.1, 1.8, Easing.inOut(Easing.cubic)); const p = upto(FPTS, d); const h = p[p.length - 1];
  const w = rp(t, win, 0.6); const cal = (k: number) => rp(t, win + 0.5 + k * 0.034, 0.3, BK);
  const CX0 = 1290, CY0 = 180, CS = 60;
  const cell = (k: number) => { const idx = k + 4; return [CX0 + (idx % 7) * CS, CY0 + Math.floor(idx / 7) * CS] as P2; }; // 1 Jan 2021 = Friday (Mon-first grid)
  return <Svg>
    <defs><linearGradient id="c08-wf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={GOLD} stopOpacity={0.35} /><stop offset="1" stopColor={GOLD} stopOpacity={0} /></linearGradient></defs>
    <FAxes o={rp(t, 0, 0.5)} />
    <path d={`${pathOf(p)} L${h[0]},${FY(0)} L${FX0},${FY(0)} Z`} fill="url(#c08-wf)" opacity={1 - 0.5 * w} />
    <path d={smoothPath(p)} fill="none" stroke={GOLD} strokeWidth={4} opacity={1 - 0.45 * w} />
    <circle cx={h[0]} cy={h[1]} r={8} fill="#fff" opacity={1 - w} />
    {w > 0 && <g opacity={w}>
      <rect x={FX(WA)} y={FY(84)} width={(FX(WB) - FX(WA)) * w} height={FY(0) - FY(84)} fill={C.peach} fillOpacity={0.18} stroke={C.peach} strokeWidth={2} />
      <path d={smoothPath(FPTS.filter((q) => q[0] >= FX(WA) && q[0] <= FX(WB)))} fill="none" stroke={C.peach} strokeWidth={7} />
      <path d={`M${FX(WB)},${FY(84)} C${FX(WB) + 300},${FY(84)} ${CX0 - 260},${CY0 + 20} ${CX0 - 20},${CY0 + 20}`} fill="none" stroke={C.peach} strokeDasharray="4 8" strokeWidth={2} />
    </g>}
    {["M", "T", "W", "T", "F", "S", "S"].map((s, i) => <L key={i} x={CX0 + i * CS + CS / 2 - 3} y={CY0 - 14} s={s} size={20} c="rgba(255,255,255,0.5)" o={w} />)}
    {Array.from({ length: SRC.maniaDays }, (_, k) => { const [x, y] = cell(k); const e = cal(k); if (e <= 0) return null;
      return <g key={k} opacity={c01(e)} transform={`translate(${x + CS / 2 - 3},${y + CS / 2}) scale(${0.6 + 0.4 * e})`}>
        <rect x={-25} y={-25} width={50} height={50} rx={7} fill={C.peach} fillOpacity={0.12} stroke={C.peach} strokeOpacity={0.7} />
        {[0, 1, 2].map((j) => <circle key={j} cx={-13 + j * 13} cy={6} r={4.5} fill={POS} />)}
        <line x1={-18} x2={18} y1={-10} y2={-10} stroke={k < 31 ? "rgba(255,255,255,0.35)" : LILAC} strokeWidth={2} />
      </g>; })}
    <g opacity={cal(0)}><L x={CX0 + 4 * CS - 12} y={CY0 + 38} s="1 Jan" a="end" size={22} c="#fff" /></g>
    <g opacity={cal(51)}><L x={cell(51)[0] + 27} y={cell(51)[1] + CS + 26} s="21 Feb" size={20} c="#fff" /></g>
    <g opacity={rp(t, win + 1.0, 0.5)}><Hero x={CX0 - 40} y={CY0 + 300} s={String(SRC.maniaDays)} size={130} a="end" c={C.peach} /><L x={CX0 - 44} y={CY0 + 350} s="days · 2021" a="end" size={30} c={C.text2} /></g>
  </Svg>;
};

// ───────── 2 · 156 pulses on a ring (3 per day), none negative ─────────
const PAY = (() => { const q = rng(1561); const raw = Array.from({ length: SRC.maniaPays }, (_, i) => { const u = i / 155; return (0.45 + 0.9 * u + 0.5 * Math.sin(u * 9)) * (0.6 + 0.8 * q()) + 0.15; }); const s = raw.reduce((a, b) => a + b, 0); return raw.map((v) => (v / s) * SRC.maniaGot); })();
const PMAX = Math.max(...PAY);
const CUM = (() => { let a = 0; return PAY.map((v) => (a += v)); })();
export const PulseRing: React.FC<{ t: number; neg: number }> = ({ t, neg }) => {
  const CX = 960, CY = 500, R = 250; const n = SRC.maniaPays * rp(t, 0.25, 2.55, Easing.linear); const ng = rp(t, neg, 0.6);
  const ang = (i: number) => -Math.PI / 2 + (2 * Math.PI * i) / SRC.maniaPays;
  const scan = ng > 0 ? ang(SRC.maniaPays * rp(t, neg + 0.2, 1.6, Easing.inOut(Easing.cubic))) : 0;
  return <Svg>
    <circle cx={CX} cy={CY} r={R} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
    {Array.from({ length: SRC.maniaDays }, (_, d) => { const a = ang(d * 3); return <line key={d} x1={CX + Math.cos(a) * (R - 12)} y1={CY + Math.sin(a) * (R - 12)} x2={CX + Math.cos(a) * R} y2={CY + Math.sin(a) * R} stroke="#fff" strokeOpacity={d % 7 === 3 ? 0.7 : 0.3} strokeWidth={d % 7 === 3 ? 2 : 1} />; })}
    {PAY.map((v, i) => { const lit = c01(n - i); if (lit <= 0) return null; const a = ang(i + 0.5); const len = 16 + (v / PMAX) * 120 * lit; const fresh = n - i < 6;
      return <line key={i} x1={CX + Math.cos(a) * (R + 4)} y1={CY + Math.sin(a) * (R + 4)} x2={CX + Math.cos(a) * (R + 4 + len)} y2={CY + Math.sin(a) * (R + 4 + len)} stroke={fresh ? "#fff" : POS} strokeWidth={fresh ? 5 : 4} strokeLinecap="round" opacity={0.95} />; })}
    {n < SRC.maniaPays && n > 0 && (() => { const a = ang(n); return <line x1={CX} y1={CY} x2={CX + Math.cos(a) * (R + 150)} y2={CY + Math.sin(a) * (R + 150)} stroke={C.peach} strokeWidth={2} opacity={0.7} />; })()}
    <L x={CX + 6} y={CY - R - 160} s="1 Jan" size={22} c="rgba(255,255,255,0.7)" a="start" />
    <L x={CX - 6} y={CY - R - 160} s="21 Feb" size={22} c="rgba(255,255,255,0.7)" a="end" />
    <Hero x={CX} y={CY + 10} s={String(Math.floor(n))} size={140} c={POS} />
    <L x={CX} y={CY + 56} s="payments · 8h" size={28} c={C.text2} />
    {ng > 0 && <g opacity={ng}>
      <circle cx={CX} cy={CY} r={R - 22} fill={NEG} fillOpacity={0.06} stroke={NEG} strokeDasharray="5 8" strokeWidth={2} />
      <path d={`M${CX},${CY} L${CX + Math.cos(scan) * (R - 22)},${CY + Math.sin(scan) * (R - 22)}`} stroke={NEG} strokeWidth={2} opacity={0.8} />
      <Hero x={CX} y={CY + 170} s="0" size={110} c={NEG} />
      <L x={CX} y={CY + 205} s="negative" size={26} c={NEG} />
      <text x={1560} y={CY + 10} textAnchor="middle" fill={NEG} fontFamily={display} fontWeight={300} fontSize={44}>Σ 1[xᵢ &lt; 0] = 0</text>
    </g>}
  </Svg>;
};

// ───────── 3 · $100,000 short → 156-step staircase to $12,457.76 ─────────
export const CashStair: React.FC<{ t: number; got: number; end: number }> = ({ t, got, end }) => {
  const SX0 = 720, SX1 = 1700, SY0 = 780, SY1 = 300; const SXs = (i: number) => SX0 + (i / SRC.maniaPays) * (SX1 - SX0); const SYs = (v: number) => SY0 - (v / SRC.maniaGot) * (SY0 - SY1);
  const k = rp(t, got, end - got, Easing.inOut(Easing.quad)); const n = k * SRC.maniaPays; const ni = Math.floor(n);
  let d = `M${SX0},${SY0}`; for (let i = 0; i < Math.min(ni, SRC.maniaPays); i++) { const y0 = SYs(i ? CUM[i - 1] : 0), y1 = SYs(CUM[i]); d += ` L${SXs(i + 1)},${y0} L${SXs(i + 1)},${y1}`; }
  const val = ni >= SRC.maniaPays ? SRC.maniaGot : ni > 0 ? CUM[ni - 1] : 0; const done = rp(t, end, 0.5, BK);
  const sq = rp(t, 0, 0.7); const side = 300, qx = 200, qy = 360; const inner = side * Math.sqrt(val / SRC.maniaShort);
  return <Svg>
    <g opacity={sq}>
      <rect x={qx} y={qy} width={side} height={side} fill={NEG} fillOpacity={0.12} stroke={NEG} strokeWidth={3} />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={qx + (i + 1) * side / 10} x2={qx + (i + 1) * side / 10} y1={qy} y2={qy + side} stroke={NEG} strokeOpacity={0.18} />)}
      {Array.from({ length: 9 }, (_, i) => <line key={i} y1={qy + (i + 1) * side / 10} y2={qy + (i + 1) * side / 10} x1={qx} x2={qx + side} stroke={NEG} strokeOpacity={0.18} />)}
      <rect x={qx} y={qy + side - inner} width={inner} height={inner} fill={POS} fillOpacity={0.75} />
      <Hero x={qx + side / 2} y={qy - 30} s={`$${fmt(SRC.maniaShort)}`} size={58} c={NEG} />
      <L x={qx + side / 2} y={qy + side + 46} s="short" size={30} c={NEG} />
    </g>
    <line x1={SX0} x2={SX1} y1={SY0} y2={SY0} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
    {[0, 5000, 10000].map((v) => <g key={v}><line x1={SX0} x2={SX1} y1={SYs(v)} y2={SYs(v)} stroke={W2} /><L x={SX0 - 14} y={SYs(v) + 8} s={`$${fmt(v)}`} a="end" size={22} c="rgba(255,255,255,0.55)" /></g>)}
    <path d={d} fill="none" stroke={POS} strokeWidth={3} strokeLinejoin="round" />
    {ni > 0 && ni <= SRC.maniaPays && <circle cx={SXs(ni)} cy={SYs(val)} r={9} fill="#fff" />}
    <g opacity={rp(t, got - 0.2, 0.4)}>
      <text x={SX0 + 10} y={250} fill={POS} fontFamily={display} fontWeight={300} fontSize={120} letterSpacing="-0.04em" style={{ fontVariantNumeric: "tabular-nums" }}>+${fmt(val, 2)}</text>
    </g>
    {done > 0 && <circle cx={SX1} cy={SY1} r={14 + 16 * c01(done)} fill="none" stroke="#fff" strokeWidth={3} opacity={c01(done)} />}
    <L x={(SX0 + SX1) / 2} y={SY0 + 48} s={`${SRC.maniaPays} payments`} size={24} c="rgba(255,255,255,0.6)" />
  </Svg>;
};

// ───────── 4 · seven weeks, no view: price swings, long + short = flat ─────────
const BTCW: number[] = (() => { const q = rng(4321); let v = 0; return Array.from({ length: 157 }, (_, i) => { v += 0.012 + 0.07 * gauss(q) + (i > 20 && i < 30 ? -0.05 : 0) + (i > 100 && i < 110 ? 0.05 : 0); return v; }); })();
export const NoView: React.FC<{ t: number; view: number }> = ({ t, view }) => {
  const X0 = 300, X1 = 1560; const XI = (i: number) => X0 + (i / 156) * (X1 - X0); const mx = Math.max(...BTCW.map(Math.abs));
  const top = (v: number) => 380 - (v / mx) * 150; const pnl = (v: number) => 690 - (v / mx) * 140;
  const d = rp(t, 0.05, 1.0, Easing.inOut(Easing.cubic)); const v = rp(t, view, 1.0, Easing.inOut(Easing.cubic));
  const price: P2[] = upto(BTCW.map((y, i) => [XI(i), top(y)] as P2), d);
  const lng: P2[] = upto(BTCW.map((y, i) => [XI(i), pnl(y)] as P2), v), sht: P2[] = upto(BTCW.map((y, i) => [XI(i), pnl(-y)] as P2), v);
  const sum = rp(t, view + 0.8, 0.8);
  return <Svg>
    {Array.from({ length: 7 }, (_, w) => { const e = rp(t, 0.1 + w * 0.12, 0.35); const xa = X0 + (w / 7.43) * (X1 - X0), xb = X0 + (Math.min(7.43, w + 1) / 7.43) * (X1 - X0);
      return <g key={w} opacity={e}><line x1={xa + 4} x2={xb - 4} y1={812} y2={812} stroke="#fff" strokeOpacity={0.55} strokeWidth={4} strokeLinecap="round" /><line x1={xa} x2={xa} y1={200} y2={812} stroke="#fff" strokeOpacity={0.12} strokeDasharray="3 9" />
        <L x={(xa + xb) / 2} y={850} s={`W${w + 1}`} size={24} c="rgba(255,255,255,0.6)" /></g>; })}
    <path d={smoothPath(price)} fill="none" stroke="#fff" strokeWidth={4} />
    <L x={X0 - 20} y={top(0) + 8} s="BTC" a="end" size={30} c="#fff" />
    <line x1={X0} x2={X1} y1={pnl(0)} y2={pnl(0)} stroke={W1} strokeDasharray="4 8" />
    {v > 0 && <g><path d={smoothPath(lng)} fill="none" stroke={POS} strokeWidth={3.5} opacity={1 - 0.6 * sum} /><path d={smoothPath(sht)} fill="none" stroke={NEG} strokeWidth={3.5} opacity={1 - 0.6 * sum} />
      <L x={X0 - 20} y={pnl(0) - 50} s="+1 spot" a="end" size={26} c={POS} /><L x={X0 - 20} y={pnl(0) + 64} s="−1 perp" a="end" size={26} c={NEG} /></g>}
    <line x1={X0} x2={lerp(X0, X1, sum)} y1={pnl(0)} y2={pnl(0)} stroke={C.peach} strokeWidth={7} strokeLinecap="round" />
    <g opacity={sum}><Hero x={X1 + 40} y={pnl(0) + 30} s="Δ = 0" size={84} a="start" c={C.peach} /></g>
    <g opacity={rp(t, 0.4, 0.5) * (1 - sum)}><Hero x={X1 + 40} y={300} s="7" size={110} a="start" c="#fff" /><L x={X1 + 44} y={345} s="weeks" a="start" size={28} c={C.text2} /></g>
  </Svg>;
};

// ───────── 5 · the 90-day average: a box kernel slides over the payments and traces FUNDING90 to its 77 % peak ─────────
const RAW = (() => { const q = rng(919); return FUNDING90.map((v) => Math.max(-3, v * (0.35 + 1.3 * q()) + (q() - 0.5) * 6)); })();
export const Kernel90: React.FC<{ t: number; peak: number }> = ({ t, peak }) => {
  const N = FUNDING90.length; const kw = Math.round((90 / 365 / (FT1 - FT0)) * N);
  const pos = t < peak ? lerp(kw, ARG, rp(t, 0.3, peak - 0.3, Easing.inOut(Easing.quad))) : lerp(ARG, N - 1, rp(t, peak + 0.9, 1.5, Easing.inOut(Easing.quad)));
  const head = Math.round(pos); const pk = rp(t, peak, 0.6, BK); const [ax, ay] = FPTS[ARG];
  const bw = (FX1 - FX0) / N;
  return <Svg>
    <FAxes />
    {RAW.map((v0, i) => { const v = Math.min(v0, 82); return <rect key={i} x={FPTS[i][0] - bw * 0.35} y={Math.min(FY(v), FY(0))} width={bw * 0.7} height={Math.abs(FY(v) - FY(0))} fill={i >= head - kw && i <= head ? C.peach : "#fff"} fillOpacity={i >= head - kw && i <= head ? 0.55 : 0.13} />; })}
    <rect x={FPTS[Math.max(0, head - kw)][0]} y={FY(84)} width={FPTS[head][0] - FPTS[Math.max(0, head - kw)][0]} height={FY(-2) - FY(84)} fill={C.peach} fillOpacity={0.08} stroke={C.peach} strokeWidth={2} />
    <L x={(FPTS[Math.max(0, head - kw)][0] + FPTS[head][0]) / 2} y={FY(84) - 14} s="90 d" size={26} c={C.peach} />
    <path d={smoothPath(FPTS.slice(0, head + 1).slice(Math.max(0, kw - 1)))} fill="none" stroke={GOLD} strokeWidth={5} />
    <circle cx={FPTS[head][0]} cy={FPTS[head][1]} r={9} fill="#fff" />
    <text x={1060} y={250} fill="#fff" fontFamily={display} fontWeight={300} fontSize={44} opacity={rp(t, 0.4)}>x̄<tspan dy={10} fontSize={28}>t</tspan><tspan dy={-10}> = </tspan><tspan>(1/90) Σ x</tspan><tspan dy={10} fontSize={28}>t−i</tspan></text>
    {pk > 0 && <g opacity={c01(pk)}>
      <line x1={FX0} x2={ax} y1={ay} y2={ay} stroke={GOLD} strokeDasharray="6 8" strokeWidth={2} />
      <circle cx={ax} cy={ay} r={12 + 8 * c01(pk)} fill="none" stroke="#fff" strokeWidth={3} />
      <Hero x={ax + 46} y={ay + 52} s={`${SRC.maniaPeakApr}%`} size={130} a="start" c={GOLD} />
      <L x={ax + 52} y={ay + 96} s="a year · 90-day avg" a="start" size={26} c={C.text2} />
    </g>}
  </Svg>;
};

// ───────── 6 · mania: a log-periodic bubble toward t_c, borrowed money as nested squares, a dog coin ─────────
const LPPL: P2[] = Array.from({ length: 200 }, (_, i) => { const u = i / 199; const tc = 1.04, dt = tc - u; const p = 1.0 - 0.95 * dt ** 0.45 * (1 + 0.09 * Math.cos(7.5 * Math.log(dt))); return [180 + u * 700, 800 - p * 470]; });
export const ManiaLev: React.FC<{ t: number; borrow: number; dog: number }> = ({ t, borrow, dog }) => {
  const d = rp(t, 0.1, 2.0, Easing.inOut(Easing.cubic)); const p = upto(LPPL, d); const h = p[p.length - 1];
  const QX = 1080, QY = 820, s0 = 40;
  const sq = [{ L: 1, c: C.peach }, ...SRC.lev.map((L0, i) => ({ L: L0, c: [GOLD, LILAC, NEG][i] }))];
  const dg = rp(t, dog, 0.7, BK);
  return <Svg>
    <line x1={180} x2={920} y1={800} y2={800} stroke={W1} /><line x1={180} x2={180} y1={800} y2={260} stroke={W1} />
    <line x1={180 + 1.04 * 700} x2={180 + 1.04 * 700} y1={240} y2={800} stroke={NEG} strokeDasharray="6 8" strokeWidth={2} opacity={rp(t, 0.6)} />
    <text x={180 + 1.04 * 700 + 10} y={250} fill={NEG} fontFamily={display} fontSize={34} opacity={rp(t, 0.6)}>t<tspan dy={9} fontSize={22}>c</tspan></text>
    <path d={smoothPath(p)} fill="none" stroke={GOLD} strokeWidth={4.5} />
    <circle cx={h[0]} cy={h[1]} r={8} fill="#fff" />
    <text x={190} y={880} fill={C.text2} fontFamily={display} fontWeight={300} fontSize={27} opacity={rp(t, 0.9)}>p(t) = A − B(t<tspan dy={7} fontSize={18}>c</tspan><tspan dy={-7}> − t)</tspan><tspan dy={-12} fontSize={18}>m</tspan><tspan dy={12}>[1 + C cos(ω ln(t</tspan><tspan dy={7} fontSize={18}>c</tspan><tspan dy={-7}> − t))]</tspan></text>
    {sq.slice().reverse().map((q, ri) => { const i = sq.length - 1 - ri; const e = i === 0 ? rp(t, 0.3, 0.5) : rp(t, borrow + (i - 1) * 0.4, 0.6, BK); if (e <= 0) return null; const sd = s0 * Math.sqrt(q.L) * c01(e) + (e > 1 ? (e - 1) * 20 : 0);
      return <g key={i}><rect x={QX} y={QY - sd} width={sd} height={sd} fill={q.c} fillOpacity={i === 0 ? 0.9 : 0.1} stroke={q.c} strokeWidth={i === 0 ? 0 : 2.5} />
        <L x={QX + sd + 12} y={QY - sd + 30} s={i === 0 ? "$1" : `×${q.L}`} a="start" size={i === 0 ? 28 : 34} c={q.c} o={c01(e)} /></g>; })}
    <g opacity={c01(dg)} transform={`translate(1660,${300 + (1 - c01(dg)) * 40}) rotate(${(1 - c01(dg)) * -40 + Math.sin(t * 3) * 4}) scale(${0.6 + 0.4 * dg})`}>
      <circle r={78} fill={GOLD} fillOpacity={0.2} stroke={GOLD} strokeWidth={4} />
      <circle r={64} fill="none" stroke={GOLD} strokeWidth={1.5} strokeDasharray="3 5" />
      <ellipse cx={0} cy={16} rx={22} ry={18} fill={GOLD} />
      {[[-26, -10], [-10, -26], [10, -26], [26, -10]].map(([x, y], j) => <ellipse key={j} cx={x} cy={y} rx={8} ry={10} fill={GOLD} />)}
    </g>
  </Svg>;
};

// ───────── 7 · stay long at any price: perp stretched above spot, longs pay shorts every 8h ─────────
export const StayLong: React.FC<{ t: number }> = ({ t }) => {
  const g = rp(t, 0, 2.4, Easing.inOut(Easing.quad)); const SPOT = 720, PERP = lerp(560, 330, g), X = 960;
  const coils = 14; const sp = Array.from({ length: coils * 2 + 1 }, (_, i) => [X + (i === 0 || i === coils * 2 ? 0 : (i % 2 ? 34 : -34)), SPOT - 10 - (i / (coils * 2)) * (SPOT - 10 - PERP - 10)] as P2);
  const q = rng(77); const longs = Array.from({ length: 46 }, () => [lerp(150, 470, q()), lerp(300, 760, q())] as P2); const shorts = Array.from({ length: 10 }, () => [lerp(1300, 1520, q()), lerp(420, 640, q())] as P2);
  const ph = (t * 1.6) % 1;
  return <Svg>
    <line x1={760} x2={1160} y1={SPOT} y2={SPOT} stroke="#fff" strokeWidth={5} /><L x={1180} y={SPOT + 10} s="spot" a="start" size={32} c="#fff" />
    <line x1={760} x2={1160} y1={PERP} y2={PERP} stroke={GOLD} strokeWidth={5} /><L x={1180} y={PERP + 10} s="perp" a="start" size={32} c={GOLD} />
    <path d={pathOf(sp)} fill="none" stroke={C.peach} strokeWidth={3} strokeLinejoin="round" />
    <path d={`M${740},${SPOT} L${725},${SPOT} L${725},${PERP} L${740},${PERP}`} fill="none" stroke={W1} strokeWidth={2} />
    <L x={712} y={(SPOT + PERP) / 2 + 10} s="premium" a="end" size={28} c={C.peach} />
    {longs.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={POS} opacity={0.85} />)}
    {shorts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={NEG} opacity={0.9} />)}
    <L x={310} y={260} s="longs" size={30} c={POS} /><L x={1410} y={380} s="shorts" size={30} c={NEG} />
    {[0, 1, 2].map((k) => { const u = (ph + k / 3) % 1; const x = lerp(660, 1280, u); const y = 860 - Math.sin(u * Math.PI) * 60; return <circle key={k} cx={x} cy={y} r={10 + 6 * g} fill={GOLD} opacity={Math.sin(u * Math.PI)} />; })}
    <path d={`M660,860 Q970,740 1280,860`} fill="none" stroke={GOLD} strokeWidth={2 + 5 * g} strokeDasharray="2 10" opacity={0.7} />
    <Arrow x1={1240} y1={850} x2={1290} y2={866} c={GOLD} w={3} h={22} />
    <L x={970} y={830} s="$ / 8h" size={30} c={GOLD} />
  </Svg>;
};

// ───────── 8 · a risk premium: many small gains, a fat left tail; E[r] > 0 ─────────
const dens = (x: number) => 0.85 * Math.exp(-((x - 1) ** 2) / (2 * 0.8 ** 2)) / 0.8 + 0.15 * Math.exp(-((x + 4) ** 2) / (2 * 1.3 ** 2)) / 1.3;
const MEANX = 0.85 * 1 + 0.15 * -4;
export const RiskPremium: React.FC<{ t: number; risk: number; prem: number }> = ({ t, risk, prem }) => {
  const DX = (x: number) => 960 + x * 115; const DY = (v: number) => 760 - v * 420; const xs = Array.from({ length: 241 }, (_, i) => -8 + i * 0.05);
  const d = rp(t, 0.1, 1.4, Easing.inOut(Easing.cubic)); const pts: P2[] = upto(xs.map((x) => [DX(x), DY(dens(x))] as P2), d);
  const tail: P2[] = xs.filter((x) => x <= -1.5).map((x) => [DX(x), DY(dens(x))]);
  const rk = rp(t, risk, 0.6), pm = rp(t, prem, 0.6);
  return <Svg>
    <line x1={DX(-8)} x2={DX(4)} y1={DY(0)} y2={DY(0)} stroke={W1} strokeWidth={2} />
    <line x1={DX(0)} x2={DX(0)} y1={DY(0) + 14} y2={DY(1.25)} stroke="#fff" strokeOpacity={0.5} strokeDasharray="3 7" />
    <L x={DX(0)} y={DY(0) + 46} s="0" size={30} c="#fff" />
    <path d={`${pathOf(pts)} L${pts[pts.length - 1][0]},${DY(0)} L${DX(-8)},${DY(0)} Z`} fill={POS} fillOpacity={0.12} />
    <path d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth={4} />
    <g opacity={rk}><path d={`${pathOf(tail)} L${DX(-1.5)},${DY(0)} L${DX(-8)},${DY(0)} Z`} fill={NEG} fillOpacity={0.4} /><path d={smoothPath(tail)} fill="none" stroke={NEG} strokeWidth={5} />
      <L x={DX(-4)} y={DY(dens(-4)) - 30} s="risk" size={40} c={NEG} /></g>
    <g opacity={pm}><line x1={DX(MEANX)} x2={DX(MEANX)} y1={DY(0)} y2={DY(1.2)} stroke={POS} strokeWidth={4} />
      <Arrow x1={DX(0)} y1={DY(1.18)} x2={DX(MEANX)} y2={DY(1.18)} c={POS} w={3} h={16} />
      <L x={DX(MEANX) + 14} y={DY(1.2) - 10} s="premium" a="start" size={40} c={POS} />
      <text x={1380} y={DY(0.6)} fill={POS} fontFamily={display} fontWeight={300} fontSize={62}>E[r] &gt; 0</text></g>
    <L x={DX(4) + 10} y={DY(0) + 10} s="r" a="start" size={34} c="#fff" />
  </Svg>;
};

// ───────── 9 · the paper "Carry" (AQR + University of Chicago): title, logos, four asset classes (shapes only) ─────────
const CLASSES = ["currencies", "bonds", "commodities", "stock indexes"];
const CURVES = CLASSES.map((_, k) => { const q = rng(300 + k * 17); let v = 0; return Array.from({ length: 90 }, (_, i) => { v += 0.012 + 0.03 * gauss(q) + (i === 40 + k * 9 ? -0.22 : 0); return v; }); });
export const CarryPaper: React.FC<{ t: number; aqr: number; uc: number; carry: number }> = ({ t, aqr, uc, carry }) => {
  const pg = rp(t, 0.1, 0.8); const PX = 960 - 200, PY = 230, PW = 400, PH = 540; const ttl = rp(t, carry, 0.6, BK);
  return <Svg>
    <g opacity={pg} transform={`translate(0,${(1 - pg) * 30})`}>
      <rect x={PX} y={PY} width={PW} height={PH} rx={6} fill="rgba(255,255,255,0.05)" stroke={C.peach} strokeWidth={2} />
      <path d={`M${PX + PW - 50},${PY} L${PX + PW},${PY + 50}`} stroke={C.peach} strokeWidth={2} />
      {Array.from({ length: 12 }, (_, i) => { const e = rp(t, 0.4 + i * 0.12, 0.4); const w = (i % 4 === 3 ? 0.55 : 0.85) * (PW - 80); return <line key={i} x1={PX + 40} x2={PX + 40 + w * e} y1={PY + 190 + i * 18} y2={PY + 190 + i * 18} stroke="#fff" strokeOpacity={0.3} strokeWidth={4} strokeLinecap="round" />; })}
      {CURVES.map((cv, k) => { const e = rp(t, 1.6 + k * 0.3, 0.9); const mx = Math.max(...cv), mn = Math.min(...cv); const pts: P2[] = cv.map((v, i) => [PX + 40 + (i / 89) * (PW - 80), PY + PH - 40 - ((v - mn) / (mx - mn)) * 110]);
        return <path key={k} d={smoothPath(upto(pts, e))} fill="none" stroke={[TEAL, LILAC, GOLD, POS][k]} strokeWidth={2.5} opacity={0.9} />; })}
      <text x={PX + PW / 2} y={PY + 130} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={400} fontSize={86} letterSpacing="-0.03em" opacity={c01(ttl)} transform={`translate(${PX + PW / 2},${PY + 110}) scale(${0.8 + 0.2 * ttl}) translate(${-(PX + PW / 2)},${-(PY + 110)})`}>Carry</text>
    </g>
    <path d={`M560,470 C640,470 680,${PY + 120} ${PX - 6},${PY + 120}`} fill="none" stroke={C.peach} strokeDasharray="4 8" strokeWidth={2} opacity={rp(t, aqr + 0.3)} />
    <path d={`M1360,470 C1280,470 1240,${PY + 120} ${PX + PW + 6},${PY + 120}`} fill="none" stroke={C.peach} strokeDasharray="4 8" strokeWidth={2} opacity={rp(t, uc + 0.3)} />
  </Svg>;
};

// ───────── 10 · the same pattern in four asset classes: sort by carry, long high / short low (shapes only) ─────────
export const CarrySmall: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const xs = [330, 750, 1170, 1590];
  return <Svg>
    {CLASSES.map((nm, k) => { const e = rp(t, beats[k], 0.6); const cv = CURVES[k]; const mx = Math.max(...cv), mn = Math.min(...cv); const x0 = xs[k] - 160, w = 320;
      const pts: P2[] = cv.map((v, i) => [x0 + (i / 89) * w, 650 - ((v - mn) / (mx - mn)) * 220]); const dr = rp(t, beats[k] + 0.2, 1.1, Easing.inOut(Easing.cubic));
      const q = rng(50 + k); const bars = Array.from({ length: 8 }, () => q()).sort((a, b) => b - a);
      const col = [TEAL, LILAC, GOLD, POS][k];
      return <g key={nm} opacity={e} transform={`translate(0,${(1 - e) * 24})`}>
        {bars.map((b, j) => { const bw = 30, bx = x0 + j * 41; const hgt = (b - 0.45) * 150; const s = rp(t, beats[k] + 0.1 + j * 0.05, 0.4);
          return <rect key={j} x={bx} y={hgt >= 0 ? 300 - hgt * s : 300} width={bw} height={Math.abs(hgt) * s} rx={3} fill={j < 3 ? POS : j > 4 ? NEG : "#fff"} fillOpacity={j < 3 || j > 4 ? 0.8 : 0.25} />; })}
        <line x1={x0} x2={x0 + w} y1={300} y2={300} stroke={W1} />
        <line x1={x0} x2={x0 + w} y1={650} y2={650} stroke={W1} />
        <path d={smoothPath(upto(pts, dr))} fill="none" stroke={col} strokeWidth={4} />
        <L x={xs[k]} y={720} s={nm} size={32} c="#fff" />
      </g>; })}
  </Svg>;
};

// ───────── 11 · radar: four asset classes … and crypto pays it louder ─────────
export const CarryRadar: React.FC<{ t: number; paid: number; crypto: number }> = ({ t, paid, crypto }) => {
  const CX = 820, CY = 490, R = 260; const names = [...CLASSES, "crypto"]; const base = [0.62, 0.55, 0.6, 0.58, 0.05];
  const ang = (i: number) => Math.PI + (i * 2 * Math.PI) / 5 - Math.PI / 2 + Math.PI / 2; // crypto (i=4) points right-ish
  const A = (i: number) => (i - 4) * ((2 * Math.PI) / 5);
  const cr = rp(t, crypto, 1.0, BK); const val = (i: number) => (i === 4 ? lerp(base[4], 1.95, cr) : base[i] * rp(t, 0.2 + i * 0.12, 0.6, BK));
  const poly = names.map((_, i) => [CX + Math.cos(A(i)) * R * val(i), CY + Math.sin(A(i)) * R * val(i)] as P2);
  const pd = rp(t, paid, 0.5); const ph = (t * 0.9) % 1; void ang;
  return <Svg>
    {[0.25, 0.5, 0.75, 1, 1.5, 2].map((r, j) => <polygon key={r} points={names.map((_, i) => `${CX + Math.cos(A(i)) * R * r},${CY + Math.sin(A(i)) * R * r}`).join(" ")} fill="none" stroke="#fff" strokeOpacity={j < 4 ? 0.16 : 0.08 * cr} strokeDasharray={j >= 4 ? "4 8" : undefined} />)}
    {names.map((nm, i) => { const ex = i === 4 ? 2.1 : 1.12; return <g key={nm}><line x1={CX} y1={CY} x2={CX + Math.cos(A(i)) * R * (i === 4 ? lerp(1, 2, cr) : 1)} y2={CY + Math.sin(A(i)) * R * (i === 4 ? lerp(1, 2, cr) : 1)} stroke={W1} />
      <L x={CX + Math.cos(A(i)) * R * (i === 4 ? lerp(1.2, ex, cr) : ex) + (i === 4 ? 0 : Math.cos(A(i)) * 30)} y={CY + Math.sin(A(i)) * R * ex + 10 + (Math.sin(A(i)) > 0.3 ? 20 : 0)} s={nm} size={i === 4 ? lerp(28, 40, cr) : 28} c={i === 4 ? (cr > 0.1 ? GOLD : "rgba(255,255,255,0.55)") : "#fff"} a={i === 4 ? "start" : Math.cos(A(i)) > 0.2 ? "start" : Math.cos(A(i)) < -0.2 ? "end" : "middle"} /></g>; })}
    <polygon points={poly.map((p) => `${p[0]},${p[1]}`).join(" ")} fill={cr > 0 ? GOLD : C.peach} fillOpacity={0.2} stroke={cr > 0 ? GOLD : C.peach} strokeWidth={3.5} strokeLinejoin="round" />
    {poly.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 4 ? 8 + 6 * cr : 7} fill="#fff" />)}
    {pd > 0 && names.slice(0, 4).map((_, i) => [0, 0.5].map((o) => { const u = (ph + o) % 1; const r = R * val(i) * (1 - u); return <circle key={`${i}-${o}`} cx={CX + Math.cos(A(i)) * r} cy={CY + Math.sin(A(i)) * r} r={6} fill={POS} opacity={pd * Math.sin(u * Math.PI)} />; }))}
    <circle cx={CX} cy={CY} r={14} fill={POS} opacity={pd} />
  </Svg>;
};
