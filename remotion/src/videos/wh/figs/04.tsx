// WH v1 · 04_everybody — the whole leaderboard. 47,617 wallets → 44,381 traded (golden-angle field), the profit history since May 2024,
// median $20M volume ring, "smart money", the guess gauge, 67.1% lost (field flips coral) → −$693M, the top 1% (443) gold core taking a 74% arc,
// "smart money" struck → nickname, the copy logic (most lose / few win big / find them / get behind), "easy" → "?".
// Also exports small helpers reused by figs/05 and figs/06 (Pulse, Field4, fmtN, money, shake, GA).
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, WalletField, W, rp, lerp, c01, rng, EIO, EZ, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

export const GA = Math.PI * (3 - Math.sqrt(5));
export const fmtN = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
export const shake = (t: number, at: number, amp = 14) => (t >= at && t < at + 0.4 ? Math.sin((t - at) * 70) * amp * (1 - (t - at) / 0.4) : 0);
/** expanding rings (a visual hit). */
export const Pulse: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number; R?: number }> = ({ x, y, t, at, c = C.peach, n = 3, R = 240 }) => <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.8); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={14 + R * e} fill="none" stroke={c} strokeWidth={4 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;
/** arc on a circle from fraction a0 to a1 (0 = top, clockwise). */
export const arc = (cx: number, cy: number, r: number, a0: number, a1: number, n = 90) => path(Array.from({ length: n + 1 }, (_, i) => { const a = (lerp(a0, a1, i / n)) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const; }));
/** ring-shaped strike line */
export const StrikeL: React.FC<{ x0: number; y0: number; x1: number; y1: number; e: number; c?: string; sw?: number }> = ({ x0, y0, x1, y1, e, c = NEG, sw = 6 }) => e <= 0 ? null :
  <line x1={x0} y1={y0} x2={lerp(x0, x1, c01(e))} y2={lerp(y0, y1, c01(e))} stroke={c} strokeWidth={sw} strokeLinecap="round" />;

/** Copy of the WalletField geometry (same seed / golden angle) with `dim` = fraction of dots that fade out (wallets that never traded),
 *  `goldR` = gold dot radius, `tint` coral intensity. Illustrative drawing counts only. */
export const Field4: React.FC<{ x?: number; y?: number; r?: number; n?: number; t: number; e?: number; share?: number; gold?: number; o?: number; spin?: number; dim?: number; goldR?: number; tint?: number }> =
  ({ x = 960, y = 480, r = 330, n = 900, t, e = 1, share = 0, gold = 0, o = 1, spin = 1.5, dim = 0, goldR = 5, tint = 1 }) => {
  const R = rng(7); const flags = Array.from({ length: n }, () => R()); const R2 = rng(33); const dflag = Array.from({ length: n }, () => R2());
  const shown = Math.round(n * c01(e));
  return <g transform={`translate(${x},${y}) rotate(${t * spin})`} opacity={o}>
    {Array.from({ length: shown }, (_, i) => { const rr = r * Math.sqrt((i + 0.5) / n), a = i * GA; const q = rr / r; const isG = i < gold;
      const col = isG ? GOLD : flags[i] < share ? NEG : W(0.8); const isC = col !== W(0.8); const dm = !isG && dflag[i] < dim ? 0.12 : 1;
      return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={isG ? goldR : 2 + 1.6 * (1 - q)} fill={col} opacity={dm * (isC ? (isG ? 1 : 0.62 + 0.38 * tint) : 0.36 + 0.4 * (1 - q))} />; })}
  </g>;
};
export const money = (v: number, unit: "M" | "k", sign = true) => `${v < 0 ? "−" : sign ? "+" : ""}$${Math.abs(v) >= 100 || unit === "k" ? Math.round(Math.abs(v)) : Math.abs(v).toFixed(1)}${unit}`;

// ── lb / trd · the leaderboard: Hyperliquid logo (drawn by the act), field fills while 47,617 lands on "wallets"; on "forty-four" it counts down to
// 44,381 (lands just after "eighty-one"), the wallets that never traded fade on "traded".  b = [board, c0, land0, c1, land1, traded]
export const Board: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [board, c0, l0, c1, l1, trd] = b; const n0 = count(t, c0, l0 - c0, SRC.wallets); const two = t >= c1; const n1 = count(t, c1, l1 - c1, SRC.traded, SRC.wallets);
  const mv = rp(t, c1, 0.5, EIO); const cx = 1240, cy = 480;
  return <Svg>
    <TickRing x={cx} y={cy} r={370} t={t} n={180} major={15} o={0.45} e={rp(t, 0, 1.0)} />
    <Field4 x={cx} y={cy} r={340} n={900} t={t} e={rp(t, 0.1, Math.max(0.5, l0 - 0.2), EIO)} dim={0.068 * rp(t, trd, 0.6)} />
    <g opacity={rp(t, board, 0.4)}><Pill x={cx} y={cy + 400} s="public leaderboard" size={30} /></g>
    <Pulse x={cx} y={cy} t={t} at={l0} c={W(0.7)} R={420} n={2} />
    <g transform={`translate(0,${lerp(0, -150, mv)})`} opacity={rp(t, c0 - 0.1, 0.3) * lerp(1, 0.55, mv)}>
      <Big x={500} y={520} s={fmtN(n0)} size={lerp(130, 80, mv)} />
      <Lb x={500} y={lerp(590, 570, mv)} s="wallets" size={lerp(34, 30, mv)} c="#fff" o={rp(t, l0 - 0.2, 0.4)} />
    </g>
    {two && <g opacity={rp(t, c1, 0.4)}>
      <Big x={500} y={600} s={fmtN(n1)} size={130} c={t >= l1 ? "#fff" : W(0.9)} />
      <Lb x={500} y={670} s="actually traded" size={34} c={POS} o={rp(t, trd - 0.4, 0.4)} />
    </g>}
  </Svg>;
};

