import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Timeline } from "../story";
import { Lecture, Track, Payments, Calendar, Walk, CoinHop, Why, Dying, Combos, CoinFlip, Exception } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_road"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 02_road — cues: plan one real start walk r1..r7 why dies mill coin exc. Follow one dollar from 27 Nov 2019; chapter timeline; why one dollar.
export const D02: Act = { id: "02_road", build: (c) => {
  const svn = wt("seven", c("one")), r = (n: string) => c(n) - c("r1");
  return [
    { at: 0, native: true, el: (t) => <Lecture t={t} bFollow={wt("follow", 0)} bOne={wt("one", 2)} /> },
    { at: svn, native: true, el: (t) => <Track t={t} /> },
    { at: c("real"), native: true, el: (t) => <Payments t={t} bFee={wt("and", c("real")) - c("real")} /> },
    { at: c("start"), native: true, el: (t) => { const s = c("start"), nov = wt("november", s); return <Calendar t={t} b27={wt("twenty-seventh", s) - s} bNov={nov - s} b19={wt("twenty", nov) - s} />; } },
    { at: c("walk"), native: true, el: (t) => <Walk t={t} bToday={wt("until", c("walk")) - c("walk")} /> },
    { at: c("r1"), native: true, el: (t) => { const b = ["r1", "r2", "r3", "r4", "r5", "r6", "r7"].map(r); return <><Timeline t={t} chapter={1} beats={b} /><CoinHop t={t} beats={b} names={["bill", "crash", "mania", "collapse", "wall", "crowd", "verdict"].map((w, k) => wt(w, c(`r${k + 1}`)) - c("r1"))} /></>; } },
    { at: c("why"), native: true, el: (t) => <Why t={t} b={wt("dollar", c("why")) - c("why")} /> },
    { at: c("dies"), native: true, el: (t) => <Dying t={t} bDies={wt("dies", c("dies")) - c("dies")} bCosts={wt("costs", c("dies")) - c("dies")} /> },
    { at: c("mill"), native: true, el: (t) => <Combos t={t} bTF={wt("time", c("mill")) - c("mill")} bAC={wt("asset", c("mill")) - c("mill")} /> },
    { at: c("coin"), native: true, el: (t) => <CoinFlip t={t} bCoin={wt("coin", c("coin")) - c("coin")} bWorse={wt("worse", c("coin")) - c("coin")} /> },
    { at: c("exc"), native: true, el: (t) => <Exception t={t} bExc={wt("exception", c("exc")) - c("exc")} bEarn={wt("earn", c("exc")) - c("exc")} /> },
  ];
} };
