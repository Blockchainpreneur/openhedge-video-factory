// Round 6 · Pack B · math, geometry and market concepts explained visually. Content stays above y≈820.
import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Bg, BgMode } from "../style/Bg";
import { C, display, tabular, EASE, EASE_INOUT, POS, NEG } from "../style/tokens";
import { Pill, Glass, Header, Progress } from "../style/ui";
import { enter, exit, clamp, smoothPath, fmt } from "./common";
import { DARKGLASS, Stat, rng } from "./Pack4";

type P = { bg?: BgMode };
type Pt = readonly [number, number];
const LINEAR = (t: number) => t;
const useBase = () => { const f = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig(); return { f, fps, d: durationInFrames, e: (x: number) => enter(f, fps, x), lin: (a: number, b: number, ez: (t: number) => number = EASE) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ez }) }; };
const Wrap: React.FC<{ bg: BgMode; children: React.ReactNode; prog?: number }> = ({ bg, children, prog = 0.5 }) => { const { f, d } = useBase(); return <Bg mode={bg}><div style={{ position: "absolute", inset: 0, opacity: exit(f, d) }}>{children}</div><Progress from={prog} to={prog + 0.02} /></Bg>; };
const T: React.CSSProperties = { fontFamily: display, color: C.text };
const NUM: React.CSSProperties = { ...T, fontWeight: 300, letterSpacing: "-0.035em", ...tabular };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// opaque white → peach (pills keep dark text readable)
const wp = (t: number) => `rgb(${Math.round(lerp(255, 242, t))},${Math.round(lerp(255, 211, t))},${Math.round(lerp(255, 190, t))})`;
const linePath = (pts: readonly Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
// standard normals (Box-Muller, guarded against log 0)
const normals = (n: number, seed: number) => { const r = rng(seed); return Array.from({ length: n }, () => { const u = Math.max(1e-9, r()), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }); };
const SvgText: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; anchor?: "start" | "middle" | "end"; fill?: string; o?: number; w?: number }> = ({ x, y, children, size = 18, anchor = "middle", fill = C.text2, o = 1, w = 400 }) => (
  <text x={x} y={y} textAnchor={anchor} fill={fill} opacity={o} fontFamily={display} fontWeight={w} fontSize={size} style={{ ...tabular, letterSpacing: "-0.01em" }}>{children}</text>
);

