// BOTS v1 · 10_finale — native figures (thin luminous line art; no CSS/SVG filters). Curves, dot fields, clusters and crescents are ILLUSTRATIVE.
// Printed numbers (all SRC or narration): #1 of 37,000,000 · ≈ 2,000 families (SRC.mono.families 2,105, spoken "about two thousand") ·
// ≈ 9 of 10 (SRC.mono.sameTradePct 88.1) · 2025 / 2026 · +$368 / mo · 1 in 50 · −$3,335. Oil / Nasdaq = white pills (no logos in this act).
import React from "react";
import { C, POS, NEG } from "../../../style/tokens";
import { Svg, Lb, Big, Pill, dr, Glow, path, count, TickRing, W, Swarm, Crown, rp, lerp, c01, rng, EIO, EZ, GOLD, LILAC, display } from "../motifs";
import { Promises4 } from "../story";
import { XStrike, Check } from "../../exits1/figs/10";
import { SRC } from "../data";

type P = readonly [number, number];
export const ordered = <T extends { at: number }>(id: string, s: T[]) => { s.forEach((x, i) => { if (i && !(x.at > s[i - 1].at)) throw new Error(`${id}: spec ${i} at ${x.at} not after ${s[i - 1].at}`); }); if (s[0].at !== 0) throw new Error(`${id}: first spec not at 0`); return s; };
const GA = Math.PI * (3 - Math.sqrt(5));
const fmtN = (v: number) => Math.round(v).toLocaleString("en-US");
const usd = (v: number) => `${v < 0 ? "−" : "+"}$${fmtN(Math.abs(v))}`;
/** Same crown outline as motifs Crown (for the ring-top crown after the callback). */
const crownD = (s: number) => `M${-s * 0.55},${-s * 1.25} L${-s * 0.55},${-s * 1.75} L${-s * 0.27},${-s * 1.48} L0,${-s * 1.9} L${s * 0.27},${-s * 1.48} L${s * 0.55},${-s * 1.75} L${s * 0.55},${-s * 1.25} Z`;
const shock = (t: number, t0: number, x: number, y: number, r0: number, col: string, span = 260) => t > t0 && [0, 1, 2].map((k) => { const ph = rp(t, t0 + k * 0.1, 0.9, EZ); return ph > 0 && ph < 1 ? <circle key={`${t0}-${k}`} cx={x} cy={y} r={r0 + ph * span} fill="none" stroke={k ? W(0.5) : col} strokeOpacity={0.6 * (1 - ph)} strokeWidth={3 - k * 0.8} /> : null; });

// ═════════ lives · the skill lives in the population (swarm lights mint, a "skill" tick ring closes round it), not in the champion (crown dims, struck).
//   b = [skill, population, not, champion]
export const Lives10: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const sx = 720, sy = 450, R = 290; const pop = rp(t, b[1] - 0.1, 0.8, EIO); const dim = rp(t, b[3] - 0.1, 0.6);
  return <Svg>
    <Swarm x={sx} y={sy} r={R} n={900} t={t} species={[{ c: POS, share: pop }]} e={rp(t, 0, 0.8, EIO)} />
    <TickRing x={sx} y={sy} r={R + 34} t={t} n={120} major={10} c={POS} e={rp(t, b[0], 1.0, EIO)} o={0.8} />
    <Lb x={sx} y={sy + R + 110} s="skill" size={34} c={POS} o={rp(t, b[0] + 0.2)} />
    <Pill x={sx} y={sy + R + 160} s="population" bg={POS} size={32} o={rp(t, b[1])} />
    <g opacity={1 - 0.65 * dim}><Crown x={1440} y={480} t={t} size={70} e={rp(t, 0.1, 0.8)} /></g>
    <XStrike t={t} at={b[2] + 0.1} x={1440} y={440} s={110} sw={5} />
    <Pill x={1440} y={680} s="champion" bg={GOLD} size={32} o={rp(t, b[3] - 0.2) * (1 - 0.4 * dim)} />
  </Svg>;
};

