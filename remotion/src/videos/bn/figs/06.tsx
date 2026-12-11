// BN v1 · 06_luck — test 3: does it beat luck?
// The real trade + coral random twins (same market / direction / hold / costs, random entry; the button pressed on "random") → 2,000 twins as a
// golden-angle sunflower → a dot-plot bell with the "< 5 %" threshold → "?" → Nasdaq 61 / S&P 49 / gold 84 (dot plots, exact %) → the button vs gold →
// ten mini dot plots (SRC %) all coral, "0 / 10" → the account with random entries → 300 random portfolios (median 24.2 %, strategy 33.5 %, +9 pts, 9.7 % tail)
// → a raffle drum → Bitcoin 4.8 % (mint, passes) → 11 markets × 5 % = 0.55 (eleven slivers fly into one half-filled disc) → interesting / not proven → "?".
// Bell shapes, curves and the twins' entries are ILLUSTRATIVE; every printed number = SRC / narration. Dot counts are chosen so pct × dots is an integer.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, dr, count, fm, TickRing, Pulse, RandomButton, Drift, bkSeries, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

const GA = Math.PI * (3 - Math.sqrt(5));
/** normal quantile (inverse-erf approximation) */
const qn = (p: number) => { const a = 0.147, l = Math.log(1 - (2 * p - 1) ** 2); const s = Math.sign(2 * p - 1); return s * Math.sqrt(Math.sqrt((2 / (Math.PI * a) + l / 2) ** 2 - l / a) - (2 / (Math.PI * a) + l / 2)) * Math.SQRT2; };

/** Dot-plot histogram (variant of motifs TwinHist): EXACTLY round(pct% × dots) dots at/right of the breakout line, tail colour `tc`, fixed label sizes ≥ 26 px. */
export const Hist06: React.FC<{ x: number; y: number; w: number; h: number; t: number; pct: number; label?: string; e?: number; line?: number; fill?: number; dots?: number; bins?: number; tc?: string; o?: number; pill?: number; lab?: boolean; pctS?: string; thr?: number }> =
  ({ x, y, w, h, t, pct, label, e = 1, line = 0.8, fill = 1.2, dots = 100, bins = 20, tc = NEG, o = 1, pill = 34, lab = true, pctS, thr = -1 }) => {
  const vals = Array.from({ length: dots }, (_, i) => qn((i + 0.5) / dots)); const lo = -2.6, hi = 2.6; const bw = w / bins;
  const counts: number[] = Array(bins).fill(0); const pos = vals.map((v) => { const b = Math.max(0, Math.min(bins - 1, Math.floor(((v - lo) / (hi - lo)) * bins))); const k = counts[b]++; return [b, k] as const; });
  const right = Math.round((pct / 100) * dots); const cut = dots - right; const mx = Math.max(...counts);
  const r = Math.min(bw * 0.36, 9, (h * 0.8) / mx / 2.25); const dy = r * 2.25;
  const lineX = cut <= 0 ? x : cut >= dots ? x + w : x + (pos[cut][0] / bins) * w;
  const L = rp(t, line, 0.6); const F = rp(t, fill, 0.6);
  // the "< 5 %" threshold: left edge of the bin that holds the first dot of the top 5 %
  const c5 = dots - Math.round(0.05 * dots); const thX = x + (pos[c5][0] / bins) * w; const T5 = thr < 0 ? 0 : rp(t, thr, 0.5);
  return <g opacity={o}>
    <line x1={x - 14} x2={x + w + 14} y1={y + 4} y2={y + 4} stroke={W(0.4)} strokeWidth={1.4} />
    {pos.map(([b, k], i) => { const a = c01(e * 1.6 - (k / Math.max(8, mx)) * 0.6); if (a <= 0) return null; const isR = i >= cut;
      return <circle key={i} cx={x + (b + 0.5) * bw} cy={y - r - k * dy} r={r * (0.6 + 0.4 * a)} fill={isR && F > 0 ? tc : W(0.62)} fillOpacity={isR && F > 0 ? 0.55 + 0.45 * F : 0.75} />; })}
    {T5 > 0 && <g opacity={T5}><line x1={thX} x2={thX} y1={y + 14} y2={y - h} stroke={GOLD} strokeWidth={2} strokeDasharray="6 7" /></g>}
    {L > 0 && <g opacity={L}><line x1={lineX} x2={lineX} y1={y + 14} y2={lerp(y + 14, y - h, L)} stroke={POS} strokeWidth={2.6} />
      <circle cx={lineX} cy={y - h} r={6} fill={POS} />{lab && <Lb x={lineX} y={y - h - 20} s="breakout" c={POS} size={26} />}</g>}
    {F > 0 && <Pill x={Math.min(x + w - pill * 1.6, lineX + pill * 3)} y={y - h * 0.97} s={pctS ?? `${pct}%`} bg={tc} size={pill} o={F} />}
    {label && <Lb x={x + w / 2} y={y + 44} s={label} c="#fff" size={28} o={c01(e * 2)} />}
  </g>;
};

