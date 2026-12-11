// DAYTRADE v1 · 01_cold — the promise. 3.58M day trades → 9 strategies (Arena9 cool) → 1,000 settings (Grid1000 inside the arena) → one lights mint "on top"
// → "It isn't AI" (AI chip struck WHITE) → "It's a rectangle" (OrbBox cool draws) at 10:00 → +$96,825 on one Nasdaq contract → two never-seen years (SplitYears GOLD)
// → the 4 promises → "So how does a rectangle do that?" ("?" over the rectangle).
// FIRST MINUTE: NO coral, no minus numbers, no crosses, nothing hints at failure. Printed numbers: 3.58M (SRC.arena.trades), 9 (SRC.arena.strategies),
// 1,000 (SRC.arena.settings), 10:00 (SRC.orb.boxEnd), +$96,825 (SRC.orb.total), 1 contract (narration), 2020–2026 years (SRC.orb.years), +$34,240 (SRC.orb.apr9).
// Also exports small helpers for figs/02 and figs/03 (sc, slamK, Converge, Stream, Chip, ClockRing).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, POS, C, display, Link, Pulse, TickRing, count, Strike, MoneyCount, OrbBox, Grid1000, Arena9, SplitYears, rng } from "../motifs";
import { QMark } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Pop, Halo, back, drift } from "../../knew/figs/01";
import { SRC } from "../data";

export { Pop, Halo, back, drift, Rings, Rays, slam };
export const sc = (x: number, y: number, k: number) => `translate(${x},${y}) scale(${k}) translate(${-x},${-y})`;
export const slamK = (t: number, at: number, amt = 0.12) => { const s = slam(t, at); return s > 0 ? lerp(1, 1 + amt, (s - 1) / 1.2) : 1; };
export const NAMES = SRC.grave.names;
export const ORB = 8;
export const ringPos = (i: number, x = 960, y = 470, R = 330) => { const a = -Math.PI / 2 + (i / 9) * Math.PI * 2; return [x + Math.cos(a) * R, y + Math.sin(a) * R] as const; };

/** Riser build-up: rings converge on (x,y) during [end − d, end]. */
export const Converge: React.FC<{ t: number; x: number; y: number; end: number; d?: number; c?: string; R?: number }> = ({ t, x, y, end, d = 1.2, c = "#fff", R = 380 }) => {
  if (t < end - d || t > end) return null; const ri = rp(t, end - d, d, EIO);
  return <g>{[0, 1, 2, 3].map((k) => { const ph = ((t * 1.6) + k / 4) % 1; return <circle key={k} cx={x} cy={y} r={lerp(R, 30, ph)} fill="none" stroke={c} strokeOpacity={0.6 * ph * ri} strokeWidth={1 + 3 * ph * ri} />; })}</g>;
};

/** Decorative inflow of tiny dots towards (x,y) (no values). */
const STREAM = (() => { const R = rng(31); return Array.from({ length: 80 }, () => ({ a: R() * Math.PI * 2, r: 380 + R() * 560, s: 0.45 + R() * 0.7, p: R(), m: R() < 0.25 })); })();
export const Stream: React.FC<{ t: number; x: number; y: number; o?: number; c?: string; out?: boolean; n?: number }> = ({ t, x, y, o = 1, c = POS, out, n = 80 }) => <g opacity={o}>
  {STREAM.slice(0, n).map((d, i) => { const ph = (t * d.s + d.p) % 1; const u = out ? ph : 1 - ph; const rr = lerp(60, d.r, u); const a = d.a + (out ? 0 : 0.4 * (1 - u));
    return <circle key={i} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr * 0.7} r={d.m ? 3.4 : 2.4} fill={d.m ? c : "#fff"} opacity={0.75 * Math.sin(ph * Math.PI)} />; })}
</g>;

/** Small value chip (big digits + one label line), used as a persistent corner motif. */
export const Chip: React.FC<{ x: number; y: number; s: string; lab: string; size?: number; c?: string; o?: number }> = ({ x, y, s, lab, size = 72, c = "#fff", o = 1 }) => <g opacity={o}>
  <Big x={x} y={y} s={s} size={size} c={c} />
  <Lb x={x} y={y + 44} s={lab} size={28} c={W(0.75)} />
</g>;

