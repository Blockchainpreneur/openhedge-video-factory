// claude1 · 10_finale — native 1920×1080 figures (thin luminous math geometry). Every number = SRC or spoken in the narration.
// The answer: the vault locked the data, never the model (coral memory trace passes through the rings into a phyllotaxis "mind").
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, GOLD, TEAL } from "../../gpt2/hooks";
import { LogoAt, PersonHero } from "../../gpt2/media";
import { SV, Tx, Pill, glowPath, Vault } from "../story";
import { SRC } from "../data";

export type P2 = readonly [number, number];
export const W = (a: number) => `rgba(255,255,255,${a})`;
export const A0 = -Math.PI / 2;
export const arcD = (cx: number, cy: number, r: number, a0: number, a1: number) => { const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0; return `M${p(a0)} A${r} ${r} 0 ${large} 1 ${p(a1)}`; };
export const pth = (pts: readonly P2[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
export const cut = (pts: readonly P2[], f: number) => pts.slice(0, Math.max(2, Math.round(c01(f) * (pts.length - 1)) + 1));

/** Radial tick ring. */
export const TickRing: React.FC<{ cx: number; cy: number; r: number; n: number; len?: number; major?: number; rot?: number; o?: number; col?: string; draw?: number }> = ({ cx, cy, r, n, len = 12, major = 0, rot = 0, o = 0.4, col = "#fff", draw = 1 }) =>
  <g>{Array.from({ length: Math.round(n * c01(draw)) }, (_, i) => { const a = A0 + rot + (i / n) * Math.PI * 2; const mj = major > 0 && i % major === 0; const l = mj ? len * 1.8 : len;
    return <line key={i} x1={cx + r * Math.cos(a)} y1={cy + r * Math.sin(a)} x2={cx + (r + l) * Math.cos(a)} y2={cy + (r + l) * Math.sin(a)} stroke={col} strokeOpacity={mj ? Math.min(1, o * 2) : o} strokeWidth={mj ? 2 : 1.1} />; })}</g>;

// ── the "mind": a phyllotaxis lattice (golden-angle nodes joined along their 13- and 21-spirals)
const PHY = Array.from({ length: 144 }, (_, i) => { const r = Math.sqrt((i + 0.5) / 144); const a = i * 2.399963; return [r * Math.cos(a), r * Math.sin(a)] as P2; });
export const Lattice: React.FC<{ cx: number; cy: number; R: number; e?: number; coral?: number; rot?: number; o?: number; flick?: number }> = ({ cx, cy, R, e = 1, coral = 0, rot = 0, o = 1, flick = 0 }) => {
  const P = PHY.map(([x, y]) => [cx + R * (x * Math.cos(rot) - y * Math.sin(rot)), cy + R * (x * Math.sin(rot) + y * Math.cos(rot))] as P2); const n = Math.round(144 * c01(e));
  const links: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) for (const k of [13, 21]) if (i + k < n) links.push(<line key={`${i}-${k}`} x1={P[i][0]} y1={P[i][1]} x2={P[i + k][0]} y2={P[i + k][1]} stroke="#fff" strokeOpacity={0.13} strokeWidth={1} />);
  return <g opacity={o}>{links}{P.slice(0, n).map((p, i) => { const kn = i / 144 < (SRC.knownPct / 100) * coral; const fl = flick > 0 ? 0.35 + 0.65 * Math.abs(Math.cos(i * 1.7 + flick * 9)) : 1;
    return <g key={i}>{kn && <circle cx={p[0]} cy={p[1]} r={8} fill={NEG} opacity={0.14} />}<circle cx={p[0]} cy={p[1]} r={kn ? 3.6 : 2.4} fill={kn ? NEG : "#fff"} opacity={(kn ? 1 : 0.65) * (kn ? 1 : fl)} /></g>; })}</g>;
};

/** A small vault dial (rings + ticks + a lock dot) — for echoes and comparisons. */
export const Dial: React.FC<{ cx: number; cy: number; R: number; t: number; o?: number; col?: string; dash?: boolean; mem?: number; n?: number }> = ({ cx, cy, R, t, o = 1, col = "#fff", dash, mem = 0, n = 146 }) =>
  <g opacity={o}>
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.35)" stroke={col} strokeOpacity={0.6} strokeWidth={1.8} strokeDasharray={dash ? "6 8" : undefined} />
    {Array.from({ length: n }, (_, i) => { const a = A0 + (i / n) * Math.PI * 2; const kn = i / n < (SRC.knownPct / 100) * mem; const l = i % 10 ? 12 : 22;
      return <line key={i} x1={cx + (R + 5) * Math.cos(a)} y1={cy + (R + 5) * Math.sin(a)} x2={cx + (R + 5 + l) * Math.cos(a)} y2={cy + (R + 5 + l) * Math.sin(a)} stroke={kn ? NEG : col} strokeOpacity={kn ? 0.95 : 0.35} strokeWidth={kn ? 1.8 : 1} />; })}
    {[0.72, 0.5].map((k, i) => <g key={i} transform={`rotate(${(i ? -1 : 1) * t * 12} ${cx} ${cy})`}><circle cx={cx} cy={cy} r={R * k} fill="none" stroke={i ? col : C.peach} strokeOpacity={i ? 0.35 : 0.7} strokeWidth={i ? 1.2 : 2} strokeDasharray={i ? "3 6" : undefined} /><circle cx={cx + R * k} cy={cy} r={i ? 3 : 5} fill={C.peach} /></g>)}
    <circle cx={cx} cy={cy} r={R * 0.16} fill="none" stroke={col} strokeWidth={2} />
  </g>;

