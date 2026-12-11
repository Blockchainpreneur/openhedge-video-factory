// EXITS v1 · 01_cold — the impossible question. 100,000 random buys (golden-angle sunflower), sold 152 ways (radial spokes),
// the death cross (CrossRing) loses to a random date (Die), the only exits that beat chance escape a √n band (faint StretchArc) → "?".
// Also exports small shared helpers used by figs/02 and figs/03 (fmtN, slam, shake, Strike, Spokes, PHYL).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { LILAC, TEAL } from "../../gpt2/hooks";
import { Rings, Rays } from "../../orb2/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Die, CrossRing, StretchArc, W, rp, lerp, c01, rng, EZ, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

// ── shared helpers ────────────────────────────────────────────────────────────
export const fmtN = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
/** slam-in scale: 0 before `at`, overshoots (≈2.2×) then settles to 1 within 0.35 s. */
export const slam = (t: number, at: number) => (t < at ? 0 : 1 + 1.2 * Math.pow(1 - rp(t, at, 0.35, EIO), 2));
/** short horizontal shake (px) for a glitch hit at `at`. */
export const shake = (t: number, at: number, amp = 14) => (t >= at && t < at + 0.4 ? Math.sin((t - at) * 70) * amp * (1 - (t - at) / 0.4) : 0);
/** coral strike-through line drawn from (x0,y0) to (x1,y1) with progress e. */
export const Strike = (p: { x0: number; y0: number; x1: number; y1: number; e: number; c?: string; sw?: number }) => p.e <= 0 ? null :
  <line x1={p.x0} y1={p.y0} x2={lerp(p.x0, p.x1, c01(p.e))} y2={lerp(p.y0, p.y1, c01(p.e))} stroke={p.c ?? NEG} strokeWidth={p.sw ?? 6} strokeLinecap="round" />;
/** four signal-family colours (below 200-day, death cross, MACD, RSI). */
export const FAM = [LILAC, NEG, GOLD, TEAL];
/** 152 radial spokes (the 152 sell rules), coloured by family in rotation; `k` = how many are drawn. Lengths illustrative. */
export const Spokes: React.FC<{ x: number; y: number; r: number; k: number; t: number; L?: number; o?: number }> = ({ x, y, r, k, t, L = 60, o = 1 }) => {
  const R = rng(152); const len = Array.from({ length: 152 }, () => 0.35 + R() * 0.65);
  return <g transform={`translate(${x},${y}) rotate(${-90 + t * 3})`} opacity={o}>
    {Array.from({ length: Math.min(152, Math.round(k)) }, (_, i) => { const a = (i / 152) * Math.PI * 2; const l = L * len[i];
      return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + l)} y2={Math.sin(a) * (r + l)} stroke={FAM[i % 4]} strokeWidth={2} strokeLinecap="round" opacity={0.9} />; })}
  </g>;
};
/** golden-angle phyllotaxis points (annulus, inner radius from `off`). */
export const PHYL = (n: number, off: number, sc: number) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996323; const r = Math.sqrt(i + off) * sc; return [Math.cos(a) * r, Math.sin(a) * r] as const; });

// ── q1 · "When should you sell a stock?" — a price line inside a tick ring; the sell marker hops between candidates. Boom at 0.
const ASKP = (() => { const R = rng(11); let w = 0; return Array.from({ length: 121 }, (_, i) => { const u = i / 120; w = w * 0.82 + (R() - 0.5) * 0.55; return [lerp(-280, 280, u), -Math.sin(u * Math.PI * 1.25) * 130 + u * 70 + w * 26] as const; }); })();
export const AskSell: React.FC<{ t: number; bSell: number; bQ: number }> = ({ t, bSell, bQ }) => {
  const cx = 960, cy = 460; const e = rp(t, 0.05, 1.0, EIO); const s = rp(t, bSell, 0.4);
  const cands = [40, 58, 72, 88, 104]; const hop = t < bSell ? 0 : Math.floor((t - bSell) * 3.2) % cands.length; const P = ASKP[cands[hop]];
  return <Svg>
    <Rays x={cx} y={cy} t={t} at={0} c={C.peach} n={24} r0={340} r1={220} />
    <Rings x={cx} y={cy} t={t} at={0} c={C.peach} R={520} n={3} />
    <TickRing x={cx} y={cy} r={330} t={t} e={rp(t, 0, 0.8)} n={120} major={10} o={0.75} />
    <circle cx={cx} cy={cy} r={250} fill="none" stroke={W(0.1)} strokeDasharray="2 8" />
    <g transform={`translate(${cx},${cy})`}>
      <Glow d={path(ASKP)} c="#fff" sw={2.2} e={e} />
      <circle cx={ASKP[12][0]} cy={ASKP[12][1]} r={10} fill={POS} opacity={rp(t, 0.6, 0.3)} />
      {s > 0 && cands.map((ci, k) => <line key={k} x1={ASKP[ci][0]} x2={ASKP[ci][0]} y1={ASKP[ci][1] - 46} y2={ASKP[ci][1] + 46} stroke={NEG} strokeWidth={2} strokeDasharray="4 6" opacity={0.45 * s} />)}
      {s > 0 && <g transform={`translate(${P[0]},${P[1]})`} opacity={s}><circle r={16} fill="none" stroke={NEG} strokeWidth={3} /><circle r={5} fill={NEG} /></g>}
      {t > bQ && <QMark t={t} at={bQ} x={P[0]} y={P[1] - 150} size={120} fs={false} />}
    </g>
  </Svg>;
};

