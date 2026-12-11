// TN1B · 03_turtles (32.1 s) — scanning ring over a field → 23 dots (21 + 2) + counter "23" → three thin-line recruit CARDS (clerk / musician / chess player)
// → empty dashed chart slots → training lines → mint → "THE TURTLE TRADERS" plate + Shell bloom → 5-segment ring "5 years" → GIANT "$175,000,000" (THE STORY SAYS)
// → Jerry Parker photo + fund glyph → Dennis (round) + check ring → big "?". No coral.
import React from "react";
import { Rays } from "../../orb2/figs/01";
import { fmtN } from "../../exits1/figs/01";
import { Amb, Hits, Hit, Flow, slamS, pk, mv } from "../../tn1/figs/01";
import { Portrait, Tag, QMark, Shell } from "../story";
import { SRC } from "../data";
import { Num, Stack, CoinOrbit, MoneyField, HoleClip, Beats } from "./01";
import { Svg, Lb, Pill, TickRing, dr, Glow, W, rp, lerp, c01, rng, EZ, EIO, GOLD, POS, LILAC, TEAL } from "../../bots/motifs";

const FIELD = (() => { const R = rng(303); return Array.from({ length: 150 }, () => ({ x: 110 + R() * 1700, y: 140 + R() * 720, ph: R() * 6 })); })();
const PICK = Array.from({ length: 23 }, (_, i) => (i * 37 + 11) % 150);

/** Thin-line recruit card: head + shoulders silhouette, a glyph (0 ledger · 1 notes · 2 knight), and an (empty, dashed) chart slot. */
const Card: React.FC<{ k: number; x: number; y: number; t: number; e: number; slot: number; q: number; s?: number; rot?: number; o?: number }> = ({ k, x, y, t, e, slot, q, s = 1, rot = 0, o = 1 }) => {
  const w = 300, h = 380; const col = k === 1 ? LILAC : k === 2 ? TEAL : POS;
  const rect = `M${-w / 2 + 18},${-h / 2} H${w / 2 - 18} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 18} V${h / 2 - 18} Q${w / 2},${h / 2} ${w / 2 - 18},${h / 2} H${-w / 2 + 18} Q${-w / 2},${h / 2} ${-w / 2},${h / 2 - 18} V${-h / 2 + 18} Q${-w / 2},${-h / 2} ${-w / 2 + 18},${-h / 2} Z`;
  const ge = rp(e, 0.3, 0.7);
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o * c01(e * 3)}>
    <path d={rect} fill="rgba(4,9,13,0.62)" stroke="none" />
    <Glow d={rect} c={col} sw={2.2} e={e} />
    {/* head + shoulders (thin line, no face) */}
    {dr(`M-34,-112 A34,34 0 1,1 34,-112 A34,34 0 1,1 -34,-112`, ge, "#fff", 2.2)}
    {dr(`M-74,-14 Q-70,-62 0,-66 Q70,-62 74,-14`, ge, "#fff", 2.2)}
    {/* glyph */}
    <g transform="translate(0,40)" opacity={ge}>
      {k === 0 && <g stroke={col} strokeWidth={2.2} fill="none" strokeLinecap="round">
        <rect x={-62} y={-30} width={124} height={68} rx={6} />
        <line x1={-26} x2={-26} y1={-30} y2={38} opacity={0.7} />
        {[0, 1, 2, 3].map((r) => <line key={r} x1={-56} x2={lerp(-56, 56, c01((t * 0.8 - r * 0.25) % 1.6))} y1={-16 + r * 15} y2={-16 + r * 15} opacity={0.85} />)}</g>}
      {k === 1 && <g stroke={col} strokeWidth={2.4} fill="none" strokeLinecap="round" transform={`translate(0,${4 * Math.sin(t * 4)})`}>
        <ellipse cx={-30} cy={26} rx={13} ry={9} fill={col} transform="rotate(-20,-30,26)" /><ellipse cx={30} cy={16} rx={13} ry={9} fill={col} transform="rotate(-20,30,16)" />
        <line x1={-18} x2={-18} y1={24} y2={-34} /><line x1={42} x2={42} y1={14} y2={-44} /><path d="M-18,-34 L42,-44 M-18,-24 L42,-34" strokeWidth={4} /></g>}
      {k === 2 && <g transform={`rotate(${4 * Math.sin(t * 2)})`}><path d="M-30,38 L30,38 L26,26 L16,20 C22,4 26,-12 18,-26 C10,-40 -6,-44 -18,-38 L-24,-46 L-28,-34 L-40,-20 L-44,-6 L-34,-2 L-22,-10 L-14,-6 L-26,12 L-28,26 Z" fill="none" stroke={col} strokeWidth={2.4} strokeLinejoin="round" />
        <circle cx={-14} cy={-26} r={3} fill={col} /></g>}
    </g>
    {/* chart slot: empty, dashed */}
    <g opacity={slot}>
      <rect x={-110} y={100} width={220} height={62} rx={8} fill="none" stroke={W(0.6)} strokeWidth={2} strokeDasharray="8 7" strokeDashoffset={-t * 16} />
      <text x={0} y={144} textAnchor="middle" fill={W(0.55)} fontFamily="Geist" fontSize={36} fontWeight={300} opacity={q}>?</text>
    </g>
  </g>;
};

