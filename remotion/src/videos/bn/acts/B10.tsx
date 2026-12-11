import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Tests5, QMark } from "../story";
import { Svg, Monogram } from "../motifs";
import { DayToHour, Trades1000, Markets4, NqHist, GoldCount, GoldHist, GoldSplit, EarlyHist, Mania } from "../figs/10";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["10_hour"].words;
// 10_hour — cues: t5 k1000 sp btc nq nq21 gold g341 guess g04 this twice dates split up before mania legend.
// SFX: g04 (ding → 0.4% lands ON the cue), dates (record scratch → the calendar ruler + gold split).
const ID = "10_hour";
export const B10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const k1000 = c("k1000"), sp = c("sp"), btc = c("btc"), nq = c("nq"), nq21 = c("nq21"), gold = c("gold"), g341 = c("g341"), guess = c("guess"), g04 = c("g04");
  const ths = c("this"), twice = c("twice"), dates = c("dates"), split = c("split"), up = c("up"), before = c("before"), mania = c("mania"), legend = c("legend");
  const same = wt("same", 0);
  const L = (w: string, after: number, base: number) => wt(w, after) - base;
  return [
    // t5 · TEST 5 OF 5
    { at: 0, native: true, el: (t) => <Tests5 t={t} step={5} /> },
    // same · 20 day-ticks → hour ticks: "20 h", "20 days" struck
    { at: same, native: true, el: (t) => <DayToHour t={t} b={[0, L("hours", same, same), L("days.", same, same)]} /> },
    // k1000 · > 1,000 trades per market
    { at: k1000, native: true, el: (t) => <Trades1000 t={t} b={[L("thousand", k1000, k1000), L("trades", k1000, k1000)]} /> },
    // sp / btc / nq · S&P ≈ 0 ($13,970), Bitcoin eaten by costs (−$12,758), Nasdaq $291,271
    { at: sp, native: true, el: (t) => <Markets4 t={t} b={[L("s", sp, sp), L("nothing.", sp, sp), L("bitcoin", btc, sp), L("eat", btc, sp), L("everything.", btc, sp), L("nasdaq", nq, sp), L("thousand", nq, sp)]} /> },
    // nq21 · Nasdaq TwinHist 21%
    { at: nq21, native: true, el: (t) => <NqHist t={t} b={[L("random", nq21, nq21), L("twenty-one", nq21, nq21) + 0.2]} /> },
    // gold / g341 · $341,626
    { at: gold, native: true, el: (t) => <GoldCount t={t} b={[L("gold.", gold, gold), g341 - gold, L("thousand,", g341, gold)]} /> },
    // guess / g04 / this / twice · "?" → 0.4%, checked twice
    { at: guess, native: true, el: (t) => <GoldHist t={t} b={[g04 - guess, ths - guess, L("checked", twice, guess), L("twice.", twice, guess)]} /> },
    // dates / split / up · the calendar; 79% of the profit in 2025–2026; straight up
    { at: dates, native: true, el: (t) => <GoldSplit t={t} b={[L("dates.", dates, dates), split - dates, L("profit", split, dates), L("twenty-five", split, dates), L("twenty-six,", split, dates), L("gold", up, dates), L("straight", up, dates)]} /> },
    // before · 2020–2024 alone: TwinHist 20%
    { at: before, native: true, el: (t) => <EarlyHist t={t} b={[L("random", before, before), L("twenty", before + 3, before) + 0.2]} /> },
    // mania · "edge" struck; one gold spike
    { at: mania, native: true, el: (t) => <Mania t={t} b={[L("edge.", mania, mania), L("one", mania, mania), L("gold", mania, mania)]} /> },
    // legend · Richard Dennis monogram + "?"
    { at: legend, native: true, el: (t) => <><Svg><Monogram x={760} y={430} r={150} t={t} at={L("legend", legend, legend)} ini="RD" name="Richard Dennis" /></Svg><QMark t={t} at={L("chapter", legend, legend)} x={1300} y={420} size={260} /></> },
  ];
} };
