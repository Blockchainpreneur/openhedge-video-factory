// HFPAPER v1 · 12_finale — native figures (filter-free). Printed numbers: $6,000,000 (SRC.hcti.paid) · 20% (SRC.example.discount) · −12.7% (SRC.cash.under6m)
// · −14% (SRC.reg.after) · 487 (SRC.paper.issues) · 915 (SRC.deals.trades) · 2004 (SRC.paper.year) · 1990s (narration) · 2024–2026 (SRC.deals.from/to years).
// The branches, the 5-day price window, the clock hand and the dot fields are schematic geometry (no values). "?" → "!" (QMark bang) on ans2.
import React from "react";
import { Svg, Lb, Big, Pill, Glow, dr, path, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, Pulse, Link, count, fmtN, MINUS, Strike, NewsCard, ContractClock, display } from "../motifs";
import { QMark, Promises4 } from "../story";
import { SRC } from "../data";
import { Pop, Halo, drift } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam } from "../../exits1/figs/01";
import { CashRing, GapIcon, CalPin } from "./11";

type P = readonly [number, number];
const scaleAt = (x: number, y: number, s: number) => `translate(${x},${y}) scale(${s}) translate(${-x},${-y})`;
const sl = (t: number, at: number) => (t >= at ? 0.9 + 0.1 * slam(t, at) : 1);

// ── back → disc · callback: rewind arc, the fund node + "$6,000,000" slams (cash), two mint branches "stock ↑ +" (cb2, pill_up) and "stock ↓ +" (cb3);
//   ans: the big "?" lands at the riser end, "predict" pill struck on "price"; ans2 big_reveal: "?" → "!" + rays, "write" pill.  b = [cb, cb2, cb3, ans, predicting, price, ans2, writing]
export const F1Callback: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cb, cb2, cb3, ans, pred, price, ans2, writ] = b; const fx = 330, fy = 500, ex = 960;
  const br = (sg: number, e: number) => { const n = Math.max(2, Math.round(60 * e)); return path(Array.from({ length: n }, (_, i) => { const u = (i / 59); const x = lerp(fx + 60, ex, u); return [x, fy - sg * 250 * Math.sqrt(u)] as P; })); };
  const e2 = rp(t, cb2 - 0.3, 0.5, EIO), e3 = rp(t, cb3 - 0.3, 0.5, EIO); const rew = rp(t, 0, 1.3, EIO); const dimL = 1 - 0.45 * rp(t, ans, 0.5);
  return <Svg>
    {/* rewind */}
    <g opacity={1 - rp(t, 1.3, 0.4)}><path d={`M${960 + 420 * Math.cos(-0.3)},${470 + 420 * Math.sin(-0.3)} A420,420 0 ${5.6 * rew > Math.PI ? 1 : 0} 0 ${960 + 420 * Math.cos(-0.3 - 5.6 * rew)},${470 + 420 * Math.sin(-0.3 - 5.6 * rew)}`} fill="none" stroke={W(0.5)} strokeWidth={3} strokeDasharray="6 10" />
      <Pill x={960} y={120} s="the opening" size={36} o={rp(t, 0.1)} /></g>
    <g opacity={dimL}>
      <circle cx={fx} cy={fy} r={60 + 3 * Math.sin(t * 2.4)} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={3} opacity={rp(t, 0.3, 0.4)} />
      <TickRing x={fx} y={fy} r={90} t={t} n={40} major={5} c={GOLD} spin={8} e={rp(t, 0.3, 0.8)} o={0.5} />
      <Lb x={fx} y={fy + 12} s="fund" size={32} c={GOLD} o={rp(t, 0.4)} />
      <g transform={scaleAt(fx + 80, 210, sl(t, cb))}><Big x={fx + 80} y={245} s={`$${fmtN(SRC.hcti.paid)}`} size={110} c="#fff" o={rp(t, cb - 0.05, 0.2)} /></g>
      {t >= cb && <Rings x={fx + 80} y={210} t={t} at={cb} c={GOLD} R={300} n={2} />}
      {e2 > 0 && <Glow d={br(1, e2)} c={POS} sw={4} />}
      {e3 > 0 && <Glow d={br(-1, e3)} c={POS} sw={4} />}
      <Pop x={ex + 130} y={fy - 250} t={t} at={cb2}><Pill x={ex + 130} y={fy - 250} s="stock ↑  +" bg={POS} size={40} /></Pop>
      <Pop x={ex + 130} y={fy + 250} t={t} at={cb3}><Pill x={ex + 130} y={fy + 250} s="stock ↓  +" bg={POS} size={40} /></Pop>
      {t >= cb2 && t < cb2 + 1.2 && <Rings x={ex} y={fy - 250} t={t} at={cb2} c={POS} R={180} n={2} />}
      {t >= cb3 && t < cb3 + 1.2 && <Rings x={ex} y={fy + 250} t={t} at={cb3} c={POS} R={180} n={2} />}
    </g>
    {/* the question mark → bang */}
    {t >= ans - 0.1 && <QMark t={t} x={1540} y={440} size={300} at={ans - 0.1} bang={ans2} fs={false} />}
    {t >= ans2 && <><Rays x={1540} y={420} t={t} at={ans2} c={POS} n={20} r0={170} r1={260} /><Rings x={1540} y={420} t={t} at={ans2} c={POS} R={420} n={3} /></>}
    <Pop x={1540} y={800} t={t} at={pred} out={ans2}><Pill x={1540} y={800} s="predict" bg={NEG} size={40} /></Pop>
    {t >= price && t < ans2 + 0.3 && <Strike x={1540} y={792} w={230} t={t} at={price} c="#fff" />}
    <Pop x={1540} y={800} t={t} at={writ - 0.05}><Pill x={1540} y={800 + drift(t, 0, 3)} s="write it" bg={POS} size={44} /></Pop>
  </Svg>;
};

