// TA v1 · 01_cold — the impossible question. 48,000,000 buy signals (golden-angle sunflower + indicator glyph orbit), the random twin,
// two curves ≈ the same, the gap-and-go crowd that lost to random, its mint mirror (the exact opposite), and the opponent "?".
// Also exports small glyph helpers reused by figs/02 and figs/03 (IndGlyph, Phone, Coin).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { TEAL, LILAC } from "../../gpt2/hooks";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, shake, PHYL } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, TwinRing, Crowd, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

/** Small indicator glyphs (no parameters printed): 0 RSI-like oscillator, 1 Bollinger envelope, 2 two moving averages, 3 Supertrend steps, 4 candles, 5 MACD histogram. s = half-size. */
export const IndGlyph: React.FC<{ k: number; x: number; y: number; s?: number; e?: number; o?: number; sw?: number }> = ({ k, x, y, s = 50, e = 1, o = 1, sw = 2 }) => {
  const N = 40; const u = (i: number) => i / N; const X = (i: number) => lerp(-s, s, u(i));
  const pts = (f: (v: number) => number) => Array.from({ length: N + 1 }, (_, i) => [X(i), f(u(i)) * s] as const);
  let body: React.ReactNode = null;
  if (k === 0) body = <>{[-0.45, 0.45].map((v) => <line key={v} x1={-s} x2={s} y1={v * s} y2={v * s} stroke={W(0.35)} strokeDasharray="2 5" />)}
    {dr(path(pts((v) => Math.sin(v * 13) * 0.62 * Math.cos(v * 2.2))), e, TEAL, sw)}</>;
  else if (k === 1) { const mid = (v: number) => -Math.sin(v * 5) * 0.25 + (v - 0.5) * -0.4; const wd = (v: number) => 0.28 + 0.18 * Math.sin(v * 9 + 1);
    body = <>{dr(path(pts((v) => mid(v) - wd(v))), e, LILAC, sw * 0.8)}{dr(path(pts((v) => mid(v) + wd(v))), e, LILAC, sw * 0.8)}{dr(path(pts((v) => mid(v) + Math.sin(v * 23) * 0.15)), e, "#fff", sw)}</>; }
  else if (k === 2) body = <>{dr(path(pts((v) => 0.3 - v * 0.55 + Math.sin(v * 6) * 0.12)), e, "#C9C2F2", sw)}{dr(path(pts((v) => 0.55 - v * 1.1 + Math.sin(v * 7) * 0.3 * (1 - v))), e, GOLD, sw)}</>;
  else if (k === 3) { const st = (v: number) => (v < 0.35 ? 0.45 : v < 0.7 ? -0.1 : -0.5);
    body = <>{dr(path(pts((v) => st(v) - 0.12 + Math.sin(v * 20) * 0.1)), e, "#fff", sw * 0.8)}
      {dr(path(pts((v) => (v < 0.5 ? st(v) + 0.25 : st(v) + 0.3))), e, POS, sw)}</>; }
  else if (k === 4) body = <>{Array.from({ length: 6 }, (_, i) => { const cx = lerp(-s * 0.8, s * 0.8, i / 5); const up = i % 3 !== 1; const m = Math.sin(i * 1.3) * 0.25 * s; const h = s * (0.25 + 0.15 * ((i * 7) % 3));
    return <g key={i} opacity={c01(e * 6 - i)}><line x1={cx} x2={cx} y1={m - h * 1.4} y2={m + h * 1.4} stroke={up ? POS : NEG} strokeWidth={1.4} /><rect x={cx - s * 0.08} y={m - h} width={s * 0.16} height={h * 2} fill="none" stroke={up ? POS : NEG} strokeWidth={sw * 0.8} /></g>; })}</>;
  else body = <>{<line x1={-s} x2={s} y1={0} y2={0} stroke={W(0.4)} />}{Array.from({ length: 12 }, (_, i) => { const v = Math.sin(i * 0.6 + 0.3) * 0.7 * s; return <line key={i} x1={lerp(-s * 0.9, s * 0.9, i / 11)} x2={lerp(-s * 0.9, s * 0.9, i / 11)} y1={0} y2={-v * c01(e * 12 - i)} stroke={v > 0 ? POS : NEG} strokeWidth={sw * 1.6} strokeLinecap="round" />; })}</>;
  return <g transform={`translate(${x},${y})`} opacity={o}>{body}</g>;
};

