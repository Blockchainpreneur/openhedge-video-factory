// POLY v1 · 04_persist — TEST 2: do the winners keep winning? Hedge funds: two 5-year rank columns with neutral crossings ("average or worse"),
// a −1…+1 rank-correlation dial landing on −0.07 (to scale), noise band + "management fee"; Polymarket: rank on < 2026 | watch 2026 (wall),
// 10×10 grid 100 → 65 still trading → 47 again, arcs 72% (top 100) vs 45% (all comparable) to scale; skill real + lasts across the wall;
// checked twice; plan find → copy → retire; spreadsheet glyph → "?". Rank crossings/noise are neutral, unlabelled (no data).
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, rp, lerp, c01, rng, EZ, EIO, GOLD, TEAL, POS, NEG, C, SRC, MINUS, arc, GA, Strike, Link, Fly } from "../motifs";
import { QMark } from "../story";
import { Pulse as Hit } from "../../wh/figs/04";

const CORR = `${MINUS}0.07`;
const Check = ({ x, y, r, e, c = POS }: { x: number; y: number; r: number; e: number; c?: string }) => e <= 0 ? null : <g>
  {dr(`M${x - r * 0.42},${y + r * 0.02} L${x - r * 0.12},${y + r * 0.32} L${x + r * 0.46},${y - r * 0.3}`, e, c, 5)}
</g>;

// ── hf · hedge funds as an orbit of anonymous nodes (no names/logos) around a pill; "no" stamps coral on "no".  b = [no]
export const HF04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [no] = b; const cx = 960, cy = 440; const s = rp(t, no, 0.35, EZ);
  return <Svg>
    {Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2 + t * 0.08; const rr = 300 + 26 * Math.sin(i * 2.3);
      return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr * 0.62} r={6} fill="none" stroke={W(0.6)} strokeWidth={1.6} opacity={rp(t, i * 0.02, 0.3)} />; })}
    <ellipse cx={cx} cy={cy} rx={300} ry={186} fill="none" stroke={W(0.18)} strokeDasharray="2 8" />
    <TickRing x={cx} y={cy} r={150} t={t} n={60} major={5} c={W(0.35)} spin={4} />
    <Pill x={cx} y={cy - 40} s="hedge funds" size={38} />
    <g opacity={rp(t, 0.6, 0.4) * (1 - s)}><Lb x={cx} y={cy + 60} s="keep winning?" size={34} c={W(0.8)} /></g>
    {s > 0 && <g transform={`translate(${cx},${cy + 80}) scale(${lerp(1.5, 1, s)})`} opacity={s}><Big x={0} y={44} s="no" size={130} c={NEG} /></g>}
    <Hit x={cx} y={cy + 300} t={t} at={no} c={NEG} R={140} n={2} />
  </Svg>;
};

