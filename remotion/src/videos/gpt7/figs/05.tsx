// gpt7 · 05_sizes — new figures (agent gpt7b). Copies of v5 figures are renamed *7 and fixed for the v7 narration.
import React from "react";
import { C, POS, NEG, mono } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, Tag, EIO, EZ, LILAC, TEAL, GOLD } from "../../gpt2/hooks";
import { SRC } from "../data";
import { L, Big, P, arc, lg, sup, W, draw, LogAxisX, PARAMS, SIZE_COL, SIZE_LAB } from "../../gpt2/figs/A05";
import { GiantCube7b, HitBurst } from "./04";

/** Absolutely positioned full-frame svg (A05's Svg is static-positioned). */
export const Svg7: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;

// fan — HARD HIT: the laptop fan at full spin (motion-blurred rotor, heat shimmer); on "raise" a coin with ↑ rises out of it
export const LaptopFan: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 1060, cy = 500, R = 260; const spin = t * 26 + t * t * 4; const nb = 7; const rpm = c01(0.75 + t * 0.4);
  const blade = (a: number, o: number, k: string) => { const [x0, y0] = P(a, 62, cx, cy), [x1, y1] = P(a + 0.55, R - 26, cx, cy), [x2, y2] = P(a + 0.2, R - 22, cx, cy), [xm, ym] = P(a + 0.5, R * 0.55, cx, cy);
    return <path key={k} d={`M${x0},${y0} Q${xm},${ym} ${x1},${y1} L${x2},${y2} Q${P(a + 0.05, R * 0.5, cx, cy)[0]},${P(a + 0.05, R * 0.5, cx, cy)[1]} ${x0},${y0} Z`} fill="#fff" fillOpacity={o * 0.22} stroke="#fff" strokeOpacity={o * 0.8} strokeWidth={2} />; };
  const rz = rp(t, b, 0.5, EZ); const coinY = lerp(cy - 40, 170, rp(t, b, 1.0, EIO));
  const heat = (k: number) => smoothPath(Array.from({ length: 13 }, (_, i) => { const y = cy - R - 85 - i * 10; return [cx - 180 + k * 90 + Math.sin(i * 0.6 - t * 9 + k) * (6 + i * 0.6), y] as const; }));
  return <Svg7>
    {/* laptop: screen + base, the fan sits in it */}
    <path d={`M${cx - 520},${cy + 330} L${cx + 520},${cy + 330} L${cx + 600},${cy + 400} L${cx - 600},${cy + 400} Z`} fill="rgba(255,255,255,0.05)" stroke={W(0.5)} strokeWidth={2.5} />
    <circle cx={cx} cy={cy} r={R + 30} fill="rgba(4,9,13,0.5)" stroke={W(0.55)} strokeWidth={3} />
    {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2; const [x0, y0] = P(a, R + 6, cx, cy), [x1, y1] = P(a, R + 22, cx, cy); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.3)} strokeWidth={2} />; })}
    {[0.32, 0.16, 0.08].map((o, j) => Array.from({ length: nb }, (_, i) => blade(spin - j * 0.09 + (i / nb) * Math.PI * 2, j === 0 ? 1 : o * 2, `${j}-${i}`)))}
    <circle cx={cx} cy={cy} r={R - 18} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={40} />
    <circle cx={cx} cy={cy} r={60} fill="rgba(4,9,13,0.85)" stroke="#fff" strokeWidth={3} />
    {/* rpm gauge pegged in the red */}
    <path d={arc(cx, cy, R + 70, Math.PI * 0.8, Math.PI * 0.8 + Math.PI * 1.4 * rpm)} fill="none" stroke={rpm > 0.85 ? NEG : C.peach} strokeWidth={10} strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map((k) => <path key={k} d={heat(k)} fill="none" stroke={NEG} strokeOpacity={0.5 * rp(t, 0.15 + k * 0.08)} strokeWidth={3} strokeLinecap="round" />)}
    <g opacity={rz} transform={`translate(${cx + 330},${coinY})`}><circle r={56} fill={GOLD} fillOpacity={0.25} stroke={GOLD} strokeWidth={4} />
      <text y={22} textAnchor="middle" fontFamily="Geist" fontWeight={300} fontSize={64} fill={GOLD}>$</text>
      <path d="M90,30 L90,-40 M70,-18 L90,-40 L110,-18" fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>
    <HitBurst t={t} x={cx} y={cy} col={NEG} r={R} />
  </Svg7>;
};

