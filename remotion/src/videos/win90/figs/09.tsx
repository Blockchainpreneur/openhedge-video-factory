// WIN90 v1 · 09_finale — native figures (filter-free). The answer: paper 92.5 · provable (spoken) 81.3 · break-even 83.3; "?" → "!" on `answer`;
// 83 = geometry (coin field, 5 of 6) + the rest = the candle (Candle1m, order "?", then order A = the real, expensive order); Renaissance quote card
// 50.75% vs the 90% claim → "win rate ≠ score"; the rule stamp; the fine print; the three verdicts; credit; the promises; the 4 checks.
// Printed numbers: 92.5 / 81.3 / 83.3 / 83 / 83.0 / 90 / 89–91 / 50.75 / 2019 / 25 / 5 / 10th / 2020…2026 (SRC, EXT, narration). Nothing else.
// No OpenHedge logo in this act (Renaissance appears only inside the thin-line quote card). No coral-free rule here (finale): coral = the candle's hidden order / losses.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, POS, NEG, GOLD, TEAL, LILAC, C, display, Pulse, Link, TickRing, arc, count, Strike, rng,
  Candle1m, CoinField, NumLine, pc } from "../motifs";
import { QMark, Promises4 } from "../story";
import { Pop, PPill } from "../../knew/figs/08";
import { Ck } from "../../knew/figs/03";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { SRC, EXT } from "../data";

const M = SRC.math, K = SRC.candle, T = SRC.test, CO = SRC.coin;

