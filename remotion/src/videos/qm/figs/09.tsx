// QM v1 · 09_hottest — is the breakout even special? Buy-and-hold the hottest (top 2 % by 6-month return, monthly, no stop),
// the random twins (same everything, random day) and the mid CTA (S&P 500 + 90-day rule, volume/volatility). Illustrative shapes carry no numbers.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, TickRing, Coil, TrendHero, W, rp, lerp, c01, rng, EIO, GOLD, fmt$ } from "../motifs";
import { SRC } from "../data";
import { PHY, Hit, StrikeL, Mono } from "./08";

// ── hold … month · the hottest stocks: a sunflower of stocks ranked by 6-month return (outer = hotter); a 12-tick monthly ring sweeps;
// the outer 2 % light gold; a 6-month arc; hold 1 month (mint tick); "stop" and "exits" pills struck.
// b = [hottest, everyMonth, top2, sixMonth, hold1, noStop, noExits]
const HOT = PHY(400, 15, 1);
export const HotRing: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bHot, bMon, bTop, bSix, bHold, bStop, bExit] = b; const cx = 760, cy = 450, R = 360;
  const heat = rp(t, bHot, 0.8, EIO); const mon = rp(t, bMon, 0.6); const top = rp(t, bTop, 0.5); const six = rp(t, bSix, 0.8, EIO); const hold = rp(t, bHold, 0.6, EIO);
  const hand = t < bMon ? 0 : ((t - bMon) * 0.5) % 1; const ang = (u: number) => -Math.PI / 2 + u * Math.PI * 2;
  const arc = (u0: number, u1: number, r: number) => { const a0 = ang(u0), a1 = ang(u1); return `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${u1 - u0 > 0.5 ? 1 : 0} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`; };
  const nTop = Math.round(HOT.length * SRC.hottest.topPct / 100);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.25)} strokeWidth={1.2} opacity={rp(t, 0, 0.6)} />
    {Array.from({ length: 12 }, (_, k) => { const a = ang(k / 12); const lit = mon > 0 && Math.floor(hand * 12) === k;
      return <line key={k} x1={cx + Math.cos(a) * (R + 8)} y1={cy + Math.sin(a) * (R + 8)} x2={cx + Math.cos(a) * (R + 34)} y2={cy + Math.sin(a) * (R + 34)} stroke={lit ? GOLD : W(0.6)} strokeWidth={lit ? 4 : 2} opacity={rp(t, 0.1, 0.5)} />; })}
    {mon > 0 && <line x1={cx} y1={cy} x2={cx + Math.cos(ang(hand)) * (R - 10)} y2={cy + Math.sin(ang(hand)) * (R - 10)} stroke={W(0.3)} strokeWidth={1.4} opacity={mon} />}
    {HOT.map(([x, y], i) => { const r = i / HOT.length; const isTop = i >= HOT.length - nTop; const hot = heat * r;
      const col = isTop && top > 0 ? GOLD : hot > 0.55 ? "#FF9B8F" : "#fff";
      return <circle key={i} cx={cx + x} cy={cy + y} r={isTop && top > 0 ? 6 + 2 * top : 3.2 + hot * 1.5} fill={col} opacity={isTop && top > 0 ? 1 : 0.35 + 0.5 * hot} />; })}
    {top > 0 && <Hit x={cx} y={cy} t={t} at={bTop} c={GOLD} R={420} n={2} />}
    {six > 0 && <Glow d={arc(-0.5 * six + 0, 0, R + 64)} c={GOLD} sw={3} />}
    <g opacity={rp(t, bTop, 0.4)}><Big x={1440} y={330} s={`top ${SRC.hottest.topPct}%`} size={110} c={GOLD} /></g>
    <Lb x={1440} y={400} s="by 6-month return" size={32} c="#fff" o={six} />
    {hold > 0 && <g opacity={hold}><Glow d={arc(0, hold / 12, R + 64)} c={POS} sw={5} /><Lb x={1440} y={490} s="hold 1 month" size={40} c={POS} /></g>}
    <g opacity={rp(t, bStop - 0.2, 0.3)}><Pill x={1300} y={600} s="stop" /><StrikeL x0={1235} y0={620} x1={1365} y1={580} e={rp(t, bStop, 0.3)} /></g>
    <g opacity={rp(t, bExit - 0.2, 0.3)}><Pill x={1560} y={600} s="exits" /><StrikeL x0={1490} y0={620} x1={1630} y1={580} e={rp(t, bExit, 0.3)} /></g>
  </Svg>;
};

