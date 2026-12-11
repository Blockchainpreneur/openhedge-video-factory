// HFT v1 · 10_finale — the answer: never speed (struck), DISTANCE. CALLBACK in one continuous spec: the cold open's HK→Tokyo LagArc "2,879 km"
// redraws, "19 ms" of fibre between two building outlines, the buildings move together (collapse 0→1), the mint window closes, the money (coin dots)
// flows to the merged building. Seal stamped twice: "HFT ≠ strategy" (≠ drawn as geometry: Geist lacks the glyph) then "HFT = real estate".
// Four stat rings: 2 bps · 5 ms · 92–500 ms · 8–10 bps. The keepable test (1-s stopwatch, server rack "where?"), the laptop ✕, "your idea" window
// = Tokyo's, Promises4 with checks. Every printed number comes from SRC or the narration.
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, TickRing, Pulse, StepPair, LagArc, MsDial, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, TEAL, LILAC, C } from "../motifs";
import { Promises4 } from "../story";
import { GhostArc } from "./09";
import { SRC } from "../data";

const KM = `${SRC.hkTokyoKmFrame.toLocaleString("en-US")} km`;
const shock = (t: number, t0: number, x: number, y: number, r0: number, col: string, span = 260) => t > t0 && [0, 1, 2].map((k) => { const ph = rp(t, t0 + k * 0.1, 0.9, EZ); return ph > 0 && ph < 1 ? <circle key={`${t0}-${k}`} cx={x} cy={y} r={r0 + ph * span} fill="none" stroke={k ? W(0.5) : col} strokeOpacity={0.6 * (1 - ph)} strokeWidth={3 - k * 0.8} /> : null; });
/** thin building outline: tower with window rungs, base at (x, y). */
const Building = ({ x, y, w = 40, h = 200, c = "#fff", e = 1, o = 1 }: { x: number; y: number; w?: number; h?: number; c?: string; e?: number; o?: number }) => <g opacity={o}>
  {dr(`M${x - w / 2},${y} L${x - w / 2},${y - h} L${x + w / 2},${y - h} L${x + w / 2},${y}`, e, c, 2)}
  {Array.from({ length: Math.floor(h / 26) }, (_, k) => <line key={k} x1={x - w / 2 + 7} x2={x + w / 2 - 7} y1={y - 16 - k * 26} y2={y - 16 - k * 26} stroke={c} strokeOpacity={0.45 * c01(e * 1.4 - k / (h / 26))} strokeWidth={1.2} />)}
  {dr(`M${x},${y - h} L${x},${y - h - 26}`, e, c, 1.4)}</g>;
/** thin 2-line laptop outline (screen + base) centred at (x, y). */
export const Laptop = ({ x, y, s = 1, c = "#fff", e = 1, o = 1 }: { x: number; y: number; s?: number; c?: string; e?: number; o?: number }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>{dr("M-150,40 L-150,-150 L150,-150 L150,40 Z", e, c, 2.4)}{dr("M-200,40 L200,40 L224,66 L-224,66 Z", e, c, 2.4)}</g>;
/** drawn "≠" (two bars + slash) centred at (x, y). */
const NotEq = ({ x, y, s = 1, c = "#fff" }: { x: number; y: number; s?: number; c?: string }) => <g transform={`translate(${x},${y}) scale(${s})`} stroke={c} strokeWidth={3.4} strokeLinecap="round">
  <line x1={-16} x2={16} y1={-7} y2={-7} /><line x1={-16} x2={16} y1={7} y2={7} /><line x1={-7} x2={7} y1={18} y2={-18} /></g>;

// ═════════ answer · supports around the "!": the cold open's question comes back — "4 Aug 2026" pill (on "question") and the trade
//   "2.54 → 0.60 bps" (on "start") slide in from the sides.  b = [question, start]
export const Answer10: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const e1 = rp(t, b[0] - 0.1, 0.5, EIO), e2 = rp(t, b[1] - 0.1, 0.5, EIO);
  return <Svg>
    <g opacity={Math.max(e1, 0.5 * rp(t, 0, 0.4))} transform={`translate(${-80 * (1 - e1)},0)`}>
      <TickRing x={330} y={420} r={120} t={t} n={96} major={4} c={W(0.45)} spin={0} e={Math.max(e1, 0.6 * rp(t, 0, 0.6, EIO))} />
      <Pill x={330} y={430} s="4 Aug 2026" size={34} o={e1} />
    </g>
    <g opacity={e2} transform={`translate(${80 * (1 - e2)},0)`}>
      <Lb x={1590} y={380} s={`${SRC.p10Before} → ${SRC.p10After.toFixed(2)}`} size={56} c="#fff" w={400} />
      <Lb x={1590} y={430} s="bps" size={30} c={W(0.7)} />
      {[0, 1].map((k) => { const h = (k ? SRC.p10After : SRC.p10Before) * 40 * e2; return <rect key={k} x={1530 + k * 80} y={600 - h} width={40} height={h} fill={k ? NEG : POS} fillOpacity={0.12} stroke={k ? NEG : POS} strokeWidth={2} />; })}
      <line x1={1500} x2={1680} y1={600} y2={600} stroke={W(0.5)} />
    </g>
    {t >= b[1] && <Rings x={1590} y={500} t={t} at={b[1]} c={C.peach} R={180} n={2} />}
  </Svg>;
};

