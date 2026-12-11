import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Roadmap5 } from "../story";
import { SeerDay, Check44, NeverStopped, Size5, NeverBack, Fifths, Newspaper, MinuteGrid } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_bug"].words;
// 07_bug — cues: q3 candle when stop mine future check p44 never worse size one five meant fifth money paper redo proper.
// Hard hits (SFX): p44 (crash: shake + coral ring ON the cue), fifth (ding: the bars rise on the cue, 2.72 lands on "two."). SeerCandle owns the act.
const ID = "07_bug";
export const Q07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const candle = c("candle"), check = c("check"), never = c("never"), worse = c("worse"), meant = c("meant"), fifth = c("fifth"), paper = c("paper"), redo = c("redo");
  const r = (w: string, from: number, base: number) => wt(w, from) - base;
  return [
    // q3 · roadmap, step 3 lit
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={3} /> },
    // candle … future · the seer candle; "low"; "?" on "when"; the day path to the entry on "stop"; his stop on "low"; BUY on "buy";
    //   "my code" on "code"; the whole-day low on "whole"; the future lights coral from "including" to "happened"
    { at: candle, native: true, el: (t) => <SeerDay t={t} b={[r("low", candle, candle), r("when", c("when"), candle), r("stop", c("stop"), candle), r("low", c("stop"), candle), r("buy", c("stop"), candle),
      r("code", c("mine"), candle), r("whole", c("mine"), candle), c("future") - candle, r("happened", c("future"), candle)]} /> },
    // check / p44 · 1,442 lands on "forty-two"; one-minute ring; CRASH on p44; 44% lands on "percent"; "low after entry" on "after"
    { at: check, native: true, el: (t) => <Check44 t={t} b={[r("one", check, check), r("forty-two", check, check), r("trades", check, check), r("one-minute", check, check),
      c("p44") - check, r("forty-four", c("p44"), check), r("percent", c("p44"), check), r("after", c("p44"), check)]} /> },
    // never · five trades, stops never touched; flash on "stopped"; "never hit" on "bought"
    { at: never, native: true, el: (t) => <NeverStopped t={t} b={[r("nobody", never, never), r("stopped", never, never), r("bought", never, never)]} /> },
    // worse / size / one / five · coral pulse on "worse"; tight stop on "tight"; bar grows on "bigger"; 1% on "one"; 5× on "five"; 1× + 5% on "five" (percent)
    { at: worse, native: true, el: (t) => <Size5 t={t} b={[r("worse", worse, worse), r("tight", c("size"), worse), r("bigger", c("size"), worse), r("one", c("one"), worse), r("five", c("one"), worse), r("times", c("one"), worse), r("five", c("five"), worse)]} /> },
    // meant · the seer reveals; tight stop on "tight"; the path rises on "never"; rings on "back"
    { at: meant, native: true, el: (t) => <NeverBack t={t} b={[r("backtest", meant, meant), r("tight", meant, meant), r("never", meant, meant), r("back", meant, meant)]} /> },
    // fifth / money · bars rise on the cue (ding); "tightest"; values on "profit"; 2.72 lands on "two."; weights on "sizing"; "most money" on "money"
    { at: fifth, native: true, el: (t) => <Fifths t={t} b={[0.2, r("tightest", fifth, fifth), r("profit", fifth, fifth), r("two", fifth, fifth), r("two.", fifth, fifth),
      r("exactly", c("money"), fifth), r("sizing", c("money"), fifth), r("money", c("money"), fifth)]} /> },
    // paper · sun arc; BUY on "trading"; "morning"; "afternoon"; the newspaper flies back on "newspaper"
    { at: paper, native: true, el: (t) => <Newspaper t={t} b={[r("trading", paper, paper), r("morning", paper, paper), r("afternoon", paper, paper), r("newspaper", paper, paper)]} /> },
    // redo / proper · the minute grid fills; "1,999 days" on "day"; check on "did"; "?" on "properly"
    { at: redo, native: true, el: (t) => <MinuteGrid t={t} b={[r("one-minute", redo, redo), r("day", redo, redo), r("did", c("proper"), redo), r("properly", c("proper"), redo)]} /> },
  ];
} };
