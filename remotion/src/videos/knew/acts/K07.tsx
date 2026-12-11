// 07_almost — ROUND 4: the trade that almost worked (dur 73.6 s). SFX: s4 big_reveal (ladder round 4 + lilac rings/rays), k8875 ROLL 1.40 s ("+$8,875" rolls and holds),
// p1 pill_up ("only 1%" pill pops, 3 of 300 dots lit), look whoosh_reverse (zoom into the 59 slots), k6885 cash ("+$6,885" lands gold + rays),
// fell drop_bass (oil arrow drops, "−$7"), k1990 pill_down (bar 2 to +$1,990), k2780 glitch_short (bar 3 negative + glitch shake),
// k11335 riser_1s + crash (bar 5 plunges to −$11,335 + heavy shake), anec stamp ("anecdote" stamp slams).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round4, Course07, Rules07, Trades07, Luck07, Deck07, Look07, Water07, Hook07 } from "../figs/07";
const ID = "07_almost";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const K07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const co = rel("course", [["exactly", "course"], ["courses", "course"]]);
  const ru = rel("big", [["twenty", "big"], "oil", ["one", "oil"], "hold", ["thirty", "hold"]]);
  const tr = rel("n59", ["k8875", ["after", "k8875"]]);
  const t3 = wt("three", c("luck")); const lu = [t3 - c("luck"), wt("times", t3) - c("luck"), c("p1") - c("luck")];
  const dk = rel("joke", [["slides", "joke"]]);
  const lk = rel("look", ["apr", ["april", "apr"], "k6885", "meet", ["thirty-five", "meet"], ["seventy", "meet"], "fell", ["half", "fell"]]);
  const wf = rel("out", ["k1990", "three", "k2780", "h1", "k940", "h4", "k11335", "anec", ["spreadsheet", "anec"],
    ["ninety", "k1990"], ["eighty", "k2780"], ["forty", "k940"], ["thirty-five", "k11335"]]);
  const hk = rel("hook", ["yes", ["once", "yes"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round4 t={t} /> },
    { at: c("course"), native: true, el: (t) => <Course07 t={t} b={co} /> },
    { at: c("big"), native: true, el: (t) => <Rules07 t={t} b={ru} /> },
    { at: c("n59"), native: true, el: (t) => <Trades07 t={t} b={tr} /> },
    { at: c("luck"), native: true, el: (t) => <Luck07 t={t} b={lu} /> },
    { at: c("joke"), native: true, el: (t) => <Deck07 t={t} b={dk} /> },
    { at: c("look"), native: true, el: (t) => <Look07 t={t} b={lk} /> },
    { at: c("out"), native: true, el: (t) => <Water07 t={t} b={wf} /> },
    { at: c("hook"), native: true, el: (t) => <Hook07 t={t} b={hk} /> },
  ]);
} };
