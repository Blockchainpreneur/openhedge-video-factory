// CONGRESS v1 · 11_close — new native figures for the part-2 tease (filter-free except the SEC seal via LogoAt, allowed as-is). No code anywhere.
// Printed numbers: 4,212 hedge-fund deals, 2001 (SRC.part2). No portrait and no politician's name here (the close carries the OpenHedge logo).
// PDF sheets, fund nodes and the paper card are unnamed schematic geometry.
import React from "react";
import { Svg, Lb, Big, TickRing, W, rp, lerp, EIO, EZ, GOLD, TEAL, C, fmtN, count, Pulse, Link, PdfStack } from "../motifs";
import { QMark } from "../story";
import { Pop, PPill } from "../../knew/figs/08";
import { Rings } from "../../orb2/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";

/** pol → funds → n4212 ROLL 1.4 s → sec → paper paper_slide.  b = [pdfs, funds, n4212, sec, filings, paper, two(thousand one)] */
export const Part2Data11: React.FC<{ t: number; b: number[]; roll: number }> = ({ t, b, roll }) => {
  const N = SRC.part2.deals; const v = Math.round(count(t, b[2], roll, N)); const landed = t >= b[2] + roll;
  const fx = 1010, fy = 360, fr = 150; const fe = rp(t, b[1] - 0.2, 0.6, EIO);
  const sl = rp(t, b[5], 0.55, EIO); const px = 1540, py = 640;
  return <><Svg>
    {/* politicians' PDFs (no faces, no names) */}
    <PdfStack t={t} x={450} y={360} n={7} e={rp(t, 0, 0.9, EIO)} o={1 - 0.5 * rp(t, b[1], 0.6)} />
    <PPill x={450} y={600} s="politicians" t={t} at={0.1} size={32} />
    <PPill x={450} y={670} s="PDFs" t={t} at={b[0] - 0.1} size={32} />
    {/* hedge funds file too: a ring of unnamed fund nodes */}
    <g opacity={fe}>
      <TickRing x={fx} y={fy} r={fr + 24} t={t} n={90} major={9} c={W(0.3)} spin={5} e={fe} />
      {Array.from({ length: 12 }, (_, k) => { const a = -Math.PI / 2 + (k / 12) * Math.PI * 2 + t * 0.12; const x = fx + Math.cos(a) * fr, y = fy + Math.sin(a) * fr; const e = rp(t, b[1] + k * 0.05, 0.3, EZ);
        return <g key={k} opacity={e} transform={`translate(${x},${y}) scale(${e})`}><rect x={-16} y={-16} width={32} height={32} rx={6} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2.2} /></g>; })}
      <circle cx={fx} cy={fy} r={14 + 3 * Math.sin(t * 4)} fill={GOLD} />
    </g>
    <Link x1={720} y1={300} x2={fx - fr - 30} y2={fy} t={t} at={b[1]} d={0.5} c={W(0.7)} />
    <PPill x={fx} y={140} s="hedge funds" t={t} at={b[1] + 0.1} bg={GOLD} size={34} />
    <g transform={`translate(${fx},640) scale(${landed ? 1 + 0.2 * Math.pow(1 - rp(t, b[2] + roll, 0.35, EIO), 2) : 1}) translate(${-fx},-640)`}>
      <Big x={fx} y={680} s={fmtN(v)} size={120} o={rp(t, b[2] - 0.1, 0.2)} /></g>
    {landed && <Pulse x={fx} y={640} t={t} at={b[2] + roll} c="#fff" R={300} n={2} />}
    <PPill x={fx} y={770} s="hedge fund deals" t={t} at={b[2] + 0.6} size={34} />
    {/* SEC filings → the deals */}
    <Link x1={px - 120} y1={290} x2={fx + fr + 40} y2={fy} t={t} at={b[3] + 0.2} d={0.5} c={TEAL} />
    <PPill x={px} y={420} s="SEC filings" t={t} at={b[4] - 0.1} bg={TEAL} size={34} />
    {/* 2001 paper card slides in */}
    <g transform={`translate(${lerp(500, 0, sl)},0)`} opacity={sl}>
      <path d={`M${px - 170},${py - 80} H${px + 130} L${px + 170},${py - 40} V${py + 80} H${px - 170} Z`} fill="rgba(4,9,13,0.6)" stroke={W(0.65)} strokeWidth={2} />
      {[0, 1].map((j) => <line key={j} x1={px - 140} x2={px + (j ? 40 : 120)} y1={py - 46 + j * 22} y2={py - 46 + j * 22} stroke={W(0.3)} strokeWidth={1.4} />)}
      <Lb x={px - 140} y={py + 58} s="paper" size={30} c={W(0.75)} a="start" />
    </g>
    <Pop x={px + 60} y={py + 30} t={t} at={b[6] - 0.1}><Big x={px + 60} y={py + 58} s={`${SRC.part2.paperYear}`} size={72} c={C.peach} /></Pop>
    {t >= b[6] && <Rings x={px + 60} y={py + 30} t={t} at={b[6]} c={C.peach} R={200} n={2} />}
  </Svg>
    <LogoAt slug="sec" t={t} at={b[3] - 0.1} x={px} y={280} h={170} />
  </>;
};

/** q tension: does the trick still work? A 2001 → now axis, the "?" swells over it.  b = [still] */
export const Q11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const y = 700, x0 = 420, x1 = 1500;
  return <Svg>
    <QMark t={t} x={960} y={360} size={260} at={0} fs={false} />
    <line x1={x0} x2={lerp(x0, x1, rp(t, 0, 0.7, EIO))} y1={y} y2={y} stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="6 8" />
    <circle cx={x0} cy={y} r={10} fill={C.peach} />
    <Lb x={x0} y={y + 52} s={`${SRC.part2.paperYear}`} size={34} c={C.peach} />
    <circle cx={x1} cy={y} r={10 + 3 * Math.sin(t * 5)} fill="none" stroke="#fff" strokeWidth={2.4} opacity={rp(t, 0.5)} />
    <Lb x={x1} y={y + 52} s="now" size={34} c="#fff" o={rp(t, 0.5)} />
    <PPill x={960} y={820} s="still work?" t={t} at={b[0] - 0.1} bg={C.peach} size={40} />
  </Svg>;
};
