// BOTS v1 · 09_champion — round 5, the champion: born in the last generation (coalescent family tree → gold crown, "Dec 2025"), 0 live months
// (empty 9-month ring), its rule on a Nasdaq price line (2-h average band, −2σ, 32-h average, BUY), weekday ring with Thursday struck + 16-h clock arc,
// the 2025 backtest ($38,988 vs twin $1,483), survivorship (a fan of curves, all but one die), 37,000,000 swarm with one gold dot, the bracket of
// the data that picked it, López de Prado + best-of-N trials curve, live months (ZeroBars), −$3,335 / +$2,093 / gold +$6,557, the coin flip in a suit,
// 1 → 100 lattice, OpenHedge agent (logo drawn by the act, alone). All curve/tree/bar shapes are ILLUSTRATIVE; printed numbers come from SRC / narration.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Swarm, Crown, Twin, ZeroBars, W, rp, lerp, c01, rng, EIO, GOLD, TEAL } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { fmtN, slam, Strike } from "../../exits1/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";

const CH = SRC.champ;
export const MINUS = "−";
/** "$38,988" / "−$3,335" / "+$4,976" (plus = show a + sign on positives). */
export const money = (v: number, plus = false) => `${v < 0 ? MINUS : plus && v > 0 ? "+" : ""}$${fmtN(Math.abs(v))}`;
const GA = Math.PI * (3 - Math.sqrt(5));

// ── born · a coalescent family tree: 16 founder lineages on the left merge pairwise, generation by generation, into ONE point on the right
// (the very last generation); 72 generation ticks run under it; the champion's lineage glows gold on "last"; Crown lands at the tip;
// "Dec 2025" on "december", "2025" pulse on "twenty-five".  b = [last, december, year]
const TREE = (() => {
  const levels: { x: number; ys: number[] }[] = []; let ys = Array.from({ length: 16 }, (_, i) => 210 + i * 32); let x = 260;
  levels.push({ x, ys });
  while (ys.length > 1) { x += 280; const nx: number[] = []; for (let i = 0; i < ys.length; i += 2) nx.push((ys[i] + ys[i + 1]) / 2); ys = nx; levels.push({ x, ys }); }
  return levels; // 5 levels: 16 → 8 → 4 → 2 → 1, x 260 … 1380
})();
export const Birth09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [last, dec, yr] = b; const tipX = TREE[TREE.length - 1].x + 160, tipY = TREE[TREE.length - 1].ys[0];
  const segs: { d: string; lv: number; gold: boolean }[] = [];
  TREE.forEach((L, lv) => { if (lv === TREE.length - 1) return; const N = TREE[lv + 1];
    L.ys.forEach((y, i) => { const py = N.ys[Math.floor(i / 2)]; segs.push({ d: `M${L.x},${y} C${L.x + 140},${y} ${N.x - 140},${py} ${N.x},${py}`, lv, gold: i === 5 >> lv }); }); });
  const goldE = rp(t, last, 0.9, EIO); const cr = rp(t, last + 0.3, 0.6);
  return <Svg>
    {segs.map((s, k) => { const e = rp(t, 0.05 + s.lv * 0.18, 0.5, EIO); return <g key={k}>{dr(s.d, e, W(0.32), 1.4)}{s.gold && goldE > 0 && <Glow d={s.d} c={GOLD} sw={2.4} e={c01(goldE * 4 - s.lv)} />}</g>; })}
    {TREE[0].ys.map((y, i) => <circle key={i} cx={TREE[0].x} cy={y} r={4.5} fill={i === 5 && goldE > 0 ? GOLD : W(0.75)} opacity={rp(t, 0, 0.3)} />)}
    {(() => { const L = TREE[TREE.length - 1]; const d = `M${L.x},${L.ys[0]} L${tipX},${tipY}`; return <>{dr(d, rp(t, 0.8, 0.4), W(0.32), 1.4)}{goldE > 0 && <Glow d={d} c={GOLD} sw={2.4} e={c01(goldE * 4 - 4)} />}</>; })()}
    {/* 72 generation ticks */}
    {Array.from({ length: 72 }, (_, i) => { const x = lerp(260, tipX, i / 71); const e = rp(t, 0.1 + i * 0.012, 0.25); const isL = i === 71;
      return <line key={i} x1={x} x2={x} y1={760} y2={760 - (i % 12 === 0 || isL ? 26 : 12)} stroke={isL && t >= last ? GOLD : W(0.45)} strokeWidth={isL ? 3 : 1.2} opacity={e} />; })}
    <line x1={250} x2={tipX + 10} y1={760} y2={760} stroke={W(0.3)} strokeWidth={1.2} opacity={rp(t, 0.1, 0.5)} />
    <Lb x={260} y={810} s="2020" size={28} c={W(0.6)} o={rp(t, 0.3, 0.4)} />
    <g opacity={rp(t, last, 0.4)}><Lb x={tipX - 160} y={810} s="last generation" size={28} c={GOLD} a="end" /></g>
    <Crown x={tipX} y={tipY} t={t} e={cr} size={52} />
    <Rings x={tipX} y={tipY} t={t} at={last + 0.3} c={GOLD} R={220} n={3} />
    <g opacity={rp(t, dec, 0.4)} transform={`translate(0,${(1 - rp(t, dec, 0.4)) * 14})`}><Pill x={tipX} y={tipY + 110} s={CH.born} bg={GOLD} size={34} /></g>
    <Rings x={tipX} y={tipY + 110} t={t} at={yr} c={GOLD} R={160} n={2} />
  </Svg>;
};

