// GPT v7 · 10_money figures (agent gpt7d). Exports the toll-gate motif <TollGate7d> (the villain: ≈$3 per trade).
// Only SRC / narration numbers are printed; bars and stacks without a label are illustrative shapes.
import React from "react";
import { Svg, L, Hero, poly, W30, W55, rp, lerp, c01, fmt, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, GOLD, TEAL } from "../../gpt2/hooks";
import { Coin, BACK } from "../../carry2/figs/01";
import { GiantCube, CUBE_VOL, Rings, Rays } from "./01";
import { SRC, MKTS, PNL } from "../data";

/** Local copy of acts/index mkWt (importing it from acts/index at module top hits a circular-import TDZ in the bundle). */
export const mkWt7d = (words: [number, string][], id: string) => (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; };
type SpecL = { at: number };
export const ordered = <T extends SpecL>(id: string, s: T[]) => { s.forEach((x, i) => { if (i && !(x.at > s[i - 1].at)) throw new Error(`${id}: spec ${i} at ${x.at} not after ${s[i - 1].at}`); }); if (s[0].at !== 0) throw new Error(`${id}: first spec not at 0`); return s; };
export const Pill = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => <Tag {...p} size={p.size ?? 30} />;

/** THE TOLL (motif): two posts, a coral barrier arm (lifts with `open` 0..1) and a "$3" sign. (x, y) = foot of the gate's centre. */
export const TollGate7d: React.FC<{ x: number; y: number; s?: number; open?: number; o?: number; sign?: string; signO?: number; t?: number }> = ({ x, y, s = 1, open = 0, o = 1, sign = "$3", signO = 1, t = 0 }) => {
  const H = 210 * s, w = 120 * s, arm = 230 * s; const ang = -lerp(0, 78, open);
  return <g opacity={o}>
    <rect x={x - w / 2 - 14 * s} y={y - H} width={28 * s} height={H} rx={8 * s} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={3 * s} />
    <rect x={x + w / 2 - 14 * s} y={y - H} width={28 * s} height={H} rx={8 * s} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={3 * s} />
    <line x1={x - w / 2 - 40 * s} x2={x + w / 2 + 40 * s} y1={y} y2={y} stroke={W55} strokeWidth={2} />
    <g transform={`rotate(${ang} ${x - w / 2} ${y - H * 0.42})`}>
      <rect x={x - w / 2} y={y - H * 0.42 - 10 * s} width={arm} height={20 * s} rx={10 * s} fill={NEG} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={x - w / 2 + 30 * s + k * 50 * s} y={y - H * 0.42 - 10 * s} width={22 * s} height={20 * s} fill="#fff" opacity={0.85} />)}
    </g>
    <g opacity={signO} transform={`translate(${x},${y - H - 70 * s})`}>
      <circle r={62 * s + 4 * Math.sin(t * 5)} fill="none" stroke={NEG} strokeOpacity={0.35} strokeWidth={2} />
      <circle r={52 * s} fill={NEG} />
      <text y={18 * s} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontWeight={500} fontSize={50 * s} style={{ fontVariantNumeric: "tabular-nums" }}>{sign}</text>
    </g>
  </g>;
};

/** Isometric coin disc (for stacks). */
export const Disc: React.FC<{ x: number; y: number; r?: number; col?: string; o?: number }> = ({ x, y, r = 60, col = NEG, o = 1 }) => <g opacity={o}>
  <path d={`M${x - r},${y} L${x - r},${y + 12} A${r} ${r * 0.32} 0 0 0 ${x + r},${y + 12} L${x + r},${y} Z`} fill={col} fillOpacity={0.55} stroke={col} strokeWidth={1.5} />
  <ellipse cx={x} cy={y} rx={r} ry={r * 0.32} fill={col} fillOpacity={0.3} stroke={col} strokeWidth={2.5} />
</g>;

