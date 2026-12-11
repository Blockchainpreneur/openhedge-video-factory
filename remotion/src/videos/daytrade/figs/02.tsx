// DAYTRADE v1 · 02_context — real, dated artifacts as thin-line TEAL cards on a 1989 → 2027 date rail (marks accumulate), then "an arena with real costs"
// + "two years held back" (SplitYears), the 5 rounds (Ladder) and the hook (Arena9 cool + "?").
// FIRST MINUTE (up to `me`) and all of 02: NO coral, no minus numbers, no crosses. Costs are WHITE pills. "Zero slippage" is a neutral white fact pill.
// Printed external facts (queue/items/8wJQrfn_otM/v1/context.md, all VERIFIED; EXT in data.ts is empty, so they are literals here):
//   §4a Reuters · Apr 9, 2025 · headline "Wall Street rebounds sharply after Trump announces 90-day tariff pause" · Nasdaq COMPOSITE +12.16% · "biggest gain since January 2001"
//   §5  Nasdaq-100 2023 price return 53.81% (index fact sheet) · "best year since 1999" (Bloomberg, Dec 28, 2023)
//   §1  Toby Crabel · 1990 · book "Day Trading with Short Term Price Patterns and Opening Range Breakout" ("often credited")
//   §2  Zarattini & Aziz · 2023 · SSRN · "Can Day Trading Really Be Profitable?" · 5-min ORB on TQQQ (leveraged), 2016–2023 · 1,484% · "We assumed no slippage"
//   §3  Zarattini, Barbon & Aziz · 2024 · "A Profitable Day Trading Strategy For The U.S. Equity Market" · "more than 7,000 US stocks" · "over 1,600%"
// Costs: $5 commission, 1 tick in, 1 tick out (SRC.arena). Split 2020–2023 | 2024–2026 (SRC.arena.chosen / judged). Decorative (no values): the April day strip
// (one tall mint tick = Apr 9, only 12.16 is labelled), the stock dot field (700 dots, labelled "7,000+ stocks" as text, not a count), the 100-tick progress rows.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, C, display, Link, Pulse, TickRing, count, OrbBox, Arena9, SplitYears, GA, arc, rng } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Pop, Halo, back, drift, Rings, Rays, sc, slamK, Converge, NAMES, ringPos } from "./01";

/** Date rail 1989 → 2027 across the top (y = 120). */
export const RX = (yr: number) => 160 + (yr - 1989) * (1600 / 38);
const MARKS = [
  { yr: 2025.27, lab: "Apr 2025", a: "start" as const, row: 0 },
  { yr: 2001.04, lab: "Jan 2001", a: "start" as const, row: 0 },
  { yr: 1999.5, lab: "1999", a: "end" as const, row: 0 },
  { yr: 2023.5, lab: "2023", a: "end" as const, row: 0 },
  { yr: 1990.5, lab: "1990", a: "middle" as const, row: 0 },
  { yr: 2024.5, lab: "2024", a: "middle" as const, row: 1 },
];
const ARCS = [[2001.04, 2025.27], [1999.5, 2023.5]] as const;
/** `ats[i]` = local time mark i appears (−10 = already there, undefined = not yet). `arcAt[j]` likewise for the two "since" arcs. `hot` = mark index to ring again at `hotAt`. */
export const Rail: React.FC<{ t: number; ats: (number | undefined)[]; arcAt?: (number | undefined)[]; e?: number; o?: number; hot?: number; hotAt?: number }> = ({ t, ats, arcAt = [], e = 1, o = 1, hot, hotAt = 0 }) => <g opacity={o}>
  <line x1={RX(1989)} x2={lerp(RX(1989), RX(2027), e)} y1={120} y2={120} stroke={W(0.5)} strokeWidth={1.8} />
  {Array.from({ length: 39 }, (_, i) => { const y = 1989 + i; const x = RX(y); const dec = y % 10 === 0; return <g key={y} opacity={c01(e * 39 - i)}>
    <line x1={x} x2={x} y1={dec ? 106 : 114} y2={dec ? 134 : 126} stroke={W(dec ? 0.55 : 0.25)} strokeWidth={dec ? 1.8 : 1} />
    {dec && <Lb x={x} y={90} s={`${y}`} size={28} c={W(0.5)} />}</g>; })}
  {[0, 1, 2].map((k) => { const ph = ((t * 0.09) + k / 3) % 1; return <circle key={k} cx={lerp(RX(1989), RX(2027), ph)} cy={120} r={3.5} fill="#fff" opacity={0.55 * e} />; })}
  {ARCS.map(([a, b2], j) => { const at = arcAt[j]; return at === undefined ? null : <Link key={j} x1={RX(a)} y1={128} x2={RX(b2)} y2={128} t={t} at={at} d={0.6} c={TEAL} bend={0.09} />; })}
  {MARKS.map((m, i) => { const at = ats[i]; if (at === undefined) return null; const s = back(t, at, 0.4); if (s <= 0) return null; const x = RX(m.yr); const yy = 168 + m.row * 36;
    return <g key={i}><circle cx={x} cy={120} r={9 * s} fill={TEAL} /><circle cx={x} cy={120} r={15 + 3 * Math.sin(t * 3 + i)} fill="none" stroke={TEAL} strokeOpacity={0.6} strokeWidth={1.4} />
      <Lb x={x + (m.a === "start" ? -6 : m.a === "end" ? 6 : 0)} y={yy} s={m.lab} size={28} c="#fff" o={c01(s)} a={m.a} />
      <Rings x={x} y={120} t={t} at={at} c={TEAL} R={120} n={2} />{hot === i && <Rings x={x} y={120} t={t} at={hotAt} c={TEAL} R={160} n={3} />}</g>; })}
