// PROP v1 · 12_close — native figures for the close (filter-free; no referral code anywhere; no opt numbers).
// Printed numbers: +1,600% (spoken, own public Hyperliquid account) · 1,000 settings · 3.58 million trades · 2 unseen years (SRC.part2, spoken).
// The ORB box, the intraday line, the ledger rows, the timeline and the dot field are schematic geometry (no values).
// Hyperliquid logo only inside RealHL12 (OpenHedge's own public account, the one allowed exception).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, path, count, TickRing, DotField, Link, W, rp, lerp, c01, EIO, GOLD, TEAL, LILAC, POS, NEG, C } from "../motifs";
import { QMark } from "../story";
import { OHMark } from "../../exits1/figs/11";
import { MaskLogo } from "../../exits1/figs/10";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { SRC } from "../data";

type P = readonly [number, number];

// ═════════ two · the fork: one white road splits into Lab (lilac, up) and .xyz (teal, down). (Fork2 without carry2's equation.)
export const Fork12: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 260, xc = 900, x1 = 1640, cy = 470, A = 300; const d = rp(t, 0.0, 0.9, EIO); const xe = lerp(x0, x1, d);
  const br = (sg: number) => { const pts: string[] = []; for (let x = xc; x <= Math.min(xe, x1); x += 8) pts.push(`${x === xc ? "M" : "L"}${x},${cy - sg * A * Math.sqrt((x - xc) / (x1 - xc))}`); return pts.join(" "); };
  return <Svg>
    <TickRing x={xc} y={cy} r={120} t={t} n={60} major={5} c={W(0.35)} e={rp(t, 0.2, 0.8)} />
    <line x1={x0} x2={Math.min(xe, xc)} y1={cy} y2={cy} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    {xe > xc && <path d={br(1)} fill="none" stroke={LILAC} strokeWidth={6} strokeLinecap="round" />}
    {xe > xc && <path d={br(-1)} fill="none" stroke={TEAL} strokeWidth={6} strokeLinecap="round" />}
    <circle cx={xc} cy={cy} r={12} fill="#fff" opacity={rp(t, 0.4)} />
    <Pill x={x1 - 10} y={cy - A - 50} s="Lab" bg={LILAC} size={40} o={rp(t, 0.8)} /><Pill x={x1 - 10} y={cy + A + 50} s=".xyz" bg={TEAL} size={40} o={rp(t, 0.8)} />
    <Pill x={x0 + 200} y={cy - 70} s="two ways" size={34} o={rp(t, 0.1)} />
  </Svg>;
};

/** Uniform ledger rows (identical neutral glyphs) streaming up from t = 0: "every fill is a row" (no values). */
const Ledger12: React.FC<{ t: number; x: number; y: number; w: number; n?: number; o?: number }> = ({ t, x, y, w, n = 10, o = 1 }) => {
  const rh = 54; const off = (t * 60) % rh;
  return <g opacity={o}>
    <defs><clipPath id="p12-ledger"><rect x={x - 40} y={y} width={w + 80} height={n * rh} /></clipPath></defs>
    <g clipPath="url(#p12-ledger)">{Array.from({ length: n + 1 }, (_, i) => { const yy = y + i * rh - off + rh / 2; const e = rp(t, i * 0.04, 0.25);
      return <g key={i} opacity={e}>
        <circle cx={x + 18} cy={yy} r={8} fill="none" stroke={TEAL} strokeWidth={2} />
        <text x={x + 48} y={yy + 8} fill={W(0.55)} fontFamily="JetBrains Mono" fontSize={22}>0x</text>
        {[0, 1, 2, 3, 4].map((j) => <rect key={j} x={x + 90 + j * 104} y={yy - 6} width={88} height={12} rx={4} fill="none" stroke={W(0.35)} strokeWidth={1.4} />)}
      </g>; })}</g>
    <line x1={x - 40} x2={x + w + 40} y1={y} y2={y} stroke={W(0.3)} /><line x1={x - 40} x2={x + w + 40} y1={y + n * rh} y2={y + n * rh} stroke={W(0.3)} />
  </g>;
};

