// Round 4 · 20 more chart & element templates on the winning backgrounds. Content stays above y≈820.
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
const tint = (v: number, max: number, o = 0.85) => { const a = Math.min(1, Math.abs(v) / max) * o + 0.08; return v >= 0 ? `rgba(166,235,197,${a})` : `rgba(255,155,143,${a})`; };
const genCandles = (n: number, seed: number, drift: (i: number) => number): Cd[] => {
  const r = rng(seed); let px = 100;
  return Array.from({ length: n }, (_, i) => { const o = px; const c = o * (1 + (r() - 0.5 + drift(i)) * 0.035); const hi = Math.max(o, c) * (1 + r() * 0.01), lo = Math.min(o, c) * (1 - r() * 0.01); px = c; return { o, c, hi, lo, v: 0.3 + r() * 0.7 }; });
};
const Candle: React.FC<{ c: Cd; i: number; cw: number; y: (v: number) => number; p: number }> = ({ c, i, cw, y, p }) => {
  const col = c.c >= c.o ? POS : NEG, mid = (y(c.o) + y(c.c)) / 2;
  return (<g opacity={p}><line x1={i * cw + cw / 2} x2={i * cw + cw / 2} y1={mid + (y(c.hi) - mid) * p} y2={mid + (y(c.lo) - mid) * p} stroke={col} strokeWidth={2} />
    <rect x={i * cw + 3} width={cw - 6} y={mid + (y(Math.max(c.o, c.c)) - mid) * p} height={Math.max(2, Math.abs(y(c.o) - y(c.c)) * p)} rx={2.5} fill={col} /></g>);
};

// A · Monthly returns calendar heatmap
export const MonthlyHeatmap: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const r = rng(2026), years = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025], M = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const data = years.map(() => M.map(() => Math.round((r() - 0.4) * 140) / 10));
  const cw = 98, ch = 48, g = 6, L = 270, TOP = 360;
  return (<Wrap bg={bg} prog={0.42}>
    <Header title="Every month, nine years" sub="Net monthly return · Bitcoin trend strategy · after costs" pills={[`${data.flat().filter((v) => v > 0).length} of 96 months green`]} />
    {M.map((m, j) => <div key={j} style={{ position: "absolute", left: L + j * (cw + g), top: TOP - 40, width: cw, textAlign: "center", ...T, fontSize: 20, color: C.text2, opacity: e(2) }}>{m}</div>)}
    {years.map((yr, i) => { const tot = (data[i].reduce((a, v) => a * (1 + v / 100), 1) - 1) * 100; return (<React.Fragment key={yr}>
      <div style={{ position: "absolute", left: 160, top: TOP + i * (ch + g) + 10, ...T, fontSize: 24, opacity: e(2 + i), ...tabular }}>{yr}</div>
      {data[i].map((v, j) => { const p = lin(4 + (i + j) * 1.6, 14 + (i + j) * 1.6); return <div key={j} style={{ position: "absolute", left: L + j * (cw + g), top: TOP + i * (ch + g), width: cw, height: ch, borderRadius: 10, background: tint(v, 10), opacity: p, transform: `scale(${0.85 + 0.15 * p})`, display: "flex", alignItems: "center", justifyContent: "center", ...T, fontSize: 19, ...tabular }}>{sgn(v)}</div>; })}
      <div style={{ position: "absolute", left: L + 12 * (cw + g) + 20, top: TOP + i * (ch + g) + 8, opacity: e(50 + i * 3) }}><Pill size={18} style={{ background: tot >= 0 ? "#fff" : NEG }}>{sgn(tot)}%</Pill></div>
    </React.Fragment>); })}
    <div style={{ position: "absolute", left: L + 12 * (cw + g) + 20, top: TOP - 40, ...T, fontSize: 20, color: C.text2, opacity: e(50) }}>Year</div>
  </Wrap>);
};

// B · Distribution of daily returns with fat tails
export const ReturnDist: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const r = rng(777); const xs: number[] = [];
  for (let k = 0; k < 3000; k++) { const u = Math.max(1e-9, r()), v = r(); let z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); if (r() < 0.05) z *= 2.6; xs.push(z * 1.7 + 0.08); }
  const B = 44, lo = -11, hi = 11, bw = (hi - lo) / B; const bins = Array(B).fill(0); xs.forEach((x) => { const b = Math.floor((x - lo) / bw); if (b >= 0 && b < B) bins[b]++; });
  const mx = Math.max(...bins), W = 1240, H = 420, cw = W / B;
  const norm = Array.from({ length: 120 }, (_, k) => { const x = lo + (k / 119) * (hi - lo); return [((x - lo) / (hi - lo)) * W, H - (Math.exp(-(x * x) / (2 * 1.9 * 1.9)) / (1.9 * Math.sqrt(2 * Math.PI))) * 3000 * bw / mx * H] as const; });
  const np = lin(70, 110, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.55}>
    <Header title="The days that break you" sub="Distribution of daily returns · 2017 – 2026 · vs. a normal curve" pills={["3,287 days", "Fat tails"]} />
    <svg width={W} height={H + 50} style={{ position: "absolute", left: 160, top: 340, overflow: "visible" }}>
      <defs><clipPath id="ndC"><rect width={W * np} height={H + 20} y={-10} /></clipPath></defs>
      {bins.map((b, i) => { const x = lo + (i + 0.5) * bw; const p = lin(4 + Math.abs(i - B / 2) * 1.2, 24 + Math.abs(i - B / 2) * 1.2); const h = (b / mx) * H * p; const tail = Math.abs(x) > 5; return <rect key={i} x={i * cw + 2} width={cw - 4} y={H - h} height={Math.max(0, h)} rx={3} fill={tail ? (x < 0 ? NEG : POS) : "#fff"} opacity={tail ? 0.95 : 0.55} />; })}
      <path clipPath="url(#ndC)" d={smoothPath(norm)} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray="8 8" />
      <line x1={0} x2={W} y1={H} y2={H} stroke="#fff" strokeOpacity={0.3} />
      {[-10, -5, 0, 5, 10].map((t) => <text key={t} x={((t - lo) / (hi - lo)) * W} y={H + 36} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={18}>{t > 0 ? "+" : ""}{t}%</text>)}
    </svg>
    <div style={{ position: "absolute", left: 200, top: 640, opacity: e(60) }}><Pill size={20}>Worst day −10.4%</Pill></div>
    <div style={{ position: "absolute", left: 1170, top: 640, opacity: e(66) }}><Pill size={20}>Best day +9.8%</Pill></div>
    <div style={{ position: "absolute", left: 1500, top: 350, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Days beyond 3σ" v="41" o={e(70)} color={NEG} />
      <Stat k="A normal curve expects" v="9" o={e(78)} />
      <Stat k="Kurtosis" v="7.4" o={e(86)} />
    </div>
  </Wrap>);
};

