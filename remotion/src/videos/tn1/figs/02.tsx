// TN1 · 02_setup (44.8 s) — first-minute context compilation, one continuous scene, an event about every second, every beat keyed to a spoken word. NO coral/loss styling.
// who monogram Dennis + Chicago skyline · prince crown + pit rings · hall card + 2009 · eck two monograms, "innate" vs "learnable" rings · two classes timeline (Dec 1983/1984)
// weeks 14-tick calendar ring · faith monogram + doc (2003) · public doc opens · why hard to follow · road Ladder5 intro · honest SCHEMATIC chart + SOURCE tag · nottrade empty log · ask Ladder5 rung 1.
// Only numbers: 2009, 1983/1984, 2 weeks, 2003, 2 classes (all spoken). Portraits = monograms. No coral.
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { Shell, TagPill, Ladder5 } from "../story";
import { Svg, Lb, Big, Pill, TickRing, Crown, dr, count, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, C, display } from "../../bots/motifs";
import { Amb, Hits, Flow, Mono, mv, pk, slamS } from "./01";

const circ = (x: number, y: number, r: number) => `M${x - r},${y} a${r},${r} 0 1,1 ${2 * r},0 a${r},${r} 0 1,1 ${-2 * r},0`;
const BLD = Array.from({ length: 9 }, (_, i) => { const R = rng(i * 13 + 5); return { x: 1230 + i * 50, h: 90 + R() * 190, w: 36 }; });
const CAND = Array.from({ length: 22 }, (_, i) => { const R = rng(i * 5 + 9); return { c: R(), h: 30 + R() * 90, w: 8 + R() * 40 }; });
const CLS = (n: number, seed: number) => Array.from({ length: n }, (_, i) => { const R = rng(seed + i * 3); const a = R() * 6.28, r = 20 + R() * 55; return { dx: Math.cos(a) * r, dy: Math.sin(a) * r, ph: R() * 6, x0: (R() - 0.5) * 900, y0: -200 - R() * 200 }; });
const C83 = CLS(14, 11), C84 = CLS(14, 71);

const Pit: React.FC<{ t: number; at: number; x: number; y: number; burst: number }> = ({ t, at, x, y, burst }) => <g>
  {Array.from({ length: 6 }, (_, k) => { const r = 50 + k * 38 + 8 * pk(t, burst, 0.7) * (k % 2 ? 1 : -1); const e = rp(t, at + k * 0.09, 0.4);
    return <g key={k} opacity={e}><circle cx={x} cy={y} r={r} fill="none" stroke={k % 2 ? W(0.35) : TEAL} strokeWidth={k === 0 ? 3 : 1.8} strokeDasharray={k % 2 ? "3 9" : undefined} strokeDashoffset={-t * (k % 2 ? 12 : -12)} />
      {Array.from({ length: 3 + k }, (_, j) => { const a = (j / (3 + k)) * 6.283 + t * (k % 2 ? 0.5 : -0.5) + k; return <circle key={j} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r} r={4.5} fill={k === 0 ? GOLD : "#fff"} opacity={0.8} />; })}</g>; })}
  <circle cx={x} cy={y} r={14 + 4 * Math.sin(t * 4)} fill={GOLD} opacity={rp(t, at + 0.5, 0.3)} />
</g>;

