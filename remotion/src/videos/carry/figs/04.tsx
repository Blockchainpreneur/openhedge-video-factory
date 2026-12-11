// 04_rent — who pays the rent: leverage geometry (1/L bands, 1/L hyperbola), the perp premium, the 8-hour clock,
// the 1,095-tick year ring, the drips, and the implicit OpenHedge CTA (bands → leveraged S&P regime picture).
// Illustrative shapes carry no numbers; printed values are SRC / narration / pure math (1/L).
import React from "react";
import { Easing } from "remotion";
import { C, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, fmt, Tag, EIO, GOLD, TEAL } from "../../gpt2/hooks";
import { Svg, L, Hero, Arrow, gauss, arc } from "../../gpt2/figs/A08";
import { LogoAt, hasLogo } from "../../gpt2/media";
import { SRC } from "../data";

const W1 = "rgba(255,255,255,0.35)";
type P2 = [number, number];
const pathOf = (pts: P2[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const upto = (p: P2[], u: number) => p.slice(0, Math.max(2, Math.floor(p.length * c01(u))));
const pulse = (t: number, t0: number, d = 0.8) => { const p = c01((t - t0) / d); return p > 0 && p < 1 ? p : 0; };

// ───────── 1 · Who pays? Longs vs shorts on a beam; the long side swells with leverage ─────────
const CLOUD = (() => { const q = rng(404); return Array.from({ length: 150 }, () => [gauss(q), gauss(q), q()] as [number, number, number]); })();
export const WhoPays: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const sw = rp(t, beats[0], 1.6, EIO); const tilt = -lerp(0, 9, sw) + Math.sin(t * 1.7) * (1 - sw) * 4; const cx = 960, cy = 640;
  const nL = Math.floor(lerp(40, 150, sw)), nS = 40; const a = (tilt * Math.PI) / 180;
  const end = (s: number) => [cx + s * 560 * Math.cos(a), cy + s * 560 * Math.sin(a)] as P2; const [lx, ly] = end(-1), [rx, ry] = end(1);
  const dirQ = 1 - sw; const flow = (t * 0.9) % 1;
  return <Svg>
    <path d={`M${cx - 40},${cy + 120} L${cx},${cy + 10} L${cx + 40},${cy + 120} Z`} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.8} />
    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={9} fill="#fff" />
    {CLOUD.slice(0, nL).map(([x, y, s], i) => { const fresh = c01((nL - i) / 20); return <circle key={`l${i}`} cx={lx + x * 70} cy={ly - 120 + y * 55} r={(5 + s * 5) * (1 + (i >= 40 ? 0.3 * sw : 0))} fill={POS} opacity={0.35 + 0.5 * (1 - fresh * 0.5)} />; })}
    {CLOUD.slice(0, nS).map(([x, y, s], i) => <circle key={`s${i}`} cx={rx + x * 60} cy={ry - 110 + y * 45} r={5 + s * 5} fill={NEG} opacity={0.7} />)}
    <Tag x={lx} y={ly + 70} s="longs" bg={POS} size={32} o={rp(t, 0.15)} /><Tag x={rx} y={ry + 70} s="shorts" bg={NEG} size={32} o={rp(t, 0.3)} />
    {/* the payment arrow: direction unknown (?) → leans to the longs paying */}
    <g opacity={rp(t, 0.4)}>
      <path d={`M${cx - 330},${cy - 300} Q${cx},${cy - 420} ${cx + 330},${cy - 300}`} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="10 10" strokeDashoffset={-t * 60} opacity={lerp(0.5, 1, sw)} />
      <path d={`M${cx + 306},${cy - 322} L${cx + 336},${cy - 298} L${cx + 300},${cy - 288}`} fill="none" stroke={GOLD} strokeWidth={3} opacity={sw} />
      {[0, 1, 2].map((k) => { const u = (flow + k / 3) % 1; const x = lerp(cx - 330, cx + 330, u), y = (1 - u) ** 2 * (cy - 300) + 2 * u * (1 - u) * (cy - 420) + u * u * (cy - 300); return <circle key={k} cx={x} cy={y} r={9} fill={GOLD} opacity={sw} />; })}
      <Hero x={cx} y={cy - 400} s="?" size={120} c={GOLD} o={dirQ} />
      <Hero x={cx} y={cy - 410} s="$ / 8h" size={64} c={GOLD} o={sw} />
    </g>
    <g opacity={sw}>{["×20", "×50", "×100"].map((s, k) => <text key={s} x={lx - 150 + k * 150} y={ly - 260 - (k % 2) * 30} fill={POS} fontFamily="Geist" fontWeight={300} fontSize={48} textAnchor="middle" opacity={rp(t, beats[0] + 0.3 + k * 0.4)}>{s}</text>)}</g>
  </Svg>;
};

// ───────── 2 · Leverage geometry: liquidation distance 1/L as nested bands around the price ─────────
const LB_N = 160, LB_X0 = 180, LB_X1 = 1060, LB_Y = 520, KPX = 56; // 56 px per 1 %
const LB_PATH: P2[] = (() => { const q = rng(77); let w = 0; const ws: number[] = []; for (let i = 0; i < LB_N; i++) { w += gauss(q) * 1.0; ws.push(w); }
  const wn = ws[LB_N - 1]; return ws.map((v, i) => [LB_X0 + (i / (LB_N - 1)) * (LB_X1 - LB_X0), LB_Y + (v - wn * (i / (LB_N - 1))) * 6] as P2); })();
