// OPT v1 · 02_setup — one minute of options. Stopwatch ring; long call (strike, expiry); mirrored into the long put; the premium coin
// buyer → seller; the seller's flipped payoff with the coral risk; Scholes + Merton + Nobel; "almost every strategy sells options";
// small premiums vs one big payout (uniform illustrative ticks, no values); "buyers overpay?"; the hero S&P compound line 11.3%/yr
// since 1989 (SRC.spx.since1989, 37 years → 2026); eight payoff glyphs in a ring; the tier board intro; strategy 1 pays monthly.
// Printed numbers: 1 minute · S&P 500 · 1989 / 2026 · 11.3% / yr · 8 · strategy 1 of 8. All payoff shapes are geometry.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, path, TickRing, W, rp, lerp, c01, EIO, EZ, GOLD, TEAL, POS, NEG, C, display, Payoff, PAYOFF, PayoffKind, Growth, growthPts } from "../motifs";
import { QMark, Board } from "../story";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { MonthRing } from "../../bots/figs/01";
import { SRC } from "../data";

// shared payoff frame (one big diagram, centre 960 / 500)
const PX = 960, PY = 500, PW = 1100, PH = 520;
const kOf = (kind: PayoffKind, h = PH) => { const f = PAYOFF[kind]; let a = 0; for (let i = 0; i <= 160; i++) a = Math.max(a, Math.abs(f(-1 + i / 80))); return (h * 0.44) / a; };
const sx = (S: number) => PX + S * (PW / 2);

// ── a · "One minute of options": a 60-tick stopwatch ring sweeps once; a payoff axis draws under it.  b = [minute]
export const OneMinute: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const sw = rp(t, b[0], 1.6, (x) => x);
  return <Svg>
    <Rings x={960} y={430} t={t} at={0} c={C.peach} R={420} n={3} />
    <TickRing x={960} y={430} r={250} t={0} n={60} major={5} c={W(0.55)} spin={0} />
    <circle cx={960} cy={430} r={250} fill="none" stroke={C.peach} strokeWidth={3} pathLength={1} strokeDasharray={`${sw} 1`} transform="rotate(-90 960 430)" />
    <g transform={`rotate(${-90 + sw * 360} 960 430)`}><line x1={960} y1={430} x2={1190} y2={430} stroke={C.peach} strokeWidth={2.4} strokeLinecap="round" /></g>
    <rect x={940} y={150} width={40} height={22} rx={6} fill="none" stroke={W(0.6)} strokeWidth={2} />
    <Big x={960} y={480} s="1" size={150} o={rp(t, 0.05, 0.3)} />
    <Lb x={960} y={540} s="minute" size={34} c={W(0.8)} o={rp(t, b[0], 0.3)} />
    <g opacity={rp(t, 0.6, 0.4)}>{dr(`M${PX - PW / 2 - 30},800 L${PX + PW / 2 + 30},800`, rp(t, 0.6, 1.0, EIO), W(0.45), 1.4)}</g>
    <Pill x={960} y={870} s="options" size={34} o={rp(t, 0.7, 0.3)} />
  </Svg>;
};

// ── call · the right to buy the S&P 500 at the strike until a date.  b = [right, s&p, fixed, strike, until]
export const CallRight: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const k = rp(t, b[2] - 0.1, 0.4); const ex = rp(t, b[4] - 0.1, 0.5);
  return <Svg>
    <Payoff t={t} kind="longCall" id="o02call" x={PX} y={PY} w={PW} h={PH} e={rp(t, 0.1, 1.1, EIO)} />
    <Pill x={340} y={180} s="CALL" bg={TEAL} size={40} o={rp(t, 0, 0.3)} />
    <Lb x={340} y={250} s="right to buy" size={30} c={W(0.8)} o={rp(t, b[0] - 0.1, 0.3)} />
    <Pill x={1480} y={760} s="S&P 500" size={32} o={rp(t, b[1] - 0.1, 0.3)} />
    <g opacity={k}><line x1={PX} x2={PX} y1={PY - 260} y2={PY + 80} stroke="#fff" strokeWidth={2} strokeDasharray="6 8" />
      <circle cx={PX} cy={PY} r={9} fill="#fff" /></g>
    <Pill x={PX} y={PY + 120} s="strike" size={34} o={rp(t, b[3] - 0.1, 0.3)} />
    {b[3] > 0 && <Rings x={PX} y={PY} t={t} at={b[3]} c="#fff" R={200} n={2} />}
    <g opacity={ex}><TickRing x={1560} y={250} r={64} t={0} n={30} major={5} c={W(0.6)} spin={0} e={ex} />
      <circle cx={1560} cy={250} r={64} fill="none" stroke={C.peach} strokeWidth={3} pathLength={1} strokeDasharray={`${rp(t, b[4], 1.2)} 1`} transform="rotate(-90 1560 250)" />
      <Pill x={1560} y={360} s="until a date" size={28} /></g>
  </Svg>;
};

