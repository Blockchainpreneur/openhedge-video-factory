// BN v1 · 07_engine — flip the strategy: long vs short as a reflection about an axis (Nasdaq +$213,617 / −$215,130), bonds the other way
// (30-year: long −$7,959 / short +$48,281), "predict" struck → the gold drift field (agreed with the market) → time-series momentum (2012, 58 markets,
// long + short) → here: 4 markets, long only, all four up → mostly the market → MID CTA (being long, surviving the drawdowns, OpenHedge logo ALONE,
// leverage ring ×, 90-day average ribbon, exits / re-entries, volume + volatility, plug it in, </> struck; no returns, no numbers on the product)
// → Revelio Trading monogram + "?" (respectful, never in the same frame as the OpenHedge logo).
// Curve shapes ILLUSTRATIVE; printed numbers = SRC / narration only.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, count, fm, TickRing, Pulse, Paper, Monogram, Drift, W, rp, lerp, c01, rng, EIO, GOLD, TEAL } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { Strike } from "../../carry2/figs/05";

const N = 120; const X0 = 160, X1 = 1240, AX = 500; const X = (i: number) => X0 + (i / (N - 1)) * (X1 - X0);
/** cumulative P&L shapes normalised to end at 1 (flat stretches = out of the market) */
const shape = (seed: number, f: (i: number) => number) => { const R = rng(seed); let v = 0; const a: number[] = [];
  for (let i = 0; i < N; i++) { const inM = Math.floor(i / 7) % 3 !== 2; if (inM) v += f(i) + (R() - 0.5) * 0.9; a.push(v); } const e = a[N - 1]; return a.map((x) => x / e); };
const SH_NQ = shape(5, () => 0.32);
const SH_NQS = SH_NQ.map((v, i) => v + Math.sin(i / 5) * 0.025);
const SH_B30L = (() => { const R = rng(8); return Array.from({ length: N }, (_, i) => { const u = i / (N - 1); return u - 1.4 * Math.exp(-(((u - 0.18) / 0.09) ** 2)) + (R() - 0.5) * 0.08 * Math.sin(u * Math.PI); }); })();
const SH_B30S = shape(12, (i) => (i > 28 && i < 52 ? 1.4 : 0.05));
const fmS = (v: number) => `${v < 0 ? "−" : "+"}$${fm(Math.abs(Math.round(v)))}`;

/** long / short cumulative P&L about one axis; counters on the right. */
const Pair07: React.FC<{ t: number; lv: number; sv: number; sc: number; shL: number[]; shS: number[]; lE: number; sE: number; lc: [number, number]; scn: [number, number]; o?: number; ticks?: number }> =
  ({ t, lv, sv, sc, shL, shS, lE, sE, lc, scn, o = 1, ticks = -1 }) => {
  const Pl = shL.map((v, i) => [X(i), AX - v * lv * sc] as const), Ps = shS.map((v, i) => [X(i), AX - v * sv * sc] as const);
  const eL = rp(t, lE, 1.3, EIO), eS = rp(t, sE, 1.0, EIO); const cut = (p: (readonly [number, number])[], e: number) => path(p.slice(0, Math.max(2, Math.round(N * c01(e)))));
  const cl = lv >= 0 ? POS : NEG, cs = sv >= 0 ? POS : NEG; const L = count(t, lc[0], Math.max(0.3, lc[1] - lc[0]), lv), S = count(t, scn[0], Math.max(0.3, scn[1] - scn[0]), sv);
  const T = ticks < 0 ? 0 : rp(t, ticks, 0.8);
  return <g opacity={o}>
    {T > 0 && Array.from({ length: 15 }, (_, k) => { const i = 4 + k * 8; return <line key={k} x1={X(i)} x2={X(i)} y1={Pl[i][1]} y2={Ps[i][1]} stroke={GOLD} strokeOpacity={0.55} strokeWidth={1.4} strokeDasharray="2 6" pathLength={1} opacity={c01(T * 2 - k / 15)} />; })}
    {eL > 0 && <Glow d={cut(Pl, eL)} c={cl} sw={2.6} />}
    {eS > 0 && <Glow d={cut(Ps, eS)} c={cs} sw={2.6} />}
    {eL >= 1 && <Lb x={X1 + 14} y={Pl[N - 1][1] + 9} s="long" c={cl} size={28} a="start" />}
    {eS >= 1 && <Lb x={X1 + 14} y={Ps[N - 1][1] + 9} s="short" c={cs} size={28} a="start" />}
    <g opacity={rp(t, lc[0] - 0.3, 0.4)}><Big x={1400} y={380} s={fmS(L)} size={96} c={cl} a="start" /><Lb x={1404} y={430} s="long side" c="#fff" size={30} a="start" /></g>
    <g opacity={rp(t, scn[0] - 0.3, 0.4)}><Big x={1400} y={660} s={fmS(S)} size={96} c={cs} a="start" /><Lb x={1404} y={710} s="short side" c="#fff" size={30} a="start" /></g>
    {rp(t, lc[1], 0.3) > 0 && <Pulse x={X1} y={Pl[N - 1][1]} t={t} at={lc[1]} c={cl} r={10} />}
    {rp(t, scn[1], 0.3) > 0 && <Pulse x={X1} y={Ps[N - 1][1]} t={t} at={scn[1]} c={cs} r={10} />}
  </g>;
};
const Axis = ({ t, glow = 0 }: { t: number; glow?: number }) => <g>
  <line x1={X0 - 20} x2={X1 + 20} y1={AX} y2={AX} stroke={W(0.45)} strokeWidth={1.4} opacity={rp(t, 0, 0.5)} />
  {glow > 0 && <Glow d={`M${X0 - 20},${AX} L${X1 + 20},${AX}`} c={GOLD} sw={2.4} o={glow} />}
  <Lb x={X0 - 30} y={AX + 9} s="$0" size={26} a="end" o={0.7 * rp(t, 0, 0.5)} />