</g>;

/** Thin-line TEAL artifact card (paper_slide): head = "venue · date", lines type in at `lt`. icon: news | paper | book. */
export const Card: React.FC<{ t: number; x: number; y: number; w: number; head: string; lines: string[]; at: number; lt?: number[]; size?: number; icon?: "news" | "paper" | "book"; o?: number; hl?: number }> =
  ({ t, x, y, w, head, lines, at, lt, size = 38, icon = "paper", o = 1, hl }) => {
  const g = rp(t, at, 0.5, EZ); if (g <= 0) return null; const h = 96 + lines.length * (size + 18) + 18; const fl = t >= at + 0.3 ? 1 - rp(t, at + 0.3, 0.35) : 0;
  const ix = x + w - 70, iy = y + 62;
  return <g opacity={o * c01(g * 1.5)} transform={`translate(0,${(1 - g) * 180}) rotate(${(1 - g) * -5} ${x} ${y + h})`}>
    <rect x={x} y={y} width={w} height={h} rx={20} fill="rgba(4,9,13,0.78)" stroke={TEAL} strokeOpacity={0.7} strokeWidth={2} />
    <rect x={x} y={y} width={w} height={h} rx={20} fill="none" stroke={TEAL} strokeOpacity={0.1} strokeWidth={10} />
    <rect x={x} y={y + 16} width={6} height={h - 32} rx={3} fill={TEAL} />
    <Lb x={x + 40} y={y + 58} s={head} size={30} a="start" c={TEAL} />
    {lines.map((s, i) => { const p = rp(t, lt?.[i] ?? at + 0.2 + i * 0.25, Math.min(0.8, 0.025 * s.length), (u) => u); if (p <= 0) return null; const n = Math.round(s.length * p);
      return <g key={i}>{hl === i && <rect x={x + 26} y={y + 74 + i * (size + 18)} width={w - 52} height={size + 16} rx={8} fill={W(0.07 + 0.04 * Math.sin(t * 4))} />}
        <text x={x + 40} y={y + 96 + (i + 1) * (size + 18) - 24} fill="#fff" fontFamily={display} fontSize={size} fontWeight={400}>{s.slice(0, n)}{p < 1 ? "▍" : ""}</text></g>; })}
    <g opacity={0.8} transform={`translate(${ix},${iy})`}>
      {icon === "news" && <g><rect x={-24} y={-28} width={48} height={56} rx={4} fill="none" stroke={TEAL} strokeWidth={2} />{[-14, -4, 6, 16].map((yy) => <line key={yy} x1={-15} x2={15} y1={yy} y2={yy} stroke={TEAL} strokeWidth={1.6} />)}</g>}
      {icon === "paper" && <g><path d="M-22,-30 H10 L24,-16 V30 H-22 Z" fill="none" stroke={TEAL} strokeWidth={2} /><path d="M10,-30 V-16 H24" fill="none" stroke={TEAL} strokeWidth={1.6} />{[-6, 4, 14].map((yy) => <line key={yy} x1={-14} x2={14} y1={yy} y2={yy} stroke={TEAL} strokeWidth={1.4} />)}</g>}
      {icon === "book" && <g><rect x={-26} y={-30} width={52} height={60} rx={3} fill="none" stroke={TEAL} strokeWidth={2} /><line x1={-16} x2={-16} y1={-30} y2={30} stroke={TEAL} strokeWidth={2} /><line x1={-6} x2={18} y1={-12} y2={-12} stroke={TEAL} strokeWidth={1.4} /></g>}
    </g>
    {fl > 0 && <rect x={x} y={y} width={w} height={h} rx={20} fill="#fff" opacity={0.3 * fl} />}
  </g>;
};

/** A gavel that strikes at `hit` (rings on the block). */
const Gavel: React.FC<{ t: number; x: number; y: number; at: number; hit: number; o?: number }> = ({ t, x, y, at, hit, o = 1 }) => {
  const s = back(t, at, 0.35); if (s <= 0) return null; const sw = t < hit ? lerp(-50, -55, rp(t, at, 0.3)) : lerp(-55, 0, rp(t, hit - 0.12, 0.12, EIO)) + (t > hit ? 6 * Math.sin((t - hit) * 30) * (1 - rp(t, hit, 0.4)) : 0);
  return <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-60} y={34} width={120} height={22} rx={6} fill="none" stroke="#fff" strokeWidth={2.4} />
    <g transform={`rotate(${sw} 40 -40)`}>
      <line x1={40} y1={-40} x2={-30} y2={10} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <rect x={-62} y={-4} width={64} height={30} rx={6} transform="rotate(-36 -30 10)" fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2.6} />
    </g>
  </g>;
};

