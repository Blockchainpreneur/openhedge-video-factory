// TA v1 · 03_honest — the boring part that matters: formula cross-check (7th decimal), close → next open, the history cut on a random day
// (162,900 checks, 0 differences), the cheater peeking at tomorrow (caught 321 of 362), 0.1% slippage in and out; then the result:
// 51.9% beat random (a coin flip), typical 0.05% over two weeks = about $5 on $10,000 — a tip.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { TEAL } from "../../gpt2/hooks";
import { Rings, Rays } from "../../orb2/figs/01";
import { fmtN, Strike } from "../../exits1/figs/01";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, TwinRing, Bars362, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { QMark } from "../story";
import { Coin } from "./01";
import { SRC } from "../data";

const P = (r: number, a: number) => [Math.cos(a) * r, Math.sin(a) * r] as const;

// ── boring · a precision instrument: three counter-rotating tick rings; a crosshair on "boring"; a gold dot locks in the centre on "matters".
export const Boring: React.FC<{ t: number; bBoring: number; bMatters: number }> = ({ t, bBoring, bMatters }) => {
  const cx = 960, cy = 470; const ch = rp(t, bBoring, 0.6, EIO); const lk = rp(t, bMatters, 0.4);
  return <Svg>
    <TickRing x={cx} y={cy} r={330} t={t} n={180} major={15} e={rp(t, 0, 0.9)} o={0.6} spin={3} />
    <TickRing x={cx} y={cy} r={240} t={-t} n={120} major={10} e={rp(t, 0.2, 0.9)} o={0.5} spin={6} />
    <TickRing x={cx} y={cy} r={150} t={t} n={60} major={5} e={rp(t, 0.4, 0.9)} o={0.45} spin={10} />
    {ch > 0 && <g opacity={ch}>{dr(`M${cx - 420},${cy} L${cx + 420},${cy}`, ch, W(0.5), 1.4, { strokeDasharray: "4 7" })}{dr(`M${cx},${cy - 420} L${cx},${cy + 420}`, ch, W(0.5), 1.4, { strokeDasharray: "4 7" })}</g>}
    {lk > 0 && <><circle cx={cx} cy={cy} r={12 * lk} fill={GOLD} /><circle cx={cx} cy={cy} r={40} fill="none" stroke={GOLD} strokeWidth={2} opacity={lk} /><Rings x={cx} y={cy} t={t} at={bMatters} c={GOLD} R={300} n={3} /></>}
  </Svg>;
};

// ── lib → dec · two traces of the same formula: mine (gold) and an independent open-source library (white dashed) land on top of each other;
// on "match" the digit row appears, zeros fill to the 7th decimal place ("seventh"), "|Δ| < 10⁻⁷" on "place".
const OSC = Array.from({ length: 161 }, (_, i) => { const u = i / 160; return [lerp(240, 1680, u), 330 - Math.sin(u * 19) * 90 * Math.cos(u * 3.1) - Math.sin(u * 47) * 18] as const; });
export const Formula: React.FC<{ t: number; bInd: number; bLib: number; bMatch: number; bSeventh: number; bPlace: number }> = ({ t, bInd, bLib, bMatch, bSeventh, bPlace }) => {
  const a = rp(t, 0, 1.2, EIO), b = rp(t, bInd, 1.2, EIO); const m = rp(t, bMatch, 0.4);
  const fillTo = (k: number) => rp(t, lerp(bMatch + 0.3, bSeventh, k / 7), 0.15);
  return <Svg>
    <line x1={240} x2={1680} y1={330} y2={330} stroke={W(0.15)} strokeDasharray="2 8" />
    <Glow d={path(OSC)} c={GOLD} sw={2.6} e={a} />
    {dr(path(OSC), b, "#fff", 2, { strokeDasharray: "6 8" })}
    <g opacity={rp(t, 0.4, 0.4)}><circle cx={300} cy={130} r={9} fill={GOLD} /><Lb x={322} y={140} s="my formula" size={30} c={GOLD} a="start" /></g>
    <g opacity={rp(t, bInd, 0.4)}><line x1={760} x2={800} y1={130} y2={130} stroke="#fff" strokeWidth={2} strokeDasharray="6 6" /><Lb x={816} y={140} s="independent library" size={30} c="#fff" a="start" /></g>
    <g opacity={rp(t, bLib, 0.4)}><Pill x={1500} y={130} s="open-source" /></g>
    {m > 0 && <g opacity={m}>
      <Big x={498} y={720} s="0." size={120} c={W(0.85)} a="end" />
      {Array.from({ length: 7 }, (_, k) => { const x = 560 + k * 120; const on = fillTo(k + 1); const last = k === 6;
        return <g key={k}><rect x={x - 48} y={610} width={96} height={130} rx={14} fill="none" stroke={last && on > 0 ? GOLD : W(0.3)} strokeWidth={last && on > 0 ? 2.6 : 1.4} />
          <g opacity={on}><Big x={x} y={720} s="0" size={110} c={last ? GOLD : "#fff"} /></g>
          <Lb x={x} y={790} s={`${k + 1}`} size={26} c={last ? GOLD : W(0.5)} o={on} /></g>; })}
      {t > bSeventh && <Rings x={560 + 6 * 120} y={675} t={t} at={bSeventh} c={GOLD} R={200} n={2} />}
    </g>}
    <g opacity={rp(t, bPlace, 0.4)}><Big x={1680} y={700} s="|Δ| < 10⁻⁷" size={64} c={POS} a="end" /></g>
  </Svg>;
};

