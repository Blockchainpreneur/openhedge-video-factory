// Round 3 · new templates (horizon-first). Everything dark-zone above y≈820 so white text never sits on the light band.
import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Bg, BgMode } from "../style/Bg";
import { C, display, mono, tabular, EASE, EASE_INOUT, POS, NEG } from "../style/tokens";
import { Pill, Glass, Header, Progress } from "../style/ui";
import { enter, exit, clamp, sampleCurve, smooth, smoothPath, fmt } from "./common";

type P = { bg?: BgMode };
const useBase = () => { const f = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig(); return { f, fps, d: durationInFrames, e: (x: number) => enter(f, fps, x), lin: (a: number, b: number, ez = EASE) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ez }) }; };
const Wrap: React.FC<{ bg: BgMode; children: React.ReactNode; prog?: number }> = ({ bg, children, prog = 0.5 }) => { const { f, d } = useBase(); return <Bg mode={bg}><div style={{ position: "absolute", inset: 0, opacity: exit(f, d) }}>{children}</div><Progress from={prog} to={prog + 0.02} /></Bg>; };
const T: React.CSSProperties = { fontFamily: display, color: C.text };
export const DARKGLASS: React.CSSProperties = { background: "linear-gradient(180deg, rgba(4,9,13,0.55) 0%, rgba(4,9,13,0.35) 100%)" };
export const Stat: React.FC<{ k: string; v: string; o: number; color?: string; size?: number }> = ({ k, v, o, color = C.text, size = 56 }) => (
  <div style={{ opacity: o, transform: `translateY(${(1 - o) * 14}px)` }}>
    <div style={{ ...T, fontSize: 22, color: C.text2 }}>{k}</div>
    <div style={{ ...T, fontWeight: 300, fontSize: size, letterSpacing: "-0.035em", color, ...tabular }}>{v}</div>
  </div>
);
export const rng = (seed: number) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

// ---------- candle data shared by the #42 family ----------
export type Cd = { o: number; c: number; hi: number; lo: number; v: number };
export const makeCandles = (n = 64, seed = 4242): Cd[] => {
  const r = rng(seed); let px = 100;
  return Array.from({ length: n }, (_, i) => { const o = px; const c = o * (1 + (r() - (i > 40 ? 0.62 : 0.45)) * 0.04); const hi = Math.max(o, c) * (1 + r() * 0.012), lo = Math.min(o, c) * (1 - r() * 0.012); px = c; return { o, c, hi, lo, v: 0.3 + r() * 0.7 + Math.abs(c - o) / o * 12 }; });
};
const ema = (a: number[], k: number) => { const m = 2 / (k + 1); const out: number[] = []; a.forEach((v, i) => out.push(i ? v * m + out[i - 1] * (1 - m) : v)); return out; };
const CS = makeCandles();
const PEAK = CS.reduce((b, c, i) => (c.hi > CS[b].hi ? i : b), 0);
const KP = 68420 / CS[PEAK].hi;
const px = (v: number) => fmt(v * KP);

