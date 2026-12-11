// Carry v3 · 01_cold — the impossible question. Two identical +1/−1 machines on the same exchange; the greedy one (coral) collects
// 23.2 %/yr of rent and loses −15.3 %/yr; the boring one (mint) makes 9.5 %/yr with 8 of 8 positive years. Then the offer and the open loop.
// Exports <Machine> (the trade, reused in 02) and <OfferHit> (carry3 Offer + shock rings).
import React from "react";
import { Svg, L, Hero, P, poly, W15, W30, W55, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, TEAL, GOLD } from "../../gpt2/hooks";
import { Logo } from "../../gpt2/media";
import { BACK, Glow } from "../../carry2/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { Offer } from "../story";
import { SRC } from "../data";

export const noise = (t: number, k = 1) => Math.sin(t * 61.7 * k) * Math.sin(t * 23.1 + k);
const pctS = (v: number, d = 1) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}%`;
const LIN = (x: number) => x;
/** Shock rings that start at r0 (outside the number/figure they celebrate). */
export const Burst: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number; r0?: number; R?: number }> = ({ x, y, t, at, c = C.peach, n = 3, r0 = 200, R = 240 }) => <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={r0 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;

const gearPath = (r: number, n = 9) => Array.from({ length: n * 2 }, (_, k) => { const a = (k / (n * 2)) * Math.PI * 2; const rr = k % 2 ? r * 0.78 : r; const a2 = a + Math.PI / (n * 2);
  return `${k ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)} L${(Math.cos(a2) * rr).toFixed(1)},${(Math.sin(a2) * rr).toFixed(1)}`; }).join(" ") + "Z";

/** THE MACHINE: long spot (+1 coin) + short perp (−1 block) = Δ 0. `fill` 0..1 = the legs snap in; `run` spins the gears; `glitch` 0..1 breaks it. */
const MachineBody: React.FC<{ col: string; fill: number; t: number; run: number; glow?: number }> = ({ col, fill, t, run, glow = 0 }) => {
  const f1 = c01(fill * 2), f2 = c01(fill * 2 - 0.6); const g = run * t * 2.2;
  return <g>
    <g transform={`translate(-130,-152) rotate(${g * 57})`}><path d={gearPath(30)} fill="rgba(4,9,13,0.8)" stroke={col} strokeWidth={3} /><circle r={8} fill={col} /></g>
    <g transform={`translate(-80,-160) rotate(${-g * 76})`}><path d={gearPath(22, 7)} fill="rgba(4,9,13,0.8)" stroke={col} strokeWidth={3} /><circle r={6} fill={col} /></g>
    <path d="M-48,-150 L-82,-206 L82,-206 L48,-150" fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={4} strokeLinejoin="round" />
    {glow > 0 && <rect x={-212} y={-162} width={424} height={324} rx={44} fill="none" stroke={col} strokeOpacity={0.5 * glow} strokeWidth={10} />}
    <rect x={-200} y={-150} width={400} height={300} rx={36} fill="rgba(4,9,13,0.72)" stroke={col} strokeWidth={5} />
    {/* left chamber: long spot */}
    <circle cx={-90} cy={-14} r={66} fill="none" stroke={W30} strokeWidth={2} strokeDasharray="4 7" />
    <g transform={`translate(-90,${-14 - 120 * (1 - f1)}) scale(${0.4 + 0.6 * f1})`} opacity={f1}>
      <circle r={54} fill={col} fillOpacity={0.22} stroke="#fff" strokeWidth={4} />
      <text y={17} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={50} fontWeight={500}>+1</text></g>
    {/* right chamber: short perp */}
    <rect x={32} y={-80} width={120} height={132} rx={16} fill="none" stroke={W30} strokeWidth={2} strokeDasharray="4 7" />
    <g transform={`translate(${92 + 140 * (1 - f2)},-14)`} opacity={f2}>
      <rect x={-50} y={-56} width={100} height={112} rx={12} fill={col} fillOpacity={0.22} stroke="#fff" strokeWidth={4} />
      <text y={17} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={50} fontWeight={500}>−1</text></g>
    <line x1={-170} x2={170} y1={80} y2={80} stroke={W30} strokeWidth={2} />
    <text y={128} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={38} fontWeight={400} opacity={c01(fill * 2 - 1)}>Δ = 0</text>
  </g>;
};
export const Machine: React.FC<{ x: number; y: number; s?: number; col?: string; fill?: number; t: number; run?: number; glitch?: number; glow?: number; o?: number }> = ({ x, y, s = 1, col = C.peach, fill = 1, t, run = 1, glitch = 0, glow = 0, o = 1 }) => {
  const n1 = noise(t, 1), n2 = noise(t, 2.3); const flick = ((Math.floor(t * 30) * 7919) % 13) < 6;
  return <g opacity={o}>
    {glitch > 0 && <g transform={`translate(${x + glitch * 30 * n1},${y + glitch * 8 * n2}) scale(${s})`} opacity={0.45 * glitch}><MachineBody col={TEAL} fill={fill} t={t} run={run} /></g>}
    {glitch > 0 && <g transform={`translate(${x - glitch * 24 * n2},${y - glitch * 6 * n1}) scale(${s})`} opacity={0.3 * glitch}><MachineBody col="#fff" fill={fill} t={t} run={run} /></g>}
    <g transform={`translate(${x + glitch * 8 * n2},${y}) scale(${s})`}><MachineBody col={col} fill={fill} t={t} run={run} glow={glow} /></g>
    {glitch > 0 && flick && [0, 1, 2, 3].map((k) => { const q = rng(Math.floor(t * 30) * 5 + k + 3); q(); const yy = y + (q() - 0.5) * 300 * s; const hh = 6 + q() * 18; const ox = (q() - 0.5) * 90 * glitch;
      return <rect key={k} x={x - 210 * s + ox} y={yy} width={420 * s} height={hh} fill={col} opacity={0.55 * glitch} />; })}
  </g>;
};

/** Centered HTML logo with a slam (scale from big → 1). */
const LogoSlam: React.FC<{ slug: string; x: number; y: number; h: number; k: number; o?: number }> = ({ slug, x, y, h, k, o = 1 }) =>
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${Math.max(0.01, k)})`, opacity: o * c01(k * 1.5) }}><Logo slug={slug} h={h} /></div>;

