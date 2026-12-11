// gpt7 · 09_bounce — new native figures: hard-hit wrappers (zn, bounce, infra), the yacht callback, the LIBOR group chat (no words),
// "it doesn't pay", the VILLAIN's first appearance (TollGate: a coral toll gate every trade must pass) and the bonds-out ending.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, Tag, EIO, GOLD } from "../../gpt2/hooks";
import { Svg, L, Hero } from "../../gpt2/figs/A08";
import { ZNCloud, ZBCloud, OrderBook, Infra, Rediscover } from "../../gpt2/figs/A10";
import { Coin } from "../../carry2/figs/01";
import { Strike } from "../../carry2/figs/05";
import { SRC } from "../data";
import { QMark } from "../story";
import { Shock } from "./07";
import { DotRow, RX10, RYr } from "./08";

const W = (a: number) => `rgba(255,255,255,${a})`;
type P2 = readonly [number, number];
const pth = (pts: readonly P2[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

// ═════════ THE VILLAIN — the toll gate. A coral booth + striped barrier arm + a coin sign carrying `label` ("2 ticks" here, "$3" later).
/** TollGate — use inside an <svg>. (x, y) = foot of the post on the road; the arm points LEFT (traffic comes from the left).
 *  s = scale · at = appear time (local s) · lift 0 = closed … 1 = raised · label = text on the coin sign · pulse = local time of a "paid" flash (optional). */
export const TollGate: React.FC<{ t: number; x: number; y: number; s?: number; at?: number; lift?: number; label?: string; pulse?: number; o?: number }> = ({ t, x, y, s = 1, at = 0, lift = 0, label = "$3", pulse, o = 1 }) => {
  const e = rp(t, at, 0.5, EIO); const L0 = 380; const ang = lift * 78; const glow = 0.5 + 0.5 * Math.sin(t * 4);
  const pf = pulse === undefined ? 0 : c01((t - pulse) / 0.7);
  const fs = label.length > 3 ? 40 : 58;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={e * o}>
    {/* booth */}
    <g transform={`translate(0,${(1 - e) * 40})`}>
      <path d="M18,0 L18,-210 L150,-210 L150,0" fill="rgba(4,9,13,0.7)" stroke={NEG} strokeWidth={4} />
      <path d="M2,-210 L84,-262 L166,-210 Z" fill={NEG} fillOpacity={0.25} stroke={NEG} strokeWidth={4} strokeLinejoin="round" />
      <rect x={40} y={-180} width={88} height={64} rx={8} fill={NEG} fillOpacity={0.12 + 0.12 * glow} stroke={NEG} strokeWidth={3} />
      <line x1={18} x2={150} y1={-70} y2={-70} stroke={NEG} strokeOpacity={0.5} strokeWidth={2} />
    </g>
    {/* post + arm (pivot at (0,-100)), striped coral/white */}
    <rect x={-14} y={-130} width={28} height={130} rx={6} fill="rgba(4,9,13,0.8)" stroke={NEG} strokeWidth={3} />
    <g transform={`translate(0,-100) rotate(${ang})`}>
      <rect x={-L0} y={-11} width={L0 * e} height={22} rx={11} fill="#fff" transform={`translate(${L0 * (1 - e)},0)`} />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-L0 + k * 64 + 8 + L0 * (1 - e)} y={-11} width={30} height={22} fill={NEG} />)}
      <circle cx={-L0 + 8 + L0 * (1 - e)} cy={0} r={9} fill={NEG} />
    </g>
    <circle cx={0} cy={-100} r={16} fill={NEG} stroke="#fff" strokeWidth={3} />
    {/* coin sign */}
    <g transform={`translate(84,-350)`}>
      <circle r={86 + 10 * glow} fill="none" stroke={NEG} strokeOpacity={0.25} strokeWidth={2} />
      <circle r={74} fill={NEG} fillOpacity={0.16 + 0.25 * (pf > 0 && pf < 1 ? 1 - pf : 0)} stroke={NEG} strokeWidth={4} />
      <circle r={60} fill="none" stroke={NEG} strokeOpacity={0.5} strokeDasharray="3 7" transform={`rotate(${t * 50})`} />
      <text y={fs * 0.36} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={fs} fontWeight={400} letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{label}</text>
      <line x1={0} x2={0} y1={74} y2={92} stroke={NEG} strokeWidth={4} />
    </g>
    {pf > 0 && pf < 1 && [0, 0.18].map((d, k) => { const f = c01((pf - d) / 0.82); return <circle key={k} cx={84} cy={-350} r={80 + 220 * f} fill="none" stroke={NEG} strokeWidth={5 * (1 - f) + 1} opacity={1 - f} />; })}
  </g>;
};

