// orb2 · 07_cents — the midpoint twist (the hero looks dead). Also the shared motifs of the second half of v2:
// the impossible-question glyph ("?" that morphs into "!"), the $25,000 fork ($6.6M vs $18,587), and the two coral 2¢ coins.
// Illustrative shapes carry no numbers; printed values are SRC / narration / pure math.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { smoothPath } from "../../../scenes/common";
import { rp, lerp, c01, rng, Tag, EIO, GOLD } from "../../gpt2/hooks";
import { Coin } from "../../carry2/figs/01";
import { Svg, Lb, Hero, W, pth, dr, P2, LogFrame, ladderPts, EX, EY, yrU, usd } from "../../orb/figs/07";
import { SRC } from "../data";

export { Coin };
const lin = (u: number) => u;
const Pill = (p: { x: number; y: number; s: string; bg?: string; o?: number; size?: number }) => <Tag {...p} size={p.size ?? 30} />;
export const Rings: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number; R?: number }> = ({ x, y, t, at, c = C.peach, n = 3, R = 240 }) => <g>
  {Array.from({ length: n }, (_, k) => { const e = c01((t - at - k * 0.12) / 0.75); return e > 0 && e < 1 ? <circle key={k} cx={x} cy={y} r={14 + R * e} fill="none" stroke={c} strokeWidth={5 * (1 - e) + 1} opacity={1 - e} /> : null; })}</g>;

// ───────── the question glyph: a "?" built from a sampled hook + stem; `bang` 0→1 straightens the hook into the bar of a "!".
const QN = 64;
const QPTS: P2[] = (() => { const out: P2[] = []; const cy = -100, R = 74, a0 = 0.88 * Math.PI, a1 = 2.42 * Math.PI; const nh = 44;
  for (let i = 0; i <= nh; i++) { const a = lerp(a0, a1, i / nh); out.push([Math.cos(a) * R, cy + Math.sin(a) * R]); }
  const last = out[out.length - 1]; const ns = QN - nh; for (let i = 1; i <= ns; i++) { const u = i / ns; out.push(u < 0.4 ? [lerp(last[0], 0, u / 0.4), lerp(last[1], -10, u / 0.4)] : [0, lerp(-10, 22, (u - 0.4) / 0.6)]); }
  return out; })();
export const QGlyph: React.FC<{ x: number; y: number; s?: number; t: number; bang?: number; o?: number; col?: string; pulse?: boolean }> = ({ x, y, s = 1, t, bang = 0, o = 1, col }) => {
  const b = c01(bang); const pts = QPTS.map(([px, py], i) => [lerp(px, 0, b), lerp(py, lerp(-186, 22, i / QN), b)] as P2);
  const c = col ?? (b > 0.5 ? GOLD : C.peach); const beat = 1 + 0.05 * Math.sin(t * 5.5) * (1 - b);
  return <g opacity={o} transform={`translate(${x},${y}) scale(${s * beat})`}>
    <path d={pth(pts)} fill="none" stroke={c} strokeOpacity={0.25} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
    <path d={pth(pts)} fill="none" stroke={c} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={0} cy={82} r={17} fill={c} />
  </g>;
};

