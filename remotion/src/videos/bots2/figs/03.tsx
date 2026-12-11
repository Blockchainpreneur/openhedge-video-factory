// BOTS v2 · 03_referee — Upgrade 1: a referee. v1's champion (backtest +$38,988 in 2025 → live −$3,335 in 2026, born Dec 2025, 0 live months);
// Bailey · Borwein · López de Prado · Zhu (random-walk example: all in-sample Sharpe > 0, ~53% negative out of sample); the referee's three
// slots (log every trial · deflated Sharpe · White's Reality Check); Harvey · Liu · Zhu t > 3.0; no crown without forward months (EMPTY slots);
// the résumé joke; relatives (family tree) → a crowd that thinks alike + "?". v2 = schematic only (no results).
import React from "react";
import { PersonBadge } from "../../gpt2/media";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, slam, shake, Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, Glow, path, count, Swarm, Crown, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, LILAC, POS, NEG, C, display } from "../../bots/motifs";
import { Padlock } from "../../bots/figs/01";
import { QMark } from "../../bots/story";
import { PaperCard } from "../story";
import { SRC, EXT } from "../data";
import { LuckyFan } from "./01";

const slamS = (t: number, at: number) => (t >= at ? 0.88 + 0.12 * slam(t, at) : 1);
const MINUS = "−";
const usd = (v: number, plus = false) => `${v < 0 ? MINUS : plus ? "+" : ""}$${fmtN(Math.abs(v))}`;

// ── skip · v1 swarm + "v1"; a gold dashed referee ring around it labelled "referee"; on "skipped" a coral strike + "v1: no referee".
export const Skipped: React.FC<{ t: number; bLast: number; bSkip: number }> = ({ t, bLast, bSkip }) => {
  const cx = 760, cy = 460; const s = rp(t, bSkip, 0.35, EIO);
  return <Svg>
    <Swarm x={cx} y={cy} r={250} t={t} n={800} />
    <circle cx={cx} cy={cy} r={300} fill="none" stroke={GOLD} strokeWidth={2.4} strokeDasharray="10 10" strokeDashoffset={t * 20} opacity={lerp(1, 0.35, s)} />
    <TickRing x={cx} y={cy} r={330} t={t} n={90} major={9} c={GOLD} o={lerp(0.6, 0.2, s)} spin={6} />
    <g opacity={rp(t, 0.1, 0.3)}><Lb x={cx} y={cy - 350} s="referee" size={32} c={GOLD} /></g>
    <g opacity={rp(t, bLast - 0.1, 0.3)}><Pill x={1520} y={330} s="v1 · last time" size={34} /></g>
    <Strike x0={cx - 330} y0={cy + 300} x1={cx + 330} y1={cy - 300} e={s} sw={5} />
    <g opacity={s} transform={`translate(1520,470) scale(${slamS(t, bSkip)})`}><Pill x={0} y={0} s="no referee" size={44} bg={NEG} /></g>
    {t >= bSkip && <Rings x={cx} y={cy} t={t} at={bSkip} c={NEG} R={340} n={2} />}
  </Svg>;
};

// ── crown · SPARKLE: swarm with the gold champion at its centre; 37,000,000 lands on "million"; crown slams up on "crowned"; "#1 of 37,000,000".
export const Crowned: React.FC<{ t: number; bCnt: number; bLand: number; bCrown: number; bChamp: number }> = ({ t, bCnt, bLand, bCrown, bChamp }) => {
  const v = count(t, bCnt, bLand - bCnt, SRC.botsTotal); const fly = rp(t, bCrown - 0.2, 0.4, EIO);
  return <Svg>
    <Swarm x={560} y={470} r={320} t={t} n={1100} champ={0} o={lerp(1, 0.55, rp(t, bCrown, 0.4))} />
    <Rings x={560} y={470} t={t} at={0} c={GOLD} R={240} n={3} />
    <line x1={560} y1={470} x2={lerp(560, 1340, fly)} y2={lerp(470, 560, fly)} stroke={GOLD} strokeWidth={1.6} strokeDasharray="3 5" opacity={fly} />
    <g opacity={rp(t, bCnt - 0.1, 0.2)} transform={`translate(1340,250) scale(${t >= bLand ? slamS(t, bLand) : 1})`}><Big x={0} y={0} s={fmtN(v)} size={110} c={t >= bLand ? "#fff" : W(0.85)} /></g>
    <g opacity={rp(t, bLand, 0.3)}><Lb x={1340} y={310} s="bots (v1)" size={30} c={W(0.7)} /></g>
    {t >= bCrown - 0.1 && <g transform={`translate(1340,600) scale(${slamS(t, bCrown)})`}><Crown x={0} y={0} t={t} size={70} e={rp(t, bCrown - 0.1, 0.4)} /></g>}
    {t >= bCrown && <><Rings x={1340} y={560} t={t} at={bCrown} c={GOLD} R={320} n={3} /><Rays x={1340} y={560} t={t} at={bCrown} c={GOLD} n={20} r0={100} r1={160} /></>}
    <g opacity={rp(t, bChamp - 0.1, 0.3)}><Pill x={1340} y={760} s={`#1 of ${fmtN(SRC.botsTotal)}`} size={36} /></g>
  </Svg>;
};

