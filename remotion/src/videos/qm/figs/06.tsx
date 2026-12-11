// QM v1 · 06_filter — Question 2, his market filter: TrendHero shaded (inside 1.01 mint) vs outside (0.83 coral) on a PF axis with the 1.00 line,
// losing → break-even, break-even ≠ tens of millions (monogram ring), the lemonade stand, his sizing (0.25% risk, max 20% per stock),
// the equity curve $100,000 → $376,922 (18.2%/yr) vs the Nasdaq-100 (18.8%/yr), the script + magnifier on "own".
import React from "react";
import { display, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { fmtN } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, TrendHero, W, rp, lerp, c01, rng, EZ, EIO, GOLD } from "../motifs";
import { SRC } from "../data";
import { Check, Monogram } from "./04";

// replica of TrendHero's deterministic path (seed 11) so we can mark days on it
const heroData = (seed: number, w: number, h: number) => { const N = 160, Rn = rng(seed); let v = 0; const px: number[] = [];
  for (let i = 0; i <= N; i++) { v += (Rn() - 0.46) * 0.9 + Math.sin(i / 17) * 0.25; px.push(v); }
  const ma = (k: number) => px.map((_, i) => { const a = px.slice(Math.max(0, i - k + 1), i + 1); return a.reduce((s, z) => s + z, 0) / a.length; });
  const m10 = ma(10), m20 = ma(20); const lo = Math.min(...px), hi = Math.max(...px);
  const X = (i: number) => -w / 2 + (i / N) * w, Y = (z: number) => h / 2 - ((z - lo) / (hi - lo)) * h;
  const mom = px.map((_, i) => i > 20 && m10[i] > m20[i] && m10[i] > m10[i - 1] && m20[i] > m20[i - 1]);
  return { N, px, X, Y, mom }; };

/** PF axis with the gold 1.00 break-even line. x0..x1 ↔ lo..hi. */
const PfAxis = (p: { x0: number; x1: number; y: number; lo: number; hi: number; e: number; ticks: number[]; up?: number }) => { const X = (v: number) => lerp(p.x0, p.x1, (v - p.lo) / (p.hi - p.lo));
  return <g opacity={p.e}>
    <line x1={p.x0} x2={p.x1} y1={p.y} y2={p.y} stroke={W(0.45)} strokeWidth={1.4} />
    {p.ticks.map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={p.y - 8} y2={p.y + 8} stroke={W(0.5)} /><Lb x={X(v)} y={p.y + 44} s={v.toFixed(1)} size={26} o={0.6} /></g>)}
    <line x1={X(1)} x2={X(1)} y1={p.y - (p.up ?? 120)} y2={p.y + 20} stroke={GOLD} strokeWidth={2} strokeDasharray="5 6" />
  </g>; };