// ── q1 · "Two trades. Same machine. Same exchange.": k=0 two machines slam together; k=1 their legs snap in, in sync (+1 / −1, Δ 0);
//        k=2 the Binance logo slams down between them, cables to both.
export const Twins: React.FC<{ t: number; k: 0 | 1 | 2 }> = ({ t, k }) => {
  const slam = k === 0 ? rp(t, 0, 0.42, BACK) : 1; const xl = lerp(-420, 560, slam), xr = lerp(2340, 1360, slam), y = 600, s = 1.05;
  const fill = k === 0 ? 0 : k === 1 ? rp(t, 0.15, 0.6, EIO) : 1; const eq = k === 0 ? rp(t, 0.35, 0.35, BACK) : 1; const lg = k === 2 ? rp(t, 0.05, 0.4, BACK) : 0;
  const top = y - 206 * s; const cable = (x: number) => `M960,250 C960,${top - 60} ${x},${top - 120} ${x},${top}`;
  return <><Svg>
    <defs><Glow id="tw-g" s={8} /></defs>
    {k === 2 && [xl, xr].map((x, i) => <g key={i}>
      <path d={cable(x)} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="7 8" opacity={c01(lg)} />
      {lg >= 1 && [0, 1, 2].map((j) => { const p = ((t - 0.4) * 1.3 + j / 3) % 1; const u = p, m = 1 - u; const px = m * m * m * 960 + 3 * m * m * u * 960 + 3 * m * u * u * x + u * u * u * x; const py = m * m * m * 250 + 3 * m * m * u * (top - 60) + 3 * m * u * u * (top - 120) + u * u * u * top;
        return <circle key={j} cx={px} cy={py} r={7} fill={C.peach} filter="url(#tw-g)" />; })}
    </g>)}
    <Machine x={xl} y={y} s={s} t={t} fill={fill} run={k === 0 ? 0.3 : 1} />
    <Machine x={xr} y={y} s={s} t={t} fill={fill} run={k === 0 ? 0.3 : 1} />
    <g opacity={rp(t, k === 0 ? 0.3 : 0, 0.3)}><Hero x={xl} y={y + 250} s="1" size={64} a="middle" c={C.peach} /><Hero x={xr} y={y + 250} s="2" size={64} a="middle" c={C.peach} /></g>
    <g filter="url(#tw-g)"><g transform={`translate(960,${y - 10}) scale(${eq})`}>{[-22, 22].map((dy) => <rect key={dy} x={-60} y={dy - 8} width={120} height={16} rx={8} fill={C.peach} />)}</g></g>
    {k === 0 && <><Rings x={960} y={y} t={t} at={0.36} R={560} n={4} /><Rays x={960} y={y} t={t} at={0.36} n={20} /></>}
    {k === 1 && [0.2, 0.5].map((a) => <Rings key={a} x={960} y={y} t={t} at={a} n={1} R={260} />)}
    {k === 2 && <Rings x={960} y={200} t={t} at={0.3} R={420} n={3} />}
  </Svg>{k === 2 && <LogoSlam slug="binance" x={960} y={200} h={84} k={lerp(2.2, 1, lg) * c01(lg * 3)} />}</>;
};

