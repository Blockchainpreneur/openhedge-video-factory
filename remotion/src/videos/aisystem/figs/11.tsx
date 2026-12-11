// AISYSTEM v1 · 11_v2 — Q5 "What do rules change?" (dur 47.3 s).
// SFX hits: s5 big_reveal (Ladder Q5 + mint rings/rays) · c1 impact_metal (the stop line slams under the trade + shake) · c2 clock_ticking (DayRing hand sweeps,
// 5 slots pop) · c3 swell_air (the Gauge's DO-NOTHING band swells wide + Door) · c4 paper_slide (exam sheet slides in) · det pop ("detention" pill)
// · warn tension_pulse (the whole scene gets a dashed frame + "honest warning"). Persistent motif: the four-changes strip (top).
// Mechanism glyphs only (wave, quarters) — no values; the quarter row is generic Q1…Q4 (the real 9 traded / 6 refused belongs to 12_exams).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, Link, Pulse, TickRing, path, display, DayRing, Door } from "../motifs";
import { Ladder, QMark } from "../story";
import { Pop, Halo } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Check } from "../../trump/figs/03";
import { PP } from "../../news830/figs/07";
import { SRC } from "../data";

const V = SRC.v2;
const NAMES = ["stop-loss", "5 entry times", "do nothing", "quarterly exam"];

/** the four changes as a strip of slots at the top. on[i] = appear time, cur = lit slot (mint), done = earlier ones get a check. */
export const Strip11: React.FC<{ t: number; on?: number[]; cur: number; at?: number }> = ({ t, on = [0, 0, 0, 0], cur, at = 0 }) => <g>
  {NAMES.map((s, i) => { const e = rp(t, on[i], 0.45); if (e <= 0) return null; const x = 960 + (i - 1.5) * 400; const isC = i === cur; const done = i < cur; const w = 360;
    return <g key={i} opacity={c01(e * 1.5) * (isC ? 1 : 0.55)} transform={`translate(0,${(1 - e) * -30})`}>
      <rect x={x - w / 2} y={82} width={w} height={64} rx={32} fill={isC ? "rgba(166,235,197,0.12)" : "rgba(4,9,13,0.55)"} stroke={isC ? POS : W(0.4)} strokeWidth={isC ? 2.6 : 1.4} />
      {isC && <rect x={x - w / 2 - 6} y={76} width={w + 12} height={76} rx={38} fill="none" stroke={POS} strokeOpacity={0.15 + 0.1 * Math.sin(t * 3)} strokeWidth={8} />}
      <text x={x} y={125} textAnchor="middle" fill={isC ? "#fff" : W(0.75)} fontFamily={display} fontSize={30} fontWeight={isC ? 500 : 400}>{`${i + 1} · ${s}`}</text>
      {done && <g transform={`translate(${x + w / 2 - 8},86)`}><circle r={15} fill={POS} /><path d="M-6,0 L-2,5 L7,-5" fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" /></g>}
    </g>; })}
  {t >= at && t < at + 0.9 && cur >= 0 && <Rings x={960 + (cur - 1.5) * 400} y={114} t={t} at={at} c={POS} R={220} n={2} />}
</g>;

// ── s5 → v2 · BIG_REVEAL: ladder Q5 lit (mint). b = [s5b, rules]
export const S11Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [s5b, rules] = b;
  return <Ladder t={t} step={5}>
    {t < 1.2 && <><Rings x={560} y={500} t={t} at={0.03} c={POS} R={600} n={3} /><Rays x={560} y={500} t={t} at={0.03} c={POS} n={24} r0={300} r1={180} /></>}
    {t >= s5b && <Pulse x={1000} y={660} t={t} at={s5b} c={POS} R={140} n={2} />}
    <TickRing x={560} y={500} r={110} t={t} n={60} major={5} c={POS} spin={30} e={rp(t, rules - 0.1, 0.6)} o={0.8} />
    {t >= rules && <Halo x={560} y={500} t={t} at={rules} c={POS} r0={120} R={200} />}
  </Ladder>;
};

