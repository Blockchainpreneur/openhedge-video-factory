// BOTS v2 · 08_senses — Upgrade 6, new senses (1–3). v1's 136 conditions = price + time; carry (front vs next contract) + Koijen · Moskowitz ·
// Pedersen · Vrugt (≈ 0.8 per asset class, 1.2 diversified) and their recession warning; positioning (CFTC COT since Jan 15 1986, Tue → Fri) and
// Gorton · Hayashi · Rouwenhorst (31 futures, rejected → contested); volatility (implied vs realized gap) and Bollerslev · Zhou (> 15% of quarterly
// returns, 1990–2005, in-sample); point-in-time stamps; the time-traveler joke; order book foreshadow. Study numbers only on cards. No v2 result.
import React from "react";
import { Rings } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Swarm, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { Ladder8, QMark } from "../story";
import { SRC, EXT, SENSES } from "../data";
import { Card, cardW, Cross, Stamp, SenseGlyph, SenseRow, SENSE_COL, ClockRing, WeekStrip, BidAsk, YearAxis, win } from "./07";

const CX = 960;

/** r · Ladder8 step 6. */
export const Ladder08: React.FC<{ t: number }> = ({ t }) => <Ladder8 t={t} step={6} />;

/** blind · 136-tick ring, "136" counts and lands on "thirty-six"; half "price" (mint), half "time" (teal); six EMPTY sense slots on top. */
export const Blind08: React.FC<{ t: number; bCnt: [number, number]; bPrice: number; bTime: number }> = ({ t, bCnt, bPrice, bTime }) => {
  const cx = CX, cy = 560, R = 240; const n = SRC.conds; const v = count(t, bCnt[0], Math.max(0.3, bCnt[1] - bCnt[0]), n); const lit = Math.round(v);
  const half = (s: number) => `M${cx},${cy - R - 26} A${R + 26},${R + 26} 0 0 ${s} ${cx},${cy + R + 26}`;
  return <Svg>
    <SenseRow t={t} cur={-1} />
    <Swarm x={cx} y={cy} r={150} n={400} t={t} o={0.3} e={rp(t, 0, 0.8)} />
    {Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2 + t * 0.02; const on = i < lit; const L = i % 17 === 0 ? 20 : 11;
      const col = !on ? W(0.3) : t >= bTime && i >= n / 2 ? TEAL : t >= bPrice && i < n / 2 ? POS : "#fff";
      return <line key={i} x1={cx + Math.cos(a) * R} y1={cy + Math.sin(a) * R} x2={cx + Math.cos(a) * (R + L)} y2={cy + Math.sin(a) * (R + L)} stroke={col} strokeWidth={on ? 2 : 1} />; })}
    <g transform={`translate(${cx},${cy + 40}) scale(${t >= bCnt[1] ? 0.9 + 0.1 * slam(t, bCnt[1]) : 1})`}><Big x={0} y={0} s={String(lit)} size={130} c={t >= bCnt[1] ? "#fff" : W(0.7)} /></g>
    <g opacity={rp(t, bCnt[1], 0.4)}><Lb x={cx} y={cy + 96} s="v1 conditions" size={30} c={W(0.75)} /></g>
    {t >= bPrice && <Glow d={half(0)} c={POS} sw={3} e={rp(t, bPrice, 0.6)} />}
    {t >= bTime && <Glow d={half(1)} c={TEAL} sw={3} e={rp(t, bTime, 0.6)} />}
    <g opacity={rp(t, bPrice, 0.4)} transform={`translate(${(1 - rp(t, bPrice, 0.5)) * -30},0)`}><Pill x={cx - R - 190} y={cy} s="price" size={40} bg={POS} /></g>
    <g opacity={rp(t, bTime, 0.4)} transform={`translate(${(1 - rp(t, bTime, 0.5)) * 30},0)`}><Pill x={cx + R + 190} y={cy} s="time" size={40} bg={TEAL} /></g>
  </Svg>;
};

/** c/curve/pay · sense 1 = carry: a term-structure curve; "front" and "next" contract dots on their words; the gap between them is shaded on "pays";
 *  on "hold" the next contract rolls toward the front (what holding earns). Geometry only. */
