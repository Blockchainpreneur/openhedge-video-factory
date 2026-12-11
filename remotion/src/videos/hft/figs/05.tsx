// HFT v1 · 05_laptop — Test 3: how fast am I? A listener on a laptop (4 venues, home internet, a clock of lateness); 2-h ring + 356,763 trades;
// ms dial 92 → 133 (ping); a burst of messages queues up and the dial swings to ≈ 500 ms (crash); wrong country (globe); Binance in Amazon Tokyo;
// light in fibre = 2/3 c wavefronts; Frankfurt → Tokyo 9,333 km / 46 ms; scenic route; light cone + rent; DecayCurve callback at 500 ms (0.22); fees: 0 + "?".
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { shake, slam, Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, fmtN, StepPair, LagArc, DecayCurve, decayX, MsDial, TickRing, Pulse, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, NEG, C, display } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Laptop, Node, seq, Fly, MiniDecay } from "./04";

const P = (x: number, y: number, r: number, a: number) => [x + Math.cos(a) * r, y + Math.sin(a) * r] as const;
/** point on quadratic bezier */
const qb = (a: readonly [number, number], m: readonly [number, number], b: readonly [number, number], u: number) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * m[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * m[1] + u * u * b[1]] as const;

// ── prog/home/late · four venue nodes → arcs converge on a white dot (my listener); laptop outline draws on "laptop"; arcs go wiggly on "home";
// a clock ring around the laptop collects a coral tick per arriving trade from "late". b = { listens, four, live, laptop, home, late, every }
const VEN = [{ x: 380, y: 230, s: "Binance spot", c: GOLD }, { x: 760, y: 170, s: "Binance perp", c: GOLD }, { x: 1160, y: 170, s: "OKX", c: "#fff" }, { x: 1540, y: 230, s: "Bybit", c: W(0.8) }];
export const Listen05: React.FC<{ t: number; b: { listens: number; four: number; live: number; laptop: number; home: number; late: number; every: number } }> = ({ t, b }) => {
  const LX = 960, LY = 640, top = [LX, LY - 110] as const; const wig = rp(t, b.home, 1.0, EIO);
  const route = (v: typeof VEN[number], k: number) => { const n = 60; return path(Array.from({ length: n + 1 }, (_, i) => { const u = i / n; const [x, y] = qb([v.x, v.y + 40], [(v.x + LX) / 2, (v.y + LY) / 2 - 40], top, u);
    const s = wig * 16 * Math.sin(u * Math.PI) * Math.sin(u * 22 + k * 1.7 + t * 2); return [x + s, y + s * 0.4] as const; })); };
  const ticks = t > b.late ? Math.min(90, Math.floor((t - b.late) * 34)) : 0; const R = rng(5);
  const tk = Array.from({ length: 90 }, () => R());
  return <Svg>
    {VEN.map((v, k) => { const br = 0.5 + 0.5 * Math.sin(t * 2.2 + k * 1.3); return <g key={`g${k}`} opacity={0.4 * rp(t, k * 0.12, 0.5) * (1 - rp(t, b.four + k * 0.18, 0.4))}>
      <circle cx={v.x} cy={v.y} r={22 + 6 * br} fill="none" stroke={W(0.7)} strokeWidth={1.4} strokeDasharray="3 6" /><circle cx={v.x} cy={v.y} r={4} fill={W(0.8)} /></g>; })}
    <g opacity={0.45 * rp(t, 0, 0.5)}><TickRing x={LX} y={LY - 40} r={62} t={t} n={36} major={6} c={W(0.6)} spin={18} /></g>
    {t < b.four + 0.6 && <Pulse x={LX} y={LY - 40} t={t} at={0} c="#fff" R={220} n={2} />}
    {VEN.map((v, k) => <g key={k} opacity={rp(t, b.four + k * 0.18, 0.4)}>
      <Node x={v.x} y={v.y} c={v.c} r={22} />
      <Lb x={v.x} y={v.y - 44} s={v.s} size={28} c={v.c} />
    </g>)}
    {VEN.map((v, k) => <g key={k}>{t > b.listens && <Glow d={route(v, k)} c={v.c === GOLD ? GOLD : W(0.85)} sw={1.6} e={rp(t, b.listens + k * 0.12, 0.9, EIO)} o={0.75} />}
      {t > b.live && Array.from({ length: 3 }, (_, j) => { const u = ((t - b.live) * (0.55 + 0.08 * k) + j / 3) % 1; const [x, y] = qb([v.x, v.y + 40], [(v.x + LX) / 2, (v.y + LY) / 2 - 40], top, u);
        return <circle key={j} cx={x} cy={y} r={4.5} fill="#fff" opacity={0.9} />; })}</g>)}
    <circle cx={LX} cy={LY - 40} r={8} fill="#fff" opacity={rp(t, 0, 0.4)} />
    <Laptop x={LX} y={LY} s={0.9} e={rp(t, 0.1, 0.9, EIO)} o={lerp(0.3, 1, rp(t, b.laptop, 0.4))} />
    {/* lateness clock */}
    <g opacity={rp(t, b.late, 0.5)}>
      <TickRing x={LX} y={LY - 40} r={170} t={t} n={60} major={5} c={W(0.4)} spin={0} e={rp(t, b.late, 0.9)} />
      {Array.from({ length: ticks }, (_, i) => { const a = -Math.PI / 2 + tk[i] * Math.PI * 1.2; const [x0, y0] = P(LX, LY - 40, 150, a), [x1, y1] = P(LX, LY - 40, 186, a);
        return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={NEG} strokeWidth={1.4} strokeOpacity={0.75} />; })}
      {(() => { const a = -Math.PI / 2 + ((t - b.late) * 1.6 % 1.2) * Math.PI; return <line x1={LX} y1={LY - 40} x2={P(LX, LY - 40, 140, a)[0]} y2={P(LX, LY - 40, 140, a)[1]} stroke={C.peach} strokeWidth={2} strokeLinecap="round" />; })()}
    </g>
    {t >= b.every && <Rings x={LX} y={LY - 40} t={t} at={b.every} c={NEG} R={260} n={2} />}
  </Svg>;
};

