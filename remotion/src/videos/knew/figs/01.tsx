// KNEW v1 · 01_cold — the impossible question. Polymarket priced the Iran strike 41 hours before oil could trade (35 → 79 → 98.5 %),
// oil opened +8 %, and buying the war at the open still lost. Then the 4 promises and "?".
// Printed numbers: 41 (SRC.iran.closedHours), 35 / 79 / 98.5 + 1:10 / 1:20 / 2:00 am (SRC.iran.odds), $529M (SRC.iran.bet), +8% (SRC.iran.oilJump).
// No dollar loss is sourced → the loss is a coral glyph/pill only. Odds path between points = dashed neutral (OddsPts).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, Strike, TickRing, WeekDial, OddsPts, pct, money } from "../motifs";
import { QMark } from "../story";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { SRC } from "../data";

const I = SRC.iran;
/** hour-of-week (Mon 0:00 = 0): Sat 1:10 am and the Sunday 6 pm futures open. */
export const H_SAT110 = 5 * 24 + 1 + 10 / 60, H_OPEN = 6 * 24 + 18;

/** Odds tube WITHOUT a printed value (variant of motifs Thermo) — used where the number is not spoken yet / not the hero. */
export const Tube: React.FC<{ t: number; x: number; y?: number; h?: number; v: number; from?: number; at?: number; d?: number; c?: string; o?: number; ticks?: boolean }> =
  ({ t, x, y = 800, h = 520, v, from = 0, at = 0, d = 0.8, c = POS, o = 1, ticks = true }) => {
  const k = rp(t, at, d, EIO); const val = t >= at + d ? v : lerp(from, v, k); const top = y - h; const fy = y - (val / 100) * h; const w = 46;
  return <g opacity={o}>
    <rect x={x - w / 2} y={top - 10} width={w} height={h + 20} rx={w / 2} fill="rgba(4,9,13,0.5)" stroke={W(0.55)} strokeWidth={2} />
    {ticks && Array.from({ length: 11 }, (_, i) => <line key={i} x1={x - w / 2 - (i % 5 ? 10 : 20)} x2={x - w / 2 - 2} y1={y - (i / 10) * h} y2={y - (i / 10) * h} stroke={W(i % 5 ? 0.35 : 0.7)} strokeWidth={1.4} />)}
    <rect x={x - w / 2 + 8} y={fy} width={w - 16} height={Math.max(0, y - fy)} rx={(w - 16) / 2} fill={c} opacity={0.9} />
    <rect x={x - w / 2 - 6} y={fy - 6} width={w + 12} height={Math.max(0, y - fy) + 12} rx={(w + 12) / 2} fill="none" stroke={c} strokeOpacity={0.15} strokeWidth={10} />
    <circle cx={x} cy={fy} r={10 + 2 * Math.sin(t * 4)} fill="#fff" />
  </g>;
};

/** Oil glyph: thin-line barrel (gold). jump = vertical offset. */
export const Barrel: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; jump?: number }> = ({ x, y, s = 1, t, o = 1, jump = 0 }) => {
  const w = 120 * s, h = 170 * s, ry = 22 * s; const yy = y - jump;
  return <g opacity={o}>
    <ellipse cx={x} cy={yy - h / 2} rx={w / 2} ry={ry} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2.4} />
    <path d={`M${x - w / 2},${yy - h / 2} L${x - w / 2},${yy + h / 2} A${w / 2},${ry} 0 0 0 ${x + w / 2},${yy + h / 2} L${x + w / 2},${yy - h / 2}`} fill="none" stroke={GOLD} strokeWidth={2.4} />
    {[-0.2, 0.2].map((f) => <path key={f} d={`M${x - w / 2},${yy + f * h} A${w / 2},${ry} 0 0 0 ${x + w / 2},${yy + f * h}`} fill="none" stroke={GOLD} strokeOpacity={0.6} strokeWidth={1.6} />)}
    <circle cx={x + w * 0.22} cy={yy - h / 2} r={6 * s} fill={GOLD} opacity={0.6 + 0.4 * Math.sin(t * 3)} />
  </g>;
};

