import React from "react";
import { Bg, BgMode } from "../style/Bg";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { NegBackground } from "../style/Backgrounds";
import { C, display, tabular, EASE, EASE_INOUT, POS } from "../style/tokens";
import { Pill, Header, Progress } from "../style/ui";
import { enter, exit, clamp, sampleCurve, smooth, smoothPath, fmt } from "./common";

const W = 1180, H = 560, L = 120, T = 330;
const RAW = smooth(sampleCurve(260, 7578483, 0.43), 3);
const RET = RAW.map((v) => (v / RAW[0] - 1) * 100);
const MN = Math.min(...RET, 0), MX = Math.max(...RET);
const DD = Math.max(...RAW.map((v, i) => 1 - v / Math.max(...RAW.slice(0, i + 1))))* 100;
const PTS = RET.map((v, i) => [(i / (RET.length - 1)) * W, H - ((v - MN) / (MX - MN)) * H] as const);
const PATH = smoothPath(PTS);
const DDS = RAW.map((v, i) => 1 - v / Math.max(...RAW.slice(0, i + 1)));
const PEAK = DDS.indexOf(Math.max(...DDS)); // annotate the worst drawdown trough
const yAt = (x: number) => { const t = (x / W) * (PTS.length - 1), i = Math.floor(t), fr = t - i; const a = PTS[i], b = PTS[Math.min(i + 1, PTS.length - 1)]; return a[1] + (b[1] - a[1]) * fr; };

export const EquityCurve2D: React.FC<{ bg?: BgMode }> = ({ bg = "neg" }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const p = interpolate(f, [10, 95], [0, 1], { ...clamp, easing: EASE_INOUT });
  const hx = p * W, hy = yAt(hx);
    const peakShown = interpolate(p, [PEAK / RET.length, PEAK / RET.length + 0.04], [0, 1], clamp);
  const ticks = [MN, (MN + MX) / 2, MX].map((v) => Math.round(v / 50) * 50);
  const years = ["2017", "2019", "2021", "2023", "2026"];
  const kpis = [["Trades", "581"], ["Max drawdown", `−${fmt(DD, 1)}%`], ["Total", `+${fmt(RET[RET.length - 1], 0)}%`], ["Positive years", "9 of 10"]];
  return (
    <Bg mode={bg}>
      <div style={{ position: "absolute", inset: 0, opacity: exit(f, durationInFrames) }}>
        <Header title="Bitcoin, hourly, 2017 – 2026" sub="Cumulative net return per trade · after fees and slippage" pills={["Trend filter", "1× leverage"]} />
        <svg width={W + 80} height={H + 60} style={{ position: "absolute", left: L, top: T, overflow: "visible" }}>
          <defs>
            <linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={C.peach} stopOpacity={0.28} /><stop offset="1" stopColor={C.peach} stopOpacity={0} /></linearGradient>
            <clipPath id="rev"><rect width={hx} height={H + 10} /></clipPath>
          </defs>
          {ticks.map((v, i) => { const y = H - ((v - MN) / (MX - MN)) * H; return <g key={i}><line x1={0} x2={W} y1={y} y2={y} stroke={C.grid} strokeDasharray="2 10" strokeWidth={1.5} /><text x={W + 20} y={y + 8} fill={C.text2} fontFamily={display} fontSize={22}>{v > 0 ? "+" : ""}{v}%</text></g>; })}
          {years.map((y, i) => <text key={y} x={(i / (years.length - 1)) * W} y={H + 48} fill={C.text2} fontFamily={display} fontSize={22} textAnchor={i === 0 ? "start" : i === years.length - 1 ? "end" : "middle"}>{y}</text>)}
          <path d={`${PATH} L${W},${H} L0,${H} Z`} fill="url(#area)" clipPath="url(#rev)" />
          <path d={PATH} fill="none" stroke={C.line} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" clipPath="url(#rev)" />
          <circle cx={hx} cy={hy} r={26} fill={C.peach} opacity={0.18} />
          <circle cx={hx} cy={hy} r={9} fill="#fff" />
        </svg>
        <div style={{ position: "absolute", left: L + PTS[PEAK][0] - 90, top: T + PTS[PEAK][1] + 30, opacity: peakShown, transform: `translateY(${(1 - peakShown) * 10}px)` }}>
          <Pill size={20}>Worst drawdown −{fmt(DD, 1)}%</Pill>
        </div>
        <div style={{ position: "absolute", left: L + W + 170, top: T, width: 300 }}>
          {kpis.map(([k, v], i) => {
            const e = enter(f, fps, 20 + i * 6);
            return (
              <div key={k} style={{ padding: "22px 0", borderTop: i ? "1px solid rgba(255,255,255,0.14)" : "none", opacity: e, transform: `translateX(${(1 - e) * 20}px)` }}>
                <div style={{ fontFamily: display, fontSize: 22, color: C.text2 }}>{k}</div>
                <div style={{ fontFamily: display, fontWeight: 400, fontSize: 52, letterSpacing: "-0.03em", color: k === "Total" ? POS : C.text, ...tabular }}>{v}</div>
              </div>
            );
          })}
        </div>
      </div>
      <Progress from={0.36} to={0.38} />
    </Bg>
  );
};
void EASE;
