// BN v1 · 10_hour — Test 5, one-hour candles. A ring of 20 day-ticks subdivides into hour ticks (20 days → 20 hours); > 1,000 trades as a
// golden-angle sunflower; four market rings (S&P ≈ nothing, Bitcoin eaten by costs, Nasdaq $291,271, gold $341,626); TwinHist 21% / 0.4% / 20%;
// the dates: gold's profit split 2020–2024 vs 2025–2026 (79% arc); one gold mania = one spike.
// Shapes are ILLUSTRATIVE; printed numbers = SRC / narration only.
import React from "react";
import { C, display, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, Glow, path, dr, count, fm, TickRing, Pulse, TwinHist, W, rp, lerp, c01, rng, EIO, GOLD } from "../motifs";
import { SRC } from "../data";

const TAU = Math.PI * 2;
const GA = Math.PI * (3 - Math.sqrt(5));
const Strike = ({ x, y, w, e, c = NEG }: { x: number; y: number; w: number; e: number; c?: string }) => e > 0 ? <line x1={x - w / 2} y1={y + 8} x2={x - w / 2 + w * e} y2={y - 8} stroke={c} strokeWidth={4} strokeLinecap="round" /> : null;

// ───────── same / hours / days · a ring of 20 day-ticks; on "hours" every gap subdivides into 24 hour ticks and the ring shrinks its unit: "20 h" lands, "20 days" struck
// b = [same rules, twenty hours, days]
export const DayToHour: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sm, hr, dy] = b; const cx = 960, cy = 450, r = 300; const sub = rp(t, hr - 0.2, 1.0, EIO);
  return <Svg>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.5)} strokeWidth={1.6} pathLength={1} strokeDasharray={`${rp(t, 0, 0.8)} 1`} />
    {Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * TAU - Math.PI / 2; const e = rp(t, 0.1 + i * 0.03, 0.3);
      return <line key={i} x1={cx + Math.cos(a) * (r - 26)} y1={cy + Math.sin(a) * (r - 26)} x2={cx + Math.cos(a) * (r + 26)} y2={cy + Math.sin(a) * (r + 26)} stroke={GOLD} strokeWidth={2.6} opacity={e} />; })}
    {sub > 0 && Array.from({ length: 20 * 24 }, (_, i) => { if (i % 24 === 0) return null; const a = (i / 480) * TAU - Math.PI / 2; const e = c01(sub * 1.4 - ((i % 24) / 24) * 0.4);
      return <line key={i} x1={cx + Math.cos(a) * (r - 4 - 8 * e)} y1={cy + Math.sin(a) * (r - 4 - 8 * e)} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r} stroke={POS} strokeWidth={1} opacity={e} />; })}
    <Pill x={cx} y={100} s="same rules" size={30} o={rp(t, sm, 0.4)} />
    <Big x={cx} y={cy + 40} s="20 h" size={150} c={POS} o={rp(t, hr, 0.4)} />
    <g opacity={rp(t, dy - 0.3, 0.4)}><Lb x={cx} y={cy + 130} s="20 days" size={40} c="#fff" /><Strike x={cx} y={cy + 118} w={180} e={rp(t, dy, 0.35)} /></g>
  </Svg>;
};

// ───────── k1000 · > 1,000 trades per market: a golden-angle sunflower of 1,000 trade dots; counter lands on "thousand"
// b = [thousand, trades]
export const Trades1000: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [th, tr] = b; const n = Math.round(count(t, 0.05, Math.max(0.3, th - 0.05), 1000)); const cx = 960, cy = 460;
  return <Svg>
    <TickRing x={cx} y={cy} r={392} t={t} n={120} major={10} o={0.3} e={rp(t, 0, 0.8)} spin={2} />
    {Array.from({ length: n }, (_, i) => { const a = i * GA, rr = 10 * Math.sqrt(i + 300); return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={2.6} fill={i % 2 ? POS : NEG} fillOpacity={0.75} />; })}
    <circle cx={cx} cy={cy} r={160} fill="rgba(4,9,13,0.6)" />
    <Big x={cx} y={cy + 30} s={`> ${fm(n)}`} size={84} />
    <Pill x={cx} y={880 - 30} s="trades per market" size={30} o={rp(t, tr, 0.4)} />
  </Svg>;
};

