// TN3 v1 · 09_close — closing figures: Q09 (the table breathing + "?"), Fwd3 (EMPTY dashed months: fresh data, real costs, month by month — never filled). No numbers.
import React from "react";
import { Svg, Pill, Lb, W, rp, lerp, EIO, EZ, POS, C } from "../../bots/motifs";
import { TEAL } from "../../gpt2/hooks";
import { QMark } from "../../bots/story";
import { Rings } from "../../orb2/figs/01";
import { QTable } from "../kit";

type B = Record<string, number>;
export const Q09: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0, 0.7, EIO); const br = 1 + 0.015 * Math.sin(t * 2.2);
  return <Svg>
    <g transform={`translate(960,470) scale(${br}) translate(-960,-470)`}><QTable t={t} x={640} y={170} w={640} h={600} rows={40} e={e} hl={13} hlE={0.6 + 0.4 * Math.sin(t * 3)} headers={false} /></g>
    <g opacity={rp(t, b.table - 0.1, 0.3)}><Pill x={960} y={880} s="the table" size={44} bg={POS} /></g>
    <QMark t={t} fs={false} at={Math.max(0.05, b.win - 0.3)} x={1500} y={470} size={300} />
    {t >= b.win && <Rings x={1500} y={470} t={t} at={b.win} c={C.peach} R={340} n={3} />}
  </Svg>;
};
export const Fwd3: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const Y = 560, NOW = 300; const run = (t * 0.6) % 1;
  return <Svg>
    <line x1={110} x2={NOW} y1={Y} y2={Y} stroke={W(0.55)} strokeWidth={3} />
    <g opacity={rp(t, 0.1, 0.4)}><line x1={NOW} x2={NOW} y1={Y - 90} y2={Y + 90} stroke={C.peach} strokeWidth={3} /><Lb x={NOW} y={Y + 150} s="now" size={32} c={C.peach} /></g>
    <line x1={NOW} x2={1800} y1={Y} y2={Y} stroke={W(0.3)} strokeWidth={1.6} strokeDasharray="4 10" />
    {Array.from({ length: 12 }, (_, i) => { const k = rp(t, 0.15 + i * 0.2, 0.35, EZ); return <rect key={i} x={NOW + 90 + i * 118} y={Y - 60 + (1 - k) * 20} width={72} height={120} rx={10} fill="none" stroke={TEAL} strokeWidth={2.4} strokeDasharray="8 7" strokeDashoffset={-t * 12} opacity={k * 0.8} />; })}
    <circle cx={lerp(NOW, 1780, run)} cy={Y} r={6} fill={C.peach} opacity={0.8} />
    <g opacity={rp(t, b.fresh - 0.1, 0.3)}><Pill x={760} y={330} s="fresh data" size={42} bg={TEAL} /></g>
    <g opacity={rp(t, b.costs - 0.1, 0.3)}><Pill x={1260} y={330} s="real costs" size={42} /></g>
    <g opacity={rp(t, b.month - 0.1, 0.3)}><Pill x={1000} y={820} s="month by month" size={42} /></g>
    {t >= b.costs && <Rings x={1260} y={330} t={t} at={b.costs} c="#fff" R={160} n={2} />}
  </Svg>;
};
