// AISYSTEM v1 · 10_agent — mid CTA (dur 22.4 s). Wiring copied from news830 09_agent (D9Bridge / Agent09 / PlugHit09 / D9Back) under new names.
// bridge GAVEL: the giant ring slams in, "not the problem" ✓; bridge2: an EMPTY dashed coral door slot next to it ("no stay-out rule") → the Door draws.
// oh BIG_REVEAL: the OpenHedge logo ALONE (mint ring + rays) · agent: "the agent", "doesn't guess" + a struck "next hour" ring · top100 DATA_STREAM: 100 abstract
// dots count in ("top 100 hedge funds": NO names, NO logos) · asym DING_REVEAL: 5 dots link into the filter ring, then convex payoff shapes (shape only) ·
// rules: a rule-frame locks round them + "hard rules" · plug CLICK (exits1 Plug: no code, "</>" struck) · back TRANSITION: the Committee returns + faint "?".
// No other logo, no fund name, no referral code, no returns, never "done for you".
import React from "react";
import { Svg, Lb, Big, Glow, W, rp, lerp, c01, EIO, GOLD, POS, NEG, Link, Pulse, TickRing, count, path, Committee, Door, display } from "../motifs";
import { QMark } from "../story";
import { Halo } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Check } from "../../trump/figs/03";
import { LogoAt } from "../../gpt2/media";
import { PP } from "../../news830/figs/07";

// ── bridge → oh. b = [problem, bridge2, rule, out, was]
export const A10Bridge: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [problem, b2, rule, out, was] = b; const k = slam(t, 0.03); const sx = shake(t, 0.03, 14); const DX = 1380, DY = 470, DH = 400;
  const slot = Math.max(0.35 * rp(t, 0.5, 0.6), rp(t, b2, 0.6, EIO)); const fix = rp(t, was + 0.25, 0.5, EIO);
  return <Svg>
    <g transform={`translate(${sx},0) translate(560,480) scale(${k}) translate(-560,-480)`}>
      <Committee t={t} x={-160} y={500} e={[0, 0, 1]} />
    </g>
    {t < 1.2 && <><Rings x={560} y={480} t={t} at={0.03} c="#fff" R={560} n={3} /><Rays x={560} y={480} t={t} at={0.03} c="#fff" n={20} r0={230} r1={160} /></>}
    <Check x={760} y={270} t={t} at={problem - 0.05} r={40} />
    <PP x={560} y={830} s="not the problem" t={t} at={problem - 0.1} size={38} bg={POS} />
    {/* the missing door: an empty dashed slot */}
    {slot > 0 && <g opacity={lerp(1, 0.25, fix)}>
      <rect x={DX - DH * 0.25} y={DY - DH / 2} width={DH * 0.5} height={DH} rx={4} fill="none" stroke={NEG} strokeWidth={2.6} strokeDasharray="10 9" opacity={slot} />
      <text x={DX} y={DY + 40} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={120} fontWeight={300} opacity={slot * (0.6 + 0.3 * Math.sin(t * 4))}>?</text>
    </g>}
    <Link x1={770} y1={480} x2={DX - DH * 0.25 - 20} y2={DY} t={t} at={b2 + 0.1} d={0.5} c={NEG} />
    <PP x={DX} y={760} s="no stay-out rule" t={t} at={rule - 0.1} size={38} bg={NEG} />
    {t >= out && <Pulse x={DX} y={DY} t={t} at={out} c={NEG} R={260} n={2} />}
    {t >= was && t < was + 1 && <Rings x={DX} y={DY} t={t} at={was} c={NEG} R={360} n={3} />}
    {fix > 0 && <Door t={t} x={DX} y={DY} h={DH} e={fix} />}
  </Svg>;
};