// ── five · period 1 → period 2 (5 years each): rank columns, the best of period 1 (gold) land average or worse; every crossing neutral dashed.
// b = [fiveYear, average, next]
const PERM = [6, 9, 7, 3, 11, 0, 5, 10, 2, 8, 1, 4];
export const Five04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [fy, avg, nx] = b; const x1 = 640, x2 = 1280, y0 = 210, dy = 48; const n = 12;
  return <Svg>
    {[x1, x2].map((x, k) => <g key={k} opacity={k ? 0.35 + 0.65 * rp(t, nx - 1.2, 0.5) : rp(t, 0, 0.5)}>
      <line x1={x} x2={x} y1={y0 - 20} y2={y0 + dy * (n - 1) + 20} stroke={W(0.3)} strokeWidth={1.2} />
      {Array.from({ length: n }, (_, i) => <circle key={i} cx={x} cy={y0 + i * dy} r={k === 0 && i < 3 ? 9 : 6} fill={k === 0 && i < 3 ? GOLD : "none"} stroke={k === 0 && i < 3 ? GOLD : W(0.6)} strokeWidth={1.6} />)}
      <Pill x={x} y={y0 - 70} s={k ? "next 5 years" : "5 years"} size={32} bg={k ? "#fff" : GOLD} />
    </g>)}
    <g opacity={rp(t, 0.3, 0.4)}><Lb x={x1 - 40} y={y0 + 10} s="best" size={32} c={GOLD} a="end" /><Lb x={x1 - 40} y={y0 + dy * (n - 1) + 10} s="worst" size={30} c={W(0.6)} a="end" /></g>
    {PERM.map((p, i) => i < 3
      ? <Link key={i} x1={x1 + 12} y1={y0 + i * dy} x2={x2 - 12} y2={y0 + p * dy} t={t} at={fy + i * 0.15} d={0.7} c={GOLD} />
      : <path key={i} d={`M${x1 + 10},${y0 + i * dy} L${x2 - 10},${y0 + p * dy}`} fill="none" stroke={W(0.3)} strokeWidth={1.2} strokeDasharray="4 7" opacity={rp(t, fy + 0.5 + i * 0.05, 0.4)} />)}
    <g opacity={rp(t, avg, 0.4)}><Pill x={x2 + 230} y={y0 + 6.5 * dy} s="average or worse" size={34} bg={C.peach} /></g>
    <TickRing x={x1} y={y0 + 5.5 * dy} r={360} t={t} n={120} major={10} c={W(0.12)} spin={2} />
  </Svg>;
};

// ── corr / noise · a −1…+1 dial (to scale), needle lands on −0.07 on "seven"; then a neutral noise band around 0 and a coral "fee" notch.
// b = [minus, seven, noise, fee]
export const Corr04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [mn, sv, nz, fee] = b; const cx = 650, cy = 620, r = 380; const v = count(t, mn, Math.max(0.4, sv - mn), SRC.hedgeCorr * 100) / 100;
  const ang = (x: number) => Math.PI + ((x + 1) / 2) * Math.PI; const A = ang(v); const ne = rp(t, nz, 0.6, EIO);
  const R = rng(7); const band = path(Array.from({ length: 121 }, (_, i) => [1180 + i * 5, 470 + (R() - 0.5) * 70 + Math.sin(i * 0.7 + t * 3) * 14] as const));
  const fe = rp(t, fee, 0.5, EZ);
  return <Svg>
    <path d={`M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}`} fill="none" stroke={W(0.45)} strokeWidth={1.6} />
    {Array.from({ length: 41 }, (_, i) => { const x = -1 + i * 0.05; const a = ang(x); const L = i % 10 === 0 ? 26 : i % 5 === 0 ? 16 : 8;
      return <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r} x2={cx + Math.cos(a) * (r - L)} y2={cy + Math.sin(a) * (r - L)} stroke={W(0.6)} strokeWidth={i % 10 === 0 ? 2 : 1} />; })}
    {[-1, 0, 1].map((x) => { const a = ang(x); return <Lb key={x} x={cx + Math.cos(a) * (r + 46)} y={cy + Math.sin(a) * (r + 46) + 10} s={x < 0 ? `${MINUS}1` : x > 0 ? "+1" : "0"} size={32} c={W(0.8)} />; })}
    {t >= mn && <Glow d={`M${cx},${cy} L${cx + Math.cos(A) * (r - 30)},${cy + Math.sin(A) * (r - 30)}`} c={NEG} sw={3} />}
    <circle cx={cx} cy={cy} r={8} fill="#fff" />
    {t >= mn - 0.05 && <Big x={cx} y={cy + 140} s={(v < 0 ? MINUS : "") + Math.abs(v).toFixed(2)} size={130} c={NEG} />}
    <Lb x={cx} y={cy + 200} s="rank correlation" size={32} c={W(0.8)} />
    <Hit x={cx} y={cy} t={t} at={sv} c={NEG} R={90} n={2} />
    {/* before noise: the two rank columns, dim */}
    <g opacity={0.85 * (1 - ne)}>{[1300, 1640].map((x, k) => <g key={k}>{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={x} cy={260 + i * 50} r={5} fill="none" stroke={W(0.6)} />)}</g>)}
      {PERM.slice(0, 8).map((p, i) => <line key={i} x1={1306} y1={260 + i * 50} x2={1634} y2={260 + (p % 8) * 50} stroke={W(0.4)} strokeDasharray="3 6" />)}</g>
    {ne > 0 && <g opacity={ne}>
      <line x1={1170} x2={1790} y1={470} y2={470} stroke={W(0.35)} strokeDasharray="2 8" />
      {dr(band, ne, W(0.7), 1.8)}
      <Lb x={1480} y={360} s="noise" size={40} c="#fff" />
      <Lb x={1160} y={480} s="0" size={30} c={W(0.6)} a="end" />
    </g>}
    {fe > 0 && <g opacity={fe}>
      <path d={`M1180,600 H1600 L1640,${600 + 40 * fe} H1790`} fill="none" stroke={NEG} strokeWidth={2.4} />
      <Pill x={1480} y={690} s="management fee" bg={NEG} size={32} />
    </g>}
  </Svg>;
};

