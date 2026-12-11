// 03_arena — cues r1…guess (dur 57.4 s). Round 1: the arena (markets, data, costs, the frozen split, the engine), nine strategies walk in, "?".
// SFX: r1 big_reveal (Ladder round 1 lights, GOLD rays + halo) · fut data_stream (10 ticker rings pop, tick lanes stream) · bars ROLL 1.4 s "6,613,323" → impact_soft
// (slam, halo, lattice flash) · cost coin ("$5" coin flips in) · slip pluck_down (one tick in: clicked → got, coral gap) · frz slam (FROZEN lock + rays)
// · judge swell_air (GOLD half lights, halo) · eng ROLL 1.2 s "1,200" backtests → ding_soft (+ 14 s ring on eng2) · guess heartbeat ("9" → "?", heartbeat rings).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { ordered } from "../../bots/figs/10";
import { GOLD } from "../motifs";
import { Rings, Rays, Halo } from "../figs/01";
import { ArFut, ArMin, ArCost, ArRule, ArEng, ArWalk } from "../figs/03";

const ID = "03_arena";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const bR = B("r1", [":r1b"]);
  const bF = B("fut", [["markets", "fut"], ":fut2", ["indexes", "fut2"], ["bonds", "fut2"], ["oil", "fut2"], ["gold", "fut2"], ["currencies", "fut2"]]);
  const bM = B("min", [["minute", "min"], ["trading", "min"], ":yrs", ["twenty-six", "yrs"], ":bars", ["bars", "bars"]]);
  const bC = B("cost", [["five", "cost"], ["commission", "cost"], ":slip", ["tick", "slip"], ["in", "slip"], ":slip2", ["out", "slip2"], ":sdef", ["clicked", "sdef"], ":sdef2", ["got", "sdef2"], ":tip", ["jar", "tip"], ":tip2", ["mandatory", "tip2"]]);
  const bU = B("rule", [["rule", "rule"], ["matters", "rule"], ["most", "rule"], ":pick", ["chosen", "pick"], ["twenty-three", "pick"], ":frz", ["frozen", "frz"], ":judge", ["judged", "judge"], ["twenty-six", "judge"],
    ":never", ["seen", "never"], ":oos", ["out-of-sample", "oos"], ":exam", ["studying", "exam"], ["exam", "exam"], ":exam2", ["memorizing", "exam2"], ["answers", "exam2"], ["twenty", "pick"], ["twenty-four", "judge"]]);
  const bE = B("eng", [["backtests", "eng"], ":eng2", ["fourteen", "eng2"], ["seconds", "eng2"], ":slow", ["slowest", "slow"], ["research", "slow"], ":slow2", ["coffee", "slow2"], ["machine", "slow2"]]);
  const bW = B("walk", [["strategies", "walk"], ["walk", "walk"], ["in", "walk"], ":guess", ["how", "guess"], ["many", "guess"], ["out", "guess"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={1}>
      <Rays x={600} y={500} t={t} at={0} c={GOLD} n={22} r0={80} r1={260} />
      <Halo x={600} y={500} t={t} at={0.05} c={GOLD} r0={120} R={260} />
      <Rings x={600} y={500} t={t} at={0} c={GOLD} R={480} n={3} />
      {t >= bR[0] && <Rings x={1300} y={250} t={t} at={bR[0]} c={GOLD} R={300} n={2} />}
    </Ladder> },
    { at: c("fut"), native: true, el: (t) => <ArFut t={t} b={bF} /> },
    { at: c("min"), native: true, el: (t) => <ArMin t={t} b={bM} /> },
    { at: c("cost"), native: true, el: (t) => <ArCost t={t} b={bC} /> },
    { at: c("rule"), native: true, el: (t) => <ArRule t={t} b={bU} /> },
    { at: c("eng"), native: true, el: (t) => <ArEng t={t} b={bE} /> },
    { at: c("walk"), native: true, el: (t) => <ArWalk t={t} b={bW} /> },
  ]);
} };