// ── in / out / most · hero shaded; breakouts on momentum days → 1.01 (mint); outside days coral → 0.83; losses pulse; "no trend".
//    b = [momentum, breakouts, one0, oneLand, out, e0, eLand, losses, trending]
const HW6 = 1300, HH6 = 300, HX = 960, HY = 330; const HD = heroData(11, HW6, HH6);
export const Filter: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMom, bBr, o0, oL, bOut, e0, eL, bLoss, bTr] = b; const sh = rp(t, bMom, 0.6); const out = rp(t, bOut, 0.6); const loss = rp(t, bLoss, 0.5);
  const v1 = count(t, o0, oL - o0, SRC.dailyMomentum.inside, 0.9); const v2 = count(t, e0, eL - e0, SRC.dailyMomentum.outside, 0.93);
  const AX0 = 360, AX1 = 1560, AY = 790, lo = 0.75, hi = 1.1; const X = (v: number) => lerp(AX0, AX1, (v - lo) / (hi - lo));
  const brIn = HD.mom.map((m, i) => m && i % 9 === 0); const brOut = HD.mom.map((m, i) => !m && i > 20 && i % 11 === 0);
  return <Svg>
    <g transform={`translate(${HX},${HY})`}>
      {out > 0 && HD.mom.map((m, i) => !m && i > 20 ? <line key={i} x1={HD.X(i)} x2={HD.X(i)} y1={-HH6 / 2 - 20} y2={HH6 / 2 + 20} stroke={NEG} strokeOpacity={(0.12 + 0.1 * loss * (0.5 + 0.5 * Math.sin(t * 5))) * out} strokeWidth={HW6 / HD.N * 0.8} /> : null)}
    </g>
    <TrendHero x={HX} y={HY} w={HW6} h={HH6} t={t} e={rp(t, 0, 1.2, EIO)} shade={sh} />
    <g transform={`translate(${HX},${HY})`}>
      {brIn.map((k, i) => k ? <circle key={i} cx={HD.X(i)} cy={HD.Y(HD.px[i])} r={7} fill={POS} opacity={rp(t, bBr + (i / 160) * 0.6, 0.3)} /> : null)}
      {brOut.map((k, i) => k ? <circle key={i} cx={HD.X(i)} cy={HD.Y(HD.px[i])} r={7} fill={NEG} opacity={rp(t, bOut + (i / 160) * 0.6, 0.3)} /> : null)}
    </g>
    <g opacity={sh}><Pill x={560} y={130} s="momentum market" bg={POS} size={28} /></g>
    <g opacity={rp(t, bTr, 0.4)}><Pill x={1360} y={130} s="no trend" bg={NEG} size={28} /></g>
    <PfAxis x0={AX0} x1={AX1} y={AY} lo={lo} hi={hi} e={rp(t, o0 - 0.6, 0.5)} ticks={[0.8, 0.9, 1.1]} up={24} />
    <Lb x={X(1)} y={AY + 48} s="1.00" size={28} c={GOLD} o={rp(t, o0 - 0.6, 0.5)} />
    {t > o0 && <><circle cx={X(v1)} cy={AY} r={12} fill={POS} /><Big x={X(v1)} y={AY - 40} s={v1.toFixed(2)} size={92} c={POS} /><Lb x={X(v1)} y={AY - 150} s="inside" size={28} c={POS} o={rp(t, oL, 0.4)} /></>}
    {t > oL && <Rings x={X(v1)} y={AY} t={t} at={oL} c={POS} R={150} n={2} />}
    {t > e0 && <><circle cx={X(v2)} cy={AY} r={12} fill={NEG} /><Big x={X(v2)} y={AY - 40} s={v2.toFixed(2)} size={92} c={NEG} /><Lb x={X(v2)} y={AY - 150} s="outside" size={28} c={NEG} /></>}
    {t > eL && <Rings x={X(v2)} y={AY} t={t} at={eL} c={NEG} R={150} n={2} />}
  </Svg>;
};

