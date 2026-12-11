// OPT v1 · 01_cold — the impossible question. A 10-year ring of 120 month ticks; the seller Λ (GOLD) and, at the same second, the
// buyer V (TEAL); one bets it moves, the other it won't; "?"; both turn coral and sag; −$212,554 drains out of both; a 93% dot field
// (n 1951, win 0.929 — SRC.odte) whose few coral dots flare into −$19,942.
// Printed numbers: 10 years · −$212,554 (SRC.both.together) · 93% (spoken "ninety-three") · −$19,942 (SRC.odte.putSpread.total). Shapes are illustrative.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EIO, GOLD, TEAL, POS, NEG, C, money, DotField, TwoSides } from "../motifs";
import { QMark } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { SRC } from "../data";

// ── the two bets (same geometry as motifs TwoSides; variant with colours, sag and pulses) ──
const SL = 520, SR = 1400, SY = 470;
const lamPts = (cx: number, sign: 1 | -1, sag: number) => Array.from({ length: 61 }, (_, i) => { const S = -1 + i / 30;
  return [cx + S * 300, SY - sign * (0.3 - Math.abs(S)) * 330 + sag * (60 + 110 * (1 - S * S))] as const; });
export const Sides: React.FC<{ t: number; eL?: number; eR?: number; cL?: string; cR?: string; sag?: number; pL?: number; pR?: number; o?: number; names?: number }> =
  ({ t, eL = 1, eR = 1, cL = GOLD, cR = TEAL, sag = 0, pL = 0, pR = 0, o = 1, names = 0 }) => {
  const dl = path(lamPts(SL, 1, sag)), dv = path(lamPts(SR, -1, sag)); const wob = (p: number) => p * (0.6 + 0.4 * Math.sin(t * 9));
  return <g opacity={o}>
    <line x1={200} x2={1720} y1={SY} y2={SY} stroke={W(0.3)} strokeWidth={1.2} />
    {pL > 0 && <Glow d={dl} c={cL} sw={3 + 4 * wob(pL)} o={0.35 * pL} />}
    {pR > 0 && <Glow d={dv} c={cR} sw={3 + 4 * wob(pR)} o={0.35 * pR} />}
    <Glow d={dl} c={cL} sw={3} e={eL} /><Glow d={dv} c={cR} sw={3} e={eR} />
    {names > 0 && <g opacity={names}><Lb x={SL} y={SY + 300} s="SELLER" size={32} c={cL} /><Lb x={SR} y={SY + 300} s="BUYER" size={32} c={cR} /></g>}
  </g>;
};
/** dots leaking out of both sides into the centre (the money leaving both). */
const Drain: React.FC<{ t: number; e: number; c?: string; y?: number }> = ({ t, e, c = NEG, y = SY }) => { if (e <= 0) return null; const R0 = rng(7);
  const dots = Array.from({ length: 44 }, (_, i) => ({ side: i % 2, ph: R0(), dy: (R0() - 0.5) * 160 }));
  return <g>{dots.map((d, i) => { const u = (t * 0.5 + d.ph) % 1; const xx = lerp(d.side ? SR : SL, 960, u); const yy = y - 40 + d.dy * (1 - u);
    return <circle key={i} cx={xx} cy={yy} r={4.5} fill={c} opacity={c01(e) * (1 - u) * 0.9} />; })}</g>; };

