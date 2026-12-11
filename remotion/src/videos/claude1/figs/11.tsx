// claude1 · 11_close — native figures: not a museum, part 2 = the same loop pointed at the future (stamped before outcomes,
// small real capital, 10× harder, proves it or dies), and the mint clock ticking forward. No referral code anywhere.
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { rp, lerp, c01, rng, EIO, GOLD, TEAL } from "../../gpt2/hooks";
import { LogoAt } from "../../gpt2/media";
import { SV, Tx, Pill, glowPath, Vault } from "../story";
import { SRC } from "../data";
import { P2, W, A0, arcD, pth, cut, TickRing, Dial, Colonnade } from "./10";

// ═════════ promise (b) · past results aren't a promise — but they're not a museum: a faded colonnade vs a live, ticking account line. b = [museum]
const LIVE = (() => { const q = rng(1601); let y = 0; return Array.from({ length: 400 }, () => { y += (q() - 0.46) * 9; return y; }); })();
export const NotMuseum: React.FC<{ t: number; b: number }> = ({ t, b }) => {
  const e = rp(t, 0, 0.5); const st = rp(t, b, 0.45, EIO); const x0 = 1080, x1 = 1700, n = 140; const off = Math.floor(t * 30);
  const seg = LIVE.slice(off % 200, (off % 200) + n); const lo = Math.min(...seg), hi = Math.max(...seg);
  const pts = seg.map((v, i) => [x0 + (i / (n - 1)) * (x1 - x0), 640 - ((v - lo) / (hi - lo + 1e-6)) * 280] as P2); const hd = pts[pts.length - 1];
  return <SV>
    <g transform="translate(160,220) scale(0.62)" opacity={0.55 * e}><Colonnade t={t} rise={1} ped={1} col={W(0.8)} /><g transform="translate(960,600) scale(0.4) translate(-960,-450)"><Dial cx={960} cy={450} R={220} t={t} /></g></g>
    {st > 0 && <>{glowPath(`M${430},${330} L${lerp(430, 900, st)},${lerp(330, 700, st)}`, NEG, 4)}</>}
    <g opacity={e}>{glowPath(pth(pts), POS, 3)}<circle cx={hd[0]} cy={hd[1]} r={9} fill={POS} /><circle cx={hd[0]} cy={hd[1]} r={16 + 10 * ((t * 1.5) % 1)} fill="none" stroke={POS} strokeWidth={2} opacity={1 - ((t * 1.5) % 1)} />
      <line x1={x0} x2={x1} y1={700} y2={700} stroke={W(0.3)} strokeDasharray="3 8" /></g>
    <Pill x={1390} y={770} s="live" size={30} bg={POS} o={rp(t, 0.3)} />
    <Pill x={960} y={150} s="past results ≠ promise" size={32} o={e} />
  </SV>;
};

// ═════════ part2 · now, part two — the next step isn't a third backtest. b = [part, third]
export const ThirdBacktest: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const xs = [560, 960, 1360]; const st = rp(t, b[1] + 0.2, 0.5, EIO); const p = rp(t, b[0] - 0.2, 0.5);
  return <SV>
    <g opacity={p}><Pill x={960} y={150} s="Part 2" size={44} bg={C.peach} /><circle cx={960} cy={150} r={90 + 6 * Math.sin(t * 3)} fill="none" stroke={C.peach} strokeOpacity={0.25} strokeDasharray="2 8" /></g>
    {xs.map((x, k) => { const e = k < 2 ? rp(t, 0.6 + k * 0.4, 0.5) : rp(t, b[1] - 0.3, 0.5); return <g key={k} opacity={e}>
      <Dial cx={x} cy={500} R={130} t={t * (k % 2 ? -1 : 1)} dash={k === 2} col={k === 2 ? W(0.7) : "#fff"} mem={k < 2 ? 1 : 0} />
      <Tx x={x} y={740} s={`backtest ${k + 1}`} size={28} c={k === 2 ? W(0.5) : W(0.75)} /></g>; })}
    {st > 0 && <>{glowPath(`M${1360 - 190},${500 + 190} L${lerp(1170, 1550, st)},${lerp(690, 310, st)}`, NEG, 5)}{glowPath(`M${1360 - 190},${500 - 190} L${lerp(1170, 1550, st)},${lerp(310, 690, st)}`, NEG, 5)}</>}
  </SV>;
};

