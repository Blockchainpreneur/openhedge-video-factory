import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { C, display, tabular } from "./tokens";
import { enter } from "../scenes/common";

// White pill = tags / relevant info (both modes). Same font as everything else.
export const Pill: React.FC<{ children: React.ReactNode; size?: number; style?: React.CSSProperties; o?: number }> = ({ children, size = 22, style, o = 1 }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: `${size * 0.36}px ${size * 0.8}px`, borderRadius: 999, background: "#FFFFFF", color: C.ctaText, fontFamily: display, fontWeight: 500, fontSize: size, letterSpacing: "-0.01em", lineHeight: 1, whiteSpace: "nowrap", textShadow: "none", boxShadow: "0 6px 24px rgba(0,0,0,0.18)", opacity: o, ...tabular, ...style }}>{children}</span>
);

// iOS-style liquid glass surface (no backdrop-filter -> cheap to render)
export const Glass: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; r?: number }> = ({ children, style, r = 32 }) => (
  <div style={{ position: "relative", borderRadius: r, background: "linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.05) 100%)", border: "1px solid rgba(255,255,255,0.16)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.28), 0 30px 80px rgba(0,0,0,0.22)", ...style }}>{children}</div>
);

// Standard screen header: title + context line + pills (top-left), sample pill (top-right).
// `sample`: show the "Sample data" pill. Real videos pass false and show only numbers from real runs.
export const Header: React.FC<{ title: string; sub?: string; pills?: string[]; delay?: number; sample?: boolean }> = ({ title, sub, pills = [], delay = 0, sample = true }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = enter(f, fps, delay);
  return (
    <>
      <div style={{ position: "absolute", left: 120, top: 92, opacity: e, transform: `translateY(${(1 - e) * 16}px)`, filter: e < 0.999 ? `blur(${(1 - e) * 12}px)` : undefined }}>
        <div style={{ fontFamily: display, fontWeight: 400, fontSize: 56, letterSpacing: "-0.025em", color: C.text }}>{title}</div>
        {sub && <div style={{ fontFamily: display, fontSize: 26, color: C.text2, marginTop: 6 }}>{sub}</div>}
        {pills.length > 0 && (
          <div style={{ display: "flex", gap: 12, marginTop: 22 }}>
            {pills.map((p, i) => { const pe = enter(f, fps, delay + 6 + i * 3); return <Pill key={i} size={20} o={pe} style={{ transform: `scale(${0.92 + 0.08 * pe})` }}>{p}</Pill>; })}
          </div>
        )}
      </div>
      {sample && <div style={{ position: "absolute", right: 120, top: 100, opacity: enter(f, fps, delay + 4) }}>
        <Pill size={18} style={{ background: "rgba(255,255,255,0.92)" }}>Sample data</Pill>
      </div>}
    </>
  );
};

// Thin chapter progress bar at the bottom.
export const Progress: React.FC<{ from?: number; to?: number }> = ({ from = 0.32, to = 0.36 }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(f, [0, durationInFrames], [from, to]);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 4, background: "rgba(255,255,255,0.10)" }}>
      <div style={{ width: `${p * 100}%`, height: "100%", background: C.peach }} />
    </div>
  );
};
