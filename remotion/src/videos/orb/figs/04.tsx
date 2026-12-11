// ORB · 04_rules — the napkin rules as living geometry on one 5-minute QQQ day (DAY is ILLUSTRATIVE: no prices, no dates).
// napkin → 9:30 clock → first candle (lens) → green/long · red/short · doji tree → stop at the edge (1R) → 10R ladder + clamp payoff
// → close at 16:00 → 1 % grid → 4× tiling + broker cap → 1/20 ¢ coin → 1990 timeline → Crabel's book (opening range) → overnight polar clock → conviction vectors.
import React from "react";
import { Svg, L, Hero, P, arc, poly, W30, W15, W55, nrm, rp, lerp, c01, Tag, EIO, smoothPath, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, GOLD, TEAL } from "../../gpt2/hooks";
import { PersonBadge, LogoAt, hasLogo } from "../../gpt2/media";
import { SRC, DAY } from "../data";

export const W = (a: number) => `rgba(255,255,255,${a})`;
export const PE = (a: number) => `rgba(242,211,190,${a})`;
export const LIN = (x: number) => x;
/** stroke draw-on helper: pathLength 1 + dasharray */
export const dash = (e: number) => ({ pathLength: 1, strokeDasharray: `${c01(e)} 2` });
/** logo with a white-pill fallback when the asset is missing */
export const LogoOr: React.FC<{ slug: string; name: string; t: number; at: number; x: number; y: number; h?: number }> = ({ slug, name, t, at, x, y, h = 70 }) =>
  hasLogo(slug) ? <LogoAt slug={slug} t={t} at={at} x={x} y={y} h={h} /> : <Svg><Tag x={x} y={y + 10} s={name} size={Math.round(h * 0.45)} o={rp(t, at, 0.5)} /></Svg>;

// ── the illustrative day on a fixed frame ─────────────────────────────
type Bar = { o: number; c: number; h: number; l: number };
const O0 = DAY[0].o;
const mirror = (b: Bar): Bar => ({ o: 2 * O0 - b.o, c: 2 * O0 - b.c, h: 2 * O0 - b.l, l: 2 * O0 - b.h });
const RED = DAY.map(mirror);
const LO = Math.min(...DAY.map((b) => b.l)), HI = Math.max(...DAY.map((b) => b.h));
export const chart = (x0 = 220, x1 = 1700, y0 = 800, y1 = 250, lo = LO, hi = HI) => ({ X: (i: number) => x0 + (i + 0.5) * ((x1 - x0) / 78), Y: (p: number) => lerp(y0, y1, (p - lo) / (hi - lo)), x0, x1, y0, y1, bw: ((x1 - x0) / 78) * 0.62 });
const TICKS: [number, string][] = [[0, "9:30"], [18, "11:00"], [36, "12:30"], [54, "14:00"], [78, "16:00"]];
export const TimeAxis: React.FC<{ g: ReturnType<typeof chart>; o?: number }> = ({ g, o = 1 }) => <g opacity={o}>
  <line x1={g.x0} x2={g.x1} y1={g.y0 + 40} y2={g.y0 + 40} stroke={W(0.35)} strokeWidth={1.5} />
  {TICKS.map(([i, s]) => { const x = i === 78 ? g.x1 : g.X(i) - g.bw / 2 / 0.62 * 0.62; return <g key={s}><line x1={x} x2={x} y1={g.y0 + 32} y2={g.y0 + 48} stroke={W(0.5)} /><L x={x} y={g.y0 + 84} s={s} size={26} /></g>; })}
</g>;
export const Candle: React.FC<{ b: Bar; x: number; w: number; Y: (p: number) => number; col?: string; o?: number; sw?: number }> = ({ b, x, w, Y, col, o = 1, sw = 2 }) => {
  const up = b.c >= b.o; const k = col ?? (up ? POS : NEG); const top = Y(Math.max(b.o, b.c)), bot = Y(Math.min(b.o, b.c));
  return <g opacity={o}><line x1={x} x2={x} y1={Y(b.h)} y2={Y(b.l)} stroke={k} strokeWidth={sw} /><rect x={x - w / 2} y={top} width={w} height={Math.max(2, bot - top)} rx={Math.min(4, w / 4)} fill={k} /></g>;
};
const Bars: React.FC<{ g: ReturnType<typeof chart>; d: Bar[]; n: number; o?: number; mono?: string; from?: number }> = ({ g, d, n, o = 1, mono, from = 0 }) => <g opacity={o}>
  {d.slice(from, Math.max(from, Math.floor(n))).map((b, i) => <Candle key={i + from} b={b} x={g.X(i + from)} w={g.bw} Y={g.Y} col={mono} sw={1.5} />)}</g>;

