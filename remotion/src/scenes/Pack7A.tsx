// Round 7 · Pack A · abstract math made visual. 3 beats per 240-frame clip: setup (0–60) · transformation (60–170) · aha (170–225).
// All text stays above y≈840. Colour links: peach = primary quantity, sky = 2nd term, mint = 3rd term, coral = extremes.
import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Bg, BgMode } from "../style/Bg";
import { C, display, tabular, EASE, EASE_INOUT, POS, NEG } from "../style/tokens";
import { Glass, Header, Progress, Pill } from "../style/ui";
import { enter, exit, clamp, smoothPath, fmt } from "./common";
import { DARKGLASS, Stat, rng } from "./Pack4";

type P = { bg?: BgMode };
type Pt = readonly [number, number];
const LINEAR = (t: number) => t;
const useBase = () => { const f = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig(); return { f, fps, d: durationInFrames, e: (x: number) => enter(f, fps, x), lin: (a: number, b: number, ez: (t: number) => number = EASE) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ez }) }; };
const Wrap: React.FC<{ bg: BgMode; children: React.ReactNode; prog?: number }> = ({ bg, children, prog = 0.5 }) => { const { f, d } = useBase(); return <Bg mode={bg}><div style={{ position: "absolute", inset: 0, opacity: exit(f, d) }}>{children}</div><Progress from={prog} to={prog + 0.02} /></Bg>; };
const T: React.CSSProperties = { fontFamily: display, color: C.text };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rg = (n: number) => Array.from({ length: n }, (_, i) => i);
const SKY = "#9FC9D6";
const linePath = (pts: readonly Pt[], close = false) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") + (close ? " Z" : "");
const SvgText: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; anchor?: "start" | "middle" | "end"; fill?: string; o?: number; w?: number }> = ({ x, y, children, size = 18, anchor = "middle", fill = C.text2, o = 1, w = 400 }) => (
  <text x={x} y={y} textAnchor={anchor} fill={fill} opacity={o} fontFamily={display} fontWeight={w} fontSize={size} style={{ ...tabular, letterSpacing: "-0.01em" }}>{children}</text>
);

// staged subdivision: ns[k] → ns[k+1] eased over `dur` frames starting at starts[k]
const stage = (f: number, ns: number[], starts: number[], dur: number) => {
  let k = 0; while (k < starts.length && f >= starts[k]) k++;
  if (k === 0) return { a: ns[0], b: ns[0], t: 1, k: 0 };
  return { a: ns[k - 1], b: ns[k], t: interpolate(f, [starts[k - 1], starts[k - 1] + dur], [0, 1], { ...clamp, easing: EASE_INOUT }), k };
};