// ── bt / m38 / guess / live · backtest bar (2025) counts to "+$38,988" (CASH); "?" heartbeat on an empty live slot; CRASH: live 2026 bar
// "−$3,335" lands on "thirty-five", the crown tips coral. Bars on one $ axis (true scale).
export const BackLive: React.FC<{ t: number; bTwo5: number; bM38: number; bLand38: number; bGuess: number; bLive: number; bLand3: number }> = ({ t, bTwo5, bM38, bLand38, bGuess, bLive, bLand3 }) => {
  const base = 560, H = 300, sc = H / SRC.champ.bt2025; const bx = 560, lx = 1060; const sx = shake(t, bLive, 18);
  const v1 = count(t, bTwo5, bLand38 - bTwo5, SRC.champ.bt2025); const v2 = count(t, bLive, bLand3 - bLive, SRC.champ.total);
  const h1 = v1 * sc, h2 = Math.abs(v2) * sc; const beat = t >= bGuess && t < bLive ? 1 + 0.12 * Math.max(0, Math.sin((t - bGuess) * 9)) : 1;
  return <Svg>
    <g transform={`translate(${sx},0)`}>
      <line x1={300} x2={1300} y1={base} y2={base} stroke={W(0.55)} strokeWidth={1.5} />
      <Lb x={280} y={base + 10} s="$0" size={28} c={W(0.6)} a="end" />
      <rect x={bx - 80} y={base - h1} width={160} height={Math.max(0, h1)} fill={GOLD} fillOpacity={0.15} stroke={GOLD} strokeWidth={2.4} />
      <g opacity={rp(t, 0.1, 0.3)}><Lb x={bx} y={base + 50} s="backtest" size={32} c={W(0.85)} /></g>
      <g opacity={rp(t, bTwo5 - 0.1, 0.3)}><Lb x={bx} y={base + 90} s="2025" size={30} c={GOLD} /></g>
      <g opacity={rp(t, bTwo5 - 0.05, 0.2)} transform={`translate(${bx},${base - h1 - 34}) scale(${t >= bLand38 ? slamS(t, bLand38) : 1})`}><Big x={0} y={0} s={usd(v1, true)} size={96} c={t >= bLand38 ? GOLD : "#fff"} /></g>
      <g opacity={rp(t, bGuess - 0.1, 0.3)}>
        <rect x={lx - 80} y={base - 120} width={160} height={240} fill="none" stroke={W(0.5)} strokeWidth={1.6} strokeDasharray="8 8" opacity={1 - rp(t, bLive, 0.3)} />
        <Lb x={lx} y={base - 150} s="live · 2026" size={32} c={W(0.85)} />
        {t < bLive + 0.3 && <g transform={`translate(${lx},${base + 40}) scale(${beat})`} opacity={1 - rp(t, bLive, 0.3)}><Big x={0} y={0} s="?" size={140} c={C.peach} /></g>}
      </g>
      {t >= bLive && <rect x={lx - 80} y={base} width={160} height={Math.max(2, h2)} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeWidth={2.4} />}
      <g opacity={rp(t, bLive - 0.05, 0.2)} transform={`translate(${lx},${base + 130}) scale(${t >= bLand3 ? slamS(t, bLand3) : 1})`}><Big x={0} y={0} s={usd(v2)} size={96} c={t >= bLand3 ? NEG : "#fff"} /></g>
      <g opacity={rp(t, bLive + 0.3, 0.3)}><Lb x={lx} y={base + 190} s="9 months" size={30} c={W(0.7)} /></g>
    </g>
    <Crown x={1580} y={500} t={t} size={70} e={rp(t, 0, 0.5)} fall={bLive} />
    <g opacity={rp(t, 0.2, 0.3)}><Pill x={1580} y={660} s="v1 champion" size={30} /></g>
    {t >= bLand38 && <Rings x={bx} y={base - h1} t={t} at={bLand38} c={GOLD} R={300} n={3} />}
    {t >= bLive && <Rings x={lx} y={base} t={t} at={bLive} c={NEG} R={320} n={3} />}
  </Svg>;
};

