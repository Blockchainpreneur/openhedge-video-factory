// 05_costs — TEST 2: the costs (dur 42.8 s). SFX: s2 big_reveal (ladder node 2 + coral rings), nocost pill_up (first bar rises), p9 drop_bass ("9%"),
// p4 crash ("4%" + shake), before pop_bubble_multi (lattice lights up), n10 glitch_short (23 switch off, glitch), n5 glitch_down (→ 5),
// broker cash (coins flow into the broker ring), mix riser_2s (lines merge, "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Test2, Pass05, Real05, Broker05 } from "../figs/05";
const ID = "05_costs";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const pa = rel("same", [["two", "same"], ["topstep", "same"], "nocost", ["twenty-six", "nocost"], "comm", "p9", "slip", "p4", "ident", ["identical", "ident"], "pay", ["itself", "pay"], "startup", ["seed", "startup"]]);
  const re = rel("realS", [["real", "realS"], "before", "n33", ["of", "n33"], "after", "n10", "afterslip", "n5"]);
  const br = rel("broker", [["efficient", "broker"], ["broker", "broker"], "hook", ["brilliant", "hook"], "mix", ["them", "mix"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Test2 t={t} /> },
    { at: c("same"), native: true, el: (t) => <Pass05 t={t} b={pa} /> },
    { at: c("realS"), native: true, el: (t) => <Real05 t={t} b={re} /> },
    { at: c("broker"), native: true, el: (t) => <Broker05 t={t} b={br} /> },
  ]);
} };
