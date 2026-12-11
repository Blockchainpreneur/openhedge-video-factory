// TN1 · 09_close — Part 2 ("10×" and what it contains), "an intention" (dashed, not built). The CTA figures (LabBuild11, XyzPlug, XyzNoCode11, TwoPaths11, Founder11, LikeFollow) are reused in ../acts/T09.
// No code/referral, no Hyperliquid, no promised returns: Part 2 is an INTENTION, drawn dashed and "not built yet".
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, TickRing, Swarm, W, rp, lerp, EIO, EZ, GOLD, TEAL, LILAC, POS, C, display } from "../../bots/motifs";
import { Amb, Hits, Flow } from "./01";

type B = Record<string, number>;
const pop = (t: number, at: number) => (t < at ? 0.9 : 0.88 + 0.12 * slam(t, at));

// ═════════ part2 · "Part 2" lands, "10×" with ten rings, then three scope chips (original rules, shorts, every add-on).  b = {part, two, goes, ten, times, further, rules, shorts, every, add}
export const Part2T: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 600, cy = 560; const e = rp(t, b.ten, 1.0, EIO);
  const chips: [string, number, number, string][] = [["original rules", b.rules, 400, POS], ["shorts", b.shorts, 540, TEAL], ["every add-on", b.every, 680, LILAC]];
  return <Svg>
    <Amb t={t} />
    <Swarm x={960} y={500} r={400} n={500} t={t} e={rp(t, 0, 1.0)} o={0.4} />
    {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={960} cy={500} r={140 + k * 60} fill="none" stroke={[POS, GOLD, TEAL, LILAC, C.peach][k]} strokeOpacity={0.4} strokeWidth={1.8} strokeDasharray={k % 2 ? "3 9" : undefined} opacity={rp(t, k * 0.1, 0.6)} transform={`rotate(${t * (k % 2 ? -7 : 7)} 960 500)`} />)}
    <g transform={`translate(960,220) scale(${pop(t, b.part)})`} opacity={rp(t, 0, 0.3)}><Pill x={0} y={0} s="Part 2" bg={C.peach} size={76} /></g>
    <g transform={`translate(960,320) scale(${t >= b.two ? pop(t, b.two) : 0.9})`} opacity={rp(t, b.two - 0.05, 0.25)}><Big x={0} y={0} s="2" size={100} c={C.peach} /></g>
    {/* 10× with ten rings */}
    <g opacity={rp(t, b.ten - 0.1, 0.3)}>
      {Array.from({ length: 10 }, (_, k) => { const r = 40 + (k + 1) * 26 * e; return <circle key={k} cx={cx} cy={cy} r={r} fill="none" stroke={k === 9 ? GOLD : W(0.2 + k * 0.03)} strokeWidth={k === 9 ? 3 : 1.4} strokeDasharray={k % 2 ? "2 8" : undefined} />; })}
      <circle cx={cx} cy={cy} r={150} fill="rgba(4,9,13,0.75)" />
      <g transform={`translate(${cx},${cy + 50}) scale(${t >= b.ten ? pop(t, b.ten) : 1})`}><Big x={0} y={0} s="10×" size={150} c="#fff" /></g>
      <TickRing x={cx} y={cy} r={40 + 260 * e + 20} t={t} n={100} major={10} c={W(0.35)} e={e} />
    </g>
    <g opacity={rp(t, b.further, 0.3)}><Pill x={cx} y={cy + 330} s="further" bg={GOLD} size={38} /></g>
    {chips.map(([s, at, y, col]) => <g key={s} opacity={rp(t, at - 0.05, 0.25)} transform={`translate(1450,${y}) scale(${t >= at ? pop(t, at) : 0.9})`}>
      <circle cx={-250} cy={0} r={22} fill="none" stroke={col} strokeWidth={3} /><circle cx={-250} cy={0} r={8 + 3 * Math.sin(t * 5)} fill={col} />
      <Pill x={0} y={0} s={s} bg={col} size={42} /></g>)}
    <Flow t={t} a={[cx + 300, cy]} b={[1200, 540]} t0={b.rules - 0.6} t1={b.add + 0.8} c={GOLD} n={14} lift={140} />
    <Hits t={t} rays list={[[b.part, 960, 220, C.peach, 300], [b.two, 960, 320, C.peach, 260], [b.goes, 960, 500, "#fff", 380], [b.ten, cx, cy, GOLD, 420], [b.times, cx, cy, "#fff", 340], [b.further, cx, cy, GOLD, 460],
      [b.rules, 1450, 400, POS, 260], [b.shorts, 1450, 540, TEAL, 260], [b.every, 1450, 680, LILAC, 260], [b.add, 1450, 680, "#fff", 300]]} />
  </Svg>;
};

// ═════════ int · "an intention": a half-drawn blueprint, dashed, not built.  b = {intention, not, built, yet}
export const IntT: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const cx = 960, cy = 440;
  return <Svg>
    <Amb t={t} o={0.7} />
    {Array.from({ length: 6 }, (_, k) => { const r = 90 + k * 55; const a0 = k * 1.1 + t * 0.2 * (k % 2 ? -1 : 1); const a1 = a0 + Math.PI * (0.8 + 0.12 * k) * rp(t, k * 0.1, 0.8);
      return <path key={k} d={`M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`} fill="none" stroke={W(0.5)} strokeWidth={2.2} strokeDasharray="8 9" strokeDashoffset={-t * 12} />; })}
    {Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2; return <line key={k} x1={cx + Math.cos(a) * 60} y1={cy + Math.sin(a) * 60} x2={cx + Math.cos(a) * 400} y2={cy + Math.sin(a) * 400} stroke={W(0.1)} strokeWidth={1.2} strokeDasharray="3 10" />; })}
    <g opacity={rp(t, 0.2, 0.4)}><circle cx={cx} cy={cy} r={34 + 4 * Math.sin(t * 4)} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="6 6" strokeDashoffset={-t * 14} /></g>
    <g opacity={rp(t, b.built - 0.1, 0.3)} transform={`translate(${cx},${cy + 330}) scale(${t >= b.built ? pop(t, b.built) : 0.9})`}><Pill x={0} y={0} s="not built yet" size={44} bg="#fff" /></g>
    <g opacity={rp(t, b.intention - 0.1, 0.3)} transform={`translate(${cx},${cy + 430 - 60}) scale(${t >= b.intention ? pop(t, b.intention) : 0.9})`}>
      <rect x={-230} y={-38} width={460} height={76} rx={38} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={-t * 18} />
      <text y={14} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={44} fontWeight={500}>an intention</text></g>
    <Hits t={t} rays list={[[b.intention, cx, cy + 370, "#fff", 300], [b.not, cx, cy, W(0.8), 300], [b.built, cx, cy + 330, "#fff", 300], [b.yet, cx, cy + 330, C.peach, 340]]} />
  </Svg>;
};
void Rings; void Rays; void Lb; void EZ; void lerp;
