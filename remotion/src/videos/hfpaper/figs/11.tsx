// HFPAPER v1 · 11_mirror — native figures (filter-free). Printed numbers (SRC.spx / SRC.example): −0.44 (correlation) · +0.49% (S&P down days) · −0.19% (S&P up days)
// · 20% (the conversion discount, SRC.example.discount). TO SCALE: the two mirrored bars (+0.49 / −0.19, same px per %). The waves, the day lattice, the backtest line and the
// cash-ring drain are schematic geometry with NO values (no sourced series exists): neutral/dashed or unlabeled.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, path, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, Pulse, Link, arc, count, MINUS, Strike, display } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";

type P = readonly [number, number];
const X = SRC.spx;
const scaleAt = (x: number, y: number, s: number) => `translate(${x},${y}) scale(${s}) translate(${-x},${-y})`;
const f2 = (v: number, plus = "") => `${v < 0 ? MINUS : plus}${Math.abs(v).toFixed(2)}`;

/** straight arrow (dir 1 = down, −1 = up), centred at (x,y), half-length s. */
const Arrow: React.FC<{ x: number; y: number; dir: number; c: string; s?: number; w?: number; o?: number }> = ({ x, y, dir, c, s = 60, w = 5, o = 1 }) =>
  <path d={`M${x},${y - s * dir} L${x},${y + s * dir} M${x - s * 0.5},${y + s * 0.5 * dir} L${x},${y + s * dir} L${x + s * 0.5},${y + s * 0.5 * dir}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;

/** schematic sine wave between x0..x1 around baseline y (amplitude a, phase ph). No values: decoration only. */
const wave = (x0: number, x1: number, y: number, a: number, ph: number, k = 0.012, n = 90) =>
  path(Array.from({ length: n + 1 }, (_, i) => { const x = lerp(x0, x1, i / n); return [x, y + a * Math.sin(x * k + ph)] as P; }));

/** peach cash ring: track + remaining arc (drains from 1 to `left`), no value. */
export const CashRing: React.FC<{ t: number; x: number; y: number; r: number; left: number; e?: number }> = ({ t, x, y, r, left, e = 1 }) => {
  const k = c01(e); if (k <= 0) return null;
  return <g opacity={k} transform={scaleAt(x, y, 0.7 + 0.3 * k)}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.55)" stroke={W(0.22)} strokeWidth={10} />
    <path d={arc(x, y, r, 0, Math.max(0.002, left))} fill="none" stroke={C.peach} strokeWidth={10} strokeLinecap="round" />
    <path d={arc(x, y, r, 0, Math.max(0.002, left))} fill="none" stroke={C.peach} strokeOpacity={0.18} strokeWidth={26} />
    <circle cx={x} cy={y} r={r * 0.62 + 3 * Math.sin(t * 2.2)} fill="none" stroke={C.peach} strokeOpacity={0.35} strokeWidth={1.4} strokeDasharray="2 7" />
    <text x={x} y={y + r * 0.2} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={r * 0.62} fontWeight={300}>$</text>
  </g>;
};
/** discount gap: market price line (white) above the conversion line (gold), gap arrow + "20%". */
export const GapIcon: React.FC<{ t: number; x: number; y: number; w?: number; e?: number; snap?: number }> = ({ t, x, y, w = 220, e = 1, snap = 1 }) => {
  const k = c01(e); if (k <= 0) return null; const g = 90 * c01(snap); const y0 = y - 45, y1 = y0 + g;
  return <g opacity={k}>
    {dr(`M${x - w / 2},${y0} L${x + w / 2},${y0}`, k, "#fff", 3)}
    {dr(`M${x - w / 2},${y1} L${x + w / 2},${y1}`, k, GOLD, 3)}
    <path d={`M${x - w / 2 + 30},${y0 + 6} L${x - w / 2 + 30},${y1 - 6}`} stroke={GOLD} strokeWidth={2.4} />
    <path d={`M${x - w / 2 + 22},${y1 - 14} L${x - w / 2 + 30},${y1 - 4} L${x - w / 2 + 38},${y1 - 14}`} fill="none" stroke={GOLD} strokeWidth={2.4} />
    <circle cx={x + w / 2 - 20 + 6 * Math.sin(t * 2)} cy={y0} r={6} fill="#fff" />
    <text x={x + 20} y={y0 + g / 2 + 18} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={48} fontWeight={500} opacity={c01(snap * 2 - 1)}>{`${SRC.example.discount}%`}</text>
  </g>;
};
/** calendar grid (5×4) with one pulsing cell and a pin dropping on it at `pin`. */
export const CalPin: React.FC<{ t: number; x: number; y: number; e?: number; pin?: number; c?: string; cell?: number }> = ({ t, x, y, e = 1, pin = 0, c = LILAC, cell = 44 }) => {
  const k = c01(e); if (k <= 0) return null; const cols = 5, rows = 4, gp = 8; const Wd = cols * (cell + gp) - gp, Hd = rows * (cell + gp) - gp;
  const x0 = x - Wd / 2, y0 = y - Hd / 2 + 16; const hot = [3, 2]; const hx = x0 + hot[0] * (cell + gp) + cell / 2, hy = y0 + hot[1] * (cell + gp) + cell / 2; const p = c01(pin);
  return <g opacity={k}>
    <rect x={x0 - 14} y={y0 - 44} width={Wd + 28} height={Hd + 58} rx={12} fill="rgba(4,9,13,0.55)" stroke={c} strokeWidth={2.4} />
    <line x1={x0 - 14} x2={x0 + Wd + 14} y1={y0 - 12} y2={y0 - 12} stroke={c} strokeWidth={2} />
    {Array.from({ length: cols * rows }, (_, i) => { const cx = i % cols, cy = Math.floor(i / cols); const on = cx === hot[0] && cy === hot[1];
      return <rect key={i} x={x0 + cx * (cell + gp)} y={y0 + cy * (cell + gp)} width={cell} height={cell} rx={5} fill={on ? c : "none"} fillOpacity={on ? 0.25 + 0.25 * Math.sin(t * 4) : 0}
        stroke={on ? c : W(0.3)} strokeWidth={on ? 2.4 : 1.2} opacity={c01(k * 20 - i * 0.6)} />; })}
    {p > 0 && <g transform={`translate(${hx},${hy - 70 * (1 - p)})`} opacity={p}>
      <path d="M0,0 L-14,-30 A16,16 0 1 1 14,-30 Z" fill="#fff" /><circle cx={0} cy={-36} r={6} fill="#0A0A0A" /></g>}
    {p >= 1 && <circle cx={hx} cy={hy} r={cell * 0.6 + 14 * ((t * 0.8) % 1)} fill="none" stroke="#fff" strokeOpacity={0.5 * (1 - ((t * 0.8) % 1))} strokeWidth={1.6} />}
  </g>;
};

// ── q → corr · "Is it dead?": a pulse line flatlines (coral) on "dead?", a lens sweeps a neutral lattice of trading days on "look"/"days",
//   the line kicks back to life with a mint beat on "money".  b = [dead, look, days, money]
export const M1Pulse: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [dead, look, days, money] = b; const y = 250; const X0 = 180, X1 = 1740;
  const beat = (x0: number, h: number) => [[x0, y], [x0 + 20, y - h * 0.3], [x0 + 40, y + h * 0.25], [x0 + 60, y - h], [x0 + 80, y + h * 0.55], [x0 + 100, y]] as P[];
  const pts: P[] = [[X0, y], ...beat(300, 110), [560, y], ...beat(620, 90), [880, y], [1480, y]];
  const live: P[] = [[1480, y], ...beat(1500, 150), [1740, y]];
  const dE = rp(t, 0, 0.8, EIO); const flat = rp(t, dead, 0.3); const alive = rp(t, money - 0.05, 0.35, EIO);
  const cols = 22, rows = 4; const gx = 1360 / (cols - 1), lx = lerp(260, 1660, ((t - look) * 0.55) % 1); const lensE = rp(t, look, 0.4);
  return <Svg>
    <Glow d={path(pts.slice(0, 15))} c={POS} sw={2.6} e={dE} />
    <path d={`M880,${y} L1480,${y}`} fill="none" stroke={NEG} strokeWidth={3} pathLength={1} strokeDasharray={`${flat} 1`} />
    <path d={`M880,${y} L1480,${y}`} fill="none" stroke={NEG} strokeOpacity={0.15} strokeWidth={14} pathLength={1} strokeDasharray={`${flat} 1`} />
    {alive > 0 && <Glow d={path(live)} c={POS} sw={3.4} e={alive} />}
    {t >= money && <Rings x={1560} y={y - 60} t={t} at={money} c={POS} R={220} n={3} />}
    <Pop x={1180} y={130} t={t} at={dead}><Pill x={1180} y={130 + drift(t, 0, 3)} s="dead?" bg={NEG} size={40} /></Pop>
    <Pop x={1600} y={130} t={t} at={money}><Pill x={1600} y={130 + drift(t, 1, 3)} s="made money" bg={POS} size={36} /></Pop>
    {/* neutral lattice of trading days (no colouring = no invented split) */}
    {Array.from({ length: cols * rows }, (_, i) => { const cx = 280 + (i % cols) * gx, cy = 470 + Math.floor(i / cols) * 92; const e = rp(t, days - 0.1 + (i % cols) * 0.02 + Math.floor(i / cols) * 0.05, 0.3);
      const near = lensE > 0 ? c01(1 - Math.abs(cx - lx) / 120) * lensE : 0;
      return e > 0 ? <circle key={i} cx={cx} cy={cy} r={(9 + 6 * near) * e} fill={near > 0.3 ? "#fff" : "none"} fillOpacity={0.5 * near} stroke={W(0.45 + 0.5 * near)} strokeWidth={1.6} opacity={0.6 + 0.4 * Math.sin(t * 2 + i * 0.7) * 0.5} /> : null; })}
    {lensE > 0 && <g opacity={lensE} transform={`translate(${lx},${610 + drift(t, 2, 6)})`}>
      <circle r={110} fill="none" stroke="#fff" strokeWidth={3} /><circle r={124} fill="none" stroke="#fff" strokeOpacity={0.15} strokeWidth={10} />
      <line x1={78} y1={78} x2={150} y2={150} stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>}
    <Lb x={960} y={860} s="trading days" size={30} c={W(0.75)} o={rp(t, days, 0.4)} />
    <TickRing x={1560} y={y} r={150} t={t} n={60} major={5} c={W(0.2)} e={rp(t, 0.2, 0.8)} />
  </Svg>;
};

// ── corr → down · correlation dial −1…+1: needle sits at 0, then on k044 ROLLS 0.8 s to −0.44 (coral wedge sweeps), lands (impact_soft rings) and holds;
//   schematic TEAL "S&P 500" wave left, mint "strategy" wave right snaps into antiphase on landing.  b = [correlation, sp, k044]
export const M2Corr: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [corr, sp, k] = b; const cx = 960, cy = 560, R = 300; const land = k + 0.8;
  const v = t < k ? 0.03 * Math.sin(t * 5) : count(t, k, 0.8, X.corr, 0); const th = (u: number) => Math.PI + ((u + 1) / 2) * Math.PI;
  const P = (u: number, r: number) => [cx + Math.cos(th(u)) * r, cy + Math.sin(th(u)) * r] as const; const dE = rp(t, 0, 0.7, EIO);
  const wedge = () => { const [ax, ay] = P(0, R - 30), [bx, by] = P(v, R - 30); return `M${cx},${cy} L${ax},${ay} A${R - 30},${R - 30} 0 0 0 ${bx},${by} Z`; };
  const anti = rp(t, land - 0.2, 0.5, EIO); const phT = t * 2.2, phM = phT + lerp(1.1, Math.PI, anti);
  const [nx, ny] = P(v, R - 20);
  return <Svg>
    <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`} fill="none" stroke={W(0.55)} strokeWidth={2} pathLength={1} strokeDasharray={`${dE} 1`} />
    {Array.from({ length: 21 }, (_, i) => { const u = -1 + i * 0.1; const [x1, y1] = P(u, R), [x2, y2] = P(u, R + (i % 5 === 0 ? 26 : 12)); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(0.6)} strokeWidth={i % 5 === 0 ? 2.4 : 1.2} opacity={c01(dE * 21 - i)} />; })}
    {[-1, 0, 1].map((u) => { const [x, y] = P(u, R + 60); return <Lb key={u} x={x} y={y + 10} s={u < 0 ? `${MINUS}1` : u > 0 ? "+1" : "0"} size={30} c={W(0.75)} o={dE} />; })}
    {t >= k && <path d={wedge()} fill={NEG} fillOpacity={0.16} stroke={NEG} strokeWidth={2} />}
    <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#fff" strokeOpacity={0.15} strokeWidth={14} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={12} fill="#fff" />
    <TickRing x={cx} y={cy} r={R + 110} t={t} n={120} major={10} c={W(0.14)} spin={2} e={rp(t, 0.2, 1)} />
    <g transform={scaleAt(cx, 720, t >= land ? 0.9 + 0.1 * slam(t, land) : 1)}><Big x={cx} y={770} s={f2(t < k ? 0 : v)} size={150} c="#fff" o={rp(t, k - 0.3, 0.3)} /></g>
    {t >= land && <><Rings x={cx} y={700} t={t} at={land} c="#fff" R={320} n={3} /><Halo x={nx} y={ny} t={t} at={land} c={NEG} r0={20} R={90} /></>}
    <Pop x={cx} y={130} t={t} at={corr}><Pill x={cx} y={130 + drift(t, 0, 3)} s="correlation" size={40} /></Pop>
    {/* schematic waves (no values) */}
    <g opacity={rp(t, sp - 0.1, 0.5)}>
      <path d={wave(110, 520, 360, 60, phT)} fill="none" stroke={TEAL} strokeWidth={3} />
      <path d={wave(110, 520, 360, 60, phT)} fill="none" stroke={TEAL} strokeOpacity={0.15} strokeWidth={12} />
      <Lb x={315} y={500} s="S&P 500" size={34} c={TEAL} />
    </g>
    <g opacity={rp(t, sp + 0.3, 0.5)}>
      <path d={wave(1400, 1810, 360, 60, phM - 1400 * 0.012 + 110 * 0.012)} fill="none" stroke={POS} strokeWidth={3} />
      <path d={wave(1400, 1810, 360, 60, phM - 1400 * 0.012 + 110 * 0.012)} fill="none" stroke={POS} strokeOpacity={0.15} strokeWidth={12} />
      <Lb x={1605} y={500} s="strategy" size={34} c={POS} />
    </g>
    <Link x1={540} y1={360} x2={cx - R - 40} y2={cy - 40} t={t} at={sp} d={0.5} c={TEAL} o={0.6} />
    <Link x1={1380} y1={360} x2={cx + R + 40} y2={cy - 40} t={t} at={sp + 0.3} d={0.5} c={POS} o={0.6} />
  </Svg>;
};