/** Clock ring with hands; `m` = minutes past the hour of the minute hand, `h` = hour (0..12). */
export const ClockRing: React.FC<{ t: number; x: number; y: number; r: number; h: number; m: number; c?: string; o?: number; e?: number }> = ({ t, x, y, r, h, m, c = "#fff", o = 1, e = 1 }) => {
  const ha = ((h % 12) + m / 60) / 12 * Math.PI * 2 - Math.PI / 2, ma = (m / 60) * Math.PI * 2 - Math.PI / 2;
  return <g opacity={o * c01(e * 2)}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.4} />
    <TickRing x={x} y={y} r={r + 8} t={t} n={60} major={5} c={W(0.4)} spin={0} e={e} />
    <line x1={x} y1={y} x2={x + Math.cos(ha) * r * 0.5} y2={y + Math.sin(ha) * r * 0.5} stroke={c} strokeWidth={5} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + Math.cos(ma) * r * 0.8} y2={y + Math.sin(ma) * r * 0.8} stroke={c} strokeWidth={3} strokeLinecap="round" />
    <circle cx={x} cy={y} r={6} fill={c} />
  </g>;
};

const HI = 13 * 40 + 27; // the one lit setting (decorative position; exact count = 1)
const GX = 740, GY = 352, GC = 11; // Grid1000 inside the arena
const hiXY = [GX + (HI % 40) * GC + GC / 2, GY + Math.floor(HI / 40) * GC + GC / 2] as const;