// ── q2 · "The first collected twenty-three percent a year in rent": the first machine turns coral; rent pours in; counter → 23.2 %; "rent" stamps.
const DROPS = (() => { const q = rng(232); return Array.from({ length: 70 }, () => [120 + q() * 900, q(), 0.7 + q() * 0.6] as const); })();
export const RentPour: React.FC<{ t: number; bCollect: number; b23: number; bRent: number }> = ({ t, bCollect, b23, bRent }) => {
  const mx = 560, my = 640, ms = 1.22; const z = rp(t, 0, 0.45, BACK); const fx = mx, fy = my - 206 * ms; const flow = rp(t, bCollect, 0.4);
  const cnt = rp(t, b23, 0.6, EIO); const pulse = c01(1 - (t - b23 - 0.6) / 0.5) * (t > b23 + 0.6 ? 1 : 0); const stamp = rp(t, bRent, 0.35, BACK);
  return <Svg>
    <defs><Glow id="rp-g" s={7} /></defs>
    {flow > 0 && DROPS.map(([x0, ph, sp], i) => { const p = ((t - bCollect) * sp * 0.9 + ph) % 1; const e = c01((t - bCollect) * 2 - ph * 0.6); if (e <= 0) return null;
      const bz = (u: number) => { const m = 1 - u; return [m * m * x0 + 2 * m * u * lerp(x0, fx, 0.7) + u * u * fx, m * m * 40 + 2 * m * u * 120 + u * u * (fy - 30)] as const; };
      const [hx, hy] = bz(p), [qx, qy] = bz(Math.max(0, p - 0.08));
      return <g key={i} opacity={e * (p < 0.92 ? 1 : (1 - p) / 0.08)}><line x1={qx} y1={qy} x2={hx} y2={hy} stroke={NEG} strokeWidth={3} strokeLinecap="round" opacity={0.55} /><circle cx={hx} cy={hy} r={6} fill={i % 4 ? NEG : C.peach} /></g>; })}
    <Machine x={mx} y={my} s={ms * (0.85 + 0.15 * z)} col={NEG} t={t} glow={flow * (0.5 + 0.5 * Math.sin(t * 9))} />
    {flow > 0 && [0, 1, 2].map((w) => { const e = ((t - bCollect) * 1.2 + w / 3) % 1; return <circle key={w} cx={fx} cy={fy - 20} r={20 + 120 * e} fill="none" stroke={NEG} strokeWidth={3} opacity={(1 - e) * 0.6} />; })}
    <g opacity={c01(cnt * 4)} transform={`translate(1390,560) scale(${1 + 0.08 * pulse})`}><Hero x={0} y={0} s={`${(SRC.gFunding * cnt).toFixed(1)}%`} size={230} a="middle" c={NEG} /></g>
    <g opacity={rp(t, b23 + 0.3)}><L x={1390} y={640} s="a year" size={40} c="#fff" w={300} /></g>
    <Burst x={1390} y={490} t={t} at={b23 + 0.6} c={NEG} r0={330} R={300} n={3} />
    {stamp > 0 && <g transform={`translate(1390,780) scale(${lerp(2.2, 1, c01(stamp))}) rotate(${-6 * c01(stamp)})`} opacity={c01(stamp * 2)}><Tag x={0} y={0} s="rent" bg={NEG} size={52} /></g>}
    <Rings x={1390} y={770} t={t} at={bRent + 0.2} c={NEG} R={260} n={2} />
  </Svg>;
};

