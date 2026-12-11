// DAYTRADE v1 · 05_rectangle — Round 2: the rectangle. The rules on the OrbBox glyph (9:30 open, 30 min wait, box at 10:00, buy above / sell below, stop on the other side, hold to 4:00),
// why (the first half hour = noise that burns off), the exam (YearSlots: 2021–2025 checked on each spoken year, 2020/2026 dashed, no values), 2 of 3 settings on never-seen data,
// 4× slippage → still positive (NO $ values), April 9, 2025 → +$34,240 (1 day, 1 contract).
// Printed numbers: 9:30 / 10:00 / 4:00 (SRC.orb), 30 min (narration), 1 · 2 · 0 (narration), 2021…2025 (SRC.orb.yearsUp), 2 of 3 (SRC.orb.settingsUnseen), 4× (SRC.orb.slipX),
// 1990 (Crabel, context.md), April 9, 2025 + $34,240 (SRC.orb.apr9). The calendar is the real April 2025 grid (Apr 1 = Tuesday). Everything else is a glyph.
// `t` = ACT-LOCAL seconds; all beats absolute (see figs/04).
import React from "react";
import { Svg, Lb, Big, Pill, W, rp, lerp, c01, EZ, EIO, GOLD, TEAL, POS, NEG, display, Link, Pulse, TickRing, MoneyCount, YearSlots, Strike, rng } from "../motifs";
import { QMark, Ladder } from "../story";
import { SRC } from "../data";
import { Pop, Halo, back, Rings, sc, slamK, Sparks, Crack } from "./04";

const O = SRC.orb;

/** Corner tag "ROUND k · NAME" (persistent motif of the round). */
export const RoundTag: React.FC<{ t: number; k: number; s: string; c: string }> = ({ t, k, s, c }) => <g opacity={0.75}>
  <circle cx={100} cy={70} r={9} fill={c} /><circle cx={100} cy={70} r={16 + 3 * Math.sin(t * 3)} fill="none" stroke={c} strokeWidth={1.4} />
  <text x={128} y={80} fill={W(0.8)} fontFamily={display} fontSize={28} letterSpacing="0.08em">{`ROUND ${k} · ${s}`}</text></g>;

/** OrbBox variant (same look as motifs OrbBox) with SEPARATE beats: `ax` axis, `bx` box draw (laser trace), `ext` level extensions, `brk` up arrow (mint), `buy` buy pill,
 *  `dn` ghost down arrow (white, dashed), `sell` sell pill, `stp` coral stop line (other side of the box), `hold` bracket "hold until 4:00". A GLYPH, never price data. */