// ── even / real · zoomed PF axis: 0.93 (losing, coral) slides to 1.01 at the 1.00 line (break-even); "real effect" check.  b = [filter, takes, losing, breakEven, real]
export const Even: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bF, bTk, bLo, bBE, bR] = b; const AX0 = 300, AX1 = 1620, AY = 520, lo = 0.85, hi = 1.05; const X = (v: number) => lerp(AX0, AX1, (v - lo) / (hi - lo));
  const mv = rp(t, bTk, bBE - bTk, EIO); const v = lerp(SRC.daily.pf, SRC.dailyMomentum.inside, mv); const col = mv >= 1 ? POS : mv > 0 ? "#fff" : NEG;
  return <Svg>
    <PfAxis x0={AX0} x1={AX1} y={AY} lo={lo} hi={hi} e={rp(t, 0, 0.5)} ticks={[0.9]} />
    <Lb x={X(1) + 10} y={AY - 128} s="1.00" size={26} c={GOLD} a="start" />
    <g opacity={rp(t, bF, 0.4)}>
      <circle cx={X(SRC.daily.pf)} cy={AY} r={10} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="3 4" />
      {mv > 0 && dr(`M${X(SRC.daily.pf)},${AY - 70} Q${(X(SRC.daily.pf) + X(v)) / 2},${AY - 200} ${X(v)},${AY - 70}`, 1, GOLD, 2, { strokeDasharray: "4 7" })}
      <circle cx={X(v)} cy={AY} r={14} fill={col} />
      <Big x={X(v)} y={AY + 150} s={v.toFixed(2)} size={100} c={col} />
    </g>
    <g opacity={rp(t, bLo, 0.4)}><Pill x={X(SRC.daily.pf)} y={AY - 240} s="losing" bg={NEG} size={30} /></g>
    <g opacity={rp(t, bBE, 0.4)}><Pill x={X(SRC.dailyMomentum.inside)} y={AY - 240} s="break-even" bg={POS} size={30} /></g>
    {t > bBE && <Rings x={X(v)} y={AY} t={t} at={bBE} c={POS} R={200} n={2} />}
    <Check x={X(SRC.dailyMomentum.inside) + 120} y={AY + 112} e={rp(t, bR, 0.4)} r={30} />
    {t > bR && <Rings x={X(v)} y={AY} t={t} at={bR} c={POS} R={420} n={3} />}
    <g opacity={rp(t, bR, 0.4)}><Pill x={960} y={860} s="real effect" size={30} /></g>
  </Svg>;
};

// ── notm · "1.00" ring ≠ the monogram ring with "tens of millions".  b = [isn't, tens]
export const NotMillions: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bNe, bTens] = b;
  return <Svg>
    <TickRing x={520} y={450} r={200} t={t} n={60} major={5} c={GOLD} e={rp(t, 0, 0.8)} o={0.75} />
    <Big x={520} y={480} s="1.00" size={100} c={GOLD} />
    <Lb x={520} y={540} s="break-even" size={28} c={GOLD} />
    <g opacity={rp(t, bNe, 0.35)} stroke="#fff" strokeWidth={5} strokeLinecap="round"><line x1={905} x2={1015} y1={430} y2={430} /><line x1={905} x2={1015} y1={480} y2={480} /><line x1={990} x2={930} y1={385} y2={525} stroke={NEG} /></g>
    <Monogram x={1400} y={430} r={190} t={t} e={rp(t, bTens - 0.5, 0.9)} />
    <g opacity={rp(t, bTens, 0.4)}><Pill x={1400} y={170} s={SRC.subject.claim} bg={GOLD} size={32} /></g>
    {t > bTens && <Rings x={1400} y={430} t={t} at={bTens} c={GOLD} R={320} n={2} />}
  </Svg>;
};

