// AISYSTEM v1 · 15_close — local CTA pieces (the rest is reused from the verified news830 close wiring; see acts/A15.tsx). NO code anywhere; the OpenHedge mark
// never shares a frame with another logo (RealHL15 shows only the Hyperliquid mark, filter-free via MaskLogo).
// Printed numbers: +1,600% (narration) · 1,000 (SRC.part2.settings; narration "a thousand day-trading strategies") · 3.58M (SRC.part2.trades) · 10 futures markets (narration).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EIO, GOLD, TEAL, POS, NEG, C, Link, Pulse, TickRing, fmtN } from "../motifs";
import { SRC } from "../data";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { MaskLogo } from "../../exits1/figs/10";
import { LikeFollow } from "../../gpt2/figs/A13";

const P2 = SRC.part2;
const scaleAt = (x: number, y: number, s: number) => `translate(${x},${y}) scale(${s}) translate(${-x},${-y})`;

/** uniform ledger rows (identical neutral glyphs) streaming up: "every trade is a row" (no values). */
const Ledger15: React.FC<{ t: number; x: number; y: number; w: number; n?: number; o?: number }> = ({ t, x, y, w, n = 9, o = 1 }) => {
  const rh = 54; const off = (t * 60) % rh;
  return <g opacity={o}>
    <defs><clipPath id="a15-ledger"><rect x={x - 40} y={y} width={w + 80} height={n * rh} /></clipPath></defs>
    <g clipPath="url(#a15-ledger)">{Array.from({ length: n + 1 }, (_, i) => { const yy = y + i * rh - off + rh / 2; const e = rp(t, i * 0.05, 0.25);
      return <g key={i} opacity={e}>
        <circle cx={x + 18} cy={yy} r={8} fill="none" stroke={TEAL} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((j) => <rect key={j} x={x + 50 + j * 112} y={yy - 6} width={94} height={12} rx={4} fill="none" stroke={W(0.35)} strokeWidth={1.4} />)}
      </g>; })}</g>
    <line x1={x - 40} x2={x + w + 40} y1={y} y2={y} stroke={W(0.3)} /><line x1={x - 40} x2={x + w + 40} y1={y + n * rh} y2={y + n * rh} stroke={W(0.3)} />
  </g>;
};

// ── real · the public account on Hyperliquid: ledger streams from the cue (data_stream), the logo lands on "Hyperliquid", "+1,600%" on "sixteen".  b = [public, hyperliquid, sixteen]
export const RealHL15: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pub, hl, sixteen] = b;
  return <><Svg>
    <Ledger15 t={t} x={1000} y={250} w={620} />
    <Pill x={1310} y={800} s="every fill · public" size={32} o={rp(t, 0.3)} />
    <Pop x={500} y={300} t={t} at={pub - 0.1}><Pill x={500} y={300} s="public account" size={38} /></Pop>
    <TickRing x={500} y={470} r={240} t={t} n={80} major={8} c={W(0.3)} e={rp(t, 0.1, 0.8)} />
    <g transform={scaleAt(500, 660, t >= sixteen ? 0.9 + 0.1 * slam(t, sixteen) : 1)}><Big x={500} y={700} s="+1,600%" size={96} c={POS} o={rp(t, sixteen - 0.05, 0.25)} /></g>
    {t >= sixteen && <Rings x={500} y={660} t={t} at={sixteen} c={POS} R={260} n={2} />}
    <Link x1={760} y1={470} x2={960} y2={470} t={t} at={pub} d={0.5} c={TEAL} />
  </Svg>
    <MaskLogo file="hyperliquid.png" x={500} y={400} h={60} ar={1114 / 225} o={rp(t, hl - 0.1, 0.5)} />
  </>;
};

