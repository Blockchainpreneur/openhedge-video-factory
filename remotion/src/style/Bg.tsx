import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { C } from "./tokens";
import { Grain } from "./Backgrounds";

export type BgMode = "neg" | "light" | "lightGrain" | "splitV" | "splitH" | "mixFade" | "diagonal" | "lightCardOnNeg" | "mixDeep" | "mixHorizon" | "mixHorizonLow" | "mixFadeDim" | "horizonThin" | "nightTeal" | "lavender" | "horizonClean" | "ink";
export const LIGHTISH: BgMode[] = ["light", "lightGrain", "splitV", "splitH", "mixFade", "diagonal", "lightCardOnNeg", "mixDeep"];

const NEG = `linear-gradient(180deg, ${C.negStops.join(", ")})`;
const LIGHT = `linear-gradient(180deg, ${C.lightStops.join(", ")})`;
const Blob: React.FC<{ x: number; y: number; r: number; color: string; o: number; dx: number; dy?: number }> = ({ x, y, r, color, o, dx, dy = 0 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x + f * dx - r, top: y + f * dy - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: o, background: `radial-gradient(circle, ${color} 0%, ${color}00 70%)` }} />;
};


// Cloud texture (openhedge.xyz sky): low-frequency fractal noise as soft white alpha, drifting slowly.
const Clouds: React.FC<{ mask?: string; o?: number; seed?: number }> = ({ mask = "linear-gradient(180deg, #000 0%, #000 40%, transparent 62%)", o = 0.55, seed = 5 }) => {
  const f = useCurrentFrame();
  const id = `cl${seed}`;
  return (
    <AbsoluteFill style={{ opacity: o, WebkitMaskImage: mask, maskImage: mask }}>
      <svg width={2600} height={1080} style={{ position: "absolute", left: -340 + f * 0.6, top: 0 }}>
        <filter id={id} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0018 0.0042" numOctaves={4} seed={seed} />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 2.2 -0.9" />
          <feGaussianBlur stdDeviation={6} />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} />
      </svg>
    </AbsoluteFill>
  );
};

const NegLayer: React.FC = () => (<AbsoluteFill style={{ background: NEG }}><Blob x={420} y={260} r={620} color={C.blobWarm} o={0.32} dx={0.5} /><Blob x={1500} y={760} r={700} color={C.blobCool} o={0.3} dx={-0.5} /><Blob x={1100} y={120} r={420} color={C.blobWarm} o={0.25} dx={-0.3} dy={0.3} /><Blob x={1250} y={520} r={520} color="#2F5A48" o={0.28} dx={-0.25} dy={0.1} /></AbsoluteFill>);
const LightLayer: React.FC<{ warm?: boolean }> = ({ warm }) => (<AbsoluteFill style={{ background: LIGHT }}><Blob x={300} y={300} r={700} color="#FFFFFF" o={0.35} dx={0.4} /><Blob x={1600} y={600} r={800} color="#B9C8EC" o={0.45} dx={-0.4} />{warm && <><Blob x={1500} y={1000} r={650} color={C.blobWarm} o={0.32} dx={-0.4} /><Blob x={200} y={950} r={500} color="#E7B79A" o={0.35} dx={0.3} /></>}</AbsoluteFill>);

