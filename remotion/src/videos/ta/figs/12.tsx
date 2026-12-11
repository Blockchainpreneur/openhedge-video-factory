// TA v1 · 12_close — part-2 figures (the CTA figures are reused filter-free and code-free from ../../exits1/figs/11).
// Fixed 2-week hold → flip: random entries · real exits → every textbook exit → 10× → the death cross loses to a random date. No numbers except "2 weeks" and "10×".
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Big, Pill, dr, Glow, path, W, Die, CrossRing, rp, lerp, rng, EIO, GOLD } from "../motifs";
import { PX } from "./11";

type P = readonly [number, number];
const X0 = 200, X1 = 1720, YC = 400, AMP = 170;
const ENTRY = [12, 38, 61, 88, 112, 140, 166, 190];
const RAND = [25, 47, 70, 101, 120, 150, 178, 199];
const EXIT = [9, 22, 6, 30, 14, 4, 18, 11]; // illustrative exit lengths (in path steps)
const HOLD = 10;
const xi = (i: number) => X0 + (i / (PX.length - 1)) * (X1 - X0);

/** Price path whose wiggle grows with `wild` (0..1): "no matter what the chart did". */
const priceP = (wild: number, t: number) => PX.map((v, i) => [xi(i), YC - v * AMP - wild * Math.sin(i * 0.45 + t * 3) * 60 * Math.sin(i * 0.07)] as P);

// ═════════ part2 / held · the part that still bugs me: every trade held a FIXED two weeks, whatever the chart did.
//   b = [bugs, held, fixed, two, nomatter]
export const HoldFixed: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const ch = rp(t, b[1] - 0.2, 0.9, EIO); const fx = rp(t, b[2], 0.5); const wild = rp(t, b[4], 1.0, EIO); const pp = priceP(wild, t);
  const q = rp(t, 0.1, 0.5) * (1 - rp(t, b[1] - 0.2, 0.4));
  return <Svg>
    {/* the single fixed bar + "?" before the chart arrives */}
    <g opacity={q}><rect x={760} y={430} width={400} height={44} rx={22} fill="none" stroke={GOLD} strokeWidth={2.5} />
      {Array.from({ length: HOLD + 1 }, (_, k) => <line key={k} x1={760 + k * 40} x2={760 + k * 40} y1={420} y2={484} stroke={GOLD} strokeOpacity={0.6} strokeWidth={1.4} />)}
      <text x={960} y={360} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={170} fontWeight={300} opacity={0.6 + 0.4 * rp(t, b[0], 0.4)}>?</text></g>
    <g opacity={ch}>
      <Glow d={path(pp.slice(0, Math.max(2, Math.round(pp.length * ch))))} c={W(0.85)} sw={2.2} />
      {ENTRY.map((e, k) => { const on = rp(t, b[1] + k * 0.12, 0.3); const x0 = xi(e), x1 = xi(e + HOLD); const y = 700;
        return <g key={k} opacity={on}><circle cx={pp[e][0]} cy={pp[e][1]} r={8} fill={GOLD} /><line x1={x0} x2={x0} y1={pp[e][1] + 12} y2={y - 18} stroke={GOLD} strokeOpacity={0.35} strokeDasharray="2 6" />
          <rect x={x0} y={y - 16} width={x1 - x0} height={32} rx={16} fill={GOLD} fillOpacity={0.08 + 0.12 * fx} stroke={GOLD} strokeWidth={2} /></g>; })}
    </g>
    <Pill x={960} y={800} s="fixed" bg={GOLD} size={32} o={fx * (1 - rp(t, b[3], 0.3))} />
    <Pill x={960} y={800} s="2 weeks · every trade" bg={GOLD} size={32} o={rp(t, b[3])} />
  </Svg>;
};

