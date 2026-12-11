// orb · 12_close — promises delivered (rules · coin flip · two cents · plug and play), a nod to Carlo & Andrew, follow,
// the two paths (Lab = program it yourself; .xyz = plug and play, nothing to code), link in the description (never a code), founder · NFA · Part 2.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, TEAL, GOLD, LILAC } from "../../gpt2/hooks";
import { PersonBadge, Logo } from "../../gpt2/media";
import { SRC, FLIPS } from "../data";
import { Svg, Lb, Hero, W, pth, dr, upto, P2, Pill, Strike, STRAT } from "./09";

// ═════════ d1 · the rules: first 5-minute candle, stop at its edge, one trade a day.  b = [stop, one]
export const RulesRecap: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 520, top = 360, bot = 560; const e = rp(t, 0, 0.5, EIO); const st = rp(t, b[0] - 0.2, 0.5); const one = rp(t, b[1] - 0.2, 0.6, EIO);
  const path = Array.from({ length: 60 }, (_, k) => [cx + 60 + k * 18, top - k * 4.5 - 30 * Math.sin(k * 0.4) * (k / 60)] as P2);
  return <Svg>
    <rect x={cx - 50} y={lerp(460, top, e)} width={100} height={lerp(0, bot - top, e)} rx={8} fill={POS} fillOpacity={0.4} stroke={POS} strokeWidth={3} />
    <line x1={cx} x2={cx} y1={top - 50} y2={bot + 50} stroke={POS} strokeWidth={3} opacity={e} />
    <Lb x={cx} y={bot + 110} s="5 min" size={32} c="#fff" o={e} />
    <line x1={cx - 160} x2={1700} y1={bot} y2={bot} stroke={NEG} strokeWidth={4} strokeDasharray="12 8" opacity={st} />
    <Pill x={cx - 240} y={bot} s="stop" bg={NEG} o={st} />
    {dr(pth(path), rp(t, 0.4, 1.4, EIO), "#fff", 4)}
    <g opacity={one}>{Array.from({ length: 5 }, (_, k) => <g key={k}><circle cx={1000 + k * 150} cy={760} r={28} fill="none" stroke={W(0.5)} strokeWidth={2} /><circle cx={1000 + k * 150} cy={760} r={14} fill={C.peach} /></g>)}
      <Pill x={1300} y={850} s="1 trade / day" bg={C.peach} /></g>
  </Svg>;
};

// ═════════ d2 · 200 coin-flip versions as a histogram (R per trade); the real +0.16 R stands beyond all of them; 0 matched.  b = none
export const CoinRecap: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const x0 = 300, x1 = 1600, y0 = 760; const X = (r: number) => lerp(x0, x1, (r + 0.05) / 0.25); const n = Math.round(200 * rp(t, 0.1, 1.4, (x) => x)); const cnt: Record<number, number> = {};
  const real = rp(t, b - 0.5, 0.6, EIO);
  return <Svg>
    <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={W(0.5)} strokeWidth={2} />
    {[0, 0.05, 0.1, 0.15].map((r) => <Lb key={r} x={X(r)} y={y0 + 44} s={`${r.toFixed(2)}R`} size={24} c={W(0.55)} />)}
    {FLIPS.slice(0, n).map((r, i) => { const bin = Math.round(r / 0.01); cnt[bin] = (cnt[bin] ?? 0) + 1; return <circle key={i} cx={X(bin * 0.01)} cy={y0 - 12 - (cnt[bin] - 1) * 11} r={5} fill={C.peach} opacity={0.85} />; })}
    <line x1={X(SRC.realR)} x2={X(SRC.realR)} y1={y0} y2={lerp(y0, 200, real)} stroke={POS} strokeWidth={6} />
    <Lb x={X(SRC.realR) + 20} y={240} s={`real +${SRC.realR}R`} a="start" size={34} c={POS} o={real} />
    <Pill x={620} y={200} s={`${SRC.flips} coin flips`} o={rp(t, 0.2)} />
    <Hero x={1130} y={420} s={`${SRC.flipsReaching}`} size={160} c="#fff" o={rp(t, b)} /><Lb x={1130} y={480} s="matched" size={32} c="#fff" o={rp(t, b)} />
  </Svg>;
};

