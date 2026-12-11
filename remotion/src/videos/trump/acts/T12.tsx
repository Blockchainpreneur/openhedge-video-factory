// 12_finale — the answer (dur 58.5 s). SFX hits: answer big_reveal + ding ("?" → "!" at +0.08, mint pulse), kw pill_up ("Tariffs" chip pops at the cue),
// calm impact_metal (Treasuries + yen rows flatline, meter slams to 1.00×), head pill_down ("trading the headline" drops in), taco pill_up ("buy the scare" rises),
// call whoosh_reverse (rewind ring + the 9:37 am card slides back), ninety impact_heavy (1:18 pm card slams), stamp riser end + seal_press (seal ring slams; spec starts at `rule`),
// p1–p3 blip_confirm (checks + rings), p4 click (plug promise rings).
// Numbers (SRC only): 1.01× / 0.99×; 0.8 / 5.6 / 7.1 / 2.6 % + 7–9×; heat intensities + 1.26 / 1.21 / 1.17 / 1.18 / 1.00; −$571,030, 7,926 trades; +1.14% / +0.45%, 5 days, 48 events;
// 35 / 18 / 23 / 13 %; Apr 9, 2025 · 9:37 am / 1:18 pm, 3 h 41 min, 90 days.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Answer12, Typical12, Words12, Markets12, Head12, Taco12, Callback12, Stamp12, Scroll12, Prom12 } from "../figs/12";
const ID = "12_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (s0: number, xs: number[]) => xs.map((x) => x - s0);
  const W = (w: string, from: string) => wt(w, c(from));
  const bA = [wt("numbers", 0), wt("not", 0), wt("noise", 0)];
  const bT = rel(c("typ"), [W("typical", "typ"), W("post", "typ"), W("moves", "typ"), W("exactly", "typ"), W("silence", "typ")]);
  const bW = rel(c("kw"), [W("china", "kw"), W("fed", "kw"), W("yes", "kw"), W("extreme", "kw"), W("seven", "kw"), W("nine", "kw"), W("often", "kw")]);
  const bM = rel(c("mk"), [W("gold", "mk"), W("euro", "mk"), W("oil", "mk"), W("react", "mk"), c("calm"), W("yen", "calm"), W("dont", "calm"), W("care", "calm")]);
  const bH = rel(c("head"), [W("headline", "head"), W("minus", "head"), W("half", "head"), W("million", "head"), W("dollars", "head")]);
  const bTa = rel(c("taco"), [W("scare", "taco"), W("holding", "taco"), W("five", "taco"), W("small", "taco"), W("real", "taco"), W("forty-eight", "taco"), W("events", "taco"), c("fading"), W("fading", "fading")]);
  const bC = rel(c("call"), [W("april", "call"), W("ninth", "call"), c("buy"), W("great", "buy"), W("buy", "buy"), c("money"), W("word", "money"), W("buy", "money"), c("ninety"), W("number", "ninety"), W("ninety", "ninety"), W("days", "ninety")]);
  const bS = rel(c("rule"), [c("stamp"), W("read", "stamp"), W("already", "stamp"), W("priced", "stamp")]);
  const bSc = rel(c("scroll"), [W("market", "scroll"), W("learning", "scroll"), W("scroll", "scroll"), W("past", "scroll"), W("im", "scroll"), W("working", "scroll")]);
  const bP = rel(c("prom"), [c("p1"), c("p2"), c("p3"), c("p4"), W("tariff", "p1"), W("bonds", "p2"), W("fast", "p3"), c("next")]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Answer12 t={t} b={bA} /> },
    { at: c("typ"), native: true, el: (t) => <Typical12 t={t} b={bT} /> },
    { at: c("kw"), native: true, el: (t) => <Words12 t={t} b={bW} /> },
    { at: c("mk"), native: true, el: (t) => <Markets12 t={t} b={bM} /> },
    { at: c("head"), native: true, el: (t) => <Head12 t={t} b={bH} /> },
    { at: c("taco"), native: true, el: (t) => <Taco12 t={t} b={bTa} /> },
    { at: c("call"), native: true, el: (t) => <Callback12 t={t} b={bC} /> },
    { at: c("rule"), native: true, el: (t) => <Stamp12 t={t} b={bS} /> },
    { at: c("scroll"), native: true, el: (t) => <Scroll12 t={t} b={bSc} /> },
    { at: c("prom"), native: true, el: (t) => <Prom12 t={t} b={bP} /> },
  ]);
} };
