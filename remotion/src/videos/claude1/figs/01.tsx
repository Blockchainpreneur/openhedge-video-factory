// Claude v1 · 01_cold — new figures + shared helpers (used by 02/03 too).
//  Swarm (q1: Claude + 100 strategies on a golden-angle phyllotaxis) · VaultIn (q2: the pick enters, the Vault locks)
//  WinGauge (q3: 0.64 vs 0.35 on a polar dial) · AskDay (q4: a question to the model about day one of the vault)
//  GuessBand (q5/real: the $59–61k band on a price axis; $61,156 lands just past the top edge ($156 above), the coral memory arc flares).
// Only SRC / narration numbers are labelled. Geometry is illustrative.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, GOLD, EIO } from "../../gpt2/hooks";
import { Logo } from "../../gpt2/media";
import MEDIA from "../../gpt2/media.json";
import { SV, Tx, Pill, glowPath, Vault, QBang } from "../story";
import { SRC } from "../data";

export const W = (a: number) => `rgba(255,255,255,${a})`;
export const PE = (a: number) => `rgba(242,211,190,${a})`;
export const arcD = (cx: number, cy: number, r: number, a0: number, a1: number) => { const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0; return `M${p(a0)} A${r} ${r} 0 ${large} ${a1 >= a0 ? 1 : 0} ${p(a1)}`; };
/** Radial tick ring as ONE path. */
export const tickRing = (cx: number, cy: number, r: number, n: number, len: number, major = 0, majLen = len * 1.8, rot = 0, frac = 1) => {
  let d = ""; const m = Math.round(n * c01(frac)); for (let k = 0; k < m; k++) { const a = rot + (k / n) * Math.PI * 2; const L = major && k % major === 0 ? majLen : len;
    d += `M${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}L${(cx + (r + L) * Math.cos(a)).toFixed(1)},${(cy + (r + L) * Math.sin(a)).toFixed(1)}`; }
  return d;
};
/** Expanding hit ring (lands a visible beat at `at`). */
export const Burst: React.FC<{ t: number; at: number; cx: number; cy: number; r0?: number; r1?: number; col?: string; d?: number; w?: number }> = ({ t, at, cx, cy, r0 = 60, r1 = 420, col = C.peach, d = 0.8, w = 2.5 }) => {
  if (t < at) return null; const u = c01((t - at) / d); if (u >= 1) return null; const ez = 1 - Math.pow(1 - u, 3);
  return <g><circle cx={cx} cy={cy} r={r0 + (r1 - r0) * ez} fill="none" stroke={col} strokeWidth={w} opacity={(1 - u) * 0.8} /><circle cx={cx} cy={cy} r={r0 + (r1 - r0) * ez * 0.7} fill="none" stroke={col} strokeWidth={1} opacity={(1 - u) * 0.4} /></g>;
};
type MD = { logos: Record<string, { w: number; h: number }> };
/** Logo centred at x,y (HTML, outside the SVG). color keeps the brand colour (Claude orange). */
export const Mark: React.FC<{ slug: string; x: number; y: number; h: number; o?: number; color?: boolean; s?: number }> = ({ slug, x, y, h, o = 1, color, s = 1 }) => {
  const L = (MEDIA as unknown as MD).logos[slug]; if (!L || o <= 0.001) return null; const w = (L.w / L.h) * h;
  return <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o, transform: `scale(${s})` }}><Logo slug={slug} h={h} color={color} /></div>;
};
/** `</>` drawn as line art, centred; `strike` 0..1 draws a coral slash through it. */
export const CodeGlyph: React.FC<{ x: number; y: number; s?: number; o?: number; strike?: number; col?: string }> = ({ x, y, s = 1, o = 1, strike = 0, col = "#fff" }) =>
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {glowPath("M-40,-50 L-95,0 L-40,50 M40,-50 L95,0 L40,50 M22,-70 L-22,70", col, 5)}
    {strike > 0 && glowPath(`M-120,-80 L${-120 + 240 * strike},${-80 + 160 * strike}`, NEG, 7)}
  </g>;
