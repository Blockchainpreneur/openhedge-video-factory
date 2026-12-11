// HFT v1 · 01_cold — the impossible question. A 24-h ring "4 Aug 2026" with the mint StepPair window inside and a daily comb lighting;
// 2.54 → 0.60 bps bar shrinking ("about 4×") + a night arc; the untouched trade ("same rule"); Hong Kong → Tokyo LagArc "2,879 km";
// 190,530,063 + 300,756,402 stacking → "almost 500 million" (Bitcoin logo); a thin laptop + a mint packet "?"; loop: "?" inside the window.
// Also exports helpers reused by figs/02 and figs/03 (pop, arcD, circD, Clock24, Laptop, lemni, Check).
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, count, fmtN, TickRing, Pulse, StepPair, LagArc, W, rp, lerp, c01, EZ, EIO, LILAC, GOLD, POS, NEG, C } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import type { Spec } from "../acts";

/** scale factor for a landing hit (1.14 → 1). */
export const pop = (t: number, at: number) => (t >= at ? 0.88 + 0.12 * slam(t, at) : 1);
/** clockwise arc, angles in degrees (0 = 12 o'clock). Span must be < 360. */
export const arcD = (x: number, y: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => [x + Math.sin((a * Math.PI) / 180) * r, y - Math.cos((a * Math.PI) / 180) * r];
  const [x0, y0] = p(a0), [x1, y1] = p(a1); const large = a1 - a0 > 180 ? 1 : 0;
  return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
};
/** full circle as a path (draw-on friendly). */
export const circD = (x: number, y: number, r: number) => `M${x},${y - r} A${r},${r} 0 1 1 ${x - 0.01},${y - r}`;
/** 24-hour clock ring: 96 ticks (hour = major) + 00/06/12/18 labels. */
export const Clock24: React.FC<{ x: number; y: number; r: number; t: number; e?: number; o?: number; labels?: boolean; c?: string }> = ({ x, y, r, t, e = 1, o = 1, labels = true, c = W(0.45) }) =>
  <g opacity={o}>
    <TickRing x={x} y={y} r={r} t={t} n={96} major={4} spin={0} c={c} e={e} />
    {labels && ["00", "06", "12", "18"].map((s, i) => { const a = (i * Math.PI) / 2; return <Lb key={s} x={x + Math.sin(a) * (r - 40)} y={y - Math.cos(a) * (r - 40) + 9} s={s} size={28} c={W(0.5 * c01(e * 2 - 1))} />; })}
  </g>;
/** The trade tape: a band of tiny trade ticks (Binance GOLD / OKX white, shape only) flowing right→left at the bottom of every beat.
 *  T = ACT-local seconds (spec.at + t) so consecutive specs line up and the tape never jumps during a crossfade. */
const TAPE = (() => { let s = 501; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length: 170 }, () => ({ u: R(), h: 6 + R() * 20, g: R() < 0.45, p: R() })); })();
export const Tape: React.FC<{ T: number; y?: number; o?: number }> = ({ T, y = 878, o = 0.42 }) => <Svg>
  {TAPE.map((k, i) => { const x = 80 + ((((k.u * 1760 - T * (70 + 40 * k.p)) % 1760) + 1760) % 1760); const edge = c01(Math.min(x - 80, 1840 - x) / 160);
    return <line key={i} x1={x} x2={x} y1={y - k.h / 2} y2={y + k.h / 2} stroke={k.g ? "#E9C77B" : "#fff"} strokeOpacity={o * edge * (0.45 + 0.55 * Math.abs(Math.sin(T * 1.7 + k.p * 9)))} strokeWidth={1.5} />; })}