// ───────── the impossible question: one $25,000 start forks into $6.6M (gold) and $18,587 (coral); the "?" pulses between them.
// top / bot = when each branch draws; q = when the "?" lands; coins = when the two coral 2¢ coins hit the lower branch; years = axis beat.
const TOPP = ladderPts(0), BOTP = ladderPts(4);
export const QSplit: React.FC<{ t: number; top?: number; bot?: number; q?: number; coins?: number; years?: number; bang?: number; o?: number; qs?: number }> = ({ t, top = 0, bot = 0, q = 0.6, coins = 99, years = 99, bang = 0, o = 1, qs = 1 }) => {
  const dt = rp(t, top, 1.1, EIO), db = rp(t, bot, 1.1, EIO); const qe = rp(t, q, 0.5); const yr = rp(t, years, 0.5);
  const s0 = TOPP[0]; const et = TOPP[TOPP.length - 1], eb = BOTP[BOTP.length - 1]; const qx = 1700, qy = (et[1] + eb[1]) / 2 + 40;
  const hitU = [0.5, 0.64];
  return <g opacity={o}>
    <LogFrame t={t} />
    {yr > 0 && <line x1={EX(0)} x2={lerp(EX(0), EX(1), yr)} y1={EY(1000)} y2={EY(1000)} stroke={C.peach} strokeWidth={5} strokeLinecap="round" />}
    <path d={pth(TOPP.slice(0, Math.max(2, Math.round(TOPP.length * dt))))} fill="none" stroke={GOLD} strokeOpacity={0.25} strokeWidth={14} strokeLinejoin="round" />
    {dr(pth(TOPP), dt, GOLD, 5)}
    {dr(pth(BOTP), db, NEG, 5)}
    <circle cx={s0[0]} cy={s0[1]} r={13} fill="#fff" /><Lb x={s0[0] + 24} y={s0[1] + 46} s="$25,000" a="start" size={32} c="#fff" />
    <g opacity={rp(t, top + 1.0, 0.3)}><circle cx={et[0]} cy={et[1]} r={12} fill={GOLD} /><Hero x={et[0] - 10} y={et[1] - 34} s="$6.6M" size={92} c={GOLD} a="end" /></g>
    <g opacity={rp(t, bot + 1.0, 0.3)}><circle cx={eb[0]} cy={eb[1]} r={12} fill={NEG} /><Hero x={et[0] - 10} y={eb[1] + 100} s="$18,587" size={92} c={NEG} a="end" /></g>
    {coins < 50 && hitU.map((u, k) => { const P = BOTP[Math.round(u * (BOTP.length - 1))]; const f = c01((t - coins + 0.5 - k * 0.15) / 0.5); const y = lerp(P[1] - 420, P[1] - 50, f * f);
      return <g key={k}>{f > 0 && <Coin x={P[0]} y={y} r={40} t={t + k} s="2¢" size={32} col={NEG} flip={f >= 1 ? 0 : t * 9} />}<Rings x={P[0]} y={P[1]} t={t} at={coins + k * 0.15} c={NEG} R={160} /></g>; })}
    {qe > 0 && <g><line x1={et[0] + 30} x2={qx - 60} y1={et[1]} y2={qy - 120} stroke={W(0.3)} strokeDasharray="4 8" opacity={qe} /><line x1={eb[0] + 30} x2={qx - 60} y1={eb[1]} y2={qy + 40} stroke={W(0.3)} strokeDasharray="4 8" opacity={qe} />
      <QGlyph x={qx} y={qy} s={0.9 * qs * lerp(1.6, 1, qe)} t={t} bang={bang} o={qe} />
      {Array.from({ length: 3 }, (_, k) => { const e = ((t * 0.7 + k / 3) % 1); return <circle key={k} cx={qx} cy={qy - 60} r={90 + 140 * e} fill="none" stroke={bang > 0.5 ? GOLD : C.peach} strokeOpacity={0.35 * (1 - e) * qe} strokeWidth={2} />; })}</g>}
  </g>;
};

/** Two coral 2¢ coins falling onto (x, y) and hitting at `at` (+0.15 s for the second). */
export const CoinDrop: React.FC<{ t: number; at: number; pts: P2[]; r?: number }> = ({ t, at, pts, r = 46 }) => <g>{pts.map((P, k) => {
  const hit = at + k * 0.15; const f = c01((t - (hit - 0.5)) / 0.5); const y = lerp(P[1] - 500, P[1] - r - 6, f * f); const landed = f >= 1;
  return <g key={k}>{f > 0 && <g opacity={1 - rp(t, hit + 1.6, 0.4)}>
    {!landed && <line x1={P[0]} x2={P[0]} y1={y - 150} y2={y - 50} stroke={NEG} strokeOpacity={0.5} strokeWidth={3} />}
    <Coin x={P[0]} y={y} r={r} t={t + k} s="2¢" size={r * 0.8} col={NEG} flip={landed ? 0 : t * 9} /></g>}
    <Rings x={P[0]} y={P[1]} t={t} at={hit} c={NEG} R={220} />
    {landed && Array.from({ length: 8 }, (_, j) => { const a = Math.PI * (0.08 + j * 0.12); const e = rp(t, hit, 0.3); return <line key={j} x1={P[0]} y1={P[1]} x2={P[0] + Math.cos(a) * 110 * e} y2={P[1] - Math.sin(a) * 110 * e} stroke={NEG} strokeWidth={3} opacity={1 - rp(t, hit + 0.3, 0.5)} />; })}
  </g>; })}</g>;

