import React, { useMemo } from "react";
import { Audio, Easing, Img, staticFile, useCurrentFrame } from "remotion";
import { Bg, Ev, H, IO, OUT, Sfx, Sil, Svg, W, Words, k, rnd, sil } from "./kit";
import S2 from "./sil2.json";
import BTC from "./btc.json";
Object.assign(sil, S2);

// ROUND 2 (user marks 2026-12-23): flat 2D only, Luis is the lead, real photos and logos, clear charts, real geometry.
export const G = "#1b1b1b", UP = "#46ff9a", UPW = "#0fae5c", DN = "#ff3b30", STUDIO = "radial-gradient(70% 80% at 50% 40%,#fff,#cfcfcf)";
const LIN = Easing.linear, IN = Easing.in(Easing.cubic);
const D = BTC.d as [string, number][], TOP = D.reduce((a, d, i) => (d[1] > D[a][1] ? i : a), 0), LAST = D.length - 1, usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

/** Luis: silhouette and black-and-white photo share the same box, so one can turn into the other. (x, y) = bottom centre. */
export const Luis: React.FC<{ n: string; x: number; y: number; h: number; photo?: number; flip?: boolean; fill?: string; opacity?: number; dir?: "x" | "y" }> = ({ n, x, y, h, photo = 1, flip, fill = "#000", opacity = 1, dir = "x" }) => {
  const s = sil[`l_${n}`], w = (h * s.w) / s.h, c = 100 - photo * 100;
  return <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h, opacity, transform: flip ? "scaleX(-1)" : undefined }}>
    {photo < 1 && <svg viewBox={`0 0 ${s.w} ${s.h}`} width={w} height={h} style={{ position: "absolute" }}>{s.d.map((d, i) => <path key={i} d={d} fill={fill} />)}</svg>}
    {photo > 0 && <Img src={staticFile(`luis/${n}.png`)} style={{ position: "absolute", width: w, height: h, clipPath: photo < 1 ? (dir === "x" ? `inset(0 ${c}% 0 0)` : `inset(${c}% 0 0 0)`) : undefined }} />}
  </div>;
};
const Txt: React.FC<{ x: number; y: number; s: number; c?: string; a?: "start" | "middle" | "end"; w?: number; o?: number; children: React.ReactNode }> = ({ x, y, s, c = "#fff", a = "start", w = 500, o = 1, children }) => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontWeight={w} opacity={o} fontFamily="Geist" letterSpacing="-0.03em" style={{ fontVariantNumeric: "tabular-nums" }}>{children}</text>;

// 1. SILHOUETTE -> PHOTO: a line sweeps across and the flat shape becomes Luis.
export const Revela: React.FC = () => {
  const f = useCurrentFrame(), P = [["dedo", 1330, 960, 0], ["brazos", 620, 1000, 1], ["habla", 1290, 1040, 0], ["director", 720, 900, 1]] as const, T = 56, i = Math.min(3, Math.floor(f / T)), t = f - i * T, [n, x, h, dark] = P[i];
  const e = k(t, 0, 16, 0, 1), r = k(t, 17, 40, 0, 1, IO), s = sil[`l_${n}`], w = (h * s.w) / s.h, words = ["One idea.", "No noise.", "Real data.", "Your move."][i];
  return <Bg c={dark ? G : "#fff"}>
    <Luis n={n} x={x + (1 - e) * (x > 960 ? 700 : -700) + (t - 28) * 0.5} y={H + 4} h={h} photo={r} fill={dark ? "#fff" : "#000"} />
    {r > 0 && r < 1 && <div style={{ position: "absolute", top: 0, bottom: 0, left: x - w / 2 + r * w + (t - 28) * 0.5, width: 5, background: dark ? UP : "#000" }} />}
    <Words t={words} at={i * T + 14} out={i * T + 48} x={x > 960 ? 130 : 1130} y={410} size={150} color={dark ? "#fff" : "#000"} />
    <Sfx ev={P.flatMap((_, j) => [[j * T, "sub", 0.8], [j * T + 2, "flick"], [j * T + 14, "tock"], [j * T + 17, "zoom", 0.8], [j * T + 40, "snap"]] as Ev[])} />
  </Bg>;
};

