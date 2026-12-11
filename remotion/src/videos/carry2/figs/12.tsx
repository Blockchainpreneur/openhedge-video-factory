// carry2 · 12_number — native figures: where a real edge comes from, the ONE NUMBER (rent vs T-bill) as a lever of torques,
// and part 2 (Binance ↔ Hyperliquid). Every printed value is SRC / narration / pure math; illustrative shapes carry no numbers.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, GOLD, TEAL } from "../../gpt2/hooks";
import { Svg, Big, Lb, Pill, pl, pol } from "../../gpt2/figs/A12";
import { LogoAt } from "../../gpt2/media";
import { SRC, FUNDING90, PAYMENTS } from "../data";
import { Coin } from "./01";
import { W } from "./11";

type Pt = readonly [number, number];
const TAU = Math.PI * 2;
const NOW = SRC.now;

// ═════════ take · the dollar at $1.875 inside seven year-orbits.
export const Lesson: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 480;
  return <Svg>
    {Array.from({ length: 7 }, (_, k) => { const r = 190 + k * 44; const e = rp(t, 0.1 + k * 0.12, 0.5, EIO); const a = -Math.PI / 2 + (k * 0.9 + t * (0.25 - k * 0.02));
      const [x, y] = pol(cx, cy, r, a);
      return <g key={k} opacity={e}><circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.12 + k * 0.03)} strokeDasharray={k % 2 ? "2 8" : undefined} pathLength={1} />
        <circle cx={x} cy={y} r={7} fill={k === 6 ? C.peach : "#fff"} /><Lb x={x} y={y - 16} s={`${2020 + k}`} size={20} c={W(0.6)} /></g>; })}
    <Coin x={cx} y={cy} r={150} t={t} s={`$${SRC.final}`} size={62} glow={rp(t, 1.2, 0.6)} />
  </Svg>;
};

// ═════════ paying · a spiral sink: everything flows to you (∇·v < 0); particles turn to gold on "paying".
const SEEDS = (() => { const q = rng(41); return Array.from({ length: 90 }, () => ({ a: q() * TAU, ph: q() })); })();
export const Sink: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, cy = 470, Rm = 620, r0 = 120; const pay = rp(t, b, 0.6);
  const line = (a0: number) => pl(Array.from({ length: 50 }, (_, k) => { const r = lerp(Rm, r0, k / 49); return pol(cx, cy, r, a0 + 0.9 * Math.log(Rm / r)); }));
  return <Svg>
    {Array.from({ length: 28 }, (_, k) => <path key={k} d={line((k / 28) * TAU)} fill="none" stroke={W(0.13)} strokeWidth={1.5} opacity={rp(t, k * 0.02, 0.4)} />)}
    {SEEDS.map((s, k) => { const u = (s.ph + t * 0.35) % 1; const r = Rm * Math.pow(r0 / Rm, u); const [x, y] = pol(cx, cy, r, s.a + 0.9 * Math.log(Rm / r)); if (y > 900 || y < 40) return null;
      return <circle key={k} cx={x} cy={y} r={4 + 4 * u} fill={k % 3 < pay * 3 ? GOLD : "#fff"} opacity={0.3 + 0.7 * u} />; })}
    <Coin x={cx} y={cy} r={100} t={t} s="you" size={44} glow={pay} />
    <Lb x={cx} y={860} s="∇ · v < 0" size={40} c={C.peach} o={rp(t, 0.4)} />
    <Pill x={1560} y={210} s="someone pays" bg={GOLD} size={30} o={pay} />
  </Svg>;
};

// ═════════ provide · leveraged gamblers on an arc (20×, 50×, 100×); each streams payments to you along a curve.
const GAMB = Array.from({ length: 15 }, (_, i) => ({ a: Math.PI * (0.64 + 0.72 * (i / 14)), lev: SRC.lev[i % 3] }));
export const Gamblers: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 900, cy = 480, R = 400; const you: Pt = [1480, 480]; const lv = rp(t, b[0], 0.5); const pv = rp(t, b[1], 0.6);
  return <Svg>
    {GAMB.map((g, i) => { const [x, y] = pol(cx, cy, R, g.a); const e = rp(t, 0.05 + i * 0.03, 0.4); const w = g.lev / 100;
      const d = `M${x},${y} C${x + 380},${y} ${you[0] - 420},${you[1]} ${you[0] - 110},${you[1]}`;
      return <g key={i} opacity={e}>
        <path d={d} fill="none" stroke={GOLD} strokeOpacity={0.15 + 0.25 * w} strokeWidth={1.5 + 5 * w} />
        {[0, 0.5].map((o) => { const u = ((t * 0.5 + i * 0.137 + o) % 1); const bx = (1 - u) ** 3 * x + 3 * (1 - u) ** 2 * u * (x + 380) + 3 * (1 - u) * u * u * (you[0] - 420) + u ** 3 * (you[0] - 110);
          const by = (1 - u) ** 3 * y + 3 * (1 - u) ** 2 * u * y + 3 * (1 - u) * u * u * you[1] + u ** 3 * you[1]; return <circle key={o} cx={bx} cy={by} r={4 + 3 * w} fill={GOLD} opacity={pv * 0.9 + 0.1} />; })}
        <circle cx={x} cy={y - 12} r={11} fill="#fff" /><path d={`M${x - 17},${y + 22} Q${x},${y - 6} ${x + 17},${y + 22}`} fill="#fff" />
        <Lb x={x - 40} y={y + 12} s={`${g.lev}×`} a="end" size={22} c={g.lev === 100 ? NEG : W(0.7)} o={lv} />
      </g>; })}
    <Coin x={you[0]} y={you[1]} r={110} t={t} s="you" size={46} glow={pv} />
    <Pill x={you[0]} y={you[1] + 170} s="you provide it" bg={C.peach} size={28} o={pv} />
    <Pill x={430} y={140} s="leverage" bg={GOLD} size={30} o={lv} />
  </Svg>;
};

