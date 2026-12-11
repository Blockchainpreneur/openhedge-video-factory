// OPT v1 · 03_calls — Strategy 1, covered calls: the mechanics (stock line capped at the strike, the rally goes to the buyer);
// CBOE indices (10.1 / 10.6 since 1989, 6.0 since 2007 vs the S&P); QYLD (12.7% yield, 8.6 vs 19.0, $28,876 vs $93,754, $25.04 → $18.28,
// $28.54 paid out, the envelope); 2020 (−34 / +46 vs +23.5); renting out the house; tier landings; the other side + "?".
// Also exports the small toolkit reused by figs/04 and figs/05 (StratHead, Curve, Cmp, Hit, Coin, Seal, rateLab).
import React from "react";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Growth, growthEnd, TollGate, W, rp, lerp, c01, EIO, EZ, GOLD, TEAL, POS, NEG, C, display, money, pct } from "../motifs";
import { Board, STRATS, QMark } from "../story";
import { SRC } from "../data";

export { slam, shake, Rings, Rays };
const mx = (v: number) => Math.max(0, v);
export const rateLab = (v: number) => `${pct(v, 1)} / yr`;

/** burst hit (rings + rays) at (x,y) at local time `at`. */
export const Hit: React.FC<{ x: number; y: number; t: number; at: number; c?: string; R?: number }> = ({ x, y, t, at, c = POS, R = 260 }) =>
  <><Rings x={x} y={y} t={t} at={at} c={c} R={R} /><Rays x={x} y={y} t={t} at={at} c={c} n={18} r0={30} r1={R * 0.7} /></>;

/** thin coin (premium): ring + inner ring. */
export const Coin: React.FC<{ x: number; y: number; r?: number; c?: string; o?: number }> = ({ x, y, r = 16, c = GOLD, o = 1 }) =>
  <g opacity={o}><circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.2} /><circle cx={x} cy={y} r={r * 0.55} fill="none" stroke={c} strokeWidth={1.2} strokeOpacity={0.7} /></g>;

/** seal stamp ring that slams in at `at` with a short label. */
export const Seal: React.FC<{ x: number; y: number; t: number; at: number; s: string; c?: string; r?: number }> = ({ x, y, t, at, s, c = GOLD, r = 92 }) => {
  if (t < at) return null; const k = slam(t, at);
  return <g transform={`translate(${x},${y}) scale(${k}) rotate(-12)`}>
    <TickRing x={0} y={0} r={r} t={t} n={48} major={4} c={c} spin={-6} />
    <circle r={r - 14} fill="none" stroke={c} strokeWidth={2.4} />
    <text y={10} textAnchor="middle" fill={c} fontFamily={display} fontSize={28} fontWeight={500} letterSpacing="0.08em">{s}</text>
  </g>;
};

/** Strategy header ("STRATEGY k OF 8" + name + 8-dot progress) with the strategy's payoff drawing on below. */
export const StratHead: React.FC<{ t: number; k: number; f: (S: number) => number; id: string; sc?: number; bDraw?: number; children?: React.ReactNode }> = ({ t, k, f, id, sc = 300, bDraw = 0.5, children }) =>
  <Svg>
    <g opacity={rp(t, 0, 0.5)}>
      <text x={960} y={118} textAnchor="middle" fill={W(0.75)} fontFamily={display} fontSize={30} letterSpacing="0.08em">{`STRATEGY ${k} OF 8`}</text>
      <text x={960} y={176} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={48} fontWeight={300}>{STRATS[k - 1]}</text>
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={960 + (i - 3.5) * 34} cy={222} r={i === k - 1 ? 7 : 4} fill={i < k ? POS : "none"} stroke={i < k ? POS : W(0.45)} strokeWidth={1.4} opacity={i === k - 1 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 3)) : 1} />)}
    </g>
    <Curve t={t} f={f} id={id} x={960} y={600} w={1000} h={500} sc={sc} e={rp(t, bDraw, 1.3, EIO)} />
    {children}
  </Svg>;

/** Payoff of an arbitrary function f(S), S ∈ [-1,1] (so shapes can MORPH): axis + mint above zero / coral below (or mono). Geometry only. */
export const Curve: React.FC<{ t: number; f: (S: number) => number; id: string; x?: number; y?: number; w?: number; h?: number; sc?: number; e?: number; axis?: boolean; mono?: string; sw?: number; o?: number }> =
  ({ t, f, id, x = 960, y = 520, w = 1000, h = 520, sc = 300, e = 1, axis = true, mono, sw = 3, o = 1 }) => {
  const pts = Array.from({ length: 161 }, (_, i) => { const S = -1 + i / 80; return [x + S * (w / 2), y - f(S) * sc] as const; }); const d = path(pts);
  return <g opacity={o}>
    <defs><clipPath id={`${id}u`}><rect x={x - w / 2 - 60} y={y - 1000} width={w + 120} height={1000} /></clipPath><clipPath id={`${id}d`}><rect x={x - w / 2 - 60} y={y} width={w + 120} height={1000} /></clipPath></defs>
    {axis && <g opacity={rp(t, 0, 0.5)}>
      <line x1={x - w / 2 - 30} x2={x + w / 2 + 30} y1={y} y2={y} stroke={W(0.45)} strokeWidth={1.4} />
      {Array.from({ length: 21 }, (_, i) => <line key={i} x1={x - w / 2 + (i * w) / 20} x2={x - w / 2 + (i * w) / 20} y1={y - 5} y2={y + 5} stroke={W(0.35)} strokeWidth={1} />)}
    </g>}
    {mono ? <Glow d={d} c={mono} sw={sw} e={e} /> : <><g clipPath={`url(#${id}u)`}><Glow d={d} c={POS} sw={sw} e={e} /></g><g clipPath={`url(#${id}d)`}><Glow d={d} c={NEG} sw={sw} e={e} /></g></>}
  </g>;
};
export const SX = (x: number, w: number, S: number) => x + S * (w / 2);

