import React from "react";
import { Bg, BgMode } from "../style/Bg";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { NegBackground } from "../style/Backgrounds";
import { C, T, display } from "../style/tokens";
import { enter } from "./common";
import { Pill } from "../style/ui";

export const Outro: React.FC<{ bg?: BgMode }> = ({ bg = "neg" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = (d: number) => enter(f, fps, d);
  return (
    <Bg mode={bg}>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: display, fontWeight: 300, color: C.text, fontSize: T.xl, letterSpacing: "-0.03em", opacity: e(0), transform: `translateY(${(1 - e(0)) * 30}px)` }}>Test it yourself.</div>
        <div style={{ display: "flex", gap: 24, marginTop: 56 }}>
          <div style={{ padding: "18px 40px", borderRadius: 999, background: "#fff", color: C.ctaText, fontFamily: display, fontWeight: 500, fontSize: 30, opacity: e(10), transform: `scale(${0.9 + 0.1 * e(10)})` }}>Copy the strategy on OpenHedge</div>
          <Pill size={30} o={e(16)} style={{ padding: "18px 40px", background: "rgba(255,255,255,0.85)" }}>Code in description</Pill>
        </div>
        <div style={{ position: "absolute", bottom: 60, fontFamily: display, color: C.text2, fontSize: 22, opacity: e(24) }}>Not financial advice. Past performance does not guarantee future results.</div>
      </div>
    </Bg>
  );
};