// ───────── sp / btc / nq · four market rings in a row; S&P: a flat line, $13,970 ("almost nothing"); Bitcoin: a coral arc eats the ring, −$12,758;
// Nasdaq: counter $291,271 lands on "thousand". b = [S&P, nothing, Bitcoin, eat, everything, Nasdaq, nq land]
export const Markets4: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [sp, no, bt, eat, ev, nq, nqL] = b; const y = 430, r = 150; const xs = [330, 750, 1170, 1590];
  const ring = (i: number, s: string, c: string, at: number) => { const e = rp(t, at, 0.5); return <g opacity={0.25 + 0.75 * e}>
    <TickRing x={xs[i]} y={y} r={r + 22} t={t} n={60} major={5} c={c} o={0.4 * e} e={e} spin={3} />
    <circle cx={xs[i]} cy={y} r={r} fill="rgba(4,9,13,0.5)" stroke={c} strokeWidth={e > 0 ? 2.2 : 1.2} strokeOpacity={0.4 + 0.6 * e} />
    <Lb x={xs[i]} y={y - r - 50} s={s} size={32} c="#fff" /></g>; };
  const nv = count(t, nqL - 1.1, 1.1, SRC.hour.nq); const ea = rp(t, eat, 1.0, EIO);
  const arc = (x: number, e: number) => path(Array.from({ length: 61 }, (_, i) => { const a = -Math.PI / 2 + (i / 60) * TAU * e; return [x + Math.cos(a) * r, y + Math.sin(a) * r] as const; }));
  return <Svg>
    {ring(0, "S&P 500", "#fff", sp)}{ring(1, "Bitcoin", "#fff", bt)}{ring(2, "Nasdaq", "#fff", nq)}{ring(3, "Gold", GOLD, 99)}
    {/* S&P: flat line */}
    {rp(t, sp, 0.6) > 0 && dr(`M${xs[0] - 100},${y} ${Array.from({ length: 21 }, (_, i) => `L${xs[0] - 100 + i * 10},${y - Math.sin(i * 1.7) * 4}`).join(" ")}`, rp(t, sp + 0.2, 0.8), W(0.9), 2.4)}
    <Lb x={xs[0]} y={y + r + 60} s={`+$${fm(SRC.hour.sp)}`} size={34} c="#fff" o={rp(t, no, 0.4)} />
    <Lb x={xs[0]} y={y + 60} s="≈ 0" size={40} c={W(0.8)} o={rp(t, no, 0.4)} />
    {/* Bitcoin: costs eat the ring */}
    {ea > 0 && <Glow d={arc(xs[1], ea)} c={NEG} sw={3.5} />}
    <Lb x={xs[1]} y={y + 14} s="costs" size={34} c={NEG} o={rp(t, eat - 0.3, 0.4)} />
    <Lb x={xs[1]} y={y + r + 60} s={`−$${fm(-SRC.hour.btc)}`} size={34} c={NEG} o={rp(t, ev, 0.4)} />
    {/* Nasdaq counter */}
    <Big x={xs[2]} y={y + r + 130} s={`$${fm(Math.round(nv))}`} size={92} c={POS} o={rp(t, nqL - 1.1, 0.3)} />
  </Svg>;
};

// ───────── nq21 · Nasdaq TwinHist 21% (random entries do as well in 21% of runs)
// b = [random, twenty-one]
export const NqHist: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rd, p21] = b;
  return <Svg>
    <Lb x={960} y={110} s={`Nasdaq · $${fm(SRC.hour.nq)}`} size={34} c="#fff" />
    <TwinHist x={360} y={760} w={1200} h={430} t={t} pct={SRC.hour.nqRnd} dots={200} e={rp(t, 0, 1.0)} line={rd} fill={p21 - 0.2} label="random entries" />
    <Big x={560} y={420} s={`${SRC.hour.nqRnd}%`} size={130} c={NEG} o={rp(t, p21 - 0.2, 0.4)} />
  </Svg>;
};

