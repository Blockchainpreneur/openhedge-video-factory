// BN v1 · 02_legend — Richard Dennis: $1,600 borrowed → $1,200 seat → $400 left; the $200M / $350M claims (no source found); legends compound (log spiral);
// 1983 bet with William Eckhart (a beam balance); 23 turtles (hex shell); his own money; the most expensive argument; $175M reportedly in ~5 years; "?".
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { Svg, Lb, Big, Pill, Glow, dr, path, fm, count, TickRing, Monogram, Shell, Breakout, W, rp, lerp, c01, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";

const arcD = (x: number, y: number, r: number, a0: number, a1: number) => { const p = (a: number) => [x + Math.cos(a) * r, y + Math.sin(a) * r] as const; const [sx, sy] = p(a0), [ex, ey] = p(a1);
  return `M${sx.toFixed(1)},${sy.toFixed(1)} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${ex.toFixed(1)},${ey.toFixed(1)}`; };
const TOP = -Math.PI / 2;

// ── dennis · "1970s" → RD monogram on "Richard"; $1,600 ring counts on "borrowed", lands on "dollars"; family = three small rings feeding it.
export const Borrow02: React.FC<{ t: number; bYr: number; bYoung: number; bRD: number; bBor: number; bLand: number; bFam: number }> = ({ t, bYr, bYoung, bRD, bBor, bLand, bFam }) => {
  const mv = rp(t, bRD, 0.7, EIO); const v = count(t, bBor, Math.max(0.3, bLand - bBor), SRC.dennis.borrowed); const ring = rp(t, bBor, 0.5); const fam = rp(t, bFam, 0.5);
  return <Svg>
    <Rings x={960} y={445} t={t} at={bYoung} c={C.peach} R={320} n={3} />
    <g opacity={rp(t, bYr, 0.5)}><Big x={lerp(960, 960, mv)} y={lerp(500, 150, mv)} s="1970s" size={lerp(170, 64, mv)} c={mv > 0.5 ? GOLD : "#fff"} /></g>
    {mv < 0.6 && <TickRing x={960} y={445} r={250} t={t} n={70} major={10} e={rp(t, 0, 1.6)} o={0.5 * (1 - mv)} />}
    <Monogram x={560} y={440} r={150} t={t} at={bRD} ini="RD" name="Richard Dennis" />
    {ring > 0 && <g opacity={ring}>
      <TickRing x={1340} y={440} r={210} t={t} n={96} major={8} e={ring} o={0.6} />
      <circle cx={1340} cy={440} r={180} fill="none" stroke={GOLD} strokeWidth={2.4} pathLength={1} strokeDasharray={`${c01(v / SRC.dennis.borrowed)} 1`} transform="rotate(-90 1340 440)" />
      <Big x={1340} y={470} s={`$${fm(v)}`} size={96} c={t >= bLand ? GOLD : "#fff"} />
      <Rings x={1340} y={440} t={t} at={bLand} c={GOLD} R={300} n={3} />
    </g>}
    {fam > 0 && <g opacity={fam}>{[-70, 0, 70].map((dx, k) => <g key={k}><circle cx={1340 + dx} cy={790} r={18} fill="none" stroke={W(0.8)} strokeWidth={2} />
      {dr(`M${1340 + dx},${770} Q${1340 + dx * 0.4},${720} ${1340},${662}`, fam, GOLD, 1.6, { strokeDasharray: "3 6" })}</g>)}<Lb x={1470} y={800} s="family" size={28} a="start" /></g>}
  </Svg>;
};

// ── seat → left · the $1,600 ring: 75% turns coral on "twelve" and flows to a ring "seat" token on "seat" (Chicago pill); $400 mint left on "four"; a small price line starts on "trading".
export const Seat02: React.FC<{ t: number; bTw: number; bSeat: number; bChi: number; bFour: number; bTrade: number }> = ({ t, bTw, bSeat, bChi, bFour, bTrade }) => {
  const cx = 1100, cy = 440, r = 220; const share = SRC.dennis.seat / SRC.dennis.borrowed; const tw = rp(t, bTw, 0.8, EIO); const st = rp(t, bSeat, 0.5); const four = rp(t, bFour, 0.5); const tr = rp(t, bTrade, 1.4, EIO);
  const lnPts = Array.from({ length: 50 }, (_, i) => { const u = i / 49; return [lerp(cx + 40, 1820, u), cy + r + 120 - 60 * u - 22 * Math.sin(u * 16)] as const; });
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 34} t={t} n={96} major={8} o={0.5} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={GOLD} strokeOpacity={0.35} strokeWidth={2} />
    {tw > 0 && <Glow d={arcD(cx, cy, r, TOP, TOP + Math.PI * 2 * share * tw)} c={NEG} sw={3} />}
    {four > 0 && <Glow d={arcD(cx, cy, r, TOP + Math.PI * 2 * share, TOP + Math.PI * 2 - 0.001)} c={POS} sw={3.2} o={four} />}
    <Big x={cx} y={cy + 36} s={four > 0.5 ? `$${fm(SRC.dennis.left)}` : `$${fm(SRC.dennis.borrowed)}`} size={110} c={four > 0.5 ? POS : "#fff"} />
    <g opacity={rp(t, bTw + 0.2, 0.4)}><Pill x={cx + 330} y={cy - 150} s={`−$${fm(SRC.dennis.seat)}`} bg={NEG} size={34} /></g>
    {st > 0 && <g opacity={st}>
      {dr(`M${cx - r - 10},${cy - 40} Q${(cx - r + 420) / 2 - 120},${cy - 210} 420,${cy - 60}`, st, NEG, 1.8, { strokeDasharray: "4 7" })}
      <TickRing x={420} y={cy} r={120} t={t} n={48} major={6} c={NEG} o={0.6} spin={-4} />
      <circle cx={420} cy={cy} r={92} fill="rgba(4,9,13,0.55)" stroke={NEG} strokeWidth={2.4} />
      <circle cx={420} cy={cy} r={34} fill="none" stroke={NEG} strokeWidth={2} /><circle cx={420} cy={cy} r={8} fill={NEG} />
      <Lb x={420} y={cy + 170} s="seat" size={30} c={NEG} />
    </g>}
    <g opacity={rp(t, bChi, 0.4)}><Pill x={420} y={cy + 230} s="Chicago" size={30} /></g>
    {tr > 0 && <Glow d={path(lnPts)} c={POS} sw={2.2} e={tr} />}
  </Svg>;
};

