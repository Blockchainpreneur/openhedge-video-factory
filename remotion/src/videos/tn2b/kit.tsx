// TN2 v2 (tn2b) shared kit (orchestrator-owned; act agents import, never edit; copy under a new name inside YOUR fig file for a variant).
// Re-exports the verified v1 motif PBox (push + range box, dir "up" = P, "down" = B) and helpers, plus the person photo devices.
import React from "react";
import { Img, staticFile } from "remotion";
import { C, display } from "../../style/tokens";
import { rp, lerp, EZ } from "../gpt2/hooks";
export { PBox, MINUS, pct, Scene, Ambient, Svg, Lb, Big, Pill, W, dr, Glow, path, count, TickRing, QMark, slam, shake, fmtN } from "../tn2/kit";
export { Rings, Rays } from "../orb2/figs/01";

/** Real photo of Patrick Nill in a circle with luminous rings (HTML element: place it in a native spec, NOT inside an <svg>).
 *  src = SRC.photos.face | hero | desk. at = local s when it appears. r = radius px. Ring draws on, ticks rotate, slow push-in (never static). */
export const PhotoDisc: React.FC<{ src: string; t: number; at?: number; x: number; y: number; r?: number; ring?: string; zoom?: number; o?: number }> = ({ src, t, at = 0, x, y, r = 260, ring = C.peach, zoom = 1, o = 1 }) => {
  const e = rp(t, at, 0.6, EZ); if (e <= 0) return null; const d = rp(t, at + 0.1, 0.9); const k = (0.86 + 0.14 * e) * (1 + 0.025 * Math.min(1, (t - at) / 6));
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, opacity: e * o, transform: `scale(${k})` }}>
    <div style={{ position: "absolute", inset: 6, borderRadius: "50%", overflow: "hidden", background: "#0b1418" }}>
      <Img src={staticFile(src)} style={{ position: "absolute", left: "50%", top: "50%", height: `${100 * zoom * (1.04 + 0.03 * Math.sin(t * 0.6))}%`, transform: "translate(-50%,-50%)", objectFit: "cover" }} />
    </div>
    <svg width={r * 2 + 120} height={r * 2 + 120} style={{ position: "absolute", left: -60, top: -60, overflow: "visible" }}>
      <circle cx={r + 60} cy={r + 60} r={r - 3} fill="none" stroke={ring} strokeWidth={3} strokeDasharray={`${2 * Math.PI * r * d} 9999`} transform={`rotate(-90 ${r + 60} ${r + 60})`} />
      <circle cx={r + 60} cy={r + 60} r={r + 18} fill="none" stroke={ring} strokeOpacity={0.35} strokeWidth={1.4} strokeDasharray="2 9" strokeDashoffset={-t * 12} />
      {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2 + t * 0.12; const r0 = r + 34, r1 = r0 + (i % 5 === 0 ? 16 : 7); return <line key={i} x1={r + 60 + Math.cos(a) * r0} y1={r + 60 + Math.sin(a) * r0} x2={r + 60 + Math.cos(a) * r1} y2={r + 60 + Math.sin(a) * r1} stroke="#fff" strokeOpacity={0.28 * d} strokeWidth={1.4} />; })}
    </svg>
  </div>;
};

/** Name plate (white pill + small role line) under/next to a photo. HTML element. */
export const NamePlate: React.FC<{ t: number; at?: number; x: number; y: number; name: string; role?: string; size?: number }> = ({ t, at = 0, x, y, name, role, size = 46 }) => {
  const e = rp(t, at, 0.45, EZ); if (e <= 0) return null;
  return <div style={{ position: "absolute", left: x - 400, width: 800, top: y + (1 - e) * 18, opacity: e, textAlign: "center" }}>
    <span style={{ display: "inline-block", padding: `${size * 0.34}px ${size * 0.8}px`, borderRadius: 999, background: "#fff", color: "#0A0A0A", fontFamily: display, fontWeight: 600, fontSize: size, lineHeight: 1, letterSpacing: "0.02em", transform: `scale(${lerp(0.85, 1, e)})` }}>{name}</span>
    {role && <div style={{ marginTop: 14, fontFamily: display, fontSize: size * 0.62, color: C.text2, letterSpacing: "0.06em" }}>{role}</div>}
  </div>;
};