// x190 / giant — the GIANT next to its tiny brother; ×190 lands on the spoken word and holds
export const Giant190: React.FC<{ t: number; b: number; extra?: React.ReactNode }> = ({ t, b, extra }) => {
  const g = rp(t, 0.05, 0.9, EZ); const a = 250, gx = 760, gy = 520; const ta = a / Math.cbrt(190); const n = Math.round(rp(t, 0.2, Math.max(0.3, b - 0.2), EIO) * 190);
  return <Svg7>
    <line x1={140} x2={1100} y1={gy + a + 2} y2={gy + a + 2} stroke={W(0.3)} strokeWidth={2} opacity={g} />
    <GiantCube7b t={t} x={300} y={gy + a - ta} a={ta} n={2} col={TEAL} draw={rp(t, 0, 0.5)} />
    <L x={300} y={gy + a + 50} s="134K" c={TEAL} size={30} o={rp(t, 0.3)} />
    <GiantCube7b t={t} x={gx} y={gy} a={a * lerp(0.4, 1, g)} n={6} draw={g} />
    <L x={gx} y={gy + a + 50} s="25.5M" c={GOLD} size={30} o={rp(t, 0.5)} />
    <Big x={1220} y={560} s={`×${n}`} size={210} c={GOLD} o={rp(t, 0.1)} />
    <L x={1232} y={640} s="25,490,496 ÷ 133,952" a="start" size={30} o={rp(t, b)} />
    {extra}
  </Svg7>;
};

