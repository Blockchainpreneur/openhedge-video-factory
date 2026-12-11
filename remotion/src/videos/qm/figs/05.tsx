// QM v1 · 05_first — Question 1, the first test on daily bars: a radar scanner sweeping every stock (5,398 breakouts), a waffle + ring gauge
// (31% winners inside his 25–30% claim, guru 80% struck), the other side (−0.19% average), the balance beam (PF 0.93: $1.00 vs $1.08),
// the burn-rate ring, three real winners (OSTK 2020 +180%, Forty Seven 2019 +162%, Aeva 2025 +148%), 21 of 5,398 over +50%.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { fmtN, Strike, PHYL } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD } from "../motifs";
import { SRC } from "../data";
import { Check } from "./04";

const ang = (u: number) => -Math.PI / 2 + u * Math.PI * 2;
const arc = (cx: number, cy: number, r: number, u0: number, u1: number) => { const a0 = ang(u0), a1 = ang(u1); const big = u1 - u0 > 0.5 ? 1 : 0;
  return `M${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 ${big} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`; };

// ── scan / n · radar ring: a beam sweeps a sunflower of stocks; breakouts light gold; outer day-ring; 5,398 lands on "ninety-eight".  b = [every, day, n0, land, breakouts]
const RAD = PHYL(720, 330, 11.2); const RADC = (() => { const R = rng(54); return RAD.map(() => R()); })();
export const Scanner: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bEv, bDay, n0, land, bBr] = b; const cx = 960, cy = 470; const th = (t * 1.9) % (Math.PI * 2);
  const v = count(t, n0, land - n0, SRC.daily.breakouts); const lit = c01(v / SRC.daily.breakouts); const app = rp(t, 0, 0.8);
  return <Svg>
    <TickRing x={cx} y={cy} r={380} t={t} n={120} major={10} e={rp(t, 0, 0.9)} o={0.7} />
    {[150, 250].map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke={W(0.1)} strokeDasharray="2 8" />)}
    {t > bDay && <TickRing x={cx} y={cy} r={420} t={t} n={252} major={21} c={GOLD} e={rp(t, bDay, 0.8)} spin={-12} o={0.55} />}
    <g transform={`translate(${cx},${cy})`}>
      {Array.from({ length: 14 }, (_, k) => { const a = th - k * 0.05; return <line key={k} x1={0} y1={0} x2={Math.cos(a) * 375} y2={Math.sin(a) * 375} stroke={POS} strokeOpacity={0.5 * (1 - k / 14) * app} strokeWidth={k ? 6 : 2.4} />; })}
      {RAD.map(([x, y], i) => { const a = (Math.atan2(y, x) + Math.PI * 2) % (Math.PI * 2); const d = (th - a + Math.PI * 4) % (Math.PI * 2); const hit = d < 0.9 ? 1 - d / 0.9 : 0;
        const brk = RADC[i] < 0.12 && RADC[i] / 0.12 < lit; const show = t > bEv || i < 260;
        return show ? <circle key={i} cx={x} cy={y} r={brk ? 5 : 3} fill={brk ? GOLD : hit > 0 ? POS : "#fff"} opacity={(brk ? 0.95 : 0.25 + 0.6 * hit) * app} /> : null; })}
    </g>
    <Big x={cx} y={cy + 34} s={fmtN(v)} size={110} o={rp(t, n0 - 0.1, 0.3)} />
    <Lb x={cx} y={cy + 92} s="breakouts" size={30} c={GOLD} o={rp(t, bBr, 0.4)} />
    {t > land && <Rings x={cx} y={cy} t={t} at={land} c={GOLD} R={260} n={2} />}
  </Svg>;
};

