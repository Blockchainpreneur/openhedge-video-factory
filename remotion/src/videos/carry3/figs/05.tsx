// carry3 · 05_greedy — new native figures (1920×1080). The villain = the coral price tag ("%") riding the greedy line.
// Every printed value is SRC / RIDDLE / narration / pure math; illustrative shapes carry no numbers except exact SRC values at their exact points.
// Collected (+23.2 hit) · StartFlash (the Riddle's left side, 23.2 only) · FeeLedger (guess slot → −34.6 slam, daily switching)
// HedgeGap (−3.7) · NetFall (−15.3 falls) · Y2025 (−48.7) · Burn (23 in, 38 out: a startup burn chart) · IdeaOrGreed (balance) · StripTag (tag peeled off the Riddle).
import React from "react";
import { Easing } from "remotion";
import { C, display, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, EIO, TEAL } from "../../gpt2/hooks";
import { Svg, W, Lb, Big, Pill, dr, poly, Burst, Twin } from "../../carry2/figs/08";
import { Riddle } from "../story";
import { SRC, RIDDLE } from "../data";

type F = React.FC<{ t: number; b: number[] }>;
const BK = Easing.bezier(0.34, 1.56, 0.64, 1);
const m = (v: number) => `−${Math.abs(v).toFixed(1)}`;

/** THE VILLAIN: a coral luggage tag with "%" hanging from (x, y) by a string. Height ≈ 214·s. */
export const PriceTagG: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number }> = ({ x, y, s = 1, rot = 0, o = 1 }) => o <= 0 ? null :
  <g opacity={o} transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <circle r={7} fill="#fff" />
    <path d="M0,0 C-16,18 14,34 0,56" fill="none" stroke="#fff" strokeWidth={3} />
    <path d="M0,48 L48,86 L48,214 L-48,214 L-48,86 Z" fill={NEG} fillOpacity={0.95} stroke="#fff" strokeOpacity={0.55} strokeWidth={2} strokeLinejoin="round" />
    <circle cx={0} cy={86} r={10} fill="#04090D" />
    <text x={0} y={184} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontSize={68} fontWeight={600}>%</text>
  </g>;

/** RGB-split glitch copy of a big number (deterministic in t). amp 0..1. */
const GlitchBig: React.FC<{ t: number; x: number; y: number; s: string; size: number; c: string; amp: number; a?: "start" | "middle" | "end" }> = ({ t, x, y, s, size, c, amp, a = "middle" }) => {
  const q = rng(Math.floor(t * 24) * 977 + 13); q(); const on = amp > 0.02 && q() < 0.7; const dx = on ? (q() - 0.5) * 40 * amp : 0; const dy = on ? (q() - 0.5) * 10 * amp : 0;
  return <g>
    {on && <Big x={x + dx - 10 * amp} y={y + dy} s={s} size={size} c={TEAL} a={a} o={0.55 * amp} />}
    {on && <Big x={x + dx + 12 * amp} y={y - dy} s={s} size={size} c="#fff" a={a} o={0.45 * amp} />}
    <Big x={x + dx * 0.4} y={y} s={s} size={size} c={c} a={a} />
    {on && <rect x={x - size * 1.6} y={y - size * (0.3 + q() * 0.5)} width={size * 3.2} height={4 + q() * 10} fill={c} opacity={0.5 * amp} />}
  </g>;
};