// ───────── twin / same / rnd · the price path + the real breakout trade (mint) + coral twins (same hold, random entries).
// b = [trade, twin, market, direction, holding, costs, rnd cue, random, breakout]
const TW = (() => { const S = bkSeries; const L = S.exit - S.entry; const R = rng(23); const st = [8]; for (let k = 1; k < 14; k++) st.push(Math.floor(R() * (S.N - 1 - L))); return { L, st }; })();
export const Twins06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [trade, twin, mk, dir, hold, cost, rnd, rw, bko] = b; const S = bkSeries; const x = 200, y = 300, w = 1520, h = 470;
  const X = (i: number) => x + (i / (S.N - 1)) * w; const Y = (v: number) => y + h - ((v - S.mn + 4) / (S.mx - S.mn + 8)) * h;
  const arc = (a: number, k: number) => { const bb = a + TW.L; const ax = X(a), ay = Y(S.px[a]), bx = X(bb), by = Y(S.px[bb]); return `M${ax.toFixed(1)},${ay.toFixed(1)} Q${((ax + bx) / 2).toFixed(1)},${(Math.min(ay, by) - 70 - k * 6).toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`; };
  const rE = rp(t, trade, 0.6); const pills: [string, number][] = [["same market", mk], ["same direction", dir], ["same hold", hold], ["same costs", cost]];
  const pOut = rp(t, rnd - 0.6, 0.4);
  // holding-time brackets (real vs first twin) on "holding"
  const hb = rp(t, hold, 0.5) * (1 - rp(t, cost + 0.6, 0.4));
  return <Svg>
    <Glow d={path(S.px.map((v, i) => [X(i), Y(v)] as const))} c={W(0.55)} sw={2} e={rp(t, 0, 1.0, EIO)} />
    {rE > 0 && <g opacity={rE}><Glow d={arc(S.entry, 4)} c={POS} sw={2.6} e={rE} /><circle cx={X(S.entry)} cy={Y(S.px[S.entry])} r={8} fill={POS} /></g>}
    {TW.st.map((s, k) => { const at = k === 0 ? twin : rw + (k - 1) * 0.12; const a = rp(t, at, 0.45); if (a <= 0) return null;
      return <g key={k} opacity={a}>{dr(arc(s, k % 5), a, NEG, k === 0 ? 2.4 : 1.8, { strokeOpacity: 0.85 })}<circle cx={X(s)} cy={Y(S.px[s])} r={6} fill={NEG} /></g>; })}
    {hb > 0 && <g opacity={hb}>{[[S.entry, POS], [TW.st[0], NEG]].map(([s, col], i) => { const yy = Y(S.px[s as number]) + 40 + i * 0;
      return <g key={i}><line x1={X(s as number)} x2={X((s as number) + TW.L)} y1={yy} y2={yy} stroke={col as string} strokeWidth={2} /><line x1={X(s as number)} x2={X(s as number)} y1={yy - 10} y2={yy + 10} stroke={col as string} strokeWidth={2} /><line x1={X((s as number) + TW.L)} x2={X((s as number) + TW.L)} y1={yy - 10} y2={yy + 10} stroke={col as string} strokeWidth={2} /></g>; })}</g>}
    {pills.map(([s, at], i) => <Pill key={s} x={330 + i * 420} y={170} s={s} size={30} o={rp(t, at, 0.4) * (1 - pOut)} />)}
    <Pill x={X(TW.st[0]) + 10} y={Y(S.px[TW.st[0]]) + 60} s="twin" bg={NEG} size={28} o={rp(t, twin + 0.2, 0.4) * (1 - pOut)} />
    <RandomButton x={1640} y={190} r={80} t={t} press={rw} o={rp(t, rnd, 0.4)} />
    <Pill x={1300} y={190} s="random entry" bg={NEG} size={28} o={rp(t, rw, 0.4)} />
    <Pill x={X(S.entry) - 10} y={Y(S.px[S.entry]) + 64} s="breakout" bg={POS} size={28} o={rp(t, bko, 0.4)} />
    {bko > 0 && <Pulse x={X(S.entry)} y={Y(S.px[S.entry])} t={t} at={bko} c={POS} r={14} />}
  </Svg>;
};

