// BN v1 · 08_day — Test 4, the day-trading version. A 24-hour New York clock ring owns the act: flat 4:30 → 6:00 pm (a 90-min coral gap),
// the 5 pm swap tick, swap fees eating 11 year-arcs, the co-founder vesica, flat 90 min vs hold 22.5 h, futures (no swap), 10/10 worse,
// 33.5% → 16.1% arcs + a −50% underwater trough, Bitcoin fills 1,358 vs 67 (dense vs sparse lattice), the wrong 90 minutes lit gold,
// break-even crossing at ≈ 17%/yr, broker vs strategy.
// Price paths, curve shapes and dot layouts are ILLUSTRATIVE; printed numbers = SRC / narration only.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, dr, count, fm, TickRing, Pulse, Monogram, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { SRC } from "../data";

const TAU = Math.PI * 2;
/** 24-h clock: midnight at the top, clockwise. */
export const ha = (h: number) => (h / 24) * TAU - Math.PI / 2;
export const cpt = (x: number, y: number, r: number, h: number) => [x + Math.cos(ha(h)) * r, y + Math.sin(ha(h)) * r] as const;
export const arc24 = (x: number, y: number, r: number, h0: number, h1: number) => { const n = Math.max(2, Math.ceil(Math.abs(h1 - h0) * 8)); return path(Array.from({ length: n + 1 }, (_, i) => cpt(x, y, r, lerp(h0, h1, i / n)))); };

/** The 24-hour ring: 96 quarter-hour ticks (hour ticks longer), 4 cardinal labels, optional hand (hour value, can exceed 24). */
export const Clock24: React.FC<{ x: number; y: number; r: number; t: number; e?: number; o?: number; hand?: number; handC?: string; labels?: boolean }> = ({ x, y, r, t, e = 1, o = 1, hand, handC = "#fff", labels = true }) => {
  const k = Math.round(96 * c01(e));
  const lab: [number, string][] = [[0, "midnight"], [6, "6 am"], [12, "noon"], [18, "6 pm"]];
  return <g opacity={o}>
    <TickRing x={x} y={y} r={r + 34} t={t} n={144} major={12} o={0.22 * e} spin={1.5} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={W(0.55)} strokeWidth={1.6} pathLength={1} strokeDasharray={`${c01(e)} 1`} />
    {Array.from({ length: k }, (_, i) => { const h = i / 4; const big = i % 4 === 0; const [x1, y1] = cpt(x, y, r - (big ? 18 : 8), h); const [x2, y2] = cpt(x, y, r, h);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W(big ? 0.8 : 0.35)} strokeWidth={big ? 1.8 : 1} />; })}
    {labels && lab.map(([h, s]) => { const [lx, ly] = cpt(x, y, r - 52, h); return <Lb key={s} x={lx} y={ly + 9} s={s} size={26} o={0.75 * c01(e * 2 - 1)} />; })}
    {hand !== undefined && (() => { const [hx, hy] = cpt(x, y, r - 30, hand); return <g><line x1={x} y1={y} x2={hx} y2={hy} stroke={handC} strokeWidth={2.6} strokeLinecap="round" /><circle cx={hx} cy={hy} r={6} fill={handC} /><circle cx={x} cy={y} r={7} fill="none" stroke={handC} strokeWidth={2} /></g>; })()}
  </g>;
};
/** A marker tick across the ring at hour h. */
const Mark = ({ x, y, r, h, c, o = 1 }: { x: number; y: number; r: number; h: number; c: string; o?: number }) => { const [a, b] = cpt(x, y, r - 30, h); const [p, q] = cpt(x, y, r + 30, h);
  return <g opacity={o}><line x1={a} y1={b} x2={p} y2={q} stroke={c} strokeWidth={3} strokeLinecap="round" /><circle cx={(a + p) / 2} cy={(b + q) / 2} r={7} fill={c} /></g>; };
const Strike = ({ x, y, w, e, c = NEG }: { x: number; y: number; w: number; e: number; c?: string }) => e > 0 ? <line x1={x - w / 2} y1={y + 6} x2={x - w / 2 + w * e} y2={y - 6} stroke={c} strokeWidth={4} strokeLinecap="round" /> : null;
const Check = ({ x, y, e, c = POS }: { x: number; y: number; e: number; c?: string }) => e > 0 ? <g transform={`translate(${x},${y}) scale(${e})`}><circle r={24} fill={c} /><path d="M-10,1 L-3,9 L11,-8" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g> : null;
const pillW = (s: string, sz: number) => s.length * sz * 0.56 + sz * 1.5;

