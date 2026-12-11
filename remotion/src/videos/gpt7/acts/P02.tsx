import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark, Roadmap5 } from "../story";
import { TICKS, wordOf } from "../data";
import { Chord, Roulette, Lattice, AttnMatrix, Quantizer } from "../../gpt2/hooks";
import { ChartSeq } from "../../gpt2/figs/V6_A02";
import { MovesToWords, Rose, PairClouds, YieldCurve, YearSpiral, MinuteWord, TickLattice, FatTails, PolarDay, Raster, BookYears } from "../../gpt2/figs/A02";
import { LogoAt } from "../../gpt2/media";
import { VCSheet, LinkedIn15, RoadHit } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_language"].words;
const hp = { ticks: TICKS, wordOf };
// 02_language — cues: chat next chart minute teach write vc noprod built ten idx cmdty fx bonds candles word ticks vocab range sentence total book human linkedin road r1..r5 bet
export const P02: Act = { id: "02_language", build: (c) => {
  const wt = mkWt(WORDS, "02_language");
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const nextW = wt("next", c("next")), nasdaq = wt("nasdaq", c("idx")), sp = wt("s", nasdaq + 0.3), dow = wt("dow", c("idx")), russ = wt("russell", c("idx"));
  const tenY = wt("ten-year", c("bonds")), thirty = wt("thirty-year", c("bonds")), treas = wt("treasury", c("bonds"));
  const sixW = wt("twenty-six", c("candles")), candleW = wt("word", c("word")), ninety = wt("ninety", c("sentence"));
  const roadB = ["r1", "r2", "r3", "r4", "r5"].map((s) => c(s) - c("road"));
  return [
    // ChatGPT: one job (chord: the next slot weighs every earlier word) + openai on "ChatGPT"
    { at: 0, el: (t) => <><Chord t={t} {...hp} /><LogoAt slug="openai" t={t} at={wt("chatgpt", 0)} x={1000} y={450} h={44} /></> },
    { at: c("next"), el: (t) => <Roulette t={t} beats={[nextW - c("next") - 0.3]} {...hp} /> },
    { at: c("chart"), native: true, el: (t) => <ChartSeq t={t} b={1.4} /> },
    { at: c("minute"), dy: 16, el: (t) => <Quantizer t={t * 1.2} {...hp} /> },
    { at: c("teach"), dx: 20, el: (t) => <AttnMatrix t={t * 1.1} {...hp} /> },
    { at: c("write"), el: (t) => <Lattice t={t * 1.6} beats={[1.0, 2.6]} {...hp} /> },
    // the VC joke: $20,000,000 stamps on "twenty", empty "product" box on "no"
    { at: c("vc"), native: true, el: (t) => <VCSheet t={t} bMoney={R("twenty", "vc")} bNo={R("no", "noprod", "vc")} /> },
    // the language
    { at: c("built"), native: true, el: (t) => <MovesToWords t={t * 1.2} b={[0.1, 0.55, 1.0]} /> },
    { at: c("ten"), native: true, el: (t) => <><Rose t={t} on={[nasdaq, sp, dow, russ].map((x) => x - c("ten"))} /><LogoAt slug="nasdaq" t={t} at={nasdaq - c("ten")} x={1450} y={790} h={46} /></> },
    { at: c("cmdty"), native: true, el: (t) => <PairClouds t={t} b={c("fx") - c("cmdty") + 0.2} /> },
    { at: c("bonds"), native: true, el: (t) => <><YieldCurve t={t} b={[tenY - c("bonds"), thirty - c("bonds")]} /><LogoAt slug="us-treasury" t={t} at={treas - c("bonds")} x={1620} y={180} h={60} /></> },
    { at: c("candles"), native: true, el: (t) => <YearSpiral t={t} b={[sixW - c("candles") - 0.2, 1.0]} /> },
    { at: c("word"), native: true, el: (t) => <MinuteWord t={t} b={[candleW - c("word"), c("ticks") - c("word") - 0.1]} /> },
    { at: wt("the", c("ticks") + 1.5), native: true, el: (t) => <TickLattice t={t} /> },
    { at: c("vocab"), native: true, el: (t) => <FatTails t={t} b={c("range") - c("vocab") + 0.9} /> },
    // 390 lands just before "ninety", holds > 1.3 s
    { at: c("sentence"), native: true, el: (t) => <PolarDay t={t} b={ninety - c("sentence") - 0.35} /> },
    // 6,432,660 lands ≈ 1.4 s after the cue (before "million"), holds > 1 s
    { at: c("total"), native: true, el: (t) => <Raster t={t * 2.2} /> },
    // book → ≈ 7 years (grid speeded so "≈ 7 years" is up by "seven")
    { at: c("book"), native: true, el: (t) => <BookYears t={t * 1.3} b={(c("human") - c("book")) * 1.3} /> },
    { at: c("linkedin"), native: true, el: (t) => <LinkedIn15 t={t} bFif={R("fifteen", "linkedin")} bStamp={R("years", "linkedin")} /> },
    // road: HIT + the 5 questions appear on r1..r5; "5" lands on "five"
    { at: c("road"), native: true, el: (t) => <><Roadmap5 t={t} step={1} beats={roadB} /><RoadHit t={t} bFive={R("five", "road")} bOut={roadB[0] - 0.2} /></> },
    // bet: the "?" over Q1
    { at: c("bet"), native: true, el: (t) => <><Roadmap5 t={t + 3} step={1} /><QMark t={t} at={R("dying", "bet") - 0.6} x={300} y={250} size={200} /></> },
  ];
} };
