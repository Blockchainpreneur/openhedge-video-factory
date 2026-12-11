// CONGRESS v1 · 08_why — mid CTA. Every filing is public (sheet stream) → "33,286 trades"; the edge isn't access, it's the filter (funnel keeps the big ones);
// reading one filing is easy, reading all is the problem; the OpenHedge logo ALONE + 100 abstract dots (top 100 hedge funds, no names/logos) → filter ring →
// a few convex payoff shapes (no axes, no values) + "hard rules"; Plug ("plug it in", no code); back to Congress: dim Capitol + an unlabelled list + one EMPTY ring + "?".
// Never "done for you", no returns, no referral code, no portrait / politician name / Capitol in any frame that shows the logo.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, POS, NEG, display, Pulse, Link, TickRing, Glow, path, count, fmtN, Capitol, Filing } from "../motifs";
import { QMark } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Ck, spr, PillS, LbS, Halo, Rings, Rays, slam, Phy } from "./06";
import { SRC } from "../data";

const NT = SRC.open.trades;
/** a textless sheet outline (a filing in a stream; never a legible Filing). */
const Sheet: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; rot?: number }> = ({ x, y, s = 1, c = W(0.6), o = 1, rot = 0 }) =>
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-45,-60 H30 L45,-45 V60 H-45 Z" fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={1.6} />
    {[0, 1, 2, 3].map((j) => <line key={j} x1={-30} x2={j % 2 ? 14 : 30} y1={-30 + j * 18} y2={-30 + j * 18} stroke={c} strokeOpacity={0.5} strokeWidth={1.2} />)}
    <rect x={-32} y={36} width={64} height={12} rx={3} fill="none" stroke={c} strokeOpacity={0.7} strokeWidth={1.2} />
  </g>;
