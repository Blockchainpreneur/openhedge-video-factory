// PROP v1 · 06_mix — Test 3: does mixing smooth the curve? It does: on the way down.
// Printed numbers (SRC / narration only): 0.015 (SRC.corr) · −$966 / −$2,017 / −$2,688 per yr (SRC.mix) · 27% / 5% / 0 of 1,000 (SRC.mix)
// · 14% / 2% / ~0% (SRC.upAfterYear) · "$49 / mo" (SRC.topstep.monthly). Walks, lattices, bells and rings are illustrative geometry (no values).
import React from "react";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EIO, EZ, POS, NEG, C, money, DotField, PropPath, Reset, Coin, Bells, Link, walk, dr } from "../motifs";
import { Tests5, QMark } from "../story";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Strike } from "../../exits1/figs/01";
import { SRC } from "../data";

type B = { t: number; b: number[] };

// ───────── shared helpers (also used by figs/07 and figs/08) ─────────
/** Same walk as motifs PropPath (non-trailing walls), exposed so a figure can find where the payouts / resets fall. idx = step index. */
export const walkPts = (o: { x?: number; y?: number; w?: number; h?: number; vol?: number; seed?: number; drift?: number; steps?: number }) => {
  const { x = 960, y = 470, w = 1300, h = 520, vol = 1, seed = 3, drift = 0, steps = 260 } = o;
  const up = h * 0.42, dn = h * 0.30; const R = rng(seed); const x0 = x - w / 2;
  const pts: [number, number][] = []; const pays: [number, number, number][] = []; const resets: [number, number, number][] = []; let v = 0;
  for (let i = 0; i <= steps; i++) {
    const px = x0 + (i / steps) * w;
    if (i > 0) v += ((R() + R() + R() - 1.5) * 2) * vol * h * 0.035 + drift * h * 0.004;
    if (v >= up) { pts.push([px, y - up]); pays.push([px, y - up, i]); v = up * 0.35; }
    else if (v <= -dn) { pts.push([px, y + dn]); resets.push([px, y + dn, i]); v = 0; }
    else pts.push([px, y - v]);
  }
  return { pts, pays, resets, up, dn, x0, steps };
};
/** first seed ≥ from whose walk satisfies ok (deterministic search at module load). */
export const findSeed = (o: Parameters<typeof walkPts>[0], ok: (w: ReturnType<typeof walkPts>) => boolean, from = 1) => { for (let s = from; s < from + 400; s++) if (ok(walkPts({ ...o, seed: s }))) return s; return from; };

/** n thin independent strategy lines (illustrative walks), optionally merging (Links) into one point (mx, my). */
export const Strands: React.FC<{ t: number; x0: number; x1: number; y: number; n?: number; gap?: number; amp?: number; e?: number; merge?: number; mx?: number; my?: number; o?: number; c?: string; seed?: number; sw?: number }> =
  ({ t, x0, x1, y, n = 9, gap = 12, amp = 14, e = 1, merge = 0, mx = 0, my, o = 1, c = W(0.75), seed = 31, sw = 1.6 }) => {
  const lines = Array.from({ length: n }, (_, i) => { const wv = walk(60, seed + i * 7); const m = Math.max(...wv.map(Math.abs)) || 1; const yc = y + (i - (n - 1) / 2) * gap;
    return wv.map((v, k) => [lerp(x0, x1, k / 60), yc - (v / m) * amp + Math.sin(t * 1.3 + i + k * 0.25) * 1.2] as const); });
  return <g opacity={o}>{lines.map((p, i) => <g key={i}>{dr(path(p), e, c, sw)}{merge > 0 && <Link t={t} a={p[p.length - 1]} b={[mx, my ?? y]} e={merge} c={W(0.55)} dots={2} />}</g>)}</g>;
};
/** shutter flash: four white corner brackets snapping in at `at`. */
export const Shutter: React.FC<{ t: number; at?: number }> = ({ t, at = 0 }) => { const e = c01((t - at) / 0.35); if (e <= 0 || e >= 1) return null; const k = 1 - e; const m = 60 + 80 * e;
  return <g opacity={k} stroke="#fff" strokeWidth={4} fill="none">{[[m, m, 1, 1], [1920 - m, m, -1, 1], [m, 1080 - m, 1, -1], [1920 - m, 1080 - m, -1, -1]].map(([x, y, sx, sy], i) => <path key={i} d={`M${x},${y + sy * 90} V${y} H${x + sx * 90}`} />)}
    <rect x={0} y={0} width={1920} height={1080} fill="#fff" fillOpacity={0.08 * k} stroke="none" /></g>; };
