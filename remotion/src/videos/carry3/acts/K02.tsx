import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Riddle } from "../story";
import { Dying, Combos, CoinFlip } from "../../carry2/figs/02";
import { Clock8h } from "../../carry2/figs/01";
import { SearchLattice, Graveyard } from "../../carry/figs/02";
import { Confess, CostTouch, Undertaker, NameCash, TwinRun, RoadIntro, BetBoth } from "../figs/02";
// 02_setup — cues confess lattice flip undertaker name twins road r1…r6 bet. A change every ~1.5–2 s; hard hit on road.
export const K02: Act = { id: "02_setup", build: (c) => {
  const wt = mkWt("02_setup");
  const almost = wt("almost", 0), dies = wt("dies", almost), costs = wt("costs", dies), touch = wt("touch", costs);
  const every = wt("every", c("lattice")), time = wt("time", every), asset = wt("asset", every);
  const a = wt("a", wt("seen", c("flip"))), coin = wt("coin", a), worse = wt("worse", coin);
  const und = wt("undertaker", c("undertaker")), sheet = wt("spreadsheet", und);
  const cash = wt("cash", c("name")), carry = wt("carry", cash), some = wt("some", carry);
  const twice = wt("twice", c("twins")), greedy = wt("greedy", twice), boring = wt("boring", greedy);
  const both = wt("both", c("bet")), die = wt("die", both), four = wt("four", die), they = wt("they", four);
  const beats = ["r1", "r2", "r3", "r4", "r5", "r6"].map((n) => c(n) - c("road"));
  return [
    { at: 0, native: true, el: (t) => <Confess t={t} /> },
    { at: almost, native: true, el: (t) => <Dying t={t} bDies={dies - almost} bCosts={costs - almost} /> },
    { at: costs, native: true, el: (t) => <CostTouch t={t} bTouch={touch - costs} /> },
    // the cube lattice gets ~1.5 s here: run carry2's figure 1.5× faster so it is built before the cut
    { at: c("lattice"), native: true, el: (t) => <Combos t={t * 1.5} bTF={99} bAC={99} /> },
    { at: every, native: true, el: (t) => <SearchLattice t={t} b={[time - every, asset - every]} /> },
    { at: c("flip"), native: true, el: (t) => <Graveyard t={t} b={[0.6, 99]} /> },
    { at: a, native: true, el: (t) => <CoinFlip t={t} bCoin={coin - a} bWorse={worse - a} /> },
    { at: c("undertaker"), native: true, el: (t) => <Undertaker t={t} bUnd={und - c("undertaker")} bSheet={sheet - c("undertaker")} /> },
    { at: c("name"), native: true, el: (t) => <NameCash t={t} bCash={cash - c("name")} bCarry={carry - c("name")} /> },
    { at: some, native: true, el: (t) => <Clock8h t={t} /> },
    { at: c("twins"), native: true, el: (t) => <TwinRun t={t} bTwice={twice - c("twins")} bGreedy={greedy - c("twins")} bBoring={boring - c("twins")} /> },
    { at: c("road"), native: true, el: (t) => <RoadIntro t={t} beats={beats} /> },
    { at: c("bet"), native: true, el: (t) => <BetBoth t={t} bBoth={both - c("bet")} bDie={die - c("bet")} bFour={four - c("bet")} /> },
    { at: they, native: true, el: (t) => <Riddle t={t} /> },
  ];
} };
