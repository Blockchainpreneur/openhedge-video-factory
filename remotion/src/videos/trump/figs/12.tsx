// TRUMP v1 · 12_finale — native figures (filter-free). Printed numbers, all from SRC: 1.01× / 0.99× (listen), extreme-move bars 0.8 / 5.6 / 7.1 / 2.6 % + "7–9×" (words),
// heatmap cell intensities (SRC.heat, no values printed) + meter values 1.26 / 1.21 / 1.17 / 1.18 / 1.00, −$571,030 + 7,926 trades (trade), +1.14% vs +0.45% · 5 days · 48 events (taco.d5),
// fading 35 / 18 / 23 / 13 % (taco.fading), Apr 9 9:37 am / 1:18 pm / 3 h 41 min / 90 days (apr9). Dips, feeds, market line = unlabelled schematic glyphs (no values).
import React from "react";
import { Svg, Lb, Big, Pill, TickRing, W, rp, lerp, c01, EIO, GOLD, Pulse, Link, POS, NEG, C, display, dr, path, money, pct, XMeter, PostCard, MinuteRing } from "../motifs";
import { QMark, Promises4 } from "../story";
import { SRC } from "../data";
import { Halo, back } from "../../knew/figs/01";
import { PromiseHit } from "../../gpt7/figs/01";
import { shake } from "../../exits1/figs/01";

/** springs children in with overshoot around (x,y); o multiplies opacity. */
const Pop: React.FC<{ x: number; y: number; t: number; at: number; d?: number; o?: number; children: React.ReactNode }> = ({ x, y, t, at, d = 0.45, o = 1, children }) => {
  const s = back(t, at, d); if (s <= 0.001 || o <= 0.001) return null;
  return <g opacity={c01((t - at) / 0.12) * o} transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>{children}</g>;
};
const PPill: React.FC<{ x: number; y: number; s: string; t: number; at: number; bg?: string; size?: number; o?: number }> = ({ x, y, s, t, at, bg, size, o = 1 }) =>
  <Pop x={x} y={y} t={t} at={at} o={o}><Pill x={x} y={y} s={s} bg={bg} size={size} /></Pop>;
