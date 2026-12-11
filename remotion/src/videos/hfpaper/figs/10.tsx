// HFPAPER v1 · 10_agent — mid CTA (dur 22.0 s). Pattern from aisystem figs/10 (Agent10), rebuilt for hfpaper cues and without CSS filters.
// SFX → visual: bridge impact_soft (fund ring + copy ring slam in) · oh big_reveal (OpenHedge globe ALONE + mint ring + rays) · asym zap_link (the few kept dots zap into the
// filter ring, convex payoff shapes) · back transition (Q5 ring returns + small "?").
// Logo frame: no other logo, no fund names, no returns, no code, never "done for you". The globe = public/gpt3/logos/openhedge.svg via staticFile (already white strokes → no filter).
import React from "react";
import { Img, staticFile } from "remotion";
import { Svg, Lb, Big, Glow, path, count, TickRing, W, rp, lerp, EIO, GOLD, Pulse, Link, POS, NEG, C, display } from "../motifs";
import { QMark, TEST_COL } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Halo, back } from "../../knew/figs/01";
import { PP } from "../../news830/figs/07";
import { Check } from "../../trump/figs/03";

// ── bridge → oh. b = [problem, bridge2, rule, risk, is]
export const F10Bridge: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [problem, b2, rule, risk, is] = b; const k = slam(t, 0.03); const FX = 520, CX = 760, Y = 450; const DX = 1420;
  const slot = rp(t, b2, 0.5, EIO);
  return <Svg>
    <g transform={`translate(640,${Y}) scale(${k}) translate(-640,${-Y})`}>
      <TickRing x={FX} y={Y} r={170} t={t} n={60} major={5} c={GOLD} o={0.6} spin={6} />
      <circle cx={FX} cy={Y} r={140 + 3 * Math.sin(t * 2)} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2.6} />
      <Lb x={FX - 30} y={Y + 12} s="fund" size={36} c={GOLD} />
      <circle cx={CX} cy={Y} r={140 + 3 * Math.sin(t * 2 + 1.5)} fill="none" stroke="#fff" strokeWidth={2.6} strokeDasharray="10 9" strokeDashoffset={-t * 20} />
      <Lb x={CX + 40} y={Y + 12} s="copy" size={36} c="#fff" />
    </g>
    {t < 1.2 && <><Rings x={640} y={Y} t={t} at={0.03} c="#fff" R={560} n={3} /><Rays x={640} y={Y} t={t} at={0.03} c="#fff" n={20} r0={230} r1={160} /></>}
    {[0, 1, 2].map((i) => { const ph = (t * 0.7 + i / 3) % 1; return <circle key={i} cx={lerp(FX, CX, ph)} cy={Y - 150 - Math.sin(ph * Math.PI) * 40} r={6} fill={GOLD} opacity={Math.sin(ph * Math.PI) * rp(t, 0.4, 0.3)} />; })}
    <Check x={640} y={210} t={t} at={problem - 0.05} r={40} />
    <PP x={640} y={720} s="not the problem" bg={POS} t={t} at={problem - 0.1} size={40} />
    {/* the missing rule: an empty dashed coral frame */}
    {slot > 0 && <g opacity={slot}>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => { const cx = DX + sx * 190, cy = Y + sy * 160;
        return <path key={i} d={`M${cx},${cy - sy * 50} L${cx},${cy} L${cx - sx * 50},${cy}`} fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="8 8" />; })}
      <text x={DX} y={Y + 50} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={140} fontWeight={300} opacity={0.6 + 0.3 * Math.sin(t * 4)}>?</text>
    </g>}
    <Link x1={CX + 150} y1={Y} x2={DX - 210} y2={Y} t={t} at={b2 + 0.1} d={0.5} c={NEG} />
    <PP x={DX} y={720} s="no risk rule" bg={NEG} t={t} at={rule - 0.1} size={40} />
    {t >= risk && <Pulse x={DX} y={Y} t={t} at={risk} c={NEG} R={260} n={2} />}
    {t >= is && t < is + 1 && <Rings x={DX} y={Y} t={t} at={is} c={NEG} R={360} n={3} />}
  </Svg>;
};

