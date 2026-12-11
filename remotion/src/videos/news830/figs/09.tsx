// NEWS830 v1 · 09_agent — mid CTA. bridge: the calendar (✓) vs a needle that reacts to every print (✗); agent: the OpenHedge logo ALONE (mint ring + rays,
// "my company", "doesn't guess" + a struck minute ring) → top: 100 abstract dots (top 100 hedge funds: NO names, NO logos) → filt: filter ring → asym: a few
// convex payoff shapes (shape only, no axes values) + "hard rules"; plug (exits1 Plug, no code, no curve); back: the 8:30 Clock returns, a reversed arrow + "?".
// No other logo, no fund name, no referral code, no returns, never "done for you".
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, Link, Pulse, TickRing, count, path, Clock, MinuteRing } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Check } from "../../trump/figs/03";
import { LogoAt } from "../../gpt2/media";
import { PP, CalGlyph, Arrow } from "./07";

// ── bridge → agent · GAVEL: the calendar slams in, ✓ on "problem"; bridge2: a needle gauge (no numbers) starts twitching wildly, "reacting" pill, coral ✗ on "is".
// b = [problem, bridge2, reacting, is]
export const D9Bridge: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [problem, b2, reacting, is] = b; const s = slam(t, 0.05); const GX = 1360, GY = 520, R = 220;
  const wild = rp(t, b2, 0.3); const ang = (wild * (55 * Math.sin(t * 13) + 25 * Math.sin(t * 7.3 + 1)) + (1 - wild) * 4 * Math.sin(t * 2)) * Math.PI / 180;
  const nx = GX + Math.sin(ang) * R * 0.88, ny = GY - Math.cos(ang) * R * 0.88; const x = rp(t, is, 0.35, EIO);
  return <Svg>
    {s > 0 && <g transform={`translate(560,430) scale(${s}) translate(-560,-430)`}><CalGlyph t={t} x={560} y={420} cell={62} marks={[4, 11, 19, 26]} ok={rp(t, problem, 0.3)} /></g>}
    {t < 1 && <Rings x={560} y={430} t={t} at={0.05} c="#fff" R={480} n={3} />}
    <Check x={790} y={210} t={t} at={problem - 0.05} r={44} />
    <PP x={560} y={760} s="the calendar" t={t} at={0.15} size={40} />
    <g opacity={rp(t, 0.3, 0.5)}>
      <path d={`M${GX - R},${GY} A${R},${R} 0 0 1 ${GX + R},${GY}`} fill="none" stroke={W(0.5)} strokeWidth={2} />
      {Array.from({ length: 13 }, (_, i) => { const a = Math.PI + (i / 12) * Math.PI; return <line key={i} x1={GX + Math.cos(a) * R} y1={GY + Math.sin(a) * R} x2={GX + Math.cos(a) * (R + (i % 3 ? 12 : 24))} y2={GY + Math.sin(a) * (R + (i % 3 ? 12 : 24))} stroke={W(0.55)} strokeWidth={i % 3 ? 1.2 : 2} />; })}
      <line x1={GX} y1={GY} x2={nx} y2={ny} stroke={wild > 0.5 ? NEG : "#fff"} strokeWidth={3.5} strokeLinecap="round" />
      <line x1={GX} y1={GY} x2={nx} y2={ny} stroke={NEG} strokeOpacity={0.15 * wild} strokeWidth={14} strokeLinecap="round" />
      <circle cx={GX} cy={GY} r={12} fill={wild > 0.5 ? NEG : "#fff"} />
    </g>
    {t >= b2 && t < b2 + 1.2 && <Pulse x={GX} y={GY} t={t} at={b2} c={NEG} R={260} n={2} />}
    <PP x={GX} y={660} s="reacting" bg={NEG} t={t} at={reacting - 0.05} size={40} />
    {x > 0 && <g transform={`translate(${GX + 230},${GY - 280})`}><circle r={46} fill="none" stroke={NEG} strokeWidth={3} />
      <path d={`M-20,-20 L${-20 + 40 * x},${-20 + 40 * x} M20,-20 L${20 - 40 * x},${-20 + 40 * x}`} stroke={NEG} strokeWidth={5} strokeLinecap="round" /></g>}
    {t >= is && <Rings x={GX + 230} y={GY - 280} t={t} at={is} c={NEG} R={200} n={2} />}
  </Svg>;
};

