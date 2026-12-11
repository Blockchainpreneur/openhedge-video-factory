// NEWS830 v1 · 06_headline — Q3 "Follow the headline?": 86% of the first 5 minutes happens in minute 1 (frame bars ~86/88/91/96/100, TO SCALE);
// the rule on the Clock (see minute 1 → enter at the next open → hold 15 min), 208 releases · 1 Nasdaq contract; slippage 1 / 4 / 8 pts per side →
// −$24,765 / −$49,725 / −$83,005 (ZeroBars, TO SCALE); the first seconds belong to high-frequency firms (Jump Trading, Virtu — white pills, NO OpenHedge) →
// "YOU ARE THE LIQUIDITY"; hook: does the first move tell you where the day goes?
// Printed numbers: 86%, 100%, minutes 1–5, 8:30, 8:31, 15 min, 208, 1 contract, 1 / 4 / 8 pts, −$24,765 / −$49,725 / −$83,005 (SRC.q3).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display, Link, Pulse, TickRing, arc, count, MinuteRing, Slots, Clock, ZeroBars, NewsCard } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Stamp, Chip } from "../../trump/figs/03";
import { Charge, WHalo } from "../../trump/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";

const Q = SRC.q3;

/** Ladder children for s3 (Q3 lit). b = [follow, headline] */
export const K6Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <g>
  <Rings x={560} y={500} t={t} at={0.05} c={GOLD} R={600} n={4} />
  <TickRing x={560} y={500} r={430} t={t} n={60} major={5} c={W(0.25)} spin={30} e={rp(t, 0.1, 0.8)} />
  <Pulse x={560} y={500} t={t} at={b[0]} c={GOLD} R={260} n={3} />
  {t >= b[1] && <Halo x={560} y={500} t={t} at={b[1]} c="#fff" r0={140} R={160} />}
</g>;

/** a direction arrow glyph (schematic, no values). */
const Arrow: React.FC<{ x: number; y: number; e: number; c: string; up?: boolean; s?: number }> = ({ x, y, e, c, up = true, s = 1 }) => {
  const L = 110 * s * c01(e); const d = up ? -1 : 1;
  return <g opacity={c01(e * 2)}>
    <line x1={x} y1={y + 55 * s * -d} x2={x} y2={y + 55 * s * -d + L * d} stroke={c} strokeWidth={4} strokeLinecap="round" />
    {e > 0.6 && <path d={`M${x - 24 * s},${y + 55 * s * -d + L * d - 24 * s * d} L${x},${y + 55 * s * -d + L * d} L${x + 24 * s},${y + 55 * s * -d + L * d - 24 * s * d}`} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />}
  </g>;
};