// ── hot / me · the hottest stocks crash: six coral spike-and-crash curves; one peak dot gold with a tiny "me" pill on "top".
// b = [bought, top]  (spec starts ON "crash")
const SPIKES = Array.from({ length: 6 }, (_, k) => { const R = rng(40 + k); const pk = 0.35 + k * 0.08 + R() * 0.05; const hh = 180 + R() * 200;
  return Array.from({ length: 91 }, (_, i) => { const u = i / 90; const up = u < pk ? Math.pow(u / pk, 2.4) : Math.max(-0.15, 1 - Math.pow((u - pk) / (1 - pk), 0.5) * 1.15);
    return [lerp(260 + k * 40, 1300 + k * 60, u), 720 - hh * up - (R() - 0.5) * 10] as const; }); });
export const SpikeTop: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const e = rp(t, 0, 1.4, EIO); const me = SPIKES[3]; let pi = 0; me.forEach((p, i) => { if (p[1] < me[pi][1]) pi = i; });
  const dot = rp(t, b[0], 0.4); const lab = rp(t, b[1], 0.35);
  return <Svg>
    <line x1={240} x2={1700} y1={720} y2={720} stroke={W(0.3)} strokeDasharray="3 8" />
    {SPIKES.map((p, k) => <Glow key={k} d={path(p)} c={k === 3 ? "#fff" : NEG} sw={k === 3 ? 2.4 : 1.8} e={e} o={k === 3 ? 1 : 0.75} />)}
    <Hit x={960} y={600} t={t} at={0.2} c={NEG} R={420} />
    {dot > 0 && <g transform={`translate(${me[pi][0]},${me[pi][1]})`} opacity={dot}>
      <circle r={12} fill={GOLD} /><circle r={26} fill="none" stroke={GOLD} strokeWidth={2} opacity={0.6} />
      <line x1={0} y1={-30} x2={0} y2={-90} stroke={GOLD} strokeWidth={1.5} strokeDasharray="3 5" />
      <g opacity={lab}><Pill x={0} y={-120} s="me" size={30} /></g>
    </g>}
    <Hit x={me[pi][0]} y={me[pi][1]} t={t} at={b[1]} c={GOLD} R={160} n={2} />
  </Svg>;
};

// ── exits / less · his exits vs holding: two end points on one log axis, $30,620 (mint, "his exits") vs $8,787 (coral, "hold").  b = [exits, less]
export const ExitsVsHold: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X0 = 300, X1 = 1620, y = 520; const X = (v: number) => lerp(X0, X1, (Math.log(v) - Math.log(5000)) / (Math.log(150000) - Math.log(5000)));
  const a = rp(t, 0.1, 0.5); const ex = rp(t, b[0], 0.6, EIO); const br = rp(t, b[1], 0.7, EIO);
  const xe = X(SRC.realPortfolio.end), xh = X(SRC.hottest.end), x0 = X(SRC.realPortfolio.start);
  return <Svg>
    {dr(`M${X0},${y} L${X1},${y}`, rp(t, 0, 0.6, EIO), W(0.45), 1.5)}
    <line x1={x0} x2={x0} y1={y - 40} y2={y + 40} stroke={W(0.6)} strokeWidth={1.6} /><Lb x={x0} y={y + 80} s="$100,000" size={28} c="#fff" />
    <g opacity={a}><circle cx={xh} cy={y} r={14} fill={NEG} /><Big x={xh} y={y - 50} s={fmt$(SRC.hottest.end)} size={76} c={NEG} /><Lb x={xh} y={y + 80} s="hold" size={30} c={NEG} /></g>
    <g opacity={ex}><circle cx={xe} cy={y} r={14} fill={POS} /><Big x={xe} y={y - 50} s={fmt$(SRC.realPortfolio.end)} size={76} c={POS} /><Lb x={xe} y={y + 80} s="his exits" size={30} c={POS} />
      {dr(`M${xh + 30},${y + 150} L${xe - 10},${y + 150}`, ex, POS, 3)}<path d={`M${xe - 28},${y + 138} L${xe - 10},${y + 150} L${xe - 28},${y + 162}`} fill="none" stroke={POS} strokeWidth={3} /></g>
    {br > 0 && <g opacity={br}>{dr(`M${xh},${y - 150} L${xh},${y - 190} L${xe},${y - 190} L${xe},${y - 150}`, br, GOLD, 2)}<Pill x={(xh + xe) / 2} y={y - 240} s="lose a lot less" bg={GOLD} size={28} /></g>}
  </Svg>;
};

