// orb · 11_part2 — +9,350 % lives or dies on one question: the fill at 9:35. ½¢ or 2¢? One-minute bars hide it (zoom into the bar: bid/ask ticks).
// Every second of bid/ask, QQQ + TQQQ, 2018–2026, for $52.80. Part 2: every trade replayed against the real spread, all three versions, 10×. Like & follow.
import React from "react";
import { C, display, mono, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, TEAL, GOLD, LILAC } from "../../gpt2/hooks";
import { LikeFollow } from "../../gpt2/figs/A13";
import { SRC, LADDER_PATHS } from "../data";
import { Svg, Lb, Hero, W, pth, dr, upto, P2, Pill, usd } from "./09";
export { LikeFollow };

// ═════════ question · +9,350 % balanced on a knife edge; a "?" weight drops on the other side.  b = question
export const KnifeEdge: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 960, cy = 620; const q = rp(t, b - 0.2, 0.6, EIO); const tilt = (Math.sin(t * 2.2) * 6 + q * Math.sin(t * 5) * 10) * Math.PI / 180;
  const E = (d: number): P2 => [cx + Math.cos(tilt) * d, cy + Math.sin(tilt) * d];
  return <Svg>
    <path d={`M${cx},${cy} L${cx - 26},${cy + 200} L${cx + 26},${cy + 200} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
    <line x1={E(-620)[0]} y1={E(-620)[1]} x2={E(620)[0]} y2={E(620)[1]} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    <text x={E(-360)[0]} y={E(-360)[1] - 40} textAnchor="middle" fill={GOLD} fontFamily={display} fontWeight={300} fontSize={140} letterSpacing="-0.04em">+9,350%</text>
    <g opacity={q} transform={`translate(${E(420)[0]},${E(420)[1] - 90 - (1 - q) * 200})`}><circle r={80} fill="rgba(4,9,13,0.5)" stroke={C.peach} strokeWidth={4} /><text y={38} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={110} fontWeight={300}>?</text></g>
    <Lb x={cx} y={cy + 260} s="lives or dies" size={32} c="#fff" o={rp(t, 1.5) * (1 - q)} />
  </Svg>;
};

// ═════════ fill · 9:35 on the clock; the fill price is a distribution straddling the mid; slippage = fill − planned.  b = nine
export const Fill935: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 480, cy = 450, R = 220; const a = (h: number) => -Math.PI / 2 + ((h % 12) / 12) * Math.PI * 2; const hh = lerp(9, 9 + 35 / 60, rp(t, b - 0.5, 0.8, EIO)); const mm = (hh % 1) * 60;
  const bx = 1000, bx1 = 1720, by = 720; const X = (u: number) => lerp(bx, bx1, u); const g = (u: number) => Math.exp(-(((u - 0.56) / 0.12) ** 2)) * 0.8 + Math.exp(-(((u - 0.72) / 0.07) ** 2)) * 0.35;
  const d = rp(t, 0.6, 1.4, EIO); const pts = Array.from({ length: 120 }, (_, k) => [X(k / 119), by - g(k / 119) * 440] as P2);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.45)" stroke={W(0.5)} strokeWidth={2} />
    {Array.from({ length: 60 }, (_, k) => { const an = -Math.PI / 2 + (k / 60) * Math.PI * 2; return <line key={k} x1={cx + Math.cos(an) * R * (k % 5 ? 0.93 : 0.85)} y1={cy + Math.sin(an) * R * (k % 5 ? 0.93 : 0.85)} x2={cx + Math.cos(an) * R * 0.98} y2={cy + Math.sin(an) * R * 0.98} stroke={W(0.6)} strokeWidth={k % 5 ? 1 : 3} />; })}
    <line x1={cx} y1={cy} x2={cx + Math.cos(a(hh)) * R * 0.5} y2={cy + Math.sin(a(hh)) * R * 0.5} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    <line x1={cx} y1={cy} x2={cx + Math.cos(-Math.PI / 2 + (mm / 60) * Math.PI * 2) * R * 0.8} y2={cy + Math.sin(-Math.PI / 2 + (mm / 60) * Math.PI * 2) * R * 0.8} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={10} fill="#fff" />
    <Hero x={cx} y={cy + R + 110} s="9:35" size={90} c={GOLD} o={rp(t, b)} />
    <Pill x={cx} y={150} s="TQQQ" o={rp(t, 0.2)} />
    <line x1={bx} x2={bx1} y1={by} y2={by} stroke={W(0.5)} strokeWidth={2} />
    <path d={`${pth(upto(pts, d))} L${upto(pts, d)[upto(pts, d).length - 1][0]},${by} L${bx},${by} Z`} fill={C.peach} fillOpacity={0.2} />
    {dr(pth(pts), d, C.peach, 4)}
    <line x1={X(0.4)} x2={X(0.4)} y1={by} y2={240} stroke="#fff" strokeWidth={3} strokeDasharray="6 6" opacity={rp(t, 0.8)} />
    <Lb x={X(0.4)} y={by + 46} s="planned" size={28} c="#fff" o={rp(t, 0.8)} /><Lb x={X(0.72)} y={by + 46} s="fill" size={28} c={C.peach} o={d} />
    <g opacity={rp(t, 1.8)}><path d={`M${X(0.4)},250 L${X(0.72)},250 M${X(0.72) - 16},238 L${X(0.72)},250 L${X(0.72) - 16},262`} fill="none" stroke={C.peach} strokeWidth={4} /><Pill x={(X(0.4) + X(0.72)) / 2} y={200} s="slippage ?" bg={C.peach} size={34} /></g>
  </Svg>;
};

// ═════════ half · two forks from the same $25,000: ½¢ → $1,130,000 ; 2¢ → $18,587.  b = two
export const HalfOrTwo: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 260, x1 = 1440, Y = (v: number) => 800 - ((Math.log10(v) - 3) / 4) * 620; const P = (k: number) => LADDER_PATHS[k].path.map((v, i, a) => [x0 + (i / (a.length - 1)) * (x1 - x0), Y(v)] as P2);
  const h = P(1), tw = P(4); const d1 = rp(t, 0, 0.9, EIO), d2 = rp(t, b - 0.6, 0.7, EIO);
  return <Svg>
    {[1e3, 1e4, 1e5, 1e6, 1e7].map((v, k) => <g key={v}><line x1={x0} x2={x1} y1={Y(v)} y2={Y(v)} stroke={W(0.1)} strokeDasharray="3 9" /><Lb x={x0 - 20} y={Y(v) + 9} s={["$1k", "$10k", "$100k", "$1M", "$10M"][k]} a="end" size={24} c={W(0.55)} /></g>)}
    <path d={pth(upto(h, d1))} fill="none" stroke={POS} strokeWidth={4} /><path d={pth(upto(tw, d2))} fill="none" stroke={NEG} strokeWidth={4} opacity={d2 > 0 ? 1 : 0} />
    <g opacity={rp(t, 1)}><Lb x={x1 + 24} y={Y(SRC.ladder[1][1]) + 12} s="½¢" a="start" size={50} c={POS} /><Lb x={x1 + 110} y={Y(SRC.ladder[1][1]) + 10} s={usd(SRC.ladder[1][1])} a="start" size={34} c="#fff" /></g>
    <g opacity={rp(t, b - 0.1, 0.3)}><Lb x={x1 + 24} y={Y(SRC.ladder[4][1]) + 12} s="2¢" a="start" size={50} c={NEG} /><Lb x={x1 + 110} y={Y(SRC.ladder[4][1]) + 10} s={usd(SRC.ladder[4][1])} a="start" size={34} c="#fff" /></g>
  </Svg>;
};

// ═════════ bars + inside · a row of 1-minute candles; the 9:35 bar is magnified: inside it, the bid/ask staircase and the fill.  b = inside
const BARS = (() => { const q = rng(935); let p = 0; return Array.from({ length: 16 }, () => { const o = p; p += (q() - 0.5) * 3; return { o, c: p, h: Math.max(o, p) + q() * 1.2, l: Math.min(o, p) - q() * 1.2 }; }); })();
const TICKS = (() => { const q = rng(36); let m = 0; return Array.from({ length: 60 }, () => { m += (q() - 0.5) * 0.07; const s = 0.08 + q() * 0.08; return { b: m - s / 2, a: m + s / 2 }; }); })();
export const BarZoom: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const z = rp(t, b - 0.3, 0.8, EIO); const k = 5; const bx = (i: number) => 300 + i * 82, by = (v: number) => 480 - v * 40;
  const B = BARS[k]; const zx0 = 980, zx1 = 1760, zy0 = 170, zy1 = 790; const ZX = (i: number) => lerp(zx0, zx1, i / 59); const lo = Math.min(...TICKS.map((x) => x.b)), hi = Math.max(...TICKS.map((x) => x.a)); const ZY = (v: number) => lerp(zy1, zy0, (v - lo) / (hi - lo));
  const fillI = 38; const fT = TICKS[fillI];
  return <Svg>
    <g opacity={1 - 0.75 * z}>{BARS.map((x, i) => { const up = x.c >= x.o; const col = up ? POS : NEG; return <g key={i} opacity={rp(t, i * 0.04)}><line x1={bx(i)} x2={bx(i)} y1={by(x.h)} y2={by(x.l)} stroke={col} strokeWidth={3} /><rect x={bx(i) - 22} y={by(Math.max(x.o, x.c))} width={44} height={Math.max(4, Math.abs(x.c - x.o) * 40)} rx={4} fill={col} /></g>; })}</g>
    <rect x={bx(k) - 40} y={by(B.h) - 20} width={80} height={by(B.l) - by(B.h) + 40} rx={8} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="8 6" />
    <Lb x={bx(k)} y={by(B.l) + 70} s="9:35" size={30} c={GOLD} />
    <Pill x={bx(k)} y={by(B.h) - 60} s="1 minute" bg={GOLD} o={rp(t, 0.4) * (1 - z)} />
    {z > 0 && <g opacity={z}>
      <line x1={bx(k) + 40} y1={by(B.h) - 20} x2={zx0} y2={zy0} stroke={GOLD} strokeOpacity={0.5} strokeWidth={2} /><line x1={bx(k) + 40} y1={by(B.l) + 20} x2={zx0} y2={zy1} stroke={GOLD} strokeOpacity={0.5} strokeWidth={2} />
      <rect x={zx0} y={zy0} width={zx1 - zx0} height={zy1 - zy0} fill="rgba(4,9,13,0.88)" stroke={GOLD} strokeWidth={3} />
      {TICKS.map((x, i) => i < 59 * z + 1 && <g key={i}><rect x={ZX(i)} y={ZY(x.a)} width={ZX(1) - ZX(0)} height={ZY(x.b) - ZY(x.a)} fill={GOLD} fillOpacity={0.15} />
        <line x1={ZX(i)} x2={ZX(i + 1)} y1={ZY(x.a)} y2={ZY(x.a)} stroke={NEG} strokeWidth={3} /><line x1={ZX(i)} x2={ZX(i + 1)} y1={ZY(x.b)} y2={ZY(x.b)} stroke={POS} strokeWidth={3} /></g>)}
      <Lb x={zx1 - 10} y={zy0 + 40} s="ask" a="end" size={30} c={NEG} /><Lb x={zx1 - 10} y={zy1 - 20} s="bid" a="end" size={30} c={POS} />
      <circle cx={ZX(fillI)} cy={ZY(fT.a)} r={14 + 6 * Math.sin(t * 6)} fill="#fff" opacity={rp(t, b + 0.4)} />
      <Pill x={ZX(fillI)} y={ZY(fT.a) - 50} s="fill" o={rp(t, b + 0.4)} /></g>}
  </Svg>;
};

// ═════════ buy · every second of bid and ask streams as a ribbon, QQQ then TQQQ.  b = [bid, tqqq]
export const TickTape: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const row = (y: number, seed: number, o: number, lab: string, amp: number) => { const q = rng(seed); let m = 0; const n = 220; const off = Math.floor(t * 40);
    const pts = Array.from({ length: n + off }, () => { m += (q() - 0.5) * amp; return m; }).slice(off);
    const X = (i: number) => 220 + i * 6.8; const sp = 13;
    return <g opacity={o}>
      <path d={`${pth(pts.map((v, i) => [X(i), y - v - sp] as P2))} ${pth(pts.map((v, i) => [X(n - 1 - i), y - pts[n - 1 - i] + sp] as P2)).replace("M", "L")} Z`} fill={GOLD} fillOpacity={0.25} />
      <path d={pth(pts.map((v, i) => [X(i), y - v - sp] as P2))} fill="none" stroke={NEG} strokeWidth={2} /><path d={pth(pts.map((v, i) => [X(i), y - v + sp] as P2))} fill="none" stroke={POS} strokeWidth={2} />
      {Array.from({ length: 23 }, (_, k) => <line key={k} x1={X(k * 10)} x2={X(k * 10)} y1={y + 120} y2={y + 132} stroke={W(0.4)} />)}
      <Pill x={140} y={y} s={lab} size={30} /></g>; };
  return <Svg>
    {row(330, 11, rp(t, 0), "QQQ", 9)}
    {row(650, 12, rp(t, b[1] - 0.2), "TQQQ", 16)}
    <Pill x={760} y={140} s="bid" bg={POS} o={rp(t, b[0])} /><Pill x={900} y={140} s="ask" bg={NEG} o={rp(t, b[0] + 0.4)} /><Pill x={1120} y={140} s="every second" o={rp(t, 0.3)} />
  </Svg>;
};

// ═════════ from 2018 to 2026 · the years fill as a raster: one column per day, rows = seconds of the session.
export const YearsRaster: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 240, x1 = 1680, y0 = 260, y1 = 720; const f = rp(t, 0.2, 1.8, (x) => x); const cols = 180;
  return <Svg>
    {Array.from({ length: Math.floor(cols * f) }, (_, k) => <rect key={k} x={x0 + (k / cols) * (x1 - x0)} y={y0} width={(x1 - x0) / cols - 1.5} height={y1 - y0} fill={k % 2 ? GOLD : C.peach} opacity={0.18 + 0.3 * ((k * 37) % 7) / 7} />)}
    {Array.from({ length: 9 }, (_, k) => 2018 + k).map((yr, k) => { const x = lerp(x0, x1, k / 8); return <g key={yr}><line x1={x} x2={x} y1={y1} y2={y1 + 18} stroke="#fff" strokeWidth={2} /><Lb x={x} y={y1 + 60} s={String(yr)} size={28} c={k === 0 || k === 8 ? "#fff" : W(0.55)} /></g>; })}
    <Pill x={x0 + 60} y={y0 - 50} s="QQQ" o={rp(t, 0)} /><Pill x={x0 + 200} y={y0 - 50} s="TQQQ" o={rp(t, 0.1)} />
  </Svg>;
};

// ═════════ price · $52.80 on a price tag; the tag swings on its string.
export const Price: React.FC<{ t: number }> = ({ t }) => {
  const a = Math.sin(t * 2.4) * 5 * Math.exp(-t * 0.6); const e = rp(t, 0, 0.6, EIO);
  return <Svg>
    <g transform={`translate(960,150) rotate(${a})`} opacity={e}>
      <line x1={0} y1={0} x2={0} y2={160} stroke="#fff" strokeWidth={2} />
      <path d="M-330,200 L-60,160 L60,160 L330,200 L330,640 L-330,640 Z" fill="rgba(4,9,13,0.45)" stroke={GOLD} strokeWidth={4} transform="translate(0,0)" />
      <circle cx={0} cy={210} r={18} fill="none" stroke="#fff" strokeWidth={3} />
      <text x={0} y={470} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={190} fontWeight={300} letterSpacing="-0.04em">${SRC.dataPrice.toFixed(2)}</text>
      {Array.from({ length: 30 }, (_, k) => <rect key={k} x={-250 + k * 17} y={540} width={k % 3 ? 4 : 9} height={60} fill="#fff" opacity={0.6} />)}
    </g>
  </Svg>;
};

// ═════════ worse · information vs price: the data point (cheap, rich) sits alone above a cloud of expensive, poor sources; one gets a chain link.  b = discord
const SRCS = (() => { const q = rng(77); return Array.from({ length: 40 }, () => ({ p: 0.35 + q() * 0.6, i: 0.05 + q() * 0.35 })); })();
export const InfoPrice: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 300, x1 = 1640, y0 = 800, y1 = 180; const X = (p: number) => lerp(x0, x1, p), Y = (i: number) => lerp(y0, y1, i); const lk = rp(t, b - 0.2, 0.5);
  return <Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} /><line x1={x0} x2={x0} y1={y0} y2={y1 - 20} stroke={W(0.5)} strokeWidth={2} />
    <Lb x={x1} y={y0 + 46} s="price paid" a="end" size={28} c="#fff" /><Lb x={x0 + 16} y={y1 - 30} s="information" a="start" size={28} c="#fff" />
    {SRCS.map((s, k) => <circle key={k} cx={X(s.p)} cy={Y(s.i)} r={10} fill={NEG} opacity={rp(t, k * 0.02) * 0.6} />)}
    {SRCS.slice(0, 8).map((s, k) => <g key={k} opacity={lk} transform={`translate(${X(s.p)},${Y(s.i) - 30})`}><rect x={-16} y={-8} width={18} height={16} rx={8} fill="none" stroke="#fff" strokeWidth={3} /><rect x={-2} y={-8} width={18} height={16} rx={8} fill="none" stroke="#fff" strokeWidth={3} /></g>)}
    <circle cx={X(0.06)} cy={Y(0.92)} r={18} fill={GOLD} /><circle cx={X(0.06)} cy={Y(0.92)} r={18 + 30 * ((t * 1.2) % 1)} fill="none" stroke={GOLD} opacity={1 - ((t * 1.2) % 1)} />
    <Pill x={X(0.06) + 160} y={Y(0.92)} s={`$${SRC.dataPrice.toFixed(2)}`} bg={GOLD} />
    <Pill x={X(0.72)} y={Y(0.55)} s="Discord link" bg={LILAC} o={lk} />
  </Svg>;
};

// ═════════ part2 · a large 2 drawn as a stroke inside concentric rings.
export const Part2: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 450; const d = rp(t, 0, 0.9, EIO);
  return <Svg>
    {[1, 2, 3, 4].map((k) => <circle key={k} cx={cx} cy={cy} r={130 + k * 70} fill="none" stroke={C.peach} strokeOpacity={0.15 + 0.05 * k} strokeDasharray={k % 2 ? "2 9" : undefined} transform={`rotate(${t * (k % 2 ? 10 : -10)} ${cx} ${cy})`} />)}
    <text x={cx} y={cy + 140} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={400} fontWeight={300} opacity={d}>2</text>
    <Pill x={cx} y={cy + 360} s="Part 2" bg={C.peach} size={40} o={rp(t, 0.4)} />
  </Svg>;
};

// ═════════ replay · all 2,085 trades on a timeline; each one gets its real-spread whisker as the scanner passes.  b = spread
export const Replay: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 220, x1 = 1700, yc = 470; const q = rng(2085); const n = 420; const scan = rp(t, 0.2, 2.6, (x) => x); const sp = rp(t, b - 0.2, 0.5);
  const tr = Array.from({ length: n }, (_, k) => ({ x: x0 + (k / n) * (x1 - x0), r: (q() - 0.5) * 2, s: 6 + q() * 26 }));
  const xs = lerp(x0, x1, scan);
  return <Svg>
    <line x1={x0} x2={x1} y1={yc} y2={yc} stroke={W(0.3)} />
    {tr.map((d, k) => { const done = d.x < xs; const y = yc - d.r * 220; return <g key={k}>{done && <line x1={d.x} x2={d.x} y1={y - d.s * sp} y2={y + d.s * sp} stroke={GOLD} strokeWidth={1.5} opacity={0.8} />}<circle cx={d.x} cy={y} r={3.5} fill={done ? (d.r > 0 ? POS : NEG) : W(0.5)} /></g>; })}
    <line x1={xs} x2={xs} y1={200} y2={740} stroke="#fff" strokeWidth={3} />
    <Hero x={960} y={170} s={SRC.trades.toLocaleString("en-US")} size={110} c="#fff" o={rp(t, 0.1)} /><Lb x={960} y={230} s="trades replayed" size={30} c={W(0.7)} o={rp(t, 0.3)} />
    <Pill x={960} y={830} s="real spread" bg={GOLD} o={sp} />
  </Svg>;
};

// ═════════ all three versions, ten times further: three equity paths under a 10× magnifier ring.  b = ten
export const ThreeX10: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 240, x1 = 1680; const vs = [[2, POS, "QQQ"], [1, GOLD, "TQQQ"], [0, NEG, "tight stop"]] as const; const z = rp(t, b - 0.2, 0.7, EIO);
  return <Svg>
    {vs.map(([k, col, lab], i) => { const p = LADDER_PATHS[k].path; const pts = p.map((v, j) => [x0 + (j / (p.length - 1)) * (x1 - x0), 330 + i * 190 - (Math.log(v) - Math.log(25000)) * 32] as P2);
      return <g key={lab} opacity={rp(t, i * 0.25)}>{dr(pth(pts), rp(t, i * 0.25, 0.9), col, 4)}<Pill x={x0 + 80} y={260 + i * 190} s={lab} bg={col} size={26} /></g>; })}
    <g opacity={z}><circle cx={1300} cy={480} r={lerp(60, 280, z)} fill="none" stroke="#fff" strokeWidth={5} /><line x1={1300 + 200 * z} y1={480 + 200 * z} x2={1300 + 290 * z} y2={480 + 290 * z} stroke="#fff" strokeWidth={14} strokeLinecap="round" />
      <Hero x={1300} y={530} s="10×" size={160} c="#fff" /></g>
  </Svg>;
};
