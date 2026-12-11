// TA v1 · 04_ftier — F tier: the crowd chasing the gap (gap and go) loses to random.
// Also exports small helpers reused by figs/05–07 (fmtN, slam, shake, Strike, PHYL, Whisk, Paper, TierTag).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Crowd, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { TierStack, QMark, TIER_Y } from "../story";
import { SRC } from "../data";

// ── shared helpers ────────────────────────────────────────────────────────────
export const fmtN = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
export const pct = (v: number, d = 1) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}%`;
/** slam-in scale: 0 before `at`, overshoots then settles to 1 within 0.35 s. */
export const slam = (t: number, at: number) => (t < at ? 0 : 1 + 1.0 * Math.pow(1 - rp(t, at, 0.35, EIO), 2));
export const shake = (t: number, at: number, amp = 14) => (t >= at && t < at + 0.4 ? Math.sin((t - at) * 70) * amp * (1 - (t - at) / 0.4) : 0);
export const Strike = (p: { x0: number; y0: number; x1: number; y1: number; e: number; c?: string; sw?: number }) => p.e <= 0 ? null :
  <line x1={p.x0} y1={p.y0} x2={lerp(p.x0, p.x1, c01(p.e))} y2={lerp(p.y0, p.y1, c01(p.e))} stroke={p.c ?? NEG} strokeWidth={p.sw ?? 5} strokeLinecap="round" />;
/** golden-angle phyllotaxis points. */
export const PHYL = (n: number, off: number, sc: number) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996323; const r = Math.sqrt(i + off) * sc; return [Math.cos(a) * r, Math.sin(a) * r] as const; });
/** number slammed in at `at` (scale overshoot), centred at x,y. */
export const SlamNum = (p: { t: number; at: number; x: number; y: number; s: string; c?: string; size?: number }) => { const k = slam(p.t, p.at); if (k <= 0) return null;
  return <g transform={`translate(${p.x},${p.y}) scale(${k})`} opacity={rp(p.t, p.at, 0.15)}><Big x={0} y={0} s={p.s} size={p.size ?? 130} c={p.c ?? NEG} /></g>; };
/** journal / book glyph: thin rectangle, ruled lines (draw-on), optional title lines. */
export const Paper = (p: { t: number; x: number; y: number; w?: number; h?: number; at?: number; rot?: number; c?: string }) => { const w = p.w ?? 280, h = p.h ?? 370; const at = p.at ?? 0; const e = rp(p.t, at, 0.6, EIO);
  return <g opacity={e} transform={`translate(${p.x},${p.y + (1 - e) * 40}) rotate(${p.rot ?? -3})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.2} />
    <line x1={-w / 2 + 34} x2={w / 2 - 70} y1={-h / 2 + 46} y2={-h / 2 + 46} stroke={p.c ?? "#fff"} strokeWidth={4} />
    {Array.from({ length: 11 }, (_, i) => <line key={i} x1={-w / 2 + 34} x2={i % 4 === 3 ? 0 : w / 2 - 34} y1={-h / 2 + 96 + i * 23} y2={-h / 2 + 96 + i * 23} stroke={W(0.4)} strokeWidth={1.5} pathLength={1} strokeDasharray={`${rp(p.t, at + 0.25 + i * 0.05, 0.3)} 1`} />)}
  </g>; };
/** small tier badge (letter in a ring), top-left. */
export const TierTag = (p: { t: number; L: string; c: string; x?: number; y?: number; at?: number }) => { const e = rp(p.t, p.at ?? 0, 0.4); return <g opacity={e} transform={`translate(${p.x ?? 170},${p.y ?? 140})`}>
  <circle r={44} fill="none" stroke={p.c} strokeWidth={2.4} /><circle r={56 + 4 * Math.sin(p.t * 3)} fill="none" stroke={p.c} strokeOpacity={0.3} strokeWidth={1.5} />
  <text y={17} textAnchor="middle" fill={p.c} fontFamily={display} fontSize={50} fontWeight={500}>{p.L}</text></g>; };