// ── idea → p86 · the intuitive trade: headline card → read (scan) → the reaction (arrow) → go with it (a mint follow arrow);
// speed = whoosh_fast: the villain MinuteRing swoops in, GOLD packet laps while the white "you" dot crawls.  b = [read, reaction, go, speed, spd]
export const K6Idea: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [read, reaction, go, speed, spd] = b; const up = rp(t, speed, 0.5, EZ); const Y = lerp(380, 220, up);
  const scan = rp(t, read, 0.6, EIO);
  return <Svg>
    <g transform={`translate(0,${Y - 380}) scale(1)`}>
      <NewsCard t={t} x={430} y={380} w={560} head="8:30 · release" title="the headline" c={GOLD} e={rp(t, 0, 0.6)} size={52} />
      {scan > 0 && scan < 1 && <line x1={170} x2={690} y1={lerp(300, 460, scan)} y2={lerp(300, 460, scan)} stroke={GOLD} strokeOpacity={0.8} strokeWidth={2} />}
      <Pop x={430} y={520} t={t} at={read - 0.05}><Pill x={430} y={520} s="read it" size={32} /></Pop>
      <Link x1={720} y1={380} x2={880} y2={380} t={t} at={read + 0.3} d={0.4} c={GOLD} />
      <circle cx={960} cy={380} r={90 + 3 * Math.sin(t * 2)} fill="none" stroke={W(0.3)} strokeWidth={1.5} strokeDasharray="4 8" opacity={rp(t, 0.2, 0.5)} />
      <circle cx={1425} cy={380} r={110 + 3 * Math.sin(t * 2 + 1)} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="4 8" opacity={rp(t, 0.4, 0.5)} />
      <Arrow x={960} y={380} e={rp(t, reaction - 0.1, 0.5, EZ)} c="#fff" />
      <Pop x={960} y={520} t={t} at={reaction}><Pill x={960} y={520} s="the reaction" size={32} /></Pop>
      <Link x1={1040} y1={380} x2={1240} y2={380} t={t} at={go - 0.1} d={0.4} c={POS} />
      <Arrow x={1380} y={380} e={rp(t, go, 0.5, EZ)} c={POS} s={1.2} />
      <Arrow x={1470} y={380} e={rp(t, go + 0.15, 0.5, EZ)} c={POS} s={1.2} />
      <Pop x={1425} y={520} t={t} at={go + 0.1}><Pill x={1425} y={520} s="go with it" bg={POS} size={34} /></Pop>
      {t >= go + 0.5 && <Pulse x={1425} y={380} t={t} at={go + 0.5} c={POS} R={160} n={2} />}
    </g>
    {/* speed */}
    {t >= speed - 0.1 && <g opacity={up} transform={`translate(${lerp(900, 0, up)},0)`}>
      <MinuteRing t={t} x={960} y={600} r={170} run={((t - speed) * 0.3) % 1} />
    </g>}
    <Pop x={1420} y={600} t={t} at={spd - 0.1}><Pill x={1420} y={600 + drift(t, 0, 3)} s="speed" bg={GOLD} size={46} /></Pop>
    {t >= spd && <Rings x={960} y={600} t={t} at={spd} c={GOLD} R={360} n={3} />}
  </Svg>;
};