// ── never · the champion's crown beside an empty 9-month ring (Jan–Sep, all dotted): "0" slams on "zero", "live months" on "live".  b = [zero, live]
const MON9 = ["J", "F", "M", "A", "M", "J", "J", "A", "S"];
export const Never09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [zero, live] = b; const cx = 1160, cy = 450, r = 250; const e = rp(t, 0, 0.7, EIO);
  return <Svg>
    <Crown x={560} y={500} t={t} size={56} />
    {MON9.map((m, i) => { const a0 = -Math.PI / 2 + (i / 9) * Math.PI * 2 + 0.06, a1 = a0 + (Math.PI * 2) / 9 - 0.12; const am = (a0 + a1) / 2;
      const d = `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 0 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`;
      return <g key={i} opacity={c01(e * 9 - i * 0.7)}>{dr(d, 1, W(0.45), 2, { strokeDasharray: "3 9" })}
        <Lb x={cx + Math.cos(am) * (r + 46)} y={cy + Math.sin(am) * (r + 46) + 10} s={m} size={28} c={W(0.6)} /></g>; })}
    <TickRing x={cx} y={cy} r={r - 40} t={t} n={90} major={10} c={W(0.25)} o={0.6} e={e} spin={3} />
    {t >= zero && <g transform={`translate(${cx},${cy + 58}) scale(${1 + 0.1 * (slam(t, zero) - 1)})`}><Big x={0} y={0} s="0" size={170} /></g>}
    <Rings x={cx} y={cy} t={t} at={zero} c={C.peach} R={330} n={2} />
    <g opacity={rp(t, live, 0.4)}><Lb x={cx} y={cy + r + 110} s="live months" size={34} c="#fff" /></g>
    <g opacity={rp(t, live + 0.3, 0.4)}><Lb x={560} y={640} s="2026" size={30} c={W(0.6)} /></g>
  </Svg>;
};

// ── rule / std / b32 · Nasdaq price line (logo drawn by the act). The price walks, then drops through the lower band of its 2-hour average
// ("−2σ"), and is also below its slow 32-hour average → BUY.  b = [nasdaq, drops, two(σ), twoHour, b32, thirtyTwo, buy]
const NP = 160; const PX0 = 200, PX1 = 1460, PY = 470;
const PRICE = (() => { const R = rng(926); let w = 0; return Array.from({ length: NP + 1 }, (_, i) => { const u = i / NP; w = w * 0.86 + (R() - 0.5) * 14;
  return PY - 60 * Math.sin(u * 4.2) - 30 * u + w + 230 * Math.exp(-Math.pow((u - 0.78) / 0.045, 2)); }); })();
const MA = (k: number) => PRICE.map((_, i) => { const a = Math.max(0, i - k); const s = PRICE.slice(a, i + 1); return s.reduce((x, y) => x + y, 0) / s.length; });
const MA2 = MA(14), MA32 = MA(60); const SIG = 62; const DIP = Math.round(0.78 * NP);
const pts = (ys: number[], n: number) => ys.slice(0, n + 1).map((y, i) => [lerp(PX0, PX1, i / NP), y] as const);
export const Rule09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ndq, drop, sd, avg, b32, l32, buy] = b;
  const n = Math.round(lerp(0, DIP - 22, rp(t, 0.1, Math.max(0.5, drop - 0.2), EIO)) + lerp(0, 22, rp(t, drop, 0.7, EIO)) + lerp(0, NP - DIP, rp(t, buy + 0.2, 0.9, EIO)));
  const band = rp(t, sd, 0.8, EIO), mid = rp(t, avg, 0.8, EIO), slow = rp(t, b32, 1.0, EIO); const [dx, dy] = [lerp(PX0, PX1, DIP / NP), PRICE[DIP]];
  const lower = MA2.map((y) => y + SIG), upper = MA2.map((y) => y - SIG); const tip = pts(PRICE, n)[n];
  return <Svg>
    <line x1={PX0 - 20} x2={PX1 + 30} y1={790} y2={790} stroke={W(0.35)} strokeWidth={1.2} opacity={rp(t, 0, 0.5)} />
    {Array.from({ length: 25 }, (_, i) => <line key={i} x1={lerp(PX0, PX1, i / 24)} x2={lerp(PX0, PX1, i / 24)} y1={790} y2={i % 6 === 0 ? 772 : 782} stroke={W(0.35)} opacity={rp(t, 0.05 + i * 0.01, 0.3)} />)}
    {/* 2-hour average band: ±2σ */}
    {band > 0 && <>{dr(path(pts(upper, NP)), band, W(0.35), 1.4, { strokeDasharray: "4 7" })}<Glow d={path(pts(lower, NP))} c={NEG} sw={1.8} e={band} o={0.9} /></>}
    {mid > 0 && dr(path(pts(MA2, NP)), mid, "#fff", 1.6, { strokeOpacity: 0.7 })}
    {slow > 0 && <Glow d={path(pts(MA32, NP))} c={TEAL} sw={2} e={slow} />}
    <Glow d={path(pts(PRICE, n))} c={W(0.92)} sw={2.4} e={1} />
    {n > 0 && <circle cx={tip[0]} cy={tip[1]} r={6} fill="#fff" />}
    <g opacity={band}><Lb x={dx + 30} y={lower[DIP] + 64} s={`${MINUS}2σ`} size={40} c={NEG} a="start" w={400} /></g>
    <g opacity={mid}><Lb x={PX1 + 20} y={MA2[NP] - 6} s="2-h avg" size={28} c="#fff" a="start" /></g>
    <g opacity={slow}><Lb x={PX1 + 20} y={MA32[NP] + 34} s="32-h avg" size={28} c={TEAL} a="start" /></g>
    <Rings x={dx} y={dy} t={t} at={drop + 0.5} c={NEG} R={160} n={2} />
    {t >= buy && <g><circle cx={dx} cy={dy} r={11} fill={POS} /><circle cx={dx} cy={dy} r={26} fill="none" stroke={POS} strokeWidth={2} /></g>}
    <Rings x={dx} y={dy} t={t} at={buy} c={POS} R={200} n={3} />
    <g opacity={rp(t, buy, 0.4)}><Pill x={dx} y={dy + 120} s="BUY" bg={POS} size={34} /></g>
    <g opacity={rp(t, ndq + 0.2, 0.4) * (1 - rp(t, sd, 0.3))}><Lb x={PX0} y={300} s="price" size={30} c="#fff" a="start" /></g>
    <g opacity={rp(t, l32 - 0.4, 0.3)}><Lb x={dx} y={dy + 190} s="below both" size={28} c={W(0.7)} /></g>
  </Svg>;
};