// ── apr → ndx · PAPER_SLIDE (Reuters card, date mark) · pause GAVEL ("90-day tariff pause", a 90-tick ring fills on "ninety") · comp RISER → BIG_REVEAL: Apr 9 spike + "+12.16%"
// "Nasdaq Composite" · comp2 "biggest day since Jan 2001" (rail mark + arc) · seat: a small rectangle glides in under the spike, breakout arrow, "front-row seat".
// b = [twenty, pause, ninety, days, comp, composite, twelve, comp2, january, one, seat, front-row, seat(word)]
export const CxApr: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bYr, bPause, bNinety, bDays, bComp, bCmp, bTwelve, bComp2, bJan, bOne, bSeat, bFront, bSeatW, bPctW] = b;
  const SX0 = 1120, SDX = 20.7, SY = 720; const spike = rp(t, bComp, 0.5, EZ); const sx = SX0 + 8 * SDX; const pv = count(t, bComp, 0.5, 12.16);
  const gone = rp(t, bSeat - 0.2, 0.5, EIO);
  return <Svg>
    <Rail t={t} ats={[bYr, bJan]} arcAt={[bOne]} e={rp(t, 0, 0.9, EZ)} />
    <Card t={t} x={120} y={230} w={900} head="Reuters · April 9, 2025" lines={["Wall Street rebounds sharply after", "Trump announces 90-day tariff pause"]} at={0} lt={[0.35, 1.0]} size={38} icon="news" o={1 - 0.45 * gone} />
    <Link x1={RX(2025.27)} y1={140} x2={1020} y2={250} t={t} at={bYr} d={0.4} c={TEAL} bend={-0.15} />
    {/* the 90-day pause */}
    <g opacity={1 - gone}>
      <Gavel t={t} x={230} y={600} at={bPause - 0.35} hit={bPause} />
      {t >= bPause && <Rings x={230} y={640} t={t} at={bPause} c="#fff" R={160} n={3} />}
      {Array.from({ length: 90 }, (_, i) => { const a = (i / 90) * Math.PI * 2 - Math.PI / 2; const lit = rp(t, bNinety + (i / 90) * 0.5, 0.08); return <line key={i} x1={230 + Math.cos(a) * 112} y1={610 + Math.sin(a) * 112} x2={230 + Math.cos(a) * (i % 10 ? 120 : 130)} y2={610 + Math.sin(a) * (i % 10 ? 120 : 130)} stroke={lit > 0 ? "#fff" : W(0.18)} strokeWidth={i % 10 ? 1.2 : 2} opacity={rp(t, bPause - 0.3, 0.4)} />; })}
      <Pop x={620} y={600} t={t} at={bPause + 0.1}><Pill x={620} y={600 + drift(t, 1, 3)} s="90-day tariff pause" size={40} /></Pop>
      {t >= bDays && <Pulse x={230} y={610} t={t} at={bDays} c="#fff" R={180} n={2} />}
    </g>
    {/* April day strip (decorative): one tall mint tick = Apr 9 */}
    {Array.from({ length: 30 }, (_, i) => { const x = SX0 + i * SDX; const isD = i === 8; const hh = isD ? lerp(24, 200, spike) : 24 + 3 * Math.sin(t * 2 + i); const e = rp(t, 0.3 + i * 0.02, 0.3);
      return <line key={i} x1={x} x2={x} y1={SY} y2={SY - hh * e} stroke={isD && spike > 0 ? POS : W(0.45)} strokeWidth={isD ? 5 : 2.2} strokeLinecap="round" />; })}
    <line x1={SX0 - 20} x2={SX0 + 30 * SDX} y1={SY + 8} y2={SY + 8} stroke={W(0.35)} strokeWidth={1.4} opacity={rp(t, 0.3, 0.6)} />
    <Lb x={sx} y={SY + 50} s="Apr 9" size={28} c={spike > 0 ? POS : W(0.6)} o={rp(t, 0.6, 0.4)} />
    <Converge t={t} x={sx} y={SY - 120} end={bComp} d={1.0} c={POS} R={300} />
    {spike > 0 && <><Rays x={sx} y={SY - 200} t={t} at={bComp} c={POS} n={18} r0={40} r1={150} /><Rings x={sx} y={SY - 200} t={t} at={bComp} c={POS} R={260} n={3} /></>}
    <g transform={sc(1420, 360, slamK(t, bComp, 0.14))} opacity={rp(t, bComp, 0.15)}><Big x={1420} y={400} s={`+${pv.toFixed(2)}%`} size={150} c={POS} /></g>
    {t >= bComp + 0.5 && <Halo x={1420} y={350} t={t} at={bComp + 0.5} c={POS} r0={300} R={140} />}
    <Lb x={1420} y={468} s="Nasdaq Composite" size={34} c="#fff" o={rp(t, bCmp, 0.35)} />
    {t >= bTwelve && <Pulse x={1420} y={360} t={t} at={bTwelve} c={POS} R={280} n={2} />}
    {t >= bPctW && t < bSeat && <Rings x={1420} y={360} t={t} at={bPctW} c={POS} R={320} n={2} />}
    {t >= bJan && <Rings x={1420} y={840} t={t} at={bJan} c="#fff" R={300} n={2} />}
    <Pop x={1420} y={840} t={t} at={bComp2 + 0.1}><Pill x={1420} y={840 + drift(t, 2, 3)} s="biggest day since Jan 2001" size={34} /></Pop>
    {/* the rectangle had a front-row seat */}
    <g transform={`translate(${lerp(-700, 0, rp(t, bSeat, 0.6, EZ))},0)`} opacity={rp(t, bSeat, 0.3)}>
      <OrbBox t={t} x={150} y={600} w={760} h={170} at={bSeat} ext={bSeat + 0.3} brk={bFront} lab={false} cool />
    </g>
    <Link x1={sx} y1={SY - 200} x2={262} y2={680} t={t} at={bFront} d={0.5} c={POS} bend={0.2} />
    <Pop x={530} y={850} t={t} at={bSeatW - 0.1}><Pill x={530} y={850 + drift(t, 3, 3)} s="front-row seat" size={38} bg={POS} /></Pop>
  </Svg>;
};