/** Thin phone outline (no app named). */
export const Phone: React.FC<{ x: number; y: number; w?: number; h?: number; e?: number; c?: string }> = ({ x, y, w = 200, h = 380, e = 1, c = W(0.8) }) =>
  <g transform={`translate(${x},${y})`} opacity={c01(e * 1.5)}>
    {dr(`M${-w / 2 + 30},${-h / 2} H${w / 2 - 30} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 30} V${h / 2 - 30} Q${w / 2},${h / 2} ${w / 2 - 30},${h / 2} H${-w / 2 + 30} Q${-w / 2},${h / 2} ${-w / 2},${h / 2 - 30} V${-h / 2 + 30} Q${-w / 2},${-h / 2} ${-w / 2 + 30},${-h / 2} Z`, e, c, 2.4)}
    <line x1={-22} x2={22} y1={-h / 2 + 18} y2={-h / 2 + 18} stroke={c} strokeWidth={3} strokeLinecap="round" opacity={e} />
  </g>;

/** Thin coin; `flip` = local time phase (it flips continuously after `at`). */
export const Coin: React.FC<{ x: number; y: number; r?: number; t: number; at?: number; c?: string }> = ({ x, y, r = 90, t, at = 0, c = GOLD }) => {
  const ph = t < at ? 0 : (t - at) * 7; const sx = Math.cos(ph); const lift = t < at ? 0 : -Math.abs(Math.sin(Math.min(ph, Math.PI * 3) / 3)) * 70;
  return <g transform={`translate(${x},${y + lift})`}><g transform={`scale(${Math.max(0.06, Math.abs(sx))},1)`}>
    <circle r={r} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={2.6} /><circle r={r * 0.72} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="3 6" />
    <text y={r * 0.22} textAnchor="middle" fill={c} fontFamily={display} fontWeight={300} fontSize={r * 0.62}>{sx >= 0 ? "H" : "T"}</text></g></g>;
};

// ── q1 · 48,000,000 BUY signals: golden-angle sunflower fills while the counter lands (on "million"); indicator glyphs orbit on "indicator"; BUY pills flicker on "buy".
const SUN1 = PHYL(1100, 1300, 9.2); const SUNR = (() => { const R = rng(9); return SUN1.map(() => R()); })();
export const Fired: React.FC<{ t: number; bLand: number; bInd: number; bBuy: number }> = ({ t, bLand, bInd, bBuy }) => {
  const cx = 960, cy = 470; const n = count(t, 0.05, bLand - 0.05, SRC.firedSpoken); const shown = Math.round(SUN1.length * c01(n / SRC.firedSpoken + 0.02));
  const ind = rp(t, bInd, 0.6); const buy = rp(t, bBuy, 0.3);
  const orbit = Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2 + t * 0.12; return [cx + Math.cos(a) * 700, cy + Math.sin(a) * 360] as const; });
  return <Svg>
    <Rays x={cx} y={cy} t={t} at={0} c={POS} n={28} r0={360} r1={260} />
    <Rings x={cx} y={cy} t={t} at={0} c={C.peach} R={560} n={3} />
    <TickRing x={cx} y={cy} r={300} t={t} e={rp(t, 0, 0.7)} n={144} major={12} o={0.7} />
    <g transform={`translate(${cx},${cy}) rotate(${t * 4})`}>
      {SUN1.slice(0, shown).map(([x, y], i) => { const r = SUNR[i]; const fl = buy > 0 && (i + Math.floor(t * 9)) % 17 === 0;
        return <circle key={i} cx={x} cy={y} r={fl ? 4.4 : 2.2 + r * 1.4} fill={fl ? "#fff" : r < 0.15 ? GOLD : POS} opacity={0.35 + 0.55 * r} />; })}
    </g>
    <Big x={cx} y={cy + 34} s={fmtN(n)} size={100} />
    <g opacity={rp(t, bLand, 0.4)}><Lb x={cx} y={cy + 100} s="buy signals" size={30} c={POS} /></g>
    {ind > 0 && <ellipse cx={cx} cy={cy} rx={700} ry={360} fill="none" stroke={W(0.14 * ind)} strokeDasharray="1 9" />}
    {orbit.map(([x, y], i) => { const e = rp(t, bInd + i * 0.08, 0.5); const on = buy > 0 && (Math.floor((t - bBuy) * 5) + i) % 3 === 0;
      return e > 0 && <g key={i} opacity={e}>
        <circle cx={x} cy={y} r={78} fill="rgba(4,9,13,0.55)" stroke={on ? POS : W(0.3)} strokeWidth={on ? 2.6 : 1.4} />
        <IndGlyph k={i} x={x} y={y} s={46} e={e} />
        {buy > 0 && <g opacity={on ? 1 : 0.25}><Pill x={x} y={y + 118} s="BUY" size={28} /></g>}
      </g>; })}
    {buy > 0 && <Rings x={cx} y={cy} t={t} at={bBuy} c={POS} R={420} n={3} />}
  </Svg>;
};

