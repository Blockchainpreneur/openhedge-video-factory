// gpt7 · 04_genius — new figures (agent gpt7b). Also home of the shared giant-cube motif (GiantCube7b) and hit/overlay helpers used by 05 and 06.
import React from "react";
import { Svg, L, Hero, P, poly, W55, rp, lerp, c01, Tag, EIO, EZ, smoothPath, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, GOLD, TEAL } from "../../gpt2/hooks";
import { Perplexity, Hyperbola, Bisect } from "../../gpt2/figs/A04";
import { QMark } from "../story";

const W = (a: number) => `rgba(255,255,255,${a})`;
/** Absolute full-screen svg for overlays on top of a reused figure. */
export const Ov: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;

// ── THE GIANT: isometric lattice cube with gold edges. Centered on (x, y); total height 2a. `n` = lattice cells per edge.
export const GiantCube7b: React.FC<{ t: number; x: number; y: number; a: number; n?: number; col?: string; draw?: number; o?: number; fill?: number }> = ({ t, x, y, a, n = 8, col = GOLD, draw = 1, o = 1, fill = 1 }) => {
  if (a <= 0.5) return null;
  const I = (u: number, v: number, w: number) => [x + (u - v) * 0.866 * a, y + (u + v - 1) * 0.5 * a - (w - 0.5) * a] as const;
  const face = (pts: (readonly [number, number])[]) => poly(pts) + " Z";
  const lines: React.ReactNode[] = [];
  for (let i = 1; i < n; i++) { const f = i / n; const o2 = c01(draw * (n + 2) - i) * (0.22 + 0.14 * Math.sin(t * 2.2 + i * 0.9));
    const seg = (p: readonly [number, number], q: readonly [number, number], k: string) => lines.push(<line key={k + i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={col} strokeOpacity={o2} strokeWidth={a > 120 ? 1.3 : 1} />);
    seg(I(f, 0, 1), I(f, 1, 1), "ta"); seg(I(0, f, 1), I(1, f, 1), "tb"); seg(I(1, f, 0), I(1, f, 1), "ra"); seg(I(1, 0, f), I(1, 1, f), "rb"); seg(I(f, 1, 0), I(f, 1, 1), "la"); seg(I(0, 1, f), I(1, 1, f), "lb"); }
  const outline = face([I(0, 0, 1), I(1, 0, 1), I(1, 0, 0), I(1, 1, 0), I(0, 1, 0), I(0, 1, 1)]);
  const inner = `M${I(1, 1, 1)[0]},${I(1, 1, 1)[1]} L${I(1, 1, 0)[0]},${I(1, 1, 0)[1]} M${I(1, 1, 1)[0]},${I(1, 1, 1)[1]} L${I(0, 1, 1)[0]},${I(0, 1, 1)[1]} M${I(1, 1, 1)[0]},${I(1, 1, 1)[1]} L${I(1, 0, 1)[0]},${I(1, 0, 1)[1]}`;
  return <g opacity={o}>
    <path d={face([I(0, 0, 1), I(1, 0, 1), I(1, 1, 1), I(0, 1, 1)])} fill={col} fillOpacity={0.16 * fill * draw} />
    <path d={face([I(1, 0, 0), I(1, 1, 0), I(1, 1, 1), I(1, 0, 1)])} fill={col} fillOpacity={0.09 * fill * draw} />
    <path d={face([I(0, 1, 0), I(1, 1, 0), I(1, 1, 1), I(0, 1, 1)])} fill={col} fillOpacity={0.04 * fill * draw} />
    {lines}
    <path d={outline} fill="none" stroke={col} strokeWidth={a > 120 ? 3.5 : 2.5} strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />
    <path d={inner} fill="none" stroke={col} strokeWidth={a > 120 ? 3 : 2} opacity={c01(draw * 2 - 1)} />
  </g>;
};

/** Hard-hit burst: expanding rings + radial spikes in the first ~0.6 s. */
export const HitBurst: React.FC<{ t: number; x: number; y: number; col?: string; r?: number }> = ({ t, x, y, col = C.peach, r = 120 }) => {
  if (t > 0.9) return null; const e = c01(t / 0.6);
  return <g>{[0, 1].map((k) => { const u = c01((t - k * 0.12) / 0.6); return u > 0 && u < 1 ? <circle key={k} cx={x} cy={y} r={r * (0.4 + u * 1.6)} fill="none" stroke={col} strokeWidth={6 * (1 - u)} opacity={1 - u} /> : null; })}
    {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; const r0 = r * (0.5 + e * 0.9), r1 = r0 + 40 * (1 - e); const [x0, y0] = P(x, y, r0, a), [x1, y1] = P(x, y, r1, a); return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={col} strokeWidth={3} opacity={1 - e} />; })}</g>;
};

