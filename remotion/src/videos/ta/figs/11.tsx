// TA v1 · 11_finale — native figures (thin luminous line art; no CSS filters). Price paths, clouds and bar heights are ILLUSTRATIVE;
// every printed number comes from SRC or the narration (362, 48,000,000, 321, −1.9 / +1.9 / +0.6 / −0.2, 20%/yr, 2 weeks).
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { TEAL, LILAC } from "../../gpt2/hooks";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, Crowd, Bars362, TwinRing, rp, lerp, c01, rng, EIO, EZ, GOLD } from "../motifs";
import { TierStack, QMark } from "../story";
import { XStrike, Check } from "../../exits1/figs/10";
import { SRC } from "../data";

type P = readonly [number, number];
export const ordered = <T extends { at: number }>(id: string, s: T[]) => { s.forEach((x, i) => { if (i && !(x.at > s[i - 1].at)) throw new Error(`${id}: spec ${i} at ${x.at} not after ${s[i - 1].at}`); }); if (s[0].at !== 0) throw new Error(`${id}: first spec not at 0`); return s; };
const GA = Math.PI * (3 - Math.sqrt(5));
const fmtN = (v: number) => Math.round(v).toLocaleString("en-US");
const pct = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(1)}%`;

/** One illustrative price path (normalised to −1..1), shared by every "past prices" figure. */
export const PX = (() => { const q = rng(362); let v = 0, m = 0; const a = Array.from({ length: 220 }, () => { m = m * 0.94 + (q() - 0.5) * 0.7; v += m * 0.6 + (q() - 0.5) * 1.4; return v; });
  const lo = Math.min(...a), hi = Math.max(...a); return a.map((x) => ((x - lo) / (hi - lo)) * 2 - 1); })();
const ma = (a: number[], n: number) => a.map((_, i) => { const s = a.slice(Math.max(0, i - n + 1), i + 1); return s.reduce((p, x) => p + x, 0) / s.length; });
const pts = (a: number[], x0: number, x1: number, yc: number, amp: number, from = 0, to = a.length) =>
  a.slice(from, to).map((v, k) => [x0 + ((from + k) / (a.length - 1)) * (x1 - x0), yc - v * amp] as P);
const upto = (p: P[], e: number) => p.slice(0, Math.max(2, Math.round(p.length * c01(e))));

// ═════════ st · TIER 5 OF 5: S lit, the "?" waiting; "beats random" tag lands in the S row.  b = [beats]
export const STier: React.FC<{ t: number; b: [number] }> = ({ t, b }) =>
  <TierStack t={t} step={5}>
    <g opacity={rp(t, b[0])}><circle cx={1360} cy={250} r={10} fill={POS} /><circle cx={1360} cy={250} r={10 + 24 * ((t * 0.8) % 1)} fill="none" stroke={POS} strokeOpacity={1 - ((t * 0.8) % 1)} />
      <Pill x={1500} y={250} s="beats random" bg={POS} size={28} /></g>
  </TierStack>;

// ═════════ empty · ∅ — the S row is an empty set; on "why" a "?" grows inside the ring.  b = [why]
export const EmptySet: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const ring = rp(t, 0, 0.6, EIO); const sl = rp(t, 0.15, 0.4, EIO); const q = rp(t, b[0], 0.5);
  return <Svg>
    <TickRing x={cx} y={cy} r={300} t={t} n={120} major={10} c={W(0.45)} e={ring} />
    <Glow d={`M${cx},${cy - 210} A210,210 0 1 1 ${cx - 0.1},${cy - 210}`} c={GOLD} sw={3} e={ring} />
    <g opacity={1 - 0.75 * q}><Glow d={`M${cx - 190},${cy + 250} L${cx + 190},${cy - 250}`} c={GOLD} sw={3} e={sl} /></g>
    <circle cx={cx} cy={cy} r={58} fill="none" stroke={GOLD} strokeWidth={2.5} opacity={rp(t, 0.2) * (1 - q)} />
    <text x={cx} y={cy + 20} textAnchor="middle" fill={GOLD} fontFamily={display} fontSize={56} fontWeight={500} opacity={rp(t, 0.2) * (1 - q)}>S</text>
    <QMark t={t} at={b[0]} x={cx} y={cy} size={230} fs={false} />
    <Pill x={cx} y={845} s="S tier = ∅" bg={GOLD} size={32} o={rp(t, 0.3)} />
  </Svg>;
};

// ═════════ same · every indicator = f(past prices): the price path up to "today"; on "same" the past samples light up right→left.  b = [same]
export const PastLine: React.FC<{ t: number; b: [number] }> = ({ t, b }) => {
  const x0 = 200, x1 = 1320, yc = 470, amp = 220; const p = pts(PX.slice(0, 160), x0, x1, yc, amp);
  const d = rp(t, 0, 1.1, EIO); const s = rp(t, b[0] - 0.3, 1.2, (x) => x); const last = p[p.length - 1];
  return <Svg>
    <line x1={x1} x2={x1} y1={170} y2={790} stroke={W(0.45)} strokeDasharray="4 8" opacity={rp(t, 0.4)} />
    <Lb x={x1} y={830} s="today" size={30} c="#fff" o={rp(t, 0.5)} />
    <g opacity={rp(t, 0.7)}>{Array.from({ length: 30 }, (_, k) => <circle key={k} cx={x1 + 40 + (k % 6) * 70} cy={260 + Math.floor(k / 6) * 90} r={3} fill={W(0.25)} />)}
      <text x={x1 + 215} y={520} textAnchor="middle" fill={C.peach} fillOpacity={0.6} fontFamily={display} fontSize={150} fontWeight={300}>?</text></g>
    <Glow d={path(upto(p, d))} c={W(0.9)} sw={2.4} />
    {d >= 1 && <circle cx={last[0]} cy={last[1]} r={9} fill="#fff" />}
    {p.map((q, i) => { if (i % 8 !== 7) return null; const k = (p.length - 1 - i) / (p.length - 1); const on = c01((s - k) * 6); return on > 0 ? <g key={i} opacity={on}>
      <line x1={q[0]} x2={q[0]} y1={q[1]} y2={yc + amp + 40} stroke={GOLD} strokeOpacity={0.35} strokeDasharray="2 6" /><circle cx={q[0]} cy={q[1]} r={6} fill={GOLD} /></g> : null; })}
    <Lb x={760} y={150} s="indicator = f( pₜ , pₜ₋₁ , pₜ₋₂ , … )" size={44} c={GOLD} o={rp(t, b[0])} w={300} />
    <Pill x={760} y={845} s="past prices" bg={GOLD} size={32} o={rp(t, b[0] + 0.3)} />
  </Svg>;
};

// ═════════ ma · moving average: a sliding window rides the price; the gold average draws behind it.  b = [average, past]
export const MAFig: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 200, x1 = 1720, yc = 480, amp = 210, n = 24; const pr = pts(PX, x0, x1, yc, amp); const m = pts(ma(PX, n), x0, x1, yc, amp);
  const u = rp(t, b[0] - 0.3, 2.6, (x) => x); const i1 = Math.max(n, Math.round(lerp(n, PX.length - 1, u))); const wx0 = pr[i1 - n + 1][0], wx1 = pr[i1][0];
  const win = rp(t, b[0] - 0.4, 0.4); const lit = rp(t, b[1], 0.4);
  return <Svg>
    <Glow d={path(upto(pr, rp(t, 0, 0.8, EIO)))} c={W(0.55)} sw={1.8} />
    {win > 0 && <g opacity={win}>
      <rect x={wx0} y={190} width={wx1 - wx0} height={560} rx={10} fill={GOLD} fillOpacity={0.05 + 0.07 * lit} stroke={GOLD} strokeOpacity={0.6} strokeWidth={1.5} strokeDasharray="4 6" />
      {pr.slice(i1 - n + 1, i1 + 1).map((q, k) => k % 3 === 0 ? <circle key={k} cx={q[0]} cy={q[1]} r={4} fill={GOLD} opacity={0.5 + 0.5 * lit} /> : null)}
      <path d={`M${wx0},770 L${wx1},770 M${wx0},760 L${wx0},780 M${wx1},760 L${wx1},780`} stroke={GOLD} strokeWidth={2} />
      <Lb x={(wx0 + wx1) / 2} y={815} s="n" size={32} c={GOLD} /></g>}
    <Glow d={path(m.slice(n - 1, Math.max(n + 1, i1 + 1)))} c={GOLD} sw={3.2} o={win} />
    <Lb x={960} y={130} s="MA = ( p₁ + p₂ + … + pₙ ) / n" size={46} c="#fff" w={300} o={rp(t, b[0])} />
    <Pill x={1560} y={860} s="past prices" bg={GOLD} size={30} o={lit} />
    <Pill x={360} y={860} s="moving average" size={30} o={rp(t, 0.2)} />
  </Svg>;
};

// ═════════ macd · two averages (fast gold, slow lilac) and their difference as stems.  b = [difference, two, past]
export const MACDFig: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const x0 = 200, x1 = 1720, yc = 400, amp = 170; const f = ma(PX, 10), s = ma(PX, 34); const fp = pts(f, x0, x1, yc, amp), sp = pts(s, x0, x1, yc, amp);
  const d = rp(t, 0.05, 1.0, EIO); const st = rp(t, b[0] - 0.2, 1.4, (x) => x); const by = 720, K = 260;
  const ix = 150; const two = rp(t, b[1], 0.5);
  return <Svg>
    <Glow d={path(upto(pts(PX, x0, x1, yc, amp), d))} c={W(0.3)} sw={1.4} />
    <Glow d={path(upto(fp, d))} c={GOLD} sw={2.6} /><Glow d={path(upto(sp, d))} c={LILAC} sw={2.6} />
    <Lb x={x0 - 10} y={fp[0][1] - 30} s="fast" size={28} c={GOLD} a="start" o={d} /><Lb x={x0 - 10} y={sp[0][1] + 50} s="slow" size={28} c={LILAC} a="start" o={d} />
    <line x1={x0} x2={x1} y1={by} y2={by} stroke={W(0.4)} opacity={rp(t, b[0] - 0.3)} />
    {f.map((v, i) => { if (i % 3 || i / (f.length - 1) > st) return null; const x = x0 + (i / (f.length - 1)) * (x1 - x0); const h = (v - s[i]) * K; return <line key={i} x1={x} x2={x} y1={by} y2={by - h} stroke={h >= 0 ? POS : NEG} strokeWidth={3} strokeLinecap="round" opacity={0.85} />; })}
    {two > 0 && <g opacity={two}><line x1={fp[ix][0]} x2={fp[ix][0]} y1={fp[ix][1]} y2={sp[ix][1]} stroke="#fff" strokeWidth={2.5} />
      <circle cx={fp[ix][0]} cy={fp[ix][1]} r={8} fill={GOLD} /><circle cx={sp[ix][0]} cy={sp[ix][1]} r={8} fill={LILAC} /></g>}
    <Lb x={960} y={130} s="MACD = MA fast − MA slow" size={46} c="#fff" w={300} o={rp(t, b[0])} />
    <Pill x={1560} y={860} s="past prices" bg={GOLD} size={30} o={rp(t, b[2])} />
  </Svg>;
};

// ═════════ osc · RSI / stochastic / Williams / CCI: where today sits inside the recent high–low band; a 0–100 gauge needle.
//   b = [rsi, stochastic, williams, cci, where, recent]
export const OscFig: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const x0 = 180, x1 = 1120, yc = 500, amp = 200, n = 30; const a = PX.slice(80, 190); const p = pts(a, x0, x1, yc, amp);
  const hi = a.map((_, i) => Math.max(...a.slice(Math.max(0, i - n + 1), i + 1))), lo = a.map((_, i) => Math.min(...a.slice(Math.max(0, i - n + 1), i + 1)));
  const hp = pts(hi, x0, x1, yc, amp), lp = pts(lo, x0, x1, yc, amp); const d = rp(t, 0, 0.9, EIO); const L = a.length - 1;
  const pos = (a[L] - lo[L]) / (hi[L] - lo[L]); const wh = rp(t, b[4], 0.5); const rc = rp(t, b[5], 0.5);
  const gx = 1500, gy = 560, R = 220; const nd = lerp(0.5, pos, rp(t, b[4], 1.0, EIO)) + 0.02 * Math.sin(t * 3) * (1 - wh); const an = Math.PI * (1 - nd);
  const names: [string, string][] = [["RSI", GOLD], ["stochastic", TEAL], ["Williams %R", LILAC], ["CCI", C.peach]];
  return <Svg>
    {names.map(([s, c], k) => <Pill key={s} x={[330, 640, 990, 1290][k]} y={150} s={s} bg={c} size={30} o={rp(t, b[k] - 0.1)} />)}
    <path d={`${path(upto(hp, d))} ${path([...upto(lp, d)].reverse()).replace("M", "L")} Z`} fill={TEAL} fillOpacity={0.06} />
    <Glow d={path(upto(hp, d))} c={TEAL} sw={1.6} o={0.8} /><Glow d={path(upto(lp, d))} c={TEAL} sw={1.6} o={0.8} />
    <Glow d={path(upto(p, d))} c={W(0.9)} sw={2.4} />
    <Lb x={x1 + 20} y={hp[L][1] + 8} s="high" size={28} c={TEAL} a="start" o={d} /><Lb x={x1 + 20} y={lp[L][1] + 8} s="low" size={28} c={TEAL} a="start" o={d} />
    {rc > 0 && <rect x={p[L - n + 1][0]} y={200} width={p[L][0] - p[L - n + 1][0]} height={560} rx={10} fill="none" stroke={GOLD} strokeDasharray="4 6" strokeWidth={1.5} opacity={rc} />}
    {rc > 0 && <Lb x={(p[L - n + 1][0] + p[L][0]) / 2} y={800} s="recent" size={30} c={GOLD} o={rc} />}
    {wh > 0 && <g opacity={wh}><line x1={p[L][0]} x2={p[L][0]} y1={hp[L][1]} y2={lp[L][1]} stroke={GOLD} strokeWidth={2} />
      <circle cx={p[L][0]} cy={p[L][1]} r={12} fill={GOLD} /><circle cx={p[L][0]} cy={p[L][1]} r={12 + 30 * ((t * 1.1) % 1)} fill="none" stroke={GOLD} opacity={1 - ((t * 1.1) % 1)} /></g>}
    <g opacity={rp(t, 0.3)}>
      {Array.from({ length: 41 }, (_, k) => { const q = Math.PI * (1 - k / 40); const L2 = k % 10 === 0 ? 22 : 10; return <line key={k} x1={gx + Math.cos(q) * R} y1={gy - Math.sin(q) * R} x2={gx + Math.cos(q) * (R + L2)} y2={gy - Math.sin(q) * (R + L2)} stroke={W(0.6)} strokeWidth={k % 10 ? 1 : 2} />; })}
      <path d={`M${gx - R},${gy} A${R},${R} 0 0 1 ${gx + R},${gy}`} fill="none" stroke={W(0.35)} strokeWidth={1.5} />
      <path d={`M${gx - R * 0.8},${gy} A${R * 0.8},${R * 0.8} 0 0 1 ${gx - R * 0.8 * Math.cos(Math.PI * 0.3)},${gy - R * 0.8 * Math.sin(Math.PI * 0.3)}`} fill="none" stroke={POS} strokeWidth={3} />
      <path d={`M${gx + R * 0.8 * Math.cos(Math.PI * 0.3)},${gy - R * 0.8 * Math.sin(Math.PI * 0.3)} A${R * 0.8},${R * 0.8} 0 0 1 ${gx + R * 0.8},${gy}`} fill="none" stroke={NEG} strokeWidth={3} />
      <Lb x={gx - R - 10} y={gy + 50} s="0" size={30} c={W(0.8)} /><Lb x={gx + R + 10} y={gy + 50} s="100" size={30} c={W(0.8)} />
      <line x1={gx} y1={gy} x2={gx + Math.cos(an) * R * 0.92} y2={gy - Math.sin(an) * R * 0.92} stroke={GOLD} strokeWidth={4} strokeLinecap="round" /><circle cx={gx} cy={gy} r={10} fill={GOLD} />
    </g>
    <Lb x={gx} y={gy + 130} s="( p − low ) / ( high − low )" size={34} c="#fff" o={wh} />
  </Svg>;
};

// ═════════ opin · 362 signals as a golden-angle sunflower; counter lands on "sixty-two"; on "opinions" each dot grows an arrow → the future, struck.
//   b = [land, signals, opinions, future]
const SUN = (cx: number, cy: number, s = 13) => Array.from({ length: SRC.signals }, (_, i) => { const r = s * Math.sqrt(i + 0.5), a = i * GA; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as P; });
export const Opinions362: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const S = SUN(700, 470); const n = Math.round(count(t, 0.15, b[0] - 0.15, SRC.signals)); const ar = rp(t, b[2], 0.6, EIO); const fu = rp(t, b[3], 0.5);
  return <Svg>
    {S.slice(0, n).map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={4} fill={i % 7 === 0 ? GOLD : W(0.75)} />
      {ar > 0 && i % 3 === 0 && <line x1={x + 6} x2={x + 6 + 22 * ar} y1={y} y2={y} stroke={W(0.5)} strokeWidth={1.4} />}</g>)}
    <circle cx={700} cy={470} r={265} fill="none" stroke={W(0.2)} strokeDasharray="2 8" />
    <Big x={1430} y={470} s={fmtN(n)} size={160} c="#fff" />
    <Lb x={1430} y={540} s="signals" size={34} c={W(0.8)} o={rp(t, b[1])} />
    {ar > 0 && <g opacity={ar}><path d={`M1080,${680} L${lerp(1080, 1700, ar)},680`} stroke={W(0.6)} strokeWidth={2.5} /><path d={`M${lerp(1080, 1700, ar) - 18},666 L${lerp(1080, 1700, ar)},680 L${lerp(1080, 1700, ar) - 18},694`} fill="none" stroke={W(0.6)} strokeWidth={2.5} /></g>}
    <Pill x={1430} y={760} s="future" bg={C.peach} size={34} o={fu} />
    {fu > 0 && <line x1={1345} x2={lerp(1345, 1515, rp(t, b[3] + 0.25, 0.3))} y1={760} y2={760} stroke={NEG} strokeWidth={6} strokeLinecap="round" />}
  </Svg>;
};

// ═════════ past / costume · the 362 dots collapse onto a few orbits (MA · MACD · RSI · range); then each dot wears a different costume.
//   b = [few, past, costume, costumes]
const ORB = [{ r: 95, c: GOLD, s: "MA", v: 0.35 }, { r: 175, c: LILAC, s: "MACD", v: -0.26 }, { r: 255, c: TEAL, s: "RSI", v: 0.2 }, { r: 335, c: C.peach, s: "range", v: -0.15 }];
const Shape: React.FC<{ k: number; x: number; y: number; s: number; c: string }> = ({ k, x, y, s, c }) => {
  switch (k % 6) {
    case 0: return <circle cx={x} cy={y} r={s} fill="none" stroke={c} strokeWidth={1.6} />;
    case 1: return <rect x={x - s} y={y - s} width={s * 2} height={s * 2} fill="none" stroke={c} strokeWidth={1.6} />;
    case 2: return <path d={`M${x},${y - s * 1.2} L${x + s * 1.1},${y + s * 0.8} L${x - s * 1.1},${y + s * 0.8} Z`} fill="none" stroke={c} strokeWidth={1.6} />;
    case 3: return <path d={`M${x},${y - s * 1.2} L${x + s * 1.2},${y} L${x},${y + s * 1.2} L${x - s * 1.2},${y} Z`} fill="none" stroke={c} strokeWidth={1.6} />;
    case 4: return <path d={`M${x - s},${y - s} L${x + s},${y + s} M${x + s},${y - s} L${x - s},${y + s}`} stroke={c} strokeWidth={1.6} />;
    default: return <path d={`M${x - s * 1.2},${y} L${x + s * 1.2},${y} M${x},${y - s * 1.2} L${x},${y + s * 1.2}`} stroke={c} strokeWidth={1.6} />;
  }
};
export const Costumes: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 470; const S = SUN(cx, cy, 13); const m = rp(t, b[0] - 0.2, 1.3, EIO); const cs = rp(t, b[2], 0.8); const pa = rp(t, b[1], 0.5);
  return <Svg>
    {ORB.map((o, j) => <circle key={j} cx={cx} cy={cy} r={o.r} fill="none" stroke={o.c} strokeOpacity={0.45 * m} strokeWidth={1.4} strokeDasharray="3 7" />)}
    {S.map(([x, y], i) => { const j = i % 4; const o = ORB[j]; const k = Math.floor(i / 4); const nj = Math.ceil(SRC.signals / 4); const a = (k / nj) * Math.PI * 2 + t * o.v + j;
      const tx = cx + Math.cos(a) * o.r, ty = cy + Math.sin(a) * o.r; const X = lerp(x, tx, m), Y = lerp(y, ty, m); const col = m > 0.5 ? o.c : W(0.75);
      return cs > 0.02 ? <g key={i} opacity={cs}><Shape k={i * 7 + (i >> 2)} x={X} y={Y} s={4 + 2 * cs} c={col} /></g> : <circle key={i} cx={X} cy={Y} r={3.6} fill={col} />; })}
    {ORB.map((o, j) => { const ly = cy + (j - 1.5) * 64; const dy = ly - cy; const ox = cx - Math.sqrt(Math.max(0, o.r * o.r - dy * dy)); const lo = rp(t, b[0] + 0.5 + j * 0.15) * (1 - cs * 0.85);
      return <g key={j} opacity={lo}><line x1={430} x2={ox - 8} y1={ly} y2={ly} stroke={o.c} strokeOpacity={0.5} strokeDasharray="2 5" /><circle cx={ox} cy={ly} r={5} fill={o.c} /><Pill x={360} y={ly} s={o.s} bg={o.c} size={28} /></g>; })}
    <Pill x={cx} y={60 + 30} s="a few · the past" bg={GOLD} size={30} o={pa * (1 - rp(t, b[3] - 0.3, 0.3))} />
    <g opacity={rp(t, b[3] - 0.1)}><Big x={1640} y={500} s={fmtN(SRC.signals)} size={120} c="#fff" /><Pill x={1640} y={580} s="costumes" bg={C.peach} size={32} /></g>
  </Svg>;
};

// ═════════ top / bot / both · Bars362 grows; its winning tail (top) and losing tail (bottom) light up and both feed the SAME crowd.
//   b = [top, bottom, same, sides]
export const TopBottom: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const tp = rp(t, b[0], 0.5), bt = rp(t, b[1], 0.5), sm = rp(t, b[2] - 0.1, 0.8, EIO), sd = rp(t, b[3], 0.6);
  const y = 560, h = 300;
  return <Svg>
    <Bars362 t={t} e={rp(t, 0, 0.9, (x) => x)} y={y} h={h} dim={0.6} hl={b[0]} />
    {tp > 0 && <g opacity={tp}><rect x={1700} y={y - 190} width={56} height={200} rx={10} fill="none" stroke={POS} strokeWidth={2.5} /><Lb x={1728} y={y + 60} s="top" size={30} c={POS} /></g>}
    {bt > 0 && <g opacity={bt}><rect x={166} y={y - 10} width={56} height={200} rx={10} fill="none" stroke={NEG} strokeWidth={2.5} /><Lb x={194} y={y - 30} s="bottom" size={30} c={NEG} /></g>}
    {sm > 0 && <g>{dr(`M194,${y + 190} C194,${y + 300} 700,260 880,230`, sm, NEG, 2.5, { strokeDasharray: "5 7" })}{dr(`M1728,${y - 190} C1728,${y - 330} 1220,190 1040,220`, sm, POS, 2.5, { strokeDasharray: "5 7" })}</g>}
    <g opacity={sm} transform="translate(960,215) scale(0.6)"><Crowd x={0} y={0} t={t - b[2]} rush={0.1} mir={sd > 0 ? b[3] - b[2] : -1} /></g>
    {sd > 0 && <><Pill x={480} y={150} s="chase" bg={NEG} size={30} o={sd} /><Pill x={1440} y={150} s="fade" bg={POS} size={30} o={sd} /></>}
  </Svg>;
};

// ═════════ crowd / pun · the crowd chasing a stock after it moved; punished (the give-back).  b = [crowd, chasing, moved, punished]
export const CrowdChase: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => <Svg>
  <Crowd x={960} y={470} w={1300} h={420} t={t} e={rp(t, 0, 0.8, EIO)} rush={b[1]} fall={b[3] - 0.1} />
  <Pill x={360} y={250} s="the crowd" bg={NEG} size={32} o={rp(t, b[0])} />
  <Pill x={1000} y={170} s="already moved" bg={GOLD} size={30} o={rp(t, b[2]) * (1 - rp(t, b[3], 0.3))} />
  <Pill x={1400} y={800} s="punished" bg={NEG} size={32} o={rp(t, b[3] + 0.3)} />
</Svg>;

// ═════════ tik / lost · the setup half of trading TikTok is built on (a thin phone frame around the crowd) — lost to random: −1.9%.  b = [setup, lost, random]
export const PhoneLost: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const e = rp(t, 0, 0.6, EIO); const ls = rp(t, b[1], 0.5);
  return <Svg>
    <g opacity={e}><rect x={500} y={150} width={400} height={700} rx={56} fill="rgba(4,9,13,0.5)" stroke={W(0.75)} strokeWidth={2.5} />
      <rect x={650} y={175} width={100} height={14} rx={7} fill="none" stroke={W(0.5)} strokeWidth={1.5} />
      <circle cx={700} cy={815} r={14} fill="none" stroke={W(0.5)} strokeWidth={1.5} />
      <g transform="translate(690,440) scale(0.32)"><Crowd x={0} y={0} t={t} rush={0.2} fall={b[1] - 0.2} /></g>
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(860,${560 + k * 70})`}><circle r={18} fill="none" stroke={W(0.5)} strokeWidth={1.5} /></g>)}</g>
    <Pill x={700} y={110} s="gap and go" bg={GOLD} size={30} o={rp(t, b[0])} />
    <g opacity={ls}><Big x={1360} y={470} s={pct(SRC.fTier.gap8)} size={150} c={NEG} /><Pill x={1360} y={580} s="lost to random" bg={NEG} size={32} /></g>
    <g opacity={rp(t, b[2])}><circle cx={1360} cy={720} r={12} fill={POS} /><circle cx={1360} cy={720} r={12 + 40 * ((t * 0.7) % 1)} fill="none" stroke={POS} opacity={1 - ((t * 0.7) % 1)} /><Lb x={1360} y={790} s="random" size={30} c={POS} /></g>
  </Svg>;
};

