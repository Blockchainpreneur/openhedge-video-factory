// 06_autopsy — cues r3…hook2 (dur 72.8 s). Round 3: the autopsy. 48/52 split, normal vs trend days (SignedBars) → +$96,825, best 10% = 9×, avg win vs avg loss,
// the power law, day 1 / day 2 / day 3.
// SFX: r3 big_reveal (ladder round 3 + LILAC burst) · guess2 heartbeat (the 100-cell grid beats twice) · p52 pill_down ("52%" drops, "wrong")
// · n848 crash (−$848,780 coral bar slams, shake, rings) · n945 riser + cash (+$945,605 mint bar, halo) · top impact_heavy (ten slots slam in; best 10% → "9×")
// · d3 big_reveal (day 3 card turns mint, the trend arrow leaves, rings + sparks).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { A3Ladder, A3Guess, A3Days, A3Top, A3Avg, A3Power, A3Three, A3Hook } from "../figs/06";

const ID = "06_autopsy";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const bG = [c("guess"), c("guess2"), wt("right", c("guess2")), c("p48"), c("p52"), wt("wrong", c("p52")), c("coin"), c("coin2")];
  const bD = [c("norm"), wt("two", c("norm2")), c("poke"), c("poke2"), wt("hits", c("poke3")), c("n848"), c("trend"), c("trend2"), wt("never", c("trend2")), c("n945"), c("net"), wt("profit", c("net"))];
  const bT = [c("top"), wt("ten", c("top")), c("top2"), wt("nine", c("top2")), c("rest"), wt("loses", c("rest2"))];
  const bA = [c("avg"), c("avgw"), c("avl"), c("avlv"), c("tiny"), c("tiny2"), wt("six", c("tiny2")), wt("edge", c("tiny3"))];
  const bP = [c("vc"), c("vc2"), wt("one", c("vc2")), c("thiel"), wt("power", c("thiel")), c("pl"), c("pl2"), wt("everything", c("pl2"))];
  const b3 = [c("d1"), wt("stopped", c("d1")), c("d2"), wt("stopped", c("d2")), c("d3"), c("d3b"), c("quit"), wt("two", c("quit"))];
  const bH = [c("hook"), wt("favorite", c("hook2"))];
  const S = (at: number, F: (t: number) => React.ReactNode) => ({ at, native: true, el: (t: number) => F(t + at) });
  return ordered(ID, [
    S(0, (t) => <A3Ladder t={t} />),
    S(c("guess"), (t) => <A3Guess t={t} b={bG} />),
    S(c("norm"), (t) => <A3Days t={t} b={bD} />),
    S(c("top"), (t) => <A3Top t={t} b={bT} />),
    S(c("avg"), (t) => <A3Avg t={t} b={bA} />),
    S(c("vc"), (t) => <A3Power t={t} b={bP} />),
    S(c("d1"), (t) => <A3Three t={t} b={b3} />),
    S(c("hook"), (t) => <A3Hook t={t} b={bH} />),
  ]);
} };