// ── built … rand · random twins: two identical stock rings; left = breakout (gold dot on the coil), right = random day (mint dot hops).
// Five "same" checks (stocks / filters / entry / stop / exits) light one by one.  b = [twins, s1..s5, random, day]
const TW = (() => { const R = rng(12); let w = 0; return Array.from({ length: 101 }, (_, i) => { const u = i / 100; w = w * 0.8 + (R() - 0.5) * 0.5;
  const base = u < 0.4 ? -u * 260 : u < 0.75 ? -104 + Math.sin((u - 0.4) * 40) * 30 * (1 - (u - 0.4) * 2) : -104 - (u - 0.75) * 360; return [lerp(-190, 190, u), 70 + base + w * 10] as const; }); })();
export const Twins: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTw, s1, s2, s3, s4, s5, bRand, bDay] = b; const L = 600, Rr = 1320, y = 400; const tw = rp(t, bTw - 0.3, 0.7, EIO);
  const hop = t < bRand ? 30 : t < bDay ? [12, 55, 34, 68, 22][Math.floor((t - bRand) * 10) % 5] : 46; const rd = TW[hop];
  const SAME = ["stocks", "filters", "entry", "stop", "exits"]; const sb = [s1, s2, s3, s4, s5];
  const ring = (x: number, c: string, e: number) => <g opacity={e}>
    <TickRing x={x} y={y} r={250} t={t} n={72} major={6} o={0.55} c={c} spin={2} />
    <g transform={`translate(${x},${y})`}><Glow d={path(TW)} c="#fff" sw={2} e={e} /></g>
  </g>;
  return <Svg>
    {ring(L, GOLD, rp(t, 0, 0.6))}
    {ring(Rr, POS, tw)}
    <g transform={`translate(${L},${y})`}><circle cx={TW[76][0]} cy={TW[76][1]} r={12} fill={GOLD} /><Hit x={TW[76][0]} y={TW[76][1]} t={t} at={0.3} c={GOLD} R={120} n={2} /></g>
    <Lb x={L} y={y + 300} s="breakout day" size={30} c={GOLD} o={rp(t, 0.3, 0.4)} />
    {tw > 0 && <g transform={`translate(${Rr},${y})`} opacity={tw}><circle cx={rd[0]} cy={rd[1]} r={12} fill={POS} />{t >= bDay && <Hit x={rd[0]} y={rd[1]} t={t} at={bDay} c={POS} R={120} n={2} />}</g>}
    <Lb x={Rr} y={y + 300} s="random day" size={30} c={POS} o={rp(t, bRand, 0.4)} />
    <Big x={960} y={y + 30} s="=" size={110} c={W(0.7)} o={tw} />
    {SAME.map((s, k) => { const o = rp(t, sb[k], 0.35); const x = lerp(520, 1400, k / 4);
      return <g key={s} opacity={o}><circle cx={x} cy={800} r={9} fill={POS} /><Lb x={x} y={850} s={s} size={28} c="#fff" /></g>; })}
  </Svg>;
};

// ── nowait / wait · the coil (the perfect consolidation) fades / its guides dissolve; "n.s." on "measure".
// b = [fadeAt, glowAt?, nsAt?]
export const CoilFade: React.FC<{ t: number; b: number[]; mode: "fade" | "dissolve" }> = ({ t, b, mode }) => {
  const f = rp(t, b[0], 0.9, EIO); const gl = b[1] !== undefined ? rp(t, b[1], 0.4) * (1 - f) : 0;
  const ns = b[2] !== undefined ? rp(t, b[2], 0.4) : 0; const o = mode === "fade" ? 1 - 0.75 * f : 1;
  return <Svg>
    <g opacity={o}><Coil x={960} y={470} w={1200} h={420} t={t} e={mode === "fade" ? 1 : rp(t, 0, 0.9, EIO)} guides={1 - f} /></g>
    {gl > 0 && <g opacity={gl}><TickRing x={1050} y={470} r={260} t={t} n={60} major={5} c={GOLD} o={0.35} /></g>}
    {mode === "dissolve" && f > 0 && Array.from({ length: 26 }, (_, k) => { const R = rng(k + 3); const x = lerp(850, 1270, R()), y = lerp(320, 600, R()); return <circle key={k} cx={x + f * (R() - 0.5) * 120} cy={y - f * 80 * R()} r={3} fill={GOLD} opacity={(1 - f) * 0.9 + 0.1 * (1 - f)} />; })}
    {mode === "fade" && <Pill x={960} y={830} s="no perfect range" o={rp(t, b[0] - 0.3, 0.4)} />}
    {ns > 0 && <Pill x={960} y={830} s="n.s." bg={GOLD} size={34} o={ns} />}
  </Svg>;
};

