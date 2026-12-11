// 09_trade — Q5 "Can you trade it?" (dur 65.6 s). SFX hits:
// s5 big_reveal (ladder rung 5 coral rings+rays) · first clock_ticking (MinuteRing starts, gold pulse) · jump whoosh_fast (mint arrow shoots in)
// · cost coin_single (gold coin pops + rings) · k49 riser_1s(end)+crash (coral rings converge 1 s, "−$49,305" slams + shake) · x2 pill_down ("2× worse than random" drops)
// · n7926 ROLL 1.60 s ("7,926" counts, lands, holds) · k571 crash ("−$571,030" slams + shake, bar grows TO SCALE) · joke pop ("donation" pops)
// · fade whoosh_reverse (arrow flips) · k15 cash (mint rings + gold rays on the result slot) · luck10 coin_single (coin into the 100 baskets)
// · algo data_stream (gold packets stream into the MinuteRing) · exit impact_heavy (door slams, shake, white rings).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Q09, Rule09, Loss09, All09, Joke09, Fade09, Luck09, Algo09 } from "../figs/09";

const ID = "09_trade";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string] | number)[]) => xs.map((x) => (typeof x === "number" ? x : typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const rule = rel("rule", [["post", "rule"], ["lands", "rule"], "first", ["minute", "first"], "jump", ["same", "jump"], "hold", ["fifteen", "hold"], "cost", ["nasdaq", "cost"], ["forty-five", "cost"], ["round", "cost"], "pred"]);
  const loss = rel("t3", [["tariff", "t3"], ["china", "t3"], ["fed", "t3"], "k49", ["thousand", "k49"], ["five", "k49"], ["hundred", "k102"], ["lost", "k102"], "x2", ["bad", "x2"], ["random", "x2"]]);
  const all = rel("all", ["n7926", ["trades", "n7926"], "k571", ["thousand", "k571"], "fast", ["million", "fast"], ["lost", "fast"], ["fast", "fast"]]);
  const joke = rel("joke", [["fast", "joke"], ["edge", "joke"], ["second", "joke"], ["fastest", "joke"], ["donation", "joke"]]);
  const fade = rel("fade", [["flipped", "fade"], ["against", "fade"], ["first", "fade"], "k15", ["big", "k15"], ["plus", "k15"], ["forty", "k15"]]);
  const luck = rel("luck10", [["ten", "luck10"], ["baskets", "luck10"], ["well", "luck10"], ["edge", "aft"], ["lucky", "aft"]]);
  const alg = c("algo"), algs = wt("algorithms", alg);
  const algo = rel("why", ["algo", ["read", "algo"], algs, wt("read", algs), wt("traded", algs), wt("left", algs), "exit", ["news", "exit"], ["providing", "exit"], ["exit", "exit"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Q09 t={t} b={[wt("trade", 0)]} /> },
    { at: c("rule"), native: true, el: (t) => <Rule09 t={t} b={rule} /> },
    { at: c("t3"), native: true, el: (t) => <Loss09 t={t} b={loss} /> },
    { at: c("all"), native: true, el: (t) => <All09 t={t} b={all} /> },
    { at: c("joke"), native: true, el: (t) => <Joke09 t={t} b={joke} /> },
    { at: c("fade"), native: true, el: (t) => <Fade09 t={t} b={fade} /> },
    { at: c("luck10"), native: true, el: (t) => <Luck09 t={t} b={luck} /> },
    { at: c("why"), native: true, el: (t) => <Algo09 t={t} b={algo} /> },
  ]);
} };
