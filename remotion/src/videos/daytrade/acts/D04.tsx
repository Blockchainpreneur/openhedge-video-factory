// 04_graveyard — cues gy…which (dur 67.2 s). The eight deaths, each cross ON ITS NAME (gap fill on "stop", power hour on "Minus"; VWAP trend is never named → its tally ring dies on "scheduled").
// SFX: gy drone_dark (arena + dark pulse, "the graveyard") · cst cash_register ($26 coral bar lands, to scale vs +$0.50) · inv2 stamp ("INVOICED")
// · rlost glass_crack (the 60% dial cracks, "still lost money") · sub2 stamp ("SUBSCRIPTION" + ↻) · gap3 tapestop (gap-fill column sags, stop line, cross)
// · past riser + ROLL 1.6 s ("+$122,990" white bar grows) · loss crash ("−$42,390" coral bar slams down, crack, shake).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { G1Gate, G2Ema, G3Rsi, G4Ict, G5Quick, G6Power, G7Which } from "../figs/04";

const ID = "04_graveyard";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const dead: (number | undefined)[] = [wt("crossover", c("ema")), wt("reversal", c("rsi")), wt("bullet", c("ict")), wt("fade", c("vw")), wt("scheduled", c("vw2")),
    c("gap3"), wt("bands", c("bb")), c("loss"), undefined];
  const b1 = [wt("graveyard", 0), c("short"), c("ema"), dead[0]!];
  const b2 = [c("mil"), c("edge"), c("cst"), wt("killed", c("inv")), c("inv2")];
  const b3 = [c("rsi"), c("r60"), c("rlost"), wt("free", c("rj")), c("rj2"), wt("separate", c("rj2"))];
  const b4 = [c("ict"), c("five"), c("tf"), wt("strategy", c("sub")), c("sub2")];
  const b5 = [c("vw"), wt("fade", c("vw")), c("vw2"), c("gap"), wt("right", c("gap")), c("gap2"), c("gap3"), c("bb"), wt("early", c("bb")), c("early"), c("early2")];
  const b6 = [c("ph"), c("pretty"), c("past"), c("past2"), c("met"), c("loss"), c("course"), c("course2")];
  const b7 = [c("which"), wt("walked", c("which"))];
  const S = (at: number, F: (t: number) => React.ReactNode) => ({ at, native: true, el: (t: number) => F(t + at) });
  return ordered(ID, [
    S(0, (t) => <G1Gate t={t} b={b1} dead={dead} />),
    S(c("mil"), (t) => <G2Ema t={t} b={b2} dead={dead} />),
    S(c("rsi"), (t) => <G3Rsi t={t} b={b3} dead={dead} />),
    S(c("ict"), (t) => <G4Ict t={t} b={b4} dead={dead} />),
    S(c("vw"), (t) => <G5Quick t={t} b={b5} dead={dead} />),
    S(c("ph"), (t) => <G6Power t={t} b={b6} dead={dead} />),
    S(c("which"), (t) => <G7Which t={t} b={b7} dead={dead} />),
  ]);
} };
