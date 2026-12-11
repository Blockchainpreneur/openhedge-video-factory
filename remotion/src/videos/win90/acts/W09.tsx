// 09_finale — the answer (dur 84.1 s). SFX hits: ans transition (90% vs 50.75% recalled + number line draws) · paper pill_up (92.5 mint mark + "on paper")
// · proof pill_down (81.3 coral mark, spoken "eighty-one point three") · be ding_low (83.3 gold) · answer R→big_reveal ("?" grows during the riser, flips to "!" on the cue)
// · geo seal_press (GEOMETRY stamp + LILAC arc 0→83 + coin field "5 of 6") · candle glitch_down (coral arc 83→90, Candle1m "?" shakes in) · broker impact_metal
// (order A path = the real order) · exp cash_register ("the expensive one") · callback whoosh_reverse (Renaissance quote card) · bill coins_pour ("make billions")
// · score glass_crack (90% ring cracks, "win rate ≠ score") · rule R→ · stamp seal_press (the two-line rule band; line 2 re-hits on "doesn't") · fair transition
// · cfd paper_slide · disc/filt blip · but impact_soft · coin coin · trap stamp (card 3 slams; "CLASSIC TRAP" presses on "classic") · credit swell_air · research ding
// · thank sparkle · prom whoosh · p1/p2/p3 confirm · four pop · c1…c3 tick · c4 punch · p4 click (promise 4 checks) · next swell.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Trio09, Answer09, Geo09, Callback09, Rule09, Fair09, But09, Credit09, Prom09, Four09, PromEnd09 } from "../figs/09";
const ID = "09_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string, number?])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]) + (x[2] ?? 0))) - c(from));
  const bT = rel("ans", ["paper", ["ninety-two", "paper"], "proof", ["eighty-one", "proof"], "be", ["eighty-three", "be"], "answer"]);
  const bA = rel("answer", [["ninety", "answer"]]);
  const bG = rel("geo", ["candle", ["never", "candle"], ["order", "candle"], "broker", ["real", "broker"], "exp", ["expensive", "exp"]]);
  const bC = rel("callback", [["fifty-one", "callback"], "bill", ["billions", "bill"], "score", ["never", "score"]]);
  const bR = rel("rule", ["stamp", ["the", "stamp", 0.5], ["doesnt", "stamp"], ["pay", "stamp"]]);
  const bF = rel("fair", ["cfd", ["cfd", "cfd"], "disc", ["discretion", "disc"], "filt", ["filter", "filt"]]);
  const bB = rel("but", [["loses", "but"], ["every", "but"], "coin", "trap", ["assumption", "trap"], ["number", "trap"], ["classic", "trap"], ["trap", "trap"]]);
  const bK = rel("credit", [["rule", "credit"], ["tested", "credit"], ["posted", "credit"], ["check", "credit"], "research", "thank", ["thank", "thank"], ["later", "thank"], ["now", "thank"]]);
  const bP = rel("prom", ["p1", ["eighty-one", "p1"], "p2", ["eighty-three", "p2"], "p3", ["candle", "p3"]]);
  const b4 = rel("four", [["four", "four"], "c1", "c2", "c3", "c4"]);
  const bE = rel("p4", ["next"]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Trio09 t={t} b={bT} /> },
    { at: c("answer"), native: true, el: (t) => <Answer09 t={t} b={bA} /> },
    { at: c("geo"), native: true, el: (t) => <Geo09 t={t} b={bG} /> },
    { at: c("callback"), native: true, el: (t) => <Callback09 t={t} b={bC} /> },
    { at: c("rule"), native: true, el: (t) => <Rule09 t={t} b={bR} /> },
    { at: c("fair"), native: true, el: (t) => <Fair09 t={t} b={bF} /> },
    { at: c("but"), native: true, el: (t) => <But09 t={t} b={bB} /> },
    { at: c("credit"), native: true, el: (t) => <Credit09 t={t} b={bK} /> },
    { at: c("prom"), native: true, el: (t) => <Prom09 t={t} b={bP} /> },
    { at: c("four"), native: true, el: (t) => <Four09 t={t} b={b4} /> },
    { at: c("p4"), native: true, el: (t) => <PromEnd09 t={t} b={bE} /> },
  ]);
} };
