// orb · 10_lesson — the lesson is the stop: 2¢ + 2¢ eat 27 % of a 15¢ TQQQ risk, 7 % of a 60¢ QQQ risk; tight stop + perfect fills = headline.
// Then whose salary the cents are (market makers earning the bid/ask spread), Almgren–Chriss (2000) optimal execution, funds decide HOW to buy.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, TEAL, GOLD, LILAC } from "../../gpt2/hooks";
import { PersonBadge } from "../../gpt2/media";
import { SRC, LADDER_PATHS } from "../data";
import { Svg, Lb, Hero, W, pth, dr, upto, P2, Pill, LogoOr, usd, Strike } from "./09";

// ═════════ lesson · not the strategy, the stop: a fan of stop levels under one entry; at "stop" they light up, tight → wide.  b = stop
export const StopFan: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const yE = 330, x0 = 260, x1 = 1660; const d = rp(t, 0, 1, EIO); const lit = rp(t, b - 0.2, 0.6);
  const path = Array.from({ length: 90 }, (_, k) => [x0 + k * 15.7, yE - 90 * Math.sin(k * 0.08) + 28 * Math.sin(k * 0.9) + 14 * Math.sin(k * 2.3)] as P2);
  const stops = [0.05, 0.1, 0.18, 0.28, 0.42, 0.6];
  return <Svg>
    {dr(pth(path), d * (1 - 0.6 * lit), "#fff", 3)}
    <line x1={x0} x2={x1} y1={yE} y2={yE} stroke="#fff" strokeWidth={3} />
    <Lb x={x0 - 20} y={yE + 10} s="entry" a="end" size={28} c="#fff" />
    {stops.map((f, i) => { const y = yE + f * 800; const col = i === 0 ? NEG : i === stops.length - 1 ? POS : C.peach;
      return <g key={i} opacity={rp(t, 0.3 + i * 0.12)}>
        <line x1={x0} x2={x1} y1={y} y2={y} stroke={col} strokeWidth={2 + 3 * lit} strokeDasharray="12 8" opacity={0.35 + 0.65 * lit} />
        <rect x={x1 + 20} y={yE} width={18} height={y - yE} rx={6} fill={col} opacity={0.15 + 0.5 * lit} transform={`translate(${i * 26},0)`} /></g>; })}
    <Pill x={x0 + 130} y={yE + 0.05 * 800 + 46} s="tight" bg={NEG} o={lit} />
    <Pill x={x0 + 130} y={yE + 0.6 * 800 - 40} s="wide" bg={POS} o={lit} />
    <Pill x={960} y={yE + 0.18 * 800} s="stop" bg={C.peach} size={40} o={lit} />
  </Svg>;
};

