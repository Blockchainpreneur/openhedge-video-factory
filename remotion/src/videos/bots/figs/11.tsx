// BOTS v1 · 11_close — native figures for the close (the CTA figures themselves are the filter-free copies in ../../exits1/figs/11 + carry2 Fork2/XyzPlug).
// Thin line art, no CSS/SVG filters. Printed numbers: 1 account, 25 (narration), 10 years (narration). No referral/invite code anywhere.
// No Hyperliquid logo here (only in the `real` spec). The 25 investors are anonymous rings: no names, no photos.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, TickRing, W, Swarm, Crown, rp, lerp, c01, count, EIO, EZ, GOLD } from "../motifs";
import { QMark } from "../story";

const GA = Math.PI * (3 - Math.sqrt(5));

// ═════════ one / chain · one account = one champion: a single dot gets the crown on "champion"; "check it yourself" → a lens orbits in and stops on it.
//   b = [one, champion, check]
export const One11: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450; const cr = rp(t, b[1] - 0.2, 0.7); const stop = rp(t, b[2], 0.8, EIO); const lo = rp(t, b[2] - 0.4, 0.4);
  const a = t * 2.2; const lx = lerp(cx + Math.cos(a) * 360, cx, stop), ly = lerp(cy + Math.sin(a) * 200, cy, stop);
  return <Svg>
    {[0, 1, 2, 3].map((k) => <circle key={k} cx={cx} cy={cy} r={170 + k * 64} fill="none" stroke={W(0.1 + 0.03 * k)} strokeDasharray={k % 2 ? "2 9" : undefined} transform={`rotate(${t * (k % 2 ? 8 : -8)} ${cx} ${cy})`} />)}
    <circle cx={cx} cy={cy} r={13} fill={GOLD} opacity={rp(t, 0, 0.4) * (1 - cr)} />
    {cr > 0 && <Crown x={cx} y={cy} t={t} size={72} e={cr} />}
    <Pill x={cx} y={cy + 230} s="1 account" size={32} o={rp(t, b[0] - 0.1)} />
    <Pill x={cx} y={cy + 290} s="= 1 champion" bg={GOLD} size={30} o={rp(t, b[1] - 0.1)} />
    <g opacity={lo}>
      <circle cx={lx} cy={ly} r={130} fill="rgba(4,9,13,0.1)" stroke={stop > 0.95 ? POS : "#fff"} strokeWidth={3} />
      <circle cx={lx} cy={ly} r={140} fill="none" stroke={stop > 0.95 ? POS : "#fff"} strokeOpacity={0.18} strokeWidth={10} />
      <line x1={lx + 92} y1={ly + 92} x2={lx + 190} y2={ly + 190} stroke={stop > 0.95 ? POS : "#fff"} strokeWidth={9} strokeLinecap="round" />
    </g>
    <Pill x={1480} y={300} s="check it" bg={POS} size={32} o={rp(t, b[2] + 0.2)} />
  </Svg>;
};

// ═════════ part2 / bots · "Part 2", the part that still bugs me (a "?" orbits the swarm); bots don't have names → empty dashed name tags on dots.
//   b = [part, bugs, bots, names]
export const Part2_11: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 480, R = 230; const tg = rp(t, b[2] - 0.1, 0.6, EIO); const a = t * 1.1 - 0.6;
  const picks = [40, 170, 300, 420, 560].map((i, k) => { const rr = R * Math.sqrt((i + 0.5) / 700), an = i * GA + (t * 1.2 * Math.PI) / 180; return { x: cx + Math.cos(an) * rr, y: cy + Math.sin(an) * rr, tx: [520, 1400, 470, 1450, 960][k], ty: [300, 300, 640, 640, 850][k] }; });
  return <Svg>
    <Swarm x={cx} y={cy} r={R} n={700} t={t} species={[{ c: POS, share: 1 }]} e={rp(t, 0, 0.8, EIO)} />
    <TickRing x={cx} y={cy} r={R + 40} t={t} n={100} major={10} c={W(0.4)} e={rp(t, 0.2, 1.0, EIO)} />
    <g opacity={rp(t, b[1] - 0.3) * (1 - tg)}><QMark t={t} fs={false} at={b[1] - 0.3} x={cx + Math.cos(a) * (R + 90)} y={cy + Math.sin(a) * (R + 90)} size={90} /></g>
    {picks.map((p, k) => { const e = rp(t, b[2] + k * 0.12, 0.5, EIO); const ex = lerp(p.x, p.tx, e), ey = lerp(p.y, p.ty, e); const nm = rp(t, b[3] - 0.1 + k * 0.05, 0.4);
      return <g key={k} opacity={e}>
        <line x1={p.x} y1={p.y} x2={ex} y2={ey} stroke={W(0.4)} strokeWidth={1.2} strokeDasharray="2 6" />
        <circle cx={p.x} cy={p.y} r={7} fill={POS} />
        <rect x={ex - 90} y={ey - 26} width={180} height={52} rx={26} fill="rgba(4,9,13,0.55)" stroke={W(0.6)} strokeWidth={2} strokeDasharray="6 6" />
        <line x1={ex - 40} x2={ex + 40} y1={ey + 1} y2={ey + 1} stroke={nm > 0 ? NEG : W(0.4)} strokeWidth={2.4} strokeLinecap="round" opacity={0.4 + 0.6 * nm} />
      </g>; })}
    <Pill x={cx} y={150} s="Part 2" bg={C.peach} size={40} o={rp(t, b[0] - 0.1)} />
  </Svg>;
};

