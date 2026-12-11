// Acts 01–05: hook, formula, pass odds, payout, twelve accounts. Follows the source video's order and reveals.
import React from "react";
import { ActDef, Sc, In, Pill, Note, Txt, Card, Burst, Flow, Coin, Squares, Cross, Check, Stamp, Robot, Doc, Formula, Barrier,
  rp, lerp, c01, rng, spr, pk, count, fmtN, Big, Glow, TickRing, W, path, EIO, POS, NEG, GOLD, TEAL, LILAC, C } from "./kit";
import { SRC } from "./data";

const FIRMS = ["FTMO", "TOPSTEP", "FUNDEDNEXT", "THE5ERS", "and more"];

/** Candles (concept drawing, no values). */
const Candles: React.FC<{ T: number; at: number }> = ({ T, at }) => {
  const R = rng(21); let y = 0; const cs = Array.from({ length: 28 }, (_, i) => { const d = (R() - 0.42) * 70; const o = y; y -= d; return { x: -420 + i * 31, o, c: y }; });
  return <g>{cs.map((c, i) => { const e = rp(T, at + i * 0.025, 0.3); const up = c.c < c.o; const col = up ? POS : NEG; const top = Math.min(c.o, c.c), h = Math.max(6, Math.abs(c.o - c.c));
    return <g key={i} opacity={e}><line x1={c.x} x2={c.x} y1={top - 18} y2={top + h + 18} stroke={col} strokeWidth={2.5} /><rect x={c.x - 9} y={top} width={18} height={h * e} fill={col} rx={3} /></g>; })}</g>;
};