// ───────── k2 · 2,000 coral twins as a golden-angle sunflower; counter lands on "thousand"; "per market".  b = [land, twins, market]
export const K2000: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [land, tw, mk] = b; const n = Math.round(count(t, 0.05, Math.max(0.3, land - 0.05), SRC.twins.runs)); const cx = 960, cy = 450;
  return <Svg>
    <TickRing x={cx} y={cy} r={400} t={t} n={120} major={10} c={NEG} o={0.3} spin={2} e={rp(t, 0, 0.8)} />
    {Array.from({ length: n }, (_, i) => { const a = i * GA, r = 7.6 * Math.sqrt(i + 420); return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={2.6} fill={NEG} opacity={0.75} />; })}
    <Big x={cx} y={cy + 40} s={fm(n)} size={120} c="#fff" />
    <Lb x={cx} y={cy + 96} s="twins" size={32} c={NEG} o={rp(t, tw, 0.4)} />
    <Pill x={cx} y={880} s="per market" size={30} o={rp(t, mk, 0.4)} />
  </Svg>;
};

// ───────── know / five · a bell of twins; the breakout (mint) far right on "knows"; "beat almost all"; gold threshold + "< 5 %" tail (coral).
// b = [knows, all, fewer, five]
export const Need5: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [kn, al, fw, fv] = b; const K = rp(t, kn, 0.6);
  return <Svg>
    {/* the top-5 % tail turns coral on "five" (10 of 200 dots); the breakout (mint) stands beyond almost all of them */}
    <Hist06 x={360} y={720} w={1200} h={420} t={t} pct={5} dots={200} bins={34} e={rp(t, 0, 1.2, EIO)} line={1e9} fill={fv} thr={fw} lab={false} pctS="< 5%" pill={38} />
    {K > 0 && <g opacity={K}><line x1={1600} x2={1600} y1={734} y2={lerp(734, 300, K)} stroke={POS} strokeWidth={2.6} /><circle cx={1600} cy={300} r={7} fill={POS} /><Lb x={1600} y={276} s="breakout" c={POS} size={28} />
      <Pulse x={1600} y={300} t={t} at={kn} c={POS} r={12} /></g>}
    <Pill x={1240} y={250} s="beat almost all" bg={POS} size={30} o={rp(t, al, 0.4) * (1 - rp(t, fw, 0.4))} />
  </Svg>;
};

// ───────── predict · "?" + three empty market slots.  b = [often]
export const Predict06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <QMark t={t} x={960} y={360} size={280} fs={false} />
  {["Nasdaq", "S&P 500", "Gold"].map((m, i) => <g key={m} opacity={rp(t, b[0] + i * 0.15, 0.4)}><circle cx={560 + i * 400} cy={720} r={70} fill="none" stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="4 7" />
    <Lb x={560 + i * 400} y={734} s="?" size={40} c={C.peach} /><Lb x={560 + i * 400} y={840} s={m} size={30} c="#fff" /></g>)}