// 42 family · v0 = original composition (no zoom) + live price tag; v1 = + EMA + volume + scan line; v2 = + trade card; v3 = + shaded trade zone
export const CandlesV2: React.FC<P & { v?: number; pair?: string }> = ({ bg = "mixHorizon", v = 1, pair = "BTCUSD" }) => {
  const { f, lin, e } = useBase();
  const cs = CS, W = v >= 2 ? 1100 : 1440, H = 440, L = 160, TOP = 330;
  const mn = Math.min(...cs.map((c) => c.lo)) * 0.998, mx = Math.max(...cs.map((c) => c.hi)) * 1.002;
  const cw = W / cs.length, y = (x: number) => H - ((x - mn) / (mx - mn)) * H;
  const rev = (i: number) => lin(4 + i * 0.9, 10 + i * 0.9);
  const head = Math.min(cs.length - 1, Math.max(0, Math.floor((f - 6) / 0.9)));
  const last = cs[head];
  const em = ema(cs.map((c) => c.c), 9);
  const emPts = em.map((m, i) => [i * cw + cw / 2, y(m)] as const);
  const emP = lin(10, 72, EASE_INOUT);
  const tgt = cs[cs.length - 1].c, ret = (cs[PEAK].hi / tgt - 1) * 100;
  const grid = [0, 1, 2, 3].map((k) => mn + ((mx - mn) * (k + 0.5)) / 4);
  const zone = lin(78, 110, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.66}>
    <Header title="Where the setup fires" sub={`${pair} · 4-hour candles · sample window`} pills={["Short signal", ...(v >= 1 ? ["EMA 9"] : [])]} />
    <div style={{ position: "absolute", left: L, top: TOP, width: W, height: H }}>
      <svg width={W} height={H + (v >= 1 ? 80 : 0)} style={{ overflow: "visible" }}>
        <defs><linearGradient id="zoneG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={POS} stopOpacity={0.05} /><stop offset="1" stopColor={POS} stopOpacity={0.22} /></linearGradient>
          <clipPath id="emC"><rect width={W * emP} height={H + 20} y={-10} /></clipPath></defs>
        {v >= 1 && grid.map((g, k) => <g key={k} opacity={lin(2, 20) * 0.9}><line x1={0} x2={W} y1={y(g)} y2={y(g)} stroke="rgba(255,255,255,0.08)" /><text x={W + 18} y={y(g) + 7} fill={C.text2} fontFamily={display} fontSize={18}>{px(g)}</text></g>)}
        {v >= 3 && <rect x={PEAK * cw} width={(cs.length - PEAK) * cw * zone} y={y(cs[PEAK].hi)} height={y(tgt) - y(cs[PEAK].hi)} fill="url(#zoneG)" rx={6} />}
        {v >= 1 && cs.map((c, i) => <rect key={`v${i}`} x={i * cw + 5} width={cw - 10} y={H + 74 - c.v * 52 * rev(i)} height={c.v * 52 * rev(i)} rx={2} fill="rgba(255,255,255,0.16)" />)}
        {cs.map((c, i) => { const p = rev(i); const up = c.c >= c.o; const col = up ? POS : NEG; const mid = (y(c.o) + y(c.c)) / 2; return (<g key={i} opacity={p}>
          <line x1={i * cw + cw / 2} x2={i * cw + cw / 2} y1={mid + (y(c.hi) - mid) * p} y2={mid + (y(c.lo) - mid) * p} stroke={col} strokeWidth={2} />
          <rect x={i * cw + 4} width={cw - 8} y={mid + (y(Math.max(c.o, c.c)) - mid) * p} height={Math.max(2, Math.abs(y(c.o) - y(c.c)) * p)} rx={3} fill={col} /></g>); })}
        {v >= 1 && <path d={smoothPath(emPts)} clipPath="url(#emC)" fill="none" stroke="#fff" strokeWidth={3} strokeOpacity={0.85} strokeLinecap="round" />}
        <line x1={PEAK * cw} x2={W} y1={y(cs[PEAK].hi)} y2={y(cs[PEAK].hi)} stroke="#fff" strokeDasharray="6 8" opacity={lin(70, 85)} />
        {v >= 3 && <line x1={PEAK * cw} x2={W} y1={y(tgt)} y2={y(tgt)} stroke={POS} strokeDasharray="6 8" opacity={lin(80, 95)} />}
        {v >= 1 && f < 72 && <line x1={head * cw + cw / 2} x2={head * cw + cw / 2} y1={-10} y2={H + 74} stroke="#fff" strokeOpacity={0.35} />}
        <path d={`M${PEAK * cw + cw / 2 - 12},${y(cs[PEAK].hi) - 26} l24,0 l-12,16 z`} fill="#fff" opacity={e(66)} />
      </svg>
      {/* live price tag riding the last revealed close */}
      <div style={{ position: "absolute", left: W + (v >= 1 ? 96 : 18), top: y(last.c) - 18, opacity: e(4) }}><Pill size={20} style={{ background: last.c >= last.o ? POS : NEG }}>{px(last.c)}</Pill></div>
      <div style={{ position: "absolute", left: PEAK * cw - 60, top: y(cs[PEAK].hi) - 84, opacity: e(70), transform: `translateY(${(1 - e(70)) * 10}px)` }}><Pill size={20}>Sell order · {px(cs[PEAK].hi)}</Pill></div>
      <div style={{ position: "absolute", left: W - 420, top: y(tgt) + (v >= 3 ? 24 : 36), opacity: e(95) }}><Pill size={20}>Target hit · 9 days later</Pill></div>
      {v >= 3 && <div style={{ position: "absolute", left: PEAK * cw + ((cs.length - PEAK) * cw) / 2 - 70, top: (y(cs[PEAK].hi) + y(tgt)) / 2 - 30, opacity: e(100) }}><div style={{ ...T, fontWeight: 300, fontSize: 54, color: POS, letterSpacing: "-0.03em", ...tabular }}>+{(ret * zone).toFixed(1)}%</div></div>}
    </div>
    {v >= 2 && <Glass style={{ position: "absolute", left: 1490, top: 330, width: 320, padding: "28px 30px", ...DARKGLASS, opacity: e(40), transform: `translateY(${(1 - e(40)) * 30}px)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div style={{ ...T, fontSize: 24 }}>Trade #318</div><Pill size={16}>Short</Pill></div>
      <div style={{ ...T, fontWeight: 300, fontSize: 76, letterSpacing: "-0.04em", color: POS, marginTop: 14, ...tabular }}>+{(ret * lin(70, 120)).toFixed(1)}%</div>
      {[["Entry", px(cs[PEAK].hi)], ["Exit", px(tgt)], ["Held", "9 days"], ["Fees paid", "0.12%"], ["Risk : reward", "1 : 2.6"]].map(([k, val], i) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.12)", padding: "12px 0", opacity: e(50 + i * 5) }}><span style={{ ...T, fontSize: 21, color: C.text2 }}>{k}</span><span style={{ ...T, fontSize: 21, ...tabular }}>{val}</span></div>))}
    </Glass>}
  </Wrap>);
};

// RSI under candles
export const CandlesRSI: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const cs = makeCandles(72, 9191), W = 1440, H = 300, L = 160, TOP = 320, RH = 130, RT = TOP + H + 50;
  const closes = cs.map((c) => c.c);
  const rsi = closes.map((_, i) => { if (i < 6) return 50; let g = 0, l = 0; for (let k = i - 5; k <= i; k++) { const d = closes[k] - closes[k - 1]; if (d > 0) g += d; else l -= d; } return 100 - 100 / (1 + g / Math.max(l, 1e-6)); });
  const mn = Math.min(...cs.map((c) => c.lo)), mx = Math.max(...cs.map((c) => c.hi));
  const cw = W / cs.length, y = (x: number) => H - ((x - mn) / (mx - mn)) * H, ry = (r: number) => RH - (r / 100) * RH;
  const rev = (i: number) => lin(4 + i * 0.8, 10 + i * 0.8);
  const sig = rsi.map((r, i) => (i > 0 && rsi[i - 1] > 70 && r <= 70 ? i : -1)).filter((i) => i > 0);
  const rp = lin(8, 70, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.58}>
    <Header title="RSI says sell. Does price agree?" sub="BTCUSD · 4-hour candles · RSI 6 · sample window" pills={["Overbought = 70", `${sig.length} signals`]} />
    <svg width={W + 140} height={RT - TOP + RH + 20} style={{ position: "absolute", left: L, top: TOP, overflow: "visible" }}>
      <defs><clipPath id="rsiC"><rect width={W * rp} height={1000} y={-10} /></clipPath></defs>
      {cs.map((c, i) => { const p = rev(i), up = c.c >= c.o, col = up ? POS : NEG; return (<g key={i} opacity={p}>
        <line x1={i * cw + cw / 2} x2={i * cw + cw / 2} y1={y(c.hi)} y2={y(c.lo)} stroke={col} strokeWidth={2} />
        <rect x={i * cw + 4} width={cw - 8} y={y(Math.max(c.o, c.c))} height={Math.max(2, Math.abs(y(c.o) - y(c.c)))} rx={3} fill={col} /></g>); })}
      <g transform={`translate(0, ${RT - TOP})`}>
        <rect width={W} height={RH} rx={14} fill="rgba(4,9,13,0.35)" stroke="rgba(255,255,255,0.1)" />
        <rect y={ry(100)} width={W} height={ry(70) - ry(100)} fill={NEG} opacity={0.12} />
        {[30, 70].map((l) => <line key={l} x1={0} x2={W} y1={ry(l)} y2={ry(l)} stroke="#fff" strokeOpacity={0.3} strokeDasharray="4 8" />)}
        <path clipPath="url(#rsiC)" d={smoothPath(rsi.map((r, i) => [i * cw + cw / 2, ry(r)] as const))} fill="none" stroke="#fff" strokeWidth={3} />
        <text x={W + 18} y={ry(70) + 7} fill={C.text2} fontFamily={display} fontSize={18}>70</text><text x={W + 18} y={ry(30) + 7} fill={C.text2} fontFamily={display} fontSize={18}>30</text>
        <text x={14} y={-14} fill={C.text2} fontFamily={display} fontSize={20}>RSI</text>
      </g>
      {sig.map((i, k) => { const o = e(40 + k * 8); return (<g key={i} opacity={o}>
        <line x1={i * cw + cw / 2} x2={i * cw + cw / 2} y1={y(cs[i].hi) - 20} y2={RT - TOP + ry(rsi[i])} stroke="#fff" strokeOpacity={0.35} strokeDasharray="3 6" />
        <path d={`M${i * cw + cw / 2 - 11},${y(cs[i].hi) - 34} l22,0 l-11,15 z`} fill="#fff" /></g>); })}
    </svg>
    <div style={{ position: "absolute", left: 1640, top: 330, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="Signals" v={`${sig.length}`} o={e(60)} />
      <Stat k="Price fell after" v={`${Math.max(1, sig.length - 1)} of ${sig.length}`} o={e(68)} color={POS} />
      <Stat k="Avg. move" v="−1.8%" o={e(76)} />
    </div>
  </Wrap>);
};

// Big number statement (replaces the light statement)
export const BigStat: React.FC<P & { num?: number; pre?: string; suf?: string; dec?: number; kicker?: string; line?: string; pills?: string[] }> = ({ bg = "mixHorizon", num = 109, pre = "+", suf = "%", dec = 0, kicker = "Nine years of Bitcoin, one rule", line = "after every fee, every slippage, every funding payment.", pills = ["2017 – 2026", "Out-of-sample"] }) => {
  const { lin, e } = useBase();
  const c = lin(8, 70, EASE_INOUT);
  const curve = smooth(sampleCurve(120, 7578483, 0.43), 3);
  const lo = Math.min(...curve), hi = Math.max(...curve);
  const pts = curve.map((v, i) => [(i / (curve.length - 1)) * 1600, 160 - ((v - lo) / (hi - lo)) * 160] as const);
  return (<Wrap bg={bg} prog={0.5}>
    <div style={{ position: "absolute", left: 160, top: 150 }}>
      <div style={{ display: "flex", gap: 12, opacity: e(0) }}>{pills.map((p) => <Pill key={p}>{p}</Pill>)}<Pill style={{ background: "rgba(255,255,255,0.88)" }}>Sample data</Pill></div>
      <div style={{ ...T, fontSize: 40, color: C.text2, marginTop: 40, opacity: e(4) }}>{kicker}</div>
      <div style={{ ...T, fontWeight: 300, fontSize: 280, letterSpacing: "-0.06em", lineHeight: 1, marginTop: 6, opacity: e(6), filter: e(6) < 0.99 ? `blur(${(1 - e(6)) * 14}px)` : undefined, ...tabular }}>{pre}{fmt(num * c, dec)}{suf}</div>
      <div style={{ ...T, fontWeight: 300, fontSize: 52, letterSpacing: "-0.025em", maxWidth: 1300, marginTop: 10, opacity: e(26), transform: `translateY(${(1 - e(26)) * 20}px)` }}>{line}</div>
    </div>
    <svg width={1600} height={170} style={{ position: "absolute", left: 160, top: 710, overflow: "visible" }}>
      <defs><clipPath id="bsC"><rect width={1600 * lin(20, 110, EASE_INOUT)} height={200} y={-20} /></clipPath><linearGradient id="bsG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={C.peach} stopOpacity={0.35} /><stop offset="1" stopColor={C.peach} stopOpacity={0} /></linearGradient></defs>
      <g clipPath="url(#bsC)"><path d={`${smoothPath(pts)} L1600,170 L0,170 Z`} fill="url(#bsG)" /><path d={smoothPath(pts)} fill="none" stroke={C.peach} strokeWidth={3.5} /></g>
    </svg>
  </Wrap>);
};

// Code v2 · dark glass, active-line highlight + annotation pills + output card
const CODE2 = [
  ["px = load(\"BTCUSD\", \"1h\", start=\"2017\")", "9 years · hourly"],
  ["fast, slow = px.ema(20), px.ema(100)", "Two averages"],
  ["signal = (fast > slow).shift(1)", "Trade next bar · no look-ahead"],
  ["cost = 0.0006 * signal.diff().abs()", "0.06% fee each side"],
  ["ret = px.pct_change() * signal - cost", "Net of costs"],
  ["print(sharpe(ret), max_drawdown(ret))", ""],
];
export const CodePanelV2: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const per = 16, active = Math.min(CODE2.length - 1, Math.max(0, Math.floor((f - 14) / per)));
  const hl = (s: string) => s.split(/("[^"]*"|\d+\.?\d*|\b(?:print|load|shift|ema)\b)/g).map((t, i) => <span key={i} style={{ color: /^"/.test(t) ? C.peach : /^\d/.test(t) ? "#E8C9A0" : /^(print|load|shift|ema)$/.test(t) ? "#9FC9D6" : C.text }}>{t}</span>);
  const out = lin(110, 140);
  return (<Wrap bg={bg} prog={0.22}>
    <Header title="The whole strategy is six lines" sub="Python · the same code runs every backtest in this video" pills={["Open source", "Python 3.12"]} />
    <Glass style={{ position: "absolute", left: 160, top: 330, width: 1060, padding: "28px 0", ...DARKGLASS, opacity: e(4), transform: `translateY(${(1 - e(4)) * 30}px)` }}>
      <div style={{ display: "flex", gap: 10, padding: "0 34px 18px" }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 13, height: 13, borderRadius: 7, background: "rgba(255,255,255,0.25)" }} />)}<span style={{ ...T, fontSize: 20, color: C.text2, marginLeft: 14 }}>strategy.py</span></div>
      {CODE2.map(([l], i) => { const o = lin(10 + i * per, 18 + i * per); const on = i === active; return (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, padding: "10px 34px", background: on ? "rgba(255,255,255,0.08)" : "transparent", borderLeft: `3px solid ${on ? C.peach : "transparent"}`, opacity: 0.35 + 0.65 * o }}>
          <span style={{ fontFamily: mono, fontSize: 22, color: "rgba(255,255,255,0.35)", width: 20 }}>{i + 1}</span>
          <span style={{ fontFamily: mono, fontSize: 26, whiteSpace: "pre" }}>{hl(l.slice(0, Math.floor(l.length * o)))}</span></div>); })}
    </Glass>
    {CODE2.map(([, note], i) => note ? <div key={i} style={{ position: "absolute", left: 1250, top: 412 + i * 57, opacity: lin(14 + i * per, 22 + i * per) * (i === active ? 1 : 0.55), transform: `translateX(${(1 - lin(14 + i * per, 22 + i * per)) * -16}px)` }}><Pill size={20}>{note}</Pill></div> : null)}
    <Glass style={{ position: "absolute", left: 1250, top: 690, width: 510, padding: "22px 28px", ...DARKGLASS, opacity: out, transform: `translateY(${(1 - out) * 20}px)` }}>
      <div style={{ fontFamily: mono, fontSize: 20, color: C.text2 }}>$ python strategy.py</div>
      <div style={{ display: "flex", gap: 40, marginTop: 12 }}><Stat k="Sharpe" v={(1.42 * out).toFixed(2)} o={out} /><Stat k="Max drawdown" v={`−${(10.7 * out).toFixed(1)}%`} o={out} color={NEG} /></div>
    </Glass>
  </Wrap>);
};

// Outro v2 · product card for the strategy + CTA
export const OutroV2: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const curve = smooth(sampleCurve(120, 7578483, 0.43), 3);
  const lo = Math.min(...curve), hi = Math.max(...curve);
  const pts = curve.map((v, i) => [(i / (curve.length - 1)) * 560, 170 - ((v - lo) / (hi - lo)) * 170] as const);
  const p = lin(20, 100, EASE_INOUT);
  return (<Wrap bg={bg} prog={0.99}>
    <div style={{ position: "absolute", left: 160, top: 220, width: 860 }}>
      <div style={{ opacity: e(0) }}><Pill>Episode 12 · Free to copy</Pill></div>
      <div style={{ ...T, fontWeight: 300, fontSize: 128, letterSpacing: "-0.05em", lineHeight: 1, marginTop: 36 }}>{["Test it", "yourself."].map((l, i) => <div key={l} style={{ opacity: e(4 + i * 8), transform: `translateY(${(1 - e(4 + i * 8)) * 30}px)` }}>{l}</div>)}</div>
      <div style={{ ...T, fontSize: 32, color: C.text2, marginTop: 30, maxWidth: 720, opacity: e(22) }}>The exact rules, the code and every trade are on OpenHedge. Run it, change it, break it.</div>
      <div style={{ display: "flex", gap: 16, marginTop: 40 }}><Pill size={28} o={e(30)} style={{ padding: "18px 36px" }}>Copy the strategy on OpenHedge</Pill><Pill size={28} o={e(36)} style={{ padding: "18px 36px", background: "rgba(255,255,255,0.82)" }}>Code in description</Pill></div>
      <div style={{ ...T, fontSize: 19, color: C.text2, marginTop: 30, opacity: e(44) * 0.8 }}>Not financial advice. Past performance does not guarantee future results.</div>
    </div>
    <Glass style={{ position: "absolute", left: 1140, top: 230, width: 640, padding: "30px 40px 34px", ...DARKGLASS, opacity: e(14), transform: `translateY(${(1 - e(14)) * 40}px) rotate(${(1 - e(14)) * 3}deg)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div><div style={{ ...T, fontSize: 30 }}>Trend Survivor</div><div style={{ ...T, fontSize: 20, color: C.text2 }}>BTC · 1h · EMA 20/100</div></div><Pill size={18}>Live</Pill></div>
      <div style={{ ...T, fontWeight: 300, fontSize: 92, letterSpacing: "-0.045em", color: POS, marginTop: 18, ...tabular }}>+{Math.round(109 * p)}%</div>
      <svg width={560} height={180} style={{ overflow: "visible", marginTop: 6 }}><defs><clipPath id="oc"><rect width={560 * p} height={200} y={-10} /></clipPath></defs><path clipPath="url(#oc)" d={smoothPath(pts)} fill="none" stroke={POS} strokeWidth={3.5} /></svg>
      <div style={{ display: "flex", gap: 34, marginTop: 18 }}>{[["Sharpe", "1.42"], ["Max DD", "−10.7%"], ["Trades", "581"]].map(([k, v], i) => <Stat key={k} k={k} v={v} o={e(40 + i * 5)} size={40} />)}</div>
    </Glass>
  </Wrap>);
};

// Takeaways v3 · one active lesson at a time, big, with its number on the right
const TK = [["Views tell you nothing", "The most-viewed video made", "+1.3%", "in seven years"], ["Tiny samples lie", "Win rate shown on screen vs. tested", "−34 pts", "over thousands of trades"], ["Short charts get eaten by costs", "1 – 3 minute strategies that made money", "0 / 22", "after fees"], ["Vague rules, different results", "Trades two careful readers agreed on", "20%", "same video, same rules"]];
export const TakeawaysV3: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const per = 38, a = Math.min(3, Math.max(0, Math.floor((f - 10) / per)));
  const k = lin(10 + a * per, 22 + a * per);
  return (<Wrap bg={bg} prog={0.97}>
    <Header title="What 904,349 trades taught me" sub="Four things to check before you buy a course" />
    <div style={{ position: "absolute", left: 160, top: 330, width: 820 }}>
      {TK.map(([t], i) => { const on = i === a; const o = e(4 + i * 4); return (
        <div key={t} style={{ display: "flex", alignItems: "center", gap: 26, padding: "20px 0", borderTop: "1px solid rgba(255,255,255,0.12)", opacity: o * (on ? 1 : i < a ? 0.5 : 0.35) }}>
          <div style={{ width: 52, height: 52, borderRadius: 26, background: on ? "#fff" : "rgba(255,255,255,0.12)", color: on ? C.ctaText : C.text, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 500, fontSize: 24, textShadow: "none" }}>{i + 1}</div>
          <div style={{ ...T, fontWeight: on ? 400 : 300, fontSize: on ? 46 : 38, letterSpacing: "-0.025em" }}>{t}</div></div>); })}
    </div>
    <div style={{ position: "absolute", left: 1080, top: 360, width: 700, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, filter: k < 0.99 ? `blur(${(1 - k) * 10}px)` : undefined }}>
      <div style={{ ...T, fontSize: 30, color: C.text2 }}>{TK[a][1]}</div>
      <div style={{ ...T, fontWeight: 300, fontSize: 190, letterSpacing: "-0.055em", lineHeight: 1.05, ...tabular }}>{TK[a][2]}</div>
      <Pill size={24}>{TK[a][3]}</Pill>
    </div>
  </Wrap>);
};

// Monte Carlo fan
export const MonteCarlo: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const N = 36, n = 90, W = 1240, H = 440;
  const paths = Array.from({ length: N }, (_, k) => sampleCurve(n, 1000 + k * 7919, 0.465).map((v) => v - 100));
  const all = paths.flat(); const lo = Math.min(...all), hi = Math.max(...all);
  const y = (v: number) => H - ((v - lo) / (hi - lo)) * H, x = (i: number) => (i / (n - 1)) * W;
  const q = (i: number, p: number) => { const s = paths.map((pp) => pp[i]).sort((a, b) => a - b); return s[Math.floor(p * (N - 1))]; };
  const band = [...Array.from({ length: n }, (_, i) => [x(i), y(q(i, 0.9))] as const), ...Array.from({ length: n }, (_, i) => [x(n - 1 - i), y(q(n - 1 - i, 0.1))] as const)];
  const med = Array.from({ length: n }, (_, i) => [x(i), y(q(i, 0.5))] as const);
  const p = lin(6, 80, EASE_INOUT), bp = lin(70, 110);
  const fin = paths.map((pp) => pp[n - 1]).sort((a, b) => a - b);
  const loss = fin.filter((v) => v < 0).length / N;
  return (<Wrap bg={bg} prog={0.8}>
    <Header title="1,000 alternate histories" sub="Same trades, shuffled order · showing 36 paths" pills={["Monte Carlo", "10th – 90th percentile"]} />
    <svg width={W + 40} height={H + 20} style={{ position: "absolute", left: 160, top: 340, overflow: "visible" }}>
      <defs><clipPath id="mcC"><rect width={W * p} height={H + 40} y={-20} /></clipPath></defs>
      <line x1={0} x2={W} y1={y(0)} y2={y(0)} stroke="#fff" strokeOpacity={0.35} strokeDasharray="4 8" />
      <g clipPath="url(#mcC)">{paths.map((pp, k) => <path key={k} d={smoothPath(pp.map((v, i) => [x(i), y(v)] as const))} fill="none" stroke={pp[n - 1] < 0 ? NEG : "#fff"} strokeOpacity={0.22} strokeWidth={1.6} />)}</g>
      <path d={`M${band.map((b) => b.join(",")).join(" L")} Z`} fill={C.peach} opacity={0.22 * bp} />
      <path d={smoothPath(med)} fill="none" stroke={C.peach} strokeWidth={4} opacity={bp} />
      <text x={W + 16} y={y(0) + 7} fill={C.text2} fontFamily={display} fontSize={18}>0%</text>
    </svg>
    <div style={{ position: "absolute", left: 1500, top: 350, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Median outcome" v={`+${Math.round(fin[Math.floor(N / 2)] * bp)}%`} o={e(70)} color={C.peach} />
      <Stat k="Worst 10%" v={`${Math.round(fin[Math.floor(N * 0.1)])}%`} o={e(78)} />
      <Stat k="Chance of a loss" v={`${Math.round(loss * 100)}%`} o={e(86)} color={NEG} />
    </div>
  </Wrap>);
};

// Rolling Sharpe with threshold
export const RollingSharpe: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const r = rng(321); const n = 110; let v = 1.3; const s = Array.from({ length: n }, (_, i) => (v = Math.max(-0.8, Math.min(2.8, v + (1.7 - v) * 0.09 + (r() - 0.5) * 0.36 + (i > 58 && i < 70 ? -0.16 : 0)))));
  const ss = smooth(s, 3), W = 1300, H = 400, lo = -0.5, hi = 2.8;
  const y = (q: number) => H - ((q - lo) / (hi - lo)) * H, x = (i: number) => (i / (n - 1)) * W;
  const pts = ss.map((q, i) => [x(i), y(q)] as const), d = smoothPath(pts), p = lin(6, 90, EASE_INOUT);
  const above = ss.filter((q) => q >= 1).length / n;
  return (<Wrap bg={bg} prog={0.62}>
    <Header title="Is the edge still there?" sub="Rolling 12-month Sharpe ratio · after costs · 2017 – 2026" pills={["Threshold 1.0"]} />
    <svg width={W + 60} height={H + 50} style={{ position: "absolute", left: 160, top: 350, overflow: "visible" }}>
      <defs><clipPath id="rsA"><rect width={W * p} height={y(1)} y={-10} /></clipPath><clipPath id="rsB"><rect width={W * p} y={y(1)} height={H} /></clipPath><clipPath id="rsP"><rect width={W * p} height={H + 20} y={-10} /></clipPath></defs>
      {[0, 1, 2].map((g) => <g key={g}><line x1={0} x2={W} y1={y(g)} y2={y(g)} stroke="#fff" strokeOpacity={g === 1 ? 0.5 : 0.1} strokeDasharray={g === 1 ? "6 8" : undefined} /><text x={W + 16} y={y(g) + 7} fill={C.text2} fontFamily={display} fontSize={18}>{g.toFixed(1)}</text></g>)}
      <path clipPath="url(#rsA)" d={`${d} L${W},${y(1)} L0,${y(1)} Z`} fill={POS} opacity={0.22} />
      <path clipPath="url(#rsB)" d={`${d} L${W},${y(1)} L0,${y(1)} Z`} fill={NEG} opacity={0.3} />
      <path clipPath="url(#rsP)" d={d} fill="none" stroke="#fff" strokeWidth={3.5} />
      {["2017", "2019", "2021", "2023", "2025"].map((t, i) => <text key={t} x={(i / 4) * W} y={H + 40} fill={C.text2} fontFamily={display} fontSize={18} textAnchor="middle">{t}</text>)}
    </svg>
    <div style={{ position: "absolute", left: 160 + x(66) - 80, top: 350 + y(0.35), opacity: e(70) }}><Pill size={20}>2022 · edge faded</Pill></div>
    <div style={{ position: "absolute", left: 1560, top: 360, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Time above 1.0" v={`${Math.round(above * 100 * lin(40, 100))}%`} o={e(40)} color={POS} />
      <Stat k="Lowest" v={Math.min(...ss).toFixed(2)} o={e(50)} color={NEG} />
      <Stat k="Today" v={ss[n - 1].toFixed(2)} o={e(60)} />
    </div>
  </Wrap>);
};

// Trade log table
const TRADES = [["2025-03-04", "Long", "61,240", "66,980", 9.4], ["2025-04-11", "Short", "79,310", "76,050", 4.1], ["2025-05-02", "Long", "94,700", "92,880", -1.9], ["2025-06-19", "Long", "104,200", "108,900", 4.5], ["2025-07-08", "Short", "109,400", "111,300", -1.7], ["2025-08-21", "Long", "113,600", "119,800", 5.5], ["2025-09-30", "Short", "114,100", "108,700", 4.7], ["2025-10-15", "Long", "111,900", "110,400", -1.3]] as const;
export const TradeLog: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { f, lin, e } = useBase();
  const shown = TRADES.filter((_, i) => f > 10 + i * 10).length;
  const tot = TRADES.slice(0, shown).reduce((a, t) => a * (1 + t[4] / 100), 1) - 1;
  const cols = [240, 150, 190, 190, 170];
  return (<Wrap bg={bg} prog={0.45}>
    <Header title="Every trade, no cherry-picking" sub="Last 8 trades · BTCUSD · 1 contract · after fees" pills={["Full log in description"]} />
    <Glass style={{ position: "absolute", left: 160, top: 320, width: 1060, padding: "18px 34px", ...DARKGLASS, opacity: e(2) }}>
      <div style={{ display: "flex", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.18)" }}>{["Date", "Side", "Entry", "Exit", "Return"].map((h, i) => <div key={h} style={{ ...T, width: cols[i], fontSize: 20, color: C.text2, textAlign: i > 1 ? "right" : "left" }}>{h}</div>)}</div>
      {TRADES.map((t, i) => { const o = lin(10 + i * 10, 20 + i * 10); const hot = i === shown - 1 && f < 100; return (
        <div key={i} style={{ display: "flex", alignItems: "center", height: 56, borderBottom: "1px solid rgba(255,255,255,0.07)", opacity: o, transform: `translateY(${(1 - o) * 14}px)`, background: hot ? "rgba(255,255,255,0.06)" : "transparent" }}>
          <div style={{ ...T, width: cols[0], fontSize: 24, ...tabular }}>{t[0]}</div>
          <div style={{ width: cols[1] }}><Pill size={16}>{t[1]}</Pill></div>
          <div style={{ ...T, width: cols[2], fontSize: 24, textAlign: "right", ...tabular }}>{t[2]}</div>
          <div style={{ ...T, width: cols[3], fontSize: 24, textAlign: "right", ...tabular }}>{t[3]}</div>
          <div style={{ ...T, width: cols[4], fontSize: 26, textAlign: "right", color: t[4] > 0 ? POS : NEG, ...tabular }}>{t[4] > 0 ? "+" : ""}{t[4].toFixed(1)}%</div></div>); })}
    </Glass>
    <div style={{ position: "absolute", left: 1320, top: 340, display: "flex", flexDirection: "column", gap: 30 }}>
      <Stat k="Running total" v={`${tot >= 0 ? "+" : ""}${(tot * 100).toFixed(1)}%`} o={e(8)} color={POS} size={84} />
      <Stat k="Winners" v={`${TRADES.slice(0, shown).filter((t) => t[4] > 0).length} of ${shown}`} o={e(14)} />
      <Stat k="Average loser" v="−1.6%" o={e(20)} color={NEG} />
    </div>
  </Wrap>);
};

// Gross vs net
export const GrossVsNet: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const base = smooth(sampleCurve(160, 7578483, 0.43), 3).map((v, i, a) => v / a[0]);
  const gross = base.map((v, i) => v * Math.pow(1.0045, i) * 100 - 100), net = base.map((v) => v * 100 - 100);
  const W = 1280, H = 430, lo = Math.min(...net, 0), hi = Math.max(...gross);
  const y = (v: number) => H - ((v - lo) / (hi - lo)) * H, x = (i: number) => (i / (gross.length - 1)) * W;
  const g = gross.map((v, i) => [x(i), y(v)] as const), nn = net.map((v, i) => [x(i), y(v)] as const);
  const p = lin(6, 85, EASE_INOUT), gap = lin(70, 110);
  return (<Wrap bg={bg} prog={0.3}>
    <Header title="Same signals. Two very different results." sub="Cumulative return · gross vs. after fees, slippage and funding" pills={["Gross", "Net"]} />
    <svg width={W + 60} height={H + 20} style={{ position: "absolute", left: 160, top: 340, overflow: "visible" }}>
      <defs><clipPath id="gnC"><rect width={W * p} height={H + 40} y={-20} /></clipPath></defs>
      <g clipPath="url(#gnC)">
        <path d={`M${g.map((q) => q.join(",")).join(" L")} L${[...nn].reverse().map((q) => q.join(",")).join(" L")} Z`} fill={NEG} opacity={0.22 * gap} />
        <path d={smoothPath(g)} fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={3} strokeDasharray="10 8" />
        <path d={smoothPath(nn)} fill="none" stroke={C.peach} strokeWidth={4} />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 160 + W + 30, top: 340 + y(gross[gross.length - 1]) - 30, opacity: e(80) }}><Stat k="Gross" v={`+${Math.round(gross[gross.length - 1])}%`} o={1} size={48} /></div>
    <div style={{ position: "absolute", left: 160 + W + 30, top: 340 + y(net[net.length - 1]) - 30, opacity: e(88) }}><Stat k="Net" v={`+${Math.round(net[net.length - 1])}%`} o={1} size={48} color={C.peach} /></div>
    <div style={{ position: "absolute", left: 160 + W * 0.62, top: 340 + (y(gross[100]) + y(net[100])) / 2 - 20, opacity: e(95) }}><Pill size={22}>Costs took {Math.round(gross[gross.length - 1] - net[net.length - 1])} points</Pill></div>
  </Wrap>);
};