// ── p86 → anyway · cumulative share of the first-5-min move by minute (frame ~, TO SCALE); minute 1 GOLD, ROLL "86%" 1.0 s → heavy; the 100% line;
// "inside minute one" bracket.  b = [median, eighty, first, five, minute, one]
export const K6Bars: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [median, eighty, first, five, minute, one] = b; const Y0 = 800, KP = 5, xs = [560, 760, 960, 1160, 1360];
  const n86 = Math.round(count(t, 0, 1.0, Q.minute1)); const top100 = Y0 - 100 * KP;
  return <Svg>
    <line x1={420} x2={lerp(420, 1500, rp(t, 0, 0.5, EZ))} y1={Y0} y2={Y0} stroke={W(0.6)} strokeWidth={2} />
    <line x1={420} x2={1500} y1={top100} y2={top100} stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="6 8" opacity={rp(t, first - 0.1, 0.5)} />
    <Lb x={1520} y={top100 + 10} s="100%" size={32} c={W(0.75)} a="start" o={rp(t, first - 0.1, 0.5)} />
    <Pop x={1610} y={top100 + 70} t={t} at={five - 0.1}><Pill x={1610} y={top100 + 70} s="first 5 min" size={30} /></Pop>
    {Q.bars.map((v, i) => { const at = i === 0 ? 0 : first + (i - 1) * 0.15; const g = i === 0 ? rp(t, 0, 1.0, EIO) : rp(t, at, 0.5, EIO); const hh = v * KP * g; const c = i === 0 ? GOLD : W(0.55);
      return <g key={i}>
        {hh > 1 && <><rect x={xs[i] - 70} y={Y0 - hh} width={140} height={hh} rx={6} fill={c} fillOpacity={i === 0 ? 0.25 : 0.1} stroke={c} strokeWidth={i === 0 ? 3 : 2} />
          <line x1={xs[i] - 70} x2={xs[i] + 70} y1={Y0 - hh} y2={Y0 - hh} stroke="#fff" strokeWidth={i === 0 ? 3 : 1.5} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} /></>}
        <Lb x={xs[i]} y={Y0 + 48} s={`min ${i + 1}`} size={30} c={i === 0 ? GOLD : W(0.7)} o={rp(t, i === 0 ? 0 : at, 0.3)} />
      </g>; })}
    <Big x={xs[0]} y={Y0 - Q.minute1 * KP * rp(t, 0, 1.0, EIO) - 36} s={`${n86}%`} size={104} c={GOLD} />
    {t >= 1.0 && <Halo x={xs[0]} y={Y0 - Q.minute1 * KP - 70} t={t} at={1.0} c={GOLD} r0={80} R={120} />}
    {t >= eighty && <Pulse x={xs[0]} y={Y0 - Q.minute1 * KP} t={t} at={eighty} c={GOLD} R={220} n={2} />}
    {/* inside minute one */}
    {t >= minute - 0.1 && <path d={`M${xs[0] - 95},${Y0 + 80} L${xs[0] - 95},${Y0 + 95} L${xs[0] + 95},${Y0 + 95} L${xs[0] + 95},${Y0 + 80}`} fill="none" stroke={GOLD} strokeWidth={3} opacity={rp(t, minute - 0.1, 0.3)} />}
    <Pop x={260} y={560} t={t} at={one - 0.1}><Pill x={260} y={560 + drift(t, 1, 3)} s="inside minute 1" bg={GOLD} size={34} /></Pop>
    {t >= one && <Link x1={260} y1={590} x2={xs[0] - 80} y2={Y0 - 200} t={t} at={one} d={0.35} c={GOLD} bend={0.15} />}
    <Pop x={960} y={140} t={t} at={median - 0.1}><Pill x={960} y={140} s="the median release" size={38} /></Pop>
    <g opacity={0.6}><MinuteRing t={t} x={1700} y={640} r={90} run={(t * 0.4) % 1} secs={false} /></g>
  </Svg>;
};

/** dashed arc on the Clock ring (minutes a → b, progress e). */
const ClockArc: React.FC<{ x: number; y: number; r: number; a: number; b: number; e: number; c: string }> = ({ x, y, r, a, b, e, c }) => e <= 0 ? null :
  <g><path d={arc(x, y, r + 34, a / 120, (a + (b - a) * c01(e)) / 120)} fill="none" stroke={c} strokeWidth={6} strokeDasharray="10 8" strokeLinecap="round" />
    <path d={arc(x, y, r + 34, a / 120, (a + (b - a) * c01(e)) / 120)} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={20} /></g>;