export const Carry08: React.FC<{ t: number; bCarry: number; bFront: number; bNext: number; bPays: number; bHold: number }> = ({ t, bCarry, bFront, bNext, bPays, bHold }) => {
  const x0 = 420, x1 = 1500, yA = 760; const br = 6 * Math.sin(t * 1.4);
  const cy = (x: number) => { const u = (x - x0) / (x1 - x0); return 380 + 260 * Math.pow(u, 0.7) + br * u; };
  const pts = Array.from({ length: 61 }, (_, i) => { const x = lerp(x0 + 40, x1 - 40, i / 60); return [x, cy(x)] as const; });
  const fx = 620, nx = 900; const fy = cy(fx), ny = cy(nx); const pay = rp(t, bPays, 0.6); const roll = c01((t - bHold) / 1.6) ; const rx = lerp(nx, fx, roll * 0.999);
  return <Svg>
    <SenseRow t={t} cur={0} at={bCarry} />
    <line x1={x0} x2={x1} y1={yA} y2={yA} stroke={W(0.5)} strokeWidth={1.5} opacity={rp(t, 0, 0.5)} />
    <line x1={x0} x2={x0} y1={yA} y2={300} stroke={W(0.5)} strokeWidth={1.5} opacity={rp(t, 0, 0.5)} />
    <g opacity={rp(t, 0.2, 0.4)}><Lb x={x1} y={yA + 50} s="later contracts →" size={28} c={W(0.6)} a="end" /><Lb x={x0 - 20} y={300} s="price" size={28} c={W(0.6)} a="end" /></g>
    <Glow d={path(pts)} c={TEAL} sw={2.6} e={rp(t, 0.1, 1.2, EIO)} />
    {t >= bFront && <g opacity={rp(t, bFront, 0.3)}><line x1={fx} x2={fx} y1={fy} y2={yA} stroke={W(0.35)} strokeDasharray="3 6" /><circle cx={fx} cy={fy} r={13} fill={TEAL} />
      <circle cx={fx} cy={fy} r={26 + 4 * Math.sin(t * 3)} fill="none" stroke={TEAL} strokeOpacity={0.5} /><Pill x={fx} y={yA + 50} s="front" size={30} /></g>}
    {t >= bFront && <Rings x={fx} y={fy} t={t} at={bFront} c={TEAL} R={140} n={2} />}
    {t >= bNext && <g opacity={rp(t, bNext, 0.3)}><line x1={nx} x2={nx} y1={ny} y2={yA} stroke={W(0.35)} strokeDasharray="3 6" /><circle cx={nx} cy={ny} r={13} fill="none" stroke={TEAL} strokeWidth={3} />
      <Pill x={nx} y={yA + 50} s="next" size={30} /></g>}
    {t >= bNext && <Rings x={nx} y={ny} t={t} at={bNext} c={TEAL} R={140} n={2} />}
    {pay > 0 && <g>
      <rect x={fx} y={Math.min(fy, ny)} width={(nx - fx) * pay} height={Math.abs(ny - fy)} fill={GOLD} fillOpacity={0.14} />
      <line x1={nx + 40} x2={nx + 40} y1={fy} y2={lerp(fy, ny, pay)} stroke={GOLD} strokeWidth={3} />
      {[fy, ny].map((y, i) => <line key={i} x1={nx + 28} x2={nx + 52} y1={y} y2={y} stroke={GOLD} strokeWidth={3} opacity={pay} />)}
      <line x1={fx} x2={nx + 40} y1={fy} y2={fy} stroke={GOLD} strokeWidth={1.2} strokeDasharray="4 6" opacity={pay} />
      <g transform={`translate(${nx + 170},${(fy + ny) / 2 + 12}) scale(${0.9 + 0.1 * slam(t, bPays)})`}><Pill x={0} y={0} s="carry" size={40} bg={GOLD} /></g></g>}
    {roll > 0 && roll < 1 && <circle cx={rx} cy={cy(rx)} r={9} fill={GOLD} />}
    {roll > 0 && <g opacity={rp(t, bHold, 0.4)}>{dr(`M${nx - 10},${ny - 40} Q${(fx + nx) / 2},${Math.min(fy, ny) - 110} ${fx + 10},${fy - 40}`, rp(t, bHold, 0.8), GOLD, 2.2)}<Lb x={(fx + nx) / 2} y={Math.min(fy, ny) - 110} s="hold it" size={30} c={GOLD} /></g>}
    <SenseGlyph k={0} x={1640} y={420} s={90} t={t} e={rp(t, bCarry, 0.8)} />
    <g opacity={rp(t, bCarry, 0.4)}><Lb x={1640} y={560} s="sense 1" size={30} c={TEAL} /></g>
  </Svg>;
};

