// TN1B · 06_break (39.2 s) — the SCHEMATIC chart is born: range under a wall touched 3×, bracket over EXACTLY 20 candles ("20"), wait, breakout candle smashes through,
// "buy" arrow, the 200 average (gold) with price above it, trade with the trend, then 20 → 55 on daily/weekly (the camera widens to show 55 candles).
// T = act-local seconds. b = word times (act-local). Only numbers on screen: 20, 55, 200.
import React from "react";
import { Svg, W, rp, lerp, c01, EZ, EIO, POS, NEG, C, display, TEAL, GOLD, Big, Pill, TickRing, dr } from "../../bots/motifs";
import { Rays } from "../../orb2/figs/01";
import { Flow } from "../../tn1/figs/01";
import { Portrait } from "../story";
import { Frame, Candles, Head, Wall, MA, BuyMark, Bracket, Burst, Flash, Plate, Idle, SchemTag, camAt, mkXY, kd, headOf, pop, pk, ma,
  CAM_A, CAM_55, WALL, TOUCH, E1, CX, PX0, PX1, type App, type Cam } from "./chart";

export type B6 = Record<string, number>;
type Wt = (w: string, after: number) => number;
export const mkB06 = (wt: Wt, c: (n: string) => number): B6 => ({
  big1: wt("big", 0), show: wt("show", 0), chartW: wt("chart", 0), level: wt("level", c("wall")), falls1: wt("falls", c("wall")), again1: wt("again", c("again")), falls2: wt("falls", c("again")),
  again2: wt("again", c("third")), wallW: wt("wall", c("third")), high: c("high"), watched: wt("watched", c("high")), highest: wt("highest", c("high")), last: wt("last", c("high")), twenty: wt("twenty", c("high")),
  wall2: wt("wall", c("high") + 3), wait: c("wait"), dont: wt("dont", c("wait")), guess: wt("guess", c("wait")), waitW: wt("wait", c("wait")), boom: c("boom"), one: wt("one", c("boom")), breaks: wt("breaks", c("boom")),
  through: wt("through", c("boom")), go: c("go"), signal: wt("signal", c("go")), buy: wt("buy", c("go")), trend: c("trend"), filter: wt("filter", c("trend")), draw: wt("draw", c("trend")), two: wt("two-hundred", c("trend")),
  average: wt("average", c("trend")), above: c("above"), aboveW: wt("above", c("above")), only: wt("only", c("above")), brk: wt("breakouts", c("above")), trade: wt("trade", c("above")), withT: wt("trend", c("above")),
  never: wt("never", c("above")), against: wt("against", c("above")), big: c("big"), daily: wt("daily", c("big")), weekly: wt("weekly", c("big")), stretched: wt("stretched", c("big")), tw2: wt("twenty", c("big")),
  f55: wt("fifty-five", c("big")), bigW: wt("big", c("big") + 3), count: wt("count", c("big")),
});

/** candle schedule of act 06 (act-local). Pre-history (−26..−1) is revealed right→left when the wall is stretched to 55. */
export const app06 = (b: B6): App => (i: number) => {
  if (i < 0) return b.stretched + 0.1 + (-1 - i) * 0.034;
  if (i <= 8) return 0.8 + i * 0.42;
  const m: Record<number, number> = { 9: b.level - 0.25, 10: b.level + 0.14, 11: b.level + 0.44, 12: b.falls1 - 0.08, 13: b.falls1 + 0.27, 14: b.falls1 + 0.52, 15: b.falls1 + 0.77,
    16: b.again1 - 0.25, 17: b.again1 + 0.12, 18: b.again1 + 0.42, 19: b.falls2 - 0.1, 20: b.falls2 + 0.12, 21: b.falls2 + 0.32, 22: b.falls2 + 0.52, 23: b.again2 - 0.25,
    24: b.again2 + 0.15, 25: b.again2 + 0.45, 26: b.again2 + 0.75, 27: b.again2 + 1.05, 28: b.again2 + 1.35, 29: b.breaks };
  return m[i] ?? Infinity;
};
export const cam06 = (T: number, b: B6): Cam => camAt(T, CAM_A, [[b.stretched, 1.3, CAM_55]]);
/** the bracket's left candle (9 → −26 while it stretches to 55) */
export const brFrom06 = (T: number, b: B6) => lerp(9, -26, rp(T, b.tw2 + 0.15, Math.max(0.3, b.f55 - b.tw2 - 0.15), EIO));