// ── down → mirror · mirrored bars TO SCALE about one axis: S&P-down days (TEAL ↓) → strategy +0.49% (mint, pill_up on k049); S&P-up days (TEAL ↑) → −0.19% (coral, pill_down on k019).
//   b = [fell, k049, strategy, percent, up, rose, k019]
const PX = 560; // px per 1 %
export const M3Bars: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fell, k49, strat, perc, up, rose, k19] = b; const ay = 480, Lx = 620, Rx = 1300, bw = 170;
  const v1 = count(t, k49, 0.5, X.onDown, X.onDown * 0.3), v2 = count(t, k19, 0.5, X.onUp, X.onUp * 0.3); const h1 = (t >= k49 ? v1 : 0) * PX, h2 = Math.abs(t >= k19 ? v2 : 0) * PX;
  const dL = rp(t, 0, 0.4), dR = rp(t, up - 0.1, 0.4);
  return <Svg>
    <line x1={lerp(960, 300, rp(t, 0, 0.6, EIO))} x2={lerp(960, 1620, rp(t, 0, 0.6, EIO))} y1={ay} y2={ay} stroke={W(0.6)} strokeWidth={2} />
    <Lb x={1660} y={ay + 10} s="0" size={30} c={W(0.6)} a="start" />
    {/* left · S&P fell */}
    <g opacity={dL}>
      <Arrow x={Lx} y={640 + 8 * Math.sin(t * 3)} dir={1} c={TEAL} s={60} />
      <g transform={scaleAt(Lx, 640, t >= fell ? 0.9 + 0.1 * slam(t, fell) : 1)}><circle cx={Lx} cy={640} r={92} fill="none" stroke={TEAL} strokeWidth={2} strokeDasharray="3 7" transform={`rotate(${t * 20} ${Lx} 640)`} /></g>
      <Lb x={Lx} y={790} s="S&P down days" size={32} c={TEAL} />
    </g>
    {t >= k49 && <g>
      <rect x={Lx - bw / 2} y={ay - h1} width={bw} height={Math.max(1, h1)} rx={6} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={2.6} />
      <rect x={Lx - bw / 2 + 10} y={ay - h1} width={bw - 20} height={3} fill={POS} opacity={0.5 + 0.5 * Math.sin(t * 4)} />
      <g transform={scaleAt(Lx, ay - h1 - 60, t >= k49 + 0.5 ? 0.92 + 0.08 * slam(t, k49 + 0.5) : 1)}><Big x={Lx} y={ay - h1 - 36} s={`${f2(v1, "+")}%`} size={130} c={POS} /></g>
    </g>}
    {t >= k49 && <><Rings x={Lx} y={ay} t={t} at={k49} c={POS} R={300} n={3} /><Halo x={Lx} y={ay} t={t} at={k49} c={POS} r0={20} R={140} /><Rings x={Lx} y={ay - h1} t={t} at={k49 + 0.5} c={POS} R={200} n={2} /></>}
    <Pop x={Lx - bw / 2 - 30} y={ay - 120} t={t} at={strat}><Lb x={Lx - bw / 2 - 30} y={ay - 120} s="strategy" size={32} c={POS} a="end" /></Pop>
    {t >= perc && t < perc + 1.2 && <Halo x={Lx} y={ay - h1 / 2} t={t} at={perc} c={POS} r0={60} R={140} />}
    {/* right · S&P rose */}
    <g opacity={dR}>
      <Arrow x={Rx} y={320 + 8 * Math.sin(t * 3 + 1)} dir={-1} c={TEAL} s={60} />
      <g transform={scaleAt(Rx, 320, t >= rose ? 0.9 + 0.1 * slam(t, rose) : 1)}><circle cx={Rx} cy={320} r={92} fill="none" stroke={TEAL} strokeWidth={2} strokeDasharray="3 7" transform={`rotate(${-t * 20} ${Rx} 320)`} /></g>
      <Lb x={Rx} y={190} s="S&P up days" size={32} c={TEAL} />
    </g>
    {t >= k19 && <g>
      <rect x={Rx - bw / 2} y={ay} width={bw} height={Math.max(1, h2)} rx={6} fill={NEG} fillOpacity={0.18} stroke={NEG} strokeWidth={2.6} />
      <rect x={Rx - bw / 2 + 10} y={ay + h2 - 3} width={bw - 20} height={3} fill={NEG} opacity={0.5 + 0.5 * Math.sin(t * 4 + 1)} />
      <g transform={scaleAt(Rx, ay + h2 + 80, t >= k19 + 0.5 ? 0.92 + 0.08 * slam(t, k19 + 0.5) : 1)}><Big x={Rx} y={ay + h2 + 130} s={`${f2(v2)}%`} size={120} c={NEG} /></g>
    </g>}
    {t >= k19 && <><Rings x={Rx} y={ay} t={t} at={k19} c={NEG} R={300} n={3} /><Halo x={Rx} y={ay} t={t} at={k19} c={NEG} r0={20} R={140} /><Rings x={Rx} y={ay + h2} t={t} at={k19 + 0.5} c={NEG} R={200} n={2} /></>}
    {/* persistent: the correlation pill + the mirror axis hint */}
    <Pill x={1700} y={100} s={`corr ${f2(X.corr)}`} size={32} o={rp(t, 0.2)} />
    <line x1={960} x2={960} y1={lerp(ay, 150, rp(t, k19 + 0.8, 0.6))} y2={lerp(ay, 820, rp(t, k19 + 0.8, 0.6))} stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="4 8" />
    <Pulse x={960} y={ay} t={t} at={0.2} c={W(0.3)} R={260} n={2} />
  </Svg>;
};

