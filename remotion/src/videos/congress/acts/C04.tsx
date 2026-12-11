// 04_market — ROUND 2: do they beat the market? (dur 76.8 s). SFX: s2 big_reveal (ladder round 2, gold rings) · p01 pill_up (+0.1 % bar lands, mint rings)
// · m55 pill_down (−5.5 % bar drops) · norm whoosh_tick (dashed axis, "terrible?" struck → "normal") · fair transition (pick ↔ die) · n2000 ROLL 1.0 s (lattice + "2,000")
// · r62 pill_down (random −6.2 % bar) · p98 reveal ("98%" + LuckDial 2 %) · guess tension (countdown ring + "?") · k117 ROLL 1.2 s off 0.3 ("11.7%" + copy ray)
// · sp142 impact_soft (gold 14.2 % ray + counter) · dem/rep pill_up (teal 12.1 / lilac 10.1 rays + party rings) · both glass_crack (rings crack, "both lost")
// · bip verdict ("BIPARTISAN" stamp) · who riser (empty podium + "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round04, Avg04, Norm04, Fair04, Runs04, P98, Guess04, Port04, K117, Laws04, Party04, Hook04 } from "../figs/04";

const ID = "04_market";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const C04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const b0 = rel("s2", [["beat", "s2"], ["market", "s2"]]);
  const ba = rel("avg", [["average", "avg"], ["congress", "avg"], ["buys", "avg"], ["one", "avg"], "p01", ["versus", "p01"], "same", ["index", "same"], "med", ["median", "med"], "m55", ["point", "m55"]]);
  const bn = rel("wait", [["terrible", "wait"], "norm", "few", ["giant", "few"], ["carry", "few"], "most", ["single", "most"], ["trail", "most"]]);
  const bf = rel("fair", [["fair", "fair"], ["random", "fair"], "swap", ["swapped", "swap"], ["random", "swap"], ["same", "swap"], ["day", "swap"]]);
  const br = rel("n2000", [["times", "n2000"], "r62", ["random", "r62"], ["trails", "r62"], ["index", "r62"], ["six", "r62"], ["two", "r62"]]);
  const real = wt("real", c("small"));
  const bp = [...rel("p98", [["typical", "p98"], ["beats", "p98"], ["ninety-eight", "p98"], ["runs", "p98"], "small", ["edge", "small"], ["real", "small"]]), wt("small", real) - c("p98")];
  const bg = rel("guess", [["guess", "guess"], ["show", "guess"], ["you", "guess"]]);
  const bo = rel("port", [["everything", "port"], ["buy", "port"], ["day", "port"], ["disclosed", "port"], ["hold", "port"], ["each", "port"], ["year", "port"]]);
  const bk = rel("k117", [["seven", "k117"], ["year", "k117"], "sp142", ["fourteen", "sp142"], ["two", "sp142"]]);
  const bl = rel("laws", [["people", "laws"], ["write", "laws"], ["laws", "laws"], ["invest", "laws"], ["average", "laws"], ["trading", "laws"], ["app", "laws"]]);
  const bq = rel("party", [["yes", "party"], ["skipped", "party"], "dem", ["twelve", "dem"], "rep", ["ten", "rep"], "both", ["lost", "both"], ["index", "both"], ["three", "both"], "bip", ["bipartisan", "bip"]]);
  const bh = rel("hook", [["averages", "hook"], ["hide", "hook"], ["people", "hook"], "who", ["top", "who"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round04 t={t} b={b0} /> },
    { at: c("avg"), native: true, el: (t) => <Avg04 t={t} b={ba} /> },
    { at: c("wait"), native: true, el: (t) => <Norm04 t={t} b={bn} /> },
    { at: c("fair"), native: true, el: (t) => <Fair04 t={t} b={bf} /> },
    { at: c("n2000"), native: true, el: (t) => <Runs04 t={t} b={br} /> },
    { at: c("p98"), native: true, el: (t) => <P98 t={t} b={bp} /> },
    { at: c("guess"), native: true, el: (t) => <Guess04 t={t} b={bg} /> },
    { at: c("port"), native: true, el: (t) => <Port04 t={t} b={bo} /> },
    { at: c("k117"), native: true, el: (t) => <K117 t={t} b={bk} /> },
    { at: c("laws"), native: true, el: (t) => <Laws04 t={t} b={bl} /> },
    { at: c("party"), native: true, el: (t) => <Party04 t={t} b={bq} /> },
    { at: c("hook"), native: true, el: (t) => <Hook04 t={t} b={bh} /> },
  ]);
} };
