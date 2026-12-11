// TRUMP v1 · 10_why — mid CTA. Speed is the wrong race (MinuteRing; Jane Street / Citadel Securities measure in microseconds; I measure in coffee);
// the edge = holding the right position BEFORE the news; OpenHedge logo ALONE in its frame + 100 abstract dots (top 100 hedge funds) → filter →
// a few convex payoff shapes (no axes, no values) + hard rules; Plug (no code); back to the posts → "?" spark + TACO letters peek.
// NO PostCard / Truth Social / "DJT" / politician anywhere in this act. Never "done for you", no returns, no code.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, Strike, TickRing, count, MinuteRing, GA } from "../motifs";
import { QMark } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { LogoAt } from "../../gpt2/media";

// ── race → pros · LASER ZAP: the speed race (MinuteRing) struck on "wrong"; a laser zaps right on `pros` → Jane Street logo, "Citadel Securities",
// a microsecond ruler (dense scrolling ticks).  b = [speed, wrong, race, jane, citadel, measure, micro, pros]
export const Race10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bSp, bWr, bRa, bJa, bCi, bMe, bMi, bPr] = b; const zap = rp(t, bPr - 0.05, 0.18, EIO); const RX = 1350;
  return <>
    <Svg>
      <MinuteRing t={t} x={460} y={430} r={180} run={(t * 0.22) % 1} e={rp(t, 0, 0.6)} />
      {/* the race: a gold packet laps a white dot on a track (fades when the laser fires) */}
      <g opacity={rp(t, 0.1, 0.4) * (1 - rp(t, bPr - 0.3, 0.3))}>
        <line x1={900} x2={1720} y1={240} y2={240} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 9" />
        <line x1={1720} x2={1720} y1={200} y2={280} stroke={W(0.6)} strokeWidth={2} strokeDasharray="6 6" />
        <circle cx={lerp(900, 1720, (t * 0.9) % 1)} cy={240} r={12} fill={GOLD} />
        <circle cx={lerp(900, 1720, t * 0.05)} cy={240} r={10} fill="#fff" />
        <Lb x={1310} y={320} s="race" size={40} c={W(0.75)} />
        {t >= bRa && <Pulse x={1310} y={240} t={t} at={bRa} c={GOLD} R={200} n={2} />}
      </g>
      <Pop x={460} y={770} t={t} at={bSp - 0.05}><Pill x={460} y={770} s="the speed race" size={42} /></Pop>
      <Strike x={460} y={770} w={360} t={t} at={bWr} />
      {t >= bRa && <Pulse x={460} y={430} t={t} at={bRa} c={GOLD} R={320} n={2} />}
      {zap > 0 && <g opacity={lerp(1, 0.3, rp(t, bPr + 0.4, 0.5))}><Glow d={`M690,430 L${lerp(690, 1720, zap)},430`} c="#fff" sw={3} />
        {[-1, 1].map((k) => <line key={k} x1={690} x2={lerp(690, 1720, zap)} y1={430 + k * 10} y2={430 + k * 10} stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.4} />)}</g>}
      {t >= bPr + 0.15 && <><Rings x={RX} y={430} t={t} at={bPr + 0.15} c="#fff" R={360} n={3} /><Rays x={RX} y={430} t={t} at={bPr + 0.15} c={GOLD} n={18} r0={120} r1={140} /></>}
      <Pop x={RX} y={520} t={t} at={bCi - 0.1}><Pill x={RX} y={520} s="Citadel Securities" size={44} /></Pop>
      {/* microsecond ruler */}
      <g opacity={rp(t, bMe - 0.2, 0.4)}>
        <line x1={1040} x2={1660} y1={680} y2={680} stroke={W(0.5)} strokeWidth={1.4} />
        {Array.from({ length: 80 }, (_, i) => { const x = 1040 + (((i * 8 - t * 160) % 640) + 640) % 640; const big = i % 10 === 0;
          return x < 1660 ? <line key={i} x1={x} x2={x} y1={680} y2={680 - (big ? 44 : 20)} stroke={big ? GOLD : W(0.5)} strokeWidth={big ? 2 : 1} /> : null; })}
      </g>
      <Pop x={RX} y={760} t={t} at={bMi - 0.05}><Pill x={RX} y={760} s="microseconds" size={44} bg={GOLD} /></Pop>
      {t >= bMi && <Pulse x={RX} y={680} t={t} at={bMi} c={GOLD} R={260} n={2} />}
    </Svg>
    <LogoAt slug="jane-street" t={t} at={bJa - 0.15} x={RX} y={310} h={80} />
  </>;
};