// ── anyway → guess · the rule on the Clock: rule = laser (minute-1 GOLD arc), enter = whoosh_tick (entry at the next open + direction arrow),
// hold = ticking (hand sweeps 15 min along a POS dashed arc); n208 = 208 slots pop + "1 Nasdaq contract".
// b = [rule, enter, direction, hold, fifteen, n208, two, releases, contract]
export const K6Rule: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rule, enter, dir, hold, fif, n208, two, rel, con] = b; const CX = 560, CY = 470, R = 230;
  const hs = rp(t, hold, 1.6, EIO); const hand = t < rule ? 30 : t < enter ? lerp(30, 31, rp(t, rule, 0.8)) : t < hold ? 31 : lerp(31, 31 + Q.hold, hs);
  const holdMin = Math.round(Q.hold * hs);
  const centre = t < enter ? "8:30" : t < hold ? "8:31" : `${holdMin} min`;
  const n = Math.round(count(t, two, Math.max(0.5, rel - two), Q.n)); const steps = [["see minute 1", rule, GOLD], ["enter next open", enter, "#fff"], [`hold ${Q.hold} min`, hold, POS]] as const;
  const [ax, ay] = [CX + Math.cos(-Math.PI / 2 + (31 / 120) * Math.PI * 2) * (R + 150), CY + Math.sin(-Math.PI / 2 + (31 / 120) * Math.PI * 2) * (R + 150)];
  return <>
    <Svg>
      <Clock t={t} x={CX} y={CY} r={R} e={rp(t, 0, 0.7)} marks={[{ m: 30, k: "8:30", c: GOLD }]} arcs={[{ a: 30, b: 31, c: GOLD, e: rp(t, rule, 0.4), w: 12 }]} hand={hand} time={false} />
      <Big x={CX} y={CY + R + 150} s={centre} size={84} c={t >= hold ? POS : t >= enter ? "#fff" : GOLD} />
      <ClockArc x={CX} y={CY} r={R} a={31} b={31 + Q.hold} e={hs} c={POS} />
      {t >= rule && t < rule + 0.6 && <line x1={CX} y1={CY} x2={CX + Math.cos(-Math.PI / 2 + Math.PI / 2) * 900} y2={CY} stroke={GOLD} strokeOpacity={1 - rp(t, rule, 0.6)} strokeWidth={3} />}
      {t >= rule && <Pulse x={CX} y={CY - R} t={t} at={rule} c={GOLD} R={120} n={2} />}
      <Arrow x={ax + 40} y={ay - 10} e={rp(t, dir - 0.1, 0.4, EZ)} c="#fff" s={0.6} />
      {t >= enter && <Halo x={ax} y={ay} t={t} at={enter} c="#fff" r0={20} R={70} />}
      {t >= fif && <Halo x={CX} y={CY + 100} t={t} at={fif} c={POS} r0={80} R={100} />}
      {/* the three steps */}
      {steps.map(([s, at, c], i) => <g key={s} opacity={t >= at - 0.05 ? 1 : 0.35 * rp(t, 0.2 + i * 0.15, 0.4)}><Pop x={1360} y={170 + i * 90} t={t} at={t >= at - 0.05 ? at - 0.05 : 0.2 + i * 0.15}>
        <Chip x={1360} y={170 + i * 90 + drift(t, i, 2)} s={`${i + 1} · ${s}`} t={t} size={34} on={t >= at ? 1 : 0} c={c} /></Pop></g>)}
      {/* 208 releases */}
      <Slots t={t} n={Q.n} cols={16} x={1050} y={500} cell={16} gap={9} lit={Math.round(Q.n * rp(t, rel, 0.6))} c={W(0.85)} e={rp(t, two - 0.1, Math.max(0.5, rel - two))} />
      {t >= two - 0.1 && <><Big x={1690} y={640} s={String(n)} size={110} c="#fff" /><Lb x={1690} y={690} s="releases" size={32} c={W(0.8)} /></>}
      {t >= rel && <Halo x={1690} y={600} t={t} at={rel} c="#fff" r0={80} R={90} />}
      <Pop x={1450} y={860} t={t} at={con - 0.1}><Pill x={1450} y={860} s="1 Nasdaq contract" size={36} /></Pop>
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={con} x={1690} y={790} h={40} />
  </>;
};

/** heartbeat line glyph (no values). */
const Heart: React.FC<{ t: number; x0: number; x1: number; y: number; o: number; c?: string }> = ({ t, x0, x1, y, o, c = W(0.6) }) => {
  const n = 100; const ph = (t * 0.9) % 1; const bx = lerp(x0, x1, ph);
  const pts = Array.from({ length: n + 1 }, (_, i) => { const x = lerp(x0, x1, i / n); const d = (x - bx) / 20; const yy = y - (d > -1 && d < 0 ? -60 * (d + 1) : d >= 0 && d < 1 ? -60 * (1 - d) : 0); return `${i ? "L" : "M"}${x.toFixed(1)},${yy.toFixed(1)}`; }).join(" ");
  return <path d={pts} fill="none" stroke={c} strokeWidth={2.2} opacity={o} />;
};