export const A01: ActDef = { id: "01_cold", chapter: "The claim", el: (T, q) => {
  const [noskill, coin, heads, tails, math, num, per, avg, ai, rules, go] = ["noskill", "coin", "heads", "tails", "math", "num", "per", "avg", "ai", "rules", "go"].map(q);
  const val = count(T, num, 1.1, 1619);
  return <>
    <Sc T={T} a={0} b={noskill}>
      {FIRMS.map((f, i) => <In key={f} T={T} at={0.05 + i * 0.16} x={520} y={280 + i * 106} from="left"><Card w={430} h={84} hot={pk(T, 1.5 + i * 0.12)}><Txt s={f} size={38} y={13} c={i === 4 ? W(0.6) : "#fff"} ls="0.08em" /></Card></In>)}
      {Array.from({ length: 8 }, (_, i) => <In key={i} T={T} at={0.7 + i * 0.12} x={1350} y={790 - i * 46} from="down" float={2}><rect x={-170 + (i % 2) * 18} y={-18} width={340} height={36} rx={8} fill="rgba(166,235,197,0.16)" stroke={POS} strokeWidth={2.5} /><circle r={11} fill="none" stroke={POS} strokeWidth={2} /></In>)}
      <In T={T} at={1.7} x={1350} y={330} from="pop"><circle cy={-34} r={30} fill="none" stroke={GOLD} strokeWidth={6} /><path d="M0,-4 V58 M0,10 L-52,-34 M0,10 L52,-34 M0,58 L-34,112 M0,58 L34,112" stroke={GOLD} strokeWidth={8} strokeLinecap="round" fill="none" /></In>
      <In T={T} at={2.0} x={1350} y={190} from="down"><Pill s="YOU" size={34} /></In>
      <In T={T} at={0.3} x={960} y={150}><Pill s="BEAT THE PROP FIRMS?" size={46} /></In>
      <In T={T} at={1.0} x={960} y={900}><Txt s="the claim: Revelio Trading, on YouTube" size={30} c={W(0.8)} /></In>
      <Flow T={T} a={[740, 520]} b={[1190, 620]} t0={1.2} />
      <Burst T={T} at={1.7} x={1350} y={360} c={GOLD} />
    </Sc>
    <Sc T={T} a={noskill} b={coin}>
      <g transform="translate(960,520)"><Candles T={T} at={noskill} /></g>
      <In T={T} at={noskill + 0.15} x={960} y={160}><Pill s="NO TRADING SKILL" size={48} /></In>
      <g transform="translate(960,520)"><Cross T={T} at={noskill + 0.9} w={820} h={520} /></g>
      <Burst T={T} at={noskill + 1.1} x={960} y={520} c={NEG} R={340} />
      <In T={T} at={noskill + 0.4} x={1640} y={860}><Note /></In>
      <In T={T} at={noskill + 1.5} x={330} y={860}><Txt s="no charts · no indicators" size={34} c={W(0.8)} /></In>
    </Sc>
    <Sc T={T} a={coin} b={math}>
      <g transform="translate(960,500)"><Coin T={T} r={210} flipAt={[coin, heads - 0.5, tails - 0.5]} idle={2.2} face={T >= tails ? "SELL" : T >= heads ? "BUY" : "auto"} /></g>
      <In T={T} at={coin + 0.15} x={960} y={140}><Pill s="FLIP A COIN" size={50} /></In>
      <In T={T} at={heads} x={400} y={500} from="left"><Card w={400} h={230} col={POS} hot={pk(T, heads, 0.8)}><Txt s="HEADS" size={44} y={-34} c={W(0.75)} /><Txt s="BUY  ↑" size={72} y={60} c={POS} w={500} /></Card></In>
      <In T={T} at={tails} x={1520} y={500} from="right"><Card w={400} h={230} col={NEG} hot={pk(T, tails, 0.8)}><Txt s="TAILS" size={44} y={-34} c={W(0.75)} /><Txt s="SELL  ↓" size={72} y={60} c={NEG} w={500} /></Card></In>
      <Burst T={T} at={heads} x={400} y={500} /><Burst T={T} at={tails} x={1520} y={500} c={NEG} />
      <Flow T={T} a={[760, 500]} b={[600, 500]} t0={heads} /><Flow T={T} a={[1160, 500]} b={[1320, 500]} t0={tails} c={NEG} />
    </Sc>
    <Sc T={T} a={math} b={ai}>
      <In T={T} at={math} x={960} y={190}><g>
        <Txt s="EV = (1 − c) (s·T₃ + R)" x={-170} size={52} /><Txt s="∏" x={100} y={8} size={74} c={GOLD} /><Txt s="i = 1…3" x={100} y={48} size={24} c={W(0.65)} />
        <Txt s="Dᵢ" x={225} y={-18} size={42} /><line x1={160} x2={290} y1={-2} y2={-2} stroke="#fff" strokeWidth={2.5} /><Txt s="Dᵢ + Tᵢ" x={225} y={40} size={42} /><Txt s="− F" x={370} size={52} c={NEG} />
      </g></In>
      <In T={T} at={math + 0.5} x={960} y={290}><Txt s="his formula, from the source video" size={28} c={W(0.7)} /></In>
      <In T={T} at={math + 0.2} x={330} y={580} from="left"><Coin T={T} r={120} flipAt={[num, per]} idle={2.5} /></In>
      <Flow T={T} a={[470, 580]} b={[720, 560]} t0={math + 0.6} />
      <In T={T} at={num - 0.2} x={1050} y={600} from="pop"><Big x={0} y={0} s={`+$${fmtN(val)}`} size={230} c={POS} /></In>
      <Burst T={T} at={num + 1.1} x={1050} y={520} R={420} />
      <In T={T} at={per} x={830} y={760}><Pill s="per account" size={42} /></In>
      <In T={T} at={avg} x={1160} y={760}><Pill s="on average" size={42} /></In>
      <In T={T} at={avg + 0.7} x={1480} y={760}><Note s="ON PAPER" size={32} col={GOLD} /></In>
      <In T={T} at={num + 0.3} x={1640} y={400} from="right"><Squares T={T} at={num + 0.3} n={9} per={3} size={52} gap={12} state={(i) => ((i + Math.floor(T * 3)) % 6 === 0 ? "win" : "idle")} /></In>
    </Sc>
    <Sc T={T} a={ai} b={go}>
      <In T={T} at={ai} x={960} y={560} from="pop" s={1.35}><Robot T={T} armL={rp(T, ai + 0.5, 0.5)} armR={rp(T, rules, 0.5)} /></In>
      <In T={T} at={ai + 0.15} x={960} y={150}><Pill s="THEN: AN AI AGENT" size={48} /></In>
      <In T={T} at={ai + 0.8} x={450} y={440} from="left"><path d="M-170,-75 H110 L180,0 L110,75 H-170 Z" fill="rgba(233,199,123,0.16)" stroke={GOLD} strokeWidth={3.5} /><Txt s="best deals" size={46} x={-20} y={16} c={GOLD} /></In>
      <Flow T={T} a={[640, 440]} b={[800, 520]} t0={ai + 1} c={GOLD} />
      <In T={T} at={rules} x={1480} y={490} from="right"><Doc T={T} w={320} h={420} title="fine print" col={NEG} scan /></In>
      <In T={T} at={rules + 0.7} x={1620} y={290} from="pop"><path d="M0,-52 L58,48 H-58 Z" fill={NEG} /><Txt s="!" size={58} y={36} c="#0A0A0A" w={600} /></In>
      <Flow T={T} a={[1290, 480]} b={[1110, 540]} t0={rules + 0.2} c={NEG} />
      <In T={T} at={rules + 1.2} x={960} y={880}><Txt s="the rules that could erase the edge" size={40} /></In>
    </Sc>
    <Sc T={T} a={go}>
      <g transform="translate(960,500)"><Coin T={T} r={230} face="?" flipAt={[go]} /></g>
      <Burst T={T} at={go} x={960} y={500} c={GOLD} R={420} />
    </Sc>
  </>;
} };