/** Digital glitch: displaced coral/teal slices for ~0.7 s (frame-seeded). */
const Glitch: React.FC<{ t: number; k?: number }> = ({ t, k = 1 }) => {
  const e = 1 - c01(t / 0.7); if (e <= 0) return null; const q = rng(1 + Math.floor(t * 30) * 7919);
  return <g>{Array.from({ length: 14 }, (_, i) => { const y = 120 + q() * 760, h = 6 + q() * 46 * e, w = 200 + q() * 900, x = 100 + q() * (1720 - w); return <g key={i}>
    <rect x={x + (q() - 0.5) * 80 * e} y={y} width={w} height={h} fill={NEG} opacity={0.55 * e * k} />
    <rect x={x + (q() - 0.5) * 120 * e} y={y + h * 0.3} width={w * 0.8} height={h * 0.4} fill={TEAL} opacity={0.4 * e * k} /></g>; })}</g>;
};

// genius / euro / rule — Perplexity (v5) + a ring that locks around the "best simple rule" disc on "rule"
export const PerplexityRule: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const e = rp(t, b[2], 0.6, EIO);
  return <>
    <Perplexity t={t} b={[b[0], b[1]]} />
    <Ov><circle cx={560} cy={470} r={lerp(340, 280, e)} fill="none" stroke="#fff" strokeWidth={3} opacity={e} strokeDasharray="4 10" transform={`rotate(${t * 12} 560 470)`} />
      <circle cx={1360} cy={470} r={280} fill="none" stroke={GOLD} strokeWidth={2} opacity={e * 0.6} /></Ov>
  </>;
};

// yacht / name — a yacht as pure geometry (hull, mast, two sails, sine sea); its name plate stays blank (cursor blinking)
export const Yacht: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 860, wl = 650; const d = rp(t, 0.05, 1.3, EIO); const bob = Math.sin(t * 1.6) * 6; const tilt = Math.sin(t * 1.1) * 1.2;
  const hull = `M${cx - 420},${wl - 70} L${cx + 380},${wl - 70} L${cx + 300},${wl + 20} L${cx - 330},${wl + 20} Z`;
  const deck = `M${cx - 220},${wl - 70} L${cx - 190},${wl - 130} L${cx + 120},${wl - 130} L${cx + 180},${wl - 70}`;
  const main = `M${cx - 10},${wl - 150} L${cx - 10},${wl - 560} L${cx - 330},${wl - 150} Z`, jib = `M${cx + 10},${wl - 520} L${cx + 10},${wl - 150} L${cx + 330},${wl - 150} Z`;
  const pl = rp(t, b, 0.5, EIO); const blink = Math.floor(t * 2.2) % 2 === 0;
  const sea = (k: number) => smoothPath(Array.from({ length: 49 }, (_, i) => { const x = 180 + i * 32; return [x, wl + 40 + k * 46 + Math.sin(x * 0.012 + t * 1.8 + k) * (10 - k * 2)] as const; }));
  return <Svg>
    {[0, 1, 2].map((k) => <path key={k} d={sea(k)} fill="none" stroke={TEAL} strokeOpacity={0.55 - k * 0.15} strokeWidth={2.5} pathLength={1} strokeDasharray={`${d} 1`} />)}
    <g transform={`translate(0 ${bob}) rotate(${tilt} ${cx} ${wl})`}>
      <path d={hull} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" pathLength={1} strokeDasharray={`${d} 1`} />
      <path d={deck} fill="none" stroke="#fff" strokeWidth={2.5} opacity={rp(t, 0.5)} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={cx - 120 + i * 60} cy={wl - 100} r={9} fill="none" stroke={W(0.7)} strokeWidth={2} opacity={rp(t, 0.7 + i * 0.08)} />)}
      <line x1={cx} x2={cx} y1={wl - 130} y2={wl - 600} stroke="#fff" strokeWidth={4} opacity={rp(t, 0.3)} />
      <path d={main} fill={GOLD} fillOpacity={0.22 * rp(t, 0.7, 0.6)} stroke={GOLD} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={`${rp(t, 0.5, 1.0, EIO)} 1`} />
      <path d={jib} fill={C.peach} fillOpacity={0.16 * rp(t, 0.9, 0.6)} stroke={C.peach} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={`${rp(t, 0.7, 1.0, EIO)} 1`} />
      <path d={`M${cx},${wl - 600} l40,12 l-40,12`} fill={GOLD} opacity={rp(t, 1.1)} />
      {/* name plate on the stern: blank, a cursor blinking */}
      <g opacity={pl} transform={`translate(${cx + 150},${wl - 28}) scale(${lerp(0.7, 1, pl)})`}>
        <rect x={-120} y={-30} width={240} height={60} rx={12} fill="#fff" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-92 + i * 38} y={14} width={26} height={4} rx={2} fill="#0A0A0A" opacity={0.25} />)}
        {blink && <rect x={-96} y={-18} width={4} height={34} fill="#0A0A0A" />}
      </g>
    </g>
    <g opacity={pl}><path d={`M${cx + 150},${wl - 70} L${cx + 300},${wl - 230}`} stroke={W(0.4)} strokeDasharray="4 6" /><text x={cx + 316} y={wl - 236} fontFamily={display} fontWeight={300} fontSize={120} fill={C.peach} opacity={0.9}>?</text></g>
  </Svg>;
};