// ---------------------------------------------------------------- 1 · Fibonacci squares + golden spiral
const FIB = [1, 1, 2, 3, 5, 8, 13, 21];
const FIB_SQ = (() => {
  // bounding box grows right, down, left, up; first square sits at the origin
  let x0 = 0, y0 = 0, x1 = 1, y1 = 1;
  const out: { x: number; y: number; s: number; dir: number }[] = [{ x: 0, y: 0, s: 1, dir: 3 }];
  for (let k = 1; k < FIB.length; k++) {
    const s = FIB[k], dir = (k - 1) % 4;
    let x = 0, y = 0;
    if (dir === 0) { x = x1; y = y0; x1 += s; } else if (dir === 1) { x = x0; y = y1; y1 += s; } else if (dir === 2) { x = x0 - s; y = y0; x0 -= s; } else { x = x0; y = y0 - s; y0 -= s; }
    out.push({ x, y, s, dir });
  }
  return { sq: out.map((q) => ({ ...q, x: q.x - x0, y: q.y - y0 })), w: x1 - x0, h: y1 - y0 };
})();
// one quarter arc per square: centre = corner, radius = side; end of each arc = start of the next
const FIB_ARC = (q: { x: number; y: number; s: number; dir: number }): [Pt, Pt, Pt] => {
  const { x, y, s } = q;
  if (q.dir === 0) return [[x, y + s], [x, y], [x + s, y + s]];
  if (q.dir === 1) return [[x, y], [x + s, y], [x, y + s]];
  if (q.dir === 2) return [[x + s, y], [x + s, y + s], [x, y]];
  return [[x + s, y + s], [x, y + s], [x + s, y]];
};
export const FibSpiral: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const u = 21, L = 200, TOP = 340;
  const pts: Pt[] = [];
  FIB_SQ.sq.forEach((q) => {
    const [c, a, b] = FIB_ARC(q);
    const a0 = Math.atan2(a[1] - c[1], a[0] - c[0]); let a1 = Math.atan2(b[1] - c[1], b[0] - c[0]);
    let da = a1 - a0; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; a1 = a0 + da;
    for (let k = pts.length ? 1 : 0; k <= 18; k++) { const t = lerp(a0, a1, k / 18); pts.push([(c[0] + Math.cos(t) * q.s) * u, (c[1] + Math.sin(t) * q.s) * u]); }
  });
  const sp = lin(66, 122, EASE_INOUT);
  const shown = FIB_SQ.sq.filter((_, k) => e(6 + k * 8) > 0.5).length;
  const last = Math.max(1, shown);
  return (<Wrap bg={bg} prog={0.3}>
    <Header title="Nature's favourite rectangle" sub="Fibonacci squares tiled one by one · then the golden spiral" pills={["1, 1, 2, 3, 5, 8, 13, 21", "φ ≈ 1.618"]} />
    <svg width={FIB_SQ.w * u} height={FIB_SQ.h * u} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      {FIB_SQ.sq.map((q, k) => { const p = e(6 + k * 8); const hot = k === last - 1 && sp < 0.02; const cx = (q.x + q.s / 2) * u, cy = (q.y + q.s / 2) * u; return (
        <g key={k} opacity={p} transform={`translate(${cx} ${cy}) scale(${0.86 + 0.14 * p}) translate(${-cx} ${-cy})`}>
          <rect x={q.x * u + 1.5} y={q.y * u + 1.5} width={q.s * u - 3} height={q.s * u - 3} rx={Math.min(10, q.s * 2)} fill={hot ? "rgba(242,211,190,0.22)" : `rgba(255,255,255,${0.03 + k * 0.012})`} stroke={hot ? C.peach : "rgba(255,255,255,0.45)"} strokeWidth={1.5} />
          <SvgText x={cx} y={cy + Math.max(12, q.s * u * 0.18) * 0.36} size={Math.max(12, q.s * u * 0.18)} fill={C.text} w={300}>{q.s}</SvgText>
        </g>); })}
      {sp > 0.001 && <path d={smoothPath(pts)} pathLength={1} strokeDasharray={`${sp} 1`} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />}
    </svg>
    <div style={{ position: "absolute", left: 1080, top: 350, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="Squares placed" v={`${shown} of ${FIB.length}`} o={e(8)} />
      <Stat k="Newest side" v={`${FIB[last - 1]} = ${last > 2 ? `${FIB[last - 3]} + ${FIB[last - 2]}` : "1"}`} o={e(14)} color={C.peach} />
      <Stat k="Rectangle 34 × 21" v={(34 / 21).toFixed(3)} o={e(70)} />
      <div style={{ opacity: e(96), transform: `translateY(${(1 - e(96)) * 12}px)` }}><Pill size={22}>Each square = the two before it</Pill></div>
    </div>
  </Wrap>);
};

// ---------------------------------------------------------------- 2 · Fibonacci retracement
const FR_LEVELS = [0.236, 0.382, 0.5, 0.618, 0.786];
const FR_SERIES = (() => {
  const r = rng(6180); const keys: [number, number][] = [[0, 100], [48, 160], [76, 160 - 0.618 * 60], [100, 141]];
  const out: number[] = [];
  for (let s = 0; s < keys.length - 1; s++) {
    const [i0, p0] = keys[s], [i1, p1] = keys[s + 1];
    for (let i = i0; i < i1; i++) { const t = (i - i0) / (i1 - i0); const v = lerp(p0, p1, (1 - Math.cos(Math.PI * t)) / 2) + (r() - 0.5) * 5.2 * Math.sin(Math.PI * t); out.push(s === 0 ? Math.min(160, Math.max(100, v)) : Math.min(160, Math.max(160 - 0.618 * 60, v))); }
  }
  out.push(keys[keys.length - 1][1]);
  return out;
})();
export const FibRetracement: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const s = FR_SERIES, L = 160, W = 1100, TOP = 350, H = 420, mn = 95, mx = 165;
  const lo = Math.min(...s.slice(0, 49)), hi = Math.max(...s.slice(0, 49)), iHi = s.indexOf(hi);
  const x = (i: number) => (i / (s.length - 1)) * W, y = (v: number) => H - ((v - mn) / (mx - mn)) * H;
  const lv = FR_LEVELS.map((r) => ({ r, p: hi - (hi - lo) * r }));
  const touch = 76, idx = iHi * lin(4, 50, EASE_INOUT) + (s.length - 1 - iHi) * lin(80, 122, EASE_INOUT);
  const hl = lin(104, 116);
  const pts = s.map((v, i) => [x(i), y(v)] as const);
  return (<Wrap bg={bg} prog={0.36}>
    <Header title="Where pullbacks pause, maybe" sub="Fibonacci levels measured from the swing low to the swing high" pills={[`Swing ${fmt(lo, 1)} → ${fmt(hi, 1)}`, "Sample swing"]} />
    <svg width={W} height={H + 40} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <defs><clipPath id="FibRetracementC"><rect width={x(idx) + 6} height={H + 40} y={-20} /></clipPath>
        <linearGradient id="FibRetracementF" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.16} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient></defs>
      <line x1={0} x2={W} y1={y(lo)} y2={y(lo)} stroke="#fff" strokeOpacity={0.28 * e(48)} strokeWidth={1.5} />
      <line x1={x(iHi)} x2={W} y1={y(hi)} y2={y(hi)} stroke="#fff" strokeOpacity={0.28 * e(48)} strokeWidth={1.5} />
      {lv.map(({ r, p }, k) => { const g = lin(50 + k * 5, 72 + k * 5, EASE_INOUT); const gold = r === 0.618; return <line key={r} x1={x(iHi)} x2={x(iHi) + (W - x(iHi)) * g} y1={y(p)} y2={y(p)} stroke={gold ? C.peach : "#fff"} strokeOpacity={gold ? 0.55 + 0.45 * hl : 0.45} strokeWidth={gold ? 2 + 1.5 * hl : 1.5} strokeDasharray="6 8" />; })}
      <path clipPath="url(#FibRetracementC)" d={`${smoothPath(pts)} L${W},${H} L0,${H} Z`} fill="url(#FibRetracementF)" />
      <path clipPath="url(#FibRetracementC)" d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" />
      <circle cx={x(touch)} cy={y(s[touch])} r={10 + 10 * (1 - hl)} fill="none" stroke={C.peach} strokeWidth={2} opacity={hl * (1 - 0.6 * hl)} />
      <circle cx={x(touch)} cy={y(s[touch])} r={9} fill={C.peach} opacity={hl} />
      <circle cx={x(idx)} cy={y(s[Math.round(idx)])} r={7} fill="#fff" opacity={idx > 0.5 ? 1 : 0} />
      {[100, 120, 140, 160].map((t) => <SvgText key={t} x={-18} y={y(t) + 6} anchor="end">{t}</SvgText>)}
    </svg>
    {lv.map(({ r, p }, k) => { const gold = r === 0.618; return <div key={r} style={{ position: "absolute", left: L + W + 18, top: TOP + y(p) - 17, opacity: e(56 + k * 5) }}><Pill size={18} style={gold ? { background: wp(hl), boxShadow: `0 0 0 ${3 * hl}px rgba(242,211,190,0.35)` } : undefined}>{(r * 100).toFixed(1)}% · {fmt(p, 1)}</Pill></div>; })}
    <div style={{ position: "absolute", left: L + x(touch) - 70, top: TOP + y(s[touch]) + 24, opacity: e(104) }}><Pill size={18} style={{ background: C.peach }}>Bounced at 61.8%</Pill></div>
    <div style={{ position: "absolute", left: 1530, top: 350, display: "flex", flexDirection: "column", gap: 26 }}>
      <Stat k="Bounced at 61.8%" v="31%" o={e(98)} color={C.peach} />
      <Stat k="Bounced at a random level" v="28%" o={e(102)} />
      <div style={{ opacity: e(106), maxWidth: 330, ...T, fontSize: 22, color: C.text2, lineHeight: 1.35 }}>Of the time, across 412 sample swings. Barely better than chance.</div>
    </div>
  </Wrap>);
};

// ---------------------------------------------------------------- 3 · Golden ratio convergence
const FSEQ = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];
const PHI = (1 + Math.sqrt(5)) / 2;
export const GoldenRatio: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const cx = (i: number) => 280 + i * 96, Y0 = 770, Y1 = 470, rlo = 1, rhi = 2.1;
  const y = (r: number) => Y0 - ((r - rlo) / (rhi - rlo)) * (Y0 - Y1);
  const at = (i: number) => 6 + i * 7;
  const k = Math.max(0, Math.min(FSEQ.length - 1, Math.floor((f - at(0)) / 7)));
  const ratio = k ? FSEQ[k] / FSEQ[k - 1] : 1;
  const pts = FSEQ.slice(1).map((v, j) => [cx(j + 1), y(v / FSEQ[j])] as const);
  const draw = interpolate(f, [at(1) + 3, at(11) + 6], [cx(1), cx(11)], { ...clamp, easing: LINEAR });
  const ph = lin(90, 116, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.33}>
    <Header title="Divide each by the one before" sub="Fibonacci numbers · the ratio b ÷ a settles on φ" pills={["φ = 1.6180…"]} />
    {FSEQ.map((v, i) => { const p = e(at(i)); const act = i === k || (k > 0 && i === k - 1); return <div key={i} style={{ position: "absolute", left: cx(i) - 48, width: 96, top: 340, textAlign: "center", ...NUM, fontSize: 46, color: act ? C.peach : C.text, opacity: p * (act ? 1 : 0.8), transform: `translateY(${(1 - p) * 18}px)` }}>{v}</div>; })}
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs><clipPath id="GoldenRatioC"><rect x={0} width={draw + 4} y={0} height={1080} /></clipPath></defs>
      {[1, 1.5, 2].map((t) => <React.Fragment key={t}><line x1={220} x2={cx(11) + 40} y1={y(t)} y2={y(t)} stroke="#fff" strokeOpacity={0.1} /><SvgText x={200} y={y(t) + 6} anchor="end">{t.toFixed(1)}</SvgText></React.Fragment>)}
      <line x1={220} x2={220 + (cx(11) + 40 - 220) * ph} y1={y(PHI)} y2={y(PHI)} stroke={C.peach} strokeWidth={2.5} strokeDasharray="10 9" />
      <path clipPath="url(#GoldenRatioC)" d={linePath(pts)} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
      {pts.map(([px, py], j) => { const p = e(at(j + 1) + 3); return <g key={j} opacity={p}><circle cx={px} cy={py} r={6 + 2 * p} fill={j + 1 === k ? C.peach : "#fff"} />
        {j < 6 && <SvgText x={px} y={py + (j % 2 ? 34 : -18)} size={17} fill={C.text}>{(FSEQ[j + 1] / FSEQ[j]).toFixed(3)}</SvgText>}</g>; })}
    </svg>
    <div style={{ position: "absolute", left: cx(11) + 50, top: y(PHI) - 18, opacity: e(104) }}><Pill size={20} style={{ background: C.peach }}>φ</Pill></div>
    <div style={{ position: "absolute", left: 1540, top: 360, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="b ÷ a" v={k ? `${FSEQ[k]} ÷ ${FSEQ[k - 1]}` : "1 ÷ 1"} o={e(10)} />
      <Stat k="Ratio" v={ratio.toFixed(5)} o={e(14)} color={C.peach} />
      <Stat k="Distance to φ" v={Math.abs(ratio - PHI).toFixed(5)} o={e(18)} />
    </div>
  </Wrap>);
};