// ── q3 · "The second made nine and a half": the coral one (23.2 % held) steps aside; the mint machine slides in; counter → 9.5 %.
export const MintMade: React.FC<{ t: number; bMade: number }> = ({ t, bMade }) => {
  const sl = rp(t, 0, 0.5, BACK); const cnt = rp(t, bMade, 0.48, EIO); const run = rp(t, 0.3, 1.6, EIO);
  const lx0 = 1010, lx1 = 1800, ly = 320; const line = Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [lerp(lx0, lx1, u), ly - 90 * (1 - Math.exp(-u * 2.6)) + 4 * Math.sin(u * 30)] as const; }).slice(0, Math.max(2, Math.round(run * 60)));
  return <Svg>
    <defs><Glow id="mm-g" s={8} /></defs>
    <g opacity={0.75}><Machine x={420} y={430} s={0.78} col={NEG} t={t} /><Hero x={420} y={760} s={`${SRC.gFunding.toFixed(1)}%`} size={110} a="middle" c={NEG} /><L x={420} y={820} s="rent a year" size={32} c={W55} /></g>
    <line x1={860} x2={860} y1={180} y2={880} stroke={W15} strokeWidth={2} strokeDasharray="4 10" />
    <g transform={`translate(${lerp(900, 0, sl)},0)`}>
      <Machine x={1330} y={520} s={0.9} col={POS} t={t} glow={0.4} />
      <path d={poly(line)} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" filter="url(#mm-g)" />
    </g>
    <g opacity={c01(cnt * 4)}><Hero x={1330} y={880} s={`${(SRC.cagr * cnt).toFixed(1)}%`} size={150} a="middle" c={POS} /></g>
    <g opacity={rp(t, bMade + 0.3)}><L x={1330} y={940} s="a year" size={32} c="#fff" /></g>
    <Burst x={1330} y={830} t={t} at={bMade + 0.48} c={POS} r0={220} R={260} n={3} />
  </Svg>;
};

// ── q4 · "The first …": the coral machine breaks — RGB split, cracks, shake.
export const Break: React.FC<{ t: number }> = ({ t }) => {
  const g = 0.4 + 0.6 * rp(t, 0.05, 0.25); const shake = 16 * Math.exp(-t * 3) ; const cr = rp(t, 0.12, 0.35, EIO); const q = rng(15);
  const cracks = Array.from({ length: 7 }, (_, k) => { const a = -Math.PI / 2 + (k - 3) * 0.5 + (q() - 0.5) * 0.3; const L1 = 180 + q() * 260; const p1 = P(960, 600, L1 * 0.45 * cr, a + (q() - 0.5) * 0.5), p2 = P(960, 600, L1 * cr, a);
    return `M960,600 L${p1[0]},${p1[1]} L${p2[0]},${p2[1]}`; });
  return <Svg>
    <defs><Glow id="bk-g" s={9} /></defs>
    <g transform={`translate(${shake * noise(t, 3)},${shake * noise(t, 5)})`}>
      <Machine x={960} y={600} s={1.4} col={NEG} t={t} glitch={g} run={2} />
      {cracks.map((d, k) => <path key={k} d={d} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" filter="url(#bk-g)" opacity={0.85} />)}
      {[[-10, TEAL, 0.5], [10, "#fff", 0.35]].map(([dx, c, o], k) => <g key={k} opacity={(o as number) * g}><Hero x={960 + (dx as number) * noise(t, 1.7 + k)} y={250} s={`${SRC.gFunding.toFixed(1)}%`} size={130} a="middle" c={c as string} /></g>)}
      <Hero x={960} y={250} s={`${SRC.gFunding.toFixed(1)}%`} size={130} a="middle" c={NEG} />
    </g>
    <Rings x={960} y={600} t={t} at={0.05} c={NEG} R={620} n={4} /><Rays x={960} y={600} t={t} at={0.05} c={NEG} n={22} r0={300} r1={260} />
  </Svg>;
};

// ── "lost fifteen percent a year": the coral line dives off the 23.2 % shelf; counter → −15.3 % / yr; the mint 9.5 % line stays calm above.
export const Dive: React.FC<{ t: number; b15: number }> = ({ t, b15 }) => {
  const x0 = 180, x1 = 1270, y0 = 330, y1 = 860; const dr = rp(t, 0.02, 0.9, EIO); const n = 110;
  const all = Array.from({ length: n }, (_, i) => { const u = i / (n - 1); const st = Math.floor(u * 12) / 12; const up = u < 0.12 ? -70 * Math.sin((u / 0.12) * Math.PI / 2) : -70 + 70 * c01((u - 0.12) * 6);
    return [lerp(x0, x1, u), y0 + up + (y1 - y0) * Math.pow(c01((lerp(u, st, 0.55) - 0.1) / 0.9), 1.1) + 9 * noise(i * 0.37, 2)] as const; });
  const pts = all.slice(0, Math.max(2, Math.floor(dr * n))); const tip = pts[pts.length - 1]; const cnt = rp(t, b15, 0.48, EIO); const landed = cnt >= 1;
  const mint = Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [lerp(x0, x1, u), 200 - 50 * (1 - Math.exp(-u * 2.6)) + 3 * Math.sin(u * 30)] as const; });
  const shake = landed ? 10 * Math.exp(-(t - b15 - 0.48) * 5) : 0;
  return <Svg>
    <defs><Glow id="dv-g" s={7} /><linearGradient id="dv-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={NEG} stopOpacity={0.02} /><stop offset="1" stopColor={NEG} stopOpacity={0.35} /></linearGradient></defs>
    <path d={poly(mint)} fill="none" stroke={POS} strokeWidth={4} opacity={0.8} filter="url(#dv-g)" /><L x={x1 + 24} y={160} s={`${SRC.cagr.toFixed(1)}%`} a="start" size={40} c={POS} w={400} />
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W30} strokeWidth={2} strokeDasharray="5 8" />
    <g transform={`translate(${shake * noise(t, 3)},${shake * noise(t, 5)})`}>
      <path d={`${poly(pts)} L${tip[0]},${y0} L${x0},${y0} Z`} fill="url(#dv-a)" />
      <path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={6} strokeLinejoin="round" filter="url(#dv-g)" />
      <circle cx={tip[0]} cy={tip[1]} r={13} fill="#fff" />
      <g opacity={c01(cnt * 4)}><Hero x={1600} y={560} s={`−${(Math.abs(SRC.gNet) * cnt).toFixed(1)}%`} size={170} a="middle" c={NEG} /></g>
      <g opacity={rp(t, b15 + 0.2)}><L x={1600} y={630} s="a year" size={40} c="#fff" w={300} /></g>
    </g>
    <Burst x={1600} y={500} t={t} at={b15 + 0.48} c={NEG} r0={300} R={260} n={3} />
  </Svg>;
};