// ── mirror → why · "It's a mirror": the axis flashes, a schematic TEAL market wave above reflects as a mint wave below (no values); "earns" lights the mint crest
//   under the TEAL trough, "hurts" flashes the trough coral. Side pills keep +0.49% / −0.19%.  b = [mirror, mirror2, earns, hurts]
export const M4Mirror: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mw, m2, earns, hurts] = b; const ay = 470, X0 = 200, X1 = 1560; const ph = Math.min(t, earns) * 1.1 + Math.max(0, t - earns) * 0.15; const k = 0.009;
  const dT = rp(t, 0, 0.8, EIO), dM = rp(t, mw - 0.1, 0.9, EIO);
  const tY = (x: number) => ay - 190 + 100 * Math.sin(x * k + ph), mY = (x: number) => 2 * ay - tY(x);
  const tr = (() => { const s = ((Math.PI / 2 - ph) % (Math.PI * 2) + Math.PI * 4) % (Math.PI * 2); let x = s / k; while (x < X0 + 120) x += (Math.PI * 2) / k; return Math.min(x, X1 - 60); })();
  const sweep = X0 + ((t * 260) % (X1 - X0));
  return <Svg>
    <line x1={X0 - 40} x2={X1 + 40} y1={ay} y2={ay} stroke="#fff" strokeWidth={2.4} />
    {t >= mw && <><line x1={X0 - 40} x2={X1 + 40} y1={ay} y2={ay} stroke="#fff" strokeOpacity={0.4 * (1 - rp(t, mw, 0.8))} strokeWidth={16} /><Rings x={880} y={ay} t={t} at={mw} c="#fff" R={420} n={3} /></>}
    <Glow d={path(Array.from({ length: 121 }, (_, i) => { const x = lerp(X0, X1, i / 120); return [x, tY(x)] as P; }))} c={TEAL} sw={3} e={dT} />
    <Glow d={path(Array.from({ length: 121 }, (_, i) => { const x = lerp(X0, X1, i / 120); return [x, mY(x)] as P; }))} c={POS} sw={3} e={dM} />
    {dM > 0.95 && <g><line x1={sweep} x2={sweep} y1={tY(sweep)} y2={mY(sweep)} stroke={W(0.4)} strokeDasharray="3 6" strokeWidth={1.6} />
      <circle cx={sweep} cy={tY(sweep)} r={9} fill={TEAL} /><circle cx={sweep} cy={mY(sweep)} r={9} fill={POS} /></g>}
    {t >= earns && <g opacity={rp(t, earns, 0.3)}><circle cx={tr} cy={mY(tr)} r={22 + 4 * Math.sin(t * 5)} fill="none" stroke={POS} strokeWidth={3} /><Halo x={tr} y={mY(tr)} t={t} at={earns} c={POS} r0={20} R={110} /></g>}
    {t >= hurts && <g opacity={rp(t, hurts, 0.3)}><circle cx={tr} cy={tY(tr)} r={22 + 4 * Math.sin(t * 5 + 1)} fill="none" stroke={NEG} strokeWidth={3} /><Halo x={tr} y={tY(tr)} t={t} at={hurts} c={NEG} r0={20} R={110} /></g>}
    <Lb x={X0 - 50} y={ay - 190} s="S&P 500" size={32} c={TEAL} a="end" o={dT} />
    <Lb x={X0 - 50} y={ay + 200} s="strategy" size={32} c={POS} a="end" o={dM} />
    <Pop x={880} y={120} t={t} at={mw + 0.3}><Pill x={880} y={120 + drift(t, 0, 3)} s="mirror" size={44} /></Pop>
    <Pop x={tr} y={mY(tr) + 80} t={t} at={earns}><Pill x={tr} y={mY(tr) + 80} s="earns" bg={POS} size={32} /></Pop>
    <Pop x={tr} y={tY(tr) - 80} t={t} at={hurts}><Pill x={tr} y={tY(tr) - 80} s="hurts" bg={NEG} size={32} /></Pop>
    {/* the two values from the bars, parked at the side */}
    <Pop x={1760} y={300} t={t} at={0.1}><Big x={1760} y={330} s={`${f2(X.onDown, "+")}%`} size={64} c={POS} /><Lb x={1760} y={380} s="S&P down" size={28} c={TEAL} /></Pop>
    <Pop x={1760} y={620} t={t} at={0.25}><Big x={1760} y={650} s={`${f2(X.onUp)}%`} size={64} c={NEG} /><Lb x={1760} y={700} s="S&P up" size={28} c={TEAL} /></Pop>
    <line x1={1760} x2={1760} y1={410} y2={580} stroke={W(0.3)} strokeDasharray="3 7" />
    {t >= m2 && t < m2 + 1 && <Pulse x={tr} y={mY(tr)} t={t} at={m2} c={POS} R={160} n={2} />}
  </Svg>;
};