// ---------------------------------------------------------------- 4 · Moving average window
const MA_N = 5;
const MA_PX = (() => { const r = rng(5150); let p = 182; return Array.from({ length: 26 }, (_, i) => { p += (r() - 0.48) * 3.4 + Math.sin(i / 5) * 0.6; return Math.round(p * 10) / 10; }); })();
const MA_AVG = MA_PX.map((_, i) => i < MA_N - 1 ? NaN : MA_PX.slice(i - MA_N + 1, i + 1).reduce((a, b) => a + b, 0) / MA_N);
export const MAWindow: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const s = MA_PX, n = s.length, L = 160, W = 1080, TOP = 360, H = 400;
  const mn = Math.min(...s) - 2, mx = Math.max(...s) + 2;
  const x = (i: number) => (i + 0.5) * (W / n), y = (v: number) => H - ((v - mn) / (mx - mn)) * H, cw = W / n;
  const t = lin(16, 124, LINEAR), pos = (MA_N - 1) + (n - MA_N) * t;
  const k = Math.min(n - 1, Math.floor(pos)), fr = pos - k;
  const arrive = t >= 1 ? 1 : EASE(Math.min(1, fr * 3));
  const bIdx = t >= 1 ? n - 1 : Math.max(MA_N - 1, k - 1 + arrive);
  const ma = MA_AVG.map((v, i) => [x(i), y(v)] as const).slice(MA_N - 1, k + 1);
  const win = s.slice(k - MA_N + 1, k + 1);
  const dot = lin(2, 24);
  const wlo = Math.min(...win), whi = Math.max(...win);
  return (<Wrap bg={bg} prog={0.4}>
    <Header title="A moving average, one step at a time" sub="Average the last five closes · slide one bar · repeat" pills={["Window = 5 bars", "Simple average"]} />
    <svg width={W} height={H + 40} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={0} x2={W} y1={H * g} y2={H * g} stroke="#fff" strokeOpacity={0.08} />)}
      <rect x={x(bIdx - MA_N + 1) - cw / 2} width={cw * MA_N} y={-10} height={H + 20} rx={18} fill="rgba(255,255,255,0.09)" stroke="rgba(255,255,255,0.35)" strokeWidth={1.5} opacity={e(12)} />
      <path d={linePath(s.map((v, i) => [x(i), y(v)] as const))} fill="none" stroke="#fff" strokeOpacity={0.55 * dot} strokeWidth={2.5} strokeLinejoin="round" />
      {s.map((v, i) => { const inW = i > bIdx - MA_N + 0.5 && i <= bIdx + 0.5; return <circle key={i} cx={x(i)} cy={y(v)} r={inW ? 7 : 4.5} fill="#fff" opacity={lin(2 + i * 0.5, 10 + i * 0.5) * (inW ? 1 : 0.6)} />; })}
      {ma.length > 1 && <path d={smoothPath(ma)} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />}
      {ma.map(([px, py], j) => <circle key={j} cx={px} cy={py} r={j === ma.length - 1 ? 8 * (t >= 1 ? 1 : arrive) : 4} fill={C.peach} />)}
      {[Math.round(mn + 3), Math.round((mn + mx) / 2), Math.round(mx - 3)].map((v) => <SvgText key={v} x={-16} y={y(v) + 6} anchor="end">{v}</SvgText>)}
    </svg>
    <div style={{ position: "absolute", left: L + 20, top: TOP + H + 6, display: "flex", gap: 24, opacity: e(20) }}>
      <span style={{ display: "flex", alignItems: "center", gap: 10, ...T, fontSize: 20, color: C.text2 }}><span style={{ width: 26, height: 3, background: "#fff", borderRadius: 2 }} />Close</span>
      <span style={{ display: "flex", alignItems: "center", gap: 10, ...T, fontSize: 20, color: C.text2 }}><span style={{ width: 26, height: 4, background: C.peach, borderRadius: 2 }} />5-bar average</span>
    </div>
    <Glass style={{ position: "absolute", left: 1370, top: 350, width: 400, padding: "22px 32px", ...DARKGLASS, opacity: e(10), transform: `translateY(${(1 - e(10)) * 20}px)` }}>
      <div style={{ ...T, fontSize: 22, color: C.text2, marginBottom: 8 }}>Bars {k - MA_N + 2} – {k + 1}</div>
      {win.map((v, j) => <div key={j} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0" }}>
        <span style={{ height: 6, borderRadius: 3, background: "rgba(255,255,255,0.5)", width: 30 + ((v - wlo) / Math.max(0.1, whi - wlo)) * 120 }} />
        <span style={{ ...NUM, fontSize: 34, opacity: j === MA_N - 1 ? 0.55 + 0.45 * arrive : 1 }}>{v.toFixed(1)}</span></div>)}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.16)", marginTop: 10, paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ ...T, fontSize: 22, color: C.text2 }}>Sum ÷ 5</span>
        <span style={{ ...NUM, fontSize: 52, color: C.peach }}>{MA_AVG[k].toFixed(2)}</span></div>
    </Glass>
  </Wrap>);
};