// ── two/n356 · a 2-hour ring sweeps (120 minute ticks), "2 h" on "hours"; a spiral of trade dots fills it; 356,763 lands on "thousand", "trades" pill.
export const TwoH05: React.FC<{ t: number; b: { two: number; hours: number; cnt: number; land: number; trades: number } }> = ({ t, b }) => {
  const cx = 600, cy = 450, r = 250; const sw = rp(t, b.two - 0.3, b.hours - b.two + 1.0, EIO); const v = count(t, b.cnt, b.land - b.cnt, SRC.liveTrades); const landed = t >= b.land;
  const nd = Math.floor(90 * rp(t, 0, b.cnt, EZ) + 610 * rp(t, b.cnt, b.land - b.cnt + 0.3, EIO)); const GA = Math.PI * (3 - Math.sqrt(5));
  return <Svg>
    <TickRing x={cx} y={cy} r={r} t={t} n={120} major={10} c={W(0.55)} spin={0} e={rp(t, 0, 0.8)} />
    {sw > 0 && <Glow d={`M${cx},${cy - r + 22} A${r - 22},${r - 22} 0 ${sw > 0.5 ? 1 : 0} 1 ${P(cx, cy, r - 22, -Math.PI / 2 + Math.min(sw, 0.9999) * Math.PI * 2)[0]},${P(cx, cy, r - 22, -Math.PI / 2 + Math.min(sw, 0.9999) * Math.PI * 2)[1]}`} c={POS} sw={2.4} />}
    {Array.from({ length: nd }, (_, i) => { const rr = 200 * Math.sqrt((i + 0.5) / 700), a = i * GA + t * 0.05; return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={1.6} fill={W(0.55)} />; })}
    <g opacity={rp(t, b.hours, 0.35)}><circle cx={cx} cy={cy} r={86} fill="rgba(4,9,13,0.75)" /><Big x={cx} y={cy + 36} s="2 h" size={100} /></g>
    {t >= b.hours && <Rings x={cx} y={cy} t={t} at={b.hours} c={POS} R={300} n={2} />}
    <g opacity={rp(t, b.cnt - 0.1, 0.3)} transform={`translate(1340,500) scale(${landed ? 0.9 + 0.1 * slam(t, b.land) : 1})`}><Big x={0} y={0} s={fmtN(v)} size={140} c={landed ? POS : "#fff"} /></g>
    {landed && <Rings x={1340} y={450} t={t} at={b.land} c={POS} R={360} n={3} />}
    <g opacity={rp(t, b.trades, 0.35)}><Pill x={1340} y={600} s="trades" size={34} /></g>
    <g opacity={0.5 * rp(t, 0, 0.5)}><Laptop x={1340} y={800} s={0.36} />
      {Array.from({ length: 5 }, (_, i) => { const u = ((t * 0.5) + i / 5) % 1; const [px, py] = qb([cx + r + 10, cy + 60], [1100, 820], [1300, 790], u); return <circle key={i} cx={px} cy={py} r={4} fill={W(0.85)} opacity={Math.sin(u * Math.PI)} />; })}
      {dr(`M${cx + r + 10},${cy + 60} Q1100,820 1300,790`, rp(t, 0, 0.8, EIO), W(0.35), 1.2, { strokeDasharray: "3 7" })}</g>
    {t > b.cnt && t < b.land + 0.3 && Array.from({ length: 12 }, (_, i) => { const u = ((t - b.cnt) * 1.4 + i / 12) % 1; const x = lerp(cx + 120, 1180, u), y = lerp(cy, 470, u) - Math.sin(u * Math.PI) * 90;
      return <circle key={i} cx={x} cy={y} r={4} fill={POS} opacity={0.8 * Math.sin(u * Math.PI)} />; })}
  </Svg>;
};

