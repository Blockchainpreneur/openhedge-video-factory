// BOTS v2 · 13_close — native figures for the part-2 tease (the CTA figures are reused from ../../exits1/figs/11 + carry2/13 + orb2/10, as in ../../bots/acts/B11).
// Part 2: the blueprint rings → "10×" → v2 frozen (ice) → EMPTY dashed months logged one by one (never filled) → "failures included" → team vs "?".
// No numbers except "Part 2" / "10×" (narration). No referral/invite code. No logos here.
import React from "react";
import { Svg, Lb, Pill, TickRing, W, rp, lerp, EZ, EIO, GOLD, TEAL, POS, NEG, C } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { HexLattice } from "../../bots/figs/07";
import { LockBox } from "../story";
import { Blue8, EmptySlots } from "./10";

const pop = (t: number, at: number) => (t < at ? 0.9 : 0.88 + 0.12 * slam(t, at));

// ═════════ part2 · RISER: "Part 2" lands on the cue; the 8 blueprint rings draw around it.  b = [part]
export const Part2_13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <Blue8 x={960} y={470} t={t} e={rp(t, 0, 1.2, EIO)} r0={160} dr8={30} />
  <TickRing x={960} y={470} r={420} t={t} n={120} major={10} c={W(0.3)} e={rp(t, 0.2, 1.0, EIO)} />
  <Rays x={960} y={470} t={t} at={0.05} c={C.peach} n={20} r0={150} r1={220} />
  <g transform={`translate(960,480) scale(${pop(t, b[0])})`}><Pill x={0} y={0} s="Part 2" bg={C.peach} size={64} o={rp(t, 0, 0.3)} /></g>
</Svg>;

// ═════════ frz / fwd / fails · ICE: v2 (blueprint rings) freezes; then EMPTY dashed months roll out one by one (logged month by month, never filled);
//   "failures included" (coral).  b = [frozen, fwd, logged, month, fails, failure]
export const Frz13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fz, fw, lg, mo, fl, fe] = b; const ice = rp(t, 0, 1.0, EIO); const CX = 430, CY = 400, Y = 760, NOW = 260;
  return <Svg>
    <Blue8 x={CX} y={CY} t={t * (1 - 0.8 * ice)} e={rp(t, 0, 0.8, EIO)} r0={60} dr8={24} />
    <HexLattice x={CX} y={CY} R={250} cell={30} e={ice} c={TEAL} o={0.55} />
    {ice > 0 && <circle cx={CX} cy={CY} r={254} fill="none" stroke={TEAL} strokeWidth={2.2} strokeOpacity={0.7 * ice} />}
    <Rings x={CX} y={CY} t={t} at={0} c={TEAL} R={320} n={3} /><Rings x={CX} y={CY} t={t} at={fz} c={TEAL} R={260} n={2} />
    <Pill x={CX} y={CY} s="v2" size={40} o={rp(t, 0.1)} />
    <g transform={`translate(${CX},${CY + 310}) scale(${pop(t, fz)})`}><Pill x={0} y={0} s="frozen" bg={TEAL} size={34} o={rp(t, fz - 0.1)} /></g>
    {/* forward log */}
    <g opacity={rp(t, 0.3, 0.5)}>
      <line x1={NOW + 500} x2={1780} y1={Y - 330} y2={Y - 330} stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="4 8" />
      <line x1={NOW + 500} x2={NOW + 500} y1={Y - 400} y2={Y - 270} stroke={C.peach} strokeWidth={2.5} />
      <Lb x={NOW + 500} y={Y - 220} s="now" size={30} c={C.peach} />
    </g>
    <EmptySlots t={t} x0={NOW + 590} y={Y - 330} n={10} dx={96} b={fw} step={0.2} w={60} h={84} col={TEAL} />
    <g transform={`translate(1270,${Y - 470}) scale(${pop(t, lg)})`}><Pill x={0} y={0} s="logged" bg={TEAL} size={32} o={rp(t, lg - 0.1)} /></g>
    <g opacity={rp(t, mo)}><Pill x={1270} y={Y - 190} s="month by month" size={30} /></g>
    {/* failures included */}
    <g opacity={rp(t, fl - 0.1)}>{[0, 1, 2].map((k) => { const x = 1080 + k * 70, y = Y + 20; return <path key={k} d={`M${x - 14},${y - 14} L${x + 14},${y + 14} M${x + 14},${y - 14} L${x - 14},${y + 14}`} stroke={NEG} strokeWidth={4} strokeLinecap="round" opacity={rp(t, fl + k * 0.12, 0.3)} />; })}</g>
    <g transform={`translate(1490,${Y + 20}) scale(${pop(t, fe)})`}><Pill x={0} y={0} s="failures included" bg={NEG} size={34} o={rp(t, fe - 0.1)} /></g>
    <Rings x={1200} y={Y + 20} t={t} at={fl} c={NEG} R={200} n={2} />
  </Svg>;
};

// ═════════ q · RISER: can a team win when nobody can cheat? a team ring (left), the LockBox (right), the "?" between.  b = [team, win, cheat]
export const Q13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [tm, wn, ch] = b;
  return <Svg>
    {Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * Math.PI * 2 + t * 0.4; return <circle key={k} cx={480 + Math.cos(a) * 120} cy={430 + Math.sin(a) * 120} r={12} fill={[POS, GOLD, TEAL, C.peach, "#9FC3FF", POS, GOLD, TEAL, C.peach][k]} opacity={rp(t, tm - 0.5 + k * 0.04, 0.4)} />; })}
    <circle cx={480} cy={430} r={170} fill="none" stroke={W(0.3)} strokeDasharray="2 7" />
    <g transform={`translate(480,660) scale(${pop(t, tm)})`}><Pill x={0} y={0} s="a team" bg={POS} size={34} o={rp(t, tm - 0.1)} /></g>
    <LockBox x={1440} y={450} t={t} e={rp(t, 0.1, 0.8)} size={130} months={8} />
    <g transform={`translate(1440,700) scale(${pop(t, ch)})`}><Pill x={0} y={0} s="nobody can cheat" size={32} o={rp(t, ch - 0.1)} /></g>
    <QMark t={t} fs={false} at={0.05} x={960} y={430} size={280} />
    <Rings x={960} y={430} t={t} at={wn} c={C.peach} R={260} n={2} />
    <g opacity={rp(t, wn)}><Pill x={960} y={170} s="win?" bg={GOLD} size={34} /></g>
  </Svg>;
};

export { EZ, lerp };