/** thin-line coffee cup with animated steam. */
const Cup: React.FC<{ x: number; y: number; t: number; o?: number }> = ({ x, y, t, o = 1 }) => <g opacity={o}>
  <path d={`M${x - 110},${y - 80} L${x - 90},${y + 90} Q${x - 85},${y + 120} ${x - 55},${y + 120} H${x + 55} Q${x + 85},${y + 120} ${x + 90},${y + 90} L${x + 110},${y - 80} Z`} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
  <path d={`M${x + 104},${y - 30} C${x + 190},${y - 40} ${x + 190},${y + 70} ${x + 94},${y + 60}`} fill="none" stroke="#fff" strokeWidth={3} />
  <ellipse cx={x} cy={y + 140} rx={170} ry={18} fill="none" stroke={W(0.6)} strokeWidth={2} />
  {[-50, 0, 50].map((dx, k) => { const P = Array.from({ length: 24 }, (_, i) => { const u = i / 23; return [x + dx + 16 * Math.sin(u * 7 + t * 3 + k), y - 100 - u * 170] as const; });
    return <path key={k} d={path(P)} fill="none" stroke={W(0.55)} strokeWidth={2.2} strokeLinecap="round" opacity={0.4 + 0.4 * Math.sin(t * 2 + k)} />; })}
</g>;

// ── me · "I measure mine in coffee": the slow white "you" dot crawls its ring; a cup with live steam; "coffee" pill pops.  b = [mine, coffee]
export const Coffee10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bMi, bCo] = b;
  return <Svg>
    <MinuteRing t={t} x={560} y={430} r={170} run={0.2 + t * 0.03} secs={false} />
    <Lb x={560} y={445} s="me" size={48} c="#fff" />
    <Link x1={760} y1={430} x2={1060} y2={460} t={t} at={bMi - 0.2} d={0.4} c="#fff" />
    <Pop x={1250} y={480} t={t} at={0.05}><Cup x={1250} y={480 + drift(t, 0, 4)} t={t} /></Pop>
    <Pop x={1250} y={790} t={t} at={bCo - 0.05}><Pill x={1250} y={790} s="coffee" size={52} /></Pop>
    {t >= bCo && <Rings x={1250} y={480} t={t} at={bCo} c={C.peach} R={340} n={3} />}
  </Svg>;
};

