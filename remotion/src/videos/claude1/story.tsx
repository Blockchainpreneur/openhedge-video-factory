// Story devices for Claude v1 (shared by every act; act builders must NOT edit this file):
//  · <Riddle>  — THE "?" MOTIF: left (mint) the vault Sharpe 0.64 vs buy & hold 0.35 (an EDGE?) · right (coral) the memory: "$61,156" on a
//                730-tick day dial whose first 32% glows coral (it said $59–61k). `bang` (act-local s) morphs "?" → "!" (finale only).
//  · <Roadmap> — the 5 questions on an arc, "Question N of 5". Intro mode: pass `beats` (02_setup r1…r5).
//  · <Offer>   — the 4 promises: the lock, the luck test, the memory check, plug and play. `on` beats, `check` beats, `focus`.
//  · <Vault>   — THE HERO: a vault dial = 730 radial day-ticks on concentric rings, a rotating combination ring, a lock bolt.
//                `mem` (s) grows the VILLAIN: the coral memory arc over the first 32% of the days (what Claude already knew).
//                `open` (s) unlocks it (bolt slides, rings part). `clock` (s) morphs it into a clock (mint hands sweep): the future.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, EIO } from "../gpt2/hooks";
import { SRC } from "./data";

export const SV: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>;
export const Tx: React.FC<{ x: number; y: number; s: string; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; o?: number }> = ({ x, y, s, size = 30, c = "#fff", a = "middle", w = 400, o = 1 }) =>
  <text x={x} y={y} fill={c} fontFamily={display} fontSize={size} fontWeight={w} textAnchor={a} opacity={o} letterSpacing="-0.02em" style={{ fontVariantNumeric: "tabular-nums" }}>{s}</text>;
/** White pill (Geist, dark text) centred at x,y. */
export const Pill: React.FC<{ x: number; y: number; s: string; size?: number; o?: number; bg?: string; fg?: string }> = ({ x, y, s, size = 24, o = 1, bg = "rgba(255,255,255,0.92)", fg = "#0A0A0A" }) => {
  const w = s.length * size * 0.56 + size * 1.6, h = size * 1.75;
  return <g opacity={o}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={bg} /><text x={x} y={y + size * 0.36} textAnchor="middle" fill={fg} fontFamily={display} fontSize={size} fontWeight={500}>{s}</text></g>;
};
/** Soft in-SVG glow (stacked translucent strokes; no CSS filters — render cost). */
export const glowPath = (d: string, col: string, w: number, o = 1) => <g opacity={o}><path d={d} fill="none" stroke={col} strokeWidth={w * 5} strokeOpacity={0.06} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={col} strokeWidth={w * 2.6} strokeOpacity={0.12} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></g>;
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => { const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0; return `M${p(a0)} A${r} ${r} 0 ${large} 1 ${p(a1)}`; };

// ILLUSTRATIVE (shape only): Claude's vault equity climbs in calm steps; buy & hold swings like a pendulum.
const STEPS_EQ = Array.from({ length: 80 }, (_, i) => { const u = i / 79; return 0.12 + 0.55 * Math.min(1, Math.floor(u * 6) / 6 + 0.03 * Math.sin(u * 30)) * (0.6 + 0.4 * u); });
const PEND = Array.from({ length: 80 }, (_, i) => { const u = i / 79; return 0.35 + 0.33 * Math.sin(u * 7.5) * (1 - 0.3 * u) + 0.06 * Math.sin(u * 41); });
const poly = (v: number[], x0: number, x1: number, yTop: number, yBot: number, upto: number) => { const n = Math.max(2, Math.round(c01(upto) * (v.length - 1)) + 1);
  return v.slice(0, n).map((y, i) => `${i ? "L" : "M"}${lerp(x0, x1, i / (v.length - 1)).toFixed(1)},${lerp(yBot, yTop, y).toFixed(1)}`).join(" "); };

