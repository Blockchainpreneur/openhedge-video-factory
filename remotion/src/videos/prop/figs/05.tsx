// PROP v1 · 05_costs — TEST 2: the costs. Same strategy ($250 daily swing, Topstep rules): passes the evaluation 26% → 9% (+ commission) → 4% (+ 1 tick
// slippage), identical glyph above all three bars; real strategies: 33 → 10 → 5 of 63 made money; coins flow into the broker; then "just mix them".
// Printed numbers: SRC.pass, SRC.real, SRC.random.swingLo. The strategy glyph and the mixing lines are illustrative shapes.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, TickRing, W, rp, lerp, c01, EIO, GOLD, POS, NEG, C, PropPath, Coin, Link, walk } from "../motifs";
import { Tests5, QMark } from "../story";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { SRC } from "../data";

const LIN = (x: number) => x;

// ── s2 · TEST 2 OF 5 lit (test 1 done, mint); the coin rests on node 1, a coral cost ring bursts round node 2, linked.
export const Test2: React.FC<{ t: number }> = ({ t }) => <>
  <Tests5 t={t} step={2} />
  <Svg>
    <Rings x={660} y={520} t={t} at={0} c={NEG} R={340} n={3} />
    <TickRing x={660} y={520} r={92} t={t} n={48} major={4} c={NEG} e={rp(t, 0.1, 0.8)} spin={20} />
    <Coin x={360} y={330} t={t} r={64} c={GOLD} o={0.8} />
    <Link t={t} a={[360, 400]} b={[360, 506]} e={1} c={POS} dots={3} />
    <Link t={t} a={[420, 330]} b={[640, 412]} e={rp(t, 0.4, 0.6)} c={NEG} curve={-40} dots={3} />
  </Svg>
</>;

// a small "strategy" glyph: a fixed illustrative walk between two thin walls (identical everywhere it appears)
const GW = walk(60, 17); const GPTS = (x: number, y: number) => GW.map((v, i) => [x - 110 + (i / 60) * 220, y - v * 6] as const);
const Glyph: React.FC<{ x: number; y: number; e?: number; o?: number; hot?: number }> = ({ x, y, e = 1, o = 1, hot = 0 }) => <g opacity={o}>
  <rect x={x - 130} y={y - 70} width={260} height={140} rx={16} fill="rgba(4,9,13,0.55)" stroke={hot > 0 ? C.peach : W(0.3)} strokeWidth={hot > 0 ? 2.4 : 1.2} />
  <line x1={x - 120} x2={x + 120} y1={y - 50} y2={y - 50} stroke={POS} strokeOpacity={0.6} strokeWidth={1.4} />
  <line x1={x - 120} x2={x + 120} y1={y + 50} y2={y + 50} stroke={NEG} strokeOpacity={0.6} strokeWidth={1.4} strokeDasharray="6 5" />
  <Glow d={path(GPTS(x, y))} c="#fff" sw={2} e={e} />
</g>;

