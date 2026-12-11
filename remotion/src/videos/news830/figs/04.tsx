// NEWS830 v1 · 04_minutes — Q1 "How much does it move?": the first 5 min after 210 releases ≈ 17 hours = 0.04% of all minutes but 2.3% of the Nasdaq's
// movement (≈ 50× an ordinary minute); one long-haul flight across ~7 years; daily move +55% (Fed/jobs) / +10% (inflation) with ~frame medians to scale;
// the CPI-by-year bars (2020 0.16% → 2022 1.78%, 11×, now 0.3–0.4%) and "2022 ≠ TODAY".
// Printed numbers: 210, 17 h, 0.04%, 2.3%, 50×, 55%, 10%, ~0.79/0.88/1.22/1.26% (frame), 0.16%, 1.78%, 11×, 0.3–0.4%, 2020…2026, Jan 2020 / Sep 2026 (SRC.q1, SRC.cal).
// To scale: the two ring shares (0.04% is a sub-pixel hairline, labelled), the day bars, the year bars. The flight arc and plane glyph carry no values.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display, Link, Pulse, TickRing, GA, arc, count, XMeter, Clock } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Stamp, Chip } from "../../trump/figs/03";
import { Charge, WHalo } from "../../trump/figs/01";
import { LogoAt } from "../../gpt2/media";
import { SRC } from "../data";

const Q = SRC.q1, K = SRC.cal;

/** Ladder children for s1 (Q1 lit): breathing rings + hit pulses on "news" and "move". b = [news, move] */
export const H4Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <g>
  <Rings x={560} y={500} t={t} at={0.05} c={TEAL} R={600} n={4} />
  <TickRing x={560} y={500} r={430} t={t} n={120} major={10} c={W(0.25)} spin={3} e={rp(t, 0.1, 1)} />
  <Pulse x={560} y={500} t={t} at={b[0]} c={TEAL} R={260} n={3} />
  {t >= b[1] && <Halo x={560} y={500} t={t} at={b[1]} c="#fff" r0={70} R={140} />}
</g>;

// ── five → p004 · the 8:30 clock with the first-5-min GOLD arc; 210 tiny 5-min glyphs pop in a phyllotaxis field (counter ROLLS to 210 on "two hundred ten");
// h17 = ROLL 1.0 s: the glyphs gather into ONE ring and "17 h" counts 0→17, lands, holds.  b = [first, minutes, after, two, releases, h17, seventeen, hours]
export const H4Hours: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [first, mins, after, two, rel, h17, sev, hrs] = b; const FX = 1290, FY = 450, R = 230;
  const fd = Math.max(0.6, rel - two + 0.2); const shown = Math.round(K.total * rp(t, two, fd, EZ)); const g = rp(t, h17, 1.0, EIO);
  const n210 = Math.round(count(t, two, fd, K.total)); const hrsN = Math.round(count(t, h17, 1.0, Q.hours));
  const hand = lerp(26, 35, rp(t, mins - 0.2, 0.9, EIO)) + (t > mins + 0.7 ? 0.25 * Math.sin(t * 3) : 0);
  return <>
    <Svg>
      <Clock t={t} x={480} y={440} r={210} e={rp(t, 0, 0.7)} marks={[{ m: 30, k: "8:30", c: GOLD }]} arcs={[{ a: 30, b: 35, c: GOLD, e: rp(t, first, 0.6) }]} hand={hand} size={70} />
      <Pop x={480} y={790} t={t} at={first + 0.1}><Pill x={480} y={790 + drift(t, 0, 3)} s="first 5 minutes" bg={GOLD} size={36} /></Pop>
      <Link x1={600} y1={250} x2={FX - 120} y2={FY - 180} t={t} at={after} d={0.5} c={GOLD} bend={-0.15} />
      {t < h17 && <g opacity={0.5 * (1 - rp(t, two, 0.6))}><TickRing x={FX} y={FY} r={R} t={t} n={K.total} major={30} c={W(0.35)} spin={3} e={rp(t, 0.2, 1)} /><Big x={FX} y={FY + 30} s="?" size={110} c={W(0.5 + 0.3 * Math.sin(t * 5))} /></g>}
      {/* the field → one ring */}
      {Array.from({ length: shown }, (_, i) => { const a = i * GA, rr = Math.sqrt(i + 1) * 13.5; const f = i / K.total; const ta = -Math.PI / 2 + f * Math.PI * 2;
        const gi = c01(g * 1.5 - f * 0.5); const x = lerp(FX + Math.cos(a) * rr, FX + Math.cos(ta) * R, gi), y = lerp(FY + Math.sin(a) * rr, FY + Math.sin(ta) * R, gi);
        const ang = lerp(a, ta + Math.PI / 2, gi); const L = lerp(11, (Math.PI * 2 * R) / K.total / 2 + 1, gi); const pop = c01((t - two - f * fd) / 0.2);
        const col = gi > 0.98 ? POS : GOLD;
        return <line key={i} x1={x - Math.cos(ang) * L * pop} y1={y - Math.sin(ang) * L * pop} x2={x + Math.cos(ang) * L * pop} y2={y + Math.sin(ang) * L * pop} stroke={col} strokeOpacity={0.55 + 0.4 * Math.sin(t * 3 + i)} strokeWidth={2.4} strokeLinecap="round" />; })}
      {g >= 1 && <><circle cx={FX} cy={FY} r={R} fill="none" stroke={POS} strokeWidth={3} /><circle cx={FX} cy={FY} r={R} fill="none" stroke={POS} strokeOpacity={0.15} strokeWidth={14} />
        <TickRing x={FX} y={FY} r={R + 26} t={t} n={K.total} major={30} c={W(0.3)} spin={2} /></>}
      {t >= two && <g opacity={1 - rp(t, h17, 0.4)}><Big x={FX} y={135} s={String(n210)} size={96} c={GOLD} /><Lb x={FX + 120} y={125} s="releases" size={32} c={W(0.8)} a="start" /></g>}
      {t >= h17 && <><Big x={FX} y={FY + 50} s={`${hrsN} h`} size={150} c={POS} />
        <Pop x={FX} y={790} t={t} at={sev}><Pill x={FX} y={790 + drift(t, 1, 3)} s="together · about 17 hours" bg={POS} size={36} /></Pop></>}
      {t >= h17 + 1 && <Halo x={FX} y={FY} t={t} at={h17 + 1} c={POS} r0={R} R={120} />}
      {t >= hrs && <Pulse x={FX} y={FY} t={t} at={hrs} c={POS} R={340} n={2} />}
      {t >= two && t < h17 && <Pulse x={FX} y={FY} t={t} at={two} c={GOLD} R={260} n={2} />}
      <Pop x={FX} y={790} t={t} at={two + 0.1} out={h17 - 0.1}><Pill x={FX} y={790} s="× 5 min each" size={34} /></Pop>
    </Svg>
  </>;
};