// ── guess → sec · guess (heartbeat + "?"), then ZeroBars TO SCALE: 1 / 4 / 8 pts per side → −$24,765 (riser→crash) / −$49,725 (pill_down) / −$83,005 (crash);
// none = gavel stamp "NONE PROFITABLE".  b = [sl1, m24, dollars, sl4, m49, m49end, sl8, m83, none, profitable]
export const K6Slip: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sl1, m24, dollars, sl4, m49, m49e, sl8, m83, none, prof] = b; const Y0 = 250, GAP = 430, SC = 0.0068, X = 960; const xs = [X - GAP, X, X + GAP];
  const sh = shake(t, m24, 14) + shake(t, m83, 18); const hd = 1 - rp(t, sl1 - 0.3, 0.4);
  const land = [m24, m49, m83]; const pre = [sl1, sl4, sl8];
  return <>
    <Svg>
      {/* the guess */}
      {hd > 0 && <g opacity={hd}><Heart t={t} x0={300} x1={1620} y={620} o={0.7} /><Big x={960} y={520} s="?" size={200} c={W(0.6 + 0.3 * Math.sin(t * 7))} /></g>}
      <g transform={`translate(${sh},0)`} opacity={rp(t, sl1 - 0.4, 0.4)}>
        <ZeroBars t={t} items={Q.slip.map((s) => ({ k: "", v: s.v }))} land={land} x={X} y0={Y0} gap={GAP} bw={160} scale={SC} size={64} />
        {Q.slip.map((s, i) => <Pop key={i} x={xs[i]} y={Y0 - 70} t={t} at={pre[i] - 0.05}><Chip x={xs[i]} y={Y0 - 70} s={`${s.pts} pt${s.pts > 1 ? "s" : ""} / side`} t={t} size={34} on={t >= land[i] ? 1 : 0.4} c={NEG} /></Pop>)}
      </g>
      {Q.slip.map((s, i) => <Charge key={i} x={xs[i]} y={Y0 + 120} t={t} end={land[i]} d={i === 1 ? 0.5 : 1} c={NEG} R={300} />)}
      {land.map((l, i) => t >= l && t < l + 1.2 ? <Rings key={i} x={xs[i]} y={Y0 + Math.abs(Q.slip[i].v) * SC} t={t} at={l} c={NEG} R={i === 1 ? 220 : 380} n={i === 1 ? 2 : 4} /> : null)}
      {t >= dollars && <Halo x={xs[0]} y={Y0 + Math.abs(Q.slip[0].v) * SC + 40} t={t} at={dollars} c={NEG} r0={90} R={90} />}
      {t >= m49e && <Halo x={xs[1]} y={Y0 + Math.abs(Q.slip[1].v) * SC + 40} t={t} at={m49e} c={NEG} r0={90} R={90} />}
      <Pop x={330} y={110} t={t} at={sl1 - 0.2}><Pill x={330} y={110} s={`${Q.n} releases · 1 contract`} size={30} /></Pop>
      <Pop x={1600} y={110} t={t} at={sl1}><Pill x={1600} y={110} s="slippage per side" bg={NEG} size={30} /></Pop>
      <Stamp x={430} y={700} t={t} at={none} s="NONE PROFITABLE" c={C.peach} size={48} rot={-6} />
      {t >= prof && <Pulse x={430} y={700} t={t} at={prof} c={C.peach} R={260} n={2} />}
    </Svg>
  </>;
};