const MAXMS = 600;
const dialA = (ms: number) => -Math.PI / 2 + (ms / MAXMS) * Math.PI * 2;
// ── f92/t133 · PING: the ms dial appears on the cue; GOLD Binance event dot at 0; hand to 92 on "ninety-two" ("92 ms", fastest); to 133 on "thirty-three" (typical), 92 kept as a mint tick.
export const Dial05: React.FC<{ t: number; b: { fastest: number; binance: number; reached: number; n92: number; typical: number; n133: number } }> = ({ t, b }) => {
  const x = 960, y = 400, r = 220; const v = seq(t, 0, [[b.reached, 92], [b.typical, 133]], 0.55);
  const v2 = t < b.typical ? v : t < b.n133 - 0.5 ? 92 : lerp(92, 133, rp(t, b.n133 - 0.5, 0.5, EIO));
  const s = t >= b.n133 ? `${SRC.typical} ms` : t >= b.n92 ? `${SRC.fastest} ms` : undefined; const sub = t >= b.typical ? "typical" : t >= b.fastest ? "fastest" : undefined;
  const [mx, my] = P(x, y, r + 46, dialA(SRC.fastest)); const [mx0, my0] = P(x, y, r - 8, dialA(SRC.fastest)); const [mx1, my1] = P(x, y, r + 22, dialA(SRC.fastest));
  return <Svg>
    <Pulse x={x} y={y} t={t} at={0} c={POS} R={420} n={3} />
    <g opacity={0.55}>
      <Node x={300} y={430} c={GOLD} r={26} lab="Binance" /><Laptop x={1620} y={470} s={0.55} />
      <Lb x={1620} y={590} s={`${fmtN(SRC.liveTrades)} trades`} size={30} c={W(0.8)} /><Lb x={1620} y={630} s="2 h" size={28} c={W(0.6)} />
      {dr(`M${300},${400} Q${960},${-60} ${1620},${400}`, rp(t, 0.2, 1.0, EIO), W(0.6), 1.4, { strokeDasharray: "4 8" })}
      {(() => { const u = ((t - 0.4) * 0.45) % 1; if (t < 0.4) return null; const [px, py] = qb([300, 400], [960, -60], [1620, 400], u); return <g><circle cx={px} cy={py} r={14} fill={GOLD} fillOpacity={0.2} /><circle cx={px} cy={py} r={6} fill="#fff" /></g>; })()}
    </g>
    <MsDial x={x} y={y} r={r} t={t} v={v2} max={MAXMS} s={s} sub={sub} e={1} />
    <g opacity={rp(t, b.binance, 0.35)}><circle cx={x} cy={y - r} r={11} fill={GOLD} /><Lb x={x - 30} y={y - r - 40} s="Binance trade" size={28} c={GOLD} a="end" /></g>
    {t >= b.binance && <Rings x={x} y={y - r} t={t} at={b.binance} c={GOLD} R={120} n={2} />}
    {t >= b.n92 && <Rings x={x} y={y} t={t} at={b.n92} c={NEG} R={360} n={3} />}
    {t >= b.n133 - 0.4 && <g opacity={rp(t, b.n133 - 0.4, 0.3)}><line x1={mx0} y1={my0} x2={mx1} y2={my1} stroke={POS} strokeWidth={3} /><Lb x={mx} y={my + 10} s="92" size={28} c={POS} /></g>}
    {t >= b.n133 && <Rings x={x} y={y} t={t} at={b.n133} c={NEG} R={300} n={2} />}
  </Svg>;
};

// ── worse/burst/queue · a GOLD price line; the jump on "jumps"; thousands of message ticks spray out on "thousands" and stack into a queue column above my laptop on "queue".
export const Burst05: React.FC<{ t: number; b: { moment: number; jumps: number; sends: number; thousands: number; queue: number } }> = ({ t, b }) => {
  const xj = 620, yLo = 560, yHi = 380; const QX = 1500, QB = 700; const N = 150; const R = rng(9); const seeds = Array.from({ length: N }, () => [R(), R()]);
  const jumpE = rp(t, b.jumps, 0.35, EIO); const draw = rp(t, 0, 1.4, EIO);
  const pts = Array.from({ length: 81 }, (_, i) => { const x = lerp(160, 1060, i / 80); const base = x < xj ? yLo : lerp(yLo, yHi, jumpE); return [x, base + 6 * Math.sin(i * 1.3) * (x < xj ? 1 : 0.5)] as const; });
  const q = rp(t, b.queue, 0.9, EIO);
  return <Svg>
    <line x1={160} x2={1060} y1={720} y2={720} stroke={W(0.25)} />
    <Glow d={path(pts)} c={GOLD} sw={2.4} e={draw} />
    <g opacity={rp(t, b.moment, 0.4) * (1 - rp(t, b.jumps, 0.3))}><line x1={xj} x2={xj} y1={300} y2={720} stroke={NEG} strokeDasharray="4 8" strokeWidth={1.6} /></g>
    {t >= b.jumps && <Rings x={xj} y={yHi} t={t} at={b.jumps} c={GOLD} R={200} n={3} />}
    {Array.from({ length: N }, (_, i) => { const te = b.sends + (i / N) * (b.queue - b.sends) * 0.9 * (i < N * 0.15 ? 1 : 0.75); if (t < te) return null;
      const fly = c01((t - te) / 0.7); const [s1, s2] = seeds[i]; const a = -0.9 + s1 * 1.8; const rr = 120 + 300 * fly * (0.4 + s2 * 0.6);
      const fx = xj + 60 + Math.cos(a) * rr * 0.9 + 260 * fly, fy = yHi + Math.sin(a) * rr * 0.6;
      const qy = QB - i * 3.4; const x = lerp(fx, QX, q), y = lerp(fy, qy, q);
      const len = lerp(10, 44, q); return <line key={i} x1={x - len / 2} x2={x + len / 2} y1={y} y2={y} stroke={i % 3 ? W(0.8) : GOLD} strokeWidth={1.4} strokeOpacity={0.85} />; })}
    {t >= b.thousands && <Rays x={xj} y={yHi} t={t} at={b.thousands} c={GOLD} n={18} r0={40} r1={160} />}
    <Laptop x={QX} y={790} s={0.42} e={rp(t, 0.3, 0.8)} />
    <g opacity={0.4 * rp(t, 0.2, 0.5) * (1 - q)}>{dr(`M${QX - 40},${QB + 8} L${QX - 40},${QB - N * 3.4} M${QX + 40},${QB + 8} L${QX + 40},${QB - N * 3.4}`, rp(t, 0.2, 1.2, EIO), W(0.5), 1.2, { strokeDasharray: "2 6" })}</g>
    <g opacity={rp(t, 0.1, 0.4)}><Lb x={160} y={yLo - 40} s="Binance" size={28} c={GOLD} a="start" /></g>
    {(() => { const u = rp(t, 0, 0.8, EIO); const dx = lerp(960, 1720, u), dy = lerp(400, 200, u), rr = lerp(220, 70, u);
      return <g opacity={lerp(1, 0.5, u)}><MsDial x={dx} y={dy} r={rr} t={t} v={SRC.typical} max={MAXMS} /><Lb x={dx} y={dy + rr + 46} s={`${SRC.typical} ms`} size={lerp(60, 32, u)} c={NEG} /></g>; })()}
    <g opacity={q}>{dr(`M${QX - 40},${QB + 8} L${QX - 40},${QB - N * 3.4} M${QX + 40},${QB + 8} L${QX + 40},${QB - N * 3.4}`, q, W(0.35), 1.2, { strokeDasharray: "2 6" })}<Lb x={QX + 70} y={QB - N * 1.7} s="queue" size={32} c="#fff" a="start" /></g>
  </Svg>;
};