// ── q2 · "every time, I bought a random stock instead": the twin ring; the pick pulses on "every time", the random twin appears on "random", the chord on "instead".
export const Twin01: React.FC<{ t: number; bEvery: number; bRandom: number; bInstead: number }> = ({ t, bEvery, bRandom, bInstead }) => <Svg>
  <TwinRing x={960} y={450} r={300} t={t + 1.2} e={rp(t, 0, 0.8)} twin={bRandom + 1.2} link={bInstead + 1.2} />
  <Rings x={960} y={450} t={t} at={bEvery} c={GOLD} R={380} n={2} />
  <g opacity={rp(t, 0.1, 0.4)}><circle cx={700} cy={850} r={10} fill={GOLD} /><Lb x={722} y={860} s="indicator's pick" size={30} c={GOLD} a="start" /></g>
  <g opacity={rp(t, bRandom, 0.4)}><circle cx={1100} cy={850} r={10} fill={POS} /><Lb x={1122} y={860} s="random stock" size={30} c={POS} a="start" /></g>
</Svg>;

// ── q3 · "did about as well": two curves that nearly coincide (illustrative), "≈" lands on "about", a lens on "well" shows the hair-thin gap.
const BASE3 = (() => { const R = rng(21); let w = 0; return Array.from({ length: 141 }, (_, i) => { const u = i / 140; w = w * 0.9 + (R() - 0.5) * 0.7; return -u * 150 + Math.sin(u * 9) * 40 + w * 22; }); })();
const C3A = BASE3.map((v, i) => [lerp(260, 1660, i / 140), 520 + v] as const);
const C3B = BASE3.map((v, i) => [lerp(260, 1660, i / 140), 520 + v + Math.sin(i * 0.7) * 3 + 2] as const);
export const Same: React.FC<{ t: number; bRand: number; bAbout: number; bWell: number }> = ({ t, bRand, bAbout, bWell }) => {
  const a = rp(t, 0, 0.9, EIO), b = rp(t, bRand, 1.0, EIO); const lens = rp(t, bWell, 0.5); const li = 110; const [lx, ly] = C3A[li];
  return <Svg>
    <line x1={260} x2={1660} y1={680} y2={680} stroke={W(0.3)} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={lerp(260, 1660, i / 8)} x2={lerp(260, 1660, i / 8)} y1={680} y2={692} stroke={W(0.3)} />)}
    <Glow d={path(C3A)} c={GOLD} sw={2.4} e={a} />
    <Glow d={path(C3B)} c={POS} sw={2} e={b} o={0.9} />
    <g opacity={rp(t, 0.3, 0.4)}><Lb x={1684} y={C3A[140][1] - 14} s="indicator" size={28} c={GOLD} a="start" /></g>
    <g opacity={rp(t, bRand + 0.6, 0.4)}><Lb x={1684} y={C3A[140][1] + 26} s="random" size={28} c={POS} a="start" /></g>
    <g opacity={rp(t, bAbout, 0.35)} transform={`translate(560,${300 - 20 * (1 - rp(t, bAbout, 0.35))})`}><Big x={0} y={0} s="≈" size={160} /></g>
    {lens > 0 && <g opacity={lens}>
      <circle cx={lx} cy={ly} r={34} fill="none" stroke={W(0.7)} strokeWidth={1.6} />
      <line x1={lx + 24} y1={ly - 24} x2={1240} y2={250} stroke={W(0.4)} strokeDasharray="3 6" />
      <circle cx={1300} cy={250} r={110 * lens} fill="rgba(4,9,13,0.7)" stroke={W(0.7)} strokeWidth={2} />
      <g transform={`translate(1300,250)`}><line x1={-100} x2={100} y1={-8} y2={-8} stroke={GOLD} strokeWidth={3} /><line x1={-100} x2={100} y1={6} y2={6} stroke={POS} strokeWidth={3} /></g>
    </g>}
  </Svg>;
};

