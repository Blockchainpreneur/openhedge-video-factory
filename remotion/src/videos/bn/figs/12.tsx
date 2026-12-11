// BN v1 · 12_finale — native figures (thin luminous line art; no CSS filters). Shapes ILLUSTRATIVE; every printed number from SRC or the narration
// (32.8 vs 33.5 %/yr, 1.13×, 24.2, 0 / 10, −27.7 vs −42.7, −40 %, 2020, no silver, 4:30 → 6:00).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { LogoAt } from "../../gpt2/media";
import { Svg, Lb, Big, Pill, Glow, path, count, TickRing, Pulse, Monogram, Breakout, Twins, RandomButton, Drift, W, rp, lerp, c01, EIO, EZ, GOLD } from "../motifs";
import { SRC } from "../data";

type P = readonly [number, number];
const MK4 = ["S&P 500", "Nasdaq", "Gold", "Bitcoin"];

// ═════════ long · the drift takes the screen; the four markets light as four long arrows that went up.  b = [long, four, up]
export const LongDrift: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const f = rp(t, b[1] - 0.1, 0.5); const up = rp(t, b[2] - 0.1, 0.7, EIO);
  return <Svg>
    <Drift t={t} e={rp(t, 0, 1.1)} o={1 - 0.6 * f} />
    {MK4.map((m, k) => { const e = rp(t, b[1] - 0.1 + k * 0.12, 0.45); if (e <= 0) return null; const x = 420 + k * 360, y = 560 - up * 50; const th = (-38 * Math.PI) / 180; const L = (120 + up * 90) * e;
      const ex = x + Math.cos(th) * L, ey = y + Math.sin(th) * L; const h1 = th + 2.6, h2 = th - 2.6;
      return <g key={m} opacity={e}><circle cx={x} cy={y} r={70 + 8 * Math.sin(t * 2 + k)} fill="none" stroke={GOLD} strokeOpacity={0.25} strokeDasharray="2 7" />
        <Glow d={`M${x},${y} L${ex},${ey} M${ex + Math.cos(h1) * 26},${ey + Math.sin(h1) * 26} L${ex},${ey} L${ex + Math.cos(h2) * 26},${ey + Math.sin(h2) * 26}`} c={GOLD} sw={3.2} />
        <circle cx={x} cy={y} r={6} fill={GOLD} /><Pill x={x} y={720} s={m} size={30} /></g>; })}
    <Pill x={960} y={120} s="LONG" bg={POS} size={36} o={rp(t, b[0])} />
  </Svg>;
};

// ═════════ dn · doing nothing at the same leverage: two nearly identical arcs (gold 32.8 counts up, mint 33.5 already there).  b = [nothing, same, thirty-two, year]
export const Nothing12: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470; const K = 40; const s = rp(t, 0.1, 0.8, EIO); const v = count(t, b[2] - 0.1, 0.8, SRC.hold.bhCagr);
  const arc = (r: number, f: number) => { const a1 = -Math.PI / 2 + f * Math.PI * 2; return `M${cx},${cy - r} A${r},${r} 0 ${f > 0.5 ? 1 : 0} 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r}`; };
  return <Svg>
    <TickRing x={cx} y={cy} r={330} t={t} n={160} major={20} c={W(0.35)} e={s} />
    {[0, 10, 20, 30].map((g) => { const a = -Math.PI / 2 + (g / K) * Math.PI * 2; return <Lb key={g} x={cx + Math.cos(a) * 390} y={cy + Math.sin(a) * 390 + 10} s={`${g}%`} size={26} c={W(0.6)} o={s} />; })}
    <circle cx={cx} cy={cy} r={290} fill="none" stroke={W(0.1)} strokeWidth={10} /><circle cx={cx} cy={cy} r={240} fill="none" stroke={W(0.1)} strokeWidth={10} />
    <Glow d={arc(290, (SRC.acct.cagr / K) * s)} c={POS} sw={6} />
    {v > 0.05 && <Glow d={arc(240, v / K)} c={GOLD} sw={6} />}
    <Big x={cx} y={cy + 30} s={`${v.toFixed(1)}%`} size={130} c={GOLD} o={rp(t, b[2] - 0.15, 0.3)} />
    <Lb x={cx} y={cy + 95} s={`strategy ${SRC.acct.cagr}%`} size={32} c={POS} o={rp(t, 0.4)} />
    <Lb x={cx} y={cy - 100} s="≈" size={90} c="#fff" o={rp(t, b[3] - 0.1)} />
    <Pill x={420} y={250} s="doing nothing" bg={GOLD} size={32} o={rp(t, b[0])} />
    <g opacity={rp(t, b[1])}><circle cx={1520} cy={250} r={86} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2} /><TickRing x={1520} y={250} r={100} t={t} n={40} major={5} c={W(0.5)} />
      <Lb x={1520} y={266} s={`${SRC.hold.lev}×`} size={44} c="#fff" /><Lb x={1520} y={390} s="same leverage" size={28} c={W(0.75)} /></g>
  </Svg>;
};

