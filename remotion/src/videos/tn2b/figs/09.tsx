// TN2b · 09_cta — the ONLY CTA. Locked stop → metronome → algorithm loop → OpenHedge (logo alone) + the product lines EXACTLY from SRC.product
// → "openhedge.xyz" → "link in description" (NEVER a code) → "founder · not financial advice" → like & follow LAST.
// No indicator drawings (no averages / volume / volatility), no S&P price line, no Lab, no part 2, no Hyperliquid.
import React from "react";
import { Svg, Lb, Big, Pill, dr, Glow, TickRing, W, rp, lerp, c01, EZ, EIO, GOLD, POS, NEG, C, display } from "../../bots/motifs";
import { Ambient, slam, shake, Rings, Rays } from "../kit";
import { LogoAt } from "../../gpt2/media";
import { smoothPath } from "../../../scenes/common";
import { SRC } from "../data";

type B = Record<string, number>;
const [L_SP, L_OPT, L_LEV, L_TGT] = SRC.product.lines;
const TGT_WORD = L_TGT.split(" ")[0];            // "target"
const TGT_VAL = L_TGT.slice(TGT_WORD.length + 1); // "42%/yr"
const TGT_NUM = parseFloat(TGT_VAL);              // 42

const PillIn: React.FC<{ t: number; at: number; x: number; y: number; s: string; size?: number; bg?: string; o?: number }> = ({ t, at, x, y, s, size = 34, bg, o = 1 }) => {
  const e = rp(t, at, 0.4, EZ); if (e <= 0) return null;
  return <g opacity={o} transform={`translate(0,${(1 - e) * 22})`}><g transform={`translate(${x},${y}) scale(${0.7 + 0.3 * e + 0.08 * (slam(t, at) - 1)}) translate(${-x},${-y})`}><Pill x={x} y={y} s={s} size={size} bg={bg} o={e} /></g></g>;
};
const Lock: React.FC<{ x: number; y: number; close: number; col?: string; o?: number }> = ({ x, y, close, col = C.peach, o = 1 }) =>
  <g transform={`translate(${x},${y})`} opacity={o}>
    <path d={`M-24,0 L-24,${-24 - 16 * (1 - close)} A24,24 0 0 1 24,${-24 - 16 * (1 - close)} L24,${-14 * (1 - close)}`} fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" />
    <rect x={-36} y={0} width={72} height={56} rx={10} fill="rgba(4,9,13,0.85)" stroke={col} strokeWidth={4} /><circle cx={0} cy={24} r={6} fill={col} /></g>;

const LC = { x: 960, y: 470, r: 260 };
const linePt = (s: number) => [lerp(360, 1560, s), 520] as const;
const ringPt = (s: number, R = LC.r) => { const a = Math.PI / 2 - s * Math.PI * 2; return [LC.x + Math.cos(a) * R, LC.y + Math.sin(a) * R] as const; };

// ═════════ hard: the locked stop line; a shaky copy can't hold it; the line bends into a loop (hand-off to algo).  b = {disc, hardest, copy, end}
export const Hard09: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const draw = rp(t, 0, 0.6, EIO); const m = rp(t, b.copy + 0.2, Math.max(0.3, b.end - b.copy - 0.2), EIO);
  const pts = Array.from({ length: 73 }, (_, i) => { const s = i / 72; const [ax, ay] = linePt(1 - s); const [bx, by] = ringPt(s); return [lerp(ax, bx, m), lerp(ay, by, m)] as const; });
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const gh = rp(t, b.hardest - 0.1, 0.4) * (1 - rp(t, b.copy + 0.3, 0.4)); const jit = 34 * Math.sin(t * 9) + 18 * Math.sin(t * 23);
  return <Svg><Ambient t={t} seed={91} />
    <Glow d={d} c={C.peach} sw={7} e={draw} />
    <Lock x={960} y={lerp(470, 700, m)} close={1} o={c01(draw * 2) * (1 - m)} />
    {/* the copy: a dashed, shaky imitation that can't stay on the line */}
    {gh > 0 && <g opacity={gh} transform={`translate(${shake(t, b.copy, 16)},${jit})`}>
      <line x1={360} x2={1560} y1={520} y2={520} stroke="#fff" strokeOpacity={0.55} strokeWidth={3} strokeDasharray="12 12" strokeDashoffset={-t * 40} />
      <path d={`M1560,${520} l-40,-30 m40,30 l-40,30`} stroke="#fff" strokeOpacity={0.4} strokeWidth={3} fill="none" />
    </g>}
    {t >= b.copy && <Rings x={960} y={520} t={t} at={b.copy} c={C.peach} R={300} n={2} />}
    <PillIn t={t} at={b.disc} x={960} y={220} s="discipline" size={44} o={1 - rp(t, b.copy + 0.2, 0.4)} />
    <PillIn t={t} at={b.copy - 0.1} x={960} y={350} s="hard to copy" size={36} bg={C.peach} o={1 - rp(t, b.end - 0.35, 0.3)} />
  </Svg>;
};

