// BOTS v2 · 10_team — Upgrade 7, a team, not a king (+ mid CTA). Also exports the shared v2 geometry used by figs/11–13
// (sense glyphs, the lucky-backtest fan, empty forward-month slots, the 8 blueprint rings).
// HONESTY: v2 was not run — no v2 curve/bar/counter here. Printed numbers: EXT.rsz (2010), EXT.dgu (14 models, 7 datasets, 2009) on PaperCards;
// v1: SRC.mono.sameTradePct (88.1%, Dec 2025). Lattice/basket/ring counts are drawing counts, never labelled. No fund logos; OpenHedge logo alone.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Swarm, Crown, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { QMark } from "../../bots/story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { PaperCard, UP_COL } from "../story";
import { EXT, SRC, UPGRADES } from "../data";

export const GA = Math.PI * (3 - Math.sqrt(5));
export const SENSE_COL = [GOLD, POS, LILAC, TEAL, C.peach, "#9FC3FF"];
type P2 = readonly [number, number];

// ───────── shared: the six sense glyphs (carry · positioning · volatility · Fed calendar · order flow · crypto), drawn at unit scale ~±40 px.
export const SenseGlyph: React.FC<{ k: number; x: number; y: number; s?: number; c?: string; e?: number; t: number; o?: number }> = ({ k, x, y, s = 1, c, e = 1, t, o = 1 }) => {
  const col = c ?? SENSE_COL[k % 6]; const sw = 2.4 / s * 1.1; const wob = Math.sin(t * 1.3 + k) * 3;
  let g: React.ReactNode = null;
  if (k === 0) g = <>{dr("M-42,14 Q0,-34 42,14", e, col, sw)}{dr("M-42,34 Q0,-6 42,34", e, col, sw, { strokeOpacity: 0.6 })}<circle cx={-24} cy={-2 + wob * 0.3} r={5} fill={col} opacity={e} /><circle cx={24} cy={20} r={5} fill="none" stroke={col} strokeWidth={2} opacity={e} /></>;
  else if (k === 1) g = <>{dr("M-8,-38 A38,38 0 0 0 -8,38", e, col, sw)}{dr("M8,38 A38,38 0 0 0 8,-38", e, col, sw, { strokeOpacity: 0.6 })}<line x1={-50} x2={50} y1={0} y2={0} stroke={col} strokeOpacity={0.35 * e} strokeWidth={1.4} /></>;
  else if (k === 2) { const pts = Array.from({ length: 41 }, (_, i) => { const u = i / 40; const env = 34 * Math.sin(Math.PI * u); return [lerp(-48, 48, u), env * Math.sin(u * 18 + t * 2)] as P2; });
    g = <>{dr(path(pts), e, col, sw)}{dr("M-48,0 Q0,-68 48,0", e, col, 1.4, { strokeOpacity: 0.5 })}{dr("M-48,0 Q0,68 48,0", e, col, 1.4, { strokeOpacity: 0.5 })}</>; }
  else if (k === 3) g = <><circle r={32} fill="none" stroke={col} strokeWidth={sw} pathLength={1} strokeDasharray={`${e} 1`} />
    {Array.from({ length: 8 }, (_, i) => { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2 + t * 0.2; return <line key={i} x1={Math.cos(a) * 38} y1={Math.sin(a) * 38} x2={Math.cos(a) * 50} y2={Math.sin(a) * 50} stroke={col} strokeWidth={2.4} opacity={c01(e * 8 - i)} />; })}</>;
  else if (k === 4) g = <>{[0, 1, 2, 3, 4].map((i) => { const L = 44 - i * 7 + 4 * Math.sin(t * 3 + i); return <g key={i} opacity={c01(e * 5 - i)}>
    <line x1={-4} x2={-4 - L} y1={-32 + i * 16} y2={-32 + i * 16} stroke={col} strokeWidth={3} strokeLinecap="round" />
    <line x1={4} x2={4 + (44 - (4 - i) * 7)} y1={-32 + i * 16} y2={-32 + i * 16} stroke={col} strokeOpacity={0.55} strokeWidth={3} strokeLinecap="round" /></g>; })}
    <line x1={0} x2={0} y1={-44} y2={44} stroke={col} strokeOpacity={0.4} strokeWidth={1.2} /></>;
  else { const hx = (cx: number, cy: number, r: number) => path(Array.from({ length: 7 }, (_, i) => { const a = Math.PI / 6 + (i / 6) * Math.PI * 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as P2; }));
    g = <>{dr(hx(0, 0, 44), e, col, sw)}{[[0, 0], [-17, -10], [17, -10], [0, 20]].map(([a, b], i) => <g key={i} opacity={c01(e * 4 - i)}>{dr(hx(a, b, 11), 1, col, 1.4, { strokeOpacity: 0.7 })}</g>)}</>; }
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>{g}</g>;
};

