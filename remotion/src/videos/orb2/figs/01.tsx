// ORB v2 · 01_cold — the impossible question. Same strategy / rules / 8 years → $6,592,088 or $18,587 after −96 %; the difference = two cents
// (the villain: two coral 2¢ coins). "Not two percent. Two cents." Then the offer and the open loop: one version refuses to die → "?".
// Exports the recurring motif <Impossible> (both numbers, the pulsing "?", the two coins) for the act ends.
import React from "react";
import { Svg, L, Hero, P, poly, W15, W30, W55, rp, lerp, c01, Tag, EIO, POS, NEG, C, display } from "../../gpt2/figs/A01";
import { rng, TEAL } from "../../gpt2/hooks";
import { Glow, BACK, Coin, noise, usd, LX0, LX1, mkLY, LogAx, pathPts, SURV } from "../../orb/figs/01";
import { SRC, FLIPS, LADDER_PATHS } from "../data";

export const Rings: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number; R?: number }> = ({ x, y, t, at, c = C.peach, n = 3, R = 240 }) => <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={14 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;
export const Rays: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number; r0?: number; r1?: number }> = ({ x, y, t, at, c = C.peach, n = 16, r0 = 40, r1 = 220 }) => { const e = c01((t - at) / 0.6); if (e <= 0 || e >= 1) return null;
  return <g>{Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; const [x0, y0] = P(x, y, r0 + r1 * 0.55 * e, a), [x1, y1] = P(x, y, r0 + 30 + r1 * e, a); return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={1 - e} />; })}</g>; };
const P0 = LADDER_PATHS[0].path;
/** ILLUSTRATIVE 2¢ fate: $25,000 → peak (= $18,587 / (1 − 0.96), implied by the −96 % drawdown) → $18,587. Only the end value is labeled. */
export const CRASH = (() => { const r = rng(2026); const n = 200; const a = Math.log(SRC.start), pk = Math.log(SRC.ladder[4][1] / (1 + SRC.dd2c / 100)), z = Math.log(SRC.ladder[4][1]); let w = 0;
  const o = Array.from({ length: n + 1 }, (_, i) => { const u = i / n; w = w * 0.88 + (r() - 0.5) * 0.1; const s = u < 0.62 ? a + (pk - a) * Math.sin((u / 0.62) * Math.PI / 2) : pk + (z - pk) * Math.pow((u - 0.62) / 0.38, 1.25); return Math.exp(s + w * Math.sin(Math.PI * u) * 0.6); });
  o[0] = SRC.start; o[n] = SRC.ladder[4][1]; return o; })();
const P2c = CRASH;
const spark = (vals: number[], x0: number, x1: number, y0: number, y1: number, upto = 1) => { const lo = Math.log(Math.min(...vals)), hi = Math.log(Math.max(...vals)); const n = vals.length - 1; const k = Math.max(1, Math.floor(c01(upto) * n));
  return vals.slice(0, k + 1).map((v, i) => [lerp(x0, x1, i / n), lerp(y0, y1, (Math.log(v) - lo) / (hi - lo))] as const); };