/** a landing halo that starts outside a number (never crosses the digits). */
export const Halo: React.FC<{ x: number; y: number; t: number; at: number; c?: string; r0?: number; R?: number }> = ({ x, y, t, at, c = "#fff", r0 = 160, R = 160 }) => <g>
  {[0, 1].map((k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={r0 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;

/** overshoot spring (easeOutBack): 0 before at, overshoots ~1.1 then settles at 1. */
export const back = (t: number, at: number, d = 0.45) => { const e = c01((t - at) / d); if (e <= 0) return 0; const u = e - 1; return 1 + 2.70158 * u * u * u + 1.70158 * u * u; };
/** springs its children in around (x,y) with overshoot (never a plain fade); out = leave time (shrinks away). */
export const Pop: React.FC<{ x: number; y: number; t: number; at: number; d?: number; out?: number; children: React.ReactNode }> = ({ x, y, t, at, d = 0.45, out, children }) => {
  const s = back(t, at, d) * (out === undefined ? 1 : 1 - rp(t, out, 0.3, EIO)); if (s <= 0.001) return null;
  return <g opacity={c01((t - at) / 0.12)} transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>{children}</g>;
};
/** idle drift: slow phase-shifted offset (px). */
export const drift = (t: number, ph: number, a = 6) => a * Math.sin(t * 1.3 + ph);

const dialPt = (x: number, y: number, h: number, rr: number) => { const a = -Math.PI / 2 + (h / 168) * Math.PI * 2; return [x + Math.cos(a) * rr, y + Math.sin(a) * rr] as const; };

// ── q1 · SLAM: the week clock slams in (mint Polymarket ring alive), the odds tube fills on "priced", "US strikes Iran?" on "Iran",
// on "forty-one" the coral closed sector glows + the hero "41" lands, "oil can't trade" on "oil", coral link packets on "trade".  b = [priced, iran, fortyone, oil, trade]
export const C1Clock: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const sl = slam(t, 0); const sc = sl > 0 ? lerp(1, 1.1, (sl - 1) / 1.2) : 1; const DX = 1060, DY = 480, R = 250;
  const n41 = t >= b[2] + 0.35 ? I.closedHours : Math.round(lerp(0, I.closedHours, rp(t, b[2] - 0.05, 0.4, EIO)));
  return <Svg>
    <Rings x={DX} y={DY} t={t} at={0} c={POS} R={560} n={4} />
    <g transform={`translate(${DX},${DY}) scale(${sc}) translate(${-DX},${-DY})`}>
      <WeekDial t={t} x={DX} y={DY} r={R} e={rp(t, 0, 0.7, EZ)} gap={0.35 + 0.65 * rp(t, b[2] - 0.1, 0.4)} label={t >= b[2] ? `${I.closedHours} hours` : undefined} />
    </g>
    {/* the crowd: odds tube (no number yet) + mint link into the always-on ring */}
    <Tube t={t} x={260} y={800} h={500} v={98.5} at={b[0]} d={0.9} />
    <Lb x={260} y={860} s="the odds" size={30} c={POS} o={rp(t, b[0], 0.3)} />
    <Link x1={320} y1={420} x2={790} y2={400} t={t} at={b[0] + 0.2} d={0.5} c={POS} bend={-0.15} />
    <Pop x={300} y={200 + drift(t, 0, 4)} t={t} at={b[1] - 0.05}><Pill x={300} y={200 + drift(t, 0, 4)} s={I.market} size={36} /></Pop>
    {/* hero: 41 hours closed */}
    <g opacity={rp(t, b[2] - 0.05, 0.25)}>
      <Pop x={1650} y={470} t={t} at={b[2] - 0.05} d={0.5}><Big x={1650} y={540} s={`${n41}`} size={210} c={NEG} /></Pop>
      <Lb x={1650} y={610} s="hours closed" size={40} c={C.peach} />
      {t >= b[2] + 0.35 && <Halo x={1650} y={500} t={t} at={b[2] + 0.35} c={NEG} r0={210} R={140} />}
    </g>
    <Pop x={1650} y={720} t={t} at={b[3] - 0.05}><Pill x={1650} y={720 + drift(t, 1, 4)} s="oil can't trade" bg={NEG} size={36} /></Pop>
    <Link x1={1480} y1={720} x2={1150} y2={600} t={t} at={b[4] - 0.1} d={0.5} c={NEG} bend={0.2} />
    {t >= b[4] && <Pulse x={1650} y={720} t={t} at={b[4]} c={NEG} R={200} n={2} />}
  </Svg>;
};

// ── q2 · PILL DOWN: the "first" pill drops into place; a follower links to it; on "lost" a coral link drops to the "lost money" pill.  b = [it, lost, money]
export const C2Lost: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const pd = rp(t, 0, 0.45, EZ); const ld = rp(t, b[2] - 0.15, 0.4, EZ);
  return <Svg>
    <Tube t={t + 5} x={200} y={800} h={480} v={98.5} o={0.4} />
    <WeekDial t={t} x={1620} y={330} r={130} days={false} o={0.4} />
    <TickRing x={700} y={330} r={110} t={t} n={60} major={5} c={W(0.4)} />
    <circle cx={700} cy={330} r={80} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.6} />
    <Pill x={700} y={lerp(140, 330, pd)} s="first" bg={POS} size={44} o={pd} />
    <Lb x={700} y={490} s="Polymarket" size={32} c={POS} o={rp(t, 0.1, 0.3)} />
    <Link x1={800} y1={330} x2={1100} y2={330} t={t} at={b[0] - 0.3} d={0.5} c={POS} />
    <circle cx={1180} cy={330} r={70} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} opacity={rp(t, b[0] - 0.2, 0.3)} />
    <Lb x={1180} y={342} s="you" size={34} c="#fff" o={rp(t, b[0] - 0.2, 0.3)} />
    <Lb x={950} y={290} s="following" size={30} c={W(0.7)} o={rp(t, b[0], 0.3)} />
    <Link x1={1180} y1={410} x2={1180} y2={660} t={t} at={b[1] - 0.1} d={0.4} c={NEG} />
    <Pill x={1180} y={lerp(620, 730, ld)} s="lost money" bg={NEG} size={52} o={ld} />
    {t >= b[2] + 0.25 && <Pulse x={1180} y={730} t={t} at={b[2] + 0.25} c={NEG} R={240} n={2} />}
  </Svg>;
};

