// NEWS830 v1 · 14_close — local CTA pieces (the rest is reused, see acts/N14.tsx). NO code anywhere; the OpenHedge logo never shares a frame with another logo.
// RealHL14: Hyperliquid logo + "+1,600%" (narration) + abstract ledger rows (no values, no equity curve). Study14: part-2 numbers from SRC.part2 (9 · 1,000 · 3.58M)
// + the one survivor. Q14: the "?" hook. Like14: LikeFollow last + bye hit.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EIO, GOLD, TEAL, POS, NEG, C, Link, Pulse, TickRing, fmtN } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { LikeFollow } from "../../gpt2/figs/A13";

const P2 = SRC.part2;

/** uniform ledger rows (identical neutral glyphs) streaming up: "every trade is a row" (no values). */
const Ledger14: React.FC<{ t: number; x: number; y: number; w: number; n?: number; o?: number }> = ({ t, x, y, w, n = 9, o = 1 }) => {
  const rh = 54; const off = (t * 60) % rh;
  return <g opacity={o}>
    <defs><clipPath id="n14-ledger"><rect x={x - 40} y={y} width={w + 80} height={n * rh} /></clipPath></defs>
    <g clipPath="url(#n14-ledger)">{Array.from({ length: n + 1 }, (_, i) => { const yy = y + i * rh - off + rh / 2; const e = rp(t, i * 0.05, 0.25);
      return <g key={i} opacity={e}>
        <circle cx={x + 18} cy={yy} r={8} fill="none" stroke={TEAL} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((j) => <rect key={j} x={x + 50 + j * 112} y={yy - 6} width={94} height={12} rx={4} fill="none" stroke={W(0.35)} strokeWidth={1.4} />)}
      </g>; })}</g>
    <line x1={x - 40} x2={x + w + 40} y1={y} y2={y} stroke={W(0.3)} /><line x1={x - 40} x2={x + w + 40} y1={y + n * rh} y2={y + n * rh} stroke={W(0.3)} />
  </g>;
};

// ── real · OpenHedge's public account on Hyperliquid: ledger streams from the cue (data_stream), the Hyperliquid logo lands on "Hyperliquid", "+1,600%" small on "sixteen".
//   b = [public, hyperliquid, sixteen]
export const RealHL14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pub, hl, sixteen] = b;
  return <><Svg>
    <Ledger14 t={t} x={1000} y={250} w={620} />
    <Pill x={1310} y={800} s="every fill · public" size={32} o={rp(t, 0.3)} />
    <Pop x={500} y={520} t={t} at={pub - 0.1}><Pill x={500} y={520} s="our public account" size={38} /></Pop>
    <TickRing x={500} y={470} r={240} t={t} n={80} major={8} c={W(0.3)} e={rp(t, 0.1, 0.8)} />
    <g transform={`translate(500,660) scale(${t >= sixteen ? 0.9 + 0.1 * slam(t, sixteen) : 1}) translate(-500,-660)`}>
      <Big x={500} y={690} s="+1,600%" size={96} c={POS} o={rp(t, sixteen - 0.05, 0.25)} /></g>
    {t >= sixteen && <Rings x={500} y={660} t={t} at={sixteen} c={POS} R={260} n={2} />}
    <Link x1={760} y1={470} x2={960} y2={470} t={t} at={pub} d={0.5} c={TEAL} />
  </Svg>
    <LogoAt slug="hyperliquid" t={t} at={hl - 0.1} x={500} y={360} h={60} />
  </>;
};

const FIELD = Array.from({ length: P2.settings }, (_, i) => { const r = 250 * Math.sqrt((i + 0.5) / P2.settings); const a = i * 2.39996; return { x: Math.cos(a) * r, y: Math.sin(a) * r }; });
const SURV = 377;
const crown = (x: number, y: number, s: number) => `M${x - s},${y} L${x - s},${y - s * 0.9} L${x - s * 0.5},${y - s * 0.45} L${x},${y - s * 1.1} L${x + s * 0.5},${y - s * 0.45} L${x + s},${y - s * 0.9} L${x + s},${y} Z`;