// ═════════ paying · "speed" — a racing stopwatch + "speed" pill, struck coral on "speed".  b = [paying, speed]
export const Speed10: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const a = -Math.PI / 2 + t * 9; const cx = 700, cy = 440, r = 170;
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 16} t={t} n={100} major={10} c={W(0.4)} spin={0} e={rp(t, 0, 0.6)} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.15)} strokeWidth={1.4} />
    <line x1={cx} y1={cy} x2={cx + Math.cos(a) * (r - 16)} y2={cy + Math.sin(a) * (r - 16)} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={1 - 0.6 * rp(t, b[1], 0.3)} />
    <circle cx={cx} cy={cy} r={5} fill="#fff" />
    <g opacity={rp(t, b[0] - 0.2, 0.35)}><Pill x={1260} y={450} s="speed" size={56} /></g>
    {dr("M880,440 L1130,450", rp(t, b[0] - 0.1, 0.5), W(0.35), 1.4, { strokeDasharray: "3 7" })}
    {/* "that trade": the StepPair window lights at weight on "trade" */}
    <g transform={`translate(0,${30 * (1 - rp(t, b[2] - 0.1, 0.5, EIO))})`}><StepPair x={960} y={760} w={900} h={70} t={t} e={0.3 + 0.7 * rp(t, b[2] - 0.1, 0.6, EIO)} lag={140} labels={false} o={0.3 + 0.25 * rp(t, b[2] - 0.1, 0.4)} /></g>
    {/* the speeds this video measured orbit the stopwatch; they dim with "speed" */}
    {[`${SRC.decay[1][0]} ms`, `${SRC.fastest} ms`].map((s, k) => { const a = -2.4 + k * 1.5 + 0.15 * Math.sin(t * 1.3 + k); const e = rp(t, 0.15 + k * 0.3, 0.5, EIO);
      return <g key={s} opacity={e * (1 - 0.6 * rp(t, b[1], 0.4))} transform={`translate(${cx + Math.cos(a) * (r + 110 * e)},${cy + Math.sin(a) * (r + 110 * e)})`}><Pill x={0} y={0} s={s} size={32} bg={k ? NEG : TEAL} /></g>; })}
    <Strike x0={1120} y0={490} x1={1400} y1={400} e={rp(t, b[1] - 0.05, 0.3)} sw={6} />
    {t >= b[1] && shock(t, b[1], 1260, 450, 60, NEG, 220)}
  </Svg>;
};

