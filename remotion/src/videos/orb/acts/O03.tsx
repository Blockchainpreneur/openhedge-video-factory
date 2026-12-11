import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { PaperQ, Betteridge, Yes, Carlo, Andrew, QQQ, Liquid, Window, PaperCurve, Bench, Lever3, PctBars, Footnote, SixFour } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_paper"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 03_paper — cues: title betteridge authors carlo andrew qqq result bench tqqq tight big million.
export const O03: Act = { id: "03_paper", build: (c) => {
  const liq = wt("and", wt("hundred", c("qqq"))), tw = wt("twenty-five", c("result")), plus = wt("plus", c("tqqq"));
  const r = (w: string, base: string | number) => { const b = typeof base === "number" ? base : c(base); return wt(w, b) - b; };
  return [
    { at: 0, native: true, el: (t) => <PaperQ t={t} bCan={r("can", 0)} bQ={r("profitable", 0)} /> },
    { at: c("betteridge"), native: true, el: (t) => <Betteridge t={t} bQm={r("question", "betteridge")} bNo={r("no", "betteridge")} /> },
    { at: c("authors"), native: true, el: (t) => <Yes t={t} bYes={r("yes", "authors")} /> },
    { at: c("carlo"), native: true, el: (t) => <Carlo t={t} /> },
    { at: c("andrew"), native: true, el: (t) => <Andrew t={t} bBear={r("bear", "andrew")} /> },
    { at: c("qqq"), native: true, el: (t) => <QQQ t={t} bFund={r("fund", "qqq")} bNdx={r("nasdaq", "qqq")} /> },
    { at: liq, native: true, el: (t) => <Liquid t={t} bEarth={r("earth", liq)} /> },
    { at: c("result"), native: true, el: (t) => <Window t={t} bFeb={r("february", "result")} /> },
    { at: tw, native: true, el: (t) => <PaperCurve t={t} bBecame={r("became", tw)} bEnd={wt("six", wt("became", tw)) - tw} /> },
    { at: c("bench"), native: true, el: (t) => <Bench t={t} bHold={r("holding", "bench")} bEnd={r("thousand", "bench")} /> },
    { at: c("tqqq"), native: true, el: (t) => <Lever3 t={t} bT={r("tqqq", "tqqq")} b3={r("three", "tqqq")} /> },
    { at: plus, native: true, el: (t) => <PctBars t={t} bPlus={0.1} /> },
    { at: c("tight"), native: true, el: (t) => <Footnote t={t} bFoot={r("footnote", "tight")} bTight={r("tighter", "tight")} /> },
    { at: c("big"), native: true, el: (t) => <PctBars t={t} bPlus={0} tight /> },
    { at: c("million"), native: true, el: (t) => <SixFour t={t} bFrom={r("from", "million")} /> },
  ];
} };