// ── win / said / honest / guru · waffle (31% mint) + ring gauge (31%), his 25–30% band, honest check, "guru 80%" struck.
//    b = [w0, land, winners, b25, b30, enough, honest, guru, eighty]
const WCOL = 25, WROW = 20, WX0 = 170, WY0 = 230, WS = 26;
export const WinGauge: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [w0, land, bW, b25, b30, bEn, bHon, bGuru, b80] = b; const cx = 1320, cy = 470, R = 250;
  const v = count(t, w0, land - w0, SRC.daily.winPct); const nM = Math.round(500 * v / 100); const app = rp(t, 0, 0.7);
  const band = rp(t, b25, b30 - b25 + 0.2, EIO); const guru = rp(t, bGuru, 0.5); const st = rp(t, b80, 0.35);
  return <Svg>
    {Array.from({ length: 500 }, (_, i) => { const col = Math.floor(i / WROW), row = i % WROW; const m = i < nM;
      return <circle key={i} cx={WX0 + col * WS} cy={WY0 + row * WS} r={m ? 7 : 5} fill={m ? POS : "#fff"} opacity={(m ? 0.95 : 0.28) * app} />; })}
    <TickRing x={cx} y={cy} r={R} t={0} n={100} major={10} e={app} spin={0} o={0.6} />
    {v > 0 && <Glow d={arc(cx, cy, R - 22, 0, Math.max(0.001, v / 100))} c={POS} sw={5} />}
    {band > 0 && <><Glow d={arc(cx, cy, R + 40, 0.25, 0.25 + 0.05 * band)} c={GOLD} sw={7} />
      <Lb x={cx + 330} y={cy + 120} s="25–30%" size={34} c={GOLD} a="start" o={band} /></>}
    {guru > 0 && <g opacity={guru * (1 - 0.6 * st)}>{dr(arc(cx, cy, R - 60, 0, 0.8), guru, NEG, 2, { strokeDasharray: "5 7" })}</g>}
    <Big x={cx} y={cy + 40} s={`${Math.round(v)}%`} size={120} c={POS} o={rp(t, w0 - 0.1, 0.3)} />
    <Lb x={cx} y={cy + 100} s="winners" size={30} c={POS} o={rp(t, bW, 0.4)} />
    <g opacity={rp(t, bEn, 0.4)}><Pill x={1720} y={cy + 175} s="his claim" size={26} /></g>
    <Check x={cx} y={cy + 160} e={rp(t, bHon, 0.4)} r={28} />
    {t > bHon && <Rings x={cx} y={cy} t={t} at={bHon} c={POS} R={330} n={2} />}
    <g opacity={guru}><Pill x={cx} y={830} s="guru · 80%" size={32} />
      <Strike x0={cx - 130} y0={830} x1={cx + 130} y1={830} e={st} sw={5} /></g>
  </Svg>;
};

// ── but / avg · the other side: mirrored sorted trades around zero (mint winners above, coral losers below), equal stakes, gold mean −0.19%.
//    b = [other, same, average, zero, nine]
const NB = 120; const TR = (() => { const R = rng(31); const nW = Math.round(NB * 0.31); const w = Array.from({ length: nW }, (_, i) => 20 + Math.pow((i + 1) / nW, 3.2) * 180 * (0.8 + R() * 0.4)); const l = Array.from({ length: NB - nW }, () => -(30 + R() * 80));
  return [...l.sort((a, b) => b - a), ...w.sort((a, b) => a - b)]; })();
export const OtherSide: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bO, bSame, bAvg, z0, z1] = b; const X0 = 260, X1 = 1660, Y0 = 500; const bw = (X1 - X0) / NB; const e = rp(t, 0, 1.0, EIO); const oth = rp(t, bO, 0.5);
  const v = count(t, z0, z1 - z0, SRC.daily.avgTradePct); const mean = rp(t, bAvg, 0.9, EIO); const my = lerp(240, Y0 + 14, mean);
  return <Svg>
    <line x1={X0 - 20} x2={X1 + 20} y1={Y0} y2={Y0} stroke={W(0.5)} strokeWidth={1.4} />
    <Lb x={X0 - 40} y={Y0 + 9} s="0" size={28} a="end" />
    {TR.slice(0, Math.round(NB * e)).map((h, i) => { const x = X0 + i * bw + bw / 2; const pos = h > 0; const c = pos ? POS : NEG; const o = pos ? 0.85 : lerp(0.35, 0.95, oth);
      return <line key={i} x1={x} x2={x} y1={Y0} y2={Y0 - h} stroke={c} strokeOpacity={o} strokeWidth={bw * 0.55} />; })}
    {oth > 0 && <Glow d={`M${X0},${Y0 + 130} L${X0 + bw * NB * 0.69},${Y0 + 130}`} c={NEG} sw={2} e={oth} />}
    {/* equal stakes */}
    <g opacity={rp(t, bSame, 0.4)}>{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={lerp(X0 + 60, X1 - 60, k / 11)} cy={170} r={18} fill="none" stroke="#fff" strokeWidth={2} opacity={rp(t, bSame + k * 0.04, 0.3)} />)}
      <Lb x={960} y={128} s="same $ each" size={28} /></g>
    {mean > 0 && <><Glow d={`M${X0 - 20},${my} L${X1 + 20},${my}`} c={GOLD} sw={2.4} /><Lb x={X1 + 34} y={my + 9} s="average" size={26} c={GOLD} a="start" /></>}
    <Big x={960} y={790} s={`${v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)}%`} size={120} c={NEG} o={rp(t, z0 - 0.1, 0.3)} />
  </Svg>;
};

