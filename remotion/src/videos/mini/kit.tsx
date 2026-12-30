// MINI: Apple-like minimal. One object, empty space, everything is a transformation of what was already there.
import React from "react";
import { Easing, Img, staticFile, useCurrentFrame } from "remotion";
import CU from "../astra2/cues.json";
import S4 from "../../estilo2/sil4.json";
export { Easing, Img, staticFile, useCurrentFrame };
export const UP = "#12c76a", DN = "#ff3b30", FX = Easing.bezier(0.7, 0, 0.12, 1), OUT = Easing.bezier(0.16, 1, 0.3, 1), D = 1866;
const C = CU as unknown as Record<string, { start: number; cues: Record<string, number> }>;
export const T = (a: 1 | 2, c: string) => { const q = C[a === 1 ? "01_cold" : "02_setup"]; return Math.round((q.start + q.cues[c]) * 30); };
export const pr = (f: number, a: number, d: number, e = FX) => e(Math.max(0, Math.min(1, (f - a) / d)));
/** Value that glides from target to target. */
export const tw = (f: number, v: number, l: [number, number, number?][], e = FX) => { for (const [a, to, d = 24] of l) if (f > a) v += (to - v) * pr(f, a, d, e); return v; };
export const flips = (f: number, l: number[], s = 0) => (l.filter((a) => f >= a).length + s) % 2;
/** Number or word: rises softly, leaves softly. */
export const Tx: React.FC<{ x?: number; y: number; s: number; at: number; out?: number; c?: string; w?: number; children: React.ReactNode }> = ({ x = 960, y, s, at, out = 1e9, c = "currentColor", w = 600, children }) => { const f = useCurrentFrame(), p = pr(f, at, 18, OUT), q = pr(f, out, 9); return f < at || q >= 1 ? null : <text x={x} y={y + (1 - p) * s * 0.35 - q * s * 0.2} textAnchor="middle" fontFamily="Geist" fontWeight={w} fontSize={s} letterSpacing="-0.05em" fill={c} opacity={Math.min(1, p * 1.4) * (1 - q)} style={{ fontVariantNumeric: "tabular-nums", filter: p < 0.98 || q > 0 ? `blur(${((1 - p) + q) * 9}px)` : undefined }}>{children}</text>; };
export const Claude: React.FC<{ x: number; y: number; s: number; white: boolean; o?: number; rot?: number }> = ({ x, y, s, white, o = 1, rot = 0 }) => s < 1 ? null : <image href={staticFile("logos/claude.svg")} x={-s / 2} y={-s / 2} width={s} height={s} transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} style={{ filter: `brightness(0)${white ? " invert(1)" : ""}` }} />;
export const Wrap: React.FC<{ w: number; z?: number; children: React.ReactNode }> = ({ w, z = 1, children }) => <div style={{ position: "absolute", inset: 0, background: w ? "#fff" : "#000", color: w ? "#000" : "#fff", ["--bg" as never]: w ? "#fff" : "#000", overflow: "hidden", isolation: "isolate" }}><svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>{children}</g></svg>
  <div style={{ position: "absolute", right: 44, bottom: 36, display: "flex", alignItems: "center", gap: 10, mixBlendMode: "difference", color: "#fff" }}><svg width={26} height={26} viewBox="3 3 34 34"><g fill="none" stroke="#fff" strokeWidth={2.2}><circle cx="20" cy="20" r="16" /><ellipse cx="20" cy="20" rx="8" ry="16" /><path d="M20 4v32" /></g></svg><span style={{ fontFamily: "Geist", fontWeight: 500, fontSize: 22, letterSpacing: "-0.03em", lineHeight: 1 }}>OpenHedge</span></div></div>;
export const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
type P2 = [number, number];
export const sil = (n: string): { w: number; h: number; p: number[][] } => (S4 as never)[n];
/** Resample a polyline to n points of equal spacing. */
export const rs = (p: P2[], n: number): P2[] => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const t = L[L.length - 1] || 1; let j = 0; return Array.from({ length: n }, (_, i) => { const q = (i / (n - 1)) * t; while (j < p.length - 2 && L[j + 1] < q) j++; const u = (q - L[j]) / (L[j + 1] - L[j] || 1); return [p[j][0] + (p[j + 1][0] - p[j][0]) * u, p[j][1] + (p[j + 1][1] - p[j][1]) * u] as P2; }); };
export const Loc: React.FC<{ x: number; y: number; r: number; open: number; o?: number }> = ({ x, y, r, open, o = 1 }) => <path d={`M${x - r * 0.52} ${y - r * 0.7}V${y - r * 1.16}a${r * 0.52} ${r * 0.52} 0 0 1 ${r * 1.04} 0V${y - r * 0.7}`} transform={`translate(0 ${-open * r * 0.42}) rotate(${open * -14} ${x - r * 0.52} ${y - r * 0.7})`} fill="none" stroke="currentColor" strokeWidth={r * 0.2} opacity={o} />;
