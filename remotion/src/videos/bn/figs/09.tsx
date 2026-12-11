// BN v1 · 09_prop — the prop-firm test. Two 12-h clocks (Chicago 3:10 pm / New York 4:10 pm), 4:30 = "+20 min" coral, moved back to 4:10;
// three micro tokens (S&P 500, Nasdaq, gold) in a $50,000 challenge; the challenge corridor (+$3,000 target, −$2,000 trailing drawdown chasing the path);
// one start per trading day since 2020 (a dense row of dots); pass 40% / fail 59% as a split ring; a coin flip; every flip pays; one-hour candles.
// Paths, dot layouts and the corridor path are ILLUSTRATIVE; printed numbers = SRC / narration only.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, dr, count, fm, TickRing, Pulse, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { SRC } from "../data";

const TAU = Math.PI * 2;

/** A 12-hour analog clock: 60 minute ticks, hour + minute hands for time `h` (decimal hours, 12-h face). */
export const Clock12: React.FC<{ x: number; y: number; r: number; t: number; h: number; e?: number; c?: string; o?: number }> = ({ x, y, r, t, h, e = 1, c = "#fff", o = 1 }) => {
  const k = Math.round(60 * c01(e)); const ah = ((h % 12) / 12) * TAU - Math.PI / 2, am = ((h % 1) * TAU) - Math.PI / 2;
  return <g opacity={o}>
    <TickRing x={x} y={y} r={r + 26} t={t} n={120} major={10} o={0.25 * e} spin={2} />
    <circle cx={x} cy={y} r={r} fill="rgba(4,9,13,0.45)" stroke={W(0.6)} strokeWidth={1.8} pathLength={1} strokeDasharray={`${c01(e)} 1`} />
    {Array.from({ length: k }, (_, i) => { const a = (i / 60) * TAU - Math.PI / 2; const L = i % 5 === 0 ? 18 : 7;
      return <line key={i} x1={x + Math.cos(a) * (r - L)} y1={y + Math.sin(a) * (r - L)} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r} stroke={W(i % 5 === 0 ? 0.8 : 0.35)} strokeWidth={i % 5 === 0 ? 1.8 : 1} />; })}
    <line x1={x} y1={y} x2={x + Math.cos(ah) * r * 0.5} y2={y + Math.sin(ah) * r * 0.5} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={e} />
    <line x1={x} y1={y} x2={x + Math.cos(am) * r * 0.8} y2={y + Math.sin(am) * r * 0.8} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={e} />
    <circle cx={x} cy={y} r={7} fill={c} opacity={e} />
  </g>;
};
const minArc = (x: number, y: number, r: number, m0: number, m1: number) => path(Array.from({ length: 25 }, (_, i) => { const a = (lerp(m0, m1, i / 24) / 60) * TAU - Math.PI / 2; return [x + Math.cos(a) * r, y + Math.sin(a) * r] as const; }));

