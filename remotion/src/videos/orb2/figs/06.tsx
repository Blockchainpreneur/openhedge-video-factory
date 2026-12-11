// ORB v2 · 06_tight — new figures (the rest of the act reuses v1 ../../orb/figs/07).
// startup: 9 decks stamped ✕, one term sheet signed, +45R stamped on it · m66: $25,000 → $6,592,088 (v1 Equity66 without the 0¢ spoiler)
// catch: a lens slides along the $6.6M curve and stops on a draining "?" · you: every level of the order book turns into "you"
// give/tiny/half2: a single ½¢ coin falls toward the $6.6M curve (cliffhanger).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, Tag, EIO, GOLD } from "../../gpt2/hooks";
import { Svg, Lb, Hero, W, pth, dr, LogFrame, ladderPts, EQ, EY, usd } from "../../orb/figs/07";
import { SRC, LADDER_PATHS } from "../data";
import { Cent } from "./04";

const PE = (a: number) => `rgba(242,211,190,${a})`;
const lin = (u: number) => u;
const Pulse: React.FC<{ x: number; y: number; t: number; at: number; c?: string; r?: number }> = ({ x, y, t, at, c = POS, r = 90 }) => { const f = c01((t - at) / 0.8); return f > 0 && f < 1 ? <circle cx={x} cy={y} r={14 + r * f} fill="none" stroke={c} strokeWidth={3} opacity={1 - f} /> : null; };
const Check: React.FC<{ x: number; y: number; s: number; e: number }> = ({ x, y, s, e }) => <g opacity={e} transform={`translate(${x},${y}) scale(${s * lerp(1.6, 1, e)})`}><circle r={40} fill={POS} /><path d="M-17,1 L-4,14 L19,-12" fill="none" stroke="#0A0A0A" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g>;

