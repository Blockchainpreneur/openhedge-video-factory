// Q-Learning thumbnail options (item 1Ti0FoFmFg4 v1). Numbers only from its package.md: 100 x 4 table, +8.91% vs -6.27% (his backtest), 10 regimes, auto-pause.
import React from "react";
import { display } from "../../style/tokens";
import { Grads, HL, MPill, WPill, Ring } from "./DennisS";

const MINT = "#A6EBC5", RED = "#FF6B6B";
const T: React.FC<{ x: number; y: number; s: number; fill?: string; children: React.ReactNode }> = ({ x, y, s, fill = "#fff", children }) =>
  <text x={x} y={y} textAnchor="middle" fontFamily={display} fontWeight={800} fontSize={s} fill={fill} letterSpacing="-0.03em">{children}</text>;
// The bot's table: rows x 4 cells, a few lit, one row highlighted.
const Grid: React.FC<{ x: number; y: number; w: number; h: number; rows: number; hl?: number }> = ({ x, y, w, h, rows, hl = -1 }) => {
  const cw = w / 4, rh = h / rows;
  return <g>
    {Array.from({ length: rows * 4 }, (_, i) => { const r = Math.floor(i / 4), c = i % 4; const k = ((i * 37 + r * 11) % 17) / 17;
      return <rect key={i} x={x + c * cw + 5} y={y + r * rh + 3} width={cw - 10} height={rh - 6} rx={5} fill={k > 0.78 ? MINT : "#fff"} fillOpacity={k > 0.78 ? 0.55 : 0.06 + k * 0.14} />; })}
    {hl >= 0 && <rect x={x - 8} y={y + hl * rh - 4} width={w + 16} height={rh + 8} rx={10} fill="rgba(255,205,80,0.28)" stroke="#FFCD50" strokeWidth={5} filter="url(#soft)" />}
  </g>; };
const Heads: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => <g>{["HOLD", "BUY", "SELL", "CLOSE"].map((s, i) => <T key={s} x={x + w / 8 + (i * w) / 4} y={y} s={34} fill={i === 1 ? MINT : "#fff"}>{s}</T>)}</g>;

// 1 — self-taught: giant Q in the ring.
const Q1 = () => <svg width={1920} height={1080}><Grads />
  <Ring cx={1440} cy={460} R={310} mint={[0, 0.72]} />
  <T x={1440} y={600} s={420} fill="url(#mint)">Q</T>
  <MPill x={1440} y={940} s="+8.91% IN BACKTEST" size={48} />
  <HL x={56} y={420} s={190} fill="#fff">IT TAUGHT</HL>
  <HL x={50} y={690} s={270} fill="url(#mint)">ITSELF.</HL>
</svg>;
// 2 — the whole brain: the table.
const Q2 = () => <svg width={1920} height={1080}><Grads />
  <Heads x={1120} y={150} w={680} />
  <Grid x={1120} y={180} w={680} h={690} rows={25} hl={10} />
  <MPill x={1460} y={975} s="THE ENTIRE BRAIN" size={48} />
  <HL x={50} y={540} s={420} fill="url(#mint)">400</HL>
  <HL x={56} y={760} s={190} fill="#fff">NUMBERS.</HL>
</svg>;
// 3 — head to head.
const Q3 = () => <svg width={1920} height={1080}><Grads />
  <HL x={56} y={250} s={175} fill="#fff">OLD BOT vs</HL>
  <HL x={56} y={450} s={175} fill="url(#mint)">AI BOT</HL>
  <rect x={150} y={580} width={720} height={320} rx={40} fill="rgba(255,107,107,0.12)" stroke={RED} strokeWidth={5} />
  <T x={510} y={795} s={170} fill={RED}>−6.27%</T>
  <rect x={1050} y={160} width={780} height={740} rx={50} fill="rgba(79,208,140,0.13)" stroke={MINT} strokeWidth={7} filter="url(#soft)" />
  <path d="M1140,760 L1300,650 L1400,700 L1560,480 L1740,300 M1650,300 L1745,296 L1745,392" fill="none" stroke={MINT} strokeOpacity={0.45} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
  <T x={1440} y={590} s={210} fill="url(#mint)">+8.91%</T>
  <MPill x={960} y={1010} s="SAME TEST · HIS BACKTEST" size={42} />
</svg>;
// 4 — it quits on its own.
const Q4 = () => <svg width={1920} height={1080}><Grads />
  <Ring cx={1440} cy={460} R={310} mint={[0.75, 1]} />
  <rect x={1325} y={320} width={80} height={280} rx={26} fill="url(#mint)" filter="url(#soft)" />
  <rect x={1475} y={320} width={80} height={280} rx={26} fill="url(#mint)" filter="url(#soft)" />
  <MPill x={1440} y={940} s="AUTO-PAUSE" size={52} />
  <HL x={56} y={330} s={190} fill="#fff">THIS BOT</HL>
  <HL x={56} y={560} s={190} fill="#fff">KNOWS TO</HL>
  <HL x={50} y={840} s={290} fill="url(#mint)">QUIT.</HL>
</svg>;
// 5 — no black box: dark sealed cube crossed out, open table beside it.
const Q5 = () => <svg width={1920} height={1080}><Grads />
  <g transform="translate(497 497) scale(0.62)"><g stroke="#fff" strokeOpacity={0.35} strokeWidth={4} fill="rgba(0,0,0,0.55)"><path d="M1010,420 L1170,330 L1330,420 L1330,600 L1170,690 L1010,600 Z" /><path d="M1010,420 L1170,510 L1330,420 M1170,510 L1170,690" fill="none" /></g>
  <path d="M1040,360 L1300,660 M1300,360 L1040,660" stroke={RED} strokeWidth={22} strokeLinecap="round" /></g>
  <Heads x={1420} y={190} w={450} />
  <Grid x={1420} y={220} w={450} h={600} rows={14} hl={6} />
  <MPill x={1645} y={940} s="YOU CAN READ IT" size={40} />
  <HL x={56} y={430} s={200} fill="#fff">NO BLACK</HL>
  <HL x={50} y={700} s={290} fill="url(#mint)">BOX.</HL>
</svg>;
// 6 — the big number.
const Q6 = () => <svg width={1920} height={1080}><Grads />
  <g opacity={0.5}><Grid x={1180} y={90} w={650} h={900} rows={28} /></g>
  <HL x={56} y={260} s={130} fill="#fff">A BOT THAT</HL>
  <HL x={56} y={420} s={130} fill="#fff">LEARNS ALONE</HL>
  <HL x={36} y={800} s={390} fill="url(#mint)">+8.91%</HL>
  <WPill x={470} y={960} s="BACKTEST · EURUSD" size={44} />
  <Ring cx={1505} cy={540} R={200} mint={[0, 0.6]} />
  <circle cx={1505} cy={540} r={196} fill="#04090D" />
  <T x={1505} y={630} s={260} fill="url(#mint)">Q</T>
</svg>;

export const QLEARNS: Record<string, React.FC> = { ql_t1: Q1, ql_t2: Q2, ql_t3: Q3, ql_t4: Q4, ql_t5: Q5, ql_t6: Q6 };