// ── same · the same test, here: the hedge-fund dial (small, −0.07) → Link → Polymarket ring with "?".  b = [here]
export const Same04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [here] = b; const ax = 560, bx = 1360, y = 440;
  return <Svg>
    <TickRing x={ax} y={y} r={170} t={t} n={60} major={5} c={W(0.4)} spin={3} />
    <Big x={ax} y={y + 24} s={CORR} size={72} c={NEG} />
    <Pill x={ax} y={y + 250} s="hedge funds" size={32} />
    <Link x1={ax + 200} y1={y} x2={bx - 200} y2={y} t={t} at={0.3} c={W(0.75)} bend={-0.15} />
    <g opacity={rp(t, 0.6, 0.5)}>
      <TickRing x={bx} y={y} r={170} t={t} n={60} major={5} c={TEAL} spin={-3} />
      <Big x={bx} y={y + 50} s="?" size={150} c={C.peach} />
    </g>
    <g opacity={rp(t, here - 0.4, 0.4)}><Pill x={bx} y={y + 250} s="Polymarket" size={36} /></g>
    <g opacity={rp(t, 0.8, 0.4)}><Lb x={960} y={y - 140} s="same test" size={34} c="#fff" /></g>
  </Svg>;
};

// ── rank / then · the wall at 2026: wallets ranked on everything decided before (left, sorted, gold top); then watched in 2026 (right, scan + sonar).
// b = [ranked, before, then, watched, y2026]
export const Rank04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rk, bf, th, wa, y26] = b; const WX = 1000; const so = rp(t, rk, 1.2, EIO); const R = rng(26);
  const cols = 16, rows = 14, st = 26, gx = 560, gy = 470; const pts = Array.from({ length: cols * rows }, (_, i) => [R(), R()] as const);
  const scan = rp(t, wa, 2.2, EIO);
  return <Svg>
    <line x1={WX} x2={WX} y1={150} y2={800} stroke={C.peach} strokeWidth={3} />
    {Array.from({ length: 16 }, (_, k) => <line key={k} x1={WX} x2={WX + 14} y1={800 - k * 40} y2={786 - k * 40} stroke={C.peach} strokeOpacity={0.5} strokeWidth={1.4} />)}
    <g opacity={rp(t, bf - 0.3, 0.4)}><Pill x={gx} y={110} s="before 2026" size={34} bg={GOLD} /></g>
    {pts.map((p, i) => { const sx = gx + (i % cols - (cols - 1) / 2) * st, sy = gy + (Math.floor(i / cols) - (rows - 1) / 2) * st;
      const rx = lerp(200, 940, p[0]), ry = lerp(200, 760, p[1]); const x = lerp(rx, sx, so), y = lerp(ry, sy, so); const topRow = i < cols * 2;
      return <circle key={i} cx={x} cy={y} r={topRow ? 4.4 : 3} fill={topRow && so > 0.6 ? GOLD : W(0.7)} opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />; })}
    <g opacity={rp(t, rk, 0.4)}><Lb x={gx} y={860} s="ranked" size={32} c={W(0.85)} /></g>
    <g opacity={0.6 + 0.4 * rp(t, th, 0.5)}>
      {Array.from({ length: cols * rows }, (_, i) => { const x = 1460 + (i % cols - (cols - 1) / 2) * st, y = gy + (Math.floor(i / cols) - (rows - 1) / 2) * st;
        const lit = x < lerp(WX, 1880, scan); return <circle key={i} cx={x} cy={y} r={3} fill="none" stroke={lit ? TEAL : W(0.3)} strokeWidth={1.2} />; })}
      <line x1={lerp(WX, 1880, scan)} x2={lerp(WX, 1880, scan)} y1={170} y2={790} stroke={TEAL} strokeWidth={2} opacity={scan > 0 && scan < 1 ? 1 : 0.3} />
      {[0, 1].map((k) => { const ph = ((t - wa) * 0.6 + k / 2) % 1; return t > wa ? <circle key={k} cx={1460} cy={gy} r={30 + ph * 260} fill="none" stroke={TEAL} strokeOpacity={0.4 * (1 - ph)} strokeWidth={1.5} /> : null; })}
    </g>
    <g opacity={rp(t, y26 - 0.3, 0.4)}><Pill x={1460} y={110} s="2026" size={34} bg={TEAL} /></g>
    <g opacity={rp(t, wa, 0.4)}><Lb x={1460} y={860} s="watched" size={32} c={TEAL} /></g>
  </Svg>;
};