// ── same…startup · pass-rate bars 26% → 9% → 4%, the identical glyph above each; "=" between; costs drain from bars 2 and 3; startup joke pill.
//    b = [two, topstep, nocost, n26, comm, p9, slip, p4, ident, identical, pay, itself, startup, seed]
const BXS = [520, 960, 1400]; const BASE = 800; const PX = 15.4;
export const Pass05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [two, ts, nocost, n26, comm, p9, slip, p4, ident, identical, pay, itself, startup, seed] = b;
  const P = SRC.pass; const vals = [P.noCost, P.commission, P.slippage]; const ats = [nocost, p9, p4]; const lab = [[nocost, "no costs"], [comm, "+ commission"], [slip, "+ 1 tick slippage"]] as const;
  const numAt = [n26, p9, p4]; const glyphAt = [nocost - 0.3, comm, slip];
  const eq = rp(t, ident, 0.4); const hot = t >= identical - 0.1 && t < identical + 1.4 ? 1 : 0; const sx = shake(t, p4, 16);
  const centre = 1 - rp(t, nocost - 0.4, 0.5);
  return <Svg>
    {/* the one strategy, centred, before the bars arrive */}
    <g opacity={centre}><Glyph x={960} y={430} e={rp(t, 0, 1.2, LIN)} /><Lb x={960} y={560} s="same strategy" size={32} c={W(0.75)} /></g>
    <Pill x={790} y={110} s={`$${SRC.random.swingLo} / day`} size={36} o={rp(t, two - 0.1, 0.3)} />
    <Pill x={1130} y={110} s="Topstep rules" size={36} o={rp(t, ts - 0.1, 0.3)} />
    <g transform={`translate(${sx},0)`}>
      <line x1={300} x2={1620} y1={BASE} y2={BASE} stroke={W(0.45)} strokeWidth={1.4} opacity={rp(t, nocost - 0.2, 0.4)} />
      {vals.map((v, i) => { const x = BXS[i]; const g = rp(t, ats[i] - 0.05, 0.55, EIO); const h = v * PX * g; const col = i === 0 ? "#fff" : NEG; const cur = t >= ats[i] && (i === 2 || t < ats[i + 1]);
        const drop = t < numAt[i] ? -60 : -60 * (1 - rp(t, numAt[i], 0.4));
        return <g key={i}>
          <Glyph x={x} y={250} o={rp(t, glyphAt[i], 0.4)} hot={hot} />
          <Link t={t} a={[x, 322]} b={[x, BASE - P.noCost * PX - 110]} e={rp(t, glyphAt[i] + 0.1, 0.3)} c={W(0.4)} dots={2} />
          <rect x={x - 80} y={BASE - P.noCost * PX} width={160} height={P.noCost * PX} rx={10} fill="none" stroke={W(0.2)} strokeDasharray="5 7" opacity={rp(t, glyphAt[i], 0.4)} />
          {h > 0 && <rect x={x - 80} y={BASE - h} width={160} height={h} rx={10} fill={col} opacity={i === 0 ? 0.85 : 0.8} />}
          <g transform={`translate(0,${drop})`} opacity={rp(t, numAt[i] - 0.05, 0.25)}><Big x={x} y={BASE - h - 26} s={`${v}%`} size={i === 0 ? 96 : 110} c={i === 0 ? "#fff" : NEG} /></g>
          <Lb x={x} y={BASE + 46} s={lab[i][1]} size={30} c={cur ? "#fff" : W(0.6)} o={rp(t, lab[i][0] - 0.1, 0.3)} />
          {i === 1 && t >= p9 && <Rings x={x} y={BASE - h} t={t} at={p9} c={NEG} R={200} n={2} />}
          {i === 2 && t >= p4 && <Rings x={x} y={BASE - h} t={t} at={p4} c={NEG} R={280} n={3} />}
        </g>; })}
      <Lb x={960} y={890} s="pass the evaluation" size={28} c={W(0.55)} o={rp(t, nocost + 0.6, 0.4)} />
      {[740, 1180].map((x) => <g key={x} opacity={eq}><Big x={x} y={282} s="=" size={90} c={C.peach} /></g>)}
      {/* pays for itself: costs drain out of bars 2 and 3 */}
      {[1, 2].map((i) => <Link key={i} t={t} a={[BXS[i] + 60, BASE - 30]} b={[1700, 560]} e={rp(t, pay + 0.2 * i, 0.5)} c={NEG} curve={i === 1 ? -120 : -60} dots={4} o={1 - rp(t, startup, 0.4) * 0.6} />)}
      <g opacity={rp(t, itself - 0.4, 0.4)}><circle cx={1700} cy={560} r={46} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={2.4} /><Big x={1700} y={578} s="$" size={52} c={NEG} /><Lb x={1700} y={640} s="costs" size={28} c={NEG} /></g>
    </g>
    {t >= startup && <g transform={`translate(1500,${180}) scale(${0.85 + 0.15 * slam(t, startup)}) rotate(-3) translate(-1500,-180)`}><Pill x={1500} y={180} s="startups, post-seed" size={28} o={rp(t, startup, 0.2)} /></g>}
    {t >= seed && <Lb x={1500} y={230} s="same feeling" size={28} c={W(0.6)} o={rp(t, seed, 0.3)} />}
  </Svg>;
};