/** A percent ring: 100 ticks + arc to v% (counts from `at` over `d`, lands exactly). */
const PctRing: React.FC<{ t: number; x: number; y: number; r: number; v: number; at: number; d?: number; e?: number; c?: string; size?: number }> = ({ t, x, y, r, v, at, d = 0.8, e = 1, c = POS, size = 92 }) => {
  const cur = count(t, at, d, v);
  return <g opacity={c01(e * 2)}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={W(0.18)} strokeWidth={1.4} />
    <TickRing x={x} y={y} r={r + 16} t={t} n={60} major={5} c={W(0.28)} spin={4} e={e} />
    {Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * Math.PI * 2 - Math.PI / 2; return <line key={i} x1={x + Math.cos(a) * (r - 8)} y1={y + Math.sin(a) * (r - 8)} x2={x + Math.cos(a) * (r - (i % 10 ? 20 : 34))} y2={y + Math.sin(a) * (r - (i % 10 ? 20 : 34))} stroke={i < cur ? c : W(i % 10 ? 0.2 : 0.45)} strokeWidth={i % 10 ? 1.3 : 2.2} opacity={c01(e * 2.5 - i / 60)} />; })}
    {cur > 0.05 && <><path d={arc(x, y, r * 0.8, 0, Math.min(0.9999, cur / 100))} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" /><path d={arc(x, y, r * 0.8, 0, Math.min(0.9999, cur / 100))} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={18} /></>}
    {t >= at && <text x={x} y={y + size * 0.34} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={size} fontWeight={300} letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{`+${cur.toFixed(2)}%`}</text>}
  </g>;
};

// ── ndx → cr · PAPER_SLIDE (card "Nasdaq-100 · 2023", "best year since 1999 · Bloomberg") · the +12.16% flies onto its rail mark · rail mark 1999 · ndx2 PILL_UP:
// the ring counts to "+53.81%" (price return) · rail mark 2023 + arc 1999 → 2023.   b = [nasdaq, hundred's, best, nineteen, ninety-nine, ndx2, fifty-four, percent, twenty, twenty-three]
export const CxNdx: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bNas, bHun, bBest, bNine, b99, bNdx2, b54, bPct, bTw, b23] = b; const fly = rp(t, 0, 0.7, EIO);
  return <Svg>
    <Rail t={t} ats={[-10, -10, b99, b23]} arcAt={[-10, b23 + 0.1]} hot={0} hotAt={0.7} />
    {fly < 1 && <Big x={lerp(1420, RX(2025.27) + 40, fly)} y={lerp(400, 210, fly)} s="+12.16%" size={lerp(150, 34, fly)} c={POS} o={1 - fly * 0.7} />}
    <Card t={t} x={120} y={250} w={860} head="Nasdaq-100 · 2023" lines={["best year since 1999", "Bloomberg · Dec 28, 2023"]} at={0} lt={[bBest, bBest + 0.6]} size={40} icon="news" hl={t >= b99 ? 0 : undefined} />
    <Link x1={RX(1999.5)} y1={140} x2={560} y2={270} t={t} at={b99 + 0.1} d={0.4} c={TEAL} bend={0.15} />
    {t >= bNine && t < b99 + 0.5 && <Pulse x={RX(1999.5)} y={120} t={t} at={bNine} c={TEAL} R={120} n={2} />}
    <PctRing t={t} x={1400} y={560} r={220} v={53.81} at={bNdx2} d={0.8} e={rp(t, bHun, 0.8)} />
    {t >= bNdx2 + 0.8 && <><Halo x={1400} y={560} t={t} at={bNdx2 + 0.8} c={POS} r0={250} R={160} /><Rays x={1400} y={560} t={t} at={bNdx2 + 0.8} c={POS} n={22} r0={260} r1={140} /></>}
    <Lb x={1400} y={560 + 92 * 0.34 + 60} s="price return" size={30} c={W(0.75)} o={rp(t, b54, 0.4)} />
    <Pop x={1400} y={250} t={t} at={b23 - 0.1}><Pill x={1400} y={250 + drift(t, 1, 3)} s="in 2023" size={40} bg={POS} /></Pop>
    <Link x1={980} y1={360} x2={1185} y2={520} t={t} at={bNdx2} d={0.4} c={POS} bend={-0.15} />
    {t >= bPct && <Pulse x={1400} y={560} t={t} at={bPct} c={POS} R={320} n={2} />}
    <Pop x={560} y={600} t={t} at={bNas - 0.05}><Pill x={560} y={600 + drift(t, 2, 3)} s="Nasdaq-100" size={44} /></Pop>
    {/* 1999 → 2023: two year rings */}
    {[["1999", 380, b99], ["2023", 740, b23]].map(([s, x, at], i) => { const g = back(t, at as number, 0.4); return g > 0 ? <g key={i} transform={sc(x as number, 760, g)}>
      <circle cx={x as number} cy={760} r={74} fill="rgba(4,9,13,0.6)" stroke={i ? POS : "#fff"} strokeWidth={2.4} /><TickRing x={x as number} y={760} r={86} t={t} n={48} major={4} c={W(0.3)} spin={i ? -6 : 6} />
      <Lb x={x as number} y={772} s={s as string} size={36} c="#fff" /></g> : null; })}
    <Link x1={460} y1={760} x2={660} y2={760} t={t} at={b23 + 0.15} d={0.4} c="#fff" />
    {t >= bTw && t < b23 + 0.6 && <Pulse x={740} y={760} t={t} at={bTw} c="#fff" R={140} n={2} />}
  </Svg>;
};