// ---------------------------------------------------------------- 5 · SMA vs EMA weights
const EW_N = 20, EW_A = 2 / (EW_N + 1);
const EW_SMA = Array.from({ length: EW_N }, () => 1 / EW_N);
const EW_EMA = Array.from({ length: EW_N }, (_, age) => EW_A * Math.pow(1 - EW_A, age));
export const EMAWeights: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 160, W = 1120, TOP = 360, H = 380, yMax = 0.1, cw = W / EW_N;
  const m = lin(64, 102, EASE_INOUT);
  const w = EW_SMA.map((v, age) => lerp(v, EW_EMA[age], m));
  const y = (v: number) => H - (v / yMax) * H;
  const sumLast = (a: number[], n: number) => a.slice(0, n).reduce((s, v) => s + v, 0);
  const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
  const curve = EW_EMA.map((v, age) => [(EW_N - 1 - age + 0.5) * cw, y(v)] as const).reverse();
  return (<Wrap bg={bg} prog={0.42}>
    <Header title="Who gets a vote in the average?" sub="Weight each past bar receives · 20-bar simple vs exponential" pills={[`α = 2 ÷ 21 = ${EW_A.toFixed(3)}`]} />
    <svg width={W} height={H + 50} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <defs><clipPath id="EMAWeightsC"><rect width={W * lin(98, 122, EASE_INOUT)} height={H + 40} y={-20} /></clipPath></defs>
      {[0.025, 0.05, 0.075, 0.1].map((g) => <React.Fragment key={g}><line x1={0} x2={W} y1={y(g)} y2={y(g)} stroke="#fff" strokeOpacity={0.09} /><SvgText x={-16} y={y(g) + 6} anchor="end">{(g * 100).toFixed(1)}%</SvgText></React.Fragment>)}
      {Array.from({ length: EW_N }, (_, j) => { const age = EW_N - 1 - j, p = lin(4 + j * 1.6, 28 + j * 1.6, EASE_INOUT), h = (w[age] / yMax) * H * p; const today = age === 0; return <rect key={j} x={j * cw + 6} width={cw - 12} y={H - h} height={Math.max(0, h)} rx={8} fill={today ? C.peach : `rgba(255,255,255,${0.32 + 0.4 * (1 - age / EW_N) * m + 0.2 * (1 - m)})`} />; })}
      <path clipPath="url(#EMAWeightsC)" d={smoothPath(curve)} fill="none" stroke={C.peach} strokeWidth={2.5} strokeDasharray="8 8" />
      <line x1={0} x2={W} y1={H} y2={H} stroke="#fff" strokeOpacity={0.3} />
      <SvgText x={cw / 2} y={H + 36}>20 bars ago</SvgText>
      <SvgText x={W / 2} y={H + 36}>10 bars ago</SvgText>
      <SvgText x={W - cw / 2} y={H + 36} fill={C.text}>Today</SvgText>
    </svg>
    <div style={{ position: "absolute", left: L + W - cw / 2 - 60, width: 120, textAlign: "center", top: TOP + y(w[0]) - 46, ...NUM, fontSize: 30, opacity: e(54) }}>{pct(w[0])}</div>
    <div style={{ position: "absolute", left: L + 30, top: TOP + 10, opacity: e(104), transform: `translateY(${(1 - e(104)) * 10}px)` }}><Pill size={20}>EMA: the newest bar always matters most</Pill></div>
    <div style={{ position: "absolute", left: 1450, top: 350, display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", gap: 8, opacity: e(6) }}>
        <Pill size={18} o={1 - 0.6 * m}>Simple</Pill>
        <Pill size={18} o={0.4 + 0.6 * m}>Exponential</Pill>
      </div>
      <Stat k="Weight on today" v={pct(w[0])} o={e(12)} color={C.peach} />
      <Stat k="Last 5 bars together" v={pct(sumLast(w, 5))} o={e(18)} />
      <Stat k="Bar 20 bars ago" v={pct(w[EW_N - 1])} o={e(24)} />
    </div>
  </Wrap>);
};

// ---------------------------------------------------------------- 6 · Sigma bands vs a fat-tailed reality
const SB = (() => {
  const z = normals(4000, 31337), r = rng(424242);
  const raw = z.map((v) => v * (r() < 0.06 ? 2.8 : 0.85));
  const mu = raw.reduce((a, b) => a + b, 0) / raw.length;
  const sd = Math.sqrt(raw.reduce((a, b) => a + (b - mu) ** 2, 0) / raw.length);
  const xs = raw.map((v) => (v - mu) / sd);
  const B = 45, lo = -4.5, hi = 4.5, bw = (hi - lo) / B, bins = Array(B).fill(0) as number[];
  xs.forEach((x) => { const b = Math.floor((x - lo) / bw); if (b >= 0 && b < B) bins[b]++; });
  const dens = bins.map((c) => c / (xs.length * bw));
  const beyond3 = xs.filter((x) => Math.abs(x) > 3).length / xs.length;
  const kurt = xs.reduce((a, x) => a + x ** 4, 0) / xs.length;
  return { B, lo, hi, bw, dens, beyond3, kurt, n: xs.length };
})();
const pdf = (x: number) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
export const SigmaBands: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 160, W = 1180, TOP = 360, H = 400, { B, lo, hi, bw, dens } = SB;
  const yMax = Math.max(pdf(0), ...dens) * 1.06;
  const X = (v: number) => ((v - lo) / (hi - lo)) * W, Y = (d: number) => H - (d / yMax) * H;
  const curve = (a: number, b: number, n = 90) => Array.from({ length: n }, (_, k) => { const v = a + (k / (n - 1)) * (b - a); return [X(v), Y(pdf(v))] as const; });
  const area = (k: number) => `${smoothPath(curve(-k, k, 40))} L${X(k)},${H} L${X(-k)},${H} Z`;
  const cp = lin(4, 40, EASE_INOUT), hp = (i: number) => { const d = Math.abs(i - (B - 1) / 2); return lin(76 + d * 1.6, 92 + d * 1.6, EASE_INOUT); };
  const bands = [[3, 0.12, 42], [2, 0.16, 32], [1, 0.26, 22]] as const;
  const pc = [["±1σ", "68.3%", 22], ["±2σ", "95.4%", 32], ["±3σ", "99.7%", 42]] as const;
  return (<Wrap bg={bg} prog={0.5}>
    <Header title="68 · 95 · 99.7, and then reality" sub="The bell curve's promise vs. a fat-tailed sample of daily moves" pills={[`${fmt(SB.n)} sample days`, "Same σ"]} />
    <svg width={W} height={H + 50} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <defs>{bands.map(([k, , d]) => { const g = lin(d, d + 20, EASE_INOUT); return <clipPath key={k} id={`SigmaBandsC${k}`}><rect x={X(0) - (X(k) - X(0)) * g} width={(X(k) - X(0)) * 2 * g} y={-10} height={H + 20} /></clipPath>; })}
        <clipPath id="SigmaBandsL"><rect width={W * cp} y={-10} height={H + 20} /></clipPath></defs>
      {bands.map(([k, o]) => <path key={k} clipPath={`url(#SigmaBandsC${k})`} d={area(k)} fill={C.peach} fillOpacity={o} />)}
      {[-3, -2, -1, 1, 2, 3].map((k) => <line key={k} x1={X(k)} x2={X(k)} y1={Y(pdf(k))} y2={H} stroke="#fff" strokeOpacity={0.3 * e(24 + (Math.abs(k) - 1) * 10)} strokeDasharray="4 6" />)}
      {dens.map((d, i) => { const xc = lo + (i + 0.5) * bw, tail = Math.abs(xc) > 3, h = (tail && d > 0 ? Math.max(6, (d / yMax) * H) : (d / yMax) * H) * hp(i); return <rect key={i} x={X(lo + i * bw) + 2} width={X(bw) - X(0) - 4} y={H - h} height={Math.max(0, h)} rx={3} fill={tail ? (xc < 0 ? NEG : POS) : "#fff"} opacity={tail ? 0.95 : 0.34} />; })}
      <path clipPath="url(#SigmaBandsL)" d={smoothPath(curve(lo, hi))} fill="none" stroke={C.peach} strokeWidth={3.5} />
      <line x1={0} x2={W} y1={H} y2={H} stroke="#fff" strokeOpacity={0.3} />
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => <SvgText key={k} x={X(k)} y={H + 36} o={e(10)}>{k === 0 ? "0" : `${k > 0 ? "+" : "−"}${Math.abs(k)}σ`}</SvgText>)}
    </svg>
    <div style={{ position: "absolute", left: L + X(-4.4), top: TOP + H - 150, opacity: e(100) }}><Pill size={18} style={{ background: NEG }}>Fat tail</Pill></div>
    <div style={{ position: "absolute", left: L + X(3.4), top: TOP + H - 150, opacity: e(104) }}><Pill size={18} style={{ background: POS }}>Fat tail</Pill></div>
    <Glass style={{ position: "absolute", left: 1450, top: 350, width: 330, padding: "8px 28px", ...DARKGLASS, opacity: e(20) }}>
      {pc.map(([k, v, d], i) => <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "12px 0", borderTop: i ? "1px solid rgba(255,255,255,0.12)" : "none", opacity: e(d + 8) }}><span style={{ ...T, fontSize: 24, color: C.text2 }}>{k}</span><span style={{ ...NUM, fontSize: 40 }}>{v}</span></div>)}
    </Glass>
    <div style={{ position: "absolute", left: 1450, top: 600, display: "flex", flexDirection: "column", gap: 18 }}>
      <Stat k="Beyond 3σ · bell curve" v="0.27%" o={e(96)} size={46} />
      <Stat k="Beyond 3σ · this sample" v={`${(SB.beyond3 * 100).toFixed(2)}%`} o={e(104)} color={NEG} size={46} />
    </div>
  </Wrap>);
};