// ═════════ mir / fee · its mirror image (mint) beat random +1.9% … +0.6% after costs … the borrow fee (20%/yr) eats it → −0.2%.
//   b = [beat, until, borrow, fee]
export const MirrorFee: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const bx = 1460, by = 590, K = 120; const v = t < b[1] ? SRC.aTier.shortGap8 : t < b[3] ? SRC.costs.afterCosts : SRC.costs.afterBorrow;
  const from = t < b[1] ? 0 : t < b[3] ? SRC.aTier.shortGap8 : SRC.costs.afterCosts; const t0 = t < b[1] ? b[0] - 0.3 : t < b[3] ? b[1] : b[3];
  const hv = lerp(from, v, rp(t, t0, 0.5, EIO)); const showBar = rp(t, b[0] - 0.3, 0.3); const ring = rp(t, b[2], 1.0, EIO); const col = hv >= 0 ? POS : NEG;
  return <Svg>
    <Crowd x={680} y={400} w={1000} h={380} t={t + 2} rush={0} fall={0} mir={0} />
    <Pill x={680} y={840} s="mirror · the fade" bg={POS} size={30} o={rp(t, 0.3)} />
    <g opacity={showBar}>
      <line x1={bx - 120} x2={bx + 120} y1={by} y2={by} stroke={W(0.5)} strokeWidth={1.5} /><Lb x={bx + 140} y={by + 9} s="0" size={26} c={W(0.7)} a="start" />
      <rect x={bx - 40} y={hv >= 0 ? by - hv * K : by} width={80} height={Math.max(2, Math.abs(hv) * K)} rx={8} fill={col} fillOpacity={0.18} stroke={col} strokeWidth={2.5} />
      <Big x={bx} y={240} s={pct(v)} size={120} c={v >= 0 ? POS : NEG} />
    </g>
    {ring > 0 && <g><circle cx={bx} cy={by - 60} r={170} fill="none" stroke={NEG} strokeWidth={3} pathLength={1} strokeDasharray={`${ring} 1`} transform={`rotate(-90 ${bx} ${by - 60})`} />
      {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2 - Math.PI / 2 + t * 0.6; return k / 24 <= ring ? <line key={k} x1={bx + Math.cos(a) * 178} y1={by - 60 + Math.sin(a) * 178} x2={bx + Math.cos(a) * 192} y2={by - 60 + Math.sin(a) * 192} stroke={NEG} strokeWidth={2} /> : null; })}</g>}
    <Pill x={bx} y={800} s="after costs" size={28} o={rp(t, b[1]) * (1 - rp(t, b[2], 0.3))} />
    <Pill x={bx} y={800} s={`borrow ${SRC.costs.borrowPct}%/yr`} bg={NEG} size={30} o={rp(t, b[2])} />
  </Svg>;
};