// ── half · 8 markets, each win rate a column; the 50 % line is drawn above all of them. Illustrative heights (no numbers printed).  b = [line, won]
const WR = (() => { const q = rng(4950); return MKTS.map(() => 0.455 + q() * 0.035); })();
export const Under50: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 330, dx = 180, bw = 104, yB = 800, U = 900; const Y = (v: number) => yB - v * U; const ln = rp(t, b[0], 0.6, EIO); const won = rp(t, b[1], 0.5, EIO);
  return <Svg>
    <line x1={x0 - 90} x2={x0 + 7 * dx + bw + 90} y1={yB} y2={yB} stroke={W55} strokeWidth={2} />
    {MKTS.map((m, i) => { const e = rp(t, 0.05 + i * 0.07, 0.6, BACK); const x = x0 + i * dx; const h = WR[i] * U * e;
      return <g key={m}>
        <rect x={x} y={yB - h} width={bw} height={h} rx={10} fill={POS} fillOpacity={0.28} stroke={POS} strokeWidth={3} />
        <rect x={x} y={Y(0.5)} width={bw} height={(Y(WR[i]) - Y(0.5)) * won} rx={4} fill={NEG} opacity={0.9} />
        <L x={x + bw / 2} y={yB + 48} s={m} size={32} c="#fff" w={500} o={e} />
      </g>; })}
    <line x1={x0 - 60} x2={lerp(x0 - 60, x0 + 7 * dx + bw + 60, ln)} y1={Y(0.5)} y2={Y(0.5)} stroke="#fff" strokeWidth={4} strokeDasharray="14 10" />
    <Hero x={x0 - 80} y={Y(0.5) - 30} s="50%" size={70} c="#fff" o={ln} />
    <Pill x={x0 + 3.5 * dx + bw / 2} y={Y(0.5) - 120} s="won < 50% · all 8" bg={NEG} size={32} o={won} />
    <Pill x={x0 + bw / 2} y={yB + 110} s="win rate" size={26} o={rp(t, 0.3)} />
  </Svg>;
};

// ── manners · a coin flip with very good manners: the coin flips, a top hat lands, the coin bows.  b = [manners]
export const PoliteCoin: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 520, r = 170; const flip = t < 0.9 ? (t / 0.9) * Math.PI * 4 : 0; const hat = rp(t, 0.55, 0.45, BACK);
  const bow = rp(t, b[0], 0.45, EIO) * (1 - rp(t, b[0] + 1.1, 0.5, EIO)); const tip = rp(t, b[0] + 0.05, 0.35, EIO) * (1 - rp(t, b[0] + 1.0, 0.4, EIO));
  return <Svg>
    <line x1={cx - 420} x2={cx + 420} y1={cy + r + 40} y2={cy + r + 40} stroke={W30} strokeWidth={2} />
    <g transform={`rotate(${-28 * bow} ${cx} ${cy + r + 40})`}>
      <Coin x={cx} y={cy} r={r} t={t} s="½" size={150} col={C.peach} flip={flip} glow={0.3} />
      <g opacity={hat} transform={`translate(${cx + 10 + 70 * tip},${cy - r - 4 - lerp(160, 0, hat) - 70 * tip}) rotate(${-8 + 30 * tip})`}>
        <rect x={-95} y={-12} width={190} height={24} rx={12} fill="#fff" />
        <rect x={-62} y={-150} width={124} height={140} rx={10} fill="#fff" />
        <rect x={-62} y={-48} width={124} height={22} fill={NEG} />
      </g>
    </g>
    <Hero x={330} y={500} s="p = ½" size={90} a="middle" o={rp(t, 0.2)} />
    <Hero x={1600} y={500} s="−$0.06" size={90} a="middle" c={NEG} o={rp(t, 0.35)} />
    <L x={1600} y={560} s="per trade" size={30} o={rp(t, 0.35)} />
  </Svg>;
};