// ── v2 → c1 · "v2" pops in its ring + "v2 · retrospective"; four: the four-changes strip drops in (linked from the ring), "4 changes". b = [two, four, changes]
export const S11Four: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [two, four, ch] = b; const on = [0, 1, 2, 3].map((i) => four + i * 0.14);
  return <Svg>
    <TickRing x={960} y={470} r={220} t={t} n={120} major={10} c={POS} o={0.6} e={rp(t, 0, 0.7)} spin={6} />
    <circle cx={960} cy={470} r={180 + 4 * Math.sin(t * 2)} fill="rgba(4,9,13,0.5)" stroke={W(0.5)} strokeWidth={1.6} opacity={rp(t, 0.05, 0.4)} />
    <Pop x={960} y={470} t={t} at={0.02}><Big x={960} y={540} s="v2" size={220} c={POS} /></Pop>
    {t < 1 && <Rings x={960} y={470} t={t} at={0.02} c={POS} R={420} n={3} />}
    <PP x={960} y={760} s="v2 · retrospective" t={t} at={two} size={32} />
    {[0, 1, 2, 3].map((i) => <Link key={i} x1={960 + (i - 1.5) * 110} y1={260} x2={960 + (i - 1.5) * 400} y2={152} t={t} at={on[i]} d={0.35} c={POS} />)}
    <Strip11 t={t} on={on} cur={-1} />
    <PP x={960} y={850} s={`${V.changes} changes`} t={t} at={ch - 0.1} size={40} bg={POS} />
    {t >= ch && <Pulse x={960} y={470} t={t} at={ch} c={POS} R={300} n={2} />}
  </Svg>;
};

// ── c1 → c2 · IMPACT_METAL: an entry (mint) on a schematic wave; the stop line slams under it (coral, shake); c1b: the wave goes wild and the stop
// distance widens with it (peach σ ring spins faster) + "sized to volatility". b = [stoploss, every, trade, c1b, wild, market, is]
export const S11Stop: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sl, ev, tr, c1b, wild, mk, is] = b; const wv = rp(t, wild - 0.2, 0.9, EIO); const A = lerp(42, 125, wv); const D = lerp(80, 190, wv);
  const k = slam(t, 0.03); const sx = shake(t, 0.03, 16); const Y = 470;
  const P = Array.from({ length: 200 }, (_, i) => { const u = i / 199; return [320 + u * 1300, Y - A * Math.sin(u * 22 + t * 1.6) * Math.min(1, u * 6)] as const; });
  return <Svg>
    <Strip11 t={t} cur={0} at={0.03} />
    <g transform={`translate(${sx},0)`}>
      <Glow d={path(P)} c={C.peach} sw={2.2} o={0.85} />
      <circle cx={320} cy={Y} r={12} fill={POS} /><circle cx={320} cy={Y} r={22 + 14 * ((t * 0.9) % 1)} fill="none" stroke={POS} strokeOpacity={0.5 * (1 - ((t * 0.9) % 1))} strokeWidth={2} />
      <Lb x={320} y={Y - 40} s="entry" size={30} c={POS} />
      {k > 0 && <g transform={`translate(970,${Y + D}) scale(${k},1) translate(-970,${-(Y + D)})`}>
        <rect x={320} y={Y} width={1300} height={D} fill={NEG} fillOpacity={0.05} />
        <line x1={320} x2={1620} y1={Y + D} y2={Y + D} stroke={NEG} strokeWidth={4} strokeDasharray="16 10" />
        <line x1={320} x2={1620} y1={Y + D} y2={Y + D} stroke={NEG} strokeOpacity={0.15} strokeWidth={16} />
      </g>}
      <PP x={500} y={Y + D + 50} s="stop-loss" t={t} at={0.08} size={36} bg={NEG} />
      {/* stop distance bracket */}
      <g opacity={rp(t, c1b - 0.1, 0.4)}>
        <line x1={1680} x2={1680} y1={Y} y2={Y + D} stroke="#fff" strokeWidth={2.4} />
        <path d={`M1668,${Y + 14} L1680,${Y} L1692,${Y + 14} M1668,${Y + D - 14} L1680,${Y + D} L1692,${Y + D - 14}`} fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
      </g>
    </g>
    {t < 1 && <Rings x={970} y={Y + D} t={t} at={0.03} c={NEG} R={500} n={3} />}
    {t >= ev && <Pulse x={320} y={Y} t={t} at={ev} c={POS} R={160} n={2} />}
    {t >= tr && <Halo x={320} y={Y} t={t} at={tr} c={POS} r0={30} R={90} />}
    <g opacity={rp(t, c1b - 0.2, 0.5)}>
      <TickRing x={1720} y={270} r={70} t={t} n={48} major={6} c={C.peach} spin={lerp(20, 140, wv)} />
      <text x={1720} y={288} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={52} fontWeight={300}>σ</text>
      <Lb x={1720} y={385} s="volatility" size={30} c={C.peach} />
    </g>
    {t >= wild && t < wild + 1 && <Rings x={1720} y={270} t={t} at={wild} c={C.peach} R={240} n={2} />}
    <PP x={960} y={820} s="sized to volatility" t={t} at={mk - 0.2} size={40} bg={C.peach} />
    {t >= is && <Pulse x={1680} y={Y + D / 2} t={t} at={is} c="#fff" R={140} n={2} />}
  </Svg>;
};