// ═════════ flip / rnd / exits · part 2 flips it: the fixed bars flip over; entries jump to random dates (die); every bar ends at a real exit.
//   b = [flip, random, real]
export const FlipExits: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const pp = priceP(0.2, t); const fl = rp(t, b[0], 0.6, EIO); const rn = rp(t, b[1] - 0.1, 0.7, EIO); const re = rp(t, b[2] - 0.1, 0.8, EIO);
  const sy = Math.cos(Math.PI * fl); const y = 700;
  return <Svg>
    <Glow d={path(pp)} c={W(0.75)} sw={2} />
    {ENTRY.map((e0, k) => { const e = Math.round(lerp(e0, RAND[k], rn)); const L = Math.round(lerp(HOLD, EXIT[k], re)); const ex = Math.min(PX.length - 1, e + L);
      const x0 = xi(e), x1 = xi(ex); const col = re > 0.5 ? POS : GOLD;
      return <g key={k}>
        <circle cx={pp[e][0]} cy={pp[e][1]} r={8} fill={rn > 0.5 ? POS : GOLD} />
        {re > 0.3 && <g opacity={re}><line x1={pp[ex][0]} x2={pp[ex][0]} y1={pp[ex][1] - 22} y2={pp[ex][1] + 22} stroke={NEG} strokeWidth={4} strokeLinecap="round" /></g>}
        <g transform={`translate(0,${y}) scale(1,${Math.abs(sy) < 0.05 ? 0.05 : sy}) translate(0,${-y})`}>
          <rect x={x0} y={y - 16} width={Math.max(8, x1 - x0)} height={32} rx={16} fill={col} fillOpacity={0.12} stroke={col} strokeWidth={2} /></g>
        <line x1={x1} x2={x1} y1={pp[ex][1] + 24} y2={y - 18} stroke={NEG} strokeOpacity={0.35 * re} strokeDasharray="2 6" />
      </g>; })}
    <Die x={260} y={180} s={110} t={t} face={3} c={POS} o={rn} />
    <Pill x={620} y={820} s="random entries" bg={POS} size={32} o={rp(t, b[1])} />
    <Pill x={1300} y={820} s="real exits" bg={NEG} size={32} o={rp(t, b[2])} />
    <g opacity={rp(t, 0.1) * (1 - rn)}><path d="M1660,150 A60,60 0 1 1 1560,110" fill="none" stroke="#fff" strokeWidth={3} /><path d="M1548,92 L1560,110 L1580,98" fill="none" stroke="#fff" strokeWidth={3} /></g>
  </Svg>;
};

// ═════════ ways · every trade sold every way the textbooks teach: one entry, a fan of exit paths; a textbook glyph on "textbooks".  b = [sold, textbooks]
const FAN = [{ s: "stop loss", c: NEG }, { s: "trailing stop", c: C.peach }, { s: "take profit", c: POS }, { s: "death cross", c: NEG }, { s: "time stop", c: GOLD }];
export const ExitFan: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const ex = 380, ey = 470; const bk = rp(t, b[1], 0.5);
  return <Svg>
    <circle cx={ex} cy={ey} r={14} fill={POS} /><circle cx={ex} cy={ey} r={14 + 40 * ((t * 0.8) % 1)} fill="none" stroke={POS} opacity={1 - ((t * 0.8) % 1)} />
    {FAN.map((f, k) => { const a = lerp(-0.34, 0.34, k / (FAN.length - 1)); const L = 820 + (k % 2) * 110; const e = rp(t, b[0] - 0.5 + k * 0.18, 0.6, EIO);
      const q = rng(k + 5); const pts = Array.from({ length: 40 }, (_, i) => { const u = i / 39; return [ex + Math.cos(a) * L * u, ey + Math.sin(a) * L * u + Math.sin(u * 9 + k) * 14 * u + (q() - 0.5) * 6] as P; });
      const end = pts[39];
      return <g key={k} opacity={e > 0 ? 1 : 0}>{dr(path(pts), e, f.c, 2.4)}
        {e >= 1 && <><line x1={end[0]} x2={end[0]} y1={end[1] - 18} y2={end[1] + 18} stroke={f.c} strokeWidth={4} strokeLinecap="round" /><Pill x={end[0] + 20 + f.s.length * 8.4 + 22} y={end[1]} s={f.s} bg={f.c} size={26} /></>}</g>; })}
    <g opacity={bk} transform="translate(380,250)">
      <path d="M-80,-50 Q-40,-66 0,-50 Q40,-66 80,-50 L80,50 Q40,34 0,50 Q-40,34 -80,50 Z" fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} /><line x1={0} x2={0} y1={-50} y2={50} stroke="#fff" strokeWidth={1.6} />
      {[-26, -10, 6, 22].map((y, j) => <g key={j}><line x1={-66} x2={-14} y1={y} y2={y} stroke={W(0.5)} strokeWidth={1.4} /><line x1={14} x2={66} y1={y} y2={y} stroke={W(0.5)} strokeWidth={1.4} /></g>)}</g>
  </Svg>;
};

// ═════════ dc · the most famous sell signal (death cross ring) < a random date (mint die).  b = [sell, loses, random]
export const CrossLoses: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const ls = rp(t, b[1], 0.4, EIO); const dz = rp(t, b[2] - 0.4, 0.5, EIO);
  return <Svg>
    <CrossRing x={620} y={440} r={260} t={t} e={rp(t, 0, 0.9, EIO)} hit={b[0]} />
    <Pill x={620} y={800} s="death cross" bg={NEG} size={32} o={rp(t, 0.4)} />
    <g opacity={ls}><Big x={1050} y={500} s="<" size={170} c="#fff" /></g>
    <Die x={1420} y={440} s={200} t={t} face={4} c={POS} o={dz} />
    <Pill x={1420} y={800} s="random date" bg={POS} size={32} o={rp(t, b[2])} />
    {dz > 0 && [0, 1, 2].map((k) => { const ph = ((t - b[2]) * 0.6 + k / 3) % 1; return ph > 0 ? <circle key={k} cx={1420} cy={440} r={150 + ph * 140} fill="none" stroke={POS} strokeOpacity={0.4 * (1 - ph) * dz} strokeWidth={2} /> : null; })}
  </Svg>;
};