// 2. THE PEAK: the real price curve is the mountain; Luis stands on the all-time high.
export const Cima: React.FC = () => {
  const f = useCurrentFrame(), X = (i: number) => 60 + (i / LAST) * 1800, Y = (v: number) => 1080 - (v / 124659) * 690;
  const q = f < 100 ? k(f, 4, 66, 0, TOP, IO) : k(f, 100, 150, TOP, LAST, IO), n = Math.floor(q), v = D[n][1] + (D[Math.min(LAST, n + 1)][1] - D[n][1]) * (q - n), z = 1 + 0.25 * (k(f, 40, 72, 0, 1, IO) - k(f, 98, 134, 0, 1, IO)), px = X(TOP), py = Y(D[TOP][1]);
  const pts = D.slice(0, n + 1).map((d, i) => `${X(i).toFixed(1)} ${Y(d[1]).toFixed(1)}`), up = k(f, 66, 82, 0, 1), fall = q > TOP;
  return <Bg c="#fff"><div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: `${px}px ${py - 60}px` }}><Svg>
    <path d={`M60 1080L${pts.join("L")}L${X(q)} ${Y(v)}L${X(q)} 1080Z`} fill="#000" />
    {fall && <path d={`M${D.slice(TOP, n + 1).map((d, i) => `${X(i + TOP)} ${Y(d[1])}`).join("L")}L${X(q)} ${Y(v)}`} fill="none" stroke={DN} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />}
    <circle cx={X(q)} cy={Y(v)} r={fall ? 15 : 11} fill={fall ? DN : "#000"} />
    {up > 0 && <Sil n="l_frente" x={px - 6} y={py + 12} ay={1} width={86 * up} />}
  </Svg></div>
    <Words t={usd(D[TOP][1])} at={72} out={100} x={110} y={90} size={150} color="#000" /><Words t="Bitcoin's record close, October 6, 2025" at={78} out={102} x={118} y={260} size={40} weight={500} color="#555" />
    <Words t="−61%" at={146} x={100} y={60} size={230} color={DN} /><Words t={`${usd(D[LAST][1])} on December 22, 2026`} at={154} x={118} y={315} size={40} weight={500} color="#555" />
    <Sfx ev={[[2, "run_fast", 0.8], [30, "run_fast", 0.8], [40, "zoom"], [66, "sub"], [68, "snap"], [72, "tick"], [78, "tick_hi", 0.7], [98, "zoom"], [104, "tock"], [116, "tock"], [128, "tock"], [146, "sub"], [147, "lid"], [154, "tick"]]} />
  </Bg>;
};

// 3. LUIS EXPLAINS: photo on the left, his hand opens the chart.
const MES = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
export const Explica: React.FC = () => {
  const f = useCurrentFrame(), e = k(f, 0, 22, 0, 1), L = k(f, 24, 48, 0, 1, IO), dim = k(f, 128, 144, 0, 1);
  return <Bg c={G}>
    <Luis n="senala" x={440 - (1 - e) * 700} y={H + 4} h={790} photo={k(f, 8, 26, 0, 1, IO)} fill="#fff" />
    <Svg><line x1={940} x2={940 + 900 * L} y1={560} y2={560} stroke="#777" strokeWidth={3} />
      {(BTC.m as [string, number][]).map(([, v], i) => { const p = k(f, 44 + i * 5, 58 + i * 5, 0, 1), h = Math.abs(v) * 11 * p, x = 962 + i * 75, hot = i === 11 || i === 8, o = hot ? 1 : 1 - dim * 0.72; return p > 0 ? <g key={i} opacity={o}><rect x={x} y={v > 0 ? 556 - h : 564} width={52} height={h} rx={5} fill={v > 0 ? UP : DN} /><Txt x={x + 26} y={v > 0 ? 598 : 540} s={25} a="middle" c="#c9c9c9" o={p}>{MES[i]}</Txt><Txt x={x + 26} y={v > 0 ? 540 - h : 596 + h} s={hot ? 32 : 25} a="middle" w={600} o={p}>{`${v > 0 ? "+" : "−"}${Math.abs(Math.round(v))}%`}</Txt></g> : null; })}
    </Svg>
    <Words t="Bitcoin, month by month" at={30} x={940} y={100} size={64} /><Words t={"Best and worst\nthree months apart."} at={134} x={110} y={90} size={64} />
    <Sfx ev={[[0, "sub", 0.8], [2, "flick"], [24, "zoom", 0.8], [30, "tick"], ...Array.from({ length: 12 }, (_, i) => [44 + i * 5, i % 3 ? "tick" : "tock", 0.8] as Ev), [128, "lid"], [134, "sub"], [136, "snap"]]} />
  </Bg>;
};

