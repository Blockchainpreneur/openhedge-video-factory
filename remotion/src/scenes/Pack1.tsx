import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Bg, BgMode } from "../style/Bg";
import { C, display, tabular, EASE, POS, NEG } from "../style/tokens";
import { Pill, Glass, Header, Progress } from "../style/ui";
import { enter, exit, clamp, sampleCurve, smooth, smoothPath, fmt } from "./common";

type P = { bg?: BgMode };
const useBase = () => { const f = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig(); return { f, fps, d: durationInFrames, e: (x: number) => enter(f, fps, x), lin: (a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: EASE }) }; };
const Wrap: React.FC<{ bg: BgMode; children: React.ReactNode; prog?: number }> = ({ bg, children, prog = 0.5 }) => { const { f, d } = useBase(); return <Bg mode={bg}><div style={{ position: "absolute", inset: 0, opacity: exit(f, d) }}>{children}</div><Progress from={prog} to={prog + 0.02} /></Bg>; };
const T: React.CSSProperties = { fontFamily: display, color: C.text };

// 11 · Year-by-year bars
export const YearBars: React.FC<P> = ({ bg = "neg" }) => {
  const { lin, e } = useBase();
  const ys = [["2018", 9.8], ["2019", 14.8], ["2020", 40.1], ["2021", 37.8], ["2022", -6.2], ["2023", 32.7], ["2024", 21.4], ["2025", 12.9]] as const;
  const mx = 42, H = 460;
  return (<Wrap bg={bg} prog={0.4}>
    <Header title="Year by year" sub="Net return per calendar year · 1 contract · after costs" pills={["7 of 8 years positive"]} />
    <div style={{ position: "absolute", left: 160, right: 160, top: 360, height: H + 60, display: "flex", alignItems: "flex-end", gap: 34 }}>
      {ys.map(([y, v], i) => { const p = lin(10 + i * 5, 40 + i * 5); const h = (Math.abs(v) / mx) * (H - 80) * p; return (
        <div key={y} style={{ flex: 1, position: "relative", height: H }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: v >= 0 ? 130 : 130 - h, height: h, borderRadius: 18, background: v >= 0 ? `linear-gradient(180deg, ${POS}, rgba(166,235,197,0.55))` : `linear-gradient(0deg, ${NEG}, rgba(255,155,143,0.55))` }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: v >= 0 ? 130 + h + 12 : 130 - h - 48, textAlign: "center", opacity: p }}><Pill size={20}>{v > 0 ? "+" : "−"}{Math.abs(v).toFixed(1)}%</Pill></div>
          <div style={{ ...T, position: "absolute", left: 0, right: 0, bottom: -46, textAlign: "center", fontSize: 24, color: C.text2, ...tabular, opacity: e(8) }}>{y}</div>
        </div>); })}
    </div>
    <div style={{ position: "absolute", left: 160, right: 160, top: 360 + H - 130, height: 1.5, background: "rgba(255,255,255,0.35)" }} />
  </Wrap>);
};

