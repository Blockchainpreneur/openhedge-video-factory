import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Tests5 } from "../story";
import { Code04, Timeline04, Costs04, Nq04, Same04, Btc04, Acct04, Grow04, Years04, Real04, But04 } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_real"].words;
// 04_real — cues t1 code data costs roll btc gap unchk nq win pf same lol bt his acct grow land yr dd y22 real but. SFX: land cash, but riser.
const ID = "04_real";
export const B04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const data = c("data"), costs = c("costs"), nq = c("nq"), same = c("same"), bt = c("bt"), grow = c("grow"), y22 = c("y22");
  const D = (w: string, from: string) => wt(w, c(from)) - data;
  const TL = { bMin: 0, bFut: D("futures", "data"), bJan: D("january", "data"), bOct: D("october", "data"), bBtc: D("bitcoin", "btc"), bBin: D("binance", "btc"), b17: D("twenty", "btc"),
    bSil: D("silver", "gap"), bBefore: D("before", "gap"), bHis: D("so", "unchk"), bFive: D("five", "unchk"), bUn: D("unchecked", "unchk") };
  const off = c("btc") - data;
  return [
    // t1 · ladder, step 1
    { at: 0, native: true, el: (t) => <Tests5 t={t} step={1} /> },
    // code · </> on "coded", checks on "every", frame on "description"
    { at: c("code"), native: true, el: (t) => <Code04 t={t} bCoded={R("coded", "code")} bEvery={R("every", "code")} bDesc={R("description", "code")} /> },
    // data · "1-minute data", futures + CME on "futures", bar Jan 2020 → Oct 2026
    { at: data, native: true, el: (t) => <Timeline04 t={t} {...TL} /> },
    // costs / roll · $4.50 on "four", loop on "round", 1 tick on "one", fills on "every", roll on cue, jumps on "rolling"
    { at: costs, native: true, el: (t) => { const K = (w: string, f: string) => wt(w, c(f)) - costs; return <Costs04 t={t} bFour={0} bRound={K("round", "costs")} bTick={K("one", "costs")} bFill={K("every", "costs")} bRoll={K("and", "roll")} bRolling={K("rolling", "roll")} />; } },
    // btc → unchk · the same timeline resumes: Bitcoin row on "Bitcoin", Binance logo, 2017 bar on "twenty"; silver "no data"; futures before 2020 hatched on "before"; his test bar on "so", "5 years" on "five", "unchecked"
    { at: c("btc"), native: true, el: (t) => <Timeline04 t={t + off} {...TL} /> },
    // nq → pf · 47 dots on "forty-seven", 55.3% on "fifty-five", PF ring on "profit" → 1.88 lands on the last "eight"
    { at: nq, native: true, el: (t) => <Nq04 t={t} b47={R("forty-seven", "nq")} bWin={wt("fifty-five", c("win")) - nq} bPF={wt("profit", c("pf")) - nq} bLand={wt("eight", wt("eight", c("pf")) + 0.05) - nq + 0.2} /> },
    // same → lol · "=" on "exact", his ring on "whole", the rings merge on "statistics", gold on "humor"
    { at: same, native: true, el: (t) => <Same04 t={t} bExact={R("exact", "same")} bWhole={R("whole", "same")} bStat={wt("statistics", c("lol")) - same} bHumor={wt("humor", c("lol")) - same} /> },
    // bt → his · 67 on "sixty-seven", 66 on "sixty-six", +1
    { at: bt, native: true, el: (t) => <Btc04 t={t} b67={R("sixty-seven", "bt")} b66={wt("sixty-six", c("his")) - bt} /> },
    // acct · four market rings on their words, one account on "one", 2% on "two"
    { at: c("acct"), native: true, el: (t) => <Acct04 t={t} on={[R("s", "acct"), R("nasdaq", "acct"), R("gold", "acct"), R("bitcoin", "acct")]} bOne={R("one", "acct")} bTwo={R("two", "acct")} /> },
    // grow → dd · $100,000 on "hundred", count from "becomes", CASH lands $684,862 on "sixty-two"; 33.5% on "thirty-three"; underwater on "maximum", −27.7% on "twenty-seven"
    { at: grow, native: true, el: (t) => { const G = (w: string, f: string) => wt(w, c(f)) - grow;
        return <Grow04 t={t} bHun={G("hundred", "grow")} bGo={G("becomes", "grow")} bLand={G("sixty-two", "land") + 0.25} bYr={G("thirty-three", "yr")} bDD={G("maximum", "dd")} bDDL={G("twenty-seven", "dd")} />; } },
    // y22 · other years mint on "twenty-two", 2022 coral on "only", −16.6% on "sixteen"
    { at: y22, native: true, el: (t) => <Years04 t={t} bOther={R("twenty-two", "y22")} bOnly={R("only", "y22")} b166={R("sixteen", "y22")} /> },
    // real · checks on "didn't"
    { at: c("real"), native: true, el: (t) => <Real04 t={t} bOn={R("didn", "real")} /> },
    // but · RISER: check on "works", "?" on "doesn't"
    { at: c("but"), native: true, el: (t) => <But04 t={t} bWorks={R("works", "but")} bQ={R("doesn", "but")} /> },
  ];
} };