// ═════════ next / bad / cant · each month's population is judged on the NEXT month (t → t+1, a month nobody had seen); coral bots stay counted;
//   "survivorship bias" can't flatter that (struck).  b = [population, judged, month, nobody, bad, survivorship, flatter]
export const Judged10: React.FC<{ t: number; b: [number, number, number, number, number, number, number] }> = ({ t, b }) => {
  const N = 6, y = 430, r = 92, x0 = 260, dx = 280; const sw = rp(t, b[1] - 0.2, Math.max(1.5, b[4] - b[1] + 0.6), (x) => x) * (N - 1); const bad = rp(t, b[4] - 0.1, 0.6);
  const Q = rng(88); const dots = Array.from({ length: 46 }, (_, i) => ({ q: Q(), i }));
  return <Svg>
    {Array.from({ length: N }, (_, k) => { const x = x0 + k * dx; const e = rp(t, k * 0.09, 0.5); const judged = sw >= k - 0.02 && k > 0; const unseen = !judged && k > 0; const cur = Math.floor(sw) + 1 === k && sw < N - 1;
      return <g key={k} opacity={e}>
        <circle cx={x} cy={y} r={r} fill="none" stroke={judged ? POS : W(0.45)} strokeWidth={judged ? 2.4 : 1.4} strokeDasharray={unseen ? "3 8" : undefined} />
        {judged && <circle cx={x} cy={y} r={r} fill="none" stroke={POS} strokeOpacity={0.14} strokeWidth={12} />}
        <TickRing x={x} y={y} r={r + 10} t={t} n={30} major={30} c={W(0.3)} o={0.7} spin={k % 2 ? 5 : -5} />
        {dots.map((d) => { const rr = (r - 16) * Math.sqrt((d.i + 0.5) / dots.length), a = d.i * GA + k; const isBad = d.q < 0.5;
          const col = isBad && bad > 0 ? NEG : judged || k === 0 ? POS : W(0.85); return <circle key={d.i} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr} r={4} fill={col} opacity={isBad && bad > 0 ? 0.6 + 0.3 * bad : 0.85} />; })}
        <Lb x={x} y={y + r + 66} s={k === 0 ? "t" : `t+${k}`} size={34} c={judged || k === 0 ? "#fff" : W(0.55)} />
        {cur && <circle cx={x} cy={y} r={r + 26 + 4 * Math.sin(t * 6)} fill="none" stroke={C.peach} strokeWidth={2} strokeOpacity={0.7} />}
        {k < N - 1 && (() => { const a = c01(sw - k); const x1 = x + 30, x2 = x + dx - 30, yy = y - r - 28; const d = `M${x1},${yy} Q${(x1 + x2) / 2},${yy - 80} ${x2},${yy}`;
          return <g>{dr(d, rp(t, 0.2 + k * 0.08, 0.5), W(0.22), 1.4, { strokeDasharray: "2 7" })}{a > 0 && <Glow d={d} c={C.peach} sw={2.2} e={a} />}
            {a > 0.98 && <path d={`M${x2 - 14},${yy - 14} L${x2},${yy} L${x2 - 18},${yy + 4}`} fill="none" stroke={C.peach} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />}</g>; })()}
      </g>; })}
    <Pill x={x0 + dx} y={170} s="unseen month" size={30} o={rp(t, b[3] - 0.1) * (1 - rp(t, b[4] + 0.4))} />
    <Pill x={x0 + 2.5 * dx} y={170} s="bad bots counted" bg={NEG} size={30} o={rp(t, b[4])} />
    <g opacity={rp(t, b[5] - 0.1)}><Pill x={960} y={790} s="survivorship bias" bg={GOLD} size={34} /></g>
    <XStrike t={t} at={b[6] - 0.1} x={960} y={790} s={56} sw={6} />
  </Svg>;
};

