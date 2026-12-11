// DAYTRADE v1 · 04_graveyard — the eight deaths. Every strategy ring gets its coral cross ON ITS NAME (gap fill on "Just after the stop", power hour on "Minus").
// Printed numbers (SRC.grave only): ≈1M trades, +$0.50 edge vs $26 costs per trade (TO SCALE on one $ axis), 60% right, ≈$5 vs ≈$25 per trade (TO SCALE),
// +$122,990 past vs −$42,390 future (two TO-SCALE bars on the SplitYears exam; no curve). Glyphs (VWAP / gap / bands) are schematic, unlabelled, never price data.
// Convention in this file: every figure takes `t` = ACT-LOCAL seconds and absolute beat times (the act passes t + spec.at).
// Also exports small helpers reused by figs/05 and figs/06 (same agent).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, TickRing, count, rng, MoneyCount, Arena9, SplitYears, money, MINUS } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Pop, Halo, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
export { Pop, Halo, back, Rings, slam };

const G = SRC.grave; export const NAMES = G.names;
export const sc = (x: number, y: number, k: number) => `translate(${x},${y}) scale(${k}) translate(${-x},${-y})`;
export const slamK = (t: number, at: number, amt = 0.12) => { const s = slam(t, at); return s > 0 ? lerp(1, 1 + amt, (s - 1) / 1.2) : 1; };
/** short horizontal shake (px) after `at`. */
export const shk = (t: number, at: number, amp = 16, d = 0.45) => (t >= at && t < at + d ? Math.sin((t - at) * 70) * amp * (1 - (t - at) / d) : 0);