/** vertical value whisker hanging from a zero axis (k px per 1%): thin stem + end ring. */
export const Whisk = (p: { x: number; y0: number; v: number; e: number; k?: number; c?: string }) => { const k = p.k ?? 120; const y1 = p.y0 - p.v * k * c01(p.e); const c = p.c ?? (p.v >= 0 ? POS : NEG);
  if (p.e <= 0) return null; return <g><Glow d={`M${p.x},${p.y0} L${p.x},${y1.toFixed(1)}`} c={c} sw={2.6} /><line x1={p.x - 22} x2={p.x + 22} y1={y1} y2={y1} stroke={c} strokeWidth={2.4} /><circle cx={p.x} cy={y1} r={8} fill={c} /></g>; };

// ── ft · TierStack step 1; F row cracks on "hurts" ────────────────────────────
export const TierF: React.FC<{ t: number; b: [number] }> = ({ t, b }) => { const y = TIER_Y[4]; const k = rp(t, b[0], 0.5);
  const crack = path(Array.from({ length: 23 }, (_, i) => [lerp(500, 1620, i / 22), y + (i % 2 ? -18 : 16) * (i ? 1 : 0)] as const));
  return <TierStack t={t} step={1}>
    {k > 0 && <Glow d={crack} c={NEG} sw={2} e={k} o={0.9} />}
    <Rings x={422} y={y} t={t} at={b[0]} c={NEG} R={200} n={3} />
  </TierStack>; };

// ── tik · a thin phone frame scrolling gap charts; half-ring on "half"; the crowd orbits on "built" ─────────────
const MINI = (x: number, y: number, s = 1) => `M${x - 110 * s},${y + 30 * s} L${x - 60 * s},${y + 24 * s} L${x - 12 * s},${y + 34 * s} L${x - 4 * s},${y + 28 * s} M${x + 8 * s},${y - 40 * s} L${x + 50 * s},${y - 52 * s} L${x + 110 * s},${y - 46 * s}`;
export const Feed: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 455, pw = 360, ph = 700; const e = rp(t, 0, 0.6, EIO); const half = rp(t, b[0], 0.7); const orb = rp(t, b[1], 0.6); const R = rng(9);
  const sw = Array.from({ length: 48 }, () => ({ a: R() * 6.28, r: 300 + R() * 90, s: 0.5 + R() * 0.5 }));
  return <Svg>
    <defs><clipPath id="ft-phone"><rect x={cx - pw / 2 + 14} y={cy - ph / 2 + 60} width={pw - 28} height={ph - 120} rx={10} /></clipPath></defs>
    <g opacity={e}>
      <rect x={cx - pw / 2} y={cy - ph / 2} width={pw} height={ph} rx={52} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2.4} />
      <rect x={cx - 40} y={cy - ph / 2 + 22} width={80} height={14} rx={7} fill="none" stroke={W(0.5)} strokeWidth={1.5} />
      <g clipPath="url(#ft-phone)">
        {Array.from({ length: 5 }, (_, i) => { const yy = cy - ph / 2 + 150 + ((i * 190 - t * 120) % 950 + 950) % 950 - 60;
          return <g key={i}><path d={MINI(cx, yy, 1)} fill="none" stroke={W(0.85)} strokeWidth={2.4} strokeLinecap="round" />
            <line x1={cx + 2} x2={cx + 2} y1={yy + 30} y2={yy - 42} stroke={GOLD} strokeWidth={2} strokeDasharray="3 6" opacity={0.6 + 0.4 * half} /></g>; })}
      </g>
    </g>
    {half > 0 && <g transform={`translate(${cx},${cy})`}><path d={`M0,-420 A420,420 0 0 1 0,420`} fill="none" stroke={NEG} strokeWidth={2.4} pathLength={1} strokeDasharray={`${half} 1`} />
      <path d={`M0,-420 A420,420 0 0 0 0,420`} fill="none" stroke={W(0.18)} strokeWidth={1.4} strokeDasharray="2 9" opacity={half} />
      <Big x={520} y={30} s="½" size={110} c={NEG} o={half} /></g>}
    {orb > 0 && sw.map((s, i) => { const a = s.a + t * 0.5 * s.s; return <circle key={i} cx={cx + Math.cos(a) * s.r * lerp(1.6, 1, orb)} cy={cy + Math.sin(a) * s.r * 0.95 * lerp(1.6, 1, orb)} r={3.4} fill={NEG} opacity={0.8 * orb} />; })}
  </Svg>;
};