// ── close → open · daily candles; the data window (shaded) runs up to today's close ("data"), the close dot on "close", the signal fires on "fires";
// night boundary on "and", arrow to the next morning's open on "next", mint open dot on "open".
const DAYS = [{ o: 0, c: 30 }, { o: 30, c: 10 }, { o: 12, c: 55 }, { o: 52, c: 70 }, { o: 70, c: 48 }, { o: 50, c: 95 }, { o: 108, c: 120 }];
export const CloseOpen: React.FC<{ t: number; bData: number; bClose: number; bFires: number; bNight: number; bNext: number; bOpen: number }> = ({ t, bData, bClose, bFires, bNight, bNext, bOpen }) => {
  const x0 = 360, dw = 190, base = 640, k = 3; const yy = (v: number) => base - v * k; const sh = rp(t, bData, 0.9, EIO); const cl = DAYS[5]; const cx5 = x0 + 5 * dw, cx6 = x0 + 6 * dw;
  const nightX = cx5 + dw / 2; const ar = rp(t, bNext, 0.6, EIO);
  return <Svg>
    {sh > 0 && <rect x={x0 - 80} y={170} width={(nightX - x0 + 80) * sh} height={560} fill={W(0.035)} stroke="none" />}
    {sh > 0 && <g opacity={sh}><Lb x={x0 - 60} y={210} s="data used" size={28} c={W(0.7)} a="start" /></g>}
    {DAYS.map((d, i) => { if (i === 6 && t < bOpen) return null; const x = x0 + i * dw; const up = d.c >= d.o; const col = up ? POS : NEG; const hi = Math.max(d.o, d.c) + 14, lo = Math.min(d.o, d.c) - 14;
      return <g key={i} opacity={i === 6 ? rp(t, bOpen, 0.4) : rp(t, i * 0.08, 0.4)}><line x1={x} x2={x} y1={yy(hi)} y2={yy(lo)} stroke={col} strokeWidth={1.6} /><rect x={x - 28} y={yy(Math.max(d.o, d.c))} width={56} height={Math.max(3, Math.abs(d.c - d.o) * k)} rx={4} fill="none" stroke={col} strokeWidth={2.2} /></g>; })}
    {Array.from({ length: 7 }, (_, i) => <Lb key={i} x={x0 + i * dw} y={800} s={i === 5 ? "day" : i === 6 ? "next" : ""} size={28} c={W(0.7)} />)}
    {t > bClose && <g><circle cx={cx5 + 28} cy={yy(cl.c)} r={11} fill={GOLD} opacity={rp(t, bClose, 0.3)} /><g opacity={rp(t, bClose, 0.3)}><Lb x={cx5 - 24} y={yy(cl.c) - 20} s="close" size={30} c={GOLD} a="end" /></g></g>}
    {t > bFires && <><Rings x={cx5 + 28} y={yy(cl.c)} t={t} at={bFires} c={GOLD} R={160} n={3} /><g opacity={rp(t, bFires, 0.3)}><Pill x={cx5 + 28} y={yy(cl.c) - 150} s="signal" /></g></>}
    {t > bNight && dr(`M${nightX},180 L${nightX},760`, rp(t, bNight, 0.5), W(0.6), 1.8, { strokeDasharray: "4 8" })}
    {ar > 0 && dr(`M${cx5 + 40},${yy(cl.c) + 10} C${nightX},${yy(cl.c) + 120} ${nightX + 20},${yy(DAYS[6].o) + 120} ${cx6 - 36},${yy(DAYS[6].o)}`, ar, POS, 2.4)}
    {t > bOpen && <><circle cx={cx6 - 28} cy={yy(DAYS[6].o)} r={11} fill={POS} /><Rings x={cx6 - 28} y={yy(DAYS[6].o)} t={t} at={bOpen} c={POS} R={160} n={2} />
      <g opacity={rp(t, bOpen, 0.3)}><Lb x={cx6} y={yy(DAYS[6].c + 14) - 30} s="open" size={30} c={POS} /></g></>}
  </Svg>;
};

