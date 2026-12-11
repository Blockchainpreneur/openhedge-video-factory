// OPT v1 · 07_naked — the 0DTE condor (85% / −$37,465), the narrower condor (71.5% / −$67,103), the naked short straddle Λ (58% / −$64,327),
// 9 Apr 2025 (+9.5%, −$30,372), the stop loss at 2× credit, −$19,942 → −$25,261, the 11-year ring (11 / 11 coral), the 13 Oct stop-out
// ($0.80 → $1.60 at 10:07, 7 min; would have expired +$78), sellers lose → buyer V + "?".
// Payoff / field shapes are ILLUSTRATIVE geometry; every printed number comes from SRC / the narration.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, ZeroBars, W, rp, lerp, EIO, GOLD, TEAL, POS, NEG, C, PAYOFF, DotField, TollGate, money } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { PayCurve, cm } from "./06";

const Z = SRC.odte;
const mx = (v: number) => Math.max(0, v);
type B = { t: number; b: number[] };
const CONDOR = PAYOFF.condor;
const NARROW = (S: number) => 0.2 - mx(-0.12 - S) + mx(-0.42 - S) - mx(S - 0.12) + mx(S - 0.42); // closer to the price (illustrative)
const STRAD = PAYOFF.shortStraddle;
const WINGED = (S: number) => 0.3 - Math.abs(S) + mx(Math.abs(S) - 0.5); // the same straddle WITH wings (protection), shown as a dashed ghost
const SCC = (420 * 0.44) / 0.2; // shared condor scale (px / unit)

// ── ic / ic20 · one strategy, one stat card: payoff left (optional dashed ghost of the previous one), a 1,951-day field right that colours to
// the real win rate, the % on its spoken word, the 10-year total counted to land on its spoken word.  b = [hl, pctAt, minusAt, landAt]
export const Stat07: React.FC<B & { f: (S: number) => number; id: string; ghost?: (S: number) => number; win: number; pctS: string; total: number; label: string; hlWing?: boolean }> =
  ({ t, b, f, id, ghost, win, pctS, total, label, hlWing }) => {
  const [hl, pc, mi, la] = b; const X = 560, Y = 400, Wd = 760;
  return <Svg>
    {ghost && <PayCurve f={ghost} id={`${id}g`} x={X} y={Y} w={Wd} sc={SCC} h={420} dash mono={W(0.35)} sw={2} axis={false} />}
    <PayCurve f={f} id={id} x={X} y={Y} w={Wd} sc={SCC} h={420} e={rp(t, 0, 1.0, EIO)} />
    {hlWing ? [-0.8, 0.8].map((S) => <Rings key={S} x={X + S * Wd / 2} y={Y - f(S) * SCC} t={t} at={hl} c={NEG} R={150} n={2} />)
      : <Rings x={X} y={Y - f(0) * SCC} t={t} at={hl} c={POS} R={200} n={2} />}
    <Pill x={X} y={690} s={label} size={32} o={rp(t, 0.2, 0.4)} />
    <DotField t={t} n={Z.days} win={win} x={1380} y={380} r={270} eCol={rp(t, pc, 0.7)} seed={11} o={lerp(0.55, 1, rp(t, pc, 0.5))} />
    {t >= pc && <g transform={`translate(1380,800) scale(${slam(t, pc)})`}><Big x={0} y={0} s={pctS} size={120} c={POS} /></g>}
    <g opacity={rp(t, pc + 0.3, 0.4)}><Lb x={1380} y={850} s="days won" size={28} c={W(0.75)} /></g>
    {t >= mi && <Big x={X} y={835} s={cm(t, mi, la - mi, total)} size={104} c={NEG} />}
    <Rings x={X} y={800} t={t} at={la} c={NEG} R={260} n={2} />
  </Svg>;
};