// ═════════ algo: a ring of identical steps; a cursor runs the loop; the metronome ticks; every step lights the same way.  b = {algorithm, doit}
export const Loop09: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const N = 8; const per = 1.6; const cur = (t / per) % 1; const nodes = rp(t, 0.05, 0.6, EZ); const ok = rp(t, b.doit, 0.5);
  const sw = Math.sin(t * Math.PI * 2 / 0.8) * 0.55;
  const [cx, cy] = ringPt(cur);
  return <Svg><Ambient t={t} seed={92} />
    <TickRing x={LC.x} y={LC.y} r={330} t={t} n={120} major={15} c={W(0.4)} o={0.6} e={rp(t, 0, 0.9, EIO)} spin={6} />
    <circle cx={LC.x} cy={LC.y} r={LC.r} fill="none" stroke={C.peach} strokeWidth={4} strokeOpacity={0.85} />
    <circle cx={LC.x} cy={LC.y} r={LC.r} fill="none" stroke={C.peach} strokeWidth={16} strokeOpacity={0.08} />
    {Array.from({ length: N }, (_, i) => { const s = i / N; const [x, y] = ringPt(s); const pass = ((cur - s + 1) % 1); const fl = pass < 0.12 ? 1 - pass / 0.12 : 0; const e = rp(t, 0.05 + i * 0.06, 0.35, EZ) * nodes;
      return <g key={i} opacity={e}><circle cx={x} cy={y} r={20 + 8 * fl} fill={ok > 0.5 ? POS : "rgba(4,9,13,0.9)"} fillOpacity={ok > 0.5 ? 0.25 + 0.6 * fl : 1} stroke={fl > 0 ? "#fff" : POS} strokeWidth={3} />
        {fl > 0 && <circle cx={x} cy={y} r={28 + 30 * (1 - fl)} fill="none" stroke={POS} strokeOpacity={0.6 * fl} strokeWidth={2} />}</g>; })}
    <circle cx={cx} cy={cy} r={11} fill="#fff" />
    {/* metronome at the centre */}
    <g transform={`rotate(${sw * 40} ${LC.x} ${LC.y + 120})`}><line x1={LC.x} y1={LC.y + 120} x2={LC.x} y2={LC.y - 120} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.7} /><rect x={LC.x - 16} y={LC.y - 70} width={32} height={20} rx={4} fill={GOLD} /></g>
    <path d={`M${LC.x - 80},${LC.y + 150} L${LC.x + 80},${LC.y + 150} L${LC.x + 40},${LC.y - 140} L${LC.x - 40},${LC.y - 140} Z`} fill="none" stroke={W(0.3)} strokeWidth={2} />
    <PillIn t={t} at={b.algorithm - 0.05} x={LC.x} y={LC.y + 230} s="algorithm" size={40} bg={POS} />
    {t >= b.algorithm && <Rings x={LC.x} y={LC.y} t={t} at={b.algorithm} c={POS} R={380} n={2} />}
  </Svg>;
};

/** Logo alone (centred), with an orbit ring + dot behind it. HTML LogoAt is a sibling of the svg. */
const LOGO = { x: 806, y: 160, h: 90 };
const LogoBg: React.FC<{ t: number; e: number }> = ({ t, e }) => { const a = t * 1.1;
  return <g opacity={e}><ellipse cx={960} cy={160} rx={330} ry={76} fill="none" stroke={W(0.16)} strokeWidth={1.4} strokeDasharray="3 9" strokeDashoffset={-t * 12} />
    <circle cx={960 + Math.cos(a) * 330} cy={160 + Math.sin(a) * 76} r={6} fill={C.peach} opacity={0.8} /></g>; };
