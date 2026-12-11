// WH v1 · 01_cold — the impossible question. 100 whales on an orbit + $810,000,000 counter (lands on "million") + 6-month clock arcs;
// the public ledger of fills; the whale and its copier; the "insider" ($192M, CoinDesk) on 10/10; the cliff + 44,381 field + "#1";
// the rank flip ("from the bottom"); the plan (find → copy) under the "?".
// Also exports helpers reused by figs/02 and figs/03 (WhaleCopy, MINUS, mM, Ptr).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { LogoAt } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, Strike, slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, WalletField, Cliff, W, rp, lerp, c01, rng, EIO, EZ, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

export const MINUS = "−";
/** "$810M"-style label from a value in millions (abs value; sign handled by caller). d = decimals. */
export const mM = (v: number, d = 0) => `$${Math.abs(v).toFixed(d)}M`;
/** Polar → cartesian. */
export const Ptr = (x: number, y: number, r: number, a: number) => [x + Math.cos(a) * r, y + Math.sin(a) * r] as const;

/** The same whale geometry as `Shadow` (motifs), but the copier DRAWS ON at `bCopy` (Shadow's copier ignores `e`). Labels optional. */
const SF = (u: number) => Math.sin(u * 9.5) * 0.18 + Math.sin(u * 3.1 + 1) * 0.22 - u * 0.1;
export const WhaleCopy: React.FC<{ t: number; bCopy: number; x?: number; y?: number; w?: number; h?: number; lag?: number; labels?: boolean; o?: number; dW?: number }> =
  ({ t, bCopy, x = 960, y = 470, w = 1200, h = 420, lag = 0.03, labels = true, o = 1, dW = 0 }) => {
  const N = 120; const wh = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-w / 2, w / 2, u), -SF(u) * h] as const; });
  const cp = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-w / 2, w / 2, u), -SF(Math.max(0, u - lag)) * h + 26] as const; });
  const eW = rp(t, dW, 1.1, EIO), eC = rp(t, bCopy, 1.0, EIO);
  const tipW = wh[Math.round(N * eW)], tipC = cp[Math.round(N * eC)];
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <line x1={-w / 2 - 20} x2={w / 2 + 20} y1={h * 0.55} y2={h * 0.55} stroke={W(0.25)} strokeDasharray="2 8" />
    <Glow d={path(wh)} c={W(0.85)} sw={2.4} e={eW} />
    {eC > 0 && <Glow d={path(cp)} c={POS} sw={2.2} e={eC} />}
    {eW > 0 && <circle cx={tipW[0]} cy={tipW[1]} r={7} fill="#fff" />}
    {eC > 0 && <circle cx={tipC[0]} cy={tipC[1]} r={6} fill={POS} />}
    {labels && <g opacity={rp(t, dW + 0.6, 0.4)}><Lb x={w / 2 + 30} y={wh[N][1] - 10} s="whale" size={30} c="#fff" a="start" /></g>}
    {labels && <g opacity={rp(t, bCopy + 0.6, 0.4)}><Lb x={w / 2 + 30} y={cp[N][1] + 40} s="copier" size={30} c={POS} a="start" /></g>}
  </g>;
};