// ───────── close / back / why · the NY clock: hand sweeps to 4:30 pm (coral close mark) → 6:00 pm (mint buy-back mark), the 90-min gap draws; "price > stop"; "?"
// b = [close, 4:30, New York, six, stop, why]
export const DayClock: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [c0, f430, ny, six, stop, why] = b; const x = 900, y = 480, r = 300;
  const a1 = rp(t, c0, Math.max(0.5, f430 - c0), EIO), a2 = rp(t, six - 0.5, 0.5, EIO); const hand = lerp(13, 16.5, a1) + 1.5 * a2;
  const m1 = rp(t, f430, 0.4), m2 = rp(t, six, 0.4); const g = rp(t, six, 0.9);
  const [p1x, p1y] = cpt(x, y, r + 92, 16.5), [p2x, p2y] = cpt(x, y, r + 92, 18.2);
  return <Svg>
    <Clock24 x={x} y={y} r={r} t={t} e={rp(t, 0, 0.9)} hand={hand} handC={a2 > 0.5 ? POS : "#fff"} />
    {g > 0 && <Glow d={arc24(x, y, r, 16.5, 18)} c={NEG} sw={3} e={g} />}
    {m1 > 0 && <Mark x={x} y={y} r={r} h={16.5} c={NEG} o={m1} />}
    {m2 > 0 && <Mark x={x} y={y} r={r} h={18} c={POS} o={m2} />}
    <Pill x={p1x - 30} y={p1y + 20} s="4:30 pm · sell" bg={NEG} size={28} o={m1} />
    <Pill x={p2x - 40} y={p2y - 30} s="6:00 pm · buy" bg={POS} size={28} o={m2} />
    <Big x={x} y={y + 150} s={a2 > 0.5 ? "6:00" : "4:30"} size={96} c={a2 > 0.5 ? POS : NEG} o={m1} />
    <Pill x={x} y={y - 150} s="New York" size={28} o={rp(t, ny, 0.4)} />
    <g opacity={rp(t, stop, 0.4)}><Pill x={1530} y={480} s="price > stop" bg={POS} size={32} /><Check x={1700} y={420} e={rp(t, stop + 0.2, 0.4)} /></g>
    {why > 0 && <g opacity={rp(t, why, 0.4)}><Big x={1530} y={330} s="?" size={160} c={C.peach} /></g>}
  </Svg>;
};

// ───────── swap · Revelio (monogram) → "≈ $500,000" lands on "million"; 11 year-arcs turn coral one by one ("swap fees", "11 years")
// b = [swap, million, eleven]
export const SwapFee: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sw, mil, el] = b; const x = 1240, y = 470, r = 250; const v = count(t, mil - 1.0, 1.0, 500_000);
  return <Svg>
    <Monogram x={430} y={430} r={120} t={t} at={0} ini="RT" name="Revelio Trading" />
    <TickRing x={x} y={y} r={r + 36} t={t} n={132} major={12} o={0.3} e={rp(t, 0, 0.9)} spin={2} />
    {Array.from({ length: 11 }, (_, i) => { const a0 = (i / 11) * 24 + 0.35, a1 = ((i + 1) / 11) * 24 - 0.35; const eat = rp(t, mil + (i / 10) * Math.max(0.6, el + 0.6 - mil), 0.35);
      return <g key={i}>{dr(arc24(x, y, r, a0, a1), rp(t, 0.2 + i * 0.05, 0.4), W(0.5), 2)}{eat > 0 && <Glow d={arc24(x, y, r, a0, a1)} c={NEG} sw={3} e={eat} />}</g>; })}
    <Lb x={x - 265} y={y + 40} s="≈" size={60} c="#fff" o={rp(t, mil - 1.0, 0.3)} />
    <Big x={x + 20} y={y + 40} s={`$${fm(Math.round(v / 1000) * 1000)}`} size={104} o={rp(t, mil - 1.0, 0.3)} />
    <Pill x={x} y={y - 100} s="swap fees" bg={NEG} size={30} o={rp(t, sw, 0.4)} />
    <Lb x={x} y={y + 110} s={`${SRC.revelio.swapYears} years`} size={34} c="#fff" o={rp(t, el, 0.4)} />
  </Svg>;
};