// ── q2 + q3 · 100,000 random buys as a golden-angle sunflower (counter lands, holds), then on q3 the 152 sell rules spoke out around it.
const SUN = PHYL(1300, 620, 8.6);
const SUNC = (() => { const R = rng(5); return SUN.map(() => R()); })();
export const BuysWays: React.FC<{ t: number; bLand: number; bRandom: number; bQ3: number; bWays: number }> = ({ t, bLand, bRandom, bQ3, bWays }) => {
  const cx = 960, cy = 470; const n = count(t, 0.1, bLand - 0.1, SRC.entries); const shown = Math.round(SUN.length * c01(n / SRC.entries));
  const jit = rp(t, bRandom, 0.5); const q3 = rp(t, bQ3, 0.6, EIO); const sc = lerp(1, 0.78, q3);
  const k152 = count(t, bQ3 + 0.15, bWays - bQ3 - 0.15, SRC.rules);
  return <Svg>
    <Rings x={cx} y={cy} t={t} at={0} c={POS} R={420} n={2} />
    <g transform={`translate(${cx},${cy}) scale(${sc})`}>
      {SUN.slice(0, shown).map(([x, y], i) => { const r = SUNC[i]; const dx = jit * Math.sin(t * 2 + i) * 3;
        return <circle key={i} cx={x + dx} cy={y} r={2.6 + r * 1.6} fill={r < 0.18 ? "#fff" : POS} opacity={0.35 + 0.55 * r} />; })}
    </g>
    {q3 > 0 && <Spokes x={cx} y={cy} r={340} k={k152} t={t - bQ3} L={68} />}
    {q3 > 0 && <circle cx={cx} cy={cy} r={330} fill="none" stroke={W(0.35)} strokeWidth={1.2} opacity={q3} />}
    <g opacity={1 - q3}>
      <Big x={cx} y={cy + 36} s={fmtN(n)} size={104} />
      <g opacity={rp(t, bRandom, 0.4)}><Lb x={cx} y={cy + 96} s="random buys" size={30} c={POS} /></g>
    </g>
    {q3 > 0 && <g opacity={q3}>
      <Big x={cx} y={cy + 40} s={fmtN(k152)} size={130} c="#fff" />
      <Pill x={cx} y={cy + 110} s={`${fmtN(SRC.entries)} buys`} size={26} />
    </g>}
  </Svg>;
};

// ── q4 · the death cross, "the most famous sell signal": CrossRing, its two averages named, a crowd orbiting it, "50 < 200".
export const Famous: React.FC<{ t: number; bCross: number; bFamous: number; bSignal: number }> = ({ t, bCross, bFamous, bSignal }) => {
  const cx = 960, cy = 450, r = 280; const orb = rp(t, bFamous, 0.7); const lab = rp(t, bCross + 0.3, 0.4);
  return <Svg>
    <CrossRing x={cx} y={cy} r={r} t={t} hit={bCross} />
    {orb > 0 && <g transform={`translate(${cx},${cy}) rotate(${t * 18})`} opacity={orb}>
      <circle r={370} fill="none" stroke={W(0.14)} strokeDasharray="1 9" />
      {Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * Math.PI * 2; const rr = 370 + Math.sin(i * 2.3) * 14; return <circle key={i} cx={Math.cos(a) * rr * orb} cy={Math.sin(a) * rr * orb} r={4} fill="#fff" opacity={0.75} />; })}
    </g>}
    <g opacity={lab}><Lb x={1375} y={445} s="200-day" size={30} c={LILAC} a="start" /><Lb x={1375} y={592} s="50-day" size={30} c={GOLD} a="start" /></g>
    <g opacity={rp(t, bCross, 0.35)}><Pill x={cx} y={870} s="death cross" /></g>
    <g opacity={rp(t, bSignal, 0.4)}><Lb x={330} y={475} s="50 < 200" size={60} c="#fff" w={300} /></g>
  </Svg>;
};