// ═════════ answer · the vault locked the data, never the model. b = [locked, never]
export const VaultMind: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const vx = 600, vy = 470, lx = 1390; const flash = c01(1 - t / 0.9);
  const tr = rp(t, b[1] - 0.1, 1.7, EIO); const lat = rp(t, b[1] - 0.4, 1.0); const lit = rp(t, b[1] + 1.1, 0.9);
  const trace = Array.from({ length: 141 }, (_, i) => { const u = i / 140; return [lerp(90, lx, u), vy + 48 * Math.sin(u * Math.PI * 3.2) * (1 - u)] as P2; });
  const sh = cut(trace, tr); const hd = sh[sh.length - 1]; const lk = rp(t, b[0], 0.4) * (1 - rp(t, b[0] + 0.6, 0.8));
  const thru = c01(1 - Math.abs(hd[0] - vx) / 160) * (tr > 0 && tr < 1 ? 1 : 0);
  return <SV>
    {flash > 0 && <circle cx={vx} cy={vy} r={300 + 380 * (1 - flash)} fill="none" stroke={C.peach} strokeWidth={3} opacity={flash * 0.6} />}
    <Vault t={t + 0.2} cx={vx} cy={vy} R={230} mem={b[1] + 0.6} />
    {lk > 0 && <circle cx={vx} cy={vy + 20} r={70 + 50 * lk} fill="none" stroke={POS} strokeWidth={3} opacity={lk} />}
    <Lattice cx={lx} cy={vy} R={250} e={lat} coral={lit} rot={t * 0.06} />
    {lat > 0 && <TickRing cx={lx} cy={vy} r={278} n={96} len={10} major={8} rot={-t * 0.05} o={0.28 * lat} />}
    {tr > 0 && <>{glowPath(pth(sh), NEG, 3.5)}<circle cx={hd[0]} cy={hd[1]} r={9} fill={NEG} /><circle cx={hd[0]} cy={hd[1]} r={22} fill={NEG} opacity={0.18} /></>}
    {thru > 0 && [1, 2, 3].map((k) => <circle key={k} cx={vx} cy={vy} r={230 * (0.4 + 0.25 * k)} fill="none" stroke={NEG} strokeOpacity={0.5 * thru} strokeWidth={1.5} />)}
    <Pill x={vx} y={830} s="data" size={30} o={rp(t, b[0], 0.4)} />
    <Pill x={lx} y={830} s="model" size={30} bg={NEG} o={rp(t, b[1] + 0.5, 0.4)} />
  </SV>;
};

// ═════════ forget · code can hide a file, it can't make a mind forget. b = [hide, mind]
export const Forget: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const e = rp(t, 0, 0.5); const h = rp(t, b[0], 0.8, EIO); const fx = 600, fy = 450;
  const sw = rp(t, b[1] - 0.2, 1.3, EIO); const sx = lerp(1060, 1600, sw); const after = rp(t, b[1] + 1.1, 0.5);
  return <SV>
    <g opacity={e}>
      <path d={`M${fx - 110},${fy - 150} L${fx + 60},${fy - 150} L${fx + 110},${fy - 100} L${fx + 110},${fy + 150} L${fx - 110},${fy + 150} Z`} fill="rgba(4,9,13,0.4)" stroke="#fff" strokeOpacity={1 - 0.6 * h} strokeWidth={2.2} strokeDasharray={h > 0.5 ? "6 9" : undefined} />
      <path d={`M${fx + 60},${fy - 150} L${fx + 60},${fy - 100} L${fx + 110},${fy - 100}`} fill="none" stroke="#fff" strokeOpacity={0.7 * (1 - 0.6 * h)} strokeWidth={2} />
      {[150, 110, 170, 90, 140, 120, 60].map((w, k) => <line key={k} x1={fx - 80} x2={fx - 80 + w * (1 - h)} y1={fy - 90 + k * 34} y2={fy - 90 + k * 34} stroke={k === 2 ? NEG : "#fff"} strokeOpacity={0.7} strokeWidth={3} strokeLinecap="round" opacity={1 - h} />)}
    </g>
    {h > 0 && <g opacity={h}>
      {glowPath(`M${fx - lerp(330, 170, h)},${fy - 120} L${fx - lerp(400, 240, h)},${fy} L${fx - lerp(330, 170, h)},${fy + 120}`, TEAL, 4)}
      {glowPath(`M${fx + lerp(330, 170, h)},${fy - 120} L${fx + lerp(400, 240, h)},${fy} L${fx + lerp(330, 170, h)},${fy + 120}`, TEAL, 4)}
      {glowPath(`M${fx + 40},${fy - 190} L${fx - 40},${fy + 190}`, TEAL, 3, 0.8)}
    </g>}
    <Lattice cx={1330} cy={fy} R={240} e={rp(t, 0.2, 1.0)} coral={rp(t, 0.6, 0.8)} rot={t * 0.05} flick={sw > 0 && sw < 1 ? t : 0} />
    {sw > 0 && sw < 1 && <>{glowPath(`M${sx},${fy - 280} L${sx},${fy + 280}`, "#fff", 2)}</>}
    {after > 0 && Array.from({ length: 3 }, (_, k) => <circle key={k} cx={1330} cy={fy} r={240 * (0.35 + 0.08 * k) + 40 * after} fill="none" stroke={NEG} strokeOpacity={0.5 * (1 - after * 0.5)} strokeWidth={1.4} />)}
    <Pill x={fx} y={790} s="file" size={30} o={rp(t, 0.3)} />
    <Pill x={1330} y={790} s="mind" size={30} bg={NEG} o={rp(t, b[1] - 0.3)} />
  </SV>;
};

