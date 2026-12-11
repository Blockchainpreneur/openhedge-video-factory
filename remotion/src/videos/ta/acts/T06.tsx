import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Wilder, Psar, Zero, Adx, Heikin, Stoch, Patterns9, TwoWeeks } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_wilder"].words;
// 06_wilder — Wilder's book; PSAR → a perfect zero (SFX z = ding: the reticle snaps); ADX, Heikin-Ashi, stochastic, patterns; ends on "?".
const ID = "06_wilder";
export const T06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = (w: string, from: string) => wt(w, c(from)) - c(from);
  const R = (w: string, from: string, base: string) => wt(w, c(from)) - c(base);
  const sar = c("sar"), z = c("z"), adx = c("adx"), ha = c("ha"), sto = c("sto"), pat = c("pat"), fair = c("fair");
  const z1 = wt("zero", z), z2 = wt("zero", z1 + 0.1), z3 = wt("zero", z2 + 0.1);
  const wilderB: [number, number, number, number, number] = [L("book", "wilder"), L("nineteen", "wilder"), L("rsi", "wilder"), L("parabolic", "wilder"), L("adx", "wilder")];
  const sarB: [number, number, number, number] = [L("flipping", "sar"), L("bullish", "sar"), L("hundred", "sar"), L("thirty-seven", "sar") + 0.4];
  const zB: [number, number, number, number, number, number] = [z1 - z, z2 - z, z3 - z, R("almost", "perfect", "z"), R("perfect", "perfect", "z"), R("precision", "perfect", "z")];
  const stoB: [number, number, number, number] = [L("buy", "sto"), L("hundred", "sto"), L("one", "sto") + 0.3, L("two", "sto")];
  const patB: [number, number, number, number, number, number] = [L("head", "pat"), L("cup", "pat"), L("flags", "pat"), L("triangles", "pat"), R("nine", "two", "pat"), R("two", "two", "pat")];
  const fairB: [number, number, number, number] = [L("fair", "fair"), R("holds", "weeks", "fair"), R("two", "weeks", "fair"), R("just", "weeks", "fair")];
  return [
    // wilder · book on "book", 1978 on "nineteen", children RSI / Parabolic SAR / ADX on their words
    { at: 0, native: true, el: (t) => <Wilder t={t} b={wilderB} /> },
    // sar · SAR dots flip below on "flipping", "bullish", 189,437 lands after "thirty-seven"
    { at: sar, native: true, el: (t) => <Psar t={t} b={sarB} /> },
    // z · DING: reticle snaps; "0.00%" typed on zero/zero/zero; magnifier "almost", gold circle "perfect", micrometer "precision"
    { at: z, native: true, el: (t) => <Zero t={t} b={zB} /> },
    // adx · ADX rising; −0.15% on "five"
    { at: adx, native: true, el: (t) => <Adx t={t} b={[L("trend", "adx"), L("five", "adx")]} /> },
    // ha · Heikin-Ashi turns green; > 500,000 on "million"; 0 on "zero"
    { at: ha, native: true, el: (t) => <Heikin t={t} b={[L("green", "ha"), L("million", "ha"), L("zero", "ha")]} /> },
    // sto · stochastic buy; 155,901; −0.02% on "two"
    { at: sto, native: true, el: (t) => <Stoch t={t} b={stoB} /> },
    // pat / two · 9 patterns, named ones light as spoken; 2/9 on "two"
    { at: pat, native: true, el: (t) => <Patterns9 t={t} b={patB} /> },
    // fair / weeks · golden cross in a clock ring, the 2-week slice on "two", "?" on "just"
    { at: fair, native: true, el: (t) => <TwoWeeks t={t} b={fairB} /> },
  ];
} };