// ---------------------------------------------------------------- 7 · Fourier: three waves sum into one
// the strip spans 180 bars; each wave's period is given in bars
const FW = [{ a: 40, bars: 120, ph: 0.4, lab: "Slow cycle" }, { a: 20, bars: 40, ph: 1.1, lab: "Swing" }, { a: 10, bars: 10, ph: 2.0, lab: "Noise" }];
export const FourierSum: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 190, W = 1060, N = 260, rows = [372, 462, 552], SUMY = 692;
  const wave = (j: number, x: number) => FW[j].a * Math.sin((2 * Math.PI * x) / (FW[j].bars * W / 180) + FW[j].ph);
  const xs = Array.from({ length: N }, (_, i) => (i / (N - 1)) * W);
  const t2 = lin(70, 96, EASE_INOUT), t3 = lin(96, 122, EASE_INOUT), s0 = lin(58, 72);
  const sum = xs.map((x) => [x, SUMY - 0.95 * (wave(0, x) + t2 * wave(1, x) + t3 * wave(2, x))] as const);
  return (<Wrap bg={bg} prog={0.58}>
    <Header title="Three waves make one market" sub="Add a slow cycle, a swing and some noise · the sum looks like price" pills={["Fourier sum"]} />
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {rows.map((cy, j) => { const p = lin(6 + j * 10, 52 + j * 10, EASE_INOUT); const used = j === 0 ? s0 : j === 1 ? t2 : t3; return <g key={j}>
        <line x1={L} x2={L + W} y1={cy} y2={cy} stroke="#fff" strokeOpacity={0.1} />
        <path d={linePath(xs.map((x) => [L + x, cy - wave(j, x)] as const))} pathLength={1} strokeDasharray={`${p} 1`} fill="none" stroke="#fff" strokeOpacity={1 - 0.45 * used} strokeWidth={3} strokeLinecap="round" />
        {j > 0 && <SvgText x={150} y={cy + 9} size={30} fill={C.text} o={e(10 + j * 10)} w={300}>+</SvgText>}
      </g>; })}
      <line x1={L} x2={L + W} y1={SUMY} y2={SUMY} stroke="#fff" strokeOpacity={0.12 * s0} />
      <SvgText x={150} y={SUMY + 9} size={30} fill={C.peach} o={s0} w={300}>=</SvgText>
      {s0 > 0.001 && <path d={linePath(sum.map(([x, y]) => [L + x, y] as const))} pathLength={1} strokeDasharray={`${s0} 1`} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
    {rows.map((cy, j) => <div key={j} style={{ position: "absolute", left: L + W + 30, top: cy - 17, opacity: e(14 + j * 10), display: "flex", gap: 10 }}><Pill size={18}>{FW[j].lab}</Pill><Pill size={18} style={{ background: "rgba(255,255,255,0.75)" }}>{FW[j].bars} bars</Pill></div>)}
    <div style={{ position: "absolute", left: L + W + 30, top: SUMY - 17, opacity: e(62) }}><Pill size={18} style={{ background: C.peach }}>{t3 > 0.5 ? "All three" : t2 > 0.5 ? "Cycle + swing" : "Cycle only"}</Pill></div>
    <div style={{ position: "absolute", left: 1560, top: 360, display: "flex", flexDirection: "column", gap: 26 }}>
      <Stat k="Components" v={`${1 + Math.round(t2) + Math.round(t3)} of 3`} o={e(62)} size={48} />
      <Stat k="Amplitudes" v="4 : 2 : 1" o={e(70)} size={48} />
    </div>
  </Wrap>);
};

