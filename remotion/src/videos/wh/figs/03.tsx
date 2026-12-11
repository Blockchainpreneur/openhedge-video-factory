// WH v1 · 03_insider — Test 1, the legend. 10 Oct 2025 day ring; 100% tariff ring US → China; the crash (coral) and the shorts (mint mirror);
// CoinDesk $192M (192 tick ring); the "insider" stamp; the unnamed owner (blank monogram, 0xb317…83ae, reports that disagree);
// his account as the Cliff (+$156M mid-Jan 2026 → −$195M on ETH); ≈ $0.5B liquidated; last trade 31 Jan; empty account; −$128.9M;
// 1 of 44,381 → the very bottom; a shelf life of one crash; 40× ring; James Wynn (monogram JW) −$23.4M; two stories → everybody.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { TEAL, LILAC } from "../../gpt2/hooks";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, Strike, slam } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, WalletField, Cliff, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { MINUS, Ptr } from "./01";

const WALLET = "0xb317…83ae";

/** Thin wallet glyph: ring + inner dot + address label. */
const WalletDot: React.FC<{ x: number; y: number; e?: number; c?: string; label?: boolean; r?: number }> = ({ x, y, e = 1, c = GOLD, label = true, r = 12 }) =>
  <g opacity={e}><circle cx={x} cy={y} r={r} fill={c} /><circle cx={x} cy={y} r={r * 2.2} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={1.6} />
    {label && <Lb x={x} y={y + r * 2.2 + 38} s={WALLET} size={28} c={W(0.8)} />}</g>;

// ── date · October as a 31-day ring; day 10 lights gold on "tenth"; "2025" on "twenty-five".
export const DateRing: React.FC<{ t: number; bDay: number; bYear: number }> = ({ t, bDay, bYear }) => {
  const cx = 960, cy = 450, r = 280; const d = rp(t, bDay, 0.4);
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 50} t={t} n={120} major={10} o={0.35} e={rp(t, 0, 0.7)} />
    {Array.from({ length: 31 }, (_, i) => { const a = -Math.PI / 2 + (i / 31) * Math.PI * 2; const e = rp(t, i * 0.02, 0.3); const hit = i === 9 && d > 0; const pass = i < 9 && t > bDay;
      const [x0, y0] = Ptr(cx, cy, r, a), [x1, y1] = Ptr(cx, cy, r - (hit ? 70 : 26), a);
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={hit ? GOLD : pass ? W(0.85) : W(0.35)} strokeWidth={hit ? 5 : 2} strokeLinecap="round" opacity={e} />; })}
    {d > 0 && <><Glow d={`M${cx},${cy - r} A${r},${r} 0 0 1 ${Ptr(cx, cy, r, -Math.PI / 2 + (9 / 31) * Math.PI * 2)[0]},${Ptr(cx, cy, r, -Math.PI / 2 + (9 / 31) * Math.PI * 2)[1]}`} c={GOLD} sw={2.6} e={d} />
      <Rings x={Ptr(cx, cy, r, -Math.PI / 2 + (9 / 31) * Math.PI * 2)[0]} y={Ptr(cx, cy, r, -Math.PI / 2 + (9 / 31) * Math.PI * 2)[1]} t={t} at={bDay} c={GOLD} R={120} n={2} /></>}
    <Big x={cx} y={cy + 20} s="10 Oct" size={120} c={d > 0 ? "#fff" : W(0.6)} />
    <g opacity={rp(t, bYear, 0.3)}><Lb x={cx} y={cy + 90} s="2025" size={44} c={GOLD} w={300} /></g>
  </Svg>;
};

// ── tar · US → China: a ring fills 0 → 100% (lands on "percent"); "tariffs" pill; "China" pill.
export const Tariff: React.FC<{ t: number; bLand: number; bTar: number; bChina: number }> = ({ t, bLand, bTar, bChina }) => {
  const cx = 960, cy = 450, r = 220; const v = count(t, 0.1, bLand - 0.1, SRC.tariffPct); const e = v / 100; const ch = rp(t, bChina, 0.4);
  return <Svg>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.15)} strokeWidth={10} />
    {Array.from({ length: 100 }, (_, i) => { const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; const on = i < v; const [x0, y0] = Ptr(cx, cy, r + 18, a), [x1, y1] = Ptr(cx, cy, r + (i % 10 ? 30 : 44), a);
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={on ? NEG : W(0.25)} strokeWidth={i % 10 ? 1.4 : 2.2} />; })}
    {e > 0 && <Glow d={`M${cx},${cy - r} A${r},${r} 0 ${e > 0.5 ? 1 : 0} 1 ${Ptr(cx, cy, r, -Math.PI / 2 + Math.min(e, 0.9999) * Math.PI * 2)[0]},${Ptr(cx, cy, r, -Math.PI / 2 + Math.min(e, 0.9999) * Math.PI * 2)[1]}`} c={NEG} sw={3} />}
    <Big x={cx} y={cy + 45} s={`${Math.round(v)}%`} size={140} c={t >= bLand ? NEG : "#fff"} />
    {t >= bLand && <Rings x={cx} y={cy} t={t} at={bLand} c={NEG} R={340} n={3} />}
    <g opacity={rp(t, bTar, 0.3)}><Pill x={cx} y={cy + 345} s="tariffs" size={32} /></g>
    <g opacity={rp(t, 0.1, 0.4)}><circle cx={360} cy={cy} r={70} fill="none" stroke={W(0.6)} strokeWidth={2} /><Lb x={360} y={cy + 14} s="US" size={40} c="#fff" /></g>
    <g opacity={ch}><circle cx={1560} cy={cy} r={70} fill="none" stroke={NEG} strokeWidth={2} /><Pill x={1560} y={cy + 125} s="China" size={30} /></g>
    {ch > 0 && <><Glow d={`M440,${cy} L${cx - r - 60},${cy}`} c={W(0.7)} sw={2} e={ch} /><Glow d={`M${cx + r + 60},${cy} L1480,${cy}`} c={NEG} sw={2} e={ch} /></>}
  </Svg>;
};

