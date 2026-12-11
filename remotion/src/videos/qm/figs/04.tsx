// QM v1 · 04_data — the data set. 19,563,017 daily bars (polar bar ring + Nasdaq), May 2018 → Oct 2026 timeline, the dead stocks that fall off
// the lattice and get caught back, 17,816 histories (sunflower) + 1,817 stitches, ticker S = Sprint | SentinelOne (time travel), 0.2% slippage bites.
// Also exports small helpers used by figs/05–07 (Monogram, Check, PfAxis).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, Strike, PHYL, shake } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD } from "../motifs";
import { SRC } from "../data";

// ── shared helpers (figs 05–07) ───────────────────────────────────────────────
/** Mint check badge. */
export const Check = (p: { x: number; y: number; e: number; r?: number; c?: string }) => p.e <= 0 ? null :
  <g transform={`translate(${p.x},${p.y}) scale(${0.6 + 0.4 * p.e})`} opacity={p.e}><circle r={p.r ?? 26} fill={p.c ?? POS} /><path d={`M${-(p.r ?? 26) * 0.42},0 L${-(p.r ?? 26) * 0.1},${(p.r ?? 26) * 0.34} L${(p.r ?? 26) * 0.48},${-(p.r ?? 26) * 0.32}`} fill="none" stroke="#0A0A0A" strokeWidth={(p.r ?? 26) * 0.18} strokeLinecap="round" strokeLinejoin="round" /></g>;
/** Respectful monogram ring for Qullamaggie: thin tick ring + "QM" initials + 3 orbit nodes (the 3 setups) + name pill. No photo. */
export const Monogram: React.FC<{ x: number; y: number; r?: number; t: number; e?: number; pill?: boolean; nodes?: number }> = ({ x, y, r = 200, t, e = 1, pill = true, nodes = 3 }) => <g opacity={c01(e * 1.4)}>
  <TickRing x={x} y={y} r={r} t={t} n={72} major={6} e={e} spin={3} o={0.7} />
  <circle cx={x} cy={y} r={r * 0.78} fill="rgba(4,9,13,0.45)" stroke={W(0.18)} strokeDasharray="2 7" />
  <text x={x} y={y + r * 0.2} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={r * 0.56} letterSpacing="0.02em" opacity={c01(e * 2 - 0.4)}>QM</text>
  {Array.from({ length: nodes }, (_, k) => { const a = t * 0.5 + (k / nodes) * Math.PI * 2; return <circle key={k} cx={x + Math.cos(a) * r * 1.22} cy={y + Math.sin(a) * r * 1.22} r={7} fill={GOLD} opacity={c01(e * 2 - 1)} />; })}
  {nodes > 0 && <circle cx={x} cy={y} r={r * 1.22} fill="none" stroke={GOLD} strokeOpacity={0.18 * e} strokeDasharray="1 8" />}
  {pill && <Pill x={x} y={y + r * 1.22 + 56} s={SRC.subject.screen} size={28} o={c01(e * 2 - 1)} />}
</g>;

// ── data · the polar bar ring: 360 daily-range hairlines fill while the counter climbs to 19,563,017 (lands on "million"); Nasdaq logo is a sibling.
const RANGE = (() => { const R = rng(19); return Array.from({ length: 360 }, (_, i) => 14 + Math.pow(R(), 2.2) * 62 + 10 * Math.sin(i / 9)); })();
export const BarsRing: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const [b0, land, daily] = b; const cx = 960, cy = 470, r = 330; const v = count(t, b0, land - b0, SRC.data.bars); const k = Math.round(360 * c01(v / SRC.data.bars));
  return <Svg>
    <Rings x={cx} y={cy} t={t} at={0} c={C.peach} R={520} n={3} />
    <TickRing x={cx} y={cy} r={r - 18} t={t} n={120} major={10} e={rp(t, 0, 0.9)} o={0.6} />
    <g transform={`translate(${cx},${cy}) rotate(${-90 + t * 2})`}>
      {RANGE.slice(0, k).map((L, i) => { const a = (i / 360) * Math.PI * 2; const g = i % 9 === 0; return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + L)} y2={Math.sin(a) * (r + L)} stroke={g ? GOLD : "#fff"} strokeOpacity={g ? 0.9 : 0.55} strokeWidth={1.4} />; })}
    </g>
    {t > land && <Rings x={cx} y={cy} t={t} at={land} c={GOLD} R={300} n={2} />}
    <Big x={cx} y={cy + 30} s={fmtN(v)} size={104} o={rp(t, b0 - 0.1, 0.3)} />
    <Lb x={cx} y={cy + 92} s="daily bars" size={30} c={GOLD} o={rp(t, daily, 0.4)} />
  </Svg>;
};

