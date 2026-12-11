import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { TierC, Smooth, Ring60, TwoRings, GoldenX, Count12511, Famous, Turtle, Breakout, HalfChart } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_ctier"].words;
// 05_ctier — C tier: moving averages, the golden cross, the turtles' breakout. Ends on "?" (next).
const ID = "05_ctier";
export const T05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = (w: string, from: string) => wt(w, c(from)) - c(from);
  const R = (w: string, from: string, base: string) => wt(w, c(from)) - c(base);
  const ma = c("ma"), x60 = c("x60"), s53 = c("s53"), gc = c("gc"), n12 = c("n12"), fame = c("fame"), turtle = c("turtle"), t20 = c("t20"), next = c("next");
  const x60B: [number, number, number, number, number] = [L("crossovers", "x60") + 0.35, L("simple", "x60"), L("exponential", "x60"), L("five-day", "x60"), L("two-hundred-day", "x60")];
  const s53B: [number, number, number, number, number] = [L("fifty-three", "s53"), R("exponential", "e43", "s53"), R("forty-three", "e43", "s53"), R("fancier", "fancy", "s53"), R("worse", "fancy", "s53")];
  const gcB: [number, number, number, number, number] = [L("golden", "gc"), L("fifty-day", "gc"), L("crossing", "gc"), L("above", "gc"), L("two-hundred-day", "gc")];
  const n12B: [number, number, number, number] = [L("twelve", "n12"), L("eleven", "n12") + 0.35, c("res") - n12, R("six", "res", "n12")];
  const tuB: [number, number, number] = [L("turtle", "turtle"), L("breakout", "turtle"), L("eighty-three", "turtle")];
  const t20B: [number, number, number, number, number, number, number] = [L("high", "t20"), L("hundred", "t20"), L("forty-one", "t20") + 0.35, c("t10") - t20, R("one", "t10", "t20"), R("fifty-two-week", "w52", "t20"), R("seven", "w52", "t20")];
  return [
    // ct · TierStack step 2 (C lit); the C row fills with dots on "everything"
    { at: 0, native: true, el: (t) => <TierC t={t} b={[L("everything", "most")+ c("most")]} /> },
    // ma · price + moving average drawn on "averages"
    { at: ma, native: true, el: (t) => <Smooth t={t} b={[L("averages", "ma")]} /> },
    // x60 · 60 crossovers ring (lands on "crossovers"), simple / exponential, 5-day → 200-day arc
    { at: x60, native: true, el: (t) => <Ring60 t={t} b={x60B} /> },
    // s53 / e43 / fancy · 53% vs 43% rings; ornaments on "fancier"; ">" + coral on "worse"
    { at: s53, native: true, el: (t) => <TwoRings t={t} b={s53B} /> },
    // gc · golden cross (pill on "golden", mint flash on "crossing")
    { at: gc, native: true, el: (t) => <GoldenX t={t} b={gcB} /> },
    // n12 / res · 12,511 (lands after "eleven", holds), then −0.06% on "six"
    { at: n12, native: true, el: (t) => <Count12511 t={t} b={n12B} /> },
    // fame · famous ≠ strategy
    { at: fame, native: true, el: (t) => <Famous t={t} b={[L("not", "fame"), L("strategy", "fame")]} /> },
    // turtle · Richard Dennis, turtle traders, breakout, 1983
    { at: turtle, native: true, el: (t) => <Turtle t={t} b={tuB} /> },
    // t20 / t10 / w52 · 20-day high → 186,841 → −0.10%; 52-week high → −0.17%
    { at: t20, native: true, el: (t) => <Breakout t={t} b={t20B} /> },
    // next · the man who invented half your chart "?"
    { at: next, native: true, el: (t) => <HalfChart t={t} b={[L("man", "next"), L("half", "next")]} /> },
  ];
} };