// ═════════ champ · the champion was judged on the data that picked it: steep 2025 curve, a bracket on the window, the gold dot inside it and a loop back.
//   b = [champion, judged, data, picked]
export const Picked10: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const x0 = 380, x1 = 1300, yb = 700; const q = rng(25); let w = 0;
  const pts = Array.from({ length: 90 }, (_, i) => { const u = i / 89; w = w * 0.8 + (q() - 0.5) * 16; return [lerp(x0, x1, u), yb - 420 * u ** 2.2 - w * (1 - u * 0.5)] as P; });
  const d = rp(t, 0.05, 1.2, EIO); const br = rp(t, b[2] - 0.2, 0.6, EIO); const lp = rp(t, b[3] - 0.15, 0.7, EIO); const end = pts[89];
  const loop = `M${end[0] + 40},${end[1] + 10} C${x1 + 260},${end[1] + 60} ${x1 + 220},${yb + 160} ${(x0 + x1) / 2},${yb + 120}`;
  return <Svg>
    <line x1={x0 - 30} x2={x1 + 80} y1={yb + 40} y2={yb + 40} stroke={W(0.3)} strokeDasharray="2 8" />
    <Glow d={path(pts)} c={GOLD} sw={2.6} e={d} />
    <g opacity={br}>
      <path d={`M${x0 - 20},${yb + 70} L${x0 - 40},${yb + 70} L${x0 - 40},${end[1] - 70} L${x0 - 20},${end[1] - 70}`} fill="none" stroke="#fff" strokeWidth={2.4} />
      <path d={`M${x1 + 20},${yb + 70} L${x1 + 40},${yb + 70} L${x1 + 40},${end[1] - 70} L${x1 + 20},${end[1] - 70}`} fill="none" stroke="#fff" strokeWidth={2.4} />
      <rect x={x0 - 40} y={end[1] - 70} width={x1 - x0 + 80} height={yb + 140 - end[1]} fill={W(0.03)} />
      <Lb x={(x0 + x1) / 2} y={yb + 100} s="2025" size={36} c="#fff" />
    </g>
    <Crown x={end[0]} y={end[1]} t={t} size={40} e={rp(t, b[0] - 0.2 + 0.6, 0.7)} />
    {lp > 0 && <Glow d={loop} c={C.peach} sw={2.2} e={lp} />}
    <Pill x={960} y={150} s="picked = judged" bg={C.peach} size={32} o={rp(t, b[3] + 0.2)} />
    <Lb x={960} y={215} s="same data" size={30} c={W(0.75)} o={rp(t, b[1])} />
  </Svg>;
};

// ═════════ paper · the best résumé had the worst year: a thin card (crown, ruled lines, rising sparkline) flips; the back shows the falling 2026 line.
//   b = [best, résumé, worst, year]
export const Resume10: React.FC<{ t: number; b: [number, number, number, number] }> = ({ t, b }) => {
  const cx = 900, cy = 450, Wd = 380, H = 500; const fl = rp(t, b[2] - 0.15, 0.6, EIO); const sx = Math.cos(Math.PI * fl); const back = fl > 0.5;
  const up = Array.from({ length: 30 }, (_, i) => [-130 + i * 9, 120 - (i / 29) ** 1.8 * 150 + Math.sin(i * 1.7) * 6] as P);
  const q = rng(9); let v = 0; const down = Array.from({ length: 30 }, (_, i) => { v += (q() - 0.62) * 34; return [-140 + i * 9.6, -40 - v] as P; });
  return <Svg>
    {[0, 1, 2].map((k) => <circle key={k} cx={cx} cy={cy} r={330 + k * 46} fill="none" stroke={back ? NEG : GOLD} strokeOpacity={0.14 - k * 0.03} strokeDasharray={k === 1 ? "2 9" : undefined} transform={`rotate(${t * (k % 2 ? 6 : -6)} ${cx} ${cy})`} />)}
    <g transform={`translate(${cx},${cy}) scale(${Math.max(0.02, Math.abs(sx))},1)`} opacity={rp(t, 0, 0.4)}>
      <rect x={-Wd / 2} y={-H / 2} width={Wd} height={H} rx={18} fill="rgba(4,9,13,0.55)" stroke={back ? NEG : W(0.7)} strokeWidth={2.4} />
      {!back ? <g>
        <g transform="translate(0,-130)"><path d={crownD(40)} transform="scale(0.9)" fill="none" stroke={GOLD} strokeWidth={2.4} strokeLinejoin="round" /><circle cx={0} cy={0} r={9} fill={GOLD} /></g>
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-130} y={-100 + k * 30} width={[260, 200, 230, 150][k]} height={9} rx={4.5} fill={W(0.4)} opacity={rp(t, 0.2 + k * 0.12, 0.3)} />)}
        {dr(path(up.map(([x, y]) => [x, y + 70] as P)), rp(t, b[0] - 0.2, 0.8, EIO), GOLD, 2.6)}
      </g> : <g>
        <Lb x={0} y={-150} s="2026" size={40} c="#fff" />
        <line x1={-140} x2={140} y1={-20} y2={-20} stroke={W(0.3)} strokeDasharray="2 7" />
        {dr(path(down), rp(t, b[2] + 0.3, 0.9, EIO), NEG, 2.8)}
      </g>}
    </g>
    <Pill x={1460} y={330} s="best résumé" bg={GOLD} size={32} o={rp(t, b[1] - 0.2) * (1 - fl)} />
    <Pill x={1460} y={560} s="worst year" bg={NEG} size={32} o={rp(t, b[3] - 0.2)} />
  </Svg>;
};

