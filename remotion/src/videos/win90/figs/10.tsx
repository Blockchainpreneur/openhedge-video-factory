// WIN90 v1 · 10_close — own part-2 figure (filter-free; no code; no OpenHedge logo, no Renaissance/CME/TradingView here).
// Printed numbers are the spoken ones only: 9 strategies · 1,000 settings · 3.58M trades · 1 survived. The 9 rings are unnamed schematic slots.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, EZ, POS, C, Pulse, Link, TickRing, count, fmtN } from "../motifs";
import { QMark } from "../story";
import { Pop, PPill } from "../../knew/figs/08";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Xk09 } from "./09";

/** nine pop_bubble_multi (9 strategy rings pop) · n1000 ROLL ("1,000 settings") · n358 ROLL ("3.58M trades") · one ding_reveal (8 rings struck, 1 lit mint,
 *  "1 survived") · q tension ("?" inside the survivor, "which one?").  Both counters stay on screen once landed (each holds ≥ 1 s).
 *  b = [day-trading, strategies, n1000, settings, n358, trades, one, survived, q];  r1/r2 = roll durations (s). */
export const Part2Nine10: React.FC<{ t: number; b: number[]; r1: number; r2: number }> = ({ t, b, r1, r2 }) => {
  const gx = [310, 500, 690], gy = [290, 480, 670], R = 72; const win = 4;
  const one = t >= b[6]; const qe = rp(t, b[8] - 0.05, 0.4, EZ);
  const v1 = Math.round(count(t, b[2], r1, 1000)); const l1 = t >= b[2] + r1;
  const v2 = count(t, b[4], r2, 3.58); const l2 = t >= b[4] + r2;
  const k1 = l1 ? 0.9 + 0.1 * slam(t, b[2] + r1) : 1, k2 = l2 ? 0.9 + 0.1 * slam(t, b[4] + r2) : 1;
  const cx1 = 1380, cy1 = 330, cy2 = 620;
  return <Svg>
    <PPill x={960} y={90} s="Part 2" t={t} at={0.05} size={32} />
    {/* 9 strategy rings, popping in turn from the cue */}
    {Array.from({ length: 9 }, (_, i) => { const x = gx[i % 3], y = gy[Math.floor(i / 3)]; const e = rp(t, i * 0.09, 0.35, EZ); const s = e > 0 ? 0.6 + 0.4 * e + 0.12 * Math.sin(Math.PI * e) : 0;
      const isW = i === win; const lit = isW ? rp(t, b[6], 0.35, EZ) : 0; const dim = !isW && one ? 1 - 0.65 * rp(t, b[6] + i * 0.04, 0.3) : 1;
      if (e <= 0) return null;
      return <g key={i} opacity={e * dim}>
        <g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>
          <TickRing x={x} y={y} r={R} t={t} n={36} major={6} c={isW && lit > 0.5 ? POS : W(0.45)} spin={i % 2 ? -10 : 10} />
          <circle cx={x} cy={y} r={R - 18} fill={isW ? POS : "none"} fillOpacity={0.15 * lit} stroke={isW && lit > 0.5 ? POS : W(0.6)} strokeWidth={2.4} />
          <circle cx={x + Math.cos(t * 1.4 + i) * (R - 18)} cy={y + Math.sin(t * 1.4 + i) * (R - 18)} r={5} fill={isW && lit > 0.5 ? POS : "#fff"} />
        </g>
        {!isW && one && <Xk09 x={x + 46} y={y - 46} r={16} e={rp(t, b[6] + i * 0.04, 0.3, EZ)} />}
      </g>; })}
    {t >= 0 && t < 1.3 && <Rings x={500} y={480} t={t} at={0} c="#fff" R={360} n={3} />}
    <PPill x={500} y={150} s="9 strategies" t={t} at={b[1] - 0.15} size={36} o={1 - rp(t, b[8] - 0.1, 0.3)} />
    <Lb x={500} y={790} s="day-trading" size={32} c={W(0.75)} o={rp(t, b[0] - 0.1) * (1 - rp(t, b[6] - 0.1, 0.3))} />
    {/* counters on the right; links carry packets from the grid */}
    <Link x1={790} y1={330} x2={cx1 - 230} y2={cy1} t={t} at={b[2] - 0.2} d={0.4} c={W(0.6)} />
    <Link x1={790} y1={620} x2={cx1 - 230} y2={cy2} t={t} at={b[4] - 0.2} d={0.4} c={W(0.6)} />
    <g opacity={rp(t, b[2] - 0.1, 0.25)}>
      <TickRing x={cx1} y={cy1 - 30} r={170} t={t} n={100} major={10} c={W(0.18)} spin={4} />
      <g transform={`translate(${cx1},${cy1}) scale(${k1}) translate(${-cx1},${-cy1})`}><Big x={cx1} y={cy1 + 10} s={fmtN(v1)} size={140} /></g>
      <Lb x={cx1} y={cy1 + 70} s="settings" size={34} c={W(0.8)} o={rp(t, b[3] - 0.1)} />
    </g>
    {l1 && <Pulse x={cx1} y={cy1 - 30} t={t} at={b[2] + r1} c="#fff" R={220} n={2} />}
    <g opacity={rp(t, b[4] - 0.1, 0.25)}>
      <TickRing x={cx1} y={cy2 - 30} r={170} t={t} n={100} major={10} c={W(0.18)} spin={-4} />
      <g transform={`translate(${cx1},${cy2}) scale(${k2}) translate(${-cx1},${-cy2})`}><Big x={cx1} y={cy2 + 10} s={`${v2.toFixed(2)}M`} size={140} /></g>
      <Lb x={cx1} y={cy2 + 70} s="trades" size={34} c={W(0.8)} o={rp(t, b[5] - 0.1)} />
    </g>
    {l2 && <Pulse x={cx1} y={cy2 - 30} t={t} at={b[4] + r2} c="#fff" R={220} n={2} />}
    {/* one survived */}
    {one && <Rings x={gx[1]} y={gy[1]} t={t} at={b[6]} c={POS} R={320} n={3} />}
    <PPill x={500} y={810} s="1 survived" t={t} at={b[7] - 0.15} bg={POS} size={40} />
    {/* q: which one? */}
    {qe > 0 && <QMark t={t} x={gx[1]} y={gy[1] - 4} size={110} at={b[8] - 0.05} fs={false} />}
    <Pop x={500} y={150} t={t} at={b[8] - 0.05}><Pill x={500} y={150} s="which one?" bg={C.peach} size={40} /></Pop>
  </Svg>;
};

/** comment blip: a thin-line speech bubble around a pill (springs in at `at`). */
export const Bubble10: React.FC<{ t: number; x: number; y: number; w: number; s: string; at: number; bg?: string; size?: number }> = ({ t, x, y, w, s, at, bg, size = 34 }) =>
  <Pop x={x} y={y} t={t} at={at}>
    <rect x={x - w / 2} y={y - 50} width={w} height={100} rx={22} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={2} />
    <path d={`M${x - w / 2 + 50},${y + 50} l14,24 l14,-24`} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={2} />
    <Pill x={x} y={y} s={s} bg={bg} size={size} />
  </Pop>;
