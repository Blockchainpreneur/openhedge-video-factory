// TN1B · 07_stop (36.3 s) — same SCHEMATIC chart: the ATR sub-pane (candle ranges as ticks, "ATR"), double it, the 2 × ATR stop under the entry,
// "647.2" and "× 2 = 1,294.4" (held), breakout 1 → stop "−1%", breakout 2 → stop "−1%", tension, breakout 3 (the turtle takes it) and price lifts away.
// T = act-local seconds. b = word times (act-local). b6/dur6 = act 06 beats (its right column fades out at the start).
import React from "react";
import { Svg, W, rp, lerp, c01, EZ, EIO, POS, NEG, C, display, LILAC, TEAL, GOLD } from "../../bots/motifs";
import { QMark } from "../story";
import { Flow } from "../../tn1/figs/01";
import { Frame, Candles, Head, Wall, MA, BuyMark, StopLine, XMark, Bracket, Burst, Flash, Plate, Idle, SchemTag, AtrPane, TradeRows, camAt, mkXY, kd, headOf, pop, pk, fmt1,
  CAM_A, CAM_55, CAM_T, WALL, E1, E2, E3, HIT1, HIT2, ENTRY, STOP, HIGH3, ATR_AVG, AB, AK, CX, PX1, type App, type Cam, type RowS } from "./chart";
import { Panel06, type B6 } from "./06";

export type B7 = Record<string, number>;
type Wt = (w: string, after: number) => number;
export const mkB07 = (wt: Wt, c: (n: string) => number): B7 => ({
  out: wt("out", 0), wrong: wt("wrong", 0), atr: c("atr"), measured: wt("measured", c("atr")), moves: wt("moves", c("atr")), candle: wt("candle", c("atr")), atrW: wt("atr", c("atr") + 1),
  double: c("double"), it: wt("it", c("double")), below: c("below"), stop: wt("stop", c("below")), belowW: wt("below", c("below")), entry: wt("entry", c("below")),
  ex: c("ex"), six: wt("six", c("ex")), f47: wt("forty-seven", c("ex")), x2: c("x2"), thirteen: wt("thirteen", c("x2")), down: wt("down", c("x2")),
  l1: c("l1"), buy1: wt("buy", c("l1")), fails1: wt("fails", c("l1")), stopped: wt("stopped", c("l1")), one1: wt("one", c("l1")),
  l2: c("l2"), brk2: wt("breakout", c("l2")), buy2: wt("buy", c("l2")), fails2: wt("fails", c("l2")), again: wt("again", c("l2")), one2: wt("one", c("l2")),
  feel: c("feel"), honest: wt("honest", c("feel")), third: wt("third", c("feel")), oneQ: wt("one", c("feel")), l3: c("l3"), turtle: wt("turtle", c("l3")), takes: wt("takes", c("l3")), it3: wt("it", c("l3") + 0.6),
  go: c("go"), price: wt("price", c("go")), back: wt("back", c("go")),
});

export const app07 = (b: B7): App => (i: number) => {
  if (i <= E1) return -1;
  const m: Record<number, number> = { 30: b.buy1 + 0.25, 31: b.fails1 - 0.05, 32: b.fails1 + 0.3, 33: b.stopped - 0.25,
    34: b.one1 + 0.25, 35: b.one1 + 0.47, 36: b.one1 + 0.69, 37: b.one1 + 0.91, 38: b.one1 + 1.13, 39: b.brk2,
    40: b.buy2 + 0.3, 41: b.fails2 - 0.05, 42: b.fails2 + 0.18, 43: b.again - 0.05,
    44: b.feel + 0.15, 45: b.feel + 0.48, 46: b.feel + 0.81, 47: b.feel + 1.14, 48: b.feel + 1.47, 49: b.feel + 1.8, 50: b.takes - 0.3,
    51: b.go + 0.35, 52: b.price, 53: b.price + 0.46, 54: b.price + 0.92 };
  return m[i] ?? Infinity;
};
export const cam07 = (T: number, b: B7): Cam => camAt(T, CAM_55, [[0.3, 1.7, CAM_A], [b.l1 - 0.6, 1.8, CAM_T]]);
export const hit1At = (b: B7) => b.stopped, hit2At = (b: B7) => b.again + 0.15;