// 12 · Histogram of random twins vs the real strategy
export const Histogram: React.FC<P> = ({ bg = "neg" }) => {
  const { lin, e } = useBase();
  const bins = Array.from({ length: 34 }, (_, i) => { const x = (i - 16) / 6; return Math.exp(-x * x / 2) * (0.85 + 0.3 * Math.abs(Math.sin(i * 12.9898))); });
  const W = 1300, H = 440, bw = W / bins.length, real = 30;
  const m = lin(60, 80);
  return (<Wrap bg={bg} prog={0.47}>
    <Header title="Random does as well? Then there is no edge" sub="Average return of 200 random twin sets vs. the real strategy" pills={["200 random sets", "Same volatility"]} />
    <svg width={W + 200} height={H + 80} style={{ position: "absolute", left: 160, top: 400, overflow: "visible" }}>
      {bins.map((b, i) => { const p = lin(8 + i * 1.2, 28 + i * 1.2); const h = b * H * p; return <rect key={i} x={i * bw + 3} y={H - h} width={bw - 6} height={h} rx={6} fill={C.peach} opacity={0.85} />; })}
      <line x1={0} x2={W} y1={H} y2={H} stroke="rgba(255,255,255,0.4)" />
      <line x1={real * bw + bw / 2} x2={real * bw + bw / 2} y1={H} y2={H - (H + 30) * m} stroke={POS} strokeWidth={4} strokeLinecap="round" />
      {["−0.6%", "−0.3%", "0%", "+0.3%", "+0.6%"].map((t, i) => <text key={t} x={(i / 4) * W} y={H + 44} fill={C.text2} fontFamily={display} fontSize={22} textAnchor="middle">{t}</text>)}
    </svg>
    <div style={{ position: "absolute", left: 160 + real * bw - 120, top: 340, opacity: m, transform: `translateY(${(1 - m) * 12}px)` }}><Pill size={22}>Real strategy +0.51%</Pill></div>
    <div style={{ position: "absolute", left: 160, top: 920, opacity: e(70) }}><Pill size={20}>Beats 198 of 200 random twins</Pill></div>
  </Wrap>);
};

// 13 · Scatter + correlation
export const Scatter: React.FC<P> = ({ bg = "neg" }) => {
  const { f, lin } = useBase();
  let s = 77; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pts = Array.from({ length: 420 }, () => { const x = (rnd() + rnd() + rnd() - 1.5) * 1.3, y = (rnd() + rnd() + rnd() - 1.5) * 1.1 - x * 0.03; return [x, y] as const; });
  const W = 900, H = 560, cx = 160 + W / 2;
  const c = interpolate(f, [40, 70], [0, -0.04], { ...clamp, easing: EASE });
  return (<Wrap bg={bg} prog={0.52}>
    <Header title="Objection: it's just the market going up" sub="Every trading day 2020 – 2026 · strategy vs. Nasdaq day" />
    <svg width={W} height={H} style={{ position: "absolute", left: 160, top: 380, overflow: "visible" }}>
      <line x1={W / 2} x2={W / 2} y1={0} y2={H} stroke="rgba(255,255,255,0.3)" /><line x1={0} x2={W} y1={H / 2} y2={H / 2} stroke="rgba(255,255,255,0.3)" />
      {pts.map(([x, y], i) => { const o = lin(5 + (i / pts.length) * 40, 12 + (i / pts.length) * 40); return <circle key={i} cx={W / 2 + x * 170} cy={H / 2 - y * 170} r={4.5} fill={x < 0 ? C.peach : "#9FC9D6"} opacity={o * 0.85} />; })}
    </svg>
    <div style={{ position: "absolute", left: cx + W / 2 + 120, top: 420 }}>
      <div style={{ ...T, fontSize: 26, color: C.text2 }}>Correlation</div>
      <div style={{ ...T, fontWeight: 300, fontSize: 140, letterSpacing: "-0.05em", ...tabular }}>{c < 0 ? "−" : ""}{Math.abs(c).toFixed(2)}</div>
      <div style={{ opacity: lin(70, 85) }}><Pill>Basically zero</Pill></div>
      <div style={{ ...T, fontSize: 26, color: C.text2, marginTop: 50 }}>On Nasdaq down days</div>
      <div style={{ ...T, fontWeight: 300, fontSize: 72, color: POS, ...tabular }}>+${fmt(8536 * lin(50, 80))}</div>
    </div>
  </Wrap>);
};