// ───────── local glyphs ─────────
/** Coral X badge. */
export const Xk09: React.FC<{ x: number; y: number; r?: number; e?: number; c?: string }> = ({ x, y, r = 24, e = 1, c = NEG }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${e})`}><circle r={r} fill={c} /><path d={`M${-r * 0.36},${-r * 0.36} L${r * 0.36},${r * 0.36} M${r * 0.36},${-r * 0.36} L${-r * 0.36},${r * 0.36}`} stroke="#0A0A0A" strokeWidth={r * 0.2} strokeLinecap="round" /></g>;

/** A rate ring 0–100 (no break-even tick): 100 ticks, arc to v (counts from `at` over `d`, lands exactly), centre value. */
export const RateRing09: React.FC<{ t: number; x: number; y: number; r: number; v: number; at: number; d?: number; c?: string; dec?: number; size?: number; e?: number; dash?: boolean }> =
  ({ t, x, y, r, v, at, d = 0.8, c = "#fff", dec = 0, size = 80, e = 1, dash }) => {
  const cur = count(t, at, d, v); const P = (f: number, rr: number) => [x + Math.sin(f * 2 * Math.PI) * rr, y - Math.cos(f * 2 * Math.PI) * rr] as const;
  return <g opacity={c01(e * 2)}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.45)" stroke={W(0.2)} strokeWidth={1.4} />
    {Array.from({ length: 100 }, (_, i) => { const a = P(i / 100, r - 8), b = P(i / 100, r - (i % 10 ? 18 : 30)); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={i < cur ? c : W(i % 10 ? 0.2 : 0.45)} strokeWidth={i % 10 ? 1.2 : 2} />; })}
    {cur > 0.05 && <g><path d={arc(x, y, r * 0.8, 0, Math.min(0.9999, cur / 100))} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeDasharray={dash ? "10 8" : undefined} />
      <path d={arc(x, y, r * 0.8, 0, Math.min(0.9999, cur / 100))} fill="none" stroke={c} strokeOpacity={0.14} strokeWidth={16} /></g>}
    {t >= at && <text x={x} y={y + size * 0.34} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={size} fontWeight={300} letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{`${cur.toFixed(dec)}%`}</text>}
  </g>;
};

/** Thin-line comment card ("a viewer", no handle, no avatar). */
export const CmtCard09: React.FC<{ x: number; y: number; w: number; lines: string[]; size?: number; o?: number; s?: number }> = ({ x, y, w, lines, size = 34, o = 1, s = 1 }) => {
  const h = 70 + lines.length * (size + 16);
  return <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="rgba(4,9,13,0.72)" stroke={W(0.6)} strokeWidth={2} />
    <path d={`M${-w / 2 + 60},${h / 2} l18,26 l18,-26`} fill="rgba(4,9,13,0.72)" stroke={W(0.6)} strokeWidth={2} />
    <text x={-w / 2 + 28} y={-h / 2 + 40} fill={W(0.55)} fontFamily={display} fontSize={28}>a viewer</text>
    {lines.map((l, i) => <text key={i} x={-w / 2 + 28} y={-h / 2 + 52 + (i + 1) * (size + 16)} fill="#fff" fontFamily={display} fontSize={size}>{l}</text>)}
  </g>;
};

/** Mini 1-minute candle glyph (no level lines): wick + body; `q` = coral "?" beside it. */
const MiniCandle: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; t: number }> = ({ x, y, s = 1, c = POS, o = 1, t }) =>
  <g transform={`translate(${x},${y + Math.sin(t * 1.6) * 3}) scale(${s})`} opacity={o}>
    <line x1={0} x2={0} y1={-80} y2={80} stroke="#fff" strokeWidth={3} />
    <rect x={-28} y={-44} width={56} height={84} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={2.6} />
  </g>;

/** Glass crack (coral) drawn from (x,y). */
const Crack: React.FC<{ x: number; y: number; e: number; s?: number }> = ({ x, y, e, s = 1 }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {["M0,0 L-60,-40 L-90,-120 L-150,-170", "M0,0 L70,-30 L110,-110 L190,-150", "M0,0 L-50,60 L-130,90 L-170,160", "M0,0 L40,80 L120,110 L150,190", "M-60,-40 L-120,-30", "M70,-30 L130,10", "M-50,60 L-40,130"].map((d, i) =>
      <path key={i} d={d} fill="none" stroke={i < 4 ? NEG : W(0.6)} strokeWidth={i < 4 ? 3.4 : 1.8} strokeLinejoin="round" pathLength={1} strokeDasharray={`${c01(e * 1.6 - i * 0.08)} 1`} />)}
    <circle r={10 * e} fill={NEG} />
  </g>;

// ═════════ ans · paper · proof · be (riser → answer): is he better? a number line 75–95: claim band 89–91 (TEAL), 92.5 on paper (mint, pill_up),
//   81.3 provable (coral, pill_down, spoken), 83.3 break-even (gold, ding_low); the "?" grows over the dimmed line into the answer cue.
//   b = [paper, ninety-two, proof, eighty-one, be, eighty-three, answer]
export const Trio09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const NX = 200, NW = 1520, lo = 75, hi = 95; const X = (v: number) => NX + ((v - lo) / (hi - lo)) * NW; const Y = 560;
  const qa = b[6] - 1.6; const dm = 1 - 0.85 * rp(t, qa, 1.0, EIO); const top = 1 - rp(t, b[0] - 0.2, 0.5);
  const marks = [
    { v: SRC.claim.win, s: `${SRC.claim.lo}–${SRC.claim.hi}`, c: TEAL, at: 0.4, up: false, band: [SRC.claim.lo, SRC.claim.hi] as [number, number] },
    { v: K.optWin, s: pc(K.optWin), c: POS, at: b[0], up: true },
    { v: T.win, s: pc(T.win), c: NEG, at: b[2], up: false },
    { v: M.be, s: pc(M.be), c: GOLD, at: b[4], up: true },
  ];
  return <Svg>
    {/* ans: the impossible question, recalled: his 90% vs the 50.75% ring, "?" between */}
    <g opacity={rp(t, 0.05, 0.4) * top}>
      <Big x={700} y={230} s={pc(SRC.claim.win)} size={96} c={TEAL} />
      <Big x={1220} y={230} s={pc(EXT.ren.right)} size={96} c="#fff" />
      <text x={960} y={226} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={110} fontWeight={300}>?</text>
      <Link x1={830} y1={200} x2={900} y2={200} t={t} at={0.3} d={0.3} c={W(0.5)} packet={false} />
      <Link x1={1020} y1={200} x2={1060} y2={200} t={t} at={0.3} d={0.3} c={W(0.5)} packet={false} />
    </g>
    <g opacity={dm}>
      <TickRing x={960} y={Y} r={760} t={t} n={180} major={18} c={W(0.08)} spin={1.5} />
      <NumLine t={t} x={NX} y={Y} w={NW} lo={lo} hi={hi} marks={marks} />
      <PPill x={X(SRC.claim.win)} y={810} s="his claim" t={t} at={0.6} bg={TEAL} size={30} />
      <PPill x={X(K.optWin)} y={330} s="on paper" t={t} at={b[0] + 0.1} bg={POS} size={34} />
      {t >= b[0] && <Pulse x={X(K.optWin)} y={Y} t={t} at={b[0]} c={POS} R={200} n={2} />}
      <Link x1={X(K.optWin)} y1={Y + 26} x2={X(T.win) + 20} y2={Y + 30} t={t} at={b[2]} d={0.55} c={NEG} bend={-0.25} />
      <PPill x={X(T.win)} y={810} s="provable" t={t} at={b[2] + 0.15} bg={NEG} size={34} />
      {t >= b[3] && <Rings x={X(T.win)} y={Y} t={t} at={b[3]} c={NEG} R={160} n={2} />}
      <PPill x={X(M.be)} y={330} s="break-even" t={t} at={b[4] + 0.1} bg={GOLD} size={34} />
      {t >= b[5] && <Rings x={X(M.be)} y={Y} t={t} at={b[5]} c={GOLD} R={180} n={2} />}
    </g>
    {/* riser: the "?" grows over the line; it flips to "!" in the next spec exactly on `answer` */}
    {t >= qa && <QMark t={t} x={960} y={300} size={260} at={qa} fs={false} />}
  </Svg>;
};

// ═════════ answer · big_reveal: "?" → "!" (mint) exactly on the cue; rays + rings; "90%" (his claim, TEAL) → "where from?".  b = [ninety]
export const Answer09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <Rays x={960} y={300} t={t} at={0.02} c={POS} n={22} r0={170} r1={320} />
  <Rings x={960} y={300} t={t} at={0} c={POS} R={460} n={3} />
  <TickRing x={960} y={300} r={230} t={t} n={90} major={9} c={W(0.35)} spin={12} e={rp(t, 0, 0.5)} />
  <QMark t={t + 1.6} x={960} y={300} size={260} at={0} bang={1.6} fs={false} />
  <Pop x={960} y={640} t={t} at={b[0] - 0.15}><Big x={960} y={690} s={pc(SRC.claim.win)} size={130} c={TEAL} /></Pop>
  <PPill x={960} y={800} s="where from?" t={t} at={b[0] + 0.25} bg={C.peach} size={38} />
  <Link x1={960} y1={560} x2={960} y2={470} t={t} at={b[0] + 0.1} d={0.4} c={TEAL} />
</Svg>;

// ═════════ geo seal_press (83 = geometry: LILAC arc 0→83 + coin field "5 of 6") · candle glitch_down (coral arc 83→90 "the candle", Candle1m with "?")
//   · broker impact_metal (order A draws = the real order) · exp cash_register ("the expensive one").  b = [candle, never, order, broker, real, exp, expensive]
export const Geo09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x = 560, y = 470, r = 240; const g = rp(t, 0, 0.6, EIO); const cd = rp(t, b[0], 0.5, EIO);
  const P = (f: number, rr: number) => [x + Math.sin(f * 2 * Math.PI) * rr, y - Math.cos(f * 2 * Math.PI) * rr] as const;
  const k = t < 0.5 ? 1 + 0.12 * slam(t, 0.01) / 2.2 : 1; const gx = shake(t, b[0], 16); const coinOut = rp(t, b[0] - 0.1, 0.4);
  const lp = P(0.865, r + 80);
  return <Svg>
    <g transform={`translate(${x},${y}) scale(${k}) translate(${-x},${-y})`}>
      <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.45)" stroke={W(0.2)} strokeWidth={1.4} />
      {Array.from({ length: 100 }, (_, i) => { const a = P(i / 100, r - 8), bb = P(i / 100, r - (i % 10 ? 20 : 34));
        const col = i < 83 * g ? LILAC : i < 83 + 7 * cd && i >= 83 ? NEG : W(i % 10 ? 0.2 : 0.45);
        return <line key={i} x1={a[0]} y1={a[1]} x2={bb[0]} y2={bb[1]} stroke={col} strokeWidth={i % 10 ? 1.3 : 2.2} />; })}
      {g > 0 && <path d={arc(x, y, r * 0.8, 0, 0.83 * g)} fill="none" stroke={LILAC} strokeWidth={6} strokeLinecap="round" />}
      {cd > 0 && <g transform={`translate(${gx},0)`}><path d={arc(x, y, r * 0.8, 0.83, 0.83 + 0.07 * cd)} fill="none" stroke={NEG} strokeWidth={8} strokeLinecap="round" />
        <path d={arc(x, y, r * 0.8, 0.83, 0.83 + 0.07 * cd)} fill="none" stroke={NEG} strokeOpacity={0.18} strokeWidth={22} /></g>}
      <Big x={x} y={y + 40} s={`${CO.random.toFixed(0)}`} size={150} c={LILAC} />
      <Lb x={x} y={y + 100} s={`of ${SRC.claim.win}`} size={32} c={W(0.7)} o={rp(t, 0.3)} />
    </g>
    {/* the GEOMETRY stamp presses on the cue */}
    {t >= 0 && <g opacity={c01(t * 6)} transform={`translate(${x},${y + r + 80}) scale(${lerp(1.6, 1, rp(t, 0, 0.3, EIO))}) rotate(-4)`}>
      <rect x={-150} y={-34} width={300} height={68} rx={10} fill="rgba(4,9,13,0.8)" stroke={LILAC} strokeWidth={4} />
      <text y={14} textAnchor="middle" fill={LILAC} fontFamily={display} fontWeight={500} fontSize={40} letterSpacing="0.08em">GEOMETRY</text></g>}
    <Rings x={x} y={y} t={t} at={0} c={LILAC} R={360} n={3} />
    <PPill x={lp[0] - 10} y={lp[1]} s="the candle" t={t} at={b[0] + 0.1} bg={NEG} size={32} />
    {t >= b[0] && <Rings x={P(0.865, r * 0.8)[0]} y={P(0.865, r * 0.8)[1]} t={t} at={b[0]} c={NEG} R={160} n={2} />}
    {/* right: the coin field (5 of 6 hit the target first) → swapped for the candle */}
    <g opacity={1 - coinOut}>
      <CoinField t={t} x={1400} y={420} R={210} n={150} win={CO.random / 100} at={0.1} d={1.3} />
      <PPill x={1400} y={720} s={CO.odds} t={t} at={0.6} bg={LILAC} size={36} />
    </g>
    {cd > 0 && <g transform={`translate(${gx},0)`}>
      <Candle1m t={t - b[0]} x={1420} y={660} ppp={40} o={3} h={5} l={0} c={2} lab={false} order={t >= b[3] ? "A" : undefined} od={b[3] - b[0]} q={b[1] - b[0]} e={cd} />
    </g>}
    <Link x1={x + 60} y1={y - r - 20} x2={1250} y2={470} t={t} at={b[0] + 0.3} d={0.5} c={NEG} bend={-0.2} />
    <PPill x={1420} y={200} s="real order" t={t} at={b[3] - 0.05} size={38} />
    {t >= b[3] && <Rings x={1420} y={560} t={t} at={b[3]} c="#fff" R={300} n={3} />}
    <PPill x={1420} y={800} s="the expensive one" t={t} at={b[5] - 0.05} bg={NEG} size={36} />
    {t >= b[5] && <Pulse x={1420} y={800} t={t} at={b[5]} c={NEG} R={240} n={2} />}
  </Svg>;
};

/** Renaissance quote card (thin line, no photo, no logo). */
const QuoteCard09: React.FC<{ x: number; y: number; o?: number; dx?: number }> = ({ x, y, o = 1, dx = 0 }) =>
  <g opacity={o} transform={`translate(${x + dx},${y})`}>
    <rect x={-560} y={-110} width={1120} height={220} rx={20} fill="rgba(4,9,13,0.72)" stroke={W(0.6)} strokeWidth={2} />
    <text x={-520} y={-62} fill={W(0.45)} fontFamily={display} fontSize={80} fontWeight={300}>“</text>
    <text x={0} y={-22} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={48} fontWeight={300}>{`“right ${pc(EXT.ren.right)} of the time”`}</text>
    <text x={0} y={34} textAnchor="middle" fill={W(0.85)} fontFamily={display} fontSize={32}>Robert Mercer, Renaissance</text>
    <text x={0} y={80} textAnchor="middle" fill={W(0.55)} fontFamily={display} fontSize={28}>{`${EXT.ren.book} · ${EXT.ren.year}`}</text>
  </g>;

// ═════════ callback whoosh_reverse (quote card returns) · fifty-one: 50.75% rolls · bill coins_pour ("make billions") · score glass_crack (the 90% ring cracks,
//   "win rate ≠ score").  b = [fifty-one, bill, billions, score, never]
export const Callback09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cin = rp(t, 0, 0.55, EIO); const lx = 520, rx = 1400, ry = 600, rr = 160; const cr = rp(t, b[3], 0.5, EIO);
  const q = rng(907); const coins = Array.from({ length: 14 }, () => ({ x: lx - 130 + q() * 260, d: q() * 0.9, s: 0.7 + q() * 0.5 }));
  return <Svg>
    <QuoteCard09 x={960} y={200} o={cin} dx={lerp(-700, 0, cin)} />
    <Link x1={700} y1={320} x2={lx + 40} y2={ry - rr - 20} t={t} at={0.6} d={0.5} c={W(0.6)} />
    <RateRing09 t={t} x={lx} y={ry} r={rr} v={EXT.ren.right} at={b[0] - 0.1} d={0.8} dec={2} size={64} e={rp(t, 0.2, 0.6)} />
    <RateRing09 t={t} x={rx} y={ry} r={rr} v={SRC.claim.win} at={0.5} d={0.8} c={TEAL} size={70} e={rp(t, 0.4, 0.6)} dash />
    <PPill x={rx} y={ry - rr - 50} s="his claim" t={t} at={0.9} bg={TEAL} size={32} />
    {/* bill: coins pour into the 50.75% ring, "make billions" */}
    {t >= b[1] && coins.map((c, i) => { const u = c01((t - b[1] - c.d) / 0.9); if (u <= 0 || u >= 1) return null; const yy = lerp(330, ry, u * u);
      return <g key={i} transform={`translate(${c.x},${yy}) scale(${c.s})`} opacity={1 - u * 0.6}><circle r={20} fill="none" stroke={POS} strokeWidth={2.6} /><text y={9} textAnchor="middle" fill={POS} fontFamily={display} fontSize={26}>$</text></g>; })}
    <PPill x={lx} y={ry + rr + 60} s="make billions" t={t} at={b[2] - 0.15} bg={POS} size={38} />
    {t >= b[2] && <Pulse x={lx} y={ry} t={t} at={b[2]} c={POS} R={280} n={2} />}
    {/* score: the 90% ring cracks; the verdict between them */}
    <g opacity={1 - 0.35 * cr}><Crack x={rx + 30} y={ry - 30} e={cr} s={0.9} /></g>
    <PPill x={960} y={ry} s="win rate ≠ score" t={t} at={b[3] - 0.05} size={46} />
    {t >= b[4] && <Rings x={960} y={ry} t={t} at={b[4]} c="#fff" R={300} n={2} />}
  </Svg>;
};

// ═════════ rule (riser) → stamp seal_press: "one rule"; a wide stamp band across a ticked ring presses on the cue with both lines;
//   line 2 re-hits on "doesn't".  b = [stamp, the(2nd), doesnt, pay]
export const Rule09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 960, cy = 500; const build = rp(t, 0, Math.max(0.3, b[0]), EIO); const pr = t >= b[0] ? rp(t, b[0], 0.3, EIO) : 0; const sc = t >= b[0] ? lerp(1.5, 1, pr) : 1;
  const h2 = t >= b[2] ? 1 + 0.18 * Math.pow(1 - rp(t, b[2], 0.4, EIO), 2) : 1; const l2 = t >= b[2] ? 1 : 0.4;
  return <Svg>
    <PPill x={960} y={110} s="one rule" t={t} at={0.05} size={40} />
    <TickRing x={cx} y={cy} r={330} t={t * (1 + 5 * build * (1 - pr))} n={120} major={10} c={W(0.3 + 0.3 * build)} spin={8} e={build} />
    <circle cx={cx} cy={cy} r={290} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="3 9" transform={`rotate(${t * 10} ${cx} ${cy})`} />
    <MiniCandle x={cx} y={cy - 210} s={0.7} t={t} o={rp(t, 0.2, 0.5)} />
    {t >= b[0] && <Rings x={cx} y={cy} t={t} at={b[0]} c={POS} R={520} n={3} />}
    {t >= b[2] && <Rings x={cx} y={cy + 60} t={t} at={b[2]} c={NEG} R={480} n={3} />}
    {t >= b[3] && <Pulse x={cx} y={cy} t={t} at={b[3]} c={NEG} R={600} n={2} />}
    {t < b[0] && <rect x={cx - 700 * (1.3 - 0.3 * build)} y={cy - 120} width={1400 * (1.3 - 0.3 * build)} height={240} rx={18} fill="none" stroke={W(0.5 * build)} strokeWidth={2} strokeDasharray="6 10" />}
    {t >= b[0] && <g opacity={c01(pr * 3)} transform={`translate(${cx},${cy}) scale(${sc}) rotate(-3)`}>
      <rect x={-700} y={-120} width={1400} height={240} rx={18} fill="rgba(4,9,13,0.82)" stroke="#fff" strokeWidth={5} />
      <rect x={-684} y={-104} width={1368} height={208} rx={12} fill="none" stroke={W(0.4)} strokeWidth={2} />
      <text y={-28} textAnchor="middle" fill={POS} fontFamily={display} fontWeight={500} fontSize={60} letterSpacing="0.05em">THE CANDLE MAKES MONEY.</text>
      <g transform={`translate(0,66) scale(${h2})`} opacity={l2}><text y={0} textAnchor="middle" fill={NEG} fontFamily={display} fontWeight={500} fontSize={60} letterSpacing="0.05em">THE CANDLE DOESN’T PAY.</text></g>
    </g>}
  </Svg>;
};

// ═════════ fair (transition) · cfd paper_slide · disc blip · filt blip: "to be fair" + the viewer's card returns; three fine-print vignettes.
//   b = [cfd, CFD, disc, discretion, filt, filter]
export const Fair09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = [400, 960, 1520], cy = 520; const s1 = rp(t, b[0], 0.5, EIO);
  return <Svg>
    <PPill x={960} y={100} s="to be fair" t={t} at={0.05} size={38} />
    <CmtCard09 x={960} y={240} w={760} lines={["Risk 25 points to make 5", "One minute time frame"]} size={34} o={rp(t, 0.2, 0.5) * (1 - 0.5 * rp(t, b[0], 0.5))} />
    {X.map((x, i) => <circle key={i} cx={x} cy={cy} r={130} fill="none" stroke={W(0.3)} strokeWidth={1.6} strokeDasharray="4 10" opacity={rp(t, 0.3 + i * 0.12, 0.4)} transform={`rotate(${t * (i % 2 ? -12 : 12)} ${x} ${cy})`} />)}
    {/* 1 · CFD, other data feed: two feeds side by side, one dashed, packets at different speeds */}
    <g opacity={s1} transform={`translate(${lerp(500, 0, s1)},0)`}>
      <TickRing x={X[0]} y={cy} r={130} t={t} n={60} major={6} c={W(0.35)} spin={6} />
      {[0, 1].map((k) => { const yy = cy - 30 + k * 60; const ph = ((t * (k ? 0.55 : 0.8)) % 1); return <g key={k}>
        <line x1={X[0] - 100} x2={X[0] + 100} y1={yy} y2={yy} stroke={k ? TEAL : "#fff"} strokeWidth={2.6} strokeDasharray={k ? "8 8" : undefined} />
        <circle cx={X[0] - 100 + 200 * ph} cy={yy} r={8} fill={k ? TEAL : "#fff"} /></g>; })}
    </g>
    <PPill x={X[0]} y={740} s="CFD · other feed" t={t} at={b[1] - 0.2} size={32} />
    {/* 2 · discretion: a knob turned by hand (not in the rule) */}
    <g opacity={rp(t, b[2] - 0.1, 0.4)}>
      <TickRing x={X[1]} y={cy} r={130} t={t} n={60} major={6} c={W(0.35)} spin={-6} />
      <circle cx={X[1]} cy={cy} r={70} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
      <line x1={X[1]} y1={cy} x2={X[1] + Math.sin(Math.sin(t * 1.3) * 1.6) * 62} y2={cy - Math.cos(Math.sin(t * 1.3) * 1.6) * 62} stroke={C.peach} strokeWidth={5} strokeLinecap="round" />
      <circle cx={X[1]} cy={cy} r={8} fill={C.peach} />
    </g>
    {t >= b[2] && <Rings x={X[1]} y={cy} t={t} at={b[2]} c={C.peach} R={200} n={2} />}
    <PPill x={X[1]} y={740} s="discretion" t={t} at={b[3] - 0.2} size={32} />
    {/* 3 · unstated filters: a funnel, some dots pass, some are removed */}
    <g opacity={rp(t, b[4] - 0.1, 0.4)}>
      <TickRing x={X[2]} y={cy} r={130} t={t} n={60} major={6} c={W(0.35)} spin={6} />
      <path d={`M${X[2] - 80},${cy - 70} L${X[2] + 80},${cy - 70} L${X[2] + 16},${cy + 10} L${X[2] + 16},${cy + 70} L${X[2] - 16},${cy + 70} L${X[2] - 16},${cy + 10} Z`} fill="none" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
      {Array.from({ length: 6 }, (_, i) => { const ph = ((t * 0.7) + i / 6) % 1; const out = i % 2 === 1; const yy = cy - 110 + ph * 200; const xx = X[2] + (out && ph > 0.35 ? (i % 4 === 1 ? -1 : 1) * (ph - 0.35) * 260 : (i - 2.5) * 18 * (1 - c01(ph * 2)));
        return <circle key={i} cx={xx} cy={yy} r={7} fill={out && ph > 0.35 ? W(0.3) : "#fff"} opacity={1 - ph * 0.5} />; })}
    </g>
    {t >= b[4] && <Rings x={X[2]} y={cy} t={t} at={b[4]} c="#fff" R={200} n={2} />}
    <PPill x={X[2]} y={740} s="unstated filters" t={t} at={b[5] - 0.2} size={32} />
  </Svg>;
};

// ═════════ but impact_soft · coin coin · trap stamp: the testable version → 3 verdict cards: loses every year (7 equal dashed coral year slots, light in turn),
//   a coin beats it (83.0% > 81.3%), the classic trap (optimistic fills → 92.5%; "CLASSIC TRAP" stamp on "classic").
//   b = [loses, every, coin, trap, assumption, number, classic, trap2]
export const But09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const X = [380, 960, 1540], cy = 440; const hit = (at: number) => (t >= at ? 1 + 0.12 * Math.pow(1 - rp(t, at, 0.4, EIO), 2) : 1);
  const e3 = rp(t, b[3], 0.35, EZ); const st = rp(t, b[6], 0.3, EIO);
  return <Svg>
    <PPill x={960} y={100} s="testable version" t={t} at={0.05} size={38} />
    {t < 0.6 && <Rings x={960} y={100} t={t} at={0} c="#fff" R={300} n={2} />}
    {/* card 1 · loses every year */}
    <g opacity={rp(t, 0.1, 0.4)} transform={`translate(${X[0]},${cy}) scale(${hit(b[0])}) translate(${-X[0]},${-cy})`}>
      <circle cx={X[0]} cy={cy} r={190} fill="rgba(4,9,13,0.5)" stroke={W(0.25)} strokeWidth={1.5} />
      {T.years.map((yr, i) => { const xx = X[0] - 150 + i * 50; const lit = rp(t, b[0] + i * 0.12, 0.25);
        return <rect key={yr} x={xx - 16} y={cy - 70} width={32} height={140} rx={4} fill={NEG} fillOpacity={0.18 * lit} stroke={lit > 0.5 ? NEG : W(0.4)} strokeWidth={2} strokeDasharray="5 5" />; })}
      <Lb x={X[0] - 150} y={cy + 115} s={`${T.years[0]}`} size={28} c={W(0.7)} />
      <Lb x={X[0] + 150} y={cy + 115} s={`${T.years[6]}`} size={28} c={W(0.7)} />
    </g>
    <PPill x={X[0]} y={700} s="loses every year" t={t} at={b[1] - 0.1} bg={NEG} size={32} />
    <Xk09 x={X[0] + 150} y={cy - 150} r={26} e={rp(t, b[0], 0.3, EZ)} />
    {/* card 2 · a coin beats it */}
    <g opacity={rp(t, b[2] - 0.1, 0.35)} transform={`translate(${X[1]},${cy}) scale(${hit(b[2])}) translate(${-X[1]},${-cy})`}>
      <CoinField t={t} x={X[1]} y={cy - 20} R={150} n={72} win={CO.random / 100} at={b[2]} d={0.8} />
    </g>
    <g opacity={rp(t, b[2] + 0.3, 0.35)}>
      <Big x={X[1] - 20} y={710} s={pc(CO.random, 1)} size={60} c={LILAC} a="end" />
      <Lb x={X[1]} y={700} s=">" size={44} c="#fff" />
      <Big x={X[1] + 20} y={710} s={pc(CO.pivots)} size={60} c={NEG} a="start" />
    </g>
    <Xk09 x={X[1] + 150} y={cy - 150} r={26} e={rp(t, b[2] + 0.2, 0.3, EZ)} />
    {/* card 3 · the trap: the one assumption (optimistic fills inside the candle) reproduces his number */}
    {e3 > 0 && <g opacity={e3} transform={`translate(${X[2]},${cy}) scale(${lerp(1.5, 1, e3)}) translate(${-X[2]},${-cy})`}>
      <circle cx={X[2]} cy={cy} r={190} fill="rgba(4,9,13,0.5)" stroke={W(0.25)} strokeWidth={1.5} />
      <MiniCandle x={X[2] - 60} y={cy} t={t} s={1} c={POS} />
      <line x1={X[2] - 130} x2={X[2] + 20} y1={cy - 70} y2={cy - 70} stroke={POS} strokeWidth={2} strokeDasharray="8 6" />
      <text x={X[2] + 40} y={cy + 40} fill={C.peach} fontFamily={display} fontSize={120} fontWeight={300}>?</text>
    </g>}
    {t >= b[3] && <Rings x={X[2]} y={cy} t={t} at={b[3]} c={NEG} R={260} n={3} />}
    <PPill x={X[2]} y={cy - 230} s="optimistic fills" t={t} at={b[4] - 0.1} size={30} />
    <Pop x={X[2]} y={700} t={t} at={b[5] - 0.1}><Big x={X[2]} y={720} s={pc(K.optWin)} size={64} c={POS} /></Pop>
    {st > 0 && <g opacity={c01(st * 3)} transform={`translate(${X[2]},${cy + 10}) scale(${lerp(1.7, 1, st)}) rotate(-8)`}>
      <rect x={-215} y={-46} width={430} height={92} rx={10} fill="rgba(4,9,13,0.85)" stroke={NEG} strokeWidth={5} />
      <text y={16} textAnchor="middle" fill={NEG} fontFamily={display} fontWeight={500} fontSize={46} letterSpacing="0.06em">CLASSIC TRAP</text></g>}
    {t >= b[7] && <Pulse x={X[2]} y={cy} t={t} at={b[7]} c={NEG} R={300} n={2} />}
  </Svg>;
};

// ═════════ credit swell_air · research ding · thank sparkle: rule → test → public as a loop of three nodes; the loop closes mint on "research";
//   the viewer's "Thank me later" returns; "later" is struck, "now" pops.  b = [rule, tested, posted, check, research, thank, thankword, later, now]
export const Credit09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const N = [[560, 300], [1360, 300], [960, 620]] as const; const labs = ["rule", "test", "public"]; const at = [b[0], b[1], b[2]];
  const dimN = 1 - 0.7 * rp(t, b[5], 0.5); const ty = 470;
  return <Svg>
    <g opacity={dimN}>
      {N.map(([x, y], i) => { const e = rp(t, at[i] - 0.15, 0.4, EZ); return <g key={i} opacity={0.3 + 0.7 * e}>
        <TickRing x={x} y={y} r={110} t={t} n={60} major={6} c={W(0.4)} spin={i % 2 ? -6 : 6} />
        <circle cx={x} cy={y} r={80} fill="rgba(4,9,13,0.6)" stroke={e > 0.5 ? POS : W(0.4)} strokeWidth={2.6} />
        {i === 0 && <g>{[-24, 0, 24].map((d) => <line key={d} x1={x - 40} x2={x + 40} y1={y + d} y2={y + d} stroke="#fff" strokeWidth={2.4} />)}</g>}
        {i === 1 && <path d={arc(x, y, 44, 0, 0.75 * e + 0.01)} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" />}
        {i === 2 && <g><ellipse cx={x} cy={y} rx={48} ry={26} fill="none" stroke="#fff" strokeWidth={2.4} /><circle cx={x} cy={y} r={12} fill={POS} /></g>}
        <Ck x={x + 70} y={y - 70} r={22} e={rp(t, at[i], 0.3, EZ)} />
      </g>; })}
      {N.map(([x, y], i) => <PPill key={i} x={x} y={y + 150} s={labs[i]} t={t} at={at[i] - 0.1} size={34} />)}
      <Link x1={680} y1={300} x2={1240} y2={300} t={t} at={b[1]} d={0.5} c={POS} />
      <Link x1={1300} y1={400} x2={1050} y2={560} t={t} at={b[2]} d={0.5} c={POS} />
      <Link x1={870} y1={560} x2={620} y2={400} t={t} at={b[4]} d={0.5} c={POS} />
      {t >= b[3] && <Pulse x={N[2][0]} y={N[2][1]} t={t} at={b[3]} c={POS} R={220} n={2} />}
      <PPill x={960} y={420} s="research" t={t} at={b[4] - 0.05} bg={POS} size={40} />
      {t >= b[4] && <Rings x={960} y={420} t={t} at={b[4]} c={POS} R={420} n={3} />}
    </g>
    {/* thank: the viewer's card, "later" → "now" */}
    {t >= b[5] - 0.1 && <g opacity={rp(t, b[5] - 0.1, 0.35)} transform={`translate(0,${lerp(40, 0, rp(t, b[5] - 0.1, 0.5, EIO))})`}>
      <rect x={560} y={ty - 90} width={800} height={180} rx={20} fill="rgba(4,9,13,0.82)" stroke={W(0.7)} strokeWidth={2.2} />
      <text x={600} y={ty - 40} fill={W(0.55)} fontFamily={display} fontSize={28}>a viewer</text>
      <text x={1010} y={ty + 40} textAnchor="end" fill="#fff" fontFamily={display} fontSize={56} fontWeight={300}>Thank me</text>
      <text x={1030} y={ty + 40} fill="#fff" fontFamily={display} fontSize={56} fontWeight={300} opacity={1 - 0.5 * rp(t, b[7], 0.3)}>later</text>
    </g>}
    <Strike x={1100} y={ty + 22} w={150} t={t} at={b[7]} />
    {t >= b[5] && <Rays x={960} y={ty} t={t} at={b[5]} c={POS} n={20} r0={420} r1={160} />}
    <PPill x={960} y={250} s="thank you" t={t} at={b[6] - 0.1} bg={POS} size={40} />
    <PPill x={1180} y={680} s="now" t={t} at={b[8] - 0.1} bg={POS} size={46} />
    {t >= b[8] && <Rings x={1180} y={680} t={t} at={b[8]} c={POS} R={240} n={2} />}
  </Svg>;
};

// ═════════ prom whoosh · p1/p2/p3 confirm: the 4 promises; checks 1–3 with their answers (81.3% · 83.0% · the candle).
//   b = [p1, eighty-one, p2, eighty-three, p3, candle]
export const Prom09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [330, 750, 1170, 1590]; const ck = [b[0], b[2], b[4]];
  const focus = t < b[0] ? undefined : t < b[2] ? 0 : t < b[4] ? 1 : 2;
  return <>
    <Promises4 t={t} on={[0.02, 0.1, 0.18, 0.26]} check={ck} focus={focus} />
    <Svg>
      {ck.map((c, i) => t >= c ? <Rings key={i} x={xs[i]} y={470} t={t} at={c} c={POS} R={220} n={2} /> : null)}
      <Pop x={xs[0]} y={760} t={t} at={b[1] - 0.1}><Big x={xs[0]} y={790} s={pc(T.win)} size={72} c={NEG} /></Pop>
      <Pop x={xs[1]} y={760} t={t} at={b[3] - 0.1}><Big x={xs[1]} y={790} s={pc(CO.random, 1)} size={72} c={LILAC} /></Pop>
      <PPill x={xs[2]} y={770} s="the candle" t={t} at={b[5] - 0.1} bg={NEG} size={38} />
    </Svg>
  </>;
};

// ═════════ four pop · c1 c2 c3 tick · c4 punch: the 4 checks as a list of 4 rings lighting in turn; the right panel shows each check's glyph.
//   b = [four, c1, c2, c3, c4]
export const Four09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const ys = [250, 400, 550, 700]; const c = [b[1], b[2], b[3], b[4]]; const cur = c.filter((x) => t >= x).length - 1; const px = 1460, py = 450;
  const sx = shake(t, b[4], 12);
  const panel = (i: number) => { const e = rp(t, c[i] - 0.05, 0.35, EZ) * (cur === i ? 1 : 0);
    if (e <= 0) return null;
    return <g key={i} opacity={e} transform={`translate(${px},${py}) scale(${0.8 + 0.2 * e}) translate(${-px},${-py})`}>
      {i === 0 && <g><path d={arc(px, py, 170, 0, 0.833)} fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" /><circle cx={px} cy={py} r={170} fill="none" stroke={W(0.2)} />
        <Big x={px} y={py + 30} s={pc(M.be)} size={84} c={GOLD} /></g>}
      {i === 1 && <g><CoinField t={t} x={px} y={py} R={160} n={84} win={CO.random / 100} at={c[1]} d={0.7} /></g>}
      {i === 2 && <g><MiniCandle x={px - 40} y={py} t={t} s={1.3} c={POS} /><text x={px + 50} y={py + 50} fill={NEG} fontFamily={display} fontSize={150} fontWeight={300}>?</text></g>}
      {i === 3 && <g>{Array.from({ length: 10 }, (_, k) => <circle key={k} cx={px - 270 + k * 60} cy={py} r={k === 9 ? 22 : 12} fill={k === 9 ? POS : "none"} stroke={k === 9 ? POS : W(0.6)} strokeWidth={2.4} />)}
        <circle cx={px + 270} cy={py} r={42 + 4 * Math.sin(t * 5)} fill="none" stroke={POS} strokeWidth={2.4} />
        <Big x={px + 270} y={py + 130} s="10th" size={64} c={POS} /></g>}
    </g>; };
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <Pop x={px} y={py} t={t} at={b[0] - 0.1} o={cur < 0 ? 1 : 0}><Big x={px} y={py + 70} s="4" size={220} c="#fff" /></Pop>
      {cur < 0 && <TickRing x={px} y={py} r={190} t={t} n={80} major={4} c={W(0.4)} spin={10} e={rp(t, b[0] - 0.1, 0.6)} />}
      <PPill x={px} y={760} s="checks" t={t} at={b[0] + 0.3} size={36} />
      {[0, 1, 2, 3].map(panel)}
      {c.map((at, i) => t >= at ? <Rings key={i} x={px} y={py} t={t} at={at} c={i === 3 ? "#fff" : POS} R={i === 3 ? 380 : 260} n={i === 3 ? 3 : 2} /> : null)}
    </g>
    {SRC.checks.map((s, i) => { const lit = rp(t, c[i], 0.3, EZ); const e = rp(t, 0.1 + i * 0.1, 0.4, EZ); const y = ys[i];
      return <g key={i} opacity={e}>
        <circle cx={180} cy={y} r={40} fill={lit > 0.5 ? POS : "rgba(4,9,13,0.5)"} fillOpacity={lit > 0.5 ? 0.2 : 1} stroke={lit > 0.5 ? POS : W(0.45)} strokeWidth={2.6} />
        <text x={180} y={y + 14} textAnchor="middle" fill={lit > 0.5 ? POS : W(0.7)} fontFamily={display} fontSize={40}>{i + 1}</text>
        <text x={250} y={y + 15} fill="#fff" fillOpacity={0.4 + 0.6 * lit} fontFamily={display} fontSize={46} fontWeight={lit > 0.5 ? 400 : 300}>{s}</text>
        <Ck x={222} y={y - 30} r={16} e={lit} />
        {t >= c[i] && <Rings x={180} y={y} t={t} at={c[i]} c={POS} R={120} n={2} />}
      </g>; })}
    {cur >= 0 && <Link x1={860} y1={ys[cur]} x2={px - 220} y2={py} t={t} at={c[cur]} d={0.35} c={POS} />}
  </Svg>;
};

// ═════════ p4 click · next swell: the promises return, 1–3 checked; #4 (plug and play) checks on "Plus", pulses on "next".  b = [next]
export const PromEnd09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [330, 750, 1170, 1590];
  return <>
    <Promises4 t={t + 2} on={[0, 0, 0, 0]} check={[0, 0, 0, 2.05]} focus={3} />
    <Svg>
      {t < 1 && <Rings x={xs[3]} y={470} t={t} at={0.05} c={POS} R={260} n={3} />}
      <PPill x={xs[3]} y={770} s="next" t={t} at={b[0] - 0.1} bg={C.peach} size={40} />
      {t >= b[0] && <Pulse x={xs[3]} y={470} t={t} at={b[0]} c={C.peach} R={320} n={3} />}
      <g opacity={0.45}>
        <Big x={xs[0]} y={790} s={pc(T.win)} size={56} c={NEG} />
        <Big x={xs[1]} y={790} s={pc(CO.random, 1)} size={56} c={LILAC} />
        <Lb x={xs[2]} y={785} s="the candle" size={36} c={NEG} />
      </g>
    </Svg>
  </>;
};