// ── lemon · a thin cup outline with a straw, a lemon-slice ring, the scalloped awning of a stand; "1.00" on the cup.  b = [great, lemonade, stand]
export const Lemon: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bG, bL, bS] = b; const cx = 960, cy = 520; const e = rp(t, 0, 1.0, EIO); const sl = rp(t, bL, 0.6); const aw = rp(t, bS, 0.6, EIO);
  const cup = `M${cx - 120},${cy - 140} L${cx - 90},${cy + 170} Q${cx},${cy + 190} ${cx + 90},${cy + 170} L${cx + 120},${cy - 140}`;
  return <Svg>
    <Glow d={cup} c="#fff" sw={2.4} e={e} />
    {dr(`M${cx - 120},${cy - 140} Q${cx},${cy - 120} ${cx + 120},${cy - 140}`, e, W(0.6), 1.6)}
    {dr(`M${cx - 104},${cy - 40} Q${cx},${cy - 24} ${cx + 104},${cy - 40}`, e, GOLD, 1.6, { strokeOpacity: 0.7 })}
    {dr(`M${cx + 30},${cy + 120} L${cx + 70},${cy - 220} L${cx + 140},${cy - 260}`, e, W(0.7), 2.2)}
    <g transform={`translate(${cx - 130},${cy - 150}) rotate(${t * 20})`} opacity={sl}>
      <circle r={70} fill="none" stroke={GOLD} strokeWidth={2.6} /><circle r={58} fill="none" stroke={GOLD} strokeOpacity={0.4} strokeWidth={1.4} />
      {Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4; return <line key={k} x1={0} y1={0} x2={Math.cos(a) * 56} y2={Math.sin(a) * 56} stroke={GOLD} strokeOpacity={0.8} strokeWidth={1.6} />; })}
    </g>
    <Big x={cx} y={cy + 90} s="1.00" size={90} c={GOLD} o={rp(t, bG, 0.4)} />
    {aw > 0 && <g opacity={aw}>
      {dr(`M${cx - 420},${cy - 330} L${cx + 420},${cy - 330}`, aw, "#fff", 2.2)}
      {dr(Array.from({ length: 8 }, (_, k) => `${k ? "" : `M${cx - 420},${cy - 330} `}a52.5,40 0 0 0 105,0`).join(" "), aw, POS, 2.2)}
      {dr(`M${cx - 400},${cy - 330} L${cx - 400},${cy + 200} M${cx + 400},${cy - 330} L${cx + 400},${cy + 200}`, aw, W(0.45), 1.6)}
      {dr(`M${cx - 460},${cy + 200} L${cx + 460},${cy + 200}`, aw, W(0.6), 2)}
    </g>}
    {t > bL && <Rings x={cx - 130} y={cy - 150} t={t} at={bL} c={GOLD} R={200} n={2} />}
  </Svg>;
};

// ── port / q / max · his sizing on one account ring: 0.25% risk per trade (tiny gold arc, magnified), max 20% per stock (mint sector).
//    b = [portfolio, quarter, risk, twenty, stock]
const ang = (u: number) => -Math.PI / 2 + u * Math.PI * 2;
const sector = (cx: number, cy: number, r0: number, r1: number, u0: number, u1: number) => { const p = (r: number, u: number) => `${cx + Math.cos(ang(u)) * r},${cy + Math.sin(ang(u)) * r}`; const big = u1 - u0 > 0.5 ? 1 : 0;
  return `M${p(r0, u0)} L${p(r1, u0)} A${r1},${r1} 0 ${big} 1 ${p(r1, u1)} L${p(r0, u1)} A${r0},${r0} 0 ${big} 0 ${p(r0, u0)} Z`; };
export const Sizing: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bP, bQ, bR, b20, bSt] = b; const cx = 960, cy = 470, R = 250; const q = rp(t, bQ, 0.5); const m = rp(t, b20, 0.8, EIO);
  const v20 = count(t, b20 - 0.45, 0.45, SRC.buggyPortfolio.maxPosPct); const vq = count(t, bQ, 0.4, SRC.buggyPortfolio.riskPct);
  const ux = 0.75; const tipX = cx + Math.cos(ang(ux)) * R, tipY = cy + Math.sin(ang(ux)) * R;
  return <Svg>
    <TickRing x={cx} y={cy} r={R} t={t} n={100} major={10} e={rp(t, 0, 0.9)} spin={0} o={0.7} />
    <circle cx={cx} cy={cy} r={R - 40} fill="none" stroke={W(0.1)} strokeDasharray="2 8" />
    <g opacity={rp(t, bP, 0.5)}><Lb x={cx} y={cy + 150} s="account" size={34} c="#fff" /></g>
    {/* 0.25%: a sliver on the left, magnified in a lens */}
    {q > 0 && <g opacity={q}>
      <line x1={tipX - 18} x2={tipX + 18} y1={tipY} y2={tipY} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
      <line x1={tipX - 20} y1={tipY} x2={470} y2={tipY} stroke={GOLD} strokeOpacity={0.45} strokeDasharray="3 6" />
      <circle cx={400} cy={tipY} r={70} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2} />
      {dr(`M${400 - 50},${tipY} L${400 + 50},${tipY}`, q, GOLD, 4)}
      <Big x={400} y={tipY - 110} s={`${vq.toFixed(2)}%`} size={96} c={GOLD} />
    </g>}
    <g opacity={rp(t, bR, 0.4)}><Lb x={400} y={tipY + 120} s="risk per trade" size={30} c={GOLD} /></g>
    {/* 20%: one stock's maximum */}
    {m > 0 && <><path d={sector(cx, cy, 60, R - 8, 0.03, 0.03 + 0.2 * m)} fill={POS} fillOpacity={0.12} stroke={POS} strokeWidth={2.4} />
      <Big x={1490} y={cy - 20} s={`${Math.round(v20)}%`} size={110} c={POS} /></>}
    <g opacity={rp(t, bSt, 0.4)}><Lb x={1490} y={cy + 40} s="max in one stock" size={30} c={POS} /></g>
    {t > b20 && <Rings x={cx} y={cy} t={t} at={b20} c={POS} R={380} n={2} />}
  </Svg>;
};