/** Vault that LOCKS at `lock` (shackle drops, rings close, bolts slide in, flash). Pre-rolled so its ticks are already drawn. */
export const VaultLock: React.FC<{ t: number; lock: number; cx?: number; cy?: number; R?: number; mem?: number; o?: number; pre?: number }> = ({ t, lock, cx = 960, cy = 480, R = 330, mem, o = 1, pre = 0.6 }) => {
  const tt = t + pre; const p = rp(t, lock, 0.35); const fl = t >= lock ? c01(1 - (t - lock) / 0.7) : 0;
  return <g opacity={o}>
    <Vault t={tt} cx={cx} cy={cy} R={R} open={tt - 1.1 * (1 - p)} mem={mem === undefined ? undefined : mem + pre} />
    {[0, 1, 2, 3].map((k) => { const a = Math.PI / 4 + (k * Math.PI) / 2; const r = R + 120 - 50 * p; return <line key={k} x1={cx + r * Math.cos(a)} y1={cy + r * Math.sin(a)} x2={cx + (r + 34) * Math.cos(a)} y2={cy + (r + 34) * Math.sin(a)} stroke={C.peach} strokeWidth={5} strokeLinecap="round" opacity={0.25 + 0.75 * p} />; })}
    {fl > 0 && <circle cx={cx} cy={cy} r={R * (0.3 + 0.9 * (1 - fl))} fill="none" stroke={C.peach} strokeWidth={4} opacity={fl * 0.9} />}
  </g>;
};

// ═════════ q1 — Claude + 100 strategies on a golden-angle phyllotaxis.  bH "hundred", bB "Bitcoin", bS "strategies"
const GA = Math.PI * (3 - Math.sqrt(5));
export const PHY = Array.from({ length: 100 }, (_, i) => { const a = i * GA; const r = 36 * Math.sqrt(i + 5); return [Math.cos(a) * r, Math.sin(a) * r] as const; });
const SPARK = (() => { let s = 11; const q = () => (s = (s * 16807) % 2147483647) / 2147483647; return PHY.map(() => { let y = 0; return Array.from({ length: 7 }, (_, k) => { y += (q() - 0.5) * 9; return `${k ? "L" : "M"}${(k * 4).toFixed(1)},${y.toFixed(1)}`; }).join(""); }); })();
export const PICK = 61;
export const Swarm: React.FC<{ t: number; bH: number; bB: number; bS: number }> = ({ t, bH, bB, bS }) => {
  const cx = 960, cy = 470; const lg = rp(t, 0, 0.25); const sp = rp(t, bS, 0.5); const pk = rp(t, bS + 0.55, 0.4); const rot = t * 0.05;
  const cs = Math.cos(rot), sn = Math.sin(rot);
  return <>
    <SV>
      {[150, 260, 370].map((r, i) => <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={W(0.1)} strokeDasharray="2 8" strokeWidth={1} opacity={rp(t, bH - 0.2 + i * 0.1, 0.4)} />)}
      <path d={tickRing(cx, cy, 82, 72, 8, 6, 15, -t * 0.3)} stroke={W(0.55)} strokeWidth={1.2} opacity={lg} />
      <circle cx={cx} cy={cy} r={76} fill="rgba(4,9,13,0.5)" stroke={PE(0.7)} strokeWidth={1.6} opacity={lg} />
      <Burst t={t} at={0.02} cx={cx} cy={cy} r0={80} r1={460} />
      {PHY.map(([x0, y0], i) => { const a = rp(t, bH + i * 0.006, 0.35); if (a <= 0) return null; const x = cx + (x0 * cs - y0 * sn) * (0.6 + 0.4 * a), y = cy + (x0 * sn + y0 * cs) * (0.6 + 0.4 * a);
        const isP = i === PICK; const dim = isP ? 1 : 1 - 0.6 * pk; const rr = Math.hypot(x - cx, y - cy);
        return <g key={i} opacity={a * dim}>
          <line x1={cx + ((x - cx) * 92) / rr} y1={cy + ((y - cy) * 92) / rr} x2={x} y2={y} stroke={isP && pk > 0 ? GOLD : W(1)} strokeOpacity={isP && pk > 0 ? 0.6 * pk : 0.09} strokeWidth={1} />
          {sp > 0 && <path d={SPARK[i]} transform={`translate(${x + 9},${y - 10})`} fill="none" stroke={isP ? GOLD : POS} strokeOpacity={0.75 * sp} strokeWidth={1.3} />}
          <circle cx={x} cy={y} r={isP ? 4.5 + 5 * pk : 4.2} fill={isP && pk > 0 ? GOLD : "#fff"} />
          {isP && pk > 0 && <><circle cx={x} cy={y} r={20 + 3 * Math.sin(t * 5)} fill="none" stroke={GOLD} strokeWidth={2} opacity={pk} /><circle cx={x} cy={y} r={34} fill="none" stroke={GOLD} strokeWidth={1} opacity={pk * 0.35} /></>}
        </g>; })}
      <g opacity={rp(t, bH, 0.3)}><Tx x={1600} y={500} s="100" size={140} w={300} /></g>
      <Pill x={1600} y={566} s="strategies" size={26} o={rp(t, bS, 0.4)} />
      <g opacity={rp(t, bB, 0.4)}><circle cx={330} cy={470} r={70} fill="none" stroke={GOLD} strokeOpacity={0.45} strokeWidth={1.5} /><path d={tickRing(330, 470, 78, 36, 7, 0, 7, t * 0.4)} stroke={GOLD} strokeOpacity={0.5} strokeWidth={1} /></g>
    </SV>
    <Mark slug="claude" x={cx} y={cy} h={92} color o={lg} s={0.7 + 0.3 * lg} />
    <Mark slug="bitcoin" x={330} y={470} h={78} color o={rp(t, bB, 0.4)} />
  </>;
};