// ── costs · the gross result sits on $0; on c52 the costs slam down: coral coin stacks and $52,143.  b = [c52, formula]
export const Costs52: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const s = rp(t, b[0], 0.28, BACK); const hit = t >= b[0]; const yZ = 300; const shake = hit && t < b[0] + 0.35 ? Math.sin(t * 95) * 10 * (1 - (t - b[0]) / 0.35) : 0;
  const stacks = [0, 1, 2, 3, 4, 5, 6]; const sx = (i: number) => 260 + i * 112;
  return <Svg>
    <g transform={`translate(${shake},0)`}>
      <line x1={220} x2={1700} y1={yZ} y2={yZ} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
      <L x={205} y={yZ + 10} s="$0" a="end" size={30} c="#fff" />
      <rect x={1180} y={yZ} width={14} height={8} fill="#fff" opacity={rp(t, 0.2)} /><L x={1210} y={yZ + 40} s="before costs −$979" a="start" size={28} c="#fff" o={rp(t, 0.2) * (1 - 0.6 * s)} />
      {stacks.map((i) => { const n = 6 + ((i * 5) % 7); const e = rp(t, b[0] + i * 0.035, 0.32, BACK); if (e <= 0) return null;
        return <g key={i}>{Array.from({ length: n }, (_, k) => <Disc key={k} x={sx(i)} y={yZ + 70 + k * 26 - (1 - e) * (380 + k * 30)} r={50} />)}</g>; })}
      <Rings x={600} y={yZ + 200} t={t} at={b[0]} c={NEG} R={520} n={3} />
    </g>
    <Hero x={1690} y={640} s={`$${fmt(SRC.costs)}`} size={150} a="end" c={NEG} o={c01(s * 2)} />
    <L x={1690} y={700} s="costs · 2026" a="end" size={32} c="#fff" o={c01(s * 2)} />
    <L x={1690} y={800} s={`${fmt(SRC.trades)} trades × ≈ $${SRC.perTradeCost.toFixed(2)}`} a="end" size={34} c={W55} o={rp(t, b[1])} />
  </Svg>;
};

// ── three / vs6 · the toll gate: trades queue, each pays a coin; then two bars to scale: $3.05 toll vs −$0.06 edge.  b = [bars, edge label]
export const Toll3: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const gx = 620, ly = 640; const v = 330, dt = 0.42, x0 = 120; const bars = rp(t, b[0], 0.6, EIO); const lab = rp(t, b[1], 0.4);
  const dots: React.ReactNode[] = []; 
  for (let k = 0; k < 40; k++) { const t0 = k * dt - 1.4; const x = x0 + (t - t0) * v; if (x < x0 - 10) continue; const tc = t0 + (gx - x0) / v;
    if (x <= 1060) dots.push(<circle key={`d${k}`} cx={x} cy={ly - 40} r={13} fill="#fff" opacity={c01((1060 - x) / 120)} />);
    const ct = t - tc; if (ct >= 0 && ct < 0.55) dots.push(<Coin key={`c${k}`} x={gx + 10} y={ly - 120 + ct * ct * 900} r={26} t={t} s="$" size={26} col={NEG} o={1 - ct / 0.55} />); }
  const open = (() => { let m = 0; for (let k = 0; k < 40; k++) { const tc = k * dt - 1.4 + (gx - x0) / v; m = Math.max(m, c01(1 - Math.abs(t - tc) / 0.18)); } return m; })();
  const BX = 1300, Yb = 640, U = 420 / SRC.perTradeCost;
  return <Svg>
    <line x1={x0 - 40} x2={1060} y1={ly} y2={ly} stroke={W30} strokeWidth={2} />
    {dots}
    <TollGate7d x={gx} y={ly} s={1.25} open={open} t={t} />
    <Hero x={gx - 400} y={420} s="≈ $3" size={90} a="middle" c={NEG} o={rp(t, 0.1) * (1 - bars)} />
    <L x={gx} y={ly + 60} s="per trade" size={30} c="#fff" o={rp(t, 0.2)} />
    <g opacity={bars}>
      <line x1={BX - 60} x2={BX + 420} y1={Yb} y2={Yb} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
      <rect x={BX} y={Yb - SRC.perTradeCost * U * bars} width={150} height={SRC.perTradeCost * U * bars} rx={10} fill={NEG} opacity={0.9} />
      <rect x={BX + 240} y={Yb} width={150} height={Math.max(2, -SRC.perTradeEdge * U)} rx={1} fill="#fff" />
      <Hero x={BX + 75} y={Yb - SRC.perTradeCost * U - 30} s={`$${SRC.perTradeCost.toFixed(2)}`} size={70} a="middle" c={NEG} />
      <L x={BX + 75} y={Yb + 50} s="toll" size={32} c={NEG} />
      <Hero x={BX + 315} y={Yb + 100} s={`−$${(-SRC.perTradeEdge).toFixed(2)}`} size={64} a="middle" c="#fff" o={lab} />
      <L x={BX + 315} y={Yb + 146} s="edge" size={32} c="#fff" o={lab} />
      <path d={`M${BX + 390},${Yb - 8} l60,-60`} stroke="#fff" strokeWidth={2} opacity={lab} />
      <L x={BX + 460} y={Yb - 76} s="to scale" a="start" size={26} o={lab} />
    </g>
  </Svg>;
};

