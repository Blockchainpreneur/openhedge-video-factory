// 04_election — ROUND 2: election night 2024 (dur 58.4 s). SFX: s2 big_reveal (ladder lights round 2), b15 cash (packets pour into the "who wins?" ring; "$1.5B" lands on its word),
// six pill_up ("6 pm" pill pops, Thermo → 61 %), ten impact_soft (hand lands at 10 pm + pulse, Thermo → 83 %), nq riser_1s + slam (Nasdaq slams in, bars TO SCALE +1.1 % → +1.2 %),
// lead zap_link (race: futures first; WhoFirst p −0.7 "futures 10–30 min ahead"), score stamp ("2 ROUNDS" stamp, crowd "0"). Ends on "?" over round 3.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round2, B15, Six, Mean, LineUp, Ten, Nq, Lead, Joke04, Score, Hook04 } from "../figs/04";
const ID = "04_election";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const K04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const b2 = rel("s2", [["night", "s2"], ["twenty", "s2"]]);
  const bb = rel("b15", [["biggest", "b15"], ["one", "b15"], ["who", "b15"], ["history", "b15"], ["billion", "b15"]]);
  const bs = rel("six", [["sixty-one", "six"], "morn", ["hundred", "morn"], ["trump", "six"]]);
  const bm = [...rel("mean", [["wall", "mean"], "dollar", ["stronger", "dollar"], ["higher", "dollar"]]), wt("higher", wt("yields", c("dollar"))) - c("mean"), wt("same", c("mean")) - c("mean")];
  const bl = rel("line", [["nasdaq", "line"], ["euro", "line"], ["treasury", "line"], ["minute", "line"], ["odds", "line"]]);
  const bt = rel("ten", [["eighty-three", "ten"], ["still", "ten"], ["bettors", "ten"]]);
  const bn = rel("nq", [["one", "nq"], "mid", ["tenth", "mid"], ["only", "mid"]]);
  const bd = rel("lead", [["moved", "lead"], ["before", "lead"], ["odds", "lead"], ["not", "lead"], "one"]);
  const bj = rel("joke", [["terminals", "joke"], ["decided", "joke"], ["app", "joke"], ["waiting", "joke"], ["tv", "joke"], ["call", "joke"]]);
  const bc = rel("score", [["zero", "score"], ["crowd", "score"]]);
  const bh = rel("hook", [["round", "hook"], ["everyone", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round2 t={t} b={b2} /> },
    { at: c("b15"), native: true, el: (t) => <B15 t={t} b={bb} /> },
    { at: c("six"), native: true, el: (t) => <Six t={t} b={bs} /> },
    { at: c("mean"), native: true, el: (t) => <Mean t={t} b={bm} /> },
    { at: c("line"), native: true, el: (t) => <LineUp t={t} b={bl} /> },
    { at: c("ten"), native: true, el: (t) => <Ten t={t} b={bt} /> },
    { at: c("nq"), native: true, el: (t) => <Nq t={t} b={bn} /> },
    { at: c("lead"), native: true, el: (t) => <Lead t={t} b={bd} /> },
    { at: c("joke"), native: true, el: (t) => <Joke04 t={t} b={bj} /> },
    { at: c("score"), native: true, el: (t) => <Score t={t} b={bc} /> },
    { at: c("hook"), native: true, el: (t) => <Hook04 t={t} b={bh} /> },
  ]);
} };
