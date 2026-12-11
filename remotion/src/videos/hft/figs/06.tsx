// HFT v1 · 06_fees — Test 4: the fees. The exchange's GOLD ring fills on every trade; a taker arrow hits the resting ask (taker fee);
// 0.04–0.05% in a magnifier; bps bars 4–5 → 8–10 (crash) vs the 2.06 edge; balance beam; "> c" struck; the fee staircase to 0.017% (> $25B / month);
// volume gauge off by ≈ $25B (scratch); 3.4 / 3.0 top tiers still above the 2.06 line; biggest customer still pays; race track exit;
// mid CTA (OpenHedge logo alone, plug and play); the 2-bps window + "?".
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { shake, slam, Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, path, StepPair, TickRing, Pulse, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Book } from "./04";

const P = (x: number, y: number, r: number, a: number) => [x + Math.cos(a) * r, y + Math.sin(a) * r] as const;
const arcD = (x: number, y: number, r: number, a0: number, a1: number) => `M${P(x, y, r, a0)[0]},${P(x, y, r, a0)[1]} A${r},${r} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} ${a1 > a0 ? 1 : 0} ${P(x, y, r, a1)[0]},${P(x, y, r, a1)[1]}`;

// ── paid · the exchange = a GOLD tick ring in the centre; 6 traders orbit; every pass through the gate sends a GOLD fee line in and lights a tick.
export const Paid06: React.FC<{ t: number; b: { exchange: number; only: number; paid: number; every: number } }> = ({ t, b }) => {
  const x = 960, y = 450, r = 170, R0 = 380; const n = 6; const sp = 0.25 + 0.5 * rp(t, b.every, 0.6);
  const lit = t > b.paid ? Math.min(72, Math.floor((t - b.paid) * (t > b.every ? 30 : 8))) : 0;
  return <Svg>
    <TickRing x={x} y={y} r={R0} t={t} n={120} major={10} c={W(0.2)} o={0.6} e={rp(t, 0, 1)} spin={1} />
    {Array.from({ length: n }, (_, i) => { const ph = (i / n + t * sp * 0.25) % 1; const a = ph * Math.PI * 2 - Math.PI / 2; const [px, py] = P(x, y, R0, a); const hit = ph < 0.05 && t > b.paid;
      return <g key={i}>
        <path d={arcD(x, y, R0, a - 0.38, a)} fill="none" stroke="#fff" strokeWidth={2} strokeOpacity={0.35 * lerp(1, 0.5, rp(t, b.only, 0.5))} strokeLinecap="round" />
        <circle cx={px} cy={py} r={9} fill="#fff" opacity={lerp(0.95, 0.45, rp(t, b.only, 0.5))} />
        {hit && <line x1={px} y1={py} x2={x} y2={y - r - 16} stroke={GOLD} strokeWidth={2} strokeOpacity={0.8} />}
      </g>; })}
    <g opacity={rp(t, 0, 0.5)}>
      <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2.4} />
      {Array.from({ length: 72 }, (_, i) => { const a = -Math.PI / 2 + (i / 72) * Math.PI * 2; const [a0, a1] = [P(x, y, r - 24, a), P(x, y, r - 6, a)];
        return <line key={i} x1={a0[0]} y1={a0[1]} x2={a1[0]} y2={a1[1]} stroke={GOLD} strokeWidth={2} strokeOpacity={i < lit ? 1 : 0.15} />; })}
    </g>
    <g opacity={rp(t, b.exchange, 0.4)}><Lb x={x} y={y + 14} s="exchange" size={36} c={GOLD} /></g>
    {t >= b.exchange && <Rings x={x} y={y} t={t} at={b.exchange} c={GOLD} R={260} n={2} />}
    {t >= b.every && <Pulse x={x} y={y} t={t} at={b.every} c={GOLD} R={300} n={3} />}
    {t < b.paid && <Pulse x={x} y={y} t={t} at={0} c={GOLD} R={260} n={2} />}
    {(() => { const a = -Math.PI / 2 + t * 1.2; return <line x1={x} y1={y} x2={P(x, y, r - 34, a)[0]} y2={P(x, y, r - 34, a)[1]} stroke={GOLD} strokeWidth={2} strokeOpacity={0.6 * rp(t, 0.2, 0.5)} strokeLinecap="round" />; })()}
  </Svg>;
};