// ── q1 · 100 mint nodes on an orbit ("100" lands on "hundred"), gold wave on "best", Hyperliquid logo, $810,000,000 counter landing on "million",
// 6 clock arcs light on "six" + "6 months" pill.
export const Orbit100: React.FC<{ t: number; bBest: number; bHL: number; bCnt: number; bLand: number; bSix: number }> = ({ t, bBest, bHL, bCnt, bLand, bSix }) => {
  const cx = 960, cy = 470; const n100 = Math.round(count(t, 0, 0.5, 100)); const cnt = t >= bCnt; const v = count(t, bCnt, bLand - bCnt, SRC.top100.h1M * 1e6);
  const spoke = rp(t, bCnt, 0.9, EIO); const six = (k: number) => rp(t, bSix + k * 0.12, 0.3);
  const nodes = Array.from({ length: 100 }, (_, i) => { const a = (i / 100) * Math.PI * 2 + t * 0.09 - Math.PI / 2; return [cx + Math.cos(a) * 760, cy + Math.sin(a) * 365] as const; });
  return <>
    <Svg>
      <Rays x={cx} y={cy} t={t} at={0} c={POS} n={32} r0={330} r1={240} />
      <Rings x={cx} y={cy} t={t} at={0} c={C.peach} R={560} n={3} />
      <ellipse cx={cx} cy={cy} rx={760} ry={365} fill="none" stroke={W(0.12)} strokeDasharray="1 9" />
      <TickRing x={cx} y={cy} r={290} t={t} e={rp(t, 0, 0.8)} n={120} major={10} o={0.6} />
      {spoke > 0 && nodes.map(([x, y], i) => <line key={`s${i}`} x1={x} y1={y} x2={lerp(x, cx + (x - cx) * 0.4, spoke)} y2={lerp(y, cy + (y - cy) * 0.4, spoke)} stroke={POS} strokeOpacity={0.12} strokeWidth={1} />)}
      {nodes.map(([x, y], i) => { const e = rp(t, i * 0.005, 0.3); const g = t >= bBest && (t - bBest) * 70 - i > 0 && (t - bBest) * 70 - i < 14;
        return e > 0 && <g key={i} opacity={e}><circle cx={x} cy={y} r={13} fill={g ? GOLD : POS} opacity={0.14} /><circle cx={x} cy={y} r={g ? 7 : 5} fill={g ? GOLD : POS} /></g>; })}
      {[0, 1, 2, 3, 4, 5].map((k) => { const a0 = -Math.PI / 2 + (k / 6) * Math.PI * 2 + 0.05, a1 = a0 + (Math.PI * 2) / 6 - 0.1; const [x0, y0] = Ptr(cx, cy, 340, a0), [x1, y1] = Ptr(cx, cy, 340, a1);
        return six(k) > 0 && <Glow key={k} d={`M${x0},${y0} A340,340 0 0 1 ${x1},${y1}`} c={POS} sw={3} e={six(k)} />; })}
      {!cnt && <><Big x={cx} y={cy + 55} s={String(n100)} size={160} /><g opacity={rp(t, bBest, 0.4)}><Lb x={cx} y={cy + 125} s="best traders" size={32} c={GOLD} /></g></>}
      {cnt && <g transform={`translate(${cx},${cy + 30}) scale(${t >= bLand ? slam(t, bLand) * 0.12 + 0.88 : 1})`}><Big x={0} y={0} s={`$${fmtN(v)}`} size={104} c={t >= bLand ? POS : "#fff"} /></g>}
      {t >= bLand && <><Rings x={cx} y={cy} t={t} at={bLand} c={POS} R={420} n={3} /><g opacity={rp(t, bLand, 0.4)}><Lb x={cx} y={cy + 100} s="top 100 · combined" size={30} c={W(0.8)} /></g></>}
      <g opacity={six(0)}><Pill x={cx} y={cy + 175} s="6 months" size={32} /></g>
    </Svg>
    <LogoAt slug="hyperliquid" t={t} at={bHL} x={cx} y={cy - 120} h={56} />
  </>;
};

// ── q2 · "Every trade, public": a dotted ledger of fills (mint buys / coral sells) floods in; on "public" a scan line sweeps and lights every fill.
const LED = (() => { const R = rng(31); const o: { x: number; y: number; at: number; s: boolean; L: number }[] = [];
  for (let r = 0; r < 12; r++) for (let c = 0; c < 28; c++) o.push({ x: 300 + c * 48.9, y: 220 + r * 45, at: 0.05 + R() * 0.9, s: R() < 0.45, L: 6 + R() * 16 }); return o; })();