// ───────── gold / g341 · gold ring alone, the counter $341,626 lands on "thousand" and holds
// b = [gold, count start, land]
export const GoldCount: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [go, c0, c1] = b; const cx = 960, cy = 450; const v = count(t, c0, Math.max(0.4, c1 - c0), SRC.hour.gold);
  return <Svg>
    <TickRing x={cx} y={cy} r={350} t={t} n={144} major={12} c={GOLD} o={0.45} e={rp(t, 0, 0.9)} spin={2} />
    <circle cx={cx} cy={cy} r={310} fill="none" stroke={GOLD} strokeWidth={2.4} opacity={rp(t, go, 0.5)} />
    {Array.from({ length: 34 }, (_, i) => { const a = i * GA * 7; const rr = 230 + 50 * Math.sin(i * 1.3 + t); return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={2.4} fill={GOLD} opacity={0.5 * rp(t, go + i * 0.02, 0.4)} />; })}
    <Lb x={cx} y={cy - 110} s="Gold" size={44} c={GOLD} o={rp(t, go, 0.4)} />
    <Big x={cx} y={cy + 50} s={`$${fm(Math.round(v))}`} size={130} c={GOLD} o={rp(t, c0, 0.3)} />
    {t >= c1 && <Pulse x={cx} y={cy} t={t} at={c1} c={GOLD} r={120} />}
  </Svg>;
};