// ───────── collected · funding spikes swept and integrated into one coral column: +23.2 %/yr (strong hit; lands on "twenty-three").  b = [twenty-three]
const SPK = (() => { const q = rng(232); return Array.from({ length: 120 }, () => 16 + Math.pow(q(), 4) * 280 + q() * 24); })();
export const Collected: F = ({ t, b }) => {
  const x0 = 200, x1 = 1220, base = 780; const land = b[0] + 0.3; const g = rp(t, 0.05, land - 0.05, EIO); const sweep = g;
  const gx = 1530, k = 16, H = SRC.gFunding * k; const v = t >= land ? SRC.gFunding : SRC.gFunding * g; const done = t >= land;
  const tag = rp(t, land + 0.35, 0.6, BK); const sx = lerp(x0, x1, sweep);
  return <Svg>
    <line x1={x0} x2={x1} y1={base} y2={base} stroke={W(0.4)} />
    {SPK.map((h, i) => { const x = lerp(x0, x1, i / 119); const on = i / 119 <= sweep; return <rect key={i} x={x - 3} y={base - h} width={6} height={h} rx={2} fill={on ? NEG : W(0.16)} opacity={on ? 0.85 : 1} />; })}
    {sweep < 0.999 && <line x1={sx} x2={sx} y1={base - 330} y2={base + 16} stroke="#fff" strokeWidth={2} opacity={0.8} />}
    <Lb x={(x0 + x1) / 2} y={base + 60} s="∫ funding dt" size={34} c="#fff" o={rp(t, 0.3)} />
    <line x1={gx - 90} x2={gx + 90} y1={base} y2={base} stroke={W(0.5)} />
    <rect x={gx - 60} y={base - H * g} width={120} height={H * g + 0.01} rx={8} fill={NEG} opacity={0.9} />
    <Big x={gx} y={base - H * g - 60} s={`+${v.toFixed(1)}%`} size={done ? 120 : 110} c={NEG} />
    <Pill x={gx} y={base + 56} s="rent / yr" bg={NEG} size={30} o={rp(t, 0.2)} />
    <Burst t={t} at={0} x={gx} y={base} r0={30} r1={420} c={NEG} d={0.8} />
    <Burst t={t} at={land} x={gx} y={base - H} r0={40} r1={260} c="#fff" d={0.7} />
    <Burst t={t} at={land + 0.12} x={gx} y={base - H} r0={40} r1={200} c={NEG} d={0.7} />
    <PriceTagG x={gx + 60} y={base - H + 16} s={0.55} rot={-16 + 7 * Math.sin(t * 2.6)} o={tag} />
    <Twin t={t} x={sx} y={base - 370} r={34} o={rp(t, 0.1) * (1 - rp(t, land, 0.4))} amp={0.5} />
  </Svg>;
};

// ── the Riddle's greedy sparkline (same formula and placement as story.tsx) so the tag can ride its peak
const GREEDY = Array.from({ length: 90 }, (_, i) => { const u = i / 89; return 0.55 + 0.25 * Math.sin(u * 9) * (1 - u) + 0.22 * Math.exp(-(((u - 0.18) / 0.06) ** 2)) - 0.95 * u * u + 0.05 * Math.sin(u * 47); });
const BORING = Array.from({ length: 90 }, (_, i) => { const u = i / 89; return 0.1 + 0.62 * (1 - Math.exp(-u * 2.6)) + 0.012 * Math.sin(u * 40); });
const sparkPts = (v: number[], x0: number, x1: number) => v.map((y, i) => [lerp(x0, x1, i / (v.length - 1)), lerp(380, 200, y)] as const);
const GPTS = sparkPts(GREEDY, 170, 690); const PEAK = GPTS.reduce((a, p) => (p[1] < a[1] ? p : a), GPTS[0]);

// ───────── start · "that's the number from the start": the Riddle's left side flashes back (23.2 only); a rewind ring circles it.
export const StartFlash: F = ({ t }) => {
  const e = rp(t, 0, 0.35); const fl = c01(1 - t / 0.5); const rw = rp(t, 0.15, 1.0, EIO); const tag = rp(t, 0.4, 0.5, BK);
  const n = Math.max(2, Math.round(GPTS.length * rp(t, 0, 0.6, EIO)));
  return <Svg>
    <defs><filter id="k5-g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={9} result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
    {fl > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={0.18 * fl} />}
    <path d={poly(GPTS.slice(0, n))} fill="none" stroke={NEG} strokeWidth={5} strokeLinejoin="round" filter="url(#k5-g)" />
    <g opacity={e}>
      <text x={430} y={520} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={112} fontWeight={300} letterSpacing="-0.02em">{`${RIDDLE.gIn.toFixed(1)}%`}</text>
      <Lb x={430} y={572} s="rent collected / yr" size={26} c={W(0.6)} />
    </g>
    {/* rewind ring around the number */}
    <circle cx={430} cy={485} r={250} fill="none" stroke={W(0.15)} strokeWidth={2} strokeDasharray="3 9" opacity={e} />
    {rw > 0 && <circle cx={430} cy={485} r={250} fill="none" stroke={C.peach} strokeWidth={4} pathLength={1} strokeDasharray={`${rw} 1`} transform="rotate(0 430 485) scale(1,-1) translate(0,-970)" />}
    {rw > 0 && (() => { const a = -rw * Math.PI * 2 * 0.998; const x = 430 + 250 * Math.cos(a), y = 485 + 250 * Math.sin(a); return <path d={`M${x - 16},${y - 10} L${x},${y + 8} L${x + 16},${y - 10}`} fill="none" stroke={C.peach} strokeWidth={4} transform={`rotate(${(a * 180) / Math.PI} ${x} ${y})`} />; })()}
    {/* the right side stays a ghost: only the "?" */}
    <text x={960} y={640} textAnchor="middle" fill="none" stroke={C.peach} strokeOpacity={0.3 * e} strokeWidth={5} fontFamily={display} fontWeight={300} fontSize={500}>?</text>
    <path d={poly(sparkPts(BORING, 1230, 1750))} fill="none" stroke={POS} strokeWidth={4} opacity={0.14 * e} />
    <PriceTagG x={PEAK[0]} y={PEAK[1]} s={0.5} rot={168 + 6 * Math.sin(t * 2.4)} o={tag} />
  </Svg>;
};