/** the three trades on the chart. Times are act-local (negative = already there). o12 dims trades 1 & 2 once they are history. */
export type TT = { buy1: number; pulse1: number; stop1: number; hit1: number; brk2: number; buy2: number; stop2: number; hit2: number; high3: number; high3Off: number; brk3: number; buy3: number; stop3: number; o12: number; o3?: number };
export const Trades: React.FC<{ T: number; cam: Cam; tt: TT }> = ({ T, cam, tt }) => {
  const { X, Y } = mkXY(cam); const o12 = tt.o12; const o3 = tt.o3 ?? 1;
  return <g>
    {/* trade 1 */}
    <StopLine T={T} cam={cam} i0={E1} i1={HIT1} cut={rp(T, tt.hit1, 0.5, EZ)} p={STOP[0]} e={rp(T, tt.stop1, 1.0, EZ)} o={lerp(1, 0.55, rp(T, tt.hit1 + 0.6, 0.5)) * o12} />
    <BuyMark T={T} cam={cam} i={E1} at={tt.buy1} p={ENTRY[0]} pulse={tt.pulse1} line={1 - rp(T, tt.hit1, 0.5)} o={lerp(1, 0.6, rp(T, tt.hit1 + 0.6, 0.5)) * o12} pill={T < tt.brk2 + 0.5} />
    <XMark T={T} cam={cam} i={HIT1} p={STOP[0]} at={tt.hit1} o={o12} />
    {/* trade 2 */}
    <Burst t={T} at={tt.brk2 + 0.45} x={X(E2)} y={Y(11.15)} c={POS} R={170} rays />
    <StopLine T={T} cam={cam} i0={E2} i1={HIT2} cut={rp(T, tt.hit2, 0.5, EZ)} p={STOP[1]} e={rp(T, tt.stop2, 0.5, EZ)} o={lerp(1, 0.55, rp(T, tt.hit2 + 0.6, 0.5)) * o12} />
    <BuyMark T={T} cam={cam} i={E2} at={tt.buy2} p={ENTRY[1]} line={1 - rp(T, tt.hit2, 0.5)} o={lerp(1, 0.6, rp(T, tt.hit2 + 0.6, 0.5)) * o12} pill={T < tt.brk3} />
    <XMark T={T} cam={cam} i={HIT2} p={STOP[1]} at={tt.hit2} o={o12} />
    {/* the new 20-candle high before breakout 3 (dashed teal) */}
    {T >= tt.high3 && <g clipPath="url(#tn1bC-clip)" opacity={1 - rp(T, tt.high3Off, 0.6)}><line x1={X(40) - cam.dx / 2} x2={lerp(X(40), PX1 - 8, rp(T, tt.high3, 0.8, EZ))} y1={Y(HIGH3)} y2={Y(HIGH3)} stroke={TEAL} strokeWidth={2.4} strokeDasharray="8 7" strokeDashoffset={-T * 10} /></g>}
    {/* trade 3 */}
    <Burst t={T} at={tt.brk3 + 0.3} x={X(E3)} y={Y(HIGH3)} c={POS} R={240} rays />
    <StopLine T={T} cam={cam} i0={E3} p={STOP[2]} e={rp(T, tt.stop3, 0.6, EZ)} o={o3} />
    <BuyMark T={T} cam={cam} i={E3} at={tt.buy3} p={ENTRY[2]} o={o3} />
  </g>;
};
export const tt07 = (b: B7): TT => ({ buy1: -10, pulse1: b.buy1, stop1: b.stop, hit1: hit1At(b), brk2: b.brk2, buy2: b.buy2, stop2: b.buy2 + 0.15, hit2: hit2At(b), high3: b.feel + 0.1, high3Off: 1e9, brk3: b.takes - 0.3, buy3: b.it3, stop3: b.it3 + 0.15, o12: 1 });
export const rows07 = (b: B7): RowS[] => [
  { frame: b.l1 + 0.6, mark: hit1At(b), val: b.one1, s: "−1%" },
  { frame: b.l2, mark: hit2At(b), val: b.one2, s: "−1%" },
  { frame: b.feel, mark: b.turtle, val: 1e9, win: true, s: "+6%" },
];