// ── q5 · "The second?": the mint machine glows; a giant "?" slams beside it.
export const SecondQ: React.FC<{ t: number }> = ({ t }) => {
  const q = rp(t, 0.08, 0.4, BACK); const pulse = 1 + 0.05 * Math.sin(t * 7);
  return <Svg>
    <defs><Glow id="sq-g" s={10} /></defs>
    <Machine x={700} y={560} s={1.25} col={POS} t={t} glow={0.6 + 0.4 * Math.sin(t * 6)} />
    <g filter="url(#sq-g)"><g transform={`translate(1360,560) scale(${Math.max(0.01, q) * pulse})`}><text y={160} textAnchor="middle" fill={C.peach} fillOpacity={0.16} stroke={C.peach} strokeWidth={6} fontFamily={display} fontWeight={300} fontSize={480}>?</text></g></g>
    <Rings x={1360} y={520} t={t} at={0.1} R={520} n={4} /><Rays x={1360} y={520} t={t} at={0.1} n={18} r0={220} r1={220} />
  </Svg>;
};

// ── "Not one losing year": 8 mint year blocks pop up (exact yearly returns), every one positive, each gets a check.
const Check: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 22 }) => k <= 0 ? null : <g transform={`translate(${x},${y}) scale(${k})`}>
  <circle r={r} fill={POS} /><path d={`M${-r * 0.45},${r * 0.04} L${-r * 0.12},${r * 0.4} L${r * 0.5},${-r * 0.36}`} fill="none" stroke="#0A0A0A" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" /></g>;
export const EightYears: React.FC<{ t: number }> = ({ t }) => {
  const X0 = 330, DX = 180, YB = 740, K = 14;
  return <Svg>
    <line x1={X0 - 110} x2={X0 + 7 * DX + 110} y1={YB} y2={YB} stroke={W55} strokeWidth={2} />
    {SRC.years.map(([y, v], i) => { const e = rp(t, 0.04 + i * 0.07, 0.45, BACK); const h = Math.max(10, v * K) * e; const x = X0 + i * DX; const s0 = c01((t - 0.04 - i * 0.07) / 0.5); const ck = rp(t, 0.6 + i * 0.05, 0.3, BACK);
      const yr = y.replace("*", "").replace(" YTD", "");
      return <g key={y}>
        {s0 > 0 && s0 < 1 && <ellipse cx={x} cy={YB} rx={30 + 100 * s0} ry={8 + 22 * s0} fill="none" stroke={POS} strokeWidth={3} opacity={1 - s0} />}
        <rect x={x - 54} y={YB - h} width={108} height={h} rx={8} fill={POS} opacity={0.9} />
        <L x={x} y={YB - h - 20} s={pctS(v)} size={36} c="#fff" o={c01(e)} w={400} />
        <L x={x} y={YB + 44} s={yr} size={30} c="#fff" o={0.9} />
        {y.includes("YTD") && <L x={x} y={YB + 76} s="YTD" size={22} o={0.7} />}
        <Check x={x} y={YB + 124} k={ck} r={22} />
      </g>; })}
  </Svg>;
};