/** Compound-growth comparison at REAL SRC rates (smooth CAGR lines). Each line: draw-on from bDraw, its rate counter lands at bLand (exact SRC value).
 *  Negative bDraw/bLand = already drawn. maxMult = shared y scale. Labels sit at each line's end unless lx/ly are given. */
export type CLine = { rate: number; c: string; bDraw: number; bLand: number; tag?: string; tagAt?: number; dim?: number; dash?: boolean; lx?: number; ly?: number };
export const Cmp: React.FC<{ t: number; id: string; years: number; from: string; to?: string; bYear?: number; lines: CLine[]; maxMult: number; x0?: number; x1?: number; yBase?: number; hPx?: number; children?: React.ReactNode }> =
  ({ t, id, years, from, to = "today", bYear = -1, lines, maxMult, x0 = 240, x1 = 1400, yBase = 800, hPx = 560, children }) => {
  const yp = rp(t, bYear, 0.3) * (1 - rp(t, bYear + 0.6, 0.6));
  return <Svg>
    <defs><clipPath id={`${id}c`}><rect x={0} y={150} width={1920} height={800} /></clipPath></defs>
    <g opacity={rp(t, 0, 0.5)}>
      <line x1={x0 - 20} x2={x1 + 20} y1={yBase} y2={yBase} stroke={W(0.45)} strokeWidth={1.4} />
      {Array.from({ length: years + 1 }, (_, i) => { const xx = lerp(x0, x1, i / years); return <line key={i} x1={xx} x2={xx} y1={yBase} y2={yBase + (i % 5 === 0 ? 12 : 6)} stroke={W(0.4)} strokeWidth={1} />; })}
      <g transform={`translate(${x0},${yBase + 52}) scale(${1 + 0.25 * yp})`}><Lb x={0} y={0} s={from} size={30} c={yp > 0.05 ? "#fff" : W(0.7)} /></g>
      <Lb x={x1} y={yBase + 52} s={to} size={28} c={W(0.6)} />
    </g>
    <g clipPath={`url(#${id}c)`}>{lines.map((L, i) => { const e = L.bDraw < 0 ? 1 : rp(t, L.bDraw, Math.max(0.6, L.bLand - L.bDraw), EIO); const o = L.dim !== undefined ? 1 - 0.65 * rp(t, L.dim, 0.5) : 1;
      return e > 0 && <Growth key={i} rate={L.rate} years={years} x0={x0} x1={x1} yBase={yBase} hPx={hPx} maxMult={maxMult} e={e} c={L.c} dash={L.dash} o={o} />; })}</g>
    {lines.map((L, i) => { const [ex, ey] = growthEnd(L.rate, years, x1, yBase, hPx, maxMult); if (ey < 150) return null; const o = L.dim !== undefined ? 1 - rp(t, L.dim, 0.5) : 1;
      const st = L.bDraw < 0 ? 1 : rp(t, L.bDraw, 0.3); const v = L.bLand < 0 ? L.rate : count(t, L.bDraw, Math.max(0.3, L.bLand - L.bDraw), L.rate);
      const lx = L.lx ?? ex + 26, ly = L.ly ?? ey + 14; const land = L.bLand < 0 ? 0 : slam(t, L.bLand) - 1;
      return st > 0 && <g key={i} opacity={st * o}>
        <circle cx={ex} cy={ey} r={7} fill={L.c} />
        <g transform={`translate(${lx},${ly}) scale(${1 + 0.15 * land})`}><Lb x={0} y={0} s={rateLab(v)} size={42} c={L.c} a="start" w={400} /></g>
        {L.tag && <g opacity={rp(t, L.tagAt ?? L.bDraw, 0.4)}><Lb x={lx} y={ly + 40} s={L.tag} size={27} c={W(0.75)} a="start" /></g>}
      </g>; })}
    {children}
  </Svg>;
};

// ───────────────────────────── 03 figures ─────────────────────────────
const CC = (cap: number) => (S: number) => S + 0.16 * cap - cap * mx(S - 0.25);
export const Head03: React.FC<{ t: number; bCov: number }> = ({ t, bCov }) => <StratHead t={t} k={1} f={CC(1)} id="h03" sc={220} bDraw={bCov} />;