// ── thu / h16 / why · trading-week ring (M T W T F); Thursday dims on "never", struck coral on "Thursday"; a 24-h clock where a mint arc sweeps
// 16 of 24 hours on "sixteen" ("16 h"); "?" pulses over Thursday on "nobody", again on "Thursdays".  b = [never, thursday, hold, sixteen, nobody, thursdays]
const DAYS = ["M", "T", "W", "T", "F"];
export const Week09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [nev, thu, hold, six, nob, thus] = b; const cx = 620, cy = 450, r = 230; const e = rp(t, 0, 0.7, EIO);
  const pos = (i: number) => { const a = -Math.PI / 2 + (i / 5) * Math.PI * 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const; };
  const [tx, ty] = pos(3); const st = rp(t, thu, 0.35, EIO);
  const ccx = 1360, ccy = 450, cr = 210; const ce = rp(t, hold, 0.6, EIO); const sw = rp(t, six, 1.0, EIO) * (16 / 24);
  const a0 = -Math.PI / 2, a1 = a0 + sw * Math.PI * 2;
  return <Svg>
    <TickRing x={cx} y={cy} r={r} t={t} n={35} major={7} c={W(0.4)} e={e} spin={2} />
    {DAYS.map((d, i) => { const [x, y] = pos(i); const isT = i === 3; const dim = isT ? rp(t, nev, 0.4) : 0;
      return <g key={i} opacity={c01(e * 5 - i * 0.6)}>
        <circle cx={x} cy={y} r={46} fill="rgba(4,9,13,0.7)" stroke={isT && st > 0 ? NEG : W(0.8)} strokeWidth={isT && st > 0 ? 3 : 2} opacity={1 - 0.3 * dim} />
        <Lb x={x} y={y + 13} s={d} size={38} c={isT && st > 0 ? NEG : "#fff"} />
      </g>; })}
    <Strike x0={tx - 52} y0={ty + 52} x1={tx + 52} y1={ty - 52} e={st} sw={5} />
    <Strike x0={tx - 52} y0={ty - 52} x1={tx + 52} y1={ty + 52} e={rp(t, thu + 0.15, 0.3, EIO)} sw={5} />
    <Rings x={tx} y={ty} t={t} at={thu} c={NEG} R={160} n={2} />
    <g opacity={e}><Lb x={cx} y={cy + 14} s="week" size={30} c={W(0.6)} /></g>
    {ce > 0 && <g opacity={ce}>
      <circle cx={ccx} cy={ccy} r={cr} fill="none" stroke={W(0.3)} strokeWidth={1.4} />
      {Array.from({ length: 24 }, (_, i) => { const a = -Math.PI / 2 + (i / 24) * Math.PI * 2; const L = i % 6 === 0 ? 22 : 11; const on = i < Math.round(sw * 24);
        return <line key={i} x1={ccx + Math.cos(a) * (cr + 6)} y1={ccy + Math.sin(a) * (cr + 6)} x2={ccx + Math.cos(a) * (cr + 6 + L)} y2={ccy + Math.sin(a) * (cr + 6 + L)} stroke={on ? POS : W(0.5)} strokeWidth={i % 6 === 0 ? 2 : 1.2} />; })}
      {sw > 0.001 && <Glow d={`M${ccx + Math.cos(a0) * (cr - 24)},${ccy + Math.sin(a0) * (cr - 24)} A${cr - 24},${cr - 24} 0 ${sw > 0.5 ? 1 : 0} 1 ${ccx + Math.cos(a1) * (cr - 24)},${ccy + Math.sin(a1) * (cr - 24)}`} c={POS} sw={6} e={1} />}
      <line x1={ccx} y1={ccy} x2={ccx + Math.cos(a1) * (cr - 50)} y2={ccy + Math.sin(a1) * (cr - 50)} stroke={POS} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={ccx} cy={ccy} r={6} fill={POS} />
      <g opacity={rp(t, six, 0.4)}><Big x={ccx} y={ccy + cr + 120} s="16 h" size={96} c={POS} /></g>
      <g opacity={1 - rp(t, six, 0.3)}><Lb x={ccx} y={ccy + cr + 90} s="hold" size={34} c="#fff" /></g>
    </g>}
    {t >= nob && <QMark t={t} at={nob} x={tx - 190} y={ty - 10} size={150} fs={false} color={NEG} />}
    <Rings x={tx} y={ty} t={t} at={thus} c={C.peach} R={200} n={2} />
  </Svg>;
};

