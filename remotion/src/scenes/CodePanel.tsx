import React from "react";
import { Bg, BgMode } from "../style/Bg";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { NegBackground, SampleTag } from "../style/Backgrounds";
import { C, mono, display } from "../style/tokens";
import { enter, exit } from "./common";

const CODE = `import yfinance as yf

px = yf.download("BTC-USD", start="2020-01-01")["Close"]
fast, slow = px.rolling(20).mean(), px.rolling(100).mean()
signal = (fast > slow).astype(int).shift(1)
ret = px.pct_change() * signal - 0.001 * signal.diff().abs()
print(f"Sharpe: {ret.mean() / ret.std() * 365**0.5:.2f}")`;

const KW = /\b(import|as|print|def|return|for|in)\b/g;
const hl = (line: string) => {
  const parts: React.ReactNode[] = [];
  let last = 0;
  line.replace(/("[^"]*"|f"[^"]*")|\b(import|as|print)\b|(\d+\.?\d*)/g, (m, str, kw, num, off) => {
    parts.push(line.slice(last, off));
    parts.push(<span key={off} style={{ color: str ? C.peach : kw ? "#9FC9D6" : "#E8C9A0" }}>{m}</span>);
    last = off + m.length;
    return m;
  });
  parts.push(line.slice(last));
  return parts;
};

export const CodePanel: React.FC<{ bg?: BgMode }> = ({ bg = "neg" }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const chars = Math.floor(interpolate(f, [10, 120], [0, CODE.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const shown = CODE.slice(0, chars);
  const e = enter(f, fps);
  const rot = interpolate(f, [0, durationInFrames], [-6, 2]);
  void KW;
  return (
    <Bg mode={bg}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", perspective: 1600, opacity: exit(f, durationInFrames) }}>
        <div style={{ width: 1400, padding: "36px 48px", borderRadius: 28, background: "rgba(255,255,255,0.06)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.14)", boxShadow: "0 40px 120px rgba(0,0,0,0.35)", transform: `rotateY(${rot}deg) rotateX(4deg) translateY(${(1 - e) * 60}px)`, opacity: e }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 26 }}>
            {[0, 1, 2].map((i) => <div key={i} style={{ width: 14, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.25)" }} />)}
            <div style={{ marginLeft: 18, fontFamily: display, color: C.text2, fontSize: 22 }}>strategy.py</div>
          </div>
          <pre style={{ margin: 0, fontFamily: mono, fontSize: 30, lineHeight: 1.55, color: C.text, whiteSpace: "pre-wrap" }}>
            {shown.split("\n").map((l, i, arr) => (
              <div key={i}>{hl(l)}{i === arr.length - 1 && <span style={{ opacity: Math.floor(f / 15) % 2 ? 0 : 1, color: C.peach }}>▍</span>}</div>
            ))}
          </pre>
        </div>
      </div>
      <SampleTag />
    </Bg>
  );
};
