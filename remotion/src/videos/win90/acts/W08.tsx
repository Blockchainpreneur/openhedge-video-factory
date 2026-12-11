// 08_candle — ROUND 5: the candle (dur 105.8 s, the climax). Cues s5…hook; every SFX cue gets its hit in figs/08 (see each figure's header).
// SFX: s5 big_reveal · one whoosh_slow · open tick · drop pluck_down · fill confirm · high pluck_up · win tension · know glitch · ohlc type_burst · order impact_soft
// · a whoosh_reverse (path A coral) · before error · b whoosh (path B mint) · happy sparkle ("ASSUMED: B") · tv paper_slide · opt switch · same whoosh_tick · only laser_zap
// · guess tension · w925 R→big_reveal (92.5) · m78 pop_bubble_multi · sep whoosh · w948 pill_up · rth switch · w977 pill_up · two transition · honest pill_down (79.6)
// · optim pill_up (94.8) · his reveal (89–91) · where zap_link · how pop · cant impact_soft · lives ding_low · inside data_scan · p657 ROLL 1.2 · unk glitch_down · prov R→
// · close switch · w815 slam (81.5) · hook whoosh_reverse (→ 81.3).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round08, Scene08, Tv08, Opt08, Dial08, Line08 } from "../figs/08";

const ID = "08_candle";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  /** local beats for a spec starting at cue `s0`: ":cue" or [word, after-cue]. */
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const b0 = B("s5", [["candle", "s5"]]);
  const b1 = B("one", [["single", "one"], ["candle", "one"], ":open", ["support", "open"], ":drop", ["level", "drop"], ":fill", ":high", ["five", "high"], ":win", ":know",
    ":ohlc", ["open", "ohlc"], ["high", "ohlc"], ["low", "ohlc"], ["close", "ohlc"], ":order", ["order", "order"], ":a", ["first", "a"], ":before", ["in", "before"],
    ":b", ["after", "b"], ["win", "b"], ":happy", ["backtests", "happy"], ["eyes", "happy"], ["happy", "happy"]]);
  const b2 = B("tv", [["tradingview", "tv"], ["help", "tv"], ["default", "tv"], ["assumes", "tv"], ["path", "tv"], ["bar", "tv"]]);
  const b3 = B("opt", [["backtester", "opt"], ["optimistic", "opt"], ":same", ["rules", "same"], ["data", "same"], ":only", ["change", "only"], ["target", "only"],
    ["inside", "only"], ["counts", "only"], ["win", "only"]]);
  const b4 = B("guess", [":w925", ["percent", "w925"], ":m78", ["months", "m78"], ["eighty-nine", "m78"], ":sep", ":w948", ":rth", ":w977"]);
  const b5 = B("two", [["two", "two"], ["numbers", "two"], ":honest", ["prove", "honest"], ["seventy-nine", "honest"], ":optim", ["backtest", "optim"], ["ninety-four", "optim"],
    ":his", ["between", "his"], ":where", ["ambiguous", "where"], ["counted", "where"], ":how", ["software", "how"], ["eyeballing", "how"], ["discretion", "how"],
    ":cant", ["data", "cant"], ":lives", ["lives", "lives"], ":inside", ["sample", "inside"], ":p657", ["inside", "p657"], ":unk", ["unknown", "unk"],
    ":prov", ["prove", "prov"], ":close", ["target", "close"], ":w815", ":hook", ["started", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round08 t={t} b={b0} /> },
    { at: c("one"), native: true, el: (t) => <Scene08 t={t} b={b1} /> },
    { at: c("tv"), native: true, el: (t) => <Tv08 t={t} b={b2} /> },
    { at: c("opt"), native: true, el: (t) => <Opt08 t={t} b={b3} /> },
    { at: c("guess"), native: true, el: (t) => <Dial08 t={t} b={b4} /> },
    { at: c("two"), native: true, el: (t) => <Line08 t={t} b={b5} /> },
  ]);
} };