// 4. THE MIND: Luis in profile fills the frame; a times table drawn on a circle grows inside his head.
export const Mente: React.FC = () => {
  const f = useCurrentFrame(), m = k(f, 24, 190, 2, 5, IO), z = k(f, 0, 215, 1.12, 1, LIN), N = 200, R = 262, cx = 770, cy = 430, p = k(f, 14, 60, 0, 1, IO);
  return <Bg c="#fff"><div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: "38% 45%" }}><Svg>
    <Sil n="l_perfil" flip x={730 - (1 - k(f, 0, 20, 0, 1)) * 900} y={1130} ay={1} width={1010 * 1.02} />
    {f > 12 && <g><circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray={1} pathLength={1} strokeDashoffset={1 - p} />
      {Array.from({ length: Math.floor(N * p) }, (_, i) => { const a = (i / N) * 2 * Math.PI + Math.PI, b = ((i * m) / N) * 2 * Math.PI + Math.PI; return <line key={i} x1={cx + Math.cos(a) * R} y1={cy + Math.sin(a) * R} x2={cx + Math.cos(b) * R} y2={cy + Math.sin(b) * R} stroke="#fff" strokeWidth={1.5} opacity={0.75} />; })}</g>}
  </Svg></div>
    <Words t={`× ${m.toFixed(1)}`} at={40} x={1330} y={300} size={170} color="#000" /><Words t={"One multiplication table,\ndrawn on a circle."} at={52} x={1340} y={510} size={42} weight={500} color="#555" />
    <Sfx ev={[[0, "zoom"], [18, "sub"], [22, "run_fast", 0.8], [40, "tock"], [52, "tick"], [78, "glass", 0.6], [112, "morph", 0.7], [150, "tock"], [188, "sub"], [190, "snap"]]} />
  </Bg>;
};

// 5. EPICYCLES: 80 circles turning at once draw Luis's profile (discrete Fourier transform of the outline).
const circles = (n: string, N = 512) => {
  const s = sil[n], p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", "M" + s.d[0].split("M")[1]); const L = p.getTotalLength(), z = 900 / s.h, P = Array.from({ length: N }, (_, i) => { const q = p.getPointAtLength((i / N) * L); return [(q.x - s.w / 2) * -z, (q.y - s.h / 2) * z]; });
  return Array.from({ length: 81 }, (_, j) => j - 40).map((w) => { let a = 0, b = 0; P.forEach(([x, y], i) => { const t = (-2 * Math.PI * w * i) / N; a += x * Math.cos(t) - y * Math.sin(t); b += x * Math.sin(t) + y * Math.cos(t); }); return { w, a: a / N, b: b / N, r: Math.hypot(a, b) / N }; }).sort((x, y) => (x.w === 0 ? -1 : y.w === 0 ? 1 : y.r - x.r));
};
export const Fourier: React.FC = () => {
  const f = useCurrentFrame(), C = useMemo(() => circles("l_perfil"), []), t = k(f, 6, 170, 0, 1, Easing.bezier(0.4, 0, 0.5, 1)), fin = k(f, 172, 190, 0, 1);
  const at = (u: number) => { let x = 0, y = 0; const o: number[][] = []; for (const c of C) { const q = 2 * Math.PI * c.w * u, dx = c.a * Math.cos(q) - c.b * Math.sin(q), dy = c.a * Math.sin(q) + c.b * Math.cos(q); if (c.w) o.push([x, y, c.r, x + dx, y + dy]); x += dx; y += dy; } return { x, y, o }; };
  const now = at(t), M = Math.max(2, Math.floor(t * 600)), trail = Array.from({ length: M }, (_, i) => { const p = at((i / (M - 1)) * t); return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join("L");
  return <Bg c={G}><Svg><g transform={`translate(1230 560)`}>
    <path d={`M${trail}${fin ? "Z" : ""}`} fill="#fff" fillOpacity={fin} stroke="#fff" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
    <g opacity={1 - fin}>{now.o.slice(0, 40).map(([x, y, r, a, b], i) => r > 1 ? <g key={i}><circle cx={x} cy={y} r={r} fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.38} /><line x1={x} y1={y} x2={a} y2={b} stroke="#fff" strokeWidth={2} opacity={0.6} /></g> : null)}<circle cx={now.x} cy={now.y} r={11} fill={UP} /></g>
  </g></Svg>
    <Words t={"80 circles."} at={12} x={130} y={330} size={150} /><Words t={"One face."} at={174} x={130} y={500} size={150} />
    <Sfx ev={[[0, "sub", 0.7], [6, "zoom", 0.6], [12, "tick"], [40, "tock"], [68, "tock"], [96, "tock"], [120, "tock"], [140, "run_fast", 0.8], [172, "sub"], [174, "lid"], [178, "glass", 0.6]]} />
  </Bg>;
};

// 6. GALTON BOARD: every ball turns left or right at random; the pile is always a bell.
export const Galton: React.FC = () => {
  const f = useCurrentFrame(), R = 12, N = 460, sx = 62, top = 70, dy = 40, base = 1010, u = 4.9;
  const B = useMemo(() => { const c = Array(R + 1).fill(0) as number[]; return Array.from({ length: N }, (_, i) => { let r = 0; const p = [0]; for (let j = 0; j < R; j++) { r += rnd(`g${i}-${j}`) < 0.5 ? 0 : 1; p.push(r - (j + 1) / 2); } return { p, bin: r, lvl: c[r]++, t0: 4 + (i / N) * 128 }; }); }, []);
  const bell = k(f, 158, 186, 0, 1, IO), X = 1180;
  return <Bg c="#fff"><Svg>
    {Array.from({ length: R }, (_, j) => Array.from({ length: j + 1 }, (_, i) => <circle key={`${j}${i}`} cx={X + (i - j / 2) * sx} cy={top + 34 + j * dy} r={6} fill="#000" opacity={1 - bell * 0.75} />))}
    {B.map((b, i) => { const t = (f - b.t0) / 1.7; if (t < 0) return null; const j = Math.min(R, Math.floor(t)), q = Math.min(1, t - j), cx0 = b.p[j], x = j < R ? cx0 + (b.p[j + 1] - cx0) * q : cx0, yEnd = base - b.lvl * u * 1.0 - u / 2; const y = j < R ? top + (j + q) * dy - Math.sin(q * Math.PI) * 9 : Math.min(yEnd, top + R * dy + Math.pow(t - R, 2) * 26); return y >= yEnd ? <rect key={i} x={X + x * sx - 25} y={yEnd - u / 2} width={50} height={u + 1.4} fill="#000" /> : <circle key={i} cx={X + x * sx} cy={y} r={8} fill="#000" />; })}
    {bell > 0 && <path d={`M${Array.from({ length: 121 }, (_, i) => { const v = -6.5 + (i / 120) * 13; return `${X + v * sx} ${base - ((N * u) / Math.sqrt(2 * Math.PI * 3)) * Math.exp((-v * v) / 6)}`; }).join("L")}`} fill="none" stroke={UPW} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - bell} />}
  </Svg><Words t={"Random."} at={20} x={130} y={330} size={150} color="#000" /><Words t={"Never\nshapeless."} at={162} x={130} y={490} size={150} color="#000" />
    <Sfx ev={[[0, "sub", 0.6], ...Array.from({ length: 22 }, (_, i) => [6 + i * 6, i % 4 ? "tick" : "tock", 0.45 + rnd(`v${i}`) * 0.35] as Ev), [20, "snap"], [156, "zoom", 0.7], [162, "sub"], [186, "glass", 0.6]]} />
  </Bg>;
};