// ── q3 → q5 · ONE continuing scene: Saturday · 1:10 am → 35 %, "+10 min" pill rises (q4) → 79, riser build, REVEAL at q5 → 98.5 on "ninety-eight".
// b = [one(1:10 label), 35, q4, 79, q5, 98]  (local s from q3)
export const C3Odds: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const xs = [780, 1140, 1500]; const v = I.odds.map((o) => o.v);
  const n = t >= b[5] - 0.05 ? 3 : t >= b[3] - 0.05 ? 2 : t >= b[1] - 0.05 ? 1 : 0;
  const th = t < b[3] - 0.2 ? { v: v[0], from: 0, at: b[1] - 0.25 } : t < b[5] - 0.6 ? { v: v[1], from: v[0], at: b[3] - 0.25 } : { v: v[2], from: v[1], at: b[5] - 0.5 };
  const build = rp(t, b[4] - 1, 1, EIO) * (1 - rp(t, b[4], 0.2)); // riser: last second before q5
  const up = rp(t, b[2], 0.5, EZ);
  return <Svg>
    {/* mini week clock: Saturday 1:10 am */}
    <WeekDial t={t} x={1740} y={190} r={75} days={false} now={H_SAT110} o={rp(t, 0, 0.4)} />
    <Lb x={1740} y={330} s="SATURDAY" size={30} c={C.peach} o={rp(t, 0, 0.4)} />
    <Pop x={760} y={150} t={t} at={0.05}><Pill x={760} y={150 + drift(t, 0, 4)} s={I.market} size={36} /></Pop>
    <Pop x={1300} y={150} t={t} at={0.45}><Pill x={1300} y={150 + drift(t, 2, 4)} s={`${money(I.bet)}M bet`} size={36} /></Pop>
    {/* odds tube (hero value) */}
    <g opacity={n > 0 ? 1 : 0.5}>{n > 0 ? <ThermoNum t={t} x={230} v={th.v} from={th.from} at={th.at} /> : <Tube t={t} x={230} y={800} h={480} v={0} />}</g>
    {/* sourced points, dashed neutral path between */}
    {n > 0 && <OddsPts t={t} pts={xs.slice(0, n).map((x, i) => ({ x, v: v[i] }))} y0={800} h={480} size={50} />}
    {xs.map((x, i) => { const at = [b[0], b[2], b[4]][i]; return <g key={i}>
      <rect x={x - 70} y={300} width={140} height={500} rx={12} fill="none" stroke={W(0.16)} strokeDasharray="4 8" opacity={rp(t, at - 0.2, 0.3)} />
      <Lb x={x} y={850} s={I.odds[i].t} size={32} c={i === n - 1 ? "#fff" : W(0.6)} o={rp(t, at - 0.05, 0.3)} />
    </g>; })}
    {[b[1], b[3], b[5]].map((at, i) => i < n ? <Pulse key={i} x={xs[i]} y={800 - v[i] * 4.8} t={t} at={at} c={POS} R={160} n={2} /> : null)}
    {/* q4 pill_up: +10 min */}
    <Pill x={(xs[0] + xs[1]) / 2} y={lerp(900, 760, up)} s="+10 min" size={34} o={up * (1 - rp(t, b[4], 0.3) * 0.6)} />
    {/* riser build into q5: the third slot charges */}
    {build > 0 && <rect x={xs[2] - 70 - 20 * build} y={300 - 20 * build} width={140 + 40 * build} height={500 + 40 * build} rx={14} fill="none" stroke={POS} strokeOpacity={0.6 * build} strokeWidth={2 + 3 * build} />}
    {t >= b[4] && <><Rings x={xs[2]} y={330} t={t} at={b[4]} c={POS} R={520} n={4} /><Rings x={230} y={330} t={t} at={b[5]} c={POS} R={300} n={3} /></>}
  </Svg>;
};

