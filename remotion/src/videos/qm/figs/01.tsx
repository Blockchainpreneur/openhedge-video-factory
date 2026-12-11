// QM v1 · 01_cold — the impossible question. A QM monogram ring with 3 orbiting setups ("tens of millions"), the rules leave as a free pill
// (open padlock), the breakout Coil over a sunflower of 17,816 stocks, $100,000 → $376,922 (mint), one line of code (SeerCandle) cheated,
// fixed → $30,620 (coral). Also exports helpers reused by figs/02 and figs/03 (QMRing, Orbit3, Free, Phyl, RuledLines).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake, Strike, PHYL, fmtN } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, SeerCandle, Coil, W, rp, lerp, c01, rng, EIO, GOLD, fmt$ } from "../motifs";
import { SRC } from "../data";

// ── shared helpers ────────────────────────────────────────────────────────────
/** The QM monogram: thin tick ring + peach inner ring + "QM" initials (respectful stand-in for a photo). Neutral colours only. */
export const QMRing: React.FC<{ x?: number; y?: number; r?: number; t: number; e?: number; o?: number }> = ({ x = 960, y = 420, r = 160, t, e = 1, o = 1 }) =>
  <g opacity={o}>
    <TickRing x={x} y={y} r={r} t={t} n={96} major={8} e={e} c={W(0.6)} spin={2} />
    <circle cx={x} cy={y} r={r * 0.82} fill="rgba(4,9,13,0.55)" stroke={C.peach} strokeOpacity={0.6} strokeWidth={1.6} pathLength={1} strokeDasharray={`${c01(e * 1.2)} 1`} />
    <circle cx={x} cy={y} r={r * 0.68} fill="none" stroke={W(0.14)} strokeDasharray="2 7" />
    <text x={x} y={y + r * 0.21} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={r * 0.6} fill="#fff" letterSpacing="0.02em" opacity={c01(e * 2 - 0.5)}>QM</text>
  </g>;

/** Three gold orbit nodes (the 3 setups) on a dotted orbit; node k appears at ons[k]. */
export const Orbit3: React.FC<{ x: number; y: number; R: number; t: number; ons: number[]; spin?: number; o?: number }> = ({ x, y, R, t, ons, spin = 14, o = 1 }) =>
  <g opacity={o}>
    <circle cx={x} cy={y} r={R} fill="none" stroke={W(0.22)} strokeDasharray="1 8" strokeWidth={1.4} opacity={rp(t, ons[0] - 0.2, 0.4)} />
    {[0, 1, 2].map((k) => { const e = rp(t, ons[k], 0.45); const a = (-90 + k * 120 + t * spin) * Math.PI / 180; const px = x + Math.cos(a) * R, py = y + Math.sin(a) * R;
      return <g key={k} opacity={e}>
        <circle cx={px} cy={py} r={24} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2} />
        <circle cx={px} cy={py} r={7} fill={GOLD} />
        <Rings x={px} y={py} t={t} at={ons[k]} c={GOLD} R={70} n={2} />
      </g>; })}
  </g>;

/** n ruled lines with peach bullets (a list of rules / a recipe), line k draws at at + k*gap. */
export const RuledLines: React.FC<{ x: number; y: number; w: number; t: number; at: number; n?: number; gap?: number; dy?: number; c?: string; bullet?: string; sw?: number; o?: number }> =
  ({ x, y, w, t, at, n = 5, gap = 0.12, dy = 44, c = "#fff", bullet = C.peach, sw = 2.5, o = 1 }) => {
  const L = [1, 0.72, 0.9, 0.6, 0.82, 0.68, 0.94, 0.55];
  return <g opacity={o}>{Array.from({ length: n }, (_, k) => { const e = rp(t, at + k * gap, 0.4, EIO); const yy = y + k * dy;
    return <g key={k} opacity={c01(e * 3)}><circle cx={x} cy={yy} r={6} fill={bullet} />{dr(`M${x + 24},${yy} H${x + 24 + w * L[k % L.length]}`, e, c, sw)}</g>; })}</g>;
};