export const Bg: React.FC<{ mode?: BgMode; children?: React.ReactNode }> = ({ mode = "neg", children }) => {
  const sk = (SKY_MODES as Record<string, SkySpec | undefined>)[mode];
  if (sk) return <AbsoluteFill><Sky spec={sk} /><AbsoluteFill>{children}</AbsoluteFill></AbsoluteFill>;
  const f = useCurrentFrame();
  const light = LIGHTISH.includes(mode);
  const wipe = interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.22, 1, 0.36, 1) });
  let layers: React.ReactNode;
  switch (mode) {
    case "light": layers = <LightLayer />; break;
    case "lightGrain": layers = <LightLayer warm />; break;
    case "splitV": layers = <><NegLayer /><AbsoluteFill style={{ clipPath: `inset(0 ${100 - 50 * wipe}% 0 0)` }}><LightLayer /></AbsoluteFill><div style={{ position: "absolute", top: 0, bottom: 0, left: `${50 * wipe}%`, width: 2, background: "rgba(255,255,255,0.5)" }} /></>; break;
    case "splitH": layers = <><NegLayer /><AbsoluteFill style={{ clipPath: `inset(0 0 ${100 - 46 * wipe}% 0)` }}><LightLayer /></AbsoluteFill></>; break;
    case "mixFade": layers = <AbsoluteFill style={{ background: `linear-gradient(180deg, #8FB0DA 0%, #C9C3DD 30%, #D9A98C 52%, #6B3F1E 72%, #0F2630 88%, #04090D 100%)` }}><Blob x={1500} y={300} r={700} color="#FFFFFF" o={0.3} dx={-0.4} /><Blob x={400} y={850} r={650} color={C.blobWarm} o={0.3} dx={0.4} /><Clouds /></AbsoluteFill>; break;
    case "mixDeep": layers = <AbsoluteFill style={{ background: `linear-gradient(180deg, #8FB0DA 0%, #C9C3DD 16%, #D9A98C 32%, #9C5B3A 46%, #6B3F1E 60%, #2E2410 74%, #0F2630 88%, #04090D 100%)` }}><Blob x={1400} y={120} r={600} color="#FFFFFF" o={0.28} dx={-0.4} /><Blob x={500} y={800} r={650} color={C.blobCool} o={0.3} dx={0.4} /><Clouds mask="linear-gradient(180deg, #000 0%, #000 20%, transparent 40%)" /></AbsoluteFill>; break;
    case "mixHorizon": layers = <AbsoluteFill style={{ background: `linear-gradient(180deg, #04090D 0%, #0F2630 26%, #2E2410 52%, #6B3F1E 70%, #B8774F 85%, #D9B8A8 95%, #C9C3DD 100%)` }}><Blob x={960} y={1230} r={900} color="#FFE6D2" o={0.35} dx={0.2} /><Blob x={300} y={200} r={600} color={C.blobCool} o={0.3} dx={0.3} /><Clouds mask="linear-gradient(0deg, #000 0%, #000 7%, transparent 21%)" o={0.45} seed={9} /></AbsoluteFill>; break;
    case "mixHorizonLow": layers = <AbsoluteFill style={{ background: `linear-gradient(180deg, #04090D 0%, #0B1D25 26%, #1F2A1E 50%, #4A2E17 68%, #8E5A3A 84%, #D2AE9C 95%, #C9C3DD 100%)` }}><Blob x={960} y={1180} r={820} color="#FFE6D2" o={0.3} dx={0.2} /><Blob x={1500} y={240} r={620} color={C.blobCool} o={0.32} dx={-0.3} /><Clouds mask="linear-gradient(0deg, #000 0%, #000 6%, transparent 18%)" o={0.4} seed={11} /></AbsoluteFill>; break;
    case "mixFadeDim": layers = <AbsoluteFill style={{ background: `linear-gradient(180deg, #8FB0DA 0%, #C9C3DD 30%, #D9A98C 52%, #6B3F1E 72%, #0F2630 88%, #04090D 100%)` }}><Blob x={1500} y={300} r={700} color="#FFFFFF" o={0.3} dx={-0.4} /><Blob x={400} y={850} r={650} color={C.blobWarm} o={0.3} dx={0.4} /><Clouds /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,9,13,0.62) 0%, rgba(4,9,13,0.42) 40%, rgba(4,9,13,0.12) 70%, rgba(4,9,13,0) 100%)" }} /></AbsoluteFill>; break;
    case "diagonal": layers = <><NegLayer /><AbsoluteFill style={{ clipPath: `polygon(0 0, ${62 * wipe}% 0, ${38 * wipe}% 100%, 0 100%)` }}><LightLayer /></AbsoluteFill></>; break;
    case "lightCardOnNeg": layers = <><NegLayer /><div style={{ position: "absolute", left: 70, right: 70, top: 60, bottom: 60, borderRadius: 56, overflow: "hidden", transform: `scale(${0.96 + 0.04 * wipe})`, opacity: wipe, boxShadow: "0 40px 120px rgba(0,0,0,0.35)" }}><LightLayer /></div></>; break;
    default: layers = <NegLayer />;
  }
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#04090D" }}>
      {layers}
      <AbsoluteFill style={light ? { textShadow: "0 1px 2px rgba(30,40,80,0.16), 0 6px 28px rgba(30,40,80,0.22)" } : undefined}>{children}</AbsoluteFill>
      <Grain opacity={mode === "lightGrain" ? 0.07 : light ? 0.045 : 0.05} />
    </AbsoluteFill>
  );
};

