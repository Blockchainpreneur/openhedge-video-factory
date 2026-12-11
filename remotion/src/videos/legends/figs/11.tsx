// LEGENDS v1 · 11_finale — the answer. "?" → "!" · recap triptych (+1.0 pt eaten by the 2% ring · top 5 8.4% < 11.4% → −0.07 coin · Burry's node goes dashed)
// · callback: the 13F receipt returns — never a trade; what ✓ · why ✕ · when ✕ · Burry's copier 9.9× = a lottery ticket with a filing date (Feb 2021)
// · seals "receipt ≠ recipe" and "rule > reputation" · Promises4 with checks.
// NO INVENTED DATA: 14.7 / 13.7 / +1.0 / 2% / 8.4 / 11.4 / −0.07 / Nov 3, 2025 / $4.63 / $45.94 / 9.9× / Feb 2021 all from SRC. ≠ ✓ ✕ are drawn strokes (Geist lacks ≠).
// No OpenHedge mark and no fund logo next to it in this act (the GameStop logo only in the lottery beat).
import React from "react";
import { LogoAt, PersonBadge } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { PromiseHit } from "../../gpt7/figs/01";
import { Svg, Lb, Big, Pill, Glow, TickRing, Legends25, legendPos, Receipt, Coin, W, rp, lerp, c01, path, EIO, EZ, GOLD, POS, NEG, C, display, pct } from "../motifs";
import { QMark, Promises4 } from "../story";
import { SRC } from "../data";
import { Pop, spr } from "./12";