const sc1 = (t: number, at: number) => (t < at ? 1 : 0.9 + 0.1 * slam(t, at));

// ── s3 · TEST 3 OF 5 lit; nine strategy lines merge (Links) on "mixing"; one smooth line on "smooth"; small "?" on "curve".  b = [mixing, smooth, curve]
export const Ladder06: React.FC<B> = ({ t, b }) => {
  const m = rp(t, b[0] - 0.2, 0.8, EIO); const s = rp(t, b[1], 0.8, EIO);
  return <><Tests5 t={t} step={3} y={540} /><Svg>
    <Strands t={t} x0={520} x1={1120} y={800} n={9} gap={10} amp={12} e={rp(t, 0.1, 0.9)} merge={m} mx={1240} my={800} o={0.85} />
    <Glow d="M1240,800 C1360,800 1440,796 1600,790" c={POS} sw={2.6} e={s} />
    <circle cx={1240} cy={800} r={7} fill={POS} opacity={m} />
    <g opacity={rp(t, b[2], 0.4)}><QMark t={t} fs={false} x={1700} y={790} size={110} at={b[2]} /></g>
  </Svg></>;
};

// ── corr / c015 / zero · nine independent lines (a scan cursor shows them moving apart) + a faint 63×63 correlation lattice (no values);
// ROLL on c015: "0.015" lands in 1.4 s and holds; "basically zero" on "zero".  b = [strategies, barely, c015, five, zero]
const LAT = (() => { const n = SRC.data.combos; const R = rng(63); const m: number[][] = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = i; j < n; j++) { const v = i === j ? 1 : R(); m[i][j] = v; m[j][i] = v; } return m; })();
export const Corr06: React.FC<B> = ({ t, b }) => {
  const [st, ba, c0, , ze] = b; const lat = rp(t, c0 - 0.2, 1.0, EIO); const v = count(t, c0, 1.4, SRC.corr); const dim = 1 - 0.55 * rp(t, c0, 0.6);
  const cur = ba > 0 ? lerp(220, 840, ((t - ba) * 0.35) % 1) : 0; const n = SRC.data.combos, cs = 7, LX = 1150, LY = 180;
  const rows = Array.from({ length: 9 }, (_, i) => { const wv = walk(80, 200 + i * 13); const m = Math.max(...wv.map(Math.abs)) || 1; const yc = 210 + i * 46;
    return wv.map((q, k) => [lerp(220, 840, k / 80), yc - (q / m) * 18] as const); });
  return <Svg>
    <g opacity={dim}>
      {rows.map((p, i) => <g key={i}>{dr(path(p), rp(t, st - 0.2 + i * 0.05, 0.9, EIO), W(0.8), 1.8)}
        {t > ba && (() => { const k = Math.round(((cur - 220) / 620) * 80); const q = p[Math.max(0, Math.min(80, k))]; return <circle cx={q[0]} cy={q[1]} r={6} fill={i % 2 ? POS : C.peach} />; })()}</g>)}
      {t > ba && <line x1={cur} x2={cur} y1={170} y2={600} stroke={W(0.35)} strokeWidth={1.2} strokeDasharray="3 6" />}
      <Lb x={530} y={650} s="barely move together" size={30} c={W(0.8)} o={rp(t, ba, 0.4)} />
    </g>
    <g opacity={lat}>
      <Lb x={LX + (n * cs) / 2} y={LY - 24} s="daily correlation · 63 × 63" size={28} c={W(0.75)} />
      {LAT.map((r, i) => r.map((q, j) => { const on = c01((lat * 2 * n - (i + j)) / 6); if (on <= 0) return null;
        return <rect key={`${i}-${j}`} x={LX + j * cs} y={LY + i * cs} width={cs - 1} height={cs - 1} fill="#fff" opacity={on * (i === j ? 0.75 : 0.04 + 0.12 * q)} />; }))}
      <rect x={LX - 6} y={LY - 6} width={n * cs + 12} height={n * cs + 12} fill="none" stroke={W(0.35)} strokeWidth={1.2} />
    </g>
    {t > c0 - 0.1 && <><Link t={t} a={[850, 420]} b={[880, 700]} e={rp(t, c0, 0.6)} curve={60} /><Link t={t} a={[LX + 220, LY + n * cs + 10]} b={[1050, 700]} e={rp(t, c0, 0.6)} curve={-60} /></>}
    <g opacity={rp(t, c0 - 0.1, 0.3)}><Big x={960} y={810} s={v.toFixed(3)} size={150} />
      <Lb x={960} y={868} s="average correlation" size={30} c={W(0.8)} /></g>
    <Pill x={1460} y={770} s="basically zero" size={34} o={rp(t, ze - 0.05, 0.35)} />
  </Svg>;
};