// ── the offer: carry3's <Offer> + a shock ring on the item being named.
const OX = [330, 750, 1170, 1590];
export const OfferHit: React.FC<{ t: number; on: number[]; foc: [number, number][] }> = ({ t, on, foc }) => {
  let f: number | undefined; foc.forEach(([b, i]) => { if (t >= b) f = i; });
  return <>
    <Offer t={t} on={on} focus={f} />
    <Svg>{on.map((b, i) => { const e = c01((t - b) / 0.6); return e > 0 && e < 1 ? <circle key={`o${i}`} cx={OX[i]} cy={470} r={60 + 160 * e} fill="none" stroke={C.peach} strokeWidth={3} opacity={1 - e} /> : null; })}
      {foc.map(([b, k]) => { const e = c01((t - b) / 0.7); return e > 0 && e < 1 ? <g key={`f${k}${b}`}><circle cx={OX[k]} cy={470} r={135 + 150 * e} fill="none" stroke={k === 3 ? POS : C.peach} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /><circle cx={OX[k]} cy={470} r={135 + 80 * e} fill="none" stroke="#fff" strokeWidth={2} opacity={(1 - e) * 0.6} /></g> : null; })}</Svg>
  </>;
};

// ── o1 "the machine": one big machine assembles: +1 spot drops in, −1 perp slides in, Δ = 0 lights; tags on the legs.
export const MachineBig: React.FC<{ t: number }> = ({ t }) => {
  const f = rp(t, 0.05, 0.6, EIO); const z = rp(t, 0, 0.4, BACK);
  return <Svg>
    <Machine x={960} y={560} s={1.5 * (0.85 + 0.15 * z)} t={t} fill={f} run={1.5} glow={0.3} />
    <g opacity={rp(t, 0.35)}><Tag x={960 - 90 * 1.5} y={900} s="long spot" bg={POS} size={30} /><Tag x={960 + 92 * 1.5} y={900} s="short perp" bg={NEG} size={30} /></g>
    <Burst x={960} y={560} t={t} at={0.55} r0={330} R={300} n={3} />
  </Svg>;
};

// ── o2 "the autopsy of the greedy one": the greedy coral line lies on a slab; the villain price tag hangs on its peak; a lens sweeps it.
export const PriceTag: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; stamp?: string }> = ({ x, y, s = 1, t, o = 1, stamp }) => {
  const sw = 7 * Math.sin(t * 2.4);
  return <g opacity={o} transform={`translate(${x},${y}) rotate(${sw}) scale(${s})`}>
    <path d="M0,0 C-10,24 -6,40 0,52" fill="none" stroke="#fff" strokeWidth={2.5} />
    <g transform="translate(0,52)"><path d="M-46,22 L0,-2 L46,22 L46,128 L-46,128 Z" fill="rgba(4,9,13,0.75)" stroke={NEG} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={0} cy={20} r={7} fill="none" stroke={NEG} strokeWidth={3} />
      <text y={98} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={stamp ? 22 : 56} fontWeight={500}>{stamp ?? "%"}</text></g>
  </g>;
};
const GREEDY = Array.from({ length: 120 }, (_, i) => { const u = i / 119; return 0.55 + 0.25 * Math.sin(u * 9) * (1 - u) + 0.22 * Math.exp(-(((u - 0.18) / 0.06) ** 2)) - 0.95 * u * u + 0.04 * Math.sin(u * 47); });
export const Autopsy: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 260, x1 = 1660, yT = 250, yB = 640; const X = (i: number) => lerp(x0, x1, i / (GREEDY.length - 1)); const Y = (v: number) => lerp(yB, yT, (v + 0.45) / 1.35);
  const dr = rp(t, 0, 0.5, EIO); const pts = GREEDY.map((v, i) => [X(i), Y(v)] as const).slice(0, Math.max(2, Math.round(dr * GREEDY.length)));
  const pk = GREEDY.reduce((m, v, i) => (v > GREEDY[m] ? i : m), 0); const lu = rp(t, 0.25, 0.95, EIO); const li = Math.round(lerp(8, 112, lu)); const lx = X(li), ly = Y(GREEDY[li]);
  const cut = rp(t, 0.3, 0.8, LIN);
  return <Svg>
    <defs><Glow id="au-g" s={7} /><clipPath id="au-lens"><circle cx={lx} cy={ly} r={110} /></clipPath></defs>
    <rect x={200} y={720} width={1520} height={34} rx={12} fill="rgba(255,255,255,0.08)" stroke={W30} strokeWidth={2} />
    <line x1={300} x2={300} y1={754} y2={860} stroke={W30} strokeWidth={6} /><line x1={1620} x2={1620} y1={754} y2={860} stroke={W30} strokeWidth={6} />
    <path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={6} strokeLinejoin="round" filter="url(#au-g)" />
    {cut > 0 && <path d={poly(GREEDY.slice(0, Math.max(2, Math.round(cut * GREEDY.length))).map((v, i) => [X(i), Y(v) + 26] as const))} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="10 8" opacity={0.85} />}
    <PriceTag x={X(pk)} y={Y(GREEDY[pk]) - 8} s={1.1} t={t} o={rp(t, 0.15, 0.3)} />
    {lu > 0 && <g>
      <g clipPath="url(#au-lens)"><circle cx={lx} cy={ly} r={110} fill="rgba(4,9,13,0.55)" /><g transform={`translate(${lx},${ly}) scale(1.8) translate(${-lx},${-ly})`}><path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={5} /></g></g>
      <circle cx={lx} cy={ly} r={110} fill="none" stroke="#fff" strokeWidth={5} />
      <line x1={lx + 78} y1={ly + 78} x2={lx + 150} y2={ly + 150} stroke="#fff" strokeWidth={16} strokeLinecap="round" />
    </g>}
  </Svg>;
};