/** right column of act 06 (also drawn, fading, at the start of act 07). */
export const Panel06: React.FC<{ T: number; b: B6; o?: number }> = ({ T, b, o = 1 }) => {
  const touchAt = TOUCH.map((i) => app06(b)(i) + 0.22);
  // wall glyph: big in the slot during the touches, then docks small at the top (hand-off at "high")
  const dk = rp(T, b.high, 0.7, EIO); const wy = lerp(500, 250, dk), ws = lerp(1, 0.62, dk); const we = rp(T, b.level - 0.1, 0.5, EZ);
  const slotB = (a: number, z: number) => rp(T, a, 0.35) * (1 - rp(T, z, 0.35));
  const arrowE = rp(T, b.big1 - 0.3, 0.7, EZ);
  return <g opacity={o}>
    {/* slot B · 0: the big move (a mint arrow inside a tick ring) */}
    <g opacity={slotB(0.2, b.level - 0.3)} transform={`translate(${CX},500) scale(${0.85 + 0.15 * arrowE})`}>
      <TickRing x={0} y={0} r={130} t={T} n={72} major={6} c={POS} o={0.6} e={rp(T, 0.2, 0.8)} spin={10} />
      {dr("M-80,70 C-30,40 -10,30 10,-10 S50,-60 80,-80", arrowE, POS, 4)}
      <path d="M58,-88 L84,-82 L76,-56" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={c01(arrowE * 2 - 1)} />
    </g>
    {/* the wall glyph + three touch dots */}
    <g opacity={we} transform={`translate(${CX},${wy}) scale(${ws})`}>
      {Array.from({ length: 12 }, (_, k) => { const r = Math.floor(k / 6), cI = k % 6; return <rect key={k} x={-165 + cI * 56 + (r ? 28 : 0) - (r && cI === 5 ? 28 : 0)} y={-58 + r * 30} width={r && cI === 5 ? 26 : 50} height={24} rx={3} fill="none" stroke={W(0.55)} strokeWidth={1.6} opacity={rp(T, b.wallW + k * 0.03, 0.3)} />; })}
      <line x1={-170} x2={170} y1={0} y2={0} stroke="#fff" strokeWidth={3} strokeOpacity={0.9} />
      {[0, 1, 2].map((k) => { const on = rp(T, touchAt[k], 0.25); const p = pk(T, touchAt[k], 0.6); return <g key={k}>
        <circle cx={-90 + k * 90} cy={46} r={14} fill="none" stroke={W(0.4)} strokeWidth={2} />
        <circle cx={-90 + k * 90} cy={46} r={10 * on + 8 * p} fill="#fff" opacity={on} />
        <Burst t={T} at={touchAt[k]} x={-90 + k * 90} y={46} c="#fff" R={90} /></g>; })}
      <g opacity={rp(T, b.wallW - 0.05, 0.3)} transform={`translate(0,${118}) scale(${T >= b.wallW ? pop(T, b.wallW) : 0.9})`}><Pill x={0} y={0} s="the wall" size={36} /></g>
    </g>
    {/* slot B · Dennis watches (real photo) + scan line into the bracket */}
    <g opacity={1 - rp(T, b.wait - 0.2, 0.4)}><Portrait who="dennisFace" t={T} at={b.high} x={CX} y={560} w={230} h={230} round tint={TEAL} /></g>
    {/* slot B · wait: a clock ring */}
    <g opacity={slotB(b.wait, b.boom)}>
      <TickRing x={CX} y={540} r={110} t={T} n={60} major={5} c={W(0.6)} o={0.8} e={rp(T, b.wait, 0.6)} spin={0} />
      <line x1={CX} y1={540} x2={CX + 80 * Math.sin((T - b.wait) * 2.6)} y2={540 - 80 * Math.cos((T - b.wait) * 2.6)} stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
      <line x1={CX} y1={540} x2={CX + 50 * Math.sin((T - b.wait) * 0.3)} y2={540 - 50 * Math.cos((T - b.wait) * 0.3)} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <circle cx={CX} cy={540} r={7} fill="#fff" />
      <g opacity={rp(T, b.waitW - 0.05, 0.3)} transform={`translate(${CX},720) scale(${T >= b.waitW ? pop(T, b.waitW) : 0.9})`}><Pill x={0} y={0} s="wait" size={40} /></g>
    </g>
    {/* slot B · the signal: a candle through a line, then the buy arrow */}
    {(() => { const o2 = slotB(b.boom, b.trend - 0.1); const ce = rp(T, b.breaks, 0.75, EIO); const ae = rp(T, b.signal, 0.4, EZ);
      return <g opacity={o2}>
        <TickRing x={CX} y={540} r={120} t={T} n={72} major={8} c={POS} o={0.5} spin={-8} e={rp(T, b.boom, 0.6)} />
        <line x1={CX - 110} x2={CX + 110} y1={520} y2={520} stroke="#fff" strokeWidth={3} />
        <rect x={CX - 18} y={lerp(570, 460, ce)} width={36} height={lerp(0, 110, ce) + 2} rx={3} fill={POS} fillOpacity={0.35} stroke={POS} strokeWidth={3} />
        <Burst t={T} at={b.through} x={CX} y={520} c={POS} R={170} rays />
        <g opacity={ae} transform={`translate(${CX + 70},${lerp(500, 450, ae)})`}><path d="M0,-40 L-20,-6 L-7,-6 L-7,36 L7,36 L7,-6 L20,-6 Z" fill={POS} /></g>
        <g opacity={rp(T, b.buy - 0.05, 0.3)} transform={`translate(${CX},720) scale(${T >= b.buy ? pop(T, b.buy) : 0.9})`}><Pill x={0} y={0} s="buy" size={40} /></g>
      </g>; })()}
    {/* slot B · the filter: funnel → "200" */}
    {(() => { const fo = rp(T, b.filter - 0.1, 0.4); const fe = rp(T, b.filter, 0.6, EZ);
      return <g opacity={fo}>
        <g transform={`translate(${CX},400) scale(${0.8 + 0.2 * fe})`}>{dr("M-70,-40 H70 L14,18 V52 L-14,64 V18 Z", fe, GOLD, 3)}
          {[0, 1, 2].map((k) => { const u = ((T * 0.8 + k / 3) % 1); return <circle key={k} cx={(k - 1) * 30 * (1 - u)} cy={-60 + u * 120} r={4} fill={GOLD} opacity={Math.sin(u * Math.PI) * fe} />; })}</g>
        <g opacity={rp(T, b.two - 0.05, 0.25)} transform={`translate(${CX},610) scale(${T >= b.two ? pop(T, b.two) : 0.9})`}><Big x={0} y={0} s="200" size={140} c={GOLD} /></g>
        <line x1={CX - 110} x2={lerp(CX - 110, CX + 110, rp(T, b.draw, 0.8))} y1={648} y2={648} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
        <Flash t={T} at={b.two} x={CX} y={672} w={260} c={GOLD} />
      </g>; })()}
    {/* trend vs counter-trend arrows (with the trend = mint; against = grey, struck) */}
    {(() => { const oA = rp(T, b.trade - 0.1, 0.35) * (1 - rp(T, b.daily - 0.3, 0.35)); const e1 = rp(T, b.trade, 0.5, EZ), e2 = rp(T, b.never, 0.45, EZ), st = rp(T, b.against, 0.3);
      return <g opacity={oA}>
        <g transform={`translate(${CX - 90},760) scale(${0.7 + 0.3 * e1})`} opacity={e1}>{dr("M-45,30 L40,-30", 1, POS, 5)}<path d="M14,-34 L42,-32 L36,-6" fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>
        <g transform={`translate(${CX + 90},760) scale(${0.7 + 0.3 * e2})`} opacity={e2 * (1 - 0.55 * st)}>{dr("M-45,-30 L40,30", 1, W(0.7), 5)}<path d="M14,34 L42,32 L36,6" fill="none" stroke={W(0.7)} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <line x1={-50} y1={34} x2={lerp(-50, 50, st)} y2={lerp(34, -34, st)} stroke={NEG} strokeWidth={5} strokeLinecap="round" /></g>
      </g>; })()}
    {/* daily / weekly chips */}
    {[["daily", b.daily, CX - 105], ["weekly", b.weekly, CX + 105]].map(([s, at, x]) => { const a = at as number, X0 = x as number; const e = rp(T, a - 0.05, 0.3);
      return <g key={s as string} opacity={e} transform={`translate(${X0},${770 + (1 - e) * 20})`}>
        <g transform="translate(0,-62)"><rect x={-26} y={-22} width={52} height={44} rx={6} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={2.2} /><line x1={-26} x2={26} y1={-10} y2={-10} stroke="#fff" strokeWidth={2} />
          {Array.from({ length: s === "daily" ? 1 : 7 }, (_, k) => <rect key={k} x={s === "daily" ? -6 : -21 + k * 6} y={-2} width={s === "daily" ? 12 : 4} height={s === "daily" ? 14 : 14} fill={s === "daily" ? POS : W(0.9)} opacity={0.6 + 0.4 * Math.sin(T * 3 + k)} />)}</g>
        <g transform={`scale(${T >= a ? pop(T, a) : 0.9})`}><Pill x={0} y={0} s={s as string} size={34} /></g>
      </g>; })}
  </g>;
};