// ═════════ deck / mine · pitch decks: three thin slides with a hockey-stick projection (dashed gold) that bends into what happened (coral); one is "mine".
//   b = [pitch, decks, mine]
export const Decks10: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const xs = [520, 960, 1400], y = 440, w = 360, h = 220; const bend = rp(t, b[1] - 0.1, 0.9, EIO); const me = rp(t, b[2] - 0.2, 0.5, EZ);
  return <Svg>
    {xs.map((x, k) => { const e = rp(t, 0.05 + k * 0.18, 0.5); const rot = (k - 1) * 4 * (1 - me * (k === 1 ? 1 : 0)); const lift = k === 1 ? -30 * me : 0;
      const hs = Array.from({ length: 24 }, (_, i) => { const u = i / 23; return [x - w / 2 + 40 + u * (w - 80), y + h / 2 - 40 - (u > 0.55 ? ((u - 0.55) / 0.45) ** 2 * 120 : u * 10)] as P; });
      const dn = hs.map(([px, py], i) => { const u = i / 23; return [px, u > 0.55 ? lerp(py, y + h / 2 - 40 - 0.55 * 10 + ((u - 0.55) / 0.45) * 50, bend) : py] as P; });
      return <g key={k} opacity={e} transform={`rotate(${rot} ${x} ${y}) translate(0,${lift})`}>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={12} fill="rgba(4,9,13,0.5)" stroke={k === 1 && me > 0 ? C.peach : W(0.6)} strokeWidth={k === 1 && me > 0 ? 3 : 2} />
        {[0, 1].map((j) => <rect key={j} x={x - w / 2 + 30} y={y - h / 2 + 26 + j * 22} width={j ? 90 : 150} height={8} rx={4} fill={W(0.35)} />)}
        {dr(path(hs), rp(t, 0.2 + k * 0.18, 0.7, EIO), GOLD, 2, { strokeDasharray: "6 6", strokeOpacity: 0.8 })}
        {bend > 0 && <path d={path(dn)} fill="none" stroke={NEG} strokeWidth={2.8} strokeLinecap="round" opacity={bend} />}
      </g>; })}
    <Pill x={960} y={720} s="pitch decks" size={32} o={rp(t, b[0] - 0.1)} />
    <g opacity={me}><circle cx={960} cy={y - h / 2 - 70} r={10} fill={C.peach} /><line x1={960} x2={960} y1={y - h / 2 - 60} y2={y - h / 2 - 38} stroke={C.peach} strokeWidth={2} />
      <Pill x={960} y={y - h / 2 - 115} s="mine" bg={C.peach} size={32} /></g>
  </Svg>;
};

