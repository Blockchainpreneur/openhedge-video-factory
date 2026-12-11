import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Board } from "../story";
import { ordered, range, Straddle08, Fed08, Ring51, Noon08, Fed37, Calendar08, Priced08, VolWave08, Svxy08, Nobel08, Rule08, Hook08, FullMark08 } from "../figs/08";
// 08_fed — cues: s7 fed n51 noon guess n37 n11k | knew cal joke n358 n337 seller tier | s8 svxy years feb n83 day aug never nobel rule bottom | full none hook.
// SFX hits: n83 (crash → the SVXY line falls off the cliff exactly on the cue, inside the Svxy08 spec), hook (riser → TwoSides returns, both sides
// turn coral, "?" swells in the centre).  Chips: 10 lands in tier 3 on {tier}; 11 + 12 land in tier 4 on {bottom}; full board on {full}.
const ID = "08_fed";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const O08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const A = { st: wt("straddle", 1.5), vol: wt("for", c("s8")), sv: wt("through", c("svxy")) };
  const r = (at: number, w: string, after: string | number) => wt(w, typeof after === "number" ? after : c(after)) - at;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Board t={t} step={7} show={range(0, 10)} /> },
    { at: A.st, native: true, el: (t) => <Straddle08 t={t} b={[r(A.st, "event", A.st), r(A.st, "move", A.st)]} /> },
    { at: c("fed"), native: true, el: (t) => <Fed08 t={t} b={[r(c("fed"), "calendar", "fed"), r(c("fed"), "fed", "fed"), r(c("fed"), "two", "fed")]} /> },
    { at: c("n51"), native: true, el: (t) => <Ring51 t={t} b={[r(c("n51"), "fifty-one", "n51"), r(c("n51"), "decisions", "n51"), r(c("n51"), "january", "n51"), r(c("n51"), "july", "n51"), c("noon") - c("n51")]} /> },
    { at: c("noon"), native: true, el: (t) => <Noon08 t={t} b={[r(c("noon"), "noon", "noon"), r(c("noon"), "higher", "guess"), r(c("noon"), "lower", "guess")]} /> },
    { at: c("n37"), native: true, el: (t) => <Fed37 t={t} b={[r(c("n37"), "won", "n37"), r(c("n37"), "thirty-seven", "n37"), c("n11k") - c("n37"), r(c("n37"), "twenty-nine", "n11k")]} /> },
    { at: c("knew"), native: true, el: (t) => <Calendar08 t={t} b={[r(c("knew"), "knew", "knew"), r(c("knew"), "calendar", "cal"), r(c("knew"), "published", "cal"), r(c("knew"), "advance", "cal"), r(c("knew"), "surprising", "joke")]} /> },
    { at: c("n358"), native: true, el: (t) => <Priced08 t={t} b={[r(c("n358"), "thirty-five", "n358"), r(c("n358"), "eight", "n358"), r(c("n358"), "thirty-three", "n337"), r(c("n358"), "seven", "n337"),
      r(c("n358"), "expensive", "seller"), r(c("n358"), "seller", "seller"), r(c("n358"), "paid", "seller")]} /> },
    { at: c("tier"), native: true, el: (t) => <Board t={t} show={range(0, 10)} land={[[10, r(c("tier"), "loses", "tier")]]} hl={3} /> },
    { at: c("s8"), native: true, el: (t) => <Board t={t} step={8} show={range(0, 11)} /> },
    { at: A.vol, native: true, el: (t) => <VolWave08 t={t} b={[r(A.vol, "cowards", A.vol), r(A.vol, "short", A.vol), r(A.vol, "fear", "svxy"), r(A.vol, "down", "svxy")]} /> },
    { at: A.sv, native: true, el: (t) => <Svxy08 t={t} b={[r(A.sv, "s", A.sv), r(A.sv, "worked", "years"), r(A.sv, "years", "years"), r(A.sv, "february", "feb"), c("n83") - A.sv, r(A.sv, "eighty-three", "n83"),
      r(A.sv, "one", "day"), r(A.sv, "august", "aug"), r(A.sv, "never", "never"), r(A.sv, "high", "never")]} /> },
    { at: c("nobel"), native: true, el: (t) => <Nobel08 t={t} b={[r(c("nobel"), "scholes", "nobel"), r(c("nobel"), "merton", "nobel"), r(c("nobel"), "nobel", "nobel"), r(c("nobel"), "hedge", "nobel"), r(c("nobel"), "rescue", "nobel")]} /> },
    { at: c("rule"), native: true, el: (t) => <Rule08 t={t} b={[r(c("rule"), "surviving", "rule"), r(c("rule"), "different", "rule")]} /> },
    { at: c("bottom"), native: true, el: (t) => <Board t={t} show={range(0, 11)} land={[[11, r(c("bottom"), "tier", "bottom")], [12, r(c("bottom"), "everything", "bottom")]]} hl={4} /> },
    { at: c("full"), native: true, el: (t) => <Board t={t} show={range(0, 13)} hero={r(c("full"), "nothing", "none")}><FullMark08 t={t} b={[r(c("full"), "full", "full"), r(c("full"), "holding", "none")]} /></Board> },
    { at: c("hook"), native: true, el: (t) => <Hook08 t={t} b={[r(c("hook"), "lose", "hook"), r(c("hook"), "lose", wt("buyers", c("hook"))), r(c("hook"), "who", "hook")]} /> },
  ]);
} };
