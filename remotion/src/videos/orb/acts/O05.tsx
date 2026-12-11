import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { Minutes, Windows, Months, Trades, Waffles, SharpeRays, TqqqCut, Grow193, HeadStart, AfterPaper, Handshake, SheetHeart } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_replicate"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 05_replicate — cues: step data missing extra trades win sharpe t193 less after stranger
export const O05: Act = { id: "05_replicate", build: (c) => {
  const from = wt("from", c("data")), tf = wt("twenty-five", c("t193")), mean = wt("meaningful", c("stranger"));
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={1} /> },
    { at: c("data"), native: true, el: (t) => <Minutes t={t} b={wt("one-minute", c("data")) - c("data")} /> },
    { at: from, native: true, el: (t) => <Windows t={t} b={[wt("may", from) - from, wt("october", from) - from]} /> },
    { at: c("missing"), native: true, el: (t) => <Months t={t} b={[c("extra") - c("missing")]} /> },
    { at: c("trades"), native: true, el: (t) => <Trades t={t} /> },
    { at: c("win"), native: true, el: (t) => <Waffles t={t} b={[wt("mine", c("win")) - c("win")]} /> },
    { at: c("sharpe"), native: true, el: (t) => <SharpeRays t={t} b={[wt("one", c("sharpe")) - c("sharpe"), wt("mine", c("sharpe")) - c("sharpe")]} /> },
    { at: c("t193"), native: true, el: (t) => <TqqqCut t={t} /> },
    { at: tf, native: true, el: (t) => <Grow193 t={t} /> },
    { at: c("less"), native: true, el: (t) => <HeadStart t={t} /> },
    { at: c("after"), native: true, el: (t) => <AfterPaper t={t} b={[wt("just", c("after")) - c("after")]} /> },
    { at: c("stranger"), native: true, el: (t) => <Handshake t={t} /> },
    { at: mean, native: true, el: (t) => <SheetHeart t={t} /> },
  ];
} };
