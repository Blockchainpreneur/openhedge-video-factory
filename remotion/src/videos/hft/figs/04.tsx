// HFT v1 · 04_decay — Test 2: how long does the edge live? StepPair + a coral delay bar; DecayCurve revealed point by point on the spoken numbers;
// "−55% in 5 ms" (crash); a blink 100–400 ms + eye lens (whoosh); open · close · bonus inside one blink; market-maker order-book ladder; firm logos; empty ms dial "?".
// Also exports helpers reused by figs/05 and figs/06 (Laptop, Lens, Book, Node, seq).
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { shake, slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, StepPair, DecayCurve, decayX, TickRing, Pulse, MsDial, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

/** Piecewise "go to value v_i at time t_i" (eased, d s each). Starts at v0. */
export const seq = (t: number, v0: number, steps: [number, number][], d = 0.6) => { let v = v0; for (const [at, to] of steps) { if (t < at) break; v = lerp(v, to, rp(t, at, d, EIO)); } return v; };

/** A value "flying" from (x0,y0) to (x1,y1) during [at, at+d]: a bright dot on an arc with a fading trail (dynamic link between figures). */
export const Fly: React.FC<{ t: number; at: number; x0: number; y0: number; x1: number; y1: number; c?: string; d?: number; lift?: number }> = ({ t, at, x0, y0, x1, y1, c = POS, d = 0.6, lift = 120 }) => {
  const u = rp(t, at, d, EIO); if (u <= 0 || u >= 1) return null; const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - lift;
  const q = (v: number) => [(1 - v) * (1 - v) * x0 + 2 * (1 - v) * v * mx + v * v * x1, (1 - v) * (1 - v) * y0 + 2 * (1 - v) * v * my + v * v * y1];
  const [px, py] = q(u); const tr = Array.from({ length: 9 }, (_, i) => q(Math.max(0, u - i * 0.04)));
  return <g>{tr.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6 - i * 0.5} fill={c} opacity={0.6 * (1 - i / 9)} />)}<circle cx={px} cy={py} r={14} fill={c} fillOpacity={0.2} /><circle cx={px} cy={py} r={6} fill="#fff" /></g>;
};
/** Mini decay curve (measured points only, no labels) — the persistent motif drawn small and dim. */
export const MiniDecay: React.FC<{ x0: number; y0: number; w: number; h: number; o?: number; e?: number; hl?: number }> = ({ x0, y0, w, h, o = 0.45, e = 1, hl = -1 }) => {
  const X = (ms: number) => decayX(ms, x0, w), Y = (v: number) => y0 - (v / 2.4) * h;
  return <g opacity={o}>{dr(`M${x0},${y0} L${x0 + w},${y0}`, e, W(0.6), 1.2)}{dr(`M${x0},${y0} L${x0},${y0 - h}`, e, W(0.4), 1)}
    {dr(SRC.decay.map((p, i) => `${i ? "L" : "M"}${X(p[0])},${Y(p[1])}`).join(" "), e, POS, 1.8, { strokeDasharray: "5 6" })}
    {SRC.decay.map((p, i) => <circle key={i} cx={X(p[0])} cy={Y(p[1])} r={i === hl ? 9 : 5} fill={POS} opacity={c01(e * 6 - i)} />)}</g>;
};