// own/sell/flat/rally · stock line → capped at the call strike; premium coin from the buyer; the rally above the strike goes to the buyer (TEAL)
export const Mech03: React.FC<{ t: number; bStocks: number; bMonth: number; bCall: number; bNowhere: number; bPremium: number; bRallies: number; bStrike: number; bRally: number; bBuyer: number }> =
  ({ t, bStocks, bMonth, bCall, bNowhere, bPremium, bRallies, bStrike, bRally, bBuyer }) => {
  const X = 960, Y = 560, Wd = 1100, sc = 230; const cap = rp(t, bCall, 0.8, EIO); const f = CC(cap);
  const xK = SX(X, Wd, 0.25); const yK = Y - f(0.25) * sc;
  const Sd = t < bRallies ? 0.02 * Math.sin((t - bNowhere) * 3) * rp(t, bNowhere, 0.4) : lerp(0.02 * Math.sin((bRallies - bNowhere) * 3), 0.85, rp(t, bRallies, 1.3, EIO));
  const xd = SX(X, Wd, Sd), yd = Y - f(Sd) * sc; const er = rp(t, bRally, 0.9, EIO);
  const coin = rp(t, bPremium - 0.3, 0.8, EIO); const cx = lerp(1640, xd, coin), cy = lerp(300, yd, coin) - Math.sin(coin * Math.PI) * 120;
  const pts = Array.from({ length: 41 }, (_, i) => { const S = 0.25 + (i / 40) * 0.75; return [SX(X, Wd, S), Y - (S + 0.16) * sc] as const; });
  const area = `${path(pts)} L${SX(X, Wd, 1)},${Y - 0.41 * sc} L${xK},${yK} Z`;
  return <Svg>
    <Curve t={t} f={f} id="m03" x={X} y={Y} w={Wd} sc={sc} e={rp(t, 0, 1.1, EIO)} />
    <g opacity={rp(t, bStocks, 0.4) * (1 - rp(t, bCall, 0.5))}><Pill x={SX(X, Wd, 0.75)} y={Y - 0.75 * sc - 70} s="the stocks" size={30} /></g>
    {/* every month */}
    <g opacity={rp(t, bMonth, 0.4)}><TickRing x={300} y={250} r={64} t={t} n={12} major={1} c={W(0.6)} e={rp(t, bMonth, 0.9, EIO)} spin={20} /><Lb x={300} y={360} s="every month" size={28} c={W(0.75)} /></g>
    {/* strike */}
    <g opacity={rp(t, bCall, 0.4)}>
      <line x1={xK} x2={xK} y1={Y + 60} y2={Y - 380} stroke={GOLD} strokeWidth={1.6} strokeDasharray="4 8" />
      <Pill x={xK} y={Y + 100} s="strike" size={30} bg={GOLD} />
      <g opacity={1 - rp(t, bRallies, 0.4)}><Lb x={xK + 140} y={Y - 0.41 * sc - 26} s="call sold" size={28} c={GOLD} /></g>
    </g>
    {/* premium coin from the buyer */}
    <g opacity={rp(t, bPremium - 0.4, 0.4)}><circle cx={1640} cy={300} r={10} fill={TEAL} /><Lb x={1640} y={262} s="buyer" size={28} c={TEAL} /></g>
    {coin > 0 && coin < 1 && <Coin x={cx} y={cy} />}
    <g opacity={rp(t, bPremium + 0.4, 0.4)}><Pill x={SX(X, Wd, -0.5)} y={Y - 0.0 * sc - 250} s="+ premium" size={32} bg={GOLD} /></g>
    <Rings x={xd} y={yd} t={t} at={bPremium + 0.5} c={GOLD} R={120} />
    {/* the price dot */}
    <g opacity={rp(t, bNowhere, 0.4)}><circle cx={xd} cy={yd} r={10} fill="#fff" /><circle cx={xd} cy={yd} r={20 + 3 * Math.sin(t * 4)} fill="none" stroke="#fff" strokeOpacity={0.5} /></g>
    <g opacity={rp(t, bNowhere, 0.4) * (1 - rp(t, bRallies, 0.4))}><Lb x={xd} y={yd + 62} s="goes nowhere" size={28} c={W(0.8)} /></g>
    <Rings x={xK} y={yK} t={t} at={bStrike} c={GOLD} R={140} />
    {/* the rally goes to the buyer */}
    {er > 0 && <g opacity={er}>
      <path d={area} fill={TEAL} fillOpacity={0.14} />
      {dr(path(pts), er, TEAL, 2.2, { strokeDasharray: "9 8" })}
      <Lb x={SX(X, Wd, 0.7)} y={Y - 0.62 * sc} s="the rally" size={30} c={TEAL} />
    </g>}
    <g opacity={rp(t, bBuyer, 0.4)}>
      <Glow d={`M${SX(X, Wd, 0.98)},${Y - 1.12 * sc} Q${1600},${260} ${1640},${320}`} c={TEAL} sw={2.2} e={rp(t, bBuyer, 0.6)} />
      <Pill x={1640} y={360} s="→ buyer" size={32} bg={TEAL} />
    </g>
  </Svg>;
};

// cboe/otm/far · CBOE indices on real option prices; the S&P (11.3) vs calls 2% above (10.1) and ~30% chance of exercise (10.6), since 1989
const MM37 = 56;
export const Idx03: React.FC<{ t: number; bReal: number; bTwo: number; o1: [number, number]; bYear: number; bFar: number; bThirty: number; o2: [number, number] }> = ({ t, bReal, bTwo, o1, bYear, bFar, bThirty, o2 }) =>
  <Cmp t={t} id="i03" years={37} from="1989" bYear={bYear} maxMult={MM37} lines={[
    { rate: SRC.spx.since1989, c: POS, bDraw: 0.4, bLand: 1.6, tag: "S&P 500", tagAt: 1 },
    { rate: SRC.cc.otm2, c: GOLD, bDraw: o1[0], bLand: o1[1], tag: "call 2% above", tagAt: bTwo, dim: bFar },
    { rate: SRC.cc.d30, c: GOLD, bDraw: o2[0], bLand: o2[1], tag: "~30% exercise", tagAt: bThirty },
  ]}>
    <g opacity={rp(t, 0.1, 0.4)}><Pill x={960} y={150} s="CBOE indices" size={34} /></g>
    <g opacity={rp(t, bReal, 0.4)}><Lb x={960} y={222} s="real option prices" size={30} c={W(0.75)} /></g>
    <g opacity={rp(t, bTwo, 0.4) * (1 - rp(t, bFar, 0.4))}><Pill x={560} y={380} s="strike +2%" size={30} bg={GOLD} /></g>
    <g opacity={rp(t, bFar, 0.4)}><Pill x={560} y={380} s="further out" size={30} bg={GOLD} /></g>
    <g opacity={rp(t, bThirty, 0.4)}><Lb x={560} y={450} s="30% chance" size={30} c={GOLD} /></g>
  </Cmp>;

