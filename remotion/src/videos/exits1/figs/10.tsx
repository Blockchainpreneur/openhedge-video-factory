// EXITS v1 · 10_finale — native figures (1920×1080). Thin luminous line art, mint = strength / coral = weakness, white pills.
// Every printed number comes from SRC or the narration; price paths and dot clouds are illustrative shapes (no values on them).
// No CSS filters anywhere: logos are white silhouettes via CSS mask (MaskLogo), glows are stacked SVG strokes.
import React from "react";
import { Img, staticFile } from "remotion";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EIO, GOLD, CrossRing, StretchArc } from "../motifs";
import { SRC } from "../data";

type P = readonly [number, number];
const sgn = (v: number, d = 2) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}%`;
const GA = Math.PI * (3 - Math.sqrt(5));
/** Glow that renders nothing until it starts drawing (no stray round-cap dot at e = 0). */
export const Gl = (p: { d: string; c: string; sw?: number; e?: number; o?: number }) => (p.e ?? 1) > 0.002 ? <Glow {...p} /> : null;

/** Spec-order guard (first at 0, strictly increasing). */
export const ordered = <T extends { at: number }>(id: string, s: T[]) => { s.forEach((x, i) => { if (i && !(x.at > s[i - 1].at)) throw new Error(`${id}: spec ${i} at ${x.at} not after ${s[i - 1].at}`); }); if (s[0].at !== 0) throw new Error(`${id}: first spec not at 0`); return s; };

/** Logo as a white silhouette via CSS mask (no filter). A hidden <Img> makes Remotion wait for the asset. */
export const MaskLogo: React.FC<{ file: string; x: number; y: number; h: number; ar: number; o?: number; c?: string }> = ({ file, x, y, h, ar, o = 1, c = "#fff" }) => {
  const w = h * ar; const src = staticFile(`gpt3/logos/${file}`); const u = `url(${src})`;
  return <>
    <Img src={src} style={{ position: "absolute", left: 0, top: 0, width: 1, height: 1, opacity: 0 }} />
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o, background: c, WebkitMaskImage: u, maskImage: u, WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center" }} />
  </>;
};

/** Thin red X strike (two lines drawing on). */
export const XStrike: React.FC<{ t: number; at: number; x: number; y: number; s?: number; sw?: number }> = ({ t, at, x, y, s = 60, sw = 5 }) => {
  const a = rp(t, at, 0.25, EIO), b = rp(t, at + 0.12, 0.25, EIO);
  return <g>{a > 0 && <line x1={x - s} y1={y - s} x2={lerp(x - s, x + s, a)} y2={lerp(y - s, y + s, a)} stroke={NEG} strokeWidth={sw} strokeLinecap="round" />}
    {b > 0 && <line x1={x + s} y1={y - s} x2={lerp(x + s, x - s, b)} y2={lerp(y - s, y + s, b)} stroke={NEG} strokeWidth={sw} strokeLinecap="round" />}</g>;
};
/** Mint check badge. */
export const Check: React.FC<{ e: number; x: number; y: number; r?: number }> = ({ e, x, y, r = 28 }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${e})`}><circle r={r} fill={POS} /><path d={`M${-r * 0.45},0 L${-r * 0.1},${r * 0.35} L${r * 0.5},${-r * 0.32}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.17} strokeLinecap="round" strokeLinejoin="round" /></g>;

// ═════════ jeg / leh · two 1990 papers as journal glyphs (thin page, ruled lines, a reversal sparkline).  b = [journal1, leh, journal2]
const Paper: React.FC<{ t: number; at: number; x: number; y: number; who: string; journal: string; jt: number; col: string }> = ({ t, at, x, y, who, journal, jt, col }) => {
  const e = rp(t, at, 0.6, EIO); const w = 280, h = 360; const rows = 9;
  const spark = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [x - 100 + u * 200, y - 40 - Math.sin(u * Math.PI * 1.6) * 46 * (1 - 0.35 * u)] as P; });
  return <g opacity={c01(e * 3)}>
    {[0, 1, 2].map((k) => <circle key={k} cx={x} cy={y} r={230 + k * 36} fill="none" stroke={col} strokeOpacity={0.16 - k * 0.04} strokeDasharray={k === 1 ? "2 9" : undefined} pathLength={1} />)}
    <TickRing x={x} y={y} r={300} t={t + at} n={90} major={15} c={W(0.28)} e={e} />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2} pathLength={1} strokeDasharray={`${e} 1`} />
    <text x={x} y={y - h / 2 + 64} textAnchor="middle" fill={col} fontFamily={display} fontSize={56} fontWeight={300} opacity={rp(t, at + 0.3)}>1990</text>
    {dr(path(spark), rp(t, at + 0.5, 0.7, EIO), col, 2.5)}
    {Array.from({ length: rows }, (_, k) => { const yy = y + 20 + k * 16; const ww = k % 4 === 3 ? 120 : 210; return <line key={k} x1={x - 105} x2={x - 105 + ww * rp(t, at + 0.6 + k * 0.05, 0.3)} y1={yy} y2={yy} stroke={W(0.45)} strokeWidth={2} />; })}
    <Lb x={x} y={y + h / 2 + 62} s={who} size={40} c="#fff" o={rp(t, at + 0.2)} w={300} />
    <Pill x={x} y={y + h / 2 + 130} s={journal} size={28} o={rp(t, jt)} />
  </g>;
};
export const Papers1990: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) =>
  <Svg>
    <path d="M820,420 C900,330 1020,330 1100,420" fill="none" stroke={W(0.3)} strokeWidth={1.5} strokeDasharray="3 8" opacity={rp(t, b[1])} />
    <Paper t={t} at={0.05} x={560} y={400} who="Jegadeesh" journal="Journal of Finance" jt={b[0]} col={C.peach} />
    <Paper t={t} at={b[1]} x={1360} y={400} who="Lehmann" journal="Quarterly Journal of Economics" jt={b[2]} col={GOLD} />
  </Svg>;

// ═════════ rev · short-term reversal: a move and its partial give-back, mirrored; beside it the damped phase spiral (return vs change).  b = [give, weeks]
export const ReversalWave: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 200, xm = 760, x1 = 1060, y0 = 640; const N = 60;
  const up = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(x0, xm, u), y0 - Math.pow(u, 1.6) * 330 + Math.sin(u * 19) * 6] as P; });
  const back = Array.from({ length: 31 }, (_, i) => { const u = i / 30; return [lerp(xm, x1, u), y0 - 330 + Math.sin(u * Math.PI * 0.5) * 120 + Math.sin(u * 23) * 5] as P; });
  const mir = (pts: P[]) => pts.map(([x, y]) => [x, y0 + 60 + (y0 - y) * 0.35] as P);
  const e = rp(t, 0.05, 1.0, EIO), g = rp(t, b[0], 1.0, EIO), wk = rp(t, b[1] - 0.3, 0.6);
  const sp = Array.from({ length: 260 }, (_, i) => { const a = i * 0.075, r = 210 * Math.exp(-a * 0.09); return [1470 + Math.cos(a) * r, 450 + Math.sin(a) * r * 0.86] as P; });
  const sn = Math.max(2, Math.round(260 * rp(t, 0.3, Math.max(1.5, b[1]), (x) => x)));
  const hd = sp[sn - 1];
  return <Svg>
    <line x1={x0} x2={x1} y1={y0 + 30} y2={y0 + 30} stroke={W(0.35)} strokeWidth={1.5} />
    <Gl d={path(up)} c={POS} sw={2.4} e={e} />
    <g opacity={0.25}>{dr(path(mir(up)), e, POS, 1.5)}{dr(path(mir(back)), g, NEG, 1.5)}</g>
    <Gl d={path(back)} c={NEG} sw={2.4} e={g} />
    {g > 0 && <g opacity={g}><path d={`M${x1 + 40},${y0 - 330} L${x1 + 40},${back[30][1]}`} stroke={NEG} strokeWidth={2} strokeDasharray="4 6" />
      <path d={`M${x1 + 28},${back[30][1] - 16} L${x1 + 40},${back[30][1]} L${x1 + 52},${back[30][1] - 16}`} fill="none" stroke={NEG} strokeWidth={2.5} />
      <Pill x={x1 - 40} y={back[30][1] + 80} s="give back" bg={NEG} size={28} /></g>}
    <g opacity={wk}>{Array.from({ length: 5 }, (_, k) => { const x = lerp(xm, x1, k / 4); return <g key={k}><line x1={x} x2={x} y1={y0 + 22} y2={y0 + 40} stroke="#fff" strokeWidth={2} />{k > 0 && <Lb x={x} y={y0 + 78} s={`${k}`} size={26} />}</g>; })}<Lb x={(xm + x1) / 2} y={y0 + 124} s="weeks" size={30} c="#fff" /></g>
    <g opacity={rp(t, 0.3)}>
      <line x1={1220} x2={1720} y1={450} y2={450} stroke={W(0.2)} /><line x1={1470} x2={1470} y1={230} y2={670} stroke={W(0.2)} />
      {dr(path(sp.slice(0, sn)), 1, C.peach, 2)}
      <circle cx={hd[0]} cy={hd[1]} r={8} fill={C.peach} />
      <Lb x={1720} y={440} s="r" size={28} a="end" o={0.7} /><Lb x={1490} y={250} s="ṙ" size={30} a="start" o={0.7} />
    </g>
    <Pill x={960} y={150} s="short-term reversal" size={34} o={rp(t, 0.5)} />
  </Svg>;
};

// ═════════ french · Kenneth French: a monogram ring; the reversal factor as a 12-month orbit lighting up, "free".  b = [kenneth, reversal, free, every]
export const FrenchFactor: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const mx = 600, my = 450, fx = 1340, fy = 450, R = 220; const ring = rp(t, b[1] - 0.2, 0.8, EIO); const lit = Math.floor(12 * rp(t, b[3], 1.2, (x) => x));
  const fac = Array.from({ length: 121 }, (_, i) => { const u = i / 120, a = u * Math.PI * 2 - Math.PI / 2; const r = R * 0.62 + Math.sin(u * 37) * 16 + Math.sin(u * 11) * 22; return [fx + Math.cos(a) * r, fy + Math.sin(a) * r] as P; });
  return <Svg>
    <TickRing x={mx} y={my} r={190} t={t} n={60} major={5} c={W(0.5)} e={rp(t, 0, 0.9)} />
    <circle cx={mx} cy={my} r={150} fill="rgba(4,9,13,0.5)" stroke={C.peach} strokeWidth={2} pathLength={1} strokeDasharray={`${rp(t, 0.1, 0.8)} 1`} />
    <text x={mx} y={my + 42} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={120} fontWeight={300} letterSpacing="-0.04em" opacity={rp(t, 0.3)}>KF</text>
    <Pill x={mx} y={my + 270} s="Kenneth French" size={34} o={rp(t, b[0])} />
    <g opacity={ring}>
      <circle cx={fx} cy={fy} r={R} fill="none" stroke={W(0.3)} strokeWidth={1.5} strokeDasharray="2 8" />
      <Gl d={path(fac) + " Z"} c={GOLD} sw={2} e={ring} />
      {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2 - Math.PI / 2; const on = k < lit || t > b[3] + 1.2; const x = fx + Math.cos(a) * R, y = fy + Math.sin(a) * R;
        return <g key={k}><circle cx={x} cy={y} r={on ? 13 : 8} fill={on ? GOLD : "rgba(4,9,13,0.8)"} stroke={GOLD} strokeWidth={2} />{on && <circle cx={x} cy={y} r={24} fill="none" stroke={GOLD} strokeOpacity={0.3} />}</g>; })}
      <Pill x={fx} y={fy + R + 70} s="reversal factor" bg={GOLD} size={32} />
    </g>
    <g opacity={rp(t, b[2])}><Pill x={fx} y={fy} s="free" bg={POS} size={36} /></g>
    <Lb x={fx} y={fy - R - 40} s="every month" size={28} c="#fff" o={rp(t, b[3])} />
  </Svg>;
};

// ═════════ ours/top/back · the reversal as a phase portrait: 10-day return (x) → next 4 weeks (y). Downward slope; top 10% band; −0.25%.
//   b = [top, ten-day, gave, two(-five), four]. Dots are illustrative; only −0.25% and "top 10%" are labels.
const CLOUD = (() => { const q = rng(1990); return Array.from({ length: 420 }, (_, i) => { const r = Math.sqrt((i + 0.5) / 420), a = i * GA; const u = r * Math.cos(a), v = r * Math.sin(a) * 0.55 + (q() - 0.5) * 0.18; return [u, v - u * 0.28] as P; }); })();
export const PhaseScatter: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const X0 = 300, X1 = 1500, Y0 = 470; const X = (u: number) => lerp(X0, X1, (u + 1) / 2), Y = (v: number) => Y0 + v * 300;
  const cut = 0.8; const n = Math.round(CLOUD.length * rp(t, 0.05, 1.0, (x) => x)); const band = rp(t, b[0], 0.5, EIO); const ln = rp(t, b[2] + 0.3, 0.8, EIO);
  const bx = X(cut); const tgtY = Y(0.33); const num = t >= b[3];
  return <Svg>
    <line x1={X0 - 40} x2={X1 + 40} y1={Y0} y2={Y0} stroke={W(0.45)} strokeWidth={1.5} />
    <line x1={X(0)} x2={X(0)} y1={160} y2={790} stroke={W(0.45)} strokeWidth={1.5} />
    {[-0.5, 0.5].map((v) => <line key={v} x1={X0 - 40} x2={X1 + 40} y1={Y(v)} y2={Y(v)} stroke={W(0.1)} strokeDasharray="2 8" />)}
    <Lb x={X1 + 40} y={Y0 - 18} s="0" size={26} a="end" o={0.7} />
    <g opacity={band}><rect x={bx} y={160} width={X1 + 40 - bx} height={630} fill={GOLD} fillOpacity={0.06} stroke={GOLD} strokeOpacity={0.7} strokeWidth={2} strokeDasharray="6 8" />
      <Pill x={(bx + X1 + 40) / 2} y={130} s="top 10%" bg={GOLD} size={32} /></g>
    {CLOUD.slice(0, n).map(([u, v], i) => { const inB = band > 0 && u > cut; return <circle key={i} cx={X(u)} cy={Y(v)} r={inB ? 6 : 4.5} fill={inB ? GOLD : W(0.55)} opacity={inB ? 0.95 : 0.6} />; })}
    {dr(`M${X(-0.95)},${Y(-0.27)} L${X(0.98)},${Y(0.27)}`, ln, NEG, 3)}
    <Lb x={X(0)} y={830} s="10-day return →" size={30} c="#fff" o={rp(t, b[1])} />
    <Lb x={X0 - 60} y={150} s="next 4 weeks" size={28} c="#fff" a="start" o={rp(t, b[1] + 0.3)} />
    {rp(t, b[2]) > 0 && <g opacity={rp(t, b[2])}>
      <circle cx={X(0.9)} cy={tgtY} r={22} fill="none" stroke={NEG} strokeWidth={3} /><circle cx={X(0.9)} cy={tgtY} r={7} fill={NEG} />
      <path d={`M${X(0.9)},${tgtY + 30} L${X(0.9)},${Y(0.33) + 120}`} stroke={NEG} strokeWidth={2} strokeDasharray="4 6" />
    </g>}
    {num && <Big x={X(0.9)} y={Y(0.33) + 230} s={sgn(SRC.runUp.giveBack, 2)} size={110} c={NEG} o={rp(t, b[3], 0.3)} />}
    <Pill x={X(0.9)} y={Y(0.33) + 290} s={`over ${SRC.runUp.weeks} weeks`} size={28} o={rp(t, b[4])} />
    <text x={1760} y={300} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={140} fontWeight={300} opacity={rp(t, b[4] + 0.4, 0.4)}>?</text>
  </Svg>;
};

// ═════════ rides / fights · mirrored curves: sell after a run-up (mint, above) rides the reversal; sell after a drop (coral, below) fights it.
//   b = [rides, fights, drop, fights-word]
export const RideFight: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const x0 = 260, xa = 1000, x1 = 1560, y0 = 480; const N = 60;
  const run = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(x0, xa, u), y0 - 40 - Math.pow(u, 1.7) * 260 + Math.sin(u * 17) * 5] as P; });
  const tailU = Array.from({ length: 31 }, (_, i) => { const u = i / 30; return [lerp(xa, x1, u), y0 - 300 + Math.sin(u * Math.PI / 2) * 110] as P; });
  const mirror = (pts: P[]) => pts.map(([x, y]) => [x, 2 * y0 - y] as P);
  const drop = mirror(run), tailD = mirror(tailU);
  const e1 = rp(t, 0.05, 0.9, EIO), s1 = rp(t, b[0] - 0.1, 0.4), t1 = rp(t, b[0], 0.9, EIO);
  const e2 = rp(t, b[1] - 0.1, 0.9, EIO), s2 = rp(t, b[2], 0.4), t2 = rp(t, b[3] - 0.1, 0.9, EIO);
  const ring = (x: number, y: number, col: string, at: number) => <g transform={`translate(${x},${y})`}>
    {[0, 1, 2].map((k) => { const ph = (Math.max(0, t - at) * 0.6 + k / 3) % 1; return <circle key={k} r={16 + ph * 80} fill="none" stroke={col} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.6} />; })}
    <circle r={12} fill={col} /></g>;
  return <Svg>
    <line x1={x0 - 40} x2={x1 + 60} y1={y0} y2={y0} stroke={W(0.3)} strokeDasharray="2 8" />
    <Gl d={path(run)} c={POS} sw={2.4} e={e1} />
    {t1 > 0 && <path d={path(tailU.slice(0, Math.max(2, Math.round(31 * t1))))} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="6 7" strokeOpacity={0.8} />}
    {s1 > 0 && <g opacity={s1}>{ring(xa, run[N][1], POS, b[0])}</g>}
    <Pill x={x0 + 120} y={run[0][1] - 260} s="after a run-up" bg={POS} size={30} o={e1} />
    <Pill x={x1 + 20} y={tailU[30][1] - 50} s="rides" bg={POS} size={32} o={t1} />
    <Gl d={path(drop)} c={NEG} sw={2.4} e={e2} />
    {t2 > 0 && <path d={path(tailD.slice(0, Math.max(2, Math.round(31 * t2))))} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="6 7" strokeOpacity={0.8} />}
    {s2 > 0 && <g opacity={s2}>{ring(xa, drop[N][1], NEG, b[2])}</g>}
    <Pill x={x0 + 120} y={drop[0][1] + 260} s="after a drop" bg={NEG} size={30} o={e2} />
    <Pill x={x1 + 20} y={tailD[30][1] + 50} s="fights" bg={NEG} size={32} o={t2} />
    <Lb x={xa} y={y0 - 340} s="sell" size={28} c={POS} o={s1} /><Lb x={xa} y={y0 + 362} s="sell" size={28} c={NEG} o={s2} />
  </Svg>;
};

// ═════════ slow · the death cross isn't slow: the cross ring, a stopwatch tick ring; "slow?" struck.  b = [cross, lose, slow]
export const NotSlow: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const sx = 1500, sy = 430, hand = t * 1.6;
  return <Svg>
    <CrossRing x={760} y={460} r={270} t={t} hit={b[0]} />
    <g opacity={rp(t, b[1] - 0.3)}>
      <circle cx={sx} cy={sy} r={150} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2} />
      {Array.from({ length: 60 }, (_, k) => { const a = (k / 60) * Math.PI * 2; const L = k % 5 ? 8 : 18; return <line key={k} x1={sx + Math.cos(a) * 150} y1={sy + Math.sin(a) * 150} x2={sx + Math.cos(a) * (150 - L)} y2={sy + Math.sin(a) * (150 - L)} stroke={W(0.6)} strokeWidth={k % 5 ? 1 : 2} />; })}
      <line x1={sx} y1={sy} x2={sx + Math.sin(hand) * 120} y2={sy - Math.cos(hand) * 120} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
      <circle cx={sx} cy={sy} r={8} fill={GOLD} /><rect x={sx - 18} y={sy - 192} width={36} height={26} rx={6} fill="none" stroke="#fff" strokeWidth={2} />
      <Pill x={sx} y={sy + 230} s="slow?" size={34} />
    </g>
    <XStrike t={t} at={b[2]} x={sx} y={sy} s={130} sw={7} />
  </Svg>;
};

// ═════════ sells / bounce · the death cross sells after the drop, right before the bounce pays back.  b = [sells, drop, bounce, back]
export const AfterDrop: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const R = rng(41); const pre = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(220, 640, u), 300 + Math.sin(u * 6) * 18 + (R() - 0.5) * 10] as P; });
  const fall = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(640, 1040, u), 300 + Math.pow(u, 0.8) * 380 + (R() - 0.5) * 12] as P; });
  const bot = fall[40]; const boun = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(bot[0], 1660, u), bot[1] - Math.sin(u * Math.PI / 2) * 300 + (R() - 0.5) * 10] as P; });
  const e = rp(t, 0.05, 1.2, EIO), sd = rp(t, b[0], 0.4), br = rp(t, b[1] - 0.1, 0.5), bo = rp(t, b[2], 1.2, EIO), pay = rp(t, b[3] - 0.3, 0.6);
  return <Svg>
    <Gl d={path(pre)} c={W(0.75)} sw={2} e={c01(e * 2)} />
    <Gl d={path(fall)} c={NEG} sw={2.6} e={c01(e * 2 - 1)} />
    {br > 0 && <g opacity={br}><path d={`M600,${pre[40][1]} L580,${pre[40][1]} L580,${bot[1]} L600,${bot[1]}`} fill="none" stroke={NEG} strokeWidth={2} /><Pill x={470} y={(pre[40][1] + bot[1]) / 2} s="the drop" bg={NEG} size={30} /></g>}
    {sd > 0 && <g transform={`translate(${bot[0]},${bot[1]})`} opacity={sd}>
      <TickRing x={0} y={0} r={64} t={t} n={36} major={6} c={NEG} e={sd} />
      <circle r={14} fill={NEG} /><Pill x={0} y={130} s="death cross sells" size={30} /></g>}
    <Gl d={path(boun)} c={POS} sw={2.6} e={bo} />
    {pay > 0 && <g opacity={pay}><path d={`M${bot[0] + 40},${bot[1] - 40} Q${bot[0] + 300},${bot[1] - 330} ${boun[40][0] - 30},${boun[40][1] - 10}`} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="5 7" />
      <Pill x={boun[40][0] - 40} y={boun[40][1] - 70} s="the bounce" bg={POS} size={32} /></g>}
  </Svg>;
};

// ═════════ google · the GOOGL callback: the cross fires near the bottom; the price then runs +119% in 12 months.  b = [google, april, fired, plus, nineteen, everyone]
export const Google119: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const R = rng(119); const pts = Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [lerp(900, 1700, u), 760 - Math.pow(u, 1.25) * 480 + Math.sin(u * 13) * 14 + (R() - 0.5) * 12] as P; });
  const e = rp(t, b[3] - 0.1, 1.6, EIO); const n = Math.max(2, Math.round(81 * e)); const hd = pts[n - 1];
  const v = Math.round(count(t, b[3] + 0.1, Math.max(0.6, b[4] - b[3] + 0.2), SRC.deathCross.next12m));
  return <Svg>
    <CrossRing x={560} y={450} r={240} t={t} hit={b[2]} />
    <Pill x={560} y={130} s={SRC.deathCross.ticker} size={36} o={rp(t, b[0])} />
    <Pill x={560} y={790} s={SRC.deathCross.date} bg={GOLD} size={32} o={rp(t, b[1])} />
    {e > 0 && <g>
      <circle cx={pts[0][0]} cy={pts[0][1]} r={10} fill={NEG} />
      <path d={`M700,560 Q800,720 ${pts[0][0] - 16},${pts[0][1]}`} fill="none" stroke={NEG} strokeWidth={1.6} strokeDasharray="4 6" opacity={0.7} />
      <Gl d={path(pts.slice(0, n))} c={POS} sw={2.8} />
      <circle cx={hd[0]} cy={hd[1]} r={10} fill={POS} />
      <line x1={900} x2={1720} y1={800} y2={800} stroke={W(0.3)} />
      {Array.from({ length: 13 }, (_, k) => <line key={k} x1={900 + k * (800 / 12)} x2={900 + k * (800 / 12)} y1={792} y2={808} stroke={W(0.5)} />)}
    </g>}
    {t > b[3] && <Big x={1150} y={300} s={`+${v}%`} size={150} c={POS} o={rp(t, b[3], 0.3)} />}
    <Pill x={1310} y={850} s="12 months" size={30} o={rp(t, b[5])} />
  </Svg>;
};

// ═════════ sum · three exits on one number line: death cross −0.77 · breakdown −0.34 · into strength +0.38 (revealed on the word, no counting).
//   b = [death, minus1, breaks, minus2, strength, stretched, plus]
export const Recap3: React.FC<{ t: number; b: [number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const Z = 1250, K = 560; const X = (v: number) => Z + v * K; const ys = [250, 470, 690];
  const vals = [SRC.deathCross.vsRandom, SRC.pooled.weakness.v, SRC.pooled.strength.v]; const cols = [NEG, NEG, POS];
  const ic = [rp(t, b[0] - 0.2), rp(t, b[2] - 0.2), rp(t, b[4] - 0.2)]; const nv = [b[1], b[3], b[6]];
  const brk = Array.from({ length: 31 }, (_, i) => { const u = i / 30; return [-90 + u * 180, -10 - Math.sin(u * 4) * 14 + (u > 0.6 ? (u - 0.6) * 160 : 0)] as P; });
  return <Svg>
    <line x1={Z} x2={Z} y1={150} y2={790} stroke={W(0.6)} strokeWidth={1.5} />
    {[-1, -0.5, 0.5].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={170} y2={780} stroke={W(0.1)} strokeDasharray="2 8" /><Lb x={X(v)} y={830} s={sgn(v, 1)} size={26} o={0.6} /></g>)}
    <Lb x={Z} y={830} s="0" size={26} o={0.8} />
    <text x={1560} y={540} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={200} fontWeight={300} opacity={rp(t, 0.1, 0.5) * (1 - rp(t, b[1] - 0.3, 0.3))}>?</text>
    {ys.map((y, i) => <circle key={i} cx={330} cy={y} r={88} fill="none" stroke={W(0.25)} strokeDasharray="2 7" />)}
    <g opacity={ic[0]}><CrossRing x={330} y={ys[0]} r={78} t={t} hit={b[0] + 0.4} /><Lb x={470} y={ys[0] + 10} s="death cross" size={30} c="#fff" a="start" /></g>
    <g opacity={ic[1]} transform={`translate(330,${ys[1]})`}><rect x={-95} y={-40} width={190} height={30} fill={W(0.06)} stroke={W(0.35)} strokeDasharray="3 5" />{dr(path(brk), ic[1], NEG, 3)}<Lb x={140} y={10} s="breakdown" size={30} c="#fff" a="start" /></g>
    <g opacity={ic[2]}><g transform={`translate(330,${ys[2] + 10}) scale(0.23) translate(-960,-520)`}><StretchArc t={t * 2} sell={b[5] * 2} back={rp(t, b[5], 0.6)} /></g><Lb x={470} y={ys[2] + 10} s="into strength" size={30} c="#fff" a="start" /></g>
    {vals.map((v, i) => { const e = rp(t, nv[i] - 0.05, 0.45, EIO); if (e <= 0) return null; const x = lerp(Z, X(v), e);
      return <g key={i}><line x1={Z} x2={x} y1={ys[i]} y2={ys[i]} stroke={cols[i]} strokeWidth={6} strokeLinecap="round" /><circle cx={x} cy={ys[i]} r={12} fill={cols[i]} />
        <Big x={X(v)} y={ys[i] - 34} s={sgn(v)} size={76} c={cols[i]} o={rp(t, nv[i], 0.25)} /></g>; })}
  </Svg>;
};

// ═════════ dollars · $10,000 as a ring of 100 ticks; +0.38% is a hair-thin mint sliver; a lens magnifies it and counts $38 (lands, holds).
//   b = [tenthousand, thirtyeight, whole]
export const Edge38: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 640, cy = 470, R = 260, lx = 1380, ly = 450, LR = 230; const a0 = -Math.PI / 2 + 0.55; const da = 2 * Math.PI * SRC.edge.dollars / SRC.edge.per;
  const sx = cx + Math.cos(a0) * R, sy = cy + Math.sin(a0) * R; const lens = rp(t, b[0] + 0.3, 0.7, EIO);
  const v = Math.round(count(t, b[0] + 0.6, Math.max(0.6, b[1] - b[0] - 0.4), SRC.edge.dollars)); const fill = c01(v / SRC.edge.dollars);
  return <Svg>
    <TickRing x={cx} y={cy} r={R} t={0} n={100} major={10} c={W(0.55)} e={rp(t, 0, 0.8)} spin={0} />
    <Big x={cx} y={cy + 26} s={`$${SRC.edge.per.toLocaleString("en-US")}`} size={90} c="#fff" o={rp(t, b[0] - 0.2)} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${sx},${sy} A${R},${R} 0 0 1 ${cx + Math.cos(a0 + da) * R},${cy + Math.sin(a0 + da) * R}`} fill="none" stroke={POS} strokeWidth={[22, 10, 4][k]} strokeOpacity={[0.1, 0.25, 1][k]} />)}
    <circle cx={sx} cy={sy} r={10} fill={POS} />
    <Pill x={cx} y={cy - R - 70} s={sgn(SRC.pooled.strength.v)} bg={POS} size={34} />
    {lens > 0 && <g opacity={lens}>
      <line x1={sx} y1={sy} x2={lx - LR * 0.7} y2={ly - LR * 0.7} stroke={W(0.3)} strokeDasharray="3 6" /><line x1={sx} y1={sy} x2={lx - LR * 0.7} y2={ly + LR * 0.7} stroke={W(0.3)} strokeDasharray="3 6" />
      <circle cx={lx} cy={ly} r={LR} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2} />
      <circle cx={lx} cy={ly} r={LR + 16} fill="none" stroke={W(0.2)} strokeDasharray="2 8" />
      {Array.from({ length: SRC.edge.dollars }, (_, k) => { const a = -Math.PI / 2 + (k / SRC.edge.dollars) * Math.PI * 2; const on = k < Math.round(fill * SRC.edge.dollars);
        return <line key={k} x1={lx + Math.cos(a) * (LR - 30)} y1={ly + Math.sin(a) * (LR - 30)} x2={lx + Math.cos(a) * (LR - 10)} y2={ly + Math.sin(a) * (LR - 10)} stroke={on ? POS : W(0.25)} strokeWidth={on ? 4 : 2} strokeLinecap="round" />; })}
      <Big x={lx} y={ly + 50} s={`$${v}`} size={150} c={POS} />
    </g>}
    <Pill x={lx} y={ly + LR + 80} s="the whole edge" bg={GOLD} size={34} o={rp(t, b[2])} />
  </Svg>;
};