const BANDS = [{ L: 20, c: POS }, { L: 50, c: GOLD }, { L: 100, c: NEG }];
const BandSet: React.FC<{ t: number; show: number[]; y: number; hit?: number; x0?: number; x1?: number }> = ({ t, show, y, hit = -1, x0 = LB_X1 + 30, x1 = 1560 }) => <g>
  {BANDS.map((b, k) => { const e = show[k]; if (e <= 0) return null; const h = (100 / b.L) * KPX * e; const xx0 = x0 + k * 40, xx1 = x1 - k * 40; const hot = k === hit;
    return <g key={b.L}>
      <rect x={xx0} y={y - h} width={xx1 - xx0} height={h * 2} fill={b.c} fillOpacity={hot ? 0.35 : 0.08 + k * 0.03} stroke={b.c} strokeOpacity={0.6} strokeWidth={1.5} />
      <line x1={xx0} x2={xx1} y1={y - h} y2={y - h} stroke={b.c} strokeWidth={3} strokeDasharray="10 8" />
      <line x1={xx0} x2={xx1} y1={y + h} y2={y + h} stroke={b.c} strokeWidth={3} strokeDasharray="10 8" />
      <text x={x1 + 30 + k * 0} y={y - h + 12} fill={b.c} fontFamily="Geist" fontWeight={300} fontSize={44} opacity={e}>{`${b.L}×`}</text>
      <text x={x1 + 30 + (b.L >= 100 ? 108 : 84)} y={y - h + 12} fill="#fff" fontFamily="Geist" fontWeight={300} fontSize={30} opacity={e * 0.75}>{`±${100 / b.L}%`}</text>
    </g>; })}
  <line x1={x0 - 30} x2={x1} y1={y} y2={y} stroke="#fff" strokeWidth={2} strokeDasharray="3 7" opacity={0.6} />
</g>;
export const LevBands: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const d = rp(t, 0, 1.0, EIO); const p = upto(LB_PATH, d); const h = p[p.length - 1]; const jig = Math.sin(t * 4.1) * 9 + Math.sin(t * 7.3) * 6;
  const show = [rp(t, 0.15, 0.7), rp(t, beats[0], 0.7), rp(t, beats[1], 0.7)];
  return <Svg>
    <BandSet t={t} show={show} y={LB_Y} />
    <path d={smoothPath(p)} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
    <line x1={h[0]} x2={LB_X1 + 30} y1={h[1]} y2={LB_Y + jig * d} stroke="#fff" strokeWidth={2} opacity={0.5} />
    <circle cx={LB_X1 + 30} cy={LB_Y + jig * d} r={11} fill="#fff" />
    <circle cx={LB_X1 + 30} cy={LB_Y + jig * d} r={11 + 26 * ((t * 1.3) % 1)} fill="none" stroke="#fff" opacity={1 - ((t * 1.3) % 1)} />
    <L x={LB_X0} y={LB_Y - 220} s="P" a="start" c="#fff" size={40} o={rp(t, 0.2)} />
    <Hero x={LB_X0 + 20} y={860} s="d = 1/L" size={72} a="start" c={C.peach} o={rp(t, beats[1] + 0.3)} />
  </Svg>;
};

// ───────── 3 · d = 1/L: the hyperbola, the leverage marker sliding toward the regulator's wall ─────────
export const LevHyper: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 300, XW = 1180, Y0 = 800, YH = 560, LM = 125, DM = 10; const X = (l: number) => X0 + (l / LM) * XW, Y = (dd: number) => Y0 - (dd / DM) * YH;
  const draw = rp(t, 0.1, 1.2, EIO); const curve: P2[] = Array.from({ length: 200 }, (_, i) => { const l = 10 + (i / 199) * (LM - 10); return [X(l), Y(100 / l)] as P2; });
  const slide = rp(t, beats[0], 1.6, EIO); const lv = lerp(100, LM, slide); const wall = rp(t, beats[1], 0.6);
  return <Svg>
    <line x1={X0} x2={X0 + XW} y1={Y0} y2={Y0} stroke={W1} /><line x1={X0} x2={X0} y1={Y0} y2={Y0 - YH} stroke={W1} />
    {[1, 2, 5, 10].map((v) => <g key={v}><line x1={X0} x2={X0 + XW} y1={Y(v)} y2={Y(v)} stroke="#fff" strokeOpacity={0.07} /><L x={X0 - 16} y={Y(v) + 9} s={`${v}%`} a="end" size={26} /></g>)}
    {[20, 50, 100].map((v) => <L key={v} x={X(v)} y={Y0 + 42} s={`${v}×`} size={28} />)}
    <L x={X0 + XW} y={Y0 + 88} s="L" a="end" c="#fff" size={34} /><L x={X0} y={Y0 - YH - 24} s="liquidation distance" a="start" size={28} />
    <path d={smoothPath(upto(curve, draw))} fill="none" stroke={C.peach} strokeWidth={5} />
    {BANDS.map((b, k) => { const e = rp(t, 0.5 + k * 0.25, 0.4); return <g key={b.L} opacity={e}>
      <line x1={X(b.L)} x2={X(b.L)} y1={Y0} y2={Y(100 / b.L)} stroke={b.c} strokeWidth={2} strokeDasharray="4 6" />
      <circle cx={X(b.L)} cy={Y(100 / b.L)} r={13} fill={b.c} />
      <L x={X(b.L) + 22} y={Y(100 / b.L) - 18} s={`${100 / b.L}%`} a="start" c={b.c} size={32} /></g>; })}
    <g opacity={rp(t, beats[0])}><circle cx={X(lv)} cy={Y(100 / lv)} r={16} fill="#fff" /><circle cx={X(lv)} cy={Y(100 / lv)} r={16 + 30 * ((t * 1.4) % 1)} fill="none" stroke="#fff" opacity={1 - ((t * 1.4) % 1)} />
      <Arrow x1={X(100) + 10} y1={Y(1) - 70} x2={X(100) + 10 + 180 * slide} y2={Y(1) - 70} c="#fff" w={3} /><L x={X(100) + 10} y={Y(1) - 92} s="L → ∞" a="start" c="#fff" size={30} /></g>
    <g opacity={wall}><line x1={X(LM)} x2={X(LM)} y1={Y0} y2={Y0 - YH} stroke={NEG} strokeWidth={5} /><path d={`M${X(LM)},${Y0 - YH} l18,0 l-18,24 l18,24 l-18,24`} fill="none" stroke={NEG} strokeWidth={2} opacity={0.6} />
      {Array.from({ length: 14 }, (_, i) => <line key={i} x1={X(LM)} x2={X(LM) + 24} y1={Y0 - i * 40} y2={Y0 - i * 40 - 24} stroke={NEG} strokeWidth={2} opacity={0.6} />)}</g>
    <Hero x={X0 + 640} y={Y0 - YH + 70} s="d = 1/L" size={96} c="#fff" o={rp(t, 0.4)} />
  </Svg>;
};