// ═════════ cant · this run can't tell: a balance with edge (mint) and memory (coral) settling level under a protractor.
export const CantTell: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const px = 960, py = 520; const tilt = 10 * Math.exp(-2.1 * t) * Math.cos(6 * t) * (1 - rp(t, 0.5, 0.5)); const a = (tilt * Math.PI) / 180; const e = rp(t, 0, 0.5);
  const E = (d: number): P2 => [px + Math.cos(a) * d, py + Math.sin(a) * d]; const L = E(-480), R = E(480);
  const pan = (p: P2, col: string) => <g>
    <line x1={p[0]} y1={p[1]} x2={p[0]} y2={p[1] + 110} stroke={W(0.45)} strokeWidth={1.5} />
    <circle cx={p[0]} cy={p[1] + 180} r={70} fill="rgba(4,9,13,0.4)" stroke={col} strokeWidth={2.2} />
    {PHY.slice(0, 34).map(([x, y], k) => <circle key={k} cx={p[0] + x * 56} cy={p[1] + 180 + y * 56} r={3} fill={col} />)}
  </g>;
  return <SV><g opacity={e}>
    {Array.from({ length: 61 }, (_, i) => { const an = Math.PI + (i / 60) * Math.PI; const l = i % 5 ? 12 : 24; return <line key={i} x1={px + 300 * Math.cos(an)} y1={py + 300 * Math.sin(an)} x2={px + (300 - l) * Math.cos(an)} y2={py + (300 - l) * Math.sin(an)} stroke="#fff" strokeOpacity={i === 30 ? 0.9 : 0.3} strokeWidth={i === 30 ? 2.4 : 1} />; })}
    <path d={arcD(px, py, 300, Math.PI, 2 * Math.PI)} fill="none" stroke={W(0.3)} strokeWidth={1.3} />
    <path d={arcD(px, py, 230, Math.PI, 2 * Math.PI)} fill="none" stroke={W(0.15)} strokeWidth={1} strokeDasharray="2 7" />
    {glowPath(`M${px},${py} L${px + 270 * Math.cos(A0 + a)},${py + 270 * Math.sin(A0 + a)}`, C.peach, 2.5)}
    {glowPath(`M${L[0]},${L[1]} L${R[0]},${R[1]}`, "#fff", 3)}
    <path d={`M${px},${py} L${px - 46},${py + 120} L${px + 46},${py + 120} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2} />
    <circle cx={px} cy={py} r={8} fill={C.peach} />
    {pan(L, POS)}{pan(R, NEG)}
    <Tx x={L[0]} y={L[1] + 300} s="edge" size={36} c={POS} />
    <Tx x={R[0]} y={R[1] + 300} s="memory" size={36} c={NEG} />
    <Pill x={px} y={150} s="can't tell" size={32} o={rp(t, b, 0.4)} />
  </g></SV>;
};

// ═════════ what · beat two baselines, once (0.35 buy & hold, 0.45 random median, crossed by 0.64), under maybe-contaminated conditions.
export const TwoBaselines: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const x0 = 220, x1 = 1460; const Y = (v: number) => 770 - v * 660; const l1 = rp(t, 0.15, 0.8, EIO), l2 = rp(t, 0.45, 0.8, EIO);
  const V = (u: number) => 0.04 + (SRC.claude - 0.04) * Math.pow(u, 1.4) + 0.03 * Math.sin(u * 9) * (1 - u);
  const curve = Array.from({ length: 121 }, (_, i) => { const u = i / 120; return [lerp(x0, x1, u), Y(u === 1 ? SRC.claude : V(u))] as P2; });
  const d = rp(t, b[1] - 0.15, 1.3, EIO); const sh = cut(curve, d); const hd = sh[sh.length - 1];
  const cross = (v: number) => curve.find((p) => p[1] <= Y(v)) ?? curve[120];
  const ghost = rp(t, b[3], 1.1, EIO); const gsh = cut(curve.map(([x, y]) => [x, y - 26] as P2), ghost);
  const once = rp(t, b[2], 0.4); const lab = rp(t, b[1] + 1.1, 0.4);
  return <SV>
    <line x1={x0} x2={x0} y1={180} y2={Y(0)} stroke={W(0.3)} strokeWidth={1.2} />
    <line x1={x0} x2={x1 + 40} y1={Y(0)} y2={Y(0)} stroke={W(0.3)} strokeWidth={1.2} strokeDasharray="3 8" />
    <Tx x={x0} y={160} s="Sharpe" size={26} c={W(0.6)} />
    <line x1={x0} x2={lerp(x0, x1, l1)} y1={Y(SRC.bh)} y2={Y(SRC.bh)} stroke="#fff" strokeOpacity={0.7} strokeWidth={2} />
    <line x1={x0} x2={lerp(x0, x1, l2)} y1={Y(SRC.nullMedian)} y2={Y(SRC.nullMedian)} stroke={GOLD} strokeOpacity={0.85} strokeWidth={2} />
    <Tx x={x1 + 30} y={Y(SRC.bh) + 10} s={`${SRC.bhTxt} buy & hold`} size={28} c={W(0.8)} a="start" o={l1} />
    <Tx x={x1 + 30} y={Y(SRC.nullMedian) + 10} s={`${SRC.nullMedianTxt} random median`} size={28} c={GOLD} a="start" o={l2} />
    {ghost > 0 && <g opacity={0.9}>{glowPath(pth(gsh), NEG, 2)}<path d={pth(gsh)} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="4 8" /></g>}
    {d > 0 && <>{glowPath(pth(sh), POS, 3.5)}<circle cx={hd[0]} cy={hd[1]} r={9} fill={POS} /></>}
    {[SRC.bh, SRC.nullMedian].map((v, k) => { const p = cross(v); const on = hd[0] >= p[0] && d > 0; const tt = on ? c01((hd[0] - p[0]) / 300) : 0;
      return on && <g key={k}><circle cx={p[0]} cy={p[1]} r={8} fill={k ? GOLD : "#fff"} /><circle cx={p[0]} cy={p[1]} r={14 + 40 * tt} fill="none" stroke={k ? GOLD : "#fff"} strokeWidth={2} opacity={1 - tt} /></g>; })}
    <Tx x={x1} y={Y(SRC.claude) - 40} s={SRC.claudeTxt} size={96} c={POS} w={300} o={lab} />
    {once > 0 && <><circle cx={x1} cy={Y(SRC.claude)} r={24 + 6 * Math.sin(t * 5)} fill="none" stroke={POS} strokeWidth={2} opacity={once} /><Pill x={x1 - 150} y={Y(SRC.claude) + 2} s="once" size={30} o={once} /></>}
    <Pill x={640} y={200} s="contaminated?" size={30} bg={NEG} o={rp(t, b[3] + 1.2, 0.4)} />
  </SV>;
};

// ═════════ not · "found an edge" — struck and rejected.
export const NotEdge: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const s = rp(t, b, 0.45, EIO); const ring = rp(t, b + 0.1, 0.9, EIO); const e = rp(t, 0, 0.4);
  return <SV><g opacity={e}>
    {Array.from({ length: 96 }, (_, i) => { const a = A0 + t * 0.08 + (i / 96) * Math.PI * 2; const cr = i / 96 < ring; const l = i % 8 ? 12 : 24; return <line key={i} x1={960 + 290 * Math.cos(a)} y1={470 + 290 * Math.sin(a)} x2={960 + (290 + l) * Math.cos(a)} y2={470 + (290 + l) * Math.sin(a)} stroke={cr ? NEG : "#fff"} strokeOpacity={cr ? 0.9 : 0.3} strokeWidth={1.2} />; })}
    <circle cx={960} cy={470} r={260} fill="none" stroke={W(0.12)} strokeDasharray="2 9" />
    <g transform={`translate(960,470) scale(${1 - 0.1 * s})`}><Pill x={0} y={0} s="found an edge" size={52} /></g>
    {s > 0 && <>{glowPath(`M${960 - 250},${470 + 30} L${lerp(710, 1210, s)},${lerp(500, 440, s)}`, NEG, 5)}</>}
    {ring > 0 && <path d={arcD(960, 470, 260, A0, A0 + Math.PI * 2 * ring * 0.999)} fill="none" stroke={NEG} strokeWidth={3} />}
  </g></SV>;
};

// ═════════ list · six limitations as six small orbit glyphs lighting one by one. b = six beats
const LIM = ["1 asset", "1 exchange", "1 vault", "1 seed", "no walk-forward", "flat cost"];
const limGlyph = (i: number, col: string, t: number) => {
  switch (i) {
    case 0: return <g><circle r={30} fill="none" stroke={GOLD} strokeWidth={2} /><text y={13} textAnchor="middle" fontFamily={display} fontSize={36} fill={GOLD}>₿</text></g>;
    case 1: return <g>{[34, 24, 44, 30, 18].map((w, k) => <line key={k} x1={-w / 1.2} x2={w / 1.2} y1={-26 + k * 13} y2={-26 + k * 13} stroke={k < 2 ? NEG : k > 2 ? POS : col} strokeWidth={4} strokeLinecap="round" />)}</g>;
    case 2: return <g>{Array.from({ length: 36 }, (_, k) => { const a = (k / 36) * Math.PI * 2; return <line key={k} x1={24 * Math.cos(a)} y1={24 * Math.sin(a)} x2={(k % 9 ? 30 : 34) * Math.cos(a)} y2={(k % 9 ? 30 : 34) * Math.sin(a)} stroke={col} strokeWidth={1.2} />; })}<circle r={14} fill="none" stroke={C.peach} strokeWidth={2} transform={`rotate(${t * 40})`} strokeDasharray="4 4" /><circle r={4} fill={col} /></g>;
    case 3: return <g>{PHY.slice(0, 55).map(([x, y], k) => <circle key={k} cx={x * 32} cy={y * 32} r={1.9} fill={col} />)}</g>;
    case 4: return <g>{[0, 1, 2].map((k) => <rect key={k} x={-34 + k * 14} y={-16 + k * 4} width={40} height={26} rx={4} fill="none" stroke={col} strokeOpacity={0.4 + 0.3 * k} strokeWidth={1.6} />)}<line x1={-36} y1={30} x2={36} y2={-30} stroke={NEG} strokeWidth={3.5} strokeLinecap="round" /></g>;
    default: return <g><line x1={-36} x2={36} y1={0} y2={0} stroke={col} strokeWidth={3} />{[-24, -8, 8, 24].map((x) => <line key={x} x1={x} x2={x} y1={-8} y2={8} stroke={col} strokeWidth={2} />)}</g>;
  }
};
export const SixLimits: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 960, cy = 480, R = 280; const e = rp(t, 0, 0.6, EIO); const pos = (k: number): P2 => { const a = A0 + (k / 6) * Math.PI * 2; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
  const lit = b.map((x) => rp(t, x, 0.4)); const n = lit.filter((x) => x > 0.5).length; const lastK = Math.max(0, n - 1);
  const chord = lit.map((l, k) => k > 0 ? rp(t, b[k], 0.5) : 0);
  return <SV>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.25)} strokeWidth={1.3} strokeDasharray={`${2 * Math.PI * R * e} 9999`} transform={`rotate(-90 ${cx} ${cy})`} />
    <TickRing cx={cx} cy={cy} r={R - 150} n={120} len={8} major={20} rot={t * 0.04} o={0.22} draw={e} />
    <circle cx={cx} cy={cy} r={R - 90} fill="none" stroke={W(0.1)} strokeDasharray="2 8" />
    {chord.map((c, k) => { if (c <= 0) return null; const p = pos(k - 1), q = pos(k); return <g key={k}>{glowPath(`M${p[0]},${p[1]} L${lerp(p[0], q[0], c)},${lerp(p[1], q[1], c)}`, C.peach, 1.6, 0.8)}</g>; })}
    {lit[5] > 0 && (() => { const p = pos(5), q = pos(0), c = rp(t, b[5] + 0.3, 0.5); return glowPath(`M${p[0]},${p[1]} L${lerp(p[0], q[0], c)},${lerp(p[1], q[1], c)}`, C.peach, 1.6, 0.8); })()}
    {n > 0 && (() => { const a = A0 + (lastK / 6) * Math.PI * 2 + t * 1.2; return <circle cx={cx + (R + 40) * Math.cos(a)} cy={cy + (R + 40) * Math.sin(a)} r={5} fill={C.peach} />; })()}
    {LIM.map((s, k) => { const [x, y] = pos(k); const l = lit[k]; const col = l > 0.5 ? "#fff" : W(0.35); const ax = Math.cos(A0 + (k / 6) * Math.PI * 2);
      const lx = Math.abs(ax) < 0.1 ? x : x + Math.sign(ax) * 84; const ly = Math.abs(ax) < 0.1 ? (y < cy ? y - 82 : y + 104) : y + 10; const an = Math.abs(ax) < 0.1 ? "middle" : ax > 0 ? "start" : "end";
      return <g key={k} opacity={e}>
        <circle cx={x} cy={y} r={58} fill="rgba(4,9,13,0.6)" stroke={l > 0.5 ? C.peach : W(0.25)} strokeWidth={l > 0.5 ? 2.4 : 1.2} strokeDasharray={l > 0.5 ? undefined : "3 6"} />
        {l > 0 && <circle cx={x} cy={y} r={58 + 40 * c01((t - b[k]) / 0.6)} fill="none" stroke={C.peach} strokeWidth={2} opacity={1 - c01((t - b[k]) / 0.6)} />}
        <g transform={`translate(${x},${y})`} opacity={0.35 + 0.65 * l}>{limGlyph(k, col, t)}</g>
        <Tx x={lx} y={ly} s={s} size={30} a={an as "middle" | "start" | "end"} c={l > 0.5 ? "#fff" : W(0.4)} />
      </g>; })}
    <Tx x={cx} y={cy + 48} s={`${n}`} size={140} c={C.peach} w={300} o={rp(t, b[0], 0.3)} />
  </SV>;
};

// ═════════ sqrt (a) · annualized with 252 days on a market that never closes (365). b = [252 lands, never closes]
export const SqrtDays: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 440, R = 250; const d = rp(t, 0.1, 1.5, EIO); const fill = rp(t, b[1], 1.0, EIO); const cnt = rp(t, b[0] - 0.7, 0.7);
  const v = Math.round(SRC.annual * cnt); const sw = rp(t, b[1] + 0.1, 0.4);
  return <SV>
    {Array.from({ length: 365 }, (_, i) => { const trade = Math.floor((i + 1) * 252 / 365) > Math.floor(i * 252 / 365); const a = A0 + (i / 365) * Math.PI * 2; const shown = i / 365 < d;
      if (!shown) return null; const mint = !trade && i / 365 < fill; const l = i % 30 === 0 ? 34 : 20;
      return <line key={i} x1={cx + R * Math.cos(a)} y1={cy + R * Math.sin(a)} x2={cx + (R + l) * Math.cos(a)} y2={cy + (R + l) * Math.sin(a)} stroke={trade ? "#fff" : mint ? POS : "#fff"} strokeOpacity={trade ? 0.75 : mint ? 1 : 0.1} strokeWidth={mint ? 1.8 : 1.2} />; })}
    <circle cx={cx} cy={cy} r={R - 18} fill="none" stroke={W(0.18)} strokeDasharray="2 8" />
    {fill > 0 && <path d={arcD(cx, cy, R + 52, A0, A0 + Math.PI * 2 * fill * 0.999)} fill="none" stroke={POS} strokeWidth={2.5} />}
    <g opacity={1 - sw}><Tx x={cx} y={cy + 40} s={`${v}`} size={130} c="#fff" w={300} o={rp(t, b[0] - 0.7, 0.3)} /></g>
    <g opacity={sw}><Tx x={cx} y={cy + 40} s={`${SRC.annualTrue}`} size={130} c={POS} w={300} /></g>
    <Tx x={cx} y={cy + 96} s="days" size={30} c={W(0.6)} o={rp(t, b[0] - 0.4)} />
    <Tx x={cx} y={830} s={sw > 0.5 ? `Sharpe × √${SRC.annualTrue}` : `Sharpe × √${SRC.annual}`} size={44} c={sw > 0.5 ? POS : "#fff"} o={rp(t, 0.3, 0.5)} />
    <Pill x={cx} y={110} s="never closes" size={30} bg={POS} o={rp(t, b[1] + 0.3)} />
  </SV>;
};

// ═════════ sqrt (b) · √(365/252) ≈ 1.2 — every bar scales alike, the ranking doesn't move. b = [1.2 lands, same for everyone, ranking]
export const SqrtScale: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const f = rp(t, 0.1, 0.9, EIO); const hero = rp(t, b[0] - 0.25, 0.35); const g = rp(t, b[1], 1.0, EIO); const rk = rp(t, b[2], 0.4);
  const H = [250, 205, 170, 130, 95]; const base = 860; const fx = 700, fy = 260;
  return <SV>
    <g opacity={f}>
      <path d={`M${fx - 250},${fy + 10} L${fx - 228},${fy - 4} L${fx - 196},${fy + 70} L${fx - 150},${fy - 92} L${fx + 120},${fy - 92}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={`${f} 1`} />
      <Tx x={fx - 15} y={fy - 22} s={`${SRC.annualTrue}`} size={60} w={300} />
      <line x1={fx - 110} x2={fx + 80} y1={fy - 2} y2={fy - 2} stroke="#fff" strokeWidth={2.5} />
      <Tx x={fx - 15} y={fy + 58} s={`${SRC.annual}`} size={60} w={300} />
      <Tx x={fx + 200} y={fy + 22} s="≈" size={80} c={W(0.7)} w={300} />
    </g>
    <Tx x={fx + 420} y={fy + 50} s={`×${SRC.understate.toFixed(1)}`} size={150} c={GOLD} w={300} o={hero} />
    {hero > 0 && <circle cx={fx + 420} cy={fy} r={120 + 120 * c01((t - b[0]) / 0.7)} fill="none" stroke={GOLD} strokeWidth={2} opacity={c01(1 - (t - b[0]) / 0.7) * 0.7} />}
    {H.map((h, k) => { const x = 640 + k * 160; const hh = h * (1 + 0.2 * g); const e = rp(t, 0.3 + k * 0.08, 0.6, EIO); const top = base - hh * e;
      return <g key={k}>
        {g > 0 && <rect x={x - 34} y={base - h} width={68} height={h} rx={4} fill="none" stroke={W(0.35)} strokeDasharray="4 6" />}
        <rect x={x - 34} y={top} width={68} height={hh * e} rx={4} fill={POS} fillOpacity={0.14} stroke={POS} strokeWidth={2} />
        {g > 0 && g < 1 && <path d={`M${x - 10},${top - 14} L${x},${top - 26} L${x + 10},${top - 14}`} fill="none" stroke={GOLD} strokeWidth={2.5} />}
        <Tx x={x} y={top - 20 - 18 * (g > 0 && g < 1 ? 1 : 0)} s={`${k + 1}`} size={30} c={rk > 0 ? C.peach : W(0.7)} w={rk > 0 ? 500 : 400} o={e} />
      </g>; })}
    <line x1={580} x2={1340} y1={base} y2={base} stroke={W(0.35)} strokeWidth={1.4} />
    <Pill x={1600} y={720} s="ranking unchanged" size={28} o={rk} />
  </SV>;
};