// ---------------------------------------------------------------- right panel: formula · stats · aha
const PX = 1290, PW = 520;
type Term = { t: string; c?: string; at: number; sup?: boolean };
const Formula: React.FC<{ terms: Term[]; size?: number }> = ({ terms, size = 46 }) => {
  const { e } = useBase(); const o = e(terms[0].at - 6);
  return (<Glass r={26} style={{ position: "absolute", left: PX, top: 300, padding: "24px 34px", ...DARKGLASS, opacity: o, transform: `translateY(${(1 - o) * 16}px)` }}>
    <div style={{ ...T, fontWeight: 300, fontSize: size, letterSpacing: "-0.03em", whiteSpace: "nowrap", ...tabular }}>
      {terms.map((x, i) => { const p = e(x.at); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", color: x.c ?? C.text, opacity: p, transform: `translateY(${(1 - p) * 10 + (x.sup ? -size * 0.42 : 0)}px)`, fontSize: x.sup ? "0.6em" : undefined }}>{x.t}</span>; })}
    </div>
  </Glass>);
};
const Stats: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 450 }) => <div style={{ position: "absolute", left: PX + 6, top, width: PW, display: "flex", gap: 48, whiteSpace: "nowrap" }}>{children}</div>;
const Aha: React.FC<{ children: React.ReactNode; at?: number; top?: number }> = ({ children, at = 172, top = 585 }) => {
  const { e } = useBase(); const p = e(at);
  return (<div style={{ position: "absolute", left: PX + 6, top, width: PW, opacity: p, transform: `translateY(${(1 - p) * 18}px)`, filter: p < 0.999 ? `blur(${(1 - p) * 10}px)` : undefined }}>
    <div style={{ width: 56 * p, height: 2, borderRadius: 2, background: C.peach, marginBottom: 22 }} />
    <div style={{ ...T, fontWeight: 300, fontSize: 42, lineHeight: 1.16, letterSpacing: "-0.025em" }}>{children}</div>
  </div>);
};

// ---------------------------------------------------------------- 1 · Derivative = slope everywhere
export const DerivativeSlope: React.FC<P> = ({ bg = "horizonThin" }) => {
  const { lin, e } = useBase();
  const L = 160, TOP = 300, W = 1040, X1 = 2 * Math.PI, K = W / X1, A = 95, B = 72, YF = 125, YD = 395;
  const sx = (x: number) => x * K, fy = (x: number) => YF - Math.sin(x) * A, dy = (x: number) => YD - Math.cos(x) * B;
  const xs = rg(161).map((i) => (i / 160) * X1);
  const draw = lin(4, 46, EASE_INOUT);
  const mv = lin(60, 168, EASE_INOUT);
  const xa = 0.3, x0 = lerp(xa, X1 - 0.3, mv);
  const dPts: Pt[] = [[sx(xa), dy(xa)], ...xs.filter((x) => x > xa && x < x0).map((x) => [sx(x), dy(x)] as const), [sx(x0), dy(x0)]];
  const px = sx(x0), py = fy(x0), m = (-Math.cos(x0) * A) / K;
  const nr = 1 / Math.hypot(1, m), tl = 200, run = 0.75 * K;
  const Q: Pt = [px + run, py], R: Pt = [px + run, py + m * run];
  const oT = e(34), oTri = e(42), oD = e(52);
  const slope = Math.cos(x0);
  return (<Wrap bg={bg} prog={0.4}>
    <Header title="What is a derivative, really?" sub="Slide a tangent along the curve and write down its slope" pills={["f(x) = sin x"]} />
    <svg width={W} height={500} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <line x1={0} x2={W} y1={YF} y2={YF} stroke="#fff" strokeOpacity={0.14 * e(4)} strokeDasharray="4 8" />
      <line x1={0} x2={W} y1={YD} y2={YD} stroke="#fff" strokeOpacity={0.14 * e(48)} strokeDasharray="4 8" />
      <SvgText x={-22} y={YF + 7} anchor="end" fill={C.text} size={22} o={e(6)}>f(x)</SvgText>
      <SvgText x={-22} y={YD + 7} anchor="end" fill={C.peach} size={22} o={oD}>slope</SvgText>
      <path d={smoothPath(xs.map((x) => [sx(x), fy(x)] as const))} pathLength={1} strokeDasharray={`${draw} 1`} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" />
      {/* drop line linking the point to its slope value */}
      <line x1={px} x2={px} y1={py + 12} y2={dy(x0) - 12} stroke="#fff" strokeOpacity={0.3 * oD} strokeDasharray="3 7" strokeWidth={1.5} />
      {/* rise / run triangle */}
      <g opacity={oTri}>
        <path d={linePath([[px, py], Q, R], true)} fill={C.peach} fillOpacity={0.1} />
        <line x1={px} x2={Q[0]} y1={py} y2={py} stroke={POS} strokeWidth={3} strokeLinecap="round" />
        <line x1={Q[0]} x2={R[0]} y1={Q[1]} y2={R[1]} stroke={SKY} strokeWidth={3} strokeLinecap="round" />
        <SvgText x={px + run / 2} y={py + (m < 0 ? 30 : -16)} fill={POS} size={20}>run</SvgText>
        <SvgText x={Q[0] + 14} y={(Q[1] + R[1]) / 2 + 7} anchor="start" fill={SKY} size={20} o={Math.min(1, Math.abs(m * run) / 24)}>rise</SvgText>
      </g>
      <line x1={px - tl * nr} x2={px + tl * nr} y1={py - tl * nr * m} y2={py + tl * nr * m} stroke={C.peach} strokeWidth={3} strokeLinecap="round" opacity={oT} />
      <circle cx={px} cy={py} r={9} fill="#fff" opacity={e(30)} />
      {/* derivative traced in sync */}
      {mv > 0.001 && <path d={smoothPath(dPts)} fill="none" stroke={C.peach} strokeWidth={3.5} strokeLinecap="round" />}
      <circle cx={px} cy={dy(x0)} r={8} fill={C.peach} opacity={oD} />
      <SvgText x={px} y={dy(x0) + (slope > 0 ? -22 : 36)} fill={C.peach} size={22} w={300} o={oD}>{`${slope >= 0 ? "+" : "−"}${Math.abs(slope).toFixed(2)}`}</SvgText>
      <SvgText x={W} y={YD + B + 46} anchor="end" size={18} o={e(176) * 0.9}>slope of sin x is cos x</SvgText>
    </svg>
    <Formula terms={[{ t: "slope", c: C.peach, at: 64 }, { t: " = ", at: 70 }, { t: "rise", c: SKY, at: 76 }, { t: " ÷ ", at: 82 }, { t: "run", c: POS, at: 88 }]} />
    <Stats>
      <Stat k="Slope right here" v={`${slope >= 0 ? "+" : "−"}${Math.abs(slope).toFixed(2)}`} o={e(70)} color={C.peach} size={52} />
      <Stat k="Height" v={`${Math.sin(x0) >= -0.005 ? "+" : "−"}${Math.abs(Math.sin(x0)).toFixed(2)}`} o={e(76)} size={52} />
    </Stats>
    <Aha>The derivative is just the slope, everywhere at once.</Aha>
  </Wrap>);
};

// ---------------------------------------------------------------- 2 · Integral = thin slices added up
export const IntegralArea: React.FC<P> = ({ bg = "horizonThin" }) => {
  const { f, lin, e } = useBase();
  const L = 180, TOP = 320, W = 1000, H = 440;
  const fx = (x: number) => x * x;
  const X = (x: number) => x * W, Y = (v: number) => H - v * H;
  const st = stage(f, [4, 8, 16, 64], [66, 98, 130], 26);
  const hs = rg(st.b).map((j) => { const p = Math.floor((j * st.a) / st.b); const h = lerp(fx((p + 0.5) / st.a), fx((j + 0.5) / st.b), st.t); return st.k === 0 ? h * e(24 + j * 6) : h; });
  const area = hs.reduce((s, h) => s + h / st.b, 0);
  const n = st.t > 0.5 ? st.b : st.a;
  const cw = W / st.b, gap = st.b > 32 ? 0.6 : 2;
  const jh = Math.floor(0.75 * st.b), hh = hs[jh];
  const curve = rg(101).map((i) => [X(i / 100), Y(fx(i / 100))] as const);
  const oH = e(60);
  return (<Wrap bg={bg} prog={0.41}>
    <Header title="How do you measure a curved area?" sub="Cut it into rectangles, then keep cutting" pills={["Area under x² from 0 to 1"]} />
    <svg width={W} height={H + 60} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <defs><linearGradient id="IntegralAreaF" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.12} /><stop offset="1" stopColor="#fff" stopOpacity={0.02} /></linearGradient></defs>
      <path d={`${smoothPath(curve)} L${W},${H} L0,${H} Z`} fill="url(#IntegralAreaF)" opacity={e(20)} />
      {hs.map((h, j) => <rect key={j} x={j * cw + gap / 2} y={Y(h)} width={Math.max(0.5, cw - gap)} height={H - Y(h)} rx={st.b > 32 ? 0 : 3} fill={C.peach} fillOpacity={0.26} stroke={C.peach} strokeOpacity={0.85} strokeWidth={st.b > 32 ? 0.5 : 1.3} />)}
      <line x1={0} x2={W} y1={H} y2={H} stroke="#fff" strokeOpacity={0.4} strokeWidth={1.5} />
      <path d={smoothPath(curve)} pathLength={1} strokeDasharray={`${lin(4, 40, EASE_INOUT)} 1`} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" />
      {/* one slice decoded: height = f(x) (sky), width = Δx (mint) */}
      <g opacity={oH}>
        <line x1={jh * cw + cw / 2} x2={jh * cw + cw / 2} y1={H} y2={Y(hh)} stroke={SKY} strokeWidth={3} strokeLinecap="round" />
        <SvgText x={jh * cw - 12} y={Y(hh / 2) + 7} anchor="end" fill={SKY} size={20}>f(x)</SvgText>
        <path d={`M${jh * cw + gap},${H + 12} v8 H${(jh + 1) * cw - gap} v-8`} fill="none" stroke={POS} strokeWidth={2.5} strokeLinejoin="round" />
        <SvgText x={jh * cw + cw / 2} y={H + 46} fill={POS} size={20}>Δx</SvgText>
      </g>
      <SvgText x={0} y={H + 34} size={18} o={e(10)}>0</SvgText>
      <SvgText x={W} y={H + 34} size={18} o={e(10)}>1</SvgText>
    </svg>
    <Formula terms={[{ t: "Area", c: C.peach, at: 64 }, { t: " ≈ Σ ", at: 70 }, { t: "f(x)", c: SKY, at: 76 }, { t: " · ", at: 82 }, { t: "Δx", c: POS, at: 88 }]} />
    <Stats>
      <Stat k="Slices" v={`${n}`} o={e(30)} size={52} />
      <Stat k={f < 166 ? "Area so far" : "Exact area = 1/3"} v={area.toFixed(4)} o={e(34)} color={C.peach} size={52} />
    </Stats>
    <Aha>An integral is infinitely many thin slices added up.</Aha>
  </Wrap>);
};