// ── bt / m38 / tw · the 2025 backtest: the champion's mint curve shoots up (Twin motif) and $38,988 SLAMS on the cue (cash); its twin (coral dashed)
// fades in on "twin", $1,483 on "one"; "same year" bracket on "eighty-three".  b = [backtest, year, m38, twin, one, end]
export const Backtest09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bt, yr, m38, tw, one, end] = b; const X = 700, Y = 600, Wd = 1000, H = 400; const e = rp(t, 0.1, Math.max(0.6, m38 - 0.1), EIO);
  return <Svg>
    <Twin x={X} y={Y} w={Wd} h={H} t={t} e={e} botEnd={1} twinEnd={0.12} seed={38} twinO={rp(t, tw, 0.6)} />
    <g opacity={rp(t, bt, 0.4)}><Pill x={X} y={Y + 120} s="backtest" size={32} /></g>
    <g opacity={rp(t, yr, 0.4)}><Lb x={X - Wd / 2} y={Y + 60} s="Jan 2025" size={28} c={W(0.6)} a="start" /><Lb x={X + Wd / 2} y={Y + 60} s="Dec 2025" size={28} c={W(0.6)} a="end" /></g>
    <Rings x={X} y={Y + 120} t={t} at={yr} c={C.peach} R={140} n={2} />
    {t >= m38 && <><Crown x={X + Wd / 2} y={Y - H - 6} t={t - m38} size={28} />
      <g transform={`translate(1290,${Y - H + 40}) scale(${1 + 0.1 * (slam(t, m38) - 1)})`}><Big x={0} y={0} s={money(CH.bt2025)} size={130} c={GOLD} a="start" /></g>
      <Rings x={X + Wd / 2} y={Y - H} t={t} at={m38} c={GOLD} R={300} n={4} /><Rays x={X + Wd / 2} y={Y - H} t={t} at={m38} c={GOLD} n={18} r0={60} r1={170} />
      <g opacity={rp(t, m38 + 0.5, 0.4)}><Lb x={1296} y={Y - H + 90} s="champion" size={30} c="#fff" a="start" /></g></>}
    {t >= one && <><Big x={1290} y={Y - 10} s={money(CH.bt2025twin)} size={96} c={NEG} a="start" o={rp(t, one, 0.3)} />
      <Rings x={X + Wd / 2} y={Y - H * 0.12} t={t} at={one} c={NEG} R={160} n={2} /></>}
    <g opacity={rp(t, tw, 0.4)}><Lb x={1296} y={Y + 40} s="twin" size={30} c={NEG} a="start" /></g>
    {/* the gap between them, on "eighty-three" */}
    {(() => { const g = rp(t, end, 0.6, EIO); return g > 0 && <g opacity={g}>
      <line x1={X + Wd / 2 + 40} x2={X + Wd / 2 + 40} y1={Y - H * 0.12} y2={lerp(Y - H * 0.12, Y - H, g)} stroke={GOLD} strokeWidth={2} strokeDasharray="3 6" />
      {[Y - H * 0.12, Y - H].map((y, k) => <line key={k} x1={X + Wd / 2 + 28} x2={X + Wd / 2 + 52} y1={y} y2={y} stroke={GOLD} strokeWidth={2} />)}</g>; })()}
  </Svg>;
};

// ── sb · survivorship: a fan of 64 thin random equity curves from one origin; on "survivorship" all but the top one turn coral and fade; the survivor
// glows gold; "survivorship bias" pill on "bias"; rings on "purest".  b = [survivorship, bias, purest]
const FAN = (() => { const R = rng(37); return Array.from({ length: 64 }, () => { let y = 0, v = 0; return Array.from({ length: 61 }, (_, i) => { if (i) { v = v * 0.6 + (R() - 0.5) * 30; y += v; } return y; }); }); })();
const BEST = FAN.reduce((bi, c, i) => (c[60] < FAN[bi][60] ? i : bi), 0); // most negative y = highest curve
export const Surv09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sv, bias, pure] = b; const X0 = 260, X1 = 1380, Y0 = 520; const e = rp(t, 0, 0.9, EIO); const die = rp(t, sv, 1.0, EIO);
  const P = (c: number[]) => c.map((y, i) => [lerp(X0, X1, i / 60), Y0 + y * 0.9] as const); const bp = P(FAN[BEST]);
  return <Svg>
    <line x1={X0 - 20} x2={X1 + 20} y1={Y0} y2={Y0} stroke={W(0.22)} strokeDasharray="2 8" />
    {FAN.map((c, i) => i === BEST ? null : <g key={i} opacity={(1 - die) * 0.8}>{dr(path(P(c)), e, die > 0.15 ? NEG : W(0.75), 1.6)}</g>)}
    <Glow d={path(bp)} c={die > 0.3 ? GOLD : W(0.8)} sw={die > 0.3 ? 2.8 : 1.4} e={e} />
    {die > 0.3 && <circle cx={bp[60][0]} cy={bp[60][1]} r={8} fill={GOLD} />}
    <circle cx={X0} cy={Y0} r={6} fill="#fff" opacity={e} />
    <Rings x={bp[60][0]} y={bp[60][1]} t={t} at={pure} c={GOLD} R={220} n={3} />
    <g opacity={rp(t, sv + 0.3, 0.4)}><Lb x={bp[60][0] + 30} y={bp[60][1] + 10} s="1 survivor" size={30} c={GOLD} a="start" /></g>
    <g opacity={rp(t, bias, 0.4)} transform={`translate(0,${(1 - rp(t, bias, 0.4)) * 14})`}><Pill x={820} y={830} s="survivorship bias" bg={GOLD} size={36} /></g>
  </Svg>;
};