// ── n1 → ai · ROLL 1.6 s "3.58M" → IMPACT (halo + rays, slam) · n1b "day trades" · n2 POP ×9 (Arena9 cool, "9" counts) · n3 PILL_UP Grid1000 fills inside the arena
// "1,000 settings" · top RISER (rings converge on the ORB ring) → beam sweeps the arena · top2 SLAM: ORB ring mint, the others dim, one square lit mint, "on top".
// b = [five, million, n1b, n2, famous, strategies, n3, thousand, settings, top, came, top2, top(word)]
export const Cold1: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bFive, bMil, bN1b, bN2, bFam, bStrat, bN3, bThou, bSet, bTop, bCame, bTop2, bTopW] = b; const land = 1.6;
  const v = count(t, 0, land, SRC.arena.trades); const mv = rp(t, bN2 - 0.1, 0.6, EIO);
  const nx = lerp(960, 250, mv), ny = lerp(560, 118, mv), ns = lerp(230, 76, mv);
  const on = NAMES.map((_, i) => bN2 + i * 0.09); const won = t >= bTop2; const [ox, oy] = ringPos(ORB);
  const nine = Math.round(count(t, bN2, 0.8, SRC.arena.strategies)); const gN3 = rp(t, bN3 - 0.1, 0.5, EIO);
  const beam = t >= bTop - 0.05 && t < bTop2 + 0.4 ? lerp(-90, 230, rp(t, bTop, bTop2 - bTop, EIO)) * Math.PI / 180 : null;
  const pY = lerp(168, 168, mv);
  return <Svg>
    <TickRing x={960} y={470} r={lerp(300, 420, mv)} t={t} n={120} major={10} c={W(0.26)} spin={-5} e={rp(t, 0, 0.8)} />
    <TickRing x={960} y={470} r={lerp(250, 460, mv)} t={t} n={60} major={5} c={W(0.14)} spin={3} e={rp(t, 0.2, 0.9)} />
    {t < bN2 + 0.8 && <Stream t={t} x={960} y={480} o={1 - mv} />}
    {/* roll: tick marks fill a ring as the counter climbs */}
    {t < bN2 + 0.6 && Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * Math.PI * 2 - Math.PI / 2; const lit = i / 72 <= v / SRC.arena.trades; return <line key={i} x1={960 + Math.cos(a) * 330} y1={470 + Math.sin(a) * 330} x2={960 + Math.cos(a) * (lit ? 356 : 342)} y2={470 + Math.sin(a) * (lit ? 356 : 342)} stroke={lit ? "#fff" : W(0.2)} strokeWidth={lit ? 2.4 : 1.2} opacity={1 - mv} />; })}
    {t >= land && t < bN2 + 0.4 && <><Halo x={960} y={480} t={t} at={land} c="#fff" r0={330} R={220} /><Rays x={960} y={480} t={t} at={land} c="#fff" n={24} r0={300} r1={200} /></>}
    {t >= bN1b + 0.22 && t < bN2 && <Rings x={960} y={690} t={t} at={bN1b + 0.22} c="#fff" R={260} n={2} />}
    {t >= bFive && t < land && <Pulse x={960} y={480} t={t} at={bFive} c="#fff" R={260} n={2} />}
    {/* the arena */}
    <Arena9 t={t} names={NAMES} cool on={on} win={won ? ORB : undefined} winAt={bTop2} focus={won ? ORB : undefined} e={rp(t, bN2 - 0.05, 0.4)} />
    {NAMES.map((_, i) => { const [x, y] = ringPos(i); return <Rings key={i} x={x} y={y} t={t} at={on[i]} c="#fff" R={110} n={2} />; })}
    {/* the counter: centre → corner chip */}
    <g transform={sc(nx, ny, slamK(t, land, 0.12))} opacity={rp(t, 0, 0.2)}><Big x={nx} y={ny} s={`${v.toFixed(2)}M`} size={ns} c="#fff" /></g>
    {t >= bN1b - 0.05 && <Pop x={lerp(960, 250, mv)} y={lerp(690, pY, mv)} t={t} at={bN1b - 0.05}><Pill x={lerp(960, 250, mv)} y={lerp(690, pY, mv)} s="day trades" size={lerp(44, 28, mv)} /></Pop>}
    {/* nine famous strategies */}
    {t >= bN2 && t < bN3 + 0.5 && <g opacity={1 - gN3}><Big x={960} y={540} s={`${nine}`} size={190} c="#fff" /></g>}
    {t >= bN2 && <Pulse x={960} y={470} t={t} at={bN2} c="#fff" R={240} n={2} />}
    <Pop x={960} y={lerp(640, 310, gN3)} t={t} at={bFam - 0.05}><Pill x={960} y={lerp(640, 310, gN3)} s="9 strategies" size={lerp(40, 34, gN3)} /></Pop>
    {t >= bStrat && t < bN3 && <Rings x={960} y={640} t={t} at={bStrat} c="#fff" R={200} n={2} />}
    {/* a thousand settings */}
    <Grid1000 t={t} x={GX} y={GY} cell={GC} at={bN3} d={1.0} hi={HI} hiAt={bTop2} hiC={POS} dim={0.7 * rp(t, bTop2, 0.5)} e={rp(t, bN3, 0.3)} />
    {t >= bN3 && <Rings x={960} y={490} t={t} at={bN3} c="#fff" R={300} n={3} />}
    <Pop x={960} y={680} t={t} at={bThou - 0.05}><Pill x={960} y={680} s="1,000 settings" size={38} /></Pop>
    {t >= bSet && <Pulse x={960} y={490} t={t} at={bSet} c={W(0.6)} R={200} n={2} />}
    {/* one came out on top */}
    <Converge t={t} x={ox} y={oy} end={bTop} d={1.6} c="#fff" R={300} />
    {beam !== null && <g opacity={1 - rp(t, bTop2, 0.4)}>
      <line x1={960 + Math.cos(beam) * 120} y1={470 + Math.sin(beam) * 120} x2={960 + Math.cos(beam) * 440} y2={470 + Math.sin(beam) * 440} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <line x1={960 + Math.cos(beam) * 120} y1={470 + Math.sin(beam) * 120} x2={960 + Math.cos(beam) * 440} y2={470 + Math.sin(beam) * 440} stroke="#fff" strokeOpacity={0.15} strokeWidth={22} strokeLinecap="round" />
      <circle cx={960 + Math.cos(beam) * 330} cy={470 + Math.sin(beam) * 330} r={70} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
    </g>}
    {t >= bCame && t < bTop2 && <Pulse x={960} y={470} t={t} at={bCame} c="#fff" R={360} n={2} />}
    {won && <><Halo x={ox} y={oy} t={t} at={bTop2} c={POS} r0={70} R={160} /><Rays x={ox} y={oy} t={t} at={bTop2} c={POS} n={18} r0={80} r1={170} /><Rings x={ox} y={oy} t={t} at={bTop2} c={POS} R={320} n={3} /></>}
    <Link x1={hiXY[0]} y1={hiXY[1]} x2={ox + 40} y2={oy + 40} t={t} at={bTop2 + 0.1} d={0.4} c={POS} bend={-0.25} />
    <Pop x={ox} y={102} t={t} at={bTopW - 0.05}><Pill x={ox} y={102 + drift(t, 1, 3)} s="on top" size={40} bg={POS} /></Pop>
  </Svg>;
};