// ── crash/shorts · BTC-like line (illustrative) drops on "worst"; rays on "ever"; the wallet appears before the drop on "wallet", grows on "huge",
// its shorts = the mint mirror curve on "shorts"; an entry tick on "before".
const PX = (() => { const R = rng(1010); let w = 0; return Array.from({ length: 161 }, (_, i) => { const u = i / 160; w = w * 0.85 + (R() - 0.5) * 0.6;
  const drop = u < 0.62 ? 0 : Math.pow(Math.min(1, (u - 0.62) / 0.12), 0.8) * 300 - (u > 0.74 ? (u - 0.74) * 160 : 0); return [lerp(220, 1700, u), 330 + Math.sin(u * 7) * 18 + w * 10 + drop] as const; }); })();
export const Crash03: React.FC<{ t: number; bBtc: number; bWorst: number; bEver: number; bWal: number; bHuge: number; bShort: number; bBefore: number }> = ({ t, bBtc, bWorst, bEver, bWal, bHuge, bShort, bBefore }) => {
  const pre = rp(t, 0, 1.2, EIO) * 0.62, fall = rp(t, bWorst, 0.8, EIO) * 0.38; const k = Math.round((pre + fall) * 160);
  const y0 = 400; const mir = PX.map(([x, y]) => [x, 2 * y0 - y + 40] as const); const mi = 92; const ms = rp(t, bShort, 1.0, EIO);
  const [ex, ey] = PX[mi]; const wal = rp(t, bWal, 0.4); const huge = 1 + 0.6 * rp(t, bHuge, 0.5);
  return <Svg>
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={lerp(220, 1700, i / 8)} x2={lerp(220, 1700, i / 8)} y1={760} y2={772} stroke={W(0.4)} />)}
    <line x1={220} x2={1700} y1={760} y2={760} stroke={W(0.3)} />
    <Glow d={path(PX.slice(0, k + 1))} c={k > 100 ? NEG : "#fff"} sw={2.6} />
    <g opacity={rp(t, bBtc, 0.4)}><Pill x={220} y={250} s="BTC" size={30} /></g>
    {t >= bEver && <><Rays x={PX[118][0]} y={PX[118][1]} t={t} at={bEver} c={NEG} n={18} r0={30} r1={140} /><Rings x={PX[118][0]} y={PX[118][1]} t={t} at={bEver} c={NEG} R={200} n={3} /></>}
    {wal > 0 && <g transform={`translate(${ex},${ey - 120})`}><g transform={`scale(${huge})`}><WalletDot x={0} y={0} e={wal} label={false} r={10} /></g>
      <g opacity={wal}><Lb x={0} y={-60 * huge} s={WALLET} size={28} c={W(0.85)} /></g></g>}
    {t >= bBefore && <g opacity={rp(t, bBefore, 0.3)}><line x1={ex} x2={ex} y1={ey - 70} y2={760} stroke={GOLD} strokeDasharray="3 7" strokeWidth={2} /><Lb x={ex - 14} y={800} s="before" size={28} c={GOLD} a="end" /></g>}
    {ms > 0 && <><Glow d={path(mir.slice(mi))} c={POS} sw={2.6} e={ms} /><g opacity={ms}><Pill x={1600} y={mir[160][1] - 60} s="shorts" size={30} /></g></>}
  </Svg>;
};

// ── cd · CoinDesk pill; "reported"; a 192-tick ring fills while $192M counts from "hundred" and lands on "million"; rings on "dollars".
export const CoinDesk03: React.FC<{ t: number; bRep: number; bCnt: number; bLand: number; bDol: number }> = ({ t, bRep, bCnt, bLand, bDol }) => {
  const cx = 960, cy = 470, r = 270; const v = count(t, bCnt, bLand - bCnt, SRC.coindeskM); const done = t >= bLand;
  return <Svg>
    {Array.from({ length: 192 }, (_, i) => { const a = -Math.PI / 2 + (i / 192) * Math.PI * 2; const on = i < v; const [x0, y0] = Ptr(cx, cy, r, a), [x1, y1] = Ptr(cx, cy, r + (i % 16 ? 22 : 40), a);
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={on ? POS : W(0.2)} strokeWidth={i % 16 ? 1.4 : 2.2} />; })}
    <circle cx={cx} cy={cy} r={r - 30} fill="none" stroke={W(0.12)} strokeDasharray="2 8" />
    <Pill x={cx} y={cy - 110} s="CoinDesk" size={34} />
    <g opacity={rp(t, bRep, 0.3)}><Lb x={cx} y={cy + 110} s="reported · about" size={30} c={W(0.7)} /></g>
    <g opacity={rp(t, bCnt, 0.3)}><Big x={cx} y={cy + 50} s={`$${Math.round(v)}M`} size={150} c={done ? POS : "#fff"} /></g>
    {done && <Rings x={cx} y={cy} t={t} at={bLand} c={POS} R={380} n={3} />}
    {t >= bDol && <Rays x={cx} y={cy} t={t} at={bDol} c={POS} n={24} r0={310} r1={140} />}
  </Svg>;
};