/** kmpv/s08/s12 · Koijen · Moskowitz · Pedersen · Vrugt card: "≈ 0.8" per asset class lands on "eight", "1.2" diversified on "two" (pill_up);
 *  a Sharpe scale beside the card carries the same two marks. */
export const Kmpv08: React.FC<{ t: number; b08: [number, number]; b12: [number, number]; bClass: number }> = ({ t, b08, b12, bClass }) => {
  const E = EXT.carry; const cx = 1230, cy = 440; const w = cardW(E.who, "monthly", 720); const x0 = cx - w / 2, y0 = cy - 150;
  const sx0 = 180, sx1 = 760, sy = 720; const X = (v: number) => lerp(sx0, sx1, v / 1.5);
  const v8 = count(t, b08[0], b08[1] - b08[0], E.sharpeEach), v12 = count(t, b12[0], b12[1] - b12[0], E.sharpeDiv);
  const sl = (at: number) => (t >= at ? 0.9 + 0.1 * slam(t, at) : 1);
  return <Svg>
    <SenseRow t={t} cur={0} o={0.8} />
    <SenseGlyph k={0} x={470} y={450} s={170} t={t} e={rp(t, 0, 1)} />
    <TickRing x={470} y={450} r={240} t={t} n={120} major={10} c={W(0.2)} e={rp(t, 0, 1)} spin={3} />
    <g opacity={rp(t, b08[0], 0.5)}>
      <line x1={sx0} x2={sx1} y1={sy} y2={sy} stroke={W(0.55)} strokeWidth={1.5} />
      {[0, 0.5, 1, 1.5].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={sy} y2={sy + 14} stroke={W(0.55)} /><Lb x={X(v)} y={sy + 50} s={String(v)} size={28} c={W(0.6)} /></g>)}
      <Lb x={sx0} y={sy - 30} s="Sharpe" size={28} c={W(0.6)} a="start" />
      {t >= b08[0] && <g><circle cx={X(v8)} cy={sy} r={10} fill={TEAL} /><line x1={X(v8)} x2={X(v8)} y1={sy - 40} y2={sy} stroke={TEAL} strokeWidth={2} /></g>}
      {t >= b12[0] && <g><circle cx={X(v12)} cy={sy} r={12} fill={POS} /><line x1={X(v12)} x2={X(v12)} y1={sy - 60} y2={sy} stroke={POS} strokeWidth={2.4} /></g>}
      {t >= b12[1] && <Rings x={X(v12)} y={sy} t={t} at={b12[1]} c={POS} R={160} n={2} />}
      <line x1={sx1 + 20} y1={sy - 20} x2={x0 - 10} y2={y0 + 240} stroke={W(0.3)} strokeDasharray="4 6" />
    </g>
    <Card x={cx} y={cy} t={t} e={rp(t, 0, 0.9)} who={E.who} ctx="monthly" w={w}>
      <text x={28} y={100} fill={W(0.6)} fontFamily={display} fontSize={28} opacity={rp(t, b08[0], 0.4)}>Sharpe ratio</text>
      {t >= b08[0] - 0.1 && <g><g transform={`translate(28,194) scale(${sl(b08[1])})`}><text fill={t >= b08[1] ? TEAL : "#fff"} fontFamily={display} fontSize={92} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{`≈ ${v8.toFixed(1)}`}</text></g>
        <text x={28} y={236} fill="#fff" fontFamily={display} fontSize={28} opacity={rp(t, bClass, 0.4)}>per asset class</text></g>}
      {t >= b12[0] - 0.1 && <g><g transform={`translate(${w * 0.55},194) scale(${sl(b12[1])})`}><text fill={t >= b12[1] ? POS : "#fff"} fontFamily={display} fontSize={104} fontWeight={300} style={{ fontVariantNumeric: "tabular-nums" }}>{v12.toFixed(1)}</text></g>
        <text x={w * 0.55} y={236} fill="#fff" fontFamily={display} fontSize={28} opacity={rp(t, b12[1], 0.4)}>diversified</text></g>}
    </Card>
    {t >= b12[1] && <Rings x={x0 + w * 0.55 + 80} y={y0 + 160} t={t} at={b12[1]} c={POS} R={220} n={2} />}
  </Svg>;
};

