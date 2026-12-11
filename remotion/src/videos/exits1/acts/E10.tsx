import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Roadmap5, QMark, Promises4 } from "../story";
import { Papers1990, ReversalWave, FrenchFactor, PhaseScatter, RideFight, NotSlow, AfterDrop, Google119, Recap3, Edge38, ThinScale, Receipt, FinePrint, Limits, SplitFresh, PromiseStrips, ordered } from "../figs/10";
// 10_finale — cues: q5 jeg leh rev give french ours top back | answer rides fights slow sells bounce google bottom x119 | sum x1 x2 x3 dollars whole thin
//   | rule receipt | fine daily nofut noent nostop split | prom p1 p2 p3 p4.   Hard hits: answer (boom → "?" becomes "!"), receipt (strip starts on the cue).
const ID = "10_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const E10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const P = c("prom");
  const pr = (w: string, after: string) => wt(w, c(after)) - P;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={5} /> },
    { at: c("jeg"), native: true, el: (t) => <Papers1990 t={t} b={[R("journal", "jeg"), c("leh") - c("jeg"), R("quarterly", "jeg", "leh")]} /> },
    { at: c("rev"), native: true, el: (t) => <ReversalWave t={t} b={[c("give") - c("rev"), R("weeks", "rev", "give")]} /> },
    { at: c("french"), native: true, el: (t) => <FrenchFactor t={t} b={[R("kenneth", "french"), R("reversal", "french"), R("free", "french"), R("every", "french")]} /> },
    { at: c("ours"), native: true, el: (t) => <PhaseScatter t={t} b={[R("top", "ours"), R("ten-day", "ours"), R("gave", "ours", "back"), R("two", "ours", "back"), R("four", "ours", "back")]} /> },
    // boom on {answer}: the "?" is already there and turns into "!" right away
    { at: c("answer"), native: true, el: (t) => <QMark t={t} at={-0.7} bang={0.1} /> },
    { at: c("rides"), native: true, el: (t) => <RideFight t={t} b={[R("rides", "rides"), c("fights") - c("rides"), R("drop", "rides", "fights"), R("fights", "rides", "fights")]} /> },
    { at: c("slow"), native: true, el: (t) => <NotSlow t={t} b={[R("cross", "slow"), R("lose", "slow"), wt("slow.", c("slow") + 1) - c("slow")]} /> },
    { at: c("sells"), native: true, el: (t) => <AfterDrop t={t} b={[R("sells", "sells"), R("drop", "sells"), c("bounce") - c("sells"), R("back", "sells", "bounce")]} /> },
    { at: c("google"), native: true, el: (t) => <Google119 t={t} b={[R("google", "google"), R("april", "google"), R("fired", "google", "bottom"), c("x119") - c("google"), R("nineteen", "google", "x119"), R("everyone", "google", "x119")]} /> },
    { at: c("sum"), native: true, el: (t) => <Recap3 t={t} b={[R("death", "sum", "x1"), R("minus", "sum", "x1"), R("breaks", "sum", "x2"), R("minus", "sum", "x2"), R("strength", "sum", "x3"), R("stretched", "sum", "x3"), R("plus", "sum", "x3")]} /> },
    { at: c("dollars"), native: true, el: (t) => <Edge38 t={t} b={[R("ten-thousand", "dollars"), R("thirty-eight", "dollars"), R("whole", "dollars", "whole")]} /> },
    { at: c("thin"), native: true, el: (t) => <ThinScale t={t} b={[R("business", "thin"), R("market", "thin"), R("jane", "thin"), R("fractions", "thin"), R("scale", "thin")]} /> },
    // the receipt strip starts feeding on the {receipt} cue; −0.77% prints on the word "receipt"
    { at: c("rule"), native: true, el: (t) => <Receipt t={t} b={[c("receipt") - c("rule"), R("fires", "rule", "receipt"), R("drop", "rule", "receipt"), R("exit", "rule", "receipt"), wt("receipt", c("receipt") + 1) - c("rule")]} /> },
    { at: c("fine"), native: true, el: (t) => <FinePrint t={t} b={[R("caught", "fine")]} /> },
    { at: c("daily"), native: true, el: (t) => <Limits t={t} b={[R("data", "daily"), R("us", "daily"), R("only", "daily"), R("futures", "daily", "nofut"), R("intraday", "daily", "nofut"), R("crypto", "daily", "nofut"),
      c("noent") - c("daily"), R("combined", "daily", "noent"), c("nostop") - c("daily"), R("stop", "daily", "nostop"), R("another", "daily", "nostop"), wt("no", wt("was", c("nostop") + 3)) - c("daily")]} /> },
    { at: c("split"), native: true, el: (t) => <SplitFresh t={t} b={[R("split", "split"), R("found", "split"), R("fresh", "split")]} /> },
    { at: P, native: true, el: (t) => { const chk = [pr("test", "p1"), pr("placebo", "p2"), pr("survivor", "p3"), pr("plug-and-play", "p4")]; const win: [number, number, number, number] = [c("p1") - P, c("p2") - P, c("p3") - P, c("p4") - P];
      const cur = win.filter((w) => t >= w).length - 1; return <>
      <Promises4 t={t} on={[0.15, 0.35, 0.55, 0.75]} check={chk} focus={cur >= 0 && cur < 3 ? cur : cur === 3 && t < chk[3] + 0.4 ? 3 : undefined} />
      <PromiseStrips t={t} win={win} b={[pr("move", "p1"), pr("random", "p1"), pr("zero", "p2"), pr("strength", "p3"), chk[3]]} /></>; } },
  ]);
} };
