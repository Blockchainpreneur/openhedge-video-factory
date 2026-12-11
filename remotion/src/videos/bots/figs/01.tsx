// BOTS v1 · 01_cold — the impossible question. Swarm bloom + 37,000,000 (lands on "million"); the gold #1 tips coral ("lost");
// worst half dies on a 12-month ring; best 10% bud children; 2026 locked ring opens (9 months); Nasdaq +22%; champion ↓ vs population +;
// both true + "?"; loop: crown vs swarm under a big "?".
// Also exports helpers reused by figs/02 and figs/03 (swarmPts, Buds, MonthRing, Padlock, MINUS).
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam, shake } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, path, count, Swarm, Crown, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

export const MINUS = "−";
const GA = Math.PI * (3 - Math.sqrt(5));
/** Same positions + flags as <Swarm> (seed, n, r) so overlays can sit on its dots (draw inside the same transform). */
export const swarmPts = (n: number, r: number, seed = 11) => { const R = rng(seed); const f = Array.from({ length: n }, () => R());
  return Array.from({ length: n }, (_, i) => { const rr = r * Math.sqrt((i + 0.5) / n), a = i * GA; return { x: Math.cos(a) * rr, y: Math.sin(a) * rr, a, rr, f: f[i] }; }); };
/** Swarm transform (rotate + breathe) identical to <Swarm> defaults. */
export const swarmTf = (x: number, y: number, t: number, spin = 1.2, breathe = 0.012) => `translate(${x},${y}) rotate(${t * spin}) scale(${1 + breathe * Math.sin(t * 1.6)})`;
/** Children budding outward from the elite dots (f > 1 − elite, not dead): two small mint dots per parent on thin stems. e = 0..1. */
export const Buds: React.FC<{ t: number; e: number; x?: number; y?: number; r?: number; n?: number; elite?: number; die?: number; seed?: number }> = ({ t, e, x = 960, y = 480, r = 340, n = 1100, elite = 0.1, die = 0.5, seed = 11 }) => {
  if (e <= 0) return null; const P = swarmPts(n, r, seed);
  return <g transform={swarmTf(x, y, t)}>{P.map((p, i) => { if (!(p.f >= die && p.f > 1 - elite)) return null;
    return [-0.5, 0.5].map((s, j) => { const a = p.a + s * 0.9; const L = 15 * e; const cx = p.x + Math.cos(a) * L, cy = p.y + Math.sin(a) * L;
      return <g key={`${i}-${j}`}><line x1={p.x} y1={p.y} x2={cx} y2={cy} stroke={POS} strokeOpacity={0.45} strokeWidth={1} /><circle cx={cx} cy={cy} r={2.4 * e} fill={POS} /></g>; }); })}</g>;
};
/** 12 (or n) arc segments around a centre; `k` segments lit (fractional ok), with month initials optional. */
export const MonthRing: React.FC<{ x: number; y: number; r: number; k: number; n?: number; c?: string; labels?: string[]; o?: number; hand?: number; sw?: number }> = ({ x, y, r, k, n = 12, c = W(0.9), labels, o = 1, hand, sw = 2.6 }) => {
  const g = 0.04; const arc = (a0: number, a1: number) => `M${x + Math.cos(a0) * r},${y + Math.sin(a0) * r} A${r},${r} 0 0 1 ${x + Math.cos(a1) * r},${y + Math.sin(a1) * r}`;
  return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const a0 = -Math.PI / 2 + (i / n) * Math.PI * 2 + g, a1 = -Math.PI / 2 + ((i + 1) / n) * Math.PI * 2 - g; const lit = c01(k - i); const am = (a0 + a1) / 2;
    return <g key={i}><path d={arc(a0, a1)} fill="none" stroke={W(0.18)} strokeWidth={1.2} strokeDasharray="2 6" />
      {lit > 0 && <Glow d={arc(a0, a1)} c={c} sw={sw} e={lit} />}
      <line x1={x + Math.cos(a0 - g) * (r - 10)} y1={y + Math.sin(a0 - g) * (r - 10)} x2={x + Math.cos(a0 - g) * (r + 10)} y2={y + Math.sin(a0 - g) * (r + 10)} stroke={W(0.5)} strokeWidth={1.4} />
      {labels && <Lb x={x + Math.cos(am) * (r + 42)} y={y + Math.sin(am) * (r + 42) + 10} s={labels[i]} size={26} c={lit > 0.5 ? c : W(0.45)} />}</g>; })}
    {hand !== undefined && (() => { const a = -Math.PI / 2 + hand * Math.PI * 2; return <line x1={x} y1={y} x2={x + Math.cos(a) * (r - 18)} y2={y + Math.sin(a) * (r - 18)} stroke={C.peach} strokeWidth={2} strokeLinecap="round" />; })()}
  </g>;
};
/** Thin padlock outline: body + shackle; `open` 0..1 lifts and swings the shackle. */
export const Padlock: React.FC<{ x: number; y: number; s?: number; open?: number; c?: string; o?: number }> = ({ x, y, s = 1, open = 0, c = "#fff", o = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <g transform={`translate(${open * 34},${-open * 26}) rotate(${open * 28} 34 0)`}><Glow d="M-34,0 L-34,-38 A34,34 0 0 1 34,-38 L34,0" c={c} sw={3} /></g>
    <rect x={-52} y={0} width={104} height={82} rx={14} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={3} />
    <circle cx={0} cy={34} r={8} fill="none" stroke={c} strokeWidth={2.4} /><line x1={0} x2={0} y1={42} y2={60} stroke={c} strokeWidth={2.4} strokeLinecap="round" />
  </g>;

// ── q1 · BOOM: the swarm blooms (golden angle) + "37,000,000" counts from "thirty-seven" and lands on "million"; "bots" label.
export const Bloom: React.FC<{ t: number; bCnt: number; bLand: number; bBots: number }> = ({ t, bCnt, bLand, bBots }) => {
  const v = count(t, bCnt, bLand - bCnt, SRC.botsTotal); const landed = t >= bLand;
  return <Svg>
    <Rings x={600} y={470} t={t} at={0} c={POS} R={520} n={4} /><Rays x={600} y={470} t={t} at={0} c={POS} n={24} r0={60} r1={300} />
    <Swarm x={600} y={470} r={330} t={t} e={rp(t, 0, 1.3, EIO)} />
    <circle cx={600} cy={470} r={370} fill="none" stroke={W(0.16)} strokeDasharray="1 8" />
    <g transform={`translate(1370,520) scale(${landed ? 0.88 + 0.12 * slam(t, bLand) : 1})`} opacity={rp(t, bCnt - 0.1, 0.25)}>
      <Big x={0} y={0} s={fmtN(v)} size={130} c={landed ? POS : "#fff"} /></g>
    {landed && <Rings x={600} y={470} t={t} at={bLand} c={POS} R={420} n={3} />}
    <g opacity={rp(t, bBots, 0.35)}><Pill x={1370} y={620} s="trading bots" size={34} /></g>
  </Svg>;
};

// ── q2 · CRASH: the swarm shakes and dims, the gold #1 slams in with "#1 of 37,000,000"; on "lost" it tips coral + "↓".
export const BestOne: React.FC<{ t: number; bBest: number; bLost: number }> = ({ t, bBest, bLost }) => {
  const sx = shake(t, 0, 18); const fall = rp(t, bLost, 0.6, EZ);
  return <>
    <Svg>
      <g transform={`translate(${sx},0)`}><Swarm x={960} y={470} r={400} t={t + 3} o={lerp(0.85, 0.2, rp(t, 0, 0.5))} /></g>
      <circle cx={960} cy={500} r={150} fill="rgba(4,9,13,0.72)" />
      <g transform={`translate(960,500) scale(${0.88 + 0.12 * slam(t, 0.05)})`}><Crown x={0} y={0} t={t} size={92} fall={bLost} /></g>
      <Rings x={960} y={500} t={t} at={0.05} c={GOLD} R={420} n={3} />
      <g opacity={rp(t, bBest, 0.35)}><Pill x={960} y={680} s={`#1 of ${fmtN(SRC.botsTotal)}`} size={36} /></g>
      <g opacity={fall} transform={`translate(1210,${470 + fall * 40})`}><Big x={0} y={0} s="↓" size={150} c={NEG} /></g>
      {t >= bLost && <Rings x={960} y={500} t={t} at={bLost} c={NEG} R={300} n={2} />}
    </Svg>
  </>;
};

// ── q3 · "Every month, the worst half died": 12-month ring lights on "month" with a sweeping hand; die 0 → 0.5 from "worst" to "died".
export const HalfDies: React.FC<{ t: number; bMonth: number; bWorst: number; bDied: number }> = ({ t, bMonth, bWorst, bDied }) => {
  const k = 12 * rp(t, 0, bMonth + 0.5, EIO); const die = 0.5 * rp(t, bWorst, bDied - bWorst + 0.35, EIO);
  return <Svg>
    <Swarm x={960} y={470} r={320} t={t + 4} die={die} />
    <MonthRing x={960} y={470} r={385} k={k} hand={(t * 0.55) % 1} />
    <g opacity={rp(t, bMonth, 0.35)}><Pill x={960} y={60} s="every month" size={32} /></g>
    <g opacity={rp(t, bWorst, 0.35)}><Lb x={1560} y={460} s="worst half" size={36} c={NEG} /><Big x={1560} y={560} s="50%" size={100} c={NEG} /></g>
    {t >= bDied && <Rings x={960} y={470} t={t} at={bDied} c={NEG} R={300} n={2} />}
  </Svg>;
};

// ── q4 · POP: the best 10% light mint at once (rings); "10%" on "ten"; on "children" every elite dot buds two children.
export const Elite: React.FC<{ t: number; bTen: number; bKids: number }> = ({ t, bTen, bKids }) => <Svg>
  <Swarm x={960} y={470} r={320} t={t + 6} die={0.5} elite={0.1 * rp(t, 0, 0.25)} />
  <Buds t={t + 6} e={rp(t, bKids, 0.7, EZ)} x={960} y={470} r={320} />
  <Rings x={960} y={470} t={t} at={0} c={POS} R={420} n={3} />
  <g opacity={rp(t, bTen, 0.3)} transform={`translate(1560,520) scale(${t >= bTen ? 0.88 + 0.12 * slam(t, bTen) : 1})`}><Big x={0} y={0} s="10%" size={120} c={POS} /></g>
  <g opacity={rp(t, bTen, 0.3)}><Lb x={1560} y={600} s="best" size={32} c={POS} /></g>
  <g opacity={rp(t, bKids, 0.35)}><Pill x={960} y={860} s="children" size={32} /></g>
  {t >= bKids && <Rings x={960} y={470} t={t} at={bKids} c={POS} R={260} n={2} />}
</Svg>;

// ── q5 · "a year they'd never seen": a sealed ring; "2026" lands on "year"; the padlock opens on "never" and 9 month arcs light (Jan–Sep).
const MON9 = ["J", "F", "M", "A", "M", "J", "J", "A", "S"];
export const Unseen: React.FC<{ t: number; bYear: number; bNever: number; bSeen: number }> = ({ t, bYear, bNever, bSeen }) => {
  const op = rp(t, bNever, 0.5, EZ); const k = 9 * rp(t, bNever, 0.9, EIO);
  return <Svg>
    <MonthRing x={960} y={480} r={300} k={k} n={9} c={POS} labels={MON9} o={rp(t, 0, 0.5)} />
    <circle cx={960} cy={480} r={250} fill="none" stroke={W(0.25)} strokeWidth={1.2} />
    <g opacity={rp(t, bYear, 0.35)} transform={`translate(960,520) scale(${t >= bYear ? 0.9 + 0.1 * slam(t, bYear) : 1})`}><Big x={0} y={0} s="2026" size={150} /></g>
    <Padlock x={960} y={300} s={0.8} open={op} c={op > 0.5 ? POS : "#fff"} o={rp(t, 0, 0.4)} />
    {t >= bNever && <Rings x={960} y={480} t={t} at={bNever} c={POS} R={380} n={2} />}
    <g opacity={rp(t, bSeen, 0.35)}><Pill x={960} y={870} s="never seen" size={32} /></g>
  </Svg>;
};

// ── q6 · Nasdaq logo; mint line rises on "rose" (axis ends 25,435 → 30,929); "+22%" slams on "twenty-two".
const NDQ = (() => { const R = rng(22); let w = 0; return Array.from({ length: 91 }, (_, i) => { const u = i / 90; w = w * 0.85 + (R() - 0.5) * 0.06; return [lerp(330, 1450, u), 760 - u * 380 - w * 260 * Math.sin(Math.PI * u)] as const; }); })();
export const Ndq22: React.FC<{ t: number; bNdq: number; bRose: number; bPct: number }> = ({ t, bNdq, bRose, bPct }) => {
  const e = rp(t, bRose, 0.9, EIO); const tip = NDQ[Math.round(90 * e)];
  return <>
    <Svg>
      <line x1={300} x2={1480} y1={800} y2={800} stroke={W(0.3)} strokeWidth={1.2} />
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={330 + i * 124.4} x2={330 + i * 124.4} y1={800} y2={i === 0 || i === 9 ? 816 : 808} stroke={W(0.4)} />)}
      <line x1={300} x2={1480} y1={760} y2={760} stroke={W(0.2)} strokeDasharray="2 8" />
      <Glow d={path(NDQ)} c={POS} sw={2.8} e={e} />
      {e > 0 && <circle cx={tip[0]} cy={tip[1]} r={7} fill={POS} />}
      <g opacity={rp(t, bRose, 0.4)}><Lb x={330} y={850} s={fmtN(SRC.y2026.ndqFrom)} size={28} c={W(0.7)} /><Lb x={1450} y={850} s={fmtN(SRC.y2026.ndqTo)} size={28} c={W(0.7)} /><Lb x={890} y={850} s="2026" size={28} c={W(0.5)} /></g>
      <g opacity={rp(t, bPct, 0.25)} transform={`translate(1640,${NDQ[90][1] + 30}) scale(${t >= bPct ? 0.88 + 0.12 * slam(t, bPct) : 1})`}><Big x={0} y={0} s={`+${SRC.y2026.ndqPct}%`} size={120} c={POS} /></g>
      {t >= bPct && <Rings x={NDQ[90][0]} y={NDQ[90][1]} t={t} at={bPct} c={POS} R={260} n={3} />}
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={bNdq} x={640} y={250} h={70} />
  </>;
};