// check — HARD HIT: the screen glitches, then bisection corners the bug (v5 Bisect, run fast)
export const GlitchBisect: React.FC<{ t: number }> = ({ t }) => <>
  <Bisect t={0.2 + t * 1.35} />
  <Ov><Glitch t={t} /><HitBurst t={t} x={960} y={250} col={NEG} r={140} /></Ov>
</>;

// hundred / onetwenty — v5 hyperbola + a probe dot sliding along 1/p from 100 to 120 on "different"
export const HyperbolaProbe: React.FC<{ t: number; b: number; probe: number }> = ({ t, b, probe }) => {
  const X0 = 300, X1 = 1500, Yb = 800; const X = (p: number) => X0 + ((p - 50) / 120) * (X1 - X0); const Y = (pc: number) => Yb - (pc / 0.02) * 560;
  const u = rp(t, probe, 1.6, EIO); const pr = lerp(100, 120, u); const on = rp(t, probe, 0.3) * (1 - rp(t, b, 0.4));
  const trail = Array.from({ length: 30 }, (_, i) => lerp(100, pr, i / 29)).map((p) => [X(p), Y(1 / p)] as const);
  return <>
    <Hyperbola t={t} b={b} />
    <Ov><g opacity={on}><path d={smoothPath(trail)} fill="none" stroke={C.peach} strokeWidth={9} strokeLinecap="round" opacity={0.6} />
      <circle cx={X(pr)} cy={Y(1 / pr)} r={15} fill={C.peach} /><circle cx={X(pr)} cy={Y(1 / pr)} r={30} fill="none" stroke={C.peach} strokeOpacity={0.5} /></g></Ov>
  </>;
};