// ───────── top / ny / late / moved · "Topstep" pill; Chicago 3:10 pm → New York 4:10 pm; his 4:30 close = +20 min (coral minute arc) → moved back to 4:10 (mint)
// b = [three-ten, Chicago, NY four-ten, his 4:30, twenty, late, moved, ten]
export const TwoClocks: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [c310, chi, ny, f430, tw, la, mv, tn] = b;
  const xa = 560, xb = 1360, y = 440, r = 230;
  const hA = lerp(12, 15 + 10 / 60, rp(t, c310 - 0.6, 0.6, EIO));
  const hB = lerp(12, 16 + 10 / 60, rp(t, ny - 0.4, 0.8, EIO));
  const late = rp(t, f430, 0.5), back = rp(t, mv, 0.8, EIO); const lateMin = lerp(30, 10, back); // NY minute of "his close"
  const am = (m: number) => (m / 60) * TAU - Math.PI / 2;
  return <Svg>
    <Pill x={960} y={110} s="Topstep" size={36} o={rp(t, 0, 0.4)} />
    <Clock12 x={xa} y={y} r={r} t={t} h={hA} e={rp(t, 0.2, 0.8)} />
    <Pill x={xa} y={y + r + 70} s="Chicago" size={30} o={rp(t, chi, 0.4)} />
    <Big x={xa} y={y + r + 165} s="3:10 pm" size={90} o={rp(t, c310, 0.4)} />
    <g opacity={rp(t, ny - 0.4, 0.5)}>
      <Clock12 x={xb} y={y} r={r} t={t} h={hB} e={rp(t, ny - 0.4, 0.8)} />
      <Pill x={xb} y={y + r + 70} s="New York" size={30} />
      <Big x={xb} y={y + r + 165} s="4:10 pm" size={90} c={back > 0.5 ? POS : "#fff"} />
    </g>
    <Lb x={960} y={y + 12} s="=" size={80} c="#fff" o={rp(t, ny, 0.4)} />
    {late > 0 && <g opacity={late}>
      <Glow d={minArc(xb, y, r + 2, 10, lateMin)} c={back > 0.5 ? POS : NEG} sw={3.5} />
      <circle cx={xb + Math.cos(am(lateMin)) * r} cy={y + Math.sin(am(lateMin)) * r} r={11} fill={back > 0.5 ? POS : NEG} />
      <Pill x={xb + 330} y={y + 150} s="4:30" bg={NEG} size={34} o={1 - back} />
    </g>}
    <Pill x={xb + 330} y={y + 60} s="+20 min" bg={NEG} size={38} o={rp(t, tw, 0.4) * (1 - back)} />
    {la > 0 && t < mv && <Pulse x={xb + Math.cos(am(30)) * r} y={y + Math.sin(am(30)) * r} t={t} at={la} c={NEG} r={14} />}
    <Pill x={xb + 330} y={y + 60} s="4:10" bg={POS} size={38} o={rp(t, tn, 0.4)} />
  </Svg>;
};

// ───────── micro · "1 micro" each: S&P 500, Nasdaq, gold as three thin tokens orbiting a $50,000 challenge ring
// b = [one, S, Nasdaq, gold, fifty-thousand, challenge]
export const Micro3: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [one, s, nq, go, f50, ch] = b; const x = 960, y = 470;
  const tok = (i: number, s2: string, c: string, at: number) => { const a = -Math.PI / 2 + (i - 1) * (TAU / 3) + t * 0.12; const px = x + Math.cos(a) * 330, py = y + Math.sin(a) * 300; const e = rp(t, at, 0.4);
    return <g key={s2} opacity={e} transform={`translate(${px},${py}) scale(${0.8 + 0.2 * e})`}><circle r={78} fill="rgba(4,9,13,0.6)" stroke={c} strokeWidth={2.4} /><circle r={64} fill="none" stroke={c} strokeOpacity={0.4} strokeDasharray="3 6" />
      <text y={12} textAnchor="middle" fill={c} fontFamily={display} fontSize={32} fontWeight={500}>{s2}</text><text y={110} textAnchor="middle" fill={W(0.8)} fontFamily={display} fontSize={26}>1 micro</text></g>; };
  const v = count(t, f50 - 0.6, 0.8, 50_000);
  return <Svg>
    <TickRing x={x} y={y} r={190} t={t} n={100} major={10} c={GOLD} o={0.5} e={rp(t, f50 - 0.5, 0.8)} spin={4} />
    <circle cx={x} cy={y} r={300} fill="none" stroke={W(0.18)} strokeWidth={1.2} strokeDasharray="2 8" opacity={rp(t, 0, 0.5)} />
    <Big x={x} y={y - 140 + 340 * (1 - rp(t, f50 - 0.6, 0.5))} s="1" size={110} c="#fff" o={rp(t, one, 0.4) * (1 - rp(t, f50 - 0.6, 0.4))} />
    {tok(0, "S&P 500", "#fff", s)}{tok(1, "Nasdaq", "#fff", nq)}{tok(2, "Gold", GOLD, go)}
    <Big x={x} y={y + 35} s={`$${fm(Math.round(v / 1000) * 1000)}`} size={100} c={GOLD} o={rp(t, f50 - 0.6, 0.3)} />
    <Pill x={x} y={y + 100} s="challenge" size={30} o={rp(t, ch, 0.4)} />
  </Svg>;
};

