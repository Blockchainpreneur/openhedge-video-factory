// HFPAPER v1 · 13_close — local CTA pieces (the rest reuses the verified, filter-free close figures, as aisystem/acts/A15.tsx does). NO code anywhere (RealHL15 is used as-is from the act:
// the OpenHedge mark never shares its frame). Printed numbers: +1,600% (narration, inside RealHL15) · 15%/yr (SRC.rules.borrow, the simulated fee) · ×10 (narration "ten times").
// The borrow-quote ticker rows are neutral glyphs (no values); the deal dots are decoration (no count).
import React from "react";
import { Svg, Lb, Pill, W, rp, lerp, EIO, GOLD, TEAL, POS, NEG, Pulse, Link, Strike } from "../motifs";
import { SRC } from "../data";
import { Pop, drift } from "../../knew/figs/01";
import { Rings } from "../../orb2/figs/01";
import { CashRing, CalPin } from "./11";

/** Part 2 hit: rings on the riser end (big_reveal). */
export const Hit13: React.FC<{ t: number; at: number; x: number; y: number; c?: string; R?: number }> = ({ t, at, x, y, c = GOLD, R = 420 }) =>
  <Svg>{t >= at && <Rings x={x} y={y} t={t} at={at} c={c} R={R} n={3} />}</Svg>;

// ── p2a → like · part 2: both clues STACKED (peach cash ring over the lilac calendar pin) joined on "stacked" inside a ×10 halo of rings, gold deal dots orbit on "every deal";
//   p2b: TEAL borrow-quote rows stream on "real" (no values) while the "15%/yr simulated" pill is struck on "simulated".  b = [stacked, deal, p2b, real, simulated]
export const P2Clues13: React.FC<{ t: number; b: number[] }> = ({ t, b }) => {
  const [stk, deal, p2b, real, sim] = b; const cx = 600, cy = 440; const j = rp(t, stk - 0.2, 0.5, EIO); const halo = rp(t, stk, 1.0, EIO);
  const rh = 50, n = 7, fx = 1180, fy = 250, fw = 560; const off = ((t - real) * 50) % rh;
  return <Svg>
    <Pill x={960} y={90} s="Part 2" size={34} o={rp(t, 0.05)} />
    {/* ×10 halo */}
    {Array.from({ length: 10 }, (_, k) => { const r = 250 + k * 14 * halo; return halo > 0 ? <circle key={k} cx={cx} cy={cy} r={r} fill="none" stroke={k === 9 ? GOLD : W(0.14 + k * 0.025)} strokeWidth={k === 9 ? 2.6 : 1.2} strokeDasharray={k % 2 ? "2 8" : undefined} transform={`rotate(${t * (k % 2 ? 6 : -6)} ${cx} ${cy})`} /> : null; })}
    <Pop x={cx - 330} y={cy - 300} t={t} at={stk + 0.3}><Pill x={cx - 330} y={cy - 300} s="×10" bg={GOLD} size={40} /></Pop>
    <CashRing t={t} x={lerp(cx - 190, cx, j)} y={lerp(cy, cy - 120, j)} r={92} left={0.12 + 0.02 * Math.sin(t * 3)} e={rp(t, 0, 0.45)} />
    <CalPin t={t} x={lerp(cx + 190, cx, j)} y={lerp(cy, cy + 120, j)} cell={30} pin={rp(t, 0.3, 0.4)} e={rp(t, 0.15, 0.45)} />
    {j > 0 && <g opacity={j}><path d={`M${cx - 150},${cy - 220} L${cx - 180},${cy - 220} L${cx - 180},${cy + 230} L${cx - 150},${cy + 230}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" />
      <path d={`M${cx + 150},${cy - 220} L${cx + 180},${cy - 220} L${cx + 180},${cy + 230} L${cx + 150},${cy + 230}`} fill="none" stroke={POS} strokeWidth={4} strokeLinecap="round" /></g>}
    {t >= stk && t < stk + 1.2 && <Rings x={cx} y={cy} t={t} at={stk} c={POS} R={320} n={3} />}
    <Pop x={cx} y={cy + 330} t={t} at={stk}><Pill x={cx} y={cy + 330 + drift(t, 0, 3)} s="both clues" bg={POS} size={36} /></Pop>
    {/* every deal: gold dots orbit */}
    {Array.from({ length: 36 }, (_, k) => { const e = rp(t, deal - 0.1 + k * 0.02, 0.3); const a = (k / 36) * Math.PI * 2 + t * 0.25; const r = 300 + 8 * Math.sin(t * 2 + k);
      return e > 0 ? <circle key={k} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={5 * e} fill={GOLD} opacity={0.5 + 0.4 * Math.sin(t * 3 + k)} /> : null; })}
    <Pop x={cx} y={cy + 400} t={t} at={deal}><Lb x={cx} y={cy + 410} s="every deal" size={32} c={GOLD} /></Pop>
    {/* right: borrow quotes */}
    <g opacity={rp(t, p2b - 0.1, 0.4)}>
      <rect x={fx} y={fy} width={fw} height={n * rh} rx={16} fill="rgba(4,9,13,0.5)" stroke={W(0.4)} strokeWidth={2} />
      <defs><clipPath id="h13-quotes"><rect x={fx} y={fy} width={fw} height={n * rh} /></clipPath></defs>
      {t >= real && <g clipPath="url(#h13-quotes)">{Array.from({ length: n + 1 }, (_, i) => { const yy = fy + i * rh - off + rh / 2; const e = rp(t, real + i * 0.05, 0.25);
        return <g key={i} opacity={e}><circle cx={fx + 30} cy={yy} r={8} fill="none" stroke={TEAL} strokeWidth={2} />
          {[0, 1, 2, 3].map((q) => <rect key={q} x={fx + 60 + q * 120} y={yy - 6} width={100} height={12} rx={4} fill="none" stroke={TEAL} strokeOpacity={0.6} strokeWidth={1.4} />)}</g>; })}</g>}
      <Lb x={fx + fw / 2} y={fy - 24} s="borrow" size={32} c="#fff" />
    </g>
    <Pop x={fx + fw / 2} y={fy + n * rh + 70} t={t} at={real}><Pill x={fx + fw / 2} y={fy + n * rh + 70 + drift(t, 1, 3)} s="real quotes" bg={TEAL} size={38} /></Pop>
    <g opacity={rp(t, p2b + 0.1, 0.3) * (1 - 0.5 * rp(t, sim + 0.3, 0.4))}><Pill x={fx + fw / 2} y={fy + n * rh + 170} s={`${SRC.rules.borrow}%/yr simulated`} size={32} /></g>
    {t >= sim && <Strike x={fx + fw / 2} y={fy + n * rh + 162} w={420} t={t} at={sim} c={NEG} />}
    <Link x1={cx + 330} y1={cy} x2={fx - 20} y2={fy + (n * rh) / 2} t={t} at={p2b} d={0.5} c={TEAL} o={0.6} />
    <Pulse x={cx} y={cy} t={t} at={0.1} c={W(0.3)} R={320} n={2} />
  </Svg>;
};
