// claude1 · 05_vault — native 1920×1080 figures. Numbers: SRC only (0.64, 0.35, −0.12, 730 days). Curves = ILLUSTRATIVE shapes.
// VaultOpen (the unlock) · Guess (higher or lower?) · SharpeDial (0.64 hit, 0.35) · Double (almost 2×, as geometry) · Pendulum (B&H swings, Claude calm steps)
// RandSearch (best of 100 random tries → one draw −0.12, hit) · Champagne (bubbles, then not yet) · Seed (one lonely draw with a seed attached).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, GOLD } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { SV, Tx, Pill, glowPath, Vault } from "../story";
import { SRC } from "../data";
import { F, BK, W, poly, Big, Burst, dr, TickRing, arcD } from "./04";

const GA = Math.PI * (3 - Math.sqrt(5));

// ───────── open: the vault unlocks on the cue. b = [open, two-years, never-touched]
export const VaultOpen: F = ({ t, b }) => {
  const cx = 960, cy = 440, R = 290; const ty = rp(t, b[1], 0.5); const nt = c01((t - b[2]) / 1.3);
  return <SV>
    <Vault t={t} cx={cx} cy={cy} R={R} open={b[0]} />
    <Burst t={t} at={b[0] + 0.1} x={cx} y={cy} r0={R * 0.5} r1={R * 1.5} c={POS} d={0.9} />
    {ty > 0 && <g opacity={ty}>
      <path d={arcD(cx, cy, R + 76, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.999 * ty)} fill="none" stroke={C.peach} strokeOpacity={0.55} strokeWidth={1.6} strokeDasharray="2 6" />
      <Tx x={1560} y={460} s={`${SRC.holdBars}`} size={130} c={C.peach} w={300} /><Pill x={1560} y={520} s="days" size={28} bg={C.peach} />
      <Tx x={360} y={460} s="2024" size={60} c={W(0.75)} w={300} /><Tx x={360} y={540} s="→ 2026" size={60} c={W(0.75)} w={300} />
    </g>}
    {nt > 0 && nt < 1 && (() => { const a = -Math.PI / 2 + nt * Math.PI * 2; return <g>{glowPath(arcD(cx, cy, R + 22, a - 0.5, a), "#fff", 3, 1 - nt * 0.3)}<circle cx={cx + (R + 22) * Math.cos(a)} cy={cy + (R + 22) * Math.sin(a)} r={7} fill="#fff" /></g>; })()}
    <Pill x={cx} y={cy + R + 110} s="never touched" size={26} o={rp(t, b[2], 0.4)} />
  </SV>;
};