// ── total · the net line plunges (hit on the cue); −$53,122 slams on "minus"; the split bar: model −$979 vs costs −$52,143.  b = [minus]
export const Total53: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const X0 = 200, X1 = 1080, y0 = 230, k = 560 / 53122; const n = PNL.n; const d = rp(t, 0, 0.55, EIO); const hi = Math.max(1, Math.floor(d * n));
  const pts = PNL.net.slice(0, hi + 1).map((v, i) => [X0 + (i / n) * (X1 - X0), y0 - v * k] as const); const end = pts[pts.length - 1];
  const num = rp(t, b[0], 0.25, BACK); const split = rp(t, b[0] + 1.0, 0.7, EIO); const BX0 = 1150, BW = 600, gw = Math.max(6, (979 / 53122) * BW);
  return <Svg>
    <line x1={X0} x2={X1} y1={y0} y2={y0} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} /><L x={X0 - 14} y={y0 + 10} s="$0" a="end" size={30} c="#fff" />
    <path d={`${poly(pts)} L${end[0]},${y0} L${X0},${y0} Z`} fill={NEG} opacity={0.14} />
    <path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={end[0]} cy={end[1]} r={11} fill="#fff" />
    <Rings x={X1} y={y0 + 53122 * k} t={t} at={0.5} c={NEG} R={300} n={3} />
    {["Jan", "Oct"].map((m, i) => <L key={m} x={i ? X1 : X0} y={y0 + 53122 * k + 70} s={`${m} 2026`} size={26} a={i ? "end" : "start"} />)}
    <g transform={`translate(${1750},${430}) scale(${lerp(1.25, 1, num)})`}><Hero x={0} y={0} s={`−$${fmt(-SRC.net)}`} size={150} a="end" c={NEG} o={c01(num * 2)} /></g>
    <L x={1750} y={490} s="net · 17,096 trades" a="end" size={30} c="#fff" o={c01(num * 2)} />
    <g opacity={split}>
      <rect x={BX0} y={560} width={gw} height={60} rx={3} fill="#fff" />
      <rect x={BX0 + gw + 6} y={560} width={(BW - gw - 6) * split} height={60} rx={10} fill={NEG} />
      <L x={BX0} y={670} s="model −$979" a="start" size={30} c="#fff" />
      <L x={BX0 + BW} y={670} s={`costs −$${fmt(SRC.costs)}`} a="end" size={30} c={NEG} />
    </g>
  </Svg>;
};