// ── taker · order-book ladder; a taker arrow comes in and hits the best (resting) ask on "hit"; the ask glows on "already"; a coral toll notch + "taker fee" on "taker".
export const Taker06: React.FC<{ t: number; b: { hit: number; there: number; taker: number } }> = ({ t, b }) => {
  const bx = 820, by = 470; const ar = rp(t, b.hit - 0.5, 0.5, EIO); const ax = lerp(1700, bx + 150, ar), ay = by - 34;
  return <Svg>
    <Book x={bx} y={by} t={t} e={rp(t, 0, 0.8, EIO)} L={340} hot={rp(t, b.there, 0.4)} />
    <Lb x={bx - 260} y={by - 34 * 7 - 26} s="asks" size={28} c={NEG} /><Lb x={bx - 260} y={by + 34 * 7 + 46} s="bids" size={28} c={POS} />
    {ar > 0 && <g><line x1={1700} x2={ax} y1={ay} y2={ay} stroke="#fff" strokeWidth={2.6} strokeLinecap="round" /><path d={`M${ax + 18},${ay - 12} L${ax},${ay} L${ax + 18},${ay + 12}`} fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" /></g>}
    {t >= b.hit && <Rings x={bx + 150} y={ay} t={t} at={b.hit} c={NEG} R={180} n={2} />}
    <g opacity={rp(t, b.taker, 0.35)}>
      <line x1={1300} x2={1300} y1={ay - 40} y2={ay + 40} stroke={NEG} strokeWidth={3} />
      <circle cx={1300} cy={ay} r={14} fill="none" stroke={NEG} strokeWidth={2.4} />
      <Pill x={1300} y={ay - 90} s="taker fee" bg={NEG} size={32} />
    </g>
  </Svg>;
};

// ── reg · "Binance Futures" (GOLD); a trade = a white circle; a magnifier zooms on a hairline coral sliver of it; "0.04" on "four", "0.04–0.05%" on "five".
export const Reg06: React.FC<{ t: number; b: { binance: number; four: number; five: number } }> = ({ t, b }) => {
  const cx = 600, cy = 470, r = 220; const mx = 1260, my = 430, mr = 210; const m = rp(t, 0.2, 0.9, EIO);
  const a0 = -0.12, a1 = -0.1; const pt = P(cx, cy, r, -0.11);
  return <Svg>
    <Glow d={arcD(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * 0.9999 * rp(t, 0, 0.9, EIO))} c="#fff" sw={2} />
    <path d={`M${cx},${cy} L${P(cx, cy, r, a0)[0]},${P(cx, cy, r, a0)[1]} L${P(cx, cy, r, a1)[0]},${P(cx, cy, r, a1)[1]} Z`} fill={NEG} stroke={NEG} strokeWidth={1} opacity={rp(t, b.four, 0.4)} />
    <g opacity={m}>
      <circle cx={pt[0]} cy={pt[1]} r={22} fill="none" stroke={W(0.6)} strokeWidth={1.4} />
      <line x1={pt[0] + 14} y1={pt[1] - 17} x2={mx - mr * 0.75} y2={my - mr * 0.66} stroke={W(0.3)} strokeWidth={1} strokeDasharray="3 6" />
      <line x1={pt[0] + 14} y1={pt[1] + 17} x2={mx - mr * 0.75} y2={my + mr * 0.66} stroke={W(0.3)} strokeWidth={1} strokeDasharray="3 6" />
      <circle cx={mx} cy={my} r={mr} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.2} />
      <TickRing x={mx} y={my} r={mr + 14} t={t} n={72} major={6} c={W(0.3)} spin={2} />
      {/* zoomed: the circle's edge as a gentle arc with a coral wedge */}
      <path d={`M${mx - 180},${my + 120} Q${mx},${my - 60} ${mx + 180},${my + 120}`} fill="none" stroke="#fff" strokeWidth={2} />
      <path d={`M${mx - 16},${my + 31} L${mx + 22},${my + 31} L${mx + 6},${my + 190} Z`} fill={NEG} fillOpacity={0.35} stroke={NEG} strokeWidth={2} opacity={rp(t, b.four, 0.4)} />
    </g>
    <g opacity={rp(t, b.binance, 0.4)}><Lb x={cx} y={cy - r - 50} s="Binance Futures" size={34} c={GOLD} /></g>
    {(() => { const u = rp(t, 0, 0.8, EIO); return <g opacity={lerp(1, 0.5, u)}><Pill x={lerp(1300, 1660, u)} y={lerp(380, 130, u)} s="taker fee" bg={NEG} size={32} /></g>; })()}
    {(() => { const a = -Math.PI / 2 + t * 1.5; const [px, py] = P(cx, cy, r, a); return <g opacity={rp(t, 0.1, 0.4)}><circle cx={px} cy={py} r={7} fill="#fff" /><circle cx={px} cy={py} r={16} fill="#fff" fillOpacity={0.12} /></g>; })()}
    <TickRing x={cx} y={cy} r={r + 22} t={t} n={60} major={5} c={W(0.3)} o={0.6} e={rp(t, 0, 0.9)} spin={3} />
    <g opacity={rp(t, b.four, 0.3)}><Big x={mx} y={my + mr + 130} s={t >= b.five ? SRC.takerPct : "0.04"} size={96} c={NEG} /></g>
    {t >= b.five && <Rings x={mx} y={my} t={t} at={b.five} c={NEG} R={300} n={2} />}
  </Svg>;
};

// bps axis shared by the bar figures
const AX = { x0: 380, x1: 1560, y0: 760, k: 50 }; // k = px per bp → 10 bps = 500 px
const by = (v: number) => AX.y0 - v * AX.k;
const Axis: React.FC<{ e: number; max?: number }> = ({ e, max = 10 }) => <g opacity={e}>
  {dr(`M${AX.x0},${AX.y0} L${AX.x1},${AX.y0}`, e, W(0.55), 1.5)}{dr(`M${AX.x0},${AX.y0} L${AX.x0},${by(max) - 20}`, e, W(0.35), 1.2)}
  {Array.from({ length: max / 2 + 1 }, (_, i) => <g key={i}><line x1={AX.x0 - 10} x2={AX.x0} y1={by(i * 2)} y2={by(i * 2)} stroke={W(0.5)} /><Lb x={AX.x0 - 18} y={by(i * 2) + 9} s={`${i * 2}`} size={28} c={W(0.55)} a="end" /></g>)}
  <Lb x={AX.x0 - 20} y={by(max) - 40} s="bps" size={28} c={W(0.6)} a="start" />
