// 05_war — ROUND 3: war (dur 87.6 s). SFX: s3 big_reveal (ladder round 3 + coral rings/rays), n200 ROLL 1.20 s ("~200" counts 0→200 and holds),
// during pill_up ("during" mint pill pops + 61 % bar rises), after coin_single (bar to 50; coin ring flips on "coin"), june transition (date pill),
// qatar impact_heavy (missile lands on the base target + shake), four drop_bass (oil 4 pm point drops to −8.6 %), p81 pill_up ("6:10 pm" pill + Thermo 30→81),
// h6 riser_1s + slam ("6 hours" pill slams + WhoFirst → −0.8 "oil 6 hours earlier").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round3, Insider05, EconMil05, Markets05, Bars05, June05, Six05, Hook05 } from "../figs/05";
const ID = "05_war";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const K05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const ins = rel("ins", [["stories", "ins"], ["bets", "bet"], ["hours", "bet"], ["bombs", "bet"]]);
  const em = rel("edge", [["edge", "edge"], ["here", "edge"], "econ", ["desk", "econ"], "mil", ["dont", "mil"]]);
  const mk = rel("n154", [["all", "n154"], ["fifty-four", "n154"], "jump", ["jumped", "jump"], ["ten", "jump"], ["within", "jump"], ["oil", "jump"]]);
  const br = rel("n200", ["chk", ["before", "chk"], ["during", "chk"], ["after", "chk"], "guess", "before", ["fifty-two", "before"], ["nothing", "before"],
    "during", ["sixty-one", "during"], ["oil", "during"], "after", ["fifty", "after"], "coin", ["commission", "coin"]]);
  const ju = rel("june", [["june", "june"], "qatar", "noon", "four", ["down", "four"], "cease", ["eight", "cease"], ["thirty", "cease"], "post", "p81", ["eighty-one", "p81"]]);
  const sx = rel("h6", [["six", "h6"], "geo"]);
  const hk = rel("hook", [["crowd", "hook"], ["once", "hook"], "who"]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round3 t={t} /> },
    { at: c("ins"), native: true, el: (t) => <Insider05 t={t} b={ins} /> },
    { at: c("edge"), native: true, el: (t) => <EconMil05 t={t} b={em} /> },
    { at: c("n154"), native: true, el: (t) => <Markets05 t={t} b={mk} /> },
    { at: c("n200"), native: true, el: (t) => <Bars05 t={t} b={br} /> },
    { at: c("june"), native: true, el: (t) => <June05 t={t} b={ju} /> },
    { at: c("h6"), native: true, el: (t) => <Six05 t={t} b={sx} /> },
    { at: c("hook"), native: true, el: (t) => <Hook05 t={t} b={hk} /> },
  ]);
} };