// ═════════ dist → close · CALLBACK (one spec): LagArc HK→Tokyo redraws "2,879 km" → "distance" → "19 ms" of fibre → two building outlines
//   → the buildings move together (collapse) → the mint window (StepPair below) closes → coin dots flow to the merged building.
//   b = [distance, nineteen, fiber, buildings, close(cue), moved, together, money, them]
export const Callback10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const ax = 1400, ay = 470, bx = 520, by = 470; const e = rp(t, 0, 0.75, EIO);
  const cb = rp(t, b[5] - 0.15, Math.max(0.5, b[6] - b[5] + 0.45), EIO); const Bx = lerp(bx, ax + 40, cb);
  const bld = rp(t, b[3] - 0.5, 0.7, EIO); const win = rp(t, b[2] - 0.2, 0.8, EIO);
  const ctrlY = ay - (ax - bx) * 0.32 * (1 - cb);
  const money = t >= b[7] - 0.1;
  return <Svg>
    <LagArc t={t} ax={ax} ay={ay} bx={bx} by={by} e={e} bend={0.32} collapse={cb} mid={KM} packet={t >= b[1]} />
    <g opacity={rp(t, b[0] - 0.1, 0.35) * (1 - cb)}><Pill x={960} y={ctrlY - 90} s="distance" bg={NEG} size={40} /></g>
    {t >= b[0] && t < b[0] + 1.2 && <Pulse x={960} y={ctrlY + 60} t={t} at={b[0]} c={NEG} R={300} n={3} />}
    <g opacity={rp(t, b[1] - 0.1, 0.35) * (1 - cb)}><Big x={960} y={ay - 30} s={`${SRC.lagBefore} ms`} size={96} c={NEG} /></g>
    <g opacity={rp(t, b[2] - 0.1, 0.35) * (1 - cb)}><Lb x={960} y={ay + 40} s="fiber" size={32} c={W(0.75)} /></g>
    {/* the two buildings (HK moves with node B) */}
    <Building x={ax} y={ay - 34} w={36} h={220} c={GOLD} e={bld} />
    <Building x={Bx} y={by - 34} w={36} h={180} c="#fff" e={bld} />
    <Lb x={ax} y={ay + 76} s="Tokyo" size={32} c="#fff" o={rp(t, b[3] - 0.3)} />
    <Lb x={bx} y={by + 76} s="Hong Kong" size={32} c="#fff" o={rp(t, b[3] - 0.3) * (1 - cb)} />
    {cb > 0.98 && <><Rings x={ax + 20} y={ay - 120} t={t} at={b[6] + 0.3} c={GOLD} R={260} n={3} /><Pill x={ax + 20} y={ay + 140} s="next door" bg={GOLD} size={30} o={rp(t, b[6] + 0.3)} /></>}
    {/* the window closes with the distance */}
    <g opacity={win * (1 - 0.6 * rp(t, b[8], 0.5))}><StepPair x={900} y={760} w={860} h={80} t={t} e={win} lag={lerp(200, 2, cb)} /></g>
    {/* the money flows to the merged building */}
    {money && Array.from({ length: 14 }, (_, k) => { const ph = c01((t - b[7]) * 0.9 - k * 0.07); if (ph <= 0 || ph >= 1) return null; const u = EIO(ph);
      const x0 = 600 + (k % 7) * 90, y0 = 760; const x = lerp(x0, ax + 20, u), y = lerp(y0, ay - 140, u) - Math.sin(u * Math.PI) * 120;
      return <g key={k} opacity={1 - ph * 0.6}><circle cx={x} cy={y} r={10} fill="none" stroke={POS} strokeWidth={2} /><circle cx={x} cy={y} r={3.5} fill={POS} /></g>; })}
  </Svg>;
};

// ═════════ rule → stamp → stamp2 · a seal slams twice: "HFT ≠ strategy" then "HFT = real estate".  b = [stamp, strategy, stamp2, estate]
export const Seal10: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const shk = (t0: number, a: number) => t > t0 && t < t0 + 0.35 ? Math.sin((t - t0) * 60) * a * (1 - (t - t0) / 0.35) : 0;
  const seal = (x: number, t0: number, col: string, top: React.ReactNode, l2: React.ReactNode, l2at: number, pre: number) => {
    const hit = c01((t - t0) / 0.16); const sc = t < t0 ? 1.3 + 0.02 * Math.sin(t * 4) : lerp(1.3, 1, hit * hit); const op = t < t0 ? 0.5 * rp(t, pre, 0.4) : 1; const y = 450; const sx = x + shk(t0, 7);
    return <g>{shock(t, t0, x, y, 250, col, 240)}
      <g transform={`translate(${sx},${y}) scale(${sc}) translate(${-x},${-y})`} opacity={op}>
        <TickRing x={x} y={y} r={262} t={t} n={96} major={8} c={col} spin={1.5} />
        <circle cx={x} cy={y} r={240} fill="rgba(4,9,13,0.5)" stroke={col} strokeWidth={3} />
        <circle cx={x} cy={y} r={222} fill="none" stroke={col} strokeWidth={1.2} strokeDasharray="2 6" />
        {top}
        <Lb x={x} y={y + 40} s="HFT" size={64} c="#fff" w={400} />
        <g opacity={t < t0 ? 0 : rp(t, l2at - 0.15, 0.35)}>{l2}</g>
      </g></g>; };
  const L = 620, Rx = 1300;
  return <Svg>
    {seal(L, b[0], NEG, <g><circle cx={L} cy={330} r={40} fill="none" stroke={NEG} strokeWidth={2} /><line x1={L} y1={330} x2={L + 24} y2={312} stroke="#fff" strokeWidth={2} /><line x1={L - 8} x2={L + 8} y1={284} y2={284} stroke={NEG} strokeWidth={3} /></g>,
      <g><NotEq x={L - 118} y={540} s={1.25} c={NEG} /><Lb x={L + 30} y={556} s="strategy" size={50} c={NEG} w={400} /></g>, b[1], 0)}
    {seal(Rx, b[2], POS, <g><Building x={Rx - 26} y={370} w={30} h={92} c={POS} /><Building x={Rx + 20} y={370} w={30} h={70} c={POS} /></g>,
      <Lb x={Rx} y={556} s="= real estate" size={50} c={POS} w={400} />, b[3], 0.2)}
    {/* pre-roll supports: "the rule" pill on "rule"; the collapsed callback (one GOLD node = both buildings) ghosted below */}
    <g opacity={rp(t, b[4] - 0.1, 0.35) * (1 - 0.5 * rp(t, b[0], 0.4))} transform={`translate(960,${110 - 14 * (1 - rp(t, b[4] - 0.1, 0.4, EIO))})`}><Pill x={0} y={0} s="the rule" size={36} /></g>
    <g opacity={0.5 * rp(t, 0, 0.4) * (1 - 0.4 * rp(t, b[0], 0.5))}><GhostArc t={t} x={775} y={850} s={0.42} o={1} pair={1} /></g>
  </Svg>;
};