// ── c2 → c3 · CLOCK_TICKING: the trading-day ring, hand sweeping; the 5 slots pop on "five"; "rule" and "AI · v2" badges share them; fair: "=" + "a fair fight".
// b = [same, five, entry, times, rule, fair, fight]
export const S11Slots: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [same, five, entry, times, rule, fair, fight] = b; const RX = 640, RY = 500; const sl = rp(t, five - 0.1, 0.8, EIO);
  const litAll = rp(t, rule, 0.4); const badge = (x: number, c: string, s: string, at: number) => <Pop x={x} y={330} t={t} at={at}>
    <circle cx={x} cy={330} r={74 + 3 * Math.sin(t * 2.5 + x)} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={2.6} />
    <TickRing x={x} y={330} r={90} t={t} n={40} major={8} c={c} o={0.5} spin={x > 1500 ? 30 : -30} />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x - 40 + i * 20} cy={330} r={6} fill={litAll > 0 ? POS : W(0.35)} opacity={c01(litAll * 5 - i) * 0.7 + 0.3} />)}
    <Lb x={x} y={460} s={s} size={36} c={c} /></Pop>;
  return <Svg>
    <Strip11 t={t} cur={1} at={0.03} />
    <DayRing t={t} x={RX} y={RY} r={250} e={rp(t, 0, 0.6)} slots={sl} lit={[0, 1, 2, 3, 4].map((i) => rp(t, fair + i * 0.08, 0.3))} hand={(t * 130) % 390} />
    {t < 1 && <Rings x={RX} y={RY} t={t} at={0.03} c={GOLD} R={420} n={2} />}
    {t >= five && t < five + 1 && <Pulse x={RX} y={RY} t={t} at={five} c={GOLD} R={330} n={2} />}
    {badge(1300, GOLD, "rule", same - 0.1)}
    {badge(1700, POS, "AI · v2", same + 0.1)}
    <PP x={1500} y={600} s={`${V.slots.length} entry times`} t={t} at={entry - 0.1} size={40} bg={GOLD} />
    {t >= times && <Pulse x={1500} y={600} t={t} at={times} c={GOLD} R={160} n={2} />}
    {[1300, 1700].map((x, i) => <Link key={i} x1={RX + 280} y1={RY - 60 + i * 40} x2={x} y2={410} t={t} at={rule - 0.1 + i * 0.1} d={0.45} c={i ? POS : GOLD} bend={0.1} />)}
    <Pop x={1500} y={330} t={t} at={fair - 0.05}><Big x={1500} y={362} s="=" size={110} /></Pop>
    <PP x={1500} y={720} s="a fair fight" t={t} at={fight - 0.15} size={44} bg={POS} />
    {t >= fair && t < fair + 1 && <Rings x={1500} y={330} t={t} at={fair} c={POS} R={300} n={2} />}
  </Svg>;
};