// ───────── 4 · Demand pushes the perpetual above spot: the premium ─────────
const PR_N = 220; const PR_SPOT: number[] = (() => { const q = rng(911); let w = 0; return Array.from({ length: PR_N }, () => (w += gauss(q) * 0.9)); })();
export const Premium: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 220, XW = 1260, Y0 = 520; const X = (i: number) => X0 + (i / (PR_N - 1)) * XW; const d = rp(t, 0, 1.6, Easing.linear); const push = rp(t, beats[0], 1.4, EIO); const gap = rp(t, beats[1], 0.6);
  const spot: P2[] = PR_SPOT.map((v, i) => [X(i), Y0 + v * 7]); const prem = (i: number) => push * 70 * c01((i - 40) / 50) * (1 + 0.18 * Math.sin(i * 0.21));
  const perp: P2[] = PR_SPOT.map((v, i) => [X(i), Y0 + v * 7 - prem(i)]); const n = Math.max(2, Math.floor(PR_N * d));
  const sp = spot.slice(0, n), pp = perp.slice(0, n);
  const band = `${pathOf(pp)} L${sp.slice().reverse().map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L")} Z`;
  const hx = sp[sp.length - 1][0];
  return <Svg>
    <path d={band} fill={GOLD} fillOpacity={0.25 * gap} />
    <path d={smoothPath(sp)} fill="none" stroke="#fff" strokeWidth={4} />
    <path d={smoothPath(pp)} fill="none" stroke={C.peach} strokeWidth={4} strokeDasharray={push > 0 ? undefined : "8 8"} />
    <L x={hx + 20} y={sp[sp.length - 1][1] + 40} s="spot" a="start" c="#fff" size={32} />
    <L x={hx + 20} y={pp[pp.length - 1][1] - 16} s="perp" a="start" c={C.peach} size={32} o={push} />
    {/* demand: a column of long orders pushing up from below */}
    {Array.from({ length: 9 }, (_, k) => { const i = 60 + k * 18; if (i >= n) return null; const x = X(i); const y = perp[i][1]; const ph = (t * 1.3 + k * 0.17) % 1;
      return <g key={k} opacity={push}><Arrow x1={x} y1={y + 200 - ph * 40} x2={x} y2={y + 30 - ph * 20} c={POS} w={4} o={0.4 + 0.5 * (1 - ph)} /></g>; })}
    <g opacity={gap}>{[120, 175].map((i) => i < n && <g key={i}><line x1={X(i)} x2={X(i)} y1={perp[i][1]} y2={spot[i][1]} stroke={GOLD} strokeWidth={3} />
      <circle cx={X(i)} cy={perp[i][1]} r={6} fill={GOLD} /><circle cx={X(i)} cy={spot[i][1]} r={6} fill={GOLD} /></g>)}</g>
    <Hero x={X0} y={250} s="perp − spot > 0" size={72} a="start" c={GOLD} o={gap} />
    <Tag x={X0 + 120} y={830} s="demand to be long" bg={POS} size={28} o={rp(t, beats[0] + 0.2)} />
  </Svg>;
};

// ───────── 5 · Most of the time the longs pay: a ribbon (sankey) carrying the payments ─────────
export const LongsPay: React.FC<{ t: number }> = ({ t }) => {
  const e = rp(t, 0, 0.8, EIO); const ax = 420, bx = 1500, cy = 570;
  const rib = (w0: number, w1: number) => `M${ax},${cy - w0} C${lerp(ax, bx, 0.5)},${cy - w0} ${lerp(ax, bx, 0.5)},${cy - w1} ${lerp(ax, bx, e)},${cy - w1} L${lerp(ax, bx, e)},${cy + w1} C${lerp(ax, bx, 0.5)},${cy + w1} ${lerp(ax, bx, 0.5)},${cy + w0} ${ax},${cy + w0} Z`;
  const q = rng(3); const dots = Array.from({ length: 60 }, () => [q(), Math.max(-0.85, Math.min(0.85, gauss(q) * 0.4))] as P2);
  return <Svg>
    <path d={rib(150, 70)} fill={GOLD} fillOpacity={0.14} stroke={GOLD} strokeOpacity={0.5} strokeWidth={2} />
    {dots.map(([ph, v], i) => { const u = (ph + t * 0.45) % 1; if (u > e) return null; const w = lerp(150, 70, (1 - Math.cos(Math.PI * u)) / 2); return <circle key={i} cx={lerp(ax, bx, u)} cy={cy + v * w} r={6} fill={GOLD} opacity={0.85} />; })}
    <circle cx={ax - 90} cy={cy} r={130} fill={POS} fillOpacity={0.16} stroke={POS} strokeWidth={3} />
    <circle cx={bx + 70} cy={cy} r={90} fill={NEG} fillOpacity={0.16} stroke={NEG} strokeWidth={3} opacity={e} />
    <Hero x={ax - 90} y={cy + 30} s="L" size={90} c={POS} /><Hero x={bx + 70} y={cy + 28} s="S" size={80} c={NEG} o={e} />
    <Tag x={ax - 90} y={cy + 190} s="longs pay" bg={POS} size={32} o={rp(t, 0.6)} /><Tag x={bx + 70} y={cy + 160} s="shorts" bg={NEG} size={30} o={rp(t, 0.8)} />
    <Hero x={960} y={340} s="f > 0" size={90} c={GOLD} o={rp(t, 0.5)} />
  </Svg>;
};

// ───────── 6 · Binance, calm market: a damped spring holding perp to spot ─────────
export const CalmSpring: React.FC<{ t: number }> = ({ t }) => {
  const ax = 520, cy = 560; const eq = 1100; const x = eq + 260 * Math.exp(-t * 1.1) * Math.cos(t * 4.2) + 16 * Math.sin(t * 3.1) * c01(t - 0.8); const coils = 16;
  const sp: P2[] = Array.from({ length: coils * 2 + 1 }, (_, k) => [ax + 40 + ((x - 70 - ax - 40) * k) / (coils * 2), cy + (k === 0 || k === coils * 2 ? 0 : (k % 2 ? -36 : 36))]);
  const trail: P2[] = Array.from({ length: 120 }, (_, i) => { const tt = Math.max(0, t - (119 - i) * 0.025); return [520 + i * 9, 830 - 160 * Math.exp(-tt * 1.1) * Math.cos(tt * 4.2) * 0.6 - 10 * Math.sin(tt * 3.1) * c01(tt - 0.8)]; });
  return <Svg>
    <line x1={ax} x2={ax} y1={cy - 120} y2={cy + 120} stroke="#fff" strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={ax} x2={ax - 24} y1={cy - 110 + i * 30} y2={cy - 90 + i * 30} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />)}
    <path d={pathOf(sp)} fill="none" stroke={C.peach} strokeWidth={4} strokeLinejoin="round" />
    <line x1={eq} x2={eq} y1={cy - 160} y2={cy + 160} stroke="#fff" strokeOpacity={0.4} strokeDasharray="4 8" />
    <circle cx={x} cy={cy} r={70} fill={C.peach} fillOpacity={0.2} stroke={C.peach} strokeWidth={4} />
    <L x={x} y={cy + 12} s="perp" c="#fff" size={32} /><L x={ax - 20} y={cy - 150} s="spot" c="#fff" size={32} a="middle" />
    <path d={smoothPath(trail)} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2.5} />
    <line x1={520} x2={1600} y1={830} y2={830} stroke={W1} strokeDasharray="3 8" />
    <Hero x={1540} y={cy + 20} s="F ≈ P" size={76} a="start" c="#fff" o={rp(t, 0.8)} />
  </Svg>;
};