// ═════════ jane · a quote channel: mid price with bid and ask; the spread is what the market maker earns.
const MID = (() => { const q = rng(71); let v = 0; return Array.from({ length: 160 }, () => (v += (q() - 0.5) * 22)); })();
export const Spread: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 180, X1 = 1500, yc = 520, s = 46; const d = rp(t, 0.05, 1.0, EIO); const n = Math.max(2, Math.round(MID.length * d));
  const P = (i: number, o: number): Pt => [X0 + (i / (MID.length - 1)) * (X1 - X0), yc + MID[i] - o];
  const ask = Array.from({ length: n }, (_, i) => P(i, s)), bid = Array.from({ length: n }, (_, i) => P(i, -s)), mid = Array.from({ length: n }, (_, i) => P(i, 0));
  const E = mid[n - 1]; const br = rp(t, 1.0, 0.5);
  return <><Svg>
    <path d={`${pl(ask)} ${pl(bid.slice().reverse()).replace(/^M/, "L")} Z`} fill={C.peach} opacity={0.12} />
    <path d={pl(ask)} fill="none" stroke={NEG} strokeWidth={3} /><path d={pl(bid)} fill="none" stroke={POS} strokeWidth={3} />
    <path d={pl(mid)} fill="none" stroke={W(0.5)} strokeWidth={1.5} strokeDasharray="4 6" />
    <g opacity={br}><path d={`M${E[0] + 40},${E[1] - s} l14,0 l0,${2 * s} l-14,0`} fill="none" stroke="#fff" strokeWidth={3} />
      <Pill x={E[0] + 150} y={E[1]} s="spread" bg={C.peach} size={30} />
      <Lb x={E[0] + 30} y={E[1] - s - 18} s="ask" a="start" size={26} c={NEG} /><Lb x={E[0] + 30} y={E[1] + s + 36} s="bid" a="start" size={26} c={POS} /></g>
    <Lb x={960} y={880} s="spread = ask − bid" size={34} c={C.peach} o={rp(t, b + 0.4)} />
  </Svg><LogoAt slug="jane-street" t={t} at={b} x={960} y={170} h={92} /></>;
};

