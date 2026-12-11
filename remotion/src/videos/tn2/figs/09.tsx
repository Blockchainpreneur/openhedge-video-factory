// TN2 v1 · 09_close — the "?" closing figure: the box (a range) breathing, a push-up line entering it, "?" over it. No numbers.
import React from "react";
import { Svg, Pill, W, rp, lerp, EIO, POS, C } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings } from "../../orb2/figs/01";

type B = Record<string, number>;
export const BoxQ09: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0, 0.6, EIO); const x0 = 560, x1 = 1360, y0 = 330, y1 = 640; const br = 1 + 0.015 * Math.sin(t * 2.2);
  const push = rp(t, 0.05, 0.7, EIO); const zig = Array.from({ length: 9 }, (_, i) => [x0 + 40 + i * ((x1 - x0 - 80) / 8), (i % 2 ? y0 + 60 : y1 - 60) + 8 * Math.sin(t * 2 + i)] as const);
  const d = zig.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  return <Svg>
    <path d={`M200,${y1 + 240} L${x0 - 30},${y1 + 240} L${x0 - 30},${y0 - 120}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - push} opacity={0.8} />
    <g opacity={e} transform={`translate(${(x0 + x1) / 2},${(y0 + y1) / 2}) scale(${br}) translate(${-(x0 + x1) / 2},${-(y0 + y1) / 2})`}>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={10} fill="rgba(127,209,217,0.07)" stroke={POS} strokeWidth={2.6} strokeDasharray="12 9" strokeDashoffset={-t * 16} />
      <path d={d} fill="none" stroke={W(0.7)} strokeWidth={2.4} strokeLinejoin="round" opacity={0.7} />
    </g>
    <g opacity={rp(t, b.box - 0.1, 0.3)}><Pill x={960} y={900} s="the box" size={44} bg={POS} /></g>
    <QMark t={t} fs={false} at={Math.max(0.05, b.pay - 0.3)} x={960} y={500} size={330} />
    {t >= b.pay && <Rings x={960} y={500} t={t} at={b.pay} c={C.peach} R={380} n={3} />}
  </Svg>;
};