/** rec · DROP: their warning — coral recession bands drop onto a thin timeline (no dates); the carry dot scans it and turns coral inside each band. */
export const Rec08: React.FC<{ t: number; bWorst: number; bCoin: number; bRec: number }> = ({ t, bWorst, bCoin, bRec }) => {
  const x0 = 160, x1 = 1760, y = 560; const bands: [number, number][] = [[0.12, 0.05], [0.36, 0.07], [0.6, 0.045], [0.83, 0.08]];
  const sc = ((t * 0.22) % 1); const sxp = lerp(x0, x1, sc); const inBand = bands.some(([u, wd]) => sc > u - wd / 2 && sc < u + wd / 2) && t >= bCoin;
  return <Svg>
    <SenseRow t={t} cur={0} o={0.5} />
    <g opacity={rp(t, 0, 0.4)}><Lb x={CX} y={270} s="Koijen · Moskowitz · Pedersen · Vrugt" size={28} c={W(0.6)} />
      <path d="M960,300 l-34,60 h68 z" fill="none" stroke={NEG} strokeWidth={2.6} strokeLinejoin="round" transform={`translate(0,${4 * Math.sin(t * 3)})`} /><Lb x={CX} y={352} s="!" size={34} c={NEG} w={600} /></g>
    <line x1={x0} x2={x1} y1={y} y2={y} stroke={W(0.55)} strokeWidth={1.5} />
    {Array.from({ length: 41 }, (_, i) => <line key={i} x1={lerp(x0, x1, i / 40)} x2={lerp(x0, x1, i / 40)} y1={y} y2={y + 10} stroke={W(0.3)} />)}
    {bands.map(([u, wd], i) => { const e = rp(t, lerp(0.2, bCoin, i / 3), 0.5, EZ); const bx = lerp(x0, x1, u - wd / 2), bw = (x1 - x0) * wd;
      return <g key={i} opacity={e}><rect x={bx} y={lerp(200, 420, e)} width={bw} height={280} fill={NEG} fillOpacity={0.16 + 0.06 * Math.sin(t * 2 + i)} stroke={NEG} strokeWidth={1.6} />
        {t >= lerp(0.2, bCoin, i / 3) + 0.5 && <Rings x={bx + bw / 2} y={y} t={t} at={lerp(0.2, bCoin, i / 3) + 0.5} c={NEG} R={120} n={1} />}</g>; })}
    <circle cx={sxp} cy={y} r={11} fill={inBand ? NEG : TEAL} /><circle cx={sxp} cy={y} r={24} fill="none" stroke={inBand ? NEG : TEAL} strokeOpacity={0.5} />
    <SenseGlyph k={0} x={sxp} y={y - 70} s={36} t={t} c={inBand ? NEG : TEAL} o={0.9} />
    {t >= bWorst && <g transform={`translate(${CX},790) scale(${0.9 + 0.1 * slam(t, bWorst)})`}><Big x={0} y={0} s="worst stretches" size={84} c={NEG} /></g>}
    <g opacity={rp(t, bRec, 0.4)} transform={`translate(0,${(1 - rp(t, bRec, 0.5)) * 20})`}><Pill x={CX} y={860} s="global recessions" size={34} bg={NEG} /></g>
  </Svg>;
};

/** p/cot/tue · sense 2 = positioning: long / short half-rings; CFTC Commitments of Traders card ("1986" on "eighty-six", "since Jan 15", weekly);
 *  a 52-tick week ring sweeps on "every week"; Tue → Fri week strip (data Tuesday, released Friday). */
