// BN v1 · 05_nothing — test 2: does it beat doing nothing?
// "?" over two rings (hold vs strategy) → one Nasdaq contract, Jan 2020, a flat timeline (go to sleep) → concentric radial arcs + counters
// (Nasdaq +$510,924 vs +$213,617, gold +$334,927 vs +$53,403, same angular scale) → a perfectly flat line with a gold crown ring →
// a 100-tick ring 51 % lit → 1.13× (a full turn + 0.13 on an outer orbit) → four equal quarter arcs, never touched → 32.8 % vs 33.5 % (≈) →
// the two falls (−42.7 % / −27.7 %, pills on their own words; the area the stops saved shaded mint).
// Shapes ILLUSTRATIVE; printed numbers = SRC / narration only.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, count, fm, TickRing, Pulse, W, rp, lerp, c01, EIO, GOLD } from "../motifs";
import { SRC } from "../data";

/** SVG arc path, angles in degrees (0 = 12 o'clock, clockwise). */
export const arcD = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => [cx + Math.sin((a * Math.PI) / 180) * r, cy - Math.cos((a * Math.PI) / 180) * r] as const;
  const [x0, y0] = p(a0), [x1, y1] = p(a1); const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  if (Math.abs(a1 - a0) < 0.01) return `M${x0.toFixed(1)},${y0.toFixed(1)}`;
  return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
};

// ───────── guess · "?" between two rings; buy · one Nasdaq contract; jan · Jan 2020; sleep · a flat timeline with a single dot (no trades)
// b = [buy, january, sleep]
export const Guess05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [buy, jan, sleep] = b; const by = rp(t, buy, 0.5); const sl = rp(t, sleep, 1.2, EIO);
  const spin = 4 * (1 - sl);
  return <Svg>
    <TickRing x={600} y={420} r={210} t={t} n={96} major={8} o={0.5} spin={spin} e={rp(t, 0, 0.8)} />
    <circle cx={600} cy={420} r={180} fill="rgba(4,9,13,0.5)" stroke={W(0.8)} strokeWidth={2.2} opacity={rp(t, 0, 0.5)} />
    <Lb x={600} y={690} s="doing nothing" c="#fff" size={32} o={rp(t, 0.2, 0.5)} />
    <TickRing x={1320} y={420} r={210} t={t} n={96} major={8} c={POS} o={0.5} spin={-4} e={rp(t, 0.15, 0.8)} />
    <circle cx={1320} cy={420} r={180} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.2} opacity={rp(t, 0.15, 0.5)} />
    <Lb x={1320} y={690} s="strategy" c={POS} size={32} o={rp(t, 0.35, 0.5)} />
    <Big x={960} y={490} s="?" size={220} c={C.peach} o={rp(t, 0.3, 0.5) * (1 - 0.6 * by)} />
    {/* one Nasdaq contract inside the hold ring */}
    <g opacity={by}><Big x={600} y={455} s="1" size={130} /><Lb x={600} y={510} s="contract" size={28} c="#fff" /></g>
    <Pill x={600} y={170} s="Nasdaq" size={30} o={by} />
    {/* sleep: the flat timeline Jan 2020 → Oct 2026 with the single buy dot */}
    <g opacity={rp(t, jan, 0.4)}>
      <circle cx={300} cy={800} r={8} fill={GOLD} />
      <Lb x={300} y={850} s="Jan 2020" c={GOLD} size={28} />
    </g>
    {sl > 0 && <g><Glow d="M300,800 L1620,800" c={W(0.8)} sw={2} e={sl} />
      <Lb x={1620} y={850} s="Oct 2026" size={28} o={rp(t, sleep + 1.0, 0.4)} />
      <Pill x={960} y={760} s="no trades" size={28} o={rp(t, sleep + 0.5, 0.4)} /></g>}
  </Svg>;
};