// ── two … both · the two rules that helped: the market filter (TrendHero) and the exits (mint arc with sell dots) in two mint rings;
// the pattern (small coil) struck on "pattern"; both wire into a gold "risk" ring on "risk".  b = [notst, pattern, market, exits, both, risk]
export const RiskRings: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bNot, bPat, bMkt, bEx, bBoth, bRisk] = b; const xl = 520, xr = 1400, y = 440, R = 300;
  const e = rp(t, 0, 0.8, EIO); const pat = rp(t, bNot - 0.2, 0.4) * (1 - rp(t, bBoth - 0.3, 0.5)); const st = rp(t, bPat, 0.35, EIO); const both = rp(t, bBoth, 0.6, EIO); const rk = rp(t, bRisk, 0.4);
  const ex = Array.from({ length: 61 }, (_, i) => { const u = i / 60; return [lerp(-200, 200, u), 90 - Math.pow(u, 1.3) * 200 + Math.sin(u * 13) * 12 + (u > 0.8 ? (u - 0.8) * 300 : 0)] as const; });
  return <Svg>
    <TickRing x={xl} y={y} r={R} t={t} n={90} major={9} c={POS} o={0.5} e={e} spin={2} />
    <TickRing x={xr} y={y} r={R} t={t} n={90} major={9} c={POS} o={0.5} e={e} spin={-2} />
    <TrendHero x={xl - 40} y={y} w={400} h={220} t={t} e={e} shade={rp(t, bMkt, 0.6)} />
    <g transform={`translate(${xr},${y})`}><Glow d={path(ex)} c={POS} sw={2.4} e={e} />
      {[[24, GOLD], [40, GOLD], [55, NEG]].map(([i, c], k) => <circle key={k} cx={ex[i as number][0]} cy={ex[i as number][1]} r={9} fill={c as string} opacity={rp(t, bEx + k * 0.12, 0.3)} />)}</g>
    <Pill x={xl} y={y + R + 60} s="market filter" bg={POS} o={rp(t, bMkt, 0.4)} />
    <Pill x={xr} y={y + R + 60} s="exits" bg={POS} o={rp(t, bEx, 0.4)} />
    {pat > 0 && <g opacity={pat}><Coil x={960} y={y} w={240} h={130} t={t} e={1} guides={1} /><StrikeL x0={850} y0={y + 70} x1={1070} y1={y - 70} e={st} /></g>}
    {both > 0 && <g opacity={both}>
      {dr(`M${xl + R},${y} L${960 - 100},${y}`, both, GOLD, 2)}{dr(`M${xr - R},${y} L${960 + 100},${y}`, both, GOLD, 2)}
      <circle cx={960} cy={y} r={100} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.4} />
      <text x={960} y={y + 18} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={56} fill={GOLD} opacity={rk}>risk</text>
    </g>}
    <Hit x={960} y={y} t={t} at={bRisk} c={GOLD} R={300} />
  </Svg>;
};