// ── gap · the crowd chases the gap: ≥ 8% step (on "eight"), buy next morning ("buy"), CRASH on res → −1.9% ("nine"), "gap and go" (name) ──
const GX = 960, GY = 470, GW = 1300, GH = 440;
export const GapGo: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const [bEight, bBuy, bRes, bNine, bName] = b; const e = c01(rp(t, 0, 1.0) * 0.5 + rp(t, bEight - 0.35, 0.7) * 0.5);
  const br = rp(t, bEight, 0.4); const buy = rp(t, bBuy, 0.35); const rnd = rp(t, bRes, 0.8); const dx = shake(t, bRes, 16);
  const bx = 50, by = -139;
  return <Svg>
    <g transform={`translate(${dx},0)`}>
      <Crowd x={GX} y={GY} w={GW} h={GH} t={t} e={e} rush={bBuy + 0.1} fall={bRes} n={60} />
      <g transform={`translate(${GX},${GY})`}>
        {br > 0 && <g opacity={br}><path d={`M-100,44 L-118,44 L-118,-132 L-100,-132`} fill="none" stroke={GOLD} strokeWidth={2.4} />
          <Big x={-140} y={-10} s="≥ 8%" size={90} c={GOLD} a="end" /></g>}
        {buy > 0 && <g opacity={buy}><circle cx={bx} cy={by} r={14} fill={GOLD} /><circle cx={bx} cy={by} r={30 + 6 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeOpacity={0.4} strokeWidth={2} />
          <Pill x={bx} y={by - 76} s="buy" /></g>}
        {rnd > 0 && <g opacity={rnd}>{dr(`M${bx},${by} L${GW / 2},${by}`, rnd, POS, 2.2, { strokeDasharray: "6 8" })}<Lb x={GW / 2} y={by - 18} s="random" c={POS} size={28} a="end" /></g>}
      </g>
      <Rings x={GX + 380} y={GY + 20} t={t} at={bRes} c={NEG} R={260} n={3} />
    </g>
    <SlamNum t={t} at={bNine} x={1480} y={780} s={pct(SRC.fTier.gap8)} />
    <Pill x={960} y={150} s="gap and go" o={rp(t, bName, 0.4)} size={34} />
  </Svg>;
};

// ── g4 → vol · three gap glyphs side by side with whiskers below a "random" zero axis ──────────────────────────
const AX = 520, KP = 120;
const GapGlyph = (p: { x: number; H: number; e: number }) => <g opacity={c01(p.e * 3)}>
  <Glow d={`M${p.x - 140},400 L${p.x - 90},396 L${p.x - 40},404 L${p.x - 10},400`} c={W(0.85)} sw={2.2} e={c01(p.e * 2)} />
  {dr(`M${p.x - 10},400 L${p.x + 10},${400 - p.H}`, c01(p.e * 2 - 0.8), GOLD, 2, { strokeDasharray: "3 6" })}
  <Glow d={`M${p.x + 10},${400 - p.H} L${p.x + 70},${404 - p.H} L${p.x + 140},${398 - p.H}`} c={W(0.85)} sw={2.2} e={c01(p.e * 2 - 1)} />
