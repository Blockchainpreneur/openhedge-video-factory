// TN1B v2 · 10_cta (28.6 s) — the ONLY CTA. hard: daily calendar ring + steady line vs flinch · algo: the four rules flow into a circuit chip
// · sp..: OpenHedge globe (LogoAt, HTML — rendered by the act next to this SVG) + "S&P 500" plate, chips "optimized algorithmically" / "variable leverage",
// "target 42%/yr" (mint) + "target, not a promise" (grey, kept to the end), "openhedge.xyz" pill, ↓ "link in description", founder line, like + follow LAST.
// NEVER: indicators (90-day average, volume, volatility), the referral code, "done for you", Hyperliquid.
import React from "react";
import { Svg, Lb, Big, Pill, TickRing, dr, Glow, W, rp, lerp, c01, rng, EZ, EIO, POS, NEG, C, display } from "../../bots/motifs";
import { Rings } from "../../orb2/figs/01";
import { Amb, Hits, Flow, slamS } from "../../tn1/figs/01";
import { B, circ, OPill, Pop, Check, BigAt, Arrow } from "./04";
import { RuleGlyph } from "./09";

// ───────────────────────── hard · every single day, without flinching ─────────────────────────
export const Hard10: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const CX = 600, CY = 470, R = 220; const e = rp(T, 0, 0.8, EZ); const N = 30; const rate = 8.5;
  const lit = T < b.hard ? 0 : Math.min(N, Math.floor((T - b.hard) * rate) + 1);
  const st = rp(T, 1.0, 2.4, EZ); const fl = rp(T, 1.3, 2.4, EZ); const jerk = rp(T, b.flinch, 0.3, EZ);
  const steady: string = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return `${i ? "L" : "M"}${(1010 + 700 * u).toFixed(1)},${(370 - 60 * u).toFixed(1)}`; }).join(" ");
  const flinch: string = Array.from({ length: 81 }, (_, i) => { const u = i / 80; const r = rng(i + 9)(); const big = u > 0.55 && u < 0.75 ? jerk * 120 * Math.sin(u * 90) : 0;
    return `${i ? "L" : "M"}${(1010 + 700 * u).toFixed(1)},${(620 - 30 * u + (r - 0.5) * 34 + big).toFixed(1)}`; }).join(" ");
  return <Svg>
    <Amb t={T} o={0.65} />
    <g opacity={e}>
      {[16, 8].map((g, i) => <circle key={i} cx={CX} cy={CY} r={R + g} fill="none" stroke={POS} strokeOpacity={0.05 + i * 0.05} strokeWidth={2} />)}
      {dr(circ(CX, CY, R), e, W(0.7), 2)}
      <TickRing x={CX} y={CY} r={R + 30} t={T} n={N * 4} major={4} c={W(0.4)} o={0.7} spin={3} e={e} />
      {Array.from({ length: N }, (_, k) => { const a = (k / N) * Math.PI * 2 - Math.PI / 2; const on = k < lit; const x = CX + R * Math.cos(a), y = CY + R * Math.sin(a); const fresh = on && k === lit - 1;
        return <g key={k}><circle cx={x} cy={y} r={on ? 9 : 5} fill={on ? POS : W(0.35)} />{fresh && <circle cx={x} cy={y} r={22} fill="none" stroke={POS} strokeWidth={2} opacity={0.7} />}</g>; })}
      {/* today's mark: a sweep hand + a check that re-ticks each day */}
      {lit > 0 && (() => { const a = ((lit - 1) / N) * Math.PI * 2 - Math.PI / 2; return <g><line x1={CX} y1={CY} x2={CX + (R - 30) * Math.cos(a)} y2={CY + (R - 30) * Math.sin(a)} stroke={POS} strokeWidth={2.4} strokeLinecap="round" /><circle cx={CX} cy={CY} r={10} fill={POS} /></g>; })()}
      <Check T={T} at={b.day} x={CX} y={CY + 80} r={30} />
    </g>
    {/* steady hand vs flinch */}
    <Lb x={1010} y={300} s="steady" size={30} c={POS} a="start" o={rp(T, 1.0, 0.5)} />
    <Glow d={steady} c={POS} sw={3} e={st} />
    <Lb x={1010} y={545} s="flinch" size={30} c={jerk > 0.3 ? NEG : W(0.65)} a="start" o={rp(T, 1.3, 0.5)} />
    <g opacity={1 - jerk}>{dr(flinch, fl, W(0.55), 2.2)}</g>
    {jerk > 0 && <g opacity={jerk}><Glow d={flinch} c={NEG} sw={2.4} e={fl} /></g>}
    <Hits t={T} list={[[b.hard, CX, CY, POS, 260], [b.every, CX, CY, POS, 300], [b.day, CX, CY, POS, 320], [b.flinch, 1500, 620, NEG, 200]]} />
  </Svg>;
};