// ── q5 · CRASH: the cross glitches; the random date (Die) slams in beside it and wins; −0.77 %.
export const Loses: React.FC<{ t: number; bDie: number; bDate: number }> = ({ t, bDie, bDate }) => {
  const dx = shake(t, 0, 18); const sl = slam(t, bDie); const win = rp(t, bDie + 0.35, 0.4); const num = rp(t, bDate, 0.35);
  return <Svg>
    <g transform={`translate(${dx},0)`}>
      <CrossRing x={620} y={430} r={230} t={t + 2} />
      <circle cx={620} cy={430} r={262} fill="none" stroke={NEG} strokeWidth={2.5} opacity={rp(t, 0, 0.2) * (0.5 + 0.3 * Math.sin(t * 6))} />
      <Rings x={620} y={430} t={t} at={0} c={NEG} R={380} n={3} />
    </g>
    {sl > 0 && <g transform={`translate(1330,430) scale(${sl})`}><Die x={0} y={0} s={220} t={t} face={5} /></g>}
    {sl > 0 && <Rings x={1330} y={430} t={t} at={bDie} c={NEG} R={330} n={3} />}
    <g opacity={win}><Big x={975} y={475} s="<" size={130} c="#fff" /><Lb x={1330} y={640} s="random date" size={32} c={NEG} /></g>
    <g opacity={num} transform={`translate(620,${820 - 20 * (1 - num)})`}><Big x={0} y={0} s={`−${Math.abs(SRC.deathCross.vsRandom).toFixed(2)}%`} size={110} c={NEG} /></g>
  </Svg>;
};

// ── q6 · RISER: random walks fill a √n chance band; one mint arc (the hero, faint, unlabeled) escapes above it; "?" lands on its apex.
const BX0 = 260, BX1 = 1660, BY = 560; const bandH = (u: number) => 240 * Math.sqrt(Math.max(0, u));
const WALKS = Array.from({ length: 14 }, (_, k) => { const R = rng(300 + k); let w = 0; return Array.from({ length: 141 }, (_, i) => { const u = i / 140; w += R() - 0.5; const b = bandH(u) * 0.97; return [lerp(BX0, BX1, u), BY + Math.max(-b, Math.min(b, w * 33))] as const; }); });
export const Chance: React.FC<{ t: number; bExits: number; bBeat: number; bQ: number }> = ({ t, bExits, bBeat, bQ }) => {
  const e = rp(t, 0, 1.0, EIO); const up = Array.from({ length: 81 }, (_, i) => { const u = i / 80; return [lerp(BX0, BX1, u), BY - bandH(u)] as const; }); const lo = up.map(([x, y]) => [x, 2 * BY - y] as const);
  const arcE = rp(t, bBeat, 1.1, EIO); const fade = 1 - 0.55 * rp(t, bBeat, 0.6);
  return <Svg>
    <line x1={BX0} x2={BX1} y1={BY} y2={BY} stroke={W(0.35)} strokeWidth={1.2} />
    {dr(path(up), e, W(0.55), 1.8, { strokeDasharray: "3 7" })}{dr(path(lo), e, W(0.55), 1.8, { strokeDasharray: "3 7" })}
    <g opacity={rp(t, 0.5, 0.4)}><Lb x={BX1 + 10} y={BY - bandH(1) - 14} s="+√n" size={30} a="end" c={W(0.7)} /><Lb x={BX1 + 10} y={BY + bandH(1) + 40} s="−√n" size={30} a="end" c={W(0.7)} /></g>
    <g opacity={fade}>{WALKS.map((p, k) => <g key={k}>{dr(path(p), rp(t, 0.05 + k * 0.02, 0.7, EIO), k % 3 ? W(0.35) : NEG, 1.6)}
      {t > bExits && <circle cx={p[100 + (k * 3) % 30][0]} cy={p[100 + (k * 3) % 30][1]} r={5} fill={k % 3 ? "#fff" : NEG} opacity={rp(t, bExits + k * 0.03, 0.3)} />}</g>)}</g>
    <g opacity={rp(t, 0.6, 0.4)}><Lb x={BX0 + 40} y={BY + 290} s="chance" size={30} c={W(0.7)} a="start" /></g>
    {arcE > 0 && <g opacity={0.5}><StretchArc x={1000} y={560} w={900} h={380} t={t} e={arcE} sell={bBeat + 1.1} /></g>}
    {t > bQ && <QMark t={t} at={bQ} x={1162} y={170} size={150} fs={false} />}
  </Svg>;
};

