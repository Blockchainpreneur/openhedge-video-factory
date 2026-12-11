// TN3 v1 · 06_rewards — Technique two: what counts as good? Numbers: 1.5 (risk-to-reward threshold), ×1.25 (bonus), $5,000 / 5 min (HIS analogy, labelled), ATR ×2 … ×5 around news.
// No reward formula (square root = geometry only: bars compressed), no values on bars, panels or lines. Peach = risk / stop; no coral here; the cracked shield is a hint, not the failure.
import React from "react";
import { POS } from "../../../style/tokens";
import { rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL } from "../../gpt2/hooks";
import { Scene, Lb, Big, Pill, W, dr, path, count, TickRing, QMark } from "../kit";
import { Rings } from "../../orb2/figs/01";
import { Strike } from "../../exits1/figs/01";
import { slamS } from "../../bots3/figs/03";
import { Arrow, Flow, XMark, Badge } from "../../tn2/figs/03";
import { PEACH, Tracker, Bot, Coin, Thumb, Shield, Burst } from "./04";

type B = Record<string, number>;
const CheckC: React.FC<{ x: number; y: number; e: number; c?: string; r?: number }> = ({ x, y, e, c = POS, r = 44 }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * c01(e)})`} opacity={c01(e * 2)}><circle r={r} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={3.4} />{dr(`M${-r * 0.4},0 L${-r * 0.1},${r * 0.32} L${r * 0.42},${-r * 0.3}`, e, c, 5)}</g>;
const fmt$ = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;

// ───────── r · technique two of three ─────────
export const Tech06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const mv = rp(t, b.good - 0.1, 0.7, EIO);
  return <Scene t={t} seed={601}>
    <g transform={`translate(${lerp(960, 1700, mv)},${lerp(330, 70, mv)}) scale(${lerp(2.6, 1, mv)})`} opacity={rp(t, 0, 0.4)}><Tracker t={t} step={2} x={0} y={0} /></g>
    <g opacity={rp(t, b.two - 0.2, 0.3)} transform={`translate(960,480) scale(${slamS(t, b.two)})`}><Pill x={0} y={0} s="technique two" size={44} bg={GOLD} /></g>
    <g opacity={rp(t, b.counts - 0.2, 0.3)} transform={`translate(960,620) scale(${slamS(t, b.counts)})`}><Pill x={0} y={0} s="what counts as good?" size={40} /></g>
    <Thumb t={t} x={760} y={690} w={400} h={110} rows={14} o={0.5} />
    {t >= b.two && t < b.two + 1 && <Rings x={960} y={330} t={t} at={b.two} c={GOLD} R={260} n={3} />}
  </Scene>;
};

// ───────── a · a bot learns nothing until you define good and bad ─────────
export const Learn06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const g = rp(t, b.good - 0.2, 0.4, EZ), bd = rp(t, b.bad - 0.2, 0.4, EZ); const tilt = 8 * Math.sin(t * 1.4) * (1 - g * 0.6);
  return <Scene t={t} seed={602}>
    <Tracker t={t} step={2} />
    <Bot x={480} y={430} s={1.5} t={t} e={rp(t, 0, 0.7, EIO)} />
    <rect x={380} y={600} width={200} height={90} rx={12} fill="none" stroke={W(0.6)} strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={-t * 16} opacity={rp(t, b.nothing - 0.4, 0.4) * (1 - 0.6 * g)} />
    <g opacity={rp(t, b.nothing - 0.2, 0.3)} transform={`translate(480,780) scale(${slamS(t, b.nothing)})`}><Pill x={0} y={0} s="learns nothing" size={40} bg={PEACH} /></g>
    <g transform={`translate(1240,380) rotate(${tilt})`} opacity={0.4 * rp(t, 0.1, 0.5) + 0.6 * rp(t, b.define - 0.4, 0.5)}>
      <line x1={-260} x2={260} y1={0} y2={0} stroke="#fff" strokeWidth={4} strokeLinecap="round" /><circle r={10} fill="#fff" />
      <line x1={-240} x2={-240} y1={0} y2={90} stroke={W(0.5)} strokeWidth={2} /><line x1={240} x2={240} y1={0} y2={90} stroke={W(0.5)} strokeWidth={2} />
      <CheckC x={-240} y={140} e={g} /><g transform="translate(240,140)"><circle r={44 * c01(bd * 2)} fill="rgba(4,9,13,0.85)" stroke={PEACH} strokeWidth={3.4} opacity={bd} /></g><XMark x={1480 - 1240} y={140} s={16} e={bd} c={PEACH} sw={5} />
    </g>
    <path d="M1240,390 L1190,640 L1290,640 Z" fill="none" stroke={W(0.6)} strokeWidth={3} opacity={0.4 * rp(t, 0.1, 0.5) + 0.6 * rp(t, b.define - 0.4, 0.5)} />
    <g opacity={rp(t, b.define - 0.2, 0.3)}><Lb x={1240} y={720} s="define" size={36} c={W(0.85)} /></g>
    <g opacity={g}><Pill x={1000} y={800} s="good" size={40} bg={POS} /></g>
    <g opacity={bd}><Pill x={1480} y={800} s="bad" size={40} bg={PEACH} /></g>
    {t >= b.good && t < b.good + 0.9 && <Rings x={1000} y={520} t={t} at={b.good} c={POS} R={150} n={2} />}
    {t >= b.bad && t < b.bad + 0.9 && <Rings x={1480} y={520} t={t} at={b.bad} c={PEACH} R={150} n={2} />}
  </Scene>;
};

// ───────── b · his reward = profit in pips + risk-to-reward ─────────
export const Reward06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const NX = 1150, NY = 450; const n = rp(t, b.reward - 0.3, 0.5, EZ); const p1 = rp(t, b.profit - 0.2, 0.5, EZ), p2 = rp(t, b.rr - 0.2, 0.5, EZ);
  return <Scene t={t} seed={603}>
    <Tracker t={t} step={2} />
    <g opacity={c01(n * 2)}><circle cx={NX} cy={NY} r={130} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={3.4} /><TickRing x={NX} y={NY} r={150} t={t} n={60} major={6} c={GOLD} o={0.5} spin={8} e={n} /></g>
    <g opacity={n} transform={`translate(${NX},${NY + 14}) scale(${slamS(t, b.reward)})`}><Lb x={0} y={0} s="reward" size={44} c={GOLD} /></g>
    {/* input 1: pips (a ruler of price ticks) */}
    <g opacity={p1} transform="translate(420,300)"><line x1={-130} x2={130} y1={0} y2={0} stroke="#fff" strokeWidth={3} />{Array.from({ length: 14 }, (_, k) => <line key={k} x1={-130 + k * 20} x2={-130 + k * 20} y1={0} y2={k % 5 ? -14 : -30} stroke="#fff" strokeWidth={2.4} />)}
      <path d={path(Array.from({ length: 14 }, (_, k) => [-130 + k * 20, 60 - k * 5 + 10 * Math.sin(k + t * 2)] as const))} fill="none" stroke={POS} strokeWidth={3} /></g>
    <g opacity={rp(t, b.pips - 0.15, 0.3)} transform={`translate(420,420) scale(${slamS(t, b.pips)})`}><Pill x={0} y={0} s="profit in pips" size={38} bg={POS} /></g>
    {/* input 2: risk-to-reward (small peach risk bar vs taller mint reward bar) */}
    <g opacity={p2} transform="translate(420,640)"><rect x={-90} y={-40} width={60} height={40} rx={4} fill={PEACH} fillOpacity={0.2} stroke={PEACH} strokeWidth={3} /><rect x={20} y={-110 - 8 * Math.sin(t * 2)} width={60} height={110 + 8 * Math.sin(t * 2)} rx={4} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={3} /><line x1={-120} x2={120} y1={0} y2={0} stroke={W(0.6)} strokeWidth={2} /></g>
    <g opacity={rp(t, b.rr - 0.15, 0.3)} transform={`translate(420,720) scale(${slamS(t, b.rr)})`}><Pill x={0} y={0} s="risk-to-reward" size={38} bg={TEAL} /></g>
    <Badge x={230} y={300} n="1" t={t} at={b.two} col={POS} r={34} /><Badge x={230} y={600} n="2" t={t} at={b.things} col={TEAL} r={34} />
    {p1 > 0 && <><path d={`M580,330 C800,330 850,${NY} ${NX - 140},${NY - 20}`} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={2.4} strokeDasharray="6 8" /><Flow pts={[[580, 330], [820, 400], [NX - 140, NY - 20]]} t={t} n={4} c={POS} r={4.5} sp={0.6} o={p1} /></>}
    {p2 > 0 && <><path d={`M580,620 C800,620 850,${NY} ${NX - 140},${NY + 20}`} fill="none" stroke={TEAL} strokeOpacity={0.4} strokeWidth={2.4} strokeDasharray="6 8" /><Flow pts={[[580, 620], [820, 540], [NX - 140, NY + 20]]} t={t} n={4} c={TEAL} r={4.5} sp={0.6} o={p2} /></>}
    <Arrow x0={NX + 150} y0={NY} x1={1500} y1={NY} e={rp(t, b.rr + 0.3, 0.5, EIO)} c={GOLD} sw={4} />
    <Thumb t={t} x={1530} y={300} w={240} h={300} rows={24} o={0.7} hl={rp(t, b.rr + 0.6, 0.1) > 0 ? 11 : -1} />
  </Scene>;
};

// ───────── c · a square root trims the extremes (geometry only) ─────────
const RAW = [90, 180, 320, 600];
export const Sqrt06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const BY = 780; const tr = rp(t, b.trims - 0.2, 0.9, EIO); const giant = rp(t, b.giant - 0.2, 0.4, EZ); const prop = rp(t, b.proportion - 0.3, 0.5, EZ);
  const sq = (h: number) => 600 * Math.sqrt(h / 600) * 0.6;
  const cv = Array.from({ length: 40 }, (_, k) => { const u = k / 39; return [1180 + u * 520, BY - 380 * Math.sqrt(u)] as const; }); const mu = (t * 0.25) % 1; const mp = [1180 + mu * 520, BY - 380 * Math.sqrt(mu)];
  return <Scene t={t} seed={604}>
    <Tracker t={t} step={2} />
    <line x1={300} x2={1000} y1={BY} y2={BY} stroke={W(0.5)} strokeWidth={2} />
    {RAW.map((h, i) => { const x = 360 + i * 160; const hh = lerp(h, sq(h), tr) * rp(t, 0.1 + i * 0.12, 0.5, EIO); const isG = i === 3;
      return <g key={i}>
        {isG && tr > 0 && <rect x={x} y={BY - h} width={110} height={h} rx={6} fill={GOLD} fillOpacity={0.04 + 0.04 * giant} stroke={GOLD} strokeWidth={2.4 + 1.5 * giant} strokeDasharray="10 8" strokeDashoffset={-t * 16} opacity={0.5 + 0.5 * giant} />}
        <rect x={x} y={BY - hh} width={110} height={hh} rx={6} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={3} />
        {tr > 0 && tr < 1 && <Arrow x0={x + 55} y0={BY - h - 10} x1={x + 55} y1={BY - sq(h) - 10} e={tr} c={GOLD} sw={3} head={12} />}
      </g>; })}
    {prop > 0 && <g opacity={prop}><line x1={330} x2={1000} y1={BY - sq(600) - 4} y2={BY - sq(600) - 4} stroke={GOLD} strokeWidth={3} strokeDasharray="12 8" /></g>}
    <g opacity={rp(t, b.trims - 0.15, 0.3)} transform={`translate(650,${BY + 70}) scale(${slamS(t, b.trims)})`}><Pill x={0} y={0} s="trims extremes" size={40} bg={GOLD} /></g>
    <g opacity={giant * (1 - rp(t, b.proportion - 0.3, 0.2))} transform={`translate(895,130) scale(${slamS(t, b.giant)})`}><Pill x={0} y={0} s="one giant win" size={38} bg={GOLD} /></g>
    <g opacity={rp(t, b.proportion - 0.08, 0.25)} transform={`translate(895,130) scale(${slamS(t, b.proportion)})`}><Pill x={0} y={0} s="not in proportion" size={38} /></g>
    {/* the shape of a square root: steep, then flat (no axes values) */}
    {dr(`M1180,${BY} L1720,${BY} M1180,${BY} L1180,${BY - 420}`, rp(t, 0.1, 0.5), W(0.4), 2)}
    {dr(path(cv), rp(t, b.square - 0.3, 0.9, EIO), POS, 4)}
    <circle cx={mp[0]} cy={mp[1]} r={9} fill={POS} opacity={rp(t, b.root, 0.4)} />
    <g opacity={rp(t, b.square - 0.15, 0.3)}><Pill x={1450} y={BY + 70} s="square root" size={38} /></g>
    {t >= b.trims && t < b.trims + 1 && <Rings x={895} y={BY - 360} t={t} at={b.trims} c={GOLD} R={200} n={2} />}
  </Scene>;
};

// ───────── d-e · his analogy: $5,000 for walking the dog 5 minutes → a very walked dog ─────────
const Dog: React.FC<{ x: number; y: number; t: number; sp: number; s?: number }> = ({ x, y, t, sp, s = 1 }) => {
  const leg = (ph: number) => 22 * Math.sin(t * sp + ph); const wag = 14 * Math.sin(t * 9);
  return <g transform={`translate(${x},${y + 3 * Math.abs(Math.sin(t * sp))}) scale(${s})`} fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
    <ellipse rx={110} ry={42} fill="rgba(4,9,13,0.6)" />
    {[[-70, 0], [-40, 2], [50, 1], [80, 3]].map(([lx, ph], i) => <line key={i} x1={lx} y1={30} x2={lx + leg(ph)} y2={112} />)}
    <circle cx={130} cy={-50} r={38} fill="rgba(4,9,13,0.8)" /><path d="M118,-82 Q106,-120 98,-70" /><path d="M164,-48 L188,-40" /><circle cx={140} cy={-58} r={4} fill="#fff" />
    <path d={`M-106,-14 Q-150,${-50 + wag} -168,${-70 + wag}`} />
    <circle cx={104} cy={-20} r={6} stroke={GOLD} />
  </g>;
};
const COINS = (() => { const R = rng(66); return Array.from({ length: 46 }, () => ({ x: 300 + R() * 760, d: R() * 1.2, r: 18 + R() * 16, rest: 740 - R() * 50 })); })();
export const Dog06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const v = count(t, b.five - 0.2, Math.max(0.3, b.dollars - b.five + 0.2), 5000); const m = count(t, b.five2 - 0.25, Math.max(0.2, b.minutes - b.five2 + 0.25), 5); const sp = lerp(6, 22, rp(t, b.very - 0.2, 0.6));
  const clockA = rp(t, b.five2 - 0.25, Math.max(0.2, b.minutes - b.five2 + 0.25), EIO);
  return <Scene t={t} seed={605}>
    <Tracker t={t} step={2} />
    <g opacity={rp(t, b.analogy - 0.2, 0.3) * (1 - 0.85 * rp(t, b.very - 0.3, 0.4))} transform={`translate(560,140) scale(${slamS(t, b.analogy)})`}><Pill x={0} y={0} s="his analogy" size={40} bg={GOLD} /></g>
    <Dog x={700} y={560} t={t} sp={sp} s={1.25} />
    {dr("M845,500 Q900,380 980,300", 0.3 + 0.7 * rp(t, b.walking - 0.3, 0.5), W(0.6), 2.4)}
    {rp(t, b.walked - 0.2, 0.3) > 0 && Array.from({ length: 7 }, (_, k) => { const u = ((t * 0.9 + k / 7) % 1); return <g key={k} opacity={0.5 * (1 - u)} transform={`translate(${560 - u * 320},${700 + (k % 2) * 24})`}><circle r={8} fill="#fff" /><circle cx={-10} cy={-12} r={4} fill="#fff" /><circle cx={0} cy={-15} r={4} fill="#fff" /><circle cx={10} cy={-12} r={4} fill="#fff" /></g>; })}
    {/* $5,000 counter */}
    <g opacity={rp(t, b.five - 0.3, 0.3)} transform={`translate(1400,350) scale(${slamS(t, b.dollars)})`}><Big x={0} y={0} s={fmt$(v)} size={130} c={GOLD} /></g>
    {t >= b.dollars && <Burst x={1400} y={305} t={t} at={b.dollars} c={GOLD} r0={230} R={50} n={2} />}
    {/* 5 min clock */}
    <g transform="translate(1260,580)" opacity={0.35 * rp(t, 0.1, 0.4) + 0.65 * rp(t, b.walking - 0.2, 0.4)}><circle r={70} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={3} />{dr(`M0,-58 A58,58 0 ${clockA > 0.5 ? 1 : 0} 1 ${58 * Math.sin(clockA * Math.PI * 2 * 0.999)},${-58 * Math.cos(clockA * Math.PI * 2 * 0.999)}`, 1, GOLD, 6)}<line x1={0} y1={0} x2={44 * Math.sin(t * 2)} y2={-44 * Math.cos(t * 2)} stroke="#fff" strokeWidth={3} strokeLinecap="round" /></g>
    <g opacity={rp(t, b.five2 - 0.3, 0.3)} transform={`translate(1360,610) scale(${slamS(t, b.minutes)})`}><Big x={0} y={0} s={`${Math.round(m)} min`} size={88} c="#fff" a="start" /></g>
    {/* coin avalanche */}
    {COINS.map((cn, i) => { const t0 = b.very - 0.3 + cn.d; if (t < t0) return null; const y = Math.min(cn.rest, -80 + 1400 * (t - t0) ** 2); return <Coin key={i} x={cn.x} y={y} r={cn.r} t={t + i} c={GOLD} />; })}
    <g opacity={rp(t, b.walked - 0.15, 0.3)} transform={`translate(700,830) scale(${slamS(t, b.walked)})`}><Pill x={0} y={0} s="a very walked dog" size={40} /></g>
  </Scene>;
};

// ───────── f · losses weigh more than equal gains ─────────
export const Beam06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const tilt = -11 * rp(t, b.weigh - 0.2, 0.8, EIO) + 1.2 * Math.sin(t * 2); const e = rp(t, 0, 0.6, EIO);
  return <Scene t={t} seed={606}>
    <Tracker t={t} step={2} />
    <path d="M960,470 L900,700 L1020,700 Z" fill="none" stroke={W(0.6)} strokeWidth={3} opacity={e} />
    <g transform={`rotate(${tilt},960,460)`} opacity={e}>
      <line x1={560} x2={1360} y1={460} y2={460} stroke="#fff" strokeWidth={5} strokeLinecap="round" /><circle cx={960} cy={460} r={12} fill="#fff" />
      <rect x={590} y={340} width={140} height={120} rx={8} fill={PEACH} fillOpacity={0.25} stroke={PEACH} strokeWidth={4} />
      <rect x={1190} y={340} width={140} height={120} rx={8} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={4} />
      <Lb x={660} y={300} s="loss" size={40} c={PEACH} /><Lb x={1260} y={300} s="gain" size={40} c={POS} />
      {rp(t, b.weigh, 0.3) > 0 && <Arrow x0={660} y0={490} x1={660} y1={560} e={0.6 + 0.4 * Math.sin(t * 5) ** 2} c={PEACH} sw={5} head={16} />}
    </g>
    <g opacity={rp(t, b.equal - 0.2, 0.3)}><Lb x={960} y={300} s="equal size" size={34} c={W(0.75)} /></g>
    <g opacity={rp(t, b.more - 0.2, 0.3)} transform={`translate(960,800) scale(${slamS(t, b.more)})`}><Pill x={0} y={0} s="losses weigh more" size={44} bg={PEACH} /></g>
    {t >= b.weigh && t < b.weigh + 1 && <Rings x={660} y={440} t={t} at={b.weigh} c={PEACH} R={220} n={2} />}
  </Scene>;
};

// ───────── g-h · risk-to-reward above 1.5 → reward × 1.25 (a tip for a job well done) ─────────
export const Bonus06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const has15 = t >= b.one - 0.1; // the label shows only the exact value
  const k = count(t, b.one2 - 0.1, Math.max(0.3, b.five2 - b.one2 + 0.1), 1.25, 1); const hasK = t >= b.one2 - 0.1;
  const BY = 760, H0 = 320; const bar = rp(t, b.reward - 0.3, 0.5, EIO); const hh = H0 * lerp(0.0, 1, bar) * (hasK ? k : 1); const tip = rp(t, b.tip - 0.2, 0.5, EZ);
  return <Scene t={t} seed={607}>
    <Tracker t={t} step={2} />
    {/* left: risk-to-reward over the threshold */}
    <g opacity={rp(t, 0, 0.5)} transform="translate(420,560)"><rect x={-110} y={-60} width={80} height={60} rx={4} fill={PEACH} fillOpacity={0.2} stroke={PEACH} strokeWidth={3} />
      <rect x={20} y={-200 - 10 * Math.sin(t * 2)} width={80} height={200 + 10 * Math.sin(t * 2)} rx={4} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={3} /><line x1={-150} x2={150} y1={0} y2={0} stroke={W(0.6)} strokeWidth={2} />
      <line x1={-150} x2={150} y1={-90} y2={-90} stroke={GOLD} strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={-t * 16} opacity={rp(t, b.beats - 0.2, 0.4)} /></g>
    <g opacity={rp(t, b.rr - 0.2, 0.3)}><Lb x={420} y={100} s="risk-to-reward above" size={36} c={W(0.85)} /></g>
    {has15 && <g transform={`translate(420,290) scale(${slamS(t, b.five)})`}><Big x={0} y={0} s={(1.5).toFixed(1)} size={130} c="#fff" /></g>}
    {t >= b.five && <Burst x={420} y={245} t={t} at={b.five} c="#fff" r0={115} R={25} n={2} />}
    <Arrow x0={640} y0={450} x1={880} y1={450} e={rp(t, b.reward - 0.3, 0.5, EIO)} c={W(0.6)} sw={4} />
    {/* right: the reward bar grows by a quarter */}
    <line x1={960} x2={1360} y1={BY} y2={BY} stroke={W(0.5)} strokeWidth={2} />
    {bar < 1 && <rect x={1080} y={BY - H0} width={150} height={H0} rx={6} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="8 8" strokeDashoffset={-t * 14} opacity={rp(t, 0.1, 0.5) * (1 - bar)} />}
    {hasK && <rect x={1080} y={BY - H0} width={150} height={H0} rx={6} fill="none" stroke={W(0.5)} strokeWidth={2.4} strokeDasharray="8 8" />}
    <rect x={1080} y={BY - hh} width={150} height={hh} rx={6} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={3.4} />
    <g opacity={bar}><Lb x={1155} y={BY + 50} s="reward" size={34} c={POS} /></g>
    {hasK && <g transform={`translate(1520,390) scale(${slamS(t, b.five2)})`}><Big x={0} y={0} s="×1.25" size={120} c={POS} /></g>}
    {t >= b.five2 && <Burst x={1520} y={350} t={t} at={b.five2} c={POS} r0={180} R={120} n={3} />}
    {/* tip */}
    <g opacity={tip} transform={`translate(1520,600) scale(${0.6 + 0.4 * tip})`}><Coin x={0} y={0} r={62} t={t} c={GOLD} />
      {Array.from({ length: 8 }, (_, j) => { const a = j * Math.PI / 4 + t * 0.6; return <line key={j} x1={Math.cos(a) * 80} y1={Math.sin(a) * 80} x2={Math.cos(a) * 100} y2={Math.sin(a) * 100} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />; })}</g>
    <g opacity={rp(t, b.tip - 0.15, 0.3)} transform={`translate(1520,760) scale(${slamS(t, b.tip)})`}><Pill x={0} y={0} s="bonus tip" size={40} bg={GOLD} /></g>
  </Scene>;
};

// ───────── i · winning isn't enough; win with a good risk structure ─────────
export const Msg06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const w = rp(t, b.winning - 0.2, 0.4, EZ); const ne = rp(t, b.enough - 0.15, 0.3, EIO); const st = rp(t, b.win2 - 0.2, 0.8, EIO);
  const EY = 470; const pr = path(Array.from({ length: 20 }, (_, k) => [1060 + k * 30, EY + 30 - k * 9 + 16 * Math.sin(k * 1.1 + t * 2)] as const));
  return <Scene t={t} seed={608}>
    <Tracker t={t} step={2} />
    <g opacity={rp(t, b.message - 0.1, 0.3)}><Lb x={960} y={130} s="the message" size={38} c={W(0.75)} /></g>
    <CheckC x={480} y={430} e={w} r={110} />
    <TickRing x={480} y={430} r={140} t={t} n={48} major={6} c={POS} o={0.4 * w} spin={8} />
    <g opacity={w}><Lb x={480} y={640} s="winning" size={44} c={POS} /></g>
    <Strike x0={330} y0={580} x1={630} y1={280} e={ne} c={PEACH} sw={8} />
    <g opacity={ne} transform={`translate(480,740) scale(${slamS(t, b.enough)})`}><Pill x={0} y={0} s="isn't enough" size={38} bg={PEACH} /></g>
    {/* structure: entry, close stop, far target */}
    <line x1={1040} x2={lerp(1040, 1700, st)} y1={EY} y2={EY} stroke={W(0.7)} strokeWidth={3} strokeDasharray="10 8" opacity={st > 0 ? 1 : 0} />
    {dr(`M1040,${EY + 90} L1700,${EY + 90}`, st, PEACH, 5)}
    {dr(`M1040,${EY - 230} L1700,${EY - 230}`, st, POS, 5)}
    <path d={pr} fill="none" stroke="#fff" strokeWidth={3} opacity={st} />
    <g opacity={st}><Lb x={1720} y={EY + 100} s="stop" size={30} c={PEACH} a="start" /><Lb x={1720} y={EY - 220} s="target" size={30} c={POS} a="start" /><Lb x={1720} y={EY + 10} s="entry" size={30} c={W(0.7)} a="start" /></g>
    <g opacity={st}><line x1={1010} x2={1010} y1={EY} y2={EY + 90} stroke={PEACH} strokeWidth={4} /><line x1={1010} x2={1010} y1={EY} y2={EY - 230} stroke={POS} strokeWidth={4} /></g>
    <g opacity={rp(t, b.structure - 0.2, 0.3)} transform={`translate(1370,750) scale(${slamS(t, b.structure)})`}><Pill x={0} y={0} s="good risk structure" size={42} bg={POS} /></g>
    {t >= b.structure && t < b.structure + 1 && <Rings x={1370} y={EY - 70} t={t} at={b.structure} c={POS} R={300} n={2} />}
  </Scene>;
};

// ───────── j · management matters more than the entry trigger ─────────
export const Mgmt06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const g = rp(t, b.more - 0.3, 0.7, EZ); const R1 = lerp(130, 210, g), R2 = lerp(130, 80, g); const e = rp(t, b.management - 0.3, 0.5, EZ);
  return <Scene t={t} seed={609}>
    <Tracker t={t} step={2} />
    <g opacity={e} transform={`translate(960,120) scale(${slamS(t, b.management)})`}><Pill x={0} y={0} s="management" size={48} bg={GOLD} /></g>
    <g opacity={e}><circle cx={680} cy={470} r={R1} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={4} /><TickRing x={680} y={470} r={R1 + 24} t={t} n={60} major={6} c={GOLD} o={0.5} spin={6} />
      <line x1={600} x2={760} y1={420} y2={420} stroke={POS} strokeWidth={4} /><line x1={600} x2={760} y1={470} y2={470} stroke={W(0.7)} strokeWidth={3} strokeDasharray="8 6" /><line x1={600} x2={760} y1={520} y2={520} stroke={PEACH} strokeWidth={4} /></g>
    <g opacity={0.35 * rp(t, 0.2, 0.4) + 0.65 * rp(t, b.entry - 0.3, 0.4)}><circle cx={1330} cy={470} r={R2} fill="rgba(4,9,13,0.6)" stroke={W(0.7)} strokeWidth={3} />
      <path d="M1310,500 L1330,440 L1350,500" fill="none" stroke={W(0.8)} strokeWidth={3.4} strokeLinejoin="round" /></g>
    <g opacity={rp(t, b.entry - 0.2, 0.3)}><Pill x={1330} y={680} s="entry trigger" size={36} /></g>
    <g opacity={rp(t, b.more - 0.2, 0.3)} transform={`translate(1000,470) scale(${slamS(t, b.more)})`}><Lb x={0} y={20} s=">" size={110} c={GOLD} /></g>
    <g opacity={rp(t, b.says - 0.2, 0.3)}><Lb x={680} y={790} s="he says" size={32} c={W(0.7)} /></g>
    {t >= b.more && t < b.more + 1 && <Rings x={680} y={470} t={t} at={b.more} c={GOLD} R={300} n={2} />}
  </Scene>;
};

// ───────── k · the AI adjusts stop loss, take profit and lot size by regime ─────────
export const Adjust06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const s1 = rp(t, b.stop - 0.2, 0.4, EZ), s2 = rp(t, b.take - 0.2, 0.4, EZ), s3 = rp(t, b.lot - 0.2, 0.4, EZ), rg = rp(t, b.regime - 0.3, 0.5, EZ);
  const EY = 450; const ds = 90 + 30 * Math.sin(t * 1.6), dt = 150 + 40 * Math.sin(t * 1.2 + 1), ls = 1 + 0.25 * Math.sin(t * 1.9);
  return <Scene t={t} seed={610}>
    <Tracker t={t} step={2} />
    <Bot x={170} y={450} s={0.95} t={t} e={rp(t, 0, 0.6, EIO)} />
    <g opacity={rp(t, b.adjusts - 0.2, 0.3)}><Lb x={170} y={620} s="adjusts" size={36} c={W(0.85)} /></g>
    <line x1={560} x2={1260} y1={EY} y2={EY} stroke={W(0.6)} strokeWidth={3} strokeDasharray="10 8" opacity={rp(t, 0.1, 0.4)} />
    <g opacity={s1}><line x1={560} x2={1260} y1={EY + ds} y2={EY + ds} stroke={PEACH} strokeWidth={6} strokeLinecap="round" /><Lb x={540} y={EY + ds + 10} s="stop loss" size={32} c={PEACH} a="end" /></g>
    <g opacity={s2}><line x1={560} x2={1260} y1={EY - dt} y2={EY - dt} stroke={POS} strokeWidth={6} strokeLinecap="round" /><Lb x={540} y={EY - dt + 10} s="take profit" size={32} c={POS} a="end" /></g>
    {s1 > 0 && <Arrow x0={1200} y0={EY + 20} x1={1200} y1={EY + ds - 10} e={1} c={PEACH} sw={3} head={12} o={0.7} />}
    {s2 > 0 && <Arrow x0={1200} y0={EY - 20} x1={1200} y1={EY - dt + 10} e={1} c={POS} sw={3} head={12} o={0.7} />}
    <g opacity={s3} transform={`translate(1380,${EY}) scale(${ls})`}><rect x={-50} y={-50} width={100} height={100} rx={10} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth={3.4} /></g>
    <g opacity={s3}><Lb x={1380} y={EY + 130} s="lot size" size={34} c="#fff" /></g>
    <g opacity={rg}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2 + t * 0.5; return <circle key={k} cx={1640 + Math.cos(a) * 90} cy={EY + Math.sin(a) * 90} r={8} fill={k === Math.floor(t * 3) % 10 ? GOLD : "none"} stroke={GOLD} strokeWidth={2.4} />; })}
      <Flow pts={[[1550, EY], [1440, EY]]} t={t} n={3} c={GOLD} r={4} sp={0.7} /></g>
    <g opacity={rg} transform={`translate(1640,${EY + 170}) scale(${slamS(t, b.regime)})`}><Pill x={0} y={0} s="by regime" size={40} bg={GOLD} /></g>
  </Scene>;
};

// ───────── l-n · three regimes: calm trend / volatile trend / chaos (geometry only) ─────────
const PXs = [400, 960, 1520], PYt = 230, PWd = 470, PHt = 400, EYp = 430;
export const Panels06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const on = [rp(t, 0, 0.4), rp(t, b.m - 0.1, 0.4), rp(t, b.n - 0.1, 0.4)];
  const dS = [lerp(90, 45, rp(t, b.tighter - 0.2, 0.5, EIO)), lerp(90, 150, rp(t, b.both - 0.2, 0.5, EIO)), lerp(90, 135, rp(t, b.room - 0.4, 0.5, EIO))];
  const dT = [lerp(90, 160, rp(t, b.wider - 0.2, 0.5, EIO)), lerp(90, 160, rp(t, b.both - 0.2, 0.5, EIO)), lerp(90, 150, rp(t, b.room - 0.4, 0.5, EIO))];
  const lot = [1, lerp(1, 0.55, rp(t, b.smaller - 0.2, 0.5, EIO)), lerp(1, 0.28, rp(t, b.much - 0.1, 0.6, EIO))];
  const fewer = rp(t, b.fewer - 0.2, 0.6, EIO);
  const lab = ["calm trend", "volatile trend", "chaos"]; const pill = ["tight stop, wide target", "both wider, smaller lot", "tiny lot, fewer trades"]; const pillAt = [b.target, b.lot, b.trades];
  return <Scene t={t} seed={611}>
    <Tracker t={t} step={2} />
    {PXs.map((x, i) => { const e = on[i]; const act = e > 0; const R = rng(90 + i); const x0 = x - PWd / 2;
      const pr = Array.from({ length: 26 }, (_, k) => { const u = k / 25; const y = i === 0 ? EYp - u * 60 + 8 * Math.sin(k * 0.9 + t * 1.5) : i === 1 ? EYp - u * 90 + 50 * Math.sin(k * 0.8 + t * 1.8) : EYp + (R() - 0.5) * 150 + 20 * Math.sin(t * 3 + k); return [x0 + 20 + u * (PWd - 120), y] as const; });
      return <g key={i} opacity={0.35 + 0.65 * e}>
        {dr(`M${x0},${PYt} L${x0 + PWd},${PYt} L${x0 + PWd},${PYt + PHt} L${x0},${PYt + PHt} Z`, 1, act ? GOLD : W(0.35), act ? 2.6 : 1.6)}
        <path d={path(pr)} fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={2.6} />
        <line x1={x0 + 16} x2={x0 + PWd - 110} y1={EYp} y2={EYp} stroke={W(0.6)} strokeWidth={2} strokeDasharray="6 6" />
        <line x1={x0 + 16} x2={x0 + PWd - 110} y1={EYp + dS[i]} y2={EYp + dS[i]} stroke={PEACH} strokeWidth={5} strokeLinecap="round" />
        <line x1={x0 + 16} x2={x0 + PWd - 110} y1={EYp - dT[i]} y2={EYp - dT[i]} stroke={POS} strokeWidth={5} strokeLinecap="round" />
        <g transform={`translate(${x0 + PWd - 55},${EYp}) scale(${lot[i]})`}><rect x={-38} y={-38} width={76} height={76} rx={8} fill="rgba(255,255,255,0.1)" stroke="#fff" strokeWidth={3 / Math.max(0.3, lot[i])} /></g>
        <Lb x={x0 + PWd - 55} y={EYp + 80} s="lot" size={28} c={W(0.8)} />
        {i === 2 && Array.from({ length: 8 }, (_, k) => <line key={k} x1={x0 + 30 + k * 40} x2={x0 + 30 + k * 40} y1={PYt + PHt - 28} y2={PYt + PHt - 12} stroke={GOLD} strokeWidth={4} strokeLinecap="round" opacity={k % 3 === 0 ? 1 : 1 - fewer} />)}
        <Lb x={x} y={PYt + PHt + 50} s={lab[i]} size={36} c={act ? "#fff" : W(0.6)} />
        <g opacity={rp(t, pillAt[i] - 0.2, 0.3)}><Pill x={x} y={PYt + PHt + 120} s={pill[i]} size={30} bg={i === 0 ? POS : i === 1 ? GOLD : PEACH} /></g>
      </g>; })}
    {[0, b.m, b.n].map((at, i) => t >= at && t < at + 0.9 ? <Rings key={i} x={PXs[i]} y={EYp} t={t} at={at} c={GOLD} R={240} n={2} /> : null)}
    <g opacity={0.8}><Lb x={140} y={200} s="target" size={28} c={POS} a="start" /><Lb x={340} y={200} s="stop" size={28} c={PEACH} a="start" /></g>
  </Scene>;
};

// ───────── o-p · around news ATR jumps ×2 … ×5; a fixed stop gets too short ─────────
export const News06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const EY = 470, SPX = 760; const sp = rp(t, b.news - 0.3, 0.6, EIO); const jump = rp(t, b.two - 0.4, Math.max(0.3, b.five - b.two + 0.4), EIO);
  const atrH = lerp(60, 300, jump); const fx = rp(t, b.fixed - 0.2, 0.4, EZ); const hit = rp(t, b.matters - 0.2, 0.4, EZ);
  const pr = Array.from({ length: 50 }, (_, k) => { const x = 160 + k * 20; const amp = x < SPX ? 10 : 10 + 110 * sp * Math.exp(-(x - SPX) / 400); return [x, EY + amp * Math.sin(k * 1.3 + t * 2) - (x > SPX ? 0 : 0)] as const; });
  const kp = Math.max(2, Math.round(50 * rp(t, 0, 1.4, EIO)));
  return <Scene t={t} seed={612}>
    <Tracker t={t} step={2} />
    <path d={path(pr.slice(0, kp))} fill="none" stroke="#fff" strokeWidth={3.4} strokeLinejoin="round" />
    <g opacity={sp}><line x1={SPX} x2={SPX} y1={EY - 230} y2={EY + 230} stroke={GOLD} strokeWidth={2} strokeDasharray="6 8" />
      <path d={`M${SPX - 14},${EY - 300} L${SPX + 6},${EY - 260} L${SPX - 6},${EY - 260} L${SPX + 14},${EY - 220}`} fill="none" stroke={GOLD} strokeWidth={4} strokeLinejoin="round" /></g>
    <g opacity={sp} transform={`translate(${SPX},${EY - 350}) scale(${slamS(t, b.news)})`}><Pill x={0} y={0} s="news" size={40} bg={GOLD} /></g>
    {/* ATR bracket */}
    <g opacity={rp(t, b.atr - 0.3, 0.4)}><line x1={1220} x2={1220} y1={EY - atrH / 2} y2={EY + atrH / 2} stroke={TEAL} strokeWidth={5} /><line x1={1200} x2={1240} y1={EY - atrH / 2} y2={EY - atrH / 2} stroke={TEAL} strokeWidth={5} /><line x1={1200} x2={1240} y1={EY + atrH / 2} y2={EY + atrH / 2} stroke={TEAL} strokeWidth={5} />
      <Lb x={1220} y={EY + atrH / 2 + 60} s="ATR" size={36} c={TEAL} /></g>
    {/* fixed stop: a constant short bracket */}
    <g opacity={fx}><line x1={1340} x2={1340} y1={EY} y2={EY + 60} stroke={PEACH} strokeWidth={5} /><line x1={1320} x2={1360} y1={EY} y2={EY} stroke={PEACH} strokeWidth={5} /><line x1={1320} x2={1360} y1={EY + 60} y2={EY + 60} stroke={PEACH} strokeWidth={5} />
      <line x1={160} x2={1160} y1={EY + 60} y2={EY + 60} stroke={PEACH} strokeWidth={3} strokeDasharray="10 8" opacity={0.8} /></g>
    <g opacity={fx} transform={`translate(1480,${EY + 150}) scale(${slamS(t, b.fixed)})`}><Pill x={0} y={0} s="fixed stop" size={36} bg={PEACH} /></g>
    <g opacity={rp(t, b.short - 0.2, 0.3)} transform={`translate(1480,${EY + 240}) scale(${slamS(t, b.short)})`}><Pill x={0} y={0} s="too short" size={40} bg={PEACH} /></g>
    <XMark x={900} y={EY + 60} s={24} e={hit} c={PEACH} sw={6} />
    {t >= b.matters && t < b.matters + 1 && <Rings x={900} y={EY + 60} t={t} at={b.matters} c={PEACH} R={200} n={2} />}
    {/* ×2 … ×5 counters (both stay) */}
    <g opacity={rp(t, b.two - 0.3, 0.3)} transform={`translate(1420,230) scale(${slamS(t, b.two)})`}><Big x={0} y={0} s="×2" size={110} c={TEAL} /></g>
    <g opacity={rp(t, b.to - 0.1, 0.3)}><Lb x={1545} y={210} s="to" size={40} c={W(0.7)} /></g>
    <g opacity={rp(t, b.five - 0.3, 0.3)} transform={`translate(1680,230) scale(${slamS(t, b.five)})`}><Big x={0} y={0} s="×5" size={110} c={TEAL} /></g>
    {t >= b.five && <Burst x={1680} y={195} t={t} at={b.five} c={TEAL} r0={80} R={30} />}
    <g opacity={rp(t, b.times - 0.2, 0.3)}><Lb x={1550} y={300} s="ATR around news" size={32} c={W(0.75)} /></g>
  </Scene>;
};

// ───────── q · is the bot safe now? (a crack forms: a hint, not the failure) ─────────
export const Safe06: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const e = rp(t, 0, 0.6, EIO); const cr = rp(t, b.safe - 0.1, 1.2, EIO); const cr2 = rp(t, b.no - 0.2, 0.4, EIO);
  return <Scene t={t} seed={613}>
    <Tracker t={t} step={2} />
    <Shield x={800} y={430} s={2.4} c={POS} e={e} sw={4} />
    <Bot x={800} y={440} s={0.9} t={t} e={e} c={W(0.85)} />
    {cr > 0 && dr("M672,250 L692,310 L668,360 L694,420", cr, PEACH, 4)}
    {cr2 > 0 && dr("M694,420 L672,480 L702,540", cr2, PEACH, 4)}
    <QMark t={t} fs={false} at={Math.max(0.05, b.safe - 0.3)} x={1420} y={420} size={280} />
    <g opacity={rp(t, b.safe - 0.2, 0.3)} transform={`translate(1420,760) scale(${slamS(t, b.safe)})`}><Pill x={0} y={0} s="safe now?" size={44} /></g>
    <g opacity={rp(t, b.prototype - 0.2, 0.3)}><Pill x={800} y={790} s="his first prototype" size={36} bg={PEACH} /></g>
    {t >= b.no && <Burst x={800} y={430} t={t} at={b.no} c={PEACH} r0={250} R={120} />}
  </Scene>;
};
void Strike;
