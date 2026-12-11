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
const RAW = smooth(sampleCurve(200, 7578483, 0.43), 3);
const RET = RAW.map((v) => (v / RAW[0] - 1) * 100);

const Curve: React.FC<{ data: number[]; w: number; h: number; p: number; color: string; area?: boolean; id: string; mn?: number; mx?: number; width?: number }> = ({ data, w, h, p, color, area, id, mn, mx, width = 4 }) => {
  const lo = mn ?? Math.min(...data), hi = mx ?? Math.max(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - ((v - lo) / (hi - lo)) * h] as const);
  const d = smoothPath(pts);
  return (<svg width={w} height={h} style={{ overflow: "visible", position: "absolute", left: 0, top: 0 }}>
    <defs><clipPath id={`c${id}`}><rect width={w * p} height={h + 20} y={-10} /></clipPath>
      <linearGradient id={`g${id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={color} stopOpacity={0.3} /><stop offset="1" stopColor={color} stopOpacity={0} /></linearGradient></defs>
    <g clipPath={`url(#c${id})`}>{area && <path d={`${d} L${w},${h} L0,${h} Z`} fill={`url(#g${id})`} />}<path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" /></g>
  </svg>);
};

// Opening v2 · editorial keynote: left-aligned idea + floating "Stocks widget" product shot + stat strip
export const HeroV2: React.FC<P> = ({ bg = "neg" }) => {
  const { f, e, lin } = useBase();
  const p = lin(30, 110, EASE_INOUT);
  const tilt = interpolate(f, [0, 150], [-9, -3]);
  const stats = [["Strategies tested", "100"], ["Trades simulated", "904,349"], ["Years of data", "9"], ["Survived real fees", "1"]];
  const cur = RET[Math.round(p * (RET.length - 1))];
  return (<Wrap bg={bg} prog={0}>
    <div style={{ position: "absolute", left: 140, top: 150, width: 900 }}>
      <div style={{ display: "flex", gap: 12, opacity: e(0) }}><Pill>Episode 12</Pill><Pill>Bitcoin · 2017 – 2026</Pill><Pill style={{ background: "rgba(255,255,255,0.88)" }}>Sample data</Pill></div>
      <div style={{ ...T, fontWeight: 300, fontSize: 132, letterSpacing: "-0.05em", lineHeight: 0.98, marginTop: 44 }}>
        {["I tested", "100 strategies.", "One survived."].map((l, i) => { const x = e(6 + i * 9); return <div key={i} style={{ opacity: x, transform: `translateY(${(1 - x) * 34}px)`, color: i === 2 ? C.peach : C.text }}>{l}</div>; })}
      </div>
      <div style={{ ...T, fontSize: 34, color: C.text2, marginTop: 30, opacity: e(36), maxWidth: 760 }}>Real fees. Real slippage. Nine years of data. Here is the one that made it, and why.</div>
    </div>
    <div style={{ position: "absolute", right: 150, top: 170, perspective: 1800, opacity: e(20) }}>
      <Glass r={48} style={{ width: 620, height: 640, padding: 44, boxSizing: "border-box", transform: `rotateY(${tilt}deg) rotateX(3deg) translateY(${(1 - e(20)) * 60}px)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div style={{ ...T, fontWeight: 400, fontSize: 34 }}>Survivor #1</div><Pill size={18}>Trend · 1h</Pill></div>
        <div style={{ ...T, fontWeight: 300, fontSize: 112, letterSpacing: "-0.05em", marginTop: 18, ...tabular }}>+{fmt(Math.max(0, cur), 0)}%</div>
        <div style={{ display: "flex", gap: 10 }}><Pill size={18}>Max drawdown −10.7%</Pill><Pill size={18}>Sharpe 1.42</Pill></div>
        <div style={{ position: "relative", width: 532, height: 250, marginTop: 36 }}><Curve data={RET} w={532} h={250} p={p} color="#FFFFFF" area id="hero" /></div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18, ...T, fontSize: 20, color: C.text2 }}><span>2017</span><span>2020</span><span>2023</span><span>2026</span></div>
      </Glass>
    </div>
    <div style={{ position: "absolute", left: 140, right: 140, bottom: 90, display: "flex", borderTop: "1px solid rgba(255,255,255,0.18)", paddingTop: 26 }}>
      {stats.map(([k, v], i) => { const x = e(50 + i * 5); return <div key={k} style={{ flex: 1, opacity: x, transform: `translateY(${(1 - x) * 14}px)` }}><div style={{ ...T, fontSize: 22, color: C.text2 }}>{k}</div><div style={{ ...T, fontWeight: 400, fontSize: 52, letterSpacing: "-0.03em", ...tabular }}>{v}</div></div>; })}
    </div>
  </Wrap>);
};

// Checklist v2 · iOS Settings-style grouped list with animated switches + progress ring
export const ChecklistV2: React.FC<P> = ({ bg = "neg" }) => {
  const { e, lin } = useBase();
  const rows = [["Formulas match open-source library", "7 decimals", true], ["Signal at close, trade next open", "no look-ahead", true], ["History cut on a random day", "362 recalculated", true], ["Independent rebuild of every rule", "162,900 checks", true], ["Version that peeks at tomorrow", "caught · fixed", false]] as const;
  const okN = Math.round(4 * lin(20, 90));
  const ring = lin(14, 100, EASE_INOUT) * 0.8, R = 150, c = 2 * Math.PI * R;
  return (<Wrap bg={bg} prog={0.12}>
    <Header title="Before any result, the code gets audited" sub="Every signal · every run · no exceptions" pills={["5 checks", "Automated"]} />
    <Glass r={36} style={{ position: "absolute", left: 140, top: 350, width: 1080, padding: "8px 0" }}>
      {rows.map(([a, b, ok], i) => { const d = 12 + i * 12, x = e(d), on = lin(d + 8, d + 20); return (
        <div key={a} style={{ display: "flex", alignItems: "center", padding: "24px 36px", borderTop: i ? "1px solid rgba(255,255,255,0.10)" : "none", opacity: x }}>
          <div style={{ flex: 1 }}><div style={{ ...T, fontWeight: 400, fontSize: 32 }}>{a}</div><div style={{ ...T, fontSize: 22, color: C.text2 }}>{b}</div></div>
          {!ok && <Pill size={18} o={on} style={{ marginRight: 20 }}>Leak found → fixed</Pill>}
          <div style={{ width: 92, height: 54, borderRadius: 27, background: ok ? `rgba(166,235,197,${0.25 + 0.75 * on})` : `rgba(255,155,143,${0.25 + 0.75 * on})`, position: "relative", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.2)" }}>
            <div style={{ position: "absolute", top: 4, left: 4 + 38 * on, width: 46, height: 46, borderRadius: 23, background: "#fff", boxShadow: "0 3px 10px rgba(0,0,0,0.25)" }} /></div>
        </div>); })}
    </Glass>
    <div style={{ position: "absolute", right: 170, top: 400, width: 380, height: 380 }}>
      <svg width={380} height={380}><g transform="rotate(-90 190 190)"><circle cx={190} cy={190} r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={26} /><circle cx={190} cy={190} r={R} fill="none" stroke={POS} strokeWidth={26} strokeLinecap="round" strokeDasharray={`${c * ring} ${c}`} /></g></svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ ...T, fontWeight: 300, fontSize: 110, letterSpacing: "-0.05em", ...tabular }}>{okN}/5</div><div style={{ ...T, fontSize: 24, color: C.text2 }}>passed first run</div></div>
    </div>
  </Wrap>);
};

// Versus v2 · indicator vs random twin on one chart, lines nearly overlap
export const VersusV2: React.FC<P> = ({ bg = "neg" }) => {
  const { e, lin } = useBase();
  const a = smooth(sampleCurve(180, 991, 0.47), 4), b = a.map((v, i) => v * (1 + Math.sin(i / 9) * 0.012 - i * 0.00002));
  const mn = Math.min(...a, ...b), mx = Math.max(...a, ...b), p = lin(10, 95, EASE_INOUT);
  const W = 1080, H = 520;
  return (<Wrap bg={bg} prog={0.18}>
    <Header title="The indicator vs. a random twin" sub="Same day, same volatility, same holding period · 48 million trades" pills={["Indicator", "Random twin"]} />
    <div style={{ position: "absolute", left: 140, top: 380, width: W, height: H }}>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: (H / 3) * i, borderTop: "1.5px dashed rgba(255,255,255,0.13)" }} />)}
      <Curve data={b} w={W} h={H} p={p} color={C.peach} id="vb" mn={mn} mx={mx} width={4} />
      <Curve data={a} w={W} h={H} p={p} color="#FFFFFF" id="va" mn={mn} mx={mx} width={4} />
      <div style={{ position: "absolute", left: W * 0.62, top: H * 0.1, opacity: lin(70, 90) }}><Pill size={20}>The lines barely separate</Pill></div>
    </div>
    <div style={{ position: "absolute", right: 140, top: 380, width: 420 }}>
      {[["Indicator", "+4.1% / yr", "#FFFFFF"], ["Random twin", "+4.0% / yr", C.peach], ["Difference", "0.1% · noise", POS]].map(([k, v, col], i) => { const x = e(30 + i * 10); return (
        <div key={k} style={{ padding: "24px 0", borderTop: i ? "1px solid rgba(255,255,255,0.14)" : "none", opacity: x, transform: `translateX(${(1 - x) * 20}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}><div style={{ width: 16, height: 16, borderRadius: 8, background: col }} /><span style={{ ...T, fontSize: 24, color: C.text2 }}>{k}</span></div>
          <div style={{ ...T, fontWeight: 300, fontSize: 64, letterSpacing: "-0.035em", ...tabular }}>{v}</div></div>); })}
    </div>
  </Wrap>);
};

