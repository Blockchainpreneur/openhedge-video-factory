// EXITS v1 · 09_insurance — the 2020 exception (polar rose from 08) → two real exits (AAPL saved / MSFT sold the dip) as one fork mirrored around
// the sell point → crash insurance (a dome over the V) → the premium ring (paid every year without a crash) → the phone on a balance beam
// → feelings vs rules → mid CTA: OpenHedge (founder) → hard rules lattice → 100 dots (top 100 hedge funds) → sieve → convex payoff → plug
// → why? (hero arc + "?") → 1990.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, dr, count, TickRing, StretchArc, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { SRC } from "../data";
import { PlugSocket, Strike } from "../../carry2/figs/05";
import { fmtP, Shock2, Ring2 } from "./07";

// ───────── two / aapl / msft · one pre-sell path that closes below the 50-day (gold) → sell dot → the next 40 days fork: AAPL down (−9.7%),
// MSFT up (+13.5%), mirrored around the sell level (branch heights ∝ the real moves; the paths themselves are illustrative).
// mode: "both" (b = [pill]), "aapl" / "msft" (b = [date, window, land, verdict]).
const SX = 900, SY = 470, KP = 20; // sell point, px per 1%
const PRE = (() => { const r = rng(24); return Array.from({ length: 71 }, (_, i) => { const u = i / 70; return [lerp(200, SX, u), SY - 150 * Math.sin(u * Math.PI * 0.95) + 40 * u + (r() - 0.5) * 18 * (1 - u)] as const; }); })();
const MA = Array.from({ length: 71 }, (_, i) => { const u = i / 70; return [lerp(200, SX + 40, u), SY + 40 - 120 * Math.sin(u * Math.PI * 0.8) * 0.9 + 60 * u] as const; });
const branch = (v: number, seed: number) => { const r = rng(seed); return Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [lerp(SX, SX + 640, u), SY - v * KP * (Math.pow(u, 0.8)) + (r() - 0.5) * 22 * Math.sin(u * Math.PI)] as const; }); };
const BA = branch(SRC.aapl.next40, 3), BM = branch(SRC.msft.next40, 8);
export const ExitFork: React.FC<{ t: number; mode: "both" | "aapl" | "msft"; b: number[] }> = ({ t, mode, b }) => {
  const e = rp(t, 0, 0.9, EIO); const both = mode === "both"; const isA = mode === "aapl"; const D = isA ? SRC.aapl : SRC.msft; const tk = isA ? "AAPL" : "MSFT";
  const win = both ? 0 : rp(t, b[1], 1.2, EIO); const v = both ? 0 : count(t, b[1] + 0.3, Math.max(0.3, b[2] - b[1] - 0.3), D.next40); const col = isA ? NEG : POS; const B = isA ? BA : BM;
  const ver = both ? 0 : rp(t, b[3], 0.4);
  return <Svg>
    <line x1={180} x2={1720} y1={SY} y2={SY} stroke={W(0.12)} strokeDasharray="2 8" />
    {Glow({ d: path(MA), c: GOLD, sw: 2, e })}
    {Glow({ d: path(PRE), c: "#fff", sw: 2.4, e })}
    <line x1={SX} x2={SX} y1={150} y2={800} stroke={W(0.4)} strokeDasharray="6 8" opacity={rp(t, 0.6, 0.4)} />
    <circle cx={SX} cy={PRE[70][1]} r={12} fill={NEG} opacity={rp(t, 0.7, 0.3)} />
    <Ring2 t={t} x={SX} y={PRE[70][1]} r={20} c={NEG} o={rp(t, 0.7, 0.3)} />
    <Lb x={SX} y={130} s="sell" size={30} c={NEG} o={rp(t, 0.7, 0.3)} />
    <Pill x={420} y={800} s="close < 50-day" bg={GOLD} size={30} o={both ? rp(t, b[0], 0.4) : 1} />
    {both && <g opacity={rp(t, 0.9, 0.6)}>{dr(path(BA), 1, W(0.45), 2, { strokeDasharray: "4 8" })}{dr(path(BM), 1, W(0.45), 2, { strokeDasharray: "4 8" })}
      <Lb x={SX + 700} y={BA[40][1] + 10} s="?" size={60} c={C.peach} a="start" /><Lb x={SX + 700} y={BM[40][1] + 10} s="?" size={60} c={C.peach} a="start" /></g>}
    {!both && <>
      {dr(path(isA ? BM : BA), 1, W(0.15), 1.5, { strokeDasharray: "4 8" })}
      <Big x={200} y={250} s={tk} size={100} a="start" o={rp(t, 0, 0.4)} />
      <Pill x={330} y={310} s={D.date} size={30} o={rp(t, b[0], 0.4)} />
      {/* 40-day window: bracket + 40 ticks */}
      <g opacity={win}>
        {Array.from({ length: 41 }, (_, i) => <line key={i} x1={SX + i * 16} x2={SX + i * 16} y1={818} y2={i % 10 === 0 ? 840 : 828} stroke={W(i / 40 <= win ? 0.7 : 0.1)} strokeWidth={i % 10 === 0 ? 2 : 1} />)}
        <Lb x={SX + 320} y={878} s="40 days" size={28} />
      </g>
      {win > 0 && Glow({ d: path(B), c: col, sw: 2.8, e: win })}
      {win > 0 && <circle cx={B[Math.round(40 * win)][0]} cy={B[Math.round(40 * win)][1]} r={9} fill="#fff" />}
      <g opacity={rp(t, b[1] + 0.3, 0.3)}><Big x={1640} y={isA ? B[40][1] + 120 : B[40][1] - 50} s={fmtP(v, 1)} size={96} c={col} a="end" /></g>
      {ver > 0 && <g opacity={ver}>
        <circle cx={SX} cy={PRE[70][1]} r={60} fill="none" stroke={isA ? POS : NEG} strokeWidth={3} />
        <Pill x={SX} y={isA ? PRE[70][1] - 100 : PRE[70][1] + 110} s={isA ? "exit saved you" : "sold the dip"} bg={isA ? POS : NEG} size={32} />
      </g>}
    </>}
  </Svg>;
};