</Svg>;
/** Adds the trade tape under every spec of an act (act-local time keeps it continuous across crossfades). */
export const taped = (specs: Spec[]): Spec[] => specs.map((s) => ({ ...s, el: (t: number) => <>{s.el(t)}<Tape T={t + s.at} /></> }));
/** Animated link between two elements: a dashed curve that draws from (x0,y0) to (x1,y1) at `at`, then carries flowing dots (data hand-off). */
export const Link: React.FC<{ t: number; at: number; x0: number; y0: number; x1: number; y1: number; c?: string; bend?: number; n?: number; o?: number }> = ({ t, at, x0, y0, x1, y1, c = W(0.7), bend = 0.18, n = 3, o = 1 }) => {
  const e = rp(t, at, 0.55, EIO); if (e <= 0) return null; const mx = (x0 + x1) / 2 - (y1 - y0) * bend, my = (y0 + y1) / 2 + (x1 - x0) * bend;
  const q = (u: number) => [(1 - u) ** 2 * x0 + 2 * (1 - u) * u * mx + u * u * x1, (1 - u) ** 2 * y0 + 2 * (1 - u) * u * my + u * u * y1];
  return <g opacity={o}>
    <path d={`M${x0},${y0} Q${mx},${my} ${x1},${y1}`} fill="none" stroke={c} strokeOpacity={0.55} strokeWidth={1.6} strokeDasharray="3 7" pathLength={1} style={{ strokeDasharray: e < 1 ? `${e} 1` : "0.006 0.012" }} />
    {e >= 1 && Array.from({ length: n }, (_, k) => { const u = ((t - at) * 0.7 + k / n) % 1; const [px, py] = q(u); return <circle key={k} cx={px} cy={py} r={4.5} fill={c} opacity={0.9 * Math.sin(Math.PI * u)} />; })}
  </g>;
};
/** thin 2-line laptop outline (screen + base), centred on the hinge (x,y). */
export const Laptop: React.FC<{ x: number; y: number; s?: number; e?: number; c?: string; o?: number }> = ({ x, y, s = 1, e = 1, c = "#fff", o = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <Glow d="M-150,0 L-150,-186 Q-150,-200 -136,-200 L136,-200 Q150,-200 150,-186 L150,0" c={c} sw={2.2} e={e} />
    <Glow d="M-196,14 L196,14" c={c} sw={2.6} e={e} />
  </g>;
/** lemniscate of Bernoulli (∞) path, centre (x,y), half-width a. */
export const lemni = (x: number, y: number, a: number, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const u = (i / n) * Math.PI * 2; const d = 1 + Math.sin(u) ** 2; return [x + (a * Math.cos(u)) / d, y + (a * Math.sin(u) * Math.cos(u)) / d] as const; });
/** stopwatch ghost (no numbers): tick ring + crown + a sweeping hand; `sp` = turns per second (idle motion). */
export const Stopwatch: React.FC<{ x: number; y: number; r: number; t: number; sp?: number; c?: string; o?: number; ph?: number }> = ({ x, y, r, t, sp = 0.5, c = W(0.7), o = 0.5, ph }) => {
  const a = (ph ?? t * sp) * Math.PI * 2;
  return <g opacity={o}>
    <TickRing x={x} y={y} r={r} t={t} n={60} major={5} spin={0} c={c} />
    <Glow d={circD(x, y, r - 14)} c={c} sw={2} />
    <line x1={x} y1={y - r - 18} x2={x} y2={y - r - 34} stroke={c} strokeWidth={3} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + Math.sin(a) * (r - 22)} y2={y - Math.cos(a) * (r - 22)} stroke={C.peach} strokeWidth={2.4} strokeLinecap="round" />
    <circle cx={x} cy={y} r={5} fill="#fff" />
  </g>;
};
/** dimmed motif ghost: the StepPair window breathing (persistent hero motif behind a beat). */
export const StepGhost: React.FC<{ x: number; y: number; w: number; h: number; t: number; o?: number; e?: number; lag?: number }> = ({ x, y, w, h, t, o = 0.45, e = 1, lag }) =>
  <StepPair x={x} y={y} w={w} h={h} t={t} e={e} lag={lag ?? w * 0.2 * (0.85 + 0.15 * Math.sin(t * 2.2))} labels={false} o={o} />;
/** check mark inside a ring (draw-on). */
export const Check: React.FC<{ x: number; y: number; r: number; e: number; c?: string }> = ({ x, y, r, e, c = POS }) => <g>
  <Glow d={circD(x, y, r)} c={c} sw={2.4} e={rp(e, 0, 0.6)} />
  <Glow d={`M${x - r * 0.42},${y + r * 0.02} L${x - r * 0.1},${y + r * 0.34} L${x + r * 0.46},${y - r * 0.32}`} c={c} sw={3} e={rp(e, 0.45, 0.55)} />
</g>;