export const A02: ActDef = { id: "02_formula", chapter: "The formula", el: (T, q) => {
  const [ev, p, x, minus, means, pos, neg, ex, ten, thou, fee, res, lose, flip, qq] = ["ev", "p", "x", "minus", "means", "pos", "neg", "ex", "ten", "thou", "fee", "res", "lose", "flip", "q"].map(q);
  const hot = T >= minus ? (T < means ? 3 : -1) : T >= x ? 2 : T >= p ? 1 : -1;
  const fy = lerp(480, 230, rp(T, means - 0.2, 0.6, EIO));
  return <>
    <Sc T={T} a={0} b={ev}>
      <In T={T} at={0.1} x={960} y={420}><Card w={1120} h={300} hot={pk(T, 0.2, 1)}>
        <circle cx={-420} cy={0} r={74} fill="none" stroke={NEG} strokeWidth={4} /><path d="M-445,-34 L-385,0 L-445,34 Z" fill={NEG} />
        <Txt s="Revelio Trading" x={-300} y={-30} a="start" size={64} w={500} />
        <Txt s="“The formula that beats prop trading firms”" x={-300} y={42} a="start" size={34} c={W(0.82)} />
      </Card></In>
      <In T={T} at={1.7} x={960} y={720}><Pill s="one formula runs the whole thing" size={38} /></In>
      <In T={T} at={2.8} x={960} y={850}><Formula T={T} size={40} /></In>
      <Flow T={T} a={[960, 580]} b={[960, 810]} t0={2.4} lift={-40} />
    </Sc>
    <Sc T={T} a={ev} b={ex}>
      <g transform={`translate(960,${fy})`}><Formula T={T} show={[ev, p, x, minus]} hot={hot} size={92} /></g>
      <In T={T} at={ev} x={960} y={fy - 140} out={means}><Pill s="EXPECTED VALUE" size={44} /></In>
      <In T={T} at={p} x={650} y={700} out={means}><Txt s="how often you get paid" size={36} c={GOLD} /><g transform="translate(0,100)"><Squares T={T} at={p + 0.1} n={6} size={56} state={(i) => (i === Math.floor(T * 4) % 6 ? "win" : "idle")} /></g></In>
      <In T={T} at={x} x={1150} y={700} out={means}><Txt s="what a win pays" size={36} /><g transform="translate(0,90)">{[0, 1, 2, 3].map((i) => <rect key={i} x={-80} y={20 - i * 24} width={160} height={18} rx={6} fill="rgba(166,235,197,0.2)" stroke={POS} strokeWidth={2.5} />)}</g></In>
      <In T={T} at={minus} x={1480} y={700} out={means} from="right"><Txt s="what you paid to play" size={36} c={NEG} /><g transform="translate(0,95)"><Card w={190} h={90} col={NEG}><Txt s="fee" size={44} y={15} c={NEG} /></Card></g></In>
      <Burst T={T} at={minus} x={1380} y={fy} c={NEG} />
      {/* many attempts → average */}
      <In T={T} at={means} x={960} y={470} out={pos}><Squares T={T} at={means + 0.1} n={48} per={16} size={56} gap={12} stagger={0.045} state={(i) => ((i * 7) % 11 < 3 ? "win" : "fail")} /></In>
      <In T={T} at={means + 0.6} x={960} y={720} out={pos}><Pill s="average result per attempt, repeated many times" size={36} /></In>
      <In T={T} at={means + 1.4} x={1620} y={830} out={pos}><Note /></In>
      <In T={T} at={pos} x={600} y={600} from="left"><Card w={640} h={280} col={POS} hot={pk(T, pos, 1)}><Txt s="EV > 0" size={100} y={-10} c={POS} w={500} /><Txt s="you expect to make money" size={38} y={80} /></Card></In>
      <In T={T} at={neg} x={1320} y={600} from="right"><Card w={640} h={280} col={NEG} hot={pk(T, neg, 1)}><Txt s="EV < 0" size={100} y={-10} c={NEG} w={500} /><Txt s="you expect to lose it" size={38} y={80} /></Card></In>
      <Flow T={T} a={[900, 310]} b={[600, 450]} t0={pos} /><Flow T={T} a={[1020, 310]} b={[1320, 450]} t0={neg} c={NEG} />
    </Sc>
    <Sc T={T} a={ex} b={qq}>
      <In T={T} at={ex} x={960} y={150}><Pill s="QUICK EXAMPLE" size={40} /></In>
      <g transform="translate(960,290)"><Formula T={T} size={66} /></g>
      <In T={T} at={ten} x={738} y={440} out={flip}><Card w={250} h={140} col={GOLD} hot={pk(T, ten)}><Txt s={SRC.example.p} size={72} y={25} c={GOLD} /></Card></In>
      <In T={T} at={thou} x={1105} y={440} out={flip}><Card w={300} h={140} col={POS} hot={pk(T, thou)}><Txt s={SRC.example.payout} size={72} y={25} c={POS} /></Card></In>
      <In T={T} at={fee} x={1395} y={440} out={flip}><Card w={230} h={140} col={NEG} hot={pk(T, fee)}><Txt s={SRC.example.fee} size={72} y={25} c={NEG} /></Card></In>
      <Flow T={T} a={[900, 520]} b={[960, 620]} t0={res - 0.5} t1={res + 1.5} c={NEG} />
      <In T={T} at={res} x={960} y={720} from="pop" out={flip}><Big x={0} y={0} s={SRC.example.ev} size={200} c={NEG} /></In>
      <Burst T={T} at={res} x={960} y={660} c={NEG} R={300} />
      {Array.from({ length: 5 }, (_, i) => <In key={i} T={T} at={lose + i * 0.28} x={330 + (i % 2) * 70} y={600 + i * 58} out={flip} from="right"><Pill s="−$50" size={32} bg={NEG} /></In>)}
      <In T={T} at={lose + 0.15} x={1560} y={720} out={flip} from="left"><Squares T={T} at={lose + 0.15} n={10} per={5} size={62} gap={14} stagger={0.14} state={(i) => (T > lose + 0.5 + i * 0.14 ? "fail" : "idle")} /></In>
      <In T={T} at={flip} x={640} y={640} from="left"><Big x={0} y={0} s={SRC.example.ev} size={170} c={NEG} /></In>
      <In T={T} at={flip + 0.35} x={960} y={640} from="pop"><Glow d="M-100,-50 H90 M40,-100 L95,-50 L40,0" c="#fff" sw={7} /></In>
      <In T={T} at={flip + 0.9} x={1310} y={640} from="right"><Big x={0} y={0} s="+ $ ?" size={170} c={POS} /></In>
      <In T={T} at={flip + 0.9} x={960} y={840}><Pill s="the goal: flip the sign" size={40} /></In>
      <Burst T={T} at={flip + 0.9} x={1310} y={580} R={300} />
    </Sc>
    <Sc T={T} a={qq}>
      <g transform="translate(960,480)"><Coin T={T} r={200} flipAt={[qq + 0.2]} idle={3} /></g>
      <In T={T} at={qq + 0.3} x={960} y={810}><Pill s="how likely is a coin to get paid?" size={46} /></In>
      <Burst T={T} at={qq} x={960} y={480} c={GOLD} R={380} />
    </Sc>
  </>;
} };

