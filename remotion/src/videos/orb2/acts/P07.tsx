import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { LadderFan, Two96, Rungs, Amplify, Shares210, LevVec, Ends43, Under90, Recover, ValueFn, Nobody } from "../../orb/figs/08";
import { S2Hit, YachtBus, Question2, CentTimes, Flatline, Walker } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_cents"].words;
/** First word at/after `after` starting with `w` (lower-case); throws on a miss so a typo never silently becomes 0. */
export const mkWt = (words: [number, string][], act: string) => (w: string, after: number) => { const f = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)); if (!f) throw new Error(`${act}: word ${w} after ${after} missing`); return f[0]; };
const wt = mkWt(WORDS, "07_cents");
// 07_cents — cues: step s0 s05 s1 s15 s2 dd96 s3 yacht there same cents double shares twice lev indep dd90 nine00 kahneman nobody dead notquite walk
export const P07: Act = { id: "07_cents", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const nineH = wt("nine", c("nine00") + 1.5);
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={4} /> },
    { at: c("s0"), native: true, el: (t) => <LadderFan t={t} b={[c("s05") - c("s0"), c("s1") - c("s0"), c("s15") - c("s0")]} /> },
    { at: c("s2"), native: true, el: (t) => <><Two96 t={t} b={[c("dd96") - c("s2")]} /><S2Hit t={t} /></> },
    { at: c("s3"), native: true, el: (t) => <Rungs t={t} b={[R("one", "s3")]} /> },
    { at: c("yacht"), native: true, el: (t) => <YachtBus t={t} b={[R("bus", "yacht"), R("three", "yacht")]} /> },
    { at: c("there"), native: true, el: (t) => <Question2 t={t} b={[c("same") - c("there"), c("cents") - c("there")]} /> },
    { at: c("double"), native: true, el: (t) => <Amplify t={t} b={[R("tqqq", "double")]} /> },
    { at: c("shares"), native: true, el: (t) => <Shares210 t={t} b={[R("twice", "shares")]} /> },
    { at: c("twice"), native: true, el: (t) => <CentTimes t={t} b={[R("twice", "twice")]} /> },
    { at: c("lev"), native: true, el: (t) => <LevVec t={t} b={[R("edge", "lev"), R("costs", "lev")]} /> },
    { at: c("indep"), native: true, el: (t) => <Ends43 t={t} b={[R("forty-three", "indep"), R("eight", "indep")]} /> },
    { at: c("dd90"), native: true, el: (t) => <Under90 t={t} b={[R("ninety", "dd90")]} /> },
    { at: c("nine00"), native: true, el: (t) => <Recover t={t} b={[nineH - c("nine00"), R("start", "nine00")]} /> },
    { at: c("kahneman"), native: true, el: (t) => <ValueFn t={t} b={[R("losses", "kahneman"), R("twice", "kahneman"), R("gains", "kahneman")]} /> },
    { at: c("nobody"), native: true, el: (t) => <Nobody t={t} b={[R("comments", "nobody")]} /> },
    { at: c("dead"), native: true, el: (t) => <Flatline t={t} b={[c("notquite") - c("dead")]} /> },
    { at: c("walk"), native: true, el: (t) => <Walker t={t} b={[R("face", "walk"), R("walking", "walk")]} /> },
  ];
} };
