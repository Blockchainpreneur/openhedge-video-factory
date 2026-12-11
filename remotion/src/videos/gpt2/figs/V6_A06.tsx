// V6 · 06_train — new figures (b3). Reused v5 figures come from figs/A05.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, EIO, TEAL } from "../hooks";
import { Svg, L, Big, W } from "./A05";

// judge — a score only means something against a reference. Above: the 64-word distribution (uniform → the counting rule's peaked one);
// below: cross-entropy axis in bits; the gap between model and reference collapses when the reference becomes a real rule.
export const Yardstick: React.FC<{ t: number; b?: number[] }> = ({ t, b = [1.5] }) => {
  const x0 = 300, x1 = 1620, ya = 760; const X = (bits: number) => x0 + (bits / 6.5) * (x1 - x0);
  const ax = rp(t, 0, 0.6, EIO); const m = rp(t, b[0], 1.1, EIO); const ref = lerp(6, 3.8647, m); const model = 3.8644;
  // 64 bars: uniform (H = 6 bits) morphing to a peaked, fat-tailed shape (illustrative)
  const peak = Array.from({ length: 64 }, (_, i) => { const z = (i - 31.5) / 6.5; return Math.exp(-Math.abs(z) * 1.25) + 0.02; }); const ps = peak.reduce((a, v) => a + v, 0);
  const bw = 15, bx0 = 960 - 32 * bw, by = 520, hk = 2600;
  const gapE = rp(t, 0.5, 0.6, EIO);
  return <Svg>
    {peak.map((p, i) => { const pu = 1 / 64, pr = p / ps; const h = lerp(pu, pr, m) * hk * ax; return <rect key={i} x={bx0 + i * bw + 2} y={by - h} width={bw - 4} height={h} rx={3} fill={i === 31 || i === 32 ? C.peach : W(0.55)} fillOpacity={0.35 + 0.5 * m} />; })}
    <line x1={bx0} x2={bx0 + 64 * bw} y1={by + 4} y2={by + 4} stroke={W(0.4)} />
    <L x={bx0 - 20} y={by + 10} s="P(word)" a="end" size={26} o={ax} />
    <L x={bx0 + 64 * bw + 20} y={by + 10} s="64 words" a="start" size={26} o={ax} />
    <L x={960} y={150} s="H = −Σ p log₂ p" size={44} c="#fff" o={rp(t, 0.2)} />
    {/* bits axis */}
    <g opacity={ax}><line x1={x0} x2={x1} y1={ya} y2={ya} stroke={W(0.5)} strokeWidth={2} />
      {[0, 1, 2, 3, 4, 5, 6].map((k) => <g key={k}><line x1={X(k)} x2={X(k)} y1={ya} y2={ya + 12} stroke={W(0.6)} /><L x={X(k)} y={ya + 46} s={`${k}`} size={26} /></g>)}
      <L x={x1 + 24} y={ya + 8} s="bits / min" a="start" size={26} /></g>
    {/* reference marker slides from log2 64 to the counting rule */}
    <g><line x1={X(ref)} x2={X(ref)} y1={ya - 90} y2={ya} stroke={m > 0.5 ? TEAL : "#fff"} strokeWidth={3} /><circle cx={X(ref)} cy={ya} r={12} fill={m > 0.5 ? TEAL : "#fff"} />
      <L x={X(ref) + (m > 0.5 ? 26 : 0)} y={ya - 104} s={m > 0.5 ? "counting rule" : "log₂ 64 = 6"} size={30} c={m > 0.5 ? TEAL : "#fff"} a={m > 0.5 ? "start" : "middle"} /></g>
    <g><line x1={X(model)} x2={X(model)} y1={ya} y2={ya + 80} stroke={C.peach} strokeWidth={3} /><circle cx={X(model)} cy={ya} r={12} fill={C.peach} /><L x={X(model) - 20} y={ya + 110} s="model" size={30} c={C.peach} a="end" /></g>
    {/* the gap = what the score is worth */}
    <g opacity={gapE}><rect x={X(model)} y={ya - 34} width={Math.max(3, X(ref) - X(model))} height={20} rx={10} fill={m > 0.5 ? NEG : POS} opacity={0.8} />
      <Big x={1560} y={300} s={m > 0.5 ? "Δ → 0" : "Δ"} size={110} c={m > 0.5 ? NEG : POS} a="end" /></g>
  </Svg>;
};
