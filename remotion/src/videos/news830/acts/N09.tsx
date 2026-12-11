// 09_agent — mid CTA (dur 22.7 s).
// SFX: bridge gavel (calendar slams) · agent big_reveal (OpenHedge logo ALONE + mint ring + rays) · top data_stream (100 abstract dots count in) · filt laser (5 dots → filter)
// · asym ding_reveal (convex payoff shapes) · plug click (Plug clicks on the cue; second hit on "plug it in") · back transition (8:30 Clock returns) · hook riser (end: arrow turns back + "?").
// Logo frame: no other logo, no fund names, no code, no returns, never "done for you".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Plug } from "../../exits1/figs/01";
import { D9Bridge, Agent09, PlugHit09, D9Back } from "../figs/09";

const ID = "09_agent";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = 0.25; const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const br = [wt("problem", 0), c("bridge2"), wt("reacting", c("bridge2")), wt("is.", c("bridge2"))];
  const S2 = c("agent") - L; const ag = rel(S2, [c("agent"), wt("openhedge", c("agent")), wt("founded", c("agent")), wt("guess", c("agent")), wt("minute", c("agent")),
    c("top"), wt("hundred", c("top")), wt("funds", c("top")), c("filt"), c("asym"), wt("asymmetric", c("asym")), wt("hard", c("asym"))]);
  const P0 = c("plug") - 0.5; const code = wt("code", c("plug")) - P0; const plugW = wt("plug", c("plug") + 0.5) - P0;
  const S4 = c("back") - L; const bk = rel(S4, [c("back"), wt("news", c("back")), c("hook"), wt("one", c("hook")), wt("test", c("hook"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <D9Bridge t={t} b={br} /> },
    { at: S2, native: true, el: (t) => <Agent09 t={t} b={ag} /> },
    { at: P0, native: true, el: (t) => <><Plug t={t} click={0.5} bRun={99} bCode={code} /><PlugHit09 t={t} b={[plugW]} /></> },
    { at: S4, native: true, el: (t) => <D9Back t={t} b={bk} /> },
  ]);
} };
