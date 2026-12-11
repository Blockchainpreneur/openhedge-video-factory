import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark } from "../story";
import { TwoClocks, Micro3, Corridor, Starts, CoinFlip, HourCandles } from "../figs/09";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_prop"].words;
// 09_prop — cues: top ny late moved micro target trail every pass fail coin pay hour weird. SFX: coin (coin flip ON the cue).
// Topstep = a white name pill only (no logo, no endorsement).
const ID = "09_prop";
export const B09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const ny = c("ny"), late = c("late"), moved = c("moved"), micro = c("micro"), target = c("target"), trail = c("trail"), every = c("every");
  const pass = c("pass"), fail = c("fail"), coin = c("coin"), pay = c("pay"), hour = c("hour"), weird = c("weird");
  const L = (w: string, after: number, base: number) => wt(w, after) - base;
  return [
    // top / ny / late / moved · Chicago 3:10 pm = New York 4:10 pm; his 4:30 is +20 min late; moved to 4:10
    { at: 0, native: true, el: (t) => <TwoClocks t={t} b={[L("three", 0, 0), L("chicago", 0, 0), L("four", ny, 0), L("thirty", late, 0), L("twenty", late, 0), L("late.", late, 0), L("moved", moved, 0), L("four", moved, 0)]} /> },
    // micro · 1 micro each: S&P 500, Nasdaq, gold → $50,000 challenge
    { at: micro, native: true, el: (t) => <Micro3 t={t} b={[L("one", micro, micro), L("s", micro, micro), L("nasdaq", micro, micro), L("gold", micro, micro), L("fifty-thousand", micro, micro), L("challenge.", micro, micro)]} /> },
    // target / trail · +$3,000 target, −$2,000 trailing drawdown chasing the path
    { at: target, native: true, el: (t) => <Corridor t={t} b={[L("three-thousand", target, target), L("target.", target, target), L("two-thousand", trail, target), L("trailing", trail, target)]} /> },
    // every / pass / fail · every trading day since 2020 → 40% pass / 59% fail
    { at: every, native: true, el: (t) => <Starts t={t} b={[L("every", every, every), L("twenty", every, every), pass - every, L("forty", pass, every), fail - every, L("fifty-nine", fail, every)]} /> },
    // coin / pay · worse than a coin flip; you pay for every flip
    { at: coin, native: true, el: (t) => <CoinFlip t={t} b={[0.3, L("pay", pay, coin), L("every", pay, coin)]} /> },
    // hour / weird · one-hour candles → "?"
    { at: hour, native: true, el: (t) => <><HourCandles t={t} b={[L("one-hour", hour, hour), L("candles.", hour, hour)]} /><QMark t={t} at={weird - hour} x={1560} y={260} size={200} /></> },
  ];
} };