// ── breed · the Swarm (static so the Crown can sit on the champ dot): "37,000,000" counts from "thirty-seven" and lands on "million", then the ONE
// gold dot lights + Crown on "one", gold rays on "brilliant".  b = [thirty, million, one, brilliant]
const SW = { x: 640, y: 470, r: 360, n: 1300, champ: 742 };
const champXY = () => { const ga = GA; const rr = SW.r * Math.sqrt((SW.champ + 0.5) / SW.n), a = SW.champ * ga; return [SW.x + Math.cos(a) * rr, SW.y + Math.sin(a) * rr] as const; };
export const Breed09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [th, mil, one, bril] = b; const on = t >= one; const [gx, gy] = champXY(); const v = count(t, th, Math.max(0.3, mil - th), SRC.botsTotal);
  return <Svg>
    <Swarm x={SW.x} y={SW.y} r={SW.r} n={SW.n} t={t} e={rp(t, 0, 1.0, EIO)} spin={0} breathe={0} champ={on ? SW.champ : -1} o={on ? 0.75 : 1} />
    {on && <Crown x={gx} y={gy} t={t - one} size={34} />}
    <Rings x={gx} y={gy} t={t} at={one} c={GOLD} R={260} n={3} />
    <Rays x={gx} y={gy} t={t} at={bril} c={GOLD} n={20} r0={50} r1={190} />
    {t >= th && <Big x={1470} y={470} s={fmtN(v)} size={118} c={t >= mil ? "#fff" : W(0.8)} />}
    <g opacity={rp(t, mil, 0.4)}><Lb x={1470} y={540} s="bots" size={34} c="#fff" /></g>
    <g opacity={rp(t, one, 0.4)}><Pill x={1470} y={660} s="1 looks brilliant" bg={GOLD} size={32} /></g>
  </Svg>;
};

// ── picked · the data that picked it: a 2020 → 2025 strip of 72 month ticks under a gold bracket; the champion's crown sits ON the bracket and a loop
// arrow runs from the data up to the crown and back.  b = [picked]
export const Picked09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pk] = b; const X0 = 380, X1 = 1540, Y = 640; const e = rp(t, 0, 0.6, EIO); const lp = rp(t, pk - 0.4, 0.9, EIO);
  return <Svg>
    {Array.from({ length: 72 }, (_, i) => { const x = lerp(X0, X1, i / 71); return <line key={i} x1={x} x2={x} y1={Y} y2={Y - (i % 12 === 0 ? 30 : 14)} stroke={GOLD} strokeOpacity={0.75} strokeWidth={1.4} opacity={c01(e * 72 / 8 - i / 8)} />; })}
    <line x1={X0} x2={X1} y1={Y} y2={Y} stroke={W(0.4)} />
    <Lb x={X0} y={Y + 50} s="2020" size={30} c={W(0.7)} /><Lb x={X1} y={Y + 50} s="2025" size={30} c={W(0.7)} />
    {dr(`M${X0},${Y - 60} L${X0},${Y - 80} L${X1},${Y - 80} L${X1},${Y - 60}`, e, GOLD, 2.4)}
    <Crown x={960} y={Y - 220} t={t + 3} size={48} />
    {lp > 0 && <><Glow d={`M${X1 - 120},${Y - 90} C${X1 - 120},${Y - 330} ${1100},${Y - 330} ${1010},${Y - 230}`} c={GOLD} sw={2.2} e={lp} o={0.85} />
      <Glow d={`M${910},${Y - 230} C${820},${Y - 330} ${X0 + 120},${Y - 330} ${X0 + 120},${Y - 90}`} c={GOLD} sw={2.2} e={c01(lp * 2 - 1)} o={0.85} /></>}
    <g opacity={rp(t, pk, 0.4)}><Pill x={960} y={Y + 140} s="same data" bg={GOLD} size={34} /></g>
  </Svg>;
};