// ═════════ twin · the random twin returns (no course, no opinion).  b = [random, course, opinion]
export const TwinBack: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => <Svg>
  <TwinRing x={960} y={450} r={300} t={t} e={rp(t, 0, 0.8)} twin={b[0]} link={b[0] + 0.6} />
  <Pill x={960} y={840} s="random stock" bg={POS} size={32} o={rp(t, b[0] + 0.2)} />
  <Pill x={370} y={300} s="no course" size={30} o={rp(t, b[1])} />
  <Pill x={1550} y={300} s="no opinion" size={30} o={rp(t, b[2])} />
</Svg>;

// ═════════ tied · about as well as almost everything else: gold and mint curves nearly overlap (≈); faint grey curves behind.  b = [about, everything]
export const Tied: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 220, x1 = 1700, yc = 500, amp = 230; const base = ma(PX, 6);
  const mk = (seed: number, sd: number) => { const q = rng(seed); let w = 0; return base.map((v) => { w = w * 0.9 + (q() - 0.5) * sd; return v + w; }); };
  const gold = pts(mk(3, 0.05), x0, x1, yc, amp), mint = pts(mk(9, 0.05), x0, x1, yc, amp); const d = rp(t, 0, 1.0, EIO); const ev = rp(t, b[1], 0.8);
  return <Svg>
    {ev > 0 && Array.from({ length: 10 }, (_, k) => <Glow key={k} d={path(upto(pts(mk(40 + k, 0.12), x0, x1, yc, amp), ev))} c={W(0.35)} sw={1.2} o={0.6} />)}
    <Glow d={path(upto(gold, d))} c={GOLD} sw={2.6} /><Glow d={path(upto(mint, d))} c={POS} sw={2.6} />
    <Big x={960} y={250} s="≈" size={160} c="#fff" o={rp(t, b[0] - 0.1, 0.3)} />
    <Pill x={520} y={830} s="indicator" bg={GOLD} size={30} o={d} /><Pill x={1400} y={830} s="random stock" bg={POS} size={30} o={d} />
  </Svg>;
};