// ───────── 7 · The 8-hour clock: 0.01 % on each of 3 ticks a day ─────────
export const Clock8h: React.FC<{ t: number }> = ({ t }) => {
  const cx = 760, cy = 520, R = 300; const hand = -Math.PI / 2 + t * 2.2; const e = rp(t, 0, 0.8);
  const ticks = [0, 1, 2].map((k) => -Math.PI / 2 + (k * 2 * Math.PI) / 3); const passed = Math.floor((t * 2.2) / ((2 * Math.PI) / 3));
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
    {Array.from({ length: 24 }, (_, h) => { const a = -Math.PI / 2 + (h / 24) * 2 * Math.PI; const r1 = h % 8 === 0 ? R - 40 : R - 16; return <line key={h} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * R} y2={cy + Math.sin(a) * R} stroke="#fff" strokeOpacity={h % 8 === 0 ? 0.9 : 0.35} strokeWidth={h % 8 === 0 ? 4 : 2} />; })}
    {["00:00", "08:00", "16:00"].map((s, k) => { const a = ticks[k]; return <L key={s} x={cx + Math.cos(a) * (R + 60)} y={cy + Math.sin(a) * (R + 60) + 10} s={s} size={30} c="#fff" />; })}
    <path d={arc(cx, cy, R - 70, -Math.PI / 2, hand)} fill="none" stroke={GOLD} strokeOpacity={0.25} strokeWidth={30} />
    <Arrow x1={cx} y1={cy} x2={cx + Math.cos(hand) * (R - 60)} y2={cy + Math.sin(hand) * (R - 60)} c="#fff" w={5} />
    <circle cx={cx} cy={cy} r={10} fill="#fff" />
    {Array.from({ length: passed + 1 }, (_, n) => { const t0 = (n * 2 * Math.PI) / 3 / 2.2; const p = pulse(t, t0, 0.9); const a = ticks[n % 3];
      return p > 0 && <g key={n}><circle cx={cx + Math.cos(a) * R} cy={cy + Math.sin(a) * R} r={14 + p * 60} fill="none" stroke={GOLD} strokeWidth={3} opacity={1 - p} />
        <text x={cx + Math.cos(a) * R + 30} y={cy + Math.sin(a) * R - 30 - p * 60} fill={GOLD} fontFamily="Geist" fontSize={32} opacity={1 - p}>+0.01%</text></g>; })}
    {ticks.map((a, k) => <circle key={k} cx={cx + Math.cos(a) * R} cy={cy + Math.sin(a) * R} r={12} fill={GOLD} />)}
    <g opacity={e}><Hero x={1240} y={500} s="0.01%" size={150} a="start" c={GOLD} /><Hero x={1250} y={600} s="/ 8h" size={84} a="start" c="#fff" /></g>
  </Svg>;
};

// ───────── 8 · 1,095 payments on a year ring (365 days × 3) ─────────
const RING_CX = 760, RING_CY = 560, RING_R = 300;
const ringTick = (k: number) => { const day = Math.floor(k / 3), s = k % 3; const a = -Math.PI / 2 + (day / 365) * 2 * Math.PI; const r0 = RING_R - 10 + s * 16; return { a, r0, r1: r0 + 12 }; };
const RING_PATH = (n: number) => { let d = ""; for (let k = 0; k < n; k++) { const { a, r0, r1 } = ringTick(k); d += `M${(RING_CX + Math.cos(a) * r0).toFixed(1)},${(RING_CY + Math.sin(a) * r0).toFixed(1)}L${(RING_CX + Math.cos(a) * r1).toFixed(1)},${(RING_CY + Math.sin(a) * r1).toFixed(1)}`; } return d; };
export const YearRing: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const one = rp(t, 0.1, 0.5); const fill = rp(t, beats[1], 1.3, Easing.bezier(0.4, 0, 0.6, 1)); const day3 = rp(t, beats[0], 0.5);
  const n = Math.max(1, 3 * Math.floor(day3 * 3), Math.round(fill * SRC.perYear)); const head = ringTick(Math.max(0, n - 1));
  const mag = 1 - rp(t, beats[1] - 0.2, 0.6);
  return <Svg>
    <circle cx={RING_CX} cy={RING_CY} r={RING_R + 12} fill="none" stroke="#fff" strokeOpacity={0.06} strokeWidth={48} />
    {["Jan", "Apr", "Jul", "Oct"].map((m, k) => { const a = -Math.PI / 2 + (k / 4) * 2 * Math.PI; return <L key={m} x={RING_CX + Math.cos(a) * (RING_R + 90)} y={RING_CY + Math.sin(a) * (RING_R + 90) + 10} s={m} size={28} />; })}
    <path d={RING_PATH(n)} stroke={GOLD} strokeWidth={2} />
    {n > 0 && <line x1={RING_CX} y1={RING_CY} x2={RING_CX + Math.cos(head.a) * (RING_R + 40)} y2={RING_CY + Math.sin(head.a) * (RING_R + 40)} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />}
    {/* magnifier on the first tiny tick */}
    <g opacity={one * mag}><circle cx={RING_CX + 230} cy={RING_CY - 520 + 300} r={90} fill="rgba(4,9,13,0.4)" stroke="#fff" strokeWidth={2} />
      <line x1={RING_CX + 6} y1={RING_CY - RING_R} x2={RING_CX + 160} y2={RING_CY - 280} stroke="#fff" strokeOpacity={0.5} strokeDasharray="3 6" />
      <rect x={RING_CX + 226} y={RING_CY - 262} width={8} height={44} fill={GOLD} /><L x={RING_CX + 230} y={RING_CY - 160} s="0.01%" c={GOLD} size={28} /></g>
    <Hero x={RING_CX} y={RING_CY + 40} s={fmt(n)} size={130} c="#fff" />
    <L x={RING_CX} y={RING_CY + 100} s="payments" size={30} />
    <g opacity={day3}><Hero x={1240} y={420} s="3 × 365" size={110} a="start" c="#fff" /></g>
    <g opacity={rp(t, beats[1] + 1.0)}><Hero x={1240} y={560} s="= 1,095" size={96} a="start" c={GOLD} /></g>
  </Svg>;
};