// ───────── ins · crash insurance: a V-shaped crash (coral) under a mint dome of concentric arcs anchored at the sell point.  b = [insurance]
export const Insurance: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const e = rp(t, 0, 1.0, EIO); const d = rp(t, b[0] - 0.3, 1.0, EIO); const cx = 1000, cy = 560;
  const V = Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [lerp(400, 1600, u), 260 + (u < 0.5 ? Math.pow(u / 0.5, 1.4) * 420 : Math.pow((1 - u) / 0.5, 0.9) * 420) + Math.sin(u * 40) * 8] as const; });
  return <Svg>
    {Glow({ d: path(V), c: NEG, sw: 2.6, e })}
    {[0, 1, 2, 3, 4].map((k) => { const r = 360 - k * 34; return <g key={k}>{dr(`M${cx - r},${cy - 40} A${r},${r} 0 0 1 ${cx + r},${cy - 40}`, d, POS, 2.2 - k * 0.3, { strokeOpacity: 0.85 - k * 0.14 })}</g>; })}
    <line x1={cx} x2={cx} y1={cy - 40 - 360 * d} y2={cy - 40} stroke={POS} strokeOpacity={0.3} strokeDasharray="3 7" />
    <Pill x={cx} y={150} s="crash insurance" bg={POS} size={32} o={rp(t, b[0], 0.4)} />
  </Svg>;
};

// ───────── prem · the premium ring: the 9 years on a ring; a small coral premium tick is paid at every year without a crash (sequentially),
// 2020 pays out (mint burst).  b = [pay start, crash (end)]
export const Premium: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450, R = 300; const ang = (i: number) => -Math.PI / 2 + (i / 9) * Math.PI * 2; const order = [0, 1, 3, 4, 5, 6, 7, 8];
  return <Svg>
    <TickRing x={cx} y={cy} r={R - 70} t={t} n={90} major={10} o={0.35} e={rp(t, 0, 0.8)} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.35)} strokeWidth={1.5} />
    {SRC.yearsX.map((y, i) => { const a = ang(i); const x = cx + Math.cos(a) * R, yy = cy + Math.sin(a) * R; const crash = i === 2; const k = order.indexOf(i);
      const at = crash ? b[1] : lerp(b[0], b[1] - 0.2, k / 7); const p = rp(t, at, 0.35);
      return <g key={y}>
        <circle cx={x} cy={yy} r={crash ? 20 : 12} fill="rgba(4,9,13,0.8)" stroke={crash ? POS : W(0.7)} strokeWidth={2} />
        <Lb x={cx + Math.cos(a) * (R + 70)} y={cy + Math.sin(a) * (R + 70) + 10} s={`${y}`} size={28} c={crash ? POS : C.text2} />
        {!crash && p > 0 && <g opacity={p}><line x1={x} y1={yy} x2={cx + Math.cos(a) * (R - 52 * p)} y2={cy + Math.sin(a) * (R - 52 * p)} stroke={NEG} strokeWidth={4} strokeLinecap="round" /><circle cx={x} cy={yy} r={7} fill={NEG} /></g>}
        {crash && <Shock2 t={t} at={at} x={x} y={yy} c={POS} R={200} />}
        {crash && p > 0 && <circle cx={x} cy={yy} r={12} fill={POS} opacity={p} />}
      </g>; })}
    <Big x={cx} y={cy + 30} s="−" size={120} c={NEG} o={rp(t, b[0], 0.4)} />
    <Pill x={cx} y={cy + 100} s="premium" bg={NEG} size={30} o={rp(t, b[0], 0.4)} />
  </Svg>;
};