</g>;

// ───────── flip … mirror · Nasdaq: long draws; "around" a ghost copy flips about the axis; "short side"; long +$213,617; short −$215,130 (crash); mirror ticks.
// b = [around, short, nasdaq, long count, long land, short solid, short count, short land, mirror]
export const Mirror07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ar, sh, nq, l0, l1, ss, s0, s1, mr] = b; const sc = 300 / 215130; const fl = rp(t, ar, 0.9, EIO); const ghost = 1 - rp(t, ss, 0.3);
  const gp = path(SH_NQ.map((v, i) => [X(i), AX - v * SRC.short.nqLong * sc] as const));
  return <Svg>
    <Axis t={t} glow={rp(t, mr, 0.6)} />
    {fl > 0 && ghost > 0 && <g transform={`translate(0,${AX}) scale(1,${lerp(1, -1, fl)}) translate(0,${-AX})`} opacity={0.6 * ghost}><path d={gp} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="5 7" /></g>}
    <Pair07 t={t} lv={SRC.short.nqLong} sv={SRC.short.nqShort} sc={sc} shL={SH_NQ} shS={SH_NQS} lE={0} sE={ss} lc={[l0, l1]} scn={[s0, s1]} ticks={mr - 0.4} />
    {rp(t, ss, 0.3) > 0 && <Pulse x={X(N - 1)} y={AX + 300} t={t} at={ss} c={NEG} r={16} />}
    <Pill x={700} y={140} s="Nasdaq" size={32} o={rp(t, nq, 0.4)} />
    <Pill x={420} y={860} s="short side" bg={NEG} size={30} o={rp(t, sh, 0.4)} />
    <Pill x={1000} y={860} s="mirror" bg={GOLD} size={32} o={rp(t, mr, 0.4)} />
  </Svg>;
};