// ── sec → hook · the first seconds: the MinuteRing hero (1-min data = the whole ring, the first seconds = a GOLD sliver it can't resolve), the white "you"
// dot appears on who; head = "reads the headline first"; hft = laser + "high-frequency firms" with Jump Trading / Virtu white pills orbiting the GOLD packet;
// liq = "trader" struck; liq2 = verdict: the white dot streams into the GOLD packet + stamp "YOU ARE THE LIQUIDITY".
// b = [seconds, who, doesnt, head, first, hft, jump, virtu, liq, not, liq2, liquidity, hook]
export const K6Sec: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [secs, who, doesnt, head, first, hft, jump, virtu, liq, not, liq2, liqW, hook] = b; const CX = 960, CY = 470, R = 230;
  const u = (t * 0.12) % 1; const ga = (u * 6) % 1, ya = u * 0.25;
  const P = (f: number, rr: number) => [CX + Math.cos(-Math.PI / 2 + f * Math.PI * 2) * rr, CY + Math.sin(-Math.PI / 2 + f * Math.PI * 2) * rr] as const;
  const [gx, gy] = P(ga, R); const [yx, yy] = P(ya, R * 0.8);
  const orbit = (ph: number) => [CX + Math.cos(t * 0.5 + ph) * 330, CY + Math.sin(t * 0.5 + ph) * 330] as const;
  const [jx, jy] = orbit(0.4), [vx, vy] = orbit(0.4 + Math.PI);
  const flow = rp(t, liq2, 0.4);
  return <Svg>
    <MinuteRing t={t} x={CX} y={CY} r={R} e={rp(t, 0, 0.8)} you={t >= who} />
    {/* 1-minute data: one bar, the whole ring */}
    <g opacity={rp(t, 0.1, 0.5) * (1 - rp(t, head, 0.4))}>
      <rect x={250} y={330} width={80} height={200} rx={8} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="6 6" />
      <Pill x={290} y={590} s="1-minute data" size={32} /></g>
    <Link x1={340} y1={430} x2={CX - R - 40} y2={CY} t={t} at={0.3} d={0.4} c={W(0.6)} o={1 - rp(t, head, 0.4)} />
    {/* first seconds sliver */}
    {t >= secs - 0.1 && <path d={arc(CX, CY, R + 52, 0, 0.05 * rp(t, secs - 0.1, 0.4))} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" />}
    <Pop x={CX + 230} y={150} t={t} at={secs - 0.05} out={hft}><Pill x={CX + 230} y={150} s="the first seconds" bg={GOLD} size={34} /></Pop>
    {t >= secs && t < hft && <Pulse x={CX + 40} y={CY - R - 52} t={t} at={secs} c={GOLD} R={120} n={2} />}
    {/* you */}
    {t >= who && <Halo x={yx} y={yy} t={t} at={who} c="#fff" r0={14} R={80} />}
    <Pop x={360} y={300} t={t} at={doesnt - 0.05}><Pill x={360} y={300 + drift(t, 0, 3)} s="you" size={40} /></Pop>
    <Pop x={360} y={380} t={t} at={head - 0.05}><Pill x={360} y={380 + drift(t, 0, 3)} s="read the headline" size={32} /></Pop>
    {t >= doesnt && <Link x1={430} y1={310} x2={yx} y2={yy} t={t} at={doesnt} d={0.4} c={W(0.6)} o={1 - flow} />}
    {t >= first && t < hft && <Halo x={360} y={380} t={t} at={first} c="#fff" r0={60} R={80} />}
    {/* hft */}
    {t >= hft && t < hft + 0.7 && <line x1={gx} y1={gy} x2={1650} y2={150} stroke={GOLD} strokeOpacity={1 - rp(t, hft + 0.3, 0.4)} strokeWidth={3} />}
    <Pop x={1600} y={150} t={t} at={hft}><Pill x={1600} y={150} s="high-frequency firms" bg={GOLD} size={34} /></Pop>
    {t >= jump - 0.1 && <><Pop x={jx} y={jy} t={t} at={jump - 0.1}><Pill x={jx} y={jy} s="Jump Trading" size={34} /></Pop>
      <line x1={jx} y1={jy} x2={gx} y2={gy} stroke={GOLD} strokeOpacity={0.3} strokeWidth={1.4} strokeDasharray="3 6" /></>}
    {t >= virtu - 0.1 && <><Pop x={vx} y={vy} t={t} at={virtu - 0.1}><Pill x={vx} y={vy} s="Virtu" size={34} /></Pop>
      <line x1={vx} y1={vy} x2={gx} y2={gy} stroke={GOLD} strokeOpacity={0.3} strokeWidth={1.4} strokeDasharray="3 6" /></>}
    {t >= hft && <Pulse x={gx} y={gy} t={t} at={hft} c={GOLD} R={90} n={2} />}
    {/* not the trader */}
    <Pop x={360} y={470} t={t} at={liq + 0.6} out={liq2}><g><Pill x={360} y={470} s="the trader" size={38} />
      {t >= not && <line x1={250} x2={250 + 220 * rp(t, not, 0.3, EIO)} y1={480} y2={458} stroke={NEG} strokeWidth={5} strokeLinecap="round" />}</g></Pop>
    {/* liquidity: the white dot streams into the GOLD packet */}
    {flow > 0 && Array.from({ length: 14 }, (_, i) => { const ph = ((t - liq2) * 1.1 + i / 14) % 1; const x = lerp(yx, gx, ph), y = lerp(yy, gy, ph) - Math.sin(ph * Math.PI) * 60;
      return <circle key={i} cx={x} cy={y} r={6} fill="none" stroke="#fff" strokeWidth={2} opacity={flow * (1 - ph * 0.6)} />; })}
    {t >= liq2 && <Rings x={CX} y={CY} t={t} at={liq2} c={GOLD} R={520} n={4} />}
    <Stamp x={960} y={850} t={t} at={liq2} s="YOU ARE THE LIQUIDITY" c={GOLD} size={46} rot={-3} />
    {t >= liqW && <WHalo x={960} y={850} w={720} h={90} t={t} at={liqW} c={GOLD} />}
    <Charge x={CX} y={CY} t={t} end={hook} d={1.3} c={C.peach} R={520} />
  </Svg>;
};