const Frac: React.FC<{ top: React.ReactNode; bot: React.ReactNode; w: number }> = ({ top, bot, w }) =>
  <g>{<g transform="translate(0,-48)">{top}</g>}<line x1={-w / 2} x2={w / 2} y1={0} y2={0} stroke="#fff" strokeWidth={4} /><g transform="translate(0,74)">{bot}</g></g>;

export const A03: ActDef = { id: "03_steps", chapter: "Passing the challenge", el: (T, q) => {
  const [size, loss, split, aside, s1, tgt, before, same, coin, fifty, form, formula, pascal, calc, half, s2, five, keep, calc2, two3, pct, funded, but] =
    ["size", "loss", "split", "aside", "s1", "tgt", "before", "same", "coin", "fifty", "form", "formula", "pascal", "calc", "half", "s2", "five", "keep", "calc2", "two3", "pct", "funded", "but"].map(q);
  const up2 = lerp(210, 105, rp(T, five, 0.8, EIO));
  return <>
    <Sc T={T} a={0} b={s1}>
      <In T={T} at={0.1} x={620} y={500}><Card w={760} h={600} hot={pk(T, 0.2, 1)}>
        <Txt s="FTMO · 2-STEP" size={56} y={-205} w={500} ls="0.06em" />
        <Txt s="simulated account" size={30} y={-160} c={W(0.7)} />
      </Card></In>
      <In T={T} at={size} x={620} y={472} from="pop"><Big x={0} y={0} s={SRC.ftmo.size} size={130} c={GOLD} /></In>
      <Burst T={T} at={size} x={620} y={420} c={GOLD} />
      <In T={T} at={loss} x={620} y={570}><Txt s="max loss" x={-300} a="start" size={44} c={W(0.8)} /><Txt s={SRC.ftmo.maxLoss} x={300} a="end" size={60} c={NEG} w={500} /></In>
      <In T={T} at={split} x={620} y={670}><Txt s="your share of profits" x={-300} a="start" size={44} c={W(0.8)} /><Txt s={SRC.ftmo.split} x={300} a="end" size={60} c={POS} w={500} /></In>
      <In T={T} at={0.6} x={1390} y={420} from="right"><g><TickRing x={0} y={0} r={190} t={T} n={80} major={8} c={GOLD} o={0.8} spin={6} /><Coin T={T} r={110} idle={1.6} /></g></In>
      <In T={T} at={loss + 0.2} x={1390} y={710}><rect x={-230} y={-22} width={460} height={44} rx={22} fill="none" stroke={W(0.5)} strokeWidth={2.5} /><rect x={-230} y={-22} width={460 * (1 - 0.1 * rp(T, loss + 0.5, 0.8))} height={44} rx={22} fill="rgba(255,255,255,0.2)" /><Txt s="lose 10% and you're out" y={72} size={32} c={W(0.8)} /></In>
      <In T={T} at={aside} x={1390} y={860}><Pill s="costs + fine print: later" size={34} /></In>
      <Flow T={T} a={[1010, 520]} b={[1260, 430]} t0={size} c={GOLD} />
    </Sc>
    <Sc T={T} a={s1} b={form}>
      <In T={T} at={s1} x={960} y={140}><Pill s="STEP 1" size={50} /></In>
      <g transform="translate(720,520)"><Barrier T={T} at={tgt} upL="target +10% · +$20,000" downL="max loss −10% · −$20,000" /></g>
      <In T={T} at={before} x={1290} y={520} from="right"><Glow d="M0,-190 V190 M-24,-155 L0,-195 L24,-155 M-24,155 L0,195 L24,155" c="#fff" sw={3} /></In>
      <In T={T} at={same} x={1450} y={530} out={fifty}><Txt s="same" size={52} /><Txt s="distance" size={52} y={62} /></In>
      <In T={T} at={coin} x={1580} y={330} from="pop"><Coin T={T} r={90} flipAt={[coin, fifty]} idle={2} /></In>
      <In T={T} at={fifty} x={1590} y={620} from="pop"><Big x={0} y={0} s={SRC.odds.s1} size={190} c={POS} /></In>
      <Burst T={T} at={fifty} x={1590} y={560} />
      <In T={T} at={tgt} x={720} y={860}><Txt s="reach the top line before the bottom one" size={36} c={W(0.85)} /></In>
    </Sc>
    <Sc T={T} a={form} b={s2}>
      <In T={T} at={form} x={960} y={150}><Pill s="your chance of hitting the target" size={42} /></In>
      <In T={T} at={formula} x={640} y={390}><Frac w={620} top={<Txt s="max loss" size={66} c={NEG} />} bot={<g><Txt s="max loss" x={-165} size={54} c={NEG} /><Txt s="+" x={0} size={54} /><Txt s="target" x={135} size={54} c={POS} /></g>} /></In>
      <In T={T} at={form + 0.4} x={220} y={405}><Txt s="P =" size={80} c={GOLD} /></In>
      {([["B. Pascal", "1656", 1290], ["C. Huygens", "1657", 1620]] as const).map(([n, y, x], i) => <In key={n} T={T} at={pascal + i * 0.45} x={x} y={390} from="pop"><TickRing x={0} y={0} r={112} t={T + i * 3} n={48} major={6} c={LILAC} spin={9} /><circle r={104} fill="rgba(4,9,13,0.7)" stroke={LILAC} strokeWidth={2.5} /><Txt s={y} size={58} y={20} c={LILAC} /><g transform="translate(0,175)"><Pill s={n} size={32} /></g></In>)}
      <In T={T} at={pascal + 1.1} x={1455} y={660}><Txt s="the “gambler's ruin” problem" size={34} c={W(0.82)} /></In>
      <Flow T={T} a={[980, 390]} b={[1170, 390]} t0={pascal} c={LILAC} />
      <In T={T} at={calc} x={640} y={700}><Frac w={620} top={<Txt s="$20,000" size={60} c={NEG} />} bot={<Txt s="$20,000 + $20,000" size={52} />} /></In>
      <In T={T} at={half} x={1150} y={840} from="pop"><Big x={0} y={0} s="= ½" size={150} c={POS} /></In>
      <Burst T={T} at={half} x={1150} y={790} />
    </Sc>
    <Sc T={T} a={s2} b={funded}>
      <In T={T} at={s2} x={960} y={140}><Pill s="STEP 2" size={50} /></In>
      <g transform="translate(620,520)"><Barrier T={T} at={s2 + 0.1} w={620} up={up2} downL="max loss −10% · −$20,000" upL={T >= five + 0.4 ? "target +5% · +$10,000" : "target +10%"} seed={9} /></g>
      <In T={T} at={keep} x={620} y={850}><Pill s="the loss limit stays at 10%" size={32} /></In>
      <In T={T} at={calc2} x={1320} y={380}><Frac w={480} top={<Txt s="$20,000" size={60} c={NEG} />} bot={<Txt s="$20,000 + $10,000" size={50} />} /></In>
      {[0, 1, 2].map((i) => <In key={i} T={T} at={two3 + i * 0.14} x={1160 + i * 160} y={620} from="pop"><circle r={58} fill={i < 2 ? POS : "rgba(4,9,13,0.7)"} stroke={i < 2 ? POS : NEG} strokeWidth={4} />{i < 2 && <Check r={40} />}</In>)}
      <In T={T} at={pct} x={1320} y={810} from="pop"><Big x={0} y={0} s={SRC.odds.s2} size={150} c={POS} /></In>
      <Burst T={T} at={pct} x={1320} y={760} />
    </Sc>
    <Sc T={T} a={funded}>
      <In T={T} at={funded} x={660} y={500}><Stamp T={T} at={funded} s="FUNDED" c={POS} size={110} /></In>
      <In T={T} at={but} x={1010} y={500} from="pop"><Big x={0} y={36} s="≠" size={200} /></In>
      <In T={T} at={but + 0.2} x={1370} y={500}><Stamp T={T} at={but + 0.2} s="PAID" c={NEG} size={110} rot={7} /></In>
      <Burst T={T} at={funded} x={660} y={500} R={340} />
    </Sc>
  </>;
} };