// ───────── predict → fees · the ledger: rent column, then a "?" slot (guess the fees); on {fees} the fee column slams down −34.6
//            (glitch), and on "switching" a ring of ten coins re-ranks every day, each swap a fee chip.  b = [fees, land, switching]
export const FeeLedger: F = ({ t, b }) => {
  const z = 590, k = 9; const xr = 600, xf = 880, bw = 150; const topR = z - SRC.gFunding * k;
  const e = rp(t, 0, 0.5, EIO); const fe = rp(t, b[0], 0.45, BK); const feeH = -SRC.gFees * k * fe; const landed = t >= b[1];
  const cnt = landed ? -SRC.gFees : -SRC.gFees * rp(t, b[0], Math.max(0.2, b[1] - b[0]), EIO);
  const gl = t >= b[0] ? c01(1 - (t - b[0]) / 0.9) : 0; const gl2 = landed ? c01(1 - (t - b[1]) / 0.5) : 0; const amp = Math.max(gl, gl2);
  const shake = amp > 0 ? (rng(Math.floor(t * 30) + 7)() - 0.5) * 18 * amp : 0;
  const slot = 1 - rp(t, b[0] - 0.1, 0.25); const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  const ring = rp(t, b[2] - 0.2, 0.5, EIO); const rx = 1460, ry = 450, RR = 170;
  const day = t > b[2] ? Math.floor((t - b[2]) * 2.4) : -1; const ph = t > b[2] ? ((t - b[2]) * 2.4) % 1 : 0;
  const fBot = topR + feeH;
  return <Svg>
    <line x1={420} x2={1080} y1={z} y2={z} stroke={W(0.55)} strokeWidth={2} /><Lb x={400} y={z + 10} s="0" a="end" size={30} c="#fff" o={e} />
    <Lb x={1080} y={z - 16} s="% / yr" size={24} c={C.text2} a="end" o={e} />
    {/* rent column */}
    <rect x={xr - bw / 2} y={topR} width={bw} height={z - topR} rx={8} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={3} opacity={e} />
    <Big x={xr} y={topR - 30} s={`+${SRC.gFunding}`} size={76} c="#fff" o={e} />
    <Pill x={xr} y={z + 46} s="rent" bg={NEG} size={28} o={e} />
    <line x1={xr + bw / 2} x2={xf - bw / 2} y1={topR} y2={topR} stroke={W(0.4)} strokeDasharray="4 6" opacity={e} />
    {/* the guess slot */}
    {slot > 0 && <g opacity={slot * e}>
      <rect x={xf - bw / 2} y={topR} width={bw} height={170 + 70 * pulse} rx={8} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="10 9" />
      <Big x={xf} y={topR + 150} s="?" size={150} c={C.peach} />
      <Pill x={xf} y={z + 46} s="fees" size={28} />
    </g>}
    {/* the fee column slams down */}
    {fe > 0 && <g transform={`translate(${shake},0)`}>
      {amp > 0.05 && <rect x={xf - bw / 2 - 14 * amp} y={topR} width={bw} height={Math.max(0, feeH)} rx={8} fill={TEAL} opacity={0.35 * amp} />}
      <rect x={xf - bw / 2} y={topR} width={bw} height={Math.max(0.01, feeH)} rx={8} fill={NEG} opacity={0.95} />
      {Array.from({ length: Math.floor(Math.max(0, feeH) / 18) }, (_, j) => <line key={j} x1={xf - bw / 2} x2={xf + bw / 2} y1={topR + 9 + j * 18} y2={topR + 9 + j * 18} stroke="#04090D" strokeOpacity={0.22} />)}
      <GlitchBig t={t} x={xf + 110} y={fBot + 40} s={m(cnt)} size={120} c={NEG} amp={amp} a="start" />
      <Pill x={xf} y={fBot + 52} s="fees" bg={NEG} size={28} />
    </g>}
    <Burst t={t} at={b[0] + 0.3} x={xf} y={fBot} r0={40} r1={300} c={NEG} d={0.7} />
    {/* daily switching: ten coins re-ranked every day; each swap drops a fee chip into the column */}
    {ring > 0 && <g opacity={ring}>
      <circle cx={rx} cy={ry} r={RR} fill="none" stroke={W(0.2)} strokeDasharray="3 8" />
      {Array.from({ length: 10 }, (_, j) => { const a = (j / 10) * Math.PI * 2 - Math.PI / 2; const swap = day >= 0 && (j * 7 + day * 3) % 10 < 3; const r = RR;
        return <circle key={j} cx={rx + Math.cos(a) * r} cy={ry + Math.sin(a) * r + (swap ? (1 - c01(ph * 3)) * 46 : 0)} r={22} fill={NEG} fillOpacity={swap ? c01(ph * 3) : 0.9} stroke={NEG} strokeWidth={2} />; })}
      {Array.from({ length: 16 }, (_, j) => { const ts = b[2] + 0.1 + j * 0.2; const u = c01((t - ts) / 0.6); if (u <= 0 || u >= 1) return null; const a = ((j * 3) % 10 / 10) * Math.PI * 2 - Math.PI / 2;
        const sx0 = rx + Math.cos(a) * RR, sy0 = ry + Math.sin(a) * RR; const tx = xf + bw / 2 - 10, ty = topR + 60 + (j % 5) * 50;
        return <circle key={j} cx={lerp(sx0, tx, u)} cy={lerp(sy0, ty, u) - Math.sin(u * Math.PI) * 120} r={8} fill={NEG} stroke="#fff" strokeWidth={1.5} />; })}
      <Twin t={t} x={rx} y={ry} r={44} amp={0.6} />
      <Pill x={rx} y={ry + RR + 70} s="every day" bg={NEG} size={30} />
    </g>}
  </Svg>;
};