// ── oh → plug. b = [oh, ohW, founded, agent, reads, hundred, funds, asym, asymW, rules, hard]
const KEEP = [7, 23, 41, 66, 88];
export const F10Agent: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ag, ohW, fo, agent, reads, hundred, funds, fi, asy, rules, hard] = b;
  const mv = rp(t, reads + 0.3, 0.7, EIO); const ly = lerp(420, 130, mv), ls = lerp(1, 0.55, mv);
  const DX = 420, DY = 520, DR = 180; const n = Math.round(count(t, reads, hundred + 0.3 - reads, 100)); const fil = rp(t, fi - 0.1, 0.9, EIO); const FX = 960, FY = 520;
  const lock = rp(t, rules, 0.5, EIO); const e = rp(t, ag, 0.6); const pop = 1 + 0.06 * Math.max(0, 1 - Math.abs(t - ohW - 0.15) / 0.3);
  const LH = 170;
  return <>
    <Svg>
      <g opacity={1 - mv}>
        <TickRing x={960} y={420} r={330} t={t} n={100} major={10} c={POS} o={0.5} e={rp(t, ag, 0.9)} />
        {t >= ag && t < ag + 1 && <><Rings x={960} y={420} t={t} at={ag} c={POS} R={560} n={3} /><Rays x={960} y={420} t={t} at={ag} c={POS} n={24} r0={360} r1={200} /></>}
        {t >= ohW && <Pulse x={960} y={420} t={t} at={ohW} c={POS} R={420} n={2} />}
        {[0, 1, 2].map((k) => { const a = t * (0.9 + 0.25 * k) + k * 2.1; return <circle key={k} cx={960 + Math.cos(a) * 330} cy={420 + Math.sin(a) * 330} r={8} fill={POS} opacity={rp(t, ag + 0.3, 0.4)} />; })}
        <PP x={960} y={640} s="founder" t={t} at={fo - 0.1} size={40} />
        <PP x={960} y={250} s="the agent" bg={POS} t={t} at={agent - 0.1} size={40} />
      </g>
      <g opacity={rp(t, reads - 0.1, 0.3)}>
        <TickRing x={DX} y={DY} r={DR + 40} t={t} n={100} major={10} o={0.35} />
        {Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2 + t * 0.03; const keep = KEEP.includes(i); const dim = keep ? 1 : lerp(0.9, 0.22, fil);
          return <circle key={i} cx={DX + Math.cos(a) * DR} cy={DY + Math.sin(a) * DR} r={keep && fil > 0.5 ? 9 : 6} fill={keep && fil > 0.5 ? POS : "#fff"} opacity={dim} />; })}
        <Big x={DX} y={DY + 42} s={`${n}`} size={120} />
      </g>
      {t >= hundred + 0.3 && t < fi && <Halo x={DX} y={DY} t={t} at={hundred + 0.3} r0={DR + 60} R={110} />}
      <PP x={DX} y={810} s="top 100 hedge funds" t={t} at={funds - 0.1} size={36} />
      <g opacity={rp(t, fi - 0.2, 0.3)}>
        <TickRing x={FX} y={FY} r={120} t={t} n={48} major={4} c={POS} o={0.7} spin={20} />
        <path d={`M${FX - 70},${FY - 60} H${FX + 70} L${FX + 14},${FY + 10} V${FY + 70} L${FX - 14},${FY + 56} V${FY + 10} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
        <Lb x={FX} y={FY + 190} s="filter" size={36} c="#fff" />
      </g>
      {KEEP.map((k, i) => { const a = -Math.PI / 2 + (k / 100) * Math.PI * 2 + t * 0.03; return <Link key={k} x1={DX + Math.cos(a) * DR} y1={DY + Math.sin(a) * DR} x2={FX - 120} y2={FY} t={t} at={fi + i * 0.06} d={0.4} c={POS} bend={0.05 * (i - 2)} />; })}
      {t >= fi && <><Pulse x={FX} y={FY} t={t} at={fi + 0.1} c={POS} R={160} n={2} />{t < fi + 0.8 && <><Rings x={FX} y={FY} t={t} at={fi} c={POS} R={280} n={3} /><Rays x={FX} y={FY} t={t} at={fi} c={POS} n={14} r0={130} r1={110} /></>}</>}
      <Link x1={FX + 125} y1={FY} x2={1290} y2={FY} t={t} at={fi + 0.4} d={0.4} c={POS} />
      <g opacity={rp(t, asy - 0.5, 0.3)}>
        {[0, 1, 2].map((k) => { const P = Array.from({ length: 40 }, (_, i) => { const u = i / 39; const x = 1320 + u * 370; const kink = 0.45 + k * 0.05;
          const y = 620 - (u < kink ? 6 * u : 6 * kink + Math.pow((u - kink) / (1 - kink), 1.8) * (240 + k * 40)); return [x, y] as const; });
          return <Glow key={k} d={path(P)} c={POS} sw={2.4} e={rp(t, asy - 0.5 + k * 0.25, 0.9, EIO)} o={1 - k * 0.2} />; })}
        <line x1={1320} x2={1700} y1={630} y2={630} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" />
      </g>
      {t >= asy && <Pulse x={1500} y={500} t={t} at={asy} c={POS} R={220} n={2} />}
      <PP x={1500} y={260} s="most asymmetric" bg={POS} t={t} at={asy - 0.15} size={40} />
      {lock > 0 && [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => { const cx = 1505 + sx * lerp(330, 215, lock), cy = 500 + sy * lerp(250, 170, lock);
        return <path key={i} d={`M${cx},${cy - sy * 50} L${cx},${cy} L${cx - sx * 50},${cy}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={lock} />; })}
      {lock >= 1 && <rect x={1290} y={330} width={430} height={340} rx={6} fill="none" stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="4 8" />}
      {t >= rules && t < rules + 0.9 && <Rings x={1505} y={500} t={t} at={rules + 0.3} c="#fff" R={300} n={2} />}
      <PP x={1505} y={760} s="hard rules" t={t} at={hard - 0.15} size={40} />
      {t >= hard && <Pulse x={1505} y={760} t={t} at={hard} c="#fff" R={160} n={2} />}
    </Svg>
    {/* the OpenHedge globe + wordmark — alone in its frame */}
    {e > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: ly - LH / 2, height: LH, display: "flex", alignItems: "center", justifyContent: "center", gap: LH * 0.28,
      opacity: e, transformOrigin: `960px ${LH / 2}px`, transform: `translateY(${(1 - e) * 20}px) scale(${ls * (0.9 + 0.1 * e) * pop})` }}>
      <Img src={staticFile("gpt3/logos/openhedge.svg")} style={{ width: LH, height: LH }} />
      <span style={{ fontFamily: display, fontWeight: 500, fontSize: LH * 0.62, letterSpacing: "-0.02em", color: "#fff", lineHeight: 1 }}>OpenHedge</span>
    </div>}
  </>;
};

