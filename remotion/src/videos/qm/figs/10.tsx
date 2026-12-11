// QM v1 · 10_strict — trade like him, picky: five stricter filters closing in, 12 combinations (0.84 … 1.09), the best one
// (625 trades, PF 1.09, $118,182, 2.2 %/yr, 2020 alone +$19,115), 12 tries → one looks good, the horoscope joke, López de Prado.
// Illustrative shapes (dot positions, bar heights, curves) carry no numbers.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EIO, GOLD, fmt$ } from "../motifs";
import { SRC } from "../data";
import { PHY, Hit, StrikeL } from "./08";

// ── strict … mm · five concentric filter rings close in on a sunflower of candidate trades; each lands on its word, the dots outside fade.
// mode "close": b = [t1, notTwo, d5, p60, first, mm] · mode "lit": the best combo, b = times rings 0, 4, 3 light (others dim)
const FR = [400, 335, 270, 205, 140]; const FCX = 720, FCY = 450;
const FDOTS = PHY(620, 16.5, 1);
export const FilterRings: React.FC<{ t: number; b: number[]; mode: "close" | "lit" }> = ({ t, b, mode }) => {
  const lit = mode === "lit"; const on = lit ? [0, 0, 0, 0, 0] : [b[0], b[2], b[3], b[4], b[5]];
  const litT: (number | undefined)[] = lit ? [b[0], undefined, undefined, b[2], b[1]] : [];
  const ringR = (k: number) => lit ? FR[k] : lerp(560, FR[k], rp(t, on[k] - 0.5, 0.7, EIO));
  const lastR = (() => { let r = 460; for (let k = 0; k < 5; k++) if (lit || t >= on[k] - 0.2) r = Math.min(r, ringR(k)); return r; })();
  return <Svg>
    {FDOTS.map(([x, y], i) => { const d = Math.hypot(x, y); const inside = lit ? d < FR[4] : d < lastR; const best = lit && i < 6;
      return <circle key={i} cx={FCX + x} cy={FCY + y} r={best ? 7 : 3.4} fill={best ? GOLD : "#fff"} opacity={best ? rp(t, 0.2, 0.4) : inside ? 0.7 : lit ? 0.06 : 0.12} />; })}
    {SRC.strict.filters.map((f, k) => { const e = lit ? 1 : rp(t, on[k] - 0.5, 0.5); if (e <= 0) return null; const r = ringR(k);
      const L = lit ? (litT[k] !== undefined ? rp(t, litT[k]!, 0.4) : 0) : 1; const cur = !lit && t >= on[k] - 0.5 && (k === 4 || t < on[k + 1] - 0.5);
      const col = lit ? (L > 0 ? GOLD : W(0.35)) : cur ? GOLD : W(0.6); const ly = 210 + k * 112; const a = -0.55 + k * 0.28; const px = FCX + Math.cos(a) * r, py = FCY + Math.sin(a) * r;
      return <g key={f} opacity={lit ? (L > 0 ? 1 : 0.4) : e}>
        <circle cx={FCX} cy={FCY} r={r} fill="none" stroke={col} strokeWidth={cur || L > 0 ? 2.6 : 1.4} strokeDasharray={lit && L <= 0 ? "3 8" : undefined} />
        {Array.from({ length: 48 }, (_, i) => { const aa = (i / 48) * Math.PI * 2 + t * 0.04 * (k % 2 ? 1 : -1); return <line key={i} x1={FCX + Math.cos(aa) * r} y1={FCY + Math.sin(aa) * r} x2={FCX + Math.cos(aa) * (r + 8)} y2={FCY + Math.sin(aa) * (r + 8)} stroke={col} strokeWidth={1} opacity={0.6} />; })}
        <circle cx={px} cy={py} r={5} fill={col} />
        {dr(`M${px},${py} L${1290},${ly - 10}`, 1, col, 1, { strokeOpacity: 0.4 })}
        <Lb x={1310} y={ly} s={f} size={36} c={lit ? (L > 0 ? GOLD : W(0.45)) : cur ? "#fff" : W(0.7)} a="start" w={cur || L > 0 ? 500 : 400} />
        {!lit && k === 0 && <g opacity={rp(t, b[1] - 0.2, 0.3)}><Lb x={1560} y={ly} s="2%" size={36} c={W(0.5)} a="start" /><StrikeL x0={1550} y0={ly - 10} x1={1625} y1={ly - 14} e={rp(t, b[1], 0.3)} sw={4} /></g>}
        {cur && <Hit x={px} y={py} t={t} at={on[k]} c={GOLD} R={120} n={2} />}
      </g>; })}
  </Svg>;
};