export const Cot08: React.FC<{ t: number; bPos: number; bCot: number; bHolds: number; bWeek: number; bJan: number; b86: number; bTue: number; bFri: number; bData: number }> = ({ t, bPos, bCot, bHolds, bWeek, bJan, b86, bTue, bFri, bData }) => {
  const E = EXT.cot; const gx = 430, gy = 530; const cx = 1260, cy = 410; const wk = (t - bWeek) * 0.5;
  const arr = rp(t, bFri, 0.6);
  return <Svg>
    <SenseRow t={t} cur={1} at={bPos} />
    <SenseGlyph k={1} x={gx} y={gy} s={150} t={t} e={rp(t, 0, 1)} />
    <g opacity={rp(t, bHolds, 0.4)}><Pill x={gx} y={gy - 185} s="long" size={30} bg={POS} /><Pill x={gx} y={gy + 185} s="short" size={30} bg={NEG} /></g>
    {Array.from({ length: 52 }, (_, i) => { const a = -Math.PI / 2 + (i / 52) * Math.PI * 2; const lit = t >= bWeek ? c01(1 - (((wk - i / 52) % 1) + 1) % 1 * 3) : 0; const r = 245;
      return <line key={i} x1={gx + Math.cos(a) * r} y1={gy + Math.sin(a) * r} x2={gx + Math.cos(a) * (r + 12 + 14 * lit)} y2={gy + Math.sin(a) * (r + 12 + 14 * lit)} stroke={lit > 0.05 ? LILAC : W(0.3)} strokeWidth={1.2 + 1.8 * lit} opacity={rp(t, 0.2, 0.6)} />; })}
    <g opacity={rp(t, bWeek, 0.4)}><Lb x={gx} y={gy + 320} s="every week" size={30} c={LILAC} /></g>
    <Card x={cx} y={cy} t={t} e={rp(t, bCot, 0.9)} who={`${E.who} · ${E.what}`} ctx={E.ctx} col={LILAC} val="1986" vAt={b86} cap="since Jan 15" cAt={bJan} />
    {t >= b86 && <Rings x={cx - 150} y={cy + 20} t={t} at={b86} c={LILAC} R={200} n={2} />}
    <WeekStrip x={cx} y={700} t={t} e={rp(t, bData, 0.6)} cw={150} hl={{ 1: { at: bTue, c: LILAC, lab: "data" }, 4: { at: bFri, c: "#fff", lab: "released" } }} />
    {arr > 0 && <g>{dr(`M${cx - 225},${640} Q${cx},${560} ${cx + 225},${640}`, arr, "#fff", 2.4)}{arr > 0.95 && <path d={`M${cx + 205},${628} L${cx + 226},${642} L${cx + 210},${660}`} fill="none" stroke="#fff" strokeWidth={2.4} />}</g>}
  </Svg>;
};

/** gor/rej/cont · Gorton · Hayashi · Rouwenhorst card (coral edge): 31 counts and lands on "thirty-one", 31 futures dots;
 *  "hedgers → premium" arrow struck by a big coral ✕ + "rejected"; STAMP "contested" on "Contested". */
export const Gor08: React.FC<{ t: number; b31: [number, number]; bRej: number; bHedg: number; bX: number; bCont: number }> = ({ t, b31, bRej, bHedg, bX, bCont }) => {
  const E = EXT.ghr; const cx = 1300, cy = 400; const ctx = `${E.from}–${E.to}`; const w = cardW(E.who, ctx, 600); const v = count(t, b31[0], b31[1] - b31[0], E.futures);
  const lit = Math.round(v); const hx = 280, px = 760, ay = 430; const ar = rp(t, bX, 0.6);
  return <Svg>
    <SenseRow t={t} cur={1} o={0.6} />
    <Card x={cx} y={cy} t={t} e={rp(t, 0, 0.9)} who={E.who} ctx={ctx} col={NEG} w={w} val={String(lit)} vAt={b31[1]} cap="commodity futures" cAt={b31[1]} />
    {Array.from({ length: E.futures }, (_, i) => { const x = cx - 360 + (i % 16) * 48, y = 640 + Math.floor(i / 16) * 48; const on = i < lit;
      return <circle key={i} cx={x} cy={y} r={on ? 9 : 4} fill={on ? NEG : W(0.3)} fillOpacity={on ? 0.85 : 1} opacity={rp(t, b31[0], 0.4)} />; })}
    {/* hedgers → premium */}
    <g opacity={rp(t, bRej - 0.3, 0.5)}>
      <SenseGlyph k={1} x={hx} y={ay} s={90} t={t} />
      <Pill x={hx} y={ay + 150} s="hedgers" size={30} />
      <circle cx={px} cy={ay} r={80} fill="none" stroke={GOLD} strokeWidth={2.4} /><circle cx={px} cy={ay} r={95 + 5 * Math.sin(t * 3)} fill="none" stroke={GOLD} strokeOpacity={0.3} />
      <Lb x={px} y={ay + 12} s="$" size={60} c={GOLD} w={300} />
      <Pill x={px} y={ay + 150} s="premium" size={30} bg={GOLD} />
      {dr(`M${hx + 120},${ay} L${px - 110},${ay}`, rp(t, bRej - 0.2, 0.5), "#fff", 2.4)}
      <path d={`M${px - 128},${ay - 14} L${px - 108},${ay} L${px - 128},${ay + 14}`} fill="none" stroke="#fff" strokeWidth={2.4} />
    </g>
    {t >= bX && <Cross x={(hx + px) / 2} y={ay} s={70 * (0.9 + 0.1 * slam(t, bX))} e={ar} />}
    {t >= bHedg && <g transform={`translate(${(hx + px) / 2},${ay + 290}) scale(${0.9 + 0.1 * slam(t, bHedg)})`}><Big x={0} y={0} s="rejected" size={110} c={NEG} /></g>}
    <Stamp x={560} y={470} t={t} at={bCont} s="CONTESTED" r={190} size={64} />
    {t >= bCont && <Rings x={560} y={470} t={t} at={bCont} c={NEG} R={360} n={3} />}
  </Svg>;
};