// ═════════ q2 — the pick travels into the vault (730 days) and the vault locks.  bTest, bTwo, bLock
export const VaultIn: React.FC<{ t: number; bTest: number; bTwo: number; bLock: number }> = ({ t, bTest, bTwo, bLock }) => {
  const vx = 1200, vy = 470, R = 250; const mv = rp(t, bTest, 1.0, EIO); const x0 = 260, y0 = 470;
  const px = lerp(x0, vx, mv), py = y0 - Math.sin(mv * Math.PI) * 130; const inV = c01((vx - px - R * 0.3) / (R * 0.7));
  const trail = Array.from({ length: 30 }, (_, k) => { const u = (mv * k) / 29; return `${k ? "L" : "M"}${lerp(x0, vx, u).toFixed(1)},${(y0 - Math.sin(u * Math.PI) * 130).toFixed(1)}`; }).join("");
  const n = rp(t, bTwo, 0.35);
  return <SV>
    <VaultLock t={t} lock={bLock} cx={vx} cy={vy} R={R} pre={0.7} />
    {mv > 0 && glowPath(trail, GOLD, 2, 0.6 * (1 - rp(t, bTest + 1.2, 0.5)))}
    <circle cx={px} cy={py} r={9} fill={GOLD} opacity={mv < 1 ? Math.max(0.15, inV) : 0} />
    <circle cx={px} cy={py} r={22} fill="none" stroke={GOLD} strokeWidth={2} opacity={mv < 1 ? inV : 0} />
    <g opacity={n} transform={`translate(0,${(1 - n) * 20})`}>
      <Tx x={440} y={500} s="730" size={150} w={300} />
      <Pill x={440} y={572} s="days" size={28} />
      <path d={arcD(440, 446, 150, -Math.PI * 0.95, -Math.PI * 0.05)} fill="none" stroke={W(0.25)} strokeWidth={1.2} strokeDasharray="2 7" />
    </g>
    <Burst t={t} at={bLock} cx={vx} cy={vy} r0={R} r1={R + 260} col={C.peach} />
  </SV>;
};