export const Ledger: React.FC<{ t: number; bTrade: number; bPub: number }> = ({ t, bTrade, bPub }) => {
  const sx = lerp(260, 1680, rp(t, bPub, 0.6, EIO)); const pub = t >= bPub;
  return <Svg>
    {[0, 12].map((r) => <line key={r} x1={280} x2={1640} y1={198 + r * 45} y2={198 + r * 45} stroke={W(0.2)} />)}
    {LED.map((d, i) => { const e = rp(t, d.at, 0.2); const lit = pub && d.x < sx; const c = d.s ? NEG : POS;
      return e > 0 && <g key={i} opacity={e}>
        <circle cx={d.x} cy={d.y} r={lit ? 5 : 3.5} fill={c} opacity={lit ? 1 : 0.6} />
        <line x1={d.x + 8} x2={d.x + 8 + d.L} y1={d.y} y2={d.y} stroke={c} strokeOpacity={0.5} strokeWidth={1.4} />
        {lit && <circle cx={d.x} cy={d.y} r={11} fill="none" stroke={W(0.35)} strokeWidth={1} />}
      </g>; })}
    {pub && sx < 1670 && <><line x1={sx} x2={sx} y1={180} y2={760} stroke="#fff" strokeWidth={2} /><line x1={sx} x2={sx} y1={180} y2={760} stroke="#fff" strokeOpacity={0.15} strokeWidth={14} /></>}
    <g opacity={rp(t, bTrade, 0.3)}><Lb x={960} y={150} s="every trade" size={34} c={W(0.85)} /></g>
    <g opacity={rp(t, bPub, 0.3)}><Pill x={960} y={830} s="public · on-chain" size={34} /></g>
    {pub && <Rings x={960} y={480} t={t} at={bPub} c={W(0.7)} R={600} n={2} />}
  </Svg>;
};

// ── q3 · "So I simulated copying them": the whale draws, a simulation lattice on "simulated", the copier draws on "copying".
export const Copy01: React.FC<{ t: number; bSim: number; bCopy: number }> = ({ t, bSim, bCopy }) => {
  const g = rp(t, bSim, 0.4);
  return <Svg>
    <g opacity={g * 0.5}>{Array.from({ length: 13 }, (_, i) => <line key={`v${i}`} x1={360 + i * 100} x2={360 + i * 100} y1={230} y2={730} stroke={W(0.12)} strokeDasharray="2 8" />)}
      {Array.from({ length: 6 }, (_, i) => <line key={`h${i}`} x1={360} x2={1560} y1={230 + i * 100} y2={230 + i * 100} stroke={W(0.12)} strokeDasharray="2 8" />)}</g>
    <WhaleCopy t={t} bCopy={bCopy} y={460} />
    <g opacity={g}><Pill x={960} y={150} s="simulation" size={32} /></g>
    {t >= bCopy && <Rings x={360} y={500} t={t} at={bCopy} c={POS} R={160} n={2} />}
  </Svg>;
};

