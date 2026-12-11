import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Roadmap, Riddle } from "../story";
import { Rounds } from "../figs/04";
import { MaxVsOne, WhitePaper, BestOf, Field, Hist, Odds, FisherHero, Crop, DiceCup } from "../figs/06";

const wt = mkWt("06_luck");
// 06_luck — cues: step honest white best rep total champs med lucky unlucky claude beats notall plain fisher crop dice but.
// Strong hits: total (30,000 lands on the cue), claude (Claude's 0.64 line slams in on the cue).
export const C06: Act = { id: "06_luck", build: (c) => {
  const R = (w: string, cue: string, after = c(cue)) => wt(w, after) - c(cue);
  const ch = c("champs"); const Rc = (w: string, after: number) => wt(w, after) - ch;
  const ron = wt("ronald", c("fisher")); const did = wt("did", c("but") + 4);
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={3} /> },
    // keeping the best of 100 ≠ one random strategy
    { at: c("honest"), native: true, el: (t) => <MaxVsOne t={t} b={[R("hundred", "honest"), R("keeps", "honest"), R("compared", "honest"), R("one", "honest", c("honest") + 4)]} /> },
    // Halbert White, 2000: the reality check
    { at: c("white"), native: true, el: (t) => <WhitePaper t={t} b={[R("white", "white"), R("two", "white"), R("reality", "white"), R("check", "white")]} /> },
    // compare it to the best of 100 random ones
    { at: c("best"), native: true, el: (t) => <BestOf t={t} b={[R("best", "best"), R("hundred", "best")]} /> },
    // 300 replicates × 100 → 30,000 random strategies (hit)
    { at: c("rep"), native: true, el: (t) => <Field t={t} b={[R("three", "rep"), R("times", "rep"), c("total") - c("rep"), R("random", "rep", c("total"))]} /> },
    // 300 champions → into the vault → histogram; median, luckiest, unluckiest, Claude (hit), 75 %
    { at: ch, native: true, el: (t) => <Hist t={t} b={[Rc("vault", ch), c("med") - ch, Rc("four", c("med")), c("lucky") - ch, Rc("nine", c("lucky")), c("unlucky") - ch, Rc("three", c("unlucky")), c("claude") - ch, c("beats") - ch, Rc("seventy", c("beats")), c("notall") - ch, Rc("seventy", c("notall"))]} /> },
    // 1 in 4 vs the bar: 1 in 20
    { at: c("plain"), native: true, el: (t) => <Odds t={t} b={[R("one", "plain"), R("four", "plain"), R("random", "plain"), R("bar", "plain", c("fisher")), R("twenty", "plain", c("fisher"))]} /> },
    // Ronald Fisher, 1925, testing crops
    { at: ron, native: true, el: (t) => <FisherHero t={t} b={[wt("crops", ron) - ron]} /> },
    // Bitcoin is just a more volatile crop
    { at: c("crop"), native: true, el: (t) => <Crop t={t} b={[R("volatile", "crop")]} /> },
    // a bit better than a dice cup with patience
    { at: c("dice"), native: true, el: (t) => <DiceCup t={t} b={[R("smartest", "dice"), R("better", "dice"), R("dice", "dice"), R("patience", "dice")]} /> },
    // but… in those hundred rounds, did it learn anything?
    { at: c("but"), native: true, el: (t) => <Rounds t={t} b={[0.9, 0.6, R("hundred", "but"), 99]} q={R("rounds", "but") + 0.2} /> },
    { at: did, native: true, el: (t) => <Riddle t={t} /> },
  ];
} };