// ── top / n65 / n47 / p72 (cash) / p45 · 10×10 grid: 100 top wallets of 2024–25 → 65 still trading → 47 again (mint);
// then two to-scale arcs: 72% (top 100, mint) vs 45% (all comparable, white). b = [hundred, y2425, n65, land65, n47, land47, p72, percent72, p45, land45]
const ORD = (() => { const R = rng(65); return Array.from({ length: 100 }, (_, i) => [R(), i] as const).sort((a, b) => a[0] - b[0]).map((p) => p[1]); })();
const RK = (() => { const r = new Array(100); ORD.forEach((id, k) => (r[id] = k)); return r as number[]; })();
export const Grid04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [hun, y2425, n65, l65, n47, l47, p72, per72, p45, l45] = b; const gx = 540, gy = 450, st = 54;
  const nShow = Math.round(count(t, 0, Math.max(0.3, hun), 100)); const e65 = rp(t, n65, 0.6), e47 = rp(t, n47, 0.6); const B = rp(t, p72, 0.6, EIO);
  const v65 = Math.round(count(t, n65, Math.max(0.3, l65 - n65), 65, 100)), v47 = Math.round(count(t, n47, Math.max(0.3, l47 - n47), 47, 65));
  const ax = 1380, ay = 450, r1 = 262, r2 = 222; const s72 = rp(t, p72, Math.max(0.6, per72 - p72), EIO), s45 = rp(t, p45, Math.max(0.6, l45 - p45), EIO);
  const v72 = count(t, p72, Math.max(0.6, per72 - p72), SRC.againPct), v45 = count(t, p45, Math.max(0.6, l45 - p45), SRC.allPct);
  return <Svg>
    {Array.from({ length: 100 }, (_, i) => { if (i >= nShow) return null; const x = gx + (i % 10 - 4.5) * st, y = gy + (Math.floor(i / 10) - 4.5) * st; const k = RK[i];
      const active = k < 65, again = k < 47; const stopped = !active && e65 > 0.5;
      const fill = again && e47 > 0.5 ? POS : active && e65 > 0.5 ? "#fff" : e65 > 0.5 ? "none" : GOLD;
      return <circle key={i} cx={x} cy={y} r={stopped ? 9 : 11 + (again && e47 > 0.5 ? 1.5 * Math.sin(t * 3 + i) : 0)} fill={fill} stroke={stopped ? W(0.35) : "none"} strokeWidth={1.4} strokeDasharray={stopped ? "3 4" : undefined} opacity={stopped ? 0.8 : 0.92} />; })}
    <rect x={gx - 5 * st - 6} y={gy - 5 * st - 6} width={10 * st + 12} height={10 * st + 12} rx={18} fill="none" stroke={W(0.18)} strokeWidth={1.2} />
    <g opacity={rp(t, y2425 - 0.3, 0.4)}><Pill x={gx} y={gy - 5 * st - 50} s="top 100 · 2024–25" bg={GOLD} size={32} /></g>
    {/* phase A: the counts */}
    <g opacity={1 - B}>
      <Big x={ax} y={ay - 90} s={`${t < n65 ? nShow : t < n47 ? v65 : v47}`} size={150} c={t >= n47 ? POS : t >= n65 ? "#fff" : GOLD} />
      <Lb x={ax} y={ay - 20} s={t >= n47 ? "made money again" : t >= n65 ? "still trading" : "top wallets"} size={36} c={W(0.85)} />
      <g opacity={rp(t, n65 + 0.3, 0.4)}><Lb x={ax} y={ay + 110} s={t >= n47 ? "of 65 still trading" : "of 100"} size={30} c={W(0.55)} /></g>
    </g>
    {B > 0 && <g opacity={B}>
      <circle cx={ax} cy={ay} r={r1} fill="none" stroke={W(0.22)} strokeDasharray="3 7" />
      <circle cx={ax} cy={ay} r={r2} fill="none" stroke={W(0.22)} strokeDasharray="3 7" />
      <TickRing x={ax} y={ay} r={r1 + 24} t={t} n={100} major={10} c={W(0.35)} spin={0} />
      {s72 > 0 && <Glow d={arc(ax, ay, r1, 0, (SRC.againPct / 100) * s72)} c={POS} sw={3.4} />}
      {s45 > 0 && <Glow d={arc(ax, ay, r2, 0, (SRC.allPct / 100) * s45)} c="#fff" sw={2.6} />}
      <Big x={ax} y={ay + 10} s={`${Math.round(v72)}%`} size={124} c={POS} />
      <Lb x={ax} y={ay + 56} s="top 100" size={30} c={POS} />
      <g opacity={rp(t, p45, 0.3)}><Big x={ax} y={ay + 130} s={`${Math.round(v45)}%`} size={64} c="#fff" /><Lb x={ax + 0} y={ay + 168} s="all comparable" size={28} c={W(0.75)} /></g>
    </g>}
    <Fly s="47/65" x1={gx} y1={gy + 20} x2={ax} y2={ay - 120} t={t} at={p72 - 0.05} d={0.6} s1={60} s2={44} c={POS} />
    {t >= p72 + 0.65 && <Lb x={ax} y={ay - 120} s="47/65" size={44} c={W(0.6)} />}
    <Link x1={gx + 5 * st + 20} y1={gy} x2={ax - r1 - 40} y2={ay} t={t} at={n47 + 0.4} c={POS} />
    <Hit x={ax} y={ay - r1} t={t} at={p72} c={POS} R={260} n={3} />
  </Svg>;
};