/** Golden-angle sunflower of stocks (≈1,400 dots stand for 17,816 histories). `k` 0..1 = share shown. */
const SUN = PHYL(1400, 480, 9.2);
const SUNC = (() => { const R = rng(17816); return SUN.map(() => R()); })();
export const Phyl: React.FC<{ x: number; y: number; t: number; k: number; sweep?: number; o?: number; sc?: number }> = ({ x, y, t, k, sweep, o = 1, sc = 1 }) => {
  const shown = Math.round(SUN.length * c01(k)); const sa = sweep === undefined ? null : ((t - sweep) * 2.2) % (Math.PI * 2);
  return <g transform={`translate(${x},${y}) scale(${sc})`} opacity={o}>
    {SUN.slice(0, shown).map(([px, py], i) => { const r = SUNC[i]; let lit = 0;
      if (sa !== null && t > sweep!) { const a = Math.atan2(py, px); let d = sa - (a < 0 ? a + Math.PI * 2 : a); if (d < 0) d += Math.PI * 2; lit = d < 0.9 ? 1 - d / 0.9 : 0; }
      return <circle key={i} cx={px} cy={py} r={2.4 + r * 1.5 + lit * 1.5} fill={lit > 0.05 ? POS : r < 0.2 ? "#fff" : C.peach} opacity={0.28 + 0.45 * r + lit * 0.4} />; })}
    {sa !== null && t > sweep! && <line x1={0} y1={0} x2={Math.cos(sa) * 430} y2={Math.sin(sa) * 430} stroke={POS} strokeWidth={2} strokeOpacity={0.7} />}
  </g>;
};

// ── q1 · BOOM: the QM monogram, 3 setups orbit in on "three"/"setups", the name pill, "tens of millions" in gold on "tens".
export const Claim: React.FC<{ t: number; bThree: number; bSetups: number; bTens: number; bMil: number }> = ({ t, bThree, bSetups, bTens, bMil }) => {
  const cx = 960, cy = 390; const tens = rp(t, bTens, 0.4); const mil = rp(t, bMil, 0.9, EIO);
  return <Svg>
    <Rays x={cx} y={cy} t={t} at={0} c={C.peach} n={28} r0={180} r1={520} />
    <Rings x={cx} y={cy} t={t} at={0} c={C.peach} R={560} n={3} />
    <QMRing x={cx} y={cy} r={150} t={t} e={rp(t, 0, 0.7, EIO)} />
    {mil > 0 && <TickRing x={cx} y={cy} r={330} t={t} n={120} major={10} c={GOLD} e={mil} spin={-3} o={0.8} />}
    <Orbit3 x={cx} y={cy} R={250} t={t} ons={[bThree, (bThree + bSetups) / 2, bSetups]} spin={t < bTens ? 14 : 40} />
    <Pill x={cx} y={740} s={SRC.subject.screen} size={32} o={rp(t, 0.3, 0.4)} />
    <g opacity={tens} transform={`translate(${cx},${835}) scale(${slam(t, bTens) || 1})`}><Lb x={0} y={0} s={SRC.subject.claim} size={64} c={GOLD} w={300} /></g>
  </Svg>;
};

