// OPT v1 · 10_close — native figures for the close (filter-free). Neutral versions of the earlier CTA figures: no rng-wiggle equity line,
// no random-size ledger bars, no random win/loss dots (OPT rule: never invented data). Printed numbers: +1,600% (spoken) · Part 2 · 10× ·
// 90% (SRC.part2.winPct, spoken) · 2.4 million candles (SRC.part2.candles, spoken). The 5-vs-25 bracket in `q` is schematic (arms only, no values).
// The Hyperliquid logo appears only in RealHL10 (OpenHedge's own public account). No referral/invite code anywhere.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, TickRing, W, rp, lerp, c01, EIO, GOLD, TEAL, POS, NEG, C, display } from "../motifs";
import { QMark } from "../story";
import { OHMark } from "../../exits1/figs/11";
import { MaskLogo } from "../../exits1/figs/10";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { SRC } from "../data";

type P = readonly [number, number];

/** Uniform ledger rows (identical neutral hash glyphs) scrolling up: "every fill is a row". */
const Ledger10: React.FC<{ t: number; x: number; y: number; w: number; n?: number; o?: number }> = ({ t, x, y, w, n = 10, o = 1 }) => {
  const rh = 54; const off = (t * 34) % rh;
  return <g opacity={o}>
    <defs><clipPath id="o10-ledger"><rect x={x - 40} y={y} width={w + 80} height={n * rh} /></clipPath></defs>
    <g clipPath="url(#o10-ledger)">{Array.from({ length: n + 1 }, (_, i) => { const yy = y + i * rh - off + rh / 2; const e = rp(t, i * 0.06, 0.3);
      return <g key={i} opacity={e}>
        <circle cx={x + 18} cy={yy} r={8} fill="none" stroke={TEAL} strokeWidth={2} />
        <text x={x + 48} y={yy + 8} fill={W(0.55)} fontFamily="JetBrains Mono" fontSize={22}>0x</text>
        {[0, 1, 2, 3, 4].map((j) => <rect key={j} x={x + 90 + j * 104} y={yy - 6} width={88} height={12} rx={4} fill="none" stroke={W(0.35)} strokeWidth={1.4} />)}
      </g>; })}</g>
    <line x1={x - 40} x2={x + w + 40} y1={y} y2={y} stroke={W(0.3)} /><line x1={x - 40} x2={x + w + 40} y1={y + n * rh} y2={y + n * rh} stroke={W(0.3)} />
  </g>;
};

// ═════════ real · OpenHedge's public Hyperliquid account: a smooth curve to the spoken "+1,600%" (17×), neutral fills ledger.
//   b = [openhedge, public, hyperliquid, sixteen]
export const RealHL10: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const x0 = 190, x1 = 820, yb = 700, H = 380; const d = rp(t, b[1] - 0.3, Math.max(1, b[3] - b[1] + 0.3), EIO);
  const pts = Array.from({ length: 81 }, (_, i) => { const u = (i / 80) * d; const m = Math.pow(17, u); return [lerp(x0, x1, u), yb - ((m - 1) / 16) * H] as P; });
  const h = pts[80];
  return <><Svg>
    <line x1={x0 - 20} x2={x1 + 20} y1={yb} y2={yb} stroke={W(0.3)} strokeDasharray="4 8" opacity={rp(t, 0.1)} />
    <Glow d={path(pts)} c={POS} sw={3} e={d > 0 ? 1 : 0} />
    {d > 0 && <circle cx={h[0]} cy={h[1]} r={10} fill={POS} />}
    <Pill x={x0 + 150} y={yb + 80} s="public account" o={rp(t, b[1] - 0.1)} />
    <Pill x={Math.min(h[0], x1) - 60} y={h[1] - 56} s="+1,600%" bg={POS} size={30} o={rp(t, b[3] - 0.1)} />
    {t >= b[3] && <Rings x={h[0]} y={h[1]} t={t} at={b[3]} c={POS} R={200} n={2} />}
    <Ledger10 t={t} x={1080} y={260} w={640} o={rp(t, b[2] - 0.2)} />
    <Pill x={1400} y={850} s="every fill" o={rp(t, b[2] + 0.4)} />
    <OHMark x={500} y={210} h={84} o={rp(t, b[0], 0.5)} />
  </Svg><MaskLogo file="hyperliquid.png" x={1400} y={190} h={52} ar={1114 / 225} o={rp(t, b[2] - 0.1, 0.6)} /></>;
};