// ═════════ s2 overlay · the villain returns: two 2¢ coins slam into the 2¢ path (the strong hit on "two cents").
const B2 = ladderPts(4);
export const S2Hit: React.FC<{ t: number }> = ({ t }) => <Svg><CoinDrop t={t} at={0.35} pts={[B2[90], B2[118]]} /></Svg>;

// ═════════ yacht · from a yacht ($6,592,088 at 0¢) to a bus pass ($1,322 at 3¢): the hull/sails dissolve, a small transit card remains.  b = [bus, three]
export const YachtBus: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470; const d = rp(t, 0, 0.8, EIO); const g = rp(t, b[0] - 0.15, 0.6, EIO); const cardE = rp(t, b[0] + 0.1, 0.5);
  const segs: [P2, P2][] = [
    [[-420, 120], [420, 120]], [[420, 120], [300, 230]], [[300, 230], [-330, 230]], [[-330, 230], [-420, 120]], // hull
    [[-40, 110], [-40, -260]], [[-40, -260], [-40, 110]], // mast
    [[-60, -230], [-360, 90]], [[-360, 90], [-60, 90]], // jib
    [[-20, -250], [330, 90]], [[330, 90], [-20, 90]], // main sail
    [[-260, 165], [-200, 165]], [[-120, 165], [-60, 165]], [[20, 165], [80, 165]], [[160, 165], [220, 165]], // portholes
  ];
  const q = rng(13);
  return <Svg>
    {Array.from({ length: 4 }, (_, k) => { const y = cy + 270 + k * 26; const pts = Array.from({ length: 70 }, (_, i) => [cx - 640 + i * 18.5, y + Math.sin(i * 0.5 + t * 2.4 + k) * 7] as P2);
      return <path key={k} d={pth(pts)} fill="none" stroke={W(0.35 - k * 0.07)} strokeWidth={2} opacity={d * (1 - g)} />; })}
    {segs.map(([A, B], k) => { const ang = (q() - 0.5) * 2.4, fx = (q() - 0.5) * 900, fy = 200 + q() * 500;
      const m: P2 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; const off: P2 = [fx * g, fy * g * g];
      return <g key={k} transform={`translate(${cx + off[0]},${cy + off[1]}) rotate(${ang * 60 * g} ${m[0]} ${m[1]})`} opacity={1 - g}>
        {dr(`M${A[0]},${A[1]} L${B[0]},${B[1]}`, c01(d * 1.4 - k * 0.03), GOLD, 4)}</g>; })}
    <Hero x={cx} y={170} s="$6,592,088" size={110} c={GOLD} o={d * (1 - g)} />
    <Pill x={cx + 330} y={210} s="0¢" bg={GOLD} size={32} o={d * (1 - g)} />
    <g opacity={cardE} transform={`translate(${cx},${cy + 40}) scale(${lerp(0.6, 1, cardE)})`}>
      <rect x={-170} y={-105} width={340} height={210} rx={22} fill="rgba(4,9,13,0.55)" stroke="#fff" strokeWidth={3} />
      <rect x={-170} y={-60} width={340} height={26} fill={NEG} fillOpacity={0.8} />
      {Array.from({ length: 22 }, (_, k) => <rect key={k} x={-140 + k * 12} y={40} width={k % 3 ? 4 : 7} height={40} fill="#fff" opacity={0.7} />)}
      <rect x={60} y={-14} width={86} height={44} rx={8} fill="none" stroke="#fff" strokeWidth={2.5} /><circle cx={78} cy={34} r={7} fill="#fff" /><circle cx={128} cy={34} r={7} fill="#fff" />
      <line x1={70} x2={136} y1={2} y2={2} stroke="#fff" strokeWidth={2} />
    </g>
    <Hero x={cx} y={cy + 270} s={usd(SRC.ladder[5][1])} size={110} c={NEG} o={cardE} />
    <Pill x={cx} y={cy + 330} s="3¢" bg={NEG} size={34} o={rp(t, b[1])} />
  </Svg>;
};