// ═════════ startup · 9 pitch decks stamped ✕ → one term sheet: rows fill, a signature draws, a seal; "+45R" is stamped across it.  b = [better]
const SIG: [number, number][] = Array.from({ length: 90 }, (_, i) => { const u = i / 89; return [u * 300, -18 * Math.sin(u * 19) * (1 - u * 0.5) - 26 * Math.sin(u * 5.5) + 30 * u]; });
export const TermSheet: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const sx = 1060, sy = 170, sw = 500, sh = 640; const doc = rp(t, 0.9, 0.5, EIO); const sig = rp(t, 1.3, 0.8, lin); const seal = rp(t, 2.0, 0.35, EIO); const st = rp(t, b[0], 0.3, EIO);
  return <Svg>
    {Array.from({ length: 9 }, (_, k) => { const x = 300 + (k % 3) * 170, y = 250 + Math.floor(k / 3) * 190; const e = rp(t, k * 0.05, 0.3); const no = rp(t, 0.2 + k * 0.08, 0.2);
      return <g key={k} opacity={e * lerp(1, 0.55, doc)}>
        <rect x={x - 62} y={y - 72} width={124} height={144} rx={10} fill="rgba(4,9,13,0.5)" stroke={no > 0 ? NEG : W(0.4)} strokeWidth={2} />
        <rect x={x - 42} y={y - 50} width={84} height={44} rx={4} fill={W(0.15)} />
        {[0, 1, 2].map((j) => <rect key={j} x={x - 42} y={y + 8 + j * 18} width={j === 2 ? 50 : 84} height={7} rx={3} fill={W(0.2)} />)}
        <path d={`M${x - 30 * no},${y - 30 * no} L${x + 30 * no},${y + 30 * no} M${x + 30 * no},${y - 30 * no} L${x - 30 * no},${y + 30 * no}`} stroke={NEG} strokeWidth={8} strokeLinecap="round" opacity={no > 0 ? 1 : 0} />
      </g>; })}
    {/* the term sheet */}
    <g opacity={doc} transform={`translate(0,${(1 - doc) * 40})`}>
      <rect x={sx} y={sy} width={sw} height={sh} rx={14} fill="rgba(4,9,13,0.55)" stroke={POS} strokeWidth={3} />
      <rect x={sx + 40} y={sy + 40} width={260} height={22} rx={6} fill="#fff" />
      {Array.from({ length: 7 }, (_, j) => { const e = rp(t, 1.0 + j * 0.06, 0.3); return <g key={j}>
        <rect x={sx + 40} y={sy + 110 + j * 52} width={140 * e} height={12} rx={5} fill={W(0.35)} />
        <rect x={sx + 220} y={sy + 110 + j * 52} width={(j % 3 === 1 ? 150 : 240) * e} height={12} rx={5} fill={W(0.2)} /></g>; })}
      <line x1={sx + 40} x2={sx + 360} y1={sy + sh - 70} y2={sy + sh - 70} stroke={W(0.5)} strokeWidth={2} />
      <g transform={`translate(${sx + 50},${sy + sh - 105})`}>{dr(pth(SIG), sig, "#fff", 4)}</g>
      <g opacity={seal} transform={`translate(${sx + sw - 80},${sy + sh - 90}) scale(${lerp(1.6, 1, seal)})`}>
        {Array.from({ length: 16 }, (_, j) => { const a = (j / 16) * Math.PI * 2; return <line key={j} x1={Math.cos(a) * 48} y1={Math.sin(a) * 48} x2={Math.cos(a) * 60} y2={Math.sin(a) * 60} stroke={POS} strokeWidth={4} />; })}
        <circle r={44} fill={POS} /><path d="M-18,1 L-5,15 L20,-13" fill="none" stroke="#0A0A0A" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
    {/* +45R stamped across it */}
    <g opacity={st} transform={`translate(${sx + sw / 2},${sy + 330}) rotate(-12) scale(${lerp(1.8, 1, st)})`}>
      <rect x={-230} y={-95} width={460} height={170} rx={16} fill="rgba(4,9,13,0.6)" stroke={POS} strokeWidth={6} />
      <Hero x={0} y={45} s={`+${SRC.bestR}R`} size={130} c={POS} />
    </g>
    <Pulse x={sx + sw / 2} y={sy + 330} t={t} at={b[0] + 0.25} r={300} />
  </Svg>;
};

// ═════════ m66 · $25,000 → $6,592,088 on a log axis (v1 Equity66 minus the 0¢ tag).  b = [becomes, eighty-eight]
export const Equity66b: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const pts = ladderPts(0); const u = rp(t, b[0] - 0.6, b[1] - b[0] + 0.9, EIO); const k = Math.round(u * (pts.length - 1)); const v = LADDER_PATHS[0].path[k];
  const val = u >= 1 ? SRC.tight0 : Math.max(SRC.start, v); const glow = Math.floor(Math.log10(val));
  return <Svg>
    <LogFrame t={t} glow={glow} />
    <path d={`${pth(pts.slice(0, k + 1))} L${pts[k][0]},${EQ.y0} L${pts[0][0]},${EQ.y0} Z`} fill={POS} fillOpacity={0.08} />
    {dr(pth(pts), u, POS, 4)}
    <circle cx={pts[k][0]} cy={pts[k][1]} r={11} fill={POS} /><Pulse x={pts[200][0]} y={pts[200][1]} t={t} at={b[1] + 0.3} />
    <circle cx={pts[0][0]} cy={pts[0][1]} r={9} fill="#fff" />
    <Lb x={pts[0][0] + 20} y={pts[0][1] + 50} s="$25,000" a="start" size={32} c="#fff" />
    <Hero x={EQ.x0 + 20} y={300} s={usd(val)} size={130} c={POS} a="start" />
  </Svg>;
};

