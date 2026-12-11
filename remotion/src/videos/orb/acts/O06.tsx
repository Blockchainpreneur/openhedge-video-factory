import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { Lineup, Walls, Toss, SameTrade, FlipRows, Perm, Fisher, TeaCups, FlipHist, RVec, CoinMean, Eighty, Drift, MuN, Score } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_coin"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 06_coin — cues: step suspect stops dir coin same flip fisher tea runs none real coinr eighty knows notmuch lot usually
export const O06: Act = { id: "06_coin", build: (c) => {
  const lady = wt("testing", c("tea")), s = c("same"), u = c("usually");
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={2} /> },
    { at: c("suspect"), native: true, el: (t) => <Lineup t={t} /> },
    { at: c("stops"), native: true, el: (t) => <Walls t={t} b={[c("dir") - c("stops")]} /> },
    { at: c("coin"), native: true, el: (t) => <Toss t={t} /> },
    { at: s, native: true, el: (t) => <SameTrade t={t} b={[wt("entries", s) - s, wt("stops", s) - s, wt("exits", s) - s]} /> },
    { at: c("flip"), native: true, el: (t) => <FlipRows t={t} /> },
    { at: c("fisher"), native: true, el: (t) => <Perm t={t} /> },
    { at: c("tea"), native: true, el: (t) => <Fisher t={t} /> },
    { at: lady, native: true, el: (t) => <TeaCups t={t} b={[wt("milk", lady) - lady, wt("before", lady) - lady]} /> },
    { at: c("runs"), native: true, el: (t) => <FlipHist t={t} b={[c("none") - c("runs")]} /> },
    { at: c("real"), native: true, el: (t) => <RVec t={t} b={[99]} /> },
    { at: c("coinr"), native: true, el: (t) => <CoinMean t={t} /> },
    { at: c("eighty"), native: true, el: (t) => <Eighty t={t} /> },
    { at: c("knows"), native: true, el: (t) => <Drift t={t} b={[c("notmuch") - c("knows")]} /> },
    { at: c("lot"), native: true, el: (t) => <MuN t={t} /> },
    { at: u, native: true, el: (t) => <Score t={t} b={[wt("wins", u) - u, wt("video", u) - u]} /> },
  ];
} };