</g>;
const VolGlyph = (p: { x: number; e: number; spike: number; close: number }) => <g opacity={c01(p.e * 3)}>
  <Glow d={`M${p.x - 140},330 L${p.x - 100},334 L${p.x - 60},326 L${p.x - 20},332 L${p.x + 20},326`} c={W(0.85)} sw={2.2} e={c01(p.e * 2)} />
  {p.close > 0 && <Glow d={`M${p.x + 20},326 L${p.x + 60},${326 - 60 * p.close} L${p.x + 140},${322 - 64 * p.close}`} c={W(0.85)} sw={2.2} e={p.close} />}
  {Array.from({ length: 9 }, (_, i) => { const sp = i === 6; const h = sp ? lerp(16, 80, p.spike) : 16; return <line key={i} x1={p.x - 132 + i * 33} x2={p.x - 132 + i * 33} y1={430} y2={430 - h * c01(p.e * 2)} stroke={sp && p.spike > 0 ? GOLD : W(0.55)} strokeWidth={sp ? 3 : 2} strokeLinecap="round" />; })}
</g>;
export const Gaps3: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const [bFour, bSeven, bFive, bVol, bHigh, bSix] = b; const xs = [420, 960, 1500];
  const v = [SRC.fTier.gap8, SRC.fTier.gap4, SRC.fTier.vol5up]; const lands = [0, bSeven, bSix];
  const ge = [1, rp(t, bFour, 0.8), rp(t, bFive, 0.8)];
  return <Svg>
    <line x1={150} x2={1770} y1={AX} y2={AX} stroke={POS} strokeWidth={1.8} strokeDasharray="6 8" opacity={rp(t, 0, 0.5)} />
    <Lb x={150} y={AX - 16} s="random" c={POS} size={28} a="start" o={rp(t, 0, 0.5)} />
    <GapGlyph x={xs[0]} H={150} e={1} />
    <GapGlyph x={xs[1]} H={75} e={ge[1]} />
    <VolGlyph x={xs[2]} e={ge[2]} spike={rp(t, bVol, 0.5)} close={rp(t, bHigh, 0.6)} />
    <Lb x={xs[0]} y={480} s="8% gap" size={32} c="#fff" />
    <Lb x={xs[1]} y={480} s="4% gap" size={32} c="#fff" o={rp(t, bFour, 0.4)} />
    <Lb x={xs[2]} y={480} s="5× volume" size={32} c="#fff" o={rp(t, bVol, 0.4)} />
    {xs.map((x, i) => { const e = i === 0 ? 1 : rp(t, lands[i] - 0.25, 0.5); const y1 = AX - v[i] * KP; return <g key={i}>
      <Whisk x={x} y0={AX} v={v[i]} e={e} k={KP} />
      {i === 0 ? <Big x={x} y={y1 + 92} s={pct(v[i])} size={90} c={NEG} /> : <SlamNum t={t} at={lands[i]} x={x} y={y1 + 92} s={pct(v[i])} size={90} />}
    </g>; })}
  </Svg>;
};

// ── k · thousands of trades each: three sunflowers bloom ("samples" → "thousands"), pill on "trades" ───────────
const SUN3 = PHYL(430, 2, 7.2); const SUNR = (() => { const R = rng(41); return SUN3.map(() => R()); })();
export const Thousands: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [bSamp, bThou, bTr] = b; const xs = [420, 960, 1500]; const labs = ["8% gap", "4% gap", "5× volume"];
  const grow = (i: number) => c01((t - bSamp - i * 0.12) / Math.max(0.3, bThou - bSamp + 0.2));
  return <Svg>
    {xs.map((x, i) => { const g = grow(i); const n = Math.max(1, Math.round(SUN3.length * g));
      return <g key={i} transform={`translate(${x},420)`}>
        <TickRing x={0} y={0} r={190} t={t} n={90} major={9} o={0.45 * rp(t, 0, 0.5)} c={W(0.5)} />
        {SUN3.slice(0, n).map(([px, py], j) => <circle key={j} cx={px} cy={py} r={2.2 + SUNR[j] * 1.4} fill={NEG} opacity={0.4 + 0.5 * SUNR[j]} />)}
        <Lb x={0} y={275} s={labs[i]} size={32} c="#fff" />
      </g>; })}
    <Pill x={960} y={820} s="thousands of trades" o={rp(t, bTr, 0.4)} size={32} />
  </Svg>;
};