// ═════════ btn · the random button, a typical run: 24.2 (vs the strategy's 33.5).  b = [random, button, typical, twenty-four]
export const Button12: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const v = count(t, b[3] - 0.1, 0.75, SRC.portfolios.median);
  return <Svg>
    <RandomButton x={560} y={450} r={160} t={t} press={b[0]} />
    {t > b[1] && <Pulse x={560} y={450} t={t} at={b[1]} c={NEG} r={90} />}
    <Pill x={1320} y={260} s="typical run" size={32} o={rp(t, b[2])} />
    <Big x={1320} y={500} s={`${v.toFixed(1)}%`} size={150} c={NEG} o={rp(t, b[3] - 0.15, 0.3)} />
    <Lb x={1320} y={570} s="a year" size={30} c={W(0.7)} o={rp(t, b[3])} />
    <g opacity={rp(t, b[3] + 0.6)}><line x1={1120} x2={1520} y1={650} y2={650} stroke={W(0.25)} /><Lb x={1320} y={710} s={`breakout ${SRC.acct.cagr}%`} size={30} c={POS} /></g>
  </Svg>;
};

// ═════════ bk · the breakout didn't beat luck on any of the ten futures: random twins on the left, ten market nodes struck, 0 / 10.  b = [luck, ten]
export const Zero10: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 1360, cy = 450, R = 230; const M = SRC.data.futMarkets;
  return <Svg>
    <Twins x={150} y={260} w={760} h={380} t={t} at={0.2} n={12} gap={0.1} />
    {M.map((m, k) => { const a = (k / 10) * Math.PI * 2 - Math.PI / 2; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; const e = rp(t, 0.1 + k * 0.05, 0.4); const s = rp(t, b[0] + k * 0.09, 0.3);
      const ca = Math.cos(a); const lx = cx + ca * (R + 50), ly = cy + Math.sin(a) * (R + 58) + 9; const an = ca > 0.3 ? "start" : ca < -0.3 ? "end" : "middle";
      return <g key={m} opacity={e}><circle cx={x} cy={y} r={30} fill="rgba(4,9,13,0.7)" stroke={s > 0 ? NEG : W(0.6)} strokeWidth={2.2} />
        {s > 0 && <path d={`M${x - 14 * s},${y - 14 * s} L${x + 14 * s},${y + 14 * s} M${x + 14 * s},${y - 14 * s} L${x - 14 * s},${y + 14 * s}`} stroke={NEG} strokeWidth={3} strokeLinecap="round" />}
        <Lb x={lx} y={ly} s={m} size={26} c={W(0.8)} a={an} /></g>; })}
    <Big x={cx} y={cy + 40} s={`${SRC.twins.beat} / ${SRC.twins.of}`} size={110} c={NEG} o={rp(t, b[1] - 0.1, 0.35)} />
    <Pill x={530} y={760} s="vs luck" bg={NEG} size={30} o={rp(t, b[0] - 0.2)} />
  </Svg>;
};

