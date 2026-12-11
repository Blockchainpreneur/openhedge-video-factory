// HFPAPER v1 · 01_cold — THE FIRST MINUTE: $6,000,000 lands on a company nearly out of cash; the fund wins if the stock rises AND if it falls (mirrored mint branches);
// the contract clock + "?" (can you copy it?); 4,212 GOLD filings rain into a counter; a short at the next open; the 4 promises; the second clue hides on a calendar.
// Printed numbers: $6,000,000 (SRC.hcti.paid), 4,212 (SRC.deals.total), Dec 2024 – Nov 2026 (SRC.deals), 915 (SRC.deals.trades), $10,000 (SRC.res.start). Nothing else.
// The cash ring, the rain of filings and the arrows are schematic glyphs (no values). ZERO hint of failure.
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EIO, GOLD, TEAL, LILAC, POS, C, display, Link, Pulse, TickRing, arc, count, Glow, fmtN, dr, Fly, ContractClock } from "../motifs";
import { Promises4, QMark } from "../story";
import { Pop, back, drift } from "../../knew/figs/01";
import { Rings, Rays } from "../../orb2/figs/01";
import { slam, shake } from "../../exits1/figs/01";
import { WHalo, Charge } from "../../trump/figs/01";
import { SRC } from "../data";

const H = SRC.hcti, D = SRC.deals;
/** landing bump: 1 → 1+a decaying after `at`. */
export const bump = (t: number, at: number, a = 0.12) => (t >= at ? 1 + a * Math.exp(-(t - at) * 7) : 1);
export const sc = (x: number, y: number, k: number) => `translate(${x},${y}) scale(${k}) translate(${-x},${-y})`;
const usd = (v: number) => `$${fmtN(Math.round(v))}`;
type P2 = readonly [number, number];
const bez = (p0: P2, p1: P2, p2: P2, p3: P2, u: number): P2 => { const a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, c = 3 * (1 - u) * u * u, d = u ** 3;
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]; };

/** the company's cash ring (peach): faint track + a thick arc = cash left (schematic, never a value) + a thin-line building inside. */
export const CashRing: React.FC<{ t: number; x: number; y: number; r: number; fill: number; e?: number; blink?: number }> = ({ t, x, y, r, fill, e = 1, blink = 0 }) => {
  const ee = c01(e); if (ee <= 0) return null; const fo = blink > 0 ? 0.55 + 0.45 * Math.sin(t * 16) : 1;
  return <g opacity={c01(ee * 2)} transform={sc(x, y, ee)}>
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.6)" stroke={W(0.16)} strokeWidth={10} />
    <path d={arc(x, y, r, 0, Math.max(0.002, fill))} fill="none" stroke={C.peach} strokeOpacity={0.18} strokeWidth={26} />
    <path d={arc(x, y, r, 0, Math.max(0.002, fill))} fill="none" stroke={C.peach} strokeWidth={10} strokeLinecap="round" opacity={fo} />
    <circle cx={x} cy={y} r={r + 22 + 3 * Math.sin(t * 2.2)} fill="none" stroke={C.peach} strokeOpacity={0.25} strokeWidth={1.2} strokeDasharray="2 7" />
    <g stroke="#fff" strokeWidth={2} fill="none" opacity={0.85}>
      <rect x={x - 42} y={y - 52} width={84} height={96} rx={4} />
      <path d={`M${x - 58},${y + 44} H${x + 58}`} />
      {[0, 1, 2].map((rr) => [0, 1].map((cc) => <rect key={`${rr}${cc}`} x={x - 28 + cc * 34} y={y - 40 + rr * 26} width={22} height={14} rx={2} strokeOpacity={0.5 + 0.4 * Math.sin(t * 2 + rr + cc)} />))}
    </g>
  </g>;
};

/** the hedge fund node (mint). */
export const FundNode: React.FC<{ t: number; x: number; y: number; r?: number; e?: number; win?: number }> = ({ t, x, y, r = 84, e = 1, win = 0 }) => {
  const ee = c01(e); if (ee <= 0) return null;
  return <g opacity={c01(ee * 2)} transform={sc(x, y, ee)}>
    <TickRing x={x} y={y} r={r + 22} t={t} n={48} major={6} c={POS} spin={14} o={0.55} />
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.65)" stroke={POS} strokeWidth={2.6} />
    <circle cx={x} cy={y} r={r * 0.62 + 3 * Math.sin(t * 2.6)} fill="none" stroke={POS} strokeOpacity={0.45} strokeWidth={1.4} strokeDasharray="3 6" transform={`rotate(${-t * 30} ${x} ${y})`} />
    {win > 0 && <circle cx={x} cy={y} r={r} fill={POS} fillOpacity={0.14 * c01(win)} stroke={POS} strokeOpacity={0.25} strokeWidth={16} />}
    <circle cx={x} cy={y} r={7} fill={POS} />
  </g>;
};