// ── q2 · the 3 setups leave the ring for an open padlock; "free" slams in. Reused in 02 (free).
export const Free: React.FC<{ t: number; bGo: number; bOpen: number; bFree: number }> = ({ t, bGo, bOpen, bFree }) => {
  const mx = 600, my = 430, lx = 1320, ly = 440; const go = rp(t, bGo, 0.9, EIO); const op = rp(t, bOpen, 0.5, EIO);
  return <Svg>
    <QMRing x={mx} y={my} r={130} t={t + 2} />
    <circle cx={mx} cy={my} r={210} fill="none" stroke={W(0.2)} strokeDasharray="1 8" />
    {[0, 1, 2].map((k) => { const a = (-90 + k * 120 + t * 14) * Math.PI / 180; const sx = mx + Math.cos(a) * 210, sy = my + Math.sin(a) * 210; const u = c01(go * 1.25 - k * 0.12);
      const ex = lx - 60 + k * 60, ey = ly + 230; const px = lerp(sx, ex, u), py = lerp(sy, ey, u) - Math.sin(u * Math.PI) * 120;
      return <g key={k}>
        {u > 0 && u < 1 && dr(`M${sx},${sy} Q${(sx + ex) / 2},${Math.min(sy, ey) - 200} ${ex},${ey}`, u, GOLD, 1.4, { strokeDasharray: "3 7", strokeOpacity: 0.6 } as React.SVGProps<SVGPathElement>)}
        <circle cx={px} cy={py} r={8} fill={GOLD} /><circle cx={px} cy={py} r={20} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.6} />
      </g>; })}
    {/* the open padlock: a tick-ring body + shackle that lifts and swings open */}
    <TickRing x={lx} y={ly + 40} r={120} t={t} n={60} major={5} o={0.5} />
    <g transform={`translate(0,${-34 * op}) rotate(${-34 * op} ${lx + 52} ${ly - 20})`}>
      <Glow d={`M${lx - 52},${ly - 10} V${ly - 70} A52,52 0 0 1 ${lx + 52},${ly - 70} V${ly - 10}`} c={op > 0.5 ? POS : "#fff"} sw={3} />
    </g>
    <circle cx={lx} cy={ly + 40} r={86} fill="rgba(4,9,13,0.75)" stroke="#fff" strokeWidth={2.4} />
    <circle cx={lx} cy={ly + 26} r={12} fill="none" stroke="#fff" strokeWidth={2.2} /><line x1={lx} x2={lx} y1={ly + 38} y2={ly + 70} stroke="#fff" strokeWidth={2.2} />
    {op > 0 && <Rings x={lx} y={ly + 40} t={t} at={bOpen} c={POS} R={260} n={3} />}
    <g transform={`translate(${lx},${ly + 330}) scale(${slam(t, bFree) || 1})`} opacity={rp(t, bFree, 0.25)}><Pill x={0} y={0} s="free" size={48} /></g>
  </Svg>;
};

// ── q3 · the famous one: the breakout Coil draws and breaks out on "famous"; on "every" it shrinks into a sunflower of 17,816 stocks; "since 2018".
export const CoilStocks: React.FC<{ t: number; bFam: number; bEvery: number; bLand: number; b2018: number }> = ({ t, bFam, bEvery, bLand, b2018 }) => {
  const s = rp(t, bEvery, 0.8, EIO); const n = count(t, bEvery + 0.1, bLand - bEvery - 0.1, SRC.data.stocks);
  const cx = lerp(960, 1180, s), cy = lerp(470, 450, s), sc = lerp(1, 0.3, s);
  return <Svg>
    {s > 0 && <Phyl x={1180} y={450} t={t} k={s} sweep={bEvery + 0.4} />}
    {s > 0 && <circle cx={1180} cy={450} r={196} fill="rgba(4,9,13,0.7)" stroke={W(0.25)} strokeWidth={1.2} opacity={s} />}
    <g transform={`translate(${cx},${cy}) scale(${sc}) translate(-960,-520)`}>
      <Coil t={t} e={rp(t, 0.05, 0.9, EIO)} brk={bFam} w={1200} h={420} />
    </g>
    <g opacity={s}>
      <Big x={420} y={470} s={fmtN(n)} size={120} />
      <Lb x={420} y={530} s="US stocks" size={34} c={C.peach} />
    </g>
    <g opacity={rp(t, bFam, 0.3) * (1 - s)}><Pill x={960} y={820} s="the breakout" /></g>
    <g opacity={rp(t, b2018, 0.3)}><Pill x={420} y={640} s="since 2018" size={34} /></g>
    {t > b2018 && <Rings x={420} y={640} t={t} at={b2018} c={C.peach} R={180} n={2} />}
  </Svg>;
};

