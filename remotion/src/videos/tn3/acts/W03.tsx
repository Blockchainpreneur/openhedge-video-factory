// 03_problems (36.1 s) — Block 1 of 4: the limits of manual trading. Chip, the edge, too much information, emotions, inconsistency,
// "same logic thousands of times", memory → "where does it keep it?". Each event keyed to a spoken word.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Sketch } from "../kit";
import { ordered } from "../../bots/figs/10";
import { Block03, Edge03, Flood03, Emotions03, Week03, Repeat03, Memory03 } from "../figs/03";

const ID = "03_problems";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const at = (w: string, base: number, after?: number) => wt(w, after ?? base) - base;
  const M = wt("manual", 0), Bb = c("b"), Cc = c("c"), D = c("d"), Gg = c("g"), H = c("h");
  const edge = { trading: at("trading", M), why: at("why", M), traders: at("traders", M), lose: at("lose", M), edge: at("edge", M) };
  const flood = { one: at("one", Bb), info: at("information", Bb), dozens: at("dozens", Bb), indicators: at("indicators", Bb), several: at("several", Bb), timeframes: at("timeframes", Bb), news: at("news", Bb) };
  const emo = { two: at("two", Cc), emotions: at("emotions", Cc), fear: at("fear", Cc), greed: at("greed", Cc), fomo: at("fomo", Cc), revenge: at("revenge", Cc) };
  const week = { three: at("three", D), incons: at("inconsistency", D), mon: at("monday", D), follow: at("follow", D), tue: at("tuesday", D), negotiate: at("negotiate", D),
    wed: at("wednesday", D), close: at("close", D), early: at("early", D) };
  const rep = { claim: at("claim", Gg), bot: at("bot", Gg), repeats: at("repeats", Gg), same: at("same", Gg), thousands: at("thousands", Gg), comma: at("comma", Gg) };
  const mem = { repeating: at("repeating", H), memory: at("memory", H), where: at("where", H), keep: at("keep", H) };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Block03 t={t} /> },
    { at: M, native: true, el: (t) => <Edge03 t={t} b={edge} /> },
    { at: Bb, native: true, el: (t) => <><Flood03 t={t} b={flood} /><Sketch /></> },
    { at: Cc, native: true, el: (t) => <Emotions03 t={t} b={emo} /> },
    { at: D, native: true, el: (t) => <><Week03 t={t} b={week} /><Sketch /></> },
    { at: Gg, native: true, el: (t) => <Repeat03 t={t} b={rep} /> },
    { at: H, native: true, el: (t) => <Memory03 t={t} b={mem} /> },
  ]);
} };
