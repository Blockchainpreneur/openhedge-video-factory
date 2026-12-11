// KNEW v1 · 06_why — mid CTA. Futures traders hold a POSITION (gold weight), the crowd an OPINION (mint bubble) → zap link, futures arrive first (Race, order only);
// a balance: "opinions: cheap" vs "positions: cost" (gavel); OpenHedge logo ALONE in its frame + 100 abstract dots (top 100 hedge funds) → filter ring → a few
// convex payoff shapes (no axes, no values) + "hard rules"; Plug (no code); back to the crowd → "?" spark.
// Never "done for you", no returns, no other logo in the OpenHedge frame, no code shown.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, LILAC, POS, NEG, C, display, Pulse, Link, Race } from "../motifs";
import { QMark } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { Pop, BACK, Hit, Phyl } from "./05";

/** speech bubble with a mint dot crowd inside (the crowd's opinion). */
const Bubble: React.FC<{ x: number; y: number; t: number; s?: number; o?: number }> = ({ x, y, t, s = 1, o = 1 }) => <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-120,-80 Q-120,-110 -90,-110 H90 Q120,-110 120,-80 V60 Q120,90 90,90 H-20 L-60,130 L-50,90 H-90 Q-120,90 -120,60 Z" fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.4} />
  <Phyl n={36} x={0} y={-10} r={70} t={t} c={POS} dot={4} />
</g>;
/** a gold weight (the position) hanging on a chain. */
const Weight: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
  <circle cx={0} cy={-46} r={16} fill="none" stroke={GOLD} strokeWidth={3} />
  <path d="M-46,-30 H46 L66,44 H-66 Z" fill={GOLD} fillOpacity={0.22} stroke={GOLD} strokeWidth={2.8} strokeLinejoin="round" />
  <text x={0} y={30} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={48} fontWeight={300}>$</text>
</g>;

// ── money/pos · ZAP LINK: crowd (opinion bubble) ⚡ futures (gold ring + weight = position); futures arrive first.  b = [pos, opinion, position, moved, first]
export const Pos06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bP, bO, bPo, bM, bF] = b; const CX = 520, FX = 1400, Y = 320;
  const zap = rp(t, bP - 0.05, 0.2); const drop = rp(t, bPo - 0.25, 0.35, EIO);
  const zz = Array.from({ length: 9 }, (_, i) => [lerp(CX + 150, FX - 140, i / 8), Y + (i % 2 ? -28 : 28) * (i === 0 || i === 8 ? 0 : 1) * (0.6 + 0.4 * Math.sin(t * 20 + i))] as const);
  const rt = t - bM + 0.15; const fb = bF - bM + 0.35;
  return <Svg>
    {/* futures node: money on the line */}
    <TickRing x={FX} y={Y} r={150} t={t} n={60} major={5} c={GOLD} o={0.55} e={rp(t, 0, 0.6)} />
    <circle cx={FX} cy={Y} r={115} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeWidth={2.6} opacity={rp(t, 0, 0.4)} />
    <Pop t={t} at={0.1} x={FX} y={Y + 34}><Big x={FX} y={Y + 34} s="$" size={110} c={GOLD} /></Pop>
    <Pulse x={FX} y={Y} t={t} at={0.2} c={GOLD} R={200} n={2} />
    <Pop t={t} at={bP - 0.1} x={FX} y={Y - 180}><Lb x={FX} y={Y - 180} s="futures traders" size={34} c={GOLD} /></Pop>
    {/* crowd */}
    <Bubble x={CX} y={Y} t={t} s={0.7 + 0.3 * rp(t, 0.3, 0.6, BACK)} o={rp(t, 0.3, 0.4)} />
    <Pop t={t} at={bP - 0.3} x={CX} y={Y - 160}><Lb x={CX} y={Y - 160} s="the crowd" size={34} c={POS} /></Pop>
    {zap > 0 && <g opacity={lerp(1, 0.35, rp(t, bP + 0.5, 0.5))}><Glow d={path(zz)} c="#fff" sw={2.6} e={zap} /></g>}
    {t >= bP && <><Hit x={CX + 150} y={Y} t={t} at={bP} c={POS} R={200} /><Hit x={FX - 140} y={Y} t={t} at={bP + 0.05} c={GOLD} R={200} /></>}
    <Link x1={CX + 150} y1={Y + 40} x2={FX - 140} y2={Y + 40} t={t} at={bP + 0.3} d={0.5} c={W(0.5)} />
    <Pop t={t} at={bO - 0.25} x={CX} y={Y + 200}><Pill x={CX} y={Y + 200} s="opinion" size={40} bg={POS} /></Pop>
    <line x1={FX} x2={FX} y1={Y + 115} y2={lerp(Y + 115, Y + 180, drop)} stroke={GOLD} strokeWidth={2} opacity={drop} />
    <Weight x={FX} y={lerp(Y + 120, Y + 230, drop)} o={drop} />
    {t >= bPo && <Hit x={FX} y={Y + 230} t={t} at={bPo + 0.1} c={GOLD} R={180} />}
    <Pop t={t} at={bPo} x={FX + 230} y={Y + 240}><Pill x={FX + 230} y={Y + 240} s="position" size={40} bg={GOLD} /></Pop>
    {/* who arrives first (order only) */}
    <g opacity={rp(t, bM - 0.3, 0.4)}>
      <Race t={Math.max(0, rt)} fa={fb + 1.1} fb={fb} x0={560} x1={1540} y={740} gapY={100} />
    </g>
    <Pop t={t} at={bF + 0.1} x={1600} y={850}><Lb x={1600} y={850} s="first" size={36} c={GOLD} a="start" /></Pop>
  </Svg>;
};