// ── o3 "the one number to check before you start": a gauge whose needle hunts, then settles; its readout is still a "?".
export const Gauge: React.FC<{ t: number; bCheck: number }> = ({ t, bCheck }) => {
  const cx = 960, cy = 700, R = 380; const e = rp(t, 0, 0.45, BACK); const settle = rp(t, bCheck, 0.6, EIO);
  const a = Math.PI * (1.5 + 0.42 * Math.sin(t * 5.2) * (1 - settle) * c01(t * 3) - 0.04 * settle);
  const [nx, ny] = P(cx, cy, R - 60, a); const arc = (r: number, a0: number, a1: number) => { const [x0, y0] = P(cx, cy, r, a0), [x1, y1] = P(cx, cy, r, a1); return `M${x0},${y0} A${r} ${r} 0 0 1 ${x1},${y1}`; };
  return <Svg>
    <defs><Glow id="ga-g" s={8} /></defs>
    <g transform={`translate(${cx},${cy}) scale(${Math.max(0.01, e)}) translate(${-cx},${-cy})`}>
      <path d={arc(R, Math.PI, Math.PI * 1.5)} fill="none" stroke={NEG} strokeOpacity={0.6} strokeWidth={22} />
      <path d={arc(R, Math.PI * 1.5, Math.PI * 2)} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={22} />
      {Array.from({ length: 41 }, (_, k) => { const aa = Math.PI + (k / 40) * Math.PI; const [x0, y0] = P(cx, cy, R - 30, aa), [x1, y1] = P(cx, cy, R - (k % 5 ? 46 : 64), aa);
        return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeOpacity={k % 5 ? 0.4 : 0.8} strokeWidth={k % 5 ? 2 : 4} />; })}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#fff" strokeWidth={9} strokeLinecap="round" filter="url(#ga-g)" />
      <circle cx={cx} cy={cy} r={24} fill={C.peach} />
      <rect x={cx - 90} y={cy + 50} width={180} height={120} rx={18} fill="rgba(4,9,13,0.7)" stroke={C.peach} strokeWidth={3} />
      <Hero x={cx} y={cy + 145} s="?" size={100} a="middle" c={C.peach} />
    </g>
    <Burst x={cx} y={cy} t={t} at={bCheck + 0.6} r0={400} R={200} n={2} />
  </Svg>;
};