/** o2 overlay · the placebo "caught lying": a coral slash ring over promise icon 2 (x 750), cracking on `bLie`. */
export const Caught: React.FC<{ t: number; bCaught: number; bLie: number }> = ({ t, bCaught, bLie }) => {
  const e = rp(t, bCaught, 0.45, EIO); const c = rp(t, bLie, 0.3);
  return <Svg>
    {dr(`M${750 - 150},470 a150,150 0 1,0 300,0 a150,150 0 1,0 -300,0`, e, NEG, 3)}
    <Strike x0={750 - 106} y0={470 + 106} x1={750 + 106} y1={470 - 106} e={c * 2} sw={4} />
    <Rings x={750} y={470} t={t} at={bLie} c={NEG} R={260} n={2} />
  </Svg>;
};

// ── o4 · PLUG: a thin-line plug slides into a ringed socket and clicks at `click`; a mint line runs out by itself; "</>" struck on "code".
export const Plug: React.FC<{ t: number; click: number; bRun: number; bCode: number }> = ({ t, click, bRun, bCode }) => {
  const sx = 1060, cy = 440; const s = rp(t, 0, click, EIO); const on = t >= click; const off = lerp(-420, 0, s);
  const run = rp(t, bRun, 1.6, EIO); const ln = Array.from({ length: 90 }, (_, i) => { const u = i / 89; return [lerp(sx + 200, 1760, u), cy - 160 * u + 22 * Math.sin(u * 17) * (1 - u * 0.6)] as const; });
  const code = rp(t, bCode - 0.55, 0.4); const strike = rp(t, bCode, 0.3, EIO);
  return <Svg>
    <TickRing x={sx} y={cy} r={170} t={t} n={72} major={6} o={0.55} />
    <circle cx={sx} cy={cy} r={120} fill="rgba(4,9,13,0.5)" stroke={on ? POS : "#fff"} strokeWidth={2.4} />
    <line x1={sx - 30} x2={sx - 30} y1={cy - 34} y2={cy + 34} stroke="#fff" strokeWidth={3} opacity={0.7} /><line x1={sx + 30} x2={sx + 30} y1={cy - 34} y2={cy + 34} stroke="#fff" strokeWidth={3} opacity={0.7} />
    <g transform={`translate(${off},0)`}>
      <Glow d={`M${sx - 250},${cy} C${sx - 420},${cy} ${sx - 520},${cy + 300} ${sx - 1000},${cy + 300}`} c="#fff" sw={2.2} o={0.8} />
      <rect x={sx - 250} y={cy - 80} width={110} height={160} rx={28} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.6} />
      <line x1={sx - 140} x2={sx - 30} y1={cy - 34} y2={cy - 34} stroke="#fff" strokeWidth={6} strokeLinecap="round" /><line x1={sx - 140} x2={sx - 30} y1={cy + 34} y2={cy + 34} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    </g>
    {on && <><Rings x={sx} y={cy} t={t} at={click} c={POS} R={330} n={4} /><Rays x={sx} y={cy} t={t} at={click} c={POS} n={18} r0={190} r1={150} /></>}
    {run > 0 && <Glow d={path(ln)} c={POS} sw={2.6} e={run} />}
    <g opacity={rp(t, click + 0.15, 0.35)}><Pill x={sx} y={700} s="plug and play" /></g>
    <g opacity={code * (1 - 0.4 * strike)}><text x={420} y={250} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={120}>{"</>"}</text>
      <Strike x0={290} y0={240} x1={550} y1={180} e={strike} /></g>
  </Svg>;
};

// ── loop · "But first: Google." — the CrossRing again, the "?" pulses over it, GOOGL lands.
export const LoopG: React.FC<{ t: number; bQ: number; bG: number }> = ({ t, bQ, bG }) => <Svg>
  <CrossRing x={960} y={450} r={270} t={t} hit={0.25} />
  {t > bQ && <g opacity={0.9}><QMark t={t} at={bQ} x={960} y={420} size={260} fs={false} /></g>}
  <g opacity={rp(t, bG, 0.3)}><Pill x={960} y={860} s={SRC.deathCross.ticker} size={40} /></g>
  <Rings x={960} y={860} t={t} at={bG} c={C.peach} R={200} n={2} />
</Svg>;

void TEAL; void EZ;