/** The struck "AI" chip (white strike, never coral). */
const AIChip: React.FC<{ t: number; x: number; y: number; k: number; at: number; hit: number; o?: number }> = ({ t, x, y, k, at, hit, o = 1 }) => {
  const s = back(t, at, 0.4); if (s <= 0) return null; const sh = t >= hit ? Math.sin((t - hit) * 70) * 14 * (1 - rp(t, hit, 0.45)) : 0; const st = rp(t, hit, 0.3);
  return <g opacity={o} transform={`translate(${x + sh},${y}) scale(${s * k})`}>
    {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + t * 0.6; const r = 210 + 14 * Math.sin(t * 2 + i); return <g key={i} opacity={0.6 * (1 - 0.7 * st)}>
      <line x1={Math.cos(a) * 130} y1={Math.sin(a) * 130} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="3 5" />
      <circle cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={7} fill="none" stroke="#fff" strokeWidth={2} /></g>; })}
    {[-1, 1].flatMap((sd) => [-60, -20, 20, 60].map((p) => <g key={`${sd}${p}`}>
      <line x1={sd * 110} x2={sd * 140} y1={p} y2={p} stroke={W(0.7)} strokeWidth={3} /><line y1={sd * 110} y2={sd * 140} x1={p} x2={p} stroke={W(0.7)} strokeWidth={3} /></g>))}
    <rect x={-110} y={-110} width={220} height={220} rx={26} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={3} />
    <rect x={-84} y={-84} width={168} height={168} rx={14} fill="none" stroke={W(0.3)} strokeWidth={1.4} />
    <text y={40} textAnchor="middle" fill={st > 0.5 ? W(0.55) : "#fff"} fontFamily={display} fontSize={116} fontWeight={300}>AI</text>
    <Strike x={0} y={0} w={300} t={t} at={hit} c="#fff" />
  </g>;
};