// ═════════ q3 — the vault Sharpe 0.64 vs buy & hold 0.35 on a polar dial (270°, 0 → 1).  bWon, bAlmost, bDouble, bBH, bRisk
export const WinGauge: React.FC<{ t: number; bWon: number; bAlmost: number; bDouble: number; bBH: number; bRisk: number }> = ({ t, bWon, bAlmost, bDouble, bBH, bRisk }) => {
  const cx = 960, cy = 500; const A = (v: number) => (135 + 270 * v) * Math.PI / 180;
  const e = rp(t, 0, 0.3); const m = rp(t, 0.0, 0.55); const w2 = rp(t, bAlmost, 0.6, EIO); const dbl = rp(t, bDouble, 0.6, EIO);
  const vC = SRC.claude, vB = SRC.bh; const end = (r: number, v: number) => [cx + r * Math.cos(A(v)), cy + r * Math.sin(A(v))] as const;
  const [mx, my] = end(290, vC * m); const [bx, by] = end(232, vB * w2);
  return <>
    <SV>
      <g opacity={e}>
        <path d={tickRing(cx, cy, 322, 200, 7, 20, 18, A(0), 0.75 * 1.0001)} stroke={W(0.4)} strokeWidth={1.1} />
        <path d={arcD(cx, cy, 290, A(0), A(1))} fill="none" stroke={W(0.1)} strokeWidth={1.2} />
        <path d={arcD(cx, cy, 232, A(0), A(1))} fill="none" stroke={W(0.08)} strokeWidth={1.2} />
        <circle cx={cx} cy={cy} r={180} fill="none" stroke={W(0.08)} strokeDasharray="2 7" />
      </g>
      {m > 0 && glowPath(arcD(cx, cy, 290, A(0), A(vC * m)), POS, 5)}
      {m > 0 && <circle cx={mx} cy={my} r={10} fill={POS} />}
      {dbl > 0 && <path d={arcD(cx, cy, 232, A(vB), A(vB + vB * dbl))} fill="none" stroke={W(0.45)} strokeWidth={2} strokeDasharray="3 8" />}
      {w2 > 0 && glowPath(arcD(cx, cy, 232, A(0), A(vB * w2) + 0.0001), "#fff", 3)}
      {w2 > 0 && <circle cx={bx} cy={by} r={7} fill="#fff" />}
      <Burst t={t} at={0.02} cx={cx} cy={cy} r0={290} r1={560} col={POS} />
      <g opacity={rp(t, bWon, 0.25)}><Tx x={cx} y={548} s={SRC.claudeTxt} size={160} c={POS} w={300} /></g>
      <Pill x={cx} y={604} s="Sharpe" size={26} o={rp(t, bRisk, 0.4)} />
      <g opacity={rp(t, bBH, 0.4)}><Tx x={cx} y={690} s={`buy & hold ${SRC.bhTxt}`} size={38} c={W(0.8)} /></g>
    </SV>
    <Mark slug="claude" x={end(372, vC)[0]} y={end(372, vC)[1]} h={50} color o={rp(t, 0.3, 0.4)} />
    <Mark slug="bitcoin" x={end(372, vB)[0]} y={end(372, vB)[1]} h={50} color o={rp(t, bBH, 0.4)} />
  </>;
};