// Bollinger bands with touches
export const Bollinger: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const pr = smooth(sampleCurve(150, 24681357, 0.48), 1), n = pr.length, k = 14;
  const mid = pr.map((_, i) => { const s = pr.slice(Math.max(0, i - k), i + 1); return s.reduce((a, b) => a + b, 0) / s.length; });
  const sd = pr.map((_, i) => { const s = pr.slice(Math.max(0, i - k), i + 1); const m = mid[i]; return Math.sqrt(s.reduce((a, b) => a + (b - m) ** 2, 0) / s.length) || 0.5; });
  const up = mid.map((m, i) => m + 2 * sd[i]), dn = mid.map((m, i) => m - 2 * sd[i]);
  const W = 1300, H = 430, lo = Math.min(...dn.slice(5)), hi = Math.max(...up.slice(5));
  const y = (v: number) => H - ((v - lo) / (hi - lo)) * H, x = (i: number) => (i / (n - 1)) * W;
  const touches = pr.map((v, i) => (i > 8 && v <= dn[i] + sd[i] * 0.25 && !(pr[i - 1] <= dn[i - 1] + sd[i - 1] * 0.25) ? i : -1)).filter((i) => i > 0).slice(0, 6);
  const p = lin(6, 90, EASE_INOUT);
  const bandPath = `M${up.slice(5).map((v, i) => `${x(i + 5)},${y(v)}`).join(" L")} L${dn.slice(5).map((v, i) => `${x(i + 5)},${y(v)}`).reverse().join(" L")} Z`;
  return (<Wrap bg={bg} prog={0.52}>
    <Header title="Buy the lower band?" sub="ETHUSD · daily · Bollinger 14, 2σ · sample window" pills={["Mean reversion", `${touches.length} touches`]} />
    <svg width={W + 40} height={H + 20} style={{ position: "absolute", left: 160, top: 340, overflow: "visible" }}>
      <defs><clipPath id="bbC"><rect width={W * p} height={H + 60} y={-30} /></clipPath></defs>
      <g clipPath="url(#bbC)">
        <path d={bandPath} fill="#fff" opacity={0.08} />
        <path d={smoothPath(up.slice(5).map((v, i) => [x(i + 5), y(v)] as const))} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
        <path d={smoothPath(dn.slice(5).map((v, i) => [x(i + 5), y(v)] as const))} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
        <path d={smoothPath(mid.slice(5).map((v, i) => [x(i + 5), y(v)] as const))} fill="none" stroke="#fff" strokeOpacity={0.3} strokeDasharray="5 8" strokeWidth={2} />
        <path d={smoothPath(pr.map((v, i) => [x(i), y(v)] as const))} fill="none" stroke={C.peach} strokeWidth={3.5} />
      </g>
      {touches.map((i, j) => { const o = lin(6 + (i / n) * 84, 12 + (i / n) * 84); const win = pr[Math.min(n - 1, i + 8)] > pr[i]; return <g key={i} opacity={o}><circle cx={x(i)} cy={y(pr[i])} r={11 * o} fill={win ? POS : NEG} /><circle cx={x(i)} cy={y(pr[i])} r={22} fill="none" stroke={win ? POS : NEG} strokeOpacity={0.4} /></g>; })}
    </svg>
    <div style={{ position: "absolute", left: 1560, top: 350, display: "flex", flexDirection: "column", gap: 28 }}>
      <Stat k="Touches" v={`${touches.length}`} o={e(60)} />
      <Stat k="Bounced within 8 days" v={`${touches.filter((i) => pr[Math.min(n - 1, i + 8)] > pr[i]).length} of ${touches.length}`} o={e(68)} color={POS} />
      <Stat k="After fees" v="+0.4% avg" o={e(76)} />
    </div>
  </Wrap>);
};