// ── real / lasts · hedge funds (−0.07) ≠ Polymarket (72% vs 45%): "skill: real", then a mint arc bridges the 2026 wall ("lasts").
// b = [polymarket, unlike, real, lasts]
export const Real04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [pm, un, real, la] = b; const ly = 330; const br = rp(t, la, 0.9, EIO);
  return <Svg>
    <g opacity={rp(t, un - 0.3, 0.4) * 0.75}>
      <TickRing x={460} y={ly} r={140} t={t} n={60} major={5} c={W(0.35)} spin={3} />
      <Big x={460} y={ly + 22} s={CORR} size={64} c={NEG} />
      <Pill x={460} y={ly + 200} s="hedge funds" size={30} />
    </g>
    <g opacity={rp(t, un, 0.4)}><line x1={910} x2={1010} y1={ly - 18} y2={ly - 18} stroke={W(0.75)} strokeWidth={4} /><line x1={910} x2={1010} y1={ly + 18} y2={ly + 18} stroke={W(0.75)} strokeWidth={4} />{dr(`M995,${ly - 60} L925,${ly + 60}`, rp(t, un + 0.2, 0.3), NEG, 5)}</g>
    <g opacity={rp(t, pm - 0.4, 0.4)}>
      <circle cx={1460} cy={ly} r={140} fill="none" stroke={W(0.2)} strokeDasharray="3 7" />
      <Glow d={arc(1460, ly, 140, 0, SRC.againPct / 100)} c={POS} sw={3} />
      <Glow d={arc(1460, ly, 104, 0, SRC.allPct / 100)} c="#fff" sw={2} o={0.7} />
      <Big x={1460} y={ly + 22} s={`${SRC.againPct}%`} size={64} c={POS} />
      <Pill x={1460} y={ly + 200} s="Polymarket" size={30} />
    </g>
    <g opacity={rp(t, real, 0.4)}><Pill x={960} y={560} s="skill: real" bg={POS} size={44} /></g>
    {/* the wall + the persistent arc */}
    <g opacity={rp(t, la - 0.5, 0.4)}>
      <line x1={960} x2={960} y1={640} y2={840} stroke={C.peach} strokeWidth={3} />
      <Lb x={720} y={840} s="< 2026" size={30} c={W(0.7)} /><Lb x={1200} y={840} s="2026" size={30} c={W(0.7)} />
      <line x1={500} x2={1420} y1={800} y2={800} stroke={W(0.35)} strokeWidth={1.4} />
    </g>
    {br > 0 && <><Glow d={`M520,800 Q960,580 1400,800`} c={POS} sw={3} e={br} /><circle cx={lerp(520, 1400, br)} cy={800 - Math.sin(br * Math.PI) * 110} r={8} fill={POS} /></>}
    <g opacity={rp(t, la + 0.4, 0.4)}><Pill x={1600} y={730} s="lasts" bg={POS} size={36} /></g>
    <Link x1={1460} y1={ly + 230} x2={1110} y2={560} t={t} at={real - 0.2} c={POS} />
  </Svg>;
};