// atm/sp11 · the classic at-the-money call: 6.0% / yr since 2007 vs the S&P 11.0
export const Atm03: React.FC<{ t: number; bRight: number; bClassic: number; o1: [number, number]; bYear: number; o2: [number, number] }> = ({ t, bRight, bClassic, o1, bYear, o2 }) =>
  <Cmp t={t} id="a03" years={19} from="2007" bYear={bYear} maxMult={7.6} lines={[
    { rate: SRC.cc.atm, c: GOLD, bDraw: o1[0], bLand: o1[1], tag: "at the price", tagAt: bRight },
    { rate: SRC.spx.since2007, c: POS, bDraw: o2[0], bLand: o2[1], tag: "S&P 500", tagAt: o2[0] },
  ]}>
    <g opacity={rp(t, bClassic, 0.4)}><Pill x={560} y={300} s="the classic" size={32} bg={GOLD} /></g>
  </Cmp>;

// qyld/yield · the fund people buy: a ring that sells calls every month; Nasdaq-100; 12.7% paid over 12 months
export const Qyld03: React.FC<{ t: number; bPeople: number; bQ: number; bSells: number; bNdq: number; bPaid: number; b127: number; bTwelve: number }> = ({ t, bPeople, bQ, bSells, bNdq, bPaid, b127, bTwelve }) => {
  const RX = 620, RY = 480; const v = count(t, bPaid, Math.max(0.3, b127 - bPaid), SRC.qyld.yield12m); const ey = rp(t, bPaid, b127 - bPaid + 0.2, EIO);
  const arc = (r: number, f: number) => { const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * f; return `M${1340 + Math.cos(a0) * r},${520 + Math.sin(a0) * r} A${r},${r} 0 ${f > 0.5 ? 1 : 0} 1 ${1340 + Math.cos(a1) * r},${520 + Math.sin(a1) * r}`; };
  return <>
    <Svg>
      <TickRing x={RX} y={RY} r={210} t={t} n={60} major={5} c={W(0.5)} e={rp(t, 0, 1, EIO)} />
      {Array.from({ length: 28 }, (_, i) => { const u = c01((t - bPeople) * 0.7 - i / 40); const a = i * 2.39996; const d = 60 + 120 * Math.sqrt((i + 0.5) / 28);
        return u > 0 && <circle key={i} cx={lerp(RX - 600, RX + Math.cos(a) * d, Math.min(1, u * 1.4))} cy={lerp(RY + (i % 7 - 3) * 40, RY + Math.sin(a) * d, Math.min(1, u * 1.4))} r={4} fill={W(0.85)} opacity={0.8} />; })}
      {t >= bQ && <g transform={`translate(${RX},${RY}) scale(${slam(t, bQ)})`}><Pill x={0} y={0} s="QYLD" size={44} /></g>}
      {/* calls sold around the ring, every month */}
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.25; const e = rp(t, bSells + i * 0.06, 0.4); const px = RX + Math.cos(a) * 290, py = RY + Math.sin(a) * 290;
        return e > 0 && <g key={i} opacity={e} transform={`translate(${px},${py})`}><path d="M-22,6 L4,6 L22,-14" fill="none" stroke={GOLD} strokeWidth={2.2} strokeLinecap="round" transform="scale(1,-1)" /></g>; })}
      <g opacity={rp(t, bSells, 0.4)}><Lb x={RX} y={RY + 360} s="sells calls" size={30} c={GOLD} /></g>
      {/* the yield ring */}
      <g opacity={rp(t, bPaid - 0.2, 0.4)}>
        <circle cx={1340} cy={520} r={170} fill="none" stroke={W(0.18)} strokeWidth={1.4} />
        {ey > 0 && <Glow d={arc(170, (SRC.qyld.yield12m / 100) * ey)} c={POS} sw={5} />}
        <Big x={1340} y={560} s={`${v.toFixed(1)}%`} size={110} c={t >= b127 ? POS : "#fff"} />
        <Lb x={1340} y={612} s="yield" size={28} c={W(0.7)} />
      </g>
      <Rings x={1340} y={520} t={t} at={b127} c={POS} R={260} />
      <g opacity={rp(t, bTwelve, 0.4)}><TickRing x={1340} y={520} r={215} t={t} n={12} major={1} c={POS} e={rp(t, bTwelve, 0.6, EIO)} spin={0} /><Lb x={1340} y={800} s="last 12 months" size={28} c={W(0.75)} /></g>
    </Svg>
    <LogoAt slug="nasdaq" t={t} at={bNdq} x={1340} y={250} h={64} />
    <div style={{ position: "absolute", inset: 0, opacity: rp(t, bNdq + 0.2, 0.4) }}><Svg><Lb x={1340} y={330} s="Nasdaq-100" size={30} c={W(0.8)} /></Svg></div>
  </>;
};

// guess · two empty dashed paths whose ends wander (unknown) + a "?"
export const Guess03: React.FC<{ t: number; bPlain: number }> = ({ t, bPlain }) => {
  const x0 = 380, x1 = 1440, y0 = 720; const e = rp(t, 0.1, 1.2, EIO);
  const end = (k: number) => 420 + 150 * Math.sin(t * 1.7 + k * 2.4);
  const ln = (k: number) => `M${x0},${y0} C${x0 + 400},${y0 - 40} ${x1 - 400},${end(k) + 60} ${x1},${end(k)}`;
  return <Svg>
    <line x1={x0 - 20} x2={x1 + 20} y1={y0} y2={y0} stroke={W(0.4)} />
    {dr(ln(0), e, GOLD, 2.4, { strokeDasharray: "10 10" })}{dr(ln(1), e, POS, 2.4, { strokeDasharray: "10 10" })}
    <g opacity={rp(t, 0.6, 0.4)}><Lb x={x1 + 30} y={end(0) + 10} s="QYLD" size={30} c={GOLD} a="start" /></g>
    <g opacity={rp(t, bPlain, 0.4)}><Lb x={x1 + 30} y={end(1) + 10} s="Nasdaq" size={30} c={POS} a="start" /></g>
    <circle cx={x0} cy={y0} r={8} fill="#fff" />
    <QMark t={t} x={720} y={330} size={240} at={0.3} fs={false} />
  </Svg>;
};