/** Thin laptop outline (screen + base), 2 lines. */
export const Laptop: React.FC<{ x: number; y: number; s?: number; c?: string; e?: number; o?: number }> = ({ x, y, s = 1, c = "#fff", e = 1, o = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <Glow d="M-110,40 L-110,-110 Q-110,-120 -100,-120 L100,-120 Q110,-120 110,-110 L110,40" c={c} sw={2.2} e={e} />
    <Glow d="M-150,48 L150,48 L136,66 L-136,66 Z" c={c} sw={2.2} e={e} />
  </g>;

/** Eye lens: two arcs; open 0..1 (0 = closed line). Optional iris. */
export const Lens: React.FC<{ x: number; y: number; w: number; h: number; open: number; c?: string; iris?: boolean; o?: number }> = ({ x, y, w, h, open, c = "#fff", iris = true, o = 1 }) => {
  const a = h * c01(open);
  return <g opacity={o}>
    <Glow d={`M${x - w / 2},${y} Q${x},${y - a * 2} ${x + w / 2},${y}`} c={c} sw={2.2} />
    <Glow d={`M${x - w / 2},${y} Q${x},${y + a * 2} ${x + w / 2},${y}`} c={c} sw={2.2} />
    {iris && a > 6 && <g><circle cx={x} cy={y} r={Math.min(h * 0.62, a * 0.9)} fill="none" stroke={c} strokeOpacity={0.7} strokeWidth={1.6} /><circle cx={x} cy={y} r={Math.min(h * 0.22, a * 0.32)} fill={c} fillOpacity={0.8} /></g>}
  </g>;
};

/** Order-book ladder: n ask rungs (coral) above a GOLD mid, n bid rungs (mint) below. Lengths illustrative (unlabelled). jit = refresh flicker 0..1. */
export const Book: React.FC<{ x: number; y: number; t: number; e?: number; n?: number; gap?: number; jit?: number; L?: number; o?: number; hot?: number }> = ({ x, y, t, e = 1, n = 7, gap = 34, jit = 0, L = 300, o = 1, hot = -1 }) => {
  const len = (i: number, s: number) => L * (0.35 + 0.5 * Math.abs(Math.sin(i * 1.7 + s * 2.3))) * (1 + jit * 0.35 * Math.sin(t * 23 + i * 3.1 + s * 5));
  return <g opacity={o}>
    <line x1={x - L - 40} x2={x + L + 40} y1={y} y2={y} stroke={GOLD} strokeWidth={2.2} strokeOpacity={c01(e * 2)} />
    {Array.from({ length: n }, (_, i) => { const k = c01(e * (n + 2) - i); if (k <= 0) return null; const ya = y - gap * (i + 1), yb = y + gap * (i + 1); const la = len(i, 0) * k, lb = len(i, 1) * k;
      return <g key={i}>
        <line x1={x - la / 2} x2={x + la / 2} y1={ya} y2={ya} stroke={NEG} strokeWidth={i === 0 && hot >= 0 ? 3 : 2} strokeOpacity={0.85 - i * 0.07} strokeLinecap="round" />
        <line x1={x - lb / 2} x2={x + lb / 2} y1={yb} y2={yb} stroke={POS} strokeWidth={2} strokeOpacity={0.85 - i * 0.07} strokeLinecap="round" />
        {i === 0 && hot >= 0 && <line x1={x - la / 2} x2={x + la / 2} y1={ya} y2={ya} stroke={NEG} strokeWidth={12} strokeOpacity={0.16 * hot} strokeLinecap="round" />}
      </g>; })}
  </g>;
};

/** Network node (double ring + dot) with optional label below. */
export const Node: React.FC<{ x: number; y: number; c?: string; lab?: string; o?: number; r?: number; ls?: number }> = ({ x, y, c = "#fff", lab, o = 1, r = 26, ls = 30 }) => <g opacity={o}>
  <circle cx={x} cy={y} r={r} fill="none" stroke={c} strokeWidth={1.4} strokeOpacity={0.5} />
  <circle cx={x} cy={y} r={r * 0.54} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={2.4} />
  <circle cx={x} cy={y} r={5} fill={c} />
  {lab && <Lb x={x} y={y + r + 44} s={lab} size={ls} c="#fff" />}
</g>;

// ── delay · StepPair (Binance leads, OKX follows); a coral delay bar grows from the jump on "delay" and eats the window; my order (white dot) rides it to OKX.
// b = { added, delay, jump, binance, order, okx } (local s)
export const Delay04: React.FC<{ t: number; b: { added: number; delay: number; jump: number; binance: number; order: number; okx: number } }> = ({ t, b }) => {
  const X = 960, Y = 470, w = 1200, h = 260, at = 0.38, lag = 200; const xj = X - w / 2 + w * at + 10;
  const grow = rp(t, b.delay, 2.6, EIO) * 0.7 + rp(t, b.order, 0.9, EIO) * 0.25; const L = lag * grow;
  const ride = rp(t, b.order, b.okx - b.order, EIO);
  return <Svg>
    <StepPair x={X} y={Y} w={w} h={h} t={t} e={rp(t, 0, b.delay + 0.4, EIO)} at={at} lag={lag} eat={grow} />
    <Pulse x={xj} y={Y - h / 2} t={t} at={b.jump} c={GOLD} R={200} n={2} />
    {t >= b.binance && <Rings x={xj} y={Y - h / 2} t={t} at={b.binance} c={GOLD} R={160} n={2} />}
    <g opacity={rp(t, b.delay, 0.4)}>
      <line x1={xj} x2={xj + L} y1={Y - h / 2 - 70} y2={Y - h / 2 - 70} stroke={NEG} strokeWidth={3} strokeLinecap="round" />
      <line x1={xj} x2={xj} y1={Y - h / 2 - 86} y2={Y - h / 2 - 54} stroke={NEG} strokeWidth={2} />
      <line x1={xj + L} x2={xj + L} y1={Y - h / 2 - 86} y2={Y - h / 2 - 54} stroke={NEG} strokeWidth={2} />
      <Lb x={xj + L / 2} y={Y - h / 2 - 104} s="delay" size={32} c={NEG} />
    </g>
    {ride > 0 && t < b.okx + 0.6 && <g><circle cx={lerp(xj, xj + L, ride)} cy={Y - h / 2 - 70} r={14} fill="#fff" fillOpacity={0.15} /><circle cx={lerp(xj, xj + L, ride)} cy={Y - h / 2 - 70} r={6} fill="#fff" /></g>}
    <g opacity={rp(t, b.order, 0.4)}><Pill x={xj - 150} y={Y - h / 2 - 70} s="my order" size={28} /></g>
    {t >= b.okx && <Rings x={xj + L} y={Y + h / 2} t={t} at={b.okx} c="#fff" R={160} n={2} />}
    <g opacity={0.5 * rp(t, b.delay, 0.5)}><MsDial x={1660} y={190} r={50} t={t} v={grow} max={1} />
      {dr(`M${xj + L},${Y - h / 2 - 70} Q${(xj + L + 1610) / 2},${130} ${1606},${190}`, rp(t, b.delay + 0.3, 0.8, EIO), NEG, 1.4, { strokeDasharray: "3 7" })}</g>
    <Fly t={t} at={b.okx - 0.1} x0={xj + L} y0={Y - h / 2 - 70} x1={1660} y1={190} c={NEG} d={0.6} lift={60} />
  </Svg>;
};

// ── d5 … blink · the DecayCurve, measured points only, each landing on its spoken number; coral delay cursor on the axis; crash on `half`; eye lens (whoosh) on `blink`.
export type DecayB = { five: number; profit: number; two: number; to: number; nine: number; ten: number; five2: number; fifty: number; three: number; there: number; few: number; tenths: number; half: number; halfW: number; gone: number; fiveMs: number; blink: number; blinkW: number; hundred: number; four: number };
export const Decay04: React.FC<{ t: number; b: DecayB }> = ({ t, b }) => {
  const x0 = 300, y0 = 790, w = 1320, h = 540, vmax = 2.4; const X = (ms: number) => decayX(ms, x0, w); const Y = (v: number) => y0 - (v / vmax) * h;
  const seg = (u: number, i: number, s: number, l: number) => (t < s ? u : t < l ? lerp(i - 1, i - 0.42, rp(t, s, l - s, EIO)) : lerp(i - 0.42, i, rp(t, l, 0.22)));
  let up = t < b.two ? -1 : lerp(-1, 0, rp(t, b.two, 0.25));
  up = seg(up, 1, b.to, b.nine); up = seg(up, 2, b.ten, b.five2); up = seg(up, 3, b.fifty, b.three); up = seg(up, 4, b.there, b.few); up = seg(up, 5, b.few + 0.05, b.tenths);
  const cur = seq(t, 0, [[b.five, 5], [b.ten, 10], [b.fifty, 50], [b.there, 200], [b.few + 0.05, 500]], 0.7); const cx = X(cur);
  const sx = shake(t, b.half, 20); const lost = rp(t, b.half, 0.5) * (0.6 + 0.4 * rp(t, b.gone, 0.6));
  const P0 = [X(0), Y(SRC.decay[0][1])], P5 = [X(5), Y(SRC.decay[1][1])];
  const eyeIn = rp(t, b.blink, 0.6, EZ); const blinkClose = t > b.blinkW && t < b.blinkW + 0.5 ? Math.sin(((t - b.blinkW) / 0.5) * Math.PI) : 0;
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <DecayCurve t={t} pts={SRC.decay} upto={up} x0={x0} y0={y0} w={w} h={h} vmax={vmax} axisE={rp(t, 0, 1.0, EIO)} half={rp(t, b.halfW, 0.6)} blink={rp(t, b.hundred, b.four - b.hundred + 0.4, EIO)} />
      {/* mint drop line at 0 ms ("profit") */}
      {t >= b.profit && t < b.five2 && dr(`M${X(0)},${y0} L${X(0)},${Y(SRC.decay[0][1])}`, rp(t, b.profit, 0.8, EIO), POS, 1.6, { strokeDasharray: "3 6" })}
      {/* coral triangle cursor = the delay on the axis */}
      <g opacity={rp(t, b.five - 0.2, 0.3) * (1 - rp(t, b.half, 0.4))}>
        <path d={`M${cx},${y0 + 4} l-12,22 l24,0 Z`} fill={NEG} />
        <line x1={cx} x2={cx} y1={y0} y2={Y(2.3)} stroke={NEG} strokeOpacity={0.45} strokeWidth={1.4} strokeDasharray="2 7" />
      </g>
      {/* lost area: the half of the edge gone in 5 ms */}
      {lost > 0 && <path d={`M${P0[0]},${P0[1]} L${P5[0]},${P0[1]} L${P5[0]},${P5[1]} Z`} fill={NEG} fillOpacity={0.2 * lost} stroke={NEG} strokeOpacity={lost} strokeWidth={2} />}
      {t >= b.half && <Rings x={P5[0]} y={P5[1]} t={t} at={b.half} c={NEG} R={260} n={3} />}
      {t >= b.fiveMs && <Rings x={X(5)} y={y0} t={t} at={b.fiveMs} c={NEG} R={140} n={2} />}
    </g>
    {/* hero readout: the latest measured value flies from its point into a white pill; a small delay dial follows the cursor */}
    {(() => { const L: [number, number][] = [[b.two, 0], [b.nine, 1], [b.five2, 2], [b.three, 3], [b.few, 4], [b.tenths, 5]]; let k = -1; L.forEach(([at, i]) => { if (t >= at + 0.45) k = i; });
      const o = rp(t, b.two + 0.3, 0.3) * (1 - rp(t, b.half, 0.4)); return <g>
        {L.map(([at, i]) => <Fly key={i} t={t} at={at} x0={X(SRC.decay[i][0])} y0={Y(SRC.decay[i][1])} x1={960} y1={140} d={0.5} />)}
        {k >= 0 && <g opacity={o}><Pill x={960} y={140} s={`${SRC.decay[k][1].toFixed(2)} bps`} size={48} /><Lb x={960} y={205} s={`at ${SRC.decay[k][0]} ms`} size={30} c={W(0.7)} /></g>}
      </g>; })()}
    <g opacity={0.5 * rp(t, b.five - 0.3, 0.4) * (1 - rp(t, b.blink, 0.4))}><MsDial x={1740} y={290} r={56} t={t} v={(decayX(cur, x0, w) - x0) / w} max={1} /><Lb x={1740} y={410} s="delay" size={28} c={NEG} /></g>
    {eyeIn > 0 && <g transform={`translate(${(1 - eyeIn) * 300},0)`} opacity={eyeIn}><Lens x={1460} y={470} w={300} h={70} open={1 - blinkClose} c={W(0.9)} /></g>}
    {t >= b.blink && <Rays x={1460} y={470} t={t} at={b.blink} c={W(0.8)} n={14} r0={150} r1={120} />}
  </Svg>;
};

// ── gone/bonus · one blink: a big eye lens closes slowly; inside it the trade opens (mint), closes (white) and is counted toward a bonus (GOLD ring fills).
export const Gone04: React.FC<{ t: number; b: { blink: number; trade: number; opened: number; closed: number; counted: number; bonus: number } }> = ({ t, b }) => {
  const Y = 470; const xs = [600, 960, 1320]; const shut = rp(t, b.blink, b.bonus - b.blink + 0.6, EIO);
  const tl = rp(t, b.trade, b.closed - b.trade + 0.2, EIO); const arc = rp(t, b.counted, 1.2, EIO); const fill = rp(t, b.bonus, 0.6, EZ);
  return <Svg>
    <Lens x={960} y={Y} w={1240} h={170} open={lerp(1, 0.08, shut) * rp(t, 0, 0.6)} c={W(0.85)} iris={false} />
    {Array.from({ length: 31 }, (_, i) => <line key={i} x1={340 + i * 41.3} x2={340 + i * 41.3} y1={Y + 6} y2={Y + (i % 5 ? 14 : 22)} stroke={W(0.3)} strokeWidth={1} />)}
    {tl > 0 && <Glow d={`M${xs[0]},${Y} L${xs[1]},${Y}`} c={POS} sw={2.6} e={tl} />}
    <g opacity={rp(t, b.opened, 0.3)}><Node x={xs[0]} y={Y} c={POS} /><Lb x={xs[0]} y={Y - 52} s="open" size={32} c={POS} /></g>
    {t >= b.opened && <Rings x={xs[0]} y={Y} t={t} at={b.opened} c={POS} R={130} n={2} />}
    <g opacity={rp(t, b.closed, 0.3)}><Node x={xs[1]} y={Y} c="#fff" /><Lb x={xs[1]} y={Y - 52} s="close" size={32} c="#fff" /></g>
    {t >= b.closed && <Rings x={xs[1]} y={Y} t={t} at={b.closed} c="#fff" R={130} n={2} />}
    {arc > 0 && dr(`M${xs[1] + 30},${Y} Q${(xs[1] + xs[2]) / 2},${Y - 120} ${xs[2] - 34},${Y}`, arc, GOLD, 2, { strokeDasharray: "4 7" })}
    <g opacity={rp(t, b.counted + 0.3, 0.4)}>
      <circle cx={xs[2]} cy={Y} r={34} fill="none" stroke={GOLD} strokeWidth={2.4} />
      {fill > 0 && dr(`M${xs[2]},${Y - 46} A46,46 0 1 1 ${xs[2] - 0.01},${Y - 46}`, fill, GOLD, 3)}
      <circle cx={xs[2]} cy={Y} r={10 * fill} fill={GOLD} />
      <Lb x={xs[2]} y={Y - 64} s="bonus" size={32} c={GOLD} />
    </g>
    {t >= b.bonus && <Rings x={xs[2]} y={Y} t={t} at={b.bonus} c={GOLD} R={220} n={3} />}
    <g opacity={0.5}><MsDial x={960} y={160} r={62} t={t} v={400 * shut} max={500} c={W(0.9)} /><Lb x={1060} y={150} s="one blink" size={30} c={W(0.85)} a="start" /></g>
    {[xs[0], xs[1]].map((x, i) => <Fly key={i} t={t} at={[b.opened, b.closed][i] + 0.1} x0={x} y0={Y} x1={960} y1={160} c={i ? "#fff" : POS} d={0.5} lift={40} />)}
  </Svg>;
};

// ── firms · electronic market makers = an order-book ladder that refreshes (rungs flicker) — "market makers" pill on "makers".
export const MM04: React.FC<{ t: number; b: { world: number; elec: number; makers: number } }> = ({ t, b }) => <Svg>
  <StepPair x={960} y={450} w={1500} h={300} t={t} e={1} lag={110} labels={false} o={0.22} />
  {Array.from({ length: 6 }, (_, i) => { const u = ((t * 1.3) + i / 6) % 1; return <circle key={i} cx={lerp(260, 1660, u)} cy={450 + 150 * Math.sin(u * Math.PI * 2 + i)} r={4} fill={i % 2 ? POS : NEG} opacity={0.5 * rp(t, b.elec, 0.4)} />; })}
  <TickRing x={960} y={450} r={330} t={t} n={120} major={10} c={W(0.3)} o={0.6} e={rp(t, 0, 1.0)} spin={20 * rp(t, b.elec, 0.8)} />
  <Book x={960} y={450} t={t} e={rp(t, 0, b.world + 0.6, EIO)} jit={rp(t, b.elec, 0.5)} L={340} />
  <g opacity={rp(t, b.makers, 0.35)}><Pill x={960} y={860} s="market makers" size={34} /></g>
  {t >= b.makers && <Rings x={960} y={450} t={t} at={b.makers} c={GOLD} R={360} n={2} />}
</Svg>;

// ── names · Jane Street, Optiver, XTX Markets logos in a row, each landing on its spoken name (names only, no claims).
export const Names04: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const xs = [520, 960, 1400], Y = 450;
  return <>
    <Svg>
      {dr(`M${xs[0]},${Y} L${xs[2]},${Y}`, rp(t, 0, 1.2, EIO), W(0.18), 1.2, { strokeDasharray: "2 8" })}
      {xs.map((x, i) => <g key={i} opacity={rp(t, b[i] - 0.1, 0.4)}>
        <TickRing x={x} y={Y} r={150} t={t + i} n={60} major={5} c={W(0.35)} e={rp(t, b[i] - 0.1, 0.8)} spin={3} />
        <circle cx={x} cy={Y} r={128} fill="rgba(4,9,13,0.55)" stroke={W(0.2)} strokeWidth={1.2} />
      </g>)}
      {xs.map((x, i) => t >= b[i] ? <Rings key={i} x={x} y={Y} t={t} at={b[i]} c={C.peach} R={200} n={2} /> : null)}
    </Svg>
    <LogoAt slug="jane-street" t={t} at={b[0]} x={xs[0]} y={Y} h={72} />
    <LogoAt slug="optiver" t={t} at={b[1]} x={xs[1]} y={Y} h={54} />
    <LogoAt slug="xtx-markets" t={t} at={b[2]} x={xs[2]} y={Y} h={92} />
  </>;
};

// ── me/fast · an empty ms stopwatch, "?" in its centre (no value yet); on "fast" the hand spins and the "?" pulses.
export const Me04: React.FC<{ t: number; b: { real: number; simple: number; fast: number } }> = ({ t, b }) => {
  const x = 1180, y = 440, r = 230; const spin = t > b.fast ? (t - b.fast) * 900 : 0;
  return <Svg>
    <MiniDecay x0={180} y0={620} w={520} h={300} e={rp(t, 0, 1.0, EIO)} />
    <Lb x={440} y={680} s="bps vs delay" size={28} c={W(0.6)} />
    {dr(`M${180},${620 - (2.06 / 2.4) * 300} Q${600},${200} ${x - r - 30},${y}`, rp(t, b.real, 0.9, EIO), C.peach, 1.6, { strokeDasharray: "4 7" })}
    <TickRing x={x} y={y} r={r + 18} t={t} n={100} major={10} c={W(0.4)} spin={0} e={rp(t, 0, 1.0, EIO)} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={W(0.16)} strokeWidth={1.4} />
    {t > b.fast && <g transform={`rotate(${spin} ${x} ${y})`}><line x1={x} y1={y} x2={x} y2={y - r + 16} stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeOpacity={0.8} /></g>}
    <g opacity={rp(t, b.real, 0.5)}><QMark t={t} at={b.real} x={x} y={y} size={220} fs={false} /></g>
    {t >= b.simple && <Rings x={x} y={y} t={t} at={b.simple} c={C.peach} R={320} n={2} />}
    <g opacity={rp(t, b.fast, 0.4)} transform={`translate(${x},${y + r + 110}) scale(${t >= b.fast ? 0.9 + 0.1 * slam(t, b.fast) : 1})`}><Lb x={0} y={0} s="ms" size={44} c={W(0.8)} /></g>
  </Svg>;
};

void Big; void lerp; void TickRing;