// ───────── 9 · ≈ 11 %: the ring unrolls into a single bar of 1,095 slivers ─────────
export const Eleven: React.FC<{ t: number }> = ({ t }) => {
  const u = rp(t, 0, 1.2, EIO); const X0 = 300, XW = 1300, Y = 640, H = 120; const k = SRC.perYear;
  let d = ""; for (let i = 0; i < k; i++) { const x = X0 + (i / k) * XW * u; d += `M${x.toFixed(1)},${Y}L${x.toFixed(1)},${Y - H * (0.4 + 0.6 * u)}`; }
  return <Svg>
    <path d={d} stroke={GOLD} strokeWidth={1.1} opacity={0.9} />
    {u >= 1 && (() => { const cu = ((t - 1.2) * 0.45) % 1; const x = X0 + cu * XW; return <g><rect x={x - 3} y={Y - H - 14} width={6} height={H + 28} fill="#fff" opacity={0.85} /><circle cx={x} cy={Y - H - 24} r={7} fill="#fff" /></g>; })()}
    <line x1={X0} x2={X0 + XW} y1={Y + 20} y2={Y + 20} stroke={W1} />
    <Arrow x1={X0} y1={Y + 60} x2={X0 + XW * u} y2={Y + 60} c={GOLD} w={3} />
    <L x={X0} y={Y + 110} s="0.01% × 3 × 365" a="start" c="#fff" size={34} o={rp(t, 0.3)} />
    <L x={X0 + XW} y={Y + 110} s={`= ${SRC.baseApr}%`} a="end" c={GOLD} size={34} o={rp(t, 1.0)} />
    <Hero x={960} y={390} s="≈ 11%" size={180} c={GOLD} o={rp(t, 0.9, 0.6)} />
    <L x={960} y={455} s="per year" size={34} o={rp(t, 1.2)} />
  </Svg>;
};

// ───────── 10 · Who pays: owning Bitcoin with borrowed money (equity 1/L of the position) ─────────
export const Borrowed: React.FC<{ t: number }> = ({ t }) => {
  const cx = 760, cy = 520, R = 280; const e = rp(t, 0.1, 1.0, EIO); const Lv = 20; const own = (2 * Math.PI) / Lv;
  return <><Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
    {Array.from({ length: Lv }, (_, k) => { const a0 = -Math.PI / 2 + k * own, a1 = a0 + own * 0.92; const ee = rp(t, 0.2 + k * 0.05, 0.3); const mine = k === 0;
      return <path key={k} d={`M${cx},${cy} L${cx + Math.cos(a0) * R * ee},${cy + Math.sin(a0) * R * ee} A${R * ee} ${R * ee} 0 0 1 ${cx + Math.cos(a1) * R * ee},${cy + Math.sin(a1) * R * ee} Z`}
        fill={mine ? POS : "#fff"} fillOpacity={mine ? 0.75 : 0.08} stroke={mine ? POS : "#fff"} strokeOpacity={mine ? 1 : 0.35} strokeDasharray={mine ? undefined : "4 6"} />; })}
    <Tag x={cx + 120} y={cy - R - 50} s="own" bg={POS} size={30} o={rp(t, 0.8)} />
    <Tag x={cx - 170} y={cy + R + 50} s="borrowed" size={30} o={rp(t, 1.1)} />
    {/* the rent leaves the borrowed part */}
    {Array.from({ length: 8 }, (_, k) => { const ph = (t * 0.7 + k / 8) % 1; const a = Math.PI * 0.15; return <circle key={k} cx={cx + Math.cos(a) * R + ph * 520} cy={cy + Math.sin(a) * R - ph * 120} r={8} fill={GOLD} opacity={e * (1 - ph)} />; })}
    <Hero x={1560} y={440} s="11%" size={140} c={GOLD} o={rp(t, 1.3)} /><L x={1560} y={500} s="per year" size={30} o={rp(t, 1.4)} />
  </Svg><LogoAt slug="bitcoin" t={t} at={0.3} x={760} y={520} h={120} /></>;
};