/** v/vrp/yrs · sense 3 = volatility: implied (outer envelope) vs realized (inner wave), the gap shaded; Bollerslev · Zhou card "> 15%" lands on
 *  "fifteen" ("of quarterly returns"); 1990 → 2005 year axis lights under the card. */
export const Vol08: React.FC<{ t: number; bVol: number; bCard: number; bGap: number; bImp: number; bReal: number; b15: [number, number]; bQtr: number; bYrs: [number, number] }> =
  ({ t, bVol, bCard, bGap, bImp, bReal, b15, bQtr, bYrs }) => {
  const E = EXT.vrp; const cx = 1320, cy = 410; const ctx = `${E.from}–${E.to} · in-sample`; const w = cardW(E.who, ctx, 600);
  const x0 = 140, x1 = 860, my = 480; const N = 90; const v = count(t, b15[0], b15[1] - b15[0], E.minPct);
  const env = (sg: number, k: number) => Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(x0, x1, u), my + sg * k * (0.75 + 0.25 * Math.sin(u * 7 + 1.3 + t * 0.6))] as const; });
  const wave = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(x0, x1, u), my + 110 * (0.75 + 0.25 * Math.sin(u * 7 + 1.3 + t * 0.6)) * 0.7 * Math.sin(u * 40 + t * 2.4)] as const; });
  const up = env(-1, 190), dn = env(1, 190); const gapE = rp(t, bReal + 0.3, 0.6);
  return <Svg>
    <SenseRow t={t} cur={2} at={bVol} />
    <line x1={x0} x2={x1} y1={my} y2={my} stroke={W(0.25)} strokeDasharray="2 8" />
    {t >= bImp && <g opacity={rp(t, bImp, 0.4)}><Glow d={path(up)} c={C.peach} sw={2.2} e={rp(t, bImp, 0.8)} /><Glow d={path(dn)} c={C.peach} sw={2.2} e={rp(t, bImp, 0.8)} />
      <Pill x={x0 + 120} y={my - 250} s="implied" size={30} bg={C.peach} /></g>}
    {t >= bReal && <g opacity={rp(t, bReal, 0.4)}>{dr(path(wave), rp(t, bReal, 0.8), "#fff", 2.2)}<Pill x={x1 - 130} y={my + 250} s="realized" size={30} /></g>}
    {gapE > 0 && <path d={`${path(up)} L${x1},${my - 80} L${x0},${my - 80} Z`} fill={C.peach} fillOpacity={0.12 * gapE} />}
    {t >= bGap && <g opacity={rp(t, bGap, 0.4)}><line x1={x1 + 40} x2={x1 + 40} y1={my - 190} y2={my - 80} stroke={C.peach} strokeWidth={3} />
      {[my - 190, my - 80].map((y, i) => <line key={i} x1={x1 + 28} x2={x1 + 52} y1={y} y2={y} stroke={C.peach} strokeWidth={3} />)}<Lb x={x1 + 40} y={my - 210} s="gap" size={32} c={C.peach} /></g>}
    {t < bImp && <SenseGlyph k={2} x={(x0 + x1) / 2} y={my} s={200} t={t} e={rp(t, 0, 1)} />}
    <Card x={cx} y={cy} t={t} e={rp(t, bCard, 0.9)} who={E.who} ctx={ctx} col={C.peach} w={w} val={`> ${Math.round(v)}%`} vAt={b15[1]} cap="of quarterly returns" cAt={bQtr} />
    {t >= b15[1] && <Rings x={cx - 160} y={cy + 20} t={t} at={b15[1]} c={C.peach} R={200} n={2} />}
    <YearAxis x0={cx - 260} x1={cx + 260} y={720} t={t} from={E.from} to={E.to} e={rp(t, bYrs[0], 0.6)} b0={bYrs[0]} b1={bYrs[1]} c={C.peach} />
  </Svg>;
};