/** Small algorithm loop (the hand-off from algo) — a cursor going round 8 steps. */
const MiniLoop: React.FC<{ x: number; y: number; r: number; t: number; o?: number }> = ({ x, y, r, t, o = 1 }) => { const cur = (t / 1.6) % 1;
  return <g opacity={o}><circle cx={x} cy={y} r={r} fill="none" stroke={C.peach} strokeWidth={2.4} />
    {Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 2 - (i / 8) * Math.PI * 2; const pass = ((cur - i / 8 + 1) % 1); return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r} r={5 + (pass < 0.12 ? 4 : 0)} fill={pass < 0.12 ? "#fff" : POS} />; })}
    <circle cx={x + Math.cos(Math.PI / 2 - cur * Math.PI * 2) * r} cy={y + Math.sin(Math.PI / 2 - cur * Math.PI * 2) * r} r={7} fill="#fff" /></g>; };

// ═════════ sp → risk: OpenHedge + the product card. Lines EXACTLY from SRC.product.  b = {oh, s, strategy, opt, lev, levw, tgt, fortytwo, percent, risk, target2, promise, levw2, lose}
const Dial: React.FC<{ x: number; y: number; r: number; t: number; e: number; hit: number }> = ({ x, y, r, t, e, hit }) => {
  const v = 0.5 + 0.3 * Math.sin(t * 1.3) + 0.12 * Math.sin(t * 3.1) + 0.15 * hit * Math.sin(t * 8) * (1 - c01(hit - 0.999)); const a = Math.PI + c01(v) * Math.PI;
  return <g opacity={e}>
    {dr(`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y}`, e, W(0.55), 2.4)}
    {Array.from({ length: 13 }, (_, i) => { const q = Math.PI + (i / 12) * Math.PI; const r0 = r - (i % 3 ? 12 : 24); return <line key={i} x1={x + Math.cos(q) * r0} y1={y + Math.sin(q) * r0} x2={x + Math.cos(q) * r} y2={y + Math.sin(q) * r} stroke={W(0.55)} strokeWidth={i % 3 ? 1.6 : 3} />; })}
    <path d={`M${x + Math.cos(Math.PI * 1.15) * (r + 16)},${y + Math.sin(Math.PI * 1.15) * (r + 16)} A${r + 16},${r + 16} 0 0 1 ${x + Math.cos(Math.PI * 1.85) * (r + 16)},${y + Math.sin(Math.PI * 1.85) * (r + 16)}`} fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={4} />
    <line x1={x} y1={y} x2={x + Math.cos(a) * (r - 26)} y2={y + Math.sin(a) * (r - 26)} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
    <circle cx={x} cy={y} r={11} fill={GOLD} />
  </g>; };
export const Product09: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const lg = rp(t, 0, 0.6, EZ); const lev = rp(t, b.lev, 0.5, EZ); const tg = rp(t, b.tgt - 0.1, 0.4, EZ);
  const cd = Math.max(0.2, b.percent - b.fortytwo + 0.05); const v = t >= b.fortytwo - 0.05 + cd ? TGT_NUM : Math.round(TGT_NUM * rp(t, b.fortytwo - 0.05, cd, EIO));
  const landed = t >= b.fortytwo - 0.05 + cd; const k = 0.88 + 0.12 * (landed ? slam(t, b.fortytwo - 0.05 + cd) : 1);
  return <>
    <Svg><Ambient t={t} seed={93} />
      <LogoBg t={t} e={lg} />
      {t >= b.oh && <Rings x={960} y={160} t={t} at={b.oh} c="#fff" R={260} n={2} />}
      <line x1={960} x2={960} y1={290} y2={lerp(290, 720, rp(t, b.s - 0.2, 0.8, EIO))} stroke={W(0.14)} strokeWidth={2} />
      {/* left: the strategy lines */}
      <PillIn t={t} at={b.s} x={560} y={330} s={L_SP} size={44} />
      <PillIn t={t} at={b.opt} x={560} y={440} s={L_OPT} size={36} />
      <PillIn t={t} at={b.levw - 0.1} x={560} y={540} s={L_LEV} size={36} bg={GOLD} />
      <Dial x={560} y={720} r={100} t={t} e={lev} hit={rp(t, b.levw, 0.6)} />
      {/* right: target 42%/yr */}
      <g opacity={tg}>
        <Lb x={1360} y={330} s={TGT_WORD} size={44} c={W(0.8)} />
        <g transform={`translate(1360,440) scale(${k}) translate(-1360,-440)`}><Big x={1360} y={520} s={`${v}${TGT_VAL.slice(String(TGT_NUM).length)}`} size={190} c={POS} /></g>
        {landed && <Rings x={1360} y={450} t={t} at={b.fortytwo - 0.05 + cd} c={POS} R={330} n={3} />}
      </g>
      <g opacity={rp(t, b.risk - 0.05, 0.4)}><Lb x={1360} y={620} s={SRC.product.small} size={36} c="#fff" /></g>
      <g opacity={0.5 * rp(t, b.levw2 - 0.1, 0.4)}><Lb x={1360} y={680} s="leverage can lose money" size={30} c={C.peach} /></g>
      <MiniLoop x={960} y={790} r={34} t={t} o={0.8} />
    </Svg>
    <LogoAt slug="openhedge" t={t} at={0} x={LOGO.x} y={LOGO.y} h={LOGO.h} />
  </>;
};

