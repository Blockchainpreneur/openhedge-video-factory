// carry3 · 10_close — native figures: "not a screenshot" (a crumpled screenshot rejected next to on-chain blocks), the part-2 gap
// (same coin, same 30 days: Binance BTC 3.7 < T-bill 4.1; Hyperliquid BTC 8.9 > 2 × 3.7), and the greedy one rebuilt. No referral code anywhere.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, rng, EIO, TEAL } from "../../gpt2/hooks";
import { Svg, Big, Lb, Pill, pl, pol } from "../../gpt2/figs/A12";
import { LogoAt } from "../../gpt2/media";
import { Coin } from "../../carry2/figs/01";
import { Strike as StrikeX } from "../../carry2/figs/05";
import { SRC } from "../data";

type Pt = readonly [number, number];
const W = (a: number) => `rgba(255,255,255,${a})`;
const TAU = Math.PI * 2;
const NOW = SRC.now;

// ═════════ screenshot · at least they're not a screenshot: a screenshot of a pretty chart crumples into a ball and is struck;
//            the on-chain blocks stay, linked.  b = [screenshot]
const CRUMPLE = (() => { const q = rng(909); return Array.from({ length: 24 }, () => 0.55 + q() * 0.45); })();
const SHOT = (() => { const q = rng(42); let v = 0; return Array.from({ length: 40 }, (_, i) => (v += (q() - 0.3) * 10 + i * 0.05)); })();
export const NotScreenshot: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 640, cy = 470, w = 340, h = 560; const e = rp(t, 0, 0.35); const cr = rp(t, b - 0.05, 0.55, EIO); const toss = rp(t, b + 0.45, 0.6, EIO);
  // the outline: a rounded rectangle sampled on 24 points; crumpling pulls each point in by a random factor and shrinks the whole
  const rect = Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * TAU - Math.PI / 2; const cs = Math.cos(a), sn = Math.sin(a); const s = Math.min(w / 2 / Math.abs(cs || 1e-6), h / 2 / Math.abs(sn || 1e-6));
    const r = lerp(1, CRUMPLE[k], cr) * lerp(1, 0.3, cr); return [cs * s * r, sn * s * r] as Pt; });
  const ox = cx + toss * 120, oy = cy + toss * toss * 140; const rot = cr * 25 + toss * 140;
  const mx = Math.max(...SHOT), mn = Math.min(...SHOT);
  const chart = SHOT.map((v, i) => [-w / 2 + 40 + (i / 39) * (w - 80), 120 - ((v - mn) / (mx - mn)) * 300] as Pt);
  return <Svg>
    <g opacity={e * (1 - 0.6 * toss)} transform={`translate(${ox},${oy}) rotate(${rot})`}>
      <path d={`${pl(rect)} Z`} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
      {cr > 0.05 && rect.filter((_, k) => k % 3 === 0).map((p, k) => <line key={k} x1={0} y1={0} x2={p[0] * 0.8} y2={p[1] * 0.8} stroke={W(0.45 * cr)} strokeWidth={2} />)}
      <g opacity={1 - cr} transform={`scale(${lerp(1, 0.3, cr)})`}>
        <rect x={-50} y={-h / 2 + 18} width={100} height={12} rx={6} fill={W(0.4)} />
        <path d={pl(chart)} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-w / 2 + 40} y={160} width={w - 80} height={16} rx={8} fill={W(0.25)} /><rect x={-w / 2 + 40} y={190} width={(w - 80) * 0.6} height={16} rx={8} fill={W(0.25)} />
      </g>
    </g>
    <StrikeX t={t} at={b + 0.5} x={cx + 120} y={cy + 100} s={130} />
    <Pill x={cx} y={830} s="screenshot" size={32} o={e} />
    {/* on-chain: linked hexagonal blocks (teal), stable */}
    {Array.from({ length: 4 }, (_, k) => { const x = 1180 + (k % 2) * 220, y = 260 + k * 150; const s = 58; const ee = rp(t, 0.1 + k * 0.08, 0.35); const q = rng(k + 5);
      return <g key={k} opacity={ee}>
        <path d={`M${x},${y - s} L${x + s},${y - s / 2} L${x + s},${y + s / 2} L${x},${y + s} L${x - s},${y + s / 2} L${x - s},${y - s / 2} Z`} fill={TEAL} fillOpacity={0.14} stroke={TEAL} strokeWidth={3} />
        {Array.from({ length: 3 }, (_, j) => <circle key={j} cx={x - 22 + j * 22} cy={y} r={6} fill={q() > 0.5 ? POS : NEG} />)}
        {k < 3 && <line x1={x + (k % 2 ? -s : s) * 0.6} y1={y + s * 0.7} x2={1180 + ((k + 1) % 2) * 220 + (k % 2 ? s : -s) * 0.6} y2={y + 150 - s * 0.7} stroke={TEAL} strokeWidth={4} />}
      </g>; })}
    <Pill x={1290} y={830} s="on-chain" bg={TEAL} size={34} o={rp(t, 0.3)} />
  </Svg>;
};