export const OrbX: React.FC<{ t: number; x: number; y: number; w: number; h: number; ax: number; bx: number; ext?: number; brk?: number; buy?: number; dn?: number; sell?: number; stp?: number; hold?: number; lab?: boolean; o?: number; pill?: number }> =
  ({ t, x, y, w, h, ax, bx, ext, brk, buy, dn, sell, stp, hold, lab = true, o = 1, pill = 30 }) => {
  const H = 13; const X = (k: number) => x + (k / H) * w; const g = rp(t, ax, 0.9, EZ); const gb = rp(t, bx, 0.6, EZ);
  const top = y + h * 0.32, bot = y + h * 0.68; const bx1 = X(0), bx2 = X(1);
  const ge = ext === undefined ? 0 : rp(t, ext, 1.0, EIO); const gk = brk === undefined ? 0 : rp(t, brk, 0.6, EZ); const gd = dn === undefined ? 0 : rp(t, dn, 0.6, EZ);
  const gs = stp === undefined ? 0 : rp(t, stp, 0.5, EZ); const gh = hold === undefined ? 0 : rp(t, hold, 1.2, EIO); const breath = 0.5 + 0.5 * Math.sin(t * 2.4);
  const times = ["9:30", "10:00", "", "11:00", "", "12:00", "", "1:00", "", "2:00", "", "3:00", "", "4:00"];
  const per = 2 * ((bx2 - bx1) + (bot - top)); const lz = c01((t - bx) / 0.6); // laser position along the perimeter
  const lp = (u: number) => { let d = u * per; const ww = bx2 - bx1, hh = bot - top; if (d < ww) return [bx1 + d, top]; d -= ww; if (d < hh) return [bx2, top + d]; d -= hh; if (d < ww) return [bx2 - d, bot]; d -= ww; return [bx1, bot - d]; };
  const arrow = (gg: number, upw: boolean, c: string, dash?: boolean) => { const x0 = X(1.4), y0 = upw ? top : bot, x1 = X(2.6), y1 = upw ? top - h * 0.28 : bot + h * 0.28; const xe = lerp(x0, x1, gg), ye = lerp(y0, y1, gg);
    return <g><line x1={x0} y1={y0} x2={xe} y2={ye} stroke={c} strokeWidth={3.4} strokeLinecap="round" strokeDasharray={dash ? "9 7" : undefined} /><line x1={x0} y1={y0} x2={xe} y2={ye} stroke={c} strokeOpacity={0.15} strokeWidth={14} />
      <circle cx={xe} cy={ye} r={8} fill={c} /><circle cx={x0} cy={y0} r={10 + 30 * gg} fill="none" stroke={c} strokeOpacity={0.5 * (1 - gg)} strokeWidth={2} /></g>; };
  return <g opacity={o}>
    <line x1={x} x2={x + w * g} y1={y + h} y2={y + h} stroke={W(0.6)} strokeWidth={2} />
    {times.map((s, k) => <g key={k} opacity={c01(g * 1.3 - k / (H + 1))}>
      <line x1={X(k)} x2={X(k)} y1={y + h - (s ? 14 : 8)} y2={y + h + (s ? 14 : 8)} stroke={W(s ? 0.6 : 0.3)} strokeWidth={s ? 2 : 1.2} />
      {lab && s && <text x={X(k)} y={y + h + 50} textAnchor="middle" fill={k <= 1 || k === 13 ? "#fff" : W(0.55)} fontFamily={display} fontSize={28}>{s}</text>}
    </g>)}
    <rect x={bx1} y={y} width={(bx2 - bx1) * g} height={h} fill={W(0.05 + 0.03 * breath)} />
    <rect x={bx1} y={top} width={bx2 - bx1} height={bot - top} fill={POS} fillOpacity={0.08 * gb} stroke="#fff" strokeWidth={2.8} strokeDasharray={1200} strokeDashoffset={1200 * (1 - gb)} />
    {lz > 0 && lz < 1 && (() => { const [lx, ly] = lp(lz); return <g><circle cx={lx} cy={ly} r={9} fill="#fff" /><circle cx={lx} cy={ly} r={22} fill={POS} fillOpacity={0.35} />
      <line x1={lx} y1={ly} x2={lx - 0} y2={y - 120} stroke={POS} strokeOpacity={0.5} strokeWidth={2} /></g>; })()}
    {[top, bot].map((yy, i) => <line key={i} x1={bx2} x2={lerp(bx2, X(H), ge)} y1={yy} y2={yy} stroke={W(0.45)} strokeWidth={1.6} strokeDasharray="8 8" />)}
    {lab && <g opacity={gb}><Lb x={bx1 - 18} y={top + 10} s="high" size={28} a="end" c={W(0.8)} /><Lb x={bx1 - 18} y={bot + 10} s="low" size={28} a="end" c={W(0.8)} /></g>}
    {gk > 0 && arrow(gk, true, POS)}
    {gd > 0 && <g opacity={stp !== undefined && t > stp ? 0.4 : 1}>{arrow(gd, false, "#fff", true)}</g>}
    {buy !== undefined && <Pop x={X(2.6) + 80} y={top - h * 0.28 - 8} t={t} at={buy}><Pill x={X(2.6) + 80} y={top - h * 0.28 - 8} s="buy" size={pill + 6} bg={POS} /></Pop>}
    {sell !== undefined && <Pop x={X(2.6) + 80} y={bot + h * 0.28 - 8} t={t} at={sell}><Pill x={X(2.6) + 80} y={bot + h * 0.28 - 8} s="sell" size={pill + 6} /></Pop>}
    {gs > 0 && <g opacity={gs}><line x1={X(1)} x2={lerp(X(1), X(H), gs)} y1={bot} y2={bot} stroke={NEG} strokeWidth={2.6} />
      {lab && <Lb x={X(H) + 16} y={bot + 10} s="stop" size={30} a="start" c={NEG} />}</g>}
    {gh > 0 && <g><line x1={X(1)} x2={lerp(X(1), X(H), gh)} y1={y - 40} y2={y - 40} stroke={W(0.7)} strokeWidth={2} />
      <line x1={X(1)} x2={X(1)} y1={y - 52} y2={y - 28} stroke={W(0.7)} strokeWidth={2} />
      {gh > 0.98 && <line x1={X(H)} x2={X(H)} y1={y - 52} y2={y - 28} stroke={W(0.7)} strokeWidth={2} />}
      {lab && <Pill x={(X(1) + X(H)) / 2} y={y - 48} s="hold until 4:00" o={c01(gh * 2)} size={pill} />}</g>}
  </g>;
};

