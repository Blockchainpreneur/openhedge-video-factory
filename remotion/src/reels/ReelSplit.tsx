// Instagram Reel compositor: 720x1280, two stacked panels (generated 3D animation above, speaking clone below),
// compositor overlays for key words/numbers, word-timed captions at the seam. Audio is mixed outside Remotion (render --muted).
// Props come from reels/reels.py (props.json); media paths are relative to public/ (staticFile).
import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { display, mono, POS, NEG, EASE } from "../style/tokens";
import { SCENES } from "./scenes";

export type Overlay = { kind: "pill" | "number" | "compare"; text: string; sub?: string; tone?: "pos" | "neg" | "neutral"; at?: number; a?: string; b?: string };
export type Scene = { id: string; type: "hook" | "key" | "support" | "cta"; t0: number; t1: number; split?: number; overlays?: Overlay[] };
export type Media = { src: string; t0: number; t1: number; trim?: number; fit?: "cover" | "contain" };
export type ReelProps = {
  dur: number; split: number; scenes: Scene[]; words: [number, string][]; emphasis: string[];
  top: Media[]; bottom: Media[]; placeholder: boolean; label?: string; topScene?: string;
};

const W = 720, H = 1280;
const INK = "#0A0A0A";
const TEAL_DEEP = "#1F7F8A";
const toneBg = (t?: string) => (t === "neg" ? NEG : t === "pos" ? POS : "#FFFFFF");

// --- captions: 1-3 word chunks, never longer than ~0.9 s on screen past the last word ---
type Chunk = { t0: number; t1: number; words: string[] };
export const chunkWords = (words: [number, string][], dur: number): Chunk[] => {
  const out: Chunk[] = []; let cur: Chunk | null = null;
  words.forEach(([t, w], i) => {
    const next = i + 1 < words.length ? words[i + 1][0] : dur;
    const brk = /[.,:;!?…]$/.test(w);
    if (!cur) cur = { t0: t, t1: next, words: [] };
    cur.words.push(w); cur.t1 = next;
    if (brk || cur.words.length >= 3 || (next - t) > 0.55) { cur.t1 = Math.min(next, t + 0.9); out.push(cur); cur = null; }
  });
  if (cur) out.push(cur);
  return out;
};

const norm = (w: string) => w.toLowerCase().replace(/[¿¡.,:;!?…"“”()]/g, "");

const Captions: React.FC<{ words: [number, string][]; emphasis: string[]; y: number; dur: number }> = ({ words, emphasis, y, dur }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const chunks = React.useMemo(() => chunkWords(words, dur), [words, dur]);
  const c = chunks.find((k) => t >= k.t0 - 0.02 && t < k.t1);
  if (!c) return null;
  const local = (t - c.t0) * fps;
  const s = spring({ frame: local, fps, config: { damping: 18, stiffness: 260, mass: 0.6 } });
  const emph = new Set(emphasis.map(norm));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y - 38, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ transform: `translateY(${(1 - s) * 10}px) scale(${0.94 + 0.06 * s})`, opacity: Math.min(1, s * 1.4),
        background: "rgba(10,10,10,0.88)", borderRadius: 22, padding: "10px 22px", maxWidth: 600, textAlign: "center",
        fontFamily: display, fontWeight: 600, fontSize: 40, lineHeight: 1.12, color: "#FFFFFF", letterSpacing: -0.4,
        boxShadow: "0 10px 30px rgba(0,0,0,0.18)" }}>
        {c.words.map((w, i) => {
          const isE = emph.has(norm(w)) || /\d/.test(w);
          return <span key={i} style={{ color: isE ? POS : "#FFFFFF" }}>{w}{i < c.words.length - 1 ? " " : ""}</span>;
        })}
      </div>
    </div>
  );
};

// --- compositor overlays (precise type for words, numbers, comparisons) inside the top panel ---
const OverlayView: React.FC<{ o: Overlay; i: number; topH: number }> = ({ o, i, topH }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f - (o.at ?? 0) * fps, fps, config: { damping: 14, stiffness: 180, mass: 0.7 } });
  if (f < (o.at ?? 0) * fps) return null;
  const y = 236 + i * 118;  // below the IG top bar (~0-200 px)
  const base: React.CSSProperties = { position: "absolute", left: 0, right: 0, top: Math.min(y, topH - 170), display: "flex", justifyContent: "center",
    transform: `translateY(${(1 - s) * 26}px) scale(${0.85 + 0.15 * s})`, opacity: Math.min(1, s * 1.3) };
  if (o.kind === "number") return (
    <div style={base}><div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: display, fontWeight: 600, fontSize: 92, letterSpacing: -3, color: INK, fontVariantNumeric: "tabular-nums",
        textShadow: "0 2px 0 rgba(255,255,255,0.9)" }}>{o.text}</div>
      {o.sub && <div style={{ display: "inline-block", marginTop: 4, padding: "6px 16px", borderRadius: 999, background: toneBg(o.tone),
        border: "1px solid rgba(10,10,10,0.12)", fontFamily: display, fontWeight: 500, fontSize: 28, color: INK }}>{o.sub}</div>}
    </div></div>);
  if (o.kind === "compare") return (
    <div style={base}><div style={{ display: "flex", gap: 14, alignItems: "center" }}>
      {[o.a, o.b].map((v, k) => (
        <div key={k} style={{ padding: "10px 22px", borderRadius: 999, background: k === 0 ? "#FFFFFF" : toneBg(o.tone), border: "1px solid rgba(10,10,10,0.14)",
          fontFamily: display, fontWeight: 600, fontSize: 40, color: INK, fontVariantNumeric: "tabular-nums" }}>{v}</div>))}
      {o.text && <div style={{ fontFamily: mono, fontSize: 26, color: TEAL_DEEP }}>{o.text}</div>}
    </div></div>);
  return (
    <div style={base}><div style={{ padding: "10px 24px", borderRadius: 999, background: toneBg(o.tone), border: "1px solid rgba(10,10,10,0.14)",
      fontFamily: display, fontWeight: 600, fontSize: 36, color: INK, boxShadow: "0 8px 24px rgba(10,10,10,0.08)" }}>{o.text}</div></div>);
};