// ── h500 · CRASH: the queue turns coral and shakes, the dial hand swings past 133 and lands at ≈ 500 ms on "half" ("half a second").
export const Late05: React.FC<{ t: number; b: { caught: number; half: number; late: number } }> = ({ t, b }) => {
  const x = 1160, y = 400, r = 220; const sx = shake(t, 0, 22); const wob = t < b.half ? 40 * Math.sin(t * 9) * (1 - rp(t, b.half - 0.6, 0.6)) : 0;
  const v = lerp(SRC.typical, SRC.jumps, rp(t, 0, b.half, EIO)) + wob; const N = 150; const QX = 520, QB = 700;
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      {Array.from({ length: N }, (_, i) => <line key={i} x1={QX - 22} x2={QX + 22} y1={QB - i * 3.4} y2={QB - i * 3.4} stroke={NEG} strokeWidth={1.4} strokeOpacity={0.5 + 0.4 * rp(t, 0, 0.3)} />)}
      <Laptop x={QX} y={790} s={0.42} c={NEG} />
      {t >= b.caught && <Rings x={QX} y={QB - 250} t={t} at={b.caught} c={NEG} R={260} n={2} />}
    </g>
    {dr(`M${QX},${QB - N * 3.4} Q${(QX + x) / 2},${60} ${x - r - 30},${y - 60}`, rp(t, 0.2, 0.9, EIO), NEG, 1.6, { strokeDasharray: "4 7" })}
    {Array.from({ length: 6 }, (_, i) => { const u = ((t * 0.5) + i / 6) % 1; const [px, py] = qb([QX, QB - N * 3.4], [(QX + x) / 2, 60], [x - r - 30, y - 60], u); return <circle key={i} cx={px} cy={py} r={4} fill={NEG} opacity={0.7} />; })}
    <MsDial x={x} y={y} r={r} t={t} v={c01(v / MAXMS) * MAXMS} max={MAXMS} s={t >= b.half ? `≈ ${SRC.jumps} ms` : undefined} sub={t >= b.half + 0.2 ? "half a second" : undefined} />
    <Rings x={x} y={y} t={t} at={0} c={NEG} R={380} n={3} />
    {t >= b.half && <Rings x={x} y={y} t={t} at={b.half} c={NEG} R={330} n={3} />}
    {(() => { const [a0, a1] = [P(x, y, r - 8, dialA(SRC.typical)), P(x, y, r + 22, dialA(SRC.typical))]; return <line x1={a0[0]} y1={a0[1]} x2={a1[0]} y2={a1[1]} stroke={W(0.7)} strokeWidth={3} />; })()}
  </Svg>;
};

// ── wrong/country · my laptop + "slow" struck on "slow"; the laptop shrinks to a dot on a globe (meridians/parallels) far from a GOLD dot on "country".
export const Wrong05: React.FC<{ t: number; b: { slow: number; country: number; wrong: number; countryW: number } }> = ({ t, b }) => {
  const g = rp(t, b.country, 0.9, EIO); const cx = 960, cy = 450, R = 300; const me = [cx - 170, cy - 130] as const, tk = [cx + 230, cy - 40] as const;
  const mer = [-0.8, -0.45, 0, 0.45, 0.8]; const par = [-0.6, -0.3, 0, 0.3, 0.6]; const spin = t * 0.08;
  return <Svg>
    <g opacity={1 - g} transform={`translate(${lerp(0, me[0] - 960, g)},${lerp(0, me[1] - 520, g)})`}>
      <Laptop x={960} y={520} s={lerp(1.2, 0.2, g)} e={rp(t, 0, 0.8, EIO)} />
      <g opacity={rp(t, 0.2, 0.4)}><Pill x={960} y={760} s="slow" size={36} /></g>
      <Strike x0={900} y0={775} x1={1020} y1={745} e={rp(t, b.slow, 0.35, EIO)} />
    </g>
    <g opacity={g}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.55)} strokeWidth={1.6} />
      {mer.map((m, i) => <ellipse key={i} cx={cx} cy={cy} rx={Math.abs(Math.sin(m * 1.9 + spin)) * R} ry={R} fill="none" stroke={W(0.22)} strokeWidth={1.2} />)}
      {par.map((p, i) => { const yy = cy + p * R, rx = Math.sqrt(1 - p * p) * R; return <ellipse key={i} cx={cx} cy={yy} rx={rx} ry={rx * 0.12} fill="none" stroke={W(0.18)} strokeWidth={1} />; })}
      <circle cx={me[0]} cy={me[1]} r={8} fill="#fff" /><Lb x={me[0]} y={me[1] - 24} s="me" size={28} c="#fff" />
      <g opacity={rp(t, b.wrong, 0.4)}><circle cx={tk[0]} cy={tk[1]} r={10} fill={GOLD} /><circle cx={tk[0]} cy={tk[1]} r={24} fill="none" stroke={GOLD} strokeWidth={1.6} /></g>
      {dr(`M${me[0]},${me[1]} Q${(me[0] + tk[0]) / 2},${cy - 330} ${tk[0]},${tk[1]}`, rp(t, b.countryW, 0.8, EIO), NEG, 2, { strokeDasharray: "5 7" })}
    </g>
    {t >= b.countryW && <Rings x={tk[0]} y={tk[1]} t={t} at={b.countryW} c={GOLD} R={200} n={2} />}
    {(() => { const u = rp(t, 0, 0.8, EIO); const dx = lerp(lerp(1160, 1480, u), 1720, g), dy = lerp(lerp(400, 440, u), 200, g), rr = lerp(lerp(220, 140, u), 56, g);
      return <g opacity={lerp(lerp(1, 0.6, u), 0.45, g)}><MsDial x={dx} y={dy} r={rr} t={t} v={SRC.jumps} max={MAXMS} /><Lb x={dx} y={dy + rr + 50} s={`≈ ${SRC.jumps} ms`} size={lerp(44, 30, g)} c={NEG} /></g>; })()}
    {t < 1.2 && <Rings x={960} y={480} t={t} at={0} c={NEG} R={300} n={2} />}
  </Svg>;
};