/** A clock dial with an arc that sweeps `mins` of 60 minutes from `at` over `d`. */
const Clock: React.FC<{ t: number; x: number; y: number; r: number; at: number; d: number; mins: number; label: string; c?: string; e?: number }> = ({ t, x, y, r, at, d, mins, label, c = "#fff", e = 1 }) => {
  const f = rp(t, at, d, EIO) * (mins / 60); const a = -Math.PI / 2 + f * Math.PI * 2; const big = f > 0.5 ? 1 : 0;
  return <g opacity={e}>
    <TickRing x={x} y={y} r={r} t={t} n={60} major={5} c={W(0.5)} spin={0} />
    {f > 0.002 && <path d={`M${x},${y - r * 0.8} A${r * 0.8},${r * 0.8} 0 ${big} 1 ${x + Math.cos(a) * r * 0.8},${y + Math.sin(a) * r * 0.8}`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" />}
    <line x1={x} y1={y} x2={x + Math.cos(a) * r * 0.7} y2={y + Math.sin(a) * r * 0.7} stroke={c} strokeWidth={3} strokeLinecap="round" />
    <circle cx={x} cy={y} r={6} fill={c} />
    <Lb x={x} y={y + r + 56} s={label} size={36} c="#fff" />
  </g>;
};

// ═════════ r2 → orb · BIG_REVEAL: the ladder, round 2 lit (TEAL rings burst from its ring).
export const R2Ladder: React.FC<{ t: number }> = ({ t }) => <Ladder t={t} step={2}>
  <Rings x={600} y={500} t={t} at={0.05} c={TEAL} R={520} n={3} />
  <Pulse x={600} y={500} t={t} at={0.3} c={TEAL} R={200} n={2} />
</Ladder>;

// ═════════ orb → open · the name: the arena's ORB ring (mint), Crabel's book card (TEAL, 1990), the 30-minute clock.  b = [orb, opening, crab, thirty]
export const R2Name: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bOrb, bOpen, bCrab, b30] = b; const cg = rp(t, bCrab, 0.45, EZ);
  return <Svg>
    <RoundTag t={t} k={2} s="THE RECTANGLE" c={TEAL} />
    <g transform={sc(380, 450, back(t, bOrb, 0.5) || 0.001)}>
      <circle cx={380} cy={450} r={110} fill="rgba(4,9,13,0.55)" stroke={POS} strokeWidth={3.2} />
      <circle cx={380} cy={450} r={68} fill="none" stroke={POS} strokeOpacity={0.4} strokeWidth={1.2} strokeDasharray="3 5" transform={`rotate(${t * 26} 380 450)`} />
      <rect x={340} y={428} width={80} height={44} fill={POS} fillOpacity={0.12} stroke="#fff" strokeWidth={2.4} />
      <path d="M420,428 L452,396" stroke={POS} strokeWidth={3} strokeLinecap="round" />
    </g>
    {[0, 1].map((k) => { const ph = ((t - bOrb) * 0.6 + k / 2) % 1; return t > bOrb ? <circle key={k} cx={380} cy={450} r={110 + ph * 70} fill="none" stroke={POS} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} /> : null; })}
    <Lb x={380} y={640} s="Opening range" size={44} c="#fff" o={rp(t, bOpen - 0.1, 0.3)} />
    <Lb x={380} y={696} s="breakout" size={44} c={POS} o={rp(t, bOpen + 0.3, 0.3)} />
    {/* Crabel's book */}
    {cg > 0 && <g opacity={cg} transform={`translate(0,${(1 - cg) * 120})`}>
      <rect x={700} y={300} width={620} height={300} rx={18} fill="rgba(4,9,13,0.72)" stroke={TEAL} strokeOpacity={0.7} strokeWidth={2} />
      <rect x={700} y={300} width={8} height={300} rx={3} fill={TEAL} />
      <Lb x={740} y={370} s="Toby Crabel · 1990" size={34} a="start" c={TEAL} />
      <Lb x={740} y={450} s="Day Trading with Short Term" size={38} a="start" c="#fff" />
      <Lb x={740} y={500} s="Price Patterns and" size={38} a="start" c="#fff" />
      <Lb x={740} y={550} s="Opening Range Breakout" size={38} a="start" c="#fff" />
    </g>}
    <Link x1={490} y1={450} x2={700} y2={450} t={t} at={bCrab + 0.2} d={0.4} c={TEAL} />
    {t >= b30 - 0.2 && <g transform={sc(1600, 450, back(t, b30 - 0.2, 0.45))}><Clock t={t} x={1600} y={450} r={140} at={b30} d={0.9} mins={30} label="30-minute clock" c={POS} /></g>}
    <Link x1={1320} y1={450} x2={1450} y2={450} t={t} at={b30} d={0.35} c={POS} />
  </Svg>;
};