// ── both / again · two period bands on a timeline, both coral (lost to random in each) ────────────────────────
const XY = (y: number) => 240 + (y - 2018) * 180;
export const Periods: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const [bLost, b18, b22, bAgain, b23, b26] = b; const e = rp(t, 0, 0.8);
  const band = (x0: number, x1: number, on: number, l0: number, l1: number, L0: string, L1: string) => { const k = rp(t, on, 0.7, EIO); const xm = (x0 + x1) / 2;
    return <g opacity={c01(k * 2)}>
      <rect x={x0} y={300} width={(x1 - x0) * k} height={420} rx={14} fill="rgba(255,155,143,0.05)" stroke={NEG} strokeWidth={2} />
      <line x1={x0 + 30} x2={x1 - 30} y1={420} y2={420} stroke={POS} strokeWidth={1.6} strokeDasharray="5 7" opacity={k} />
      {[SRC.fTier.gap8, SRC.fTier.gap4, SRC.fTier.vol5up].map((v, i) => <Whisk key={i} x={xm + (i - 1) * 120} y0={420} v={v} k={110} e={rp(t, on + 0.4 + i * 0.15, 0.5)} />)}
      <Big x={x0 + 10} y={270} s={L0} size={56} c="#fff" a="start" o={rp(t, l0, 0.35)} />
      <Big x={x1 - 10} y={270} s={L1} size={56} c="#fff" a="end" o={rp(t, l1, 0.35)} />
    </g>; };
  return <Svg>
    <line x1={XY(2018)} x2={XY(2026.85)} y1={790} y2={790} stroke={W(0.5)} strokeWidth={1.5} pathLength={1} strokeDasharray={`${e} 1`} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={XY(2018 + i)} x2={XY(2018 + i)} y1={780} y2={800} stroke={W(0.5)} strokeWidth={1.5} opacity={e} />)}
    {band(XY(2018.4), XY(2022.85), bLost, b18, b22, "2018", "2022")}
    {band(XY(2023.15), XY(2026.8), bAgain, b23, b26, "2023", "2026")}
    <Lb x={XY(2018.4) - 20} y={428} s="random" c={POS} size={26} a="end" o={rp(t, bLost, 0.5)} />
  </Svg>;
};