// ── q4 → q6 (one figure so the crowd keeps its motion): gap step on "setup", "½" on "half", phone on "TikTok", the swarm rushes on "built";
// q5 CRASH: the give-back in coral + "lost to random"; q6 the mint mirror (the exact opposite) draws on "beating", "× (−1)" on "opposite".
export const Gap01: React.FC<{ t: number; bSetup: number; bHalf: number; bTik: number; bBuilt: number; q5: number; bRandom: number; q6: number; bBeat: number; bOpp: number }> =
  ({ t, bSetup, bHalf, bTik, bBuilt, q5, bRandom, q6, bBeat, bOpp }) => {
  const X = 1080, Y = 470, Wd = 1080, H = 400; const dx = shake(t, q5, 18);
  const apexX = X + Wd * 0.16, apexY = Y - H * 0.38; const gapX = X - Wd * 0.015, gapY = Y - H * 0.07;
  const late = rp(t, q6, 0.5); const lost = rp(t, bRandom, 0.35) * (1 - late);
  return <Svg>
    <g transform={`translate(${dx},0)`}>
      <Crowd x={X} y={Y} w={Wd} h={H} t={t} e={rp(t, 0, 1.0, EIO)} rush={bBuilt} fall={q5} mir={bBeat} n={60} />
      {t > bSetup && <g opacity={rp(t, bSetup, 0.4)}><circle cx={gapX} cy={gapY} r={54} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="4 6" /><Rings x={gapX} y={gapY} t={t} at={bSetup} c={GOLD} R={160} n={2} /></g>}
      <g opacity={rp(t, bSetup + 0.2, 0.4) * (1 - late)}><Pill x={gapX} y={gapY + 110} s="gap and go" /></g>
      {t > q5 && <Rings x={X + Wd / 2} y={Y + H * 0.04} t={t} at={q5} c={NEG} R={260} n={3} />}
    </g>
    <Phone x={260} y={470} w={210} h={400} e={rp(t, bTik, 0.6, EIO)} />
    {t > bTik && <g opacity={rp(t, bTik + 0.3, 0.5)}>{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={225 + i * 18} cy={370 + ((i * 37) % 60)} r={4} fill={NEG} opacity={0.8} />)}
      {dr(`M330,440 C420,420 470,320 ${apexX - 120},${apexY + 10}`, rp(t, bBuilt, 0.8), W(0.25), 1.4, { strokeDasharray: "2 8" })}</g>}
    <g opacity={rp(t, bHalf, 0.35) * (1 - rp(t, bTik + 0.5, 0.4))}><Big x={260} y={500} s="½" size={150} c={C.peach} /></g>
    <g opacity={lost}><Pill x={X + Wd / 2 - 40} y={Y + H * 0.42 + 70} s="lost to random" bg={NEG} /></g>
    <g opacity={rp(t, bOpp, 0.4)}><Big x={1640} y={850} s="× (−1)" size={110} c={POS} a="end" /></g>
    <g opacity={rp(t, bBeat + 0.4, 0.4)}><Lb x={X - Wd / 2} y={880} s="mirror image" size={30} c={POS} a="start" /></g>
  </Svg>;
};

// ── loop · "But first, the opponent." — the twin ring, small; "?" on "first"; the twin appears on "opponent".
export const Opponent: React.FC<{ t: number; bQ: number; bOpp: number }> = ({ t, bQ, bOpp }) => <Svg>
  <TwinRing x={960} y={470} r={230} t={t + 1} twin={bOpp + 1} />
  {t > bQ && <QMark t={t} at={bQ} x={960} y={440} size={220} fs={false} />}
  <Rings x={960} y={470} t={t} at={bOpp} c={POS} R={360} n={3} />
</Svg>;