// Takeaways v2 · 2×2 glass grid, each with a number, a claim and a tiny visual
export const TakeawaysV2: React.FC<P> = ({ bg = "neg" }) => {
  const { e, lin } = useBase();
  const cards = [
    ["Views tell you nothing", "Most-viewed video: +1.3% in seven years", (p: number) => <div style={{ display: "flex", gap: 10, alignItems: "flex-end", height: 70 }}>{[70, 52, 40, 30, 22, 16].map((h, i) => <div key={i} style={{ width: 26, height: h * p, borderRadius: 8, background: i ? "rgba(255,255,255,0.35)" : "#fff" }} />)}</div>],
    ["Tiny samples lie", "14 trades on screen vs. thousands tested", (p: number) => <div style={{ display: "flex", gap: 6, flexWrap: "wrap", width: 300 }}>{Array.from({ length: 40 }, (_, i) => <div key={i} style={{ width: 12, height: 12, borderRadius: 6, background: i < 14 ? "#fff" : "rgba(255,255,255,0.22)", opacity: lin(30 + i * 0.6, 34 + i * 0.6) * p }} />)}</div>],
    ["Short charts get eaten by costs", "1–3 minute charts: 0 of 22 made money", (p: number) => <div style={{ ...T, fontWeight: 300, fontSize: 64, color: NEG, ...tabular }}>0 / 22<span style={{ opacity: 0 }}>{p}</span></div>],
    ["Vague rules, different results", "Two careful readers matched 20% of trades", (p: number) => <div style={{ width: 300, height: 16, borderRadius: 8, background: "rgba(255,255,255,0.2)" }}><div style={{ width: `${20 * p}%`, height: "100%", borderRadius: 8, background: C.peach }} /></div>],
  ] as const;
  return (<Wrap bg={bg} prog={0.97}>
    <Header title="What 904,349 trades taught me" sub="Four things to remember before you buy a course" />
    <div style={{ position: "absolute", left: 140, right: 140, top: 330, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
      {cards.map(([t, s, viz], i) => { const x = e(8 + i * 10), p = lin(16 + i * 10, 50 + i * 10); return (
        <Glass key={t} r={36} style={{ height: 290, padding: "34px 40px", boxSizing: "border-box", opacity: x, transform: `translateY(${(1 - x) * 30}px)` }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><div style={{ ...T, fontWeight: 300, fontSize: 72, lineHeight: 1, ...tabular }}>{i + 1}</div><div>{viz(p)}</div></div>
          <div style={{ ...T, fontWeight: 400, fontSize: 42, letterSpacing: "-0.025em", marginTop: 34 }}>{t}</div>
          <div style={{ ...T, fontSize: 24, color: C.text2, marginTop: 4 }}>{s}</div>
        </Glass>); })}
    </div>
  </Wrap>);
};