// C · Gauge
export const Gauge: React.FC<P & { value?: number; label?: string; title?: string; sub?: string; side?: [string, string, string?][] }> = ({ bg = "mixHorizon", value = 41, label = "Win rate", title = "How often does it actually win?", sub = "Share of winning trades · 581 trades · after costs", side = [["Average win", "+3.2%", POS], ["Average loss", "−1.4%", NEG], ["Profit factor", "1.62"]] }) => {
  const { lin, e } = useBase();
  const cx = 560, cy = 640, R = 280, p = lin(10, 80, EASE_INOUT) * value / 100;
  const pt = (t: number, rr = R) => [cx + Math.cos(Math.PI * (1 - t)) * rr, cy - Math.sin(Math.PI * (1 - t)) * rr] as const;
  const arc = (t: number) => { const [x, y] = pt(t); return `M${cx - R},${cy} A${R},${R} 0 0 1 ${x},${y}`; };
  const [nx, ny] = pt(p, R - 70);
  return (<Wrap bg={bg} prog={0.35}>
    <Header title={title} sub={sub} />
    <svg width={1200} height={800} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs><linearGradient id="gaG" x1="0" x2="1"><stop offset="0" stopColor={NEG} /><stop offset="0.5" stopColor={C.peach} /><stop offset="1" stopColor={POS} /></linearGradient></defs>
      <path d={arc(0.9999)} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={34} strokeLinecap="round" />
      {p > 0.002 && <path d={arc(p)} fill="none" stroke="url(#gaG)" strokeWidth={34} strokeLinecap="round" />}
      {[0, 25, 50, 75, 100].map((t) => { const [x, y] = pt(t / 100, R + 56); return <text key={t} x={x} y={y + 6} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={20}>{t}</text>; })}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={e(8)} />
      <circle cx={cx} cy={cy} r={14} fill="#fff" opacity={e(8)} />
    </svg>
    <div style={{ position: "absolute", left: cx - 250, width: 500, top: cy + 34, textAlign: "center", opacity: e(14) }}>
      <div style={{ ...T, fontWeight: 300, fontSize: 96, letterSpacing: "-0.05em", lineHeight: 1, ...tabular }}>{Math.round(p * 100)}%</div>
      <div style={{ ...T, fontSize: 26, color: C.text2, marginTop: -6 }}>{label}</div>
    </div>
    <Glass style={{ position: "absolute", left: 1200, top: 360, width: 560, padding: "16px 36px", ...DARKGLASS, opacity: e(30) }}>
      {side.map(([k, v, col], i) => <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "22px 0", borderTop: i ? "1px solid rgba(255,255,255,0.12)" : "none", opacity: e(36 + i * 6) }}><span style={{ ...T, fontSize: 26, color: C.text2 }}>{k}</span><span style={{ ...T, fontWeight: 300, fontSize: 52, letterSpacing: "-0.03em", color: col ?? C.text, ...tabular }}>{v}</span></div>)}
    </Glass>
  </Wrap>);
};

// D · Strategy comparison cards
const SC = [["Mean reversion", "RSI 2 · daily", 3101, 0.48, -18, -31.2, "Died at fees"], ["Trend follower", "EMA 20 / 100 · 1h", 7578483, 0.43, 109, -10.7, "Survived"], ["Breakout", "Donchian 55 · 4h", 55555, 0.5, 12, -24.8, "Barely positive"]] as const;
export const StrategyCards: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const lift = lin(80, 110, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.7}>
    <Header title="Three finalists, one winner" sub="Same market, same costs, same nine years" pills={["After fees", "Out-of-sample"]} />
    {SC.map(([name, sub, seed, drift, ret, dd, verdict], i) => {
      const o = e(6 + i * 8), win = i === 1;
      const cur = smooth(sampleCurve(90, seed, drift), 2); const lo = Math.min(...cur), hi = Math.max(...cur);
      const pts = cur.map((v, k) => [(k / 89) * 400, 95 - ((v - lo) / (hi - lo)) * 95] as const);
      return (<Glass key={name} style={{ position: "absolute", left: 160 + i * 540, top: 330, width: 500, height: 500, padding: "30px 34px", ...(win ? { background: "linear-gradient(180deg, rgba(242,211,190,0.22), rgba(4,9,13,0.3))", border: `1px solid rgba(242,211,190,${0.3 + 0.5 * lift})` } : DARKGLASS), opacity: o * (win ? 1 : 1 - 0.35 * lift), transform: `translateY(${(1 - o) * 40 - (win ? 14 * lift : 0)}px)` }}>
        <div style={{ ...T, fontSize: 32 }}>{name}</div><div style={{ ...T, fontSize: 20, color: C.text2 }}>{sub}</div>
        <div style={{ ...T, fontWeight: 300, fontSize: 84, letterSpacing: "-0.045em", marginTop: 14, color: ret > 0 ? (win ? POS : C.text) : NEG, ...tabular }}>{ret > 0 ? "+" : "−"}{Math.abs(Math.round(ret * lin(20, 80)))}%</div>
        <svg width={400} height={100} style={{ overflow: "visible", marginTop: 4 }}><defs><clipPath id={`scC${i}`}><rect width={400 * lin(14 + i * 6, 80 + i * 6, EASE_INOUT)} height={150} y={-10} /></clipPath></defs><path clipPath={`url(#scC${i})`} d={smoothPath(pts)} fill="none" stroke={win ? POS : "rgba(255,255,255,0.7)"} strokeWidth={3} /></svg>
        <div style={{ display: "flex", gap: 30, marginTop: 14 }}><Stat k="Max drawdown" v={`${dd}%`} o={e(30 + i * 5)} size={34} /><Stat k="Sharpe" v={(ret / 77).toFixed(2)} o={e(34 + i * 5)} size={34} /></div>
        <div style={{ position: "absolute", left: 34, bottom: 28, opacity: e(60 + i * 6) }}><Pill size={18} style={{ background: win ? "#fff" : "rgba(255,255,255,0.8)" }}>{verdict}</Pill></div>
      </Glass>); })}
  </Wrap>);
};

