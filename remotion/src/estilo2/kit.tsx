import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, continueRender, delayRender, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import SIL from "./sil.json";

if (typeof document !== "undefined") {
  const h = delayRender("fonts");
  Promise.all(([["Geist", "400"], ["Geist", "500"], ["Geist", "600"]] as const).map(([n, w]) => new FontFace(n, `url(${staticFile(`fonts/${n}-${w}.woff2`)})`, { weight: w }).load().then((f) => document.fonts.add(f)))).finally(() => continueRender(h));
}
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const IO = Easing.bezier(0.76, 0, 0.24, 1);
export const k = (f: number, a: number, b: number, from: number, to: number, ease = OUT) => interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
export const W = 1920, H = 1080;

export type Ev = [frame: number, sound: string, gain?: number];
/** Sound follows the picture: one entry per visible event. */
export const Sfx: React.FC<{ ev: Ev[]; master?: number }> = ({ ev, master = 1 }) => (
  <>{ev.map(([f, s, g = 1], i) => <Sequence key={i} from={Math.max(0, Math.round(f))} layout="none"><Audio src={staticFile(`snd/${s}.wav`)} volume={g * master} /></Sequence>)}</>
);

type S = { w: number; h: number; t: string; d: string[] };
export const sil = SIL as unknown as Record<string, S>;
/** Silhouette with its anchor point (ax, ay in 0..1) pinned at (x, y); `width` in px. */
export const Sil: React.FC<{ n: string; x: number; y: number; width: number; ax?: number; ay?: number; flip?: boolean; rot?: number; fill?: string; opacity?: number }> = ({ n, x, y, width, ax = 0.5, ay = 0.5, flip, rot = 0, fill = "#000", opacity = 1 }) => {
  const s = sil[n], z = width / s.w;
  return <g opacity={opacity} fill={fill} transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -z : z} ${z}) translate(${-ax * s.w} ${-ay * s.h})`}><g transform={s.t || undefined}>{s.d.map((d, i) => <path key={i} d={d} />)}</g></g>;
};

/** The channel's "product": one glossy white candle. flat=1 turns it into a pure white shape (the hand-off into silhouettes). */
export const Candle: React.FC<{ x: number; y: number; s?: number; rot?: number; flat?: number; light?: number; led?: number; dark?: boolean; opacity?: number; id: string; h?: number }> = ({ x, y, s = 1, rot = 0, flat = 0, light = 0.36, led = 0, dark, opacity = 1, id, h = 300 }) => (
  <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs>
      <linearGradient id={`b${id}`} x1="0" x2="1"><stop offset="0" stopColor={dark ? "#0c0c0c" : "#6d6d6d"} /><stop offset={Math.max(0.02, light - 0.2)} stopColor={dark ? "#2a2a2a" : "#d9d9d9"} /><stop offset={light} stopColor={dark ? "#6a6a6a" : "#ffffff"} /><stop offset={Math.min(0.97, light + 0.3)} stopColor={dark ? "#1c1c1c" : "#b9b9b9"} /><stop offset="1" stopColor={dark ? "#050505" : "#2b2b2b"} /></linearGradient>
      <linearGradient id={`v${id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.62" stopColor="#000" stopOpacity="0.06" /><stop offset="1" stopColor="#000" stopOpacity="0.62" /></linearGradient>
      <filter id={`f${id}`} x="-1" y="-0.2" width="3" height="1.4"><feGaussianBlur stdDeviation="3.2" /></filter>
    </defs>
    <rect x={-6} y={-h / 2 - 92} width={12} height={h + 184} rx={6} fill={`url(#b${id})`} />
    <rect x={-64} y={-h / 2} width={128} height={h} rx={38} fill={`url(#b${id})`} />
    <rect x={-64} y={-h / 2} width={128} height={h} rx={38} fill={`url(#v${id})`} />
    <rect x={-64 + 128 * light - 9} y={-h / 2 + 26} width={18} height={h * 0.52} rx={9} fill="#fff" opacity={dark ? 0.16 : 0.75} filter={`url(#f${id})`} />
    <rect x={-64} y={h * 0.16} width={128} height={1.3} fill="#000" opacity={0.35} /><rect x={-64} y={h * 0.16 + 1.3} width={128} height={0.8} fill="#fff" opacity={0.3} />
    {led > 0 && <g opacity={led}><ellipse cx={22} cy={h * 0.27} rx={9} ry={14} fill="#46ff9a" opacity={0.35} filter={`url(#f${id})`} /><rect x={20.4} y={h * 0.27 - 5} width={3.2} height={10} rx={1.6} fill="#c9ffe0" /></g>}
    {flat > 0 && <g opacity={flat} fill="#fff"><rect x={-6} y={-h / 2 - 92} width={12} height={h + 184} rx={6} /><rect x={-64} y={-h / 2} width={128} height={h} rx={38} /></g>}
  </g>
);

/** Each word slides up into place behind a mask; leaves upwards with blur. No bounce, no fading letters. */
export const Words: React.FC<{ t: string; at: number; out?: number; x: number; y: number; size: number; color?: string; weight?: number; align?: "left" | "center" | "right"; step?: number; width?: number }> = ({ t, at, out = 1e9, x, y, size, color = "#fff", weight = 600, align = "left", step = 3, width = 1700 }) => {
  const f = useCurrentFrame(), o = k(f, out, out + 9, 0, 1, Easing.in(Easing.quad));
  if (f < at || o >= 1) return null;
  return (
    <div style={{ position: "absolute", left: align === "left" ? x : align === "center" ? x - width / 2 : x - width, top: y, width, textAlign: align, fontFamily: "Geist", fontWeight: weight, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.045em", color, opacity: 1 - o, filter: o ? `blur(${o * 16}px)` : undefined, transform: `translateY(${-o * 26}px)`, fontVariantNumeric: "tabular-nums" }}>
      {t.split("\n").map((line, li, all) => <div key={li}>{line.split(" ").map((w, i) => {
        const n = all.slice(0, li).join(" ").split(" ").filter(Boolean).length + i, p = k(f, at + n * step, at + n * step + 16, 1, 0);
        return <span key={i} style={{ display: "inline-block", overflow: "hidden", padding: "0.04em 0.05em 0.14em", margin: "-0.04em -0.05em -0.14em", marginRight: "0.17em" }}><span style={{ display: "inline-block", transform: `translateY(${p * 118}%)` }}>{w}</span></span>;
      })}</div>)}
    </div>
  );
};
export const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0, ...style }}>{children}</svg>;
export const Bg: React.FC<{ c?: string; children?: React.ReactNode }> = ({ c = "#000", children }) => <AbsoluteFill style={{ background: c, overflow: "hidden" }}>{children}</AbsoluteFill>;
export const rnd = random;