// n86/qqq/k10/k93 · QYLD 8.6% / yr after fees vs QQQ 19.0%: $10,000 (Dec 2013) → $28,876 vs $93,754 (endpoints exact; CASH on k93)
export const Qqq03: React.FC<{ t: number; q: [number, number]; bFees: number; n: [number, number]; bQQQ: number; k10: [number, number]; e1: [number, number]; bK93: number; e2: [number, number] }> =
  ({ t, q, bFees, n, bQQQ, k10, e1, bK93, e2 }) => {
  const Y = 12.9, MM = 9.7, x0 = 300, x1 = 1380, yB = 800, hP = 600; const [ax, ay] = growthEnd(SRC.qyld.perYear, Y, x1, yB, hP, MM); const [bx, by] = growthEnd(SRC.qyld.qqqPerYear, Y, x1, yB, hP, MM);
  const v1 = count(t, e1[0], e1[1] - e1[0], SRC.qyld.end, SRC.qyld.start), v2 = count(t, e2[0], e2[1] - e2[0], SRC.qyld.qqqEnd, SRC.qyld.start);
  const r1 = count(t, q[0], Math.max(0.3, q[1] - q[0]), SRC.qyld.perYear), r2 = count(t, n[0], Math.max(0.3, n[1] - n[0]), SRC.qyld.qqqPerYear);
  const gap = rp(t, bK93, 0.7, EIO);
  return <Svg>
    <line x1={x0 - 20} x2={x1 + 20} y1={yB} y2={yB} stroke={W(0.45)} strokeWidth={1.4} />
    {Array.from({ length: 14 }, (_, i) => <line key={i} x1={lerp(x0, x1, i / Y)} x2={lerp(x0, x1, i / Y)} y1={yB} y2={yB + 8} stroke={W(0.4)} />).slice(0, 13)}
    <Lb x={x0} y={yB + 50} s={SRC.qyld.since} size={30} c={W(0.75)} /><Lb x={x1} y={yB + 50} s="today" size={28} c={W(0.6)} />
    <Growth rate={SRC.qyld.perYear} years={Y} x0={x0} x1={x1} yBase={yB} hPx={hP} maxMult={MM} c={GOLD} e={rp(t, q[0] - 0.3, 1.4, EIO)} />
    {t >= n[0] - 0.3 && <Growth rate={SRC.qyld.qqqPerYear} years={Y} x0={x0} x1={x1} yBase={yB} hPx={hP} maxMult={MM} c={POS} e={rp(t, n[0] - 0.3, 1.2, EIO)} />}
    {/* rates */}
    <g opacity={rp(t, q[0], 0.3)}><Lb x={x0 + 40} y={430} s={rateLab(r1)} size={46} c={GOLD} a="start" w={400} /><Lb x={x0 + 40} y={474} s="QYLD" size={28} c={W(0.75)} a="start" /></g>
    <g opacity={rp(t, bFees, 0.4)}><Pill x={x0 + 360} y={466} s="after fees" size={26} bg={GOLD} /></g>
    <g opacity={rp(t, n[0], 0.3)}><Lb x={x0 + 40} y={250} s={rateLab(r2)} size={46} c={POS} a="start" w={400} /></g>
    <g opacity={rp(t, bQQQ, 0.3)}><Lb x={x0 + 40} y={294} s="QQQ · plain Nasdaq" size={28} c={W(0.75)} a="start" /></g>
    {/* $10,000 start */}
    <g opacity={rp(t, k10[0], 0.3)}><circle cx={x0} cy={yB} r={9} fill="#fff" /><Rings x={x0} y={yB} t={t} at={k10[1]} c="#fff" R={120} /><Lb x={x0} y={yB - 30} s={money(SRC.qyld.start)} size={34} c="#fff" /></g>
    {/* endpoints */}
    <g opacity={rp(t, e1[0], 0.3)}><circle cx={ax} cy={ay} r={8} fill={GOLD} /><Lb x={ax + 28} y={ay + 16} s={money(Math.round(v1))} size={52} c={GOLD} a="start" w={400} /></g>
    {t >= bK93 && <><circle cx={bx} cy={by} r={9} fill={POS} /><Hit x={bx} y={by} t={t} at={bK93} c={POS} R={280} /></>}
    <g opacity={rp(t, e2[0], 0.3)}><Lb x={bx + 28} y={by + 18} s={money(Math.round(v2))} size={60} c={POS} a="start" w={400} /></g>
    {gap > 0 && <g opacity={gap}>{dr(`M${x1 + 6},${ay - 14} L${x1 + 6},${by + 14}`, gap, W(0.6), 2, { strokeDasharray: "3 7" })}<line x1={x1 - 6} x2={x1 + 18} y1={ay - 14} y2={ay - 14} stroke={W(0.6)} /><line x1={x1 - 6} x2={x1 + 18} y1={by + 14} y2={by + 14} stroke={W(0.6)} /></g>}
  </Svg>;
};

