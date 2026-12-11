// WH v1 · 08_leverage — capped leverage made it worse: no cap −$496k / 10× −$607k / 3× −$518k (each lands when spoken), "less leverage → bigger loss";
// 5 copiers still to zero at 3× (five small cliffs); the whale dives below $0 and is lifted by deposits from his other wallets; your copy can't (Shadow2 cut);
// his account and yours look the same → they split; "the excuse" = a clock "?".
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, Cliff, W, rp, lerp, c01, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { SRC } from "../data";
import { GlowE, fK, GlowC, Shadow2, shadowPts, shadowLast, CLK } from "./07";

/** leverage ring: 40 ticks (max 40×), `lev` ticks lit. */
const LevRing: React.FC<{ x: number; y: number; r?: number; lev: number; c: string; t: number; o?: number }> = ({ x, y, r = 54, lev, c, t, o = 1 }) => <g opacity={o} transform={`translate(${x},${y}) rotate(${-90 + Math.sin(t * 0.8) * 2})`}>
  {Array.from({ length: SRC.maxLev }, (_, i) => { const a = (i / SRC.maxLev) * Math.PI * 2; const on = i < lev; return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + (on ? 14 : 7))} y2={Math.sin(a) * (r + (on ? 14 : 7))} stroke={on ? c : W(0.3)} strokeWidth={on ? 2.4 : 1.2} />; })}
</g>;

// ── cap / x10 / x3 / less / more · three bars over $0; −$607k lands on "seven", −$518k on "eighteen"; less leverage (mint ↓) → bigger loss (coral pulse below the no-cap line).
export const CapBars: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCap, bTen, bM10, bL10, bThree, bM3, bL3, bLess, bMore] = b; const y0 = 330, sc = 0.7;
  const cols = [{ x: 560, lev: SRC.maxLev, lab: "no cap", v: SRC.copy.resultK, g0: -1, g1: 0 }, { x: 960, lev: 10, lab: "10×", v: SRC.copy.cap10K, g0: bM10, g1: bL10 }, { x: 1360, lev: 3, lab: "3×", v: SRC.copy.cap3K, g0: bM3, g1: bL3 }];
  const hd = [0, bTen, bThree]; const less = rp(t, bLess, 0.6); const more = rp(t, bMore, 0.5); const clamp = rp(t, bCap, 0.6, EIO);
  return <Svg>
    <line x1={300} x2={1620} y1={y0} y2={y0} stroke={W(0.55)} strokeWidth={1.5} />
    <Lb x={285} y={y0 + 10} s="$0" size={30} c={W(0.75)} a="end" />
    {cols.map((c, i) => { const he = rp(t, hd[i], 0.5); const g = c.g0 < 0 ? 1 : rp(t, c.g0, c.g1 - c.g0, EIO); const v = c.g0 < 0 ? c.v : count(t, c.g0, c.g1 - c.g0, c.v); const hh = Math.abs(c.v) * sc * g;
      const col = i === 0 ? W(0.7) : NEG; const pul = i > 0 && more > 0 ? 1 + 0.5 * Math.sin((t - bMore) * 8) * (1 - rp(t, bMore + 0.8, 0.6)) : 1;
      return <g key={i} opacity={he}>
        <LevRing x={c.x} y={180} lev={i === 0 ? c.lev : lerp(SRC.maxLev, c.lev, rp(t, hd[i], 0.8, EIO))} c={i === 0 ? W(0.8) : GOLD} t={t} />
        <Lb x={c.x} y={192} s={c.lab} size={30} c="#fff" />
        {(c.g0 < 0 || t >= c.g0) && <><rect x={c.x - 75} y={y0} width={150} height={hh} fill={col} fillOpacity={0.14} stroke={col} strokeWidth={2 * pul} />
          <Big x={c.x} y={y0 + hh + 75} s={fK(v)} size={64} c={i === 0 ? W(0.85) : NEG} /></>}
      </g>; })}
    {clamp > 0 && <g opacity={clamp * (1 - rp(t, bTen, 0.4))}><Pill x={960} y={y0 - 230} s="leverage cap" bg={GOLD} /></g>}
    {less > 0 && <g opacity={less}><line x1={1040} y1={95} x2={1280} y2={95} stroke={POS} strokeWidth={2.4} /><path d="M1268,85 L1282,95 L1268,105" fill="none" stroke={POS} strokeWidth={2.4} /><Pill x={1160} y={60} s="less leverage" bg={POS} /></g>}
    {more > 0 && <g opacity={more}>
      <line x1={460} x2={1460} y1={y0 + Math.abs(SRC.copy.resultK) * sc} y2={y0 + Math.abs(SRC.copy.resultK) * sc} stroke={W(0.6)} strokeDasharray="3 7" strokeWidth={1.5} />
      <Pill x={1620} y={y0 + Math.abs(SRC.copy.resultK) * sc + 120} s="bigger loss" bg={NEG} />
      <Rings x={960} y={y0 + Math.abs(SRC.copy.cap10K) * sc} t={t} at={bMore} c={NEG} R={200} n={3} />
      <Rings x={1360} y={y0 + Math.abs(SRC.copy.cap3K) * sc} t={t} at={bMore + 0.1} c={NEG} R={200} n={3} /></g>}
  </Svg>;
};