// ═════════ tqqq27 / qqq7 · the risk wheel: the stop distance cut into 1¢ sectors; 2¢ in and 2¢ out eat 4 of them.  b = [in, out, pct]
export const RiskWheel: React.FC<{ t: number; n: number; tick: string; pct: number; b: [number, number, number]; ghost?: boolean }> = ({ t, n, tick, pct, b, ghost }) => {
  const cx = ghost ? 960 : 760, cy = 470, R = 300, r0 = 120; const e = rp(t, 0, 0.6, EIO);
  const sec = (k: number) => { const a0 = -Math.PI / 2 + (k / n) * Math.PI * 2, a1 = -Math.PI / 2 + ((k + 1) / n) * Math.PI * 2 - 0.008; const g = n > 30 ? 0 : 0.012;
    const P = (r: number, a: number) => `${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`; return `M${P(r0, a0 + g)} L${P(R, a0 + g)} A${R},${R} 0 0 1 ${P(R, a1)} L${P(r0, a1)} A${r0},${r0} 0 0 0 ${P(r0, a0 + g)} Z`; };
  const fi = rp(t, b[0], 0.5), fo = rp(t, b[1], 0.5); const cnt = rp(t, b[2] - 0.2, 0.7, EIO);
  return <Svg>
    {Array.from({ length: n }, (_, k) => { const eaten = k < 2 ? fi : k < 4 ? fo : 0; return <path key={k} d={sec(k)} fill={eaten > 0 ? NEG : POS} fillOpacity={eaten > 0 ? 0.2 + 0.7 * eaten : 0.18} stroke={eaten > 0.5 ? NEG : POS} strokeOpacity={0.6} strokeWidth={1.2} opacity={rp(t, (k / n) * 0.6, 0.3)} />; })}
    <circle cx={cx} cy={cy} r={R + 30} fill="none" stroke={W(0.25)} strokeDasharray="2 8" transform={`rotate(${t * 8} ${cx} ${cy})`} />
    <Hero x={cx} y={cy + 30} s={tick} size={84} c="#fff" o={e} />
    <Lb x={cx} y={cy + 80} s={`stop ${n}¢`} size={30} c={W(0.75)} o={e} />
    <Pill x={1460} y={260} s="2¢ in" bg={NEG} o={fi} /><Pill x={1460} y={340} s="2¢ out" bg={NEG} o={fo} />
    <Hero x={1460} y={600} s={`${Math.round(pct * cnt)}%`} size={180} c={NEG} o={rp(t, b[2] - 0.2, 0.3)} />
    <Lb x={1460} y={670} s="of your risk" size={34} c="#fff" o={cnt} />
  </Svg>;
};

/** qqq7 · the wide QQQ wheel, with the TQQQ wheel shrunk beside it for scale. */
export const TwoWheels: React.FC<{ t: number; b: number }> = ({ t, b }) => <>
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}><g transform="translate(-220,192) scale(0.55)" opacity={0.55}>
    {Array.from({ length: 15 }, (_, k) => { const a0 = -Math.PI / 2 + (k / 15) * Math.PI * 2, a1 = a0 + (Math.PI * 2) / 15 - 0.03; return <path key={k} d={`M${1000 + Math.cos(a0) * 120},${470 + Math.sin(a0) * 120} L${1000 + Math.cos(a0) * 300},${470 + Math.sin(a0) * 300} A300,300 0 0 1 ${1000 + Math.cos(a1) * 300},${470 + Math.sin(a1) * 300} L${1000 + Math.cos(a1) * 120},${470 + Math.sin(a1) * 120} Z`} fill={k < 4 ? NEG : POS} fillOpacity={k < 4 ? 0.8 : 0.18} stroke={k < 4 ? NEG : POS} />; })}
    <text x={1000} y={490} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={70} fontWeight={300}>TQQQ</text><text x={1000} y={880} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={110} fontWeight={300}>27%</text></g></svg>
  <RiskWheel t={t} n={60} tick="QQQ" pct={SRC.riskShareQQQ} b={[0.1, 0.4, b]} ghost />
</>;

// ═════════ headline · same strategy, two fills: perfect (0¢) → $6,592,088 towers; 2¢ → $18,587.  b = [perfect, headline]
export const Headline: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 240, x1 = 1500, Y = (v: number) => 820 - ((Math.log10(v) - 3) / 4) * 640; const d = rp(t, 0.1, 1.4, EIO);
  const P = (k: number) => LADDER_PATHS[k].path.map((v, i, a) => [x0 + (i / (a.length - 1)) * (x1 - x0), Y(v)] as P2);
  const perf = P(0), real = P(4); const hl = rp(t, b[1] - 0.2, 0.5);
  return <Svg>
    {[1e3, 1e4, 1e5, 1e6, 1e7].map((v, k) => <g key={v}><line x1={x0} x2={x1} y1={Y(v)} y2={Y(v)} stroke={W(0.12)} strokeDasharray="3 9" /><Lb x={x0 - 20} y={Y(v) + 9} s={["$1k", "$10k", "$100k", "$1M", "$10M"][k]} a="end" size={24} c={W(0.55)} /></g>)}
    <path d={pth(upto(perf, d))} fill="none" stroke={GOLD} strokeWidth={4 + 8 * hl} strokeOpacity={0.9} strokeLinejoin="round" />
    <path d={pth(upto(real, d))} fill="none" stroke={NEG} strokeWidth={4} strokeLinejoin="round" />
    <g opacity={rp(t, 1.4)}><Lb x={x1 + 20} y={Y(SRC.tight0) + 10} s={usd(SRC.tight0)} a="start" size={34} c={GOLD} /><Lb x={x1 + 20} y={Y(SRC.ladder[4][1]) + 10} s={usd(SRC.ladder[4][1])} a="start" size={34} c={NEG} /></g>
    <Pill x={720} y={200} s="tight stop" o={rp(t, 0.2)} /><Pill x={960} y={200} s="+" o={rp(t, b[0] - 0.2)} /><Pill x={1180} y={200} s="perfect fills" bg={GOLD} o={rp(t, b[0])} />
    <Pill x={x1 - 60} y={Y(SRC.tight0) - 70} s="headline" bg={GOLD} size={38} o={hl} />
  </Svg>;
};