/** q/q2 · counter-evidence at full weight: coral "quarterly" (a slow 4-tick clock vs v1's fast clock) and coral "in-sample" (an EMPTY dashed out-of-sample slot). */
export const Qq08: React.FC<{ t: number; bQ2: number }> = ({ t, bQ2 }) => <Svg>
  <SenseRow t={t} cur={2} o={0.5} />
  <g opacity={rp(t, 0, 0.4)}><Lb x={CX} y={270} s="Bollerslev · Zhou" size={28} c={W(0.6)} /></g>
  <ClockRing x={540} y={500} r={170} t={t} n={4} major={1} rate={0.05} c={NEG} e={rp(t, 0, 0.6)} />
  <ClockRing x={540} y={500} r={60} t={t} n={24} major={6} rate={1.2} c={W(0.7)} e={rp(t, 0.2, 0.5)} />
  <Stamp x={540} y={500} t={t} at={0.05} s="quarterly" r={0.1} rot={-6} size={66} />
  <g opacity={rp(t, 0.5, 0.4)}><Lb x={540} y={770} s="vs 15 min – 1 day" size={30} c={W(0.7)} /></g>
  <g opacity={rp(t, bQ2, 0.5)}>
    <rect x={1180} y={360} width={360} height={280} rx={18} fill="none" stroke={W(0.5)} strokeWidth={2} strokeDasharray="8 8" />
    <Lb x={1360} y={530} s="?" size={110} c={W(0.5)} w={300} />
    <Lb x={1360} y={700} s="out-of-sample" size={30} c={W(0.6)} />
  </g>
  <Stamp x={1360} y={500} t={t} at={bQ2} s="in-sample" r={0.1} rot={6} size={66} />
  {t >= bQ2 && <Rings x={1360} y={500} t={t} at={bQ2} c={NEG} R={300} n={2} />}
  <Rings x={540} y={500} t={t} at={0.05} c={NEG} R={300} n={2} />
</Svg>;