// ── pf / dollar / back · the balance beam: winners $1.00 (mint) vs losers $1.08 (coral); coins drop on `back` (SFX), it tips toward the losers.
//    b = [z0, land, dollar, back (coins), tilt ("back" word), eight]
export const Beam: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [z0, land, bD, bCoins, bTilt, b8] = b; const cx = 960, cy = 420, L = 440; const v = count(t, z0, land - z0, SRC.daily.pf);
  const tilt = lerp(0, 7, rp(t, bTilt, 1.0, EIO)) * Math.PI / 180; const end = (s: number) => [cx + Math.cos(tilt) * L * s, cy + Math.sin(tilt) * L * s] as const;
  const [lx, ly] = end(-1), [rx, ry] = end(1); const coinsL = Math.round(7 * rp(t, bD - 0.2, 0.6)); const coinsR = Math.round(8 * rp(t, bCoins, 1.6, (x) => x));
  const pan = (x: number, y: number, n: number, c: string, lab: string, o: number) => <g>
    <line x1={x} y1={y} x2={x - 100} y2={y + 150} stroke={W(0.4)} /><line x1={x} y1={y} x2={x + 100} y2={y + 150} stroke={W(0.4)} />
    <path d={`M${x - 130},${y + 150} Q${x},${y + 205} ${x + 130},${y + 150}`} fill="none" stroke={W(0.75)} strokeWidth={2.4} />
    {Array.from({ length: n }, (_, k) => <ellipse key={k} cx={x} cy={y + 160 - k * 15} rx={56} ry={11} fill="rgba(4,9,13,0.85)" stroke={c} strokeWidth={2.2} />)}
    <Big x={x} y={y + 290} s={lab} size={90} c={c} o={o} />
  </g>;
  return <Svg>
    <path d={`M${cx},${cy} L${cx - 70},${cy + 400} L${cx + 70},${cy + 400} Z`} fill="none" stroke={W(0.5)} strokeWidth={2} />
    <line x1={cx - 170} x2={cx + 170} y1={cy + 400} y2={cy + 400} stroke={W(0.5)} strokeWidth={2} />
    <Glow d={`M${lx},${ly} L${rx},${ry}`} c="#fff" sw={2.4} e={rp(t, 0, 0.8, EIO)} />
    <circle cx={cx} cy={cy} r={10} fill="#fff" />
    {pan(lx, ly, coinsL, POS, "$1.00", rp(t, bD, 0.4))}
    {pan(rx, ry, coinsR, NEG, "$1.08", rp(t, b8, 0.4))}
    {t > bCoins && <Rings x={rx} y={ry + 150} t={t} at={bCoins} c={NEG} R={180} n={2} />}
    <Big x={cx} y={190} s={v.toFixed(2)} size={130} c={v < 1 && t > land ? NEG : "#fff"} o={rp(t, z0 - 0.1, 0.3)} />
    <Lb x={cx} y={248} s="profit factor" size={30} o={rp(t, 0.2, 0.4)} />
    <Lb x={lx} y={ly - 40} s="winners" size={28} c={POS} o={rp(t, bD, 0.4)} />
    <Lb x={rx} y={ry - 40} s="losers" size={28} c={NEG} o={rp(t, bCoins, 0.4)} />
  </Svg>;
};

// ── burn · a slowly draining ring (mint arc shrinking, coral drips); "burn rate" pill on "burn".  b = [burn]
export const Burn: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 450, R = 270; const lev = lerp(1, 0.62, rp(t, 0, 3.2, (x) => x));
  return <Svg>
    <TickRing x={cx} y={cy} r={R + 30} t={t} n={96} major={8} o={0.5} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.12)} strokeWidth={10} />
    <Glow d={arc(cx, cy, R, 1 - lev, 0.9999)} c={POS} sw={8} />
    {Array.from({ length: 6 }, (_, k) => { const ph = ((t * 0.8) + k / 6) % 1; return <circle key={k} cx={cx + Math.sin(k * 2.1) * 30} cy={cy + R + 20 + ph * 140} r={6 * (1 - ph) + 2} fill={NEG} opacity={(1 - ph) * 0.9} />; })}
    <Big x={cx} y={cy + 70} s={`PF ${SRC.daily.pf.toFixed(2)}`} size={96} c={NEG} />
    <g opacity={rp(t, b[0], 0.4)}><Pill x={cx} y={cy - 90} s="burn rate" bg={NEG} size={32} /></g>
  </Svg>;
};