// 1 · step — the napkin: a folded paper square, the rules sketch themselves on it in ink
export const Napkin: React.FC<{ t: number }> = ({ t }) => {
  const e = rp(t, 0.05, 0.7); const cx = 960, cy = 480; const s = 330; const q = rng(5);
  const edge = (a: [number, number], b: [number, number]) => { const pts: [number, number][] = []; for (let k = 0; k <= 16; k++) { const u = k / 16; pts.push([lerp(a[0], b[0], u) + (q() - 0.5) * 7, lerp(a[1], b[1], u) + (q() - 0.5) * 7]); } return pts; };
  const C4: [number, number][] = [[-s, -s * 0.78], [s, -s * 0.78], [s, s * 0.78], [-s, s * 0.78]];
  const outline = [...edge(C4[0], C4[1]), ...edge(C4[1], C4[2]), ...edge(C4[2], C4[3]), ...edge(C4[3], C4[0])];
  const ink = (k: number) => rp(t, 0.6 + k * 0.32, 0.55, LIN);
  return <Svg><g transform={`translate(${cx},${cy + (1 - e) * 40}) rotate(${lerp(-9, -4, e)}) scale(${lerp(1.15, 1.3, e)})`} opacity={e}>
    <path d={poly(outline) + " Z"} fill="rgba(242,211,190,0.07)" stroke={PE(0.7)} strokeWidth={2.5} />
    <line x1={0} x2={0} y1={-s * 0.78} y2={s * 0.78} stroke={PE(0.25)} strokeDasharray="6 10" /><line x1={-s} x2={s} y1={0} y2={0} stroke={PE(0.25)} strokeDasharray="6 10" />
    <path d={`M${s - 70},${s * 0.78} L${s},${s * 0.78 - 70} L${s - 52},${s * 0.78 - 52} Z`} fill={PE(0.2)} stroke={PE(0.6)} strokeWidth={2} />
    {/* ink: clock · candle · arrows · stop · 10R · 1% · 4× */}
    <g stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round">
      <circle cx={-200} cy={-120} r={62} {...dash(ink(0))} /><path d={`M-200,-120 L-200,-165 M-200,-120 L-238,-120`} {...dash(ink(0.6))} />
      <path d="M-40,-200 V-40 M-62,-170 H-18 V-80 H-62 Z" stroke={POS} {...dash(ink(1))} />
      <path d="M10,-150 L120,-230 M90,-232 L122,-231 L110,-200" stroke={POS} {...dash(ink(1.6))} />
      <path d="M10,-60 L120,10 M92,14 L122,11 L118,-18" stroke={NEG} {...dash(ink(2))} />
      <path d="M-280,60 H160" stroke={NEG} strokeDasharray="10 10" opacity={ink(2.5)} />
      <path d="M-280,160 C-150,150 0,120 160,30" stroke={C.peach} {...dash(ink(3))} />
    </g>
    <g opacity={ink(3.6)}><text x={210} y={70} fill={C.peach} fontFamily={display} fontSize={64} fontWeight={300}>10R</text></g>
    <g opacity={ink(4.2)}><text x={-280} y={250} fill="#fff" fontFamily={display} fontSize={54} fontWeight={300}>1%</text><text x={-120} y={250} fill="#fff" fontFamily={display} fontSize={54} fontWeight={300}>4×</text>
      <text x={40} y={250} fill={W(0.8)} fontFamily={display} fontSize={44} fontWeight={300}>$0.0005</text></g>
  </g></Svg>;
};

// 2 · open — the clock hands land on 9:30; the session band 9:30 → 16:00 = 78 five-minute slots, the first one lights
export const Clock930: React.FC<{ t: number }> = ({ t }) => {
  const cx = 600, cy = 470, R = 280; const e = rp(t, 0.05, 0.6); const run = rp(t, 0.1, 1.2, EIO);
  const mA = lerp(-Math.PI / 2 - Math.PI * 1.2, Math.PI / 2, run), hA = lerp((8.9 / 12) * Math.PI * 2 - Math.PI / 2, (9.5 / 12) * Math.PI * 2 - Math.PI / 2, run);
  const ring = run > 0.99 ? (t - 1.3) : -1; const band = rp(t, 0.6, 0.9, LIN);
  return <Svg>
    <g opacity={e}>
      <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke={W(0.6)} strokeWidth={3} />
      {Array.from({ length: 60 }, (_, k) => { const a = (k / 60) * Math.PI * 2; const big = k % 5 === 0; const [x0, y0] = P(cx, cy, R - (big ? 34 : 16), a), [x1, y1] = P(cx, cy, R - 6, a); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={big ? "#fff" : W(0.4)} strokeWidth={big ? 4 : 1.5} />; })}
      {/* the 30 minutes swept by the minute hand */}
      <path d={`M${cx},${cy} L${P(cx, cy, R - 40, -Math.PI / 2)[0]},${P(cx, cy, R - 40, -Math.PI / 2)[1]} ${arc(cx, cy, R - 40, -Math.PI / 2, lerp(-Math.PI / 2, Math.PI / 2, rp(t, 0.6, 0.7))).replace(/^M[^A]+/, "")} Z`} fill={PE(0.12)} />
      <line x1={cx} y1={cy} x2={P(cx, cy, R * 0.52, hA)[0]} y2={P(cx, cy, R * 0.52, hA)[1]} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={P(cx, cy, R * 0.84, mA)[0]} y2={P(cx, cy, R * 0.84, mA)[1]} stroke={C.peach} strokeWidth={6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={14} fill={C.peach} />
      {ring >= 0 && [0, 0.4].map((d) => { const u = ((ring - d) % 1.2) / 1.2; return u > 0 ? <circle key={d} cx={cx} cy={cy} r={R + 20 + u * 140} fill="none" stroke={C.peach} strokeWidth={3} opacity={(1 - u) * 0.8} /> : null; })}
    </g>
    <Hero x={1060} y={430} s={SRC.open} size={200} o={rp(t, 0.5)} />
    {/* session band: 78 slots */}
    <g opacity={rp(t, 0.5)}>{Array.from({ length: 78 }, (_, k) => { const x = 1060 + k * 9.4; const lit = k === 0; return <rect key={k} x={x} y={560} width={6.5} height={lit ? 90 : 50 * c01(band * 78 - k)} rx={2} fill={lit ? POS : W(0.35)} />; })}
      <L x={1060} y={710} s="9:30" size={26} a="start" /><L x={1060 + 77 * 9.4 + 6} y={710} s="16:00" size={26} a="end" />
      <Tag x={1250} y={500} s="QQQ" size={30} o={rp(t, 1.0)} /></g>
  </Svg>;
};

// 3 · candle — the whole day sits faint; a lens on the first 5-minute candle projects it big; a 5-minute arc fills while it forms
export const FirstCandle: React.FC<{ t: number }> = ({ t }) => {
  const g = chart(220, 1700, 820, 470); const e = rp(t, 0.05, 0.6); const form = rp(t, 0.5, 1.6, EIO); const b = DAY[0];
  const lx = g.X(0), ly = g.Y((b.h + b.l) / 2); const BX = 1180, BY = 280; const k = 300 / (b.h - b.l);
  const cur = b.o + (b.c - b.o) * form; const big = (p: number) => BY + 150 - (p - (b.h + b.l) / 2) * k;
  const fb: Bar = { o: b.o, c: cur, h: Math.max(b.o, cur, lerp(b.o, b.h, form)), l: Math.min(b.o, lerp(b.o, b.l, Math.min(1, form * 2))) };
  return <Svg>
    <Bars g={g} d={DAY} n={78 * e} o={0.22} mono={W(0.8)} from={1} />
    <Candle b={b} x={lx} w={g.bw} Y={g.Y} />
    <TimeAxis g={g} o={0.6} />
    <g opacity={rp(t, 0.25)}>
      <circle cx={lx} cy={ly} r={52} fill="none" stroke={C.peach} strokeWidth={3} />
      <line x1={lx + 37} y1={ly - 37} x2={BX - 190} y2={BY - 30} stroke={PE(0.35)} strokeWidth={1.5} /><line x1={lx + 37} y1={ly + 37} x2={BX - 190} y2={BY + 330} stroke={PE(0.35)} strokeWidth={1.5} />
      <circle cx={BX} cy={BY + 150} r={250} fill="rgba(4,9,13,0.35)" stroke={C.peach} strokeWidth={3} />
      <Candle b={fb} x={BX} w={110} Y={(p) => big(p)} sw={5} />
      <path d={arc(BX, BY + 150, 280, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.999 * form)} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: 5 }, (_, m) => { const a = -Math.PI / 2 + (m / 5) * Math.PI * 2; const [x0, y0] = P(BX, BY + 150, 268, a), [x1, y1] = P(BX, BY + 150, 296, a); return <line key={m} x1={x0} y1={y0} x2={x1} y2={y1} stroke="#fff" strokeWidth={3} opacity={form * 5 >= m ? 1 : 0.3} />; })}
    </g>
    <Tag x={BX + 420} y={BY + 130} s="5 min" size={34} o={rp(t, 1.0)} />
    <Tag x={BX + 420} y={BY + 210} s="QQQ" size={30} o={rp(t, 1.4)} />
  </Svg>;
};