/** ring share TO SCALE: a full ring + a sector f (0..1). f < 0.002 → a labelled hairline (sub-pixel at this radius). */
const Share: React.FC<{ t: number; x: number; y: number; r: number; f: number; e: number; fill: number; c: string; charge?: number }> = ({ t, x, y, r, f, e, fill, c, charge = 0 }) => <g>
  <path d={arc(x, y, r, 0.0001, 0.9999)} fill="none" stroke={W(0.12 + 0.25 * charge)} strokeWidth={42} pathLength={1} strokeDasharray={`${c01(e)} 1`} />
  <TickRing x={x} y={y} r={r + 30} t={t} n={100} major={10} c={W(0.3)} spin={1.5} e={e} />
  {fill > 0 && (f < 0.002
    ? <g><line x1={x} y1={y - r - 30} x2={x} y2={y - r + 30} stroke={c} strokeWidth={2.5} /><line x1={x} y1={y - r - 30} x2={x} y2={y - r - 30 - 60 * fill} stroke={c} strokeWidth={1.5} strokeDasharray="3 4" /></g>
    : <><path d={arc(x, y, r, 0, f * c01(fill))} fill="none" stroke={c} strokeWidth={42} /><path d={arc(x, y, r, 0, f * c01(fill))} fill="none" stroke={c} strokeOpacity={0.2} strokeWidth={70} /></>)}
</g>;