// ── ins/knew · the internet's chatter dots converge on "called"; "insider" pill SLAMS on "insider"; a gold dashed arc from the wallet to the crash on "knew".
const CHAT = (() => { const R = rng(77); return Array.from({ length: 70 }, () => ({ a: R() * Math.PI * 2, r: 360 + R() * 260, d: R() * 0.5 })); })();
export const Insider03: React.FC<{ t: number; bCall: number; bIns: number; bKnew: number }> = ({ t, bCall, bIns, bKnew }) => {
  const cx = 820, cy = 460; const s = slam(t, bIns); const kn = rp(t, bKnew, 0.6, EIO);
  const crash = `M1340,330 L1420,340 L1470,320 L1520,560 L1600,540`;
  return <Svg>
    {CHAT.map((d, i) => { const e = rp(t, bCall + d.d, 0.9, EIO); const [x, y] = Ptr(cx, cy, lerp(d.r, 70, e), d.a + t * 0.05); return t >= bCall && <circle key={i} cx={x} cy={y} r={3} fill="#fff" opacity={0.6 * (1 - e * 0.6)} />; })}
    <TickRing x={cx} y={cy} r={150} t={t} n={60} major={5} c={GOLD} o={0.55} />
    <WalletDot x={cx} y={cy} r={14} />
    {s > 0 && <g transform={`translate(${cx},${cy - 230}) scale(${s})`}><Pill x={0} y={0} s="“insider”" size={44} /></g>}
    {t >= bIns && <Rings x={cx} y={cy} t={t} at={bIns} c={GOLD} R={300} n={3} />}
    <g opacity={rp(t, bKnew - 0.3, 0.4)}>{dr(crash, 1, NEG, 2.6)}<Lb x={1470} y={620} s="10 Oct" size={28} c={NEG} /></g>
    {kn > 0 && <>{dr(`M${cx + 40},${cy - 30} Q1150,140 1450,300`, kn, GOLD, 2.4, { strokeDasharray: "6 8" })}</>}
    {kn >= 1 && <Rings x={1450} y={310} t={t} at={bKnew + 0.6} c={GOLD} R={120} n={2} />}
  </Svg>;
};

// ── name/tie · a blank monogram with "?" + wallet; three thin report glyphs on "reports" pointing to three different blank rings on "agree" (≠);
// the tie line between them is struck on "tiebreaker".
export const Name03: React.FC<{ t: number; bRep: number; bAgree: number; bTie: number }> = ({ t, bRep, bAgree, bTie }) => {
  const cx = 960, cy = 340; const rp1 = rp(t, bRep, 0.5); const ag = rp(t, bAgree, 0.5, EIO); const tie = rp(t, bTie, 0.35, EIO);
  const tx = [560, 960, 1360], ty = 690;
  return <Svg>
    <circle cx={cx} cy={cy} r={130} fill="rgba(4,9,13,0.5)" stroke={W(0.7)} strokeWidth={2.4} />
    <TickRing x={cx} y={cy} r={160} t={t} n={48} major={6} o={0.4} />
    <text x={cx} y={cy + 50} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={150}>?</text>
    <Lb x={cx} y={cy - 190} s={WALLET} size={30} c={W(0.85)} />
    {tx.map((x, k) => { const e = rp(t, bRep + k * 0.12, 0.4);
      return e > 0 && <g key={k} opacity={e}>
        <rect x={x - 55} y={ty - 70} width={110} height={140} rx={6} fill="rgba(4,9,13,0.5)" stroke={W(0.7)} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((j) => <line key={j} x1={x - 35} x2={x + (j === 4 ? 0 : 35)} y1={ty - 40 + j * 20} y2={ty - 40 + j * 20} stroke={W(0.4)} strokeWidth={1.6} />)}
        {ag > 0 && dr(`M${x},${ty - 75} L${lerp(x, cx + (k - 1) * 70, 1)},${cy + 140}`, ag, [GOLD, TEAL, LILAC][k], 2, { strokeDasharray: "3 6" })}
        {ag > 0 && <circle cx={cx + (k - 1) * 70} cy={cy + 140} r={8} fill={[GOLD, TEAL, LILAC][k]} opacity={ag} />}
      </g>; })}
    <g opacity={rp1}><Pill x={cx} y={ty + 130} s="reports" size={30} /></g>
    {ag > 0 && <g opacity={ag}><g transform={`translate(${cx + 215},${cy + 140})`}><line x1={-18} x2={18} y1={-8} y2={-8} stroke={NEG} strokeWidth={3} /><line x1={-18} x2={18} y1={8} y2={8} stroke={NEG} strokeWidth={3} /><line x1={-10} x2={10} y1={20} y2={-20} stroke={NEG} strokeWidth={3} /></g><g transform={`translate(${cx - 215},${cy + 140})`}><line x1={-18} x2={18} y1={-8} y2={-8} stroke={NEG} strokeWidth={3} /><line x1={-18} x2={18} y1={8} y2={8} stroke={NEG} strokeWidth={3} /><line x1={-10} x2={10} y1={20} y2={-20} stroke={NEG} strokeWidth={3} /></g></g>}
    {tie > 0 && <><line x1={cx - 70} x2={cx + 70} y1={cy + 140} y2={cy + 140} stroke={W(0.6)} strokeWidth={2} /><Strike x0={cx - 110} y0={cy + 180} x1={cx + 110} y1={cy + 100} e={tie} sw={5} /></>}
  </Svg>;
};