// ── put · the call mirrors into the put (right to sell at the strike).  b = [sell, strike]
export const PutMirror: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const m = rp(t, 0.1, 0.9, EIO); const scx = lerp(1, -1, m);
  return <Svg>
    <g transform={`translate(${PX},0) scale(${scx === 0 ? 0.001 : scx},1) translate(${-PX},0)`}>
      <Payoff t={t + 1} kind="longCall" id="o02put" x={PX} y={PY} w={PW} h={PH} /></g>
    <line x1={PX} x2={PX} y1={PY - 260} y2={PY + 80} stroke="#fff" strokeWidth={2} strokeDasharray="6 8" opacity={0.8} />
    <circle cx={PX} cy={PY} r={9} fill="#fff" />
    <Pill x={1580} y={180} s="PUT" bg={NEG} size={40} o={rp(t, 0.5, 0.3)} />
    <Lb x={1580} y={250} s="right to sell" size={30} c={W(0.8)} o={rp(t, b[0] - 0.1, 0.3)} />
    <Pill x={PX} y={PY + 120} s="strike" size={34} o={0.6 + 0.4 * rp(t, b[1] - 0.1, 0.3)} />
    {b[1] > 0 && <Rings x={PX} y={PY} t={t} at={b[1]} c="#fff" R={200} n={2} />}
    <Pill x={340} y={180} s="CALL" bg={TEAL} size={30} o={0.4 * (1 - m) + 0.2} />
  </Svg>;
};

// ── prem · the buyer pays for the right: a coin arcs buyer (TEAL) → seller (GOLD); "premium".  b = [pays, premium]
export const Premium: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const u = rp(t, b[0] - 0.1, 1.3, EIO); const x = lerp(560, 1360, u), y = 460 - Math.sin(u * Math.PI) * 260; const land = t >= b[0] + 1.2;
  return <Svg>
    {[[560, TEAL, "BUYER"], [1360, GOLD, "SELLER"]].map(([cx, col, s], i) => <g key={i} opacity={rp(t, i * 0.15, 0.4)}>
      <TickRing x={cx as number} y={460} r={110} t={t} n={48} major={4} c={col as string} spin={i ? -6 : 6} />
      <circle cx={cx as number} cy={460} r={22} fill={col as string} />
      <Lb x={cx as number} y={650} s={s as string} size={32} c={col as string} /></g>)}
    {dr(`M560,460 Q960,${460 - 520} 1360,460`, u, W(0.3), 1.6, { strokeDasharray: "4 8" })}
    <g opacity={rp(t, b[0] - 0.2, 0.2)}><circle cx={x} cy={y} r={34} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={3} />
      <circle cx={x} cy={y} r={22} fill="none" stroke={GOLD} strokeWidth={1.5} strokeOpacity={0.6} /></g>
    {land && <Rings x={1360} y={460} t={t} at={b[0] + 1.2} c={GOLD} R={240} n={2} />}
    <Pill x={960} y={820} s="premium" bg={GOLD} size={40} o={rp(t, b[1] - 0.1, 0.3)} />
  </Svg>;
};

