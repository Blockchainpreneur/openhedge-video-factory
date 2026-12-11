import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { BuySell, FourSignals, Rules152, RandomBuys, Dart, HoldSell, SameEntries, RuleVsRandom } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_setup"].words;
// 03_setup — cues: buy sell one t200 dc macd rsi four all n152 setup hk rs bank goog dart hold rule d179 year same only beat easy dumb
// SFX hit: dart (thud → the dart lands on the cue).
const ID = "03_setup";
export const E03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const A = (w: string, from: string) => wt(w, c(from));
  const one = c("one"), all = c("all"), setup = c("setup"), goog = c("goog"), hold = c("hold"), same = c("same"), beat = c("beat");
  return [
    // buy · the buy lands crisp on "buy."; sell · a cloud of coral candidates; "?" on "sell."
    { at: 0, native: true, el: (t) => <BuySell t={t} bBuy={A("buy", "buy")} bSell={c("sell")} bQ={A("sell", "sell")} /> },
    // one · GOOGL 2021–2022; rows ghost in on "four textbook"; each row fires to its count (4 · 1 · 17 · 9) on the number word; 31 on "thirty-one"; all on one stock
    { at: one, native: true, el: (t) => <FourSignals t={t} b={{ g: A("google", "one") - one, y21: A("twenty-one", "one") - one, y22: A("twenty-two", "one") - one, pre: A("four", "one") - one,
      rows: [[c("t200") - one, A("four", "t200") - one], [c("dc") - one, A("once", "dc") - one], [c("macd") - one, A("seventeen", "macd") + 0.3 - one], [c("rsi") - one, A("nine", "rsi") - one]],
      four: c("four") - one, c31: A("thirty-one", "four") - one, one: A("one", "four") - one }} /> },
    // all → n152 · 31 spokes grow to 152 (lands on "fifty-two", holds 1.5 s); "sell rules"
    { at: all, native: true, el: (t) => <Rules152 t={t} c0={0.35} land={A("fifty-two", "n152") - all} bRules={A("sell", "n152") - all} /> },
    // setup → hk → rs → bank · the 2018–2026 grid; 100,000 buys (lands ≈ "thousand"); random stock × random day → next open; bankrupt ✕ rows
    { at: setup, native: true, el: (t) => <RandomBuys t={t} bGrid={0.2} c0={c("hk") - setup} land={A("thousand", "hk") + 0.25 - setup} bStock={A("stock", "rs") - setup} bDay={A("day", "rs") - setup}
      bOpen={A("open", "rs") - setup} bBank={c("bank") - setup} bTeach={A("teach", "bank") - setup} /> },
    // goog · GOOGL + 2021-01-13; dart (THUD on the cue); "no indicator" / "no chart" struck; board pulses on "dart"
    { at: goog, native: true, el: (t) => <Dart t={t} bDate={A("january", "goog") - goog} bHit={c("dart") - goog} bInd={A("indicator", "dart") - goog} bChart={A("chart", "dart") - goog} bDart={A("dart", "dart") - goog} /> },
    // hold → rule → d179 → year · day counter sweeps to 179 on "seventy-nine" (holds 4 s); 50-day on rule; "close < 50-day"; 1 year max
    { at: hold, native: true, el: (t) => <HoldSell t={t} c0={A("hold", "hold") - hold} land={A("seventy-nine", "d179") - hold} bRule={c("rule") - hold} bClose={A("close", "rule") - hold} bYear={c("year") - hold} /> },
    // same → only · one entry, many exits; "100,000 entries" on "hundred"; exits drop to the time axis on "only"; "when it sells"
    { at: same, native: true, el: (t) => <SameEntries t={t} bHk={A("hundred", "same") - same} bOnly={c("only") - same} bWhen={A("when", "only") - same} /> },
    // beat → easy → dumb · rule vs random; "rule > random" on "beat"; die slams on "random"; ✓ on "easy"; die droops on "dumb"; "?" on "Right?"
    { at: beat, native: true, el: (t) => <RuleVsRandom t={t} bBeat={A("beat", "beat") - beat} bRand={A("random", "beat") - beat} bEasy={A("easy", "easy") - beat} bDumb={A("dumb", "dumb") - beat} bQ={A("right", "dumb") - 0.25 - beat} /> },
  ];
} };