// ═════════ d3 · costs eat a quarter of the risk → the headline is fiction.  b = fiction
export const QuarterRecap: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 620, cy = 470, R = 260; const q = rp(t, 0.6, 0.8, EIO); const a1 = -Math.PI / 2 + q * Math.PI / 2;
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill={POS} fillOpacity={0.15} stroke={POS} strokeWidth={3} />
    {[0, 1, 2, 3].map((k) => { const a = -Math.PI / 2 + k * Math.PI / 2; return <line key={k} x1={cx} y1={cy} x2={cx + Math.cos(a) * R} y2={cy + Math.sin(a) * R} stroke={W(0.4)} strokeWidth={2} />; })}
    {q > 0 && <path d={`M${cx},${cy} L${cx},${cy - R} A${R},${R} 0 0 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R} Z`} fill={NEG} fillOpacity={0.8} />}
    <Hero x={cx} y={cy + R + 130} s="¼" size={110} c={NEG} o={q} />
    <Pill x={cx + 200} y={cy - R - 10} s="costs" bg={NEG} o={q} />
    <Hero x={1360} y={500} s={`+${SRC.paperTightPct.toLocaleString("en-US")}%`} size={130} c={GOLD} o={rp(t, 0.3)} />
    <Strike t={t} at={b} x={1360} y={460} s={200} />
    <Pill x={1360} y={680} s="fiction" bg={NEG} size={40} o={rp(t, b + 0.3)} />
  </Svg>;
};

// ═════════ carlo · Carlo and Andrew, the paper between them: a page whose first line glows.  (good paper)
export const CarloBadges: React.FC<{ t: number }> = ({ t }) => {
  const e = rp(t, 0.3, 0.6, EIO);
  return <><Svg>
    <g opacity={e} transform={`translate(960,${lerp(520, 470, e)})`}>
      <path d="M-150,-200 L110,-200 L150,-160 L150,200 L-150,200 Z" fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={3} />
      {Array.from({ length: 11 }, (_, k) => <rect key={k} x={-110} y={-150 + k * 30} width={k === 0 ? 220 : 160 + ((k * 53) % 60)} height={10} rx={5} fill={k === 0 ? C.peach : W(0.35)} />)}
    </g>
    <Pill x={960} y={770} s="good paper" bg={C.peach} o={rp(t, 1.4)} />
    <Lb x={960} y={230} s="SSRN · 2023" size={30} c={W(0.7)} o={e} />
  </Svg>
    <PersonBadge slug="carlo-zarattini" name="Carlo Zarattini" t={t} at={0} x={420} y={420} r={160} />
    <PersonBadge slug="andrew-aziz" name="Andrew Aziz" t={t} at={0.5} x={1500} y={420} r={160} logo="peak-capital-trading" />
  </>;
};

// ═════════ first · the first 5-minute candle "knows": its opening-range box sets the side, and the day's paths fan out in its direction.
const FAN = (() => { const q = rng(521); return Array.from({ length: 14 }, (_, i) => { let v = 0; const dir = i < 10 ? 1 : -1; return Array.from({ length: 50 }, () => (v += dir * 0.9 + (q() - 0.5) * 6)); }); })();
export const FirstKnows: React.FC<{ t: number }> = ({ t }) => {
  const x0 = 560, y0 = 480; const g = rp(t, 0.1, 0.5); const d = rp(t, 0.5, 1.6, EIO);
  return <Svg>
    <rect x={x0 - 60} y={y0 - 90} width={1240} height={140} fill={POS} fillOpacity={0.06 * g} />
    <line x1={x0 - 60} x2={1800} y1={y0 - 90} y2={y0 - 90} stroke={W(0.35)} strokeDasharray="4 8" /><line x1={x0 - 60} x2={1800} y1={y0 + 50} y2={y0 + 50} stroke={W(0.35)} strokeDasharray="4 8" />
    <circle cx={x0 - 30} cy={y0 - 20} r={130 + 14 * Math.sin(t * 3)} fill="none" stroke={C.peach} strokeOpacity={0.45 * g} strokeWidth={2} />
    <rect x={x0 - 60} y={y0 - 90} width={60} height={140} rx={8} fill={POS} fillOpacity={0.6 + 0.3 * g} stroke={POS} strokeWidth={3} /><line x1={x0 - 30} x2={x0 - 30} y1={y0 - 130} y2={y0 + 90} stroke={POS} strokeWidth={3} />
    {FAN.map((p, i) => dr(pth(p.map((v, k) => [x0 + 20 + k * 24, y0 - 90 - v * 4.2] as P2)), d, i < 10 ? POS : NEG, 2.5, { opacity: 0.75 }))}
    <Pill x={x0 - 30} y={y0 + 170} s="first candle" bg={C.peach} o={g} />
    <Hero x={1500} y={880} s={`+${SRC.realR}R`} size={90} c={POS} o={rp(t, 1.6)} />
  </Svg>;
};

