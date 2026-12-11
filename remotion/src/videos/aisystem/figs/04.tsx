// AISYSTEM v1 · 04_brain — owns the Committee motif: one lonely model → 4 specialists (group colours, fed by their InputGrid group) → the judge (5th model)
// → the giant swallows all 765 → 6 boosted-tree models (LightGBM) → giant > committee (no numbers) → CHAMPION → the Gauge: one number, the 2×-cost band, 1 contract, do nothing.
// Printed numbers → SRC keys: 4 specialists (SRC.models.specialists) · 5 models (specialists + judge) · 765 (SRC.feat.total) · 6 (SRC.models.total) · LightGBM (SRC.models.lib)
// · next 60 min (SRC.models.horizon) · 2 × $45 = $90 (SRC.models.tradeIf × SRC.setup.cost) · 1 contract (SRC.setup.contracts). The needle never carries a value.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display, Link, Pulse, TickRing, count, InputGrid, GROUPS, Committee, Gauge, Door, Strike } from "../motifs";
import { QMark } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { WHalo, Charge, Streams } from "../../trump/figs/01";
import { StepTag } from "./03";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";

const M = SRC.models, S = SRC.setup;
const sec = (t: number, a: number, d: number, f: (q: number) => number = EZ) => rp(t, a, Math.max(0.05, d), f);

// Committee geometry (mirrors motifs.Committee defaults x=700, y=560)
const CX = 700, CY = 560;
export const SP = [-150, -55, 55, 150].map((a) => [CX + a * 1.9, CY + 150 - Math.abs(a) * 0.35] as const);
export const JUDGE = [CX, CY - 170] as const;
export const GIANT = [CX + 720, CY - 20] as const;

/** cell centre of InputGrid square i (same layout maths as motifs.InputGrid). */
export const cellXY = (i: number, x: number, y: number, cols = 45, cell = 14, gap = 5) => { const st = cell + gap; const rows = Math.ceil(SRC.feat.total / cols);
  return [x - (cols * st) / 2 + (i % cols) * st + cell / 2, y - (rows * st) / 2 + Math.floor(i / cols) * st + cell / 2] as const; };
const GSTART = [0, SRC.feat.nasdaq, SRC.feat.nasdaq + SRC.feat.others, SRC.feat.nasdaq + SRC.feat.others + SRC.feat.mood];
const gMid = (g: number) => Math.round(GSTART[g] + GROUPS[g].n / 2);

/** a small decision-tree glyph (3 levels), e = draw-on. */
export const TreeG: React.FC<{ x: number; y: number; s?: number; c?: string; e?: number; o?: number }> = ({ x, y, s = 1, c = "#fff", e = 1, o = 1 }) => {
  const k = c01(e); if (k <= 0) return null; const n = [[0, 0], [-18, 20], [18, 20], [-27, 40], [-9, 40], [9, 40], [27, 40]];
  const ed = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  return <g opacity={o * k} transform={`translate(${x},${y - 20 * s}) scale(${s * (0.6 + 0.4 * k)})`}>
    {ed.map(([a, b], i) => <line key={i} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={c} strokeWidth={2} />)}
    {n.map(([px, py], i) => <circle key={i} cx={px} cy={py} r={i === 0 ? 5 : 3.6} fill={i < 3 ? "rgba(4,9,13,0.8)" : c} stroke={c} strokeWidth={1.6} />)}
  </g>;
};

