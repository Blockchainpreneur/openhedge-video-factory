// 05_rule — Rung 3: the stop (67.6 s), THE CENTREPIECE: schematic chart + ATR stop. Cues: chart high brk atr n x2 close sub fixed t1 t2 l dead t3 runs exit six sum anec need cycle hook.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { Chart, Anec, Need, Cycle, WhyOne } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_rule"].words;
const ID = "05_rule";
export const T05: Act = { id: ID, build: (c, dur) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  void dur;
  const OFF = 1.0; // Ladder5 (rung 3) holds 0..1.0 s, the chart figure starts then (T = act time)
  const b = { off: OFF, high: c("high"), brk: c("brk"), atr: c("atr"), n: c("n"), x2: c("x2"), x2end: wt("four", c("x2")), close: c("close"), sub: c("sub"), stopLand: wt("three", c("sub")),
    fixed: c("fixed"), t1: c("t1"), t2: c("t2"), l: c("l"), l1: wt("one", c("l")), l2: wt("one", wt("minus", c("l") + 0.5)), dead: c("dead"), t3: c("t3"), holds: wt("holds", c("t3")),
    runs: c("runs"), exit: c("exit"), six: wt("six", c("six")), sum: c("sum") };
  const an = { anec: R("anecdote", "anec"), evid: R("evidence", "anec") };
  const nd = { hundreds: R("hundreds", "need"), src: R("source", "need"), k1: wt("thousand", c("need") + 2.0) - c("need"), k2: R("ten", "need"), k3: R("million", "need") };
  const cy = { trend: R("trend", "cycle"), rest: R("rest", "cycle"), brk: R("breakout", "cycle"), again: wt("trend", wt("breakout", c("cycle"))) - c("cycle"), rides: R("rides", "cycle") };
  const wh = { one: R("one", "hook"), why: wt("why", c("hook") + 1.2) - c("hook"), ten: R("ten", "hook") };
  return [
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={3} /> },
    { at: OFF, native: true, el: (t) => <Chart t={t} b={b} /> },
    { at: c("anec"), native: true, el: (t) => <Anec t={t} b={an} /> },
    { at: c("need"), native: true, el: (t) => <Need t={t} b={nd} /> },
    { at: c("cycle"), native: true, el: (t) => <Cycle t={t} b={cy} /> },
    { at: c("hook"), native: true, el: (t) => <WhyOne t={t} b={wh} /> },
  ];
} };