// ---------------------------------------------------------------- 8 · Correlation morph
const CM_PTS = (() => {
  const z = normals(300, 90210); let a = z.slice(0, 150), b = z.slice(150);
  const st = (v: number[]) => { const m = v.reduce((s, x) => s + x, 0) / v.length; const sd = Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / v.length); return v.map((x) => (x - m) / sd); };
  a = st(a); b = st(b);
  const beta = a.reduce((s, x, i) => s + x * b[i], 0) / a.length; b = st(b.map((x, i) => x - beta * a[i]));
  return { a, b };
})();
export const CorrMorph: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const rho = interpolate(f, [30, 70, 92, 124], [0, 0.9, 0.9, -0.6], { ...clamp, easing: EASE_INOUT });
  const { a, b } = CM_PTS, n = a.length, q = Math.sqrt(1 - rho * rho);
  const ys = a.map((x, i) => rho * x + q * b[i]);
  const mx = a.reduce((s, v) => s + v, 0) / n, my = ys.reduce((s, v) => s + v, 0) / n;
  const sxy = a.reduce((s, v, i) => s + (v - mx) * (ys[i] - my), 0), sxx = a.reduce((s, v) => s + (v - mx) ** 2, 0), syy = ys.reduce((s, v) => s + (v - my) ** 2, 0);
  const r = sxy / Math.sqrt(sxx * syy), slope = sxy / sxx;
  const L = 200, W = 700, TOP = 345, H = 440, u = W / 7.2;
  const X = (v: number) => W / 2 + v * u, Y = (v: number) => H / 2 - v * u;
  const fl = lin(20, 36);
  return (<Wrap bg={bg} prog={0.46}>
    <Header title="Same 150 points, a different bond" sub="Correlation morphs 0 → +0.9 → −0.6 · the fit line follows" pills={["Pearson r", "Least-squares fit"]} />
    <Glass style={{ position: "absolute", left: L - 20, top: TOP - 20, width: W + 40, height: H + 40, ...DARKGLASS, opacity: e(0) }}><span /></Glass>
    <svg width={W} height={H} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <defs><clipPath id="CorrMorphC"><rect width={W} height={H} rx={14} /></clipPath></defs>
      <g clipPath="url(#CorrMorphC)">
        <line x1={0} x2={W} y1={Y(0)} y2={Y(0)} stroke="#fff" strokeOpacity={0.14} /><line x1={X(0)} x2={X(0)} y1={0} y2={H} stroke="#fff" strokeOpacity={0.14} />
        {a.map((x, i) => { const p = lin(2 + i * 0.12, 14 + i * 0.12); return <circle key={i} cx={X(x)} cy={Y(ys[i])} r={6 * p} fill={x * ys[i] >= 0 ? POS : NEG} opacity={0.82} />; })}
        <line x1={X(-4)} x2={X(4)} y1={Y(my + slope * (-4 - mx))} y2={Y(my + slope * (4 - mx))} stroke={C.peach} strokeWidth={4} strokeLinecap="round" opacity={fl} />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 1040, top: 340, opacity: e(8) }}>
      <div style={{ ...T, fontSize: 26, color: C.text2 }}>Correlation r</div>
      <div style={{ ...NUM, fontSize: 168, lineHeight: 1, letterSpacing: "-0.05em", color: Math.abs(r) < 0.05 ? C.text : r > 0 ? POS : NEG }}>{r >= -0.005 ? "+" : "−"}{Math.abs(r).toFixed(2)}</div>
      <div style={{ position: "relative", width: 640, height: 40, marginTop: 26 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 18, height: 4, borderRadius: 2, background: `linear-gradient(90deg, ${NEG}, rgba(255,255,255,0.4), ${POS})` }} />
        <div style={{ position: "absolute", left: 320 + r * 320 - 13, top: 7, width: 26, height: 26, borderRadius: 13, background: "#fff", boxShadow: "0 4px 16px rgba(0,0,0,0.3)" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", width: 640, ...T, fontSize: 20, color: C.text2, ...tabular }}><span>−1</span><span>0</span><span>+1</span></div>
      <div style={{ display: "flex", gap: 60, marginTop: 30 }}>
        <Stat k="R² · shared variance" v={`${Math.round(r * r * 100)}%`} o={e(16)} size={48} />
        <Stat k="Fit slope" v={`${slope >= -0.005 ? "+" : "−"}${Math.abs(slope).toFixed(2)}`} o={e(22)} size={48} color={C.peach} />
      </div>
    </div>
  </Wrap>);
};

// ---------------------------------------------------------------- 9 · Least squares
const LS = (() => {
  const r = rng(1618), z = normals(24, 2718);
  const xs = Array.from({ length: 24 }, (_, i) => 0.5 + i * 0.39 + (r() - 0.5) * 0.25);
  const ys = xs.map((x, i) => 2.4 + 0.66 * x + z[i] * 0.9);
  const mx = xs.reduce((a, b) => a + b, 0) / xs.length, my = ys.reduce((a, b) => a + b, 0) / ys.length;
  const slope = xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0) / xs.reduce((a, x) => a + (x - mx) ** 2, 0);
  const sst = ys.reduce((a, y) => a + (y - my) ** 2, 0);
  return { xs, ys, mx, my, slope, icpt: my - slope * mx, sst };
})();
export const LeastSquares: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const { xs, ys, slope, icpt, sst, mx, my } = LS;
  const b0 = { m: -0.3, c: my + 0.3 * mx + 1.6 };
  const t = lin(24, 110, EASE_INOUT);
  const m = lerp(b0.m, slope, t), c = lerp(b0.c, icpt, t);
  const L = 200, W = 1000, TOP = 340, H = 430, X = (v: number) => (v / 10) * W, Y = (v: number) => H - (v / 10) * H;
  const res = xs.map((x, i) => ys[i] - (m * x + c));
  const sse = res.reduce((a, v) => a + v * v, 0), sse0 = xs.reduce((a, x, i) => a + (ys[i] - (b0.m * x + b0.c)) ** 2, 0);
  const lp = lin(14, 30), rp = lin(18, 32);
  return (<Wrap bg={bg} prog={0.52}>
    <Header title="The line that hates errors most" sub="Ordinary least squares · minimise the sum of squared vertical misses" pills={["24 points", "One line"]} />
    <svg width={W} height={H + 50} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <defs><clipPath id="LeastSquaresC"><rect width={W} height={H} /></clipPath></defs>
      {[2, 4, 6, 8].map((g) => <React.Fragment key={g}><line x1={0} x2={W} y1={Y(g)} y2={Y(g)} stroke="#fff" strokeOpacity={0.08} /><SvgText x={-16} y={Y(g) + 6} anchor="end">{g}</SvgText></React.Fragment>)}
      <line x1={0} x2={W} y1={H} y2={H} stroke="#fff" strokeOpacity={0.3} />
      {[0, 2, 4, 6, 8, 10].map((g) => <SvgText key={g} x={X(g)} y={H + 36}>{g}</SvgText>)}
      <g clipPath="url(#LeastSquaresC)">
        {xs.map((x, i) => <line key={i} x1={X(x)} x2={X(x)} y1={Y(ys[i])} y2={Y(ys[i] - res[i])} stroke={res[i] >= 0 ? POS : NEG} strokeWidth={3} strokeLinecap="round" opacity={0.85 * rp} />)}
        <line x1={X(-1)} x2={X(11)} y1={Y(m * -1 + c)} y2={Y(m * 11 + c)} stroke={C.peach} strokeWidth={4.5} strokeLinecap="round" opacity={lp} />
      </g>
      {xs.map((x, i) => { const p = e(2 + i * 0.6); return <circle key={i} cx={X(x)} cy={Y(ys[i])} r={8 * p} fill="#fff" />; })}
    </svg>
    <div style={{ position: "absolute", left: 1400, top: 350, width: 380, display: "flex", flexDirection: "column", gap: 26 }}>
      <div style={{ opacity: e(16) }}>
        <div style={{ ...T, fontSize: 22, color: C.text2 }}>Sum of squared errors</div>
        <div style={{ ...NUM, fontSize: 72, color: t >= 1 ? C.peach : C.text }}>{sse.toFixed(1)}</div>
        <div style={{ height: 8, borderRadius: 4, background: "rgba(255,255,255,0.12)", marginTop: 6 }}><div style={{ height: 8, borderRadius: 4, width: `${(sse / sse0) * 100}%`, background: C.peach }} /></div>
      </div>
      <Stat k="Slope" v={`${m >= 0 ? "+" : "−"}${Math.abs(m).toFixed(2)}`} o={e(22)} size={48} />
      <Stat k="R² · variance explained" v={`${Math.max(0, Math.round((1 - sse / sst) * 100))}%`} o={e(28)} size={48} />
      <div style={{ opacity: e(104) }}><Pill size={20}>No other line scores lower</Pill></div>
    </div>
  </Wrap>);
};