// ── cr → za · PAPER_SLIDE: the book card (Toby Crabel · 1990) · the rectangle draws (no labels) · "old": "1990" + rail mark · "usually credited" · "opening range breakout"
// + breakout arrow · cr3: rail 1990 rings again, a link from the rail into the card.   b = [rectangle, old, cr2, crabel, credit, opening, breakout, cr3, nineteen, book]
export const CxCrabel: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bRect, bOld, bCr2, bCrab, bCred, bOpen, bBrk, bCr3, b19, bBook, bItself, bUsu] = b;
  return <Svg>
    <Rail t={t} ats={[-10, -10, -10, -10, bOld]} arcAt={[-10, -10]} hot={4} hotAt={b19} />
    <Card t={t} x={120} y={250} w={900} head="Toby Crabel · 1990" lines={["Day Trading with Short Term Price Patterns", "and Opening Range Breakout"]} at={0} lt={[0.3, 1.1]} size={34} icon="book" hl={t >= bOpen ? 1 : t >= bCr2 ? 0 : undefined} />
    <Link x1={RX(1990.5)} y1={140} x2={180} y2={262} t={t} at={bCr3} d={0.4} c={TEAL} bend={0.2} />
    <OrbBox t={t} x={1100} y={600} w={680} h={190} at={bRect - 0.1} ext={bRect + 0.4} brk={bBrk} lab={false} cool />
    {t >= bRect && <Rings x={1126} y={695} t={t} at={bRect} c="#fff" R={200} n={2} />}
    {t >= bItself && t < bOld && <Pulse x={1440} y={695} t={t} at={bItself} c="#fff" R={300} n={2} />}
    {t >= bUsu && t < bCred && <Rings x={420} y={620} t={t} at={bUsu} c={TEAL} R={240} n={2} />}
    <Pop x={1440} y={420} t={t} at={bOld - 0.05}><Big x={1440} y={460} s="1990" size={120} c="#fff" /></Pop>
    {t >= bOld && <Halo x={1440} y={420} t={t} at={bOld} c="#fff" r0={150} R={120} />}
    <Pop x={1440} y={540} t={t} at={bOpen - 0.05}><Pill x={1440} y={540 + drift(t, 1, 3)} s="opening range breakout" size={34} bg={POS} /></Pop>
    <Pop x={420} y={620} t={t} at={bCred - 0.1}><Pill x={420} y={620 + drift(t, 2, 3)} s="usually credited" size={38} /></Pop>
    {t >= bCrab && <Pulse x={420} y={620} t={t} at={bCrab} c={TEAL} R={200} n={2} />}
    <Link x1={600} y1={620} x2={1100} y2={690} t={t} at={bOpen} d={0.5} c={W(0.7)} bend={0.1} />
    {/* the book glyph */}
    <Pop x={420} y={780} t={t} at={bCr3 - 0.05}><g transform="translate(420,780)">
      <path d="M-120,-50 Q-60,-70 0,-50 Q60,-70 120,-50 V60 Q60,40 0,60 Q-60,40 -120,60 Z" fill="rgba(4,9,13,0.6)" stroke={TEAL} strokeWidth={2.4} />
      <line x1={0} x2={0} y1={-50} y2={60} stroke={TEAL} strokeWidth={2} />
      {[-25, -5, 15].map((yy) => <g key={yy}><line x1={-100} x2={-20} y1={yy} y2={yy - 4} stroke={W(0.4)} strokeWidth={1.4} /><line x1={20} x2={100} y1={yy - 4} y2={yy} stroke={W(0.4)} strokeWidth={1.4} /></g>)}
    </g></Pop>
    <Pop x={640} y={790} t={t} at={bBook - 0.1}><Pill x={640} y={790} s="a 1990 book" size={34} /></Pop>
  </Svg>;
};