// ───────── cfd · "CFD broker"; positions orbit the clock; "%" lands on "interest"; the 5 pm tick lights coral and every orbiting position gets a coral ring
// b = [interest, every, five]
export const Cfd5pm: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [int, ev, five] = b; const x = 960, y = 490, r = 290; const f = rp(t, five, 0.5); const dots = rp(t, ev, 0.6);
  const [lx, ly] = cpt(x, y, r + 100, 17);
  return <Svg>
    <Pill x={x} y={110} s="CFD broker" size={32} o={rp(t, 0, 0.4)} />
    <Clock24 x={x} y={y} r={r} t={t} e={rp(t, 0.1, 0.8)} />
    <Big x={x} y={y + 50} s="%" size={150} c={NEG} o={rp(t, int, 0.4)} />
    <Lb x={x} y={y + 110} s="interest" size={30} c="#fff" o={rp(t, int, 0.4)} />
    {dots > 0 && Array.from({ length: 12 }, (_, i) => { const h = i * 2 + t * 0.9; const [px, py] = cpt(x, y, r - 90, h); const hit = f > 0;
      return <g key={i} opacity={dots}><circle cx={px} cy={py} r={9} fill={hit ? NEG : POS} fillOpacity={0.85} />{hit && <circle cx={px} cy={py} r={17 + 4 * Math.sin(t * 5 + i)} fill="none" stroke={NEG} strokeWidth={1.6} strokeOpacity={0.7} />}</g>; })}
    {f > 0 && <><Mark x={x} y={y} r={r} h={17} c={NEG} o={f} /><Pulse x={cpt(x, y, r, 17)[0]} y={cpt(x, y, r, 17)[1]} t={t} at={five} c={NEG} r={16} /><Pill x={lx - 40} y={ly} s="5:00 pm" bg={NEG} size={32} o={f} /></>}
  </Svg>;
};

// ───────── cof · the account ring and a small "fee" ring → "not a fee" (struck) → the coral ring grows to the same size: a vesica (co-founder)
// b = [size, not-fee, co-founder]
export const CoFounder: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sz, nf, cf] = b; const g = rp(t, cf - 0.2, 0.7, EIO); const R = 220; const ax = lerp(960, 820, g), ay = 470; const r2 = lerp(60, R, g); const bx = lerp(1290, 1100, g);
  const d = bx - ax; const hh = Math.sqrt(Math.max(0, R * R - (d / 2) ** 2)); const mx = (ax + bx) / 2;
  return <Svg>
    <Glow d={`M${ax - R},${ay} a${R},${R} 0 1,0 ${2 * R},0 a${R},${R} 0 1,0 ${-2 * R},0`} c={POS} sw={2.4} e={rp(t, 0, 0.8)} />
    <Lb x={ax} y={ay + 12} s="account" size={34} c="#fff" o={rp(t, 0.2, 0.4) * (1 - g)} />
    <g opacity={rp(t, sz, 0.4)}><Glow d={`M${bx - r2},${ay} a${r2},${r2} 0 1,0 ${2 * r2},0 a${r2},${r2} 0 1,0 ${-2 * r2},0`} c={NEG} sw={2.4} /></g>
    <g opacity={rp(t, sz, 0.4) * (1 - g)}><Pill x={1290} y={360} s="fee" bg={NEG} size={32} /><Strike x={1290} y={360} w={pillW("fee", 32) + 20} e={rp(t, nf, 0.3)} c="#fff" /></g>
    {g > 0.95 && <path d={`M${mx},${ay - hh} A${R},${R} 0 0,1 ${mx},${ay + hh} A${R},${R} 0 0,1 ${mx},${ay - hh} Z`} fill={GOLD} fillOpacity={0.12 * rp(t, cf + 0.4, 0.4)} stroke={GOLD} strokeWidth={2} strokeOpacity={rp(t, cf + 0.4, 0.4)} />}
    <Pill x={1320} y={200} s="co-founder" bg={NEG} size={34} o={rp(t, cf, 0.4)} />
    <Pill x={640} y={200} s="you" bg={POS} size={34} o={rp(t, cf + 0.3, 0.4)} />
  </Svg>;
};