// E · Horizontal bar ranking with negatives
const BR = [["Trend follower · EMA", 109], ["Volatility breakout", 64], ["Weekly momentum", 31], ["Donchian 55", 12], ["MACD cross", 4], ["Bollinger fade", -8], ["RSI 2 scalping", -22], ["1-minute EMA 9 / 21", -41]] as const;
export const BarRank: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const sc = 6.4, ax = 600 + 41 * sc;
  return (<Wrap bg={bg} prog={0.6}>
    <Header title="Eight strategies, ranked" sub="Total return 2017 – 2026 · after fees and slippage" pills={["Bitcoin", "1 contract"]} />
    <div style={{ position: "absolute", left: ax, top: 330, width: 2, height: 8 * 58, background: "rgba(255,255,255,0.4)", opacity: e(2) }} />
    {BR.map(([n, v], i) => { const p = lin(8 + i * 5, 50 + i * 5, EASE_INOUT); const w = Math.abs(v) * sc * p; const top = 336 + i * 58; const hi = i === 0; return (<React.Fragment key={n}>
      <div style={{ position: "absolute", left: 160, top: top + 6, width: 420, ...T, fontSize: 26, fontWeight: hi ? 500 : 400, opacity: e(4 + i * 3) * (hi ? 1 : 0.85) }}>{n}</div>
      <div style={{ position: "absolute", top, height: 42, left: v >= 0 ? ax + 4 : ax - w - 2, width: w, borderRadius: 10, background: hi ? C.peach : v >= 0 ? "rgba(166,235,197,0.85)" : "rgba(255,155,143,0.85)" }} />
      <div style={{ position: "absolute", top: top + 6, left: v >= 0 ? ax + w + 18 : ax + 18, ...T, fontSize: 26, opacity: lin(30 + i * 5, 50 + i * 5), color: v >= 0 ? C.text : NEG, ...tabular }}>{v > 0 ? "+" : "−"}{Math.abs(Math.round(v * p))}%</div>
    </React.Fragment>); })}
    <div style={{ position: "absolute", left: ax + 109 * sc + 120, top: 336, opacity: e(70) }}><Pill size={20}>The survivor</Pill></div>
  </Wrap>);
};

// F · Correlation matrix
const AS = ["BTC", "ETH", "SOL", "S&P 500", "Gold", "Dollar"];
const CM = [[1, 0.86, 0.78, 0.62, 0.08, -0.31], [0.86, 1, 0.81, 0.58, 0.05, -0.28], [0.78, 0.81, 1, 0.51, 0.02, -0.22], [0.62, 0.58, 0.51, 1, 0.12, -0.41], [0.08, 0.05, 0.02, 0.12, 1, -0.47], [-0.31, -0.28, -0.22, -0.41, -0.47, 1]];
export const CorrMatrix: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const cw = 128, ch = 66, L = 360, TOP = 380, hl = lin(80, 100);
  const col = (v: number) => v >= 0 ? `rgba(242,211,190,${0.08 + v * 0.8})` : `rgba(159,201,214,${0.08 + -v * 0.8})`;
  return (<Wrap bg={bg} prog={0.48}>
    <Header title="Is Bitcoin really a hedge?" sub="Correlation of daily returns · 2022 – 2026" pills={["−1 to +1"]} />
    {AS.map((a, j) => <div key={a} style={{ position: "absolute", left: L + j * cw, width: cw, top: TOP - 44, textAlign: "center", ...T, fontSize: 21, color: C.text2, opacity: e(2) }}>{a}</div>)}
    {AS.map((a, i) => <React.Fragment key={a}>
      <div style={{ position: "absolute", left: 160, top: TOP + i * ch + 20, width: 180, ...T, fontSize: 22, color: C.text2, opacity: e(2) }}>{a}</div>
      {CM[i].map((v, j) => { const p = lin(4 + (i + j) * 2, 16 + (i + j) * 2); const on = (i === 0 && j === 3) || (i === 3 && j === 0); return <div key={j} style={{ position: "absolute", left: L + j * cw + 3, top: TOP + i * ch + 3, width: cw - 6, height: ch - 6, borderRadius: 12, background: col(v), opacity: p * (on || hl < 0.01 ? 1 : 1 - 0.45 * hl), border: on ? `2px solid rgba(255,255,255,${hl})` : "none", display: "flex", alignItems: "center", justifyContent: "center", ...T, fontSize: 22, ...tabular }}>{v.toFixed(2)}</div>; })}
    </React.Fragment>)}
    <div style={{ position: "absolute", left: 1220, top: 380, width: 540, opacity: e(84), transform: `translateY(${(1 - e(84)) * 16}px)` }}>
      <Pill size={22}>BTC × S&P 500 = 0.62</Pill>
      <div style={{ ...T, fontWeight: 300, fontSize: 50, letterSpacing: "-0.03em", lineHeight: 1.12, marginTop: 24 }}>When stocks fall, Bitcoin usually falls with them.</div>
      <div style={{ ...T, fontSize: 24, color: C.text2, marginTop: 18 }}>Gold is the only asset here that ignores both.</div>
    </div>
  </Wrap>);
};

// G · iOS-style notification stack
const NT = [["Bought 0.42 BTC at 68,420", "Trend filter turned on · stop at 66,100"], ["Stop moved to 69,000", "Position is now risk-free"], ["Sold 0.42 BTC at 72,950", "+6.6% after fees · held 4 days"], ["No signal today", "Market is flat · staying in cash"], ["Monthly report ready", "+4.1% in March · 3 trades"]];
export const Notifications: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, fps, e } = useBase();
  const at = (k: number) => enter(f, fps, 12 + k * 22);
  return (<Wrap bg={bg} prog={0.9}>
    <div style={{ position: "absolute", left: 160, top: 200, width: 820 }}>
      <div style={{ display: "flex", gap: 12, opacity: e(0) }}><Pill>Automated</Pill><Pill style={{ background: "rgba(255,255,255,0.88)" }}>Sample data</Pill></div>
      <div style={{ ...T, fontWeight: 300, fontSize: 104, letterSpacing: "-0.05em", lineHeight: 1.02, marginTop: 36 }}>{["It trades", "while you sleep."].map((l, i) => <div key={l} style={{ opacity: e(4 + i * 8), transform: `translateY(${(1 - e(4 + i * 8)) * 28}px)` }}>{l}</div>)}</div>
      <div style={{ ...T, fontSize: 32, color: C.text2, marginTop: 28, maxWidth: 700, opacity: e(22) }}>Every entry, stop and exit arrives as a notification. No screens, no second-guessing.</div>
    </div>
    {NT.map(([t, b], k) => { const a = at(k); const below = NT.reduce((s, _, j) => s + (j > k ? at(j) : 0), 0); return (
      <Glass key={k} r={30} style={{ position: "absolute", left: 1120, top: 230 + below * 112, width: 640, padding: "20px 24px", display: "flex", gap: 18, alignItems: "center", ...DARKGLASS, opacity: a * (1 - 0.16 * below), transform: `translateY(${(1 - a) * -60}px) scale(${1 - 0.03 * below})`, transformOrigin: "50% 0%" }}>
        <div style={{ width: 56, height: 56, borderRadius: 14, background: C.peach, flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 600, fontSize: 22, color: C.ctaText, textShadow: "none" }}>OH</div>
        <div style={{ flex: 1 }}><div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ ...T, fontSize: 20, color: C.text2 }}>OpenHedge</span><span style={{ ...T, fontSize: 18, color: C.text2 }}>{k === NT.length - 1 ? "now" : `${(NT.length - 1 - k) * 2}h ago`}</span></div>
          <div style={{ ...T, fontSize: 25, fontWeight: 500, marginTop: 2 }}>{t}</div><div style={{ ...T, fontSize: 20, color: C.text2 }}>{b}</div></div>
      </Glass>); })}
  </Wrap>);
};