// ───────── target / trail · the challenge corridor: a P&L path from 0; +$3,000 target line (mint); −$2,000 trailing drawdown (coral steps) that rises with the
// path's high-water mark and finally catches it (fail). b = [3k, target, 2k, trailing]
const CP = (() => { const R = rng(31); return Array.from({ length: 120 }, (_, i) => { const base = i <= 70 ? 2400 * Math.sin((i / 70) * Math.PI / 2) : 2400 - (i - 70) * 75; return i === 0 ? 0 : base + (R() - 0.5) * 240; }); })(); // peaks below +$3,000, caught by the trail
export const Corridor: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [k3, tg, k2, tr] = b; const x0 = 300, x1 = 1640, y0 = 480; const S = 0.085; // px per $
  const Y = (v: number) => y0 - v * S; const X = (i: number) => x0 + (i / 119) * (x1 - x0);
  const hw = CP.map((_, i) => Math.max(0, ...CP.slice(0, i + 1))); const trail = hw.map((h) => h - SRC.prop.trailDD);
  let hit = CP.length - 1; for (let i = 1; i < CP.length; i++) if (CP[i] <= trail[i]) { hit = i; break; }
  const pe = rp(t, tr, 1.2); const shown = Math.max(2, Math.round((hit + 1) * (k3 < 0 ? 0 : lerp(0.25, 1, pe))));
  const tA = rp(t, k3, 0.6), tB = rp(t, k2, 0.6);
  const stepD = (n: number) => { let d = ""; for (let i = 0; i < n - 1; i++) d += `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(trail[i]).toFixed(1)} L${X(i + 1).toFixed(1)},${Y(trail[i]).toFixed(1)} `; return d; };
  return <Svg>
    <line x1={x0} x2={x1} y1={Y(0)} y2={Y(0)} stroke={W(0.4)} strokeWidth={1.4} strokeDasharray="2 8" />
    <Lb x={x0 - 18} y={Y(0) + 9} s="$0" size={26} a="end" />
    {tA > 0 && <g opacity={tA}><line x1={x0} x2={lerp(x0, x1, tA)} y1={Y(SRC.prop.target)} y2={Y(SRC.prop.target)} stroke={POS} strokeWidth={2.4} />
      <Pill x={x1 - 120} y={Y(SRC.prop.target) - 44} s={`+$${fm(SRC.prop.target)}`} bg={POS} size={34} />
      <Lb x={x0 + 10} y={Y(SRC.prop.target) - 22} s="target" size={28} c={POS} a="start" o={rp(t, tg, 0.4)} /></g>}
    <Glow d={path(CP.slice(0, shown).map((v, i) => [X(i), Y(v)] as const))} c={W(0.9)} sw={2.4} />
    {tB > 0 && <g opacity={tB}>{dr(stepD(tr > 0 && t >= tr ? shown : 2), 1, NEG, 2.2, { strokeDasharray: tr > 0 && t >= tr ? undefined : "6 7" })}
      <line x1={x0} x2={lerp(x0, x0 + 260, tB)} y1={Y(-SRC.prop.trailDD)} y2={Y(-SRC.prop.trailDD)} stroke={NEG} strokeWidth={2.2} strokeDasharray="6 7" />
      <Pill x={x0 + 160} y={Y(-SRC.prop.trailDD) + 52} s={`−$${fm(SRC.prop.trailDD)}`} bg={NEG} size={34} />
      <Lb x={x1 - 10} y={Y(-SRC.prop.trailDD) + 60} s="trailing drawdown" size={28} c={NEG} a="end" o={rp(t, tr, 0.4)} /></g>}
    {shown >= hit + 1 && <g><circle cx={X(hit)} cy={Y(CP[hit])} r={12} fill="none" stroke={NEG} strokeWidth={3} /><Pulse x={X(hit)} y={Y(CP[hit])} t={t} at={tr + 1.2} c={NEG} r={14} /></g>}
  </Svg>;
};

