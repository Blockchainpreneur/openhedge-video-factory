import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Timeline } from "../story";
import { SevenSpiral, DollarLog, Compound, Sonar, SignFlip, Euphoria, Loupe, Skyline, YtdDial, SlopeFan, Levels, TbillScatter, YtdRace, Ring100, FlowFlip, AfterTax, Shave, Roll15107 } from "../figs/11";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["11_verdict"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 11_verdict — cues: step seven final cagr dd btc every a b c d e shape flat four losing back tax snacks
export const D11: Act = { id: "11_verdict", build: (c) => {
  const r = (from: string, w: string) => wt(w, c(from)) - c(from);
  const almost = wt("almost", c("flat")), ran = wt("ran", c("back")), fif = wt("fifteen", c("snacks"));
  return [
    { at: 0, native: true, el: (t) => <Timeline t={t} chapter={7} /> },
    { at: c("seven"), native: true, el: (t) => <SevenSpiral t={t} bE={r("seven", "every")} /> },
    { at: c("final"), native: true, el: (t) => <DollarLog t={t} b87={r("final", "eighty")} /> },
    { at: c("cagr"), native: true, el: (t) => <Compound t={t} /> },
    { at: c("dd"), native: true, el: (t) => <Sonar t={t} mode="dd" b={r("dd", "minus")} /> },
    { at: c("btc"), native: true, el: (t) => <Sonar t={t} mode="btc" b={r("btc", "seventy")} /> },
    { at: c("every"), native: true, el: (t) => <SignFlip t={t} /> },
    { at: c("a"), native: true, el: (t) => <Euphoria t={t} b={[r("a", "seventeen"), wt("twenty-nine", c("a")) - c("a")]} /> },
    { at: c("c"), native: true, el: (t) => <Loupe t={t} b={r("c", "one")} /> },
    { at: c("d"), native: true, el: (t) => <Skyline t={t} b={[r("d", "six"), r("d", "nine"), r("d", "three")]} /> },
    { at: c("e"), native: true, el: (t) => <YtdDial t={t} b={r("e", "one")} /> },
    { at: c("shape"), native: true, el: (t) => <SlopeFan t={t} b={[c("flat") - c("shape"), wt("euphoric", c("flat")) - c("shape")]} /> },
    { at: almost, native: true, el: (t) => <Levels t={t} b={wt("flat", almost) - almost} /> },
    { at: c("four"), native: true, el: (t) => <TbillScatter t={t} b={r("four", "four")} /> },
    { at: c("losing"), native: true, el: (t) => <YtdRace t={t} b={[r("losing", "one"), r("losing", "three")]} /> },
    { at: c("back"), native: true, el: (t) => <Ring100 t={t} b={r("back", "twenty-six")} /> },
    { at: ran, native: true, el: (t) => <FlowFlip t={t} b={[wt("shorts", ran) - ran, wt("longs", ran) - ran]} /> },
    { at: c("tax"), native: true, el: (t) => <AfterTax t={t} b={r("tax", "taxes")} /> },
    { at: c("snacks"), native: true, el: (t) => <Shave t={t} /> },
    { at: fif, native: true, el: (t) => <Roll15107 t={t} b={wt("bring", fif) - fif} /> },
  ];
} };