// ── strad/naked/n58/n64k · the short straddle Λ (big, centred); "call" / "put" legs light on their words; the condor's wings (dashed ghost)
// are struck on "no protection"; on n58 the Λ slides left, the field colours to 58%, "−$64,327" lands on "sixty-four".
// b = [naked, call, put, no, n58, fiftyEight, minus, sixtyFour]
export const Strad07: React.FC<B> = ({ t, b }) => {
  const [na, ca, pu, no, n5, f8, mi, s6] = b; const m = rp(t, n5, 0.9, EIO);
  const X = lerp(960, 560, m), Y = lerp(420, 360, m), Wd = lerp(1000, 760, m), sc = lerp(400, 300, m);
  const ghostO = (1 - rp(t, no + 0.5, 0.6)) * rp(t, na, 0.4);
  return <Svg>
    <g opacity={ghostO}><PayCurve f={WINGED} id="o07sg" x={X} y={Y} w={Wd} sc={sc} h={420} dash mono={W(0.7)} sw={2.6} axis={false} /></g>
    <PayCurve f={STRAD} id="o07st" x={X} y={Y} w={Wd} sc={sc} h={420} e={rp(t, 0, 1.0, EIO)} />
    <Pill x={X} y={lerp(150, 690, m)} s="short straddle" size={32} o={rp(t, 0.2, 0.4)} />
    <g opacity={rp(t, ca, 0.4) * (1 - m)}><Glow d={path(Array.from({ length: 30 }, (_, i) => { const S = lerp(0, 1, i / 29); return [X + S * Wd / 2, Y - STRAD(S) * sc] as const; }))} c={GOLD} sw={3.4} e={rp(t, ca, 0.6, EIO)} />
      <Lb x={X + Wd * 0.33} y={Y - 40} s="sell call" size={32} c={GOLD} /></g>
    <g opacity={rp(t, pu, 0.4) * (1 - m)}><Glow d={path(Array.from({ length: 30 }, (_, i) => { const S = lerp(-1, 0, i / 29); return [X + S * Wd / 2, Y - STRAD(S) * sc] as const; }))} c={GOLD} sw={3.4} e={rp(t, pu, 0.6, EIO)} />
      <Lb x={X - Wd * 0.33} y={Y - 40} s="sell put" size={32} c={GOLD} /></g>
    <g opacity={rp(t, no, 0.3) * (1 - m)}>
      <Strike x0={X - Wd / 2 - 20} y0={Y + 250} x1={X - Wd / 2 + 200} y1={Y + 120} e={rp(t, no, 0.3, EIO)} />
      <Strike x0={X + Wd / 2 + 20} y0={Y + 250} x1={X + Wd / 2 - 200} y1={Y + 120} e={rp(t, no + 0.1, 0.3, EIO)} />
      <Pill x={X} y={840} s="no protection" bg={NEG} size={34} /></g>
    {m > 0 && <g opacity={m}>
      <DotField t={t} n={Z.days} win={Z.shortStraddle.win / 100} x={1380} y={380} r={270} eCol={rp(t, f8, 0.7)} seed={11} o={lerp(0.55, 1, rp(t, f8, 0.5))} />
      {t >= f8 && <g transform={`translate(1380,800) scale(${slam(t, f8)})`}><Big x={0} y={0} s="58%" size={120} c={POS} /></g>}
      <g opacity={rp(t, f8 + 0.3, 0.4)}><Lb x={1380} y={850} s="days won" size={28} c={W(0.75)} /></g>
      {t >= mi && <Big x={X} y={835} s={cm(t, mi, s6 - mi, Z.shortStraddle.total)} size={104} c={NEG} />}
      <Rings x={X} y={800} t={t} at={s6} c={NEG} R={260} n={2} />
    </g>}
  </Svg>;
};