// ── agent → plug · BIG_REVEAL: the OpenHedge logo ALONE (mint ring + rays), pulse on "OpenHedge", "my company", "doesn't guess" + a GOLD minute ring struck;
// top DATA_STREAM: the logo rises, 100 abstract dots count in ("top 100 hedge funds" on "funds"); filt LASER: 5 dots link into the filter ring;
// asym DING_REVEAL: three convex payoff shapes (shape only) + "most asymmetric"; "hard rules". b = [agent, ohW, founded, guess, minute, top, hundred, funds, filt, asym, asymmetric, hard]
const KEEP = [7, 23, 41, 66, 88];
export const Agent09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ag, ohW, fo, guess, minute, top, hundred, funds, fi, as, asy, hard] = b;
  const mv = rp(t, top - 0.3, 0.7, EIO); const LH = 110; const ly = lerp(420, 140, mv), ls = lerp(1, 0.62, mv);
  const DX = 420, DY = 520, DR = 180; const n = Math.round(count(t, top, hundred + 0.3 - top, 100)); const fil = rp(t, fi - 0.1, 0.9, EIO); const FX = 960, FY = 520;
  const st = rp(t, minute - 0.1, 0.35, EIO);
  return <>
    <Svg>
      <g opacity={1 - mv}>
        <TickRing x={960} y={420} r={330} t={t} n={100} major={10} c={POS} o={0.5} e={rp(t, ag, 0.9)} />
        {t >= ag && t < ag + 1 && <><Rings x={960} y={420} t={t} at={ag} c={POS} R={520} n={3} /><Rays x={960} y={420} t={t} at={ag} c={POS} n={24} r0={360} r1={200} /></>}
        {t >= ohW && <Pulse x={960} y={420} t={t} at={ohW} c={POS} R={420} n={2} />}
        {[0, 1, 2].map((k) => { const a = t * (0.9 + 0.25 * k) + k * 2.1; return <circle key={k} cx={960 + Math.cos(a) * 330} cy={420 + Math.sin(a) * 330} r={8} fill={POS} opacity={rp(t, ag + 0.3, 0.4)} />; })}
        <PP x={960} y={270} s="the agent" bg={POS} t={t} at={ag + 0.4} size={40} />
        <PP x={960} y={600} s="my company" t={t} at={fo - 0.1} size={40} />
        <PP x={960} y={690} s="doesn't guess" bg={NEG} t={t} at={guess - 0.1} size={40} />
        {t >= guess - 0.1 && <g opacity={rp(t, guess - 0.1, 0.3)}>
          <MinuteRing t={t} x={1560} y={420} r={90} you={false} secs={false} />
          <Lb x={1560} y={580} s="next minute" size={30} c={GOLD} />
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
      {t >= fi && <><Pulse x={FX} y={FY} t={t} at={fi + 0.3} c={POS} R={160} n={2} />{t < fi + 0.4 && <line x1={DX + DR} y1={DY} x2={FX - 120} y2={FY} stroke="#fff" strokeWidth={4 * (1 - rp(t, fi, 0.4))} />}</>}
      <Link x1={FX + 125} y1={FY} x2={1290} y2={FY} t={t} at={as - 0.1} d={0.4} c={POS} />
      <g opacity={rp(t, as - 0.1, 0.3)}>
        {[0, 1, 2].map((k) => { const P = Array.from({ length: 40 }, (_, i) => { const u = i / 39; const x = 1320 + u * 370; const kink = 0.45 + k * 0.05;
          const y = 620 - (u < kink ? 6 * u : 6 * kink + Math.pow((u - kink) / (1 - kink), 1.8) * (240 + k * 40)); return [x, y] as const; });
          return <Glow key={k} d={path(P)} c={POS} sw={2.4} e={rp(t, as + k * 0.25, 0.9, EIO)} o={1 - k * 0.2} />; })}
        <line x1={1320} x2={1700} y1={630} y2={630} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" />
      </g>
      {t >= as && <Pulse x={1500} y={500} t={t} at={as} c={POS} R={220} n={2} />}
      <PP x={1500} y={290} s="most asymmetric" bg={POS} t={t} at={asy - 0.15} size={40} />
      <PP x={1500} y={760} s="hard rules" t={t} at={hard - 0.15} size={40} />
      {t >= hard && <Pulse x={1500} y={760} t={t} at={hard} c="#fff" R={160} n={2} />}
    </Svg>
    {/* the OpenHedge logo — alone in its frame */}
    <div style={{ position: "absolute", inset: 0, transformOrigin: "960px 420px", transform: `translate(0px,${ly - 420}px) scale(${ls * (0.9 + 0.1 * rp(t, ag, 0.5)) * (1 + 0.05 * Math.max(0, 1 - Math.abs(t - ohW - 0.15) / 0.3))})` }}>
      <LogoAt slug="openhedge" t={t} at={ag} x={960 - 1.8 * LH} y={420} h={LH} />
    </div>
  </>;
};

// ── plug overlay · a second hit on "plug it in" (the Plug clicks on the cue). b = [plugW]
export const PlugHit09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  {t >= b[0] && <><Rings x={1060} y={440} t={t} at={b[0]} c={POS} R={380} n={3} /><Pulse x={1060} y={440} t={t} at={b[0]} c={POS} R={300} n={2} /></>}
</Svg>;

// ── back → end · TRANSITION: the 8:30 Clock returns (hand sweeps to 8:30 on "news"); hook (riser end): the first-5-min arc + a mint arrow that turns back, "?";
// "one trade left". b = [back, news, hook, one, test]
export const D9Back: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bk, news, hook, one, test] = b; const CX = 700, CY = 440;
  return <Svg>
    <Clock t={t} x={CX} y={CY} r={260} e={rp(t, bk, 0.8)} size={100} hand={lerp(0, 30, rp(t, bk, news - bk + 0.3, EIO))} marks={[{ m: 30, k: "8:30", c: GOLD }]}
      arcs={[{ a: 30, b: 35, c: NEG, e: rp(t, hook, 0.4), w: 10 }]} />
    {t >= bk && t < bk + 1 && <Rings x={CX} y={CY} t={t} at={bk} c="#fff" R={460} n={3} />}
    {t >= news && <Pulse x={CX + 304} y={CY} t={t} at={news} c={GOLD} R={160} n={2} />}
    <Arrow x1={1210} y1={560} x2={1210} y2={300} e={rp(t, hook, 0.35, EIO)} c={NEG} sw={4} />
    {t >= hook + 0.3 && <Glow d="M1230,290 C1320,250 1360,380 1300,470" c={POS} sw={3.5} e={rp(t, hook + 0.3, 0.5, EIO)} />}
    {t >= hook + 0.7 && <path d="M1286,440 L1298,474 L1330,456" fill="none" stroke={POS} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />}
    <QMark t={t} x={1580} y={420} size={260} at={hook} fs={false} />
    <PP x={1580} y={760} s="one trade left" bg={POS} t={t} at={one - 0.1} size={40} />
    {t >= test && <Pulse x={1580} y={760} t={t} at={test} c={POS} R={200} n={2} />}
  </Svg>;
};