// ── why / scan · radar sweeps, every scanner beams at one stock, the crowd already piled in ─────────────────────
const RC = { x: 960, y: 490 }; const TG = { x: 1095, y: 395 };
const STK = (() => { const R = rng(77); return Array.from({ length: 46 }, () => { const a = R() * 6.28, r = 40 + R() * 270; return [Math.cos(a) * r, Math.sin(a) * r] as const; }); })();
const SWM = (() => { const R = rng(78); return Array.from({ length: 80 }, () => ({ a: R() * 6.28, r: 560 + R() * 260, d: R() * 0.7, ja: R() * 6.28, jr: 12 + R() * 34 })); })();
export const Scanner: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const [bScan, bEvery, bOne, bAlready] = b; const on = rp(t, bScan, 0.5); const ev = rp(t, bEvery, 0.6); const fil = rp(t, bAlready, 0.5);
  const a = (t - bScan) * Math.PI;
  const scs = Array.from({ length: 6 }, (_, i) => { const q = -Math.PI / 2 + i * Math.PI / 3 + 0.3; return [RC.x + Math.cos(q) * 600, RC.y + Math.sin(q) * 350] as const; });
  return <Svg>
    <QMark t={t} at={0} x={960} y={130} size={120} fs={false} />
    <g opacity={on}>
      {[110, 210, 310].map((r) => <circle key={r} cx={RC.x} cy={RC.y} r={r} fill="none" stroke={W(0.22)} strokeDasharray="2 7" />)}
      <line x1={RC.x - 330} x2={RC.x + 330} y1={RC.y} y2={RC.y} stroke={W(0.12)} /><line x1={RC.x} x2={RC.x} y1={RC.y - 330} y2={RC.y + 330} stroke={W(0.12)} />
      <TickRing x={RC.x} y={RC.y} r={330} t={t} n={120} major={10} o={0.6} />
      {t > bScan && Array.from({ length: 16 }, (_, k) => { const q = a - k * 0.045; return <line key={k} x1={RC.x} y1={RC.y} x2={RC.x + Math.cos(q) * 320} y2={RC.y + Math.sin(q) * 320} stroke={POS} strokeWidth={k ? 2 : 3} opacity={(1 - k / 16) * 0.55} />; })}
      {STK.map(([x, y], i) => <circle key={i} cx={RC.x + x} cy={RC.y + y} r={3.2} fill={W(0.55)} />)}
    </g>
    {ev > 0 && scs.map(([x, y], i) => { const k = rp(t, bEvery + i * 0.12, 0.4); return <g key={i} opacity={k}>
      {dr(`M${x},${y} L${TG.x},${TG.y}`, k, GOLD, 1.5, { strokeDasharray: "4 8", strokeOpacity: 0.6 })}
      <circle cx={x} cy={y} r={38} fill="rgba(4,9,13,0.6)" stroke={W(0.7)} strokeWidth={1.8} /><circle cx={x} cy={y} r={20} fill="none" stroke={W(0.3)} />
      <line x1={x} y1={y} x2={x + Math.cos(t * 3 + i) * 36} y2={y + Math.sin(t * 3 + i) * 36} stroke={POS} strokeWidth={2} />
    </g>; })}
    {SWM.map((s, i) => { const k = rp(t, bOne + s.d, 1.0, EIO); if (k <= 0) return null; const sx = TG.x + Math.cos(s.a) * s.r, sy = TG.y + Math.sin(s.a) * s.r * 0.7;
      const ex = TG.x + Math.cos(s.ja + t * 1.5) * s.jr, ey = TG.y + Math.sin(s.ja + t * 1.5) * s.jr; return <circle key={i} cx={lerp(sx, ex, k)} cy={lerp(sy, ey, k)} r={3.4} fill={NEG} opacity={0.4 + 0.6 * k} />; })}
    <g opacity={on}>
      {fil > 0 && <circle cx={TG.x} cy={TG.y} r={58} fill="rgba(255,155,143,0.12)" stroke={NEG} strokeWidth={3 * fil} />}
      <circle cx={TG.x} cy={TG.y} r={12} fill={GOLD} /><circle cx={TG.x} cy={TG.y} r={26 + 5 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={2} />
    </g>
    <Rings x={TG.x} y={TG.y} t={t} at={bAlready} c={NEG} R={200} n={3} />
  </Svg>;
};

// ── you · you arrive at the top (not early); the crowd sells to you; the give-back ───────────────────────────
export const SellTo: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [bEarly, bPerson, bSell] = b; const you = rp(t, 0.05, 0.5); const er = rp(t, bEarly, 0.4); const ar = rp(t, bPerson, 0.6);
  const yx = 330, yy = -235; const sx = 178, sy = -201;
  return <Svg>
    <Crowd x={GX} y={GY} w={GW} h={GH} t={t + 4} e={1} rush={0} fall={bSell + 4} n={60} />
    <g transform={`translate(${GX},${GY})`}>
      <g opacity={er}><circle cx={-560} cy={62} r={11} fill={POS} /><circle cx={-560} cy={62} r={24} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={2} /><Lb x={-560} y={130} s="early" c={POS} size={32} /></g>
      {ar > 0 && [-0.5, -0.2, 0.1, 0.4].map((o, i) => { const k = rp(t, bPerson + i * 0.1, 0.5); const c1x = (sx + yx) / 2 + o * 60, c1y = sy - 120 + o * 40;
        return <g key={i}>{dr(`M${sx + o * 30},${sy + 10} Q${c1x},${c1y} ${yx - 18},${yy + 6}`, k, NEG, 2, { strokeDasharray: "4 6" })}</g>; })}
      <g opacity={you} transform={`translate(${yx},${yy - (1 - you) * 60})`}><circle r={14} fill={GOLD} /><circle r={30 + 6 * Math.sin(t * 4)} fill="none" stroke={GOLD} strokeOpacity={0.45} strokeWidth={2} />
        <Pill x={0} y={-72} s="you" /></g>
    </g>
  </Svg>;
};