// ── tokyo/least · Binance logo on "Binance's"; GOLD engine node on "engine"; Amazon logo on "Amazon's"; data-centre outline on "data"; "Tokyo" pill on "Tokyo";
// "everyone who measures it": 12 dashed probe lines converge on the node from "everyone" to "ends".
export const Tokyo05: React.FC<{ t: number; b: { engine: number; amazon: number; data: number; tokyo: number; everyone: number; ends: number } }> = ({ t, b }) => {
  const x = 960, y = 520; const bd = rp(t, b.data, 0.9, EIO); const pr = rp(t, b.everyone, b.ends - b.everyone + 0.3, EIO);
  return <>
    <Svg>
      <TickRing x={x} y={y} r={300} t={t} n={96} major={8} c={W(0.25)} o={0.7} e={rp(t, 0, 1)} />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + 0.26; const [ox, oy] = P(x, y, 420, a); const [ex, ey] = P(x, y, 150, a);
        return <g key={i} opacity={c01(pr * 3)}><circle cx={ox} cy={oy} r={5} fill="#fff" />{dr(`M${ox},${oy} L${ex},${ey}`, c01(pr * 1.3 - i * 0.02), W(0.7), 1.4, { strokeDasharray: "4 7" })}</g>; })}
      {bd > 0 && <g>{dr(`M${x - 110},${y + 130} L${x - 110},${y - 120} L${x + 110},${y - 120} L${x + 110},${y + 130} Z`, bd, W(0.85), 2)}
        {Array.from({ length: 6 }, (_, i) => <line key={i} x1={x - 86} x2={lerp(x - 86, x + 86, bd)} y1={y - 92 + i * 14} y2={y - 92 + i * 14} stroke={W(0.35)} strokeWidth={1.2} />)}
        {Array.from({ length: 6 }, (_, i) => <line key={`b${i}`} x1={x - 86} x2={lerp(x - 86, x + 86, bd)} y1={y + 46 + i * 14} y2={y + 46 + i * 14} stroke={W(0.35)} strokeWidth={1.2} />)}</g>}
      <g opacity={0.6 * rp(t, 0, 0.4)}><circle cx={240} cy={840} r={8} fill="#fff" /><Lb x={240} y={812} s="me" size={28} c="#fff" />
        {dr(`M${252},${832} Q${520},${560} ${x - 160},${y + 60}`, rp(t, 0.1, 1.0, EIO), NEG, 1.8, { strokeDasharray: "5 7" })}
        {Array.from({ length: 3 }, (_, i) => { const u = ((t * 0.35) + i / 3) % 1; const [px, py] = qb([252, 832], [520, 560], [x - 160, y + 60], u); return <circle key={i} cx={px} cy={py} r={4} fill={NEG} opacity={0.8} />; })}</g>
      <g opacity={0.45}><MsDial x={1720} y={300} r={56} t={t} v={SRC.jumps} max={MAXMS} /><Lb x={1720} y={406} s={`≈ ${SRC.jumps} ms`} size={28} c={NEG} /></g>
      <g opacity={lerp(0.35, 1, rp(t, b.engine, 0.4))}><Node x={x} y={y} c={GOLD} r={30} /></g>
      {t >= b.engine && <Rings x={x} y={y} t={t} at={b.engine} c={GOLD} R={260} n={3} />}
      <g opacity={rp(t, b.tokyo, 0.35)}><Pill x={x} y={y + 200} s="Tokyo" size={38} /></g>
      {t >= b.ends && <Rings x={x} y={y} t={t} at={b.ends} c="#fff" R={200} n={2} />}
    </Svg>
    <LogoAt slug="binance" t={t} at={0} x={560} y={150} h={58} />
    <LogoAt slug="amazon" t={t} at={b.amazon} x={1360} y={156} h={66} />
  </>;
};