// ── v12 / range · 12 combinations as 12 dots on one profit-factor axis with the 1.00 line; 0.84 lands on "four", 1.09 on "nine"; the best lights on "best".
const V12 = [0.84, 0.86, 0.87, 0.89, 0.9, 0.92, 0.93, 0.95, 0.97, 0.99, 1.02, 1.09];
export const Combos12: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const X0 = 300, X1 = 1620, y = 520; const X = (v: number) => lerp(X0, X1, (v - 0.8) / 0.32); const ax = rp(t, 0, 0.6, EIO);
  const n = Math.round(count(t, 0, 0.6, 12)); const lo = rp(t, b[0], 0.3), hi = rp(t, b[1], 0.3), best = rp(t, b[2], 0.4);
  return <Svg>
    {dr(`M${X0 - 20},${y + 90} L${X1 + 20},${y + 90}`, ax, W(0.45), 1.5)}
    <Glow d={`M${X(1)},${y - 230} L${X(1)},${y + 90}`} c={GOLD} sw={2} e={rp(t, 0.1, 0.6, EIO)} />
    <Lb x={X(1)} y={y + 140} s="1.00" size={34} c={GOLD} o={ax} />
    <Big x={300} y={260} s={`${n}`} size={150} c="#fff" a="start" /><Lb x={300} y={310} s="combinations" size={30} c={W(0.75)} a="start" o={rp(t, 0.3, 0.4)} />
    {V12.slice(0, n).map((v, i) => { const yy = y + (i % 2 ? -36 : 36) * (i % 3 === 0 ? 0 : 1); const isB = i === 11; const app = rp(t, i * 0.05, 0.3);
      return <g key={i} opacity={app}><line x1={X(v)} x2={X(v)} y1={y + 90} y2={yy} stroke={W(0.2)} />
        <circle cx={X(v)} cy={yy} r={isB && best > 0 ? 16 : 11} fill={isB && best > 0 ? GOLD : i === 0 ? NEG : v > 1 ? POS : "#fff"} opacity={0.9} /></g>; })}
    <Big x={X(0.84)} y={y - 80} s="0.84" size={72} c={NEG} o={lo} />
    <Big x={X(1.09)} y={y - 80} s="1.09" size={72} c={POS} o={hi} />
    {t >= b[0] && <Hit x={X(0.84)} y={y} t={t} at={b[0]} c={NEG} R={120} n={2} />}
    {t >= b[1] && <Hit x={X(1.09)} y={y + 36} t={t} at={b[1]} c={POS} R={120} n={2} />}
    <Pill x={X(1.09)} y={y + 200} s="best" bg={GOLD} o={best} />
  </Svg>;
};