// ── hist / may · the full profit history Hyperliquid keeps: a time axis with year ticks; illustrative PnL paths fan out from 0 on "profit";
// the start pin "May 2024" lands on "May".  b = [profit, keeps, may]
const MONTHS = 30; const HX0 = 300, HX1 = 1640, HY = 520;
const PATHS = (() => { const R = rng(404); return Array.from({ length: 16 }, (_, k) => { let v = 0; const dr0 = (R() - 0.62) * 9; return Array.from({ length: 121 }, (_, i) => { v += dr0 + (R() - 0.5) * 22; return [lerp(HX0, HX1, i / 120), Math.max(190, Math.min(820, HY - v * (0.32 + 0.2 * Math.sin(k))))] as const; }); }); })();
export const History: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [profit, keeps, may] = b; const ax = rp(t, 0, 0.8, EIO); const pe = rp(t, profit, 1.6, EIO); const pin = rp(t, may, 0.5);
  const mx = (m: number) => lerp(HX0, HX1, m / MONTHS);
  return <Svg>
    <line x1={HX0} x2={lerp(HX0, HX1 + 40, ax)} y1={HY} y2={HY} stroke={W(0.55)} strokeWidth={1.5} />
    {Array.from({ length: MONTHS + 1 }, (_, m) => <line key={m} x1={mx(m)} x2={mx(m)} y1={HY} y2={HY + ((m + 4) % 12 === 0 ? 22 : 9)} stroke={W(0.4)} opacity={c01(ax * 1.3 - m / MONTHS)} />)}
    {[["2025", 8], ["2026", 20]].map(([s, m]) => <Lb key={s as string} x={mx(m as number)} y={HY + 64} s={s as string} size={30} o={ax} />)}
    {keeps < 99 && Array.from({ length: 11 }, (_, r) => Array.from({ length: 34 }, (_, k) => <circle key={`${r}-${k}`} cx={lerp(HX0, HX1, k / 33)} cy={180 + r * 62} r={1.6} fill={W(0.22)} opacity={rp(t, keeps + k * 0.012, 0.3)} />))}
    {PATHS.map((p, k) => <g key={k}>{dr(path(p), pe, k % 5 === 0 ? POS : k % 3 === 0 ? NEG : W(0.6), 1.6, { strokeOpacity: 0.75 })}</g>)}
    <g opacity={pin}>
      <circle cx={HX0} cy={HY} r={10} fill={GOLD} />
      <TickRing x={HX0} y={HY} r={34} t={t} n={24} major={6} c={GOLD} o={0.8} spin={20} />
      <line x1={HX0} x2={HX0} y1={HY - 40} y2={HY - 200} stroke={GOLD} strokeWidth={1.5} strokeDasharray="3 6" />
      <Big x={HX0} y={HY - 220} s="May 2024" size={70} c={GOLD} a="start" />
      <Lb x={HX0 + 420} y={HY - 236} s="→" size={60} c={GOLD} a="start" />
    </g>
    <Pulse x={HX0} y={HY} t={t} at={may} c={GOLD} R={180} n={2} />
    <g opacity={rp(t, profit, 0.4)}><Pill x={1460} y={170} s="profit history" size={30} /></g>
  </Svg>;
};