// ── drop · a drop of more than 2× the daily range, buy right after → −0.4% ────────────────────────────────────
const DP = (() => { const R = rng(23); let w = 0; return Array.from({ length: 91 }, (_, i) => { const u = i / 90; w = w * 0.7 + (R() - 0.5) * 0.9; return [lerp(260, 1180, u), 400 + w * 26] as const; }); })();
const DT = (() => { const R = rng(24); let w = 0; return Array.from({ length: 41 }, (_, i) => { const u = i / 40; w = w * 0.7 + (R() - 0.5) * 0.7; return [lerp(1262, 1660, u), 600 + u * 22 + w * 14] as const; }); })();
export const Drop2x: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const [bBuying, bDrops, bTwice, bRange, bFour] = b; const e = rp(t, 0, 1.2, EIO); const ghost = rp(t, bBuying, 0.4); const d = rp(t, bDrops, 0.45, EIO);
  const tw = rp(t, bTwice, 0.5); const rg = rp(t, bRange, 0.5); const buy = rp(t, bDrops + 0.5, 0.35); const tail = rp(t, bTwice + 0.2, 1.6);
  return <Svg>
    <TierTag t={t} L="F" c={NEG} />
    <g opacity={rp(t, 0, 0.5)}>{[350, 450].map((y) => <line key={y} x1={260} x2={1660} y1={y} y2={y} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" />)}</g>
    <g opacity={rg}><path d="M226,350 L214,350 L214,450 L226,450" fill="none" stroke="#fff" strokeWidth={2} /><Lb x={200} y={410} s="1×" size={32} c="#fff" a="end" /><Lb x={1660} y={340} s="daily range" size={28} a="end" /></g>
    <g opacity={tw}>{dr("M260,500 L1660,500", tw, NEG, 2, { strokeDasharray: "8 7" })}<Lb x={1660} y={540} s="2× range" size={30} c={NEG} a="end" /></g>
    <Glow d={path(DP)} c={W(0.85)} sw={2.4} e={e} />
    {ghost > 0 && <line x1={1262} x2={1262} y1={250} y2={680} stroke={GOLD} strokeWidth={1.6} strokeDasharray="3 7" opacity={0.6 * ghost} />}
    {d > 0 && <Glow d={`M1180,${DP[90][1].toFixed(1)} L1262,600`} c={NEG} sw={2.6} e={d} />}
    {buy > 0 && <g opacity={buy}><circle cx={1262} cy={600} r={14} fill={GOLD} /><Pill x={1262} y={240} s="buy" /></g>}
    {tail > 0 && <><Glow d={path(DT)} c={NEG} sw={2.2} e={tail} />{dr("M1262,600 L1660,600", tail, POS, 2, { strokeDasharray: "6 8" })}</>}
    <Lb x={1660} y={588} s="random" c={POS} size={26} a="end" o={tail} />
    <SlamNum t={t} at={bFour} x={760} y={790} s={pct(SRC.fTier.drop2x)} />
  </Svg>;
};

// ── fam · the "moved a lot" family: 6 nodes on a hexagon → 6 → not one beat random (0 / 6) ─────────────────────
const NODE_G = [
  "M-34,14 L-6,14 M4,-16 L34,-16", "M-34,-16 L-6,-16 M4,14 L34,14", "M-30,22 L-30,10 M-15,22 L-15,12 M0,22 L0,-24 M15,22 L15,10 M30,22 L30,12",
  "M0,-30 L0,30 M-12,-18 L12,-18 L12,18 L-12,18 Z", "M-30,-20 L-6,-14 L4,22 L30,26", "M-30,0 L-10,0 L0,-30 L10,0 L30,0",
];
export const Family6: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const [bWhole, bMoved, bSix, bNot, bOne] = b; const cx = 960, cy = 470, R = 290;
  const six = rp(t, bSix, 0.3); const zero = rp(t, bOne, 0.3);
  return <Svg>
    <TierTag t={t} L="F" c={NEG} />
    <g transform={`translate(${cx},${cy})`}>
      <TickRing x={0} y={0} r={R + 90} t={t} n={6 * 12} major={12} o={0.35 * rp(t, 0, 0.6)} />
      {Array.from({ length: 6 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 3; const x = Math.cos(a) * R, y = Math.sin(a) * R; const k = rp(t, bWhole + i * ((bSix - bWhole) / 6.5), 0.4); const s = rp(t, bNot + i * 0.14, 0.3);
        const n2 = (i + 1) % 6, a2 = -Math.PI / 2 + (n2 * Math.PI) / 3;
        return <g key={i} opacity={k}>
          {dr(`M${x},${y} L${Math.cos(a2) * R},${Math.sin(a2) * R}`, k, W(0.2), 1.3, { strokeDasharray: "2 7" })}
          <circle cx={x} cy={y} r={64} fill="rgba(4,9,13,0.6)" stroke={s > 0 ? NEG : W(0.75)} strokeWidth={2.2} />
          <path d={NODE_G[i]} transform={`translate(${x},${y})`} fill="none" stroke={s > 0 ? W(0.4) : GOLD} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
          <Strike x0={x - 44} y0={y + 44} x1={x + 44} y1={y - 44} e={s} sw={4} />
        </g>; })}
      <Pill x={0} y={-120} s="moved a lot" o={rp(t, bMoved, 0.4) * (1 - zero * 0.6)} size={32} />
      {six > 0 && <g opacity={1 - zero}><g transform={`scale(${slam(t, bSix)})`}><Big x={0} y={60} s={`${SRC.fTier.movedFamily}`} size={160} /></g></g>}
      {zero > 0 && <g transform={`scale(${slam(t, bOne)})`}><Big x={-20} y={60} s={`${SRC.fTier.movedFamilyBeat}`} size={160} c={NEG} /><Lb x={60} y={50} s={`/ ${SRC.fTier.movedFamily}`} size={56} c="#fff" a="start" /></g>}
    </g>
  </Svg>;
};