// ═════════ gap · same coin, same thirty days: one bitcoin forks to two exchanges; a 30-tick day ring fills.  b = [same(2), thirty]
export const SameCoin: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 330, R = 150; const fk = rp(t, 0.15, 0.9, EIO); const days = rp(t, b[1] - 0.1, 0.9, (x) => x);
  const L: Pt = [480, 700], Rt: Pt = [1440, 700];
  const arm = (P: Pt) => { const pts = Array.from({ length: 30 }, (_, k) => { const u = (k / 29) * fk; return [lerp(cx, P[0], u), lerp(cy + R + 10, P[1] - 80, u) - Math.sin(Math.PI * u) * 40] as Pt; }); return pl(pts); };
  return <><Svg>
    {Array.from({ length: 30 }, (_, k) => { const a = -Math.PI / 2 + (k / 30) * TAU; const lit = k / 30 < days; const [x0, y0] = pol(cx, cy, R, a), [x1, y1] = pol(cx, cy, R + (k % 5 ? 22 : 36), a);
      return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={lit ? C.peach : W(0.3)} strokeWidth={lit ? 5 : 2} strokeLinecap="round" />; })}
    <circle cx={cx} cy={cy} r={R - 18} fill="rgba(4,9,13,0.5)" stroke={W(0.4)} strokeWidth={2} />
    <path d={arm(L)} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="8 8" />
    <path d={arm(Rt)} fill="none" stroke={POS} strokeWidth={4} strokeDasharray="8 8" />
    {[L, Rt].map(([x, y], k) => <circle key={k} cx={x} cy={y - 80} r={9} fill={k ? POS : "#fff"} opacity={fk} />)}
    <Pill x={cx} y={cy + R + 120} s="30 days" bg={C.peach} size={32} o={rp(t, b[1] + 0.3)} />
    <Pill x={cx} y={130} s="same coin" size={30} o={rp(t, 0.2)} />
  </Svg>
    <LogoAt slug="bitcoin" t={t} at={0} x={cx} y={cy} h={110} />
    <LogoAt slug="binance" t={t} at={0.6} x={L[0]} y={L[1]} h={56} />
    <LogoAt slug="hyperliquid" t={t} at={b[0]} x={Rt[0]} y={Rt[1]} h={56} /></>;
};