// ── za → sip · PAPER_SLIDE (card "Zarattini & Aziz · 2023 · SSRN", the question types in on za2; logo = sibling) · tq: "5-min box" · "leveraged Nasdaq fund" · "TQQQ" · "2016–2023"
// · tq2 ROLL 1.6 s "+1,484%" → DING_REVEAL (100-tick row fills, halo) · zero: white fact pill "zero slippage assumed".
// b = [twenty-three, carlo, aziz, asked, za2, profitable, tq, five-minute, box, leveraged, fund, tq2, percent, zero, slippage]
export const CxZa: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b23, bCarlo, bAziz, bAsk, bZa2, bProf, bTq, b5, bBox, bLev, bFund, bTq2, bPct, bZero, bSlip, bZar, bReally] = b; const land = bTq2 + 1.6; const v = count(t, bTq2, 1.6, 1484);
  return <Svg>
    <Rail t={t} ats={[-10, -10, -10, -10, -10]} arcAt={[-10, -10]} hot={3} hotAt={b23} />
    <Card t={t} x={120} y={250} w={940} head="Zarattini & Aziz · 2023 · SSRN" lines={["Can Day Trading Really Be Profitable?"]} at={0} lt={[bZa2]} size={40} icon="paper" />
    <Link x1={RX(2023.5)} y1={140} x2={1060} y2={290} t={t} at={b23 + 0.1} d={0.4} c={TEAL} bend={-0.2} />
    <Pop x={1720} y={330} t={t} at={bAsk - 0.05}><g><circle cx={1720} cy={330} r={58} fill="none" stroke={TEAL} strokeWidth={2.4} /><Big x={1720} y={358} s="?" size={80} c="#fff" /></g></Pop>
    {t >= bProf && <Pulse x={1720} y={330} t={t} at={bProf} c={TEAL} R={160} n={2} />}
    {t >= bReally && t < bTq && <Rings x={590} y={380} t={t} at={bReally} c="#fff" R={300} n={2} />}
    {t >= bZar && t < bAsk && <Rings x={400} y={300} t={t} at={bZar} c={TEAL} R={260} n={2} />}
    {t >= bCarlo && t < bTq && <Pulse x={1360} y={330} t={t} at={bCarlo} c={TEAL} R={120} n={2} />}
    {/* the setup */}
    <Pop x={380} y={500} t={t} at={b5 - 0.05}><g><Pill x={400} y={500 + drift(t, 0, 3)} s="5-min box" size={36} />
      <rect x={232} y={482} width={36} height={36} fill="none" stroke={POS} strokeWidth={2.4} /></g></Pop>
    {t >= bBox && <Rings x={250} y={500} t={t} at={bBox} c={POS} R={90} n={2} />}
    <Pop x={860} y={500} t={t} at={bLev - 0.05}><Pill x={860} y={500 + drift(t, 1, 3)} s="leveraged Nasdaq fund" size={36} /></Pop>
    <Pop x={1260} y={500} t={t} at={bFund - 0.05}><Pill x={1260} y={500 + drift(t, 2, 3)} s="TQQQ" size={36} bg={TEAL} /></Pop>
    <Pop x={1560} y={500} t={t} at={bFund + 0.15}><Pill x={1560} y={500 + drift(t, 3, 3)} s="2016–2023" size={36} /></Pop>
    {[[520, 740], [1000, 1180], [1340, 1450]].map(([a, c2], i) => <Link key={i} x1={a} y1={500} x2={c2} y2={500} t={t} at={[bLev, bFund, bFund + 0.15][i]} d={0.25} c={W(0.5)} packet={false} />)}
    <Link x1={1260} y1={530} x2={1000} y2={640} t={t} at={bTq2 - 0.1} d={0.35} c={POS} bend={-0.15} />
    {/* +1,484% */}
    <Converge t={t} x={960} y={660} end={bTq2} d={0.8} c={POS} R={360} />
    <g transform={sc(960, 680, slamK(t, land, 0.1))} opacity={rp(t, bTq2 - 0.1, 0.2)}><Big x={960} y={720} s={`+${Math.round(v).toLocaleString("en-US")}%`} size={160} c={POS} /></g>
    {Array.from({ length: 100 }, (_, i) => { const x = 560 + i * 8.1; const lit = i / 100 < v / 1484; return <line key={i} x1={x} x2={x} y1={774} y2={lit ? 754 : 766} stroke={lit ? POS : W(0.25)} strokeWidth={2} opacity={rp(t, bTq2 - 0.2, 0.3)} />; })}
    {t >= land && <><Halo x={960} y={670} t={t} at={land} c={POS} r0={360} R={150} /><Rays x={960} y={670} t={t} at={land} c={POS} n={22} r0={340} r1={140} /></>}
    {t >= bPct && <Pulse x={960} y={670} t={t} at={bPct} c={POS} R={300} n={2} />}
    <Pop x={960} y={846} t={t} at={bZero - 0.05}><Pill x={960} y={846 + drift(t, 4, 2)} s="zero slippage assumed" size={38} /></Pop>
    {t >= bSlip && <Rings x={960} y={846} t={t} at={bSlip} c="#fff" R={260} n={2} />}
  </Svg>;
};