// ═════════ me · I reused nearly the same vault as last video: two vault dials slide into near-overlap; my own head blind? → softer claim.
export const VaultReuse: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const lx = 760, cy = 480, R = 200; const sl = rp(t, b[0] - 0.2, 1.6, EIO); const rx = lerp(1560, lx + 90, sl); const ro = rp(t, b[0] - 0.3, 0.4);
  const lens = rp(t, b[1], 0.6); const eye = rp(t, b[2] - 0.3, 0.5); const lid = rp(t, b[2] + 0.6, 0.6, EIO); const soft = rp(t, b[3], 0.5);
  return <SV>
    <defs><clipPath id="c1-reuse-l"><circle cx={lx} cy={cy} r={R} /></clipPath></defs>
    <Dial cx={lx} cy={cy} R={R} t={t} o={rp(t, 0, 0.5)} col={W(0.75)} />
    <Tx x={lx - 130} y={790} s="last video" size={28} c={W(0.6)} o={rp(t, 0.2)} />
    <Dial cx={rx} cy={cy} R={R} t={-t} o={ro} col={C.peach} />
    <Tx x={rx + 130} y={790} s="this video" size={28} c={C.peach} o={ro} />
    {lens > 0 && <g clipPath="url(#c1-reuse-l)"><circle cx={rx} cy={cy} r={R} fill={GOLD} opacity={0.16 * lens} /></g>}
    {eye > 0 && <g opacity={eye} transform={`translate(${(lx + rx) / 2},150)`}>
      <path d="M-110,0 Q0,-62 110,0 Q0,62 -110,0 Z" fill="none" stroke="#fff" strokeWidth={2} />
      <circle r={26} fill="none" stroke={C.peach} strokeWidth={2} /><circle r={10} fill={C.peach} />
      {[38, 48].map((r) => <circle key={r} r={r} fill="none" stroke={W(0.2)} strokeDasharray="2 6" />)}
      <path d={`M-110,0 Q0,${lerp(-62, 50, lid)} 110,0 Q0,-62 -110,0 Z`} fill="rgba(4,9,13,0.92)" stroke="#fff" strokeWidth={2} />
    </g>}
    <Pill x={(lx + rx) / 2} y={870} s="softer claim" size={28} bg={C.peach} o={soft} />
  </SV>;
};