/** the contract as a thin-line card with three clause rows; `st[i]` = stamp time of row i (local), `rd` 0..1 = "read" scan progress (mint highlight sweep). */
const CX0 = 170, CY0 = 160, CW = 860, CH = 640;
const ROWY = [330, 500, 670];
export const ContractCard: React.FC<{ t: number; st: number[]; e?: number; rd?: number; thump?: number[]; minHit?: number }> = ({ t, st, e = 1, rd = 0, thump = [], minHit }) => {
  const k = c01(e); const th = thump.reduce((a, x) => Math.max(a, t >= x && t < x + 0.5 ? 1 - (t - x) / 0.5 : 0), 0);
  const hl = rd > 0 ? lerp(CY0, CY0 + CH, c01(rd)) : -1;
  return <g opacity={k}>
    <rect x={CX0} y={CY0} width={CW} height={CH} rx={22} fill="rgba(4,9,13,0.7)" stroke={th > 0 ? GOLD : W(0.5)} strokeWidth={2 + 3 * th} />
    <rect x={CX0 - 8} y={CY0 - 8} width={CW + 16} height={CH + 16} rx={28} fill="none" stroke={LILAC} strokeOpacity={0.08 + 0.05 * Math.sin(t * 3) + 0.3 * th} strokeWidth={8} />
    <path d={`M${CX0 + 22},${CY0} H${CX0 + 22 + (CW - 44) * k}`} stroke={LILAC} strokeWidth={3} />
    <text x={CX0 + 36} y={CY0 + 60} fill={LILAC} fontFamily={display} fontSize={30} letterSpacing="0.1em">CONTRACT</text>
    {[0, 1, 2].map((i) => { const y = ROWY[i]; const s = st[i] ?? 99; const se = rp(t, s, 0.35, EIO); const sc = t >= s ? 0.9 + 0.1 * slam(t, s) : 1; const lit = hl > 0 ? c01(1 - Math.abs(hl - y) / 90) : 0;
      return <g key={i}>
        <line x1={CX0 + 36} x2={CX0 + CW - 36} y1={y + 70} y2={y + 70} stroke={W(0.15)} />
        {[0, 1, 2].map((j) => <rect key={j} x={CX0 + 36} y={y - 30 + j * 22} width={[300, 240, 280][j] * (1 - se)} height={8} rx={4} fill={W(0.2)} />)}
        {lit > 0 && <rect x={CX0 + 20} y={y - 62} width={CW - 40} height={124} rx={14} fill={POS} fillOpacity={0.1 * lit} stroke={POS} strokeOpacity={lit} strokeWidth={2} />}
        <g opacity={se} transform={scaleAt(CX0 + 200, y, sc)}>
          <Lb x={CX0 + 40} y={y + 12} s={["discount", "lowest-price reset", "sell date"][i]} size={36} c="#fff" a="start" />
        </g>
        <g opacity={se} transform={scaleAt(CX0 + CW - 170, y, sc)}>
          {i === 0 && <GapIcon t={t} x={CX0 + CW - 170} y={y + 10} w={200} />}
          {i === 1 && <MinWindow t={t} x={CX0 + CW - 170} y={y} hit={minHit} />}
          {i === 2 && <CalPin t={t} x={CX0 + CW - 170} y={y} cell={20} pin={1} />}
        </g>
        {t >= s && t < s + 1 && <Rings x={CX0 + CW - 170} y={y} t={t} at={s} c={GOLD} R={160} n={2} />}
      </g>; })}
  </g>;
};
/** 5-day window: 5 neutral dots (no values), the lowest one ringed. */
const MinWindow: React.FC<{ t: number; x: number; y: number; hit?: number }> = ({ t, x, y, hit }) => {
  const hs = [-28, -6, -22, 30, 4]; const lo = 3;
  return <g>
    <rect x={x - 120} y={y - 56} width={240} height={112} rx={10} fill="none" stroke={W(0.35)} strokeDasharray="3 6" />
    <path d={path(hs.map((h, i) => [x - 96 + i * 48, y + h] as P))} fill="none" stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="4 6" />
    {hs.map((h, i) => <circle key={i} cx={x - 96 + i * 48} cy={y + h} r={i === lo ? 8 : 6} fill={i === lo ? GOLD : W(0.7)} />)}
    <circle cx={x - 96 + lo * 48} cy={y + hs[lo]} r={(18 + 3 * Math.sin(t * 4)) * (hit !== undefined && t >= hit ? 0.8 + 0.2 * slam(t, hit) : 1)} fill="none" stroke={GOLD} strokeWidth={2.6} />
    {hit !== undefined && t >= hit && t < hit + 1 && <Rings x={x - 96 + lo * 48} y={y + hs[lo]} t={t} at={hit} c={GOLD} R={120} n={2} />}
  </g>;
};

