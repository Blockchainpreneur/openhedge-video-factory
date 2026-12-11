import React from "react";
import { Bg, BgMode } from "../style/Bg";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { NegBackground, SampleTag } from "../style/Backgrounds";
import { C, display } from "../style/tokens";
import { enter, exit } from "./common";

// Sharpe ratio assembled term by term
export const Formula: React.FC<{ bg?: BgMode }> = ({ bg = "neg" }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const terms: { t: React.ReactNode; hl?: boolean }[] = [
    { t: "Sharpe" }, { t: "=" },
  ];
  const e = (i: number) => enter(f, fps, 6 + i * 10);
  const hl = enter(f, fps, 70);
  const style = (i: number): React.CSSProperties => ({ opacity: e(i), transform: `translateY(${(1 - e(i)) * 30}px)`, display: "inline-block" });
  return (
    <Bg mode={bg}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 40, fontFamily: display, fontWeight: 300, color: C.text, fontSize: 120, opacity: exit(f, durationInFrames) }}>
        <span style={style(0)}>{terms[0].t}</span>
        <span style={style(1)}>=</span>
        <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center" }}>
          <span style={{ ...style(2), position: "relative", padding: "0 20px" }}>
            <span style={{ position: "absolute", left: 0, right: 0, bottom: 18, height: 40, background: C.peach, opacity: 0.35 * hl, transformOrigin: "left", transform: `scaleX(${hl})`, borderRadius: 6 }} />
            <span style={{ position: "relative" }}>R<sub style={{ fontSize: 56 }}>p</sub> − R<sub style={{ fontSize: 56 }}>f</sub></span>
          </span>
          <span style={{ height: 4, width: 520 * e(3), background: C.text, margin: "10px 0", borderRadius: 2 }} />
          <span style={style(4)}>σ<sub style={{ fontSize: 56 }}>p</sub></span>
        </span>
      </div>
      <div style={{ position: "absolute", bottom: 150, width: "100%", textAlign: "center", fontFamily: display, color: C.text2, fontSize: 34, opacity: hl }}>excess return per unit of risk</div>
      <SampleTag />
    </Bg>
  );
};