// ── rare / twice · a mint check ring among the channel's dashed rings ("rare"), a second ring on "twice" ("×2").  b = [never, twice, twiceWord]
export const Twice04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [nv, tw, tww] = b; const cx = 900, cy = 430; const e2 = rp(t, tw, 0.5, EZ);
  return <Svg>
    {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 + t * 0.05; return <circle key={i} cx={cx + Math.cos(a) * 380} cy={cy + Math.sin(a) * 300} r={22} fill="none" stroke={W(0.3)} strokeDasharray="3 5" strokeWidth={1.4} />; })}
    <ellipse cx={cx} cy={cy} rx={380} ry={300} fill="none" stroke={W(0.12)} strokeDasharray="2 8" />
    <TickRing x={cx} y={cy} r={170} t={t} n={60} major={5} c={POS} spin={4} e={rp(t, 0, 0.8)} />
    <circle cx={cx} cy={cy} r={150} fill="none" stroke={POS} strokeWidth={2.6} />
    <Check x={cx} y={cy} r={150} e={rp(t, 0.3, 0.6)} />
    <g opacity={rp(t, nv, 0.4)}><Pill x={cx} y={cy + 240} s="rare" size={40} bg={GOLD} /></g>
    {e2 > 0 && <g opacity={e2}>
      <circle cx={cx + 220 * e2} cy={cy} r={150} fill="none" stroke={POS} strokeOpacity={0.6} strokeWidth={2} />
      <Check x={cx + 220 * e2} y={cy} r={150} e={rp(t, tw + 0.2, 0.5)} c={W(0.8)} />
    </g>}
    <g opacity={rp(t, tww - 0.2, 0.4)}><Big x={1480} y={cy + 40} s="×2" size={130} c={POS} /><Lb x={1480} y={cy + 100} s="checked" size={32} c={W(0.8)} /></g>
    <Hit x={cx + 220} y={cy} t={t} at={tw} c={POS} R={240} n={2} />
  </Svg>;
};