// 4/5 · green → buy 9:35 / red → short: entry at the open of bar 2, a ray in the trade direction, the rest of the day draws, P&L area shaded
export const DayTrade: React.FC<{ t: number; s: 1 | -1 }> = ({ t, s }) => {
  const d = s > 0 ? DAY : RED; const lo = Math.min(...d.map((b) => b.l)), hi = Math.max(...d.map((b) => b.h)); const g = chart(220, 1700, 800, 260, lo - 0.3, hi + 0.3);
  const col = s > 0 ? POS : NEG; const flip = rp(t, 0.1, 0.5); const ent = rp(t, 0.6, 0.5); const run = rp(t, 0.9, 1.8, LIN); const n = 1 + run * 77;
  const ex = g.X(1) - g.bw * 0.8, ey = g.Y(d[0].c); const path = d.slice(1, Math.floor(n)).map((b, i) => [g.X(i + 1), g.Y(b.c)] as const);
  const area = path.length > 1 ? `M${ex},${ey} ${path.map((p) => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")} L${path[path.length - 1][0]},${ey} Z` : "";
  return <Svg>
    <line x1={ex} x2={g.x1} y1={ey} y2={ey} stroke={W(0.4)} strokeDasharray="6 8" opacity={ent} />
    {area && <path d={area} fill={col} opacity={0.12} />}
    <Bars g={g} d={d} n={n} from={1} o={0.9} />
    <g transform={`translate(${g.X(0)},${g.Y(d[0].o)}) scale(1,${lerp(-1, 1, flip) || 0.01}) translate(${-g.X(0)},${-g.Y(d[0].o)})`}><Candle b={d[0]} x={g.X(0)} w={g.bw * 1.4} Y={g.Y} sw={3} /></g>
    <circle cx={g.X(0)} cy={(g.Y(d[0].h) + g.Y(d[0].l)) / 2} r={46 + 6 * Math.sin(t * 4)} fill="none" stroke={col} strokeWidth={3} opacity={flip} />
    <g opacity={ent}>
      <circle cx={ex} cy={ey} r={13} fill="#fff" /><circle cx={ex} cy={ey} r={13 + 40 * ((t * 1.3) % 1)} fill="none" stroke="#fff" strokeWidth={2} opacity={1 - ((t * 1.3) % 1)} />
      <path d={`M${ex},${ey} l${120 * ent},${-s * 150 * ent}`} stroke={col} strokeWidth={8} strokeLinecap="round" />
      <path d={`M${ex + 120},${ey - s * 150} l-38,${s * 4} M${ex + 120},${ey - s * 150} l${-8},${s * 36}`} stroke={col} strokeWidth={8} strokeLinecap="round" opacity={c01(ent * 2 - 1)} />
      <Tag x={ex + 330} y={ey - s * 150} s={s > 0 ? `buy ${SRC.entry}` : "sell short"} size={36} bg={col} />
    </g>
    <TimeAxis g={g} o={0.7} />
  </Svg>;
};

