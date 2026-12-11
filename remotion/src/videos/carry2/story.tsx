// Story devices for cash-and-carry v2 ("follow one dollar, 2019 → 2026"):
//  - <Timeline>: the 7 year-chapters on a rising line; the current chapter lights up and shows the dollar's balance.
//  - <Offer>: the 4 things the viewer gets (machine, receipts, one number, plug-and-play), with checks at the close.
import React from "react";
import { C, display, POS, NEG } from "../../style/tokens";
import { rp, lerp, c01, GOLD, TEAL, LILAC } from "../gpt2/hooks";
import { CHAPTERS } from "./data";

const COLS = [C.peach, NEG, GOLD, NEG, TEAL, LILAC, POS];
const fmt = (b: number) => `$${b.toFixed(2)}`;

/** Full-screen chapter timeline. `chapter` = 1..7. Intro mode: pass `beats` (act-local seconds, one per chapter) and nodes appear on them.
 *  Chapter mode (no beats): the line draws from the previous node to this one, the node grows and a coin with the dollar's balance rises above it. */
export const Timeline: React.FC<{ t: number; chapter: number; beats?: number[] }> = ({ t, chapter, beats }) => {
  const N = CHAPTERS.length, x0 = 220, x1 = 1700;
  const Y = (u: number) => 700 - Math.pow(u, 1.25) * 330; // rising path, like the equity curve
  const P = (i: number) => { const u = i / (N - 1); return [lerp(x0, x1, u), Y(u)] as const; };
  const intro = !!beats;
  const reach = intro ? lerp(0, N - 1, rp(t, beats![0] ?? 0, Math.max(0.5, (beats![N - 1] ?? 3) - (beats![0] ?? 0) + 0.4))) : lerp(Math.max(0, chapter - 2), chapter - 1, rp(t, 0.1, 0.9));
  const pts = Array.from({ length: 121 }, (_, k) => { const u = k / 120; return [lerp(x0, x1, u), Y(u)] as const; });
  const drawU = c01(reach / (N - 1));
  const cur = chapter - 1; const [cx, cy] = P(cur); const coin = intro ? 0 : rp(t, 0.6, 0.6);
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {Array.from({ length: 8 }, (_, k) => <line key={k} x1={x0} x2={x1} y1={330 + k * 55} y2={330 + k * 55} stroke="#fff" strokeOpacity={0.05} />)}
    <path d={pts.map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={2} strokeDasharray="4 10" />
    <path d={pts.filter((_, k) => k / 120 <= drawU + 1e-6).map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" />
    {CHAPTERS.map((ch, i) => { const [x, y] = P(i); const appear = intro ? rp(t, beats![i] ?? 0, 0.4) : rp(t, 0.05 + i * 0.04, 0.4);
      const isCur = !intro && i === cur; const done = !intro && i < cur; const lit = intro ? rp(t, beats![i] ?? 0, 0.5) : isCur ? rp(t, 0.5, 0.5) : 0;
      const R = 40 + lit * (intro ? 6 : 22);
      return <g key={ch.year} opacity={appear} transform={`translate(${x},${y + (1 - appear) * 30})`}>
        {(isCur || (intro && lit > 0)) && <circle r={R + 20 + 7 * Math.sin(t * 3 + i)} fill="none" stroke={COLS[i]} strokeOpacity={0.35} strokeWidth={2} />}
        <circle r={R} fill={isCur ? "rgba(242,211,190,0.16)" : "rgba(4,9,13,0.55)"} stroke={isCur || intro ? COLS[i] : done ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.3)"} strokeWidth={isCur ? 3 : 1.8} />
        <text y={10} textAnchor="middle" fill={isCur || intro || done ? "#fff" : C.text2} fontFamily={display} fontSize={isCur ? 34 : 26} fontWeight={300} letterSpacing="-0.02em">{ch.year}</text>
        <text y={R + 44} textAnchor="middle" fill={isCur ? "#fff" : C.text2} fontFamily={display} fontSize={isCur ? 32 : 24} fontWeight={isCur ? 500 : 400}>{ch.name}</text>
      </g>; })}
    {coin > 0 && <g opacity={coin} transform={`translate(${cx},${cy - 150 - coin * 20})`}>
      <circle r={62} fill="rgba(242,211,190,0.14)" stroke={C.peach} strokeWidth={2.5} />
      <circle r={52} fill="none" stroke={C.peach} strokeOpacity={0.45} strokeDasharray="3 6" transform={`rotate(${t * 40})`} />
      <text y={12} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={34} fontWeight={400} letterSpacing="-0.02em">{fmt(CHAPTERS[cur].bal)}</text>
      <line x1={0} x2={0} y1={64} y2={130 + 20 * coin} stroke={C.peach} strokeOpacity={0.4} strokeDasharray="2 6" />
    </g>}
  </svg>;
};

/** The four things on offer. `on` = beat times per icon; `check` = beat times for check marks (close); `focus` dims the others. */
export const OFFER = ["The machine", "The receipts", "The one number", "Plug and play"];
export const Offer: React.FC<{ t: number; on: number[]; check?: number[]; focus?: number }> = ({ t, on, check, focus }) => {
  const xs = [330, 750, 1170, 1590], y = 470;
  const icon = (i: number) => {
    switch (i) {
      case 0: return <g>{/* long + short = flat */}<line x1={-80} y1={50} x2={80} y2={-50} stroke={POS} strokeWidth={3} /><line x1={-80} y1={-50} x2={80} y2={50} stroke={NEG} strokeWidth={3} /><line x1={-90} y1={0} x2={90} y2={0} stroke="#fff" strokeWidth={4} strokeDasharray={`${180 * rp(t, (on[0] ?? 0) + 0.3, 0.6)} 999`} /></g>;
      case 1: return <g>{[0.2, 17.5, 29.3, 1.2, 6.0, 9.5, 3.4].map((v, k) => { const h = 8 + v * 2.6 * rp(t, (on[1] ?? 0) + 0.1 + k * 0.06, 0.5); return <rect key={k} x={-77 + k * 22} y={45 - h} width={16} height={h} rx={3} fill={POS} opacity={0.9} />; })}<line x1={-85} x2={85} y1={45} y2={45} stroke="rgba(255,255,255,0.4)" /></g>;
      case 2: return <g>{/* balance: rent vs T-bill */}<line x1={-80} x2={80} y1={0} y2={0} stroke="#fff" strokeWidth={3} transform={`rotate(${6 * Math.sin(t * 1.6)})`} /><path d="M0,0 L-14,40 L14,40 Z" fill="none" stroke="#fff" strokeWidth={2} /><circle cx={-62} cy={-16} r={14} fill={C.peach} transform={`rotate(${6 * Math.sin(t * 1.6)})`} /><circle cx={62} cy={-16} r={14} fill="none" stroke="#fff" strokeWidth={2.5} transform={`rotate(${6 * Math.sin(t * 1.6)})`} /></g>;
      default: { const s = rp(t, (on[3] ?? 0) + 0.25, 0.6); return <g>{/* plug snapping into a socket */}<rect x={18} y={-40} width={52} height={80} rx={14} fill="none" stroke="#fff" strokeWidth={2.5} /><circle cx={44} cy={-12} r={5} fill="#fff" /><circle cx={44} cy={12} r={5} fill="#fff" />
        <g transform={`translate(${lerp(-60, -6, s)},0)`}><rect x={-56} y={-26} width={44} height={52} rx={10} fill={TEAL} /><line x1={-12} y1={-12} x2={14} y2={-12} stroke={TEAL} strokeWidth={6} strokeLinecap="round" /><line x1={-12} y1={12} x2={14} y2={12} stroke={TEAL} strokeWidth={6} strokeLinecap="round" /><path d="M-56,0 C-90,0 -80,40 -110,40" fill="none" stroke={TEAL} strokeWidth={4} /></g>
        {s > 0.98 && <circle cx={44} cy={0} r={60 + 30 * c01((t - (on[3] ?? 0) - 0.85) * 2)} fill="none" stroke={POS} strokeOpacity={1 - c01((t - (on[3] ?? 0) - 0.85) * 2)} strokeWidth={3} />}</g>; }
    }
  };
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {OFFER.map((p, i) => { const e = rp(t, on[i] ?? 0, 0.5); const ck = check ? rp(t, check[i] ?? 99, 0.5) : 0; const f = focus === undefined ? 1 : focus === i ? 1 : 0.35;
      return <g key={p} opacity={e * f} transform={`translate(${xs[i]},${y + (1 - e) * 40}) scale(${0.85 + 0.15 * e})`}>
        <circle r={128} fill="rgba(4,9,13,0.5)" stroke={ck > 0 ? POS : i === 3 ? TEAL : "rgba(255,255,255,0.25)"} strokeWidth={ck > 0 || i === 3 ? 3 : 1.5} />
        <text y={-160} textAnchor="middle" fill={C.peach} fontFamily={display} fontSize={40} fontWeight={300}>{i + 1}</text>
        {icon(i)}
        <text y={190} textAnchor="middle" fill="#fff" fontFamily={display} fontSize={28}>{p}</text>
        {ck > 0 && <g transform={`translate(92,-92) scale(${ck})`}><circle r={30} fill={POS} /><path d="M-13,1 L-3,11 L14,-9" fill="none" stroke="#0A0A0A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>; })}
  </svg>;
};