/** the Gauge (motifs) with a variable DO-NOTHING band half-width `bw` (motif default 0.27) — the band widens = permission to do nothing. */
const GaugeW: React.FC<{ t: number; x: number; y: number; r: number; v: number; bw: number; barC?: number }> = ({ t, x, y, r, v, bw, barC = 0 }) => {
  const A = (u: number) => Math.PI + ((u + 1) / 2) * Math.PI; const P = (u: number, rr: number) => [x + Math.cos(A(u)) * rr, y + Math.sin(A(u)) * rr] as const;
  const seg = (u0: number, u1: number, col: string, w: number, o = 1) => { const [a, bb] = P(u0, r), [c, d] = P(u1, r); return <path d={`M${a},${bb} A${r},${r} 0 0 1 ${c},${d}`} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" opacity={o} />; };
  const nv = Math.max(-1, Math.min(1, v + 0.02 * Math.sin(t * 5))); const [nx, ny] = P(nv, r * 0.86); const inBand = Math.abs(nv) < bw;
  return <g>
    {seg(-1, -bw - 0.02, NEG, 6)}{seg(bw + 0.02, 1, POS, 6)}
    {seg(-bw, bw, "#fff", 12)}{seg(-bw, bw, "#fff", 34, 0.1)}
    {Array.from({ length: 41 }, (_, i) => { const u = -1 + i / 20; const [a, bb] = P(u, r + 14), [c, d] = P(u, r + (i % 5 ? 26 : 40)); return <line key={i} x1={a} y1={bb} x2={c} y2={d} stroke={W(0.4)} strokeWidth={1.4} />; })}
    {barC > 0 && [-bw, bw].map((u, i) => { const [a, bb] = P(u, r - 40), [c, d] = P(u, r + 60); return <line key={i} x1={a} y1={bb} x2={c} y2={d} stroke={GOLD} strokeWidth={4} strokeLinecap="round" opacity={barC} />; })}
    <line x1={x} y1={y} x2={nx} y2={ny} stroke={inBand ? "#fff" : POS} strokeWidth={3.5} strokeLinecap="round" /><circle cx={x} cy={y} r={12} fill={GOLD} />
    <Lb x={P(-0.85, r + 80)[0]} y={P(-0.85, r + 80)[1]} s="SELL" size={34} c={NEG} /><Lb x={x} y={y - r - 70} s="DO NOTHING" size={36} c="#fff" /><Lb x={P(0.85, r + 80)[0]} y={P(0.85, r + 80)[1]} s="BUY" size={34} c={POS} />
  </g>;
};

// ── c3 → c4 · SWELL_AIR: the DO-NOTHING band swells wide, the Door appears; c3b: "expected profit", "after costs > bar" (GOLD bar ticks at the band edges),
// on "clears" the needle crosses into BUY and the door swings open (mint); c3c: back in the band, "most powerful feature", "not an indicator" (struck squiggle).
// b = [permission, nothing, c3b, expected, costs, clears, c3c, powerful, indicator]
export const S11Nothing: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [perm, noth, c3b, exp, costs, clears, c3c, pow, ind] = b; const GX = 760, GY = 680, GR = 300;
  const bw = lerp(0.12, 0.5, rp(t, 0.03, 1.3, EZ)); const go = rp(t, clears - 0.15, 0.5, EIO) * (1 - rp(t, c3c, 0.6, EIO));
  const v = lerp(0.12 * Math.sin(t * 1.7), 0.8, go); const open = rp(t, clears, 0.5, EIO) * (1 - rp(t, c3c + 0.2, 0.5, EIO)); const st = rp(t, ind + 0.1, 0.35, EIO);
  return <Svg>
    <Strip11 t={t} cur={2} at={0.03} />
    <g opacity={rp(t, 0, 0.4)}><GaugeW t={t} x={GX} y={GY} r={GR} v={v} bw={bw} barC={rp(t, costs, 0.4)} /></g>
    {t < 1.4 && <><Rings x={GX} y={GY - 200} t={t} at={0.03} c="#fff" R={480} n={3} /><Halo x={GX} y={GY} t={t} at={0.2} c="#fff" r0={GR} R={120} /></>}
    <Door t={t} x={1480} y={430} h={320} e={rp(t, noth - 0.2, 0.6)} open={open} o={0.85} />
    {t >= noth && t < noth + 1 && <Pulse x={1480} y={430} t={t} at={noth} c="#fff" R={240} n={2} />}
    <PP x={1480} y={660} s="permission" t={t} at={perm - 0.1} size={40} out={c3b} />
    <PP x={1480} y={660} s="expected profit" t={t} at={exp - 0.1} size={40} out={c3c} />
    <PP x={1480} y={750} s="after costs > bar" t={t} at={costs - 0.1} size={40} bg={GOLD} out={c3c} />
    {t >= clears && t < clears + 1 && <><Rings x={GX + 230} y={GY - 200} t={t} at={clears} c={POS} R={260} n={3} /><Rings x={1480} y={430} t={t} at={clears} c={POS} R={260} n={2} /></>}
    <PP x={1480} y={660} s="most powerful feature" t={t} at={pow - 0.1} size={38} bg={POS} />
    {t >= ind - 0.2 && <g opacity={rp(t, ind - 0.2, 0.3)}>
      <rect x={1240} y={720} width={130} height={80} rx={10} fill="rgba(4,9,13,0.6)" stroke={W(0.5)} strokeWidth={1.6} />
      <path d={path(Array.from({ length: 30 }, (_, i) => [1252 + i * 3.6, 760 + 22 * Math.sin(i * 0.7 + t * 2)] as const))} fill="none" stroke={W(0.7)} strokeWidth={2} />
      {st > 0 && <line x1={1230} y1={810} x2={1230 + 150 * st} y2={810 - 100 * st} stroke={NEG} strokeWidth={5} strokeLinecap="round" />}
    </g>}
    <PP x={1580} y={760} s="not an indicator" t={t} at={ind - 0.05} size={38} />
  </Svg>;
};