// ── n625 / pf · 625 trades (sunflower, lands on "twenty-five"); ding on the cue; PF 1.09 lands just right of the 1.00 line on "nine".  b = [land, pfCue, pfLand]
const S625 = PHY(625, 13.5, 1);
export const Best625: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const n = count(t, 0.02, b[0] - 0.02, SRC.strict.best.trades); const shown = Math.round(n); const cx = 600, cy = 440;
  const X0 = 1150, X1 = 1750, ya = 560; const X = (v: number) => lerp(X0, X1, (v - 0.8) / 0.4); const ax = rp(t, b[1], 0.5, EIO);
  const m = rp(t, b[2] - 0.6, 0.6, EIO); const dx = t >= b[2] ? X(1.09) : lerp(X(1), X(1.09), m); const on = rp(t, b[2], 0.3);
  return <Svg>
    <TickRing x={cx} y={cy} r={370} t={t} n={100} major={10} o={0.4} e={rp(t, 0, 0.7)} />
    <g transform={`translate(${cx},${cy}) rotate(${t * 3})`}>{S625.slice(0, shown).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.6} fill={i % 9 === 0 ? GOLD : "#fff"} opacity={0.65} />)}</g>
    <Big x={1450} y={300} s={`${shown}`} size={130} c="#fff" /><Lb x={1450} y={360} s="trades" size={30} c={W(0.75)} />
    <g opacity={ax}>
      {dr(`M${X0},${ya} L${X1},${ya}`, ax, W(0.45), 1.5)}
      <Glow d={`M${X(1)},${ya - 120} L${X(1)},${ya + 20}`} c={GOLD} sw={2} e={ax} /><Lb x={X(1)} y={ya + 60} s="1.00" size={30} c={GOLD} />
      <Lb x={X0} y={ya + 60} s="profit factor" size={28} a="start" />
      <circle cx={dx} cy={ya - 40} r={13} fill={POS} opacity={rp(t, b[2] - 0.8, 0.3)} />
      <Big x={X(1.09) + 30} y={ya - 110} s={SRC.strict.best.pf.toFixed(2)} size={96} c={POS} o={on} />
      <Hit x={X(1)} y={ya - 40} t={t} at={b[1]} c={GOLD} R={200} />
      {t >= b[2] && <Hit x={X(1.09)} y={ya - 40} t={t} at={b[2]} c={POS} R={120} n={2} />}
    </g>
  </Svg>;
};

// ── y2020 / rest · a year ring 2018–2026: 2020 towers (mint) and "+$19,115" lands on "fifteen"; the other years sit slightly below the line (coral).
// b = [2020 label, count from, land, other, back]
export const YearRing: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bY, bFrom, bLand, bOther, bBack] = b; const cx = 720, cy = 450, r = 210; const Y = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  const ang = (k: number) => -Math.PI / 2 + (k / Y.length) * Math.PI * 2; const R = rng(31);
  const neg = Y.map(() => 0.25 + R() * 0.5); const tw = rp(t, bY, 0.8, EIO); const ot = rp(t, bOther, 0.6, EIO); const bk = rp(t, bBack, 0.4);
  const v = count(t, bFrom, bLand - bFrom, SRC.strict.best.y2020);
  return <Svg>
    <TickRing x={cx} y={cy} r={r} t={t} n={108} major={12} o={0.6} e={rp(t, 0, 0.7)} spin={0} />
    {Y.map((y, k) => { const a = ang(k); const is20 = y === 2020; const L = is20 ? 300 * tw : -70 * neg[k] * ot; const col = is20 ? POS : NEG;
      const x0 = cx + Math.cos(a) * r, y0 = cy + Math.sin(a) * r, x1 = cx + Math.cos(a) * (r + L), y1 = cy + Math.sin(a) * (r + L);
      return <g key={y}>
        {Math.abs(L) > 1 && <Glow d={`M${x0},${y0} L${x1},${y1}`} c={col} sw={is20 ? 6 : 4} o={is20 ? 1 : 0.85 + 0.15 * bk} />}
        <Lb x={cx + Math.cos(a) * (r - 60)} y={cy + Math.sin(a) * (r - 60) + 9} s={`${y}`.slice(2)} size={26} c={is20 ? POS : W(0.6)} o={rp(t, 0.2 + k * 0.04, 0.3)} />
      </g>; })}
    <Hit x={cx + Math.cos(ang(2)) * (r + 300)} y={cy + Math.sin(ang(2)) * (r + 300)} t={t} at={bLand} c={POS} R={140} n={2} />
    <Big x={1460} y={330} s="2020" size={110} c={POS} o={rp(t, bY, 0.4)} />
    <Big x={1460} y={470} s={`+${fmt$(v)}`} size={100} c={t >= bLand ? POS : "#fff"} o={rp(t, bFrom - 0.2, 0.3)} />
    <Pill x={1460} y={610} s="all other years" bg="#FF9B8F" o={ot} />
    <Lb x={1460} y={680} s="gave some back" size={30} c={NEG} o={bk} />
  </Svg>;
};