// ── disc → you · the contract: rows stamp in on disc (discount, 20%), reset (lowest-price reset, min ringed), date (sell date, pin); every "contract" thumps the card.
//   ContractClock (hero) ticks on the right; its white pin lands on the sell date.  b = [reset, date, c1, c2, c3]
export const F2Contract: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [reset, date, c1, c2, c3, rw] = b; const day = (t * 1.6) % 20; const mk = t >= date ? 0 : undefined;
  return <Svg>
    <ContractCard t={t} st={[0.15, reset, date]} e={rp(t, 0, 0.5)} thump={[c1, c2, c3]} minHit={rw} />
    <ContractClock t={t} x={1470} y={460} R={200} day={t >= date ? lerp(day, 20, rp(t, date, 1.4, EIO)) : day} mark={mk} o={rp(t, 0.2, 0.5)} label="20 trading days" />
    {t >= date && <Halo x={1470} y={230} t={t} at={date} c="#fff" r0={20} R={90} />}
    <Pop x={1470} y={120} t={t} at={date + 0.2}><Pill x={1470} y={120 + drift(t, 0, 3)} s="sell date" size={36} /></Pop>
    <Link x1={CX0 + CW + 20} y1={ROWY[2]} x2={1260} y2={520} t={t} at={date} d={0.5} c="#fff" />
    <Link x1={CX0 + CW + 20} y1={ROWY[0]} x2={1260} y2={400} t={t} at={0.3} d={0.5} c={GOLD} o={0.6} />
  </Svg>;
};