// ═════════ someone wants to trade now · impatient orders cross the spread; each leaves a half-spread coin with the market maker.
export const Impatient: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const y0 = 470, s = 70, mm: Pt = [1460, 470]; const N = 9;
  return <Svg>
    <line x1={200} x2={1260} y1={y0 - s} y2={y0 - s} stroke={NEG} strokeWidth={3} /><line x1={200} x2={1260} y1={y0 + s} y2={y0 + s} stroke={POS} strokeWidth={3} />
    <rect x={200} y={y0 - s} width={1060} height={2 * s} fill={C.peach} opacity={0.1} />
    <Lb x={180} y={y0 - s + 9} s="ask" a="end" size={26} c={NEG} /><Lb x={180} y={y0 + s + 9} s="bid" a="end" size={26} c={POS} />
    {Array.from({ length: N }, (_, k) => { const t0 = 0.15 + k * 0.33; const u = c01((t - t0) / 0.5); const buy = k % 2 === 0; const x = 300 + k * 105; const ya = buy ? y0 + s + 120 : y0 - s - 120, yb = buy ? y0 - s : y0 + s;
      const fly = c01((t - t0 - 0.5) / 0.7); const [fx, fy] = [lerp(x, mm[0], fly), lerp(yb, mm[1] - 40 - k * 6, fly) - Math.sin(Math.PI * fly) * 80];
      return <g key={k} opacity={u > 0 ? 1 : 0}>
        <line x1={x} y1={ya} x2={x} y2={lerp(ya, yb, u)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        <path d={buy ? `M${x - 12},${lerp(ya, yb, u) + 16} L${x},${lerp(ya, yb, u)} L${x + 12},${lerp(ya, yb, u) + 16}` : `M${x - 12},${lerp(ya, yb, u) - 16} L${x},${lerp(ya, yb, u)} L${x + 12},${lerp(ya, yb, u) - 16}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        {u >= 1 && <circle cx={fx} cy={fy} r={11} fill={GOLD} opacity={fly < 1 ? 1 : 0} />}
      </g>; })}
    {Array.from({ length: N }, (_, k) => { const got = t > 0.15 + k * 0.33 + 1.2; return got && <ellipse key={k} cx={mm[0]} cy={mm[1] + 100 - k * 14} rx={46} ry={11} fill={GOLD} stroke="#04090D" strokeOpacity={0.4} />; })}
    <circle cx={mm[0]} cy={mm[1] - 120} r={56} fill="rgba(4,9,13,0.5)" stroke={W(0.7)} strokeWidth={3} />
    <line x1={mm[0]} y1={mm[1] - 120} x2={mm[0] + 34 * Math.cos(t * 6)} y2={mm[1] - 120 + 34 * Math.sin(t * 6)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <Pill x={mm[0]} y={mm[1] + 180} s="market maker" bg={C.peach} size={28} />
    <Pill x={700} y={190} s="now" size={34} o={rp(t, 0.3)} /><Pill x={1460} y={260} s="privilege" bg={GOLD} size={28} o={rp(t, b)} />
  </Svg>;
};

// ═════════ nopred · autocorrelation stems inside the noise band (no pattern); the forecast cone is struck (no prediction).
const ACF = (() => { const q = rng(19); return Array.from({ length: 30 }, () => (q() + q() + q() - 1.5) * 0.045); })();
export const NoEdge: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 220, X1 = 1060, y0 = 470, k = 1100; const band = 0.09; const st = rp(t, b, 0.3, EIO);
  return <Svg>
    <rect x={X0} y={y0 - band * k} width={X1 - X0} height={2 * band * k} fill={W(0.05)} />
    <line x1={X0} x2={X1} y1={y0 - band * k} y2={y0 - band * k} stroke={W(0.35)} strokeDasharray="6 6" /><line x1={X0} x2={X1} y1={y0 + band * k} y2={y0 + band * k} stroke={W(0.35)} strokeDasharray="6 6" />
    <line x1={X0} x2={X1} y1={y0} y2={y0} stroke={W(0.5)} />
    {ACF.map((v, i) => { const x = X0 + 14 + i * 28; const e = rp(t, 0.05 + i * 0.02, 0.3); return <g key={i} opacity={e}><line x1={x} x2={x} y1={y0} y2={y0 - v * k * e} stroke={C.peach} strokeWidth={3} /><circle cx={x} cy={y0 - v * k * e} r={5} fill={C.peach} /></g>; })}
    <Big x={(X0 + X1) / 2} y={760} s="ρ(k) ≈ 0" size={84} c="#fff" o={rp(t, 0.4)} />
    <g transform="translate(1180,470)" opacity={rp(t, 0.6)}>
      <circle cx={0} cy={0} r={9} fill="#fff" />
      <path d={`M0,0 L460,-200 L460,200 Z`} fill={C.peach} fillOpacity={0.12} stroke={C.peach} strokeWidth={2} />
      <line x1={0} x2={460} y1={0} y2={0} stroke={C.peach} strokeDasharray="6 8" />
      {st > 0 && <g><line x1={90} y1={-160} x2={lerp(90, 390, st)} y2={lerp(-160, 160, st)} stroke={NEG} strokeWidth={10} strokeLinecap="round" />
        <line x1={390} y1={-160} x2={lerp(390, 90, rp(t, b + 0.15, 0.3))} y2={lerp(-160, 160, rp(t, b + 0.15, 0.3))} stroke={NEG} strokeWidth={10} strokeLinecap="round" /></g>}
      <Pill x={240} y={290} s="forecast" size={28} />
    </g>
  </Svg>;
};

// ═════════ sober · funding as a polar curve: radius = funding, time runs round. The euphoric lobe peaks at 77 %; today 5.1 %.
export const FundingRose: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 480, r0 = 60, k = 40, n = FUNDING90.length; const rad = (v: number) => r0 + Math.sqrt(Math.max(0, v)) * k; const d = rp(t, 0.05, 1.2, EIO);
  const P = (i: number): Pt => pol(cx, cy, rad(FUNDING90[i]), -Math.PI / 2 + (i / n) * TAU * 0.97);
  const pts = Array.from({ length: Math.max(2, Math.round(n * d)) }, (_, i) => P(i));
  const pk = FUNDING90.indexOf(Math.max(...FUNDING90)); const eu = rp(t, b[0], 0.5), so = rp(t, b[1], 0.5);
  const hot = Array.from({ length: n }, (_, i) => i).filter((i) => FUNDING90[i] > 18);
  return <Svg>
    {[5, 20, 45, 80].map((v) => <g key={v}><circle cx={cx} cy={cy} r={rad(v)} fill="none" stroke={W(0.09)} strokeDasharray="3 8" /><Lb x={cx + 6} y={cy - rad(v) - 6} s={`${v}%`} a="start" size={20} c={W(0.45)} /></g>)}
    <circle cx={cx} cy={cy} r={r0} fill="none" stroke={W(0.4)} />
    <path d={`${pl(pts)}`} fill="none" stroke={W(0.8)} strokeWidth={2.5} />
    {eu > 0 && <path d={`M${cx},${cy} ${hot.map((i) => `L${P(i)[0].toFixed(1)},${P(i)[1].toFixed(1)}`).join(" ")} Z`} fill={GOLD} opacity={0.3 * eu} />}
    {so > 0 && <circle cx={cx} cy={cy} r={rad(10)} fill={TEAL} opacity={0.18 * so} />}
    {d > 0.3 && <g><circle cx={P(pk)[0]} cy={P(pk)[1]} r={9} fill={GOLD} /><Big x={P(pk)[0] + (P(pk)[0] > cx ? 30 : -30)} y={P(pk)[1] + 20} s={`${SRC.maniaPeakApr}%`} size={70} c={GOLD} a={P(pk)[0] > cx ? "start" : "end"} /></g>}
    {d > 0.99 && <g><circle cx={P(n - 1)[0]} cy={P(n - 1)[1]} r={8} fill={TEAL} /><Lb x={P(n - 1)[0] - 18} y={P(n - 1)[1] - 14} s={`${SRC.rentNow90}%`} a="end" size={30} c={TEAL} /></g>}
    <Pill x={1560} y={230} s="euphoric" bg={GOLD} size={30} o={eu} /><Pill x={1560} y={720} s="sober" bg={TEAL} size={30} o={so} />
  </Svg>;
};

// ═════════ question · the sign of Δ = rent − T-bill: a dial whose needle hunts for the sign.
export const SignDial: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 560, R = 330; const e = rp(t, 0.05, 0.6, EIO); const a = -Math.PI / 2 + 0.9 * Math.sin(t * 2.3) * Math.exp(-0.0 * t) * e;
  const arc = (a0: number, a1: number) => `M${pol(cx, cy, R, a0)[0]},${pol(cx, cy, R, a0)[1]} A${R},${R} 0 0 1 ${pol(cx, cy, R, a1)[0]},${pol(cx, cy, R, a1)[1]}`;
  return <Svg>
    <path d={arc(-Math.PI, -Math.PI / 2)} fill="none" stroke={NEG} strokeWidth={22} opacity={0.85 * e} />
    <path d={arc(-Math.PI / 2, 0)} fill="none" stroke={POS} strokeWidth={22} opacity={0.85 * e} />
    {Array.from({ length: 21 }, (_, k) => { const aa = -Math.PI + (k / 20) * Math.PI; const [x0, y0] = pol(cx, cy, R - 30, aa), [x1, y1] = pol(cx, cy, R - (k % 5 ? 44 : 60), aa); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.5)} strokeWidth={2} />; })}
    <Lb x={cx} y={cy - R - 30} s="0" size={34} c="#fff" />
    <line x1={cx} y1={cy} x2={pol(cx, cy, R - 70, a)[0]} y2={pol(cx, cy, R - 70, a)[1]} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={16} fill="#fff" />
    <Pill x={cx - R - 10} y={cy + 60} s="cash wins" bg={NEG} size={28} o={e} /><Pill x={cx + R + 10} y={cy + 60} s="rent wins" bg={POS} size={28} o={e} />
    <Big x={cx} y={cy + 170} s="rent − T-bill  ≷  0" size={64} c={C.peach} o={rp(t, 0.5)} />
    <Big x={cx} y={cy - 100} s="?" size={120} c="#fff" o={rp(t, 0.8) * (0.6 + 0.4 * Math.sin(t * 4))} />
  </Svg>;
};

// ═════════ b37 · Binance, the last 30 days: 30 columns × 3 funding payments, then the annualised average 3.7 %.
export const Binance30: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const X0 = 210, cw = 50, y0 = 400; const fill = rp(t, b[1] - 0.3, 1.2, EIO); const big = rp(t, b[2], 0.5);
  return <><Svg>
    {Array.from({ length: 90 }, (_, i) => { const col = Math.floor(i / 3), row = i % 3; const v = PAYMENTS[480 + i]; const on = (col + row / 3) / 30 < fill;
      return <rect key={i} x={X0 + col * cw} y={y0 + row * 56} width={cw - 8} height={48} rx={7} fill={on ? (v < 0 ? NEG : POS) : "none"} fillOpacity={on ? 0.25 + 0.65 * c01(Math.abs(v) / 0.03) : 0} stroke={W(0.25)} strokeWidth={1.2} />; })}
    {[1, 10, 20, 30].map((d) => <Lb key={d} x={X0 + (d - 0.5) * cw - 4} y={y0 + 210} s={`${d}`} size={22} c={W(0.5)} />)}
    <Lb x={X0 - 18} y={y0 + 34} s="00h" a="end" size={20} c={W(0.5)} /><Lb x={X0 - 18} y={y0 + 90} s="08h" a="end" size={20} c={W(0.5)} /><Lb x={X0 - 18} y={y0 + 146} s="16h" a="end" size={20} c={W(0.5)} />
    <Pill x={960} y={y0 + 270} s="30 days" size={28} o={rp(t, b[1] - 0.3)} />
    <g opacity={big}><Big x={1200} y={330} s={`${NOW.binanceBTC}%`} size={150} c={C.peach} /><Lb x={1200} y={370} s="a year" size={28} c="#fff" /></g>
  </Svg>
    <LogoAt slug="binance" t={t} at={0.1} x={600} y={170} h={64} />
    <LogoAt slug="bitcoin" t={t} at={b[0]} x={840} y={290} h={70} />
  </>;
};

// ═════════ the ONE NUMBER as a lever: rent weights (BTC + ETH) hang together at half the arm (so their torque = their mean × arm);
//            the T-bill hangs at the full arm on the other side. Whichever torque is larger tips the beam.
const Weight: React.FC<{ x: number; y: number; v: number; col: string; label: string; o?: number }> = ({ x, y, v, col, label, o = 1 }) => {
  const h = 46 + v * 10, w = 150; return <g opacity={o}><rect x={x - w / 2} y={y} width={w} height={h} rx={12} fill={col} fillOpacity={0.22} stroke={col} strokeWidth={3} />
    <text x={x} y={y + h / 2 + 14} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={48} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{v}</text>
    <text x={x} y={y + h + 30} textAnchor="middle" fill={col} fontFamily={display} fontSize={26}>{label}</text></g>; };
export const Lever: React.FC<{ t: number; L: [number, number]; on: [number, number, number]; lab: [string, string]; logo: string; verdict?: number; col?: string; vtext?: string }> = ({ t, L, on, lab, logo, verdict = 99, col = GOLD, vtext }) => {
  const px = 960, py = 380, A = 600; const eB = rp(t, on[0], 0.5), eE = rp(t, on[1], 0.5), eT = rp(t, on[2], 0.5);
  const tauL = (L[0] * eB + L[1] * eE) * 0.5 / 1, tauR = NOW.tbill * eT; // per unit arm: rent at A/2 → ½·Σm ; T-bill at A
  const target = 13 * Math.tanh((tauR - tauL) / 0.15); // deg, + = right side down
  const th = (target * (1 - Math.exp(-3 * t)) + 1.2 * Math.sin(t * 5) * Math.exp(-1.5 * t)) * Math.PI / 180;
  const hook = (d: number): Pt => [px + d * Math.cos(th), py + d * Math.sin(th)];
  const hl = hook(-A / 2), hr = hook(A), he = hook(-A);
  const v = rp(t, verdict, 0.5);
  return <><Svg>
    <path d={`M${px},${py} L${px - 60},${py + 120} L${px + 60},${py + 120} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
    <line x1={px - 120} x2={px + 120} y1={py + 120} y2={py + 120} stroke="#fff" strokeWidth={3} />
    <line x1={he[0]} y1={he[1]} x2={hr[0]} y2={hr[1]} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    {[-A, -A / 2, 0, A / 2, A].map((d) => { const [x, y] = hook(d); return <circle key={d} cx={x} cy={y} r={d === 0 ? 12 : 6} fill={d === -A / 2 || d === A ? C.peach : W(0.6)} />; })}
    <Lb x={hook(-A / 4)[0]} y={hook(-A / 4)[1] - 22} s="d / 2" size={24} c={W(0.6)} /><Lb x={hook(A / 2)[0]} y={hook(A / 2)[1] - 22} s="d" size={24} c={W(0.6)} />
    {/* rent side: BTC and ETH stacked on one hook at d/2 */}
    <line x1={hl[0]} y1={hl[1]} x2={hl[0]} y2={hl[1] + 60 + (46 + L[0] * 10) * eE} stroke={W(0.6)} strokeWidth={2} opacity={eB} />
    <Weight x={hl[0]} y={hl[1] + 60 - (1 - eB) * 120} v={L[0]} col={col} label={lab[0]} o={eB} />
    <Weight x={hl[0]} y={hl[1] + 60 + 46 + L[0] * 10 + 40 - (1 - eE) * 120} v={L[1]} col={col} label={lab[1]} o={eE} />
    {/* T-bill at d */}
    <line x1={hr[0]} y1={hr[1]} x2={hr[0]} y2={hr[1] + 60} stroke={W(0.6)} strokeWidth={2} opacity={eT} />
    <Weight x={hr[0]} y={hr[1] + 60 - (1 - eT) * 120} v={NOW.tbill} col="#fff" label="3-month T-bill" o={eT} />
    <Lb x={px} y={py + 180} s="Σ m · d" size={30} c={C.peach} o={rp(t, 0.4)} />
    {verdict < 90 && <g opacity={v}><Pill x={px} y={py + 260} s={vtext ?? (tauR > tauL ? "rent < T-bill" : "rent > T-bill")} bg={tauR > tauL ? NEG : POS} size={34} /></g>}
  </Svg><LogoAt slug={logo} t={t} at={0.1} x={hl[0]} y={150} h={58} /></>;
};

// ═════════ part2 · the gap: an energy-level diagram (Binance levels just around the T-bill line, Hyperliquid levels far above).
export const GapLevels: React.FC<{ t: number }> = ({ t }) => {
  const Y = (v: number) => 830 - v * 62; const g = rp(t, 0.4, 0.7, EIO);
  const lv = (x0: number, x1: number, v: number, c: string, s: string, k: number) => { const e = rp(t, 0.05 + k * 0.1, 0.4, EIO);
    return <g key={s}><line x1={x0} x2={lerp(x0, x1, e)} y1={Y(v)} y2={Y(v)} stroke={c} strokeWidth={5} strokeLinecap="round" /><Lb x={k % 2 ? x1 + 16 : x0 - 16} y={Y(v) + 10} s={`${s} ${v}`} a={k % 2 ? "start" : "end"} size={28} c={c} o={e} /></g>; };
  return <><Svg>
    <line x1={200} x2={1720} y1={Y(NOW.tbill)} y2={Y(NOW.tbill)} stroke="#fff" strokeWidth={2} strokeDasharray="10 8" />
    <Lb x={1710} y={Y(NOW.tbill) + 40} s={`T-bill ${NOW.tbill}`} a="end" size={26} c="#fff" />
    {lv(380, 700, NOW.binanceBTC, W(0.85), "BTC", 0)}{lv(380, 700, NOW.binanceETH, W(0.85), "ETH", 1)}
    {lv(1120, 1440, NOW.hlBTC, POS, "BTC", 2)}{lv(1120, 1440, NOW.hlETH, POS, "ETH", 3)}
    <g opacity={g}><line x1={960} x2={960} y1={Y(NOW.binanceETH) - 10} y2={lerp(Y(NOW.binanceETH) - 10, Y(NOW.hlBTC) + 10, g)} stroke={C.peach} strokeWidth={4} />
      <path d={`M944,${Y(NOW.hlBTC) + 28} L960,${Y(NOW.hlBTC) + 6} L976,${Y(NOW.hlBTC) + 28}`} fill="none" stroke={C.peach} strokeWidth={4} opacity={g > 0.95 ? 1 : 0} />
      <Pill x={960} y={(Y(NOW.binanceETH) + Y(NOW.hlBTC)) / 2} s="gap" bg={C.peach} size={32} /></g>
    <Pill x={960} y={140} s="Part 2" size={36} o={rp(t, 0.9)} />
  </Svg><LogoAt slug="binance" t={t} at={0.1} x={540} y={900 - 62 * 0 - 120} h={44} /><LogoAt slug="hyperliquid" t={t} at={0.3} x={1280} y={210} h={48} /></>;
};

// ═════════ every · two hubs and the other exchanges; an hour dial between them fires a pulse every hour.
const SAT = Array.from({ length: 8 }, (_, k) => pol(960, 470, 400, -Math.PI / 2 + (k + 0.5) / 8 * TAU));
export const HubNet: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const A: Pt = [430, 470], B: Pt = [1490, 470], cx = 960, cy = 470; const hr = t * 3; const e = rp(t, 0.05, 0.5);
  return <><Svg>
    {SAT.map(([x, y], k) => <g key={k} opacity={rp(t, 0.1 + k * 0.05, 0.4)}><line x1={x} y1={y} x2={A[0]} y2={A[1]} stroke={W(0.1)} /><line x1={x} y1={y} x2={B[0]} y2={B[1]} stroke={W(0.1)} />
      {SAT.map(([x2, y2], j) => j > k && (j - k) % 3 === 1 && <line key={j} x1={x} y1={y} x2={x2} y2={y2} stroke={W(0.06)} />)}
      <circle cx={x} cy={y} r={16} fill="rgba(4,9,13,0.6)" stroke={W(0.5)} strokeWidth={2} /></g>)}
    <line x1={A[0] + 110} x2={B[0] - 110} y1={A[1]} y2={B[1]} stroke={C.peach} strokeOpacity={0.35} strokeWidth={3} />
    {Array.from({ length: 6 }, (_, k) => { const u = ((hr + k / 6) % 1); const dir = k % 2; return <circle key={k} cx={dir ? lerp(B[0] - 110, A[0] + 110, u) : lerp(A[0] + 110, B[0] - 110, u)} cy={A[1] + (dir ? 14 : -14)} r={8} fill={dir ? TEAL : C.peach} opacity={e * Math.sin(Math.PI * u)} />; })}
    {[A, B].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={110} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} />)}
    <g opacity={rp(t, b - 0.2)}>
      <circle cx={cx} cy={cy - 230} r={86} fill="rgba(4,9,13,0.6)" stroke={W(0.7)} strokeWidth={2.5} />
      {Array.from({ length: 24 }, (_, k) => { const a = -Math.PI / 2 + (k / 24) * TAU; const lit = (hr * 24 / 24 % 1) * 24 > k; const [x0, y0] = pol(cx, cy - 230, 70, a), [x1, y1] = pol(cx, cy - 230, 82, a); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={lit ? C.peach : W(0.4)} strokeWidth={lit ? 3 : 1.5} />; })}
      <line x1={cx} y1={cy - 230} x2={pol(cx, cy - 230, 62, -Math.PI / 2 + (hr % 1) * TAU)[0]} y2={pol(cx, cy - 230, 62, -Math.PI / 2 + (hr % 1) * TAU)[1]} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <Pill x={cx} y={cy - 100} s="every hour" size={26} />
    </g>
    <Pill x={cx} y={cy + 470 - 40} s="every exchange" size={26} o={rp(t, 0.4)} />
  </Svg><LogoAt slug="binance" t={t} at={0.15} x={A[0]} y={A[1]} h={34} /><LogoAt slug="hyperliquid" t={t} at={0.3} x={B[0]} y={B[1]} h={34} /></>;
};

// ═════════ risk · exchange risk priced into the rent: each hub's rent bar loses a hatched slice p; rent × (1 − p).
export const RiskPriced: React.FC<{ t: number }> = ({ t }) => {
  const hubs: [Pt, number, string][] = [[[560, 760], 0.42, "binance"], [[1360, 760], 0.3, "hyperliquid"]];
  return <><Svg>
    <defs><pattern id="rk12-h" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={14} stroke={NEG} strokeWidth={5} /></pattern></defs>
    {hubs.map(([[x, y], p], k) => { const H = 440; const g = rp(t, 0.1 + k * 0.15, 0.6, EIO); const cut = rp(t, 0.7 + k * 0.2, 0.6, EIO);
      return <g key={k}>
        <rect x={x - 70} y={y - H * g} width={140} height={H * g} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={3} />
        <rect x={x - 70} y={y - H * g} width={140} height={H * p * cut} fill="url(#rk12-h)" stroke={NEG} strokeWidth={3} />
        {cut > 0.5 && <Lb x={x + 100} y={y - H + H * p * 0.5 + 10} s="p" a="start" size={40} c={NEG} />}
        {[0, 1, 2].map((j) => <circle key={j} cx={x} cy={y + 70} r={30 + j * 18 + 6 * Math.sin(t * 3 + j)} fill="none" stroke={NEG} strokeOpacity={0.4 - j * 0.1} strokeDasharray="4 6" />)}
      </g>; })}
    <Big x={960} y={380} s="rent × (1 − p)" size={80} c={C.peach} o={rp(t, 0.5)} />
    <Pill x={960} y={470} s="exchange risk" bg={NEG} size={28} o={rp(t, 0.8)} />
  </Svg>{hubs.map(([[x], , s], k) => <LogoAt key={s} slug={s} t={t} at={0.2 + k * 0.1} x={x} y={880} h={36} />)}</>;
};

// ═════════ rebuilt · the greedy twin (fees −34.6 %) shatters; its shards re-form into a new dashed lattice coin, "?".
const SHARDS = (() => { const q = rng(346); return Array.from({ length: 36 }, (_, k) => { const a0 = (k / 36) * TAU, a1 = ((k + 1) / 36) * TAU; return { a0, a1, dx: (q() - 0.5) * 900, dy: (q() - 0.5) * 600, rot: (q() - 0.5) * 300 }; }); })();
export const TwinRebuild: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, cy = 470, R = 170; const br = rp(t, 0.4, 0.7, EIO); const re = rp(t, b, 1.2, EIO); const s = br * (1 - re);
  return <Svg>
    {t < 0.45 && <Coin x={cx} y={cy} r={R} t={t} s={`${SRC.gNet}%`.replace("-", "−")} size={60} col={NEG} glitch={1} />}
    {t >= 0.45 && SHARDS.map((sh, k) => { const p0 = pol(cx, cy, 0, 0), p1 = pol(cx, cy, R, sh.a0), p2 = pol(cx, cy, R, sh.a1);
      const col = re > 0.5 ? C.peach : NEG;
      return <path key={k} d={`M${p0[0]},${p0[1]} L${p1[0]},${p1[1]} L${p2[0]},${p2[1]} Z`} fill={col} fillOpacity={0.15 + 0.15 * (1 - re)} stroke={col} strokeWidth={1.5} strokeDasharray={re > 0.9 ? "4 5" : undefined}
        transform={`translate(${sh.dx * s},${sh.dy * s}) rotate(${sh.rot * s} ${cx} ${cy})`} />; })}
    {re > 0.9 && Array.from({ length: 6 }, (_, k) => <circle key={k} cx={cx} cy={cy} r={R * (k + 1) / 6} fill="none" stroke={C.peach} strokeOpacity={0.3} strokeDasharray="3 6" />)}
    <Pill x={cx} y={cy - R - 70} s={`fees ${SRC.gFees}%`.replace("-", "−")} bg={NEG} size={30} o={rp(t, 0.2) * (1 - re)} />
    <Big x={cx} y={cy + 45} s="?" size={130} c="#fff" o={rp(t, b + 0.9)} />
    <Pill x={cx} y={cy + R + 80} s="greedy twin · rebuilt" bg={re > 0.5 ? C.peach : NEG} size={28} o={rp(t, 0.3)} />
  </Svg>;
};