// ───────── detail / flat / night / lunch · flat 4:30 → 6:00 (coral 90 min) vs hold 6:00 → 4:30 next day (mint 22.5 h, a crescent at night);
// "day trading" struck → "lunch break". b = [flat, half, hold, night, that's, trading, lunch]
export const FlatHold: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fl, hf, ho, ni, ths, tr, lu] = b; const x = 900, y = 480, r = 300;
  const gap = rp(t, fl, 1.0, EIO), hold = rp(t, ho, 1.8, EIO); const hand = lerp(16.5, 18, gap) + 22.5 * hold;
  const [gx, gy] = cpt(x, y, r + 115, 17.25);
  return <Svg>
    <Clock24 x={x} y={y} r={r} t={t} e={rp(t, 0, 0.9)} hand={hand} handC={hold > 0 ? POS : NEG} />
    {gap > 0 && <Glow d={arc24(x, y, r, 16.5, 18)} c={NEG} sw={3.5} e={gap} />}
    {hold > 0 && <Glow d={arc24(x, y, r - 14, 18, 40.5)} c={POS} sw={3} e={hold} />}
    <Pill x={gx - 30} y={gy} s="90 min" bg={NEG} size={32} o={rp(t, hf, 0.4)} />
    <Big x={x} y={y + 45} s="22.5 h" size={110} c={POS} o={rp(t, ni, 0.4)} />
    {/* crescent at night (top of the ring) */}
    <g opacity={rp(t, ni, 0.6)} transform={`translate(${x},${y - 150})`}><path d="M10,-42 A44,44 0 1,0 10,42 A34,34 0 1,1 10,-42 Z" fill="none" stroke={GOLD} strokeWidth={2.2} /></g>
    <g opacity={rp(t, ths, 0.4)}><Pill x={1560} y={330} s="day trading" size={32} /><Strike x={1560} y={330} w={pillW("day trading", 32) + 20} e={rp(t, tr, 0.35)} /></g>
    <Pill x={1560} y={470} s="lunch break" bg={GOLD} size={32} o={rp(t, lu, 0.4)} />
    {lu > 0 && t >= lu && <Pulse x={cpt(x, y, r, 17.25)[0]} y={cpt(x, y, r, 17.25)[1]} t={t} at={lu} c={GOLD} r={18} />}
  </Svg>;
};

// ───────── fut · "futures": the 5 pm swap tick struck ("no swap fee"); the financing is already in the price: a price line whose gold carry slope is part of it
// b = [futures, no-swap, financing, price]
export const Futures: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fu, ns, fi, pr] = b; const cx = 520, cy = 470, r = 230;
  const R = rng(4); const pts: [number, number][] = []; let v = 0; for (let i = 0; i <= 90; i++) { v += 0.9 + (R() - 0.5) * 6; pts.push([1000 + i * 8.6, 640 - v * 3.2]); }
  const carry = path([[1000, 640], [1774, 640 - 0.9 * 90 * 3.2]]);
  return <Svg>
    <Pill x={cx} y={150} s="futures" size={34} o={rp(t, fu, 0.4)} />
    <Clock24 x={cx} y={cy} r={r} t={t} e={rp(t, 0, 0.8)} labels={false} />
    <Mark x={cx} y={cy} r={r} h={17} c={NEG} o={rp(t, 0.2, 0.4) * (1 - 0.6 * rp(t, ns, 0.4))} />
    <g opacity={rp(t, 0.3, 0.4)}><Pill x={cx} y={cy + 12} s="swap" bg={NEG} size={34} /><Strike x={cx} y={cy + 12} w={pillW("swap", 34) + 30} e={rp(t, ns, 0.35)} c="#fff" /></g>
        <line x1={980} x2={1800} y1={700} y2={700} stroke={W(0.35)} strokeWidth={1.4} opacity={rp(t, fi - 0.3, 0.4)} />
    {t >= fi && dr(carry, rp(t, fi, 0.9), GOLD, 2.2, { strokeDasharray: undefined, strokeOpacity: 0.9 })}
    {t >= fi && <Glow d={path(pts)} c={W(0.9)} sw={2.4} e={rp(t, fi, 1.2)} />}
    <Lb x={1500} y={300} s="financing" size={32} c={GOLD} o={rp(t, fi, 0.4)} />
    <Pill x={1400} y={780} s="price" size={32} o={rp(t, pr, 0.4)} />
    {pr > 0 && <Pulse x={1774} y={pts[90][1]} t={t} at={pr} c={GOLD} r={14} />}
  </Svg>;
};

