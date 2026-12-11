// 06_rewards — Technique two: what counts as good? (75.0 s). Tracker 2 of 3; reward = pips + risk-to-reward; square root trims extremes (geometry);
// his dog analogy ($5,000 · 5 min, "his analogy"); losses weigh more; R:R above 1.5 → ×1.25 tip; good risk structure; management by regime (3 panels); news ATR ×2 … ×5; cracked shield + "?".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Sketch } from "../kit";
import { ordered } from "../../bots/figs/10";
import { Tech06, Learn06, Reward06, Sqrt06, Dog06, Beam06, Bonus06, Msg06, Mgmt06, Adjust06, Panels06, News06, Safe06 } from "../figs/06";

const ID = "06_rewards";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (at: number, o: Record<string, number>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v - at]));
  const A = c("a"), Bc = c("b"), Cc = c("c"), D = c("d"), F = c("f"), G = c("g"), I = c("i"), J = c("j"), K = c("k"), L = c("l"), O = c("o"), Q = c("q");
  const te = rel(0, { two: wt("two", 0), counts: wt("counts", 0), good: wt("good", 0) });
  const le = rel(A, { nothing: wt("nothing", A), define: wt("define", A), good: wt("good", A), bad: wt("bad", A) });
  const re = rel(Bc, { reward: wt("reward", Bc), two: wt("two", Bc), things: wt("things", Bc), profit: wt("profit", Bc), pips: wt("pips", Bc), rr: wt("risk-to-reward", Bc) });
  const sq = rel(Cc, { square: wt("square", Cc), root: wt("root", Cc), trims: wt("trims", Cc), giant: wt("giant", Cc), proportion: wt("proportion", Cc) });
  const five1 = wt("five", D), five2 = wt("five", five1 + 0.1);
  const dg = rel(D, { analogy: wt("analogy", D), five: five1, dollars: wt("dollars", D), walking: wt("walking", D), five2, minutes: wt("minutes", five2), very: wt("very", c("e")), walked: wt("walked", c("e")) });
  const bm = rel(F, { weigh: wt("weigh", F), more: wt("more", F), equal: wt("equal", F) });
  const one1 = wt("one", G), f1 = wt("five", one1), one2 = wt("one", f1 + 0.1), f2 = wt("five", one2);
  const bo = rel(G, { rr: wt("risk-to-reward", G), beats: wt("beats", G), one: one1, five: f1, reward: wt("reward", f1), one2, five2: f2, tip: wt("tip", c("h")) });
  const enough = wt("enough", I);
  const ms = rel(I, { message: wt("message", I), winning: wt("winning", I), enough, win2: wt("win", enough + 0.1), structure: wt("structure", I) });
  const mg = rel(J, { management: wt("management", J), says: wt("says", J), more: wt("more", J), entry: wt("entry", J) });
  const ad = rel(K, { adjusts: wt("adjusts", K), stop: wt("stop", K), take: wt("take", K), lot: wt("lot", K), regime: wt("regime", K) });
  const pa = rel(L, { tighter: wt("tighter", L), wider: wt("wider", L), target: wt("target", L), m: c("m"), both: wt("both", c("m")), smaller: wt("smaller", c("m")), lot: wt("lot", c("m")),
    n: c("n"), room: wt("room", c("n")), much: wt("much", c("n")), fewer: wt("fewer", c("n")), trades: wt("trades", c("n")) });
  const nw = rel(O, { news: wt("news", O), atr: wt("atr", O), two: wt("two", O), to: wt("to", wt("two", O) + 0.1), five: wt("five", O), times: wt("times", O),
    fixed: wt("fixed", c("p")), short: wt("short", c("p")), matters: wt("matters", c("p")) });
  const says = wt("says", Q);
  const sf = rel(Q, { safe: wt("safe", Q), prototype: wt("prototype", Q), no: wt("no.", says) });
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Tech06 t={t} b={te} /> },
    // a · learns nothing until you define good / bad
    { at: A, native: true, el: (t) => <Learn06 t={t} b={le} /> },
    // b · reward = profit in pips + risk-to-reward
    { at: Bc, native: true, el: (t) => <><Reward06 t={t} b={re} /><Sketch /></> },
    // c · square root trims extremes (bars compress; no numbers)
    { at: Cc, native: true, el: (t) => <Sqrt06 t={t} b={sq} /> },
    // d-e · his analogy: $5,000 on "dollars", 5 min on "minutes" (held through e); coin avalanche
    { at: D, native: true, el: (t) => <Dog06 t={t} b={dg} /> },
    // f · losses weigh more
    { at: F, native: true, el: (t) => <Beam06 t={t} b={bm} /> },
    // g-h · 1.5 on "five", ×1.25 on "five" (held through h), bonus tip
    { at: G, native: true, el: (t) => <Bonus06 t={t} b={bo} /> },
    // i · winning isn't enough → good risk structure
    { at: I, native: true, el: (t) => <><Msg06 t={t} b={ms} /><Sketch /></> },
    // j · management > entry trigger
    { at: J, native: true, el: (t) => <Mgmt06 t={t} b={mg} /> },
    // k · adjusts stop loss, take profit, lot size by regime
    { at: K, native: true, el: (t) => <Adjust06 t={t} b={ad} /> },
    // l-n · calm trend / volatile trend / chaos panels
    { at: L, native: true, el: (t) => <><Panels06 t={t} b={pa} /><Sketch /></> },
    // o-p · news: ATR ×2 … ×5; fixed stop too short
    { at: O, native: true, el: (t) => <><News06 t={t} b={nw} /><Sketch /></> },
    // q · safe now? crack + "?"
    { at: Q, native: true, el: (t) => <Safe06 t={t} b={sf} /> },
  ]);
} };
