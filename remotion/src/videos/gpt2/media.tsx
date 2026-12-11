// People (background-removed cutouts) and logos (transparent, shown white) for full-screen figures.
// Assets: public/gpt3/people/<slug>.png (trimmed cutout, transparent) and public/gpt3/logos/<slug>.(svg|png).
// Usage inside an act spec (native):  el: (t) => <><MyFigure t={t} /><PersonBadge slug="robert-engle" name="Robert Engle" role="Nobel 2003" t={t} x={1500} y={260} /></>
import React from "react";
import { Img, staticFile } from "remotion";
import { C, display } from "../../style/tokens";
import { rp, lerp, EZ } from "./hooks";
import MEDIA from "./media.json";

type M = { people: Record<string, { file: string; w: number; h: number; lowres?: boolean }>; logos: Record<string, { file: string; w: number; h: number; mono?: boolean; wordmark?: string }> };
const MD = MEDIA as unknown as M;
export const hasPerson = (slug: string) => !!MD.people[slug];
export const hasLogo = (slug: string) => !!MD.logos[slug];

const pill = (bg = "#fff", fg = "#0A0A0A", size = 24): React.CSSProperties => ({ display: "inline-block", padding: `${size * 0.36}px ${size * 0.8}px`, borderRadius: 999, background: bg, color: fg, fontFamily: display, fontWeight: 500, fontSize: size, lineHeight: 1, whiteSpace: "nowrap", boxShadow: "0 6px 24px rgba(0,0,0,0.25)" });

/** White, background-free logo. h = target height in px. */
export const Logo: React.FC<{ slug: string; h?: number; o?: number; color?: boolean; style?: React.CSSProperties }> = ({ slug, h = 64, o = 1, color = false, style }) => {
  const L = MD.logos[slug]; if (!L) return null; const w = (L.w / L.h) * h;
  const img = <Img src={staticFile(`gpt3/logos/${L.file}`)} style={{ width: w, height: h, opacity: o, objectFit: "contain", filter: color || L.mono === false ? "drop-shadow(0 4px 18px rgba(0,0,0,0.35))" : "brightness(0) invert(1) drop-shadow(0 4px 18px rgba(0,0,0,0.35))", ...(L.wordmark ? {} : style) }} />;
  if (!L.wordmark) return img;
  return <span style={{ display: "inline-flex", alignItems: "center", gap: h * 0.28, opacity: o, ...style }}>{img}<span style={{ fontFamily: display, fontWeight: 500, fontSize: h * 0.62, letterSpacing: "-0.02em", color: "#fff", lineHeight: 1, textShadow: "0 4px 18px rgba(0,0,0,0.35)" }}>{L.wordmark}</span></span>;
};

/** Logo appearing at (x,y) centre with a soft rise. */
export const LogoAt: React.FC<{ slug: string; t: number; at?: number; x: number; y: number; h?: number; label?: string }> = ({ slug, t, at = 0, x, y, h = 70, label }) => {
  const e = rp(t, at, 0.6); if (e <= 0 || !hasLogo(slug)) return null; const L = MD.logos[slug]; const w = (L.w / L.h) * h;
  return <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 + (1 - e) * 18, opacity: e, filter: e < 0.98 ? `blur(${(1 - e) * 8}px)` : undefined, textAlign: "center" }}>
    <Logo slug={slug} h={h} />{label && <div style={{ marginTop: 14 }}><span style={pill("rgba(255,255,255,0.92)", "#0A0A0A", 20)}>{label}</span></div>}</div>;
};

/** Small portrait badge to overlay on a figure: cutout in a circle with a peach ring + name pill. */
export const PersonBadge: React.FC<{ slug: string; name: string; role?: string; t: number; at?: number; x: number; y: number; r?: number; logo?: string }> = ({ slug, name, role, t, at = 0, x, y, r = 130, logo }) => {
  const e = rp(t, at, 0.7); if (e <= 0) return null; const P = MD.people[slug];
  const ring = rp(t, at + 0.1, 1.0);
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, opacity: e, transform: `translateY(${(1 - e) * 20}px)` }}>
    <svg width={r * 2} height={r * 2} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <circle cx={r} cy={r} r={r - 4} fill="rgba(4,9,13,0.55)" />
      <circle cx={r} cy={r} r={r - 2} fill="none" stroke={C.peach} strokeWidth={3} strokeDasharray={`${2 * Math.PI * r * ring} 9999`} transform={`rotate(-90 ${r} ${r})`} />
      <circle cx={r} cy={r} r={r + 14} fill="none" stroke="rgba(242,211,190,0.25)" strokeWidth={1.2} strokeDasharray="2 8" />
    </svg>
    <div style={{ position: "absolute", left: 4, top: 4, width: r * 2 - 8, height: r * 2 - 8, borderRadius: "50%", overflow: "hidden", background: "radial-gradient(circle at 50% 38%, rgba(242,211,190,0.35), rgba(4,9,13,0) 70%)" }}>
      {!P && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 300, fontSize: r * 0.62, letterSpacing: "-0.04em", color: C.peach }}>{name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div>}
      {P && <Img src={staticFile(`gpt3/people/${P.file}`)} style={{ position: "absolute", left: "50%", bottom: 0, height: "100%", transform: `translateX(-50%) scale(${lerp(1.08, 1, e)})`, transformOrigin: "50% 100%", objectFit: "contain" }} />}
    </div>
    <div style={{ position: "absolute", top: r * 2 + 16, left: -100, right: -100, textAlign: "center" }}>
      <span style={pill()}>{name}</span>
      {role && <div style={{ marginTop: 8, fontFamily: display, fontSize: 21, color: C.text2 }}>{role}</div>}
      {logo && <div style={{ marginTop: 12, display: "flex", justifyContent: "center" }}><Logo slug={logo} h={34} /></div>}
    </div>
  </div>;
};