// ═════════ lopez · David Bailey & Marcos López de Prado: the deflated Sharpe ratio (2014). b = [bailey, statistic, deflated]
const pill = (bg: string, size: number): React.CSSProperties => ({ display: "inline-block", padding: `${size * 0.36}px ${size * 0.8}px`, borderRadius: 999, background: bg, color: "#0A0A0A", fontFamily: display, fontWeight: 500, fontSize: size, lineHeight: 1, whiteSpace: "nowrap" });
export const LopezDSR: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const sh = rp(t, b[1], 1.6, EIO); const bell = (mu: number) => Array.from({ length: 81 }, (_, i) => { const x = i / 80; return [20 + x * 560, 170 - 140 * Math.exp(-((x - mu) ** 2) / 0.018)] as P2; });
  const mu = lerp(0.36, 0.6, sh); const srx = 20 + 0.52 * 560;
  return <PersonHero slug="marcos-lopez-de-prado" name="Marcos López de Prado" t={t} side="left" year={`${SRC.dsrYear}`}>
    <div style={{ marginTop: 18, opacity: rp(t, b[0], 0.4) }}><span style={pill("rgba(255,255,255,0.92)", 28)}>David Bailey</span></div>
    <svg width={600} height={190} style={{ marginTop: 18, overflow: "visible", opacity: rp(t, b[1] - 0.2, 0.5) }}>
      <line x1={10} x2={590} y1={172} y2={172} stroke={W(0.3)} />
      <path d={pth(bell(0.36))} fill="none" stroke={W(0.35)} strokeWidth={1.5} strokeDasharray="4 6" />
      <path d={pth(bell(mu))} fill="none" stroke={GOLD} strokeWidth={2.5} />
      <line x1={srx} x2={srx} y1={20} y2={172} stroke={POS} strokeWidth={2.5} />
      <circle cx={srx} cy={20} r={6} fill={POS} />
    </svg>
    <div style={{ marginTop: 18, opacity: rp(t, b[2], 0.4), transform: `translateY(${(1 - rp(t, b[2], 0.4)) * 12}px)` }}><span style={pill(GOLD, 32)}>Deflated Sharpe · {SRC.dsrYear}</span></div>
  </PersonHero>;
};