// ── q1 → q2 · SLAM: "$6,000,000" counts in 0.52 s and slams (shake) · cash register at +0.3: GOLD rays · "million": the fund node pops (left) · "dollars": the money link
// draws fund → company, GOLD packets fly · q1b: the company springs (number lifts) · "company" label · "nearly": the peach cash ring drains to a sliver · "out": it blinks · "cash" pill.
// b = [million, dollars, q1b, company, nearly, out, cash]
export const K1Cash: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mil, dol, q1b, comp, nearly, out, cash] = b;
  const v = count(t, 0, mil, H.paid); const sl = slam(t, 0); const kk = (sl > 0 ? lerp(1, 1.1, (sl - 1) / 1.2) : 1) * bump(t, mil, 0.08);
  const up = rp(t, q1b - 0.2, 0.5, EIO); const NX = 960, NY = lerp(450, 250, up), NS = lerp(190, 130, up);
  const sx = shake(t, 0, 22) + shake(t, mil, 8) + shake(t, out, 6);
  const FX = 330, FY = 640, CX = 1560, CY = 620;
  const fill = lerp(0.9, 0.06, rp(t, nearly - 0.05, 0.8, EIO));
  return <Svg><g transform={`translate(${sx},0)`}>
    <TickRing x={960} y={470} r={480} t={t} n={150} major={10} c={W(0.13)} spin={5} e={rp(t, 0, 0.9, EIO)} />
    <circle cx={960} cy={470} r={360 + 6 * Math.sin(t * 1.7)} fill="none" stroke={W(0.08)} strokeWidth={1.2} strokeDasharray="2 10" />
    {/* the number */}
    <g transform={sc(NX, NY - NS * 0.35, kk)}><Big x={NX} y={NY} s={usd(v)} size={NS} c={t >= mil ? "#fff" : W(0.9)} /></g>
    <WHalo x={NX} y={NY - NS * 0.35} w={NS * 5.6} h={NS * 0.95} t={t} at={0} c={GOLD} R={140} />
    <Rays x={NX} y={NY - NS * 0.35} t={t} at={0.3} c={GOLD} n={20} r0={420} r1={200} />
    {t >= mil && <WHalo x={NX} y={NY - NS * 0.35} w={NS * 5.6} h={NS * 0.9} t={t} at={mil} c={GOLD} R={70} />}
    {/* the fund */}
    <FundNode t={t} x={FX} y={FY} e={back(t, mil - 0.05, 0.45)} />
    <g opacity={rp(t, mil, 0.3)}><Lb x={FX} y={FY + 150} s="hedge fund" size={30} c={POS} /></g>
    {t >= mil && <Rings x={FX} y={FY} t={t} at={mil} c={POS} R={260} n={2} />}
    {/* the money link + packets */}
    <Link x1={FX + 110} y1={FY} x2={CX - 190} y2={CY} t={t} at={dol - 0.05} d={0.4} c={GOLD} bend={-0.08} />
    {t >= dol && [0, 1, 2, 3].map((k) => { const u = ((t - dol) * 0.9 + k / 4) % 1; const [px, py] = bez([FX + 110, FY], [900, FY - 120], [1100, CY - 120], [CX - 190, CY], u);
      return <g key={k} opacity={Math.sin(u * Math.PI)}><circle cx={px} cy={py} r={13} fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={2} /><text x={px} y={py + 7} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={20}>$</text></g>; })}
    {t >= dol && t < q1b && <Pulse x={FX} y={FY} t={t} at={dol} c={GOLD} R={220} n={2} />}
    {/* the company + its cash ring */}
    <circle cx={CX} cy={CY} r={150} fill="none" stroke={W(0.35)} strokeWidth={1.6} strokeDasharray="5 9" opacity={rp(t, dol, 0.3) * (1 - rp(t, q1b, 0.2))} />
    <CashRing t={t} x={CX} y={CY} r={150} fill={fill} e={back(t, q1b - 0.05, 0.5)} blink={t >= out ? 1 : 0} />
    {t >= q1b && <Rings x={CX} y={CY} t={t} at={q1b} c={C.peach} R={300} n={3} />}
    <g opacity={rp(t, comp - 0.05, 0.3)}><Lb x={CX} y={CY + 215} s="company" size={32} c="#fff" /></g>
    {t >= nearly && t < cash && <Pulse x={CX} y={CY} t={t} at={nearly} c={C.peach} R={200} n={2} />}
    {t >= out && <Rings x={CX} y={CY} t={t} at={out} c={C.peach} R={220} n={2} />}
    <Pop x={CX} y={CY - 230} t={t} at={cash - 0.05}><Pill x={CX} y={CY - 230 + drift(t, 0, 3)} s="cash" size={44} bg={C.peach} /></Pop>
    {t >= cash && <Pulse x={CX} y={CY} t={t} at={cash} c={C.peach} R={260} n={3} />}
  </g></Svg>;
};

// the two mirrored branches (fund → stock ↑ win, fund → stock ↓ win)
const FX2 = 500, FY2 = 470, EX = 1400;
const UP: [P2, P2, P2, P2] = [[FX2 + 110, FY2 - 30], [860, FY2 - 30], [930, 230], [EX - 80, 230]];
const DN: [P2, P2, P2, P2] = [[FX2 + 110, FY2 + 30], [860, FY2 + 30], [930, 710], [EX - 80, 710]];
const bd = (p: [P2, P2, P2, P2]) => `M${p[0][0]},${p[0][1]} C${p[1][0]},${p[1][1]} ${p[2][0]},${p[2][1]} ${p[3][0]},${p[3][1]}`;
const WinNode: React.FC<{ t: number; x: number; y: number; at: number; ph: number }> = ({ t, x, y, at, ph }) => {
  const s = back(t, at, 0.5); return <g>
    <circle cx={x} cy={y} r={78} fill="none" stroke={W(0.3)} strokeWidth={1.6} strokeDasharray="4 8" />
    {s > 0.001 && <g transform={sc(x, y, s)}>
      <circle cx={x} cy={y} r={78} fill={POS} fillOpacity={0.12 + 0.05 * Math.sin(t * 3 + ph)} stroke={POS} strokeWidth={3} />
      <circle cx={x} cy={y} r={96 + 4 * Math.sin(t * 2.4 + ph)} fill="none" stroke={POS} strokeOpacity={0.35} strokeWidth={1.4} strokeDasharray="2 6" />
      <Big x={x} y={y + 44} s="+" size={130} c={POS} />
    </g>}
    {t >= at && <Rings x={x} y={y} t={t} at={at} c={POS} R={320} n={3} />}
  </g>;
};