// ═════════ crown / isnt / crowd · CALLBACK (one spec): "#1 of 37,000,000" on the gold dot → the crown lifts off ("isn't a bot") →
//   on {crowd} (boom) a gold ring expands from the dot to ring the WHOLE swarm, which lights mint; the crown rides the ring's top.
//   b = [number, thirty-seven, isnt, crowd]; T0 = act time of the spec (keeps the swarm's rotation continuous into Mono10).
export const SW = { x: 960, y: 500, r: 285, n: 900, spin: 1.2, seed: 11, champ: 233 };
const swarmXY = (i: number, T: number) => { const rr = SW.r * Math.sqrt((i + 0.5) / SW.n), a = i * GA + (T * SW.spin * Math.PI) / 180; const p = 1 + 0.012 * Math.sin(T * 1.6); return [SW.x + Math.cos(a) * rr * p, SW.y + Math.sin(a) * rr * p] as P; };
export const Callback10: React.FC<{ t: number; T0: number; b: [number, number, number, number] }> = ({ t, T0, b }) => {
  const T = t + T0; const [cx, cy] = swarmXY(SW.champ, T); const boom = rp(t, b[3], 1.0, EZ); const lit = rp(t, b[3], 0.7, EIO); const gone = rp(t, b[2] + 0.4, 0.6);
  const RR = SW.r + 60; const rx = lerp(cx, SW.x, boom), ry = lerp(cy, SW.y, boom), rr = lerp(44, RR, boom);
  return <Svg>
    <Swarm x={SW.x} y={SW.y} r={SW.r} n={SW.n} t={T} seed={SW.seed} spin={SW.spin} species={lit > 0 ? [{ c: POS, share: lit }] : undefined} />
    <circle cx={cx} cy={cy} r={7} fill={GOLD} opacity={1 - gone * 0.85} />
    {boom <= 0 && <Crown x={cx} y={cy} t={t} size={44} e={rp(t, 0, 0.6)} lift={b[2]} />}
    {boom > 0 && <g>
      <TickRing x={rx} y={ry} r={rr} t={t} n={120} major={10} c={GOLD} o={0.9} spin={3} />
      <circle cx={rx} cy={ry} r={rr} fill="none" stroke={GOLD} strokeOpacity={0.15} strokeWidth={12} />
      <g transform={`translate(${rx},${lerp(cy - 44 * 1.6, ry - RR + 10, boom)})`}><Glow d={crownD(lerp(44, 52, boom))} c={GOLD} sw={2.2} /></g>
    </g>}
    {shock(t, b[3], SW.x, SW.y, RR, GOLD, 320)}
    <g opacity={rp(t, b[0] - 0.1)}><Big x={1580} y={430} s="#1" size={130} c={GOLD} /></g>
    <Lb x={1580} y={500} s={`of ${fmtN(SRC.botsTotal)}`} size={40} c="#fff" o={rp(t, b[1] - 0.15)} />
    <Pill x={1580} y={600} s="not a bot" bg={NEG} size={30} o={rp(t, b[2] + 0.2) * (1 - boom)} />
    <Pill x={1580} y={600} s="the crowd" bg={POS} size={34} o={rp(t, b[3] + 0.15)} />
  </Svg>;
};

// ═════════ warn / fam / nine / moved / as1 (one spec) · the same swarm (continuous rotation): one warning (coral triangle) → it collapses into
//   family clusters (≈ 2,000 families, counter landing on "families") → ≈ 9 of 10 dots turn one colour ("same trade") → the whole block moves
//   Oil → Nasdaq as one rigid body, enclosed by one envelope ring.  b = [warning, fam, two, families, nine, ten, same, oil, nasdaq, one]
const K = 34; const CLU = (() => { const R = rng(SW.seed); const f = Array.from({ length: SW.n }, () => R()); const g = Array.from({ length: SW.n }, () => R()); const q = rng(707);
  const ck = Array.from({ length: SW.n }, () => Math.floor(q() * K)); const cnt = new Array(K).fill(0); const j = ck.map((k) => cnt[k]++);
  const cen = Array.from({ length: K }, (_, k) => { const rr = SW.r * 0.86 * Math.sqrt((k + 0.5) / K), a = k * GA; return [Math.cos(a) * rr, Math.sin(a) * rr] as P; });
  return { f, g, ck, j, cen }; })();
