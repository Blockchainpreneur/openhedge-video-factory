// Upper panel of Reel ig_DVpIO3xEd7N_a (silver), rendered by code (user 2026-12-03: diagrams and animations are Claude's, not a video
// generator's). Pseudo-3D slabs on a white studio floor. Panel 720x640; keep content between y 112 and 585 (captions sit on the seam).
// Keyframes are reel seconds and match the narration cues and sound.json. 2025-26 = real daily closes; 1980 = shape through verified points.
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { display, mono } from "../../style/tokens";
import data from "./silver_data.json";

const INK = "#0A0A0A", GREY = "#6B7280";
const MINT = { top: "#A6EBC5", edge: "#4FBF8B", face: "#E4F8EE" };
const CORAL = { top: "#FF9B8F", edge: "#E0675B", face: "#FFEAE7" };
const SLATE = { top: "#C9D1DB", edge: "#8792A2", face: "#EEF1F5" };
type Tone = typeof MINT;
type Pt = [number, number]; // [x 0..1, price]
type Box = { x: number; y: number; w: number; h: number };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, b: number, e = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [0, 1], { ...clamp, easing: e });

const cut = (pts: Pt[], x: number): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length; i++) {
    if (pts[i][0] <= x) { out.push(pts[i]); continue; }
    if (i > 0) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; out.push([x, y0 + ((y1 - y0) * (x - x0)) / (x1 - x0 || 1)]); }
    break;
  }
  return out;
};

// one extruded price slab: front face down to the floor, a lit top ribbon with depth, a soft contact shadow
const Slab: React.FC<{ pts: Pt[]; box: Box; max: number; tone: Tone; id: string; depth?: number }> = ({ pts, box, max, tone, id, depth = 38 }) => {
  if (pts.length < 2) return null;
  const P = pts.map(([x, v]) => [box.x + x * box.w, box.y + box.h - (v / max) * box.h] as const);
  const dx = depth, dy = -depth * 0.72, floor = box.y + box.h;
  const line = P.map(([x, y]) => `${x},${y}`).join(" L");
  const first = P[0][0], last = P[P.length - 1][0];
  return (
    <g>
      <defs>
        <linearGradient id={`f${id}`} x1="0" y1={box.y} x2="0" y2={floor} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={tone.face} /><stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <ellipse cx={(first + last) / 2 + 14} cy={floor + 8} rx={Math.max(8, (last - first) / 2 + 20)} ry={13} fill="rgba(20,28,40,0.16)" style={{ filter: "blur(9px)" }} />
      <path d={`M${first},${floor} L${line} L${last},${floor} Z`} fill={`url(#f${id})`} />
      <path d={`M${last},${P[P.length - 1][1]} l${dx},${dy} L${last + dx},${floor + dy} L${last},${floor} Z`} fill={tone.top} opacity={0.55} />
      {P.slice(1).map(([x, y], i) => {
        const [px, py] = P[i]; const steep = Math.min(1, Math.abs(y - py) / (Math.abs(x - px) + 1) / 5);
        return <path key={i} d={`M${px},${py} L${x},${y} l${dx},${dy} L${px + dx},${py + dy} Z`} fill={steep > 0.45 ? tone.edge : tone.top}
          stroke={steep > 0.45 ? tone.edge : tone.top} strokeWidth={0.8} />;
      })}
      <path d={`M${line}`} fill="none" stroke={tone.edge} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M${first},${floor} L${last},${floor}`} stroke="rgba(10,10,10,0.14)" strokeWidth={1.5} />
    </g>
  );
};

const Sphere: React.FC<{ x: number; y: number; r?: number; squash?: number }> = ({ x, y, r = 32, squash = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${1 + squash * 0.22} ${1 - squash * 0.22})`}>
    <ellipse cx={6} cy={r + 3} rx={r * 0.95} ry={r * 0.24} fill="rgba(20,28,40,0.22)" style={{ filter: "blur(4px)" }} />
    <circle r={r} fill="url(#silver)" />
    <ellipse cx={-r * 0.34} cy={-r * 0.4} rx={r * 0.26} ry={r * 0.17} fill="#FFFFFF" opacity={0.95} />
  </g>
);

