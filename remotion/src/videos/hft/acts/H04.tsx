import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { Delay04, Decay04, Gone04, MM04, Names04, Me04 } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_decay"].words;
// 04_decay — Test 2: how long does the edge live? (dur 46.5 s). SFX: half (crash), blink (whoosh).
const ID = "04_decay";
export const H04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const D = "delay";
  const dl = { added: R("added", D), delay: R("delay", D), jump: R("jump", D), binance: R("binance", D), order: R("order", D), okx: R("okx", D) }; // .15 .52 1.42 1.87 2.84 3.59
  const K = "d5";
  const fourW = wt("four", c("blink"));
  const dc = { five: R("five", K), profit: R("profit", K), two: R("two", K), to: R("to", K, "d5b"), nine: R("nine", K, "d5b"), ten: R("ten", K, "d10"), five2: R("five", K, "d10"),
    fifty: R("fifty", K, "d50"), three: R("three", K, "d50"), there: R("there", K, "flat"), few: R("few", K, "flat"), tenths: R("tenths", K, "flat"),
    half: c("half") - c(K), halfW: R("half", K, "half"), gone: R("gone", K, "half"), fiveMs: R("five", K, "half"),
    blink: c("blink") - c(K), blinkW: R("blink", K, "blink"), hundred: R("hundred", K, "blink"), four: wt("hundred", fourW) - c(K) };
  const G = "gone";
  const gn = { blink: R("blink", G), trade: R("trade", G), opened: R("opened", G), closed: R("closed", G), counted: R("counted", G, "bonus"), bonus: R("bonus", G, "bonus") }; // .62 1.37 2.04 2.97 3.39 5.07
  const mm = { world: R("world", "firms"), elec: R("electronic", "firms"), makers: R("makers", "firms") }; // .79 1.20 2.43
  const nm: [number, number, number] = [R("jane", "names"), R("optiver", "names"), R("xtx", "names")]; // .63 1.42 2.39
  const me = { real: R("real", "me"), simple: R("simple", "me"), fast: R("fast", "me", "fast") }; // .38 1.58 2.44
  return [
    // r · Ladder, test 2 lit
    { at: 0, native: true, el: (t) => <Ladder t={t} step={2} /> },
    // delay · StepPair draws on "added"; coral delay bar grows from the jump on "delay" (eats the window); GOLD pulse on "jump"/"Binance"; my order rides the bar, hits OKX on "OKX"
    { at: c(D), native: true, el: (t) => <Delay04 t={t} b={dl} /> },
    // d5 … blink · DecayCurve: 2.06 on "two", 0.92 on "nine", 0.59 on "five", 0.30 on "three", 0.31/0.22 on "few tenths"; CRASH on half (shake + coral lost area), "−55% in 5 ms" on "half";
    //             WHOOSH on blink: eye lens slides in, blinks on "blink"; 100–400 ms band from "hundred" to "four hundred"
    { at: c(K), native: true, el: (t) => <Decay04 t={t} b={dc} /> },
    // gone/bonus · one blink: lens closes; open on "opened", close on "closed", GOLD bonus ring fills on "bonus"
    { at: c(G), native: true, el: (t) => <Gone04 t={t} b={gn} /> },
    // firms · order-book ladder refreshing; "market makers" on "makers"
    { at: c("firms"), native: true, el: (t) => <MM04 t={t} b={mm} /> },
    // names · Jane Street / Optiver / XTX Markets logos on each name
    { at: c("names"), native: true, el: (t) => <Names04 t={t} b={nm} /> },
    // me/fast · empty ms dial, "?" on "real"; hand spins on "fast"
    { at: c("me"), native: true, el: (t) => <Me04 t={t} b={me} /> },
  ];
} };