/** the right-column numbers: ATR label, 647.2, × 2 = 1,294.4 (dock small at the top once trades start). */
export const Nums07: React.FC<{ T: number; b: B7; o?: number }> = ({ T, b, o = 1 }) => {
  const dk = rp(T, b.l1, 0.8, EIO);
  const eA = rp(T, b.atrW - 0.05, 0.25);
  return <g opacity={o * lerp(1, 0.62, dk)} transform={`translate(${CX},${lerp(240, 172, dk)}) scale(${lerp(1, 0.4, dk)}) translate(${-CX},-240)`}>
    <g opacity={eA} transform={`translate(${CX},300) scale(${T >= b.atrW ? pop(T, b.atrW) : 0.9})`}><text x={0} y={0} textAnchor="middle" fill={LILAC} fontFamily={display} fontSize={76} fontWeight={300} letterSpacing="0.06em">ATR</text></g>
    {T >= b.six - 0.1 && <g opacity={rp(T, b.six - 0.1, 0.2)} transform={`translate(${CX},470) scale(${pop(T, b.six - 0.1)})`}><text x={0} y={0} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={150} fontWeight={300} letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{fmt1(647.2)}</text></g>}
    {T >= b.x2 && <g opacity={rp(T, b.x2 - 0.05, 0.3)}>
      <text x={CX - 206} y={590} textAnchor="start" fontFamily={display} fontSize={62} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>
        <tspan fill={GOLD}>× 2 </tspan><tspan fill={LILAC} opacity={rp(T, b.thirteen - 0.1, 0.2)}>{`= ${fmt1(1294.4)}`}</tspan></text></g>}
    <Flash t={T} at={b.six - 0.1} x={CX} y={500} w={400} c="#fff" />
    <Flash t={T} at={b.f47} x={CX} y={500} w={400} c={LILAC} />
    <Flash t={T} at={b.x2} x={CX - 120} y={612} w={130} c={GOLD} />
    <Flash t={T} at={b.thirteen - 0.1} x={CX} y={612} w={410} c={LILAC} />
  </g>;
};