// ── small / vol · "these aren't small accounts": a tiny ring struck on "small"; it grows into the median-wallet tick ring, $20M lands on "million".
// b = [small, median, c20, land, volume]
export const Volume: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sm, med, c20, land, vol] = b; const g = rp(t, med, 0.9, EIO); const r = lerp(46, 300, g); const v = count(t, c20, land - c20, SRC.medianVolumeM); const cx = 960, cy = 470;
  return <Svg>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.6)} strokeWidth={2} />
    {g > 0.05 && <TickRing x={cx} y={cy} r={r + 22} t={t} n={160} major={16} c={W(0.5)} o={g} e={c01(v / SRC.medianVolumeM)} spin={2} />}
    {g > 0.05 && <Glow d={arc(cx, cy, r, 0, c01(v / SRC.medianVolumeM))} c={POS} sw={3} e={1} />}
    <g opacity={1 - g}><circle cx={cx} cy={cy} r={6} fill={W(0.8)} /><StrikeL x0={cx - 70} y0={cy + 70} x1={cx + 70} y1={cy - 70} e={rp(t, sm, 0.3)} /></g>
    <g opacity={g}><Lb x={cx} y={cy - 110} s="median wallet" size={34} c="#fff" /></g>
    {t >= c20 - 0.05 && <Big x={cx} y={cy + 50} s={`$${Math.round(v)}M`} size={150} />}
    <g opacity={rp(t, vol, 0.4)}><Lb x={cx} y={cy + 120} s="volume" size={34} c={POS} /></g>
    <Pulse x={cx} y={cy} t={t} at={land} c={POS} R={420} n={2} />
  </Svg>;
};

// ── smart · the whole field with dashboard radar sweeps; "smart money" pill on "smart".  b = [dashboards, smart]
export const Smart: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [dash, smart] = b; const sw = rp(t, dash, 0.4); const cx = 960, cy = 440; const a = (t - dash) * 2.2;
  return <Svg>
    <Field4 x={cx} y={cy} r={320} t={t} e={1} />
    {[0, 1, 2].map((k) => <circle key={k} cx={cx} cy={cy} r={120 + k * 110} fill="none" stroke={W(0.16)} strokeDasharray="2 8" />)}
    {sw > 0 && [0, 1].map((k) => { const aa = a + k * Math.PI; return <g key={k} opacity={sw}>
      <line x1={cx} y1={cy} x2={cx + Math.cos(aa) * 350} y2={cy + Math.sin(aa) * 350} stroke={GOLD} strokeWidth={2} />
      {[1, 2, 3, 4, 5].map((j) => <line key={j} x1={cx} y1={cy} x2={cx + Math.cos(aa - j * 0.05) * 350} y2={cy + Math.sin(aa - j * 0.05) * 350} stroke={GOLD} strokeOpacity={0.12} strokeWidth={2} />)}</g>; })}
    <g opacity={rp(t, smart, 0.4)} transform={`translate(0,${(1 - rp(t, smart, 0.4)) * 20})`}><Pill x={cx} y={cy + 400} s="smart money" size={40} /></g>
    <Pulse x={cx} y={cy} t={t} at={smart} c={GOLD} R={380} n={2} />
  </Svg>;
};

