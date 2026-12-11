// WIN90 v1 · 08_candle — ROUND 5: the candle (the climax). ONE one-minute candle (a GLYPH, never a price series): opens above support, drops to the level (filled),
// high = +5 (target). Win? The candle gives open/high/low/close — never the ORDER. A = high first (coral: target hit before you were in) vs B = level first (mint: a win);
// "ASSUMED: B". TradingView help page card. Optimistic fills → 92.5% · 78 of 82 months at 89%+ · Sept 94.8 · regular hours 97.7. Two numbers on one line:
// 79.6 (candles can prove) · 94.8 (optimistic) · his 89–91 between · 65.7% of optimistic wins inside the entry candle (order unknown) · provable 81.5 → back to 81.3.
// Every printed number comes from SRC.candle / SRC.month / SRC.test / SRC.claim or the narration. Candle shapes are schematic (only "+5" is labelled).
import React from "react";
import { Svg, Lb, Big, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display, Pulse, Link, TickRing, count, Glow, dr, arc, WinDial, NumLine, pc } from "../motifs";
import { Ladder, QMark } from "../story";
import { Ck, PillS, LbS, Halo, sp as spg, Stamp } from "../../knew/figs/03";
import { slam, shake } from "../../exits1/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { back } from "../../knew/figs/01";
import { on, gl } from "../../congress/figs/03";
import { Cal, Toggle, Xb, MiniCandle } from "./07";
import { SRC } from "../data";

const K = SRC.candle;
const POSD = "rgba(166,235,197,0.62)"; // mint-dim (the optimistic number)

// ───────── candle glyph pieces ─────────
type OHLC = { o: number; h: number; l: number; c: number };
const DEF: OHLC = { o: 3, h: 5, l: 0, c: 2 };
/** Body + wick of one candle around a level at y = lv (ppp px per point). e = grow-in, hl* = highlight 0..1 of each extreme. */
export const Cnd: React.FC<{ x: number; lv: number; ppp: number; k?: OHLC; w?: number; e?: number; col?: string; op?: number; hlO?: number; hlH?: number; hlL?: number; hlC?: number; t: number }> =
  ({ x, lv, ppp, k = DEF, w = 90, e = 1, col = "#fff", op = 1, hlO = 0, hlH = 0, hlL = 0, hlC = 0, t }) => {
  const Y = (p: number) => lv - p * ppp; const s = Math.max(0.001, e);
  return <g opacity={op * c01(e * 3)} transform={`translate(${x},${lv}) scale(1,${s}) translate(${-x},${-lv})`}>
    <line x1={x} x2={x} y1={Y(k.h)} y2={Y(k.l)} stroke={W(0.9)} strokeWidth={3.2} />
    <rect x={x - w / 2} y={Math.min(Y(k.o), Y(k.c))} width={w} height={Math.max(4, Math.abs(Y(k.o) - Y(k.c)))} fill={col} fillOpacity={0.2 + 0.05 * Math.sin(t * 2.4)} stroke={col} strokeWidth={2.8} />
    {hlO > 0 && <line x1={x - w / 2 - 34} x2={x - w / 2} y1={Y(k.o)} y2={Y(k.o)} stroke="#fff" strokeWidth={4} opacity={hlO} />}
    {hlC > 0 && <line x1={x + w / 2} x2={x + w / 2 + 34} y1={Y(k.c)} y2={Y(k.c)} stroke="#fff" strokeWidth={4} opacity={hlC} />}
    {hlH > 0 && <circle cx={x} cy={Y(k.h)} r={9} fill={POS} opacity={hlH} />}
    {hlL > 0 && <circle cx={x} cy={Y(k.l)} r={9} fill="#fff" opacity={hlL} />}
  </g>;
};
/** Level (white) and +5 target (dashed mint) lines around x (±half), each drawn from the centre outwards. */
export const Lvls: React.FC<{ x: number; lv: number; ppp: number; half: number; eL: number; eT: number; labL?: string; labT?: string; oL?: number; tp?: number }> =
  ({ x, lv, ppp, half, eL, eT, labL, labT, oL = 1, tp = 5 }) => {
  const yT = lv - tp * ppp;
  return <g>
    {eL > 0 && <line x1={x - half * eL} x2={x + half * eL} y1={lv} y2={lv} stroke="#fff" strokeWidth={2.6} />}
    {eT > 0 && <line x1={x - half * eT} x2={x + half * eT} y1={yT} y2={yT} stroke={POS} strokeWidth={2.2} strokeDasharray="12 9" />}
    {labL && <Lb x={x - half - 20} y={lv + 10} s={labL} size={28} a="end" c={W(0.8)} o={eL * oL} />}
    {labT && <Lb x={x - half - 20} y={yT + 10} s={labT} size={28} a="end" c={POS} o={eT * oL} />}
  </g>;
};
/** The hidden path inside the minute: A = open → high → level → close; B = open → level → high → close. Returns points for badges too. */
const ordPts = (x: number, lv: number, ppp: number, ord: "A" | "B", sp = 150, k: OHLC = DEF) => { const Y = (p: number) => lv - p * ppp;
  const a = ord === "A" ? k.h : k.l, b2 = ord === "A" ? k.l : k.h;
  return [[x - sp, Y(k.o)], [x - sp / 3, Y(a)], [x + sp / 3, Y(b2)], [x + sp, Y(k.c)]] as [number, number][]; };