/** funnel / filter glyph. */
const Funnel: React.FC<{ x: number; y: number; t: number; e: number; s?: number }> = ({ x, y, t, e, s = 1 }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s * (0.8 + 0.2 * e)})`} opacity={c01(e * 2)}>
    <TickRing x={0} y={0} r={130} t={t} n={48} major={4} c={POS} o={0.7} spin={20} />
    <path d="M-80,-66 H80 L16,10 V76 L-16,60 V10 Z" fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
  </g>;

// ── pub · WHOOSH_DIGITAL: a stream of filings flows across; "public" pill + open ring; all DATA_STREAM: "33,286" ROLL (lands on "them") "trades";
// edge: the counter tucks left, "access ✓" (everyone has it); filter ZAP_LINK: a funnel catches the stream, only a few mint ones exit; "filter" pill.
// b = [public, all, them, edge, access, filter, filter-word]
export const Pub08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPu, bA, bTh, bE, bAc, bF, bFw] = b; const n = Math.round(count(t, bA, bTh - bA + 0.1, NT)); const mv = rp(t, bE, 0.6, EIO); const fe = rp(t, bF, 0.5, EZ);
  const CX = lerp(960, 470, mv), CY = lerp(640, 560, mv), CS = lerp(150, 96, mv); const FX = 1420, FY = 600;
  return <Svg>
    {Array.from({ length: 16 }, (_, i) => { const ph = ((t * 0.18 + i / 16) % 1); const x = lerp(-120, 2040, ph); const y = 300 + Math.sin(i * 2.3) * 40;
      const caught = fe > 0.5 && x > FX - 200; const kx = caught ? lerp(x, FX, c01((x - FX + 200) / 200)) : x; const ky = caught ? lerp(y, FY - 70, c01((x - FX + 200) / 200)) : y;
      const gone = caught && x > FX ? 0 : 1;
      return <Sheet key={i} x={kx} y={ky} s={0.9} o={rp(t, i * 0.03, 0.3) * gone} rot={Math.sin(t + i) * 6} />; })}
    {t < 0.8 && <Rings x={960} y={300} t={t} at={0} c="#fff" R={600} n={2} />}
    {t < bA + 0.4 && (() => { const k = spr(t, 0.1); const up = rp(t, bPu, 0.35, EIO); const o = 1 - rp(t, bA - 0.3, 0.3); return k > 0 && <g transform={`translate(960,${640 + Math.sin(t * 2) * 4}) scale(${k})`} opacity={o}>
      <TickRing x={0} y={0} r={150} t={t} n={60} major={5} c={W(0.4)} />
      <path d={`M-46,${-20 - up * 40} V${-60 - up * 40} A46,46 0 0 1 46,${-60 - up * 40} V${-30 - up * 40}`} fill="none" stroke={up > 0.5 ? POS : "#fff"} strokeWidth={6} strokeLinecap="round" />
      <rect x={-70} y={-20} width={140} height={110} rx={16} fill="rgba(4,9,13,0.6)" stroke={up > 0.5 ? POS : "#fff"} strokeWidth={3} />
      <circle cx={0} cy={30} r={10} fill={up > 0.5 ? POS : "#fff"} />
    </g>; })()}
    <PillS x={960} y={140} s="public" size={44} k={spr(t, bPu)} t={t} />
    {t >= bPu && <Pulse x={960} y={140} t={t} at={bPu} c="#fff" R={200} n={2} />}
    {t >= bA - 0.05 && <g><Big x={CX} y={CY} s={fmtN(n)} size={CS} /><Lb x={CX} y={CY + CS * 0.42} s="trades" size={lerp(40, 32, mv)} c={W(0.8)} /></g>}
    {t >= bTh && t < bE && <Halo x={960} y={590} t={t} at={bTh + 0.1} r0={330} R={120} />}
    {t >= bA && t < bA + 1.4 && Array.from({ length: 12 }, (_, j) => { const ph = ((t - bA) * 1.4 + j / 12) % 1; return <circle key={j} cx={lerp(200 + j * 130, 960, ph)} cy={lerp(330, 560, ph)} r={4} fill="#fff" opacity={1 - ph} />; })}
    {t >= bE && <g><Ck x={340} y={790} r={24} e={spr(t, bE + 0.1)} /><PillS x={480} y={792} s="access" size={40} k={spr(t, bE + 0.1)} t={t} /></g>}
    <LbS x={470} y={870} s="everyone has it" size={30} c={W(0.6)} k={spr(t, bAc)} t={t} />
    <Funnel x={FX} y={FY} t={t} e={fe} />
    {t >= bF && <Link x1={FX - 300} y1={330} x2={FX - 70} y2={FY - 80} t={t} at={bF} d={0.3} c={POS} bend={-0.2} />}
    {t >= bF && Array.from({ length: 4 }, (_, j) => { const ph = ((t - bF) * 0.7 + j / 4) % 1; return <circle key={j} cx={lerp(FX + 10, 1820, ph)} cy={lerp(FY + 80, FY + 200, ph)} r={9} fill={POS} opacity={c01((t - bF - 0.3) * 3) * (1 - ph * 0.5)} />; })}
    <PillS x={FX} y={FY + 250} s="the filter" size={44} bg={POS} k={spr(t, bFw)} t={t} />
    {t >= bF && <Rings x={FX} y={FY} t={t} at={bF} c={POS} R={300} n={2} />}
  </Svg>;
};

// ── bridge · GAVEL: ONE Filing slams in ("one filing ✓"); reading ALL: a dense dot field fills on "all" + "33,286 trades" + coral "all of them" on "is".
// b = [problem, reading, all, them, is]
export const Bridge08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPr, bR, bA, bTh, bIs] = b; const s = slam(t, 0) || 1; const LX = 1460, LY = 400;
  return <Svg>
    <g transform={`translate(620,400) scale(${s}) translate(-620,-400)`}><Filing t={t} x={620} y={400} e={rp(t, 0, 0.4)} /></g>
    {t < 0.9 && <Rings x={620} y={400} t={t} at={0} c="#fff" R={520} n={3} />}
    {t >= bPr && <g><Ck x={450} y={660} r={26} e={spr(t, bPr)} /><PillS x={640} y={662} s="one filing" size={40} k={spr(t, bPr)} t={t} /></g>}
    {t >= bR && <Link x1={1000} y1={400} x2={LX - 250} y2={LY} t={t} at={bR} d={0.4} c={W(0.7)} />}
    <TickRing x={LX} y={LY} r={250} t={t} n={100} major={10} c={W(0.35)} e={rp(t, bR, 0.6)} />
    <Phy x={LX} y={LY} r={225} n={900} t={t} e={rp(t, bA, bTh - bA + 0.4, EIO)} c={W(0.6)} dot={2.6} spin={0.08} />
    {t >= bA && <g><Big x={LX} y={LY + 330} s={fmtN(NT)} size={72} o={rp(t, bA, 0.3)} /><Lb x={LX} y={LY + 375} s="trades" size={30} c={W(0.75)} o={rp(t, bA, 0.3)} /></g>}
    <PillS x={LX} y={LY - 300} s="all of them" size={44} bg={NEG} k={spr(t, bIs - 0.1)} t={t} />
    {t >= bIs && <Pulse x={LX} y={LY} t={t} at={bIs} c={NEG} R={320} n={2} />}
  </Svg>;
};

// ── agent · BIG REVEAL: the OpenHedge logo ALONE (mint tick ring + rays) + "my company"; "hedge funds"; top: logo rises, 100 abstract dots count in ("top 100 hedge funds");
// filt LASER_ZAP: links from a few dots into the filter ring; asym DING: a few convex payoff shapes (shape only) + "most asymmetric"; "hard rules".
// b = [founded, funds, top, hundred, filt, asym, asymmetric, hard]
const KEEP = [7, 23, 41, 66, 88];
export const Agent08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bFo, bFu, bTop, b100, bFi, bAs, bAsy, bHr] = b;
  const mv = rp(t, bTop - 0.3, 0.7, EIO); const LH = 110; const ly = lerp(420, 150, mv), ls = lerp(1, 0.62, mv);
  const DX = 420, DY = 540, DR = 190; const n = Math.round(count(t, bTop, b100 + 0.3 - bTop, 100)); const fil = rp(t, bFi - 0.1, 0.9, EIO); const FX = 960, FY = 540;
  return <>
    <Svg>
      <g opacity={1 - mv}>
        <TickRing x={960} y={420} r={330} t={t} n={100} major={10} c={POS} o={0.5} e={rp(t, 0, 0.9)} />
        {t < 1 && <><Rings x={960} y={420} t={t} at={0} c={POS} R={520} n={3} /><Rays x={960} y={420} t={t} at={0} c={POS} n={24} r0={360} r1={200} /></>}
        <PillS x={960} y={600} s="my company" size={40} k={spr(t, bFo)} t={t} />
        <PillS x={960} y={690} s="hedge funds" size={40} bg={POS} k={spr(t, bFu)} t={t} />
        {t >= bFu && <Pulse x={960} y={420} t={t} at={bFu} c={POS} R={420} n={2} />}
      </g>
      <g opacity={rp(t, bTop - 0.1, 0.3)}>
        <TickRing x={DX} y={DY} r={DR + 40} t={t} n={100} major={10} o={0.35} />
        {Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2 + t * 0.03; const keep = KEEP.includes(i); const dim = keep ? 1 : lerp(0.9, 0.22, fil);
          return <circle key={i} cx={DX + Math.cos(a) * DR} cy={DY + Math.sin(a) * DR} r={keep && fil > 0.5 ? 9 : 6} fill={keep && fil > 0.5 ? POS : "#fff"} opacity={dim} />; })}
        <Big x={DX} y={DY + 45} s={`${n}`} size={130} />
        <Pill x={DX} y={DY + DR + 100} s="top 100 hedge funds" size={36} />
      </g>
      {t >= b100 + 0.3 && t < bFi && <Halo x={DX} y={DY} t={t} at={b100 + 0.3} r0={DR + 60} R={120} />}
      <g opacity={rp(t, bFi - 0.2, 0.3)}>
        <TickRing x={FX} y={FY} r={120} t={t} n={48} major={4} c={POS} o={0.7} spin={20} />
        <path d={`M${FX - 70},${FY - 60} H${FX + 70} L${FX + 14},${FY + 10} V${FY + 70} L${FX - 14},${FY + 56} V${FY + 10} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
        <Lb x={FX} y={FY + 190} s="filter" size={36} c="#fff" />
      </g>
      {KEEP.map((k, i) => { const a = -Math.PI / 2 + (k / 100) * Math.PI * 2 + t * 0.03; return <Link key={k} x1={DX + Math.cos(a) * DR} y1={DY + Math.sin(a) * DR} x2={FX - 120} y2={FY} t={t} at={bFi + i * 0.08} d={0.5} c={POS} bend={0.05 * (i - 2)} />; })}
      {t >= bFi && <><Pulse x={FX} y={FY} t={t} at={bFi + 0.3} c={POS} R={160} n={2} />{t < bFi + 0.4 && <line x1={DX + DR} y1={DY} x2={FX - 120} y2={FY} stroke="#fff" strokeWidth={4 * (1 - rp(t, bFi, 0.4))} />}</>}
      <Link x1={FX + 125} y1={FY} x2={1290} y2={FY} t={t} at={bAs - 0.1} d={0.4} c={POS} />
      <g opacity={rp(t, bAs - 0.1, 0.3)}>
        {[0, 1, 2].map((k) => { const P = Array.from({ length: 40 }, (_, i) => { const u = i / 39; const x = 1320 + u * 370; const kink = 0.45 + k * 0.05;
          const y = 640 - (u < kink ? 6 * u : 6 * kink + Math.pow((u - kink) / (1 - kink), 1.8) * (240 + k * 40)); return [x, y] as const; });
          return <Glow key={k} d={path(P)} c={POS} sw={2.4} e={rp(t, bAs + k * 0.25, 0.9, EIO)} o={1 - k * 0.2} />; })}
        <line x1={1320} x2={1700} y1={650} y2={650} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" />
      </g>
      {t >= bAs && <Pulse x={1500} y={520} t={t} at={bAs} c={POS} R={220} n={2} />}
      <PillS x={1500} y={290} s="most asymmetric" size={40} bg={POS} k={spr(t, bAsy - 0.15)} t={t} />
      <PillS x={1500} y={760} s="hard rules" size={40} k={spr(t, bHr - 0.15)} t={t} />
      {t >= bHr && <Pulse x={1500} y={760} t={t} at={bHr} c="#fff" R={160} n={2} />}
    </Svg>
    {/* the OpenHedge logo — alone in its frame */}
    <div style={{ position: "absolute", inset: 0, transformOrigin: "960px 420px", transform: `translate(0px,${ly - 420}px) scale(${ls * (0.9 + 0.1 * rp(t, 0, 0.5))})` }}>
      <LogoAt slug="openhedge" t={t} at={0} x={960 - 1.8 * LH} y={420} h={LH} />
    </div>
  </>;
};