</g>;
/** Range bar: solid outline to `lo`, dashed band lo → hi. g = grow 0..1. */
const RBar: React.FC<{ x: number; lo: number; hi?: number; g: number; c: string; w?: number; fill?: number }> = ({ x, lo, hi, g, c, w = 120, fill = 0.1 }) => { if (g <= 0) return null; const top = by(lo * g); const hiY = hi ? by(lo + (hi - lo) * g) : top;
  return <g>
    <rect x={x - w / 2} y={top} width={w} height={AX.y0 - top} fill={c} fillOpacity={fill} stroke={c} strokeWidth={2.2} />
    {hi && <rect x={x - w / 2} y={hiY} width={w} height={top - hiY} fill="none" stroke={c} strokeWidth={1.6} strokeDasharray="5 6" />}
  </g>; };

// ── bps45/in/b810/edge2 · taker bar 4–5 bps on the cue; "in + out" stack grows, lands 8–10 bps on "eight" (CRASH: shake); mint edge bar 2.06 on "two".
export const Bars06: React.FC<{ t: number; b: { inn: number; eight: number; edge: number; two: number } }> = ({ t, b }) => {
  const sx = shake(t, b.eight, 18); const xs = [620, 980, 1340];
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <Axis e={rp(t, 0, 0.6)} />
      <RBar x={xs[0]} lo={SRC.takerBps[0]} hi={SRC.takerBps[1]} g={rp(t, 0, 0.5, EIO)} c={NEG} />
      <g opacity={rp(t, 0.1, 0.3)}><Lb x={xs[0]} y={by(SRC.takerBps[1]) - 22} s={`${SRC.takerBps[0]}–${SRC.takerBps[1]} bps`} size={44} c={NEG} /><Lb x={xs[0]} y={AX.y0 + 44} s="one way" size={28} c={W(0.7)} /></g>
      <RBar x={xs[1]} lo={SRC.inOut[0]} hi={SRC.inOut[1]} g={t < b.eight ? 0.45 * rp(t, b.inn, 0.6, EIO) : lerp(0.45, 1, rp(t, b.eight, 0.3, EIO))} c={NEG} fill={0.16} />
      <g opacity={rp(t, b.inn, 0.3)}><Lb x={xs[1]} y={AX.y0 + 44} s="in + out" size={28} c={W(0.7)} /></g>
      <g opacity={rp(t, b.eight, 0.25)}><Lb x={xs[1]} y={by(SRC.inOut[1]) - 22} s={`${SRC.inOut[0]}–${SRC.inOut[1]} bps`} size={44} c={NEG} w={400} /></g>
      {t >= b.eight && <Rings x={xs[1]} y={by(SRC.inOut[0])} t={t} at={b.eight} c={NEG} R={300} n={3} />}
      <RBar x={xs[2]} lo={SRC.decay[0][1]} g={rp(t, b.edge, b.two - b.edge, EIO)} c={POS} fill={0.14} />
      <g opacity={rp(t, b.edge, 0.3)}><Lb x={xs[2]} y={AX.y0 + 44} s="edge at 0 ms" size={28} c={POS} /></g>
      <g opacity={rp(t, b.two, 0.3)}><Lb x={xs[2]} y={by(SRC.decay[0][1]) - 22} s={`${SRC.decay[0][1].toFixed(2)} bps`} size={44} c={POS} /></g>
      {t >= b.two && <Rings x={xs[2]} y={by(SRC.decay[0][1])} t={t} at={b.two} c={POS} R={200} n={2} />}
    </g>
  </Svg>;
};