// ── why → joke · it has a reason: hub "reason" + three dashed slots fill on r1 (peach cash ring, drains on "cash"), r2 (gold discount gap snaps open on "discount", 20%),
//   r3 (lilac calendar, pin drops on "day", rings on "market").  b = [reason, r1, cash, r2, discount, r3, day, market]
export const M5Reasons: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [reason, r1, cash, r2, disc, r3, day, mkt] = b; const xs = [420, 960, 1500], sy = 520, hx = 960, hy = 160;
  const on = [r1, r2, r3]; const left = lerp(0.7, 0.08, rp(t, cash - 0.2, 1.2, EIO));
  return <Svg>
    <TickRing x={hx} y={hy} r={70} t={t} n={48} major={4} c={W(0.4)} spin={10} e={rp(t, 0, 0.6)} />
    <circle cx={hx} cy={hy} r={16 + 3 * Math.sin(t * 3)} fill="#fff" opacity={rp(t, 0.05)} />
    <Pop x={hx + 260} y={hy} t={t} at={reason}><Pill x={hx + 260} y={hy + drift(t, 0, 3)} s="a reason" size={40} /></Pop>
    {xs.map((x, i) => { const f = rp(t, on[i] - 0.05, 0.4);
      return <g key={i}>
        <Link x1={hx} y1={hy + 80} x2={x} y2={sy - 175} t={t} at={0.15 + i * 0.12} d={0.5} c={f > 0 ? [C.peach, GOLD, LILAC][i] : W(0.4)} bend={i === 1 ? 0 : (i - 1) * -0.12} />
        <circle cx={x} cy={sy} r={160} fill="none" stroke={f > 0 ? [C.peach, GOLD, LILAC][i] : W(0.35)} strokeWidth={f > 0 ? 2.4 : 1.4} strokeDasharray={f > 0 ? undefined : "4 9"} opacity={rp(t, 0.1 + i * 0.1, 0.4)} transform={`rotate(${t * (i % 2 ? -6 : 6)} ${x} ${sy})`} />
        <text x={x} y={sy + 22} textAnchor="middle" fill={W(0.35)} fontFamily={display} fontSize={64} fontWeight={300} opacity={1 - f}>{i + 1}</text>
        {t >= on[i] && <Rings x={x} y={sy} t={t} at={on[i]} c={[C.peach, GOLD, LILAC][i]} R={230} n={2} />}
      </g>; })}
    <CashRing t={t} x={xs[0]} y={sy} r={100} left={left} e={back01(t, r1)} />
    <Lb x={xs[0]} y={sy + 230} s="out of cash" size={34} c={C.peach} o={rp(t, r1 + 0.2)} />
    <GapIcon t={t} x={xs[1]} y={sy} e={back01(t, r2)} snap={rp(t, disc - 0.2, 0.4, EIO)} />
    <Lb x={xs[1]} y={sy + 230} s="discount" size={34} c={GOLD} o={rp(t, r2 + 0.2)} />
    <CalPin t={t} x={xs[2]} y={sy} e={back01(t, r3)} pin={rp(t, day - 0.1, 0.35, EIO)} />
    <Lb x={xs[2]} y={sy + 230} s="known day" size={34} c={LILAC} o={rp(t, r3 + 0.2)} />
    {t >= mkt && <><Rings x={xs[2]} y={sy} t={t} at={mkt} c="#fff" R={260} n={2} /><Halo x={xs[2]} y={sy} t={t} at={mkt} c={LILAC} r0={160} R={80} /></>}
    {t >= cash && t < cash + 1.2 && <Halo x={xs[0]} y={sy} t={t} at={cash} c={C.peach} r0={100} R={100} />}
  </Svg>;
};
const back01 = (t: number, at: number) => { const e = c01((t - at) / 0.45); if (e <= 0) return 0; const u = e - 1; return 1 + 2.70158 * u * u * u + 1.70158 * u * u; };