// ── q7 · the champion again (faint Nasdaq line behind): gold crown + "#1", tips coral on "lost", "↓".
export const ChampLost: React.FC<{ t: number; bLost: number }> = ({ t, bLost }) => {
  const fall = rp(t, bLost, 0.6, EZ);
  return <Svg>
    <g opacity={0.22}><Glow d={path(NDQ)} c={POS} sw={2.4} /></g>
    <circle cx={960} cy={500} r={150} fill="rgba(4,9,13,0.6)" />
    <Crown x={960} y={500} t={t} size={92} e={rp(t, 0, 0.5)} fall={bLost} />
    <g opacity={rp(t, 0.1, 0.35)}><Pill x={960} y={680} s="champion" size={36} /></g>
    <g opacity={fall} transform={`translate(1210,${470 + fall * 40})`}><Big x={0} y={0} s="↓" size={150} c={NEG} /></g>
    {t >= bLost && <Rings x={960} y={500} t={t} at={bLost} c={NEG} R={320} n={3} />}
  </Svg>;
};

// ── q8 · CASH: the whole population floods mint from the centre (rings at 0); "+" slams on "made"; the fallen crown small at the side.
export const PopMade: React.FC<{ t: number; bMade: number }> = ({ t, bMade }) => <Svg>
  <Swarm x={960} y={470} r={330} t={t + 8} species={[{ c: POS, share: rp(t, 0, 0.7, EIO) }]} />
  <Rings x={960} y={470} t={t} at={0} c={POS} R={520} n={4} />
  <Crown x={300} y={330} t={t + 3} size={40} fall={0} o={0.8} />
  <g opacity={rp(t, 0.15, 0.35)}><Pill x={960} y={880} s="population" size={34} /></g>
  <g opacity={rp(t, bMade, 0.25)} transform={`translate(1560,540) scale(${t >= bMade ? 0.88 + 0.12 * slam(t, bMade) : 1})`}><Big x={0} y={0} s="+" size={200} c={POS} /></g>