// ── pods / books · SHUTTER; white pills Millennium + Citadel (Links up to a thin roof); many separate books (own wiggles) under one roof.
// b = [millennium, citadel, built, books, roof]
export const Pods06: React.FC<B> = ({ t, b }) => {
  const [mi, ci, bu, bo, ro] = b; const roof = rp(t, 0.5, Math.max(0.9, bu - 0.2), EIO); const rg = rp(t, ro, 0.5);
  return <Svg>
    <Shutter t={t} at={0} />
    <Lb x={960} y={110} s="multi-strategy funds" size={32} c={W(0.85)} o={rp(t, 0.15, 0.4)} />
    <Glow d="M520,330 L960,160 L1400,330" c={rg > 0 ? C.peach : "#fff"} sw={2.4 + 1.2 * rg} e={roof} />
    {Array.from({ length: 8 }, (_, k) => { const cx = 640 + (k % 4) * 213, cy = 420 + Math.floor(k / 4) * 150; const e = rp(t, bo + k * 0.08, 0.45);
      const wv = walk(24, 400 + k * 11); const m = Math.max(...wv.map(Math.abs)) || 1; const pts = wv.map((q, i) => [cx - 70 + i * (140 / 24), cy - (q / m) * 26 + Math.sin(t * 1.6 + k + i * 0.3) * 2] as const);
      return <g key={k} opacity={e} transform={`translate(0,${(1 - e) * 20})`}>
        <rect x={cx - 90} y={cy - 55} width={180} height={110} rx={14} fill="rgba(4,9,13,0.5)" stroke={W(0.45)} strokeWidth={1.5} />
        {dr(path(pts), e, k % 2 ? POS : W(0.85), 1.8)}</g>; })}
    <Pill x={560} y={800} s="Millennium" size={34} o={rp(t, mi - 0.1, 0.35)} />
    <Pill x={1360} y={800} s="Citadel" size={34} o={rp(t, ci - 0.1, 0.35)} />
    {t > mi && <Link t={t} a={[560, 760]} b={[540, 345]} e={rp(t, mi, 0.6)} curve={-40} />}
    {t > ci && <Link t={t} a={[1360, 760]} b={[1380, 345]} e={rp(t, ci, 0.6)} curve={40} />}
    <Pill x={960} y={800} s="many books · one roof" size={30} o={rp(t, bo, 0.4)} />
  </Svg>;
};

// ── paper / smooth / down · a dashed "on paper" sheet; a wild single-strategy line; the mix line smooth (mint) on "smoother";
// the sheet dissolves on "does"; DROP: the smooth line tilts down and turns coral on "down".  b = [mixing, smoother, does, down]
const WILD = (() => { const wv = walk(150, 909); const m = Math.max(...wv.map(Math.abs)) || 1; return wv.map((q, k) => [lerp(380, 1540, k / 150), 470 - (q / m) * 150] as const); })();
export const Smooth06: React.FC<B> = ({ t, b }) => {
  const [mx, sm, does, dn] = b; const card = rp(t, 0, 0.5) * (1 - rp(t, does, 0.6)); const se = rp(t, sm - 0.3, 1.0, EIO); const fall = rp(t, dn - 0.05, 0.55, (x) => x * x);
  const mix = Array.from({ length: 121 }, (_, k) => { const u = k / 120; return [lerp(380, 1540, u), 470 + 7 * Math.sin(u * 19 + 1.3) * (1 - 0.4 * fall) + fall * u * 250] as const; });
  const end = mix[120]; const sh = shake(t, dn, 10);
  return <Svg>
    <g opacity={card}><rect x={300} y={200} width={1320} height={560} rx={24} fill="none" stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="10 10" />
      <Pill x={420} y={200} s="on paper" size={30} /></g>
    <Strands t={t} x0={140} x1={300} y={470} n={9} gap={9} amp={8} merge={rp(t, mx - 0.1, 0.6)} mx={380} my={470} o={0.7 * (1 - rp(t, does, 0.6))} />
    {dr(path(WILD), rp(t, 0, 1.0, EIO), "#fff", 2, { strokeOpacity: lerp(0.55, 0.3, rp(t, does, 0.6)) })}
    <Lb x={1560} y={WILD[150][1] - 24} s="1 strategy" size={28} c={W(0.6)} a="end" o={rp(t, 0.6, 0.4)} />
    <g transform={`translate(${sh},0)`}>
      <g opacity={1 - fall}><Glow d={path(mix)} c={POS} sw={3} e={se} /></g>
      <g opacity={fall}><Glow d={path(mix)} c={NEG} sw={3.2} e={1} /></g>
      {se > 0.98 && <circle cx={end[0]} cy={end[1]} r={8} fill={fall > 0.5 ? NEG : POS} />}
    </g>
    <Pill x={1440} y={300} s="smoother" bg={POS} size={32} o={rp(t, sm, 0.35) * (1 - fall)} />
    {fall > 0 && <><Rings x={end[0]} y={end[1]} t={t} at={dn} c={NEG} R={200} n={2} />
      <Pill x={1300} y={820} s="on the way down" bg={NEG} size={34} o={rp(t, dn + 0.1, 0.3)} /></>}
  </Svg>;
};