// ═════════ less / more · BTC 30-day rent vs the 3-month T-bill: Binance 3.7 < 4.1 ("less than cash"); Hyperliquid 8.9 > 2 × 3.7 ("more than double").
//            b = [less, hyperliquid, double]
export const LessMore: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const base = 780, k = 52; const xs = [560, 960, 1360]; const vals = [NOW.binanceBTC, NOW.tbill, NOW.hlBTC]; const cols = [C.peach, "#fff", POS];
  const ats = [0.05, 0.3, b[1]]; const less = rp(t, b[0], 0.4); const dbl = rp(t, b[2] - 0.1, 0.5, EIO);
  const yT = base - NOW.tbill * k, y2 = base - 2 * NOW.binanceBTC * k;
  return <><Svg>
    <line x1={360} x2={1560} y1={base} y2={base} stroke={W(0.5)} strokeWidth={2} />
    <line x1={360} x2={1600} y1={yT} y2={yT} stroke="#fff" strokeWidth={2} strokeDasharray="10 8" opacity={rp(t, 0.5)} />
    <Lb x={1600} y={yT + 9} s="cash" a="start" size={26} c="#fff" o={rp(t, 0.5)} />
    {vals.map((v, i) => { const e = rp(t, ats[i], 0.6, EIO); const h = v * k * e;
      return <g key={i}><rect x={xs[i] - 75} y={base - h} width={150} height={h} rx={10} fill={cols[i]} fillOpacity={i === 1 ? 0.18 : 0.3} stroke={cols[i]} strokeWidth={3} />
        <Big x={xs[i]} y={base - h + 78 + (i === 2 ? 62 : 0)} s={`${v}`} size={62} c="#fff" o={rp(t, ats[i] + 0.55, 0.2)} /></g>; })}
    <Lb x={xs[0]} y={base + 50} s="BTC" size={26} c={W(0.7)} /><Lb x={xs[2]} y={base + 50} s="BTC" size={26} c={W(0.7)} /><Lb x={xs[1]} y={base + 50} s="3-month T-bill" size={26} c={W(0.7)} />
    <Pill x={xs[0]} y={base - NOW.binanceBTC * k - 150} s="less than cash" bg={NEG} size={30} o={less * (1 - rp(t, b[1], 0.3))} />
    {/* 2 × 3.7: the doubled Binance level, and the Hyperliquid bar clearing it */}
    <g opacity={dbl}><line x1={xs[0] - 75} x2={xs[2] + 75} y1={y2} y2={y2} stroke={POS} strokeWidth={2} strokeDasharray="4 6" />
      <Lb x={xs[0] - 90} y={y2 + 9} s={`2 × ${NOW.binanceBTC}`} a="end" size={26} c={POS} />
      <Pill x={xs[2]} y={base - NOW.hlBTC * k - 140} s="more than double" bg={POS} size={30} /></g>
  </Svg>
    <LogoAt slug="binance" t={t} at={0.05} x={xs[0]} y={base + 96} h={34} />
    <LogoAt slug="us-treasury" t={t} at={0.3} x={xs[1]} y={base + 100} h={44} />
    <LogoAt slug="hyperliquid" t={t} at={b[1]} x={xs[2]} y={base + 96} h={34} /></>;
};

// ═════════ twin · the greedy one (fees −34.6 %) shatters; its shards re-form into a new dashed lattice coin, "?".  b = survives
const SHARDS = (() => { const q = rng(346); return Array.from({ length: 36 }, (_, k) => { const a0 = (k / 36) * TAU, a1 = ((k + 1) / 36) * TAU; return { a0, a1, dx: (q() - 0.5) * 900, dy: (q() - 0.5) * 600, rot: (q() - 0.5) * 300 }; }); })();
export const GreedyRebuilt: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, cy = 470, R = 170; const br = rp(t, 0.4, 0.7, EIO); const re = rp(t, b, 1.2, EIO); const s = br * (1 - re);
  return <Svg>
    {t < 0.45 && <Coin x={cx} y={cy} r={R} t={t} s={`−${Math.abs(SRC.gNet)}%`} size={60} col={NEG} glitch={1} />}
    {t >= 0.45 && SHARDS.map((sh, k) => { const p1 = pol(cx, cy, R, sh.a0), p2 = pol(cx, cy, R, sh.a1); const col = re > 0.5 ? C.peach : NEG;
      return <path key={k} d={`M${cx},${cy} L${p1[0]},${p1[1]} L${p2[0]},${p2[1]} Z`} fill={col} fillOpacity={0.15 + 0.15 * (1 - re)} stroke={col} strokeWidth={1.5} strokeDasharray={re > 0.9 ? "4 5" : undefined}
        transform={`translate(${sh.dx * s},${sh.dy * s}) rotate(${sh.rot * s} ${cx} ${cy})`} />; })}
    {re > 0.9 && Array.from({ length: 6 }, (_, k) => <circle key={k} cx={cx} cy={cy} r={R * (k + 1) / 6} fill="none" stroke={C.peach} strokeOpacity={0.3} strokeDasharray="3 6" />)}
    <Pill x={cx} y={cy - R - 70} s={`fees −${Math.abs(SRC.gFees)}%`} bg={NEG} size={30} o={rp(t, 0.2) * (1 - re)} />
    <Big x={cx} y={cy + 45} s="?" size={130} c="#fff" o={rp(t, b + 0.9)} />
    <Pill x={cx} y={cy + R + 80} s={re > 0.5 ? "the greedy one · rebuilt" : "the greedy one"} bg={re > 0.5 ? C.peach : NEG} size={30} o={rp(t, 0.3)} />
    <text x={cx} y={860} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={30} opacity={rp(t, b + 0.4)}>survives its own fees</text>
  </Svg>;
};