</Svg>;

// ── q9 · RISER (0.86 s, all on at 0): champion ↓ | ? | population ↑ — both true.
export const BothTrue: React.FC<{ t: number }> = ({ t }) => <Svg>
  <Crown x={520} y={470} t={t + 3} size={70} fall={0} />
  <Pill x={520} y={640} s="champion ↓" size={34} />
  <Swarm x={1400} y={450} r={150} n={360} t={t} species={[{ c: POS, share: 1 }]} />
  <Pill x={1400} y={640} s="population ↑" size={34} />
  <QMark t={t + 0.7} at={0} x={960} y={440} size={220} fs={false} />
  <Lb x={960} y={720} s="both true" size={30} c={W(0.8)} />
</Svg>;

// ── loop · "So which one do you trust?": gold crown (left) vs mint swarm (right); a big "?" lands on "which", rings on "trust".
export const Trust: React.FC<{ t: number; bWhich: number; bTrust: number }> = ({ t, bWhich, bTrust }) => <Svg>
  <Crown x={420} y={480} t={t} size={80} e={rp(t, 0, 0.5)} />
  <Swarm x={1500} y={460} r={190} n={500} t={t} species={[{ c: POS, share: 1 }]} e={rp(t, 0, 0.8)} />
  {t > bWhich - 0.2 && <QMark t={t} at={bWhich - 0.2} x={960} y={430} size={300} fs={false} />}
  <Rings x={960} y={450} t={t} at={bTrust} c={C.peach} R={460} n={3} />
</Svg>;