// ── joke → end · "Most strategies have a backtest" (a framed DASHED neutral line, gold pill) / "This one has a motive": on joke2 the three reason icons fly into one
//   mint ring (impact_soft), "motive" slams on the word.  b = [backtest, joke2, motive]
export const M6Motive: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bt, j2, mot] = b; const fx = 200, fy = 230, fw = 640, fh = 380; const dim = 1 - 0.55 * rp(t, j2, 0.4);
  const line = Array.from({ length: 50 }, (_, i) => [fx + 40 + i * ((fw - 80) / 49), fy + fh - 60 - i * 5 - 26 * Math.sin(i * 0.9)] as P);
  const MX = 1380, MY = 420; const fly = rp(t, j2 - 0.45, 0.45, EIO); const src: P[] = [[1120, 780], [1380, 820], [1640, 780]];
  return <Svg>
    <g opacity={dim * rp(t, 0, 0.4)}>
      <rect x={fx} y={fy} width={fw} height={fh} rx={18} fill="rgba(4,9,13,0.5)" stroke={W(0.5)} strokeWidth={2} />
      <path d={path(line.slice(0, Math.max(2, Math.round(line.length * rp(t, 0.1, 1.2, EIO)))))} fill="none" stroke={W(0.6)} strokeWidth={2.5} strokeDasharray="8 8" />
      <line x1={fx + 40} x2={fx + fw - 40} y1={fy + fh - 40} y2={fy + fh - 40} stroke={W(0.25)} />
      <Pop x={fx + fw / 2} y={fy + fh + 70} t={t} at={bt}><Pill x={fx + fw / 2} y={fy + fh + 70} s="backtest" bg={GOLD} size={38} /></Pop>
      <Lb x={fx + fw / 2} y={fy - 30} s="most strategies" size={30} c={W(0.7)} />
    </g>
    {t >= j2 && <Strike x={fx + fw / 2} y={fy + fh / 2} w={fw - 80} t={t} at={j2 + 0.1} c={W(0.5)} />}
    {/* three reason icons → one ring */}
    {[0, 1, 2].map((i) => { const [sx, sy] = src[i]; const e = rp(t, 0.2 + i * 0.15, 0.4); const x = lerp(sx, MX + [-70, 0, 70][i], fly), y = lerp(sy, MY + [40, -60, 40][i], fly);
      const s = lerp(1, 0.55, fly) * (1 - 0.6 * rp(t, j2, 0.3));
      return <g key={i} opacity={e * (1 - rp(t, j2 + 0.1, 0.3))} transform={scaleAt(x, y, s)}>
        {i === 0 && <CashRing t={t} x={x} y={y} r={56} left={0.1} />}
        {i === 1 && <GapIcon t={t} x={x} y={y + 20} w={130} />}
        {i === 2 && <CalPin t={t} x={x} y={y} cell={22} pin={1} />}
      </g>; })}
    <g opacity={rp(t, j2 - 0.05, 0.2)} transform={scaleAt(MX, MY, t >= j2 ? 0.9 + 0.1 * slam(t, j2) : 1)}>
      <circle cx={MX} cy={MY} r={190} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={3.4} />
      <circle cx={MX} cy={MY} r={210 + 5 * Math.sin(t * 2.4)} fill="none" stroke={POS} strokeOpacity={0.3} strokeWidth={1.4} strokeDasharray="2 7" />
      {[0, 1, 2].map((i) => { const a = t * 0.8 + (i * Math.PI * 2) / 3; return <circle key={i} cx={MX + Math.cos(a) * 190} cy={MY + Math.sin(a) * 190} r={10} fill={[C.peach, GOLD, LILAC][i]} />; })}
      <path d={`M${MX - 60},${MY} L${MX + 60},${MY} M${MX + 30},${MY - 30} L${MX + 60},${MY} L${MX + 30},${MY + 30}`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {t >= j2 && <><Rings x={MX} y={MY} t={t} at={j2} c={POS} R={360} n={3} /><Rays x={MX} y={MY} t={t} at={j2} c={POS} n={18} r0={200} r1={160} /></>}
    <Pop x={MX} y={720} t={t} at={mot - 0.05}><Pill x={MX} y={720 + drift(t, 0, 3)} s="a motive" bg={POS} size={50} /></Pop>
    <Lb x={1080} y={MY + 12} s="vs" size={34} c={W(0.5)} o={rp(t, j2)} />
  </Svg>;
};

