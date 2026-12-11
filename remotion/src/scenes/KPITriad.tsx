import React from "react";
import { Bg, BgMode } from "../style/Bg";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { NegBackground } from "../style/Backgrounds";
import { C, display, tabular, EASE, POS, NEG } from "../style/tokens";
import { Pill, Glass, Header, Progress } from "../style/ui";
import { enter, exit, clamp, sampleCurve, smooth, smoothPath } from "./common";

const W = 410, H = 120;
const Line: React.FC<{ data: number[]; p: number; color: string; area?: boolean; base?: number }> = ({ data, p, color, area }) => {
  const mn = Math.min(...data), mx = Math.max(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * W, H - ((v - mn) / (mx - mn || 1)) * H] as const);
  const d = smoothPath(pts);
  const id = `g${color.replace("#", "")}`;
  return (
    <svg width={W} height={H} style={{ overflow: "visible" }}>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={color} stopOpacity={0.35} /><stop offset="1" stopColor={color} stopOpacity={0} /></linearGradient>
        <clipPath id={`c${id}`}><rect width={W * p} height={H + 4} /></clipPath></defs>
      {area && <path d={`${d} L${W},${H} L0,${H} Z`} fill={`url(#${id})`} clipPath={`url(#c${id})`} />}
      <path d={d} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
    </svg>
  );
};
const Bars: React.FC<{ vals: number[]; p: number }> = ({ vals, p }) => {
  const mx = Math.max(...vals.map(Math.abs)), bw = W / vals.length - 10, mid = H * 0.7;
  return (
    <svg width={W} height={H}>
      <line x1={0} x2={W} y1={mid} y2={mid} stroke="rgba(255,255,255,0.2)" />
      {vals.map((v, i) => { const h = (Math.abs(v) / mx) * mid * interpolate(p, [i / vals.length * 0.6, i / vals.length * 0.6 + 0.4], [0, 1], clamp); return <rect key={i} x={i * (bw + 10)} y={v >= 0 ? mid - h : mid} width={bw} height={h} rx={5} fill={v >= 0 ? POS : NEG} />; })}
    </svg>
  );
};

type K = { label: string; to: number; dec: number; suffix?: string; delta: string; chart: (p: number) => React.ReactNode };
export const KPITriad: React.FC<{ bg?: BgMode }> = ({ bg = "neg" }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const kpis: K[] = [
    { label: "Sharpe ratio", to: 1.42, dec: 2, delta: "Buy & hold: 0.91", chart: (p) => <Line data={smooth(sampleCurve(80, 31, 0.46), 4)} p={p} color={C.line} /> },
    { label: "Max drawdown", to: -18.4, dec: 1, suffix: "%", delta: "Buy & hold: −77%", chart: (p) => <Line data={smooth(sampleCurve(80, 555, 0.5), 3).map((v, i, a) => v - Math.max(...a.slice(0, i + 1)))} p={p} color={NEG} area /> },
    { label: "CAGR", to: 22.7, dec: 1, suffix: "%", delta: "8 of 9 years green", chart: (p) => <Bars vals={[12, 31, -6, 44, 18, 27, 9, 22, 15]} p={p} /> },
  ];
  return (
    <Bg mode={bg}>
      <div style={{ position: "absolute", inset: 0, opacity: exit(f, durationInFrames) }}>
        <Header title="The numbers, after real costs" sub="Bitcoin hourly · 2017 – 2026 · 0.1% fee + 1 tick slippage per side" pills={["581 trades", "Long & short", "Out-of-sample 2024 – 2026"]} />
        <div style={{ position: "absolute", left: 120, right: 120, top: 380, display: "flex", gap: 32 }}>
          {kpis.map((k, i) => {
            const d = 14 + i * 8, e = enter(f, fps, d);
            const v = interpolate(f, [d, d + 24], [0, k.to], { ...clamp, easing: EASE });
            const p = interpolate(f, [d + 10, d + 60], [0, 1], { ...clamp, easing: EASE });
            return (
              <Glass key={i} style={{ flex: 1, height: 470, padding: "38px 40px", boxSizing: "border-box", opacity: e, transform: `translateY(${(1 - e) * 40}px)` }}>
                <div style={{ fontFamily: display, fontSize: 26, color: C.text2 }}>{k.label}</div>
                <div style={{ fontFamily: display, fontWeight: 300, fontSize: 112, letterSpacing: "-0.04em", color: C.text, marginTop: 6, ...tabular }}>{k.to < 0 && v < 0 ? "−" : ""}{Math.abs(v).toFixed(k.dec)}{k.suffix ?? ""}</div>
                <div style={{ marginTop: 6, opacity: enter(f, fps, d + 20) }}><Pill size={20}>{k.delta}</Pill></div>
                <div style={{ position: "absolute", left: 40, bottom: 40 }}>{k.chart(p)}</div>
              </Glass>
            );
          })}
        </div>
      </div>
      <Progress from={0.31} to={0.33} />
    </Bg>
  );
};