/** Decorative stock field (golden-angle disc of 700 dots; labelled "7,000+ stocks" as text, not a count). */
const FIELD = (() => { const R = rng(77); return Array.from({ length: 700 }, (_, i) => ({ i, m: R() < 0.06, p: R() })); })();
// ── sip → me · card "Zarattini, Barbon & Aziz · 2024" slides onto the stack · rail mark 2024 · sip2 POP_BUBBLE_MULTI: the stock dot field pops, "7,000+ stocks"
// · sip3 PILL_UP "over" + "1,600%" (slam + halo), a link from the field.   b = [later, andrea, barbon, sip2, seven, stocks, sip3, sixteen, percent]
export const CxSip: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bLater, bAnd, bBar, bSip2, b7, bStk, bSip3, b16, bPct] = b; const FX = 1460, FY = 560, FR = 230;
  return <Svg>
    <Rail t={t} ats={[-10, -10, -10, -10, -10, bLater]} arcAt={[-10, -10]} />
    {[3, 2, 1].map((k) => <rect key={k} x={120 + k * 14} y={250 - k * 14} width={940} height={240} rx={20} fill="rgba(4,9,13,0.6)" stroke={TEAL} strokeOpacity={0.25} strokeWidth={1.6} opacity={rp(t, 0.1 * k, 0.4)} />)}
    <Card t={t} x={120} y={250} w={940} head="Zarattini, Barbon & Aziz · 2024" lines={["A Profitable Day Trading Strategy", "for the U.S. Equity Market"]} at={0} lt={[0.3, bBar]} size={38} icon="paper" />
    <Link x1={RX(2024.5)} y1={140} x2={1060} y2={270} t={t} at={bLater + 0.1} d={0.4} c={TEAL} bend={-0.2} />
    {t >= bAnd && t < bSip2 && <Pulse x={600} y={370} t={t} at={bAnd} c={TEAL} R={240} n={2} />}
    {/* the stock field */}
    <TickRing x={FX} y={FY} r={FR + 26} t={t} n={90} major={9} c={W(0.25)} spin={-4} e={rp(t, bSip2 - 0.3, 0.6)} />
    {FIELD.map((d) => { const a = d.i * GA; const r = FR * Math.sqrt((d.i + 0.5) / 700); const s = back(t, bSip2 + (r / FR) * 0.7, 0.3); if (s <= 0) return null;
      const tw = d.m ? 0.5 + 0.5 * Math.sin(t * 4 + d.p * 9) : 0;
      return <circle key={d.i} cx={FX + Math.cos(a + t * 0.05) * r} cy={FY + Math.sin(a + t * 0.05) * r} r={(d.m ? 4 : 2.6) * s} fill={d.m ? POS : "#fff"} opacity={d.m ? 0.5 + 0.5 * tw : 0.55} />; })}
    {t >= bSip2 && <Rings x={FX} y={FY} t={t} at={bSip2} c="#fff" R={320} n={3} />}
    <Pop x={FX} y={850} t={t} at={b7 - 0.05}><Pill x={FX} y={850} s="7,000+ stocks" size={40} /></Pop>
    {t >= bStk && <Pulse x={FX} y={FY} t={t} at={bStk} c="#fff" R={300} n={2} />}
    {/* over 1,600% */}
    <Link x1={FX - FR} y1={FY + 60} x2={860} y2={690} t={t} at={bSip3} d={0.4} c={POS} bend={0.15} />
    <Pop x={560} y={600} t={t} at={bSip3 - 0.05}><Lb x={560} y={600} s="over" size={44} c="#fff" /></Pop>
    <g transform={sc(560, 700, slamK(t, b16, 0.14))} opacity={rp(t, b16 - 0.1, 0.15)}><Big x={560} y={750} s="1,600%" size={150} c={POS} /></g>
    {t >= b16 && <><Halo x={560} y={700} t={t} at={b16} c={POS} r0={300} R={140} /><Rays x={560} y={700} t={t} at={b16} c={POS} n={18} r0={300} r1={120} /></>}
    {t >= bPct && <Pulse x={560} y={700} t={t} at={bPct} c={POS} R={260} n={2} />}
  </Svg>;
};