// ═════════ loopx · the same loop (Claude proposes → I score → it refines) pointed at data that doesn't exist yet. b = [same, claude, score, refines, pointed, exist]
export const ForwardLoop: React.FC<{ t: number; b: [number, number, number, number, number, number] }> = ({ t, b }) => {
  const cx = 640, cy = 470, R = 230; const ring = rp(t, b[0] - 0.2, 0.9, EIO); const nowX = 1130;
  const N = [A0, A0 + (2 * Math.PI) / 3, A0 + (4 * Math.PI) / 3].map((a) => [cx + R * Math.cos(a), cy + R * Math.sin(a)] as P2);
  const on = [b[1], b[2], b[3]].map((x) => rp(t, x - 0.1, 0.4)); const spin = rp(t, b[3], 0.6); const fw = rp(t, b[4], 1.0, EIO); const gx = rp(t, b[4] + 0.6, 1.0);
  const lab = ["proposes", "score", "refines"]; const lp: P2[] = [[cx, cy - R - 120], [cx + R + 70, cy + R * 0.5 + 70], [cx - R - 70, cy + R * 0.5 + 70]];
  const comet = (ph: number) => { const a = A0 + ph; return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as P2; };
  return <><SV>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={W(0.35)} strokeWidth={1.6} strokeDasharray={`${2 * Math.PI * R * ring} 9999`} transform={`rotate(-90 ${cx} ${cy})`} />
    <TickRing cx={cx} cy={cy} r={R + 34} n={90} len={8} major={15} rot={-t * 0.08} o={0.22} draw={ring} />
    <circle cx={cx} cy={cy} r={R * 0.55} fill="none" stroke={W(0.12)} strokeDasharray="2 8" />
    {on.map((o, k) => { const [x, y] = N[k]; const col = [C.peach, GOLD, POS][k]; return <g key={k} opacity={o}>
      <circle cx={x} cy={y} r={52} fill="rgba(4,9,13,0.75)" stroke={col} strokeWidth={2.4} />
      {k === 1 && <g>{Array.from({ length: 9 }, (_, j) => { const a = Math.PI + (j / 8) * Math.PI; return <line key={j} x1={x + 30 * Math.cos(a)} y1={y + 8 + 30 * Math.sin(a)} x2={x + 38 * Math.cos(a)} y2={y + 8 + 38 * Math.sin(a)} stroke={GOLD} strokeWidth={1.5} />; })}
        <line x1={x} y1={y + 8} x2={x + 26 * Math.cos(-0.9 + 0.3 * Math.sin(t * 3))} y2={y + 8 + 26 * Math.sin(-0.9 + 0.3 * Math.sin(t * 3))} stroke={GOLD} strokeWidth={3} strokeLinecap="round" /></g>}
      {k === 2 && <path d={Array.from({ length: 50 }, (_, j) => { const u = j / 49; const r = 4 + u * 30; const a = u * 9 + t; return `${j ? "L" : "M"}${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(" ")} fill="none" stroke={POS} strokeWidth={1.8} />}
      <Tx x={lp[k][0]} y={lp[k][1]} s={lab[k]} size={30} c={col} /></g>; })}
    {spin > 0 && [0, 1, 2].map((k) => { const [x, y] = comet(t * 2.2 + (k * 2 * Math.PI) / 3); return <g key={k} opacity={spin}><circle cx={x} cy={y} r={7} fill={C.peach} /><circle cx={x} cy={y} r={16} fill={C.peach} opacity={0.18} /></g>; })}
    <line x1={nowX} x2={nowX} y1={200} y2={780} stroke={W(0.4 * gx + 0.15 * fw)} strokeDasharray="4 8" opacity={fw} />
    <Tx x={nowX} y={830} s="now" size={28} c={W(0.7)} o={fw} />
    {fw > 0 && <>{glowPath(`M${cx + R + 10},${cy} L${lerp(cx + R + 10, 1660, fw)},${cy}`, POS, 3)}<path d={`M${lerp(cx + R + 10, 1660, fw) - 18},${cy - 14} L${lerp(cx + R + 10, 1660, fw)},${cy} L${lerp(cx + R + 10, 1660, fw) - 18},${cy + 14}`} fill="none" stroke={POS} strokeWidth={3} strokeLinecap="round" /></>}
    {gx > 0 && Array.from({ length: 9 * 13 }, (_, i) => { const c = i % 13, r = Math.floor(i / 13); const x = 1190 + c * 40, y = 260 + r * 60; const ph = rp(t, b[4] + 0.6 + c * 0.05, 0.4);
      return <circle key={i} cx={x} cy={y} r={2.2} fill="#fff" opacity={ph * (0.18 + 0.12 * Math.sin(t * 2 + i))} />; })}
    <Pill x={1450} y={830} s="doesn't exist yet" size={28} bg={POS} o={rp(t, b[5], 0.4)} />
  </SV><LogoAt slug="claude" t={t} at={b[1] - 0.1} x={N[0][0]} y={N[0][1]} h={56} /></>;
};

// ═════════ stamp · every proposal timestamped and logged before its outcome is known. b = [timestamped, logged, known]
export const Stamped: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const y = 480, x0 = 180, x1 = 1740; const now = lerp(780, 1160, c01(t / 4)); const ax = rp(t, 0, 0.6, EIO);
  const P = [260, 380, 500, 620, 740]; const gap = 420;
  return <SV>
    <line x1={x0} x2={lerp(x0, x1, ax)} y1={y} y2={y} stroke={W(0.45)} strokeWidth={1.6} />
    {Array.from({ length: 79 }, (_, i) => <line key={i} x1={x0 + i * 20} x2={x0 + i * 20} y1={y - (i % 5 ? 5 : 10)} y2={y + (i % 5 ? 5 : 10)} stroke={W(i * 20 + x0 < now ? 0.45 : 0.15)} opacity={ax} />)}
    {P.map((x, k) => { const e = rp(t, 0.1 + k * 0.22, 0.35); const ts = rp(t, b[0] + k * 0.12, 0.3); const lg = rp(t, b[1] + k * 0.1, 0.4, EIO); const ox = x + gap; const arcU = rp(t, b[1] + 0.3 + k * 0.1, 0.6, EIO); const rev = now >= ox;
      return <g key={k} opacity={e}>
        <path d={`M${x},${y - 18} L${x + 14},${y} L${x},${y + 18} L${x - 14},${y} Z`} fill={TEAL} fillOpacity={0.25} stroke={TEAL} strokeWidth={2} />
        {ts > 0 && <g opacity={ts}><line x1={x} x2={x} y1={y - 26} y2={y - 90} stroke={TEAL} strokeWidth={1.4} /><circle cx={x} cy={y - 104} r={14} fill="none" stroke={TEAL} strokeWidth={1.6} />
          <line x1={x} y1={y - 104} x2={x + 9 * Math.cos(A0 + k)} y2={y - 104 + 9 * Math.sin(A0 + k)} stroke={TEAL} strokeWidth={2} /></g>}
        {lg > 0 && <g opacity={lg}><rect x={x - 46} y={y + 60 + k * 0} width={92} height={14} rx={7} fill={TEAL} opacity={0.5} /><line x1={x} x2={x} y1={y + 22} y2={y + 60} stroke={TEAL} strokeOpacity={0.5} strokeDasharray="2 4" /></g>}
        {arcU > 0 && <path d={Array.from({ length: 31 }, (_, j) => { const u = (j / 30) * arcU; return `${j ? "L" : "M"}${(x + u * gap).toFixed(1)},${(y - 150 * Math.sin(u * Math.PI)).toFixed(1)}`; }).join(" ")} fill="none" stroke={W(0.4)} strokeWidth={1.3} strokeDasharray="3 6" />}
        {arcU > 0.98 && <circle cx={ox} cy={y} r={15} fill={rev ? (k % 3 === 1 ? NEG : POS) : "rgba(4,9,13,0.8)"} stroke={rev ? "none" : W(0.6)} strokeWidth={1.6} strokeDasharray={rev ? undefined : "3 4"} />}
      </g>; })}
    <line x1={now} x2={now} y1={240} y2={720} stroke={C.peach} strokeWidth={2.5} />
    <circle cx={now} cy={y} r={8} fill={C.peach} />
    <Tx x={now} y={770} s="now" size={30} c={C.peach} />
    <Pill x={420} y={200} s="logged before" size={30} bg={TEAL} o={rp(t, b[1], 0.4)} />
    <Pill x={1450} y={250} s="outcome" size={28} o={rp(t, b[2] - 0.6, 0.4)} />
  </SV>;
};

// ═════════ cap · real capital, small size, for as long as it takes. b = [small, long]
export const SmallReal: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 640, cy = 470, R = 250; const e = rp(t, 0, 0.8, EIO); const sm = rp(t, b[0] - 0.1, 0.5, EIO); const lg = rp(t, b[1] - 0.2, 1.8, EIO);
  const wedge = 0.045 * sm; const a1 = A0 + Math.PI * 2 * wedge;
  const spiral = Array.from({ length: 220 }, (_, i) => { const u = i / 219; const a = A0 + u * Math.PI * 7; const r = 30 + u * 230; return [1330 + r * Math.cos(a) * 0.95, cy + r * Math.sin(a) * 0.95] as P2; });
  return <SV>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} strokeDasharray={`${2 * Math.PI * R * e} 9999`} transform={`rotate(-90 ${cx} ${cy})`} />
    <TickRing cx={cx} cy={cy} r={R + 12} n={100} len={10} major={10} o={0.3} draw={e} />
    {[0.75, 0.5, 0.25].map((k) => <circle key={k} cx={cx} cy={cy} r={R * k} fill="none" stroke={W(0.12)} strokeDasharray="2 7" />)}
    {sm > 0 && <path d={`M${cx},${cy} L${cx + R * Math.cos(A0)},${cy + R * Math.sin(A0)} A${R} ${R} 0 0 1 ${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)} Z`} fill={POS} fillOpacity={0.35} stroke={POS} strokeWidth={2.5} />}
    <Pill x={cx} y={130} s="real capital" size={32} o={rp(t, 0.2, 0.4)} />
    <Pill x={cx + 230} y={cy - R + 10} s="small size" size={28} bg={POS} o={rp(t, b[0] + 0.1, 0.4)} />
    {lg > 0 && <>{glowPath(pth(cut(spiral, lg)), POS, 2)}{(() => { const p = cut(spiral, lg); const h = p[p.length - 1]; return <circle cx={h[0]} cy={h[1]} r={7} fill={POS} />; })()}</>}
    <Pill x={1330} y={830} s="as long as it takes" size={28} o={rp(t, b[1] + 0.5, 0.4)} />
  </SV>;
};

// ═════════ ten · 10× harder — nothing left to memorize: the coral memory arc of a dial drains to zero. b = [ten, nothing]
export const TenX: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const h = rp(t, b[0] - 0.1, 0.3); const dr = rp(t, b[1], 1.0, EIO); const cx = 1300, cy = 450, R = 200; const known = 0.32 * (1 - dr);
  return <SV>
    <g opacity={h} transform={`translate(560,520) scale(${0.9 + 0.1 * h})`}><Tx x={0} y={0} s="10×" size={200} c={GOLD} w={300} /></g>
    {h > 0 && <circle cx={560} cy={450} r={170 + 160 * c01(t / 0.7)} fill="none" stroke={GOLD} strokeWidth={2} opacity={c01(1 - t / 0.7) * 0.7} />}
    <Tx x={560} y={600} s="harder" size={34} c={W(0.7)} o={rp(t, 0.6)} />
    <g opacity={rp(t, 0.2, 0.5)}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={1.6} />
      {Array.from({ length: 146 }, (_, i) => { const a = A0 + (i / 146) * Math.PI * 2; const kn = i / 146 < known; return <line key={i} x1={cx + (R + 6) * Math.cos(a)} y1={cy + (R + 6) * Math.sin(a)} x2={cx + (R + (i % 10 ? 18 : 32)) * Math.cos(a)} y2={cy + (R + (i % 10 ? 18 : 32)) * Math.sin(a)} stroke={kn ? NEG : dr > 0 ? POS : "#fff"} strokeOpacity={kn ? 1 : 0.3 + 0.3 * dr} strokeWidth={kn ? 2 : 1} />; })}
      {known > 0.002 && glowPath(arcD(cx, cy, R - 18, A0, A0 + Math.PI * 2 * known), NEG, 3)}
      <circle cx={cx} cy={cy} r={R * 0.5} fill="none" stroke={W(0.15)} strokeDasharray="2 7" />
      <Tx x={cx} y={cy + 30} s={`${SRC.knownPct}%`} size={80} c={NEG} w={300} o={1 - rp(t, b[1] + 0.2, 0.3)} /><Tx x={cx} y={cy + 30} s="0%" size={80} c={POS} w={300} o={rp(t, b[1] + 0.5, 0.3)} />
    </g>
    <Pill x={cx} y={790} s="nothing to memorize" size={28} bg={POS} o={rp(t, b[1] + 0.6, 0.4)} />
  </SV>;
};

// ═════════ dies · if it's real, that's where it proves it; if not, that's where it dies. b = [proves, dies]
export const ProveDie: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const x0 = 220, xf = 900, x1 = 1560, y = 480; const d = rp(t, 0, 0.8, EIO); const up = rp(t, b[0] - 0.4, 0.9, EIO); const dn = rp(t, b[1] - 0.6, 0.9, EIO);
  const br = (sg: number, u: number) => Array.from({ length: 41 }, (_, i) => { const v = (i / 40) * u; return [lerp(xf, x1, v), y - sg * 260 * Math.sin(v * Math.PI / 2) ** 1.4] as P2; });
  const U = br(1, up), D = br(-1, dn); const hu = U[U.length - 1], hd = D[D.length - 1];
  return <SV>
    {glowPath(`M${x0},${y} L${lerp(x0, xf, d)},${y}`, "#fff", 3)}
    <g transform={`translate(${xf},${y})`} opacity={d}><circle r={46} fill="rgba(4,9,13,0.8)" stroke={POS} strokeWidth={2} />
      {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return <line key={k} x1={36 * Math.cos(a)} y1={36 * Math.sin(a)} x2={42 * Math.cos(a)} y2={42 * Math.sin(a)} stroke={POS} strokeWidth={k % 3 ? 1.2 : 2.5} />; })}
      <line x1={0} y1={0} x2={28 * Math.cos(A0 + t * 1.6)} y2={28 * Math.sin(A0 + t * 1.6)} stroke={POS} strokeWidth={3} strokeLinecap="round" /><circle r={4} fill={POS} /></g>
    {up > 0 && <>{glowPath(pth(U), POS, 3.5)}<circle cx={hu[0]} cy={hu[1]} r={10} fill={POS} /></>}
    {dn > 0 && <>{glowPath(pth(D), NEG, 3, 0.85)}{dn > 0.98 && <g transform={`translate(${hd[0]},${hd[1]})`} stroke={NEG} strokeWidth={4} strokeLinecap="round"><line x1={-14} y1={-14} x2={14} y2={14} /><line x1={-14} y1={14} x2={14} y2={-14} /></g>}</>}
    <Pill x={x1 + 10} y={y - 330} s="proves it" size={32} bg={POS} o={rp(t, b[0], 0.4)} />
    <Pill x={x1 + 10} y={y + 330} s="dies" size={32} bg={NEG} o={rp(t, b[1], 0.4)} />
  </SV>;
};

// ═════════ bye · see you in the future, the only place Claude hasn't been: the mint clock ticking forward; Claude's dotted path stops short. b = [future, claude]
export const ByeClock: React.FC<{ t: number; b: [number, number] }> = ({ t, b }) => {
  const cx = 1120, cy = 450, R = 250; const pa = rp(t, b[1] - 0.2, 1.2, EIO); const xs = 420, xe = cx - R * 1.32 - 20;
  return <><SV>
    <Vault t={t + 1.2} cx={cx} cy={cy} R={R} clock={0} />
    {Array.from({ length: 3 }, (_, k) => { const u = ((t * 0.5 + k / 3) % 1); return <circle key={k} cx={cx} cy={cy} r={R * (1.36 + 0.5 * u)} fill="none" stroke={POS} strokeWidth={1.5} opacity={0.35 * (1 - u)} />; })}
    {pa > 0 && <line x1={xs} y1={cy} x2={lerp(xs, xe, pa)} y2={cy} stroke={C.peach} strokeWidth={2} strokeDasharray="4 9" />}
    {pa > 0.98 && <line x1={xe} y1={cy - 22} x2={xe} y2={cy + 22} stroke={C.peach} strokeWidth={3} strokeLinecap="round" />}
    <Pill x={cx} y={850} s="the future" size={32} bg={POS} o={rp(t, b[0] - 0.1, 0.4)} />
  </SV><LogoAt slug="claude" t={t} at={b[1] - 0.3} x={320} y={cy} h={90} /></>;
};