/** slip · the villain is seeded: the "+½" bond edge rolls toward the coral gate ("2 ticks"), pays on "two", the arm lifts, and it rolls on drained. b = [two] */
export const SlipToll: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const gx = 1120, gy = 700; const road = rp(t, 0, 0.5, EIO);
  const stop = gx - 380 * 1.2 - 70; const pay = b[0]; const lift = rp(t, pay + 0.15, 0.4, EIO) * (1 - rp(t, pay + 1.5, 0.4, EIO));
  const xA = lerp(260, stop, rp(t, 0.15, pay - 0.15, EIO)); const xB = lerp(stop, 1620, rp(t, pay + 0.35, 1.1, EIO)); const x = t < pay + 0.35 ? xA : xB;
  const drained = rp(t, pay, 0.5); const r = lerp(58, 34, drained); const col = drained > 0.5 ? NEG : POS;
  return <Svg>
    <line x1={200} x2={lerp(200, 1720, road)} y1={gy} y2={gy} stroke={W(0.5)} strokeWidth={3} />
    {Array.from({ length: 16 }, (_, k) => <line key={k} x1={230 + k * 96} x2={270 + k * 96} y1={gy + 26} y2={gy + 26} stroke={W(0.2)} strokeWidth={3} opacity={road} />)}
    <TollGate t={t} x={gx} y={gy} s={1.2} at={0.05} lift={lift} label="2 ticks" pulse={pay} />
    {/* the trade's tiny edge */}
    <Coin x={x} y={gy - r - 4} r={r} t={t} s={drained > 0.5 ? "" : "+½"} size={r * 0.75} col={col} flip={drained > 0.5 ? 0 : (x - 260) / 60} />
    {/* drain particles at the gate */}
    {Array.from({ length: 10 }, (_, k) => { const f = c01((t - pay - k * 0.04) / 0.6); return f > 0 && f < 1 && <circle key={k} cx={stop + 20 + f * (gx + 100 - stop - 20)} cy={gy - 60 - Math.sin(f * Math.PI) * 220 - (k % 3) * 20 - f * 230} r={6} fill={POS} opacity={1 - f} />; })}
    <L x={gx + 210} y={gy - 410} s="per round trip" a="start" c="#fff" size={32} o={rp(t, pay + 0.6)} />
    <Tag x={360} y={gy - 190} s="edge" bg={POS} size={28} o={rp(t, 0.3) * (1 - drained)} />
  </Svg>;
};

/** zn · hit: the ZN cloud tilts to r = 0.25 (lands before "five") with a shock on the cue. */
export const ZNHit: React.FC<{ t: number }> = ({ t }) => <><ZNCloud t={t * 1.3 + 0.2} /><Svg><Shock t={t} at={0} x={680} y={470} c={POS} R={460} /></Svg></>;
/** zb · the ZB cloud lands at 0.22 on "two two". */
export const ZBFast: React.FC<{ t: number }> = ({ t }) => <ZBCloud t={t * 2 + 0.3} />;
/** bounce · OrderBook with a shock on the bouncing last print exactly on the cue. b = [bounce] */
export const BounceHit: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <><OrderBook t={t} beats={b} /><Svg><Shock t={t} at={b[0]} x={1520} y={447} c="#fff" R={360} /></Svg></>;
/** infra · the model-edge strike starts on the cue (shock), racks light up on "infrastructure". b = [infrastructure] */
export const InfraHit: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <><Infra t={t + 0.25} beats={[b[0] + 0.25]} /><Svg><Shock t={t} at={0} x={500} y={460} c={NEG} R={420} /></Svg></>;
/** micro · 1984 → 2026 arc; the 1984 end pulses again on "nineteen-eighties". b = [eighties] */
export const Rediscover7: React.FC<{ t: number; b: [number] }> = ({ t, b }) => <><Rediscover t={t} /><Svg><Shock t={t} at={b[0]} x={300 + (4 / 50) * 1320} y={680} c="#fff" R={260} /></Svg></>;

