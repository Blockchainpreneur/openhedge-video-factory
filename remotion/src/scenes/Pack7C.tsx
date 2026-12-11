// Pack 7C · explanatory math animations (geometry of returns, risk and linear algebra).
// 240-frame clips in 3 beats: setup 0–60 · transformation 60–170 · insight 170–225, then hold.
// Visuals live between y≈280 and y≈745; the "aha" line sits at y≈760–820 (all text above 840).
import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Bg, BgMode } from "../style/Bg";
import { C, display, tabular, EASE, EASE_INOUT, POS, NEG } from "../style/tokens";
import { Pill, Glass, Header, Progress } from "../style/ui";
import { enter, exit, clamp } from "./common";
import { DARKGLASS, rng } from "./Pack4";

type P = { bg?: BgMode };
const useBase = () => { const f = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig(); return { f, fps, d: durationInFrames, e: (x: number) => enter(f, fps, x), lin: (a: number, b: number, ez = EASE) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ez }) }; };
const Wrap: React.FC<{ bg: BgMode; children: React.ReactNode; prog?: number }> = ({ bg, children, prog = 0.5 }) => { const { f, d } = useBase(); return <Bg mode={bg}><div style={{ position: "absolute", inset: 0, opacity: exit(f, d) }}>{children}</div><Progress from={prog} to={prog + 0.02} /></Bg>; };
const T: React.CSSProperties = { fontFamily: display, color: C.text };
const SKY = "#9FC9D6";
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => { const A = hx(a), B = hx(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * Math.min(1, Math.max(0, t))).toString(16).padStart(2, "0")).join(""); };
const draw = (p: number) => ({ pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 1 - Math.max(0, Math.min(1, p)) });
const gauss = (r: () => number) => { const u = Math.max(1e-9, r()), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const FULL: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
const fn = (v: number, d = 2) => { const s = Math.abs(v) < 0.5 * 10 ** -d ? 0 : v; return `${s < 0 ? "−" : ""}${Math.abs(s).toFixed(d)}`; };
const NUM = (size: number): React.CSSProperties => ({ ...T, fontWeight: 300, fontSize: size, letterSpacing: "-0.03em", ...tabular });
const poly = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
// arc in math angles (counter-clockwise on screen), sampled for robustness
const arcD = (cx: number, cy: number, r: number, a0: number, a1: number, n = 48) => poly(Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + r * Math.cos(a), cy - r * Math.sin(a)] as [number, number]; }));

const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; c: string; w?: number; o?: number; head?: number }> = ({ x1, y1, x2, y2, c, w = 4, o = 1, head = 18 }) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
  if (L < 0.5 || o <= 0.001) return null;
  const ux = dx / L, uy = dy / L, h = Math.min(head, L * 0.6), bx = x2 - ux * h, by = y2 - uy * h, s = h * 0.5;
  return (<g opacity={o}>
    <line x1={x1} y1={y1} x2={bx + ux} y2={by + uy} stroke={c} strokeWidth={w} strokeLinecap="round" />
    <path d={`M${x2.toFixed(1)},${y2.toFixed(1)} L${(bx - uy * s).toFixed(1)},${(by + ux * s).toFixed(1)} L${(bx + uy * s).toFixed(1)},${(by - ux * s).toFixed(1)} Z`} fill={c} />
  </g>);
};
// formula term: colour-linked, builds in on its own spring
const Tm: React.FC<{ o: number; c?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ o, c = C.text, children, style }) => (
  <span style={{ color: c, opacity: o, display: "inline-block", transform: `translateY(${(1 - o) * 10}px)`, ...style }}>{children}</span>
);
const Formula: React.FC<{ x: number; y: number; o: number; size?: number; children: React.ReactNode }> = ({ x, y, o, size = 36, children }) => (
  <Glass r={20} style={{ position: "absolute", left: x, top: y, padding: "14px 28px", ...DARKGLASS, opacity: o, display: "flex", alignItems: "baseline", gap: 12, whiteSpace: "nowrap", ...NUM(size), letterSpacing: "-0.02em" }}>{children}</Glass>
);
// the insight: one plain-English line in large light type
const Aha: React.FC<{ text: string; at?: number }> = ({ text, at = 174 }) => {
  const { e } = useBase(); const o = e(at);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 762, textAlign: "center", ...T, fontWeight: 300, fontSize: 46, letterSpacing: "-0.025em", opacity: o, transform: `translateY(${(1 - o) * 18}px)`, filter: o < 0.999 ? `blur(${(1 - o) * 8}px)` : undefined }}>{text}</div>;
};