// ── q2 → q4 · pill_up "hedge fund" on q2 · "fund": rings · "wins": the fund glows + two dashed win slots · q2b: the UP branch draws · "stock ↑" · "rises": mint "+" pops (rings)
// · q3 whoosh_fast: a mirror axis sweeps and the up branch's ghost flips down · q3b pill_up: the DOWN branch draws · "falls": the second mint "+" (equal) · "=" between them · riser into q4.
// b = [q2, fund, wins, q2b, stock, rises, q3, q3b, falls, q4]
export const K2Either: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q2, fund, wins, q2b, stock, rises, q3, q3b, falls, q4] = b;
  const eu = rp(t, q2b - 0.05, 0.55, EIO), ed = rp(t, q3b - 0.05, 0.5, EIO); const fl = rp(t, q3, 0.35, EIO); const ax = rp(t, q3 - 0.05, 0.3, EIO);
  const sx = shake(t, rises, 8) + shake(t, falls, 8);
  return <Svg><g transform={`translate(${sx},0)`}>
    <TickRing x={960} y={470} r={470} t={t} n={150} major={10} c={W(0.12)} spin={-5} />
    <FundNode t={t} x={FX2} y={FY2} e={1} win={rp(t, wins, 0.4)} />
    <Lb x={FX2} y={FY2 + 160} s="hedge fund" size={30} c={POS} o={0.8} />
    <Pop x={FX2} y={FY2 - 170} t={t} at={q2 - 0.05}><Pill x={FX2} y={FY2 - 170 + drift(t, 0, 3)} s="hedge fund" size={46} bg={POS} /></Pop>
    {t >= q2 && <Rings x={FX2} y={FY2 - 170} t={t} at={q2} c={POS} R={220} n={2} />}
    {t >= fund && <Rings x={FX2} y={FY2} t={t} at={fund} c={POS} R={300} n={3} />}
    {t >= wins && <WHalo x={FX2} y={FY2} w={200} h={200} t={t} at={wins} c={POS} R={90} />}
    {/* mirror axis */}
    <line x1={FX2 + 120} x2={lerp(FX2 + 120, 1820, ax)} y1={FY2} y2={FY2} stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="6 9" />
    {t >= q3 && t < q3 + 0.5 && <line x1={lerp(FX2 + 120, 1820, ax) - 120} x2={lerp(FX2 + 120, 1820, ax)} y1={FY2} y2={FY2} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={1 - rp(t, q3 + 0.25, 0.25)} />}
    {/* up branch */}
    <Glow d={bd(UP)} c={POS} sw={3} e={eu} />
    {eu >= 1 && (() => { const [px, py] = bez(...UP, (t * 0.5) % 1); return <circle cx={px} cy={py} r={7} fill="#fff" />; })()}
    <g opacity={rp(t, stock - 0.05, 0.3)}><Lb x={900} y={262} s="stock ↑" size={44} c="#fff" w={500} /></g>
    {/* ghost flip (whoosh) */}
    {t >= q3 - 0.02 && t < q3b + 0.4 && <g transform={`translate(0,${FY2}) scale(1,${lerp(1, -1, fl)}) translate(0,${-FY2})`} opacity={0.45 * (1 - rp(t, q3b, 0.4))}>{dr(bd(UP), 1, "#fff", 2, { strokeDasharray: "6 8" })}</g>}
    {/* down branch */}
    <Glow d={bd(DN)} c={POS} sw={3} e={ed} />
    {ed >= 1 && (() => { const [px, py] = bez(...DN, (t * 0.5) % 1); return <circle cx={px} cy={py} r={7} fill="#fff" />; })()}
    <g opacity={rp(t, q3b + 0.05, 0.3)}><Lb x={900} y={702} s="stock ↓" size={44} c="#fff" w={500} /></g>
    {/* the wins */}
    <g opacity={rp(t, wins, 0.3)}>
      <WinNode t={t} x={EX} y={230} at={rises - 0.05} ph={0} />
      <WinNode t={t} x={EX} y={710} at={falls - 0.05} ph={0} />
    </g>
    {t >= q3b && <Rings x={900} y={680} t={t} at={q3b} c={POS} R={200} n={2} />}
    <Pop x={EX} y={470} t={t} at={falls + 0.3}><Big x={EX} y={500} s="=" size={110} c="#fff" /></Pop>
    {t >= falls + 0.3 && <Pulse x={EX} y={470} t={t} at={falls + 0.3} c={POS} R={260} n={2} />}
    <Pop x={1690} y={470} t={t} at={falls + 0.45}><Pill x={1690} y={470 + drift(t, 1, 3)} s="either way" size={40} /></Pop>
    <Charge x={960} y={470} t={t} end={q4} d={1.0} c={POS} R={520} />
  </g></Svg>;
};