// ── q1 · BOOM: 24-h ring "4 Aug 2026" (on "fourth"); the StepPair window draws inside on "trade"; a 32-tick daily comb lights from "every" to "day".
export const DayTrade: React.FC<{ t: number; bAug: number; bTrade: number; bEvery: number; bDay: number }> = ({ t, bAug, bTrade, bEvery, bDay }) => {
  const comb = 32 * rp(t, bEvery, bDay - bEvery + 0.15, EIO); const pulse = 0.35 + 0.35 * Math.sin(t * 5);
  return <Svg>
    <Rings x={960} y={480} t={t} at={0} c={POS} R={560} n={4} />
    <Rays x={960} y={480} t={t} at={0} c={POS} n={24} r0={280} r1={200} />
    <Clock24 x={960} y={480} r={260} t={t} e={rp(t, 0, 0.9, EIO)} />
    {Array.from({ length: 32 }, (_, i) => { const a = (i / 32) * Math.PI * 2 - Math.PI / 2; const lit = c01(comb - i); const L = lit > 0 ? 28 : 12;
      return <line key={i} x1={960 + Math.cos(a) * 304} y1={480 + Math.sin(a) * 304} x2={960 + Math.cos(a) * (304 + L)} y2={480 + Math.sin(a) * (304 + L)} stroke={lit > 0 ? POS : W(0.25)} strokeWidth={lit > 0 ? 3 : 1.2} strokeLinecap="round" />; })}
    <StepPair x={960} y={480} w={400} h={130} t={t} e={rp(t, bTrade, 0.9, EIO)} lag={100} labels={false} />
    {t > bTrade + 0.9 && <rect x={922} y={415} width={100} height={130} fill="none" stroke={POS} strokeWidth={2} strokeOpacity={pulse} />}
    <g opacity={rp(t, bAug, 0.35)} transform={`translate(960,84) scale(${pop(t, bAug)})`}><Pill x={0} y={0} s={SRC.date} size={36} /></g>
    {t >= bDay && <Rings x={960} y={480} t={t} at={bDay} c={POS} R={420} n={2} />}
  </Svg>;
};

// ── q2 · CRASH: shake; mint bar at 2.54 bps (dashed ghost keeps the old height); "about 4×" coral on "four"; the bar shrinks to 0.60 on "smaller";
// a night arc sweeps the 24-h ring on "overnight".
export const Shrink: React.FC<{ t: number; bFour: number; bSmall: number; bNight: number }> = ({ t, bFour, bSmall, bNight }) => {
  const sx = shake(t, 0, 18); const s = rp(t, bSmall, 0.7, EIO); const K = 190, X = 600, Y0 = 800, BW = 130;
  const hb = SRC.p10Before * K, ha = lerp(SRC.p10Before, SRC.p10After, s) * K;
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <line x1={430} x2={770} y1={Y0} y2={Y0} stroke={W(0.45)} strokeWidth={1.4} />
      <rect x={X - BW / 2} y={Y0 - hb} width={BW} height={hb} fill="none" stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="6 8" />
      <Lb x={X} y={Y0 - hb - 28} s={SRC.p10Before.toFixed(2)} size={56} c="#fff" w={300} />
      <rect x={X - BW / 2} y={Y0 - ha} width={BW} height={ha} fill={POS} fillOpacity={0.12} stroke={POS} strokeWidth={2.2} />
      <Glow d={`M${X - BW / 2},${Y0 - ha} L${X + BW / 2},${Y0 - ha}`} c={POS} sw={2.6} />
      <g opacity={rp(t, bSmall + 0.55, 0.3)}><Lb x={X + BW / 2 + 26} y={Y0 - ha + 18} s={SRC.p10After.toFixed(2)} size={64} c={POS} a="start" w={300} /></g>
      <Lb x={X} y={Y0 + 46} s="bps / trade" size={28} c={W(0.6)} />
    </g>
    <Rings x={X} y={Y0 - hb} t={t} at={0} c={NEG} R={300} n={3} />
    <g opacity={rp(t, bFour, 0.3)}>
      <Lb x={1040} y={400} s="about" size={34} c={W(0.75)} />
      <g transform={`translate(1040,540) scale(${pop(t, bFour)})`}><Big x={0} y={0} s="4×" size={150} c={NEG} /></g>
      <Lb x={1040} y={620} s="↓" size={64} c={NEG} />
    </g>
    <Clock24 x={1480} y={470} r={170} t={t} o={0.85} />
    {t >= bNight && <Glow d={arcD(1480, 470, 140, 255, 465)} c={LILAC} sw={3} e={rp(t, bNight, 0.9, EIO)} />}
    <g opacity={rp(t, bNight, 0.35)}><Pill x={1480} y={720} s="overnight" size={32} /></g>
  </Svg>;
};

