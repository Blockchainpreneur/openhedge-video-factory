import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { Forget, PlainQQQ, Range10, HoldSlip, Equity105, Y2022, Corr, VsBH, EndGap, Lose82, DD33, SizeLens, Donut85, SizeCap, Pinned, LevRule } from "../../orb/figs/09";
import { LeverSP, PriceMA, Hysteresis, PlugRule } from "../../carry2/figs/07";
import { Accountant, Y2023, Rewind, QuestionAgain, QBig } from "../figs/08";
import { mkWt } from "./P07";
const wt = mkWt((CUES as unknown as Record<string, { words: [number, string][] }>)["08_survivor"].words, "08_survivor");
// 08_survivor — cues: step forget plain stop60 slip k105 yr18 y2022 corr accountant but bh lose dd33 y23 size e85 broker decides rule oh ma90 out in plug back q whyq
export const P08: Act = { id: "08_survivor", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const same = wt("same", c("bh"));
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={5} /> },
    { at: c("forget"), native: true, el: (t) => <Forget t={t} b={wt("forget", c("forget") + 0.5) - c("forget")} /> },
    { at: c("plain"), native: true, el: (t) => <PlainQQQ t={t} /> },
    { at: c("stop60"), native: true, el: (t) => <Range10 t={t} b={R("sixty", "stop60")} /> },
    { at: c("slip"), native: true, el: (t) => <HoldSlip t={t} b={[R("entry", "slip") - 0.25, R("exit", "slip"), R("pessimistic", "slip")]} /> },
    { at: c("k105"), native: true, el: (t) => <Equity105 t={t} b={[R("hundred", "k105"), R("eighteen", "yr18", "k105")]} /> },
    { at: c("y2022"), native: true, el: (t) => <Y2022 t={t} b={[R("lost", "y2022"), R("this", "y2022")]} /> },
    { at: c("corr"), native: true, el: (t) => <Corr t={t} b={R("zero", "corr")} /> },
    { at: c("accountant"), native: true, el: (t) => <Accountant t={t} b={[R("boring", "accountant"), R("beige", "accountant"), R("still", "accountant")]} /> },
    { at: c("but"), native: true, el: (t) => <VsBH t={t} b={[0.4, c("bh") - c("but")]} /> },
    { at: same, native: true, el: (t) => <EndGap t={t} b={wt("twelve", same) - same} /> },
    { at: c("lose"), native: true, el: (t) => <Lose82 t={t} /> },
    { at: c("dd33"), native: true, el: (t) => <DD33 t={t} /> },
    { at: c("y23"), native: true, el: (t) => <Y2023 t={t} /> },
    { at: c("size"), native: true, el: (t) => <SizeLens t={t} /> },
    { at: c("e85"), native: true, el: (t) => <Donut85 t={t} b={R("risk", "e85")} /> },
    { at: c("broker"), native: true, el: (t) => <SizeCap t={t} b={R("four-times", "broker")} /> },
    { at: c("decides"), native: true, el: (t) => <Pinned t={t} /> },
    { at: c("rule"), native: true, el: (t) => <LevRule t={t} b={[R("without", "rule"), R("rule", "rule")]} /> },
    { at: c("oh"), native: true, el: (t) => <LeverSP t={t} b={[R("s", "oh"), R("openhedge", "oh")]} /> },
    { at: c("ma90"), native: true, el: (t) => <PriceMA t={t} b={[0.1, R("ninety-day", "ma90")]} /> },
    { at: c("out"), native: true, el: (t) => <Hysteresis t={t} b={[R("turn", "out"), R("back", "in", "out"), R("calm", "in", "out")]} /> },
    // the plug SFX fires on the cue: strike the code glyph, click the plug while the SFX plays, then the rule runs
    { at: c("plug"), native: true, el: (t) => <PlugRule t={t} b={[0.2, 0.75, 1.3]} /> },
    { at: c("back"), native: true, el: (t) => <Rewind t={t} b={R("question", "back")} /> },
    { at: c("q"), native: true, el: (t) => <QuestionAgain t={t} b={[R("six", "q"), R("eighteen", "q")]} /> },
    { at: c("whyq"), native: true, el: (t) => <QBig t={t} b={[R("destroy", "whyq"), R("scratch", "whyq")]} /> },
  ];
} };