// ───────── hedge · spot vs perp leave the diagonal on those coins; the residual leaks −3.7.  b = [hold, four]
const HP = (() => { const q = rng(37); return Array.from({ length: 160 }, () => { const z = (q() + q() + q() - 1.5) * 1.3; const e = (q() + q() + q() - 1.5) * 1.6; return [z, e] as const; }); })();
export const HedgeGap: F = ({ t, b }) => {
  const cx = 820, cy = 490, S = 260; const sig = rp(t, b[0] - 0.3, 1.0, EIO) * 0.45; const ap = rp(t, 0.1, 0.8); const lab = rp(t, b[1] - 0.1, 0.3);
  return <Svg>
    <line x1={cx - 360} x2={cx + 360} y1={cy} y2={cy} stroke={W(0.25)} /><line x1={cx} x2={cx} y1={cy - 360} y2={cy + 360} stroke={W(0.25)} />
    <line x1={cx - 340} x2={cx + 340} y1={cy + 340} y2={cy - 340} stroke="#fff" strokeWidth={2.5} strokeDasharray="6 8" opacity={ap} />
    <Lb x={cx + 330} y={cy + 50} s="spot" size={30} c={POS} a="end" o={ap} /><Lb x={cx - 20} y={cy - 330} s="perp" size={30} c={NEG} a="end" o={ap} />
    <ellipse cx={cx} cy={cy} rx={S * 1.6} ry={Math.max(4, S * sig * 1.9)} fill={NEG} fillOpacity={0.08} stroke={NEG} strokeOpacity={0.6} strokeWidth={2} transform={`rotate(-45 ${cx} ${cy})`} opacity={c01(sig * 4)} />
    {HP.map(([z, e], k) => { const y = z + e * sig; const px = cx + (z * S) / 1.6 * 0.9, py = cy - (y * S) / 1.6 * 0.9; const out = Math.abs(e * sig) > 0.35;
      return <circle key={k} cx={px} cy={py} r={6} fill={out ? NEG : "#fff"} opacity={rp(t, k * 0.006, 0.3) * 0.85} />; })}
    <Big x={1580} y={540} s={m(SRC.gHedge)} size={150} c={NEG} o={lab} />
    <Pill x={1580} y={620} s="hedge gap / yr" bg={NEG} size={30} o={rp(t, b[0])} />
    <Burst t={t} at={b[1] - 0.1} x={1580} y={500} r0={60} r1={260} c={NEG} />
  </Svg>;
};