// ───────── shared: the villain — the lucky backtest. Many thin trial walks from ONE origin (zero drift), the luckiest drawn gold on top. Geometry only.
const FAN = (() => { const q = rng(4242); return Array.from({ length: 40 }, () => { let v = 0; return Array.from({ length: 61 }, (_, i) => (i === 0 ? 0 : (v += (q() + q() + q() - 1.5) * 0.22))); }); })();
const FAN_TOP = FAN.reduce((b, p, i) => (p[60] > FAN[b][60] ? i : b), 0);
export const LuckFan: React.FC<{ x: number; y: number; w: number; h: number; e: number; gold?: number; n?: number; o?: number; mirror?: boolean }> = ({ x, y, w, h, e, gold = 0, n = 40, o = 1 }) => {
  const mx = Math.max(...FAN.map((p) => Math.max(...p.map(Math.abs))));
  const pts = (p: number[]) => p.map((v, i) => [x + (i / 60) * w, y - (v / mx) * h] as P2);
  return <g opacity={o}>
    <line x1={x} x2={x + w} y1={y} y2={y} stroke={W(0.25)} strokeDasharray="2 8" />
    {FAN.slice(0, n).map((p, i) => i === FAN_TOP ? null : <g key={i}>{dr(path(pts(p)), e, W(0.32), 1.2)}</g>)}
    {gold > 0 && <Glow d={path(pts(FAN[FAN_TOP]))} c={GOLD} sw={2.8} e={Math.min(e, gold)} />}
    {gold > 0.95 && (() => { const L = pts(FAN[FAN_TOP])[60]; return <><circle cx={L[0]} cy={L[1]} r={9} fill={GOLD} /><circle cx={L[0]} cy={L[1]} r={20} fill="none" stroke={GOLD} strokeOpacity={0.5} /></>; })()}
    <circle cx={x} cy={y} r={7} fill="#fff" opacity={c01(e * 4)} />
  </g>;
};

