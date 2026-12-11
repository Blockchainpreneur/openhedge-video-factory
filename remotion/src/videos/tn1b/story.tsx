// Story devices shared by TN1B acts (orchestrator-owned: act agents import, never edit).
// Portrait (real photo in a thin luminous frame + name pill; SVG <image>, no CSS filters) · Tag (small "THE LEGEND SAYS" / "THE STORY SAYS" / "SCHEMATIC" pill)
// Re-exported from v1 (read-only reuse): Shell (hex lattice idle motion), QMark ("?" → "!"), NineOne (nine small stubs + one tall winner).
import React from "react";
import { staticFile } from "remotion";
import { C, display, POS } from "../../style/tokens";
import { rp, lerp, c01, EZ } from "../gpt2/hooks";
import { PEOPLE } from "./data";
export { Shell, NineOne, QMark } from "../tn1/story";

const W = (a: number) => `rgba(255,255,255,${a})`;
export type Who = keyof typeof PEOPLE;

/** Photo card: draw INSIDE an <svg>. (x,y) = card centre, w×h card size. `at` = local time it enters (spring rise + frame draw-on).
 *  `name` → white pill under the card; `role` → small grey line (≤ 4 words). `tint` = frame colour (default peach). `round` = circle crop.
 *  `zoom` slowly pushes the photo inside the frame (Ken Burns, idle motion). `o` overall opacity. */
export const Portrait: React.FC<{ who: Who; t: number; at?: number; x: number; y: number; w?: number; h?: number; name?: string; role?: string; tint?: string; round?: boolean; o?: number; zoom?: number; namePos?: "below" | "right" }> =
  ({ who, t, at = 0, x, y, w = 420, h = 520, name, role, tint = C.peach, round = false, o = 1, zoom = 0.04,  namePos = "below" }) => {
  const e = rp(t, at, 0.7, EZ); if (e <= 0) return null;
  const fr = rp(t, at + 0.1, 1.0, EZ); const id = `pt-${who}-${Math.round(x)}-${Math.round(y)}`;
  const lt = Math.max(0, t - at); const k = 1 + zoom * Math.min(1, lt / 8) + 0.06 * (1 - e);
  const W0 = w * k, H0 = h * k; // image box (cover, top-aligned), cropped by the clip; zoom pushes from the centre
  const per = round ? Math.PI * w : 2 * (w + h);
  return <g transform={`translate(${x},${y + (1 - e) * 40}) scale(${lerp(0.9, 1, e)})`} opacity={o * c01(e * 2)}>
    <defs><clipPath id={id}>{round ? <circle cx={0} cy={0} r={w / 2} /> : <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} />}</clipPath></defs>
    {/* soft glow made of stacked strokes (no SVG filters) */}
    {[26, 16, 8].map((g, i) => round ? <circle key={i} cx={0} cy={0} r={w / 2 + g} fill="none" stroke={tint} strokeOpacity={0.05 + i * 0.03} strokeWidth={2} />
      : <rect key={i} x={-w / 2 - g} y={-h / 2 - g} width={w + 2 * g} height={h + 2 * g} rx={14 + g} fill="none" stroke={tint} strokeOpacity={0.05 + i * 0.03} strokeWidth={2} />)}
    <g clipPath={`url(#${id})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#0b1218" />
      <image href={staticFile(PEOPLE[who])} x={-W0 / 2} y={-H0 / 2} width={W0} height={H0} preserveAspectRatio="xMidYMin slice" />
    </g>
    {round ? <circle cx={0} cy={0} r={w / 2} fill="none" stroke={tint} strokeWidth={3} strokeDasharray={`${per * fr} 9999`} transform="rotate(-90)" />
      : <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="none" stroke={tint} strokeWidth={3} strokeDasharray={`${per * fr} 9999`} />}
    {/* corner ticks */}
    {!round && [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <path key={i} d={`M${sx * (w / 2 + 18)},${sy * (h / 2 - 22)} L${sx * (w / 2 + 18)},${sy * (h / 2 + 18)} L${sx * (w / 2 - 22)},${sy * (h / 2 + 18)}`} fill="none" stroke={W(0.55)} strokeWidth={2} opacity={fr} />)}
    {name && (() => { const s = 34; const pw = name.length * s * 0.56 + s * 1.6; const ny = namePos === "below" ? (round ? w / 2 : h / 2) + 56 : 0; const nx = namePos === "below" ? 0 : (round ? w / 2 : w / 2) + 40 + pw / 2; const ne = rp(t, at + 0.35, 0.5, EZ);
      return <g transform={`translate(${nx},${ny + (1 - ne) * 16})`} opacity={ne}>
        <rect x={-pw / 2} y={-s * 0.9} width={pw} height={s * 1.8} rx={s * 0.9} fill="#fff" />
        <text x={0} y={s * 0.36} textAnchor="middle" fill="#0A0A0A" fontFamily={display} fontWeight={500} fontSize={s}>{name}</text>
        {role && <text x={0} y={s * 2.2} textAnchor="middle" fill={W(0.72)} fontFamily={display} fontSize={28}>{role}</text>}
      </g>; })()}
  </g>;
};

export type TagKind = "legend" | "story" | "schematic";
const TAG: Record<TagKind, { s: string; col: string }> = { legend: { s: "THE LEGEND SAYS", col: C.peach }, story: { s: "THE STORY SAYS", col: C.peach }, schematic: { s: "SCHEMATIC", col: W(0.7) } };
/** Small honesty pill (draw inside <svg>). Keep it AWAY from the number it qualifies (never overlapping). */
export const Tag: React.FC<{ x: number; y: number; t: number; kind: TagKind; at?: number; size?: number }> = ({ x, y, t, kind, at = 0, size = 26 }) => {
  const e = rp(t, at, 0.5, EZ); if (e <= 0) return null; const { s, col } = TAG[kind]; const w = s.length * size * 0.66 + size * 1.8, h = size * 1.6;
  return <g transform={`translate(${x},${y}) scale(${0.92 + 0.08 * e})`} opacity={e}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="rgba(4,9,13,0.72)" stroke={col} strokeWidth={2} />
    <circle cx={-w / 2 + h * 0.5} cy={0} r={size * 0.18} fill={col} opacity={0.6 + 0.4 * Math.sin(t * 4)} />
    <text x={size * 0.4} y={size * 0.36} textAnchor="middle" fill={col} fontFamily={display} fontSize={size} letterSpacing="0.1em">{s}</text>
  </g>;
};
export { POS };