// ───────── every / pass / fail · one start per trading day since 2020 (a 2-row-per-year dot lattice) → each dot resolves mint (pass) or coral (fail);
// the split ring: 40% / 59%. b = [every, 2020, pass, forty, fail, fifty-nine]
const DAYS = 1700; const OUT = (() => { const R = rng(77); return Array.from({ length: DAYS }, () => { const u = R(); return u < SRC.prop.pass / 100 ? 1 : u < (SRC.prop.pass + SRC.prop.fail) / 100 ? -1 : 0; }); })();
export const Starts: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ev, y20, ps, f40, fl, f59] = b; const cols = 170; const x0 = 115, y0 = 160, dx = 10, dy = 13; const fillE = rp(t, 0, ev + 1.4);
  const n = Math.round(DAYS * fillE); const pr = rp(t, ps - 0.2, 0.8), fr = rp(t, fl - 0.2, 0.8);
  const cx = 960, cy = 600, r = 170; const arcP = (a0: number, a1: number) => path(Array.from({ length: 61 }, (_, i) => { const a = -Math.PI / 2 + lerp(a0, a1, i / 60) * TAU; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const; }));
  const pE = rp(t, f40 - 0.4, 0.6, EIO), fE = rp(t, f59 - 0.4, 0.6, EIO);
  return <Svg>
    {Array.from({ length: n }, (_, i) => { const o = OUT[i]; const col = o === 1 && pr > 0 ? POS : o === -1 && fr > 0 ? NEG : W(0.6);
      return <circle key={i} cx={x0 + (i % cols) * dx} cy={y0 + Math.floor(i / cols) * dy} r={2.8} fill={col} />; })}
    <Lb x={x0} y={y0 - 30} s="2020" size={28} c={GOLD} a="start" o={rp(t, y20, 0.4)} />
    <Lb x={x0 + cols * dx} y={y0 - 30} s="2026" size={28} c={W(0.8)} a="end" o={rp(t, y20, 0.4)} />
    <Pill x={960} y={y0 - 40} s="every start day" size={28} o={rp(t, 0, 0.4)} />
    <circle cx={cx} cy={cy} r={r} fill="rgba(4,9,13,0.55)" stroke={W(0.15)} strokeWidth={14} opacity={rp(t, ps - 0.4, 0.4)} />
    {pE > 0 && <Glow d={arcP(0, (SRC.prop.pass / 100) * pE)} c={POS} sw={4} />}
    {fE > 0 && <Glow d={arcP(1 - (SRC.prop.fail / 100) * fE, 1)} c={NEG} sw={4} />}
    <Big x={cx - 370} y={cy + 40} s={`${SRC.prop.pass}%`} size={120} c={POS} o={rp(t, f40, 0.3)} />
    <Lb x={cx - 370} y={cy + 92} s="pass" size={30} c={POS} o={rp(t, f40, 0.3)} />
    <Big x={cx + 370} y={cy + 40} s={`${SRC.prop.fail}%`} size={120} c={NEG} o={rp(t, f59, 0.3)} />
    <Lb x={cx + 370} y={cy + 92} s="fail" size={30} c={NEG} o={rp(t, f59, 0.3)} />
  </Svg>;
};