/** A rubber STAMP that slams in rotated (scale 2.2 → 1) with a halo. */
export const Stamp: React.FC<{ t: number; at: number; x: number; y: number; s: string; c?: string; size?: number; rot?: number }> = ({ t, at, x, y, s, c = NEG, size = 64, rot = -8 }) => {
  if (t < at) return null; const e = rp(t, at, 0.28, EIO); const w = s.length * size * 0.66 + size * 1.2, h = size * 1.6;
  return <g>
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${lerp(2.2, 1, e)})`} opacity={c01(e * 2.5)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="rgba(4,9,13,0.78)" stroke={c} strokeWidth={5} />
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={6} fill="none" stroke={c} strokeOpacity={0.45} strokeWidth={1.6} />
      <text y={size * 0.36} textAnchor="middle" fill={c} fontFamily={display} fontWeight={600} fontSize={size} letterSpacing="0.12em">{s}</text>
    </g>
    <Halo x={x} y={y} t={t} at={at + 0.2} c={c} r0={w * 0.45} R={160} />
  </g>;
};

/** Glass crack radiating from (x,y), drawn in 0.25 s from `at`. */
export const Crack: React.FC<{ t: number; at: number; x: number; y: number; R?: number; c?: string; seed?: number }> = ({ t, at, x, y, R = 260, c = NEG, seed = 7 }) => {
  if (t < at) return null; const e = rp(t, at, 0.25, EZ); const r = rng(seed);
  const lines = Array.from({ length: 11 }, (_, k) => { const a0 = (k / 11) * Math.PI * 2 + r() * 0.4; let px = x, py = y; const pts: string[] = [`M${x},${y}`];
    const L = R * (0.55 + r() * 0.6); for (let j = 1; j <= 4; j++) { const a = a0 + (r() - 0.5) * 0.5; px = x + Math.cos(a) * L * j / 4; py = y + Math.sin(a) * L * j / 4; pts.push(`L${px.toFixed(1)},${py.toFixed(1)}`); } return pts.join(" "); });
  return <g>{lines.map((d, k) => <path key={k} d={d} fill="none" stroke={k % 3 ? W(0.7) : c} strokeWidth={k % 3 ? 1.4 : 2.4} pathLength={1} strokeDasharray={`${e} 1`} />)}
    <circle cx={x} cy={y} r={10 * e} fill={c} /></g>;
};

/** Sparkles (4-point stars) around (x,y) from `at`. */
export const Sparks: React.FC<{ t: number; at: number; x: number; y: number; R?: number; c?: string; n?: number }> = ({ t, at, x, y, R = 160, c = POS, n = 8 }) => {
  if (t < at) return null; return <g>{Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2 + 0.3; const ph = c01((t - at - k * 0.05) / 0.9); if (ph <= 0 || ph >= 1) return null;
    const px = x + Math.cos(a) * R * (0.5 + ph * 0.6), py = y + Math.sin(a) * R * (0.5 + ph * 0.6); const s = 14 * Math.sin(ph * Math.PI);
    return <path key={k} d={`M${px},${py - s} L${px + s * 0.25},${py - s * 0.25} L${px + s},${py} L${px + s * 0.25},${py + s * 0.25} L${px},${py + s} L${px - s * 0.25},${py + s * 0.25} L${px - s},${py} L${px - s * 0.25},${py - s * 0.25} Z`} fill={c} />; })}</g>;
};

/** HORIZONTAL BAR to scale: from x0, length = v·k px (grows over 0.8 s from `at`), value text after the end (`val`), label above the start. */
export const HBar: React.FC<{ t: number; x0: number; y: number; v: number; k: number; at: number; c: string; val: string; lab?: string; size?: number; h?: number; hit?: boolean }> =
  ({ t, x0, y, v, k, at, c, val, lab, size = 64, h = 56, hit }) => {
  const g = rp(t, at, 0.8, EZ); if (t < at - 0.3) return null; const L = Math.max(2, v * k * g);
  return <g opacity={rp(t, at - 0.3, 0.3)}>
    {lab && <Lb x={x0} y={y - h / 2 - 18} s={lab} size={32} a="start" c={W(0.85)} />}
    <rect x={x0} y={y - h / 2} width={L} height={h} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={2.4} />
    <rect x={x0} y={y - h / 2} width={L} height={h} fill="none" stroke={c} strokeOpacity={0.15} strokeWidth={12} />
    <text x={x0 + L + 24} y={y + size * 0.36} fill={c} fontFamily={display} fontSize={size} fontWeight={300} opacity={rp(t, at + 0.2, 0.4)} style={{ fontVariantNumeric: "tabular-nums" }}>{val}</text>
    {hit && t >= at + 0.75 && <Halo x={x0 + L} y={y} t={t} at={at + 0.75} c={c} r0={30} R={120} />}
  </g>;
};

/** The graveyard TALLY: the nine strategies as nine small rings in a row (no names); ring i gets its coral cross at dead[i]; ring 8 (the rectangle) never dies. */
export const Tally: React.FC<{ t: number; dead: (number | undefined)[]; x?: number; y?: number; hl?: number; winAt?: number; o?: number }> = ({ t, dead, x = 960, y = 78, hl, winAt, o = 1 }) => <g opacity={o}>
  {NAMES.map((n, i) => { const cx = x + (i - 4) * 62; const dt = dead[i]; const dd = dt === undefined ? 0 : rp(t, dt, 0.35, EIO); const w = winAt !== undefined && i === 8 ? rp(t, winAt, 0.5) : 0;
    const col = w > 0 ? POS : dd > 0 ? NEG : "#fff"; const big = hl === i ? 1.35 : 1;
    return <g key={n} transform={`translate(${cx},${y}) scale(${big})`} opacity={1 - 0.45 * dd}>
      <circle r={19} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={hl === i || w > 0 ? 2.6 : 1.6} />
      {dd > 0 && <g stroke={NEG} strokeWidth={2.6} strokeLinecap="round"><line x1={-9 * dd} y1={-9 * dd} x2={9 * dd} y2={9 * dd} /><line x1={9 * dd} y1={-9 * dd} x2={-9 * dd} y2={9 * dd} /></g>}
      {dt !== undefined && t >= dt && t < dt + 0.8 && <circle r={19 + (t - dt) * 60} fill="none" stroke={NEG} strokeOpacity={0.7 * (1 - (t - dt) / 0.8)} strokeWidth={2} />}
    </g>; })}
</g>;

/** The strategy HEADER: one arena ring (same style as Arena9) + its name ≥ 40 px; coral cross lands at `die`; pops in at `at`. */
export const Head: React.FC<{ t: number; at: number; x: number; y: number; name: string; die?: number; r?: number; size?: number; below?: boolean }> = ({ t, at, x, y, name, die, r = 58, size = 46, below }) => {
  const s = back(t, at, 0.45); if (s <= 0) return null; const dd = die === undefined ? 0 : rp(t, die, 0.4, EIO); const col = dd > 0 ? NEG : "#fff";
  return <g>
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={r} fill="rgba(4,9,13,0.55)" stroke={col} strokeWidth={2.6} />
      <circle r={r * 0.62} fill="none" stroke={col} strokeOpacity={0.4} strokeWidth={1.2} strokeDasharray="3 5" transform={`rotate(${t * 24})`} />
      {dd > 0 && <g stroke={NEG} strokeWidth={4} strokeLinecap="round"><line x1={-r * 0.5 * dd} y1={-r * 0.5 * dd} x2={r * 0.5 * dd} y2={r * 0.5 * dd} /><line x1={r * 0.5 * dd} y1={-r * 0.5 * dd} x2={-r * 0.5 * dd} y2={r * 0.5 * dd} /></g>}
    </g>
    {die !== undefined && <Rings x={x} y={y} t={t} at={die} c={NEG} R={160} n={2} />}
    <Lb x={below ? x : x + r + 26} y={below ? y + r + size + 10 : y + size * 0.36} s={name} size={size} a={below ? "middle" : "start"} c={dd > 0 ? W(0.55) : "#fff"} o={c01(s)} />
    {dd > 0 && !below && <line x1={x + r + 22} x2={x + r + 22 + (name.length * size * 0.52 + 10) * dd} y1={y + size * 0.36 - size * 0.32} y2={y + size * 0.36 - size * 0.32} stroke={NEG} strokeOpacity={0.8} strokeWidth={3} />}
  </g>;
};

/** A thin price-tag glyph (hole + string) with a label inside. */
const PriceTag: React.FC<{ t: number; at: number; x: number; y: number; s: string; c?: string; rot?: number }> = ({ t, at, x, y, s, c = "#fff", rot = -6 }) => {
  const e = back(t, at, 0.45); if (e <= 0) return null; const w = 330, h = 120; const sw = Math.sin(t * 1.8 + x) * 2.5;
  return <g transform={`translate(${x},${y}) rotate(${rot + sw}) scale(${e})`}>
    <path d={`M${-w / 2},${-h / 2} H${w / 2 - 40} L${w / 2},0 L${w / 2 - 40},${h / 2} H${-w / 2} Z`} fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={2.4} />
    <circle cx={w / 2 - 44} cy={0} r={9} fill="none" stroke={c} strokeWidth={2} />
    <path d={`M${w / 2 - 44},0 C${w / 2 + 10},-40 ${w / 2 + 40},-70 ${w / 2 + 70},-60`} fill="none" stroke={W(0.4)} strokeWidth={1.4} />
    <text x={-20} y={14} textAnchor="middle" fill={c} fontFamily={display} fontSize={40}>{s}</text>
  </g>;
};

/** A trade stream: dots flowing left→right along a lane (decorative density, never a count). */
const Stream: React.FC<{ t: number; at: number; x1: number; x2: number; y: number; n?: number; c?: string }> = ({ t, at, x1, x2, y, n = 46, c = W(0.7) }) => {
  const e = rp(t, at, 0.6); if (e <= 0) return null;
  return <g opacity={e}>{Array.from({ length: n }, (_, k) => { const ph = ((t - at) * 0.35 + k / n) % 1; const yy = y + Math.sin(k * 2.3) * 34;
    return <circle key={k} cx={lerp(x1, x2, ph)} cy={yy} r={k % 7 ? 3.2 : 5} fill={k % 7 ? c : POS} opacity={Math.sin(ph * Math.PI)} />; })}</g>;
};

// ═════════ gy → mil · DRONE_DARK: the full arena (nine rings) settles under a dark pulse, "graveyard" pill; short: stopwatch "short eulogies";
// ema: EMA ring focused, cross lands on "crossover".  b = [graveyard, eulogies, ema, crossover]
export const G1Gate: React.FC<{ t: number; b: number[]; dead: (number | undefined)[] }> = ({ t, b, dead }) => {
  const [bGy, bEul, bEma] = b; const foc = t >= bEma ? 0 : undefined;
  return <Svg>
    {[0, 1, 2, 3].map((k) => { const ph = ((t * 0.35) + k / 4) % 1; return <circle key={k} cx={960} cy={470} r={80 + ph * 620} fill="none" stroke={NEG} strokeOpacity={0.16 * (1 - ph) * rp(t, 0, 1)} strokeWidth={2} />; })}
    <TickRing x={960} y={470} r={410} t={t} n={180} major={20} c={W(0.2)} spin={-3} e={rp(t, 0, 1.2, EIO)} />
    <Arena9 t={t} names={NAMES} on={NAMES.map((_, i) => 0.05 + i * 0.09)} dead={dead} focus={foc} />
    <Pop x={960} y={440} t={t} at={bGy}><Pill x={960} y={440} s="the graveyard" size={42} bg={NEG} /></Pop>
    {/* stopwatch: short eulogies */}
    {t >= bEul - 0.1 && <g opacity={rp(t, bEul - 0.1, 0.3) * (1 - rp(t, bEma, 0.4))}>
      <circle cx={960} cy={540} r={46} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.4} />
      <line x1={960} y1={540} x2={960 + Math.sin((t - bEul) * 9) * 34} y2={540 - Math.cos((t - bEul) * 9) * 34} stroke={NEG} strokeWidth={3} strokeLinecap="round" />
      <rect x={950} y={480} width={20} height={12} rx={3} fill="#fff" />
      <Pill x={960} y={630} s="short eulogies" size={32} />
    </g>}
    {t >= bEma && <Rings x={960} y={140} t={t} at={bEma} c="#fff" R={160} n={2} />}
  </Svg>;
};

// ═════════ mil → rsi · EMA crossover. ≈1M trades (stream), +$0.50 edge (tiny mint bar) vs cst CASH_REGISTER $26 costs (coral bar, TO SCALE, same axis),
// inv "killed?" struck, inv2 STAMP "INVOICED".  b = [mil, edge, cst, inv(killed), inv2]
export const G2Ema: React.FC<{ t: number; b: number[]; dead: (number | undefined)[] }> = ({ t, b, dead }) => {
  const [bMil, bEdge, bCst, bKill, bInv] = b; const X0 = 220, K = 52; const sx = shk(t, bCst + 0.6, 14);
  return <Svg>
    <Tally t={t} dead={dead} hl={0} />
    <Head t={t} at={bMil - 0.3} x={170} y={200} name={NAMES[0]} die={dead[0]} />
    <Stream t={t} at={bMil} x1={880} x2={1800} y={250} />
    <Pop x={560} y={380} t={t} at={bMil}><Big x={560} y={420} s="≈1M" size={150} /></Pop>
    <Pop x={560} y={480} t={t} at={wtNear(bMil, 0.8)}><Pill x={560} y={482} s="trades" size={34} /></Pop>
    <g transform={`translate(${sx},0)`}>
      {/* $ axis */}
      <g opacity={rp(t, bEdge - 0.4, 0.5)}>
        <line x1={X0} x2={X0} y1={560} y2={820} stroke={W(0.6)} strokeWidth={2} />
        {[0, 10, 20].map((v) => <g key={v}><line x1={X0 + v * K} x2={X0 + v * K} y1={812} y2={830} stroke={W(0.5)} strokeWidth={1.6} /><Lb x={X0 + v * K} y={866} s={`$${v}`} size={28} c={W(0.55)} /></g>)}
        <line x1={X0} x2={X0 + 27 * K} y1={821} y2={821} stroke={W(0.35)} strokeWidth={1.4} />
      </g>
      <HBar t={t} x0={X0} y={630} v={G.ema.edge} k={K} at={bEdge} c={POS} val={`+$${G.ema.edge.toFixed(2)}`} lab="edge per trade" hit />
      <HBar t={t} x0={X0} y={750} v={G.ema.costs} k={K} at={bCst} c={NEG} val={`$${G.ema.costs}`} lab="costs per trade" size={72} hit />
      {t >= bCst + 0.75 && <Pulse x={X0 + G.ema.costs * K} y={750} t={t} at={bCst + 0.75} c={NEG} R={160} n={2} />}
    </g>
    {/* killed? → INVOICED */}
    <Pop x={1420} y={420} t={t} at={bKill}><Pill x={1420} y={420} s="killed?" size={40} /></Pop>
    {t >= bKill + 0.5 && <line x1={1330} x2={lerp(1330, 1510, rp(t, bKill + 0.5, 0.3))} y1={430} y2={410} stroke="#fff" strokeWidth={5} strokeLinecap="round" />}
    <Stamp t={t} at={bInv} x={1300} y={420} s="INVOICED" size={70} />
    {t >= bInv && <Link x1={1300} y1={470} x2={X0 + G.ema.costs * K - 40} y2={720} t={t} at={bInv + 0.2} d={0.4} c={NEG} bend={-0.1} />}
  </Svg>;
};
/** (internal) a beat slightly after `b` when no spoken word is available. */
const wtNear = (b: number, d: number) => b + d;

// ═════════ rsi → ict · RSI reversal. r60: 60% dial (60 of 100 ticks mint), rlost GLASS_CRACK "still lost money", rj price tag "right = free",
// rj2 "getting paid" tag + "sold separately".  b = [rsi, sixty, rlost, rj(free), rj2, separate]
export const G3Rsi: React.FC<{ t: number; b: number[]; dead: (number | undefined)[] }> = ({ t, b, dead }) => {
  const [bRsi, b60, bLost, bFree, bPaid, bSep] = b; const DX = 600, DY = 540, R = 200; const sx = shk(t, bLost, 18);
  const v = count(t, b60, 0.9, G.rsi.right); const lost = rp(t, bLost, 0.4);
  return <Svg>
    <Tally t={t} dead={dead} hl={1} />
    <Head t={t} at={bRsi - 0.2} x={170} y={200} name={NAMES[1]} die={dead[1]} />
    <g transform={`translate(${sx},0)`}>
      <TickRing x={DX} y={DY} r={R + 34} t={t} n={120} major={10} c={W(0.3)} spin={3} e={rp(t, bRsi, 0.8)} />
      {Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; const on = i < Math.round(v); const c = on ? POS : W(0.25);
        return <line key={i} x1={DX + Math.cos(a) * (R - 30)} y1={DY + Math.sin(a) * (R - 30)} x2={DX + Math.cos(a) * R} y2={DY + Math.sin(a) * R} stroke={c} strokeWidth={on ? 4 : 2} opacity={rp(t, bRsi + i * 0.006, 0.2) * (on ? 1 - 0.45 * lost : 1)} />; })}
      <Big x={DX} y={DY + 30} s={`${Math.round(v)}%`} size={124} c={lost > 0.5 ? W(0.75) : POS} o={rp(t, b60 - 0.1, 0.2)} />
      <Lb x={DX} y={DY + 90} s="right" size={34} c={W(0.8)} o={rp(t, b60, 0.3)} />
      <Crack t={t} at={bLost} x={DX + 60} y={DY - 70} R={300} />
    </g>
    <Pop x={DX} y={830} t={t} at={bLost}><Pill x={DX} y={830} s="still lost money" size={40} bg={NEG} /></Pop>
    <PriceTag t={t} at={bFree} x={1390} y={360} s="being right" />
    <Pop x={1390} y={470} t={t} at={bFree + 0.5}><Pill x={1390} y={470} s="free" size={40} bg={POS} /></Pop>
    <PriceTag t={t} at={bPaid} x={1390} y={640} s="getting paid" c={NEG} rot={5} />
    <Pop x={1390} y={760} t={t} at={bSep}><Pill x={1390} y={760} s="sold separately" size={40} bg={NEG} /></Pop>
    <Link x1={DX + R + 40} y1={DY - 80} x2={1190} y2={380} t={t} at={bFree} d={0.4} c={POS} bend={-0.1} />
    <Link x1={DX + R + 40} y1={DY + 60} x2={1190} y2={640} t={t} at={bPaid} d={0.4} c={NEG} bend={0.1} />
  </Svg>;
};

// ═════════ ict → vw · ICT Silver Bullet. five: ≈$5 in (mint), tf: ≈$25 to the broker (coral), TO SCALE; sub "strategy" struck; sub2 STAMP "SUBSCRIPTION" + a recurring ↻ ring.
//   b = [ict, five, tf, sub(strategy), sub2]
export const G4Ict: React.FC<{ t: number; b: number[]; dead: (number | undefined)[] }> = ({ t, b, dead }) => {
  const [bIct, bFive, bTf, bStrat, bSub] = b; const X0 = 260, K = 48; const ex = X0 + G.ict.broker * K;
  return <Svg>
    <Tally t={t} dead={dead} hl={2} />
    <Head t={t} at={bIct - 0.2} x={170} y={200} name={NAMES[2]} die={dead[2]} />
    <g opacity={rp(t, bFive - 0.3, 0.4)}>
      <line x1={X0} x2={X0} y1={420} y2={780} stroke={W(0.6)} strokeWidth={2} />
      {[0, 5, 10, 15, 20, 25].map((v) => <g key={v}><line x1={X0 + v * K} x2={X0 + v * K} y1={772} y2={790} stroke={W(0.45)} strokeWidth={1.6} /><Lb x={X0 + v * K} y={826} s={`$${v}`} size={28} c={W(0.5)} /></g>)}
      <line x1={X0} x2={ex} y1={781} y2={781} stroke={W(0.3)} strokeWidth={1.4} />
    </g>
    <HBar t={t} x0={X0} y={510} v={G.ict.make} k={K} at={bFive} c={POS} val={`≈$${G.ict.make}`} lab="you make, per trade" hit />
    <HBar t={t} x0={X0} y={680} v={G.ict.broker} k={K} at={bTf} c={NEG} val={`≈$${G.ict.broker}`} lab="the broker, per trade" size={72} hit />
    {/* subscription ↻ */}
    {t >= bSub && <g transform={`translate(${ex + 110},${680}) rotate(${(t - bSub) * 140})`} opacity={rp(t, bSub, 0.3)}>
      <path d="M0,-92 A92,92 0 1 1 -80,-46" fill="none" stroke={NEG} strokeWidth={3} strokeLinecap="round" />
      <path d="M-80,-46 l-4,-26 M-80,-46 l24,-8" stroke={NEG} strokeWidth={3} strokeLinecap="round" />
    </g>}
    <Pop x={1560} y={250} t={t} at={bStrat - 0.2}><Pill x={1560} y={250} s="strategy" size={42} /></Pop>
    {t >= bStrat + 0.3 && <line x1={1460} x2={lerp(1460, 1660, rp(t, bStrat + 0.3, 0.3))} y1={262} y2={240} stroke="#fff" strokeWidth={5} strokeLinecap="round" />}
    <Stamp t={t} at={bSub} x={1180} y={390} s="SUBSCRIPTION" size={62} rot={-6} />
  </Svg>;
};

// ═════════ vw → ph · three quick deaths in three columns: VWAP fade (bets on a reversal; the trend arrow never comes back) "no reversal" ·
// Gap fill (right ✓ "eventually" — gap3 TAPESTOP: the stop was hit first, the column sags, cross) · Bollinger bands "early" → "early = wrong" → "better excuse".
//   b = [vw, fade, vw2, gap, right, gap2, gap3, bb, bands, early, early2]
export const G5Quick: React.FC<{ t: number; b: number[]; dead: (number | undefined)[] }> = ({ t, b, dead }) => {
  const [bVw, bFade, bVw2, bGap, bRight, bGap2, bGap3, bBb, bBands, bEarly, bEarly2] = b; const xs = [370, 960, 1550];
  const col = (i: number, at: number) => rp(t, at - 0.2, 0.4);
  const sag = rp(t, bGap3, 0.6, EIO); const sagY = 40 * sag;
  return <Svg>
    <Tally t={t} dead={dead} hl={t < bGap ? 3 : t < bBb ? 5 : 6} />
    {/* column dividers */}
    {[665, 1255].map((x, k) => <line key={k} x1={x} x2={x} y1={180} y2={lerp(180, 820, rp(t, k ? bGap : bVw, 0.6))} stroke={W(0.14)} strokeWidth={1.2} strokeDasharray="3 8" />)}
    {/* VWAP fade */}
    <g opacity={col(0, bVw) * (t > bGap ? 0.55 : 1)}>
      <Head t={t} at={bVw - 0.1} x={xs[0]} y={240} name={NAMES[3]} die={dead[3]} below size={38} r={54} />
      <line x1={xs[0] - 230} x2={xs[0] + 230} y1={620} y2={620} stroke={W(0.6)} strokeWidth={2} strokeDasharray="10 8" />
      <Lb x={xs[0] - 230} y={665} s="VWAP" size={28} a="start" c={W(0.6)} />
      {(() => { const e = rp(t, bVw + 0.3, 1.4, EIO); return <g><line x1={xs[0] - 200} y1={640} x2={lerp(xs[0] - 200, xs[0] + 210, e)} y2={lerp(640, 430, e)} stroke={POS} strokeWidth={3.4} strokeLinecap="round" /><circle cx={lerp(xs[0] - 200, xs[0] + 210, e)} cy={lerp(640, 430, e)} r={7} fill={POS} /></g>; })()}
      {(() => { const e = rp(t, bFade + 0.2, 0.7, EZ); const fz = rp(t, bVw2, 0.5); return e > 0 && <path d={`M${xs[0] + 40},${520} Q${xs[0] + 140},${520} ${xs[0] + 130},${600}`} fill="none" stroke={fz > 0.5 ? NEG : "#fff"} strokeWidth={2.6} strokeDasharray="8 7" pathLength={1} opacity={1 - 0.5 * fz} />; })()}
      <Pop x={xs[0]} y={770} t={t} at={bVw2}><Pill x={xs[0]} y={770} s="no reversal" size={36} bg={NEG} /></Pop>
    </g>
    {/* Gap fill */}
    <g opacity={col(1, bGap) * (t > bBb ? 0.55 : 1)} transform={`translate(0,${sagY})`}>
      <Head t={t} at={bGap - 0.1} x={xs[1]} y={240 - sagY} name={NAMES[5]} die={dead[5]} below size={38} r={54} />
      <line x1={xs[1] - 210} x2={xs[1] - 30} y1={460} y2={460} stroke={W(0.6)} strokeWidth={2.2} />
      <line x1={xs[1] - 10} x2={xs[1] + 210} y1={600} y2={600} stroke={W(0.6)} strokeWidth={2.2} />
      <rect x={xs[1] - 30} y={460} width={20} height={140} fill="#fff" fillOpacity={0.08} stroke={W(0.3)} strokeDasharray="4 5" />
      <Lb x={xs[1] - 120} y={440} s="gap" size={28} c={W(0.6)} />
      {(() => { const e = rp(t, bRight - 0.3, 1.2, EIO); return <path d={`M${xs[1] + 160},600 Q${xs[1] + 90},${520} ${xs[1] + 10},460`} fill="none" stroke={sag > 0.3 ? W(0.4) : POS} strokeWidth={3} pathLength={1} strokeDasharray={`${e} 1`} strokeLinecap="round" />; })()}
      {t >= bRight && <g transform={sc(xs[1] + 150, 460, back(t, bRight, 0.4))} opacity={1 - 0.6 * sag}><circle cx={xs[1] + 150} cy={460} r={24} fill={POS} /><path d={`M${xs[1] + 139},461 l8,8 l14,-16`} fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" /></g>}
      {t >= bGap2 && <g opacity={rp(t, bGap2, 0.3) * (1 - sag)}><circle cx={xs[1] - 130} cy={560} r={34} fill="none" stroke="#fff" strokeWidth={2} />
        <line x1={xs[1] - 130} y1={560} x2={xs[1] - 130 + Math.sin((t - bGap2) * 7) * 26} y2={560 - Math.cos((t - bGap2) * 7) * 26} stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
        <Lb x={xs[1] - 130} y={630} s="eventually" size={28} c={W(0.75)} /></g>}
      {t >= bGap3 && <g><line x1={xs[1] - 10} x2={lerp(xs[1] - 10, xs[1] + 210, rp(t, bGap3, 0.25))} y1={690} y2={690} stroke={NEG} strokeWidth={3} />
        <Lb x={xs[1] + 210} y={730} s="stop" size={28} a="end" c={NEG} o={rp(t, bGap3 + 0.2, 0.3)} /></g>}
      <Pop x={xs[1]} y={770} t={t} at={bGap3}><Pill x={xs[1]} y={760} s="after the stop" size={36} bg={NEG} /></Pop>
    </g>
    {/* Bollinger bands */}
    <g opacity={col(2, bBb)}>
      <Head t={t} at={bBb - 0.1} x={xs[2]} y={240} name={NAMES[6]} die={dead[6]} below size={38} r={54} />
      {[-1, 0, 1].map((k) => { const d = Array.from({ length: 41 }, (_, i) => { const u = i / 40; const x = xs[2] - 220 + u * 440; const w = 70 + 26 * Math.sin(u * 5 + 0.6); return `${i ? "L" : "M"}${x.toFixed(1)},${(560 + k * w + Math.sin(u * 3.2) * 18).toFixed(1)}`; }).join(" ");
        return <path key={k} d={d} fill="none" stroke={k ? W(0.55) : W(0.3)} strokeWidth={k ? 2 : 1.4} strokeDasharray={k ? undefined : "6 6"} pathLength={1} />; })}
      {(() => { const e = rp(t, bBands, 0.6, EZ); const wr = rp(t, bEarly, 0.4); const c = wr > 0.5 ? NEG : "#fff"; return e > 0 && <g><line x1={xs[2] + 20} y1={480} x2={lerp(xs[2] + 20, xs[2] + 60, e)} y2={lerp(480, 560, e)} stroke={c} strokeWidth={3} strokeLinecap="round" />
        <circle cx={xs[2] + 20} cy={480} r={9} fill={c} /><circle cx={xs[2] + 20} cy={480} r={9 + 26 * e} fill="none" stroke={c} strokeOpacity={0.5 * (1 - e)} strokeWidth={2} /></g>; })()}
      <Pop x={xs[2]} y={700} t={t} at={bBands}><Pill x={xs[2]} y={700} s="early" size={36} /></Pop>
      <Pop x={xs[2]} y={770} t={t} at={bEarly}><Pill x={xs[2]} y={770} s="early = wrong" size={36} bg={NEG} /></Pop>
      <Pop x={xs[2]} y={840} t={t} at={bEarly2}><Pill x={xs[2]} y={840} s="+ a better excuse" size={32} /></Pop>
    </g>
  </Svg>;
};

// ═════════ ph → which · Power hour. pretty: sparkles + "prettiest of the nine"; past RISER + ROLL 1.6 s "+$122,990" (white bar, past half);
// met: GOLD half lights "future"; loss CRASH "−$42,390" (coral bar down, TO SCALE with the past bar, shake); course: the past bar framed as a course cover; course2 "SOLD".
//   b = [ph, pretty, past, past2, met, loss, course, course2]
export const G6Power: React.FC<{ t: number; b: number[]; dead: (number | undefined)[] }> = ({ t, b, dead }) => {
  const [bPh, bPretty, bPast, bPast2, bMet, bLoss, bCourse, bSold] = b; const SX = 300, SW = 1400, X = (k: number) => SX + (k / 7) * SW;
  const Z = 470, KK = 250 / G.power.past; const hp = G.power.past * KK * rp(t, bPast, 1.6, EIO); const hf = Math.abs(G.power.future) * KK * rp(t, bLoss, 0.5, EZ);
  const sx = shk(t, bLoss, 20, 0.6); const xp = X(2), xf = X(5.5); const fr = rp(t, bCourse, 0.7, EIO);
  const riser = t < bPast ? rp(t, bPast - 1.0, 1.0) : 0;
  return <Svg>
    <Tally t={t} dead={dead} hl={7} x={1420} />
    <Head t={t} at={bPh - 0.1} x={140} y={300} name="Power hour" die={dead[7]} below size={36} r={54} />
    <Sparks t={t} at={bPretty} x={140} y={300} R={150} c="#fff" n={10} />
    <Pop x={140} y={470} t={t} at={bPretty}><Pill x={150} y={470} s="prettiest of 9" size={30} /></Pop>
    <g transform={`translate(${sx},0)`}>
      <SplitYears t={t} x={SX} y={770} w={SW} at={bPh} l={bPast2} r={bMet} labL="past" labR="future" />
      <line x1={SX} x2={lerp(SX, SX + SW, rp(t, bPh + 0.2, 0.8))} y1={Z} y2={Z} stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="6 8" />
      <Lb x={SX + SW + 14} y={Z + 10} s="$0" size={28} a="start" c={W(0.5)} o={rp(t, bPh + 0.6, 0.4)} />
      {/* riser glow on the past slot */}
      {riser > 0 && [0, 1, 2].map((k) => <circle key={k} cx={xp} cy={Z} r={lerp(220, 20, (riser + k / 3) % 1)} fill="none" stroke="#fff" strokeOpacity={0.4 * riser} strokeWidth={2} />)}
      {t >= bPast && <g>
        <rect x={xp - 80} y={Z - hp} width={160} height={hp} fill="#fff" fillOpacity={0.14} stroke="#fff" strokeWidth={2.4} />
        <rect x={xp - 80} y={Z - hp} width={160} height={hp} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={12} />
        <MoneyCount t={t} x={xp} y={Z - 270} v={G.power.past} at={bPast} d={1.6} size={92} c="#fff" />
        {t >= bPast + 1.6 && <Halo x={xp} y={Z - 300} t={t} at={bPast + 1.6} c="#fff" r0={170} R={140} />}
      </g>}
      {t >= bMet && <g><line x1={X(4)} x2={X(4)} y1={Z - 300} y2={Z + 300} stroke={GOLD} strokeWidth={2.6} strokeDasharray="8 7" opacity={rp(t, bMet, 0.3)} />
        <Rings x={X(4)} y={Z} t={t} at={bMet} c={GOLD} R={300} n={3} /></g>}
      {t >= bLoss && <g>
        <rect x={xf - 80} y={Z} width={160} height={hf} fill={NEG} fillOpacity={0.24} stroke={NEG} strokeWidth={2.6} />
        <rect x={xf - 80} y={Z} width={160} height={hf} fill="none" stroke={NEG} strokeOpacity={0.15} strokeWidth={12} />
        <g transform={sc(xf, Z + 180, slamK(t, bLoss, 0.18))}><text x={xf} y={Z + 200} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={92} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{money(G.power.future)}</text></g>
        <Crack t={t} at={bLoss} x={xf} y={Z + 40} R={240} />
        <Rings x={xf} y={Z + 60} t={t} at={bLoss} c={NEG} R={360} n={3} />
      </g>}
    </g>
    {/* the course cover */}
    {fr > 0 && <g opacity={fr}>
      <rect x={xp - 260} y={lerp(Z - 400, Z - 390, fr)} width={520} height={lerp(380, 440, fr)} rx={14} fill="none" stroke={W(0.85)} strokeWidth={3} pathLength={1} strokeDasharray={`${fr} 1`} />
      <Lb x={xp} y={Z - 350} s="TRADING COURSE" size={30} c="#fff" o={rp(t, bCourse + 0.4, 0.3)} />
    </g>}
    <Stamp t={t} at={bSold} x={xp + 210} y={Z - 60} s="SOLD" size={56} rot={10} />
  </Svg>;
};

// ═════════ which → end · the full arena: eight crossed, ONE ring (the rectangle) still standing; it lights mint on "walked"; "?" in the centre.
export const G7Which: React.FC<{ t: number; b: number[]; dead: (number | undefined)[] }> = ({ t, b, dead }) => {
  const [bWhich, bWalk] = b;
  return <Svg>
    <TickRing x={960} y={470} r={410} t={t} n={180} major={20} c={W(0.2)} spin={-3} />
    <Arena9 t={t} names={NAMES} on={NAMES.map(() => bWhich - 0.5)} dead={dead} win={8} winAt={bWalk} />
    <QMark t={t} x={960} y={470} size={240} at={bWhich + 0.1} fs={false} />
  </Svg>;
};