// ── q1 · BOOM: a 10-year ring of 120 month ticks sweeps on; "every day" · "10 years".  b = [day, ten, years]
export const TenYears: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const sw = rp(t, 0, b[2] + 0.3, EIO); const k = Math.floor(sw * 10 + 1e-6);
  return <Svg>
    <Rings x={960} y={450} t={t} at={0} c={C.peach} R={620} n={4} /><Rays x={960} y={450} t={t} at={0} c={C.peach} n={24} r0={120} r1={360} />
    <TickRing x={960} y={450} r={300} t={t} n={120} major={12} c={W(0.6)} e={sw} spin={0} />
    {Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2; const on = i < k;
      return <circle key={i} cx={960 + Math.cos(a) * 340} cy={450 + Math.sin(a) * 340} r={on ? 8 : 4} fill={on ? GOLD : W(0.25)} />; })}
    <g transform={`rotate(${-90 + sw * 360} 960 450)`}><line x1={960} y1={450} x2={1250} y2={450} stroke={C.peach} strokeWidth={2.4} strokeLinecap="round" opacity={rp(t, 0.1)} /></g>
    <circle cx={960} cy={450} r={170} fill="rgba(4,9,13,0.72)" />
    <g transform={`translate(960,0) scale(${t >= b[1] ? 0.9 + 0.1 * slam(t, b[1]) : 1}) translate(-960,0)`}><Big x={960} y={520} s="10" size={210} o={rp(t, b[1] - 0.1, 0.25)} /></g>
    <Lb x={960} y={590} s="years" size={40} c={W(0.85)} o={rp(t, b[2] - 0.1, 0.3)} />
    <Pill x={960} y={860} s="every day" size={34} o={rp(t, b[0] - 0.05, 0.3)} />
  </Svg>;
};

// ── sold · the seller's Λ (short straddle) draws on in GOLD inside the decade ring.
export const SoldOne: React.FC<{ t: number }> = ({ t }) => <Svg>
  <TickRing x={960} y={SY} r={120} t={t} n={120} major={12} c={W(0.4)} spin={8} />
  <Sides t={t} eL={rp(t, 0, 0.9, EIO)} eR={0} />
  <Rings x={SL} y={SY - 99} t={t} at={0.1} c={GOLD} R={260} n={2} />
  <Pill x={SL} y={210} s="SELL" bg={GOLD} size={36} o={rp(t, 0.15, 0.3)} />
</Svg>;

// ── q2 · "at the same second": a clock hand ticks, both sides flash at once; the TEAL V on "bought"; "=" on "exact".  b = [second, bought, exact]
export const SameSecond: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const fl = t >= b[0] ? c01(1 - (t - b[0]) / 0.6) : 0; const hand = t < b[0] ? rp(t, 0, b[0], EIO) * 330 : 360; const eq = rp(t, b[2] - 0.1, 0.35);
  return <Svg>
    <g opacity={1 - 0.75 * eq}><TickRing x={960} y={SY} r={120} t={0} n={60} major={5} c={W(0.55)} spin={0} />
      <g transform={`rotate(${hand - 90} 960 ${SY})`}><line x1={960} y1={SY} x2={1070} y2={SY} stroke={C.peach} strokeWidth={3} strokeLinecap="round" /></g></g>
    <Sides t={t} eL={1} eR={rp(t, b[1] - 0.15, 0.8, EIO)} />
    {fl > 0 && [SL, SR].map((x) => <line key={x} x1={x} x2={x} y1={170} y2={780} stroke="#fff" strokeWidth={2 + 6 * fl} opacity={fl} />)}
    {t >= b[0] && <><Rings x={SL} y={SY} t={t} at={b[0]} c="#fff" R={300} n={2} /><Rings x={SR} y={SY} t={t} at={b[0]} c="#fff" R={300} n={2} /></>}
    <Pill x={SL} y={210} s="SELL" bg={GOLD} size={36} />
    <Pill x={SR} y={210} s="BUY" bg={TEAL} size={36} o={rp(t, b[1], 0.3)} />
    <Pill x={960} y={860} s="same second" size={34} o={rp(t, b[0] - 0.05, 0.3)} />
    <g opacity={eq}><circle cx={960} cy={SY} r={95} fill="rgba(4,9,13,0.8)" /><Big x={960} y={SY + 48} s="=" size={150} c="#fff" /></g>
  </Svg>;
};

