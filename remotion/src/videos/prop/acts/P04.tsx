// 04_real — the lab on real data (dur 108.0 s). SFX: data data_stream (minute stream draws), m7 pop_bubble_multi (market pills pop),
// s9 type_burst (strategy names type in), n63 slam ("63"), flip/cost coin_single (coin), c122 pill_down ("$1.22" drops), shuffle whoosh_digital
// (blocks cut), k1000 ROLL 1.40 s ("1,000" lives), s900 impact_soft (swing band), twobad glass_crack (crack), guess heartbeat (fields pulse),
// p47 pill_down, p63 riser+reveal (rings), k887 cash, seeds data_scan (scan line), nq pill_up (bar + logo), eu blip_error (euro slot blinks), tip coin_single.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Data04, Markets7, Strats9, CoinClock, Costs04, History04, Shuffle04, Risk900, Guess04, Markets04, CostMove04, Tip04 } from "../figs/04";
const ID = "04_real";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  // local times (s after the spec's own cue), resolved here; w = [word, after-cue] or a cue name
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const data = rel("data", [["january", "data"], ["october", "data"], "hours", ["flat", "hours"]]);
  const m7 = rel("m7", [["micro", "m7"], ["nasdaq", "mk"], ["s", "mk"], ["dow", "mk"], ["russell", "mk"], ["crude", "mk2"], ["gold", "mk2"], ["euro", "mk2"]]);
  const s9 = rel("s9", [["nine", "s9"], "text", ["not", "text"], "orb", "vwap", "rsi", "boll", "ict", "n63"]);
  const fl = rel("flip", [["coin", "flip"], "rt", ["nine", "rt"], ["two", "rt"], ["direction", "rd"], "hold", ["hour", "hold"]]);
  const co = rel("cost", [["topstep", "cost"], "c122", ["round", "c122"], "tick", ["in", "tick"], ["out", "tick"]]);
  const hi = rel("hist", [["one", "hist"], "order", ["days", "order"]]);
  const sh = rel("shuffle", [["cut", "shuffle"], ["one-month", "shuffle"], "k1000", ["fourteen", "k1000"], ["lives", "k1000"]]);
  const fa = rel("fair", [["same", "fair"], "s900", ["nine", "s900"], "twobad", ["days", "twobad"], ["out", "twobad"]]);
  const gu = rel("guess", ["one", "p47", "five", "p63", "k887", ["eight", "k887"]]);
  const wk = rel("works", [["works", "works"], "market", "seeds", "nq", ["eighty-seven", "nq"], "sp", ["forty-five", "sp"], "eu", ["zero", "eu"]]);
  const wy = rel("why", [["cost", "why"], ["movement", "why"], "nqmove", ["costs", "nqmove"], "eumove", ["eats", "eumove"], ["whole", "eumove"]]);
  const tp = rel("tip", [["more", "tip"], ["bill", "tip"], "hook", ["victim", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Data04 t={t} b={data} /> },
    { at: c("m7"), native: true, el: (t) => <Markets7 t={t} b={m7} /> },
    { at: c("s9"), native: true, el: (t) => <Strats9 t={t} b={s9} /> },
    { at: c("flip"), native: true, el: (t) => <CoinClock t={t} b={fl} /> },
    { at: c("cost"), native: true, el: (t) => <Costs04 t={t} b={co} /> },
    { at: c("hist"), native: true, el: (t) => <History04 t={t} b={hi} /> },
    { at: c("shuffle"), native: true, el: (t) => <Shuffle04 t={t} b={sh} /> },
    { at: c("fair"), native: true, el: (t) => <Risk900 t={t} b={fa} /> },
    { at: c("guess"), native: true, el: (t) => <Guess04 t={t} b={gu} /> },
    { at: c("works"), native: true, el: (t) => <Markets04 t={t} b={wk} /> },
    { at: c("why"), native: true, el: (t) => <CostMove04 t={t} b={wy} /> },
    { at: c("tip"), native: true, el: (t) => <Tip04 t={t} b={tp} /> },
  ]);
} };
