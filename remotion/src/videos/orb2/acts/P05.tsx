import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { Lineup, Walls, Toss, SameTrade, FlipRows, Perm, Fisher, TeaCups, FlipHist, RVec, CoinMean, Eighty, Drift, Score } from "../../orb/figs/06";
import { Priorities, Podium, Lever } from "../figs/05";
import { QMark } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_coin"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 05_coin — cues: step suspect stops walls coin same flip fisher tea serious runs none real coinr eighty humiliated today knows danger more
export const P05: Act = { id: "05_coin", build: (c) => {
  const R = (w: string, after: string) => wt(w, c(after)) - c(after);
  const lady = wt("testing", c("tea")), s = c("same"), h = c("humiliated"), td = c("today");
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={2} /> },
    { at: c("suspect"), native: true, el: (t) => <Lineup t={t} /> },
    { at: c("stops"), native: true, el: (t) => <Walls t={t} b={[R("direction", "stops")]} /> },
    { at: c("coin"), native: true, el: (t) => <Toss t={t} /> },
    { at: s, native: true, el: (t) => <SameTrade t={t} b={[wt("entries", s) - s, wt("stops", s) - s, wt("exits", s) - s]} /> },
    { at: c("flip"), native: true, el: (t) => <FlipRows t={t} /> },
    { at: c("fisher"), native: true, el: (t) => <Perm t={t} /> },
    { at: c("tea"), native: true, el: (t) => <Fisher t={t} /> },
    { at: lady, native: true, el: (t) => <TeaCups t={t} b={[wt("milk", lady) - lady, wt("before", lady) - lady]} /> },
    { at: c("serious"), native: true, el: (t) => <Priorities t={t} b={[R("priorities", "serious")]} /> },
    { at: c("runs"), native: true, el: (t) => <FlipHist t={t} b={[c("none") - c("runs")]} /> },
    { at: c("real"), native: true, el: (t) => <RVec t={t} b={[99]} /> },
    { at: c("coinr"), native: true, el: (t) => <CoinMean t={t} /> },
    { at: c("eighty"), native: true, el: (t) => <Eighty t={t} /> },
    { at: h, native: true, el: (t) => <Score t={t} b={[wt("wins", h) - h, wt("video", h) - h]} /> },
    { at: td, native: true, el: (t) => <Podium t={t} b={[wt("humiliated", td) - td, wt("felt", td) - td]} /> },
    { at: c("knows"), native: true, el: (t) => <Drift t={t} b={[99]} /> },
    { at: c("danger"), native: true, el: (t) => <Lever t={t} /> },
    { at: c("more"), native: true, el: (t) => <QMark t={t} b={[0.5, R("more", "more")]} /> },
  ];
} };