</Svg>;

// ───────── nq / sp / gold · three dot plots, exact % on the spoken number.  b = [nqIn, nqNum, spIn, spNum, goldIn, goldNum]
export const Three06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const P = SRC.twins.pct; const M: [string, number][] = [["Nasdaq", P.Nasdaq], ["S&P 500", P["S&P"]], ["Gold", P.Gold]];
  return <Svg>{M.map(([m, p], i) => { const a = b[i * 2], n = b[i * 2 + 1];
    return <Hist06 key={m} x={120 + i * 600} y={700} w={480} h={330} t={t} pct={p} label={m} dots={100} bins={20} e={rp(t, a, 0.9, EIO)} line={a + 0.5} fill={n} o={rp(t, a, 0.3)} pill={40} />; })}</Svg>;
};

// ───────── joke · the random button vs a gold ring; "?" between.  b = [button, know, gold]
export const Joke06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bt, kn, gd] = b; const g = rp(t, gd, 0.4);
  return <Svg>
    <RandomButton x={620} y={450} r={140} t={t} press={bt} />
    <TickRing x={1300} y={450} r={175} t={t} n={72} major={6} c={GOLD} o={0.3 + 0.5 * g} spin={3} />
    <circle cx={1300} cy={450} r={140} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2.4} strokeOpacity={0.4 + 0.6 * g} />
    <Lb x={1300} y={466} s="Gold" size={48} c={GOLD} o={0.4 + 0.6 * g} />
    {g > 0 && <Pulse x={1300} y={450} t={t} at={gd} c={GOLD} r={60} />}
    <Big x={960} y={500} s="?" size={160} c={C.peach} o={rp(t, kn, 0.4)} />
  </Svg>;
};

// ───────── ten / zero · ten mini dot plots (5 × 2), SRC %, every tail coral; on "zero" the grid dims and "0 / 10" lands.  b = [fill, zero, beat]
export const Grid10: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fl, z, bt] = b; const keys: [string, string][] = [["Nasdaq", "Nasdaq"], ["S&P", "S&P 500"], ["Russell", "Russell"], ["Dow", "Dow"], ["10y", "10y"], ["30y", "30y"], ["Oil", "Oil"], ["Gold", "Gold"], ["Euro", "Euro"], ["Yen", "Yen"]];
  const Z = rp(t, z, 0.4);
  return <Svg>
    <g opacity={1 - 0.7 * Z}>{keys.map(([k, m], i) => { const col = i % 5, row = Math.floor(i / 5); const a = i * 0.07;
      return <Hist06 key={k} x={110 + col * 350} y={row ? 790 : 430} w={300} h={250} t={t} pct={SRC.twins.pct[k]} label={m} dots={100} bins={16} e={rp(t, a, 0.7)} line={a + 0.3} fill={fl + i * 0.04} o={rp(t, a, 0.3)} pill={28} lab={false} />; })}</g>
    {Z > 0 && <g opacity={Z}>
      <circle cx={960} cy={480} r={200} fill="rgba(4,9,13,0.7)" stroke={NEG} strokeWidth={2.4} />
      <TickRing x={960} y={480} r={230} t={t} n={10} major={1} c={NEG} o={0.8} spin={3} />
      <Big x={960} y={530} s={`${SRC.twins.beat} / ${SRC.twins.of}`} size={140} c={NEG} />
      <Pulse x={960} y={480} t={t} at={z} c={NEG} r={70} />
      <Lb x={960} y={600} s="beat luck" size={30} c="#fff" o={rp(t, bt, 0.4)} />
    </g>}
  </Svg>;
};

// ───────── port · the account curve (mint) → "his sizing" → coral random-entry accounts fan out.  b = [account, sizing, random]
const ACC = (() => { const out: number[][] = []; for (let s = 0; s < 9; s++) { const R = rng(41 + s * 13); let v = 0; const a: number[] = [];
  for (let i = 0; i < 90; i++) { v += (s === 0 ? 0.6 : 0.42 + (R() - 0.5) * 0.25) + (R() - 0.5) * 3.2; a.push(v); } out.push(a); } return out; })();
