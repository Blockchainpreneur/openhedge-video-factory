// HFT v1 · 11_close — new native figures for the part-2 tease (5 ms vs 41 h, Polymarket odds 35% → 98% in 50 min while oil stayed closed)
// and the closing "?". The CTA figures themselves are reused (see acts/H11.tsx). Numbers: SRC.p2 only. No referral code anywhere.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, TEAL, C } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

export const ordered = <T extends { at: number }>(id: string, s: T[]) => { s.forEach((x, i) => { if (i && !(x.at > s[i - 1].at)) throw new Error(`${id}: spec ${i} at ${x.at} not after ${s[i - 1].at}`); }); if (s[0].at !== 0) throw new Error(`${id}: first spec not at 0`); return s; };

const arcD = (x: number, y: number, r: number, f: number) => { const a0 = -Math.PI / 2, a1 = a0 + c01(f) * Math.PI * 2 * 0.9999;
  return `M${x + Math.cos(a0) * r},${y + Math.sin(a0) * r} A${r},${r} 0 ${c01(f) > 0.5 ? 1 : 0} 1 ${x + Math.cos(a1) * r},${y + Math.sin(a1) * r}`; };

// ═════════ part2 + hours · the gap: a tiny "5 ms" dial (the window of this video) vs a big 24-h clock wound 41 hours (1 turn + 17/24).
//   b = [part, gap, five, forty-one, hours]
export const Gap11: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const sx = 470, sy = 430, sr = 70; const bx = 1240, by = 440, br = 250;
  const sm = rp(t, b[2] - 0.2, 0.5, EIO); const wind = rp(t, b[3] - 0.1, 1.6, EIO) * (SRC.p2.oilClosedH / 24); const big = rp(t, b[3] - 0.3, 0.6);
  const turns = Math.floor(wind), frac = wind - turns; const hand = -Math.PI / 2 + wind * Math.PI * 2;
  return <Svg>
    <Pill x={960} y={120} s="Part 2" bg={C.peach} size={34} o={rp(t, b[0] - 0.1)} />
    {/* small: this video's 5 ms window */}
    <g opacity={rp(t, b[1] - 0.2, 0.5)}>
      <TickRing x={sx} y={sy} r={sr + 12} t={t} n={50} major={5} c={W(0.4)} spin={0} />
      <circle cx={sx} cy={sy} r={sr} fill="none" stroke={W(0.2)} strokeWidth={1.4} />
      {sm > 0 && <Glow d={arcD(sx, sy, sr, 0.25 * sm)} c={POS} sw={3} />}
      <Lb x={sx} y={sy + sr + 90} s={`${5} ms`} size={60} c={POS} w={300} o={sm} />
      <Lb x={sx} y={sy + sr + 140} s="this video" size={28} c={W(0.7)} o={sm} />
    </g>
    {/* big: 41 h on a 24-h clock (two concentric turns) */}
    <g opacity={big}>
      <TickRing x={bx} y={by} r={br + 16} t={t} n={96} major={4} c={W(0.4)} spin={0} />
      {Array.from({ length: 24 }, (_, h) => h % 6 === 0 ? <Lb key={h} x={bx + Math.cos(-Math.PI / 2 + (h / 24) * Math.PI * 2) * (br + 58)} y={by + Math.sin(-Math.PI / 2 + (h / 24) * Math.PI * 2) * (br + 58) + 9} s={`${h}h`} size={28} c={W(0.5)} /> : null)}
      <circle cx={bx} cy={by} r={br} fill="none" stroke={W(0.16)} strokeWidth={1.4} />
      <circle cx={bx} cy={by} r={br - 40} fill="none" stroke={W(0.1)} strokeWidth={1.2} strokeDasharray="2 7" />
      {wind > 0 && <Glow d={arcD(bx, by, br, turns >= 1 ? 1 : frac)} c={GOLD} sw={3} />}
      {turns >= 1 && <Glow d={arcD(bx, by, br - 40, frac)} c={GOLD} sw={3} />}
      <line x1={bx} y1={by} x2={bx + Math.cos(hand) * (br - 60)} y2={by + Math.sin(hand) * (br - 60)} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={bx} cy={by} r={6} fill="#fff" />
      <Big x={bx + 40} y={by + 150} s={`${SRC.p2.oilClosedH} h`} size={110} c="#fff" o={rp(t, b[3], 0.4)} />
    </g>
    {/* scale bracket between them */}
    <g opacity={rp(t, b[4] - 0.1, 0.5)}>
      {dr(`M${sx + sr + 40},${sy} L${bx - br - 70},${sy}`, rp(t, b[4] - 0.1, 0.6, EIO), W(0.5), 1.4, { strokeDasharray: "3 8" })}
      <Lb x={(sx + bx - br) / 2 + 20} y={sy - 24} s="the gap" size={30} c={W(0.8)} />
    </g>
  </Svg>;
};