// ═════════ there / same / cents · the other half of the opening question: the fork, then "same strategy, same years", then the two coins.  b = [same, cents]
export const Question2: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => <Svg>
  <QSplit t={t} top={0} bot={0.25} q={1.0} years={b[0] + 1.1} coins={b[1] + 0.6} />
  <Pill x={520} y={230} s="same strategy" o={rp(t, b[0])} /><Pill x={520} y={300} s="same years" bg={C.peach} o={rp(t, b[0] + 1.1)} />
  <Pill x={520} y={370} s="a few cents" bg={NEG} o={rp(t, b[1] + 0.6)} />
</Svg>;

// ═════════ twice · every cent hurts about twice as much: 1¢ × shares = dollars lost per cent (100 QQQ vs 210 TQQQ shares, same exposure).  b = [twice]
export const CentTimes: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const rows: [string, number, string, number][] = [["QQQ", SRC.qqqShares, "#fff", 320], ["TQQQ", SRC.tqqqShares, NEG, 560]];
  const x0 = 520, k = 4.2;
  return <Svg>
    {rows.map(([tick, n, col, y], i) => { const e = rp(t, 0.15 + i * 0.45, 0.9, EIO); const cols = 35; const shown = Math.round(n * e); const h = Math.ceil(n / cols) * 18;
      return <g key={tick}>
        <Pill x={340} y={y + h / 2} s={tick} bg={i ? NEG : "#fff"} size={34} />
        {Array.from({ length: shown }, (_, j) => { const r = Math.floor(j / cols), c = j % cols; return <circle key={j} cx={x0 + c * 18} cy={y + r * 18} r={6} fill={col} opacity={0.85} />; })}
        <Lb x={x0 - 6} y={y + h + 34} s={`1¢ × ${n}`} a="start" size={30} c={W(0.8)} o={rp(t, 0.6 + i * 0.45)} />
        <Hero x={1660} y={y + h / 2 + 36} s={`$${(n / 100).toFixed(2)}`} size={110} c={col} o={rp(t, 0.8 + i * 0.45, 0.4)} />
        <rect x={x0} y={y + h + 52} width={n * k * rp(t, 0.9 + i * 0.45, 0.6, EIO)} height={12} rx={6} fill={col} opacity={0.8} />
      </g>; })}
    <Hero x={960} y={220} s="≈2×" size={130} c={NEG} o={rp(t, b[0] - 0.2, 0.4)} />
    <Lb x={1660} y={250} s="per 1¢" size={30} c={W(0.7)} o={rp(t, 0.8)} />
  </Svg>;
};