// ── guess / how · a 0–100% gauge, the needle wanders (the guess), "?" in the hub; on "lost" the gauge turns coral.  b = [lost]
export const Guess: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lost] = b; const cx = 960, cy = 640, r = 380; const e = rp(t, 0, 0.8, EIO); const k = rp(t, lost, 0.5);
  const u = 0.5 + 0.32 * Math.sin(t * 1.7) * Math.cos(t * 0.63); const ang = Math.PI + u * Math.PI;
  const col = k > 0.5 ? NEG : W(0.7);
  const semi = path(Array.from({ length: 91 }, (_, i) => { const a = Math.PI + (i / 90) * Math.PI; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const; }));
  return <Svg>
    <Glow d={semi} c={col} sw={2.4} e={e} />
    {Array.from({ length: 51 }, (_, i) => { const a = Math.PI + (i / 50) * Math.PI; const L = i % 5 === 0 ? 26 : 10; return <line key={i} x1={cx + Math.cos(a) * (r - 6)} y1={cy + Math.sin(a) * (r - 6)} x2={cx + Math.cos(a) * (r - 6 - L)} y2={cy + Math.sin(a) * (r - 6 - L)} stroke={W(0.5)} opacity={c01(e * 2 - i / 50)} />; })}
    <Lb x={cx - r} y={cy + 52} s="0%" size={30} o={e} /><Lb x={cx} y={cy - r - 30} s="50%" size={30} o={e} /><Lb x={cx + r} y={cy + 52} s="100%" size={30} o={e} />
    <line x1={cx} y1={cy} x2={cx + Math.cos(ang) * (r - 60)} y2={cy + Math.sin(ang) * (r - 60)} stroke={k > 0.5 ? NEG : GOLD} strokeWidth={3} strokeLinecap="round" opacity={e} />
    <circle cx={cx} cy={cy} r={12} fill={k > 0.5 ? NEG : GOLD} opacity={e} />
    <QMark t={t} at={0.1} x={cx} y={cy - 150} size={150} fs={false} />
    <g opacity={k}><Pill x={cx} y={cy + 90} s="lost money" bg={NEG} size={32} /></g>
  </Svg>;
};

// ── lost / tot · LOST (flip SFX on the cue): the field flips coral to 67.1% (lands on "percent") with a coral polar arc; then "all together" and
// −$693M (starts on "minus", lands on "million").  b = [percent, together, minus, million]
export const Lost: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pct, tog, minus, mil] = b; const cx = 1220, cy = 470; const p = count(t, 0, pct, SRC.lostPct); const up = rp(t, tog, 0.6, EIO);
  const m = count(t, minus, mil - minus, SRC.allTogetherM);
  return <Svg>
    <Field4 x={cx} y={cy} r={330} t={t} share={(p / 100) * 1.0} tint={0.6 + 0.4 * rp(t, mil, 0.5)} />
    <circle cx={cx} cy={cy} r={372} fill="none" stroke={W(0.18)} strokeWidth={1.2} />
    <Glow d={arc(cx, cy, 372, 0, p / 100)} c={NEG} sw={3} e={1} />
    <Pulse x={cx} y={cy} t={t} at={0} c={NEG} R={420} n={3} />
    <g transform={`translate(0,${lerp(0, -190, up)})`}>
      <Big x={520} y={530} s={`${p.toFixed(1)}%`} size={lerp(150, 96, up)} c={NEG} />
      <Lb x={520} y={lerp(600, 575, up)} s="lost money" size={34} c="#fff" o={rp(t, pct - 0.3, 0.4)} />
    </g>
    <g opacity={rp(t, tog, 0.4)}><Lb x={520} y={480} s="all together" size={32} c={W(0.8)} /></g>
    {t >= minus - 0.05 && <Big x={520} y={630} s={money(m, "M")} size={130} c={NEG} />}
    <Pulse x={520} y={590} t={t} at={mil} c={NEG} R={260} n={2} />
  </Svg>;
};