// ── tried / one · 12 versions as 12 nodes on a ring (counter lands on "twelve"), they shuffle on "try", one lights gold on "one"/"good".
// b = [twelve, try, one, good]
export const Tries12: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [b12, bTry, bOne, bGood] = b; const cx = 760, cy = 450, r = 260; const n = Math.round(count(t, 0.1, b12 - 0.1, 12)); const sh = rp(t, bTry, 1.4, EIO); const one = rp(t, bOne, 0.4);
  return <Svg>
    <TickRing x={cx} y={cy} r={r + 60} t={t} n={120} major={10} o={0.35} e={rp(t, 0, 0.7)} />
    {Array.from({ length: n }, (_, k) => { const a = -Math.PI / 2 + (k / 12) * Math.PI * 2 + sh * Math.PI * 2 * (k % 2 ? 1 : -1) * 0.25; const g = k === 7; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      return <g key={k}><line x1={cx} y1={cy} x2={x} y2={y} stroke={W(0.1)} />
        <circle cx={x} cy={y} r={g && one > 0 ? 22 : 15} fill={g && one > 0 ? GOLD : "rgba(4,9,13,0.6)"} stroke={g && one > 0 ? GOLD : W(lerp(0.85, 0.4, one))} strokeWidth={2.2} />
        {g && <Hit x={x} y={y} t={t} at={bGood} c={GOLD} R={160} n={2} />}</g>; })}
    <Big x={cx} y={cy + 50} s={`${n}`} size={150} c="#fff" />
    <Lb x={1450} y={400} s="versions tried" size={34} c="#fff" o={rp(t, b12, 0.4)} />
    <g opacity={one}><Lb x={1450} y={500} s="11" size={60} c={W(0.5)} /><Lb x={1450} y={560} s="look bad" size={30} c={W(0.5)} />
      <Lb x={1450} y={660} s="1" size={60} c={GOLD} o={rp(t, bGood, 0.3)} /><Lb x={1450} y={720} s="looks good" size={30} c={GOLD} o={rp(t, bGood, 0.3)} /></g>
  </Svg>;
};