// ═════════ bar · the more strategies you try, the higher the bar (expected max of N draws ~ rises with N; illustrative, unlabeled values).
const DOTS = (() => { const q = rng(252); const nrm = () => { let s = 0; for (let k = 0; k < 6; k++) s += q(); return (s - 3) * Math.SQRT2; };
  return [1, 2, 4, 8, 16, 32, 64, 128].map((n) => Array.from({ length: n }, () => Math.max(-2.4, Math.min(3.3, nrm())))); })();
export const BarRises: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X = (k: number) => 330 + k * 170; const Y = (z: number) => 560 - z * 105; const show = (k: number) => rp(t, 0.1 + k * 0.22, 0.35);
  const em = (n: number) => 0.9 * Math.sqrt(2 * Math.log(Math.max(1, n)));
  const curve = Array.from({ length: 71 }, (_, i) => { const kk = i / 10; return [X(kk), Y(Math.max(0, em(2 ** kk)))] as P2; });
  const cd = rp(t, 0.2, 1.9, EIO); const cs = cut(curve, cd); const hd = cs[cs.length - 1];
  const hop = rp(t, b[1] - 0.3, 0.9); const hx = 1660, barY = hd[1];
  return <SV>
    <line x1={260} x2={1560} y1={Y(0)} y2={Y(0)} stroke={W(0.25)} strokeDasharray="3 8" />
    <line x1={260} x2={1560} y1={830} y2={830} stroke={W(0.3)} />
    <Tx x={1560} y={870} s="trials →" size={28} c={W(0.6)} a="end" />
    {DOTS.map((col, k) => { const s = show(k); if (s <= 0) return null; const mx = Math.max(...col);
      return <g key={k} opacity={s}>{col.map((z, j) => { const jx = ((j * 37) % 23 - 11) * (0.4 + k * 0.25); return <circle key={j} cx={X(k) + jx} cy={Y(z)} r={z === mx ? 7 : 2.4} fill={z === mx ? GOLD : W(0.55)} />; })}
        <line x1={X(k)} x2={X(k)} y1={822} y2={838} stroke={W(0.5)} /></g>; })}
    {glowPath(pth(cs), GOLD, 3)}
    <line x1={260} x2={1560} y1={barY} y2={barY} stroke="#fff" strokeWidth={2.5} opacity={rp(t, 0.4, 0.4)} />
    <Pill x={1660} y={barY} s="the bar" size={28} o={rp(t, 0.5, 0.4)} />
    {rp(t, b[0] - 0.2, 0.4) > 0 && <circle cx={hd[0]} cy={hd[1]} r={16 + 4 * Math.sin(t * 6)} fill="none" stroke={GOLD} strokeWidth={2} opacity={rp(t, b[0] - 0.2, 0.4)} />}
    {hop > 0 && (() => { const u = Math.min(hop, 1); const yb = Y(1.0); const y = yb - Math.sin(u * Math.PI) * (yb - barY - 30); return <g><path d={Array.from({ length: 21 }, (_, i) => { const w = (i / 20) * u; return `${i ? "L" : "M"}${hx - 60 + w * 120},${yb - Math.sin(w * Math.PI) * (yb - barY - 30)}`; }).join(" ")} fill="none" stroke={POS} strokeWidth={1.5} strokeDasharray="3 6" />
      <circle cx={hx - 60 + u * 120} cy={y} r={10} fill={POS} /></g>; })()}
  </SV>;
};