export const Port06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ac, sz, rn] = b; const X = (i: number) => 260 + (i / 89) * 1400; const Y = (v: number) => 720 - v * 6.3;
  return <Svg>
    <line x1={260} x2={1660} y1={720} y2={720} stroke={W(0.35)} strokeWidth={1.4} />
    {ACC.slice(1).map((a, k) => <Glow key={k} d={path(a.map((v, i) => [X(i), Y(v)] as const))} c={NEG} sw={1.6} e={rp(t, rn + k * 0.12, 0.9, EIO)} o={0.8} />)}
    <Glow d={path(ACC[0].map((v, i) => [X(i), Y(v)] as const))} c={POS} sw={2.8} e={rp(t, ac - 0.4, 1.2, EIO)} />
    <Pill x={520} y={250} s="the whole account" size={30} o={rp(t, ac, 0.4)} />
    <Pill x={960} y={250} s="his sizing" bg={POS} size={30} o={rp(t, sz, 0.4)} />
    <Pill x={1380} y={250} s="random entries" bg={NEG} size={30} o={rp(t, rn, 0.4)} />
  </Svg>;
};

// ───────── k300 … raffle · 300 random portfolios (CAGR dot plot, illustrative normal shape with EXACT median 24.2 % and EXACTLY 29 / 300 = 9.7 % at or above 33.5 %).
// b = [300 land, portfolios, median, 24.2 land, breakout line, +9 pts, 9.7 start, 9.7 land, better]
const PF = (() => { const n = SRC.portfolios.n; const z = qn(1 - SRC.portfolios.better / 100); const sd = (SRC.portfolios.strat - SRC.portfolios.median) / z;
  const vals = Array.from({ length: n }, (_, i) => SRC.portfolios.median + sd * qn((i + 0.5) / n)); const bw = 0.8; const cnt = new Map<number, number>();
  const pos = vals.map((v) => { const bi = Math.floor(v / bw); const k = cnt.get(bi) ?? 0; cnt.set(bi, k + 1); return [bi * bw + bw / 2, k] as const; });
  const tail = Math.round((SRC.portfolios.better / 100) * n); return { pos, cut: n - tail, vals }; })();
