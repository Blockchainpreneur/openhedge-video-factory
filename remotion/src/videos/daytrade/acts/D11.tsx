// 11_finale — the answer + the four promises delivered (dur 51.7 s). SFX hits: ans riser(2 s)→big_reveal (the arena tightens onto the "?"; ring + rays burst on `ans`)
// · call3 ding_sparkle (the breakout fires, the permission slip pops with sparkles) · stamp riser(1 s)→seal_press ("SMART IS OPTIONAL." slams; "SURVIVABLE ISN'T." on stamp2)
// · p1 / p2 / p3 / p4 blip_confirm (the promise strip's check pops on each cue). "?" → "!" on ans2 ("It waits.").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Q11, Ans11, Odds11, Call11, Rule11, Prom11, P1R11, P2D11, P3T11, P4P11 } from "../figs/11";

const ID = "11_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  /** local beats for a spec starting at cue `s0`: ":cue" or [word, after-cue]. */
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const bq = B("q", [["rectangle", "q"], ["eight", "q"], ["strategies", "q"], ":ans"]) as [number, number, number, number];
  const ba = B("ans", [["outsmart", "ans"], ":ans2"]) as [number, number];
  const bo = B("wrong", [["wrong", "wrong"], ":trend", ["one", "trend"], ["three", "trend"], ["picks", "trend2"], ":up", ["up", "up"]]) as [number, number, number, number, number, number, number];
  const bc = B("call", [["ten", "call"], ["never", "call2"], ["prediction", "call2"], ":call3", ["permission", "call3"]]) as [number, number, number, number, number];
  const br = B("rule", [["rule", "rule"], ":stamp", ":stamp2"]) as [number, number, number];
  const b1 = B("p1", [["box", "p1b"], ["buy", "p1c"], ["sell", "p1c"], ["stop", "p1d"], ["hold", "p1e"]]) as [number, number, number, number, number];
  const b2 = B("p2", [["thirty-four", "p2"], ["april", "p2b"]]) as [number, number];
  const b3 = B("p3", [["buys", "p3b"], ["skip", "p3c"], ["profit", "p3d"], ["fewer", "p3e"], ":p3f", ["half", "p3f"]]) as [number, number, number, number, number, number];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Q11 t={t} b={bq} /> },
    { at: c("ans"), native: true, el: (t) => <Ans11 t={t} b={ba} /> },
    { at: c("wrong"), native: true, el: (t) => <Odds11 t={t} b={bo} /> },
    { at: c("call"), native: true, el: (t) => <Call11 t={t} b={bc} /> },
    { at: c("rule"), native: true, el: (t) => <Rule11 t={t} b={br} /> },
    { at: c("prom"), native: true, el: (t) => <Prom11 t={t} b={wt("four", c("prom")) - c("prom")} /> },
    { at: c("p1"), native: true, el: (t) => <P1R11 t={t} b={b1} /> },
    { at: c("p2"), native: true, el: (t) => <P2D11 t={t} b={b2} /> },
    { at: c("p3"), native: true, el: (t) => <P3T11 t={t} b={b3} /> },
    { at: c("p4"), native: true, el: (t) => <P4P11 t={t} b={[0.1, c("p4b") - c("p4")]} /> },
  ]);
} };