// ───────── bonds · the 30-year bond price crashing in 2022, then the other way: long −$7,959 / short +$48,281.
// b = [2022, other way, thirty-year, long land (loses), short count, short land]
const BOND = (() => { const R = rng(30); let v = 0; return Array.from({ length: N }, (_, i) => { const u = i / (N - 1); v += (u > 0.25 && u < 0.45 ? -1.6 : u < 0.25 ? 0.25 : -0.05) + (R() - 0.5) * 1.1; return v; }); })();
export const Bond07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [y22, ow, b30, ll, s0, s1] = b; const sc = 300 / SRC.short.b30Short; const P = rp(t, 0, 1.4, EIO); const fade = 1 - 0.9 * rp(t, ow, 0.5);
  const mn = Math.min(...BOND), mx = Math.max(...BOND); const Yb = (v: number) => 220 + ((mx - v) / (mx - mn)) * 520;
  const ci = Math.round(0.36 * (N - 1));
  return <Svg>
    <g opacity={fade}>
      <Glow d={path(BOND.slice(0, Math.max(2, Math.round(N * P))).map((v, i) => [X(i), Yb(v)] as const))} c={W(0.85)} sw={2.4} />
      <g opacity={rp(t, y22, 0.4)}><line x1={X(ci)} x2={X(ci)} y1={200} y2={780} stroke={GOLD} strokeDasharray="4 7" strokeWidth={1.6} /><Big x={X(ci) + 20} y={830} s="2022" size={70} c={GOLD} a="start" /></g>
      <Pill x={700} y={140} s="bonds" size={32} o={rp(t, 0.3, 0.4) * (1 - rp(t, b30, 0.3))} />
    </g>
    {ow >= 0 && t >= ow - 0.1 && <g opacity={rp(t, ow, 0.4)}><Axis t={t - ow} />
      <Pair07 t={t} lv={SRC.short.b30Long} sv={SRC.short.b30Short} sc={sc} shL={SH_B30L} shS={SH_B30S} lE={ow} sE={ow + 0.6} lc={[ll - 0.5, ll]} scn={[s0, s1]} /></g>}
    <Pill x={700} y={140} s="30-year bond" size={32} o={rp(t, b30, 0.4)} />
  </Svg>;
};

// ───────── agree · "predict" struck; the gold drift field grows on "agreed"; "the market".  b = [predict, agreed, market]
export const Agree07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pr, ag, mk] = b; const D = rp(t, ag, 1.4, EIO);
  return <Svg>
    <Drift t={t} e={0.12 + 0.88 * D} o={0.35 + 0.65 * D} />
    <g opacity={1 - 0.6 * D}><Pill x={960} y={460} s="predict" size={48} o={rp(t, 0.2, 0.4)} />
      <line x1={850} x2={lerp(850, 1070, rp(t, pr + 0.2, 0.3))} y1={455} y2={455} stroke={NEG} strokeWidth={6} strokeLinecap="round" opacity={t > pr + 0.2 ? 1 : 0} /></g>
    <Pill x={960} y={820} s="the market" bg={GOLD} size={40} o={rp(t, mk, 0.4)} />
  </Svg>;
};

// ───────── paper / mop / f58 · the 2012 paper (time-series momentum), names, then 58 futures markets all lit.
// b = [real, Moskowitz, Ooi, Pedersen, time-series, twelve, all, fifty-eight, futures]
export const Paper07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [re, mo, oo, pe, ts, tw, al, f58, fu] = b; const out = rp(t, al - 0.6, 0.4); const n = Math.round(count(t, al, Math.max(0.3, f58 - al), SRC.tsmom.markets));
  return <Svg>
    <Paper x={480} y={440} t={t} at={re - 0.3} year={t >= tw ? `${SRC.tsmom.year}` : " "} title="Momentum" />
    <Lb x={480} y={700} s="J. Financial Economics" size={28} c="#fff" o={rp(t, re + 0.3, 0.4)} />
    <Big x={480} y={830} s={`${SRC.tsmom.year}`} size={96} c={GOLD} o={rp(t, tw, 0.4)} />
    <g opacity={1 - out}>
      <Pill x={1300} y={300} s="Moskowitz" size={34} o={rp(t, mo, 0.4)} />
      <Pill x={1300} y={390} s="Ooi" size={34} o={rp(t, oo, 0.4)} />
      <Pill x={1300} y={480} s="Pedersen" size={34} o={rp(t, pe, 0.4)} />
      <Pill x={1300} y={620} s="time-series momentum" bg={GOLD} size={34} o={rp(t, ts, 0.4)} />
    </g>
    {out > 0 && <g opacity={out}>
      <TickRing x={1300} y={450} r={270} t={t} n={58} major={1} c={GOLD} o={0.4} spin={3} />
      {Array.from({ length: SRC.tsmom.markets }, (_, i) => { const a = (i / SRC.tsmom.markets) * Math.PI * 2 - Math.PI / 2; const lit = i < n;
        return <circle key={i} cx={1300 + Math.cos(a) * 230} cy={450 + Math.sin(a) * 230} r={lit ? 9 : 6} fill={lit ? POS : "none"} stroke={lit ? POS : W(0.4)} strokeWidth={1.4} />; })}
      <Big x={1300} y={490} s={`${n}`} size={130} c={n >= SRC.tsmom.markets ? POS : "#fff"} />
      <Lb x={1300} y={800} s="futures markets" size={30} c="#fff" o={rp(t, fu, 0.4)} />
    </g>}
  </Svg>;
};