// ═════════ gave · dd · sit — the seatbelt (copy of motifs Seatbelt with the trough pills on their own spoken words + the −40 % line).
//   b = [gave, smaller, twenty-seven, instead, forty-two, sit, forty]
export const Seat12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x = 260, y = 230, w = 1400, h = 560; const N = 140; const Y = (dd: number) => y + (dd / 50) * h; const X = (i: number) => x + (i / (N - 1)) * w;
  const dips = (amps: [number, number, number][]) => Array.from({ length: N }, (_, i) => Math.min(50, amps.reduce((s, [c, wd, a]) => s + a * Math.exp(-(((i - c) / wd) ** 2)), 0)));
  const norm = (arr: number[], mn: number) => { const m = Math.max(...arr); return arr.map((v) => (v / m) * mn); };
  const hold = norm(dips([[18, 5, 30], [48, 9, 50], [60, 6, 18], [100, 7, 22], [126, 5, 16]]), SRC.hold.bhDD);
  const strat = norm(dips([[18, 4, 22], [48, 8, 50], [100, 6, 20], [126, 4, 26]]), SRC.acct.dd);
  const P = (arr: number[], e: number) => path(arr.slice(0, Math.max(2, Math.round(N * c01(e)))).map((v, i) => [X(i), Y(v)] as const));
  const ih = hold.indexOf(Math.max(...hold)), is = strat.indexOf(Math.max(...strat));
  const e1 = rp(t, 0.05, 1.3, (q) => q), e2 = rp(t, b[0] - 0.3, 1.3, (q) => q); const L1 = rp(t, b[2] - 0.1, 0.4), L2 = rp(t, b[4] - 0.1, 0.4); const gap = rp(t, b[3], 0.6, EIO);
  const sit = rp(t, b[5] - 0.1, 0.4); const fl = sit > 0 ? 0.5 + 0.5 * Math.sin((t - b[5]) * 9) : 0; const f40 = rp(t, b[6] - 0.1, 0.5);
  return <Svg>
    {[0, 10, 20, 30, 40, 50].map((g) => <g key={g}><line x1={x} x2={x + w} y1={Y(g)} y2={Y(g)} stroke={W(g === 0 ? 0.5 : 0.09)} strokeDasharray={g === 0 ? undefined : "2 9"} /><Lb x={x - 18} y={Y(g) + 9} s={g === 0 ? "0%" : `−${g}%`} size={26} a="end" o={0.7} /></g>)}
    {f40 > 0 && <g opacity={f40}><line x1={x} x2={lerp(x, x + w, f40)} y1={Y(40)} y2={Y(40)} stroke={NEG} strokeWidth={2.4} strokeDasharray="8 7" /><Lb x={x + w + 20} y={Y(40) + 10} s="−40%" c={NEG} size={34} a="start" /></g>}
    <Glow d={P(hold, e1)} c={sit > 0 ? NEG : W(0.8)} sw={2.2 + 1.2 * fl} />
    <Glow d={P(strat, e2)} c={POS} sw={2.6} />
    {rp(t, b[1] - 0.1) > 0 && <Pulse x={X(is)} y={Y(strat[is])} t={t} at={b[1] - 0.1} c={POS} r={14} />}
    {L1 > 0 && <g opacity={L1}><circle cx={X(is)} cy={Y(strat[is])} r={9} fill="none" stroke={POS} strokeWidth={2.4} /><Pill x={X(is) - 160} y={Y(strat[is]) + 6} s={`−${SRC.acct.dd}%`} bg={POS} size={36} /></g>}
    {L2 > 0 && <g opacity={L2}><circle cx={X(ih)} cy={Y(hold[ih])} r={9 + 6 * fl} fill="none" stroke={NEG} strokeWidth={2.4} /><Pill x={X(ih) + 160} y={Y(hold[ih]) + 6} s={`−${SRC.hold.bhDD}%`} bg={NEG} size={36} /></g>}
    {gap > 0 && <g opacity={gap}><line x1={X(is) + 40} x2={X(is) + 40} y1={Y(strat[is])} y2={lerp(Y(strat[is]), Y(hold[ih]), gap)} stroke={GOLD} strokeWidth={2.2} strokeDasharray="3 5" /></g>}
    <Pill x={1420} y={150} s="strategy" bg={POS} size={28} o={rp(t, b[0])} /><Pill x={1660} y={150} s="doing nothing" size={28} o={rp(t, 0.3)} />
  </Svg>;
};