// ═════════ rule · a vault the model may have read about isn't a vault — it's a museum. The vault shrinks into an exhibit under a colonnade.
export const Colonnade: React.FC<{ t: number; rise: number; ped: number; o?: number; col?: string }> = ({ t, rise, ped, o = 1, col = "#fff" }) => {
  const xs = [540, 660, 780, 1140, 1260, 1380]; const top = 410, base = 770;
  return <g opacity={o}>
    {[0, 1, 2].map((k) => <line key={k} x1={500 - k * 30} x2={lerp(500 - k * 30, 1420 + k * 30, rp(rise, 0, 0.5))} y1={base + 6 + k * 20} y2={base + 6 + k * 20} stroke={col} strokeOpacity={0.7 - k * 0.15} strokeWidth={1.6} />)}
    {xs.map((x, k) => { const r = c01(rise * 1.6 - k * 0.1); const yt = lerp(base, top, r); if (r <= 0) return null;
      return <g key={k}>{[-14, 0, 14].map((dx) => <line key={dx} x1={x + dx} x2={x + dx} y1={base} y2={yt} stroke={col} strokeOpacity={dx ? 0.45 : 0.8} strokeWidth={dx ? 1.2 : 1.8} />)}
        <line x1={x - 28} x2={x + 28} y1={yt} y2={yt} stroke={col} strokeWidth={2} /><line x1={x - 22} x2={x + 22} y1={base - 4} y2={base - 4} stroke={col} strokeWidth={2} /></g>; })}
    <g opacity={ped}>
      <line x1={500} x2={1420} y1={top - 6} y2={top - 6} stroke={col} strokeWidth={2} />
      <line x1={500} x2={1420} y1={top - 26} y2={top - 26} stroke={col} strokeOpacity={0.6} strokeWidth={1.4} />
      <path d={`M480,${top - 30} L960,${top - 170} L1440,${top - 30} Z`} fill="none" stroke={col} strokeWidth={2} pathLength={1} strokeDasharray={`${ped} 1`} />
      <path d={`M600,${top - 46} L960,${top - 148} L1320,${top - 46} Z`} fill="none" stroke={col} strokeOpacity={0.3} strokeWidth={1} strokeDasharray="2 7" />
      <circle cx={960} cy={top - 80} r={22} fill="none" stroke={C.peach} strokeWidth={1.6} transform={`rotate(${t * 20} 960 ${top - 80})`} strokeDasharray="5 5" />
    </g>
  </g>;
};
export const Museum: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const m = rp(t, b[2] - 0.2, 1.4, EIO); const s = lerp(1, 0.42, m); const ty = lerp(0, 150, m); const ped = rp(t, b[2] + 0.8, 1.0, EIO);
  const rd = rp(t, b[1] - 0.2, 0.4) * (1 - m);
  return <SV>
    <g transform={`translate(960,${450 + ty}) scale(${s}) translate(-960,-450)`}><Vault t={t + 0.3} cx={960} cy={450} R={220} mem={b[1] + 0.2} /></g>
    {rd > 0 && Array.from({ length: 9 }, (_, k) => { const q = rng(40 + k); const y = 280 + k * 42; const x = 120 + (((t - b[1]) * 260 + q() * 500) % 560); const w = 40 + q() * 90;
      return <line key={k} x1={x} x2={x + w} y1={y} y2={y} stroke={NEG} strokeWidth={3} strokeLinecap="round" opacity={rd * c01((690 - x) / 120) * 0.85} />; })}
    {m > 0 && <Colonnade t={t} rise={m} ped={ped} />}
    {m > 0.6 && <rect x={830} y={720} width={260} height={40} rx={4} fill="none" stroke={W(0.6)} strokeWidth={1.6} opacity={c01((m - 0.6) / 0.4)} />}
    <Pill x={960} y={170} s="museum" size={36} bg={C.peach} o={rp(t, b[3] - 0.1, 0.4)} />
  </SV>;
};

// ═════════ tomorrow · one dataset no model has memorized: models ring the vault, their coral threads stop short; the vault becomes a clock. b = [one, no model, tomorrow]
export const Tomorrow: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450, R = 250; const th = rp(t, b[1] - 0.1, 0.9, EIO); const ck = rp(t, b[2], 0.6);
  const M = Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2; return [cx + 700 * Math.cos(a), cy + 330 * Math.sin(a)] as P2; });
  return <SV>
    <Vault t={t + 0.3} cx={cx} cy={cy} R={R} clock={b[2]} />
    {M.map(([x, y], k) => { const e = rp(t, 0.2 + k * 0.1, 0.5) * (1 - 0.55 * ck); const dx = cx - x, dy = cy - y; const L = Math.hypot(dx, dy); const stop = (L - R * 1.38) / L;
      const ex = x + dx * stop * th, ey = y + dy * stop * th;
      return <g key={k} opacity={e}><Lattice cx={x} cy={y} R={62} rot={t * 0.1 + k} />
        {th > 0 && <><line x1={x + dx * (78 / L)} y1={y + dy * (78 / L)} x2={ex} y2={ey} stroke={NEG} strokeWidth={1.8} strokeDasharray="4 7" />
          {th > 0.95 && <line x1={ex - dy / L * 14} y1={ey + dx / L * 14} x2={ex + dy / L * 14} y2={ey - dx / L * 14} stroke={NEG} strokeWidth={3} strokeLinecap="round" />}</>}
      </g>; })}
    <Pill x={cx} y={860} s="1 dataset" size={30} o={rp(t, b[0], 0.4) * (1 - ck)} />
    <Pill x={cx} y={860} s="tomorrow" size={34} bg={POS} o={ck} />
  </SV>;
};