// ═════════ dead · "so is the paper a fantasy?": a heart monitor flatlines under the faded +9,350 %; on "not quite" one mint beat crosses.  b = [notquite]
export const Flatline: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const y0 = 560, x0 = 200, x1 = 1720; const sweep = (t * 520) % (x1 - x0); const beatX = x0 + (t - b[0]) * 700;
  const ecg = (x: number) => { const dx = x - beatX; if (t < b[0] || dx > 0 || dx < -220) return 0; const u = -dx; return u < 30 ? -u * 4 : u < 60 ? -120 + (u - 30) * 9 : u < 90 ? 150 - (u - 60) * 5 : 0; };
  const pts = Array.from({ length: 320 }, (_, i) => { const x = x0 + (i / 319) * (x1 - x0); return [x, y0 + ecg(x)] as P2; });
  return <Svg>
    {Array.from({ length: 17 }, (_, i) => <line key={`v${i}`} x1={x0 + i * 95} x2={x0 + i * 95} y1={300} y2={820} stroke={W(i % 4 ? 0.06 : 0.14)} />)}
    {Array.from({ length: 6 }, (_, i) => <line key={`h${i}`} x1={x0} x2={x1} y1={300 + i * 104} y2={300 + i * 104} stroke={W(i % 5 ? 0.06 : 0.14)} />)}
    <path d={pth(pts)} fill="none" stroke={t >= b[0] ? POS : NEG} strokeWidth={4} strokeLinejoin="round" />
    {t < b[0] && <circle cx={x0 + sweep} cy={y0} r={10} fill={NEG} />}
    {t >= b[0] && beatX < x1 + 200 && <circle cx={Math.min(x1, beatX)} cy={y0} r={12} fill={POS} />}
    <text x={600} y={250} textAnchor="middle" fill={GOLD} fontFamily={display} fontWeight={300} fontSize={130} letterSpacing="-0.04em" opacity={0.45 * rp(t, 0.1)}>+9,350%</text>
    <QGlyph x={1240} y={240} s={0.75} t={t} o={rp(t, 0.9) * (1 - 0.6 * rp(t, b[0], 0.4))} />
    <Pill x={1520} y={180} s="paper" o={rp(t, 0.5)} />
    <Pill x={960} y={880 - 40} s="not quite" bg={POS} o={rp(t, b[0] + 0.1)} />
  </Svg>;
};

// ═════════ walk · one version took the same two cents to the face and kept walking: a mint line, two coins hit it, it dents and keeps rising.  b = [face, walking]
export const Walker: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 220, x1 = 1700; const q = rng(88); const n = 220; const W0: number[] = []; let w = 0; for (let i = 0; i <= n; i++) { w = w * 0.9 + (q() - 0.5) * 9; W0.push(w); }
  const hitU = 0.55; const dent = rp(t, b[0], 0.3) * (1 - rp(t, b[0] + 0.4, 0.9));
  const Y = (u: number, i: number) => 760 - u * 430 + W0[i] - 46 * dent * Math.exp(-(((u - hitU) / 0.05) ** 2));
  const go = rp(t, 0, 2.6, lin) * 0.6 + 0.4 * rp(t, b[1] - 0.3, 1.1, EIO); const pts = W0.map((_, i) => [x0 + (i / n) * (x1 - x0), Y(i / n, i)] as P2);
  const head = pts[Math.min(n, Math.round(go * n))]; const hp = pts[Math.round(hitU * n)];
  return <Svg>
    <line x1={x0} x2={x1} y1={790} y2={790} stroke={W(0.3)} strokeDasharray="4 10" />
    <path d={pth(pts.slice(0, Math.max(2, Math.round(go * n) + 1)))} fill="none" stroke={POS} strokeOpacity={0.25} strokeWidth={16} strokeLinejoin="round" />
    <path d={pth(pts.slice(0, Math.max(2, Math.round(go * n) + 1)))} fill="none" stroke={POS} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={head[0]} cy={head[1]} r={13} fill={POS} /><circle cx={head[0]} cy={head[1]} r={13 + 40 * ((t * 1.3) % 1)} fill="none" stroke={POS} opacity={1 - ((t * 1.3) % 1)} strokeWidth={2} />
    <CoinDrop t={t} at={b[0]} pts={[[hp[0] - 50, hp[1]], [hp[0] + 50, hp[1] - 4]]} r={40} />
    <Pill x={hp[0]} y={hp[1] + 110} s="same 2¢ + 2¢" bg={NEG} o={rp(t, b[0] + 0.2) * (1 - rp(t, b[1], 0.4))} />
    <Pill x={Math.min(1600, head[0])} y={head[1] - 70} s="kept walking" bg={POS} o={rp(t, b[1])} />
  </Svg>;
};

export { EX, EY, yrU, smoothPath };