// ───────── ls · each of the 58 markets gets a long (mint up) and a short (coral down) arrow; "dozens" → the ring widens.  b = [long, short, dozens]
export const LS07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lo, sh, dz] = b; const L = rp(t, lo, 0.4), S = rp(t, sh, 0.4), D = rp(t, dz, 0.9, EIO); const r = lerp(230, 320, D); const cx = 960, cy = 450;
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 40} t={t} n={116} major={2} o={0.3} spin={2} />
    {Array.from({ length: SRC.tsmom.markets }, (_, i) => { const a = (i / SRC.tsmom.markets) * Math.PI * 2 - Math.PI / 2 + D * 0.3; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      return <g key={i}><circle cx={x} cy={y} r={7} fill={W(0.8)} />
        {L > 0 && <path d={`M${x - 8},${y - 6} L${x - 8},${y - 6 - 20 * L} M${x - 13},${y - 20 * L} L${x - 8},${y - 6 - 20 * L} L${x - 3},${y - 20 * L}`} stroke={POS} strokeWidth={2} fill="none" />}
        {S > 0 && <path d={`M${x + 8},${y + 6} L${x + 8},${y + 6 + 20 * S} M${x + 3},${y + 20 * S} L${x + 8},${y + 6 + 20 * S} L${x + 13},${y + 20 * S}`} stroke={NEG} strokeWidth={2} fill="none" />}</g>; })}
    <Pill x={cx - 110} y={cy + 10} s="long" bg={POS} size={34} o={L} />
    <Pill x={cx + 110} y={cy + 10} s="short" bg={NEG} size={34} o={S} />
  </Svg>;
};

// ───────── here · 54 dots fade, four stay (S&P 500, Nasdaq, gold, Bitcoin), long only; "went up" → four gold arrows over the drift.  b = [four, long, went]
const KEEP = [0, 15, 29, 44]; const MK4 = ["S&P 500", "Nasdaq", "Gold", "Bitcoin"];
export const Four07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fo, lo, wu] = b; const F = rp(t, fo, 0.9, EIO), L = rp(t, lo, 0.4), U = rp(t, wu, 0.7, EIO); const cx = 960, cy = 450;
  return <Svg>
    <Drift t={t} e={U} o={0.4 * U} />
    {Array.from({ length: SRC.tsmom.markets }, (_, i) => { const a = (i / SRC.tsmom.markets) * Math.PI * 2 - Math.PI / 2 + 0.3; const k = KEEP.indexOf(i);
      const x0 = cx + Math.cos(a) * 320, y0 = cy + Math.sin(a) * 320;
      if (k < 0) return <circle key={i} cx={x0} cy={y0} r={7} fill={W(0.8)} opacity={1 - F} />;
      const x = lerp(x0, 420 + k * 360, F), y = lerp(y0, 470, F), r = lerp(7, 80, F); const c = U > 0.5 ? GOLD : L > 0 ? POS : W(0.8);
      return <g key={i}><circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={2.4} />
        {L > 0 && <path d={`M${x},${y + 40} L${x},${y - 40 - 14 * U} M${x - 18},${y - 20 - 14 * U} L${x},${y - 40 - 14 * U} L${x + 18},${y - 20 - 14 * U}`} stroke={c} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={L} />}
        <Lb x={x} y={y + 130} s={MK4[k]} size={30} c="#fff" o={F} /></g>; })}
    <Big x={960} y={260} s="4" size={130} o={F * (1 - L)} />
    <Pill x={960} y={230} s="long only" bg={POS} size={38} o={L * (1 - U)} />
    <Pill x={960} y={230} s="all four up" bg={GOLD} size={38} o={U} />
  </Svg>;
};