/** yacht2 · "I started looking at yachts again": a gold line-yacht draws on, sail number = the ZN correlation. */
export const YachtAgain: React.FC<{ t: number }> = ({ t }) => {
  const cx = 960, cy = 500; const d = rp(t, 0, 0.9, EIO);
  const segs: [P2, P2][] = [[[-420, 120], [420, 120]], [[420, 120], [300, 230]], [[300, 230], [-330, 230]], [[-330, 230], [-420, 120]],
    [[-40, 110], [-40, -280]], [[-60, -250], [-360, 90]], [[-360, 90], [-60, 90]], [[-20, -270], [330, 90]], [[330, 90], [-20, 90]],
    [[-260, 165], [-200, 165]], [[-120, 165], [-60, 165]], [[20, 165], [80, 165]], [[160, 165], [220, 165]]];
  return <Svg>
    {Array.from({ length: 4 }, (_, k) => { const y = cy + 270 + k * 24; const pts = Array.from({ length: 70 }, (_, i) => [cx - 640 + i * 18.5, y + Math.sin(i * 0.5 + t * 2.4 + k) * 7] as P2); return <path key={k} d={pth(pts)} fill="none" stroke={W(0.35 - k * 0.07)} strokeWidth={2} opacity={d} />; })}
    <g transform={`translate(${cx},${cy + Math.sin(t * 2) * 6}) rotate(${Math.sin(t * 1.6) * 1.2})`}>
      {segs.map(([A, B], k) => { const u = c01(d * 1.5 - k * 0.04); return <line key={k} x1={A[0]} y1={A[1]} x2={lerp(A[0], B[0], u)} y2={lerp(A[1], B[1], u)} stroke={GOLD} strokeWidth={4} strokeLinecap="round" />; })}
      <text x={105} y={20} textAnchor="middle" fill={GOLD} fontFamily={display} fontWeight={300} fontSize={56} opacity={rp(t, 0.6)} style={{ fontVariantNumeric: "tabular-nums" }}>0.25</text>
    </g>
    {[0, 1, 2, 3].map((k) => { const a = rp(t, 0.5 + k * 0.15, 0.5); const x = cx + [-520, 500, -300, 420][k], y = [230, 210, 120, 110][k]; return <path key={k} d={`M${x},${y - 22} L${x + 6},${y - 6} L${x + 22},${y} L${x + 6},${y + 6} L${x},${y + 22} L${x - 6},${y + 6} L${x - 22},${y} L${x - 6},${y - 6} Z`} fill={GOLD} opacity={a * (0.6 + 0.4 * Math.sin(t * 6 + k))} />; })}
  </Svg>;
};

/** libor · "they agreed on the number in a group chat": six chat bubbles typing, linked as a complete graph K₆, converge into ONE number dot. No words, no rate. b = [agreed, number] */
export const GroupChat: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470, R = 340; const cv = rp(t, b[0], 0.9, EIO); const one = rp(t, b[1], 0.4, EIO);
  const P = Array.from({ length: 6 }, (_, k) => { const a = -Math.PI / 2 + (k / 6) * Math.PI * 2; return [cx + Math.cos(a) * R * 1.25, cy + Math.sin(a) * R * 0.95] as P2; });
  const pos = (k: number): P2 => [lerp(P[k][0], cx, cv), lerp(P[k][1], cy, cv)];
  const edges: [number, number][] = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) edges.push([i, j]);
  return <Svg>
    {edges.map(([i, j], k) => { const e = rp(t, 0.8 + k * 0.05, 0.4); const A = pos(i), B = pos(j); return <line key={k} x1={A[0]} y1={A[1]} x2={lerp(A[0], B[0], e)} y2={lerp(A[1], B[1], e)} stroke={C.peach} strokeOpacity={0.35 * (1 - one)} strokeWidth={2} strokeDasharray="4 7" />; })}
    {P.map((_, k) => { const e = rp(t, 0.05 + k * 0.14, 0.4, EIO); const [x, y] = pos(k); const s = lerp(1, 0.25, cv) * e; const left = x < cx;
      return <g key={k} transform={`translate(${x},${y}) scale(${s})`} opacity={1 - one}>
        <rect x={-110} y={-62} width={220} height={124} rx={36} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={4} />
        <path d={left ? "M70,58 L118,100 L30,62" : "M-70,58 L-118,100 L-30,62"} fill="rgba(4,9,13,0.7)" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
        {[0, 1, 2].map((j) => { const ph = (t * 2.4 - j * 0.25 + k * 0.3) % 1; return <circle key={j} cx={-44 + j * 44} cy={-6 * Math.max(0, Math.sin(ph * Math.PI))} r={14} fill={k % 2 ? C.peach : "#fff"} />; })}
      </g>; })}
    <g opacity={one}><circle cx={cx} cy={cy} r={52} fill={C.peach} /><circle cx={cx} cy={cy} r={70 + 10 * Math.sin(t * 5)} fill="none" stroke={C.peach} strokeWidth={3} />
      <line x1={cx - 600} x2={cx + 600} y1={cy} y2={cy} stroke={C.peach} strokeOpacity={0.4} strokeDasharray="6 10" /></g>
    <Shock t={t} at={b[1]} x={cx} y={cy} c={C.peach} R={420} />
  </Svg>;
};