// ── born / zero · a generation timeline (72 month ticks, Jan 2020 → Dec 2025); the champion sits on the very last tick ("Dec 2025" on
// "last generation"); on "zero" an EMPTY dashed ring "0 live months".
export const Born0: React.FC<{ t: number; bBorn: number; bLast: number; bZero: number; bMonths: number }> = ({ t, bBorn, bLast, bZero, bMonths }) => {
  const x0 = 200, x1 = 1120, y = 520; const n = SRC.months; const sweep = rp(t, 0, bLast + 0.2, EIO); const z = rp(t, bZero - 0.1, 0.4, EZ);
  return <Svg>
    <line x1={x0} x2={x1} y1={y} y2={y} stroke={W(0.5)} strokeWidth={1.4} />
    {Array.from({ length: n }, (_, i) => { const x = x0 + (i / (n - 1)) * (x1 - x0); const on = i / (n - 1) <= sweep; const last = i === n - 1;
      return <line key={i} x1={x} x2={x} y1={y - (i % 12 === 0 ? 26 : 12)} y2={y + (i % 12 === 0 ? 26 : 12)} stroke={last ? GOLD : on ? POS : W(0.3)} strokeWidth={last ? 3 : 1.4} strokeOpacity={on ? 0.9 : 0.6} />; })}
    <Lb x={x0} y={y + 70} s="Jan 2020" size={28} c={W(0.7)} />
    <g opacity={rp(t, bLast - 0.1, 0.3)}><Lb x={x1} y={y + 70} s={SRC.champ.born} size={34} c={GOLD} /></g>
    <g opacity={rp(t, bBorn - 0.1, 0.3)}><Crown x={x1} y={y - 120} t={t} size={44} /></g>
    <g opacity={rp(t, bLast, 0.3)}><Lb x={(x0 + x1) / 2} y={y - 60} s="72 months of evolution" size={28} c={W(0.6)} /></g>
    {t >= bLast && <Rings x={x1} y={y} t={t} at={bLast} c={GOLD} R={200} n={2} />}
    <g transform="translate(1520,470)" opacity={z}>
      <circle r={190} fill="none" stroke={W(0.65)} strokeWidth={2} strokeDasharray="10 10" strokeDashoffset={t * 15} />
      <TickRing x={0} y={0} r={215} t={t} n={60} major={5} c={W(0.3)} spin={-4} />
      <g transform={`scale(${slamS(t, bZero + 0.3)})`}><Big x={0} y={44} s="0" size={160} c="#fff" /></g>
      <Lb x={0} y={110} s="live months" size={30} c={W(0.8)} />
    </g>
    <line x1={x1 + 20} x2={1320} y1={y} y2={y} stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="4 8" opacity={z} />
    {t >= bMonths && <Rings x={1520} y={470} t={t} at={bMonths} c="#fff" R={260} n={2} />}
  </Svg>;
};

// ── pbo · PAPER: card "Bailey · Borwein · López de Prado · Zhu" (Probability of Backtest Overfitting) slides in; López de Prado badge on
// "López"; a small lucky fan below on "test", its gold line lights on "exactly".
export const PboCard: React.FC<{ t: number; bLopez: number; bTest: number; bExactly: number }> = ({ t, bLopez, bTest, bExactly }) => <>
  <Svg>
    <PaperCard x={1240} y={330} t={t} e={rp(t, 0, 0.7, EZ)} w={660} who={EXT.pbo.who} caption={EXT.pbo.what} ctx={EXT.pbo.ctx} col={GOLD} />
    <g opacity={rp(t, bTest - 0.1, 0.4)}><LuckyFan t={t} x={960} y={720} w={560} h={130} n={90} e={rp(t, bTest - 0.1, 0.8, EIO)} g={rp(t, bExactly, 0.5)} /></g>
    <g opacity={rp(t, bTest, 0.3)}><Lb x={1600} y={830} s="the test" size={30} c={W(0.75)} /></g>
    <TickRing x={460} y={420} r={210} t={t} n={90} major={9} c={C.peach} o={0.5} spin={5} />
  </Svg>
  <PersonBadge slug="marcos-lopez-de-prado" name="Marcos López de Prado" role="backtest overfitting" t={t} at={bLopez - 0.15} x={460} y={420} r={160} />
</>;