// ── pay · balance beam: coral pan "8–10" sinks, mint pan "2" rises; the beam tips on "pay", "2" lights on "two".
export const Beam06: React.FC<{ t: number; b: { pay: number; two: number } }> = ({ t, b }) => {
  const fx = 960, fy = 560, L = 460; const tilt = 0.22 * rp(t, b.pay - 0.2, 0.9, EIO); const ca = Math.cos(tilt), sa = Math.sin(tilt);
  const lx = fx - L * ca, ly = fy + L * sa, rx = fx + L * ca, ry = fy - L * sa;
  const pan = (x: number, y: number, c: string, s: string, o: number) => <g>
    <line x1={x} y1={y} x2={x - 80} y2={y + 120} stroke={W(0.5)} strokeWidth={1.2} /><line x1={x} y1={y} x2={x + 80} y2={y + 120} stroke={W(0.5)} strokeWidth={1.2} />
    <path d={`M${x - 110},${y + 120} Q${x},${y + 170} ${x + 110},${y + 120}`} fill="none" stroke={c} strokeWidth={2.6} />
    <g opacity={o}><Big x={x} y={y + 100} s={s} size={84} c={c} /></g></g>;
  return <Svg>
    <path d={`M${fx},${fy} L${fx - 50},${fy + 200} L${fx + 50},${fy + 200} Z`} fill="none" stroke={W(0.6)} strokeWidth={2} />
    <Glow d={`M${lx},${ly} L${rx},${ry}`} c="#fff" sw={2.4} />
    <circle cx={fx} cy={fy} r={7} fill="#fff" />
    {pan(lx, ly, NEG, `${SRC.inOut[0]}–${SRC.inOut[1]}`, 1)}
    {pan(rx, ry, POS, "2", rp(t, b.two, 0.3))}
    <g opacity={0.35}><RBar x={200} lo={SRC.inOut[0]} hi={SRC.inOut[1]} g={1} c={NEG} w={60} /><RBar x={1720} lo={2} g={1} c={POS} w={60} /></g>
    {dr(`M${230},${by(SRC.inOut[0])} Q${(230 + lx) / 2},${by(SRC.inOut[0]) - 80} ${lx},${ly + 40}`, rp(t, 0.2, 0.8, EIO), NEG, 1.2, { strokeDasharray: "3 7" })}
    {dr(`M${1690},${by(2)} Q${(1690 + rx) / 2},${by(2) - 120} ${rx},${ry + 40}`, rp(t, b.two - 0.3, 0.6, EIO), POS, 1.2, { strokeDasharray: "3 7" })}
    <Lb x={lx} y={ly - 30} s="pay" size={30} c={NEG} /><Lb x={rx} y={ry - 30} s="collect" size={30} c={POS} />
    {t >= b.two && <Rings x={rx} y={ry + 110} t={t} at={b.two} c={POS} R={200} n={2} />}
  </Svg>;
};

// ── light · the dream: my mint dot races along a speed axis past the "c" mark; "> c" pill struck coral on "light".
export const Dream06: React.FC<{ t: number; b: { faster: number; light: number } }> = ({ t, b }) => {
  const y = 470, x0 = 300, x1 = 1620, xc = 1180; const u = rp(t, 0.2, b.faster - 0.2 + 0.4, EIO); const dx = lerp(x0, 1450, u);
  return <Svg>
    {dr(`M${x0},${y} L${x1},${y}`, rp(t, 0, 0.6), W(0.45), 1.4)}
    {Array.from({ length: 23 }, (_, i) => <line key={i} x1={x0 + i * 60} x2={x0 + i * 60} y1={y} y2={y + (i % 5 ? 10 : 18)} stroke={W(0.35)} />)}
    <line x1={xc} x2={xc} y1={y - 200} y2={y + 60} stroke="#fff" strokeWidth={2} strokeDasharray="4 6" />
    <Lb x={xc} y={y - 220} s="c" size={44} c="#fff" />
    <circle cx={xc} cy={y - 100} r={130} fill="none" stroke={W(0.12)} strokeDasharray="2 8" />
    <Glow d={`M${x0},${y} L${dx},${y}`} c={POS} sw={2.6} />
    <circle cx={dx} cy={y} r={11} fill={POS} /><Lb x={dx} y={y + 60} s="me" size={30} c={POS} />
    <g opacity={rp(t, b.faster, 0.3)}><Pill x={1450} y={y - 120} s="> c" size={40} /></g>
    {Array.from({ length: 3 }, (_, k) => { const ph = ((t * 0.7) + k / 3) % 1; return <circle key={k} cx={xc} cy={y} r={30 + ph * 220} fill="none" stroke="#fff" strokeOpacity={0.3 * (1 - ph)} strokeWidth={1.4} />; })}
    {t < 1.4 && <Pulse x={x0} y={y} t={t} at={0} c={POS} R={200} n={2} />}
    {Array.from({ length: 6 }, (_, k) => <line key={`s${k}`} x1={dx - 30 - k * 26} x2={dx - 14 - k * 26} y1={y - 14 + (k % 3) * 14} y2={y - 14 + (k % 3) * 14} stroke={POS} strokeOpacity={0.5 - k * 0.07} strokeWidth={1.6} />)}
    <g opacity={0.6 * rp(t, 0, 0.4)}><Lb x={x0 + 40} y={y - 70} s={`edge ${SRC.decay[0][1].toFixed(2)} bps`} size={30} c={POS} a="start" />
      <Lb x={x0 + 40} y={y - 30} s={`fees ${SRC.inOut[0]}–${SRC.inOut[1]} bps`} size={30} c={NEG} a="start" /></g>
    <Strike x0={1380} y0={y - 90} x1={1520} y1={y - 150} e={rp(t, b.light, 0.3, EIO)} />
    {t >= b.light && <Rings x={1450} y={y - 120} t={t} at={b.light} c={NEG} R={200} n={2} />}
  </Svg>;
};

