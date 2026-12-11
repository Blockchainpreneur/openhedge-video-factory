// HFPAPER v1 · 05_test — Q3 "Every deal": the SEC filings (4,212 = 3,577 private placements + 635 registered direct, 1 cell = 1 deal, split ring TO SCALE),
// the dumb rule (day 0 filed → short at the next open → hold 20 trading days → buy back), the costs (−0.25% in, −0.25% out, −15%/yr borrow), 915 trades,
// then the guess: three NEUTRAL ghost arrows up / flat / down (no answer colour) + "?".
// Printed numbers (all SRC): 4,212 · 3,577 · 635 · Dec 2024 – Nov 2026 · 20 trading days · −0.25% · −0.25% · −15%/yr · 915.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, C, display, Link, Pulse, TickRing, arc, count, fmtN, pct, ContractClock } from "../motifs";
import { QMark } from "../story";
import { Pop, Halo, drift, back } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { Chip } from "../../trump/figs/03";
import { Charge, WHalo } from "../../trump/figs/01";
import { SRC } from "../data";

const D = SRC.deals, R = SRC.rules;

/** straight arrow from (x1,y1) to (x2,y2) with a head; e = draw progress. */
export const Arrow5: React.FC<{ x1: number; y1: number; x2: number; y2: number; c: string; w?: number; e?: number; o?: number; dash?: boolean; head?: number }> =
  ({ x1, y1, x2, y2, c, w = 4, e = 1, o = 1, dash = false, head = 22 }) => { const k = c01(e); if (k <= 0) return null;
  const ex = lerp(x1, x2, k), ey = lerp(y1, y2, k); const a = Math.atan2(y2 - y1, x2 - x1);
  const h1 = [ex - Math.cos(a - 0.5) * head, ey - Math.sin(a - 0.5) * head], h2 = [ex - Math.cos(a + 0.5) * head, ey - Math.sin(a + 0.5) * head];
  return <g opacity={o}>
    <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? "10 10" : undefined} />
    <path d={`M${h1[0]},${h1[1]} L${ex},${ey} L${h2[0]},${h2[1]}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </g>; };

/** filing document glyph (folded corner + lines). */
export const Doc5: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = GOLD, o = 1 }) =>
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-24,-32 H12 L24,-20 V32 H-24 Z M12,-32 V-20 H24" fill="rgba(4,9,13,0.7)" stroke={c} strokeWidth={2.4} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => <line key={i} x1={-14} x2={i === 2 ? 4 : 14} y1={-8 + i * 12} y2={-8 + i * 12} stroke={c} strokeWidth={2} strokeOpacity={0.8} />)}
  </g>;

/** the SEC as a thin-line columned building. */
const Columns: React.FC<{ x: number; y: number; c?: string; s?: number }> = ({ x, y, c = "#fff", s = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-62,-30 L0,-64 L62,-30 Z" fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.4} strokeLinejoin="round" />
    {[-44, -15, 15, 44].map((cx) => <line key={cx} x1={cx} x2={cx} y1={-22} y2={36} stroke={c} strokeWidth={3} />)}
    <line x1={-70} x2={70} y1={44} y2={44} stroke={c} strokeWidth={3} strokeLinecap="round" />
  </g>;

/** a company as a thin-line block with windows. */
const Company: React.FC<{ x: number; y: number; t: number; c?: string }> = ({ x, y, t, c = "#fff" }) =>
  <g transform={`translate(${x},${y})`}>
    <rect x={-46} y={-60} width={92} height={104} rx={4} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.4} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-32 + (i % 3) * 24} y={-46 + Math.floor(i / 3) * 28} width={14} height={16} rx={2} fill={c} fillOpacity={0.2 + 0.3 * (0.5 + 0.5 * Math.sin(t * 2 + i))} />)}
  </g>;

// ═════ q → sec · Ladder children (Q3 lit, TEAL): deal dots orbit the Q3 ring on "every deal", three of them flare white on "famous ones".  b = [q2, every, q2b, famous]
export const F5Open: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q2, every, q2b, fam] = b; const cx = 560, cy = 500, r = 202; const N = 36; const famous = [4, 17, 29];
  return <g>
    <Rings x={cx} y={cy} t={t} at={0.03} c={TEAL} R={620} n={4} />
    <TickRing x={cx} y={cy} r={420} t={t} n={120} major={10} c={W(0.2)} spin={3} e={rp(t, 0.1, 1)} />
    {Array.from({ length: N }, (_, i) => { const e = back(t, q2 + i * 0.025, 0.4); if (e <= 0) return null; const a = (i / N) * Math.PI * 2 + t * 0.12;
      const isF = famous.includes(i); const f = isF ? rp(t, q2b, 0.4) : 0; const dim = isF ? 1 : 1 - 0.55 * rp(t, q2b, 0.4);
      const pulse = t >= every ? 1 + 0.35 * Math.max(0, Math.sin((t - every) * 6 - i * 0.3)) * (1 - rp(t, every + 1.2, 0.4)) : 1;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      return <g key={i} opacity={dim}>
        <circle cx={x} cy={y} r={(6 + 8 * f) * e * pulse} fill={isF && f > 0 ? "#fff" : GOLD} />
        {f > 0 && <circle cx={x} cy={y} r={22 + 4 * Math.sin(t * 4 + i)} fill="none" stroke="#fff" strokeOpacity={0.6 * f} strokeWidth={1.6} />}
      </g>; })}
    {t >= every && <Pulse x={cx} y={cy} t={t} at={every} c={GOLD} R={330} n={3} />}
    {famous.map((i) => { const a = (i / N) * Math.PI * 2 + t * 0.12; return t >= fam ? <Halo key={i} x={cx + Math.cos(a) * r} y={cy + Math.sin(a) * r} t={t} at={fam} c="#fff" r0={14} R={70} /> : null; })}
    <Pop x={1180} y={850} t={t} at={q2 + 0.3}><Pill x={1180} y={850 + drift(t, 0, 3)} s="every deal?" bg={GOLD} size={32} /></Pop>
    <Pop x={1560} y={850} t={t} at={q2b}><Pill x={1560} y={850 + drift(t, 2, 3)} s="or famous ones?" size={32} /></Pop>
  </g>;
};

// ═════ sec → rule · filings: company files with the SEC (doc flies), "public"; 2 years of filings (Dec 2024 – Nov 2026); ROLL 1.2 s → 4,212 (lattice fills, 1 cell = 1 deal,
// split ring white) + impact halo; pp pill_up: GOLD arc 3,577 (to scale) + lattice gold; rdo pill_up: TEAL arc 635 + lattice tail teal.
//   b = [sec, public, sec2, file, SECw, k4212, filings, k4212b, pp, placements, rdo, offerings]
export const F5Filings: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sec, pub, sec2, file, secw, k42, fil, roll, pp, plc, rdo, off] = b;
  const RX = 1340, RY = 430, RR = 210; const v = t >= roll ? count(t, roll, 1.2, D.total) : 0; const lit = Math.round(v);
  const gold = rp(t, pp, 0.6, EIO), teal = rp(t, rdo, 0.6, EIO); const fG = D.privatePlacements / D.total;
  // lattice: 1 cell = 1 deal
  const cols = 66, st = 7, cell = 5, LX = 440 - (cols * st) / 2, LY = 340; const latE = rp(t, pub - 0.1, 0.8);
  const cells: React.ReactNode[] = [];
  if (latE > 0) for (let i = 0; i < D.total; i++) { const x = LX + (i % cols) * st, y = LY + Math.floor(i / cols) * st; const on = i < lit;
    const isG = i < D.privatePlacements; const col = on ? (isG ? (gold > i / D.privatePlacements ? GOLD : "#fff") : (teal > (i - D.privatePlacements) / D.rdo ? TEAL : "#fff")) : W(1);
    cells.push(<rect key={i} x={x} y={y} width={cell} height={cell} fill={col} fillOpacity={on ? 0.55 + 0.35 * Math.sin(t * 2.2 + i * 0.07) : 0.07 * latE} />); }
  // doc flight company → SEC
  const fl = rp(t, file - 0.15, 0.7, EIO); const dx = lerp(240, 620, fl), dy = 200 - Math.sin(fl * Math.PI) * 70;
  return <Svg>
    {/* company → SEC */}
    <Pop x={240} y={200} t={t} at={sec2}><Company x={240} y={200} t={t} /><Lb x={240} y={290} s="company" size={28} c={W(0.75)} /></Pop>
    <Pop x={620} y={200} t={t} at={sec}><Columns x={620} y={200} c={GOLD} /><Lb x={620} y={290} s="SEC" size={34} c={GOLD} /></Pop>
    {t >= sec && <Rings x={620} y={200} t={t} at={sec} c={GOLD} R={260} n={3} />}
    <Pop x={430} y={110} t={t} at={pub}><Chip x={430} y={110} s="public" t={t} on={1} c={GOLD} size={30} /></Pop>
    {t >= pub && <Pulse x={620} y={200} t={t} at={pub} c={GOLD} R={150} n={2} />}
    <Link x1={300} y1={200} x2={560} y2={200} t={t} at={sec2 + 0.2} d={0.5} c={W(0.5)} bend={-0.12} packet={false} />
    {fl > 0 && fl < 1 && <Doc5 x={dx} y={dy} s={0.8} />}
    {t >= secw && <Halo x={620} y={200} t={t} at={secw} c={GOLD} r0={60} R={110} />}
    {/* lattice */}
    <g opacity={latE}>{cells}</g>
    <Lb x={440} y={LY + 64 * st + 52} s="1 cell = 1 deal" size={28} c={W(0.6)} o={rp(t, k42 + 0.4, 0.5)} />
    {t >= fil && <Link x1={680} y1={230} x2={RX - RR - 30} y2={RY - 60} t={t} at={fil} d={0.6} c={GOLD} bend={-0.15} />}
    {/* split ring */}
    <g opacity={rp(t, pub, 0.5)}>
      <TickRing x={RX} y={RY} r={RR + 22} t={t} n={120} major={10} c={W(0.3)} spin={4} e={rp(t, pub, 1)} />
      <circle cx={RX} cy={RY} r={RR} fill="rgba(4,9,13,0.5)" stroke={W(0.18)} strokeWidth={14} />
      <circle cx={RX} cy={RY} r={RR - 46 + 3 * Math.sin(t * 2)} fill="none" stroke={W(0.14)} strokeWidth={1.2} strokeDasharray="2 8" />
    </g>
    {t >= roll && <path d={arc(RX, RY, RR, 0, Math.max(0.001, v / D.total))} fill="none" stroke="#fff" strokeOpacity={0.55 * (1 - gold * 0.6)} strokeWidth={14} />}
    {gold > 0 && <><path d={arc(RX, RY, RR, 0, Math.max(0.001, fG * gold))} fill="none" stroke={GOLD} strokeWidth={14} />
      <path d={arc(RX, RY, RR, 0, Math.max(0.001, fG * gold))} fill="none" stroke={GOLD} strokeOpacity={0.18} strokeWidth={36} /></>}
    {teal > 0 && <><path d={arc(RX, RY, RR, fG, fG + (1 - fG) * teal)} fill="none" stroke={TEAL} strokeWidth={14} />
      <path d={arc(RX, RY, RR, fG, fG + (1 - fG) * teal)} fill="none" stroke={TEAL} strokeOpacity={0.2} strokeWidth={36} /></>}
    <Pop x={RX} y={110} t={t} at={k42}><Chip x={RX} y={110} s="Dec 2024 – Nov 2026" t={t} on={1} c={GOLD} size={30} /></Pop>
    {t >= roll && <g transform={`translate(${RX},${RY + 44}) scale(${slam(t, roll + 1.2) || 1}) translate(${-RX},${-RY - 44})`}>
      <Big x={RX} y={RY + 44} s={fmtN(v)} size={128} c="#fff" /></g>}
    <Lb x={RX} y={RY + 100} s="deals" size={32} c={W(0.75)} o={rp(t, roll + 0.3, 0.4)} />
    {t < roll && <Lb x={RX} y={RY + 16} s="2 years" size={44} c={W(0.7)} o={rp(t, k42 + 0.2, 0.4) * (1 - rp(t, roll - 0.2, 0.2))} />}
    {t >= roll + 1.2 && <><Halo x={RX} y={RY} t={t} at={roll + 1.2} c="#fff" r0={RR} R={160} /><WHalo x={RX} y={RY + 4} w={340} h={130} t={t} at={roll + 1.2} c="#fff" R={70} /></>}
    {/* the split */}
    {t >= pp && <Rings x={RX} y={RY} t={t} at={pp} c={GOLD} R={420} n={3} />}
    <Pop x={1140} y={760} t={t} at={pp}><Big x={1140} y={772} s={fmtN(D.privatePlacements)} size={68} c={GOLD} /><Lb x={1140} y={826} s="private placements" size={30} c={GOLD} /></Pop>
    {t >= plc && <Halo x={1140} y={750} t={t} at={plc} c={GOLD} r0={60} R={100} />}
    <Link x1={RX - 120} y1={RY + RR - 20} x2={1150} y2={700} t={t} at={pp + 0.2} d={0.4} c={GOLD} packet={false} />
    {t >= rdo && <Rings x={RX} y={RY} t={t} at={rdo} c={TEAL} R={420} n={3} />}
    <Pop x={1580} y={760} t={t} at={rdo}><Big x={1580} y={772} s={fmtN(D.rdo)} size={68} c={TEAL} /><Lb x={1580} y={826} s="registered direct" size={30} c={TEAL} /></Pop>
    <Link x1={RX + 150} y1={RY + RR - 50} x2={1580} y2={700} t={t} at={rdo + 0.2} d={0.5} c={TEAL} packet={false} />
    {t >= off && <Pulse x={1580} y={760} t={t} at={off} c={TEAL} R={150} n={2} />}
  </Svg>;
};

// ═════ rule → k915 · the dumb rule on a 21-tick day line (TO SCALE in days): day 0 filed (GOLD doc slam) → day 1 short at the open (mint arrow) → 20-day hold sweep
// (contract clock hand) → day 20 buy back; then the costs drop in: −0.25% in (pill_down), −0.25% out, −15%/yr borrow band.
//   b = [rule, dumb, r1, filed, r2, open, r3, twenty, r4, cost, pays, slip, slip2, borrow, borrowW, year]
export const F5Rule: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rule, dumb, r1, filed, r2, open, r3, tw, r4, cost, pays, slip, slip2, bor, borw, yr] = b;
  const X0 = 200, DX = 62, Y = 470; const dx = (d: number) => X0 + d * DX; const X1 = dx(20);
  const hold = rp(t, r3, Math.max(0.8, r4 - r3), EIO); const day = 20 * hold;
  const sh = shake(t, slip, 10);
  return <Svg>
    <g transform={`translate(${sh},0)`}>
    <Pop x={960} y={130} t={t} at={rule} out={cost - 0.2}><Chip x={960} y={130} s="the rule" t={t} on={1} c="#fff" size={34} /></Pop>
    <Pop x={960} y={210} t={t} at={dumb} out={cost - 0.2}><Pill x={960} y={210 + drift(t, 1, 3)} s="dumb on purpose" size={30} /></Pop>
    {/* day line */}
    <line x1={X0 - 30} x2={lerp(X0 - 30, X1 + 40, rp(t, rule, 0.8, EZ))} y1={Y} y2={Y} stroke={W(0.55)} strokeWidth={2} />
    {Array.from({ length: 21 }, (_, d) => <line key={d} x1={dx(d)} x2={dx(d)} y1={Y - (d % 5 === 0 ? 14 : 7)} y2={Y + (d % 5 === 0 ? 14 : 7)} stroke={day >= d && d >= 1 && t >= r3 ? POS : W(0.6)} strokeWidth={1.8} opacity={rp(t, rule + d * 0.03, 0.3)} />)}
    {[0, 1, 20].map((d, i) => <Lb key={d} x={dx(d) + (i === 0 ? 14 : i === 1 ? -14 : 0)} y={Y + 48} s={`day ${d}`} size={28} c={W(0.7)} a={i === 0 ? "end" : i === 1 ? "start" : "middle"} o={rp(t, [r1, r2, r4][i], 0.4)} />)}
    {/* day 0 · filed */}
    {t >= r1 && <g transform={`translate(${dx(0)},${385}) scale(${slam(t, r1)}) translate(${-dx(0)},${-385})`}><Doc5 x={dx(0)} y={385} s={1.1} /></g>}
    {t >= r1 && <Rings x={dx(0)} y={385} t={t} at={r1} c={GOLD} R={200} n={3} />}
    <Pop x={dx(0) + 40} y={290} t={t} at={filed}><Pill x={dx(0) + 40} y={290} s="deal filed" bg={GOLD} size={30} /></Pop>
    {/* day 1 · short at the open */}
    <Arrow5 x1={dx(1)} y1={Y + 80} x2={dx(1)} y2={Y + 180} c={POS} w={5} e={rp(t, r2, 0.4, EZ)} />
    {t >= r2 && <Halo x={dx(1)} y={Y} t={t} at={r2} c={POS} r0={14} R={90} />}
    <Pop x={dx(1) + 210} y={Y + 140} t={t} at={open - 0.15}><Pill x={dx(1) + 210} y={Y + 140} s="short · next open" bg={POS} size={30} /></Pop>
    {/* hold sweep */}
    {t >= r3 && <><path d={`M${dx(1)},${Y} H${lerp(dx(1), X1, hold)}`} stroke={POS} strokeWidth={8} strokeLinecap="round" />
      <path d={`M${dx(1)},${Y} H${lerp(dx(1), X1, hold)}`} stroke={POS} strokeOpacity={0.18} strokeWidth={24} />
      <circle cx={lerp(dx(1), X1, hold)} cy={Y} r={10 + 2 * Math.sin(t * 6)} fill="#fff" /></>}
    <Pop x={(dx(1) + X1) / 2} y={385} t={t} at={tw - 0.1}><Pill x={(dx(1) + X1) / 2} y={385 + drift(t, 2, 3)} s={`${R.hold} trading days`} size={32} /></Pop>
    {/* day 20 · buy back */}
    <Arrow5 x1={X1} y1={Y - 40} x2={X1} y2={Y - 140} c="#fff" w={5} e={rp(t, r4, 0.4, EZ)} />
    {t >= r4 && <Halo x={X1} y={Y} t={t} at={r4} c="#fff" r0={14} R={90} />}
    <Pop x={X1} y={290} t={t} at={r4 + 0.1}><Pill x={X1} y={290} s="buy back" size={30} /></Pop>
    {/* contract clock (right) */}
    <ContractClock t={t} x={1700} y={Y} R={110} day={day} o={rp(t, r3 - 0.3, 0.5)} label="hold" />
    {/* costs */}
    <Pop x={960} y={130} t={t} at={cost}><Chip x={960} y={130} s="every trade pays" t={t} on={1} c={NEG} size={34} /></Pop>
    {t >= pays && <Pulse x={960} y={130} t={t} at={pays} c={NEG} R={160} n={2} />}
    {t >= slip && <g opacity={rp(t, slip, 0.2)} transform={`translate(0,${-90 * (1 - rp(t, slip, 0.45, EZ))})`}>
      <Big x={dx(1) + 20} y={Y + 300} s={pct(-R.slipIn, "", 2)} size={60} c={NEG} /><Lb x={dx(1) + 20} y={Y + 345} s="slippage in" size={28} c={NEG} /></g>}
    {t >= slip && <Rings x={dx(1) + 20} y={Y + 280} t={t} at={slip} c={NEG} R={160} n={2} />}
    {t >= slip2 && <g opacity={rp(t, slip2, 0.2)} transform={`translate(0,${-90 * (1 - rp(t, slip2, 0.45, EZ))})`}>
      <Big x={X1} y={Y + 300} s={pct(-R.slipOut, "", 2)} size={60} c={NEG} /><Lb x={X1} y={Y + 345} s="slippage out" size={28} c={NEG} /></g>}
    {t >= slip2 && <Rings x={X1} y={Y + 280} t={t} at={slip2} c={NEG} R={160} n={2} />}
    {/* borrow band along the hold */}
    {t >= bor && <><path d={`M${dx(1) + 40},${Y + 90} H${lerp(dx(1) + 40, X1 - 40, rp(t, bor, 0.8, EIO))}`} stroke={NEG} strokeWidth={3} strokeDasharray="6 8" strokeDashoffset={-t * 40} />
      {Array.from({ length: 19 }, (_, d) => { const ph = ((t - bor) * 1.4 - d * 0.06) % 1; return rp(t, bor + d * 0.04, 0.2) > 0 ? <circle key={d} cx={dx(d + 1) + 31} cy={Y + 90} r={4 + 3 * Math.max(0, Math.sin(ph * Math.PI))} fill={NEG} opacity={0.75} /> : null; })}</>}
    <Pop x={(dx(1) + X1) / 2} y={Y + 210} t={t} at={bor + 0.15}><Big x={(dx(1) + X1) / 2} y={Y + 230} s={`${pct(-R.borrow)}/yr`} size={84} c={NEG} /></Pop>
    <Lb x={(dx(1) + X1) / 2} y={Y + 285} s="to borrow" size={30} c={NEG} o={rp(t, borw - 0.1, 0.4)} />
    {t >= yr && <Pulse x={(dx(1) + X1) / 2} y={Y + 200} t={t} at={yr} c={NEG} R={260} n={2} />}
    {t >= borw && <WHalo x={(dx(1) + X1) / 2} y={Y + 200} w={420} h={110} t={t} at={borw} c={NEG} R={60} />}
    </g>
  </Svg>;
};

// ═════ k915 → end · ROLL 1.0 s "915" on a ring of 915 ticks (1 tick = 1 trade) + ding halo; guess: three NEUTRAL ghost arrows (up / flat / down) fan from the average stock
// at day 0 → "20 days later"; riser charge converges into the fan origin and lands on guess3; each arrow lights white on its word; "?" on guess.
//   b = [k915, total, nine, trades, guess, show, guess2, average, twenty, guess3, up, flat, down]
export const F5Guess: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [k9, tot, nine, trd, gs, show, g2, avg, tw, g3, up, flat, down] = b;
  const CX = 520, CY = 440, RR = 240; const v = t >= k9 ? count(t, k9, 1.0, D.trades) : 0; const dim = 1 - 0.45 * rp(t, gs, 0.5);
  const OX = 1160, OY = 470; const tips: [number, number, number, string][] = [[1620, 220, up, "up"], [1680, 470, flat, "flat"], [1620, 720, down, "down"]];
  return <Svg>
    <g opacity={dim}>
      <TickRing x={CX} y={CY} r={RR + 40} t={t} n={120} major={10} c={W(0.22)} spin={-3} e={rp(t, 0.05, 0.8)} />
      {Array.from({ length: D.trades }, (_, i) => { const a = (i / D.trades) * Math.PI * 2 - Math.PI / 2; const on = i < v; const L = i % 61 === 0 ? 26 : 14;
        return <line key={i} x1={CX + Math.cos(a) * RR} y1={CY + Math.sin(a) * RR} x2={CX + Math.cos(a) * (RR + L)} y2={CY + Math.sin(a) * (RR + L)} stroke={on ? POS : W(0.16)} strokeWidth={1.2} strokeOpacity={on ? 0.6 + 0.4 * Math.sin(t * 3 + i * 0.05) : 1} />; })}
      <circle cx={CX} cy={CY} r={RR - 50 + 4 * Math.sin(t * 2)} fill="none" stroke={W(0.14)} strokeWidth={1.2} strokeDasharray="2 8" />
      <g transform={`translate(${CX},${CY + 55}) scale(${t >= k9 + 1 ? slam(t, k9 + 1) : 1}) translate(${-CX},${-CY - 55})`}><Big x={CX} y={CY + 55} s={fmtN(v)} size={170} c="#fff" /></g>
      <Lb x={CX} y={CY + 120} s="trades" size={36} c={W(0.8)} o={rp(t, trd - 0.2, 0.4)} />
      <Pop x={CX} y={110} t={t} at={tot}><Chip x={CX} y={110} s="in total" t={t} on={1} c={POS} size={32} /></Pop>
    </g>
    {t >= k9 + 1 && <><Halo x={CX} y={CY} t={t} at={k9 + 1} c={POS} r0={RR} R={180} /><Rings x={CX} y={CY} t={t} at={k9 + 1} c={POS} R={460} n={3} /></>}
    {t >= nine && t < k9 + 1 && <Pulse x={CX} y={CY} t={t} at={nine} c={POS} R={280} n={2} />}
    {/* the guess */}
    <Pop x={OX} y={130} t={t} at={gs}><Chip x={OX + 200} y={130} s="guess first" t={t} on={1} c={C.peach} size={34} /></Pop>
    {t >= show && <Pulse x={OX + 200} y={130} t={t} at={show} c={C.peach} R={140} n={2} />}
    {g2 > 0 && <Pop x={OX} y={OY} t={t} at={g2}><circle cx={OX} cy={OY} r={16} fill="#fff" /><circle cx={OX} cy={OY} r={30 + 4 * Math.sin(t * 4)} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.6} /></Pop>}
    <Lb x={OX - 40} y={OY + 115} s="average stock" size={30} c={W(0.8)} o={rp(t, avg, 0.4)} />
    <Pop x={OX + 260} y={850} t={t} at={tw}><Pill x={OX + 260} y={850 + drift(t, 1, 3)} s="20 days later" size={32} /></Pop>
    {tips.map(([x, y, at, k], i) => { const ghost = rp(t, g2 + 0.2 + i * 0.12, 0.5, EZ); const on = rp(t, at, 0.25);
      return <g key={k}>
        <Arrow5 x1={OX + 30} y1={OY + (y - OY) * 0.07} x2={x} y2={y} c={on > 0.5 ? "#fff" : W(0.4)} w={on > 0.5 ? 5 : 3} e={ghost} dash={on < 0.5} head={26} />
        <Lb x={x + (i === 1 ? 40 : 0)} y={y + (i === 0 ? -40 : i === 2 ? 70 : 12)} s={k} size={on > 0.5 ? 48 : 36} c={on > 0.5 ? "#fff" : W(0.55)} a={i === 1 ? "start" : "middle"} o={ghost} />
        {t >= at && <Halo x={x} y={y} t={t} at={at} c="#fff" r0={20} R={90} />}
      </g>; })}
    <Charge x={OX} y={OY} t={t} end={g3} d={1} c={C.peach} R={420} />
    {t >= g3 && <Rings x={OX} y={OY} t={t} at={g3} c={C.peach} R={380} n={3} />}
    {t >= gs && <QMark t={t} x={930} y={250} size={130} at={gs} fs={false} />}
  </Svg>;
};