// ───────── worse · ten futures markets on a ring; each crossed coral from "worse" to "ten"; "10 / 10" lands on "ten"
// b = [worse, ten]
export const Ten10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wo, ten] = b; const x = 960, y = 470, r = 300; const M = SRC.data.futMarkets;
  return <Svg>
    <TickRing x={x} y={y} r={r - 70} t={t} n={100} major={10} o={0.3} e={rp(t, 0, 0.8)} spin={3} />
    <Pill x={x} y={370} s="day mode" size={30} o={rp(t, 0, 0.4)} />
    {M.map((m, i) => { const a = (i / 10) * TAU - Math.PI / 2; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; const ap = rp(t, 0.1 + i * 0.08, 0.4); const hit = rp(t, wo + (i / 9) * Math.max(0.4, ten - wo), 0.3);
      const lx = x + Math.cos(a) * (r + 76), ly = y + Math.sin(a) * (r + 62);
      return <g key={m} opacity={ap}><circle cx={px} cy={py} r={26} fill="rgba(4,9,13,0.6)" stroke={hit > 0 ? NEG : W(0.7)} strokeWidth={2.2} />
        {hit > 0 && <path d={`M${px - 11 * hit},${py - 11 * hit} L${px + 11 * hit},${py + 11 * hit} M${px + 11 * hit},${py - 11 * hit} L${px - 11 * hit},${py + 11 * hit}`} stroke={NEG} strokeWidth={3.2} strokeLinecap="round" />}
        <Lb x={lx} y={ly + 9} s={m} size={26} c="#fff" a={Math.abs(Math.cos(a)) < 0.2 ? "middle" : Math.cos(a) > 0 ? "start" : "end"} /></g>; })}
    <Big x={x} y={y + 45} s={`${SRC.day.worseOn} / ${SRC.twins.of}`} size={130} c={NEG} o={rp(t, ten, 0.4)} />
    <Lb x={x} y={y + 110} s="worse" size={32} c={NEG} o={rp(t, wo, 0.4)} />
  </Svg>;
};

// ───────── acct / d161 / d50 · two concentric arcs: classic 33.5%/yr (mint) vs day mode 16.1%/yr (coral, the arc shrinks); right: the underwater curve to −50%
// b = [33.5, 16.1, drawdown, fifty]
export const AcctDay: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [a33, a16, ddw, f50] = b; const x = 560, y = 470; const S = 40; // arcs on a 0–40%/yr dial
  const arcD = (r: number, v: number) => { const n = 60; return path(Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + (i / n) * TAU * (v / S) * 0.92; return [x + Math.cos(a) * r, y + Math.sin(a) * r] as const; })); };
  const e1 = rp(t, a33 - 0.3, 0.9, EIO), e2 = rp(t, a16 - 0.3, 0.9, EIO);
  const v1 = count(t, a33 - 0.3, 0.9, SRC.acct.cagr), v2 = count(t, a16 - 0.3, 0.9, SRC.day.cagr);
  // underwater: illustrative shape, minimum EXACTLY −50% (0% at top y=260, −50% at y=760)
  const ux = 1080, uw = 700, Y = (d: number) => 260 + (d / 50) * 500; const N = 90;
  const raw = Array.from({ length: N }, (_, i) => 22 * Math.exp(-(((i - 18) / 6) ** 2)) + 50 * Math.exp(-(((i - 52) / 10) ** 2)) + 18 * Math.exp(-(((i - 78) / 5) ** 2)));
  const m = Math.max(...raw); const dd = raw.map((v) => (v / m) * SRC.day.dd); const im = dd.indexOf(SRC.day.dd);
  const ue = rp(t, ddw, 1.0, EIO);
  return <Svg>
    <TickRing x={x} y={y} r={300} t={t} n={120} major={10} o={0.25} e={rp(t, 0, 0.8)} spin={2} />
    <circle cx={x} cy={y} r={260} fill="none" stroke={W(0.12)} strokeWidth={10} /><circle cx={x} cy={y} r={200} fill="none" stroke={W(0.12)} strokeWidth={10} />
    {e1 > 0 && <Glow d={arcD(260, SRC.acct.cagr)} c={POS} sw={3.5} e={e1} />}
    {e2 > 0 && <Glow d={arcD(200, SRC.day.cagr)} c={NEG} sw={3.5} e={e2} />}
    <Big x={x} y={y - 10} s={`${v1.toFixed(1)}%`} size={96} c={POS} o={rp(t, a33 - 0.3, 0.3)} />
    <Big x={x} y={y + 100} s={`${v2.toFixed(1)}%`} size={96} c={NEG} o={rp(t, a16 - 0.3, 0.3)} />
    <Lb x={x} y={y + 150} s="per year" size={28} o={rp(t, a33, 0.4)} />
    <g opacity={rp(t, ddw - 0.2, 0.4)}>
      <line x1={ux} x2={ux + uw} y1={Y(0)} y2={Y(0)} stroke={W(0.5)} strokeWidth={1.4} />
      <line x1={ux} x2={ux + uw} y1={Y(50)} y2={Y(50)} stroke={W(0.18)} strokeDasharray="3 9" />
      <Lb x={ux - 14} y={Y(0) + 9} s="0%" size={26} a="end" />
      <Pill x={ux + uw / 2} y={200} s="drawdown" size={30} />
    </g>
    {ue > 0 && <Glow d={path(dd.slice(0, Math.max(2, Math.round(N * ue))).map((v, i) => [ux + (i / (N - 1)) * uw, Y(v)] as const))} c={NEG} sw={2.6} />}
    <g opacity={rp(t, f50, 0.4)}><circle cx={ux + (im / (N - 1)) * uw} cy={Y(SRC.day.dd)} r={10} fill="none" stroke={NEG} strokeWidth={2.6} />
      <Big x={ux + (im / (N - 1)) * uw + 40} y={Y(SRC.day.dd) + 30} s={`−${SRC.day.dd}%`} size={96} c={NEG} a="start" /></g>
  </Svg>;
};