// ── one / three / nine · median bars (coral, counters land on the spoken number) + 1,000-life field re-coloured 27% → 5% → 0 / 1,000.
// CRASH on k2688 (shake + rays); VERDICT on zero2 ("0 / 1,000" slams, coral rings).
// b = [one, k966, sixty-six, p27, three, k2017, seventeen, p5, nine, k2688, eighty-eight, zero2, zero]
const COLS = [330, 640, 950], AXY = 300, KS = 0.12;
export const Mix06: React.FC<B> = ({ t, b }) => {
  const [h1, c1, l1, p27, h3, c3, l3, p5, h9, c9, l9, z2, z0] = b; const vals = [SRC.mix.one.perYr, SRC.mix.three.perYr, SRC.mix.nine.perYr];
  const heads = [h1, h3, h9], cues = [c1, c3, c9], lands = [l1, l3, l9]; const lines = [1, 3, 9]; const names = ["1 strategy", "3 mixed", "9 mixed"];
  const act = t >= h9 ? 2 : t >= h3 ? 1 : 0; const sh = shake(t, c9, 16);
  const win = t < p5 ? SRC.mix.one.inProfit / 100 : t < z2 ? lerp(SRC.mix.one.inProfit, SRC.mix.three.inProfit, rp(t, p5, 0.7)) / 100 : lerp(SRC.mix.three.inProfit, 0, rp(t, z2, 0.6)) / 100;
  const eCol = rp(t, p27 - 0.15, 0.5); const px = Math.sin(t * 0.35) * 6;
  const pctS = t >= z0 ? "0 / 1,000" : t >= p5 ? `${SRC.mix.three.inProfit}%` : `${SRC.mix.one.inProfit}%`;
  const pctC = t >= p5 ? NEG : W(0.95); const pctAt = t >= z0 ? z0 : t >= p5 ? p5 : p27;
  const linkAt = [p27, p5, z2][act]; const ve = (i: number) => { const v = count(t, cues[i], Math.max(0.5, lands[i] - cues[i]), vals[i]); return v; };
  return <Svg>
    <g transform={`translate(${px + sh},0)`}>
      <Lb x={180} y={AXY - 16} s="median" size={28} c={W(0.6)} a="start" o={rp(t, 0, 0.4)} />
      <line x1={180} x2={1100} y1={AXY} y2={AXY} stroke={W(0.55)} strokeWidth={1.5} opacity={rp(t, 0, 0.5)} />
      {COLS.map((x, i) => { const e = rp(t, heads[i] - 0.1, 0.45); if (e <= 0) return null; const v = t >= cues[i] ? ve(i) : 0; const hh = Math.abs(v) * KS; const dim = i < act ? 0.45 : 1;
        return <g key={i} opacity={e * dim}>
          <Strands t={t} x0={x - 70} x1={x + 30} y={140} n={lines[i]} gap={lines[i] > 1 ? 50 / lines[i] : 0} amp={8} merge={i ? 1 : 0} mx={x + 70} my={140} c={W(0.85)} seed={60 + i * 9} />
          <Lb x={x} y={222} s={names[i]} size={34} c="#fff" />
          {hh > 0 && <rect x={x - 45} y={AXY} width={90} height={hh} fill={NEG} fillOpacity={0.18} stroke={NEG} strokeWidth={i === act ? 3 : 2} />}
          {t >= cues[i] && <><Lb x={x} y={AXY + hh + 62} s={money(Math.round(v))} size={54} c={NEG} w={300} /><Lb x={x} y={AXY + hh + 100} s="/ yr" size={28} c={W(0.7)} /></>}
        </g>; })}
      {t >= c9 && <><Rings x={COLS[2]} y={AXY + 40} t={t} at={c9} c={NEG} R={280} n={3} /><Rays x={COLS[2]} y={AXY + 40} t={t} at={c9} c={NEG} n={18} r0={80} r1={200} /></>}
    </g>
    <Lb x={1450} y={130} s="1,000 lives" size={30} c={W(0.8)} o={rp(t, 0.3, 0.5)} />
    <DotField t={t} n={SRC.mix.nine.of} win={win} x={1450} y={440} r={270} e={rp(t, 0.2, 1.4, EIO)} eCol={eCol} seed={6} />
    {t >= z2 && <Rings x={1450} y={440} t={t} at={z2} c={NEG} R={260} n={3} />}
    {t >= linkAt && <Link t={t} a={[COLS[act] + 80, AXY + Math.abs(vals[act]) * KS * (t >= lands[act] ? 1 : 0.6) + 40]} b={[1170, 470]} e={rp(t, linkAt, 0.6)} c={t >= p5 ? NEG : W(0.7)} curve={-60} />}
    <g opacity={rp(t, pctAt - 0.05, 0.3)} transform={`translate(1450,0) scale(${sc1(t, z0)}) translate(-1450,0)`}><Big x={1450} y={830} s={pctS} size={t >= z0 ? 92 : 104} c={pctC} /></g>
    <Lb x={1450} y={884} s="in profit" size={30} c={W(0.8)} o={eCol} />
  </Svg>;
};