// ── q4 · "the so-called insider who made $192M on one crash?": 10/10 date ring (2025), the insider dot + pill, $192M counter landing on "million",
// CoinDesk pill, and a coral crash line with its mint mirror (the shorts) on "crash".
export const Insider01: React.FC<{ t: number; bIns: number; bCnt: number; bLand: number; bCrash: number }> = ({ t, bIns, bCnt, bLand, bCrash }) => {
  const dx = 470, dy = 400; const ins = rp(t, bIns, 0.4); const v = count(t, bCnt, bLand - bCnt, SRC.coindeskM); const cr = rp(t, bCrash, 0.7, EIO);
  const crash = Array.from({ length: 61 }, (_, i) => { const u = i / 60; return [lerp(200, 1720, u), 760 - (u < 0.7 ? Math.sin(u * 22) * 10 + u * 40 : 28 - Math.pow((u - 0.7) / 0.3, 0.7) * 260)] as const; });
  const mirror = crash.map(([x, y]) => [x, 2 * 760 - y - 10] as const);
  return <Svg>
    <TickRing x={dx} y={dy} r={190} t={t} n={31} major={31} c={W(0.5)} e={rp(t, 0, 0.5)} spin={2} />
    {Array.from({ length: 31 }, (_, i) => { const a = -Math.PI / 2 + (i / 31) * Math.PI * 2; const on = i < 10 && t > 0.15 + i * 0.03; const [x0, y0] = Ptr(dx, dy, 150, a), [x1, y1] = Ptr(dx, dy, i === 9 ? 112 : 136, a);
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={i === 9 ? GOLD : on ? W(0.85) : W(0.25)} strokeWidth={i === 9 ? 4 : 2} strokeLinecap="round" />; })}
    <Big x={dx} y={dy + 30} s="10/10" size={96} />
    <Lb x={dx} y={dy + 85} s="2025" size={30} c={W(0.7)} />
    <g opacity={ins}><circle cx={1280} cy={260} r={11} fill={GOLD} /><circle cx={1280} cy={260} r={24} fill="none" stroke={GOLD} strokeOpacity={0.5} />
      <Pill x={1280} y={190} s="“insider”" size={32} /><Lb x={1280} y={320} s="0xb317…83ae" size={28} c={W(0.75)} /></g>
    {ins > 0 && <Rings x={1280} y={260} t={t} at={bIns} c={GOLD} R={160} n={2} />}
    <g opacity={rp(t, bCnt, 0.3)}><Big x={1280} y={520} s={`$${Math.round(v)}M`} size={150} c={t >= bLand ? POS : "#fff"} /></g>
    <g opacity={rp(t, bLand, 0.3)}><Pill x={1280} y={600} s="CoinDesk" size={30} /></g>
    {cr > 0 && <><Glow d={path(crash)} c={NEG} sw={2.6} e={cr} /><Glow d={path(mirror)} c={POS} sw={2.2} e={cr} o={0.8} /><Lb x={1740} y={740} s="crash" size={28} c={NEG} a="end" /></>}
    {cr > 0 && <Rays x={1300} y={760} t={t} at={bCrash} c={NEG} n={18} r0={30} r1={120} />}
  </Svg>;
};

// ── q5 · CRASH: the cliff falls; "forty-four thousand" → 44,381 wallets field (counter lands on "wallets"); the insider's gold dot leaves the cliff on
// "he's" and lands on top of the field; "#1" on "number", rings on "one".
export const Rank01: React.FC<{ t: number; bField: number; bLand: number; bHe: number; bNum: number; bOne: number }> = ({ t, bField, bLand, bHe, bNum, bOne }) => {
  const fx = 1350, fy = 460; const f = rp(t, bField, 0.6); const v = count(t, bField, bLand - bField, SRC.traded);
  const cx0 = 540 - 350 + 700 * 0.68 + 84, cy0 = 470 + 460 * 0.42; const mv = rp(t, bHe, 0.6, EIO);
  const dX = lerp(cx0, fx, mv), dY = lerp(cy0, fy - 310, mv) - Math.sin(mv * Math.PI) * 120; const num = rp(t, bNum, 0.35);
  return <Svg>
    <Cliff x={540} y={470} w={700} h={460} t={t} e={1} fall={0} seed={5} o={1 - 0.45 * mv} />
    <g opacity={f}><WalletField x={fx} y={fy} r={300} t={t} e={f} share={SRC.lostPct / 100} n={700} /></g>
    <circle cx={fx} cy={fy} r={175} fill="rgba(4,9,13,0.62)" opacity={f} />
    <g opacity={f}><Big x={fx} y={fy + 40} s={fmtN(v)} size={112} c={t >= bLand ? "#fff" : W(0.85)} /><Lb x={fx} y={fy + 95} s="wallets" size={30} c={W(0.7)} /></g>
    <circle cx={dX} cy={dY} r={12} fill={GOLD} /><circle cx={dX} cy={dY} r={26} fill="none" stroke={GOLD} strokeOpacity={0.5} />
    <g opacity={num} transform={`translate(${fx + 75},${fy - 278})`}><Big x={0} y={0} s="#1" size={110} c={GOLD} a="start" /></g>
    {t >= bOne && <Rings x={fx} y={fy - 310} t={t} at={bOne} c={GOLD} R={220} n={3} />}
  </Svg>;
};

