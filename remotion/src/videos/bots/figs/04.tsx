// BOTS v1 · 04_zero — Generation zero: a million random bots; the yearly-profit histogram (−$32,227 vs −$41 before costs), fees,
// 1 in 8, the January 2020 wipe-out (8,870), bonds + FX 98.5%, ~1,000 trades a month, 4 weeks, the broker's gold ring, reseed + "?".
// Also exports small shared helpers used by figs/05 and figs/06 (MINUS, usd, Check, Cross, XRing, Rings, Rays, fmtN, Strike, slam, shake).
import React from "react";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, Strike, slam, shake } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Swarm, W, rp, lerp, c01, rng, EIO, EZ, GOLD, TEAL, LILAC, POS, NEG, C } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

export { Rings, Rays, fmtN, Strike, slam, shake };
export const MINUS = "−";
/** "$5,726" / "−$32,227" */
export const usd = (v: number) => `${v < 0 ? MINUS : ""}$${fmtN(Math.abs(v))}`;
export const Check = ({ x, y, e, c = POS, r = 18 }: { x: number; y: number; e: number; c?: string; r?: number }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${e})`}><circle r={r} fill="none" stroke={c} strokeWidth={2.2} /><path d={`M${-r * 0.42},${r * 0.02} L${-r * 0.1},${r * 0.34} L${r * 0.46},${-r * 0.32}`} fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></g>;
/** coral ✕ inside a tick ring (the "no" stamp). */
export const XRing = ({ x, y, t, e, r = 150 }: { x: number; y: number; t: number; e: number; r?: number }) => e <= 0 ? null : <g opacity={c01(e * 2)}>
  <TickRing x={x} y={y} r={r * (0.85 + 0.15 * e)} t={t} n={60} major={5} c={NEG} spin={-10} e={e} />
  <Glow d={`M${x - r * 0.45},${y - r * 0.45} L${x + r * 0.45},${y + r * 0.45}`} c={NEG} sw={4} e={rp(e, 0.2, 0.4)} />
  <Glow d={`M${x + r * 0.45},${y - r * 0.45} L${x - r * 0.45},${y + r * 0.45}`} c={NEG} sw={4} e={rp(e, 0.5, 0.4)} />
</g>;
const PAL = [W(0.9), POS, NEG, GOLD, TEAL, LILAC];
export const NOISE = PAL.map((c) => ({ c, share: 1 / 6.02 }));

// ── dna · a million bots with random DNA: multicolour swarm flickering (white noise); "1,000,000" slams on "million"; "random DNA" on "random"
export const Random04: React.FC<{ t: number; bMil: number; bRand: number }> = ({ t, bMil, bRand }) => {
  const seed = t < bRand ? 11 : 11 + Math.floor((t - bRand) * 5) * 7;
  return <Svg>
    <Swarm x={720} y={470} r={340} t={t} e={rp(t, 0, 1.2, EIO)} species={NOISE} seed={seed} />
    <Rings x={720} y={470} t={t} at={bMil} c={C.peach} R={420} />
    {t >= bMil && <g transform={`translate(1430,500) scale(${0.88 + 0.12 * slam(t, bMil)})`}><Big x={0} y={0} s={fmtN(SRC.bots0)} size={120} /></g>}
    <g opacity={rp(t, bMil + 0.3, 0.4)}><Lb x={1430} y={560} s="bots" size={34} c={W(0.75)} /></g>
    <g opacity={rp(t, bRand, 0.4)}><Pill x={1430} y={650} s="random DNA" size={32} /></g>
  </Svg>;
};

// ── guess/how/ans/before/m41/nothing/fees · the per-bot yearly profit histogram
const ZX = 1380, SX = 0.009, AY = 700; const X = (v: number) => ZX + v * SX;
const NB = 64, BX0 = 180, BX1 = 1740, BW = (BX1 - BX0) / NB;
const gauss = (x: number, m: number, s: number) => Math.exp(-0.5 * ((x - m) / s) ** 2);
const JIT = (() => { const r = rng(404); return Array.from({ length: NB }, () => 0.85 + 0.3 * r()); })();
export const Hist04: React.FC<{ t: number; bHow: number; bAns: number; bLand: number; bBefore: number; bM41: number; bM41Land: number; bNothing: number; bFees: number; bFeesW: number }> =
  ({ t, bHow, bAns, bLand, bBefore, bM41, bM41Land, bNothing, bFees, bFeesW }) => {
  const mean = SRC.gen0.perYear, sd = 28000; const ax = rp(t, 0, 0.9, EIO);
  const k = t < bAns ? 0 : rp(t, bAns, bLand - bAns, EIO); const mx = X(mean * k); const v = count(t, bAns, bLand - bAns, mean);
  const bef = rp(t, bBefore, 0.9, EZ); const shift = rp(t, bBefore, 0.7, EZ); const fe = rp(t, bFees, 0.8, EZ); const few = rp(t, bFeesW, 0.5);
  const heroX = lerp(960, 560, shift), heroS = lerp(140, 100, shift), heroY = lerp(250, 240, shift);
  const bars = Array.from({ length: NB }, (_, i) => { const x = BX0 + (i + 0.5) * BW; const vv = (x - ZX) / SX; const h = 300 * gauss(vv, mean, sd) * JIT[i];
    const e = rp(t, bAns + Math.abs(x - X(mean)) * 0.0009, 0.6, EZ); return { x, h: h * e, pos: vv > 0 }; });
  const befD = path(Array.from({ length: 121 }, (_, i) => { const x = lerp(BX0, BX1, i / 120); const vv = (x - ZX) / SX; return [x, AY - 300 * gauss(vv, SRC.gen0.beforeCosts, 17000) * bef] as const; }));
  return <Svg>
    {/* axis + $0 */}
    {dr(`M${BX0 - 30},${AY} L${BX1 + 30},${AY}`, ax, W(0.55), 1.6)}
    {Array.from({ length: 33 }, (_, i) => { const x = lerp(BX0, BX1, i / 32); return <line key={i} x1={x} x2={x} y1={AY} y2={AY + (i % 4 === 0 ? 12 : 6)} stroke={W(0.35)} strokeWidth={1} opacity={ax} />; })}
    <line x1={ZX} x2={ZX} y1={AY + 4} y2={AY - 360} stroke={t >= bNothing ? POS : W(0.5)} strokeOpacity={t >= bNothing ? 0.5 + 0.4 * Math.sin((t - bNothing) * 6) ** 2 : 0.5} strokeWidth={t >= bNothing ? 2.2 : 1.2} strokeDasharray="3 7" opacity={ax} />
    <g opacity={ax}><Lb x={ZX} y={AY + 50} s="$0" size={30} c={W(0.85)} /></g>
    <g opacity={rp(t, bHow, 0.4)}><Lb x={BX1 + 30} y={AY + 50} s="$ / year" size={28} c={W(0.6)} a="end" /><Pill x={BX0 + 110} y={AY + 50} s="1 random bot" size={28} /></g>
    {t < bAns + 0.4 && <g opacity={1 - rp(t, bAns, 0.4)}><QMark t={t} fs={false} x={960} y={420} size={230} at={0.1} /></g>}
    {/* after-cost histogram */}
    {bars.map((b, i) => b.h > 0.5 && <rect key={i} x={b.x - BW * 0.32} y={AY - b.h} width={BW * 0.64} height={b.h} fill={b.pos ? POS : NEG} fillOpacity={0.14} stroke={b.pos ? POS : NEG} strokeWidth={1.4} strokeOpacity={0.85} />)}
    <Rings x={X(mean)} y={AY - 150} t={t} at={bAns} c={NEG} R={460} />
    <Rays x={X(mean)} y={AY - 150} t={t} at={bAns} c={NEG} n={24} r0={120} r1={260} />
    {/* mean marker */}
    {t >= bAns && <g><line x1={mx} x2={mx} y1={AY} y2={AY - 330} stroke={NEG} strokeWidth={2.4} /><circle cx={mx} cy={AY} r={7} fill={NEG} /><g opacity={rp(k, 0.3, 0.2)}><Lb x={mx} y={AY + 50} s="avg" size={28} c={NEG} /></g></g>}
    {/* before-cost curve centred on ~0 */}
    {bef > 0 && <><Glow d={befD} c={W(0.9)} sw={2} e={bef} /><g opacity={rp(t, bBefore + 0.3, 0.4)}><Pill x={ZX + 220} y={AY - 330} s="before costs" size={28} /></g></>}
    {/* fees bracket: the whole gap went to fees */}
    {fe > 0 && <g>
      {dr(`M${ZX},${AY - 380} L${ZX},${AY - 400} L${X(mean)},${AY - 400} L${X(mean)},${AY - 380}`, fe, NEG, 2.4)}
      {Array.from({ length: 14 }, (_, i) => { const ph = ((t - bFees) * 0.7 + i / 14) % 1; const x = lerp(ZX, X(mean), ph); return <circle key={i} cx={x} cy={AY - 400 - Math.sin(ph * Math.PI) * 60} r={3.5} fill={NEG} opacity={fe * (1 - ph)} />; })}
      <g transform={`translate(${(ZX + X(mean)) / 2},${AY - 490})`} opacity={few}>
        <TickRing x={0} y={0} r={58} t={t} n={30} major={6} c={NEG} spin={30} e={few} /><Lb x={0} y={11} s="fees" size={32} c={NEG} />
      </g>
    </g>}
    {/* hero numbers */}
    {t >= bAns && <g transform={`translate(${heroX},${heroY}) scale(${t >= bLand ? 0.9 + 0.1 * slam(t, bLand) : 1})`}><Big x={0} y={0} s={usd(v)} size={heroS} c={NEG} /></g>}
    {t >= bAns && <g opacity={rp(t, bLand, 0.4) * (1 - shift)}><Lb x={960} y={310} s="per bot · per year" size={30} c={W(0.75)} /></g>}
    {t >= bM41Land && <g transform={`translate(1480,240) scale(${0.9 + 0.1 * slam(t, bM41Land)})`}><Big x={0} y={0} s={usd(SRC.gen0.beforeCosts)} size={100} /></g>}
    <g opacity={rp(t, bM41, 0.3) * (t < bM41Land ? 1 : 0)}><Lb x={1480} y={240} s="…" size={80} c={W(0.6)} /></g>
    <g opacity={rp(t, bNothing, 0.4)}><Lb x={1480} y={300} s="≈ $0" size={34} c={POS} /></g>
  </Svg>;
};

// ── eight · 8 dots on a ring, one lights mint: "1 in 8" "profit"
export const Eight04: React.FC<{ t: number; bOne: number; bEight: number; bProfit: number }> = ({ t, bOne, bEight, bProfit }) => {
  const cx = 960, cy = 450, R = 230; const lit = rp(t, bEight, 0.5);
  return <Svg>
    <TickRing x={cx} y={cy} r={R + 70} t={t} n={96} major={12} c={W(0.3)} e={rp(t, 0, 0.8)} />
    {Array.from({ length: 8 }, (_, i) => { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2 + t * 0.06; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; const e = rp(t, bOne * 0.3 + i * 0.08, 0.4);
      const win = i === 0; const col = win ? (lit > 0 ? POS : W(0.8)) : lerp(0, 1, lit) > 0.5 ? NEG : W(0.8);
      return <g key={i} opacity={e}>
        <circle cx={x} cy={y} r={win ? 18 + 10 * lit : 14} fill={col} fillOpacity={win ? 0.9 : 0.25 + 0.5 * (1 - lit)} stroke={col} strokeWidth={2} />
        {win && lit > 0 && <circle cx={x} cy={y} r={34 + 6 * Math.sin(t * 4)} fill="none" stroke={POS} strokeOpacity={0.5} strokeWidth={1.5} />}
        {!win && lit > 0 && dr(`M${x - 10},${y + 10} L${x + 10},${y - 10}`, lit, NEG, 2)}
      </g>; })}
    <Rings x={cx} y={cy - R} t={t} at={bEight} c={POS} R={160} />
    <g opacity={rp(t, bEight, 0.4)}><Big x={cx} y={cy + 40} s="1 in 8" size={120} c={POS} /></g>
    <g opacity={rp(t, bProfit, 0.4)}><Pill x={cx} y={cy + 110} s="profit" size={30} /></g>
  </Svg>;
};

// ── jan · a January ring (31 day ticks) around a small swarm; "8,870" counts up and lands on "seventy"; ~10 coral dots fall out on "survive"; "Jan 2020"
export const Jan04: React.FC<{ t: number; bCnt: number; bLand: number; bSurv: number; bJan: number }> = ({ t, bCnt, bLand, bSurv, bJan }) => {
  const cx = 700, cy = 460, R = 270; const sw = rp(t, 0.1, 4.2, EIO);
  const R2 = rng(88); const dead = Array.from({ length: 11 }, () => [R2() * Math.PI * 2, 0.3 + 0.6 * R2(), R2()] as const);
  const v = count(t, bCnt, bLand - bCnt, SRC.gen0.bankruptJan2020);
  return <Svg>
    {Array.from({ length: 31 }, (_, i) => { const a = -Math.PI / 2 + (i / 31) * Math.PI * 2; const on = i / 31 <= sw; return <line key={i} x1={cx + Math.cos(a) * (R + 20)} y1={cy + Math.sin(a) * (R + 20)} x2={cx + Math.cos(a) * (R + (i % 7 === 0 ? 50 : 36))} y2={cy + Math.sin(a) * (R + (i % 7 === 0 ? 50 : 36))} stroke={on ? C.peach : W(0.25)} strokeWidth={on ? 2.2 : 1.2} />; })}
    {dr(`M${cx},${cy - R - 8} A${R + 8},${R + 8} 0 ${sw > 0.5 ? 1 : 0} 1 ${cx + Math.cos(-Math.PI / 2 + sw * Math.PI * 2 - 0.0001) * (R + 8)},${cy + Math.sin(-Math.PI / 2 + sw * Math.PI * 2 - 0.0001) * (R + 8)}`, 1, C.peach, 2, { strokeOpacity: 0.7 })}
    <Swarm x={cx} y={cy} r={R - 30} n={900} t={t} seed={23} species={NOISE} o={0.75} />
    {dead.map(([a, q, d], i) => { const fall = rp(t, bSurv + d * 0.6, 1.4, EIO); const x = cx + Math.cos(a) * q * (R - 30), y0 = cy + Math.sin(a) * q * (R - 30);
      return t >= bCnt && <g key={i} opacity={1 - fall * 0.85}><circle cx={x} cy={y0 + fall * 340} r={6} fill={NEG} /><circle cx={x} cy={y0 + fall * 340} r={12} fill="none" stroke={NEG} strokeOpacity={0.5} /></g>; })}
    <line x1={cx - R} x2={cx + R} y1={cy + R + 90} y2={cy + R + 90} stroke={NEG} strokeOpacity={0.5 * rp(t, bSurv, 0.5)} strokeDasharray="4 8" strokeWidth={1.5} />
    {t >= bCnt && <g transform={`translate(1430,470) scale(${t >= bLand ? 0.9 + 0.1 * slam(t, bLand) : 1})`}><Big x={0} y={0} s={fmtN(v)} size={140} c={t >= bLand ? NEG : "#fff"} /></g>}
    <g opacity={rp(t, bLand + 0.2, 0.4)}><Lb x={1430} y={540} s="bots bankrupt" size={32} c={W(0.75)} /></g>
    <g opacity={rp(t, bJan, 0.4)}><Pill x={1430} y={640} s="Jan 2020" size={34} /></g>
    <g opacity={rp(t, 0.3, 0.4)}><Lb x={cx} y={cy - R - 80} s="January" size={28} c={C.peach} /></g>
  </Svg>;
};

// ── prices · where the money went: price P&L ≈ 0 (hairline) vs costs (long coral bar)
export const Prices04: React.FC<{ t: number; bLost: number; bNothing: number }> = ({ t, bLost, bNothing }) => {
  const x0 = 520, y1 = 380, y2 = 560, L = 1150; const pe = rp(t, bNothing, 0.5); const ce = rp(t, bLost, 1.2, EZ);
  return <Svg>
    <line x1={x0} x2={x0} y1={280} y2={660} stroke={W(0.55)} strokeWidth={1.6} />
    <Lb x={x0} y={710} s="$0" size={28} c={W(0.7)} />
    <Lb x={x0 - 40} y={y1 + 12} s="prices" size={36} c={W(0.85)} a="end" />
    <rect x={x0 - 3} y={y1 - 28} width={6} height={56} fill={W(0.95)} opacity={0.3 + 0.7 * pe} />
    <g opacity={pe}><Lb x={x0 + 40} y={y1 + 14} s="≈ $0" size={44} c="#fff" a="start" /></g>
    <Lb x={x0 - 40} y={y2 + 12} s="costs" size={36} c={NEG} a="end" />
    <rect x={x0} y={y2 - 28} width={Math.max(0.1, L * ce)} height={56} fill={NEG} fillOpacity={0.14} stroke={NEG} strokeWidth={2} />
    {Array.from({ length: 46 }, (_, i) => { const u = (i + 0.5) / 46; return u < ce && <line key={i} x1={x0 + u * L} x2={x0 + u * L} y1={y2 - 22} y2={y2 + 22} stroke={NEG} strokeOpacity={0.35} strokeWidth={1} />; })}
  </Svg>;
};

// ── bonds · 98.5% arc (counter lands on "percent"); "bonds" / "currencies" pills
export const Bonds04: React.FC<{ t: number; bLand: number; bBonds: number; bFx: number }> = ({ t, bLand, bBonds, bFx }) => {
  const cx = 960, cy = 450, R = 280; const p = count(t, 0.1, bLand - 0.1, SRC.gen0.bondsFxPct); const e = p / 100;
  const a1 = -Math.PI / 2 + e * Math.PI * 2 - 0.0001;
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.18)} strokeWidth={1.4} strokeDasharray="2 6" />
    <Glow d={`M${cx},${cy - R} A${R},${R} 0 ${e > 0.5 ? 1 : 0} 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`} c={TEAL} sw={4} />
    <TickRing x={cx} y={cy} r={R + 30} t={t} n={200} major={20} c={W(0.3)} spin={2} />
    {t >= bLand && <Rings x={cx} y={cy} t={t} at={bLand} c={TEAL} R={360} />}
    <g transform={`translate(${cx},${cy + 40}) scale(${t >= bLand ? 0.9 + 0.1 * slam(t, bLand) : 1})`}><Big x={0} y={0} s={`${p.toFixed(1)}%`} size={150} c={t >= bLand ? TEAL : "#fff"} /></g>
    <g opacity={rp(t, bBonds, 0.4)}><Pill x={cx - 130} y={cy + 130} s="bonds" size={32} /></g>
    <g opacity={rp(t, bFx, 0.4)}><Pill x={cx + 130} y={cy + 130} s="currencies" size={32} /></g>
  </Svg>;
};

// ── thou · a dense comb of ~1,000 trade ticks filling one month strip; "~1,000 trades" on "thousand", "1 month" on "month"
export const Comb04: React.FC<{ t: number; bThou: number; bMonth: number }> = ({ t, bThou, bMonth }) => {
  const x0 = 200, x1 = 1720, y = 470; const fill = rp(t, bThou - 0.2, bMonth - bThou + 0.3, EIO); const R = rng(1000); const xs = Array.from({ length: 1000 }, () => R());
  return <Svg>
    <line x1={x0} x2={x1} y1={y} y2={y} stroke={W(0.4)} strokeWidth={1.2} />
    {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={lerp(x0, x1, k / 4)} x2={lerp(x0, x1, k / 4)} y1={y - 150} y2={y + 150} stroke={W(0.25)} strokeDasharray="2 6" />)}
    {xs.map((u, i) => (i / 1000 < fill) && <line key={i} x1={lerp(x0, x1, u)} x2={lerp(x0, x1, u)} y1={y - 30 - (i % 7) * 14} y2={y + 30 + (i % 5) * 16} stroke={i % 2 ? NEG : W(0.8)} strokeOpacity={0.45} strokeWidth={1} />)}
    <g opacity={rp(t, bThou, 0.4)}><Big x={960} y={260} s="~1,000" size={130} /><Lb x={960} y={320} s="trades" size={32} c={W(0.75)} /></g>
    <g opacity={rp(t, bMonth, 0.4)}><Pill x={960} y={y + 230} s="1 month" size={32} /></g>
  </Svg>;
};

// ── four · 4-week ring closes, the account circle shrinks as commission ticks hit it; "4 weeks" on "weeks"; "bankrupt" on "bankrupted"
export const Four04: React.FC<{ t: number; bBank: number; bFour: number; bWeeks: number }> = ({ t, bBank, bFour, bWeeks }) => {
  const cx = 960, cy = 450, R = 280; const wk = rp(t, 0.1, bWeeks - 0.1, EIO); const acc = 1 - rp(t, 0.2, bWeeks - 0.1, EIO);
  const arc = (k: number) => { const a0 = -Math.PI / 2 + (k / 4) * Math.PI * 2 + 0.04, e = c01(wk * 4 - k), a1 = a0 + ((Math.PI * 2) / 4 - 0.08) * e; return `M${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} A${R},${R} 0 0 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`; };
  const R2 = rng(4);
  return <Svg>
    {[0, 1, 2, 3].map((k) => <g key={k}>{dr(arc(k), 1, W(0.2), 1.2)}{c01(wk * 4 - k) > 0 && <Glow d={arc(k)} c={c01(wk * 4 - k) >= 1 ? NEG : C.peach} sw={3} />}
      <Lb x={cx + Math.cos(-Math.PI / 4 + (k / 4) * Math.PI * 2) * (R + 60)} y={cy + Math.sin(-Math.PI / 4 + (k / 4) * Math.PI * 2) * (R + 60) + 10} s={`W${k + 1}`} size={28} c={W(0.6)} /></g>)}
    <circle cx={cx} cy={cy} r={Math.max(2, 180 * acc)} fill={t >= bBank ? NEG : POS} fillOpacity={0.1} stroke={t >= bBank ? NEG : POS} strokeWidth={2.4} />
    {Array.from({ length: 36 }, (_, i) => { const a = R2() * Math.PI * 2, d = R2(); const ph = ((t * 1.3 + d) % 1); const r = lerp(R - 10, 180 * acc + 4, ph);
      return acc > 0.03 && <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r} x2={cx + Math.cos(a) * (r + 14)} y2={cy + Math.sin(a) * (r + 14)} stroke={NEG} strokeWidth={1.6} opacity={0.7 * (1 - ph)} />; })}
    <g opacity={rp(t, bBank, 0.4) * (1 - rp(t, bFour - 0.2, 0.3))}><Pill x={cx} y={cy + 8} s="bankrupt" size={32} bg={NEG} /></g>
    {t >= bFour && <g transform={`translate(${cx},${cy + 40}) scale(${0.9 + 0.1 * slam(t, bFour)})`}><Big x={0} y={0} s="4" size={150} c={NEG} /></g>}
    <g opacity={rp(t, bWeeks, 0.3)}><Lb x={cx} y={cy + 100} s="weeks" size={34} c={W(0.8)} /></g>
  </Svg>;
};

// ── broker · CASH: a gold ring fills with streaming gold coins (dots); "broker" pill on "broker's"; "bonus" on "bonus"
export const Broker04: React.FC<{ t: number; bBroker: number; bBonus: number }> = ({ t, bBroker, bBonus }) => {
  const cx = 960, cy = 450, R = 220; const fill = rp(t, 0, 2.4, EIO); const a1 = -Math.PI / 2 + fill * Math.PI * 2 - 0.0001; const R2 = rng(7);
  return <Svg>
    <Rings x={cx} y={cy} t={t} at={0} c={GOLD} R={420} />
    <Rays x={cx} y={cy} t={t} at={0} c={GOLD} n={24} r0={R + 20} r1={200} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.18)} strokeWidth={1.2} />
    <Glow d={`M${cx},${cy - R} A${R},${R} 0 ${fill > 0.5 ? 1 : 0} 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`} c={GOLD} sw={4} />
    <TickRing x={cx} y={cy} r={R - 30} t={t} n={72} major={6} c={GOLD} o={0.6} spin={8} e={fill} />
    {Array.from({ length: 60 }, (_, i) => { const a = R2() * Math.PI * 2, d = R2(); const ph = (t * 0.8 + d) % 1; const r = lerp(820, R + 8, ph * ph);
      return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r * 0.62} r={3} fill={GOLD} opacity={0.8 * ph} />; })}
    <g opacity={rp(t, bBroker, 0.4)}><Pill x={cx} y={cy + 10} s="broker" size={36} bg={GOLD} /></g>
    {t >= bBonus && <g transform={`translate(${cx},${cy - 100}) scale(${slam(t, bBonus) * 0.5 + 0.5})`}><Lb x={0} y={0} s="+ bonus" size={40} c={GOLD} /></g>}
    <Rings x={cx} y={cy - 100} t={t} at={bBonus} c={GOLD} R={140} />
  </Svg>;
};

// ── hook · random swarm (left) feeding the broker ring (right) along curved flows on "feeds"
export const Feeds04: React.FC<{ t: number; bFeeds: number }> = ({ t, bFeeds }) => {
  const sx = 600, sy = 460, bx = 1440, by = 460; const fl = rp(t, bFeeds, 0.8); const R2 = rng(99);
  return <Svg>
    <Swarm x={sx} y={sy} r={260} n={800} t={t} species={NOISE} seed={11 + Math.floor(t * 5) * 7} />
    <circle cx={bx} cy={by} r={150} fill="none" stroke={GOLD} strokeWidth={3} />
    <TickRing x={bx} y={by} r={120} t={t} n={48} major={6} c={GOLD} o={0.6} spin={10} />
    <Pill x={bx} y={by + 10} s="broker" size={30} bg={GOLD} />
    {[-1, -0.5, 0, 0.5, 1].map((k, j) => { const d = `M${sx + 270},${sy + k * 120} C${sx + 520},${sy + k * 200} ${bx - 380},${by + k * 80} ${bx - 160},${by + k * 40}`; return <g key={j}>{dr(d, fl, NEG, 1.5, { strokeOpacity: 0.5 })}</g>; })}
    {fl > 0 && Array.from({ length: 40 }, (_, i) => { const k = [-1, -0.5, 0, 0.5, 1][i % 5]; const ph = (t * 0.6 + R2()) % 1; const u = ph, iu = 1 - u;
      const p0 = [sx + 270, sy + k * 120], p1 = [sx + 520, sy + k * 200], p2 = [bx - 380, by + k * 80], p3 = [bx - 160, by + k * 40];
      const x = iu ** 3 * p0[0] + 3 * iu * iu * u * p1[0] + 3 * iu * u * u * p2[0] + u ** 3 * p3[0], y = iu ** 3 * p0[1] + 3 * iu * iu * u * p1[1] + 3 * iu * u * u * p2[1] + u ** 3 * p3[1];
      return <circle key={i} cx={x} cy={y} r={3.5} fill={u > 0.7 ? GOLD : NEG} opacity={fl * 0.9} />; })}
  </Svg>;
};

// ── can · swarm reseeds; on "rich" the best 10% light mint, the rest dim; small "?" on "survive"
export const Can04: React.FC<{ t: number; bRich: number; bQ: number }> = ({ t, bRich, bQ }) => {
  const el = rp(t, bRich, 0.5); return <Svg>
    <Swarm x={960} y={470} r={340} t={t} e={rp(t, 0, 1.3, EIO)} elite={0.1 * el} die={0.5 * el} seed={31} />
    <Rings x={960} y={470} t={t} at={bRich} c={POS} R={420} />
    <QMark t={t} fs={false} x={1560} y={300} size={200} at={bQ} />
  </Svg>;
};