// ═════════ real · OpenHedge's own public Hyperliquid account: the ledger streams from the cue (data_stream), the logo lands on "Hyperliquid",
//   a smooth curve to the spoken "+1,600%" (17×), small and casual.  b = [public, hyperliquid, sixteen]
export const RealHL12: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x0 = 190, x1 = 820, yb = 700, H = 380; const d = rp(t, b[0] - 0.3, Math.max(1, b[2] - b[0] + 0.3), EIO);
  const pts = Array.from({ length: 81 }, (_, i) => { const u = (i / 80) * d; const m = Math.pow(17, u); return [lerp(x0, x1, u), yb - ((m - 1) / 16) * H] as P; });
  const h = pts[80];
  return <><Svg>
    <line x1={x0 - 20} x2={x1 + 20} y1={yb} y2={yb} stroke={W(0.3)} strokeDasharray="4 8" opacity={rp(t, 0.1)} />
    <Glow d={path(pts)} c={POS} sw={3} e={d > 0 ? 1 : 0} />
    {d > 0 && <circle cx={h[0]} cy={h[1]} r={10} fill={POS} />}
    <Pill x={x0 + 150} y={yb + 80} s="public account" o={rp(t, b[0] - 0.1)} />
    <Pill x={Math.min(h[0], x1) - 60} y={h[1] - 56} s="+1,600%" bg={POS} size={32} o={rp(t, b[2] - 0.1)} />
    {t >= b[2] && <Rings x={h[0]} y={h[1]} t={t} at={b[2]} c={POS} R={200} n={2} />}
    <Ledger12 t={t} x={1080} y={260} w={640} />
    <Link t={t} a={[860, 520]} b={[1040, 520]} e={rp(t, b[0], 0.5)} c={TEAL} />
    <Pill x={1400} y={850} s="every fill" o={rp(t, 0.3)} />
    <OHMark x={500} y={210} h={84} o={rp(t, 0, 0.5)} />
  </Svg><MaskLogo file="hyperliquid.png" x={1400} y={190} h={52} ar={1114 / 225} o={rp(t, b[1] - 0.1, 0.6)} /></>;
};

// ═════════ founder overlay hit (impact_soft): one ring burst on the mark at t = 0.
export const HitRings: React.FC<{ t: number; x: number; y: number; c?: string; R?: number }> = ({ t, x, y, c = C.peach, R = 320 }) => <Svg><Rings x={x} y={y} t={t} at={0} c={c} R={R} n={3} /></Svg>;

// ═════════ k1000 · a thousand settings: 1,000 neutral dots fill; "1,000" lands on "thousand"; "settings" · "day-trading strategies".
//   b = [thousand, settings, day]
export const Settings1000: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const N = SRC.part2.settings; const e = rp(t, 0, b[0] + 0.9, EIO); const land = t >= b[0];
  return <Svg>
    <TickRing x={560} y={460} r={330} t={t} n={100} major={10} c={W(0.3)} e={rp(t, 0, 0.8)} />
    <DotField t={t} n={N} win={1} eCol={0} x={560} y={460} r={300} e={e} />
    <Link t={t} a={[900, 460]} b={[1120, 420]} e={rp(t, b[0], 0.5)} c={W(0.6)} />
    <g transform={`translate(1430,420) scale(${land ? 0.9 + 0.1 * slam(t, b[0]) : 1}) translate(-1430,-420)`}>
      <Big x={1430} y={460} s={N.toLocaleString("en-US")} size={170} o={rp(t, b[0] - 0.05, 0.25)} /></g>
    {land && <Rings x={1430} y={420} t={t} at={b[0]} c={GOLD} R={260} n={2} />}
    <Pill x={1430} y={560} s="settings" bg={GOLD} size={40} o={rp(t, b[1] - 0.1)} />
    <Pill x={1430} y={660} s="day-trading strategies" size={32} o={rp(t, b[2] - 0.1)} />
    <Pill x={1430} y={250} s="Part 2" size={30} o={rp(t, 0.1)} />
  </Svg>;
};

