// 08_why — mid CTA (dur 31.7 s). SFX: pub whoosh_digital (filing stream bursts in), all data_stream ("33,286 trades" ROLL + packets), filter zap_link (funnel + mint link),
// bridge gavel (ONE Filing slams), agent big_reveal (OpenHedge logo ALONE + mint ring + rays), filt laser_zap (links from 5 of 100 dots into the filter),
// asym ding (convex payoff shapes + pulse), plug click (Plug clicks on the cue; second hit on "plug it in"), pel riser→ (lands: top list row + one EMPTY ring + "?").
// Logo frames: no portrait, no politician name, no Capitol, no other logo, no code, no returns.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Plug } from "../../exits1/figs/01";
import { Pub08, Bridge08, Agent08, PlugHit08, Back08 } from "../figs/08";
const ID = "08_why";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const C08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const bp = rel("pub", [["public", "pub"], "all", ["them", "all"], "edge", ["access", "edge"], "filter", ["filter", "filter"]]);
  const bb0 = c("bridge"); const bProb = wt("problem", bb0);
  const bb = [bProb, wt("reading", bProb), wt("all", bProb), wt("them", bProb), wt("is.", bProb)].map((x) => x - bb0);
  const ba = rel("agent", [["founded", "agent"], "funds", "top", ["hundred", "top"], "filt", "asym", ["asymmetric", "asym"], ["hard", "asym"]]);
  const P0 = c("plug") - 0.5; const code = wt("code", c("plug")) - P0; const plugW = wt("plug", c("plug")) - P0;
  const bk = rel("back", [["congress", "back"], "pel", ["biggest", "pel"], ["name", "pel"], ["closer", "pel"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Pub08 t={t} b={bp} /> },
    { at: c("bridge"), native: true, el: (t) => <Bridge08 t={t} b={bb} /> },
    { at: c("agent"), native: true, el: (t) => <Agent08 t={t} b={ba} /> },
    { at: P0, native: true, el: (t) => <><Plug t={t} click={0.5} bRun={99} bCode={code} /><PlugHit08 t={t} b={[plugW]} /></> },
    { at: c("back"), native: true, el: (t) => <Back08 t={t} b={bk} /> },
  ]);
} };