// ── oh → plug. b = [ag, ohW, founded, agent, guess, hour, top, hundred, funds, filt, asymmetric, rules, hard]
const KEEP = [7, 23, 41, 66, 88];
export const Agent10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ag, ohW, fo, agent, guess, hour, top, hundred, funds, fi, asy, rules, hard] = b;
  const mv = rp(t, top - 0.3, 0.7, EIO); const LH = 110; const ly = lerp(420, 140, mv), ls = lerp(1, 0.62, mv);
  const DX = 420, DY = 520, DR = 180; const n = Math.round(count(t, top, hundred + 0.3 - top, 100)); const fil = rp(t, fi - 0.1, 0.9, EIO); const FX = 960, FY = 520;
  const st = rp(t, hour - 0.1, 0.35, EIO); const lock = rp(t, rules, 0.5, EIO);
  return <>
    <Svg>
      <g opacity={1 - mv}>
        <TickRing x={960} y={420} r={330} t={t} n={100} major={10} c={POS} o={0.5} e={rp(t, ag, 0.9)} />
        {t >= ag && t < ag + 1 && <><Rings x={960} y={420} t={t} at={ag} c={POS} R={520} n={3} /><Rays x={960} y={420} t={t} at={ag} c={POS} n={24} r0={360} r1={200} /></>}
        {t >= ohW && <Pulse x={960} y={420} t={t} at={ohW} c={POS} R={420} n={2} />}
        {[0, 1, 2].map((k) => { const a = t * (0.9 + 0.25 * k) + k * 2.1; return <circle key={k} cx={960 + Math.cos(a) * 330} cy={420 + Math.sin(a) * 330} r={8} fill={POS} opacity={rp(t, ag + 0.3, 0.4)} />; })}
        <PP x={960} y={600} s="my company" t={t} at={fo - 0.1} size={40} />
        <PP x={960} y={270} s="the agent" bg={POS} t={t} at={agent - 0.1} size={40} />
        <PP x={960} y={690} s="doesn't guess" bg={NEG} t={t} at={guess - 0.1} size={40} />
        {t >= guess - 0.1 && <g opacity={rp(t, guess - 0.1, 0.3)}>
          <TickRing x={1560} y={420} r={90} t={t} n={60} major={5} c={GOLD} spin={60} />
          <circle cx={1560} cy={420} r={70} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2} />
          <line x1={1560} y1={420} x2={1560 + Math.cos(t * 3) * 60} y2={420 + Math.sin(t * 3) * 60} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
          <Lb x={1560} y={580} s="next hour" size={32} c={GOLD} />
          {st > 0 && <line x1={1440} y1={520} x2={1440 + 240 * st} y2={320} stroke={NEG} strokeWidth={6} strokeLinecap="round" />}
        </g>}
      </g>
      <g opacity={rp(t, top - 0.1, 0.3)}>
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
      {KEEP.map((k, i) => { const a = -Math.PI / 2 + (k / 100) * Math.PI * 2 + t * 0.03; return <Link key={k} x1={DX + Math.cos(a) * DR} y1={DY + Math.sin(a) * DR} x2={FX - 120} y2={FY} t={t} at={fi + i * 0.08} d={0.5} c={POS} bend={0.05 * (i - 2)} />; })}
      {t >= fi && <><Pulse x={FX} y={FY} t={t} at={fi + 0.1} c={POS} R={160} n={2} />{t < fi + 0.8 && <Rings x={FX} y={FY} t={t} at={fi} c={POS} R={260} n={2} />}</>}
      <Link x1={FX + 125} y1={FY} x2={1290} y2={FY} t={t} at={fi + 0.4} d={0.4} c={POS} />
      <g opacity={rp(t, asy - 0.3, 0.3)}>
        {[0, 1, 2].map((k) => { const P = Array.from({ length: 40 }, (_, i) => { const u = i / 39; const x = 1320 + u * 370; const kink = 0.45 + k * 0.05;
          const y = 620 - (u < kink ? 6 * u : 6 * kink + Math.pow((u - kink) / (1 - kink), 1.8) * (240 + k * 40)); return [x, y] as const; });
          return <Glow key={k} d={path(P)} c={POS} sw={2.4} e={rp(t, asy - 0.3 + k * 0.25, 0.9, EIO)} o={1 - k * 0.2} />; })}
        <line x1={1320} x2={1700} y1={630} y2={630} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" />
      </g>
      {t >= asy && <Pulse x={1500} y={500} t={t} at={asy} c={POS} R={220} n={2} />}
      <PP x={1500} y={250} s="most asymmetric" bg={POS} t={t} at={asy - 0.15} size={40} />
      {/* the rule frame locks round the payoffs */}
      {lock > 0 && [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => { const cx = 1505 + sx * lerp(330, 215, lock), cy = 500 + sy * lerp(250, 170, lock);
        return <path key={i} d={`M${cx},${cy - sy * 50} L${cx},${cy} L${cx - sx * 50},${cy}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={lock} />; })}
      {lock >= 1 && <rect x={1290} y={330} width={430} height={340} rx={6} fill="none" stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="4 8" />}
      {t >= rules && t < rules + 0.9 && <Rings x={1505} y={500} t={t} at={rules + 0.3} c="#fff" R={300} n={2} />}
      <PP x={1505} y={760} s="hard rules" t={t} at={hard - 0.15} size={40} />
      {t >= hard && <Pulse x={1505} y={760} t={t} at={hard} c="#fff" R={160} n={2} />}
    </Svg>
    {/* the OpenHedge logo — alone in its frame */}
    <div style={{ position: "absolute", inset: 0, transformOrigin: "960px 420px", transform: `translate(0px,${ly - 420}px) scale(${ls * (0.9 + 0.1 * rp(t, ag, 0.5)) * (1 + 0.05 * Math.max(0, 1 - Math.abs(t - ohW - 0.15) / 0.3))})` }}>
      <LogoAt slug="openhedge" t={t} at={ag} x={960 - 1.8 * LH} y={420} h={LH} />
    </div>
  </>;
};

// ── plug overlay · a second hit on "plug it in". b = [plugW]
export const PlugHit10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  {t >= b[0] && <><Rings x={1060} y={440} t={t} at={b[0]} c={POS} R={380} n={3} /><Pulse x={1060} y={440} t={t} at={b[0]} c={POS} R={300} n={2} /></>}
</Svg>;

// ── back → end · TRANSITION: the committee returns (specialists → judge on "back" → giant on "robot") + a faint "?". b = [back, backW, robot]
export const A10Back: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bk, bw, rob] = b;
  return <Svg>
    <Committee t={t} x={620} y={560} e={[rp(t, bk - 0.1, 0.6), rp(t, bw - 0.1, 0.4), rp(t, rob - 0.25, 0.5)]} />
    {t >= bk && t < bk + 1 && <Rings x={960} y={500} t={t} at={bk} c="#fff" R={700} n={3} />}
    {t >= rob && <Pulse x={1340} y={540} t={t} at={rob} c="#fff" R={260} n={2} />}
    <QMark t={t} x={1720} y={170} size={130} at={rob} fs={false} />
  </Svg>;
};
export { c01 };
