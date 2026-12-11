import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { NearTop, Profile, Daily, NoSleep, July84, Watch, Both96, Pairs, Match, Spread, Makers, OneEmp, CopyAll } from "../figs/09";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_tony"].words;
// 09_tony — cues: r5 two who m154 b608 mk f162 day aug sleep jul m84 watch book odd p96 yes ou op ex f474 k814 cheap hund desk mm one copy.
// SFX hits: m154 cash ($15.4M lands on "million"), f162 data (fill packets stream, 1.62M lands on "million"), p96 ding (96% lands on "percent"),
// k814 cash (+$814,865 lands on "thousand"). Owner unknown ("it"); rank = "near the top" (no numeral). Ends on a small "?" (copy).
const ID = "09_tony";
export const P09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = (w: string, from: number, base = from) => wt(w, from) - base;
  const two = c("two"), m154 = c("m154"), day = c("day"), sleep = c("sleep"), jul = c("jul"), watch = c("watch"), odd = c("odd"), yes = c("yes"),
    ex = c("ex"), cheap = c("cheap"), desk = c("desk"), one = c("one"), copy = c("copy");
  return [
    // r5 · TEST 5 OF 5 (Swiss Tony lit)
    { at: 0, native: true, el: (t) => <Ladder t={t} step={5} /> },
    // two / who · rank rings, gold dot spirals to "near the top", Polymarket all-time; unknown-owner monogram "?"
    { at: two, native: true, el: (t) => <NearTop t={t} b={[L("top", two), L("polymarket", two), L("all-time", two), c("who") - two, L("behind", c("who"), two)]} /> },
    // m154 (cash) / b608 / mk / f162 (data) · profile column: $15.4M · $608M · 13,981 · 1.62M
    { at: m154, native: true, el: (t) => <Profile t={t} b={[L("twenty-six", m154), L("wallet", m154), L("fifteen", m154), L("million", m154), L("six", c("b608"), m154), L("million", c("b608"), m154),
      L("almost", c("mk"), m154), L("thousand", c("mk"), m154), L("one", c("f162"), m154), L("million", c("f162"), m154), c("f162") - m154]} /> },
    // day / aug · ≈ 6,800 fills / day, equal daily comb to Aug 26, then quiet
    { at: day, native: true, el: (t) => <Daily t={t} b={[L("thousand", day), c("aug") - day, L("august", c("aug"), day), L("twenty-sixth", c("aug"), day)]} /> },
    // sleep · 24-h ring, bot? / since Jan
    { at: sleep, native: true, el: (t) => <NoSleep t={t} b={[L("bot", sleep), L("somebody", sleep), L("slept", sleep), L("january", sleep)]} /> },
    // jul / m84 · July = the only labelled month, +$8.4M on "million"
    { at: jul, native: true, el: (t) => <July84 t={t} b={[L("world", jul), L("eight", c("m84"), jul), L("million", c("m84"), jul)]} /> },
    // watch / book · matches vs the order book
    { at: watch, native: true, el: (t) => <Watch t={t} b={[L("matches", watch), c("book") - watch, L("order", c("book"), watch)]} /> },
    // odd / p96 (ding) · "?" → 96% both sides
    { at: odd, native: true, el: (t) => <Both96 t={t} b={[L("ninety-six", odd), L("percent", c("p96"), odd), L("markets", c("p96"), odd), L("both", c("p96"), odd), L("sides", c("p96"), odd), c("p96") - odd]} /> },
    // yes / ou / op · YES/NO, OVER/UNDER all bought; no opinion
    { at: yes, native: true, el: (t) => <Pairs t={t} b={[L("no", yes), c("ou") - yes, L("under", c("ou"), yes), c("op") - yes, L("opinion", c("op"), yes), L("wins", c("op"), yes)]} /> },
    // ex / f474 / k814 (cash) · Paraguay vs France O/U 1.5 · 474 fills in 3 h · +$814,865
    { at: ex, native: true, el: (t) => <Match t={t} b={[L("paraguay", ex), L("france", ex), L("over-under", ex), c("f474") - ex, L("fills", c("f474"), ex), L("three", c("f474"), ex), L("hours", c("f474"), ex),
      c("k814") - ex, L("eight", c("k814"), ex), L("thousand", c("k814"), ex), L("one", c("k814") + 1.5, ex)]} /> },
    // cheap / hund · buy cheap, sell expensive; > 100 fills per market
    { at: cheap, native: true, el: (t) => <Spread t={t} b={[L("cheap", cheap), L("sell", cheap), L("expensive", cheap), c("hund") - cheap, L("hundred", c("hund"), cheap), L("fills", c("hund"), cheap)]} /> },
    // desk / mm · not a gambler → market makers (Jane Street, Citadel Securities — names only)
    { at: desk, native: true, el: (t) => <Makers t={t} b={[L("gambler", desk), c("mm") - desk, L("market", c("mm"), desk), L("jane", desk), L("citadel", desk)]} /> },
    // one · one employee, no lunch break
    { at: one, native: true, el: (t) => <OneEmp t={t} b={[L("employee", one), L("no", one), L("lunch", one)]} /> },
    // copy · copied all of it → "?"
    { at: copy, native: true, el: (t) => <CopyAll t={t} b={[L("copied", copy), L("all", copy)]} /> },
  ];
} };