// ── you → clue1 · from the outside: "you" sit beyond a dashed glass wall; the pen is struck on "can't sign"; you2: a mint lens flies to the card and READS it (rows light).
//   b = [cant, sign, you2, read]
export const F3Read: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cant, sign, you2, read] = b; const ux = 1500, uy = 420; const lf = rp(t, you2, 0.7, EIO); const lx = lerp(ux, CX0 + CW - 120, lf), ly = lerp(uy, 330, lf);
  const rd = rp(t, read - 0.2, 1.4, (x) => x);
  return <Svg>
    <ContractCard t={t} st={[-1, -1, -1]} rd={rd} />
    <line x1={1180} x2={1180} y1={150} y2={820} stroke={W(0.4)} strokeWidth={2} strokeDasharray="6 10" />
    <line x1={1188} x2={1188} y1={150} y2={820} stroke={W(0.08)} strokeWidth={12} />
    <g opacity={rp(t, 0.05, 0.4)}>
      <circle cx={ux} cy={uy - 60} r={42 + 2 * Math.sin(t * 2)} fill="none" stroke="#fff" strokeWidth={3} />
      <path d={`M${ux - 80},${uy + 90} Q${ux},${uy - 10} ${ux + 80},${uy + 90}`} fill="none" stroke="#fff" strokeWidth={3} />
      <Lb x={ux} y={uy + 150} s="you" size={36} c="#fff" />
    </g>
    {/* the pen + the signature line on the card */}
    <g opacity={rp(t, 0.2, 0.4) * (1 - 0.6 * rp(t, you2, 0.4))}>
      <path d={`M${CX0 + 560},${CY0 + CH - 30} L${CX0 + 800},${CY0 + CH - 30}`} stroke="#fff" strokeWidth={2} strokeDasharray="5 6" />
      <g transform={`translate(${CX0 + 720 + 10 * Math.sin(t * 6)},${CY0 + CH - 50}) rotate(-35)`}><rect x={-8} y={-90} width={16} height={80} rx={4} fill="none" stroke="#fff" strokeWidth={2.4} /><path d="M-8,-10 L0,12 L8,-10" fill="none" stroke="#fff" strokeWidth={2.4} /></g>
    </g>
    <Pop x={ux} y={700} t={t} at={cant} out={you2}><Pill x={ux} y={700} s="can't sign" bg={NEG} size={40} /></Pop>
    {t >= sign && t < you2 && <Strike x={CX0 + 720} y={CY0 + CH - 80} w={160} t={t} at={sign} />}
    {lf > 0 && <g transform={`translate(${lx},${ly})`}><circle r={74} fill="none" stroke={POS} strokeWidth={4} /><circle r={88} fill="none" stroke={POS} strokeOpacity={0.15} strokeWidth={10} />
      <line x1={52} y1={52} x2={104} y2={104} stroke={POS} strokeWidth={8} strokeLinecap="round" /></g>}
    <Pop x={ux} y={700} t={t} at={read - 0.05}><Pill x={ux} y={700 + drift(t, 0, 3)} s="you can read it" bg={POS} size={40} /></Pop>
    {t >= read && <Rings x={CX0 + CW / 2} y={CY0 + CH / 2} t={t} at={read} c={POS} R={420} n={2} />}
    <Link x1={ux - 90} y1={uy - 20} x2={1200} y2={uy - 20} t={t} at={you2} d={0.4} c={POS} />
  </Svg>;
};