// ═════════ wider · share of risk eaten = 4¢ / stop: a hyperbola; TQQQ (15¢, 27 %) and QQQ (60¢, 7 %) sit on it; the edge that survives fills above.  b = [less, edge]
export const CostHyper: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 300, x1 = 1640, y0 = 800, X = (c: number) => x0 + (c / 70) * (x1 - x0), Y = (p: number) => y0 - p * 14; const f = (c: number) => (4 / c) * 100;
  const pts = Array.from({ length: 140 }, (_, k) => { const c = 6 + (k / 139) * 64; return [X(c), Y(Math.min(40, f(c)))] as P2; }); const d = rp(t, 0, 1, EIO);
  const slide = rp(t, b[0], 1.6, EIO); const cNow = lerp(15, 60, slide); const ed = rp(t, b[1] - 0.3, 0.6);
  return <Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} /><line x1={x0} x2={x0} y1={y0} y2={Y(42)} stroke={W(0.5)} strokeWidth={2} />
    {[10, 20, 30, 40].map((p) => <g key={p}><line x1={x0} x2={x1} y1={Y(p)} y2={Y(p)} stroke={W(0.1)} strokeDasharray="3 9" /><Lb x={x0 - 20} y={Y(p) + 9} s={`${p}%`} a="end" size={24} c={W(0.55)} /></g>)}
    {[0, 15, 30, 45, 60].map((c) => <Lb key={c} x={X(c)} y={y0 + 44} s={`${c}¢`} size={24} c={W(0.55)} />)}
    <Lb x={x1} y={y0 + 90} s="stop" a="end" size={30} c="#fff" />
    {ed > 0 && <path d={`${pth(pts.filter((p) => p[0] <= X(cNow)))} L${X(cNow)},${Y(42)} L${X(6)},${Y(42)} Z`} fill={POS} fillOpacity={0.14 * ed} />}
    {dr(pth(pts), d, NEG, 5)}
    <Lb x={X(40)} y={Y(f(40)) - 30} s="4¢ / stop" size={36} c={NEG} o={d} />
    {[[15, SRC.riskShareTQQQ, "TQQQ"], [60, SRC.riskShareQQQ, "QQQ"]].map(([c, p, s]) => <g key={s as string} opacity={rp(t, 0.6)}>
      <circle cx={X(c as number)} cy={Y(p as number)} r={12} fill="#fff" /><Lb x={X(c as number) + 24} y={Y(p as number) - 24} s={`${s} · ${p}%`} a="start" size={30} c="#fff" /></g>)}
    <circle cx={X(cNow)} cy={Y(f(cNow))} r={18} fill="none" stroke={GOLD} strokeWidth={4} opacity={rp(t, b[0])} />
    <Pill x={X(48)} y={Y(30)} s="edge survives" bg={POS} o={ed} />
  </Svg>;
};