// ── c0 → giant · one lonely model → committee of 4 specialists → judge (5th model) → "middle management".
// b = [c0, c1, lonely, c1b, c4, s1, s2, s3, s4, judge, judge2, fifth, decides, believe, mm, robots]
export const Brain04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [c0, c1, lonely, c1b, c4, s1, s2, s3, s4, judge, judge2, fifth, decides, believe, mm, robots] = b;
  const sl = [s1, s2, s3, s4]; const cur = sl.filter((x) => t >= x).length - 1; const inSpec = t >= s1 && t < judge;
  const split = sec(t, c1b, Math.max(0.4, c4 - c1b), EIO); const es = sec(t, c4 - 0.05, 0.5, (q) => q); const ej = sec(t, judge - 0.05, 0.2);
  const sx = shake(t, judge, 14); const jsl = slam(t, judge); const jk = jsl > 0 ? lerp(1, 1.4, (jsl - 1) / 1.2) : 1;
  const GX = 1480, GY = 300; const gc = (i: number) => cellXY(i, GX, GY, 45, 8, 3);
  const nModels = t >= fifth ? 5 : 4;
  const pick = t >= decides && t < mm + 0.3 ? Math.floor((t - decides) * 2.2) % 4 : -1;
  return <Svg><g transform={`translate(${sx},0)`}>
    <StepTag t={t} at={c0 - 0.05} s="STEP 3 · BRAIN" />
    {t >= c0 && <Rings x={CX} y={CY} t={t} at={c0 + 0.02} c={C.peach} R={520} n={3} />}
    {/* the lonely model → splits into four */}
    <g opacity={sec(t, c1 - 0.05, 0.3) * (1 - split)}>
      <TickRing x={CX} y={CY + drift(t, 0, 8)} r={92} t={t} n={60} major={6} c={W(0.4)} spin={6} />
      <circle cx={CX} cy={CY + drift(t, 0, 8)} r={62} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
      <TreeG x={CX} y={CY + 24 + drift(t, 0, 8)} s={1.2} e={sec(t, c1, 0.5)} />
      <Pop x={CX} y={CY - 150} t={t} at={c1 + 0.6}><Pill x={CX} y={CY - 150} s="1 model" size={38} /></Pop>
    </g>
    {t >= lonely && t < c1b && <Pulse x={CX} y={CY} t={t} at={lonely} c={W(0.6)} R={260} n={2} />}
    {t >= c1b && t < c4 + 0.1 && SP.map(([px, py], i) => <circle key={i} cx={lerp(CX, px, split)} cy={lerp(CY, py, split)} r={lerp(30, 40, split)} fill="none" stroke={GROUPS[i].c} strokeWidth={2.4} opacity={1 - sec(t, c4, 0.2)} />)}
    {/* the committee (giant hidden) */}
    <Committee t={t} e={[es, ej, 0]} />
    {t >= c4 && SP.map(([px, py], i) => <Rings key={i} x={px} y={py} t={t} at={c4 + i * 0.12} c={GROUPS[i].c} R={200} n={2} />)}
    {/* each specialist lights + its data stream from its group of the mini grid */}
    {/* the 765 inputs arrive from step 2; an empty brain slot waits */}
    <circle cx={CX} cy={CY} r={110 + 4 * Math.sin(t * 2.5)} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="6 9" opacity={sec(t, c0 + 0.1, 0.4) * (1 - sec(t, c1, 0.3))} />
    <QMarkMini t={t} x={CX} y={CY} o={sec(t, c0 + 0.3, 0.3) * (1 - sec(t, c1, 0.3))} />
    <Link x1={GX - 260} y1={GY + 40} x2={CX + 120} y2={CY - 40} t={t} at={c0 + 0.4} d={0.5} c={W(0.6)} bend={0.12} o={1 - sec(t, c4, 0.4)} />
    {t >= c1b && SP.map(([px, py], i) => <circle key={`gh${i}`} cx={px} cy={py} r={46} fill="none" stroke={GROUPS[i].c} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="3 6" opacity={sec(t, c1b + i * 0.15, 0.3) * (1 - sec(t, c4, 0.3))} />)}
    <g opacity={sec(t, c0 + 0.05, 0.4)}>
      <InputGrid t={t} x={GX} y={GY} cols={45} cell={8} gap={3} hl={inSpec && cur >= 0 ? cur : undefined} o={0.85} />
      <Lb x={GX} y={GY + 135} s={`${SRC.feat.total} inputs`} size={30} c={W(0.7)} />
    </g>
    {sl.map((at, i) => { if (t < at) return null; const [px, py] = SP[i]; const [gx, gy] = gc(gMid(i)); const on = inSpec && cur === i;
      return <g key={i}>
        <Link x1={gx} y1={gy} x2={px + 30} y2={py - 50} t={t} at={at} d={0.45} c={GROUPS[i].c} o={on ? 0.95 : 0.35} bend={0.12} />
        <Rings x={px} y={py} t={t} at={at} c={GROUPS[i].c} R={230} n={3} />
        {on && <circle cx={px} cy={py} r={58 + 4 * Math.sin(t * 5)} fill="none" stroke={GROUPS[i].c} strokeOpacity={0.35} strokeWidth={14} />}
      </g>; })}
    {/* counter: 4 specialists → 5 models */}
    <g opacity={sec(t, c4 - 0.05, 0.2)} transform={`translate(1480,600) scale(${t >= fifth ? 1 + 0.18 * Math.exp(-(t - fifth) * 6) : t >= c4 ? 1 + 0.18 * Math.exp(-(t - c4) * 6) : 1}) translate(-1480,-600)`}>
      <Big x={1480} y={640} s={String(nModels)} size={170} c={nModels === 5 ? "#fff" : TEAL} />
      <Lb x={1480} y={700} s={nModels === 5 ? "models" : "specialists"} size={36} c={W(0.8)} />
    </g>
    {t >= fifth && <Pulse x={1480} y={590} t={t} at={fifth} c="#fff" R={200} n={2} />}
    {/* the judge slams on top */}
    {t >= judge && <><Rings x={JUDGE[0]} y={JUDGE[1]} t={t} at={judge} c="#fff" R={520} n={4} /><WHalo x={JUDGE[0]} y={JUDGE[1]} w={140} h={140} t={t} at={judge + 0.05} c="#fff" R={90} /></>}
    {t >= judge && <circle cx={JUDGE[0]} cy={JUDGE[1]} r={62 * jk} fill="none" stroke="#fff" strokeWidth={3} opacity={jk > 1.01 ? 1 : 0} />}
    <Charge x={JUDGE[0]} y={JUDGE[1]} t={t} end={judge} d={0.8} c="#fff" R={300} />
    {t >= judge2 && <Link x1={JUDGE[0] + 70} y1={JUDGE[1]} x2={1400} y2={590} t={t} at={judge2} d={0.4} c={W(0.6)} bend={-0.1} />}
    {/* "decides which specialist to believe": a beam picks one after another */}
    {pick >= 0 && (() => { const [px, py] = SP[pick]; return <g>
      <line x1={JUDGE[0]} y1={JUDGE[1] + 60} x2={px} y2={py - 50} stroke={GROUPS[pick].c} strokeWidth={4} strokeLinecap="round" />
      <circle cx={px} cy={py} r={66} fill="none" stroke={GROUPS[pick].c} strokeWidth={3} /></g>; })()}
    {t >= believe && t < mm && <Pulse x={JUDGE[0]} y={JUDGE[1]} t={t} at={believe} c="#fff" R={220} n={2} />}
    {/* middle management (a white pill + a tie on the judge) */}
    <Pop x={JUDGE[0]} y={210} t={t} at={mm - 0.05}><Pill x={JUDGE[0]} y={210 + drift(t, 2, 2)} s="middle management" size={36} /></Pop>
    {t >= robots && <g opacity={sec(t, robots, 0.3)} transform={`translate(${JUDGE[0]},${JUDGE[1] + 64})`}>
      <path d="M-9,0 L9,0 L5,10 L12,44 L0,56 L-12,44 L-5,10 Z" fill="rgba(4,9,13,0.8)" stroke={C.peach} strokeWidth={2.2} strokeLinejoin="round" /></g>}
  </g></Svg>;
};