export const A04: ActDef = { id: "04_payout", chapter: "Getting paid", el: (T, q) => {
  const [rule, eq, again, half, win, share, pay, chain, a, b, c, six, one6, guess, price, usd, refund, total, plug, sub, boom, yes] =
    ["rule", "eq", "again", "half", "win", "share", "pay", "chain", "a", "b", "c", "six", "one6", "guess", "price", "usd", "refund", "total", "plug", "sub", "boom", "yes"].map(q);
  const val = count(T, boom, 1.0, SRC.payout.ev);
  return <>
    <Sc T={T} a={0} b={win}>
      <In T={T} at={0.1} x={960} y={140}><Pill s="FUNDED ACCOUNT" size={46} /></In>
      <In T={T} at={0.6} x={960} y={250} out={rule}><Txt s="to get paid, it has to make money" size={44} /></In>
      <In T={T} at={rule} x={960} y={250} out={again}><Txt s="aim to make exactly what you're allowed to lose" size={44} c={GOLD} /></In>
      <g transform="translate(760,550)"><Barrier T={T} at={0.4} up={170} down={170} upL={T >= eq ? "target +10%" : "make money"} downL={T >= eq ? "max loss −10%" : "max loss"} seed={13} /></g>
      <In T={T} at={eq} x={1390} y={550} from="right"><Glow d="M0,-165 V165 M-22,-135 L0,-170 L22,-135 M-22,135 L0,170 L22,135" c="#fff" sw={3} /><Txt s="equal" x={70} y={12} a="start" size={46} /></In>
      <In T={T} at={again} x={1660} y={360} from="pop" out={half}><Coin T={T} r={95} flipAt={[again]} idle={3} /></In>
      <In T={T} at={half} x={1650} y={360} from="pop"><Big x={0} y={50} s={SRC.odds.funded} size={150} c={POS} /></In>
      <Burst T={T} at={half} x={1650} y={360} />
    </Sc>
    <Sc T={T} a={win} b={chain}>
      <In T={T} at={win} x={500} y={470} from="left"><Card w={500} h={240} col={POS}><Txt s={SRC.payout.gross} size={96} y={12} c={POS} /><Txt s="profit on the account" size={32} y={76} c={W(0.75)} /></Card></In>
      <In T={T} at={share} x={920} y={470} from="pop"><Big x={0} y={25} s="× 80%" size={96} /><Txt s="your share" y={90} size={32} c={W(0.75)} /></In>
      <In T={T} at={pay} x={1420} y={470} from="right"><Card w={500} h={240} col={GOLD} hot={pk(T, pay, 0.9)}><Txt s={SRC.payout.share} size={104} y={14} c={GOLD} w={500} /><Txt s="your payout" size={32} y={78} c={W(0.75)} /></Card></In>
      <Flow T={T} a={[640, 340]} b={[1360, 340]} t0={share} c={GOLD} />
      <Burst T={T} at={pay} x={1420} y={470} c={GOLD} R={320} />
      {Array.from({ length: 10 }, (_, i) => <In key={i} T={T} at={win + 0.3 + i * 0.1} x={510 + i * 100} y={760}><circle r={34} fill={i < 8 && T >= share ? "rgba(233,199,123,0.35)" : "rgba(166,235,197,0.14)"} stroke={i < 8 && T >= share ? GOLD : POS} strokeWidth={3} /><Txt s="$" size={36} y={13} /></In>)}
    </Sc>
    <Sc T={T} a={chain} b={price}>
      <In T={T} at={chain} x={960} y={140}><Pill s="all three, in a row" size={44} /></In>
      {([[a, SRC.odds.s1, "step 1", 360], [b, SRC.odds.s2, "step 2", 860], [c, SRC.odds.funded, "payout", 1360]] as const).map(([at, v, l, x], i) => <In key={l} T={T} at={chain + 0.3 + i * 0.25} x={x + 80} y={340} out={guess}>
        <Card w={330} h={200} col={T >= at ? POS : W(0.35)} hot={pk(T, at, 0.8)}><Txt s={T >= at ? v : "?"} size={76} y={10} c={T >= at ? POS : W(0.6)} /><Txt s={l} size={32} y={68} c={W(0.75)} /></Card>
        {i < 2 && <Txt s="×" x={250} y={20} size={70} c={W(0.7)} />}
      </In>)}
      <Flow T={T} a={[960, 460]} b={[960, 570]} t0={six - 0.3} t1={one6} lift={-20} />
      <In T={T} at={six} x={960} y={660} from="pop" out={guess}><Big x={0} y={0} s={SRC.odds.all} size={160} c={GOLD} /></In>
      <Burst T={T} at={six} x={960} y={610} c={GOLD} />
      <In T={T} at={one6} x={960} y={800} out={guess}><Squares T={T} at={one6} n={6} size={70} state={(i) => (i === 0 ? "win" : "fail")} /></In>
      <In T={T} at={guess} x={960} y={420}><Squares T={T} at={guess} n={6} size={180} gap={40} state={(i) => (i === 0 ? "win" : "fail")} /></In>
      <In T={T} at={guess + 1.4} x={960} y={660}><Txt s="five losses for every win" size={54} /></In>
      <In T={T} at={guess + 2.8} x={960} y={800} from="pop"><Pill s="still worth buying?" size={50} bg={GOLD} /></In>
    </Sc>
    <Sc T={T} a={price} b={plug}>
      <In T={T} at={price} x={470} y={360} from="left"><path d="M-260,-110 H150 L270,0 L150,110 H-260 Z" fill="rgba(255,155,143,0.12)" stroke={NEG} strokeWidth={3.5} /><circle cx={160} r={16} fill="none" stroke={NEG} strokeWidth={3} /><Txt s={SRC.ftmo.feeEur} size={100} x={-60} y={22} c={NEG} /><Txt s="the account fee" x={-60} y={78} size={30} c={W(0.75)} /></In>
      <In T={T} at={usd} x={1060} y={360} from="pop"><Big x={0} y={30} s={`≈ ${SRC.ftmo.feeUsd}`} size={104} /><Txt s="when he recorded it" y={96} size={30} c={W(0.7)} /></In>
      <Flow T={T} a={[760, 330]} b={[880, 330]} t0={usd} c={NEG} />
      <In T={T} at={refund} x={1560} y={360} from="right"><TickRing x={0} y={0} r={110} t={T} n={40} major={5} c={POS} spin={-30} /><Glow d="M70,-45 A85,85 0 1 0 82,20 M40,-52 L74,-45 L80,-80" c={POS} sw={6} /><Txt s="fee back" y={14} size={36} c={POS} /></In>
      <In T={T} at={refund + 0.6} x={1560} y={540}><Txt s="refunded with your first payout" size={30} c={W(0.8)} /></In>
      <In T={T} at={total} x={510} y={720}><Card w={360} h={150} col={GOLD}><Txt s={SRC.payout.share} size={70} y={24} c={GOLD} /></Card></In>
      <In T={T} at={total + 0.35} x={760} y={720} from="pop"><Txt s="+" size={80} y={26} /></In>
      <In T={T} at={total + 0.6} x={970} y={720}><Card w={300} h={150} col={POS}><Txt s={SRC.ftmo.feeUsd} size={70} y={24} c={POS} /></Card></In>
      <In T={T} at={total + 1.4} x={1200} y={720} from="pop"><Txt s="=" size={80} y={26} /></In>
      <In T={T} at={total + 1.7} x={1480} y={720} from="right"><Card w={420} h={170} col="#fff" hot={pk(T, total + 1.7, 1)}><Txt s={SRC.payout.withRefund} size={86} y={30} w={500} /></Card></In>
      <Burst T={T} at={total + 1.7} x={1480} y={720} c="#ffffff" />
    </Sc>
    <Sc T={T} a={plug}>
      <In T={T} at={plug} x={700} y={260} from="left"><Txt s={`⅙ × ${SRC.payout.withRefund}`} size={110} c={GOLD} /></In>
      <In T={T} at={sub} x={1320} y={260} from="right"><Txt s={`− ${SRC.ftmo.feeUsd}`} size={110} c={NEG} /></In>
      <Flow T={T} a={[800, 330]} b={[940, 450]} t0={boom - 0.5} t1={boom + 1.2} c={GOLD} /><Flow T={T} a={[1250, 330]} b={[1020, 450]} t0={boom - 0.5} t1={boom + 1.2} c={NEG} />
      <In T={T} at={boom} x={960} y={620} from="pop"><Big x={0} y={0} s={`+$${fmtN(Math.floor(val))}${T >= boom + 1.0 ? ".17" : ""}`} size={230} c={POS} /></In>
      <Burst T={T} at={boom + 1.0} x={960} y={540} R={500} />
      <In T={T} at={boom + 1.4} x={960} y={730}><Pill s="expected value per account, before costs" size={36} /></In>
      <In T={T} at={yes} x={960} y={870} from="pop"><g transform="translate(-320,0)"><Coin T={T} r={48} flipAt={[yes]} idle={3} /></g><Txt s="positive. With a coin." x={60} y={16} size={50} /></In>
    </Sc>
  </>;
} };