// ── rw / neg · the random-walk example (shape only): in-sample fan (left) every line ends above zero, "Sharpe > 0" on "positive"; PILL DOWN:
// the out-of-sample divider slams, the same lines continue on the right with about half ending below zero (coral); card value "53%".
const RW = (() => { const R = rng(53); const N = 24; return Array.from({ length: N }, (_, i) => {
  let v = 0; const is: number[] = [0]; const d = 0.25 + R() * 0.6; for (let s = 1; s <= 30; s++) { v += d + (R() - 0.5) * 1.6; is.push(v); } if (is[30] < 2) is[30] = 2 + R() * 3;
  let o = 0; const neg = i % 2 === 0 || i === 23; const od = (neg ? -1 : 1) * (0.2 + R() * 0.5); const os: number[] = [0]; for (let s = 1; s <= 24; s++) { o += od + (R() - 0.5) * 1.4; os.push(o); }
  if (neg && os[24] > -1.5) os[24] = -1.5 - R() * 2; if (!neg && os[24] < 1.5) os[24] = 1.5 + R() * 2;
  return { is, os, neg }; }); })();
export const RwNeg: React.FC<{ t: number; bRw: number; bEvery: number; bPos: number; bNeg: number; bLand: number; bNegW: number }> = ({ t, bRw, bEvery, bPos, bNeg, bLand, bNegW }) => {
  const ax = 160, aw = 480, bx = 720, bw = 420, y = 520, sc = 9; const e1 = rp(t, bRw, 1.4, EIO); const e2 = rp(t, bNeg + 0.2, 1.2, EIO);
  const posO = rp(t, bPos - 0.1, 0.4); const colOn = rp(t, bNegW - 0.6, 0.5);
  const v = count(t, bNeg + 0.6, bLand - bNeg - 0.6, EXT.pbo.oosNegPct);
  const isP = (p: number[], e: number) => path(p.slice(0, Math.max(1, Math.round(30 * e)) + 1).map((v, s) => [ax + (s / 30) * aw, y - v * sc] as const));
  const osP = (p: number[], e: number) => path(p.slice(0, Math.max(1, Math.round(24 * e)) + 1).map((v, s) => [bx + (s / 24) * bw, y - v * sc] as const));
  const dv = rp(t, bNeg - 0.05, 0.25, EZ);
  return <Svg>
    <line x1={ax - 20} x2={ax + aw + 10} y1={y} y2={y} stroke={W(0.45)} strokeWidth={1.4} />
    <Lb x={ax - 30} y={y + 10} s="0" size={28} c={W(0.6)} a="end" />
    {RW.map((r, i) => <path key={i} d={isP(r.is, e1)} fill="none" stroke={posO > 0.5 ? POS : W(0.6)} strokeOpacity={0.55} strokeWidth={1.4} />)}
    <g opacity={rp(t, bEvery - 0.3, 0.3)}><Lb x={ax + aw / 2} y={130} s="in-sample" size={34} c="#fff" /></g>
    <g opacity={posO} transform={`translate(${ax + aw / 2},780) scale(${slamS(t, bPos)})`}><Pill x={0} y={0} s="Sharpe > 0 · all" size={32} bg={POS} /></g>
    <g opacity={dv}>
      <line x1={(ax + aw + bx) / 2} x2={(ax + aw + bx) / 2} y1={lerp(y, 150, dv)} y2={lerp(y, 860, dv)} stroke="#fff" strokeWidth={2.4} strokeDasharray="8 6" />
      <line x1={bx - 10} x2={bx + bw + 20} y1={y} y2={y} stroke={W(0.45)} strokeWidth={1.4} />
      <Lb x={bx + bw / 2} y={130} s="out-of-sample" size={34} c="#fff" />
    </g>
    {e2 > 0 && RW.map((r, i) => <path key={i} d={osP(r.os, e2)} fill="none" stroke={colOn > 0.5 ? (r.neg ? NEG : POS) : W(0.6)} strokeOpacity={0.7} strokeWidth={1.6} />)}
    {t >= bNeg && <Rings x={(ax + aw + bx) / 2} y={y} t={t} at={bNeg} c={NEG} R={300} n={2} />}
    <PaperCard x={1510} y={330} t={t} e={1} w={640} who={EXT.pbo.who} value={t >= bNeg + 0.5 ? `${Math.round(v)}%` : undefined} caption={t >= bNeg + 0.5 ? "out-of-sample negative" : "all in-sample Sharpe > 0"} ctx={EXT.pbo.ctx} col={t >= bNeg ? NEG : GOLD} />
    {t >= bLand && <Rings x={1320} y={430} t={t} at={bLand} c={NEG} R={260} n={3} />}
  </Svg>;
};