export const Mono10: React.FC<{ t: number; T0: number; b: [number, number, number, number, number, number, number, number, number, number] }> = ({ t, T0, b }) => {
  const T = t + T0; const rot = T * SW.spin; const pulse = 1 + 0.012 * Math.sin(T * 1.6);
  const cl = rp(t, b[1] + 0.2, 1.6, EIO); const nine = rp(t, b[4] - 0.1, 0.9, EIO); const sh = rp(t, b[7] - 0.1, 0.5, EIO); const mv = rp(t, b[8] - 0.1, 1.1, EIO); const env = rp(t, b[9] - 0.1, 0.6, EIO);
  const bx = lerp(lerp(SW.x, 560, sh), 1360, mv), by = lerp(SW.y, 520, sh), sc = lerp(1, 0.62, sh); const warn = rp(t, b[0] - 0.1, 0.4) * (1 - rp(t, b[1] + 0.6, 0.5));
  const famV = t < b[2] - 0.05 ? null : count(t, b[2] - 0.05, Math.max(0.4, b[3] - b[2] + 0.05), 2000, 0);
  const labelsO = 1 - sh;
  const dots = Array.from({ length: SW.n }, (_, i) => { const q = SW.r * Math.sqrt((i + 0.5) / SW.n), a = i * GA; const hx = Math.cos(a) * q, hy = Math.sin(a) * q; const k = CLU.ck[i]; const jr = 5.2 * Math.sqrt(CLU.j[i] + 0.5), ja = CLU.j[i] * GA;
    const tx = CLU.cen[k][0] + Math.cos(ja) * jr, ty = CLU.cen[k][1] + Math.sin(ja) * jr; const x = lerp(hx, tx, cl), y = lerp(hy, ty, cl); const qq = q / SW.r;
    const same = CLU.g[i] < 0.881; const col = nine > 0.5 ? (same ? LILAC : "#fff") : POS; const op = nine > 0.5 && !same ? 0.45 : 0.75 + 0.25 * (1 - qq); const rad = (2.3 + 1.8 * (1 - qq)) * 1.1 * lerp(1, 0.85, cl);
    return <circle key={i} cx={x} cy={y} r={rad} fill={col} opacity={op} />; });
  return <Svg>
    {[0, 1, 2].map((k) => <circle key={k} cx={lerp(SW.x, 560, sh) + (bx - lerp(SW.x, 560, sh)) * (1 - k * 0.22)} cy={by} r={(SW.r + 30) * sc} fill="none" stroke={W(0.5)} strokeOpacity={mv > 0 && mv < 1 ? 0.12 * (3 - k) : 0} strokeDasharray="2 8" />)}
    <g transform={`translate(${bx},${by}) scale(${sc}) rotate(${rot}) scale(${pulse})`}>{dots}</g>
    <circle cx={bx} cy={by} r={(SW.r + 40) * sc} fill="none" stroke={LILAC} strokeWidth={2.6} pathLength={1} strokeDasharray={`${env} 1`} transform={`rotate(-90 ${bx} ${by})`} opacity={env} />
    <TickRing x={SW.x} y={SW.y} r={SW.r + 50} t={t} n={90} major={9} c={NEG} o={warn * 0.8} spin={6} />
    <g opacity={warn} transform="translate(1560,330)"><path d="M0,-70 L62,40 L-62,40 Z" fill="none" stroke={NEG} strokeWidth={3} strokeLinejoin="round" /><text y={26} textAnchor="middle" fill={NEG} fontFamily={display} fontSize={70} fontWeight={300}>!</text></g>
    <g opacity={labelsO * (1 - nine)}>{famV !== null && <><Big x={1560} y={500} s={`${famV >= 2000 ? "≈ " : ""}${fmtN(famV)}`} size={110} c="#fff" /><Lb x={1560} y={560} s="families" size={34} c={W(0.8)} /></>}</g>
    <g opacity={labelsO * rp(t, b[4] - 0.1, 0.4)}><Big x={1560} y={500} s="≈ 9 of 10" size={100} c={LILAC} />
      <Pill x={1560} y={590} s="same trade" bg={LILAC} size={32} o={rp(t, b[6] - 0.1)} /></g>
    <Pill x={560} y={190} s="Oil" size={36} o={rp(t, b[7] - 0.15)} />
    <Pill x={1360} y={190} s="Nasdaq" size={36} o={rp(t, b[8] - 0.2)} />
    {sh > 0 && (() => { const d = "M680,190 L1230,190"; return <g opacity={sh}>{dr(d, mv, W(0.7), 2.4)}{mv > 0.98 && <path d="M1212,176 L1232,190 L1212,204" fill="none" stroke={W(0.7)} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />}</g>; })()}
    <Pill x={1360} y={850} s="as one" bg={LILAC} size={32} o={env} />
  </Svg>;
};