const Placeholder: React.FC<{ title: string; sub: string; tone: "top" | "bottom" }> = ({ title, sub, tone }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: tone === "top" ? "#FFFFFF" : "#E9ECEF", alignItems: "center", justifyContent: "center" }}>
      {tone === "bottom" && <div style={{ position: "absolute", width: 210, height: 210, borderRadius: 999, top: 120, background: "#D3D8DD",
        transform: `scale(${1 + 0.015 * Math.sin(f / 9)})` }} />}
      <div style={{ position: "absolute", bottom: tone === "top" ? 120 : 210, textAlign: "center", fontFamily: mono, color: "#6B7280" }}>
        <div style={{ fontSize: 24, letterSpacing: 1 }}>{title}</div><div style={{ fontSize: 20, marginTop: 6 }}>{sub}</div>
      </div>
    </AbsoluteFill>);
};

const Clip: React.FC<{ m: Media; fps: number }> = ({ m, fps }) => (
  <Sequence from={Math.round(m.t0 * fps)} durationInFrames={Math.max(1, Math.round((m.t1 - m.t0) * fps))}>
    <AbsoluteFill>
      <OffthreadVideo src={staticFile(m.src)} muted startFrom={Math.round((m.trim ?? 0) * fps)}
        style={{ width: "100%", height: "100%", objectFit: m.fit ?? "cover" }} />
    </AbsoluteFill>
  </Sequence>
);

export const ReelSplit: React.FC<ReelProps> = (p) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const sc = p.scenes.find((s) => t >= s.t0 && t < s.t1) ?? p.scenes[p.scenes.length - 1];
  // split may change per scene; ease between scenes so the seam never jumps
  const prev = p.scenes[Math.max(0, p.scenes.indexOf(sc) - 1)];
  const k = interpolate(t, [sc.t0, sc.t0 + 0.35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });
  const split = (prev.split ?? p.split) + ((sc.split ?? p.split) - (prev.split ?? p.split)) * k;
  const topH = Math.round(H * split);
  const Code = p.topScene ? SCENES[p.topScene] : undefined; // upper panel rendered by code (default); it owns its own type
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      {/* upper panel: generated 3D animation on white */}
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: topH, overflow: "hidden", background: "#FFFFFF" }}>
        {Code ? <Code /> : p.top.length ? p.top.map((m, i) => <Clip key={i} m={m} fps={fps} />) : <Placeholder tone="top" title="PANEL SUPERIOR · MAGI-2" sub="pendiente: Higgsfield" />}
        {!Code && p.scenes.map((s) => (
          <Sequence key={s.id} from={Math.round(s.t0 * fps)} durationInFrames={Math.max(1, Math.round((s.t1 - s.t0) * fps))}>
            {(s.overlays ?? []).map((o, i) => <OverlayView key={i} o={o} i={i} topH={topH} />)}
          </Sequence>))}
      </div>
      {/* lower panel: the speaking clone */}
      <div style={{ position: "absolute", left: 0, top: topH, width: W, height: H - topH, overflow: "hidden", background: "#E9ECEF" }}>
        {p.bottom.length ? p.bottom.map((m, i) => <Clip key={i} m={m} fps={fps} />) : <Placeholder tone="bottom" title="PANEL INFERIOR · CLON" sub="pendiente: lip-sync Higgsfield" />}
      </div>
      {/* seam: hairline + soft contact shadow */}
      <div style={{ position: "absolute", left: 0, right: 0, top: topH - 1, height: 2, background: "rgba(10,10,10,0.10)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: topH, height: 18, background: "linear-gradient(rgba(10,10,10,0.10), rgba(10,10,10,0))" }} />
      <Captions words={p.words} emphasis={p.emphasis} y={topH} dur={p.dur} />
      {p.placeholder && (
        <div style={{ position: "absolute", top: 18, left: 18, padding: "6px 14px", borderRadius: 999, background: "#FF9B8F",
          fontFamily: mono, fontSize: 18, color: INK }}>{p.label ?? "LAYOUT CHECK · NO PUBLICAR"}</div>)}
    </AbsoluteFill>
  );
};