// ── since · timeline May 2018 → Oct 2026; daily hairlines run along it.  b = [may, october]
const TX0 = 220, TX1 = 1700, TY = 540; const yrX = (y: number) => lerp(TX0, TX1, (y - 2018) / 9);
const HAIR = (() => { const R = rng(7); return Array.from({ length: 300 }, () => 8 + Math.pow(R(), 2) * 70); })();
export const Timeline: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const xs = yrX(2018 + 4 / 12), xe = yrX(2026 + 9 / 12); const e = rp(t, b[0], b[1] - b[0] + 0.9, EIO); const head = lerp(xs, xe, e);
  return <Svg>
    <line x1={TX0} x2={TX1} y1={TY} y2={TY} stroke={W(0.3)} strokeWidth={1.4} />
    {Array.from({ length: 10 }, (_, k) => { const x = yrX(2018 + k); return <g key={k} opacity={rp(t, 0.05 * k, 0.4)}><line x1={x} x2={x} y1={TY - 10} y2={TY + 10} stroke={W(0.55)} strokeWidth={1.4} />{k < 9 && <Lb x={x + (yrX(2019) - yrX(2018)) / 2} y={TY + 56} s={`${2018 + k}`} size={26} o={0.75} />}</g>; })}
    {HAIR.map((L, i) => { const x = lerp(xs, xe, i / (HAIR.length - 1)); return x <= head ? <line key={i} x1={x} x2={x} y1={TY - 18 - L} y2={TY - 18} stroke={i % 25 === 0 ? GOLD : "#fff"} strokeOpacity={0.5} strokeWidth={1.4} /> : null; })}
    <Glow d={`M${xs},${TY} L${head},${TY}`} c={GOLD} sw={3} e={1} o={c01(e * 8)} />
    <circle cx={head} cy={TY} r={9} fill={GOLD} opacity={c01(e * 8)} />
    <g opacity={rp(t, b[0], 0.4)}><line x1={xs} x2={xs} y1={TY} y2={TY - 180} stroke={W(0.4)} strokeDasharray="3 6" /><Pill x={xs} y={TY - 214} s={SRC.data.from} size={34} /></g>
    <g opacity={rp(t, b[1], 0.4)}><line x1={xe} x2={xe} y1={TY} y2={TY - 180} stroke={W(0.4)} strokeDasharray="3 6" /><Pill x={xe} y={TY - 214} s={SRC.data.to} size={34} /></g>
    {e >= 1 && <Rings x={xe} y={TY} t={t} at={b[1] + 0.9} c={GOLD} R={160} n={2} />}
  </Svg>;
};