// 7. RISK CONE: 90 random futures; the spread grows with the square root of time.
export const Cono: React.FC = () => {
  const f = useCurrentFrame(), n = 140, p = k(f, 8, 120, 0, 1, Easing.bezier(0.3, 0, 0.6, 1)), env = k(f, 122, 156, 0, 1, IO), sg = 17, X = (i: number) => 620 + (i / n) * 1230;
  const L = useMemo(() => Array.from({ length: 90 }, (_, w) => { let y = 0; return Array.from({ length: n + 1 }, (_, i) => { if (i) y += (rnd(`c${w}-${i}`) + rnd(`d${w}-${i}`) + rnd(`e${w}-${i}`) - 1.5) * 2 * sg; return y; }); }), []);
  const E = (s: number) => Array.from({ length: Math.floor(n * env) + 1 }, (_, i) => `${X(i)} ${540 + s * 2 * sg * Math.sqrt(i)}`).join("L");
  return <Bg c={G}><Svg>
    {L.map((l, w) => <polyline key={w} points={l.slice(0, Math.floor(n * p) + 1).map((y, i) => `${X(i)},${540 + y}`).join(" ")} fill="none" stroke="#fff" strokeWidth={2} opacity={0.34 - env * 0.12} />)}
    {env > 0 && [1, -1].map((s) => <path key={s} d={`M${E(s)}`} fill="none" stroke={UP} strokeWidth={8} strokeLinecap="round" />)}
  </Svg>
    <Luis n="abre" x={360} y={H + 4} h={600} photo={k(f, 6, 26, 0, 1, IO)} fill="#fff" />
    <Words t={"90 possible\nfutures."} at={14} out={122} x={100} y={130} size={100} /><Words t={"Risk grows with\n√time."} at={130} x={100} y={130} size={100} />
    <Sfx ev={[[0, "sub", 0.7], [8, "run_fast", 0.7], [14, "tick"], [40, "run_fast", 0.6], [76, "run_fast", 0.6], [122, "zoom", 0.8], [130, "tock"], [156, "sub"], [157, "snap"]]} />
  </Bg>;
};