// ── bridge · GAVEL: a balance beam — opinions (cheap, light) vs positions (cost, heavy) tips right.  b = [cheap, positions, cost]
export const Bridge06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCh, bPs, bCo] = b; const PX = 960, PY = 520, L = 440;
  const tilt = lerp(0, 9, rp(t, bPs - 0.2, 1.0, EIO)) + lerp(0, 3, rp(t, bCo, 0.4, EZ)); const a = (tilt * Math.PI) / 180;
  const lx = PX - Math.cos(a) * L, ly = PY - Math.sin(a) * L, rx = PX + Math.cos(a) * L, ry = PY + Math.sin(a) * L;
  const gav = rp(t, 0, 0.18, EIO); const gAng = lerp(-50, 0, gav) - lerp(0, 30, rp(t, 0.35, 0.5));
  return <Svg>
    <path d={`M${PX},${PY} L${PX - 60},${PY + 260} H${PX + 60} Z`} fill="rgba(4,9,13,0.5)" stroke={W(0.7)} strokeWidth={2.2} />
    <line x1={PX - 260} x2={PX + 260} y1={PY + 262} y2={PY + 262} stroke={W(0.4)} strokeWidth={1.6} />
    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    <circle cx={PX} cy={PY} r={12} fill="#fff" />
    {/* left pan: opinions */}
    <line x1={lx} y1={ly} x2={lx} y2={ly + 110} stroke={POS} strokeWidth={1.6} />
    <path d={`M${lx - 110},${ly + 110} Q${lx},${ly + 170} ${lx + 110},${ly + 110}`} fill="none" stroke={POS} strokeWidth={2.4} />
    <Bubble x={lx} y={ly + 50} t={t} s={0.42} />
    <Lb x={lx} y={ly + 220} s="opinions" size={36} c={POS} />
    {/* right pan: positions */}
    <line x1={rx} y1={ry} x2={rx} y2={ry + 110} stroke={GOLD} strokeWidth={1.6} />
    <path d={`M${rx - 110},${ry + 110} Q${rx},${ry + 170} ${rx + 110},${ry + 110}`} fill="none" stroke={GOLD} strokeWidth={2.4} />
    <Weight x={rx} y={ry + 84} s={0.75} o={rp(t, bPs - 0.2, 0.3)} />
    <Pop t={t} at={bPs - 0.2} x={rx} y={ry + 220}><Lb x={rx} y={ry + 220} s="positions" size={36} c={GOLD} /></Pop>
    {/* gavel strike at the cue */}
    <g transform={`translate(${PX + 20},${PY - 40}) rotate(${gAng})`} opacity={lerp(1, 0.35, rp(t, 0.6, 0.6))}>
      <line x1={0} y1={0} x2={170} y2={-170} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <rect x={-40} y={-26} width={110} height={52} rx={12} transform="rotate(45)" fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={3} />
    </g>
    <Hit x={PX} y={PY - 20} t={t} at={0.15} c="#fff" R={320} />
    <Pop t={t} at={bCh - 0.2} x={500} y={190}><Pill x={500} y={190} s="opinions: cheap" size={44} bg={POS} /></Pop>
    <Pop t={t} at={bCo - 0.2} x={1420} y={190}><Pill x={1420} y={190} s="positions: cost" size={44} bg={GOLD} /></Pop>
    {t >= bCo && <Hit x={rx} y={ry + 120} t={t} at={bCo} c={GOLD} R={220} />}
  </Svg>;
};