// ── giant → dev · the giant slams in next to the committee and swallows the 765-input grid; 6 boosted-tree models; LightGBM.
// b = [giant, giant2, swallows, s765, once, gbm, six, decision, trees, lgbm, family]
export const Giant04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [giant, giant2, swallows, s765, once, gbm, six, decision, trees, lgbm, family] = b;
  const [gx, gy] = GIANT; const eg = sec(t, giant - 0.05, 0.3); const gsl = slam(t, giant); const gk = gsl > 0 ? lerp(1, 1.25, (gsl - 1) / 1.2) : 1;
  const sx = shake(t, giant, 22); const sw = sec(t, swallows, Math.max(0.6, once - swallows + 0.2), EIO);
  const nodes: [number, number][] = [...SP.map((p) => [p[0], p[1]] as [number, number]), [JUDGE[0], JUDGE[1]], [gx, gy]];
  const tAt = (i: number) => lerp(gbm, trees + 0.2, i / 5);
  const v = Math.round(count(t, s765, 0.7, SRC.feat.total)); const land = s765 + 0.7;
  return <Svg><g transform={`translate(${sx},0)`}>
    <Committee t={t} e={[1, 1, 0]} o={1 - 0.35 * sec(t, giant, 0.4)} />
    <g transform={`translate(${gx},${gy}) scale(${gk}) translate(${-gx},${-gy})`}><Committee t={t} e={[0, 0, eg]} /></g>
    <Charge x={gx} y={gy} t={t} end={giant} d={0.8} c="#fff" R={420} />
    {t >= giant && <><Rings x={gx} y={gy} t={t} at={giant} c="#fff" R={640} n={5} /><Rings x={gx} y={gy} t={t} at={giant + 0.1} c={GOLD} R={420} n={2} /></>}
    {/* the grid flies into the giant */}
    <g opacity={sec(t, giant2 - 0.3, 0.3) * (1 - sec(t, once, 0.35))} transform={`translate(${lerp(gx, gx, sw)},${lerp(160, gy, sw)}) scale(${lerp(1, 0.12, sw)}) translate(${-gx},-160)`}>
      <InputGrid t={t} x={gx} y={160} cols={45} cell={8} gap={3} scramble={0.25 * Math.sin(Math.PI * sw)} />
    </g>
    {t >= swallows && <Streams t={t} x0={gx - 300} x1={gx - 120} ys={[130, 170, 210]} ty={gy - 60} c={TEAL} o={0.7 * (1 - sec(t, once + 0.2, 0.4))} />}
    {t >= once && <><Rings x={gx} y={gy} t={t} at={once} c={GOLD} R={360} n={3} /><Pulse x={gx} y={gy} t={t} at={once} c="#fff" R={260} n={2} /></>}
    <g opacity={sec(t, s765 - 0.05, 0.15)} transform={`translate(1745,520) scale(${t >= land ? 1 + 0.15 * Math.exp(-(t - land) * 7) : 1}) translate(-1745,-520)`}>
      <Big x={1745} y={545} s={String(v)} size={96} c="#fff" /><Lb x={1745} y={595} s="at once" size={32} c={W(0.75)} o={sec(t, once, 0.3)} />
    </g>
    {/* six boosted-tree models: a tree badge on each node + a tree stack */}
    {nodes.map(([px, py], i) => { const at = tAt(i); const r = i === 5 ? 150 : i === 4 ? 62 : 46;
      return <g key={i}><TreeG x={px} y={py - r - 30} s={i === 5 ? 1.1 : 0.9} c={i < 4 ? GROUPS[i].c : "#fff"} e={sec(t, at, 0.35)} />
        {t >= at && <Pulse x={px} y={py} t={t} at={at} c={i < 4 ? GROUPS[i].c : "#fff"} R={110} n={1} />}</g>; })}
    <g opacity={sec(t, gbm - 0.05, 0.3)}>
      {[0, 1, 2, 3].map((k) => <TreeG key={k} x={210 + k * 52} y={330 - k * 26} s={1.3} c={k === 3 ? POS : W(0.75)} e={sec(t, gbm + k * 0.4, 0.35)} />)}
      <Lb x={290} y={400} s="boosted trees" size={34} c="#fff" />
      <Big x={160} y={555} s={String(Math.min(M.total, nodes.filter((_, i) => t >= tAt(i)).length))} size={120} c="#fff" />
      <Lb x={300} y={530} s="models" size={34} c={W(0.75)} />
    </g>
    <Pop x={290} y={640} t={t} at={lgbm + 0.1}><Pill x={290} y={640 + drift(t, 1, 2)} s={M.lib} size={44} /></Pop>
    {t >= lgbm + 0.1 && <Link x1={420} y1={640} x2={gx - 170} y2={gy + 40} t={t} at={family} d={0.4} c={W(0.6)} bend={0.12} />}
    {t >= lgbm && <Rings x={290} y={640} t={t} at={lgbm + 0.1} c="#fff" R={260} n={2} />}
  </g></Svg>;
};