// ───────── beta · the drift takes the screen: "mostly the market".  b = [mostly]
export const Beta07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <Drift t={t} e={0.4 + 0.6 * rp(t, 0, 1.0, EIO)} x={120} y={110} w={1680} h={640} />
  <Pill x={960} y={830} s="mostly the market" bg={GOLD} size={40} o={rp(t, b[0], 0.4)} />
</Svg>;

// ───────── MID CTA ─────────
/** illustrative index path (no values): a rising line with three drawdowns */
const IDX = (() => { const R = rng(500); let v = 0; const a: number[] = []; for (let i = 0; i < 140; i++) { v += 0.55 + (R() - 0.5) * 2.2 - 5.2 * Math.exp(-(((i - 34) / 4) ** 2)) - 3.2 * Math.exp(-(((i - 82) / 5) ** 2)) - 2.6 * Math.exp(-(((i - 112) / 3) ** 2)); a.push(v); } return a; })();
const IX = (i: number) => 200 + (i / 139) * 1520; const IMN = Math.min(...IDX), IMX = Math.max(...IDX); const IY = (v: number) => 720 - ((v - IMN) / (IMX - IMN)) * 340;
const IP = (e: number) => path(IDX.slice(0, Math.max(2, Math.round(140 * c01(e)))).map((v, i) => [IX(i), IY(v)] as const));
const SMA = IDX.map((_, i) => { const s = IDX.slice(Math.max(0, i - 14), i + 1); return s.reduce((x, y) => x + y, 0) / s.length; });
const VOL = IDX.map((v, i) => Math.abs(v - (IDX[i - 1] ?? v)));
const DIPS = [34, 82, 112].map((c) => { let k = c; for (let i = c - 6; i <= c + 10; i++) if (IDX[i] < IDX[k]) k = i; return k; });

// bridge · drift faint; the index line draws on "return"; "being long"; a BUY ring struck on "entry".  b = [return, long, entry]
export const Bridge07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [re, lo, en] = b; const bi = 8;
  return <Svg>
    <Drift t={t} o={0.25} />
    <Glow d={IP(rp(t, re - 0.6, 1.6, EIO))} c={GOLD} sw={2.6} />
    <Pill x={960} y={220} s="being long" bg={GOLD} size={38} o={rp(t, lo, 0.4)} />
    <g opacity={rp(t, en - 0.4, 0.4)}><circle cx={IX(bi)} cy={IY(IDX[bi])} r={30} fill="none" stroke={W(0.9)} strokeWidth={2.6} /><Pill x={IX(bi)} y={IY(IDX[bi]) - 70} s="entry" size={30} /></g>
    <Strike t={t} at={en} x={IX(bi)} y={IY(IDX[bi])} s={44} />
  </Svg>;
};

// surv · the drawdowns light coral under the line; the line survives them (mint).  b = [surviving, drawdowns]
export const Surv07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sv, dd] = b; const D = rp(t, dd, 0.5);
  return <Svg>
    <Drift t={t} o={0.2} />
    <Glow d={IP(1)} c={GOLD} sw={2.4} o={0.7} />
    <Glow d={IP(rp(t, sv, 1.6, EIO))} c={POS} sw={2.8} />
    {DIPS.map((k, i) => <g key={i} opacity={c01(D * 2 - i * 0.3)}><circle cx={IX(k)} cy={IY(IDX[k])} r={38} fill="none" stroke={NEG} strokeWidth={2.4} />
      <circle cx={IX(k)} cy={IY(IDX[k])} r={54} fill="none" stroke={NEG} strokeOpacity={0.35} strokeWidth={1.4} /></g>)}
    <Pill x={960} y={830} s="drawdowns" bg={NEG} size={36} o={D} />
  </Svg>;
};

