// KNEW v1 · 10_close — new native figures for the part-2 tease (filter-free, no code anywhere). Printed numbers: 12,045 posts, 10 futures markets (SRC.part2, spoken).
// Post cards, the seconds ring and the 10 market nodes are unnamed schematic geometry (no timestamps, no post text, no market names).
import React from "react";
import { Svg, Lb, Big, TickRing, W, rp, lerp, EIO, GOLD, TEAL, Pulse, Link, POS, C, fmtN, count } from "../motifs";
import { QMark } from "../story";
import { Pop, PPill } from "./08";
import { SRC } from "../data";

/** posts → sec → mk10 · a stream of post cards (ROLL "12,045" from b[0] for 1.40 s), each pinned to a seconds ring, then fanned out to 10 futures nodes.
 *  b = [roll, trump, sec, second, mk10, ten, minute] */
export const Part2Data10: React.FC<{ t: number; b: number[]; roll: number }> = ({ t, b, roll }) => {
  const N = SRC.part2.posts, M = SRC.part2.markets; const v = Math.round(count(t, b[0], roll, N)); const landed = t >= b[0] + roll;
  const sx = 380, rx = 960, ry = 420, rR = 170, mx = 1530, my = 420, mR = 210;
  const ringE = rp(t, b[2] - 0.3, 0.6, EIO); const mkE = rp(t, b[4] - 0.2, 0.6, EIO);
  return <Svg>
    {/* card stream */}
    {Array.from({ length: 6 }, (_, k) => { const ph = ((t * 0.9) + k / 6) % 1; const y = lerp(120, 480, ph); const o = Math.sin(ph * Math.PI) * rp(t, 0, 0.4);
      return <g key={k} opacity={o} transform={`translate(${sx},${y}) rotate(${(k % 2 ? 1 : -1) * 3})`}>
        <rect x={-120} y={-34} width={240} height={68} rx={14} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeOpacity={0.7} strokeWidth={1.8} />
        <circle cx={-88} cy={0} r={14} fill="none" stroke={C.peach} strokeWidth={2} />
        <rect x={-62} y={-14} width={140} height={9} rx={4} fill={W(0.5)} /><rect x={-62} y={4} width={96} height={9} rx={4} fill={W(0.3)} />
      </g>; })}
    <g transform={`translate(${sx},600) scale(${landed ? 1 + 0.25 * Math.pow(1 - rp(t, b[0] + roll, 0.35, EIO), 2) : 1}) translate(${-sx},-600)`}>
      <Big x={sx} y={640} s={fmtN(v)} size={120} o={rp(t, b[0] - 0.1, 0.2)} /></g>
    {landed && <Pulse x={sx} y={600} t={t} at={b[0] + roll} c="#fff" R={240} n={2} />}
    <PPill t={t} at={b[1] - 0.2} x={sx} y={730} s="Trump posts" size={36} />
    {/* seconds ring */}
    <g opacity={ringE}>
      <TickRing x={rx} y={ry} r={rR} t={0} n={60} major={5} c={W(0.55)} spin={0} />
      {(() => { const a = -Math.PI / 2 + ((t * 6) % 60) / 60 * Math.PI * 2; return <line x1={rx} y1={ry} x2={rx + Math.cos(a) * (rR - 20)} y2={ry + Math.sin(a) * (rR - 20)} stroke={C.peach} strokeWidth={3} strokeLinecap="round" />; })()}
      <circle cx={rx} cy={ry} r={7} fill={C.peach} />
      {Array.from({ length: 14 }, (_, k) => { const a = -Math.PI / 2 + (((k * 23) % 60) / 60) * Math.PI * 2; const e = rp(t, b[2] + 0.2 + k * 0.12, 0.3);
        return <circle key={k} cx={rx + Math.cos(a) * (rR - 8)} cy={ry + Math.sin(a) * (rR - 8)} r={6} fill="#fff" opacity={e} />; })}
    </g>
    <Link x1={sx + 130} y1={300} x2={rx - rR - 20} y2={ry} t={t} at={b[2]} d={0.5} c={W(0.7)} bend={-0.15} />
    <PPill t={t} at={b[3] - 0.15} x={rx} y={ry + rR + 80} s="to the second" bg={C.peach} size={36} />
    {/* 10 futures nodes */}
    <g opacity={mkE}>
      {Array.from({ length: M }, (_, k) => { const a = -Math.PI / 2 + (k / M) * Math.PI * 2 + t * 0.05; const x = mx + Math.cos(a) * mR, y = my + Math.sin(a) * mR; const e = rp(t, b[4] + k * 0.08, 0.35);
        return <g key={k} opacity={e}>
          <circle cx={x} cy={y} r={24} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.2} />
          <TickRing x={x} y={y} r={32} t={t + k} n={12} major={3} c={W(0.35)} spin={k % 2 ? 40 : -40} />
          <Link x1={rx + rR + 10} y1={ry} x2={x - 26 * Math.cos(a)} y2={y - 26 * Math.sin(a)} t={t} at={b[4] + k * 0.08} d={0.4} c={TEAL} o={0.5} />
        </g>; })}
      <Pop x={mx} y={my} t={t} at={b[5] - 0.15}><Big x={mx} y={my + 30} s={`${M}`} size={130} c={GOLD} /></Pop>
      <Pop x={mx} y={my + 80} t={t} at={b[5]}><Lb x={mx} y={my + 80} s="futures" size={32} c="#fff" /></Pop>
    </g>
    <PPill t={t} at={b[6] - 0.15} x={mx} y={my + mR + 90} s="minute by minute" bg={TEAL} size={34} />
  </Svg>;
};