// ---------------------------------------------------------------- 10 · Mean reversion with a rubber band
const MR = (() => {
  const r = rng(8080), z = normals(120, 404);
  const bumps = [[22, 3.9], [51, -3.1], [80, 3.0], [104, -3.2]] as const;
  let nz = 0;
  const raw = Array.from({ length: 120 }, (_, i) => { nz = nz * 0.6 + z[i] * 0.35; return 0.8 * Math.sin(i / 5) + nz + bumps.reduce((a, [c, h]) => a + h * Math.exp(-((i - c) ** 2) / 18), 0) + (r() - 0.5) * 0.1; });
  const mu = raw.reduce((a, b) => a + b, 0) / raw.length, sd = Math.sqrt(raw.reduce((a, b) => a + (b - mu) ** 2, 0) / raw.length);
  const px = raw.map((v) => 100 + (v - mu) * 1.8), mean = 100, sig = sd * 1.8;
  const zs = px.map((p) => (p - mean) / sig);
  const entries: number[] = []; let armed = true; zs.forEach((v, i) => { if (armed && Math.abs(v) > 2) { entries.push(i); armed = false; } else if (Math.abs(v) < 0.5) armed = true; });
  const revert = entries.map((i) => { let j = i; while (j < zs.length - 1 && Math.abs(zs[j]) > 0.5) j++; return j - i; });
  return { px, mean, sig, zs, entries, avgRevert: revert.reduce((a, b) => a + b, 0) / Math.max(1, revert.length) };
})();
export const MeanReversion: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const { px, mean, sig, zs, entries } = MR, n = px.length;
  const L = 160, W = 1050, TOP = 350, H = 420, zr = 3.2;
  const x = (i: number) => (i / (n - 1)) * W, Y = (z: number) => H / 2 - (z / zr) * (H / 2);
  const idx = (n - 1) * lin(6, 124, LINEAR), k = Math.round(idx), zk = zs[k];
  const pts = px.map((p, i) => [x(i), Y((p - mean) / sig)] as const);
  const hot = Math.abs(zk) > 2, bandCol = hot ? (zk > 0 ? NEG : POS) : C.peach;
  const cx = x(idx), cy = Y(zs[Math.floor(idx)] + (zs[Math.min(n - 1, Math.floor(idx) + 1)] - zs[Math.floor(idx)]) * (idx - Math.floor(idx)));
  const stretch = Math.min(1, Math.abs(cy - Y(0)) / (H / 2));
  const seen = entries.filter((i) => i <= k).length;
  const SX = 1270;
  return (<Wrap bg={bg} prog={0.62}>
    <Header title="Stretched too far, it snaps back" sub="Price vs. its mean · the band is the distance in standard deviations" pills={["z = (price − mean) ÷ σ", "Entries beyond ±2σ"]} />
    <svg width={1920} height={H + 40} style={{ position: "absolute", left: 0, top: TOP, overflow: "visible" }}>
      <defs><clipPath id="MeanReversionC"><rect x={0} width={cx + 2} y={-20} height={H + 40} /></clipPath></defs>
      <g transform={`translate(${L} 0)`}>
        <rect x={0} width={W} y={Y(zr)} height={Y(2) - Y(zr)} fill={NEG} fillOpacity={0.1 * e(4)} />
        <rect x={0} width={W} y={Y(-2)} height={Y(-zr) - Y(-2)} fill={POS} fillOpacity={0.1 * e(4)} />
        {[2, -2].map((g) => <line key={g} x1={0} x2={W} y1={Y(g)} y2={Y(g)} stroke={g > 0 ? NEG : POS} strokeOpacity={0.5} strokeDasharray="6 8" />)}
        <line x1={0} x2={W * lin(2, 26, EASE_INOUT)} y1={Y(0)} y2={Y(0)} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
      </g>
      <g clipPath="url(#MeanReversionC)" transform={`translate(${L} 0)`}><path d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" /></g>
      <g transform={`translate(${L} 0)`} opacity={e(8)}>
        {entries.filter((i) => i <= k).map((i) => <circle key={i} cx={x(i)} cy={Y(zs[i])} r={9} fill="none" stroke={zs[i] > 0 ? NEG : POS} strokeWidth={2.5} />)}
        <path d={`M${Math.max(0, cx - 90)},${Y(0)} Q${cx},${Y(0)} ${cx},${cy}`} fill="none" stroke={bandCol} strokeWidth={6 - 3.5 * stretch} strokeLinecap="round" />
        <circle cx={Math.max(0, cx - 90)} cy={Y(0)} r={5} fill={bandCol} />
        <circle cx={cx} cy={cy} r={9} fill="#fff" />
      </g>
      <g opacity={e(12)}>
        <rect x={SX} width={36} y={0} height={H} rx={18} fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" />
        <rect x={SX} width={36} y={Y(zr)} height={Y(2) - Y(zr)} rx={14} fill={NEG} fillOpacity={0.45} />
        <rect x={SX} width={36} y={Y(-2)} height={Y(-zr) - Y(-2)} rx={14} fill={POS} fillOpacity={0.45} />
        {[3, 2, 1, 0, -1, -2, -3].map((g) => <SvgText key={g} x={SX + 52} y={Y(g) + 6} anchor="start" size={16}>{g === 0 ? "0" : `${g > 0 ? "+" : "−"}${Math.abs(g)}`}</SvgText>)}
        <circle cx={SX + 18} cy={cy} r={12} fill="#fff" />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 1470, top: 350, display: "flex", flexDirection: "column", gap: 26 }}>
      <Stat k="z-score now" v={`${zk >= 0 ? "+" : "−"}${Math.abs(zk).toFixed(2)}`} o={e(10)} color={hot ? bandCol : C.text} />
      <Stat k="Entries beyond ±2σ" v={`${seen}`} o={e(16)} />
      <Stat k="Bars back to the mean" v={`${MR.avgRevert.toFixed(1)} avg`} o={e(104)} color={C.peach} />
    </div>
  </Wrap>);
};