// ───────── 11 · Subscriptions: small drips, very often (one drop every 8 hours into a vessel) ─────────
export const Drips: React.FC<{ t: number }> = ({ t }) => {
  const vx = 1600, top = 430, bot = 820, w = 260; const rate = 3.2, sp = 64; const nDrops = Math.floor(t * rate); const level = c01(nDrops / 22) * (bot - top - 30);
  const NX = 1420, AY = 700; const shift = (t * rate) % 1;
  return <Svg>
    {/* impulse train (Dirac comb): one tiny payment every 8 hours, scrolling into the past */}
    <line x1={200} x2={NX + 30} y1={AY} y2={AY} stroke={W1} />
    {Array.from({ length: 22 }, (_, k) => { const n = nDrops - k; if (n < 0) return null; const x = NX - (k + shift) * sp; if (x < 200) return null; const fresh = k === 0 ? rp(shift, 0, 0.3) : 1;
      return <g key={n} opacity={c01((x - 200) / 120)}><line x1={x} x2={x} y1={AY} y2={AY - 70 * fresh} stroke={GOLD} strokeWidth={5} strokeLinecap="round" /><circle cx={x} cy={AY - 70 * fresh} r={6} fill={GOLD} /></g>; })}
    <g opacity={rp(t, 0.6)}><path d={`M${NX - 2 * sp - shift * sp},${AY + 30} v14 h${sp} v-14`} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={2} />
      <L x={NX - 1.5 * sp - shift * sp} y={AY + 80} s="8h" c="#fff" size={30} /></g>
    {/* the vessel the drips fill */}
    <path d={`M${vx - w / 2},${top} L${vx - w / 2},${bot} L${vx + w / 2},${bot} L${vx + w / 2},${top}`} fill="none" stroke="#fff" strokeWidth={3} strokeOpacity={0.7} />
    <rect x={vx - w / 2 + 4} y={bot - level} width={w - 8} height={level} fill={GOLD} fillOpacity={0.3} />
    <line x1={vx - w / 2 + 4} x2={vx + w / 2 - 4} y1={bot - level} y2={bot - level} stroke={GOLD} strokeWidth={3} />
    {Array.from({ length: 4 }, (_, k) => { const n = nDrops - k; if (n < 0) return null; const ph = t * rate - n; const y = lerp(260, bot - level, c01(ph * 1.2) ** 2);
      return <path key={n} d={`M${vx},${y - 22} C${vx + 13},${y - 4} ${vx + 13},${y + 10} ${vx},${y + 10} C${vx - 13},${y + 10} ${vx - 13},${y - 4} ${vx},${y - 22} Z`} fill={GOLD} opacity={1 - c01((ph - 0.85) * 4)} />; })}
    {Array.from({ length: 3 }, (_, k) => { const p = pulse(t, (nDrops - k) / rate + 0.82, 0.7); return p > 0 && <ellipse key={k} cx={vx} cy={bot - level} rx={16 + p * 100} ry={4 + p * 14} fill="none" stroke={GOLD} opacity={1 - p} />; })}
    <Hero x={240} y={400} s="0.01%" size={110} a="start" c={GOLD} o={rp(t, 0.2)} /><L x={250} y={460} s="every 8 hours" a="start" size={34} o={rp(t, 0.4)} />
  </Svg>;
};

// ───────── 12 · Nobody adds up the total: Σ of 1,095 drips (staircase) ─────────
export const DripSum: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const X0 = 260, XW = 1100, Y0 = 800, YH = 520; const N = SRC.perYear; const prog = rp(t, 0, beats[1] + 1.2, Easing.bezier(0.45, 0, 0.75, 1));
  const n = Math.max(1, Math.round(prog * N)); const X = (i: number) => X0 + (i / N) * XW, Y = (v: number) => Y0 - (v / 11.5) * YH; const val = (i: number) => ((1 + 0.0001) ** i - 1) * 100;
  let stair = `M${X0},${Y0}`; for (let i = 1; i <= n; i += 1) stair += `H${X(i).toFixed(1)}V${Y(val(i)).toFixed(1)}`;
  const tot = rp(t, beats[1] + 1.0, 0.6); const hx = X(n), hy = Y(val(n)); const lx = Math.max(X0 + 150, hx - 230), ly = hy - 200; const lo = rp(t, 0.2) * (1 - tot);
  const fr = (prog * N) % 1;
  return <Svg>
    <defs><clipPath id="c04loupe"><circle cx={lx} cy={ly} r={110} /></clipPath></defs>
    <line x1={X0} x2={X0 + XW} y1={Y0} y2={Y0} stroke={W1} /><line x1={X0} x2={X0} y1={Y0} y2={Y0 - YH} stroke={W1} />
    {["Jan", "Apr", "Jul", "Oct"].map((m, k) => <L key={m} x={X0 + (k / 4) * XW} y={Y0 + 42} s={m} size={26} a="start" />)}
    <path d={`${stair} V${Y0} Z`} fill={GOLD} fillOpacity={0.12} />
    <path d={stair} fill="none" stroke={GOLD} strokeWidth={3} />
    <circle cx={hx} cy={hy} r={9} fill={GOLD} />
    <line x1={X0} x2={X(n)} y1={Y0} y2={Y(n * 0.01)} stroke="#fff" strokeOpacity={0.55} strokeWidth={2} strokeDasharray="6 8" />
    {/* loupe: every step of the staircase is one tiny 8-hour payment */}
    <g opacity={lo}><line x1={hx} y1={hy} x2={lx + 78} y2={ly + 78} stroke="#fff" strokeOpacity={0.5} strokeDasharray="3 6" />
      <circle cx={lx} cy={ly} r={110} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2} />
      <g clipPath="url(#c04loupe)">{(() => { let d = ""; for (let k = -6; k <= 6; k++) { const x = lx + (k - fr) * 36, y = ly - (k - fr) * 16; d += `${k === -6 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)} H${(x + 36).toFixed(1)} V${(y - 16).toFixed(1)}`; } return <path d={d} fill="none" stroke={GOLD} strokeWidth={4} />; })()}</g>
      <L x={lx} y={ly + 150} s="+0.01% per step" c={GOLD} size={28} /></g>
    <g opacity={tot}><circle cx={X(N)} cy={Y(10.95)} r={8} fill="#fff" /><line x1={X(N)} x2={X(N) + 40} y1={Y(10.95)} y2={Y(10.95)} stroke="#fff" strokeWidth={3} />
      <Hero x={X(N) + 56} y={Y(10.95) + 40} s={`Σ = ${SRC.baseApr}%`} size={80} a="start" c={GOLD} /></g>
    <Hero x={X0 + XW + 56} y={Y0 - YH + 40} s="Σ ?" size={90} a="start" c="#fff" o={(1 - tot) * rp(t, beats[1] - 0.2)} />
  </Svg>;
};