// ── flip · remember this tier: the crowd curve rotates 180° on "back" (whoosh), turns mint on "upside" → "?" ─────
export const Flip: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [bBack, bUp, bQ] = b; const th = 180 * rp(t, bBack, 1.25, EIO); const m = rp(t, bUp, 0.5);
  return <Svg>
    <TierTag t={t} L="F" c={NEG} />
    <g transform={`translate(960,470) rotate(${th}) translate(-960,-470)`}>
      <g opacity={1 - m * 0.75}><Crowd x={960} y={470} w={1100} h={400} t={t + 4} e={1} rush={0} fall={0} n={50} /></g>
      {m > 0 && <g opacity={m}><Crowd x={960} y={470} w={1100} h={400} t={t + 4} e={1} rush={99} fall={0} n={0} /></g>}
    </g>
    {m > 0 && <g opacity={m}><circle cx={960} cy={470} r={410} fill="none" stroke={POS} strokeWidth={1.6} strokeDasharray="2 9" /></g>}
    <Rings x={960} y={470} t={t} at={bBack} c={W(0.6)} R={420} n={2} />
    <Rings x={960} y={470} t={t} at={bUp} c={POS} R={380} n={3} />
    <QMark t={t} at={bQ} x={1640} y={170} size={150} fs={false} />
  </Svg>;
};