// ── plan / find / copy / ret · three stations on a dashed path: sonar (find) → Link to a mint copy dot (copy) → horizon + rising half-sun (retire).
// b = [writes, find, copy, ret]
export const Plan04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [wr, fd, cp, rt] = b; const xs = [420, 960, 1500], y = 430; const pe = rp(t, wr - 0.4, 1, EIO);
  const sun = rp(t, rt, 0.8, EZ);
  return <Svg>
    {dr(`M${xs[0]},${y} L${xs[2]},${y}`, pe, W(0.35), 1.4, { strokeDasharray: "3 9" })}
    {xs.map((x, k) => <circle key={k} cx={x} cy={y} r={120} fill="none" stroke={W(0.25)} strokeDasharray="2 6" opacity={pe} />)}
    {/* find */}
    <g opacity={rp(t, fd, 0.4)}>
      {[0, 1, 2].map((k) => { const ph = ((t - fd) * 0.6 + k / 3) % 1; return <circle key={k} cx={xs[0]} cy={y} r={20 + ph * 140} fill="none" stroke={TEAL} strokeOpacity={0.5 * (1 - ph)} strokeWidth={1.6} />; })}
      <line x1={xs[0]} y1={y} x2={xs[0] + Math.cos(t * 2) * 120} y2={y + Math.sin(t * 2) * 120} stroke={TEAL} strokeWidth={2} />
      <circle cx={xs[0] + 50} cy={y - 40} r={11} fill={GOLD} />
      <Pill x={xs[0]} y={y + 190} s="find" size={38} bg={TEAL} />
    </g>
    {/* copy */}
    <g opacity={rp(t, cp, 0.4)}>
      <circle cx={xs[1] - 50} cy={y} r={11} fill={GOLD} />
      <circle cx={xs[1] + 50} cy={y} r={11} fill="none" stroke={POS} strokeWidth={3} />
      <circle cx={xs[1] + 50} cy={y} r={4} fill={POS} />
      <Pill x={xs[1]} y={y + 190} s="copy" size={38} bg={POS} />
    </g>
    <Link x1={xs[0] + 50} y1={y - 40} x2={xs[1] - 50} y2={y} t={t} at={cp - 0.3} c={GOLD} bend={-0.2} />
    <Link x1={xs[1] - 38} y1={y} x2={xs[1] + 38} y2={y} t={t} at={cp + 0.1} c={POS} bend={-0.6} />
    {/* retire */}
    <g opacity={rp(t, rt, 0.4)}>
      <line x1={xs[2] - 130} x2={xs[2] + 130} y1={y + 40} y2={y + 40} stroke={GOLD} strokeWidth={2.4} />
      <path d={`M${xs[2] - 70},${y + 40} A70,70 0 0 1 ${xs[2] + 70},${y + 40}`} fill="none" stroke={GOLD} strokeWidth={2.4} transform={`translate(0,${(1 - sun) * 60})`} opacity={sun} />
      {Array.from({ length: 7 }, (_, k) => { const a = Math.PI + (k / 6) * Math.PI; return <line key={k} x1={xs[2] + Math.cos(a) * 90} y1={y + 40 + Math.sin(a) * 90} x2={xs[2] + Math.cos(a) * 112} y2={y + 40 + Math.sin(a) * 112} stroke={GOLD} strokeOpacity={0.7 * sun} strokeWidth={2} />; })}
      <Pill x={xs[2]} y={y + 190} s="retire" size={38} bg={GOLD} />
    </g>
    <Link x1={xs[1] + 60} y1={y} x2={xs[2] - 90} y2={y + 30} t={t} at={rt - 0.3} c={POS} bend={-0.2} />
    <g opacity={pe}><Lb x={960} y={200} s="the plan" size={36} c={W(0.75)} /></g>
  </Svg>;
};

