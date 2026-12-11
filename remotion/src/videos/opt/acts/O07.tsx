import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Board } from "../story";
import { PAYOFF } from "../motifs";
import { SRC } from "../data";
import { Stat07, Strad07, Tariff07, Crash07, Stop07, Worse07, Eleven07, Quiet07, Sellers07 } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_naked"].words;
// 07_naked — 0DTE condors, the naked straddle, the stop loss (dur 84.9 s). SFX: n30k (crash), n11 (stamp), profit (scratch).
const ID = "07_naked";
const Z = SRC.odte;
const mx = (v: number) => Math.max(0, v);
const NARROW = (S: number) => 0.2 - mx(-0.12 - S) + mx(-0.42 - S) - mx(S - 0.12) + mx(S - 0.42); // condor with the short strikes closer to the price (illustrative)
export const O07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const ic = [R("both", "ic"), R("eighty-five", "ic"), c("n37k") - c("ic"), R("thirty-seven", "ic", "n37k")]; // 1.50 2.84 4.86 5.31
  const I2 = "ic20";
  const ic2 = [R("price", I2), R("seventy-one", I2), c("n67k") - c(I2), R("sixty-seven", I2, "n67k")]; // .60 1.72 3.63 3.93
  const ST = "strad";
  const sd = [c("naked") - c(ST), R("call", ST, "naked"), R("put", ST, "naked"), R("no", ST, "naked"), c("n58") - c(ST), R("fifty-eight", ST, "n58"), c("n64k") - c(ST), R("sixty-four", ST, "n64k")]; // 1.31 1.42 2.02 3.51 4.71 5.08 7.10 7.48
  const AP = "apr";
  const ap = [R("worst", AP), R("april", AP), c("tariff") - c(AP), R("sent", AP, "tariff"), R("nine", AP, "tariff"), R("afternoon", AP, "tariff")]; // .22 1.34 3.66 4.56 5.90 7.77
  const CR = "n30k";
  const cr = [R("contract", CR), R("thirty", CR), R("drawdown", CR, "joke"), R("career", CR, "joke")]; // .23 1.28 4.71 6.13
  const SP = "stop";
  const sp = [R("stop", SP), R("buying", SP, "rule"), R("twice", SP, "rule"), R("collected", SP, "rule")]; // 1.49 3.36 4.56 5.38
  const WO = "worse";
  const m2 = wt("minus", wt("forty-two", c("n25k")) + 0.1);
  const wo = [R("worse", WO), R("put", WO, "n25k"), R("minus", WO, "n25k"), R("nineteen", WO, "n25k"), m2 - c(WO), wt("twenty-five", m2) - c(WO)]; // 1.19 2.35 3.36 3.81 6.58 6.87
  const EL = "n11";
  const el = [R("calendar", EL), R("every", EL), R("year", EL), R("eleven", EL)]; // 1.49 1.12 1.94 2.54
  const QU = "quiet";
  const qu = [R("thirteenth", QU), c("n1007") - c(QU), R("ten", QU, "n1007"), c("seven") - c(QU), R("twitched", QU, "twitch"), c("profit") - c(QU), R("profit", QU, "profit"), R("protected", QU, "joke2")]; // .75 2.34 3.66 4.71 6.73 7.85 9.42 10.91
  const land = R("loses", "tier"); // 2.62
  const SE = "sellers";
  const se = [R("lose", SE), R("buy", SE, "hook"), R("gurus", SE, "hook")]; // .94 2.66 3.66
  return [
    // ic/n85/n37k · iron condor payoff, both wings ring on "both"; field → 85% on "eighty-five"; "−$37,465" lands on "thirty-seven"
    { at: 0, native: true, el: (t) => <Stat07 t={t} b={ic} f={PAYOFF.condor} id="o07ic" win={Z.condor10.win / 100} pctS="85%" total={Z.condor10.total} label="iron condor" hlWing /> },
    // ic20/n715/n67k · narrower condor over the dashed ghost of the first; 71.5%; "−$67,103"
    { at: c(I2), native: true, el: (t) => <Stat07 t={t} b={ic2} f={NARROW} ghost={PAYOFF.condor} id="o07i2" win={Z.condor20.win / 100} pctS="71.5%" total={Z.condor20.total} label="closer to the price" /> },
    // strad/naked/n58/n64k · short straddle Λ; sell call / sell put legs; wings struck "no protection"; 58%; "−$64,327"
    { at: c(ST), native: true, el: (t) => <Strad07 t={t} b={sd} /> },
    // apr/tariff · worst day 9 Apr 2025; the price dot runs down the right leg; bolt "+9.5%" on "nine"
    { at: c(AP), native: true, el: (t) => <Tariff07 t={t} b={ap} /> },
    // n30k/joke · CRASH: the right leg snaps; "−$30,372" lands on "thirty"; "not a drawdown" / "career change"
    { at: c(CR), native: true, el: (t) => <Crash07 t={t} b={cr} /> },
    // stop/rule · credit line, "stop loss", buy-back arrow, coral stop at "2× credit" + TollGate
    { at: c(SP), native: true, el: (t) => <Stop07 t={t} b={sp} /> },
    // worse/n25k · "−$19,942" → "−$25,261"
    { at: c(WO), native: true, el: (t) => <Worse07 t={t} b={wo} /> },
    // n11 · STAMP: seal ring slams; 11 year ticks turn coral; "11 / 11" on "eleven"
    { at: c(EL), native: true, el: (t) => <Eleven07 t={t} b={el} /> },
    // quiet…joke2 · $0.80 at 10:00 → stop $1.60 at 10:07 (7 min); SCRATCH on profit: dashed would-have path, "+$78"; GOLD shield on "protected"
    { at: c(QU), native: true, el: (t) => <Quiet07 t={t} b={qu} /> },
    // tier · the board: chips 8, 9 land in "Loses money" on "loses"
    { at: c("tier"), native: true, el: (t) => <Board t={t} show={[0, 1, 2, 3, 4, 5, 6, 7]} land={[[8, land], [9, land + 0.35]]} hl={3} /> },
    // sellers/hook · seller Λ dims, buyer V lights on "buy", "?" on "gurus"
    { at: c(SE), native: true, el: (t) => <Sellers07 t={t} b={se} /> },
  ];
} };