// ═════════ open → why · THE RULES on the rectangle. open "9:30" bell · wait 30-min clock · wait2 "screens"/"opinions" struck · box LASER_ZAP + SNAP (laser traces the box)
// · box2 high/low extensions · up2 PILL_UP buy · dn/dn2 mirror sell · stop PLUCK_DOWN coral stop · hold/hold2 bracket to 4:00 · cnt/cnt2/cnt3 "1 · 2 · 0" counters.
//   b = [open, nine, wait, thirty, minutes, wait2(screens), opinions, box, box2, up, up2, dn, dn2, stop, hold, hold2, four, cnt, cnt2, cnt3]
export const R2Rules: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bOpen, bNine, bWait, b30, bMin, bScr, bOpi, bBox, bBox2, bUp, bUp2, bDn, bDn2, bStop, bHold, bHold2, bFour, bC1, bC2, bC3] = b;
  const x = 260, y = 200, w = 1400, h = 300, X = (k: number) => x + (k / 13) * w; const top = y + h * 0.32, bot = y + h * 0.68;
  const low = 1 - rp(t, bBox - 0.3, 0.4); const rules = 1 - rp(t, bC1 - 0.3, 0.4);
  return <Svg>
    <RoundTag t={t} k={2} s="THE RECTANGLE" c={TEAL} />
    <OrbX t={t} x={x} y={y} w={w} h={h} ax={bOpen} bx={bBox} ext={bBox2} brk={bUp} buy={bUp2} dn={bDn} sell={bDn2} stp={bStop} hold={bHold} />
    {/* 9:30 bell */}
    {t >= bNine - 0.1 && <Rings x={X(0)} y={y + h} t={t} at={bNine - 0.1} c="#fff" R={240} n={3} />}
    {low > 0 && <g opacity={low}>
      <Pop x={380} y={740} t={t} at={bNine - 0.15}><Big x={380} y={790} s="9:30" size={120} /></Pop>
      <Pop x={380} y={850} t={t} at={bNine + 0.3}><Pill x={380} y={850} s="market opens" size={32} /></Pop>
      {t >= bWait - 0.2 && <g transform={sc(820, 720, back(t, bWait - 0.2, 0.45))}><Clock t={t} x={820} y={710} r={100} at={b30} d={Math.max(0.6, bMin - b30 + 0.4)} mins={30} label="do nothing · 30 min" /></g>}
      <Pop x={1320} y={700} t={t} at={bScr - 0.1}><Pill x={1320} y={700} s="screens" size={40} /></Pop>
      <Strike x={1320} y={700} w={220} t={t} at={bScr + 0.35} c="#fff" />
      <Pop x={1600} y={800} t={t} at={bOpi - 0.1}><Pill x={1600} y={800} s="opinions" size={40} /></Pop>
      <Strike x={1600} y={800} w={240} t={t} at={bOpi + 0.35} c="#fff" />
    </g>}
    {/* box: laser + snap */}
    {t >= bBox + 0.4 && <Halo x={(X(0) + X(1)) / 2} y={(top + bot) / 2} t={t} at={bBox + 0.4} c={POS} r0={50} R={200} />}
    <Pop x={X(1) + 220} y={y - 60} t={t} at={bBox} out={bUp - 0.3}><Pill x={X(1) + 220} y={y - 60} s="10:00 · draw the box" size={32} bg={POS} /></Pop>
    {/* the rule list */}
    {rules > 0 && <g opacity={rules}>
      {([["above → buy", bUp2, POS], ["below → sell", bDn2, "#fff"], ["stop: other side", bStop, NEG], ["hold → 4:00", bHold2, "#fff"]] as const).map(([s, at, c], i) =>
        <Pop key={s} x={460 + i * 360} y={720} t={t} at={at}><Pill x={460 + i * 360} y={720} s={s} size={32} bg={c === "#fff" ? undefined : c} /></Pop>)}
    </g>}
    {t >= bStop && <Pulse x={X(7)} y={bot} t={t} at={bStop} c={NEG} R={150} n={2} />}
    {t >= bFour && <Rings x={X(13)} y={y + h} t={t} at={bFour} c="#fff" R={200} n={3} />}
    {/* 1 · 2 · 0 */}
    {([["1", "trade a day", bC1], ["2", "numbers", bC2], ["0", "indicators", bC3]] as const).map(([v, s, at], i) => { const cx = 520 + i * 440;
      return <g key={v}><g transform={sc(cx, 760, slamK(t, at, 0.15))} opacity={rp(t, at - 0.05, 0.15)}><Big x={cx} y={800} s={v} size={140} c={i === 2 ? W(0.85) : POS} /></g>
        <Lb x={cx} y={860} s={s} size={34} c="#fff" o={rp(t, at + 0.15, 0.3)} />{t >= at && <Halo x={cx} y={750} t={t} at={at} c={POS} r0={70} R={90} />}</g>; })}
    <Link x1={X(1)} y1={top} x2={960} y2={700} t={t} at={bC2 + 0.1} d={0.4} c={POS} bend={0.15} />
    <Link x1={X(1)} y1={bot} x2={960} y2={700} t={t} at={bC2 + 0.2} d={0.4} c={POS} bend={-0.1} />
    {t >= bC3 && <path d="M1520,640 q20,-30 40,0 t40,0 t40,0 t40,0" fill="none" stroke={W(0.6)} strokeWidth={2.4} opacity={rp(t, bC3, 0.2)} />}
    <Strike x={1600} y={640} w={200} t={t} at={bC3 + 0.3} c="#fff" />
  </Svg>;
};

