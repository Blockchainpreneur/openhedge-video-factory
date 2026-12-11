// GPT v7 · 03_vault figures: April 9 2025 (v7 copy of gpt2 April9: the post marker on "post", +12 % as the narration says), lock hit overlay.
import React from "react";
import { rng } from "../../gpt2/hooks";
import { Svg, L, Hero, poly, W30, gauss, nrm, rp, lerp, c01, Tag, EIO, smoothPath, POS, C } from "../../gpt2/figs/A01";
import { BACK } from "../../carry2/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { V7 } from "../data";

// verbatim copy of gpt2/figs/A03 APR (NQ intraday path, 9 Apr 2025, % vs previous close; ends at SRC.apr9 = 11.8)
const APR = (() => { const q = rng(949); const out: [number, number][] = []; let v = -1.6; for (let m = 0; m <= 400; m++) { const h = 9.5 + m / 60; if (h >= 13.3 && h < 13.42) v += (11.0 - v) * 0.22; else v += nrm(q) * (h > 13.4 ? 0.12 : 0.09) + (h > 9.62 && h < 9.9 ? 0.012 : 0) + (h > 13.4 ? (11.8 - v) * 0.02 : (-0.4 - v) * 0.004); out.push([h, v]); } out[out.length - 1][1] = 11.8; return out; })();

/** April 9 2025: the line draws; on bPost a post bubble pops at 09:37 ET; on bPause (13:18 ET) the spike; the counter lands on +12 % (narration) and holds. */
export const April9v7: React.FC<{ t: number; bPost: number; b: number }> = ({ t, bPost, b }) => {
  const X0 = 240, X1 = 1380, Y0 = 700, sy = 38; const X = (h: number) => X0 + ((h - 9.5) / (16.17 - 9.5)) * (X1 - X0); const Y = (v: number) => Y0 - v * sy;
  const d1 = rp(t, 0.1, Math.max(1, b - 0.3), EIO) * (13.3 - 9.5) + 9.5; const d2 = rp(t, b, 1.4, EIO); const hmax = d2 > 0 ? lerp(13.3, 16.17, d2) : d1;
  const pts = APR.filter(([h]) => h <= hmax).map(([h, v]) => [X(h), Y(v)] as const); const head = pts[pts.length - 1];
  const cnt = rp(t, b, 1.6, EIO); const val = Math.round(V7.apr9Pct * cnt); const ruler = rp(t, b + 1.2, 0.6); const bell = rp(t, b + 1.6, 0.8, EIO); const bx = 1500;
  const post = rp(t, bPost, 0.4, BACK); const px = X(9.617), py = Y(4.6);
  return <Svg>
    <line x1={X0} x2={X1 + 60} y1={Y(0)} y2={Y(0)} stroke="#fff" strokeOpacity={0.5} strokeDasharray="8 8" /><L x={X0 - 16} y={Y(0) + 9} s="prev close" a="end" size={26} />
    {[9.5, 11, 12.5, 14, 16].map((h) => <L key={h} x={X(h)} y={Y0 + 150} s={`${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`} size={24} />)}
    <line x1={X0} x2={X1} y1={Y0 + 110} y2={Y0 + 110} stroke={W30} />
    {([[9.617, "09:37 ET", bPost], [13.3, "13:18 ET", b - 0.5]] as [number, string, number][]).map(([h, s, t0]) => <g key={s} opacity={rp(t, t0, 0.4)}><line x1={X(h)} x2={X(h)} y1={Y0 + 110} y2={Y(13)} stroke={h > 13 ? C.peach : "#fff"} strokeOpacity={0.6} strokeDasharray="4 7" /><Tag x={X(h)} y={Y0 + 62} s={s} bg={h > 13 ? C.peach : "#fff"} size={28} /></g>)}
    {/* the post: a speech bubble at 09:37 ET */}
    <g opacity={post} transform={`translate(${px + 40},${py}) scale(${post})`}>
      <path d="M0,0 h170 a22,22 0 0 1 22,22 v62 a22,22 0 0 1 -22,22 h-120 l-34,30 l6,-30 h-22 a22,22 0 0 1 -22,-22 v-62 a22,22 0 0 1 22,-22 Z" transform="translate(0,-60)" fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} />
      {[0, 1, 2].map((k) => <rect key={k} x={18} y={-40 + k * 24} width={[140, 110, 150][k]} height={9} rx={4.5} fill="#fff" opacity={0.7} />)}
    </g>
    <Rings x={px} y={Y(0)} t={t} at={bPost} c="#fff" R={160} n={2} />
    <path d={poly(pts)} fill="none" stroke={d2 > 0.2 ? POS : "#fff"} strokeWidth={3.5} strokeLinejoin="round" />
    {head && <circle cx={head[0]} cy={head[1]} r={10} fill="#fff" />}
    <Rays x={X(13.4)} y={Y(9)} t={t} at={b + 0.2} c={POS} n={16} r0={60} r1={140} />
    <g opacity={ruler}><line x1={X1 + 50} x2={X1 + 50} y1={Y(0)} y2={Y(11.8)} stroke={POS} strokeWidth={4} /><line x1={X1 + 36} x2={X1 + 64} y1={Y(11.8)} y2={Y(11.8)} stroke={POS} strokeWidth={4} /><line x1={X1 + 36} x2={X1 + 64} y1={Y(0)} y2={Y(0)} stroke={POS} strokeWidth={4} /></g>
    <Hero x={X0} y={190} s={d2 > 0 ? `+${val}%` : "9 Apr 2025"} size={d2 > 0 ? 130 : 90} c={cnt >= 1 ? POS : "#fff"} />
    <L x={X0 + 4} y={236} s="NQ · vs prev close" a="start" size={28} o={rp(t, 0.3)} />
    <g opacity={bell}><path d={smoothPath(Array.from({ length: 41 }, (_, i) => { const z = -3 + i * 0.15; return [bx + gauss(z) * 220, Y(z * 1.4)] as const; }))} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth={2.5} />
      <line x1={bx} x2={bx} y1={Y(-4.2)} y2={Y(12.5)} stroke={W30} /><circle cx={bx} cy={Y(11.8)} r={12} fill={POS} /><L x={bx + 24} y={Y(11.8) + 10} s="far tail" a="start" size={28} c={POS} /></g>
  </Svg>;
};