// ── seller · the seller collects the premium and takes the risk: the put payoff flips upside down (short put), coral risk shaded.
//   b = [collects, risk]
export const SellerRisk: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const fl = rp(t, 0.05, 0.8, EIO); const sy = lerp(1, -1, fl); const rk = rp(t, b[1] - 0.15, 0.5); const pulse = 0.7 + 0.3 * Math.sin(t * 6);
  const k = kOf("shortPut"); const f = PAYOFF.shortPut;
  const loss = Array.from({ length: 41 }, (_, i) => { const S = -1 + (0.8 * i) / 40; return [sx(S), PY - f(S) * k] as const; });
  const region = `${path(loss)} L${sx(-0.2)},${PY} L${sx(-1)},${PY} Z`;
  return <Svg>
    <g transform={`translate(0,${PY}) scale(1,${sy === 0 ? 0.001 : sy}) translate(0,${-PY})`}>
      <Payoff t={t + 1} kind="longPut" id="o02sell" x={PX} y={PY} w={PW} h={PH} mono={fl > 0.5 ? GOLD : NEG} /></g>
    {rk > 0 && <path d={region} fill={NEG} fillOpacity={0.18 * rk * pulse} stroke={NEG} strokeOpacity={0.7 * rk} strokeWidth={2} />}
    <Pill x={1580} y={180} s="SELLER" bg={GOLD} size={40} o={rp(t, 0.4, 0.3)} />
    <g opacity={rp(t, b[0] - 0.1, 0.4)}><circle cx={sx(0.55)} cy={PY - f(0.55) * k - 60} r={26} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={3} />
      <Lb x={sx(0.55)} y={PY - f(0.55) * k - 110} s="collects" size={30} c={GOLD} /></g>
    <Pill x={sx(-0.62)} y={PY + 300} s="risk" bg={NEG} size={38} o={rk} />
  </Svg>;
};

// ── nobel · Myron Scholes + Robert Merton + the Nobel prize, "what that right is worth" (the Black–Scholes formula as thin text).
//   b = [robert, nobel, working]  (people/logo are HTML overlays drawn by the act on top of this svg)
export const NobelFormula: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const f = rp(t, b[2] - 0.1, 0.6);
  return <Svg>
    {[1, 2, 3].map((k) => <circle key={k} cx={960} cy={360} r={150 + k * 90} fill="none" stroke={C.peach} strokeOpacity={0.12} strokeDasharray={k % 2 ? "2 9" : undefined} transform={`rotate(${t * (k % 2 ? 6 : -6)} 960 360)`} />)}
    <g opacity={f}><text x={960} y={830} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={52}>
      C = S·N(d<tspan baselineShift="sub" fontSize={32}>1</tspan>) − K·e<tspan baselineShift="super" fontSize={32}>−rT</tspan>·N(d<tspan baselineShift="sub" fontSize={32}>2</tspan>)</text></g>
    <Pill x={960} y={920} s="what the right is worth" size={28} o={rp(t, b[2] + 0.6, 0.3)} />
  </Svg>;
};

// ── most · almost every strategy the internet sells is a way of SELLING options: 8 payoff glyphs turn GOLD (seller).  b = [internet, selling]
const GRID: PayoffKind[] = ["coveredCall", "csp", "protPut", "condor", "fly", "putSpread", "shortStraddle", "shortCall"];
export const AllSell: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const g = rp(t, b[1] - 0.1, 0.5);
  return <Svg>
    {GRID.map((kind, i) => { const x = 330 + (i % 4) * 420, y = 300 + Math.floor(i / 4) * 330; const e = rp(t, 0.1 + i * 0.12, 0.6, EIO);
      return <g key={kind} opacity={rp(t, 0.1 + i * 0.12, 0.3)}>
        <Payoff t={t} kind={kind} id={`o02g${i}`} x={x} y={y} w={300} h={200} e={e} sw={2.2} o={1 - g} />
        {g > 0 && <Payoff t={t} kind={kind} id={`o02h${i}`} x={x} y={y} w={300} h={200} sw={2.4} mono={GOLD} o={g} axis={false} />}
        {t >= b[1] && <Rings x={x} y={y} t={t} at={b[1] + i * 0.05} c={GOLD} R={150} n={1} />}
      </g>; })}
    <Pill x={960} y={140} s="what the internet sells" size={30} o={rp(t, b[0] - 0.1, 0.3) * (1 - g)} />
    <Pill x={960} y={140} s="selling options" bg={GOLD} size={38} o={g} />
  </Svg>;
};