// ═════════ chain · every trade on-chain, so you don't have to trust me: linked hex blocks (neutral), "verify" magnifier.  b = [onchain, trust]
export const Chain10: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const ch = rp(t, b[0] - 0.4, 0.7, EIO); const tr = rp(t, b[1] - 0.1, 0.5, EIO);
  const blocks = Array.from({ length: 9 }, (_, k) => 230 + k * 190 - ((t * 60) % 190));
  return <Svg>
    {blocks.map((x, k) => { const y = 470; const s = 60; const e = rp(t, 0.05 + k * 0.05, 0.3) * c01((x - 160) / 120) * c01((1780 - x) / 120);
      return <g key={k} opacity={e}>
        <path d={`M${x},${y - s} L${x + s},${y - s / 2} L${x + s},${y + s / 2} L${x},${y + s} L${x - s},${y + s / 2} L${x - s},${y - s / 2} Z`} fill={TEAL} fillOpacity={0.05 + 0.1 * ch} stroke={TEAL} strokeWidth={2.4} />
        <path d={`M${x - s},${y - s / 2} L${x},${y} L${x + s},${y - s / 2} M${x},${y} L${x},${y + s}`} fill="none" stroke={TEAL} strokeOpacity={0.55} strokeWidth={1.4} />
        {k < 8 && <line x1={x + s} x2={x + 190 - s} y1={y} y2={y} stroke={TEAL} strokeWidth={3} opacity={ch} />}
      </g>; })}
    <Pill x={960} y={230} s="every trade" size={34} o={rp(t, 0.1)} />
    <Pill x={960} y={680} s="on-chain" bg={TEAL} size={38} o={ch} />
    <g opacity={tr}><circle cx={1390} cy={420} r={110} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
      <line x1={1468} y1={498} x2={1560} y2={590} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
      <Pill x={960} y={800} s="no trust needed" size={32} /></g>
  </Svg>;
};

// ═════════ promise · past results aren't a promise: a smooth past arc meets "now", then a widening cone of dashed futures (geometry only).
export const NoPromise10: React.FC<{ t: number }> = ({ t }) => {
  const xn = 1040, yn = 470; const d = rp(t, 0, 0.7, EIO); const fan = rp(t, 0.4, 0.9, EIO);
  const past = Array.from({ length: 61 }, (_, i) => { const u = i / 60; return [lerp(260, xn, u), yn + 240 * (1 - u) * (1 - u)] as P; });
  return <Svg>
    <line x1={xn} x2={xn} y1={170} y2={800} stroke={W(0.4)} strokeDasharray="4 8" />
    <Lb x={xn} y={850} s="now" size={30} c="#fff" />
    {[-3, -2, -1, 0, 1, 2, 3].map((k) => { const pts = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [xn + u * 620, yn - k * 95 * Math.sqrt(u) * fan] as P; });
      return <g key={k} opacity={0.75 * fan}>{dr(path(pts), fan, k === 0 ? W(0.6) : W(0.4), 2, { strokeDasharray: "6 8" })}</g>; })}
    <Glow d={path(past)} c={POS} sw={3} e={d} />
    <circle cx={xn} cy={yn} r={9} fill={POS} opacity={d} />
    <Pill x={960} y={150} s="past results aren't a promise" size={34} o={rp(t, 0.2)} />
  </Svg>;
};