export const Setup: React.FC<{ t: number; B: Record<string, number> }> = ({ t, B }) => {
  const mDen = mv([520, 500, 130], [1440, 520, 120], rp(t, B.eck, 0.8, EIO));
  const gPh1 = 1 - rp(t, B.eck, 0.5); const gEck = rp(t, B.eck, 0.4) * (1 - rp(t, B.two - 0.2, 0.5));
  const gTime = rp(t, B.two, 0.3) * (1 - rp(t, B.why - 0.1, 0.5));
  const stripE = rp(t, B.weeks - 0.2, 0.7, EIO);
  const denO = 1 - rp(t, B.two - 0.2, 0.5);
  const hudO = rp(t, B.eck, 0.4) * (1 - rp(t, B.two - 0.2, 0.5));
  // ───── timeline transform (axis centre y 560 → strip y 190, scale .72)
  const tlY = lerp(560, 170, stripE), tlS = lerp(1, 0.72, stripE);
  // ───── hall counter
  const v2009 = Math.round(count(t, B.two2, B.nine - B.two2, 2009, 2000));
  const v2003 = Math.round(count(t, B.two3, B.three - B.two3, 2003, 1990));
  // ───── why: follower dot on the rule staircase
  const WS = [[300, 760], [560, 760], [560, 690], [820, 690], [820, 620], [1080, 620], [1080, 550], [1340, 550], [1340, 480], [1600, 480]] as const;
  const wst = "M" + WS.map((p) => p.join(",")).join(" L");
  const wu = (t * 0.2) % 1; const wi = Math.min(8, Math.floor(wu * 9)); const wf = wu * 9 - wi;
  const dev = rp(t, B.whyW, 1.8) * 70 * Math.sin(t * 7) * (1 + rp(t, B.hard, 0.6));
  const fx = lerp(WS[wi][0], WS[wi + 1][0], wf), fy = lerp(WS[wi][1], WS[wi + 1][1], wf) + dev;
  const gWhy = rp(t, B.why, 0.4) * (1 - rp(t, B.road - 0.1, 0.4));
  // ───── ask target (rung 1 label)
  const gRoad = rp(t, B.road, 0.3) * (1 - rp(t, B.honest - 0.1, 0.4));
  const gHon = rp(t, B.honest, 0.3) * (1 - rp(t, B.nottrade - 0.1, 0.4)); const gNT = rp(t, B.nottrade, 0.3) * (1 - rp(t, B.ask - 0.1, 0.4)); const gAsk = rp(t, B.ask, 0.3);
  return <><Svg>
    <Amb t={t} />
    {/* ═══ who · prince · hall: Dennis monogram left, right zone swaps skyline → pit → hall card */}
    <g opacity={denO}>
      <Mono x={mDen[0]} y={mDen[1]} r={mDen[2]} t={t} at={0} ini="RD" name="Richard Dennis" nameAt={B.dennis} col={GOLD} />
      <g opacity={rp(t, B.prin, 0.3) * gPh1}><Crown x={mDen[0]} y={mDen[1] - mDen[2] - 70} t={t} e={rp(t, B.prin, 0.6)} size={46} /></g>
    </g>
    <g opacity={rp(t, B.chi - 0.1, 0.3) * (1 - rp(t, B.nick, 0.5))}>
      {BLD.map((b, i) => { const e = rp(t, B.chi + i * 0.05, 0.5, EZ); return <rect key={i} x={b.x} y={620 - b.h * e} width={b.w} height={b.h * e} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2} />; })}
      <line x1={1190} x2={1700} y1={620} y2={620} stroke={W(0.5)} strokeWidth={2} />
      {BLD.map((b, i) => <rect key={`w${i}`} x={b.x + 10} y={620 - b.h * 0.6 + ((t * 20 + i * 17) % 40)} width={6} height={8} fill={GOLD} opacity={0.5 + 0.4 * Math.sin(t * 3 + i)} />)}
      <g transform={`translate(1450,${300 + 8 * Math.sin(t * 3)})`} opacity={rp(t, B.chi, 0.4)}><path d="M0,60 C-40,10 -40,-40 0,-40 C40,-40 40,10 0,60 Z" fill="none" stroke={GOLD} strokeWidth={4} /><circle cx={0} cy={-8} r={12} fill={GOLD} /></g>
      <g transform={`translate(1450,700) scale(${t >= B.chi ? slamS(t, B.chi) : 0.9})`} opacity={rp(t, B.chi - 0.05, 0.2)}><Pill x={0} y={0} s="Chicago" size={44} /></g>
      {/* commodities tokens */}
      {[0, 1, 2].map((k) => { const x = 1280 + k * 170, e = rp(t, B.comm + k * 0.2, 0.4, EZ);
        return <g key={k} transform={`translate(${x},790) scale(${0.6 + 0.4 * e})`} opacity={e}><circle r={42} fill="rgba(4,9,13,0.6)" stroke={W(0.55)} strokeWidth={2} />
          {k === 0 && <g stroke={GOLD} strokeWidth={3} strokeLinecap="round"><line x1={0} x2={0} y1={26} y2={-26} />{[-14, 0, 14].map((y) => <g key={y}><line x1={0} y1={y} x2={-14} y2={y - 10} /><line x1={0} y1={y} x2={14} y2={y - 10} /></g>)}</g>}
          {k === 1 && <g stroke="#fff" strokeWidth={3} fill="none"><ellipse cx={0} cy={-18} rx={20} ry={7} /><path d="M-20,-18 V18 A20,7 0 0 0 20,18 V-18" /></g>}
          {k === 2 && <path d="M-28,16 L-16,-16 L16,-16 L28,16 Z" fill="none" stroke={GOLD} strokeWidth={3} strokeLinejoin="round" />}</g>; })}
      <g opacity={rp(t, B.comm, 0.3)}><Pill x={1330} y={890} s="commodities" size={34} /></g>
      <g opacity={rp(t, B.trader, 0.3)}><Pill x={1630} y={890} s="trader" size={34} bg={GOLD} /></g>
    </g>
    <g opacity={rp(t, B.nick, 0.3) * 0.9 * (1 - rp(t, B.eck - 0.2, 0.4))}>
      <text x={330} y={330} fill={C.peach} fontFamily={display} fontSize={170} fontWeight={300} opacity={rp(t, B.nick, 0.3)}>{"“"}</text>
      <g transform={`translate(520,830) scale(${t >= B.prin ? slamS(t, B.prin) : 0.9})`} opacity={rp(t, B.prin - 0.05, 0.3)}><Pill x={0} y={0} s="Prince of the Pit" size={40} bg={GOLD} /></g>
    </g>
    <g opacity={rp(t, B.the, 0.2) * (1 - rp(t, B.fut, 0.5))}><Pit t={t} at={B.the} x={1450} y={520} burst={B.pit} />
      <g opacity={rp(t, B.pit, 0.3)}><Pill x={1450} y={800} s="the Pit" size={40} /></g></g>
    <g opacity={rp(t, B.fut, 0.3) * (1 - rp(t, B.eck, 0.5))}>
      <rect x={1000} y={300} width={660} height={430} rx={26} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} pathLength={1} strokeDasharray={`${rp(t, B.fut, 0.8, EIO)} 1`} />
      <text x={1330} y={400} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={48} opacity={rp(t, B.fut, 0.3)}>Futures Industry</text>
      <text x={1330} y={470} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={56} fontWeight={500} opacity={rp(t, B.hallW, 0.3)}>Hall of Fame</text>
      {[-1, 1].map((sd) => <g key={sd} opacity={rp(t, B.fame, 0.5)}>{Array.from({ length: 7 }, (_, k) => <ellipse key={k} cx={1330 + sd * (190 - k * 4)} cy={650 - k * 28} rx={9} ry={20} transform={`rotate(${sd * (-30 + k * 9)} ${1330 + sd * (190 - k * 4)} ${650 - k * 28})`} fill="none" stroke={GOLD} strokeWidth={2} />)}</g>)}
      <g transform={`translate(1330,650) scale(${t >= B.nine ? slamS(t, B.nine) : 1})`} opacity={rp(t, B.two2 - 0.1, 0.2)}><Big x={0} y={0} s={`${v2009}`} size={130} c={t >= B.nine ? GOLD : "#fff"} /></g>
      <Rays x={1330} y={640} t={t} at={B.nine} c={GOLD} n={20} r0={120} r1={120} />
    </g>
    {/* hall HUD chip stays through the debate */}
    <g opacity={hudO}><Lb x={1640} y={86} s="Hall of Fame" size={30} c={W(0.8)} /><Big x={1640} y={150} s="2009" size={64} c={GOLD} /></g>
    {/* ═══ eck: two monograms and the two rings */}
    <g opacity={gEck}>
      <Mono x={480} y={520} r={120} t={t} at={B.fellow} ini="WE" name="William Eckhardt" nameAt={B.william} col="#fff" />
      <g opacity={rp(t, B.cant - 0.05, 0.3)} transform={`translate(480,800) scale(${t >= B.cant ? slamS(t, B.cant) : 0.9})`}><Pill x={0} y={0} s="can't be taught" size={36} /></g>
      <line x1={330} x2={lerp(330, 630, rp(t, B.taught, 0.35, EIO))} y1={800} y2={800} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={rp(t, B.taught, 0.1)} />
      {/* innate ring: solid, fixed, locked */}
      <g opacity={rp(t, B.innate, 0.4)}>
        {dr(circ(790, 520, 110), rp(t, B.innate, 0.6, EIO), LILAC, 4)}
        <circle cx={790} cy={520} r={84} fill="none" stroke={LILAC} strokeOpacity={0.55} strokeWidth={2} strokeDasharray="2 9" />
        {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * 6.283 - 1.57; const lit = k < 12 * rp(t, B.with, 0.6) || t > B.with + 0.7; return <line key={k} x1={790 + Math.cos(a) * 112} y1={520 + Math.sin(a) * 112} x2={790 + Math.cos(a) * 130} y2={520 + Math.sin(a) * 130} stroke={LILAC} strokeWidth={lit ? 3 : 1.2} />; })}
        <circle cx={790} cy={520} r={14 + 6 * pk(t, B.born, 0.6)} fill={LILAC} opacity={rp(t, B.born, 0.3)} />
        <path d={`M790,520 m-110,0 a110,110 0 0 1 220,0`} fill="none" stroke="#fff" strokeWidth={3} opacity={rp(t, B.or, 0.3)} strokeDasharray="4 8" />
        <g opacity={rp(t, B.not, 0.3)}><path d={`M790,520 m-110,0 a110,110 0 0 0 220,0`} fill="rgba(4,9,13,0.8)" stroke={W(0.45)} strokeWidth={2.5} strokeDasharray="8 8" /></g>
        <g transform={`translate(790,700) scale(${t >= B.innate ? slamS(t, B.innate) : 0.9})`}><Pill x={0} y={0} s="innate" size={40} bg={LILAC} /></g></g>
      {/* learnable ring: open, growing, crowd joins */}
      <g opacity={rp(t, B.den, 0.4)}>
        {[0, 1, 2, 3].map((k) => { const on = rp(t, B.said2 + k * 0.28, 0.5, EZ); const r = 50 + k * 26; return <circle key={k} cx={1130} cy={520} r={r} fill="none" stroke={TEAL} strokeWidth={2 + 3 * on} strokeOpacity={0.25 + 0.75 * on} strokeDasharray={on < 1 ? "6 8" : undefined} strokeDashoffset={-t * 14} />; })}
        {Array.from({ length: 24 }, (_, i) => { const R = rng(i + 40); const e = rp(t, B.anyone + R() * 0.7, 0.5, EZ); const a = R() * 6.28, r = 40 + R() * 80; return <circle key={i} cx={lerp(1130 + 260 * (R() - 0.5), 1130 + Math.cos(a + t * 0.6) * r, e)} cy={lerp(520 + 260 * (R() - 0.5), 520 + Math.sin(a + t * 0.6) * r, e)} r={5} fill={i < 22 ? TEAL : LILAC} opacity={e} />; })}
        <circle cx={1130} cy={520} r={110} fill="none" stroke={TEAL} strokeWidth={4} opacity={rp(t, B.learn, 0.5)} />
        <g transform={`translate(1130,700) scale(${t >= B.den ? slamS(t, B.den) : 0.9})`}><Pill x={0} y={0} s="learnable" size={40} bg={TEAL} /></g></g>
      <g opacity={rp(t, B.innate, 0.3)}><Pill x={960} y={520} s="vs" size={36} /></g>
      <Flow t={t} a={[900, 440]} b={[1020, 440]} t0={B.innate} t1={B.den + 2} c={LILAC} n={6} lift={40} />
      <Flow t={t} a={[1240, 600]} b={[1330, 600]} t0={B.said2} t1={B.two - 0.2} c={TEAL} n={6} lift={40} />
      <Hits t={t} list={[[B.fellow, 480, 520, "#fff", 240], [B.william, 480, 520, "#fff", 260], [B.said, 480, 520, "#fff", 200], [B.cant, 480, 800, "#fff", 220], [B.taught, 480, 520, "#fff", 280],
        [B.born, 790, 520, LILAC, 240], [B.with, 790, 520, LILAC, 260], [B.or, 790, 520, "#fff", 200], [B.not, 790, 520, W(0.7), 260],
        [B.said2, 1130, 520, TEAL, 240], [B.anyone, 1130, 520, TEAL, 260], [B.can, 1130, 520, TEAL, 280], [B.learn, 1130, 520, TEAL, 340]]} />
    </g>
    {/* ═══ two classes timeline → strip, weeks ring */}
    <g opacity={gTime} transform={`translate(960,${tlY}) scale(${tlS}) translate(-960,-560)`}>
      <line x1={340} x2={lerp(340, 1580, rp(t, B.two, 0.9, EIO))} y1={560} y2={560} stroke="#fff" strokeWidth={3} />
      {Array.from({ length: 21 }, (_, k) => <line key={k} x1={340 + k * 62} x2={340 + k * 62} y1={552} y2={k % 5 === 0 ? 540 : 546} stroke={W(0.5)} opacity={rp(t, B.two + k * 0.03, 0.2)} />)}
      <circle cx={lerp(340, 1580, (t * 0.35) % 1)} cy={560} r={5} fill={GOLD} opacity={0.8} />
      {[[620, B.dec, B.e83, "Dec 1983", C83], [1300, B.n84, B.e84, "Dec 1984", C84]].map(([x, a, b, s, cl]) => { const X = x as number, A = a as number, Bb = b as number;
        return <g key={s as string}>
          <g opacity={rp(t, A, 0.3)}><line x1={X} x2={X} y1={560} y2={640} stroke="#fff" strokeWidth={2} /><circle cx={X} cy={560} r={9} fill={GOLD} /></g>
          {(cl as typeof C83).map((d, i) => { const e = rp(t, A + 0.1 + i * 0.03, 0.55, EZ); return <circle key={i} cx={lerp(X + d.x0, X + d.dx, e)} cy={lerp(560 + d.y0, 460 + d.dy * 0.6, e)} r={6 + 1.5 * Math.sin(t * 3 + d.ph)} fill={X < 900 ? POS : TEAL} opacity={e * 0.9} />; })}
          <circle cx={X} cy={460} r={92} fill="none" stroke={X < 900 ? POS : TEAL} strokeWidth={2} strokeDasharray="5 8" strokeDashoffset={-t * 14} opacity={rp(t, Bb, 0.4)} />
          <g transform={`translate(${X},710) scale(${t >= A ? slamS(t, A) : 0.9})`} opacity={rp(t, A - 0.05, 0.2)}><Pill x={0} y={0} s={s as string} size={40} /></g></g>; })}
      <g opacity={(1 - stripE) * rp(t, B.two, 0.3)} transform={`translate(960,330) scale(${t >= B.two ? slamS(t, B.two) : 0.9})`}><Big x={0} y={0} s="2" size={130} c="#fff" /></g>
      <g opacity={(1 - stripE) * rp(t, B.classes, 0.3)}><Pill x={960} y={400} s="classes" size={38} /></g>
      <Flow t={t} a={[620, 460]} b={[1300, 460]} t0={B.and} t1={B.n84 + 0.4} c={GOLD} n={10} lift={120} />
    </g>
    <g opacity={rp(t, B.weeks, 0.3) * (1 - rp(t, B.faith - 0.1, 0.5))}>
      <TickRing x={960} y={610} r={175} t={t} n={14} major={1} c={W(0.35)} o={0.5} spin={0} />
      {Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * 6.283 - 1.57; const on = rp(t, B.weeks + k * 0.072, 0.25); return <g key={k}><circle cx={960 + Math.cos(a) * 175} cy={610 + Math.sin(a) * 175} r={10 + 8 * on * (1 - 0.3 * Math.sin(t * 3 + k))} fill={on > 0 ? GOLD : "none"} stroke={W(0.5)} strokeWidth={2} opacity={0.4 + 0.6 * on} /></g>; })}
      <g transform={`translate(960,650) scale(${t >= B.weeks ? slamS(t, B.weeks) : 0.9})`}><Big x={0} y={0} s="2" size={170} c="#fff" /></g>
      <Lb x={960} y={720} s="weeks" size={44} c="#fff" />
      <g opacity={rp(t, B.train, 0.3)}><Pill x={960} y={880} s="training" size={38} /></g>
      <Hits t={t} list={[[B.weeks, 960, 610, GOLD, 300], [B.weeksW, 960, 610, "#fff", 260], [B.train, 960, 610, GOLD, 320]]} rays />
    </g>
    {/* ═══ faith: monogram + doc (2003) → public */}
    <g opacity={rp(t, B.faith, 0.2) * (1 - rp(t, B.why, 0.5))}>
      <Mono x={480} y={620} r={110} t={t} at={B.faith} ini="CF" name="Curtis Faith" nameAt={B.faithN} col={TEAL} />
      {(() => { const open = rp(t, B.pub, 0.6, EZ); const dx = 1330 + open * 40;
        return <g>
          <g opacity={open}><rect x={dx - 20} y={480} width={340} height={400} rx={18} fill="rgba(4,9,13,0.5)" stroke={W(0.4)} strokeWidth={2} transform={`rotate(${open * 5} 1330 680)`} /></g>
          <rect x={1160} y={470} width={340} height={400} rx={18} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.4} pathLength={1} strokeDasharray={`${rp(t, B.publ, 0.7, EIO)} 1`} />
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={1190} y={510 + k * 42} width={(k % 3 === 2 ? 180 : 260) * rp(t, B.rules + k * 0.07, 0.3)} height={12} rx={6} fill={k === 0 ? POS : W(0.55)} />)}
          <g transform={`translate(1330,445) scale(${t >= B.three ? slamS(t, B.three) : 1})`} opacity={rp(t, B.two3 - 0.1, 0.2)}><Big x={0} y={0} s={`${v2003}`} size={110} c={t >= B.three ? TEAL : "#fff"} /></g>
          <g opacity={rp(t, B.publ - 0.05, 0.2) * (1 - rp(t, B.pub, 0.3))}><Pill x={1330} y={895} s="rules published" size={36} bg={TEAL} /></g>
          <g opacity={rp(t, B.pubW, 0.3)} transform={`translate(1330,895) scale(${t >= B.pubW ? slamS(t, B.pubW) : 0.9})`}><Pill x={0} y={0} s="public" size={40} bg={POS} /></g>
          <g opacity={rp(t, B.pub, 0.4)}><circle cx={820} cy={620} r={90} fill="none" stroke={t >= B.pubW ? POS : W(0.6)} strokeWidth={3} /><ellipse cx={820} cy={620} rx={36} ry={90} fill="none" stroke={W(0.45)} /><line x1={730} x2={910} y1={620} y2={620} stroke={W(0.45)} /><ellipse cx={820} cy={620} rx={90} ry={34} fill="none" stroke={W(0.35)} /></g>
          <Flow t={t} a={[1180, 620]} b={[910, 620]} t0={B.pub + 0.2} t1={B.pubW + 0.8} c={POS} n={10} lift={60} />
          <Flow t={t} a={[600, 620]} b={[1160, 560]} t0={B.publ} t1={B.rules + 1.2} c={TEAL} n={10} lift={120} />
          <Hits t={t} list={[[B.faith, 480, 620, TEAL, 240], [B.curtis, 480, 620, TEAL, 260], [B.faithN, 480, 620, TEAL, 280], [B.publ, 1330, 680, TEAL, 260], [B.rules, 1330, 680, "#fff", 240], [B.three, 1330, 560, TEAL, 360],
            [B.pub, 1330, 680, POS, 240], [B.rule, 1330, 680, "#fff", 220], [B.pubW, 820, 620, POS, 320]]} rays />
        </g>; })()}
    </g>
    {/* ═══ why: hard to follow */}
    <g opacity={gWhy}>
      {dr(wst, rp(t, B.why, 1.0, EIO), POS, 3)}
      <path d={wst} fill="none" stroke={W(0.15)} strokeWidth={1.4} strokeDasharray="3 8" />
      <circle cx={fx} cy={fy} r={13} fill="#fff" /><circle cx={fx} cy={fy} r={26 + 3 * Math.sin(t * 5)} fill="none" stroke={W(0.5)} />
      <line x1={fx} x2={fx} y1={fy} y2={lerp(fy, fy - dev, 1)} stroke={W(0.3)} strokeDasharray="3 6" />
      <g transform={`translate(1560,330)`} opacity={rp(t, B.quest, 0.4)}><text textAnchor="middle" y={80} fill={C.peach} fontFamily={display} fontWeight={300} fontSize={240} opacity={0.75 + 0.15 * Math.sin(t * 3)}>?</text></g>
      <g opacity={rp(t, B.whyW, 0.3)}><Pill x={620} y={380} s="why?" size={48} /></g>
      <g opacity={rp(t, B.hard, 0.3)}><Pill x={960} y={860} s="so hard to follow" size={40} /></g>
      <Hits t={t} list={[[B.quest, 1560, 440, C.peach, 300], [B.whyW, 620, 380, "#fff", 240], [B.hard, fx, fy, "#fff", 240], [B.follow, fx, fy, POS, 300]]} rays />
      <Flow t={t} a={[300, 760]} b={[1600, 480]} t0={B.quest} t1={B.road - 0.2} c={POS} n={12} lift={160} />
    </g>
    {/* ═══ road: five questions then the fortune (Ladder5 intro drawn below as its own svg) */}
    <g opacity={gRoad}>
      <g opacity={rp(t, B.fortune, 0.3)}><Pill x={1500} y={880} s="then the fortune" size={38} bg={GOLD} /></g>
      <Hits t={t} list={[[B.road, 520, 520, POS, 300], [B.q, 960, 520, "#fff", 340], [B.then, 1500, 700, "#fff", 240], [B.fortune, 1500, 880, GOLD, 320]]} rays />
    </g>
    {/* ═══ honest: SCHEMATIC chart is the source's example, not mine */}
    <g opacity={gHon}>
      <g opacity={1 - 0.5 * rp(t, B.notW, 0.4)}>
        <rect x={300} y={300} width={820} height={470} rx={20} fill="rgba(4,9,13,0.5)" stroke={W(0.5)} strokeWidth={2.2} strokeDasharray="10 8" strokeDashoffset={-t * 10} />
        {CAND.map((c, i) => { const e = rp(t, B.numbers + i * 0.03, 0.3, EZ); const x = 340 + i * 34, y = 540 + Math.sin(i * 0.5) * 80 - i * 6; return <g key={i} opacity={0.35 * rp(t, B.chart, 0.3) + 0.2 * e}><line x1={x + 8} x2={x + 8} y1={y - c.h} y2={y + c.h * 0.7} stroke={W(0.5)} /><rect x={x} y={y - c.h * 0.3} width={16} height={c.h * 0.6} fill="none" stroke={W(0.7)} /></g>; })}
        <TagPill x={710} y={720} t={t} kind="schematic" e={rp(t, B.chart, 0.4)} size={26} />
        <g opacity={rp(t, B.chart, 0.3)}><Pill x={710} y={260} s="chart numbers" size={36} /></g>
      </g>
      <g opacity={rp(t, B.source, 0.3)}>
        <rect x={1260} y={360} width={420} height={236} rx={22} fill="rgba(4,9,13,0.6)" stroke={TEAL} strokeWidth={3} />
        <path d="M1430,420 L1430,536 L1530,478 Z" fill={TEAL} opacity={0.8 + 0.2 * Math.sin(t * 4)} />
        <Pill x={1470} y={650} s="source video" size={38} bg={TEAL} />
        <g opacity={rp(t, B.video, 0.3)}><TagPill x={1470} y={750} t={t} kind="source" e={rp(t, B.video, 0.4)} size={30} /></g>
      </g>
      <g opacity={rp(t, B.example, 0.3)}><Pill x={1120} y={460} s="example" size={34} /></g>
      <g opacity={rp(t, B.notW, 0.3)} transform={`translate(1470,850) scale(${t >= B.notW ? slamS(t, B.notW) : 0.9})`}><Pill x={0} y={0} s="not mine" size={44} /></g>
      <Flow t={t} a={[1260, 480]} b={[1110, 520]} t0={B.example} t1={B.notW + 0.6} c={TEAL} n={9} lift={60} />
      <Hits t={t} list={[[B.honest, 700, 530, "#fff", 300], [B.chart, 710, 260, "#fff", 220], [B.numbers, 700, 530, "#fff", 300], [B.source, 1470, 480, TEAL, 280], [B.video, 1470, 750, TEAL, 240], [B.example, 1120, 460, "#fff", 220], [B.notW, 1470, 850, "#fff", 240], [B.mine, 1470, 850, "#fff", 280]]} rays />
    </g>
    {/* ═══ nottrade: not a Turtle, no trades run (empty dashed slots) */}
    <g opacity={gNT}>
      <g opacity={rp(t, B.nottrade, 0.3)}><Shell x={620} y={540} t={t} r={110} rings={2} col={POS} o={0.8} />
        <g opacity={rp(t, B.turtle, 0.3)}><circle cx={620} cy={540} r={250} fill="none" stroke={W(0.55)} strokeWidth={3} strokeDasharray="14 10" strokeDashoffset={-t * 18} />
          <line x1={440} y1={720} x2={lerp(440, 800, rp(t, B.turtle, 0.5, EIO))} y2={lerp(720, 360, rp(t, B.turtle, 0.5, EIO))} stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>
        <g opacity={rp(t, B.turtle - 0.05, 0.3)}><Pill x={620} y={880} s="not a Turtle" size={42} /></g></g>
      <g opacity={rp(t, B.ran, 0.3)}>
        {[0, 1, 2, 3].map((k) => <g key={k}><rect x={1140} y={330 + k * 110} width={560} height={78} rx={16} fill="none" stroke={W(0.5)} strokeWidth={2.4} strokeDasharray="10 8" strokeDashoffset={-t * 12} opacity={rp(t, B.ran + k * 0.1, 0.3)} />
          <circle cx={1180} cy={369 + k * 110} r={8} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="3 4" /></g>)}
        <rect x={1140} y={322 + ((t * 120) % 440)} width={560} height={4} fill={POS} opacity={0.45} />
        <g opacity={rp(t, B.no, 0.3)}><Pill x={1420} y={820} s="no trades run" size={44} bg={POS} /></g></g>
      <Hits t={t} list={[[B.nottrade, 620, 540, "#fff", 300], [B.turtle, 620, 540, "#fff", 340], [B.ran, 1420, 500, POS, 280], [B.no, 1420, 500, POS, 260], [B.trades, 1420, 820, POS, 300]]} rays />
    </g>
    {/* ═══ ask: rung 1 pulses on the words */}
    <g opacity={gAsk}>
      <Flow t={t} a={[520, 520]} b={[1500, 245]} t0={B.ask} t1={B.ask + 2.9} c={C.peach} n={12} lift={160} />
      <Hits t={t} list={[[B.ask, 1500, 245, C.peach, 280], [B.oneW, 1500, 245, "#fff", 260], [B.canW, 1500, 245, C.peach, 280], [B.you, 520, 520, "#fff", 260], [B.really, 1500, 245, "#fff", 300], [B.teach, 1500, 245, C.peach, 320], [B.thisW, 520, 520, C.peach, 380]]} rays />
    </g>
  </Svg>
  {t >= B.road && t < B.honest + 0.3 && <Ladder5 t={t - B.road} beats={[0.05, 0.4, 0.75, 1.2, 1.65]} o={rp(t, B.road, 0.3) * (1 - rp(t, B.honest - 0.1, 0.35))} />}
  {t >= B.ask && <Ladder5 t={t - B.ask} step={1} o={rp(t, B.ask, 0.35)} />}</>;
};
void TEAL; void LILAC; void GOLD;