// ── q3 · "Nobody touched the trade": the StepPair held still; a check ring on "touched"; "same rule" pill on "trade".
export const Untouched: React.FC<{ t: number; bTouch: number; bTrade: number }> = ({ t, bTouch, bTrade }) => <Svg>
  <Clock24 x={960} y={500} r={330} t={t} o={0.5} labels={false} />
  <StepPair x={960} y={500} w={1100} h={220} t={t} e={1} lag={180} />
  <Link t={t} at={bTouch + 0.2} x0={960} y0={240} x1={888} y1={420} c={POS} bend={0.12} />
  <Check x={960} y={180} r={56} e={c01((t - bTouch) / 0.9)} />
  {t >= bTouch && <Rings x={960} y={180} t={t} at={bTouch + 0.3} c={POS} R={200} n={2} />}
  <g opacity={rp(t, bTrade, 0.3)}><Pill x={960} y={820} s="same rule" size={34} /></g>
</Svg>;

// ── q4 · WHOOSH: Hong Kong (white, OKX side) slides out from Tokyo (GOLD) at 0; the arc draws from "moved"; a thin server glyph on "computers";
// "2,879 km" pill as "two thousand" is spoken; pulse at the apex on "kilometers". Faint lat/long dotted grid behind.
export const Moved: React.FC<{ t: number; bMoved: number; bComp: number; bTwo: number; bKm: number }> = ({ t, bMoved, bComp, bTwo, bKm }) => {
  const slide = rp(t, 0, 0.6, EZ); const bx = lerp(1340, 520, slide); const e = rp(t, bMoved, Math.max(0.5, bTwo - bMoved + 0.15), EIO);
  return <Svg>
    <g opacity={0.6}>
      {[260, 360, 460, 560, 660, 760].map((y) => <line key={y} x1={160} x2={1760} y1={y} y2={y} stroke={W(0.12)} strokeDasharray="1 12" strokeLinecap="round" strokeWidth={2} />)}
      {[160, 360, 560, 760].map((rx) => <ellipse key={rx} cx={960} cy={510} rx={rx} ry={300} fill="none" stroke={W(0.1)} strokeDasharray="1 12" strokeLinecap="round" strokeWidth={2} />)}
    </g>
    {slide < 1 && <line x1={bx} x2={1400} y1={580} y2={580} stroke={W(0.4)} strokeDasharray="2 10" strokeWidth={2} />}
    {e < 1 && <path d={`M1400,580 Q${(1400 + bx) / 2},${580 - (1400 - bx) * 0.32} ${bx},580`} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="3 9" opacity={rp(t, 0.2, 0.4)} />}
    {/* the untouched trade rides along (dimmed hero) + the date carried from q1 */}
    <StepGhost x={960} y={140} w={420} h={76} t={t} o={0.85} e={rp(t, 0, 0.6, EIO)} />
    <g opacity={rp(t, 0, 0.3)} transform={`translate(290,150) scale(${pop(t, 0)})`}><Pill x={0} y={0} s={SRC.date} size={32} /></g>
    <Stopwatch x={1640} y={250} r={70} t={t} sp={1.2} o={0.55} />
    <Pulse x={1400} y={580} t={t} at={0.05} c={GOLD} R={200} n={2} />
    <LagArc t={t} ax={1400} ay={580} bx={bx} by={580} e={e} la="Tokyo" lb="Hong Kong" mid={`${fmtN(SRC.hkTokyoKmFrame)} km`} />
    {t >= 0.6 && <Rings x={520} y={580} t={t} at={0.6} c="#fff" R={160} n={2} />}
    <g opacity={rp(t, bComp, 0.4)}>{[0, 1, 2].map((k) => <g key={k}>
      <rect x={330} y={470 + k * 26} width={90} height={18} rx={3} fill="none" stroke="#fff" strokeWidth={1.6} />
      <circle cx={404} cy={479 + k * 26} r={2.6} fill={POS} opacity={0.5 + 0.5 * Math.sin(t * 9 + k * 2)} /></g>)}</g>
    <Pulse x={960} y={298} t={t} at={bKm} c={NEG} R={260} />
  </Svg>;
};