// ── realS…n5 · the 63 real combos as a 9 × 7 lattice (counted in reading order: positions carry no identity); 33 → 10 → 5 made money.
//    b = [real, before, n33, of, after, n10, afterslip, n5]
export const Real05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [real, before, n33, of, after, n10, aslip, n5] = b; const R = SRC.real;
  const lit = t < n33 - 0.6 ? 0 : t < n10 ? Math.round(lerp(0, R.beforeCosts, rp(t, n33 - 0.6, 0.6, LIN))) : t < n5 ? R.afterCommission : R.afterSlippage;
  const num = t < n33 - 0.05 ? "" : t < n10 - 0.05 ? `${R.beforeCosts}` : t < n5 - 0.05 ? `${R.afterCommission}` : `${R.afterSlippage}`;
  const hitAt = t >= n5 - 0.05 ? n5 - 0.05 : t >= n10 - 0.05 ? n10 - 0.05 : n33 - 0.05; const sx = shake(t, n10 - 0.05, 14) + shake(t, n5 - 0.05, 18);
  const g = t >= n5 - 0.05 ? (Math.floor((t - n5) * 16) % 2 === 0 && t < n5 + 0.3 ? 12 : 0) : t >= n10 - 0.05 ? (Math.floor((t - n10) * 16) % 2 === 0 && t < n10 + 0.3 ? -10 : 0) : 0;
  const offAt = (i: number) => (i < R.afterSlippage ? 99 : i < R.afterCommission ? n5 : i < R.beforeCosts ? n10 : -1);
  const steps = [[before, "before costs"], [after, "after commission"], [aslip, "after slippage"]] as const;
  return <Svg>
    {Array.from({ length: 63 }, (_, i) => { const x = 300 + (i % 9) * 70, y = 230 + Math.floor(i / 9) * 76; const on = i < lit; const off = offAt(i) > 0 && t >= offAt(i);
      const fl = off ? c01(1 - (t - offAt(i)) / 0.5) : 0;
      return <g key={i} opacity={rp(t, i * 0.01, 0.3)}>
        <circle cx={x} cy={y} r={on ? 15 : 12} fill={on ? POS : fl > 0 ? NEG : "none"} fillOpacity={on ? 0.95 : fl} stroke={on ? POS : W(0.35)} strokeWidth={1.6} />
        {on && <circle cx={x} cy={y} r={22 + 3 * Math.sin(t * 4 + i)} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={1.2} />}
      </g>; })}
    <Lb x={580} y={820} s="real strategies" size={30} c={W(0.7)} o={rp(t, real - 0.2, 0.4)} />
    <Link t={t} a={[920, 460]} b={[1150, 460]} e={rp(t, n33 - 0.3, 0.4)} c={POS} dots={3} />
    <g transform={`translate(${1440 + sx + g},440) scale(${t >= hitAt ? 0.9 + 0.1 * slam(t, hitAt) : 1}) translate(-1440,-440)`}><Big x={1440} y={500} s={num} size={220} c={t >= n10 - 0.05 ? NEG : POS} /></g>
    <Lb x={1440} y={575} s={`of ${R.of}`} size={44} c={W(0.8)} o={rp(t, of - 0.1, 0.3)} />
    <Lb x={1440} y={625} s="made money" size={30} c={W(0.6)} o={rp(t, of + 0.4, 0.3)} />
    {steps.map(([at, s], k) => { const cur = t >= at && (k === 2 || t < steps[k + 1][0]); return <g key={s} opacity={rp(t, at - 0.1, 0.3) * (cur ? 1 : 0.4)}>
      <Pill x={1440} y={720} s={s} size={32} bg={cur ? (k === 0 ? POS : NEG) : W(0.6)} o={cur ? 1 : 0} />
      <circle cx={1290 + k * 150} cy={180} r={10} fill={k === 0 ? POS : NEG} /><Lb x={1290 + k * 150} y={150} s={["no costs", "+ comm.", "+ slip."][k]} size={28} c={W(0.75)} />
      {k > 0 && <line x1={1290 + (k - 1) * 150 + 14} x2={1290 + k * 150 - 14} y1={180} y2={180} stroke={W(0.4)} strokeWidth={1.4} />}
    </g>; })}
  </Svg>;
};

