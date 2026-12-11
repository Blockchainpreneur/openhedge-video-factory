import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { EASE_INOUT } from "./tokens";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Blur-in style helper for keynote-like entrances.
export const blurIn = (x: number, px = 16): React.CSSProperties => ({ filter: x >= 0.999 ? undefined : `blur(${(1 - x) * px}px)`, opacity: x });

// Foreground bokeh: soft out-of-focus dots drifting with parallax (gives depth, no CSS filter).
const Bokeh: React.FC<{ seed: number }> = ({ seed }) => {
  const f = useCurrentFrame();
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const dots = Array.from({ length: 16 }, () => ({ x: r() * 1920, y: r() * 1080, rad: 14 + r() * 70, o: 0.05 + r() * 0.13, vx: (r() - 0.5) * 1.4, vy: -0.2 - r() * 0.8, warm: r() > 0.5 }));
  return (<AbsoluteFill style={{ pointerEvents: "none" }}>{dots.map((d, i) => {
    const x = ((d.x + f * d.vx) % 2100 + 2100) % 2100 - 90, y = ((d.y + f * d.vy) % 1260 + 1260) % 1260 - 90;
    return <div key={i} style={{ position: "absolute", left: x - d.rad, top: y - d.rad, width: d.rad * 2, height: d.rad * 2, borderRadius: "50%", opacity: d.o, background: `radial-gradient(circle, ${d.warm ? "#FFE3CF" : "#E6F2FF"} 0%, rgba(255,255,255,0) 68%)` }} />;
  })}</AbsoluteFill>);
};

// Light sweep across the frame (one pass).
const Sweep: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [from, to], [-0.4, 1.4], cl);
  if (f < from || f > to) return null;
  return <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "soft-light", background: `linear-gradient(105deg, rgba(255,255,255,0) ${p * 100 - 18}%, rgba(255,255,255,0.55) ${p * 100}%, rgba(255,255,255,0) ${p * 100 + 18}%)` }} />;
};

/** Living camera (v3, after user review): blur-in intro + soft blur-out + very gentle 3D tilt.
 *  NO light sweep, NO zoom/push, NO flying bokeh (user: "they ruin everything"). */
export const Dyn: React.FC<{ children: React.ReactNode; focus?: [number, number, number]; seed?: number }> = ({ children }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const intro = spring({ frame: f, fps, config: { damping: 200 }, durationInFrames: 22 });
  const out = interpolate(f, [D - 14, D], [0, 1], cl);
  const rx = Math.sin(f / 50) * 0.9, ry = Math.cos(f / 60) * 1.2;
  const blur = (1 - intro) * 22 + out * 14;
  return (
    <AbsoluteFill style={{ background: "#04090D", perspective: 2600, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
void Bokeh; void Sweep; void EASE_INOUT;