// ───────── 13 · Leverage isn't the problem; paying blindly is (bands again; a blind fixed band gets hit) ─────────
export const BlindBands: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const b = rp(t, beats[0], 0.6); const amp = lerp(22, 70, b); const jig = Math.sin(t * 4.1) * amp + Math.sin(t * 7.3) * amp * 0.6 + (t > beats[0] + 0.6 ? Math.sin((t - beats[0]) * 2.0) * 30 * b : 0);
  const hit = Math.abs(jig) > KPX ? 2 : -1; const hitAt = (() => { for (let s = beats[0]; s < t; s += 0.02) { const a = lerp(22, 70, rp(s, beats[0], 0.6)); const j = Math.sin(s * 4.1) * a + Math.sin(s * 7.3) * a * 0.6 + (s > beats[0] + 0.6 ? Math.sin((s - beats[0]) * 2.0) * 30 * rp(s, beats[0], 0.6) : 0); if (Math.abs(j) > KPX) return s; } return -1; })();
  const liq = hitAt > 0 ? rp(t, hitAt, 0.4) : 0;
  const trail: P2[] = Array.from({ length: 90 }, (_, i) => { const s = Math.max(0, t - (89 - i) * 0.03); const a = lerp(22, 70, rp(s, beats[0], 0.6)); const j = Math.sin(s * 4.1) * a + Math.sin(s * 7.3) * a * 0.6 + (s > beats[0] + 0.6 ? Math.sin((s - beats[0]) * 2.0) * 30 * rp(s, beats[0], 0.6) : 0); return [LB_X1 + 30 - (89 - i) * 9.5, LB_Y + j]; });
  return <Svg>
    <BandSet t={t} show={[1, 1, 1 - liq * 0.75]} y={LB_Y} hit={hit} />
    <path d={smoothPath(trail)} fill="none" stroke="#fff" strokeWidth={4} />
    <circle cx={LB_X1 + 30} cy={LB_Y + jig} r={11} fill="#fff" />
    {liq > 0 && <g><circle cx={LB_X1 + 30} cy={LB_Y + Math.sign(jig || 1) * KPX} r={20 + liq * 90} fill="none" stroke={NEG} strokeWidth={4} opacity={1 - liq} />
      <Tag x={1720} y={LB_Y + 140} s="liquidated" bg={NEG} size={30} o={liq} /></g>}
    <Hero x={LB_X0} y={250} s="L = const" size={72} a="start" c="#fff" o={b} />
    <Hero x={LB_X0} y={340} s="σ ↑" size={72} a="start" c={NEG} o={rp(t, beats[0] + 0.5)} />
  </Svg>;
};

// ───────── OpenHedge leveraged S&P: shared illustrative series (one clear out episode) ─────────
const OH = (() => {
  const q = rng(5153); const plan: [number, number, number][] = [[150, 0.0011, 0.006], [80, 0.0013, 0.006], [18, -0.0045, 0.02], [14, 0.0006, 0.015], [72, 0.0024, 0.006]];
  const r: number[] = []; plan.forEach(([n, m, s]) => { for (let i = 0; i < n; i++) r.push(m + s * gauss(q)); });
  let v = 0; const px = r.map((x) => Math.exp((v += x))); const W0 = 150;
  const ma = px.map((_, i) => { const a = px.slice(Math.max(0, i - 89), i + 1); return a.reduce((s, y) => s + y, 0) / a.length; });
  const sig = r.map((_, i) => { const a = r.slice(Math.max(0, i - 9), i + 1); const m = a.reduce((s, y) => s + y, 0) / a.length; return Math.sqrt(a.reduce((s, y) => s + (y - m) ** 2, 0) / a.length); });
  const S = px.slice(W0), M = ma.slice(W0), G = sig.slice(W0); const n = S.length; const SIG = 0.013;
  const vol = r.slice(W0).map((x, i) => (0.5 + Math.abs(x) * 60) * (0.75 + 0.5 * q()) * (G[i] > SIG ? 1.5 : 1));
  // one out episode: from the first day σ̂ > σ* or price < avg (after day 40) until both calm for 5 days
  const st = S.map(() => 1); let a0 = -1, a1 = -1; for (let i = 40; i < n; i++) if (G[i] > SIG || S[i] < M[i]) { a0 = i; break; }
  if (a0 > 0) { let calm = 0; for (let i = a0; i < n; i++) { if (G[i] <= SIG && S[i] >= M[i]) calm++; else calm = 0; if (calm >= 5) { a1 = i; break; } } if (a1 < 0) a1 = n - 1; for (let i = a0; i < a1; i++) st[i] = 0; }
  const lo = Math.min(...S, ...M), hi = Math.max(...S, ...M); return { S, M, G, V: vol, n, st, a0, a1, lo, hi, SIG };
})();
const PX0 = 220, PXW = 1280, PY0 = 260, PY1 = 640, SY0 = 700, SY1 = 870;
const RX = (i: number) => PX0 + (i / (OH.n - 1)) * PXW, RY = (p: number) => PY1 - ((p - OH.lo) / (OH.hi - OH.lo)) * (PY1 - PY0);
const SPX: P2[] = OH.S.map((p, i) => [RX(i), RY(p)]), SMA: P2[] = OH.M.map((p, i) => [RX(i), RY(p)]);
const GY = (g: number) => SY1 - Math.min(1, g / 0.03) * (SY1 - SY0); const SIGP: P2[] = OH.G.map((g, i) => [RX(i), GY(g)]);
const RIB = 46; // leverage ribbon half-width (px) while "in"
const ribbon = (w: (i: number) => number, a = 0, b = OH.n - 1) => { const up = SPX.slice(a, b + 1).map((p, k) => [p[0], p[1] - w(a + k)] as P2), dn = SPX.slice(a, b + 1).map((p, k) => [p[0], p[1] + w(a + k) * 0.6] as P2).reverse(); return `${pathOf(up)} L${dn.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L")} Z`; };
const lbIdx = (i: number) => LB_PATH[Math.min(LB_N - 1, Math.round((i / (OH.n - 1)) * (LB_N - 1)))];
const OHMark: React.FC<{ t: number; at: number }> = ({ t, at }) => !hasLogo("openhedge") ? <Svg><Tag x={1660} y={110} s="OpenHedge" size={30} o={rp(t, at)} /></Svg> : <LogoAt slug="openhedge" t={t} at={at} x={1660} y={110} h={56} />;

// 14 · founder: the 1/L band at the price head stretches back along a path that becomes the leveraged S&P 500
export const OHGrowBands: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const m = rp(t, 0.2, 1.6, EIO); const pts: P2[] = SPX.map((p, i) => { const s = lbIdx(i); return [lerp(s[0], p[0], m), lerp(s[1], p[1], m)]; });
  const bandO = 1 - rp(t, 0.1, 0.9); const rib = rp(t, 1.2, 1.2);
  const up = pts.map((p) => [p[0], p[1] - RIB * rib] as P2), dn = pts.map((p) => [p[0], p[1] + RIB * 0.6 * rib] as P2).reverse();
  const h = pts[pts.length - 1];
  return <><Svg>
    <g opacity={bandO}><BandSet t={t} show={[1, 1, 1]} y={LB_Y} /></g>
    <path d={`${pathOf(up)} L${dn.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L")} Z`} fill={POS} fillOpacity={0.16 * rib} stroke={POS} strokeOpacity={0.5 * rib} strokeWidth={1.5} />
    <path d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
    <circle cx={h[0]} cy={h[1]} r={10} fill="#fff" />
    <line x1={PX0} x2={PX0 + PXW} y1={PY1 + 30} y2={PY1 + 30} stroke={W1} opacity={m} />
    <Tag x={PX0 + 110} y={170} s="S&P 500" size={34} o={rp(t, beats[0])} /><Tag x={PX0 + 330} y={170} s="leveraged" bg={POS} size={30} o={rp(t, beats[0] + 0.3)} />
    <L x={h[0] + 24} y={h[1] - RIB - 10} s="L" a="start" c={POS} size={34} o={rib} />
  </Svg><OHMark t={t} at={beats[1]} /></>;
};