// 8. HISTOGRAM: 998 real days of Bitcoin against the bell curve.
export const Colas: React.FC = () => {
  const f = useCurrentFrame(), sd = BTC.sd, mu = BTC.mu, r = BTC.r as number[], bw = 0.5, B = useMemo(() => { const o: Record<number, number> = {}; r.forEach((x) => { const b = Math.floor((x - mu) / sd / bw); o[b] = (o[b] || 0) + 1; }); return o; }, []), X = (s: number) => 960 + s * 132, U = 2.7, base = 860, ext = r.filter((x) => Math.abs(x - mu) > 3 * sd).length, hot = k(f, 116, 132, 0, 1), bell = k(f, 74, 106, 0, 1, IO);
  return <Bg c="#fff"><Svg>
    <line x1={60} x2={1860} y1={base + 2} y2={base + 2} stroke="#000" strokeWidth={3} />
    {Object.entries(B).map(([b, c]) => { const n = +b, p = k(f, 8 + Math.abs(n + 0.5) * 3.4, 30 + Math.abs(n + 0.5) * 3.4, 0, 1), out = n >= 6 || n < -6, x = X(n * bw); return x > 40 && x < 1860 ? <rect key={b} x={x + 2} y={base - c * U * p * (out ? 1 + hot * 5 : 1)} width={132 * bw - 4} height={c * U * p * (out ? 1 + hot * 5 : 1)} rx={3} fill={out && hot > 0 ? DN : "#000"} opacity={out ? 1 : 1 - hot * 0.8} /> : null; })}
    {bell > 0 && <path d={`M${Array.from({ length: 161 }, (_, i) => { const s = -6.6 + (i / 160) * 13.2; return `${X(s)} ${base - ((998 * bw * U) / Math.sqrt(2 * Math.PI)) * Math.exp((-s * s) / 2)}`; }).join("L")}`} fill="none" stroke={UPW} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - bell} strokeLinecap="round" />}
    {[-6, -3, 0, 3, 6].map((s) => <Txt key={s} x={X(s)} y={base + 52} s={32} c="#555" a="middle">{s ? `${s > 0 ? "+" : "−"}${Math.abs(s)}σ` : "average day"}</Txt>)}
    <Txt x={960} y={1010} s={30} c="#777" a="middle">Bitcoin daily returns, 998 days to December 22, 2026{hot > 0 ? ". Red bars drawn 6× taller." : ""}</Txt>
  </Svg>
    <Words t={`${ext} extreme\ndays.`} at={118} x={110} y={110} size={104} color={DN} /><Words t={"The bell curve\nexpects 3."} at={136} x={1810} y={110} size={104} color={UPW} align="right" />
    <Sfx ev={[[0, "sub", 0.7], [8, "run_fast", 0.8], [30, "tock"], [74, "zoom", 0.7], [106, "snap"], [116, "sub"], [118, "lid"], [136, "tock"], [139, "tick"], [142, "tick_hi"]]} />
  </Bg>;
};

// 9. REAL PEOPLE: black-and-white photo, name, and the real logo of the firm.
const Logo: React.FC<{ n: string; x: number; y: number; w: number; h: number; c?: "w" | "b" | "o"; o?: number }> = ({ n, x, y, w, h, c = "w", o = 1 }) => <Img src={staticFile(`logos/${n}`)} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, objectFit: "contain", opacity: o, filter: c === "o" ? undefined : `brightness(0)${c === "w" ? " invert(1)" : ""}` }} />;
export const Personas: React.FC = () => {
  const f = useCurrentFrame(), P = [["jim-simons", "Jim\nSimons", "Renaissance Technologies", "renaissance-technologies.png", 1333, 1000, 940, 0], ["warren-buffett", "Warren\nBuffett", "Berkshire Hathaway", "berkshire-hathaway.svg", 760, 1000, 1000, 1], ["george-soros", "George\nSoros", "Soros Fund Management", "", 819, 1000, 1000, 0]] as const, T = 70, i = Math.min(2, Math.floor(f / T)), t = f - i * T, [n, name, firm, logo, , , h, dark] = P[i], e = k(t, 0, 20, 0, 1), side = [1360, 372, 1518][i], tx = i % 2 ? 960 : 130;
  return <Bg c={dark ? G : "#fff"}>
    <Img src={staticFile(`ppl/${n}.png`)} style={{ position: "absolute", height: h, bottom: -2, left: side, transform: `translateX(-50%) translateX(${(1 - e) * (i % 2 ? -900 : 900) + (t - 30) * 0.6}px)` }} />
    <Words t={name} at={i * T + 10} x={tx} y={270} size={170} color={dark ? "#fff" : "#000"} />
    {logo ? <div style={{ opacity: k(t, 20, 26, 0, 1), transform: `translateY(${k(t, 20, 36, 40, 0)}px)` }}><Logo n={logo} x={tx + 225} y={735} w={440} h={120} c={dark ? "w" : "b"} /></div> : <Words t={firm} at={i * T + 20} x={tx + 6} y={700} size={50} weight={500} color={dark ? "#c9c9c9" : "#555"} />}
    <Sfx ev={P.flatMap((_, j) => [[j * T, "sub", 0.8], [j * T + 1, "flick"], [j * T + 10, "tock"], [j * T + 14, "tick"], [j * T + 22, "snap"]] as Ev[])} />
  </Bg>;
};

