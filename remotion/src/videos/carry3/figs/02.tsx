// Carry v3 · 02_setup — quick confession, the cost wall, millions of combinations, coin flip, the undertaker with a spreadsheet,
// "cash and carry" on the machine, the twin run (greedy / boring), the six-question roadmap intro, and the bet (both die before Q4).
import React from "react";
import { Svg, L, Hero, poly, W15, W30, W55, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, TEAL } from "../../gpt2/hooks";
import { Logo } from "../../gpt2/media";
import { Roadmap } from "../story";
import { SRC } from "../data";
import { Machine, BACK, Glow, Rings, Rays, Burst, noise } from "./01";

const nrm = (q: () => number) => Math.sqrt(-2 * Math.log(q() + 1e-9)) * Math.cos(2 * Math.PI * q());

// ── "Quick confession": a confessional grille draws itself shut over a peach backtest line that rises … and bends down.
export const Confess: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, top = 170, bot = 880, hw = 330; const win = `M${cx - hw},${bot} L${cx - hw},${top + hw} A${hw} ${hw} 0 0 1 ${cx + hw},${top + hw} L${cx + hw},${bot} Z`;
  const g = rp(t, 0.05, 0.8, EIO); const n = 26; const dr = rp(t, 0.1, 1.0, EIO);
  const line = Array.from({ length: 80 }, (_, i) => { const u = i / 79; return [lerp(cx - hw + 30, cx + hw - 30, u), 700 - 360 * Math.sin(Math.min(1, u / 0.7) * Math.PI / 2) + (u > 0.7 ? 900 * (u - 0.7) * (u - 0.7) * 4 : 0) + 8 * Math.sin(u * 40)] as const; });
  return <Svg>
    <defs><Glow id="cf-g" s={9} /><clipPath id="cf-w"><path d={win} /></clipPath></defs>
    <path d={`M${cx},0 L${cx - 520},${bot} L${cx + 520},${bot} Z`} fill={C.peach} opacity={0.05} />
    <g clipPath="url(#cf-w)">
      <path d={poly(line.slice(0, Math.max(2, Math.round(dr * 80))))} fill="none" stroke={C.peach} strokeWidth={6} filter="url(#cf-g)" />
      {Array.from({ length: n }, (_, k) => { const e = c01(g * 1.6 - (k / n) * 0.6); const off = -900 + k * 70; return <g key={k} opacity={0.9}>
        <line x1={cx + off} y1={bot} x2={cx + off + 760 * e} y2={bot - 760 * e} stroke="#fff" strokeOpacity={0.45} strokeWidth={4} />
        <line x1={cx - off} y1={bot} x2={cx - off - 760 * e} y2={bot - 760 * e} stroke="#fff" strokeOpacity={0.45} strokeWidth={4} /></g>; })}
    </g>
    <path d={win} fill="none" stroke={C.peach} strokeWidth={6} />
    <line x1={cx - hw - 80} x2={cx + hw + 80} y1={bot} y2={bot} stroke={W55} strokeWidth={3} />
  </Svg>;
};