// ───────── coin / pay · a coin flipping (ellipse squash) over a 50% tick on the ring; the 40% arc sits below it; "every flip" pays: coral $ ticks orbit
// b = [coin, pay, flip]
export const CoinFlip: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [cn, py, fl] = b; const cx = 960, cy = 450, r = 260; const sq = Math.abs(Math.cos(t * 5));
  const arcP = (a0: number, a1: number, rr: number) => path(Array.from({ length: 61 }, (_, i) => { const a = -Math.PI / 2 + lerp(a0, a1, i / 60) * TAU; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr] as const; }));
  const pay = rp(t, py, 0.5);
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 30} t={t} n={100} major={10} o={0.3} e={rp(t, 0, 0.7)} spin={2} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.12)} strokeWidth={10} />
    <Glow d={arcP(0, 0.5, r)} c={W(0.75)} sw={3} e={rp(t, 0.1, 0.7)} />
    <Glow d={arcP(0, SRC.prop.pass / 100, r - 30)} c={POS} sw={4} e={rp(t, cn, 0.6)} />
    <Lb x={cx - r - 40} y={cy + 140} s="coin flip" size={28} c="#fff" a="end" o={rp(t, 0.3, 0.4)} />
    <Lb x={cx + r + 40} y={cy - 60} s={`${SRC.prop.pass}%`} size={40} c={POS} a="start" o={rp(t, cn, 0.4)} />
    <ellipse cx={cx} cy={cy} rx={110} ry={Math.max(4, 110 * sq)} fill="rgba(4,9,13,0.7)" stroke={GOLD} strokeWidth={3} />
    <ellipse cx={cx} cy={cy} rx={88} ry={Math.max(3, 88 * sq)} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.4} />
    {pay > 0 && Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * TAU + t * 0.6; const px = cx + Math.cos(a) * (r + 110), pyy = cy + Math.sin(a) * (r * 0.8 + 70); const e = rp(t, py + i * 0.12, 0.3);
      return <g key={i} opacity={e}><circle cx={px} cy={pyy} r={26} fill="rgba(4,9,13,0.6)" stroke={NEG} strokeWidth={2} /><text x={px} y={pyy + 10} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={28}>$</text></g>; })}
    <Pill x={cx} y={cy + r + 150} s="pay per flip" bg={NEG} size={32} o={rp(t, fl, 0.4)} />
  </Svg>;
};

// ───────── hour / weird · one-hour candles: a 60-minute ring of thin candles (illustrative wicks/bodies)
// b = [one-hour, candles]
export const HourCandles: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [oh, ca] = b; const cx = 960, cy = 450, r = 280; const R = rng(5);
  const cs = Array.from({ length: 24 }, () => [R(), R(), R()] as const);
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 60} t={t} n={60} major={5} o={0.4} e={rp(t, 0, 0.7)} spin={3} />
    {cs.map(([a, bb, cc], i) => { const ang = (i / 24) * TAU - Math.PI / 2; const e = rp(t, 0.1 + i * 0.05, 0.3); const up = a > 0.42; const l = 30 + bb * 40, body = 10 + cc * 26; const rr = r - 10;
      const px = cx + Math.cos(ang) * rr, py = cy + Math.sin(ang) * rr; const deg = (ang * 180) / Math.PI + 90;
      return <g key={i} opacity={e} transform={`translate(${px},${py}) rotate(${deg})`}><line x1={0} x2={0} y1={-l / 2} y2={l / 2} stroke={up ? POS : NEG} strokeWidth={1.6} /><rect x={-5} y={-body / 2} width={10} height={body} rx={2} fill="none" stroke={up ? POS : NEG} strokeWidth={2} /></g>; })}
    <Big x={cx} y={cy + 40} s="1 h" size={150} o={rp(t, oh, 0.4)} />
    <Lb x={cx} y={cy + 100} s="candles" size={32} c="#fff" o={rp(t, ca, 0.4)} />
  </Svg>;
};