/** THE VAULT (hero). Centre cx,cy, radius R. Ticks = 730 days. mem/open/clock are act-local beat times (s); omit to disable. */
export const Vault: React.FC<{ t: number; cx?: number; cy?: number; R?: number; mem?: number; open?: number; clock?: number; o?: number; ticks?: number }> = ({ t, cx = 960, cy = 480, R = 330, mem, open, clock, o = 1, ticks = 730 }) => {
  const e = rp(t, 0, 0.9, EIO); const spin = t * 0.18; const m = mem === undefined ? 0 : rp(t, mem, 1.4, EIO); const op = open === undefined ? 0 : rp(t, open, 1.1, EIO);
  const ck = clock === undefined ? 0 : rp(t, clock, 1.2, EIO); const a0 = -Math.PI / 2;
  const nT = Math.round(ticks * e);
  const tickEls = [] as React.ReactNode[];
  for (let i = 0; i < nT; i++) { const a = a0 + (i / ticks) * Math.PI * 2; const known = i / ticks < SRC.knownPct / 100 * m; const major = i % 73 === 0; const r0 = R + (major ? 6 : 14), r1 = R + (major ? 46 : 30);
    tickEls.push(<line key={i} x1={cx + r0 * Math.cos(a)} y1={cy + r0 * Math.sin(a)} x2={cx + r1 * Math.cos(a)} y2={cy + r1 * Math.sin(a)} stroke={known ? NEG : ck > 0 ? POS : "#fff"} strokeOpacity={known ? 0.95 : major ? 0.8 : 0.32 + 0.3 * ck} strokeWidth={major ? 2.4 : 1.1} />); }
  const ringR = [R * 0.86, R * 0.7, R * 0.52];
  return <g opacity={o}>
    {[1.32, 1.18].map((k, i) => <circle key={i} cx={cx} cy={cy} r={R * k} fill="none" stroke="#fff" strokeOpacity={0.08 * e} strokeWidth={1} strokeDasharray="2 9" />)}
    <circle cx={cx} cy={cy} r={R} fill="rgba(4,9,13,0.35)" stroke="#fff" strokeOpacity={0.55 * e} strokeWidth={2} />
    {tickEls}
    {m > 0 && glowPath(arc(cx, cy, R + 64, a0, a0 + Math.PI * 2 * (SRC.knownPct / 100) * m), NEG, 4)}
    {/* combination rings (rotate opposite ways; part when open) */}
    {ringR.map((r, i) => { const rot = (i % 2 ? -1 : 1) * (spin + i * 0.7) * (1 - ck) * 57.3; const gap = op * 40;
      return <g key={i} transform={`rotate(${rot} ${cx} ${cy})`} opacity={e * (1 - 0.7 * ck)}>
        <circle cx={cx} cy={cy} r={r + gap * (i + 1) * 0.3} fill="none" stroke={i === 1 ? C.peach : "#fff"} strokeOpacity={i === 1 ? 0.75 : 0.4} strokeWidth={i === 1 ? 2.4 : 1.3} strokeDasharray={i === 2 ? "3 7" : undefined} />
        {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return <circle key={k} cx={cx + (r + gap * (i + 1) * 0.3) * Math.cos(a)} cy={cy + (r + gap * (i + 1) * 0.3) * Math.sin(a)} r={k === 0 ? 6 : 2.6} fill={k === 0 ? C.peach : "#fff"} opacity={0.8} />; })}
      </g>; })}
    {/* the bolt / lock at the centre (slides open) */}
    <g opacity={e * (1 - ck)} transform={`translate(${cx},${cy})`}>
      <path d={`M-34,-6 L-34,${-52 - 26 * op} A34 34 0 0 1 34,${-52 - 26 * op} L34,-6`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <rect x={-56} y={-10} width={112} height={88} rx={16} fill="rgba(4,9,13,0.6)" stroke="#fff" strokeWidth={3} />
      <circle cx={0} cy={26} r={9} fill={op > 0.5 ? POS : C.peach} /><line x1={0} y1={30} x2={0} y2={52} stroke={op > 0.5 ? POS : C.peach} strokeWidth={5} strokeLinecap="round" />
    </g>
    {/* the clock (finale): hands sweep — the only unseen data is the future */}
    {ck > 0 && <g opacity={ck}>
      <circle cx={cx} cy={cy} r={R * 0.82} fill="none" stroke={POS} strokeWidth={2.5} />
      {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return <line key={k} x1={cx + R * 0.7 * Math.cos(a)} y1={cy + R * 0.7 * Math.sin(a)} x2={cx + R * 0.8 * Math.cos(a)} y2={cy + R * 0.8 * Math.sin(a)} stroke={POS} strokeWidth={k % 3 ? 2 : 5} />; })}
      {(() => { const am = a0 + (t - (clock ?? 0)) * 1.6, ah = a0 + (t - (clock ?? 0)) * 0.13; return <g stroke={POS} strokeLinecap="round">
        <line x1={cx} y1={cy} x2={cx + R * 0.66 * Math.cos(am)} y2={cy + R * 0.66 * Math.sin(am)} strokeWidth={5} />
        <line x1={cx} y1={cy} x2={cx + R * 0.42 * Math.cos(ah)} y2={cy + R * 0.42 * Math.sin(ah)} strokeWidth={9} /></g>; })()}
      <circle cx={cx} cy={cy} r={12} fill={POS} />
    </g>}
  </g>;
};