// ── q3 / q4 · one bets it moves (price dot swings wide, V pulses) · the other bets it won't (dot calm, Λ pulses).  b = [bets, word]
export const Bets: React.FC<{ t: number; who: "buyer" | "seller"; b: [number, number] }> = ({ t, who, b }) => {
  const buy = who === "buyer"; const amp = buy ? 470 * rp(t, b[0] - 0.3, 0.6) : lerp(200, 26, rp(t, 0, 0.6)); const px = 960 + amp * Math.sin(t * (buy ? 3.4 : 5));
  const p = rp(t, 0, 0.5);
  return <Svg>
    <Sides t={t} pL={buy ? 0 : p} pR={buy ? p : 0} />
    <Lb x={SL} y={SY + 300} s="SELLER" size={32} c={GOLD} o={buy ? 0.45 : 1} /><Lb x={SR} y={SY + 300} s="BUYER" size={32} c={TEAL} o={buy ? 1 : 0.45} />
    {buy && <Rings x={SR} y={SY + 99} t={t} at={0.05} c={TEAL} R={300} n={3} />}
    {!buy && <Rings x={SL} y={SY - 99} t={t} at={0.05} c={GOLD} R={300} n={3} />}
    <line x1={px} x2={px} y1={SY - 26} y2={SY + 26} stroke="#fff" strokeWidth={2} opacity={0.5} />
    <circle cx={px} cy={SY} r={11} fill="#fff" />
    {buy ? <Pill x={SR} y={210} s="bets it moves" bg={TEAL} size={34} o={rp(t, b[1] - 0.1, 0.3)} />
      : <><Pill x={SR} y={210} s="bets it moves" bg={TEAL} size={30} o={0.45} /><Pill x={SL} y={210} s="bets it won't move" bg={GOLD} size={34} o={rp(t, b[1] - 0.1, 0.3)} /></>}
  </Svg>;
};

// ── q5 · "One has to win": both lit, a "?" in the middle; they pulse in turn on "win".  b = [win]
export const OneWins: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const w = rp(t, b[0] - 0.1, 0.3); const al = 0.5 + 0.5 * Math.sin(t * 6);
  return <Svg>
    <Sides t={t} pL={w * al} pR={w * (1 - al)} names={1} />
    <QMark t={t} x={960} y={400} size={230} at={0} fs={false} />
    <Pill x={SL} y={210} s="won't move" bg={GOLD} size={30} /><Pill x={SR} y={210} s="moves" bg={TEAL} size={30} />
    <Pill x={960} y={860} s="one has to win" size={34} o={w} />
  </Svg>;
};

// ── q6 · CRASH: both lines turn coral and sag; "both lost".  b = [lost]
export const BothLost: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const u = rp(t, 0, 0.6, EIO); const sx = shake(t, 0, 20);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <Sides t={t} sag={u} o={1 - u} names={1 - u} />
      <Sides t={t} sag={u} cL={NEG} cR={NEG} o={u} names={u} />
    </g>
    <Rings x={SL} y={SY} t={t} at={0} c={NEG} R={360} n={3} /><Rings x={SR} y={SY} t={t} at={0} c={NEG} R={360} n={3} />
    <Pill x={960} y={210} s="both lost" bg={NEG} size={40} o={rp(t, b[0] - 0.1, 0.3)} />
  </Svg>;
};

// ── q7 · −$212,554 counts from "two" and lands on "thousand"; coral dots drain out of both sides into it; "gone".  b = [two, thousand, gone]
export const Gone: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const v = Math.round(count(t, b[0], b[1] - b[0], Math.abs(SRC.both.together))); const landed = t >= b[1]; const g = rp(t, b[2], 0.6);
  return <Svg>
    <Sides t={t} sag={1} cL={NEG} cR={NEG} o={lerp(0.3, 0.12, g)} />
    <Drain t={t} e={rp(t, 0, 0.5) * (1 - 0.6 * g)} />
    <rect x={510} y={330} width={900} height={230} rx={40} fill="rgba(4,9,13,0.8)" stroke={landed ? NEG : W(0.2)} strokeOpacity={0.6} strokeWidth={1.5} />
    <g transform={`translate(960,450) scale(${landed ? 0.9 + 0.1 * slam(t, b[1]) : 1}) translate(-960,-450)`}>
      <Big x={960} y={505} s={money(-v)} size={160} c={landed ? NEG : "#fff"} o={rp(t, b[0] - 0.1, 0.2)} /></g>
    {landed && <Rings x={960} y={450} t={t} at={b[1]} c={NEG} R={560} n={3} />}
    <Pill x={960} y={680} s="seller + buyer" size={32} o={rp(t, b[1] + 0.2, 0.3)} />
    <Pill x={960} y={860} s="gone" bg={NEG} size={38} o={g} />
  </Svg>;
};