// ═════════ why → yrs · WHY: the first 30 minutes zoomed: noise particles (overnight orders, panic, opinions) jitter inside, burn off on "burns",
// a mint breakout leaves the box on "break" → "real money".  b = [why, chaos(overnight), orders, chaos2(panic), opinions, burn(burns), burn2(break), money]
export const R2Why: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bWhy, bOver, bOrd, bPanic, bOpi, bBurn, bBreak, bMoney] = b; const sx = 460, sy = 110, sw = 1000, sh = 170; const SX = (k: number) => sx + (k / 13) * sw;
  const PX = 320, PY = 440, PW = 680, PH = 330; const burn = rp(t, bBurn, 1.2, EIO); const R = rng(530);
  const parts = Array.from({ length: 120 }, (_, i) => ({ u: R(), v: R(), ph: R() * 6.28, sp: 0.6 + R() * 1.6, k: i }));
  const noise = rp(t, bOver - 0.2, 0.8);
  return <Svg>
    <RoundTag t={t} k={2} s="THE RECTANGLE" c={TEAL} />
    <OrbX t={t} x={sx} y={sy} w={sw} h={sh} ax={-5} bx={-5} lab={false} o={0.75} brk={bBreak} />
    <Lb x={SX(0)} y={sy + sh + 40} s="9:30" size={28} c={W(0.7)} /><Lb x={SX(1)} y={sy + sh + 40} s="10:00" size={28} c={W(0.7)} /><Lb x={SX(13)} y={sy + sh + 40} s="4:00" size={28} c={W(0.7)} />
    {/* lens lines */}
    {[[SX(0), sy + sh, PX, PY], [SX(1), sy + sh, PX + PW, PY]].map(([a, b2, c2, d], k) => <line key={k} x1={a} y1={b2} x2={lerp(a, c2, rp(t, 0.1, 0.6))} y2={lerp(b2, d, rp(t, 0.1, 0.6))} stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="4 6" />)}
    {/* zoom panel = the first half hour */}
    <rect x={PX} y={PY} width={PW} height={PH} fill="#fff" fillOpacity={0.04} stroke={W(0.5)} strokeWidth={1.6} opacity={rp(t, 0.2, 0.5)} />
    <line x1={PX} x2={PX + PW} y1={PY + 60} y2={PY + 60} stroke={burn > 0.5 ? "#fff" : W(0.35)} strokeWidth={burn > 0.5 ? 2.8 : 1.4} />
    <line x1={PX} x2={PX + PW} y1={PY + PH - 60} y2={PY + PH - 60} stroke={burn > 0.5 ? "#fff" : W(0.35)} strokeWidth={burn > 0.5 ? 2.8 : 1.4} />
    <Lb x={PX + 14} y={PY + PH + 44} s="the first half hour" size={30} a="start" c={W(0.75)} o={rp(t, 0.3, 0.4)} />
    {parts.map((p) => { const jx = Math.sin(t * 3 * p.sp + p.ph) * 26 * (1 - burn), jy = Math.cos(t * 2.6 * p.sp + p.ph * 1.3) * 30 * (1 - burn);
      const tx = PX + 20 + p.u * (PW - 40), ty0 = PY + 70 + p.v * (PH - 140); const ty = lerp(ty0, p.k % 2 ? PY + 60 : PY + PH - 60, burn);
      const c = p.k % 9 === 0 ? NEG : p.k % 5 === 0 ? GOLD : "#fff"; return <circle key={p.k} cx={tx + jx} cy={ty + jy} r={p.k % 7 ? 3 : 4.5} fill={c} opacity={noise * lerp(0.85, 0.2, burn)} />; })}
    <Pop x={PX + PW / 2} y={PY + PH / 2} t={t} at={bWhy} out={bOver - 0.1}><Big x={PX + PW / 2} y={PY + PH / 2 + 40} s="why?" size={130} /></Pop>
    {/* the noise, named */}
    {([["overnight orders", bOrd], ["panic", bPanic], ["opinions", bOpi]] as const).map(([s, at], i) => <g key={s} opacity={1 - 0.6 * burn}>
      <Pop x={1370} y={480 + i * 100} t={t} at={at - 0.15}><Pill x={1370} y={480 + i * 100} s={s} size={36} bg={i === 1 ? NEG : undefined} /></Pop>
      <Link x1={PX + PW + 10} y1={PY + 120 + i * 50} x2={1220} y2={480 + i * 100} t={t} at={at} d={0.3} c={W(0.4)} packet={false} /></g>)}
    {burn > 0 && burn < 1 && <Pulse x={PX + PW / 2} y={PY + PH / 2} t={t} at={bBurn} c="#fff" R={300} n={2} />}
    <Pop x={1370} y={420} t={t} at={bBurn}><Pill x={1370} y={410} s="burns off" size={34} /></Pop>
    {/* the break */}
    {(() => { const e = rp(t, bBreak, 0.7, EZ); if (e <= 0) return null; const x0 = PX + PW, y0 = PY + 60, x1 = 1180, y1 = 300; return <g>
      <line x1={x0} y1={y0} x2={lerp(x0, x1, e)} y2={lerp(y0, y1, e)} stroke={POS} strokeWidth={4} strokeLinecap="round" />
      <line x1={x0} y1={y0} x2={lerp(x0, x1, e)} y2={lerp(y0, y1, e)} stroke={POS} strokeOpacity={0.15} strokeWidth={16} />
      <circle cx={lerp(x0, x1, e)} cy={lerp(y0, y1, e)} r={9} fill={POS} /><Rings x={x0} y={y0} t={t} at={bBreak} c={POS} R={200} n={2} /></g>; })()}
    <Pop x={1370} y={300} t={t} at={bMoney - 0.2}><Pill x={1380} y={300} s="real money →" size={40} bg={POS} /></Pop>
  </Svg>;
};