// ── big / ostk / ff / aeva · three real winners, each a mint mini-curve inside a tick ring; name+year pill, then the % lands on its spoken word.
//    b = 3 × [name, year, plus, land] + [real]
const CURVES = [180, 162, 148].map((g, k) => { const R = rng(70 + k); let w = 0; return Array.from({ length: 61 }, (_, i) => { const u = i / 60; w = w * 0.8 + (R() - 0.5) * 0.5; return [lerp(-150, 150, u), 110 - Math.pow(u, 1.6 + k * 0.2) * 230 + w * 22 * Math.sin(u * Math.PI)] as const; }); });
export const Winners3: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const xs = [400, 960, 1520], cy = 420; const real = b[12];
  const labs = [`${SRC.winners[0].t} · ${SRC.winners[0].y}`, `${SRC.winners[1].k} · ${SRC.winners[1].y}`, `${SRC.winners[2].k} · ${SRC.winners[2].y}`];
  return <Svg>
    {xs.map((x, k) => { const [bN, bY, bP, bL] = b.slice(k * 4, k * 4 + 4); const on = rp(t, bN, 0.5); const v = count(t, bP, bL - bP, SRC.winners[k].v); const end = CURVES[k][60];
      return <g key={k}>
        <TickRing x={x} y={cy} r={210} t={t + k} n={60} major={5} e={rp(t, 0.1 + k * 0.15, 0.8)} o={0.35 + 0.4 * on} />
        <circle cx={x} cy={cy} r={170} fill="none" stroke={W(0.1)} strokeDasharray="2 8" />
        <g transform={`translate(${x},${cy})`}>
          <g opacity={0.25 * (1 - on)}>{dr(path(CURVES[k]), rp(t, 0.2 + k * 0.15, 0.8), "#fff", 1.6)}</g>
          {on > 0 && <Glow d={path(CURVES[k])} c={POS} sw={2.6} e={rp(t, bN, bL - bN, EIO)} />}
          {t > bL && <><circle cx={end[0]} cy={end[1]} r={9} fill={POS} /><Rings x={end[0]} y={end[1]} t={t} at={bL} c={POS} R={140} n={2} /></>}
        </g>
        <g opacity={rp(t, bY, 0.4)}><Pill x={x} y={cy + 290} s={labs[k]} size={30} /></g>
        <Big x={x} y={cy + 410} s={`+${Math.round(v)}%`} size={96} c={POS} o={rp(t, bP - 0.1, 0.3)} />
      </g>; })}
    {t > real && t < b[0] && <Rings x={960} y={cy} t={t} at={real} c={POS} R={620} n={2} />}
  </Svg>;
};

// ── few / n21 / pay · 5,398 trades as a sunflower; 21 gold dots light up (> +50%), the rest turn into small coral loss ticks.
//    b = [n0, land, trades, n21 start, n21 land, fifty, small]
const FEW = PHYL(1350, 12, 9.6); const GOLD21 = (() => { const R = rng(21); const s = new Set<number>(); while (s.size < 21) s.add(Math.floor(200 + R() * 1140)); return s; })();
export const Few21: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [n0, land, bTr, g0, gL, b50, bSm] = b; const cx = 700, cy = 470; const v = count(t, n0, land - n0, SRC.daily.breakouts); const app = rp(t, 0, 0.8);
  const g = count(t, g0, gL - g0, SRC.daily.over50); const gi = [...GOLD21]; const small = rp(t, bSm, 1.6, (x) => x);
  return <Svg>
    <TickRing x={cx} y={cy} r={385} t={t} n={96} major={8} e={app} o={0.45} />
    <g transform={`translate(${cx},${cy})`}>
      {FEW.map(([x, y], i) => { if (GOLD21.has(i)) return null; const tk = c01(small * 1.3 - (i / FEW.length) * 0.3);
        return tk > 0 ? <line key={i} x1={x} x2={x} y1={y} y2={y + 4 + 9 * tk} stroke={NEG} strokeWidth={2} opacity={0.55 + 0.4 * tk} />
          : <circle key={i} cx={x} cy={y} r={2.8} fill="#fff" opacity={0.4 * app * (t > g0 ? 0.6 : 1)} />; })}
      {gi.slice(0, Math.round(g)).map((i, k) => { const [x, y] = FEW[i]; return <g key={i}><circle cx={x} cy={y} r={8} fill={GOLD} /><circle cx={x} cy={y} r={16 + 4 * Math.sin(t * 3 + k)} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.6} /></g>; })}
    </g>
    <Big x={1440} y={330} s={fmtN(v)} size={100} o={rp(t, n0 - 0.1, 0.3)} />
    <Lb x={1440} y={386} s="trades" size={30} o={rp(t, bTr, 0.4)} />
    <Big x={1440} y={590} s={`${Math.round(g)}`} size={150} c={GOLD} o={rp(t, g0 - 0.1, 0.3)} />
    <Lb x={1440} y={650} s="over +50%" size={32} c={GOLD} o={rp(t, b50, 0.4)} />
    <g opacity={rp(t, bSm, 0.5)}><Pill x={1440} y={790} s="small losses" bg={NEG} size={30} /></g>
  </Svg>;
};

void C; void EZ;