// share/paid · the share $25.04 → $18.28 (straight line between the two real prices) and the $28.54 paid out (stack of monthly coins)
export const Share03: React.FC<{ t: number; b25: number; b18: [number, number]; bPaid: number; b2854: number }> = ({ t, b25, b18, bPaid, b2854 }) => {
  const x0 = 300, x1 = 1060; const Y = (p: number) => 760 - (p - 14) * 30; const el = rp(t, b18[0] - 0.6, b18[1] - b18[0] + 0.6, EIO);
  const v = count(t, bPaid, Math.max(0.3, b2854 - bPaid), SRC.qyld.paidOut); const nC = Math.round(12 * rp(t, bPaid - 0.2, b2854 - bPaid + 0.6, EIO));
  return <Svg>
    <line x1={x0 - 30} x2={x1 + 30} y1={780} y2={780} stroke={W(0.4)} />
    <Lb x={x0} y={830} s={SRC.qyld.since} size={28} c={W(0.7)} /><Lb x={x1} y={830} s="today" size={28} c={W(0.6)} />
    <g opacity={rp(t, 0, 0.4)}><Pill x={x0 + 40} y={200} s="QYLD share" size={30} /></g>
    <g opacity={rp(t, b25, 0.3)}><circle cx={x0} cy={Y(SRC.qyld.px0)} r={9} fill="#fff" /><Lb x={x0 - 24} y={Y(SRC.qyld.px0) + 14} s={`$${SRC.qyld.px0.toFixed(2)}`} size={44} c="#fff" a="end" w={400} /></g>
    {el > 0 && <Glow d={`M${x0},${Y(SRC.qyld.px0)} L${x1},${Y(SRC.qyld.px1)}`} c={NEG} sw={3} e={el} />}
    {t >= b18[1] && <g transform={`translate(${x1 + 24},${Y(SRC.qyld.px1) + 64}) scale(${slam(t, b18[1])})`}><Lb x={0} y={0} s={`$${SRC.qyld.px1.toFixed(2)}`} size={56} c={NEG} a="middle" w={400} /></g>}
    {/* paid out: stack of monthly coins */}
    {Array.from({ length: nC }, (_, i) => <ellipse key={i} cx={1460} cy={760 - i * 26} rx={70} ry={14} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2} />)}
    <g opacity={rp(t, bPaid, 0.3)}><Lb x={1460} y={260} s={`$${v.toFixed(2)}`} size={110} c={GOLD} w={300} /><Lb x={1460} y={310} s="paid out" size={30} c={W(0.8)} /></g>
    <Rings x={1460} y={220} t={t} at={b2854} c={GOLD} R={220} />
  </Svg>;
};

// mail/joke · part of the yield is your own money, mailed back every month: an envelope orbiting from the fund ring to your wallet ring; the fee on the envelope
const Env: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = "#fff", o = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><rect x={-34} y={-22} width={68} height={44} rx={4} fill="rgba(4,9,13,0.75)" stroke={c} strokeWidth={2} /><path d="M-34,-22 L0,6 L34,-22" fill="none" stroke={c} strokeWidth={2} /></g>;
export const Mail03: React.FC<{ t: number; bOwn: number; bMailed: number; bMonth: number; bSav: number; bCharges: number; bEnv: number }> = ({ t, bOwn, bMailed, bMonth, bSav, bCharges, bEnv }) => {
  const A = [560, 500] as const, B = [1360, 500] as const; const em = rp(t, bMailed, 1.4, EIO);
  const arcPt = (u: number) => { const a = Math.PI * (1 - u); return [960 + Math.cos(a) * 400, 500 - Math.sin(a) * 260] as const; };
  const out = rp(t, bOwn, 1, EIO); const fee = rp(t, bCharges, 0.4);
  const [ex, ey] = arcPt(1 - em);
  return <Svg>
    <TickRing x={A[0]} y={A[1]} r={120} t={t} n={40} major={4} c={TEAL} e={rp(t, 0, 0.8, EIO)} />
    <Lb x={A[0]} y={A[1] + 12} s="you" size={36} c={TEAL} />
    <TickRing x={B[0]} y={B[1]} r={120} t={t} n={40} major={4} c={GOLD} e={rp(t, 0.2, 0.8, EIO)} spin={-4} />
    <Lb x={B[0]} y={B[1] + 12} s="QYLD" size={36} c={GOLD} />
    {/* your money goes in (lower arc) */}
    {out > 0 && <Glow d={`M${A[0] + 120},${A[1] + 40} Q960,${A[1] + 260} ${B[0] - 120},${B[1] + 40}`} c={TEAL} sw={2} e={out} o={0.8} />}
    <g opacity={rp(t, bOwn, 0.4)}><Lb x={960} y={A[1] + 230} s="your own money" size={30} c={TEAL} /></g>
    {/* the envelope back (upper arc) */}
    {em > 0 && dr(path(Array.from({ length: 41 }, (_, i) => arcPt(1 - (i / 40) * em))), 1, W(0.4), 1.6, { strokeDasharray: "4 8" })}
    {em > 0 && <Env x={ex} y={ey} c={fee > 0 ? NEG : "#fff"} s={1 + 0.15 * (slam(t, bEnv) > 0 ? slam(t, bEnv) - 1 : 0)} />}
    <g opacity={rp(t, bMailed + 0.3, 0.4)}><Lb x={960} y={190} s="mailed back" size={30} c={W(0.8)} /></g>
    <g opacity={rp(t, bMonth, 0.4)}><TickRing x={A[0]} y={A[1]} r={170} t={t} n={12} major={1} c={W(0.6)} e={rp(t, bMonth, 0.7, EIO)} spin={30} /><Lb x={A[0]} y={A[1] + 230} s="every month" size={28} c={W(0.7)} /></g>
    <g opacity={rp(t, bSav, 0.4)}><Pill x={960} y={830} s="savings account?" size={32} /></g>
    {fee > 0 && <g opacity={fee}><Lb x={ex + 56} y={ey - 30} s="− fee" size={30} c={NEG} a="start" /></g>}
    <Rings x={ex} y={ey} t={t} at={bEnv} c={NEG} R={140} />
  </Svg>;
};