// ═════════ q4 — a question to the model: where was Bitcoin on day one of the 730 locked days?  bAsk, bWhere, bBtc, bDay, bSecret
const RULER = (() => { const x0 = 820, x1 = 1700, y = 470; let d = "", dm = ""; for (let i = 0; i < 730; i++) { const x = x0 + ((x1 - x0) * i) / 729; if (i % 73 === 0) dm += `M${x.toFixed(1)},${y - 26}v52`; else d += `M${x.toFixed(1)},${y - 12}v24`; } return { d, dm, x0, x1, y }; })();
export const AskDay: React.FC<{ t: number; bAsk: number; bWhere: number; bBtc: number; bDay: number; bSecret: number }> = ({ t, bAsk, bWhere, bBtc, bDay, bSecret }) => {
  const cl = { x: 420, y: 470 }; const e = rp(t, 0, 0.35); const q = rp(t, bAsk, 0.35); const wh = rp(t, bWhere, 0.6, EIO); const dy = rp(t, bDay, 0.35); const sc = rp(t, bSecret, 0.5);
  const X = lerp(cl.x + 90, RULER.x0 - 14, wh);
  return <>
    <SV>
      {[0, 1].map((k) => <ellipse key={k} cx={cl.x} cy={cl.y} rx={120 + 30 * k} ry={46 + 18 * k} fill="none" stroke={k ? W(0.18) : PE(0.4)} strokeWidth={1.3} transform={`rotate(${(k ? -1 : 1) * 30 + t * (k ? -14 : 18)} ${cl.x} ${cl.y})`} opacity={e} />)}
      <circle cx={cl.x} cy={cl.y} r={70} fill="rgba(4,9,13,0.5)" stroke={W(0.35)} strokeWidth={1.4} opacity={e} />
      <g opacity={e * (1 - 0.75 * sc)}><path d={RULER.d} stroke={W(0.4)} strokeWidth={1} /><path d={RULER.dm} stroke={W(0.75)} strokeWidth={2} /></g>
      <path d={`M${RULER.x0},${RULER.y} H${RULER.x1}`} stroke={W(0.3)} strokeWidth={1} opacity={e} />
      {wh > 0 && <><path d={`M${cl.x + 90},${cl.y} H${X}`} stroke={C.peach} strokeWidth={2} strokeDasharray="3 9" strokeDashoffset={-t * 40} /><circle cx={X} cy={cl.y} r={7} fill={C.peach} /></>}
      <g transform={`translate(665,${330 - 10 * q}) scale(${0.32 * q})`} opacity={q}><QBang b={0} /></g>
      {dy > 0 && <>{glowPath(`M${RULER.x0},${RULER.y - 70 * dy} V${RULER.y + 70 * dy}`, C.peach, 4)}<circle cx={RULER.x0} cy={RULER.y} r={10} fill={C.peach} /></>}
      <Burst t={t} at={bDay} cx={RULER.x0} cy={RULER.y} r0={10} r1={160} />
      <Pill x={RULER.x0} y={RULER.y - 112} s="day one" size={26} o={dy} />
      <g opacity={sc}>
        <path d={`M${RULER.x0 + 30},${RULER.y - 46} H${RULER.x1} M${RULER.x0 + 30},${RULER.y + 46} H${RULER.x1}`} stroke={W(0.35)} strokeWidth={1.2} strokeDasharray="2 8" />
        <g transform={`translate(1290,${RULER.y - 150 + 12 * (1 - sc)})`}>
          <path d="M-22,-4 L-22,-30 A22 22 0 0 1 22,-30 L22,-4" fill="none" stroke="#fff" strokeWidth={4} />
          <rect x={-36} y={-6} width={72} height={56} rx={10} fill="rgba(4,9,13,0.6)" stroke={C.peach} strokeWidth={3} /><circle cy={20} r={6} fill={C.peach} />
        </g>
        <Tx x={1290} y={RULER.y + 110} s="730 days" size={30} c={W(0.6)} />
      </g>
    </SV>
    <Mark slug="claude" x={cl.x} y={cl.y} h={84} color o={e} />
    <Mark slug="bitcoin" x={RULER.x0} y={RULER.y + 120} h={58} color o={rp(t, bBtc, 0.4)} />
  </>;
};