// ═════════ break · I tried to break the plain version: a crack runs into the QQQ line and stops; it stays unbroken.  b = break
export const Unbroken: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const pts = STRAT.map((v, i, a) => [260 + (i / (a.length - 1)) * 1400, 760 - (Math.log(v) - Math.log(25000)) * 330] as P2);
  const br = rp(t, b - 0.3, 0.6, EIO); const heal = rp(t, b + 0.5, 0.6); const ix = Math.round(pts.length * 0.55); const [hx, hy] = pts[ix];
  return <Svg>
    <path d={pth(pts)} fill="none" stroke={POS} strokeWidth={10} opacity={0.2 + 0.2 * heal} />
    <path d={pth(pts)} fill="none" stroke={POS} strokeWidth={4} />
    {dr(`M${hx - 40},${hy - 330} l30,60 l-26,50 l34,60 l-24,60 l28,60`, br, NEG, 5, { opacity: 1 - heal })}
    {heal > 0 && <circle cx={hx} cy={hy} r={20 + 80 * heal} fill="none" stroke={POS} strokeWidth={3} opacity={1 - heal} />}
    <Pill x={hx} y={hy + 120} s="plain QQQ" o={rp(t, 0.2)} />
    <Pill x={1460} y={250} s="unbroken" bg={POS} size={40} o={heal} />
  </Svg>;
};

// ═════════ bye · founder mark, not financial advice, Part 2: the plain line wraps around a large 2.
export const Part2Close: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470; const p2 = rp(t, b[2] - 0.2, 0.7, EIO); const fo = rp(t, b[0], 0.5) * (1 - 0.6 * p2);
  return <><Svg>
    {[1, 2, 3, 4].map((k) => <circle key={k} cx={cx} cy={cy} r={110 + k * 70} fill="none" stroke={C.peach} strokeOpacity={0.12 + 0.12 * p2} strokeDasharray={k % 2 ? "2 9" : undefined} transform={`rotate(${t * (k % 2 ? 8 : -8)} ${cx} ${cy})`} />)}
    {p2 > 0 && <g opacity={p2}>
      <Hero x={cx} y={cy + 110} s="2" size={320} c="#fff" />
      {[0, 1, 2].map((k) => { const a = t * 0.9 + (k * Math.PI * 2) / 3; return <circle key={k} cx={cx + Math.cos(a) * 320} cy={cy + Math.sin(a) * 180} r={14} fill={[POS, GOLD, NEG][k]} />; })}
      <Pill x={cx} y={cy + 330} s="Part 2" bg={C.peach} size={40} /></g>}
    <Lb x={cx} y={880} s="not financial advice" size={26} c={W(0.65)} o={rp(t, b[1])} />
    <Pill x={cx} y={cy + 120} s="founder" size={30} o={fo * (1 - p2)} />
  </Svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: lerp(cy - 60, 120, p2), display: "flex", justifyContent: "center", opacity: fo > 0 ? Math.max(fo, p2 * 0.8) : 0, transform: `scale(${lerp(1.5, 0.8, p2)})` }}><Logo slug="openhedge" h={80} /></div>
  </>;
};