// ═════════ rule / stamp · a seal ring hovers, then STAMPS on {stamp}; the coral crowd rushes in and becomes the indicator's line.
//   b = [stamp, crowd, is]
export const Seal: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const hv = rp(t, 0, 0.6); const hit = c01((t - b[0]) / 0.16); const sc = t < b[0] ? 1.28 + 0.02 * Math.sin(t * 4) : lerp(1.28, 1, hit * hit);
  const sh = t > b[0] && t < b[0] + 0.35 ? Math.sin((t - b[0]) * 60) * 6 * (1 - (t - b[0]) / 0.35) : 0; const op = t < b[0] ? 0.35 * hv : 1;
  const cr = rp(t, b[1] - 0.2, 0.4); const land = rp(t, b[2] - 0.1, 0.9, EIO); const R = rng(21);
  const curve = Array.from({ length: 48 }, (_, k) => { const u = k / 47; return [cx - 170 + u * 340, cy - 30 - Math.sin(u * Math.PI * 2.2) * 55 - u * 20] as P; });
  const dots = curve.map((q, k) => { const a = R() * Math.PI * 2, r = 380 + R() * 120; return { sx: cx + Math.cos(a) * r, sy: cy + Math.sin(a) * r * 0.9, q, ph: R() * 6, k }; });
  return <Svg>
    {t > b[0] && [0, 1, 2].map((k) => { const ph = rp(t, b[0] + k * 0.1, 0.9, EZ); return ph > 0 && ph < 1 ? <circle key={k} cx={cx} cy={cy} r={280 + ph * 260} fill="none" stroke={k ? W(0.5) : C.peach} strokeOpacity={0.6 * (1 - ph)} strokeWidth={3 - k * 0.8} /> : null; })}
    <g transform={`translate(${cx + sh},${cy}) scale(${sc}) translate(${-cx},${-cy})`} opacity={op}>
      <TickRing x={cx} y={cy} r={280} t={t} n={96} major={8} c={C.peach} spin={1.5} />
      <circle cx={cx} cy={cy} r={250} fill="rgba(4,9,13,0.45)" stroke={C.peach} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={232} fill="none" stroke={C.peach} strokeWidth={1.2} strokeDasharray="2 6" />
      <Glow d={path(curve)} c={GOLD} sw={2.6} o={1 - land} />
      <text x={cx} y={cy + 125} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={500} letterSpacing="0.14em">IT IS THE CROWD</text>
    </g>
    {cr > 0 && dots.map((d, i) => { const k = rp(t, b[1] + (i % 12) * 0.03, 1.0, EIO); const jx = Math.cos(t * 3 + d.ph) * 14 * (1 - land), jy = Math.sin(t * 2.5 + d.ph) * 10 * (1 - land);
      const ax = lerp(cx + (d.sx - cx) * 0.78, d.q[0], land), ay = lerp(cy + (d.sy - cy) * 0.78, d.q[1], land);
      return <circle key={i} cx={lerp(d.sx, ax, k) + jx} cy={lerp(d.sy, ay, k) + jy} r={4.5} fill={NEG} opacity={cr} />; })}
  </Svg>;
};