// ═════════ rule · stamp — the seal: an engine gear and a seatbelt buckle; "SEATBELT / NOT ENGINE" stamps on {stamp}.  b = [stamp, same, seatbelt, engine]
const Gear: React.FC<{ x: number; y: number; r: number; t: number; c: string }> = ({ x, y, r, t, c }) => {
  const n = 10; const d = Array.from({ length: n * 4 }, (_, k) => { const a = (k / (n * 4)) * Math.PI * 2; const rr = k % 4 < 2 ? r : r * 0.78; return `${k ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`; }).join(" ") + " Z";
  return <g transform={`translate(${x},${y}) rotate(${t * 30})`}><path d={d} fill="none" stroke={c} strokeWidth={2.4} strokeLinejoin="round" /><circle r={r * 0.32} fill="none" stroke={c} strokeWidth={2.2} /></g>;
};
const Buckle: React.FC<{ x: number; y: number; s: number; c: string; open?: number }> = ({ x, y, s, c, open = 0 }) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-6} y={-34} width={64} height={68} rx={14} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={3} /><rect x={12} y={-14} width={28} height={28} rx={5} fill="none" stroke={c} strokeWidth={2.2} />
  <g transform={`translate(${-open * 70},0)`}><path d="M-70,-20 L-14,-20 L4,-8 L4,8 L-14,20 L-70,20" fill="none" stroke={c} strokeWidth={3} strokeLinejoin="round" /></g>
</g>;
export const Seal12: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const hv = rp(t, 0, 0.6); const hit = c01((t - b[0]) / 0.16); const sc = t < b[0] ? 1.28 + 0.02 * Math.sin(t * 4) : lerp(1.28, 1, hit * hit);
  const sh = t > b[0] && t < b[0] + 0.35 ? Math.sin((t - b[0]) * 60) * 6 * (1 - (t - b[0]) / 0.35) : 0; const op = t < b[0] ? 0.35 * hv : 1;
  const belt = rp(t, b[2] - 0.1, 0.4); const eng = rp(t, b[3] - 0.1, 0.4);
  return <Svg>
    {t > b[0] && [0, 1, 2].map((k) => { const ph = rp(t, b[0] + k * 0.1, 0.9, EZ); return ph > 0 && ph < 1 ? <circle key={k} cx={cx} cy={cy} r={280 + ph * 260} fill="none" stroke={k ? W(0.5) : C.peach} strokeOpacity={0.6 * (1 - ph)} strokeWidth={3 - k * 0.8} /> : null; })}
    <g transform={`translate(${cx + sh},${cy}) scale(${sc}) translate(${-cx},${-cy})`} opacity={op}>
      <TickRing x={cx} y={cy} r={280} t={t} n={96} major={8} c={C.peach} spin={1.5} />
      <circle cx={cx} cy={cy} r={250} fill="rgba(4,9,13,0.45)" stroke={C.peach} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={232} fill="none" stroke={C.peach} strokeWidth={1.2} strokeDasharray="2 6" />
      <Gear x={cx - 120} y={cy - 50} r={58} t={t} c={eng > 0 ? NEG : W(0.8)} />
      {eng > 0 && <line x1={cx - 190} y1={cy + 10} x2={cx - 50} y2={cy - 110} stroke={NEG} strokeWidth={4} strokeLinecap="round" opacity={eng} />}
      <Buckle x={cx + 105} y={cy - 50} s={1.05} c={belt > 0 ? POS : W(0.8)} />
      {belt > 0 && <Pulse x={cx + 125} y={cy - 50} t={t} at={b[2] - 0.1} c={POS} r={30} />}
      <text x={cx - 22} y={cy - 36} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={44} fontWeight={300} opacity={rp(t, b[1] - 0.1)}>≈</text>
      <text x={cx} y={cy + 92} textAnchor="middle" fill={POS} fontFamily={display} fontSize={40} fontWeight={500} letterSpacing="0.14em">SEATBELT</text>
      <text x={cx} y={cy + 146} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={34} fontWeight={500} letterSpacing="0.14em">NOT ENGINE</text>
    </g>
  </Svg>;
};