// 6 · doji — the candle collapses to a cross; the three-branch rule lights its empty branch
export const DojiTree: React.FC<{ t: number }> = ({ t }) => {
  const rx = 470, ry = 500; const col = rp(t, 0.35, 0.6, EIO); const lit = rp(t, 0.6, 0.5);
  const leaves: [number, string, string][] = [[230, POS, "▲"], [500, "#fff", "∅"], [770, NEG, "▼"]];
  const half = lerp(120, 0, col);
  return <Svg>
    <g transform={`translate(${rx},${ry})`}>
      <line x1={0} x2={0} y1={-200} y2={200} stroke={W(0.9)} strokeWidth={4} />
      <rect x={-60} y={-half} width={120} height={Math.max(4, half * 2)} rx={8} fill={col < 0.98 ? POS : "#fff"} opacity={1} />
      {col > 0.98 && <line x1={-90} x2={90} y1={0} y2={0} stroke="#fff" strokeWidth={6} />}
      <L x={0} y={260} s="open = close" size={30} o={rp(t, 0.8)} />
    </g>
    {leaves.map(([y, c, g], i) => { const isD = i === 1; const draw = rp(t, 0.1 + i * 0.1, 0.5); const o = isD ? 1 : lerp(1, 0.25, lit);
      const d = `M${rx + 120},${ry} C${rx + 420},${ry} ${1000},${y} ${1240},${y}`;
      return <g key={i} opacity={o}><path d={d} fill="none" stroke={isD ? (lit > 0 ? "#fff" : W(0.6)) : c} strokeWidth={isD ? lerp(3, 7, lit) : 3} {...dash(draw)} />
        <circle cx={1310} cy={y} r={64} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={isD ? 4 : 2.5} />
        <text x={1310} y={y + 24} textAnchor="middle" fill={c} fontFamily={display} fontSize={66}>{g}</text>
        {isD && <circle cx={1310} cy={y} r={64 + 50 * lit + 10 * Math.sin(t * 4)} fill="none" stroke="#fff" strokeOpacity={0.4 * lit} strokeWidth={2} />}</g>; })}
    <Tag x={1530} y={500} s="no trade" size={34} o={lit} />
  </Svg>;
};

// 7 · stop — magnified candle, entry at its close, stop at its far edge; the gap is the unit of risk R. On "short" it flips.
export const StopEdge: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const sh = rp(t, b[0], 0.7, EIO); const s = lerp(1, -1, sh); const cx = 560, mid = 500, half = 150, wick = 230;
  const entY = mid - s * half, stopY = mid + s * wick; const col = sh < 0.5 ? POS : NEG; const e = rp(t, 0.3, 0.6);
  const q = rng(3); const walk: [number, number][] = []; let y = entY; for (let k = 0; k <= 60; k++) { walk.push([700 + k * 16, y]); y += (q() - 0.45) * 26 * -s; }
  const run = rp(t, 0.8, 1.6, LIN); const wk = walk.slice(0, Math.max(2, Math.floor(run * 61)));
  return <Svg>
    <line x1={cx} x2={cx} y1={mid - s * wick} y2={stopY} stroke={col} strokeWidth={5} />
    <rect x={cx - 70} y={mid - half} width={140} height={half * 2} rx={10} fill={col} />
    <line x1={cx + 70} x2={1700} y1={entY} y2={entY} stroke="#fff" strokeWidth={3} strokeDasharray="8 8" opacity={e} />
    <line x1={cx - 120} x2={1700} y1={stopY} y2={stopY} stroke={NEG} strokeWidth={5} strokeDasharray="16 10" opacity={e} />
    <path d={poly(wk)} fill="none" stroke={W(0.85)} strokeWidth={3} opacity={e} />
    <g opacity={rp(t, 0.7)}>
      <path d={`M${cx - 170},${entY} V${stopY}`} stroke={C.peach} strokeWidth={4} /><path d={`M${cx - 185},${entY} h30 M${cx - 185},${stopY} h30`} stroke={C.peach} strokeWidth={4} />
      <text x={cx - 210} y={(entY + stopY) / 2 + 26} textAnchor="end" fill={C.peach} fontFamily={display} fontSize={80} fontWeight={300}>1R</text>
    </g>
    <Tag x={1560} y={stopY + (s > 0 ? 56 : -56)} s="stop" size={34} bg={NEG} o={e} />
    <Tag x={1560} y={entY - (s > 0 ? 50 : -50)} s="entry" size={30} o={e} />
    <Tag x={cx} y={sh < 0.5 ? stopY + 70 : stopY - 70} s={sh < 0.5 ? "low · long" : "high · short"} size={30} bg={sh < 0.5 ? POS : NEG} o={e} />
  </Svg>;
};