// ── end → act end · "So what's the fund's real secret?": a vault of rings slams in on the riser end, the keyhole glows on "secret" + the small "?"; "simpler":
//   the rings collapse into one.  b = [fund, secret, end2, simpler]
export const M7Secret: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fund, secret, end2, simpler] = b; const cx = 860, cy = 450; const col = rp(t, end2, 0.8, EIO); const glow = rp(t, secret - 0.1, 0.4);
  return <Svg>
    {[0, 1, 2, 3, 4].map((k) => { const r = lerp(120 + k * 60, 220, col); const e = rp(t, 0.05 + k * 0.06, 0.35);
      return <circle key={k} cx={cx} cy={cy} r={r * (0.85 + 0.15 * e)} fill="none" stroke={k === 0 ? GOLD : W(0.3 + 0.08 * k)} strokeWidth={k === 0 ? 3 : 1.6} strokeDasharray={k % 2 ? "3 9" : undefined}
        opacity={e * (k === 0 ? 1 : 1 - 0.85 * col)} transform={`rotate(${t * (k % 2 ? 12 : -9)} ${cx} ${cy})`} />; })}
    <TickRing x={cx} y={cy} r={400} t={t} n={120} major={10} c={W(0.16)} spin={3} e={rp(t, 0.1, 0.9)} />
    {t >= 0.05 && t < 1.2 && <Rings x={cx} y={cy} t={t} at={0.05} c={GOLD} R={420} n={3} />}
    <g transform={scaleAt(cx, cy, 1 + 0.15 * glow * (1 + 0.1 * Math.sin(t * 5)))}>
      <circle cx={cx} cy={cy - 24} r={30} fill={glow > 0 ? C.peach : "none"} fillOpacity={0.85 * glow} stroke={glow > 0 ? C.peach : "#fff"} strokeWidth={3} />
      <path d={`M${cx - 18},${cy} L${cx - 30},${cy + 70} L${cx + 30},${cy + 70} L${cx + 18},${cy} Z`} fill={glow > 0 ? C.peach : "none"} fillOpacity={0.85 * glow} stroke={glow > 0 ? C.peach : "#fff"} strokeWidth={3} strokeLinejoin="round" />
    </g>
    {t >= secret && <Halo x={cx} y={cy} t={t} at={secret} c={C.peach} r0={80} R={160} />}
    <Pop x={cx} y={130} t={t} at={fund}><Pill x={cx} y={130 + drift(t, 0, 3)} s="the fund" bg={GOLD} size={40} /></Pop>
    <Pop x={cx} y={790} t={t} at={simpler}><Pill x={cx} y={790 + drift(t, 1, 3)} s="simpler" size={44} /></Pop>
    {t >= end2 && <Pulse x={cx} y={cy} t={t} at={end2} c={W(0.5)} R={300} n={2} />}
    {t >= secret - 0.1 && <QMark t={t} x={1500} y={430} size={200} at={secret - 0.1} fs={false} />}
  </Svg>;
};