const FIELD = Array.from({ length: P2.settings }, (_, i) => { const r = 250 * Math.sqrt((i + 0.5) / P2.settings); const a = i * 2.39996; return { x: Math.cos(a) * r, y: Math.sin(a) * r }; });
const SURV = 377;
const crown = (x: number, y: number, s: number) => `M${x - s},${y} L${x - s},${y - s * 0.9} L${x - s * 0.5},${y - s * 0.45} L${x},${y - s * 1.1} L${x + s * 0.5},${y - s * 0.45} L${x + s},${y - s * 0.9} L${x + s},${y} Z`;
const Padlock: React.FC<{ x: number; y: number; e: number; c?: string }> = ({ x, y, e, c = "#fff" }) => e <= 0 ? null :
  <g transform={`translate(${x},${y})`} opacity={c01(e * 2)}>
    <path d={`M-26,0 L-26,${-26 - 20 * (1 - c01(e))} A26,26 0 0 1 26,${-26 - 20 * (1 - c01(e))} L26,${-20 * (1 - c01(e))}`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" />
    <rect x={-40} y={0} width={80} height={60} rx={10} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={4} /><circle cx={0} cy={26} r={7} fill={c} /></g>;

// ── k1000 … notai · part 2: ROLL "1,000" (exactly 1.0 s, dots fill, lands + rings = impact_soft) → "3.58M trades" slams on m358 → "10 futures markets" (10 rings)
//   + lock "settings frozen" → the one survivor crowned ON surv (ding) while the rest dim → "not AI".  b = [m358, frz, frozen, surv, notai]
export const Part2Study15: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [m358, frz, frozen, surv, notai] = b; const CX = 600, CY = 480;
  const nSet = Math.round(lerp(0, P2.settings, rp(t, 0, 1.0, (x) => x))); const dimF = 1 - 0.7 * rp(t, surv, 0.4); const ga = rp(t, surv, 0.35); const sp = FIELD[SURV];
  const lk = rp(t, frozen - 0.1, 0.4, EIO);
  return <Svg>
    <TickRing x={CX} y={CY} r={290} t={t} n={90} major={10} c={W(0.3)} e={rp(t, 0, 0.6)} />
    <g opacity={dimF}>{FIELD.slice(0, nSet).map((p, i) => <circle key={i} cx={CX + p.x} cy={CY + p.y} r={3.4} fill="#fff" opacity={0.45 + 0.35 * Math.sin(t * 2 + i * 0.37)} />)}</g>
    {t >= 1 && t < 2.2 && <Rings x={CX} y={CY} t={t} at={1} c="#fff" R={320} n={2} />}
    {lk > 0 && <circle cx={CX} cy={CY} r={312} fill="none" stroke={TEAL} strokeWidth={3} strokeDasharray="6 10" pathLength={1000} strokeDashoffset={1000 * (1 - lk)} transform={`rotate(${t * 4} ${CX} ${CY})`} />}
    <Padlock x={CX} y={CY - 330} e={lk} c={TEAL} />
    {ga > 0 && <g opacity={ga}>
      <circle cx={CX + sp.x} cy={CY + sp.y} r={10} fill={GOLD} />
      <circle cx={CX + sp.x} cy={CY + sp.y} r={26 + 4 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeWidth={2.6} />
      <path d={crown(CX + sp.x, CY + sp.y - 36, 24 * (0.8 + 0.2 * c01((t - surv) * 3)))} fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={2.6} strokeLinejoin="round" />
    </g>}
    {t >= surv && <><Rings x={CX + sp.x} y={CY + sp.y} t={t} at={surv} c={GOLD} R={240} n={3} /><Halo x={CX + sp.x} y={CY + sp.y} t={t} at={surv + 0.05} c={GOLD} r0={30} R={120} /></>}
    <Pop x={CX} y={58} t={t} at={0.05} out={surv - 0.2}><Pill x={CX} y={58} s="Part 2" size={34} /></Pop>
    <Pop x={CX} y={58} t={t} at={surv}><Pill x={CX} y={58 + drift(t, 0, 3)} s="one survives" bg={GOLD} size={38} /></Pop>
    <Pop x={CX} y={862} t={t} at={notai}><Pill x={CX} y={862 + drift(t, 1, 3)} s="not AI" bg={NEG} size={44} /></Pop>
    {t >= notai && t < notai + 1.2 && <Rings x={CX} y={862} t={t} at={notai} c={NEG} R={200} n={2} />}
    {/* stats column */}
    <g transform={scaleAt(1240, 230, t >= 1 ? 0.9 + 0.1 * slam(t, 1) : 1)}><Big x={1420} y={280} s={fmtN(nSet)} size={130} c="#fff" a="end" o={rp(t, 0, 0.15)} /></g>
    <Pop x={1540} y={250} t={t} at={0.35}><Lb x={1450} y={238} s="day-trading" size={36} c={W(0.8)} a="start" /><Lb x={1450} y={280} s="strategies" size={40} c="#fff" a="start" /></Pop>
    <g transform={scaleAt(1240, 450, t >= m358 ? 0.9 + 0.1 * slam(t, m358) : 1)}><Big x={1420} y={500} s={`${P2.trades}M`} size={130} c={POS} a="end" o={rp(t, m358 - 0.05, 0.2)} /></g>
    {t >= m358 && t < m358 + 1.2 && <Rings x={1240} y={460} t={t} at={m358} c={POS} R={300} n={3} />}
    <Pop x={1520} y={480} t={t} at={m358 + 0.6}><Lb x={1450} y={490} s="trades" size={40} c="#fff" a="start" /></Pop>
    <g transform={scaleAt(1340, 660, t >= frz ? 0.9 + 0.1 * slam(t, frz) : 1)}><Big x={1420} y={700} s="10" size={130} c={TEAL} a="end" o={rp(t, frz - 0.05, 0.2)} /></g>
    <Pop x={1540} y={680} t={t} at={frz + 0.3}><Lb x={1450} y={660} s="futures" size={36} c={W(0.8)} a="start" /><Lb x={1450} y={702} s="markets" size={40} c="#fff" a="start" /></Pop>
    {Array.from({ length: 10 }, (_, k) => { const x = 1130 + k * 68, y = 780; const e = rp(t, frz + 0.1 + k * 0.06, 0.3);
      return e > 0 ? <g key={k} opacity={e}><circle cx={x} cy={y} r={20 * e + 1.5 * Math.sin(t * 3 + k)} fill="rgba(4,9,13,0.6)" stroke={lk > 0.5 ? TEAL : W(0.7)} strokeWidth={2.2} />
        <circle cx={x} cy={y} r={5} fill={TEAL} /></g> : null; })}
    <Pop x={1440} y={860} t={t} at={frozen}><Pill x={1440} y={860} s="settings frozen" bg={TEAL} size={34} /></Pop>
    <Link x1={CX + 300} y1={CY - 60} x2={1060} y2={260} t={t} at={0.2} d={0.5} c={W(0.5)} />
    <Link x1={CX + 300} y1={CY + 20} x2={1060} y2={470} t={t} at={m358} d={0.5} c={POS} />
    <Pulse x={CX} y={CY} t={t} at={0} c={W(0.4)} R={300} n={2} />
  </Svg>;
};

// ── like → end · like & follow LAST (the heart pops ON the cue) + "quant finance" / "model training"; bye: rings on the follow ring + "see you in Part 2".
//   b = [follow, quant, model, bye]
export const Like15: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [follow, quant, model, bye] = b;
  return <>
    <LikeFollow t={t} bL={0.12} bF={follow} />
    <Svg>
      {t < 1.3 && <Rings x={760} y={470} t={t} at={0.05} c={NEG} R={300} n={3} />}
      <Pop x={640} y={130} t={t} at={quant - 0.1}><Pill x={640} y={130} s="quant finance" size={32} /></Pop>
      <Pop x={1180} y={130} t={t} at={model - 0.1}><Pill x={1180} y={130} s="model training" size={32} /></Pop>
      {t >= bye && <><Rings x={1280} y={470} t={t} at={bye} c={C.peach} R={300} n={3} /><Halo x={1280} y={470} t={t} at={bye + 0.3} c={C.peach} r0={130} R={160} /></>}
      <Pop x={1280} y={260} t={t} at={bye}><Pill x={1280} y={260} s="see you in Part 2" bg={C.peach} size={34} /></Pop>
      <Pulse x={1280} y={470} t={t} at={follow} c={C.peach} R={200} n={2} />
    </Svg>
  </>;
};