// ── p004 → x50 · two rings TO SCALE: all minutes since 2020 (0.04% = a hairline, value drops in = pill_down) vs the Nasdaq's movement (guess: "?" + heartbeat;
// riser charges the ring; p23 = slam: the 2.3% mint sector + "2.3%").  b = [minutes, since, guess, nasdaq, inside, p23, percent]
export const H4Share: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mins, since, guess, nq, inside, p23, pc] = b; const LX = 560, RX = 1360, Y = 450, R = 210;
  const dn = rp(t, 0, 0.45, EZ); const ch = c01((t - (p23 - 1.2)) / 1.2) * (t < p23 ? 1 : 0); const s = slam(t, p23);
  return <>
    <Svg>
      <Share t={t} x={LX} y={Y} r={R} f={Q.minutesShare / 100} e={rp(t, 0, 0.7)} fill={rp(t, 0.05, 0.4)} c={GOLD} />
      <g opacity={dn}><Big x={LX} y={lerp(Y - 260, Y + 34, dn)} s={`${Q.minutesShare}%`} size={110} c={GOLD} /></g>
      <Pop x={LX} y={Y - R - 110} t={t} at={0.15}><Pill x={LX} y={Y - R - 110} s="the first 5 min" bg={GOLD} size={30} /></Pop>
      <Pop x={LX} y={780} t={t} at={mins - 0.1}><Pill x={LX} y={780 + drift(t, 0, 3)} s="of all minutes" size={38} /></Pop>
      <Pop x={LX} y={850} t={t} at={since - 0.1}><Chip x={LX} y={850} s={`since ${K.from}`} t={t} size={30} on={0.4} c={GOLD} /></Pop>
      <g opacity={0.35 * rp(t, 0.6, 0.6) * (1 - rp(t, guess, 0.3))}><circle cx={RX} cy={Y} r={R} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="4 10" /><TickRing x={RX} y={Y} r={R + 30} t={t} n={100} major={10} c={W(0.4)} spin={-2} /></g>
      {/* the guess */}
      <g opacity={rp(t, guess - 0.1, 0.5)}>
        <Share t={t} x={RX} y={Y} r={R} f={Q.varShare / 100} e={rp(t, guess, 0.8)} fill={rp(t, p23, 0.35, EIO)} c={POS} charge={ch} />
      </g>
      {t >= guess && t < p23 && <Big x={RX} y={Y + 60} s="?" size={170} c={W(0.55 + 0.35 * Math.sin(t * 7))} />}
      {t >= guess && t < p23 - 1.2 && <Pulse x={RX} y={Y} t={t} at={guess} c={C.peach} R={300} n={3} />}
      <Charge x={RX} y={Y} t={t} end={p23} d={1.2} c={POS} R={420} />
      {t >= p23 && <g transform={`translate(${RX},${Y + 40}) scale(${s}) translate(${-RX},${-Y - 40})`}><Big x={RX} y={Y + 46} s={`${Q.varShare}%`} size={130} c={POS} /></g>}
      {t >= p23 && <Rings x={RX} y={Y} t={t} at={p23} c={POS} R={420} n={4} />}
      {t >= pc && <Halo x={RX} y={Y} t={t} at={pc} c={POS} r0={R} R={120} />}
      <Pop x={RX} y={780} t={t} at={nq - 0.1}><Pill x={RX} y={780 + drift(t, 1, 3)} s="of the movement" bg={POS} size={38} /></Pop>
      <Link x1={LX + R + 50} y1={Y} x2={RX - R - 50} y2={Y} t={t} at={inside} d={0.5} c={W(0.6)} />
      <Lb x={960} y={Y - 20} s="vs" size={34} c={W(0.6)} o={rp(t, inside, 0.3)} />
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={nq + 0.05} x={RX} y={130} h={44} />
  </>;
};

// ── x50 → joke · the "× normal" ruler (hi 60): needle sweeps 1 → 50 and lands on "fifty"; a fast GOLD news-minute ring vs a slow white ordinary-minute ring.
// b = [news, fifty, times, ordinary]
export const H4Fifty: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [news, fifty, times, ord] = b; const d = Math.max(0.6, fifty + 0.05 - 0.15); const v = Math.round(count(t, 0.15, d, Q.x, 1));
  return <Svg>
    <Rings x={960} y={470} t={t} at={0} c={GOLD} R={520} n={4} />
    <XMeter t={t} x={960} y={470} r={270} v={Q.x} from={1} at={0.15} d={d} hi={60} c={GOLD} showVal={false} e={rp(t, 0, 0.5)} />
    <Big x={960} y={700} s={`${t >= 0.15 + d ? "≈ " : ""}${v}×`} size={140} c={GOLD} o={rp(t, 0.1, 0.3)} />
    {t >= 0.15 + d && <WHalo x={960} y={655} w={360} h={150} t={t} at={0.15 + d} c={GOLD} />}
    {/* news minute (fast) vs ordinary minute (slow) */}
    <Pop x={270} y={430} t={t} at={news - 0.1}><g>
      <TickRing x={270} y={430} r={110} t={t} n={60} major={5} c={GOLD} spin={240} />
      <circle cx={270} cy={430} r={70 + 5 * Math.sin(t * 9)} fill="none" stroke={GOLD} strokeWidth={2.5} />
      <Pill x={270} y={620} s="a news minute" bg={GOLD} size={32} />
    </g></Pop>
    <Pop x={1650} y={430} t={t} at={ord - 0.1}><g>
      <TickRing x={1650} y={430} r={110} t={t} n={60} major={5} c={W(0.6)} spin={5} />
      <circle cx={1650} cy={430} r={70 + 2 * Math.sin(t * 1.2)} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={2} />
      <Pill x={1650} y={620} s="an ordinary one" size={32} />
    </g></Pop>
    <Link x1={390} y1={430} x2={700} y2={440} t={t} at={news + 0.2} d={0.4} c={GOLD} />
    <Link x1={1530} y1={430} x2={1230} y2={440} t={t} at={ord + 0.15} d={0.4} c={W(0.7)} />
    {t >= times && <Pulse x={960} y={470} t={t} at={times} c={GOLD} R={330} n={2} />}
    <Pop x={960} y={830} t={t} at={times}><Pill x={960} y={830} s="the movement per minute" size={34} /></Pop>
  </Svg>;
};