// ── acct → eth · his account = the Cliff. Frame + wallet at 0; $0 line on "account"; climb from "records"; +$156M counts from "climbing" → lands on "million";
// "mid-Jan" tick on "January", "2026"; a January bracket on "then"/"January"; CRASH on eth → −$195M counts and lands on "million"; ETH logo slot; "ETH alone".
export const Account03: React.FC<{ t: number; bAcct: number; bRec: number; bClimb: number; bTop: number; bLand: number; bMid: number; bYear: number; bJan: number; bFall: number; bLc: number; bLl: number; bAlone: number }> =
  ({ t, bAcct, bRec, bClimb, bTop, bLand, bMid, bYear, bJan, bFall, bLc, bLl, bAlone }) => {
  const X = 820, Y = 470, Wd = 1100, H = 520; const x0 = X - Wd / 2; const pkx = x0 + Wd * 0.68, pky = Y + H * 0.25 - H * 0.62; const zy = Y + H * 0.42;
  const e = rp(t, bRec, bTop - bRec, EIO); const up = count(t, bClimb, bLand - bClimb, SRC.peakM); const dn = count(t, bLc, bLl - bLc, Math.abs(SRC.ethLossM)); const fr = rp(t, 0, 0.6);
  const mid = rp(t, bMid, 0.4); const jan = rp(t, bJan, 0.5, EIO); const fell = t >= bFall;
  return <Svg>
    <g opacity={fr}><line x1={x0 - 20} x2={x0 - 20} y1={150} y2={zy + 20} stroke={W(0.35)} />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={x0 + i * (Wd / 11)} x2={x0 + i * (Wd / 11)} y1={zy + 14} y2={zy + 26} stroke={W(0.35)} />)}</g>
    <g opacity={fr}><circle cx={x0 + 10} cy={120} r={9} fill={GOLD} /><Lb x={x0 + 32} y={130} s={WALLET} size={30} c={W(0.85)} a="start" /></g>
    <Cliff x={X} y={Y} w={Wd} h={H} t={t} e={e} fall={fell ? bFall : -1} seed={3} zero={t >= bAcct} />
    {t >= bAcct && <g opacity={rp(t, bAcct, 0.3)}><Lb x={x0 - 34} y={zy + 10} s="$0" size={30} c={W(0.7)} a="end" /></g>}
    {t >= bClimb && <g opacity={rp(t, bClimb, 0.3) * (1 - 0.55 * rp(t, bFall, 0.5))}><Big x={pkx} y={pky - 50} s={`+$${Math.round(up)}M`} size={110} c={t >= bLand ? POS : "#fff"} /></g>}
    {t >= bLand && <Rings x={pkx} y={pky} t={t} at={bLand} c={POS} R={200} n={2} />}
    {mid > 0 && <g opacity={mid}><line x1={pkx} x2={pkx} y1={pky + 30} y2={zy} stroke={GOLD} strokeDasharray="3 7" strokeWidth={1.8} /><Lb x={pkx - 16} y={zy + 70} s={t >= bYear ? "mid-Jan 2026" : "mid-Jan"} size={30} c={GOLD} a="end" /></g>}
    {jan > 0 && <g opacity={jan * (1 - 0.5 * rp(t, bFall + 1, 0.5))}><path d={`M${pkx - 60},${zy + 110} V${zy + 124} H${pkx + Wd * 0.12 + 30} V${zy + 110}`} fill="none" stroke={W(0.7)} strokeWidth={1.8} pathLength={1} strokeDasharray={`${jan} 1`} />
      <Lb x={pkx + Wd * 0.06} y={zy + 160} s="January" size={28} c={W(0.8)} /></g>}
    {t >= bLc && <g opacity={rp(t, bLc, 0.3)}><Big x={1560} y={600} s={`${MINUS}$${Math.round(dn)}M`} size={120} c={t >= bLl ? NEG : "#fff"} /></g>}
    {t >= bLl && <Rings x={1560} y={560} t={t} at={bLl} c={NEG} R={260} n={3} />}
    {t >= bAlone && <g opacity={rp(t, bAlone, 0.3)}><Pill x={1560} y={680} s="ETH alone" size={30} /></g>}
  </Svg>;
};