/** Drawn "?" that morphs into "!" (b = 0…1). Pure SVG geometry (no font glyph), centred at 0,0, ~300 px tall. */
export const QBang: React.FC<{ b: number; col?: string }> = ({ b, col = C.peach }) => {
  const q = "M-78,-70 C-78,-170 78,-170 78,-80 C78,-20 0,-10 0,50 L0,62";
  const x = "M0,-150 L0,40";
  return <g>
    {b < 1 && glowPath(q, col, 9, 1 - b)}{b < 1 && <circle cx={0} cy={128} r={15} fill={col} opacity={1 - b} />}
    {b > 0 && <g transform={`scale(${0.6 + 0.4 * b})`}>{glowPath(x, GOLD, 12, b)}<circle cx={0} cy={128} r={18} fill={GOLD} opacity={b} /></g>}
  </g>;
};

/** THE "?" MOTIF. Lands in ~0.5 s. `bang` (act-local s) turns "?" into "!" with a flash (finale). `k` dims it for overlays. */
export const Riddle: React.FC<{ t: number; bang?: number; k?: number }> = ({ t, bang, k = 1 }) => {
  const e = rp(t, 0, 0.5); const sl = rp(t, 0.05, 1.0, EIO); const nl = rp(t, 0.2, 0.45); const beat = (t * 1.1) % 1; const pulse = 1 + 0.05 * Math.sin(t * 6.3);
  const b = bang === undefined ? 0 : rp(t, bang, 0.35); const flash = bang === undefined ? 0 : c01(1 - (t - bang) / 0.8) * (t >= bang ? 1 : 0);
  const dc = { x: 1490, y: 330, R: 120 }; const dm = rp(t, 0.3, 1.2, EIO);
  return <SV><g opacity={k}>
    {/* left — the EDGE? (mint): calm steps vs the pendulum */}
    {glowPath(poly(PEND, 170, 690, 200, 400, sl), "rgba(255,255,255,0.55)", 2)}
    {glowPath(poly(STEPS_EQ, 170, 690, 200, 400, sl), POS, 4)}
    <g opacity={nl}>
      <Tx x={430} y={540} s={SRC.claudeTxt} size={120} c={POS} w={300} />
      <Pill x={430} y={600} s="vault Sharpe" size={22} />
      <Tx x={430} y={680} s={`buy & hold ${SRC.bhTxt}`} size={34} c="rgba(255,255,255,0.7)" />
    </g>
    {/* right — the MEMORY? (coral): a 730-day dial, first 32% already known */}
    <g opacity={e}>
      <circle cx={dc.x} cy={dc.y} r={dc.R} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={1.5} />
      {Array.from({ length: 146 }, (_, i) => { const a = -Math.PI / 2 + (i / 146) * Math.PI * 2; const kn = i / 146 < 0.32 * dm; return <line key={i} x1={dc.x + (dc.R + 6) * Math.cos(a)} y1={dc.y + (dc.R + 6) * Math.sin(a)} x2={dc.x + (dc.R + (i % 10 ? 18 : 30)) * Math.cos(a)} y2={dc.y + (dc.R + (i % 10 ? 18 : 30)) * Math.sin(a)} stroke={kn ? NEG : "#fff"} strokeOpacity={kn ? 1 : 0.3} strokeWidth={kn ? 2 : 1} />; })}
      {glowPath(arc(dc.x, dc.y, dc.R - 16, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.32 * dm + 0.001), NEG, 3)}
      <circle cx={dc.x} cy={dc.y - dc.R} r={8} fill={NEG} />
    </g>
    <g opacity={nl}>
      <Tx x={1490} y={540} s={SRC.actualOpenTxt} size={104} c={NEG} w={300} />
      <Pill x={1490} y={600} s="day one of the vault" size={22} />
      <Tx x={1490} y={680} s={`it said ${SRC.claimTxt}`} size={34} c="rgba(255,255,255,0.7)" />
    </g>
    {/* the "?" → "!" */}
    <circle cx={960} cy={470} r={150 + 230 * beat} fill="none" stroke={b > 0.5 ? GOLD : C.peach} strokeWidth={2.5} opacity={(1 - beat) * 0.45 * e} />
    <circle cx={960} cy={470} r={170} fill="none" stroke={b > 0.5 ? GOLD : C.peach} strokeOpacity={0.18 * e} strokeWidth={1} strokeDasharray="2 8" />
    <g transform={`translate(960,470) scale(${Math.max(0.01, e) * pulse})`}><QBang b={b} /></g>
    {flash > 0 && <circle cx={960} cy={470} r={200 + 700 * (1 - flash)} fill={GOLD} opacity={0.22 * flash} />}
    <Tx x={960} y={780} s="edge" size={30} c={POS} a="end" o={nl * (1 - b)} /><Tx x={980} y={780} s="or memory" size={30} c={NEG} a="start" o={nl * (1 - b)} />
  </g></SV>;
};