// 8 · target — ten R-blocks stack into the target; beside it the clamp payoff min(max(x, −1), 10)
export const TenR: React.FC<{ t: number }> = ({ t }) => {
  const x = 420, y0 = 790, r = 52; const n = rp(t, 0.2, 1.4, LIN) * 10;
  const px0 = 900, px1 = 1720, py0 = 640; const X = (v: number) => lerp(px0, px1, (v + 3) / 15), Yp = (v: number) => py0 - v * 46;
  const draw = rp(t, 1.0, 1.2, EIO); const pts = Array.from({ length: 61 }, (_, k) => { const v = -3 + (k / 60) * 15; return [X(v), Yp(Math.min(Math.max(v, -1), 10))] as const; }).filter((p) => p[0] <= lerp(px0, px1, draw) + 1);
  return <Svg>
    <rect x={x - 70} y={y0} width={140} height={r} rx={6} fill={NEG} opacity={rp(t, 0.05)} />
    <L x={x - 100} y={y0 + 36} s="−1R" size={36} a="end" c={NEG} o={rp(t, 0.05)} />
    {Array.from({ length: 10 }, (_, k) => { const e = c01(n - k); return <g key={k} opacity={e} transform={`translate(0,${(1 - e) * -30})`}>
      <rect x={x - 70} y={y0 - (k + 1) * r - 6} width={140} height={r - 6} rx={6} fill={POS} fillOpacity={0.18 + 0.06 * k} stroke={POS} strokeWidth={2} />
      <text x={x + 95} y={y0 - (k + 1) * r + 16} fill={W(0.55)} fontFamily={display} fontSize={22}>{k + 1}</text></g>; })}
    <line x1={x - 140} x2={x + 140} y1={y0 - 10 * r - 6} y2={y0 - 10 * r - 6} stroke={POS} strokeWidth={4} strokeDasharray="12 8" opacity={c01(n - 9.5) * 2} />
    <Hero x={x} y={y0 - 10 * r - 40} s={`${SRC.targetR}R`} size={110} a="middle" c={POS} o={c01(n - 9.3) * 1.5} />
    <line x1={x - 140} x2={x + 140} y1={y0} y2={y0} stroke="#fff" strokeWidth={3} />
    {/* payoff clamp */}
    <g opacity={rp(t, 0.9)}>
      <line x1={px0} x2={px1} y1={py0} y2={py0} stroke={W(0.5)} strokeWidth={2} /><line x1={X(0)} x2={X(0)} y1={py0 + 120} y2={Yp(10.6)} stroke={W(0.5)} strokeWidth={2} />
      <line x1={px0} x2={px1} y1={Yp(10)} y2={Yp(10)} stroke={POS} strokeOpacity={0.4} strokeDasharray="4 8" /><line x1={px0} x2={px1} y1={Yp(-1)} y2={Yp(-1)} stroke={NEG} strokeOpacity={0.5} strokeDasharray="4 8" />
      {pts.length > 1 && <path d={poly(pts)} fill="none" stroke={C.peach} strokeWidth={6} strokeLinejoin="round" />}
      <L x={px1} y={Yp(10) - 18} s="+10" size={30} a="end" c={POS} /><L x={px0} y={Yp(-1) + 40} s="−1" size={30} a="start" c={NEG} />
      <L x={(px0 + px1) / 2 + 60} y={py0 + 170} s="min(max(x, −1), 10)" size={38} c="#fff" o={rp(t, 2.0)} />
    </g>
  </Svg>;
};

// 9 · close — the trade runs the whole day between stop (below) and target (above, off the chart); at 16:00 it is closed
export const CloseEOD: React.FC<{ t: number }> = ({ t }) => {
  const g = chart(220, 1640, 780, 420, LO - 1.2, HI + 0.2); const run = rp(t, 0.1, 1.8, LIN); const n = 1 + run * 77; const done = run > 0.99; const ec = rp(t, 2.0, 0.5);
  const sY = g.Y(DAY[0].l), eY = g.Y(DAY[0].c);
  return <Svg>
    <rect x={g.x0} y={140} width={g.x1 - g.x0} height={sY - 140} fill={POS} opacity={0.035} />
    <line x1={g.x0} x2={g.x1} y1={150} y2={150} stroke={POS} strokeWidth={4} strokeDasharray="14 10" /><Tag x={g.x0 + 90} y={150} s="10R ↑" size={28} bg={POS} />
    <line x1={g.x0} x2={g.x1} y1={sY} y2={sY} stroke={NEG} strokeWidth={4} strokeDasharray="14 10" /><Tag x={g.x0 + 80} y={sY + 44} s="stop" size={28} bg={NEG} />
    <line x1={g.X(1)} x2={g.x1} y1={eY} y2={eY} stroke={W(0.3)} strokeDasharray="5 8" />
    <Bars g={g} d={DAY} n={n} />
    {/* the session clock sweeping */}
    <path d={arc(1760, 300, 70, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.999 * run)} fill="none" stroke={C.peach} strokeWidth={8} strokeLinecap="round" />
    <circle cx={1760} cy={300} r={70} fill="none" stroke={W(0.2)} strokeWidth={8} />
    <g opacity={ec}>
      <line x1={g.x1 + 10} x2={g.x1 + 10} y1={140} y2={g.y0 + 30} stroke="#fff" strokeWidth={4} />
      <circle cx={g.X(77)} cy={g.Y(DAY[77].c)} r={16} fill="#fff" /><circle cx={g.X(77)} cy={g.Y(DAY[77].c)} r={16 + 40 * ((t * 1.2) % 1)} fill="none" stroke="#fff" opacity={1 - ((t * 1.2) % 1)} strokeWidth={2} />
      <Tag x={1760} y={430} s="close" size={34} />
    </g>
    {done && <L x={1760} y={312} s="16:00" size={28} c="#fff" />}
    <TimeAxis g={g} o={0.7} />
  </Svg>;
};

// 10 · risk — the account as 100 cells; one cell (1 %) lifts out and becomes the R block
export const OnePct: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 260, y0 = 220, s = 56; const lift = rp(t, 1.0, 0.8, EIO);
  return <Svg>
    {Array.from({ length: 100 }, (_, k) => { const i = k % 10, j = Math.floor(k / 10); const e = rp(t, 0.05 + (i + j) * 0.04, 0.4); const isOne = k === 99;
      const x = x0 + i * s + (isOne ? lift * 480 : 0), y = y0 + j * s + (isOne ? -lift * 260 : 0); const sc = isOne ? 1 + lift * 2.2 : 1;
      return <rect key={k} x={x + 3 - (sc - 1) * (s - 6) / 2} y={y + 3 - (sc - 1) * (s - 6) / 2} width={(s - 6) * sc} height={(s - 6) * sc} rx={6} opacity={e}
        fill={isOne ? PE(0.25 + 0.5 * lift) : "rgba(255,255,255,0.06)"} stroke={isOne ? C.peach : W(0.35)} strokeWidth={isOne ? 3 : 1.4} />; })}
    <Hero x={1620} y={560} s={`${SRC.riskPct}%`} size={190} a="middle" c={C.peach} o={rp(t, 1.4)} />
    <Tag x={1272} y={650} s="= 1R" size={36} o={rp(t, 1.8)} />
    <L x={x0 + 280} y={y0 + 610} s="account" size={30} o={rp(t, 0.6)} />
  </Svg>;
};