// ───────── guess / g04 / this / twice · TwinHist for gold: dots rise under a "?", then 0.4% (the tail nearly empty, the breakout line far right in mint);
// "This is it" → the hist glows mint; two checks on "checked"/"twice". b = [zero (line+fill), this, checked, twice]
export const GoldHist: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [z, th, ck, tw] = b; const q = 1 - rp(t, z - 0.2, 0.4);
  const chk = (x: number, e: number) => e > 0 ? <g transform={`translate(${x},180) scale(${e})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g> : null;
  return <Svg>
    <Lb x={300} y={180} s={`Gold · $${fm(SRC.hour.gold)}`} size={32} c={GOLD} a="start" />
    <TwinHist x={360} y={780} w={1200} h={430} t={t} pct={SRC.hour.goldRnd} dots={250} e={rp(t, 0, 1.2)} line={z} fill={z + 0.3} label="random entries" />
    {q > 0 && <Big x={1060} y={380} s="?" size={220} c={C.peach} o={q * rp(t, 0.3, 0.4)} />}
    <Big x={1060} y={330} s={`${SRC.hour.goldRnd}%`} size={150} c={POS} o={rp(t, z + 0.2, 0.4)} />
    {th > 0 && <Pulse x={1060} y={280} t={t} at={th} c={POS} r={60} />}
    {chk(1480, rp(t, ck, 0.35))}{chk(1560, rp(t, tw, 0.35))}
  </Svg>;
};

// ───────── dates / split / up · record scratch: a 2020 → 2026 calendar ruler; gold's equity (illustrative, flat-ish then straight up);
// 2025–2026 lit gold with a 79% arc; $69,396 vs $268,725. b = [dates, seventy-nine, profit, 2025, 2026, gold went, straight]
const GE = (() => { const R = rng(12); const p: number[] = [0]; for (let i = 1; i <= 80; i++) { const d = i < 57 ? 1.2 : 11.5; p.push(p[i - 1] + d + (R() - 0.5) * (i < 57 ? 8 : 10)); } return p; })();
export const GoldSplit: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [dt, s79, pf, y25, y26, gw, st] = b; const x0 = 200, x1 = 1180, yB = 760, yT = 240; const N = GE.length - 1; const mx = Math.max(...GE), mn = Math.min(...GE);
  const X = (i: number) => x0 + (i / N) * (x1 - x0); const Y = (v: number) => yB - ((v - mn) / (mx - mn)) * (yB - yT); const sp = 57; // 2025-01 split index (5/7 of the ruler)
  const ce = rp(t, dt - 0.4, 1.0); const lit = rp(t, y25, 0.6); const e79 = rp(t, s79, 1.0, EIO);
  const cx = 1530, cy = 470, r = 200; const arc = (a0: number, a1: number) => path(Array.from({ length: 81 }, (_, i) => { const a = -Math.PI / 2 + lerp(a0, a1, i / 80) * TAU; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const; }));
  const years = ["2020", "2021", "2022", "2023", "2024", "2025", "2026"];
  return <Svg>
    <line x1={x0} x2={x1} y1={yB + 30} y2={yB + 30} stroke={W(0.5)} strokeWidth={1.4} />
    {years.map((y, i) => { const xx = x0 + ((i + 0.5) / 7) * (x1 - x0); const late = i >= 5; return <g key={y} opacity={rp(t, i * 0.06, 0.3)}>
      <line x1={x0 + (i / 7) * (x1 - x0)} x2={x0 + (i / 7) * (x1 - x0)} y1={yB + 20} y2={yB + 40} stroke={W(0.6)} />
      <Lb x={xx} y={yB + 76} s={y} size={26} c={late && lit > 0 ? GOLD : W(0.75)} /></g>; })}
    {lit > 0 && <rect x={X(sp)} y={yT - 30} width={x1 - X(sp)} height={yB - yT + 50} fill={GOLD} fillOpacity={0.07 * lit} stroke={GOLD} strokeOpacity={0.4 * lit} strokeDasharray="3 7" />}
    <Glow d={path(GE.slice(0, Math.max(2, Math.round((N + 1) * ce))).map((v, i) => [X(i), Y(v)] as const))} c={GOLD} sw={2.6} />
    <Glow d={path(GE.slice(sp).map((v, i) => [X(sp + i), Y(v)] as const))} c={GOLD} sw={4} o={rp(t, st, 0.4)} />
    {/* the split ring */}
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={W(0.12)} strokeWidth={12} opacity={rp(t, s79 - 0.3, 0.4)} />
    {e79 > 0 && <Glow d={arc(0, (SRC.hour.goldSharePct / 100) * e79)} c={GOLD} sw={4} />}
    {e79 > 0 && <Glow d={arc(SRC.hour.goldSharePct / 100, SRC.hour.goldSharePct / 100 + (1 - SRC.hour.goldSharePct / 100) * e79)} c={W(0.6)} sw={3} />}
    <Big x={cx} y={cy + 40} s={`${SRC.hour.goldSharePct}%`} size={120} c={GOLD} o={rp(t, s79, 0.3)} />
    <Lb x={cx} y={cy + 95} s="of the profit" size={28} c="#fff" o={rp(t, pf, 0.4)} />
    <g opacity={rp(t, y26, 0.4)}>
      <Pill x={cx} y={cy + r + 70} s={`2025–26 · $${fm(SRC.hour.gold2526)}`} bg={GOLD} size={30} />
      <Lb x={cx} y={cy + r + 130} s={`2020–24 · $${fm(SRC.hour.gold2024)}`} size={28} c="#fff" />
    </g>
    {gw > 0 && <Pill x={X(sp) - 10} y={yT - 70} s="straight up" bg={GOLD} size={28} o={rp(t, st, 0.4)} />}
  </Svg>;
};

// ───────── before · the early years alone: TwinHist 20% for 2020–2024
// b = [random, twenty]
export const EarlyHist: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [rd, p20] = b;
  return <Svg>
    <Pill x={960} y={110} s="Gold · 2020–2024" bg={GOLD} size={32} />
    <TwinHist x={360} y={760} w={1200} h={430} t={t} pct={SRC.hour.goldEarlyRnd} e={rp(t, 0.2, 1.0)} line={rd} fill={p20 - 0.2} label="random entries" />
    <Big x={560} y={420} s={`${SRC.hour.goldEarlyRnd}%`} size={130} c={NEG} o={rp(t, p20 - 0.2, 0.4)} />
  </Svg>;
};

// ───────── mania · "edge" struck; one gold spike on a flat line ("one gold mania")
// b = [edge, one, mania]
export const Mania: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [ed, on, ma] = b; const x0 = 260, x1 = 1660, y = 640; const sp = rp(t, on, 1.0, EIO);
  const pts = Array.from({ length: 141 }, (_, i) => { const u = i / 140; const bump = Math.exp(-(((u - 0.82) / 0.05) ** 2)) * 380 * sp; return [lerp(x0, x1, u), y - bump - Math.sin(i * 0.9) * 6] as const; });
  return <Svg>
    <g opacity={rp(t, 0, 0.4)}><Pill x={600} y={220} s="edge" bg={POS} size={40} /><Strike x={600} y={220} w={170} e={rp(t, ed, 0.35)} /></g>
    <Glow d={path(pts)} c={GOLD} sw={2.6} e={rp(t, 0.1, 0.8)} />
    <line x1={x0} x2={x1} y1={y + 30} y2={y + 30} stroke={W(0.3)} strokeDasharray="2 8" />
    {sp > 0.6 && <Pulse x={lerp(x0, x1, 0.82)} y={y - 380} t={t} at={on + 0.8} c={GOLD} r={16} />}
    <Pill x={lerp(x0, x1, 0.82)} y={y - 450} s="1 gold mania" bg={GOLD} size={32} o={rp(t, ma, 0.4)} />
  </Svg>;
};