// ───────── phone · a balance beam: the phone (left pan) vs the premiums paid (coral coins stacking, right pan); on "more" the beam tips right.
// b = [more]
export const PhoneBeam: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 360, L = 480; const coins = Math.round(9 * rp(t, 0.2, Math.max(0.5, b[0] - 0.2), (x) => x)); const tilt = lerp(-6, 12, rp(t, b[0], 0.9, EIO)) * Math.PI / 180;
  const end = (s: number) => [cx + Math.cos(tilt) * L * s, cy + Math.sin(tilt) * L * s] as const; const [lx, ly] = end(-1), [rx, ry] = end(1);
  return <Svg>
    <path d={`M${cx},${cy} L${cx - 70},${cy + 420} L${cx + 70},${cy + 420} Z`} fill="none" stroke={W(0.5)} strokeWidth={2} />
    <line x1={cx - 160} x2={cx + 160} y1={cy + 420} y2={cy + 420} stroke={W(0.5)} strokeWidth={2} />
    {Glow({ d: `M${lx},${ly} L${rx},${ry}`, c: "#fff", sw: 2.4 })}
    <circle cx={cx} cy={cy} r={10} fill="#fff" />
    {[[lx, ly], [rx, ry]].map(([x, y], k) => <g key={k}><line x1={x} y1={y} x2={x - 110} y2={y + 160} stroke={W(0.4)} /><line x1={x} y1={y} x2={x + 110} y2={y + 160} stroke={W(0.4)} />
      <path d={`M${x - 140},${y + 160} Q${x},${y + 220} ${x + 140},${y + 160}`} fill="none" stroke={W(0.7)} strokeWidth={2.4} /></g>)}
    {/* the phone */}
    <g transform={`translate(${lx},${ly + 60})`}><rect x={-48} y={-10} width={96} height={170} rx={18} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} /><line x1={-14} x2={14} y1={4} y2={4} stroke="#fff" strokeWidth={3} strokeLinecap="round" /><circle cy={142} r={7} fill="none" stroke="#fff" strokeWidth={2} /></g>
    {/* premium coins */}
    {Array.from({ length: coins }, (_, k) => <ellipse key={k} cx={rx} cy={ry + 168 - k * 18} rx={70} ry={14} fill="rgba(4,9,13,0.8)" stroke={NEG} strokeWidth={2.4} />)}
    <Pill x={lx} y={ly - 70} s="phone" size={30} />
    <Pill x={rx} y={ry - 100 - coins * 4} s="premiums" bg={NEG} size={30} o={rp(t, 0.3, 0.4)} />
  </Svg>;
};

// ───────── feel · a wobbly coral scribble (a feeling) draws; on "call" a ruler slides under it and it gets the quotes: "rule".  b = [call]
const SCRIB = Array.from({ length: 241 }, (_, i) => { const u = i / 240; return [lerp(-430, 430, u), Math.sin(u * 17) * 70 * Math.sin(u * 3.1) + Math.sin(u * 41) * 18 + Math.cos(u * 7) * 30] as const; });
export const Scribble: React.FC<{ x: number; y: number; e: number; o?: number; c?: string }> = ({ x, y, e, o = 1, c = NEG }) => <g transform={`translate(${x},${y})`} opacity={o}><Glow d={path(SCRIB)} c={c} sw={2.6} e={e} /></g>;
export const FeelRule: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const r = rp(t, b[0], 0.6, EIO);
  return <Svg>
    <Scribble x={960} y={400} e={rp(t, 0, 2.6, EIO)} />
    <g transform={`translate(${lerp(-1400, 0, r)},0)`}>
      <rect x={510} y={540} width={900} height={70} rx={8} fill="none" stroke={W(0.75)} strokeWidth={2} />
      {Array.from({ length: 46 }, (_, i) => <line key={i} x1={530 + i * 19} x2={530 + i * 19} y1={540} y2={540 + (i % 5 === 0 ? 34 : 18)} stroke={W(0.6)} />)}
    </g>
    <Big x={960} y={790} s="“rule”" size={110} c={NEG} o={rp(t, b[0] + 0.4, 0.4)} />
  </Svg>;
};