// ── small / big · a sawtooth of many tiny equal mint ticks ("small premium") and, now and then, one big coral drop ("big payout").
//   Uniform illustrative steps — no values.  b = [premium, every, big, payout]
export const SmallBig: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const N = 46, x0 = 220, dx = 30, step = 7, y0 = 640; const n = Math.min(N, Math.floor(rp(t, 0.05, b[2] - 0.2, (x) => x) * N));
  const drop = rp(t, b[2] - 0.05, 0.45, EIO); const pts: [number, number][] = [[x0, y0]]; let y = y0;
  for (let i = 0; i < n; i++) { const x = x0 + i * dx; pts.push([x + dx * 0.15, y - step]); y -= step; pts.push([x + dx, y]); }
  const xe = x0 + n * dx; const yd = y + drop * 420;
  if (drop > 0) pts.push([xe + 8, yd]);
  return <Svg>
    <line x1={x0 - 30} x2={1720} y1={y0} y2={y0} stroke={W(0.3)} strokeWidth={1.2} />
    <Glow d={path(pts.slice(0, drop > 0 ? -1 : undefined))} c={POS} sw={2.6} />
    {Array.from({ length: n }, (_, i) => <line key={i} x1={x0 + i * dx + dx * 0.15} x2={x0 + i * dx + dx * 0.15} y1={y0 - i * step} y2={y0 - (i + 1) * step} stroke={POS} strokeWidth={3} opacity={i === n - 1 ? 1 : 0.7} />)}
    {drop > 0 && <Glow d={`M${xe},${y} L${xe + 8},${yd}`} c={NEG} sw={4} />}
    {drop > 0 && <circle cx={xe + 8} cy={yd} r={10} fill={NEG} />}
    {t >= b[2] && <Rings x={xe + 8} y={yd} t={t} at={b[2] + 0.3} c={NEG} R={260} n={3} />}
    <g opacity={rp(t, b[1] - 0.1, 0.4) * (1 - drop)}>{dr(`M${x0 - 30},${y0 + 130} L1720,${y0 + 130}`, rp(t, b[1], 1.0), NEG, 1.6, { strokeDasharray: "6 10", strokeOpacity: 0.6 })}</g>
    <Pill x={520} y={250} s="small premium" bg={POS} size={34} o={rp(t, b[0] - 0.1, 0.3)} />
    <Lb x={520} y={320} s="most of the time" size={28} c={W(0.7)} o={rp(t, b[0] + 0.6, 0.3)} />
    <Pill x={Math.min(1600, xe + 8)} y={Math.min(880, yd + 70)} s="big payout" bg={NEG} size={36} o={rp(t, b[3] - 0.05, 0.3)} />
  </Svg>;
};

// ── only · "only works if buyers pay too much": a balance beam, paid vs worth; it tips on "much".  b = [buyers, much]
export const Overpay: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const a = -9 * rp(t, b[1] - 0.2, 0.6, EIO); const cx = 960, cy = 420, L = 420;
  const pan = (s: number) => { const r = (a * Math.PI) / 180; return [cx + s * L * Math.cos(r), cy + s * L * Math.sin(r)] as const; };
  const [lx, ly] = pan(-1), [rx, ry] = pan(1);
  return <Svg>
    <path d={`M${cx - 70},760 L${cx},${cy} L${cx + 70},760`} fill="none" stroke={W(0.5)} strokeWidth={2} />
    <Glow d={`M${lx},${ly} L${rx},${ry}`} c="#fff" sw={2.4} e={rp(t, 0, 0.6, EIO)} />
    <circle cx={cx} cy={cy} r={8} fill="#fff" />
    {[[lx, ly, TEAL, "price paid", 1.3], [rx, ry, W(0.8), "fair value", 1]].map(([x, y, col, s, sc], i) => <g key={i} opacity={rp(t, 0.2 + i * 0.15, 0.4)}>
      <line x1={x as number} x2={x as number} y1={y as number} y2={(y as number) + 120} stroke={W(0.4)} strokeWidth={1.4} />
      <path d={`M${(x as number) - 110},${(y as number) + 120} Q${x},${(y as number) + 190} ${(x as number) + 110},${(y as number) + 120} Z`} fill="none" stroke={col as string} strokeWidth={2.4} />
      <circle cx={x as number} cy={(y as number) + 100} r={22 * (sc as number)} fill="none" stroke={col as string} strokeWidth={2.4} />
      <Lb x={x as number} y={(y as number) + 240} s={s as string} size={30} c={col as string} /></g>)}
    <Pill x={960} y={200} s="buyers overpay?" bg={TEAL} size={38} o={rp(t, b[0] - 0.1, 0.3)} />
  </Svg>;
};