// ── horo · a 12-sign zodiac ring of little constellations (chime hit on the cue), "research" struck, decimals on "decimals".  b = [research, horoscope, decimals]
const CONS = Array.from({ length: 12 }, (_, k) => { const R = rng(70 + k); return Array.from({ length: 4 }, () => [(R() - 0.5) * 90, (R() - 0.5) * 90] as const); });
export const Zodiac: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450, r = 330; const ang = (k: number) => -Math.PI / 2 + ((k + 0.5) / 12) * Math.PI * 2; const cn = rp(t, b[1], 1.0, EIO); const dc = rp(t, b[2], 0.4);
  const rs = rp(t, 0.2, 0.4) * (1 - rp(t, b[1] - 0.2, 0.4)); const DEC: Record<number, [string, string]> = { 1: [V12[0].toFixed(2), NEG], 10: [V12[11].toFixed(2), GOLD] };
  return <Svg>
    <Hit x={cx} y={cy} t={t} at={0} c={GOLD} R={460} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.35)} strokeWidth={1.2} /><circle cx={cx} cy={cy} r={r - 130} fill="none" stroke={W(0.2)} strokeDasharray="2 8" />
    {Array.from({ length: 12 }, (_, k) => { const a = -Math.PI / 2 + (k / 12) * Math.PI * 2; return <line key={k} x1={cx + Math.cos(a) * (r - 130)} y1={cy + Math.sin(a) * (r - 130)} x2={cx + Math.cos(a) * (r + 20)} y2={cy + Math.sin(a) * (r + 20)} stroke={W(0.3)} />; })}
    {CONS.map((p, k) => { const mx = cx + Math.cos(ang(k)) * (r - 65), my = cy + Math.sin(ang(k)) * (r - 65); const pts = p.map(([x, y]) => [mx + x * 0.5, my + y * 0.5] as const);
      return <g key={k}>{cn > 0 && dr(path(pts), cn, k === 10 ? GOLD : W(0.6), 1.4)}{pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill={k === 10 ? GOLD : "#fff"} />)}
        {DEC[k] && <Lb x={cx + Math.cos(ang(k)) * (r + 70)} y={cy + Math.sin(ang(k)) * (r + 70) + 10} s={DEC[k][0]} size={34} c={DEC[k][1]} o={dc} />}</g>; })}
    <g opacity={rs}><Pill x={cx} y={cy + 10} s="research" /><StrikeL x0={cx - 110} y0={cy + 18} x1={cx + 110} y1={cy - 2} e={rp(t, b[0], 0.3)} /></g>
    <text x={cx} y={cy + 40} textAnchor="middle" fontFamily={display} fontWeight={300} fontSize={110} fill={GOLD} opacity={rp(t, b[1], 0.5)}>✶</text>
  </Svg>;
};

// ── lopez overlay · a row of 12 discoveries; most turn coral on "false".  b = [backtested, false]
export const FalseRow: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const e = rp(t, b[0], 0.5); const f = rp(t, b[1], 0.5);
  return <Svg>{Array.from({ length: 12 }, (_, k) => { const x = 1110 + k * 52, y = 620; const bad = k !== 7; return <g key={k} opacity={rp(t, b[0] + k * 0.04, 0.3)}>
    <circle cx={x} cy={y} r={14} fill="none" stroke={bad && f > 0 ? NEG : "#fff"} strokeWidth={2.2} />
    {bad && f > 0 && <StrikeL x0={x - 10} y0={y + 10} x1={x + 10} y1={y - 10} e={f} sw={3} />}</g>; })}
    <Lb x={1110 - 14} y={680} s="backtested discoveries" size={28} c={W(0.75)} a="start" o={e} />
  </Svg>;
};

// ── count · a tally ring: 12 marks count up, landing on "counts"; "tried" on "tried".  b = [land, tried]
export const Tally: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450, r = 260; const n = Math.round(count(t, 0.05, b[0] - 0.05, 12));
  return <Svg>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.25)} />
    {Array.from({ length: 12 }, (_, k) => { const a = -Math.PI / 2 + (k / 12) * Math.PI * 2; const on = k < n;
      return <line key={k} x1={cx + Math.cos(a) * (r - 30)} y1={cy + Math.sin(a) * (r - 30)} x2={cx + Math.cos(a) * (r + 40)} y2={cy + Math.sin(a) * (r + 40)} stroke={on ? GOLD : W(0.2)} strokeWidth={on ? 5 : 2} strokeLinecap="round" />; })}
    <Big x={cx} y={cy + 50} s={`${n}`} size={160} c={t >= b[0] ? GOLD : "#fff"} />
    <Hit x={cx} y={cy} t={t} at={b[0]} c={GOLD} R={360} n={2} />
    <Pill x={cx} y={cy + r + 110} s="tried" bg={GOLD} o={rp(t, b[1], 0.4)} />
  </Svg>;
};
void C; void c01;