// ── clue1 → paper · the two clues: peach cash ring (< 6 mo) → "−12.7%" SLAMS on k127; ContractClock pinned on the sell date, hand runs 20 days → "−14%" SLAMS on k14.
//   b = [k127, clue2, k14]
export const F4Clues: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [k127, clue2, k14] = b; const lx = 560, rx = 1360, cy = 410;
  const left = lerp(0.35, 0.1, rp(t, 0.1, 1.4, EIO)) + 0.01 * Math.sin(t * 3);
  return <Svg>
    <Pill x={960} y={110} s="two clues" size={38} o={rp(t, 0.05)} />
    <line x1={960} x2={960} y1={200} y2={800} stroke={W(0.2)} strokeDasharray="4 10" />
    <CashRing t={t} x={lx} y={cy} r={160} left={left} e={rp(t, 0, 0.5)} />
    <TickRing x={lx} y={cy} r={200} t={t} n={72} major={6} c={C.peach} spin={4} e={rp(t, 0.1, 0.8)} o={0.5} />
    <Lb x={lx} y={cy + 262} s="< 6 months cash" size={32} c={C.peach} o={rp(t, 0.3)} />
    <g transform={scaleAt(lx, 780, sl(t, k127))}><Big x={lx} y={830} s={`${MINUS}${Math.abs(SRC.cash.under6m)}%`} size={130} c={NEG} o={rp(t, k127 - 0.05, 0.2)} /></g>
    {t >= k127 && <Rings x={lx} y={780} t={t} at={k127} c={NEG} R={300} n={3} />}
    <g opacity={rp(t, clue2 - 0.2, 0.5)}>
      <ContractClock t={t} x={rx} y={cy} R={170} day={lerp(0, 20, rp(t, clue2 + 0.3, Math.max(0.6, k14 - clue2 - 0.4), EIO))} mark={0} />
      <Lb x={rx} y={cy + 262} s="after sell date" size={32} c="#fff" />
    </g>
    {t >= clue2 && t < clue2 + 1.2 && <Halo x={rx} y={cy - 200} t={t} at={clue2} c="#fff" r0={20} R={90} />}
    <g transform={scaleAt(rx, 780, sl(t, k14))}><Big x={rx} y={830} s={`${MINUS}${Math.abs(SRC.reg.after)}%`} size={130} c={NEG} o={rp(t, k14 - 0.05, 0.2)} /></g>
    {t >= k14 && <Rings x={rx} y={780} t={t} at={k14} c={NEG} R={300} n={3} />}
  </Svg>;
};