// 11 · lev — one account square tiles into a 2×2 exposure square (4×); on "brokers" a hard cap clamps the bar at 4
export const Lev4: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const s = 200, ox = 300, oy = 300; const tile = rp(t, 0.3, 1.2, EIO); const cap = rp(t, b[0], 0.5);
  const offs: [number, number][] = [[0, 0], [s, 0], [0, s], [s, s]];
  const want = lerp(0, 6.2, rp(t, b[0] + 0.2, 1.4, EIO)); const got = Math.min(4, want); const bx = 1180, by = 820, u = 110;
  return <Svg>
    {offs.map(([dx, dy], k) => { const e = k === 0 ? 1 : c01(tile * 4 - (k - 1)); return <rect key={k} x={ox + dx * e} y={oy + dy * e} width={s - 8} height={s - 8} rx={10} opacity={k === 0 ? rp(t, 0.05) : e}
      fill={k === 0 ? PE(0.3) : "rgba(127,209,217,0.12)"} stroke={k === 0 ? C.peach : TEAL} strokeWidth={3} />; })}
    <path d={`M${ox - 30},${oy} V${oy + 2 * s - 8}`} stroke={W(0.6)} strokeWidth={2} opacity={tile} />
    <Hero x={ox + s} y={oy + 2 * s + 150} s={`${SRC.maxLev}×`} size={150} a="middle" c={TEAL} o={rp(t, 1.1)} />
    {/* bar wanting more, clamped at 4 */}
    <g opacity={rp(t, Math.max(0.3, b[0] - 0.3))}>
      <line x1={bx - 60} x2={bx + 520} y1={by} y2={by} stroke="#fff" strokeWidth={2} />
      {[1, 2, 3, 4, 5, 6].map((k) => <g key={k}><line x1={bx - 60} x2={bx - 40} y1={by - k * u} y2={by - k * u} stroke={W(0.5)} /><L x={bx - 70} y={by - k * u + 9} s={`${k}×`} size={24} a="end" /></g>)}
      <rect x={bx + 60} y={by - want * u} width={150} height={Math.max(0, (want - got) * u)} rx={8} fill="none" stroke={NEG} strokeWidth={2} strokeDasharray="6 6" />
      <rect x={bx + 60} y={by - got * u} width={150} height={got * u} rx={8} fill={TEAL} fillOpacity={0.55} stroke={TEAL} strokeWidth={3} />
      <line x1={bx - 40} x2={bx + 520} y1={by - 4 * u} y2={by - 4 * u} stroke={NEG} strokeWidth={5} opacity={cap} />
      <g opacity={cap} transform={`translate(${bx + 380},${by - 4 * u - 60})`}><rect x={-26} y={-6} width={52} height={40} rx={6} fill={NEG} /><path d="M-15,-6 V-22 A15,15 0 0 1 15,-22 V-6" fill="none" stroke={NEG} strokeWidth={6} /></g>
      <Tag x={bx + 380} y={by - 4 * u + 50} s="broker cap" size={28} bg={NEG} o={cap} />
    </g>
  </Svg>;
};

// 12 · fee — one cent cut into 20 sectors: one sector is $0.0005 per share
export const Fee: React.FC<{ t: number }> = ({ t }) => {
  const cx = 620, cy = 480, R = 270; const cut = rp(t, 0.2, 1.2, LIN); const one = rp(t, 1.3, 0.6); const pop = one * 70;
  return <Svg>
    <circle cx={cx} cy={cy} r={R + 18} fill="none" stroke={PE(0.4)} strokeWidth={2} strokeDasharray="3 8" transform={`rotate(${t * 10} ${cx} ${cy})`} />
    {Array.from({ length: 20 }, (_, k) => { const a0 = -Math.PI / 2 + (k / 20) * Math.PI * 2, a1 = a0 + (Math.PI * 2) / 20; const isOne = k === 0; const am = (a0 + a1) / 2;
      const dx = isOne ? Math.cos(am) * pop : 0, dy = isOne ? Math.sin(am) * pop : 0; const [x0, y0] = P(cx, cy, R, a0), [x1, y1] = P(cx, cy, R, a1);
      return <path key={k} transform={`translate(${dx},${dy})`} d={`M${cx},${cy} L${x0},${y0} A${R} ${R} 0 0 1 ${x1},${y1} Z`} fill={isOne ? PE(0.2 + 0.6 * one) : "rgba(233,199,123,0.10)"} stroke={isOne && one > 0 ? C.peach : GOLD} strokeOpacity={c01(cut * 20 - k) * (isOne ? 1 : 0.7)} strokeWidth={isOne ? 3 : 1.5} />; })}
    <circle cx={cx} cy={cy} r={105} fill="rgba(4,9,13,0.85)" stroke={GOLD} strokeWidth={3} /><text x={cx} y={cy + 36} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={104} fontWeight={300}>1¢</text>
    <Hero x={1060} y={460} s={`$${SRC.commission}`} size={150} c={C.peach} o={rp(t, 1.5)} />
    <L x={1070} y={540} s="per share" size={36} a="start" o={rp(t, 1.7)} />
    <L x={1070} y={650} s="= 1/20 ¢" size={48} a="start" c="#fff" o={rp(t, 2.1)} />
  </Svg>;
};

