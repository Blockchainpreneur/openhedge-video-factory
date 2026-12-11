// V6 · 08_direction — new figures (b3). Reused v5 figures come from figs/A08 and figs/A06.
import React from "react";
import { POS, NEG } from "../../../style/tokens";
import { rp, EIO } from "../hooks";
import { Svg, L, Big, P, wedge, W } from "./A05";

// fifty / right — the edge: a disc split 50.75 / 49.25 (v5 Coin, re-timed). The number lands on the spoken word (b[0]); the 2.7° sliver is magnified at b[1].
export const CoinV6: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 620, cy = 500, R = 300; const a0 = -Math.PI / 2; const sw = rp(t, 0.1, 1.2, EIO); const win = 0.5075; const aw = a0 + win * Math.PI * 2 * sw; const mag = rp(t, b[1], 0.6, EIO);
  const half = a0 + Math.PI; const [hx, hy] = P(half, R, cx, cy); const num = rp(t, b[0], 0.5);
  const spin = (t * 40) % 360;
  return <Svg>
    {Array.from({ length: 120 }, (_, i) => { const a = (i / 120) * Math.PI * 2 + (spin * Math.PI) / 180 * 0.1; const [x0, y0] = P(a, R + 18, cx, cy), [x1, y1] = P(a, R + (i % 10 ? 28 : 40), cx, cy); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(i % 10 ? 0.3 : 0.7)} strokeWidth={i % 10 ? 1 : 2.2} opacity={sw} />; })}
    <path d={wedge(cx, cy, R, a0, aw)} fill={POS} fillOpacity={0.75} />
    <path d={wedge(cx, cy, R, aw, a0 + Math.PI * 2 * sw)} fill={NEG} fillOpacity={0.6} />
    <line x1={cx} y1={cy - R - 50} x2={cx} y2={cy + R + 50} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" opacity={rp(t, 0.6)} />
    <g opacity={mag}><circle cx={hx} cy={hy} r={44} fill="none" stroke="#fff" strokeWidth={3} /><line x1={hx + 40} y1={hy + 16} x2={1090} y2={750} stroke={W(0.5)} />
      <g transform="translate(1100 760)"><path d="M0,0 L260,0" stroke="#fff" strokeWidth={2} strokeDasharray="6 6" /><path d={`M0,0 L${260 * Math.cos(0.0471 * 8)},${-260 * Math.sin(0.0471 * 8)}`} stroke="#fff" strokeWidth={2} />
        <path d={`M0,0 L260,0 A260 260 0 0 0 ${260 * Math.cos(0.0471 * 8)},${-260 * Math.sin(0.0471 * 8)} Z`} fill={POS} fillOpacity={0.75} /><L x={300} y={-40} s="2.7°" c={POS} size={40} a="start" /><L x={300} y={0} s="× 8" size={26} a="start" /></g></g>
    <g opacity={num}><Big x={1060} y={380} s="50.75%" size={150} c={POS} />
      <L x={1066} y={440} s="right" a="start" size={30} c={POS} /><L x={1260} y={440} s="49.25% wrong" a="start" size={30} c={NEG} /></g>
  </Svg>;
};