// ── yard · the yardstick: a ruler of 37 year ticks draws on.  b = [yardstick]
export const Yardstick: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const e = rp(t, 0.05, 1.0, EIO); const n = SRC.pput.years;
  return <Svg>
    <rect x={260} y={470} width={1400 * e} height={90} rx={10} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2} />
    {Array.from({ length: n + 1 }, (_, i) => { const x = 260 + (i / n) * 1400; return i / n <= e ? <line key={i} x1={x} x2={x} y1={470} y2={470 + (i % 5 === 0 ? 50 : 26)} stroke={GOLD} strokeWidth={i % 5 === 0 ? 2.2 : 1.2} /> : null; })}
    <Pill x={960} y={360} s="the yardstick" bg={GOLD} size={38} o={rp(t, b[0] - 0.1, 0.3)} />
  </Svg>;
};

// ── sp / n113 · the hero: S&P 500 total return, compound line at 11.3% / yr from 1989 to 2026.  b = [dividends, nineteen, eleven]
const YRS = SRC.pput.years; const MM = Math.pow(1 + SRC.spx.since1989 / 100, YRS);
const GX0 = 300, GX1 = 1600, GYB = 780, GH = 520;
export const HeroLine: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const e = rp(t, b[0] - 0.3, b[2] - b[0] + 0.3, EIO); const pts = growthPts(SRC.spx.since1989, YRS, GX0, GX1, GYB, GH, MM); const k = Math.round(80 * e); const h = pts[k];
  const yr = rp(t, b[1] - 0.1, 0.4); const n = t >= b[2];
  return <Svg>
    <line x1={GX0 - 20} x2={GX1 + 40} y1={GYB} y2={GYB} stroke={W(0.45)} strokeWidth={1.4} />
    {Array.from({ length: YRS + 1 }, (_, i) => <line key={i} x1={GX0 + (i / YRS) * (GX1 - GX0)} x2={GX0 + (i / YRS) * (GX1 - GX0)} y1={GYB} y2={GYB + (i % 5 ? 7 : 14)} stroke={W(0.4)} strokeWidth={1} />)}
    <Lb x={GX0} y={GYB + 56} s="1989" size={34} c={yr > 0 ? POS : W(0.7)} o={0.6 + 0.4 * yr} />
    <Lb x={GX1} y={GYB + 56} s="2026" size={30} c={W(0.7)} />
    {yr > 0 && t < b[1] + 1 && <Rings x={GX0} y={GYB} t={t} at={b[1]} c={POS} R={160} n={2} />}
    <Growth rate={SRC.spx.since1989} years={YRS} x0={GX0} x1={GX1} yBase={GYB} hPx={GH} maxMult={MM} e={e} />
    {e > 0 && <circle cx={h[0]} cy={h[1]} r={9} fill={POS} />}
    <Pill x={520} y={200} s="S&P 500" size={38} o={rp(t, 0.15, 0.3)} />
    <Lb x={520} y={262} s="dividends reinvested" size={28} c={W(0.75)} o={rp(t, b[0] - 0.1, 0.3)} />
    <g transform={`translate(1080,420) scale(${n ? 0.9 + 0.1 * slam(t, b[2]) : 1}) translate(-1080,-420)`}>
      <Big x={1080} y={460} s={`${SRC.spx.since1989}%`} size={150} c={POS} o={rp(t, b[2] - 0.1, 0.25)} />
      <Lb x={1080} y={530} s="/ yr" size={40} c={POS} o={rp(t, b[2] + 0.2, 0.3)} /></g>
  </Svg>;
};