// ── conc / top / n443 / p74 · the winnings concentrate: the top 1% lights as a gold core (gold = 1% of the drawing), 443 lands after "forty-three";
// on the p74 cue (cash) a gold polar arc sweeps to 74% (lands on "percent").  b = [concentrated, top, c443, l443, p74, l74, profits]
export const Top1: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [conc, top, c443, l443, p74, l74, prof] = b; const cx = 1220, cy = 470; const g = rp(t, conc, 0.8); const n = count(t, c443, l443 - c443, SRC.top1pct.n);
  const sh = count(t, p74, l74 - p74, SRC.top1pct.sharePct);
  const pull = rp(t, conc, 1.4, EIO);
  return <Svg>
    <Field4 x={cx} y={cy} r={330} t={t} share={SRC.lostPct / 100} tint={1 - 0.6 * g} gold={Math.round(9 * g)} goldR={5.5} />
    {/* winnings flowing to the core */}
    {g > 0 && Array.from({ length: 24 }, (_, i) => { const a = i * GA * 3; const ph = ((t - conc) * 0.5 + i / 24) % 1; const rr = lerp(320, 50, ph);
      return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={2.6} fill={GOLD} opacity={(1 - ph) * 0.9 * pull} />; })}
    <TickRing x={cx} y={cy} r={56} t={t} n={36} major={6} c={GOLD} o={g} e={g} spin={-12} />
    <circle cx={cx} cy={cy} r={380} fill="none" stroke={W(0.15)} strokeWidth={1.2} opacity={rp(t, p74, 0.3)} />
    {t >= p74 && <Glow d={arc(cx, cy, 380, 0, sh / 100)} c={GOLD} sw={3.2} e={1} />}
    <Pulse x={cx} y={cy} t={t} at={p74} c={GOLD} R={440} n={3} />
    <g opacity={rp(t, top, 0.4)}><Pill x={cx} y={cy + 90} s="top 1%" bg={GOLD} size={30} /></g>
    {t >= c443 - 0.05 && <g><Big x={520} y={360} s={fmtN(n)} size={120} c={GOLD} /><Lb x={520} y={420} s="wallets" size={32} c="#fff" o={rp(t, l443 - 0.2, 0.4)} /></g>}
    {t >= p74 && <g><Big x={520} y={660} s={`${Math.round(sh)}%`} size={150} c={GOLD} /><Lb x={520} y={725} s="of all profits" size={32} c="#fff" o={rp(t, prof, 0.4)} /></g>}
  </Svg>;
};

// ── nick · "smart money" struck on "mostly", "nickname" lands on "nickname".  b = [smart, mostly, nickname]
export const Nickname: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [smart, mostly, nick] = b; const st = rp(t, mostly, 0.35, EIO);
  return <Svg>
    <Field4 x={960} y={470} r={360} t={t} o={0.45} share={SRC.lostPct / 100} gold={9} goldR={5} />
    <g transform={`translate(0,${-40 * rp(t, nick, 0.5)})`}>
      <Pill x={960} y={420} s="smart money" size={56} o={lerp(1, 0.55, st)} />
      <StrikeL x0={720} y0={420} x1={1200} y1={420} e={st} sw={7} />
    </g>
    <Pulse x={960} y={420} t={t} at={smart} c={GOLD} R={300} n={2} />
    <g opacity={rp(t, nick, 0.4)}><Pill x={960} y={560} s="nickname" size={44} bg={C.peach} /></g>
  </Svg>;
};