// ── paper → stamp · the bridge: the LILAC paper card (Hillion · Vermaelen, JFE 2004) + "487 deals" counts up to "eighty-seven", "1990s" on paper2; now: ROLL 1.0 s
//   "915 trades" (GOLD ring, lands = impact_soft), a GOLD arc bridges 487 → 915.  b = [n487, paper2, now]
export const F5Bridge: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [n487, p2, now] = b; const lx = 520, rx = 1400; const v1 = count(t, 0.4, Math.max(0.5, n487 - 0.4), SRC.paper.issues); const v2 = count(t, now, 1.0, SRC.deals.trades);
  const land = now + 1.0; const br = rp(t, now, 1.0, EIO);
  const ax = lx + 170, bx = rx - 170, ay = 520;
  return <Svg>
    <NewsCard t={t} x={lx} y={250} w={820} head={`${SRC.paper.journal} · ${SRC.paper.year}`} title="Hillion · Vermaelen" c={LILAC} e={rp(t, 0, 0.6)} size={48} />
    <g transform={scaleAt(lx, 520, sl(t, n487))}><Big x={lx} y={570} s={fmtN(v1)} size={140} c="#fff" o={rp(t, 0.3, 0.2)} /></g>
    {t >= n487 && <Rings x={lx} y={520} t={t} at={n487} c={LILAC} R={240} n={2} />}
    <Lb x={lx} y={640} s="deals" size={34} c={LILAC} o={rp(t, 0.5)} />
    <Pop x={lx} y={760} t={t} at={p2}><Pill x={lx} y={760 + drift(t, 0, 3)} s="1990s" bg={LILAC} size={40} /></Pop>
    {/* right: 915 */}
    <g opacity={rp(t, now - 0.2, 0.4)}>
      <TickRing x={rx} y={520} r={190} t={t} n={90} major={9} c={GOLD} spin={5} e={br} />
      <circle cx={rx} cy={520} r={160 + 3 * Math.sin(t * 2)} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2.4} />
      <g transform={scaleAt(rx, 520, sl(t, land))}><Big x={rx} y={570} s={fmtN(v2)} size={140} c={POS} /></g>
      <Lb x={rx} y={640} s="trades" size={34} c={GOLD} />
    </g>
    {t >= land && <><Rings x={rx} y={520} t={t} at={land} c={GOLD} R={320} n={3} /><Halo x={rx} y={520} t={t} at={land} c={POS} r0={160} R={120} /></>}
    <Pop x={rx} y={760} t={t} at={now + 0.2}><Pill x={rx} y={760 + drift(t, 1, 3)} s="2024–2026" bg={GOLD} size={40} /></Pop>
    {br > 0 && <g><path d={path(Array.from({ length: Math.max(2, Math.round(60 * br)) }, (_, i) => { const u = (i / 59); return [(1 - u) * (1 - u) * ax + 2 * (1 - u) * u * 960 + u * u * bx, (1 - u) * (1 - u) * ay + 2 * (1 - u) * u * (ay - 260) + u * u * ay] as P; }))} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="8 8" />
      {br >= 1 && (() => { const u = ((t - land) * 0.6) % 1; const q = (1 - u) * (1 - u) * ax + 2 * (1 - u) * u * 960 + u * u * bx, qy = (1 - u) * (1 - u) * ay + 2 * (1 - u) * u * (ay - 260) + u * u * ay; return <circle cx={q} cy={qy} r={8} fill={GOLD} />; })()}</g>}
    <Lb x={960} y={330} s="still there" size={32} c={W(0.75)} o={rp(t, land)} />
  </Svg>;
};