// ── start / end / yr / ndx / match · equity curve $100,000 → $376,922 (lands on "twenty-two."), 18.2%/yr; Nasdaq-100 curve 18.8%/yr; ≈.
//    b = [hundred, became (SFX), land, yr0, yrLand, nasdaq, n0, nLand, matching, index]
const CX0 = 200, CX1 = 1180, CY0 = 720, CY1 = 230;
const EQ = (() => { const R = rng(376); let w = 0; return Array.from({ length: 161 }, (_, i) => { const u = i / 160; w = w * 0.9 + (R() - 0.5) * 0.9; return [lerp(CX0, CX1, u), lerp(CY0, CY1, u) + w * 34 * Math.sin(Math.PI * u) - Math.sin(u * 9) * 18 * u] as const; }); })();
const NQ = (() => { const R = rng(188); let w = 0; return Array.from({ length: 161 }, (_, i) => { const u = i / 160; w = w * 0.92 + (R() - 0.5) * 0.7; return [lerp(CX0, CX1, u), lerp(CY0, CY1 - 14, u) + w * 30 * Math.sin(Math.PI * u) + 30 * Math.sin(Math.PI * u)] as const; }); })();
export const Equity: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bH, bB, land, y0, yL, bN, n0, nL, bM, bI] = b; const v = count(t, bB, land - bB, SRC.buggyPortfolio.end, SRC.buggyPortfolio.start);
  const e = c01((v - SRC.buggyPortfolio.start) / (SRC.buggyPortfolio.end - SRC.buggyPortfolio.start)); const yv = count(t, y0, yL - y0, SRC.buggyPortfolio.cagr); const nv = count(t, n0, nL - n0, SRC.ndx.cagr);
  const ne = rp(t, bN, 2.0, EIO); const shown = Math.round(160 * e);
  return <Svg>
    <line x1={CX0} x2={CX0} y1={CY1 - 40} y2={CY0 + 20} stroke={W(0.3)} /><line x1={CX0} x2={CX1 + 20} y1={CY0 + 20} y2={CY0 + 20} stroke={W(0.3)} />
    {["2018", "2022", "2026"].map((s, k) => <Lb key={s} x={lerp(CX0, CX1, k / 2)} y={CY0 + 60} s={s} size={26} o={0.6} />)}
    {[0.25, 0.5, 0.75].map((u) => <line key={u} x1={CX0} x2={CX1} y1={lerp(CY0, CY1, u)} y2={lerp(CY0, CY1, u)} stroke={W(0.07)} strokeDasharray="2 8" />)}
    {ne > 0 && <Glow d={path(NQ)} c="#fff" sw={1.8} e={ne} o={0.75} />}
    {e > 0 && <Glow d={path(EQ)} c={POS} sw={2.8} e={e} />}
    <circle cx={EQ[shown][0]} cy={EQ[shown][1]} r={9} fill={POS} opacity={rp(t, bH, 0.3)} />
    {t > land && <Rings x={EQ[160][0]} y={EQ[160][1]} t={t} at={land} c={POS} R={200} n={3} />}
    {t > bB && <Rings x={CX0} y={CY0} t={t} at={bB} c={POS} R={160} n={2} />}
    <Big x={1560} y={330} s={`$${fmtN(v)}`} size={110} c={t >= land ? POS : "#fff"} o={rp(t, bH - 0.1, 0.3)} />
    <g opacity={rp(t, y0 - 0.1, 0.3)}><Big x={1560} y={440} s={`${yv.toFixed(1)}%/yr`} size={64} c={POS} /></g>
    <g opacity={rp(t, bN, 0.4)}><Pill x={1560} y={560} s="Nasdaq-100" size={30} /></g>
    <g opacity={rp(t, n0 - 0.1, 0.3)}><Big x={1560} y={670} s={`${nv.toFixed(1)}%/yr`} size={64} c="#fff" /></g>
    <g opacity={rp(t, bM, 0.4)}><Lb x={1320} y={600} s="≈" size={80} c={GOLD} w={300} /></g>
    <g opacity={rp(t, bI, 0.4)}><Pill x={690} y={150} s="free rules ≈ index" bg={GOLD} size={30} /></g>
  </Svg>;
};