// the chart lives on a tilted 3D stage: perspective floor, a camera that swings and pushes in, a kick on impacts
const Stage: React.FC<{ t: number; from: number; to: number; swing?: [number, number]; kick?: number; children: React.ReactNode }> = ({ t, from, to, swing = [-19, -5], kick, children }) => {
  const k = ramp(t, from, to, Easing.inOut(Easing.sin));
  const since = kick === undefined ? -1 : t - kick;
  const shake = since >= 0 && since < 0.4 ? Math.sin(since * 62) * 11 * (1 - since / 0.4) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, perspective: 1000, perspectiveOrigin: "50% 40%" }}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "50% 86%",
        transform: `translateY(${shake}px) rotateX(${9 - 5 * k}deg) rotateY(${swing[0] + (swing[1] - swing[0]) * k}deg) scale(${0.95 + 0.06 * k})` }}>
        <svg width={720} height={640} style={{ position: "absolute", overflow: "visible" }}>
          {Array.from({ length: 13 }, (_, i) => <path key={`v${i}`} d={`M${360 + (i - 6) * 62},566 L${360 + (i - 6) * 132},690`} stroke="rgba(20,28,40,0.09)" strokeWidth={1.5} />)}
          {[566, 584, 608, 640, 684].map((y) => <path key={y} d={`M-120,${y} L840,${y}`} stroke="rgba(20,28,40,0.08)" strokeWidth={1.5} />)}
          {[0.25, 0.5, 0.75, 1].map((g) => <path key={g} d={`M40,${566 - 270 * g} L690,${566 - 270 * g}`} stroke="rgba(20,28,40,0.07)" strokeWidth={1.5} strokeDasharray="3 9" />)}
        </svg>
        {children}
      </div>
    </div>
  );
};

// rescale x so the drawn history always fills the stage: the chart zooms out while it grows
const fit = (pts: Pt[], span: number): Pt[] => pts.map(([x, v]) => [x / span, v]);

const Ripple: React.FC<{ x: number; y: number; t: number; color: string }> = ({ x, y, t, color }) => (
  <g>{[0, 0.16, 0.32].map((d) => { const k = ramp(t, d, d + 0.75, Easing.out(Easing.cubic)); return k <= 0 || k >= 1 ? null :
    <ellipse key={d} cx={x} cy={y} rx={14 + 112 * k} ry={4 + 24 * k} fill="none" stroke={color} strokeWidth={3 * (1 - k)} opacity={1 - k} />; })}</g>
);

const Head: React.FC<{ kicker: string; big: string; sub?: string; tone?: Tone; t: number; at: number; size?: number }> = ({ kicker, big, sub, tone = SLATE, t, at, size = 98 }) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame: (t - at) * fps, fps, config: { damping: 15, stiffness: 170, mass: 0.7 } });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", opacity: Math.min(1, s * 1.4), transform: `translateY(${(1 - s) * 22}px)` }}>
      <div style={{ fontFamily: mono, fontSize: 23, letterSpacing: 2.5, color: GREY }}>{kicker}</div>
      <div style={{ fontFamily: display, fontWeight: 600, fontSize: size, lineHeight: 1.08, letterSpacing: -3, color: INK, fontVariantNumeric: "tabular-nums" }}>{big}</div>
      {sub && <div style={{ display: "inline-block", marginTop: 4, padding: "5px 18px", borderRadius: 999, background: tone.top, fontFamily: display, fontWeight: 500, fontSize: 25, color: INK }}>{sub}</div>}
    </div>
  );
};