// ═════════ yrs → slip · POP_BUBBLE_MULTI: the year slots pop in; checks land on each spoken year (2021…2025); 2020/2026 stay dashed (no values).
// two3: three setting rings, two light GOLD (never-seen data) on two3b.  b = [yrs, y21, y22, y23, y24, y25, two3, two3b(never)]
export const R2Years: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bYrs, b21, b22, b23, b24, b25, bTwo, bNever] = b; const YX = 360, YW = 1200, step = YW / 7; const pop = back(t, bYrs, 0.5);
  return <Svg>
    <RoundTag t={t} k={2} s="THE RECTANGLE" c={TEAL} />
    <g transform={sc(960, 480, Math.max(0.001, pop))} opacity={c01(pop * 3)}>
      <YearSlots t={t} up={O.yearsUp} on={[bYrs, b21, b22, b23, b24, b25, bYrs]} x={YX} y={560} w={YW} />
    </g>
    {Array.from({ length: 7 }, (_, i) => { const cx = YX + step * (i + 0.5); return Array.from({ length: 4 }, (_, k) => { const at = bYrs + i * 0.05 + k * 0.04; const e = c01((t - at) / 0.7); if (e <= 0 || e >= 1) return null;
      const a = -Math.PI / 2 + (k - 1.5) * 0.5; return <circle key={`${i}-${k}`} cx={cx + Math.cos(a) * 140 * e} cy={460 + Math.sin(a) * 140 * e} r={10 * (1 - e) + 3} fill="none" stroke="#fff" strokeOpacity={1 - e} strokeWidth={2} />; }); })}
    {[b21, b22, b23, b24, b25].map((at, i) => t >= at ? <Rings key={i} x={YX + step * (i + 1.5)} y={460} t={t} at={at} c={POS} R={120} n={2} /> : null)}
    {/* never-seen bracket over 2024–2026 */}
    {(() => { const e = rp(t, bTwo - 0.2, 0.6, EIO); const x1 = YX + step * 4 + 10, x2 = YX + YW - 10; return e > 0 && <g opacity={e}>
      <path d={`M${x1},${340} V${320} H${lerp(x1, x2, e)} ${e > 0.98 ? `V${340}` : ""}`} fill="none" stroke={GOLD} strokeWidth={2.4} />
      <Lb x={(x1 + x2) / 2} y={300} s="never seen" size={32} c={GOLD} /></g>; })()}
    {/* 2 of 3 settings */}
    {[0, 1, 2].map((k) => { const cx = 820 + k * 140; const s = back(t, bTwo + k * 0.1, 0.4); const lit = k < 2 ? rp(t, bNever + k * 0.15, 0.4) : 0;
      return s > 0 ? <g key={k} transform={sc(cx, 760, s)}>
        <circle cx={cx} cy={760} r={50} fill={GOLD} fillOpacity={0.14 * lit} stroke={lit > 0.5 ? GOLD : W(0.4)} strokeWidth={lit > 0.5 ? 3 : 1.6} strokeDasharray={k === 2 ? "5 6" : undefined} />
        <circle cx={cx} cy={760} r={30} fill="none" stroke={lit > 0.5 ? GOLD : W(0.3)} strokeOpacity={0.5} strokeDasharray="3 5" transform={`rotate(${t * 30} ${cx} 760)`} />
        {lit > 0.5 && <path d={`M${cx - 13},${761} l10,10 l17,-20`} fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" />}
        {lit > 0 && <Rings x={cx} y={760} t={t} at={bNever + k * 0.15} c={GOLD} R={90} n={2} />}</g> : null; })}
    <Pop x={1340} y={760} t={t} at={bTwo + 0.4}><Pill x={1340} y={760} s="2 of 3 settings" size={38} bg={GOLD} /></Pop>
    <Link x1={1100} y1={760} x2={1180} y2={760} t={t} at={bTwo + 0.4} d={0.3} c={GOLD} packet={false} />
  </Svg>;
};