// ── half · ≈ $0.5B of positions liquidated: a ring of 50 position nodes; "$0.5B" lands on "billion"; nodes pulse on "positions"; they shatter outward on "liquidated".
export const Liq03: React.FC<{ t: number; bLand: number; bPos: number; bLiq: number }> = ({ t, bLand, bPos, bLiq }) => {
  const cx = 960, cy = 460, r = 280; const sh = rp(t, bLiq, 1.2, EIO); const ps = t >= bPos ? 0.5 + 0.5 * Math.sin((t - bPos) * 8) : 0;
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 60} t={t} n={100} major={10} c={NEG} o={0.45} e={rp(t, 0, 0.6)} />
    {Array.from({ length: 50 }, (_, i) => { const a = (i / 50) * Math.PI * 2 + t * 0.1; const e = rp(t, i * 0.008, 0.3); const [x, y] = Ptr(cx, cy, r + sh * (60 + (i % 7) * 18), a);
      return e > 0 && <g key={i} opacity={e * (1 - sh * 0.8)}><circle cx={x} cy={y} r={7 + ps * 3} fill="none" stroke={NEG} strokeWidth={2} /><circle cx={x} cy={y} r={2.5} fill={NEG} /></g>; })}
    <g opacity={rp(t, bLand - 0.3, 0.3)}><Big x={cx} y={cy + 45} s="≈ $0.5B" size={140} c={t >= bLand ? NEG : "#fff"} /></g>
    {t >= bLand && <Rings x={cx} y={cy} t={t} at={bLand} c={NEG} R={260} n={2} />}
    <g opacity={rp(t, bLiq, 0.3)}><Pill x={cx} y={cy + 130} s="liquidated" size={32} /></g>
    {t >= bLiq && <Rays x={cx} y={cy} t={t} at={bLiq} c={NEG} n={28} r0={300} r1={200} />}
  </Svg>;
};

// ── last · January as a 31-day ring; the sweep runs to day 31 on "thirty-first"; "last trade" pill on "last"; "31 Jan" label.
export const LastTrade: React.FC<{ t: number; bLast: number; bDay: number }> = ({ t, bLast, bDay }) => {
  const cx = 960, cy = 450, r = 280; const sw = rp(t, 0.1, bDay - 0.1, EIO); const done = t >= bDay;
  return <Svg>
    {Array.from({ length: 31 }, (_, i) => { const a = -Math.PI / 2 + ((i + 1) / 31) * Math.PI * 2; const on = (i + 1) / 31 <= sw + 1e-6; const last = i === 30;
      const [x0, y0] = Ptr(cx, cy, r, a), [x1, y1] = Ptr(cx, cy, r - (last && done ? 70 : 26), a);
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={last && done ? GOLD : on ? W(0.85) : W(0.3)} strokeWidth={last && done ? 5 : 2} strokeLinecap="round" />; })}
    {sw > 0 && <Glow d={`M${cx},${cy - r} A${r},${r} 0 ${sw > 0.5 ? 1 : 0} 1 ${Ptr(cx, cy, r, -Math.PI / 2 + Math.min(sw, 0.9999) * Math.PI * 2)[0]},${Ptr(cx, cy, r, -Math.PI / 2 + Math.min(sw, 0.9999) * Math.PI * 2)[1]}`} c={W(0.8)} sw={2.4} />}
    <g opacity={rp(t, bLast, 0.3)}><Pill x={cx} y={cy - 40} s="last trade" size={32} /></g>
    <g opacity={rp(t, bDay, 0.3)}><Big x={cx} y={cy + 80} s="31 Jan" size={110} c={GOLD} /></g>
    {done && <Rings x={cx} y={cy - r} t={t} at={bDay} c={GOLD} R={160} n={2} />}
  </Svg>;
};

// ── empty · a phyllotaxis of holdings inside the account ring drains on "empty"; "$0" lands.
const PH = Array.from({ length: 260 }, (_, i) => { const a = i * 2.39996323; const rr = Math.sqrt(i + 0.5) * 14; return [Math.cos(a) * rr, Math.sin(a) * rr] as const; });
export const Empty03: React.FC<{ t: number; bEmpty: number }> = ({ t, bEmpty }) => {
  const cx = 960, cy = 450; const dr0 = rp(t, bEmpty - 0.6, 1.0, EIO);
  return <Svg>
    <circle cx={cx} cy={cy} r={260} fill="none" stroke={W(0.6)} strokeWidth={2.2} />
    <TickRing x={cx} y={cy} r={290} t={t} n={72} major={6} o={0.45} />
    <g transform={`translate(${cx},${cy}) rotate(${t * 6})`}>{PH.map(([x, y], i) => { const k = i / PH.length; const gone = dr0 > 1 - k; return !gone && <circle key={i} cx={x} cy={y} r={3.4} fill={POS} opacity={0.75} />; })}</g>
    <g opacity={rp(t, bEmpty, 0.3)}><Big x={cx} y={cy + 50} s="$0" size={150} /></g>
    {t >= bEmpty && <Rings x={cx} y={cy} t={t} at={bEmpty} c={W(0.7)} R={300} n={2} />}
    <Lb x={cx} y={cy + 360} s={WALLET} size={28} c={W(0.7)} />
  </Svg>;
};