// ── hook → end · "forget speed" (struck), the 8:30 Clock: the first move (coral arc 30→35) and the rest of the morning as a dashed "?" arc; "?" pulses.
// b = [speed, first, move, day, goes]
export const K6Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [speed, first, move, day, goes] = b; const CX = 560, CY = 460, R = 220;
  return <Svg>
    <Clock t={t} x={CX} y={CY} r={R} e={rp(t, 0, 0.6)} marks={[{ m: 30, k: "8:30", c: GOLD }]} arcs={[{ a: 30, b: 35, c: NEG, e: rp(t, first - 0.05, 0.4) }]} hand={lerp(30, 110, rp(t, day - 0.3, 1.4, EIO))} time={false} />
    <ClockArc x={CX} y={CY} r={R} a={35} b={118} e={rp(t, day - 0.3, 1.4, EIO)} c={W(0.6)} />
    <Pop x={CX} y={CY + 120} t={t} at={move - 0.05}><Pill x={CX} y={CY + 120} s="the first move" bg={NEG} size={32} /></Pop>
    <Pop x={1400} y={130} t={t} at={0}><g><Pill x={1400} y={130} s="speed" size={36} />
      {t >= speed && <line x1={1330} x2={1330 + 140 * rp(t, speed, 0.25, EIO)} y1={140} y2={120} stroke={NEG} strokeWidth={5} strokeLinecap="round" />}</g></Pop>
    <Rings x={1450} y={450} t={t} at={0} c={C.peach} R={520} n={4} />
    <QMark t={t} x={1450} y={450} size={280} at={0.2} fs={false} />
    <Pop x={1450} y={790} t={t} at={day - 0.1}><Pill x={1450} y={790} s="where does the day go?" size={40} /></Pop>
    {t >= goes && <Pulse x={1450} y={450} t={t} at={goes} c={C.peach} R={300} n={2} />}
  </Svg>;
};