// ── dev → out · giant > committee (no numbers), CHAMPION (seal), democracy outvoted (committee dims, judge struck).
// b = [dev, beat, committee, champ, champion, demo, outvoted]
export const Champ04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [dev, beat, committee, champ, champion, demo, outvoted] = b; const [gx, gy] = GIANT;
  const ch = sec(t, champ - 0.05, 0.25); const ssl = slam(t, champ); const sk = ssl > 0 ? lerp(1, 1.5, (ssl - 1) / 1.2) : 1;
  const dim = 1 - 0.45 * sec(t, beat, 0.4) - 0.3 * sec(t, demo, 0.4);
  return <Svg>
    <Committee t={t} e={[1, 1, 0]} o={dim} />
    <Committee t={t} e={[0, 0, 1]} champ={ch} />
    {/* dev score comparison: giant > committee (no numbers) */}
    <g opacity={sec(t, dev - 0.05, 0.3)}>
      <Pill x={JUDGE[0]} y={130} s="committee" size={38} o={dim} />
      <Pop x={960} y={130} t={t} at={beat - 0.05}><Big x={960} y={160} s="<" size={90} c="#fff" /></Pop>
      <Pop x={gx - 120} y={130} t={t} at={beat}><Pill x={gx - 120} y={130 + drift(t, 0, 2)} s="giant" size={44} bg={POS} /></Pop>
      <Lb x={960} y={225} s="development test" size={28} c={W(0.6)} />
    </g>
    {t >= beat && <Pulse x={gx} y={gy} t={t} at={beat} c={POS} R={320} n={3} />}
    {t >= committee && t < champ && <Link x1={JUDGE[0] + 60} y1={JUDGE[1] + 10} x2={gx - 160} y2={gy - 40} t={t} at={committee} d={0.4} c={W(0.6)} bend={-0.15} />}
    {/* the seal presses on the champion */}
    {t >= champ && <g transform={`translate(${gx},${gy}) scale(${sk}) translate(${-gx},${-gy})`} opacity={sec(t, champ, 0.08)}>
      <TickRing x={gx} y={gy} r={222} t={t} n={72} major={6} c={POS} spin={12} />
      <circle cx={gx} cy={gy} r={212} fill="none" stroke={POS} strokeWidth={4} />
      <circle cx={gx} cy={gy} r={212} fill="none" stroke={POS} strokeOpacity={0.15} strokeWidth={18} />
    </g>}
    {t >= champ && <><Rings x={gx} y={gy} t={t} at={champ} c={POS} R={620} n={5} /><WHalo x={gx} y={gy - 230} w={240} h={60} t={t} at={champ + 0.05} c={POS} R={70} /></>}
    {t >= champion && <Pulse x={gx} y={gy - 230} t={t} at={champion} c={POS} R={160} n={2} />}
    {/* democracy, outvoted */}
    <Strike x={JUDGE[0]} y={JUDGE[1]} w={170} t={t} at={demo + 0.1} c={NEG} />
    <Pop x={JUDGE[0]} y={240} t={t} at={outvoted - 0.05}><Pill x={JUDGE[0]} y={240 + drift(t, 1, 2)} s="outvoted" size={40} bg={NEG} /></Pop>
    {t >= demo && SP.map(([px, py], i) => <Strike key={i} x={px} y={py} w={70} t={t} at={demo + 0.15 + i * 0.08} c={W(0.5)} />)}
  </Svg>;
};