// ───────── net · the three columns as ghosts; the net block FALLS through the zero line to −15.3 (strong hit).  b = [fifteen]
export const NetFall: F = ({ t, b }) => {
  const z = 430, k = 9; const ghosts = [[SRC.gFunding, "rent"], [SRC.gFees, "fees"], [SRC.gHedge, "hedge"]] as const; const gx = [300, 470, 640];
  const e = rp(t, 0, 0.4); const drop = rp(t, 0.05, 0.5, Easing.in(Easing.quad)); const imp = 0.55; const bounce = t > imp ? Math.exp(-(t - imp) * 7) * Math.sin((t - imp) * 26) * 18 : 0;
  const nx = 1000, nw = 230, nh = -SRC.gNet * k; const yOff = lerp(-760, 0, drop) + bounce; const crack = rp(t, imp, 0.5);
  const lab = rp(t, b[0] - 0.15, 0.3, BK);
  return <Svg>
    <line x1={220} x2={1240} y1={z} y2={z} stroke={W(0.55)} strokeWidth={2} /><Lb x={200} y={z + 10} s="0" a="end" size={30} c="#fff" />
    {ghosts.map(([v, s], i) => { const h = Math.abs(v) * k; const up = v > 0; return <g key={s} opacity={e * 0.6}>
      <rect x={gx[i] - 50} y={up ? z - h : z} width={100} height={h} rx={6} fill={NEG} fillOpacity={up ? 0.25 : 0.8} stroke={NEG} strokeWidth={2} />
      <Lb x={gx[i]} y={up ? z - h - 16 : z + h + 36} s={up ? `+${v}` : m(v)} size={30} c="#fff" />
      <Lb x={gx[i]} y={up ? z + 36 : z - 16} s={s} size={24} c={C.text2} /></g>; })}
    {crack > 0 && [-1, 1].map((sd) => <g key={sd} opacity={1 - 0.5 * crack}>{dr(`M${nx + sd * nw / 2},${z} l${sd * 40},-14 l${sd * 30},18 l${sd * 46},-10 l${sd * 30},12`, crack, NEG, 3)}</g>)}
    <g transform={`translate(0,${yOff})`}>
      <rect x={nx - nw / 2} y={z} width={nw} height={nh} rx={8} fill={NEG} />
      {Array.from({ length: 6 }, (_, j) => <line key={j} x1={nx - nw / 2} x2={nx + nw / 2} y1={z + 12 + j * 22} y2={z + 12 + j * 22} stroke="#04090D" strokeOpacity={0.25} />)}
      <Twin t={t} x={nx} y={z - 52} r={44} amp={1.2} />
      {drop < 1 && <g opacity={0.5}>{[-60, 0, 60].map((dx) => <line key={dx} x1={nx + dx} x2={nx + dx} y1={z - 260} y2={z - 110} stroke={W(0.5)} strokeWidth={3} />)}</g>}
    </g>
    <Burst t={t} at={imp} x={nx} y={z} r0={60} r1={460} c={NEG} d={0.8} />
    <Burst t={t} at={imp + 0.1} x={nx} y={z} r0={40} r1={300} c="#fff" d={0.6} />
    <Pill x={nx} y={z + nh + 50} s="net" bg={NEG} size={30} o={rp(t, imp)} />
    <g opacity={lab} transform={`translate(1540,${z + 90}) scale(${lerp(1.4, 1, lab)})`}>
      <Big x={0} y={0} s={`${m(SRC.gNet)}%`} size={150} c={NEG} />
      <Lb x={0} y={66} s="per year" size={32} c="#fff" />
    </g>
  </Svg>;
};

// ───────── y25 · 2025 alone: a coral path through the twelve months, ending exactly at −48.7 % (only that end value is labelled).  b = [forty-eight]
const P25 = (() => { const q = rng(2025); const n = 120; const out: number[] = []; let w = 0;
  for (let i = 0; i < n; i++) { const u = i / (n - 1); w = w * 0.9 + (q() - 0.5) * 3.2; out.push(Math.max(SRC.g2025 + 3, Math.min(4, SRC.g2025 * Math.pow(u, 0.85) + w * Math.sin(Math.PI * u) * 1.4))); }
  out[n - 1] = SRC.g2025; out[0] = 0; return out; })();