// ───────── guess: higher or lower than buy & hold? b = [higher, lower, buying]
export const Guess: F = ({ t, b }) => {
  const cx = 960, cy = 450; const e = rp(t, 0, 0.5); const hi = rp(t, b[0], 0.45, BK); const lo = rp(t, b[1], 0.45, BK); const bh = rp(t, b[2], 0.5);
  const alt = t > b[1] + 0.6 ? Math.sin((t - b[1]) * 5) : 0; const ku = 1 + 0.08 * Math.max(0, alt), kd = 1 + 0.08 * Math.max(0, -alt);
  return <SV>
    {[150, 210, 270].map((r, i) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#fff" strokeOpacity={0.12 - i * 0.03} strokeDasharray={i === 1 ? "2 8" : undefined} opacity={e} transform={`rotate(${t * (i % 2 ? -8 : 8)} ${cx} ${cy})`} />)}
    <TickRing cx={cx} cy={cy} r={300} n={120} len={8} major={10} o={0.22} upto={e} rot={t * 0.05} />
    {/* buy & hold: the horizon line */}
    {dr(`M${300},${cy} L${1620},${cy}`, Math.max(0.15 * e, bh), W(0.6), 2, { strokeDasharray: bh > 0 ? undefined : "3 8" })}
    <Pill x={1700} y={cy} s="buy & hold" size={26} o={bh} />
    <g opacity={hi} transform={`translate(${cx},${cy - 150}) scale(${hi * ku})`}>{glowPath("M-80,40 L0,-50 L80,40", POS, 4)}<Tx x={0} y={-80} s="higher" size={32} c={POS} /></g>
    <g opacity={lo} transform={`translate(${cx},${cy + 150}) scale(${lo * kd})`}>{glowPath("M-80,-40 L0,50 L80,-40", NEG, 4)}<Tx x={0} y={100} s="lower" size={32} c={NEG} /></g>
    <g transform={`translate(${cx},${cy + 12})`} opacity={e}><text textAnchor="middle" y={28} fill={C.peach} fontFamily={display} fontWeight={300} fontSize={110}>?</text></g>
  </SV>;
};

// ───────── c64 · bh: Sharpe dial — 0.64 (hit on the cue) and 0.35. b = [sharpe-word, bh-start, bh-land]
const DX = 700, DY = 470, DA0 = Math.PI * 0.75, DSPAN = Math.PI * 1.5; const dA = (v: number) => DA0 + DSPAN * v;
export const SharpeDial: F = ({ t, b }) => {
  const e = rp(t, 0, 0.25); const cA = rp(t, 0, 0.3, EIO); const bA = rp(t, b[1] + 0.1, Math.max(0.3, b[2] - b[1]), EIO); const bl = t >= b[2];
  return <><SV>
    <path d={arcD(DX, DY, 330, DA0, DA0 + DSPAN)} fill="none" stroke={W(0.25)} strokeWidth={1.4} />
    {Array.from({ length: 101 }, (_, k) => { const a = dA(k / 100); const mj = k % 10 === 0; return <line key={k} x1={DX + 344 * Math.cos(a)} y1={DY + 344 * Math.sin(a)} x2={DX + (mj ? 372 : 356) * Math.cos(a)} y2={DY + (mj ? 372 : 356) * Math.sin(a)} stroke="#fff" strokeOpacity={mj ? 0.55 : 0.22} />; })}
    <Tx x={DX + 400 * Math.cos(dA(0))} y={DY + 400 * Math.sin(dA(0)) + 10} s="0" size={28} c={W(0.6)} />
    {glowPath(arcD(DX, DY, 300, DA0, dA(SRC.claude * cA) + 0.0001), POS, 7)}
    <circle cx={DX + 300 * Math.cos(dA(SRC.claude * cA))} cy={DY + 300 * Math.sin(dA(SRC.claude * cA))} r={12} fill={POS} />
    {bA > 0 && <>{glowPath(arcD(DX, DY, 240, DA0, dA(SRC.bh * bA) + 0.0001), "#fff", 4)}<circle cx={DX + 240 * Math.cos(dA(SRC.bh * bA))} cy={DY + 240 * Math.sin(dA(SRC.bh * bA))} r={9} fill="#fff" /></>}
    {[180, 140].map((r, i) => <circle key={r} cx={DX} cy={DY} r={r} fill="none" stroke="#fff" strokeOpacity={0.1} strokeDasharray={i ? "2 7" : undefined} transform={`rotate(${t * (i ? 10 : -10)} ${DX} ${DY})`} />)}
    <Pill x={DX} y={DY + 8} s="Sharpe" size={30} o={rp(t, b[0], 0.4)} />
    <Burst t={t} at={0.25} x={DX + 300 * Math.cos(dA(SRC.claude))} y={DY + 300 * Math.sin(dA(SRC.claude))} r0={14} r1={180} c={POS} />
    <Burst t={t} at={0.3} x={1440} y={340} r0={60} r1={320} c={POS} d={0.8} />
    <Big x={1440} y={400} s={SRC.claudeTxt} size={170} c={POS} o={e} />
    <Big x={1440} y={680} s={bl ? SRC.bhTxt : (SRC.bh * bA).toFixed(2)} size={110} c="#fff" o={rp(t, b[1], 0.3)} />
    <Pill x={1440} y={740} s="buy & hold" size={26} o={rp(t, b[1], 0.3)} />
  </SV><LogoAt slug="claude" t={t} at={0} x={1440} y={175} h={70} /><LogoAt slug="bitcoin" t={t} at={b[1]} x={1640} y={640} h={56} /></>;
};

// ───────── win: almost double, as geometry: the 0.35 rod laid twice reaches just past the 0.64 rod. b = [clean, almost, risk-adjusted]
export const Double: F = ({ t, b }) => {
  const x0 = 360, U = 1600; const X = (v: number) => x0 + U * v; const yc = 420, yb = 600; const e = rp(t, 0, 0.5); const cw = rp(t, b[0], 0.5); const al = rp(t, b[1], 0.8, EIO); const ra = rp(t, b[2], 0.5);
  return <><SV>
    {/* ruler */}
    <line x1={x0} x2={X(0.75)} y1={760} y2={760} stroke={W(0.35)} opacity={e} />
    {Array.from({ length: 76 }, (_, k) => <line key={k} x1={X(k / 100)} x2={X(k / 100)} y1={760} y2={760 - (k % 5 ? 8 : 18)} stroke="#fff" strokeOpacity={k % 5 ? 0.2 : 0.45} opacity={e} />)}
    <Tx x={x0} y={806} s="0" size={26} c={W(0.6)} o={e} />
    <line x1={x0} x2={x0} y1={300} y2={760} stroke={W(0.35)} />
    {/* Claude 0.64 */}
    {glowPath(`M${x0},${yc} L${X(SRC.claude)},${yc}`, POS, 8)}
    <line x1={X(SRC.claude)} x2={X(SRC.claude)} y1={yc - 50} y2={760} stroke={POS} strokeOpacity={0.4} strokeDasharray="3 7" />
    <Tx x={X(SRC.claude) + 30} y={yc + 14} s={SRC.claudeTxt} size={48} c={POS} a="start" w={500} o={1 - 0.6 * al} />
    <Burst t={t} at={b[0]} x={X(SRC.claude)} y={yc} r0={16} r1={200} c={POS} />
    {/* buy & hold 0.35, then a second copy laid end to end */}
    {glowPath(`M${x0},${yb} L${X(SRC.bh)},${yb}`, "#fff", 5)}
    <Tx x={lerp(X(SRC.bh) + 30, X(SRC.bh) - 40, al)} y={yb + 14 + 60 * al} s={SRC.bhTxt} size={44} c="#fff" a="start" />
    {al > 0 && <g>
      <path d={`M${X(SRC.bh)},${yb} L${lerp(X(SRC.bh), X(2 * SRC.bh), al)},${lerp(yb, yb, al)}`} fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={5} strokeDasharray="10 8" />
      <path d={`M${X(SRC.bh)},${yb - 40} Q${X(SRC.bh * 1.5)},${yb - 130} ${X(2 * SRC.bh)},${yb - 40}`} fill="none" stroke={C.peach} strokeWidth={2} pathLength={1} strokeDasharray={`${al} 1`} />
      <Pill x={X(1.5 * SRC.bh)} y={yb - 120} s="× 2" size={28} bg={C.peach} o={rp(t, b[1] + 0.5, 0.4)} />
      <circle cx={X(2 * SRC.bh)} cy={yb} r={8} fill="#fff" opacity={al} />
      {/* the gap: Claude stops just short of double */}
      <rect x={X(SRC.claude)} y={yb - 18} width={(X(2 * SRC.bh) - X(SRC.claude)) * al} height={36} fill={C.peach} opacity={0.25 * rp(t, b[1] + 0.8, 0.4)} />
    </g>}
    <g opacity={ra}><Tx x={1500} y={230} s="Sharpe = μ / σ" size={54} c={C.peach} w={300} /><Pill x={1500} y={290} s="risk-adjusted" size={26} bg={C.peach} /></g>
  </SV><LogoAt slug="claude" t={t} at={0} x={260} y={yc} h={64} /><LogoAt slug="bitcoin" t={t} at={0.1} x={260} y={yb} h={56} /></>;
};

// ───────── lines: Bitcoin swings like a pendulum; Claude's line climbs in calm steps (ILLUSTRATIVE, the Riddle's shapes). b = [pendulum, claude's, calm]
const STEPS_EQ = Array.from({ length: 80 }, (_, i) => { const u = i / 79; return 0.12 + 0.55 * Math.min(1, Math.floor(u * 6) / 6 + 0.03 * Math.sin(u * 30)) * (0.6 + 0.4 * u); });
const PEND = Array.from({ length: 80 }, (_, i) => { const u = i / 79; return 0.35 + 0.33 * Math.sin(u * 7.5) * (1 - 0.3 * u) + 0.06 * Math.sin(u * 41); });
export const Pendulum: F = ({ t, b }) => {
  const x0 = 560, x1 = 1700, yT = 170, yB = 800; const P = (v: number[], k: number) => v.map((y, i) => [lerp(x0, x1, i / 79), lerp(yB, yT, y)] as const).slice(0, Math.max(2, Math.round(k * 79) + 1));
  const pg = rp(t, 0.1, Math.max(0.6, b[0]), EIO); const sg = rp(t, b[1], 1.5, EIO); const cm = rp(t, b[2], 0.6);
  const th = 0.55 * Math.sin(t * 2.4) * (1 - 0.6 * cm); const px = 300, py = 200, L = 300; const bx = px + L * Math.sin(th), by = py + L * Math.cos(th);
  const pp = P(PEND, pg), sp = P(STEPS_EQ, sg);
  return <SV>
    {/* the pendulum */}
    <line x1={px - 70} x2={px + 70} y1={py} y2={py} stroke={W(0.5)} strokeWidth={2} />
    <path d={arcD(px, py, L, Math.PI / 2 - 0.6, Math.PI / 2 + 0.6)} fill="none" stroke={W(0.18)} strokeDasharray="2 7" />
    <line x1={px} y1={py} x2={bx} y2={by} stroke="#fff" strokeWidth={2} /><circle cx={bx} cy={by} r={26} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={2.4} /><circle cx={bx} cy={by} r={8} fill="#fff" />
    <Pill x={px + 40} y={yT - 80} s="illustrative" size={20} o={0.85} />
    {glowPath(poly(pp), "rgba(255,255,255,0.85)", 2.6)}
    <circle cx={pp[pp.length - 1][0]} cy={pp[pp.length - 1][1]} r={7} fill="#fff" />
    <Pill x={x1 + 20} y={lerp(yB, yT, PEND[79]) + 50} s="buy & hold" size={24} o={rp(t, Math.max(0.6, b[0]) + 0.1, 0.4)} />
    {sg > 0 && <>{glowPath(poly(sp), POS, 4)}<circle cx={sp[sp.length - 1][0]} cy={sp[sp.length - 1][1]} r={9} fill={POS} /></>}
    {cm > 0 && [1, 2, 3, 4, 5].map((k) => { const i = Math.round((k / 6) * 79); const p = [lerp(x0, x1, i / 79), lerp(yB, yT, STEPS_EQ[i])]; return <g key={k} opacity={cm}><line x1={p[0] - 60} x2={p[0] + 60} y1={p[1] + 2} y2={p[1] + 2} stroke={POS} strokeOpacity={0.5} strokeDasharray="2 6" /><circle cx={p[0]} cy={p[1]} r={6} fill={POS} /></g>; })}
    <Pill x={x1 + 20} y={lerp(yB, yT, STEPS_EQ[79]) - 50} s="Claude" size={24} bg={POS} o={rp(t, b[1] + 1.4, 0.4)} />
  </SV>;
};

// ───────── rand · neg: one random search (best of 100 tries) → its vault Sharpe −0.12 (hit on the cue). b = [random, same, best, hundred, neg, lost]
const RC = { x: 560, y: 440, R: 270 }; const RPT = Array.from({ length: 100 }, (_, i) => { const r = RC.R * Math.sqrt((i + 0.5) / 100); const a = i * GA; return [RC.x + r * Math.cos(a), RC.y + r * Math.sin(a)] as const; });
const BESTR = 63;
export const RandSearch: F = ({ t, b }) => {
  const e = rp(t, 0, 0.5); const n = Math.round(100 * rp(t, b[0] - 0.2, Math.max(0.5, b[3] + 0.4 - b[0]), EIO)); const bs = rp(t, b[2], 0.5, BK); const fl = rp(t, b[4] - 0.45, 0.45, EIO); const land = t >= b[4]; const ls = rp(t, b[5], 0.6);
  const AX = 1380; const Y = (v: number) => lerp(820, 170, (v + 0.25) / 1.05); const bp = RPT[BESTR]; const dx = lerp(bp[0], AX, fl), dy = lerp(bp[1], Y(SRC.rand1), fl) - Math.sin(fl * Math.PI) * 180;
  const q = rng(Math.floor(t * 10) + 3);
  return <><SV>
    <circle cx={RC.x} cy={RC.y} r={RC.R + 30} fill="none" stroke={W(0.1)} strokeDasharray="2 9" transform={`rotate(${t * 6} ${RC.x} ${RC.y})`} />
    <TickRing cx={RC.x} cy={RC.y} r={RC.R + 40} n={100} len={8} major={10} o={0.25} upto={n / 100} />
    {RPT.slice(0, n).map((p, i) => { const flick = 0.35 + 0.5 * (i === BESTR ? 1 : q()); return <circle key={i} cx={p[0]} cy={p[1]} r={i === BESTR && bs > 0 ? 9 : 5} fill={i === BESTR && bs > 0 ? GOLD : "#fff"} opacity={i === BESTR && fl > 0 ? 0.25 : flick} />; })}
    {bs > 0 && <circle cx={bp[0]} cy={bp[1]} r={22 + 6 * Math.sin(t * 6)} fill="none" stroke={GOLD} strokeWidth={2.4} opacity={bs * (1 - fl)} />}
    <Big x={RC.x + 40} y={RC.y + RC.R + 140} a="end" s={`${n}`} size={90} c={C.peach} o={e} />
    <Pill x={RC.x + 210} y={RC.y + RC.R + 110} s="random tries" size={24} o={e} />
    <Pill x={RC.x} y={RC.y - RC.R - 70} s="same budget" size={24} bg={C.peach} o={rp(t, b[1], 0.4)} />
    <Pill x={bp[0]} y={bp[1] - 52} s="best" size={22} bg={GOLD} o={bs * (1 - fl)} />
    {/* vault Sharpe axis */}
    <g opacity={e}>
      <line x1={AX} x2={AX} y1={160} y2={830} stroke={W(0.4)} strokeWidth={1.6} />
      {Array.from({ length: 22 }, (_, k) => { const v = -0.25 + k * 0.05; return <line key={k} x1={AX - (k % 2 ? 8 : 14)} x2={AX} y1={Y(v)} y2={Y(v)} stroke="#fff" strokeOpacity={0.3} />; })}
      <line x1={AX - 260} x2={AX + 400} y1={Y(0)} y2={Y(0)} stroke={W(0.6)} strokeWidth={1.6} />
      <Tx x={AX - 280} y={Y(0) + 10} s="0" size={30} c={W(0.75)} a="end" />
      <line x1={AX - 30} x2={AX + 30} y1={Y(SRC.claude)} y2={Y(SRC.claude)} stroke={POS} strokeWidth={4} /><Tx x={AX - 50} y={Y(SRC.claude) + 12} s={SRC.claudeTxt} size={36} c={POS} a="end" />
      <line x1={AX - 30} x2={AX + 30} y1={Y(SRC.bh)} y2={Y(SRC.bh)} stroke="#fff" strokeWidth={3} /><Tx x={AX - 50} y={Y(SRC.bh) + 12} s={SRC.bhTxt} size={34} c={W(0.8)} a="end" />
      <Pill x={AX} y={125} s="vault Sharpe" size={24} />
    </g>
    {ls > 0 && <rect x={AX - 260} y={Y(0)} width={660} height={Y(-0.25) - Y(0)} fill={NEG} opacity={0.1 * ls + 0.08 * ls * Math.max(0, Math.sin((t - b[5]) * 6))} />}
    {fl > 0 && <><circle cx={dx} cy={dy} r={land ? 12 : 9} fill={land ? NEG : GOLD} />{land && <line x1={AX} x2={AX} y1={Y(0)} y2={Y(SRC.rand1)} stroke={NEG} strokeWidth={5} />}</>}
    <Burst t={t} at={b[4]} x={AX} y={Y(SRC.rand1)} r0={14} r1={200} c={NEG} />
    {land && <Big x={AX + 60} y={Y(SRC.rand1) + 40} s={SRC.rand1Txt} size={120} c={NEG} a="start" />}
  </SV><LogoAt slug="claude" t={t} at={0} x={AX - 220} y={Y(SRC.claude)} h={40} /></>;
};

// ───────── champ · not: champagne? not yet. b = [champagne, not]
export const Champagne: F = ({ t, b }) => {
  const cx = 960, top = 200; const e = rp(t, 0, 0.5); const ch = rp(t, b[0], 0.4); const nt = rp(t, b[1], 0.6, EIO); const tilt = -22 * nt;
  const bowl = `M${cx - 90},${top} C${cx - 90},${top + 230} ${cx - 40},${top + 330} ${cx},${top + 350} C${cx + 40},${top + 330} ${cx + 90},${top + 230} ${cx + 90},${top} Z`;
  const fill = top + 60 + 240 * nt;
  return <SV><g transform={`rotate(${tilt} ${cx} 820)`} opacity={e}>
    <defs><clipPath id="c5-bowl"><path d={bowl} /></clipPath></defs>
    <rect x={cx - 100} y={fill} width={200} height={400} fill={GOLD} opacity={0.18} clipPath="url(#c5-bowl)" />
    <line x1={cx - 100} x2={cx + 100} y1={fill} y2={fill} stroke={GOLD} strokeOpacity={0.6} clipPath="url(#c5-bowl)" />
    {Array.from({ length: 26 }, (_, k) => { const q = rng(k * 7919 + 1301); q(); q(); const x = cx + (q() - 0.5) * 120; const sp = 70 + q() * 90; const ph = q() * 10; const y = top + 330 - (((t - ph / 10) * sp + ph * 40) % 300);
      return <circle key={k} cx={x + 6 * Math.sin(t * 3 + k)} cy={y} r={2 + q() * 4} fill="none" stroke={GOLD} strokeWidth={1.4} opacity={ch * (1 - nt) * 0.9} clipPath="url(#c5-bowl)" />; })}
    {glowPath(bowl, "#fff", 2.2, 1 - 0.5 * nt)}
    <line x1={cx} x2={cx} y1={top + 350} y2={790} stroke="#fff" strokeWidth={2.4} />
    <path d={`M${cx - 110},810 Q${cx},780 ${cx + 110},810`} fill="none" stroke="#fff" strokeWidth={2.4} />
  </g>
    {[1, 2, 3].map((k) => <circle key={k} cx={cx} cy={top + 180} r={200 + k * 70 + 20 * Math.sin(t * 2 + k)} fill="none" stroke={GOLD} strokeOpacity={0.12 * ch * (1 - nt)} strokeDasharray="2 10" />)}
    <g opacity={nt}>{glowPath(`M${cx + 250},${top + 60} L${cx + 450},${top + 300}`, NEG, 4)}<Tx x={cx + 520} y={top + 200} s="?" size={140} c={NEG} w={300} /></g>
  </SV>;
};

// ───────── one random draw isn't a benchmark: one lonely dot, an empty distribution ghost, then a seed tag. b = [benchmark, anecdote]
export const Seed: F = ({ t, b }) => {
  const cx = 960, cy = 520; const e = rp(t, 0, 0.5); const bm = rp(t, b[0], 0.8, EIO); const an = rp(t, b[1], 0.6, BK);
  const bell = Array.from({ length: 121 }, (_, i) => { const u = (i - 60) / 22; return [cx + (i - 60) * 9, cy - 300 * Math.exp(-u * u / 2)] as const; });
  const sw = 6 * Math.sin(t * 2.2);
  return <SV>
    {/* faint lattice of all the draws that were never made */}
    {Array.from({ length: 15 }, (_, i) => Array.from({ length: 7 }, (_, j) => <circle key={`${i}-${j}`} cx={400 + i * 80} cy={260 + j * 80} r={2} fill="#fff" opacity={0.12 * e} />))}
    {bm > 0 && <g>{dr(poly(bell), bm, W(0.55), 2, { strokeDasharray: "6 9" })}<line x1={cx - 560} x2={cx + 560} y1={cy} y2={cy} stroke={W(0.3)} opacity={bm} /><Pill x={cx} y={cy - 350} s="benchmark?" size={26} o={bm} /></g>}
    <circle cx={cx} cy={cy} r={60 + 10 * Math.sin(t * 3)} fill="none" stroke={NEG} strokeOpacity={0.3} />
    <circle cx={cx} cy={cy} r={14} fill={NEG} opacity={e} />
    <Pill x={cx} y={cy + 90} s="1 draw" size={26} o={e * (1 - an)} />
    {an > 0 && <g opacity={an} transform={`translate(${cx},${cy}) rotate(${sw})`}>
      <path d="M0,14 C-10,60 30,90 10,140" fill="none" stroke="#fff" strokeWidth={2} />
      <g transform="translate(10,140)">
        <path d="M0,0 L50,28 L50,110 L-50,110 L-50,28 Z" fill={C.peach} stroke="#fff" strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
        <circle cx={0} cy={28} r={7} fill="#04090D" />
        <text x={0} y={84} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontSize={30} fontWeight={600}>seed</text>
      </g>
    </g>}
  </SV>;
};