// ── bridge · a timeline: the "news" marker; "reading first" struck; a gold POSITION bar drawn BEFORE the marker ("holding the position", "before").
// b = [edge, reading, first, holding, position, before]
export const Bridge10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bEd, bRe, bFi, bHo, bPo, bBe] = b; const Y = 560, NX = 1250, PX = 380;
  const hold = rp(t, bHo - 0.1, 0.9, EIO); const ext = rp(t, bBe + 0.4, 1.2, EIO);
  return <Svg>
    <line x1={200} x2={1720} y1={Y} y2={Y} stroke={W(0.45)} strokeWidth={1.6} opacity={rp(t, 0, 0.5)} />
    {Array.from({ length: 31 }, (_, i) => <line key={i} x1={220 + i * 50} x2={220 + i * 50} y1={Y} y2={Y + (i % 5 ? 10 : 22)} stroke={W(0.4)} strokeWidth={1.2} opacity={rp(t, i * 0.02, 0.3)} />)}
    <Pop x={960} y={170} t={t} at={bEd - 0.1}><Pill x={960} y={170} s="the edge" size={44} bg={POS} /></Pop>
    {t >= bEd && <Pulse x={960} y={170} t={t} at={bEd} c={POS} R={200} n={2} />}
    {/* the news marker */}
    <circle cx={NX} cy={Y} r={14 + 2 * Math.sin(t * 4)} fill="#fff" opacity={rp(t, 0.2, 0.3)} />
    <Pulse x={NX} y={Y} t={t} at={0.2} c="#fff" R={120} n={2} />
    <Lb x={NX} y={Y + 70} s="news" size={40} c="#fff" o={rp(t, 0.3, 0.3)} />
    <Pop x={NX} y={330} t={t} at={bRe - 0.1}><Pill x={NX} y={330} s="reading first" size={44} /></Pop>
    <Strike x={NX} y={330} w={340} t={t} at={bFi} />
    <Link x1={NX} y1={370} x2={NX} y2={Y - 24} t={t} at={bRe} d={0.3} c={W(0.6)} />
    {/* the position, held before */}
    {hold > 0 && <Glow d={`M${PX},${Y} L${lerp(PX, NX, hold) + (NX + 330 - NX) * ext},${Y}`} c={GOLD} sw={7} />}
    {hold > 0 && <circle cx={PX} cy={Y} r={12} fill={GOLD} />}
    <Pop x={760} y={720} t={t} at={bPo - 0.1}><Pill x={760} y={720} s="holding the position" size={44} bg={GOLD} /></Pop>
    {t >= bPo && <Pulse x={PX} y={Y} t={t} at={bPo} c={GOLD} R={220} n={2} />}
    <g opacity={rp(t, bBe - 0.1, 0.3)}>
      <path d={`M${PX},${Y - 30} Q${(PX + NX) / 2},${Y - 150} ${NX},${Y - 30}`} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="5 8" />
      <Lb x={(PX + NX) / 2} y={Y - 110} s="before" size={44} c={GOLD} />
    </g>
  </Svg>;
};