// ── c4 → warn · PAPER_SLIDE: an exam sheet slides in; a row of generic quarters (Q1…Q4 · Q1…Q4); "past year" bracket (4 quarters) → exam ring on the next
// quarter: pass ✓ → it trades (mint); c4c: the window slides, fail ✗ → "cash · 3 months" (white); det POP: "detention" + "but solvent". b =
// [exam, quarter, c4b, past, year, c4c, sit, three, cash, det, solvent]
export const S11Exam: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [exam, qtr, c4b, past, year, c4c, sit, three, cash, det, solv] = b; const TX = (i: number) => 360 + i * 150; const TY = 640;
  const slide = rp(t, c4c, 0.6, EIO); const w0 = lerp(TX(0), TX(1), slide) - 60, w1 = lerp(TX(3), TX(4), slide) + 60; const ex = lerp(TX(4), TX(5), slide);
  const ps = lerp(-60, 0, rp(t, 0, 0.55, EIO)); const pass = rp(t, year, 0.4); const fail = rp(t, sit, 0.35, EIO); const spin = t < year ? 240 : t > c4c && t < sit ? 240 : 0;
  return <Svg>
    <Strip11 t={t} cur={3} at={0.03} />
    {/* exam sheet */}
    <g transform={`translate(${1640 - ps * 6},0)`} opacity={rp(t, 0, 0.3)}>
      <rect x={-95} y={250} width={190} height={240} rx={10} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.4} transform={`rotate(${4 + 2 * Math.sin(t)} 0 370)`} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={-70} y={290 + i * 38} width={18} height={18} rx={3} fill="none" stroke={W(0.6)} strokeWidth={1.6} /><line x1={-40} x2={70} y1={299 + i * 38} y2={299 + i * 38} stroke={W(0.4)} strokeWidth={2} /></g>)}
    </g>
    {t < 1 && <Rings x={1640} y={370} t={t} at={0.05} c="#fff" R={300} n={2} />}
    {/* quarter tiles */}
    {Array.from({ length: 8 }, (_, i) => { const e = rp(t, qtr - 0.2 + i * 0.07, 0.4); if (e <= 0) return null; const x = TX(i);
      const traded = i === 4 && pass > 0; const inCash = i === 5 && t >= three; const col = traded ? POS : inCash ? "#fff" : W(0.4);
      return <g key={i} opacity={e} transform={`translate(0,${(1 - e) * 30})`}>
        <rect x={x - 60} y={TY - 45} width={120} height={90} rx={12} fill={traded ? "rgba(166,235,197,0.14)" : "rgba(4,9,13,0.55)"} stroke={col} strokeWidth={traded || inCash ? 2.8 : 1.4} />
        <Lb x={x} y={TY + 12} s={`Q${(i % 4) + 1}`} size={32} c={traded ? POS : W(0.75)} />
        {traded && <Lb x={x} y={TY + 85} s="trades" size={28} c={POS} />}
        {inCash && <Lb x={x} y={TY + 85} s="cash" size={28} c="#fff" />}
      </g>; })}
    {/* past-year window */}
    <g opacity={rp(t, c4b - 0.1, 0.4)}>
      <path d={`M${w0},${TY - 70} V${TY - 90} H${w1} V${TY - 70}`} fill="none" stroke={GOLD} strokeWidth={3} />
      <rect x={w0} y={TY - 52} width={w1 - w0} height={104} rx={14} fill={GOLD} fillOpacity={0.06} stroke={GOLD} strokeOpacity={0.4} strokeWidth={1.4} />
      <Lb x={(w0 + w1) / 2} y={TY - 108} s="past year" size={32} c={GOLD} />
      <Link x1={w1} y1={TY - 90} x2={ex - 50} y2={420} t={t} at={past} d={0.4} c={GOLD} />
    </g>
    {/* exam ring on the next quarter */}
    <g opacity={rp(t, c4b, 0.4)}>
      <TickRing x={ex} y={400} r={56} t={t} n={40} major={5} c="#fff" spin={spin} />
      <circle cx={ex} cy={400} r={44} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={1.6} />
      {t < year && <Lb x={ex} y={412} s="exam" size={28} c="#fff" />}
    </g>
    {t >= year && t < c4c + 0.2 && <Check x={ex} y={400} t={t} at={year} r={40} />}
    {fail > 0 && <g transform={`translate(${ex},400)`}><circle r={40} fill={NEG} /><path d={`M-14,-14 L${-14 + 28 * fail},${-14 + 28 * fail} M14,-14 L${14 - 28 * fail},${-14 + 28 * fail}`} stroke="#0A0A0A" strokeWidth={6} strokeLinecap="round" /></g>}
    {t >= year && t < year + 1 && <Rings x={TX(4)} y={TY} t={t} at={year} c={POS} R={200} n={2} />}
    {t >= three && <g opacity={rp(t, three, 0.4)}><Big x={TX(5)} y={TY + 170} s="3 months" size={52} /></g>}
    {t >= cash && <Halo x={TX(5)} y={TY} t={t} at={cash} c="#fff" r0={80} R={120} />}
    <PP x={1360} y={250} s="detention" t={t} at={det - 0.05} size={44} bg={NEG} />
    {t >= det && t < det + 1 && <Rings x={1360} y={250} t={t} at={det} c={NEG} R={220} n={2} />}
    {t >= solv - 0.1 && <g opacity={rp(t, solv - 0.1, 0.3)}><circle cx={TX(5)} cy={TY} r={96 + 4 * Math.sin(t * 3)} fill="none" stroke={POS} strokeWidth={2.4} strokeDasharray="4 7" /></g>}
    <PP x={1640} y={600} s="but solvent" t={t} at={solv - 0.15} size={40} bg={POS} />
  </Svg>;
};