// ── done / tell · the script as ruled code lines writing out (</> on top), check on "written"; a magnifier ring scans on "tell", stops on one line.
//    b = [script, written, tell, do]
const LINES = (() => { const R = rng(64); return Array.from({ length: 12 }, (_, k) => ({ ind: (k % 4 === 0 ? 0 : k % 3 === 0 ? 2 : 1) * 40, len: 220 + R() * 380 })); })();
export const Script: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bS, bW, bT, bDo] = b; const X0 = 560, Y0 = 250; const mg = rp(t, bT, 0.7, EIO); const stop = rp(t, bDo, 0.6, EIO);
  const scanY = lerp(Y0 + 40, Y0 + 7 * 44, (Math.sin((t - bT) * 2.2) * 0.5 + 0.5)); const my = lerp(scanY, Y0 + 7 * 44, stop); const mx = lerp(1500, 1000, mg);
  return <Svg>
    <rect x={X0 - 60} y={Y0 - 80} width={880} height={650} rx={22} fill="rgba(4,9,13,0.45)" stroke={W(0.25)} strokeWidth={1.6} />
    <text x={X0 - 20} y={Y0 - 22} fill={W(0.7)} fontFamily={display} fontSize={40} fontWeight={300}>{"</>"}</text>
    {LINES.map((l, k) => { const e = rp(t, bS - 0.3 + k * 0.08, 0.35, EIO); const y = Y0 + 40 + k * 44; const hi = k === 6 && stop > 0;
      return <g key={k}><Lb x={X0 - 20} y={y + 9} s={`${k + 1}`} size={26} a="end" o={0.35 * e} />{dr(`M${X0 + 10 + l.ind},${y} L${X0 + 10 + l.ind + l.len},${y}`, e, hi ? GOLD : k % 5 === 2 ? POS : W(0.7), hi ? 4 : 3)}</g>; })}
    <Check x={X0 + 760} y={Y0 - 30} e={rp(t, bW, 0.4)} r={26} />
    {mg > 0 && <g transform={`translate(${mx},${my})`} opacity={mg}>
      <circle r={90} fill="rgba(4,9,13,0.25)" stroke="#fff" strokeWidth={2.6} /><circle r={104} fill="none" stroke={GOLD} strokeOpacity={0.4} strokeDasharray="2 6" />
      <line x1={64} y1={64} x2={150} y2={150} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    </g>}
    {t > bDo && <Rings x={mx} y={my} t={t} at={bDo} c={GOLD} R={200} n={2} />}
  </Svg>;
};

void EZ; void c01;