// ── lp overlay (PersonBadge drawn by the act at x≈520): the best-of-N backtest curve (log x: number of trials; the best score keeps rising like
// √(2 ln N)) with dot columns per decade, the max of each column gold; draws on "name"; "backtest overfitting" pill on "backtest".  b = [name, backtest]
const ZMAX = (k: number) => Math.sqrt(2 * Math.log(Math.pow(10, k) + 1)); // expected best of N = 10^k trials ≈ √(2 ln N)
const COLS = (() => { const R = rng(4406); return Array.from({ length: 8 }, (_, k) => { const m = ZMAX(k); return [m, ...Array.from({ length: 3 + k * 2 }, () => m - 0.25 - R() * (1.2 + k * 0.35))]; }); })();
export const Overfit09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [nm, bt] = b; const X0 = 1000, X1 = 1720, Y0 = 700, Y1 = 220; const e = rp(t, nm - 0.3, 1.2, EIO); const ax = rp(t, 0, 0.6, EIO);
  const yOf = (z: number) => lerp(Y0 - 40, Y1 + 30, (z + 1.6) / 7.6);
  const curve = Array.from({ length: 61 }, (_, i) => { const u = i / 60; return [lerp(X0 + 40, X1 - 40, u), yOf(ZMAX(u * 7))] as const; });
  return <Svg>
    <line x1={X0} x2={X1 + 20} y1={Y0} y2={Y0} stroke={W(0.5)} strokeWidth={1.4} opacity={ax} />
    <line x1={X0} x2={X0} y1={Y0} y2={Y1 - 20} stroke={W(0.5)} strokeWidth={1.4} opacity={ax} />
    {COLS.map((col, k) => { const x = lerp(X0 + 40, X1 - 40, k / 7); const mx = col[0]; return <g key={k} opacity={rp(t, 0.2 + k * 0.12, 0.3)}>
      <line x1={x} x2={x} y1={Y0} y2={Y0 + 12} stroke={W(0.5)} />
      {col.map((z, j) => <circle key={j} cx={x + ((j * 37) % 9) - 4} cy={yOf(z)} r={z === mx ? 6 : 3} fill={z === mx ? GOLD : W(0.55)} />)}</g>; })}
    {e > 0 && <Glow d={path(curve)} c={GOLD} sw={2.6} e={e} />}
    <g opacity={ax}><Lb x={(X0 + X1) / 2} y={Y0 + 56} s="trials (log)" size={28} c={W(0.7)} />
      <text x={X0 - 24} y={(Y0 + Y1) / 2} transform={`rotate(-90 ${X0 - 24} ${(Y0 + Y1) / 2})`} textAnchor="middle" fill={W(0.7)} fontFamily={display} fontSize={28}>best backtest</text></g>
    <g opacity={rp(t, bt, 0.4)} transform={`translate(0,${(1 - rp(t, bt, 0.4)) * 14})`}><Pill x={1360} y={830} s="backtest overfitting" bg={GOLD} size={36} /></g>
    <Rings x={X1 - 20} y={curve[60][1]} t={t} at={bt} c={GOLD} R={200} n={2} />
  </Svg>;
};

// ── live / mar / apr / may · live months: "2026" + the gold crown goes live; ZeroBars for the five spoken months only (Mar −$4,406, Apr +$4,976;
// May/Jun/Jul: NO values in the source → neutral: no height, dashed coral ring with a "−" sign only); Big hero numbers on each spoken value.  b = [live, mar, minus, apr, plus, may, jun, jul]
export const Live09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lv, mar, minus, apr, plus, may, jun, jul] = b; const k = 0.05;
  const vals = [CH.mar, CH.apr, 0, 0, 0]; // May/Jun/Jul: no height (source gives no values)
  const lit = (at: number) => rp(t, at, 0.3);
  return <Svg>
    <Crown x={1460} y={170} t={t} size={30} />
    <g opacity={rp(t, lv, 0.4)}><Pill x={1620} y={170} s="live" bg={POS} size={30} /><Lb x={1390} y={180} s="2026" size={30} c={W(0.7)} a="end" /></g>
    {[0, 1, 2, 3, 4].map((i) => <circle key={`s${i}`} cx={960 - 650 + 260 * (i + 0.5)} cy={500} r={5} fill="none" stroke={W(0.5)} strokeWidth={1.5} opacity={rp(t, 0.2 + i * 0.12, 0.3)} />)}
    <ZeroBars t={t} vals={vals} labels={["Mar", "Apr", "May", "Jun", "Jul"]} land={[minus, plus, may, jun, jul]} x={960} y={500} w={1300} scale={k}
      fmt={() => ""} col={(i) => (i === 1 ? POS : NEG)} />
    {[may, jun, jul].map((a, j) => { const cx = 960 - 650 + 260 * (j + 2.5); return <g key={`n${j}`} opacity={rp(t, a, 0.35)}><circle cx={cx} cy={570} r={30} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="5 6" /><Lb x={cx} y={582} s="−" size={36} c={NEG} /></g>; })}
    {t >= minus && <Big x={440} y={500 - CH.mar * k + 84} s={money(CH.mar)} size={76} c={NEG} o={rp(t, minus, 0.3)} />}
    {t >= plus && <Big x={700} y={500 - CH.apr * k - 26} s={money(CH.apr, true)} size={76} c={POS} o={rp(t, plus, 0.3)} />}
    {[mar, apr, may, jun, jul].map((a, i) => <g key={i} opacity={lit(a) * (1 - rp(t, a + 1.2, 0.5) * 0.6)}><circle cx={960 - 650 + 260 * (i + 0.5)} cy={500} r={9} fill={i === 1 ? POS : NEG} /></g>)}
    <Rings x={960 - 650 + 130} y={500 + 120} t={t} at={minus} c={NEG} R={180} n={2} />
    <Rings x={960 - 650 + 390} y={500 - 120} t={t} at={plus} c={POS} R={180} n={2} />
    <g opacity={rp(t, may, 0.4)}><Lb x={1350} y={820} s="3 losing months" size={30} c={NEG} /></g>
  </Svg>;
};