export const Y2025: F = ({ t, b }) => {
  const x0 = 300, x1 = 1500, y0 = 300, k = 9; const X = (i: number) => lerp(x0, x1, i / (P25.length - 1)); const Y = (v: number) => y0 - v * k;
  const land = b[0] + 0.3; const d = rp(t, 0.1, land - 0.1, EIO); const n = Math.max(2, Math.round(P25.length * d)); const pts = P25.slice(0, n).map((v, i) => [X(i), Y(v)] as const); const tip = pts[pts.length - 1];
  const lab = rp(t, land, 0.35, BK); const M = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  return <Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.55)} strokeWidth={2} /><Lb x={x0 - 18} y={y0 + 10} s="0%" a="end" size={28} c="#fff" />
    {M.map((s, i) => { const x = lerp(x0, x1, (i + 0.5) / 12); return <g key={i}><line x1={lerp(x0, x1, i / 12)} x2={lerp(x0, x1, i / 12)} y1={y0 - 8} y2={Y(SRC.g2025) + 30} stroke={W(0.07)} /><Lb x={x} y={Y(SRC.g2025) + 80} s={s} size={26} c={W(0.6)} /></g>; })}
    <path d={`${poly(pts)} L${tip[0]},${y0} L${x0},${y0} Z`} fill={NEG} fillOpacity={0.12} />
    <path d={smoothPath(pts)} fill="none" stroke={NEG} strokeWidth={4.5} strokeLinejoin="round" />
    <Twin t={t} x={tip[0]} y={tip[1] - 50} r={34} amp={0.8 + d} />
    <Pill x={x0 + 90} y={y0 - 70} s="2025" bg={NEG} size={34} o={rp(t, 0.1)} />
    {lab > 0 && <g>
      <line x1={x0} x2={x1} y1={Y(SRC.g2025)} y2={Y(SRC.g2025)} stroke={NEG} strokeDasharray="6 8" opacity={0.6 * lab} />
      <circle cx={X(P25.length - 1)} cy={Y(SRC.g2025)} r={11} fill="#fff" opacity={lab} />
      <g opacity={lab} transform={`translate(1700,${Y(-24)}) scale(${lerp(1.3, 1, lab)})`}><Big x={0} y={0} s={`${m(SRC.g2025)}%`} size={150} c={NEG} a="end" /></g>
    </g>}
    <Burst t={t} at={land} x={X(P25.length - 1)} y={Y(SRC.g2025)} r0={30} r1={220} c={NEG} />
  </Svg>;
};