// ═════════ part2 · "Part 2" then ten log-spaced rings expand and "10×" lands on "ten"; "further".  b = [ten, further]
export const Part2Ten: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const e = rp(t, b[0] - 0.1, 1.0, EIO); const p2 = 1 - rp(t, b[0] - 0.2, 0.3);
  return <Svg>
    <circle cx={cx} cy={cy} r={36} fill="none" stroke={POS} strokeWidth={3} />
    {Array.from({ length: 10 }, (_, k) => { const r = 36 + (k + 1) * 36 * e; return e > 0 ? <circle key={k} cx={cx} cy={cy} r={r} fill="none" stroke={k === 9 ? GOLD : W(0.18 + k * 0.03)} strokeWidth={k === 9 ? 3 : 1.4} strokeDasharray={k % 2 ? "2 8" : undefined} /> : null; })}
    <TickRing x={cx} y={cy} r={200 + 200 * e} t={t} n={100} major={10} c={W(0.35)} />
    <circle cx={cx} cy={cy} r={170} fill="rgba(4,9,13,0.7)" />
    <Big x={cx} y={cy + 50} s="Part 2" size={120} o={p2 * rp(t, 0, 0.3)} />
    <g transform={`translate(${cx},${cy}) scale(${t >= b[0] ? 0.9 + 0.1 * slam(t, b[0]) : 1}) translate(${-cx},${-cy})`}><Big x={cx} y={cy + 55} s="10×" size={160} o={rp(t, b[0] - 0.05, 0.3)} /></g>
    <Pill x={cx} y={130} s="Part 2" size={32} o={1 - p2} />
    <Pill x={cx} y={cy + 260} s="further" bg={GOLD} size={34} o={rp(t, b[1] - 0.1)} />
  </Svg>;
};

// speech ring with a tail (the subscriber's message)
const Bubble: React.FC<{ x: number; y: number; r: number; e: number; c?: string }> = ({ x, y, r, e, c = "#fff" }) =>
  <g opacity={c01(e * 2)}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={2.4} pathLength={1} strokeDasharray={`${e} 1`} transform={`rotate(110 ${x} ${y})`} />
    <path d={`M${x - r * 0.55},${y + r * 0.82} L${x - r * 0.9},${y + r * 1.25} L${x - r * 0.2},${y + r * 0.98}`} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={2.4} strokeLinejoin="round" opacity={c01(e * 2 - 1)} />
  </g>;
const winArc = (x: number, y: number, r: number, f: number, e: number) => { const a0 = -Math.PI / 2, a1 = a0 + f * Math.PI * 2 * e;
  const A = (s: number, en: number) => `M${x + Math.cos(s) * r},${y + Math.sin(s) * r} A${r},${r} 0 ${en - s > Math.PI ? 1 : 0} 1 ${x + Math.cos(en) * r},${y + Math.sin(en) * r}`;
  return <g>{e > 0 && <path d={A(a0, a1)} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" />}
    {e >= 1 && <path d={A(a0 + f * Math.PI * 2 + 0.06, a0 + Math.PI * 2 - 0.04)} fill="none" stroke={NEG} strokeWidth={10} strokeLinecap="round" />}</g>; };

// ═════════ sub · a subscriber sent me a strategy that wins 90% of the time: speech ring, 90% arc lands on "ninety".  b = [subscriber, ninety, time]
export const Sub90: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const W90 = SRC.part2.winPct; const v = Math.round(count(t, b[1] - 0.25, 0.25, W90)); const ar = rp(t, b[1] - 0.25, 0.5, EIO);
  return <Svg>
    <Bubble x={960} y={440} r={250} e={rp(t, 0, 0.8, EIO)} />
    <circle cx={960} cy={440} r={200} fill="none" stroke={W(0.15)} strokeDasharray="2 8" />
    {winArc(960, 440, 200, W90 / 100, ar)}
    <Big x={960} y={500} s={`${v}%`} size={170} c={POS} o={rp(t, b[1] - 0.3, 0.2)} />
    {t >= b[1] && <Rings x={960} y={440} t={t} at={b[1]} c={POS} R={380} n={3} />}
    <Pill x={960} y={120} s="a subscriber's strategy" size={32} o={rp(t, b[0] - 0.1, 0.3)} />
    <Pill x={960} y={820} s="win rate" bg={POS} size={36} o={rp(t, b[2] - 0.4, 0.3)} />
  </Svg>;
};

// ═════════ thank · "His words: thank me later": the bubble shrinks left, a small pill lands with a wink ring.  b = [thank]
export const ThankLater: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const m = rp(t, 0, 0.6, EIO); const x = lerp(960, 640, m), r = lerp(250, 190, m), W90 = SRC.part2.winPct;
  return <Svg>
    <Bubble x={x} y={440} r={r} e={1} />
    {winArc(x, 440, r - 40, W90 / 100, 1)}
    <Big x={x} y={490} s={`${W90}%`} size={lerp(170, 130, m)} c={POS} />
    <g opacity={rp(t, b[0] - 0.1, 0.3)} transform={`translate(1290,440) rotate(${-4 + 4 * rp(t, b[0], 0.4)})`}>
      <rect x={-260} y={-70} width={520} height={140} rx={70} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeWidth={2.4} />
      <Lb x={0} y={14} s={'"thank me later"'} size={44} c={GOLD} /></g>
    {t >= b[0] && <Rings x={1290} y={440} t={t} at={b[0]} c={GOLD} R={320} n={2} />}
  </Svg>;
};