// ── q4 / q6 · the equity curve on a log axis around a $100,000 baseline. mode "up": mint to $376,922 (lands, holds).
// mode "fix": the mint curve dims, a coral curve falls to $30,620 (lands on "thirty"), the old $376,922 is struck.
const X0 = 300, X1 = 1640, BY = 560, KY = 271; // y = BY − KY·ln(v/100,000)
const yOf = (v: number) => BY - KY * Math.log(v / SRC.buggyPortfolio.start);
const curve = (end: number, seed: number, bend: number) => { const R = rng(seed); let w = 0; const L = Math.log(end / SRC.buggyPortfolio.start);
  return Array.from({ length: 121 }, (_, i) => { const u = i / 120; w = w * 0.86 + (R() - 0.5) * 0.16; const s = L * Math.pow(u, bend) + w * Math.sin(Math.PI * u) + (end < 1e5 ? 0.18 * Math.sin(Math.PI * Math.min(1, u * 2.2)) : 0);
    return [lerp(X0, X1, u), BY - KY * (i === 120 ? L : s)] as const; }); };
const UP = curve(SRC.buggyPortfolio.end, 7, 1.15), DOWN = curve(SRC.realPortfolio.end, 23, 1.05);
export const Equity: React.FC<{ t: number; mode: "up" | "fix"; bStart?: number; bGo?: number; bLand: number }> = ({ t, mode, bStart = 0, bGo = 0, bLand }) => {
  const ax = rp(t, 0, 0.6, EIO); const fix = mode === "fix";
  const eUp = fix ? 1 : rp(t, bGo, bLand - bGo, EIO); const eDn = fix ? rp(t, 0.1, bLand - 0.1, EIO) : 0;
  const nUp = fix ? SRC.buggyPortfolio.end : t < bGo ? SRC.buggyPortfolio.start : count(t, bGo, bLand - bGo, SRC.buggyPortfolio.end, SRC.buggyPortfolio.start);
  const nDn = count(t, 0.1, bLand - 0.1, SRC.realPortfolio.end, SRC.buggyPortfolio.start);
  const P = fix ? DOWN : UP; const e = fix ? eDn : eUp; const k = Math.max(1, Math.round(120 * e)); const tip = P[k];
  const landed = t >= bLand; const col = fix ? NEG : POS; const dx = fix ? shake(t, bLand, 10) : 0;
  return <Svg>
    {/* axes: $100,000 baseline + faint log gridlines */}
    {dr(`M${X0 - 40},${BY} H${X1 + 40}`, ax, W(0.45), 1.4)}
    {[2, 3, 0.5].map((m, i) => <line key={i} x1={X0} x2={X1} y1={yOf(m * 1e5)} y2={yOf(m * 1e5)} stroke={W(0.08)} strokeDasharray="2 10" />)}
    <g opacity={rp(t, bStart, 0.4)}><Lb x={X0 - 50} y={BY + 9} s="$100,000" size={28} a="end" c={W(0.75)} /></g>
    {!fix && <g opacity={ax}><Lb x={X0} y={BY + 44} s="2018" size={26} a="middle" c={W(0.5)} /><Lb x={X1} y={BY + 44} s="2026" size={26} a="middle" c={W(0.5)} /></g>}
    {/* the first backtest (mint) */}
    <g opacity={fix ? 0.3 : 1}><Glow d={path(UP.slice(0, fix ? 121 : Math.max(2, Math.round(120 * eUp)) + 1))} c={POS} sw={2.6} /></g>
    {fix && <g opacity={0.55}><Lb x={X1 + 10} y={yOf(SRC.buggyPortfolio.end) - 22} s={fmt$(SRC.buggyPortfolio.end)} size={30} a="end" c={POS} />
      <Strike x0={X1 - 150} y0={yOf(SRC.buggyPortfolio.end) - 32} x1={X1 + 14} y1={yOf(SRC.buggyPortfolio.end) - 32} e={rp(t, 0.3, 0.4) * 2} sw={3} /></g>}
    {/* the fixed curve (coral) */}
    {fix && <Glow d={path(DOWN.slice(0, k + 1))} c={NEG} sw={2.8} />}
    {(fix || t >= bGo) && <g transform={`translate(${tip[0]},${tip[1]})`}><circle r={9} fill={col} />{landed && [0, 1].map((q) => { const ph = ((t - bLand) * 0.7 + q / 2) % 1; return <circle key={q} r={14 + ph * 60} fill="none" stroke={col} strokeOpacity={0.45 * (1 - ph)} strokeWidth={2} />; })}</g>}
    {!fix && t < bGo && <circle cx={X0} cy={BY} r={9} fill={POS} opacity={rp(t, bStart, 0.3)} />}
    {landed && <Rings x={tip[0]} y={tip[1]} t={t} at={bLand} c={col} R={240} n={3} />}
    {!fix && t < 0.6 && <Rings x={X0} y={BY} t={t} at={0} c={POS} R={200} n={2} />}
    {/* the counter */}
    <g transform={`translate(${dx},0)`} opacity={fix ? 1 : rp(t, bStart, 0.3)}>
      <Big x={fix ? 760 : 700} y={fix ? 330 : 300} s={fmt$(fix ? nDn : nUp)} size={landed ? 140 : 124} c={landed ? (fix ? NEG : POS) : "#fff"} />
    </g>
    <Pill x={fix ? 760 : 700} y={fix ? 160 : 130} s={fix ? "fixed" : "first backtest"} o={rp(t, 0.1, 0.35)} />
  </Svg>;
};