// ── light · wavefronts from one source: vacuum (white dashed, c) vs glass fibre (mint, 2/3 c) — radii exactly 3 : 2; a fibre (two thin parallel lines) with a packet.
export const Light05: React.FC<{ t: number; b: { fiber: number; thirds: number; vacuum: number } }> = ({ t, b }) => {
  const sx = 300, sy = 470; const v = 520; const per = 1.6; const k0 = Math.max(0, Math.floor(t / per) - 3);
  const rings = Array.from({ length: 4 }, (_, j) => { const k = k0 + j; const age = t - k * per; if (age < 0) return null; const rc = age * v, rf = rc * (2 / 3); const fade = c01(1 - age / 4.8);
    return <g key={k} opacity={fade}>
      <circle cx={sx} cy={sy} r={rc} fill="none" stroke={W(0.6)} strokeWidth={1.4} strokeDasharray="3 9" />
      <circle cx={sx} cy={sy} r={rf} fill="none" stroke={POS} strokeWidth={2.2} strokeOpacity={0.85} />
    </g>; });
  const fb = rp(t, b.fiber, 0.9, EIO); const pk = ((t - b.fiber) * 0.35) % 1;
  const ref = 900; // reference bracket: c reaches ref, fibre reaches 2/3 ref
  return <Svg>
    {rings}
    <circle cx={sx} cy={sy} r={8} fill="#fff" />
    {fb > 0 && <g>{dr(`M${sx},${sy + 150} L${sx + 1440},${sy + 150}`, fb, W(0.5), 1.2)}{dr(`M${sx},${sy + 170} L${sx + 1440},${sy + 170}`, fb, W(0.5), 1.2)}
      {dr(`M${sx},${sy + 160} L${sx + 1440},${sy + 160}`, fb, POS, 1.4, { strokeOpacity: 0.6 })}
      {t > b.fiber + 0.9 && <circle cx={sx + 1440 * pk} cy={sy + 160} r={6} fill={POS} />}
      <Lb x={sx + 1440} y={sy + 210} s="glass fiber" size={28} c={W(0.7)} a="end" /></g>}
    <g opacity={rp(t, b.thirds, 0.4)}>
      <line x1={sx} x2={sx + ref * 2 / 3} y1={sy - 250} y2={sy - 250} stroke={POS} strokeWidth={2.4} />
      <line x1={sx + ref * 2 / 3} x2={sx + ref * 2 / 3} y1={sy - 264} y2={sy - 236} stroke={POS} strokeWidth={2} />
      <Pill x={sx + ref * 2 / 3 + 110} y={sy - 250} s="2/3 c" bg={POS} size={34} />
    </g>
    {t >= b.thirds && <Rings x={sx + ref * 2 / 3} y={sy - 250} t={t} at={b.thirds} c={POS} R={140} n={2} />}
    <g opacity={rp(t, b.vacuum, 0.4)}>
      <line x1={sx} x2={sx + ref} y1={sy - 330} y2={sy - 330} stroke="#fff" strokeWidth={1.6} strokeDasharray="3 7" />
      <line x1={sx + ref} x2={sx + ref} y1={sy - 344} y2={sy - 316} stroke="#fff" strokeWidth={2} />
      <Lb x={sx + ref + 30} y={sy - 318} s="c · vacuum" size={32} c="#fff" a="start" />
    </g>
  </Svg>;
};

// ── fra/m46 · LagArc Frankfurt → Tokyo (GOLD node = Tokyo) drawing from "Frankfurt" to "Tokyo", "9,333 km"; "46 ms" on "forty-six"; "one way" arrow on "one".
export const Fra05: React.FC<{ t: number; b: { straight: number; frank: number; tokyo: number; m46: number; one: number } }> = ({ t, b }) => {
  const ax = 1450, ay = 600, bx = 470, by = 600; const e = rp(t, b.straight, b.tokyo - b.straight + 0.3, EIO);
  const mx = (ax + bx) / 2, my = 600 - 980 * 0.32;
  return <Svg>
    {dr(`M${bx},${by} L${ax},${ay}`, rp(t, b.straight - 0.3, 0.8, EIO), W(0.25), 1.2, { strokeDasharray: "2 8" })}
    <LagArc t={t} ax={ax} ay={ay} bx={bx} by={by} e={e} la="Tokyo" lb="Frankfurt" mid={`${fmtN(SRC.fraTokyoKm)} km`} packet={t > b.m46} />
    <g opacity={rp(t, b.m46, 0.35)} transform={`translate(${mx},${my - 110}) scale(${t >= b.m46 ? 0.9 + 0.1 * slam(t, b.m46) : 1})`}><Big x={0} y={30} s={`${SRC.fraTokyoMs} ms`} size={110} c={NEG} /></g>
    {t >= b.m46 && <Rings x={mx} y={my - 120} t={t} at={b.m46} c={NEG} R={300} n={3} />}
    <g opacity={lerp(0.35, 0.55, rp(t, b.m46, 0.4)) * rp(t, 0, 0.5)}><MsDial x={1720} y={220} r={56} t={t} v={SRC.fraTokyoMs * rp(t, b.m46, 0.8, EIO)} max={MAXMS} /><Lb x={1720} y={340} s="vs my 92–500" size={28} c={W(0.75)} /></g>
    <Fly t={t} at={b.m46 + 0.3} x0={mx} y0={my - 120} x1={1720} y1={220} c={NEG} d={0.6} />
    {(() => { const u = rp(t, 0, 0.8, EIO); return <g opacity={lerp(1, 0.45, u)}><Pill x={lerp(1010, 420, u)} y={lerp(220, 240, u)} s="2/3 c" bg={POS} size={34} /></g>; })()}
    {Array.from({ length: 4 }, (_, i) => { const u = ((t * 0.4) + i / 4) % 1; return <circle key={i} cx={lerp(bx, ax, u)} cy={by} r={3.5} fill={POS} opacity={0.6 * rp(t, 0.2, 0.5)} />; })}
    <g opacity={rp(t, b.one, 0.4)}>
      <path d={`M${ax - 120},${ay - 120} l34,26 l-42,6`} fill="none" stroke={NEG} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      <Pill x={mx} y={my + 210} s="one way" size={30} />
    </g>
  </Svg>;
};