// ═════════ thin · thin edges at scale: a lattice of tiny trades; Jane Street on its name; fractions of a cent; the lattice densifies.
//   b = [business, market, jane, fractions, scale]
export const ThinScale: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const lat = rp(t, b[1] - 0.2, 0.8); const dense = rp(t, b[4], 1.0, EIO); const sp = lerp(48, 24, dense); const r = lerp(3.4, 2.2, dense);
  const cols = Math.floor(1480 / sp), rows = Math.floor(560 / sp); const ox = 960 - (cols * sp) / 2, oy = 500 - (rows * sp) / 2;
  const dots: React.ReactNode[] = [];
  if (lat > 0) for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) { const x = ox + i * sp + (j % 2 ? sp / 2 : 0), y = oy + j * sp; const d = Math.hypot(x - 960, y - 500) / 900;
    const on = lat > d * 0.9; if (!on) continue; const ph = Math.sin(t * 3 + i * 0.7 + j * 1.3); dots.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={r} fill={ph > 0.85 ? POS : W(0.5)} />); }
  const ring = 1 - lat; const fr = rp(t, b[3] - 0.1, 0.5, EIO); const zx = 1500, zy = 580;
  return <><Svg>
    <g opacity={ring}><TickRing x={960} y={480} r={260} t={t * 3} n={100} major={10} c={W(0.5)} spin={6} />
      <path d={`M${960 + 260 * Math.cos(-1)},${480 + 260 * Math.sin(-1)} A260,260 0 0 1 ${960 + 260 * Math.cos(-1 + 0.024)},${480 + 260 * Math.sin(-1 + 0.024)}`} fill="none" stroke={POS} strokeWidth={8} />
      <Pill x={960} y={480} s="thin edge" bg={POS} size={32} o={rp(t, 0.2)} /></g>
    {dots}
    {fr > 0 && <g opacity={fr}>
      <circle cx={zx} cy={zy} r={150} fill="rgba(4,9,13,0.88)" stroke="#fff" strokeWidth={2} />
      {Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2 - Math.PI / 2; return <line key={k} x1={zx} y1={zy} x2={zx + Math.cos(a) * 110} y2={zy + Math.sin(a) * 110} stroke={W(0.35)} strokeWidth={1.5} />; })}
      <circle cx={zx} cy={zy} r={110} fill="none" stroke={GOLD} strokeWidth={2} />
      <path d={`M${zx},${zy} L${zx},${zy - 110} A110,110 0 0 1 ${zx + Math.sin(Math.PI / 5) * 110},${zy - Math.cos(Math.PI / 5) * 110} Z`} fill={POS} fillOpacity={0.5} stroke={POS} strokeWidth={2} />
      <Big x={zx} y={zy + 26} s="1¢" size={70} c="#fff" />
      <Pill x={zx} y={zy + 200} s="fractions of a cent" bg={GOLD} size={28} />
    </g>}
    <Pill x={960} y={830} s="market makers" size={30} o={lat * (1 - rp(t, b[4], 0.4))} />
    <Pill x={960} y={830} s="scale" bg={GOLD} size={32} o={rp(t, b[4], 0.4)} />
  </Svg><MaskLogo file="jane-street.svg" x={960} y={150} h={64} ar={104 / 41} o={rp(t, b[2], 0.5)} /></>;
};