// ── res · trading result: a vertical P&L axis; the coral bar drops and "−$128.9M" SLAMS on "minus"; decimal pulse on "point"; rings on "million".
export const Result03: React.FC<{ t: number; bMinus: number; bPoint: number; bMil: number }> = ({ t, bMinus, bPoint, bMil }) => {
  const ax = 520, zy = 230; const b = rp(t, bMinus, 0.6, EIO); const s = slam(t, bMinus); const pt = t >= bPoint && t < bPoint + 0.5 ? 1 - (t - bPoint) / 0.5 : 0;
  return <Svg>
    <line x1={ax} x2={ax} y1={160} y2={800} stroke={W(0.4)} />
    {Array.from({ length: 13 }, (_, i) => <line key={i} x1={ax - (i % 4 ? 8 : 16)} x2={ax} y1={zy + i * 45} y2={zy + i * 45} stroke={W(0.45)} />)}
    <line x1={ax - 30} x2={ax + 260} y1={zy} y2={zy} stroke={W(0.7)} strokeWidth={1.6} /><Lb x={ax - 40} y={zy + 10} s="$0" size={30} c={W(0.7)} a="end" />
    {b > 0 && <rect x={ax + 60} y={zy} width={120} height={500 * b} fill={NEG} fillOpacity={0.14} stroke={NEG} strokeWidth={2.2} />}
    <g opacity={rp(t, 0, 0.4)}><Pill x={1180} y={300} s="trading result" size={32} /></g>
    {s > 0 && <g transform={`translate(1180,520) scale(${s})`}><Big x={0} y={0} s={`${MINUS}$128.9M`} size={150} c={NEG} /></g>}
    {pt > 0 && <circle cx={1243} cy={505} r={30 + 40 * (1 - pt)} fill="none" stroke={NEG} strokeOpacity={pt} strokeWidth={2} />}
    {t >= bMil && <Rings x={1180} y={470} t={t} at={bMil} c={NEG} R={420} n={3} />}
  </Svg>;
};

// ── out/one · the field of 44,381 traded wallets (counter lands on "eighty-one"); a vertical rank axis #1 → #44,381; DING: the insider dot drops to the
// very bottom; "biggest loser" pill on "loser"; rings on "exchange".
export const Rank03: React.FC<{ t: number; bLand: number; bDing: number; bLoser: number; bEx: number }> = ({ t, bLand, bDing, bLoser, bEx }) => {
  const fx = 700, fy = 460; const v = count(t, 0.1, bLand - 0.1, SRC.traded); const ax = 1420, top = 170, bot = 770; const dp = rp(t, bDing - 0.5, 0.5, EIO); const dy = lerp(470, bot, dp);
  return <Svg>
    <WalletField x={fx} y={fy} r={300} t={t} n={800} share={SRC.lostPct / 100} e={rp(t, 0, 0.9)} />
    <circle cx={fx} cy={fy} r={170} fill="rgba(4,9,13,0.62)" />
    <Big x={fx} y={fy + 40} s={fmtN(v)} size={108} c={t >= bLand ? "#fff" : W(0.85)} /><Lb x={fx} y={fy + 95} s="wallets" size={30} c={W(0.7)} />
    <line x1={ax} x2={ax} y1={top} y2={bot} stroke={W(0.55)} strokeWidth={1.6} />
    {Array.from({ length: 21 }, (_, i) => <line key={i} x1={ax - (i % 5 ? 8 : 18)} x2={ax + (i % 5 ? 8 : 18)} y1={top + i * 30} y2={top + i * 30} stroke={W(0.5)} />)}
    <Lb x={ax - 34} y={top + 10} s="#1" size={30} c={W(0.75)} a="end" />
    <g opacity={rp(t, bLand, 0.3)}><Lb x={ax - 34} y={bot + 10} s="#44,381" size={30} c={t >= bDing ? NEG : W(0.75)} a="end" /></g>
    {t >= bDing - 0.5 && <><circle cx={ax} cy={dy} r={13} fill={dp >= 1 ? NEG : GOLD} /><circle cx={ax} cy={dy} r={30} fill="none" stroke={NEG} strokeOpacity={0.5} /></>}
    {t >= bDing && <><Rings x={ax} y={bot} t={t} at={bDing} c={NEG} R={200} n={3} /><Lb x={ax + 44} y={bot + 10} s={WALLET} size={28} c={W(0.8)} a="start" /></>}
    <g opacity={rp(t, bLoser, 0.3)}><Pill x={ax} y={bot + 80} s="biggest loser" size={32} /></g>
    {t >= bEx && <Rays x={ax} y={bot} t={t} at={bEx} c={NEG} n={18} r0={40} r1={120} />}
  </Svg>;
};