/** pay · "And it doesn't pay": the bounce saw-tooth earns a "$" that gets struck out on "pay". b = [pay] */
export const NoPay: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const q = rng(1984); const qs = Array.from({ length: 28 }, () => (q() < 0.5 ? 1 : -1)); const d = rp(t, 0, 0.8, EIO);
  const pts = qs.map((s, i) => [260 + i * 52, 760 - s * 40] as P2);
  return <Svg>
    <line x1={240} x2={1700} y1={720} y2={720} stroke={POS} strokeOpacity={0.4} strokeDasharray="5 8" /><line x1={240} x2={1700} y1={800} y2={800} stroke={NEG} strokeOpacity={0.4} strokeDasharray="5 8" />
    <path d={pth(pts.slice(0, Math.max(2, Math.floor(pts.length * d))))} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
    <Coin x={960} y={400} r={170 * rp(t, 0.05, 0.4, EIO)} t={t} s="$" size={170} col={POS} />
    <Strike t={t} at={b[0]} x={960} y={400} s={190} />
  </Svg>;
};

/** out / left / anyway · ZN and ZB are struck and drop out; the eight that remain pulse on "Eight"; "0" on "zero"; then the "?". b = [eight, zero, anyway] */
export const BondsOut: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x8 = rp(t, 0.1, 0.4); const fall = rp(t, 0.45, 0.8, EIO); const p8 = t > b[0] ? (t - b[0]) * 1.3 : 0; const z = rp(t, b[1], 0.4, EIO);
  return <Svg>
    <DotRow t={t} e={1} bond={1 - fall} bondO={1 - fall} pulse8={p8 > 0 && p8 < 1 ? p8 : 0} />
    {[8, 9].map((i) => { const x = RX10(i), y = RYr(SRC.corr[i === 8 ? "ZN" : "ZB"]) ; return <g key={i} opacity={1 - fall}>
      <line x1={x - 40} y1={y - 40} x2={lerp(x - 40, x + 40, x8)} y2={lerp(y - 40, y + 40, x8)} stroke={NEG} strokeWidth={8} strokeLinecap="round" />
      <line x1={x + 40} y1={y - 40} x2={lerp(x + 40, x - 40, x8)} y2={lerp(y - 40, y + 40, x8)} stroke={NEG} strokeWidth={8} strokeLinecap="round" /></g>; })}
    <Hero x={RX10(3.5)} y={380} s="8" size={170} o={rp(t, b[0] - 0.05, 0.3)} />
    <g opacity={z}><line x1={190} x2={RX10(7) + 40} y1={680} y2={680} stroke={C.peach} strokeWidth={6} strokeLinecap="round" opacity={0.8} />
      <Hero x={RX10(7) + 120} y={RYr(0) + 30} s="0" size={130} c={C.peach} a="start" /></g>
    <QMark t={t} at={b[2]} x={1620} y={360} size={240} fs={false} />
  </Svg>;
};