// ── vip/b25 · fee staircase (fee ↓ as monthly volume ↑, steps unlabelled & dashed); the top tier lights GOLD, "0.017%" on "seven"; "> $25B / month" on "twenty-five".
export const Vip06: React.FC<{ t: number; b: { best: number; binance: number; seven: number; trade: number; tw5: number; month: number } }> = ({ t, b }) => {
  const x0 = 300, x1 = 1620, y0 = 780, n = 10; const sw = (x1 - x0) / n; const sy = (i: number) => 250 + i * 46;
  const e = rp(t, b.best - 0.4, 1.4, EIO); const top = rp(t, b.seven, 0.35);
  const pts: string[] = []; for (let i = 0; i < n; i++) { pts.push(`${i ? "L" : "M"}${x0 + i * sw},${sy(i)} L${x0 + (i + 1) * sw},${sy(i)}`); }
  const xl = x0 + (n - 1) * sw;
  return <Svg>
    {dr(`M${x0},${y0} L${x1 + 30},${y0}`, rp(t, 0, 0.6), W(0.5), 1.4)}{dr(`M${x0},${y0} L${x0},${200}`, rp(t, 0, 0.6), W(0.35), 1.2)}
    <Lb x={x0 - 10} y={180} s="fee" size={28} c={W(0.6)} a="start" />
    {dr(pts.join(" ").replace(/ L/g, " L"), e, W(0.7), 1.8, { strokeDasharray: "6 6" })}
    <g opacity={top}><Glow d={`M${xl},${sy(n - 1)} L${x1},${sy(n - 1)}`} c={GOLD} sw={3} /></g>
    <g opacity={rp(t, b.binance, 0.4)}><Lb x={x1} y={170} s="Binance Futures" size={34} c={GOLD} a="end" /></g>
    <g opacity={top} transform={`translate(${xl + sw / 2},${sy(n - 1) - 50}) scale(${t >= b.seven ? 0.9 + 0.1 * slam(t, b.seven) : 1})`}><Big x={0} y={0} s={SRC.vip9Pct} size={84} c={GOLD} /></g>
    {t >= b.seven && <Rings x={xl + sw / 2} y={sy(n - 1)} t={t} at={b.seven} c={GOLD} R={240} n={2} />}
    {/* volume arrow */}
    <g opacity={rp(t, b.trade, 0.4)}>{dr(`M${x0 + 20},${y0 + 50} L${x1},${y0 + 50}`, rp(t, b.trade, 0.8, EIO), W(0.8), 2)}
      <path d={`M${x1 - 16},${y0 + 40} L${x1},${y0 + 50} L${x1 - 16},${y0 + 60}`} fill="none" stroke={W(0.8)} strokeWidth={2} /><Lb x={x0 + 20} y={y0 + 90} s="volume / month" size={28} c={W(0.7)} a="start" /></g>
    <g opacity={rp(t, b.tw5, 0.3)}><line x1={xl} x2={xl} y1={sy(n - 1)} y2={y0 + 50} stroke={GOLD} strokeDasharray="3 6" strokeWidth={1.6} /><Pill x={xl - 40} y={y0 - 50} s={SRC.vip9Need} size={32} /></g>
    {t >= b.month && <Rings x={xl} y={y0 + 50} t={t} at={b.month} c={GOLD} R={200} n={2} />}
  </Svg>;
};

// ── checked/close/off · a volume gauge: needle sits at the far left, the "$25B" mark at the far right; needle twitches on "close";
// SCRATCH on "off": shake + coral gap arc from needle to the mark; "off by ≈ $25B" on "twenty-five".
export const Gauge06: React.FC<{ t: number; b: { account: number; close: number; off: number; tw5: number } }> = ({ t, b }) => {
  const x = 960, y = 640, r = 360; const sx = shake(t, b.off, 20); const tw = t > b.close && t < b.close + 0.8 ? 0.04 * Math.sin(((t - b.close) / 0.8) * Math.PI) : 0;
  const na = Math.PI + 0.012 + tw; const gap = rp(t, b.off, 0.8, EIO);
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <Glow d={arcD(x, y, r, Math.PI, Math.PI + Math.PI * 0.9999 * rp(t, 0, 0.9, EIO))} c={W(0.75)} sw={2} />
      {Array.from({ length: 41 }, (_, i) => { const a = Math.PI + (i / 40) * Math.PI; const [a0, a1] = [P(x, y, r - (i % 5 ? 14 : 26), a), P(x, y, r, a)]; return <line key={i} x1={a0[0]} y1={a0[1]} x2={a1[0]} y2={a1[1]} stroke={W(0.45)} strokeWidth={i % 5 ? 1 : 1.6} />; })}
      <g opacity={rp(t, 0.3, 0.4)}><line x1={x + r - 30} x2={x + r + 20} y1={y} y2={y} stroke={GOLD} strokeWidth={3} /><Lb x={x + r + 10} y={y + 50} s="$25B" size={40} c={GOLD} /></g>
      {gap > 0 && <Glow d={arcD(x, y, r - 50, na, na + (2 * Math.PI - na) * gap - 0.001)} c={NEG} sw={2.6} />}
      <g opacity={rp(t, b.account, 0.3)}>
        <line x1={x} y1={y} x2={P(x, y, r - 40, na)[0]} y2={P(x, y, r - 40, na)[1]} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
        <circle cx={x} cy={y} r={9} fill="#fff" /><Lb x={x - r + 40} y={y + 50} s="my account" size={30} c="#fff" />
      </g>
    </g>
    {t >= b.off && <Rings x={x} y={y - r + 40} t={t} at={b.off} c={NEG} R={260} n={2} />}
    <g opacity={rp(t, b.tw5, 0.3)}><Pill x={x} y={y - 150} s="off by ≈ $25B" bg={NEG} size={38} /></g>
    {(() => { const u = rp(t, 0, 0.9, EIO); return <g opacity={lerp(1, 0.55, u)}>
      <Pill x={lerp(1448, 1600, u)} y={lerp(730, 560, u)} s={SRC.vip9Need} size={32} />
      <Lb x={lerp(1554, 1600, u)} y={lerp(594, 480, u)} s={SRC.vip9Pct} size={44} c={GOLD} /></g>; })()}
    {(() => { const a = Math.PI + ((t * 0.12) % 1) * Math.PI; const [px, py] = P(x, y, r + 22, a); return <circle cx={px} cy={py} r={4} fill={W(0.7)} opacity={0.6 * rp(t, 0.3, 0.5)} />; })()}
  </Svg>;
};