// ═════════ test · tested on 2.4 million candles: a lattice of identical thin candle glyphs fills; "2.4 million" counts and lands on "million".
//   b = [two, million, candles]
export const Candles24: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cols = 44, rows = 14, x0 = 150, y0 = 170, dx = 37, dy = 50; const fill = rp(t, 0.05, b[1] + 0.2, (x) => x);
  const v = count(t, b[0], b[1] - b[0], 2.4); const landed = t >= b[1];
  return <Svg>
    {Array.from({ length: rows }, (_, j) => Array.from({ length: cols }, (_, i) => { const on = (i + j * 0.6) / (cols + rows * 0.6) <= fill; if (!on) return null; const x = x0 + i * dx, y = y0 + j * dy;
      return <g key={`${i}-${j}`} opacity={0.5}><line x1={x} x2={x} y1={y - 18} y2={y + 18} stroke={W(0.6)} strokeWidth={1} /><rect x={x - 5} y={y - 9} width={10} height={18} rx={1.5} fill="none" stroke={W(0.75)} strokeWidth={1.2} /></g>; }))}
    <rect x={560} y={330} width={800} height={260} rx={40} fill="rgba(4,9,13,0.85)" stroke={landed ? POS : W(0.2)} strokeOpacity={0.6} />
    <g transform={`translate(960,450) scale(${landed ? 0.9 + 0.1 * slam(t, b[1]) : 1}) translate(-960,-450)`}>
      <Big x={960} y={490} s={`${v.toFixed(1)} million`} size={110} c={landed ? POS : "#fff"} o={rp(t, b[0] - 0.1, 0.2)} /></g>
    <Lb x={960} y={555} s="candles" size={36} c={W(0.85)} o={rp(t, b[2] - 0.1, 0.3)} />
    <Pill x={960} y={880} s="tested" size={30} o={rp(t, 0.05, 0.3)} />
  </Svg>;
};

// ═════════ q · "Is 90% a skill, or just geometry?": a big "?" between a small mint target arm and a long coral stop arm (schematic, unlabelled).
//   b = [ninety, skill, geometry]
export const SkillOrGeo: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const g = rp(t, b[2] - 0.2, 0.6, EIO); const bx = 1450, by = 440;
  return <Svg>
    <QMark t={t} x={960} y={420} size={260} at={0} fs={false} />
    <Pill x={960} y={120} s={`${SRC.part2.winPct}%`} bg={POS} size={34} o={rp(t, b[0] - 0.1, 0.3)} />
    <g opacity={rp(t, b[1] - 0.1, 0.3)}><circle cx={470} cy={440} r={120} fill="none" stroke={GOLD} strokeWidth={2.2} /><TickRing x={470} y={440} r={140} t={t} n={60} major={5} c={GOLD} />
      <Pill x={470} y={660} s="skill?" bg={GOLD} size={36} /></g>
    <g opacity={c01(g * 2)}>
      <line x1={bx - 160} x2={bx + 160} y1={by} y2={by} stroke={W(0.5)} strokeWidth={1.4} />
      <circle cx={bx} cy={by} r={9} fill="#fff" />
      <Glow d={`M${bx},${by} L${bx},${by - 70 * g}`} c={POS} sw={4} />
      <Glow d={`M${bx},${by} L${bx},${by + 350 * g}`} c={NEG} sw={4} />
      <line x1={bx - 30} x2={bx + 30} y1={by - 70 * g} y2={by - 70 * g} stroke={POS} strokeWidth={4} strokeLinecap="round" />
      <line x1={bx - 30} x2={bx + 30} y1={by + 350 * g} y2={by + 350 * g} stroke={NEG} strokeWidth={4} strokeLinecap="round" />
      <Pill x={bx} y={260} s="geometry?" bg={TEAL} size={36} /></g>
  </Svg>;
};
export { C, display };