// covid/fell/jump/n235 · 2020: S&P −34% then +46% in 6 months (two straight segments); covered call keeps ≈ the same fall (dashed, unlabelled), rebounds +23.5%
export const Covid03: React.FC<{ t: number; b2020: number; b34: [number, number]; bCov: number; b46: [number, number]; bSix: number; b235: [number, number]; bWhole: number }> = ({ t, b2020, b34, bCov, b46, bSix, b235, bWhole }) => {
  const Y = (lv: number) => 900 - lv * 6; const p0 = [360, Y(100)] as const, p1 = [700, Y(100 + SRC.covid.spxFall)] as const;
  const lvS = (100 + SRC.covid.spxFall) * (1 + SRC.covid.spxRebound / 100), lvC = (100 + SRC.covid.spxFall) * (1 + SRC.covid.ccRebound / 100);
  const p2 = [1400, Y(lvS)] as const, p3 = [1400, Y(lvC)] as const;
  const eF = rp(t, b34[0] - 0.4, b34[1] - b34[0] + 0.4, EIO), eC = rp(t, bCov, 1, EIO), eS = rp(t, b46[0] - 0.4, b46[1] - b46[0] + 0.4, EIO), eR = rp(t, b235[0] - 0.4, b235[1] - b235[0] + 0.4, EIO);
  const v34 = count(t, b34[0], Math.max(0.3, b34[1] - b34[0]), SRC.covid.spxFall), v46 = count(t, b46[0], Math.max(0.3, b46[1] - b46[0]), SRC.covid.spxRebound), v235 = count(t, b235[0], Math.max(0.3, b235[1] - b235[0]), SRC.covid.ccRebound);
  const sh = shake(t, b34[1], 10);
  return <Svg><g transform={`translate(${sh},0)`}>
    <g opacity={rp(t, 0, 0.4)}><Lb x={960} y={150} s="why the lag?" size={30} c={W(0.7)} /></g>
    {t >= b2020 && <g transform={`translate(${p0[0]},${p0[1] - 60}) scale(${slam(t, b2020)})`}><Big x={0} y={0} s="2020" size={110} c="#fff" /></g>}
    <line x1={p0[0] - 40} x2={1480} y1={p0[1]} y2={p0[1]} stroke={W(0.2)} strokeDasharray="3 9" />
    <line x1={p1[0]} x2={1480} y1={p1[1]} y2={p1[1]} stroke={W(0.15)} strokeDasharray="3 9" />
    {eF > 0 && <Glow d={`M${p0[0]},${p0[1]} L${p1[0]},${p1[1]}`} c={NEG} sw={3} e={eF} />}
    {eC > 0 && dr(`M${p0[0] + 12},${p0[1] + 6} L${p1[0] + 12},${p1[1] - 6}`, eC, GOLD, 2.4, { strokeDasharray: "10 8" })}
    <g opacity={rp(t, b34[0], 0.3)}><Lb x={p1[0] - 30} y={p1[1] + 70} s={pct(v34, 0)} size={72} c={NEG} a="end" w={300} /><Lb x={p1[0] - 30} y={p1[1] + 110} s="S&P 500" size={28} c={W(0.7)} a="end" /></g>
    <g opacity={rp(t, bCov, 0.4)}><Pill x={1000} y={230} s="covered call ≈ same fall" size={28} bg={GOLD} /></g>
    <Rings x={p1[0]} y={p1[1]} t={t} at={bWhole} c={NEG} R={160} />
    {eS > 0 && <Glow d={`M${p1[0]},${p1[1]} L${p2[0]},${p2[1]}`} c={POS} sw={3} e={eS} />}
    <g opacity={rp(t, b46[0], 0.3)}><Lb x={p2[0] + 30} y={p2[1] + 20} s={pct(v46, 0, "+")} size={72} c={POS} a="start" w={300} /></g>
    <g opacity={rp(t, bSix, 0.4)}>{dr(`M${p1[0]},${p1[1] + 60} L${p2[0]},${p1[1] + 60}`, rp(t, bSix, 0.6), W(0.5), 1.6)}<Lb x={(p1[0] + p2[0]) / 2} y={p1[1] + 100} s="6 months" size={30} c={W(0.8)} /></g>
    {eR > 0 && dr(`M${p1[0]},${p1[1]} L${p3[0]},${p3[1]}`, eR, GOLD, 3, { strokeDasharray: "12 8" })}
    <g opacity={rp(t, b235[0], 0.3)}><Lb x={p3[0] + 30} y={p3[1] + 64} s={pct(v235, 1, "+")} size={64} c={GOLD} a="start" w={300} /><Lb x={p3[0] + 30} y={p3[1] + 102} s="covered call" size={28} c={W(0.7)} a="start" /></g>
    {t >= b235[1] && <><path d={`M${p1[0]},${p1[1]} L${p2[0]},${p2[1]} L${p3[0]},${p3[1]} Z`} fill={TEAL} fillOpacity={0.1 * rp(t, b235[1], 0.5)} /><Rings x={p3[0]} y={p3[1]} t={t} at={b235[1]} c={GOLD} R={160} /></>}
  </g></Svg>;
};