// ── ai → usd · RECORD_SCRATCH: the AI chip pops then is struck (white) and shakes · rect LASER_ZAP + SNAP: OrbBox (cool) draws, a laser scans, snap flash
// · ten: clock ring sweeps 9:30 → 10:00 and links to the 10:00 tick, "10:00 a.m." pill · riser into usd (mint rings converge on the money spot).
// b = [AI(word), rect, rectangle, ten(cue), ten(word), a.m., usd]
export const Cold2: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bAI, bRect, bRectW, bTen, bTenW, bAm, bUsd] = b; const [ox, oy] = ringPos(ORB); const go = rp(t, bRect - 0.1, 0.5, EIO);
  const lz = rp(t, bRect, 0.55, EIO); const sw = rp(t, bTen, bTenW - bTen + 0.3, EIO);
  const BX = 260, BY = 300, BW = 1400, BH = 300; const X1 = BX + BW / 13;
  return <Svg>
    <TickRing x={960} y={470} r={460} t={t} n={60} major={5} c={W(0.14)} spin={3} e={1} />
    <g opacity={1 - rp(t, 0, 0.6) * 0.75 - 0.25 * go}><Arena9 t={t + 10} names={NAMES} cool on={NAMES.map(() => 0)} win={ORB} winAt={0} focus={ORB} /></g>
    <Chip x={250} y={118} s={`${SRC.arena.trades.toFixed(2)}M`} lab="day trades" size={76} o={1 - 0.6 * go} />
    {/* the mint ring of the winner flies into the box */}
    {go < 1 && <circle cx={lerp(ox, BX + (X1 - BX) / 2, go)} cy={lerp(oy, BY + BH / 2, go)} r={lerp(56, 40, go)} fill="none" stroke={POS} strokeWidth={3} opacity={1 - go * 0.6} />}
    <AIChip t={t} x={lerp(960, 1700, go)} y={lerp(470, 170, go)} k={lerp(1, 0.42, go)} at={0} hit={bAI} o={1 - 0.55 * go} />
    {t >= bAI && t < bRect && <Pulse x={960} y={470} t={t} at={bAI} c="#fff" R={320} n={2} />}
    {/* the rectangle */}
    <OrbBox t={t} x={BX} y={BY} w={BW} h={BH} at={bRect} ext={bRectW + 0.15} cool />
    {lz > 0 && lz < 1 && <g><line x1={lerp(BX, BX + BW, lz)} x2={lerp(BX, BX + BW, lz)} y1={BY - 20} y2={BY + BH + 20} stroke={POS} strokeWidth={3} />
      <line x1={lerp(BX, BX + BW, lz)} x2={lerp(BX, BX + BW, lz)} y1={BY - 20} y2={BY + BH + 20} stroke={POS} strokeOpacity={0.18} strokeWidth={26} /></g>}
    {t >= bRect + 0.35 && <><Rings x={(BX + X1) / 2} y={BY + BH / 2} t={t} at={bRect + 0.35} c="#fff" R={260} n={3} /><Rays x={(BX + X1) / 2} y={BY + BH / 2} t={t} at={bRect + 0.35} c="#fff" n={16} r0={90} r1={160} /></>}
    {t >= bRectW && <Pulse x={(BX + X1) / 2} y={BY + BH / 2} t={t} at={bRectW} c={POS} R={200} n={2} />}
    {/* drawn at ten a.m. */}
    <Pop x={600} y={170} t={t} at={bTen - 0.05}><ClockRing t={t} x={600} y={170} r={76} h={9 + sw * 0.5} m={30 + 30 * sw} c="#fff" e={rp(t, bTen - 0.05, 0.4)} /></Pop>
    <Link x1={600} y1={250} x2={X1} y2={BY + BH - 16} t={t} at={bTen + 0.15} d={0.4} c="#fff" bend={-0.15} />
    {t >= bTenW && <Rings x={X1} y={BY + BH} t={t} at={bTenW} c="#fff" R={140} n={2} />}
    <Pop x={850} y={170} t={t} at={bAm - 0.1}><Pill x={850} y={170 + drift(t, 2, 3)} s="10:00 a.m." size={46} /></Pop>
    <Converge t={t} x={960} y={760} end={bUsd} d={1.0} c={POS} R={420} />
  </Svg>;
};