// ── b34 … lose · Binance top tier 3.4 bps (GOLD label) and OKX top tier 3.0 (white) vs the mint 2.06 line; gap bracket on "more"; "0.015%" on "five";
// the 8–10 normal bar slides in on "same"; on "lose" the slices above the mint line hatch coral.
export const Tiers06: React.FC<{ t: number; b: { out: number; four: number; more: number; two: number; okx: number; five: number; three: number; same: number; lose: number } }> = ({ t, b }) => {
  const xs = [620, 980, 1340]; const e = SRC.decay[0][1]; const hatch = rp(t, b.lose, 0.6);
  const g1 = rp(t, b.out, b.four - b.out, EIO), g2 = rp(t, b.three - 0.5, 0.5, EIO), g0 = rp(t, b.same, 0.5, EIO);
  const hz = (x: number, top: number) => <g opacity={hatch}>{Array.from({ length: Math.max(0, Math.floor((by(e) - top) / 12)) }, (_, i) => <line key={i} x1={x - 60} x2={x + 60} y1={by(e) - i * 12 - 4} y2={by(e) - i * 12 - 16} stroke={NEG} strokeWidth={1.2} strokeOpacity={0.6} />)}</g>;
  return <Svg>
    <Axis e={rp(t, 0, 0.6)} />
    <line x1={AX.x0} x2={AX.x1} y1={by(e)} y2={by(e)} stroke={POS} strokeWidth={2.4} strokeDasharray="10 7" opacity={rp(t, 0.2, 0.5)} />
    <g opacity={rp(t, b.two, 0.3)}><Lb x={AX.x1 + 10} y={by(e) + 10} s={e.toFixed(2)} size={34} c={POS} a="start" /></g>
    {t >= b.two && <Rings x={AX.x1} y={by(e)} t={t} at={b.two} c={POS} R={160} n={2} />}
    {/* 8–10 (normal account) */}
    <RBar x={xs[0]} lo={SRC.inOut[0]} hi={SRC.inOut[1]} g={g0} c={NEG} />
    <g opacity={g0}><Lb x={xs[0]} y={by(SRC.inOut[1]) - 22} s={`${SRC.inOut[0]}–${SRC.inOut[1]} bps`} size={34} c={NEG} /><Lb x={xs[0]} y={AX.y0 + 44} s="normal" size={28} c={W(0.7)} /></g>
    {g0 > 0 && hz(xs[0], by(SRC.inOut[0]))}
    {/* Binance top tier */}
    <RBar x={xs[1]} lo={SRC.vip9InOut} g={g1} c={NEG} />
    <g opacity={rp(t, b.four, 0.3)}><Lb x={xs[1]} y={by(SRC.vip9InOut) - 22} s={`${SRC.vip9InOut.toFixed(1)} bps`} size={44} c={NEG} w={400} /></g>
    <g opacity={rp(t, 0, 0.4)}><Lb x={xs[1]} y={AX.y0 + 44} s="Binance top tier" size={28} c={GOLD} /></g>
    {t >= b.four && <Rings x={xs[1]} y={by(SRC.vip9InOut)} t={t} at={b.four} c={NEG} R={180} n={2} />}
    {g1 > 0 && hz(xs[1], by(SRC.vip9InOut))}
    <g opacity={rp(t, b.more, 0.4)}>{dr(`M${xs[1] + 80},${by(e)} L${xs[1] + 96},${by(e)} L${xs[1] + 96},${by(SRC.vip9InOut)} L${xs[1] + 80},${by(SRC.vip9InOut)}`, rp(t, b.more, 0.5), NEG, 2.2)}</g>
    {/* OKX top tier */}
    <g opacity={rp(t, b.okx, 0.4)}><Lb x={xs[2]} y={AX.y0 + 44} s="OKX top tier" size={28} c="#fff" /></g>
    <g opacity={rp(t, b.five, 0.3)}><Pill x={xs[2]} y={by(SRC.okxInOut) - 110} s={SRC.okxTopPct} size={32} /></g>
    <RBar x={xs[2]} lo={SRC.okxInOut} g={g2} c={NEG} />
    <g opacity={rp(t, b.three, 0.3)}><Lb x={xs[2]} y={by(SRC.okxInOut) - 22} s={`${SRC.okxInOut.toFixed(1)} bps`} size={44} c={NEG} w={400} /></g>
    {t >= b.three && <Rings x={xs[2]} y={by(SRC.okxInOut)} t={t} at={b.three} c={NEG} R={180} n={2} />}
    {g2 > 0 && hz(xs[2], by(SRC.okxInOut))}
    {(() => { const u = rp(t, 0, 0.9, EIO); return <g opacity={lerp(1, 0.45, u) * (1 - rp(t, b.okx - 0.4, 0.4))}><Pill x={lerp(960, 1500, u)} y={lerp(490, 210, u)} s="off by ≈ $25B" bg={NEG} size={lerp(38, 30, u)} /></g>; })()}
    {t >= b.lose && xs.map((x, i) => <Rings key={i} x={x} y={by(e)} t={t} at={b.lose + i * 0.12} c={NEG} R={160} n={2} />)}
  </Svg>;
};