// ═════════ recap d1 · the lock: three checks and a static scan. b = [scan]
export const ThreeChecks: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const sc = rp(t, b - 0.1, 1.2, EIO); const gy0 = 290, rows = 12;
  return <SV>
    {[0, 1, 2].map((k) => { const x = 420 + k * 230, y = 470; const e = rp(t, 0.05 + k * 0.22, 0.4); const ck = rp(t, 0.2 + k * 0.22, 0.35);
      return <g key={k} opacity={e}><TickRing cx={x} cy={y} r={92} n={48} len={8} major={12} rot={t * 0.1} o={0.3} />
        <circle cx={x} cy={y} r={80} fill="rgba(4,9,13,0.5)" stroke={TEAL} strokeWidth={2.2} />
        <path d={`M${x - 30},${y + 2} L${x - 8},${y + 24} L${x + 34},${y - 24}`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${ck} 1`} /></g>; })}
    <Pill x={650} y={650} s="3 checks" size={30} o={rp(t, 0.5)} />
    <g opacity={rp(t, b - 0.4, 0.4)}>
      <rect x={1180} y={gy0 - 30} width={460} height={rows * 30 + 40} rx={10} fill="none" stroke={W(0.25)} />
      {Array.from({ length: rows }, (_, r) => { const q = rng(9 + r); const y = gy0 + r * 30; const done = (y - gy0) / (rows * 30) < sc; let x = 1210;
        return <g key={r}>{Array.from({ length: 3 }, (_, j) => { const w = 30 + q() * 90; const el = <line key={j} x1={x} x2={x + w} y1={y} y2={y} stroke={done ? POS : "#fff"} strokeOpacity={done ? 0.9 : 0.35} strokeWidth={4} strokeLinecap="round" />; x += w + 18; return el; })}</g>; })}
      {sc > 0 && sc < 1 && glowPath(`M1170,${gy0 - 10 + sc * rows * 30} L1650,${gy0 - 10 + sc * rows * 30}`, TEAL, 2.5)}
    </g>
    <Pill x={1410} y={720} s="static scan" size={30} bg={TEAL} o={rp(t, b, 0.4)} />
  </SV>;
};

// ═════════ recap d2 · 300 random searches; Claude beat 75 %. b = [claude, seventy-five]
export const LuckMini: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const X = (v: number) => 360 + ((v + 0.2) / 1.5) * 1200; const base = 740; const N = 30; const bw = 1200 / N;
  const cl = rp(t, b[0] - 0.1, 0.5); const fillU = rp(t, b[0], b[1] - b[0], EIO); const pct = Math.round(SRC.pctile * fillU); const landed = t >= b[1];
  const cx = X(SRC.claude);
  return <><SV>
    {Array.from({ length: N }, (_, i) => { const v = -0.2 + (i + 0.5) / N * 1.5; const h = 380 * Math.exp(-((v - SRC.nullMean) ** 2) / (2 * SRC.nullStd ** 2)); const e = rp(t, 0.05 + i * 0.025, 0.4); const x = X(-0.2) + i * bw;
      const mint = v < SRC.claude && (X(v) - X(-0.2)) / (cx - X(-0.2)) < fillU;
      return <rect key={i} x={x + 3} y={base - h * e} width={bw - 6} height={h * e} rx={3} fill={mint ? POS : "#fff"} fillOpacity={mint ? 0.4 : 0.12} stroke={mint ? POS : W(0.5)} strokeWidth={1.2} />; })}
    <line x1={340} x2={1580} y1={base} y2={base} stroke={W(0.4)} />
    <Tx x={400} y={260} s={`${SRC.nullReps}`} size={100} c="#fff" w={300} a="start" o={rp(t, 0, 0.3)} />
    <Tx x={404} y={310} s="random searches" size={28} c={W(0.6)} a="start" o={rp(t, 0.1, 0.3)} />
    {cl > 0 && <g opacity={cl}>{glowPath(`M${cx},${base} L${cx},${lerp(base, 320, cl)}`, C.peach, 3)}<Tx x={cx} y={790} s={SRC.claudeTxt} size={34} c={C.peach} /></g>}
    <Tx x={1400} y={340} s={landed ? SRC.pctileTxt : `${pct}%`} size={130} c={POS} w={300} o={rp(t, b[0], 0.3)} />
  </SV><LogoAt slug="claude" t={t} at={b[0] - 0.1} x={cx} y={270} h={60} /></>;
};

// ═════════ recap d3 · just ask the model, compare it to the real price: a $55k–$65k gauge; the band it said ($59–61k), the needle at $61,156.
export const MemMini: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, cy = 680, R = 360; const ang = (v: number) => Math.PI + ((v - 55000) / 10000) * Math.PI; const e = rp(t, 0, 0.6, EIO);
  const band = rp(t, 0.15, 0.6, EIO); const nd = rp(t, b - 0.5, 0.5, EIO); const na = lerp(ang(56000), ang(SRC.actualOpen), nd); const lab = t >= b;
  return <><SV>
    {Array.from({ length: 101 }, (_, i) => { const a = Math.PI + (i / 100) * Math.PI; if (i / 100 > e) return null; const l = i % 10 ? 12 : 26; return <line key={i} x1={cx + R * Math.cos(a)} y1={cy + R * Math.sin(a)} x2={cx + (R - l) * Math.cos(a)} y2={cy + (R - l) * Math.sin(a)} stroke="#fff" strokeOpacity={i % 10 ? 0.3 : 0.7} strokeWidth={1.2} />; })}
    <path d={arcD(cx, cy, R - 60, Math.PI, 2 * Math.PI)} fill="none" stroke={W(0.15)} strokeDasharray="2 8" />
    {band > 0 && <>{glowPath(arcD(cx, cy, R + 22, ang(SRC.claimLo), lerp(ang(SRC.claimLo), ang(SRC.claimHi), band)), POS, 6)}</>}
    <Tx x={cx} y={200} s={SRC.claimTxt} size={56} c={POS} w={300} o={band} />
    {nd > 0 && <>{glowPath(`M${cx},${cy} L${cx + (R - 30) * Math.cos(na)},${cy + (R - 30) * Math.sin(na)}`, NEG, 3.5)}<circle cx={cx} cy={cy} r={10} fill={NEG} /></>}
    <Tx x={1210} y={330} s={SRC.actualOpenTxt} size={72} c={NEG} w={300} a="start" o={rp(t, b - 0.1, 0.3)} />
    <Pill x={1340} y={392} s="real price" size={26} o={lab ? 1 : 0} />
    <line x1={cx - R - 20} x2={cx + R + 20} y1={cy} y2={cy} stroke={W(0.35)} />
  </SV><LogoAt slug="claude" t={t} at={0.15} x={700} y={190} h={56} /></>;
};