// ═════════ humans / names · 25 famous investors as 25 anonymous rings (5×5 lattice, counter "25"), each with 40 filing ticks (10 years) lighting in turn;
//   "champions with real names": one ring gets the gold crown.  b = [twenty-five, famous, filing, ten, champions]
export const Humans11: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 960, cy = 450, d = 132, r = 40; const fil = rp(t, b[2] - 0.2, Math.max(0.8, b[3] - b[2] + 0.8), (x) => x); const ch = rp(t, b[4] - 0.1, 0.7, EZ);
  const n25 = count(t, b[0], Math.max(0.4, b[1] - b[0]), 25);
  return <Svg>
    {Array.from({ length: 25 }, (_, i) => { const row = Math.floor(i / 5), col = i % 5; const x = cx + (col - 2) * d, y = cy + (row - 2) * d; const e = rp(t, b[0] - 0.3 + i * 0.03, 0.4); const champ = i === 12;
      const lit = Math.round(40 * fil); const c = champ && ch > 0 ? GOLD : POS;
      const pre = rp(t, i * 0.025, 0.4);
      return <g key={i}>
        <circle cx={lerp(cx + Math.cos(i * GA) * 22 * Math.sqrt(i + 0.5), x, rp(t, 0.1, 0.9, EIO))} cy={lerp(cy + Math.sin(i * GA) * 22 * Math.sqrt(i + 0.5), y, rp(t, 0.1, 0.9, EIO))} r={7} fill={POS} opacity={pre * (1 - e)} />
        <g opacity={e * (ch > 0 && !champ ? 1 - 0.45 * ch : 1)}>
        <circle cx={x} cy={y} r={r * 0.55} fill="none" stroke={W(0.8)} strokeWidth={1.6} />
        {Array.from({ length: 40 }, (_, k) => { const a = -Math.PI / 2 + (k / 40) * Math.PI * 2; const on = k < lit; const L = k % 4 === 0 ? 10 : 6;
          return <line key={k} x1={x + Math.cos(a) * r} y1={y + Math.sin(a) * r} x2={x + Math.cos(a) * (r + L)} y2={y + Math.sin(a) * (r + L)} stroke={on ? c : W(0.3)} strokeWidth={on ? 1.8 : 1} />; })}
      </g></g>; })}
    {ch > 0 && <Crown x={cx} y={cy} t={t} size={30} e={ch} />}
    <g opacity={rp(t, b[0] - 0.2)}><Big x={330} y={490} s={`${Math.round(n25)}`} size={150} c="#fff" /><Lb x={330} y={560} s="investors" size={34} c={W(0.8)} /></g>
    <g opacity={rp(t, b[3] - 0.2)}><Big x={1600} y={490} s="10" size={150} c={POS} /><Lb x={1600} y={560} s="years of filings" size={32} c={W(0.8)} /></g>
    <Pill x={cx} y={cy + 360} s="real names" bg={GOLD} size={32} o={ch} />
  </Svg>;
};

// ═════════ q · does the crowd still beat the champion? the swarm (crowd) vs one crown (champion) with the "?" between.
export const Q11: React.FC<{ t: number }> = ({ t }) => <><Svg>
  <Swarm x={560} y={450} r={240} n={700} t={t} species={[{ c: POS, share: 1 }]} e={rp(t, 0, 0.7, EIO)} />
  <Crown x={1380} y={480} t={t} size={70} e={rp(t, 0.1, 0.7)} />
  <Pill x={560} y={780} s="crowd" bg={POS} size={32} o={rp(t, 0.3)} />
  <Pill x={1380} y={680} s="champion" bg={GOLD} size={32} o={rp(t, 0.4)} />
  <QMark t={t} fs={false} at={0.1} x={970} y={440} size={220} />
</Svg></>;
export { c01 };