// ───────── two / fills / spread · "2" (two reasons) → Bitcoin: a dense lattice of 1,358 fills vs a sparse row of 67; "spread" = every fill gets a coral tick
// b = [bitcoin, fills, 1358 land, 67 land, every fill, spread]
export const Fills: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bt, fi, n1, n67, ef, sp] = b; const two = 1 - rp(t, bt - 0.3, 0.4);
  const k1 = Math.round(count(t, fi, Math.max(0.4, n1 - fi), SRC.day.btcFills)); const k2 = Math.round(count(t, n1 + 0.2, Math.max(0.4, n67 - n1 - 0.2), SRC.day.btcFillsClassic));
  const cols = 97; const x0 = 300, y0 = 250, dx = 12.2, dy = 18; const spr = rp(t, sp - 0.6, 0.6);
  return <Svg>
    {two > 0 && <g opacity={two}><Big x={960} y={540} s="2" size={300} c={C.peach} /><TickRing x={960} y={450} r={220} t={t} n={60} major={30} o={0.5} /></g>}
    <g opacity={1 - two}>
      <Lb x={x0 - 40} y={y0 + 7 * dy + 10} s="day mode" size={30} c="#fff" a="end" />
      {Array.from({ length: k1 }, (_, i) => { const cx = x0 + (i % cols) * dx, cy = y0 + Math.floor(i / cols) * dy;
        return <circle key={i} cx={cx} cy={cy} r={3.2} fill={spr > 0 && i < Math.round(k1 * spr) ? NEG : W(0.8)} />; })}
      <Big x={1820} y={y0 + 140} s={fm(k1)} size={96} a="end" c={spr > 0.5 ? NEG : "#fff"} o={rp(t, fi, 0.3)} />
      <Lb x={x0 - 40} y={y0 + 440} s="classic" size={30} c="#fff" a="end" o={rp(t, n1 + 0.2, 0.3)} />
      {Array.from({ length: k2 }, (_, i) => { const cx = x0 + i * (dx * cols / 67); return <circle key={i} cx={cx} cy={y0 + 430} r={4.5} fill={spr > 0 ? NEG : POS} />; })}
      <Big x={1820} y={y0 + 465} s={fm(k2)} size={96} a="end" c={POS} o={rp(t, n1 + 0.2, 0.3)} />
      <Pill x={885} y={800} s="spread" bg={NEG} size={34} o={rp(t, ef, 0.4)} />
    </g>
  </Svg>;
};