// 13 · crabel — the idea is old: a time axis 1990 → 2026, the arc back from today to 1990
export const OldIdea: React.FC<{ t: number }> = ({ t }) => {
  const y = 600; const X = (yr: number) => lerp(240, 1680, (yr - 1988) / 40); const fill = rp(t, 0.2, 1.3, EIO);
  return <Svg>
    <line x1={X(1988)} x2={X(2028)} y1={y} y2={y} stroke={W(0.4)} strokeWidth={2} />
    {Array.from({ length: 41 }, (_, k) => { const yr = 1988 + k; const on = yr >= lerp(2026, 1990, fill); return <line key={k} x1={X(yr)} x2={X(yr)} y1={y - (yr % 10 === 0 ? 30 : 14)} y2={y + (yr % 10 === 0 ? 30 : 14)} stroke={on && yr >= 1990 && yr <= 2026 ? C.peach : W30} strokeWidth={yr % 10 === 0 ? 3 : 1.6} />; })}
    {[2000, 2010, 2020].map((yr) => <L key={yr} x={X(yr)} y={y + 70} s={`${yr}`} size={26} o={0.6} />)}
    <path d={`M${X(2026)},${y - 50} Q${(X(1990) + X(2026)) / 2},${y - 50 - 380 * fill} ${lerp(X(2026), X(1990), fill)},${y - 50}`} fill="none" stroke={C.peach} strokeWidth={4} />
    <circle cx={X(2026)} cy={y} r={13} fill="#fff" /><L x={X(2026)} y={y + 110} s="2026" size={40} c="#fff" />
    <circle cx={X(1990)} cy={y} r={16} fill={fill > 0.98 ? C.peach : "none"} stroke={C.peach} strokeWidth={3} />
    {fill > 0.98 && <circle cx={X(1990)} cy={y} r={16 + 60 * ((t * 1.1) % 1)} fill="none" stroke={C.peach} strokeWidth={3} opacity={1 - ((t * 1.1) % 1)} />}
    <Hero x={X(1990)} y={y + 170} s={`${SRC.crabelYear}`} size={110} a="middle" c={C.peach} o={rp(t, 1.2)} />
  </Svg>;
};

// 14 · Toby Crabel + his book: the opening range box and the two breakout rays out of it
export const CrabelBook: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const bk = rp(t, b[0], 0.8, EIO); const cx = 1200, cy = 470; const op = lerp(0, 1, bk); const range = rp(t, b[0] + 0.5, 0.7); const brk = rp(t, b[0] + 1.1, 0.9, EIO);
  const q = rng(12); const pre: [number, number][] = []; let y = cy; for (let k = 0; k < 16; k++) { pre.push([cx - 300 + k * 14, y]); y = Math.max(cy - 60, Math.min(cy + 60, y + (q() - 0.5) * 50)); }
  return <>
    <Svg>
      {/* open book */}
      <g opacity={rp(t, 0.2)}>
        <path d={`M${cx},${cy + 250} L${cx - 470},${cy + 250 - 40 * op} L${cx - 470},${cy - 280} L${cx},${cy - 250} Z`} fill="rgba(4,9,13,0.4)" stroke={W(0.6)} strokeWidth={2.5} />
        <path d={`M${cx},${cy + 250} L${cx + lerp(0, 470, op)},${cy + 250 - 40 * op} L${cx + lerp(0, 470, op)},${cy - 280} L${cx},${cy - 250} Z`} fill="rgba(4,9,13,0.4)" stroke={W(0.6)} strokeWidth={2.5} />
        {Array.from({ length: 5 }, (_, k) => <line key={k} x1={cx + 40} x2={cx + lerp(0, 420, op)} y1={cy + 90 + k * 30} y2={cy + 90 + k * 30 - 4} stroke={W(0.25)} strokeWidth={3} />)}
      </g>
      {/* opening range */}
      <g opacity={range}>
        <path d={poly(pre)} fill="none" stroke="#fff" strokeWidth={3} />
        <rect x={cx - 310} y={cy - 70} width={240} height={140} fill={PE(0.12)} stroke={C.peach} strokeWidth={3} />
        <line x1={cx - 310} x2={cx + 420} y1={cy - 70} y2={cy - 70} stroke={POS} strokeDasharray="8 8" strokeWidth={2} /><line x1={cx - 310} x2={cx + 420} y1={cy + 70} y2={cy + 70} stroke={NEG} strokeDasharray="8 8" strokeWidth={2} />
        <path d={`M${cx - 70},${cy - 70} L${cx - 70 + 400 * brk},${cy - 70 - 220 * brk}`} stroke={POS} strokeWidth={6} strokeLinecap="round" />
        <path d={`M${cx - 70},${cy + 70} L${cx - 70 + 400 * brk},${cy + 70 + 140 * brk}`} stroke={NEG} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
        <Tag x={cx - 190} y={cy - 110} s="opening range" size={26} />
      </g>
      <Hero x={cx} y={cy + 400} s={`${SRC.crabelYear}`} size={110} a="middle" c={C.peach} o={rp(t, b[1], 0.5)} />
    </Svg>
    <PersonBadge slug="toby-crabel" name="Toby Crabel" role="opening range breakout" t={t} at={0.05} x={380} y={420} r={150} />
  </>;
};