// ═════════ slip → apr · IMPACT_METAL "4×" slippage dial slams (the in/out gap stretches ×4), "kill" crosshair on the rectangle, alive DING_SPARKLE "still positive"
// (no $ values), joke "startups die of less".  b = [slip, kill, alive, joke]
export const R2Slip: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bSlip, bKill, bAlive, bJoke] = b; const g4 = rp(t, bSlip, 0.6, EZ); const gap = lerp(34, 136, g4); const kill = rp(t, bKill, 0.5, EIO); const alive = rp(t, bAlive, 0.4);
  const cx = 1460, cy = 470;
  return <Svg>
    <RoundTag t={t} k={2} s="THE RECTANGLE" c={TEAL} />
    {/* price clicked → price got (gap ×4) */}
    <g opacity={rp(t, 0, 0.4)}>
      <line x1={330} x2={330} y1={260} y2={720} stroke={W(0.5)} strokeWidth={2} />
      <line x1={300} x2={460} y1={420} y2={420} stroke="#fff" strokeWidth={3} /><Lb x={480} y={430} s="price clicked" size={30} a="start" c="#fff" />
      <rect x={330} y={420} width={110} height={gap} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeOpacity={0.6} strokeDasharray="5 5" />
      <line x1={300} x2={460} y1={420 + gap} y2={420 + gap} stroke={NEG} strokeWidth={3} /><Lb x={480} y={430 + gap} s="price got" size={30} a="start" c={NEG} />
    </g>
    {/* 4× dial */}
    <g transform={sc(900, 470, slamK(t, bSlip, 0.16))}>
      <TickRing x={900} y={470} r={190} t={t} n={120} major={30} c={W(0.35)} spin={2} />
      {[0, 1, 2, 3].map((k) => { const e = rp(t, bSlip + k * 0.08, 0.25); return <path key={k} d={`M${900 + Math.cos(-Math.PI / 2 + k * Math.PI / 2 + 0.06) * 160},${470 + Math.sin(-Math.PI / 2 + k * Math.PI / 2 + 0.06) * 160} A160,160 0 0 1 ${900 + Math.cos(-Math.PI / 2 + (k + 1) * Math.PI / 2 - 0.06) * 160},${470 + Math.sin(-Math.PI / 2 + (k + 1) * Math.PI / 2 - 0.06) * 160}`} fill="none" stroke={NEG} strokeWidth={10} strokeLinecap="round" opacity={e} />; })}
      <Big x={900} y={520} s={`${O.slipX}×`} size={150} c="#fff" o={rp(t, bSlip - 0.05, 0.15)} />
    </g>
    {t >= bSlip && <Halo x={900} y={470} t={t} at={bSlip} c="#fff" r0={200} R={160} />}
    <Pop x={900} y={720} t={t} at={bSlip + 0.3}><Pill x={900} y={720} s="slippage" size={38} /></Pop>
    <Link x1={460} y1={420 + gap / 2} x2={700} y2={470} t={t} at={bSlip + 0.2} d={0.4} c={NEG} />
    {/* the rectangle under fire */}
    <g transform={sc(cx, cy, 1 + 0.08 * Math.sin((t - bAlive) * 5) * alive)}>
      <rect x={cx - 90} y={cy - 55} width={180} height={110} fill={POS} fillOpacity={0.08 + 0.1 * alive} stroke={alive > 0.5 ? POS : "#fff"} strokeWidth={3} />
      <path d={`M${cx + 90},${cy - 55} L${cx + 160},${cy - 125}`} stroke={POS} strokeWidth={3.4} strokeLinecap="round" /><circle cx={cx + 160} cy={cy - 125} r={8} fill={POS} />
    </g>
    {kill > 0 && <g opacity={kill * (1 - alive)} transform={`rotate(${(1 - kill) * 90} ${cx} ${cy})`}>
      <circle cx={cx} cy={cy} r={lerp(320, 150, kill)} fill="none" stroke={NEG} strokeWidth={2.6} />
      <circle cx={cx} cy={cy} r={lerp(200, 90, kill)} fill="none" stroke={NEG} strokeOpacity={0.5} strokeWidth={1.6} />
      {[0, 1, 2, 3].map((k) => { const a = (k * Math.PI) / 2; return <line key={k} x1={cx + Math.cos(a) * 110} y1={cy + Math.sin(a) * 110} x2={cx + Math.cos(a) * 200} y2={cy + Math.sin(a) * 200} stroke={NEG} strokeWidth={3} />; })}
    </g>}
    <Crack t={t} at={bAlive} x={cx} y={cy} R={230} c={POS} seed={11} />
    <Sparks t={t} at={bAlive} x={cx} y={cy} R={220} c={POS} n={10} />
    <Pop x={cx} y={700} t={t} at={bAlive}><Pill x={cx} y={700} s="still positive" size={42} bg={POS} /></Pop>
    <Pop x={960} y={850} t={t} at={bJoke}><Pill x={960} y={850} s="startups die of less" size={36} /></Pop>
  </Svg>;
};