// H · Walk-forward windows
export const WalkForward: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 360, W = 1100, rows = 6, span = W / 9, res = [8.2, 14.1, -3.4, 21.7, 6.9, 11.3];
  return (<Wrap bg={bg} prog={0.25}>
    <Header title="Tested on data it never saw" sub="Walk-forward: fit on 3 years, trade the next one, slide, repeat" pills={["6 windows", "No peeking"]} />
    {["2017", "2019", "2021", "2023", "2025"].map((t, i) => <div key={t} style={{ position: "absolute", left: L + i * 2 * span - 30, width: 60, textAlign: "center", top: 330, ...T, fontSize: 20, color: C.text2, opacity: e(2) }}>{t}</div>)}
    {Array.from({ length: rows }, (_, k) => { const top = 380 + k * 66, p = lin(8 + k * 12, 26 + k * 12, EASE_INOUT), tp = lin(20 + k * 12, 36 + k * 12, EASE_INOUT); return (<React.Fragment key={k}>
      <div style={{ position: "absolute", left: 160, top: top + 8, ...T, fontSize: 22, color: C.text2, opacity: e(6 + k * 12) }}>Window {k + 1}</div>
      <div style={{ position: "absolute", left: L + k * span, top, width: 3 * span * p - 4, height: 40, borderRadius: 10, background: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.22)" }}>{k === 0 && <span style={{ ...T, fontSize: 18, position: "absolute", left: 14, top: 9, opacity: p }}>Fit</span>}</div>
      <div style={{ position: "absolute", left: L + (k + 3) * span, top, width: span * tp - 4, height: 40, borderRadius: 10, background: res[k] >= 0 ? C.peach : NEG }}>{k === 0 && <span style={{ ...T, fontSize: 18, color: C.ctaText, textShadow: "none", position: "absolute", left: 14, top: 9, opacity: tp }}>Trade</span>}</div>
      <div style={{ position: "absolute", left: L + (k + 4) * span + 16, top: top + 2, opacity: tp }}><Pill size={18} style={{ background: res[k] >= 0 ? "#fff" : NEG }}>{sgn(res[k])}%</Pill></div>
    </React.Fragment>); })}
    <div style={{ position: "absolute", left: 1540, top: 380, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Windows positive" v="5 of 6" o={e(90)} color={POS} />
      <Stat k="Average year" v="+9.8%" o={e(98)} />
    </div>
  </Wrap>);
};

// I · Radar profile
const RX = ["Return", "Sharpe", "Shallow drawdown", "Consistency", "Low turnover"];
export const Radar: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const cx = 620, cy = 590, R = 240, s = [0.78, 0.82, 0.88, 0.74, 0.6], b = [0.95, 0.45, 0.12, 0.4, 1];
  const pt = (k: number, v: number) => [cx + Math.sin((k / 5) * 2 * Math.PI) * R * v, cy - Math.cos((k / 5) * 2 * Math.PI) * R * v] as const;
  const poly = (vals: number[], p: number) => vals.map((v, k) => pt(k, v * p).join(",")).join(" ");
  const ps = lin(14, 60, EASE_INOUT), pb = lin(40, 80, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.75}>
    <Header title="Strategy vs. just holding" sub="Five things that matter, scored 0 – 10 · Bitcoin 2017 – 2026" pills={["Strategy", "Buy & hold"]} />
    <svg width={1300} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {[0.33, 0.66, 1].map((g) => <polygon key={g} points={poly([1, 1, 1, 1, 1], g)} fill="none" stroke="#fff" strokeOpacity={0.14} />)}
      {RX.map((_, k) => { const [x, y] = pt(k, 1); return <line key={k} x1={cx} y1={cy} x2={x} y2={y} stroke="#fff" strokeOpacity={0.12} />; })}
      <polygon points={poly(b, pb)} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="8 7" opacity={0.8 * pb} />
      <polygon points={poly(s, ps)} fill={C.peach} fillOpacity={0.28} stroke={C.peach} strokeWidth={3.5} />
      {RX.map((t, k) => { const [x, y] = pt(k, 1.2); return <text key={t} x={x} y={y + 8} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={24} opacity={e(4 + k * 3)}>{t}</text>; })}
    </svg>
    <Glass style={{ position: "absolute", left: 1180, top: 360, width: 580, padding: "18px 34px", ...DARKGLASS, opacity: e(50) }}>
      {RX.map((t, k) => <div key={t} style={{ display: "flex", justifyContent: "space-between", padding: "13px 0", borderTop: k ? "1px solid rgba(255,255,255,0.1)" : "none", opacity: e(56 + k * 4) }}><span style={{ ...T, fontSize: 23, color: C.text2 }}>{t}</span><span style={{ ...T, fontSize: 23, ...tabular }}><span style={{ color: C.peach }}>{(s[k] * 10).toFixed(1)}</span><span style={{ color: C.text2 }}> vs {(b[k] * 10).toFixed(1)}</span></span></div>)}
    </Glass>
  </Wrap>);
};