// ═════════ rule / receipt · a sell that fires after the drop prints a receipt: the strip feeds out of a slot, prints the drop, "−0.77%".
//   b = [receipt(cue), fires, drop, exit, receipt(word)]
export const Receipt: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const R = rng(84); const ch = Array.from({ length: 51 }, (_, i) => { const u = i / 50; return [lerp(180, 860, u), 330 + (u < 0.45 ? Math.sin(u * 14) * 16 : (u - 0.45) * 620) + (R() - 0.5) * 10] as P; });
  const sell = ch[50]; const e = rp(t, 0.05, 1.0, EIO); const sd = rp(t, 0.8, 0.4);
  const px = 1340, py = 170, pw = 340; const feed = rp(t, b[0], Math.max(1, b[4] - b[0]), (x) => x); const L = 120 + feed * 560;
  const zz = Array.from({ length: 18 }, (_, k) => `${k ? "L" : "M"}${px + pw / 2 - (k / 17) * pw},${py + L + (k % 2 ? 12 : 0)}`).join(" ");
  const mini = ch.filter((_, i) => i % 2 === 0).map(([x, y]) => [px - 130 + ((x - 180) / 680) * 260, py + 150 + ((y - 300) / 360) * 110] as P);
  const row = (at: number) => rp(t, at, 0.35);
  return <Svg>
    <Gl d={path(ch)} c={NEG} sw={2.4} e={e} />
    {sd > 0 && <g transform={`translate(${sell[0]},${sell[1]})`} opacity={sd}>{[0, 1].map((k) => { const ph = (Math.max(0, t - 0.8) * 0.6 + k / 2) % 1; return <circle key={k} r={16 + ph * 70} fill="none" stroke={NEG} strokeOpacity={0.4 * (1 - ph)} />; })}<circle r={12} fill={NEG} /><Lb x={0} y={70} s="sell" size={30} c={NEG} /></g>}
    <Pill x={520} y={800} s="exit" size={34} o={rp(t, b[3] - 0.2)} />
    <XStrike t={t} at={b[3]} x={520} y={800} s={50} />
    <rect x={px - pw / 2 - 30} y={py - 40} width={pw + 60} height={50} rx={14} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2} opacity={rp(t, b[0] - 0.4)} />
    {feed > 0 && <g>
      <path d={`M${px - pw / 2},${py} L${px + pw / 2},${py} L${px + pw / 2},${py + L} ${zz.replace("M", "L")} Z`} fill="rgba(255,255,255,0.05)" stroke="#fff" strokeWidth={2} />
      {Array.from({ length: 3 }, (_, k) => <line key={k} x1={px - 130} x2={px + 130 - k * 50} y1={py + 50 + k * 22} y2={py + 50 + k * 22} stroke={W(0.4)} strokeWidth={2} opacity={row(b[0] + 0.2 + k * 0.15)} />)}
      <g opacity={row(b[1])}><Lb x={px - 130} y={py + 140} s="SELL" size={30} c={NEG} a="start" w={500} /><Lb x={px + 130} y={py + 140} s="1×" size={28} a="end" /></g>
      {row(b[2]) > 0 && <g transform={`translate(0,40)`}>{dr(path(mini), row(b[2]), NEG, 2.5)}</g>}
      {Array.from({ length: 4 }, (_, k) => <line key={k} x1={px - 130} x2={px + 130} y1={py + 360 + k * 26} y2={py + 360 + k * 26} stroke={W(0.25)} strokeDasharray="3 6" opacity={row(b[2] + 0.3 + k * 0.1)} />)}
      {t > b[4] - 0.1 && <Big x={px} y={py + 560} s={sgn(SRC.deathCross.vsRandom)} size={92} c={NEG} o={rp(t, b[4] - 0.1, 0.25)} />}
    </g>}
    <Pill x={px + pw / 2 + 110} y={py + L - 10} s="receipt" bg={GOLD} size={32} o={rp(t, b[4])} />
  </Svg>;
};