// ── total / twin / gold · nine months: the crown TIPS coral on the cue (crash), "9 months" pill; three bars over zero land on the spoken values:
// champion −$3,335 (on "minus"), twin +$2,093 (on "two"), run-1 champion GOLD +$6,557 (on "six"); a gold crown for run 1 on "gold".
// b = [minus, twinCue, two, first, gold, six]
export const Total09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [minus, tc, two, first, gold, six] = b; const Y = 500; const k = 0.045;
  return <Svg>
    <ZeroBars t={t} vals={[CH.total, CH.twin, CH.run1ChampGold]} labels={["", "", ""]} land={[minus, two, six]} x={960} y={Y} w={1200} scale={k}
      fmt={() => ""} col={(i) => (i === 0 ? NEG : i === 1 ? POS : GOLD)} hl={2} />
    <Crown x={560} y={Y - 110} t={t} size={40} fall={0} />
    <Rings x={560} y={Y - 110} t={t} at={0} c={NEG} R={360} n={4} />
    <g opacity={rp(t, 0.1, 0.4) * (1 - rp(t, minus, 0.3))}><Pill x={960} y={Y + 300} s="9 months" size={36} /></g>
    {t >= minus && <g transform={`translate(560,${Y - CH.total * k + 110}) scale(${1 + 0.1 * (slam(t, minus) - 1)})`}><Big x={0} y={0} s={money(CH.total)} size={100} c={NEG} /></g>}
    <g opacity={rp(t, minus, 0.4)}><Lb x={560} y={Y - CH.total * k + 160} s="champion" size={30} c="#fff" /></g>
    {t >= two && <Big x={960} y={Y - CH.twin * k - 36} s={money(CH.twin, true)} size={80} c={POS} o={rp(t, two, 0.3)} />}
    <g opacity={rp(t, tc, 0.4)}><Lb x={960} y={Y + 50} s="twin" size={30} c="#fff" /></g>
    <Rings x={960} y={Y} t={t} at={tc} c={POS} R={180} n={2} />
    <g opacity={rp(t, first, 0.4)}><Lb x={1360} y={Y + 50} s="run 1 champion" size={30} c={GOLD} /></g>
    <Crown x={1360} y={Y + 170} t={t} e={rp(t, gold, 0.6)} size={36} />
    <Rings x={1360} y={Y + 170} t={t} at={gold} c={GOLD} R={200} n={2} />
    {t >= six && <Big x={1360} y={Y - CH.run1ChampGold * k - 36} s={money(CH.run1ChampGold, true)} size={80} c={GOLD} o={rp(t, six, 0.3)} />}
    <Rays x={1360} y={Y - CH.run1ChampGold * k} t={t} at={six} c={GOLD} n={16} r0={40} r1={150} />
  </Svg>;
};

// ── coin / flip · two crowns as the two faces of one coin (thin ellipse squash): gold face "wins" on "wins", turns to the coral face on "loses";
// on the cue `flip` it spins fast (flip SFX); "≠ science" on "science"; a thin lapel V + bow tie ("nice suit") on "suit".  b = [wins, loses, flip, science, suit]
export const Coin09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wins, loses, flip, sci, suit] = b; const cx = 960, cy = 420, R = 200;
  const ph = (t < loses ? 0 : rp(t, loses, 0.5, EIO) * Math.PI) + (t < flip ? 0 : Math.min(1, (t - flip) / 1.4) * 7 * Math.PI + 0.35 * Math.sin(Math.max(0, t - flip - 1.4) * 2.2));
  const sq = Math.cos(ph); const face = sq >= 0; const ry = Math.max(0.04, Math.abs(sq)); const col = face ? GOLD : NEG; const e = rp(t, 0, 0.6, EIO);
  const lap = rp(t, suit, 0.6, EIO);
  return <Svg>
    <g opacity={e}>
      <ellipse cx={cx} cy={cy + 14} rx={R} ry={R * ry} fill="none" stroke={col} strokeOpacity={0.35} strokeWidth={2} />
      <ellipse cx={cx} cy={cy} rx={R} ry={R * ry} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={2.6} />
      <ellipse cx={cx} cy={cy} rx={R - 22} ry={(R - 22) * ry} fill="none" stroke={col} strokeOpacity={0.4} strokeWidth={1.2} strokeDasharray="2 7" />
      <g transform={`translate(${cx},${cy}) scale(1,${ry}) translate(${-cx},${-cy})`}><Crown x={cx} y={cy + 50} t={t} size={52} fall={face ? -1 : 0} /></g>
    </g>
    <g opacity={rp(t, wins, 0.4) * (face ? 1 : 0.25)}><Pill x={cx - 380} y={cy} s="wins" bg={GOLD} size={36} /></g>
    <g opacity={rp(t, loses, 0.4) * (face ? 0.25 : 1)}><Pill x={cx + 380} y={cy} s="loses" bg={NEG} size={36} /></g>
    <Rings x={cx} y={cy} t={t} at={flip} c={C.peach} R={340} n={4} />
    {(() => { const o = rp(t, sci, 0.4); const x = 1500, y = 240; return <g opacity={o}>
      <line x1={x - 150} x2={x - 106} y1={y - 22} y2={y - 22} stroke="#fff" strokeWidth={3} /><line x1={x - 150} x2={x - 106} y1={y - 6} y2={y - 6} stroke="#fff" strokeWidth={3} />
      <line x1={x - 118} x2={x - 138} y1={y - 40} y2={y + 12} stroke="#fff" strokeWidth={3} />
      <Lb x={x - 86} y={y} s="science" size={44} c="#fff" a="start" /></g>; })()}
    {lap > 0 && <g opacity={lap}>
      {dr(`M${cx - 520},${cy + 470} L${cx - 470},${cy + 270} L${cx - 170},${cy + 210} L${cx},${cy + 440}`, lap, W(0.85), 2.4)}
      {dr(`M${cx + 520},${cy + 470} L${cx + 470},${cy + 270} L${cx + 170},${cy + 210} L${cx},${cy + 440}`, lap, W(0.85), 2.4)}
      <path d={`M${cx - 50},${cy + 222} L${cx - 50},${cy + 262} L${cx},${cy + 242} Z M${cx + 50},${cy + 222} L${cx + 50},${cy + 262} L${cx},${cy + 242} Z`} fill="none" stroke={GOLD} strokeWidth={2.4} strokeLinejoin="round" />
    </g>}
  </Svg>;
};