// ── q4 → q6 · the riser lands on "Here's how": the two "+" fly into the CONTRACT CLOCK (hero) which springs in with rays · "how": its hand starts the 20 trading days
// · q4b: a big "?" in a dashed slot (right) · "can": a link draws clock → slot · "you": "you" pill · "copy": the clock's 20 ticks fly into the slot · "it": pulse.
// b = [q4, how, q4b, can, you, copy, it]
export const K3How: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q4, how, q4b, can, you, copy, it] = b; const CX = 620, CY = 480, R = 190, GX = 1340;
  const ce = back(t, q4 + 0.05, 0.55); const day = t >= how ? (((t - how) * 9) % 21) : 0; const sx = shake(t, q4 + 0.05, 14);
  const ang = (k: number) => -Math.PI / 2 + (k / 20) * Math.PI * 2;
  return <Svg><g transform={`translate(${sx},0)`}>
    <TickRing x={960} y={480} r={480} t={t} n={150} major={10} c={W(0.12)} spin={5} />
    <Charge x={CX} y={CY} t={t} end={q4} d={1.0} c={POS} R={420} />
    {t < q4 + 0.08 && <><Fly s="+" x1={EX} y1={230} x2={CX} y2={CY + 40} t={t} at={0} d={q4 + 0.05} s1={130} s2={40} c={POS} />
      <Fly s="+" x1={EX} y1={710} x2={CX} y2={CY + 40} t={t} at={0} d={q4 + 0.05} s1={130} s2={40} c={POS} /></>}
    <Pop x={CX} y={160} t={t} at={q4 + 0.15}><Pill x={CX} y={160 + drift(t, 3, 3)} s={usd(H.paid)} size={40} bg={GOLD} /></Pop>
    <Link x1={CX} y1={196} x2={CX} y2={CY - R - 40} t={t} at={q4 + 0.3} d={0.3} c={GOLD} />
    {ce > 0.001 && <g transform={sc(CX, CY, ce)}><ContractClock t={t} x={CX} y={CY} R={R} day={day} /></g>}
    {t >= q4 && <><Rings x={CX} y={CY} t={t} at={q4 + 0.05} c={POS} R={520} n={4} /><Rays x={CX} y={CY} t={t} at={q4 + 0.05} c={POS} n={20} r0={220} r1={180} /></>}
    <g opacity={rp(t, how, 0.3)}><Lb x={CX} y={CY + R + 80} s="20 trading days" size={30} c={W(0.75)} /></g>
    {t >= how && t < q4b && <Pulse x={CX} y={CY} t={t} at={how} c={POS} R={280} n={2} />}
    {/* the copy slot */}
    <g opacity={rp(t, q4b - 0.05, 0.3)}>{dr(`M${GX + R},${CY} A${R},${R} 0 1 1 ${GX + R - 0.1},${CY - 1}`, rp(t, q4b - 0.05, 0.5, EIO), W(0.5), 2, { strokeDasharray: "6 9" })}</g>
    <QMark t={t} x={GX} y={CY} size={250} at={q4b - 0.05} fs={false} />
    {t >= q4b && <Rays x={GX} y={CY} t={t} at={q4b} c={C.peach} n={16} r0={200} r1={160} />}
    <Link x1={CX + R + 30} y1={CY} x2={GX - R - 30} y2={CY} t={t} at={can - 0.05} d={0.35} c={W(0.7)} />
    <Pop x={GX} y={CY + R + 90} t={t} at={you - 0.05}><Pill x={GX} y={CY + R + 90 + drift(t, 2, 3)} s="you" size={46} /></Pop>
    {t >= you && <Rings x={GX} y={CY + R + 90} t={t} at={you} c="#fff" R={200} n={2} />}
    {Array.from({ length: 20 }, (_, k) => { const u = rp(t, copy + k * 0.02, 0.4, EIO); if (u <= 0) return null; const a = ang(k);
      const x1 = lerp(CX, GX, u), y1 = CY; return <line key={k} x1={x1 + Math.cos(a) * (R - 16)} y1={y1 + Math.sin(a) * (R - 16)} x2={x1 + Math.cos(a) * (R + 4)} y2={y1 + Math.sin(a) * (R + 4)} stroke="#fff" strokeOpacity={0.4 + 0.5 * u} strokeWidth={1.8} />; })}
    {t >= it && <Pulse x={GX} y={CY} t={t} at={it} c={C.peach} R={300} n={2} />}
  </g></Svg>;
};