// ── joke → days · 17 hours = one long-haul flight: timeline Jan 2020 → Sep 2026 (17 h is a sub-pixel hairline at this scale, labelled), a plane flies a
// high dashed arc across it on joke2 (whoosh_slow); year ticks pop on "seven years".  b = [hours, joke2, flight, spread, seven, years]
export const H4Flight: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hrs, j2, flight, spread, seven, years] = b; const X0 = 220, X1 = 1700, Y = 700;
  const span = 6 + 8 / 12; const xOf = (yr: number) => X0 + ((yr - 2020) / span) * (X1 - X0);
  const arcP = (u: number) => [lerp(X0, X1, u), Y - 40 - Math.sin(u * Math.PI) * 420] as const;
  const fly = rp(t, j2, Math.max(1.2, years - j2 + 0.3), EIO); const [px, py] = arcP(fly); const [qx, qy] = arcP(Math.min(1, fly + 0.01));
  const ang = (Math.atan2(qy - py, qx - px) * 180) / Math.PI;
  const D = Array.from({ length: 61 }, (_, i) => { const [x, y] = arcP(i / 60); return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`; }).join(" ");
  const sp = rp(t, spread, 0.9, EIO);
  return <Svg>
    {/* timeline */}
    <line x1={X0} x2={lerp(X0, X1, rp(t, 0, 0.7, EZ))} y1={Y} y2={Y} stroke={W(0.6)} strokeWidth={2} />
    {Array.from({ length: 7 }, (_, i) => { const x = xOf(2020 + i); const e = rp(t, seven - 0.3 + i * 0.08, 0.35);
      return <g key={i} opacity={0.35 + 0.65 * e}><line x1={x} x2={x} y1={Y - 14} y2={Y + 14} stroke={W(0.7)} strokeWidth={2} />
        <Lb x={x + 4} y={Y + 56} s={String(2020 + i)} size={30} c={e > 0.5 ? "#fff" : W(0.6)} /></g>; })}
    <Lb x={X1} y={Y + 110} s={K.to} size={28} c={W(0.6)} a="end" o={rp(t, seven, 0.4)} />
    <Lb x={X0} y={Y + 110} s={K.from} size={28} c={W(0.6)} a="start" o={rp(t, 0.2, 0.4)} />
    {/* 17 h hairline + its spread (schematic, no values) */}
    <line x1={X0 + 1} x2={X0 + 1} y1={Y - 70} y2={Y} stroke={POS} strokeWidth={2.5} opacity={rp(t, 0.1, 0.3)} />
    <circle cx={X0 + 1} cy={Y - 70} r={22 + 3 * Math.sin(t * 4)} fill="none" stroke={POS} strokeWidth={2} opacity={rp(t, 0.1, 0.3) * (1 - sp * 0.7)} />
    {sp > 0 && <line x1={X0} x2={lerp(X0, X1, sp)} y1={Y - 8} y2={Y - 8} stroke={POS} strokeOpacity={0.55} strokeWidth={3} strokeDasharray="1 14" strokeLinecap="round" />}
    <Pop x={X0 + 150} y={Y - 140} t={t} at={0.05}><Pill x={X0 + 150} y={Y - 140 + drift(t, 0, 3)} s="17 hours" bg={POS} size={40} /></Pop>
    {t >= hrs && <Pulse x={X0} y={Y - 70} t={t} at={hrs} c={POS} R={160} n={2} />}
    {/* the flight */}
    <path d={D} fill="none" stroke={W(0.45)} strokeWidth={1.8} strokeDasharray="4 10" pathLength={1} opacity={rp(t, 0.3, 0.6)} />
    {t >= j2 && <path d={D} fill="none" stroke="#fff" strokeWidth={2.6} pathLength={1} strokeDasharray={`${fly} 1`} />}
    {<g transform={`translate(${px},${py}) rotate(${ang})`} opacity={rp(t, 0.3, 0.4)}>
      <path d="M26,0 L-18,-6 L-30,-22 L-38,-22 L-30,-5 L-34,0 L-30,5 L-38,22 L-30,22 L-18,6 Z" fill="#fff" />
      <path d="M2,-4 L-10,-30 L-18,-30 L-10,-4 M2,4 L-10,30 L-18,30 L-10,4" fill="#fff" />
    </g>}
    <g opacity={1 - rp(t, j2, 0.5)}><Big x={960} y={420} s={`${Q.hours} h`} size={170} c={POS} /></g>
    <Pop x={960} y={140} t={t} at={flight - 0.15}><Pill x={960} y={140} s="one long-haul flight" size={44} /></Pop>
    <Pop x={1420} y={Y - 140} t={t} at={seven - 0.1}><Pill x={1420} y={Y - 140 + drift(t, 2, 3)} s="almost 7 years" size={40} /></Pop>
    {t >= years && <Halo x={1420} y={Y - 140} t={t} at={years} c="#fff" r0={60} R={90} />}
  </Svg>;
};

// ── days → fear · the typical DAILY Nasdaq move (frame medians, "~", TO SCALE): ordinary day 0.79 (white) with a dashed reference; Fed 1.26 (TEAL) and jobs 1.22
// (mint) grow on their words (p55 = pill_up: Fed bar shoots on the cue, "+55%" on "fifty-five"); p10 = inflation 0.88 (GOLD) + "+10%".
// b = [minutes, p55, fed, jobs, fiftyfive, p10, inflation, ten]
export const H4Days: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mins, p55, fed, jobs, f55, p10, infl, ten] = b; const Y0 = 800, KP = 380; const M = Q.dayMedian;
  const bars = [{ k: "no release", v: M.none, c: "#fff", at: 0.15 }, { k: "inflation", v: M.cpi, c: GOLD, at: p10 }, { k: "jobs", v: M.jobs, c: POS, at: jobs - 0.1 }, { k: "Fed", v: M.fed, c: TEAL, at: p55 }];
  const xs = [460, 800, 1140, 1480]; const refY = Y0 - M.none * KP;
  return <>
    <Svg>
      <line x1={300} x2={lerp(300, 1640, rp(t, 0, 0.6, EZ))} y1={Y0} y2={Y0} stroke={W(0.6)} strokeWidth={2} />
      <line x1={300} x2={1640} y1={refY} y2={refY} stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="6 8" opacity={rp(t, 0.8, 0.5)} />
      <Lb x={1660} y={refY + 10} s="ordinary" size={28} c={W(0.6)} a="start" o={rp(t, 0.8, 0.5)} />
      {bars.map((B, i) => { const g = rp(t, B.at, 0.6, EIO); if (t < B.at - 0.05) return <rect key={i} x={xs[i] - 75} y={Y0 - 60} width={150} height={60} rx={6} fill="none" stroke={W(0.25)} strokeDasharray="4 6" />;
        const h = B.v * KP * g; return <g key={i}>
          <rect x={xs[i] - 75} y={Y0 - h} width={150} height={h} rx={6} fill={B.c} fillOpacity={0.18} stroke={B.c} strokeWidth={2.4} />
          <rect x={xs[i] - 81} y={Y0 - h - 6} width={162} height={h + 6} rx={9} fill="none" stroke={B.c} strokeOpacity={0.12} strokeWidth={8} />
          <line x1={xs[i] - 75} x2={xs[i] + 75} y1={Y0 - h} y2={Y0 - h} stroke="#fff" strokeWidth={3} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} />
          <Big x={xs[i]} y={Y0 - h - 26} s={`~${(B.v * g).toFixed(2)}%`} size={48} c={B.c} />
          <Lb x={xs[i]} y={Y0 + 48} s={B.k} size={32} c={W(0.85)} />
          {t >= B.at + 0.6 && <WHalo x={xs[i]} y={Y0 - h / 2} w={150} h={h} t={t} at={B.at + 0.6} c={B.c} R={60} />}
        </g>; })}
      {/* brackets */}
      {t >= f55 - 0.1 && <path d={`M1060,${Y0 - M.fed * KP - 110} L1060,${Y0 - M.fed * KP - 130} L1560,${Y0 - M.fed * KP - 130} L1560,${Y0 - M.fed * KP - 110}`} fill="none" stroke={POS} strokeWidth={2.4} opacity={rp(t, f55 - 0.1, 0.3)} />}
      <Pop x={1310} y={Y0 - M.fed * KP - 180} t={t} at={f55 - 0.05}><Pill x={1310} y={Y0 - M.fed * KP - 180} s={`+${Q.dayFedJobs}% bigger`} bg={POS} size={44} /></Pop>
      {t >= f55 && <Rings x={1310} y={Y0 - M.fed * KP - 180} t={t} at={f55} c={POS} R={260} n={3} />}
      <Pop x={800} y={Y0 - M.cpi * KP - 120} t={t} at={ten - 0.1}><Pill x={800} y={Y0 - M.cpi * KP - 120} s={`+${Q.dayCpi}%`} bg={GOLD} size={44} /></Pop>
      {t >= ten && <Pulse x={800} y={Y0 - M.cpi * KP - 120} t={t} at={ten} c={GOLD} R={180} n={2} />}
      {t >= p55 && <Pulse x={xs[3]} y={Y0 - M.fed * KP} t={t} at={p55} c={TEAL} R={200} n={2} />}
      {/* one day glyph */}
      <Pop x={420} y={170} t={t} at={mins - 0.2}><g>
        <TickRing x={420} y={170} r={62} t={t} n={24} major={6} c={W(0.5)} spin={8} />
        <circle cx={420} cy={170} r={44} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} pathLength={1} strokeDasharray={`${c01((t - mins) / 1.5)} 1`} />
        <Lb x={530} y={182} s="the whole day" size={32} c="#fff" a="start" />
      </g></Pop>
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={0.2} x={880} y={170} h={44} />
  </>;
};

// ── fear → hook · first 15 min after an inflation report, typical Nasdaq move by YEAR (TO SCALE; 2020 0.16% & 2022 1.78% spoken, the rest frame "~").
// y20 = 2020 column lights, bar grows on "moved", value on "zero point one six"; nobody = "nobody cared"; y22 = riser charge → coral 2022 bar SLAMS; value on
// "one point seven eight"; x11 = "11×" heavy bracket; now = other years grow (pluck_down) + mint 0.3–0.4 band; stamp "2022 ≠ TODAY"; joke3 = "sample" outline
// (record_scratch shake), "isn't" strikes it; joke4 = "outlier" pill, the outline slides off on "clothes".
// b = [afraid, y20, fifteen, inflation, moved, zero, six, nobody, y22, one, eight, x11, now, three, four, stamp, edge, market, exists, joke3, isnt, joke4, clothes, hook]
export const H4Years: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [afraid, y20, fif, infl, moved, zero, six, nobody, y22, one, eight, x11, now, three, four, stamp, edge, market, exists, joke3, isnt, joke4, clothes, hook] = b;
  const Y0 = 800, KP = 320, X0 = 380, DX = 196; const ys = Q.years; const xOf = (i: number) => X0 + i * DX;
  const h = (v: number) => v * KP; const i20 = 0, i22 = 2;
  const sh = shake(t, y22, 16) + shake(t, joke3, 12);
  const ghost = rp(t, exists - 0.2, 0.6); const sampleIn = rp(t, joke3, 0.35, EZ); const sampleOff = rp(t, clothes - 0.2, 0.9, EIO);
  const g22 = t < y22 ? 0 : Math.min(1, back(t, y22));
  const v22 = count(t, one, Math.max(0.4, eight - one + 0.1), ys[2].v);
  const v20 = count(t, zero, Math.max(0.4, six - zero + 0.1), ys[0].v);
  const top22 = Y0 - h(ys[2].v);
  return <>
    <Svg>
      <g transform={`translate(${sh},0)`}>
        <line x1={X0 - 120} x2={lerp(X0 - 120, xOf(6) + 120, rp(t, 0, 0.7, EZ))} y1={Y0} y2={Y0} stroke={W(0.6)} strokeWidth={2} />
        {ys.map((Y, i) => { const lab = rp(t, 0.2 + i * 0.12, 0.4);
          const at = i === i20 ? moved - 0.1 : i === i22 ? y22 : now + (i === 1 ? 0 : i - 2) * 0.12;
          const g = i === i22 ? g22 : rp(t, at, 0.55, EIO); const hh = h(Y.v) * g; const x = xOf(i);
          const col = i === i22 ? NEG : i === i20 ? "#fff" : i >= 3 ? POS : W(0.7); const dim = i === i22 ? 1 - 0.75 * ghost : 1;
          const lit = i === i20 ? rp(t, y20, 0.3) * (1 - rp(t, y22, 0.4)) : 0;
          return <g key={Y.y}>
            {lit > 0 && <rect x={x - 80} y={Y0 - 300} width={160} height={300} rx={10} fill="#fff" fillOpacity={0.05 * lit} stroke="#fff" strokeOpacity={0.4 * lit} strokeDasharray="4 6" />}
            {hh <= 0.5 && <rect x={x - 62} y={Y0 - 24} width={124} height={24} rx={5} fill="none" stroke={W(0.3)} strokeDasharray="4 6" opacity={lab} />}
            {hh > 0.5 && <g opacity={dim}>
              <rect x={x - 62} y={Y0 - hh} width={124} height={hh} rx={5} fill={col} fillOpacity={0.18} stroke={col} strokeWidth={2.4} strokeDasharray={i === i22 && ghost > 0.5 ? "6 7" : undefined} />
              <line x1={x - 62} x2={x + 62} y1={Y0 - hh} y2={Y0 - hh} stroke="#fff" strokeWidth={3} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} />
            </g>}
            <Lb x={x} y={Y0 + 50} s={String(Y.y)} size={32} c={i === i22 && t >= y22 ? NEG : lit > 0.5 ? "#fff" : W(0.7)} o={lab} />
          </g>; })}
        {/* 2022 charge (riser) */}
        <Charge x={xOf(i22)} y={Y0 - 200} t={t} end={y22} d={1} c={NEG} R={360} />
        {t >= y22 && <Rings x={xOf(i22)} y={top22} t={t} at={y22} c={NEG} R={380} n={4} />}
        {/* values */}
        {t >= zero && <Big x={xOf(i20)} y={Y0 - h(ys[0].v) - 30} s={`${v20.toFixed(2)}%`} size={64} c="#fff" />}
        {t >= six + 0.1 && <WHalo x={xOf(i20)} y={Y0 - h(ys[0].v) - 52} w={190} h={70} t={t} at={six + 0.1} c="#fff" R={70} />}
        {t >= one && <Big x={xOf(i22)} y={top22 - 30} s={`${v22.toFixed(2)}%`} size={84} c={NEG} o={1 - 0.6 * ghost} />}
        {/* "sample" outline (joke3 → slides off on "clothes") */}
        {sampleIn > 0 && <g opacity={sampleIn * (1 - sampleOff)} transform={`translate(${sampleOff * 160},${-sampleOff * 260}) rotate(${sampleOff * 14},${xOf(i22)},${top22})`}>
          <rect x={xOf(i22) - 90} y={top22 - 110} width={180} height={h(ys[2].v) + 110} rx={14} fill="none" stroke="#fff" strokeWidth={2.4} strokeDasharray="10 8" />
          <Pill x={xOf(i22)} y={top22 - 140} s="sample" size={34} />
          {t >= isnt && <line x1={xOf(i22) - 70} x2={xOf(i22) - 70 + 140 * rp(t, isnt, 0.3, EIO)} y1={top22 - 132} y2={top22 - 152} stroke={NEG} strokeWidth={5} strokeLinecap="round" />}
        </g>}
      </g>
      {/* x11 bracket */}
      {t >= x11 - 0.05 && <path d={`M${xOf(i20)},${Y0 - h(ys[0].v) - 100} L${xOf(i20)},${top22 - 30} L${xOf(i22) - 100},${top22 - 30}`} fill="none" stroke={NEG} strokeWidth={2.6} pathLength={1} strokeDasharray={`${rp(t, x11 - 0.05, 0.35)} 1`} opacity={1 - 0.6 * ghost} />}
      {t >= x11 && <g transform={`translate(560,${top22 + 110}) scale(${slam(t, x11)}) translate(-560,${-(top22 + 110)})`} opacity={1 - 0.5 * ghost}>
        <Lb x={560} y={top22 + 50} s="more than" size={30} c={W(0.75)} /><Big x={560} y={top22 + 150} s={`${Q.x11}×`} size={110} c={NEG} /></g>}
      {/* the band 0.3–0.4 */}
      {t >= three - 0.2 && <g opacity={rp(t, three - 0.2, 0.4)}>
        <rect x={xOf(3) - 90} y={Y0 - h(Q.nowHi)} width={xOf(6) - xOf(3) + 180} height={h(Q.nowHi) - h(Q.nowLo)} fill={POS} fillOpacity={0.08 + 0.04 * Math.sin(t * 3)} />
        <line x1={xOf(3) - 90} x2={xOf(6) + 90} y1={Y0 - h(Q.nowHi)} y2={Y0 - h(Q.nowHi)} stroke={POS} strokeWidth={1.6} strokeDasharray="5 6" />
        <line x1={xOf(3) - 90} x2={xOf(6) + 90} y1={Y0 - h(Q.nowLo)} y2={Y0 - h(Q.nowLo)} stroke={POS} strokeWidth={1.6} strokeDasharray="5 6" /></g>}
      <Pop x={(xOf(3) + xOf(6)) / 2} y={Y0 - h(Q.nowHi) - 80} t={t} at={three - 0.1}><Pill x={(xOf(3) + xOf(6)) / 2} y={Y0 - h(Q.nowHi) - 80 + drift(t, 1, 3)} s={`${Q.nowLo}–${Q.nowHi}%`} bg={POS} size={48} /></Pop>
      {t >= four && <Pulse x={(xOf(3) + xOf(6)) / 2} y={Y0 - h(Q.nowHi) - 80} t={t} at={four} c={POS} R={200} n={2} />}
      {t >= now && <Rings x={xOf(4)} y={Y0} t={t} at={now} c={POS} R={300} n={2} />}
      {t >= market && t < joke3 && <Pulse x={(xOf(3) + xOf(6)) / 2} y={Y0 - 60} t={t} at={market} c={POS} R={260} n={2} />}
      {/* captions */}
      <Pop x={560} y={140} t={t} at={fif - 0.1} out={y22 - 0.2}><Pill x={560} y={140} s="first 15 min" bg={GOLD} size={38} /></Pop>
      <Pop x={900} y={140} t={t} at={infl - 0.1} out={y22 - 0.2}><Chip x={900} y={140} s="inflation report" t={t} size={34} on={0.5} c={GOLD} /></Pop>
      <Pop x={xOf(0) + 40} y={Y0 - 180} t={t} at={nobody - 0.05} out={y22 - 0.2}><Pill x={xOf(0) + 40} y={Y0 - 180 + drift(t, 0, 3)} s="nobody cared" size={36} /></Pop>
      {t >= nobody && t < y22 && ["z", "z", "z"].map((z, i) => { const ph = ((t - nobody) * 0.6 + i / 3) % 1; return <text key={i} x={xOf(0) + 140 + i * 24 + ph * 30} y={Y0 - 230 - ph * 120} fill={W(0.7)} fontFamily={display} fontSize={30 + i * 6} opacity={1 - ph}>{z}</text>; })}
      <Pop x={xOf(i22) + 210} y={top22 + 90} t={t} at={edge - 0.05} out={exists}><Pill x={xOf(i22) + 210} y={top22 + 90} s="edge measured here" size={32} /></Pop>
      <Pop x={xOf(i22) + 230} y={top22 + 120} t={t} at={joke4 - 0.05}><Pill x={xOf(i22) + 230} y={top22 + 120 + drift(t, 2, 3)} s="outlier" bg={NEG} size={48} /></Pop>
      {t >= joke4 && <Rings x={xOf(i22) + 230} y={top22 + 120} t={t} at={joke4} c={NEG} R={220} n={3} />}
      <Stamp x={1420} y={200} t={t} at={stamp} s="2022 ≠ TODAY" c={C.peach} size={54} />
      {/* riser into the hook */}
      <Charge x={960} y={480} t={t} end={hook} d={1.6} c={C.peach} R={620} />
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={afraid} x={1640} y={Y0 + 60} h={40} />
  </>;
};

// ── hook → end · "?" + the 10 markets flicker on (which are still listening?).  b = [markets, still, listening]
export const H4Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mk, still, lis] = b;
  return <Svg>
    <Rings x={1450} y={430} t={t} at={0} c={C.peach} R={520} n={4} />
    <QMark t={t} x={1450} y={430} size={300} at={0} fs={false} />
    {K.markets.map((m, i) => { const x = i < 5 ? 330 : 720, y = 200 + (i % 5) * 130; const at = mk - 0.2 + i * 0.07; const fl = t >= lis ? 0.6 + 0.4 * Math.sin(t * 14 + i * 2.1) : 1;
      return <g key={m} opacity={fl}><Pop x={x} y={y} t={t} at={at}><Chip x={x} y={y + drift(t, i, 3)} s={m} t={t} size={34} on={t >= still + i * 0.05 ? 0.8 : 0.2} c={i >= 4 && i <= 5 || i >= 8 ? TEAL : i === 6 || i === 7 ? GOLD : POS} /></Pop>
        {t >= lis && <Pulse x={x} y={y} t={t} at={lis + i * 0.04} c={W(0.7)} R={90} n={1} />}</g>; })}
    <Link x1={900} y1={430} x2={1180} y2={430} t={t} at={still} d={0.4} c={C.peach} />
  </Svg>;
};