// ── much → none · "how much?" fork; $200M ring (left) and $350M ring (right) grow, both "reportedly"; "no source found" pill, rings go dashed.
export const Claims02: React.FC<{ t: number; bDep: number; b200: number; b350: number; bNone: number }> = ({ t, bDep, b200, b350, bNone }) => {
  const f = rp(t, bDep, 0.8, EIO); const a = rp(t, b200, 0.7, EIO), b = rp(t, b350, 0.7, EIO); const no = rp(t, bNone, 0.6);
  const ring = (x: number, r: number, e: number, s: string) => e > 0 && <g opacity={e * (1 - 0.45 * no)}>
    <TickRing x={x} y={430} r={r * e + 26} t={t} n={84} major={7} e={e} o={0.5} c={GOLD} />
    <circle cx={x} cy={430} r={r * e} fill="none" stroke={GOLD} strokeWidth={2.4} strokeDasharray={no > 0 ? "6 10" : undefined} />
    <Big x={x} y={458} s={s} size={r < 180 ? 74 : 92} c={GOLD} />
    <Lb x={x} y={430 + r + 80} s="reportedly" size={28} c={W(0.8)} />
  </g>;
  return <Svg>
    {t < b200 + 0.4 && <g opacity={1 - a}><QMark t={t} at={0} x={960} y={360} size={240} fs={false} /></g>}
    {f > 0 && a < 1 && <g opacity={0.8 * (1 - a)}>{dr(`M960,820 C960,680 640,700 640,560`, f, W(0.7), 2)}{dr(`M960,820 C960,680 1280,700 1280,560`, f, W(0.7), 2)}</g>}
    {ring(620, 150, a, "$200M")}
    {ring(1300, 200, b, "$350M")}
    {no > 0 && <g opacity={no}><Pill x={960} y={140} s="no source found" bg={NEG} size={34} /></g>}
  </Svg>;
};

// ── comp · "legends compound faster than accounts": a gold logarithmic spiral races out (legend) vs a near-flat mint line (account).
export const Spiral02: React.FC<{ t: number; bFast: number; bAcc: number }> = ({ t, bFast, bAcc }) => {
  const cx = 1060, cy = 440; const N = 260; const spin = rp(t, 0, 2.2, EIO);
  const pts = Array.from({ length: N }, (_, i) => { const th = (i / N) * Math.PI * 7; const r = 6 * Math.exp(0.17 * th); return [cx + Math.cos(th + t * 0.3) * r, cy + Math.sin(th + t * 0.3) * r * 0.92] as const; });
  const acc = rp(t, bAcc, 0.8, EIO);
  return <Svg>
    <TickRing x={cx} y={cy} r={380} t={t} n={144} major={12} o={0.35} />
    {[120, 240].map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke={W(0.08)} strokeDasharray="2 8" />)}
    <Glow d={path(pts)} c={GOLD} sw={2.4} e={spin} />
    <g opacity={rp(t, bFast, 0.4)}><Pill x={cx + 330} y={140} s="legend" bg={GOLD} size={32} /></g>
    {acc > 0 && <g><Glow d={`M160,820 C400,815 600,808 820,800`} c={POS} sw={2.4} e={acc} /><Lb x={160} y={780} s="account" size={30} c={POS} a="start" o={acc} /></g>}
  </Svg>;
};