// ── plug overlay · second hit on "plug it in". b = [plugW]
export const F10PlugHit: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  {t >= b[0] && <><Rings x={1060} y={440} t={t} at={b[0]} c={POS} R={380} n={3} /><Pulse x={1060} y={440} t={t} at={b[0]} c={POS} R={300} n={2} /></>}
</Svg>;

// ── back → end · TRANSITION: the Q5 ring returns + small "?". b = [back, backW, question, five]
export const F10Back: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bk, bw, qn, five] = b; const QC = TEST_COL[4]; const e = rp(t, bk - 0.1, 0.6, EIO);
  return <Svg>
    {t >= bk && t < bk + 1 && <Rings x={960} y={470} t={t} at={bk} c="#fff" R={760} n={3} />}
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={960} cy={470} r={(70 + i * 66) * lerp(0.6, 1, back(t, bk - 0.1 + i * 0.05, 0.5))} fill="none" stroke={i === 4 ? QC : W(0.2)} strokeWidth={i === 4 ? 2.8 : 1.2} strokeDasharray={i === 4 ? undefined : "2 7"} opacity={e} />)}
    <circle cx={960} cy={470} r={334} fill="none" stroke={QC} strokeOpacity={0.18 * e} strokeWidth={14} />
    {[0, 1].map((j) => { const ph = (t * 0.6 + j / 2) % 1; return <circle key={j} cx={960} cy={470} r={334 + ph * 70} fill="none" stroke={QC} strokeOpacity={0.35 * (1 - ph) * e} strokeWidth={1.5} />; })}
    <circle cx={960 + Math.cos(t * 0.8) * 334} cy={470 + Math.sin(t * 0.8) * 334} r={9} fill={QC} opacity={e} />
    <TickRing x={960} y={470} r={420} t={t} n={120} major={10} c={W(0.2)} spin={4} e={e} />
    <g transform={`translate(960,470) scale(${back(t, qn - 0.1, 0.45)}) translate(-960,-470)`}><Big x={960} y={515} s="Q5" size={140} /></g>
    {t >= bw && <Pulse x={960} y={470} t={t} at={bw} c={QC} R={300} n={2} />}
    <Lb x={960} y={110} s="QUESTION 5 OF 5" size={32} c={W(0.8)} o={rp(t, qn - 0.1, 0.3)} />
    <QMark t={t} x={1700} y={170} size={130} at={bw} fs={false} color={C.peach} />
    {t >= five && <Halo x={960} y={470} t={t} at={five} c={QC} r0={334} R={120} />}
  </Svg>;
};