// ── hero · "That's doing nothing. It's the hero": the line glows, a pill rides it, rings on "hero".  b = [doing, hero]
export const HeroGlow: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const pts = growthPts(SRC.spx.since1989, YRS, GX0, GX1, GYB, GH, MM); const u = (t * 0.25) % 1; const p = pts[Math.round(u * 80)]; const g = rp(t, b[1] - 0.1, 0.5);
  const e = pts[80];
  return <Svg>
    <line x1={GX0 - 20} x2={GX1 + 40} y1={GYB} y2={GYB} stroke={W(0.45)} strokeWidth={1.4} />
    <Lb x={GX0} y={GYB + 56} s="1989" size={30} c={W(0.7)} /><Lb x={GX1} y={GYB + 56} s="2026" size={30} c={W(0.7)} />
    <Growth rate={SRC.spx.since1989} years={YRS} x0={GX0} x1={GX1} yBase={GYB} hPx={GH} maxMult={MM} sw={3 + 2 * g} />
    <circle cx={p[0]} cy={p[1]} r={8} fill="#fff" />
    <Lb x={1080} y={460} s={`${SRC.spx.since1989}% / yr`} size={56} c={POS} o={0.75} />
    <Pill x={720} y={300} s="doing nothing" bg={POS} size={40} o={rp(t, b[0] - 0.1, 0.3)} />
    {t >= b[1] && <Rings x={e[0]} y={e[1]} t={t} at={b[1]} c={POS} R={420} n={4} />}
    <g opacity={g}><circle cx={e[0]} cy={e[1]} r={16} fill={POS} /><circle cx={e[0]} cy={e[1]} r={34 + 4 * Math.sin(t * 4)} fill="none" stroke={POS} strokeWidth={2} />
      <Pill x={e[0] - 80} y={e[1] + 90} s="the hero" bg={GOLD} size={38} /></g>
  </Svg>;
};

// ── eight · eight strategies: one payoff glyph per strategy around a ring; "8" in the centre.  b = [strategies]
const EIGHT: (PayoffKind | "wheel")[] = ["coveredCall", "csp", "wheel", "protPut", "condor", "putSpread", "longStraddle", "shortStraddle"];
export const EightRing: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 460, R = 330;
  return <Svg>
    <TickRing x={cx} y={cy} r={R - 120} t={t} n={80} major={10} c={W(0.35)} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.18)} strokeDasharray="2 8" />
    <Big x={cx} y={cy + 60} s="8" size={180} o={rp(t, 0, 0.3)} />
    <Lb x={cx} y={cy + 120} s="strategies" size={30} c={W(0.8)} o={rp(t, b[0] - 0.1, 0.3)} />
    {EIGHT.map((k, i) => { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2; const x = cx + Math.cos(a) * R * 1.18, y = cy + Math.sin(a) * R; const e = rp(t, 0.1 + i * 0.08, 0.5, EIO);
      return <g key={i} opacity={rp(t, 0.1 + i * 0.08, 0.25)}>
        <circle cx={x} cy={y} r={78} fill="rgba(4,9,13,0.6)" stroke={W(0.3)} strokeWidth={1.2} />
        {k === "wheel" ? <g>{dr(`M${x - 46},${y} A46,30 0 1 1 ${x - 46},${y + 0.1}`, e, GOLD, 2.2)}{[0, 1, 2, 3].map((j) => { const q = j * Math.PI / 2 + t * 1.2; return <circle key={j} cx={x + Math.cos(q) * 46} cy={y + Math.sin(q) * 30} r={5} fill={GOLD} />; })}</g>
          : <Payoff t={t + 1} kind={k} id={`o02e${i}`} x={x} y={y} w={110} h={90} e={e} sw={2} axis={false} />}
        <Lb x={x} y={y - 92} s={`${i + 1}`} size={26} c={W(0.6)} /></g>; })}
  </Svg>;
};