const OrdPath: React.FC<{ pts: [number, number][]; e: number; c: string; o?: number }> = ({ pts, e, c, o = 1 }) => {
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  return e <= 0 ? null : <g opacity={o}><Glow d={d} c={c} sw={3.6} e={e} />
    {e < 1 && (() => { const n = pts.length - 1, u = e * n, i = Math.min(n - 1, Math.floor(u)), f = u - i; return <circle cx={lerp(pts[i][0], pts[i + 1][0], f)} cy={lerp(pts[i][1], pts[i + 1][1], f)} r={9} fill={c} />; })()}</g>;
};
const Badge: React.FC<{ x: number; y: number; n: string; c: string; e: number }> = ({ x, y, n, c, e }) => e <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${e})`}><circle r={24} fill={c} /><text y={10} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontWeight={600} fontSize={28}>{n}</text></g>;
/** 1-minute timer ring (60 ticks, the sweep loops every 4 s — idle motion, no value). */
const Timer: React.FC<{ x: number; y: number; r: number; t: number; o?: number }> = ({ x, y, r, t, o = 1 }) => { const f = (t / 4) % 1;
  return <g opacity={o}>
    {Array.from({ length: 60 }, (_, i) => { const a = -Math.PI / 2 + (i / 60) * Math.PI * 2; const L = i % 5 ? 6 : 12; return <line key={i} x1={x + Math.cos(a) * r} y1={y + Math.sin(a) * r} x2={x + Math.cos(a) * (r - L)} y2={y + Math.sin(a) * (r - L)} stroke={i / 60 < f ? "#fff" : W(0.3)} strokeWidth={1.4} />; })}
    <path d={arc(x, y, r * 0.72, 0, Math.max(0.001, f))} fill="none" stroke={W(0.6)} strokeWidth={2.4} />
    <text x={x} y={y + 10} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={28}>1 min</text>
  </g>; };

// ═════════ s5 · BIG REVEAL: ladder lights ROUND 5; "one candle" pill + a candle glyph.  b = [candle]
export const Round08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Ladder t={t} step={5}>
    <PillS x={1300} y={862} s="one candle" bg={POS} size={36} k={spg(t, b[0])} t={t} />
    <Link x1={1420} y1={862} x2={1520} y2={862} t={t} at={b[0] + 0.15} d={0.35} c={POS} />
    <g opacity={on(t, b[0] + 0.3)}><MiniCandle x={1620} y={855} s={0.32} t={t} /></g>
  </Ladder>
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{t < 0.8 && <Rings x={600} y={500} t={t} at={0} c={POS} R={380} n={3} />}</svg>
</>;

// ═════════ one → tv · THE CANDLE (one spec, so the glyph never ghosts).
// one WHOOSH_SLOW: the candle grows in · open TICK: the open lights · drop PLUCK_DOWN: chevrons fall to the level · fill CONFIRM: entry dot + "filled" ✓
// · high PLUCK_UP: the high lights, dashed +5 target draws · win TENSION "win?" · know GLITCH: "?" · ohlc TYPE_BURST: a 4-row record types open/high/low/close
// · order IMPACT_SOFT: rows shuffle, "order?" · a WHOOSH_REVERSE: the candle slides left, path A draws coral (1 high, 2 level) · before ERROR: "target hit" / "not in yet"
// · b WHOOSH: the SAME candle twin springs in right, path B draws mint (1 level, 2 high) → "win" ✓ · happy SPARKLE: "ASSUMED: B" stamp.
// b = [single, candle, open, support, drop, level, fill, high, five, win, know, ohlc, oO, oH, oL, oC, order, orderW, a, first, before, in, b, after, winB, happy, backtests, eyes, happyW]
const LV = 700, PP = 72, XA = 560, XB = 1360, ROWS = ["open", "high", "low", "close"];
export const Scene08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bSingle, bCandle, bOpen, bSup, bDrop, bLevel, bFill, bHigh, bFive, bWin, bKnow, bOhlc, oO, oH, oL, oC, bOrder, bOrderW, bA, bFirst, bBefore, bIn, bB, bAfter, bWinB, bHappy, bBt, bEyes, bHappyW] = b;
  const Y = (p: number) => LV - p * PP; const mv = rp(t, bA, 0.55, EZ); const X = lerp(900, XA, mv); const half = lerp(420, 290, mv);
  const jit = gl(t, bKnow, 16); const grow = rp(t, 0, 0.7, EZ); const gk = back(t, 0, 0.5);
  const card = on(t, bOhlc - 0.1) * (1 - rp(t, bA, 0.35)); const ordT = [oO, oH, oL, oC];
  const shuf = (i: number) => { if (t < bOrder) return i; const ph = (t - bOrder) * 1.1; const k = Math.floor(ph) % 4; const f = EIO(c01((ph % 1) * 1.6));
    const perm = [[0, 1, 2, 3], [2, 0, 3, 1], [3, 2, 1, 0], [1, 3, 0, 2]]; return lerp(perm[k][i], perm[(k + 1) % 4][i], f); };
  const pA = ordPts(X, LV, PP, "A", 190), pB = ordPts(XB, LV, PP, "B", 190); const eA = rp(t, bA + 0.35, 1.1, EIO), eB = rp(t, bB + 0.25, 1.1, EIO);
  const dimA = t >= bB ? lerp(1, 0.55, rp(t, bB, 0.4)) * (t >= bHappy ? lerp(1, 0.6, rp(t, bHappy, 0.4)) : 1) : 1;
  const twin = back(t, bB, 0.45); const errF = t >= bBefore ? 1 - rp(t, bBefore, 0.6) : 0;
  const lblL = mv < 0.5 ? "support level" : "level";
  return <Svg>
    <Timer x={1700} y={180} r={74} t={t} o={on(t, 0.2)} />
    <TickRing x={X} y={LV - 2.5 * PP} r={lerp(300, 250, mv)} t={t} n={120} major={10} c={W(0.22)} spin={3} e={grow} />
    {/* candle A (the one) */}
    <g transform={`translate(${jit},0)`} opacity={dimA}>
      <Lvls x={X} lv={LV} ppp={PP} half={half} eL={rp(t, 0.25, 0.6, EZ)} eT={rp(t, bHigh + 0.1, 0.5, EZ)} labL={t >= bSup - 0.1 ? lblL : undefined} labT="target +5" />
      {t >= bSup && t < bA && <Pulse x={X - half} y={LV} t={t} at={bSup} c="#fff" R={90} n={2} />}
      <g transform={`translate(${X},${LV}) scale(${gk}) translate(${-X},${-LV})`}>
        <Cnd t={t} x={X} lv={LV} ppp={PP} w={120} e={grow} hlO={on(t, bOpen)} hlH={on(t, bHigh)} hlL={on(t, bDrop + 0.6)} hlC={on(t, oC)} />
      </g>
      {/* entry dot */}
      {t >= bFill && <circle cx={X} cy={LV} r={13} fill={t >= bBefore && mv > 0.5 ? "rgba(4,9,13,0.8)" : POS} stroke={t >= bBefore && mv > 0.5 ? NEG : POS} strokeWidth={3} />}
    </g>
    <LbS x={X - 60 - 44} y={Y(3) + 10} s="open" size={30} c="#fff" a="end" k={spg(t, bOpen) * (1 - rp(t, bA, 0.3))} t={t} />
    {t >= bOpen && t < bA && <Pulse x={X - 77} y={Y(3)} t={t} at={bOpen} c="#fff" R={90} n={2} />}
    {/* drop: chevrons falling to the level (no path, no order) */}
    {t >= bDrop && t < bFill + 0.6 && [0, 1, 2].map((k) => { const ph = ((t - bDrop) * 1.4 + k / 3) % 1; const yy = lerp(Y(2) + 10, LV - 16, ph);
      return <path key={k} d={`M${X - 170},${yy - 14} L${X - 145},${yy + 8} L${X - 120},${yy - 14}`} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - ph} />; })}
    {t >= bLevel && t < bA && <Pulse x={X} y={LV} t={t} at={bLevel} c="#fff" R={140} n={2} />}
    {t >= bFill && t < bA && <Rings x={X} y={LV} t={t} at={bFill} c={POS} R={150} n={2} />}
    <PillS x={X - 250} y={LV + 70} s="filled" bg={POS} size={36} k={spg(t, bFill) * (1 - rp(t, bA, 0.3))} t={t} />
    <Ck x={X - 128} y={LV + 70} r={22} e={spg(t, bFill + 0.1) * (1 - rp(t, bA, 0.3))} />
    {/* high + 5 */}
    {t >= bHigh && t < bA && <Pulse x={X} y={Y(5)} t={t} at={bHigh} c={POS} R={110} n={2} />}
    <g opacity={on(t, bFive) * (1 - rp(t, bA, 0.3))}>
      <line x1={X + 150} x2={X + 150} y1={LV} y2={Y(5)} stroke={POS} strokeWidth={2.4} />
      {[LV, Y(5)].map((yy) => <line key={yy} x1={X + 138} x2={X + 162} y1={yy} y2={yy} stroke={POS} strokeWidth={2.4} />)}
      <Lb x={X + 176} y={(LV + Y(5)) / 2 + 14} s="+5 pts" size={40} a="start" c={POS} />
    </g>
    <PillS x={X} y={150} s="1-minute candle" size={34} k={spg(t, Math.min(0.3, bCandle)) * (1 - rp(t, bA, 0.3))} t={t} />
    <PillS x={X} y={255} s="win?" size={52} k={spg(t, bWin) * (1 - rp(t, bOhlc, 0.3))} t={t} />
    {t >= bWin && t < bOhlc && <TickRing x={X} y={255} r={110 + 8 * Math.sin(t * 7)} t={t} n={60} major={5} c={W(0.5)} spin={25} />}
    {t >= bKnow && t < bOhlc + 0.4 && <g opacity={1 - rp(t, bOhlc, 0.4)} transform={`translate(${gl(t, bKnow, 30)},0)`}>
      <text x={X + 550} y={590} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={240 * back(t, bKnow, 0.35)}>?</text></g>}
    {/* OHLC record (4 numbers) → order? */}
    <g opacity={card}>
      <rect x={1450} y={300} width={350} height={330} rx={18} fill="rgba(4,9,13,0.6)" stroke={W(0.55)} strokeWidth={2} />
      <Lb x={1625} y={345} s="4 numbers" size={28} c={W(0.6)} />
      {ROWS.map((r, i) => { const yy = 400 + shuf(i) * 62; const ty = rp(t, ordT[i] - 0.05, 0.3); const s = r.slice(0, Math.ceil(ty * r.length));
        return <g key={r}>
          <circle cx={1490} cy={yy - 10} r={8} fill={ty > 0 ? (i === 1 ? POS : "#fff") : W(0.2)} />
          <text x={1515} y={yy} fill="#fff" fontFamily={display} fontSize={36}>{s}</text>
          <line x1={1650} x2={1770} y1={yy - 10} y2={yy - 10} stroke={W(0.35)} strokeWidth={2} strokeDasharray="4 6" opacity={ty} />
        </g>; })}
    </g>
    {ROWS.map((r, i) => { const pt: [number, number] = [[X - 77, Y(3)], [X, Y(5)], [X, Y(0)], [X + 77, Y(2)]][i] as [number, number];
      return <Link key={r} x1={pt[0] + (i === 0 ? 0 : 20)} y1={pt[1]} x2={1460} y2={390 + i * 62} t={t} at={ordT[i]} d={0.3} c={W(0.45)} o={card} />; })}
    {t >= bOhlc && t < bA && <Pulse x={1625} y={465} t={t} at={bOhlc} c="#fff" R={200} n={2} />}
    <g opacity={1 - rp(t, bA, 0.35)}><PillS x={1625} y={700} s="order?" bg={C.peach} size={46} k={spg(t, bOrder)} t={t} /></g>
    {t >= bOrderW && t < bA && <Pulse x={1625} y={700} t={t} at={bOrderW} c={C.peach} R={160} n={2} />}
    {/* ── A: high first (coral) ── */}
    <PillS x={XA} y={235} s="A · high first" bg={NEG} size={36} k={spg(t, bA + 0.1)} t={t} />
    <OrdPath pts={pA} e={eA} c={NEG} o={dimA} />
    <g opacity={dimA}><Badge x={pA[1][0] - 40} y={pA[1][1] - 30} n="1" c={NEG} e={spg(t, bFirst)} /></g>
    <g opacity={dimA}><Badge x={pA[2][0] + 40} y={pA[2][1] + 34} n="2" c={NEG} e={spg(t, bFirst + 0.35)} /></g>
    {errF > 0 && <circle cx={pA[1][0]} cy={pA[1][1]} r={20 + 60 * (1 - errF)} fill="none" stroke={NEG} strokeWidth={4} opacity={errF} />}
    <LbS x={XA - 215} y={Y(5) - 40} s="target hit" size={30} c={NEG} k={spg(t, bBefore)} t={t} />
    <PillS x={XA - 40} y={800} s="not in yet" bg={NEG} size={34} k={spg(t, bIn)} t={t} />
    <Xb x={XA + 110} y={800} r={22} e={spg(t, bIn + 0.1)} />
    {/* ── B: the SAME candle, level first (mint) ── */}
    {twin > 0 && <g>
      <Lvls x={XB} lv={LV} ppp={PP} half={290 * c01(twin)} eL={1} eT={1} />
      <g transform={`translate(${XB},${LV}) scale(${twin}) translate(${-XB},${-LV})`}><Cnd t={t} x={XB} lv={LV} ppp={PP} w={120} hlH={1} hlL={1} /></g>
      {t < bB + 0.8 && <Rings x={XB} y={LV - 2.5 * PP} t={t} at={bB} c={POS} R={300} n={3} />}
    </g>}
    <PillS x={XB} y={235} s="B · level first" bg={POS} size={36} k={spg(t, bB + 0.1)} t={t} />
    <OrdPath pts={pB} e={eB} c={POS} />
    <Badge x={pB[1][0] - 40} y={pB[1][1] + 34} n="1" c={POS} e={spg(t, bAfter - 0.25)} />
    <Badge x={pB[2][0] + 40} y={pB[2][1] - 30} n="2" c={POS} e={spg(t, bAfter)} />
    {t >= bB + 0.9 && <circle cx={XB} cy={LV} r={13} fill={POS} />}
    <PillS x={XB - 30} y={800} s="win" bg={POS} size={40} k={spg(t, bWinB)} t={t} />
    <Ck x={XB + 70} y={800} r={24} e={spg(t, bWinB + 0.1)} />
    {t >= bWinB && <Pulse x={XB} y={Y(5)} t={t} at={bWinB} c={POS} R={160} n={2} />}
    {/* the happy order is assumed */}
    <Stamp x={XB} y={135} s="ASSUMED: B" t={t} at={bHappy} c={POS} size={40} rot={-5} />
    {t >= bHappy && <Rays x={XB} y={135} t={t} at={bHappy} c={POS} n={16} r0={170} r1={160} />}
    {t >= bHappy && <g>{[0, 1, 2, 3, 4, 5].map((k) => { const ph = ((t - bHappy) * 0.8 + k / 6) % 1; const a = k * 1.05 + 0.3; const rr = 190 + ph * 50;
      return <path key={k} d={`M${XB + Math.cos(a) * rr},${135 + Math.sin(a) * rr * 0.5 - 8} l0,16 M${XB + Math.cos(a) * rr - 8},${135 + Math.sin(a) * rr * 0.5} l16,0`} stroke={POS} strokeWidth={2.4} opacity={1 - ph} />; })}</g>}
    <PillS x={760} y={865} s="quick backtests" size={32} k={spg(t, bBt)} t={t} />
    <g opacity={on(t, bEyes)}><g transform={`translate(1010,865)`}>
      <path d="M-34,0 Q0,-26 34,0 Q0,26 -34,0 Z" fill="none" stroke="#fff" strokeWidth={2.4} /><circle r={9 + Math.sin(t * 3)} fill="#fff" /></g></g>
    <PillS x={1220} y={865} s="eyes on a chart" size={32} k={spg(t, bEyes + 0.05)} t={t} />
    <Link x1={800} y1={822} x2={XB - 140} y2={770} t={t} at={bBt + 0.1} d={0.4} c={POS} bend={-0.1} />
    <Link x1={1340} y1={822} x2={XB - 90} y2={822} t={t} at={bEyes + 0.15} d={0.3} c={POS} />
    {t >= bHappyW && <Pulse x={XB} y={LV - 2.5 * PP} t={t} at={bHappyW} c={POS} R={260} n={2} />}
  </Svg>;
};

// ═════════ tv → opt · PAPER_SLIDE: thin-line card "TradingView Help Center" + "assumes a path inside the bar"; "default tester" pill; a dashed path
// draws inside a bar (no order shown).  b = [tradingview, help, default, assumes, path, bar]
export const Tv08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTv, bHelp, bDef, bAss, bPath, bBar] = b; const cx = lerp(-820, 130, rp(t, 0, 0.45, EZ)); const X = 1400, L = 640, P = 34;
  const sq = Array.from({ length: 41 }, (_, i) => [X - 120 + i * 6, L - 2.5 * P + Math.sin(i * 0.55 + t * 2) * 30] as [number, number]);
  const dS = sq.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  return <Svg>
    <g transform={`translate(${cx},300)`}>
      <rect width={780} height={250} rx={20} fill="rgba(4,9,13,0.62)" stroke={W(0.7)} strokeWidth={2} />
      <rect x={34} y={34} width={44} height={56} rx={6} fill="none" stroke={W(0.7)} strokeWidth={2} />
      {[0, 1, 2].map((j) => <line key={j} x1={42} x2={70} y1={50 + j * 12} y2={50 + j * 12} stroke={W(0.5)} strokeWidth={1.6} />)}
      <text x={100} y={78} fill="#fff" fontFamily={display} fontSize={44} opacity={on(t, bTv - 0.2)}>TradingView Help Center</text>
      <line x1={100} x2={100 + 520 * rp(t, bHelp, 0.5, EZ)} y1={104} y2={104} stroke={W(0.4)} strokeWidth={1.6} />
      <text x={100} y={180} fill={W(0.9)} fontFamily={display} fontSize={40} fontWeight={300} opacity={on(t, bAss)}>“assumes a path inside the bar”</text>
    </g>
    <PillS x={520} y={650} s="default tester" size={36} k={spg(t, bDef)} t={t} />
    <Link x1={910} y1={430} x2={X - 160} y2={L - 2.5 * P} t={t} at={bAss + 0.1} d={0.45} c={W(0.6)} bend={-0.12} />
    <TickRing x={X} y={L - 2.5 * P} r={230} t={t} n={120} major={10} c={W(0.25)} spin={-3} e={rp(t, 0.1, 0.8)} />
    <Lvls x={X} lv={L} ppp={P} half={260} eL={rp(t, 0.2, 0.5, EZ)} eT={rp(t, 0.3, 0.5, EZ)} />
    <Cnd t={t} x={X} lv={L} ppp={P} e={rp(t, 0.2, 0.6, EZ)} />
    {t >= bPath && dr(dS, rp(t, bPath, 0.8, EIO), "#fff", 2.6, { strokeOpacity: 0.9 })}
    <LbS x={X} y={L + 70} s="assumed path" size={32} c="#fff" k={spg(t, bPath + 0.3)} t={t} />
    {t >= bBar && <Pulse x={X} y={L - 2.5 * P} t={t} at={bBar} c="#fff" R={200} n={2} />}
    <text x={X + 190} y={L - 120} fill={C.peach} fontFamily={display} fontSize={110} fontWeight={300} opacity={on(t, bPath + 0.4) * (0.7 + 0.3 * Math.sin(t * 3))}>?</text>
  </Svg>;
};

// ═════════ opt → guess · SWITCH: "optimistic fills" flips ON in my backtester; same WHOOSH_TICK: "same rules" ✓ "same data" ✓; only LASER_ZAP: one change —
// a target INSIDE the entry candle counts as a win.  b = [backtester, optimistic, same, rules, data, only, change, target, inside, counts, win]
export const Opt08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bBt, bOptW, bSame, bRules, bData, bOnly, bChange, bTgt, bIns, bCounts, bWin] = b; const EX = 480, EY = 450, CX = 1350, CL = 700, P = 30;
  const tg = rp(t, 0.1, 0.25, EZ); const sw = t >= bSame && t < bSame + 0.6 ? rp(t, bSame, 0.5, EIO) : -1;
  const zap = t >= bOnly ? (t < bOnly + 0.5 ? 0.6 + 0.4 * Math.sin((t - bOnly) * 60) : 0.75) : 0; const yT = CL - 5 * P;
  return <Svg>
    <TickRing x={EX} y={EY} r={180} t={t} n={120} major={10} c={W(0.45)} spin={6 + 30 * tg} e={rp(t, 0, 0.7)} />
    <circle cx={EX} cy={EY} r={140} fill="none" stroke={POS} strokeOpacity={0.15 + 0.35 * tg} strokeWidth={2} strokeDasharray="10 12" transform={`rotate(${-t * 25} ${EX} ${EY})`} />
    <Toggle x={EX} y={EY} v={tg} s={1.5} />
    {t < 0.8 && <Rings x={EX} y={EY} t={t} at={0.1} c={POS} R={260} n={2} />}
    <LbS x={EX} y={700} s="my backtester" size={34} c="#fff" k={spg(t, bBt)} t={t} />
    <PillS x={EX} y={790} s="optimistic fills" bg={POS} size={38} k={spg(t, bOptW)} t={t} />
    {/* same rules · same data */}
    {sw >= 0 && <line x1={lerp(1050, 1750, sw)} x2={lerp(1050, 1750, sw)} y1={180} y2={340} stroke="#fff" strokeWidth={3} opacity={1 - sw} />}
    <PillS x={1300} y={210} s="same rules" size={34} k={spg(t, bRules)} t={t} />
    <Ck x={1440} y={210} r={22} e={spg(t, bRules + 0.1)} />
    <PillS x={1300} y={300} s="same data" size={34} k={spg(t, bData)} t={t} />
    <Ck x={1430} y={300} r={22} e={spg(t, bData + 0.1)} />
    <Link x1={EX + 190} y1={EY - 80} x2={1140} y2={250} t={t} at={bSame} d={0.4} c={W(0.5)} />
    {/* one change: target inside the entry candle = win */}
    {zap > 0 && <g opacity={zap}><line x1={EX + 190} y1={EY + 30} x2={CX} y2={yT} stroke={POS} strokeWidth={3} /><line x1={EX + 190} y1={EY + 30} x2={CX} y2={yT} stroke={POS} strokeOpacity={0.2} strokeWidth={14} /></g>}
    {t >= bOnly && <Rings x={CX} y={yT} t={t} at={bOnly + 0.1} c={POS} R={180} n={3} />}
    <PillS x={1620} y={420} s="one change" bg={C.peach} size={36} k={spg(t, bChange)} t={t} />
    <g opacity={lerp(0.35, 1, on(t, bOnly - 0.2)) * on(t, 0.3, 0.5)}>
      <Lvls x={CX} lv={CL} ppp={P} half={220} eL={1} eT={rp(t, bTgt, 0.4, EZ)} labL="entry" labT="target" />
      <Cnd t={t} x={CX} lv={CL} ppp={P} k={{ o: 3, h: 6.5, l: 0, c: 2 }} w={80} col={on(t, bIns) > 0.5 ? POS : "#fff"} />
    </g>
    {t >= bTgt && <Pulse x={CX} y={yT} t={t} at={bTgt} c={POS} R={110} n={2} />}
    <LbS x={CX + 120} y={CL - 3.5 * P} s="inside" size={32} c={POS} a="start" k={spg(t, bIns)} t={t} />
    <PillS x={1620} y={760} s="= win" bg={POS} size={40} k={spg(t, bCounts)} t={t} />
    <Ck x={1720} y={760} r={24} e={spg(t, bWin)} />
  </Svg>;
};

// ═════════ guess → two · TENSION "?" ring; w925 R→BIG_REVEAL: WinDial 92.5% mint (gold break-even, TEAL claim 90); m78 POP_BUBBLE_MULTI: 82 tally dots, 78 light
// (position-free — which months missed is not shown); sep WHOOSH Sep 2026; w948 PILL_UP 94.8%; rth SWITCH regular hours; w977 PILL_UP 97.7%.
// b = [w925, percent, m78, months, eighty-nine, sep, w948, rth, w977]
export const Dial08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bW, , bM78, bMon, b89, bSep, bW948, bRth, bW977] = b; const DX = 670, DY = 500; const TX = 1250, TY = 290, TR = 120;
  const lit = Math.round(count(t, bM78 + 0.35, 0.9, K.optMonths)); const up948 = rp(t, bW948, 0.45, EZ), up977 = rp(t, bW977, 0.45, EZ);
  return <Svg>
    {t < bW + 0.3 && <g opacity={1 - rp(t, bW, 0.3)}>
      <circle cx={DX} cy={DY} r={240 + 10 * Math.sin(t * 6)} fill="none" stroke={C.peach} strokeWidth={2.4} strokeDasharray="4 10" />
      <TickRing x={DX} y={DY} r={262} t={t} n={100} major={10} c={W(0.35)} spin={20} />
      <text x={DX} y={DY + 70} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={220}>?</text>
    </g>}
    <g opacity={rp(t, bW - 0.15, 0.3)}><WinDial t={t} x={DX} y={DY} r={240} v={K.optWin} at={bW} d={1.0} claim={SRC.claim.win} big={130} label="optimistic fills" /></g>
    {t >= bW + 1.0 && <Halo x={DX} y={DY} t={t} at={bW + 1.0} c={POS} r0={290} R={140} />}
    {/* 78 of 82 months at 89%+ (a tally, not a calendar) */}
    {Array.from({ length: K.of }, (_, i) => { const a = -Math.PI / 2 + (i / K.of) * Math.PI * 2; const s = back(t, bM78 + i * 0.004, 0.3); if (s <= 0) return null; const on1 = i < lit;
      return <circle key={i} cx={TX + Math.cos(a) * TR} cy={TY + Math.sin(a) * TR} r={(on1 ? 7 : 5) * s} fill={on1 ? POS : "none"} stroke={on1 ? POS : W(0.5)} strokeWidth={1.4} />; })}
    <g opacity={on(t, bM78 + 0.2)}><Big x={TX} y={TY + 34} s={`${lit}`} size={96} c={POS} /></g>
    {t >= bM78 + 1.25 && <Halo x={TX} y={TY} t={t} at={bM78 + 1.25} c={POS} r0={140} R={90} />}
    <LbS x={TX} y={TY + 175} s={`of ${K.of} months`} size={32} c="#fff" k={spg(t, bMon)} t={t} />
    <PillS x={1530} y={TY} s="89%+" bg={TEAL} size={36} k={spg(t, b89)} t={t} />
    <Link x1={TX + TR + 20} y1={TY} x2={1460} y2={TY} t={t} at={b89 + 0.1} d={0.3} c={TEAL} />
    {/* his September */}
    <g opacity={on(t, bSep)} transform={`translate(${lerp(300, 0, rp(t, bSep, 0.4, EZ))},0)`}><Cal x={1030} y={620} s={0.42} t={t} /></g>
    <LbS x={1250} y={590} s="his September" size={30} c={W(0.8)} k={spg(t, bSep + 0.1)} t={t} />
    <g opacity={up948}><Big x={1250} y={lerp(780, 700, up948)} s={pc(K.optSep)} size={100} c={POS} /></g>
    {t >= bW948 + 0.4 && <Halo x={1250} y={665} t={t} at={bW948 + 0.4} c={POS} r0={150} R={90} />}
    <g opacity={on(t, bRth - 0.05)}><Toggle x={1520} y={580} v={rp(t, bRth, 0.25, EZ)} s={0.6} /></g>
    <LbS x={1680} y={590} s="regular hours" size={30} c={W(0.8)} k={spg(t, bRth + 0.1)} t={t} />
    <Link x1={1390} y1={665} x2={1480} y2={665} t={t} at={bRth + 0.1} d={0.3} c={POS} />
    <g opacity={up977}><Big x={1630} y={lerp(780, 700, up977)} s={pc(K.optSepRth)} size={100} c={POS} /></g>
    {t >= bW977 + 0.4 && <Halo x={1630} y={665} t={t} at={bW977 + 0.4} c={POS} r0={150} R={90} />}
  </Svg>;
};

// ═════════ two → end · ONE persistent NumLine (70–100). two TRANSITION: the line + two empty slots; honest PILL_DOWN 79.6 (coral) "candles can prove";
// optim PILL_UP 94.8 (mint-dim) "optimistic backtest"; his REVEAL the TEAL 89–91 band between; where ZAP_LINK ambiguous candles → band; how POP software/eyeballing/discretion;
// cant IMPACT_SOFT "exact number" ✗; lives DING_LOW band glows "it lives here"; inside DATA_SCAN ring of optimistic wins; p657 ROLL 1.2 s 65.7% wedge (coral);
// unk GLITCH_DOWN "order unknown"; prov R→ a provable candle (close past target); close SWITCH "provable only"; w815 SLAM 81.5% drops onto the line; hook WHOOSH_REVERSE → 81.3%.
// b = [two, numbers, honest, prove, s79, optim, backtest, s94, his, between, where, ambiguous, counted, how, software, eyeballing, discretion, cant, data, lives, livesW,
//      inside, sample, p657, insideW, unk, unknown, prov, proveW, close, target, w815, hook, started]
const NX = 200, NW = 1520, NY = 640; const NXv = (v: number) => NX + ((v - 70) / 30) * NW;
export const Line08: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bTwoW, bNum, bHon, bProve, b79, bOpt, bBack, b94, bHis, bBetw, bWhere, bAmb, bCnt, bHow, bSoft, bEye, bDisc, bCant, bData, bLives, bLivesW,
    bIns, bSample, bP657, bInsW, bUnk, bUnknown, bProv, bProvW, bClose, bTgt, bW815, bHook, bStarted] = b;
  const lineO = 1 - 0.65 * rp(t, bIns, 0.4) + 0.65 * rp(t, bProv, 0.4);
  const ph1 = 1 - rp(t, bWhere, 0.35), ph2 = rp(t, bWhere - 0.05, 0.3) * (1 - rp(t, bCant, 0.35)), ph3 = rp(t, bCant, 0.3) * (1 - rp(t, bIns, 0.35));
  const ph4 = rp(t, bIns, 0.3) * (1 - rp(t, bProv, 0.35)), ph5 = rp(t, bProv, 0.3);
  const BX = NXv(90); const RX = 470, RY = 255, RR = 150; const wedge = count(t, bP657, 1.2, K.inside); const gj = gl(t, bUnk, 18);
  const ws = slam(t, bW815); const wk = ws > 0 ? lerp(1, 1.2, (ws - 1) / 1.2) : 0;
  const marks = [
    { v: K.honestSep, s: pc(K.honestSep), c: NEG, at: b79 - 0.05, up: false },
    { v: K.optSep, s: pc(K.optSep), c: POSD, at: b94 - 0.05, up: false },
    { v: 90, s: `${SRC.claim.lo}–${SRC.claim.hi}%`, c: TEAL, at: bHis, up: true, band: [SRC.claim.lo, SRC.claim.hi] as [number, number] },
    { v: K.provable, s: pc(K.provable), c: "#fff", at: bW815, up: true },
  ];
  const slotL = NXv(K.honestSep), slotR = NXv(K.optSep);
  return <Svg>
    {/* the persistent number line */}
    <NumLine t={t} x={NX} y={NY} w={NW} marks={marks} o={lineO} />
    <g opacity={lineO}>
      <Lb x={slotL} y={830} s="candles can prove" size={28} c={NEG} o={on(t, b79 + 0.2)} />
      <Lb x={slotR} y={830} s="optimistic" size={28} c={POSD} o={on(t, b94 + 0.2)} />
      <Lb x={BX} y={462} s="his claim" size={30} c={TEAL} o={on(t, bHis + 0.3)} />
      <Lb x={NXv(K.provable)} y={462} s="provable" size={30} c="#fff" o={on(t, bW815 + 0.3)} />
    </g>
    {t >= bHis && t < bWhere && <Pulse x={BX} y={NY} t={t} at={bHis} c={TEAL} R={200} n={2} />}
    {/* P1 · two numbers */}
    {ph1 > 0 && <g opacity={ph1}>
      <g opacity={on(t, 0)}><Cal x={960} y={190} s={0.55} t={t} /></g>
      <LbS x={960} y={290} s="his month" size={30} c={W(0.8)} k={spg(t, 0.3)} t={t} />
      {[slotL, slotR].map((x, i) => <rect key={i} x={x - 190} y={300} width={380} height={66} rx={33} fill="none" stroke={W(0.4)} strokeWidth={2} strokeDasharray="8 8" opacity={on(t, 0.2 + i * 0.15)} />)}
      <LbS x={960} y={410} s="two numbers" size={32} c="#fff" k={spg(t, bNum)} t={t} />
      <g transform={`translate(0,${lerp(-120, 0, rp(t, bHon, 0.4, EZ))})`}><PillS x={slotL} y={333} s="candles can prove" bg={NEG} size={32} k={spg(t, bHon)} t={t} /></g>
      <Link x1={slotL} y1={370} x2={slotL} y2={NY - 90} t={t} at={b79 - 0.3} d={0.3} c={NEG} packet={false} />
      <g transform={`translate(0,${lerp(120, 0, rp(t, bOpt, 0.4, EZ))})`}><PillS x={slotR} y={333} s="optimistic backtest" bg={POS} size={32} k={spg(t, bOpt)} t={t} /></g>
      <Link x1={slotR} y1={370} x2={slotR} y2={NY - 90} t={t} at={b94 - 0.3} d={0.3} c={POS} packet={false} />
      <Link x1={slotL + 40} y1={NY - 40} x2={BX - 70} y2={NY - 40} t={t} at={bBetw} d={0.4} c={TEAL} />
      <Link x1={slotR - 40} y1={NY - 40} x2={BX + 70} y2={NY - 40} t={t} at={bBetw} d={0.4} c={TEAL} />
    </g>}
    {/* P2 · ambiguous candles get counted as wins */}
    {ph2 > 0 && <g opacity={ph2}>
      {[0, 1, 2, 3, 4].map((i) => { const x = 520 + i * 220, y = 280; const s = back(t, bWhere + i * 0.08, 0.35); const fly = rp(t, bCnt + i * 0.1, 0.6, EIO);
        return <g key={i}>
          {s > 0 && <g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}><MiniCandle x={x} y={y} s={0.6} t={t + i} q={i % 2 === 0} /></g>}
          <Link x1={x} y1={y + 40} x2={BX + (i - 2) * 18} y2={NY - 26} t={t} at={bWhere + 0.3 + i * 0.06} d={0.35} c={TEAL} o={0.7} />
          {fly > 0 && fly < 1 && <circle cx={lerp(x, BX + (i - 2) * 18, fly)} cy={lerp(y, NY, fly) - Math.sin(fly * Math.PI) * 60} r={10} fill={TEAL} />}
        </g>; })}
      <LbS x={960} y={410} s="ambiguous candles" size={30} c={W(0.8)} k={spg(t, bAmb)} t={t} />
      <PillS x={560} y={135} s="software" size={34} k={spg(t, Math.min(bHow, bSoft))} t={t} />
      <PillS x={960} y={135} s="eyeballing" size={34} k={spg(t, bEye)} t={t} />
      <PillS x={1360} y={135} s="discretion" size={34} k={spg(t, bDisc)} t={t} />
      {t >= bHow && <Pulse x={560} y={135} t={t} at={bHow} c="#fff" R={110} n={1} />}
    </g>}
    {/* P3 · can't reproduce, but I know where it lives */}
    {ph3 > 0 && <g opacity={ph3}>
      <PillS x={BX} y={250} s="his exact number" size={36} k={spg(t, bCant)} t={t} />
      <Xb x={BX + 190} y={250} r={24} e={spg(t, bCant + 0.15)} />
      <LbS x={BX} y={320} s="can't reproduce" size={32} c={NEG} k={spg(t, bCant + 0.25)} t={t} />
      <PillS x={620} y={250} s="data feed may differ" size={32} k={spg(t, bData)} t={t} />
      <PillS x={BX} y={395} s="it lives here" bg={TEAL} size={36} k={spg(t, bLivesW - 0.2)} t={t} />
      {t >= bLives && <Halo x={BX} y={NY} t={t} at={bLives} c={TEAL} r0={80} R={160} />}
      {t >= bLives && <Pulse x={BX} y={NY} t={t} at={bLives + 0.2} c={TEAL} R={180} n={2} />}
    </g>}
    {/* P4 · 65.7% of optimistic wins sit inside the entry candle */}
    {ph4 > 0 && <g opacity={ph4} transform={`translate(${gj},0)`}>
      {Array.from({ length: 120 }, (_, i) => { const f = i / 120; const a = -Math.PI / 2 + f * Math.PI * 2; const r = RR - 18 - (i % 3) * 18; const inW = f < wedge / 100 && t >= bP657;
        return <circle key={i} cx={RX + Math.cos(a) * r} cy={RY + Math.sin(a) * r} r={inW ? 5 : 3.5} fill={inW ? NEG : W(0.5)} />; })}
      {t >= bP657 && wedge > 0.2 && <path d={arc(RX, RY, RR + 10, 0, Math.min(0.9999, wedge / 100))} fill="none" stroke={NEG} strokeWidth={7} strokeLinecap="round" />}
      <circle cx={RX} cy={RY} r={RR + 10} fill="none" stroke={W(0.25)} strokeWidth={1.4} />
      {t >= bIns && t < bP657 + 0.3 && (() => { const a = -Math.PI / 2 + ((t - bIns) * 2.2) % (Math.PI * 2); return <line x1={RX} y1={RY} x2={RX + Math.cos(a) * (RR + 20)} y2={RY + Math.sin(a) * (RR + 20)} stroke="#fff" strokeWidth={2.4} opacity={0.8} />; })()}
      <PillS x={RX} y={455} s="optimistic wins" size={30} k={spg(t, bIns + 0.1)} t={t} />
      <LbS x={RX} y={RY + 10} s="whole sample" size={28} c={W(0.6)} k={spg(t, bSample)} t={t} />
      <g opacity={on(t, bP657 - 0.05)}><Big x={1000} y={300} s={pc(wedge, 1)} size={140} c={NEG} /></g>
      {t >= bP657 + 1.2 && <Halo x={1000} y={250} t={t} at={bP657 + 1.2} c={NEG} r0={210} R={110} />}
      <LbS x={1000} y={355} s="of optimistic wins" size={30} c="#fff" k={spg(t, bP657 + 0.4)} t={t} />
      <g opacity={on(t, bInsW - 0.1)}><MiniCandle x={1520} y={260} s={0.62} t={t} /></g>
      <rect x={1520 - 26 * 0.62 - 12} y={260 - 28 * 0.62 - 12} width={52 * 0.62 + 24} height={36 * 0.62 + 24} rx={6} fill="none" stroke={NEG} strokeWidth={2.4} opacity={on(t, bInsW)} />
      <PillS x={1520} y={395} s="inside the entry candle" bg={NEG} size={30} k={spg(t, bInsW + 0.1)} t={t} />
      {t >= bUnk && [0, 1, 2, 3, 4, 5].map((k) => { const a = -Math.PI / 2 + (k / 6) * (K.inside / 100) * Math.PI * 2 + 0.2; const s = back(t, bUnk + k * 0.05, 0.3);
        return <text key={k} x={RX + Math.cos(a) * (RR + 46)} y={RY + Math.sin(a) * (RR + 46) + 14} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40 * s}>?</text>; })}
      <PillS x={1000} y={420} s="order unknown" bg={C.peach} size={34} k={spg(t, bUnknown - 0.3)} t={t} />
    </g>}
    {/* P5 · only the wins a candle can prove → 81.5 → back to 81.3 */}
    {ph5 > 0 && <g opacity={ph5}>
      <g opacity={1 - rp(t, bHook, 0.4)}>
        <Lvls x={560} lv={380} ppp={28} half={210} eL={rp(t, bProv, 0.4, EZ)} eT={rp(t, bProv + 0.1, 0.4, EZ)} labL="entry" labT="target" />
        <Cnd t={t} x={560} lv={380} ppp={28} k={{ o: 1, h: 6.8, l: 0, c: 6.2 }} w={70} col={POS} e={rp(t, bProv + 0.1, 0.5, EZ)} hlC={on(t, bClose)} />
        <PillS x={560} y={110} s="provable" size={34} k={spg(t, bProvW)} t={t} />
        {t >= bClose && <Pulse x={560 + 70} y={380 - 6.2 * 28} t={t} at={bClose} c={POS} R={90} n={2} />}
        <LbS x={640} y={380 - 6.2 * 28 + 10} s="close past target" size={30} c={POS} a="start" k={spg(t, bTgt)} t={t} />
      </g>
      <g opacity={on(t, bClose - 0.05)}><Toggle x={980} y={300} v={rp(t, bClose, 0.25, EZ)} s={0.7} /></g>
      <LbS x={980} y={370} s="provable wins only" size={30} c={W(0.85)} k={spg(t, bClose + 0.15)} t={t} />
      {t >= bW815 && <g transform={`translate(1420,250) scale(${wk}) translate(-1420,-250)`}><Big x={1420} y={300} s={pc(K.provable)} size={150} c="#fff" /></g>}
      {t >= bW815 && <Halo x={1420} y={250} t={t} at={bW815} c="#fff" r0={210} R={130} />}
      <Link x1={1270} y1={330} x2={NXv(K.provable) + 100} y2={NY - 160} t={t} at={bW815 + 0.05} d={0.35} c="#fff" bend={0.1} />
      {/* hook: right back where we started */}
      <Link x1={1220} y1={170} x2={720} y2={200} t={t} at={bHook} d={0.5} c={NEG} bend={-0.18} />
      <PillS x={560} y={215} s={`${pc(SRC.test.win)} · round 2`} bg={NEG} size={38} k={spg(t, bHook + 0.4)} t={t} />
      {t >= bStarted && <Pulse x={560} y={215} t={t} at={bStarted} c={NEG} R={160} n={2} />}
      {t >= bHook + 0.2 && <QMark t={t} x={1790} y={230} size={150} at={bHook + 0.2} fs={false} />}
    </g>}
  </Svg>;
};
void GOLD; void EIO; void shake;