// ── apr/tariff · the Λ, "worst day" pill; "9 Apr 2025" on "April"; on "sent" the price dot runs from the apex down the right leg (coral),
// an upward bolt + "+9.5%" on "nine", "in an afternoon" on "afternoon".  b = [worst, april, tariff, sent, nine, afternoon]
const AX = 960, AY = 380, AW = 1100, ASC = 330;
const apx = (S: number) => [AX + S * AW / 2, AY - STRAD(S) * ASC] as const;
export const Tariff07: React.FC<B> = ({ t, b }) => {
  const [wo, ap, ta, se, ni, af] = b; const run = rp(t, se, af - se + 0.6, EIO); const S = 0.8 * run; const [dx, dy] = apx(S);
  const bolt = "M1600,760 L1560,600 L1620,600 L1570,420 L1640,420 L1590,250";
  return <Svg>
    <PayCurve f={STRAD} id="o07ta" x={AX} y={AY} w={AW} sc={ASC} h={520} mono={W(0.55)} sw={2.4} e={rp(t, 0, 0.8, EIO)} />
    {run > 0 && <Glow d={path(Array.from({ length: 30 }, (_, i) => apx(lerp(0, S, i / 29))))} c={NEG} sw={4} e={1} />}
    <circle cx={dx} cy={dy} r={12} fill={run > 0 ? NEG : "#fff"} opacity={rp(t, 0.3, 0.4)} />
    <Pill x={960} y={850} s="worst day" bg={NEG} size={34} o={rp(t, wo, 0.4)} />
    <Pill x={960} y={130} s={Z.worst.date} size={36} o={rp(t, ap, 0.4)} />
    <g opacity={rp(t, ta, 0.4)}><Lb x={420} y={780} s="tariff pause" size={34} c="#fff" /></g>
    <g opacity={rp(t, ni, 0.3)}>{dr(bolt, rp(t, ni, 0.4, EIO), "#fff", 3)}<Big x={1610} y={220} s={`+${Z.worst.move}%`} size={96} c="#fff" /></g>
    <Rays x={1590} y={500} t={t} at={ni} c="#fff" n={16} r0={120} r1={140} />
    <g opacity={rp(t, af, 0.4)}><Lb x={dx} y={dy + 60} s="one afternoon" size={30} c={NEG} /></g>
  </Svg>;
};

// ── n30k/joke · CRASH on the cue: the Λ's right leg SNAPS (rotates down, shake, coral rings); "1 contract" on "contract";
// "−$30,372" counts and lands on "thirty"; "not a drawdown" on "drawdown", "career change" on "career".  b = [contract, thirty, drawdown, career]
export const Crash07: React.FC<B> = ({ t, b }) => {
  const [co, th, dd, ca] = b; const snap = rp(t, 0, 0.35, EIO); const sh = shake(t, 0, 20);
  const left = path(Array.from({ length: 40 }, (_, i) => apx(lerp(-1, 0.05, i / 39))));
  const [px, py] = apx(0.05); const right = path(Array.from({ length: 30 }, (_, i) => apx(lerp(0.05, 1, i / 29))));
  return <Svg>
    <g transform={`translate(${sh},0)`}>
      <line x1={AX - AW / 2 - 30} x2={AX + AW / 2 + 30} y1={AY} y2={AY} stroke={W(0.45)} strokeWidth={1.4} />
      <Glow d={left} c={W(0.55)} sw={2.4} />
      <g transform={`rotate(${24 * snap} ${px} ${py})`}><Glow d={right} c={NEG} sw={4} /></g>
      {t >= 0 && <g transform={`translate(720,${730}) scale(${slam(t, 0)})`}><Big x={0} y={0} s={cm(t, 0, th, Z.worst.loss)} size={150} c={NEG} /></g>}
    </g>
    <Rings x={1360} y={560} t={t} at={0} c={NEG} R={520} n={4} />
    <Rays x={px} y={py} t={t} at={0} c={NEG} n={18} r0={60} r1={160} />
    <Pill x={960} y={130} s="1 contract" size={34} o={rp(t, co, 0.4)} />
    <Pill x={560} y={860} s="not a drawdown" size={32} o={rp(t, dd, 0.4)} />
    <Pill x={1360} y={860} s="career change" bg={C.peach} size={32} o={rp(t, ca, 0.4)} />
  </Svg>;
};