// ═════════ salary · 2¢ coins fall and stack into a column that keeps growing: somebody's salary.  b = salary
export const CentStack: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const n = Math.floor(lerp(0, 46, rp(t, 0.1, 3.2, (x) => x))); const s = rp(t, b, 0.6);
  return <Svg>
    {Array.from({ length: 5 }, (_, col) => Array.from({ length: n }, (_, k) => { if ((k + col * 3) % 5 > col + 1) return null; const x = 560 + col * 200, y = 800 - k * 13; return <ellipse key={`${col}-${k}`} cx={x} cy={y} rx={70} ry={14} fill={GOLD} fillOpacity={0.35} stroke={GOLD} strokeWidth={2} />; }))}
    {Array.from({ length: 6 }, (_, k) => { const ph = ((t * 1.3 + k / 6) % 1); return <g key={k} transform={`translate(${560 + (k % 5) * 200},${lerp(120, 560, ph)})`} opacity={1 - ph * 0.5}><circle r={34} fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={3} /><text y={11} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={26}>2¢</text></g>; })}
    <Hero x={1600} y={400} s="Σ 2¢" size={130} c={GOLD} o={rp(t, 0.6)} />
    <Pill x={1600} y={500} s="salary" bg={GOLD} size={40} o={s} />
    <Pill x={1600} y={580} s="not rounding" o={rp(t, 1.4) * (1 - s)} />
  </Svg>;
};

// ═════════ makers · the order book: cumulative bids (mint) and asks (coral) as staircases; the gap is the spread they earn.  b = [jane, citadel, spread]
export const Spread: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const mid = 960, gap = 70, y0 = 800; const q = rng(14); const lv = Array.from({ length: 14 }, () => 20 + q() * 46); const e = rp(t, 0, 1, EIO); const sp = rp(t, b[2], 0.6);
  const stair = (sg: number) => { let x = mid + sg * gap, y = y0; const pts: P2[] = [[x, y0]]; lv.forEach((h, k) => { if (k / lv.length > e) return; y -= h * 0.55 + k * 1.4; pts.push([x, y]); x += sg * 52; pts.push([x, y]); }); return pts; };
  const B = stair(-1), A = stair(1);
  const pulse = (t * 2) % 1;
  return <><Svg>
    <line x1={200} x2={1720} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} />
    <path d={`${pth(B)} L${B[B.length - 1][0]},${y0} Z`} fill={POS} fillOpacity={0.2} /><path d={pth(B)} fill="none" stroke={POS} strokeWidth={4} />
    <path d={`${pth(A)} L${A[A.length - 1][0]},${y0} Z`} fill={NEG} fillOpacity={0.2} /><path d={pth(A)} fill="none" stroke={NEG} strokeWidth={4} />
    <Pill x={mid - 360} y={y0 + 50} s="bid" bg={POS} o={e} /><Pill x={mid + 360} y={y0 + 50} s="ask" bg={NEG} o={e} />
    <rect x={mid - gap} y={300} width={gap * 2} height={y0 - 300} fill={GOLD} fillOpacity={0.25 * sp} stroke={GOLD} strokeOpacity={sp} strokeWidth={2} />
    {sp > 0 && [0, 1, 2].map((k) => { const ph = (pulse + k / 3) % 1; return <circle key={k} cx={mid} cy={lerp(y0 - 20, 330, ph)} r={14} fill={GOLD} opacity={sp * (1 - ph)} />; })}
    <Pill x={mid} y={260} s="spread" bg={GOLD} size={36} o={sp} />
  </Svg><LogoOr slug="jane-street" name="Jane Street" t={t} at={b[0]} x={560} y={170} h={70} /><LogoOr slug="citadel-securities" name="Citadel Securities" t={t} at={b[1]} x={1360} y={170} h={70} /></>;
};

