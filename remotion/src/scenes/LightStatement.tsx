import React from "react";
import { Bg, BgMode } from "../style/Bg";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { LightBackground } from "../style/Backgrounds";
import { display, tabular, EASE } from "../style/tokens";
import { Pill } from "../style/ui";
import { enter, exit, clamp } from "./common";

// Light mode: white text only, very large, positive relevant statement.
export const LightStatement: React.FC<{ bg?: BgMode }> = ({ bg = "light" }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const big = enter(f, fps, 6), line = enter(f, fps, 22);
  const years = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  const shadow = "0 2px 30px rgba(40,60,110,0.25)";
  return (
    <Bg mode={bg}>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: exit(f, durationInFrames) }}>
        <div style={{ opacity: enter(f, fps), display: "flex", gap: 12 }}><Pill>Bitcoin · 2017 – 2026 · after fees</Pill><Pill style={{ background: "rgba(255,255,255,0.85)" }}>Sample data</Pill></div>
        <div style={{ fontFamily: display, fontWeight: 300, fontSize: 300, letterSpacing: "-0.05em", lineHeight: 1, color: "#fff", marginTop: 30, textShadow: shadow, opacity: big, transform: `scale(${0.94 + 0.06 * big})`, ...tabular }}>9 of 10</div>
        <div style={{ fontFamily: display, fontWeight: 400, fontSize: 96, letterSpacing: "-0.035em", color: "#fff", textShadow: shadow, opacity: line, transform: `translateY(${(1 - line) * 24}px)` }}>years ended positive.</div>
        <div style={{ display: "flex", gap: 22, marginTop: 70 }}>
          {years.map((y, i) => {
            const e = interpolate(f, [40 + i * 4, 52 + i * 4], [0, 1], { ...clamp, easing: EASE });
            const neg = y === 2022;
            return (
              <div key={y} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: e, transform: `translateY(${(1 - e) * 14}px)` }}>
                <div style={{ width: 34, height: 34, borderRadius: 17, background: neg ? "transparent" : "#fff", border: "2.5px solid #fff", boxShadow: neg ? "none" : shadow }} />
                <div style={{ fontFamily: display, fontSize: 24, color: "#fff", opacity: neg ? 0.7 : 1, ...tabular }}>{y}</div>
              </div>
            );
          })}
        </div>
      </div>
    </Bg>
  );
};