// ── big · the biggest customer (a white dot swelling on "biggest") still streams coral fee dots into the exchange's GOLD ring; ring flashes on "exchange".
export const Biggest06: React.FC<{ t: number; b: { biggest: number; exchange: number } }> = ({ t, b }) => {
  const cx = 560, cy = 460, gx = 1340, gy = 460; const rr = lerp(22, 80, rp(t, b.biggest, 0.6, EZ));
  return <Svg>
    <circle cx={gx} cy={gy} r={170} fill="none" stroke={GOLD} strokeWidth={2.4} />
    <TickRing x={gx} y={gy} r={190} t={t} n={72} major={6} c={GOLD} o={0.5} spin={6} />
    <Lb x={gx} y={gy + 12} s="exchange" size={34} c={GOLD} />
    <circle cx={cx} cy={cy} r={rr} fill="none" stroke="#fff" strokeWidth={2.4} /><circle cx={cx} cy={cy} r={rr * 0.3} fill="#fff" />
    <g opacity={rp(t, b.biggest, 0.4)}><Pill x={cx} y={cy + 150} s="biggest customer" size={32} /></g>
    {Array.from({ length: 14 }, (_, i) => { const u = ((t * 0.5) + i / 14) % 1; const x = lerp(cx + rr + 10, gx - 170, u); const y = cy - Math.sin(u * Math.PI) * 90;
      return <circle key={i} cx={x} cy={y} r={5} fill={NEG} opacity={0.9 * rp(t, 0.2, 0.4)} />; })}
    {t >= b.exchange && <Rings x={gx} y={gy} t={t} at={b.exchange} c={GOLD} R={320} n={3} />}
  </Svg>;
};