// ───────────────────────── algo · the rules feed an algorithm ─────────────────────────
const GX = [330, 330, 330, 330], GY = [230, 390, 550, 710];
export const Algo10: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const KX = 1150, KY = 470, S = 140; const ce = rp(T, b.algo + 0.2, 0.8, EZ); const on = rp(T, b.algorithm, 0.5, EZ);
  const traces = ["M-140,-80 L-60,-80 L-60,-30", "M-140,0 L-50,0", "M-140,80 L-60,80 L-60,30", "M140,-60 L60,-60 L60,-20", "M140,60 L60,60 L60,20", "M-20,-140 L-20,-50", "M20,140 L20,50"];
  return <Svg>
    <Amb t={T} o={0.6} />
    {GY.map((y, i) => { const e = rp(T, b.algo + i * 0.12, 0.5, EZ); return <g key={i} opacity={e} transform={`translate(${GX[i]},${y}) scale(${0.42 * (0.8 + 0.2 * e)})`}>
      <circle r={170} fill="rgba(4,9,13,0.6)" stroke={W(0.45)} strokeWidth={4} /><RuleGlyph i={i} e={e} t={T} /></g>; })}
    {GY.map((y, i) => <Flow key={i} t={T} a={[GX[i] + 80, y]} b={[KX - S, KY - 60 + 40 * i]} t0={b.algo + 0.4 + i * 0.1} t1={b.end - 0.2} c={i === 2 ? NEG : POS} n={8} dur={0.8} lift={30} />)}
    <g transform={`translate(${KX},${KY}) scale(${0.85 + 0.15 * ce})`} opacity={ce}>
      {[18, 9].map((g, i) => <rect key={i} x={-S - g} y={-S - g} width={2 * (S + g)} height={2 * (S + g)} rx={26 + g} fill="none" stroke={POS} strokeOpacity={(0.05 + i * 0.06) * (0.4 + on)} strokeWidth={2} />)}
      <rect x={-S} y={-S} width={2 * S} height={2 * S} rx={26} fill="rgba(4,9,13,0.7)" stroke={on > 0 ? POS : W(0.7)} strokeWidth={2.6} />
      {Array.from({ length: 7 }, (_, k) => { const o = -S + 35 + k * ((2 * S - 70) / 6); return <g key={k} stroke={W(0.55)} strokeWidth={3} strokeLinecap="round">
        <line x1={o} x2={o} y1={-S} y2={-S - 26} /><line x1={o} x2={o} y1={S} y2={S + 26} /><line x1={-S} x2={-S - 26} y1={o} y2={o} /><line x1={S} x2={S + 26} y1={o} y2={o} /></g>; })}
      {traces.map((d, k) => <g key={k}>{dr(d, rp(T, b.algo + 0.4 + k * 0.08, 0.5), on > 0 ? POS : W(0.45), 2)}
        {on > 0 && <path d={d} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeDasharray="4 46" strokeDashoffset={-(T - b.algorithm) * 140 - k * 13} opacity={on} />}</g>)}
      <rect x={-46} y={-46} width={92} height={92} rx={14} fill={on > 0 ? "rgba(166,235,197,0.22)" : "none"} stroke={on > 0 ? POS : W(0.6)} strokeWidth={2.4} />
      <TickRing x={0} y={0} r={66} t={T} n={48} major={6} c={on > 0 ? POS : W(0.4)} o={0.8} spin={30} />
      {on > 0 && [0, 1, 2].map((k) => { const ph = ((T - b.algorithm) * 0.9 + k / 3) % 1; return <rect key={k} x={-S - ph * 90} y={-S - ph * 90} width={2 * (S + ph * 90)} height={2 * (S + ph * 90)} rx={26 + ph * 40} fill="none" stroke={POS} strokeOpacity={0.35 * (1 - ph)} strokeWidth={2} />; })}
    </g>
    <Hits t={T} list={[[b.algorithm, KX, KY, POS, 340]]} />
  </Svg>;
};

// ───────────────────────── sp → like · the CTA ─────────────────────────
const Thumb: React.FC<{ c: string }> = ({ c }) => <g fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
  <rect x={-52} y={-4} width={22} height={62} rx={4} />
  <path d="M-30,0 L-6,-30 Q2,-58 18,-50 Q28,-42 20,-10 L48,-10 Q62,-8 58,8 L50,48 Q46,58 34,58 L-30,58" /></g>;