// ───────── shared: EMPTY dashed forward-month slots (they don't exist yet): appear one by one from b every `step` s, trail off (no labels, no count).
export const EmptySlots: React.FC<{ t: number; x0: number; y: number; n: number; dx: number; b: number; step?: number; w?: number; h?: number; col?: string; q?: number; o?: number }> =
  ({ t, x0, y, n, dx, b, step = 0.3, w = 60, h = 84, col = TEAL, q = -1, o = 1 }) => <g opacity={o}>
  {Array.from({ length: n }, (_, i) => { const e = rp(t, b + i * step, 0.45, EZ); if (e <= 0) return null; const x = x0 + i * dx; const fade = 1 - 0.85 * (i / n); const bob = 3 * Math.sin(t * 2 + i * 0.7);
    const qq = q >= 0 ? rp(t, q + i * 0.05, 0.4) : 0;
    return <g key={i} opacity={e * fade} transform={`translate(${x},${y + bob}) scale(1,${0.4 + 0.6 * e})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="rgba(4,9,13,0.35)" stroke={col} strokeWidth={2} strokeDasharray="6 6" strokeDashoffset={-t * 10} />
      {qq > 0 && <text y={12} textAnchor="middle" fill={col} fillOpacity={0.7 * qq} fontFamily={display} fontSize={34} fontWeight={300}>?</text>}
    </g>; })}
</g>;

// ───────── shared: the 8 blueprint rings (UP_COL), drawn concentric; lit = which ring index is bright (−1 none).
export const Blue8: React.FC<{ x: number; y: number; t: number; e: number; r0?: number; dr8?: number; lit?: number[]; o?: number }> = ({ x, y, t, e, r0 = 40, dr8 = 26, lit = [], o = 1 }) => <g opacity={o}>
  {UP_COL.map((c, i) => { const r = r0 + i * dr8; const on = lit.includes(i); const ee = c01(e * 1.6 - i * 0.08);
    return <g key={i} transform={`rotate(${t * (i % 2 ? 6 : -6) + i * 30} ${x} ${y})`}>
      <circle cx={x} cy={y} r={r} fill="none" stroke={c} strokeOpacity={on ? 1 : 0.55} strokeWidth={on ? 3 : 1.4} pathLength={1} strokeDasharray={on ? `${ee} 1` : `${ee * 0.9} 0.02`} />
      <circle cx={x + r} cy={y} r={on ? 6 : 3.5} fill={c} opacity={ee} />
    </g>; })}
</g>;

const pop = (t: number, at: number) => (t < at ? 0.9 : 0.88 + 0.12 * slam(t, at));

// ═════════ v1 / lived · version one's lesson: the swarm (population) lights mint and a skill ring closes round it; the crown dims and is struck.
//   b = [lesson, lived, population, not, champion]
export const Lesson10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ls, lv, pp, nt, ch] = b; const mint = rp(t, pp - 0.1, 0.7, EIO); const dim = rp(t, ch - 0.1, 0.6);
  return <Svg>
    <Swarm x={680} y={470} r={290} n={900} t={t} e={rp(t, ls - 0.6, 1.0, EIO)} species={mint > 0 ? [{ c: POS, share: mint }] : undefined} />
    <TickRing x={680} y={470} r={330} t={t} n={120} major={10} c={POS} e={rp(t, lv, 1.1, EIO)} o={0.8} />
    <Rings x={680} y={470} t={t} at={lv} c={POS} R={380} n={3} />
    <g opacity={1 - 0.6 * dim}><Crown x={1400} y={500} t={t} size={70} e={rp(t, 0.2, 0.8)} fall={ch} /></g>
    <Strike x0={1290} y0={330} x1={1510} y1={620} e={rp(t, nt, 0.3, EIO)} sw={5} />
    <Pill x={960} y={110} s="v1 · real lesson" size={32} o={rp(t, 0)} />
    <g transform={`translate(680,860) scale(${pop(t, pp)})`}><Pill x={0} y={0} s="population" bg={POS} size={34} o={rp(t, pp - 0.1)} /></g>
    <g opacity={rp(t, ch - 0.1)}><Pill x={1400} y={720} s="champion" bg={GOLD} size={32} /></g>
    <g opacity={rp(t, lv, 0.5)}><Lb x={1040} y={480} s=">" size={110} c={W(0.85)} w={300} /></g>
    <g opacity={rp(t, lv + 0.3)}><Lb x={250} y={482} s="skill" size={36} c={POS} /></g>
  </Svg>;
};

// ═════════ basket / niche / eq · a niche lattice (market × holding time); one elite per niche lights, flies into a ring of EQUAL arcs; the crown in the middle is struck.
//   b = [basket, niche, equal, favorites]
const NC = 6, NR = 4;
const ELITES = (() => { const q = rng(707); return Array.from({ length: NC * NR }, (_, i) => ({ i, c: [POS, GOLD, TEAL, LILAC, C.peach, "#9FC3FF"][(i * 5 + Math.floor(q() * 3)) % 6], jx: (q() - 0.5) * 40, jy: (q() - 0.5) * 40, ph: q() * 6 })); })();
export const Basket10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bk, ni, eq, fav] = b; const X0 = 180, Y0 = 210, CW = 118, CH = 118; const RX = 1400, RY = 470, RR = 250;
  const eqd = rp(t, eq, 0.7, EIO);
  return <Svg>
    {/* lattice */}
    <g opacity={rp(t, 0, 0.6)}>
      {Array.from({ length: NC + 1 }, (_, i) => <line key={`v${i}`} x1={X0 + i * CW} x2={X0 + i * CW} y1={Y0} y2={Y0 + NR * CH * rp(t, i * 0.05, 0.6)} stroke={W(0.25)} strokeWidth={1.2} />)}
      {Array.from({ length: NR + 1 }, (_, j) => <line key={`h${j}`} x1={X0} x2={X0 + NC * CW * rp(t, j * 0.05, 0.6)} y1={Y0 + j * CH} y2={Y0 + j * CH} stroke={W(0.25)} strokeWidth={1.2} />)}
      <Lb x={X0 + NC * CW / 2} y={Y0 + NR * CH + 56} s="market" size={30} c={W(0.75)} />
      <text x={X0 - 30} y={Y0 + NR * CH / 2} transform={`rotate(-90 ${X0 - 30} ${Y0 + NR * CH / 2})`} textAnchor="middle" fill={W(0.75)} fontFamily={display} fontSize={30}>holding time</text>
    </g>
    {ELITES.map((E, k) => { const col = k % NC, row = Math.floor(k / NC); const cx = X0 + (col + 0.5) * CW + E.jx * 0.5 + 6 * Math.sin(t * 1.4 + E.ph), cy = Y0 + (row + 0.5) * CH + E.jy * 0.5 + 6 * Math.cos(t * 1.2 + E.ph);
      const lit = rp(t, ni + k * 0.03, 0.3); const fly = rp(t, ni + 0.5 + k * 0.035, 0.8, EIO); const a = -Math.PI / 2 + (k / (NC * NR)) * Math.PI * 2 + t * 0.05;
      const tx = RX + Math.cos(a) * RR, ty = RY + Math.sin(a) * RR; const x = lerp(cx, tx, fly), y = lerp(cy, ty, fly);
      return <g key={k}>
        {[0, 1, 2].map((m) => <circle key={m} cx={cx + Math.cos(m * 2.1 + E.ph + t * 0.6) * 26} cy={cy + Math.sin(m * 2.1 + E.ph + t * 0.6) * 26} r={2.4} fill={W(0.4)} opacity={rp(t, 0.2 + k * 0.01, 0.4)} />)}
        {fly > 0.02 && fly < 0.98 && <line x1={cx} y1={cy} x2={x} y2={y} stroke={E.c} strokeOpacity={0.25} strokeWidth={1.2} />}
        <circle cx={x} cy={y} r={lerp(4, 9, lit)} fill={lit > 0 ? E.c : W(0.6)} opacity={rp(t, 0.1 + k * 0.01, 0.4)} />
        {lit > 0 && fly < 0.5 && <circle cx={cx} cy={cy} r={18} fill="none" stroke={E.c} strokeWidth={1.6} opacity={lit * (1 - fly * 2)} />}
      </g>; })}
    {/* the basket ring */}
    <g opacity={rp(t, bk - 0.2, 0.5)}>
      <TickRing x={RX} y={RY} r={RR + 50} t={t} n={96} major={8} c={W(0.35)} e={rp(t, bk - 0.2, 0.9, EIO)} spin={3} />
      {Array.from({ length: NC * NR }, (_, k) => { const a0 = -Math.PI / 2 + (k / (NC * NR)) * Math.PI * 2 + 0.03 + t * 0.05, a1 = a0 + (Math.PI * 2) / (NC * NR) - 0.06; const rr = RR;
        const d = `M${RX + Math.cos(a0) * rr},${RY + Math.sin(a0) * rr} A${rr},${rr} 0 0 1 ${RX + Math.cos(a1) * rr},${RY + Math.sin(a1) * rr}`;
        return <g key={k}>{dr(d, 1, W(0.22), 1.4)}{eqd > 0 && dr(d, eqd, ELITES[k].c, 4)}</g>; })}
    </g>
    <g transform={`translate(${RX},${RY + 6}) scale(${pop(t, bk)})`}><Pill x={0} y={0} s="basket" size={34} o={rp(t, bk - 0.1)} /></g>
    <g transform={`translate(${RX},${RY + RR + 110}) scale(${pop(t, eq)})`}><Pill x={0} y={0} s="equal risk" bg={POS} size={34} o={rp(t, eq)} /></g>
    <Pill x={X0 + NC * CW / 2} y={150} s="1 elite per niche" size={30} o={rp(t, ni)} />
    <g opacity={rp(t, fav - 0.3, 0.4) * (1 - rp(t, fav + 1.4, 0.4))}><Crown x={RX} y={RY - 120} t={t} size={34} e={rp(t, fav - 0.3, 0.4)} />
      <Strike x0={RX - 70} y0={RY - 230} x1={RX + 70} y1={RY - 90} e={rp(t, fav, 0.3, EIO)} sw={5} /></g>
    <Rings x={RX} y={RY} t={t} at={eq} c={POS} R={420} n={2} />
  </Svg>;
};

// ═════════ rsz · Rapach · Strauss · Zhou (2010): several forecast lines (flat, noisy) converge into one combination; "out-of-sample"; a time axis ticks mint "over time".
//   b = [combining, out-of-sample, gains, consistently]
const FC = (() => Array.from({ length: 6 }, (_, k) => { const q = rng(90 + k); const off = (k - 2.5) * 34; return Array.from({ length: 81 }, (_, i) => off + (q() - 0.5) * 70 * Math.sin(i * 0.37 + k)); }))();
export const Combine10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cm, oos, gn, cs] = b; const mg = rp(t, cm, 1.2, EIO); const X0 = 1080, X1 = 1780, YC = 420;
  const cols = [GOLD, TEAL, LILAC, C.peach, "#9FC3FF", NEG];
  return <Svg>
    <g transform="translate(560,360) scale(1.25)"><PaperCard x={0} y={0} t={t} e={rp(t, 0, 0.9)} who={EXT.rsz.who} year={EXT.rsz.year} caption="combining wins" ctx={EXT.rsz.ctx} col={POS} /></g>
    {FC.map((L, k) => { const pts = L.map((v, i) => [lerp(X0, X1, i / 80), YC + v * (1 - 0.55 * mg) + Math.sin(t * 2 + i * 0.2 + k) * 6] as P2);
      return <g key={k} opacity={rp(t, 0.3 + k * 0.12, 0.4) * (1 - 0.65 * mg)}>{dr(path(pts), rp(t, 0.3 + k * 0.12, 0.9), cols[k], 1.8)}</g>; })}
    {mg > 0.3 && <Glow d={path(Array.from({ length: 81 }, (_, i) => [lerp(X0, X1, i / 80), YC] as P2))} c={POS} sw={3.2} e={rp(t, cm + 0.4, 0.8, EIO)} />}
    <g opacity={rp(t, cm)}><Lb x={X0 - 20} y={YC - 160} s="forecasts" size={28} c={W(0.7)} a="start" /></g>
    <g opacity={rp(t, cm + 0.8)}><Lb x={X1} y={YC - 24} s="combined" size={30} c={POS} a="end" /></g>
    <g transform={`translate(1430,610) scale(${pop(t, oos)})`}><Pill x={0} y={0} s="out-of-sample" bg={POS} size={32} o={rp(t, oos - 0.1)} /></g>
    <Rings x={X1} y={YC} t={t} at={gn} c={POS} R={160} n={2} />
    <g opacity={rp(t, cs - 0.2)}>
      <line x1={X0} x2={X1} y1={760} y2={760} stroke={W(0.4)} strokeWidth={1.4} />
      {Array.from({ length: 15 }, (_, i) => { const on = rp(t, cs + i * 0.08, 0.25); const x = lerp(X0, X1, i / 14); return <g key={i}><line x1={x} x2={x} y1={748} y2={772} stroke={on > 0 ? POS : W(0.4)} strokeWidth={on > 0 ? 3 : 1.4} /><circle cx={x} cy={735} r={5 * on} fill={POS} /></g>; })}
      <Lb x={(X0 + X1) / 2} y={820} s="over time" size={30} c={POS} />
    </g>
  </Svg>;
};

// ═════════ dgu / none / joke · DeMiguel · Garlappi · Uppal (2009): 14 identical optimizer rings orbit a 1/N wheel; "none consistently better"; the ÷ N glyph glows.
//   b = [fourteen, splitting, none, joke, joke2, N]
export const OneN10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ft, sp, nn, jk, j2, nN] = b; const CX = 1380, CY = 450, R = 300; const n14 = Math.round(count(t, ft - 0.3, 0.6, EXT.dgu.models));
  const wheel = rp(t, sp, 0.9, EIO); const none = rp(t, nn, 0.5); const spin = t < jk ? t * 0.15 : jk * 0.15 + (t - jk) * 0.15 + 2.4 * rp(t, jk, 1.2, EIO); const dv = rp(t, j2, 0.5, EZ);
  return <Svg>
    <g transform="translate(540,330) scale(1.2)"><PaperCard x={0} y={0} t={t} e={rp(t, 0, 0.9)} who={EXT.dgu.who} year={EXT.dgu.year} value={t >= ft - 0.1 ? String(EXT.dgu.models) : undefined} caption={t >= ft - 0.1 ? "models vs 1/N" : undefined} ctx={`${EXT.dgu.datasets} datasets`} col={TEAL} /></g>
    <Rings x={420} y={330} t={t} at={ft - 0.1} c={TEAL} R={200} n={2} />
    <circle cx={CX} cy={CY} r={R} fill="none" stroke={W(0.15)} strokeDasharray="2 8" />
    {Array.from({ length: 14 }, (_, k) => { const a = -Math.PI / 2 + (k / 14) * Math.PI * 2 + spin; return <circle key={k} cx={CX + Math.cos(a) * R} cy={CY + Math.sin(a) * R} r={24} fill="none" stroke={W(0.3)} strokeDasharray="3 5" opacity={rp(t, 0.2 + k * 0.05, 0.4)} />; })}
    <TickRing x={CX} y={CY} r={R + 60} t={t} n={84} major={6} c={W(0.3)} e={rp(t, 0.1, 1.2, EIO)} spin={3} />
    {Array.from({ length: n14 }, (_, k) => { const a = -Math.PI / 2 + (k / 14) * Math.PI * 2 + spin; const x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R; const e = rp(t, ft - 0.3 + k * 0.04, 0.4);
      const c = none > 0 ? NEG : TEAL;
      return <g key={k} opacity={e * (1 - 0.45 * none)} transform={`translate(${x},${y}) rotate(${t * 40 + k * 25})`}>
        <circle r={24} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={2} />
        <circle r={8} fill="none" stroke={c} strokeWidth={2} />{[0, 1, 2, 3, 4, 5].map((j) => <line key={j} x1={Math.cos(j * 1.047) * 11} y1={Math.sin(j * 1.047) * 11} x2={Math.cos(j * 1.047) * 17} y2={Math.sin(j * 1.047) * 17} stroke={c} strokeWidth={2} />)}
      </g>; })}
    {/* 1/N wheel */}
    <g opacity={wheel}>
      <circle cx={CX} cy={CY} r={150} fill="rgba(4,9,13,0.5)" stroke={POS} strokeWidth={2.5} pathLength={1} strokeDasharray={`${wheel} 1`} />
      {Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2 + t * 0.1; return <line key={k} x1={CX} y1={CY} x2={CX + Math.cos(a) * 150 * wheel} y2={CY + Math.sin(a) * 150 * wheel} stroke={POS} strokeOpacity={0.5} strokeWidth={1.4} />; })}
      <circle cx={CX} cy={CY} r={72} fill="rgba(4,9,13,0.9)" />
    </g>
    <g opacity={wheel * (1 - dv)}><Big x={CX} y={CY + 30} s="1/N" size={84} c={POS} /></g>
    {dv > 0 && <g transform={`translate(${CX},${CY + 34}) scale(${0.88 + 0.12 * slam(t, j2)})`}><Big x={0} y={0} s="÷ N" size={96} c={POS} /></g>}
    <Rings x={CX} y={CY} t={t} at={j2} c={POS} R={330} n={3} /><Rays x={CX} y={CY} t={t} at={j2} c={POS} n={20} r0={170} r1={160} />
    <Rings x={CX} y={CY} t={t} at={nN} c={POS} R={220} n={2} />
    <g transform={`translate(${CX},${CY + R + 80}) scale(${pop(t, nn)})`}><Pill x={0} y={0} s="none better" bg={NEG} size={34} o={none} /></g>
    <g opacity={rp(t, sp + 0.3)}><Lb x={CX} y={CY - R - 50} s="split equally" size={30} c={POS} /></g>
  </Svg>;
};

// ═════════ clone · the catch: identical clones (glitch ghosts) wired together merge into ONE dot — combining clones adds nothing.
//   b = [combining, clones, nothing]
export const Clones10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cm, cl, no] = b; const CX = 960, CY = 450, R = 260; const mg = rp(t, no - 0.2, 0.8, EIO); const sx = shake(t, 0, 22) + shake(t, no, 14);
  const clone = (x: number, y: number, o: number, k: number) => <g key={k} transform={`translate(${x},${y})`} opacity={o}>
    <circle r={44} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2} />
    <TickRing x={0} y={0} r={54} t={t} n={24} major={6} c={W(0.5)} spin={10} />
    {[-14, 0, 14].map((yy, j) => <line key={j} x1={-18} x2={[18, 8, 14][j]} y1={yy} y2={yy} stroke={TEAL} strokeWidth={3} strokeLinecap="round" />)}
  </g>;
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      {Array.from({ length: 6 }, (_, k) => { const a = -Math.PI / 2 + (k / 6) * Math.PI * 2 + t * 0.1; const x = CX + Math.cos(a) * R * (1 - mg), y = CY + Math.sin(a) * R * (1 - mg);
        const gl = t < 0.5 ? (Math.floor(t * 30 + k) % 3 === 0 ? 1 : 0) : 0;
        return <g key={k}>
          {rp(t, cm, 0.5) > 0 && mg < 1 && <line x1={x} y1={y} x2={CX} y2={CY} stroke={W(0.35)} strokeWidth={1.4} strokeDasharray="4 6" opacity={rp(t, cm, 0.5)} />}
          {gl > 0 && clone(x + 26, y - 8, 0.35, 100 + k)}
          {clone(x, y, rp(t, k * 0.04, 0.3) * (k === 0 ? 1 : 1 - 0.7 * mg), k)}
        </g>; })}
    </g>
    <Rings x={CX} y={CY} t={t} at={no} c={NEG} R={300} n={3} />
    <g transform={`translate(${CX},140) scale(${pop(t, cl)})`}><Pill x={0} y={0} s="clones" size={34} o={rp(t, cl - 0.1)} /></g>
    <g transform={`translate(${CX},800) scale(${pop(t, no)})`}><Pill x={0} y={0} s="adds nothing" bg={NEG} size={36} o={rp(t, no)} /></g>
    <g opacity={rp(t, no + 0.4)}><Lb x={CX + 330} y={CY + 18} s="= 1" size={56} c="#fff" w={300} a="start" /></g>
  </Svg>;
};

// ═════════ m88 · v1, Dec 2025: 88.1% long Nasdaq (one colour) — the coloured dots collapse into ONE bot; costume shells ring it.
//   b = [percent, one, bot, costume]
const MONO = (() => { const q = rng(881); return Array.from({ length: 520 }, (_, i) => { const rr = Math.sqrt((i + 0.5) / 520); const a = i * GA; return { x: Math.cos(a) * rr, y: Math.sin(a) * rr, same: q() < SRC.mono.sameTradePct / 100 }; }); })();
export const Mono10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pc, one, bot, cos] = b; const CX = 1220, CY = 470, R = 300; const col = rp(t, 0, 0.6); const clp = rp(t, one - 0.1, 0.9, EIO); const v = count(t, 0, Math.max(0.3, pc - 0.05), SRC.mono.sameTradePct);
  return <Svg>
    <g transform={`translate(${CX},${CY}) rotate(${t * 1.5})`}>
      {MONO.map((d, i) => { const k = d.same ? 1 - clp : 1; const op = d.same ? 0.9 : 0.4 * (1 - clp * 0.5);
        return <circle key={i} cx={d.x * R * k} cy={d.y * R * k} r={d.same ? 3.6 : 2.6} fill={d.same && col > 0.5 ? TEAL : W(0.8)} opacity={op} />; })}
    </g>
    {clp > 0.9 && <><circle cx={CX} cy={CY} r={18} fill={TEAL} /><Rings x={CX} y={CY} t={t} at={bot} c={TEAL} R={200} n={2} /></>}
    {[0, 1, 2, 3].map((k) => { const e = rp(t, cos + k * 0.12, 0.5, EZ); const r = 50 + k * 26; return e > 0 ? <g key={k} transform={`rotate(${t * (k % 2 ? 30 : -30)} ${CX} ${CY})`}>
      <circle cx={CX} cy={CY} r={r * e} fill="none" stroke={[GOLD, LILAC, C.peach, POS][k]} strokeWidth={2.2} strokeDasharray={k % 2 ? "8 6" : undefined} /></g> : null; })}
    <g transform={`translate(470,380) scale(${t >= pc ? 0.88 + 0.12 * slam(t, pc) : 1})`}><Big x={0} y={0} s={`${v.toFixed(1)}%`} size={150} c={t >= pc ? TEAL : "#fff"} /></g>
    <Lb x={470} y={450} s="long Nasdaq" size={38} c="#fff" o={rp(t, 0.2)} />
    <Pill x={470} y={540} s="v1 · Dec 2025" size={30} o={rp(t, 0.3)} />
    <g transform={`translate(470,680) scale(${pop(t, bot)})`}><Pill x={0} y={0} s="= 1 bot" bg={TEAL} size={40} o={rp(t, bot - 0.1)} /></g>
    <g opacity={rp(t, cos)}><Lb x={CX} y={CY + 200} s="costume" size={32} c={GOLD} /></g>
  </Svg>;
};

// ═════════ first · that's why the gene pool comes first: 8 ladder rings, ring 7 (team) marked, ring 2 (gene pool) lights.  b = [gene, first]
export const First10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [gn, fs] = b; const cx = 560, cy = 470;
  return <Svg>
    {UP_COL.map((c, i) => { const r = 52 + i * 44; const two = i === 1, sev = i === 6; const on = two ? rp(t, gn - 0.2, 0.6) : 0;
      return <g key={i} opacity={rp(t, i * 0.04, 0.4)}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={two && on > 0 ? c : sev ? UP_COL[6] : W(0.2)} strokeWidth={two && on > 0 ? 3 : sev ? 2 : 1.2} strokeDasharray={two || sev ? undefined : "2 7"} strokeOpacity={sev ? 0.6 : 1} />
        {two && on > 0 && [0, 1].map((j) => { const ph = ((t * 0.7) + j / 2) % 1; return <circle key={j} cx={cx} cy={cy} r={r + ph * 70} fill="none" stroke={c} strokeOpacity={0.4 * (1 - ph) * on} strokeWidth={1.6} />; })}
        <circle cx={cx + Math.cos(t * 0.3 + i) * r} cy={cy + Math.sin(t * 0.3 + i) * r} r={two || sev ? 8 : 4} fill={two ? (on > 0 ? c : W(0.5)) : sev ? UP_COL[6] : W(0.4)} />
      </g>; })}
    <g opacity={rp(t, 0.1)}><Lb x={1060} y={600} s="UPGRADE 7" size={28} c={W(0.6)} a="start" /><Lb x={1060} y={650} s={UPGRADES[6]} size={40} c={W(0.75)} a="start" w={300} /></g>
    <g opacity={rp(t, gn - 0.2)}><Lb x={1060} y={330} s="UPGRADE 2" size={28} c={UP_COL[1]} a="start" /><Lb x={1060} y={390} s={UPGRADES[1]} size={52} c="#fff" a="start" /></g>
    <g transform={`translate(1240,470) scale(${pop(t, fs)})`}><Pill x={0} y={0} s="comes first" bg={POS} size={36} o={rp(t, fs - 0.1)} /></g>
    <path d={`M${cx + 316},${cy + 60} C${cx + 420},${cy + 40} ${cx + 420},${cy - 60} ${cx + 96},${cy - 40}`} fill="none" stroke={POS} strokeWidth={2} strokeDasharray="6 8" strokeDashoffset={-t * 20} opacity={rp(t, gn, 0.6)} />
    <Rings x={cx} y={cy} t={t} at={fs} c={POS} R={260} n={2} />
  </Svg>;
};

// ═════════ bridge / many · one opinion (one gold dot) = a bet → many different sources burst out = a portfolio (a ring binds them).
//   b = [opinion, bet, many, different, portfolio]
const SRCS = (() => { const q = rng(55); return Array.from({ length: 48 }, (_, i) => ({ a: i * GA, r: 90 + 230 * Math.sqrt((i + 0.5) / 48), c: [POS, GOLD, TEAL, LILAC, C.peach, "#9FC3FF"][Math.floor(q() * 6)], ph: q() * 6 })); })();
export const Bridge10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [op, bet, mn, df, pf] = b; const CX = 960, CY = 450; const burst = rp(t, mn, 1.0, EZ); const col = rp(t, df, 0.6); const ring = rp(t, pf - 0.1, 0.8, EIO);
  return <Svg>
    <TickRing x={CX} y={CY} r={70} t={t} n={36} major={9} c={GOLD} o={1 - 0.7 * burst} spin={12} />
    <circle cx={CX} cy={CY} r={16 * (1 - 0.5 * burst)} fill={GOLD} />
    <Rings x={CX} y={CY} t={t} at={bet} c={GOLD} R={200} n={2} />
    {burst > 0 && SRCS.map((s, i) => { const a = s.a + t * 0.08; const r = s.r * burst + 4 * Math.sin(t * 2 + s.ph); return <g key={i}>
      <line x1={CX} y1={CY} x2={CX + Math.cos(a) * r} y2={CY + Math.sin(a) * r} stroke={W(0.1)} strokeWidth={1} />
      <circle cx={CX + Math.cos(a) * r} cy={CY + Math.sin(a) * r} r={6} fill={col > 0 ? s.c : "#fff"} opacity={0.5 + 0.5 * col} /></g>; })}
    {ring > 0 && <><circle cx={CX} cy={CY} r={350} fill="none" stroke={POS} strokeWidth={3} pathLength={1} strokeDasharray={`${ring} 1`} transform={`rotate(-90 ${CX} ${CY})`} />
      <TickRing x={CX} y={CY} r={372} t={t} n={120} major={10} c={POS} e={ring} o={0.6} /></>}
    <g opacity={rp(t, op - 0.1) * (1 - burst)}><Pill x={CX} y={CY + 150} s="1 opinion" bg={GOLD} size={34} /></g>
    <g transform={`translate(${CX - 330},${CY - 250}) scale(${pop(t, bet)})`}><Pill x={0} y={0} s="= a bet" bg={GOLD} size={34} o={rp(t, bet - 0.1) * (1 - 0.6 * burst)} /></g>
    <g opacity={rp(t, df)}><Pill x={CX + 330} y={CY - 250} s="many sources" size={32} /></g>
    <g transform={`translate(${CX},${CY + 420}) scale(${pop(t, pf)})`}><Pill x={0} y={0} s="= a portfolio" bg={POS} size={36} o={ring} /></g>
  </Svg>;
};

// ═════════ hook · even a team needs a future nobody has seen: a small team ring; a month strip (seen ticks | now | EMPTY dashed future slots); "?".
//   b = [team, future, seen, hook2]
export const Hook10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [tm, fu, sn, h2] = b; const NOW = 620, Y = 700;
  return <Svg>
    {Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * Math.PI * 2 + t * 0.3; return <circle key={k} cx={420 + Math.cos(a) * 90} cy={360 + Math.sin(a) * 90} r={11} fill={[POS, GOLD, TEAL, LILAC, C.peach, "#9FC3FF", POS][k]} opacity={rp(t, tm - 0.4 + k * 0.05, 0.4)} />; })}
    <circle cx={420} cy={360} r={130} fill="none" stroke={W(0.3)} strokeDasharray="2 7" opacity={rp(t, tm - 0.4)} />
    <g transform={`translate(420,540) scale(${pop(t, tm)})`}><Pill x={0} y={0} s="a team" bg={POS} size={32} o={rp(t, tm - 0.1)} /></g>
    <line x1={160} x2={NOW} y1={Y} y2={Y} stroke={W(0.55)} strokeWidth={2} opacity={rp(t, 0.2)} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={180 + i * 36} x2={180 + i * 36} y1={Y - 14} y2={Y + 14} stroke={W(0.45)} strokeWidth={1.6} opacity={rp(t, 0.2 + i * 0.03, 0.3)} />)}
    <line x1={NOW} x2={NOW} y1={Y - 90} y2={Y + 60} stroke={C.peach} strokeWidth={2.5} opacity={rp(t, 0.4)} />
    <Lb x={NOW} y={Y + 100} s="now" size={30} c={C.peach} o={rp(t, 0.4)} />
    <EmptySlots t={t} x0={NOW + 80} y={Y} n={13} dx={84} b={fu} step={0.18} q={sn} />
    <g opacity={rp(t, fu + 0.2)}><Pill x={1180} y={Y - 110} s="future" bg={TEAL} size={32} /></g>
    <QMark t={t} fs={false} at={h2} x={1220} y={330} size={230} />
  </Svg>;
};

export { c01, EIO };