// ── "the moment real costs touch it": one gorgeous backtest climbs; a cost comb drops on "touch"; the line bends coral and dies.
export const CostTouch: React.FC<{ t: number; bTouch: number }> = ({ t, bTouch }) => {
  const x0 = 200, x1 = 1680, n = 120; const q = rng(77); let w = 0; const base = Array.from({ length: n }, (_, i) => { w = w * 0.85 + nrm(q) * 0.012; return i / (n - 1) + w; });
  const dr = rp(t, 0.0, bTouch, EIO); const hit = rp(t, bTouch, 0.7, EIO); const comb = rp(t, bTouch - 0.25, 0.3, BACK);
  const Y = (v: number) => 820 - v * 540; const k = Math.max(2, Math.round(dr * n * 0.62 + hit * n * 0.38));
  const pts = base.slice(0, k).map((v, i) => { const u = i / (n - 1); const bend = u > 0.6 ? hit * 1.9 * (u - 0.6) * (u - 0.6) / 0.16 * 0.62 : 0; return [lerp(x0, x1, u), Y(v - bend)] as const; });
  const cut = Math.round(n * 0.6); const tip = pts[pts.length - 1]; const cx = lerp(x0, x1, 0.6); const cy = Y(base[cut]);
  return <Svg>
    <defs><Glow id="ct-g" s={8} /></defs>
    <line x1={x0} x2={x1} y1={820} y2={820} stroke={W30} strokeWidth={2} />
    <path d={poly(pts.slice(0, Math.min(cut + 1, pts.length)))} fill="none" stroke={POS} strokeWidth={6} filter="url(#ct-g)" />
    {pts.length > cut + 1 && <path d={poly(pts.slice(cut))} fill="none" stroke={NEG} strokeWidth={6} filter="url(#ct-g)" />}
    {hit >= 1 ? <path d={`M${tip[0] - 16},${tip[1] - 16} l32,32 M${tip[0] + 16},${tip[1] - 16} l-32,32`} stroke={NEG} strokeWidth={7} strokeLinecap="round" /> : <circle cx={tip[0]} cy={tip[1]} r={11} fill="#fff" />}
    {comb > 0 && <g transform={`translate(${cx},${lerp(-200, cy - 40, c01(comb))})`}>
      <rect x={-200} y={-46} width={400} height={30} rx={10} fill={NEG} />
      {Array.from({ length: 11 }, (_, j) => <rect key={j} x={-190 + j * 37} y={-16} width={12} height={34} rx={4} fill={NEG} />)}
      <line x1={0} x2={0} y1={-46} y2={-400} stroke={NEG} strokeWidth={4} />
    </g>}
    <g opacity={c01(comb)}><Tag x={cx - 330} y={Math.max(150, cy - 210)} s="fees" bg={NEG} size={34} /><Tag x={cx + 340} y={Math.max(150, cy - 210)} s="slippage" bg={NEG} size={34} /></g>
    <Burst x={cx} y={cy} t={t} at={bTouch + 0.05} c={NEG} r0={220} R={260} n={3} />
    <g opacity={rp(t, 0.2)}><Tag x={x0 + 130} y={180} s="backtest" bg={POS} size={30} /></g>
  </Svg>;
};