// ── sub · SCRATCH: the portfolio ring glitches, struck on "portfolio"; Reset "$49 / mo" + 12-month tick ring on "subscription".  b = [portfolio, subscription]
export const Sub06: React.FC<B> = ({ t, b }) => {
  const [po, su] = b; const jit = t < 0.5 ? Math.sin(t * 90) * 8 * (1 - t / 0.5) : 0; const st = rp(t, po + 0.2, 0.35, EIO); const s = rp(t, su - 0.1, 0.5);
  const arc = (a0: number, a1: number, r: number) => `M${560 + Math.cos(a0) * r},${450 + Math.sin(a0) * r} A${r},${r} 0 0 1 ${560 + Math.cos(a1) * r},${450 + Math.sin(a1) * r}`;
  return <Svg>
    <g transform={`translate(${jit},${-jit * 0.4}) rotate(${jit * 0.6} 560 450)`} opacity={1 - 0.45 * s}>
      {Array.from({ length: 9 }, (_, i) => { const a0 = -Math.PI / 2 + (i / 9) * Math.PI * 2 + 0.06, a1 = a0 + (Math.PI * 2) / 9 - 0.12; return <g key={i}>{dr(arc(a0, a1, 170), 1, i % 2 ? W(0.8) : C.peach, 3)}</g>; })}
      <Lb x={560} y={462} s={`${money(SRC.mix.nine.perYr)} / yr`} size={40} c={NEG} />
      <Pill x={560} y={720} s="portfolio" size={36} />
      <Strike x0={460} y0={735} x1={660} y1={700} e={st} />
    </g>
    {s > 0 && <Link t={t} a={[760, 450]} b={[1180, 450]} e={s} c={NEG} />}
    <g opacity={s}>
      <TickRing x={1360} y={420} r={190} t={0} n={12} major={1} c={W(0.6)} spin={0} />
      <g transform={`rotate(${Math.floor((t - su) * 2) * 30} 1360 420)`}><line x1={1360} y1={420 - 190} x2={1360} y2={420 - 220} stroke={C.peach} strokeWidth={4} strokeLinecap="round" /></g>
      <Reset x={1360} y={420} t={t} s={1.5} e={s} label={`$${SRC.topstep.monthly} / mo`} />
      <Pill x={1360} y={760} s="subscription" size={36} />
    </g>
  </Svg>;
};