// ── sheet / right · a thin spreadsheet glyph fills row by row (no values), the plan dims above; "?" on "Right?".  b = [spreadsheet, right]
export const Sheet04: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sp, rg] = b; const gx = 760, gy = 470, cw = 130, rh = 56, nc = 6, nr = 8; const x0 = gx - (nc * cw) / 2, y0 = gy - (nr * rh) / 2;
  return <Svg>
    <g opacity={rp(t, sp - 0.3, 0.5)}>
      {Array.from({ length: nr + 1 }, (_, i) => <line key={`h${i}`} x1={x0} x2={x0 + nc * cw} y1={y0 + i * rh} y2={y0 + i * rh} stroke={W(i === 1 ? 0.6 : 0.3)} strokeWidth={i === 1 ? 2 : 1.2} />)}
      {Array.from({ length: nc + 1 }, (_, i) => <line key={`v${i}`} x1={x0 + i * cw} x2={x0 + i * cw} y1={y0} y2={y0 + nr * rh} stroke={W(0.3)} strokeWidth={1.2} />)}
      {["find", "copy", "retire"].map((s, k) => <Lb key={s} x={x0 + cw * (k * 2 + 1)} y={y0 + rh * 0.68} s={s} size={30} c={[TEAL, POS, GOLD][k]} />)}
      {Array.from({ length: (nr - 1) * nc }, (_, i) => { const f = rp(t, sp + 0.2 + i * 0.045, 0.25); const r = Math.floor(i / nc) + 1, c = i % nc;
        return <line key={i} x1={x0 + c * cw + 18} x2={x0 + c * cw + 18 + (cw - 50) * f * (0.5 + 0.5 * ((i * 7) % 5) / 4)} y1={y0 + r * rh + rh / 2} y2={y0 + r * rh + rh / 2} stroke={c % 2 ? POS : W(0.7)} strokeWidth={3} strokeLinecap="round" />; })}
      <rect x={x0 + 2 * cw + 2} y={y0 + 7 * rh + 2} width={cw - 4} height={rh - 4} fill="none" stroke={POS} strokeWidth={2.4} opacity={0.5 + 0.5 * Math.sin(t * 6)} />
    </g>
    <g opacity={rp(t, 0, 0.4) * 0.5}>{[TEAL, POS, GOLD].map((c, k) => <circle key={k} cx={x0 + cw * (k * 2 + 1)} cy={y0 - 60} r={14} fill="none" stroke={c} strokeWidth={2} />)}
      {[0, 1].map((k) => <Link key={k} x1={x0 + cw * (k * 2 + 1) + 20} y1={y0 - 60} x2={x0 + cw * (k * 2 + 3) - 20} y2={y0 - 60} t={t} at={0.2 + k * 0.2} c={W(0.6)} />)}</g>
    {t >= rg - 0.25 ? <QMark t={t} at={rg - 0.25} x={1500} y={440} size={260} fs={false} /> : <g opacity={0.35}><TickRing x={1500} y={440} r={160} t={t} n={60} major={5} c={W(0.5)} spin={3} /></g>}
  </Svg>;
};