// ───────── hold / strat (and gold / g53) · two concentric radial arcs on ONE angular scale (max = Nasdaq hold = 300°), counters on the right.
// b = [hold count start, hold land, strat count start, strat land]
const AMAX = SRC.hold.nqHold;
export const Rings05: React.FC<{ t: number; b: number[]; market: string; hold: number; strat: number; mk?: number }> = ({ t, b, market, hold, strat, mk = 0 }) => {
  const [h0, h1, s0, s1] = b; const hv = count(t, h0, Math.max(0.2, h1 - h0), hold); const sv = count(t, s0, Math.max(0.2, s1 - s0), strat);
  const cx = 600, cy = 450; const ah = (hv / AMAX) * 300, as = (sv / AMAX) * 300;
  const hitH = rp(t, h1, 0.3), hitS = rp(t, s1, 0.3);
  return <Svg>
    <TickRing x={cx} y={cy} r={330} t={t} n={120} major={10} o={0.4} spin={2} e={rp(t, 0, 0.9)} />
    <circle cx={cx} cy={cy} r={290} fill="none" stroke={W(0.1)} strokeWidth={14} />
    <circle cx={cx} cy={cy} r={220} fill="none" stroke={W(0.1)} strokeWidth={14} />
    {ah > 0.2 && <Glow d={arcD(cx, cy, 290, 0, ah)} c={GOLD} sw={6} />}
    {as > 0.2 && <Glow d={arcD(cx, cy, 220, 0, as)} c={POS} sw={6} />}
    {hitH > 0 && <Pulse x={cx + Math.sin((ah * Math.PI) / 180) * 290} y={cy - Math.cos((ah * Math.PI) / 180) * 290} t={t} at={h1} c={GOLD} r={10} />}
    <Pill x={cx} y={cy + 10} s={market} size={34} o={rp(t, mk, 0.4)} />
    <g opacity={rp(t, h0 - 0.3, 0.4)}>
      <Big x={1060} y={400} s={`+$${fm(Math.round(hv))}`} size={104} c={GOLD} a="start" />
      <Lb x={1064} y={456} s="doing nothing" c="#fff" size={32} a="start" />
    </g>
    <g opacity={rp(t, s0 - 0.3, 0.4)}>
      <Big x={1060} y={640} s={`+$${fm(Math.round(sv))}`} size={104} c={POS} a="start" />
      <Lb x={1064} y={696} s="strategy" c={POS} size={32} a="start" />
    </g>
    {hitS > 0 && <Pulse x={cx + Math.sin((as * Math.PI) / 180) * 220} y={cy - Math.cos((as * Math.PI) / 180) * 220} t={t} at={s1} c={POS} r={10} />}
  </Svg>;
};

// ───────── skill · a perfectly flat line wearing a gold crown ring; "doing nothing" pill; priced · "$" lands in the crown.  b = [skill, priced]
export const Flat05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sk, pr] = b; const p = rp(t, pr, 0.4);
  return <Svg>
    <Glow d="M220,560 L1700,560" c={W(0.85)} sw={2.4} e={rp(t, 0, 0.9, EIO)} />
    <g opacity={rp(t, 0.3, 0.5)}>
      <TickRing x={960} y={430} r={96} t={t} n={36} major={3} c={GOLD} o={0.8} spin={8} />
      <circle cx={960} cy={430} r={74} fill="rgba(4,9,13,0.55)" stroke={GOLD} strokeWidth={2.4} />
      <path d="M960,504 L960,560" stroke={GOLD} strokeWidth={1.6} strokeDasharray="3 5" />
    </g>
    <Big x={960} y={470} s="$" size={110} c={GOLD} o={p} />
    {p > 0 && <Pulse x={960} y={430} t={t} at={pr} c={GOLD} r={40} />}
    <Pill x={960} y={660} s="doing nothing" size={34} o={rp(t, sk, 0.4)} />
  </Svg>;
};