/** Full-screen portrait moment: large cutout rising from the horizon inside concentric geometric rings, name + role, optional logo. */
export const PersonHero: React.FC<{ slug: string; name: string; role?: string; t: number; logo?: string; side?: "left" | "right"; year?: string; children?: React.ReactNode }> = ({ slug, name, role, t, logo, side = "left", year, children }) => {
  const P = MD.people[slug]; const e = rp(t, 0, 0.9, EZ); const cx = side === "left" ? 600 : 1320; const H = P ? Math.min(760, P.h * (P.lowres ? 1.9 : 1.2)) : 760;
  const rings = [220, 300, 380, 460];
  return <div style={{ position: "absolute", inset: 0 }}>
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <defs><radialGradient id={`ph-${slug}`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={C.peach} stopOpacity={0.28} /><stop offset="1" stopColor={C.peach} stopOpacity={0} /></radialGradient></defs>
      <circle cx={cx} cy={560} r={520} fill={`url(#ph-${slug})`} opacity={e} />
      {rings.map((rr, i) => { const d = rp(t, 0.1 + i * 0.12, 1.1); return <circle key={rr} cx={cx} cy={560} r={rr} fill="none" stroke={C.peach} strokeOpacity={0.35 - i * 0.06} strokeWidth={1.4} strokeDasharray={`${2 * Math.PI * rr * d} 9999`} transform={`rotate(${-90 + t * (i % 2 ? 6 : -6)} ${cx} 560)`} />; })}
      {Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2 + t * 0.15; const r0 = 470, r1 = i % 4 === 0 ? 492 : 482; return <line key={i} x1={cx + Math.cos(a) * r0} y1={560 + Math.sin(a) * r0} x2={cx + Math.cos(a) * r1} y2={560 + Math.sin(a) * r1} stroke="#fff" strokeOpacity={0.3 * e} />; })}
    </svg>
    {P && P.lowres && <div style={{ position: "absolute", left: cx - 210, top: 350, width: 420, height: 420, borderRadius: "50%", overflow: "hidden", opacity: e, transform: `scale(${lerp(0.9, 1, e)})`, boxShadow: "0 30px 80px rgba(0,0,0,0.45), 0 0 0 3px rgba(242,211,190,0.7)", background: "radial-gradient(circle at 50% 40%, rgba(242,211,190,0.35), rgba(4,9,13,0.6) 72%)" }}>
      <Img src={staticFile(`gpt3/people/${P.file}`)} style={{ position: "absolute", left: "50%", bottom: 0, height: "96%", transform: "translateX(-50%)", objectFit: "contain" }} /></div>}
    {P && !P.lowres && <Img src={staticFile(`gpt3/people/${P.file}`)} style={{ position: "absolute", left: cx, top: 940 - H + (1 - e) * 60, height: H, transform: "translateX(-50%)", opacity: e, objectFit: "contain", filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.45))", maskImage: "linear-gradient(180deg, #000 82%, transparent 100%)", WebkitMaskImage: "linear-gradient(180deg, #000 82%, transparent 100%)" }} />}
    <div style={{ position: "absolute", left: side === "left" ? 1080 : 160, top: 300, width: 680, opacity: rp(t, 0.35, 0.6), transform: `translateY(${(1 - rp(t, 0.35, 0.6)) * 16}px)` }}>
      {year && <div style={{ fontFamily: display, fontWeight: 300, fontSize: 120, letterSpacing: "-0.04em", color: C.peach, lineHeight: 1 }}>{year}</div>}
      <div style={{ marginTop: 22 }}><span style={pill("#fff", "#0A0A0A", 34)}>{name}</span></div>
      {role && <div style={{ marginTop: 16, fontFamily: display, fontSize: 30, color: C.text2 }}>{role}</div>}
      {logo && <div style={{ marginTop: 30, opacity: rp(t, 0.7, 0.6) }}><Logo slug={logo} h={64} /></div>}
      {children}
    </div>
  </div>;
};