/** q · does the market move when he posts, or before? The post marker at the centre of a time axis; two candidate move markers (schematic order, no values).
 *  b = [posts, before] */
export const Q10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const y = 640, x0 = 300, x1 = 1620, px = 960, bx = 700;
  return <Svg>
    <QMark t={t} x={960} y={310} size={230} at={0} fs={false} />
    <line x1={x0} x2={lerp(x0, x1, rp(t, 0, 0.7, EIO))} y1={y} y2={y} stroke={W(0.5)} strokeWidth={1.6} />
    {Array.from({ length: 23 }, (_, i) => { const x = x0 + (i / 22) * (x1 - x0); return <line key={i} x1={x} x2={x} y1={y - (i % 5 ? 6 : 14)} y2={y + (i % 5 ? 6 : 14)} stroke={W(0.35)} opacity={rp(t, 0.1 + i * 0.02, 0.2)} />; })}
    <Pop x={px} y={y} t={t} at={0.3}>
      <rect x={px - 60} y={y - 120} width={120} height={56} rx={12} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2} />
      <rect x={px - 40} y={y - 100} width={80} height={8} rx={4} fill={W(0.5)} />
      <line x1={px} x2={px} y1={y - 64} y2={y} stroke="#fff" strokeWidth={2.4} />
      <circle cx={px} cy={y} r={10} fill="#fff" />
    </Pop>
    <g opacity={rp(t, b[0] - 0.1)}><circle cx={px} cy={y} r={30 + 4 * Math.sin(t * 5)} fill="none" stroke={POS} strokeWidth={3} strokeDasharray="5 6" />
      <PPill t={t} at={b[0] - 0.1} x={px + 220} y={y + 110} s="when he posts?" bg={POS} size={36} /></g>
    <g opacity={rp(t, b[1] - 0.1)}><circle cx={bx} cy={y} r={30 + 4 * Math.sin(t * 5 + 1)} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="5 6" />
      <Link x1={bx + 34} y1={y - 20} x2={px - 34} y2={y - 20} t={t} at={b[1]} d={0.4} c={GOLD} bend={0.2} />
      <PPill t={t} at={b[1] - 0.1} x={bx - 120} y={y + 110} s="or before?" bg={GOLD} size={36} /></g>
  </Svg>;
};