// ═════════ hold · I held every trade two weeks: a ring of 10 trading-day ticks fills.  b = [every, two]
export const Hold2w: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450, R = 260; const fill = rp(t, 0.2, 1.4, (x) => x);
  return <Svg>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.2)} strokeWidth={1.5} />
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={GOLD} strokeWidth={4} pathLength={1} strokeDasharray={`${fill} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
    {Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2 - Math.PI / 2; const on = fill * 10 >= k + 0.5; return <g key={k}>
      <line x1={cx + Math.cos(a) * (R - 24)} y1={cy + Math.sin(a) * (R - 24)} x2={cx + Math.cos(a) * (R + 24)} y2={cy + Math.sin(a) * (R + 24)} stroke={on ? GOLD : W(0.4)} strokeWidth={on ? 3 : 1.5} />
      <circle cx={cx + Math.cos(a) * (R + 52)} cy={cy + Math.sin(a) * (R + 52)} r={6} fill={on ? GOLD : "none"} stroke={GOLD} strokeOpacity={0.6} /></g>; })}
    <Big x={cx} y={cy + 60} s={`${SRC.holdWeeks}`} size={200} c="#fff" o={rp(t, b[1] - 0.15, 0.3)} />
    <Lb x={cx} y={cy + 125} s="weeks" size={36} c={GOLD} o={rp(t, b[1])} />
    <Pill x={cx} y={845} s="every trade" size={30} o={rp(t, b[0])} />
  </Svg>;
};

// ═════════ wk / mo · does the ranking repeat? 1 week later: lines mostly level (weak); 1 month later: scrambled (gone).  b = [weak, repeat, month, gone]
const PW = [1, 0, 2, 4, 3, 5, 7, 6, 9, 8, 11, 10], PM = [7, 2, 10, 0, 5, 11, 3, 9, 1, 6, 4, 8];
export const RankRepeat: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const xl = 620, xr = 1300, y0 = 230, dy = 46; const e = rp(t, 0, 0.8, EIO); const mo = rp(t, b[2], 1.0, EIO);
  return <Svg>
    <Lb x={xl} y={175} s="rank today" size={30} c="#fff" o={e} />
    <Lb x={xr} y={175} s="1 week later" size={30} c={GOLD} o={e * (1 - mo)} /><Lb x={xr} y={175} s="1 month later" size={30} c={C.peach} o={mo} />
    {Array.from({ length: 12 }, (_, i) => { const yl = y0 + i * dy, yr = y0 + lerp(PW[i], PM[i], mo) * dy; const lev = Math.abs(yr - yl) < dy * 1.2;
      return <g key={i} opacity={rp(t, i * 0.04, 0.4)}>
        <circle cx={xl} cy={yl} r={8} fill={W(0.85)} /><circle cx={xr} cy={y0 + i * dy} r={8} fill="none" stroke={W(0.6)} strokeWidth={1.6} />
        <line x1={xl + 12} x2={lerp(xl + 12, xr - 12, e)} y1={yl} y2={lerp(yl, yr, e)} stroke={lev ? POS : NEG} strokeOpacity={0.75} strokeWidth={2} />
        <Lb x={xl - 40} y={yl + 9} s={`${i + 1}`} size={26} c={W(0.6)} a="end" /></g>; })}
    <Pill x={1620} y={470} s="weak repeat" bg={POS} size={30} o={rp(t, b[0]) * (1 - rp(t, b[2], 0.3))} />
    <Pill x={1620} y={470} s="gone" bg={NEG} size={34} o={rp(t, b[3])} />
  </Svg>;
};

// ═════════ daily / combo · the limits: daily ✓, single US stocks ✓, intraday ✗, futures ✗, combinations ✗.  b = [daily, us, intraday, futures, combos]
export const Limits5: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const r = 100, y = 440;
  const I: { x: number; lab: string; at: number; ok: boolean; g: React.ReactNode }[] = [
    { x: 300, lab: "daily", at: b[0], ok: true, g: <g>{[-40, 0, 40].map((dx, k) => <g key={k}><line x1={dx} x2={dx} y1={-46 + k * 8} y2={40 - k * 6} stroke="#fff" strokeWidth={2} /><rect x={dx - 11} y={-28 + k * 10} width={22} height={40 - k * 6} fill="none" stroke={k === 1 ? NEG : POS} strokeWidth={2.2} /></g>)}</g> },
    { x: 630, lab: "single US stocks", at: b[1], ok: true, g: <g>{Array.from({ length: 5 }, (_, k) => <line key={k} x1={-50} x2={50} y1={-34 + k * 17} y2={-34 + k * 17} stroke={k % 2 ? W(0.5) : "#fff"} strokeWidth={2.5} />)}<rect x={-50} y={-42} width={42} height={34} fill="rgba(4,9,13,0.9)" stroke="#fff" strokeWidth={2} /></g> },
    { x: 960, lab: "intraday", at: b[2], ok: false, g: <g>{Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return <line key={k} x1={Math.cos(a) * 44} y1={Math.sin(a) * 44} x2={Math.cos(a) * 54} y2={Math.sin(a) * 54} stroke="#fff" strokeWidth={2} />; })}<line x1={0} y1={0} x2={Math.sin(t * 2) * 36} y2={-Math.cos(t * 2) * 36} stroke={GOLD} strokeWidth={3} /><line x1={0} y1={0} x2={22} y2={10} stroke="#fff" strokeWidth={3} /></g> },
    { x: 1290, lab: "futures", at: b[3], ok: false, g: <g><path d="M-55,25 C-25,-40 15,-40 55,-20" fill="none" stroke={GOLD} strokeWidth={3} /><line x1={40} x2={40} y1={-48} y2={42} stroke={W(0.6)} strokeDasharray="3 5" /><circle cx={40} cy={-24} r={6} fill={GOLD} /></g> },
    { x: 1620, lab: "combinations", at: b[4], ok: false, g: <g>{[-22, 0, 22].map((dy, k) => <path key={k} d={`M-55,${dy} C-20,${dy - 26} 20,${dy + 26} 55,${dy}`} fill="none" stroke={[GOLD, LILAC, TEAL][k]} strokeWidth={2.4} />)}<text x={0} y={-48} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={30}>+</text></g> },
  ];
  return <Svg>
    {I.map((c, i) => { const e = rp(t, c.at - 0.3, 0.45); if (e <= 0) return null; const mk = rp(t, c.at, 0.4);
      return <g key={i} opacity={e}>
        <circle cx={c.x} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={mk > 0 ? (c.ok ? POS : NEG) : W(0.4)} strokeWidth={mk > 0 ? 2.5 : 1.5} />
        <circle cx={c.x} cy={y} r={r + 16} fill="none" stroke={W(0.15)} strokeDasharray="2 7" transform={`rotate(${t * 8} ${c.x} ${y})`} />
        <g transform={`translate(${c.x},${y})`} opacity={!c.ok && mk > 0 ? 0.45 : 1}>{c.g}</g>
        <Lb x={c.x} y={y + r + 60} s={c.lab} size={30} c="#fff" />
        {c.ok ? <Check e={mk} x={c.x + r * 0.72} y={y - r * 0.72} /> : <XStrike t={t} at={c.at} x={c.x} y={y} s={62} sw={6} />}
      </g>; })}
  </Svg>;
};

// ═════════ committee · three indicators that don't work overlap (Venn) — not diversification; they sit round a table: a committee.
//   b = [three, dont, diversification, committee]
export const Committee: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cm = rp(t, b[3] - 0.2, 0.9, EIO); const bad = rp(t, b[1], 0.5);
  const V: P[] = [[960, 330], [830, 540], [1090, 540]]; const T: P[] = [0, 1, 2].map((k) => { const a = -Math.PI / 2 + (k / 3) * Math.PI * 2; return [960 + Math.cos(a) * 270, 460 + Math.sin(a) * 270] as P; });
  const cols = [GOLD, LILAC, TEAL];
  const glyph = (k: number) => k === 0 ? <path d="M-60,10 C-30,-30 0,30 60,-14" fill="none" stroke={cols[0]} strokeWidth={2.5} /> : k === 1 ? <g>{[-40, -20, 0, 20, 40].map((x, j) => <line key={j} x1={x} x2={x} y1={0} y2={[-24, -12, 8, 20, 10][j]} stroke={j < 2 ? POS : NEG} strokeWidth={4} strokeLinecap="round" />)}</g>
    : <g><line x1={-55} x2={55} y1={-22} y2={-22} stroke={W(0.5)} strokeDasharray="3 5" /><line x1={-55} x2={55} y1={22} y2={22} stroke={W(0.5)} strokeDasharray="3 5" /><path d="M-55,8 L-25,-30 L5,20 L35,-12 L55,0" fill="none" stroke={cols[2]} strokeWidth={2.5} /></g>;
  return <Svg>
    {cm > 0 && <g opacity={cm}><circle cx={960} cy={460} r={130} fill="none" stroke={C.peach} strokeWidth={2.5} /><circle cx={960} cy={460} r={110} fill="none" stroke={C.peach} strokeOpacity={0.4} strokeDasharray="2 7" />
      <path d="M925,470 L985,410 M975,400 L1000,425 M995,435 L1010,450" stroke={C.peach} strokeWidth={5} strokeLinecap="round" /></g>}
    {[0, 1, 2].map((k) => { const e = rp(t, b[0] + k * 0.15, 0.5, EIO); const x = lerp(V[k][0], T[k][0], cm), y = lerp(V[k][1], T[k][1], cm); const r = lerp(170, 105, cm);
      return <g key={k} opacity={e}><circle cx={x} cy={y} r={r * e} fill={cols[k]} fillOpacity={0.04} stroke={bad > 0.5 ? NEG : cols[k]} strokeWidth={2.4} />
        <g transform={`translate(${x},${y + (cm > 0 ? 0 : [-50, 30, 30][k])}) scale(${lerp(1, 0.8, cm)})`}>{glyph(k)}</g>
        {bad > 0 && <XStrike t={t} at={b[1] + k * 0.12} x={x + r * 0.7} y={y - r * 0.7} s={16} sw={4} />}</g>; })}
    <g opacity={rp(t, b[2]) * (1 - rp(t, b[3] - 0.5, 0.3))}><Pill x={960} y={830} s="diversification" size={32} /><line x1={800} x2={lerp(800, 1120, rp(t, b[2] + 0.35, 0.35))} y1={830} y2={830} stroke={NEG} strokeWidth={6} strokeLinecap="round" /></g>
    <Pill x={960} y={830} s="committee" bg={C.peach} size={36} o={rp(t, b[3])} />
  </Svg>;
};

// ═════════ tries · good stocks vs random ones: two overlapping clouds; then 48,000,000 tries lands on "forty-eight".  b = [good, random, land, tries]
const CLOUD = (seed: number) => { const q = rng(seed); return Array.from({ length: 130 }, () => { const u = Math.max(1e-6, q()), v = q(); const r = Math.sqrt(-2 * Math.log(u)); return [r * Math.cos(2 * Math.PI * v), r * Math.sin(2 * Math.PI * v)] as P; }); };
const CG = CLOUD(17), CM = CLOUD(29);
export const Tries48: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const st = b[2] - 0.8; const fade = 1 - 0.8 * rp(t, st - 0.1, 0.4); const ring = rp(t, st - 0.1, 0.6, EIO); const n = count(t, st, 0.75, SRC.firedSpoken);
  return <Svg>
    <g opacity={fade}>
      {CG.map(([x, y], i) => <circle key={`g${i}`} cx={960 + x * 170 + Math.sin(t + i) * 3} cy={470 + y * 130} r={5} fill={GOLD} opacity={rp(t, b[0] - 0.4 + i * 0.003, 0.3)} />)}
      {CM.map(([x, y], i) => <circle key={`m${i}`} cx={960 + x * 170 + Math.cos(t + i) * 3} cy={470 + y * 130} r={5} fill="none" stroke={POS} strokeWidth={1.8} opacity={rp(t, b[1] - 0.3 + i * 0.003, 0.3)} />)}
      <Pill x={560} y={200} s="good stocks" bg={GOLD} size={30} o={rp(t, b[0])} /><Pill x={1360} y={200} s="random ones" bg={POS} size={30} o={rp(t, b[1])} />
    </g>
    {ring > 0 && <g opacity={ring}><TickRing x={960} y={460} r={360} t={t} n={160} major={16} c={W(0.5)} e={ring} />
      <circle cx={960} cy={460} r={340} fill="rgba(4,9,13,0.55)" />
      <Big x={960} y={500} s={fmtN(n)} size={120} c="#fff" />
      <Pill x={960} y={620} s="tries" size={32} o={rp(t, b[3])} /></g>}
  </Svg>;
};

// ═════════ line · a second line on the chart won't save it: price + one indicator (gold); a second (lilac) draws on "second", struck on "won't".  b = [second, wont]
export const SecondLine: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 200, x1 = 1600, yc = 470, amp = 220; const d = rp(t, 0, 0.6, EIO); const s2 = rp(t, b[0], 0.8, EIO); const no = rp(t, b[1], 0.4);
  return <Svg>
    <Glow d={path(upto(pts(PX, x0, x1, yc, amp), d))} c={W(0.5)} sw={1.6} />
    <Glow d={path(upto(pts(ma(PX, 14), x0, x1, yc, amp), d))} c={GOLD} sw={2.6} />
    <g opacity={1 - 0.6 * no}><Glow d={path(upto(pts(ma(PX, 40), x0, x1, yc, amp), s2))} c={LILAC} sw={2.6} /></g>
    <Pill x={1720} y={300} s="+1 line" bg={LILAC} size={32} o={s2} />
    <XStrike t={t} at={b[1]} x={1720} y={300} s={70} sw={6} />
  </Svg>;
};

// ═════════ prom … p4 · proof strips under each promise: ∅ in the S row; 321 / 362 caught; +0.6 → −0.2 under the fee ring; the plug pulse.
//   b = [empty, caught321, fee, plug]; win = promise windows (local).
export const PromStrips: React.FC<{ t: number; b: [number, number, number, number]; win: [number, number, number, number] }> = ({ t, b, win }) => {
  const xs = [330, 750, 1170, 1590], y = 800; const vis = (i: number) => rp(t, win[i] - 0.1, 0.4) * (i < 3 ? 1 - rp(t, win[i + 1] - 0.3, 0.3) : 1);
  const v = t < b[2] ? SRC.costs.afterCosts : SRC.costs.afterBorrow;
  return <Svg>
    {vis(0) > 0 && <g opacity={vis(0)}><rect x={xs[0] - 160} y={y - 32} width={320} height={64} rx={32} fill="none" stroke={GOLD} strokeWidth={2} /><Lb x={xs[0] - 120} y={y + 12} s="S" size={34} c={GOLD} w={500} />
      <Lb x={xs[0] + 30} y={y + 14} s="∅" size={44} c={GOLD} o={rp(t, b[0])} /></g>}
    {vis(1) > 0 && <g opacity={vis(1)}><Lb x={xs[1]} y={y + 16} s={`${fmtN(count(t, b[1] - 0.9, 0.9, SRC.cheatCaught))} / ${SRC.signals}`} size={46} c="#fff" w={300} /></g>}
    {vis(2) > 0 && <g opacity={vis(2)}><circle cx={xs[2] - 110} cy={y} r={34} fill="none" stroke={NEG} strokeWidth={2.5} pathLength={1} strokeDasharray={`${rp(t, b[2] - 0.2, 0.6)} 1`} transform={`rotate(-90 ${xs[2] - 110} ${y})`} />
      <Lb x={xs[2] + 40} y={y + 16} s={pct(v)} size={46} c={v >= 0 ? POS : NEG} w={300} /></g>}
    {vis(3) > 0 && <g opacity={vis(3)}>{[0, 1, 2].map((k) => { const ph = (Math.max(0, t - b[3]) * 0.7 + k / 3) % 1; return <circle key={k} cx={xs[3]} cy={y - 10} r={14 + ph * 60} fill="none" stroke={C.peach} strokeOpacity={0.5 * (1 - ph)} strokeWidth={2} />; })}<circle cx={xs[3]} cy={y - 10} r={10} fill={C.peach} /></g>}
  </Svg>;
};