// ═════════ apply → fnd: openhedge.xyz typed in, "link in description" (NO code), founder disclosure.  b = {apply, xyz, link, desc, fnd, founder, advice}
const URL = "openhedge.xyz";
export const Apply09: React.FC<{ t: number; b: B }> = ({ t, b }) => {
  const sz = 64; const w = URL.length * sz * 0.56 + sz * 1.5; const h = sz * 1.7; const pe = rp(t, b.apply - 0.15, 0.4, EZ);
  const n = Math.round(URL.length * rp(t, b.apply, Math.max(0.3, b.xyz - b.apply), (x) => x)); const typed = URL.slice(0, n); const done = n >= URL.length;
  const arr = rp(t, b.link, 0.4, EZ); const bounce = 10 * Math.abs(Math.sin((t - b.desc) * 5)) * (t >= b.desc ? 1 : 0);
  return <>
    <Svg><Ambient t={t} seed={94} />
      <LogoBg t={t} e={1} />
      {pe > 0 && <g opacity={pe} transform={`translate(960,360) scale(${0.8 + 0.2 * pe + 0.08 * (done ? slam(t, b.xyz + 0.1) - 1 : 0)}) translate(-960,-360)`}>
        <rect x={960 - w / 2} y={360 - h / 2} width={w} height={h} rx={h / 2} fill="#fff" />
        <text x={960 - w / 2 + sz * 0.75} y={360 + sz * 0.36} fill="#0A0A0A" fontFamily={display} fontWeight={500} fontSize={sz}>{typed}{!done && Math.sin(t * 12) > 0 ? "|" : ""}</text>
      </g>}
      {done && <Rings x={960} y={360} t={t} at={b.xyz + 0.1} c="#fff" R={420} n={2} />}
      <PillIn t={t} at={b.link} x={960} y={520} s="link in description" size={40} bg={POS} />
      {arr > 0 && <g opacity={arr} transform={`translate(0,${bounce})`}><line x1={960} x2={960} y1={578} y2={640} stroke={POS} strokeWidth={5} strokeLinecap="round" /><path d="M932,616 L960,648 L988,616" fill="none" stroke={POS} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      <PillIn t={t} at={b.founder - 0.1} x={960} y={760} s="founder · not financial advice" size={34} />
      {t >= b.advice && <Rings x={960} y={760} t={t} at={b.advice} c={C.peach} R={240} n={2} />}
      <MiniLoop x={1640} y={760} r={34} t={t} o={0.6} /><MiniLoop x={280} y={760} r={34} t={t + 0.8} o={0.6} />
    </Svg>
    <LogoAt slug="openhedge" t={t} at={-1} x={LOGO.x} y={LOGO.y} h={LOGO.h} />
  </>;
};

// ═════════ like: heart drawn by Fourier epicycles, then the follow ring — local copy of gpt2/figs/A13 LikeFollow WITHOUT its "Part 2" pill.
const W2 = "rgba(255,255,255,";
const pl = (pts: readonly (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const HEART = (() => { const N = 256; const z = Array.from({ length: N }, (_, k) => { const s = (k / N) * Math.PI * 2; return [16 * Math.sin(s) ** 3, -(13 * Math.cos(s) - 5 * Math.cos(2 * s) - 2 * Math.cos(3 * s) - Math.cos(4 * s))] as const; });
  const co: { m: number; re: number; im: number; amp: number }[] = []; for (let m = -40; m <= 40; m++) { let re = 0, im = 0; for (let k = 0; k < N; k++) { const a = (-2 * Math.PI * m * k) / N; re += z[k][0] * Math.cos(a) - z[k][1] * Math.sin(a); im += z[k][0] * Math.sin(a) + z[k][1] * Math.cos(a); } re /= N; im /= N; co.push({ m, re, im, amp: Math.hypot(re, im) }); }
  co.sort((a, b) => b.amp - a.amp); return { co: co.slice(0, 18), pts: z }; })();
const fsum = (p: number, k: number) => { let x = 0, y = 0; for (let i = 0; i < k; i++) { const c = HEART.co[i]; const a = 2 * Math.PI * c.m * p; x += c.re * Math.cos(a) - c.im * Math.sin(a); y += c.re * Math.sin(a) + c.im * Math.cos(a); } return [x, y] as const; };
export const LikeFollow09: React.FC<{ t: number; bL: number; bF: number }> = ({ t, bL, bF }) => {
  const cx = 760, cy = 470, S = 15; const p = rp(t, 0.05, Math.max(0.8, bL - 0.15), EIO); const fill = rp(t, bL, 0.4);
  const trace = Array.from({ length: Math.max(2, Math.round(220 * p)) }, (_, k) => { const [x, y] = fsum((k / 220), HEART.co.length); return [cx + x * S, cy + y * S] as const; });
  const chain: React.ReactNode[] = []; let x = cx, y = cy; const fo = 1 - fill;
  HEART.co.forEach((c, i) => { const a = 2 * Math.PI * c.m * p; const nx = x + (c.re * Math.cos(a) - c.im * Math.sin(a)) * S, ny = y + (c.re * Math.sin(a) + c.im * Math.cos(a)) * S;
    if (c.m !== 0) chain.push(<g key={i} opacity={fo}><circle cx={x} cy={y} r={c.amp * S} fill="none" stroke={W2 + "0.4)"} strokeWidth={1.5} /><line x1={x} y1={y} x2={nx} y2={ny} stroke="#fff" strokeWidth={2.5} /></g>); x = nx; y = ny; });
  const fx = 1280, fy = 470, fr = 120; const f = rp(t, bF, 0.6, EIO);
  return <Svg><Ambient t={t} seed={95} />
    {chain}
    {fill > 0 && <path d={`${smoothPath(HEART.pts.filter((_, k) => k % 4 === 0).map(([a, b]) => [cx + a * S, cy + b * S] as const))} Z`} fill={NEG} opacity={0.85 * fill} />}
    <path d={pl(trace)} fill="none" stroke={NEG} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    {fo > 0 && <circle cx={x} cy={y} r={7} fill="#fff" opacity={fo} />}
    {t >= bL && <Rings x={cx} y={cy} t={t} at={bL} c={NEG} R={300} n={3} />}
    <Pill x={cx} y={cy + 340} s="like" bg={NEG} o={fill} size={34} />
    <g opacity={rp(t, bF - 0.1)}><circle cx={fx} cy={fy} r={fr} fill={C.peach} fillOpacity={0.12 * f} stroke={C.peach} strokeWidth={5} pathLength={1} strokeDasharray={`${f} 1`} transform={`rotate(-90 ${fx} ${fy})`} />
      <line x1={fx - 52 * f} x2={fx + 52 * f} y1={fy} y2={fy} stroke="#fff" strokeWidth={10} strokeLinecap="round" /><line x1={fx} x2={fx} y1={fy - 52 * f} y2={fy + 52 * f} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      <Pill x={fx} y={cy + 340} s="follow" bg={C.peach} size={34} o={f} />
      {t >= bF && <Rings x={fx} y={fy} t={t} at={bF} c={C.peach} R={240} n={2} />}</g>
  </Svg>;
};