// ── giant · the giant returns (gold, 190× the tiny), its little brother beside it; then "worst student".  b = [worst]
export const GiantBack: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const base = 840; const e = rp(t, 0, 0.5, BACK); const w = rp(t, b[0], 0.4, BACK); const wob = t > b[0] && t < b[0] + 0.6 ? Math.sin((t - b[0]) * 40) * 6 * (1 - (t - b[0]) / 0.6) : 0;
  return <Svg>
    <line x1={200} x2={1720} y1={base} y2={base} stroke={W30} strokeWidth={2} />
    <g opacity={e} transform={`translate(${wob},0)`}><GiantCube fs={false} t={t} x={720} y={base} anchor="bottom" size={50} scale={CUBE_VOL.large} glow={0.35 * (1 - w)} /></g>
    <g opacity={rp(t, 0.25, 0.5)}><GiantCube fs={false} t={t} x={1330} y={base} anchor="bottom" size={50} scale={CUBE_VOL.medium} color={TEAL} /></g>
    <Rings x={720} y={base - 290} t={t} at={0} c={GOLD} R={420} n={3} />
    <L x={720} y={base + 50} s="large · 25.5M" size={30} c={GOLD} o={e} /><L x={1330} y={base + 50} s="medium · 4.9M" size={30} c={TEAL} o={rp(t, 0.25)} />
    <g opacity={w} transform={`translate(720,${lerp(80, 130, w)})`}><Pill x={0} y={0} s="worst student" bg={NEG} size={40} /></g>
  </Svg>;
};

// ── predict / more / less · a balance: the brother's −$53,122 on the left pan, the giant on the right; it tips both ways.  b = [more, less]
export const PredictScale: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 420; const more = rp(t, b[0], 0.5, EIO), less = rp(t, b[1], 0.5, EIO);
  const tilt = (Math.sin(t * 3.2) * 4) * (1 - more) + 13 * more * (1 - less) - 13 * less + Math.sin(t * 3.2) * 1.5 * less; const a = (tilt * Math.PI) / 180;
  const E = (d: number) => [cx + Math.cos(a) * d, cy + Math.sin(a) * d] as const; const [lx, ly] = E(-480), [rx, ry] = E(480);
  const pan = (x: number, y: number) => <g><line x1={x} x2={x - 100} y1={y} y2={y + 170} stroke={W55} strokeWidth={2} /><line x1={x} x2={x + 100} y1={y} y2={y + 170} stroke={W55} strokeWidth={2} />
    <path d={`M${x - 150},${y + 170} Q${x},${y + 240} ${x + 150},${y + 170} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} /></g>;
  return <Svg>
    <path d={`M${cx},${cy} L${cx - 60},${cy + 400} L${cx + 60},${cy + 400} Z`} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    {pan(lx, ly)}{pan(rx, ry)}
    <GiantCube fs={false} t={t} x={lx} y={ly + 172} anchor="bottom" size={22} scale={CUBE_VOL.medium} color={TEAL} lattice={false} />
    <Hero x={lx} y={ly + 330} s={`−$${fmt(-SRC.net)}`} size={60} a="middle" c={NEG} />
    <GiantCube fs={false} t={t} x={rx} y={ry + 172} anchor="bottom" size={22} scale={CUBE_VOL.large} glow={0.3} />
    <Hero x={rx} y={ry + 330} s="?" size={90} a="middle" c={C.peach} />
    <g opacity={more * (1 - less)}><Pill x={rx} y={ry - 250} s="more?" bg={NEG} size={44} /></g>
    <g opacity={less}><Pill x={rx} y={ry - 250} s="less?" bg={POS} size={44} /></g>
    <Rings x={rx} y={ry} t={t} at={b[0]} c={NEG} R={200} n={2} /><Rings x={rx} y={ry} t={t} at={b[1]} c={POS} R={200} n={2} />
  </Svg>;
};

export { Rays };