// ── stop/rule · buy-back cost axis: the credit line (mint); "stop loss" on "stop"; a TEAL arrow climbs on "buying"; the coral stop line at
// "2× credit" draws on "twice" with a small TollGate at its end; credit pulses on "collected".  b = [stop, buying, twice, collected]
export const Stop07: React.FC<B> = ({ t, b }) => {
  const [st, bu, tw, co] = b; const XA = 440, XB = 1480, YC = 640, YS = 380; const up = rp(t, bu, 1.0, EIO);
  return <Svg>
    <line x1={XA - 20} x2={XA - 20} y1={820} y2={200} stroke={W(0.4)} strokeWidth={1.4} />
    <Glow d={`M${XA},${YC} L${XB},${YC}`} c={POS} sw={2.6} e={rp(t, 0, 0.8, EIO)} />
    <Lb x={XA - 40} y={YC + 12} s="credit" size={32} c={POS} a="end" />
    <Rings x={XA} y={YC} t={t} at={co} c={POS} R={200} n={2} />
    <Pill x={960} y={140} s="stop loss" size={36} o={rp(t, st, 0.4)} />
    {up > 0 && <g><line x1={960} x2={960} y1={YC} y2={lerp(YC, YS + 20, up)} stroke={TEAL} strokeWidth={3} strokeLinecap="round" />
      <path d={`M944,${lerp(YC, YS + 20, up) + 18} L960,${lerp(YC, YS + 20, up)} L976,${lerp(YC, YS + 20, up) + 18}`} fill="none" stroke={TEAL} strokeWidth={3} />
      <Lb x={990} y={lerp(YC, YS + 20, up * 0.5) + 10} s="buy it back" size={30} c={TEAL} a="start" o={rp(t, bu, 0.4)} /></g>}
    <g opacity={rp(t, tw, 0.3)}><Glow d={`M${XA},${YS} L${XB},${YS}`} c={NEG} sw={2.8} e={rp(t, tw, 0.7, EIO)} />
      <Lb x={XA - 40} y={YS + 12} s="2× credit" size={32} c={NEG} a="end" /></g>
    <TollGate x={1640} y={YS + 10} s={0.75} t={t} e={rp(t, tw + 0.2, 0.6, EIO)} />
  </Svg>;
};

// ── worse/n25k · "worse" pill; two coral bars below zero (real totals): "no stop" −$19,942 on its "minus" (lands "nineteen"),
// "2× stop" −$25,261 on its "minus" (lands "twenty-five"); an arc arrow between them.  b = [worse, put, minus1, nineteen, minus2, twentyFive]
export const Worse07: React.FC<B> = ({ t, b }) => {
  const [wo, pu, m1, n1, m2, n2] = b; const Y0 = 300, k = 0.019; const a = Z.putSpread.total, s = Z.stop.total; const x1 = 735, x2 = 1185;
  return <Svg>
    <Pill x={960} y={130} s="worse" bg={NEG} size={36} o={rp(t, wo, 0.4)} />
    <g opacity={rp(t, pu, 0.4)}><Lb x={960} y={210} s="put spread" size={32} c="#fff" /></g>
    <ZeroBars t={t} vals={[a, s]} labels={["no stop", "2× stop"]} land={[m1, m2]} x={960} y={Y0} w={900} scale={k} fmt={() => ""} />
    {t >= m1 && <Big x={x1} y={Y0 - a * k + 80} s={cm(t, m1, n1 - m1, a)} size={74} c={NEG} />}
    {t >= m2 && <Big x={x2} y={Y0 - s * k + 80} s={cm(t, m2, n2 - m2, s)} size={74} c={NEG} />}
    {dr(`M${x1 + 60},${Y0 - a * k * 0.5} C${x1 + 160},${Y0 - a * k * 0.5 - 60} ${x2 - 160},${Y0 - a * k * 0.5 - 60} ${x2 - 70},${Y0 - a * k * 0.5}`, rp(t, m2 - 0.4, 0.6, EIO), W(0.7), 2.4)}
    <Rings x={x2} y={Y0 - s * k} t={t} at={n2} c={NEG} R={220} n={2} />
  </Svg>;
};

