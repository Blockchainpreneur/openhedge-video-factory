import React from "react";
import { Bg, BgMode } from "../style/Bg";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { NegBackground } from "../style/Backgrounds";
import { C, T, display, tabular } from "../style/tokens";
import { enter, exit } from "./common";
import { Pill } from "../style/ui";

export const ChapterCard: React.FC<{ n: number; title: string; bg?: BgMode }> = ({ n, title, bg = "neg" }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const e = enter(f, fps);
  const wipe = interpolate(f, [0, 18], [100, 0], { extrapolateRight: "clamp" });
  return (
    <Bg mode={bg}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 200px", gap: 80, opacity: exit(f, durationInFrames), clipPath: `inset(0 ${wipe}% 0 0)` }}>
        <div style={{ fontFamily: display, fontWeight: 300, fontSize: 420, lineHeight: 1, color: "transparent", WebkitTextStroke: bg === "neg" ? `2px ${C.peach}` : "3px #FFFFFF", textShadow: "none", ...tabular, transform: `translateX(${(1 - e) * -60}px)` }}>{String(n).padStart(2, "0")}</div>
        <div>
          <div style={{ opacity: enter(f, fps, 8) }}><Pill>Chapter {n} of 6</Pill></div>
          <div style={{ fontFamily: display, fontWeight: 300, color: C.text, fontSize: T.l + 8, letterSpacing: "-0.02em", marginTop: 16, opacity: enter(f, fps, 12), transform: `translateY(${(1 - enter(f, fps, 12)) * 24}px)` }}>{title}</div>
        </div>
      </div>
    </Bg>
  );
};