/** neutral dashed cells (no values), brighter than motifs Slots for legibility; pop = each cell springs in. */
const Cells: React.FC<{ t: number; n: number; cols: number; x: number; y: number; cell: number; gap: number; e: number; pop?: boolean }> = ({ t, n, cols, x, y, cell, gap, e, pop }) => {
  const shown = Math.ceil(c01(e) * n);
  return <g>{Array.from({ length: shown }, (_, i) => { const cx = x + (i % cols) * (cell + gap), cy = y + Math.floor(i / cols) * (cell + gap); const k = pop ? Math.min(1, (c01(e) * n - i) / 3) : 1;
    return <circle key={i} cx={cx} cy={cy} r={(cell / 2) * Math.max(0.2, k)} fill="none" stroke={W(0.55 + 0.25 * Math.sin(t * 2 + i * 0.37))} strokeWidth={1.8} strokeDasharray="3 3" />; })}</g>;
};
const slamK = (t: number, at: number, a = 0.35) => (t < at ? 1 : 1 + a * Math.pow(1 - rp(t, at, 0.35, EIO), 2));
const Chk: React.FC<{ x: number; y: number; t: number; at: number; r?: number }> = ({ x, y, t, at, r = 18 }) => { const s = back(t, at, 0.4); return s <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s})`}><circle r={r} fill={POS} /><path d={`M${-r * 0.45},0 L${-r * 0.1},${r * 0.35} L${r * 0.5},${-r * 0.35}`} fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>; };

// ═════════ answer · "?" → "!" (big_reveal + ding at 0.08), "numbers" (mint % ring) vs "noise" (coral jitter wave, struck). b = [numbers, not, noise]
export const Answer12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const qx = 960, qy = 400; const nz = rp(t, b[1] - 0.3, 0.4); const dimN = 1 - 0.6 * rp(t, b[2] + 0.3, 0.4);
  const wave = Array.from({ length: 90 }, (_, i) => { const u = i / 89; const x = 1250 + u * 440; const a = 38 * Math.sin(u * 41 + t * 9) * Math.sin(u * 7 + t * 2.3) + 14 * Math.sin(u * 97 - t * 13);
    return [x, 470 + a * Math.sin(u * Math.PI)] as [number, number]; });
  return <Svg>
    <TickRing x={qx} y={qy} r={250} t={t} n={96} major={8} c={W(0.35)} spin={-6} e={rp(t, 0, 0.5)} />
    <QMark t={t} x={qx} y={qy} size={300} at={0} bang={0.08} fs={false} />
    <Pulse x={qx} y={qy} t={t} at={0.08} c={POS} R={480} n={3} />
    <Halo x={qx} y={qy} t={t} at={0.08} c={POS} r0={200} R={260} />
    {/* numbers */}
    <Pop x={430} y={470} t={t} at={b[0] - 0.15}>
      <circle cx={430} cy={470} r={128} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.6} />
      <TickRing x={430} y={470} r={146} t={t} n={60} major={5} c={POS} spin={24} o={0.6} />
      <Big x={430} y={515} s="%" size={128} c={POS} />
    </Pop>
    {t >= b[0] && <Pulse x={430} y={470} t={t} at={b[0]} c={POS} R={240} n={2} />}
    <PPill t={t} at={b[0] - 0.1} x={430} y={690} s="numbers" bg={POS} size={42} />
    <Link x1={qx - 190} y1={qy + 40} x2={580} y2={460} t={t} at={b[0]} d={0.4} c={POS} bend={0.12} />
    {/* noise */}
    <g opacity={nz * dimN}>
      <path d={path(wave)} fill="none" stroke={NEG} strokeWidth={2.4} strokeDasharray="6 5" />
      <path d={path(wave)} fill="none" stroke={NEG} strokeOpacity={0.15} strokeWidth={9} />
    </g>
    {t >= b[2] && <line x1={1230} y1={540} x2={lerp(1230, 1710, rp(t, b[2], 0.3, EIO))} y2={lerp(540, 400, rp(t, b[2], 0.3, EIO))} stroke={NEG} strokeWidth={7} strokeLinecap="round" />}
    <PPill t={t} at={b[1] - 0.1} x={1470} y={690} s="noise" size={42} o={dimN} />
  </Svg>;
};

// ═════════ typ · the typical post = silence: two XMeters 1.01× (after a post, mint) ≈ 0.99× (random minute, white). b = [typical, post, moves, exactly, silence]
export const Typical12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const L = SRC.listen; const rOn = rp(t, b[4] - 0.35, 0.4);
  return <Svg>
    <PPill t={t} at={b[0] - 0.1} x={560} y={110} s="typical post" size={36} />
    <XMeter t={t} x={560} y={500} r={205} v={L.post} from={0.5} at={b[2] - 0.35} d={0.8} c={POS} label="after a post" e={rp(t, 0, 0.6)} showVal={t >= b[2] + 0.45} />
    {t >= b[1] && <Pulse x={560} y={500} t={t} at={b[1]} c={POS} R={200} n={2} />}
    <g opacity={lerp(0.28, 1, rOn)}>
      <XMeter t={t} x={1360} y={500} r={205} v={L.random} from={0.5} at={b[4] - 0.15} d={0.8} c="#fff" label="random minute" e={rp(t, 0.2, 0.6)} showVal={t >= b[4] + 0.65} />
    </g>
    <PPill t={t} at={b[4] - 0.15} x={1360} y={110} s="silence" size={36} />
    <Link x1={790} y1={380} x2={1130} y2={380} t={t} at={b[3]} d={0.45} c={W(0.75)} bend={-0.18} />
    <Pop x={960} y={500} t={t} at={b[3] - 0.05}><Big x={960} y={545} s="≈" size={150} /></Pop>
    <PPill t={t} at={b[3]} x={960} y={810} s="exactly as much" size={36} />
  </Svg>;
};

// ═════════ kw · Tariffs / China / Fed (pill_up on Tariffs at 0) → yes → extreme-move bars TO SCALE (SRC.words.extreme) → "7–9×". b = [china, fed, yes, extreme, seven, nine, often]
export const Words12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = SRC.words.extreme; const xs = [330, 560, 790, 1020]; const base = 760; const sc = 400 / 7.1;
  const mv = rp(t, b[3] - 0.25, 0.6, EIO); const chipAt = [b[3], 0, b[0], b[1]];
  return <Svg>
    <line x1={230} x2={lerp(230, 1120, rp(t, b[3] - 0.2, 0.6, EIO))} y1={base} y2={base} stroke={W(0.5)} strokeWidth={1.6} />
    {X.map((r, i) => { const h = r.v * sc * rp(t, b[3] + i * 0.12, 0.6, EIO); const dim = r.k === "Fed" ? 0.45 : r.k === "Random" ? 0.7 : 1; const col = r.k === "Random" ? "#fff" : POS;
      const cy = lerp(430, 812, mv); const sz = Math.round(lerp(40, 30, mv));
      return <g key={r.k}>
        {h > 0 && <g opacity={dim}><rect x={xs[i] - 55} y={base - h} width={110} height={h} rx={6} fill={col} fillOpacity={0.22} stroke={col} strokeWidth={2.2} />
          <Lb x={xs[i]} y={base - h - 18} s={pct(r.v)} size={i === 2 ? 48 : 38} c={col} o={rp(t, b[3] + i * 0.12 + 0.4, 0.3)} /></g>}
        {(i > 0 || mv > 0) && <PPill t={t} at={chipAt[i]} x={xs[i]} y={cy} s={r.k} size={sz} o={dim} bg={i === 0 ? W(0.85) : undefined} />}
        {i > 0 && i < 4 && mv < 0.5 && <Chk x={xs[i] + 90} y={430 - 40} t={t} at={b[2] + (i - 1) * 0.08} />}
      </g>; })}
    {t < b[3] && <Pulse x={xs[1]} y={430} t={t} at={0} c={POS} R={160} n={2} />}
    <TickRing x={1480} y={470} r={215} t={t} n={96} major={8} c={W(0.35)} spin={10} e={rp(t, 0.1, 0.8)} />
    <circle cx={1480} cy={470} r={160 + 5 * Math.sin(t * 2.2)} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={1.6} strokeDasharray="3 8" />
    <Pop x={1480} y={470} t={t} at={0.2} o={1 - rp(t, b[4] - 0.3, 0.25)}><Big x={1480} y={520} s="?" size={150} c={C.peach} /></Pop>
    <Link x1={xs[3] + 90} y1={430} x2={1260} y2={470} t={t} at={b[1]} d={0.45} c={W(0.5)} bend={-0.1} />
    <PPill t={t} at={b[2] - 0.1} x={790} y={200} s="yes" bg={POS} size={40} o={1 - rp(t, b[3] - 0.2, 0.3)} />
    <PPill t={t} at={b[3] - 0.1} x={1480} y={250} s="extreme moves" size={36} />
    <Pop x={1480} y={290} t={t} at={b[3]}><Lb x={1480} y={320} s="moves > 10× normal" size={30} c={W(0.6)} /></Pop>
    <Link x1={xs[2] + 70} y1={base - X[2].v * sc} x2={1300} y2={470} t={t} at={b[4] - 0.1} d={0.4} c={POS} bend={-0.15} />
    <g transform={`translate(1480,470) scale(${slamK(t, b[5], 0.18)}) translate(-1480,-470)`}>
      <Pop x={1480} y={470} t={t} at={b[4] - 0.1}><Big x={1480} y={530} s={SRC.words.times} size={170} c={POS} /></Pop></g>
    {t >= b[5] && <Halo x={1480} y={470} t={t} at={b[5]} c={POS} r0={235} R={120} />}
    <PPill t={t} at={b[6] - 0.15} x={1480} y={660} s="as often" bg={POS} size={36} />
  </Svg>;
};

// ═════════ mk / calm · mini heatmap (SRC.heat, intensities only) — stocks, gold, euro, oil light on their words; Treasuries + yen flatline at calm (impact_metal).
//   b = [gold, euro, oil, react, calm, yen, dont, care]
export const Markets12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const H = SRC.heat; const x0 = 500, cw = 120, gp = 10, y0 = 220, rs = 66, ch = 52;
  const litAt = [0, 0.15, 0.3, b[0], b[1], b[2], b[4], b[4]];
  const stages = [{ at: 0.1, v: H.rows[0].v[0], k: "stocks · Nasdaq" }, { at: b[0], v: H.rows[3].v[0], k: "gold" }, { at: b[1], v: H.rows[4].v[1], k: "euro" }, { at: b[2], v: H.rows[5].v[3], k: "oil" }, { at: b[4], v: 1.0, k: "Treasuries · yen" }];
  const cur = stages.filter((s) => t >= s.at - 0.15).length - 1; const st = stages[Math.max(0, cur)]; const prev = stages[Math.max(0, cur - 1)];
  const calm = t >= b[4]; const mx = 1460, my = 470;
  return <Svg>
    {H.cols.map((c, j) => <Lb key={c} x={x0 + j * (cw + gp) + cw / 2} y={y0 - 22} s={c} size={28} c={W(0.6)} o={rp(t, 0.05 + j * 0.05)} />)}
    {H.rows.map((r, i) => { const lit = rp(t, litAt[i] - 0.1, 0.4); const y = y0 + i * rs; const flat = i >= 6;
      return <g key={r.m} opacity={rp(t, 0.05 + i * 0.04, 0.3)}>
        <Lb x={x0 - 20} y={y + ch / 2 + 10} s={r.m} size={30} a="end" c={lit > 0.5 ? (flat ? "#fff" : POS) : W(0.55)} />
        {r.v.map((v, j) => { const k = c01((v - 1) / 0.4); const x = x0 + j * (cw + gp);
          return <rect key={j} x={x} y={y} width={cw} height={ch} rx={8} fill={flat ? "#fff" : POS} fillOpacity={flat ? 0.04 * lit : (0.06 + 0.78 * k) * lit}
            stroke={lit > 0.5 ? (flat ? W(0.7) : POS) : W(0.25)} strokeOpacity={flat ? 1 : 0.35 + 0.65 * k * lit} strokeWidth={1.4} strokeDasharray={lit > 0.5 ? undefined : "3 5"} />; })}
        {!flat && lit > 0 && lit < 1 && <rect x={x0 + (4 * (cw + gp)) * lit - 30} y={y - 4} width={30} height={ch + 8} rx={6} fill={POS} opacity={0.35 * (1 - lit)} />}
        {flat && calm && dr(`M${x0},${y + ch / 2} L${x0 + 4 * (cw + gp) - gp},${y + ch / 2}`, rp(t, b[4] + (i - 6) * 0.1, 0.4, EIO), "#fff", 3)}
      </g>; })}
    {calm && <Pulse x={x0 + 260} y={y0 + 6.5 * rs + 20} t={t} at={b[4]} c="#fff" R={300} n={3} />}
    <g transform={`translate(${mx},${my}) scale(${slamK(t, b[4], 0.3)}) translate(${-mx},${-my})`}>
      <XMeter t={t} x={mx} y={my} r={200} v={st.v} from={cur > 0 ? prev.v : 0.5} at={st.at} d={0.6} c={calm ? "#fff" : POS} label={st.k} e={rp(t, 0, 0.6)} big={90} showVal={t >= st.at + 0.6} />
    </g>
    {calm && <Pulse x={mx} y={my} t={t} at={b[4]} c="#fff" R={330} n={3} />}
    <Link x1={x0 + 4 * (cw + gp)} y1={y0 + [0, 3, 4, 5, 6][Math.max(0, cur)] * rs + ch / 2 + (calm ? 33 : 0)} x2={mx - 250} y2={my} t={t} at={st.at} d={0.35} c={calm ? W(0.8) : POS} bend={0.1} />
    <PPill t={t} at={b[3] - 0.15} x={mx} y={110} s="react" bg={POS} size={38} o={1 - rp(t, b[4] - 0.1, 0.25)} />
    <PPill t={t} at={b[6] - 0.1} x={mx} y={110} s="don't care" size={38} />
  </Svg>;
};

// ═════════ head · trading the headline (pill_down at 0): the first-minute ring → −$571,030 on all 7,926 trades (neutral slots, no per-trade values).
//   b = [headline, minus, half, million, dollars]
export const Head12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const dy = lerp(-120, 0, rp(t, 0, 0.35, EIO)); const sh = shake(t, b[1], 12); const hx = 1200, hy = 470;
  const scan = ((t * 0.45) % 1);
  return <Svg>
    <g transform={`translate(0,${dy})`} opacity={rp(t, 0, 0.2)}>
      <Pill x={960} y={120} s="trading the headline" size={38} />
      <path d={`M960,${160} L960,${210}`} stroke={NEG} strokeWidth={4} strokeLinecap="round" />
      <path d="M944,196 L960,214 L976,196" fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <MinuteRing t={t} x={430} y={480} r={165} e={rp(t, 0.1, 0.6)} label="first minute" />
    <Link x1={620} y1={460} x2={hx - 330} y2={hy - 30} t={t} at={b[1] - 0.25} d={0.35} c={NEG} bend={-0.12} />
    <g transform={`translate(${sh},0)`}>
      <g transform={`translate(${hx},${hy}) scale(${slamK(t, b[1], 0.4)}) translate(${-hx},${-hy})`}>
        <Pop x={hx} y={hy} t={t} at={b[1] - 0.1}><Big x={hx} y={hy + 50} s={money(SRC.trade.all)} size={150} c={NEG} /></Pop></g>
    </g>
    {t >= b[1] && <Halo x={hx} y={hy} t={t} at={b[1]} c={NEG} r0={260} R={160} />}
    <PPill t={t} at={b[2] - 0.1} x={hx} y={620} s="half a million" bg={NEG} size={36} />
    <Cells n={144} cols={24} x={868} y={700} cell={16} gap={12} e={rp(t, 0.3, 1.4)} t={t} />
    <rect x={854 + scan * 672} y={666} width={4} height={160} fill={NEG} opacity={0.5 * rp(t, 0.5)} />
    <PPill t={t} at={b[3] - 0.1} x={hx} y={870} s={`all ${SRC.trade.allTrades.toLocaleString("en-US")} trades`} size={30} o={0.85} />
  </Svg>;
};

// ═════════ taco / fading · buy the scare (pill_up at 0) → 5 days → paired bars TO SCALE +1.14% vs +0.45% → 48 event slots → (fading) half-year bars 35/18/23/13 %.
//   b = [scare, holding, five, small, real, fortyeight, events, fading, fadingW]
export const Taco12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const D = SRC.taco.d5, F = SRC.taco.fading; const base = 800, sc = 290 / D.taco; const bx = [360, 570];
  const pillY = lerp(220, 140, rp(t, 0, 0.4, EIO));
  const dip: [number, number][] = Array.from({ length: 40 }, (_, i) => { const u = i / 39; return [220 + u * 560, 230 + 120 * Math.sin(Math.min(1, u * 1.6) * Math.PI) * (u < 0.62 ? 1 : 0)] as [number, number]; });
  const dipE = rp(t, 0.05, 0.8, EIO); const out = rp(t, b[7] - 0.15, 0.35, EIO); const fe = (i: number) => rp(t, b[7] + 0.05 + i * 0.08, 0.45, EIO); const fsc = 280 / 35; const fx = [1230, 1360, 1490, 1620];
  return <Svg>
    <g opacity={rp(t, 0, 0.2)}><Pill x={500} y={pillY} s="buy the scare" bg={POS} size={38} /></g>
    <g opacity={1 - 0.5 * out}>
      {dr(path(dip), dipE, W(0.65), 2.4, { strokeDasharray: "7 6" })}
      <Pop x={418} y={350} t={t} at={b[0] - 0.1}><circle cx={418} cy={350} r={13} fill={POS} /></Pop>
      {t >= b[0] && <Pulse x={418} y={350} t={t} at={b[0]} c={POS} R={110} n={2} />}
      {[0, 1, 2, 3, 4].map((i) => <Pop key={i} x={470 + i * 62} y={350} t={t} at={b[2] - 0.1 + i * 0.09}><circle cx={470 + i * 62} cy={350} r={9} fill="none" stroke={POS} strokeWidth={2.4} /></Pop>)}
      <Link x1={430} y1={350} x2={730} y2={350} t={t} at={b[1]} d={0.5} c={POS} dash={false} packet={false} />
      <PPill t={t} at={b[2] - 0.05} x={860} y={350} s="5 days" size={34} />
    </g>
    {/* paired bars to scale */}
    <line x1={250} x2={680} y1={base} y2={base} stroke={W(0.5)} strokeWidth={1.6} opacity={rp(t, b[3] - 0.3)} />
    {[{ v: D.taco, c: POS, k: "after scare" }, { v: D.rnd, c: "#fff", k: "random" }].map((r, i) => { const h = r.v * sc * rp(t, b[3] - 0.2 + i * 0.12, 0.6, EIO);
      return <g key={r.k}>{h > 0 && <><rect x={bx[i] - 60} y={base - h} width={120} height={h} rx={6} fill={r.c} fillOpacity={0.22} stroke={r.c} strokeWidth={2.2} />
        <Lb x={bx[i]} y={base - h - 18} s={pct(r.v, "+", 2)} size={i ? 44 : 64} c={r.c} o={rp(t, b[3] + 0.3 + i * 0.12, 0.3)} />
        <Lb x={bx[i]} y={base + 38} s={r.k} size={28} c={W(0.7)} /></>}</g>; })}
    <PPill t={t} at={b[4] - 0.1} x={880} y={560} s="small · real edge" bg={POS} size={34} />
    {t >= b[4] && <Halo x={bx[0]} y={base - D.taco * sc - 40} t={t} at={b[4]} c={POS} r0={70} R={90} />}
    {/* 48 events */}
    <g opacity={1 - out}>
      <Cells n={SRC.taco.events} cols={8} x={1230} y={240} cell={32} gap={16} e={rp(t, b[5] - 0.15, 0.6)} t={t} pop />
      <PPill t={t} at={b[6] - 0.15} x={1398} y={560} s={`${SRC.taco.events} events`} size={38} />
      {t >= b[6] && <Pulse x={1398} y={360} t={t} at={b[6]} c="#fff" R={260} n={2} />}
      <Link x1={660} y1={base - D.taco * sc} x2={1180} y2={360} t={t} at={b[5]} d={0.45} c={W(0.6)} bend={0.12} />
    </g>
    {/* fading — hand-off from the event slots */}
    {out > 0 && <g>
      <line x1={1160} x2={1690} y1={base} y2={base} stroke={W(0.5)} strokeWidth={1.6} opacity={out} />
      {F.map((r, i) => { const h = r.v * fsc * fe(i); return <g key={r.k}>
        <rect x={fx[i] - 40} y={base - h} width={80} height={h} rx={6} fill={NEG} fillOpacity={0.2} stroke={i ? W(0.8) : POS} strokeWidth={2} />
        <Lb x={fx[i]} y={base - h - 14} s={pct(r.v)} size={34} c="#fff" o={fe(i)} />
        <Lb x={fx[i]} y={base + 36} s={r.k} size={28} c={W(0.65)} o={fe(i)} /></g>; })}
      {dr(path(F.map((r, i) => [fx[i], base - r.v * fsc - 60] as [number, number])), rp(t, b[7] + 0.4, 0.6, EIO), NEG, 3, { strokeDasharray: "8 6" })}
      <PPill t={t} at={b[8] - 0.1} x={1425} y={330} s="fading" bg={NEG} size={42} />
    </g>}
  </Svg>;
};

// ═════════ call … ninety · the April 9 callback: rewind (whoosh_reverse at 0) → the 9:37 am card types "BUY" → "BUY" struck → 1:18 pm card slams (impact_heavy) → "90 days".
//   b = [april, ninth, buy, great, buyW, money, word, buyW2, ninety, number, ninetyW, days]
export const Callback12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const A = SRC.apr9; const c1 = lerp(1500, 560, rp(t, 0, 0.7, EIO)); const dim1 = 1 - 0.5 * rp(t, b[6], 0.5);
  const rw = 1 - Math.exp(-2.5 * t); const ty = rp(t, b[2] + 0.05, 1.3); const k2 = slamK(t, b[8], 0.3); const c2x = 1370, c2y = 330;
  const struck = rp(t, b[7], 0.3, EIO);
  return <Svg>
    <TickRing x={960} y={470} r={430} t={rw} n={120} major={10} c={W(0.22)} spin={-420} />
    <g opacity={1 - rp(t, 0.8, 0.4)}>{[0, 1].map((k) => <path key={k} d={`M${960 + k * 40},90 L${920 + k * 40},120 L${960 + k * 40},150 Z`} fill="#fff" />)}</g>
    <g opacity={dim1}><PostCard t={t} x={c1} y={330} w={720} head={`Apr 9, 2025 · ${A.post}`} body={"THIS IS A|GREAT TIME TO BUY!!!"} size={52} type={ty} e={rp(t, 0, 0.3)} /></g>
    <PPill t={t} at={b[0] - 0.1} x={560} y={110} s="remember?" size={34} o={1 - rp(t, b[5] - 0.2, 0.3)} />
    {/* BUY lifted out of the card, then struck */}
    <Pop x={560} y={640} t={t} at={b[5] - 0.05} o={1 - 0.55 * struck}><Big x={560} y={680} s="BUY" size={130} /></Pop>
    {t >= b[7] && <line x1={400} y1={680} x2={lerp(400, 720, struck)} y2={lerp(680, 600, struck)} stroke={NEG} strokeWidth={8} strokeLinecap="round" />}
    <PPill t={t} at={b[6] - 0.1} x={560} y={780} s="the word" size={32} o={0.8} />
    <Link x1={560} y1={470} x2={560} y2={560} t={t} at={b[5]} d={0.3} c={W(0.6)} packet={false} />
    {/* the money looks elsewhere: a $ coin leaves "BUY" for an empty, dashed slot (where the 1:18 pm card lands) */}
    <g opacity={rp(t, b[5], 0.4) * (1 - rp(t, b[8] - 0.1, 0.2))}>
      <rect x={c2x - 310} y={c2y - 99} width={620} height={198} rx={26} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="8 8" />
      <Lb x={c2x} y={c2y + 22} s="?" size={72} c={W(0.5)} />
    </g>
    {t >= b[5] && t < b[8] && (() => { const u = rp(t, b[5] + 0.3, 1.6, EIO); const x = lerp(700, c2x, u), y = lerp(640, 560, u) - Math.sin(u * Math.PI) * 140;
      return <g><circle cx={x} cy={y} r={46} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={3} /><TickRing x={x} y={y} r={56} t={t} n={24} major={6} c={GOLD} spin={90} />
        <Big x={x} y={y + 22} s="$" size={64} c={GOLD} /></g>; })()}
    {/* 1:18 pm card */}
    {t >= b[8] - 0.05 && <g transform={`translate(${c2x},${c2y}) scale(${lerp(1.5, 1, rp(t, b[8] - 0.05, 0.18, EIO)) * k2}) translate(${-c2x},${-c2y})`} opacity={rp(t, b[8] - 0.05, 0.12)}>
      <PostCard t={t} x={c2x} y={c2y} w={620} head={`Apr 9, 2025 · ${A.pause}`} body={`${A.pauseDays}-day pause`} size={58} type={rp(t, b[10] - 0.15, 0.5)} hl={`${A.pauseDays}-day`} c="#fff" /></g>}
    {t >= b[8] && <><Pulse x={c2x} y={c2y} t={t} at={b[8]} c={POS} R={420} n={3} /><Halo x={c2x} y={c2y} t={t} at={b[8]} c="#fff" r0={330} R={160} /></>}
    <Link x1={930} y1={330} x2={1055} y2={330} t={t} at={b[8]} d={0.35} c={POS} />
    <Pop x={990} y={190} t={t} at={b[8] + 0.2}><Lb x={990} y={200} s={A.gap} size={32} c={W(0.85)} /></Pop>
    <PPill t={t} at={b[9] - 0.1} x={c2x} y={510} s="a number" size={34} />
    <g transform={`translate(${c2x},680) scale(${slamK(t, b[10], 0.3)}) translate(${-c2x},-680)`}>
      <Pop x={c2x - 130} y={680} t={t} at={b[10] - 0.1}><Big x={1140} y={735} s={`${A.pauseDays}`} size={170} c={POS} a="start" /></Pop>
      <Pop x={c2x + 110} y={680} t={t} at={b[11] - 0.1}><Big x={1350} y={735} s="days" size={170} c={POS} a="start" /></Pop>
    </g>
    {t >= b[10] && <Halo x={c2x} y={680} t={t} at={b[10]} c={POS} r0={250} R={150} />}
  </Svg>;
};

// ═════════ rule / stamp · ONE RULE: seal ring charges (riser) and slams at b[0] (seal_press): "if you can read it" / "it's already priced"; the first-minute ring behind.
//   b = [stamp, read, already, priced]
export const Stamp12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 960, cy = 470, R = 320; const pre = rp(t, 0, b[0], (x) => x * x); const land = t >= b[0]; const s = land ? slamK(t, b[0], 0.35) : lerp(1.7, 1.05, pre);
  return <Svg>
    <g opacity={0.32}><MinuteRing t={t} x={cx} y={cy} r={410} secs={false} you /></g>
    <g transform={`translate(${cx},${cy}) scale(${s}) rotate(${land ? 0 : (1 - pre) * -40}) translate(${-cx},${-cy})`} opacity={rp(t, 0.05, 0.4)}>
      <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.75)" stroke={C.peach} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={R - 26} fill="none" stroke={C.peach} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="3 7" />
      <TickRing x={cx} y={cy} r={R + 14} t={t} n={96} major={8} c={C.peach} spin={land ? 6 : 50} />
    </g>
    {land && <Pulse x={cx} y={cy} t={t} at={b[0]} c={C.peach} R={460} n={3} />}
    <PPill t={t} at={0.05} x={cx} y={80} s="one rule" size={36} />
    <Pop x={cx} y={cy - 50} t={t} at={b[0] + 0.05}><Big x={cx} y={cy - 30} s="if you can read it" size={58} /></Pop>
    {t >= b[1] && <line x1={cx - 70} x2={lerp(cx - 70, cx + 230, rp(t, b[1], 0.3))} y1={cy - 10} y2={cy - 10} stroke={W(0.6)} strokeWidth={2} />}
    <Pop x={cx} y={cy + 70} t={t} at={b[2] - 0.1}><Big x={cx} y={cy + 90} s="it's already priced" size={58} c={POS} /></Pop>
    {t >= b[3] && <Halo x={cx} y={cy} t={t} at={b[3]} c={POS} r0={340} R={120} />}
  </Svg>;
};

// ═════════ scroll · the market learns to scroll past: a feed of blank post cards speeds up, a scroll wheel turns, the market line stays flat; "me" still twitches.
//   b = [market, learning, scroll, past, im, working]
export const Scroll12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const v0 = 110, v1 = 460; const off = v0 * t + (v1 - v0) * Math.max(0, t - b[2]); const fx = 760, sp = 190;
  const wheel = (off / 20) % 1; const meT = t >= b[4] - 0.2;
  return <Svg>
    {Array.from({ length: 7 }, (_, k) => { const y = 860 - ((off + k * sp) % (7 * sp)); const o = c01((y - 130) / 120) * c01((820 - y) / 120) * rp(t, 0, 0.4);
      return o > 0 ? <g key={k} opacity={o}>
        <rect x={fx - 220} y={y - 55} width={440} height={110} rx={18} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={1.8} />
        <circle cx={fx - 180} cy={y - 18} r={9} fill={POS} opacity={0.6} />
        <rect x={fx - 155} y={y - 26} width={200} height={14} rx={7} fill={W(0.45)} /><rect x={fx - 190} y={y + 8} width={330} height={12} rx={6} fill={W(0.25)} /><rect x={fx - 190} y={y + 30} width={220} height={10} rx={5} fill={W(0.18)} />
      </g> : null; })}
    {/* scroll wheel */}
    <Pop x={1300} y={420} t={t} at={b[1] - 0.2}>
      <rect x={1230} y={300} width={140} height={230} rx={70} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
      <line x1={1300} x2={1300} y1={300} y2={390} stroke={W(0.5)} strokeWidth={1.6} />
      <rect x={1288} y={330} width={24} height={44} rx={12} fill="none" stroke={POS} strokeWidth={2.4} />
      {[0, 1, 2].map((k) => { const ph = (wheel + k / 3) % 1; return <line key={k} x1={1292} x2={1308} y1={370 - ph * 36} y2={370 - ph * 36} stroke={POS} strokeWidth={2} opacity={Math.sin(ph * Math.PI)} />; })}
      {[0, 1, 2].map((k) => { const ph = ((t * 1.2) + k / 3) % 1; return <path key={k} d={`M1280,${280 - ph * 60} L1300,${262 - ph * 60} L1320,${280 - ph * 60}`} fill="none" stroke={POS} strokeOpacity={1 - ph} strokeWidth={3} strokeLinecap="round" />; })}
    </Pop>
    <PPill t={t} at={b[3] - 0.1} x={1300} y={620} s="scroll past" bg={POS} size={38} />
    {/* market line: flat (no values) */}
    {dr(`M260,780 ${Array.from({ length: 60 }, (_, i) => `L${260 + (i + 1) * 23},${780 + 3 * Math.sin(i * 0.9 + t * 3)}`).join(" ")}`, rp(t, 0, 0.8, EIO), W(0.85), 2.4)}
    <PPill t={t} at={b[0] - 0.1} x={360} y={720} s="market" size={32} />
    {/* me: still twitching at every card */}
    <g opacity={rp(t, b[4] - 0.3, 0.3)}>
      <circle cx={1620} cy={780 - (meT ? 26 * Math.abs(Math.sin(off / sp * Math.PI)) : 0)} r={14} fill="#fff" />
      <circle cx={1620} cy={780 - (meT ? 26 * Math.abs(Math.sin(off / sp * Math.PI)) : 0)} r={28} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={1.5} />
      <Lb x={1620} y={850} s="me" size={30} c="#fff" />
    </g>
    <PPill t={t} at={b[5] - 0.1} x={1560} y={160} s="still working on it" size={34} />
    <Link x1={1300} y1={545} x2={1600} y2={760} t={t} at={b[4]} d={0.4} c={W(0.6)} bend={0.15} />
  </Svg>;
};

// ═════════ prom … next · the four promises answered (checks on p1–p3 = blip_confirm; p4 = plug rings + click) with the "!" overhead.
//   b = [p1, p2, p3, p4, tariff, bonds, fast, next]
export const Prom12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [330, 750, 1170, 1590]; const cur = [b[0], b[1], b[2], b[3]].filter((x) => t >= x).length - 1;
  return <>
    <Promises4 t={t} on={[0.05, 0.2, 0.35, 0.5]} check={[b[0] + 0.05, b[1] + 0.05, b[2] + 0.05]} focus={cur >= 0 ? cur : undefined} />
    {[0, 1, 2, 3].map((i) => t >= b[i] ? <PromiseHit key={i} t={t - b[i]} i={i} at={0} /> : null)}
    <Svg>
      <QMark t={t} x={960} y={110} size={120} at={0} bang={0} fs={false} />
      <PPill t={t} at={b[4] - 0.15} x={xs[0]} y={760} s="tariff" bg={POS} size={40} />
      <PPill t={t} at={b[5] - 0.15} x={xs[1]} y={760} s="bonds & yen" size={36} />
      <PPill t={t} at={b[6] - 0.15} x={xs[2]} y={760} s="fast loses" bg={NEG} size={36} />
      <PPill t={t} at={b[7] - 0.1} x={xs[3]} y={760} s="next" bg={POS} size={40} />
      {cur >= 0 && <Link x1={xs[cur]} y1={690} x2={xs[cur]} y2={728} t={t} at={b[cur]} d={0.3} c={W(0.7)} />}
      {t >= b[3] && <Pulse x={xs[3]} y={470} t={t} at={b[3]} c={POS} R={260} n={3} />}
      {t >= b[7] && <Pulse x={xs[3]} y={470} t={t} at={b[7]} c={C.peach} R={300} n={3} />}
    </Svg>
  </>;
};
void GOLD; void display;