// ── fix / log / dsr / rc · v2 adds the referee: a gold ring with 3 slots lighting one per cue (schematic, no numbers):
// "log every trial" (tally ticks fill the ring) · "deflated Sharpe" (the lucky gold line pressed down) · "Reality Check · White 2000" (best vs twin).
export const Referee: React.FC<{ t: number; bAdds: number; bRef: number; bLog: number; bDsr: number; bTried: number; bRc: number; bTwin: number; bCheck: number }> = ({ t, bAdds, bRef, bLog, bDsr, bTried, bRc, bTwin, bCheck }) => {
  const cx = 640, cy = 460, r = 230; const ring = rp(t, bRef - 0.3, 0.6, EIO);
  const slots = [{ s: "log every trial", b: bLog, y: 280, a0: -150, a1: -30 }, { s: "deflated Sharpe", b: bDsr, y: 470, a0: -30, a1: 90 }, { s: `Reality Check · White ${EXT.white.year}`, b: bRc, y: 660, a0: 90, a1: 210 }];
  const arc = (a0: number, a1: number, rr: number) => { const p = (a: number) => [cx + Math.cos((a * Math.PI) / 180) * rr, cy + Math.sin((a * Math.PI) / 180) * rr]; const [x0, y0] = p(a0 + 3), [x1, y1] = p(a1 - 3); return `M${x0},${y0} A${rr},${rr} 0 0 1 ${x1},${y1}`; };
  const cur = t >= bRc ? 2 : t >= bDsr ? 1 : t >= bLog ? 0 : -1;
  const tally = Math.floor(rp(t, bLog, 3.5) * 80); const press = rp(t, bTried - 0.6, 0.8, EIO);
  return <Svg>
    <g opacity={rp(t, 0, 0.3)}><Pill x={160} y={70} s="v2 · design" size={30} /></g>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={GOLD} strokeWidth={2.6} pathLength={1} strokeDasharray={`${ring} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
    <TickRing x={cx} y={cy} r={r + 26} t={t} n={120} major={10} c={GOLD} o={0.35 * ring} spin={4} />
    <g opacity={rp(t, bAdds - 0.2, 0.3)}><Lb x={cx} y={cy - r - 50} s="referee" size={34} c={GOLD} /></g>
    {slots.map((S, i) => { const on = rp(t, S.b - 0.05, 0.35, EZ); const [mx, my] = [cx + Math.cos(((S.a0 + S.a1) / 2) * Math.PI / 180) * (r + 40), cy + Math.sin(((S.a0 + S.a1) / 2) * Math.PI / 180) * (r + 40)];
      return <g key={i}>
        <path d={arc(S.a0, S.a1, r + 48)} fill="none" stroke={W(0.25)} strokeWidth={1.4} strokeDasharray="3 6" />
        {on > 0 && <Glow d={arc(S.a0, S.a1, r + 48)} c={i === cur ? GOLD : POS} sw={4} e={on} />}
        <line x1={mx} y1={my} x2={1110} y2={S.y} stroke={on > 0 ? GOLD : W(0.2)} strokeWidth={1.2} strokeDasharray="3 5" opacity={0.4 + 0.6 * on} />
        <circle cx={1140} cy={S.y} r={22} fill={on > 0 ? (i === cur ? GOLD : POS) : "none"} stroke={W(0.5)} strokeWidth={1.4} />
        {on > 0 && i !== cur && <path d={`M${1131},${S.y} L${1138},${S.y + 7} L${1150},${S.y - 7}`} fill="none" stroke="#0A0A0A" strokeWidth={3} strokeLinecap="round" />}
        <g opacity={lerp(0.35, 1, on)}><Lb x={1180} y={S.y + 12} s={S.s} size={36} c={i === cur ? "#fff" : W(0.75)} a="start" /></g>
        {t >= S.b && <Rings x={1140} y={S.y} t={t} at={S.b} c={GOLD} R={160} n={2} />}
      </g>; })}
    {/* inside the ring: one schematic per slot */}
    <g opacity={cur === 0 ? 1 : 0}>{Array.from({ length: tally }, (_, i) => { const a = (i / 80) * Math.PI * 2 - Math.PI / 2; return <line key={i} x1={cx + Math.cos(a) * 150} y1={cy + Math.sin(a) * 150} x2={cx + Math.cos(a) * 190} y2={cy + Math.sin(a) * 190} stroke={GOLD} strokeWidth={1.6} />; })}
      <Swarm x={cx} y={cy} r={120} t={t} n={300} o={0.8} /></g>
    <g opacity={cur === 1 ? 1 : 0}><g transform={`translate(0,${press * 60})`}><LuckyFan t={t} x={cx - 170} y={cy + 30} w={340} h={lerp(130, 60, press)} n={70} e={1} g={1} /></g>
      <path d={`M${cx - 40},${cy - 150} L${cx},${cy - 110} L${cx + 40},${cy - 150}`} fill="none" stroke={GOLD} strokeWidth={3} opacity={press} /></g>
    <g opacity={cur === 2 ? 1 : 0}>
      <line x1={cx - 140} x2={cx + 140} y1={cy + 20 + 14 * Math.sin(t * 2)} y2={cy + 20 - 14 * Math.sin(t * 2)} stroke={W(0.7)} strokeWidth={2} />
      <path d={`M${cx - 20},${cy + 110} L${cx},${cy + 30} L${cx + 20},${cy + 110} Z`} fill="none" stroke={W(0.6)} strokeWidth={2} />
      <circle cx={cx - 120} cy={cy - 10 + 14 * Math.sin(t * 2)} r={26} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={2.4} />
      <circle cx={cx + 120} cy={cy - 10 - 14 * Math.sin(t * 2)} r={26} fill="none" stroke={NEG} strokeWidth={2.4} strokeDasharray="6 5" opacity={rp(t, bTwin - 0.2, 0.3)} />
      <Lb x={cx - 120} y={cy - 60} s="best" size={28} c={POS} /><g opacity={rp(t, bTwin - 0.2, 0.3)}><Lb x={cx + 120} y={cy - 60} s="twin" size={28} c={NEG} /></g>
    </g>
    {t >= bRef && <Rings x={cx} y={cy} t={t} at={bRef} c={GOLD} R={360} n={3} />}
    {t >= bCheck && <Rings x={cx} y={cy} t={t} at={bCheck} c={POS} R={300} n={2} />}
  </Svg>;
};

// ── t3 · bell curve of t-ratios (axis 0…4); a threshold line slides to t = 3 on "three", tail beyond shaded; card "Harvey · Liu · Zhu"
// value "t > 3.0" (on "three"), ctx "new stock factors".
export const T3: React.FC<{ t: number; bHarvey: number; bBar: number; bThree: number }> = ({ t, bHarvey, bBar, bThree }) => {
  const X = (v: number) => 180 + v * 200, base = 660, Hh = 380; const pdf = (v: number) => Math.exp(-v * v / 2);
  const curve = Array.from({ length: 121 }, (_, i) => { const v = -0.8 + (i / 120) * 5.2; return [X(v), base - pdf(v) * Hh] as const; });
  const th = lerp(0, 3, rp(t, bBar, bThree - bBar + 0.1, EIO)); const ok = t >= bThree;
  const tail = [[X(th), base] as const, ...curve.filter((p) => p[0] >= X(th)), [X(4.4), base] as const];
  const dots = Array.from({ length: 40 }, (_, i) => { const R = rng(100 + i); const v = Math.abs((R() + R() + R() - 1.5) * 2.2); return v; });
  return <Svg>
    <line x1={X(-0.9)} x2={X(4.5)} y1={base} y2={base} stroke={W(0.55)} strokeWidth={1.5} />
    {[0, 1, 2, 3, 4].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1={base} y2={base + 12} stroke={W(0.5)} /><Lb x={X(v)} y={base + 50} s={String(v)} size={30} c={v === 3 && ok ? GOLD : W(0.7)} /></g>)}
    <Lb x={X(4.5)} y={base + 96} s="t-ratio" size={30} c={W(0.75)} a="end" />
    <Glow d={path(curve)} c={W(0.9)} sw={2} e={rp(t, 0, 0.8, EIO)} />
    {th > 0.05 && <path d={path(tail) + " Z"} fill={GOLD} fillOpacity={0.14} stroke="none" />}
    {dots.map((v, i) => { const x = X(v), on = v >= th; const y = base - 20 - (i % 6) * 22 - 6 * Math.sin(t * 2 + i); return x < X(4.4) ? <circle key={i} cx={x} cy={y} r={4} fill={on && th > 0.5 ? GOLD : W(0.45)} opacity={rp(t, 0.3 + i * 0.02, 0.3)} /> : null; })}
    <g opacity={rp(t, bBar - 0.2, 0.3)}><line x1={X(th)} x2={X(th)} y1={base - Hh - 40} y2={base} stroke={GOLD} strokeWidth={3} /><Lb x={X(th)} y={base - Hh - 60} s="the bar" size={30} c={GOLD} /></g>
    {ok && <Rings x={X(3)} y={base - 100} t={t} at={bThree} c={GOLD} R={240} n={3} />}
    <PaperCard x={1480} y={360} t={t} e={rp(t, bHarvey - 0.4, 0.7, EZ)} w={580} who={EXT.hlz.who} value={ok ? `t > ${EXT.hlz.tMin.toFixed(1)}` : undefined} caption={ok ? "hurdle" : "a higher bar"} ctx={EXT.hlz.ctx} col={GOLD} />
  </Svg>;
};

// ── nocrown · STAMP: the crown under a padlock seal; EMPTY dashed forward-month slots appear on "forward" (open-ended, no count).
export const NoCrown: React.FC<{ t: number; bCrown: number; bFwd: number; bMonths: number }> = ({ t, bCrown, bFwd, bMonths }) => {
  const cx = 960, cy = 380; const st = rp(t, 0, 0.3, EZ);
  return <Svg>
    <Crown x={cx} y={cy + 30} t={t} size={70} o={lerp(1, 0.45, st)} />
    <g transform={`translate(${cx},${cy}) scale(${slamS(t, 0.02)})`} opacity={st}>
      <circle r={190} fill="none" stroke={TEAL} strokeWidth={3} />
      <circle r={175} fill="none" stroke={TEAL} strokeWidth={1.2} strokeDasharray="3 5" />
      <Padlock x={0} y={60} s={0.7} c={TEAL} />
    </g>
    {t >= 0.02 && <Rings x={cx} y={cy} t={t} at={0.02} c={TEAL} R={360} n={3} />}
    <g opacity={rp(t, bCrown - 0.1, 0.3)}><Pill x={cx} y={130} s="no crown yet" size={32} /></g>
    {Array.from({ length: 11 }, (_, i) => { const x = 330 + i * 116; const e = rp(t, bFwd + i * 0.07, 0.3, EZ); return <g key={i} opacity={e * (1 - i * 0.075)}><rect x={x - 40} y={680 + (1 - e) * 20} width={80} height={100} rx={10} fill="none" stroke={TEAL} strokeWidth={1.8} strokeDasharray="6 6" strokeDashoffset={t * 10} /></g>; })}
    <g opacity={rp(t, bFwd + 0.8, 0.3)}><Lb x={1660} y={745} s="…" size={48} c={TEAL} /></g>
    <line x1={cx} x2={cx} y1={cy + 190} y2={670} stroke={TEAL} strokeWidth={1.2} strokeDasharray="3 5" opacity={rp(t, bFwd, 0.4)} />
    <g opacity={rp(t, bMonths - 0.1, 0.3)}><Pill x={cx} y={850} s="forward months" size={34} bg={TEAL} /></g>
  </Svg>;
};

// ── joke · a thin résumé outline (crown in the header) draws on "résumé"; its "references" line stays EMPTY and blinks coral on "references".
export const Resume: React.FC<{ t: number; bNoLive: number; bRes: number; bRef: number }> = ({ t, bNoLive, bRes, bRef }) => {
  const e = rp(t, bRes - 0.3, 0.6, EZ); const x = 760, y = 440, w = 380, h = 500; const blink = t >= bRef ? 0.4 + 0.6 * Math.abs(Math.sin((t - bRef) * 5)) : 0;
  return <Svg>
    <g opacity={rp(t, bNoLive - 0.2, 0.4)} transform="translate(1440,420)">
      <circle r={150} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="10 10" strokeDashoffset={t * 15} />
      <Big x={0} y={40} s="0" size={130} /><Lb x={0} y={100} s="live months" size={28} c={W(0.8)} />
    </g>
    <Crown x={x} y={y - h / 2 + 130} t={t} size={36} e={rp(t, 0, 0.5)} />
    <g opacity={c01(e * 3)}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={16} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={2} pathLength={1} strokeDasharray={`${e} 1`} />
      {[0, 1, 2, 3].map((j) => <line key={j} x1={x - 140} x2={x - 140 + lerp(0, j === 3 ? 160 : 280, c01(e * 2 - 1 - j * 0.1))} y1={y - 40 + j * 40} y2={y - 40 + j * 40} stroke={W(0.55)} strokeWidth={2.4} />)}
      <Lb x={x - 140} y={y + 150} s="references" size={28} c={t >= bRef ? NEG : W(0.75)} a="start" />
      <line x1={x - 140} x2={x + 140} y1={y + 190} y2={y + 190} stroke={t >= bRef ? NEG : W(0.4)} strokeWidth={2.4} strokeDasharray="8 8" opacity={t >= bRef ? blink : 1} />
    </g>
    <g opacity={rp(t, bRes, 0.3)}><Pill x={x} y={y - h / 2 - 40} s="résumé" size={32} /></g>
    {t >= bRef && <Rings x={x} y={y + 190} t={t} at={bRef} c={NEG} R={220} n={2} />}
  </Svg>;
};

// ── catch · family tree: bots are relatives (binary fan from a few founders); links light on "relatives"; sibling clusters ringed on
// "independent"; "N = ?" pill on "counting".
const TREE = (() => { const lv = 5; const nodes: { x: number; y: number; p: number }[][] = []; for (let l = 0; l <= lv; l++) { const n = 2 ** l; nodes.push(Array.from({ length: n }, (_, i) => ({ x: 960 + (i - (n - 1) / 2) * (1500 / 2 ** lv) * 2 ** (lv - l), y: 150 + l * 110, p: Math.floor(i / 2) }))); } return nodes; })();
export const Relatives: React.FC<{ t: number; bRel: number; bCount: number; bInd: number; bHard: number }> = ({ t, bRel, bCount, bInd, bHard }) => {
  const links = rp(t, bRel - 0.3, 1.0, EIO); const cl = rp(t, bInd - 0.1, 0.5, EZ);
  return <Svg>
    {TREE.map((row, l) => row.map((nd, i) => { const par = l > 0 ? TREE[l - 1][nd.p] : null; const e = c01(links * 6 - l);
      return <g key={`${l}-${i}`}>
        {par && <line x1={par.x} y1={par.y} x2={lerp(par.x, nd.x, e)} y2={lerp(par.y, nd.y, e)} stroke={GOLD} strokeOpacity={0.55} strokeWidth={1.4} />}
        <circle cx={nd.x} cy={nd.y + (l === 5 ? 3 * Math.sin(t * 3 + i) : 0)} r={l === 5 ? 6 : 4} fill={l === 5 ? W(0.85) : W(0.5)} opacity={rp(t, 0.05 * l, 0.3)} />
      </g>; }))}
    {cl > 0 && TREE[3].map((nd, i) => <ellipse key={i} cx={nd.x} cy={TREE[5][0].y} rx={88 * cl} ry={30 * cl} fill="none" stroke={LILAC} strokeWidth={2} strokeDasharray="6 5" opacity={cl} />)}
    <g opacity={rp(t, bRel - 0.1, 0.3)}><Pill x={960} y={80} s="relatives" size={34} /></g>
    <g opacity={rp(t, bCount - 0.1, 0.3)} transform={`translate(960,800) scale(${slamS(t, bCount)})`}><Pill x={0} y={0} s="independent trials = ?" size={36} /></g>
    {t >= bHard && <Rings x={960} y={800} t={t} at={bHard} c={C.peach} R={260} n={2} />}
    {t >= bRel && <Rings x={960} y={150} t={t} at={bRel} c={GOLD} R={260} n={2} />}
  </Svg>;
};

// ── hook · RISER: the referee ring around a swarm that turns ALL one colour on "crowd"; the ring flickers (it can't fix that); "?" on "alike".
export const Crowd: React.FC<{ t: number; bRef: number; bCrowd: number; bAlike: number }> = ({ t, bRef, bCrowd, bAlike }) => {
  const sh = rp(t, bCrowd - 0.2, 0.9, EIO); const fl = t >= bCrowd ? 0.45 + 0.35 * Math.abs(Math.sin(t * 7)) : 1;
  return <Svg>
    <Swarm x={720} y={460} r={300} t={t + 14} n={1100} species={[{ c: LILAC, share: sh }]} />
    <circle cx={720} cy={460} r={340} fill="none" stroke={GOLD} strokeWidth={2.6} opacity={fl * rp(t, bRef - 0.3, 0.4)} />
    <TickRing x={720} y={460} r={366} t={t} n={120} major={10} c={GOLD} o={0.35 * fl} spin={4} />
    <g opacity={rp(t, bRef - 0.1, 0.3)}><Lb x={720} y={70} s="referee" size={32} c={GOLD} /></g>
    <g opacity={rp(t, bCrowd, 0.3)}><Pill x={720} y={860} s="one crowd, one idea" size={32} bg={LILAC} /></g>
    {t >= bCrowd && <Rings x={720} y={460} t={t} at={bCrowd} c={LILAC} R={420} n={3} />}
    {t > bAlike - 0.3 && <QMark t={t} at={bAlike - 0.3} x={1490} y={430} size={300} fs={false} />}
  </Svg>;
};
