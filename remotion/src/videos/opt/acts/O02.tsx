import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark, Board } from "../story";
import { Svg, Pill, rp } from "../motifs";
import { PersonBadge, LogoAt } from "../../gpt2/media";
import { ordered } from "../../bots/figs/10";
import { OneMinute, CallRight, PutMirror, Premium, SellerRisk, NobelFormula, AllSell, SmallBig, Overpay, Yardstick, HeroLine, HeroGlow, EightRing, BottomSweep, StratOne, Monthly, MonthHook } from "../figs/02";
// 02_setup — cues a call put prem seller nobel | most small big only test | yard sp n113 hero | eight tiers t1 t5 go pays hook (dur 63.7 s).
// SFX: t5 whoosh (the bottom tier sweeps coral). Printed numbers: 1 minute · S&P 500 · 1989 / 2026 · 11.3% / yr · 8 · 1..8 · STRATEGY 1 OF 8.
const ID = "02_setup";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const O02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = c(from)) => wt(w, after) - c(from);
  const a: [number] = [R("minute", "a")];
  const call: [number, number, number, number, number] = [R("right", "call"), R("s", "call", c("call") + 1.5), R("fixed", "call"), R("strike", "call"), R("until", "call")];
  const put: [number, number] = [R("sell", "put"), R("strike", "put")];
  const prem: [number, number] = [R("pays", "prem"), R("premium", "prem")];
  const sell: [number, number] = [R("collects", "seller"), R("risk", "seller")];
  const nob: [number, number, number] = [R("robert", "nobel"), R("nobel", "nobel"), R("working", "nobel")];
  const most: [number, number] = [R("internet", "most"), R("selling", "most")];
  const sb: [number, number, number, number] = [R("premium", "small"), R("every", "small"), R("big", "small"), R("payout", "small")];
  const only: [number, number] = [R("buyers", "only"), R("much", "only")];
  const test = R("testing", "test");
  const yard: [number] = [R("yardstick", "yard")];
  const sp: [number, number, number] = [R("dividends", "sp"), R("nineteen", "sp"), R("eleven", "sp")];
  const hero: [number, number] = [R("doing", "hero"), R("hero", "hero", c("hero") + 1)];
  const eight: [number] = [R("strategies", "eight")];
  const t1 = R("almost", "tiers", c("t1"));
  const t5: [number] = [R("one", "t5")];
  const go: [number] = [R("popular", "go")];
  const pays: [number, number] = [R("every", "pays"), R("month", "pays")];
  return ordered(ID, [
    // a · stopwatch ring sweeps once ("one minute"); axis draws
    { at: 0, native: true, el: (t) => <OneMinute t={t} b={a} /> },
    // call · long call draws on; S&P 500; strike tick on "fixed", label on "strike"; expiry ring on "until"
    { at: c("call"), native: true, el: (t) => <CallRight t={t} b={call} /> },
    // put · the call mirrors into the put; "right to sell"; strike rings
    { at: c("put"), native: true, el: (t) => <PutMirror t={t} b={put} /> },
    // prem · coin arcs buyer → seller on "pays"; "premium"
    { at: c("prem"), native: true, el: (t) => <Premium t={t} b={prem} /> },
    // seller · payoff flips (short put, GOLD); "collects"; coral risk on "risk"
    { at: c("seller"), native: true, el: (t) => <SellerRisk t={t} b={sell} /> },
    // nobel · Scholes, Merton on "Robert", Nobel logo on "Nobel", formula on "working"
    { at: c("nobel"), native: true, el: (t) => <><NobelFormula t={t} b={nob} />
      <PersonBadge slug="myron-scholes" name="Myron Scholes" t={t} at={0} x={560} y={340} r={150} />
      <PersonBadge slug="robert-merton" name="Robert Merton" t={t} at={nob[0] - 0.1} x={1360} y={340} r={150} />
      <LogoAt slug="nobel-prize" t={t} at={nob[1] - 0.1} x={960} y={330} h={140} /></> },
    // most · 8 payoff glyphs; all turn GOLD on "selling"
    { at: c("most"), native: true, el: (t) => <AllSell t={t} b={most} /> },
    // small / big · sawtooth of tiny mint ticks; dashed coral warning on "every"; one big coral drop on "big"
    { at: c("small"), native: true, el: (t) => <SmallBig t={t} b={sb} /> },
    // only · balance beam tips on "much"; "buyers overpay?"
    { at: c("only"), native: true, el: (t) => <Overpay t={t} b={only} /> },
    // test · "?"
    { at: c("test"), native: true, el: (t) => <><QMark t={t} y={440} size={300} /><Svg><Pill x={960} y={860} s="testing" size={34} o={rp(t, test - 0.1, 0.3)} /></Svg></> },
    // yard · a ruler of 37 year ticks
    { at: c("yard"), native: true, el: (t) => <Yardstick t={t} b={yard} /> },
    // sp / n113 · S&P 500 line draws from "dividends"; 1989 lights on "nineteen"; 11.3% / yr slams on "eleven"
    { at: c("sp"), native: true, el: (t) => <HeroLine t={t} b={sp} /> },
    // hero · line glows "doing nothing"; rings + "the hero" on "hero"
    { at: c("hero"), native: true, el: (t) => <HeroGlow t={t} b={hero} /> },
    // eight · 8 payoff glyphs around a ring
    { at: c("eight"), native: true, el: (t) => <EightRing t={t} b={eight} /> },
    // tiers / t1 · tier board rails appear on "five tiers"; top tier highlighted on "almost"
    { at: c("tiers"), native: true, el: (t) => <Board t={t} beats={[0.25, 0.4, 0.55, 0.7, 0.85]} hl={t >= t1 - 0.1 ? 0 : -1} /> },
    // t5 · WHOOSH: bottom tier lit, coral sweep along its rail; "1 day" ring on "one"
    { at: c("t5"), native: true, el: (t) => <Board t={t + 2} hl={4}><BottomSweep t={t} b={t5} /></Board> },
    // go · STRATEGY 1 OF 8 + covered-call payoff; "most popular"
    { at: c("go"), native: true, el: (t) => <StratOne t={t} b={go} /> },
    // pays · 12 month arcs light mint, a coin per month
    { at: c("pays"), native: true, el: (t) => <Monthly t={t} b={pays} /> },
    // hook · one month turns coral + "?"
    { at: c("hook"), native: true, el: (t) => <MonthHook t={t} /> },
  ]);
} };