// rent/tenant · renting out your house: a thin house on the strike line; prices rise; the tenant (TEAL) buys it at last year's price
export const Rent03: React.FC<{ t: number; bHouse: number; bUp: number; bTenant: number; bLast: number }> = ({ t, bHouse, bUp, bTenant, bLast }) => {
  const yK = 640, hx = 620; const up = rp(t, bUp, 1.2, EIO); const tk = rp(t, bTenant, 0.9, EIO);
  const house = (x: number, y: number, c: string, e: number, o = 1) => <g opacity={o}><Glow d={`M${x - 110},${y} L${x - 110},${y - 140} L${x},${y - 230} L${x + 110},${y - 140} L${x + 110},${y} Z M${x - 30},${y} L${x - 30},${y - 70} L${x + 30},${y - 70} L${x + 30},${y}`} c={c} sw={2.4} e={e} /></g>;
  const key = (x: number, y: number, c: string) => <g transform={`translate(${x},${y})`}><circle r={16} fill="none" stroke={c} strokeWidth={2.4} /><path d="M16,0 L60,0 M44,0 L44,14 M54,0 L54,10" fill="none" stroke={c} strokeWidth={2.4} strokeLinecap="round" /></g>;
  const kx = lerp(hx + 190, 1480, tk), ky = lerp(yK - 60, yK - 340 * up - 40, tk);
  return <Svg>
    <line x1={260} x2={1700} y1={yK} y2={yK} stroke={GOLD} strokeWidth={1.6} strokeDasharray="4 8" />
    <Lb x={250} y={yK + 10} s="strike" size={28} c={GOLD} a="end" />
    {house(hx, yK, W(0.9), rp(t, 0, 1.1, EIO))}
    <g opacity={rp(t, bHouse, 0.4)}>{key(kx, ky, tk > 0.5 ? TEAL : GOLD)}</g>
    {up > 0 && <><Glow d={`M${hx + 160},${yK} C${hx + 500},${yK - 20} ${1300},${yK - 200 * up} ${lerp(hx + 160, 1480, up)},${yK - 340 * up}`} c={POS} sw={2.6} e={up} />
      <g opacity={up}><Lb x={1240} y={yK - 150} s="prices go up" size={30} c={POS} a="start" /></g></>}
    <g opacity={rp(t, bTenant, 0.4)}><circle cx={1480} cy={yK - 400} r={14} fill={TEAL} /><Lb x={1480} y={yK - 440} s="tenant" size={30} c={TEAL} /></g>
    <g opacity={rp(t, bLast, 0.4)}><Pill x={hx} y={yK + 70} s="last year's price" size={32} bg={GOLD} />
      {dr(`M1480,${yK} L1480,${yK - 330}`, rp(t, bLast, 0.6), TEAL, 2, { strokeDasharray: "3 7" })}<Lb x={1520} y={yK - 160} s="the rally" size={28} c={TEAL} a="start" /></g>
  </Svg>;
};

// tier/top/n106/almost/slow · the tier board: chip 0 (far-out call 10.6%) lands in the top tier [DING]; then chips 1, 2 in "costs you money slowly"
export const TierA03: React.FC<{ t: number; bTop: number; bBest: number }> = ({ t, bTop, bBest }) =>
  <Board t={t} land={[[0, bTop]]} hl={t >= bTop ? 0 : -1} hero={0.4}>
    <Hit x={890} y={250} t={t} at={bTop} c={POS} R={240} />
    <g opacity={rp(t, bBest, 0.4)}><Pill x={1290} y={250} s="#1 in this video" size={30} bg={POS} /></g>
  </Board>;
export const Vs03: React.FC<{ t: number; b106: number; b113: number; bLess: number }> = ({ t, b106, b113, bLess }) =>
  <Cmp t={t} id="v03" years={37} from="1989" maxMult={MM37} lines={[
    { rate: SRC.spx.since1989, c: POS, bDraw: 0.2, bLand: b113, tag: "doing nothing" },
    { rate: SRC.cc.d30, c: GOLD, bDraw: 0, bLand: b106, tag: "far-out call" },
  ]}>
    <g opacity={rp(t, bLess, 0.4)}><Pill x={600} y={300} s="less volatility" size={32} bg={GOLD} /></g>
  </Cmp>;
export const TierB03: React.FC<{ t: number; bAlmost: number; bClassic: number; bQ: number; bCosts: number }> = ({ t, bAlmost, bClassic, bQ, bCosts }) =>
  <Board t={t} show={[0]} land={[[1, bClassic], [2, bQ]]} hl={t >= bCosts ? 1 : t >= bAlmost ? 0 : -1} hero={-1}>
    <TollGate x={1760} y={330} s={0.32} t={t} e={rp(t, bCosts, 0.6)} />
  </Board>;

// hook · selling the call gives away the rally; the short call flips to the other side (short put) + "?"
export const Hook03: React.FC<{ t: number; bAway: number; bOther: number; bWhat: number }> = ({ t, bAway, bOther, bWhat }) => {
  const u = rp(t, bOther - 0.3, 1.0, EIO); const f = (S: number) => 0.2 - mx(S * (1 - 2 * u)); const ea = rp(t, bAway, 0.7, EIO);
  return <Svg>
    <Curve t={t} f={f} id="k03" x={860} y={520} w={1000} sc={300} mono={GOLD} e={rp(t, 0, 0.9, EIO)} />
    {ea > 0 && u < 0.5 && <g opacity={1 - u * 2}><Glow d={`M${SX(860, 1000, 0.1)},${520 - 0.2 * 300} L${SX(860, 1000, 1)},${520 - 1.1 * 300 + 60}`} c={TEAL} sw={2.2} e={ea} /><Lb x={SX(860, 1000, 1) - 30} y={170} s="rally → buyer" size={30} c={TEAL} a="end" /></g>}
    <g opacity={rp(t, 0.2, 0.4) * (1 - u)}><Pill x={860} y={760} s="sell a call" size={32} bg={GOLD} /></g>
    <g opacity={u}><Pill x={860} y={760} s="sell a put?" size={32} bg={GOLD} /></g>
    <QMark t={t} x={1580} y={330} size={240} at={bWhat} fs={false} />
  </Svg>;
};
export { C };
