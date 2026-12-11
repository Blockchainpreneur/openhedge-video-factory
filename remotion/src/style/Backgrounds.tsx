import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "./tokens";

// Frame-seeded animated grain via SVG turbulence (seed = frame).
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.05 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ mixBlendMode: "overlay", opacity, pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id={`g${frame}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g${frame})`} />
      </svg>
    </AbsoluteFill>
  );
};

// Radial blobs drawn as gradients (no CSS blur filter -> cheap to render), drifting 0.5px/frame.
const Blob: React.FC<{ x: number; y: number; r: number; color: string; o: number; dx: number; dy: number }> = ({ x, y, r, color, o, dx, dy }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: x + f * dx - r,
        top: y + f * dy - r,
        width: r * 2,
        height: r * 2,
        borderRadius: "50%",
        opacity: o,
        background: `radial-gradient(circle, ${color} 0%, ${color}00 70%)`,
      }}
    />
  );
};

export const NegBackground: React.FC<{ children?: React.ReactNode; grain?: boolean }> = ({ children, grain = true }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.negStops.join(", ")})`, overflow: "hidden" }}>
    <Blob x={420} y={260} r={620} color={C.blobWarm} o={0.32} dx={0.5} dy={0.15} />
    <Blob x={1500} y={760} r={700} color={C.blobCool} o={0.3} dx={-0.5} dy={-0.1} />
    <Blob x={1100} y={120} r={420} color={C.blobWarm} o={0.25} dx={-0.3} dy={0.35} />
    {children}
    {grain && <Grain opacity={0.05} />}
  </AbsoluteFill>
);

export const LightBackground: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.lightStops.join(", ")})`, overflow: "hidden" }}>
    <Blob x={300} y={300} r={700} color="#FFFFFF" o={0.35} dx={0.4} dy={0} />
    <Blob x={1600} y={600} r={800} color="#B9C8EC" o={0.45} dx={-0.4} dy={0.1} />
    {children}
    <Grain opacity={0.035} />
  </AbsoluteFill>
);

export const SampleTag: React.FC = () => null; // replaced by <Pill> in the header