// ── once · "a shelf life of one crash": a time axis; one gold spike on "knew"; an exponential decay e^(−x) draws on "shelf"; the single crash tick + "1 crash" on "crash".
export const Shelf03: React.FC<{ t: number; bKnew: number; bShelf: number; bOne: number }> = ({ t, bKnew, bShelf, bOne }) => {
  const x0 = 300, x1 = 1620, by = 700; const sp = rp(t, bKnew, 0.4, EIO); const dc = rp(t, bShelf, 1.0, EIO); const on = rp(t, bOne, 0.3);
  const decay = Array.from({ length: 101 }, (_, i) => { const u = i / 100; return [lerp(520, x1, u), by - 420 * Math.exp(-u * 6)] as const; });
  return <Svg>
    <line x1={x0} x2={x1 + 30} y1={by} y2={by} stroke={W(0.45)} />
    {Array.from({ length: 23 }, (_, i) => <line key={i} x1={x0 + i * 60} x2={x0 + i * 60} y1={by} y2={by + (i % 4 ? 8 : 16)} stroke={W(0.4)} />)}
    {sp > 0 && <><line x1={520} x2={520} y1={by} y2={by - 420 * sp} stroke={GOLD} strokeWidth={3} /><circle cx={520} cy={by - 420 * sp} r={9} fill={GOLD} /><circle cx={520} cy={by - 420 * sp} r={22} fill="none" stroke={GOLD} strokeOpacity={0.5} /></>}
    {dc > 0 && <><Glow d={path(decay)} c={GOLD} sw={2.4} e={dc} /><g opacity={dc}><Lb x={1000} y={by - 330} s="e^(−t)" size={34} c={GOLD} /></g></>}
    {on > 0 && <><line x1={520} x2={520} y1={by + 20} y2={by + 60} stroke={NEG} strokeWidth={4} /><g opacity={on}><Pill x={520} y={by + 110} s="1 crash" size={32} /></g><Rings x={520} y={by} t={t} at={bOne} c={NEG} R={180} n={2} /></>}
    <g opacity={rp(t, 0, 0.4)}><Lb x={x1} y={by + 50} s="time" size={28} c={W(0.6)} a="end" /></g>
  </Svg>;
};

// ── lev · 40 ticks light and "40×" lands on "times"; a mini cliff inside falls on "does".
export const Lev03: React.FC<{ t: number; bLand: number; bLev: number; bDoes: number }> = ({ t, bLand, bLev, bDoes }) => {
  const cx = 960, cy = 450, r = 300; const v = count(t, 0.1, bLand - 0.1, SRC.maxLev);
  return <Svg>
    {Array.from({ length: 40 }, (_, i) => { const a = -Math.PI / 2 + (i / 40) * Math.PI * 2; const on = i < v; const [x0, y0] = Ptr(cx, cy, r, a), [x1, y1] = Ptr(cx, cy, r + (i % 10 ? 30 : 52), a);
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={on ? NEG : W(0.25)} strokeWidth={i % 10 ? 2.4 : 3.4} strokeLinecap="round" />; })}
    <circle cx={cx} cy={cy} r={r - 20} fill="none" stroke={W(0.15)} strokeDasharray="2 8" />
    <Big x={cx} y={cy - 40} s={`${Math.round(v)}×`} size={150} c={t >= bLand ? NEG : "#fff"} />
    {t >= bLand && <Rings x={cx} y={cy} t={t} at={bLand} c={NEG} R={300} n={3} />}
    <g opacity={rp(t, bLev, 0.3)}><Lb x={cx} y={cy + 20} s="leverage" size={30} c={W(0.75)} /></g>
    <g opacity={rp(t, bLev, 0.4)}><Cliff x={cx} y={cy + 140} w={360} h={200} t={t} e={rp(t, bLev, 0.8, EIO)} fall={bDoes} seed={9} /></g>
  </Svg>;
};

// ── wynn · "not the only famous one": the insider's blank ring dims left; a second ring lights on "famous".
export const Famous03: React.FC<{ t: number; bFam: number }> = ({ t, bFam }) => {
  const f = rp(t, bFam, 0.4);
  return <Svg>
    <circle cx={700} cy={450} r={130} fill="none" stroke={W(0.45)} strokeWidth={2} />
    <text x={700} y={500} textAnchor="middle" fill={C.peach} fillOpacity={0.6} fontFamily={display} fontWeight={300} fontSize={140}>?</text>
    <Lb x={700} y={640} s={`${MINUS}$128.9M`} size={34} c={NEG} />
    <g opacity={f}><circle cx={1220} cy={450} r={130} fill="none" stroke={GOLD} strokeWidth={2.4} /><TickRing x={1220} y={450} r={160} t={t} n={48} major={6} c={GOLD} o={0.6} /></g>
    {t >= bFam && <Rings x={1220} y={450} t={t} at={bFam} c={GOLD} R={240} n={2} />}
  </Svg>;
};