// ── n11 · STAMP on the cue: a seal ring slams around an 11-tick year ring (2016 … 2026, equal ticks, sign only); every tick turns coral
// from "every" to "year"; "11 / 11" lands on "eleven".  b = [calendar, every, year, eleven]
export const Eleven07: React.FC<B> = ({ t, b }) => {
  const [ca, ev, yr, el] = b; const cx = 960, cy = 440, r = 270; const st = slam(t, 0); const step = Math.max(0.05, (yr - ev + 0.3) / 11);
  const P = (i: number, rr: number) => { const a = -Math.PI / 2 + (i / 11) * Math.PI * 2; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr] as const; };
  return <Svg>
    <g transform={`translate(${cx},${cy}) scale(${st}) translate(${-cx},${-cy})`}>
      <circle cx={cx} cy={cy} r={r + 80} fill="none" stroke={NEG} strokeWidth={3} strokeOpacity={0.8} />
      <circle cx={cx} cy={cy} r={r + 92} fill="none" stroke={NEG} strokeWidth={1.2} strokeOpacity={0.45} strokeDasharray="2 8" />
    </g>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.3)} strokeWidth={1.2} />
    {Array.from({ length: 11 }, (_, i) => { const red = rp(t, ev + i * step, 0.25); const [x0, y0] = P(i, r - 24), [x1, y1] = P(i, r + 24), [dx, dy] = P(i, r);
      return <g key={i} opacity={rp(t, 0.1 + i * 0.03, 0.3)}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={red > 0 ? NEG : "#fff"} strokeWidth={3} strokeLinecap="round" />
        <circle cx={dx} cy={dy} r={9} fill={red > 0 ? NEG : W(0.6)} /></g>; })}
    {(() => { const [x, y] = P(0, r + 140); const [x2, y2] = P(10, r + 140); return <g opacity={rp(t, 0.3, 0.4)}><Lb x={x + 40} y={y + 10} s="2016" size={28} c={W(0.8)} a="start" /><Lb x={x2 - 10} y={y2 + 10} s="2026" size={28} c={W(0.8)} a="end" /></g>; })()}
    <Rings x={cx} y={cy} t={t} at={0} c={NEG} R={520} n={3} />
    {t >= el && <g transform={`translate(${cx},${cy + 50}) scale(${slam(t, el)})`}><Big x={0} y={0} s="11 / 11" size={140} c={NEG} /></g>}
    <g opacity={rp(t, ca, 0.4)}><Lb x={cx} y={870} s="losing calendar years" size={32} c="#fff" /></g>
  </Svg>;
};