// ───────── fair · a 100-tick ring, 51 ticks lit mint ("in the market about half the time").  b = [market, half]
export const Half05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mk, hf] = b; const n = Math.round(count(t, mk, Math.max(0.3, hf - mk), SRC.hold.inMarketPct)); const cx = 960, cy = 440, r = 270;
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 40} t={t} n={120} major={10} o={0.3} spin={2} e={rp(t, 0, 0.8)} />
    {Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * Math.PI * 2; const lit = i < n; const L = lit ? 46 : 26;
      return <line key={i} x1={cx + Math.sin(a) * r} y1={cy - Math.cos(a) * r} x2={cx + Math.sin(a) * (r - L)} y2={cy - Math.cos(a) * (r - L)} stroke={lit ? POS : W(0.3)} strokeWidth={lit ? 3 : 1.6} strokeLinecap="round" opacity={rp(t, i * 0.004, 0.3)} />; })}
    {n > 0 && <Glow d={arcD(cx, cy, r + 12, 0, (n / 100) * 360)} c={POS} sw={2} />}
    <Big x={cx} y={cy + 48} s={`${n}%`} size={140} c={n >= SRC.hold.inMarketPct ? POS : "#fff"} o={rp(t, mk - 0.2, 0.3)} />
    <Lb x={cx} y={cy + 110} s="in the market" c="#fff" size={30} o={rp(t, mk, 0.4)} />
  </Svg>;
};

// ───────── lev · the money = one full white turn; positions = a mint turn that keeps going: 1 + 0.13 on an outer gold orbit; "1.13×" lands.
// b = [account, positions, three]
export const Lev05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [acc, pos, th] = b; const v = count(t, pos, Math.max(0.3, th - pos), SRC.hold.lev); const cx = 960, cy = 440;
  const inner = Math.min(1, v), extra = Math.max(0, v - 1);
  return <Svg>
    <Glow d={arcD(cx, cy, 200, 0, 359.9 * rp(t, acc - 0.4, 0.9, EIO))} c={W(0.7)} sw={2} />
    <Lb x={cx} y={cy + 290} s="the money" c="#fff" size={30} o={rp(t, acc, 0.4) * (1 - rp(t, pos, 0.4))} />
    {inner > 0.002 && <Glow d={arcD(cx, cy, 236, 0, 359.9 * inner)} c={POS} sw={3} />}
    {extra > 0.002 && <g><Glow d={arcD(cx, cy, 276, 0, 360 * extra)} c={GOLD} sw={4} />
      <Lb x={cx + 150} y={cy - 300} s="+0.13" c={GOLD} size={34} a="start" o={rp(t, th, 0.4)} /></g>}
    <TickRing x={cx} y={cy} r={310} t={t} n={100} major={10} o={0.3} spin={2} e={rp(t, 0, 0.8)} />
    <Big x={cx} y={cy + 46} s={`${v.toFixed(2)}×`} size={130} c={v >= SRC.hold.lev ? GOLD : "#fff"} o={rp(t, pos - 0.2, 0.3)} />
    <Lb x={cx} y={cy + 290} s="positions ÷ money" c={POS} size={30} o={rp(t, pos, 0.4)} />
    {v >= SRC.hold.lev && <Pulse x={cx} y={cy - 276} t={t} at={th} c={GOLD} r={10} />}
  </Svg>;
};

