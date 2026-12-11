// 06_edge — mid CTA (dur 31.0 s). SFX: shape transition ("+$10" mint bar grows) · fifty impact_heavy ("−$50" coral bar slams, 5× to scale) · neg pluck_down (5 small wins + 1 big loss)
// · opp glitch_down (concave payoff shape + its convex mirror) · bridge gavel (gavel strike; claim ring ✓ vs "without the math" ✗) · agent big_reveal (OpenHedge logo ALONE)
// · top data_stream (100 abstract dots count in) · filt laser_zap (5 links into the filter) · asym ding_sparkle (convex payoff shapes, mint) · plug click (Plug clicks ON the cue)
// · back whoosh_reverse (the comment card returns) · month riser→ (calendar glyph slams in + "last month" + "?").
// Logo frames: no fund names, no Renaissance / CME / TradingView / Nasdaq, no code, no returns.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Plug } from "../../exits1/figs/01";
import { Shape06, Bridge06, Agent06, PlugHit06, Back06 } from "../figs/06";

const ID = "06_edge";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const bs = rel("shape", ["fifty", ["small", "neg"], ["rare", "neg"], ["big", "neg"], "opp", ["opposite", "opp"], ["asymmetric", "opp"]]);
  const bb = rel("bridge", [["problem", "bridge"], ["without", "bridge"], ["math", "bridge"], ["is.", "bridge"]]);
  const ba = rel("agent", [["agent", "agent"], ["founded", "agent"], ["way", "agent"], "top", ["hundred", "top"], "filt", "asym", ["asymmetric", "asym"], ["with", "asym"]]);
  const P0 = c("plug") - 0.3; const code = wt("code", c("plug")) - P0; const plugW = wt("plug", c("plug")) - P0;
  const bk = rel("back", ["month", ["tested", "month"], ["last", "month"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Shape06 t={t} b={bs} /> },
    { at: c("bridge"), native: true, el: (t) => <Bridge06 t={t} b={bb} /> },
    { at: c("agent"), native: true, el: (t) => <Agent06 t={t} b={ba} /> },
    { at: P0, native: true, el: (t) => <><Plug t={t} click={0.3} bRun={99} bCode={code} /><PlugHit06 t={t} b={[plugW]} /></> },
    { at: c("back"), native: true, el: (t) => <Back06 t={t} b={bk} /> },
  ]);
} };
