import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { InOut, LadderFan, Two96, Rungs, Dinner, Risk15, Bite, Pie27, NineLose, Amplify, Shares210, PerCent, LevVec, Planned, Ends43, Under90, Recover, ValueFn, Nobody } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_cents"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 08_cents — cues: step add s0 s05 s1 s15 s2 dd96 s3 dinner why risk15 quarter nine shares same twice lev indep k43 dd90 nine00 kahneman nobody
export const O08: Act = { id: "08_cents", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const tw = wt("twenty-seven", c("quarter")); const nineH = wt("nine", c("nine00") + 1.5);
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={4} /> },
    { at: c("add"), native: true, el: (t) => <InOut t={t} b={[R("per", "add"), R("in", "add"), R("out", "add")]} /> },
    { at: c("s0"), native: true, el: (t) => <LadderFan t={t} b={[c("s05") - c("s0"), c("s1") - c("s0"), c("s15") - c("s0")]} /> },
    { at: c("s2"), native: true, el: (t) => <Two96 t={t} b={[c("dd96") - c("s2")]} /> },
    { at: c("s3"), native: true, el: (t) => <Rungs t={t} b={[R("one", "s3")]} /> },
    { at: c("dinner"), native: true, el: (t) => <Dinner t={t} b={[R("zero", "dinner"), R("two", "dinner"), R("retirement", "dinner"), R("to", "dinner"), R("family", "dinner")]} /> },
    { at: c("why"), native: true, el: (t) => <Risk15 t={t} b={[R("risk", "risk15", "why"), R("fifteen", "risk15", "why")]} /> },
    { at: c("quarter"), native: true, el: (t) => <Bite t={t} b={[R("two", "quarter"), wt("two", c("quarter") + 0.5) - c("quarter")]} /> },
    { at: tw, native: true, el: (t) => <Pie27 t={t} b={[wt("every", tw) - tw]} /> },
    { at: c("nine"), native: true, el: (t) => <NineLose t={t} b={[R("nine", "nine")]} /> },
    { at: c("shares"), native: true, el: (t) => <Amplify t={t} b={[R("tqqq", "shares")]} /> },
    { at: c("same"), native: true, el: (t) => <Shares210 t={t} b={[R("twice", "same")]} /> },
    { at: c("twice"), native: true, el: (t) => <PerCent t={t} b={[R("twice", "twice")]} /> },
    { at: c("lev"), native: true, el: (t) => <LevVec t={t} b={[R("edge", "lev"), R("costs", "lev")]} /> },
    { at: c("indep"), native: true, el: (t) => <Planned t={t} b={[R("measures", "indep"), R("planned", "indep")]} /> },
    { at: c("k43"), native: true, el: (t) => <Ends43 t={t} b={[R("forty-three", "k43"), R("eight", "k43")]} /> },
    { at: c("dd90"), native: true, el: (t) => <Under90 t={t} b={[R("ninety", "dd90")]} /> },
    { at: c("nine00"), native: true, el: (t) => <Recover t={t} b={[nineH - c("nine00"), R("zero", "nine00")]} /> },
    { at: c("kahneman"), native: true, el: (t) => <ValueFn t={t} b={[R("losses", "kahneman"), R("twice", "kahneman"), R("gains", "kahneman")]} /> },
    { at: c("nobody"), native: true, el: (t) => <Nobody t={t} b={[R("comments", "nobody")]} /> },
  ];
} };