const COSTS = [`$${SRC.arena.commission} commission`, `${SRC.arena.slipIn} tick in`, `${SRC.arena.slipOut} tick out`];
// ── me → map · "Big papers": the cards collapse into a stack (years 1990 · 2023 · 2024) · "Big days": the Apr 9 spike glyph · me2 IMPACT_METAL: an arena ring,
// three WHITE cost pills lock on ($5 commission · 1 tick in · 1 tick out) · me3: SplitYears (2020–2023 | 2024–2026 GOLD "held back") + "final exam".
// b = [papers, big2, days, me2, built, arena, real, costs, me3, two, held, final, exam]
export const CxMe: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bPap, bBig2, bDays, bMe2, bBuilt, bArena, bReal, bCosts, bMe3, bTwo, bHeld, bFinal, bExam] = b; const st = rp(t, 0.05, 0.7, EIO); const up = rp(t, bMe3 - 0.1, 0.6, EIO);
  const AX = 1340, AY = lerp(470, 380, up), AR = lerp(200, 170, up);
  const YRS = ["2023 · SSRN", "2024 · SSRN", "1990 · book", "2023 · index"];
  return <Svg>
    <Rail t={t} ats={[-10, -10, -10, -10, -10, -10]} arcAt={[-10, -10]} o={1 - 0.7 * rp(t, 0, 0.6)} />
    {/* papers collapse into a stack */}
    {YRS.map((s, k) => { const x = lerp(120, 140 + k * 16, st), y = lerp(250 + k * 10, 300 + k * 44, st), w = lerp(940, 380, st); const s2 = back(t, bPap - 0.1 + k * 0.06, 0.3);
      return <g key={k} opacity={(0.4 + 0.6 * c01(s2)) * (1 - 0.4 * up)}><rect x={x} y={y} width={w} height={lerp(240, 40, st)} rx={12} fill="rgba(4,9,13,0.8)" stroke={TEAL} strokeOpacity={0.7} strokeWidth={2} />
        {st > 0.8 && <Lb x={x + 24} y={y + 30} s={s} size={28} a="start" c={TEAL} o={c01((st - 0.8) * 5)} />}</g>; })}
    <Pop x={330} y={250} t={t} at={bPap - 0.05}><Pill x={330} y={250} s="big papers" size={36} /></Pop>
    {/* big days: the Apr 9 spike glyph */}
    <g opacity={rp(t, bBig2 - 0.1, 0.3) * (1 - up)}>
      {Array.from({ length: 16 }, (_, i) => { const x = 160 + i * 22; const isD = i === 8; const hh = isD ? 26 + 150 * rp(t, bDays, 0.4, EZ) : 22; return <line key={i} x1={x} x2={x} y1={700} y2={700 - hh} stroke={isD ? POS : W(0.45)} strokeWidth={isD ? 5 : 2.2} strokeLinecap="round" />; })}
      <Lb x={336} y={744} s="Apr 9, 2025" size={28} c={POS} o={rp(t, bDays, 0.4)} />
    </g>
    <g opacity={1 - up}><Pop x={560} y={620} t={t} at={bDays - 0.05}><Pill x={560} y={620 + drift(t, 1, 3)} s="big days" size={36} /></Pop></g>
    {/* the arena with real costs */}
    <g opacity={0.3 + 0.7 * rp(t, bMe2 - 0.2, 0.3)}>
      <TickRing x={AX} y={AY} r={AR} t={t} n={120} major={10} c={W(0.5)} spin={5} e={rp(t, 0.2, 1.2)} />
      <circle cx={AX} cy={AY} r={AR - 30} fill="none" stroke={W(0.25)} strokeWidth={1.2} strokeDasharray="3 7" transform={`rotate(${-t * 8} ${AX} ${AY})`} />
      {Array.from({ length: 9 }, (_, i) => { const a = -Math.PI / 2 + (i / 9) * Math.PI * 2 + t * 0.15; const s = back(t, bBuilt + i * 0.04, 0.3); return <circle key={i} cx={AX + Math.cos(a) * (AR - 30)} cy={AY + Math.sin(a) * (AR - 30)} r={10 * s} fill="none" stroke="#fff" strokeWidth={2} />; })}
      <Lb x={AX} y={AY + 14} s="arena" size={40} c="#fff" o={rp(t, bArena, 0.3)} />
    </g>
    {t >= bMe2 && <Rings x={AX} y={AY} t={t} at={bMe2} c="#fff" R={340} n={3} />}
    {COSTS.map((s, i) => { const px = AX - AR - 250, py = AY - 110 + i * 110; const at = bMe2 + i * 0.12; const s2 = t < at ? 0 : lerp(1.5, 1, rp(t, at, 0.22, EIO)); if (s2 <= 0) return null;
      const lk = rp(t, at + 0.15, 0.3);
      return <g key={i}><line x1={px + 150} y1={py} x2={lerp(px + 150, AX - AR * 0.92, lk)} y2={lerp(py, AY - 60 + i * 60, lk)} stroke="#fff" strokeWidth={2} />
        <circle cx={AX - AR * 0.92} cy={AY - 60 + i * 60} r={7 * lk} fill="#fff" />
        <g transform={sc(px, py, s2)} opacity={c01((t - at) / 0.1)}><Pill x={px} y={py} s={s} size={34} /></g></g>; })}
    {t >= bReal && <Pulse x={AX} y={AY} t={t} at={bReal} c="#fff" R={260} n={2} />}
    {t >= bCosts && <Rings x={AX - AR - 250} y={AY} t={t} at={bCosts} c="#fff" R={200} n={2} />}
    {/* two years held back = the final exam */}
    <SplitYears t={t} x={300} y={760} w={1320} at={bMe3} l={bTwo} r={bHeld} labR="held back" e={rp(t, bMe3 - 0.05, 0.3)} />
    {t >= bHeld && <Rings x={300 + 1320 * 5.5 / 7} y={760} t={t} at={bHeld} c={GOLD} R={300} n={2} />}
    <Pop x={300 + 1320 * 5.5 / 7} y={650} t={t} at={bFinal - 0.05}><Pill x={300 + 1320 * 5.5 / 7} y={650 + drift(t, 2, 3)} s="final exam" size={40} bg={GOLD} /></Pop>
    {t >= bExam && <Pulse x={300 + 1320 * 5.5 / 7} y={760} t={t} at={bExam} c={GOLD} R={260} n={2} />}
  </Svg>;
};

// ── hook → end · TENSION: "ROUND 1" · nine neutral rings pop in (Arena9 cool) around a "?" · hook2: "1 rule" lock glyph pops, the rings shiver on "hate".
// b = [one, nine, strategies, hook2, rule, hate]
export const CxHook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bOne, bNine, bStrat, bHook2, bRule, bHate] = b; const shiver = t >= bHate ? 6 * Math.sin((t - bHate) * 40) * (1 - rp(t, bHate, 0.6)) : 0;
  return <Svg>
    {[0, 0.55, 1.1].map((s, i) => t >= s ? <Rings key={i} x={960} y={470} t={t} at={s} c={C.peach} R={420} n={2} /> : null)}
    <Pop x={250} y={110} t={t} at={bOne - 0.1}><Pill x={250} y={110} s="ROUND 1" size={36} bg={GOLD} /></Pop>
    <g transform={`translate(${shiver},0)`}><Arena9 t={t} names={NAMES} cool on={NAMES.map((_, i) => bNine + i * 0.07)} e={rp(t, bNine - 0.1, 0.3)} /></g>
    {NAMES.map((_, i) => { const [x, y] = ringPos(i); return <Rings key={i} x={x} y={y} t={t} at={bNine + i * 0.07} c="#fff" R={100} n={1} />; })}
    {t >= bStrat && <Pulse x={960} y={470} t={t} at={bStrat} c="#fff" R={340} n={2} />}
    <QMark t={t} x={960} y={420} size={230} at={0.1} fs={false} />
    <Pop x={960} y={640} t={t} at={bRule - 0.1}><g>
      <rect x={826} y={612} width={40} height={34} rx={6} fill="none" stroke="#fff" strokeWidth={2.4} /><path d="M834,612 V600 A12,12 0 0 1 858,600 V612" fill="none" stroke="#fff" strokeWidth={2.4} />
      <Pill x={990} y={630} s="1 rule" size={40} /></g></Pop>
    {t >= bHook2 && <Pulse x={960} y={420} t={t} at={bHook2} c={C.peach} R={300} n={3} />}
  </Svg>;
};
