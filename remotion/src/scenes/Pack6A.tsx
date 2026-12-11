// Pack 6A · probability, statistics & "people" unit charts. Explanatory diagrams; content stays between y≈320 and y≈820.
import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Bg, BgMode } from "../style/Bg";
import { C, display, tabular, EASE, EASE_INOUT, POS, NEG } from "../style/tokens";
import { Pill, Glass, Header, Progress } from "../style/ui";
import { enter, exit, clamp, smoothPath, fmt } from "./common";
import { DARKGLASS, Stat, rng } from "./Pack4";

type P = { bg?: BgMode };
const useBase = () => { const f = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig(); return { f, fps, d: durationInFrames, e: (x: number) => enter(f, fps, x), lin: (a: number, b: number, ez = EASE) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ez }) }; };
const Wrap: React.FC<{ bg: BgMode; children: React.ReactNode; prog?: number }> = ({ bg, children, prog = 0.5 }) => { const { f, d } = useBase(); return <Bg mode={bg}><div style={{ position: "absolute", inset: 0, opacity: exit(f, d) }}>{children}</div><Progress from={prog} to={prog + 0.02} /></Bg>; };
const T: React.CSSProperties = { fontFamily: display, color: C.text };
const sgn = (v: number, d = 1) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}`;
const NUM: React.CSSProperties = { ...T, fontWeight: 300, letterSpacing: "-0.035em", ...tabular };
const up = (o: number, px = 14): React.CSSProperties => ({ opacity: o, transform: `translateY(${(1 - o) * px}px)` });
// rgb mix for colour morphs (white -> target)
const mix = (a: [number, number, number], b: [number, number, number], t: number, al: number) => `rgba(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)},${al})`;
const WHITE: [number, number, number] = [255, 255, 255], POSR: [number, number, number] = [166, 235, 197], NEGR: [number, number, number] = [255, 155, 143], PEACHR: [number, number, number] = [242, 211, 190];
const Person: React.FC<{ fill: string }> = ({ fill }) => (<g fill={fill}><circle cx={20} cy={10} r={7.5} /><rect x={7} y={20} width={26} height={18} rx={9} /></g>);

// 1 · 100 people grid · 1 survivor
export const UnitGrid100: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const S = 46, L = 160, TOP = 330, WIN = 64, wr = Math.floor(WIN / 10), wc = WIN % 10;
  const dim = lin(60, 88, EASE_INOUT), hi = e(76);
  const BK = [["Lost money before fees", 52, "rgba(255,255,255,0.55)"], ["Profitable, then killed by fees", 47, "rgba(255,255,255,0.3)"], ["Survived real fees", 1, C.peach]] as const;
  const sx = L + wc * S + 20, sy = TOP + wr * S + 20;
  return (<Wrap bg={bg} prog={0.3}>
    <Header title="A hundred strategies go in" sub="Each figure is one backtested strategy · two years live · after fees and slippage" pills={["100 tested", "Real fees"]} />
    <svg width={1000} height={10 * S} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {Array.from({ length: 100 }, (_, i) => {
        const r = Math.floor(i / 10), c = i % 10, p = lin(4 + (r + c) * 1.7, 16 + (r + c) * 1.7), win = i === WIN;
        const s = 0.6 + 0.4 * p + (win ? 0.18 * hi : 0);
        return (<g key={i} opacity={p} transform={`translate(${L + c * S + 20},${TOP + r * S + 20}) scale(${s}) translate(-20,-20)`}>
          <Person fill={win ? mix(WHITE, PEACHR, hi, 0.95) : `rgba(255,255,255,${0.9 - 0.66 * dim})`} />
        </g>);
      })}
      <circle cx={sx} cy={sy} r={30 + 4 * hi} fill="none" stroke={C.peach} strokeWidth={2} opacity={hi} />
      <line x1={sx + 36} x2={sx + 36 + (L + 10 * S + 10 - sx - 36) * lin(80, 100)} y1={sy} y2={sy} stroke={C.peach} strokeWidth={2} strokeDasharray="4 6" opacity={hi} />
    </svg>
    <div style={{ position: "absolute", left: L + 10 * S + 20, top: sy - 20, ...up(e(92), 10) }}><Pill size={20}>1 in 100 survived real fees</Pill></div>
    <Glass style={{ position: "absolute", left: 1000, top: 340, width: 460, padding: "26px 30px", ...DARKGLASS, ...up(e(30), 30) }}>
      <div style={{ ...T, fontSize: 24, color: C.text2 }}>Where the 100 ended up</div>
      {BK.map(([k, n, col], i) => { const p = lin(64 + i * 8, 104 + i * 8, EASE_INOUT); return (<div key={k} style={{ marginTop: 26, opacity: e(40 + i * 6) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><span style={{ ...T, fontSize: 21 }}>{k}</span><span style={{ ...NUM, fontSize: 40, color: i === 2 ? C.peach : C.text }}>{Math.round(n * p)}</span></div>
        <div style={{ height: 10, borderRadius: 5, background: "rgba(255,255,255,0.08)", marginTop: 8 }}><div style={{ width: `${Math.max(i === 2 ? 2 * p : 0, n * p)}%`, height: "100%", borderRadius: 5, background: col }} /></div>
      </div>); })}
    </Glass>
    <div style={{ position: "absolute", left: 1540, top: 350, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="Strategies tested" v="100" o={e(50)} />
      <Stat k="Still profitable" v="1" o={e(58)} color={C.peach} />
      <Stat k="Median net return" v="−18.4%" o={e(66)} color={NEG} />
    </div>
  </Wrap>);
};

// 2 · 1,000 dots, three outcomes
const G1000 = [["Lost money", 612, NEGR, 0.9], ["Broke even", 241, WHITE, 0.24], ["Profitable", 147, POSR, 0.95]] as const;
export const UnitGrid1000: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const S = 19, L = 160, TOP = 345, ROWS = 25;
  const grp = (k: number) => (k < 612 ? 0 : k < 853 ? 1 : 2);
  return (<Wrap bg={bg} prog={0.33}>
    <Header title="A thousand traders, one year" sub="Each dot is one retail account · net of fees · sample cohort" pills={["1,000 accounts", "12 months"]} />
    <svg width={40 * S} height={ROWS * S} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      {Array.from({ length: 1000 }, (_, k) => {
        const col = Math.floor(k / ROWS), row = k % ROWS, g = G1000[grp(k)];
        const p = lin(2 + col * 1.35 + row * 0.22, 9 + col * 1.35 + row * 0.22);
        const c = lin(62 + col * 1.1, 76 + col * 1.1);
        return <circle key={k} cx={col * S + S / 2} cy={row * S + S / 2} r={7.2 * (0.4 + 0.6 * p)} opacity={p} fill={mix(WHITE, g[2] as [number, number, number], c, 0.6 + (g[3] - 0.6) * c)} />;
      })}
    </svg>
    <Glass style={{ position: "absolute", left: 1020, top: 345, width: 470, padding: "14px 32px", ...DARKGLASS, ...up(e(40), 30) }}>
      {G1000.map(([k, n, rgb, a], i) => { const p = lin(64 + i * 10, 110 + i * 6, EASE_INOUT); return (<div key={k} style={{ display: "flex", alignItems: "center", gap: 18, padding: "22px 0", borderTop: i ? "1px solid rgba(255,255,255,0.12)" : "none", opacity: e(46 + i * 6) }}>
        <div style={{ width: 18, height: 18, borderRadius: 9, background: `rgba(${rgb.join(",")},${Math.max(a, 0.5)})` }} />
        <span style={{ ...T, fontSize: 25, flex: 1 }}>{k}</span>
        <span style={{ ...NUM, fontSize: 48 }}>{fmt(Math.round(n * p))}</span>
        <span style={{ ...T, fontSize: 20, color: C.text2, width: 64, textAlign: "right", ...tabular }}>{((n / 10) * p).toFixed(1)}%</span>
      </div>); })}
    </Glass>
    <div style={{ position: "absolute", left: 1570, top: 355, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="Accounts" v="1,000" o={e(56)} />
      <Stat k="Median result" v="−23%" o={e(64)} color={NEG} />
      <Stat k="Beat holding BTC" v="38" o={e(72)} color={POS} />
    </div>
    <div style={{ position: "absolute", left: 1020, top: 690, ...up(e(100), 10) }}><Pill size={20}>Only 1 in 7 made money after fees</Pill></div>
  </Wrap>);
};

// 3 · Coin flips · law of large numbers
const FLIPS = (() => {
  const a = [1, 1, 0, 1, 1, 1, 0, 1, 0, 1]; const r = rng(5150);
  for (let i = 10; i < 1000; i++) a.push(r() < 0.5 ? 1 : 0);
  let h = a.reduce((s, v) => s + v, 0); const r2 = rng(77);
  while (h !== 504) { const i = 10 + Math.floor(r2() * 990); if (h > 504 && a[i] === 1) { a[i] = 0; h--; } else if (h < 504 && a[i] === 0) { a[i] = 1; h++; } }
  const run: number[] = []; let c = 0; a.forEach((v, i) => { c += v; run.push((c / (i + 1)) * 100); });
  return { a, run };
})();
export const CoinFlips: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 160, TOP = 430, W = 1180, H = 330, CH = 40;
  const x = (n: number) => (Math.log10(n) / 3) * W, y = (pct: number) => H - (pct / 100) * H;
  const ns = Array.from(new Set(Array.from({ length: 220 }, (_, k) => Math.max(1, Math.round(Math.pow(10, (k / 219) * 3)))))).filter((n) => n <= 1000);
  const pts = ns.map((n) => [x(n), y(FLIPS.run[n - 1])] as const);
  const dp = lin(16, 112, EASE_INOUT), headN = Math.max(1, Math.min(1000, Math.round(Math.pow(10, 3 * dp)))), hp = FLIPS.run[headN - 1];
  return (<Wrap bg={bg} prog={0.36}>
    <Header title="Luck fades with the sample" sub="Share of heads after each fair coin flip · log scale" pills={["10 flips: 70% · 1,000 flips: 50.4%"]} />
    <div style={{ position: "absolute", left: L, top: 326, display: "flex", gap: 8 }}>
      {FLIPS.a.slice(0, 30).map((v, i) => { const p = e(2 + i * 2.2); return <div key={i} style={{ width: 32, height: 32, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", background: v ? "rgba(166,235,197,0.22)" : "rgba(255,255,255,0.08)", border: `1.5px solid ${v ? POS : "rgba(255,255,255,0.4)"}`, ...T, fontSize: 15, fontWeight: 500, opacity: p, transform: `scale(${0.6 + 0.4 * p})` }}>{v ? "H" : "T"}</div>; })}
      <div style={{ ...T, fontSize: 22, color: C.text2, alignSelf: "center", marginLeft: 8, opacity: e(70) }}>… 970 more</div>
    </div>
    <svg width={W + 120} height={H + 40} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <defs><clipPath id="CoinFlipsClip"><rect width={W * dp + 2} height={H + 40} y={-20} /></clipPath></defs>
      {[0, 25, 75, 100].map((g) => <g key={g} opacity={e(4)}><line x1={0} x2={W} y1={y(g)} y2={y(g)} stroke="rgba(255,255,255,0.08)" /><text x={W + 18} y={y(g) + 7} fill={C.text2} fontFamily={display} fontSize={18}>{g}%</text></g>)}
      <line x1={0} x2={W * lin(4, 30)} y1={y(50)} y2={y(50)} stroke={C.peach} strokeWidth={2} strokeDasharray="8 8" />
      <text x={W + 18} y={y(50) + 7} fill={C.peach} fontFamily={display} fontSize={18} opacity={e(20)}>50%</text>
      {[1, 10, 100, 1000].map((n) => <text key={n} x={x(n)} y={H + 34} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={18} opacity={e(6)}>{fmt(n)}</text>)}
      <path clipPath="url(#CoinFlipsClip)" d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
      <circle cx={x(headN)} cy={y(hp)} r={8} fill="#fff" opacity={e(16)} />
      <circle cx={x(10)} cy={y(70)} r={7} fill={C.peach} opacity={e(48)} />
    </svg>
    <div style={{ position: "absolute", left: L + x(10) - 20, top: TOP + y(70) - 62, ...up(e(50), 10) }}><Pill size={18}>10 flips · 70% heads</Pill></div>
    <div style={{ position: "absolute", left: L + x(headN) - 60, top: TOP + y(hp) + 20, opacity: e(16) }}><Pill size={18}>{fmt(headN)} · {hp.toFixed(1)}%</Pill></div>
    <div style={{ position: "absolute", left: 1520, top: 430, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="After 10 flips" v="70%" o={e(54)} color={C.peach} />
      <Stat k="After 1,000 flips" v={`${(50.4 * lin(80, 118)).toFixed(1)}%`} o={e(80)} />
      <Stat k="True odds" v="50%" o={e(96)} color={C.text2} />
    </div>
  </Wrap>);
};

// 4 · Lucky monkeys · survivorship bias
const MONK = (() => {
  const r = rng(31337); const walks = Array.from({ length: 60 }, () => { let v = 100; return Array.from({ length: 100 }, (_, i) => (i ? (v *= 1 + (r() - 0.5) * 0.06) : v)); });
  const order = walks.map((w, i) => [w[99], i] as const).sort((a, b) => b[0] - a[0]).map((p) => p[1]);
  return { walks, top: order.slice(0, 4) };
})();
export const LuckyMonkeys: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 160, TOP = 345, W = 1180, H = 440;
  const all = MONK.walks.flat(), mn = Math.min(...all), mx = Math.max(...all);
  const x = (i: number) => (i / 99) * W, y = (v: number) => H - ((v - mn) / (mx - mn)) * H;
  const dp = lin(4, 66, EASE_INOUT), fade = lin(76, 104, EASE_INOUT);
  const best = MONK.walks[MONK.top[0]], bestRet = (best[99] / 100 - 1) * 100;
  const path = (w: number[]) => smoothPath(w.map((v, i) => [x(i), y(v)] as const));
  return (<Wrap bg={bg} prog={0.4}>
    <Header title="Sixty traders flip coins" sub="Random daily returns · zero edge · 100 trading days" pills={["No strategy", "Same odds for all"]} />
    <svg width={W + 120} height={H} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <defs><clipPath id="LuckyMonkeysClip"><rect width={W * dp + 4} height={H + 60} y={-30} /></clipPath></defs>
      <line x1={0} x2={W} y1={y(100)} y2={y(100)} stroke="#fff" strokeOpacity={0.3} strokeDasharray="6 8" opacity={e(4)} />
      <text x={W + 18} y={y(100) + 7} fill={C.text2} fontFamily={display} fontSize={18} opacity={e(4)}>Start</text>
      <g clipPath="url(#LuckyMonkeysClip)">
        {MONK.walks.map((w, i) => MONK.top.includes(i) ? null : <path key={i} d={path(w)} fill="none" stroke="#fff" strokeWidth={1.5} strokeOpacity={0.42 - 0.36 * fade} />)}
        {MONK.top.map((i) => <path key={`t${i}`} d={path(MONK.walks[i])} fill="none" stroke={mix(WHITE, PEACHR, fade, 1)} strokeWidth={1.5 + 2 * fade} strokeOpacity={0.42 + 0.58 * fade} strokeLinecap="round" />)}
      </g>
      {MONK.top.map((i, k) => <circle key={`d${i}`} cx={x(99)} cy={y(MONK.walks[i][99])} r={6} fill={C.peach} opacity={e(96 + k * 3)} />)}
    </svg>
    <div style={{ position: "absolute", left: L + 40, top: TOP + 10, ...up(e(100), 10) }}><Pill size={20}>Pure luck, no strategy</Pill></div>
    <div style={{ position: "absolute", left: L + W + 24, top: TOP + y(best[99]) - 18, ...up(e(104), 10) }}><Pill size={18}>{sgn(bestRet, 0)}%</Pill></div>
    <div style={{ position: "absolute", left: 1540, top: 355, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="Coin-flip traders" v="60" o={e(40)} />
      <Stat k="Look like geniuses" v="4" o={e(90)} color={C.peach} />
      <Stat k="Best record" v={`${sgn(bestRet * lin(96, 124), 0)}%`} o={e(96)} color={POS} />
    </div>
  </Wrap>);
};

// 5 · Galton board · randomness builds a bell curve
const GB = (() => {
  const r = rng(90210), N = 100, ROWS = 10;
  const dec = Array.from({ length: N }, () => Array.from({ length: ROWS }, () => (r() < 0.5 ? 0 : 1)));
  const bin = dec.map((d) => d.reduce((a: number, b) => a + b, 0));
  const cnt = Array(ROWS + 1).fill(0); const slot = bin.map((b) => cnt[b]++);
  return { N, ROWS, dec, bin, slot, cnt: cnt as number[] };
})();
export const GaltonBoard: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const cx = 600, TOP = 360, dx = 44, dy = 28, BASE = 800, BW = 38;
  const pitch = Math.min(7, 150 / Math.max(...GB.cnt));
  const start = (k: number) => 4 + k * 0.95, TRAVEL = 26;
  const wps = (k: number) => {
    const d = GB.dec[k]; const out: [number, number][] = [[cx, TOP - 46]]; let rr = 0;
    for (let r = 0; r < GB.ROWS; r++) { out.push([cx + (rr - r / 2) * dx, TOP + r * dy - 9]); rr += d[r]; }
    out.push([cx + (GB.bin[k] - 5) * dx, BASE - (GB.slot[k] + 0.5) * pitch]);
    return out;
  };
  const at = (w: [number, number][], s: number): [number, number] => { const i = Math.max(0, Math.min(w.length - 2, Math.floor(s))), t = Math.max(0, Math.min(1, s - i)); return [w[i][0] + (w[i + 1][0] - w[i][0]) * t, w[i][1] + (w[i + 1][1] - w[i][1]) * t]; };
  const landed = GB.bin.filter((_, k) => f >= start(k) + TRAVEL).length;
  const mid = GB.bin.filter((b) => b >= 4 && b <= 6).length, edge = GB.bin.filter((b) => b <= 1 || b >= 9).length;
  const bell = Array.from({ length: 11 }, (_, k) => { const c = [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1][k]; return [cx + (k - 5) * dx, BASE - (GB.N * c / 1024) * pitch] as const; });
  const bp = lin(112, 134, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.45}>
    <Header title="Randomness has a shape" sub="100 balls · 10 rows of pegs · every bounce is a 50 / 50 coin flip" pills={["Galton board", "Binomial → bell curve"]} />
    <svg width={1200} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs><clipPath id="GaltonBoardBell"><rect x={cx - 5.5 * dx} width={11 * dx * bp} y={300} height={600} /></clipPath></defs>
      {Array.from({ length: GB.ROWS }, (_, r) => Array.from({ length: r + 1 }, (_, j) => <circle key={`${r}-${j}`} cx={cx + (j - r / 2) * dx} cy={TOP + r * dy} r={4.5} fill="#fff" opacity={0.55 * e(1 + r * 1.5)} />))}
      {Array.from({ length: 12 }, (_, k) => <line key={`w${k}`} x1={cx + (k - 5.5) * dx} x2={cx + (k - 5.5) * dx} y1={BASE - 150 * lin(4, 24)} y2={BASE} stroke="#fff" strokeOpacity={0.16} />)}
      <line x1={cx - 5.5 * dx} x2={cx + 5.5 * dx} y1={BASE} y2={BASE} stroke="#fff" strokeOpacity={0.35 * e(4)} />
      {GB.bin.map((b, k) => {
        const t0 = start(k); if (f < t0) return null;
        const t = Math.min(1, (f - t0) / TRAVEL), w = wps(k), s = Math.pow(t, 1.25) * (w.length - 1);
        if (t >= 1) { const fresh = 1 - Math.min(1, (f - t0 - TRAVEL) / 10); return <rect key={k} x={cx + (b - 5) * dx - BW / 2} y={BASE - (GB.slot[k] + 1) * pitch + 0.75} width={BW} height={pitch - 1.5} rx={Math.min(3, pitch / 2)} fill={mix(WHITE, PEACHR, fresh, 0.82)} />; }
        const trail = Array.from({ length: 8 }, (_, q) => at(w, Math.max(0, s - 1.4 + q * 0.2)));
        const [bx, by] = at(w, s);
        return (<g key={k}><polyline points={trail.map((p) => p.join(",")).join(" ")} fill="none" stroke={C.peach} strokeWidth={2.5} strokeOpacity={0.55} strokeLinecap="round" strokeLinejoin="round" /><circle cx={bx} cy={by} r={6} fill="#fff" /></g>);
      })}
      <path clipPath="url(#GaltonBoardBell)" d={smoothPath(bell)} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="8 8" />
    </svg>
    <div style={{ position: "absolute", left: 1220, top: 360, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="Balls landed" v={`${landed}`} o={e(10)} />
      <Stat k="In the middle three bins" v={`${Math.round(mid * lin(110, 130))}%`} o={e(104)} color={POS} />
      <Stat k="In the four outer bins" v={`${Math.round(edge * lin(114, 134))}%`} o={e(110)} color={NEG} />
    </div>
    <div style={{ position: "absolute", left: 1220, top: 720, ...up(e(124), 10) }}><Pill size={20}>Small random steps add up to a bell curve</Pill></div>
  </Wrap>);
};

// 6 · Sample size · confidence interval narrows
const SS = [[10, 60.0], [30, 56.7], [100, 55.0], [300, 54.3], [1000, 54.1]] as const;
export const SampleSize: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const AX = 400, AW = 900, TOP = 390, RP = 76, x = (v: number) => AX + (v / 100) * AW;
  return (<Wrap bg={bg} prog={0.5}>
    <Header title="How many trades prove an edge?" sub="Measured win rate with its 95% confidence range · as the sample grows" pills={["95% confidence", "Coin flip = 50%"]} />
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {[0, 25, 50, 75, 100].map((t) => <text key={t} x={x(t)} y={352} textAnchor="middle" fill={t === 50 ? C.peach : C.text2} fontFamily={display} fontSize={18} opacity={e(4)}>{t}%</text>)}
      <line x1={x(50)} x2={x(50)} y1={368} y2={368 + (TOP + 4 * RP + 30 - 368) * lin(4, 30)} stroke={C.peach} strokeWidth={2} strokeDasharray="6 8" />
      {SS.map(([n, p], i) => {
        const ci = 1.96 * Math.sqrt((p / 100) * (1 - p / 100) / n) * 100, cy = TOP + i * RP, g = lin(14 + i * 14, 44 + i * 14, EASE_INOUT), proven = p - ci > 50;
        return (<g key={n} opacity={e(6 + i * 6)}>
          <line x1={AX} x2={AX + AW} y1={cy} y2={cy} stroke="#fff" strokeOpacity={0.1} strokeWidth={2} />
          <rect x={x(p - ci * g)} y={cy - 14} width={Math.max(0, x(p + ci * g) - x(p - ci * g))} height={28} rx={14} fill={proven ? "rgba(166,235,197,0.55)" : "rgba(255,255,255,0.22)"} stroke={proven ? POS : "rgba(255,255,255,0.35)"} />
          <circle cx={x(p)} cy={cy} r={9} fill="#fff" />
          <text x={160} y={cy + 8} fill="#fff" fontFamily={display} fontSize={26}>{fmt(n)} trades</text>
          <text x={AX + AW + 40} y={cy + 9} fill={proven ? POS : "#fff"} fontFamily={display} fontSize={30} fontWeight={300} letterSpacing="-0.02em" style={tabular} opacity={lin(30 + i * 14, 44 + i * 14)}>{p.toFixed(1)}% ± {ci.toFixed(1)}</text>
        </g>);
      })}
    </svg>
    <div style={{ position: "absolute", left: 160, top: TOP + 4 * RP + 56, ...up(e(100), 10) }}><Pill size={20}>14 trades proves nothing · ± 26%</Pill></div>
    <div style={{ position: "absolute", left: x(54.1) + 60, top: TOP + 4 * RP - 72, ...up(e(96), 10) }}><Pill size={18}>Edge proven · range clears 50%</Pill></div>
    <div style={{ position: "absolute", left: 1580, top: 380, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="14 trades · margin" v="±26%" o={e(60)} color={NEG} />
      <Stat k="To prove 54% wins" v="≈ 600" o={e(70)} />
      <Stat k="Confidence" v="95%" o={e(80)} color={C.text2} />
    </div>
  </Wrap>);
};

// 7 · Expected value tree
export const EVTree: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const pw = 0.41, w = 3.2, pl = 0.59, l = 1.4, ev = pw * w - pl * l, after = (Math.pow(1 + ev / 100, 100) - 1) * 100;
  const RX = 270, RY = 575, NX = 800, WY = 435, LY = 715;
  const b1 = lin(10, 40, EASE_INOUT), b2 = lin(18, 48, EASE_INOUT);
  const branch = (ty: number) => `M${RX},${RY} C${(RX + NX) / 2},${RY} ${(RX + NX) / 2},${ty} ${NX},${ty}`;
  const lines = [["Win", `${pw} × +${w}%`, `+${(pw * w).toFixed(2)}%`, POS], ["Loss", `${pl} × −${l}%`, `−${(pl * l).toFixed(2)}%`, NEG]] as const;
  const evp = lin(90, 120);
  return (<Wrap bg={bg} prog={0.55}>
    <Header title="What one trade is worth" sub="Expected value = chance of each outcome × its size · 581 past trades" pills={["Win rate 41%", "Avg win +3.2% · avg loss −1.4%"]} />
    <svg width={1200} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={branch(WY)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - b1} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" />
      <path d={branch(LY)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - b2} fill="none" stroke={NEG} strokeWidth={4} strokeLinecap="round" />
      <circle cx={RX} cy={RY} r={22 * e(2)} fill={C.peach} />
      <circle cx={RX} cy={RY} r={34 * e(4)} fill="none" stroke={C.peach} strokeOpacity={0.4} strokeWidth={2} />
    </svg>
    <div style={{ position: "absolute", left: RX - 80, top: RY - 92, ...up(e(6), 10) }}><Pill size={20}>Take the trade</Pill></div>
    <div style={{ position: "absolute", left: (RX + NX) / 2 - 50, top: (RY + WY) / 2 - 58, ...up(e(34), 10) }}><Pill size={20}>p = 0.41</Pill></div>
    <div style={{ position: "absolute", left: (RX + NX) / 2 - 50, top: (RY + LY) / 2 + 24, ...up(e(42), 10) }}><Pill size={20}>p = 0.59</Pill></div>
    {([[WY, "Win", `+${w}%`, POS, 38], [LY, "Loss", `−${l}%`, NEG, 46]] as const).map(([ny, k, v, col, d]) => (
      <Glass key={k} style={{ position: "absolute", left: NX + 20, top: ny - 58, width: 270, height: 116, padding: "16px 26px", ...DARKGLASS, ...up(e(d), 20), boxSizing: "border-box" }}>
        <div style={{ ...T, fontSize: 22, color: C.text2 }}>{k}</div>
        <div style={{ ...NUM, fontSize: 54, color: col, lineHeight: 1.05 }}>{v}</div>
      </Glass>))}
    <Glass style={{ position: "absolute", left: 1210, top: 350, width: 560, padding: "26px 34px", ...DARKGLASS, ...up(e(54), 30) }}>
      <div style={{ ...T, fontSize: 24, color: C.text2 }}>Expected value, line by line</div>
      {lines.map(([k, f1, r, col], i) => (<div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "18px 0", borderBottom: "1px solid rgba(255,255,255,0.12)", ...up(e(62 + i * 12), 10) }}>
        <span style={{ ...T, fontSize: 26, ...tabular }}>{f1}</span><span style={{ ...NUM, fontSize: 40, color: col }}>{r}</span></div>))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 20, ...up(e(86), 10) }}>
        <span style={{ ...T, fontSize: 26 }}>EV per trade</span><span style={{ ...NUM, fontSize: 72, color: POS }}>+{(ev * evp).toFixed(2)}%</span></div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 12, ...up(e(100), 10) }}>
        <span style={{ ...T, fontSize: 22, color: C.text2 }}>Compounded over 100 trades</span><span style={{ ...NUM, fontSize: 36 }}>+{Math.round(after * lin(100, 126))}%</span></div>
    </Glass>
    <div style={{ position: "absolute", left: 1210, top: 776, ...up(e(112), 10) }}><Pill size={20}>Lose more often, still win overall</Pill></div>
  </Wrap>);
};

// 8 · Bayes base-rate area · most "signals" are false positives
export const BayesArea: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 160, TOP = 335, W = 640, H = 480, RW = W * 0.1, TPH = H * 0.8, FPH = H * 0.15;
  const v = lin(16, 36, EASE_INOUT), h1 = lin(42, 58, EASE_INOUT), h2 = lin(50, 66, EASE_INOUT), hl = lin(76, 98, EASE_INOUT), bar = lin(98, 124, EASE_INOUT);
  const cells = [
    { x: 0, y: 0, w: RW, h: TPH, c: mix(WHITE, POSR, hl, 0.3 + 0.6 * hl), o: e(22) },
    { x: 0, y: TPH, w: RW, h: H - TPH, c: "rgba(255,255,255,0.16)", o: e(46) },
    { x: RW, y: 0, w: W - RW, h: FPH, c: mix(WHITE, NEGR, hl, 0.16 + 0.72 * hl), o: e(54) },
    { x: RW, y: FPH, w: W - RW, h: H - FPH, c: "rgba(255,255,255,0.07)", o: e(4) },
  ];
  const ROWS = [["Real edge · passed", 80, POS], ["Real edge · missed", 20, "rgba(255,255,255,0.4)"], ["Noise · passed by luck", 135, NEG], ["Noise · rejected", 765, "rgba(255,255,255,0.18)"]] as const;
  return (<Wrap bg={bg} prog={0.6}>
    <Header title="Most winning backtests are noise" sub="1,000 strategy ideas · 10% have a real edge · the test passes 80% of real ones and 15% of noise" pills={["Base rate 10%", "False-positive rate 15%"]} />
    <svg width={W} height={H} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      {cells.map((c, i) => <rect key={i} x={c.x + 2} y={c.y + 2} width={Math.max(0, c.w - 4)} height={Math.max(0, c.h - 4)} rx={10} fill={c.c} opacity={c.o} />)}
      <rect x={0} y={0} width={W} height={H} rx={14} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={1.5} opacity={e(2)} />
      <line x1={RW} x2={RW} y1={0} y2={H * v} stroke="#fff" strokeWidth={2.5} />
      <line x1={0} x2={RW * h1} y1={TPH} y2={TPH} stroke="#fff" strokeWidth={2.5} />
      <line x1={RW} x2={RW + (W - RW) * h2} y1={FPH} y2={FPH} stroke="#fff" strokeWidth={2.5} />
      <text x={RW + (W - RW) / 2} y={FPH + (H - FPH) / 2} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={30} opacity={e(30)}>Noise · 900 ideas</text>
      <text x={RW + (W - RW) / 2} y={FPH + (H - FPH) / 2 + 38} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={20} opacity={e(70)}>765 correctly rejected</text>
      <text x={RW + (W - RW) / 2} y={FPH / 2 + 9} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={24} opacity={e(84)}>135 pass by luck</text>
    </svg>
    <div style={{ position: "absolute", left: L + RW + 18, top: TOP + H - 58, ...up(e(30), 10) }}><Pill size={18}>Real edge · 100 ideas</Pill></div>
    <div style={{ position: "absolute", left: 880, top: 340, width: 560 }}>
      {ROWS.map(([k, n, col], i) => { const p = lin(60 + i * 8, 96 + i * 8, EASE_INOUT); return (<div key={k} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderTop: i ? "1px solid rgba(255,255,255,0.12)" : "none", opacity: e(56 + i * 6) }}>
        <div style={{ width: 16, height: 16, borderRadius: 5, background: col }} /><span style={{ ...T, fontSize: 24, flex: 1 }}>{k}</span><span style={{ ...NUM, fontSize: 40 }}>{Math.round(n * p)}</span></div>); })}
      <div style={{ ...T, fontSize: 22, color: C.text2, marginTop: 30, opacity: e(96) }}>Of the 215 that pass the backtest</div>
      <div style={{ display: "flex", gap: 4, marginTop: 12, height: 40, opacity: e(96) }}>
        <div style={{ width: `${(80 / 215) * 100 * bar}%`, borderRadius: 10, background: POS }} />
        <div style={{ width: `${(135 / 215) * 100 * bar}%`, borderRadius: 10, background: NEG }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, ...T, fontSize: 20, color: C.text2, opacity: lin(112, 126) }}><span>80 real</span><span>135 noise</span></div>
    </div>
    <div style={{ position: "absolute", left: 1540, top: 350, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="Pass the backtest" v="215" o={e(100)} />
      <Stat k="Actually real" v={`${Math.round(37 * lin(104, 126))}%`} o={e(104)} color={POS} />
      <Stat k="False positives" v={`${Math.round(63 * lin(108, 130))}%`} o={e(108)} color={NEG} />
    </div>
  </Wrap>);
};

// 9 · Kelly curve · growth vs bet size
export const KellyCurve: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const p = 0.55, L = 160, TOP = 350, W = 1150, H = 410, FMAX = 0.3, GMIN = -0.018, GMAX = 0.008;
  const g = (b: number) => p * Math.log(1 + b) + (1 - p) * Math.log(1 - b);
  const x = (b: number) => (b / FMAX) * W, y = (v: number) => H - ((v - GMIN) / (GMAX - GMIN)) * H;
  const bs = Array.from({ length: 101 }, (_, k) => (k / 100) * FMAX), pts = bs.map((b) => [x(b), y(g(b))] as const);
  const neg = bs.filter((b) => b >= 0.2);
  const negArea = `M${x(0.2)},${y(0)} ` + neg.map((b) => `L${x(b)},${y(g(b))}`).join(" ") + ` L${x(FMAX)},${y(0)} Z`;
  const dp = lin(6, 50, EASE_INOUT);
  const mb = f < 92 ? FMAX * lin(48, 90, EASE_INOUT) : FMAX - (FMAX - 0.1) * lin(92, 124, EASE_INOUT), mg = g(mb);
  return (<Wrap bg={bg} prog={0.65}>
    <Header title="Bet too big and growth dies" sub="Long-run growth per bet vs. share of capital risked · 55% win rate, 1 : 1 payoff" pills={["Kelly criterion", "Kelly = 2p − 1 = 10%"]} />
    <svg width={W + 140} height={H + 50} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <defs><clipPath id="KellyCurveClip"><rect width={W * dp + 4} height={H + 60} y={-30} /></clipPath></defs>
      <rect x={x(0.1)} y={0} width={(W - x(0.1)) * lin(56, 80, EASE_INOUT)} height={H} rx={12} fill={NEG} opacity={0.08} />
      <text x={x(0.235)} y={32} fill={C.text2} fontFamily={display} fontSize={20} opacity={e(66)}>Over-betting</text>
      {[0.005, 0, -0.005, -0.01, -0.015].map((t) => <g key={t} opacity={e(4)}><line x1={0} x2={W} y1={y(t)} y2={y(t)} stroke="#fff" strokeOpacity={t === 0 ? 0.4 : 0.08} /><text x={W + 18} y={y(t) + 7} fill={C.text2} fontFamily={display} fontSize={18}>{sgn(t * 100, 1)}%</text></g>)}
      {[0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3].map((b) => <text key={b} x={x(b)} y={H + 34} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={18} opacity={e(6)}>{Math.round(b * 100)}%</text>)}
      <path d={negArea} fill={NEG} opacity={0.3 * lin(70, 92)} />
      <path clipPath="url(#KellyCurveClip)" d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" />
      <line x1={x(0.1)} x2={x(0.1)} y1={y(g(0.1))} y2={H} stroke={C.peach} strokeDasharray="5 7" opacity={e(58)} />
      <circle cx={x(0.1)} cy={y(g(0.1))} r={10} fill={C.peach} opacity={e(58)} />
      <circle cx={x(0.2)} cy={y(g(0.2))} r={9} fill={NEG} opacity={e(74)} />
      <circle cx={x(mb)} cy={y(mg)} r={13} fill="#fff" stroke="rgba(4,9,13,0.5)" strokeWidth={3} opacity={e(46)} />
    </svg>
    <div style={{ position: "absolute", left: L + x(0.1) - 90, top: TOP + y(g(0.1)) - 70, ...up(e(60), 10) }}><Pill size={18}>Kelly · bet 10% · +0.50%</Pill></div>
    <div style={{ position: "absolute", left: L + x(0.2) - 60, top: TOP + y(g(0.2)) - 66, ...up(e(76), 10) }}><Pill size={18}>2× Kelly · growth → 0</Pill></div>
    <div style={{ position: "absolute", left: L + x(mb) - 80, top: TOP + y(mg) + 26, opacity: e(46) }}><Pill size={18} style={{ background: mg >= 0 ? "#fff" : "rgba(255,255,255,0.85)" }}>Bet {Math.round(mb * 100)}% · {sgn(mg * 100, 2)}%</Pill></div>
    <div style={{ position: "absolute", left: 1520, top: 360, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="Kelly bet" v="10%" o={e(60)} color={C.peach} />
      <Stat k="Growth per bet" v="+0.50%" o={e(68)} color={POS} />
      <Stat k="At 2× Kelly" v="≈ 0%" o={e(78)} color={NEG} />
    </div>
  </Wrap>);
};

// 10 · Volatility drag · +50% then −50% ≠ 0
export const VolDrag: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const BASE = 780, K = 2.4, BW = 130;
  const A = [[100, 6], [150, 24], [75, 42]] as const;
  const seq = Array.from({ length: 21 }, (_, i) => 100 * Math.pow(1.5, Math.ceil(i / 2)) * Math.pow(0.5, Math.floor(i / 2)));
  const SX = 840, SP = 27;
  const fin = seq[20], finRet = (fin / 100 - 1) * 100;
  return (<Wrap bg={bg} prog={0.7}>
    <Header title="Up 50%, down 50% is not zero" sub="Same swing, same average · the losses compound on a bigger base" pills={["Volatility drag", "Start $100"]} />
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <line x1={160} x2={1400} y1={BASE} y2={BASE} stroke="#fff" strokeOpacity={0.3 * e(2)} />
      <line x1={160} x2={160 + 1240 * lin(4, 40)} y1={BASE - 100 * K} y2={BASE - 100 * K} stroke="#fff" strokeOpacity={0.3} strokeDasharray="6 8" />
      {A.map(([v, d], i) => { const p = lin(d, d + 22, EASE_INOUT), h = v * K * p, bx = 180 + i * 190; return (<g key={i}>
        <rect x={bx} y={BASE - h} width={BW} height={h} rx={16} fill={i === 2 ? NEG : i === 1 ? POS : "rgba(255,255,255,0.75)"} opacity={i === 0 ? 1 : 0.9} />
        <text x={bx + BW / 2} y={BASE - h - 18} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={36} fontWeight={300} letterSpacing="-0.03em" style={tabular} opacity={p}>${Math.round(v * p)}</text>
      </g>); })}
      {[[POS, "+50%", 1], [NEG, "−50%", 2]].map(([col, t, i]) => <text key={t as string} x={180 + (i as number) * 190 - 30} y={BASE - 395} textAnchor="middle" fill={col as string} fontFamily={display} fontSize={26} opacity={e(18 + (i as number) * 16)}>{t as string}</text>)}
      {seq.map((v, i) => { const p = lin(64 + i * 2.6, 76 + i * 2.6, EASE_INOUT), h = v * K * p; return <rect key={i} x={SX + i * SP} y={BASE - h} width={SP - 7} height={h} rx={5} fill={i === 0 ? "rgba(255,255,255,0.75)" : i % 2 ? POS : NEG} opacity={0.85} />; })}
      <text x={SX} y={BASE - 395} fill={C.text2} fontFamily={display} fontSize={24} opacity={e(60)}>Repeat it ten times</text>
      <text x={SX + 20 * SP + 6} y={BASE - fin * K - 16} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={24} style={tabular} opacity={lin(120, 130)}>${fin.toFixed(2)}</text>
    </svg>
    <div style={{ position: "absolute", left: 180, top: 336, ...up(e(52), 10) }}><Pill size={20}>1.5 × 0.5 = 0.75 → −25%</Pill></div>
    <div style={{ position: "absolute", left: 1540, top: 360, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="Average move" v="0%" o={e(50)} />
      <Stat k="After one round" v="−25%" o={e(58)} color={NEG} />
      <Stat k="After ten rounds" v={`${sgn(finRet * lin(100, 128), 1)}%`} o={e(100)} color={NEG} />
    </div>
  </Wrap>);
};

// 11 · Compounding vs simple growth
export const Compounding: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 160, TOP = 345, W = 1150, H = 420, YMAX = 65000, P0 = 10000;
  const simp = (t: number) => P0 * (1 + 0.2 * t), comp = (t: number) => P0 * Math.pow(1.2, t);
  const x = (t: number) => (t / 10) * W, y = (v: number) => H - (v / YMAX) * H;
  const ts = Array.from({ length: 101 }, (_, k) => k / 10);
  const cP = ts.map((t) => [x(t), y(comp(t))] as const), sP = ts.map((t) => [x(t), y(simp(t))] as const);
  const area = `M${cP.map((p) => p.join(",")).join(" L")} L${[...sP].reverse().map((p) => p.join(",")).join(" L")} Z`;
  const dp = lin(8, 92, EASE_INOUT), ap = lin(60, 110);
  const cEnd = comp(10), sEnd = simp(10), gap = cEnd - sEnd, cnt = lin(70, 118);
  return (<Wrap bg={bg} prog={0.75}>
    <Header title="The gap that compounding builds" sub="$10,000 at 20% a year · simple interest vs. reinvesting the gains" pills={["10 years", "Same 20% rate"]} />
    <svg width={W + 200} height={H + 50} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <defs><clipPath id="CompoundingClip"><rect width={W * dp + 4} height={H + 60} y={-30} /></clipPath>
        <linearGradient id="CompoundingGap" x1="0" x2="1"><stop offset="0" stopColor={C.peach} stopOpacity={0.04} /><stop offset="1" stopColor={C.peach} stopOpacity={0.34} /></linearGradient></defs>
      {[0, 20000, 40000, 60000].map((v) => <g key={v} opacity={e(4)}><line x1={0} x2={W} y1={y(v)} y2={y(v)} stroke="#fff" strokeOpacity={v ? 0.08 : 0.3} /><text x={-16} y={y(v) + 7} textAnchor="end" fill={C.text2} fontFamily={display} fontSize={18}>${v / 1000}k</text></g>)}
      {[0, 2, 4, 6, 8, 10].map((t) => <text key={t} x={x(t)} y={H + 34} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={18} opacity={e(6)}>Year {t}</text>)}
      <g clipPath="url(#CompoundingClip)">
        <path d={area} fill="url(#CompoundingGap)" opacity={ap} />
        <path d={smoothPath(sP)} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth={3} strokeDasharray="10 8" />
        <path d={smoothPath(cP)} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" />
      </g>
      <circle cx={x(10)} cy={y(cEnd)} r={8} fill={POS} opacity={e(92)} />
      <circle cx={x(10)} cy={y(sEnd)} r={7} fill="#fff" opacity={e(92)} />
      <line x1={x(10) + 28} x2={x(10) + 28} y1={y(sEnd)} y2={y(sEnd) - (y(sEnd) - y(cEnd)) * lin(96, 118, EASE_INOUT)} stroke={C.peach} strokeWidth={2.5} />
    </svg>
    <div style={{ position: "absolute", left: L + x(10) + 24, top: TOP + y(cEnd) - 50, ...up(e(94), 10) }}><Pill size={18}>Compound · ${fmt(cEnd * cnt)}</Pill></div>
    <div style={{ position: "absolute", left: L + x(10) + 24, top: TOP + y(sEnd) + 14, ...up(e(96), 10) }}><Pill size={18}>Simple · ${fmt(sEnd * cnt)}</Pill></div>
    <div style={{ position: "absolute", left: L + x(7.6), top: TOP + y((comp(8.4) + simp(8.4)) / 2) - 10, ...T, fontSize: 24, color: C.peach, opacity: e(104) }}>The gap</div>
    <div style={{ position: "absolute", left: 1600, top: 360, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="Simple" v={`$${fmt(sEnd * cnt)}`} o={e(70)} />
      <Stat k="Compound" v={`$${fmt(cEnd * cnt)}`} o={e(76)} color={POS} />
      <Stat k="Difference" v={`+$${fmt(gap * cnt)}`} o={e(82)} color={C.peach} />
    </div>
  </Wrap>);
};

// 12 · Probability of ruin vs risk per trade
const RUIN = [0.1, 1.2, 4.8, 11, 19, 28, 37, 46, 54, 61];
export const RuinProb: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 160, TOP = 340, CW = 102, GAP = 16, CH = 430, BB = TOP + CH - 66, K = 5;
  const tops = RUIN.map((v, i) => [L + i * (CW + GAP) + CW / 2, BB - Math.max(4, v * K)] as const);
  const cp = lin(60, 106, EASE_INOUT), HL = 0, WARN = 4;
  return (<Wrap bg={bg} prog={0.8}>
    <Header title="How fast risk ruins an account" sub="Chance of a −50% drawdown within 500 trades · 45% win rate, 1.6 : 1 payoff" pills={["10,000 simulations per cell", "Same edge, different size"]} />
    {RUIN.map((v, i) => {
      const o = e(4 + i * 4), g = lin(14 + i * 5, 52 + i * 5, EASE_INOUT), h = Math.max(4, v * K) * g, hl = i === HL, warn = i === WARN;
      return (<Glass key={i} r={22} style={{ position: "absolute", left: L + i * (CW + GAP), top: TOP, width: CW, height: CH, ...DARKGLASS, ...(hl ? { border: `1.5px solid ${C.peach}` } : warn ? { border: `1.5px solid rgba(255,155,143,${0.25 + 0.6 * lin(96, 112)})` } : {}), ...up(o, 30) }}>
        <div style={{ position: "absolute", left: 22, right: 22, bottom: 66, height: h, borderRadius: 10, background: hl ? C.peach : `rgba(255,155,143,${0.3 + 0.65 * (v / 61)})` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: CH - 66 - h - 46, textAlign: "center", ...NUM, fontSize: 28, opacity: lin(30 + i * 5, 52 + i * 5) }}>{(v * g).toFixed(v < 2 ? 1 : 0)}%</div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 20, textAlign: "center", ...T, fontSize: 22, color: hl ? C.peach : C.text2 }}>{i + 1}%</div>
      </Glass>);
    })}
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      <defs><clipPath id="RuinProbClip"><rect x={L} width={(10 * (CW + GAP)) * cp} y={0} height={900} /></clipPath></defs>
      <path clipPath="url(#RuinProbClip)" d={smoothPath(tops.map(([px, py]) => [px, py] as const))} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} strokeDasharray="4 8" />
    </svg>
    <div style={{ position: "absolute", left: L - 4, top: TOP + 24, ...up(e(70), 10) }}><Pill size={18}>Pros risk 1%</Pill></div>
    <div style={{ position: "absolute", left: 1420, top: 350, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Risk 1% per trade" v="0.1%" o={e(74)} color={C.peach} />
      <Stat k="Risk 5% per trade" v="19%" o={e(84)} color={NEG} />
      <Stat k="Risk 10% per trade" v="61%" o={e(94)} color={NEG} />
    </div>
    <div style={{ position: "absolute", left: 1420, top: 720, ...up(e(106), 10) }}><Pill size={20}>5% per trade → 1 in 5 accounts halved</Pill></div>
    <div style={{ position: "absolute", left: L, top: TOP + CH + 14, ...T, fontSize: 20, color: C.text2, opacity: e(20) }}>Risk per trade</div>
  </Wrap>);
};
