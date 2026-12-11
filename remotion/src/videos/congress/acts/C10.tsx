// 10_finale — the answer (dur 75.8 s). SFX hits: ans swell_cinematic (scoreboard rises, "after the delay" + 45-day clock), m05 pill_down (−0.5 bar),
// z error (the 0 bar shakes, "roughly nothing"), m21 pill_down (−2.1), ontime confirm (check, +0.7 grows on "plus"), notgood glass_crack (coral crack over the
// late bar; the clock winds extra coral laps on "back"), p41 pill_up (+4.1), p78 pill_up (+7.8, "mostly Nvidia"), answer big_reveal + sparkle ("?" + rays),
// size impact_heavy ("?" → "!" + SizeLadder $250K+ + AMOUNT cell lit), callback whoosh_reverse (31.5 %/yr ray returns), stamp riser→seal_press
// (seal "COPY THE CONVICTION" presses on "Copy"), limit whoosh (fine print), ins impact_soft ("not evidence of insider trading"), p1/p2/p3 confirm, p4 click
// (promise checks), next swell (promise 4 pulses).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Board10, Answer10, Size10, Callback10, Rule10, Skip10, Fine10, Prom10 } from "../figs/10";
const ID = "10_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const C10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const bb = rel("ans", [["delay", "ans"], "all", "m05", "sm", "z", "late", "m21", "ontime", ["plus", "ontime"], "back", "notgood", "big", "p41", "n180", "pel", "p78", "but"]);
  const ba = rel("answer", [["her", "answer"], ["copy", "answer"]]);
  const bs = rel("size", [["size", "size"], ["party", "conv"], ["name", "conv"], ["amount", "conv"]]);
  const bc = rel("callback", [["real", "callback"], "tech", ["more", "tech"]]);
  const br = rel("rule", ["stamp", ["person", "stamp"], ["copy", "stamp"], ["conviction", "stamp"]]);
  const bk = rel("skip", [["big", "skip"], ["skip", "skip"], ["rest", "skip"]]);
  const bf = rel("limit", [["house", "limit"], ["no", "limit"], "ranges", ["no", "ranges"], "why", ["when", "why"], ["why", "why"], "ins", ["evidence", "ins"]]);
  const bp = rel("prom", ["p1", ["reliably", "p1"], "p2", ["two", "p2"], "p3", ["nvidia", "p3"], "p4", "next"]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Board10 t={t} b={bb} /> },
    { at: c("answer"), native: true, el: (t) => <Answer10 t={t} b={ba} /> },
    { at: c("size"), native: true, el: (t) => <Size10 t={t} b={bs} /> },
    { at: c("callback"), native: true, el: (t) => <Callback10 t={t} b={bc} /> },
    { at: c("rule"), native: true, el: (t) => <Rule10 t={t} b={br} /> },
    { at: c("skip"), native: true, el: (t) => <Skip10 t={t} b={bk} /> },
    { at: c("limit"), native: true, el: (t) => <Fine10 t={t} b={bf} /> },
    { at: c("prom"), native: true, el: (t) => <Prom10 t={t} b={bp} /> },
  ]);
} };