// ═════════ millions · one trading day as a dial; every tick a round trip across the spread — the dial fills black with ticks.
export const Millions: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 450, R = 330; const n = Math.floor(lerp(40, 1800, rp(t, 0, 1.6, (x) => x * x))); const q = rng(9);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.3)} strokeWidth={2} />
    {Array.from({ length: n }, (_, k) => { const a = q() * Math.PI * 2, r = R * Math.sqrt(q()); return <circle key={k} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={2.4} fill={k % 2 ? GOLD : "#fff"} opacity={0.7} />; })}
    <line x1={cx} y1={cy} x2={cx + Math.cos(t * 6) * R} y2={cy + Math.sin(t * 6) * R} stroke="#fff" strokeWidth={3} />
    <Pill x={cx} y={cy + R + 70} s="× millions / day" bg={GOLD} size={38} o={rp(t, 0.2)} />
  </Svg>;
};

// ═════════ almgren · optimal liquidation trajectories x(t) = X·sinh(κ(T−t)) / sinh(κT): from patient (straight) to urgent (convex).  b = [chriss, cost]
export const ACTraj: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 760, x1 = 1700, y0 = 780, y1 = 200; const ks = [0.01, 1, 2.5, 5, 9]; const d = rp(t, 0.3, 1.4, EIO);
  const traj = (k: number) => Array.from({ length: 80 }, (_, i) => { const u = i / 79; const v = k < 0.05 ? 1 - u : Math.sinh(k * (1 - u)) / Math.sinh(k); return [lerp(x0, x1, u), lerp(y0, y1, v)] as P2; });
  const cost = rp(t, b[1], 0.6);
  return <><Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} /><line x1={x0} x2={x0} y1={y0} y2={y1 - 30} stroke={W(0.5)} strokeWidth={2} />
    <Lb x={x1} y={y0 + 46} s="time" a="end" size={28} c="#fff" /><Lb x={x0 + 16} y={y1 - 40} s="shares left" a="start" size={28} c="#fff" />
    {ks.map((k, i) => <g key={k}>{dr(pth(traj(k)), rp(t, 0.3 + i * 0.15, 1.2, EIO), [TEAL, POS, C.peach, GOLD, NEG][i], 4)}</g>)}
    <Lb x={1240} y={170} s="x(t) = X · sinh κ(T−t) / sinh κT" size={36} c={C.peach} o={d} />
    <Pill x={x1 - 120} y={y1 + 40} s="patient" bg={TEAL} o={cost} /><Pill x={x0 + 150} y={y0 - 60} s="urgent" bg={NEG} o={cost} />
  </Svg>
    <PersonBadge slug="robert-almgren" name="Robert Almgren" t={t} at={0} x={360} y={330} r={150} />
    <Svg><Pill x={360} y={680} s="Neil Chriss" o={rp(t, b[0])} /></Svg>
  </>;
};

// ═════════ field · the efficient frontier of execution: expected cost E vs risk V, traced by κ; min E + λV.  b = two (thousand)
export const ACFrontier: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 360, x1 = 1600, y0 = 800, y1 = 200; const d = rp(t, 0, 1.2, EIO);
  const pts = Array.from({ length: 100 }, (_, i) => { const k = 0.05 + (i / 99) * 6; const V = 1 / (1 + k * 0.9), E = 0.12 + 0.85 * (k / 6) ** 1.6; return [lerp(x0, x1, V), lerp(y0, y1, E)] as P2; });
  const u = (Math.sin(t * 1.2) + 1) / 2; const p = pts[Math.round(lerp(10, 90, u))];
  const yr = rp(t, b - 0.2, 0.5);
  return <Svg>
    <line x1={x0} x2={x1 + 60} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} /><line x1={x0} x2={x0} y1={y0} y2={y1 - 40} stroke={W(0.5)} strokeWidth={2} />
    <Lb x={x1 + 60} y={y0 + 46} s="risk V" a="end" size={30} c="#fff" /><Lb x={x0 + 16} y={y1 - 50} s="cost E" a="start" size={30} c="#fff" />
    {Array.from({ length: 6 }, (_, k) => <line key={k} x1={x0} y1={lerp(y0, y1, 0.15 + k * 0.17)} x2={x0 + 900} y2={lerp(y0, y1, 0.15 + k * 0.17) + 500} stroke={W(0.08)} />)}
    {dr(pth(pts), d, GOLD, 6)}
    <circle cx={p[0]} cy={p[1]} r={14} fill="#fff" opacity={rp(t, 1)} />
    <Lb x={1250} y={260} s="min  E[cost] + λ · Var[cost]" size={38} c={C.peach} o={rp(t, 0.5)} />
    <Hero x={1340} y={560} s="2000" size={150} c={GOLD} o={yr} /><Pill x={1340} y={640} s="Almgren–Chriss" bg={GOLD} o={yr} />
  </Svg>;
};