// ── stamp → rec · the rule: a seal ring slams on the riser end, "small caps" (dot field) on stamp2, the white pill "CONTRACT = FORECAST" lands on stamp3 (verdict);
//   contract card icon (left) and a dashed forecast fan (right) light on "contract"/"forecast".  b = [stamp2, stamp3, contract, forecast]
export const F6Rule: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [s2, s3, ctr, fc] = b; const cx = 960, cy = 470;
  const dots = Array.from({ length: 70 }, (_, i) => { const a = i * 2.39996; const r = 260 + (i % 7) * 34; return [cx + Math.cos(a + t * 0.05) * r * 1.5, cy + Math.sin(a + t * 0.05) * r * 0.85] as P; });
  return <Svg>
    <g transform={scaleAt(cx, cy, sl(t, 0.1))}>
      <circle cx={cx} cy={cy} r={220} fill="none" stroke="#fff" strokeWidth={3} opacity={rp(t, 0.05, 0.2) * (1 - 0.6 * rp(t, s3, 0.3))} />
      <TickRing x={cx} y={cy} r={250} t={t} n={100} major={10} c={W(0.35)} spin={6} e={rp(t, 0.05, 0.6)} />
    </g>
    {t >= 0.1 && t < 1.3 && <Rings x={cx} y={cy} t={t} at={0.1} c="#fff" R={400} n={3} />}
    <Pop x={cx} y={130} t={t} at={0.2}><Pill x={cx} y={130 + drift(t, 0, 3)} s="the rule" size={40} /></Pop>
    {dots.map(([x, y], i) => { const e = rp(t, s2 - 0.1 + i * 0.008, 0.3); return e > 0 && y < 880 && y > 60 ? <circle key={i} cx={x} cy={y} r={4 + (i % 3)} fill={GOLD} opacity={e * (0.35 + 0.3 * Math.sin(t * 2 + i))} /> : null; })}
    <Pop x={cx} y={800} t={t} at={s2}><Pill x={cx} y={800 + drift(t, 1, 3)} s="small caps" bg={GOLD} size={38} /></Pop>
    {/* verdict */}
    <g transform={scaleAt(cx, cy, sl(t, s3))} opacity={rp(t, s3 - 0.05, 0.15)}><Pill x={cx} y={cy + 10} s="CONTRACT = FORECAST" size={60} /></g>
    {t >= s3 && <><Rings x={cx} y={cy} t={t} at={s3} c="#fff" R={520} n={3} /><Rays x={cx} y={cy} t={t} at={s3} c="#fff" n={22} r0={380} r1={200} /></>}
    {/* left: the contract doc icon; right: forecast fan */}
    <g opacity={rp(t, ctr - 0.1, 0.3)} transform={scaleAt(250, cy, sl(t, ctr))}>
      <rect x={190} y={cy - 80} width={120} height={160} rx={10} fill="rgba(4,9,13,0.6)" stroke={LILAC} strokeWidth={3} />
      {[0, 1, 2, 3].map((j) => <line key={j} x1={210} x2={290 - (j % 2) * 26} y1={cy - 46 + j * 30} y2={cy - 46 + j * 30} stroke={LILAC} strokeWidth={2.4} />)}
    </g>
    <g opacity={rp(t, fc - 0.1, 0.3)}>
      {[-2, -1, 0, 1, 2].map((k) => <path key={k} d={path(Array.from({ length: 21 }, (_, i) => { const u = i / 20; return [1600 + u * 220, cy - k * 60 * Math.sqrt(u) * rp(t, fc, 0.6, EIO)] as P; }))} fill="none" stroke={k === 0 ? POS : W(0.45)} strokeWidth={k === 0 ? 3 : 2} strokeDasharray={k === 0 ? undefined : "5 7"} />)}
      <circle cx={1600} cy={cy} r={8} fill={POS} />
    </g>
  </Svg>;
};

// ── rec → end · recap = Promises4 with a check landing on rec, rec2, rec3, rec4 (focus follows), a mint progress line + rings per check, the small "!" in the corner.
//   b = [rec, rec2, rec3, rec4]
export const F7Recap: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [330, 750, 1170, 1590]; let f: number | undefined; b.forEach((x, i) => { if (t >= x) f = i; }); if (t >= b[3] + 0.8) f = undefined;
  const pe = (i: number) => rp(t, b[i] ?? 99, 0.4, EIO);
  return <>
    <Promises4 t={t} on={[0.02, 0.12, 0.22, 0.32]} check={b} focus={f} />
    <Svg>
      <line x1={xs[0]} x2={xs[3]} y1={780} y2={780} stroke={W(0.2)} strokeWidth={2} strokeDasharray="3 8" opacity={rp(t, 0.2)} />
      {[0, 1, 2].map((i) => { const e = pe(i + 1); return e > 0 ? <line key={i} x1={xs[i]} x2={lerp(xs[i], xs[i + 1], e)} y1={780} y2={780} stroke={POS} strokeWidth={4} strokeLinecap="round" /> : null; })}
      {xs.map((x, i) => <circle key={i} cx={x} cy={780} r={t >= b[i] ? 10 : 6} fill={t >= b[i] ? POS : W(0.4)} />)}
      {b.map((x, i) => t >= x && t < x + 1.2 ? <Rings key={i} x={xs[i]} y={470} t={t} at={x} c={POS} R={260} n={2} /> : null)}
      <QMark t={t} x={1760} y={150} size={110} at={0} bang={0} fs={false} />
    </Svg>
  </>;
};
