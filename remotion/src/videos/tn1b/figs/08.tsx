// TN1B · 08_exit (29.3 s) — same SCHEMATIC chart: the third trade climbs, the "sell?" itch (a cursor, no word) greys out, a step marker under each candle's
// previous low, the exit when price breaks it, "+6%", then "−1% −1% +6%" line up → "+4%" (held), the chart tiles into many markets × years,
// and the tiles fold into a napkin card with 4 rule glyphs + "?". T = act-local seconds; b = word times; b7/dur7 = act 07 (its end state is redrawn at t = 0).
import React from "react";
import { Svg, W, rp, lerp, c01, rng, EZ, EIO, POS, NEG, C, display, LILAC, TEAL, GOLD, Big, Pill, TickRing, dr } from "../../bots/motifs";
import { QMark, Shell } from "../story";
import { Flow } from "../../tn1/figs/01";
import { Frame, Candles, Head, Wall, MA, Burst, Flash, Idle, SchemTag, AtrPane, TradeRows, mkXY, kd, headOf, prog, drawn, pop, pk,
  CAM_T, E3, OUT, ENTRY, EXITP, CX, PX0, PX1, PY0, type App, type Cam, type RowS } from "./chart";
import { Trades, Nums07, app07, type B7, type TT } from "./07";

export type B8 = Record<string, number>;
type Wt = (w: string, after: number) => number;
export const mkB08 = (wt: Wt, c: (n: string) => number): B8 => ({
  climbs: wt("climbs", 0), climbs2: wt("climbs", 0.5), itch: c("itch"), finger: wt("finger", c("itch")), itching: wt("itching", c("itch")), sell: wt("sell", c("itch")), lock: wt("lock", c("itch")),
  dont: c("dont"), exit: c("exit"), hold: wt("hold", c("exit")), breaks: wt("breaks", c("exit")), previous: wt("previous", c("exit")), low: wt("low", c("exit")), only: wt("only", c("exit")),
  sell2: wt("sell", c("exit")), six: c("six"), trade: wt("trade", c("six")), sixW: wt("six", c("six")), sum: c("sum"), losses: wt("losses", c("sum")), oneP: wt("one", c("sum")), win: wt("win", c("sum")),
  six2: wt("six", c("sum")), net: c("net"), four: wt("four", c("net")), wrong: wt("wrong", c("net")), twoT: wt("two", c("net")), three: wt("three", c("net")), scale: c("scale"), years: wt("years", c("scale")),
  market: wt("market", c("scale")), market2: wt("market", c("scale") + 2.0), why: c("why"), beginners: wt("beginners", c("why")), fortune: wt("fortune", c("why")), rules: wt("rules", c("why")),
  write: wt("write", c("why")), napkin: wt("napkin", c("why")),
});

export const app08 = (b: B8): App => (i: number) => {
  if (i <= 54) return -1;
  const m: Record<number, number> = { 55: b.climbs, 56: b.climbs + 0.35, 57: b.climbs + 0.7, 58: b.climbs2, 59: b.climbs2 + 0.35, 60: b.climbs2 + 0.75, 61: b.finger, 62: b.finger + 0.9, 63: b.finger + 1.8,
    64: b.dont + 0.27, 65: b.exit - 0.13, 66: b.exit + 0.32, 67: b.exit + 0.77, 68: b.exit + 1.22, 69: b.exit + 1.67, 70: b.previous - 0.27, 71: b.only };
  return m[i] ?? Infinity;
};
/** autoscaled camera (like a trading platform): the window follows the head and widens to keep the climb in view. Continuous with act 07's CAM_T at t = 0. */
export const cam08 = (T: number, app: App): Cam => {
  let top = -1e9; for (let i = E3; i <= OUT; i++) { const e = prog(T, app, i); if (e > 0) top = Math.max(top, drawn(kd(i), e).h); }
  const top0 = CAM_T.pm + 270 / CAM_T.dy, bot0 = CAM_T.pm - 270 / CAM_T.dy;
  const tp = Math.max(top0, top + lerp(1.2, 2.3, rp(T, 0, 6))); const bt = lerp(bot0, 7.6, rp(T, 0, 10.5, EIO));
  const h = headOf(T, app); const i0 = Math.max(CAM_T.i0, (h?.ic ?? 54) - 51);
  return { i0, dx: 22, pm: (tp + bt) / 2, dy: 540 / (tp - bt) };
};
const tt08: TT = { buy1: -10, pulse1: -10, stop1: -10, hit1: -10, brk2: -10, buy2: -10, stop2: -10, hit2: -10, high3: -10, high3Off: 0, brk3: -10, buy3: -10, stop3: -10, o12: 1 };