// ---------------------------------------------------------------- 11 · Same shape on three timeframes
const FR3 = (() => {
  const r = rng(1729), n = 129, a = Array(n).fill(0) as number[];
  a[0] = 0.15; a[n - 1] = 0.72;
  const go = (lo: number, hi: number, amp: number) => { if (hi - lo < 2) return; const m = (lo + hi) >> 1; a[m] = (a[lo] + a[hi]) / 2 + (r() - 0.5) * amp; go(lo, m, amp * 0.62); go(m, hi, amp * 0.62); };
  go(0, n - 1, 0.9);
  const mn = Math.min(...a), mx = Math.max(...a);
  return a.map((v) => (v - mn) / (mx - mn));
})();
const TF = [["1-minute", "minutes", 64212, 64288], ["1-hour", "hours", 63450, 65020], ["1-day", "days", 52800, 71400]] as const;
export const Fractal3TF: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const PW = 500, PH = 450, gw = 420, gh = 250, dp = lin(14, 104, EASE_INOUT);
  const pts = FR3.map((v, i) => [(i / (FR3.length - 1)) * gw, gh - v * gh] as const);
  return (<Wrap bg={bg} prog={0.68}>
    <Header title="Zoom out, it looks the same" sub="One jagged pattern · three timeframes · can you tell which is which?" pills={["Self-similar", "128 bars each"]} />
    {TF.map(([name, unit, lo, hi], i) => { const o = e(4 + i * 6); return (
      <Glass key={name} style={{ position: "absolute", left: 160 + i * 540, top: 340, width: PW, height: PH, padding: "26px 30px", ...DARKGLASS, opacity: o, transform: `translateY(${(1 - o) * 30}px)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Pill size={20}>{name}</Pill><span style={{ ...T, fontSize: 20, color: C.text2 }}>128 {unit}</span></div>
        <svg width={gw} height={gh} style={{ marginTop: 26, overflow: "visible" }}>
          <defs><clipPath id={`Fractal3TFC${i}`}><rect width={gw * dp + 4} height={gh + 20} y={-10} /></clipPath>
            <linearGradient id={`Fractal3TFG${i}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.18} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient></defs>
          {[0, 0.5, 1].map((g) => <line key={g} x1={0} x2={gw} y1={gh * g} y2={gh * g} stroke="#fff" strokeOpacity={0.08} />)}
          <path clipPath={`url(#Fractal3TFC${i})`} d={`${linePath(pts)} L${gw},${gh} L0,${gh} Z`} fill={`url(#Fractal3TFG${i})`} />
          <path clipPath={`url(#Fractal3TFC${i})`} d={linePath(pts)} fill="none" stroke="#fff" strokeWidth={2.5} strokeLinejoin="round" />
        </svg>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22 }}>
          <Stat k="Low → high" v={`${fmt(lo)} → ${fmt(hi)}`} o={e(60 + i * 6)} size={28} />
          <Stat k="Range" v={`${(((hi - lo) / lo) * 100).toFixed(hi - lo < 1000 ? 2 : 1)}%`} o={e(66 + i * 6)} size={28} color={C.peach} />
        </div>
      </Glass>); })}
  </Wrap>);
};

// ---------------------------------------------------------------- 12 · Sharpe as a slope
const RF = 4;
const SS = [
  { n: "Bonds", v: 5, r: 5.0, dx: 16, dy: 2 },
  { n: "Carry", v: 9, r: 8.1, dx: 16, dy: 8 },
  { n: "Gold", v: 15, r: 8.0, dx: 16, dy: -6 },
  { n: "S&P 500", v: 17, r: 11.5, dx: 16, dy: -30 },
  { n: "Market-neutral", v: 12, r: 13.2, dx: -16, dy: -40, left: true },
  { n: "BTC trend", v: 38, r: 25, dx: -16, dy: -46, left: true },
].map((s) => ({ ...s, sh: (s.r - RF) / s.v }));
const SS_BEST = SS.reduce((b, s, i) => (s.sh > SS[b].sh ? i : b), 0);
const SS_TOPRET = SS.reduce((b, s, i) => (s.r > SS[b].r ? i : b), 0);
export const SharpeSlope: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 240, W = 1000, TOP = 340, H = 420, X = (v: number) => (v / 40) * W, Y = (r: number) => H - (r / 30) * H;
  const hl = lin(94, 108);
  const best = SS[SS_BEST];
  return (<Wrap bg={bg} prog={0.74}>
    <Header title="Sharpe is just a slope" sub="Excess return per unit of risk · drawn from the risk-free rate" pills={[`Risk-free ${RF}%`, "Annualised"]} />
    <svg width={W} height={H + 50} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      {[10, 20, 30].map((g) => <React.Fragment key={g}><line x1={0} x2={W} y1={Y(g)} y2={Y(g)} stroke="#fff" strokeOpacity={0.08} /><SvgText x={-16} y={Y(g) + 6} anchor="end">{g}%</SvgText></React.Fragment>)}
      <line x1={0} x2={W} y1={H} y2={H} stroke="#fff" strokeOpacity={0.3} /><line x1={0} x2={0} y1={0} y2={H} stroke="#fff" strokeOpacity={0.3} />
      {[10, 20, 30, 40].map((g) => <SvgText key={g} x={X(g)} y={H + 36}>{g}%</SvgText>)}
      <SvgText x={W + 14} y={H + 6} anchor="start" fill={C.text}>Volatility</SvgText>
      {SS.map((s, k) => { const g = lin(40 + k * 6, 64 + k * 6, EASE_INOUT), on = k === SS_BEST; return <line key={s.n} x1={X(0)} y1={Y(RF)} x2={X(0) + (X(s.v) - X(0)) * g} y2={Y(RF) + (Y(s.r) - Y(RF)) * g} stroke={on ? C.peach : "#fff"} strokeOpacity={on ? 0.5 + 0.5 * hl : 0.4 * (1 - 0.4 * hl)} strokeWidth={on ? 2.5 + 2.5 * hl : 2} />; })}
      <line x1={X(best.v)} y1={Y(best.r)} x2={X(best.v) + (X(best.v * 2) - X(best.v)) * lin(98, 122, EASE_INOUT)} y2={Y(best.r) + (Y(RF + best.sh * best.v * 2) - Y(best.r)) * lin(98, 122, EASE_INOUT)} stroke={C.peach} strokeWidth={2.5} strokeDasharray="8 8" opacity={hl} />
      <circle cx={X(0)} cy={Y(RF)} r={8} fill="#fff" opacity={e(6)} />
      {SS.map((s, k) => { const p = e(8 + k * 5), on = k === SS_BEST; return <circle key={s.n} cx={X(s.v)} cy={Y(s.r)} r={(on ? 11 + 3 * hl : 10) * p} fill={on && hl > 0 ? C.peach : "#fff"} />; })}
    </svg>
    <div style={{ position: "absolute", left: L + 14, top: TOP + Y(RF) + 10, opacity: e(10) }}><Pill size={16} style={{ background: "rgba(255,255,255,0.8)" }}>Risk-free</Pill></div>
    {SS.map((s, k) => { const on = k === SS_BEST, p = e(14 + k * 5); return <div key={s.n} style={{ position: "absolute", top: TOP + Y(s.r) + s.dy, ...(s.left ? { right: 1920 - (L + X(s.v) + s.dx) } : { left: L + X(s.v) + s.dx }), opacity: p }}>
      <Pill size={16} style={on ? { background: wp(hl) } : undefined}>{s.n} · {s.sh.toFixed(2)}</Pill></div>; })}
    <div style={{ position: "absolute", left: 1460, top: 350, display: "flex", flexDirection: "column", gap: 26 }}>
      <Stat k="Steepest line" v={best.sh.toFixed(2)} o={e(90)} color={C.peach} />
      <Stat k={`${best.n} · return`} v={`${best.r.toFixed(1)}%`} o={e(96)} size={44} />
      <Stat k={`Highest return · ${SS[SS_TOPRET].n}`} v={`${SS[SS_TOPRET].sh.toFixed(2)} Sharpe`} o={e(100)} size={44} />
      <div style={{ opacity: e(106) }}><Pill size={20}>Slope = (return − 4%) ÷ risk</Pill></div>
    </div>
  </Wrap>);
};