// ── q6 · RISER "From the bottom.": the rank axis spins 180° — the "#1" dot travels round the semicircle to the bottom and turns coral.
export const RankFlip: React.FC<{ t: number; bBottom: number }> = ({ t, bBottom }) => {
  const cx = 960, cy = 470, R = 280; const th = rp(t, 0.08, 0.6, EIO) * Math.PI; const px = cx + R * Math.sin(th), py = cy - R * Math.cos(th);
  const col = th > Math.PI * 0.6 ? NEG : GOLD; const land = t > 0.7;
  return <Svg>
    <path d={`M${cx},${cy - R} A${R},${R} 0 0 1 ${cx},${cy + R}`} fill="none" stroke={W(0.25)} strokeDasharray="2 8" strokeWidth={1.5} />
    <g transform={`rotate(${(th * 180) / Math.PI},${cx},${cy})`}>
      <line x1={cx} x2={cx} y1={cy - R} y2={cy + R} stroke={W(0.6)} strokeWidth={1.6} />
      {Array.from({ length: 21 }, (_, i) => <line key={i} x1={cx - (i % 5 ? 8 : 18)} x2={cx + (i % 5 ? 8 : 18)} y1={cy - R + (i * 2 * R) / 20} y2={cy - R + (i * 2 * R) / 20} stroke={W(0.55)} strokeWidth={i % 5 ? 1 : 1.6} />)}
    </g>
    <circle cx={px} cy={py} r={14} fill={col} /><circle cx={px} cy={py} r={30} fill="none" stroke={col} strokeOpacity={0.5} />
    <Big x={px + 50} y={py + 32} s="#1" size={96} c={col} a="start" />
    <Lb x={cx - 40} y={cy - R + 10} s="best" size={28} c={W(0.55)} a="end" /><Lb x={cx - 40} y={cy + R + 10} s="worst" size={28} c={W(0.55)} a="end" />
    {land && <Rings x={cx} y={cy + R} t={t} at={0.7} c={NEG} R={200} n={3} />}
    <g opacity={rp(t, bBottom, 0.25)}><Pill x={cx} y={cy + R + 95} s="from the bottom" size={34} /></g>
  </Svg>;
};

// ── loop · "But first, the plan": find (radar over the field, gold blip) → copy (whale + mint shadow); "?" on "first", the arrow draws on "plan".
export const PlanQ: React.FC<{ t: number; bQ: number; bPlan: number; q?: boolean }> = ({ t, bQ, bPlan, q = true }) => {
  const ax = 620, bx = 1300, y = 500; const sw = t * 2.2; const ar = rp(t, bPlan, 0.5, EIO);
  const mini = (dy: number) => Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [bx - 160 + u * 320, y + dy - SF(u) * 160] as const; });
  return <Svg>
    <TickRing x={ax} y={y} r={170} t={t} n={72} major={6} o={0.55} />
    <WalletField x={ax} y={y} r={150} t={t} n={260} gold={8} spin={0} />
    <path d={`M${ax},${y} L${Ptr(ax, y, 170, sw)[0]},${Ptr(ax, y, 170, sw)[1]}`} stroke={GOLD} strokeWidth={2} />
    <path d={`M${ax},${y} L${Ptr(ax, y, 170, sw)[0]},${Ptr(ax, y, 170, sw)[1]} A170,170 0 0 0 ${Ptr(ax, y, 170, sw - 0.5)[0]},${Ptr(ax, y, 170, sw - 0.5)[1]} Z`} fill={GOLD} fillOpacity={0.08} />
    <circle cx={bx} cy={y} r={190} fill="none" stroke={W(0.25)} strokeDasharray="2 7" />
    {dr(path(mini(0)), 1, "#fff", 2.4)}{dr(path(mini(18)), 1, POS, 2.2)}
    {ar > 0 && <Glow d={`M${ax + 200},${y} L${bx - 215},${y}`} c={C.peach} sw={2.4} e={ar} />}
    {ar >= 1 && <path d={`M${bx - 235},${y - 14} L${bx - 213},${y} L${bx - 235},${y + 14}`} fill="none" stroke={C.peach} strokeWidth={2.4} />}
    <Pill x={ax} y={y + 250} s="find" size={32} /><Pill x={bx} y={y + 250} s="copy" size={32} />
    {q && t >= bQ && <QMark t={t} at={bQ} x={960} y={260} size={210} fs={false} />}
  </Svg>;
};

void display; void Strike; void EZ;