// ── scenic · the ideal arc (dim) vs real cables (coral dashed meanders) on "real"; the home route wiggles even more on "home"; a slow packet on "scenic".
export const Scenic05: React.FC<{ t: number; b: { cables: number; home: number; scenic: number } }> = ({ t, b }) => {
  const ax = 1450, bx = 470, y = 600; const mx = (ax + bx) / 2, my = 600 - 980 * 0.32; // same quadratic control as LagArc
  const route = (amp: number, f: number, dip: number) => Array.from({ length: 161 }, (_, i) => { const u = i / 160; const [x, yy] = qb([bx, y], [mx, my], [ax, y], u);
    return [x + amp * 0.5 * Math.sin(u * f * 0.7 + 1), yy + amp * Math.sin(u * f) * Math.sin(u * Math.PI) + dip * Math.sin(u * Math.PI)] as const; });
  const r1 = route(28, 30, 60), r2 = route(55, 46, 150); const sp = rp(t, b.scenic, 3.2); const [px, py] = r2[Math.min(160, Math.floor(sp * 160))];
  return <Svg>
    <path d={`M${bx},${y} Q${mx},${my} ${ax},${y}`} fill="none" stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="2 7" />
    {dr(path(r1), rp(t, b.cables, 1.1, EIO), NEG, 1.8, { strokeOpacity: 0.75 })}
    {t > b.home && <Glow d={path(r2)} c={NEG} sw={2} e={rp(t, b.home, 1.0, EIO)} />}
    <Node x={ax} y={y} c={GOLD} lab="Tokyo" />
    <Node x={bx} y={y} c="#fff" lab="Frankfurt" />
    <g opacity={rp(t, b.home, 0.4)}><Laptop x={bx - 10} y={y + 210} s={0.3} /><Lb x={bx + 70} y={y + 222} s="home" size={28} c={W(0.75)} a="start" /></g>
    {t > b.scenic && <g><circle cx={px} cy={py} r={14} fill={NEG} fillOpacity={0.2} /><circle cx={px} cy={py} r={6} fill="#fff" /></g>}
    <g opacity={rp(t, b.scenic, 0.4)}><Pill x={960} y={800} s="scenic route" size={32} /></g>
  </Svg>;
};

// ── phys/rent · Minkowski light cone (fibre light lines from the GOLD Tokyo node); outside the cone = forbidden (coral hatch); a too-fast worldline struck on "beats";
// on "rent" a thin building outline next to the node and my dot moves inside it.
export const Phys05: React.FC<{ t: number; b: { beats: number; physics: number; rent: number; next: number } }> = ({ t, b }) => {
  const ox = 960, oy = 760, H = 520; const k = 0.75; // light line: dx = k·dy
  const ce = rp(t, 0, 1.0, EIO); const hatch = rp(t, b.physics, 0.6);
  const me = rp(t, b.rent, 1.2, EIO); const mx = lerp(1640, ox + 150, me), my = lerp(oy - 120, oy - 60, me);
  return <Svg>
    {dr(`M${ox - 700},${oy} L${ox + 700},${oy}`, ce, W(0.45), 1.4)}{dr(`M${ox},${oy} L${ox},${oy - H - 40}`, ce, W(0.3), 1.2)}
    <Lb x={ox + 700} y={oy + 44} s="distance" size={28} c={W(0.6)} a="end" /><Lb x={ox + 16} y={oy - H - 54} s="time" size={28} c={W(0.6)} a="start" />
    <Glow d={`M${ox},${oy} L${ox + k * H},${oy - H}`} c={POS} sw={2.4} e={ce} /><Glow d={`M${ox},${oy} L${ox - k * H},${oy - H}`} c={POS} sw={2.4} e={ce} />
    <g opacity={hatch}>{Array.from({ length: 22 }, (_, i) => { const yy = oy - 20 - i * 23; const xl = ox + k * (oy - yy); return <line key={i} x1={xl + 8} x2={ox + 700} y1={yy} y2={yy - 30} stroke={NEG} strokeOpacity={0.3} strokeWidth={1.2} />; })}
      <Pill x={ox + 470} y={oy - 420} s="physics" size={32} /></g>
    <g opacity={rp(t, b.beats - 0.3, 0.3) * (1 - 0.6 * rp(t, b.physics, 0.5))}>{dr(`M${ox},${oy} L${ox + 620},${oy - 220}`, rp(t, b.beats - 0.3, 0.5, EIO), NEG, 2.2, { strokeDasharray: "6 7" })}
      <Strike x0={ox + 430} y0={oy - 190} x1={ox + 530} y1={oy - 110} e={rp(t, b.beats, 0.3)} sw={4} /><Strike x0={ox + 530} y0={oy - 190} x1={ox + 430} y1={oy - 110} e={rp(t, b.beats + 0.1, 0.3)} sw={4} /></g>
    <Node x={ox} y={oy} c={GOLD} r={24} />
    <Lb x={ox - 30} y={oy + 50} s="Tokyo" size={28} c={GOLD} a="end" />
    {me > 0 && <g>{dr(`M${ox + 100},${oy} L${ox + 100},${oy - 150} L${ox + 200},${oy - 190} L${ox + 200},${oy}`, me, W(0.85), 2)}
      {Array.from({ length: 5 }, (_, i) => <line key={i} x1={ox + 116} x2={lerp(ox + 116, ox + 184, me)} y1={oy - 120 + i * 22} y2={oy - 128 + i * 22} stroke={W(0.3)} strokeWidth={1} />)}</g>}
    <g opacity={rp(t, b.rent - 0.3, 0.4)}><circle cx={mx} cy={my} r={8} fill="#fff" /><Lb x={mx} y={my - 22} s="me" size={28} c="#fff" /></g>
    <g opacity={rp(t, b.rent, 0.35)}><Pill x={ox + 150} y={oy - 260} s="rent" size={32} /></g>
    {t >= b.next && <Rings x={ox + 80} y={oy - 40} t={t} at={b.next} c={GOLD} R={220} n={2} />}
  </Svg>;
};