// ═════════ wear · inv — a seatbelt only works if you wear it: the buckle clicks, then opens; the man behind the legend (RD) had trouble with that.
//   b = [works, wear, man, trouble]
export const Unbuckle: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cx = 880, cy = 450; const click = rp(t, b[0] - 0.1, 0.35, EIO); const open = rp(t, b[3] - 0.1, 0.7, EIO); const tight = rp(t, b[1] - 0.1, 0.4);
  const col = open > 0.3 ? NEG : click > 0.5 ? POS : W(0.8); const sag = 90 * open;
  const strapL = `M160,${cy - 160} Q${cx - 380},${cy + sag + (1 - tight) * 40} ${cx - 150 - open * 140},${cy}`; const strapR = `M${cx + 70},${cy} Q${cx + 330},${cy - 20} 1500,${cy + 190}`;
  return <Svg>
    <Glow d={strapL} c={col} sw={3} /><Glow d={strapR} c={col} sw={3} />
    <Buckle x={cx - 30 - (1 - click) * 120} y={cy} s={2.2} c={col} open={open} />
    {click > 0.5 && open < 0.3 && <Pulse x={cx + 30} y={cy} t={t} at={b[0]} c={POS} r={40} />}
    {open > 0 && <Pulse x={cx - 40} y={cy} t={t} at={b[3]} c={NEG} r={40} />}
    <Pill x={cx} y={720} s="wear it" bg={POS} size={32} o={rp(t, b[1]) * (1 - open)} />
    <Monogram x={1560} y={300} r={90} t={t} at={b[2] - 0.1} ini="RD" />
    <text x={1560} y={560} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={120} fontWeight={300} opacity={rp(t, b[3])}>?</text>
  </Svg>;
};

// ═════════ s2020 · my data starts in 2020, no silver, his earlier years unchecked: a 2015 → 2026 timeline + the five market tokens.
//   b = [data, twenty, no, silver, earlier, arent]
export const Scope2020: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const x0 = 260, x1 = 1660, y = 380; const X = (yr: number) => x0 + ((yr - 2015) / 11) * (x1 - x0); const ax = rp(t, b[0] - 0.1, 0.7, EIO); const g = rp(t, b[1] - 0.1, 0.8, EIO);
  const hatch = rp(t, b[4] - 0.1, 0.5); const mk = SRC.revelio.markets;
  return <Svg>
    <line x1={x0} x2={lerp(x0, x1, ax)} y1={y} y2={y} stroke={W(0.5)} strokeWidth={2} />
    {Array.from({ length: 12 }, (_, k) => { const yr = 2015 + k; const e = c01(ax * 12 - k); return <g key={yr} opacity={e}><line x1={X(yr)} x2={X(yr)} y1={y - 12} y2={y + 12} stroke={W(0.6)} strokeWidth={1.6} />
      {(yr % 2 === 1 || yr === 2020 || yr === 2026) && yr !== 2021 && <Lb x={X(yr)} y={y + 52} s={`${yr}`} size={26} c={yr === 2020 ? GOLD : W(0.7)} />}</g>; })}
    {g > 0 && <g><Glow d={`M${X(2020)},${y} L${lerp(X(2020), X(2026), g)},${y}`} c={POS} sw={5} /><circle cx={X(2020)} cy={y} r={10} fill={GOLD} /><Pulse x={X(2020)} y={y} t={t} at={b[1] - 0.1} c={GOLD} r={12} />
      <Big x={X(2020)} y={y - 60} s="2020" size={90} c={GOLD} o={g} /></g>}
    {hatch > 0 && <g opacity={hatch}>{Array.from({ length: 18 }, (_, k) => { const xx = X(2015) + k * ((X(2020) - X(2015)) / 18); return <line key={k} x1={xx} x2={xx + 30} y1={y + 26} y2={y - 26} stroke={NEG} strokeWidth={1.8} strokeOpacity={0.7} />; })}
      <rect x={X(2015)} y={y - 26} width={X(2020) - X(2015)} height={52} rx={6} fill="none" stroke={NEG} strokeWidth={1.6} strokeDasharray="4 6" /></g>}
    <Pill x={(X(2015) + X(2020)) / 2} y={y - 80} s="unchecked" bg={NEG} size={30} o={rp(t, b[5] - 0.1)} />
    {mk.map((m, k) => { const x = 420 + k * 270, yy = 640; const e = rp(t, b[2] - 0.2 + k * 0.06, 0.4); const s = m === "Silver" ? rp(t, b[3] - 0.1, 0.35) : 0;
      return <g key={m} opacity={e * (1 - 0.5 * s)}><circle cx={x} cy={yy} r={62} fill="rgba(4,9,13,0.6)" stroke={s > 0 ? NEG : m === "Bitcoin" ? GOLD : W(0.6)} strokeWidth={2.2} />
        <Lb x={x} y={yy + 10} s={m} size={26} c="#fff" />
        {s > 0 && <line x1={x - 70 * s} y1={yy + 70 * s} x2={x + 70 * s} y2={yy - 70 * s} stroke={NEG} strokeWidth={4} strokeLinecap="round" />}</g>; })}
  </Svg>;
};

