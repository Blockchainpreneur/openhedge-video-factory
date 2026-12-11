// QM v1 · 12_recap — native figures: the fine print as 4 small icons, and the small motif strips under the 4 promises.
// Printed numbers: 12 (strict.versions). No OpenHedge logo here.
import React from "react";
import { display, POS, NEG } from "../../../style/tokens";
import { TEAL } from "../../gpt2/hooks";
import { Svg, Lb, Big, Pill, dr, TickRing, W, rp, lerp, EIO, GOLD, SeerCandle, TrendHero } from "../motifs";
import { PlugSocket } from "../../carry2/figs/05";
import { RuleCard, NotEq } from "./11";
import { SRC } from "../data";

const XS = [330, 750, 1170, 1590];

/** Gold asterisk badge (fine print). */
const Ast: React.FC<{ x: number; y: number; e: number; t: number }> = ({ x, y, e, t }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) rotate(${t * 30}) scale(${e})`}>{[0, 1, 2].map((k) => <line key={k} x1={0} y1={-18} x2={0} y2={18} stroke={GOLD} strokeWidth={5} strokeLinecap="round" transform={`rotate(${k * 60})`} />)}</g>;

// ═════════ fine · the fine print: rules ≠ his trading · Nasdaq venues only · random gap n.s. · 12 versions tried.
//   b = [his, not, nas, only, sig, significant, v12, twelve]
export const FinePrint4: React.FC<{ t: number; b: [number, number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const y = 490, r = 125; const cur = b.filter((x, k) => k % 2 === 0 && t >= x - 0.05).length - 1;
  const labels = ["published rules", "Nasdaq venues", "not significant", `${SRC.strict.versions} versions`];
  return <Svg>
    <Pill x={960} y={150} s="fine print" size={32} o={rp(t, 0.1)} />
    <Ast x={1112} y={150} e={rp(t, 0.3, 0.4)} t={t} />
    {XS.map((x, i) => { const e = rp(t, b[2 * i] - 0.1, 0.5, EIO); const m = rp(t, b[2 * i + 1] - 0.1, 0.4, EIO); const f = cur === i ? 1 : 0.55;
      if (e <= 0) return null;
      return <g key={i} opacity={e * f} transform={`translate(0,${(1 - e) * 30})`}>
        <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={cur === i ? GOLD : W(0.35)} strokeWidth={cur === i ? 2.6 : 1.5} />
        <TickRing x={x} y={y} r={r + 12} t={t} n={48} major={4} c={W(0.3)} spin={i % 2 ? -4 : 4} />
        {i === 0 && <g><RuleCard x={x - 38} y={y} w={90} h={120} e={e} />
          <NotEq x={x + 52} y={y} s={56} c={NEG} o={m} /></g>}
        {i === 1 && <g>{Array.from({ length: 6 }, (_, k) => { const a = -Math.PI / 2 + (k / 6) * Math.PI * 2; const nx = x + Math.cos(a) * 70, ny = y + Math.sin(a) * 70; const on = k === 0;
          return <circle key={k} cx={nx} cy={ny} r={on ? 14 : 10} fill={on ? TEAL : "none"} stroke={on ? TEAL : W(0.6)} strokeWidth={2} strokeDasharray={on ? undefined : "3 4"} opacity={on ? 1 : 1 - 0.75 * m} />; })}
          <line x1={x} y1={y} x2={x} y2={y - 56} stroke={TEAL} strokeWidth={2} /><circle cx={x} cy={y} r={6} fill={TEAL} /></g>}
        {i === 2 && <g>{[[-26, POS, 0.42], [26, GOLD, 0.5]].map(([dy, col, w], k) => { const yy = y - 20 + (dy as number); const hw = (w as number) * 160;
          return <g key={k}><line x1={x - hw} x2={x + hw} y1={yy} y2={yy} stroke={col as string} strokeWidth={3} /><line x1={x - hw} x2={x - hw} y1={yy - 10} y2={yy + 10} stroke={col as string} strokeWidth={3} /><line x1={x + hw} x2={x + hw} y1={yy - 10} y2={yy + 10} stroke={col as string} strokeWidth={3} /><circle cx={x + (k ? -8 : 10)} cy={yy} r={8} fill={col as string} /></g>; })}
          <Lb x={x} y={y + 76} s="n.s." size={44} c={GOLD} o={m} /></g>}
        {i === 3 && <g>{Array.from({ length: 12 }, (_, k) => { const a = -Math.PI / 2 + (k / 12) * Math.PI * 2; const g = k === 4; return <circle key={k} cx={x + Math.cos(a) * 84} cy={y + Math.sin(a) * 84} r={g ? 11 : 7} fill={g ? GOLD : W(0.55)} opacity={rp(t, b[6] + k * 0.04, 0.2)} />; })}
          <Big x={x} y={y + 30} s={`${SRC.strict.versions}`} size={86} o={m} /></g>}
        <Lb x={x} y={y + r + 66} s={labels[i]} size={30} c="#fff" o={rp(t, b[2 * i] + 0.2)} />
        <Ast x={x + 94} y={y - 94} e={m} t={t} />
      </g>; })}
  </Svg>;
};

// ═════════ prom · small motif strips under the promises: </> coded · seer candle (stop first) · trend hero (filter + exits) · plug.
//   win = local start of p1..p4;  b = [coded, sees, first, market, exits, plug]
export const PromiseStrips12: React.FC<{ t: number; win: [number, number, number, number]; b: [number, number, number, number, number, number] }> = ({ t, win, b }) => {
  const y = 800; const vis = (i: number) => rp(t, win[i] - 0.1, 0.4) * (i < 3 ? 1 - 0.6 * rp(t, win[i + 1] - 0.3, 0.3) : 1);
  return <Svg>
    {vis(0) > 0 && <g opacity={vis(0)}><text x={XS[0]} y={y + 22} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={64}>{"</>"}</text>
      {dr(`M${XS[0] - 70},${y + 46} H${XS[0] + 70}`, rp(t, b[0], 0.6, EIO), POS, 4)}</g>}
    {vis(1) > 0 && <g opacity={vis(1)}><SeerCandle x={XS[1]} y={y - 6} s={62} t={t} entry={0.22} reveal={rp(t, b[1] - 0.1, 0.8)} sweep={false} />
      {rp(t, b[2] - 0.1, 0.4) > 0 && <circle cx={XS[1]} cy={y - 6 + 31} r={lerp(30, 16, rp(t, b[2] - 0.1, 0.4))} fill="none" stroke={GOLD} strokeWidth={3} />}</g>}
    {vis(2) > 0 && <g opacity={vis(2)}><TrendHero x={XS[2]} y={y} w={300} h={100} t={t} e={Math.min(0.88, rp(t, b[3] - 0.4, 1.2))} shade={0.45 * rp(t, b[3], 0.6)} />
      {rp(t, b[4] - 0.1, 0.4) > 0 && <circle cx={XS[2] + 120} cy={y - 40} r={9} fill={POS} opacity={rp(t, b[4] - 0.1, 0.4)} />}</g>}
    {vis(3) > 0 && <g opacity={vis(3)}><PlugSocket x={XS[3] + 20} y={y} s={rp(t, b[5] - 0.3, 0.4, EIO)} click={Math.max(0, Math.min(1, (t - b[5]) / 0.8))} k={0.32} /></g>}
  </Svg>;
};