// ── broker / hook / mix · coins flow from the lattice along a link into the broker's ring; then nine thin strategy lines appear and merge into one ("just mix them") + "?".
//    b = [efficient, broker, hook, brilliant, mix, them]
const LINES = Array.from({ length: 9 }, (_, k) => walk(80, 60 + k * 5));
export const Broker05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [eff, broker, hook, brill, mix, them] = b; const fade = rp(t, hook, 0.6); const merge = rp(t, mix, 1.0, EIO);
  return <Svg>
    <g opacity={1 - fade * 0.8}>
      {Array.from({ length: 63 }, (_, i) => { const x = 300 + (i % 9) * 70, y = 230 + Math.floor(i / 9) * 76; const on = i < SRC.real.afterSlippage;
        return <circle key={i} cx={x} cy={y} r={on ? 15 : 12} fill={on ? POS : "none"} stroke={on ? POS : W(0.3)} strokeWidth={1.6} />; })}
      {Array.from({ length: 14 }, (_, i) => { const u = ((t * 0.5 + i / 14) % 1) * rp(t, 0, 0.5); const x = lerp(900, 1400, u), y = 460 - Math.sin(Math.PI * u) * 160;
        return <ellipse key={i} cx={x} cy={y} rx={14 * Math.abs(Math.cos(t * 5 + i))+3} ry={14} fill="none" stroke={GOLD} strokeWidth={2} opacity={Math.sin(Math.PI * u)} />; })}
      <Rings x={1440} y={460} t={t} at={0} c={GOLD} R={260} n={3} />
      <TickRing x={1440} y={460} r={150} t={t} n={72} major={6} c={GOLD} spin={lerp(10, 60, rp(t, eff, 1.2))} />
      <circle cx={1440} cy={460} r={128} fill={GOLD} fillOpacity={0.08 + 0.15 * rp(t, eff, 2.0)} />
      <Pill x={1440} y={460} s="broker" size={44} o={rp(t, broker - 0.4, 0.3)} />
    </g>
    <g opacity={fade}>
      {LINES.map((wv, k) => { const pts = wv.map((v, i) => { const u = i / 80; const off = (k - 4) * 60 * (1 - merge * u); return [360 + u * 1100, 470 + off - v * 5 * (1 - merge * u * 0.9)] as const; });
        return <path key={k} d={path(pts)} fill="none" stroke={k % 2 ? POS : "#fff"} strokeOpacity={0.35 + 0.4 * merge} strokeWidth={1.8} />; })}
      {merge > 0 && <Glow d={`M${1460},470 H${1560}`} c={C.peach} sw={3} e={merge} />}
      <Pill x={960} y={150} s="next idea" size={34} o={rp(t, brill - 0.3, 0.3) * (1 - rp(t, mix, 0.3))} />
      <Pill x={960} y={150} s="just mix them" bg={C.peach} size={40} o={rp(t, them - 0.2, 0.3)} />
    </g>
    <QMark t={t} x={1660} y={440} size={200} at={mix + 0.2} fs={false} />
  </Svg>;
};