// ── bridge · a race track (two concentric lanes) with racers lapping; on "don't" the entry is struck and my mint dot leaves on an exit arc.
export const Race06: React.FC<{ t: number; b: { race: number; dont: number } }> = ({ t, b }) => {
  const x = 960, y = 450; const lanes = [[560, 230], [480, 170]]; const sp = 0.25 + 0.6 * rp(t, b.race, 0.5);
  const ex = rp(t, b.dont, 1.1, EIO); const sx0 = x, sy0 = y + 300;
  return <Svg>
    {lanes.map(([rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={W(i ? 0.35 : 0.6)} strokeWidth={1.6} strokeDasharray={i ? "3 8" : undefined} />)}
    {Array.from({ length: 7 }, (_, i) => { const L = lanes[i % 2]; const a = (t * sp * (1 + (i % 3) * 0.15) + i / 7) * Math.PI * 2; const rx = (L[0] + (i % 2 ? 40 : -40) * 0) - 40 * (i % 2), ry = L[1] - 30 * (i % 2);
      return <circle key={i} cx={x + Math.cos(a) * (rx + 0)} cy={y + Math.sin(a) * ry} r={7} fill={i % 2 ? GOLD : "#fff"} />; })}
    <g opacity={0.4}><circle cx={x} cy={y} r={90} fill="none" stroke={GOLD} strokeWidth={2} /><TickRing x={x} y={y} r={108} t={t} n={48} major={6} c={GOLD} spin={8} /></g>
    {Array.from({ length: 7 }, (_, i) => { const L = lanes[i % 2]; const rx = L[0] - 40 * (i % 2), ry = L[1] - 30 * (i % 2); const a = (t * sp * (1 + (i % 3) * 0.15) + i / 7) * Math.PI * 2;
      return <path key={`tr${i}`} d={path(Array.from({ length: 10 }, (_, j) => { const aa = a - j * 0.05; return [x + Math.cos(aa) * rx, y + Math.sin(aa) * ry] as const; }))} fill="none" stroke={i % 2 ? GOLD : "#fff"} strokeOpacity={0.35} strokeWidth={2} />; })}
    <g opacity={rp(t, b.race, 0.35)}><Pill x={x} y={150} s="race" size={36} /></g>
    {t >= b.race && <Rings x={x} y={y} t={t} at={b.race} c="#fff" R={300} n={2} />}
    <line x1={x} x2={x} y1={y + 165} y2={y + 240} stroke="#fff" strokeWidth={2} />
    <Strike x0={x - 60} y0={y + 230} x1={x + 60} y1={y + 175} e={rp(t, b.dont, 0.3, EIO)} />
    {ex > 0 && dr(`M${sx0},${sy0} C${sx0 + 200},${sy0 + 20} ${sx0 + 600},${sy0 - 20} ${sx0 + 760},${sy0 - 160}`, ex, POS, 2.4)}
    {(() => { const u = ex; const px = lerp(sx0, sx0 + 760, u), py = sy0 - 160 * u * u; return <g><circle cx={px} cy={py} r={11} fill={POS} /><Lb x={px} y={py + 46} s="me" size={30} c={POS} /></g>; })()}
  </Svg>;
};

// ── agent · mid CTA: (OpenHedge logo placed by the act, alone) an agent orbit; "founder" pill; a small ms dial struck on "race"/"milliseconds".
export const Agent06: React.FC<{ t: number; b: { agent: number; founded: number; race: number; ms: number } }> = ({ t, b }) => {
  const x = 960, y = 330; const dx = 960, dy = 680;
  return <Svg>
    <circle cx={x} cy={y} r={170} fill="none" stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="2 8" opacity={rp(t, 0, 0.3)} />
    <g opacity={0.6 * rp(t, 0, 0.3)}><TickRing x={x} y={y} r={200} t={t} n={72} major={6} c={W(0.6)} spin={4} /></g>
    {(() => { const u = rp(t, 0, 1.0, EIO); if (u >= 1) return null; const px = lerp(1720, x + 170, u), py = lerp(590, y, u) - Math.sin(u * Math.PI) * 120; return <g><circle cx={px} cy={py} r={11} fill={POS} /><circle cx={px} cy={py} r={24} fill={POS} fillOpacity={0.15} /></g>; })()}
    {t >= 1.0 && t < 2.2 && <Rings x={x + 170} y={y} t={t} at={1.0} c={POS} R={160} n={2} />}
    {t >= 1.0 && (() => { const a = (t - 1.0) * 1.4; return <g><circle cx={x + Math.cos(a) * 170} cy={y + Math.sin(a) * 170} r={9} fill={POS} /><circle cx={x + Math.cos(a) * 170} cy={y + Math.sin(a) * 170} r={20} fill={POS} fillOpacity={0.15} /></g>; })()}
    <g opacity={rp(t, b.founded, 0.4)}><Pill x={x} y={y + 205} s="founder" size={30} /></g>
    <g opacity={lerp(0.35, 1, rp(t, b.race - 0.6, 0.4)) * rp(t, 0.2, 0.5)}>
      <TickRing x={dx} y={dy} r={90} t={t} n={60} major={5} c={W(0.5)} spin={0} />
      {(() => { const a = -Math.PI / 2 + t * 5; return <line x1={dx} y1={dy} x2={dx + Math.cos(a) * 76} y2={dy + Math.sin(a) * 76} stroke="#fff" strokeWidth={2} />; })()}
      <Lb x={dx + 150} y={dy + 12} s="ms race" size={32} c="#fff" a="start" />
    </g>
    <Strike x0={dx - 130} y0={dy + 90} x1={dx + 330} y1={dy - 80} e={rp(t, b.race, 0.4, EIO)} />
    {t >= b.ms && <Rings x={dx} y={dy} t={t} at={b.ms} c={NEG} R={200} n={2} />}
  </Svg>;
};

/** "hard rules" pill + two guard rails over Asym. */
export const Rules06: React.FC<{ t: number; at: number }> = ({ t, at }) => <Svg>
  <g opacity={rp(t, at, 0.4)}><Pill x={510} y={760} s="hard rules" size={32} />
    {dr(`M${140},${600} L${880},${600}`, rp(t, at, 0.6, EIO), NEG, 1.6, { strokeDasharray: "3 6" })}</g>
  {t >= at && <Rings x={510} y={760} t={t} at={at} c="#fff" R={160} n={2} />}
</Svg>;

// ── who/whoq · the mint window (StepPair, no names); "somebody" = a grey ring beside it; coins flow from the window into it on "collecting"; "2 bps" on "two".
export const Who06: React.FC<{ t: number; b: { somebody: number; collecting: number; two: number } }> = ({ t, b }) => {
  const sx = 1560, sy = 300; const fl = t > b.collecting;
  return <Svg>
    <StepPair x={860} y={470} w={1000} h={240} t={t} e={rp(t, 0, 0.8, EIO)} lag={180} labels={false} />
    <g opacity={rp(t, b.somebody, 0.4)}><circle cx={sx} cy={sy} r={46} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="4 6" /><text x={sx} y={sy + 20} textAnchor="middle" fill={C.peach} fontSize={56} fontWeight={300}>?</text></g>
    {fl && Array.from({ length: 10 }, (_, i) => { const u = ((t - b.collecting) * 0.6 + i / 10) % 1; const x0 = 860 - 500 + 1000 * 0.38 + 100, y0 = 470;
      return <circle key={i} cx={lerp(x0, sx, u)} cy={lerp(y0, sy, u) - Math.sin(u * Math.PI) * 80} r={5} fill={POS} opacity={rp(t, b.collecting, 0.4)} />; })}
    <g opacity={rp(t, b.two, 0.3)}><Lb x={860 - 500 + 380 + 100} y={470 + 190} s="2 bps" size={44} c={POS} w={400} /></g>
    {t >= b.two && <Pulse x={860 - 500 + 380 + 100} y={470} t={t} at={b.two} c={POS} R={220} n={2} />}
  </Svg>;
};
export const WhoQ06: React.FC<{ t: number }> = ({ t }) => <Svg>
  <StepPair x={860} y={470} w={1000} h={240} t={t + 3} e={1} lag={180} labels={false} o={0.35} />
  <QMark t={t} at={0} x={960} y={440} size={340} fs={false} />
</Svg>;

void Rays; void rng; void c01;
