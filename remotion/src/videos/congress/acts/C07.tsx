// 07_size — ROUND 5: the size (dur 58.4 s). SFX: s5 big_reveal (ladder lights round 5 + "$" rings), p80 pop_bubble_multi (80 share dots pop, "80%"),
// noise glitch (grain field + jitter + "noise"), big swell (SizeLadder "$250K+" lit + Filing AMOUNT mint), n180 ROLL 1.0 s ("180" big trades),
// p49 slam (gold S&P line slams + "+4.9%" bar), l3 confirm (LuckDial 3 %), delay ticking (Clock45 sweeps to public), p41 reveal (link public → "+4.1%"),
// l86 confirm (LuckDial 8.6 %), np77/jg67 shutter (white flash + Pelosi / Gottheimer rings, 77 / 67 dots light), joke record_scratch (frame jolts),
// hook riser→ (lands at the cue: rings + "who" rings), how impact_heavy (Filing AMOUNT slams mint + "how much").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round5, Small07, P0107, Big07, Delay07, Two07, Quarter07, Joke07, Hook07 } from "../figs/07";
const ID = "07_size";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const C07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const b0 = rel("s5", [["size", "s5"]]);
  const bs = rel("small", [["one", "small"], ["fifteen", "small"], "p80", ["eighty", "p80"], ["purchases", "p80"]]);
  const bp = rel("p01", [["year", "p01"], ["one", "p01"], "noise"]);
  const bg = rel("big", [["two", "big"], "n180", "p49", ["nine", "p49"], "l3", "use", ["use", "use"]]);
  const bd = rel("delay", [["day", "delay"], ["disclosed", "delay"], "p41", ["one", "p41"], "l86", ["six", "l86"], "weaker", ["survives", "weaker"], ["delay", "weaker"]]);
  const bt = rel("two", [["big", "two"], ["two", "two"], "np77", ["seventy-seven", "np77"], "jg67", ["sixty-seven", "jg67"]]);
  const bq = rel("quarter", [["quarter", "quarter"], ["dollars", "quarter"], ["one", "quarter"], ["conviction", "quarter"]]);
  const bj = rel("joke", [["less", "joke"], ["worse", "joke"], ["startups", "joke"]]);
  const bh = rel("hook", [["isnt", "hook"], ["whos", "hook"], "how", ["how", "how"], ["much", "how"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round5 t={t} b={b0} /> },
    { at: c("small"), native: true, el: (t) => <Small07 t={t} b={bs} /> },
    { at: c("p01"), native: true, el: (t) => <P0107 t={t} b={bp} /> },
    { at: c("big"), native: true, el: (t) => <Big07 t={t} b={bg} /> },
    { at: c("delay"), native: true, el: (t) => <Delay07 t={t} b={bd} /> },
    { at: c("two"), native: true, el: (t) => <Two07 t={t} b={bt} /> },
    { at: c("quarter"), native: true, el: (t) => <Quarter07 t={t} b={bq} /> },
    { at: c("joke"), native: true, el: (t) => <Joke07 t={t} b={bj} /> },
    { at: c("hook"), native: true, el: (t) => <Hook07 t={t} b={bh} /> },
  ]);
} };