export const Stop07: React.FC<{ T: number; b: B7; b6: B6; dur6: number }> = ({ T, b, b6, dur6 }) => {
  const app = app07(b); const cam = cam07(T, b); const { X, Y } = mkXY(cam); const head = headOf(T, app);
  const lMeas = 1 - rp(T, b.l1, 0.6); // measuring overlays leave when the trades start
  const xb = X(E1) + cam.dx * 0.78; const s1 = rp(T, b.double, 0.4, EZ), s2 = rp(T, b.it, 0.4, EZ); const puB = Math.max(pk(T, b.x2, 0.7), pk(T, b.thirteen + 0.6, 0.8));
  const k28 = kd(28); const hlE = pk(T, b.candle, 1.2);
  return <Svg>
    <Idle t={T} />
    <Frame t={T} />
    <SchemTag t={T} at={-1} />
    {/* leftovers from act 06: the 55 bracket and the right column fade out */}
    <g opacity={1 - rp(T, 0.15, 0.7)}><Bracket T={T} cam={cam} from={-26} to={28} y={Y(WALL) - 46} e={1} />
      <Plate x={(X(-26) + X(28)) / 2} y={Y(WALL) - 74} s="55" size={64} col={TEAL} /></g>
    <Panel06 T={dur6 + 0.5 + T} b={b6} o={1 - rp(T, 0.1, 0.8)} />
    <MA cam={cam} xr={PX1} upto={(head?.ic ?? E1) + 0.5} o={lerp(1, 0.7, rp(T, b.l1, 0.6))} />
    <Wall T={T} cam={cam} e={1} g={lerp(1, 0.35, rp(T, b.l1, 0.8))} o={lerp(1, 0.55, rp(T, b.l1, 0.8))} crack={-10} />
    <Candles T={T} cam={cam} app={app} glow={(i) => (i === 28 ? hlE : 0)} />
    <Trades T={T} cam={cam} tt={tt07(b)} />
    {/* where do you get out? a dashed arrow dropping under the entry */}
    {(() => { const e = rp(T, b.out - 0.2, 0.4) * (1 - rp(T, b.measured, 0.4)); if (e <= 0) return null; const x = X(E1) + cam.dx * 0.78; const u = (T * 0.9) % 1;
      return <g opacity={e}><line x1={x} x2={x} y1={Y(ENTRY[0]) + 6} y2={Y(ENTRY[0]) + 150} stroke={W(0.6)} strokeWidth={2.4} strokeDasharray="6 6" strokeDashoffset={-T * 30} />
        <circle cx={x} cy={Y(ENTRY[0]) + 10 + 140 * u} r={5} fill={C.peach} opacity={Math.sin(u * Math.PI)} />
        <path d={`M${x - 10},${Y(ENTRY[0]) + 140} L${x},${Y(ENTRY[0]) + 154} L${x + 10},${Y(ENTRY[0]) + 140}`} fill="none" stroke={W(0.6)} strokeWidth={2.4} /></g>; })()}
    {/* one candle's range (lilac) */}
    {(() => { const e = rp(T, b.candle - 0.1, 0.35) * (1 - rp(T, b.double, 0.4)); if (e <= 0) return null; const x = X(28) - cam.dx * 0.62;
      return <g opacity={e}><line x1={x} x2={x} y1={Y(k28.h)} y2={Y(k28.l)} stroke={LILAC} strokeWidth={4} strokeLinecap="round" />
        {[k28.h, k28.l].map((p, k) => <line key={k} x1={x - 7} x2={x + 7} y1={Y(p)} y2={Y(p)} stroke={LILAC} strokeWidth={3} />)}</g>; })()}
    {/* the stop distance: one ATR, doubled (lilac bracket right of the entry) */}
    {T >= b.double && <g opacity={lMeas}>
      <line x1={xb} x2={xb} y1={Y(ENTRY[0])} y2={Y(ENTRY[0]) + (Y(9.9) - Y(10.9)) * s1} stroke={LILAC} strokeWidth={5 + 4 * puB} strokeLinecap="round" />
      <line x1={xb} x2={xb} y1={Y(9.9)} y2={Y(9.9) + (Y(8.9) - Y(9.9)) * s2} stroke={LILAC} strokeWidth={5 + 4 * puB} strokeLinecap="round" opacity={c01(s2 * 4)} />
      {[[10.9, 1], [9.9, s1], [8.9, s2]].map(([p, e], k) => <line key={k} x1={xb - 11} x2={xb + 11} y1={Y(p)} y2={Y(p)} stroke={LILAC} strokeWidth={3} opacity={e} />)}
      <Burst t={T} at={b.it} x={xb} y={Y(8.9)} c={LILAC} R={90} />
    </g>}
    <Burst t={T} at={b.entry} x={X(E1)} y={Y(ENTRY[0])} c="#fff" R={110} />
    <Burst t={T} at={b.belowW} x={X(E1) + 60} y={Y(STOP[0])} c={NEG} R={120} />
    {/* tension before the third breakout */}
    {T >= b.feel && T < b.takes + 0.3 && head && [0, 1, 2].map((k) => { const sp = lerp(0.7, 2.2, rp(T, b.feel, b.takes - b.feel)); const ph = ((T - b.feel) * sp + k / 3) % 1;
      return <circle key={k} cx={X(head.i) + cam.dx * 0.5} cy={Y(head.p)} r={14 + ph * 80} fill="none" stroke={C.peach} strokeWidth={2} opacity={0.6 * (1 - ph) * rp(T, b.feel, 0.4)} />; })}
    {T >= b.takes - 0.3 && T < b.takes + 0.3 && <rect x={X(E3) - cam.dx * 0.3} y={Y(12.6)} width={cam.dx * 0.6} height={Y(11.7) - Y(12.6)} fill="none" stroke={POS} strokeDasharray="4 4" opacity={0.5} />}
    {/* price lifts away from the stop: mint chevrons + the growing gap */}
    {[51, 52, 53, 54].map((i) => { const a = app(i) + 0.3; if (T < a) return null; const e = rp(T, a, 0.3); return <path key={i} d={`M${X(i) - 8},${Y(kd(i).h) - 14} L${X(i)},${Y(kd(i).h) - 24} L${X(i) + 8},${Y(kd(i).h) - 14}`} fill="none" stroke={POS} strokeWidth={2.6} strokeLinecap="round" opacity={e} />; })}
    {T >= b.price && head && (() => { const x = Math.min(PX1 - 20, X(head.i) + cam.dx * 1.4); const e = rp(T, b.price, 0.5);
      return <g opacity={e}><line x1={x} x2={x} y1={Y(STOP[2])} y2={Y(head.p)} stroke={POS} strokeWidth={3} strokeDasharray="6 5" strokeDashoffset={T * 20} />
        {[STOP[2], head.p].map((p, k) => <line key={k} x1={x - 10} x2={x + 10} y1={Y(p)} y2={Y(p)} stroke={POS} strokeWidth={3} />)}</g>; })()}
    <Burst t={T} at={b.back} x={X(E3) + 80} y={Y(STOP[2])} c={POS} R={140} />
    <Head T={T} cam={cam} app={app} />
    {/* the ATR sub-pane */}
    <AtrPane T={T} cam={cam} app={app} e={rp(T, b.measured, 0.6, EZ)} sweep={[b.measured + 0.4, b.moves + 0.6]} avgE={rp(T, b.atrW - 0.5, 0.7, EZ)} hl={28} hlE={hlE} label={b.atrW} pulse={b.ex + 0.2} />
    {/* right column: "?" → candle glyph → numbers → trade rows */}
    <g opacity={rp(T, b.out - 0.3, 0.3) * (1 - rp(T, b.measured - 0.2, 0.4))}><QMark t={T} x={CX} y={480} size={240} at={b.out - 0.3} fs={false} /></g>
    {(() => { const o = rp(T, b.moves - 0.2, 0.4) * (1 - rp(T, b.ex - 0.1, 0.4)); if (o <= 0) return null; const ge = rp(T, b.moves - 0.2, 0.6, EZ); const sA = rp(T, b.candle, 0.4, EZ), sB = rp(T, b.double, 0.4, EZ), sC = rp(T, b.it, 0.4, EZ);
      const top = 420, unit = 110; const bx = CX + 70;
      return <g opacity={o}>
        <g transform={`translate(${CX - 60},${top + unit / 2}) scale(${0.7 + 0.3 * ge})`}><line x1={0} x2={0} y1={-unit / 2} y2={unit / 2} stroke={POS} strokeWidth={3} /><rect x={-24} y={-unit / 2 + 18} width={48} height={unit - 36} rx={3} fill={POS} fillOpacity={0.2} stroke={POS} strokeWidth={3} /></g>
        <line x1={bx} x2={bx} y1={top} y2={top + unit * sA} stroke={LILAC} strokeWidth={6} strokeLinecap="round" />
        <line x1={bx} x2={bx} y1={top + unit} y2={top + unit + unit * sC} stroke={LILAC} strokeWidth={6} strokeLinecap="round" opacity={sB} />
        {[[0, sA], [unit, sA], [2 * unit, sC]].map(([d, e], k) => <line key={k} x1={bx - 14} x2={bx + 14} y1={top + d} y2={top + d} stroke={LILAC} strokeWidth={3} opacity={e} />)}
        <line x1={CX - 130} x2={lerp(CX - 130, CX + 130, rp(T, b.stop, 0.6))} y1={top + 2 * unit} y2={top + 2 * unit} stroke={NEG} strokeWidth={3.4} strokeDasharray="10 7" />
        <line x1={CX - 130} x2={lerp(CX - 130, CX + 130, rp(T, b.entry - 0.2, 0.5))} y1={top} y2={top} stroke="#fff" strokeWidth={2.4} strokeDasharray="7 6" />
        <Burst t={T} at={b.it} x={bx} y={top + 2 * unit} c={LILAC} R={100} />
      </g>; })()}
    <Nums07 T={T} b={b} />
    <Flow t={T} a={[PX1 - 80, AB - ATR_AVG * AK]} b={[CX - 250, 440]} t0={b.ex + 0.2} t1={b.f47} c={LILAC} n={10} lift={140} />
    <Flow t={T} a={[CX - 120, 570]} b={[X(E1) + cam.dx * 0.78, Y(9.9)]} t0={b.thirteen} t1={b.thirteen + 1.0} c={LILAC} n={10} lift={80} />
    <TradeRows T={T} rows={rows07(b)} />
    {[b.honest, b.third].map((at, k) => <g key={k}><Burst t={T} at={at} x={1440} y={400} c={NEG} R={90} /><Burst t={T} at={at + 0.15} x={1440} y={535} c={NEG} R={90} /></g>)}
    <Burst t={T} at={b.turtle} x={1440} y={670} c={POS} R={120} />
  </Svg>;
};
void EIO; void GOLD; void E2;