// ── bridge / sample · ONE gold dot = "anecdote" on "anecdote"; on "hundred" it multiplies into a 10×10 mint lattice ("100" lands), "sample" on "sample".
// b = [anecdote, hundred, sample]
export const Sample09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [an, hu, sa] = b; const cx = 800, cy = 450, g = 52; const sp = rp(t, hu - 0.15, 0.7, EIO);
  return <Svg>
    {sp <= 0 && <><circle cx={cx} cy={cy} r={14} fill={GOLD} /><TickRing x={cx} y={cy} r={60} t={t} n={36} major={9} c={GOLD} o={0.7} spin={10} e={rp(t, 0, 0.6)} /></>}
    <g opacity={rp(t, an, 0.4) * (1 - sp)}><Lb x={cx} y={cy + 140} s="1 = anecdote" size={40} c={GOLD} /></g>
    {sp > 0 && Array.from({ length: 100 }, (_, i) => { const r = Math.floor(i / 10), c = i % 10; const x = cx + (c - 4.5) * g * sp, y = cy + (r - 4.5) * g * sp;
      return <g key={i}><circle cx={x} cy={y} r={7} fill={POS} opacity={0.9} />{c < 9 && <line x1={x} x2={x + g * sp} y1={y} y2={y} stroke={POS} strokeOpacity={0.18} />}{r < 9 && <line x1={x} x2={x} y1={y} y2={y + g * sp} stroke={POS} strokeOpacity={0.18} />}</g>; })}
    {t >= hu && <Big x={1420} y={490} s={String(Math.round(count(t, hu - 0.15, 0.5, 100, 1)))} size={160} c={POS} />}
    <g opacity={rp(t, sa, 0.4)}><Lb x={1420} y={570} s="= sample" size={40} c="#fff" /></g>
    <Rings x={cx} y={cy} t={t} at={hu} c={POS} R={420} n={3} />
  </Svg>;
};

// ── agent · around the OpenHedge logo (drawn by the act at 960,300, ALONE): an agent orbit of 100 tiny nodes on "agent"; "founder" pill on "founded";
// one gold star (a single 5-point outline) appears on "follow" and is struck coral on "star".  b = [agent, founded, follow, star]
export const Agent09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ag, fd, fo, st] = b; const e = rp(t, 0, 0.9, EIO); const lit = rp(t, ag, 0.5); const s = rp(t, fo, 0.5, EIO);
  const star = Array.from({ length: 11 }, (_, i) => { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2; const r = i % 2 ? 26 : 62; return [960 + Math.cos(a) * r, 690 + Math.sin(a) * r] as const; });
  return <Svg>
    <g opacity={e}>
      <ellipse cx={960} cy={300} rx={420 * e} ry={150 * e} fill="none" stroke={W(0.25)} strokeDasharray="2 8" />
      <ellipse cx={960} cy={300} rx={300 * e} ry={110 * e} fill="none" stroke={W(0.18)} />
      {Array.from({ length: 100 }, (_, i) => { const a = i * GA + t * 0.2; const rr = 0.72 + 0.28 * ((i * 0.618) % 1); return <circle key={i} cx={960 + Math.cos(a) * 420 * rr * e} cy={300 + Math.sin(a) * 150 * rr * e} r={i % 10 === 0 ? 4 + 2 * lit : 2.2} fill={i % 10 === 0 ? C.peach : W(0.55)} />; })}
      <TickRing x={960} y={300} r={70} t={t} n={48} major={6} c={C.peach} o={0.7 * (1 - rp(t, ag + 0.5, 0.5))} e={e} spin={12} />
    </g>
    <Rings x={960} y={300} t={t} at={ag} c={C.peach} R={360} n={2} />
    <g opacity={rp(t, fd, 0.4)} transform={`translate(0,${(1 - rp(t, fd, 0.4)) * 12})`}><Pill x={960} y={500} s="founder" size={32} /></g>
    {s > 0 && <g opacity={s}><Glow d={path(star) + " Z"} c={GOLD} sw={2.4} e={s} /><Lb x={960} y={800} s="1 star" size={30} c={GOLD} /></g>}
    <Strike x0={880} y0={770} x1={1040} y1={610} e={rp(t, st, 0.3, EIO)} sw={6} />
    <Rings x={960} y={690} t={t} at={st} c={NEG} R={160} n={2} />
  </Svg>;
};

// ── hook · the swarm dims behind the "?" (where did the skill go?).  b = [skill]
export const Hook09: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sk] = b;
  return <>
    <Svg><Swarm x={960} y={470} r={400} n={1100} t={t} o={0.28} elite={rp(t, sk, 0.6) * 0.1} /></Svg>
    <QMark t={t} at={0.1} x={960} y={470} size={360} />
  </>;
};