// ═════════ fine · the fine print: ruled micro-lines, a lens scans them and catches one (coral).  b = [caught]
export const FinePrint: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 560, x1 = 1360, y0 = 220, n = 22; const R = rng(85); const lens = rp(t, 0.3, 0.5); const stop = rp(t, b[0] - 0.4, 0.6, EIO);
  const lx = lerp(lerp(700, 1200, (Math.sin(t * 1.3) + 1) / 2), 980, stop), ly = lerp(lerp(300, 640, (Math.cos(t * 0.9) + 1) / 2), y0 + 13 * 24, stop);
  return <Svg>
    {Array.from({ length: n }, (_, k) => { const w = (0.55 + R() * 0.45) * (x1 - x0); const caught = k === 13 && stop > 0.5; return <line key={k} x1={x0} x2={x0 + w * rp(t, k * 0.03, 0.4)} y1={y0 + k * 24} y2={y0 + k * 24} stroke={caught ? NEG : W(0.35)} strokeWidth={caught ? 3 : 1.5} />; })}
    {lens > 0 && <g opacity={lens}>
      <circle cx={lx} cy={ly} r={110} fill="rgba(4,9,13,0.25)" stroke={stop > 0.5 ? NEG : "#fff"} strokeWidth={3} />
      <circle cx={lx} cy={ly} r={126} fill="none" stroke={W(0.25)} strokeDasharray="2 7" />
      <line x1={lx + 78} y1={ly + 78} x2={lx + 170} y2={ly + 170} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    </g>}
    <text x={1560} y={300} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={150} fontWeight={300} opacity={rp(t, b[0])}>*</text>
    <Pill x={960} y={830} s="fine print" size={32} o={rp(t, 0.4)} />
  </Svg>;
};