// ═════════ banana / gros / fungus · ONE thin crescent → a lattice of identical crescents (one variety, "Gros Michel") → one coral wave wipes all of it.
//   b = [every, one, gros, fungus, wiped]
const crescent = "M-46,-14 Q0,46 46,-14 Q0,20 -46,-14 Z";
export const Banana10: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const cols = 11, rows = 5, dx = 140, dy = 112; const big = rp(t, b[0] - 0.2, 0.8, EIO); const sync = rp(t, b[1] - 0.1, 0.4); const front = lerp(80, 1900, rp(t, b[3] - 0.1, Math.max(0.9, b[4] - b[3] + 0.5), (x) => x));
  const cells: P[] = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push([960 + (c - 5) * dx + (r % 2 ? dx / 2 : 0), 430 + (r - 2) * dy]);
  const fung = t > b[3] - 0.1;
  return <Svg>
    {cells.map(([x, y], i) => { const center = x === 960 && y === 430; const dist = Math.hypot(x - 960, y - 430); const e = center ? 1 : rp(t, b[0] + dist / 1400, 0.4);
      const hit = fung ? c01((front - x) / 60) : 0; const fade = fung ? c01((front - x - 120) / 260) : 0; if (e <= 0) return null;
      const s = center ? lerp(3.2, 1, big) : 1; const col = hit > 0.5 ? NEG : C.peach; const glow = 1 + 0.6 * sync * Math.max(0, Math.sin(t * 5)) * (1 - hit);
      return <g key={i} transform={`translate(${x},${y}) scale(${s}) rotate(-18)`} opacity={e * (1 - fade)}>
        <path d={crescent} fill="none" stroke={col} strokeOpacity={0.12 * glow} strokeWidth={9 / s} strokeLinejoin="round" />
        <path d={crescent} fill="none" stroke={col} strokeWidth={2.2 / s} strokeLinejoin="round" pathLength={1} strokeDasharray={`${center ? rp(t, 0, 0.9, EIO) : 1} 1`} />
        <line x1={46} y1={-14} x2={54} y2={-24} stroke={col} strokeWidth={2.2 / s} strokeLinecap="round" /></g>; })}
    {fung && front < 1880 && (() => { const pts = Array.from({ length: 50 }, (_, k) => { const y = 140 + k * 13.5; return [front + 22 * Math.sin(y / 38 + t * 9), y] as P; }); return <Glow d={path(pts)} c={NEG} sw={2.6} />; })()}
    {fung && cells.map(([x, y], i) => <circle key={`d${i}`} cx={x} cy={y} r={2} fill={W(0.3)} opacity={c01((front - x - 200) / 300)} />)}
    <Pill x={960} y={790} s="1 variety" bg={C.peach} size={32} o={rp(t, b[1]) * (1 - rp(t, b[2] - 0.2))} />
    <Pill x={960} y={790} s="Gros Michel" size={36} o={rp(t, b[2] - 0.1)} />
    <Pill x={960} y={140} s="fungus" bg={NEG} size={32} o={rp(t, b[3] - 0.2)} />
  </Svg>;
};

// ═════════ wrong / tog · how many fail: diverse crops = a narrow bell of a few failures ("a little"); a monoculture = all its mass on "all" (together).
//   b = [monoculture, fail, little, fails, together]
export const Together10: React.FC<{ t: number; b: [number, number, number, number, number] }> = ({ t, b }) => {
  const x0 = 380, x1 = 1540, yb = 640; const bell = rp(t, b[1] - 0.2, 0.8, EIO); const down = rp(t, b[3] - 0.1, 0.5, EIO); const spike = rp(t, b[4] - 0.25, 0.45, EZ);
  const bp = Array.from({ length: 80 }, (_, i) => { const u = i / 79; const x = lerp(x0, x1, u); return [x, yb - 300 * Math.exp(-(((u - 0.1) / 0.045) ** 2))] as P; });
  return <Svg>
    <line x1={x0 - 30} x2={x1 + 40} y1={yb} y2={yb} stroke={W(0.55)} strokeWidth={1.5} />
    {Array.from({ length: 21 }, (_, k) => <line key={k} x1={lerp(x0, x1, k / 20)} x2={lerp(x0, x1, k / 20)} y1={yb} y2={yb + (k % 5 ? 8 : 16)} stroke={W(0.45)} strokeWidth={1.2} />)}
    <Lb x={x0} y={yb + 56} s="0" size={30} c="#fff" /><Lb x={x1} y={yb + 56} s="all" size={30} c="#fff" /><Lb x={960} y={yb + 56} s="failing" size={30} c={W(0.7)} />
    <g opacity={1 - 0.75 * down}>{dr(path(bp), bell, "#fff", 2.6)}<Lb x={lerp(x0, x1, 0.1)} y={yb - 330} s="a little" size={30} c="#fff" o={rp(t, b[2] - 0.1)} /></g>
    {spike > 0 && <g><Glow d={`M${x1},${yb} L${x1},${yb - 380 * spike}`} c={NEG} sw={4} /><circle cx={x1} cy={yb - 380 * spike} r={9} fill={NEG} /></g>}
    {shock(t, b[4] - 0.1, x1, yb - 380, 20, NEG, 160)}
    <Lb x={x1 - 40} y={yb - 420} s="together" a="end" size={34} c={NEG} o={rp(t, b[4])} />
    <Pill x={960} y={170} s="monoculture" bg={LILAC} size={34} o={rp(t, b[0] - 0.1)} />
  </Svg>;
};