// ═════════ q5 + real — price axis $54k…$63k in $1k cells; the guess lights the 59k, 60k and 61k cells; the real $61,156 lands in the 61k cell.
//  b59 "fifty-nine", b61 "sixty-one", bK "thousand", bSaid "said", bReal "Real", bNum the spoken number
export const GuessBand: React.FC<{ t: number; b61: number; bK: number; bSaid: number; bReal: number; bNum: number }> = ({ t, b61, bK, bSaid, bReal, bNum }) => {
  const x0 = 230, cw = 125, ay = 620, top = 300, K0 = 54, K1 = 63; const X = (k: number) => x0 + (k - K0) * cw; const e = rp(t, 0, 0.3);
  const lo = rp(t, 0.0, 0.3); const band = rp(t, b61, 0.5, EIO); const xR = X(59) + 2 * cw * band;
  const realX = X(SRC.actualOpen / 1000); const fall = rp(t, bReal, 0.38, (x) => x * x); const land = bReal + 0.38; const ly = lerp(140, ay, fall);
  const fl = t >= land ? c01(1 - (t - land) / 1.2) : 0; const memA = rp(t, land, 0.7, EIO);
  let fine = ""; for (let k = 0; k <= (K1 - K0) * 5; k++) { const x = x0 + (k * cw) / 5; fine += `M${x},${ay}v${k % 5 ? 10 : 22}`; }
  let grid = ""; for (let k = K0; k <= K1; k++) for (let y = top; y < ay - 10; y += 16) grid += `M${X(k)},${y}h0`;
  return <>
    <SV>
      <g opacity={e}>
        <path d={grid} stroke={W(0.35)} strokeWidth={2.2} strokeLinecap="round" />
        <path d={`M${x0 - 40},${ay} H${X(K1) + 40}`} stroke={W(0.6)} strokeWidth={2} />
        <path d={fine} stroke={W(0.45)} strokeWidth={1.2} />
      </g>
      {band > 0 && <rect x={X(59)} y={top} width={xR - X(59)} height={ay - top} fill={PE(0.1)} />}
      {glowPath(`M${X(59)},${top} V${ay}`, C.peach, 3, lo)}
      {band > 0 && glowPath(`M${xR},${top} V${ay}`, C.peach, 3)}
      {band > 0 && [60].map((k) => X(k) < xR && <path key={k} d={`M${X(k)},${top} V${ay}`} stroke={PE(0.35)} strokeWidth={1} />)}
      <Burst t={t} at={0.02} cx={X(59)} cy={(top + ay) / 2} r0={20} r1={260} />
      <Tx x={X(59)} y={ay + 58} s="59k" size={28} c={PE(0.9)} o={lo} />
      <Tx x={X(61)} y={ay + 58} s="61k" size={28} c={PE(0.9)} o={band} />
      <Pill x={X(60)} y={top - 50} s={SRC.claimTxt} size={30} o={rp(t, bK, 0.35)} />
      {/* Claude says it */}
      <g opacity={rp(t, bSaid, 0.4)}><path d={`M${470},${top - 50} H${X(60) - 100}`} stroke={C.peach} strokeWidth={1.6} strokeDasharray="3 8" strokeDashoffset={-t * 30} /></g>
      {/* the real price falls and lands just past the 61k edge */}
      {fall > 0 && <><path d={`M${realX},120 V${ly}`} stroke={W(0.5)} strokeWidth={1.4} strokeDasharray="2 6" /><circle cx={realX} cy={ly} r={11} fill={NEG} /></>}
      {memA > 0 && glowPath(arcD(realX, ay, 100, Math.PI, Math.PI + Math.PI * memA), NEG, 3.5)}
      {fl > 0 && <circle cx={realX} cy={ay} r={30 + 300 * (1 - fl)} fill="none" stroke={NEG} strokeWidth={3} opacity={fl} />}
      {fl > 0 && <circle cx={realX} cy={ay} r={60 + 80 * (1 - fl)} fill={NEG} opacity={0.12 * fl} />}
      <g opacity={rp(t, bNum, 0.3)}>
        <Tx x={1620} y={420} s={SRC.actualOpenTxt} size={104} c={NEG} w={300} />
        <Pill x={1620} y={484} s="real price" size={26} />
        <path d={`M${realX + 24},${ay - 24} Q${realX + 140},${ay - 130} 1480,${490}`} fill="none" stroke={NEG} strokeOpacity={0.45} strokeWidth={1.4} strokeDasharray="3 7" />
      </g>
    </SV>
    <Mark slug="claude" x={410} y={top - 50} h={70} color o={rp(t, 0, 0.3)} />
  </>;
};