// ───────── same · four equal quarter arcs (S&P 500, Nasdaq, gold, Bitcoin), 1.13× in the centre, frozen on "never touched".
// b = [four, equal, leverage, never]
const MK4 = ["S&P 500", "Nasdaq", "Gold", "Bitcoin"];
export const Same05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [four, eq, lv, nv] = b; const cx = 960, cy = 450, r = 250; const sep = rp(t, eq, 0.6); const frz = t < nv ? t : nv;
  const rot = frz * 2;
  return <Svg>
    <g transform={`rotate(${rot},${cx},${cy})`}>
      {MK4.map((m, i) => { const e = rp(t, four + i * 0.12, 0.5); const g = 5 * sep; return e > 0 && <Glow key={m} d={arcD(cx, cy, r, i * 90 + g, i * 90 + g + (90 - 2 * g) * e)} c={GOLD} sw={3} />; })}
      {[0, 1, 2, 3].map((i) => <line key={i} x1={cx + Math.sin((i * Math.PI) / 2) * (r - 30)} y1={cy - Math.cos((i * Math.PI) / 2) * (r - 30)} x2={cx + Math.sin((i * Math.PI) / 2) * (r + 30)} y2={cy - Math.cos((i * Math.PI) / 2) * (r + 30)} stroke={W(0.8)} strokeWidth={2} opacity={sep} />)}
    </g>
    {MK4.map((m, i) => { const a = ((i * 90 + 45 + rot) * Math.PI) / 180; const lx = cx + Math.sin(a) * (r + 120), ly = cy - Math.cos(a) * (r + 90);
      return <Pill key={m} x={lx} y={ly + 10} s={m} size={30} o={rp(t, four + i * 0.12, 0.4)} />; })}
    <TickRing x={cx} y={cy} r={r - 60} t={frz} n={72} major={6} o={0.35} spin={-6} e={rp(t, 0, 0.8)} />
    <Big x={cx} y={cy + 40} s={`${SRC.hold.lev}×`} size={110} c={GOLD} o={rp(t, lv, 0.4)} />
    <Pill x={cx} y={820} s="never touched" size={32} o={rp(t, nv, 0.4)} />
  </Svg>;
};

// ───────── r328 / r335 / tie · two nearly identical arcs on one ring (full turn = 40 %/yr): gold 32.8 % (doing nothing), mint 33.5 % (strategy); "≈" on tie.
// b = [hold count start, hold land, strat count start, strat land, tie]
export const Tie05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [h0, h1, s0, s1, tie] = b; const hv = count(t, h0, Math.max(0.2, h1 - h0), SRC.hold.bhCagr); const sv = count(t, s0, Math.max(0.2, s1 - s0), SRC.acct.cagr);
  const cx = 960, cy = 450; const tz = rp(t, tie, 0.6, EIO); const rh = lerp(250, 222, tz), rs = lerp(196, 222, tz);
  return <Svg>
    <TickRing x={cx} y={cy} r={300} t={t} n={40} major={5} o={0.4} spin={0} e={rp(t, 0, 0.8)} />
    <circle cx={cx} cy={cy} r={250} fill="none" stroke={W(0.08)} strokeWidth={10} /><circle cx={cx} cy={cy} r={196} fill="none" stroke={W(0.08)} strokeWidth={10} />
    {hv > 0.1 && <Glow d={arcD(cx, cy, rh, 0, (hv / 40) * 360)} c={GOLD} sw={5} />}
    {sv > 0.1 && <Glow d={arcD(cx, cy, rs, 0, (sv / 40) * 360)} c={POS} sw={5} />}
    <g opacity={rp(t, h0 - 0.3, 0.4)}><Big x={420} y={480} s={`${hv.toFixed(1)}%`} size={120} c={GOLD} /><Lb x={420} y={540} s="doing nothing" c="#fff" size={30} /><Lb x={420} y={590} s="per year" size={28} /></g>
    <g opacity={rp(t, s0 - 0.3, 0.4)}><Big x={1500} y={480} s={`${sv.toFixed(1)}%`} size={120} c={POS} /><Lb x={1500} y={540} s="strategy" c={POS} size={30} /><Lb x={1500} y={590} s="per year" size={28} /></g>
    <Big x={cx} y={cy + 56} s="≈" size={170} c="#fff" o={tz} />
    {tz > 0 && <Pulse x={cx} y={cy} t={t} at={tie} c={W(0.8)} r={60} />}
  </Svg>;
};