const Follow: React.FC<{ c: string }> = ({ c }) => <g fill="none" stroke={c} strokeWidth={4} strokeLinecap="round">
  <circle cx={-14} cy={-22} r={22} /><path d="M-56,50 Q-56,8 -14,8 Q28,8 28,50" /><path d="M48,-14 L48,22 M30,4 L66,4" stroke={POS} /></g>;
export const Cta10: React.FC<{ T: number; b: B }> = ({ T, b }) => {
  const lg = rp(T, b.oh, 0.7, EZ); const like = rp(T, b.like, 0.5, EZ);
  const arrowE = rp(T, b.link, 0.5, EZ); const bob = 8 * Math.sin((T - b.link) * 5);
  return <Svg>
    <Amb t={T} o={0.5} />
    {/* orbit ellipses around the logo lockup */}
    {lg > 0 && <g opacity={lg}>{[0, 1].map((k) => <ellipse key={k} cx={960} cy={120} rx={300 + 40 * k} ry={64 + 14 * k} fill="none" stroke={k ? W(0.18) : POS} strokeOpacity={k ? 1 : 0.35} strokeWidth={1.4} strokeDasharray={k ? "3 8" : undefined} />)}
      {[0, 1, 2].map((k) => { const a = T * (0.9 + 0.2 * k) + k * 2.1; return <circle key={k} cx={960 + (300 + 40 * (k % 2)) * Math.cos(a)} cy={120 + (64 + 14 * (k % 2)) * Math.sin(a)} r={4} fill={k === 1 ? "#fff" : POS} />; })}</g>}
    {/* S&P 500 plate with a tiny index line */}
    <Pop T={T} at={b.snp} x={960} y={258}>
      <rect x={-230} y={-48} width={460} height={96} rx={20} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.2} />
      <rect x={-238} y={-56} width={476} height={112} rx={26} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={2} />
      <text x={0} y={20} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={58} fontWeight={400}>S&amp;P 500</text>
    </Pop>
    <Pop T={T} at={b.opt} x={700} y={372}><Pill x={0} y={0} s="optimized algorithmically" size={32} /></Pop>
    <Pop T={T} at={b.lev} x={1300} y={372}><Pill x={0} y={0} s="variable leverage" size={32} /></Pop>
    {/* target (mint) + the grey qualifier right under it — both stay to the end */}
    {T >= b.tgt && <g>{[0, 1].map((k) => { const ph = ((T - b.tgt) * 0.5 + k / 2) % 1; return <ellipse key={k} cx={960} cy={482} rx={440 + ph * 120} ry={80 + ph * 40} fill="none" stroke={POS} strokeOpacity={0.22 * (1 - ph)} strokeWidth={1.6} />; })}</g>}
    <BigAt T={T} at={b.tgt} x={960} y={522} s="target 42%/yr" size={118} c={POS} />
    <Pop T={T} at={b.risk} x={960} y={596}><Lb x={0} y={0} s="target, not a promise" size={36} c={W(0.6)} /></Pop>
    <Pop T={T} at={b.apply} x={960} y={700}><Pill x={0} y={0} s="openhedge.xyz" size={50} /></Pop>
    {arrowE > 0 && <g opacity={arrowE}><g transform={`translate(0,${bob})`}><Arrow x={760} y={756} len={62} c="#fff" e={arrowE} /></g>
      <Lb x={800} y={804} s="link in description" size={32} c={W(0.82)} a="start" /></g>}
    <Pop T={T} at={b.fnd} x={960} y={872}><Lb x={0} y={0} s="founder · not financial advice" size={28} c={W(0.5)} /></Pop>
    {/* like + follow, LAST */}
    {like > 0 && <g>
      <g transform={`translate(270,470) scale(${slamS(T, b.like)})`}><circle r={100} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} /><TickRing x={0} y={0} r={118} t={T} n={60} major={6} c={POS} o={0.7} spin={20} /><Thumb c="#fff" /></g>
      <Pop T={T} at={b.like + 0.1} x={270} y={630}><Pill x={0} y={0} s="like" size={32} /></Pop>
      {T >= b.follow - 0.05 && <g transform={`translate(1650,470) scale(${slamS(T, b.follow)})`}><circle r={100} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} /><TickRing x={0} y={0} r={118} t={T} n={60} major={6} c={POS} o={0.7} spin={-20} /><Follow c="#fff" /></g>}
      <Pop T={T} at={b.follow + 0.1} x={1650} y={630}><Pill x={0} y={0} s="follow" size={32} /></Pop>
    </g>}
    <Hits t={T} list={[[b.oh, 960, 120, POS, 300], [b.like, 270, 470, POS, 220], [b.follow, 1650, 470, POS, 220]]} />
  </Svg>;
};
