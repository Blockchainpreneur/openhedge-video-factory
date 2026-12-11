import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Timeline } from "../story";
import { CHAPTERS } from "../data";
import { YearCoin } from "../figs/05";
import { DogTree, Receipts, Calendar156, NoNeg, Wedge, NoView, Peak77, Quirk, Paper, FourCarry, PremiumAll, Louder } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_mania"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 06_mania — cues: step dog paid c156 noneg got weeks noview peak quirk aqr assets premium louder y2021
export const D06: Act = { id: "06_mania", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  return [
    { at: 0, native: true, el: (t) => <Timeline t={t} chapter={3} /> },
    { at: c("dog"), native: true, el: (t) => <DogTree t={t} b={[R("borrowing", "dog"), R("dog", "dog")]} /> },
    { at: c("paid"), native: true, el: (t) => <Receipts t={t} b={R("long", "paid")} /> },
    { at: c("c156"), native: true, el: (t) => <Calendar156 t={t} b={[R("first", "c156"), R("times", "c156")]} /> },
    { at: c("noneg"), native: true, el: (t) => <NoNeg t={t} /> },
    { at: c("got"), native: true, el: (t) => <Wedge t={t} b={[R("twelve", "got"), R("cents", "got"), R("seven", "weeks", "got")]} /> },
    { at: c("noview"), native: true, el: (t) => <NoView t={t} /> },
    { at: c("peak"), native: true, el: (t) => <Peak77 t={t} b={[R("ninety-day", "peak"), R("seventy-seven", "peak")]} /> },
    { at: c("quirk"), native: true, el: (t) => <Quirk t={t} /> },
    { at: c("aqr"), native: true, el: (t) => <Paper t={t} b={[R("aqr", "aqr"), R("university", "aqr"), R("paper", "aqr"), R("carry", "aqr")]} /> },
    { at: c("assets"), native: true, el: (t) => <FourCarry t={t} b={[0, R("bonds", "assets"), R("commodities", "assets"), R("stock", "assets")]} /> },
    { at: c("premium"), native: true, el: (t) => <PremiumAll t={t} b={R("all", "premium")} /> },
    { at: c("louder"), native: true, el: (t) => <Louder t={t} b={R("louder", "louder")} /> },
    { at: c("y2021"), native: true, el: (t) => <YearCoin t={t} year="2021" from={CHAPTERS[2].bal} to={CHAPTERS[3].bal} p={29.3} b={[R("twenty-nine", "y2021"), R("percent", "y2021")]} /> },
  ];
} };
