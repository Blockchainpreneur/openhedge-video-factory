import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { Forget, PlainQQQ, Range10, HoldSlip, Equity105, Y2022, Corr, NightBoth, VsBH, EndGap, Lose82, DD33, Years2326, SizeLens, Donut85, SizeCap, Pinned, ToTQQQ, LevRule } from "../figs/09";
import { LeverSP, PriceMA, Hysteresis, PlugRule } from "../../carry2/figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_survivor"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 09_survivor — cues: step forget forget2 plain stop10 hold slip k105 yr18 y2022 corr why hype bh lose dd33 y23 flat size e85 broker decides tqqq rule oh ma90 out in plug
export const O09: Act = { id: "09_survivor", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const same = wt("same", c("bh")); const sets = wt("sets", c("oh"));
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={5} /> },
    { at: c("forget"), native: true, el: (t) => <Forget t={t} b={c("forget2") - c("forget")} /> },
    { at: c("plain"), native: true, el: (t) => <PlainQQQ t={t} /> },
    { at: c("stop10"), native: true, el: (t) => <Range10 t={t} b={R("sixty", "stop10")} /> },
    { at: c("hold"), native: true, el: (t) => <HoldSlip t={t} b={[c("slip") - c("hold"), R("exit", "slip", "hold"), R("pessimistic", "slip", "hold")]} /> },
    { at: c("k105"), native: true, el: (t) => <Equity105 t={t} b={[R("hundred", "k105"), R("eighteen", "yr18", "k105")]} /> },
    { at: c("y2022"), native: true, el: (t) => <Y2022 t={t} b={[R("lost", "y2022"), R("this", "y2022")]} /> },
    { at: c("corr"), native: true, el: (t) => <Corr t={t} b={R("zero", "corr")} /> },
    { at: c("why"), native: true, el: (t) => <NightBoth t={t} b={R("both", "why")} /> },
    { at: c("hype"), native: true, el: (t) => <VsBH t={t} b={[R("carried", "hype"), c("bh") - c("hype")]} /> },
    { at: same, native: true, el: (t) => <EndGap t={t} b={wt("twelve", same) - same} /> },
    { at: c("lose"), native: true, el: (t) => <Lose82 t={t} /> },
    { at: c("dd33"), native: true, el: (t) => <DD33 t={t} /> },
    { at: c("y23"), native: true, el: (t) => <Years2326 t={t} b={R("this", "flat", "y23")} /> },
    { at: c("size"), native: true, el: (t) => <SizeLens t={t} /> },
    { at: c("e85"), native: true, el: (t) => <Donut85 t={t} b={R("risk", "e85")} /> },
    { at: c("broker"), native: true, el: (t) => <SizeCap t={t} b={R("four-times", "broker")} /> },
    { at: c("decides"), native: true, el: (t) => <Pinned t={t} /> },
    { at: c("tqqq"), native: true, el: (t) => <ToTQQQ t={t} b={[R("tqqq", "tqqq"), R("where", "tqqq")]} /> },
    { at: c("rule"), native: true, el: (t) => <LevRule t={t} b={[R("without", "rule"), R("rule", "rule")]} /> },
    { at: c("oh"), native: true, el: (t) => <LeverSP t={t} b={[R("s", "oh"), R("openhedge", "oh")]} /> },
    { at: sets, native: true, el: (t) => <PriceMA t={t} b={[wt("price", sets) - sets, wt("ninety-day", sets) - sets]} /> },
    { at: c("out"), native: true, el: (t) => <Hysteresis t={t} b={[R("turn", "out"), R("back", "in", "out"), R("calm", "in", "out")]} /> },
    { at: c("plug"), native: true, el: (t) => <PlugRule t={t} b={[R("code", "plug"), R("plug", "plug"), R("rule", "plug")]} /> },
  ];
} };