// ═════════ rule / stamp / stamp2 (one spec) · two seals slam: "champion = backtest" (gold, crown) on {stamp}, "population = evidence" (mint, swarm) on {stamp2}.
//   b = [stamp, backtest, stamp2]
export const Seal10: React.FC<{ t: number; b: [number, number, number] }> = ({ t, b }) => {
  const shk = (t0: number, a: number) => t > t0 && t < t0 + 0.35 ? Math.sin((t - t0) * 60) * a * (1 - (t - t0) / 0.35) : 0;
  const seal = (x: number, t0: number, col: string, top: React.ReactNode, l1: string, l2: string, l2at: number, pre: number) => {
    const hit = c01((t - t0) / 0.16); const sc = t < t0 ? 1.3 + 0.02 * Math.sin(t * 4) : lerp(1.3, 1, hit * hit); const op = t < t0 ? 0.3 * rp(t, pre, 0.5) : 1; const y = 450; const sx = x + shk(t0, 7);
    return <g>{shock(t, t0, x, y, 250, col, 240)}
      <g transform={`translate(${sx},${y}) scale(${sc}) translate(${-x},${-y})`} opacity={op}>
        <TickRing x={x} y={y} r={262} t={t} n={96} major={8} c={col} spin={1.5} />
        <circle cx={x} cy={y} r={240} fill="rgba(4,9,13,0.5)" stroke={col} strokeWidth={3} />
        <circle cx={x} cy={y} r={222} fill="none" stroke={col} strokeWidth={1.2} strokeDasharray="2 6" />
        {top}
        <Lb x={x} y={y + 40} s={l1} size={56} c="#fff" w={400} />
        <Lb x={x} y={y + 110} s={l2} size={48} c={col} w={400} o={t < t0 ? 0 : rp(t, l2at - 0.15, 0.35)} />
      </g></g>; };
  return <Svg>
    {seal(620, b[0], GOLD, <Crown x={620} y={350} t={t} size={34} />, "champion", "= backtest", b[1], 0)}
    {seal(1300, b[2], POS, <Swarm x={1300} y={340} r={70} n={160} t={t} species={[{ c: POS, share: 1 }]} />, "population", "= evidence", b[2], b[0] + 0.4)}
  </Svg>;
};

// ═════════ prom · the four promises kept (Promises4 with checks) + the facts under each, landing on the spoken words.
//   win = act-local starts of p1..p4 (relative to spec); chk = check times; b = [lost, three(368), sixty-eight, fifty, minus, thirty-five, won]
export const Prom10: React.FC<{ t: number; win: [number, number, number, number]; chk: [number, number, number, number]; b: [number, number, number, number, number, number, number] }> = ({ t, win, chk, b }) => {
  const xs = [330, 750, 1170, 1590], y = 770; const cur = win.filter((w) => t >= w).length - 1;
  const v368 = count(t, b[1], Math.max(0.3, b[2] - b[1]), SRC.run2.timing); const v3335 = count(t, b[4], Math.max(0.3, b[5] - b[4]), SRC.champ.total);
  return <><Promises4 t={t} on={[0.15, 0.35, 0.55, 0.75]} check={chk} focus={cur >= 0 && cur < 3 ? cur : cur === 3 && t < chk[3] + 0.4 ? 3 : undefined} />
    <Svg>
      <g opacity={rp(t, b[0] - 0.15, 0.3)}><Lb x={xs[0]} y={y} s="lost = fees" size={40} c={NEG} w={300} /></g>
      <g opacity={rp(t, b[1] - 0.15, 0.3)}><Lb x={xs[1]} y={y} s={`+$${fmtN(v368)} / mo`} size={44} c={POS} w={300} />
        <Lb x={xs[1]} y={y + 52} s="1 in 50 luck" size={30} c={W(0.8)} o={rp(t, b[3] - 0.15, 0.4)} /></g>
      <g opacity={rp(t, b[4] - 0.15, 0.3)}><Lb x={xs[2]} y={y} s={usd(v3335)} size={44} c={NEG} w={300} />
        <Pill x={xs[2]} y={y + 60} s="population won" bg={POS} size={26} o={rp(t, b[6] - 0.2, 0.4)} /></g>
    </Svg></>;
};
export { Check };