// ── "I'm less a quant than an undertaker with a spreadsheet": tombstones rise, each engraved with a dying curve; the big stone gets a top hat
//    on "undertaker", and on "spreadsheet" its face becomes a spreadsheet of ✗.
const Stone: React.FC<{ x: number; y: number; w: number; h: number; e: number; seed: number }> = ({ x, y, w, h, e, seed }) => {
  const q = rng(seed); let v = 0; const c = Array.from({ length: 16 }, (_, i) => (v += (i < 8 ? 0.12 : -0.2) + (q() - 0.5) * 0.12));
  const hh = h * e; const d = `M${x - w / 2},${y} L${x - w / 2},${y - hh + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w / 2},${y - hh + w / 2} L${x + w / 2},${y} Z`;
  const pts = c.map((u, i) => [x - w * 0.32 + (i / 15) * w * 0.64, y - hh + h * 0.62 - u * h * 0.22] as const);
  return <g><path d={d} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeOpacity={0.75} strokeWidth={3} />
    {e > 0.9 && <><path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={3} /><path d={`M${pts[15][0] - 7},${pts[15][1] - 7} l14,14 M${pts[15][0] + 7},${pts[15][1] - 7} l-14,14`} stroke={NEG} strokeWidth={3} /></>}</g>;
};
export const Undertaker: React.FC<{ t: number; bUnd: number; bSheet: number }> = ({ t, bUnd, bSheet }) => {
  const G = 860; const small: [number, number, number][] = [[250, 0.95, 0.05], [420, 0.8, 0.12], [580, 1.0, 0.2], [1340, 1.0, 0.16], [1500, 0.85, 0.08], [1670, 0.95, 0.24]];
  const back: [number, number][] = [[330, 0.3], [500, 0.36], [1420, 0.28], [1590, 0.4]];
  const big = rp(t, Math.max(0.3, bUnd - 0.5), 0.5, BACK); const hat = rp(t, bUnd, 0.35, EIO); const sheet = rp(t, bSheet - 0.05, 0.4, EIO);
  const bx = 960, bw = 440, bh = 560; const top = G - bh * c01(big);
  return <Svg>
    <defs><Glow id="ut-g" s={8} /></defs>
    {back.map(([x, d], i) => <g key={i} opacity={0.5}><Stone x={x} y={G - 90} w={90} h={140} e={rp(t, d, 0.45, BACK)} seed={60 + i} /></g>)}
    {small.map(([x, s, d], i) => <Stone key={i} x={x} y={G} w={130 * s} h={210 * s} e={rp(t, d, 0.45, BACK)} seed={10 + i} />)}
    <line x1={120} x2={1800} y1={G} y2={G} stroke={W55} strokeWidth={3} />
    {big > 0 && <g>
      <path d={`M${bx - bw / 2},${G} L${bx - bw / 2},${top + bw / 2} A${bw / 2} ${bw / 2} 0 0 1 ${bx + bw / 2},${top + bw / 2} L${bx + bw / 2},${G} Z`} fill="rgba(4,9,13,0.78)" stroke="#fff" strokeWidth={4} />
      <g opacity={1 - sheet}><L x={bx} y={top + 260} s="R.I.P." size={70} c="#fff" w={300} /></g>
      {sheet > 0 && Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, k) => { const x = bx - 170 + k * 85, y = top + 200 + r * 52; const e = c01(sheet * 2.5 - (r * 4 + k) / 24 * 1.5);
        return <g key={`${r}-${k}`} opacity={e}><rect x={x} y={y} width={85} height={52} fill={r === 0 ? "rgba(242,211,190,0.25)" : "none"} stroke="#fff" strokeOpacity={0.6} strokeWidth={1.5} />
          {r > 0 && k === 3 && <path d={`M${x + 30},${y + 14} l24,24 M${x + 54},${y + 14} l-24,24`} stroke={NEG} strokeWidth={3.5} strokeLinecap="round" />}
          {r > 0 && k < 3 && <line x1={x + 14} x2={x + 14 + 40 + ((r * 7 + k * 13) % 17)} y1={y + 27} y2={y + 27} stroke="#fff" strokeOpacity={0.45} strokeWidth={4} strokeLinecap="round" />}
          {r === 0 && <line x1={x + 18} x2={x + 66} y1={y + 27} y2={y + 27} stroke={C.peach} strokeWidth={5} strokeLinecap="round" />}</g>; }))}
      {hat > 0 && <g transform={`translate(${bx + 110},${lerp(-200, top + 52, hat)}) rotate(14)`}>
        <rect x={-70} y={-12} width={140} height={16} rx={6} fill="#0A0A0A" stroke="#fff" strokeWidth={3} />
        <rect x={-44} y={-104} width={88} height={94} rx={6} fill="#0A0A0A" stroke="#fff" strokeWidth={3} />
        <rect x={-44} y={-36} width={88} height={14} fill={C.peach} />
      </g>}
    </g>}
    <Burst x={bx} y={G - 280} t={t} at={bSheet + 0.3} r0={320} R={220} n={2} />
  </Svg>;
};

/** Small HTML logo, centred, with a pop. */
const LogoPop: React.FC<{ slug: string; x: number; y: number; h: number; k: number }> = ({ slug, x, y, h, k }) => k <= 0 ? null :
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, opacity: c01(k * 2) }}><Logo slug={slug} h={h} /></div>;

// ── "Today's trade is called cash and carry": the machine assembles; "cash" pins to the spot leg, "carry" to the rent flowing in.
export const NameCash: React.FC<{ t: number; bCash: number; bCarry: number }> = ({ t, bCash, bCarry }) => {
  const mx = 960, my = 560, ms = 1.35; const f = rp(t, 0.1, 1.0, EIO); const cash = rp(t, bCash, 0.35, BACK); const carry = rp(t, bCarry, 0.35, BACK); const fy = my - 206 * ms;
  return <Svg>
    <defs><Glow id="nc2-g" s={8} /></defs>
    {carry > 0 && Array.from({ length: 16 }, (_, k) => { const p = ((t - bCarry) * 0.9 + k / 16) % 1; const x0 = 960 + (k % 2 ? 1 : -1) * (300 + (k * 53) % 400); const u = p, m = 1 - u;
      const x = m * m * x0 + 2 * m * u * lerp(x0, mx, 0.6) + u * u * mx, y = m * m * 60 + 2 * m * u * 100 + u * u * (fy - 20);
      return <circle key={k} cx={x} cy={y} r={7} fill={C.peach} opacity={c01(carry) * (p < 0.9 ? 1 : (1 - p) * 10)} filter="url(#nc2-g)" />; })}
    <Machine x={mx} y={my} s={ms} t={t} fill={f} run={1} glow={0.3 * c01(carry)} />
    {cash > 0 && <circle cx={mx - 90 * ms} cy={my - 14 * ms} r={(70 + 30 * c01((t - bCash) / 0.6)) * ms} fill="none" stroke={POS} strokeWidth={4} opacity={1 - c01((t - bCash) / 0.6)} />}
    <g opacity={c01(cash)} transform={`translate(${mx - 90 * ms},${910}) scale(${Math.max(0.01, cash)})`}><Tag x={0} y={0} s="cash" bg={POS} size={48} /></g>
    <g opacity={c01(carry)} transform={`translate(${mx + 92 * ms},${910}) scale(${Math.max(0.01, carry)})`}><Tag x={0} y={0} s="carry" bg={C.peach} size={48} /></g>
    <g opacity={c01(cash)}><L x={mx} y={926} s="&" size={46} c="#fff" /></g>
    <Rings x={mx} y={fy} t={t} at={bCarry + 0.1} R={300} n={2} />
  </Svg>;
};