// ═════════ apr → hook · the calendar card (April 2025, the 9th ringed), tar "tariffs paused", d34 RISER(2 s) + CASH: "+$34,240" lands huge (rolls 1.6 s), one/one2 "1 day" "1 contract".
//   b = [apr, ninth, tar, d34, one, one2]
export const R2Apr: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bApr, b9, bTar, bD34, bOne, bOne2] = b; const cg = rp(t, bApr, 0.5, EZ); const CX = 180, CY = 250, cw = 66; const MX = 1250, MY = 500;
  const riser = t < bD34 ? rp(t, bD34 - 2, 2, EIO) : 0;
  const dayXY = (d: number) => { const i = d - 1 + 2; return [CX + 30 + (i % 7) * cw + cw / 2, CY + 150 + Math.floor(i / 7) * 62] as const; }; // Apr 1, 2025 = Tuesday (Sun-first grid)
  const [dx, dy] = dayXY(9);
  return <Svg>
    <RoundTag t={t} k={2} s="THE RECTANGLE" c={TEAL} />
    {cg > 0 && <g opacity={cg} transform={`translate(0,${(1 - cg) * 120})`}>
      <rect x={CX} y={CY} width={cw * 7 + 60} height={500} rx={18} fill="rgba(4,9,13,0.72)" stroke={TEAL} strokeOpacity={0.7} strokeWidth={2} />
      <rect x={CX} y={CY} width={cw * 7 + 60} height={76} rx={18} fill={TEAL} fillOpacity={0.14} />
      <Lb x={CX + 30} y={CY + 52} s="April 2025" size={36} a="start" c={TEAL} />
      {["S", "M", "T", "W", "T", "F", "S"].map((s, i) => <Lb key={i} x={CX + 30 + i * cw + cw / 2} y={CY + 112} s={s} size={28} c={W(0.5)} />)}
      {Array.from({ length: 30 }, (_, k) => { const [x, y] = dayXY(k + 1); const nine = k === 8; return <Lb key={k} x={x} y={y + 10} s={`${k + 1}`} size={28} c={nine && t >= b9 ? "#0A0A0A" : W(0.6)} o={rp(t, bApr + k * 0.01, 0.2)} />; })}
    </g>}
    {t >= b9 && <g><circle cx={dx} cy={dy} r={28 * back(t, b9, 0.4)} fill={POS} /><Lb x={dx} y={dy + 10} s="9" size={30} c="#0A0A0A" /><Rings x={dx} y={dy} t={t} at={b9} c={POS} R={140} n={2} /></g>}
    <Pop x={CX + 260} y={CY + 560} t={t} at={bTar}><Pill x={CX + 260} y={CY + 560} s="tariffs paused" size={38} /></Pop>
    {/* riser into the number */}
    {riser > 0 && [0, 1, 2, 3].map((k) => <circle key={k} cx={MX} cy={MY - 60} r={lerp(420, 30, (riser * 1.5 + k / 4) % 1)} fill="none" stroke={POS} strokeOpacity={0.45 * riser} strokeWidth={2} />)}
    {riser > 0 && <Link x1={dx + 30} y1={dy} x2={MX - 360} y2={MY - 60} t={t} at={bD34 - 1.6} d={1.2} c={POS} bend={-0.15} />}
    {t >= bD34 && <g transform={sc(MX, MY - 60, slamK(t, bD34, 0.14))}><MoneyCount t={t} x={MX} y={MY} v={O.apr9} at={bD34} d={1.6} size={170} c={POS} /></g>}
    {t >= bD34 && <Halo x={MX} y={MY - 60} t={t} at={bD34} c={POS} r0={260} R={200} />}
    {t >= bD34 + 1.6 && <Sparks t={t} at={bD34 + 1.6} x={MX} y={MY - 60} R={380} c={POS} n={12} />}
    {t >= bD34 && <TickRing x={MX} y={MY - 60} r={430} t={t} n={180} major={15} c={W(0.18)} spin={-4} e={rp(t, bD34, 1)} />}
    <Pop x={MX - 180} y={MY + 140} t={t} at={bOne}><Pill x={MX - 180} y={MY + 140} s="1 day" size={44} /></Pop>
    <Pop x={MX + 180} y={MY + 140} t={t} at={bOne2}><Pill x={MX + 180} y={MY + 140} s="1 contract" size={44} /></Pop>
    {t >= bOne2 && <g transform={sc(MX + 180, MY + 260, back(t, bOne2 + 0.1, 0.4))}><circle cx={MX + 180} cy={MY + 260} r={40} fill="none" stroke="#fff" strokeWidth={2.4} /><Lb x={MX + 180} y={MY + 270} s="NQ" size={28} c="#fff" /></g>}
  </Svg>;
};

// ═════════ hook → end · "?" over the rectangle; hook2 "almost insulting".  b = [hook, box, hook2]
export const R2Hook: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [bHook, bBox, bIns] = b;
  return <Svg>
    <TickRing x={960} y={430} r={380} t={t} n={180} major={15} c={W(0.2)} spin={3} />
    <g transform={sc(960, 760, back(t, bBox - 0.1, 0.45) || 0.001)}>
      <line x1={760} x2={1160} y1={730} y2={730} stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="8 8" /><line x1={760} x2={1160} y1={800} y2={800} stroke={W(0.4)} strokeWidth={1.6} strokeDasharray="8 8" />
      <rect x={840} y={730} width={120} height={70} fill={POS} fillOpacity={0.1} stroke="#fff" strokeWidth={2.8} />
      <path d="M960,730 L1010,680" stroke={POS} strokeWidth={3.4} strokeLinecap="round" />
    </g>
    <QMark t={t} x={960} y={400} size={300} at={bHook} fs={false} />
    <Pop x={960} y={880} t={t} at={bIns}><Pill x={960} y={872} s="almost insulting" size={36} /></Pop>
  </Svg>;
};