// ═════════ daily … nostop · the limits as seven ring icons, ticked (in scope) or struck (not tested).
//   b = [daily✓, us(appear), us✓, futures✗, intraday✗, crypto✗, entries(appear), entries✗, stop(appear), stop✗, other video, no stop]
export const Limits: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const r = 86;
  const I: { x: number; y: number; lab: string; ap: number; ok?: number; no?: number; g: (o: number) => React.ReactNode }[] = [
    { x: 360, y: 300, lab: "daily", ap: 0, ok: b[0], g: () => <g>{[-40, 0, 40].map((dx, k) => <g key={k}><line x1={dx} x2={dx} y1={-46 + k * 8} y2={40 - k * 6} stroke="#fff" strokeWidth={2} /><rect x={dx - 11} y={-28 + k * 10} width={22} height={40 - k * 6} fill={k === 1 ? NEG : POS} fillOpacity={0.6} stroke={k === 1 ? NEG : POS} strokeWidth={2} /></g>)}</g> },
    { x: 760, y: 300, lab: "US stocks", ap: b[1], ok: b[2], g: () => <g>{Array.from({ length: 5 }, (_, k) => <line key={k} x1={-50} x2={50} y1={-34 + k * 17} y2={-34 + k * 17} stroke={k % 2 ? W(0.5) : "#fff"} strokeWidth={2.5} />)}<rect x={-50} y={-42} width={42} height={34} fill="rgba(4,9,13,0.9)" stroke="#fff" strokeWidth={2} />{[0, 1, 2].map((k) => <circle key={k} cx={-40 + k * 11} cy={-25} r={2.5} fill="#fff" />)}</g> },
    { x: 1160, y: 300, lab: "futures", ap: b[3] - 0.3, no: b[3], g: () => <g><path d="M-55,25 C-25,-40 15,-40 55,-20" fill="none" stroke={GOLD} strokeWidth={3} /><line x1={40} x2={40} y1={-48} y2={42} stroke={W(0.6)} strokeDasharray="3 5" /><circle cx={40} cy={-24} r={6} fill={GOLD} /></g> },
    { x: 1560, y: 300, lab: "intraday", ap: b[4] - 0.3, no: b[4], g: (o) => <g>{Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return <line key={k} x1={Math.cos(a) * 44} y1={Math.sin(a) * 44} x2={Math.cos(a) * 54} y2={Math.sin(a) * 54} stroke="#fff" strokeWidth={2} />; })}<line x1={0} y1={0} x2={Math.sin(t * 2) * 36} y2={-Math.cos(t * 2) * 36} stroke={GOLD} strokeWidth={3} opacity={o} /><line x1={0} y1={0} x2={22} y2={10} stroke="#fff" strokeWidth={3} /></g> },
    { x: 560, y: 640, lab: "crypto", ap: b[5] - 0.3, no: b[5], g: () => <g><path d={Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2 - Math.PI / 2; return `${k ? "L" : "M"}${Math.cos(a) * 52},${Math.sin(a) * 52}`; }).join(" ") + " Z"} fill="none" stroke={GOLD} strokeWidth={3} /><text y={18} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={50} fontWeight={300}>₿</text></g> },
    { x: 960, y: 640, lab: "indicator entries", ap: b[6], no: b[7], g: () => <g><path d="M-55,30 C-20,30 -10,-30 50,-30" fill="none" stroke={POS} strokeWidth={3} /><path d="M38,-42 L52,-30 L38,-18" fill="none" stroke={POS} strokeWidth={3} /><circle cx={-55} cy={30} r={7} fill="#fff" /><line x1={-55} x2={55} y1={44} y2={44} stroke={W(0.4)} /></g> },
    { x: 1360, y: 640, lab: "% stop loss", ap: b[8], no: b[9], g: () => <g><path d="M-55,-30 L-25,-10 L-5,-24 L20,10 L50,30" fill="none" stroke="#fff" strokeWidth={2.5} /><line x1={-60} x2={60} y1={18} y2={18} stroke={NEG} strokeWidth={2.5} strokeDasharray="6 5" /><text x={-40} y={52} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={30}>%</text></g> },
  ];
  return <Svg>
    {I.map((c, i) => { const e = rp(t, c.ap, 0.45); if (e <= 0) return null; const ok = c.ok !== undefined ? rp(t, c.ok, 0.4) : 0; const no = c.no !== undefined && t >= c.no;
      return <g key={i} opacity={e}>
        <circle cx={c.x} cy={c.y} r={r} fill="rgba(4,9,13,0.5)" stroke={ok > 0 ? POS : no ? NEG : W(0.4)} strokeWidth={ok > 0 || no ? 2.5 : 1.5} />
        <circle cx={c.x} cy={c.y} r={r + 14} fill="none" stroke={W(0.15)} strokeDasharray="2 7" transform={`rotate(${t * 8} ${c.x} ${c.y})`} />
        <g transform={`translate(${c.x},${c.y})`} opacity={no ? 0.45 : 1}>{c.g(e)}</g>
        <Lb x={c.x} y={c.y + r + 52} s={c.lab} size={30} c="#fff" />
        <Check e={ok} x={c.x + r * 0.72} y={c.y - r * 0.72} />
        {c.no !== undefined && <XStrike t={t} at={c.no} x={c.x} y={c.y} s={58} sw={6} />}
      </g>; })}
    <Pill x={1660} y={540} s="other video" size={28} o={rp(t, b[10]) * (1 - rp(t, b[11] - 0.2, 0.3))} />
    <Pill x={1660} y={540} s="best stop: none" bg={POS} size={28} o={rp(t, b[11])} />
  </Svg>;
};