export const P300: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [n3, pf, md, mdL, sl, p9, t0, tL, bt] = b; const X = (v: number) => 200 + v * 30.4; const base = 760; const r = 9, dy = 20.5;
  const n = Math.round(count(t, 0.05, Math.max(0.3, n3 - 0.05), SRC.portfolios.n)); const mv = count(t, md + 0.5, Math.max(0.3, mdL - md - 0.5), SRC.portfolios.median);
  const tv = count(t, t0, Math.max(0.3, tL - t0), SRC.portfolios.better); const T = rp(t, t0, 0.5); const M = rp(t, md, 0.5), S = rp(t, sl, 0.5);
  const lineMX = X(SRC.portfolios.median), lineSX = X(PF.pos[PF.cut][0] - 0.4);
  return <Svg>
    <line x1={190} x2={1730} y1={base + 6} y2={base + 6} stroke={W(0.4)} strokeWidth={1.4} />
    {[0, 10, 20, 30, 40, 50].map((g) => <g key={g}><line x1={X(g)} x2={X(g)} y1={base + 6} y2={base + 16} stroke={W(0.5)} /><Lb x={X(g)} y={base + 50} s={`${g}%`} size={26} o={0.7} /></g>)}
    <Lb x={1730} y={base + 92} s="per year" size={26} a="end" o={0.6} />
    {PF.pos.slice(0, n).map(([v, k], i) => { const tl = i >= PF.cut && T > 0; return <circle key={i} cx={X(v)} cy={base - r - k * dy} r={r} fill={tl ? NEG : W(0.62)} fillOpacity={tl ? 0.6 + 0.4 * T : 0.75} />; })}
    <g opacity={1 - rp(t, md - 0.3, 0.4)}><Big x={960} y={300} s={fm(n)} size={130} /><Lb x={960} y={360} s="random portfolios" size={32} c="#fff" o={rp(t, pf, 0.4)} /></g>
    {M > 0 && <g opacity={M}><line x1={lineMX} x2={lineMX} y1={base + 14} y2={lerp(base, 450, M)} stroke={GOLD} strokeWidth={2.6} />
      <Big x={lineMX - 16} y={430} s={`${mv.toFixed(1)}%`} size={96} c={GOLD} a="end" /><Lb x={lineMX - 20} y={330} s="median" size={30} c={GOLD} a="end" /></g>}
    {S > 0 && <g opacity={S}><line x1={lineSX} x2={lineSX} y1={base + 14} y2={lerp(base, 450, S)} stroke={POS} strokeWidth={2.6} />
      <Big x={lineSX + 16} y={430} s={`${SRC.portfolios.strat}%`} size={96} c={POS} a="start" /><Lb x={lineSX + 20} y={330} s="breakout" size={30} c={POS} a="start" /></g>}
    {rp(t, p9, 0.4) > 0 && <g opacity={rp(t, p9, 0.4)}><path d={`M${lineMX},478 L${lineMX},468 L${lineSX},468 L${lineSX},478`} fill="none" stroke="#fff" strokeWidth={2} />
      <Pill x={(lineMX + lineSX) / 2} y={420} s="+9 pts" size={30} /></g>}
    {T > 0 && <g opacity={T}><Pill x={1560} y={560} s={`${tv.toFixed(1)}%`} bg={NEG} size={44} /><Lb x={1560} y={620} s="did better" size={28} c={NEG} /></g>}
    {bt > 0 && t >= bt && <Pulse x={X(36)} y={base - 40} t={t} at={bt} c={NEG} r={30} />}
  </Svg>;
};

// ───────── raffle · "proof" struck → a drum of 10 tickets spinning, one lit gold on "raffle".  b = [proof, raffle]
export const Raffle06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pr, rf] = b; const R = rp(t, rf, 0.4); const cx = 960, cy = 470; const st = rp(t, pr + 0.2, 0.3);
  return <Svg>
    <g opacity={1 - R * 0.7}><Pill x={960} y={180} s="proof" size={40} /><line x1={880} x2={lerp(880, 1040, st)} y1={176} y2={176} stroke={NEG} strokeWidth={5} strokeLinecap="round" opacity={st > 0 ? 1 : 0} /></g>
    <TickRing x={cx} y={cy} r={260} t={t} n={60} major={6} o={0.4} spin={20} />
    {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + t * 1.4 * (1 - 0.8 * R); const x = cx + Math.cos(a) * 200, y = cy + Math.sin(a) * 200; const lit = i === 3 && R > 0;
      return <g key={i} transform={`translate(${x},${y}) rotate(${(a * 180) / Math.PI + 90})`}><rect x={-26} y={-16} width={52} height={32} rx={6} fill={lit ? GOLD : "rgba(4,9,13,0.6)"} fillOpacity={lit ? 0.9 : 1} stroke={lit ? GOLD : W(0.7)} strokeWidth={1.8} />
        <circle cx={-26} cy={0} r={6} fill="#04090D" /><circle cx={26} cy={0} r={6} fill="#04090D" /></g>; })}
    <Pill x={cx} y={cy + 10} s="raffle" bg={GOLD} size={40} o={R} />
  </Svg>;
};

// ───────── btc / b48 · Bitcoin: twins matched it in only 4.8 % of runs (12 of 250 dots, mint) + "< 5 %" threshold → "passes".
// b = [logo, dots, line, 4.8, runs]
export const Btc06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [, ds, ln, fl, rn] = b;
  return <Svg>
    <Hist06 x={360} y={760} w={1200} h={380} t={t} pct={SRC.btcTwins} dots={250} bins={34} tc={POS} e={rp(t, ds, 1.0, EIO)} line={ln} fill={fl} thr={fl} pill={44} />
    {t >= ds && t < ds + 1.4 && <Pulse x={960} y={700} t={t} at={ds} c={POS} r={40} />}
    <Pill x={1460} y={260} s="passes" bg={POS} size={34} o={rp(t, rn, 0.4)} />
  </Svg>;
};