// ── q5 · TICK: two exact counters (17 Sep – 18 Oct 2026, Jun – Aug 2026) run from "pulled" and land on "million"; "almost 500 million" pill; Bitcoin logo.
export const Pulled: React.FC<{ t: number; b0: number; bLand: number; bBtc: number }> = ({ t, b0, bLand, bBtc }) => {
  const a = count(t, b0, bLand - b0, SRC.trades32), b = count(t, b0, bLand - b0, SRC.extra); const landed = t >= bLand;
  return <>
    <Svg>
      <TickRing x={460} y={450} r={150} t={t} n={180} major={10} spin={10} c={W(0.42)} e={rp(t, 0, 0.8)} />
      <TickRing x={460} y={450} r={210} t={t} n={360} major={30} spin={-6} c={W(0.22)} e={rp(t, 0.2, 0.9)} />
      <Rings x={1300} y={480} t={t} at={0} c="#fff" R={300} n={2} />
      <Link t={t} at={b0} x0={680} y0={400} x1={960} y1={370} c={W(0.75)} bend={-0.15} n={4} />
      <Link t={t} at={b0 + 0.15} x0={680} y0={500} x1={900} y1={560} c={W(0.75)} bend={0.15} n={4} />
      <g transform={`translate(1600,400) scale(${pop(t, bLand)})`}><Big x={0} y={0} s={fmtN(a)} size={104} c={landed ? "#fff" : W(0.85)} a="end" /></g>
      <Lb x={1600} y={452} s={SRC.window} size={28} c={W(0.6)} a="end" />
      <g transform={`translate(1600,590) scale(${pop(t, bLand)})`}><Big x={0} y={0} s={`+${fmtN(b)}`} size={104} c={landed ? "#fff" : W(0.85)} a="end" /></g>
      <Lb x={1600} y={642} s={SRC.extraWindow} size={28} c={W(0.6)} a="end" />
      <line x1={940} x2={lerp(940, 1600, rp(t, bLand, 0.4))} y1={690} y2={690} stroke={W(0.55)} strokeWidth={1.6} />
      <g opacity={rp(t, bLand, 0.3)} transform={`translate(1270,770) scale(${pop(t, bLand)})`}><Pill x={0} y={0} s={SRC.almost500} size={40} /></g>
      {landed && <Rings x={1270} y={770} t={t} at={bLand} c={POS} R={240} n={2} />}
    </Svg>
    <LogoAt slug="bitcoin" t={t} at={bBtc} x={460} y={450} h={130} />
  </>;
};

// ── q6 · a thin laptop outline draws on "laptop"; a mint packet leaves the window on "take"; "?" in the screen on "money".
const ROUTE = (u: number) => { const x0 = 600, y0 = 430, cx = 860, cy = 220, x1 = 1110, y1 = 420; return [(1 - u) ** 2 * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) ** 2 * y0 + 2 * (1 - u) * u * cy + u * u * y1]; };
export const LaptopQ: React.FC<{ t: number; bLap: number; bTake: number; bMoney: number }> = ({ t, bLap, bTake, bMoney }) => {
  const u = rp(t, bTake, 0.8, EIO); const [px, py] = ROUTE(u);
  const fly = rp(t, 0, 0.7, EIO); // "almost 500 million" carried from q5 (1270,770) → under the trade (440,760)
  return <Svg>
    <Clock24 x={440} y={470} r={250} t={t} o={0.8} c={W(0.6)} labels={false} e={rp(t, 0, 0.7, EIO)} />
    <TickRing x={440} y={470} r={300} t={t} n={120} major={10} spin={-5} c={W(0.22)} />
    <StepPair x={440} y={470} w={380} h={130} t={t} e={rp(t, 0, 0.6)} lag={80 + 10 * Math.sin(t * 2.4)} labels={false} />
    <g transform={`translate(${lerp(1270, 440, fly)},${lerp(770, 828, fly)})`}><Pill x={0} y={0} s={SRC.almost500} size={36} /></g>
    <Link t={t} at={bLap + 0.3} x0={640} y0={820} x1={1060} y1={560} c={W(0.8)} bend={0.12} n={4} />
    <path d="M600,430 Q860,220 1110,420" fill="none" stroke={W(0.3)} strokeWidth={1.6} strokeDasharray="3 9" opacity={rp(t, bLap, 0.4)} />
    <Laptop x={1220} y={580} e={rp(t, bLap, 0.7, EIO)} />
    {t >= bTake && u < 1 && <g><circle cx={px} cy={py} r={20} fill={POS} fillOpacity={0.16} /><circle cx={px} cy={py} r={8} fill={POS} /></g>}
    {t >= bTake + 0.8 && <Rings x={1220} y={480} t={t} at={bTake + 0.8} c={POS} R={200} n={2} />}
    {t >= bMoney && <QMark t={t} at={bMoney} x={1220} y={470} size={150} fs={false} />}
  </Svg>;
};

// ── loop · the StepPair window with a big "?" between the two steps; pulse on "paying".
export const LoopQ: React.FC<{ t: number; bPay: number }> = ({ t, bPay }) => <Svg>
  <StepPair x={960} y={520} w={1200} h={260} t={t} e={1} lag={240} />
  <QMark t={t} at={0.1} x={946} y={500} size={300} fs={false} />
  <Pulse x={946} y={520} t={t} at={bPay} c={C.peach} R={380} />
</Svg>;
