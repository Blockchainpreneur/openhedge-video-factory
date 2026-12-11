// v6 · 10_bounce — RoundTrip relabelled for the v6 sentence ("about half a tick per trade, before costs").
import React from "react";
import { POS, NEG } from "../../../style/tokens";
import { rp, lerp, Tag, EIO } from "../hooks";
import { Svg, L, Hero, Arrow } from "./A08";

const Ladder: React.FC<{ x: number; y0: number; u: number; n: number }> = ({ x, y0, u, n }) => <g>
  <line x1={x} x2={x} y1={y0 + u} y2={y0 - n * u} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
  {Array.from({ length: 2 * n + 3 }, (_, i) => { const k = i / 2 - 1; return <line key={i} x1={x - (i % 2 ? 10 : 22)} x2={x + (i % 2 ? 10 : 22)} y1={y0 - k * u} y2={y0 - k * u} stroke="#fff" strokeOpacity={i % 2 ? 0.3 : 0.65} strokeWidth={2} />; })}
</g>;
export const RoundTripV6: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const x = 760, y0 = 640, u = 150; const buy = rp(t, 0.2, 0.6, EIO), sell = rp(t, beats[0], 0.6, EIO), hl = rp(t, beats[1], 0.5), gl = rp(t, beats[2], 0.5);
  return <Svg>
    <Ladder x={x} y0={y0} u={u} n={2} />
    {[0, 1, 2].map((k) => <L key={k} x={x - 40} y={y0 - k * u + 10} s={k ? `+${k} tick` : "0"} a="end" size={28} />)}
    <Arrow x1={x - 400} y1={y0} x2={lerp(x - 400, x - 26, buy)} y2={y0} c={POS} w={5} /><L x={x - 400} y={y0 - 24} s="buy" a="start" c={POS} o={buy} />
    <Arrow x1={x + 26} y1={y0 - u / 2} x2={lerp(x + 26, x + 400, sell)} y2={y0 - u / 2} c={NEG} w={5} o={sell} /><L x={x + 400} y={y0 - u / 2 - 24} s="sell" a="end" c={NEG} o={sell} />
    <g opacity={hl}><rect x={x + 60} y={y0 - u / 2} width={46} height={u / 2} rx={8} fill={POS} /><Hero x={x + 140} y={y0 + 120} s="+½ tick" size={110} c={POS} a="start" /></g>
    <L x={x + 146} y={y0 + 170} s="per trade · before costs" a="start" o={gl} />
    <Tag x={x} y={200} s="ZN · ZB" size={30} o={rp(t, 0.2)} />
  </Svg>;
};