// ═════════ x10 · ten times further: log rings from 1× to 10×, expanding.
export const TenX: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 470; const e = rp(t, 0.0, 1.0, EIO);
  return <Svg>
    {Array.from({ length: 10 }, (_, k) => { const r = 36 * Math.pow(10, ((k + 1) / 10) * e); return <circle key={k} cx={cx} cy={cy} r={r} fill="none" stroke={k === 9 ? C.peach : W(0.15 + k * 0.05)} strokeWidth={k === 9 ? 4 : 1.5} />; })}
    <Big x={cx} y={cy + 60} s="10×" size={190} c={C.peach} o={rp(t, 0.15)} />
  </Svg>;
};

// ═════════ loses · the two torques side by side (rent = ½(BTC+ETH)·d vs T-bill·d), the tiny shortfall magnified. No blended value printed.
export const TorqueBars: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const X0 = 520, k = 190; const rent = (NOW.binanceBTC + NOW.binanceETH) / 2; const g = rp(t, 0.1, 0.9, EIO); const v = rp(t, b, 0.5);
  const yR = 400, yT = 560, xr = X0 + rent * k * g, xt = X0 + NOW.tbill * k * g; const zx = X0 + NOW.tbill * k;
  return <><Svg>
    <line x1={X0} x2={X0} y1={300} y2={680} stroke={W(0.6)} strokeWidth={3} />
    <rect x={X0} y={yR - 40} width={xr - X0} height={80} rx={10} fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={3} />
    <rect x={X0} y={yT - 40} width={xt - X0} height={80} rx={10} fill="#fff" fillOpacity={0.18} stroke="#fff" strokeWidth={3} />
    <Lb x={X0 - 20} y={yR + 10} s="½(BTC + ETH) · d" a="end" size={26} c={GOLD} /><Lb x={X0 - 20} y={yT + 10} s="T-bill · d" a="end" size={26} c="#fff" />
    <line x1={zx} x2={zx} y1={300} y2={680} stroke={NEG} strokeWidth={2} strokeDasharray="6 6" opacity={g} />
    <g opacity={v}><circle cx={zx} cy={yR} r={70} fill="none" stroke="#fff" strokeWidth={3} />
      <path d={`M${zx - 70 * 0.7},${yR - 70 * 0.7} L1420,250 M${zx - 70 * 0.7},${yR + 70 * 0.7} L1420,550`} stroke={W(0.3)} strokeDasharray="3 6" />
      <circle cx={1600} cy={400} r={190} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={4} />
      <rect x={1410} y={340} width={190 - (NOW.tbill - rent) * 2200} height={120} fill={GOLD} fillOpacity={0.35} stroke={GOLD} strokeWidth={3} />
      <line x1={1600} x2={1600} y1={220} y2={580} stroke={NEG} strokeWidth={4} strokeDasharray="8 6" />
      <Pill x={1600} y={660} s="rent < T-bill" bg={NEG} size={34} /></g>
  </Svg><LogoAt slug="binance" t={t} at={0.05} x={960} y={190} h={60} /></>;
};