const BURRY = SRC.names.indexOf("Burry");
const Check = ({ x, y, e, s = 1, c = POS }: { x: number; y: number; e: number; s?: number; c?: string }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={c01(e * 2)}><circle r={30} fill="none" stroke={c} strokeWidth={3} /><path d="M-13,1 L-3,11 L14,-10" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${e} 1`} /></g>;
const Cross = ({ x, y, e, s = 1, c = NEG }: { x: number; y: number; e: number; s?: number; c?: string }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={c01(e * 2)}><circle r={30} fill="none" stroke={c} strokeWidth={3} />
    <line x1={-11} y1={-11} x2={lerp(-11, 11, c01(e * 2))} y2={lerp(-11, 11, c01(e * 2))} stroke={c} strokeWidth={5} strokeLinecap="round" />
    <line x1={11} y1={-11} x2={lerp(11, -11, c01(e * 2 - 1))} y2={lerp(-11, 11, c01(e * 2 - 1))} stroke={c} strokeWidth={5} strokeLinecap="round" opacity={c01(e * 2 - 1) > 0 ? 1 : 0} /></g>;

// ═════════ answer · the "?" (already drawn) turns into "!" right away; the field rings it.
export const Answer11: React.FC<{ t: number }> = ({ t }) => <>
  <Svg><Legends25 t={t} x={960} y={470} R={440} o={0.4} node={16} />
    <Rays x={960} y={440} t={t} at={0.25} c={POS} n={20} r0={180} r1={220} /><Rings x={960} y={440} t={t} at={0.2} c={POS} R={380} n={3} /></Svg>
  <QMark t={t} at={-0.7} bang={0.2} />
</>;

// ═════════ all · fee · best · why · one · stop — recap triptych (active panel bright, others 40 %); dotted links draw panel → panel.
//   b = [beat, one(point), fee(word), eats, best, lost, why(cue), nothing, one(cue), kept, stop(cue), receipts]
export const Recap11: React.FC<{ t: number; T0: number; b: number[] }> = ({ t, T0, b }) => {
  const [bBeat, bOne, bFee, bEats, bBest, bLost, bWhy, bNoth, bOneC, bKept, bStop, bRec] = b;
  const act = t < bBest - 0.3 ? 0 : t < bOneC - 0.3 ? 1 : 2; const op = (i: number) => (i === act ? 1 : 0.4);
  const xs = [360, 960, 1560]; const base = 700, k = 17;
  // panel 1
  const p1 = rp(t, 0, 0.6, EIO); const plus = rp(t, bOne - 0.1, 0.4); const ring = rp(t, bFee - 0.6, 0.6, EIO); const eat = rp(t, bEats - 0.1, 0.7, EIO);
  // panel 2
  const p2 = rp(t, bBest - 0.4, 0.6, EIO); const why = rp(t, bWhy - 0.1, 0.6, EIO);
  // panel 3
  const p3 = rp(t, bOneC - 0.4, 0.6); const gone = rp(t, bStop - 0.1, 0.5);
  const T = t + T0;
  const bar = (x: number, v: number, c: string, l: string, e: number) => { const h = v * k * e; return <g>
    <rect x={x - 34} y={base - h} width={68} height={h} rx={4} fill={c} fillOpacity={0.14} stroke={c} strokeWidth={2} />
    <Lb x={x} y={base - h - 16} s={pct(v)} size={44} c={c} o={c01(e * 3 - 2)} w={400} />
    <Lb x={x} y={base + 40} s={l} size={28} c={W(0.75)} /></g>; };
  return <Svg>
    {/* links */}
    {[0, 1].map((i) => <line key={i} x1={xs[i] + 200} x2={lerp(xs[i] + 200, xs[i + 1] - 200, rp(t, i === 0 ? bBest - 0.4 : bOneC - 0.4, 0.6, EIO))} y1={470} y2={470} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="2 7" />)}
    {/* 1 · copy all: 14.7 vs 13.7 → +1.0 → eaten by the 2% fee ring */}
    <g opacity={op(0) * p1}>
      {bar(xs[0] - 70, SRC.all25, POS, "all 25", rp(t, 0.1, 0.8, EIO))}{bar(xs[0] + 70, SRC.spx, W(0.85), "S&P 500", rp(t, 0.3, 0.8, EIO))}
      {(() => { const rx = xs[0], ry = 250; const px = lerp(xs[0] - 70, rx, eat), py = lerp(base - SRC.all25 * k - 90, ry, eat);
        return <g>
          <g opacity={ring}><circle cx={rx} cy={ry} r={78} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={3} pathLength={1} strokeDasharray={`${ring} 1`} transform={`rotate(-90 ${rx} ${ry})`} />
            <TickRing x={rx} y={ry} r={88} t={t} n={36} major={6} c={GOLD} o={0.7} />
            <text x={rx} y={ry + 22 + (eat > 0.9 ? 0 : 0)} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={62} fontWeight={300}>{`${SRC.fee.mgmt}%`}</text></g>
          <g opacity={plus * (1 - c01((eat - 0.6) / 0.4))} transform={`translate(${px},${py}) scale(${1 - 0.6 * eat}) translate(${-px},${-py})`}><Pill x={px} y={py} s={`+${SRC.plusPts.toFixed(1)} pt`} bg={POS} size={44} /></g>
          <Rings x={rx} y={ry} t={t} at={bEats + 0.6} c={GOLD} R={160} n={2} />
        </g>; })()}
      <Pop x={xs[0]} y={830} t={t} at={0.4}><Pill x={xs[0]} y={830} s="copy them all" size={30} /></Pop>
    </g>
    {/* 2 · copy the best: 8.4 < 11.4 → rank correlation −0.07 = a coin */}
    <g opacity={op(1) * Math.max(p2, 0.6 * rp(t, 0.5, 0.6))}>
      <g opacity={1 - 0.75 * why}>{bar(xs[1] - 70, SRC.top5Copy, NEG, "top 5", rp(t, bBest - 0.2, 0.7, EIO))}{bar(xs[1] + 70, SRC.top5Spx, W(0.85), "S&P 500", rp(t, bLost - 0.4, 0.7, EIO))}</g>
      <Coin t={t} x={xs[1]} y={270} r={70} e={Math.max(why, 0.35 * rp(t, 0.5, 0.6))} land={bNoth + 0.6} />
      <Pop x={xs[1]} y={520} t={t} at={bWhy}><g><Big x={xs[1]} y={560} s={`${SRC.rankCorr < 0 ? "−" : ""}${Math.abs(SRC.rankCorr).toFixed(2)}`} size={120} c={NEG} />
        <Lb x={xs[1]} y={610} s="best → stays best?" size={28} c={W(0.75)} o={rp(t, bNoth - 0.2)} /></g></Pop>
      <Pop x={xs[1]} y={830} t={t} at={0.5}><Pill x={xs[1]} y={830} s="copy the best" size={30} /></Pop>
    </g>
    {/* 3 · the one who kept winning stopped sending receipts */}
    <g opacity={op(2) * Math.max(p3, 0.6 * rp(t, 0.8, 0.6))}>
      {(() => { const x = xs[2], y = 400; const live = 1 - gone; const ph = (t * 0.8) % 1;
        return <g>
          {[0, 1, 2].map((j) => { const u = ((t * 0.9 + j / 3) % 1); const ry = lerp(160, y - 70, u); return t < bStop || u < 0.25 ? <rect key={j} x={x - 18} y={ry - 22} width={36} height={44} rx={3} fill="none" stroke="#fff" strokeOpacity={0.7 * live * Math.sin(u * Math.PI)} strokeWidth={1.6} /> : null; })}
          <circle cx={x} cy={y} r={64} fill="rgba(4,9,13,0.7)" stroke={gone > 0.5 ? W(0.7) : POS} strokeWidth={3} strokeDasharray={gone > 0.5 ? "6 8" : undefined} />
          {live > 0 && <circle cx={x} cy={y} r={70 + ph * 50} fill="none" stroke={POS} strokeOpacity={0.4 * (1 - ph) * live * rp(t, bKept, 0.4)} strokeWidth={2} />}
          <circle cx={x} cy={y} r={14} fill={POS} opacity={live} />
          <Pop x={x} y={y + 120} t={t} at={bOneC}><Pill x={x} y={y + 120} s="Burry" size={34} /></Pop>
          <g opacity={gone}><Lb x={x} y={y + 210} s={`last 13F ${SRC.burryLast13F}`} size={30} c={C.peach} /></g>
          <Cross x={x + 70} y={y - 70} e={rp(t, bRec - 0.3, 0.5)} s={0.9} />
        </g>; })()}
      <Pop x={xs[2]} y={830} t={t} at={0.8}><Pill x={xs[2]} y={830} s="the one who won" size={30} /></Pop>
    </g>
    <g opacity={0.25}><Legends25 t={T} x={960} y={470} R={520} node={12} o={0.5} /></g>
  </Svg>;
};

// ═════════ callback · trade · receipt · what · never · when — the cold open's receipt returns; a trade glyph is struck ("never a trade");
//   the receipt glows; three slots on it: what ✓ · why ✕ · when ✕.  b = [trick, never, trade, receipt, what, why, when]
export const Trick11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTrick, bNever, bTrade, bRec, bWhat, bWhy, bWhen] = b; const side = rp(t, bWhat - 0.8, 0.8, EIO); const rx = lerp(1180, 620, side);
  const tr = rp(t, bNever - 0.6, 0.5) * (1 - side); const strike = rp(t, bTrade - 0.2, 0.4, EIO); const glow = rp(t, bRec - 0.3, 0.5);
  const candles = [[0, 40, -30], [1, -20, 40], [2, 60, -10], [3, 30, 70], [4, 90, 20]];
  const rows = [{ s: "what", at: bWhat, ok: true }, { s: "why", at: bWhy, ok: false }, { s: "when", at: bWhen, ok: false }];
  return <Svg>
    <TickRing x={rx} y={470} r={250} t={t} n={90} major={10} c={W(0.22)} spin={3} e={rp(t, 0, 1.0, EIO)} />
    <Receipt t={t} x={rx} y={460} s={1.05} e={rp(t, 0, 1.0, EIO)} c={glow > 0.5 ? POS : "#fff"} />
    <Pill x={rx} y={720} s="receipt" bg={POS} size={36} o={glow * (1 - side)} />
    <Pill x={rx} y={140} s="the whole trick" size={30} o={rp(t, bTrick - 0.2) * (1 - rp(t, bNever - 0.4, 0.3))} />
    {/* the trade: five candles + an arrow, struck on "trade" */}
    <g opacity={tr}>
      {candles.map(([i, o, cl]) => { const x = 300 + i * 70; const y0 = 520 - o, y1 = 520 - cl; const up = cl > o; return <g key={i}><line x1={x} x2={x} y1={Math.min(y0, y1) - 26} y2={Math.max(y0, y1) + 26} stroke={up ? POS : NEG} strokeWidth={1.5} />
        <rect x={x - 16} y={Math.min(y0, y1)} width={32} height={Math.max(4, Math.abs(y1 - y0))} fill="none" stroke={up ? POS : NEG} strokeWidth={2} /></g>; })}
      <Pill x={440} y={680} s="a trade" size={34} />
      <line x1={250} y1={680} x2={lerp(250, 640, strike)} y2={lerp(680, 360, strike)} stroke={NEG} strokeWidth={7} strokeLinecap="round" />
      <path d={`M640,470 L${rx - 190},470`} fill="none" stroke={W(0.35)} strokeDasharray="3 7" />
    </g>
    {/* what ✓ · why ✕ · when ✕ */}
    {rows.map((r, i) => { const y = 290 + i * 180; const e = rp(t, r.at - 0.25, 0.5, EIO); const ln = rp(t, r.at - 0.4, 0.5, EIO);
      return <g key={r.s} opacity={side * c01(ln * 2)}>
        <path d={`M${rx + 150},${380 + i * 70} C${rx + 260},${380 + i * 70} ${1060},${y} ${1120},${y}`} fill="none" stroke={r.ok ? POS : NEG} strokeOpacity={0.55} strokeWidth={1.6} strokeDasharray="3 6" pathLength={1} />
        <text x={1160} y={y + 20} fill={e > 0.3 ? "#fff" : W(0.5)} fontFamily={display} fontSize={60} fontWeight={300}>{r.s}</text>
        {r.ok ? <Check x={1480} y={y} e={e} s={1.4} /> : <Cross x={1480} y={y} e={e} s={1.4} />}
      </g>; })}
  </Svg>;
};

// ═════════ gme · luckline — GameStop: $4.63 → $45.94 (shape only between the two sourced points), "9.9×" lands on "ten"; nobody said when to sell
//   (an empty dashed clock); "strategy" struck; a lottery-ticket outline closes round 9.9× and a "Feb 2021" filing-date stamp lands.
//   b = [ten, nobody, sell, strategy, lottery, filing]
export const Lottery11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTen, bNobody, bSell, bStrat, bLot, bFile] = b; const g = SRC.gme;
  const ch = rp(t, 0.1, 1.4, EIO); const x0 = 190, x1 = 760, yb = 680, H = 400; const ly = (v: number) => yb - (Math.log(v / g.buy) / Math.log(g.sell / g.buy)) * H;
  const pts = Array.from({ length: 50 }, (_, i) => { const u = i / 49; return [lerp(x0, x1, u), ly(g.buy * Math.pow(g.sell / g.buy, Math.pow(u, 1.6)))] as const; });
  const shown = pts.slice(0, Math.max(2, Math.round(50 * ch)));
  const big = slam(t, bTen - 0.1); const tk = rp(t, bLot - 0.2, 0.9, EIO); const stp = rp(t, bFile, 0.35); const ss = shake(t, bFile + 0.05, 8);
  const TX = 1000, TY = 280, TW = 660, TH = 380; const notch = 26;
  const ticket = `M${TX},${TY} L${TX + TW},${TY} L${TX + TW},${TY + TH / 2 - notch} A${notch},${notch} 0 0 0 ${TX + TW},${TY + TH / 2 + notch} L${TX + TW},${TY + TH} L${TX},${TY + TH} L${TX},${TY + TH / 2 + notch} A${notch},${notch} 0 0 0 ${TX},${TY + TH / 2 - notch} Z`;
  return <><Svg>
    <line x1={x0 - 20} x2={x1 + 30} y1={yb + 20} y2={yb + 20} stroke={W(0.35)} />
    <Glow d={path(shown)} c={POS} sw={2.6} />
    <circle cx={x0} cy={yb} r={9} fill="#fff" /><Lb x={x0 + 8} y={yb + 66} s={`$${g.buy.toFixed(2)}`} size={44} c="#fff" w={400} />
    <g opacity={rp(t, 1.2, 0.4)}><circle cx={x1} cy={ly(g.sell)} r={10} fill={POS} /><Lb x={x1} y={ly(g.sell) - 28} s={`$${g.sell.toFixed(2)}`} size={44} c={POS} a="end" w={400} /></g>
    <Lb x={x0 + 120} y={yb + 120} s={g.buyAt} size={28} c={W(0.6)} />
    {/* nobody told him when to sell: empty dashed clock */}
    <g opacity={rp(t, bNobody - 0.2, 0.5) * (1 - 0.5 * tk)}>
      <circle cx={480} cy={250} r={70} fill="rgba(4,9,13,0.6)" stroke={W(0.6)} strokeWidth={2} strokeDasharray="5 7" />
      <text x={480} y={274} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={68} fontWeight={300}>?</text>
      <Pop x={480} y={370} t={t} at={bSell - 0.2}><Pill x={480} y={370} s="when to sell" size={30} /></Pop>
    </g>
    {/* 9.9× + ticket */}
    <path d={ticket} fill="rgba(4,9,13,0.4)" stroke={GOLD} strokeWidth={2.6} pathLength={1} strokeDasharray={`${tk} 1`} />
    {tk > 0 && <g opacity={tk}><line x1={TX + 150} x2={TX + 150} y1={TY + 20} y2={TY + TH - 20} stroke={GOLD} strokeOpacity={0.5} strokeDasharray="4 8" />
      {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={TX + 75} cy={TY + 70 + i * 60} r={10} fill="none" stroke={GOLD} strokeOpacity={0.6} strokeWidth={1.6} />)}</g>}
    <g transform={`translate(${TX + 405},${TY + 220}) scale(${big || 0.001})`} opacity={big > 0 ? 1 : 0}><Big x={0} y={0} s={`${g.x}×`} size={180} c={POS} /></g>
    <Lb x={TX + 405} y={TY + 300} s="Burry's copier" size={30} c={W(0.8)} o={rp(t, bTen)} />
    <g transform={`translate(${TX + TW - 60 + ss},${TY + TH - 10}) rotate(-10) scale(${lerp(1.5, 1, stp)})`} opacity={stp}>
      <rect x={-160} y={-36} width={320} height={72} rx={10} fill="rgba(4,9,13,0.85)" stroke={C.peach} strokeWidth={3} />
      <Lb x={0} y={13} s={`filed ${g.filedSale}`} size={34} c={C.peach} w={500} /></g>
    {/* strategy ✕ */}
    <g opacity={rp(t, bStrat - 0.3) * (1 - rp(t, bLot - 0.3, 0.4))}><Pill x={TX + TW / 2} y={TY + TH + 90} s="strategy" size={36} />
      <line x1={TX + TW / 2 - 110} x2={lerp(TX + TW / 2 - 110, TX + TW / 2 + 110, rp(t, bStrat, 0.3))} y1={TY + TH + 90} y2={TY + TH + 82} stroke={NEG} strokeWidth={6} strokeLinecap="round" /></g>
    <Pop x={TX + TW / 2} y={TY + TH + 90} t={t} at={bLot}><Pill x={TX + TW / 2} y={TY + TH + 90} s="lottery ticket" bg={GOLD} size={36} /></Pop>
  </Svg><LogoAt slug="gamestop" t={t} at={0.1} x={470} y={130} h={56} /></>;
};

/** Round seal: double ring + ticks, top word, a drawn middle glyph ("ne" = ≠, "gt" = >), bottom word. e = slam progress 0..1. */
const Seal: React.FC<{ x: number; y: number; t: number; e: number; top: string; bot: string; glyph: "ne" | "gt"; c: string; rot?: number; g?: number }> = ({ x, y, t, e, top, bot, glyph, c, rot = -10, g = 1 }) => {
  if (e <= 0) return null; const s = lerp(1.7, 1, e);
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={c01(e * 1.6)}>
    <circle r={185} fill="rgba(4,9,13,0.82)" stroke={c} strokeWidth={4} />
    <circle r={168} fill="none" stroke={c} strokeWidth={1.4} strokeDasharray="3 6" />
    <TickRing x={0} y={0} r={190} t={t} n={72} major={6} c={c} spin={2} o={0.6} />
    <text y={-46} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={52} fontWeight={400}>{top}</text>
    {glyph === "ne" ? <g stroke={c} strokeWidth={6} strokeLinecap="round"><line x1={-34} x2={34} y1={-6} y2={-6} /><line x1={-34} x2={34} y1={16} y2={16} /><line x1={14} y1={-30} x2={lerp(14, -14, g)} y2={lerp(-30, 40, g)} opacity={g > 0 ? 1 : 0} /></g>
      : <path d="M-22,-24 L22,5 L-22,34" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${g} 1`} />}
    <text y={92} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={bot.length > 8 ? 44 : 52} fontWeight={400}>{bot}</text>
  </g>;
};