// ── dead / forget · a lattice of stocks; bankrupt then delisted dots fall off (coral), a gold net appears, they get caught back.  b = [bankrupt, delisted, backtest, forget]
const LC = 26, LR = 10, LX0 = 360, LY0 = 220, LS = 46;
const FALL = (() => { const R = rng(42); return Array.from({ length: LC * LR }, () => { const u = R(); return u < 0.1 ? 1 : u < 0.18 ? 2 : 0; }); })();
const REST = (() => { const R = rng(9); return FALL.map(() => 760 + R() * 70); })();
export const Graveyard: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const net = rp(t, b[2], 0.8, EIO); const back = rp(t, b[3], 1.0, EZ);
  return <Svg>
    {FALL.map((g, i) => { const cx = LX0 + (i % LC) * LS, cy = LY0 + Math.floor(i / LC) * LS; const app = rp(t, 0.02 * (i % LC), 0.4);
      if (!g) return <circle key={i} cx={cx} cy={cy} r={5} fill="#fff" opacity={0.55 * app} />;
      const f = rp(t, b[g - 1] + (i % 7) * 0.06, 0.9, EIO); const sway = Math.sin(i * 1.7) * 40 * f; const y = lerp(lerp(cy, REST[i], f), cy, back); const x = cx + sway * (1 - back);
      const col = f > 0.05 ? NEG : "#fff";
      return <g key={i} opacity={app}>
        {f > 0.05 && back < 1 && <line x1={cx} y1={cy} x2={x} y2={y} stroke={NEG} strokeOpacity={0.18} strokeDasharray="2 5" />}
        <circle cx={cx} cy={cy} r={8} fill="none" stroke={W(0.25)} strokeDasharray="2 3" opacity={f > 0.05 ? 1 - back : 0} />
        <circle cx={x} cy={y} r={f > 0.05 ? 7 : 5} fill={col} opacity={f > 0.05 ? 0.95 : 0.55} />
        {back > 0 && <circle cx={x} cy={y} r={14} fill="none" stroke={NEG} strokeWidth={1.6} opacity={back} />}
      </g>; })}
    <g opacity={rp(t, b[0], 0.4) * (1 - back)}><Pill x={640} y={860} s="bankrupt" bg={NEG} size={28} /></g>
    <g opacity={rp(t, b[1], 0.4) * (1 - back)}><Pill x={1280} y={860} s="delisted" bg={NEG} size={28} /></g>
    {net > 0 && <g opacity={1 - 0.6 * back}>
      {dr(`M260,700 Q960,${700 + 220 * (1 - back)} 1660,700`, net, GOLD, 2.2)}
      {Array.from({ length: 13 }, (_, k) => { const u = k / 12; const x = lerp(260, 1660, u); const y = 700 + 220 * (1 - back) * 4 * u * (1 - u) * 0.5; return <line key={k} x1={x} x2={x} y1={700} y2={y} stroke={GOLD} strokeOpacity={0.35 * net} strokeWidth={1.2} />; })}
    </g>}
    {back > 0 && <Rings x={960} y={450} t={t} at={b[3]} c={NEG} R={500} n={3} />}
    <g opacity={back}><Pill x={960} y={800} s="kept in" bg={POS} size={32} /></g>
  </Svg>;
};