/** Thermo with its value (variant with a smaller left-anchored number to keep clear of the chart). */
const ThermoNum: React.FC<{ t: number; x: number; v: number; from: number; at: number }> = ({ t, x, v, from, at }) => {
  const d = 0.5; const k = rp(t, at, d, EIO); const val = t >= at + d ? v : lerp(from, v, k); const fy = 800 - (val / 100) * 480;
  return <g><Tube t={t} x={x} y={800} h={480} v={v} from={from} at={at} d={d} />
    <Big x={x + 50} y={Math.max(330, fy + 34)} s={pct(Math.round(val * 10) / 10)} size={92} c={POS} a="start" />
    <Lb x={x} y={860} s="the odds" size={30} c={POS} /></g>;
};

// ── q6 · IMPACT METAL: the week clock — the hand stands on the Sunday 6 pm open, "41 hours" sector; gold link to the oil barrel; "+8%" jumps on "eight".
// b = [opened, eight]
export const C6Oil: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const DX = 1180, DY = 480, R = 270; const op = dialPt(DX, DY, H_OPEN, R * 0.78 * 0.92); const j = t >= b[1] ? 60 * Math.exp(-(t - b[1]) * 5) * Math.cos((t - b[1]) * 14) : 0;
  return <Svg>
    <WeekDial t={t} x={DX} y={DY} r={R} now={H_OPEN} label={`${I.closedHours} hours`} />
    <Rings x={op[0]} y={op[1]} t={t} at={0} c="#fff" R={320} n={4} />
    {t >= b[0] && <Glow d={`M${op[0]},${op[1]} L${DX},${DY}`} c={GOLD} sw={3} e={rp(t, b[0], 0.3)} />}
    <Pop x={op[0]} y={100} t={t} at={b[0] - 0.1}><Pill x={op[0]} y={100} s="Sunday open" size={32} /></Pop>
    <Link x1={op[0] - 30} y1={op[1] + 10} x2={470} y2={400} t={t} at={b[0]} d={0.5} c={GOLD} bend={0.25} />
    <Barrel x={380} y={430} t={t} jump={j + (t >= b[1] ? 20 * rp(t, b[1], 0.3) : 0)} />
    <Lb x={380} y={580} s="oil" size={34} c={GOLD} />
    <g opacity={rp(t, b[1] - 0.05, 0.2)}>
      <Pop x={380} y={710} t={t} at={b[1] - 0.05} d={0.5}><Big x={380} y={770} s={`+${I.oilJump}%`} size={170} c={GOLD} /></Pop>
      {t >= b[1] && <Halo x={380} y={710} t={t} at={b[1]} c={GOLD} r0={150} R={140} />}
    </g>
  </Svg>;
};