// ── every / firms4 · it held: risk dial sweeping every level, slippage toggle on/off, the 4 firms (white pills) — all linked into the same
// result glyph (the three median bars, heights ∝ SRC.mix).  b = [every, risk, with, slippage, firms4, four, tested]
const FIRMS = ["Topstep", "Apex Trader Funding", "MyFundedFutures", "Take Profit Trader"], FX = [300, 740, 1180, 1620];
export const Held06: React.FC<B> = ({ t, b }) => {
  const [ev, ri, wi, sl, f4, , te] = b; const dial = rp(t, ev - 0.2, 0.5); const ang = -Math.PI + Math.PI * (0.5 - 0.5 * Math.cos(Math.max(0, t - ri) * 2.2));
  const tog = rp(t, wi - 0.2, 0.5); const on = Math.floor(Math.max(0, t - sl) / 0.7) % 2 === 0; const vals = [SRC.mix.one.perYr, SRC.mix.three.perYr, SRC.mix.nine.perYr];
  return <Svg>
    <TickRing x={960} y={400} r={150} t={t} n={60} major={5} c={W(0.5)} e={rp(t, 0, 0.6)} />
    {vals.map((v, i) => <rect key={i} x={900 + i * 44} y={360} width={30} height={Math.abs(v) * 0.045 * rp(t, 0.1 + i * 0.1, 0.5)} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeWidth={2} />)}
    <line x1={880} x2={1040} y1={360} y2={360} stroke={W(0.6)} strokeWidth={1.4} />
    <g opacity={dial}>
      <path d="M210,420 A150,150 0 0 1 510,420" fill="none" stroke={W(0.6)} strokeWidth={2} />
      {Array.from({ length: 11 }, (_, k) => { const a = -Math.PI + (k / 10) * Math.PI; return <line key={k} x1={360 + Math.cos(a) * 150} y1={420 + Math.sin(a) * 150} x2={360 + Math.cos(a) * 170} y2={420 + Math.sin(a) * 170} stroke={W(0.6)} strokeWidth={1.4} />; })}
      <line x1={360} y1={420} x2={360 + Math.cos(ang) * 130} y2={420 + Math.sin(ang) * 130} stroke={C.peach} strokeWidth={4} strokeLinecap="round" /><circle cx={360} cy={420} r={8} fill={C.peach} />
      <Lb x={360} y={500} s="every risk level" size={30} c="#fff" />
    </g>
    {t > ri && <Link t={t} a={[520, 400]} b={[800, 400]} e={rp(t, ri, 0.5)} />}
    <g opacity={tog}>
      <rect x={1480} y={365} width={160} height={70} rx={35} fill="none" stroke={on && t > sl ? POS : W(0.6)} strokeWidth={2.4} />
      <circle cx={t > sl && on ? 1605 : 1515} cy={400} r={24} fill={t > sl && on ? POS : W(0.7)} />
      <Lb x={1560} y={500} s="± slippage" size={30} c="#fff" />
    </g>
    {t > sl && <Link t={t} a={[1470, 400]} b={[1120, 400]} e={rp(t, sl, 0.5)} />}
    {FIRMS.map((f, i) => { const e = rp(t, f4 + i * 0.18, 0.35); return <g key={f}>
      <Pill x={FX[i]} y={780} s={f} size={30} o={e} />
      {e > 0.5 && <Link t={t} a={[FX[i], 745]} b={[960, 565]} e={rp(t, f4 + i * 0.18 + 0.1, 0.5)} c={NEG} curve={i < 2 ? 30 : -30} />}</g>; })}
    <Pill x={960} y={660} s="it held" bg={NEG} size={34} o={rp(t, te - 0.3, 0.4)} />
  </Svg>;
};

// ── reason / predict / win / lose / loss · Bells: the mix narrows ("predictable"), slides to the profit side (mint, "reliable profit"),
// then to the loss side (coral, "reliable loss"; DROP rings on "loss").  b = [predict, predictable, win, reliable, lose, loss]
export const Bells06: React.FC<B> = ({ t, b }) => {
  const [pr, pd, wi, re, lo, ls] = b; const nar = rp(t, pr, Math.max(0.6, pd - pr), EIO); const mu = lerp(0, 1.0, rp(t, wi, 0.8, EIO)) + lerp(0, -2.0, rp(t, lo, 0.9, EIO));
  const col = t < wi ? C.peach : t < lo + 0.4 ? POS : NEG; const px = 960 + mu * 300; const hb = [0, 0.45];
  return <Svg>
    {hb.map((h) => <Rings key={h} x={960} y={470} t={t} at={h} c={C.peach} R={320} n={1} />)}
    <g opacity={rp(t, pr - 0.3, 0.5)}><Bells t={t} mu={mu} narrow={nar} col={col} e={rp(t, pr - 0.3, 0.6)} /></g>
    <Lb x={380} y={752} s="loss" size={32} c={NEG} o={rp(t, pr, 0.5)} /><Lb x={1540} y={752} s="profit" size={32} c={POS} o={rp(t, pr, 0.5)} />
    <Lb x={420} y={600} s="1 strategy" size={30} c={W(0.7)} o={rp(t, pr + 0.3, 0.5)} />
    <Lb x={px + 200} y={330} s="the mix" size={30} c={col} o={rp(t, pr + 0.6, 0.5)} />
    <Pill x={960} y={830} s="more predictable" size={34} o={rp(t, pd - 0.1, 0.35)} />
    <Pill x={1460} y={210} s="reliable profit" bg={POS} size={32} o={rp(t, re - 0.6, 0.4) * (1 - rp(t, lo, 0.4))} />
    <g opacity={rp(t, ls - 0.1, 0.35)}><Pill x={470} y={210} s="reliable loss" bg={NEG} size={32} /><Lb x={470} y={270} s="after costs" size={28} c={W(0.75)} /></g>
    {t >= ls && <Rings x={px} y={330} t={t} at={ls} c={NEG} R={300} n={3} />}
  </Svg>;
};