export const Break06: React.FC<{ T: number; b: B6 }> = ({ T, b }) => {
  const app = app06(b); const cam = cam06(T, b); const { X, Y } = mkXY(cam);
  const touchAt = TOUCH.map((i) => app(i) + 0.22);
  const yBr = Y(WALL) - 46; const from = brFrom06(T, b);
  // bracket count sweep: the 20 candles light one by one between "highest" and "twenty"
  const sw0 = b.highest, sw1 = b.twenty - 0.08; const brE = rp(T, sw0, sw1 - sw0, (x) => x);
  const tickT = (i: number) => lerp(sw0, sw1, (i - 9 + 0.5) / 20);
  const glow = (i: number) => (i >= 9 && i <= 28 ? Math.max(pk(T, tickT(i), 0.6), 0.55 * rp(T, tickT(i), 0.2) * (1 - rp(T, b.wait, 0.6))) : 0);
  const glowAll = (i: number) => Math.max(glow(i), i <= 28 && i >= from - 0.01 ? 0.5 * rp(T, b.f55 - 0.1, 0.3) * (1 - rp(T, b.f55 + 1.6, 0.6)) : 0);
  const head = headOf(T, app); const hx = head ? X(head.i) : 0; const hy = head ? Y(head.p) : 0;
  const lab = T < b.f55 ? "20" : "55"; const labAt = T < b.f55 ? b.twenty : b.f55;
  const labX = (X(from) + X(28)) / 2;
  const maXr = lerp(PX0, PX1, rp(T, b.draw, Math.max(0.4, b.average - b.draw), EIO));
  const ghostO = rp(T, b.one, 0.3) * (1 - rp(T, b.breaks + 0.1, 0.2));
  return <Svg>
    <Idle t={T} />
    <Frame t={T} e={rp(T, 0.1, 1.1, EZ)} />
    <SchemTag t={T} at={b.chartW - 0.2} />
    {/* the big move promise: a dashed mint arc across the empty pane, gone once candles start */}
    <g opacity={rp(T, b.big1 - 0.4, 0.3) * (1 - rp(T, 2.9, 0.8))}>{dr(`M${PX0 + 140},640 C600,620 800,420 ${PX1 - 120},200`, rp(T, b.big1 - 0.4, 1.0, EZ), POS, 3, { strokeDasharray: undefined })}
      <path d={`M${PX1 - 150},196 L${PX1 - 118},198 L${PX1 - 130},228`} fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" opacity={rp(T, b.big1 + 0.5, 0.3)} /></g>
    {/* above-the-200 tint + chevrons */}
    {(() => { const oA = rp(T, b.aboveW - 0.1, 0.4) * (1 - 0.6 * rp(T, b.big, 0.6)); if (oA <= 0) return null;
      return <g opacity={oA} clipPath="url(#tn1bC-clip)">{Array.from({ length: 10 }, (_, k) => { const i = 1 + k * 3; const ap = rp(T, b.aboveW + k * 0.07, 0.3); const ym = (Y(ma(i)) + Y(kd(i).l)) / 2; const bob = 4 * Math.sin(T * 4 + k);
        return <path key={k} d={`M${X(i) - 9},${ym + 6 + bob} L${X(i)},${ym - 4 + bob} L${X(i) + 9},${ym + 6 + bob}`} fill="none" stroke={POS} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" opacity={ap} />; })}</g>; })()}
    <MA cam={cam} xr={maXr} upto={29.5} o={rp(T, b.draw - 0.05, 0.2)} />
    <Wall T={T} cam={cam} e={rp(T, b.level - 0.05, 0.7, EZ)} g={rp(T, b.wallW, 0.5)} o={lerp(0.55, 1, rp(T, b.wallW, 0.4))} crack={b.breaks + 0.38} />
    {/* wall pulses: "that's your wall" + "you wait" ripple along the level */}
    {[b.wall2, b.waitW, b.bigW].map((at, k) => { const e = rp(T, at, 1.0); if (e <= 0 || e >= 1) return null; const xa = X(9) - cam.dx / 2;
      return <g key={k} clipPath="url(#tn1bC-clip)"><line x1={xa} x2={PX1 - 6} y1={Y(WALL)} y2={Y(WALL)} stroke={k === 2 ? POS : "#fff"} strokeOpacity={0.35 * (1 - e)} strokeWidth={6 + 16 * e} />
        <circle cx={lerp(xa, PX1 - 6, e)} cy={Y(WALL)} r={8} fill="#fff" opacity={1 - e} /></g>; })}
    <Candles T={T} cam={cam} app={app} glow={glowAll} />
    {/* ghost of the breakout candle ("one candle") */}
    {ghostO > 0 && <rect x={X(E1) - cam.dx * 0.29} y={Y(10.9)} width={cam.dx * 0.58} height={Y(9.4) - Y(10.9)} rx={2} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="5 5" strokeDashoffset={-T * 20} opacity={ghostO * (0.5 + 0.5 * Math.sin(T * 9))} />}
    {/* the three touches */}
    {touchAt.map((at, k) => <g key={k}><Burst t={T} at={at} x={X(TOUCH[k])} y={Y(WALL)} c="#fff" R={120} />
      {T >= b.highest && <circle cx={X(TOUCH[k])} cy={Y(WALL)} r={11 + 3 * Math.sin(T * 5 + k)} fill="none" stroke={C.peach} strokeWidth={2.6} opacity={rp(T, b.highest + k * 0.1, 0.3) * (1 - rp(T, b.wait, 0.5))} />}</g>)}
    {/* the bracket over EXACTLY 20 candles (→ 55) */}
    <Bracket T={T} cam={cam} from={from} to={28} y={yBr} e={brE} />
    <g opacity={rp(T, labAt - 0.05, 0.2)}><Plate x={labX} y={yBr - 28} s={lab} size={64} col={TEAL} sc={T >= labAt ? pop(T, labAt) : 0.9} /></g>
    <Flash t={T} at={b.twenty} x={labX} y={yBr - 104} w={180} c={TEAL} />
    <Flash t={T} at={b.f55} x={labX} y={yBr - 104} w={240} c={TEAL} />
    {/* scan line from Dennis into the bracket */}
    <Flow t={T} a={[CX - 130, 560]} b={[X(18.5), yBr - 10]} t0={b.watched} t1={b.twenty + 0.6} c={TEAL} n={10} lift={60} />
    {/* "don't guess": a dashed arrow from the price through the wall, struck out */}
    {(() => { const e = rp(T, b.dont, 0.35, EZ); const st = rp(T, b.guess, 0.25); const oG = e * (1 - rp(T, b.waitW - 0.2, 0.5)); if (oG <= 0 || !head) return null;
      return <g opacity={oG}><path d={`M${hx + 14},${hy - 10} Q${hx + 30},${Y(WALL) - 40} ${hx + 40},${Y(WALL) - 110}`} fill="none" stroke={W(0.7)} strokeWidth={3} strokeDasharray="7 6" />
        <path d={`M${hx + 26},${Y(WALL) - 96} L${hx + 40},${Y(WALL) - 114} L${hx + 52},${Y(WALL) - 94}`} fill="none" stroke={W(0.7)} strokeWidth={3} strokeLinecap="round" />
        <g transform={`translate(${hx + 34},${Y(WALL) - 60}) scale(${pop(T, b.guess)})`} opacity={st}><circle r={20} fill="rgba(4,9,13,0.85)" stroke={NEG} strokeWidth={3} /><path d="M-8,-8 L8,8 M8,-8 L-8,8" stroke={NEG} strokeWidth={4} strokeLinecap="round" /></g></g>; })()}
    {/* "you wait": rings breathing at the price head */}
    {T >= b.waitW && T < b.breaks && head && [0, 1, 2].map((k) => { const ph = ((T - b.waitW) * 0.8 + k / 3) % 1; return <circle key={k} cx={hx + cam.dx * 0.5} cy={hy} r={16 + ph * 60} fill="none" stroke={C.peach} strokeWidth={2} opacity={0.6 * (1 - ph)} />; })}
    <Head T={T} cam={cam} app={app} />
    {/* the breakout */}
    <Burst t={T} at={b.breaks + 0.38} x={X(E1)} y={Y(WALL)} c="#fff" R={110} />
    <Burst t={T} at={b.through} x={X(E1)} y={Y(10.9)} c={POS} R={230} rays />
    {T >= b.signal && T < b.signal + 0.7 && <Rays x={X(E1)} y={Y(11.05) - 10} t={T} at={b.signal} c={POS} n={12} r0={20} r1={90} />}
    <BuyMark T={T} cam={cam} i={E1} at={b.buy} p={10.9} pulse={b.brk} />
    {/* "trade with the trend": a long mint arrow riding over the 200 average */}
    {(() => { const e = rp(T, b.trade, Math.max(0.4, b.withT - b.trade + 0.3), EZ); const oT = rp(T, b.trade, 0.2) * (1 - rp(T, b.big + 0.2, 0.5)); if (oT <= 0) return null;
      const pts = Array.from({ length: 31 }, (_, k) => `${k ? "L" : "M"}${X(k - 1).toFixed(1)},${(Y(ma(k - 1)) - 26).toFixed(1)}`).join(" "); const xe = X(29), ye = Y(ma(29)) - 26;
      return <g opacity={oT} clipPath="url(#tn1bC-clip)">{dr(pts, e, POS, 4)}<path d={`M${xe - 22},${ye - 4} L${xe},${ye} L${xe - 16},${ye + 16}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={c01(e * 3 - 2)} /></g>; })()}
    <Burst t={T} at={b.bigW} x={X(E1)} y={Y(10.9)} c={POS} R={260} rays />
    <Panel06 T={T} b={b} />
  </Svg>;
};
void EZ; void GOLD; void c01;