// ── clean / n / splits · 17,816 stock histories as a golden-angle sunflower (lands on "sixteen"), then 1,817 gold stitches (lands on "seventeen").
//    b = [n start, n land, histories, splits start, splits land, "splits", "ownership", "fixed"]
const SUN = PHYL(1100, 24, 9.4); const SJ = (() => { const R = rng(3); return SUN.map(() => [(R() - 0.5) * 60, (R() - 0.5) * 60, R()] as const); })();
export const Histories: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [n0, nL, hist, s0, sL, sw, own, fixed] = b; const cx = 660, cy = 470; const tidy = rp(t, 0, 1.2, EIO);
  const v = count(t, n0, nL - n0, SRC.data.stocks); const shown = Math.round(SUN.length * c01(0.35 + 0.65 * v / SRC.data.stocks));
  const sv = count(t, s0, sL - s0, SRC.data.splitsFixed); const nSt = Math.round(110 * c01(sv / SRC.data.splitsFixed)); const fx = rp(t, fixed, 0.5);
  const sweep = lerp(cx - 400, cx + 400, tidy);
  return <Svg>
    <g transform={`translate(${cx},${cy})`}>
      {SUN.slice(0, shown).map(([x, y], i) => { const j = cx + x < sweep ? 0 : 1; return <circle key={i} cx={x + SJ[i][0] * j} cy={y + SJ[i][1] * j} r={2.4 + SJ[i][2] * 1.6} fill={SJ[i][2] < 0.15 ? GOLD : "#fff"} opacity={0.3 + 0.5 * SJ[i][2]} />; })}
      {SUN.slice(0, nSt * 10).filter((_, i) => i % 10 === 3).map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) rotate(${i * 37})`} opacity={0.95}>
        <line x1={-7} x2={7} y1={-7} y2={7} stroke={fx > 0 ? POS : GOLD} strokeWidth={2} /><line x1={-7} x2={7} y1={7} y2={-7} stroke={fx > 0 ? POS : GOLD} strokeWidth={2} /></g>)}
    </g>
    {tidy < 1 && <line x1={sweep} x2={sweep} y1={120} y2={820} stroke={POS} strokeOpacity={0.5 * (1 - tidy)} strokeWidth={2} />}
    <TickRing x={cx} y={cy} r={350} t={t} n={96} major={8} e={rp(t, 0.1, 1)} o={0.45} />
    <Big x={1400} y={420} s={fmtN(v)} size={120} o={rp(t, n0 - 0.1, 0.3)} />
    <Lb x={1400} y={480} s="stock histories" size={30} o={rp(t, hist, 0.4)} />
    <g opacity={rp(t, s0 - 0.1, 0.3)}><Big x={1400} y={660} s={fmtN(sv)} size={100} c={GOLD} /></g>
    <g opacity={rp(t, sw, 0.4) * (1 - rp(t, own, 0.3))}><Lb x={1400} y={716} s="splits" size={30} c={GOLD} /></g>
    <g opacity={rp(t, own, 0.3)}><Lb x={1400} y={716} s="splits · ownership" size={30} c={GOLD} /></g>
    <Pill x={1400} y={790} s="fixed" bg={POS} size={30} o={fx} />
    <Check x={1590} y={630} e={fx} r={24} />
  </Svg>;
};

// ── s / s1 / miss / sells / tt · one ticker, two companies. Sprint (to 2020) | SentinelOne (from 2021); a merged coral history buys a phone co.
//    and sells a cybersecurity co.; the warp loop = time travel.  b = [S, Sprint, 2020, since, 2021, SentinelOne, miss, buys, phone, sells, cyber, tt, trading, time]
const BY = 520;
export const TickerS: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bS, bSp, b20, bSince, b21, bSe, bMiss, bBuy, bPh, bSell, bCy, bTT, bTr, bTime] = b;
  const sp0 = yrX(2018 + 4 / 12), sp1 = yrX(2020 + 3 / 12), se0 = yrX(2021 + 5 / 12), se1 = yrX(2026 + 9 / 12);
  const eSp = rp(t, bSp - 0.3, b20 - bSp + 0.6, EIO), eSe = rp(t, bSince, bSe - bSince + 0.3, EIO); const miss = rp(t, bMiss, 0.6, EIO);
  const buyX = lerp(sp0, sp1, 0.62), sellX = lerp(se0, se1, 0.3); const tt = rp(t, bTT, 1.1, EIO); const dx = shake(t, bTT, 12);
  const loop = (() => { const pts: [number, number][] = []; for (let i = 0; i <= 120; i++) { const u = i / 120; const x = lerp(buyX, sellX, u) + Math.sin(u * Math.PI * 2) * -110 * Math.sin(u * Math.PI); const y = BY - 40 - Math.sin(u * Math.PI) * 170 - Math.sin(u * Math.PI * 2) * 50 * Math.sin(u * Math.PI); pts.push([x, y]); } return pts; })();
  return <Svg><g transform={`translate(${dx},0)`}>
    <line x1={TX0} x2={TX1} y1={BY + 70} y2={BY + 70} stroke={W(0.25)} strokeWidth={1.2} />
    {Array.from({ length: 9 }, (_, k) => <Lb key={k} x={yrX(2018 + k) + (yrX(2019) - yrX(2018)) / 2} y={BY + 116} s={`${2018 + k}`} size={26} o={0.3} />)}
    {/* the ticker */}
    <g opacity={rp(t, bS, 0.35)}><circle cx={960} cy={190} r={64} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={2.4} /><Big x={960} y={222} s="S" size={92} />
      {dr(`M920,240 Q${(sp0 + sp1) / 2},300 ${(sp0 + sp1) / 2},${BY - 30}`, eSp, W(0.35), 1.4, { strokeDasharray: "3 6" })}
      {dr(`M1000,240 Q${(se0 + se1) / 2},300 ${(se0 + se1) / 2},${BY - 30}`, eSe, W(0.35), 1.4, { strokeDasharray: "3 6" })}</g>
    {t > bS && <Rings x={960} y={190} t={t} at={bS} c={C.peach} R={160} n={2} />}
    {/* Sprint */}
    <Glow d={`M${sp0},${BY} L${sp1},${BY}`} c="#C9B8F0" sw={4} e={eSp} />
    <g opacity={rp(t, bSp, 0.4)}><Pill x={(sp0 + sp1) / 2} y={BY - 56} s="Sprint" size={30} /></g>
    <g opacity={rp(t, b20, 0.4)}><line x1={sp1} x2={sp1} y1={BY - 22} y2={BY + 22} stroke="#C9B8F0" strokeWidth={3} /><Lb x={sp1} y={BY + 60} s="2020" size={30} c="#fff" /></g>
    {/* SentinelOne */}
    <Glow d={`M${se0},${BY} L${se1},${BY}`} c={GOLD} sw={4} e={eSe} />
    <g opacity={rp(t, b21, 0.4)}><line x1={se0} x2={se0} y1={BY - 22} y2={BY + 22} stroke={GOLD} strokeWidth={3} /><Lb x={se0} y={BY + 60} s="2021" size={30} c="#fff" /></g>
    <g opacity={rp(t, bSe, 0.4)}><Pill x={(se0 + se1) / 2} y={BY - 56} s="SentinelOne" size={30} /></g>
    {/* miss it: one merged history bridges the gap */}
    {miss > 0 && dr(`M${sp1},${BY} L${se0},${BY}`, miss, NEG, 3, { strokeDasharray: "6 6" })}
    {miss > 0 && <g opacity={miss}><Lb x={(sp1 + se0) / 2} y={BY - 30} s="?" size={44} c={NEG} /></g>}
    <Strike x0={(sp1 + se0) / 2 - 50} y0={BY + 40} x1={(sp1 + se0) / 2 + 50} y1={BY - 40} e={rp(t, bTr, 0.3)} sw={4} />
    {/* buy the phone company */}
    <g opacity={rp(t, bBuy, 0.3)}><circle cx={buyX} cy={BY} r={14} fill={POS} /><Lb x={buyX} y={BY + 170} s="BUY" size={30} c={POS} w={500} /></g>
    {t > bBuy && <Rings x={buyX} y={BY} t={t} at={bBuy} c={POS} R={120} n={2} />}
    <g opacity={rp(t, bPh, 0.4)} transform={`translate(${buyX},${BY + 240})`}><rect x={-22} y={-38} width={44} height={76} rx={9} fill="none" stroke="#fff" strokeWidth={2.4} /><line x1={-7} x2={7} y1={-28} y2={-28} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /><circle cy={27} r={4} fill="none" stroke="#fff" strokeWidth={1.8} /></g>
    {/* sell the cybersecurity company */}
    <g opacity={rp(t, bSell, 0.3)}><circle cx={sellX} cy={BY} r={14} fill={NEG} /><Lb x={sellX} y={BY + 170} s="SELL" size={30} c={NEG} w={500} /></g>
    {t > bSell && <Rings x={sellX} y={BY} t={t} at={bSell} c={NEG} R={120} n={2} />}
    <g opacity={rp(t, bCy, 0.4)} transform={`translate(${sellX},${BY + 240})`}><path d="M0,-40 L32,-28 L32,2 C32,22 16,34 0,42 C-16,34 -32,22 -32,2 L-32,-28 Z" fill="none" stroke="#fff" strokeWidth={2.4} /><rect x={-10} y={-4} width={20} height={16} rx={2} fill="none" stroke="#fff" strokeWidth={2} /><path d="M-6,-4 V-11 A6,6 0 0 1 6,-11 V-4" fill="none" stroke="#fff" strokeWidth={2} /></g>
    {/* time travel: the warp loop */}
    {tt > 0 && <><Glow d={path(loop)} c={GOLD} sw={2.6} e={tt} />
      <TickRing x={(sp1 + se0) / 2} y={BY - 170} r={56} t={-t * 30} n={24} major={6} c={GOLD} o={0.8 * tt} spin={-40} /></>}
    {t > bTT && <><Rings x={(sp1 + se0) / 2} y={BY - 170} t={t} at={bTT} c={GOLD} R={360} n={4} /><Rays x={(sp1 + se0) / 2} y={BY - 170} t={t} at={bTT} c={GOLD} n={18} r0={90} r1={200} /></>}
    <g opacity={rp(t, bTime, 0.4)}><Pill x={(sp1 + se0) / 2} y={BY - 380} s="time travel" bg={GOLD} size={32} /></g>
  </g></Svg>;
};

// ── cost · 0.2% slippage on every buy and every sell: two coral bites on a buy/sell pair (buy fills higher, sell fills lower).  b = [zero, two, slippage, buy, sell]
const PATH4 = (() => { const R = rng(23); let w = 0; return Array.from({ length: 101 }, (_, i) => { const u = i / 100; w = w * 0.85 + (R() - 0.5) * 0.6; return [lerp(480, 1440, u), 600 - u * 160 + w * 20] as const; }); })();
export const Slip: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b0, land, sl, bb, bs] = b; const v = count(t, b0, land - b0, SRC.data.slippagePct); const e = rp(t, 0, 1.1, EIO);
  const bite = (x: number, y: number, at: number, up: boolean) => { const k = rp(t, at, 0.5, EIO); const dy = (up ? -1 : 1) * 70 * k; const sx = up ? -1 : 1;
    return <g>
      <circle cx={x} cy={y} r={26} fill="none" stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="3 5" />
      {k > 0 && <><line x1={x + 44 * sx} x2={x + 44 * sx} y1={y} y2={y + dy} stroke={NEG} strokeWidth={4} strokeLinecap="round" />
        <path d={`M${x + 34 * sx - 10},${y} h20 M${x + 34 * sx - 10},${y + dy} h20`} stroke={NEG} strokeWidth={2} />
        <circle cx={x} cy={y + dy} r={14} fill={NEG} /><Rings x={x} y={y + dy} t={t} at={at} c={NEG} R={110} n={2} />
        <Lb x={x + 70 * sx} y={y + dy / 2 + 10} s={`−${SRC.data.slippagePct}%`} size={30} c={NEG} a={up ? "end" : "start"} o={k} /></>}
    </g>; };
  const [x0, y0] = PATH4[0], [x1, y1] = PATH4[100];
  return <Svg>
    <Glow d={path(PATH4)} c="#fff" sw={2} e={e} o={0.8} />
    <circle cx={x0} cy={y0} r={10} fill={POS} opacity={rp(t, 0.2, 0.3)} /><circle cx={x1} cy={y1} r={10} fill={GOLD} opacity={rp(t, 0.8, 0.3)} />
    <Lb x={x0} y={y0 + 100} s="buy" size={30} c={POS} o={rp(t, bb - 0.4, 0.3)} /><Lb x={x1} y={y1 + 130} s="sell" size={30} c={GOLD} o={rp(t, bs - 0.4, 0.3)} />
    {bite(x0, y0, bb, true)}{bite(x1, y1, bs, false)}
    <Big x={960} y={300} s={`${v.toFixed(1)}%`} size={140} c={NEG} o={rp(t, b0 - 0.1, 0.3)} />
    <Lb x={960} y={360} s="slippage · per side" size={30} o={rp(t, sl, 0.4)} />
  </Svg>;
};

void EZ; void Strike;