// ── p500 · DecayCurve callback (measured points to 200 ms); coral cursor slides to 500 ms on "half a second"; the 500-ms point (0.22, highlighted) lands on "two".
export const P500: React.FC<{ t: number; b: { half: number; same: number; two: number } }> = ({ t, b }) => {
  const x0 = 300, y0 = 790, w = 1320, h = 540; const up = t < b.same ? 4 : t < b.two ? lerp(4, 4.6, rp(t, b.same, b.two - b.same, EIO)) : lerp(4.6, 5, rp(t, b.two, 0.2));
  const cx = decayX(seq(t, 0, [[b.half, 500]], 0.9), x0, w); const Y = (v: number) => y0 - (v / 2.4) * h;
  return <Svg>
    <g opacity={0.9}><DecayCurve t={t} pts={SRC.decay} upto={up} x0={x0} y0={y0} w={w} h={h} hl={5} axisE={rp(t, 0, 0.7)} /></g>
    <g opacity={rp(t, 0.2, 0.4)}><path d={`M${cx},${y0 + 4} l-12,22 l24,0 Z`} fill={NEG} /><line x1={cx} x2={cx} y1={y0} y2={Y(2.3)} stroke={NEG} strokeOpacity={0.45} strokeWidth={1.4} strokeDasharray="2 7" /></g>
    {t >= b.two && <Rings x={decayX(500, x0, w)} y={Y(SRC.at500)} t={t} at={b.two} c={POS} R={220} n={3} />}
    <Fly t={t} at={b.two + 0.1} x0={decayX(500, x0, w)} y0={Y(SRC.at500)} x1={960} y1={140} d={0.55} />
    <g opacity={rp(t, b.two + 0.55, 0.3)}><Pill x={960} y={140} s={`${SRC.at500.toFixed(2)} bps`} size={48} /><Lb x={960} y={205} s={`at ${SRC.jumps} ms`} size={30} c={W(0.7)} /></g>
    <g opacity={0.5 * rp(t, b.half, 0.4)}><MsDial x={1740} y={290} r={56} t={t} v={SRC.jumps * rp(t, b.half, 0.9, EIO)} max={MAXMS} /><Lb x={1740} y={410} s="my delay" size={28} c={NEG} /></g>
  </Svg>;
};

const StepPairDim: React.FC<{ t: number }> = ({ t }) => <g opacity={0.3}><StepPair x={560} y={470} w={760} h={220} t={t} e={1} lag={120} labels={false} /></g>;
// ── fees · coral "fees paid: 0" pill on "fee", the "?" above.
export const Fees05: React.FC<{ t: number; b: { fee: number } }> = ({ t, b }) => <Svg>
  <StepPairDim t={t} />
  <MiniDecay x0={1380} y0={640} w={420} h={240} o={0.4} />
  <QMark t={t} at={0} x={960} y={420} size={300} fs={false} />
  <g opacity={rp(t, b.fee - 0.3, 0.35)}><Pill x={960} y={780} s="fees paid: 0" bg={NEG} size={38} /></g>
  {t >= b.fee && <Rings x={960} y={780} t={t} at={b.fee} c={NEG} R={240} n={2} />}
</Svg>;

/** persistent dimmed chip (top-left): test ring + "TEST n" + a mini mint window (the hero StepPair, as a glyph). */
export const ChipT: React.FC<{ t: number; n: number; c: string }> = ({ t, n, c }) => { const br = 0.5 + 0.5 * Math.sin(t * 1.8);
  return <Svg><g opacity={0.45}>
    <TickRing x={120} y={92} r={30} t={t} n={24} major={6} c={c} spin={12} />
    <Lb x={120} y={102} s={`${n}`} size={28} c={c} />
    <Lb x={168} y={102} s={`TEST ${n}`} size={28} c={W(0.8)} a="start" />
    <rect x={322} y={70} width={22} height={36} fill={POS} fillOpacity={0.15 + 0.2 * br} />
    <path d="M292,106 L322,106 L322,70 L380,70" fill="none" stroke={GOLD} strokeWidth={2} />
    <path d="M292,106 L344,106 L344,70 L380,70" fill="none" stroke="#fff" strokeWidth={1.6} strokeOpacity={0.8} />
  </g></Svg>; };

void display; void EZ;