// ── quiet/n1007/seven/twitch/profit/joke2 · 13 Oct 2026 again, zoomed: entry $0.80 at 10:00; a straight coral segment to the "stop $1.60" line
// at 10:07 (on "ten"), "7 min" brace on "seven", "twitch" on "twitched"; SCRATCH on the profit cue: coral rings at the stop-out + the dashed
// would-have path (illustrative, no values) runs to 4 pm, "+$78" on "profit"; a thin GOLD shield over the stop point on "protected".
// b = [thirteenth, stopCue, ten, seven, twitched, profitCue, profit, protected]
export const Quiet07: React.FC<B> = ({ t, b }) => {
  const [th, sc, te, se, tw, pc, pr, po] = b;
  const XM = (m: number) => (m <= 15 ? lerp(260, 760, m / 15) : lerp(820, 1640, (m - 15) / 345)); const Y = (v: number) => lerp(780, 240, v / 2.0);
  const yC = Y(Z.stop.credit), yS = Y(Z.stop.stopAt); const x0 = XM(0), x7 = XM(7);
  const spike = rp(t, sc, te - sc + 0.1, EIO); const would = rp(t, pc, 1.6, EIO);
  const wpts = Array.from({ length: 60 }, (_, i) => { const m = lerp(7, 360, i / 59); const v = Z.stop.stopAt * Math.sqrt(1 - (m - 7) / 353); return [XM(m), Y(v)] as const; });
  return <Svg>
    <Pill x={960} y={130} s={Z.ex.date} size={34} o={rp(t, th, 0.4)} />
    <line x1={240} x2={1660} y1={800} y2={800} stroke={W(0.4)} strokeWidth={1.4} />
    <path d="M780,786 L792,814 M796,786 L808,814" stroke={W(0.6)} strokeWidth={2} />
    <g opacity={rp(t, 0.2, 0.4)}><Lb x={x0} y={845} s={Z.entry} size={28} c={W(0.75)} /><Lb x={1640} y={845} s={Z.close} size={28} c={W(0.75)} /></g>
    {dr(`M240,${yS} L1660,${yS}`, 1, NEG, 2, { strokeDasharray: "8 9", opacity: rp(t, 0.3, 0.5) })}
    <g opacity={rp(t, 0.4, 0.4)}><Lb x={1660} y={yS - 18} s={`stop $${Z.stop.stopAt.toFixed(2)}`} size={32} c={NEG} a="end" /></g>
    <g opacity={rp(t, 0.1, 0.4)}><circle cx={x0} cy={yC} r={11} fill={POS} /><Lb x={x0 + 24} y={yC + 46} s={`credit $${Z.stop.credit.toFixed(2)}`} size={32} c={POS} a="start" /></g>
    {spike > 0 && dr(`M${x0},${yC} L${x7},${yS}`, spike, NEG, 3.4)}
    {t >= te && <g transform={`translate(${x7},${yS})`}><path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke={NEG} strokeWidth={4} strokeLinecap="round" /></g>}
    <g opacity={rp(t, te, 0.4)}><Lb x={x7} y={yS - 60} s={Z.stop.stopTime} size={36} c="#fff" /></g>
    <g opacity={rp(t, se, 0.4)}><path d={`M${x0},752 L${x0},766 L${x7},766 L${x7},752`} fill="none" stroke="#fff" strokeWidth={2} /><Lb x={(x0 + x7) / 2} y={738} s={`${Z.stop.minutes} min`} size={30} c="#fff" /></g>
    <Pill x={x7 + 10} y={yS - 120} s="twitch" bg={C.peach} size={30} o={rp(t, tw, 0.4)} />
    <Rings x={x7} y={yS} t={t} at={tw} c={C.peach} R={140} n={2} />
    <Rings x={x7} y={yS} t={t} at={pc} c={NEG} R={300} n={4} />
    <Rays x={x7} y={yS} t={t} at={pc} c={NEG} n={16} r0={30} r1={120} />
    {would > 0 && dr(path(wpts), would, POS, 2.6, { strokeDasharray: "10 9", opacity: 0.9 })}
    {would > 0 && <circle cx={XM(360)} cy={Y(0)} r={10} fill={POS} opacity={rp(t, pc + 1.4, 0.3)} />}
    {t >= pr && <g transform={`translate(1150,720) scale(${slam(t, pr)})`}><Big x={0} y={0} s={money(Z.ex.kept, "+")} size={110} c={POS} /></g>}
    <g opacity={rp(t, pr + 0.3, 0.4)}><Lb x={1150} y={768} s="would have kept" size={28} c={W(0.8)} /></g>
    {(() => { const e = rp(t, po, 0.7, EIO); const sx = x7 + 110, sy = yS - 10; const d = `M${sx},${sy - 70} L${sx + 56},${sy - 46} L${sx + 50},${sy + 20} C${sx + 40},${sy + 55} ${sx + 10},${sy + 70} ${sx},${sy + 80} C${sx - 10},${sy + 70} ${sx - 40},${sy + 55} ${sx - 50},${sy + 20} L${sx - 56},${sy - 46} Z`;
      return e > 0 ? <g><Glow d={d} c={GOLD} sw={2.6} e={e} /><Lb x={sx} y={sy + 130} s="protected" size={28} c={GOLD} o={rp(t, po + 0.3, 0.4)} /></g> : null; })()}
  </Svg>;
};

// ── sellers/hook · seller Λ (GOLD) dims + "sellers lose" on "lose"; buyer V (TEAL) draws and lights on "buy"; "?" on "gurus".  b = [lose, buy, gurus]
export const Sellers07: React.FC<B> = ({ t, b }) => {
  const [lo, bu, gu] = b; const dim = rp(t, lo, 0.6);
  return <Svg>
    <g opacity={1 - 0.65 * dim}><PayCurve f={STRAD} id="o07sl" x={520} y={470} w={620} sc={300} h={420} mono={GOLD} e={rp(t, 0, 0.7, EIO)} /></g>
    <Lb x={520} y={720} s="SELLER" size={30} c={GOLD} o={1 - 0.5 * dim} />
    <Pill x={520} y={790} s="sellers lose" bg={NEG} size={30} o={dim} />
    <g opacity={rp(t, bu - 0.2, 0.3)}><PayCurve f={PAYOFF.longStraddle} id="o07by" x={1400} y={470} w={620} sc={300} h={420} mono={TEAL} sw={3.4} e={rp(t, bu - 0.2, 0.8, EIO)} />
      <Lb x={1400} y={720} s="BUYER" size={30} c={TEAL} /></g>
    <Rings x={1400} y={470} t={t} at={bu} c={TEAL} R={360} n={3} />
    {t >= gu - 0.1 && <QMark t={t} fs={false} x={960} y={600} size={200} at={gu - 0.1} />}
  </Svg>;
};