// ── "for people who'd rather not code": a relaxed person, the plug in its socket; </> and the keyboard get struck out on "code".
export const NoCode: React.FC<{ t: number; bCode: number }> = ({ t, bCode }) => {
  const p = rp(t, 0, 0.45, BACK); const code = rp(t, 0.1, 0.4, BACK); const strike = rp(t, bCode, 0.3, EIO); const on = rp(t, 0.35, 0.3);
  return <Svg>
    <defs><Glow id="nc-g" s={8} /></defs>
    <g transform={`translate(470,560) scale(${Math.max(0.01, p)})`}>
      <circle cx={0} cy={-150} r={72} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={5} />
      <path d="M-150,150 C-150,10 -80,-50 0,-50 C80,-50 150,10 150,150" fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={5} />
      <path d="M-28,-140 q10,10 20,0 M8,-140 q10,10 20,0" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <path d="M-24,-112 q24,20 48,0" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    </g>
    {/* plug in socket, glowing */}
    <g transform="translate(470,860)" opacity={on}>
      <rect x={10} y={-40} width={70} height={80} rx={14} fill="none" stroke="#fff" strokeWidth={3} />
      <rect x={-80} y={-30} width={64} height={60} rx={12} fill={TEAL} fillOpacity={0.3} stroke={TEAL} strokeWidth={4} />
      <line x1={-16} x2={26} y1={-12} y2={-12} stroke={TEAL} strokeWidth={8} strokeLinecap="round" /><line x1={-16} x2={26} y1={12} y2={12} stroke={TEAL} strokeWidth={8} strokeLinecap="round" />
      <circle cx={62} cy={-26} r={7} fill={POS} filter="url(#nc-g)" />
    </g>
    <g opacity={c01(code) * (1 - 0.45 * strike)} transform={`translate(1330,500) scale(${0.6 + 0.4 * code})`}>
      <text y={-70} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={170}>{"</>"}</text>
      {Array.from({ length: 30 }, (_, k) => <rect key={k} x={-300 + (k % 10) * 60 + (Math.floor(k / 10) * 20)} y={40 + Math.floor(k / 10) * 60} width={50} height={50} rx={8} fill="none" stroke="#fff" strokeWidth={3} />)}
    </g>
    {strike > 0 && <g><line x1={980} y1={760} x2={lerp(980, 1690, strike)} y2={lerp(760, 250, strike)} stroke={NEG} strokeWidth={14} strokeLinecap="round" />
      <line x1={980} y1={250} x2={lerp(980, 1690, c01(strike * 1.3 - 0.3))} y2={lerp(250, 760, c01(strike * 1.3 - 0.3))} stroke={NEG} strokeWidth={14} strokeLinecap="round" /></g>}
    <g opacity={rp(t, bCode + 0.2)}><Tag x={1330} y={880} s="no code" size={34} /></g>
    <Burst x={1330} y={500} t={t} at={bCode + 0.1} c={NEG} r0={360} R={240} n={2} />
  </Svg>;
};

// ── loop "But first: who pays twenty-three percent a year, and why?": 23.2 % slams in; a ring of faceless payers feeds it; on "who" each gets a "?".
export const WhoPays: React.FC<{ t: number; bWho: number }> = ({ t, bWho }) => {
  const z = rp(t, 0.05, 0.4, BACK); const N = 14; const qq = rp(t, bWho, 0.35, BACK);
  return <Svg>
    <defs><Glow id="wp-g" s={8} /></defs>
    {Array.from({ length: N }, (_, k) => { const a = -Math.PI / 2 + (k / N) * Math.PI * 2 + 0.11; const x = 960 + Math.cos(a) * 760, y = 500 + Math.sin(a) * 370; const e = rp(t, 0.15 + k * 0.03, 0.35, BACK);
      const flow = ((t * 1.1 + k * 0.17) % 1); const fx = lerp(x, 960, flow * 0.62), fy = lerp(y, 500, flow * 0.62);
      return <g key={k} opacity={c01(e)}>
        <line x1={x} y1={y} x2={lerp(x, 960, 0.62)} y2={lerp(y, 500, 0.62)} stroke={NEG} strokeOpacity={0.3} strokeWidth={2} strokeDasharray="4 8" />
        {e >= 1 && <circle cx={fx} cy={fy} r={6} fill={NEG} opacity={1 - flow} />}
        <g transform={`translate(${x},${y}) scale(${e})`}><circle cy={-26} r={16} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} /><path d="M-26,26 C-26,-2 -14,-8 0,-8 C14,-8 26,-2 26,26 Z" fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} />
          {qq > 0 && <g transform={`translate(0,-62) scale(${qq})`}><text y={14} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={42} fontWeight={500}>?</text></g>}</g>
      </g>; })}
    <g filter="url(#wp-g)"><g transform={`translate(960,560) scale(${Math.max(0.01, z)})`}><Hero x={0} y={0} s={`${SRC.gFunding.toFixed(1)}%`} size={250} a="middle" c={NEG} /></g></g>
    <g opacity={rp(t, 0.35)}><L x={960} y={640} s="a year" size={42} c="#fff" w={300} /></g>
    <Burst x={960} y={480} t={t} at={0.1} c={NEG} r0={340} R={420} n={4} /><Rays x={960} y={480} t={t} at={0.1} c={NEG} n={22} r0={300} r1={240} />
  </Svg>;
};

export { BACK, Glow, Rings, Rays, GOLD, W15, W30, W55, pctS };