// ── usd → o1 · ROLL 2.2 s "+$96,825" (mint 170 px) → CASH (halo + rays, slam) · nq WHOOSH + SHUTTER: nasdaq logo + "1 contract" (flash)
// · unseen WHOOSH_TICK: SplitYears draws · unseen2 REVEAL: the GOLD "never seen" half lights, a link from the money into it.
// b = [thousand, usd2, nq, one, contract, unseen, two, unseen2, never]   (logo is rendered by the act as a sibling)
export const Cold3: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bThou, bUsd2, bNq, bOne, bCon, bUns, bTwo, bUns2, bNever] = b; const land = 2.2; const m = rp(t, 0, 0.7, EIO); const u = rp(t, bUns - 0.1, 0.6, EIO);
  const BX = lerp(260, 360, m), BY = lerp(300, 80, m), BW = lerp(1400, 1200, m), BH = lerp(300, 150, m);
  const MY = lerp(560, 440, u), MS = lerp(170, 132, u); const RY = lerp(640, 560, u); const flash = t >= bNq + 0.15 ? 1 - rp(t, bNq + 0.15, 0.35) : 0;
  const ax = BX + (2.6 / 13) * BW, ay = BY + BH * 0.32 - BH * 0.28;
  return <Svg>
    <TickRing x={960} y={MY - 50} r={lerp(330, 280, u)} t={t} n={120} major={10} c={W(0.2)} spin={-4} e={1} />
    <Stream t={t} x={960} y={MY - 50} o={0.5 * (1 - rp(t, land, 0.8))} />
    <OrbBox t={t} x={BX} y={BY} w={BW} h={BH} at={-5} ext={-5} brk={0.15} cool />
    <Link x1={ax} y1={ay} x2={700} y2={MY - MS * 0.95} t={t} at={0.45} d={0.45} c={POS} bend={0.1} />
    <g transform={sc(960, MY - 50, slamK(t, land, 0.1))}><MoneyCount t={t} x={960} y={MY} v={SRC.orb.total} at={0} d={land} size={MS} c={POS} /></g>
    {t >= land && <><Halo x={960} y={MY - 50} t={t} at={land} c={POS} r0={330} R={200} /><Rays x={960} y={MY - 50} t={t} at={land} c={POS} n={26} r0={330} r1={180} /></>}
    {t >= bThou && t < land && <Pulse x={960} y={MY - 50} t={t} at={bThou} c={POS} R={300} n={2} />}
    {t >= bUsd2 && t < land && <Rings x={960} y={MY - 50} t={t} at={bUsd2} c="#fff" R={360} n={2} />}
    {/* one Nasdaq contract (logo = sibling) */}
    <Pop x={1180} y={RY} t={t} at={bOne - 0.05}><Pill x={1180} y={RY + drift(t, 2, 2)} s="1 contract" size={42} /></Pop>
    {flash > 0 && <rect x={620} y={RY - 60} width={760} height={120} rx={24} fill="#fff" opacity={0.5 * flash} />}
    {t >= bNq && <rect x={620} y={RY - 60} width={760} height={120} rx={24} fill="none" stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="4 8" opacity={rp(t, bNq, 0.3) * (1 - 0.6 * u)} />}
    {t >= bCon && <Rings x={1180} y={RY} t={t} at={bCon} c="#fff" R={180} n={2} />}
    {/* two years it had never seen */}
    <SplitYears t={t} x={360} y={720} w={1200} at={bUns} l={bUns + 0.25} r={bUns2} e={rp(t, bUns - 0.05, 0.3)} />
    {t >= bUns2 && <><Rays x={360 + 1200 * 5.5 / 7} y={720} t={t} at={bUns2} c={GOLD} n={18} r0={120} r1={160} /><Rings x={360 + 1200 * 5.5 / 7} y={720} t={t} at={bUns2} c={GOLD} R={300} n={3} /></>}
    <Link x1={1290} y1={MY - 60} x2={1440} y2={676} t={t} at={bUns2 + 0.1} d={0.45} c={GOLD} bend={-0.25} />
    {t >= bNever && <Pulse x={360 + 1200 * 5.5 / 7} y={720} t={t} at={bNever} c={GOLD} R={260} n={2} />}
  </Svg>;
};

