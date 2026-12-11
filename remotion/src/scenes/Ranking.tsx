import React from "react";
import { Bg, BgMode } from "../style/Bg";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { NegBackground } from "../style/Backgrounds";
import { C, display, tabular, EASE, NEG } from "../style/tokens";
import { Pill, Glass, Header, Progress } from "../style/ui";
import { enter, exit, clamp } from "./common";

const ROWS = [
  { name: "9/21 EMA scalping", sub: "NQ · 6,506 trades", claim: 90, test: 37 },
  { name: "SuperTrend + RSI", sub: "BTC · 16,532 trades", claim: 80, test: 30 },
  { name: "1-min 50/200 EMA", sub: "EURUSD · 20,516 trades", claim: 86, test: 34 },
  { name: "Order block retest", sub: "EURUSD · 1,498 trades", claim: 63, test: 33 },
  { name: "Smart money plan", sub: "EURUSD · 1,347 trades", claim: 60, test: 36 },
];
const BW = 760;
export const Ranking: React.FC<{ bg?: BgMode }> = ({ bg = "neg" }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const focus = interpolate(f, [100, 115], [0, 1], { ...clamp, easing: EASE });
  const FOCUS = 0;
  return (
    <Bg mode={bg}>
      <div style={{ position: "absolute", inset: 0, opacity: exit(f, durationInFrames) }}>
        <Header title="Win rate: what the video says vs. what I measured" sub="Same rules, coded exactly · thousands of trades · after costs" pills={["Claimed", "Tested"]} />
        <Glass style={{ position: "absolute", left: 120, right: 120, top: 370, padding: "28px 44px" }}>
          {ROWS.map((r, i) => {
            const d = 12 + i * 7, e = enter(f, fps, d);
            const pc = interpolate(f, [d + 4, d + 30], [0, 1], { ...clamp, easing: EASE });
            const pt = interpolate(f, [d + 14, d + 40], [0, 1], { ...clamp, easing: EASE });
            const dim = i === FOCUS ? 1 : 1 - 0.65 * focus;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", padding: "18px 0", borderTop: i ? "1px solid rgba(255,255,255,0.10)" : "none", opacity: e * dim, transform: `translateY(${(1 - e) * 16}px)` }}>
                <div style={{ width: 430 }}>
                  <div style={{ fontFamily: display, fontWeight: 400, fontSize: 32, color: C.text }}>{r.name}</div>
                  <div style={{ fontFamily: display, fontSize: 20, color: C.text2, marginTop: 2 }}>{r.sub}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ height: 14, width: BW * (r.claim / 100) * pc, borderRadius: 7, background: "rgba(255,255,255,0.28)" }} />
                    <span style={{ fontFamily: display, fontSize: 22, color: C.text2, opacity: pc, ...tabular }}>{r.claim}% claimed</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 10 }}>
                    <div style={{ height: 14, width: BW * (r.test / 100) * pt, borderRadius: 7, background: NEG }} />
                    <Pill size={18} o={pt}>{r.test}% tested</Pill>
                  </div>
                </div>
              </div>
            );
          })}
        </Glass>
        <div style={{ position: "absolute", right: 170, top: 400, opacity: focus, transform: `scale(${0.9 + 0.1 * focus})` }}>
          <Pill size={24}>Biggest gap: −53 points</Pill>
        </div>
      </div>
      <Progress from={0.44} to={0.46} />
    </Bg>
  );
};
