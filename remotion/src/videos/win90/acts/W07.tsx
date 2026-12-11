// 07_month — ROUND 4: last month (dur 79.0 s). Cues s4…found; every SFX cue gets its hit in figs/07 (see the header of each figure).
// SFX: s4 big_reveal (Ladder 4) · oct paper_slide (comment card) · sep whoosh_tick (cursor → Sep 2026) · inside confirm (data span ✓) · n82 pop_bubble_multi (82 cells)
// · guess tension (TEAL scan) · zero R→slam ("0 of 82") · best pill_up (Oct 2023) · w86 ding (86%) · his whoosh (Sep 2026) · n1429 ROLL 1.2 · w796 pill_down (79.6)
// · rth switch · n425 ROLL 0.9 · match confirm (his 300+) · w767 pill_down (76.7) · fits confirm · doesnt glass_crack · win whoosh_slow (300-trade window) · p03 reveal (0.3%)
// · hot pop · yrs pop_bubble_multi (4 years) · land impact_soft · streak transition (histogram) · s4sep tick · s9 impact_heavy · n36 ROLL 1.0 · nine heartbeat
// · m450 drop_bass · back coin · w45 ROLL 1.2 · joke pop · hook R→ · found impact_punch.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round07, Month07, Grid07, Sept07, Windows07, Streak07, Wins07, Joke07, Hook07 } from "../figs/07";

const ID = "07_month";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  /** local beats for a spec starting at cue `s0`: ":cue" or [word, after-cue]. */
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const b0 = B("s4", [["last", "s4"]]);
  const b1 = B("oct", [["comment", "oct"], ["october", "oct"], ":sep", ["september", "sep"], ["twenty-six", "sep"], ":inside", ["data", "inside"]]);
  const b2 = B("n82", [["months", "n82"], ":guess", ["eighty-nine", "guess"], ["higher", "guess"], ":zero", ":best", ["october", "best"], ["twenty-three", "best"], ":w86"]);
  const b3 = B("his", [["month", "his"], ":n1429", ["trades", "n1429"], ":w796", ":rth", ["hours", "rth"], ":n425", ":match", ["three", "match"], ":w767", ":fits", ":doesnt"]);
  const b4 = B("win", [["stretch", "win"], ["three", "win"], ["his", "win"], ":p03", ["eighty-nine", "p03"], ":hot", ["streaks", "hot"], ":yrs",
    ["twenty", "yrs"], ["twenty-one", "yrs"], ["twenty-three", "yrs"], ["twenty-four", "yrs"], ":land", ["convinced", "land"]]);
  const b5 = B("streak", [["five", "streak"], ["fits", "streak"], ":s4sep", ["four", "s4sep"], ":s9", ["nine", "s9"], ":n36", ["streaks", "n36"]]);
  const b6 = B("nine", [["losses", "nine"], ["fifty", "nine"], ":m450", ":back", ["win", "back"], ":w45", ["wins", "w45"], ["zero", "w45"]]);
  const b7 = B("joke", [["good", "joke"], ["all", "joke"], ["mine", "joke"], ["startup", "joke"]]);
  const b8 = B("hook", [["ninety", "hook"], ["come", "hook"], ":found", ["it", "found"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round07 t={t} b={b0} /> },
    { at: c("oct"), native: true, el: (t) => <Month07 t={t} b={b1} /> },
    { at: c("n82"), native: true, el: (t) => <Grid07 t={t} b={b2} /> },
    { at: c("his"), native: true, el: (t) => <Sept07 t={t} b={b3} /> },
    { at: c("win"), native: true, el: (t) => <Windows07 t={t} b={b4} /> },
    { at: c("streak"), native: true, el: (t) => <Streak07 t={t} b={b5} /> },
    { at: c("nine"), native: true, el: (t) => <Wins07 t={t} b={b6} /> },
    { at: c("joke"), native: true, el: (t) => <Joke07 t={t} b={b7} /> },
    { at: c("hook"), native: true, el: (t) => <Hook07 t={t} b={b8} /> },
  ]);
} };