// 15 · why — a 24-hour polar clock: session arc bright, night arc dark; overnight news dots queue up, at the open they discharge into 9:30
const NEWS = (() => { const q = rng(66); return Array.from({ length: 46 }, () => ({ a: q(), r: q(), d: q() })); })();
export const Overnight: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 760, cy = 500, R = 300; const A = (h: number) => -Math.PI / 2 + (h / 24) * Math.PI * 2; const e = rp(t, 0.05, 0.8, EIO);
  const o930 = A(9.5), c16 = A(16); const fire = rp(t, b[0], 0.9, EIO); const [ox, oy] = P(cx, cy, R, o930);
  return <Svg>
    <path d={arc(cx, cy, R, o930, o930 + (c16 - o930) * e)} fill="none" stroke={C.peach} strokeWidth={22} strokeLinecap="round" />
    <path d={arc(cx, cy, R, c16, c16 + (Math.PI * 2 - (c16 - o930)) * e * 0.999)} fill="none" stroke={W(0.18)} strokeWidth={22} strokeLinecap="round" />
    {Array.from({ length: 24 }, (_, h) => { const [x0, y0] = P(cx, cy, R + 24, A(h)), [x1, y1] = P(cx, cy, R + (h % 6 === 0 ? 50 : 36), A(h)); return <line key={h} x1={x0} y1={y0} x2={x1} y2={y1} stroke={W(0.5)} strokeWidth={h % 6 === 0 ? 3 : 1.5} />; })}
    {/* moon on the night arc */}
    {(() => { const [mx, my] = P(cx, cy, R - 110, A(1)); return <g opacity={e}><circle cx={mx} cy={my} r={34} fill="#fff" fillOpacity={0.85} /><circle cx={mx + 14} cy={my - 8} r={30} fill="#04090D" /></g>; })()}
    {NEWS.map((n, k) => { const h = 16 + n.a * 17.5; const arrive = rp(t, 0.3 + n.d * 1.8, 0.4); if (arrive <= 0) return null;
      const [nx, ny] = P(cx, cy, R - 40 - n.r * 110, A(h)); const f = c01(fire * 1.6 - n.d * 0.6); const x = lerp(nx, ox, f), y = lerp(ny, oy, f);
      return <g key={k} opacity={arrive * (1 - c01(f * 1.2 - 0.2) * (f > 0.95 ? 1 : 0))}><circle cx={x} cy={y} r={7} fill={k % 3 ? "#fff" : C.peach} /></g>; })}
    <g opacity={fire}>{[0, 0.33, 0.66].map((d) => { const u = ((t - b[0] + d) % 1 + 1) % 1; return <circle key={d} cx={ox} cy={oy} r={20 + u * 120} fill="none" stroke={C.peach} strokeWidth={3} opacity={1 - u} />; })}
      <circle cx={ox} cy={oy} r={22} fill={C.peach} /></g>
    <L x={P(cx, cy, R + 95, o930)[0]} y={P(cx, cy, R + 95, o930)[1] + 14} s={SRC.open} size={40} c="#fff" />
    <L x={P(cx, cy, R + 90, c16)[0]} y={P(cx, cy, R + 90, c16)[1] + 12} s="16:00" size={30} />
    <Tag x={1450} y={330} s="overnight news" size={34} o={rp(t, 0.6)} />
    <Tag x={1450} y={430} s="priced at open" size={34} bg={C.peach} o={fire} />
  </Svg>;
};

// 16 · conviction — buyer and seller vectors arrive; chained tip-to-tail their sum points the way the first candle closed
const VEC = (() => { const q = rng(91); return Array.from({ length: 18 }, (_, k) => { const buy = k % 3 !== 2; const a = (buy ? -1 : 1) * (0.35 + q() * 0.7); const m = 80 + q() * 90; return { buy, a, m, x: 260 + q() * 1100, y: 170 + q() * 330 }; }); })();
export const Conviction: React.FC<{ t: number }> = ({ t }) => {
  const chain = rp(t, 0.9, 1.4, EIO); const K = 0.6; let sx = 300, sy = 820; const tips: [number, number, number, number, boolean][] = [];
  VEC.forEach((v) => { const dx = Math.cos(v.a) * v.m, dy = Math.sin(v.a) * v.m; tips.push([sx, sy, sx + dx, sy + dy, v.buy]); sx += dx * K; sy += dy * K; });
  const R = tips[tips.length - 1]; const res = rp(t, 2.0, 0.6);
  return <Svg>
    {VEC.map((v, k) => { const e = rp(t, 0.05 + k * 0.04, 0.4); const [x0, y0, x1, y1] = tips[k]; const fx = lerp(v.x, x0, chain), fy = lerp(v.y, y0, chain); const dx = Math.cos(v.a) * v.m * (chain > 0 ? lerp(1, K, chain) : 1), dy = Math.sin(v.a) * v.m * lerp(1, K, chain); const col = v.buy ? POS : NEG;
      void x1; void y1; const ang = Math.atan2(dy, dx);
      return <g key={k} opacity={e * lerp(1, 0.75, res)}><line x1={fx} y1={fy} x2={fx + dx} y2={fy + dy} stroke={col} strokeWidth={4} strokeLinecap="round" />
        <path d={`M${fx + dx},${fy + dy} l${Math.cos(ang + 2.6) * 16},${Math.sin(ang + 2.6) * 16} M${fx + dx},${fy + dy} l${Math.cos(ang - 2.6) * 16},${Math.sin(ang - 2.6) * 16}`} stroke={col} strokeWidth={4} strokeLinecap="round" /></g>; })}
    <g opacity={res}>
      <line x1={300} y1={820} x2={lerp(300, R[0] + (R[2] - R[0]) * K, res)} y2={lerp(820, R[1] + (R[3] - R[1]) * K, res)} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      <circle cx={300} cy={820} r={12} fill="#fff" />
      <L x={(300 + R[0]) / 2 - 20} y={(820 + R[1]) / 2 - 40} s="Σ v" size={54} c="#fff" a="end" />
    </g>
    {/* the first candle it predicts */}
    <g opacity={rp(t, 2.4)} transform="translate(1640,470)"><line x1={0} x2={0} y1={-170} y2={170} stroke={POS} strokeWidth={5} /><rect x={-50} y={-130} width={100} height={230} rx={8} fill={POS} /></g>
    <Tag x={1640} y={720} s="first candle" size={30} o={rp(t, 2.4)} />
  </Svg>;
};