// ── bet · 1983 + a beam balance: RD on the left, WE (William Eckhart) on the right on "William"; "bet" ring at the fulcrum; the beam tips toward RD on "taught".
export const Bet02: React.FC<{ t: number; bYr: number; bBet: number; bWE: number; bTaught: number }> = ({ t, bYr, bBet, bWE, bTaught }) => {
  const tilt = lerp(0, -7, rp(t, bTaught, 0.9, EIO)) + Math.sin(t * 1.4) * 1.2; const L = 430, fx = 960, fy = 560;
  return <Svg>
    <g opacity={rp(t, bYr, 0.4)}><Big x={960} y={170} s={`${SRC.dennis.bet}`} size={120} c={GOLD} /></g>
    {dr(`M${fx - 60},${fy + 120} L${fx},${fy} L${fx + 60},${fy + 120} Z`, rp(t, 0, 0.7), W(0.7), 2)}
    <line x1={fx - 200} x2={fx + 200} y1={fy + 120} y2={fy + 120} stroke={W(0.3)} strokeWidth={1.4} />
    <g transform={`rotate(${-tilt} ${fx} ${fy})`}>
      {dr(`M${fx - L},${fy} L${fx + L},${fy}`, rp(t, 0.1, 0.8), W(0.85), 2.4)}
      <line x1={fx - L} x2={fx - L} y1={fy} y2={fy - 70} stroke={W(0.5)} strokeWidth={1.4} />
      <line x1={fx + L} x2={fx + L} y1={fy} y2={fy - 70} stroke={W(0.5)} strokeWidth={1.4} />
      <g transform={`rotate(${tilt} ${fx - L} ${fy - 190})`}><Monogram x={fx - L} y={fy - 190} r={110} t={t} at={0} ini="RD" /></g>
      <g transform={`rotate(${tilt} ${fx + L} ${fy - 190})`}><Monogram x={fx + L} y={fy - 190} r={110} t={t} at={bWE} ini="WE" /></g>
    </g>
    <g opacity={rp(t, bWE + 0.2, 0.4)}><Pill x={fx + L} y={fy + 200} s="William Eckhart" size={28} /></g>
    <g opacity={rp(t, 0.3, 0.4)}><Pill x={fx - L} y={fy + 200} s="Richard Dennis" size={28} /></g>
    {t >= bBet && <g><circle cx={fx} cy={fy} r={20} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.4} /><Rings x={fx} y={fy} t={t} at={bBet} c={GOLD} R={200} n={3} />
      <g opacity={rp(t, bBet, 0.4)}><Pill x={fx} y={fy + 200} s="bet" bg={GOLD} size={30} /></g></g>}
    <g opacity={rp(t, bTaught, 0.4)}><Pill x={fx} y={fy - 260} s="teachable?" bg={POS} size={32} /></g>
  </Svg>;
};

// ── t23 → money · the shell: 23 cells light on "twenty-three" (2 gold), "23" lands; "2 weeks" = 14 day ticks; his own money = gold lines from the centre on "money".
export const Turtles02: React.FC<{ t: number; b23: number; bWeeks: number; bMoney: number }> = ({ t, b23, bWeeks, bMoney }) => {
  const cx = 820, cy = 450; const wk = rp(t, bWeeks, 0.6); const mo = rp(t, bMoney, 0.8, EIO);
  return <Svg>
    <Shell x={cx} y={cy} r={300} t={t} at={b23 - 0.2} n={SRC.dennis.turtles} gold={SRC.dennis.women} gap={0.035} />
    <g opacity={rp(t, b23 + 0.6, 0.4)}><Big x={1440} y={430} s={`${SRC.dennis.turtles}`} size={160} /></g>
    {wk > 0 && <g opacity={wk}>{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={1290 + i * 22} cy={540} r={6} fill={i < Math.round(14 * c01(wk * 1.3)) ? POS : "none"} stroke={POS} strokeWidth={1.4} />)}
      <Lb x={1433} y={600} s={`${SRC.dennis.trainWeeks} weeks`} size={34} c={POS} /></g>}
    {mo > 0 && <g opacity={mo}>
      {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2 + t * 0.2; return <line key={k} x1={cx} y1={cy} x2={cx + Math.cos(a) * 280 * mo} y2={cy + Math.sin(a) * 280 * mo} stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="3 7" />; })}
      <circle cx={cx} cy={cy} r={38} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={2.4} /><text x={cx} y={cy + 16} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={46} fontWeight={300}>$</text>
      <Pill x={1433} y={700} s="his own money" bg={GOLD} size={32} /></g>}
    <Rings x={cx} y={cy} t={t} at={bMoney} c={GOLD} R={360} n={3} />
  </Svg>;
};