// ── q6 → q7b · "I": the ring draws · "pulled": GOLD filings start to rain into the ring · q6b ROLL 1.4 s → 4,212 (impact_soft: halo + shake) while the rain speeds up and the
// ring's GOLD arc fills; rings on "thousand / two / hundred / twelve" · "deals": GOLD pill + the window pill.   b = [q6, pulled, q6b, thousand, two, hundred, twelve, land, deals]
export const K4Deals: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q6, pulled, q6b, th, two, hun, tw, land, deals] = b; const RX = 960, RY = 500, RR = 380;
  const v = count(t, q6b, land - q6b, D.total); const prog = v / D.total; const nk = bump(t, land, 0.12); const sx = shake(t, land, 10);
  const s = Math.max(0, t - q6 + 0.2) * 0.55 + Math.max(0, t - q6b) * 0.9; const rain = rp(t, q6 - 0.2, 0.25);
  return <Svg><g transform={`translate(${sx},0)`}>
    <TickRing x={RX} y={RY} r={RR} t={t} n={160} major={8} c={W(0.35)} spin={4} e={rp(t, q6 - 0.2, 0.3, EIO)} />
    <path d={arc(RX, RY, RR - 18, 0, Math.max(0.001, prog * 0.999))} fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
    <path d={arc(RX, RY, RR - 18, 0, Math.max(0.001, prog * 0.999))} fill="none" stroke={GOLD} strokeOpacity={0.16} strokeWidth={18} />
    <circle cx={RX} cy={RY} r={RR - 60 + 5 * Math.sin(t * 2)} fill="none" stroke={GOLD} strokeOpacity={0.18} strokeWidth={1.2} strokeDasharray="2 8" />
    {/* the rain of filings (glyphs, never counted) */}
    {rain > 0 && Array.from({ length: 56 }, (_, i) => { const u = (s * (0.8 + (i % 5) * 0.08) + i / 56) % 1; const x0 = 140 + ((i * 577) % 1640); const a = -Math.PI / 2 + ((i * 0.618) % 1 - 0.5) * 2.2;
      const tx = RX + Math.cos(a) * (RR - 18), ty = RY + Math.sin(a) * (RR - 18); const x = lerp(x0, tx, u * u), y = lerp(-60, ty, u); const o = Math.sin(u * Math.PI) * rain;
      return <g key={i} opacity={o} transform={`translate(${x},${y}) rotate(${(i % 7 - 3) * 6 + 40 * u})`}>
        <path d="M-14,-18 H6 L14,-10 V18 H-14 Z" fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={1.8} /><path d="M-8,-6 H8 M-8,2 H8 M-8,10 H2" stroke={GOLD} strokeOpacity={0.6} strokeWidth={1.4} />
      </g>; })}
    {[th, two, hun, tw].map((a, i) => { const aa = -Math.PI / 2 + (i + 0.5) * Math.PI * 0.5; return t >= a ? <Rings key={i} x={RX + Math.cos(aa) * RR} y={RY + Math.sin(aa) * RR} t={t} at={a} c={GOLD} R={200} n={2} /> : null; })}
    <g opacity={rp(t, q6 - 0.15, 0.2)} transform={sc(RX, RY - 20, nk)}><Big x={RX} y={RY + 70} s={fmtN(Math.round(v))} size={220} c={t >= land ? GOLD : "#fff"} /></g>
    {t >= land && <><WHalo x={RX} y={RY - 10} w={600} h={180} t={t} at={land} c={GOLD} R={80} /><WHalo x={RX} y={RY} w={2 * RR} h={2 * RR} t={t} at={land} c={GOLD} R={120} /></>}
    <Pop x={RX} y={RY + 170} t={t} at={deals - 0.05}><Pill x={RX} y={RY + 170 + drift(t, 0, 3)} s="deals" size={48} bg={GOLD} /></Pop>
    <Pop x={RX} y={RY + 260} t={t} at={deals + 0.2}><Pill x={RX} y={RY + 260 + drift(t, 1, 3)} s={`${D.from} – ${D.to}`} size={32} /></Pop>
    
  </g></Svg>;
};