/** Hard-hit overlay: rings + rays at (x, y) on local time `at`. */
export const Hit: React.FC<{ t: number; at?: number; x?: number; y?: number; c?: string; R?: number }> = ({ t, at = 0, x = 960, y = 470, c = C.peach, R = 520 }) => <Svg>
  <Rings x={x} y={y} t={t} at={at} c={c} R={R} n={4} /><Rays x={x} y={y} t={t} at={at} c={c} n={20} r0={R * 0.25} r1={R * 0.5} /></Svg>;
void c01;

/** "it read half the internet": a phyllotaxis disc of documents; the left half lights up (read), one coral dot = 9 Apr 2025 sits inside it. */
export const HalfWeb: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 470, N = 1400, sc = 9.6; const fill = rp(t, 0.1, 1.2, EIO); const hit = rp(t, 1.1, 0.4, BACK); const rot = t * 0.05;
  const dots: React.ReactNode[] = [];
  for (let i = 1; i <= N; i++) { const a = i * 2.39996323 + rot, r = sc * Math.sqrt(i); const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; const lit = x < cx - 360 + fill * 360 + 360 * (fill >= 1 ? 0 : 0) && x < cx;
    dots.push(<circle key={i} cx={x} cy={y} r={3.2} fill={lit ? C.peach : "rgba(255,255,255,0.16)"} opacity={lit ? 0.95 : 1} />); }
  const tx = cx - 170, ty = cy - 90;
  return <Svg>
    {dots}
    <line x1={cx} x2={cx} y1={cy - 390} y2={cy + 390} stroke={C.peach} strokeWidth={3} strokeDasharray="8 8" opacity={fill} />
    <Hero x={cx - 420} y={cy - 300} s="½" size={120} a="middle" c={C.peach} o={fill} />
    <g opacity={hit}><circle cx={tx} cy={ty} r={14} fill="#FF9B8F" /><circle cx={tx} cy={ty} r={14 + 40 * (1 - hit)} fill="none" stroke="#FF9B8F" opacity={1 - hit} /><Tag x={tx} y={ty - 46} s="9 Apr 2025" bg="#FF9B8F" size={28} /></g>
  </Svg>;
};