// ───────── startup · "Twenty-three in, thirty-eight out. I've run startups like that." A burn chart: in 23.2 vs out 38.3 (= 34.6 + 3.7);
//            then the pitch-deck hockey stick ("plan") vs the cash line that actually falls; the little rocket tips over.  b = [thirty-eight, startups]
export const Burn: F = ({ t, b }) => {
  const base = 780, k = 11; const xi = 430, xo = 700, bw = 170; const ein = rp(t, 0, 0.5, EIO); const eo1 = rp(t, b[0] - 0.1, 0.45, EIO), eo2 = rp(t, b[0] + 0.3, 0.3, EIO);
  const hF = -RIDDLE.gFees * k * eo1, hH = -RIDDLE.gHedge * k * eo2; const outLand = b[0] + 0.6; const outTop = base - hF - hH;
  const cx0 = 1080, cx1 = 1760, cy0 = 780, cy1 = 300; const ch = rp(t, b[0] + 0.8, 1.6, EIO); const pl = rp(t, b[1] - 0.3, 0.8, EIO); const tip = rp(t, b[1] + 0.6, 0.5, BK);
  const plan = Array.from({ length: 50 }, (_, i) => { const u = i / 49; return [lerp(cx0 + 20, cx1 - 40, u), lerp(cy0 - 180, cy1 + 10, Math.pow(u, 3.2))] as const; });
  const cash = Array.from({ length: 50 }, (_, i) => { const u = i / 49; return [lerp(cx0 + 20, cx1 - 40, u), cy0 - 180 + Math.pow(u, 1.3) * 170 + Math.sin(u * 19) * 8 * (1 - u)] as const; });
  const pe = plan[49], ce = cash[Math.max(1, Math.round(49 * ch))];
  return <Svg>
    <line x1={300} x2={860} y1={base} y2={base} stroke={W(0.55)} strokeWidth={2} />
    <rect x={xi - bw / 2} y={base - RIDDLE.gIn * k * ein} width={bw} height={RIDDLE.gIn * k * ein + 0.01} rx={8} fill={C.peach} fillOpacity={0.85} />
    <Big x={xi} y={base - RIDDLE.gIn * k - 30} s={`${RIDDLE.gIn}`} size={92} c={C.peach} o={rp(t, 0.15, 0.3)} />
    <Pill x={xi} y={base + 46} s="in" bg={C.peach} size={30} o={ein} />
    {eo1 > 0 && <g>
      <rect x={xo - bw / 2} y={base - hF} width={bw} height={hF} rx={6} fill={NEG} />
      {eo2 > 0 && <rect x={xo - bw / 2} y={base - hF - hH} width={bw} height={hH} rx={4} fill={NEG} fillOpacity={0.55} stroke={NEG} strokeWidth={2} />}
      <Lb x={xo + bw / 2 + 14} y={base - hF / 2 + 10} s={`${-RIDDLE.gFees}`} size={30} c="#fff" a="start" o={eo1} />
      <Lb x={xo + bw / 2 + 14} y={base - hF - hH / 2 + 10} s={`${-RIDDLE.gHedge}`} size={30} c="#fff" a="start" o={eo2} />
      <Big x={xo} y={outTop - 30} s={RIDDLE.gOut.toFixed(1)} size={104} c={NEG} o={rp(t, outLand - 0.2, 0.3)} />
      <Pill x={xo} y={base + 46} s="out" bg={NEG} size={30} />
    </g>}
    <Burst t={t} at={outLand} x={xo} y={outTop} r0={40} r1={240} c={NEG} />
    {/* the startup chart */}
    <g opacity={rp(t, b[0] + 0.6, 0.5)}>
      <line x1={cx0} x2={cx1} y1={cy0} y2={cy0} stroke={W(0.5)} strokeWidth={2} /><line x1={cx0} x2={cx0} y1={cy0} y2={cy1 - 20} stroke={W(0.5)} strokeWidth={2} />
      <Lb x={cx1} y={cy0 + 40} s="months" size={24} c={C.text2} a="end" />
      {dr(poly(cash.slice(0, Math.max(2, Math.round(50 * ch)))), 1, NEG, 5)}
      <Pill x={ce[0] - 10} y={ce[1] + 50} s="cash" bg={NEG} size={26} o={ch} />
    </g>
    {pl > 0 && <g>
      {dr(smoothPath(plan), pl, C.peach, 4, { strokeDasharray: undefined })}
      <path d={smoothPath(plan)} fill="none" stroke="#04090D" strokeWidth={5} strokeDasharray="10 12" opacity={pl > 0.99 ? 0.7 : 0} />
      <Pill x={cx0 + 170} y={cy1 + 40} s="plan" bg={C.peach} size={26} o={pl} />
      {/* the little rocket at the top of the plan tips over */}
      <g opacity={pl} transform={`translate(${pe[0]},${pe[1] - 30}) rotate(${lerp(-35, 150, tip)}) translate(0,${-40 * Math.sin(tip * Math.PI)})`}>
        <path d="M0,-42 C16,-24 16,10 12,22 L-12,22 C-16,10 -16,-24 0,-42 Z" fill="#fff" />
        <path d="M-12,8 L-24,30 L-10,22 Z M12,8 L24,30 L10,22 Z" fill={C.peach} />
        <circle cx={0} cy={-12} r={6} fill="#04090D" />
        {tip < 0.2 && <path d={`M-7,24 L0,${44 + 10 * Math.sin(t * 30)} L7,24 Z`} fill={C.peach} />}
      </g>
    </g>}
  </Svg>;
};