// ── oh … vol · mid CTA (logo placed by the act): the S&P 500 line, with leverage, a gold 90-day average, in/out bands,
// and two thin oscillator traces (volume, volatility) that drive the out/in switches.  b = [sp, leverage, ninety, out, in, volume, volatility]
const SPX = (() => { const R = rng(500); let v = 0; const p: number[] = []; for (let i = 0; i < 400; i++) { v += (R() - 0.47) * 0.9 - (i > 150 && i < 185 ? 1.4 : 0) - (i > 290 && i < 305 ? 1.0 : 0); p.push(v); } return p; })();
const MA90 = SPX.map((_, i) => { const a = SPX.slice(Math.max(0, i - 89), i + 1); return a.reduce((s, z) => s + z, 0) / a.length; });
export const SpxRule: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bSp, bLev, bN, bOut, bIn, bVol, bVlt] = b; const X0 = 260, X1 = 1660, YT = 250, YB = 600;
  const lo = Math.min(...SPX), hi = Math.max(...SPX); const X = (i: number) => lerp(X0, X1, i / 399); const Y = (v: number) => lerp(YB, YT, (v - lo) / (hi - lo));
  const P = (a: number[]) => path(a.map((v, i) => [X(i), Y(v)] as const));
  const e = rp(t, bSp - 0.3, 1.2, EIO); const lev = rp(t, bLev, 0.5); const ma = rp(t, bN, 1.0, EIO); const bands = rp(t, bOut - 0.2, 0.8);
  const inn = SPX.map((v, i) => i > 90 && v >= MA90[i]);
  let xo = 170, xi = 200; for (let i = 100; i < 399; i++) { if (inn[i - 1] && !inn[i]) { xo = i; break; } } for (let i = xo + 1; i < 399; i++) { if (!inn[i - 1] && inn[i]) { xi = i; break; } }
  const osc = (k: number) => Array.from({ length: 200 }, (_, i) => { const u = i / 199; const sh = Math.exp(-Math.pow((u - xo / 399) * 14, 2)); return [lerp(X0, X1, u), (k ? 800 : 700) - (k ? (Math.sin(u * 60) * 6 + sh * 50) : (Math.abs(Math.sin(u * 97)) * 18 + sh * 40))] as const; });
  return <Svg>
    {bands > 0 && inn.map((m, i) => m && i % 2 === 0 ? <line key={i} x1={X(i)} x2={X(i)} y1={YT - 20} y2={YB + 20} stroke={POS} strokeOpacity={0.12 * bands} strokeWidth={3.2} /> : null)}
    <Glow d={P(SPX)} c={lev > 0 ? POS : "#fff"} sw={lerp(1.8, 2.8, lev)} e={e} />
    {ma > 0 && <Glow d={P(MA90.map((v, i) => (i < 90 ? SPX[i] : v)))} c={GOLD} sw={2.2} e={ma} />}
    <Pill x={420} y={200} s="S&P 500" o={rp(t, bSp, 0.4)} />
    <Pill x={640} y={200} s="leverage" bg={POS} o={lev} />
    <Lb x={X1} y={Y(MA90[399]) + 50} s="90-day average" size={30} c={GOLD} a="end" o={rp(t, bN + 0.6, 0.4)} />
    <g opacity={rp(t, bOut, 0.3)}><circle cx={X(xo)} cy={Y(SPX[xo])} r={11} fill={NEG} /><Lb x={X(xo) + 24} y={Y(SPX[xo]) - 24} s="out" size={30} c={NEG} a="start" /></g>
    <g opacity={rp(t, bIn, 0.3)}><circle cx={X(xi)} cy={Y(SPX[xi])} r={11} fill={POS} /><Lb x={X(xi)} y={Y(SPX[xi]) - 30} s="in" size={30} c={POS} /></g>
    <g opacity={rp(t, bVol, 0.4)}>{dr(path(osc(0)), rp(t, bVol, 0.8, EIO), W(0.7), 1.6)}<Lb x={X0 - 20} y={708} s="volume" size={26} a="end" c={W(0.75)} /></g>
    <g opacity={rp(t, bVlt, 0.4)}>{dr(path(osc(1)), rp(t, bVlt, 0.8, EIO), "#FF9B8F", 1.6)}<Lb x={X0 - 20} y={808} s="volatility" size={26} a="end" c="#FF9B8F" /></g>
  </Svg>;
};

// ── picky · the monogram ring; a lattice of setups; a magnifier ring picks a handful (gold) on "picky".  b = [every, picky]
export const Picky: React.FC<{ t: number; b: [number, number]; at?: number }> = ({ t, b, at = 0.5 }) => {
  const e = rp(t, at, 0.8, EIO); const eL = rp(t, 0, 0.5); const all = rp(t, b[0], 0.5); const pick = rp(t, b[1], 0.5); const pk = new Set([9, 23, 30, 47, 58]);
  const pts = Array.from({ length: 70 }, (_, i) => [1050 + (i % 10) * 64 + ((Math.floor(i / 10) % 2) * 32), 230 + Math.floor(i / 10) * 64] as const);
  const mg = pts[30]; const mx = lerp(1350, mg[0], pick), my = lerp(330, mg[1], pick);
  return <Svg>
    <Mono t={t} x={520} y={430} r={200} e={e} />
    {pts.map(([x, y], i) => { const p = pk.has(i); return <circle key={i} cx={x} cy={y} r={p && pick > 0 ? 9 : 5} fill={p && pick > 0 ? GOLD : "#fff"} opacity={eL * (p && pick > 0 ? 1 : lerp(0.35, 0.85, all) * (1 - 0.6 * pick))} />; })}
    {eL > 0 && <g transform={`translate(${mx},${my})`} opacity={eL}><circle r={70} fill="none" stroke="#fff" strokeWidth={2.4} /><circle r={78} fill="none" stroke={W(0.2)} strokeWidth={1} /><line x1={50} y1={50} x2={110} y2={110} stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>}
    {[...pk].map((i) => <Hit key={i} x={pts[i][0]} y={pts[i][1]} t={t} at={b[1]} c={GOLD} R={60} n={1} />)}
  </Svg>;
};
void C; void c01;