// ── t5 · WHOOSH: the bottom tier lights coral with a sweep along its rail ("can lose everything in one day").  b = [one]
export const BottomSweep: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const y = 250 + 4 * 140; const e = rp(t, 0, 0.55, EIO);
  return <g>
    <Glow d={`M700,${y} L1830,${y}`} c={NEG} sw={3} e={e} />
    {e > 0 && e < 1 && <circle cx={lerp(700, 1830, e)} cy={y} r={12} fill={NEG} />}
    <Rings x={110} y={y} t={t} at={0} c={NEG} R={260} n={3} />
    <g opacity={rp(t, b[0] - 0.1, 0.4)}><TickRing x={1700} y={y - 110} r={48} t={t} n={24} major={6} c={NEG} spin={30} />
      <Lb x={1700} y={y - 100} s="1 day" size={26} c={NEG} /></g>
  </g>;
};

// ── go · "Strategy one is the most popular": header + the covered-call payoff drawing on.  b = [popular]
export const StratOne: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <Svg>
  <text x={960} y={150} textAnchor="middle" fill={W(0.75)} fontFamily={display} fontSize={34} letterSpacing="0.08em" opacity={rp(t, 0, 0.4)}>STRATEGY 1 OF 8</text>
  <Payoff t={t} kind="coveredCall" id="o02one" x={960} y={500} w={900} h={440} e={rp(t, 0.2, 1.0, EIO)} />
  <Pill x={960} y={820} s="most popular" size={38} o={rp(t, b[0] - 0.1, 0.3)} />
  {t >= b[0] && <Rings x={960} y={500} t={t} at={b[0]} c={C.peach} R={420} n={3} />}
</Svg>;

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
// ── pays · it pays you every single month: 12 month arcs light mint; a coin drops in each.  b = [every, month]
export const Monthly: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const k = 12 * rp(t, b[0] - 0.3, b[1] - b[0] + 0.5, EIO);
  return <Svg>
    <MonthRing x={960} y={460} r={300} k={k} c={POS} labels={MONTHS} />
    {Array.from({ length: Math.floor(k) }, (_, i) => { const a = -Math.PI / 2 + ((i + 0.5) / 12) * Math.PI * 2; const u = c01((k - i - 1) * 1.2 + 0.2);
      return <circle key={i} cx={960 + Math.cos(a) * lerp(300, 120, u)} cy={460 + Math.sin(a) * lerp(300, 120, u)} r={9} fill={GOLD} opacity={1 - 0.5 * u} />; })}
    <circle cx={960} cy={460} r={100} fill="none" stroke={GOLD} strokeWidth={2} strokeOpacity={0.6} />
    <Pill x={960} y={470} s="every month" bg={POS} size={34} o={rp(t, b[0] - 0.1, 0.3)} />
  </Svg>;
};

// ── hook · "Which is exactly the problem": one month turns coral; "?".
export const MonthHook: React.FC<{ t: number }> = ({ t }) => {
  const c = rp(t, 0.1, 0.4); const a0 = -Math.PI / 2 + (8 / 12) * Math.PI * 2 + 0.04, a1 = -Math.PI / 2 + (9 / 12) * Math.PI * 2 - 0.04;
  const arc = `M${960 + Math.cos(a0) * 300},${460 + Math.sin(a0) * 300} A300,300 0 0 1 ${960 + Math.cos(a1) * 300},${460 + Math.sin(a1) * 300}`;
  return <Svg>
    <MonthRing x={960} y={460} r={300} k={12} c={POS} o={0.6} />
    <Glow d={arc} c={NEG} sw={5} e={c} />
    {t > 0.1 && <Rings x={960 + Math.cos((a0 + a1) / 2) * 300} y={460 + Math.sin((a0 + a1) / 2) * 300} t={t} at={0.1} c={NEG} R={200} n={2} />}
    <QMark t={t} x={960} y={440} size={240} at={0.3} fs={false} />
  </Svg>;
};
export { Board };