// ── logic → behind · the copy logic: coral field (most lose) on "most", gold core + rays (wins big) on "small group", a radar locks on the core
// on "find", a mint copier dot slides in behind the gold group on "behind".  b = [sense, most, small, find, behind]
export const Logic: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sense, most, small, find, behind] = b; const cx = 800, cy = 470; const ms = rp(t, most, 0.5); const sg = rp(t, small, 0.5); const fd = rp(t, find, 0.6, EIO);
  const bh = rp(t, behind, 1.0, EIO);
  const gx = lerp(cx, 1500, bh), gy = cy; const mxp = lerp(1750, gx - 90, rp(t, behind - 0.1, 0.9, EIO));
  return <Svg>
    <Field4 x={cx} y={cy} r={330} t={t} share={SRC.lostPct / 100 * ms} tint={ms} gold={0} o={1 - 0.4 * bh} />
    <Pulse x={cx} y={cy} t={t} at={most} c={NEG} R={380} n={2} />
    <g opacity={rp(t, 0, 0.4)}><Pill x={cx} y={90} s="copy logic" size={34} /></g>
    {t > sense && <g transform={`translate(${cx + 150},90)`} opacity={rp(t, sense, 0.4)}><circle r={22} fill={POS} /><path d="M-9,1 L-2,8 L10,-7" fill="none" stroke="#0A0A0A" strokeWidth={4} strokeLinecap="round" /></g>}
    {sg > 0 && <g transform={`translate(${gx},${gy})`} opacity={sg}>
      {Array.from({ length: 9 }, (_, i) => { const rr = 34 * Math.sqrt((i + 0.5) / 9), a = i * GA; return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={6} fill={GOLD} />; })}
      {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + t * 0.3; const L = 40 + 40 * sg; return <line key={i} x1={Math.cos(a) * 50} y1={Math.sin(a) * 50} x2={Math.cos(a) * (50 + L)} y2={Math.sin(a) * (50 + L)} stroke={GOLD} strokeOpacity={0.6} strokeWidth={2} />; })}
    </g>}
    {fd > 0 && <g opacity={fd * (1 - 0.5 * bh)}>
      <TickRing x={gx} y={gy} r={lerp(260, 120, fd)} t={t} n={48} major={12} c={GOLD} o={0.9} spin={40} />
      {[[-1, 0], [1, 0], [0, -1], [0, 1]].map(([dx, dy], i) => <line key={i} x1={gx + dx * 140} y1={gy + dy * 140} x2={gx + dx * 175} y2={gy + dy * 175} stroke={GOLD} strokeWidth={2.4} />)}
    </g>}
    {bh > 0 && <g>
      <line x1={gx - 90} x2={gx - 60} y1={gy} y2={gy} stroke={POS} strokeWidth={2} strokeDasharray="3 5" />
      {dr(`M${cx + 60},${cy} L${gx - 70},${gy}`, bh, GOLD, 1.6, { strokeDasharray: "2 8" })}
      <circle cx={mxp} cy={gy} r={13} fill="none" stroke={POS} strokeWidth={3} />
      <circle cx={mxp} cy={gy} r={5} fill={POS} />
      <g opacity={rp(t, behind + 0.4, 0.4)}><Pill x={mxp} y={gy + 70} s="you" bg={POS} size={30} /></g>
    </g>}
    <g opacity={ms}><Lb x={cx} y={cy + 400} s="most lose" size={32} c={NEG} /></g>
    <g opacity={sg * (1 - bh)}><Lb x={gx} y={cy - 170} s="few win big" size={32} c={GOLD} /></g>
  </Svg>;
};

// ── easy / right · a mint tick on "Easy." then the "?" on "Right?".  b = [right]
export const EasyQ: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [right] = b; const e = rp(t, 0, 0.35, EZ); const q = rp(t, right, 0.3);
  return <Svg>
    <g opacity={e * (1 - q)} transform={`translate(960,470) scale(${0.8 + 0.2 * e})`}>
      <circle r={150} fill="none" stroke={POS} strokeWidth={3} />
      <TickRing x={0} y={0} r={176} t={t} n={60} major={5} c={POS} o={0.7} spin={20} />
      {dr("M-60,0 L-15,45 L70,-50", rp(t, 0.1, 0.35), POS, 9)}
      <Lb x={0} y={250} s="easy" size={40} c={POS} />
    </g>
    <QMark t={t} at={right} x={960} y={470} size={360} fs={false} />
  </Svg>;
};

export { dr, Glow, path, lerp, c01, rng, rp, EIO, EZ, W, TickRing, WalletField, count };