// ═════════ rule · stamp · stamp2 — the receipt; seal 1 slams on {stamp} "receipt ≠ recipe" (≠ drawn on "recipe"); seal 2 slams on {stamp2} "rule > reputation".
//   b = [rule, stamp, recipe, stamp2, rule(word), reputation]
export const Seal11: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bRule, bSt, bRec, bSt2, bRuleW, bRep] = b; const e1 = rp(t, bSt, 0.3, EIO); const e2 = rp(t, bSt2, 0.3, EIO);
  const sh = shake(t, bSt, 12) + shake(t, bSt2, 12);
  return <Svg><g transform={`translate(${sh},0)`}>
    <Receipt t={t} x={560} y={470} s={1.05} e={rp(t, 0, 0.8, EIO)} o={1 - 0.35 * e2} />
    <Pop x={960} y={130} t={t} at={bRule - 0.2}><Pill x={960} y={130} s="the rule" bg={GOLD} size={36} /></Pop>
    <Rings x={600} y={470} t={t} at={bSt} c={POS} R={300} n={3} />
    <Seal x={600} y={470} t={t} e={e1} top="receipt" bot="recipe" glyph="ne" c={POS} g={rp(t, bRec - 0.3, 0.4, EIO)} />
    <path d="M800,470 C980,380 1140,380 1240,440" fill="none" stroke={W(0.35)} strokeDasharray="3 7" pathLength={1} strokeDashoffset={0} opacity={rp(t, bSt2 - 0.6, 0.5)} />
    <Rings x={1380} y={470} t={t} at={bSt2} c={GOLD} R={300} n={3} />
    <Seal x={1380} y={470} t={t} e={e2} top="rule" bot="reputation" glyph="gt" c={GOLD} rot={8} g={rp(t, bRep - 0.6, 0.5, EIO)} />
    <g opacity={rp(t, bRuleW - 0.2) * (1 - rp(t, bRep - 0.2, 0.3))}><circle cx={1380} cy={424} r={70} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={2} /></g>
  </g></Svg>;
};