export const STEPS = ["Can it cheat?", "Beat Bitcoin?", "Was it luck?", "Did it learn?", "Did it know?"];
const COLS = [TEAL, GOLD, C.peach, POS, NEG];
const Glyph: React.FC<{ i: number; s: number; o: number }> = ({ i, s, o }) => {
  const st = { stroke: "#fff", strokeWidth: 2.4, fill: "none", opacity: o } as const;
  switch (i) {
    case 0: return <g {...st}><path d={`M${-s * 0.18},${-s * 0.02} L${-s * 0.18},${-s * 0.2} A${s * 0.18} ${s * 0.18} 0 0 1 ${s * 0.18},${-s * 0.2} L${s * 0.18},${-s * 0.02}`} /><rect x={-s * 0.28} y={-s * 0.04} width={s * 0.56} height={s * 0.4} rx={6} /><circle cy={s * 0.14} r={4} fill="#fff" /></g>;
    case 1: return <g {...st}><path d={`M${-s * 0.4},${s * 0.22} L${-s * 0.2},${s * 0.02} L${-s * 0.04},${s * 0.12} L${s * 0.16},${-s * 0.14} L${s * 0.4},${-s * 0.3}`} stroke={GOLD} strokeWidth={4} /><text y={s * 0.36} x={s * 0.22} textAnchor="middle" fontSize={s * 0.26} fill="#fff" stroke="none">₿</text></g>;
    case 2: return <g {...st}><rect x={-s * 0.26} y={-s * 0.26} width={s * 0.52} height={s * 0.52} rx={10} transform="rotate(12)" />{[[-0.1, -0.1], [0.1, 0.1], [0.1, -0.1], [-0.1, 0.1], [0, 0]].map(([a, b2], k) => <circle key={k} cx={a * s} cy={b2 * s} r={3.5} fill="#fff" stroke="none" transform="rotate(12)" />)}</g>;
    case 3: return <g {...st}><line x1={-s * 0.36} y1={s * 0.32} x2={s * 0.36} y2={-s * 0.32} strokeDasharray="3 5" />{[[-0.2, 0.05], [0.0, -0.12], [0.18, 0.15], [0.25, -0.05], [-0.05, 0.2], [0.3, 0.25], [0.1, 0.02]].map(([a, b2], k) => <circle key={k} cx={a * s} cy={b2 * s} r={4} fill={POS} stroke="none" />)}</g>;
    default: return <g {...st}><circle r={s * 0.34} /><path d={arc(0, 0, s * 0.34, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.32)} stroke={NEG} strokeWidth={5} /><circle r={s * 0.14} strokeDasharray="2 4" /></g>;
  }
};
/** Full-screen roadmap: 5 questions on an arc; `step` (1..5) lights up and the path draws to it, with "Question N of 5". Intro mode: pass `beats`. */
export const Roadmap: React.FC<{ t: number; step: number; beats?: number[] }> = ({ t, step, beats }) => {
  const N = STEPS.length, x0 = 260, x1 = 1660; const yy = (u: number) => 600 - Math.sin(u * Math.PI) * 190; const Pt = (i: number) => { const u = i / (N - 1); return [lerp(x0, x1, u), yy(u)] as const; };
  const intro = !!beats; const reach = intro ? (step - 1) : lerp(Math.max(0, step - 2), step - 1, rp(t, 0.1, 0.9));
  const pts = Array.from({ length: 61 }, (_, k) => { const u = k / 60; return [lerp(x0, x1, u), yy(u)] as const; }); const drawU = c01(reach / (N - 1));
  const ce = intro ? 1 : rp(t, 0.15, 0.5);
  return <SV>
    <path d={pts.map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={2} strokeDasharray="4 10" />
    {glowPath(pts.filter((_, k) => k / 60 <= drawU + 1e-6).map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" "), C.peach, 3.5)}
    {!intro && <g opacity={ce} transform={`translate(960,${190 - 20 * (1 - ce)})`}><Tx x={0} y={0} s={`Question ${step} of ${N}`} size={46} c={COLS[step - 1]} w={500} /></g>}
    {STEPS.map((s, i) => { const [x, y] = Pt(i); const appear = intro ? rp(t, beats![i] ?? 0, 0.45) : rp(t, 0.05 + i * 0.05, 0.4); const cur = i === step - 1; const done = i < step - 1;
      const g = cur ? rp(t, intro ? beats![i] ?? 0 : 0.5, 0.5) : 0; const R = 54 + g * 22;
      return <g key={s} opacity={appear} transform={`translate(${x},${y + (1 - appear) * 30})`}>
        {cur && <circle r={R + 22 + 8 * Math.sin(t * 3)} fill="none" stroke={COLS[i]} strokeOpacity={0.35} strokeWidth={2} />}
        {Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; return <line key={k} x1={(R + 6) * Math.cos(a)} y1={(R + 6) * Math.sin(a)} x2={(R + (k % 6 ? 11 : 16)) * Math.cos(a)} y2={(R + (k % 6 ? 11 : 16)) * Math.sin(a)} stroke="#fff" strokeOpacity={cur ? 0.6 : 0.22} strokeWidth={1} />; })}
        <circle r={R} fill={cur ? "rgba(242,211,190,0.14)" : "rgba(4,9,13,0.55)"} stroke={cur || intro ? COLS[i] : done ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.3)"} strokeWidth={cur ? 3 : 1.6} />
        <Glyph i={i} s={R * 0.95} o={cur || done || intro ? 1 : 0.5} />
        <Tx x={0} y={R + 52} s={s} size={cur ? 32 : 25} c={cur ? "#fff" : "rgba(255,255,255,0.7)"} w={cur ? 500 : 400} />
        <Tx x={0} y={-R - 26} s={`Q${i + 1}`} size={24} c={cur ? COLS[i] : "rgba(255,255,255,0.45)"} />
      </g>; })}
  </SV>;
};