// 10. REAL LOGOS: a wall of flat white marks; the one being named keeps its own colour.
export const LG = ["jane-street.svg", "binance.svg", "nasdaq.svg", "blackrock.svg", "ethereum.svg", "cme-group.svg", "claude.svg", "bitcoin.svg", "openai.svg", "bybit.svg", "two-sigma.svg", "vanguard.svg", "openhedge.svg", "anthropic.svg", "palantir.svg", "meta.svg", "apple.svg", "ishares.svg", "berkshire-hathaway.svg", "optiver.png"];
export const Logos: React.FC = () => {
  const f = useCurrentFrame(), hot = [7, 1, 2], at = [58, 98, 138], cur = at.filter((a) => f >= a).length - 1, pos = (i: number) => [192 + (i % 5) * 384, 150 + Math.floor(i / 5) * 260];
  let cx = 960, cy = 540, z = 1; hot.forEach((h, j) => { const [x, y] = pos(h); cx = k(f, at[j], at[j] + 20, cx, x, IO); cy = k(f, at[j], at[j] + 20, cy, y, IO); z = k(f, at[j], at[j] + 20, z, 2.7, IO); });
  return <Bg c={G}><div style={{ position: "absolute", inset: 0, transform: `translate(${960 - cx * z}px,${540 - cy * z}px) scale(${z})`, transformOrigin: "0 0" }}>
    {LG.map((n, i) => { const [x, y] = pos(i), p = k(f, 2 + i * 2, 18 + i * 2, 0, 1), on = cur >= 0 && hot[cur] === i, card = on ? k(f, at[cur] + 6, at[cur] + 22, 0, 1) : 0; return <React.Fragment key={n}>{card > 0 && <div style={{ position: "absolute", left: x - 180 * card, top: y - 118 * card, width: 360 * card, height: 236 * card, borderRadius: 26, background: "#fff" }} />}<Logo n={n} x={x} y={y + (1 - p) * 60} w={220} h={100} c={card > 0.3 ? "o" : "w"} o={p * (cur < 0 || on ? 1 : 0.4)} /></React.Fragment>; })}
  </div><Sfx ev={[...LG.map((_, i) => [2 + i * 2, i % 5 ? "tick" : "tock", 0.6] as Ev), ...at.flatMap((a) => [[a, "zoom", 0.8], [a + 8, "lid"], [a + 19, "sub", 0.8]] as Ev[])]} /></Bg>;
};

// 11. DUEL v2: the border between buyers and sellers is the real Bitcoin price, read top to bottom.
export const Duelo2: React.FC = () => {
  const f = useCurrentFrame(), q = k(f, 14, 150, 0.04, 1, Easing.bezier(0.4, 0, 0.4, 1)), e = k(f, 0, 24, 0, 1), P = D.filter((_, i) => i % 6 === 0 || i === LAST), X = (v: number) => 960 + ((v - 85000) / 45000) * 330, n = Math.max(1, Math.floor(q * (P.length - 1))), L = P.slice(0, n + 1).map((d, i) => `${X(d[1]).toFixed(1)} ${((i / (P.length - 1)) * 1080).toFixed(1)}`), last = X(P[n][1]), beat = last - 960;
  const edge = `M0 0L${L.join("L")}L${last} 1080L0 1080Z`;
  return <Bg c="#fff"><Svg><path d={edge} fill={G} />
    <Sil n="bull5" flip x={390 - (1 - e) * 900 + beat * 0.16} y={560} width={560} fill="#fff" /><Sil n="bear1" x={1590 + (1 - e) * 900 + beat * 0.16} y={560} width={540} fill="#000" />
    <circle cx={last} cy={(n / (P.length - 1)) * 1080} r={18} fill={beat > 0 ? UPW : DN} />
  </Svg>
    <Words t="Buyers" at={18} x={90} y={90} size={96} /><Words t="Sellers" at={22} x={1830} y={90} size={96} color="#000" align="right" /><Words t={usd(P[n][1])} at={30} x={1830} y={890} size={110} color="#000" align="right" />
    <Sfx ev={[[0, "flick"], [4, "sub", 0.8], [18, "tock"], [22, "tock"], [40, "run_fast", 0.7], [70, "snap"], [84, "tock"], [100, "snap"], [116, "tock"], [134, "zoom", 0.7], [150, "sub"], [151, "lid"]]} />
  </Bg>;
};