// ═════════ split · the two camps as golden-angle discs (36 strength rules mint / 53 weakness rules coral); asterisk "found after looking"; fresh data.
//   b = [split, found, fresh]
export const Disc: React.FC<{ x: number; y: number; n: number; col: string; e: number; s?: number; t: number }> = ({ x, y, n, col, e, s = 26, t }) =>
  <g>{Array.from({ length: Math.round(n * e) }, (_, i) => { const r = s * Math.sqrt(i + 0.5), a = i * GA + t * 0.05; return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r} r={7} fill={col} opacity={0.9} />; })}
    <circle cx={x} cy={y} r={s * Math.sqrt(n) + 26} fill="none" stroke={col} strokeOpacity={0.35 * e} strokeDasharray="2 8" /></g>;
export const SplitFresh: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const e1 = rp(t, 0.05, 0.9, (x) => x), e2 = rp(t, 0.3, 0.9, (x) => x); const sp = rp(t, b[0], 0.6, EIO); const ast = rp(t, b[1], 0.5); const fr = rp(t, b[2] - 0.2, 0.6, EIO);
  const lx = lerp(760, 600, sp), rx = lerp(1160, 1320, sp);
  return <Svg>
    <Disc x={lx} y={440} n={SRC.pooled.strength.rules} col={POS} e={e1} t={t} />
    <Disc x={rx} y={440} n={SRC.pooled.weakness.rules} col={NEG} e={e2} t={-t} />
    <Lb x={lx} y={720} s={`${SRC.pooled.strength.rules} rules`} size={30} c={POS} o={e1} /><Lb x={rx} y={720} s={`${SRC.pooled.weakness.rules} rules`} size={30} c={NEG} o={e2} />
    {sp > 0 && <line x1={960} x2={960} y1={lerp(440, 180, sp)} y2={lerp(440, 700, sp)} stroke="#fff" strokeWidth={2} strokeDasharray="4 8" />}
    {ast > 0 && <g transform={`translate(960,440) rotate(${t * 40}) scale(${ast})`}>{[0, 1, 2].map((k) => <line key={k} x1={0} y1={-60} x2={0} y2={60} stroke={GOLD} strokeWidth={8} strokeLinecap="round" transform={`rotate(${k * 60})`} />)}</g>}
    <Pill x={960} y={140} s="found after looking" bg={GOLD} size={32} o={ast} />
    {fr > 0 && <g opacity={fr}>{Array.from({ length: 21 }, (_, i) => <circle key={i} cx={560 + i * 40} cy={810} r={6} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={1.5} />)}
      <Pill x={960} y={860} s="fresh data" size={30} /></g>}
  </Svg>;
};