// golden-angle loser indices of DotField(n, win, seed) — same recipe as motifs DotField (deterministic)
const losers = (n: number, win: number, seed = 5) => { const R = rng(seed); const ord = Array.from({ length: n }, (_, i) => [R(), i] as const).sort((a, b) => a[0] - b[0]);
  return ord.slice(0, Math.round(n * (1 - win))).map((p) => p[1]).sort((a, b) => a - b); };
const N93 = SRC.odte.days, W93 = SRC.odte.putSpread.win / 100;
const BIG93 = losers(N93, W93).filter((_, i) => i % 13 === 5);

// ── q8 · a trade that wins 93% of the time: the field blooms, colours on "ninety-three", "93%" lands on "percent".  b = [wins, ninety-three, percent]
export const Wins93: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const v = Math.round(count(t, b[1], b[2] - b[1], 93)); const landed = t >= b[2];
  return <Svg>
    <Rings x={640} y={460} t={t} at={0} c={POS} R={420} n={3} />
    <DotField t={t} n={N93} win={W93} x={640} y={460} r={330} e={rp(t, 0, 1.0, EIO)} eCol={rp(t, b[1] - 0.2, 0.6)} />
    <circle cx={640} cy={460} r={360} fill="none" stroke={W(0.16)} strokeDasharray="1 8" />
    <g transform={`translate(1390,0) scale(${landed ? 0.9 + 0.1 * slam(t, b[2]) : 1}) translate(-1390,0)`}>
      <Big x={1390} y={530} s={`${v}%`} size={200} c={POS} o={rp(t, b[1] - 0.1, 0.2)} /></g>
    <Pill x={1390} y={660} s="wins" bg={POS} size={34} o={rp(t, b[0] - 0.1, 0.3)} />
    <Lb x={1390} y={730} s="of the time" size={30} c={W(0.7)} o={rp(t, b[2], 0.3)} />
  </Svg>;
};

// ── q9 · SCRATCH: the few coral dots flare; "−$19,942" — lost too.
export const Lost19: React.FC<{ t: number }> = ({ t }) => {
  const sx = shake(t, 0, 16); const f = rp(t, 0, 0.3);
  return <Svg>
    <g transform={`translate(${sx},0)`}><DotField t={t + 2.8} n={N93} win={W93} x={640} y={460} r={330} eCol={1} big={f > 0.5 ? BIG93 : []} o={lerp(1, 0.85, f)} /></g>
    <Rings x={640} y={460} t={t} at={0} c={NEG} R={460} n={3} />
    <Big x={1390} y={520} s={money(SRC.odte.putSpread.total)} size={150} c={NEG} o={rp(t, 0.05, 0.2)} />
    <Big x={1390} y={340} s="93%" size={90} c={POS} o={0.55} />
    <Pill x={1390} y={660} s="lost too" bg={NEG} size={36} o={rp(t, 0.3, 0.3)} />
  </Svg>;
};

// ── loop · "Where did it go?": the two bets again, both draining into a big pulsing "?".  b = [where]
export const WhereQ: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <Svg>
  <TwoSides t={t} drain={1} labels={false} centre={<QMark t={t} x={960} y={420} size={270} at={b[0] - 0.25} fs={false} />} />
</Svg>;