/** pit · SEAL: one rule for every sense — each value is stamped at the moment it went public (a release timeline; seals press on "stamped"). */
export const Pit08: React.FC<{ t: number; bEvery: number; bStamp: number; bPublic: number }> = ({ t, bEvery, bStamp, bPublic }) => {
  const x0 = 220, x1 = 1700, y = 600; const rel = [0.08, 0.22, 0.37, 0.5, 0.66, 0.8, 0.93];
  return <Svg>
    {SENSES.map((L, i) => { const x = 330 + i * 252; const on = rp(t, lerp(bEvery, bEvery + 1.3, i / 5), 0.4); const seal = rp(t, bStamp + i * 0.08, 0.3);
      return <g key={L} opacity={0.35 + 0.65 * on}><circle cx={x} cy={170} r={44} fill="rgba(4,9,13,0.5)" stroke={on > 0 ? SENSE_COL[i] : W(0.3)} strokeWidth={on > 0 ? 2.4 : 1.2} />
        <SenseGlyph k={i} x={x} y={170} s={24} t={t} c={on > 0 ? SENSE_COL[i] : W(0.4)} />
        {seal > 0 && <g transform={`translate(${x + 34},${134}) scale(${seal})`}><circle r={18} fill={GOLD} /><path d="M0,-9 V0 L7,5" fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" /></g>}</g>; })}
    <line x1={x0} x2={x1} y1={y} y2={y} stroke={W(0.55)} strokeWidth={1.5} opacity={rp(t, 0, 0.5)} />
    {Array.from({ length: 50 }, (_, i) => <line key={i} x1={lerp(x0, x1, i / 49)} x2={lerp(x0, x1, i / 49)} y1={y} y2={y + 10} stroke={W(0.3)} opacity={rp(t, 0, 0.5)} />)}
    {rel.map((u, i) => { const x = lerp(x0, x1, u); const drop = rp(t, 0.2 + i * 0.35, 0.5, EZ); const seal = rp(t, bStamp + i * 0.1, 0.25);
      return <g key={i} opacity={drop}>
        <line x1={x} x2={x} y1={y - 140} y2={y} stroke={W(0.3)} strokeDasharray="3 5" />
        <circle cx={x} cy={lerp(y - 260, y - 140, drop)} r={10} fill={SENSE_COL[i % 6]} />
        {seal > 0 && <g transform={`translate(${x},${y}) scale(${0.8 + 0.2 * slam(t, bStamp + i * 0.1)})`}><circle r={22} fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={3} /><path d="M0,-11 V0 L8,6" fill="none" stroke={GOLD} strokeWidth={2.6} strokeLinecap="round" /></g>}
      </g>; })}
    <Stamp x={CX} y={400} t={t} at={bStamp} s="stamped at release" c={GOLD} r={0.1} rot={0} size={54} />
    {t >= bStamp && <Rings x={CX} y={400} t={t} at={bStamp} c={GOLD} R={380} n={3} />}
    <g opacity={rp(t, bPublic, 0.4)}><Pill x={CX} y={760} s="point-in-time" size={34} bg={GOLD} /></g>
  </Svg>;
};

/** joke/joke2 · a report lands on Friday; a bot reads it on Tuesday (coral arrow runs BACKWARD); ✕ on "isn't smart"; a clock spins backward → "time traveler". */
export const Joke08: React.FC<{ t: number; bFri: number; bTue: number; bSmart: number; bTrav: number; bTime: number }> = ({ t, bFri, bTue, bSmart, bTrav, bTime }) => {
  const cw = 230, sx = 960; const x0 = sx - cw * 2.5; const fx = x0 + cw * 4.5, tx = x0 + cw * 1.5, y = 520; const rep = rp(t, bFri, 0.6, EZ); const back = rp(t, bTue + 0.3, 0.8);
  return <Svg>
    <WeekStrip x={sx} y={y} t={t} e={rp(t, 0, 0.6)} cw={cw} hl={{ 4: { at: bFri, c: "#fff" }, 1: { at: bTue, c: NEG } }} />
    {rep > 0 && <g transform={`translate(${fx},${lerp(200, 330, rep)})`} opacity={rep}><rect x={-50} y={-62} width={100} height={124} rx={8} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={2.2} />
      {[-36, -18, 0, 18].map((yy, k) => <line key={k} x1={-32} x2={k === 3 ? 10 : 32} y1={yy} y2={yy} stroke={W(0.7)} strokeWidth={2} />)}<Lb x={0} y={100} s="report" size={28} c="#fff" /></g>}
    {t >= bTue && <g><circle cx={tx} cy={330} r={16} fill={POS} /><circle cx={tx} cy={330} r={30 + 4 * Math.sin(t * 4)} fill="none" stroke={POS} strokeOpacity={0.5} /><Lb x={tx} y={260} s="bot" size={28} c={POS} /></g>}
    {back > 0 && <g>{dr(`M${fx - 70},${300} Q${(fx + tx) / 2},${170} ${tx + 50},${300}`, back, NEG, 3)}{back > 0.95 && <path d={`M${tx + 72},${284} L${tx + 48},${302} L${tx + 76},${312}`} fill="none" stroke={NEG} strokeWidth={3} />}</g>}
    {t >= bSmart && <Cross x={(fx + tx) / 2} y={200} s={38} e={rp(t, bSmart, 0.5)} />}
    <g opacity={rp(t, bTrav - 0.2, 0.5)}>
      <ClockRing x={sx} y={760} r={70} t={-t * 3} n={12} major={3} rate={0.6} c={NEG} />
      <path d={`M${sx - 100},${700} A100,100 0 0 0 ${sx - 100},${820}`} fill="none" stroke={NEG} strokeWidth={2.4} />
      <path d={`M${sx - 112},${808} L${sx - 100},${822} L${sx - 86},${810}`} fill="none" stroke={NEG} strokeWidth={2.4} />
    </g>
    {t >= bTime && <g transform={`translate(${sx + 330},${770}) scale(${0.9 + 0.1 * slam(t, bTime)})`}><Pill x={0} y={0} s="time traveler" size={40} bg={NEG} /></g>}
  </Svg>;
};

/** hook · RISER: the next sense moves by the minute — an order-book ladder flickers, a fast minute clock; "?". */
export const Hook08: React.FC<{ t: number; bMin: number; bQ: number }> = ({ t, bMin, bQ }) => <>
  <Svg>
    <SenseRow t={t} cur={4} at={0.1} o={0.7} />
    <BidAsk x={700} y={540} t={t * 2.2} e={rp(t, 0, 0.8)} rows={13} gap={30} L={260} />
    <ClockRing x={1340} y={540} r={130} t={t} n={60} major={5} rate={1.5} c={POS} e={rp(t, 0.2, 0.6)} lab="by the minute" labAt={bMin - 0.3} labBg={POS} />
  </Svg>
  <QMark t={t} at={bQ} x={1340} y={540} size={170} />
</>;