// ── "I ran it twice. Once greedy. Once boring.": the machine splits in two; the left goes coral (top-10 coins hopping, glitch);
//    the right goes mint (BTC + ETH, 50/50, calm).
export const TwinRun: React.FC<{ t: number; bTwice: number; bGreedy: number; bBoring: number }> = ({ t, bTwice, bGreedy, bBoring }) => {
  const sp = rp(t, bTwice, 0.5, BACK); const gr = rp(t, bGreedy, 0.35); const bo = rp(t, bBoring, 0.35); const y = 560;
  const xl = lerp(960, 540, sp), xr = lerp(960, 1380, sp); const s = lerp(1.2, 0.95, c01(sp));
  return <><Svg>
    <defs><Glow id="tr-g" s={9} /></defs>
    {gr > 0 && Array.from({ length: SRC.topN }, (_, k) => { const a = (k / SRC.topN) * Math.PI * 2 + t * 1.6; const hop = Math.abs(Math.sin(t * 7 + k * 1.3)) * 26; const e = rp(t, bGreedy + k * 0.04, 0.3, BACK);
      const x = xl + Math.cos(a) * 300, yy = y + 10 + Math.sin(a) * 240 - hop;
      return <g key={k} opacity={c01(e) * (0.6 + 0.4 * (Math.floor(t * 8 + k) % 2))} transform={`translate(${x},${yy}) scale(${Math.max(0.01, e)})`}><circle r={24} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={3} /><circle r={14} fill="none" stroke={NEG} strokeOpacity={0.6} strokeWidth={2} /></g>; })}
    <Machine x={xl} y={y} s={s} t={t} col={gr > 0.5 ? NEG : C.peach} glitch={gr * (0.45 + 0.35 * Math.abs(noise(t, 0.7)))} run={1 + 2 * gr} />
    {sp > 0.05 && <Machine x={xr} y={y} s={s} t={t} col={bo > 0.5 ? POS : C.peach} run={1 - 0.6 * bo} glow={bo * (0.5 + 0.2 * Math.sin(t * 3))} />}
    <g opacity={c01(gr)}><Tag x={xl} y={200} s={`top ${SRC.topN}`} bg={NEG} size={36} /><Tag x={xl} y={930} s="greedy" bg={NEG} size={40} /></g>
    <g opacity={c01(bo)}><L x={xr} y={214} s="50 / 50" size={38} c="#fff" w={400} /><Tag x={xr} y={930} s="boring" bg={POS} size={40} /></g>
    <Rings x={xl} y={y} t={t} at={bGreedy} c={NEG} R={380} n={3} /><Rings x={xr} y={y} t={t} at={bBoring} c={POS} R={380} n={3} />
    <Rings x={960} y={y} t={t} at={bTwice} R={420} n={2} />
  </Svg>
    <LogoPop slug="bitcoin" x={xr - 150} y={200} h={70} k={rp(t, bBoring + 0.05, 0.35, BACK)} />
    <LogoPop slug="ethereum" x={xr + 150} y={200} h={76} k={rp(t, bBoring + 0.12, 0.35, BACK)} /></>;
};