// ═════════ funds · HOW to buy: one parent block sliced into child orders along the U-shaped intraday volume curve.  b = [how, what]
export const Slicing: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 300, x1 = 1620, y0 = 800; const n = 26; const U = (u: number) => 0.35 + 1.6 * (u - 0.5) ** 2 * 2.4; const sl = rp(t, 0.6, 1.4, EIO);
  const block = 1 - sl;
  return <Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} />
    <Lb x={x0} y={y0 + 46} s="9:30" size={26} c={W(0.6)} /><Lb x={x1} y={y0 + 46} s="16:00" size={26} c={W(0.6)} />
    <rect x={lerp(x0, 860, 1)} y={260} width={200} height={480 * block} rx={10} fill={C.peach} opacity={block} />
    {Array.from({ length: n }, (_, k) => { const u = (k + 0.5) / n; const h = 340 * U(u) * 0.5; const xx = x0 + u * (x1 - x0) - 18; const f = rp(t, 0.6 + k * 0.04, 0.5, EIO);
      return <rect key={k} x={lerp(960, xx, f)} y={lerp(500, y0 - h, f)} width={36} height={h * f} rx={6} fill={C.peach} opacity={f * 0.85} />; })}
    {dr(pth(Array.from({ length: 60 }, (_, k) => { const u = k / 59; return [x0 + u * (x1 - x0), y0 - 340 * U(u) * 0.5 - 30] as P2; })), rp(t, 1.4, 0.8), TEAL, 3)}
    <Pill x={x1 - 120} y={360} s="volume" bg={TEAL} o={rp(t, 1.6)} />
    <Pill x={760} y={180} s="how" bg={C.peach} size={44} o={rp(t, b[0])} /><g opacity={rp(t, b[1]) * 0.5}><Pill x={1160} y={180} s="what" size={44} /></g>
  </Svg>;
};

// ═════════ retail · the backtest assumes cost = 0: the frontier is flattened onto the axis.
export const AssumeAway: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 360, x1 = 1600, y0 = 760, y1 = 220; const f = rp(t, 0.6, 1, EIO);
  const pts = Array.from({ length: 100 }, (_, i) => { const k = 0.05 + (i / 99) * 6; const V = 1 / (1 + k * 0.9), E = 0.12 + 0.85 * (k / 6) ** 1.6; return [lerp(x0, x1, V), lerp(y0, lerp(y1, y0, f), E)] as P2; });
  return <Svg>
    <line x1={x0} x2={x1 + 60} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} /><line x1={x0} x2={x0} y1={y0} y2={y1 - 40} stroke={W(0.5)} strokeWidth={2} />
    <Lb x={x0 + 16} y={y1 - 50} s="cost E" a="start" size={30} c="#fff" />
    <path d={pth(pts)} fill="none" stroke={f > 0.9 ? NEG : GOLD} strokeWidth={6} />
    <Hero x={1200} y={420} s="cost = 0" size={110} c={NEG} o={rp(t, 0.9)} />
    <Strike t={t} at={1.6} x={1200} y={385} s={170} />
    <Pill x={1200} y={220} s="retail backtest" o={rp(t, 0.3)} />
  </Svg>;
};