// ── warn → end · TENSION_PULSE: a dashed frame draws round the whole scene + "honest warning"; a 2020→2026 timeline: v1 learned 2020–2024 and was tested BLIND
// Jan 2025 – Sep 2026; warn2: v2 runs 2023–2026 over history already seen (hatched + eye); blind: the white pill "v2 · not a blind test" (stays to the end);
// hook: "?" + "did it pass?". b = [warning, warn2, history, seen, blind, not, test, one, hook, pass]
const YX = (y: number) => 300 + ((y - 2020) / 6.75) * 1320;
export const S11Warn: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [warning, w2, hist, seen, blind, not, test, one, hook, pass] = b; const fr = rp(t, 0.03, 0.9, EIO); const AY = 560;
  const tl = rp(t, 0.3, 0.8, EIO); const v2e = rp(t, w2, 0.7, EIO); const hatch = rp(t, hist - 0.1, 0.6); const dim = lerp(1, 0.45, rp(t, hook, 0.5));
  return <Svg>
    {fr < 1 && <rect x={90} y={150} width={1740} height={740} rx={24} fill="none" stroke="#fff" strokeWidth={2.6} strokeDasharray={`${fr} 1`} pathLength={1} />}
    <rect x={90} y={150} width={1740} height={740} rx={24} fill="none" stroke={W(0.75)} strokeWidth={2.6} strokeDasharray="14 12" opacity={fr >= 1 ? 0.8 + 0.2 * Math.sin(t * 3) : 0} />
    {t < 1.4 && <><Rings x={960} y={520} t={t} at={0.03} c="#fff" R={800} n={3} /></>}
    {[[90, 150], [1830, 150], [90, 890], [1830, 890]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8 + 6 * Math.sin(t * 4 + i)} fill="#fff" opacity={fr} />)}
    <PP x={960} y={150} s="honest warning" t={t} at={warning - 0.05} size={40} />
    <g opacity={dim}>
      {/* timeline */}
      <path d={`M${YX(2020)},${AY} H${lerp(YX(2020), YX(2026.75), tl)}`} stroke={W(0.6)} strokeWidth={2} fill="none" />
      {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((y, i) => <g key={y} opacity={c01(tl * 7 - i)}><line x1={YX(y)} x2={YX(y)} y1={AY - 10} y2={AY + 10} stroke={W(0.6)} strokeWidth={1.6} />
        <Lb x={YX(y) + 94} y={AY + 46} s={`${y}`} size={28} c={W(0.65)} /></g>)}
      {/* v1: learn 2020–2024 (GOLD), blind test Jan 2025 – Sep 2026 (mint) */}
      <g opacity={rp(t, 0.6, 0.5)}>
        <rect x={YX(2020)} y={AY - 74} width={(YX(2025) - YX(2020)) * rp(t, 0.6, 0.6, EIO)} height={44} rx={8} fill={GOLD} fillOpacity={0.14} stroke={GOLD} strokeWidth={2} />
        <Lb x={(YX(2020) + YX(2025)) / 2} y={AY - 42} s="v1 learned" size={28} c={GOLD} />
        <rect x={YX(2025)} y={AY - 74} width={(YX(2026.75) - YX(2025)) * rp(t, 0.9, 0.6, EIO)} height={44} rx={8} fill={POS} fillOpacity={0.14} stroke={POS} strokeWidth={2} />
        <Lb x={(YX(2025) + YX(2026.75)) / 2} y={AY - 42} s="v1 · blind" size={28} c={POS} />
      </g>
      {/* history already seen: hatch 2020 → Sep 2026 + eye */}
      {hatch > 0 && <g opacity={hatch}>
        {Array.from({ length: 52 }, (_, i) => { const x = YX(2020) + i * 25; return x > YX(2026.75) ? null : <line key={i} x1={x} y1={AY - 4} x2={x + 22} y2={AY - 100} stroke={NEG} strokeOpacity={0.35} strokeWidth={1.4} />; })}
        <g transform={`translate(${YX(2023.4)},${AY - 160})`}><path d="M-46,0 Q0,-36 46,0 Q0,36 -46,0 Z" fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={2.4} /><circle r={13 + 2 * Math.sin(t * 3)} fill={NEG} /></g>
      </g>}
      {/* v2: 2023–2026, retrospective */}
      {v2e > 0 && <g>
        <rect x={YX(2023)} y={AY + 70} width={(YX(2026.75) - YX(2023)) * v2e} height={48} rx={8} fill={W(0.08)} stroke="#fff" strokeWidth={2.4} />
        <Lb x={(YX(2023) + YX(2026.75)) / 2} y={AY + 104} s="v2 · retrospective" size={30} c="#fff" o={v2e} />
        <line x1={YX(2023)} x2={YX(2023)} y1={AY - 100} y2={AY + 70} stroke={W(0.5)} strokeWidth={1.4} strokeDasharray="3 6" opacity={v2e} />
      </g>}
      <PP x={YX(2023.4) + 290} y={AY - 160} s="history already seen" t={t} at={seen - 0.15} size={36} bg={NEG} />
      {t >= seen && t < seen + 1 && <Rings x={YX(2023.4)} y={AY - 160} t={t} at={seen} c={NEG} R={200} n={2} />}
      {t >= one && <Check x={YX(2026.75) + 50} y={AY - 52} t={t} at={one} r={26} />}
    </g>
    {/* the warning pill: stays to the end */}
    <g transform={`translate(960,790) scale(${slam(t, not - 0.1)}) translate(-960,-790)`}><Pill x={960} y={790} s="v2 · not a blind test" size={52} /></g>
    {t >= not && t < not + 1.2 && <Rings x={960} y={790} t={t} at={not} c="#fff" R={460} n={3} />}
    {t >= test && <Pulse x={960} y={790} t={t} at={test} c="#fff" R={300} n={2} />}
    {t >= blind - 0.1 && t < not && <Pulse x={960} y={790} t={t} at={blind - 0.1} c={NEG} R={200} n={2} />}
    <QMark t={t} x={1640} y={330} size={190} at={hook} fs={false} />
    {t >= pass && <Pulse x={1640} y={300} t={t} at={pass} c={C.peach} R={220} n={2} />}
  </Svg>;
};
export { TEAL };