// 14 · Parameter heatmap
export const Heatmap: React.FC<P> = ({ bg = "neg" }) => {
  const { lin, e } = useBase();
  const rows = ["7-day", "10-day", "14-day", "20-day", "30-day"], cols = ["15 min", "30 min", "60 min", "2 hours"];
  const v = [[4.1, 6.7, 7.5, 5.2], [3.8, 6.3, 6.1, 4.9], [4.4, 6.8, 8.8, 5.6], [3.2, 6.0, 7.7, 4.1], [2.9, 6.0, 6.9, 3.8]];
  const hi = lin(85, 100);
  return (<Wrap bg={bg} prog={0.56}>
    <Header title="Lucky settings? Every combination" sub="Points per trade after costs · lookback × check interval" pills={["20 combinations", "All positive"]} />
    <div style={{ position: "absolute", left: 160, top: 380 }}>
      <div style={{ display: "flex", marginLeft: 200, gap: 14, marginBottom: 14 }}>{cols.map((c) => <div key={c} style={{ ...T, width: 230, textAlign: "center", fontSize: 22, color: C.text2 }}>{c}</div>)}</div>
      {rows.map((r, i) => (<div key={r} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
        <div style={{ ...T, width: 186, fontSize: 24, color: C.text2 }}>{r} lookback</div>
        {v[i].map((x, j) => { const p = e(8 + (i + j) * 3); const a = 0.15 + (x / 9) * 0.65; const sel = i === 2 && j === 2; return (
          <div key={j} style={{ width: 230, height: 92, borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", background: `rgba(166,235,197,${a * p})`, border: sel ? `3px solid rgba(255,255,255,${hi})` : "1px solid rgba(255,255,255,0.14)", transform: `scale(${0.9 + 0.1 * p + (sel ? 0.05 * hi : 0)})`, opacity: p }}>
            <span style={{ ...T, fontWeight: 400, fontSize: 40, ...tabular }}>+{x.toFixed(1)}</span></div>); })}
      </div>))}
    </div>
    <div style={{ position: "absolute", left: 160 + 200 + 4 * 244 + 24, top: 380 + 38 + 2 * 106 + 22, opacity: hi }}><Pill>Paper's setting</Pill></div>
  </Wrap>);
};

// 15 · Funnel 131 -> 7,122 -> 100
export const Funnel: React.FC<P> = ({ bg = "light" }) => {
  const { lin, e } = useBase();
  const st = [[131, "search terms on YouTube"], [7122, "videos, sorted by views"], [100, "with rules you can code"]] as const;
  return (<Wrap bg={bg} prog={0.06}>
    <Header title="How the 100 were picked" sub="Decided before a single backtest" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", alignItems: "center", gap: 60 }}>
      {st.map(([n, l], i) => { const d = 10 + i * 22, p = e(d); return (<React.Fragment key={i}>
        {i > 0 && <div style={{ ...T, fontSize: 80, fontWeight: 300, opacity: p, color: C.text2 }}>→</div>}
        <div style={{ textAlign: "center", opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
          <div style={{ ...T, fontWeight: 300, fontSize: 170, letterSpacing: "-0.05em", color: i === 2 ? C.peach : C.text, ...tabular }}>{fmt(n * lin(d, d + 22))}</div>
          <div style={{ ...T, fontSize: 30, color: C.text2 }}>{l}</div></div></React.Fragment>); })}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center", gap: 16, opacity: e(80) }}><Pill size={24}>✓ An entry you can code</Pill><Pill size={24}>✓ An exit you can code</Pill><Pill size={24}>✓ Real costs</Pill></div>
  </Wrap>);
};

// 16 · Tier list
export const TierList: React.FC<P> = ({ bg = "neg" }) => {
  const { e } = useBase();
  const tiers = [["S", "#F2C46B", []], ["A", POS, ["Fade 8% gap-ups", "Fade volume drops"]], ["B", "#8FB7F2", ["MACD", "Ichimoku", "Supertrend", "Bollinger", "RSI"]], ["C", "#C9C9D1", ["Golden cross", "Donchian", "52-week high", "Parabolic SAR"]], ["F", NEG, ["Gap & go", "Buy after ATR drop"]]] as const;
  let k = 0;
  return (<Wrap bg={bg} prog={0.9}>
    <Header title="Do trading indicators work?" sub="362 signals · 48 million trades vs. a random stock" />
    <div style={{ position: "absolute", left: 160, right: 160, top: 330 }}>
      {tiers.map(([t, col, chips], i) => (<div key={t} style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 16, opacity: e(6 + i * 4) }}>
        <div style={{ width: 96, height: 96, borderRadius: 26, background: col, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 400, fontSize: 50, color: "#0A0A0A", textShadow: "none" }}>{t}</div>
        <Glass r={26} style={{ flex: 1, height: 96, display: "flex", alignItems: "center", gap: 12, padding: "0 24px" }}>
          {chips.length === 0 && <span style={{ ...T, fontSize: 28, color: C.text2 }}>Empty</span>}
          {chips.map((c) => { const p = e(30 + k++ * 4); return <Pill key={c} size={22} o={p} style={{ transform: `translateY(${(1 - p) * -20}px)` }}>{c}</Pill>; })}
        </Glass></div>))}
    </div>
  </Wrap>);
};

// 17 · Quality checklist
export const Checklist: React.FC<P> = ({ bg = "neg" }) => {
  const { e } = useBase();
  const items = [["Formulas vs. open-source library", "match to the 7th decimal place", true], ["Signal at the close, trade at the next open", "no same-day information", true], ["History cut on a random day", "362 signals recalculated", true], ["162,900 checks", "0 differences", true], ["Version that peeks at tomorrow", "caught on 321 of 362 signals", false]] as const;
  return (<Wrap bg={bg} prog={0.12}>
    <Header title="Quality checks before any result" sub="Run on every signal, every time" />
    <div style={{ position: "absolute", left: 160, top: 340, width: 1100 }}>
      {items.map(([a, b, ok], i) => { const p = e(10 + i * 12); return (
        <div key={a} style={{ display: "flex", alignItems: "center", gap: 28, padding: "20px 0", opacity: p, transform: `translateX(${(1 - p) * 30}px)` }}>
          <div style={{ width: 60, height: 60, borderRadius: 30, background: ok ? POS : NEG, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, color: "#0A0A0A", textShadow: "none", fontFamily: display, fontWeight: 600, transform: `scale(${p})` }}>{ok ? "✓" : "!"}</div>
          <div><div style={{ ...T, fontWeight: 400, fontSize: 38 }}>{a}</div><div style={{ ...T, fontSize: 24, color: C.text2 }}>{b}</div></div></div>); })}
    </div>
    <div style={{ position: "absolute", right: 160, top: 420, opacity: e(75) }}><Glass style={{ padding: "36px 44px", width: 380 }}><div style={{ ...T, fontSize: 24, color: C.text2 }}>Checks passed</div><div style={{ ...T, fontWeight: 300, fontSize: 110, letterSpacing: "-0.04em", ...tabular }}>4 of 5</div><Pill>Leak caught & fixed</Pill></Glass></div>
  </Wrap>);
};

// 18 · Versus (A ≈ B)
export const Versus: React.FC<P> = ({ bg = "splitV" }) => {
  const { e } = useBase();
  const card = (k: string, t: string, list: string[], d: number) => (<Glass style={{ width: 620, padding: "44px 48px", opacity: e(d), transform: `translateY(${(1 - e(d)) * 40}px)` }}>
    <Pill size={20}>{k}</Pill><div style={{ ...T, fontWeight: 400, fontSize: 58, letterSpacing: "-0.03em", marginTop: 22 }}>{t}</div>
    {list.map((l, i) => <div key={l} style={{ ...T, fontSize: 28, color: C.text2, marginTop: 12, opacity: e(d + 10 + i * 4) }}>· {l}</div>)}</Glass>);
  return (<Wrap bg={bg} prog={0.18}>
    <Header title="The opponent: a random twin" sub="For every signal, a random stock with the same volatility" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", alignItems: "center", gap: 70 }}>
      {card("The indicator", "Buys the stock it picked", ["same day", "next open", "held two weeks"], 8)}
      <div style={{ ...T, fontWeight: 300, fontSize: 160, opacity: e(30) }}>≈</div>
      {card("The random twin", "Buys a random stock", ["same day", "about as volatile", "held two weeks"], 18)}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: e(70) }}><Pill size={26}>Picks beat random → the indicator knows something</Pill></div>
  </Wrap>);
};