// ═════════ btcw · Bitcoin, the exception worth watching: 11 market dots on an orbit, Bitcoin lit gold; "interesting" / "not proven".  b = [exception, interesting, not]
export const BtcWatch: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 430, R = 270; const ex = rp(t, b[0] - 0.1, 0.5); const scan = t * 0.9;
  return <><Svg>
    <TickRing x={cx} y={cy} r={R + 40} t={t} n={110} major={10} c={W(0.35)} e={rp(t, 0, 0.8)} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.2)} strokeDasharray="3 8" />
    {Array.from({ length: SRC.markets }, (_, k) => { const a = (k / SRC.markets) * Math.PI * 2 - Math.PI / 2; const btc = k === 0; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
      return <g key={k} opacity={rp(t, 0.1 + k * 0.04, 0.3)}><circle cx={x} cy={y} r={btc ? 16 + 6 * ex : 9} fill={btc ? GOLD : W(0.45)} />{btc && ex > 0 && <Pulse x={x} y={y} t={t} at={b[0] - 0.1} c={GOLD} r={18} />}</g>; })}
    <line x1={cx} y1={cy} x2={cx + Math.cos(scan) * (R - 20)} y2={cy + Math.sin(scan) * (R - 20)} stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.6} />
    <circle cx={cx} cy={cy} r={130} fill="rgba(4,9,13,0.6)" stroke={GOLD} strokeWidth={2.4} opacity={ex} />
    <Pill x={760} y={800} s="interesting" bg={POS} size={32} o={rp(t, b[1])} />
    <Pill x={1160} y={800} s="not proven" bg={NEG} size={32} o={rp(t, b[2])} />
  </Svg><LogoAt slug="bitcoin" t={t} at={0.1} x={cx} y={cy} h={150} /></>;
};

