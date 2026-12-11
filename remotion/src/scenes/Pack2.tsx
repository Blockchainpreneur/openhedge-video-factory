import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Bg, BgMode } from "../style/Bg";
import { C, display, tabular, EASE, EASE_INOUT, POS, NEG } from "../style/tokens";
import { Pill, Glass, Header, Progress } from "../style/ui";
import { enter, exit, clamp, sampleCurve, smooth, smoothPath, fmt } from "./common";

type P = { bg?: BgMode };
const useBase = () => { const f = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig(); return { f, fps, d: durationInFrames, e: (x: number) => enter(f, fps, x), lin: (a: number, b: number, ez = EASE) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ez }) }; };
const Wrap: React.FC<{ bg: BgMode; children: React.ReactNode; prog?: number }> = ({ bg, children, prog = 0.5 }) => { const { f, d } = useBase(); return <Bg mode={bg}><div style={{ position: "absolute", inset: 0, opacity: exit(f, d) }}>{children}</div><Progress from={prog} to={prog + 0.02} /></Bg>; };
const T: React.CSSProperties = { fontFamily: display, color: C.text };

// 19 · Claim vs reality
export const ClaimReality: React.FC<P> = ({ bg = "splitV" }) => {
  const { lin, e } = useBase();
  const side = (k: string, v: number, sub: string, x: number, d: number, col: string) => (
    <div style={{ position: "absolute", left: x, width: 960, top: 300, textAlign: "center", opacity: e(d), transform: `translateY(${(1 - e(d)) * 30}px)` }}>
      <Pill size={24}>{k}</Pill>
      <div style={{ ...T, fontWeight: 300, fontSize: 170, letterSpacing: "-0.05em", color: col, marginTop: 30, ...tabular }}>{v >= 0 ? "+" : "−"}{fmt(Math.abs(v) * lin(d, d + 26), v % 1 ? 1 : 0)}%</div>
      <div style={{ ...T, fontSize: 34, color: C.text2 }}>{sub}</div>
    </div>);
  return (<Wrap bg={bg} prog={0.02}>
    {side("What the course says", 1637, "a professor's day-trading strategy", 0, 6, C.text)}
    {side("What I measured", -3.5, "same rules · real fees · 2020 – 2026", 960, 30, C.text)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", opacity: e(80) }}><Pill size={24}>Same rules. Different decade of data.</Pill></div>
  </Wrap>);
};

// 20 · Activity rings (iOS)
export const Rings: React.FC<P> = ({ bg = "light" }) => {
  const { lin, e } = useBase();
  const rs = [["Win rate", 0.58, "#FF8FA3"], ["Positive months", 0.71, POS], ["Time in market", 0.41, "#8FD3F2"]] as const;
  const R0 = 250, w = 54;
  return (<Wrap bg={bg} prog={0.6}>
    <Header title="How it actually behaves" sub="Share of trades, months and time · 2017 – 2026" />
    <svg width={640} height={640} style={{ position: "absolute", left: 220, top: 300 }}>
      {rs.map(([, v, col], i) => { const r = R0 - i * (w + 10), c = 2 * Math.PI * r, p = lin(8 + i * 8, 60 + i * 8, EASE_INOUT); return (<g key={i} transform="rotate(-90 320 320)">
        <circle cx={320} cy={320} r={r} fill="none" stroke={col} strokeOpacity={0.18} strokeWidth={w} />
        <circle cx={320} cy={320} r={r} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${c * v * p} ${c}`} /></g>); })}
    </svg>
    <div style={{ position: "absolute", left: 1000, top: 380 }}>
      {rs.map(([l, v, col], i) => (<div key={l} style={{ marginBottom: 40, opacity: e(20 + i * 8) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}><div style={{ width: 18, height: 18, borderRadius: 9, background: col }} /><span style={{ ...T, fontSize: 30, color: C.text2 }}>{l}</span></div>
        <div style={{ ...T, fontWeight: 300, fontSize: 96, letterSpacing: "-0.04em", ...tabular }}>{Math.round(v * 100 * lin(8 + i * 8, 60 + i * 8))}%</div></div>))}
    </div>
  </Wrap>);
};

// 21 · Candles with annotations
export const Candles: React.FC<P> = ({ bg = "neg" }) => {
  const { f, lin, e } = useBase();
  let s = 4242; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let px = 100; const cs = Array.from({ length: 64 }, (_, i) => { const o = px; const c = o * (1 + (rnd() - (i > 40 ? 0.62 : 0.45)) * 0.04); const hi = Math.max(o, c) * (1 + rnd() * 0.012), lo = Math.min(o, c) * (1 - rnd() * 0.012); px = c; return { o, c, hi, lo }; });
  const mn = Math.min(...cs.map((c) => c.lo)), mx = Math.max(...cs.map((c) => c.hi));
  const W = 1500, H = 560, cw = W / cs.length, y = (v: number) => H - ((v - mn) / (mx - mn)) * H;
  const zoom = 1; void f;
  const peakI = cs.reduce((b, c, i) => (c.hi > cs[b].hi ? i : b), 0);
  return (<Wrap bg={bg} prog={0.66}>
    <Header title="Where the setup fires" sub="EURUSD · 4-hour candles · sample window" pills={["Short signal"]} />
    <div style={{ position: "absolute", left: 210, top: 360, width: W, height: H, transformOrigin: `${(peakI / cs.length) * 100}% 30%`, transform: `scale(${zoom})` }}>
      <svg width={W} height={H} style={{ overflow: "visible" }}>
        {cs.map((c, i) => { const p = lin(4 + i * 0.9, 10 + i * 0.9); const up = c.c >= c.o; const col = up ? POS : NEG; return (<g key={i} opacity={p}>
          <line x1={i * cw + cw / 2} x2={i * cw + cw / 2} y1={y(c.hi)} y2={y(c.lo)} stroke={col} strokeWidth={2} />
          <rect x={i * cw + 4} width={cw - 8} y={y(Math.max(c.o, c.c))} height={Math.max(2, Math.abs(y(c.o) - y(c.c)))} rx={3} fill={col} /></g>); })}
        <line x1={peakI * cw} x2={W} y1={y(cs[peakI].hi)} y2={y(cs[peakI].hi)} stroke="#fff" strokeDasharray="6 8" opacity={lin(70, 85)} />
      </svg>
      <div style={{ position: "absolute", left: peakI * cw - 60, top: y(cs[peakI].hi) - 64, opacity: e(70) }}><Pill size={20}>Sell order · 1.234</Pill></div>
      <div style={{ position: "absolute", left: W - 330, top: H - 70, opacity: e(95) }}><Pill size={20}>Target hit · 475 days later</Pill></div>
    </div>
  </Wrap>);
};

// 22 · Underwater (drawdown) chart
export const Underwater: React.FC<P> = ({ bg = "neg" }) => {
  const { lin, e } = useBase();
  const raw = smooth(sampleCurve(240, 7578483, 0.43), 2);
  const dd = raw.map((v, i) => (v / Math.max(...raw.slice(0, i + 1)) - 1) * 100);
  const mn = Math.min(...dd), W = 1400, H = 420;
  const pts = dd.map((v, i) => [(i / (dd.length - 1)) * W, (v / mn) * H] as const);
  const path = smoothPath(pts), p = lin(8, 80, EASE_INOUT), mi = dd.indexOf(mn);
  return (<Wrap bg={bg} prog={0.7}>
    <Header title="What it costs to hold" sub="Distance below the last high · after costs" pills={["Underwater chart"]} />
    <svg width={W + 120} height={H + 80} style={{ position: "absolute", left: 160, top: 360, overflow: "visible" }}>
      <defs><clipPath id="uw"><rect width={W * p} height={H + 20} y={-10} /></clipPath><linearGradient id="uwg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={NEG} stopOpacity={0.15} /><stop offset="1" stopColor={NEG} stopOpacity={0.7} /></linearGradient></defs>
      <line x1={0} x2={W} y1={0} y2={0} stroke="rgba(255,255,255,0.5)" />
      <text x={W + 20} y={8} fill={C.text2} fontFamily={display} fontSize={22}>0%</text><text x={W + 20} y={H + 8} fill={C.text2} fontFamily={display} fontSize={22}>{mn.toFixed(0)}%</text>
      <g clipPath="url(#uw)"><path d={`${path} L${W},0 L0,0 Z`} fill="url(#uwg)" /><path d={path} fill="none" stroke={NEG} strokeWidth={3} /></g>
    </svg>
    <div style={{ position: "absolute", left: 160 + pts[mi][0] - 100, top: 360 + H + 30, opacity: e(70) }}><Pill size={22}>Worst: {mn.toFixed(1)}%</Pill></div>
    <div style={{ position: "absolute", left: 160, top: 880, opacity: e(40) }}><div style={{ ...T, fontSize: 26, color: C.text2 }}>Longest time underwater</div><div style={{ ...T, fontWeight: 300, fontSize: 84, letterSpacing: "-0.04em", ...tabular }}>214 days</div></div>
  </Wrap>);
};

// 23 · Numbered takeaways
export const Takeaways: React.FC<P> = ({ bg = "light" }) => {
  const { e } = useBase();
  const items = [["Views tell you nothing", "the most-viewed video made +1.3% in seven years"], ["Win rates come from tiny samples", "14 trades on screen → a third over thousands"], ["The shorter the chart, the more costs eat you", "1–3 minute charts: 0 of 22 made money"], ["Vague rules, different results", "two careful readers matched only 20% of trades"]];
  return (<Wrap bg={bg} prog={0.97}>
    <Header title="100 strategies · 904,349 trades" sub="What I take from it" />
    <div style={{ position: "absolute", left: 160, top: 340 }}>
      {items.map(([a, b], i) => { const p = e(8 + i * 14); return (<div key={a} style={{ display: "flex", gap: 40, alignItems: "baseline", marginBottom: 26, opacity: p, transform: `translateY(${(1 - p) * 24}px)` }}>
        <div style={{ ...T, fontWeight: 300, fontSize: 96, width: 80, ...tabular }}>{i + 1}</div>
        <div><div style={{ ...T, fontWeight: 400, fontSize: 52, letterSpacing: "-0.025em" }}>{a}</div><div style={{ ...T, fontSize: 28, color: C.text2, marginTop: 4 }}>{b}</div></div></div>); })}
    </div>
  </Wrap>);
};

// 24 · Timeline
export const Timeline: React.FC<P> = ({ bg = "mixFade" }) => {
  const { lin, e } = useBase();
  const ev = [["2017", "Strategy published"], ["2019", "First drawdown −10%"], ["2020", "Covid crash: +40% year"], ["2022", "Only losing year"], ["2025", "Out-of-sample holds"]];
  const W = 1500, p = lin(6, 90, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.3}>
    <Header title="Nine years, five moments" sub="What happened to the strategy, in order" />
    <div style={{ position: "absolute", left: 210, top: 640, width: W, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.25)" }}><div style={{ width: `${p * 100}%`, height: "100%", background: "#fff", borderRadius: 2 }} /></div>
    {ev.map(([y, t], i) => { const x = 210 + (i / (ev.length - 1)) * W, on = e(6 + i * 18); const up = i % 2 === 0; return (<React.Fragment key={y}>
      <div style={{ position: "absolute", left: x - 16, top: 626, width: 32, height: 32, borderRadius: 16, background: "#fff", transform: `scale(${on})`, boxShadow: "0 0 0 10px rgba(255,255,255,0.18)" }} />
      <div style={{ position: "absolute", left: x - 180, width: 360, top: up ? 430 : 700, textAlign: "center", opacity: on, transform: `translateY(${(1 - on) * (up ? 20 : -20)}px)` }}>
        <div style={{ ...T, fontWeight: 300, fontSize: 64, letterSpacing: "-0.03em", ...tabular }}>{y}</div><Pill size={22}>{t}</Pill></div></React.Fragment>); })}
  </Wrap>);
};

// 25 · Cost waterfall
export const CostWaterfall: React.FC<P> = ({ bg = "neg" }) => {
  const { lin, e } = useBase();
  const steps = [["Gross", 42, "start"], ["Fees", -11, "d"], ["Slippage", -8, "d"], ["Funding", -3, "d"], ["Net", 20, "end"]] as const;
  const H = 480, sc = H / 46; let run = 0;
  return (<Wrap bg={bg} prog={0.28}>
    <Header title="Where the edge goes" sub="Annual return, from gross to net · Bitcoin perps" pills={["Real fee schedule"]} />
    <div style={{ position: "absolute", left: 200, right: 200, top: 360, height: H + 60, display: "flex", alignItems: "flex-end", gap: 60 }}>
      {steps.map(([l, v, k], i) => { const p = lin(10 + i * 14, 34 + i * 14); let top: number, h: number;
        if (k === "start" || k === "end") { h = v * sc; top = H - h; run = v; } else { const from = run; run = run + v; top = H - from * sc; h = -v * sc; }
        const col = k === "d" ? NEG : k === "end" ? POS : "rgba(255,255,255,0.85)";
        return (<div key={l} style={{ flex: 1, position: "relative", height: H + 60 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top, height: h * p, borderRadius: 18, background: col }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: top - 58, textAlign: "center", opacity: p }}><Pill size={22}>{v > 0 ? "+" : "−"}{Math.abs(v)}%</Pill></div>
          <div style={{ ...T, position: "absolute", left: 0, right: 0, bottom: 0, textAlign: "center", fontSize: 28, color: C.text2, opacity: e(6) }}>{l}</div></div>); })}
    </div>
  </Wrap>);
};
void Glass;