// oh … vv · the S&P 500 index line, × leverage ring, the 90-day average ribbon, exits (coral) / re-entries (mint), volume bars, volatility band.
// No returns, no numbers on the product. b = [leveraged, s, leverage, avg, ninety, exits, re-entries, volume, volatility]
export const Product07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lv0, sp, lv, av, ni, ex, re, vo, vl] = b; const A = rp(t, av, 1.2, EIO); const V = rp(t, vo, 0.6), VL = rp(t, vl, 0.8, EIO); const LV = rp(t, lv, 0.6);
  const crosses: { i: number; up: boolean }[] = []; for (let i = 16; i < 140; i++) { const a = IDX[i - 1] - SMA[i - 1], c = IDX[i] - SMA[i]; if (a > 0 && c <= 0 && !crosses.some((x) => i - x.i < 8)) crosses.push({ i, up: false }); if (a < 0 && c >= 0 && crosses.length && !crosses[crosses.length - 1].up) crosses.push({ i, up: true }); }
  const band = (s: number) => path(IDX.map((v, i) => [IX(i), IY(v) + s * (14 + 60 * (VOL.slice(Math.max(0, i - 6), i + 1).reduce((x, y) => x + y, 0) / 7) / 4)] as const));
  return <Svg>
    {VL > 0 && <g opacity={VL}><path d={band(-1)} fill="none" stroke={W(0.45)} strokeWidth={1.4} strokeDasharray="3 6" /><path d={band(1)} fill="none" stroke={W(0.45)} strokeWidth={1.4} strokeDasharray="3 6" /></g>}
    <Glow d={IP(rp(t, lv0 - 0.4, 1.4, EIO))} c={W(0.9)} sw={2.4} />
    {LV > 0 && <Glow d={path(IDX.map((v, i) => [IX(i), IY(IDX[0]) + (IY(v) - IY(IDX[0])) * 1.35] as const))} c={GOLD} sw={2} e={LV} o={0.85} />}
    {A > 0 && <g><path d={path(SMA.map((v, i) => [IX(i), IY(v)] as const))} fill="none" stroke={TEAL} strokeOpacity={0.18} strokeWidth={22} pathLength={1} strokeDasharray={`${A} 1`} />
      <Glow d={path(SMA.map((v, i) => [IX(i), IY(v)] as const))} c={TEAL} sw={2.2} e={A} /></g>}
    {crosses.map((x, k) => { const o = rp(t, x.up ? re : ex, 0.4); return o > 0 && <circle key={k} cx={IX(x.i)} cy={IY(IDX[x.i])} r={14} fill="none" stroke={x.up ? POS : NEG} strokeWidth={2.6} opacity={o} />; })}
    {V > 0 && IDX.map((_, i) => i % 2 === 0 && <line key={i} x1={IX(i)} x2={IX(i)} y1={790} y2={790 - (8 + VOL[i] * 22) * V} stroke={W(0.55)} strokeWidth={4} />)}
    <Pill x={330} y={230} s="S&P 500" size={34} o={rp(t, sp, 0.4)} />
    <g opacity={LV}><circle cx={1590} cy={240} r={56} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2.4} /><TickRing x={1590} y={240} r={72} t={t} n={36} major={3} c={GOLD} o={0.6} spin={8} />
      <Big x={1590} y={266} s="×" size={80} c={GOLD} /></g>
    <Pill x={640} y={850} s="90-day average" bg={TEAL} size={30} o={rp(t, ni, 0.4)} />
    <Pill x={940} y={850} s="exits" bg={NEG} size={30} o={rp(t, ex, 0.4)} />
    <Pill x={1140} y={850} s="re-entries" bg={POS} size={30} o={rp(t, re, 0.4)} />
    <Pill x={1380} y={850} s="volume" size={30} o={rp(t, vo, 0.4)} />
    <Pill x={1580} y={850} s="volatility" size={30} o={rp(t, vl, 0.4)} />
  </Svg>;
};

// ───────── fix / says · Revelio Trading monogram (respectful) + an improvement ring; "?" on "says".  b = [improvement, says, everything]
export const RT07: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [im, sa, ev] = b; const I = rp(t, im, 0.5);
  return <Svg>
    <Monogram x={960} y={400} r={130} t={t} at={0.5} ini="RT" name="Revelio Trading" />
    <g opacity={I}><circle cx={1300} cy={300} r={56} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.4} /><Big x={1300} y={330} s="+" size={90} c={POS} />
      <Lb x={1300} y={400} s="improvement" size={30} c={POS} /></g>
    <QMark t={t} at={sa} x={620} y={330} size={200} fs={false} />
    <Pill x={960} y={760} s="everything better" size={32} o={rp(t, ev, 0.4)} />
  </Svg>;
};
export { C };