// ── q7 → o1 · "and": a GOLD filing drops onto day 0 of the contract clock · "shorted": mint SHORT pill · q7b transition: the hand jumps to day 1 (next open) and a mint short arrow
// slams (rays) · "morning": a sunrise + "next open" pill · "after": the day-0 → day-1 arc glows · "each": a ring of small mint arrows pops around the clock (every deal).
// b = [q7, shorted, q7b, morning, after, each]
export const K5Short: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [q7, sh, q7b, morn, after, each] = b; const CX = 760, CY = 490, R = 210; const day = rp(t, q7b, 0.35, EIO); const sx = shake(t, q7b, 14);
  const ang = (k: number) => -Math.PI / 2 + (k / 20) * Math.PI * 2; const AX = 1420; const ar = back(t, q7b, 0.45);
  const dropY = lerp(120, CY - R - 34, rp(t, q7 - 0.1, 0.4, EIO));
  return <Svg><g transform={`translate(${sx},0)`}>
    <TickRing x={960} y={480} r={490} t={t} n={150} major={10} c={W(0.12)} spin={-4} />
    <g opacity={0.8}><Big x={240} y={200} s={fmtN(D.total)} size={72} c={GOLD} /><Lb x={240} y={240} s="deals" size={28} c={W(0.7)} /></g>
    <ContractClock t={t} x={CX} y={CY} R={R} day={day} />
    {/* the filing on day 0 */}
    <g transform={`translate(${CX},${dropY})`} opacity={rp(t, q7 - 0.1, 0.2)}><path d="M-20,-26 H8 L20,-14 V26 H-20 Z" fill="rgba(4,9,13,0.8)" stroke={GOLD} strokeWidth={2.4} /><path d="M-11,-8 H11 M-11,3 H11 M-11,14 H4" stroke={GOLD} strokeWidth={1.6} /></g>
    {t >= q7 + 0.3 && <Rings x={CX} y={CY - R - 34} t={t} at={q7 + 0.3} c={GOLD} R={160} n={2} />}
    <Pop x={AX} y={300} t={t} at={sh - 0.05}><Pill x={AX} y={300 + drift(t, 0, 3)} s="SHORT" size={56} bg={POS} /></Pop>
    {t >= sh && <Rings x={AX} y={300} t={t} at={sh} c={POS} R={220} n={2} />}
    {/* the short arrow */}
    {ar > 0.001 && <g transform={`translate(${AX},${380}) scale(1,${ar})`}>
      <path d="M0,0 V230 M-46,180 L0,232 L46,180" fill="none" stroke={POS} strokeOpacity={0.18} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M0,0 V230 M-46,180 L0,232 L46,180" fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    </g>}
    {t >= q7b && <><Rings x={AX} y={500} t={t} at={q7b} c={POS} R={420} n={4} /><Rays x={AX} y={500} t={t} at={q7b} c={POS} n={18} r0={150} r1={160} /></>}
    {/* day 1 = next open */}
    {(() => { const a = ang(1); const px = CX + Math.cos(a) * (R + 34), py = CY + Math.sin(a) * (R + 34); return <g opacity={rp(t, q7b, 0.2)}>
      <circle cx={px} cy={py} r={11 + 2 * Math.sin(t * 5)} fill={POS} /><Link x1={px + 16} y1={py} x2={AX - 60} y2={380} t={t} at={q7b} d={0.3} c={POS} bend={0.1} /></g>; })()}
    <g opacity={rp(t, morn - 0.05, 0.4)}>
      <path d={`M${AX - 90},${760} A90,90 0 0 1 ${AX + 90},${760}`} fill="none" stroke={C.peach} strokeWidth={3} transform={`translate(0,${(1 - rp(t, morn - 0.05, 0.6, EIO)) * 40})`} />
      {Array.from({ length: 7 }, (_, k) => { const a = Math.PI + (k + 0.5) * (Math.PI / 7); return <line key={k} x1={AX + Math.cos(a) * 108} y1={760 + Math.sin(a) * 108} x2={AX + Math.cos(a) * (124 + 6 * Math.sin(t * 4 + k))} y2={760 + Math.sin(a) * (124 + 6 * Math.sin(t * 4 + k))} stroke={C.peach} strokeWidth={2} />; })}
      <line x1={AX - 150} x2={AX + 150} y1={762} y2={762} stroke={W(0.5)} strokeWidth={1.6} />
    </g>
    <Pop x={AX} y={835} t={t} at={morn + 0.15}><Pill x={AX} y={835 + drift(t, 1, 2)} s="next open" size={40} /></Pop>
    {t >= after && <path d={arc(CX, CY, R + 34, 0, 0.05 * rp(t, after, 0.4, EIO))} fill="none" stroke={POS} strokeWidth={6} strokeLinecap="round" />}
    {t >= after && t < each && <Pulse x={CX} y={CY} t={t} at={after} c={POS} R={300} n={2} />}
    {t >= each && Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * Math.PI * 2 + t * 0.15; const k = c01(back(t, each + (i / 40) * 0.5, 0.3)); if (k <= 0.01) return null; const rr = R + 90;
      const x = CX + Math.cos(a) * rr, y = CY + Math.sin(a) * rr; return <path key={i} d={`M${x},${y - 12 * k} V${y + 12 * k} M${x - 7 * k},${y + 5 * k} L${x},${y + 13 * k} L${x + 7 * k},${y + 5 * k}`} fill="none" stroke={POS} strokeWidth={2.2} strokeLinecap="round" opacity={0.85} />; })}
  </g></Svg>;
};