// ── five · five copiers still go to zero at 3×: five small cliffs fall one after another onto the dotted $0 line ("zero"), "5" + "3×".
export const Five0: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bZero, bThree] = b; const xs = [340, 650, 960, 1270, 1580];
  return <Svg>
    {xs.map((x, i) => <Cliff key={i} x={x} y={500} w={250} h={380} t={t} e={rp(t, 0.1 + i * 0.1, 0.9)} fall={bZero - 0.9 + (i - 2) * 0.18} seed={i + 11} peakAt={0.6 + 0.06 * Math.sin(i * 2)} />)}
    <Big x={960} y={210} s={`${SRC.copy.wiped3x}`} size={130} c={NEG} />
    <g opacity={rp(t, 0.3, 0.4)}><Lb x={1020} y={190} s="copiers" size={32} c={W(0.75)} a="start" /></g>
    <g opacity={rp(t, bZero, 0.4)}><Lb x={140} y={669} s="$0" size={30} c={W(0.75)} a="middle" /></g>
    <g opacity={rp(t, bThree, 0.4)}><Pill x={960} y={830} s="at 3×" bg={GOLD} /></g>
  </Svg>;
};

// ── how / dep / kept / top · "How?": the whale dives below $0 (several × his account) and deposits (mint arrows) lift him back; then 3 side wallets feed him.
const ZY = 520;
const TOP: { pts: [number, number][]; dep?: boolean }[] = [
  { pts: [[300, 430], [420, 380], [560, 330], [680, 400]] }, { pts: [[680, 400], [800, 640]] }, { pts: [[800, 640], [800, 470]], dep: true },
  { pts: [[800, 470], [900, 560], [1000, 700]] }, { pts: [[1000, 700], [1000, 460]], dep: true },
  { pts: [[1000, 460], [1100, 540], [1200, 660]] }, { pts: [[1200, 660], [1200, 440]], dep: true },
  { pts: [[1200, 440], [1350, 400], [1560, 360]] }];
export const TopUp: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bDraw, bDive, bSev, bDep, bWal, bArr] = b; const tm = [0.3, bDive, bDep - 0.5, bDep - 0.1, bDep + 0.3, bDep + 0.7, bDep + 1.1, bWal - 0.3];
  const wal = rp(t, bWal, 0.5); const ws = [[230, 250], [230, 400], [230, 760]] as const;
  return <Svg>
    <line x1={200} x2={1700} y1={ZY} y2={ZY} stroke={W(0.45)} strokeDasharray="2 8" strokeWidth={1.5} />
    <Lb x={1720} y={ZY + 10} s="$0" size={30} c={W(0.75)} a="start" />
    {TOP.map((s, i) => { const e = rp(t, tm[i], i === 0 ? 1.2 : 0.5, EIO); const d = path(s.pts);
      return <g key={i}>{s.dep ? (e > 0 && <g><GlowE d={d} c={POS} sw={2.8} e={e} />{e >= 0.98 && <path d={`M${s.pts[1][0] - 12},${s.pts[1][1] + 16} L${s.pts[1][0]},${s.pts[1][1]} L${s.pts[1][0] + 12},${s.pts[1][1] + 16}`} fill="none" stroke={POS} strokeWidth={2.8} />}</g>)
        : <GlowE d={d} c={W(0.9)} sw={2.4} e={e} />}</g>; })}
    <g opacity={rp(t, bSev, 0.5)}>
      {[580, 640, 700].map((y) => <line key={y} x1={760} x2={1240} y1={y} y2={y} stroke={NEG} strokeOpacity={0.45} strokeDasharray="2 6" />)}
      <Pill x={1450} y={700} s="several × account" bg={NEG} /></g>
    <g opacity={rp(t, bDep, 0.4)}><Pill x={1000} y={330} s="deposits" bg={POS} /></g>
    {wal > 0 && ws.map(([x, y], i) => <g key={i} opacity={wal}>
      <GlowC x={x} y={y} r={44} c={POS} e={wal} />
      <Lb x={x} y={y + 10} s="$" size={32} c={POS} />
      {t > bArr + i * 0.15 && dr(`M${x + 50},${y} C${x + 300},${y} ${[800, 1000, 1200][i] - 200},${[640, 700, 660][i] + 40} ${[800, 1000, 1200][i] - 10},${[640, 700, 660][i] + 10}`, rp(t, bArr + i * 0.15, 0.6), POS, 1.6, { strokeOpacity: 0.45 })}
    </g>)}
    {wal > 0 && <g opacity={wal}><Lb x={230} y={880} s="other wallets" size={28} c={POS} /></g>}
    <g opacity={1 - rp(t, bDraw + 1, 0.4)}><Big x={960} y={260} s="?" size={140} c={C.peach} /></g>
  </Svg>;
};