// ═════════ prom · p1–p4 — Promises4, focus + hit per promise, check on the key word; one narration pill under each (≤ 4 words).
//   win = [p1, p2, p3, p4] cue offsets; chk = check times; buf = "Buffett" word (p1)
export const Prom11: React.FC<{ t: number; win: number[]; chk: number[]; buf: number }> = ({ t, win, chk, buf }) => {
  const f = t < win[0] ? undefined : t < win[1] ? 0 : t < win[2] ? 1 : t < win[3] ? 2 : 3;
  const pills = ["coin flip", "1 pt − 1 fee", "Burry · stopped", "right now"]; const xs = [330, 750, 1170, 1590];
  return <>
    <Promises4 t={t} on={[0, 0.1, 0.2, 0.3]} check={chk} focus={f} />
    {win.map((w, i) => <PromiseHit key={i} t={t} i={i} at={w} />)}
    <Svg>{pills.map((p, i) => <Pill key={p} x={xs[i]} y={780} s={p} size={30} bg={i === f ? (i === 0 || i === 2 ? C.peach : POS) : "#fff"} o={rp(t, win[i] + 0.3) * (i === f ? 1 : 0.5)} />)}</Svg>
    <PersonBadge slug="warren-buffett" name="Buffett" t={t} at={buf - 0.2} x={330} y={150} r={70} />
  </>;
};
void legendPos; void EZ; void BURRY;