// 15 · rule: leverage runs under a rule; the 90-day average draws under the price
export const OHRule: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const ma = rp(t, beats[0], 1.3, EIO); const pm = upto(SMA, ma); const me = pm[pm.length - 1]; const ruleE = rp(t, 0.2, 0.6);
  return <><Svg>
    <path d={ribbon(() => RIB)} fill={POS} fillOpacity={0.16} stroke={POS} strokeOpacity={0.5} strokeWidth={1.5} />
    <path d={smoothPath(SPX)} fill="none" stroke="#fff" strokeWidth={4} />
    <line x1={PX0} x2={PX0 + PXW} y1={PY1 + 30} y2={PY1 + 30} stroke={W1} />
    {ma > 0 && <g><path d={smoothPath(pm)} fill="none" stroke={TEAL} strokeWidth={5} /><circle cx={me[0]} cy={me[1]} r={9} fill={TEAL} /></g>}
    <Hero x={PX0} y={800} s="L = f( · )" size={72} a="start" c="#fff" o={ruleE * (1 - rp(t, beats[0] + 0.2, 0.4))} />
    <Hero x={PX0} y={800} s="L = f(avg₉₀, σ̂, vol)" size={72} a="start" c={TEAL} o={rp(t, beats[0] + 0.2, 0.5)} />
    <Tag x={PX0 + 160} y={170} s="90-day average" bg={TEAL} size={32} o={rp(t, beats[0] + 0.2)} />
  </Svg><OHMark t={t} at={-1} /></>;
};

// 16 · out / back in: volume + volatility strip; the ribbon collapses in the out episode and returns after
export const OHRegimeIO: React.FC<{ t: number; beats: number[] }> = ({ t, beats }) => {
  const [bOut, bVol, bVlt, bBack] = beats; const out = rp(t, bOut, 0.7, EIO), back = rp(t, bBack, 0.7, EIO); const vb = rp(t, bVol, 0.8, Easing.linear), vs = rp(t, bVlt, 0.7);
  const { a0, a1 } = OH; const w = (i: number) => (i >= a0 && i < a1 ? RIB * (1 - out) : i >= a1 ? RIB * lerp(1, 0, out) + RIB * back : RIB);
  const vmax = Math.max(...OH.V); const state = back > 0.5 ? 1 : out > 0.5 ? 0 : 1;
  return <><Svg>
    <rect x={RX(a0)} y={PY0 - 40} width={(RX(a1) - RX(a0))} height={SY1 - PY0 + 40} fill="#fff" fillOpacity={0.07 * out} stroke="#fff" strokeOpacity={0.25 * out} strokeDasharray="4 8" />
    <path d={ribbon(w)} fill={POS} fillOpacity={0.16} stroke={POS} strokeOpacity={0.5} strokeWidth={1.5} />
    {OH.V.map((v, i) => i <= vb * OH.n && <rect key={i} x={RX(i) - 1.8} y={SY1 - (v / vmax) * (SY1 - SY0) * 0.85} width={3.6} height={(v / vmax) * (SY1 - SY0) * 0.85} fill="#fff" opacity={0.3} />)}
    <g opacity={vs}><path d={smoothPath(SIGP)} fill="none" stroke={C.peach} strokeWidth={3} /><line x1={PX0} x2={PX0 + PXW} y1={GY(OH.SIG)} y2={GY(OH.SIG)} stroke="#fff" strokeDasharray="8 8" opacity={0.7} />
      {OH.G.map((g, i) => g > OH.SIG && <circle key={i} cx={RX(i)} cy={GY(g)} r={4} fill={NEG} />)}
      <L x={PX0 + PXW + 16} y={GY(OH.SIG) + 9} s="σ*" a="start" c="#fff" size={30} /></g>
    <line x1={PX0} x2={PX0 + PXW} y1={SY1} y2={SY1} stroke={W1} />
    <path d={smoothPath(SMA)} fill="none" stroke={TEAL} strokeWidth={4} opacity={0.9} />
    <path d={smoothPath(SPX)} fill="none" stroke="#fff" strokeWidth={4} />
    {[[a0, 0, out], [a1, 1, back]].map(([i, s, e]) => e > 0 && <g key={i}><line x1={RX(i)} x2={RX(i)} y1={PY0 - 40} y2={SY1} stroke={s ? POS : NEG} strokeWidth={3} opacity={0.8 * e} />
      <circle cx={RX(i)} cy={RY(OH.S[i])} r={13 * e} fill={s ? POS : NEG} /><circle cx={RX(i)} cy={RY(OH.S[i])} r={13 + 40 * c01((e - 0.2) * 1.4)} fill="none" stroke={s ? POS : NEG} opacity={1 - e} />
      <Tag x={RX(i)} y={PY0 - 72} s={s ? "in" : "out"} bg={s ? POS : NEG} size={28} o={e} /></g>)}
    <Tag x={PX0 + 70} y={SY0 - 22} s="volume" size={26} o={vb > 0 ? 1 : 0} /><Tag x={PX0 + 230} y={SY0 - 22} s="volatility" bg={C.peach} size={26} o={vs} />
    <g opacity={rp(t, 0.1)}><circle cx={1680} cy={440} r={90} fill={state ? POS : NEG} fillOpacity={0.18} stroke={state ? POS : NEG} strokeWidth={4} />
      <Hero x={1680} y={468} s={state ? "in" : "out"} size={78} c={state ? POS : NEG} /></g>
  </Svg><OHMark t={t} at={-1} /></>;
};