// book / audit — the ledger: date | % word | market. The market column is empty (struck); the date column feeds the word column (bookkeeping);
// then a tiny podium: AI just ahead of "auditors"
export const Ledger: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x0 = 260, y0 = 240, rh = 58, cols = [0, 300, 560], cw = [260, 220, 220], nr = 9; const strike = rp(t, b[0], 0.5, EIO); const book = rp(t, b[1], 0.6, EIO); const aud = rp(t, b[2], 0.6, EIO);
  const q = rng(77); const yrs = Array.from({ length: nr }, (_, i) => 2020 + Math.floor((i / nr) * 7)); const wd = yrs.map((y) => 8 + (y - 2020) * 3 + Math.floor(q() * 2));
  const hdr = ["date", "% word", "market"];
  return <Svg>
    {hdr.map((h, j) => <g key={h} opacity={rp(t, 0.05 + j * 0.1)}><L x={x0 + cols[j] + cw[j] / 2} y={y0 - 24} s={h} size={30} c={j === 2 ? NEG : j === 0 && book > 0.5 ? GOLD : "#fff"} /></g>)}
    <line x1={x0 - 10} x2={x0 + 790} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} opacity={rp(t, 0.1)} />
    {yrs.map((y, i) => { const e = rp(t, 0.1 + i * 0.07, 0.3); const yy = y0 + 20 + i * rh; return <g key={i} opacity={e}>
      <rect x={x0} y={yy} width={cw[0]} height={rh - 12} rx={8} fill={book > 0 ? GOLD : "#fff"} fillOpacity={0.06 + 0.16 * book} stroke={W(0.18)} />
      <L x={x0 + 24} y={yy + 33} s={`${y}`} a="start" size={26} c={book > 0.5 ? GOLD : "#fff"} />
      {Array.from({ length: 4 }, (_, k) => <rect key={k} x={x0 + 120 + k * 32} y={yy + 18} width={22} height={10} rx={3} fill={W(0.35)} />)}
      <rect x={x0 + cols[1]} y={yy} width={cw[1]} height={rh - 12} rx={8} fill={GOLD} fillOpacity={0.05 + 0.2 * book} stroke={W(0.18)} />
      <L x={x0 + cols[1] + cw[1] / 2} y={yy + 33} s={`w${wd[i]}`} size={26} c={book > 0.5 ? GOLD : W(0.8)} />
      <rect x={x0 + cols[2]} y={yy} width={cw[2]} height={rh - 12} rx={8} fill="none" stroke={W(0.18)} strokeDasharray="4 6" />
      {book > 0 && <path d={`M${x0 + cw[0] + 6},${yy + 23} L${x0 + cols[1] - 8},${yy + 23}`} stroke={GOLD} strokeWidth={3} pathLength={1} strokeDasharray={`${c01(book * 1.6 - i * 0.07)} 1`} />}
    </g>; })}
    <line x1={x0 + cols[2] + 10} y1={y0 + 20} x2={x0 + cols[2] + cw[2] - 10} y2={y0 + 20 + nr * rh - 12} stroke={NEG} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${strike} 1`} />
    <g opacity={strike}><L x={x0 + cols[2] + cw[2] / 2} y={y0 + nr * rh + 70} s="r ≈ 0" size={32} c={NEG} /></g>
    {/* the podium: AI just ahead of auditors */}
    <g opacity={aud}>
      {[[0, 1.0, GOLD, "AI"], [1, 0.82, "#fff", "auditors"]].map(([k, h, col, s]) => { const xx = 1290 + (k as number) * 230, hh = 360 * (h as number) * aud; return <g key={s as string}>
        <rect x={xx} y={760 - hh} width={170} height={hh} rx={12} fill={col as string} fillOpacity={0.22} stroke={col as string} strokeWidth={3} />
        <L x={xx + 85} y={810} s={s as string} size={30} c={col as string} /></g>; })}
      <line x1={1260} x2={1720} y1={760} y2={760} stroke={W(0.5)} strokeWidth={2} />
      <g transform={`translate(1375,${760 - 360 * aud - 60}) scale(${aud})`}><circle r={34} fill={POS} /><path d="M-15,1 L-4,12 L16,-10" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
  </Svg>;
};

// fix — the language fixed: the geometric % lattice relaxes onto the uniform tick lattice; a check lands
export const FixLang: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 260, X1 = 1660, n = 28; const m = rp(t, 0.25, 1.0, EIO); const ck = rp(t, 1.0, 0.5, EIO);
  return <Svg>
    {Array.from({ length: n + 1 }, (_, i) => { const u = i / n; const g = (Math.pow(1.6, u) - 1) / 0.6; const x = X0 + lerp(g, u, m) * (X1 - X0); return <line key={i} x1={x} x2={x} y1={360} y2={620} stroke={m > 0.9 ? TEAL : GOLD} strokeWidth={4} opacity={rp(t, i * 0.012, 0.3)} />; })}
    <L x={X0} y={320} s="p = k · tick" a="start" size={40} c={TEAL} o={m} />
    <g transform={`translate(960,780) scale(${ck})`} opacity={ck}><circle r={46} fill={POS} /><path d="M-20,2 L-6,16 L22,-14" fill="none" stroke="#0A0A0A" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g>
  </Svg>;
};

// every — what every AI company does: a field of small model-cubes; they all turn coral on "doesn't work"
export const Everyone: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const bad = rp(t, b[1], 0.4); const pulse = rp(t, b[0], 0.3) * (1 - rp(t, b[0] + 0.5, 0.5));
  const cells: [number, number][] = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) cells.push([c, r]);
  return <Svg>
    {cells.map(([c, r], i) => { const e = rp(t, 0.05 + i * 0.05, 0.4, EIO); const x = 360 + c * 240 + (r % 2) * 120, y = 300 + r * 210; const a = 46 * e * (1 + 0.18 * pulse);
      const shake = bad > 0 ? Math.sin(t * 40 + i) * 4 * (1 - rp(t, b[1] + 0.4, 0.6)) : 0;
      return <g key={i} transform={`translate(${shake},0)`}><GiantCube7b t={t} x={x} y={y} a={a} n={3} col={bad > 0.5 ? NEG : W(0.85)} draw={e} /></g>; })}
  </Svg>;
};

// bigger — the little cube stays; the GIANT grows out of it (gold lattice). Ends on the "?" hook.
export const Bigger: React.FC<{ t: number; q: number }> = ({ t, q }) => {
  const g = rp(t, 0.0, 0.9, EZ); const a = lerp(40, 280, g); const n = Math.round(lerp(2, 10, g));
  return <Svg>
    <GiantCube7b t={t} x={540} y={760} a={30} n={2} col={TEAL} />
    <GiantCube7b t={t} x={lerp(560, 900, g)} y={lerp(740, 520, g)} a={a} n={n} />
    <QMark t={t} at={q} x={1470} y={440} size={300} fs={false} />
  </Svg>;
};