// ═════════ trades · 3.58 million trades: the ROLL counter (cue → +1.40 s), a lattice of identical trade ticks filling; the 1,000 field dim, linked.
//   roll = roll duration (1.40 s); b = [trades]
export const Trades358: React.FC<{ t: number; roll: number; b: [number] }> = ({ t, roll, b }) => {
  const v = count(t, 0, roll, 3.58); const landed = t >= roll; const fill = rp(t, 0, roll, (x) => x);
  const cols = 24, rows = 12, x0 = 900, y0 = 200, dx = 36, dy = 46;
  return <Svg>
    <DotField t={t} n={SRC.part2.settings} win={1} eCol={0} x={360} y={470} r={200} o={0.45} />
    <Lb x={360} y={720} s="1,000 settings" size={30} c={W(0.6)} />
    <Link t={t} a={[580, 470]} b={[880, 470]} e={rp(t, 0, 0.4)} c={W(0.6)} />
    {Array.from({ length: rows }, (_, j) => Array.from({ length: cols }, (_, i) => { const on = (i + j * cols) / (cols * rows) <= fill; if (!on) return null; const x = x0 + i * dx, y = y0 + j * dy;
      return <g key={`${i}-${j}`} opacity={0.4}><line x1={x} x2={x} y1={y - 14} y2={y + 14} stroke={W(0.6)} strokeWidth={1} /><rect x={x - 5} y={y - 7} width={10} height={14} rx={1.5} fill="none" stroke={TEAL} strokeWidth={1.2} /></g>; }))}
    <rect x={960} y={340} width={760} height={250} rx={40} fill="rgba(4,9,13,0.85)" stroke={landed ? POS : W(0.2)} strokeOpacity={0.6} />
    <g transform={`translate(1340,460) scale(${landed ? 0.9 + 0.1 * slam(t, roll) : 1}) translate(-1340,-460)`}>
      <Big x={1340} y={500} s={`${v.toFixed(2)} million`} size={104} c={landed ? POS : "#fff"} /></g>
    {landed && <Rings x={1340} y={465} t={t} at={roll} c={POS} R={300} n={2} />}
    <Lb x={1340} y={565} s="trades" size={40} c={W(0.9)} o={rp(t, b[0] - 0.2, 0.3)} />
  </Svg>;
};

/** Schematic opening-range box on a schematic intraday line (shape only): first-minutes rectangle, breakout arrow, hold to the close. */
const ORBBox: React.FC<{ t: number; x: number; y: number; w: number; h: number; e?: number; o?: number }> = ({ t, x, y, w, h, e = 1, o = 1 }) => {
  const x0 = x - w / 2; const N = 90; const rw = w * 0.16;
  const pts = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; const px = x0 + u * w; const inR = px < x0 + rw;
    const v = inR ? Math.sin(u * 70) * 0.18 : 0.22 + (u - 0.16) * 1.0 + 0.06 * Math.sin(u * 30); return [px, y - v * h * 0.6] as P; });
  return <g opacity={o}>
    <rect x={x0} y={y - h * 0.16} width={rw} height={h * 0.32} fill={GOLD} fillOpacity={0.08} stroke={GOLD} strokeWidth={2} strokeDasharray="6 6" opacity={c01(e * 3)} />
    <line x1={x0} x2={x0 + w} y1={y - h * 0.16} y2={y - h * 0.16} stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.2} strokeDasharray="3 8" opacity={c01(e * 3)} />
    <line x1={x0} x2={x0 + w} y1={y + h * 0.16} y2={y + h * 0.16} stroke={GOLD} strokeOpacity={0.35} strokeWidth={1.2} strokeDasharray="3 8" opacity={c01(e * 3)} />
    <Glow d={path(pts)} c="#fff" sw={2.4} e={e} />
    {e >= 1 && <circle cx={pts[N][0]} cy={pts[N][1]} r={8 + 2 * Math.sin(t * 4)} fill={POS} />}
  </g>;
};

// ═════════ survivor · the one survivor: one gold dot out of the 1,000 links into the opening-range breakout box.  b = [survivor, opening]
export const Survivor12: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const ga = Math.PI * (3 - Math.sqrt(5)); const i0 = 37; const a = i0 * ga + t * 0.03; const d = 200 * Math.sqrt((i0 + 0.5) / 1000);
  const gx = 400 + Math.cos(a) * d, gy = 470 + Math.sin(a) * d; const hl = rp(t, b[0] - 0.2, 0.4);
  return <Svg>
    <DotField t={t} n={SRC.part2.settings} win={1} eCol={0} x={400} y={470} r={200} o={0.4} />
    <circle cx={gx} cy={gy} r={9} fill={GOLD} opacity={hl} /><circle cx={gx} cy={gy} r={24 + 4 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeWidth={2} opacity={hl} />
    <Link t={t} a={[gx, gy]} b={[760, 420]} e={rp(t, b[0], 0.6)} c={GOLD} curve={-60} />
    <ORBBox t={t} x={1220} y={470} w={860} h={420} e={rp(t, 0.1, 1.6, EIO)} />
    <Pill x={400} y={760} s="the one survivor" bg={GOLD} size={36} o={rp(t, b[0] - 0.1)} />
    <Pill x={1220} y={760} s="opening range breakout" size={36} o={rp(t, b[1] - 0.1)} />
    <Lb x={900} y={300} s="range" size={30} c={GOLD} o={rp(t, b[1] + 0.4)} />
  </Svg>;
};