// ═════════ daym · the day-trading version only wins if the broker charges a fortune for the night: a 24-h ring, flat 4:30 → 6:00 pm, the overnight fee arc.
//   b = [day, wins, broker, fortune, night]
export const DayNight: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const cx = 960, cy = 440, R = 270; const A = (h: number) => ((-90 + (h / 24) * 360) * Math.PI) / 180; const pt = (h: number, r = R): P => [cx + Math.cos(A(h)) * r, cy + Math.sin(A(h)) * r];
  const arc = (h0: number, h1: number, r = R) => { const n = Math.max(2, Math.round((h1 - h0) * 4)); return path(Array.from({ length: n + 1 }, (_, k) => pt(h0 + ((h1 - h0) * k) / n, r))); };
  const ring = rp(t, 0, 0.8, EIO); const fee = rp(t, b[3] - 0.1, 0.9, EIO); const flat0 = 16.5, flat1 = 18;
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.3)} strokeWidth={1.6} pathLength={1} strokeDasharray={`${ring} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
    {Array.from({ length: 24 }, (_, h) => { const [a0, a1] = [pt(h, R - (h % 6 ? 10 : 20)), pt(h, R + 10)]; return <line key={h} x1={a0[0]} y1={a0[1]} x2={a1[0]} y2={a1[1]} stroke={W(0.55)} strokeWidth={h % 6 ? 1.2 : 2} opacity={c01(ring * 24 - h)} />; })}
    {[[0, "12 am"], [6, "6 am"], [12, "12 pm"], [18, "6 pm"]].map(([h, s]) => { const [x, y] = pt(h as number, R + 56); return <Lb key={s} x={x} y={y + 10} s={s as string} size={26} c={W(0.65)} o={ring} />; })}
    <g opacity={rp(t, b[0] - 0.1)}><Glow d={arc(0, flat0, R - 34)} c={POS} sw={3} e={rp(t, b[0] - 0.1, 0.8)} /><Glow d={arc(flat1, 24, R - 34)} c={POS} sw={3} e={rp(t, b[0] + 0.3, 0.6)} />
      <path d={arc(flat0, flat1, R - 34)} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="3 6" />
      {[[flat0, SRC.day.flatFrom], [flat1, SRC.day.flatTo]].map(([h, s]) => { const [x, y] = pt(h as number, R - 90); return <Lb key={s as string} x={x} y={y + 10} s={s as string} size={26} c="#fff" />; })}</g>
    <Pill x={cx} y={cy - 80} s="day mode" bg={POS} size={30} o={rp(t, b[1] - 0.1)} />
    {fee > 0 && <g><Glow d={arc(17, lerp(17, 17 + 13, fee), R + 26)} c={NEG} sw={5} />
      {Array.from({ length: 8 }, (_, k) => { const h = 17 + k * 1.6; const e = c01(fee * 8 - k); const [x, y] = pt(h, R + 26); return <circle key={k} cx={x} cy={y} r={8 * e} fill={NEG} />; })}</g>}
    {rp(t, b[2] - 0.1) > 0 && <g>{(() => { const [x, y] = pt(17); return <><circle cx={x} cy={y} r={12} fill={NEG} /><Pulse x={x} y={y} t={t} at={b[2] - 0.1} c={NEG} r={12} /></>; })()}</g>}
    <Big x={cx} y={cy + 80} s="$$$" size={100} c={NEG} o={rp(t, b[3])} />
    <Pill x={cx} y={830} s="overnight fee" bg={NEG} size={32} o={rp(t, b[4] - 0.1)} />
  </Svg>;
};

// ═════════ prom · small strips under the focused promise (p1 the breakout, p2 the random twins, p3 Bitcoin's gold dot, p4 the plug switch).  win = [p1, p2, p3, p4] local starts
export const PromStrip12: React.FC<{ t: number; win: [number, number, number, number]; b: [number, number, number, number] }> = ({ t, win: wn, b }) => {
  const xs = [330, 750, 1170, 1590]; const vis = (k: number) => rp(t, wn[k] + 0.1, 0.4) * (k < 3 ? 1 - rp(t, wn[k + 1] - 0.2, 0.3) : 1);
  return <Svg>
    {vis(0) > 0 && <g opacity={vis(0)}><Breakout x={xs[0] - 190} y={720} w={380} h={130} t={t - wn[0]} e={rp(t, wn[0], 0.9, (x) => x)} band={0.2} buy={b[0] - wn[0]} labels={false} /></g>}
    {vis(1) > 0 && <g opacity={vis(1)}><Twins x={xs[1] - 190} y={730} w={380} h={130} t={t - wn[1]} at={b[1] - wn[1]} n={7} gap={0.15} /></g>}
    {vis(2) > 0 && <g opacity={vis(2)}>{Array.from({ length: 11 }, (_, k) => { const x = xs[2] - 200 + k * 40; return <circle key={k} cx={x} cy={800} r={k === 5 ? 13 : 6} fill={k === 5 ? GOLD : W(0.4)} />; })}<Pulse x={xs[2]} y={800} t={t} at={b[2]} c={GOLD} r={14} /></g>}
    {vis(3) > 0 && <g opacity={vis(3)}>{(() => { const on = rp(t, b[3], 0.35, EIO); const sx = xs[3], sy = 790; return <><rect x={sx - 70} y={sy - 34} width={140} height={68} rx={34} fill={on > 0.5 ? POS : "rgba(4,9,13,0.5)"} fillOpacity={on > 0.5 ? 0.35 : 1} stroke={on > 0.5 ? POS : W(0.6)} strokeWidth={3} /><circle cx={lerp(sx - 35, sx + 35, on)} cy={sy} r={26} fill="#fff" /></>; })()}</g>}
  </Svg>;
};