// ═════════ catch · A lens slides along the $6.6M curve, stops on its end; a timer ring drains around a pulsing "?".  b = [predict, guess]
export const Catch: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const pts = ladderPts(0); const u = rp(t, 0.15, Math.max(0.6, b[0] - 0.3), EIO); const i = Math.round(u * 200); const [lx, ly] = pts[i]; const R = 120;
  const tm = rp(t, b[0], Math.max(0.5, b[1] - b[0] + 0.3), lin); const a = -Math.PI / 2 + tm * Math.PI * 2; const q = rp(t, b[0] - 0.2, 0.4);
  const pul = 1 + 0.08 * Math.max(0, Math.sin(t * 6));
  return <Svg>
    <g opacity={0.6}><LogFrame t={t} /></g>
    {dr(pth(pts), 1, POS, 4, { opacity: 0.55 })}
    <Lb x={pts[200][0] - 150} y={pts[200][1] + 175} s={usd(SRC.tight0)} a="end" size={40} c={POS} o={rp(t, 0.3)} />
    <circle cx={pts[200][0]} cy={pts[200][1]} r={9} fill={POS} />
    {/* lens */}
    <line x1={lx + R * 0.72} y1={ly + R * 0.72} x2={lx + R * 1.45} y2={ly + R * 1.45} stroke="#fff" strokeWidth={14} strokeLinecap="round" />
    <circle cx={lx} cy={ly} r={R} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={4} />
    <clipPath id="catchLens"><circle cx={lx} cy={ly} r={R - 4} /></clipPath>
    <g clipPath="url(#catchLens)"><g transform={`translate(${lx},${ly}) scale(2.2) translate(${-lx},${-ly})`}>{dr(pth(pts), 1, POS, 2.5)}</g></g>
    {tm > 0 && <path d={`M${lx},${ly - R - 18} A${R + 18},${R + 18} 0 ${tm > 0.5 ? 1 : 0} 1 ${lx + Math.cos(a) * (R + 18)},${ly + Math.sin(a) * (R + 18)}`} fill="none" stroke={C.peach} strokeWidth={8} strokeLinecap="round" />}
    <g opacity={q} transform={`translate(${lx},${ly}) scale(${pul})`}>
      <circle r={R - 6} fill="rgba(4,9,13,0.6)" />
      <text y={52} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={150} fontWeight={300}>?</text>
    </g>
  </Svg>;
};

// ═════════ you · "You're the liquidity now": every price level of the book flips, from the touch outward, into your colour.  b = [liquidity]
export const YouBook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const N = 7, h = 46, mid = 520; const ask = [190, 240, 170, 260, 210, 280, 230], bid = [220, 180, 250, 200, 270, 190, 240];
  const flip = (k: number) => rp(t, 0.15 + k * 0.1, 0.3, EIO); const liq = rp(t, b[0], 0.4);
  const row = (k: number, side: 1 | -1, w: number) => { const y = side > 0 ? mid - 12 - (k + 1) * h : mid + 12 + k * h; const f = flip(k); const W2 = w * 2.2; const col = side > 0 ? NEG : POS;
    return <g key={`${side}${k}`}>
      <rect x={960 - W2 / 2} y={y} width={W2} height={h - 10} rx={6} fill={col} fillOpacity={0.5 * (1 - f)} />
      <rect x={960 - (W2 / 2) * f} y={y} width={W2 * f} height={h - 10} rx={6} fill={C.peach} fillOpacity={0.75} />
      <Lb x={960} y={y + h / 2 + 5} s="you" size={26} c="#0A0A0A" o={f} w={600} />
    </g>; };
  return <Svg>
    {ask.map((w, k) => row(k, 1, w))}{bid.map((w, k) => row(k, -1, w))}
    <line x1={560} x2={1360} y1={mid} y2={mid} stroke="#fff" strokeWidth={3} />
    <Lb x={520} y={mid - 12 - N * h / 2} s="ask" a="end" size={30} c={NEG} o={1 - flip(6)} /><Lb x={520} y={mid + 12 + N * h / 2} s="bid" a="end" size={30} c={POS} o={1 - flip(6)} />
    <Tag x={960} y={120} s="liquidity = you" size={40} bg={C.peach} o={liq} />
    <Pulse x={960} y={mid} t={t} at={b[0]} c={C.peach} r={420} />
  </Svg>;
};