// tiles: 4 × 3 small schematic charts (markets × years). Tile 0 is the real chart, shrunk.
const TW = 380, TH = 190; const tileXY = (k: number) => [160 + (k % 4) * 412, 180 + Math.floor(k / 4) * 226] as const;
const TILES = Array.from({ length: 12 }, (_, k) => { const R = rng(300 + k * 13); const n = 46; let y = 0.55 + R() * 0.1; const pts: [number, number][] = []; const hiR = 0.38 + R() * 0.08; const kb = 24 + Math.floor(R() * 8);
  for (let j = 0; j < n; j++) { if (j < kb) y = Math.max(hiR + 0.03, Math.min(0.85, y + (R() - 0.5) * 0.16)); else y = Math.max(0.08, y - 0.02 - R() * 0.035 + (R() - 0.5) * 0.05); pts.push([j / (n - 1), y]); }
  return { pts, hi: hiR, kb, n }; });
const Tile: React.FC<{ T: number; k: number; at: number; o?: number }> = ({ T, k, at, o = 1 }) => {
  const e = rp(T, at, 0.5, EZ); if (e <= 0) return null; const [x0, y0] = tileXY(k); const tl = TILES[k]; const dE = rp(T, at + 0.1, 0.9, EZ); const nn = Math.max(2, Math.round(tl.n * dE));
  const P = (p: [number, number]) => `${(x0 + 14 + p[0] * (TW - 28)).toFixed(1)},${(y0 + 12 + p[1] * (TH - 24)).toFixed(1)}`;
  const bx = x0 + 14 + (tl.kb / (tl.n - 1)) * (TW - 28), by = y0 + 12 + tl.hi * (TH - 24); const ph = ((T - at) * 0.45 + k * 0.17) % 1;
  return <g opacity={o * e} transform={`translate(${x0 + TW / 2},${y0 + TH / 2}) scale(${0.85 + 0.15 * e}) translate(${-(x0 + TW / 2)},${-(y0 + TH / 2)})`}>
    <rect x={x0} y={y0} width={TW} height={TH} rx={12} fill="rgba(4,9,13,0.5)" stroke={W(0.26)} strokeWidth={1.4} />
    <line x1={x0 + 14} x2={bx + 10} y1={by} y2={by} stroke="#fff" strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="5 5" />
    <polyline points={tl.pts.slice(0, nn).map(P).join(" ")} fill="none" stroke={W(0.75)} strokeWidth={1.8} strokeLinejoin="round" />
    <polyline points={tl.pts.slice(tl.kb, nn).map(P).join(" ")} fill="none" stroke={POS} strokeWidth={2.4} strokeLinejoin="round" />
    {nn > tl.kb && <><circle cx={bx} cy={by} r={5} fill={POS} /><circle cx={bx} cy={by} r={8 + ph * 26} fill="none" stroke={POS} strokeWidth={1.6} opacity={1 - ph} /></>}
  </g>;
};