// ── norules / p14 / p2 / p0 · the account walls dissolve ("no prop rules"); free walk with a "1 year" bracket linked into
// "up after 1 year" bars: 14% → 2% → ~0% (blip: the third slot flashes coral).  b = [rules, p14, fourteen, p2, two, p0, practically, never]
const FREE = (() => { const wv = walk(120, 515); const m = Math.max(...wv.map(Math.abs)) || 1; return wv.map((q, k) => [lerp(220, 820, k / 120), 450 - (q / m) * 120] as const); })();
const UPX = [1180, 1420, 1660], UPY = 700, UPK = 22;
export const Up06: React.FC<B> = ({ t, b }) => {
  const [ru, p14, f14, p2, f2, p0, pr, nv] = b; const off = rp(t, ru - 0.2, 0.9, EIO); const heads = [p14, p2, p0]; const lands = [f14, f2, pr];
  const vals = [SRC.upAfterYear.one, SRC.upAfterYear.three, SRC.upAfterYear.nine]; const names = ["1 strategy", "mix of 3", "mix of 9"];
  return <Svg>
    <g opacity={1 - off}><Glow d="M200,290 H840" c={POS} sw={2} /><path d="M200,590 H840" stroke={NEG} strokeWidth={2.2} strokeDasharray="10 8" fill="none" /></g>
    <g opacity={off * (1 - rp(t, ru + 0.8, 0.6))}><line x1={200} x2={840} y1={290 - off * 90} y2={290 - off * 90} stroke={POS} strokeWidth={2} opacity={0.6} /><line x1={200} x2={840} y1={590 + off * 90} y2={590 + off * 90} stroke={NEG} strokeWidth={2} strokeDasharray="10 8" opacity={0.6} /></g>
    {dr(path(FREE), rp(t, 0, 2.2, EIO), "#fff", 2.2)}
    <Pill x={520} y={190} s="no prop rules" size={32} o={rp(t, ru, 0.35)} />
    <g opacity={rp(t, p14 - 0.2, 0.5)}><path d="M220,690 V710 H820 V690" fill="none" stroke={W(0.7)} strokeWidth={1.6} /><Lb x={520} y={755} s="1 year" size={30} c="#fff" /></g>
    {t > p14 && <Link t={t} a={[830, 450]} b={[UPX[0] - 60, UPY - 120]} e={rp(t, p14, 0.6)} curve={-50} />}
    <Lb x={1420} y={260} s="up after 1 year" size={32} c={W(0.85)} o={rp(t, p14 - 0.3, 0.4)} />
    <line x1={1060} x2={1780} y1={UPY} y2={UPY} stroke={W(0.55)} strokeWidth={1.5} opacity={rp(t, 0, 0.5)} />
    {UPX.map((x, i) => { const e = rp(t, heads[i] - 0.05, 0.35); if (e <= 0) return null; const v = count(t, lands[i] - 0.5, 0.5, vals[i]); const hh = v * UPK; const blink = i === 2 && t < p0 + 0.9 ? (Math.floor((t - p0) * 8) % 2 === 0 ? 1 : 0.3) : 1;
      return <g key={i} opacity={e}>
        {t >= heads[i] && <Rings x={x} y={UPY + 40} t={t} at={heads[i]} c={i === 2 ? NEG : POS} R={120} n={1} />}
        <Lb x={x} y={UPY + 45} s={names[i]} size={30} c="#fff" />
        {i < 2 ? <rect x={x - 40} y={UPY - hh} width={80} height={Math.max(0, hh)} fill={POS} fillOpacity={0.18} stroke={POS} strokeWidth={2.4} />
          : <rect x={x - 40} y={UPY - 40} width={80} height={40} fill="none" stroke={NEG} strokeWidth={2.4} strokeDasharray="6 6" opacity={blink} />}
        {t >= lands[i] - 0.5 && <Lb x={x} y={i < 2 ? UPY - hh - 22 : UPY - 60} s={i < 2 ? `${Math.round(v)}%` : "~0%"} size={i === 0 ? 64 : 56} c={i < 2 ? POS : NEG} w={300} o={i < 2 ? 1 : rp(t, pr - 0.05, 0.3)} />}
      </g>; })}
    <Pill x={1640} y={830} s="practically never" size={30} o={rp(t, nv - 0.1, 0.35)} />
  </Svg>;
};