// ── q7 · CRASH: shock + shake; the crowd was right (tube 98.5 %, dim) → oil +8% → "buy at the open" → coral strike on "lost", "lost" slams.
// b = [buying, open, lost]
export const C7Open: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const sx = shake(t, 0, 18) + shake(t, b[2], 14); const ls = slam(t, b[2]); const lk = ls > 0 ? lerp(1, 1.5, (ls - 1) / 1.2) : 1;
  return <Svg>
    <Rings x={1250} y={470} t={t} at={0} c={NEG} R={700} n={4} />
    <g transform={`translate(${sx},0)`}>
      <Tube t={t + 5} x={200} y={800} h={480} v={98.5} o={0.45} />
      <Lb x={200} y={860} s="odds" size={30} c={POS} o={0.6} />
      <Barrel x={620} y={420} s={0.7} t={t} o={0.7} />
      <Big x={620} y={600} s={`+${I.oilJump}%`} size={72} c={GOLD} o={0.7} />
      <Link x1={700} y1={420} x2={980} y2={420} t={t} at={b[0] - 0.2} d={0.4} c={GOLD} />
      <Pop x={1300} y={420} t={t} at={b[0] - 0.1}><Pill x={1300} y={420} s="buy at the open" size={50} /></Pop>
      <Strike x={1300} y={420} w={520} t={t} at={b[2] - 0.1} />
      <Link x1={1300} y1={480} x2={1300} y2={640} t={t} at={b[1]} d={0.5} c={NEG} />
      <g transform={`translate(1300,720) scale(${lk}) translate(-1300,-720)`} opacity={rp(t, b[2] - 0.05, 0.15)}><Pill x={1300} y={720} s="lost" bg={NEG} size={60} /></g>
      {t >= b[2] && <Pulse x={1300} y={720} t={t} at={b[2]} c={NEG} R={300} n={3} />}
    </g>
  </Svg>;
};

// ── loop · TENSION PULSE: "?" between the coral "lost" pill (on "lose") and the mint "first" pill (on "first"), links through the "?".
// b = [lose, following, first]
export const C9Loop: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => <Svg>
  <WeekDial t={t} x={960} y={470} r={340} days={false} o={0.18} />
  <QMark t={t} x={960} y={450} size={330} fs={false} />
  <Pop x={1520} y={470} t={t} at={b[0] - 0.05}><Pill x={1520} y={470 + drift(t, 0, 6)} s="lost" bg={NEG} size={56} /></Pop>
  <Link x1={1160} y1={470} x2={1420} y2={470} t={t} at={b[0]} d={0.4} c={NEG} />
  <Link x1={500} y1={470} x2={760} y2={470} t={t} at={b[1]} d={0.5} c={POS} />
  <Pop x={400} y={470} t={t} at={b[2] - 0.1}><Pill x={400} y={470 + drift(t, 2, 6)} s="first" bg={POS} size={56} /></Pop>
  {t >= b[2] && <Pulse x={400} y={470} t={t} at={b[2]} c={POS} R={220} n={2} />}
  <Lb x={960} y={860} s="Polymarket" size={32} c={POS} o={0.6 * rp(t, 0.3, 0.4)} />
</Svg>;