// ─────────────────────────────────────────────────────────────────────────────
// 1 · Unit circle → sine wave: the height of a rotating point, unrolled over time
export const UnitCircleWave: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const CX = 450, CY = 535, R = 160, WX = 760, WW = 980, TH = 3 * Math.PI;
  const th = TH * lin(56, 200, EASE_INOUT), k = WW / TH;
  const px = CX + R * Math.cos(th), py = CY - R * Math.sin(th), hx2 = WX + k * th;
  const wave = poly(Array.from({ length: 181 }, (_, i) => { const t = (th * i) / 180; return [WX + k * t, CY - R * Math.sin(t)] as [number, number]; }));
  const am = th % (2 * Math.PI), go = lin(48, 60), dot = e(28);
  const deg = Math.round((am * 180) / Math.PI) % 360;
  return (<Wrap bg={bg} prog={0.1}>
    <Header title="Where does a wave come from?" sub="Follow one point around a circle and watch only its height" />
    <svg width={1920} height={1080} style={FULL}>
      <g opacity={e(0)}>
        <line x1={CX - R - 50} x2={CX + R + 50} y1={CY} y2={CY} stroke="#fff" strokeOpacity={0.22} />
        <line x1={CX} x2={CX} y1={CY - R - 50} y2={CY + R + 50} stroke="#fff" strokeOpacity={0.22} />
      </g>
      <line x1={WX} x2={WX + WW} y1={CY} y2={CY} stroke="#fff" strokeOpacity={0.18} {...draw(lin(18, 50, EASE_INOUT))} />
      {[0.5, 1, 1.5, 2, 2.5, 3].map((q) => <line key={q} x1={WX + k * q * Math.PI} x2={WX + k * q * Math.PI} y1={CY - 6} y2={CY + 6} stroke="#fff" strokeOpacity={0.3} opacity={lin(30, 50)} />)}
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} {...draw(lin(4, 40, EASE_INOUT))} />
      <line x1={CX} y1={CY} x2={px} y2={CY} stroke={POS} strokeWidth={4} strokeLinecap="round" opacity={0.85 * go} />
      <line x1={px} y1={py} x2={hx2} y2={py} stroke={SKY} strokeOpacity={0.55} strokeWidth={2} strokeDasharray="6 8" opacity={go} />
      <line x1={px} y1={CY} x2={px} y2={py} stroke={SKY} strokeWidth={5} strokeLinecap="round" opacity={go} />
      <circle cx={CX} cy={py} r={5} fill={SKY} opacity={go} />
      <line x1={CX} y1={CY} x2={px} y2={py} stroke="#fff" strokeWidth={3} opacity={dot} />
      {am > 0.02 && <path d={arcD(CX, CY, 46, 0, am)} fill="none" stroke={C.peach} strokeWidth={3.5} opacity={go} />}
      <text x={CX + 76 * Math.cos(am / 2)} y={CY - 76 * Math.sin(am / 2) + 10} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={30} opacity={go * Math.min(1, am / 0.4)}>θ</text>
      {th > 0.01 && <path d={wave} fill="none" stroke={SKY} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />}
      <circle cx={hx2} cy={py} r={8} fill={SKY} opacity={go} />
      <circle cx={px} cy={py} r={10} fill="#fff" opacity={dot} />
      <circle cx={px} cy={py} r={18} fill="none" stroke={C.peach} strokeWidth={2.5} opacity={dot} />
      <text x={WX + WW} y={CY + 44} textAnchor="end" fill={C.text2} fontFamily={display} fontSize={20} opacity={e(24)}>time →</text>
    </svg>
    <Formula x={WX} y={286} o={e(60)}>
      <Tm o={e(62)} c={C.text2}>height</Tm><Tm o={e(66)} c={C.text2}>=</Tm>
      <Tm o={e(74)} c={SKY}>sin</Tm><Tm o={e(84)} c={C.peach}>θ</Tm>
      <span style={{ width: 1, alignSelf: "stretch", background: "rgba(255,255,255,0.18)", margin: "0 10px", opacity: e(96) }} />
      <Tm o={e(96)} c={C.peach} style={{ minWidth: 150 }}>θ {deg}°</Tm>
      <Tm o={e(102)} c={SKY} style={{ minWidth: 190 }}>sin θ {fn(Math.sin(th))}</Tm>
      <Tm o={e(108)} c={POS} style={{ fontSize: 26, minWidth: 170 }}>cos θ {fn(Math.cos(th))}</Tm>
    </Formula>
    <Aha text="A wave is just a circle seen from the side — like market cycles." />
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 2 · Fourier epicycles: four spinning circles, chained tip to tip, draw a price-like wave
const EPI = [{ r: 96, n: 1, c: C.peach, lab: "sin t" }, { r: 48, n: 2, c: SKY, lab: "½ sin 2t" }, { r: 32, n: 3, c: POS, lab: "⅓ sin 3t" }, { r: 24, n: 5, c: NEG, lab: "¼ sin 5t" }];
const epiChain = (t: number, cx: number, cy: number, sc: number[]) => { const j: [number, number][] = [[cx, cy]]; let x = cx, y = cy; EPI.forEach(({ r, n }, k) => { x += r * sc[k] * Math.cos(n * t); y -= r * sc[k] * Math.sin(n * t); j.push([x, y]); }); return j; };
export const Epicycles: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const CX = 430, CY = 545, WX = 820, WW = 920, TT = 3 * Math.PI, k = WW / TT;
  const ap = EPI.map((_, i) => e(8 + i * 12));
  const t = TT * lin(62, 205, EASE_INOUT);
  const J = epiChain(t, CX, CY, ap), tip = J[J.length - 1];
  const ONE = [1, 1, 1, 1];
  const wave = poly(Array.from({ length: 241 }, (_, i) => { const s = (t * i) / 240; return [WX + k * s, epiChain(s, CX, CY, ONE)[4][1]] as [number, number]; }));
  const go = lin(56, 66);
  return (<Wrap bg={bg} prog={0.22}>
    <Header title="Can circles draw a price chart?" sub="Four circles, each spinning faster than the last, chained tip to tip" />
    <svg width={1920} height={1080} style={FULL}>
      <line x1={WX} x2={WX + WW} y1={CY} y2={CY} stroke="#fff" strokeOpacity={0.16} {...draw(lin(20, 52, EASE_INOUT))} />
      {EPI.map((c, i) => (<g key={i}>
        <circle cx={J[i][0]} cy={J[i][1]} r={Math.max(0.1, c.r * ap[i])} fill="none" stroke={c.c} strokeOpacity={0.4} strokeWidth={1.8} opacity={ap[i]} />
        <line x1={J[i][0]} y1={J[i][1]} x2={J[i + 1][0]} y2={J[i + 1][1]} stroke={c.c} strokeWidth={4} strokeLinecap="round" opacity={ap[i]} />
        <circle cx={J[i][0]} cy={J[i][1]} r={4} fill="#fff" opacity={ap[i] * 0.8} />
      </g>))}
      <line x1={tip[0]} y1={tip[1]} x2={WX + k * t} y2={tip[1]} stroke="#fff" strokeOpacity={0.45} strokeWidth={2} strokeDasharray="6 8" opacity={go} />
      {t > 0.01 && <path d={wave} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />}
      <circle cx={WX + k * t} cy={tip[1]} r={7} fill="#fff" opacity={go} />
      <circle cx={tip[0]} cy={tip[1]} r={8} fill="#fff" opacity={ap[3]} />
      <text x={WX + WW} y={CY + 44} textAnchor="end" fill={C.text2} fontFamily={display} fontSize={20} opacity={e(30)}>time →</text>
    </svg>
    <Formula x={WX} y={286} o={e(6)} size={34}>
      <Tm o={e(6)} c={C.text2}>price ≈</Tm>
      {EPI.map((c, i) => <React.Fragment key={i}>{i > 0 && <Tm o={e(14 + i * 12)} c={C.text2}>+</Tm>}<Tm o={e(14 + i * 12)} c={c.c}>{c.lab}</Tm></React.Fragment>)}
    </Formula>
    <div style={{ position: "absolute", left: WX, top: 372, ...T, fontSize: 21, color: C.text2, opacity: lin(66, 80) * (1 - lin(150, 166)) }}>Each arm is one term · its length is the term's size</div>
    <Aha text="Any wiggle can be built from spinning circles." />
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 3 · Correlation as an angle: two return series drawn as vectors; cos θ = ρ
const CA = (() => { const r = rng(9091); return { a: Array.from({ length: 22 }, () => gauss(r)), n: Array.from({ length: 22 }, () => gauss(r)) }; })();
export const CorrelationAngle: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const t0 = Math.acos(0.9), t1 = Math.PI / 2, t2 = Math.acos(-0.7);
  const s1 = lin(72, 100, EASE_INOUT), s2 = lin(124, 152, EASE_INOUT);
  const th = t0 + (t1 - t0) * s1 + (t2 - t1) * s2, rho = Math.cos(th);
  const OX = 560, OY = 655, L = 300, aA = Math.PI / 2 - th / 2, aB = Math.PI / 2 + th / 2;
  const ua = [Math.cos(aA), -Math.sin(aA)], ub = [Math.cos(aB), -Math.sin(aB)];
  const pa = e(6), pb = e(14), go = lin(40, 56);
  const Ax = OX + ua[0] * L, Ay = OY + ua[1] * L, Bx = OX + ub[0] * L, By = OY + ub[1] * L;
  const fx = OX + ua[0] * L * rho, fy = OY + ua[1] * L * rho;
  const nr = [-ua[1], ua[0]];
  const active = s2 > 0.5 ? 2 : s1 > 0.5 ? 1 : 0;
  const BX0 = 1190, ST = 23, YA = 470, YB = 615, HS = 26, cl = (v: number) => Math.max(-2.3, Math.min(2.3, v));
  return (<Wrap bg={bg} prog={0.3}>
    <Header title="How similar are two bets?" sub="Draw each return series as an arrow, then measure the angle between them" />
    <svg width={1920} height={1080} style={FULL}>
      <line x1={OX} y1={OY} x2={OX - ua[0] * L * 0.8} y2={OY - ua[1] * L * 0.8} stroke="#fff" strokeOpacity={0.3} strokeWidth={2} strokeDasharray="4 8" opacity={go * Math.max(0, Math.min(1, (0.1 - rho) / 0.2))} />
      <line x1={Bx} y1={By} x2={fx} y2={fy} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} strokeDasharray="5 7" opacity={go} />
      <Arrow x1={OX} y1={OY} x2={lerp(OX, Ax, pa)} y2={lerp(OY, Ay, pa)} c="#fff" w={4} o={pa} head={20} />
      <Arrow x1={OX} y1={OY} x2={lerp(OX, Bx, pb)} y2={lerp(OY, By, pb)} c={SKY} w={4} o={pb} head={20} />
      <line x1={OX} y1={OY} x2={fx} y2={fy} stroke={POS} strokeWidth={8} strokeLinecap="round" opacity={0.9 * go} />
      <path d={arcD(OX, OY, 86, aA, aB)} fill="none" stroke={C.peach} strokeWidth={3.5} opacity={go} />
      <text x={OX} y={OY - 116} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={30} opacity={go}>θ</text>
      <text x={(OX + fx) / 2 + nr[0] * 34} y={(OY + fy) / 2 + nr[1] * 34 + 8} textAnchor="middle" fill={POS} fontFamily={display} fontSize={22} opacity={go * Math.min(1, Math.abs(rho) * 4)}>cos θ</text>
      <text x={Ax + ua[0] * 36} y={Ay + ua[1] * 36 + 8} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={22} opacity={pa}>Bet A</text>
      <text x={Bx + ub[0] * 36} y={By + ub[1] * 36 + 8} textAnchor="middle" fill={SKY} fontFamily={display} fontSize={22} opacity={pb}>Bet B</text>
      <circle cx={OX} cy={OY} r={6} fill="#fff" opacity={pa} />
      {[YA, YB].map((y) => <line key={y} x1={BX0 - 8} x2={BX0 + ST * 22} y1={y} y2={y} stroke="#fff" strokeOpacity={0.18} opacity={e(8)} />)}
      {CA.a.map((a, i) => { const o = e(8 + i * 0.6), b = rho * CA.a[i] + Math.sqrt(Math.max(0, 1 - rho * rho)) * CA.n[i], ha = cl(a) * HS * o, hb = cl(b) * HS * o; return (<g key={i}>
        <rect x={BX0 + i * ST} width={16} y={YA - Math.max(0, ha)} height={Math.max(1, Math.abs(ha))} rx={3} fill="#fff" fillOpacity={0.75} />
        <rect x={BX0 + i * ST} width={16} y={YB - Math.max(0, hb)} height={Math.max(1, Math.abs(hb))} rx={3} fill={SKY} />
      </g>); })}
    </svg>
    <div style={{ position: "absolute", left: 1060, top: YA - 14, ...T, fontSize: 22, opacity: e(8) }}>Bet A</div>
    <div style={{ position: "absolute", left: 1060, top: YB - 14, ...T, fontSize: 22, color: SKY, opacity: e(8) }}>Bet B</div>
    <Formula x={1060} y={292} o={e(58)} size={40}>
      <Tm o={e(60)} c={POS}>cos</Tm><Tm o={e(68)} c={C.peach}>θ</Tm><Tm o={e(76)} c={C.text2}>=</Tm><Tm o={e(76)} c={C.text2}>correlation</Tm><Tm o={e(84)} c={C.text2}>=</Tm>
      <Tm o={e(84)} c={POS} style={{ minWidth: 110 }}>{fn(rho)}</Tm>
      <Tm o={e(90)} c={C.peach} style={{ fontSize: 26, minWidth: 90 }}>θ {Math.round((th * 180) / Math.PI)}°</Tm>
    </Formula>
    <div style={{ position: "absolute", left: 1060, top: 690, display: "flex", gap: 12, opacity: e(40) }}>
      {["Move together  0.9", "Unrelated  0", "Hedge  −0.7"].map((s, i) => <Pill key={s} size={20} o={i === active ? 1 : 0.32}>{s}</Pill>)}
    </div>
    <Aha text="Correlation is the angle between two bets." />
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 4 · Risk Pythagoras: uncorrelated risks are perpendicular legs; portfolio risk is the hypotenuse
export const RiskPythagoras: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const a = 20, b = 15, S = 8;
  const deg = 90 + (40 - 90) * lin(122, 145, EASE_INOUT) + (140 - 40) * lin(150, 172, EASE_INOUT) + (90 - 140) * lin(180, 202, EASE_INOUT);
  const al = (deg * Math.PI) / 180, rho = Math.cos(al), c = Math.sqrt(a * a + b * b + 2 * a * b * rho);
  const O = [400, 570], A = [O[0] + a * S, O[1]];
  const pa = e(6), pb = e(16), pc = lin(30, 48, EASE_INOUT);
  const Tp = [A[0] + b * S * Math.cos(al) * pb, A[1] - b * S * Math.sin(al) * pb];
  const near = 1 - Math.min(1, Math.abs(deg - 90) / 10);
  const qa = lin(62, 80, EASE_INOUT), qb = lin(78, 96, EASE_INOUT), qc = lin(94, 112, EASE_INOUT);
  const dB = [Tp[0] - A[0], Tp[1] - A[1]], dC = [Tp[0] - O[0], Tp[1] - O[1]];
  const nA = [0, a * S * qa], nB = [-dB[1] * qb, dB[0] * qb], nC = [dC[1] * qc, -dC[0] * qc];
  const sq = (p: number[], q: number[], n: number[]) => poly([[p[0], p[1]], [q[0], q[1]], [q[0] + n[0], q[1] + n[1]], [p[0] + n[0], p[1] + n[1]]]);
  const cen = (p: number[], q: number[], n: number[]) => [(p[0] + q[0]) / 2 + n[0] / 2, (p[1] + q[1]) / 2 + n[1] / 2];
  const ca = cen(O, A, [0, a * S]), cb = cen(A, Tp, [-dB[1], dB[0]]), cc = cen(O, Tp, [dC[1], -dC[0]]);
  const state = deg < 75 ? "Correlated · risk piles up" : deg > 105 ? "Hedged · risk cancels" : "Uncorrelated";
  const BS = 16, BX = 1060;
  const SQ: [string, number[], number, string, string][] = [["a²", ca, qa * near, C.peach, "20 × 20 = 400"], ["b²", cb, qb * near, SKY, "15 × 15 = 225"], ["c²", cc, qc * near, POS, "25 × 25 = 625"]];
  return (<Wrap bg={bg} prog={0.38}>
    <Header title="Why don't risks just add up?" sub="Two bets with 20% and 15% volatility · draw each risk as a side of a triangle" />
    <svg width={1920} height={1080} style={FULL}>
      <g opacity={near}>
        <path d={sq(O, A, nA)} fill={C.peach} fillOpacity={0.14} stroke={C.peach} strokeOpacity={0.7} strokeWidth={2} opacity={qa} />
        <path d={sq(A, Tp, nB)} fill={SKY} fillOpacity={0.14} stroke={SKY} strokeOpacity={0.7} strokeWidth={2} opacity={qb} />
        <path d={sq(O, Tp, nC)} fill={POS} fillOpacity={0.12} stroke={POS} strokeOpacity={0.7} strokeWidth={2} opacity={qc} />
        <path d={`M${A[0] - 18},${A[1]} L${A[0] - 18},${A[1] - 18} L${A[0]},${A[1] - 18}`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} opacity={pc} />
      </g>
      <line x1={O[0]} y1={O[1]} x2={lerp(O[0], A[0], pa)} y2={O[1]} stroke={C.peach} strokeWidth={5} strokeLinecap="round" opacity={pa} />
      <line x1={A[0]} y1={A[1]} x2={Tp[0]} y2={Tp[1]} stroke={SKY} strokeWidth={5} strokeLinecap="round" opacity={pb} />
      <line x1={O[0]} y1={O[1]} x2={lerp(O[0], Tp[0], pc)} y2={lerp(O[1], Tp[1], pc)} stroke={POS} strokeWidth={5} strokeLinecap="round" opacity={pc > 0 ? 1 : 0} />
      {[O, A, Tp].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={5} fill="#fff" opacity={e(6 + i * 6)} />)}
      <text x={(O[0] + A[0]) / 2} y={O[1] - 16} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={26} opacity={pa * (1 - 0.7 * near * qa)}>a</text>
      <text x={(A[0] + Tp[0]) / 2 + dB[1] / Math.hypot(dB[0], dB[1] || 1) * 22} y={(A[1] + Tp[1]) / 2 - dB[0] / Math.hypot(dB[0], dB[1] || 1) * 22 + 9} textAnchor="middle" fill={SKY} fontFamily={display} fontSize={26} opacity={pb * (1 - 0.7 * near * qb)}>b</text>
      <text x={(O[0] + Tp[0]) / 2 - dC[1] / Math.hypot(dC[0], dC[1]) * 24} y={(O[1] + Tp[1]) / 2 + dC[0] / Math.hypot(dC[0], dC[1]) * 24 + 9} textAnchor="middle" fill={POS} fontFamily={display} fontSize={26} opacity={pc * (1 - 0.7 * near * qc)}>c</text>
      {SQ.map(([lab, p, o, col, sub]) => (<g key={lab} opacity={o}>
        <text x={p[0]} y={p[1] + 4} textAnchor="middle" fill={col} fontFamily={display} fontWeight={300} fontSize={40}>{lab}</text>
        <text x={p[0]} y={p[1] + 32} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={17} style={tabular}>{sub}</text>
      </g>))}
    </svg>
    <Formula x={BX} y={300} o={e(60)} size={44}>
      <Tm o={e(64)} c={C.peach}>a²</Tm><Tm o={e(78)} c={C.text2}>+</Tm><Tm o={e(80)} c={SKY}>b²</Tm><Tm o={e(94)} c={C.text2}>=</Tm><Tm o={e(96)} c={POS}>c²</Tm>
    </Formula>
    <div style={{ position: "absolute", left: BX, top: 420, opacity: e(100), transform: `translateY(${(1 - e(100)) * 12}px)` }}>
      <div style={{ ...T, fontSize: 21, color: C.text2 }}>Added in a straight line</div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 10 }}>
        <div style={{ display: "flex", height: 14, borderRadius: 7, overflow: "hidden" }}><div style={{ width: a * BS, background: C.peach }} /><div style={{ width: b * BS, background: SKY }} /></div>
        <span style={NUM(34)}>35%</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: BX, top: 520, opacity: e(108), transform: `translateY(${(1 - e(108)) * 12}px)` }}>
      <div style={{ ...T, fontSize: 21, color: C.text2 }}>Portfolio risk · the hypotenuse</div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 10 }}>
        <div style={{ width: c * BS, height: 14, borderRadius: 7, background: POS }} />
        <span style={{ ...NUM(34), color: POS }}>{c.toFixed(1)}%</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: BX, top: 640, display: "flex", gap: 16, alignItems: "center", opacity: e(116) }}>
      <Pill size={22}>{state}</Pill>
      <span style={{ ...NUM(26), color: C.text2 }}>correlation {fn(rho)}</span>
    </div>
    <Aha text="Uncorrelated risks add like the sides of a triangle, not a straight line." />
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 5 · A matrix moves space: grid + basis arrows deform (stretch → shear → rotate)
const mtx = (lin: (a: number, b: number, ez?: (t: number) => number) => number) => {
  const p1 = lin(62, 92, EASE_INOUT), p2 = lin(100, 130, EASE_INOUT), p3 = lin(138, 168, EASE_INOUT);
  const sx = 1 + 0.5 * p1, sh = 0.8 * p2, ph = (Math.PI / 6) * p3, cs = Math.cos(ph), sn = Math.sin(ph);
  return { m: [cs * sx, cs * sh - sn, sn * sx, sn * sh + cs], stage: p3 > 0 ? 2 : p2 > 0 ? 1 : p1 > 0 ? 0 : -1 };
};
const Grid: React.FC<{ m: number[]; ox: number; oy: number; u: number; n: number; o: number; axis?: number }> = ({ m, ox, oy, u, n, o, axis = 0.45 }) => {
  const P = (x: number, y: number) => [ox + u * (m[0] * x + m[1] * y), oy - u * (m[2] * x + m[3] * y)];
  const ls: React.ReactNode[] = [];
  for (let k = -n; k <= n; k++) {
    const [a1, b1] = P(k, -n), [a2, b2] = P(k, n), [c1, d1] = P(-n, k), [c2, d2] = P(n, k);
    const op = k === 0 ? axis : o;
    ls.push(<line key={`v${k}`} x1={a1} y1={b1} x2={a2} y2={b2} stroke="#fff" strokeOpacity={op} strokeWidth={k === 0 ? 2 : 1.2} />);
    ls.push(<line key={`h${k}`} x1={c1} y1={d1} x2={c2} y2={d2} stroke="#fff" strokeOpacity={op} strokeWidth={k === 0 ? 2 : 1.2} />);
  }
  return <g>{ls}</g>;
};
export const MatrixTransform: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const { m, stage } = mtx(lin);
  const OX = 680, OY = 515, U = 72, gp = e(0);
  const P = (x: number, y: number) => [OX + U * (m[0] * x + m[1] * y), OY - U * (m[2] * x + m[3] * y)];
  const I = P(1, 0), J = P(0, 1), IJ = P(1, 1), ai = e(20), aj = e(28);
  const ent = (v: number, col: string, o: number) => <div style={{ ...NUM(56), color: col, textAlign: "right", minWidth: 150, opacity: o }}>{fn(v)}</div>;
  return (<Wrap bg={bg} prog={0.46}>
    <Header title="What does a matrix actually do?" sub="Watch where the two arrows land — the whole grid follows them" />
    <svg width={1920} height={1080} style={FULL}>
      <defs><clipPath id="MatrixTransformClip"><rect x={190} y={290} width={980} height={450} rx={22} /></clipPath></defs>
      <rect x={190} y={290} width={980} height={450} rx={22} fill="rgba(4,9,13,0.18)" stroke="rgba(255,255,255,0.12)" opacity={gp} />
      <g clipPath="url(#MatrixTransformClip)" opacity={gp}>
        <Grid m={[1, 0, 0, 1]} ox={OX} oy={OY} u={U} n={9} o={0.05} axis={0.1} />
        <Grid m={m} ox={OX} oy={OY} u={U} n={9} o={0.2} axis={0.5} />
        <path d={poly([[OX, OY], [I[0], I[1]], [IJ[0], IJ[1]], [J[0], J[1]]])} fill={C.peach} fillOpacity={0.12} opacity={e(34)} />
      </g>
      <Arrow x1={OX} y1={OY} x2={lerp(OX, I[0], ai)} y2={lerp(OY, I[1], ai)} c={C.peach} w={5} o={ai} head={22} />
      <Arrow x1={OX} y1={OY} x2={lerp(OX, J[0], aj)} y2={lerp(OY, J[1], aj)} c={SKY} w={5} o={aj} head={22} />
      <text x={I[0] + 20} y={I[1] + 34} fill={C.peach} fontFamily={display} fontSize={28} opacity={ai}>i</text>
      <text x={J[0] - 34} y={J[1] + 4} fill={SKY} fontFamily={display} fontSize={28} opacity={aj}>j</text>
      <circle cx={OX} cy={OY} r={6} fill="#fff" opacity={gp} />
    </svg>
    <Glass style={{ position: "absolute", left: 1270, top: 330, padding: "28px 40px", ...DARKGLASS, opacity: e(40), transform: `translateY(${(1 - e(40)) * 14}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <span style={{ ...NUM(40), color: C.text2 }}>M =</span>
        <div style={{ display: "grid", gridTemplateColumns: "auto auto", columnGap: 26, rowGap: 6, padding: "8px 20px", borderLeft: "2px solid rgba(255,255,255,0.7)", borderRight: "2px solid rgba(255,255,255,0.7)", borderRadius: 10 }}>
          {ent(m[0], C.peach, e(46))}{ent(m[1], SKY, e(52))}{ent(m[2], C.peach, e(46))}{ent(m[3], SKY, e(52))}
        </div>
      </div>
      <div style={{ display: "flex", gap: 26, marginLeft: 122, marginTop: 12 }}>
        <span style={{ ...T, fontSize: 18, color: C.peach, minWidth: 150, textAlign: "right", opacity: e(56) }}>where i lands</span>
        <span style={{ ...T, fontSize: 18, color: SKY, minWidth: 150, textAlign: "right", opacity: e(60) }}>where j lands</span>
      </div>
    </Glass>
    <div style={{ position: "absolute", left: 1270, top: 600, display: "flex", gap: 12, opacity: e(58) }}>
      {["Stretch", "Shear", "Rotate"].map((s, i) => <Pill key={s} size={22} o={i === stage ? 1 : i < stage ? 0.55 : 0.28}>{s}</Pill>)}
    </div>
    <Aha text="A matrix is a recipe for moving space." />
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 6 · Eigenvectors: many arrows get turned; two only stretch along their own line
const EG = (() => { const a = 1.8, b = 0.6, d = 1.0, phi = 0.5 * Math.atan2(2 * b, a - d), mm = (a + d) / 2, q = Math.sqrt(((a - d) / 2) ** 2 + b * b); return { a, b, d, phi, l1: mm + q, l2: mm - q }; })();
const EG_AR = [...Array.from({ length: 12 }, (_, k) => ({ ang: ((10 + k * 30) * Math.PI) / 180, kind: 0 })), ...[0, 1, 2, 3].map((k) => ({ ang: EG.phi + (k * Math.PI) / 2, kind: k % 2 === 0 ? 1 : 2 }))];
export const Eigenvectors: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const p = lin(70, 130, EASE_INOUT), m = [1 + (EG.a - 1) * p, EG.b * p, EG.b * p, 1 + (EG.d - 1) * p];
  const OX = 700, OY = 515, U = 100, dim = lin(140, 156), hl = lin(138, 158, EASE_INOUT);
  const P = (x: number, y: number) => [OX + U * (m[0] * x + m[1] * y), OY - U * (m[2] * x + m[3] * y)];
  const col = (k: number) => (k === 1 ? C.peach : k === 2 ? SKY : "#fff");
  const tipOf = (ang: number) => P(Math.cos(ang), Math.sin(ang));
  const e1 = tipOf(EG.phi), e2 = tipOf(EG.phi + Math.PI / 2);
  return (<Wrap bg={bg} prog={0.54}>
    <Header title="Which directions survive a transformation?" sub="Sixteen arrows, one matrix — watch which ones get knocked off their line" />
    <svg width={1920} height={1080} style={FULL}>
      <defs><clipPath id="EigenvectorsClip"><rect x={200} y={290} width={1000} height={450} rx={22} /></clipPath></defs>
      <rect x={200} y={290} width={1000} height={450} rx={22} fill="rgba(4,9,13,0.18)" stroke="rgba(255,255,255,0.12)" opacity={e(0)} />
      <g clipPath="url(#EigenvectorsClip)" opacity={e(0)}><Grid m={m} ox={OX} oy={OY} u={U} n={6} o={0.07} axis={0.18} /></g>
      {[[EG.phi, C.peach], [EG.phi + Math.PI / 2, SKY]].map(([ang, c]) => { const a = ang as number, L = 2.6 * U; const Lh = L * (0.4 + 0.6 * hl); return <line key={String(c)} x1={OX - Math.cos(a) * Lh} y1={OY + Math.sin(a) * Lh} x2={OX + Math.cos(a) * Lh} y2={OY - Math.sin(a) * Lh} stroke={c as string} strokeOpacity={0.55} strokeWidth={2} strokeDasharray="6 8" opacity={hl} />; })}
      {EG_AR.map((ar, i) => { const o = e(6 + i * 1.6), gx = OX + Math.cos(ar.ang) * U, gy = OY - Math.sin(ar.ang) * U; return <line key={`g${i}`} x1={OX} y1={OY} x2={gx} y2={gy} stroke="#fff" strokeOpacity={0.16} strokeWidth={1.5} strokeDasharray="3 6" opacity={o * lin(70, 82)} />; })}
      {EG_AR.map((ar, i) => { const o = e(6 + i * 1.6), [tx, ty] = tipOf(ar.ang); const op = ar.kind === 0 ? 0.85 - 0.55 * dim : 1; return <Arrow key={i} x1={OX} y1={OY} x2={lerp(OX, tx, o)} y2={lerp(OY, ty, o)} c={ar.kind === 0 ? "#fff" : mix("#FFFFFF", col(ar.kind), lin(60, 76))} w={ar.kind === 0 ? 3 : 5} o={o * op} head={ar.kind === 0 ? 14 : 20} />; })}
      <circle cx={OX} cy={OY} r={6} fill="#fff" opacity={e(0)} />
    </svg>
    {[[e1, EG.phi, C.peach, EG.l1, e(152)], [e2, EG.phi + Math.PI / 2, SKY, EG.l2, e(160)]].map(([tp, ang, c, l, o], k) => { const t = tp as number[], a = ang as number; return (
      <div key={k} style={{ position: "absolute", left: t[0] + Math.cos(a) * 48, top: t[1] - Math.sin(a) * 48, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * (o as number)})`, opacity: o as number }}>
        <Pill size={20}><span style={{ width: 12, height: 12, borderRadius: 6, background: c as string }} />×{(l as number).toFixed(2)}</Pill>
      </div>); })}
    <div style={{ position: "absolute", left: 1270, top: 330, ...T, fontSize: 24, color: C.text2, opacity: e(96), width: 520 }}>Most arrows get turned off their line.</div>
    <Glass style={{ position: "absolute", left: 1270, top: 400, padding: "22px 34px", ...DARKGLASS, opacity: e(132), display: "flex", flexDirection: "column", gap: 10 }}>
      {[[C.peach, "v₁", EG.l1, 140], [SKY, "v₂", EG.l2, 150]].map(([c, v, l, at]) => (
        <div key={v as string} style={{ display: "flex", gap: 14, alignItems: "baseline", ...NUM(44), letterSpacing: "-0.02em" }}>
          <Tm o={e(at as number)} c={C.text2}>A</Tm><Tm o={e(at as number)} c={c as string}>{v}</Tm><Tm o={e((at as number) + 4)} c={C.text2}>=</Tm>
          <Tm o={e((at as number) + 6)} c={c as string}>{(l as number).toFixed(2)}</Tm><Tm o={e((at as number) + 8)} c={c as string}>{v}</Tm>
        </div>))}
      <div style={{ ...T, fontSize: 19, color: C.text2, opacity: e(158) }}>same direction, only longer or shorter</div>
    </Glass>
    <Aha text="Eigenvectors are the directions a transformation can't turn." />
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 7 · Covariance ellipse: a circle morphs into the shape of the cloud; long axis = the market
const CE = (() => {
  const r = rng(4417), cl = (v: number) => Math.max(-2.6, Math.min(2.6, v));
  const pts = Array.from({ length: 200 }, () => { const z1 = gauss(r), z2 = gauss(r); return [cl(z1), cl(0.8 * z1 + 0.6 * z2)] as [number, number]; });
  const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const sxx = pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0) / pts.length, syy = pts.reduce((s, p) => s + (p[1] - my) ** 2, 0) / pts.length, sxy = pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / pts.length;
  const ang = 0.5 * Math.atan2(2 * sxy, sxx - syy), mm = (sxx + syy) / 2, q = Math.sqrt(((sxx - syy) / 2) ** 2 + sxy * sxy);
  return { pts, mx, my, ang, l1: mm + q, l2: mm - q, share: (mm + q) / (2 * mm) };
})();
export const CovarianceEllipse: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const OX = 700, OY = 515, S = 78, cx = OX + CE.mx * S, cy = OY - CE.my * S;
  const mo = lin(64, 112, EASE_INOUT), r0 = 2 * Math.sqrt((CE.l1 + CE.l2) / 2) * S;
  const RX = 2 * Math.sqrt(CE.l1) * S, RY = 2 * Math.sqrt(CE.l2) * S;
  const rx = lerp(r0, RX, mo), ry = lerp(r0, RY, mo), rot = (-CE.ang * 180 / Math.PI) * mo;
  const u = [Math.cos(CE.ang), -Math.sin(CE.ang)], v = [-Math.sin(CE.ang), -Math.cos(CE.ang)];
  const g1 = lin(116, 136, EASE_INOUT), g2 = lin(128, 146, EASE_INOUT), L1 = RX * 1.12, L2 = RY * 1.45;
  const b1 = lin(144, 170, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.62}>
    <Header title="What shape do two assets make together?" sub="200 days of returns · each dot is one day" />
    <svg width={1920} height={1080} style={FULL}>
      <g opacity={e(0)}>
        <line x1={OX - 270} x2={OX + 270} y1={OY} y2={OY} stroke="#fff" strokeOpacity={0.2} />
        <line x1={OX} x2={OX} y1={295} y2={735} stroke="#fff" strokeOpacity={0.2} />
      </g>
      <text x={OX + 270} y={OY + 34} textAnchor="end" fill={C.text2} fontFamily={display} fontSize={19} opacity={e(4)}>Asset A →</text>
      <text x={OX + 14} y={312} fill={C.text2} fontFamily={display} fontSize={19} opacity={e(4)}>Asset B ↑</text>
      {CE.pts.map(([x, y], k) => { const o = e(2 + k * 0.2); return <circle key={k} cx={OX + x * S} cy={OY - y * S} r={4.5 * o} fill="#fff" fillOpacity={0.55} opacity={o} />; })}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${rot} ${cx} ${cy})`} fill="#fff" fillOpacity={0.04} stroke="#fff" strokeOpacity={0.85} strokeWidth={2.5} {...draw(lin(42, 62, EASE_INOUT))} />
      <line x1={cx - u[0] * L1} y1={cy - u[1] * L1} x2={cx + u[0] * L1} y2={cy + u[1] * L1} stroke={C.peach} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="5 8" opacity={g1} />
      <Arrow x1={cx} y1={cy} x2={cx + u[0] * L1 * g1} y2={cy + u[1] * L1 * g1} c={C.peach} w={5} o={g1 > 0 ? 1 : 0} head={22} />
      <Arrow x1={cx} y1={cy} x2={cx + v[0] * L2 * g2} y2={cy + v[1] * L2 * g2} c={SKY} w={4} o={g2 > 0 ? 1 : 0} head={16} />
      <text x={cx + v[0] * (L2 + 30)} y={cy + v[1] * (L2 + 30) + 6} textAnchor="middle" fill={SKY} fontFamily={display} fontSize={22} opacity={lin(140, 152)}>the rest</text>
    </svg>
    <div style={{ position: "absolute", left: cx + u[0] * (L1 + 30), top: cy + u[1] * (L1 + 30), transform: `translate(-20%, -50%) scale(${0.9 + 0.1 * e(134)})`, opacity: e(134) }}><Pill size={22}><span style={{ width: 12, height: 12, borderRadius: 6, background: C.peach }} />the market</Pill></div>
    <Glass style={{ position: "absolute", left: 1260, top: 380, width: 470, padding: "24px 34px", ...DARKGLASS, opacity: e(140), transform: `translateY(${(1 - e(140)) * 14}px)` }}>
      <div style={{ ...T, fontSize: 21, color: C.text2 }}>Share of all movement</div>
      {[[C.peach, "the market", CE.share], [SKY, "the rest", 1 - CE.share]].map(([c, n, s], i) => (
        <div key={i} style={{ marginTop: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ ...T, fontSize: 22, color: c as string }}>{n}</span>
            <span style={{ ...NUM(46), color: c as string }}>{Math.round((s as number) * 100 * b1)}%</span>
          </div>
          <div style={{ height: 8, borderRadius: 4, background: "rgba(255,255,255,0.1)", marginTop: 6 }}><div style={{ width: `${(s as number) * 100 * b1}%`, height: "100%", borderRadius: 4, background: c as string }} /></div>
        </div>))}
    </Glass>
    <Aha text="Most of the movement lies along one line." />
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 8 · Geometric vs arithmetic mean: +50% then −50%; a 1.5 × 0.5 rectangle becomes a √0.75 square
export const GeoVsArith: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const Y0 = 540, BH = 300, bu = e(8), bd = e(18);
  const W0 = 450, H0 = 150, SQ = Math.sqrt(W0 * H0), CXR = 1290;
  const rb = lin(66, 92, EASE_INOUT), m = lin(104, 146, EASE_INOUT);
  const W = W0 ** (1 - m) * SQ ** m, H = (W0 * H0) / W, L = CXR - W / 2, R = CXR + W / 2, TOP = Y0 - H / 2, BOT = Y0 + H / 2;
  const ce = mix(POS, C.peach, m), cs = mix(NEG, C.peach, m), gl = lin(150, 166, EASE_INOUT), sq = lin(140, 154);
  return (<Wrap bg={bg} prog={0.7}>
    <Header title="Up 50%, then down 50%. Where are you?" sub="Two ways to average the same two returns" />
    <div style={{ position: "absolute", left: 230, top: 292, ...NUM(28), color: C.text2, opacity: e(20) }}>$100 → $150 → $75</div>
    <svg width={1920} height={1080} style={FULL}>
      <rect x={290} width={110} y={Y0 - BH * 0.5 * bu} height={BH * 0.5 * bu} rx={6} fill={POS} fillOpacity={0.85} />
      <rect x={460} width={110} y={Y0} height={BH * 0.5 * bd} rx={6} fill={NEG} fillOpacity={0.85} />
      <line x1={240} x2={620} y1={Y0} y2={Y0} stroke="#fff" strokeOpacity={0.75} strokeWidth={2.5} strokeDasharray="8 8" opacity={lin(36, 52)} />
      <line x1={240} x2={lerp(240, 620, gl)} y1={Y0 + 0.134 * BH} y2={Y0 + 0.134 * BH} stroke={C.peach} strokeWidth={3} strokeDasharray="8 8" opacity={gl > 0 ? 1 : 0} />
      <text x={345} y={Y0 - BH * 0.5 * bu - 18} textAnchor="middle" fill={POS} fontFamily={display} fontWeight={300} fontSize={40} letterSpacing="-0.03em" opacity={bu} style={tabular}>+50%</text>
      <text x={515} y={Y0 + BH * 0.5 * bd + 44} textAnchor="middle" fill={NEG} fontFamily={display} fontWeight={300} fontSize={40} letterSpacing="-0.03em" opacity={bd} style={tabular}>−50%</text>
      <text x={345} y={Y0 + 32} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={22} opacity={e(26)} style={tabular}>×1.5</text>
      <text x={515} y={Y0 - 14} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={22} opacity={e(30)} style={tabular}>×0.5</text>
      <text x={636} y={Y0 + 8} fill="#fff" fontFamily={display} fontSize={24} opacity={lin(44, 58)} style={tabular}>average 0%</text>
      <text x={636} y={Y0 + 0.134 * BH + 8} fill={C.peach} fontFamily={display} fontSize={24} opacity={lin(160, 172)} style={tabular}>real −13.4%</text>
      <rect x={L} y={TOP} width={W} height={H} fill={C.peach} fillOpacity={0.1 + 0.06 * m} opacity={rb} />
      <line x1={L} x2={lerp(L, R, rb)} y1={TOP} y2={TOP} stroke={ce} strokeWidth={3.5} opacity={rb > 0 ? 1 : 0} />
      <line x1={R} x2={lerp(R, L, rb)} y1={BOT} y2={BOT} stroke={ce} strokeWidth={3.5} opacity={rb > 0 ? 1 : 0} />
      <line x1={L} x2={L} y1={BOT} y2={lerp(BOT, TOP, rb)} stroke={cs} strokeWidth={3.5} opacity={rb > 0 ? 1 : 0} />
      <line x1={R} x2={R} y1={TOP} y2={lerp(TOP, BOT, rb)} stroke={cs} strokeWidth={3.5} opacity={rb > 0 ? 1 : 0} />
      <text x={CXR} y={TOP - 16} textAnchor="middle" fill={POS} fontFamily={display} fontWeight={300} fontSize={30} opacity={rb * (1 - lin(104, 118))} style={tabular}>1.5</text>
      <text x={L - 18} y={Y0 + 10} textAnchor="end" fill={NEG} fontFamily={display} fontWeight={300} fontSize={30} opacity={rb * (1 - lin(104, 118))} style={tabular}>0.5</text>
      <text x={CXR} y={TOP - 16} textAnchor="middle" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={30} opacity={sq} style={tabular}>0.866</text>
      <text x={L - 18} y={Y0 + 10} textAnchor="end" fill={C.peach} fontFamily={display} fontWeight={300} fontSize={30} opacity={sq} style={tabular}>0.866</text>
      <text x={CXR} y={Y0 + 8} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={22} opacity={lin(92, 102)} style={tabular}>area 0.75</text>
    </svg>
    <Formula x={900} y={286} o={e(66)} size={40}>
      <Tm o={e(68)} c={C.text2}>√(</Tm><Tm o={e(74)} c={POS}>1.5</Tm><Tm o={e(80)} c={C.text2}>×</Tm><Tm o={e(84)} c={NEG}>0.5</Tm><Tm o={e(88)} c={C.text2}>)</Tm>
      <Tm o={e(140)} c={C.text2}>=</Tm><Tm o={e(144)} c={C.peach}>0.866</Tm>
    </Formula>
    <div style={{ position: "absolute", left: 1460, top: 455, opacity: e(150), transform: `translateY(${(1 - e(150)) * 12}px)` }}>
      <div style={{ ...NUM(72), color: C.peach }}>−13.4%</div>
      <div style={{ ...T, fontSize: 22, color: C.text2, marginTop: 2 }}>per period, really</div>
    </div>
    <Aha text="Your money lives on the geometric mean." />
  </Wrap>);
};