// ───────── window / paid / sells · the wrong 90 minutes lit gold on the clock; gold and Bitcoin arrows rise inside it, above a √n chance band;
// the hand stops at 4:30 ("sells", coral) right before the window that paid. b = [skips, wrong, ninety, gold, bitcoin, up, chance, sells, paid]
export const Window: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sk, wr, ni, go, bt, up, ch, se, pa] = b; const x = 700, y = 480, r = 300; const w = rp(t, wr, 0.8, EIO);
  const [gx, gy] = cpt(x, y, r + 110, 17.25); const hand = lerp(12, 16.5, rp(t, se - 0.6, 0.6, EIO));
  // right panel: average path in the window vs a chance band
  const px0 = 1190, pw = 600, py = 560; const band = (s: number) => path(Array.from({ length: 31 }, (_, i) => [px0 + (i / 30) * pw, py - s * 70 * Math.sqrt(i / 30)] as const));
  const arrow = (h: number, c: string, e: number) => { const hh = 220 * e; return <g opacity={e}><line x1={px0 + pw * 0.5 + (c === GOLD ? -90 : 90)} x2={px0 + pw * 0.5 + (c === GOLD ? -90 : 90)} y1={py} y2={py - hh} stroke={c} strokeWidth={3} strokeLinecap="round" />
    <path d={`M${px0 + pw * 0.5 + (c === GOLD ? -90 : 90) - 12},${py - hh + 14} L${px0 + pw * 0.5 + (c === GOLD ? -90 : 90)},${py - hh} L${px0 + pw * 0.5 + (c === GOLD ? -90 : 90) + 12},${py - hh + 14}`} fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" /></g>; };
  return <Svg>
    <Clock24 x={x} y={y} r={r} t={t} e={rp(t, 0, 0.8)} hand={t >= se - 0.6 ? hand : undefined} handC={NEG} />
    {rp(t, sk, 0.6) > 0 && <Glow d={arc24(x, y, r, 16.5, 18)} c={W(0.6)} sw={4} e={rp(t, sk, 0.6)} />}
    {w > 0 && <Glow d={arc24(x, y, r, 16.5, 18)} c={GOLD} sw={4} e={w} />}
    {w > 0 && <path d={`M${x},${y} L${cpt(x, y, r, 16.5)[0]},${cpt(x, y, r, 16.5)[1]} ${arc24(x, y, r, 16.5, 18).replace(/^M/, "L")} Z`} fill={GOLD} fillOpacity={0.08 * w + (pa > 0 ? 0.08 * rp(t, pa, 0.4) * (0.6 + 0.4 * Math.sin(t * 6)) : 0)} stroke="none" />}
    <Pill x={gx - 40} y={gy} s="90 min" bg={GOLD} size={32} o={rp(t, ni, 0.4)} />
    {se > 0 && <Pill x={cpt(x, y, r + 90, 16.2)[0] - 20} y={cpt(x, y, r + 90, 16.2)[1] + 40} s="SELL" bg={NEG} size={30} o={rp(t, se, 0.4)} />}
    <g opacity={rp(t, go - 0.2, 0.4)}>
      <line x1={px0} x2={px0 + pw} y1={py} y2={py} stroke={W(0.45)} strokeWidth={1.4} />
      <Lb x={px0 + pw * 0.5 - 90} y={py + 44} s="Gold" size={30} c={GOLD} />
      <Lb x={px0 + pw * 0.5 + 90} y={py + 44} s="Bitcoin" size={30} c="#fff" o={rp(t, bt, 0.4)} />
      <Pill x={px0 + pw / 2} y={200} s="4:30 → 6:00 pm" size={28} />
    </g>
    {arrow(0, GOLD, rp(t, up, 0.8, EIO))}
    {arrow(0, "#fff", rp(t, up + 0.2, 0.8, EIO))}
    {ch > 0 && <g opacity={rp(t, ch, 0.5)}>{dr(band(1), 1, NEG, 1.6, { strokeDasharray: "4 7" })}{dr(band(-1), 1, NEG, 1.6, { strokeDasharray: "4 7" })}
      <Lb x={px0 + pw + 10} y={py - 80} s="chance" size={28} c={NEG} a="end" /></g>}
  </Svg>;
};