// ═════════ poly + jump + oil · Polymarket odds 35% → 98% in 50 min (only those three labels; the path between is a dashed shape),
//   while the oil line stays flat and dashed: "market closed".  b = [polymarket, priced, thirty-five, ninety-eight, fifty, minutes, oil, closed]
export const Odds11: React.FC<{ t: number; b: [number, number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const x0 = 360, x1 = 1460, y0 = 640, h = 440; const Y = (p: number) => y0 - (p / 100) * h;
  const ax = rp(t, 0.05, 0.8, EIO); const rise = rp(t, b[3] - 0.7, 0.8, EIO);
  const pts = Array.from({ length: 41 }, (_, i) => { const u = i / 40; const p = SRC.p2.from + (SRC.p2.to - SRC.p2.from) * (u * u * (3 - 2 * u)); return [lerp(x0, x1, u), Y(p)] as const; });
  const shown = pts.slice(0, Math.max(2, Math.round(41 * rise)));
  const dd = shown.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const oil = rp(t, b[6] - 0.1, 0.9, EIO); const oy = 800; const cl = rp(t, b[7] - 0.15, 0.4);
  return <Svg>
    <Pill x={x0 + 90} y={150} s="Polymarket" size={32} o={rp(t, b[0] - 0.1)} />
    <Lb x={x0 + 250} y={162} s="odds" size={30} c={W(0.7)} a="start" o={rp(t, b[1] - 0.1)} />
    {dr(`M${x0},${y0} L${x1 + 40},${y0}`, ax, W(0.5), 1.5)}
    {dr(`M${x0},${y0} L${x0},${y0 - h - 20}`, ax, W(0.35), 1.2)}
    {[0, 50, 100].map((p) => <g key={p} opacity={0.6 * ax}><line x1={x0} x2={x1} y1={Y(p)} y2={Y(p)} stroke={W(0.12)} strokeDasharray="2 8" /><Lb x={x0 - 16} y={Y(p) + 9} s={`${p}%`} size={28} c={W(0.5)} a="end" /></g>)}
    {Array.from({ length: 11 }, (_, i) => <line key={i} x1={lerp(x0, x1, i / 10)} x2={lerp(x0, x1, i / 10)} y1={y0} y2={y0 + (i % 5 === 0 ? 16 : 8)} stroke={W(0.45)} strokeWidth={1.2} opacity={ax} />)}
    {rise > 0 && <path d={dd} fill="none" stroke={POS} strokeWidth={3} strokeDasharray="8 8" strokeLinecap="round" />}
    <g opacity={rp(t, b[2] - 0.15, 0.3)}><circle cx={x0} cy={Y(SRC.p2.from)} r={9} fill="#fff" /><circle cx={x0} cy={Y(SRC.p2.from)} r={20} fill="none" stroke={W(0.4)} />
      <Big x={x0 + 40} y={Y(SRC.p2.from) - 30} s={`${SRC.p2.from}%`} size={70} c="#fff" a="start" /></g>
    <g opacity={rp(t, b[3] - 0.1, 0.3)}><circle cx={x1} cy={Y(SRC.p2.to)} r={11} fill={POS} /><circle cx={x1} cy={Y(SRC.p2.to)} r={26} fill="none" stroke={POS} strokeOpacity={0.5} />
      <Big x={x1 + 40} y={Y(SRC.p2.to) + 30} s={`${SRC.p2.to}%`} size={96} c={POS} a="start" /></g>
    <g opacity={rp(t, b[4] - 0.1, 0.4)}>
      {dr(`M${x0},${y0 + 40} L${x0},${y0 + 56} L${x1},${y0 + 56} L${x1},${y0 + 40}`, rp(t, b[4] - 0.1, 0.7, EIO), GOLD, 2.4)}
      <Lb x={(x0 + x1) / 2} y={y0 + 100} s={`${SRC.p2.mins} min`} size={46} c={GOLD} w={400} />
    </g>
    {oil > 0 && <g>
      {dr(`M${x0},${oy} L${x1},${oy}`, oil, W(0.7), 2.4, { strokeDasharray: "4 10" })}
      <Lb x={x0 - 16} y={oy + 10} s="oil" size={30} c="#fff" a="end" />
      <Pill x={x1 + 140} y={oy} s="closed" bg={NEG} size={30} o={cl} />
    </g>}
  </Svg>;
};

// ═════════ q · can you trade it? the "?" between a mint 5 ms window and the 41 h gap.
export const Q11: React.FC<{ t: number }> = ({ t }) => <Svg>
  <circle cx={480} cy={460} r={60} fill="none" stroke={POS} strokeWidth={2} opacity={rp(t, 0, 0.4)} />
  <Lb x={480} y={600} s="5 ms" size={34} c={POS} o={rp(t, 0.1)} />
  <circle cx={1440} cy={460} r={180} fill="none" stroke={GOLD} strokeWidth={2} opacity={rp(t, 0.1, 0.4)} />
  <Lb x={1440} y={720} s={`${SRC.p2.oilClosedH} h`} size={34} c={GOLD} o={rp(t, 0.2)} />
  <QMark t={t} fs={false} at={0.05} x={960} y={440} size={260} />
</Svg>;
export { c01, EZ, TEAL };