const CX = [520, 960, 1400], CY = 500;

export const Turtles03: React.FC<{ t: number; B: Beats }> = ({ t, B }) => {
  // ── the 23-dot ring: centre → top badge (cards) → back to centre (training) → left badge ($175M) → hidden
  const toBadge = rp(t, B.women + 0.45, 0.6, EIO), back = rp(t, B.train, 0.8, EIO), toTop = rp(t, B.name, 0.8, EIO), toLeft = rp(t, B.total, 0.8, EIO);
  const RG = mv(mv(mv(mv([960, 470, 1], [960, 175, 0.42], toBadge), [960, 450, 1], back), [230, 210, 0.42], toTop), [210, 200, 0.42], toLeft);
  const ringFade = 1 - rp(t, B.parker, 0.6);
  const assemble = (i: number) => rp(t, B.picked + i * 0.045, 0.8, EZ);
  const n23 = t < B.two ? count0(t, B.picked, B.men, 21) : t < B.women ? Math.round(lerp(21, 23, rp(t, B.two, B.women - B.two))) : 23;
  const trained = rp(t, B.trained, 0.9, EZ); const lit = rp(t, B.trade2, 0.6, EZ);
  // ── cards
  const cardIn = (i: number) => rp(t, [B.clerk, B.music, B.chess][i], 0.6, EZ);
  const cardOut = rp(t, B.train, 0.7, EIO);
  const slot = (i: number) => rp(t, B.none + i * 0.15, 0.4);
  // ── plate + 5 years
  const plateO = rp(t, B.turtle - 0.05, 0.2) * (1 - rp(t, B.total, 0.5));
  const shellO = rp(t, B.name, 1.2, EZ) * (1 - rp(t, B.total, 0.6));
  // ── $175M
  const v = count0(t, B.those, B.mil, SRC.turtles.profit);
  const dock = rp(t, B.parker, 0.8, EIO);
  const NP = mv([960, 560, 1], [900, 112, 80 / 200], dock);
  const landed = t >= B.mil;
  const ns = NP[2] * (t >= B.one ? slamS(t, B.one) : 1) * (t >= B.mil ? slamS(t, B.mil) : 1) * (1 + 0.04 * pk(t, B.dollars, 0.35));
  const p = c01((v / SRC.turtles.profit) * 1.0);
  const moneyO = rp(t, B.total, 0.4) * (1 - rp(t, B.parker, 0.6));
  // ── finale dim for the "?"
  const dim = 1 - 0.7 * rp(t, B.how, 0.6);
  const hits: Hit[] = [
    [B.total1, 960, 470, W(0.6), 300], [B.beginners, 960, 470, W(0.8), 380],
    [B.picked, 960, 470, W(0.6), 260], [B.tw1, 960, 470, POS, 320], [B.men, 960, 470, W(0.7), 340], [B.two, 960, 470, LILAC, 300], [B.women, 960, 470, "#fff", 420],
    [B.clerkW, CX[0], CY, POS, 260], [B.musicW, CX[1], CY, LILAC, 260], [B.chessW, CX[2], CY, TEAL, 260],
    [B.none, 960, CY + 130, W(0.6), 300], [B.no, CX[0], CY + 130, W(0.6), 200], [B.idea, CX[1], CY + 130, W(0.6), 200], [B.trade1, CX[2], CY + 130, W(0.6), 200],
    [B.trained, 960, 450, "#fff", 340], [B.then, 960, 450, W(0.6), 300], [B.trade2, 960, 450, POS, 460],
    [B.world, 960, 450, W(0.5), 380], [B.turtle, 960, 800, "#fff", 360], [B.traders, 960, 450, POS, 520],
    [B.five, 960, 450, TEAL, 380], [B.years, 960, 450, TEAL, 260], [B.ended, 960, 450, "#fff", 420],
    [B.story, 960, 330, C3, 220], [B.one, 960, 560, POS, 420], [B.sev, 960, 560, W(0.7), 520], [B.mil, 960, 560, POS, 700],
    [B.jerry, 520, 500, C3, 320], [B.run, 1010, 470, POS, 220], [B.fund, 1010, 470, POS, 300],
    [B.dennis2, 1430, 470, C3, 280], [B.won, 1430, 470, POS, 380], [B.bet, 1430, 470, "#fff", 300],
    [B.how, 960, 470, C3, 420], [B.earth, 960, 470, W(0.6), 360], [B.teach, 960, 470, C3, 460],
  ];
  return <Svg>
    <Amb t={t} o={0.5} sx={960} sy={470} />
    <defs><HoleClip id="h03" boxes={[
      ...(t >= B.picked && t < B.parker + 0.6 ? [[RG[0], RG[1] - 8 * RG[2], 120 * RG[2], 80 * RG[2]] as [number, number, number, number]] : []),
      ...(t >= B.those ? [[NP[0], NP[1], NP[2] * 200 * 0.28 * 12 + 30, NP[2] * 200 * 0.5] as [number, number, number, number]] : []),
    ]} /></defs>
    <g clipPath="url(#h03)"><Hits t={t} list={hits} /></g>
    <g opacity={dim}>
      {/* the recruiting field + scanning ring */}
      {(() => { const o = 1 - rp(t, B.picked - 0.2, 0.4); if (o <= 0) return null; const sa = t * 2.1;
        return <g opacity={o}>
          {FIELD.map((d, i) => { const a = Math.atan2(d.y - 470, d.x - 960); const da = (((sa - a) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); const sw = c01(1 - da / 1.2);
            const picked = PICK.includes(i); if (picked && t > B.picked) return null;
            return <circle key={i} cx={d.x} cy={d.y} r={2.4 + 2.2 * sw} fill={sw > 0.3 ? POS : W(0.6)} opacity={(0.18 + 0.6 * sw) * rp(t, i * 0.004, 0.4)} />; })}
          <g transform={`translate(960,470) rotate(${(sa * 180) / Math.PI})`}>
            <path d="M0,0 L460,0" stroke={POS} strokeWidth={2.4} opacity={0.8} />
            {[0.2, 0.4, 0.6, 0.8].map((k, i) => <path key={i} d={`M0,0 L${460 * Math.cos(-k * 0.6)},${460 * Math.sin(-k * 0.6)}`} stroke={POS} strokeWidth={1.4} opacity={0.3 * (1 - k)} />)}
          </g>
          <TickRing x={960} y={470} r={460} t={t} n={120} major={12} c={W(0.4)} o={0.7} e={rp(t, 0, 0.9, EIO)} spin={5} />
          <TickRing x={960} y={470} r={230} t={t} n={60} major={6} c={POS} o={0.45} e={rp(t, 0.2, 0.9, EIO)} spin={-9} />
        </g>; })()}
      {shellO > 0 && <g><Shell x={960} y={450} t={t} r={120} rings={4} col={POS} o={0.3} e={shellO} /><Shell x={960} y={450} t={t + 2} r={60} rings={6} col={TEAL} o={0.12} e={shellO} /></g>}
      {/* 23 dots → ring (21 mint + 2 lilac) with counter */}
      {t >= B.picked && <g opacity={ringFade}>
        <g transform={`translate(${RG[0]},${RG[1]}) scale(${RG[2]})`}>
          {trained > 0 && Array.from({ length: 23 }, (_, i) => { const a = (i / 23) * Math.PI * 2 - Math.PI / 2 + t * 0.15; return <line key={i} x1={Math.cos(a) * 125} y1={Math.sin(a) * 125} x2={Math.cos(a) * lerp(125, 230, trained)} y2={Math.sin(a) * lerp(125, 230, trained)} stroke={lit > 0.5 ? POS : W(0.5)} strokeWidth={1.4} opacity={0.35 + 0.3 * lit} />; })}
          <circle r={230} fill="none" stroke={W(0.3)} strokeWidth={1.4} strokeDasharray="3 8" opacity={rp(t, B.picked + 0.4, 0.5)} />
          {Array.from({ length: 23 }, (_, i) => { const d = FIELD[PICK[i]]; const e = assemble(i); const a = (i / 23) * Math.PI * 2 - Math.PI / 2 + t * 0.15;
            // local coords: start = field position relative to the CURRENT ring centre/scale
            const sx = (d.x - RG[0]) / RG[2], sy = (d.y - RG[1]) / RG[2]; const x = lerp(sx, Math.cos(a) * 230, e), y = lerp(sy, Math.sin(a) * 230, e);
            const lil = i >= 21; const col = lil ? LILAC : POS; const on = lil ? t >= B.two : t >= B.tw1 - 0.2 + i * 0.02;
            const r = (lil ? 12 : 10) * (on ? 1 : 0.6) * (1 + 0.15 * Math.sin(t * 3 + i)) + 4 * lit;
            return <g key={i}>
              {trained > 0 && <circle cx={x} cy={y} r={r + 10 * trained} fill="none" stroke={col} strokeWidth={1.4} opacity={0.4 * trained} />}
              {lit > 0 && <circle cx={x} cy={y} r={r + 14} fill={POS} opacity={0.12 * lit} />}
              <circle cx={x} cy={y} r={r} fill={on ? (lit > 0.5 && !lil ? POS : col) : W(0.7)} opacity={0.95} />
            </g>; })}
          <Num x={0} y={-8} size={170} str={String(n23)} c="#fff" s={t >= B.women ? slamS(t, B.women) : 1} o={rp(t, B.picked, 0.3)} />
          <g opacity={rp(t, B.women, 0.3) * (1 - toBadge) + rp(t, B.train + 0.5, 0.4) * (1 - toTop)}><Lb x={0} y={318} s="21 + 2" size={44} c={W(0.85)} /></g>
        </g>
      </g>}
      {/* recruit cards */}
      {[0, 1, 2].map((i) => { const e = cardIn(i); if (e <= 0 || cardOut >= 1) return null; const from = [[-300, 420], [960, 1300], [2220, 420]][i];
        const x = lerp(lerp(from[0], CX[i], e), 960, cardOut), y = lerp(lerp(from[1], CY, e), 450, cardOut); const rot = (1 - e) * [-25, 0, 25][i] + 2 * Math.sin(t * 1.3 + i);
        return <g key={i}>
          <Card k={i} x={x} y={y} t={t} e={e} slot={slot(i)} q={rp(t, B.no + i * 0.2, 0.3)} s={(1 - 0.8 * cardOut) * (1 + 0.05 * pk(t, [B.clerkW, B.musicW, B.chessW][i], 0.4))} rot={rot} o={1 - cardOut} />
          <g transform={`translate(${CX[i]},${CY + 250}) scale(${t >= [B.clerkW, B.musicW, B.chessW][i] ? slamS(t, [B.clerkW, B.musicW, B.chessW][i]) : 0.9})`} opacity={rp(t, [B.clerkW, B.musicW, B.chessW][i] - 0.05, 0.2) * (1 - cardOut)}>
            <Pill x={0} y={0} s={["clerk", "musician", "chess player"][i]} size={36} />
          </g>
        </g>; })}
      {/* name: plate + Shell bloom */}
      {plateO > 0 && <g transform={`translate(960,812) scale(${t >= B.turtle ? slamS(t, B.turtle) : 0.9})`} opacity={plateO}><Pill x={0} y={0} s="THE TURTLE TRADERS" size={56} /></g>}
      {/* five: 5-segment ring + "5 years" */}
      {t >= B.five - 0.05 && (() => { const o = 1 - rp(t, B.total, 0.5); if (o <= 0) return null;
        return <g opacity={o}>{[0, 1, 2, 3, 4].map((k) => { const a0 = -Math.PI / 2 + (k / 5) * Math.PI * 2 + 0.05, a1 = a0 + (Math.PI * 2) / 5 - 0.1; const on = rp(t, B.five + k * 0.12, 0.35, EZ);
            const d = `M${960 + Math.cos(a0) * 300},${450 + Math.sin(a0) * 300} A300,300 0 0 1 ${960 + Math.cos(a1) * 300},${450 + Math.sin(a1) * 300}`;
            return <g key={k}>{dr(d, 1, W(0.18), 2)}{on > 0 && <Glow d={d} c={TEAL} sw={4} e={on} />}</g>; })}
          {t >= B.ended && <circle cx={960} cy={450} r={318} fill="none" stroke="#fff" strokeWidth={2} pathLength={1} strokeDasharray={`${rp(t, B.ended, 0.5)} 1`} transform="rotate(-90,960,450)" />}
          <g transform={`translate(960,450) scale(${(t >= B.years ? slamS(t, B.years) : 0.9) * 1.25})`} opacity={rp(t, B.years - 0.05, 0.2)}><Pill x={0} y={0} s="5 years" size={48} /></g>
        </g>; })()}
      {/* $175,000,000 — slot, money geometry, counter, tag */}
      {moneyO > 0 && <g opacity={moneyO}>
        <rect x={960 - 640} y={560 - 125} width={1280} height={250} rx={30} fill="none" stroke={W(0.45)} strokeWidth={2.4} strokeDasharray="12 10" strokeDashoffset={-t * 18} opacity={1 - rp(t, B.one, 0.3)} />
        <MoneyField cx={960} cy={560} r={600} n={520} shown={p} t={t} hw={720} hh={130} c={POS} />
        <CoinOrbit cx={960} cy={560} rx={700} ry={300} n={30} shown={p * 1.3} t={t} c={POS} />
        {[[420, 0, 8], [560, 0.1, 11], [1360, 0.05, 10], [1500, 0.15, 7]].map(([x, d, n], i) => <Stack key={i} x={x} y={880} n={n} e={rp(t, B.those + d, 2.4, EZ)} c={POS} rx={48} gap={10} />)}
      </g>}
      {t >= B.those && <Num x={NP[0]} y={NP[1]} s={ns} size={200} str={`$${fmtN(v)}`} c={landed ? POS : "#fff"} w={landed ? 400 : 300} o={rp(t, B.those, 0.25)} />}
      {t >= B.mil && <g clipPath="url(#h03)"><Rays x={960} y={560} t={t} at={B.mil} c={POS} n={24} r0={420} r1={300} /></g>}
      <Tag x={lerp(960, 1400, dock)} y={lerp(318, 112, dock)} t={t} kind="story" at={B.story} size={28} />
      {/* Parker + fund glyph */}
      <Portrait who="parker" t={t} at={B.parker + 0.1} x={520} y={500} w={360} h={440} name="Jerry Parker" role="ran his own fund" tint={TEAL} zoom={0.07} />
      <Flow t={t} a={[210, 200]} b={[520, 300]} t0={B.parker} t1={B.parker + 1.0} c={POS} n={8} lift={40} />
      {/* "his own fund": a thin-line fund building (pediment + columns), no data */}
      {(() => { const e = rp(t, B.run - 0.2, 0.9, EZ); if (e <= 0) return null; const x = 1010, y = 480; const f = rp(t, B.fund, 0.4);
        return <g opacity={c01(e * 2) * (1 - rp(t, B.how, 0.4))} transform={`translate(${x},${y}) scale(${1 + 0.06 * pk(t, B.fund, 0.4)})`}>
          <TickRing x={0} y={0} r={150} t={t} n={60} major={6} c={TEAL} o={0.45} e={e} spin={-8} />
          <Glow d="M-110,-40 L0,-105 L110,-40 Z" c="#fff" sw={2.4} e={e} />
          {[-80, -27, 27, 80].map((cx, i) => <g key={i}>{dr(`M${cx},-28 L${cx},62`, rp(t, B.run + i * 0.08, 0.5, EZ), POS, 3)}</g>)}
          {dr("M-120,74 L120,74 M-104,88 L104,88", e, "#fff", 2.4)}
          <circle cx={0} cy={-62} r={9} fill={POS} opacity={f} />
        </g>; })()}
      {/* Dennis won */}
      <Portrait who="dennisFace" t={t} at={B.won} x={1430} y={470} w={300} h={300} round name="Richard Dennis" tint={POS} zoom={0.06} />
      {t >= B.won && <TickRing x={1430} y={470} r={186} t={t} n={72} major={8} c={POS} o={0.6} e={rp(t, B.won, 0.8, EIO)} spin={16} />}
      {t >= B.wonW && <g transform={`translate(1560,340) scale(${slamS(t, B.wonW)})`} opacity={rp(t, B.wonW - 0.05, 0.2)}>
        <circle r={40} fill={POS} /><path d="M-17,2 L-4,15 L19,-12" fill="none" stroke="#0A0A0A" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>}
    </g>
    {t >= B.how && <QMark t={t} x={960} y={470} size={400} at={B.how} fs={false} />}
  </Svg>;
};
const count0 = (t: number, t0: number, t1: number, to: number) => (t >= t1 ? to : t <= t0 ? 0 : Math.round(lerp(0, to, rp(t, t0, t1 - t0, EIO))));
const C3 = "#F2D3BE";
void GOLD; void EZ;