// ── o1 → loop · the 4 promises: o1 pill_up (promise 1, mint rings; "trick": a mint arc orbits it) · o2 ROLL 0.9 s → 915 under promise 2 (ding: GOLD halo); "trades": pulse ·
// o2b/"ten": "$10,000" pill · o3 zap_link: a zap from 2 into 3 + rings · "clues": TEAL + LILAC pulses · o3b/"biggest": a mint drop arrow grows; "drops": it slams ·
// o4 switch_click + blip: promise 4 pops, flash + mint rings at +0.12 · "plug-and-play": a power arc closes round it · "option": a ripple runs through all four.
// b = [o1, trick, o2, fifteen, o2b, ten, dollars, o3, clues, o3b, biggest, drops, o4, plug, option]
export const K6Prom: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [o1, trick, o2, fif, o2b, ten, dol, o3, clues, o3b, big, drops, o4, plug, opt] = b; const xs = [330, 750, 1170, 1590], Y = 470;
  const focus = t < o2 - 0.1 ? 0 : t < o3 - 0.1 ? 1 : t < o4 - 0.1 ? 2 : 3; const land = o2 + 0.9; const v = Math.round(count(t, o2, 0.9, D.trades)); const nk = bump(t, land, 0.12);
  const fo = (i: number) => (focus === i ? 1 : 0.45);
  const zap = (k: number) => { const pts = Array.from({ length: 9 }, (_, j) => [lerp(xs[1] + 135, xs[2] - 135, j / 8), Y + (j % 2 ? -1 : 1) * (j && j < 8 ? 22 + ((j * 37 + k) % 3) * 8 : 0)]); return pts.map((p, j) => `${j ? "L" : "M"}${p[0]},${p[1]}`).join(" "); };
  const al = rp(t, big - 0.1, 0.5, EIO) * 70 + rp(t, drops - 0.05, 0.25, EIO) * 30;
  return <>
    <Promises4 t={t} on={[o1, o2, o3, o4]} focus={focus} />
    <Svg>
      <TickRing x={960} y={470} r={880} t={t} n={220} major={10} c={W(0.08)} spin={2} />
      {/* 1 · the trick */}
      {t >= o1 && <Rings x={xs[0]} y={Y} t={t} at={o1} c={POS} R={320} n={3} />}
      {t >= trick && <path d={arc(xs[0], Y, 150, (t * 0.6) % 1, ((t * 0.6) % 1) + 0.28)} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" opacity={fo(0)} />}
      {t >= trick && t < o2 && <Pulse x={xs[0]} y={Y} t={t} at={trick} c={POS} R={240} n={2} />}
      <Link x1={xs[0] + 140} y1={Y} x2={xs[1] - 140} y2={Y} t={t} at={o2 - 0.3} d={0.3} c={W(0.5)} />
      {/* 2 · 915 trades on $10,000 */}
      {t >= o2 && <Rings x={xs[1]} y={Y} t={t} at={o2} c={GOLD} R={320} n={3} />}
      <g opacity={rp(t, o2 - 0.05, 0.12) * (focus === 1 ? 1 : 0.6)} transform={sc(xs[1], 760, nk)}><Big x={xs[1]} y={795} s={fmtN(v)} size={110} c={t >= land ? GOLD : "#fff"} /></g>
      {t >= land && <WHalo x={xs[1]} y={758} w={240} h={100} t={t} at={land} c={GOLD} R={60} />}
      {t >= fif && t < land && <Pulse x={xs[1]} y={Y} t={t} at={fif} c="#fff" R={200} n={2} />}
      <g opacity={focus === 1 ? 1 : 0.6}><Pop x={xs[1]} y={866} t={t} at={ten - 0.05}><Pill x={xs[1]} y={866 + drift(t, 2, 2)} s={`$${fmtN(SRC.res.start)}`} size={36} /></Pop></g>
      {t >= o2b && t < o3 && <Pulse x={xs[1]} y={Y} t={t} at={o2b} c={GOLD} R={240} n={2} />}
      {t >= dol && <Rings x={xs[1]} y={866} t={t} at={dol} c="#fff" R={180} n={2} />}
      {/* 3 · two clues for the biggest drops */}
      {t >= o3 && t < o3 + 0.35 && <g opacity={1 - rp(t, o3 + 0.15, 0.2)}><path d={zap(Math.floor(t * 30))} fill="none" stroke={POS} strokeOpacity={0.2} strokeWidth={14} /><path d={zap(Math.floor(t * 30))} fill="none" stroke="#fff" strokeWidth={3} /></g>}
      <Link x1={xs[1] + 140} y1={Y} x2={xs[2] - 140} y2={Y} t={t} at={o3} d={0.2} c={POS} />
      {t >= o3 && <Rings x={xs[2]} y={Y} t={t} at={o3} c={LILAC} R={340} n={3} />}
      {t >= clues && t < o4 && <><Pulse x={xs[2] - 26} y={Y} t={t} at={clues} c={TEAL} R={160} n={2} /><Pulse x={xs[2] + 34} y={Y} t={t} at={clues + 0.15} c={LILAC} R={160} n={2} /></>}
      {al > 0 && <g opacity={focus === 2 ? 1 : 0.55}>
        <path d={`M${xs[2]},${720} V${720 + al} M${xs[2] - 26},${720 + al - 28} L${xs[2]},${720 + al + 2} L${xs[2] + 26},${720 + al - 28}`} fill="none" stroke={POS} strokeOpacity={0.18} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${xs[2]},${720} V${720 + al} M${xs[2] - 26},${720 + al - 28} L${xs[2]},${720 + al + 2} L${xs[2] + 26},${720 + al - 28}`} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      {t >= drops && <Rings x={xs[2]} y={720 + al} t={t} at={drops} c={POS} R={120} n={3} />}
      {t >= o3b && t < big && <Pulse x={xs[2]} y={Y} t={t} at={o3b} c={POS} R={220} n={2} />}
      <Link x1={xs[2] + 140} y1={Y} x2={xs[3] - 140} y2={Y} t={t} at={o4 - 0.25} d={0.25} c={W(0.5)} />
      {/* 4 · plug and play */}
      {t >= o4 && t < o4 + 0.12 && <circle cx={xs[3]} cy={Y} r={128} fill="#fff" fillOpacity={0.18} />}
      {t >= o4 && <Rings x={xs[3]} y={Y} t={t} at={o4} c="#fff" R={260} n={2} />}
      {t >= o4 + 0.12 && <Rings x={xs[3]} y={Y} t={t} at={o4 + 0.12} c={POS} R={360} n={3} />}
      {t >= plug && <><path d={arc(xs[3], Y, 150, 0, Math.max(0.001, rp(t, plug, 0.5, EIO) * 0.999))} fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" />
        <circle cx={xs[3]} cy={Y} r={150} fill="none" stroke={POS} strokeOpacity={0.15 * rp(t, plug + 0.4, 0.3)} strokeWidth={18} /></>}
      {xs.map((x, i) => t >= opt + i * 0.1 ? <Rings key={i} x={x} y={Y} t={t} at={opt + i * 0.1} c={POS} R={200} n={2} /> : null)}
    </Svg>
  </>;
};

// ── loop → end · "The second clue": the calendar flies out of promise 3 and opens into a month grid · "second": "clue 2" LILAC pill · "clue": the cells draw in ·
// riser charges into one cell (ends on loop2) · loop2 "hides": a scan line sweeps the grid · impact_soft (+0.5): ONE cell lights (LILAC fill + white pin + rings, pulsing forever)
// · "on": the other cells dim · small "?" (QMark) in the corner.   b = [loop, second, clue, loop2, hit, on, calendar]
export const K7Loop: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [lp, second, clue, lp2, hit, on, cal] = b; const COLS = 7, ROWS = 5, CW = 130, CH = 86, G = 10; const X0 = 960 - (COLS * (CW + G) - G) / 2, Y0 = 290;
  const TR = 2, TC = 4; const tx = X0 + TC * (CW + G) + CW / 2, ty = Y0 + TR * (CH + G) + CH / 2;
  const op = rp(t, lp - 0.1, 0.6, EIO); const gx = lerp(1204, 960, op), gy = lerp(466, 520, op), gs = lerp(0.08, 1, op);
  const scan = rp(t, lp2, 0.5, EIO); const dim = rp(t, on - 0.1, 0.4); const lit = back(t, hit, 0.45);
  return <Svg>
    <TickRing x={960} y={520} r={500} t={t} n={150} major={10} c={W(0.12)} spin={5} />
    <circle cx={960} cy={520} r={420 + 5 * Math.sin(t * 1.8)} fill="none" stroke={LILAC} strokeOpacity={0.14} strokeWidth={1.2} strokeDasharray="2 9" />
    <Pop x={960} y={160} t={t} at={second - 0.05}><Pill x={960} y={160 + drift(t, 0, 3)} s="clue 2" size={44} bg={LILAC} /></Pop>
    {t >= second && <Rings x={960} y={160} t={t} at={second} c={LILAC} R={200} n={2} />}
    <g transform={`translate(${gx},${gy}) scale(${gs}) translate(-960,-520)`}>
      <rect x={X0 - 20} y={Y0 - 80} width={COLS * (CW + G) - G + 40} height={ROWS * (CH + G) - G + 100} rx={22} fill="rgba(4,9,13,0.6)" stroke={LILAC} strokeWidth={2.4} />
      <line x1={X0 - 20} x2={X0 + COLS * (CW + G) + 10} y1={Y0 - 24} y2={Y0 - 24} stroke={LILAC} strokeWidth={2} />
      {[0.25, 0.75].map((k) => <line key={k} x1={X0 + k * COLS * (CW + G)} x2={X0 + k * COLS * (CW + G)} y1={Y0 - 100} y2={Y0 - 60} stroke={LILAC} strokeWidth={5} strokeLinecap="round" />)}
      {Array.from({ length: COLS * ROWS }, (_, i) => { const r = Math.floor(i / COLS), c = i % COLS; const k = c01(back(t, clue - 0.1 + i * 0.018, 0.3)); if (k <= 0.01) return null;
        const x = X0 + c * (CW + G), y = Y0 + r * (CH + G); const tgt = r === TR && c === TC; const sh = Math.abs(x + CW / 2 - lerp(X0 - 60, X0 + COLS * (CW + G) + 60, scan)) < 70 && scan > 0 && scan < 1;
        return <g key={i} transform={sc(x + CW / 2, y + CH / 2, k)} opacity={tgt ? 1 : (sh ? 1 : lerp(0.75, 0.3, dim)) * (0.8 + 0.2 * Math.sin(t * 2 + i))}>
          <rect x={x} y={y} width={CW} height={CH} rx={8} fill={tgt && lit > 0 ? LILAC : "none"} fillOpacity={tgt ? 0.25 * c01(lit) + 0.08 * Math.sin(t * 5) : 0} stroke={tgt && lit > 0 ? LILAC : sh ? "#fff" : W(0.5)} strokeWidth={tgt && lit > 0 ? 3 : 1.4} />
        </g>; })}
      {scan > 0 && scan < 1 && <line x1={lerp(X0 - 60, X0 + COLS * (CW + G) + 60, scan)} x2={lerp(X0 - 60, X0 + COLS * (CW + G) + 60, scan)} y1={Y0 - 10} y2={Y0 + ROWS * (CH + G)} stroke="#fff" strokeWidth={3} opacity={0.8} />}
      {lit > 0.001 && <g transform={sc(tx, ty, lit)}><circle cx={tx} cy={ty} r={14} fill="#fff" /><circle cx={tx} cy={ty} r={24 + 4 * Math.sin(t * 5)} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={1.6} /></g>}
    </g>
    <Charge x={tx} y={ty} t={t} end={lp2} d={1.0} c={LILAC} R={460} />
    {t >= hit && <><Rings x={tx} y={ty} t={t} at={hit} c={LILAC} R={420} n={4} /><Pulse x={tx} y={ty} t={t} at={hit + 0.3} c="#fff" R={200} n={3} /><WHalo x={tx} y={ty} w={CW} h={CH} t={t} at={hit} c={LILAC} R={60} /></>}
    {t >= cal && <Rings x={960} y={520} t={t} at={cal} c={LILAC} R={560} n={2} />}
    <QMark t={t} x={1720} y={170} size={130} at={on} fs={false} />
  </Svg>;
};