// J · Dumbbell comparison
const DB = [["Total return", "+1,840%", "+109%", 0.95, 0.42], ["Max drawdown", "−77%", "−10.7%", 0.12, 0.88], ["Sharpe ratio", "0.91", "1.42", 0.45, 0.78], ["Worst year", "−64%", "−6.2%", 0.1, 0.84], ["Time in market", "100%", "41%", 0.98, 0.4]] as const;
export const Dumbbell: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 560, W = 880;
  return (<Wrap bg={bg} prog={0.78}>
    <Header title="What you give up, what you get" sub="Buy & hold vs. the strategy · Bitcoin 2017 – 2026 · higher is better" pills={["Buy & hold", "Strategy"]} />
    {DB.map(([k, bv, sv, bp, sp], i) => { const top = 380 + i * 88, p = lin(10 + i * 8, 50 + i * 8, EASE_INOUT); const xb = L + W * (0.5 + (bp - 0.5) * p), xs = L + W * (0.5 + (sp - 0.5) * p); return (<React.Fragment key={k}>
      <div style={{ position: "absolute", left: 160, top: top - 4, ...T, fontSize: 28, opacity: e(4 + i * 4) }}>{k}</div>
      <div style={{ position: "absolute", left: L, top: top + 14, width: W, height: 2, background: "rgba(255,255,255,0.12)" }} />
      <div style={{ position: "absolute", left: Math.min(xb, xs), top: top + 11, width: Math.abs(xs - xb), height: 8, borderRadius: 4, background: "rgba(255,255,255,0.35)" }} />
      <div style={{ position: "absolute", left: xb - 13, top: top + 2, width: 26, height: 26, borderRadius: 13, background: "#fff" }} />
      <div style={{ position: "absolute", left: xs - 15, top, width: 30, height: 30, borderRadius: 15, background: C.peach, boxShadow: "0 0 0 8px rgba(242,211,190,0.2)" }} />
      <div style={{ position: "absolute", left: xb - 80, width: 160, textAlign: "center", top: top - 34, ...T, fontSize: 20, color: C.text2, opacity: lin(40 + i * 8, 55 + i * 8), ...tabular }}>{bv}</div>
      <div style={{ position: "absolute", left: xs - 80, width: 160, textAlign: "center", top: top + 38, ...T, fontSize: 22, color: C.peach, opacity: lin(44 + i * 8, 58 + i * 8), ...tabular }}>{sv}</div>
    </React.Fragment>); })}
    <div style={{ position: "absolute", left: 1520, top: 380, width: 260, opacity: e(90) }}><div style={{ ...T, fontWeight: 300, fontSize: 40, lineHeight: 1.15, letterSpacing: "-0.02em" }}>Less return. Far less pain.</div></div>
  </Wrap>);
};

// K · Multiple equity lines with end labels
const ML = [["Trend follower", 7578483, 0.43], ["Buy & hold", 1234567, 0.44], ["Breakout", 55555, 0.475], ["Mean reversion", 3101, 0.5]] as const;
export const MultiEquity: React.FC<P & { hi?: number }> = ({ bg = "mixHorizon", hi = 0 }) => {
  const { lin, e } = useBase();
  const W = 1220, H = 430, n = 160, p = lin(6, 90, EASE_INOUT);
  const cs = ML.map(([, s, d]) => smooth(sampleCurve(n, s, d), 3).map((v, i, a) => (v / a[0] - 1) * 100));
  const lo = Math.min(...cs.flat()), mx = Math.max(...cs.flat());
  const y = (v: number) => H - ((v - lo) / (mx - lo)) * H;
  return (<Wrap bg={bg} prog={0.36}>
    <Header title="Four ways to trade the same coin" sub="Cumulative return after costs · 2017 – 2026" pills={ML.map(([nm]) => nm).slice(0, 2)} />
    <svg width={W} height={H + 30} style={{ position: "absolute", left: 160, top: 350, overflow: "visible" }}>
      <defs><clipPath id="meC"><rect width={W * p} height={H + 60} y={-30} /></clipPath></defs>
      <line x1={0} x2={W} y1={y(0)} y2={y(0)} stroke="#fff" strokeOpacity={0.3} strokeDasharray="4 8" />
      <g clipPath="url(#meC)">{cs.map((c, k) => <path key={k} d={smoothPath(c.map((v, i) => [(i / (n - 1)) * W, y(v)] as const))} fill="none" stroke={k === hi ? C.peach : "#fff"} strokeOpacity={k === hi ? 1 : 0.4} strokeWidth={k === hi ? 4.5 : 2.5} />)}</g>
    </svg>
    {cs.map((c, k) => { const v = c[n - 1]; const top = 350 + y(v) - 16; return <div key={k} style={{ position: "absolute", left: 160 + W + 20, top, opacity: lin(84 + k * 3, 96 + k * 3), display: "flex", gap: 10, alignItems: "center" }}><Pill size={18} style={{ background: k === hi ? C.peach : "#fff" }}>{sgn(v, 0)}%</Pill><span style={{ ...T, fontSize: 21, color: k === hi ? C.text : C.text2 }}>{ML[k][0]}</span></div>; })}
  </Wrap>);
};