// ═════════ give / tiny / half2 · The $6.6M curve, a slippage gauge at 0¢; a tiny coin appears, becomes ½¢, and falls toward the curve.
// b = [tiny, half]. The fall is still under way when the act ends (cliffhanger).
export const HalfCent: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const pts = ladderPts(0); const draw = rp(t, 0, 0.7, EIO); const end = pts[200]; const hitI = 30; const [hx, hy] = pts[hitI];
  const appear = rp(t, b[0], 0.4, EIO); const half = rp(t, b[1], 0.3, EIO); const tf = Math.max(0, t - b[1] - 0.25);
  const y0 = 150; const yy = Math.min(hy - 40, y0 + 0.5 * 420 * tf * tf); const r = lerp(14, 34, half);
  const gauge = rp(t, 0.3, 0.5); const gx = 640, gw = 380, gy = 120; const knob = gx + gw * 0.1 * half;
  return <Svg>
    <LogFrame t={t} glow={6} />
    <path d={`${pth(pts)} L${end[0]},${EQ.y0} L${pts[0][0]},${EQ.y0} Z`} fill={POS} fillOpacity={0.07 * draw} />
    {dr(pth(pts), draw, POS, 4)}
    <circle cx={end[0]} cy={end[1]} r={11} fill={POS} opacity={draw} />
    <Lb x={end[0] - 10} y={end[1] - 40} s={usd(SRC.tight0)} a="end" size={54} c={POS} o={draw} />
    {/* slippage gauge: 0¢ → ½¢ */}
    <g opacity={gauge}>
      <line x1={gx} x2={gx + gw} y1={gy} y2={gy} stroke={W(0.35)} strokeWidth={6} strokeLinecap="round" />
      {[0, 0.5, 1, 1.5, 2].map((c, k) => <g key={k}><line x1={gx + gw * (c / 6) * 1.2} x2={gx + gw * (c / 6) * 1.2} y1={gy - 12} y2={gy + 12} stroke={W(0.5)} strokeWidth={2} /></g>)}
      <circle cx={knob} cy={gy} r={16} fill={half > 0.5 ? NEG : POS} />
      <Lb x={gx - 24} y={gy + 11} s="0¢" a="end" size={30} c={POS} />
      <Lb x={knob} y={gy - 30} s="½¢" size={30} c={NEG} o={half} />
    </g>
    {/* target on the curve */}
    {half > 0 && <g opacity={half}>
      <line x1={hx} x2={hx} y1={y0 + 40} y2={hy - 20} stroke={PE(0.45)} strokeWidth={2} strokeDasharray="5 9" />
      <circle cx={hx} cy={hy} r={26 + 6 * Math.sin(t * 9)} fill="none" stroke={NEG} strokeWidth={3} />
      <line x1={hx - 44} x2={hx - 30} y1={hy} y2={hy} stroke={NEG} strokeWidth={3} /><line x1={hx + 30} x2={hx + 44} y1={hy} y2={hy} stroke={NEG} strokeWidth={3} />
    </g>}
    {/* the coin */}
    {appear > 0 && <g opacity={appear}>
      {half > 0 && tf > 0 && <line x1={hx} x2={hx} y1={Math.max(y0, yy - 160)} y2={yy - r} stroke={NEG} strokeOpacity={0.5} strokeWidth={r * 0.9} strokeLinecap="round" opacity={0.35} />}
      <Cent x={hx} y={half > 0 ? yy : y0} r={r * lerp(0.4, 1, appear)} t={t} s={half > 0.3 ? "½¢" : ""} spin={half > 0 ? 6 : 1.5} />
    </g>}
  </Svg>;
};
void GOLD; void Check;