// ── jw/m23/rep · "JW" monogram (no photo); big bet orbits on "billion-dollar"; "2025"; posts broadcast on "posted"; a small cliff falls on "minus" and
// "−$23.4M" lands on "million"; "widely reported" pill on "widely".
export const Wynn03: React.FC<{ t: number; bBets: number; bYear: number; bPost: number; bCliff: number; bMinus: number; bLand: number; bWide: number }> =
  ({ t, bBets, bYear, bPost, bCliff, bMinus, bLand, bWide }) => {
  const mx = 520, my = 440; const bet = rp(t, bBets, 0.6, EIO); const v = count(t, bMinus, bLand - bMinus, Math.abs(SRC.wynnM) * 10) / 10; const cl = rp(t, bCliff, 0.5);
  return <Svg>
    <circle cx={mx} cy={my} r={120} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={2.6} />
    <text x={mx} y={my + 30} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={90} letterSpacing="0.02em">JW</text>
    <g opacity={rp(t, 0.3, 0.4)}><Lb x={mx} y={my + 175} s="James Wynn" size={30} c={W(0.85)} /></g>
    {bet > 0 && [0, 1, 2].map((k) => { const R0 = 170 + k * 55; const a = t * (0.6 - k * 0.15) + k * 2; const [x, y] = Ptr(mx, my, R0, a);
      return <g key={k} opacity={bet}><circle cx={mx} cy={my} r={R0} fill="none" stroke={GOLD} strokeOpacity={0.3} strokeDasharray="2 7" /><circle cx={x} cy={y} r={12 + k * 4} fill="none" stroke={GOLD} strokeWidth={2.2} /><circle cx={x} cy={y} r={4} fill={GOLD} /></g>; })}
    <g opacity={rp(t, bYear, 0.3) * (1 - cl)}><Lb x={mx} y={my - 220} s="2025" size={40} c={GOLD} w={300} /></g>
    {t >= bPost && [0, 1, 2, 3].map((k) => { const ph = ((t - bPost) * 0.8 + k / 4) % 1; return <circle key={k} cx={mx} cy={my} r={130 + ph * 300} fill="none" stroke="#fff" strokeOpacity={0.3 * (1 - ph) * rp(t, bPost, 0.3) * (1 - cl * 0.7)} strokeWidth={1.6} />; })}
    {t >= bPost && <g opacity={rp(t, bPost, 0.3) * (1 - cl)}><Pill x={mx} y={my + 240} s="posted publicly" size={28} /></g>}
    <g opacity={cl}><Cliff x={1300} y={420} w={700} h={420} t={t} e={rp(t, bCliff, 0.9, EIO)} fall={bMinus} seed={11} /></g>
    {t >= bMinus && <g opacity={rp(t, bMinus, 0.3)}><Big x={1360} y={800} s={`${MINUS}$${v.toFixed(1)}M`} size={110} c={t >= bLand ? NEG : "#fff"} /></g>}
    {t >= bLand && <Rings x={1360} y={760} t={t} at={bLand} c={NEG} R={240} n={2} />}
    <g opacity={rp(t, bWide, 0.3)}><Pill x={1300} y={150} s="widely reported wallet" size={30} /></g>
  </Svg>;
};

// ── warn · both stories side by side: two small cliffs with their exact results; a thin warning triangle draws on "warned".
export const Warned03: React.FC<{ t: number; bLab: number; bWarn: number }> = ({ t, bLab, bWarn }) => {
  const w = rp(t, bWarn, 0.6, EIO); const tri = `M960,${170} L1060,${340} L860,${340} Z`;
  return <Svg>
    <Cliff x={560} y={520} w={600} h={380} t={t} e={1} fall={0} seed={3} />
    <Cliff x={1360} y={520} w={600} h={380} t={t} e={1} fall={0.15} seed={11} />
    <g opacity={rp(t, bLab, 0.3)}><Lb x={560} y={800} s={`${MINUS}$128.9M`} size={40} c={NEG} /><Lb x={560} y={850} s={WALLET} size={28} c={W(0.7)} />
      <Lb x={1360} y={800} s={`${MINUS}$23.4M`} size={40} c={NEG} /><Lb x={1360} y={850} s="JW" size={28} c={W(0.7)} /></g>
    {w > 0 && <><Glow d={tri} c={GOLD} sw={2.6} e={w} /><g opacity={w}><line x1={960} x2={960} y1={225} y2={290} stroke={GOLD} strokeWidth={4} strokeLinecap="round" /><circle cx={960} cy={315} r={4} fill={GOLD} /></g></>}
    {t >= bWarn && <Rings x={960} y={280} t={t} at={bWarn + 0.4} c={GOLD} R={220} n={2} />}
  </Svg>;
};

// ── two/all · two dots ("2 stories") on "two"; they pulse on the second "two"; on "So, everybody" the field blooms from them; "?" on "everybody".
export const TwoAll03: React.FC<{ t: number; bTwo: number; bAgain: number; bAll: number; bEvery: number }> = ({ t, bTwo, bAgain, bAll, bEvery }) => {
  const d = rp(t, bTwo, 0.4); const pulse = t >= bAgain ? 1 + 0.3 * Math.max(0, Math.sin((t - bAgain) * 7)) * (1 - rp(t, bAgain + 0.8, 0.3)) : 1; const all = rp(t, bAll, 1.0, EIO);
  return <Svg>
    <WalletField x={960} y={460} r={330} t={t} n={900} e={all} share={0} o={all} />
    <g opacity={d * (1 - 0.6 * all)}>{[840, 1080].map((x, k) => <g key={k}><circle cx={x} cy={460} r={14 * pulse} fill={k ? GOLD : NEG} /><circle cx={x} cy={460} r={34 * pulse} fill="none" stroke={k ? GOLD : NEG} strokeOpacity={0.5} /></g>)}</g>
    <g opacity={d * (1 - all)}><Pill x={960} y={620} s="2 stories" size={32} /></g>
    {t >= bEvery && <QMark t={t} at={bEvery} x={960} y={440} size={260} fs={false} />}
  </Svg>;
};

void lerp; void c01; void TEAL; void Strike;