const Tag: React.FC<{ x: number; y: number; text: string; tone?: Tone; o?: number }> = ({ x, y, text, tone, o = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * o})`, opacity: o, whiteSpace: "nowrap",
    padding: "5px 14px", borderRadius: 999, background: tone ? tone.top : "#FFFFFF", border: "1px solid rgba(10,10,10,0.14)", boxShadow: "0 8px 20px rgba(10,10,10,0.10)",
    fontFamily: display, fontWeight: 600, fontSize: 24, color: INK, fontVariantNumeric: "tabular-nums" }}>{text}</div>
);

const at = (pts: Pt[], x: number) => { const c = cut(pts, x); return c[c.length - 1]; };
const RISE = data.rise as Pt[], FALL = data.fall as Pt[];
const PEAK = RISE[RISE.length - 1];
const OLD: Pt[] = [[0, 6], [0.08, 7], [0.15, 9], [0.2, 11], [0.245, 18], [0.28, 25], [0.305, 49.45]];
const OLD_DOWN: Pt[] = [[0.305, 49.45], [0.34, 34], [0.37, 22], [0.385, 16], [0.43, 15], [0.52, 20], [0.6, 12], [0.72, 9], [0.86, 8], [1, 4.9]];

// --- scene 1 (hook + crash): 2025 -> Dec 2, 2026 -------------------------------------------------------------------------------
const Now: React.FC<{ t: number }> = ({ t }) => {
  const box: Box = { x: 56, y: 296, w: 570, h: 270 };
  const up = interpolate(t, [0, 0.35, 1.0, 1.75, 2.55], [PEAK[0] * 0.3, PEAK[0] * 0.38, PEAK[0] * 0.66, PEAK[0] * 0.9, PEAK[0]], clamp);
  const fallK = ramp(t, 3.74, 4.5, Easing.in(Easing.quad));
  const down = PEAK[0] + (1 - PEAK[0]) * fallK;
  const falling = t >= 3.74;
  const tip = falling ? at(FALL, down) : at(RISE, up);
  const span = falling ? down : up;
  const seen = falling ? PEAK[1] : Math.max(...cut(RISE, up).map((p) => p[1]));
  const max = Math.max(48, seen * 1.12);
  const X = (x: number) => box.x + (x / span) * box.w, Y = (v: number) => box.y + box.h - (v / max) * box.h;
  const sx = X(tip[0]), sy = Y(tip[1]) - 34;
  const pct = Math.round((tip[1] / 29.4 - 1) * 100), dd = Math.round((1 - tip[1] / PEAK[1]) * 100);
  const hit = t >= 4.5 ? Math.max(0, 1 - (t - 4.5) / 0.28) : 0;
  return (
    <>
      <Stage t={t} from={0} to={5.5} kick={4.5}>
        <svg width={720} height={640} style={{ position: "absolute", overflow: "visible" }}>
          <Slab id="r" pts={fit(cut(RISE, up), span)} box={box} max={max} tone={MINT} />
          <Slab id="d" pts={falling ? fit(cut(FALL, down), span) : []} box={box} max={max} tone={CORAL} />
          {t >= 4.5 && <Ripple x={sx} y={sy + 36} t={t - 4.5} color={CORAL.edge} />}
          <Sphere x={sx} y={sy} squash={hit} />
        </svg>
        <Tag x={box.x + 34} y={Y(29.4) - 44} text="$29" o={ramp(t, 0.2, 0.5)} />
        <Tag x={X(PEAK[0]) - 104} y={Y(PEAK[1]) - 6} text="$121.6" tone={MINT} o={ramp(t, 2.55, 2.8)} />
        <Tag x={X(1) - 24} y={Y(44.24) - 92} text="$44" tone={CORAL} o={ramp(t, 4.55, 4.8)} />
      </Stage>
      {!falling ? <Head t={t} at={-1} kicker="SILVER · USD / OZ" big={`+${Math.max(0, pct)}%`} sub="Jan 2025 → Jan 29, 2026" tone={MINT} />
        : <Head t={t} at={3.74} kicker="SILVER · FROM THE PEAK" big={`−${Math.max(0, dd)}%`} sub="Jan 29 → Dec 2, 2026" tone={CORAL} />}
    </>
  );
};

// --- scene 2: 1980 ---------------------------------------------------------------------------------------------------------------
const Then: React.FC<{ t: number }> = ({ t }) => {
  const box: Box = { x: 66, y: 306, w: 556, h: 250 };
  const up = interpolate(t, [5.57, 6.1, 6.65], [0.1, 0.22, 0.305], clamp);
  const down = 0.305 + 0.695 * interpolate(t, [6.95, 7.2, 7.6], [0, 0.35, 1], clamp);
  const falling = t >= 6.95;
  const tip = falling ? at(OLD_DOWN, down) : at(OLD, up);
  const span = falling ? down : up;
  const max = Math.max(20, (falling ? 49.45 : tip[1]) * 1.12);
  const X = (x: number) => box.x + (x / span) * box.w, Y = (v: number) => box.y + box.h - (v / max) * box.h;
  const sx = X(tip[0]), sy = Y(tip[1]) - 30;
  return (
    <>
      <Stage t={t} from={5.57} to={8.5} swing={[17, 4]} kick={7.6}>
        <svg width={720} height={640} style={{ position: "absolute", overflow: "visible" }}>
          <Slab id="o" pts={fit(cut(OLD, up), span)} box={box} max={max} tone={SLATE} />
          <Slab id="od" pts={falling ? fit(cut(OLD_DOWN, down), span) : []} box={box} max={max} tone={CORAL} />
          {t >= 7.6 && <Ripple x={sx} y={sy + 30} t={t - 7.6} color={CORAL.edge} />}
          <Sphere x={sx} y={sy} r={28} />
        </svg>
        <Tag x={X(0.305) - 80} y={Y(49.45) - 4} text="$49" o={ramp(t, 6.65, 6.9)} />
        <Tag x={X(1) - 22} y={Y(4.9) - 80} text="$5" tone={CORAL} o={ramp(t, 7.55, 7.8)} />
      </Stage>
      <Head t={t} at={5.62} kicker="SILVER" big={t < 7.18 ? "1980" : "−90%"} sub={t < 7.18 ? "the last great spike" : "Jan 1980 → Jun 1982"} tone={t < 7.18 ? SLATE : CORAL} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 572, textAlign: "center", fontFamily: mono, fontSize: 14, color: "#9AA1AC" }}>shape simplified between key prices</div>
    </>
  );
};

// --- scene 3: the two parabolas, peak = 100, aligned ----------------------------------------------------------------------------
const Both: React.FC<{ t: number }> = ({ t }) => {
  const norm = (p: Pt[], peakX: number, peakV: number, span: number): Pt[] => p.map(([x, v]) => [0.5 + (x - peakX) * span, (v / peakV) * 100]);
  const now = norm([...RISE, ...FALL.slice(1)], PEAK[0], PEAK[1], 0.86);
  const old = norm([...OLD, ...OLD_DOWN.slice(1)], 0.305, 49.45, 0.7);
  const slide = ramp(t, 8.55, 9.12, Easing.out(Easing.cubic));
  const box: Box = { x: 62, y: 296, w: 560, h: 270 };
  const drop = ramp(t, 10.02, 10.3, Easing.out(Easing.back(1.6)));
  const end = (p: Pt[]) => p[p.length - 1];
  const xy = (p: Pt) => [box.x + p[0] * box.w, box.y + box.h - (p[1] / 112) * box.h] as const;
  const [ox, oy] = xy(end(old)), [nx, ny] = xy(end(now));
  return (
    <>
      <Stage t={t} from={8.52} to={11.07} swing={[-24, -8]} kick={9.12}>
      <svg width={720} height={640} style={{ position: "absolute", overflow: "visible" }}>
        <g transform={`translate(${-(1 - slide) * 300 + 26} -30)`} opacity={0.35 + 0.65 * slide}><Slab id="bo" pts={old} box={box} max={112} tone={SLATE} depth={44} /></g>
        <g transform={`translate(${(1 - slide) * 300} 0)`} opacity={0.35 + 0.65 * slide}><Slab id="bn" pts={now} box={box} max={112} tone={CORAL} depth={24} /></g>
        {t >= 9.12 && <Ripple x={box.x + box.w / 2 + 8} y={box.y + box.h - (100 / 112) * box.h - 8} t={t - 9.12} color={INK} />}
        {t >= 10.02 && <><Sphere x={ox} y={oy - 52 + 16 * drop} r={20} /><Sphere x={nx} y={ny - 46 + 16 * drop} r={26} /></>}
      </svg>
      <Tag x={ox - 30} y={oy - 8} text="1980: −90%" o={drop} />
      <Tag x={nx - 70} y={ny - 112} text="2026: −64%" tone={CORAL} o={drop} />
      </Stage>
      <Head t={t} at={8.55} kicker="1980  vs  2025–26 · PEAK = 100" big="Same shape." size={72} />
    </>
  );
};

// --- scene 4: CTA ----------------------------------------------------------------------------------------------------------------
const Cta: React.FC<{ t: number }> = ({ t }) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame: (t - 11.07) * fps, fps, config: { damping: 13, stiffness: 140, mass: 0.8 } });
  const typed = "WISE".slice(0, Math.round(interpolate(t, [11.3, 11.72], [0, 4], clamp)));
  const press = t >= 12.22 ? Math.max(0, 1 - (t - 12.22) / 0.25) : 0;
  const done = spring({ frame: (t - 12.47) * fps, fps, config: { damping: 14, stiffness: 170 } });
  return (
    <>
      <Head t={t} at={11.07} kicker="WANT THE FULL ANALYSIS?" big="Comment" size={82} />
      <svg width={720} height={640} style={{ position: "absolute" }}>
        <ellipse cx={372} cy={520} rx={290} ry={22} fill="rgba(20,28,40,0.16)" style={{ filter: "blur(12px)" }} />
        {t >= 12.47 && <Ripple x={566} y={518} t={t - 12.47} color={MINT.edge} />}
      </svg>
      <div style={{ position: "absolute", left: 66, top: 346, width: 588, height: 132, perspective: 900, opacity: Math.min(1, s * 1.3) }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 38, background: "linear-gradient(#FFFFFF, #F4F6F8)", border: "1px solid rgba(10,10,10,0.10)",
          boxShadow: "0 14px 0 #DDE2E8, 0 34px 46px rgba(20,28,40,0.14)", transform: `translateY(${(1 - s) * 90}px) rotateX(${8 + (1 - s) * 30}deg)`,
          display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px 0 40px" }}>
          <div style={{ fontFamily: display, fontWeight: 600, fontSize: 70, letterSpacing: 4, color: INK }}>
            {typed}<span style={{ opacity: Math.floor(t * 3) % 2 === 0 && t < 12.22 ? 1 : 0, color: MINT.edge }}>|</span>
          </div>
          <div style={{ width: 86, height: 86, borderRadius: 999, background: MINT.top, boxShadow: `0 ${8 - 7 * press}px 0 ${MINT.edge}`,
            transform: `translateY(${7 * press}px)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={40} height={40} viewBox="0 0 24 24"><path d="M12 20V5M5 12l7-7 7 7" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 536, textAlign: "center", opacity: done, transform: `translateY(${(1 - done) * 14}px)`,
        fontFamily: display, fontWeight: 500, fontSize: 28, color: INK }}>for the full analysis</div>
    </>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const parts: [number, number, React.FC<{ t: number }>][] = [[0, 5.57, Now], [5.57, 8.52, Then], [8.52, 11.07, Both], [11.07, 99, Cta]];
  const [a, , C] = parts.find(([s, e]) => t >= s && t < e) ?? parts[parts.length - 1];
  const enter = a === 0 ? 1 : ramp(t, a, a + 0.22, Easing.out(Easing.cubic));
  const drift = 1 + 0.018 * Math.min(1, (t - a) / 5); // slow push-in
  return (
    <AbsoluteFill style={{ background: "radial-gradient(120% 90% at 30% 20%, #FFFFFF 55%, #F3F5F7 100%)" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="silver" cx="0.34" cy="0.3" r="0.85">
            <stop offset="0" stopColor="#FFFFFF" /><stop offset="0.28" stopColor="#D7DCE2" /><stop offset="0.62" stopColor="#8D96A3" />
            <stop offset="0.86" stopColor="#5A6270" /><stop offset="1" stopColor="#AEB6C0" />
          </radialGradient>
        </defs>
      </svg>
      <AbsoluteFill style={{ opacity: enter, transform: `translateX(${(1 - enter) * 46}px) scale(${drift})`, transformOrigin: "50% 78%" }}>
        <C t={t} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export default Scene;