// ═════════ prom … p4 · under each promise a small proof strip: p1 sell ticks permuted to random dates; p2 five dots land on 0; p3 the stretch arc; p4 a click ring.
//   b = [p1 move, p1 random, p2 zero, p3 strength, p4 plug]; xs = promise centres.
export const PromiseStrips: React.FC<{ t: number; b: [number, number, number, number, number]; win: [number, number, number, number] }> = ({ t, b, win }) => {
  const xs = [330, 750, 1170, 1590], y = 800; const vis = (i: number) => rp(t, win[i] - 0.1, 0.4) * (i < 3 ? 1 - rp(t, win[i + 1] - 0.3, 0.3) : 1);
  const perm = [5, 0, 7, 2, 8, 3, 1, 6, 4]; const mv = rp(t, b[1], 0.8, EIO);
  return <Svg>
    {vis(0) > 0 && <g opacity={vis(0)}><line x1={xs[0] - 170} x2={xs[0] + 170} y1={y} y2={y} stroke={W(0.4)} />
      {perm.map((p, k) => { const xa = xs[0] - 160 + k * 40, xb = xs[0] - 170 + [0.04, 0.11, 0.17, 0.42, 0.5, 0.55, 0.81, 0.9, 0.97][p] * 340; const x = lerp(xa, xb, mv); return <line key={k} x1={x} x2={x} y1={y - 30} y2={y} stroke={mv > 0.5 ? GOLD : NEG} strokeWidth={3} opacity={rp(t, b[0] + k * 0.05, 0.2)} />; })}</g>}
    {vis(1) > 0 && <g opacity={vis(1)}><line x1={xs[1] - 150} x2={xs[1] + 150} y1={y} y2={y} stroke={GOLD} strokeWidth={2} />
      {[-0.01, 0.02, 0.09, 0.53, 0.78].map((v, k) => { const land = rp(t, b[2] - 0.5 + k * 0.08, 0.5, EIO); return <circle key={k} cx={xs[1] - 120 + k * 60} cy={lerp(y - 30 - v * 60, y, land)} r={8} fill={TEALC} />; })}
      <Lb x={xs[1] + 190} y={y + 10} s="0" size={30} c={GOLD} a="start" /></g>}
    {vis(2) > 0 && <g opacity={vis(2)} transform={`translate(${xs[2]},${y - 20}) scale(0.32) translate(-960,-520)`}><StretchArc t={t} sell={b[3]} back={rp(t, b[3] + 0.3, 0.6)} /></g>}
    {vis(3) > 0 && <g opacity={vis(3)}>{[0, 1, 2].map((k) => { const ph = (Math.max(0, t - b[4]) * 0.7 + k / 3) % 1; return <circle key={k} cx={xs[3]} cy={y - 10} r={14 + ph * 60} fill="none" stroke={C.peach} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} />; })}<circle cx={xs[3]} cy={y - 10} r={10} fill={C.peach} /></g>}
  </Svg>;
};
const TEALC = "#7FD1D9";
