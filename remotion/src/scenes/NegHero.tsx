import React from "react";
import { Bg, BgMode } from "../style/Bg";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { NegBackground } from "../style/Backgrounds";
import { C, display, tabular, EASE, POS } from "../style/tokens";
import { Pill, Glass, Progress } from "../style/ui";
import { enter, exit, clamp, sampleCurve, smooth, smoothPath, fmt } from "./common";

const Spark: React.FC<{ data: number[]; w: number; h: number; p: number; color: string }> = ({ data, w, h, p, color }) => {
  const mn = Math.min(...data), mx = Math.max(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - ((v - mn) / (mx - mn)) * h] as const);
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <path d={smoothPath(pts)} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
    </svg>
  );
};

export const NegHero: React.FC<{ bg?: BgMode }> = ({ bg = "neg" }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1, 1.03]);
  const n = interpolate(f, [8, 40], [0, 1_000_000], { ...clamp, easing: EASE });
  const l1 = enter(f, fps, 6), l2 = enter(f, fps, 30);
  const sp = interpolate(f, [50, 95], [0, 1], { ...clamp, easing: EASE });
  const widgets = [
    { label: "Trades simulated", value: "904,349", data: smooth(sampleCurve(60, 99, 0.42), 2), color: C.line },
    { label: "Strategies tested", value: "100", data: smooth(sampleCurve(60, 7, 0.5), 2), color: C.peach },
    { label: "Survived real fees", value: "1", data: smooth(sampleCurve(60, 4242, 0.4), 2), color: POS },
  ];
  return (
    <Bg mode={bg}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${push})`, opacity: exit(f, durationInFrames), display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 170 }}>
        <div style={{ opacity: enter(f, fps), transform: `translateY(${(1 - enter(f, fps)) * 12}px)`, display: "flex", gap: 12 }}>
          <Pill>Bitcoin · 1-hour · 2017 – 2026</Pill>
          <Pill style={{ background: "rgba(255,255,255,0.9)" }}>Sample data</Pill>
        </div>
        <div style={{ fontFamily: display, fontWeight: 600, fontSize: 168, letterSpacing: "-0.045em", lineHeight: 1, color: C.text, marginTop: 48, opacity: l1, transform: `translateY(${(1 - l1) * 30}px)`, ...tabular }}>
          {fmt(n)} backtests.
        </div>
        <div style={{ fontFamily: display, fontWeight: 600, fontSize: 168, letterSpacing: "-0.045em", lineHeight: 1.05, marginTop: 6, opacity: l2, transform: `translateY(${(1 - l2) * 30}px)`, ...(bg === "neg" ? { background: `linear-gradient(90deg, #FFFFFF 0%, ${C.peach} 60%, #E9A27C 100%)`, WebkitBackgroundClip: "text", color: "transparent", textShadow: "none" } : { color: "#fff" }) }}>
          One survived.
        </div>
        <div style={{ display: "flex", gap: 28, marginTop: 90 }}>
          {widgets.map((w, i) => {
            const e = enter(f, fps, 44 + i * 6);
            return (
              <Glass key={i} style={{ width: 400, height: 190, padding: "26px 30px", boxSizing: "border-box", opacity: e, transform: `translateY(${(1 - e) * 50}px)` }}>
                <div style={{ fontFamily: display, fontSize: 22, color: C.text2 }}>{w.label}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 14 }}>
                  <div style={{ fontFamily: display, fontWeight: 500, fontSize: 64, letterSpacing: "-0.03em", color: C.text, ...tabular }}>{w.value}</div>
                  <Spark data={w.data} w={150} h={60} p={sp} color={w.color} />
                </div>
              </Glass>
            );
          })}
        </div>
      </div>
      <Progress from={0} to={0.02} />
    </Bg>
  );
};