// ═════════ four → c810 · four stat rings land on the spoken numbers: 2 bps · 5 ms · 92–500 ms · 8–10 bps.
//   b = [arithmetic, edge, real, two, lives, five, laptop, ninety-two, late, five2, bad, normal, eight, ten, try]
const XS = [330, 750, 1170, 1590];
export const Cards10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const y = 430, r = 130;
  const ring = (i: number, col: string, lit: number, inner: React.ReactNode, big: string, bigAt: number, sub: string) => { const x = XS[i];
    const sc = t >= bigAt ? 0.88 + 0.12 * slam(t, bigAt) : 1;
    return <g key={i}>
      <TickRing x={x} y={y} r={r + 14} t={t} n={60} major={5} c={lit > 0 ? col : W(0.35)} spin={0} e={rp(t, i * 0.12, 0.7, EIO)} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={lit > 0 ? col : W(0.2)} strokeWidth={lit > 0 ? 2.4 : 1.2} strokeOpacity={lit > 0 ? 0.9 : 1} />
      {lit > 0 && <circle cx={x} cy={y} r={r} fill="none" stroke={col} strokeOpacity={0.15 * lit} strokeWidth={12} />}
      <g opacity={lit}>{inner}</g>
      {/* empty slot until its number is spoken: a dim "?" + an orbiting scan dot (neutral, no value) */}
      {lit < 1 && <g opacity={(1 - lit) * rp(t, 0.1 + i * 0.15, 0.5)}>
        <text x={x} y={y + 30 + 4 * Math.sin(t * 3 + i)} textAnchor="middle" fontFamily="Geist" fontWeight={300} fontSize={96} fill={col} opacity={0.55}>?</text>
        <circle cx={x + Math.cos(t * 2.2 + i * 1.6) * r} cy={y + Math.sin(t * 2.2 + i * 1.6) * r} r={7} fill={col} />
      </g>}
      <g transform={`translate(${x},${y + r + 104}) scale(${sc})`} opacity={rp(t, bigAt - 0.1, 0.25)}><Big x={0} y={0} s={big} size={64} c="#fff" /></g>
      <Lb x={x} y={y + r + 150} s={sub} size={28} c={W(0.7)} o={lit} />
      {t >= bigAt && <Rings x={x} y={y} t={t} at={bigAt} c={col} R={200} n={2} />}
    </g>; };
  // ring 2: the measured decay points 0/5/10 ms as an unlabelled shape
  const dP = SRC.decay.slice(0, 4).map(([ms, v], k) => [XS[1] - 80 + k * 52, y + 50 - v * 40] as const); const dd = rp(t, b[4], 0.9, EIO);
  // ring 3: dial 0 → 500 ms (92 first, then 500)
  const v3 = lerp(0, SRC.fastest, rp(t, b[7] - 0.4, 0.4, EIO)) + (SRC.jumps - SRC.fastest) * rp(t, b[9] - 0.1, 0.5, EIO);
  const lab3 = t >= b[9] ? `${SRC.fastest}–${SRC.jumps} ms` : `${SRC.fastest} ms`; const bigAt3 = b[7];
  const lab4 = t >= b[13] ? `${SRC.inOut[0]}–${SRC.inOut[1]} bps` : `${SRC.inOut[0]} bps`;
  return <Svg>
    <Pill x={960} y={110} s="check the arithmetic" size={30} o={rp(t, b[0] - 0.1) * (1 - rp(t, b[14] - 0.3, 0.3))} />
    {ring(0, POS, rp(t, b[1] - 0.1, 0.4), <g>{t >= b[2] && <path d={`M${XS[0] - 30},${y} L${XS[0] - 8},${y + 24} L${XS[0] + 34},${y - 26}`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${rp(t, b[2], 0.35)} 1`} />}</g>, "2 bps", b[3], "the edge")}
    {ring(1, TEAL, rp(t, b[4] - 0.1, 0.4), <g>{dr(dP.map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" "), dd, TEAL, 2, { strokeDasharray: "5 5" })}
      {dP.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r={5} fill={TEAL} opacity={c01(dd * 4 - k)} />)}
      <line x1={XS[1] - 80} x2={XS[1] + 90} y1={y + 62} y2={y + 62} stroke={W(0.4)} /></g>, `${SRC.decay[1][0]} ms`, b[5], "lifetime")}
    {ring(2, NEG, rp(t, b[6] - 0.1, 0.4), <MsDial x={XS[2]} y={y} r={92} t={t} v={v3} max={SRC.jumps} c={NEG} />, lab3, bigAt3, "my laptop")}
    {ring(3, NEG, rp(t, b[11] - 0.1, 0.4), <g>{[0, 1].map((k) => { const h = (k ? SRC.inOut[1] : SRC.inOut[0]) * 9 * rp(t, b[12] - 0.2 + k * (b[13] - b[12]), 0.5, EIO);
      return <rect key={k} x={XS[3] - 46 + k * 52} y={y + 50 - h} width={40} height={h} fill={NEG} fillOpacity={0.1} stroke={NEG} strokeWidth={2} />; })}
      <line x1={XS[3] - 70} x2={XS[3] + 70} y1={y + 50} y2={y + 50} stroke={W(0.5)} />
      <line x1={XS[3] - 70} x2={XS[3] + 70} y1={y + 50 - 2 * 9} y2={y + 50 - 2 * 9} stroke={POS} strokeDasharray="4 4" strokeWidth={1.6} opacity={rp(t, b[14] - 0.2)} /></g>, lab4, b[12], "fees")}
    {/* "to try": the fee ring outweighs the edge ring */}
    <g opacity={rp(t, b[14] - 0.15, 0.35)}>
      <path d={`M${XS[3]},${y - r - 30} Q${(XS[0] + XS[3]) / 2},${y - r - 170} ${XS[0]},${y - r - 30}`} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="6 8" />
      <Lb x={(XS[0] + XS[3]) / 2} y={y - r - 120} s={`${SRC.inOut[0]}–${SRC.inOut[1]} > 2`} size={46} c={NEG} w={400} />
    </g>
  </Svg>;
};

// ═════════ test → servers · the keepable test: a magnifier ring, a strategy (StepPair) inside it, a 1-s stopwatch sweep, "< 1 s?",
//   "?" then a server-rack outline with a location pin "where?".  b = [test, keep, strategy, faster, second, ask, servers]
export const Servers10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const mx = 470, my = 440, mr = 170; const sx = 960, sy = 440; const sw = rp(t, b[3] - 0.1, Math.max(0.6, b[4] - b[3] + 0.2), EIO);
  const rk = rp(t, b[5] + 0.3, 0.7, EIO); const rx = 1460, ry = 470; const lit = t >= b[6];
  return <Svg>
    <g opacity={rp(t, b[0] - 0.2, 0.4)}>
      <circle cx={mx} cy={my} r={mr} fill="rgba(4,9,13,0.4)" stroke="#fff" strokeWidth={2.4} />
      <circle cx={mx} cy={my} r={mr + 12} fill="none" stroke={W(0.3)} strokeWidth={1} strokeDasharray="2 6" />
      <line x1={mx + mr * 0.72} y1={my + mr * 0.72} x2={mx + mr * 1.15} y2={my + mr * 1.15} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <Pill x={mx} y={my - mr - 50} s="a test" bg={POS} size={30} o={rp(t, b[1] - 0.1)} />
    </g>
    <g opacity={rp(t, b[2] - 0.1, 0.4)}><StepPair x={mx - 40} y={my - 10} w={220} h={90} t={t} e={rp(t, b[2] - 0.1, 0.8, EIO)} lag={40} labels={false} /></g>
    <g opacity={rp(t, b[3] - 0.2, 0.4)}>
      <TickRing x={sx} y={sy} r={112} t={t} n={60} major={5} c={W(0.45)} spin={0} />
      <circle cx={sx} cy={sy} r={98} fill="none" stroke={W(0.15)} />
      {sw > 0 && <Glow d={`M${sx},${sy - 98} A98,98 0 ${sw > 0.5 ? 1 : 0} 1 ${sx + Math.sin(sw * Math.PI * 2 * 0.9999) * 98},${sy - Math.cos(sw * Math.PI * 2 * 0.9999) * 98}`} c={C.peach} sw={3} />}
      <line x1={sx} y1={sy} x2={sx + Math.sin(sw * Math.PI * 2) * 84} y2={sy - Math.cos(sw * Math.PI * 2) * 84} stroke="#fff" strokeWidth={2.2} strokeLinecap="round" />
      <Lb x={sx} y={sy + 190} s="1 s" size={44} c={C.peach} w={400} />
    </g>
    <Pill x={sx} y={sy - 180} s="< 1 s?" size={40} o={rp(t, b[4] - 0.1)} />
    <text x={1220} y={500} textAnchor="middle" fill={C.peach} fontFamily="Geist" fontWeight={300} fontSize={150} opacity={rp(t, b[5] - 0.1, 0.3) * (1 - rk)}>?</text>
    <g opacity={rk}>
      {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={rx - 100} y={ry - 150 + k * 46} width={200} height={34} rx={4} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={1.6} />
        {[0, 1, 2].map((j) => <circle key={j} cx={rx + 56 + j * 14} cy={ry - 133 + k * 46} r={3} fill={lit && (Math.floor(t * 5) + k + j) % 3 ? POS : W(0.25)} />)}
        <line x1={rx - 84} x2={rx + 20} y1={ry - 133 + k * 46} y2={ry - 133 + k * 46} stroke={W(0.3)} /></g>)}
      <line x1={rx - 110} x2={rx + 110} y1={ry + 140} y2={ry + 140} stroke={W(0.5)} />
    </g>
    <g opacity={rp(t, b[6] - 0.1, 0.4)} transform={`translate(${rx},${ry - 230 - 10 * Math.abs(Math.sin(t * 3))})`}>
      <path d="M0,40 C-10,20 -30,6 -30,-14 A30,30 0 1 1 30,-14 C30,6 10,20 0,40 Z" fill="none" stroke={GOLD} strokeWidth={2.4} /><circle cx={0} cy={-14} r={9} fill="none" stroke={GOLD} strokeWidth={2} />
    </g>
    <Pill x={rx} y={ry + 200} s="where?" bg={GOLD} size={32} o={rp(t, b[6])} />
  </Svg>;
};

// ═════════ laptop · "on my laptop" → a coral ✕ → "stop listening".  b = [on, stop, listening]
export const Laptop10: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x = 960, y = 470; const xe = rp(t, b[1] - 0.1, 0.4, EIO);
  return <Svg>
    <g opacity={0.35} transform={`translate(${-30 * rp(t, 0, 1.2, EIO)},0)`}>{Array.from({ length: 6 }, (_, k) => <rect key={k} x={260} y={300 + k * 40} width={160} height={28} rx={4} fill="none" stroke="#fff" strokeWidth={1.4} />)}
      <Lb x={340} y={600} s="servers" size={28} c="#fff" /></g>
    <g opacity={0.4}><TickRing x={1600} y={420} r={90} t={t} n={60} major={5} c={W(0.6)} spin={0} />
      <line x1={1600} y1={420} x2={1600 + Math.sin(t * 6.28) * 74} y2={420 - Math.cos(t * 6.28) * 74} stroke={C.peach} strokeWidth={2} /><Lb x={1600} y={570} s="1 s" size={30} c={C.peach} /></g>
    {dr(`M440,420 Q700,330 ${x - 160},${y - 60}`, rp(t, 0.2, 0.8, EIO), W(0.35), 1.4, { strokeDasharray: "3 7" })}
    <Laptop x={x} y={y} e={rp(t, 0.05, 0.9, EIO)} o={1 - 0.5 * xe} />
    <Pill x={x} y={y - 230} s="on my laptop" size={34} o={rp(t, b[0])} />
    {xe > 0 && <g>{dr(`M${x - 170},${y - 170} L${x + 170},${y + 90}`, xe, NEG, 6)}{dr(`M${x + 170},${y - 170} L${x - 170},${y + 90}`, rp(t, b[1], 0.4, EIO), NEG, 6)}</g>}
    {t >= b[1] && shock(t, b[1], x, y - 40, 120, NEG, 260)}
    <Pill x={x} y={y + 200} s="stop listening" bg={NEG} size={36} o={rp(t, b[2] - 0.1)} />
  </Svg>;
};

// ═════════ own · your idea that only works in the first few hundred ms: a mint window at the start of a 0 → 1 s axis; "isn't yours" → it turns GOLD (Tokyo's).
//   b = [idea, works, first, milliseconds, isnt, yours]
export const Own10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 300, x1 = 1620, y = 620; const X = (ms: number) => x0 + (ms / 1000) * (x1 - x0);
  const ax = rp(t, 0, 0.7, EIO); const w = rp(t, b[1] - 0.1, Math.max(0.5, b[3] - b[1] + 0.2), EIO); const g = rp(t, b[4] - 0.1, 0.5, EIO);
  const col = g > 0.5 ? GOLD : POS; const wx = X(300) * w + x0 * (1 - w);
  return <Svg>
    {dr(`M${x0},${y} L${x1 + 30},${y}`, ax, W(0.5), 1.5)}
    {Array.from({ length: 11 }, (_, k) => <line key={k} x1={X(k * 100)} x2={X(k * 100)} y1={y} y2={y + (k % 5 === 0 ? 16 : 8)} stroke={W(0.45)} strokeWidth={1.2} opacity={ax} />)}
    <Lb x={x0} y={y + 52} s="0" size={28} c={W(0.6)} o={ax} /><Lb x={x1} y={y + 52} s="1 s" size={28} c={W(0.6)} o={ax} />
    {/* from the first frame: the laptop (yours) by the idea dot, a time cursor sweeping 0 → 1 s, the empty window slot dashed */}
    <g opacity={0.6 * rp(t, 0, 0.4)} transform={`translate(0,${20 * (1 - rp(t, 0, 0.5, EIO))})`}><Laptop x={x0} y={y - 340} s={0.32} e={rp(t, 0, 0.7, EIO)} /></g>
    {(() => { const u = (t * 0.45) % 1; return <g opacity={0.7 * ax}><line x1={X(u * 1000)} x2={X(u * 1000)} y1={y - 14} y2={y + 14} stroke={C.peach} strokeWidth={2.4} /><circle cx={X(u * 1000)} cy={y} r={5} fill={C.peach} /></g>; })()}
    <rect x={x0} y={y - 170} width={X(300) - x0} height={170} fill="none" stroke={W(0.4)} strokeDasharray="4 7" strokeWidth={1.4} opacity={rp(t, 0.1, 0.4) * (1 - w)} />
    <g opacity={rp(t, 0.1, 0.4)}><circle cx={x0} cy={y - 200} r={14} fill={col} /><circle cx={x0} cy={y - 200} r={30} fill="none" stroke={col} strokeOpacity={0.5} />
      <Pill x={x0 + 150} y={y - 280} s="your idea" bg={POS} size={30} o={rp(t, b[0] - 0.1)} /></g>
    {w > 0 && <g>
      <rect x={x0} y={y - 170} width={wx - x0} height={170} fill={col} fillOpacity={0.13} />
      <line x1={wx} x2={wx} y1={y - 190} y2={y} stroke={col} strokeDasharray="3 6" strokeWidth={1.6} />
      <path d={`M${x0},${y - 200} C${x0 + 80},${y - 200} ${wx - 60},${y - 20} ${X(1000)},${y - 10}`} fill="none" stroke={col} strokeWidth={2.4} opacity={w} />
    </g>}
    <g opacity={rp(t, b[2] - 0.1, 0.4)}>{dr(`M${x0},${y + 90} L${x0},${y + 104} L${X(300)},${y + 104} L${X(300)},${y + 90}`, rp(t, b[2] - 0.1, 0.6), col, 2.4)}
      <Lb x={(x0 + X(300)) / 2} y={y + 150} s="first few hundred ms" size={32} c={col} w={400} /></g>
    <g opacity={(0.45 + 0.55 * g) * rp(t, 0, 0.4)}>{[26, 14].map((r, k) => <circle key={r} cx={1560} cy={240} r={r} fill={k ? GOLD : "none"} fillOpacity={k ? 0.25 : 0} stroke={GOLD} strokeWidth={k ? 2.4 : 1.4} />)}
      <Lb x={1560} y={310} s="Tokyo" size={30} c={GOLD} /></g>
    {g > 0 && <>{dr(`M1540,260 Q1000,250 ${(x0 + X(300)) / 2},${y - 120}`, g, GOLD, 2, { strokeDasharray: "6 6" })}<Pulse x={1560} y={240} t={t} at={b[4]} c={GOLD} R={160} n={2} /></>}
    <Pill x={X(650)} y={y - 280} s="Tokyo's" bg={GOLD} size={34} o={g} />
    <Strike x0={x0 + 40} y0={y - 270} x1={x0 + 270} y1={y - 290} e={rp(t, b[5] - 0.1, 0.3)} sw={5} />
  </Svg>;
};

// ═════════ tokyo · someone in Tokyo traded it before your laptop heard: GOLD node fires, the packet travels, the laptop lights late.
//   b = [tokyo, traded, before, laptop, heard]
export const Tokyo10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const tx = 480, ty = 430, lx = 1430, ly = 470; const pk = rp(t, b[1], Math.max(0.6, b[4] - b[1]), EIO);
  const d = `M${tx},${ty} Q960,180 ${lx},${ly - 120}`; const q = (u: number) => [(1 - u) * (1 - u) * tx + 2 * (1 - u) * u * 960 + u * u * lx, (1 - u) * (1 - u) * ty + 2 * (1 - u) * u * 180 + u * u * (ly - 120)];
  const [px, py] = q(pk); const heard = t >= b[4];
  return <Svg>
    {dr(d, rp(t, 0, 0.6, EIO), W(0.35), 1.4, { strokeDasharray: "3 8" })}
    {[26, 14].map((r, k) => <circle key={r} cx={tx} cy={ty} r={r} fill={k ? GOLD : "none"} fillOpacity={k ? 0.25 : 0} stroke={GOLD} strokeWidth={k ? 2.4 : 1.4} opacity={rp(t, 0, 0.4)} />)}
    <Lb x={tx} y={ty + 76} s="Tokyo" size={34} c={GOLD} o={rp(t, b[0] - 0.1)} />
    {t >= b[1] && <><Rings x={tx} y={ty} t={t} at={b[1]} c={GOLD} R={260} n={3} /><Rays x={tx} y={ty} t={t} at={b[1]} c={GOLD} n={16} r0={34} r1={120} /></>}
    <Pill x={tx} y={ty - 90} s="traded" bg={GOLD} size={30} o={rp(t, b[1])} />
    {pk > 0 && pk < 1 && <g><circle cx={px} cy={py} r={14} fill={GOLD} fillOpacity={0.2} /><circle cx={px} cy={py} r={6} fill="#fff" /></g>}
    <Laptop x={lx} y={ly} s={0.6} e={0.35 + 0.65 * rp(t, 0, 0.7, EIO)} o={heard ? 1 : 0.5} />
    {heard && <><circle cx={lx} cy={ly - 50} r={12} fill="#fff" /><Pulse x={lx} y={ly - 50} t={t} at={b[4]} c="#fff" R={180} n={2} /></>}
    <Lb x={lx} y={ly + 110} s="your laptop" size={30} c="#fff" o={rp(t, b[3] - 0.2)} />
    {/* timeline: traded (GOLD) → heard (white), coral gap */}
    {/* the timeline's axis is there from the start, with a 1-s tick comb */}
    <g opacity={rp(t, 0.1, 0.4)}>{dr("M420,760 L1500,760", rp(t, 0.1, 0.7, EIO), W(0.4), 1.4)}
      {Array.from({ length: 11 }, (_, k) => <line key={k} x1={420 + k * 108} x2={420 + k * 108} y1={760} y2={770 + (k % 5 ? 0 : 8)} stroke={W(0.4)} />)}</g>
    <g opacity={rp(t, b[2] - 0.2, 0.4)}>
      <circle cx={600} cy={760} r={8} fill={GOLD} />
      <circle cx={1300} cy={760} r={8} fill={heard ? "#fff" : W(0.3)} />
      {dr("M612,760 L1288,760", rp(t, b[2] - 0.1, Math.max(0.5, b[4] - b[2]), EIO), NEG, 4)}
      <Lb x={950} y={810} s="before" size={30} c={NEG} />
    </g>
  </Svg>;
};

// ═════════ prom · Promises4 with checks on the spoken words; small sourced labels under the first three.
export const Prom10: React.FC<{ t: number; win: [number, number, number, number]; chk: [number, number, number, number] }> = ({ t, win, chk }) => {
  const xs = [330, 750, 1170, 1590], y = 770; const cur = win.filter((w) => t >= w).length - 1;
  return <><Promises4 t={t} on={[0.15, 0.35, 0.55, 0.75]} check={chk} focus={cur >= 0 && cur < 3 ? cur : cur === 3 && t < chk[3] + 0.4 ? 3 : undefined} />
    <Svg>
      {win.map((w, i) => t >= w ? <Rings key={i} x={xs[i]} y={470} t={t} at={w} c={C.peach} R={240} n={3} /> : null)}
      <Lb x={xs[0]} y={y} s={`${SRC.halfGone5ms} in 5 ms`} size={36} c={NEG} w={400} o={rp(t, chk[0] - 0.2, 0.3)} />
      <Lb x={xs[1]} y={y} s={`${SRC.vip9InOut} vs 2.06 bps`} size={34} c={NEG} w={400} o={rp(t, chk[1] - 0.2, 0.3)} />
      <Lb x={xs[2]} y={y} s="the market maker" size={32} c={GOLD} w={400} o={rp(t, chk[2] - 0.2, 0.3)} />
      <Lb x={xs[3]} y={y} s="no code" size={34} c={POS} w={400} o={rp(t, chk[3] - 0.2, 0.3)} />
    </Svg></>;
};
export { shake, LILAC, Glow };