// ───────── be · break-even: classic (hold past 5 pm, mint) falls as the overnight cost rises; day mode (coral) is flat; they cross at ≈ 17%/yr
// b = [day mode, holding, five pm, cost, seventeen]
export const BreakEven: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [dm, ho, fv, co, s17] = b; const x0 = 360, x1 = 1600, yT = 230, yB = 760; const cmax = 30;
  const X = (c: number) => x0 + (c / cmax) * (x1 - x0); const yv = (v: number) => yB - (v / 40) * (yB - yT);
  const be = SRC.day.breakEven; const slope = (SRC.acct.cagr - SRC.day.cagr) / be; // illustrative linear cost model through the two real points
  const cl = path([[X(0), yv(SRC.acct.cagr)], [X(cmax), yv(SRC.acct.cagr - slope * cmax)]]); const dl = path([[X(0), yv(SRC.day.cagr)], [X(cmax), yv(SRC.day.cagr)]]);
  const cx = X(be), cy = yv(SRC.day.cagr); const k = rp(t, s17 - 0.2, 0.5);
  return <Svg>
    <line x1={x0} x2={x1} y1={yB} y2={yB} stroke={W(0.5)} strokeWidth={1.5} opacity={rp(t, 0, 0.5)} />
    <line x1={x0} x2={x0} y1={yT - 20} y2={yB} stroke={W(0.5)} strokeWidth={1.5} opacity={rp(t, 0, 0.5)} />
    {Array.from({ length: 31 }, (_, i) => <line key={i} x1={X(i)} x2={X(i)} y1={yB} y2={yB + (i % 5 === 0 ? 14 : 6)} stroke={W(0.5)} opacity={rp(t, 0.1, 0.5)} />)}
    <Lb x={X(0)} y={yB + 48} s="0%" size={26} o={rp(t, 0.1, 0.5)} />
    <Lb x={(x0 + x1) / 2} y={yB + 96} s="cost past 5 pm" size={28} c="#fff" o={rp(t, fv, 0.4)} />
    {rp(t, dm, 0.8) > 0 && <Glow d={dl} c={NEG} sw={2.6} e={rp(t, dm, 0.9, EIO)} />}
    <Pill x={X(26)} y={yv(SRC.day.cagr) + 50} s="day mode" bg={NEG} size={28} o={rp(t, dm, 0.4)} />
    {rp(t, ho, 0.8) > 0 && <Glow d={cl} c={POS} sw={2.6} e={rp(t, ho, 1.6, EIO)} />}
    <Pill x={X(4.5)} y={yv(SRC.acct.cagr) - 50} s="hold overnight" bg={POS} size={28} o={rp(t, ho, 0.4)} />
    {co > 0 && <circle cx={X(lerp(0, be, rp(t, co, 0.8, EIO)))} cy={yv(SRC.acct.cagr - slope * lerp(0, be, rp(t, co, 0.8, EIO)))} r={8} fill={POS} />}
    {k > 0 && <g opacity={k}><line x1={cx} x2={cx} y1={cy} y2={yB} stroke={GOLD} strokeWidth={2} strokeDasharray="4 6" /><Pulse x={cx} y={cy} t={t} at={s17} c={GOLD} r={14} />
      <circle cx={cx} cy={cy} r={12} fill="none" stroke={GOLD} strokeWidth={3} /><Pill x={cx} y={yB + 48} s={`≈ ${be}%/yr`} bg={GOLD} size={34} /></g>}
  </Svg>;
};

// ───────── broker · two rings: "broker" lights gold, "strategy" is struck
// b = [broker, strategy]
export const Broker: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [br, st] = b; const ring = (x: number, s: string, c: string, e: number, sub: number) => <g opacity={e}>
    <TickRing x={x} y={450} r={200} t={t} n={72} major={6} c={c} o={0.5} e={e} spin={x > 960 ? -3 : 3} />
    <circle cx={x} cy={450} r={170} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={2.4} />
    <Lb x={x} y={462} s={s} size={44} c={c} />
    {sub > 0 && <Strike x={x} y={450} w={300} e={sub} />}
  </g>;
  return <Svg>
    {ring(620, "broker", GOLD, rp(t, 0, 0.5), 0)}
    {rp(t, br, 0.4) > 0 && <Pulse x={620} y={450} t={t} at={br} c={GOLD} r={60} />}
    {ring(1300, "strategy", W(0.8), rp(t, 0.3, 0.5), rp(t, st, 0.35))}
    <Big x={960} y={490} s="≠" size={120} c="#fff" o={rp(t, br, 0.4)} />
  </Svg>;
};

// ───────── prop · "?" + "prop firms" pill
// b = [one more, prop]
export const PropQ: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [om, pr] = b;
  return <Svg>
    <TickRing x={960} y={440} r={300} t={t} n={120} major={10} o={0.3} e={rp(t, 0, 0.8)} spin={3} />
    <Big x={960} y={420} s="+1" size={90} c={GOLD} o={rp(t, om, 0.4) * (1 - rp(t, pr - 0.2, 0.3))} />
    <Pill x={960} y={790} s="prop firms" size={36} o={rp(t, pr, 0.4)} />
  </Svg>;
};