// ── plug overlay · a second hit on "plug it in" (the Plug figure itself clicks on the cue).  b = [plug-word]
export const PlugHit08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  {t >= b[0] && <><Rings x={1060} y={440} t={t} at={b[0]} c={POS} R={380} n={3} /><Pulse x={1060} y={440} t={t} at={b[0]} c={POS} R={300} n={2} /></>}
</Svg>;

// ── back · Congress returns: dim Capitol + an unlabelled list (equal rows, no values); pel RISER lands at 0+: the top row lights, ONE EMPTY ring (no portrait) pops,
// "closer look" → the ring grows, a "?" inside.  b = [congress, pel, biggest, name, closer]
export const Back08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCg, bPel, bBg, bNm, bCl] = b; const RX = 1450, RY = 400; const zoom = 1 + 0.25 * rp(t, bCl, 0.6, EIO);
  return <Svg>
    <Capitol t={t} x={540} y={620} s={0.8} e={rp(t, 0, 1.2)} o={0.55} />
    <PillS x={540} y={820} s="Congress" size={36} k={spr(t, bCg)} t={t} />
    {Array.from({ length: 6 }, (_, i) => { const y = 230 + i * 70; const e = rp(t, 0.2 + i * 0.08, 0.4); const top = i === 0 && t >= bBg; const o = t >= bNm ? (top ? 0.9 : 0.25) : 1;
      return <g key={i} opacity={o}>
        <circle cx={1010} cy={y} r={14} fill="none" stroke={top ? POS : W(0.5)} strokeWidth={1.8} opacity={e} />
        <rect x={1040} y={y - 16} width={220 * e} height={32} rx={8} fill="none" stroke={top ? POS : W(0.4)} strokeWidth={1.6} strokeDasharray={top ? undefined : "5 7"} />
      </g>; })}
    {t >= bPel && <Rings x={1010} y={230} t={t} at={bPel} c={POS} R={260} n={2} />}
    {t >= bNm && <Link x1={1270} y1={230} x2={RX - 120} y2={RY - 60} t={t} at={bNm} d={0.4} c={POS} bend={-0.2} />}
    {t >= bNm && <g transform={`translate(${RX},${RY}) scale(${spr(t, bNm) * zoom})`}>
      <circle r={130} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={2.4} strokeDasharray="8 8" />
      <TickRing x={0} y={0} r={148} t={t} n={60} major={5} c={W(0.4)} spin={8} />
    </g>}
    {t >= bNm && <QMark t={t} at={bNm + 0.2} x={RX} y={RY} size={170 * zoom} fs={false} />}
    <PillS x={RX} y={680} s="biggest name" size={40} k={spr(t, bBg)} t={t} />
    {t >= bCl && <Pulse x={RX} y={RY} t={t} at={bCl} c={POS} R={260} n={2} />}
  </Svg>;
};