// ── arg · "the most expensive way ever invented to win an argument": a huge gold $ ring vs a tiny speech ring.
export const Arg02: React.FC<{ t: number; bExp: number; bArg: number }> = ({ t, bExp, bArg }) => {
  const g = rp(t, bExp, 1.6, EIO); const R = lerp(90, 270, g); const s = rp(t, bArg, 0.5);
  return <Svg>
    <TickRing x={680} y={440} r={R + 30} t={t} n={120} major={10} c={GOLD} o={0.55} e={rp(t, 0, 0.6)} />
    <circle cx={680} cy={440} r={R} fill="none" stroke={GOLD} strokeWidth={2.6} />
    <text x={680} y={440 + R * 0.36} textAnchor="middle" fill={GOLD} fontFamily={display} fontWeight={300} fontSize={R}>$</text>
    {s > 0 && <g opacity={s} transform={`translate(1380,440) scale(${lerp(0.6, 1, s)})`}>
      <path d="M-60,-40 Q-60,-70 -30,-70 H30 Q60,-70 60,-40 V10 Q60,40 30,40 H-10 L-40,70 L-30,40 Q-60,40 -60,10 Z" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
      {[-24, 0, 24].map((dx) => <circle key={dx} cx={dx} cy={-15} r={5} fill="#fff" />)}
      <Lb x={0} y={140} s="argument" size={30} />
    </g>}
    <g opacity={s}><Big x={1080} y={480} s="≫" size={120} c={W(0.7)} /></g>
  </Svg>;
};

// ── turtles · the shell stays lit (23 cells), "turtles" pill on "turtles".
export const ShellName02: React.FC<{ t: number; bName: number }> = ({ t, bName }) => <Svg>
  <Shell x={960} y={430} r={320} t={t + 5} at={0} n={SRC.dennis.turtles} gold={SRC.dennis.women} gap={0.01} />
  <Rings x={960} y={430} t={t} at={bName} c={POS} R={420} n={3} />
  <g opacity={rp(t, bName, 0.4)}><Pill x={960} y={840} s="the turtles" bg={POS} size={36} /></g>
</Svg>;

// ── m175 · "$175M" with "reportedly" (on the word), lands on "seventy-five"; "≈ 5 years" = five year arcs light on "five".
export const M175: React.FC<{ t: number; bRep: number; bGo: number; bLand: number; bFive: number }> = ({ t, bRep, bGo, bLand, bFive }) => {
  const v = count(t, bGo, Math.max(0.3, bLand - bGo), 175, 100); const cx = 1240, cy = 430, r = 260; const f5 = rp(t, bFive, 1.0);
  return <Svg>
    <Shell x={460} y={440} r={210} t={t + 5} at={0} n={SRC.dennis.turtles} gold={SRC.dennis.women} gap={0.01} o={0.85} />
    <TickRing x={cx} y={cy} r={r + 30} t={t} n={120} major={10} o={0.5} />
    {Array.from({ length: SRC.dennis.years }, (_, k) => { const a0 = TOP + (k / 5) * Math.PI * 2 + 0.04, a1 = TOP + ((k + 1) / 5) * Math.PI * 2 - 0.04; const e = c01(f5 * 5 - k);
      return <g key={k}>{e > 0 && <Glow d={arcD(cx, cy, r, a0, lerp(a0, a1, e))} c={GOLD} sw={3} />}</g>; })}
    <g opacity={rp(t, bGo, 0.3)}><Big x={cx} y={cy + 46} s={`$${Math.round(v)}M`} size={140} c={t >= bLand ? GOLD : "#fff"} /></g>
    <g opacity={rp(t, Math.min(bRep, 0.2), 0.4)}><Pill x={cx} y={cy + 130} s="reportedly" size={30} /></g>
    <g opacity={f5}><Lb x={cx} y={cy + r + 110} s={`≈ ${SRC.dennis.years} years`} size={32} c={GOLD} /></g>
    <Rings x={cx} y={cy} t={t} at={bLand} c={GOLD} R={330} n={3} />
  </Svg>;
};

// ── how · "So what were the rules?" — a faint breakout chart draws under a big "?".
export const How02: React.FC<{ t: number; bRules: number }> = ({ t, bRules }) => <Svg>
  <Breakout x={240} y={220} w={1440} h={520} t={t} e={rp(t, 0, 1.6, EIO)} band={bRules} labels={false} o={0.32} />
  <QMark t={t} at={0.2} x={960} y={440} size={340} fs={false} />
</Svg>;