// ───────── oh · OpenHedge (logo drawn by the act, apart from anything else): the feeling scribble shrinks left and is struck on "feelings";
// a decision lattice of hard rules (binary tree, mint) draws on the right on "hard / algorithmic".  b = [hard, rules, feelings]
export const HardRules: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const d = rp(t, b[0], 1.4, EIO); const lv = 4; const nodes: [number, number, number][] = []; const edges: [number, number, number, number, number][] = [];
  for (let l = 0; l < lv; l++) { const n = 1 << l; for (let k = 0; k < n; k++) { const x = 1050 + l * 200, y = 520 + ((k + 0.5) / n - 0.5) * 520; nodes.push([x, y, l]);
    if (l < lv - 1) { [0, 1].forEach((c2) => { const y2 = 520 + ((2 * k + c2 + 0.5) / (2 * n) - 0.5) * 520; edges.push([x, y, x + 200, y2, l]); }); } } }
  return <Svg>
    <Scribble x={480} y={520} e={1} o={0.8} />
    <Strike t={t} at={b[2]} x={480} y={520} s={180} />
    {edges.map(([x1, y1, x2, y2, l], i) => { const e = c01(d * lv - l); return <path key={i} d={`M${x1},${y1} L${x1 + 100},${y1} L${x1 + 100},${y2} L${x2},${y2}`} fill="none" stroke={POS} strokeWidth={2} pathLength={1} strokeDasharray={`${e} 1`} strokeOpacity={0.85} />; })}
    {nodes.map(([x, y, l], i) => { const e = c01(d * lv - l + 0.6); return e > 0 ? <g key={i} opacity={e}><rect x={x - 16} y={y - 16} width={32} height={32} rx={6} transform={`rotate(45 ${x} ${y})`} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={2} /></g> : null; })}
    <Pill x={1350} y={860} s="hard rules" bg={POS} size={32} o={rp(t, b[1], 0.4)} />
    <Pill x={480} y={860} s="feelings" bg={NEG} size={32} o={rp(t, 0.2, 0.4)} />
  </Svg>;
};

// ───────── top · 100 dots (golden-angle phyllotaxis) = the top 100 hedge funds, counter lands on "hundred"; their trades stream into a centre ring.
// b = [land]
const GA = Math.PI * (3 - Math.sqrt(5));
export const Top100: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 1200, cy = 460; const n = Math.round(count(t, 0.1, Math.max(0.4, b[0] - 0.1), 100)); const fl = rp(t, b[0], 1.2);
  return <Svg>
    <TickRing x={cx} y={cy} r={350} t={t} n={100} major={10} o={0.35} e={rp(t, 0, 0.8)} spin={3} />
    {Array.from({ length: n }, (_, i) => { const a = i * GA + t * 0.04, r = 32 * Math.sqrt(i + 0.5); const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; const ph = (fl * 1.5 + i * 0.37) % 1;
      return <g key={i}>
        {fl > 0 && <line x1={x} y1={y} x2={lerp(x, cx, ph)} y2={lerp(y, cy, ph)} stroke={W(0.25)} strokeWidth={1} />}
        <circle cx={x} cy={y} r={6} fill="#fff" fillOpacity={0.85} />
      </g>; })}
    <circle cx={cx} cy={cy} r={20} fill="rgba(4,9,13,0.8)" stroke={C.peach} strokeWidth={3} opacity={fl} />
    <Big x={440} y={480} s={`${n}`} size={160} />
    <Lb x={440} y={550} s="top hedge funds" size={34} c="#fff" o={rp(t, b[0] - 0.4, 0.4)} />
  </Svg>;
};