// judge — no AI at all: the network dims and is struck; ONE counting table remains (v7 has only the counting rule)
export const NoAI7: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const q = rng(77); const layers = [6, 9, 9, 6]; const nx = (l: number) => 250 + l * 160, ny = (l: number, i: number) => 520 + (i - (layers[l] - 1) / 2) * 62;
  const dim = rp(t, b[1], 0.8, EIO); const edges: React.ReactNode[] = [];
  for (let l = 0; l < 3; l++) for (let i = 0; i < layers[l]; i++) for (let j = 0; j < layers[l + 1]; j++) { const w = q() * 2 - 1; edges.push(<path key={`${l}-${i}-${j}`} d={`M${nx(l)},${ny(l, i)} C${nx(l) + 80},${ny(l, i)} ${nx(l + 1) - 80},${ny(l + 1, j)} ${nx(l + 1)},${ny(l + 1, j)}`} fill="none" stroke={w > 0 ? POS : NEG} strokeOpacity={Math.abs(w) * 0.5 * rp(t, 0.1 + l * 0.2, 0.5)} strokeWidth={1.2} />); }
  const tx = 1060, ty = 300, cs = 52; const r1 = rp(t, b[0], 0.9, EIO);
  return <Svg7>
    <g opacity={lerp(1, 0.18, dim)}>{edges}{layers.map((n, l) => Array.from({ length: n }, (_, i) => <circle key={`${l}-${i}`} cx={nx(l)} cy={ny(l, i)} r={9} fill={C.peach} opacity={rp(t, 0.1 + l * 0.2)} />))}</g>
    <g opacity={dim}><line x1={220} y1={250} x2={760} y2={790} stroke={NEG} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${dim} 1`} /><L x={490} y={870} s="no AI" c={NEG} size={36} /></g>
    <g opacity={r1}>
      {Array.from({ length: 8 }, (_, i) => Array.from({ length: 11 }, (_, j) => <rect key={`${i}-${j}`} x={tx + j * cs} y={ty + i * cs} width={cs - 5} height={cs - 5} rx={6} fill={C.peach} opacity={c01(r1 * 12 - (i + j) * 0.5) * (0.12 + 0.6 * Math.abs(Math.sin(i * 1.7 + j * 0.9)))} />))}
      <L x={tx + 5.5 * cs} y={ty + 8 * cs + 50} s="count" size={34} c="#fff" />
      <L x={tx + 5.5 * cs} y={ty - 40} s="P(Δ | t, σ₃₀)" size={38} c="#fff" /></g>
  </Svg7>;
};

// ideal (1/2) — our data on the Chinchilla plane: D = 6.4M tokens meets D = 20 N (the ideal N* is named on the next beat)
export const TokenPlane7: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 330, y0 = 840, s = 160, dn0 = 4, dd0 = 5; const X = (n: number) => x0 + (lg(n) - dn0) * s, Y = (d: number) => y0 - (lg(d) - dd0) * s;
  const Dw = SRC.words, Nst = Dw / 20; const h = rp(t, b[0], 0.7, EIO); const hit = rp(t, b[1], 0.6, EIO);
  return <Svg7>
    <clipPath id="tp7C"><rect x={x0} y={y0 - 4 * s} width={4 * s} height={4 * s} /></clipPath>
    <g opacity={rp(t, 0, 0.5)}><LogAxisX x0={x0} x1={x0 + 4 * s} y={y0} d0={dn0} d1={dn0 + 4} /><line x1={x0} x2={x0} y1={y0} y2={y0 - 4 * s} stroke={W(0.45)} />
      {Array.from({ length: 5 }, (_, i) => <L key={i} x={x0 - 16} y={y0 - i * s + 9} s={`10${sup(dd0 + i)}`} a="end" size={26} />)}
      <L x={x0 + 4 * s + 26} y={y0 + 8} s="N" a="start" size={32} c="#fff" /><L x={x0} y={y0 - 4 * s - 26} s="D" size={32} c="#fff" /></g>
    {PARAMS.map((p, i) => <g key={i} opacity={rp(t, 0.3 + i * 0.1) * 0.85}><line x1={X(p)} x2={X(p)} y1={y0} y2={y0 - 4 * s} stroke={SIZE_COL[i]} strokeOpacity={0.25} strokeDasharray="2 8" /><circle cx={X(p)} cy={y0} r={7} fill={SIZE_COL[i]} /></g>)}
    <g clipPath="url(#tp7C)">{draw(`M${X(1e4)},${Y(2e5)} L${X(1e8)},${Y(2e9)}`, rp(t, 0.1, 0.9, EIO), GOLD, 4.5)}
      <line x1={x0} x2={x0 + 4 * s * h} y1={Y(Dw)} y2={Y(Dw)} stroke={C.peach} strokeWidth={3.5} /></g>
    <L x={X(1e8) - 10} y={Y(2e9) + 50} s="D = 20 N" c={GOLD} size={30} a="end" o={rp(t, 0.5)} />
    <L x={x0 + 4 * s - 8} y={Y(Dw) - 18} s="6.4M tokens" c={C.peach} size={30} a="end" o={h} />
    <g opacity={hit}><line x1={X(Nst)} x2={X(Nst)} y1={Y(Dw)} y2={y0} stroke="#fff" strokeWidth={2.5} strokeDasharray="6 6" /><circle cx={X(Nst)} cy={Y(Dw)} r={12} fill="#fff" /><circle cx={X(Nst)} cy={Y(Dw)} r={18 + 20 * ((t * 0.9) % 1)} fill="none" stroke="#fff" opacity={1 - ((t * 0.9) % 1)} /></g>
    <Big x={1180} y={360} s={fmt(Math.round(Dw * h))} size={104} c={C.peach} o={h} />
    <L x={1186} y={420} s="tokens" a="start" size={28} o={h} />
    <Big x={1180} y={610} s="N* = D ÷ 20" size={92} o={hit} />
  </Svg7>;
};

// ideal (2/2) — every model against the ideal size N* ≈ 300K, in decades of log₁₀(N / N*)
export const OptBars7: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const Nst = SRC.words / 20; const xc = 760, dec = 330; const X = (r: number) => xc + lg(r) * dec; const labs = ["0.4×", "2.7×", "15×", "≈ 80×"];
  return <Svg7>
    <g opacity={rp(t, 0, 0.5)}>{[-1, 0, 1, 2].map((d) => <g key={d}><line x1={X(Math.pow(10, d))} x2={X(Math.pow(10, d))} y1={250} y2={800} stroke={W(d === 0 ? 0.8 : 0.15)} strokeWidth={d === 0 ? 2.5 : 1} strokeDasharray={d === 0 ? undefined : "3 8"} />
      <L x={X(Math.pow(10, d))} y={850} s={d === 0 ? "N*" : `${d > 0 ? "×" : "÷"}10${d === 2 ? "0" : ""}`} size={28} c={d === 0 ? "#fff" : W(0.6)} /></g>)}</g>
    <g opacity={rp(t, b, 0.5)}><Big x={xc} y={210} s="≈ 300K" size={100} c="#fff" a="middle" /></g>
    {PARAMS.map((p, i) => { const r = p / Nst; const e = rp(t, 0.2 + i * 0.3, 0.8, EIO); const y = 330 + i * 130; const xe = lerp(xc, X(r), e);
      return <g key={i}><rect x={Math.min(xc, xe)} y={y - 26} width={Math.abs(xe - xc)} height={52} rx={10} fill={SIZE_COL[i]} fillOpacity={0.85} />
        <L x={160} y={y + 10} s={SIZE_LAB[i]} c={SIZE_COL[i]} size={32} a="start" o={rp(t, 0.1 + i * 0.3)} />
        <L x={r < 1 ? xe - 16 : xe + 18} y={y + 12} s={labs[i]} c={i === 3 ? GOLD : "#fff"} size={i === 3 ? 44 : 32} a={r < 1 ? "end" : "start"} o={rp(t, 0.7 + i * 0.3)} /></g>; })}
  </Svg7>;
};

// need / eighty / hold — iso-cubes of data: we have one (green); the giant would want ≈ 500M tokens = ×80 of what exists.
// `land` = when the build finishes (≈ 500M shown); `x80` = ×80 slams; `hold` = a ring locks on ×80 ("hold on to that number").
export const DataGap7: React.FC<{ t: number; land: number; x80: number; hold?: number; start?: number; pulse?: number }> = ({ t, land, x80, hold = 99, start = 0.3, pulse = 99 }) => {
  const a = 62, ox = 650, oy = 530; const I = (x: number, y: number, z: number) => [ox + (x - y) * 0.866 * a, oy + (x + y) * 0.5 * a - z * a] as const;
  const poly = (pts: (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") + " Z";
  const cubes = React.useMemo(() => { const o: [number, number, number][] = []; for (let z = 0; z < 4; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 5; x++) o.push([x, y, z]); return o; }, []);
  const ours = 79; const span = Math.max(0.4, land - start - 0.25); const build = (k: number) => (k === ours ? rp(t, 0.02, 0.3) : rp(t, start + (k / 79) * span, 0.25, EIO));
  const order = cubes.map((_, k) => k).sort((p, q) => (cubes[p][2] - cubes[q][2]) * 100 + (cubes[p][0] + cubes[p][1]) - (cubes[q][0] + cubes[q][1]));
  const gap = rp(t, x80, 0.5, EIO); const done = t >= land; const v = lerp(6.4, 500, rp(t, start, land - start, EIO)); const lock = rp(t, hold, 0.6, EIO);
  return <Svg7>
    {order.map((k) => { const [x, y, z] = cubes[k]; const e = build(k); if (e <= 0) return null; const dz = (1 - e) * 1.2; const us = k === ours; const col = us ? POS : gap > 0.5 ? NEG : C.peach;
      const top = poly([I(x, y, z + 1 + dz), I(x + 1, y, z + 1 + dz), I(x + 1, y + 1, z + 1 + dz), I(x, y + 1, z + 1 + dz)]), rgt = poly([I(x + 1, y, z + dz), I(x + 1, y + 1, z + dz), I(x + 1, y + 1, z + 1 + dz), I(x + 1, y, z + 1 + dz)]), lft = poly([I(x, y + 1, z + dz), I(x + 1, y + 1, z + dz), I(x + 1, y + 1, z + 1 + dz), I(x, y + 1, z + 1 + dz)]);
      const fo = us ? 1 : lerp(1, 0.45, gap); const dash = !us && gap > 0.5 ? "5 5" : undefined;
      return <g key={k} opacity={e * fo}><path d={top} fill={col} fillOpacity={us ? 0.85 : 0.3} stroke={col} strokeWidth={1.4} strokeDasharray={dash} /><path d={rgt} fill={col} fillOpacity={us ? 0.55 : 0.16} stroke={col} strokeWidth={1.4} strokeDasharray={dash} /><path d={lft} fill={col} fillOpacity={us ? 0.35 : 0.08} stroke={col} strokeWidth={1.4} strokeDasharray={dash} /></g>; })}
    {t >= pulse && (() => { const [x, y] = I(4.5, 3.5, 3.5); const u = ((t - pulse) * 0.9) % 1; return <g><circle cx={x} cy={y} r={40 + 60 * u} fill="none" stroke={POS} strokeWidth={3} opacity={(1 - u) * rp(t, pulse, 0.3)} /><circle cx={x} cy={y} r={34} fill="none" stroke={POS} strokeWidth={2} opacity={rp(t, pulse, 0.3)} /></g>; })()}
    {(() => { const [x, y] = I(4.5, 3.5, 1); return <g opacity={rp(t, 0.2)}><line x1={x + 10} y1={y + 10} x2={x + 110} y2={y + 90} stroke={W(0.5)} /><L x={x + 118} y={y + 104} s="6.4M · what exists" c={POS} size={28} a="start" /></g>; })()}
    <Big x={1180} y={420} s={done ? "≈ 500M" : `${fmt(v, 1)}M`} size={110} c={gap > 0.5 ? NEG : "#fff"} />
    <L x={1186} y={480} s="tokens wanted" a="start" size={30} />
    <L x={1186} y={570} s="20 × 25.5M" a="start" size={36} c={W(0.85)} o={rp(t, 0.6)} />
    <g opacity={gap} transform={`translate(1180,780) scale(${lerp(1.3, 1, gap)})`}><Big x={0} y={0} s="×80" size={170} c={NEG} /></g>
    <g opacity={lock}><rect x={1160} y={630} width={lerp(420, 330, lock)} height={190} rx={30} fill="none" stroke={C.peach} strokeWidth={4} /><circle cx={1160 + lerp(420, 330, lock)} cy={630} r={12} fill={C.peach} /></g>
  </Svg7>;
};

// lines / guess — a few lines of code vs the tiny AI on a balance beam that will not settle
export const Guess: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const g = rp(t, b, 0.5); const tilt = g * Math.sin((t - b) * 2.6) * 9 * (0.6 + 0.4 * Math.cos((t - b) * 0.9)); const cx = 960, cy = 520, arm = 520;
  const lp = [cx - arm * Math.cos((tilt * Math.PI) / 180), cy - arm * Math.sin((tilt * Math.PI) / 180)], rpnt = [cx + arm * Math.cos((tilt * Math.PI) / 180), cy + arm * Math.sin((tilt * Math.PI) / 180)];
  const lens = [0.55, 0.8, 0.4, 0.7]; const cl = rp(t, 0.05, 0.9, EIO);
  return <Svg7>
    <path d={`M${cx},${cy} L${cx - 70},${cy + 300} L${cx + 70},${cy + 300} Z`} fill="rgba(255,255,255,0.05)" stroke={W(0.5)} strokeWidth={2.5} opacity={g} />
    <line x1={lp[0]} y1={lp[1]} x2={rpnt[0]} y2={rpnt[1]} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={g} /><circle cx={cx} cy={cy} r={12} fill="#fff" opacity={g} />
    {/* left pan: the counting rule = a few lines of code */}
    <g transform={`translate(${lp[0]},${lp[1] - 40 * g})`}>
      {lens.map((w, i) => <rect key={i} x={-150 + (i % 2) * 40} y={-200 + i * 42} width={300 * w * c01(cl * 5 - i)} height={18} rx={9} fill={C.peach} opacity={0.85} />)}
      <L x={0} y={-240} s="counting rule" size={30} c={C.peach} o={cl} /></g>
    {/* right pan: the tiny AI */}
    <g transform={`translate(${rpnt[0]},${rpnt[1] - 40 * g})`}>
      <GiantCube7b t={t} x={0} y={-110} a={80} n={3} col={TEAL} draw={rp(t, 0.2, 0.8, EIO)} />
      <L x={0} y={-240} s="tiny AI · 134K" size={30} c={TEAL} o={rp(t, 0.4)} /></g>
    <g opacity={g}><L x={cx} y={cy - 70} s="vs" size={44} c="#fff" /></g>
  </Svg7>;
};