/** napkin card with the 4 rule glyphs (risk a little · buy the breakout · cut losers fast · let winners run) */
const Napkin: React.FC<{ T: number; at: number; g: number[] }> = ({ T, at, g }) => {
  const e = rp(T, at, 0.6, EZ); if (e <= 0) return null; const ge = g.map((a) => rp(T, a, 0.45, EZ)); const w = 560, h = 400;
  const cell = (k: number, x: number, y: number, kid: React.ReactNode) => <g key={k} transform={`translate(${x},${y}) scale(${0.6 + 0.4 * ge[k]})`} opacity={ge[k]}>
    <circle r={78} fill="none" stroke={W(0.16)} strokeWidth={1.2} /><Burst t={T} at={g[k]} x={0} y={0} c={POS} R={90} />{kid}</g>;
  const sl = 0.12 + 0.03 * Math.sin(T * 2);
  return <g transform={`translate(960,470) rotate(${lerp(-9, -3, e)}) scale(${0.6 + 0.4 * e})`} opacity={c01(e * 2)}>
    <path d={`M${-w / 2},${-h / 2} H${w / 2 - 50} L${w / 2},${-h / 2 + 50} V${h / 2} H${-w / 2} Z`} fill="rgba(242,211,190,0.07)" stroke={C.peach} strokeWidth={2.4} />
    <path d={`M${w / 2 - 50},${-h / 2} V${-h / 2 + 50} H${w / 2}`} fill="none" stroke={C.peach} strokeWidth={2} />
    {[-60, 0, 60].map((yy, k) => <line key={k} x1={-w / 2 + 30} x2={w / 2 - 30} y1={yy + 4} y2={yy + 4} stroke={W(0.06)} strokeWidth={1} />)}
    {cell(0, -135, -95, <g><circle r={46} fill="none" stroke="#fff" strokeWidth={2.6} /><path d={`M0,0 L0,-46 A46,46 0 0 1 ${46 * Math.sin(sl * 2)},${-46 * Math.cos(sl * 2)} Z`} fill={POS} /></g>)}
    {cell(1, 135, -95, <g><line x1={-52} x2={52} y1={8} y2={8} stroke="#fff" strokeWidth={3} />{[-40, -12, 16].map((x, k) => <rect key={k} x={x} y={-4} width={22} height={9} rx={2} fill="none" stroke={W(0.6)} strokeWidth={1.4} />)}
      <path d={`M-10,44 L10,${-36 - 4 * Math.sin(T * 4)}`} stroke={POS} strokeWidth={4} strokeLinecap="round" /><path d={`M-2,${-30 - 4 * Math.sin(T * 4)} L11,${-40 - 4 * Math.sin(T * 4)} L16,-24`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" /></g>)}
    {cell(2, -135, 95, <g><line x1={-52} x2={52} y1={-22} y2={-22} stroke="#fff" strokeWidth={2.4} strokeDasharray="7 6" /><line x1={-52} x2={52} y1={26} y2={26} stroke={NEG} strokeWidth={3} strokeDasharray="9 6" strokeDashoffset={-T * 16} />
      <line x1={0} x2={0} y1={-16} y2={20} stroke={LILAC} strokeWidth={3} /></g>)}
    {cell(3, 135, 95, <g><path d="M-54,36 L-34,36 L-34,20 L-14,20 L-14,2 L6,2 L6,-16 L26,-16 L26,-34 L52,-34" fill="none" stroke={POS} strokeWidth={3.4} strokeLinejoin="round" /><circle cx={52} cy={-34} r={5 + Math.sin(T * 5)} fill={POS} /></g>)}
  </g>;
};

export const Exit08: React.FC<{ T: number; b: B8; b7: B7; dur7: number }> = ({ T, b, b7, dur7 }) => {
  const app = app08(b); const cam = cam08(T, app); const { X, Y } = mkXY(cam); const head = headOf(T, app); const hx = head ? X(head.i) + cam.dx * 0.5 : 0, hy = head ? Y(head.p) : 0;
  const T7 = dur7 + 0.5 + T;
  // phases
  const dimC = rp(T, b.sum - 0.1, 0.6) * (1 - rp(T, b.scale, 0.6)); const tileE = rp(T, b.scale + 0.1, 0.8, EIO); const fold = (k: number) => rp(T, b.why + k * 0.035, 0.65, EIO);
  const s0 = TW / (PX1 - PX0); const [tx0, ty0] = tileXY(0);
  const chartTf = `translate(${lerp(0, tx0 - PX0 * s0, tileE)},${lerp(0, ty0 + (TH - 540 * s0) / 2 - PY0 * s0, tileE)}) scale(${lerp(1, s0, tileE)})`;
  const foldTf = (k: number) => { const f = fold(k); const [x0, y0] = tileXY(k); const cx = x0 + TW / 2, cy = y0 + TH / 2; return `translate(${lerp(0, 960 - cx, f)},${lerp(0, 470 - cy, f)}) translate(${cx},${cy}) scale(${lerp(1, 0.18, f)}) translate(${-cx},${-cy})`; };
  // +6% on the winner row, sum fly, +4%
  const rows: RowS[] = [{ frame: -10, mark: -10, val: -10, s: "−1%" }, { frame: -10, mark: -10, val: -10, s: "−1%" }, { frame: -10, mark: -10, val: b.sixW, win: true, s: "+6%" }];
  const fly = [rp(T, b.losses, 0.6, EIO), rp(T, b.oneP - 0.1, 0.6, EIO), rp(T, b.six2 - 0.35, 0.6, EIO)];
  const eqO = 1 - rp(T, b.scale, 0.5);
  // previous-low steps (for candle i the step sits at the low of candle i − 1)
  const stepT = (i: number) => Math.max(lerp(b.hold, b.hold + 0.9, (i - 51) / 13), app(i - 1) + 0.3);
  const lastStep = (() => { let k = -1; for (let i = 51; i <= OUT; i++) if (T >= stepT(i)) k = i; return k; })();
  const ex = { x: X(OUT), y: Y(EXITP) };
  return <Svg>
    <Idle t={T} o={1 - 0.5 * rp(T, b.why, 0.6)} />
    <SchemTag t={T} at={-1} o={1 - rp(T, b.why + 0.3, 0.5)} />
    {/* ── the chart (shrinks into tile 0, then folds into the napkin) */}
    <g transform={foldTf(0)} opacity={1 - fold(0)}><g transform={chartTf} opacity={1 - 0.8 * dimC}>
      <Frame t={T} />
      <MA cam={cam} xr={PX1} upto={(head?.ic ?? 54) + 0.5} o={0.7} />
      <Wall T={T} cam={cam} e={1} g={0.35} o={0.55} crack={-10} />
      <Candles T={T} cam={cam} app={app} />
      <Trades T={T} cam={cam} tt={tt08} />
      {/* climb chevrons */}
      {Array.from({ length: 16 }, (_, k) => 55 + k).map((i) => { const a = app(i) + 0.3; if (T < a) return null; const e = rp(T, a, 0.3) * (1 - 0.6 * rp(T, a + 1.5, 0.6)); const yh = Y(kd(i).h);
        return <path key={i} d={`M${X(i) - 7},${yh - 12} L${X(i)},${yh - 21} L${X(i) + 7},${yh - 12}`} fill="none" stroke={POS} strokeWidth={2.4} strokeLinecap="round" opacity={e} />; })}
      {/* previous-low steps */}
      <g clipPath="url(#tn1bC-clip)">{Array.from({ length: OUT - 50 }, (_, k) => 51 + k).map((i) => { if (T < stepT(i)) return null; const e = rp(T, stepT(i), 0.3, EZ); const lv = kd(i - 1).l; const y = Y(lv) + 6; const isL = i === lastStep; const isOut = i === OUT;
        const col = isOut ? C.peach : POS; const op = (isL ? 1 : 0.6) * e; const yPrev = i > 51 ? Y(kd(i - 2).l) + 6 : y;
        return <g key={i} opacity={op}><line x1={X(i) - cam.dx * 0.5} x2={X(i) - cam.dx * 0.5} y1={yPrev} y2={y} stroke={col} strokeWidth={1.6} strokeOpacity={0.6} />
          <line x1={X(i) - cam.dx * 0.5} x2={X(i) - cam.dx * 0.5 + cam.dx * e} y1={y} y2={y} stroke={col} strokeWidth={isL ? 3.6 : 2.4} strokeLinecap="round" />
          {isL && <circle cx={X(i)} cy={y} r={7 + 7 * pk(T, b.previous, 0.8) + 2 * Math.sin(T * 6)} fill="none" stroke={col} strokeWidth={2} />}</g>; })}</g>
      <Burst t={T} at={b.previous} x={X(OUT)} y={Y(EXITP) + 6} c={C.peach} R={120} />
      {/* the exit */}
      {T >= b.sell2 && <g><g transform={`translate(${ex.x},${ex.y}) scale(${pop(T, b.sell2)})`}><circle r={16} fill={GOLD} opacity={0.9} /><circle r={28 + 3 * Math.sin(T * 6)} fill="none" stroke={GOLD} strokeWidth={2.6} />
        <path d="M-9,-58 L0,-42 L9,-58" fill="none" stroke={GOLD} strokeWidth={3} strokeLinecap="round" /><line x1={0} x2={0} y1={-80} y2={-44} stroke={GOLD} strokeWidth={3} strokeLinecap="round" /></g>
        <Burst t={T} at={b.sell2} x={ex.x} y={ex.y} c={GOLD} R={170} rays /></g>}
      {/* +6%: the winner's span, entry → exit */}
      {T >= b.trade - 0.2 && (() => { const e = rp(T, b.trade - 0.2, 0.8, EZ); const xb = Math.min(PX1 - 16, X(OUT) + cam.dx * 1.4); const ya = Y(ENTRY[2]), yb = Y(EXITP);
        return <g opacity={rp(T, b.trade - 0.2, 0.3)}><line x1={X(E3)} x2={xb} y1={ya} y2={ya} stroke={POS} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="5 6" />
          <line x1={X(OUT - 1)} x2={xb} y1={yb} y2={yb} stroke={POS} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="5 6" />
          <line x1={xb} x2={xb} y1={ya} y2={lerp(ya, yb, e)} stroke={POS} strokeOpacity={0.18} strokeWidth={14} /><line x1={xb} x2={xb} y1={ya} y2={lerp(ya, yb, e)} stroke={POS} strokeWidth={4} strokeLinecap="round" />
          {[ya, yb].map((y, k) => <line key={k} x1={xb - 10} x2={xb + 10} y1={y} y2={y} stroke={POS} strokeWidth={3} opacity={k ? e : 1} />)}</g>; })()}
      <Head T={T} cam={cam} app={app} o={1 - rp(T, b.sell2, 0.4)} />
    </g></g>
    {/* leftovers from act 07: ATR pane + docked numbers fade */}
    <AtrPane T={T7} cam={cam} app={app07(b7)} e={1} sweep={[-9, -8]} avgE={1} label={-9} o={1 - rp(T, 0.1, 0.8)} />
    <Nums07 T={T7} b={b7} o={1 - rp(T, 0.2, 0.8)} />
    {/* the itch: a cursor near the price, a click-ripple and a lock; "don't" greys it out */}
    {(() => { const e = rp(T, b.finger - 0.1, 0.35) * (1 - rp(T, b.exit - 0.2, 0.5)); if (e <= 0 || !head) return null; const g = rp(T, b.dont, 0.3); const it = rp(T, b.itching, 0.4) * (1 - g);
      const cx = hx + 34 + 5 * it * Math.sin(T * 31), cy = hy + 54 + 4 * it * Math.cos(T * 27); const col = g > 0.5 ? W(0.35) : "#fff"; const lk = rp(T, b.lock, 0.4, EZ);
      return <g opacity={e}>
        <g transform={`translate(${cx},${cy}) scale(${(T >= b.finger ? pop(T, b.finger) : 0.9) * (1 + 0.08 * Math.sin(T * 9) * (1 - g))})`}>
          <path d="M0,0 L0,40 L10,30 L18,48 L25,45 L17,27 L31,27 Z" fill={g > 0.5 ? "rgba(255,255,255,0.15)" : "rgba(4,9,13,0.9)"} stroke={col} strokeWidth={2.6} strokeLinejoin="round" /></g>
        {T >= b.sell && T < b.dont + 0.4 && [0, 1].map((k) => { const ph = ((T - b.sell) * 1.4 + k / 2) % 1; return <circle key={k} cx={cx} cy={cy} r={8 + ph * 40} fill="none" stroke={NEG} strokeWidth={2} opacity={(1 - ph) * (1 - g)} />; })}
        <g transform={`translate(${hx - 96},${hy - 26})`} opacity={lk * (1 - 0.6 * g)}><rect x={-16} y={-8} width={32} height={26} rx={5} fill="rgba(4,9,13,0.85)" stroke={col} strokeWidth={2.4} />
          <path d={`M-10,-8 V${-16 + 6 * (1 - lk)} A10,10 0 0 1 10,-16 V-8`} fill="none" stroke={col} strokeWidth={2.6} /></g>
        {g > 0 && <g transform={`translate(${cx + 14},${cy + 22}) scale(${pop(T, b.dont)})`} opacity={g}><circle r={40} fill="none" stroke={NEG} strokeWidth={3.4} /><line x1={-28} y1={28} x2={28} y2={-28} stroke={NEG} strokeWidth={3.4} strokeLinecap="round" /></g>}
        <Burst t={T} at={b.dont} x={cx + 14} y={cy + 22} c={NEG} R={120} />
      </g>; })()}
    {/* right column: the "previous low" legend + the trade rows (they fly into the sum) */}
    {(() => { const o = rp(T, b.previous - 0.1, 0.35) * (1 - rp(T, b.sum - 0.2, 0.4)); if (o <= 0) return null;
      return <g opacity={o}><g transform={`translate(${CX - 150},250)`}><path d="M-36,22 H-12 V6 H12 V-10 H36" fill="none" stroke={C.peach} strokeWidth={3.4} strokeLinejoin="round" /><circle cx={36} cy={-10} r={5 + Math.sin(T * 5)} fill={C.peach} /></g>
        <g opacity={rp(T, b.low - 0.05, 0.3)} transform={`translate(${CX + 40},250) scale(${T >= b.low ? pop(T, b.low) : 0.9})`}><Pill x={0} y={0} s="previous low" size={32} /></g></g>; })()}
    <Flow t={T} a={[X(OUT), Y(EXITP) + 6]} b={[CX - 150, 262]} t0={b.previous} t1={b.low + 0.6} c={C.peach} n={8} lift={40} />
    <g opacity={eqO}><TradeRows T={T} rows={rows} fly={fly} to={[[690, 380, 1.15], [960, 380, 1.15], [1250, 380, 1.15]]} /></g>
    <Flow t={T} a={[Math.min(PX1 - 16, X(OUT) + cam.dx * 1.4), (Y(ENTRY[2]) + Y(EXITP)) / 2]} b={[1720, 640]} t0={b.trade} t1={b.sixW} c={POS} n={8} lift={60} />
    {/* the sum → +4% */}
    <g opacity={eqO}>
      <line x1={560} x2={lerp(560, 1380, rp(T, b.six2 + 0.3, 0.6, EZ))} y1={440} y2={440} stroke={W(0.6)} strokeWidth={2.4} />
      {T >= b.four - 0.08 && <g opacity={rp(T, b.four - 0.08, 0.15)} transform={`translate(960,660) scale(${pop(T, b.four - 0.08)})`}><Big x={0} y={0} s="+4%" size={230} c={POS} /></g>}
      <Flash t={T} at={b.four - 0.05} x={960} y={700} w={420} c={POS} />
      {[0, 1, 2].map((k) => { const at = k < 2 ? b.twoT + k * 0.12 : b.three; const e = rp(T, at - 0.05, 0.3); const x = 870 + k * 90, y = 770;
        return <g key={k} opacity={e} transform={`translate(${x},${y}) scale(${T >= at ? pop(T, at) : 0.9})`}><circle r={26} fill="rgba(4,9,13,0.8)" stroke={k < 2 ? NEG : POS} strokeWidth={3} />
          {k < 2 ? <path d="M-9,-9 L9,9 M9,-9 L-9,9" stroke={NEG} strokeWidth={4} strokeLinecap="round" /> : <path d="M-10,1 L-3,9 L11,-8" fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" />}</g>; })}
    </g>
    {/* tiles: markets × years */}
    {Array.from({ length: 11 }, (_, j) => j + 1).map((k) => { const r = Math.floor(k / 4); const at = r === 0 ? b.years + (k - 1) * 0.1 : r === 1 ? b.market + (k % 4) * 0.08 : b.market2 + (k % 4) * 0.08;
      return <g key={k} transform={foldTf(k)} opacity={1 - fold(k)}><Tile T={T} k={k} at={at} /></g>; })}
    {T >= b.scale && T < b.why + 1 && <TickRing x={960} y={500} r={lerp(260, 820, rp(T, b.scale, 1.5, EZ))} t={T} n={160} major={16} c={W(0.3)} o={0.5 * (1 - rp(T, b.why, 0.6))} spin={5} />}
    {/* the napkin */}
    <Napkin T={T} at={b.why + 0.35} g={[b.beginners, b.fortune - 0.3, b.rules, b.write]} />
    <Burst t={T} at={b.fortune} x={960} y={470} c={GOLD} R={380} />
    <g opacity={rp(T, b.why + 0.3, 0.4)}><QMark t={T} x={1460} y={470} size={190} at={b.why + 0.3} fs={false} /></g>
    <Burst t={T} at={b.napkin} x={1460} y={440} c={C.peach} R={200} />
    {T >= b.why && <Shell x={960} y={470} t={T} r={120} rings={4} col={POS} o={0.07 * rp(T, b.why, 0.8)} />}
  </Svg>;
};
void LILAC; void TEAL; void display; void dr; void c01;