// ───────── fall · the two falls (a variant of motifs Seatbelt with one label time per curve) + the area the stops saved, shaded mint.
// b = [hold draw, hold label (forty-two), strat draw, strat label (twenty-seven), stops shade, crashes, worth]
const SB = (() => {
  const N = 140; const dips = (amps: [number, number, number][]) => Array.from({ length: N }, (_, i) => Math.min(50, amps.reduce((s, [c, wd, a]) => s + a * Math.exp(-(((i - c) / wd) ** 2)), 0)));
  const norm = (arr: number[], mn: number) => { const m = Math.max(...arr); return arr.map((v) => (v / m) * mn); };
  return { N, hold: norm(dips([[18, 5, 30], [48, 9, 50], [60, 6, 18], [100, 7, 22], [126, 5, 16]]), SRC.hold.bhDD), strat: norm(dips([[18, 4, 22], [48, 8, 50], [100, 6, 20], [126, 4, 26]]), SRC.acct.dd) };
})();
export const Falls05: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hd, hl, sd, sl, st, cr, wo] = b; const x = 260, y = 220, w = 1400, h = 560; const N = SB.N;
  const Y = (dd: number) => y + (dd / 50) * h; const X = (i: number) => x + (i / (N - 1)) * w;
  const P = (arr: number[], e: number) => path(arr.slice(0, Math.max(2, Math.round(N * c01(e)))).map((v, i) => [X(i), Y(v)] as const));
  const e1 = rp(t, hd, 1.6, EIO), e2 = rp(t, sd, 1.1, EIO); const L1 = rp(t, hl, 0.4), L2 = rp(t, sl, 0.4); const S = rp(t, st, 0.8);
  const ih = SB.hold.indexOf(Math.max(...SB.hold)), is = SB.strat.indexOf(Math.max(...SB.strat));
  const area = path(SB.hold.map((v, i) => [X(i), Y(Math.max(v, SB.strat[i]))] as const)) + " " + path(SB.strat.map((v, i) => [X(i), Y(Math.min(v, SB.hold[i]))] as const).reverse()).replace(/^M/, "L") + " Z";
  const crash = rp(t, cr, 0.4); const ok = rp(t, wo, 0.4);
  return <Svg>
    {[0, 10, 20, 30, 40, 50].map((g) => <g key={g} opacity={rp(t, 0, 0.6)}><line x1={x} x2={x + w} y1={Y(g)} y2={Y(g)} stroke={W(g === 0 ? 0.5 : 0.09)} strokeDasharray={g === 0 ? undefined : "2 9"} /><Lb x={x - 18} y={Y(g) + 9} s={g === 0 ? "0%" : `−${g}%`} size={26} a="end" o={0.7} /></g>)}
    {S > 0 && <path d={area} fill={POS} fillOpacity={0.16 * S} stroke="none" />}
    <Glow d={P(SB.hold, e1)} c={W(0.8)} sw={2.2} />
    <Glow d={P(SB.strat, e2)} c={POS} sw={2.6} />
    {L1 > 0 && <g opacity={L1}><circle cx={X(ih)} cy={Y(SB.hold[ih])} r={9 + 6 * crash * Math.abs(Math.sin(t * 4))} fill="none" stroke={NEG} strokeWidth={2.4} /><Pill x={X(ih) + 170} y={Y(SB.hold[ih]) + 6} s={`−${SRC.hold.bhDD}%`} bg={NEG} size={36} />
      <Lb x={X(ih) + 170} y={Y(SB.hold[ih]) + 66} s="doing nothing" c="#fff" size={28} /></g>}
    {L2 > 0 && <g opacity={L2}><circle cx={X(is)} cy={Y(SB.strat[is])} r={9} fill="none" stroke={POS} strokeWidth={2.4} /><Pill x={X(is) - 170} y={Y(SB.strat[is]) + 6} s={`−${SRC.acct.dd}%`} bg={POS} size={36} />
      <Lb x={X(is) - 170} y={Y(SB.strat[is]) - 44} s="strategy" c={POS} size={28} /></g>}
    {S > 0 && <Lb x={X(80)} y={Y(8)} s="the stops" c={POS} size={28} o={S} />}
    {ok > 0 && <g transform={`translate(${X(is)},${Y(SB.strat[is]) - 130}) scale(${ok})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
  </Svg>;
};
