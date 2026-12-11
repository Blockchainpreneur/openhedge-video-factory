// Pack 6C · algorithms & systems drawn as graphics (quant / ML / market microstructure).
// Content lives between y≈320 and y≈820; everything settles by ~frame 130 and holds.
import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Bg, BgMode } from "../style/Bg";
import { C, display, tabular, EASE, EASE_INOUT, POS, NEG } from "../style/tokens";
import { Pill, Glass, Header, Progress } from "../style/ui";
import { enter, exit, clamp, sampleCurve, smooth, smoothPath, fmt } from "./common";
import { DARKGLASS, Stat, rng, Cd } from "./Pack4";

type P = { bg?: BgMode };
const useBase = () => { const f = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig(); return { f, fps, d: durationInFrames, e: (x: number) => enter(f, fps, x), lin: (a: number, b: number, ez = EASE) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ez }) }; };
const Wrap: React.FC<{ bg: BgMode; children: React.ReactNode; prog?: number }> = ({ bg, children, prog = 0.5 }) => { const { f, d } = useBase(); return <Bg mode={bg}><div style={{ position: "absolute", inset: 0, opacity: exit(f, d) }}>{children}</div><Progress from={prog} to={prog + 0.02} /></Bg>; };
const T: React.CSSProperties = { fontFamily: display, color: C.text };
const sgn = (v: number, d = 1) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}`;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const WHITE = "#FFFFFF";
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => { const A = hx(a), B = hx(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * Math.min(1, Math.max(0, t))).toString(16).padStart(2, "0")).join(""); };
const rgba = (h: string, o: number) => { const [r, g, b] = hx(h); return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, o))})`; };
const draw = (p: number) => ({ pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 1 - Math.max(0, Math.min(1, p)) });
const gauss = (r: () => number) => { const u = Math.max(1e-9, r()), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const FULL: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
const Candle: React.FC<{ c: Cd; i: number; cw: number; y: (v: number) => number; p: number; pad?: number }> = ({ c, i, cw, y, p, pad = 3 }) => {
  const col = c.c >= c.o ? POS : NEG, mid = (y(c.o) + y(c.c)) / 2;
  return (<g opacity={p}><line x1={i * cw + cw / 2} x2={i * cw + cw / 2} y1={mid + (y(c.hi) - mid) * p} y2={mid + (y(c.lo) - mid) * p} stroke={col} strokeWidth={2} />
    <rect x={i * cw + pad} width={Math.max(1, cw - pad * 2)} y={mid + (y(Math.max(c.o, c.c)) - mid) * p} height={Math.max(2, Math.abs(y(c.o) - y(c.c)) * p)} rx={2.5} fill={col} /></g>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 1 · Decision tree: axis-aligned splits partition the plane, tree grows in sync
const DT_DATA = (() => {
  const r = rng(3141);
  const pts = Array.from({ length: 84 }, () => { const rsi = 6 + r() * 88, tr = (r() - 0.5) * 1.9; let buy = tr > 0 ? rsi < 70 : rsi < 30; if (r() < 0.08) buy = !buy; return { rsi, tr, buy }; });
  const nBuy = pts.filter((p) => p.buy).length;
  const preds: ((p: (typeof pts)[number]) => boolean)[] = [() => nBuy >= pts.length / 2, (p) => p.tr > 0, (p) => p.tr > 0 && p.rsi < 70, (p) => (p.tr > 0 ? p.rsi < 70 : p.rsi < 30)];
  const acc = preds.map((pr) => (pts.filter((p) => pr(p) === p.buy).length / pts.length) * 100);
  const leaf = [pts.filter((p) => p.tr > 0 && p.rsi < 70).length, pts.filter((p) => p.tr > 0 && p.rsi >= 70).length, pts.filter((p) => p.tr <= 0 && p.rsi < 30).length, pts.filter((p) => p.tr <= 0 && p.rsi >= 30).length];
  const wrong = pts.map((p) => preds[3](p) !== p.buy);
  return { pts, acc, leaf, wrong };
})();
export const DecisionTree: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 160, TOP = 340, W = 820, H = 460, R = L + W, B = TOP + H;
  const x = (v: number) => L + (v / 100) * W, y = (v: number) => TOP + H / 2 - v * (H / 2);
  const s1 = lin(36, 52, EASE_INOUT), s2 = lin(62, 76, EASE_INOUT), s3 = lin(88, 102, EASE_INOUT);
  const t1 = lin(46, 58), t2 = lin(72, 84), t3 = lin(98, 110);
  const y0 = y(0), x70 = x(70), x30 = x(30);
  const regions: [number, number, number, number, string, string, number][] = [[L, x70, TOP, y0, POS, POS, t2], [x70, R, TOP, y0, POS, NEG, t2], [L, x30, y0, B, NEG, POS, t3], [x30, R, y0, B, NEG, NEG, t3]];
  const a = DT_DATA.acc, acc = a[0] + (a[1] - a[0]) * t1 + (a[2] - a[1]) * t2 + (a[3] - a[2]) * t3;
  const depth = s2 > 0.5 ? 2 : s1 > 0.5 ? 1 : 0, leaves = 1 + [t1, t2, t3].filter((t) => t > 0.5).length;
  const NODES = [{ x: 1250, y: 380, t: "Trend > 0 ?", at: 38 }, { x: 1130, y: 520, t: "RSI < 70 ?", at: 56 }, { x: 1370, y: 520, t: "RSI < 30 ?", at: 56 }];
  const LEAVES = [{ x: 1070, buy: true, n: DT_DATA.leaf[0], at: 80 }, { x: 1190, buy: false, n: DT_DATA.leaf[1], at: 80 }, { x: 1310, buy: true, n: DT_DATA.leaf[2], at: 106 }, { x: 1430, buy: false, n: DT_DATA.leaf[3], at: 106 }];
  const LY = 660;
  const EDGES: [number, number, number, number, number, string][] = [[1250, 380, 1130, 520, 48, "yes"], [1250, 380, 1370, 520, 48, "no"], [1130, 520, 1070, LY, 72, "yes"], [1130, 520, 1190, LY, 72, "no"], [1370, 520, 1310, LY, 98, "yes"], [1370, 520, 1430, LY, 98, "no"]];
  return (<Wrap bg={bg} prog={0.1}>
    <Header title="How a decision tree thinks" sub="84 trading days · two features · every split asks one yes-or-no question" pills={["RSI", "Trend", "Depth 2"]} />
    <svg width={1920} height={1080} style={FULL}>
      <defs><clipPath id="DecisionTreeClip"><rect x={L} y={TOP} width={W} height={H} rx={18} /></clipPath></defs>
      <rect x={L} y={TOP} width={W} height={H} rx={18} fill="rgba(4,9,13,0.22)" stroke="rgba(255,255,255,0.14)" opacity={e(0)} />
      <g clipPath="url(#DecisionTreeClip)">
        {regions.map(([x0, x1, ya, yb, pc, lc, tl], k) => (<g key={k}>
          <rect x={x0} y={ya} width={Math.max(0, x1 - x0)} height={Math.max(0, yb - ya)} fill={pc} opacity={0.14 * t1 * (1 - tl)} />
          <rect x={x0} y={ya} width={Math.max(0, x1 - x0)} height={Math.max(0, yb - ya)} fill={lc} opacity={0.17 * tl} />
        </g>))}
      </g>
      <line x1={L} x2={L + W * s1} y1={y0} y2={y0} stroke={C.peach} strokeWidth={3} opacity={s1 > 0 ? 1 : 0} />
      <line x1={x70} x2={x70} y1={TOP} y2={TOP + (H / 2) * s2} stroke={C.peach} strokeWidth={3} opacity={s2 > 0 ? 1 : 0} />
      <line x1={x30} x2={x30} y1={y0} y2={y0 + (H / 2) * s3} stroke={C.peach} strokeWidth={3} opacity={s3 > 0 ? 1 : 0} />
      {DT_DATA.pts.map((p, k) => { const o = e(4 + k * 0.3); return (<g key={k} opacity={o}>
        <circle cx={x(p.rsi)} cy={y(p.tr)} r={7 * o} fill={p.buy ? POS : NEG} />
        {DT_DATA.wrong[k] && <circle cx={x(p.rsi)} cy={y(p.tr)} r={13} fill="none" stroke="#fff" strokeWidth={2} opacity={0.75 * lin(110, 120)} />}
      </g>); })}
      <text x={R - 18} y={B - 18} textAnchor="end" fill={C.text2} fontFamily={display} fontSize={19} opacity={e(6)}>RSI →</text>
      <text x={L + 18} y={TOP + 32} fill={C.text2} fontFamily={display} fontSize={19} opacity={e(6)}>Trend ↑</text>
      {EDGES.map(([x1, y1, x2, y2, at, lab], k) => { const p = lin(at, at + 10, EASE_INOUT); return (<g key={k}>
        <line x1={x1} y1={y1 + 24} x2={lerp(x1, x2, p)} y2={lerp(y1 + 24, y2 - 22, p)} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
        <text x={(x1 + x2) / 2 + (x2 < x1 ? -18 : 18)} y={(y1 + y2) / 2 + 6} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={17} opacity={lin(at + 6, at + 14)}>{lab}</text>
      </g>); })}
    </svg>
    <div style={{ position: "absolute", left: R - 150, top: y0 - 42, opacity: t1 }}><Pill size={17}>Trend = 0</Pill></div>
    <div style={{ position: "absolute", left: x70 + 12, top: TOP + 14, opacity: t2 }}><Pill size={17}>RSI 70</Pill></div>
    <div style={{ position: "absolute", left: x30 + 12, top: B - 46, opacity: t3 }}><Pill size={17}>RSI 30</Pill></div>
    {NODES.map((n, k) => { const o = e(n.at); return (
      <Glass key={k} r={16} style={{ position: "absolute", left: n.x, top: n.y, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * o})`, opacity: o, padding: "11px 18px", whiteSpace: "nowrap", ...DARKGLASS }}>
        <span style={{ ...T, fontSize: 21 }}>{n.t}</span>
      </Glass>); })}
    {LEAVES.map((l, k) => { const o = e(l.at); return (
      <div key={k} style={{ position: "absolute", left: l.x, top: LY, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * o})`, opacity: o }}>
        <Pill size={18} style={{ background: l.buy ? POS : NEG }}>{l.buy ? "Buy" : "Avoid"} {l.n}</Pill>
      </div>); })}
    <div style={{ position: "absolute", left: 1000, top: 730, width: 500, textAlign: "center", ...T, fontSize: 20, color: C.text2, opacity: e(108) }}>Ringed points are the ones it still gets wrong</div>
    <div style={{ position: "absolute", left: 1560, top: 360, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Accuracy" v={`${Math.round(acc)}%`} o={e(30)} color={t3 > 0.5 ? POS : C.text} />
      <Stat k="Depth" v={`${depth}`} o={e(36)} />
      <Stat k="Leaves" v={`${leaves}`} o={e(42)} />
    </div>
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 2 · K-means: three centroids find market regimes in four iterations
const KM_DATA = (() => {
  const r = rng(2718);
  const truth: [number, number, number][] = [[0.46, 0.44, 0.075], [0.22, 0.72, 0.07], [0.76, 0.22, 0.085]];
  const pts: [number, number][] = [];
  truth.forEach(([cx, cy, sd]) => { for (let i = 0; i < 30; i++) pts.push([Math.min(0.97, Math.max(0.03, cx + gauss(r) * sd)), Math.min(0.97, Math.max(0.03, cy + gauss(r) * sd * 0.9))]); });
  const init: [number, number][] = [[0.36, 0.3], [0.1, 0.48], [0.72, 0.52]];
  const cs: [number, number][][] = [init], as: number[][] = [];
  let cur = init;
  for (let it = 0; it < 4; it++) {
    const a = pts.map(([px, py]) => { let best = 0, bd = Infinity; cur.forEach(([cx, cy], k) => { const d = (px - cx) ** 2 + (py - cy) ** 2; if (d < bd) { bd = d; best = k; } }); return best; });
    as.push(a);
    cur = cur.map((c, k) => { const m = pts.filter((_, i) => a[i] === k); return m.length ? [m.reduce((s, p) => s + p[0], 0) / m.length, m.reduce((s, p) => s + p[1], 0) / m.length] as [number, number] : c; });
    cs.push(cur);
  }
  const moved = as.map((a, it) => (it === 0 ? a.length : a.filter((v, i) => v !== as[it - 1][i]).length));
  // name + colour each cluster from where its final centroid landed (return ↑, volatility →)
  const fin = cs[4];
  const byRet = [0, 1, 2].sort((p, q) => fin[q][1] - fin[p][1]);
  const name: string[] = [], col: string[] = [];
  byRet.forEach((k, rank) => { name[k] = ["Calm uptrend", "Choppy", "Crash"][rank]; col[k] = [POS, C.peach, NEG][rank]; });
  const count = [0, 1, 2].map((k) => as[3].filter((v) => v === k).length);
  return { pts, cs, as, moved, name, col, count };
})();
export const KMeans: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const L = 160, TOP = 340, W = 1060, H = 460;
  const px = (v: number) => L + v * W, py = (v: number) => TOP + H - v * H;
  const ti = [0, 1, 2, 3].map((i) => 32 + i * 22);
  const rc = ti.map((t) => lin(t, t + 8)), mv = ti.map((t) => lin(t + 8, t + 20, EASE_INOUT));
  const iter = ti.filter((t) => f >= t).length;
  const cpos = [0, 1, 2].map((k) => { let p = KM_DATA.cs[0][k]; const path: [number, number][] = [p]; for (let i = 0; i < 4; i++) { if (mv[i] <= 0) break; p = [lerp(KM_DATA.cs[i][k][0], KM_DATA.cs[i + 1][k][0], mv[i]), lerp(KM_DATA.cs[i][k][1], KM_DATA.cs[i + 1][k][1], mv[i])]; path.push(p); } return { p, path }; });
  const done = lin(112, 122);
  return (<Wrap bg={bg} prog={0.16}>
    <Header title="Let the data find the regimes" sub="k-means on 90 weeks of Bitcoin · weekly volatility vs. weekly return · k = 3" pills={["Unsupervised", "4 iterations"]} />
    <svg width={1920} height={1080} style={FULL}>
      <rect x={L} y={TOP} width={W} height={H} rx={18} fill="rgba(4,9,13,0.22)" stroke="rgba(255,255,255,0.14)" opacity={e(0)} />
      {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={px(g)} x2={px(g)} y1={TOP} y2={TOP + H} stroke="#fff" strokeOpacity={0.06} />)}
      {[0.25, 0.5, 0.75].map((g) => <line key={`h${g}`} x1={L} x2={L + W} y1={py(g)} y2={py(g)} stroke="#fff" strokeOpacity={0.06} />)}
      {KM_DATA.pts.map(([x, y], i) => { let c = WHITE; for (let it = 0; it < 4; it++) if (rc[it] > 0) c = mix(c, KM_DATA.col[KM_DATA.as[it][i]], rc[it]); const o = e(3 + i * 0.22); return <circle key={i} cx={px(x)} cy={py(y)} r={8 * o} fill={c} fillOpacity={0.85} />; })}
      {cpos.map(({ p, path }, k) => { const o = e(20 + k * 3); const col = KM_DATA.col[k]; return (<g key={k} opacity={o}>
        {path.length > 1 && <polyline points={path.map(([x, y]) => `${px(x)},${py(y)}`).join(" ")} fill="none" stroke={col} strokeWidth={2} strokeDasharray="5 7" strokeOpacity={0.7} />}
        <circle cx={px(p[0])} cy={py(p[1])} r={24 * (0.6 + 0.4 * o)} fill={rgba(col, 0.16)} stroke={col} strokeWidth={4} />
        <line x1={px(p[0]) - 7} x2={px(p[0]) + 7} y1={py(p[1])} y2={py(p[1])} stroke={col} strokeWidth={3} />
        <line x1={px(p[0])} x2={px(p[0])} y1={py(p[1]) - 7} y2={py(p[1]) + 7} stroke={col} strokeWidth={3} />
      </g>); })}
      <text x={L + W - 18} y={TOP + H - 18} textAnchor="end" fill={C.text2} fontFamily={display} fontSize={19} opacity={e(6)}>Volatility →</text>
      <text x={L + 18} y={TOP + 32} fill={C.text2} fontFamily={display} fontSize={19} opacity={e(6)}>Return ↑</text>
    </svg>
    {cpos.map(({ p }, k) => <div key={k} style={{ position: "absolute", left: px(p[0]) + 32, top: py(p[1]) - 16, opacity: done }}><Pill size={17} style={{ background: KM_DATA.col[k] }}>{KM_DATA.name[k]} · {KM_DATA.count[k]}</Pill></div>)}
    <Glass style={{ position: "absolute", left: 1300, top: 340, width: 460, padding: "26px 34px", ...DARKGLASS, opacity: e(10) }}>
      <div style={{ display: "flex", gap: 44 }}>
        <Stat k="Iteration" v={`${iter} / 4`} o={1} />
        <Stat k="Points reassigned" v={`${iter ? KM_DATA.moved[iter - 1] : 0}`} o={1} />
      </div>
      <div style={{ height: 1, background: "rgba(255,255,255,0.12)", margin: "22px 0 10px" }} />
      {[0, 1, 2].map((k) => <div key={k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 0", opacity: lin(100 + k * 3, 112 + k * 3) }}>
        <div style={{ width: 16, height: 16, borderRadius: 8, background: KM_DATA.col[k] }} />
        <span style={{ ...T, fontSize: 23, flex: 1 }}>{KM_DATA.name[k]}</span>
        <span style={{ ...T, fontSize: 23, color: C.text2, ...tabular }}>{KM_DATA.count[k]} weeks</span>
      </div>)}
    </Glass>
    <div style={{ position: "absolute", left: 1300, top: 700, opacity: e(108), transform: `translateY(${(1 - e(108)) * 12}px)` }}><Pill size={24}>Market regimes found: 3</Pill></div>
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 3 · Neural network: edges draw in, activations light up layer by layer
const NN_DATA = (() => {
  const r = rng(9002), sizes = [4, 6, 6, 2];
  const Wt = sizes.slice(0, -1).map((n, l) => Array.from({ length: sizes[l + 1] }, () => Array.from({ length: n }, () => (r() - 0.5) * 2)));
  const x = [0.62, 0.35, 0.81, 0.9];
  const fwd = (w: number[][], v: number[]) => w.map((row) => row.reduce((s, wi, i) => s + wi * v[i], 0));
  const h1 = fwd(Wt[0], x).map(Math.tanh), h2 = fwd(Wt[1], h1).map(Math.tanh);
  let z = fwd(Wt[2], h2);
  if (z[0] < z[1]) { Wt[2].reverse(); z = [z[1], z[0]]; } // label the stronger output unit "Buy"
  const ex = z.map((v) => Math.exp(v)), pBuy = ex[0] / (ex[0] + ex[1]);
  const acts = [x, h1.map(Math.abs), h2.map(Math.abs), [pBuy, 1 - pBuy]];
  const params = sizes.slice(1).reduce((s, n, l) => s + n * sizes[l], 0);
  return { sizes, Wt, acts, pBuy, params };
})();
export const NeuralNet: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const X = [380, 650, 920, 1170], SP = [118, 78, 78, 150], CY = 585;
  const ny = (l: number, j: number) => CY + (j - (NN_DATA.sizes[l] - 1) / 2) * SP[l];
  const ac = [0, 1, 2].map((l) => lin(50 + l * 18, 66 + l * 18));
  const lit = [lin(42, 52), ac[0], ac[1], ac[2]];
  const IN = ["Price", "Volume", "RSI", "Trend"], OUT = ["Buy", "Sell"];
  const pb = NN_DATA.pBuy;
  return (<Wrap bg={bg} prog={0.22}>
    <Header title="Inside a tiny neural network" sub="Four inputs, two hidden layers, one decision · today's Bitcoin daily bar" pills={[`${NN_DATA.params} weights`, "Feed-forward"]} />
    {["Inputs", "Hidden 1", "Hidden 2", "Output"].map((t, l) => <div key={t} style={{ position: "absolute", left: X[l] - 100, width: 200, top: 312, textAlign: "center", ...T, fontSize: 20, color: C.text2, opacity: e(2 + l * 3) }}>{t}</div>)}
    <svg width={1920} height={1080} style={FULL}>
      {NN_DATA.Wt.map((wl, l) => wl.map((row, j) => row.map((w, i) => {
        const x1 = X[l] + 22, y1 = ny(l, i), x2 = X[l + 1] - 22, y2 = ny(l + 1, j);
        const dr = lin(6 + l * 12 + i * 1.5, 22 + l * 12 + i * 1.5, EASE_INOUT), glow = ac[l] * Math.abs(w) * (0.25 + 0.75 * NN_DATA.acts[l][i]);
        return (<g key={`${l}-${j}-${i}`}>
          <line x1={x1} y1={y1} x2={lerp(x1, x2, dr)} y2={lerp(y1, y2, dr)} stroke="#fff" strokeOpacity={0.08 + 0.1 * Math.abs(w)} strokeWidth={1.2} />
          {glow > 0.01 && <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={w >= 0 ? POS : NEG} strokeOpacity={0.9 * glow} strokeWidth={1 + 2.6 * Math.abs(w)} />}
        </g>);
      })))}
      {NN_DATA.sizes.map((n, l) => Array.from({ length: n }, (_, j) => {
        const o = e(4 + l * 6 + j * 1.2), a = NN_DATA.acts[l][j] * lit[l];
        const fill = l === 3 ? rgba(j === 0 ? POS : NEG, 0.12 + 0.8 * a) : l === 0 ? rgba(WHITE, 0.1 + 0.75 * a) : rgba(C.peach, 0.1 + 0.85 * a);
        return <circle key={`${l}-${j}`} cx={X[l]} cy={ny(l, j)} r={21 * (0.7 + 0.3 * o)} fill={fill} stroke="#fff" strokeOpacity={0.55} strokeWidth={1.5} opacity={o} />;
      }))}
    </svg>
    {IN.map((t, j) => <div key={t} style={{ position: "absolute", left: 160, width: X[0] - 40 - 160, top: ny(0, j) - 26, textAlign: "right", opacity: e(6 + j * 2) }}>
      <div style={{ ...T, fontSize: 24 }}>{t}</div>
      <div style={{ ...T, fontWeight: 300, fontSize: 18, color: C.text2, letterSpacing: "-0.01em", ...tabular }}>{NN_DATA.acts[0][j].toFixed(2)}</div>
    </div>)}
    {OUT.map((t, j) => { const p = j === 0 ? pb : 1 - pb, g = lin(104, 120, EASE_INOUT); return (
      <div key={t} style={{ position: "absolute", left: X[3] + 40, top: ny(3, j) - 22, display: "flex", alignItems: "center", gap: 14, opacity: e(10 + j * 2) }}>
        <span style={{ ...T, fontSize: 24, width: 52 }}>{t}</span>
        <div style={{ width: 170, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.12)" }}><div style={{ width: 170 * p * g, height: 10, borderRadius: 5, background: j === 0 ? POS : NEG }} /></div>
        <span style={{ ...T, fontWeight: 300, fontSize: 34, letterSpacing: "-0.03em", width: 80, ...tabular }}>{Math.round(p * 100 * g)}%</span>
      </div>); })}
    <div style={{ position: "absolute", left: 1580, top: 360, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Weights" v={`${NN_DATA.params}`} o={e(30)} />
      <Stat k="Hidden units" v="12" o={e(36)} />
      <Stat k="Signal" v={pb >= 0.5 ? "Buy" : "Sell"} o={e(104)} color={pb >= 0.5 ? POS : NEG} />
    </div>
    <div style={{ position: "absolute", left: 1580, top: 720, opacity: e(106) }}><Pill size={20}>P(up) {Math.round(pb * 100)}%</Pill></div>
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 4 · Gradient descent on an irregular loss surface
const GD_G = { cx: 700, cy: 570, A: 320, B: 115, rot: (-12 * Math.PI) / 180 };
const gdPix = (u: number, v: number): [number, number] => [GD_G.cx + u * Math.cos(GD_G.rot) - v * Math.sin(GD_G.rot), GD_G.cy + u * Math.sin(GD_G.rot) + v * Math.cos(GD_G.rot)];
const GD_LEVELS = [0.1, 0.22, 0.35, 0.49, 0.64, 0.8, 0.97, 1.15];
const GD_PATHS = GD_LEVELS.map((s) => Array.from({ length: 97 }, (_, k) => { const th = (k / 96) * 2 * Math.PI; const rr = s * (1 + 0.07 * Math.sin(3 * th + s * 2) + 0.04 * Math.cos(2 * th + 1)); const [x, y] = gdPix(GD_G.A * rr * Math.cos(th), GD_G.B * rr * Math.sin(th)); return `${k ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`; }).join(" ") + " Z");
const GD_STEPS = (() => {
  const lr = 10249, fu = 1 - (2 * lr) / GD_G.A ** 2, fv = 1 - (2 * lr) / GD_G.B ** 2; // plain gradient step on L = (u/A)² + (v/B)²
  const uv: [number, number][] = [[-280, 50]];
  for (let k = 0; k < 14; k++) { const [u, v] = uv[k]; uv.push([u * fu, v * fv]); }
  const L = uv.map(([u, v]) => (u / GD_G.A) ** 2 + (v / GD_G.B) ** 2);
  const loss = L.map((l) => 0.03 + (2.4 * l) / L[0]);
  return { pix: uv.map(([u, v]) => gdPix(u, v)), loss };
})();
export const GradientDescent: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const N = 14, tot = interpolate(f, [40, 124], [0, N], clamp);
  const k = Math.min(N - 1, Math.floor(tot)), fr = tot >= N ? 1 : EASE_INOUT(tot - k);
  const pts = GD_STEPS.pix, A = pts[k], Bp = pts[k + 1];
  const mk: [number, number] = [lerp(A[0], Bp[0], fr), lerp(A[1], Bp[1], fr)];
  const loss = lerp(GD_STEPS.loss[k], GD_STEPS.loss[k + 1], fr), stepNow = tot >= N ? N : k + (fr > 0.5 ? 1 : 0);
  const visited = pts.slice(0, k + 1);
  const SW = 300, SH = 90, lmax = GD_STEPS.loss[0];
  const spark = GD_STEPS.loss.map((l, i) => [(i / N) * SW, SH - (l / lmax) * SH] as const);
  return (<Wrap bg={bg} prog={0.28}>
    <Header title="Walking downhill to better parameters" sub="Gradient descent on a strategy's loss surface · each step follows the steepest slope" pills={["14 steps", "2 parameters"]} />
    <svg width={1920} height={1080} style={FULL}>
      {GD_PATHS.map((d, i) => { const p = lin(4 + (GD_LEVELS.length - 1 - i) * 3, 30 + (GD_LEVELS.length - 1 - i) * 3, EASE_INOUT); const inner = 1 - i / GD_LEVELS.length; return (<g key={i}>
        <path d={d} fill={C.peach} fillOpacity={0.045 * p} stroke="none" />
        <path d={d} fill="none" stroke="#fff" strokeOpacity={0.16 + 0.3 * inner} strokeWidth={1.6} {...draw(p)} />
      </g>); })}
      <polyline points={[...visited, mk].map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")} fill="none" stroke={C.peach} strokeWidth={3} strokeLinejoin="round" opacity={e(34)} />
      {visited.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#fff" opacity={0.85 * e(34)} />)}
      <circle cx={mk[0]} cy={mk[1]} r={14 * e(34)} fill={C.peach} stroke="#fff" strokeWidth={3} />
      <circle cx={GD_G.cx} cy={GD_G.cy} r={6} fill="none" stroke="#fff" strokeWidth={2} opacity={lin(120, 128)} />
      <text x={1090} y={792} textAnchor="end" fill={C.text2} fontFamily={display} fontSize={19} opacity={e(8)}>Lookback →</text>
      <text x={180} y={372} fill={C.text2} fontFamily={display} fontSize={19} opacity={e(8)}>Threshold ↑</text>
    </svg>
    <div style={{ position: "absolute", left: pts[0][0] - 30, top: pts[0][1] - 62, opacity: e(34) * (1 - lin(60, 70)) }}><Pill size={18}>Start</Pill></div>
    <div style={{ position: "absolute", left: GD_G.cx + 24, top: GD_G.cy + 18, opacity: lin(118, 128) }}><Pill size={18}>Minimum · loss {GD_STEPS.loss[N].toFixed(2)}</Pill></div>
    <Glass style={{ position: "absolute", left: 1380, top: 340, width: 380, padding: "26px 34px", ...DARKGLASS, opacity: e(16) }}>
      <div style={{ display: "flex", gap: 44 }}>
        <Stat k="Loss" v={loss.toFixed(2)} o={1} color={f >= 124 ? POS : C.text} />
        <Stat k="Step" v={`${stepNow}/${N}`} o={1} />
      </div>
      <svg width={SW} height={SH + 10} style={{ overflow: "visible", marginTop: 22 }}>
        <defs><clipPath id="GradientDescentSpark"><rect x={-4} y={-10} width={(tot / N) * SW + 4} height={SH + 30} /></clipPath></defs>
        <line x1={0} x2={SW} y1={SH} y2={SH} stroke="#fff" strokeOpacity={0.2} />
        <path clipPath="url(#GradientDescentSpark)" d={smoothPath(spark)} fill="none" stroke={C.peach} strokeWidth={3} />
      </svg>
      <div style={{ ...T, fontSize: 19, color: C.text2, marginTop: 8 }}>Loss after each step</div>
    </Glass>
    <div style={{ position: "absolute", left: 1380, top: 690, opacity: e(24) }}><Pill size={22}>Learning rate 0.05</Pill></div>
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 5 · Grid search: an isolated spike (overfit) vs. a robust plateau
const GS_FAST = Array.from({ length: 10 }, (_, i) => 5 * (i + 1)), GS_SLOW = Array.from({ length: 10 }, (_, j) => 60 + 20 * j);
const GS_SPIKE = [8, 3] as const, GS_PLAT = [3, 5] as const;
const GS_DATA = (() => {
  const r = rng(5821);
  const v = GS_SLOW.map((_, j) => GS_FAST.map((_, i) => 1.55 * Math.exp(-(((i - GS_PLAT[0]) ** 2) / 7 + ((j - GS_PLAT[1]) ** 2) / 9)) - 0.25 + (r() - 0.5) * 0.24));
  for (let j = GS_SPIKE[1] - 1; j <= GS_SPIKE[1] + 1; j++) for (let i = GS_SPIKE[0] - 1; i <= GS_SPIKE[0] + 1; i++) v[j][i] = 0.06 + r() * 0.24;
  v[GS_SPIKE[1]][GS_SPIKE[0]] = 2.41;
  let s = 0; for (let j = GS_PLAT[1] - 1; j <= GS_PLAT[1] + 1; j++) for (let i = GS_PLAT[0] - 1; i <= GS_PLAT[0] + 1; i++) s += v[j][i];
  const plat = s / 9;
  let ns = 0; for (let j = GS_SPIKE[1] - 1; j <= GS_SPIKE[1] + 1; j++) for (let i = GS_SPIKE[0] - 1; i <= GS_SPIKE[0] + 1; i++) if (i !== GS_SPIKE[0] || j !== GS_SPIKE[1]) ns += v[j][i];
  return { v, plat, nbr: ns / 8 };
})();
export const GridSearch: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const GL = 330, GT = 350, cw = 56, ch = 40, g = 5;
  const col = (v: number) => (v < 0 ? rgba(NEG, 0.25 + Math.min(1, -v / 0.5) * 0.55) : rgba(POS, 0.1 + Math.min(1, v / 1.4) * 0.8));
  const cx = (i: number) => GL + i * (cw + g), cy = (j: number) => GT + j * (ch + g);
  const sp = e(66), pl = e(86);
  const nearSpike = (i: number, j: number) => Math.abs(i - GS_SPIKE[0]) <= 1 && Math.abs(j - GS_SPIKE[1]) <= 1;
  const inPlat = (i: number, j: number) => Math.abs(i - GS_PLAT[0]) <= 1 && Math.abs(j - GS_PLAT[1]) <= 1;
  const sx = cx(GS_SPIKE[0]), sy = cy(GS_SPIKE[1]);
  const px0 = cx(GS_PLAT[0] - 1) - 7, py0 = cy(GS_PLAT[1] - 1) - 7, pw = 3 * (cw + g) - g + 14, ph = 3 * (ch + g) - g + 14;
  return (<Wrap bg={bg} prog={0.34}>
    <Header title="100 backtests, one trap" sub="Moving-average crossover · every fast / slow pair · Sharpe ratio 2017 – 2024" pills={["Grid search", "100 combinations"]} />
    <div style={{ position: "absolute", left: GL, top: 282, ...T, fontSize: 19, color: C.text2, opacity: e(2) }}>Fast average (days) →</div>
    <div style={{ position: "absolute", left: 160, top: 318, ...T, fontSize: 19, color: C.text2, opacity: e(2) }}>Slow ↓</div>
    {GS_FAST.map((v, i) => <div key={v} style={{ position: "absolute", left: cx(i), width: cw, top: 318, textAlign: "center", ...T, fontSize: 18, color: C.text2, opacity: e(3), ...tabular }}>{v}</div>)}
    {GS_SLOW.map((v, j) => <div key={v} style={{ position: "absolute", left: 220, width: 90, top: cy(j) + 9, textAlign: "right", ...T, fontSize: 18, color: C.text2, opacity: e(3), ...tabular }}>{v}</div>)}
    {GS_DATA.v.map((row, j) => row.map((v, i) => { const p = lin(6 + (i + j) * 2.2, 16 + (i + j) * 2.2); const spike = i === GS_SPIKE[0] && j === GS_SPIKE[1]; const showNum = (nearSpike(i, j) && sp > 0.02) || (inPlat(i, j) && pl > 0.02);
      return <div key={`${i}-${j}`} style={{ position: "absolute", left: cx(i), top: cy(j), width: cw, height: ch, boxSizing: "border-box", borderRadius: 9, background: col(v), opacity: p * (sp > 0.02 && !nearSpike(i, j) && !inPlat(i, j) ? 1 - 0.35 * sp : 1), transform: `scale(${0.85 + 0.15 * p})`, display: "flex", alignItems: "center", justifyContent: "center", border: spike ? `3px solid rgba(242,211,190,${sp})` : "none", boxShadow: spike ? `0 0 0 ${8 * sp}px rgba(242,211,190,0.22)` : undefined }}>
        {showNum && <span style={{ ...T, fontSize: 16, fontWeight: spike ? 500 : 300, letterSpacing: "-0.01em", opacity: spike ? sp : nearSpike(i, j) ? lin(72, 82) : lin(92, 102), ...tabular }}>{v.toFixed(2)}</span>}
      </div>; }))}
    <svg width={1920} height={1080} style={FULL}>
      <rect x={px0} y={py0} width={pw} height={ph} rx={14} fill="none" stroke={C.peach} strokeWidth={2.5} strokeDasharray="8 6" opacity={pl} />
    </svg>
    <div style={{ position: "absolute", left: cx(10) + 10, top: sy + 2, opacity: sp }}><Pill size={18}>Peak 2.41</Pill></div>
    <div style={{ position: "absolute", left: px0, top: py0 + ph + 10, opacity: lin(96, 106) }}><Pill size={18}>Plateau avg {GS_DATA.plat.toFixed(2)}</Pill></div>
    <Glass style={{ position: "absolute", left: 1090, top: 350, width: 670, padding: "22px 34px", ...DARKGLASS, opacity: e(60) }}>
      {[["Peak", `Fast ${GS_FAST[GS_SPIKE[0]]} · Slow ${GS_SLOW[GS_SPIKE[1]]}`, "2.41", "0.31", NEG, 64], ["Plateau", `Fast ${GS_FAST[GS_PLAT[0]]} · Slow ${GS_SLOW[GS_PLAT[1]]}`, GS_DATA.plat.toFixed(2), (GS_DATA.plat * 0.88).toFixed(2), POS, 90]].map(([k, sub, ins, oos, c, at], r) => (
        <div key={k as string} style={{ padding: "16px 0", borderTop: r ? "1px solid rgba(255,255,255,0.12)" : "none", opacity: e(at as number) }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}><span style={{ ...T, fontSize: 28 }}>{k}</span><span style={{ ...T, fontSize: 20, color: C.text2 }}>{sub}</span></div>
          <div style={{ display: "flex", gap: 56, marginTop: 8 }}>
            <Stat k="In-sample Sharpe" v={ins as string} o={1} size={46} />
            <Stat k="Next two years" v={oos as string} o={lin((at as number) + 10, (at as number) + 20)} size={46} color={c as string} />
          </div>
        </div>))}
    </Glass>
    <div style={{ position: "absolute", left: 1090, top: 726, opacity: e(106), transform: `translateY(${(1 - e(108)) * 12}px)` }}><Pill size={26}>Pick the plateau, not the peak</Pill></div>
    <div style={{ position: "absolute", left: 1090, top: 784, ...T, fontSize: 20, color: C.text2, opacity: e(110) }}>The peak's neighbours average {GS_DATA.nbr.toFixed(2)}. Luck, not edge.</div>
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 6 · Overfit: line → smooth curve → wiggly polynomial through every point
const solveLin = (A0: number[][], b0: number[]) => {
  const n = b0.length, A = A0.map((r, i) => [...r, b0[i]]);
  for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; for (let r = 0; r < n; r++) if (r !== c) { const m = A[r][c] / A[c][c]; for (let k = c; k <= n; k++) A[r][k] -= m * A[c][k]; } }
  return A.map((r, i) => r[n] / r[i]);
};
const polyFit = (xs: number[], ys: number[], deg: number) => { const n = deg + 1, A = Array.from({ length: n }, () => Array(n).fill(0)), b = Array(n).fill(0); xs.forEach((x, k) => { for (let i = 0; i < n; i++) { b[i] += ys[k] * x ** i; for (let j = 0; j < n; j++) A[i][j] += x ** (i + j); } }); return solveLin(A, b); };
const polyEval = (c: number[], x: number) => c.reduce((s, ci, k) => s + ci * x ** k, 0);
const lagrange = (xs: number[], ys: number[], x: number) => ys.reduce((s, y, i) => s + y * xs.reduce((p, xj, j) => (j === i ? p : (p * (x - xj)) / (xs[i] - xj)), 1), 0);
const OF_DATA = (() => {
  const r = rng(6262), g = (x: number) => 0.35 + 0.4 * x + 0.12 * Math.sin(6 * x);
  const xs = Array.from({ length: 12 }, (_, k) => (k + 0.5) / 12 + (r() - 0.5) * 0.04), ys = xs.map((x) => g(x) + gauss(r) * 0.08);
  const tx = Array.from({ length: 8 }, (_, k) => (k + 0.8) / 8.6 + (r() - 0.5) * 0.03), ty = tx.map((x) => g(x) + gauss(r) * 0.08);
  const t = (x: number) => (x - 0.5) * 2, ts = xs.map(t);
  const c1 = polyFit(ts, ys, 1), c3 = polyFit(ts, ys, 3);
  const S = 180, sx = Array.from({ length: S }, (_, k) => 0.01 + (k / (S - 1)) * 0.98);
  const cl = (v: number) => Math.max(-0.6, Math.min(1.6, v));
  return { xs, ys, tx, ty, sx, y1: sx.map((x) => cl(polyEval(c1, t(x)))), y3: sx.map((x) => cl(polyEval(c3, t(x)))), yI: sx.map((x) => cl(lagrange(ts, ys, t(x)))) };
})();
const ofTrain = (c: number) => 0.7 * Math.exp(-0.4 * (c - 1)) + 0.01;
const ofTest = (c: number) => (c < 3 ? 0.36 + 0.1 * (c - 3) ** 2 : 0.36 + 0.013 * (c - 3) ** 2);
export const Overfit: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 160, TOP = 350, W = 900, H = 430;
  const x = (v: number) => L + v * W, y = (v: number) => TOP + H - ((v + 0.05) / 1.15) * H;
  const m1 = lin(30, 54, EASE_INOUT), m2 = lin(70, 96, EASE_INOUT), draw0 = lin(14, 30, EASE_INOUT);
  const ys = OF_DATA.sx.map((_, k) => lerp(lerp(OF_DATA.y1[k], OF_DATA.y3[k], m1), OF_DATA.yI[k], m2));
  const d = ys.map((v, k) => `${k ? "L" : "M"}${x(OF_DATA.sx[k]).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const cNow = 1 + 2 * m1 + 8 * m2;
  const MW = 520, MH = 230, mx = (c: number) => (c - 1) / 11 * MW, my = (v: number) => MH - (v / 1.3) * MH;
  const curve = (fn: (c: number) => number) => smoothPath(Array.from({ length: 45 }, (_, k) => { const c = 1 + (k / 44) * 11; return [mx(c), my(fn(c))] as const; }));
  const mini = lin(8, 40, EASE_INOUT);
  const stages = [["Degree 1 · underfit", (1 - m1) * e(16)], ["Degree 3 · just right", m1 * (1 - m2)], ["Degree 11 · memorized the noise", m2]] as const;
  return (<Wrap bg={bg} prog={0.4}>
    <Header title="When a model memorizes the noise" sub="Same 12 training points · three model sizes · error on data it has never seen" pills={["Training points", "New data"]} />
    <Glass style={{ position: "absolute", left: 1150, top: 340, width: 610, height: 450, ...DARKGLASS, opacity: e(6) }}><span /></Glass>
    <svg width={1920} height={1080} style={FULL}>
      <defs><clipPath id="OverfitPlot"><rect x={L} y={TOP} width={W} height={H} rx={18} /></clipPath><clipPath id="OverfitMini"><rect x={-6} y={-20} width={MW * mini + 6} height={MH + 40} /></clipPath></defs>
      <rect x={L} y={TOP} width={W} height={H} rx={18} fill="rgba(4,9,13,0.22)" stroke="rgba(255,255,255,0.14)" opacity={e(0)} />
      <path clipPath="url(#OverfitPlot)" d={d} fill="none" stroke={m2 > 0.5 ? NEG : C.peach} strokeWidth={3.5} strokeLinejoin="round" {...draw(draw0)} />
      {OF_DATA.xs.map((xv, k) => { const o = e(4 + k * 1.5); return <circle key={k} cx={x(xv)} cy={y(OF_DATA.ys[k])} r={9 * o} fill="#fff" />; })}
      {OF_DATA.tx.map((xv, k) => { const o = e(102 + k * 1.5); return <circle key={`t${k}`} cx={x(xv)} cy={y(OF_DATA.ty[k])} r={10 * o} fill="none" stroke={C.peach} strokeWidth={3} opacity={o} />; })}
      <g transform="translate(1190, 420)">
        {[0.5, 1].map((v) => <line key={v} x1={0} x2={MW} y1={my(v)} y2={my(v)} stroke="#fff" strokeOpacity={0.08} />)}
        <line x1={0} x2={MW} y1={MH} y2={MH} stroke="#fff" strokeOpacity={0.25} />
        <g clipPath="url(#OverfitMini)">
          <path d={curve(ofTrain)} fill="none" stroke="#fff" strokeWidth={3} />
          <path d={curve(ofTest)} fill="none" stroke={NEG} strokeWidth={3} />
        </g>
        <line x1={mx(3)} x2={mx(3)} y1={-6} y2={MH} stroke={C.peach} strokeWidth={2} strokeDasharray="5 6" opacity={lin(56, 66)} />
        <circle cx={mx(3)} cy={my(ofTest(3))} r={9} fill={C.peach} opacity={lin(56, 66)} />
        <circle cx={mx(cNow)} cy={my(ofTrain(cNow))} r={8} fill="#fff" stroke="rgba(4,9,13,0.6)" strokeWidth={2} opacity={lin(28, 36)} />
        <circle cx={mx(cNow)} cy={my(ofTest(cNow))} r={8} fill={NEG} stroke="rgba(4,9,13,0.6)" strokeWidth={2} opacity={lin(28, 36)} />
        {[1, 3, 6, 9, 12].map((c) => <text key={c} x={mx(c)} y={MH + 26} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={17}>{c}</text>)}
      </g>
    </svg>
    <div style={{ position: "absolute", left: 1190, top: 362, display: "flex", gap: 22, alignItems: "center", opacity: e(10) }}>
      <span style={{ ...T, fontSize: 20 }}>Error vs. model size</span>
      <span style={{ ...T, fontSize: 18, color: C.text2 }}>— training</span><span style={{ ...T, fontSize: 18, color: NEG }}>— new data</span>
    </div>
    <div style={{ position: "absolute", left: 1190 + mx(3) + 12, top: 404, opacity: lin(60, 70) }}><Pill size={16}>Sweet spot</Pill></div>
    <div style={{ position: "absolute", left: 1190, top: 712, display: "flex", gap: 60, opacity: e(30) }}>
      <Stat k="Training error" v={ofTrain(cNow).toFixed(2)} o={1} size={40} />
      <Stat k="Error on new data" v={ofTest(cNow).toFixed(2)} o={1} size={40} color={cNow > 4 ? NEG : C.text} />
    </div>
    {stages.map(([t, o]) => <div key={t} style={{ position: "absolute", left: L + 22, top: TOP + 20, opacity: o }}><Pill size={20} style={{ background: t.startsWith("Degree 11") ? NEG : "#fff" }}>{t}</Pill></div>)}
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 7 · Order matching: a market buy eats through the ask levels
const OM_ASK = [[68415, 0.8], [68428, 1.1], [68446, 0.9], [68470, 1.6], [68500, 2.2], [68540, 2.8]] as const;
const OM_BID = [[68395, 1.2], [68382, 0.7], [68366, 1.5], [68341, 2.0], [68310, 1.8], [68275, 2.6]] as const;
const OM_Q = 3.4;
const OM_DATA = (() => {
  const mid = (OM_ASK[0][0] + OM_BID[0][0]) / 2;
  let left = OM_Q; const fills = OM_ASK.map(([, s]) => { const q = Math.min(s, Math.max(0, left)); left -= q; return Math.round(q * 100) / 100; });
  const n = fills.filter((q) => q > 0).length;
  const avg = fills.reduce((s, q, k) => s + q * OM_ASK[k][0], 0) / OM_Q;
  return { mid, fills, n, avg, bps: (avg / mid - 1) * 1e4, cost: OM_Q * (avg - mid) };
})();
export const OrderMatching: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const S = 80, PX = 560, BR = 470, AL = 650, rowH = 37, bh = 30, MY = 565;
  const ay = (k: number) => MY - 16 - (k + 1) * rowH, by = (k: number) => MY + 16 + k * rowH;
  const win = OM_DATA.fills.map((_, k) => [50 + k * 14, 62 + k * 14] as const);
  const eat = OM_DATA.fills.map((q, k) => (q > 0 ? lin(win[k][0], win[k][1], EASE_INOUT) : 0));
  const filled = OM_DATA.fills.reduce((s, q, k) => s + q * eat[k], 0), rem = Math.max(0, OM_Q - filled);
  const lvl = OM_DATA.fills.slice(0, OM_DATA.n - 1).reduce((s, _, k) => s + lin(win[k][1] - 1, win[k][1] + 3, EASE_INOUT), 0);
  const askRem = (k: number) => OM_ASK[k][1] - OM_DATA.fills[k] * eat[k];
  const lo = Math.floor(lvl), fr = lvl - lo, hiK = Math.min(OM_ASK.length - 1, lo + 1);
  const ox = lerp(AL + askRem(lo) * S + 10, AL + askRem(hiK) * S + 10, fr), oy = lerp(ay(lo), ay(hiK), fr);
  const slide = lin(28, 46, EASE), oxs = ox + (1 - slide) * 1000, live = rem > 0.005 ? 1 : 0;
  const done = lin(106, 116);
  return (<Wrap bg={bg} prog={0.46}>
    <Header title="What a market order really pays" sub={`Buying ${OM_Q.toFixed(1)} BTC at market · it walks up the order book until it is filled`} pills={["Order book", `${OM_DATA.n} levels eaten`]} />
    <div style={{ position: "absolute", left: 160, top: 0, right: 700, bottom: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -160, top: 0, width: 1920, height: 1080 }}>
        {OM_ASK.map(([p, s], k) => { const g = lin(4 + k * 2, 22 + k * 2, EASE_INOUT); const w = Math.max(0, askRem(k)) * S * g; const gone = OM_DATA.fills[k] >= s - 1e-9 ? eat[k] : 0; return (<React.Fragment key={`a${k}`}>
          <div style={{ position: "absolute", left: AL, top: ay(k), width: w, height: bh, borderRadius: 8, background: rgba(NEG, 0.8) }} />
          <div style={{ position: "absolute", left: PX - 80, width: 160, top: ay(k) + 3, textAlign: "center", ...T, fontSize: 22, fontWeight: 300, letterSpacing: "-0.01em", color: OM_DATA.fills[k] > 0 && eat[k] > 0.98 ? C.peach : C.text, opacity: e(3 + k) * (1 - 0.4 * gone), ...tabular }}>{fmt(p)}</div>
          <div style={{ position: "absolute", left: AL + w + 10, top: ay(k) + 5, ...T, fontSize: 17, color: C.text2, opacity: g * (1 - gone) * (live && slide > 0.05 && Math.abs(oy - ay(k)) < rowH * 0.6 ? 0 : 1), ...tabular }}>{Math.max(0, askRem(k)).toFixed(2)}</div>
        </React.Fragment>); })}
        {OM_BID.map(([p, s], k) => { const g = lin(4 + k * 2, 22 + k * 2, EASE_INOUT); const w = s * S * g; return (<React.Fragment key={`b${k}`}>
          <div style={{ position: "absolute", left: BR - w, top: by(k), width: w, height: bh, borderRadius: 8, background: rgba(POS, 0.8) }} />
          <div style={{ position: "absolute", left: PX - 80, width: 160, top: by(k) + 3, textAlign: "center", ...T, fontSize: 22, fontWeight: 300, letterSpacing: "-0.01em", opacity: e(3 + k), ...tabular }}>{fmt(p)}</div>
        </React.Fragment>); })}
        <div style={{ position: "absolute", left: oxs, top: oy, width: rem * S, height: bh, borderRadius: 8, background: C.peach, opacity: e(28) * live, boxShadow: "0 0 0 6px rgba(242,211,190,0.18)" }} />
        <div style={{ position: "absolute", left: oxs + rem * S + 12, top: oy - 1, opacity: e(28) * live }}><Pill size={17}>Buy {rem.toFixed(2)} BTC</Pill></div>
      </div>
    </div>
    <svg width={1920} height={1080} style={FULL}><line x1={180} x2={1080} y1={MY} y2={MY} stroke="#fff" strokeOpacity={0.4} strokeDasharray="5 8" opacity={e(10)} /></svg>
    <div style={{ position: "absolute", left: 940, top: MY - 16, opacity: e(12) }}><Pill size={17}>Mid {fmt(OM_DATA.mid, 1)}</Pill></div>
    <div style={{ position: "absolute", left: 1000, top: ay(5) + 4, ...T, fontSize: 20, color: C.text2, opacity: e(6) }}>Sellers · asks</div>
    <div style={{ position: "absolute", left: 640, top: by(0) + 4, ...T, fontSize: 20, color: C.text2, opacity: e(6) }}>Buyers · bids</div>
    <Glass style={{ position: "absolute", left: 1220, top: 340, width: 540, padding: "22px 34px", ...DARKGLASS, opacity: e(20) }}>
      <div style={{ ...T, fontSize: 20, color: C.text2, marginBottom: 6 }}>Fills</div>
      {OM_DATA.fills.slice(0, OM_DATA.n).map((q, k) => <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderTop: k ? "1px solid rgba(255,255,255,0.1)" : "none", opacity: lin(win[k][1] - 4, win[k][1] + 4) }}>
        <span style={{ ...T, fontSize: 23, ...tabular }}>{q.toFixed(2)} BTC</span><span style={{ ...T, fontSize: 23, color: C.text2, ...tabular }}>@ {fmt(OM_ASK[k][0])}</span>
      </div>)}
      <div style={{ display: "flex", gap: 40, marginTop: 18, opacity: done }}>
        <Stat k="Average fill" v={fmt(OM_DATA.avg, 1)} o={1} size={40} />
        <Stat k="Mid price" v={fmt(OM_DATA.mid, 1)} o={1} size={40} />
      </div>
    </Glass>
    <div style={{ position: "absolute", left: 1220, top: 740, opacity: e(108), transform: `translateY(${(1 - e(108)) * 12}px)` }}><Pill size={24} style={{ background: NEG }}>Slippage {OM_DATA.bps.toFixed(1)} bps · ${fmt(OM_DATA.cost)}</Pill></div>
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 8 · Look-ahead bias: signal at close, honest fill next open vs leaky same close
const LA_SIG = 14;
const LA_CS: Cd[] = (() => {
  const r = rng(1717); let px = 100; const out: Cd[] = [];
  for (let i = 0; i < 24; i++) { const gap = i === LA_SIG + 1 ? 0.018 : (r() - 0.5) * 0.004; const o = px * (1 + gap); const mv = i === LA_SIG ? 0.026 : (r() - 0.46) * 0.022; const c = o * (1 + mv); out.push({ o, c, hi: Math.max(o, c) * (1 + r() * 0.006), lo: Math.min(o, c) * (1 - r() * 0.006), v: 0.5 }); px = c; }
  return out;
})();
const LA_EQ = (() => {
  const r = rng(2222), base = sampleCurve(80, 2222, 0.46);
  const honest = base.map((v) => v / base[0]);
  let boost = 1; const leaky = honest.map((v, i) => { if (i && i % 3 === 0) boost *= 1 + 0.006 + r() * 0.024; return v * boost; });
  return { honest, leaky };
})();
export const LookAhead: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const cs = LA_CS, L = 160, TOP = 380, W = 1040, H = 270, cw = W / cs.length;
  const mn = Math.min(...cs.map((c) => c.lo)) * 0.997, mx = Math.max(...cs.map((c) => c.hi)) * 1.003, y = (v: number) => TOP + H - ((v - mn) / (mx - mn)) * H;
  const sx = L + (LA_SIG + 1) * cw, c14 = cs[LA_SIG].c, o15 = cs[LA_SIG + 1].o;
  const gapPct = (o15 / c14 - 1) * 100;
  const sig = lin(44, 52), hon = lin(60, 68), lk = lin(72, 80), gp = lin(84, 92);
  const eq = LA_EQ, lo = Math.min(...eq.honest, ...eq.leaky), hi = Math.max(...eq.honest, ...eq.leaky);
  const MW = 380, MH = 110, ep = (a: number[]) => smoothPath(smooth(a, 1).map((v, i) => [(i / (a.length - 1)) * MW, MH - ((v - lo) / (hi - lo)) * MH] as const));
  const cur = lin(90, 128, EASE_INOUT);
  const ret = (a: number[]) => (a[a.length - 1] / a[0] - 1) * 100;
  return (<Wrap bg={bg} prog={0.52}>
    <Header title="The bug that makes every backtest look great" sub="Look-ahead bias · filling at a price you could not have traded at" pills={["Daily bars", "Same signal, two fills"]} />
    <svg width={1920} height={1080} style={FULL}>
      <defs><clipPath id="LookAheadEq"><rect x={-6} y={-20} width={MW * cur + 6} height={MH * 3 + 200} /></clipPath></defs>
      <g transform={`translate(${L}, 0)`}>{cs.map((c, i) => <Candle key={i} c={c} i={i} cw={cw} y={y} p={lin(4 + i * 1.2, 12 + i * 1.2)} pad={6} />)}</g>
      <line x1={sx} x2={sx} y1={TOP - 20} y2={TOP + H + 10} stroke={C.peach} strokeWidth={2} strokeDasharray="5 6" opacity={sig} />
      <line x1={sx - 20} x2={sx + 4} y1={y(c14)} y2={y(c14)} stroke={NEG} strokeWidth={2} opacity={lk} />
      <circle cx={sx - 8} cy={y(c14)} r={11 * lk} fill="none" stroke={NEG} strokeWidth={3} />
      <line x1={sx - 18} y1={y(c14) + 10} x2={sx + 2} y2={y(c14) - 10} stroke={NEG} strokeWidth={3} opacity={lk} />
      <line x1={sx + 2} x2={sx + 26} y1={y(o15)} y2={y(o15)} stroke={POS} strokeWidth={2} opacity={hon} />
      <circle cx={sx + 10} cy={y(o15)} r={9 * hon} fill={POS} />
      <line x1={sx + 1} x2={sx + 1} y1={y(c14)} y2={lerp(y(c14), y(o15), gp)} stroke="#fff" strokeWidth={3} opacity={gp > 0 ? 1 : 0} />
    </svg>
    <div style={{ position: "absolute", left: sx - 140, top: TOP - 60, opacity: sig }}><Pill size={18}>Signal computed at close · day {LA_SIG + 1}</Pill></div>
    <div style={{ position: "absolute", left: sx + 40, top: y(o15) - 30, ...T, fontSize: 21, color: POS, opacity: hon }}>Buy next open</div>
    <div style={{ position: "absolute", left: sx - 250, width: 220, textAlign: "right", top: y(c14) - 6, ...T, fontSize: 21, color: NEG, textDecoration: "line-through", opacity: lk }}>Buy same close</div>
    <div style={{ position: "absolute", left: sx + 40, top: (y(c14) + y(o15)) / 2 + 6, opacity: gp }}><Pill size={17}>Overnight gap +{gapPct.toFixed(1)}%</Pill></div>
    <div style={{ position: "absolute", left: L, top: 690, display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center", opacity: hon }}><Pill size={18} style={{ background: POS }}>Honest</Pill><span style={{ ...T, fontSize: 23 }}>Signal at the close of day {LA_SIG + 1} → fill at the open of day {LA_SIG + 2}</span></div>
      <div style={{ display: "flex", gap: 16, alignItems: "center", opacity: lk }}><Pill size={18} style={{ background: NEG }}>Leaky</Pill><span style={{ ...T, fontSize: 23, color: C.text2, textDecoration: "line-through" }}>Signal at the close of day {LA_SIG + 1} → fill at that same close</span></div>
    </div>
    <Glass style={{ position: "absolute", left: 1300, top: 360, width: 460, padding: "22px 40px", ...DARKGLASS, opacity: e(86) }}>
      {([["Leaky backtest", eq.leaky, NEG], ["Honest backtest", eq.honest, POS]] as const).map(([k, a, c], i) => (<div key={k} style={{ paddingTop: i ? 18 : 0, marginTop: i ? 14 : 0, borderTop: i ? "1px solid rgba(255,255,255,0.12)" : "none" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><span style={{ ...T, fontSize: 22, color: C.text2 }}>{k}</span><span style={{ ...T, fontWeight: 300, fontSize: 44, letterSpacing: "-0.035em", color: c, textDecoration: i ? "none" : `line-through rgba(255,155,143,${lin(118, 126)})`, ...tabular }}>{sgn(ret(a) * cur, 0)}%</span></div>
        <svg width={MW} height={MH} style={{ overflow: "visible", marginTop: 8 }}><path clipPath="url(#LookAheadEq)" d={ep(a)} fill="none" stroke={c} strokeWidth={3} /></svg>
      </div>))}
    </Glass>
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 9 · Sorting 10 strategies by Sharpe (bottom-up merge sort, 4 passes)
const SB_ITEMS = [["Grid bot", 0.31], ["Trend EMA", 1.42], ["RSI 2", 0.48], ["Carry", 0.92], ["Breakout", 1.08], ["MACD", 0.22], ["Momentum", 1.21], ["Pairs", 0.66], ["Vol target", 1.35], ["Bollinger", 0.57]] as const;
const SB_DATA = (() => {
  const n = SB_ITEMS.length, sh = SB_ITEMS.map(([, v]) => v as number);
  let order = SB_ITEMS.map((_, i) => i); const states = [order.slice()], comps: number[] = [];
  for (let w = 1; w < n; w *= 2) {
    const nxt: number[] = []; let c = 0;
    for (let s = 0; s < n; s += 2 * w) { const a = order.slice(s, s + w), b = order.slice(s + w, s + 2 * w); while (a.length && b.length) { c++; nxt.push(sh[a[0]] >= sh[b[0]] ? a.shift()! : b.shift()!); } nxt.push(...a, ...b); }
    order = nxt; states.push(order.slice()); comps.push(c);
  }
  const pos = states.map((st) => SB_ITEMS.map((_, i) => st.indexOf(i)));
  return { pos, comps, passes: comps.length, rank: pos[pos.length - 1] };
})();
export const SortBars: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const L = 160, SL = 118, BW = 96, BASE = 740, K = 190, NP = SB_DATA.passes;
  const win = Array.from({ length: NP }, (_, p) => [36 + p * 20, 52 + p * 20] as const);
  const pw = win.map(([a, b]) => lin(a, b, EASE_INOUT));
  const started = win.filter(([a]) => f >= a).length;
  const compsNow = SB_DATA.comps.reduce((s, c, p) => s + Math.round(c * lin(win[p][0], win[p][1], (t) => t)), 0);
  const fin = lin(112, 122), last = SB_DATA.rank;
  return (<Wrap bg={bg} prog={0.58}>
    <Header title="Ten strategies, sorted by Sharpe" sub={`Merge sort in ${NP} passes · Sharpe ratio after costs · 2017 – 2026`} pills={["10 strategies", "Merge sort"]} />
    <div style={{ position: "absolute", left: L - 10, top: BASE, width: SL * 10, height: 2, background: "rgba(255,255,255,0.3)", opacity: e(2) }} />
    {SB_ITEMS.map(([name, v], i) => {
      let idx = SB_DATA.pos[0][i], moving = 0;
      for (let p = 0; p < NP; p++) { if (pw[p] <= 0) break; const a = SB_DATA.pos[p][i], b = SB_DATA.pos[p + 1][i]; idx = lerp(a, b, pw[p]); if (a !== b) moving = Math.max(moving, Math.sin(Math.PI * pw[p])); }
      const g = lin(4 + i * 2, 28 + i * 2, EASE_INOUT), h = (v as number) * K * g, rk = last[i];
      const fill = rk === 0 ? rgba(C.peach, 0.25 + 0.7 * fin) : rk >= 8 ? rgba(NEG, 0.22 + 0.5 * fin) : rk <= 2 ? rgba(POS, 0.22 + 0.45 * fin) : "rgba(255,255,255,0.22)";
      return (<div key={name} style={{ position: "absolute", left: L + idx * SL, top: 0, width: BW, height: 1080, transform: `translateY(${-14 * moving}px)` }}>
        <div style={{ position: "absolute", left: 0, top: BASE - h, width: BW, height: h, borderRadius: 12, background: fill, border: `1.5px solid rgba(242,211,190,${0.15 + 0.85 * moving})` }} />
        <div style={{ position: "absolute", left: 0, width: BW, top: BASE - h - 36, textAlign: "center", ...T, fontWeight: 300, fontSize: 26, letterSpacing: "-0.03em", opacity: lin(20 + i * 2, 32 + i * 2), ...tabular }}>{(v as number).toFixed(2)}</div>
        <div style={{ position: "absolute", left: -10, width: BW + 20, top: BASE + 12, textAlign: "center", ...T, fontSize: 19, color: C.text2, opacity: e(6 + i * 2), whiteSpace: "nowrap" }}>{name}</div>
        <div style={{ position: "absolute", left: 0, width: BW, top: BASE - h + 10, display: "flex", justifyContent: "center", opacity: e(108 + rk * 0.8) }}><Pill size={16}>#{rk + 1}</Pill></div>
      </div>);
    })}
    <div style={{ position: "absolute", left: 1460, top: 360, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Pass" v={`${started} / ${NP}`} o={e(30)} />
      <Stat k="Comparisons" v={`${compsNow}`} o={e(34)} />
      <Stat k="Best Sharpe" v={SB_ITEMS[last.indexOf(0)][1].toFixed(2)} o={e(104)} color={C.peach} />
    </div>
    <div style={{ position: "absolute", left: 1440, top: 720, opacity: e(106) }}><Pill size={19}>Sharpe = return per unit of risk</Pill></div>
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 10 · Genetic algorithm: generations of strategy chips, parents recombine
const GA_TARGET = [0.72, 0.3, 0.55, 0.82, 0.4];
const GA_DATA = (() => {
  const r = rng(2222), G = 20, N = 8;
  const fit = (g: number[]) => 0.2 + 1.4 * Math.exp(-(g.reduce((s, v, i) => s + (v - GA_TARGET[i]) ** 2, 0) / g.length) / 0.025);
  type Chip = { g: number[]; o: number[]; fit: number; id: number };
  let id = 1;
  let pop: Chip[] = Array.from({ length: N }, () => { const g = GA_TARGET.map(() => r()); return { g, o: g.map(() => -1), fit: fit(g), id: id++ }; });
  const gens: Chip[][] = [pop], best: number[] = [], mean: number[] = [], parents: number[][] = [];
  for (let k = 0; k < G; k++) {
    const sorted = pop.map((c, i) => [c.fit, i] as const).sort((a, b) => b[0] - a[0]);
    const [pa, pb] = [sorted[0][1], sorted[1][1]]; parents.push([pa, pb]);
    best.push(sorted[0][0]); mean.push(pop.reduce((s, c) => s + c.fit, 0) / N);
    if (k === G - 1) break;
    const A = pop[pa], B = pop[pb];
    const kids: Chip[] = [{ ...A, id: A.id }, { ...B, id: B.id }];
    for (let c = 2; c < N; c++) { const o = A.g.map(() => (r() < 0.5 ? 0 : 1)); const g = o.map((w, j) => Math.min(1, Math.max(0, (w ? B.g[j] : A.g[j]) + (r() - 0.5) * 0.3))); kids.push({ g, o, fit: fit(g), id: id++ }); }
    pop = kids.map((c, i) => kids[(i * 3) % N]); // interleave elites among children
    gens.push(pop);
  }
  return { gens, best, mean, parents, G };
})();
export const Genetic: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const X0 = 280, CW = 118, CH = 78, GX = 132, Y = [342, 462, 582, 702];
  const rowAt = (g: number) => 10 + g * 26;
  const cx = (i: number) => X0 + i * GX;
  const CHW = 300, CHH = 210, gp = lin(20, 126, (t) => t);
  const allF = [...GA_DATA.best, ...GA_DATA.mean], flo = Math.min(...allF) - 0.05, fhi = Math.max(...allF) + 0.05;
  const gxp = (k: number) => (k / (GA_DATA.G - 1)) * CHW, gyp = (v: number) => CHH - ((v - flo) / (fhi - flo)) * CHH;
  const genNow = Math.min(GA_DATA.G, 1 + Math.floor(gp * (GA_DATA.G - 1) + 1e-6));
  return (<Wrap bg={bg} prog={0.64}>
    <Header title="Strategies that breed" sub="Genetic algorithm · 8 strategies per generation · the two fittest become parents" pills={["5 genes each", `${GA_DATA.G} generations`]} />
    <svg width={1920} height={1080} style={FULL}>
      {[0, 1, 2].map((g) => GA_DATA.parents[g].map((pi, a) => Array.from({ length: 8 }, (_, c) => { const x1 = cx(pi) + CW / 2, y1 = Y[g] + CH, x2 = cx(c) + CW / 2, y2 = Y[g + 1]; const p = lin(rowAt(g) + 18 + c, rowAt(g) + 30 + c, EASE_INOUT); return <path key={`${g}-${a}-${c}`} d={`M${x1},${y1} C${x1},${y1 + 26} ${x2},${y2 - 26} ${x2},${y2}`} fill="none" stroke={a ? "#fff" : C.peach} strokeOpacity={a ? 0.28 : 0.5} strokeWidth={1.6} {...draw(p)} />; })))}
    </svg>
    {Y.map((y, g) => <div key={g} style={{ position: "absolute", left: 160, top: y + 24, ...T, fontSize: 21, color: C.text2, opacity: e(rowAt(g)) }}>Gen {g + 1}</div>)}
    {Y.map((y, g) => GA_DATA.gens[g].map((ch, i) => { const o = e(rowAt(g) + 2 + i * 1.2), par = GA_DATA.parents[g].includes(i), hp = par ? lin(rowAt(g) + 12, rowAt(g) + 20) : 0;
      return (<Glass key={`${g}-${i}`} r={14} style={{ position: "absolute", left: cx(i), top: y, width: CW, height: CH, padding: "8px 12px", ...DARKGLASS, ...(hp > 0 ? { background: `linear-gradient(180deg, rgba(242,211,190,${0.3 * hp}), rgba(4,9,13,0.35))`, border: `1px solid rgba(242,211,190,${0.2 + 0.7 * hp})` } : {}), opacity: o * (g < 3 && f > rowAt(g + 1) && !par ? 0.55 : 1), transform: `translateY(${(1 - o) * 14}px)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ ...T, fontSize: 14, color: C.text2, ...tabular }}>#{String(ch.id).padStart(2, "0")}</span>
          <span style={{ ...T, fontWeight: 300, fontSize: 28, letterSpacing: "-0.03em", color: par ? C.peach : C.text, ...tabular }}>{ch.fit.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", gap: 5, alignItems: "flex-end", height: 24, marginTop: 6 }}>{ch.g.map((v, j) => <div key={j} style={{ width: 14, height: Math.max(2, v * 24 * o), borderRadius: 3, background: ch.o[j] === 0 ? C.peach : ch.o[j] === 1 ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.4)" }} />)}</div>
      </Glass>); }))}
    <Glass style={{ position: "absolute", left: 1380, top: 342, width: 380, height: 438, padding: "22px 40px", ...DARKGLASS, opacity: e(14) }}>
      <div style={{ display: "flex", gap: 34 }}>
        <Stat k="Best fitness" v={GA_DATA.best[genNow - 1].toFixed(2)} o={1} size={44} color={C.peach} />
        <Stat k="Generation" v={`${genNow}`} o={1} size={44} />
      </div>
      <svg width={CHW} height={CHH} style={{ overflow: "visible", marginTop: 26 }}>
        <defs><clipPath id="GeneticChart"><rect x={-6} y={-20} width={CHW * gp + 8} height={CHH + 40} /></clipPath></defs>
        <line x1={0} x2={CHW} y1={CHH} y2={CHH} stroke="#fff" strokeOpacity={0.25} />
        <g clipPath="url(#GeneticChart)">
          <path d={smoothPath(GA_DATA.mean.map((v, k) => [gxp(k), gyp(v)] as const))} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} strokeDasharray="6 6" />
          <path d={smoothPath(GA_DATA.best.map((v, k) => [gxp(k), gyp(v)] as const))} fill="none" stroke={C.peach} strokeWidth={3.5} />
        </g>
        <circle cx={gxp(genNow - 1)} cy={gyp(GA_DATA.best[genNow - 1])} r={7} fill={C.peach} opacity={e(20)} />
      </svg>
      <div style={{ display: "flex", gap: 22, marginTop: 14 }}><span style={{ ...T, fontSize: 18, color: C.peach }}>— best</span><span style={{ ...T, fontSize: 18, color: C.text2 }}>- - average</span></div>
    </Glass>
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 11 · Markov regimes: Bull / Sideways / Bear with transition probabilities
const MK_N = [{ n: "Bull", x: 620, y: 452, c: POS }, { n: "Sideways", x: 350, y: 722, c: WHITE }, { n: "Bear", x: 890, y: 722, c: NEG }];
const MK_P = [[0.86, 0.1, 0.04], [0.12, 0.8, 0.08], [0.05, 0.15, 0.8]];
const MK_R = 74;
const MK_PI = (() => { let p = [1 / 3, 1 / 3, 1 / 3]; for (let k = 0; k < 400; k++) p = [0, 1, 2].map((j) => p.reduce((s, v, i) => s + v * MK_P[i][j], 0)); return p; })();
const MK_G = { x: MK_N.reduce((s, n) => s + n.x, 0) / 3, y: MK_N.reduce((s, n) => s + n.y, 0) / 3 };
const mkArrow = (a: number, b: number) => {
  const A = MK_N[a], B = MK_N[b], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, nx = -uy, ny = ux, off = 18;
  const sx = A.x + ux * (MK_R + 8) + nx * off, sy = A.y + uy * (MK_R + 8) + ny * off, ex = B.x - ux * (MK_R + 14) + nx * off, ey = B.y - uy * (MK_R + 14) + ny * off;
  const qx = (sx + ex) / 2 + nx * 34, qy = (sy + ey) / 2 + ny * 34;
  return { d: `M${sx.toFixed(1)},${sy.toFixed(1)} Q${qx.toFixed(1)},${qy.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`, lx: (sx + ex) / 2 + nx * 50, ly: (sy + ey) / 2 + ny * 50 };
};
const mkLoop = (a: number) => {
  const N = MK_N[a]; let ox = N.x - MK_G.x, oy = N.y - MK_G.y; const l = Math.hypot(ox, oy); ox /= l; oy /= l;
  const rot = (t: number) => [ox * Math.cos(t) - oy * Math.sin(t), ox * Math.sin(t) + oy * Math.cos(t)] as const;
  const [ax, ay] = rot(0.45), [bx, by] = rot(-0.45), [c1x, c1y] = rot(0.7), [c2x, c2y] = rot(-0.7), RR = MK_R + 70;
  return { d: `M${N.x + ax * (MK_R + 4)},${N.y + ay * (MK_R + 4)} C${N.x + c1x * RR},${N.y + c1y * RR} ${N.x + c2x * RR},${N.y + c2y * RR} ${N.x + bx * (MK_R + 12)},${N.y + by * (MK_R + 12)}`, lx: N.x + ox * (MK_R + 72), ly: N.y + oy * (MK_R + 72) };
};
const MK_ARROWS = [[0, 1], [1, 0], [0, 2], [2, 0], [1, 2], [2, 1]].map(([a, b]) => ({ a, b, ...mkArrow(a, b) }));
const MK_LOOPS = [0, 1, 2].map((a) => ({ a, ...mkLoop(a) }));
const MK_SEQ = [0, 1, 2, 1, 0], MK_TT = [50, 72, 94, 116];
export const MarkovRegimes: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const ring = (node: number) => MK_SEQ.reduce((s, st, k) => { if (st !== node) return s; const a = k === 0 ? 28 : MK_TT[k - 1] - 2, b = k === MK_SEQ.length - 1 ? 9999 : MK_TT[k] - 10; return s + lin(a, a + 8) * (b > 2000 ? 1 : 1 - lin(b, b + 6)); }, 0);
  const now = MK_SEQ[MK_TT.filter((t) => f >= t).length];
  const hl = (a: number, b: number) => MK_TT.reduce((s, t, k) => (MK_SEQ[k] === a && MK_SEQ[k + 1] === b ? Math.max(s, lin(t - 10, t) * (1 - lin(t + 6, t + 14))) : s), 0);
  const hlP = (a: number, b: number) => MK_TT.reduce((s, t, k) => (MK_SEQ[k] === a && MK_SEQ[k + 1] === b && f < t + 14 && f >= t - 10 ? lin(t - 10, t, EASE_INOUT) : s), 0);
  return (<Wrap bg={bg} prog={0.7}>
    <Header title="Markets switch moods" sub="A three-state Markov chain fitted to weekly Bitcoin returns · arrows show next week's odds" pills={["3 regimes", "Weekly"]} />
    <svg width={1920} height={1080} style={FULL}>
      <defs>
        <marker id="MarkovRegimesHead" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="rgba(255,255,255,0.7)" /></marker>
        <marker id="MarkovRegimesHeadHi" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={C.peach} /></marker>
      </defs>
      {MK_ARROWS.map((ar, k) => { const p = lin(14 + k * 4, 34 + k * 4, EASE_INOUT), h = hl(ar.a, ar.b), hp = hlP(ar.a, ar.b); return (<g key={k}>
        <path d={ar.d} fill="none" stroke="#fff" strokeOpacity={0.42} strokeWidth={2} markerEnd={p > 0.97 ? "url(#MarkovRegimesHead)" : undefined} {...draw(p)} />
        {h > 0.001 && <path d={ar.d} fill="none" stroke={C.peach} strokeOpacity={h > 0 ? 1 : 0} strokeWidth={4.5} markerEnd={hp > 0.97 ? "url(#MarkovRegimesHeadHi)" : undefined} opacity={hp > 0.97 ? h : 1} {...draw(hp)} />}
        <text x={ar.lx} y={ar.ly + 7} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={21} opacity={lin(30 + k * 4, 40 + k * 4)} style={tabular}>{MK_P[ar.a][ar.b].toFixed(2)}</text>
      </g>); })}
      {MK_LOOPS.map((lp, k) => { const p = lin(36 + k * 4, 52 + k * 4, EASE_INOUT); return (<g key={`l${k}`}>
        <path d={lp.d} fill="none" stroke="#fff" strokeOpacity={0.42} strokeWidth={2} markerEnd={p > 0.97 ? "url(#MarkovRegimesHead)" : undefined} {...draw(p)} />
        <text x={lp.lx} y={lp.ly + 7} textAnchor="middle" fill="#fff" fontFamily={display} fontWeight={300} fontSize={21} opacity={lin(46 + k * 4, 56 + k * 4)} style={tabular}>{MK_P[lp.a][lp.a].toFixed(2)}</text>
      </g>); })}
    </svg>
    {MK_N.map((n, k) => { const o = e(4 + k * 4), rg = Math.min(1, ring(k)); return (<React.Fragment key={n.n}>
      <div style={{ position: "absolute", left: n.x - MK_R - 12, top: n.y - MK_R - 12, width: (MK_R + 12) * 2, height: (MK_R + 12) * 2, borderRadius: MK_R + 12, border: `3px solid ${rgba(n.c === WHITE ? C.peach : n.c, rg)}`, boxShadow: `0 0 0 ${10 * rg}px ${rgba(n.c === WHITE ? C.peach : n.c, 0.14 * rg)}`, transform: `scale(${0.9 + 0.1 * rg})` }} />
      <Glass r={MK_R} style={{ position: "absolute", left: n.x - MK_R, top: n.y - MK_R, width: MK_R * 2, height: MK_R * 2, ...DARKGLASS, ...(rg > 0.01 ? { background: `linear-gradient(180deg, ${rgba(n.c, 0.1 + 0.2 * rg)}, rgba(4,9,13,0.4))` } : {}), opacity: o, transform: `scale(${0.85 + 0.15 * o})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ ...T, fontSize: n.n.length > 5 ? 24 : 28, color: n.c === WHITE ? C.text : n.c }}>{n.n}</div>
        <div style={{ ...T, fontSize: 17, color: C.text2, marginTop: 2, ...tabular }}>{Math.round(MK_PI[k] * 100)}% of weeks</div>
      </Glass>
    </React.Fragment>); })}
    <Glass style={{ position: "absolute", left: 1220, top: 350, width: 540, padding: "22px 34px", ...DARKGLASS, opacity: e(40) }}>
      <div style={{ display: "flex", ...T, fontSize: 18, color: C.text2, paddingBottom: 8 }}><span style={{ flex: 1 }}>Regime</span><span style={{ width: 120, textAlign: "right" }}>Avg stay</span><span style={{ width: 150, textAlign: "right" }}>Time spent</span></div>
      {MK_N.map((n, k) => { const p = lin(48 + k * 6, 80 + k * 6, EASE_INOUT); return (<div key={n.n} style={{ padding: "14px 0", borderTop: "1px solid rgba(255,255,255,0.12)", opacity: e(46 + k * 6) }}>
        <div style={{ display: "flex", alignItems: "baseline" }}>
          <span style={{ flex: 1, display: "flex", alignItems: "center", gap: 12, ...T, fontSize: 24 }}><span style={{ width: 14, height: 14, borderRadius: 7, background: n.c === WHITE ? "rgba(255,255,255,0.8)" : n.c }} />{n.n}</span>
          <span style={{ width: 120, textAlign: "right", ...T, fontSize: 22, color: C.text2, ...tabular }}>{(1 / (1 - MK_P[k][k])).toFixed(1)} wk</span>
          <span style={{ width: 150, textAlign: "right", ...T, fontWeight: 300, fontSize: 38, letterSpacing: "-0.03em", ...tabular }}>{Math.round(MK_PI[k] * 100 * p)}%</span>
        </div>
        <div style={{ height: 6, borderRadius: 3, background: "rgba(255,255,255,0.1)", marginTop: 8 }}><div style={{ width: `${MK_PI[k] * 100 * p}%`, height: "100%", borderRadius: 3, background: n.c === WHITE ? "rgba(255,255,255,0.8)" : n.c }} /></div>
      </div>); })}
    </Glass>
    <div style={{ position: "absolute", left: 1220, top: 730, display: "flex", gap: 14, alignItems: "center", opacity: e(30) }}>
      <span style={{ ...T, fontSize: 22, color: C.text2 }}>This week</span>
      <Pill size={22} style={{ background: MK_N[now].c === WHITE ? "#fff" : MK_N[now].c }}>{MK_N[now].n}</Pill>
    </div>
  </Wrap>);
};

// ─────────────────────────────────────────────────────────────────────────────
// 12 · Backtest pipeline: six glass nodes, each with a tiny inline visual
const BF_CS: Cd[] = (() => { const r = rng(1357); let px = 100; return Array.from({ length: 16 }, () => { const o = px, c = o * (1 + (r() - 0.42) * 0.05); px = c; return { o, c, hi: Math.max(o, c) * (1 + r() * 0.012), lo: Math.min(o, c) * (1 - r() * 0.012), v: 0.5 }; }); })();
const BF_PRICE = smooth(sampleCurve(60, 97531, 0.46), 2);
const BF_EQ = smooth(sampleCurve(60, 7578483, 0.43), 2);
const BF_STAGES = [["Data", "78,840 hourly bars"], ["Signals", "581 entries"], ["Orders", "1,162 fills"], ["Costs", "Fees + slippage"], ["Equity", "+109% net"], ["Report", "Out-of-sample"]] as const;
export const BacktestFlow: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const NW = 228, G = 44, L = 170, TOP = 400, NH = 300, VW = 180, VH = 110;
  const at = (i: number) => 8 + i * 16;
  const vis = (i: number) => lin(at(i) + 8, at(i) + 34, EASE_INOUT);
  const mini = (a: number[], w: number, h: number) => { const lo = Math.min(...a), hi = Math.max(...a); return a.map((v, i) => [(i / (a.length - 1)) * w, h - ((v - lo) / Math.max(1e-9, hi - lo)) * h] as const); };
  const cmn = Math.min(...BF_CS.map((c) => c.lo)), cmx = Math.max(...BF_CS.map((c) => c.hi)), cy = (v: number) => VH - 6 - ((v - cmn) / (cmx - cmn)) * (VH - 12);
  const pr = mini(BF_PRICE, VW, VH - 30), eq = mini(BF_EQ, VW, VH - 10);
  const sigIdx = [6, 17, 25, 38, 47, 55];
  const visual = (i: number, p: number) => {
    if (i === 0) return <g>{BF_CS.map((c, k) => <Candle key={k} c={c} i={k} cw={VW / BF_CS.length} y={cy} p={Math.max(0, Math.min(1, p * BF_CS.length - k))} pad={2} />)}</g>;
    if (i === 1) return <g><path d={smoothPath(pr.map(([x, y]) => [x, y + 15] as const))} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} {...draw(p)} />{sigIdx.map((k, j) => { const [x, y] = pr[k]; const up = j % 2 === 0; const o = p > k / 59 ? 1 : 0; return <path key={k} opacity={o} d={up ? `M${x - 7},${y + 15 + 20} l14,0 l-7,-11 z` : `M${x - 7},${y + 15 - 20} l14,0 l-7,11 z`} fill={up ? POS : NEG} />; })}</g>;
    if (i === 2) return <g>{[0.9, 0.55, 0.75, 0.4, 0.95].map((w, k) => { const g = Math.max(0, Math.min(1, p * 5 - k)); return <rect key={k} x={0} y={4 + k * 21} width={VW * w * g} height={15} rx={5} fill={k % 2 ? NEG : POS} fillOpacity={0.85} />; })}</g>;
    if (i === 3) return <g><text x={0} y={52} fill="#fff" fontFamily={display} fontWeight={300} fontSize={52} letterSpacing="-0.04em" opacity={p} style={tabular}>{(0.14 * p).toFixed(2)}%</text><text x={0} y={78} fill={C.text2} fontFamily={display} fontSize={16} opacity={p}>per trade, both sides</text><rect x={0} y={90} width={VW} height={7} rx={3.5} fill="#fff" fillOpacity={0.25} /><rect x={0} y={90} width={VW * (1 - 0.18 * p)} height={7} rx={3.5} fill={C.peach} /></g>;
    if (i === 4) return <g><path d={smoothPath(eq.map(([x, y]) => [x, y + 6] as const))} fill="none" stroke={C.peach} strokeWidth={3} {...draw(p)} /></g>;
    return <g>{[["Sharpe", "1.42", C.text], ["Max drawdown", "−10.7%", NEG], ["Win rate", "41%", C.text]].map(([k, v, c], j) => <g key={k} opacity={Math.max(0, Math.min(1, p * 3 - j))}><text x={0} y={24 + j * 36} fill={C.text2} fontFamily={display} fontSize={17}>{k}</text><text x={VW} y={24 + j * 36} textAnchor="end" fill={c} fontFamily={display} fontWeight={300} fontSize={26} letterSpacing="-0.02em" style={tabular}>{v}</text></g>)}</g>;
  };
  return (<Wrap bg={bg} prog={0.76}>
    <Header title="Anatomy of a backtest" sub="Six stages from raw prices to a report you can trust" pills={["BTCUSD 1h", "2017 – 2026"]} />
    <svg width={1920} height={1080} style={FULL}>
      <defs><marker id="BacktestFlowHead" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={C.peach} /></marker></defs>
      {BF_STAGES.slice(0, -1).map((_, i) => { const x1 = L + i * (NW + G) + NW + 4, x2 = x1 + G - 14, p = lin(at(i) + 10, at(i) + 18, EASE_INOUT); return <line key={i} x1={x1} x2={lerp(x1, x2, p)} y1={TOP + NH / 2} y2={TOP + NH / 2} stroke={C.peach} strokeWidth={3} markerEnd={p > 0.95 ? "url(#BacktestFlowHead)" : undefined} opacity={p > 0 ? 1 : 0} />; })}
    </svg>
    {BF_STAGES.map(([name, sub], i) => { const o = e(at(i)), last = i === BF_STAGES.length - 1; return (
      <Glass key={name} r={26} style={{ position: "absolute", left: L + i * (NW + G), top: TOP, width: NW, height: NH, padding: "22px 24px", ...(last ? { background: "linear-gradient(180deg, rgba(242,211,190,0.22), rgba(4,9,13,0.3))", border: "1px solid rgba(242,211,190,0.55)" } : DARKGLASS), opacity: o, transform: `translateY(${(1 - o) * 30}px)` }}>
        <Pill size={15}>Step {i + 1}</Pill>
        <div style={{ ...T, fontSize: 30, marginTop: 14, letterSpacing: "-0.015em" }}>{name}</div>
        <svg width={VW} height={VH} style={{ overflow: "visible", marginTop: 14 }}>{visual(i, vis(i))}</svg>
        <div style={{ ...T, fontSize: 18, color: C.text2, position: "absolute", left: 24, bottom: 20, opacity: lin(at(i) + 20, at(i) + 30) }}>{sub}</div>
      </Glass>); })}
    <div style={{ position: "absolute", left: L, top: 740, display: "flex", gap: 16, alignItems: "center", opacity: e(110), transform: `translateY(${(1 - e(110)) * 12}px)` }}>
      <Pill size={22}>One run · nine years · 3.2 seconds</Pill>
      <span style={{ ...T, fontSize: 22, color: C.text2 }}>Every arrow is a place where a backtest can lie.</span>
    </div>
  </Wrap>);
};