/** The four promises. `on` = beat times per icon; `check` = beat times for check marks (finale recap); `focus` dims the others. */
export const OFFER = ["The lock", "The luck test", "The memory check", "Plug and play"];
export const Offer: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: { const g = rp(t, (on[0] ?? 0) + 0.1, 0.8, EIO); return <g>{Array.from({ length: 60 }, (_, k) => { const a = -Math.PI / 2 + (k / 60) * Math.PI * 2 * g; return <line key={k} x1={78 * Math.cos(a)} y1={78 * Math.sin(a)} x2={(k % 5 ? 88 : 96) * Math.cos(a)} y2={(k % 5 ? 88 : 96) * Math.sin(a)} stroke="#fff" strokeOpacity={0.6} strokeWidth={1.2} />; })}
        <path d="M-22,-4 L-22,-30 A22 22 0 0 1 22,-30 L22,-4" fill="none" stroke="#fff" strokeWidth={4} /><rect x={-36} y={-6} width={72} height={56} rx={10} fill="none" stroke={TEAL} strokeWidth={3} /><circle cy={20} r={6} fill={TEAL} /></g>; }
      case 1: { const g = rp(t, (on[1] ?? 0) + 0.15, 0.9, EIO); const bars = [3, 6, 10, 15, 19, 14, 9, 5, 2]; return <g>{bars.map((h, k) => <rect key={k} x={-72 + k * 16} y={40 - h * 5 * g} width={12} height={h * 5 * g + 0.01} rx={3} fill={POS} opacity={0.8} />)}
        <line x1={24} x2={24} y1={-60} y2={48} stroke={C.peach} strokeWidth={3} opacity={g} /><line x1={-80} x2={80} y1={40} y2={40} stroke="#fff" strokeWidth={2} /></g>; }
      case 2: { const g = rp(t, (on[2] ?? 0) + 0.15, 0.9, EIO); return <g><circle r={62} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
        <path d={arc(0, 0, 62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.32 * g + 0.001)} fill="none" stroke={NEG} strokeWidth={6} strokeLinecap="round" />
        {[0.4, 0.62, 0.84].map((r, k) => <circle key={k} r={62 * r * (0.6 + 0.4 * g)} fill="none" stroke={NEG} strokeOpacity={0.35 - k * 0.08} strokeWidth={1.4} strokeDasharray="2 5" />)}
        <circle cy={-62} r={7} fill={NEG} /></g>; }
      default: { const s = rp(t, (on[3] ?? 0) + 0.25, 0.6); return <g><rect x={18} y={-40} width={52} height={80} rx={14} fill="none" stroke="#fff" strokeWidth={2.5} /><circle cx={44} cy={-12} r={5} fill="#fff" /><circle cx={44} cy={12} r={5} fill="#fff" />
        <g transform={`translate(${lerp(-60, -6, s)},0)`}><rect x={-56} y={-26} width={44} height={52} rx={10} fill={TEAL} /><line x1={-12} y1={-12} x2={14} y2={-12} stroke={TEAL} strokeWidth={6} strokeLinecap="round" /><line x1={-12} y1={12} x2={14} y2={12} stroke={TEAL} strokeWidth={6} strokeLinecap="round" /><path d="M-56,0 C-90,0 -80,40 -110,40" fill="none" stroke={TEAL} strokeWidth={4} /></g>
        {s > 0.98 && <circle cx={44} cy={0} r={60 + 30 * c01((t - (on[3] ?? 0) - 0.85) * 2)} fill="none" stroke={POS} strokeOpacity={1 - c01((t - (on[3] ?? 0) - 0.85) * 2)} strokeWidth={3} />}</g>; }
    }
  };
  return <SV>
    {OFFER.map((p, i) => { const e = rp(t, on[i] ?? 0, 0.5); const ck = check ? rp(t, check[i] ?? 99, 0.5) : 0; const f = focus === undefined ? 1 : focus === i ? 1 : 0.35;
      return <g key={p} opacity={e * f} transform={`translate(${xs[i]},${y + (1 - e) * 40}) scale(${0.85 + 0.15 * e})`}>
        {Array.from({ length: 48 }, (_, k) => { const a = (k / 48) * Math.PI * 2 + t * 0.15; return <line key={k} x1={136 * Math.cos(a)} y1={136 * Math.sin(a)} x2={(k % 4 ? 142 : 150) * Math.cos(a)} y2={(k % 4 ? 142 : 150) * Math.sin(a)} stroke="#fff" strokeOpacity={0.25} strokeWidth={1} />; })}
        <circle r={128} fill="rgba(4,9,13,0.5)" stroke={ck > 0 ? POS : i === 3 ? TEAL : "rgba(255,255,255,0.25)"} strokeWidth={ck > 0 || i === 3 ? 3 : 1.5} />
        <Tx x={0} y={-172} s={`${i + 1}`} size={40} c={C.peach} w={300} />
        {icon(i)}
        <Tx x={0} y={200} s={p} size={28} />
        {ck > 0 && <g transform={`translate(92,-92) scale(${ck})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
  </SV>;
};