// ── THE MOTIF · the impossible question: $6,592,088 ? $18,587, with the two 2¢ coins at the foot of the "?". Lands within ~0.45 s.
export const Impossible: React.FC<{ t: number; coinAt?: number }> = ({ t, coinAt = 0.12 }) => {
  const e = rp(t, 0, 0.45, BACK); const pulse = 1 + 0.06 * Math.sin(t * 6.5); const sl = rp(t, 0.05, 0.6, EIO); const nl = rp(t, 0.15, 0.4);
  const qx = 960, qy = 470; const beat = (t * 1.15) % 1;
  return <Svg>
    <defs><Glow id="im-g" s={10} /></defs>
    {/* the two fates, as sparklines over their exact end values */}
    <path d={poly(spark(P0, 190, 690, 330, 170, sl))} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" filter="url(#im-g)" />
    <path d={poly(spark(P2c, 1230, 1730, 330, 170, sl))} fill="none" stroke={NEG} strokeWidth={5} strokeLinejoin="round" filter="url(#im-g)" />
    <g opacity={nl}><Hero x={440} y={500} s={usd(SRC.tight0)} size={100} a="middle" c={POS} /><Hero x={1480} y={500} s={usd(SRC.ladder[4][1])} size={100} a="middle" c={NEG} /></g>
    <line x1={720} x2={810} y1={470} y2={470} stroke={W55} strokeWidth={2} strokeDasharray="5 7" opacity={nl} /><line x1={1110} x2={1220} y1={470} y2={470} stroke={W55} strokeWidth={2} strokeDasharray="5 7" opacity={nl} />
    {/* the pulsing "?" */}
    <circle cx={qx} cy={qy} r={150 + 230 * beat} fill="none" stroke={C.peach} strokeWidth={3} opacity={(1 - beat) * 0.5 * c01(e)} />
    <g filter="url(#im-g)"><g transform={`translate(${qx},${qy}) scale(${Math.max(0.01, e) * pulse})`}>
      <text x={0} y={175} textAnchor="middle" fill={C.peach} fillOpacity={0.16} stroke={C.peach} strokeWidth={6} fontFamily={display} fontWeight={300} fontSize={520}>?</text>
    </g></g>
    <Rings x={qx} y={qy} t={t} at={0.05} R={460} />
    {/* the villain: two 2¢ coins drop in and settle at the foot of the "?" */}
    {[0, 1].map((k) => { const at = coinAt + k * 0.1; const f = c01((t - at + 0.32) / 0.32); const y = lerp(-120, 780, f * f) + (f >= 1 ? -18 * Math.exp(-(t - at) * 9) * Math.abs(Math.sin((t - at) * 22)) : 0);
      return <g key={k}><Coin x={900 + k * 120} y={y} r={44} t={t + k} s="2¢" size={36} col={NEG} flip={f >= 1 ? 0 : t * 11} glow={0.4} /><Rings x={900 + k * 120} y={780} t={t} at={at} c={NEG} n={2} R={160} /></g>; })}
  </Svg>;
};

// ── q1 · "Same strategy. Same rules. Same eight years.": two identical ORB twins slam together (k=0), draw the same rules in sync (k=1),
// run the same 2018 → 2026 timeline in lockstep (k=2).
const Twin: React.FC<{ x: number; y: number; s: number; t: number; ray: number }> = ({ x, y, s, t, ray }) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <line x1={-220} x2={300} y1={-150} y2={-150} stroke={W55} strokeWidth={2} strokeDasharray="6 8" />
  <rect x={-150} y={-160} width={120} height={230} rx={6} fill="none" stroke={C.peach} strokeWidth={2.5} strokeDasharray="7 6" />
  <line x1={-90} x2={-90} y1={-190} y2={100} stroke={POS} strokeWidth={5} />
  <rect x={-125} y={-140} width={70} height={190} rx={8} fill={POS} fillOpacity={0.9} />
  <path d={`M-30,-150 L${-30 + 250 * ray},${-150 - 170 * ray}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" />
  {ray > 0.95 && <path d="M220,-320 l-44,4 M220,-320 l-14,42" stroke="#fff" strokeWidth={8} strokeLinecap="round" />}
  <circle cx={-90} cy={-150} r={6 + 4 * Math.sin(t * 8)} fill="#fff" />
</g>;
export const Same: React.FC<{ t: number; k: 0 | 1 | 2 }> = ({ t, k }) => {
  if (k === 2) {
    const X = (u: number) => lerp(260, 1660, u); const ys = [330, 720]; const lit = rp(t, 0.05, 1.0, EIO) * 8; const big = rp(t, 0.2, 0.45, BACK); const run = rp(t, 0.05, 1.2, EIO);
    return <Svg>
      <defs><Glow id="sm2-g" s={8} /></defs>
      {Array.from({ length: 9 }, (_, j) => <line key={j} x1={X(j / 8)} x2={X(j / 8)} y1={ys[0]} y2={ys[1]} stroke={j <= lit ? C.peach : "#fff"} strokeOpacity={j <= lit ? 0.35 : 0.08} strokeWidth={1.5} strokeDasharray="3 9" />)}
      {ys.map((y, i) => <g key={i}>
        <line x1={X(0)} x2={X(1)} y1={y} y2={y} stroke={W30} strokeWidth={2} />
        {Array.from({ length: 8 }, (_, j) => { const on = c01(lit - j); return <rect key={j} x={X(j / 8) + 6} y={y - 14} width={(X(1) - X(0)) / 8 - 12} height={28} rx={14} fill={C.peach} fillOpacity={0.15 + 0.7 * on} stroke={C.peach} strokeOpacity={0.6} />; })}
        {Array.from({ length: 9 }, (_, j) => <line key={`t${j}`} x1={X(j / 8)} x2={X(j / 8)} y1={y - 30} y2={y + 30} stroke="#fff" strokeWidth={3} opacity={0.8} />)}
        <circle cx={X(run)} cy={y} r={16} fill="#fff" filter="url(#sm2-g)" />
        <L x={X(0)} y={y + 74} s="2018" size={30} c="#fff" /><L x={X(1)} y={y + 74} s="2026" size={30} c="#fff" />
      </g>)}
      <g transform={`translate(960,${605}) scale(${big})`}><Hero x={0} y={0} s="8" size={300} a="middle" c={C.peach} /></g>
      <Rings x={960} y={525} t={t} at={0.25} R={380} />
    </Svg>;
  }
  const slam = rp(t, 0, 0.42, BACK); const eq = rp(t, 0.32, 0.35, BACK); const s = k === 0 ? 1 : 1.12;
  const xl = k === 0 ? lerp(-500, 520, slam) : 470, xr = k === 0 ? lerp(2420, 1340, slam) : 1390; const y = k === 0 ? 560 : 600;
  const ray = k === 0 ? rp(t, 0.45, 0.45, EIO) : 1; const rl = (j: number) => rp(t, 0.08 + j * 0.2, 0.3, EIO);
  const rules = (x: number) => <g transform={`translate(${x},${y}) scale(${s})`}>
    <line x1={-220} x2={lerp(-220, 300, rl(0))} y1={-400} y2={-400} stroke={POS} strokeWidth={4} strokeDasharray="12 8" /><g opacity={rl(0)}><Tag x={230} y={-435} s="10R" bg={POS} size={26} /></g>
    <g opacity={rl(1)}><circle cx={-30} cy={-150} r={14} fill="#fff" /><Tag x={-30} y={-215} s="9:35" size={26} /></g>
    <line x1={-220} x2={lerp(-220, 300, rl(2))} y1={50} y2={50} stroke={NEG} strokeWidth={4} strokeDasharray="12 8" /><g opacity={rl(2)}><Tag x={230} y={92} s="stop" bg={NEG} size={26} /></g>
  </g>;
  return <Svg>
    <defs><Glow id="sm-g" s={8} /></defs>
    <Twin x={xl} y={y} s={s} t={t} ray={ray} /><Twin x={xr} y={y} s={s} t={t} ray={ray} />
    {k === 1 && <>{rules(xl)}{rules(xr)}{[0, 1, 2].map((j) => <Rings key={j} x={960} y={y - 150} t={t} at={0.08 + j * 0.2} n={1} R={200} />)}</>}
    <g filter="url(#sm-g)"><g transform={`translate(960,${y - 150}) scale(${eq})`}>
      {(k === 1 ? [-30, 0, 30] : [-22, 22]).map((dy) => <rect key={dy} x={-70} y={dy - 8} width={140} height={16} rx={8} fill={C.peach} />)}
    </g></g>
    {k === 0 && <><Rings x={960} y={y - 150} t={t} at={0.36} R={520} n={4} /><Rays x={960} y={y - 150} t={t} at={0.36} n={20} /></>}
  </Svg>;
};

// ── q3 · "Or into eighteen thousand, after a … crash": the same start; the 0¢ fate stays up, the 2¢ fate dives to $18,587.
export const Fork: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const LY = mkLY(4, 7); const dr = rp(t, 0.0, 0.75, EIO); const n = P2c.length - 1; const pts = pathPts(P2c, LY, dr); const tip = pts[pts.length - 1];
  void b; const shake = 10 * Math.exp(-Math.max(0, t - 0.75) * 6) * (t > 0.75 ? 1 : 0);
  return <Svg>
    <defs><Glow id="fk-g" s={9} /></defs>
    <LogAx o={1} />
    <path d={poly(pathPts(P0, LY))} fill="none" stroke={POS} strokeWidth={4} strokeOpacity={0.55} />
    <circle cx={LX1} cy={LY(SRC.tight0)} r={9} fill={POS} /><L x={LX1 - 20} y={LY(SRC.tight0) - 26} s={usd(SRC.tight0)} a="end" size={30} c={POS} />
    <g transform={`translate(${shake * noise(t, 3)},${shake * noise(t, 5)})`}>
      <path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={6} strokeLinejoin="round" filter="url(#fk-g)" />
      <circle cx={tip[0]} cy={tip[1]} r={12} fill="#fff" />
    </g>
    <circle cx={LX0} cy={LY(SRC.start)} r={10} fill={C.peach} /><L x={LX0 + 20} y={LY(SRC.start) + 44} s="$25,000" a="start" size={28} c={C.peach} />
    <Rings x={tip[0]} y={tip[1]} t={t} at={0.75} c={NEG} R={320} n={4} /><Rays x={tip[0]} y={tip[1]} t={t} at={0.75} c={NEG} />
    {dr >= 1 && <g transform={`translate(${LX0 + 40},330) scale(${0.7 + 0.3 * rp(t, 0.75, 0.35, BACK)})`}><Hero x={0} y={0} s={usd(SRC.ladder[4][1])} size={150} a="start" c={NEG} /></g>}
  </Svg>;
};

// ── "ninety-six percent": a disc eaten 96 %, counter to −96 % (no slippage label yet — the 2¢ reveal comes on q4).
export const Minus96: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const cx = 640, cy = 470, R = 310; const e = rp(t, 0.02, Math.max(0.5, b), EIO); const f = (-SRC.dd2c / 100) * e; const a0 = -Math.PI / 2, a1 = a0 + f * Math.PI * 2;
  const [x1, y1] = P(cx, cy, R, a1); const land = rp(t, b, 0.4, BACK);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill={POS} fillOpacity={0.25} stroke={POS} strokeWidth={3} />
    {f > 0.001 && <path d={`M${cx},${cy} L${cx},${cy - R} A${R} ${R} 0 ${f > 0.5 ? 1 : 0} 1 ${x1},${y1} Z`} fill={NEG} fillOpacity={0.75} stroke={NEG} strokeWidth={3} />}
    {Array.from({ length: 100 }, (_, k) => { const [ax, ay] = P(cx, cy, R + 14, a0 + (k / 100) * Math.PI * 2), [bx, by] = P(cx, cy, R + (k % 10 ? 26 : 44), a0 + (k / 100) * Math.PI * 2); return <line key={k} x1={ax} y1={ay} x2={bx} y2={by} stroke={k < f * 100 ? NEG : W30} strokeWidth={k % 10 ? 1.5 : 3} />; })}
    <line x1={cx} y1={cy} x2={x1} y2={y1} stroke="#fff" strokeWidth={4} /><circle cx={cx} cy={cy} r={10} fill="#fff" />
    <g transform={`translate(1460,${cy + 70}) scale(${0.8 + 0.2 * land})`}><Hero x={0} y={0} s={`−${Math.round(96 * e)}%`} size={240} a="middle" c={NEG} /></g>
    <g opacity={rp(t, b)}><Tag x={1460} y={cy + 170} s="drawdown" bg={NEG} size={30} /></g>
    <Rings x={1460} y={cy} t={t} at={b} c={NEG} R={360} />
  </Svg>;
};

// ── "two cents": two huge 2¢ coins slam down on "two" and "cents"; the floor cracks under each.
export const TwoCoins: React.FC<{ t: number; b2: number }> = ({ t, b2 }) => {
  const xs = [660, 1260], y = 470, ats = [0.06, b2];
  return <Svg>
    <defs><Glow id="tc2-g" s={12} /></defs>
    <line x1={160} x2={1760} y1={y + 230} y2={y + 230} stroke={W30} strokeWidth={2} />
    {xs.map((x, k) => { const f = c01((t - ats[k] + 0.28) / 0.28); const yy = lerp(-260, y, f * f); const landed = t >= ats[k]; const sq = landed ? 1 - 0.12 * Math.exp(-(t - ats[k]) * 10) : 1;
      const crack = rp(t, ats[k], 0.35, EIO); const q = rng(70 + k);
      return <g key={k}>
        {landed && Array.from({ length: 9 }, (_, j) => { const a = Math.PI * (0.05 + j * 0.1) + (q() - 0.5) * 0.1; const L1 = 80 + q() * 160; const [x1, y1] = P(x, y + 230, L1 * crack, a); const [xm, ym] = P(x, y + 230, L1 * crack * 0.5, a + (q() - 0.5) * 0.4);
          return <path key={j} d={`M${x},${y + 230} L${xm},${ym} L${x1},${y1}`} fill="none" stroke={NEG} strokeWidth={3} opacity={0.8} />; })}
        <g transform={`translate(${x},${yy}) scale(1,${sq}) translate(${-x},${-yy})`}><Coin x={x} y={yy} r={200} t={t + k} s="2¢" size={170} col={NEG} flip={landed ? 0 : t * 12} glow={landed ? 0.8 : 0.2} /></g>
        <Rings x={x} y={y} t={t} at={ats[k]} c={NEG} R={420} n={3} /><Rays x={x} y={y} t={t} at={ats[k]} c={NEG} n={18} r0={210} r1={200} />
      </g>; })}
    <g opacity={rp(t, b2 + 0.1)}><L x={960} y={y + 20} s="+" size={90} c="#fff" /></g>
  </Svg>;
};

// ── q5 · "Not two percent. Two cents.": 100 cells = the account; 2 cells (2 %) glow and get struck out; then they collapse to two specks — the lens finds 2¢.
export const PctCents: React.FC<{ t: number; bPct: number; bX: number; bTwo: number; bCents: number }> = ({ t, bPct, bX, bTwo, bCents }) => {
  const gx = 300, gy = 180, cs = 64; const lit = rp(t, 0.05, 0.3, BACK); const glow = rp(t, bPct, 0.3); const strike = rp(t, bX, 0.3, EIO); const shr = rp(t, bTwo, 0.45, EIO); const lens = rp(t, bCents, 0.45, BACK);
  const cell = (k: number) => [gx + (k % 10) * cs, gy + Math.floor(k / 10) * cs] as const; const two = [98, 99];
  const sz = lerp(cs - 8, 7, shr); const lx = 1440, ly = 470, LR = 250;
  return <Svg>
    <defs><Glow id="pc-g" s={9} /><clipPath id="pc-lens"><circle cx={lx} cy={ly} r={LR} /></clipPath></defs>
    {Array.from({ length: 100 }, (_, k) => { if (two.includes(k)) return null; const [x, y] = cell(k); const e = rp(t, 0.0 + ((k % 10) + Math.floor(k / 10)) * 0.012, 0.25);
      return <rect key={k} x={x + 4} y={y + 4} width={cs - 8} height={cs - 8} rx={8} fill="rgba(255,255,255,0.05)" stroke="#fff" strokeOpacity={0.3 * e * (1 - 0.6 * shr)} strokeWidth={1.4} />; })}
    {two.map((k, j) => { const [x, y] = cell(k); const cx = x + cs / 2, cy = y + cs / 2;
      return <g key={k}><rect x={cx - sz / 2} y={cy - sz / 2} width={sz} height={sz} rx={Math.min(8, sz / 2)} fill={NEG} fillOpacity={0.35 + 0.55 * glow} stroke={NEG} strokeWidth={3} opacity={lit} filter={glow > 0 ? "url(#pc-g)" : undefined} />
        <Rings x={cx} y={cy} t={t} at={bTwo + 0.3 + j * 0.05} c={NEG} n={2} R={90} /></g>; })}
    {/* "2%" hero — struck out on "percent" */}
    <g opacity={(1 - shr * 0.75) * rp(t, 0.05, 0.3)} transform={`translate(${lerp(1440, 1560, shr)},${lerp(560, 150, shr)}) scale(${lerp(1, 0.45, shr)})`}>
      <Hero x={0} y={0} s="2%" size={300} a="middle" c={NEG} />
      <line x1={-230} y1={-40} x2={lerp(-230, 230, strike)} y2={lerp(-40, -160, strike)} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={strike > 0 ? 1 : 0} />
    </g>
    {/* the lens: two specks magnified into the two villain coins */}
    {lens > 0 && <g opacity={c01(lens)}>
      <line x1={cell(98)[0] + cs} y1={cell(98)[1] + cs / 2} x2={lx - LR * 0.95} y2={ly + LR * 0.3} stroke={W55} strokeWidth={2} strokeDasharray="5 6" />
      <circle cx={cell(98)[0] + cs} cy={cell(98)[1] + cs / 2} r={30} fill="none" stroke="#fff" strokeWidth={3} />
      <circle cx={lx} cy={ly} r={LR * lens} fill="rgba(4,9,13,0.8)" stroke="#fff" strokeWidth={5} />
      <g clipPath="url(#pc-lens)">{[0, 1].map((j) => <Coin key={j} x={lx - 95 + j * 190} y={ly} r={82} t={t + j} s="2¢" size={68} col={NEG} glow={0.6} />)}</g>
      <line x1={lx + LR * 0.7} y1={ly + LR * 0.7} x2={lx + LR * 1.05} y2={ly + LR * 1.05} stroke="#fff" strokeWidth={14} strokeLinecap="round" />
    </g>}
    <Rings x={lx} y={ly} t={t} at={bCents} c={NEG} R={330} />
  </Svg>;
};

// ── o2 · "the coin-flip test that exposes fake edges": 200 coin flips pile up; the real line rises past them — its value stays hidden (attack 2).
export const FlipsQ: React.FC<{ t: number; bReal: number }> = ({ t, bReal }) => {
  const xMin = -0.06, xMax = 0.2; const X = (v: number) => lerp(260, 1660, (v - xMin) / (xMax - xMin)); const bw = 0.01; const cnt: Record<number, number> = {};
  const pos = FLIPS.map((v) => { const b = Math.floor(v / bw); cnt[b] = (cnt[b] ?? 0) + 1; return [X((b + 0.5) * bw), 800 - (cnt[b] - 1) * 17] as const; });
  const real = rp(t, bReal, 0.4, BACK); const xr = X(SRC.realR);
  return <Svg>
    <line x1={240} x2={1680} y1={815} y2={815} stroke={W55} strokeWidth={2} />
    <L x={X(0)} y={860} s="0 R" size={26} />
    {pos.map(([x, y], i) => { const d = 0.02 + (i / 200) * 0.55; const e = c01((t - d) / 0.22); if (e <= 0) return null; return <circle key={i} cx={x} cy={lerp(120, y, e * e)} r={7} fill={C.peach} opacity={0.85} />; })}
    <g opacity={rp(t, 0.1)}><Tag x={420} y={180} s={`${SRC.flips} coin flips`} size={28} /></g>
    {real > 0 && <g><line x1={xr} x2={xr} y1={lerp(815, 260, c01(real))} y2={815} stroke="#fff" strokeWidth={6} strokeDasharray="14 8" /><Rings x={xr} y={500} t={t} at={bReal} c="#fff" R={220} />
      <g transform={`translate(${xr},200) scale(${real})`}><Hero x={0} y={30} s="?" size={140} a="middle" c={C.peach} /></g>
      <g opacity={c01(real)}><Tag x={xr} y={860} s="real" size={28} /></g></g>}
  </Svg>;
};

// ── o4/option · plug-and-play: the plug clicks into its socket at `click`; the rule runs by itself; </> and the keyboard get struck out on "code".
export const PlugNow: React.FC<{ t: number; click: number; bCode: number }> = ({ t, click, bCode }) => {
  const s = rp(t, 0, click, EIO); const sx = 900, cy = 430; const on = t >= click; const code = rp(t, bCode - 0.6, 0.4, BACK); const strike = rp(t, bCode, 0.35, EIO);
  const run = c01((t - click) / 1.4); const lx0 = sx + 230, lx1 = 1760; const ln = Array.from({ length: 80 }, (_, i) => { const u = i / 79; return [lerp(lx0, lx1, u), cy - 40 * u - 26 * Math.sin(u * 14) * (1 - u * 0.5)] as const; }).filter((_, i) => i / 79 <= run);
  return <Svg>
    <defs><Glow id="pn-g" s={8} /></defs>
    <rect x={sx} y={cy - 150} width={210} height={300} rx={40} fill="rgba(4,9,13,0.5)" stroke="#fff" strokeWidth={4} />
    <rect x={sx + 50} y={cy - 70} width={22} height={40} rx={6} fill="#fff" opacity={0.85} /><rect x={sx + 50} y={cy + 30} width={22} height={40} rx={6} fill="#fff" opacity={0.85} />
    <circle cx={sx + 160} cy={cy - 110} r={12} fill={on ? POS : W30} filter={on ? "url(#pn-g)" : undefined} />
    <g transform={`translate(${lerp(-520, 0, s)},0)`}>
      <path d={`M${sx - 250},${cy} C${sx - 450},${cy} ${sx - 520},${cy + 330} ${sx - 980},${cy + 330}`} fill="none" stroke={TEAL} strokeWidth={10} strokeLinecap="round" />
      <rect x={sx - 250} y={cy - 110} width={190} height={220} rx={36} fill={TEAL} fillOpacity={0.2} stroke={TEAL} strokeWidth={5} />
      <line x1={sx - 60} x2={sx + 60} y1={cy - 50} y2={cy - 50} stroke={TEAL} strokeWidth={18} strokeLinecap="round" /><line x1={sx - 60} x2={sx + 60} y1={cy + 50} y2={cy + 50} stroke={TEAL} strokeWidth={18} strokeLinecap="round" />
    </g>
    {on && <><Rings x={sx + 20} y={cy} t={t} at={click} c={POS} R={340} n={4} /><Rays x={sx + 20} y={cy} t={t} at={click} c={POS} n={14} r0={170} r1={160} /></>}
    {ln.length > 1 && <><path d={poly(ln)} fill="none" stroke={POS} strokeWidth={5} filter="url(#pn-g)" /><circle cx={ln[ln.length - 1][0]} cy={ln[ln.length - 1][1]} r={9} fill="#fff" /></>}
    <g opacity={c01(code) * (1 - 0.5 * strike)} transform={`translate(560,170) scale(${0.6 + 0.4 * code})`}>
      <text y={40} x={-160} textAnchor="middle" fill="#fff" fontFamily="JetBrains Mono" fontSize={110}>{"</>"}</text>
      <g transform="translate(150,0)">{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-120 + (k % 6) * 40} y={-20 + Math.floor(k / 6) * 40} width={32} height={32} rx={5} fill="none" stroke="#fff" strokeWidth={2.5} />)}</g>
      {strike > 0 && <line x1={-290} y1={30} x2={lerp(-290, 300, strike)} y2={lerp(30, -10, strike)} stroke={NEG} strokeWidth={9} strokeLinecap="round" />}
    </g>
    <g opacity={rp(t, click + 0.2)}><Tag x={sx + 105} y={cy + 210} s="plug and play" bg={TEAL} size={30} /></g>
  </Svg>;
};

// ── loop · "But first: one version refuses to die": coral versions rise and dive (×); on "one" a flat mint line STANDS UP through them;
// on "refuses" it glows; the motif "?" lands on its tip.
const FALLERS = (() => [0, 1, 2, 3, 4, 5, 6].map((k) => { const r = rng(160 + k); const n = 200; let w = 0; const pk = 0.3 + k * 0.07; return Array.from({ length: n + 1 }, (_, i) => { const u = i / n; w = w * 0.9 + (r() - 0.5) * 0.14;
  const up = u < pk ? Math.sin((u / pk) * Math.PI / 2) * (1.6 + k * 0.25) : (1.6 + k * 0.25) - Math.pow((u - pk) / (1 - pk), 1.4) * (3.4 + k * 0.3); return Math.exp(Math.log(25000) + up + w); }); }))();
export const Standing: React.FC<{ t: number; bOne: number; bRef: number }> = ({ t, bOne, bRef }) => {
  const LY = mkLY(3, 6, 180, 830); const dr = rp(t, 0.0, 0.8, EIO); const st = rp(t, bOne - 0.1, 0.6, BACK); const glow = rp(t, bRef, 0.5); const fade = rp(t, bOne, 0.6);
  const base = LY(25000); const sp = pathPts(SURV, LY).map(([x, y]) => [x, lerp(base, y, st)] as const); const tip = sp[sp.length - 1]; const q = rp(t, bRef - 0.2, 0.4, BACK);
  const pulse = 1 + 0.06 * Math.sin(t * 6.5); const beat = ((t - bRef) * 1.15) % 1; const QX = 1430, QY = 210;
  return <Svg>
    <defs><Glow id="st-g" s={10} /></defs>
    <LogAx o={0.6} lo={3} hi={6} yTop={180} yBot={830} />
    {FALLERS.map((p, k) => { const pts = pathPts(p, LY, dr); const end = pts[pts.length - 1];
      return <g key={k} opacity={1 - 0.7 * fade}><path d={poly(pts)} fill="none" stroke={NEG} strokeWidth={3} />{dr >= 1 && <path d={`M${end[0] - 11},${end[1] - 11} l22,22 M${end[0] + 11},${end[1] - 11} l-22,22`} stroke={NEG} strokeWidth={4} />}</g>; })}
    <path d={poly(sp)} fill="none" stroke={POS} strokeWidth={5 + 4 * glow} strokeLinejoin="round" filter="url(#st-g)" opacity={0.5 + 0.5 * rp(t, bOne - 0.2, 0.3)} />
    <circle cx={LX0} cy={base} r={12} fill={POS} />
    <circle cx={tip[0]} cy={tip[1]} r={12 + 4 * glow} fill="#fff" />
    <Rings x={tip[0]} y={tip[1]} t={t} at={bRef} c={POS} R={300} n={4} />
    {q > 0 && <g>
      {t > bRef && <circle cx={QX} cy={QY} r={110 + 160 * beat} fill="none" stroke={C.peach} strokeWidth={3} opacity={(1 - beat) * 0.5} />}
      <g filter="url(#st-g)"><g transform={`translate(${QX},${QY}) scale(${q * pulse})`}><text x={0} y={125} textAnchor="middle" fill={C.peach} fillOpacity={0.16} stroke={C.peach} strokeWidth={5} fontFamily={display} fontWeight={300} fontSize={360}>?</text></g></g>
      {[0, 1].map((k) => <Coin key={k} x={QX - 250 + k * 86} y={QY + 90} r={34 * c01(q)} t={t + k} s="2¢" size={28} col={NEG} glow={0.4} />)}
    </g>}
  </Svg>;
};

export { usd, LX0, LX1, W15 };