// ───────── idea · "was the idea wrong, or just the greed?": a balance beam — the machine (+1 / −1, Δ = 0) vs the price tag; it won't settle.  b = [wrong, greed]
export const IdeaOrGreed: F = ({ t, b }) => {
  const fx = 960, fy = 560, L = 440; const e = rp(t, 0, 0.6, EIO); const th = (7 * Math.sin(t * 2.2) * (1 - 0.3 * rp(t, b[1], 0.5))) * Math.PI / 180;
  const lx = fx - Math.cos(th) * L, ly = fy - Math.sin(th) * L, rx = fx + Math.cos(th) * L, ry = fy + Math.sin(th) * L;
  const hl = rp(t, b[0] - 0.1, 0.4), hr = rp(t, b[1] - 0.1, 0.4); const pan = 170;
  const Pan: React.FC<{ x: number; y: number; on: number; col: string; children: React.ReactNode }> = ({ x, y, on, col, children }) => <g>
    <line x1={x} y1={y} x2={x - 110} y2={y + pan} stroke={W(0.5)} strokeWidth={2} /><line x1={x} y1={y} x2={x + 110} y2={y + pan} stroke={W(0.5)} strokeWidth={2} />
    <path d={`M${x - 130},${y + pan} Q${x},${y + pan + 60} ${x + 130},${y + pan}`} fill={on > 0 ? col : "none"} fillOpacity={0.18 * on} stroke={on > 0 ? col : "#fff"} strokeWidth={3} />
    {on > 0 && <circle cx={x} cy={y + pan - 40} r={150 + 40 * Math.sin(t * 5)} fill="none" stroke={col} strokeOpacity={0.35 * on} strokeWidth={2} />}
    {children}
  </g>;
  return <Svg>
    <g opacity={e}>
      <path d={`M${fx},${fy} L${fx - 60},${fy + 300} L${fx + 60},${fy + 300} Z`} fill={W(0.06)} stroke="#fff" strokeWidth={2.5} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={6} strokeLinecap="round" /><circle cx={fx} cy={fy} r={12} fill="#fff" />
      <Pan x={lx} y={ly} on={hl} col={POS}>
        <g transform={`translate(${lx},${ly + pan - 20})`}>
          <rect x={-56} y={-90} width={44} height={90} rx={6} fill={POS} /><rect x={12} y={-90} width={44} height={90} rx={6} fill={NEG} transform="translate(0,0)" opacity={0.9} />
          <text x={-34} y={-104} textAnchor="middle" fill={POS} fontFamily={display} fontSize={30}>+1</text><text x={34} y={-104} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={30}>−1</text>
        </g>
      </Pan>
      <Pan x={rx} y={ry} on={hr} col={NEG}><PriceTagG x={rx} y={ry + pan - 210} s={0.8} rot={6 * Math.sin(t * 3.1)} /></Pan>
      <Pill x={lx} y={ly + pan + 90} s="idea" bg={hl > 0.5 ? POS : "#fff"} size={32} />
      <Pill x={rx} y={ry + pan + 90} s="greed" bg={hr > 0.5 ? NEG : "#fff"} size={32} />
      <Lb x={lx} y={ly + pan + 150} s="Δ = 0" size={30} c="#fff" o={hl} />
    </g>
    <text x={fx} y={430} textAnchor="middle" fill={C.peach} fillOpacity={0.12} stroke={C.peach} strokeWidth={4} fontFamily={display} fontWeight={300} fontSize={260} opacity={e} transform={`translate(${fx},400) scale(${1 + 0.04 * Math.sin(t * 6)}) translate(${-fx},-400)`}>?</text>
  </Svg>;
};

// ───────── strip · "Take the greed away": the Riddle (already landed) with the price tag riding the greedy line; on "take" the tag is peeled off,
//            on "away" it flies out of frame.  b = [take, away]
export const StripTag: F = ({ t, b }) => {
  const lift = rp(t, b[0], 0.45, EIO); const fly = rp(t, b[1] - 0.1, 0.7, Easing.in(Easing.cubic)); const tagIn = rp(t, 0.1, 0.4, BK);
  const x = lerp(PEAK[0], 1900, fly) + 30 * lift, y = lerp(PEAK[1] - 50 * lift, -260, fly); const rot = 168 + 6 * Math.sin(t * 2.4) - 40 * lift + 260 * fly;
  return <>
    <Riddle t={t + 1.2} />
    <Svg>
      {lift > 0 && fly < 1 && <line x1={PEAK[0]} y1={PEAK[1]} x2={x} y2={y} stroke="#fff" strokeWidth={2} strokeDasharray="4 6" opacity={(1 - fly) * (1 - lift * 0.6)} />}
      <PriceTagG x={x} y={y} s={0.6} rot={rot} o={tagIn * (1 - c01((fly - 0.7) / 0.3))} />
      <Burst t={t} at={b[0] + 0.2} x={PEAK[0]} y={PEAK[1]} r0={14} r1={120} c={NEG} />
      <Burst t={t} at={b[1]} x={PEAK[0]} y={PEAK[1]} r0={20} r1={200} c="#fff" />
    </Svg>
  </>;
};