// ── streaks / only · the single strategy's lucky runs (mint) up to its payout dots; the mix line (coral, smooth, sliding) erases them;
// DING on "only": the empty payout slots pulse and link to "the only payouts".  b = [removed, streaks, only, paid]
const SW = { x: 960, y: 480, w: 1300, h: 480, vol: 1.45 } as const;
const SSEED = findSeed(SW, (w) => w.pays.length >= 3 && w.pays.length <= 5 && w.pays[0][2] > 40);
const SWALK = walkPts({ ...SW, seed: SSEED });
const SMIX = Array.from({ length: 131 }, (_, k) => { const u = k / 130; return [lerp(310, 1610, u), 480 + 10 * Math.sin(u * 23) + u * 120] as const; });
export const Streak06: React.FC<B> = ({ t, b }) => {
  const [rm, , on, pd] = b; const er = rp(t, rm, 1.2, EIO); const hi = rp(t, on - 0.1, 0.4);
  return <Svg>
    <PropPath t={t} x={SW.x} y={SW.y} w={SW.w} h={SW.h} vol={SW.vol} seed={SSEED} e={rp(t, 0, 0.9, EIO)} o={lerp(1, 0.35, er)} />
    {SWALK.pays.map((p, i) => { const i0 = Math.max(0, p[2] - 22); const seg = SWALK.pts.slice(i0, p[2] + 1);
      return <g key={i}>
        <Glow d={path(seg)} c={POS} sw={3} e={(1 - er) * rp(t, 0.7, 0.4)} />
        {er > 0.3 && <circle cx={p[0]} cy={p[1]} r={16} fill="none" stroke={hi > 0 ? POS : W(0.5)} strokeWidth={2} strokeDasharray="4 5" opacity={0.6 + 0.4 * hi} />}
        {hi > 0 && <><Rings x={p[0]} y={p[1]} t={t} at={on + i * 0.1} c={POS} R={90} n={2} /><Link t={t} a={[p[0], p[1] - 20]} b={[960, 160]} e={rp(t, on + i * 0.1, 0.5)} c={POS} curve={i % 2 ? 40 : -40} /></>}
      </g>; })}
    {dr(path(SMIX), er, NEG, 3)}
    <Lb x={1630} y={SMIX[130][1] + 50} s="the mix" size={30} c={NEG} a="end" o={er} />
    <Pill x={520} y={830} s="lucky streaks" bg={POS} size={30} o={rp(t, 0.6, 0.4) * (1 - 0.6 * er)} />
    <Pill x={960} y={160} s="the only payouts" bg={t >= pd ? POS : "#fff"} size={34} o={hi} />
  </Svg>;
};

// ── hook · the coin (luck) and a wild account both link into a big "?"; "pay for luck?".  b = [why, luck]
export const Hook06: React.FC<B> = ({ t, b }) => {
  const [wy, lk] = b; const HW0 = walkPts({ x: 1500, y: 470, w: 520, h: 300, vol: 1.4, seed: 21 });
  return <Svg>
    <Coin x={420} y={470} t={t} r={110} e={rp(t, 0, 0.5)} />
    <PropPath t={t} x={1500} y={470} w={520} h={300} vol={1.4} seed={21} e={rp(t, 0, 1.4, EIO)} o={0.9} />
    {HW0.pays.length > 0 && <Rings x={HW0.pays[0][0]} y={HW0.pays[0][1]} t={t} at={1.25} c={POS} R={80} n={2} />}
    <Link t={t} a={[540, 470]} b={[800, 470]} e={rp(t, wy - 0.3, 0.5)} c={C.peach} />
    <Link t={t} a={[1230, 470]} b={[1120, 470]} e={rp(t, wy - 0.3, 0.5)} c={C.peach} />
    <QMark t={t} fs={false} x={960} y={470} size={300} at={wy - 0.2} />
    <Pill x={960} y={820} s="pay for luck?" size={36} o={rp(t, lk - 0.15, 0.35)} />
  </Svg>;
};