// ── cut → recalc · a long price history; a scissor line cuts it on "cut", jumps between random days on "random"; signal ticks recompute on "recalculated", flash on "signal".
const HIST = (() => { const R = rng(51); let w = 0; return Array.from({ length: 241 }, (_, i) => { const u = i / 240; w = w * 0.94 + (R() - 0.5) * 1.1; return [lerp(200, 1720, u), 470 - u * 120 - Math.sin(u * 8) * 50 + w * 30] as const; }); })();
const SIG = [18, 40, 61, 77, 95, 118, 133, 150, 171, 190, 212, 228];
const Scissor: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x},${y})`} fill="none" stroke={NEG} strokeWidth={2.4}><circle cx={-16} cy={-20} r={11} /><circle cx={16} cy={-20} r={11} /><line x1={-8} y1={-12} x2={14} y2={26} /><line x1={8} y1={-12} x2={-14} y2={26} /></g>;
export const History: React.FC<{ t: number; bCut: number; bRandom: number; bRecalc: number; bSig: number; cheat?: { at: number; peek: number; tom: number } }> = ({ t, bCut, bRandom, bRecalc, bSig, cheat }) => {
  const cuts = [150, 96, 182, 128]; const ci = t < bRandom ? 0 : Math.min(3, 1 + Math.floor((t - bRandom) * 2.2)); const ci2 = t < bRecalc ? ci : 3; const cutI = cuts[ci2];
  const cx = HIST[cutI][0]; const cutE = rp(t, bCut, 0.4); const rec = rp(t, bRecalc, 0.9); const fl = rp(t, bSig, 0.3) * (1 - rp(t, bSig + 0.5, 0.5));
  const ch = cheat ? rp(t, cheat.at, 0.6) : 0; const pk = cheat ? rp(t, cheat.peek, 0.6, EIO) : 0; const tm = cheat ? rp(t, cheat.tom, 0.4) : 0;
  const seen = HIST.slice(0, cutI + 1), unseen = HIST.slice(cutI);
  return <Svg>
    <Glow d={path(seen)} c={W(0.9)} sw={2.2} e={rp(t, 0, 1.0, EIO)} />
    <g opacity={cutE > 0 ? 0.25 : 1}><Glow d={path(unseen)} c={W(0.9)} sw={2.2} e={rp(t, 0.4, 0.8, EIO)} /></g>
    {cutE > 0 && <g opacity={cutE}><line x1={cx} x2={cx} y1={170} y2={780} stroke={NEG} strokeWidth={2} strokeDasharray="6 7" /><Scissor x={cx} y={150} /><Lb x={cx} y={830} s="random day" size={28} c={NEG} /></g>}
    {SIG.filter((i) => i < cutI).map((i, k) => { const [x, y] = HIST[i]; const e = t < bRecalc ? 1 : rp(t, bRecalc + 0.25 + k * 0.05, 0.3);
      return <g key={i} opacity={e * rp(t, 0.6 + k * 0.05, 0.3)}><line x1={x} x2={x} y1={y - 36} y2={y - 70} stroke={fl > 0 ? "#fff" : GOLD} strokeWidth={fl > 0 ? 3.4 : 2.4} strokeLinecap="round" /><circle cx={x} cy={y - 76} r={fl > 0 ? 6 : 4} fill={GOLD} /></g>; })}
    {rec > 0 && rec < 1 && <Rings x={cx} y={HIST[cutI][1]} t={t} at={bRecalc} c={GOLD} R={220} n={2} />}
    {ch > 0 && (() => { const [px, py] = HIST[cutI], [qx, qy] = HIST[cutI + 14]; return <g>
      <g opacity={ch}><Pill x={px - 180} y={250} s="cheater" bg={NEG} /></g>
      {dr(`M${px - 60},${py - 120} Q${(px + qx) / 2},${py - 260} ${qx},${qy - 30}`, pk, NEG, 2.6)}
      {pk > 0.9 && <path d={`M${qx - 14},${qy - 52} L${qx},${qy - 30} L${qx + 18},${qy - 48}`} fill="none" stroke={NEG} strokeWidth={2.6} strokeLinecap="round" />}
      <g opacity={ch}><ellipse cx={px - 60} cy={py - 120} rx={30} ry={17} fill="none" stroke={NEG} strokeWidth={2.4} /><circle cx={px - 60} cy={py - 120} r={7} fill={NEG} /></g>
      {tm > 0 && <><circle cx={qx} cy={qy} r={11} fill={NEG} opacity={tm} /><Rings x={qx} y={qy} t={t} at={cheat!.tom} c={NEG} R={150} n={2} /><g opacity={tm}><Lb x={qx + 30} y={qy + 90} s="tomorrow" size={30} c={NEG} a="start" /></g></>}
    </g>; })()}
  </Svg>;
};

// ── checks → zero · a ring of check ticks fills while 162,900 counts (lands on "hundred"); "0" + "differences" on "Zero".
export const Checks: React.FC<{ t: number; bLand: number; bChecks: number; bZero: number }> = ({ t, bLand, bChecks, bZero }) => {
  const cx = 700, cy = 470; const n = count(t, 0.05, bLand - 0.05, SRC.lookaheadChecks); const fr = c01(n / SRC.lookaheadChecks); const z = rp(t, bZero, 0.4);
  return <Svg>
    <g transform={`translate(${cx},${cy}) rotate(${t * 3})`}>{Array.from({ length: 180 }, (_, i) => { const a = (i / 180) * 6.283; const on = i / 180 < fr; const [x0, y0] = P(290, a), [x1, y1] = P(on ? 322 : 304, a);
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={on ? POS : W(0.25)} strokeWidth={on ? 2.2 : 1.2} />; })}</g>
    <circle cx={cx} cy={cy} r={250} fill="none" stroke={W(0.15)} strokeDasharray="2 8" />
    <Big x={cx} y={cy + 34} s={fmtN(n)} size={100} />
    <g opacity={rp(t, bChecks, 0.4)}><Lb x={cx} y={cy + 100} s="checks" size={32} c={POS} /></g>
    {z > 0 && <g opacity={z}><Big x={1400} y={540} s={`${SRC.lookaheadDiffs}`} size={260} c={POS} /><Lb x={1400} y={620} s="differences" size={34} c="#fff" />
      <Rings x={1400} y={460} t={t} at={bZero} c={POS} R={300} n={3} /></g>}
  </Svg>;
};

// ── caught (DING on the cue) · a ring of 362 ticks: a coral strike-ring flashes on the cue; 321 ticks light (counter lands after "twenty-one"); "of 362" on the second "sixty-two".
export const Caught362: React.FC<{ t: number; bStart: number; bLand: number; bOf: number }> = ({ t, bStart, bLand, bOf }) => {
  const cx = 960, cy = 450; const n = count(t, bStart, bLand - bStart, SRC.cheatCaught); const k = Math.round(n);
  return <Svg>
    <Rays x={cx} y={cy} t={t} at={0} c={NEG} n={24} r0={360} r1={180} />
    <Rings x={cx} y={cy} t={t} at={0} c={NEG} R={420} n={3} />
    <g transform={`translate(${cx},${cy}) rotate(-90)`}>{Array.from({ length: 362 }, (_, i) => { const a = (i / 362) * 6.283; const on = i < k; const [x0, y0] = P(300, a), [x1, y1] = P(on ? 346 : 318, a);
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={on ? NEG : W(0.3)} strokeWidth={on ? 2 : 1.2} opacity={rp(t, i * 0.0015, 0.3)} />; })}</g>
    <Big x={cx} y={cy + 40} s={fmtN(k)} size={150} c={NEG} />
    <g opacity={rp(t, bStart, 0.3)}><Lb x={cx} y={cy + 110} s="caught" size={34} c={NEG} /></g>
    <g opacity={rp(t, bOf, 0.35)}><Pill x={cx} y={860} s={`of ${SRC.signals} signals`} /></g>
  </Svg>;
};

// ── slip · one trade as an arc from entry to exit; "0.1%" lands on "percent"; a coral notch eats the entry on "in", the exit on "out".
export const Slip: React.FC<{ t: number; bTrade: number; bPct: number; bPctLand: number; bIn: number; bOut: number }> = ({ t, bTrade, bPct, bPctLand, bIn, bOut }) => {
  const xa = 420, xb = 1500, y = 600; const ar = rp(t, bTrade, 0.9, EIO); const v = count(t, bPct, bPctLand - bPct, SRC.slippagePct); const ni = rp(t, bIn, 0.4), no = rp(t, bOut, 0.4);
  const Notch = ({ x, e, up, at }: { x: number; e: number; up: boolean; at: number }) => <g opacity={e}>
    <line x1={x} x2={x} y1={y} y2={y + (up ? -70 : 70) * e} stroke={NEG} strokeWidth={3} strokeLinecap="round" />
    <circle cx={x} cy={y + (up ? -70 : 70) * e} r={8} fill={NEG} /><Rings x={x} y={y} t={t} at={at} c={NEG} R={150} n={2} /></g>;
  return <Svg>
    <line x1={260} x2={1660} y1={y} y2={y} stroke={W(0.25)} strokeDasharray="2 8" />
    {dr(`M${xa},${y} A${(xb - xa) / 2},${(xb - xa) / 2 * 0.55} 0 0,1 ${xb},${y}`, ar, W(0.8), 2.4)}
    <circle cx={xa} cy={y} r={12} fill={GOLD} opacity={rp(t, 0, 0.3)} /><circle cx={xb} cy={y} r={12} fill={POS} opacity={ar} />
    <g opacity={rp(t, bPct, 0.3)}><Big x={960} y={530} s={`${v.toFixed(1)}%`} size={150} c={NEG} /><Lb x={960} y={585} s="slippage" size={32} c={W(0.8)} /></g>
    <Notch x={xa} e={ni} up={false} at={bIn} /><Notch x={xb} e={no} up={false} at={bOut} />
    <g opacity={ni}><Pill x={xa} y={760} s="in" /></g><g opacity={no}><Pill x={xb} y={760} s="out" /></g>
  </Svg>;
};

// ── guess · the empty result axes (no bars yet) and a big "?" on "Guess".
export const Guess: React.FC<{ t: number; bGuess: number; bShow: number }> = ({ t, bGuess, bShow }) => <Svg>
  <Bars362 t={t} e={0} y={560} />
  <line x1={180} x2={1740} y1={560} y2={560} stroke={W(0.5)} strokeWidth={1.5} />
  {t > bGuess && <QMark t={t} at={bGuess} x={960} y={420} size={300} fs={false} />}
  {t > bShow && <Rings x={960} y={420} t={t} at={bShow} c={C.peach} R={320} n={2} />}
</Svg>;

// ── how · the random twin returns: 362 lands on "sixty-two", "?" on "how", the twin appears on "random".
export const How: React.FC<{ t: number; b362: number; bHow: number; bBeat: number; bRandom: number }> = ({ t, b362, bHow, bBeat, bRandom }) => {
  const n = count(t, 0.1, b362 - 0.1, SRC.signals);
  return <Svg>
    <TwinRing x={1100} y={470} r={290} t={t + 1} twin={bRandom + 1} link={bBeat + 1} />
    <Big x={420} y={500} s={fmtN(n)} size={150} c={GOLD} /><g opacity={rp(t, b362, 0.3)}><Lb x={420} y={570} s="signals" size={32} c={GOLD} /></g>
    {t > bHow && <QMark t={t} at={bHow} x={420} y={260} size={150} fs={false} />}
  </Svg>;
};

// ── res (COIN FLIP on the cue) → coin · Bars362 grow; 51.9% lands on "nine"; a coin flips on "coin"; a chart window lands on top on "software".
export const Result: React.FC<{ t: number; bLand: number; bCoin: number; bSoft: number }> = ({ t, bLand, bCoin, bSoft }) => {
  const v = count(t, 0.1, bLand - 0.1, SRC.beatPct); const sw = rp(t, bSoft, 0.5, EIO);
  return <Svg>
    <Bars362 t={t} e={rp(t, 0, 1.3, EIO)} y={610} h={300} />
    <Big x={180} y={300} s={`${v.toFixed(1)}%`} size={150} c={POS} a="start" />
    <g opacity={rp(t, bLand, 0.3)}><Lb x={186} y={360} s="beat a random stock" size={30} c={W(0.8)} a="start" /></g>
    <Coin x={1450} y={250} r={95} t={t} at={bCoin} />
    {t > bCoin && <Rings x={1450} y={250} t={t} at={bCoin} c={GOLD} R={220} n={2} />}
    {sw > 0 && <g transform={`translate(1450,${lerp(80, 250, sw) - 90})`} opacity={sw}>
      <rect x={-110} y={-70} width={220} height={140} rx={14} fill="rgba(4,9,13,0.75)" stroke="#fff" strokeWidth={2} />
      {[0, 1, 2, 3, 4, 5].map((i) => { const x = -80 + i * 32; const up = i % 2 === 0; const m = Math.sin(i * 1.4) * 14; return <g key={i}><line x1={x} x2={x} y1={m - 30} y2={m + 30} stroke={up ? POS : NEG} strokeWidth={1.4} /><rect x={x - 7} y={m - 16} width={14} height={32} fill="none" stroke={up ? POS : NEG} strokeWidth={1.6} /></g>; })}
    </g>}
  </Svg>;
};

// ── typ · the typical difference: two dots on a ruler (gold = indicator, mint = twin), a bracket on "difference", 0.05% lands on "percent", a 2-week arc of 10 ticks on "two weeks".
export const Typical: React.FC<{ t: number; bDiff: number; bZero: number; bLand: number; bWeeks: number }> = ({ t, bDiff, bZero, bLand, bWeeks }) => {
  const v = count(t, bZero, bLand - bZero, SRC.typical); const br = rp(t, bDiff, 0.4); const wk = rp(t, bWeeks, 0.7, EIO); const cx = 960, y = 640;
  return <Svg>
    <line x1={260} x2={1660} y1={y} y2={y} stroke={W(0.35)} />
    {Array.from({ length: 41 }, (_, i) => <line key={i} x1={lerp(260, 1660, i / 40)} x2={lerp(260, 1660, i / 40)} y1={y} y2={y + (i % 5 ? 10 : 22)} stroke={W(0.35)} />)}
    <circle cx={cx - 9} cy={y} r={12} fill={GOLD} opacity={rp(t, 0, 0.3)} /><circle cx={cx + 9} cy={y} r={12} fill={POS} opacity={rp(t, 0.2, 0.3)} />
    {br > 0 && <g opacity={br}><path d={`M${cx - 9},${y - 30} V${y - 46} H${cx + 9} V${y - 30}`} fill="none" stroke="#fff" strokeWidth={2} /><Lb x={cx} y={y + 70} s="typical difference" size={30} c={W(0.75)} /></g>}
    <g opacity={rp(t, bZero, 0.3)}><Big x={cx} y={430} s={`${v.toFixed(2)}%`} size={160} /></g>
    {wk > 0 && <g transform={`translate(${cx},${y})`}>{dr(`M-420,0 A420,300 0 0,1 420,0`, wk, POS, 2, { strokeOpacity: 0.7 })}
      {Array.from({ length: 10 }, (_, i) => { const a = Math.PI + (i + 0.5) / 10 * Math.PI; return <circle key={i} cx={Math.cos(a) * 420} cy={Math.sin(a) * 300} r={5} fill={POS} opacity={rp(t, bWeeks + i * 0.06, 0.2)} />; })}
      <g opacity={wk}><Pill x={480} y={-150} s="2 weeks" /></g></g>}
  </Svg>;
};

// ── five · area geometry: a $10,000 disc (on "ten-thousand-dollar"); the $5 disc has 1/2000 of its area (radius × √(1/2000)), appears on "about", "$5" on "five".
export const Five: React.FC<{ t: number; b10k: number; bAbout: number; bFive: number }> = ({ t, b10k, bAbout, bFive }) => {
  const R0 = 300; const r5 = R0 * Math.sqrt(SRC.dollarsPer10k / 10000); const big = rp(t, b10k, 0.8, EIO); const sm = rp(t, bAbout, 0.4); const cx = 760, cy = 470;
  return <Svg>
    <circle cx={cx} cy={cy} r={R0} fill="none" stroke={W(0.7)} strokeWidth={2.2} pathLength={1} strokeDasharray={`${big} 1`} />
    <TickRing x={cx} y={cy} r={R0 + 20} t={t} n={100} major={10} e={big} o={0.45} />
    <g opacity={big}><Big x={cx} y={cy + 30} s="$10,000" size={100} /><Lb x={cx} y={cy + 90} s="trade" size={30} c={W(0.7)} /></g>
    {sm > 0 && <g><circle cx={1400} cy={cy} r={r5} fill={GOLD} /><circle cx={1400} cy={cy} r={r5 + 14 + 6 * Math.sin(t * 5)} fill="none" stroke={GOLD} strokeWidth={1.6} opacity={sm} />
      {dr(`M${cx + R0 + 30},${cy} L${1400 - 40},${cy}`, sm, W(0.3), 1.2, { strokeDasharray: "2 8" })}<Rings x={1400} y={cy} t={t} at={bAbout} c={GOLD} R={160} n={2} /></g>}
    <g opacity={rp(t, bFive, 0.3)}><Big x={1400} y={cy - 70} s={`$${SRC.dollarsPer10k}`} size={130} c={GOLD} /></g>
  </Svg>;
};

// ── tip · "edge" struck on "edge"; the $5 dot drops into a tip jar on "tip".
export const Tip: React.FC<{ t: number; bEdge: number; bTip: number }> = ({ t, bEdge, bTip }) => {
  const st = rp(t, bEdge, 0.35, EIO); const drop = rp(t, bTip - 0.5, 0.5, EIO); const jx = 1250, jy = 520;
  return <Svg>
    <g opacity={rp(t, 0, 0.3)}><Big x={600} y={500} s="edge" size={150} c={W(0.9)} /><Strike x0={400} y0={500} x1={800} y1={410} e={st} sw={6} /></g>
    <g opacity={rp(t, 0.6, 0.4)}>{dr(`M${jx - 110},${jy - 140} V${jy + 110} Q${jx - 110},${jy + 150} ${jx - 70},${jy + 150} H${jx + 70} Q${jx + 110},${jy + 150} ${jx + 110},${jy + 110} V${jy - 140}`, rp(t, 0.6, 0.8), "#fff", 2.4)}
      <line x1={jx - 130} x2={jx + 130} y1={jy - 140} y2={jy - 140} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /></g>
    <circle cx={jx} cy={lerp(200, jy + 110, drop)} r={14} fill={GOLD} opacity={rp(t, 0.8, 0.3)} />
    <g opacity={rp(t, 0.8, 0.3) * (1 - drop)}><Lb x={jx + 30} y={210} s={`$${SRC.dollarsPer10k}`} size={40} c={GOLD} a="start" /></g>
    {t > bTip && <Rings x={jx} y={jy + 100} t={t} at={bTip} c={GOLD} R={200} n={2} />}
    <g opacity={rp(t, bTip, 0.3)}><Pill x={jx} y={jy + 230} s="tip" size={40} /></g>
  </Svg>;
};
void display; void TEAL; void Lb;