// 12. OPERATOR v2: Luis from behind in front of the real chart.
export const Operador2: React.FC = () => {
  const f = useCurrentFrame(), on = k(f, 6, 26, 0, 1), z = k(f, 0, 200, 1, 1.08, LIN), q = k(f, 26, 130, 0, LAST, IO), n = Math.floor(q), X = (i: number) => 210 + (i / LAST) * 1500, Y = (v: number) => 760 - ((v - 40000) / 90000) * 600, v = D[n][1], dn = v < 85000 && n > TOP;
  return <Bg c={G}><div style={{ position: "absolute", inset: 0, transform: `scale(${z})` }}><Svg>
    <rect x={960 - 830 * on} y={70} width={1660 * on} height={780} rx={30} fill="#fff" />
    {on >= 1 && [50000, 75000, 100000, 125000].map((g) => <g key={g}><line x1={210} x2={1710} y1={Y(g)} y2={Y(g)} stroke="#ddd" strokeWidth={2} /><Txt x={216} y={Y(g) - 10} s={26} c="#777">{`$${g / 1000}k`}</Txt></g>)}
    {n > 0 && <><path d={`M${D.slice(0, n + 1).map((d, i) => `${X(i).toFixed(1)} ${Y(d[1]).toFixed(1)}`).join("L")}`} fill="none" stroke="#000" strokeWidth={6} strokeLinejoin="round" /><circle cx={X(n)} cy={Y(v)} r={15} fill={dn ? DN : UPW} /></>}
    <Sil n="l_nuca" x={960} y={1240} ay={1} width={560} fill={G} />
  </Svg></div>
    <Sfx ev={[[4, "snap"], [6, "sub"], [8, "zoom", 0.7], [26, "run_fast", 0.7], [60, "tock"], [88, "tock"], [112, "tock"], [130, "lid"], [131, "sub", 0.8]]} />
  </Bg>;
};