// L · Order book depth chart
export const DepthChart: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const W = 1240, H = 400, mid = W / 2, gap = 34, r = rng(99);
  let cb = 0, ca = 0; const bids: [number, number][] = [], asks: [number, number][] = [];
  for (let k = 0; k <= 40; k++) { cb += 0.6 + r() * 1.6 + k * 0.05; ca += 0.6 + r() * 1.6 + k * 0.05; bids.push([mid - gap / 2 - k * 14.5, cb]); asks.push([mid + gap / 2 + k * 14.5, ca]); }
  const mx = Math.max(cb, ca), y = (v: number) => H - (v / mx) * H * lin(8, 60, EASE_INOUT);
  const step = (pts: [number, number][]) => `M${pts[0][0]},${H} ` + pts.map(([x, v], i) => `L${x},${y(i ? pts[i - 1][1] : 0)} L${x},${y(v)}`).join(" ") + ` L${pts[pts.length - 1][0]},${H} Z`;
  return (<Wrap bg={bg} prog={0.15}>
    <Header title="The fee nobody shows you" sub="BTCUSD order book · every market order crosses the spread" pills={["Spread", "Depth"]} />
    <svg width={W} height={H + 40} style={{ position: "absolute", left: 160, top: 360, overflow: "visible" }}>
      <path d={step(bids)} fill={POS} fillOpacity={0.3} stroke={POS} strokeWidth={2.5} />
      <path d={step(asks)} fill={NEG} fillOpacity={0.3} stroke={NEG} strokeWidth={2.5} />
      <line x1={mid} x2={mid} y1={-20} y2={H} stroke="#fff" strokeDasharray="5 7" strokeOpacity={0.6 * e(40)} />
      <text x={mid - gap / 2 - 300} y={H + 34} fill={C.text2} fontFamily={display} fontSize={20}>Buyers waiting</text><text x={mid + gap / 2 + 160} y={H + 34} fill={C.text2} fontFamily={display} fontSize={20}>Sellers waiting</text>
    </svg>
    <div style={{ position: "absolute", left: 160 + mid - 130, top: 300, opacity: e(44) }}><Pill size={22}>Spread · 0.04% per trade</Pill></div>
    <div style={{ position: "absolute", left: 1520, top: 380, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Trades per year · 1-min" v="2,900" o={e(60)} />
      <Stat k="Spread paid per year" v="−116%" o={e(68)} color={NEG} />
      <Stat k="Trades per year · 1h" v="64" o={e(76)} />
    </div>
  </Wrap>);
};

// M · Risk vs return bubbles
const BB = [["Trend EMA", 10.7, 22.7, 581, 1], ["Buy & hold", 77, 38, 1, 0], ["Breakout", 24.8, 6, 210, 0], ["RSI 2", 31.2, -4, 1900, 0], ["MACD", 38, 2, 640, 0], ["Bollinger fade", 28, -1, 820, 0], ["Weekly momentum", 18, 12, 120, 0], ["1-min EMA", 52, -18, 9000, 0]] as const;
export const Bubbles: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const L = 260, W = 1150, H = 430, TOP = 350;
  const x = (dd: number) => L + (dd / 80) * W, y = (c: number) => TOP + H - ((c + 20) / 60) * H;
  return (<Wrap bg={bg} prog={0.66}>
    <Header title="Risk against reward" sub="Annual return vs. worst drawdown · bubble size = number of trades" pills={["8 strategies"]} />
    <div style={{ position: "absolute", left: L, top: TOP, width: (25 / 80) * W, height: y(10) - TOP, borderRadius: 24, background: "rgba(242,211,190,0.12)", border: "1px dashed rgba(242,211,190,0.5)", opacity: e(60) }}><div style={{ ...T, fontSize: 20, color: C.peach, padding: "12px 16px" }}>Where you want to be</div></div>
    <svg width={1700} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <line x1={L} x2={L + W} y1={y(0)} y2={y(0)} stroke="#fff" strokeOpacity={0.3} strokeDasharray="4 8" />
      <line x1={L} x2={L} y1={TOP} y2={TOP + H} stroke="#fff" strokeOpacity={0.2} />
      {[0, 20, 40, 60, 80].map((t) => <text key={t} x={x(t)} y={TOP + H + 34} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={18}>−{t}%</text>)}
      {[-20, 0, 20, 40].map((t) => <text key={t} x={L - 18} y={y(t) + 6} textAnchor="end" fill={C.text2} fontFamily={display} fontSize={18}>{t > 0 ? "+" : ""}{t}%</text>)}
      {BB.map(([n, dd, c, tr, win], k) => { const p = e(10 + k * 6); const rr = (10 + Math.sqrt(tr) * 0.32) * p; return <g key={n}><circle cx={x(dd)} cy={y(c)} r={rr} fill={win ? C.peach : c < 0 ? NEG : "#fff"} fillOpacity={win ? 0.9 : 0.35} stroke={win ? "#fff" : "none"} strokeWidth={2} />
        <text x={x(dd) + rr + 10} y={y(c) + 7} fill="#fff" fontFamily={display} fontSize={20} opacity={lin(30 + k * 6, 45 + k * 6)}>{n}</text></g>; })}
    </svg>
    <div style={{ position: "absolute", left: 1560, top: 360, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Return per unit of pain" v="2.1×" o={e(80)} color={C.peach} />
      <Stat k="Buy & hold" v="0.5×" o={e(88)} />
    </div>
  </Wrap>);
};

// N · Dense KPI grid (8 tiles)
const KG = [["Net return", 109, "+", "%", 0, POS], ["CAGR", 22.7, "+", "%", 1, null], ["Sharpe", 1.42, "", "", 2, null], ["Sortino", 2.08, "", "", 2, null], ["Max drawdown", 10.7, "−", "%", 1, NEG], ["Win rate", 41, "", "%", 0, null], ["Profit factor", 1.62, "", "", 2, null], ["Trades", 581, "", "", 0, null]] as const;
export const KPIGrid: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  return (<Wrap bg={bg} prog={0.82}>
    <Header title="The full report card" sub="Bitcoin hourly · 2017 – 2026 · after fees, slippage and funding" pills={["581 trades", "Out-of-sample 2025 – 2026"]} />
    {KG.map(([k, v, pre, suf, dec, col], i) => { const o = e(6 + i * 4), c = lin(6 + i * 4, 50 + i * 4, EASE_INOUT); const cx = i % 4, cy = Math.floor(i / 4); const s = smooth(sampleCurve(40, 100 + i * 37, 0.46), 2), lo = Math.min(...s), hi = Math.max(...s); return (
      <Glass key={k} style={{ position: "absolute", left: 160 + cx * 408, top: 330 + cy * 236, width: 384, height: 212, padding: "24px 28px", ...DARKGLASS, opacity: o, transform: `translateY(${(1 - o) * 24}px)` }}>
        <div style={{ ...T, fontSize: 22, color: C.text2 }}>{k}</div>
        <div style={{ ...T, fontWeight: 300, fontSize: 70, letterSpacing: "-0.04em", color: col ?? C.text, ...tabular }}>{pre}{fmt(Number(v) * c, dec)}{suf}</div>
        <svg width={328} height={40} style={{ position: "absolute", left: 28, bottom: 20, overflow: "visible" }}><path d={smoothPath(s.map((q, j) => [(j / 39) * 328 * c, 40 - ((q - lo) / (hi - lo)) * 40] as const))} fill="none" stroke={col ?? "rgba(255,255,255,0.55)"} strokeWidth={2} /></svg>
      </Glass>); })}
  </Wrap>);
};

// O · Price with signals + synchronized equity panel
export const DualPanel: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const n = 140, W = 1300, H1 = 260, H2 = 150, T1 = 330, T2 = T1 + H1 + 60;
  const pr = smooth(sampleCurve(n, 24681357, 0.47), 2), lo = Math.min(...pr), hi = Math.max(...pr);
  const sig = [12, 34, 51, 77, 96, 118]; let pos = 0, eq = 100; const eqs = pr.map((v, i) => { if (i) eq *= 1 + (pos ? (v / pr[i - 1] - 1) : 0); if (sig.includes(i)) pos = 1 - pos; return eq; });
  const elo = Math.min(...eqs), ehi = Math.max(...eqs), x = (i: number) => (i / (n - 1)) * W, p = lin(6, 100, EASE_INOUT), head = p * W;
  return (<Wrap bg={bg} prog={0.4}>
    <Header title="Signals on top, money below" sub="ETHUSD · daily · each triangle is a trade the rule took" pills={["6 trades", "Long only"]} />
    <svg width={W + 60} height={T2 - T1 + H2 + 20} style={{ position: "absolute", left: 160, top: T1, overflow: "visible" }}>
      <defs><clipPath id="dpC"><rect width={head} height={1000} y={-30} /></clipPath></defs>
      <g clipPath="url(#dpC)">
        <path d={smoothPath(pr.map((v, i) => [x(i), H1 - ((v - lo) / (hi - lo)) * H1] as const))} fill="none" stroke="#fff" strokeWidth={3} />
        <path d={smoothPath(eqs.map((v, i) => [x(i), T2 - T1 + H2 - ((v - elo) / (ehi - elo)) * H2] as const))} fill="none" stroke={C.peach} strokeWidth={3.5} />
      </g>
      <rect x={0} y={T2 - T1 - 16} width={W} height={H2 + 32} rx={14} fill="rgba(4,9,13,0.25)" stroke="rgba(255,255,255,0.08)" />
      {sig.map((i, k) => { const yy = H1 - ((pr[i] - lo) / (hi - lo)) * H1; const buy = k % 2 === 0; const o = x(i) < head ? 1 : 0; return <path key={i} opacity={o} d={buy ? `M${x(i) - 12},${yy + 30} l24,0 l-12,-18 z` : `M${x(i) - 12},${yy - 30} l24,0 l-12,18 z`} fill={buy ? POS : NEG} />; })}
      <line x1={head} x2={head} y1={-10} y2={T2 - T1 + H2 + 16} stroke="#fff" strokeOpacity={f < 100 ? 0.35 : 0} />
      <text x={6} y={T2 - T1 - 26} fill={C.text2} fontFamily={display} fontSize={20}>Account</text>
    </svg>
    <div style={{ position: "absolute", left: 1540, top: 340, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Price" v={`${sgn((pr[n - 1] / pr[0] - 1) * 100, 0)}%`} o={e(60)} />
      <Stat k="Account" v={`${sgn((eqs[n - 1] / 100 - 1) * 100, 0)}%`} o={e(68)} color={C.peach} />
      <Stat k="Days invested" v="47%" o={e(76)} />
    </div>
  </Wrap>);
};

// P · Stacked exposure over time
export const Exposure: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const n = 120, r = rng(4321), W = 1300, H = 400; let a = 0.5, b = 0.2;
  const rows = Array.from({ length: n }, () => { a = Math.min(0.9, Math.max(0.05, a + (r() - 0.5) * 0.12)); b = Math.min(0.6, Math.max(0, b + (r() - 0.5) * 0.1)); const s = Math.min(b, 1 - a); return [a, s, 1 - a - s]; });
  const sm = [0, 1, 2].map((k) => smooth(rows.map((q) => q[k]), 3));
  const x = (i: number) => (i / (n - 1)) * W, p = lin(6, 90, EASE_INOUT);
  const band = (fromK: number) => { const top = sm[0].map((_, i) => sm.slice(0, fromK + 1).reduce((s, q) => s + q[i], 0)); const bot = sm[0].map((_, i) => sm.slice(0, fromK).reduce((s, q) => s + q[i], 0)); return `M${top.map((v, i) => `${x(i)},${H - v * H}`).join(" L")} L${bot.map((v, i) => `${x(i)},${H - v * H}`).reverse().join(" L")} Z`; };
  return (<Wrap bg={bg} prog={0.5}>
    <Header title="Where the money sits" sub="Share of capital long, short and in cash · 2017 – 2026" pills={["Long", "Short", "Cash"]} />
    <svg width={W + 60} height={H + 50} style={{ position: "absolute", left: 160, top: 350, overflow: "visible" }}>
      <defs><clipPath id="exC"><rect width={W * p} height={H + 20} y={-10} /></clipPath></defs>
      <g clipPath="url(#exC)"><path d={band(0)} fill={POS} fillOpacity={0.75} /><path d={band(1)} fill={NEG} fillOpacity={0.75} /><path d={band(2)} fill="#fff" fillOpacity={0.14} /></g>
      {["2017", "2019", "2021", "2023", "2025"].map((t, i) => <text key={t} x={(i / 4) * W} y={H + 36} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={18}>{t}</text>)}
      {[0, 50, 100].map((t) => <text key={t} x={W + 16} y={H - (t / 100) * H + 6} fill={C.text2} fontFamily={display} fontSize={18}>{t}%</text>)}
    </svg>
    <div style={{ position: "absolute", left: 1560, top: 360, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Average long" v="51%" o={e(60)} color={POS} />
      <Stat k="Average short" v="14%" o={e(68)} color={NEG} />
      <Stat k="Average cash" v="35%" o={e(76)} />
    </div>
  </Wrap>);
};

// Q · Quote and verdict
export const QuoteVerdict: React.FC<P & { quote?: string; src?: string; result?: string; verdict?: string }> = ({ bg = "mixHorizon", quote = "This strategy wins 90% of the time.", src = "Trading course landing page, 2025", result = "41%", verdict = "Measured win rate · 581 trades" }) => {
  const { lin, e } = useBase();
  const v = lin(66, 90);
  return (<Wrap bg={bg} prog={0.05}>
    <div style={{ position: "absolute", left: 160, top: 170, opacity: e(0) }}><Pill>The claim</Pill></div>
    <div style={{ position: "absolute", left: 160, top: 250, width: 1500 }}>
      <div style={{ ...T, fontWeight: 300, fontSize: 104, letterSpacing: "-0.045em", lineHeight: 1.05, opacity: e(4) * (1 - 0.45 * v), filter: e(4) < 0.99 ? `blur(${(1 - e(4)) * 12}px)` : undefined }}>“{quote}”</div>
      <div style={{ ...T, fontSize: 28, color: C.text2, marginTop: 22, opacity: e(14) }}>— {src}</div>
    </div>
    <div style={{ position: "absolute", left: 160, top: 560, display: "flex", alignItems: "center", gap: 40, opacity: v, transform: `translateY(${(1 - v) * 30}px)` }}>
      <Pill size={26} style={{ padding: "14px 30px" }}>Tested · 9 years of data</Pill>
      <div style={{ ...T, fontWeight: 300, fontSize: 160, letterSpacing: "-0.055em", color: NEG, ...tabular }}>{result}</div>
      <div style={{ ...T, fontSize: 30, color: C.text2, maxWidth: 420 }}>{verdict}</div>
    </div>
  </Wrap>);
};

// R · Cost vs trading frequency
export const FeeCurve: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const W = 1240, H = 400, L = 260, TOP = 360, r = rng(5150);
  const lx = (t: number) => (Math.log10(t) - 1) / (Math.log10(10000) - 1);
  const pts = Array.from({ length: 34 }, () => { const t = Math.pow(10, 1 + r() * 2.9); const ret = 28 - 15 * Math.log10(t) + (r() - 0.5) * 22; return [t, ret] as const; });
  const x = (t: number) => L + lx(t) * W, y = (v: number) => TOP + H - ((v + 40) / 80) * H;
  const fit = Array.from({ length: 50 }, (_, k) => { const t = Math.pow(10, 1 + (k / 49) * 3); return [x(t), y(28 - 15 * Math.log10(t))] as const; });
  return (<Wrap bg={bg} prog={0.18}>
    <Header title="The more you trade, the less you keep" sub="34 YouTube strategies · net annual return vs. trades per year (log scale)" pills={["After fees", "After slippage"]} />
    <div style={{ position: "absolute", left: L, top: y(0), width: W, height: TOP + H - y(0), background: "linear-gradient(180deg, rgba(255,155,143,0.06), rgba(255,155,143,0.2))", borderRadius: 12, opacity: e(40) }} />
    <svg width={1800} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs><clipPath id="fcC"><rect x={L} width={W * lin(40, 100, EASE_INOUT)} height={900} /></clipPath></defs>
      <line x1={L} x2={L + W} y1={y(0)} y2={y(0)} stroke="#fff" strokeOpacity={0.4} strokeDasharray="5 8" />
      {[10, 100, 1000, 10000].map((t) => <text key={t} x={x(t)} y={TOP + H + 34} textAnchor="middle" fill={C.text2} fontFamily={display} fontSize={18}>{fmt(t)}</text>)}
      {[-40, -20, 0, 20, 40].map((t) => <text key={t} x={L - 16} y={y(t) + 6} textAnchor="end" fill={C.text2} fontFamily={display} fontSize={18}>{t > 0 ? "+" : ""}{t}%</text>)}
      {pts.map(([t, v], k) => { const o = e(6 + k * 1.5); return <circle key={k} cx={x(t)} cy={y(Math.max(-40, Math.min(40, v)))} r={10 * o} fill={v >= 0 ? POS : NEG} fillOpacity={0.85} />; })}
      <path clipPath="url(#fcC)" d={smoothPath(fit)} fill="none" stroke="#fff" strokeWidth={4} />
    </svg>
    <div style={{ position: "absolute", left: x(800) - 40, top: y(16), opacity: e(90) }}><Pill size={20}>Above ~800 trades / year, nothing survived</Pill></div>
  </Wrap>);
};

// T · Candles + volume profile
export const VolumeProfile: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const cs = genCandles(70, 8080, (i) => (i < 30 ? 0.03 : i < 50 ? -0.02 : 0.01)), W = 1120, H = 430, L = 160, TOP = 340;
  const mn = Math.min(...cs.map((c) => c.lo)), mx = Math.max(...cs.map((c) => c.hi)), cw = W / cs.length, y = (v: number) => H - ((v - mn) / (mx - mn)) * H;
  const NB = 22, bins = Array(NB).fill(0); cs.forEach((c) => { const b = Math.min(NB - 1, Math.floor(((c.c - mn) / (mx - mn)) * NB)); bins[b] += c.v; if (b > 0) bins[b - 1] += c.v * 0.4; if (b < NB - 1) bins[b + 1] += c.v * 0.4; });
  const bm = Math.max(...bins), poc = bins.indexOf(bm), bh = H / NB, pocY = H - (poc + 0.5) * bh;
  return (<Wrap bg={bg} prog={0.64}>
    <Header title="Where everyone traded" sub="SOLUSD · 4-hour candles · volume at each price" pills={["Volume profile", "Point of control"]} />
    <svg width={W + 420} height={H + 20} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      {cs.map((c, i) => <Candle key={i} c={c} i={i} cw={cw} y={y} p={lin(4 + i * 0.8, 10 + i * 0.8)} />)}
      {bins.map((b, k) => { const p = lin(50 + k * 1.2, 75 + k * 1.2, EASE_INOUT); return <rect key={k} x={W + 40} y={H - (k + 1) * bh + 2} width={(b / bm) * 300 * p} height={bh - 4} rx={4} fill={k === poc ? C.peach : "#fff"} fillOpacity={k === poc ? 0.95 : 0.25} />; })}
      <line x1={0} x2={W + 360} y1={pocY} y2={pocY} stroke={C.peach} strokeDasharray="6 8" opacity={lin(85, 100)} />
    </svg>
    <div style={{ position: "absolute", left: L + W + 40, top: TOP + pocY - 54, opacity: e(92) }}><Pill size={20}>Point of control</Pill></div>
  </Wrap>);
};

// U · Position tool: entry, stop, target boxes
export const PositionTool: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const cs = genCandles(66, 6060, (i) => (i < 38 ? -0.004 : 0.06)), W = 1280, H = 430, L = 160, TOP = 340, E = 38;
  const entry = cs[E].c, stop = entry * 0.98, tgt = entry * 1.06;
  const mn = Math.min(stop * 0.995, ...cs.map((c) => c.lo)), mx = Math.max(tgt * 1.005, ...cs.map((c) => c.hi)), cw = W / cs.length, y = (v: number) => H - ((v - mn) / (mx - mn)) * H;
  const box = lin(46, 64, EASE_INOUT), x0 = E * cw + cw / 2, bw = (cs.length - E) * cw * box;
  const rev = (i: number) => (i <= E ? lin(4 + i * 0.9, 10 + i * 0.9) : lin(64 + (i - E) * 2, 70 + (i - E) * 2));
  return (<Wrap bg={bg} prog={0.68}>
    <Header title="Risk 1 to make 3" sub="BTCUSD · 1-hour candles · stop and target fixed before entry" pills={["Long", "R : R 3.0"]} />
    <svg width={W + 60} height={H + 20} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <rect x={x0} y={y(tgt)} width={bw} height={y(entry) - y(tgt)} fill={POS} fillOpacity={0.18} stroke={POS} strokeOpacity={0.6} />
      <rect x={x0} y={y(entry)} width={bw} height={y(stop) - y(entry)} fill={NEG} fillOpacity={0.2} stroke={NEG} strokeOpacity={0.6} />
      <line x1={x0} x2={x0 + bw} y1={y(entry)} y2={y(entry)} stroke="#fff" strokeWidth={2} />
      {cs.map((c, i) => <Candle key={i} c={c} i={i} cw={cw} y={y} p={rev(i)} />)}
    </svg>
    <div style={{ position: "absolute", left: L + x0 + bw + 16, top: TOP + y(tgt) - 18, opacity: box }}><Pill size={20} style={{ background: POS }}>Target +6.0%</Pill></div>
    <div style={{ position: "absolute", left: L + x0 + bw + 16, top: TOP + y(entry) - 18, opacity: box }}><Pill size={20}>Entry {fmt(entry * 680)}</Pill></div>
    <div style={{ position: "absolute", left: L + x0 + bw + 16, top: TOP + y(stop) - 18, opacity: box }}><Pill size={20} style={{ background: NEG }}>Stop −2.0%</Pill></div>
    <div style={{ position: "absolute", left: L + x0 + 20, top: TOP + y(tgt) + 14, opacity: e(140), ...T, fontWeight: 300, fontSize: 48, color: POS, letterSpacing: "-0.03em" }}>Target hit</div>
  </Wrap>);
};