// ── out → end · the giant emits ONE number into the Gauge (next 60 min of the Nasdaq); twox: the white DO-NOTHING band = 2 × $45 = $90 (laser);
// buy/sell one contract; nothing: needle in the band + the Door, faint; remember: the band pulses, "?" (≤ 1 s).
// b = [out, one, number, out2, nasdaq, hour, twox, twice, cost, buy, buys, sells, contract, nothing, nothing2, remember, remember2]
export const Gauge04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [out, one, number, out2, nasdaq, hour, twox, twice, cost, buy, buys, sells, contract, nothing, nothing2, remember, remember2] = b;
  const X = 1060, Y = 640, R = 300; const A = (u: number) => Math.PI + ((u + 1) / 2) * Math.PI; const P = (u: number, rr: number) => [X + Math.cos(A(u)) * rr, Y + Math.sin(A(u)) * rr] as const;
  const band = sec(t, twox, 0.35, EIO);
  // needle: rest → wander (how far?) → BUY → SELL → band
  let v = 0;
  if (t >= out2 && t < buys) v = 0.55 * Math.sin((t - out2) * 2.4);
  if (t >= buys) v = lerp(v, 0.72, sec(t, buys - 0.1, 0.3, EIO));
  if (t >= sells) v = lerp(0.72, -0.72, sec(t, sells - 0.1, 0.35, EIO));
  if (t >= nothing) v = lerp(-0.72, 0.04, sec(t, nothing, 0.45, EIO));
  const pulse = t >= remember ? 0.5 + 0.5 * Math.sin((t - remember) * 9) : 0;
  const [gx, gy] = [300, 420];
  const zx = sec(t, twox, 0.6, EIO);
  return <>
    <Svg>
      {/* the champion giant (mini) emits one number */}
      <g opacity={sec(t, 0, 0.4)}>
        <TickRing x={gx} y={gy} r={124} t={t} n={72} major={6} c={POS} spin={8} />
        <circle cx={gx} cy={gy} r={100 + 3 * Math.sin(t * 2)} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2.6} />
        {Array.from({ length: 40 }, (_, i) => { const a = i * 2.39996 + t * 0.2; const rr = Math.sqrt(i + 1) * 13; return <circle key={i} cx={gx + Math.cos(a) * rr} cy={gy + Math.sin(a) * rr} r={2.8} fill={GROUPS[i % 4].c} opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />; })}
        <Pill x={gx} y={gy - 160} s="CHAMPION" size={28} bg={POS} />
        <Lb x={gx} y={gy + 170} s="the giant" size={32} c={POS} />
      </g>
      <Link x1={gx + 130} y1={gy + 20} x2={X - 20} y2={Y - 20} t={t} at={out} d={0.45} c={POS} bend={-0.15} />
      {t >= out && <Rings x={gx} y={gy} t={t} at={out} c={POS} R={300} n={3} />}
      {t >= number && <Rings x={X} y={Y} t={t} at={number} c="#fff" R={360} n={3} />}
      <Pop x={gx} y={660} t={t} at={one - 0.05}><Pill x={gx} y={660 + drift(t, 0, 2)} s="1 number" size={42} /></Pop>
      {/* the gauge */}
      <Gauge t={t} x={X} y={Y} r={R} v={v} band={band} e={sec(t, 0.05, 0.5)} />
      {t >= twox && <g opacity={1 - sec(t, twox + 0.5, 0.4)}>{(() => { const u0 = -0.27 + 0.54 * zx; const [ax, ay] = P(-0.27, R), [bx, by] = P(u0, R);
        return <><path d={`M${ax},${ay} A${R},${R} 0 0 1 ${bx},${by}`} fill="none" stroke="#fff" strokeWidth={26} strokeOpacity={0.25} strokeLinecap="round" />
          <circle cx={bx} cy={by} r={16} fill="#fff" /></>; })()}</g>}
      {t >= twox && <Rings x={X} y={Y - R} t={t} at={twox} c="#fff" R={260} n={3} />}
      {pulse > 0 && (() => { const [ax, ay] = P(-0.27, R), [bx, by] = P(0.27, R); return <path d={`M${ax},${ay} A${R},${R} 0 0 1 ${bx},${by}`} fill="none" stroke="#fff" strokeWidth={18 + 16 * pulse} strokeOpacity={0.1 + 0.2 * pulse} strokeLinecap="round" />; })()}
      <Pop x={X} y={760} t={t} at={twice - 0.05}><Pill x={X} y={760 + drift(t, 1, 2)} s={`${M.tradeIf} × $${S.cost} = $${M.tradeIf * S.cost}`} size={44} /></Pop>
      <Pop x={X} y={840} t={t} at={cost - 0.05}><Lb x={X} y={850} s="trading cost" size={32} c={W(0.75)} /></Pop>
      {/* buys / sells one contract */}
      {t >= buys && t < sells + 0.4 && <Rings x={P(0.72, R)[0]} y={P(0.72, R)[1]} t={t} at={buys} c={POS} R={240} n={3} />}
      {t >= sells && t < nothing && <Rings x={P(-0.72, R)[0]} y={P(-0.72, R)[1]} t={t} at={sells} c={NEG} R={240} n={3} />}
      <Pop x={1640} y={470} t={t} at={contract - 0.05}><g opacity={1 - 0.5 * sec(t, nothing, 0.4)}><Pill x={1640} y={470 + drift(t, 2, 2)} s={`${S.contracts} contract`} size={42} bg={GOLD} /></g></Pop>
      {/* next 60 min */}
      <Pop x={1640} y={330} t={t} at={hour - 0.05}><Pill x={1640} y={330 + drift(t, 3, 2)} s={`next ${M.horizon} min`} size={42} /></Pop>
      {t >= out2 && t < buys && <Pulse x={X} y={Y} t={t} at={out2} c={GOLD} R={260} n={2} />}
      {/* nothing: needle in the band, the Door seeds faintly */}
      {t >= nothing && <><Rings x={X} y={Y - R} t={t} at={nothing} c="#fff" R={300} n={3} /><WHalo x={X} y={Y - R + 10} w={330} h={80} t={t} at={nothing2} c="#fff" R={70} /></>}
      <Door t={t} x={1640} y={680} h={240} open={0} e={sec(t, nothing2 - 0.1, 0.6)} o={0.45 + 0.2 * pulse} />
      {t >= remember2 - 0.1 && <QMark t={t} x={X} y={150} size={130} at={remember2 - 0.1} fs={false} />}
    </Svg>
    {/* Nasdaq logo on "Nasdaq" */}
    <NasdaqAt t={t} at={nasdaq - 0.05} />
  </>;
};
const QMarkMini: React.FC<{ t: number; x: number; y: number; o: number }> = ({ t, x, y, o }) => o <= 0 ? null : <text x={x} y={y + 34} textAnchor="middle" fill={C.peach} opacity={o * (0.7 + 0.3 * Math.sin(t * 3))} fontFamily={display} fontSize={96} fontWeight={300}>?</text>;
const NasdaqAt: React.FC<{ t: number; at: number }> = ({ t, at }) => <LogoAt slug="nasdaq" t={t} at={at} x={1640} y={220} h={56} />;