// ── road · "Six questions, in order": a "6" slams in with six "?" slots, then the roadmap builds node by node on r1…r6 (current one glows).
export const RoadIntro: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const six = rp(t, 0.05, 0.4, BACK) * (1 - rp(t, beats[0] - 0.35, 0.35)); const step = Math.max(1, beats.filter((b) => t >= b).length);
  return <>
    <Roadmap t={t} step={step} beats={beats} />
    {six > 0.001 && <Svg>
      <g transform={`translate(960,600) scale(${Math.max(0.01, six)})`}><Hero x={0} y={0} s="6" size={420} a="middle" c={C.peach} /></g>
      {Array.from({ length: 6 }, (_, i) => { const e = rp(t, 0.25 + i * 0.12, 0.3, BACK) * (1 - rp(t, beats[0] - 0.35, 0.35)); return <g key={i} opacity={c01(e)} transform={`translate(${960 + (i - 2.5) * 130},230) scale(${Math.max(0.01, e)})`}>
        <circle r={44} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={3} /><text y={18} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={50} fontWeight={400}>?</text></g>; })}
      <Rings x={960} y={470} t={t} at={0.1} R={560} n={4} /><Rays x={960} y={470} t={t} at={0.1} n={20} r0={240} r1={240} />
    </Svg>}
  </>;
};

// ── bet · "My bet: both die before question four": the roadmap (Q4 lit) dims; under it the coral and the mint line race and each hits a skull
//    before the Q4 wall.
const Skull: React.FC<{ x: number; y: number; k: number; c: string }> = ({ x, y, k, c }) => k <= 0 ? null : <g transform={`translate(${x},${y}) scale(${k})`}>
  <path d="M-30,6 C-30,-34 30,-34 30,6 L30,14 L18,18 L18,30 L-18,30 L-18,18 L-30,14 Z" fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={4} strokeLinejoin="round" />
  <circle cx={-12} cy={0} r={8} fill={c} /><circle cx={12} cy={0} r={8} fill={c} /><path d="M0,10 l-5,8 l10,0 Z" fill={c} />
  {[-8, 0, 8].map((dx) => <line key={dx} x1={dx} x2={dx} y1={22} y2={30} stroke={c} strokeWidth={2.5} />)}</g>;
export const BetBoth: React.FC<{ t: number; bBoth: number; bDie: number; bFour: number }> = ({ t, bBoth, bDie, bFour }) => {
  const q4x = 1106, x0 = 230; const lanes: [string, number, number, number][] = [[NEG, 800, 900, 3], [POS, 900, 1030, 9]];
  const run = rp(t, 0.05, Math.max(0.6, bDie - 0.05), EIO); const both = rp(t, bBoth, 0.3); const wall = rp(t, bFour - 0.1, 0.4, BACK);
  return <>
    <div style={{ position: "absolute", inset: 0, opacity: 0.55 }}><Roadmap t={2 + t} step={4} beats={[-5, -5, -5, -5, -5, -5]} /></div>
    <Svg>
      <defs><Glow id="bb-g" s={7} /></defs>
      <line x1={q4x} x2={q4x} y1={545} y2={lerp(545, 1000, c01(wall))} stroke="#fff" strokeWidth={4} strokeDasharray="10 9" opacity={0.5 + 0.5 * c01(wall)} />
      {lanes.map(([col, y, xd, seed], i) => { const q = rng(seed); const n = 80; const xe = lerp(x0, xd, run); const dead = t >= bDie; const fall = rp(t, bDie, 0.35, EIO);
        const pts = Array.from({ length: n }, (_, k) => { const u = k / (n - 1); const x = lerp(x0, xd, u); return [x, y - 10 * Math.sin(u * 13 + i) - 6 * (q() - 0.5)] as const; }).filter((p) => p[0] <= xe + 0.5);
        const tip = pts[pts.length - 1] ?? [x0, y]; const fpts = dead ? [...pts, [tip[0] + 40, tip[1] + 70 * fall] as const] : pts;
        return <g key={i} opacity={1 - 0.35 * fall}>
          <path d={poly(fpts.length > 1 ? fpts : [[x0, y], [x0 + 1, y]])} fill="none" stroke={col} strokeWidth={5 + 3 * both} strokeLinejoin="round" filter="url(#bb-g)" />
          {!dead && <circle cx={tip[0]} cy={tip[1]} r={10} fill="#fff" />}
          <Skull x={tip[0] + 40} y={tip[1] - 64} k={rp(t, bDie + 0.05 + i * 0.12, 0.35, BACK)} c={col} />
        </g>; })}
      <g opacity={rp(t, 0.15)}><Tag x={960} y={170} s="my bet" bg={C.peach} size={36} /></g>
      <Rings x={q4x} y={900} t={t} at={bFour} R={300} n={2} />
    </Svg>
  </>;
};

export { TEAL, W15 };
