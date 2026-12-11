// 05_coin — ROUND 3: the coin (dur 86.9 s). SFX: s3 big_reveal (Ladder ROUND 3 + coin) · same whoosh_tick (5/25 bracket grows) · rand coin (coin flips, LILAC entry dot)
// · min tick (minute dial) · dir whoosh (direction arrow) · n200 ROLL 1.2 s ("200,000") · pred tension ("?") · r830 riser→reveal (CoinField 83.0 % + bars 81.3 / 83.0 / 83.3)
// · beat glass_crack (pivots bar cracks) · took pill_down · away tapestop · joke pop · geo transition · geom seal_press ("83%" seal) · closer whoosh_slow ("5× closer")
// · fivesix pop_bubble_multi (6 dots, 5 mint) · nomatter impact_soft · free pill_up · cost cash_register ("$50" bill) · maybe whoosh_tick (table) · t10/t2/t25 switch · w828/w733/w163 pill_down
// · be833/be167 ding_low · slow pluck_down · noise glitch · t55 coin · w436/r472 tick · every stamp · randw glass_crack · booth impact_metal (toll gate) · toll cash_register · hook riser→.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round05, Setup05, Coin05, Geo05, Closer05, Table05, Toll05, Hook05 } from "../figs/05";

const ID = "05_coin";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const b0 = rel("s3", [["coin", "s3"]]);
  const bS = rel("same", [["five", "same"], ["twenty-five", "same"], "rand", ["random", "rand"], "min", "dir"]);
  const bC = rel("n200", [["times", "n200"], "pred", "r830", ["eighty-three", "r830"], "beat", "took", ["edge", "took"], "away", "joke", ["chart", "joke"]]);
  const bG = rel("geo", [["trick", "geo"], "geom", ["skill", "geom"], ["geometry", "geom"]]);
  const bK = rel("closer", [["closer", "closer"], ["stop", "closer"], "fivesix", ["first", "fivesix"], ["five", "fivesix"], ["six", "fivesix"], "nomatter", "free", "cost", ["bill", "cost"]]);
  const bT = rel("maybe", ["t10", "w828", "be833", "slow", "t2", "w733", "noise", ["decides", "noise"], "t55", "w436", "r472", "t25", ["reverse", "t25"], "w163", "be167", "every", "randw", ["beat", "randw"]]);
  const bB = rel("booth", [["magic", "booth"], ["geometry", "booth"], "toll", ["booth", "toll"]]);
  const bH = rel("hook", [["shape", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round05 t={t} b={b0} /> },
    { at: c("same"), native: true, el: (t) => <Setup05 t={t} b={bS} /> },
    { at: c("n200"), native: true, el: (t) => <Coin05 t={t} b={bC} /> },
    { at: c("geo"), native: true, el: (t) => <Geo05 t={t} b={bG} /> },
    { at: c("closer"), native: true, el: (t) => <Closer05 t={t} b={bK} /> },
    { at: c("maybe"), native: true, el: (t) => <Table05 t={t} b={bT} /> },
    { at: c("booth"), native: true, el: (t) => <Toll05 t={t} b={bB} /> },
    { at: c("hook"), native: true, el: (t) => <Hook05 t={t} b={bH} /> },
  ]);
} };