// ═════════ unseen · judged on 2 years it had never seen: a timeline, the "seen" span solid, the last 2 years a veiled dashed block; "2" lands on "two".
//   b = [two, years, never]
export const Unseen2: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const xa = 220, xs = 1180, xb = 1700, y = 560; const e = rp(t, 0, 0.7, EIO); const u = rp(t, b[0] - 0.2, 0.5, EIO); const vl = rp(t, b[2] - 0.1, 0.5);
  return <Svg>
    <ORBBox t={t} x={600} y={330} w={560} h={240} o={0.5} />
    <line x1={xa} x2={lerp(xa, xs, e)} y1={y} y2={y} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    <Pill x={(xa + xs) / 2} y={y + 80} s="seen" size={32} o={e} />
    <g opacity={u}>
      <rect x={xs + 20} y={y - 150} width={xb - xs - 20} height={300} rx={24} fill={TEAL} fillOpacity={0.06 + 0.06 * vl} stroke={TEAL} strokeWidth={2.4} strokeDasharray="10 8" />
      {[0, 1].map((k) => <line key={k} x1={xs + 20 + (k + 1) * (xb - xs - 20) / 3} x2={xs + 20 + (k + 1) * (xb - xs - 20) / 3} y1={y - 150} y2={y + 150} stroke={TEAL} strokeOpacity={0.3} strokeDasharray="3 8" />)}
      <g transform={`translate(${(xs + 20 + xb) / 2},${y}) scale(${t >= b[0] ? 0.9 + 0.1 * slam(t, b[0]) : 1})`}><Big x={0} y={50} s={String(SRC.part2.unseenYears)} size={170} c={TEAL} /></g>
    </g>
    <Pill x={(xs + 20 + xb) / 2} y={y - 200} s="years" bg={TEAL} size={36} o={rp(t, b[1] - 0.1)} />
    <Pill x={(xs + 20 + xb) / 2} y={y + 210} s="never seen" bg={TEAL} size={34} o={vl} />
    <Link t={t} a={[880, 360]} b={[xs + 40, y - 160]} e={rp(t, b[0], 0.6)} c={W(0.6)} curve={-40} />
  </Svg>;
};

// ═════════ q · real, or just the luckiest of a thousand?  The "?" between a "real?" ring and the 1,000 field with one gold dot.  b = [real, luckiest, thousand]
export const RealLucky: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const ga = Math.PI * (3 - Math.sqrt(5)); const i0 = 37; const a = i0 * ga + t * 0.03; const d = 220 * Math.sqrt((i0 + 0.5) / 1000);
  const gx = 1460 + Math.cos(a) * d, gy = 450 + Math.sin(a) * d; const l = rp(t, b[1] - 0.2, 0.4);
  return <Svg>
    <QMark t={t} x={960} y={420} size={300} at={0} fs={false} />
    <g opacity={rp(t, b[0] - 0.2, 0.4)}><circle cx={440} cy={450} r={150} fill="none" stroke={POS} strokeWidth={2.4} /><TickRing x={440} y={450} r={172} t={t} n={60} major={5} c={POS} />
      <ORBBox t={t} x={440} y={460} w={220} h={120} /><Pill x={440} y={700} s="real?" bg={POS} size={40} /></g>
    <DotField t={t} n={SRC.part2.settings} win={1} eCol={0} x={1460} y={450} r={220} o={0.5 * rp(t, 0.1, 0.5)} />
    <circle cx={gx} cy={gy} r={9} fill={GOLD} opacity={l} /><circle cx={gx} cy={gy} r={22 + 5 * Math.sin(t * 5)} fill="none" stroke={GOLD} strokeWidth={2} opacity={l} />
    <Pill x={1460} y={730} s="luckiest?" bg={GOLD} size={40} o={l} />
    <Pill x={1460} y={810} s="1 of 1,000" size={32} o={rp(t, b[2] - 0.1)} />
  </Svg>;
};
export { NEG, dr };