// ── study → q · part 2: the day-trading study behind question 5 → 9 strategies (nodes) → ROLL 1,000 settings (1.0 s, dots fill) → "3.58M trades" slams
//   → the one survivor (gold dot + crown).  b = [five, n9, strategies, set, settings, m358, trades, surv, survivor]
export const Study14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [five, n9, strategies, set, settings, m358, trades, surv, survivor] = b; const CX = 640, CY = 470;
  const nSet = Math.round(t < set ? 0 : lerp(0, P2.settings, rp(t, set, 1.0, (x) => x))); const dimF = 1 - 0.65 * rp(t, surv, 0.4);
  const ga = rp(t, surv, 0.4); const sp = FIELD[SURV];
  return <Svg>
    <Pop x={CX} y={90} t={t} at={0.05} out={survivor - 0.4}><Pill x={CX} y={90} s="Part 2 · day-trading study" size={34} /></Pop>
    <Pop x={CX} y={860} t={t} at={five - 0.1}><Pill x={CX} y={860} s="question 5" bg={C.peach} size={34} /></Pop>
    <TickRing x={CX} y={CY} r={300} t={t} n={90} major={10} c={W(0.3)} e={rp(t, 0.1, 0.8)} />
    {/* 9 strategies */}
    {Array.from({ length: P2.strategies }, (_, k) => { const a = -Math.PI / 2 + (k / P2.strategies) * Math.PI * 2 + t * 0.05; const x = CX + Math.cos(a) * 330, y = CY + Math.sin(a) * 330;
      return <Pop key={k} x={x} y={y} t={t} at={n9 + k * 0.07}><circle cx={x} cy={y} r={20} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2.4} /><circle cx={x} cy={y} r={6} fill={GOLD} /></Pop>; })}
    {/* 1,000 settings fill */}
    <g opacity={dimF}>{FIELD.slice(0, nSet).map((p, i) => <circle key={i} cx={CX + p.x} cy={CY + p.y} r={3.4} fill="#fff" opacity={0.45 + 0.35 * Math.sin(t * 2 + i * 0.37)} />)}</g>
    {t >= set + 1 && t < set + 2.1 && <Rings x={CX} y={CY} t={t} at={set + 1} c="#fff" R={320} n={2} />}
    {/* the survivor */}
    {ga > 0 && <g opacity={ga}>
      <circle cx={CX + sp.x} cy={CY + sp.y} r={9} fill={GOLD} />
      <circle cx={CX + sp.x} cy={CY + sp.y} r={24 + 4 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeWidth={2.4} />
      <path d={crown(CX + sp.x, CY + sp.y - 34, 22 * (0.8 + 0.2 * c01((t - surv) * 3)))} fill={GOLD} fillOpacity={0.3} stroke={GOLD} strokeWidth={2.4} strokeLinejoin="round" />
    </g>}
    {t >= surv && <Rings x={CX + sp.x} y={CY + sp.y} t={t} at={surv} c={GOLD} R={220} n={3} />}
    {/* the stats column */}
    <Pop x={1380} y={230} t={t} at={n9}><Big x={1400} y={280} s={String(P2.strategies)} size={130} c={GOLD} a="end" /></Pop>
    <Pop x={1520} y={250} t={t} at={strategies - 0.1}><Lb x={1440} y={262} s="strategies" size={40} c="#fff" a="start" /></Pop>
    <g transform={`translate(1340,460) scale(${t >= set + 1 ? 0.9 + 0.1 * slam(t, set + 1) : 1}) translate(-1340,-460)`}>
      <Big x={1400} y={510} s={fmtN(nSet)} size={130} c="#fff" a="end" o={rp(t, set - 0.05, 0.2)} /></g>
    <Pop x={1520} y={480} t={t} at={settings - 0.1}><Lb x={1440} y={492} s="settings" size={40} c="#fff" a="start" /></Pop>
    <g transform={`translate(1340,690) scale(${t >= m358 ? 0.9 + 0.1 * slam(t, m358) : 1}) translate(-1340,-690)`}>
      <Big x={1400} y={740} s={`${P2.trades}M`} size={130} c={POS} a="end" o={rp(t, m358 - 0.05, 0.2)} /></g>
    {t >= m358 && t < m358 + 1.2 && <Rings x={1300} y={700} t={t} at={m358} c={POS} R={300} n={3} />}
    <Pop x={1520} y={710} t={t} at={trades - 0.1}><Lb x={1440} y={722} s="trades" size={40} c="#fff" a="start" /></Pop>
    <Link x1={CX + 320} y1={CY} x2={1060} y2={470} t={t} at={set} d={0.5} c={W(0.5)} />
    <Pop x={CX} y={90} t={t} at={survivor - 0.1}><Pill x={CX} y={90 + drift(t, 0, 3)} s="the survivor" bg={GOLD} size={38} /></Pop>
  </Svg>;
};

// ── q · "Part two shows how it was built, and what it's doing right now." → the "?" + two pills, the survivor dot orbiting.  b = [built, now]
export const Q14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [built, now] = b; const a = t * 1.1;
  return <Svg>
    <QMark t={t} x={960} y={400} size={300} at={0.05} fs={false} />
    <circle cx={960 + Math.cos(a) * 260} cy={400 + Math.sin(a) * 260} r={10} fill={GOLD} />
    <circle cx={960} cy={400} r={260} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeWidth={1.5} strokeDasharray="3 9" />
    <Pop x={560} y={780} t={t} at={built - 0.1}><Pill x={560} y={780 + drift(t, 0, 3)} s="how it was built" size={40} /></Pop>
    <Pop x={1360} y={780} t={t} at={now - 0.1}><Pill x={1360} y={780 + drift(t, 2, 3)} s="what it's doing now" bg={POS} size={40} /></Pop>
    {t >= built && t < built + 1.1 && <Rings x={560} y={780} t={t} at={built} c="#fff" R={200} n={2} />}
    {t >= now && t < now + 1.1 && <Rings x={1360} y={780} t={t} at={now} c={POS} R={200} n={2} />}
  </Svg>;
};

// ── like → end · like & follow LAST (LikeFollow) + "quant finance" / "model training" pills; bye = ding: rings on the follow ring + "see you in Part 2".
//   b = [follow, quant, model, bye]
export const Like14: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [follow, quant, model, bye] = b;
  return <>
    <LikeFollow t={t} bL={0.4} bF={follow} />
    <Svg>
      {t >= 0.4 && t < 1.6 && <Rings x={760} y={470} t={t} at={0.4} c={NEG} R={280} n={3} />}
      <Pop x={640} y={130} t={t} at={quant - 0.1}><Pill x={640} y={130} s="quant finance" size={30} /></Pop>
      <Pop x={1180} y={130} t={t} at={model - 0.1}><Pill x={1180} y={130} s="model training" size={30} /></Pop>
      {t >= bye && <><Rings x={1280} y={470} t={t} at={bye} c={C.peach} R={300} n={3} /><Halo x={1280} y={470} t={t} at={bye + 0.3} c={C.peach} r0={130} R={160} /></>}
      <Pop x={1280} y={260} t={t} at={bye}><Pill x={1280} y={260} s="see you in Part 2" bg={C.peach} size={32} /></Pop>
      <Pulse x={1280} y={470} t={t} at={follow} c={C.peach} R={200} n={2} />
    </Svg>
  </>;
};