// Research pipeline funnel (horizontal)
const STAGES = [["Strategies from YouTube", 100, "collected"], ["Coded exactly", 64, "rules clear enough"], ["Profitable gross", 23, "before any cost"], ["Survive fees + slippage", 4, "real fee schedule"], ["Hold out-of-sample", 1, "2025 – 2026"]] as const;
export const Pipeline: React.FC<P> = ({ bg = "mixHorizon" }) => {
  const { lin, e } = useBase();
  const W = 300, G = 30;
  return (<Wrap bg={bg} prog={0.12}>
    <Header title="From 100 strategies to one" sub="Each stage removes the ones that only worked on screen" pills={["904,349 trades", "9 years"]} />
    <svg width={1700} height={10} style={{ position: "absolute", left: 160, top: 560, overflow: "visible" }}>
      <line x1={W / 2} x2={W / 2 + (STAGES.length - 1) * (W + G) * lin(10, 90, EASE_INOUT)} y1={0} y2={0} stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
    </svg>
    {STAGES.map(([t, v, s], i) => { const o = e(8 + i * 14); const last = i === STAGES.length - 1; const cnt = Math.round(v * lin(8 + i * 14, 30 + i * 14)); return (
      <Glass key={t} style={{ position: "absolute", left: 160 + i * (W + G), top: 380, width: W, height: 410, padding: "28px 28px", ...(last ? { background: "linear-gradient(180deg, rgba(242,211,190,0.28), rgba(242,211,190,0.10))", border: "1px solid rgba(242,211,190,0.6)" } : DARKGLASS), opacity: o, transform: `translateY(${(1 - o) * 40}px)` }}>
        <Pill size={16}>Step {i + 1}</Pill>
        <div style={{ ...T, fontWeight: 300, fontSize: 120, letterSpacing: "-0.05em", marginTop: 24, color: last ? C.peach : C.text, ...tabular }}>{cnt}</div>
        <div style={{ ...T, fontSize: 26, marginTop: 6, lineHeight: 1.2 }}>{t}</div>
        <div style={{ ...T, fontSize: 20, color: C.text2, marginTop: 8 }}>{s}</div>
        <div style={{ position: "absolute", left: 28, right: 28, bottom: 26, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.12)" }}><div style={{ width: `${v * lin(8 + i * 14, 40 + i * 14)}%`, height: "100%", borderRadius: 3, background: last ? C.peach : "#fff" }} /></div>
      </Glass>); })}
  </Wrap>);
};