// 0. DEMO v2: same narration, everything the user approved.
export const Demo2: React.FC<{ mix?: "cine" | "vivo" }> = ({ mix = "cine" }) => {
  const f = useCurrentFrame(), n = Math.round(k(f, 4, 72, 0, 491, IO)), wipe = k(f, 90, 106, 0, 1, IN), n2 = Math.round(k(f, 106, 196, 0, 207, LIN)), out2 = k(f, 206, 222, 0, 1, IO), wx = k(f, 462, 536, 2700, 1010, Easing.bezier(0.16, 0.7, 0.4, 1)), sh = k(f, 526, 550, 0, 1, IO), coin = k(f, 552, 576, 0, 1, IN);
  const A = f < 106, B = f >= 90 && f < 222, C = f >= 206 && f < 322, E = f >= 308 && f < 413, F = f >= 400 && f < 464, K = f >= 464, inv = k(f, 400, 412, 0, 1, IO), wW = 2000 - sh * 1080, wX = wx + sh * 390;
  const base: Ev[] = [[0, "sub"], [2, "run_fast", 0.7], [36, "run_fast", 0.6], [72, "snap"], [90, "zoom"], [106, "sub"], [108, "run_fast", 0.7], [196, "lid"], [206, "zoom", 0.7], [220, "snap"], [268, "sub"], [269, "lid"], [323, "tock"], [330, "tick"], [336, "tick"], [357, "snap"], [366, "glass", 0.5], [400, "sub"], [401, "lid"], [435, "tock"], [445, "tock"], [464, "zoom"], [486, "sub"], [526, "zoom", 0.8], [552, "flick"], [576, "sub"], [577, "snap"], [582, "glass", 0.6]];
  const more: Ev[] = [[14, "tock"], [26, "tock"], [48, "tock"], [60, "tock"], [76, "tick_hi"], [80, "tick_hi"], [120, "tock"], [132, "tock"], [144, "tock"], [150, "run_fast", 0.6], [156, "tock"], [168, "tock"], [180, "tock"], [230, "flick"], [240, "tick"], [252, "tick_hi"], [274, "snap", 0.7], [283, "tick"], [298, "tick_hi"], [345, "morph", 0.6], [374, "tick"], [378, "tick_hi"], [382, "tick_hi"], [412, "flick", 0.7], [476, "tock"], [494, "tick"], [500, "tock"], [512, "tock"], [540, "snap", 0.6], [560, "tick"], [566, "tick"], [571, "tick_hi"]];
  return <Bg c={A && !B ? G : F ? "#fff" : "#fff"}>
    {A && <div style={{ position: "absolute", inset: 0, background: G }}><Svg>{Array.from({ length: n }, (_, i) => <circle key={i} cx={126 + (i % 31) * 33} cy={520 + Math.floor(i / 31) * 32} r={i > n - 12 ? 12 : 9} fill="#fff" />)}</Svg>
      <Words t={`${n}M`} at={0} x={104} y={120} size={260} /><Words t="trades. One dot is a million." at={62} x={116} y={412} size={44} weight={500} color="#c9c9c9" />
      <Luis n="perfil3" flip x={1545 + (1 - k(f, 0, 20, 0, 1)) * 700} y={H + 4} h={960} photo={k(f, 14, 40, 0, 1, IO)} fill="#fff" /></div>}
    {B && <div style={{ position: "absolute", inset: 0, background: "#fff", clipPath: wipe < 1 ? `circle(${wipe * 1700}px at 655px 750px)` : undefined, opacity: 1 }}><Svg>{Array.from({ length: n2 }, (_, i) => { const a = 1 - out2, x = 120 + (i % 23) * 76, y = 110 + Math.floor(i / 23) * 78, p = k(f, 106 + (i / 207) * 90, 114 + (i / 207) * 90, 0, 1); return <path key={i} transform={`translate(${x} ${y}) scale(${p * a})`} d="M-26 -14 L-10 -14 L-2 20 L8 -4 L26 -4" fill="none" stroke={i === n2 - 1 && n2 < 207 ? UPW : "#000"} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />; })}</Svg>
      <Words t={`${n2}×`} at={106} out={206} x={96} y={830} size={210} color="#000" /><Words t="a day. The same pattern." at={180} out={206} x={640} y={950} size={50} weight={500} color="#555" /></div>}
    {C && <><Luis n="dedo" x={520 - (1 - k(f, 208, 228, 0, 1)) * 1000 - k(f, 304, 322, 0, 1, IO) * 1100} y={H + 4} h={980} photo={k(f, 218, 240, 0, 1, IO)} />{f >= 266 && <div style={{ transform: `translateY(${k(f, 266, 282, 120, 0) - k(f, 304, 320, 0, 900, IO)}px)`, opacity: k(f, 266, 272, 0, 1) }}><Logo n="jane-street.svg" x={1390} y={500} w={760} h={300} c="b" /></div>}</>}
    {E && <><Luis n="brazos" x={1440} y={H + 4 + (1 - k(f, 308, 328, 0, 1)) * 900} h={940} photo={k(f, 326, 348, 0, 1, IO)} dir="y" /><Words t={"Who gets\npaid?"} at={323} x={110} y={110} size={190} color="#000" />
      <Svg>{Array.from({ length: 200 }, (_, i) => { const p = k(f, 344 + i * 0.07, 352 + i * 0.07, 0, 1), on = i === 74 && f >= 357; return <rect key={i} x={116 + i * 4.1} y={760 - (on ? 90 * k(f, 357, 368, 0, 1) : 0)} width={on ? 7 : 2.2} height={60 * p + (on ? 90 * k(f, 357, 368, 0, 1) : 0)} fill={on ? UPW : "#000"} opacity={on ? 1 : 0.55} />; })}</Svg>
      <Words t="5 ms" at={357} x={450} y={570} size={90} color={UPW} /><Words t="out of one second" at={364} x={112} y={845} size={44} weight={500} color="#555" /></>}
    {F && <div style={{ position: "absolute", inset: 0, background: G, clipPath: `inset(${(1 - inv) * 100}% 0 0 0)` }}><Luis n="manos" x={620} y={H + 4} h={1020} photo={k(f, 428, 446, 0, 1, IO)} fill="#fff" dir="y" /><Words t="Not you." at={433} x={1040} y={400} size={200} /></div>}
    {K && <><Svg>
        {Array.from({ length: 46 }, (_, i) => { const x = -500 + rnd(`x${i}`) * 1500 + (f - 464) * (7 + rnd(`s${i}`) * 5), m = wx - 720, y0 = 160 + rnd(`y${i}`) * 760; return x < m + 30 && sh < 0.4 ? <circle key={i} cx={x} cy={y0 + (560 - y0) * k(x, m - 420, m, 0, 0.95, IN)} r={8 + rnd(`r${i}`) * 9} fill="#000" opacity={1 - sh * 2.5} /> : null; })}
        <Sil n="whale1" x={wX} y={540 + Math.sin(f / 20) * 14 - sh * 90} width={wW * (1 + 0.05 * (k(f, 574, 580, 0, 1) - k(f, 580, 594, 0, 1)))} rot={Math.sin(f / 14) * 1.4} />
        {f >= 550 && coin < 1 && <circle cx={790 + coin * 190} cy={510 - Math.sin(coin * Math.PI) * 70} r={26} fill={UPW} />}
      </Svg>
      <Words t="Somebody." at={486} out={524} x={wx - 330} y={476} size={130} color="#fff" />
      {f >= 524 && <Luis n="senala" x={400 - (1 - k(f, 524, 546, 0, 1)) * 1000} y={H + 4} h={800} photo={k(f, 534, 552, 0, 1, IO)} />}</>}
    <Audio src={staticFile("voz/firma.wav")} /><Sfx master={mix === "cine" ? 0.62 : 0.56} ev={mix === "cine" ? base : [...base, ...more]} />
  </Bg>;
};

export const Sheet2: React.FC = () => <Bg c={G}>{LG.concat(["hyperliquid.png", "renaissance-technologies.png"]).map((n, i) => { const x = 170 + (i % 6) * 315, y = 130 + Math.floor(i / 6) * 260; return <React.Fragment key={n}><Logo n={n} x={x - 70} y={y} w={130} h={90} /><div style={{ position: "absolute", left: x + 5, top: y - 60, width: 140, height: 120, background: "#fff" }} /><Logo n={n} x={x + 75} y={y} w={120} h={90} c="o" /></React.Fragment>; })}</Bg>;
void OUT;