// ── q5 · CRASH: one line of my code turns coral; the SeerCandle (the line that knew how the day ends) reveals the future on "cheated".
export const Cheat: React.FC<{ t: number; bOne: number; bLine: number; bCheat: number }> = ({ t, bOne, bLine, bCheat }) => {
  const dx = shake(t, 0, 16); const hl = rp(t, bOne, 0.3); const ln = rp(t, bLine, 0.35); const rv = rp(t, bCheat, 0.7, EIO);
  const L = [0.8, 0.55, 0.92, 0.7, 0.62, 0.85, 0.5]; const ind = [0, 1, 1, 2, 2, 1, 0]; const bad = 3; const x0 = 280, y0 = 300;
  return <Svg>
    <g transform={`translate(${dx},0)`}>
      <text x={x0} y={y0 - 70} fill={W(0.7)} fontFamily={display} fontWeight={300} fontSize={64}>{"</>"}</text>
      {L.map((l, k) => { const y = y0 + k * 56; const isB = k === bad; const e = rp(t, 0.05 + k * 0.06, 0.4, EIO); const x = x0 + ind[k] * 46;
        return <g key={k}>
          {dr(`M${x},${y} H${x + 440 * l}`, e, isB && hl > 0 ? NEG : W(0.6), isB ? 3 + 2 * ln : 2.4)}
          {isB && ln > 0 && <><rect x={x0 - 24} y={y - 26} width={560} height={52} rx={26} fill="none" stroke={NEG} strokeWidth={2} opacity={ln} />
            <Lb x={x0 - 40} y={y + 10} s="1" size={30} a="end" c={NEG} o={ln} /></>}
        </g>; })}
    </g>
    {rv > 0 && dr(`M${x0 + 540},${y0 + bad * 56} C${1000},${y0 + bad * 56} ${1060},${450} ${1060},${450}`, rv, NEG, 2, { strokeDasharray: "4 8" })}
    <SeerCandle x={1340} y={440} s={250} t={t} e={rp(t, 0.1, 0.6)} entry={0.2} reveal={rv} />
    <Rings x={1340} y={440} t={t} at={0} c={NEG} R={420} n={3} />
    <g opacity={rp(t, bCheat + 0.2, 0.35)}><Pill x={1340} y={790} s="cheated" bg="#FFB4A8" /></g>
  </Svg>;
};