// ── you / din · your copy can't: the copier dives to $0 on "can't" while the whale gets topped up; "$100,000" → "$0" on "zero"; "copy over" on "over".
export const CopyCant: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bCant, bHund, bZero, bOver] = b; const [lx, ly] = shadowLast(); const { base } = shadowPts(1300, 380); const z = rp(t, bZero, 0.4);
  return <Svg>
    <Shadow2 t={t} e={rp(t, 0, 0.8, EIO)} cut={bCant} topup={0.4} />
    <g opacity={rp(t, 0.3, 0.4)}><Lb x={1640} y={300} s="whale" size={30} c={W(0.85)} a="end" /><Lb x={300} y={440 + base(0) + 60} s="your copy" size={30} c={POS} a="start" /></g>
    <g opacity={rp(t, bHund, 0.4) * (1 - z)}><Pill x={960 + lx} y={440 + ly - 120} s="$100,000" bg={POS} /></g>
    {z > 0 && <g opacity={z}><Big x={960 + lx + 60} y={440 + ly + 120} s="$0" size={110} c={NEG} a="start" /></g>}
    <Rings x={960 + lx} y={440 + ly} t={t} at={bZero} c={NEG} R={160} n={3} />
    <g opacity={rp(t, bOver, 0.4)}><Pill x={960 + lx - 260} y={440 + ly + 90} s="copy over" bg={NEG} /></g>
  </Svg>;
};

// ── look / not · on the chart his account and yours look the same (one line, "="); then they split ("≠"): his is topped up, yours ends at $0.
export const Same2: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bHis, bYours, bSame, bNot, bAcc] = b; const sp = rp(t, bNot, 0.9, EIO); const N = 100;
  const f = (u: number) => Math.sin(u * 7) * 0.16 + Math.sin(u * 2.3 + 0.5) * 0.2 + u * 0.15;
  const his = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [lerp(-620, 620, u), -f(u) * 340] as const; });
  const yours = Array.from({ length: Math.round(lerp(N, 62, sp)) + 1 }, (_, i) => { const u = i / N; return [lerp(-620, 620, u), -f(u) * 340 + 4 + sp * Math.pow(u / 0.62, 6) * (304 + f(0.62) * 340 - 4)] as const; });
  const yl = yours[yours.length - 1];
  return <Svg>
    <g transform="translate(960,420)">
      <line x1={-660} x2={660} y1={304} y2={304} stroke={W(0.35)} strokeDasharray="2 8" opacity={sp} />
      <GlowE d={path(his)} c={W(0.9)} sw={2.4} e={rp(t, bHis, 0.8, EIO)} />
      {t >= bYours && dr(path(yours), rp(t, bYours, 0.7, EIO), POS, 2.4, { strokeDasharray: sp > 0 ? undefined : "8 8" })}
      {sp >= 1 && <><circle cx={yl[0]} cy={yl[1]} r={7} fill={NEG} /><circle cx={yl[0]} cy={yl[1]} r={14 + 5 * Math.sin(t * 4)} fill="none" stroke={NEG} strokeWidth={2} /></>}
      {sp > 0 && [0.72, 0.84, 0.94].map((u, i) => { const p = his[Math.round(u * N)]; const e = rp(t, bNot + 0.5 + i * 0.2, 0.4); return <g key={i} opacity={e} transform={`translate(${p[0]},${p[1] + 50})`}><line y1={26} y2={-6} stroke={POS} strokeWidth={2.4} /><path d="M-8,2 L0,-8 L8,2" fill="none" stroke={POS} strokeWidth={2.4} /></g>; })}
    </g>
    <g opacity={rp(t, bHis, 0.4)}><Lb x={300} y={250} s="his account" size={32} c={W(0.85)} a="start" /></g>
    <g opacity={rp(t, bYours, 0.4)}><Lb x={300} y={790} s="yours" size={32} c={POS} a="start" /></g>
    <g opacity={rp(t, bSame, 0.4)}><Big x={1600} y={300} s="=" size={130} c={sp > 0.5 ? NEG : GOLD} />{sp > 0 && <line x1={1630} y1={190} x2={lerp(1630, 1570, sp)} y2={lerp(190, 300, sp)} stroke={NEG} strokeWidth={5} strokeLinecap="round" />}</g>
    <Rings x={1600} y={260} t={t} at={bNot} c={NEG} R={150} n={2} />
    <g opacity={rp(t, bAcc, 0.4)}><Pill x={1600} y={420} s="2 accounts" /></g>
  </Svg>;
};

// ── exc · "the excuse everybody uses": a ticking clock ring around the "?" (speed comes next).
export const ExcuseQ: React.FC<{ t: number; b: number[] }> = ({ t, b }) => <>
  <Svg><CLK x={960} y={470} r={360} t={t} e={rp(t, 0, 0.8)} arc={Math.min(60, Math.floor(t * 4) * 1.5)} c={NEG} o={0.8} />
    <g opacity={rp(t, b[0], 0.4)}><Pill x={960} y={890} s="the excuse" /></g></Svg>
  <QMark t={t} size={300} />
</>;
