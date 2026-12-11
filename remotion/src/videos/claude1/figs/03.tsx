// Claude v1 · 03_lock — new figures. The price path is ILLUSTRATIVE (BTC_PATH shape); only SRC / narration numbers are labelled.
//  DaysLattice (data/days/split: a dotted log price path over a 3,291-day calendar lattice; split at 2,561 | 730)
//  IntoVault (vault: the last 730 day-dots fly into the Vault, which locks) · ThreeRings (checks) · NoPeek (look)
//  Lattice9 (3 families × 3 timestamps → 9/9) · Toll (cost: 10 bps on every trade) · Bite (1.07 with costs vs 1.13 without)
//  Guard (touching the vault throws) · Proof2 (a second, static proof) · Scanner (notebook cells swept; vault data refused)
//  Belts (belt, suspenders, a second belt) · OnePlace (but: dim vault + a small coral memory arc — the one place)
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, EIO, fmt } from "../../gpt2/hooks";
import { SV, Tx, Pill, glowPath, Vault } from "../story";
import { SRC, BTC_PATH } from "../data";
import { W, PE, arcD, tickRing, Burst, Mark, CodeGlyph, VaultLock } from "./01";

const pl = (pts: (readonly [number, number])[], upto = 1) => { const n = Math.max(2, Math.round(c01(upto) * (pts.length - 1)) + 1); return pts.slice(0, n).map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(""); };
const Num: React.FC<{ x: number; y: number; s: string; o: number; size?: number; c?: string }> = ({ x, y, s, o, size = 120, c = C.peach }) => <g opacity={o}><Tx x={x} y={y} s={s} size={size} c={c} w={300} /></g>;
const Lock: React.FC<{ x: number; y: number; s?: number; o?: number; col?: string }> = ({ x, y, s = 1, o = 1, col = C.peach }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><path d="M-22,-4 L-22,-30 A22 22 0 0 1 22,-30 L22,-4" fill="none" stroke="#fff" strokeWidth={4} /><rect x={-36} y={-6} width={72} height={56} rx={10} fill="rgba(4,9,13,0.6)" stroke={col} strokeWidth={3} /><circle cy={20} r={6} fill={col} /></g>;

// ═════════ data → days → split. Calendar lattice: 3,291 day-dots in 7 rows (weekday) × 471 columns; price path above (dotted, log-ish).
const LX0 = 200, LX1 = 1720, LY0 = 690, ROWH = 11, NCOL = Math.ceil(SRC.bars / 7);
const dayXY = (i: number) => [LX0 + ((LX1 - LX0) * Math.floor(i / 7)) / (NCOL - 1), LY0 + (i % 7) * ROWH] as const;
const SPLITX = LX0 + ((LX1 - LX0) * SRC.searchBars) / SRC.bars;
const PRICE = BTC_PATH.map((v, i) => [lerp(LX0, LX1, i / (BTC_PATH.length - 1)), lerp(630, 230, v)] as const);
const dotsPath = (pts: (readonly [number, number])[], from = 0, to = pts.length) => { let d = ""; for (let i = from; i < to; i++) d += `M${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)}h0`; return d; };
const latPath = (from: number, to: number) => { let d = ""; for (let i = from; i < to; i++) { const [x, y] = dayXY(i); d += `M${x.toFixed(1)},${y}h0`; } return d; };
const LAT_ALL = latPath(0, SRC.bars), LAT_SEE = latPath(0, SRC.searchBars), LAT_VAULT = latPath(SRC.searchBars, SRC.bars);
const PSPLIT = PRICE.findIndex(([x]) => x >= SPLITX);
const CANDLES = [[0.3, 0.55, 0.2, 0.7, 1], [0.55, 0.45, 0.35, 0.6, 0], [0.45, 0.6, 0.4, 0.7, 1], [0.6, 0.75, 0.5, 0.85, 1], [0.75, 0.62, 0.55, 0.8, 0]] as const;
export const DaysLattice: React.FC<{ t: number; bEvery: number; bCandle: number; b17: number; b26: number; bDays: number; bNum: number; bSplit: number; bSeven: number }> = ({ t, bEvery, bCandle, b17, b26, bDays, bNum, bSplit, bSeven }) => {
  const e = rp(t, 0, 0.4); const dr = rp(t, bEvery - 0.3, 1.6, EIO); const cd = rp(t, bCandle, 0.4) * (1 - rp(t, bDays - 0.3, 0.4)); const dy = rp(t, bDays, 0.3);
  const cnt = rp(t, bDays, bNum - bDays, (x) => x); const lit = Math.round(SRC.bars * cnt); const sp = rp(t, bSplit, 0.6, EIO); const sv = rp(t, bSeven, 0.4);
  const nP = Math.round(PRICE.length * dr); const li = 140; const [lx, ly] = PRICE[li];
  return <SV>
    {[230, 330, 430, 530, 630].map((y) => <path key={y} d={`M${LX0},${y} H${LX1}`} stroke={W(0.1)} strokeWidth={1.6} strokeDasharray="1 11" strokeLinecap="round" opacity={e} />)}
    {/* price path (dotted) */}
    <path d={dotsPath(PRICE, 0, sp > 0 ? Math.min(nP, PSPLIT) : nP)} stroke={sp > 0 ? POS : "#fff"} strokeOpacity={0.9} strokeWidth={4.5} strokeLinecap="round" />
    {sp > 0 && <path d={dotsPath(PRICE, PSPLIT, nP)} stroke={C.peach} strokeOpacity={1 - 0.55 * sp} strokeWidth={4.5} strokeLinecap="round" />}
    {/* calendar lattice */}
    <path d={LAT_ALL} stroke={W(0.16)} strokeWidth={3} strokeLinecap="round" opacity={e} />
    {dy > 0 && <path d={latPath(0, Math.min(lit, SRC.searchBars))} stroke={sp > 0 ? POS : "#fff"} strokeOpacity={0.75} strokeWidth={3} strokeLinecap="round" />}
    {dy > 0 && lit > SRC.searchBars && <path d={latPath(SRC.searchBars, lit)} stroke={sp > 0 ? C.peach : "#fff"} strokeOpacity={0.75} strokeWidth={3} strokeLinecap="round" />}
    {/* candle loupe */}
    {cd > 0 && <g opacity={cd}>
      <circle cx={lx} cy={ly} r={22} fill="none" stroke={W(0.7)} strokeWidth={1.5} />
      <line x1={lx + 16} y1={ly - 16} x2={lx + 110} y2={ly - 110} stroke={W(0.5)} strokeWidth={1.2} />
      <circle cx={lx + 200} cy={ly - 200} r={110} fill="rgba(4,9,13,0.75)" stroke={W(0.7)} strokeWidth={2} />
      {CANDLES.map(([o, c, lo, hi, up], k) => { const x = lx + 128 + k * 36, Y = (v: number) => ly - 200 + 70 - v * 140; return <g key={k}><line x1={x} x2={x} y1={Y(hi)} y2={Y(lo)} stroke={up ? POS : NEG} strokeWidth={2} /><rect x={x - 9} y={Y(Math.max(o, c))} width={18} height={Math.max(4, Math.abs(o - c) * 140)} rx={2} fill={up ? POS : NEG} /></g>; })}
    </g>}
    <Tx x={LX0} y={810} s="Aug 2017" size={30} a="start" c={W(0.8)} o={rp(t, b17, 0.4)} />
    <Tx x={LX1} y={810} s="Aug 2026" size={30} a="end" c={W(0.8)} o={rp(t, b26, 0.4)} />
    {/* the count */}
    <g opacity={dy * (1 - sp)}><Tx x={960} y={170} s={fmt(lit)} size={120} w={300} /><Pill x={1200} y={130} s="days" size={26} /></g>
    {/* split 2,561 | 730 */}
    {sp > 0 && <>
      <line x1={SPLITX} x2={SPLITX} y1={150} y2={780} stroke={C.peach} strokeWidth={2.5} opacity={sp} />
      <Burst t={t} at={bSplit} cx={SPLITX} cy={470} r0={20} r1={300} />
      <g opacity={sv}><Tx x={(LX0 + SPLITX) / 2} y={170} s={fmt(SRC.searchBars)} size={110} c={POS} w={300} /><Pill x={(LX0 + SPLITX) / 2} y={228} s="Claude sees" size={26} /></g>
      <Lock x={(SPLITX + LX1) / 2 - 70} y={130} s={0.75} o={sp} />
      <Tx x={(SPLITX + LX1) / 2 + 40} y={170} s={`${SRC.holdBars}`} size={60} c={C.peach} w={300} o={sp} />
    </>}
  </SV>;
};

// ═════════ vault — the 730 day-dots fly from the lattice into the Vault's tick ring; "730 days" lands; the Vault locks on "vault".  b730, bLock
const VC = { x: 1220, y: 470, R: 250 };
const FLY = Array.from({ length: SRC.holdBars }, (_, k) => { const [x0, y0] = dayXY(SRC.searchBars + k); const a = -Math.PI / 2 + (k / SRC.holdBars) * Math.PI * 2; const r = VC.R + 22; return [x0, y0, VC.x + r * Math.cos(a), VC.y + r * Math.sin(a)] as const; });
export const IntoVault: React.FC<{ t: number; b730: number; bLock: number }> = ({ t, b730, bLock }) => {
  const n = rp(t, b730, 0.35); let d = ""; for (let k = 0; k < FLY.length; k++) { const u = rp(t, (k / FLY.length) * 0.5, 0.6, EIO); if (u >= 1) continue; const [x0, y0, x1, y1] = FLY[k]; const x = lerp(x0, x1, u), y = lerp(y0, y1, u) - Math.sin(u * Math.PI) * 120; d += `M${x.toFixed(1)},${y.toFixed(1)}h0`; }
  return <SV>
    <VaultLock t={t} lock={bLock} cx={VC.x} cy={VC.y} R={VC.R} pre={0} />
    <path d={d} stroke={C.peach} strokeWidth={3.2} strokeLinecap="round" />
    <Burst t={t} at={0.02} cx={VC.x} cy={VC.y} r0={VC.R} r1={VC.R + 240} />
    <g opacity={n} transform={`translate(0,${(1 - n) * 20})`}>
      <Tx x={460} y={500} s={`${SRC.holdBars}`} size={150} w={300} c={C.peach} />
      <Pill x={460} y={572} s="days" size={28} />
    </g>
    <Burst t={t} at={bLock} cx={VC.x} cy={VC.y} r0={VC.R + 40} r1={VC.R + 300} col={C.peach} w={3.5} />
  </SV>;
};

// ═════════ checks — a single result (gold dot) inside three gated rings; on "pass" the gates align and a ray escapes.  bSingle, bThree, bPass
export const ThreeRings: React.FC<{ t: number; bSingle: number; bThree: number; bPass: number }> = ({ t, bSingle, bThree, bPass }) => {
  const cx = 960, cy = 480; const al = rp(t, bPass, 0.9, EIO); const R = [150, 235, 320];
  return <SV>
    <circle cx={cx} cy={cy} r={380} fill="none" stroke={W(0.08)} strokeDasharray="2 9" />
    <g opacity={rp(t, bSingle, 0.35)}><circle cx={cx} cy={cy} r={12} fill={GOLD} /><circle cx={cx} cy={cy} r={28 + 4 * Math.sin(t * 5)} fill="none" stroke={GOLD} strokeWidth={1.5} /></g>
    {R.map((r, i) => { const a = rp(t, bThree + i * 0.18, 0.5, EIO); if (a <= 0) return null; const gap = 0.34; const free = (i + 1) * 1.7 + t * (0.5 - i * 0.2); const g0 = lerp(free, -Math.PI / 2, al);
      return <g key={i} opacity={a}>{glowPath(arcD(cx, cy, r, g0 + gap / 2, g0 + gap / 2 + (Math.PI * 2 - gap) * a), i === 1 ? C.peach : "#fff", 2.2)}
        <path d={tickRing(cx, cy, r + 8, 96, 5, 8, 10, g0)} stroke={W(0.25)} strokeWidth={1} />
        <Tx x={cx + (r + 38) * Math.cos(g0 + gap / 2 + 0.15)} y={cy + (r + 38) * Math.sin(g0 + gap / 2 + 0.15) + 10} s={`${i + 1}`} size={28} c={C.peach} /></g>; })}
    {al > 0.95 && glowPath(`M${cx},${cy - 20} V${cy - 20 - 400 * rp(t, bPass + 0.9, 0.4)}`, GOLD, 2.5)}
  </SV>;
};

// ═════════ look — "no peeking at the future": the path is drawn only up to the moving cursor; a sight-ray hits the wall at "now".  bNo, bFut
export const NoPeek: React.FC<{ t: number; bNo: number; bFut: number }> = ({ t, bNo, bFut }) => {
  const e = rp(t, 0, 0.4); const cur = lerp(760, 1080, rp(t, 0, 2.4, (x) => x)); const P = PRICE.filter(([x]) => x <= cur); const [hx, hy] = P[P.length - 1];
  const ray = rp(t, bNo, 0.4); const fut = rp(t, bFut, 0.4);
  let hatch = ""; for (let x = -400; x < 1720; x += 26) hatch += `M${x},${780}L${x + 560},${220}`;
  return <SV>
    <defs><clipPath id="c1np"><rect x={cur + 6} y={220} width={1720 - cur} height={560} /></clipPath></defs>
    <Tx x={260} y={190} s="1" size={90} c={C.peach} w={300} o={e} />
    <path d={dotsPath(PRICE.filter(([x]) => x <= cur))} stroke="#fff" strokeWidth={4.5} strokeLinecap="round" opacity={e} />
    <g clipPath="url(#c1np)" opacity={e}><path d={hatch} stroke={W(0.09)} strokeWidth={1.2} /></g>
    {glowPath(`M${cur},${220} V${780}`, C.peach, 2.5, e)}
    <circle cx={hx} cy={hy} r={9} fill={C.peach} opacity={e} />
    {ray > 0 && <g><path d={`M${hx + 14},${hy} H${cur - 4}`} stroke={W(0.7)} strokeWidth={2} strokeDasharray="3 6" />
      <g transform={`translate(${cur + 34},${hy}) scale(${ray})`}>{glowPath("M-14,-14 L14,14 M14,-14 L-14,14", NEG, 4)}</g>
      <circle cx={cur} cy={hy} r={20 + 60 * c01((t - bNo - 0.3) / 0.6)} fill="none" stroke={NEG} strokeWidth={2} opacity={1 - c01((t - bNo - 0.3) / 0.6)} /></g>}
    <Pill x={cur + 70} y={250} s="now" size={26} o={e} />
    <Pill x={1460} y={500} s="future" size={30} o={fut} bg="rgba(255,255,255,0.18)" fg="#fff" />
  </SV>;
};

// ═════════ look/nine — 3 strategy families × 3 timestamps = 9 checks; on "nine" all light mint, 9/9 lands.  bFam, bStamp, bEach, bNine
const FAM = ["momentum", "mean reversion", "breakout"];
const famCurve = (k: number, y: number) => Array.from({ length: 61 }, (_, i) => { const u = i / 60; const x = lerp(640, 1400, u);
  const v = k === 0 ? -u * 50 + 6 * Math.sin(u * 30) : k === 1 ? 30 * Math.sin(u * 14) : (u < 0.55 ? 8 * Math.sin(u * 40) : -44 + 6 * Math.sin(u * 40)); return [x, y + v] as const; });
export const Lattice9: React.FC<{ t: number; bFam: number; bStamp: number; bEach: number; bNine: number }> = ({ t, bFam, bStamp, bEach, bNine }) => {
  const xs = [800, 1020, 1240], ys = [320, 480, 640];
  return <SV>
    {ys.map((y, k) => { const a = rp(t, bFam + k * 0.2, 0.45); return <g key={k} opacity={a}>
      <Tx x={580} y={y + 10} s={FAM[k]} size={30} a="end" c={W(0.85)} />
      {glowPath(pl(famCurve(k, y), a), k === 1 ? C.peach : W(0.55), 1.6)}
      <line x1={640} x2={1400} y1={y} y2={y} stroke={W(0.08)} strokeWidth={1} /></g>; })}
    {xs.map((x, k) => { const a = rp(t, bStamp + k * 0.2, 0.45); return <g key={k} opacity={a}>
      <line x1={x} x2={x} y1={240} y2={720} stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="3 7" />
      <circle cx={x} cy={210} r={16} fill="none" stroke={W(0.7)} strokeWidth={1.6} /><path d={`M${x},${200} V${210} L${x + 8},${215}`} stroke="#fff" strokeWidth={1.6} fill="none" />
      <Tx x={x} y={770} s={`t${k + 1}`} size={28} c={W(0.6)} /></g>; })}
    {ys.flatMap((y, r) => xs.map((x, c) => { const a = rp(t, Math.max(bFam, bStamp) + 0.4 + (r * 3 + c) * 0.03, 0.3); const ok = rp(t, bNine + (r * 3 + c) * 0.04, 0.25); const scan = t > bEach && t < bNine ? 0.5 + 0.5 * Math.sin((t - bEach) * 12 - (r * 3 + c)) : 0;
      return <g key={`${r}${c}`} opacity={a}>
        <circle cx={x} cy={y} r={26} fill="rgba(4,9,13,0.8)" stroke={ok > 0 ? POS : W(0.5 + 0.4 * scan)} strokeWidth={ok > 0 ? 3 : 1.6} />
        {ok > 0 && <path d={`M${x - 11},${y + 1} L${x - 3},${y + 9} L${x + 12},${y - 8}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={ok} />}
      </g>; }))}
    <Burst t={t} at={bNine} cx={1020} cy={480} r0={60} r1={460} col={POS} />
    <g opacity={rp(t, bNine, 0.25)}><Tx x={1640} y={520} s={SRC.lookahead} size={130} c={POS} w={300} /></g>
  </SV>;
};

// ═════════ cost — every trade pays a coral toll notch; "10 bps" lands.  bEvery, bTen
const TR = [0.06, 0.13, 0.2, 0.28, 0.36, 0.43, 0.51, 0.6, 0.68, 0.76, 0.84, 0.92];
export const Toll: React.FC<{ t: number; bEvery: number; bTen: number }> = ({ t, bEvery, bTen }) => {
  const e = rp(t, 0, 0.4); const d = rp(t, 0.1, 1.2, EIO); const P = PRICE.map(([x, y]) => [x, lerp(470, y, 0.7) + 40] as const);
  return <SV>
    <Tx x={260} y={190} s="2" size={90} c={C.peach} w={300} o={e} />
    {glowPath(pl(P, d), "#fff", 2.2)}
    {TR.map((u, k) => { const a = rp(t, bEvery + k * 0.07, 0.3); if (a <= 0) return null; const i = Math.round(u * (P.length - 1)); const [x, y] = P[i];
      return <g key={k} opacity={a}><line x1={x} x2={x} y1={y - 26} y2={y + 26} stroke={W(0.5)} strokeWidth={1.2} /><circle cx={x} cy={y} r={7} fill={k % 2 ? "#fff" : POS} />
        <path d={arcD(x, y + 54, 13, Math.PI, Math.PI * 2)} fill={NEG} opacity={0.9} /><line x1={x} x2={x} y1={y + 26} y2={y + 41} stroke={NEG} strokeWidth={1.4} /></g>; })}
    <g opacity={rp(t, bTen, 0.3)}><Tx x={960} y={200} s={`${SRC.costBps} bps`} size={120} c={NEG} w={300} /><Pill x={960} y={256} s="every trade" size={26} /></g>
    <Burst t={t} at={bTen} cx={960} cy={160} r0={40} r1={300} col={NEG} />
  </SV>;
};

// ═════════ bite — with costs (mint, 1.07) vs costs off (white dashed, 1.13); the gap between them fills coral = the bite.  bOff, bSharpe, b107, b113, bBite
const EQ = (() => { const out: number[] = []; let y = 0; for (let i = 0; i <= 90; i++) { const u = i / 90; y = 0.9 * u + 0.08 * Math.sin(u * 17) + 0.05 * Math.sin(u * 41); out.push(y); } return out; })();
export const Bite: React.FC<{ t: number; bOff: number; bSharpe: number; b107: number; b113: number; bBite: number }> = ({ t, bOff, bSharpe, b107, b113, bBite }) => {
  const X = (i: number) => lerp(260, 1400, i / 90); const A = EQ.map((v, i) => [X(i), 700 - v * 420] as const); const of = rp(t, bOff, 1.0, EIO);
  const B = EQ.map((v, i) => [X(i), 700 - v * 420 - (i / 90) * 70 * of] as const); const bt = rp(t, bBite, 0.5);
  const wedge = pl(B) + A.slice().reverse().map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join("") + "Z";
  const ea = A[90], eb = B[90];
  return <SV>
    {[280, 420, 560, 700].map((y) => <line key={y} x1={240} x2={1420} y1={y} y2={y} stroke={W(0.07)} />)}
    {bt > 0 && <path d={wedge} fill={NEG} opacity={0.32 * bt} />}
    {of > 0 && <path d={pl(B)} fill="none" stroke="#fff" strokeWidth={2.4} strokeDasharray="6 7" opacity={0.85} />}
    {glowPath(pl(A, rp(t, 0, 0.8, EIO)), POS, 3)}
    <circle cx={ea[0]} cy={ea[1]} r={8} fill={POS} opacity={rp(t, 0.6, 0.3)} />
    {of > 0 && <circle cx={eb[0]} cy={eb[1]} r={8} fill="#fff" />}
    <Pill x={1640} y={170} s="Sharpe" size={28} o={rp(t, bSharpe, 0.35)} />
    <g opacity={rp(t, b113, 0.3)}><Tx x={1640} y={eb[1] - 10} s={SRC.sharpeNoCost.toFixed(2)} size={96} w={300} /><Tx x={1640} y={eb[1] + 34} s="costs off" size={28} c={W(0.6)} /></g>
    <g opacity={rp(t, b107, 0.3)}><Tx x={1640} y={ea[1] + 80} s={SRC.sharpeCost.toFixed(2)} size={96} c={POS} w={300} /><Tx x={1640} y={ea[1] + 124} s="with costs" size={28} c={W(0.6)} /></g>
    {bt > 0 && <g transform={`translate(${eb[0] + 90},${(ea[1] + eb[1]) / 2})`} opacity={bt}>{[0, 1, 2].map((k) => <path key={k} d={arcD(0, -24 + k * 24, 12, Math.PI / 2, Math.PI * 1.5)} fill="none" stroke={NEG} strokeWidth={3} />)}</g>}
    <Burst t={t} at={bBite} cx={(ea[0] + 1640) / 2} cy={(ea[1] + eb[1]) / 2} r0={30} r1={220} col={NEG} />
  </SV>;
};

// ═════════ guard — the search dot wanders, drifts toward the vault and is repelled at the guard ring with a coral spark on "throws".  bGuard, bTouch, bThrow, bErr
export const Guard: React.FC<{ t: number; bGuard: number; bTouch: number; bThrow: number; bErr: number }> = ({ t, bGuard, bTouch, bThrow, bErr }) => {
  const vx = 1280, vy = 480, R = 210, G = R + 110; const gd = rp(t, bGuard, 0.5);
  const wx = 520 + 160 * Math.sin(t * 1.3) + 60 * Math.sin(t * 3.1), wy = 480 + 130 * Math.sin(t * 1.7 + 1) + 40 * Math.cos(t * 2.3);
  const hit = [vx - G, vy] as const; const app = rp(t, bTouch, bThrow - bTouch, EIO); const back = rp(t, bThrow, 0.8, (x) => 1 - Math.pow(1 - x, 3));
  const px = back > 0 ? lerp(hit[0] - 14, 600, back) : lerp(wx, hit[0] - 14, app), py = back > 0 ? lerp(hit[1], 470, back) : lerp(wy, hit[1], app);
  const fl = t >= bThrow ? c01(1 - (t - bThrow) / 0.9) : 0;
  return <SV>
    <Tx x={260} y={190} s="3" size={90} c={C.peach} w={300} />
    <Vault t={t + 1} cx={vx} cy={vy} R={R} />
    <circle cx={vx} cy={vy} r={G} fill="none" stroke={C.peach} strokeWidth={1.5 + 1.5 * gd} strokeDasharray="3 9" opacity={0.3 + 0.6 * gd} />
    <path d={tickRing(vx, vy, G + 6, 120, 8, 10, 16, t * 0.08)} stroke={PE(0.5)} strokeWidth={1} opacity={gd} />
    <circle cx={px} cy={py} r={11} fill={GOLD} /><circle cx={px} cy={py} r={24} fill="none" stroke={GOLD} strokeWidth={1.5} opacity={0.6} />
    {fl > 0 && <g>
      {Array.from({ length: 14 }, (_, k) => { const a = Math.PI + (k / 13 - 0.5) * 2.2; const r0 = 10 + 120 * (1 - fl), r1 = r0 + 30 * fl; return <line key={k} x1={hit[0] + r0 * Math.cos(a)} y1={hit[1] + r0 * Math.sin(a)} x2={hit[0] + r1 * Math.cos(a)} y2={hit[1] + r1 * Math.sin(a)} stroke={NEG} strokeWidth={2.5} strokeLinecap="round" opacity={fl} />; })}
      <path d={arcD(vx, vy, G, Math.PI - 0.35, Math.PI + 0.35)} fill="none" stroke={NEG} strokeWidth={6} opacity={fl} />
    </g>}
    <Burst t={t} at={bThrow} cx={hit[0]} cy={hit[1]} r0={10} r1={220} col={NEG} />
    <Pill x={hit[0] - 20} y={hit[1] - 150} s="Error" size={30} o={rp(t, bErr, 0.3)} bg={NEG} />
  </SV>;
};

// ═════════ static — a second proof: beside the spinning (runtime) ring, a second ring that does not move; "static" freezes it.  bSecond, bStatic
export const Proof2: React.FC<{ t: number; bSecond: number; bStatic: number }> = ({ t, bSecond, bStatic }) => {
  const a = rp(t, bSecond, 0.5); const st = rp(t, bStatic, 0.6, EIO); const rot2 = (1 - st) * t * 1.2 + st * 0;
  return <SV>
    <circle cx={640} cy={470} r={190} fill="none" stroke={W(0.35)} strokeWidth={1.5} />
    <path d={tickRing(640, 470, 198, 90, 8, 15, 18, t * 1.2)} stroke={W(0.5)} strokeWidth={1.1} />
    <path d={arcD(640, 470, 170, t * 1.2, t * 1.2 + 1.2)} fill="none" stroke={TEAL} strokeWidth={3} />
    <Tx x={640} y={500} s="1" size={90} c={W(0.6)} w={300} />
    <g opacity={a}>
      <circle cx={1280} cy={470} r={190} fill="none" stroke={C.peach} strokeWidth={2} />
      <path d={tickRing(1280, 470, 198, 90, 8, 15, 18, rot2)} stroke={PE(0.8)} strokeWidth={1.2} />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={1280} cy={470} r={150 - k * 28} fill="none" stroke={W(0.18 + 0.15 * st)} strokeWidth={1} strokeDasharray={st > 0.5 ? undefined : "3 6"} />)}
      <Tx x={1280} y={500} s="2" size={90} c={C.peach} w={300} />
    </g>
    <Pill x={1280} y={730} s="static" size={30} o={st} />
    <Burst t={t} at={bStatic} cx={1280} cy={470} r0={190} r1={380} />
  </SV>;
};

// ═════════ notebook scanner — cells stack in; a scan bar reads every cell (mint ticks); the vault-data cell is refused (coral); the build is blocked.
//  bBook, bScan, bRefuse, bRaw, bAny
const CELLS = [[0.8, 0.55, 0.7], [0.6, 0.85], [0.75, 0.5, 0.65, 0.4], [0.9, 0.6], [0.55, 0.8, 0.45], [0.7, 0.5], [0.85, 0.6, 0.7]];
export const Scanner: React.FC<{ t: number; bBook: number; bScan: number; bRefuse: number; bRaw: number; bAny: number }> = ({ t, bBook, bScan, bRefuse, bRaw, bAny }) => {
  const x0 = 620, w = 560; let y = 150; const geo = CELLS.map((c) => { const h = 34 + c.length * 18; const g = { y, h }; y += h + 16; return g; });
  const yEnd = y; const sc1 = rp(t, bScan, 1.6, (x) => x); const sc2 = rp(t, bAny, 0.9, (x) => x); const scanY = sc2 > 0 && sc2 < 1 ? lerp(140, yEnd, sc2) : lerp(140, yEnd, sc1);
  const showScan = (t > bScan && sc1 < 1) || (sc2 > 0 && sc2 < 1); const BAD = 4; const ref = rp(t, bRefuse, 0.35); const raw = rp(t, bRaw, 0.4);
  return <SV>
    {geo.map((g, k) => { const a = rp(t, bBook + k * 0.09, 0.35); const read = scanY > g.y + g.h / 2 && t > bScan; const bad = k === BAD && raw > 0;
      return <g key={k} opacity={a} transform={`translate(${(1 - a) * -40},0)`}>
        <rect x={x0} y={g.y} width={w} height={g.h} rx={12} fill="rgba(4,9,13,0.55)" stroke={bad ? NEG : read ? PE(0.6) : W(0.3)} strokeWidth={bad ? 2.5 : 1.4} />
        <Tx x={x0 - 24} y={g.y + g.h / 2 + 9} s={`[${k + 1}]`} size={26} a="end" c={W(0.4)} />
        {CELLS[k].map((l, j) => <line key={j} x1={x0 + 28 + (j % 2) * 24} x2={x0 + 28 + (j % 2) * 24 + (w - 140) * l} y1={g.y + 26 + j * 18} y2={g.y + 26 + j * 18} stroke={bad ? PE(0.5) : W(0.35)} strokeWidth={6} strokeLinecap="round" />)}
        {bad && <g transform={`translate(${x0 + w - 70},${g.y + g.h / 2})`}><circle r={22} fill="none" stroke={NEG} strokeWidth={2} /><path d={tickRing(0, 0, 24, 36, 6)} stroke={NEG} strokeWidth={1.2} /><path d={arcD(0, 0, 14, -Math.PI / 2, Math.PI * 0.14)} fill="none" stroke={NEG} strokeWidth={3} /></g>}
        {read && !bad && <path d={`M${x0 + w + 22},${g.y + g.h / 2} l8,8 l16,-16`} fill="none" stroke={POS} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />}
        {read && k === BAD && !bad && <circle cx={x0 + w + 34} cy={g.y + g.h / 2} r={5} fill={W(0.5)} />}
      </g>; })}
    {showScan && <g>{glowPath(`M${x0 - 40},${scanY} H${x0 + w + 40}`, C.peach, 2.5)}<rect x={x0 - 40} y={scanY - 40} width={w + 80} height={40} fill={C.peach} opacity={0.06} /></g>}
    {/* the build: an arrow to the right, blocked on "refuses" */}
    <g opacity={rp(t, bScan + 0.6, 0.4)}>
      <path d={`M${x0 + w + 80},${470} H${1560}`} stroke={W(0.45)} strokeWidth={2} strokeDasharray="4 8" />
      <path d={`M1550,452 L1572,470 L1550,488`} fill="none" stroke={W(0.6)} strokeWidth={2.5} />
      <rect x={1600} y={400} width={110} height={140} rx={14} fill="none" stroke={W(0.5)} strokeWidth={2} />
      {[0, 1, 2].map((k) => <line key={k} x1={1622} x2={1688 - k * 12} y1={440 + k * 30} y2={440 + k * 30} stroke={W(0.35)} strokeWidth={5} strokeLinecap="round" />)}
    </g>
    {ref > 0 && <g transform={`translate(1440,470) scale(${ref})`}><circle r={42} fill="rgba(4,9,13,0.85)" stroke={NEG} strokeWidth={4} /><line x1={-28} y1={28} x2={28} y2={-28} stroke={NEG} strokeWidth={5} strokeLinecap="round" /></g>}
    <Burst t={t} at={bRefuse} cx={1440} cy={470} r0={40} r1={240} col={NEG} />
    {raw > 0 && <path d={`M${x0 + w + 4},${geo[BAD].y + geo[BAD].h / 2} Q${1330},${geo[BAD].y + 40} 1410,${505}`} fill="none" stroke={NEG} strokeWidth={1.6} strokeDasharray="3 7" opacity={raw} />}
  </SV>;
};

// ═════════ belt, suspenders, and a second belt — a small locked vault wrapped by a belt ring, two crossing suspender arcs, and a second (gold) belt that springs on.
//  bSusp, bSecond
export const Belts: React.FC<{ t: number; bSusp: number; bSecond: number }> = ({ t, bSusp, bSecond }) => {
  const cx = 960, cy = 470; const b1 = rp(t, 0, 0.5, EIO); const su = rp(t, bSusp, 0.6, EIO); const b2 = rp(t, bSecond, 0.7, (x) => 1 - Math.pow(1 - x, 3) * Math.cos(x * 9)); const wob = Math.sin(t * 4) * 0.03;
  const belt = (rx: number, ry: number, rot: number, col: string, k: number) => <g transform={`rotate(${rot} ${cx} ${cy}) translate(${cx},${cy}) scale(${k}) translate(${-cx},${-cy})`}>
    {glowPath(`M${cx - rx},${cy} A${rx} ${ry} 0 1 1 ${cx + rx},${cy} A${rx} ${ry} 0 1 1 ${cx - rx},${cy}`, col, 3)}
    <ellipse cx={cx} cy={cy} rx={rx - 14} ry={ry - 8} fill="none" stroke={col} strokeOpacity={0.35} strokeWidth={1} strokeDasharray="2 6" />
    <rect x={cx - 30} y={cy + ry - 22} width={60} height={44} rx={8} fill="rgba(4,9,13,0.85)" stroke={col} strokeWidth={3} /><line x1={cx} x2={cx + 18} y1={cy + ry} y2={cy + ry} stroke={col} strokeWidth={3} /></g>;
  return <SV>
    <Vault t={t + 1} cx={cx} cy={cy} R={150} o={0.85} />
    <g opacity={b1}>{belt(380, 120, -8 + wob * 30, C.peach, 0.9 + 0.1 * b1)}</g>
    {su > 0 && <g opacity={su}>{[-1, 1].map((k) => <g key={k}>{glowPath(`M${cx + k * 150},${cy - 100} C${cx + k * 190},${cy - 100 - 140 * su} ${cx + k * 120},${cy - 100 - 260 * su} ${cx + k * 150},${cy - 100 - 330 * su}`, POS, 2.6)}<circle cx={cx + k * 150} cy={cy - 100} r={7} fill={POS} /></g>)}</g>}
    {b2 > 0 && <g opacity={c01(b2 * 2)}>{belt(420, 150, 12 - wob * 30, GOLD, b2)}</g>}
    <Burst t={t} at={bSecond} cx={cx} cy={cy} r0={300} r1={560} col={GOLD} />
  </SV>;
};

// ═════════ but — the locked vault dims; three mint check badges orbit it; the one place: a small coral memory arc over the first 32%; Claude; no code.
//  bNone, bPlace, bModel, bCode
export const OnePlace: React.FC<{ t: number; bNone: number; bPlace: number; bModel: number; bCode: number }> = ({ t, bNone, bPlace, bModel, bCode }) => {
  const cx = 960, cy = 470, R = 250; const dim = 1 - 0.6 * rp(t, 0.3, 1.0); const nb = rp(t, bNone, 0.5); const pl2 = rp(t, bPlace, 1.0, EIO); const md = rp(t, bModel, 0.5);
  const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * (SRC.knownPct / 100);
  const am = (a0 + a1) / 2, mx = cx + (R + 150) * Math.cos(am), my = cy + (R + 150) * Math.sin(am);
  return <>
    <SV>
      <Vault t={t + 1} cx={cx} cy={cy} R={R} o={dim} />
      {[0, 1, 2].map((k) => { const a = Math.PI * 0.55 + k * 0.5 + t * 0.15; const r = R + 120; const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        return <g key={k} opacity={nb}><circle cx={x} cy={y} r={24} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={2.5} /><path d={`M${x - 10},${y + 1} L${x - 3},${y + 8} L${x + 11},${y - 7}`} fill="none" stroke={POS} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
      {pl2 > 0 && glowPath(arcD(cx, cy, R + 70, a0, a0 + (a1 - a0) * pl2 + 0.001), NEG, 4)}
      {pl2 > 0 && <circle cx={cx + (R + 70) * Math.cos(a0)} cy={cy + (R + 70) * Math.sin(a0)} r={7} fill={NEG} />}
      <Burst t={t} at={bPlace} cx={cx + (R + 70) * Math.cos(am)} cy={cy + (R + 70) * Math.sin(am)} r0={10} r1={160} col={NEG} />
      <CodeGlyph x={mx + 150} y={my + 120} s={0.42} o={rp(t, bCode, 0.4) * 0.9} strike={rp(t, bCode + 0.3, 0.4)} />
    </SV>
    <Mark slug="claude" x={mx} y={my} h={60} color o={md} />
  </>;
};