// ---------------------------------------------------------------- 3 · π as a limit of polygons
export const LimitPi: React.FC<P> = ({ bg = "horizonThin" }) => {
  const { f, lin, e } = useBase();
  const L = 140, TOP = 300, cx = 340, cy = 255, R = 235;
  const st = stage(f, [6, 12, 24, 96], [62, 94, 126], 28);
  const vert = (n: number, i: number): Pt => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
  const pts: Pt[] = rg(st.b).map((j) => { const u = (j * st.a) / st.b, p = Math.floor(u), fr = u - p; const v0 = vert(st.a, p), v1 = vert(st.a, p + 1); const on = vert(st.b, j); return [lerp(lerp(v0[0], v1[0], fr), on[0], st.t), lerp(lerp(v0[1], v1[1], fr), on[1], st.t)]; });
  const per = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + Math.hypot(q[0] - p[0], q[1] - p[1]); }, 0);
  const ratio = per / (2 * R);
  const n = st.t > 0.5 ? st.b : st.a;
  // vertical number line 3.00 → 3.16
  const NX = 860, NY0 = 470, NY1 = 30, ny = (v: number) => NY0 - ((v - 3) / 0.16) * (NY0 - NY1);
  const marks = [6, 12, 24, 96].map((k) => ({ k, v: k * Math.sin(Math.PI / k) }));
  return (<Wrap bg={bg} prog={0.42}>
    <Header title="Can straight lines find π?" sub="Polygons inside a circle, with more and more sides" pills={["6 → 12 → 24 → 96 sides"]} />
    <svg width={1100} height={500} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={1.5} pathLength={1} strokeDasharray={`${lin(4, 40, EASE_INOUT)} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
      <path d={linePath(pts, true)} fill={C.peach} fillOpacity={0.07 * e(40)} stroke={C.peach} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={`${lin(18, 54, EASE_INOUT)} 1`} />
      {st.b <= 24 && pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={4} fill={C.peach} opacity={e(50) * (st.b === 24 ? 1 - st.t : 1)} />)}
      <g opacity={e(44)}>
        <line x1={cx - R} x2={cx + R} y1={cy} y2={cy} stroke={SKY} strokeWidth={3} strokeLinecap="round" />
        <SvgText x={cx} y={cy + 30} fill={SKY} size={20}>diameter</SvgText>
      </g>
      <SvgText x={cx + R * 0.78} y={cy - R * 0.86} anchor="start" fill={C.peach} size={20} o={e(50)}>perimeter</SvgText>
      {/* number line */}
      <g opacity={e(56)}>
        <line x1={NX} x2={NX} y1={NY0} y2={NY1} stroke="#fff" strokeOpacity={0.35} strokeWidth={1.5} />
        {[3, 3.05, 3.1, 3.15].map((v) => <g key={v}><line x1={NX - 8} x2={NX} y1={ny(v)} y2={ny(v)} stroke="#fff" strokeOpacity={0.4} /><SvgText x={NX - 16} y={ny(v) + 6} anchor="end" size={16}>{v.toFixed(2)}</SvgText></g>)}
        <line x1={NX - 4} x2={NX + 150} y1={ny(Math.PI)} y2={ny(Math.PI)} stroke={C.peach} strokeOpacity={0.7} strokeDasharray="5 6" strokeWidth={1.5} />
        <SvgText x={NX + 158} y={ny(Math.PI) + 7} anchor="start" fill={C.peach} size={22}>π</SvgText>
        {marks.filter((m) => m.k < n || (m.k === n && st.t >= 1)).map((m) => <g key={m.k}><circle cx={NX} cy={ny(m.v)} r={4} fill="#fff" opacity={0.6} /><SvgText x={NX + 26} y={ny(m.v) + (m.k === 96 ? 22 : 6)} anchor="start" size={15} o={m.k === 96 ? 0 : 0.8}>{`${m.k}`}</SvgText></g>)}
        <circle cx={NX} cy={ny(ratio)} r={9} fill={C.peach} />
      </g>
    </svg>
    <Formula size={38} terms={[{ t: "π", at: 64 }, { t: " ≈ ", at: 70 }, { t: "perimeter", c: C.peach, at: 76 }, { t: " ÷ ", at: 82 }, { t: "diameter", c: SKY, at: 88 }]} />
    <Stats>
      <Stat k="Sides" v={`${n}`} o={e(30)} size={52} />
      <Stat k="Perimeter ÷ diameter" v={ratio.toFixed(5)} o={e(36)} color={C.peach} size={52} />
    </Stats>
    <Aha>Add sides forever and you land exactly on π. That's a limit.</Aha>
  </Wrap>);
};

// ---------------------------------------------------------------- 4 · e from compounding
export const EulerE: React.FC<P> = ({ bg = "horizonThin" }) => {
  const { f, lin, e } = useBase();
  const L = 200, TOP = 320, W = 1000, H = 440;
  const Y = (v: number) => H - (v / 3) * H;
  const st = stage(f, [1, 2, 4, 12, 365], [64, 90, 116, 142], 22);
  const g0 = lin(24, 54, EASE_INOUT);
  const own = (n: number, j: number) => Math.pow(1 + 1 / n, j + 1);
  const vs = rg(st.b).map((j) => (st.k === 0 ? lerp(1, 2, g0) : lerp(own(st.a, Math.floor((j * st.a) / st.b)), own(st.b, j), st.t)));
  const last = vs[vs.length - 1], prev = vs.length > 1 ? vs[vs.length - 2] : 1;
  const n = st.t > 0.5 ? st.b : st.a;
  const bw = W / st.b, gap = st.b > 40 ? 0 : 4;
  const ex = rg(101).map((i) => [(i / 100) * W, Y(Math.exp(i / 100))] as const);
  return (<Wrap bg={bg} prog={0.43}>
    <Header title="What if interest compounded nonstop?" sub="$1 at 100% a year, paid in more and more pieces" pills={["1 → 2 → 4 → 12 → 365 times"]} />
    <svg width={W} height={H + 50} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      {[1, 2, 3].map((v) => <g key={v} opacity={e(6)}><line x1={0} x2={W} y1={Y(v)} y2={Y(v)} stroke="#fff" strokeOpacity={0.12} strokeDasharray="4 8" /><SvgText x={-18} y={Y(v) + 6} anchor="end">{`$${v}`}</SvgText></g>)}
      {vs.map((v, j) => <g key={j}>
        <rect x={j * bw + gap / 2} y={Y(1)} width={Math.max(0.6, bw - gap)} height={H - Y(1)} fill="#fff" fillOpacity={0.09} />
        <rect x={j * bw + gap / 2} y={Y(v)} width={Math.max(0.6, bw - gap)} height={Math.max(0, Y(1) - Y(v))} fill={C.peach} fillOpacity={st.b > 40 ? 0.42 : 0.32} />
        {st.b <= 40 && <rect x={j * bw + gap / 2} y={Y(v) - 1} width={bw - gap} height={2.5} fill={C.peach} />}
      </g>)}
      {/* growth in the latest period (mint) on the final bar */}
      <rect x={W - bw + gap / 2} y={Y(last)} width={Math.max(3, bw - gap)} height={Math.max(0, Y(prev) - Y(last))} fill={POS} opacity={e(34)} />
      <rect x={W - bw + gap / 2} y={Y(last)} width={Math.max(3, bw - gap)} height={H - Y(last)} fill="none" stroke={C.peach} strokeWidth={2} opacity={e(30)} />
      <path d={smoothPath(ex)} fill="none" stroke={C.peach} strokeOpacity={0.8} strokeWidth={2} strokeDasharray="6 7" opacity={e(150)} />
      <g opacity={e(154)}>
        <line x1={0} x2={W + 20} y1={Y(Math.E)} y2={Y(Math.E)} stroke={C.peach} strokeOpacity={0.6} strokeDasharray="2 6" strokeWidth={1.5} />
        <SvgText x={W + 28} y={Y(Math.E) + 7} anchor="start" fill={C.peach} size={22}>e</SvgText>
      </g>
      <line x1={0} x2={W} y1={H} y2={H} stroke="#fff" strokeOpacity={0.4} strokeWidth={1.5} />
      <SvgText x={0} y={H + 32} anchor="start" size={18} o={e(10)}>start of year</SvgText>
      <SvgText x={W} y={H + 32} anchor="end" size={18} o={e(10)}>end of year</SvgText>
    </svg>
    <Formula terms={[{ t: "(1 + ", at: 64 }, { t: "1/n", c: POS, at: 70 }, { t: ")", at: 74 }, { t: "n", c: SKY, at: 80, sup: true }, { t: "  →  ", at: 86 }, { t: "e", c: C.peach, at: 92 }]} />
    <Stats>
      <Stat k="Paid out" v={`${n}×`} o={e(30)} color={SKY} size={52} />
      <Stat k="$1 becomes" v={`$${last.toFixed(5)}`} o={e(36)} color={C.peach} size={52} />
    </Stats>
    <Aha>e is what money becomes when growth never stops compounding.</Aha>
  </Wrap>);
};

// ---------------------------------------------------------------- 5 · Doubling on a chessboard
const WORDS: [number, string][] = [[1e18, "quintillion"], [1e15, "quadrillion"], [1e12, "trillion"], [1e9, "billion"], [1e6, "million"]];
const words = (k: number) => { const v = Math.pow(2, k); for (const [d, nm] of WORDS) if (v >= d) return `${fmt(v / d, 1)} ${nm}`; return fmt(v); };
export const Doubling: React.FC<P> = ({ bg = "horizonThin" }) => {
  const { f, e } = useBase();
  const GL = 140, GT = 310, CS = 58;
  const kf = interpolate(f, [24, 160], [0, 63], { ...clamp, easing: LINEAR });
  const cur = Math.floor(kf);
  const lit = (k: number) => Math.max(0, Math.min(1, kf - k + 1));
  const BL = 690, BW = 560, BH = 440, BT = 330, bw = BW / 64;
  const IX = 20, IY = 16, IW = 250, IH = 130;
  return (<Wrap bg={bg} prog={0.44}>
    <Header title="What happens if you keep doubling?" sub="One grain on the first square, then double on every square after" pills={["8 × 8 chessboard"]} />
    <svg width={8 * CS} height={8 * CS} style={{ position: "absolute", left: GL, top: GT, overflow: "visible" }}>
      {rg(64).map((k) => { const r = Math.floor(k / 8), c = k % 8; const o = lit(k); return (<g key={k}>
        <rect x={c * CS + 2} y={r * CS + 2} width={CS - 4} height={CS - 4} rx={8} fill="#fff" fillOpacity={0.05 * e(4 + r * 2)} stroke="#fff" strokeOpacity={0.14 * e(4 + r * 2)} />
        <rect x={c * CS + 2} y={r * CS + 2} width={CS - 4} height={CS - 4} rx={8} fill={C.peach} fillOpacity={o * (0.1 + 0.75 * (k / 63))} />
        {k < 10 && <SvgText x={c * CS + CS / 2} y={r * CS + CS / 2 + 6} size={k < 7 ? 18 : 15} fill={C.text} w={300} o={o}>{fmt(Math.pow(2, k))}</SvgText>}
      </g>); })}
      <rect x={(cur % 8) * CS + 1} y={Math.floor(cur / 8) * CS + 1} width={CS - 2} height={CS - 2} rx={9} fill="none" stroke={SKY} strokeWidth={3} opacity={e(24)} />
    </svg>
    <svg width={BW} height={BH + 40} style={{ position: "absolute", left: BL, top: BT, overflow: "visible" }}>
      {/* linear scale: rescales to the newest square, so everything before it collapses */}
      {rg(64).map((j) => { const o = lit(j); if (o <= 0) return null; const h = BH * Math.pow(2, j - kf) * o; return <rect key={j} x={j * bw + 1} y={BH - h} width={bw - 2} height={h} rx={1.5} fill={C.peach} fillOpacity={j === cur ? 1 : 0.7} />; })}
      <line x1={0} x2={BW} y1={BH} y2={BH} stroke="#fff" strokeOpacity={0.4} strokeWidth={1.5} />
      <SvgText x={BW} y={BH + 32} anchor="end" size={18} o={e(30)}>linear scale · square 1 → 64</SvgText>
      {/* log inset: the same bars become an even staircase */}
      <g opacity={e(96)}>
        <rect x={IX} y={IY} width={IW} height={IH} rx={16} fill="rgba(4,9,13,0.92)" stroke="#fff" strokeOpacity={0.18} />
        {rg(64).map((j) => { const o = lit(j); if (o <= 0) return null; const h = (IH - 46) * ((j + 1) / 64) * o; return <rect key={j} x={IX + 16 + j * ((IW - 32) / 64)} y={IY + IH - 14 - h} width={(IW - 32) / 64 - 0.6} height={h} fill={SKY} fillOpacity={0.85} />; })}
        <SvgText x={IX + 16} y={IY + 28} anchor="start" size={16} fill={SKY}>log scale</SvgText>
      </g>
    </svg>
    <Formula terms={[{ t: "grains", c: C.peach, at: 64 }, { t: " = 2", at: 70 }, { t: "square − 1", c: SKY, at: 76, sup: true }]} />
    <Stats>
      <Stat k="Square" v={`${cur + 1}`} o={e(28)} color={SKY} size={48} />
      <Stat k="Grains on it" v={words(cur)} o={e(32)} color={C.peach} size={48} />
    </Stats>
    <Aha>Doubling looks like nothing — until it's everything.</Aha>
  </Wrap>);
};

// ---------------------------------------------------------------- 6 · Linear axis → log axis
const LS_SERIES = (() => { const r = rng(1010); return rg(121).map((i) => { const t = (i / 120) * 10; return [t, Math.pow(10, 0.3 * t) * Math.exp(0.22 * (r() - 0.5) * Math.sin((Math.PI * t) / 10))] as const; }); })();
export const LogScale: React.FC<P> = ({ bg = "horizonThin" }) => {
  const { lin, e } = useBase();
  const L = 240, TOP = 320, W = 960, H = 430;
  const m = lin(70, 150, EASE_INOUT);
  const yv = (v: number) => lerp(H - (v / 1000) * H, H - (Math.log10(Math.max(v, 1e-3)) / 3) * H, m);
  const xt = (t: number) => (t / 10) * W;
  const pts = LS_SERIES.map(([t, v]) => [xt(t), yv(v)] as const);
  const ticks: { v: number; o: number }[] = [{ v: 1, o: m }, { v: 10, o: m }, { v: 100, o: 1 }, { v: 250, o: 1 - m }, { v: 500, o: 1 - m }, { v: 750, o: 1 - m }, { v: 1000, o: 1 }];
  const dec = [1, 10, 100, 1000];
  return (<Wrap bg={bg} prog={0.45}>
    <Header title="Why do charts use a log scale?" sub="The same price, first on a normal axis, then on a log axis" pills={["Grows ×10 every 3⅓ years"]} />
    <svg width={W} height={H + 50} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      {ticks.map(({ v, o }) => <g key={v} opacity={o * e(6)}><line x1={0} x2={W} y1={yv(v)} y2={yv(v)} stroke="#fff" strokeOpacity={0.12} strokeDasharray="4 8" /><SvgText x={-18} y={yv(v) + 6} anchor="end" fill={dec.includes(v) && m > 0.5 ? SKY : C.text2}>{fmt(v)}</SvgText></g>)}
      <SvgText x={-18} y={H + 6} anchor="end" o={(1 - m) * e(6)}>0</SvgText>
      {/* equal ×10 steps on the log axis (sky) */}
      {[0, 1, 2].map((k) => { const o = e(150 + k * 6); const y0 = yv(dec[k]), y1 = yv(dec[k + 1]); return <g key={k} opacity={o}>
        <path d={`M${-74},${y0 - 4} h-8 V${y1 + 4} h8`} fill="none" stroke={SKY} strokeWidth={2.5} strokeLinejoin="round" />
        <SvgText x={-92} y={(y0 + y1) / 2 + 7} anchor="end" fill={SKY} size={20}>×10</SvgText>
      </g>; })}
      <path d={smoothPath(pts)} pathLength={1} strokeDasharray={`${lin(4, 50, EASE_INOUT)} 1`} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
      <line x1={xt(0)} y1={yv(1)} x2={xt(10)} y2={yv(1000)} stroke={C.peach} strokeWidth={2.5} strokeDasharray="7 8" opacity={e(160)} />
      {dec.map((v, k) => <circle key={v} cx={xt((k * 10) / 3)} cy={yv(v)} r={8} fill={POS} opacity={e(148 + k * 5)} />)}
      <line x1={0} x2={W} y1={H} y2={H} stroke="#fff" strokeOpacity={0.4} strokeWidth={1.5} />
      {[0, 5, 10].map((t) => <SvgText key={t} x={xt(t)} y={H + 32} size={18} o={e(10)}>{`year ${t}`}</SvgText>)}
    </svg>
    <div style={{ position: "absolute", left: L + 24, top: TOP - 6, opacity: e(20) }}><Pill size={18}>{m < 0.5 ? "Linear axis" : "Log axis"}</Pill></div>
    <Formula size={40} terms={[{ t: "log P", c: SKY, at: 64 }, { t: " = log P₀ + ", at: 72 }, { t: "r · t", c: C.peach, at: 80 }]} />
    <Stats>
      <Stat k="Each ×10 takes" v="3.3 years" o={e(150)} color={POS} size={52} />
      <Stat k="Shape" v={m < 0.5 ? "Curve" : "Line"} o={e(30)} color={C.peach} size={52} />
    </Stats>
    <Aha>On a log scale, equal steps mean equal percentages.</Aha>
  </Wrap>);
};

// ---------------------------------------------------------------- 7 · Fat tail → straight line on log-log
const PL_BINS = (() => { const r = rng(3303); return rg(40).map((i) => { const x = i + 1; return { x, h: Math.pow(x, -3) * (i === 0 ? 1 : 1 + (r() - 0.5) * 0.3) }; }); })();
export const PowerLaw: React.FC<P> = ({ bg = "horizonThin" }) => {
  const { lin, e } = useBase();
  const L = 210, TOP = 320, W = 1000, H = 430, TAIL = 8;
  const m = lin(70, 146, EASE_INOUT);
  const bw = W / 40;
  const xl = (x: number) => (x - 0.5) * bw, xg = (x: number) => 20 + (Math.log10(x) / Math.log10(40)) * (W - 40);
  const yl = (h: number) => H - h * H, yg = (h: number) => H - ((Math.log10(h) + 5) / 5) * H;
  const fitA = 1, fitB = 40; // fitted line spans the whole sample
  const fit = lin(148, 172, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.46}>
    <Header title="How often do huge moves happen?" sub="Daily move sizes, counted, then redrawn on log–log axes" pills={["Fat-tailed sample"]} />
    <svg width={W} height={H + 50} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      {[0, -2, -4].map((p) => <g key={p} opacity={m * e(6)}><line x1={0} x2={W} y1={yg(Math.pow(10, p))} y2={yg(Math.pow(10, p))} stroke="#fff" strokeOpacity={0.12} strokeDasharray="4 8" /><SvgText x={-16} y={yg(Math.pow(10, p)) + 6} anchor="end">{p === 0 ? "most common" : `1 in ${fmt(Math.pow(10, -p))}`}</SvgText></g>)}
      {PL_BINS.map(({ x, h }, i) => {
        const tail = x >= TAIL, o = e(10 + i * 1.2);
        const cxp = lerp(xl(x), xg(x), m), top = lerp(yl(h * o), yg(h) - 7, m);
        const w = lerp(bw * 0.78, 14, m), ht = lerp(H - yl(h * o), 14, m);
        return <rect key={x} x={cxp - w / 2} y={top} width={w} height={Math.max(0.8, ht)} rx={lerp(2, 7, m)} fill={tail ? NEG : "#fff"} fillOpacity={tail ? 0.95 : 0.75} opacity={o} />;
      })}
      <line x1={xg(fitA)} y1={yg(Math.pow(fitA, -3))} x2={lerp(xg(fitA), xg(fitB), fit)} y2={lerp(yg(Math.pow(fitA, -3)), yg(Math.pow(fitB, -3)), fit)} stroke={C.peach} strokeWidth={3} strokeLinecap="round" opacity={fit > 0 ? 1 : 0} />
      <g opacity={e(40) * (1 - m)}>
        <path d={`M${xl(TAIL) - bw / 2},${H - 26} h0 v-8 H${W} v8`} fill="none" stroke={NEG} strokeWidth={2} />
        <SvgText x={(xl(TAIL) + W) / 2} y={H - 46} fill={NEG} size={20}>rare big moves — almost invisible</SvgText>
      </g>
      <SvgText x={xg(25)} y={yg(Math.pow(25, -3)) - 30} fill={NEG} size={20} o={e(160)}>same line</SvgText>
      <line x1={0} x2={W} y1={H} y2={H} stroke="#fff" strokeOpacity={0.4} strokeWidth={1.5} />
      <SvgText x={0} y={H + 32} anchor="start" size={18} o={e(10)}>small move</SvgText>
      <SvgText x={W} y={H + 32} anchor="end" size={18} o={e(10)}>huge move</SvgText>
    </svg>
    <div style={{ position: "absolute", left: L + 24, top: TOP - 6, opacity: e(20) }}><Pill size={18}>{m < 0.5 ? "Linear axes" : "Log–log axes"}</Pill></div>
    <Formula size={42} terms={[{ t: "how often", at: 64 }, { t: " ∝ ", at: 70 }, { t: "size", c: NEG, at: 76 }, { t: "−3", c: C.peach, at: 82, sup: true }]} />
    <Stats>
      <Stat k="Slope on log–log" v="−3" o={e(150)} color={C.peach} size={52} />
      <Stat k="10× bigger move" v="1000× rarer" o={e(160)} color={NEG} size={52} />
    </Stats>
    <Aha>Huge moves aren't flukes. They follow the same straight line.</Aha>
  </Wrap>);
};

// ---------------------------------------------------------------- 8 · Koch snowflake: infinite edge, finite area
const kochStep = (pts: readonly Pt[], t: number): Pt[] => {
  const out: Pt[] = []; const c = 0.5, s = -Math.sqrt(3) / 2; // rotate by −60°
  for (let i = 0; i < pts.length; i++) {
    const A = pts[i], B = pts[(i + 1) % pts.length]; const dx = (B[0] - A[0]) / 3, dy = (B[1] - A[1]) / 3;
    const P1: Pt = [A[0] + dx, A[1] + dy], P2: Pt = [A[0] + 2 * dx, A[1] + 2 * dy], mid: Pt = [A[0] + 1.5 * dx, A[1] + 1.5 * dy];
    const pk: Pt = [P1[0] + dx * c - dy * s, P1[1] + dx * s + dy * c];
    out.push(A, P1, [lerp(mid[0], pk[0], t), lerp(mid[1], pk[1], t)], P2);
  }
  return out;
};
const KOCH: Pt[][] = (() => { const l0: Pt[] = [-90, 30, 150].map((a) => [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)] as const); const lv = [l0]; for (let k = 0; k < 3; k++) lv.push(kochStep(lv[k], 1)); return lv; })();
const perim = (p: readonly Pt[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + Math.hypot(b[0] - a[0], b[1] - a[1]); }, 0);
const areaOf = (p: readonly Pt[]) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
export const KochFractal: React.FC<P> = ({ bg = "horizonThin" }) => {
  const { f, lin, e } = useBase();
  const L = 140, TOP = 300, cx = 470, cy = 270, R = 235;
  const st = stage(f, [0, 1, 2, 3, 4], [62, 90, 118, 146], 24);
  const unit = st.k === 0 ? KOCH[0] : kochStep(KOCH[st.a], st.t);
  const pts = unit.map((p) => [cx + p[0] * R, cy + p[1] * R] as const);
  const per = perim(unit) / perim(KOCH[0]), ar = areaOf(unit) / areaOf(KOCH[0]);
  const n = st.t > 0.5 ? st.b : st.a;
  const fo = e(32);
  return (<Wrap bg={bg} prog={0.47}>
    <Header title="Can a shape have an endless edge?" sub="Add a bump to the middle of every edge, again and again" pills={["Koch snowflake"]} />
    <svg width={1000} height={500} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={SKY} strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="5 8" opacity={e(100)} />
      <SvgText x={cx + R * 0.74} y={cy + R * 0.74 + 24} anchor="start" fill={SKY} size={18} o={e(108)}>area never leaves this circle</SvgText>
      <path d={linePath(pts, true)} fill={SKY} fillOpacity={0.16 * fo} stroke={C.peach} strokeWidth={2.5} strokeLinejoin="round" pathLength={1} strokeDasharray={`${lin(6, 48, EASE_INOUT)} 1`} />
    </svg>
    <div style={{ position: "absolute", left: L, top: TOP + 10, opacity: e(40) }}><Pill size={18}>{`Step ${n}`}</Pill></div>
    <Formula size={40} terms={[{ t: "edge → ∞", c: C.peach, at: 64 }, { t: "   ·   ", at: 72 }, { t: "area → 1.6×", c: SKY, at: 80 }]} />
    <Stats>
      <Stat k="Edge length" v={`×${per.toFixed(2)}`} o={e(36)} color={C.peach} size={52} />
      <Stat k="Area" v={`×${ar.toFixed(3)}`} o={e(40)} color={SKY} size={52} />
    </Stats>
    <Aha>Infinite edge, finite area — like a price path.</Aha>
  </Wrap>);
};