// ── agent → hard · BIG REVEAL: the OpenHedge logo ALONE (mint tick ring, rings, rays); "my company"; "race headlines" struck; then the logo lifts and
// 100 abstract dots pop (pop_bubble_multi) → count lands on "hundred"; filter · DATA SCAN: a scan line sweeps, only a few stay lit → funnel → a few convex
// payoff shapes (schematic, no axes/values) + "most asymmetric" + "hard rules".  b = [company, doesn't, race, top, hundred, filter, asym, asymmetric, hard]
const KEEP = [7, 24, 43, 61, 82];
export const Agent10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCo, bDo, bRa, bTop, b100, bFi, bAs, bAsy, bHr] = b;
  const mv = rp(t, bTop - 0.35, 0.7, EIO); const LH = 110; const ly = lerp(430, 150, mv), ls = lerp(1, 0.62, mv);
  const DX = 420, DY = 540, DR = 190; const n = Math.round(count(t, bTop, b100 - bTop + 0.1, 100));
  const scan = rp(t, bFi - 0.05, 0.8, EIO); const sxl = lerp(DX - DR - 40, DX + DR + 40, scan); const FX = 960, FY = 540;
  return <>
    <Svg>
      <g opacity={1 - mv}>
        <TickRing x={960} y={430} r={330} t={t} n={100} major={10} c={POS} o={0.55} e={rp(t, 0, 0.9)} />
        <Rings x={960} y={430} t={t} at={0} c={POS} R={520} n={4} />
        <Rays x={960} y={430} t={t} at={0.05} c={POS} n={24} r0={340} r1={160} />
        <Pop x={960} y={600} t={t} at={bCo - 0.1}><Pill x={960} y={600} s="my company" size={40} /></Pop>
        <Pop x={960} y={730} t={t} at={bDo - 0.15}><Pill x={960} y={730} s="race headlines" size={40} /></Pop>
        <Strike x={960} y={730} w={360} t={t} at={bRa + 0.05} />
      </g>
      {/* 100 abstract dots (top 100 hedge funds) */}
      <g opacity={rp(t, bTop - 0.1, 0.3)}>
        <TickRing x={DX} y={DY} r={DR + 40} t={t} n={100} major={10} o={0.35} />
        {Array.from({ length: 100 }, (_, i) => { const at = bTop + (i / 100) * (b100 - bTop); const s = back(t, at, 0.35); if (s <= 0) return null;
          const a = -Math.PI / 2 + (i / 100) * Math.PI * 2 + t * 0.03; const keep = KEEP.includes(i); const passed = DX + Math.cos(a) * DR < sxl && scan > 0;
          const lit = keep && passed; const dim = passed && !keep ? 0.2 : 0.9;
          return <circle key={i} cx={DX + Math.cos(a) * DR} cy={DY + Math.sin(a) * DR} r={(lit ? 10 : 6) * s} fill={lit ? POS : "#fff"} opacity={dim} />; })}
        <Big x={DX} y={DY + 45} s={`${n}`} size={130} />
        <Pop x={DX} y={DY + DR + 100} t={t} at={b100 - 0.1}><Pill x={DX} y={DY + DR + 100} s="top 100 hedge funds" size={38} /></Pop>
      </g>
      {scan > 0 && scan < 1 && <g><line x1={sxl} x2={sxl} y1={DY - DR - 60} y2={DY + DR + 60} stroke={POS} strokeWidth={3} /><line x1={sxl} x2={sxl} y1={DY - DR - 60} y2={DY + DR + 60} stroke={POS} strokeOpacity={0.15} strokeWidth={16} /></g>}
      {/* filter */}
      <g opacity={rp(t, bFi - 0.2, 0.3)}>
        <TickRing x={FX} y={FY} r={120} t={t} n={48} major={4} c={POS} o={0.7} spin={20} />
        <path d={`M${FX - 70},${FY - 60} H${FX + 70} L${FX + 14},${FY + 10} V${FY + 70} L${FX - 14},${FY + 56} V${FY + 10} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
        <Lb x={FX} y={FY + 190} s="filter" size={40} c="#fff" />
      </g>
      {KEEP.map((k, i) => { const a = -Math.PI / 2 + (k / 100) * Math.PI * 2 + t * 0.03; return <Link key={k} x1={DX + Math.cos(a) * DR} y1={DY + Math.sin(a) * DR} x2={FX - 125} y2={FY} t={t} at={bFi + 0.5 + i * 0.08} d={0.4} c={POS} bend={0.05 * (i - 2)} />; })}
      {t >= bFi + 0.5 && <Pulse x={FX} y={FY} t={t} at={bFi + 0.5} c={POS} R={170} n={2} />}
      {/* a few convex payoffs (shape only) */}
      <Link x1={FX + 130} y1={FY} x2={1290} y2={FY} t={t} at={bAs - 0.1} d={0.35} c={POS} />
      <g opacity={rp(t, bAs - 0.1, 0.3)}>
        <line x1={1310} x2={1700} y1={660} y2={660} stroke={W(0.4)} strokeWidth={1.4} />
        <line x1={1310} x2={1310} y1={340} y2={680} stroke={W(0.4)} strokeWidth={1.4} />
        {[0, 1, 2].map((k) => { const P = Array.from({ length: 40 }, (_, i) => { const u = i / 39; const x = 1320 + u * 370; const kink = 0.45 + k * 0.05;
          const y = 640 - (u < kink ? 6 * u : 6 * kink + Math.pow((u - kink) / (1 - kink), 1.8) * (230 + k * 40)); return [x, y] as const; });
          return <Glow key={k} d={path(P)} c={POS} sw={2.4} e={rp(t, bAs + k * 0.25, 0.9, EIO)} o={1 - k * 0.2} />; })}
      </g>
      <Pop x={1500} y={280} t={t} at={bAsy - 0.15}><Pill x={1500} y={280} s="most asymmetric" size={42} bg={POS} /></Pop>
      <Pop x={1500} y={770} t={t} at={bHr - 0.15}><Pill x={1500} y={770} s="hard rules" size={42} /></Pop>
      {t >= bHr && <Pulse x={1500} y={770} t={t} at={bHr} c="#fff" R={180} n={2} />}
    </Svg>
    {/* the OpenHedge logo — alone in its frame */}
    <div style={{ position: "absolute", inset: 0, transformOrigin: "960px 430px", transform: `translate(0px,${ly - 430}px) scale(${ls * (0.9 + 0.1 * rp(t, 0, 0.5))})` }}>
      <LogoAt slug="openhedge" t={t} at={0} x={960 - 1.8 * LH} y={430} h={LH} />
    </div>
  </>;
};

/** outline letter (stroke only). */
const OL: React.FC<{ x: number; y: number; s: string; size: number; c?: string; o?: number; sw?: number }> = ({ x, y, s, size, c = "#fff", o = 1, sw = 2.4 }) =>
  <text x={x} y={y} textAnchor="middle" fontFamily={display} fontSize={size} fontWeight={600} fill="none" stroke={c} strokeWidth={sw} opacity={o}>{s}</text>;

// ── back → wall · the posts as a field of white dots; RISER (1 s) pulls them in → on `wall` a "?" spark bursts; "Wall Street", "one trade";
// on "name" the TACO letters peek up (outline, neutral).  b = [posts, wall, street, one, name]
export const Back10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPo, bWa, bSt, bOn, bNa] = b; const CX = 960, CY = 430;
  const pull = rp(t, bWa - 1, 1, EIO) * (t < bWa ? 1 : 0) + (t >= bWa ? 1 : 0); const bl = t >= bWa ? rp(t, bWa, 0.6, EZ) : 0;
  return <Svg>
    {Array.from({ length: 140 }, (_, i) => { const r = Math.sqrt(i + 1) * 26 * lerp(1, 0.25, pull) * lerp(1, 2.2, bl); const a = i * GA + t * 0.15;
      return <circle key={i} cx={CX + Math.cos(a) * r} cy={CY + Math.sin(a) * r * 0.9} r={4} fill="#fff" opacity={rp(t, bPo - 0.4 + i * 0.004, 0.3) * lerp(0.8, 0.25, bl)} />; })}
    {t < bWa && pull > 0 && [0, 1, 2].map((k) => <circle key={k} cx={CX} cy={CY} r={lerp(520 - k * 100, 60, pull)} fill="none" stroke={C.peach} strokeOpacity={0.6 * pull} strokeWidth={2 + 3 * pull} />)}
    {t >= bWa && <><QMark t={t} at={bWa} x={CX} y={CY} size={280} fs={false} /><Rings x={CX} y={CY} t={t} at={bWa} c={C.peach} R={520} n={4} /><Rays x={CX} y={CY} t={t} at={bWa} c={C.peach} n={22} r0={220} r1={180} /></>}
    <Pop x={CX} y={800} t={t} at={bPo - 0.1} out={bWa - 0.3}><Pill x={CX} y={800} s="the posts" size={44} /></Pop>
    <Pop x={CX} y={130} t={t} at={bSt - 0.15}><Pill x={CX} y={130} s="Wall Street" size={46} /></Pop>
    <Pop x={1560} y={430} t={t} at={bOn - 0.1}><Pill x={1560} y={430 + drift(t, 0, 4)} s="one trade" size={46} bg={POS} /></Pop>
    <Link x1={CX + 230} y1={CY} x2={1420} y2={430} t={t} at={bOn} d={0.35} c={POS} />
    {["T", "A", "C", "O"].map((L, i) => { const e = rp(t, bNa - 0.1 + i * 0.07, 0.5, EZ); return <OL key={L} x={690 + i * 180} y={lerp(1000, 850, e)} s={L} size={200} o={e * 0.85} />; })}
  </Svg>;
};
void NEG; void c01; void Big;