// ───────── asym · the 100 dots fall through a sieve; a handful stay (mint); a convex payoff (small capped loss, long upside) draws on "asymmetric".
// b = [asymmetric]
export const Asym: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const sv = rp(t, 0.2, 1.3, EIO); const keep = new Set([7, 19, 33, 48, 61, 86]); const cv = rp(t, b[0] - 0.2, 1.0, EIO);
  const X0 = 1060, X1 = 1760, Y0 = 640; const pay = Array.from({ length: 61 }, (_, i) => { const u = i / 60; const z = u - 0.42; return [lerp(X0, X1, u), Y0 - (z < 0 ? -40 : Math.pow(z / 0.58, 2.2) * 470 - 40 * (1 - Math.min(1, z * 8)))] as const; });
  return <Svg>
    <line x1={140} x2={880} y1={560} y2={560} stroke={W(0.6)} strokeWidth={2} strokeDasharray="10 8" />
    {Array.from({ length: 100 }, (_, i) => { const a = i * GA, r = 22 * Math.sqrt(i + 0.5); const x0 = 510 + Math.cos(a) * r, y0 = 330 + Math.sin(a) * r * 0.75; const k = keep.has(i);
      const y = k ? lerp(y0, 560 - 20, sv) : y0 + sv * sv * 700; const o = k ? 1 : 1 - sv;
      return o > 0.01 ? <circle key={i} cx={k ? lerp(x0, 280 + [...keep].indexOf(i) * 90, sv) : x0} cy={y} r={k ? lerp(6, 11, sv) : 6} fill={k && sv > 0.5 ? POS : "#fff"} opacity={o} /> : null; })}
    {/* payoff axes */}
    <line x1={X0} x2={X1 + 20} y1={Y0} y2={Y0} stroke={W(0.4)} /><line x1={lerp(X0, X1, 0.42)} x2={lerp(X0, X1, 0.42)} y1={Y0 + 80} y2={140} stroke={W(0.25)} strokeDasharray="3 7" />
    {cv > 0 && Glow({ d: path(pay), c: POS, sw: 3, e: cv })}
    <Pill x={(X0 + X1) / 2} y={820} s="asymmetric" bg={POS} size={32} o={rp(t, b[0], 0.4)} />
  </Svg>;
};

// ───────── plug · nothing to code: the plug clicks in ON the cue, "</>" + keyboard struck on "code", a second pulse on "plug".  b = [code, plug]
export const PlugIn: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const s = rp(t, 0, 0.18, EIO); const click = c01((t - 0.12) / 0.8); const p2 = c01((t - b[1]) / 0.8);
  return <Svg>
    <g opacity={rp(t, 0, 0.3) * (1 - 0.5 * rp(t, b[0] + 0.3, 0.4))}>
      <text x={520} y={420} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={170}>{"</>"}</text>
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 11 - r }, (_, k) => <rect key={`${r}-${k}`} x={290 + r * 22 + k * 44} y={500 + r * 46} width={36} height={36} rx={7} fill="none" stroke={W(0.6)} strokeWidth={2} />))}
    </g>
    <Strike t={t} at={b[0]} x={520} y={500} s={210} />
    <PlugSocket x={1180} y={440} s={s} click={click} k={1.5} />
    {p2 > 0 && p2 < 1 && <circle cx={1300} cy={440} r={140 + 220 * p2} fill="none" stroke={POS} strokeWidth={4} opacity={1 - p2} />}
    <Pill x={1300} y={760} s="plug and play" bg={POS} size={32} o={rp(t, b[1], 0.4)} />
  </Svg>;
};

// ───────── econ · two thin paper glyphs slide in (ruled lines), "1990" lands on "nineteen".  b = [nineteen]
export const Papers1990: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const P = (x: number, k: number) => { const e = rp(t, k * 0.3, 0.6, EIO); return <g key={k} opacity={e} transform={`translate(${x},${380 + (1 - e) * 60}) rotate(${k ? 4 : -4})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={6} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} />
    <line x1={-110} x2={60} y1={-150} y2={-150} stroke="#fff" strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-110} x2={i % 4 === 3 ? 20 : 110} y1={-100 + i * 24} y2={-100 + i * 24} stroke={W(0.45)} strokeWidth={1.5} pathLength={1} strokeDasharray={`${rp(t, k * 0.3 + 0.3 + i * 0.05, 0.3)} 1`} />)}
    <path d={`M-100,${190 - 40} ${Array.from({ length: 20 }, (_, i) => `L${-100 + i * 10},${150 - Math.sin(i * 0.5) * 20 * (k ? -1 : 1)}`).join(" ")}`} fill="none" stroke={k ? GOLD : POS} strokeWidth={2} />
  </g>; };
  return <Svg>
    {P(560, 0)}{P(1360, 1)}
    <Big x={960} y={440} s="1990" size={140} c={GOLD} o={rp(t, b[0], 0.4)} />
  </Svg>;
};