// ── agent…asym · BIG REVEAL: the OpenHedge logo ALONE (no other logo in this frame); "doesn't read odds" (empty tube, struck); 100 abstract dots
// (top 100 hedge funds) → filter ring → a few convex payoff shapes (schematic, no axes or values) + "hard rules".
// b = [founded, read, odds, top, hundred, filter, asym, asymmetric, hard]
const KEEP = [6, 23, 41, 58, 77];
export const Agent06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bFo, bRd, bOd, bTop, b100, bFi, bAs, bAsy, bHr] = b;
  const mv = rp(t, bTop - 0.3, 0.7, EIO); const LH = 110; const ly = lerp(430, 150, mv), ls = lerp(1, 0.62, mv);
  const DX = 420, DY = 520, DR = 200; const n = Math.round(count(t, bTop, b100 + 0.3 - bTop, 100));
  const fil = rp(t, bFi - 0.1, 0.9, EIO); const FX = 960, FY = 520;
  return <>
    <Svg>
      {/* reveal around the logo */}
      <g opacity={1 - mv}>
        <TickRing x={960} y={430} r={330} t={t} n={100} major={10} c={POS} o={0.5} e={rp(t, 0, 0.9)} />
        <Hit x={960} y={430} t={t} at={0} c={POS} R={480} />
        <Pop t={t} at={bFo - 0.2} x={960} y={600}><Pill x={960} y={600} s="my company" size={38} /></Pop>
        {/* the odds it does not read: an empty tube, struck */}
        <g opacity={rp(t, bRd - 0.2, 0.3)}>
          <rect x={1580} y={260} width={46} height={340} rx={23} fill="none" stroke={W(0.55)} strokeWidth={2} />
          <Lb x={1603} y={660} s="odds" size={34} c={W(0.7)} />
          <line x1={1520} y1={600} x2={lerp(1520, 1690, rp(t, bOd - 0.1, 0.3))} y2={lerp(600, 250, rp(t, bOd - 0.1, 0.3))} stroke={NEG} strokeWidth={5} strokeLinecap="round" />
        </g>
      </g>
      {/* 100 abstract dots on a ring */}
      <g opacity={rp(t, bTop - 0.1, 0.3)}>
        <TickRing x={DX} y={DY} r={DR + 40} t={t} n={100} major={10} o={0.35} />
        {Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2 + t * 0.03; const keep = KEEP.includes(i);
          const dim = keep ? 1 : lerp(0.9, 0.22, fil); return <circle key={i} cx={DX + Math.cos(a) * DR} cy={DY + Math.sin(a) * DR} r={keep && fil > 0.5 ? 9 : 6} fill={keep && fil > 0.5 ? POS : "#fff"} opacity={dim} />; })}
        <Big x={DX} y={DY + 45} s={`${n}`} size={130} />
        <Pill x={DX} y={DY + DR + 110} s="top 100 hedge funds" size={36} />
      </g>
      {/* filter */}
      <g opacity={rp(t, bFi - 0.2, 0.3)}>
        <TickRing x={FX} y={FY} r={120} t={t} n={48} major={4} c={POS} o={0.7} spin={20} />
        <path d={`M${FX - 70},${FY - 60} H${FX + 70} L${FX + 14},${FY + 10} V${FY + 70} L${FX - 14},${FY + 56} V${FY + 10} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
        <Lb x={FX} y={FY + 190} s="filter" size={36} c="#fff" />
      </g>
      {KEEP.map((k, i) => { const a = -Math.PI / 2 + (k / 100) * Math.PI * 2 + t * 0.03; return <Link key={k} x1={DX + Math.cos(a) * DR} y1={DY + Math.sin(a) * DR} x2={FX - 120} y2={FY} t={t} at={bFi + i * 0.08} d={0.5} c={POS} bend={0.05 * (i - 2)} />; })}
      {t >= bFi && <Pulse x={FX} y={FY} t={t} at={bFi + 0.3} c={POS} R={160} n={2} />}
      {/* a few convex payoffs (shape only) */}
      <Link x1={FX + 125} y1={FY} x2={1290} y2={FY} t={t} at={bAs - 0.1} d={0.4} c={POS} />
      <g opacity={rp(t, bAs - 0.1, 0.3)}>
        <line x1={1310} x2={1700} y1={640} y2={640} stroke={W(0.4)} strokeWidth={1.4} />
        <line x1={1310} x2={1310} y1={320} y2={660} stroke={W(0.4)} strokeWidth={1.4} />
        {[0, 1, 2].map((k) => { const P = Array.from({ length: 40 }, (_, i) => { const u = i / 39; const x = 1320 + u * 370; const kink = 0.45 + k * 0.05;
          const y = 620 - (u < kink ? 6 * u : 6 * kink + Math.pow((u - kink) / (1 - kink), 1.8) * (240 + k * 40)); return [x, y] as const; });
          return <Glow key={k} d={path(P)} c={POS} sw={2.4} e={rp(t, bAs + k * 0.25, 0.9, EIO)} o={1 - k * 0.2} />; })}
      </g>
      <Pop t={t} at={bAsy - 0.15} x={1500} y={260}><Pill x={1500} y={260} s="most asymmetric" size={40} bg={POS} /></Pop>
      <Pop t={t} at={bHr - 0.15} x={1500} y={740}><Pill x={1500} y={740} s="hard rules" size={40} /></Pop>
      {t >= bHr && <Pulse x={1500} y={740} t={t} at={bHr} c="#fff" R={160} n={2} />}
    </Svg>
    {/* the OpenHedge logo — alone in its frame */}
    <div style={{ position: "absolute", inset: 0, transformOrigin: "960px 430px", transform: `translate(0px,${ly - 430}px) scale(${ls * (0.9 + 0.1 * rp(t, 0, 0.5))})` }}>
      <LogoAt slug="openhedge" t={t} at={0} x={960 - 1.8 * LH} y={430} h={LH} />
    </div>
  </>;
};

// ── back/almost · back to the crowd → RISER ends on "Because": a lilac "?" spark (round 4 is coming).  b = [crowd, almost, worked]
export const Back06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCr, bAl, bWk] = b; const CX = 560, QX = 1320, Y = 430;
  return <Svg>
    <TickRing x={CX} y={Y} r={170} t={t} n={72} major={6} c={POS} o={0.6} e={rp(t, 0, 0.6)} />
    <Phyl n={60} x={CX} y={Y} r={120} t={t} c={POS} dot={5} e={rp(t, 0, 0.8)} />
    <Pop t={t} at={bCr - 0.2} x={CX} y={Y + 250}><Lb x={CX} y={Y + 250} s="the crowd" size={38} c={POS} /></Pop>
    <Link x1={CX + 190} y1={Y} x2={QX - 200} y2={Y} t={t} at={0.4} d={0.5} c={POS} />
    <circle cx={QX} cy={Y} r={180} fill="none" stroke={LILAC} strokeWidth={2} strokeDasharray="4 9" opacity={rp(t, 0.3, 0.4)} transform={`rotate(${t * 20},${QX},${Y})`} />
    {t >= bAl - 0.05 && <QMark t={t} at={bAl - 0.05} x={QX} y={Y} size={280} fs={false} color={LILAC} />}
    {t >= bAl && <><Rings x={QX} y={Y} t={t} at={bAl} c={LILAC} R={380} n={3} /><Rays x={QX} y={Y} t={t} at={bAl} c={LILAC} n={20} r0={200} r1={180} /></>}
    <Pop t={t} at={bWk - 0.3} x={QX} y={Y + 290}><Pill x={QX} y={Y + 290} s="almost worked" size={40} bg={LILAC} /></Pop>
  </Svg>;
};