// Round 5 · parametric sky for background-only exploration
export type SkySpec = { stops: string; blobs?: [number, number, number, string, number, number, number?][]; clouds?: { mask: string; o: number; seed: number }[]; veil?: string; grain?: number };
export const Sky: React.FC<{ spec: SkySpec }> = ({ spec }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: "#04090D" }}>
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${spec.stops})` }}>
      {(spec.blobs ?? []).map(([x, y, r, c, o, dx, dy], i) => <Blob key={i} x={x} y={y} r={r} color={c} o={o} dx={dx} dy={dy} />)}
      {(spec.clouds ?? []).map((c, i) => <Clouds key={i} mask={c.mask} o={c.o} seed={c.seed} />)}
      {spec.veil && <AbsoluteFill style={{ background: spec.veil }} />}
    </AbsoluteFill>
    <Grain opacity={spec.grain ?? 0.05} />
  </AbsoluteFill>
);

// Round-5 winners promoted to named modes (user review 2026-11-22)
export const SKY_MODES: Record<string, SkySpec> = {"horizonThin": {"stops": "#04090D 0%, #0F2630 30%, #2E2410 58%, #6B3F1E 76%, #B8774F 90%, #D9B8A8 97%, #C9C3DD 100%", "blobs": [[960, 1260, 900, "#FFE6D2", 0.32, 0.2], [300, 200, 600, "#1E4A55", 0.3, 0.3]], "clouds": [{"mask": "linear-gradient(0deg, #000 0%, #000 4%, transparent 14%)", "o": 0.45, "seed": 9}]}, "nightTeal": {"stops": "#03080B 0%, #0A1C24 30%, #10303A 56%, #1E4450 74%, #5B6E74 88%, #A9B4BC 97%, #C9C3DD 100%", "blobs": [[960, 1220, 900, "#CFE3EA", 0.25, 0.2], [400, 240, 620, "#2F5A48", 0.3, 0.3]], "clouds": [{"mask": "linear-gradient(0deg, #000 0%, #000 7%, transparent 20%)", "o": 0.4, "seed": 21}]}, "lavender": {"stops": "#05070F 0%, #141A33 26%, #2E2440 50%, #6B4A5E 70%, #B88A92 86%, #D9C3D0 95%, #E2DCEE 100%", "blobs": [[960, 1230, 900, "#F2E0F0", 0.3, 0.2], [1500, 200, 600, "#1E2F55", 0.3, -0.3]], "clouds": [{"mask": "linear-gradient(0deg, #000 0%, #000 7%, transparent 21%)", "o": 0.45, "seed": 31}]}, "horizonClean": {"stops": "#04090D 0%, #0F2630 26%, #2E2410 52%, #6B3F1E 70%, #B8774F 85%, #D9B8A8 95%, #C9C3DD 100%", "blobs": [[960, 1230, 900, "#FFE6D2", 0.35, 0.2], [300, 200, 600, "#1E4A55", 0.3, 0.3]]}, "ink": {"stops": "#020507 0%, #06141A 40%, #0E1A16 66%, #2E2010 84%, #7A4C30 94%, #C9A08C 99%, #D0C4CC 100%", "blobs": [[960, 1260, 800, "#FFDCC4", 0.28, 0.2], [1400, 300, 600, "#1E4A55", 0.22, -0.2]], "clouds": [{"mask": "linear-gradient(0deg, #000 0%, #000 3%, transparent 10%)", "o": 0.4, "seed": 61}]}};