// ───────── but / half · 11 markets, each with a 5 % coral sliver (18°); on "half" the slivers fly into one disc: 11 × 5 % = 0.55.
// b = [eleven, luck, half]
export const Eleven06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [el, lk, hf] = b; const F = rp(t, hf, 1.0, EIO); const sl = rp(t, lk, 0.5); const dx = 120, x0 = 960 - 5 * dx, y0 = 340; const BX = 960, BY = 660, BR = 110;
  const wedge = (cx: number, cy: number, r: number, a0: number, a1: number) => { const p = (a: number) => `${(cx + Math.sin((a * Math.PI) / 180) * r).toFixed(1)},${(cy - Math.cos((a * Math.PI) / 180) * r).toFixed(1)}`; return `M${cx.toFixed(1)},${cy.toFixed(1)} L${p(a0)} A${r},${r} 0 0 1 ${p(a1)} Z`; };
  const nE = Math.round(count(t, el - 0.2, 0.5, SRC.markets));
  return <Svg>
    <Big x={960} y={190} s={`${nE}`} size={110} o={rp(t, el - 0.3, 0.3)} />
    <Lb x={960} y={236} s="markets" size={30} c="#fff" o={rp(t, el, 0.4)} />
    {Array.from({ length: SRC.markets }, (_, i) => { const x = x0 + i * dx; const a = rp(t, el - 0.2 + i * 0.05, 0.3);
      const wx = lerp(x, BX, F), wy = lerp(y0, BY, F), wr = lerp(42, BR, F), wa = lerp(0, i * 18, F);
      return <g key={i} opacity={a}><circle cx={x} cy={y0} r={42} fill="rgba(4,9,13,0.5)" stroke={W(0.6)} strokeWidth={1.6} />
        {sl > 0 && <path d={wedge(wx, wy, wr, wa, wa + 18 * sl)} fill={NEG} fillOpacity={0.85} />}</g>; })}
    <Lb x={x0 + 10 * dx + 70} y={y0 + 10} s="5% each" size={28} c={NEG} a="start" o={sl * (1 - F)} />
    {F > 0 && <g opacity={F}><circle cx={BX} cy={BY} r={BR} fill="none" stroke={W(0.7)} strokeWidth={2} /><TickRing x={BX} y={BY} r={BR + 24} t={t} n={20} major={1} c={NEG} o={0.6} spin={0} />
      <Big x={BX - BR - 50} y={BY + 30} s={`${SRC.markets} × 5%`} size={76} a="end" c="#fff" />
      <Big x={BX + BR + 50} y={BY + 30} s={`= ${SRC.luckMarkets}`} size={90} a="start" c={NEG} /></g>}
  </Svg>;
};

// ───────── interest · Bitcoin: "interesting" / "not proven" (logo drawn by the act, outside the svg).  b = [interesting, not]
export const Interest06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <Svg>
  <TickRing x={960} y={380} r={170} t={t} n={96} major={8} c={GOLD} o={0.5} spin={3} e={rp(t, 0, 0.8)} />
  <Pill x={760} y={660} s="interesting" bg={GOLD} size={36} o={rp(t, b[0], 0.4)} />
  <Pill x={1180} y={660} s="not proven" bg={NEG} size={36} o={rp(t, b[1], 0.4)} />
</Svg>;

// ───────── where · the "?" with a faint gold drift field rising behind it on "money" (first hint of the engine).  b = [money]
export const Where06: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Svg><Drift t={t} e={rp(t, b[0], 1.2, EIO)} o={0.35 * rp(t, b[0], 0.6)} /></Svg>
  <QMark t={t} />
</>;