// ── o1 → loop · Promises4 (pill_up / cash / switch+confirm / switch+ding) + live extras: links pass a packet 1→2→3→4, a tick ring rides the focused promise,
// o2 "+$34,240" counts and lands (cash), o3 "more profit" / "fewer trades" pills toggle on, o4 "plug and play" pill + ding rings.
// b = [exact, rules, o2, thirty-four, day, o3, more, o3b, fewer, o4, plug, option]
export const Cold4: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bExact, bRules, bO2, b34, bDay, bO3, bMore, bO3b, bFew, bO4, bPlug, bOpt] = b; const xs = [330, 750, 1170, 1590];
  const f = t < bO2 ? 0 : t < bO3 ? 1 : t < bO4 ? 2 : 3; const starts = [0, bO2, bO3, bO4]; const fx = lerp(xs[Math.max(0, f - 1)], xs[f], rp(t, starts[f] - 0.05, 0.4, EIO));
  return <Svg>
    <TickRing x={fx} y={470} r={150} t={t} n={90} major={9} c={W(0.45)} spin={8} e={rp(t, 0, 0.6)} />
    <TickRing x={fx} y={470} r={172} t={t} n={45} major={5} c={W(0.18)} spin={-5} e={rp(t, 0.1, 0.6)} />
    {[0, 1, 2].map((i) => <Link key={i} x1={xs[i] + 132} y1={470} x2={xs[i + 1] - 132} y2={470} t={t} at={starts[i + 1] - 0.1} d={0.3} c={i + 1 <= f ? POS : W(0.5)} />)}
    {starts.map((s, i) => t >= s ? <Rings key={i} x={xs[i]} y={470} t={t} at={s} c={i === 1 ? POS : "#fff"} R={220} n={2} /> : null)}
    {/* 1 · the exact rules */}
    <Pop x={330} y={780} t={t} at={bRules - 0.05}><Pill x={330} y={780 + drift(t, 0, 3)} s="every rule" size={36} /></Pop>
    {t >= bExact && t < bO2 && <Pulse x={330} y={470} t={t} at={bExact} c="#fff" R={200} n={2} />}
    {/* 2 · the $34,240 day */}
    <g transform={sc(750, 790, slamK(t, b34 + 0.9, 0.1))}><MoneyCount t={t} x={750} y={810} v={SRC.orb.apr9} at={b34} d={0.9} size={68} c={POS} /></g>
    {t >= b34 + 0.9 && <Halo x={750} y={786} t={t} at={b34 + 0.9} c={POS} r0={150} R={120} />}
    <Pop x={750} y={872} t={t} at={bDay - 0.05}><Pill x={750} y={872} s="1 day" size={30} /></Pop>
    {/* 3 · two tweaks */}
    <Pop x={1170} y={760} t={t} at={bMore - 0.1}><Pill x={1170} y={760 + drift(t, 1, 3)} s="more profit" size={34} bg={POS} /></Pop>
    <Pop x={1170} y={840} t={t} at={bFew - 0.1}><Pill x={1170} y={840 + drift(t, 2, 3)} s="fewer trades" size={34} /></Pop>
    {t >= bO3 + 0.12 && <Rings x={1170} y={470} t={t} at={bO3 + 0.12} c={POS} R={160} n={2} />}
    {t >= bO3b && <Pulse x={1170} y={470} t={t} at={bO3b} c="#fff" R={200} n={2} />}
    {/* 4 · plug and play */}
    <Pop x={1590} y={780} t={t} at={bPlug - 0.05}><Pill x={1590} y={780 + drift(t, 3, 3)} s="plug and play" size={36} bg={POS} /></Pop>
    {t >= bO4 + 0.1 && <><Rings x={1590} y={470} t={t} at={bO4 + 0.1} c={POS} R={240} n={3} /><Rays x={1590} y={470} t={t} at={bO4 + 0.1} c={POS} n={14} r0={140} r1={110} /></>}
    {t >= bOpt && <Pulse x={1590} y={470} t={t} at={bOpt} c={POS} R={220} n={2} />}
  </Svg>;
};

// ── loop → end · TENSION heartbeats around a small rectangle (OrbBox cool, no labels) inside the faint arena orbit (9 dots, one mint) · loop2 TRANSITION: "?" lands over it.
// b = [how, rectangle, loop2, that]
export const Cold5: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bHow, bRectW, bLoop2, bThat] = b; const q = rp(t, bLoop2, 0.5, EIO);
  return <Svg>
    <circle cx={960} cy={470} r={420} fill="none" stroke={W(0.16)} strokeWidth={1.2} strokeDasharray="2 8" transform={`rotate(${t * 6} 960 470)`} />
    {NAMES.map((_, i) => { const a = -Math.PI / 2 + (i / 9) * Math.PI * 2 + t * 0.12; const s = back(t, 0.05 + i * 0.05, 0.35); return <circle key={i} cx={960 + Math.cos(a) * 420} cy={470 + Math.sin(a) * 420} r={(i === ORB ? 14 : 9) * s} fill={i === ORB ? POS : W(0.6)} />; })}
    <TickRing x={960} y={470} r={340} t={t} n={120} major={10} c={W(0.2)} spin={-6} e={rp(t, 0, 0.6)} />
    <g opacity={1 - 0.7 * q}><OrbBox t={t} x={560} y={340} w={800} h={240} at={0} ext={0.35} brk={bRectW} lab={false} cool /></g>
    {[0, bHow, bRectW].map((s, i) => t >= s ? <Rings key={i} x={622} y={460} t={t} at={s} c={i === 2 ? POS : "#fff"} R={300} n={2} /> : null)}
    <Pop x={960} y={800} t={t} at={0.15}><Pill x={960} y={800 + drift(t, 1, 3)} s={`+$${SRC.orb.total.toLocaleString("en-US")}`} size={40} bg={POS} /></Pop>
    {t >= bLoop2 - 0.05 && <QMark t={t} x={960} y={450} size={400} at={bLoop2 - 0.05} fs={false} />}
    {t >= bThat && <Pulse x={960} y={450} t={t} at={bThat} c={C.peach} R={380} n={2} />}
  </Svg>;
};