export const A05: ActDef = { id: "05_twelve", chapter: "Twelve accounts", el: (T, q) => {
  const [buy, two, ten, cost, inn, net, still, enjoy, strip, kill] = ["buy", "two", "ten", "cost", "in", "net", "still", "enjoy", "strip", "kill"].map(q);
  const v = count(T, net, 1.0, 19430);
  return <>
    <Sc T={T} a={0} b={enjoy}>
      <In T={T} at={0.1} x={960} y={130} out={buy}><Pill s="that's an average. Make it concrete." size={42} /></In>
      <In T={T} at={0.7} x={480} y={480} out={buy} from="left"><Txt s="+$1,619.17" size={80} c={POS} /><Txt s="average per account" y={60} size={34} c={W(0.75)} /></In>
      <In T={T} at={1.5} x={1450} y={480} out={buy} from="right"><Squares T={T} at={1.5} n={6} per={3} size={80} state={(i) => (i === 4 ? "win" : "fail")} /></In>
      <g transform={`translate(960,${lerp(480, 250, rp(T, cost - 0.4, 0.6, EIO))})`}>
        {T < buy && <Coin T={T} r={140} idle={3} />}
        <Squares T={T} at={buy} n={12} size={104} gap={26} stagger={0.1} state={(i) => (T >= two && (i === 2 || i === 8) ? "win" : T >= ten && T >= ten + i * 0.07 ? "fail" : "idle")} />
      </g>
      <In T={T} at={buy + 0.3} x={960} y={150} out={cost}><Pill s="buy 12 accounts" size={44} /></In>
      <In T={T} at={two} x={640} y={680} out={cost}><Big x={0} y={0} s="2 pay out" size={110} c={POS} /></In>
      <In T={T} at={ten} x={1300} y={680} out={cost}><Big x={0} y={0} s="10 blow up" size={110} c={NEG} /></In>
      <In T={T} at={cost} x={960} y={450}><Card w={1100} h={104} col={NEG} hot={pk(T, cost)}><Txt s="12 fees" x={-500} a="start" size={46} y={16} c={W(0.82)} /><Txt s={`−${SRC.twelve.cost}`} x={500} a="end" size={68} y={24} c={NEG} /></Card></In>
      <In T={T} at={inn} x={960} y={580}><Card w={1100} h={104} col={POS} hot={pk(T, inn)}><Txt s="2 payouts, with refunds" x={-500} a="start" size={46} y={16} c={W(0.82)} /><Txt s={`+${SRC.twelve.back}`} x={500} a="end" size={68} y={24} c={POS} /></Card></In>
      <In T={T} at={net} x={960} y={750} from="pop"><Big x={0} y={25} s={`+$${fmtN(v)}`} size={170} c={GOLD} /></In>
      <In T={T} at={net + 0.2} x={400} y={750} from="left"><Pill s="net, on paper" size={38} /></In>
      <Burst T={T} at={net + 1.0} x={960} y={720} c={GOLD} R={460} />
      <In T={T} at={still} x={1560} y={750} from="right"><g transform="translate(0,-14)"><Squares T={T} at={still} n={2} size={80} state={() => "win"} /></g><Txt s="+ 2 funded accounts" y={70} size={30} /></In>
    </Sc>
    <Sc T={T} a={enjoy}>
      <In T={T} at={enjoy} x={960} y={300} from="pop"><Big x={0} y={0} s={`+${SRC.twelve.net}`} size={190} c={GOLD} /></In>
      <In T={T} at={strip} x={620} y={500}><Card w={520} h={150} col={NEG}><Txt s="no trading costs yet" size={46} y={16} /></Card></In>
      <In T={T} at={strip + 1.0} x={1300} y={500}><Card w={520} h={150} col={NEG}><Txt s="no fine print yet" size={46} y={16} /></Card></In>
      <In T={T} at={strip + 0.4} x={860} y={425} from="pop"><Check r={36} ok={false} /></In>
      <In T={T} at={strip + 1.4} x={1540} y={425} from="pop"><Check r={36} ok={false} /></In>
      {[0, 1, 2, 3, 4].map((i) => <In key={i} T={T} at={kill + i * 0.16} x={520 + i * 220} y={770 + (i % 2) * 26} from="down"><Doc T={T + i} w={170} h={210} lines={6} col={NEG} scan={i === 2} /></In>)}
      <Burst T={T} at={kill} x={960} y={760} c={NEG} R={380} />
    </Sc>
  </>;
} };
