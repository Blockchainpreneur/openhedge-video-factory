import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Napkin, Clock930, FirstCandle, DayTrade, StopEdge, TenR, CloseEOD, OnePct, Lev4, OldIdea, CrabelBook, Overnight, Conviction } from "../../orb/figs/04";
import { BackToBed, FakeEdge } from "../figs/03";
import { Impossible } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_rules"].words;
const wt = (w: string, after: number) => { const x = WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)); if (!x) throw new Error(`03_rules: word ${w} after ${after} missing`); return x[0]; };
// 03_rules — cues napkin open candle green red doji stop target close risk lev crabel news conviction simple find. Ends on the "?" motif.
export const P03: Act = { id: "03_rules", build: (c) => {
  const toby = wt("toby", c("crabel"));
  return [
    { at: 0, native: true, el: (t) => <Napkin t={t} /> },
    { at: c("open"), native: true, el: (t) => <Clock930 t={t} /> },
    { at: c("candle"), native: true, el: (t) => <FirstCandle t={t} /> },
    { at: c("green"), native: true, el: (t) => <DayTrade t={t} s={1} /> },
    { at: c("red"), native: true, el: (t) => <DayTrade t={t} s={-1} /> },
    { at: c("doji"), native: true, el: (t) => <BackToBed t={t} bBed={wt("bed", c("doji")) - c("doji")} /> },
    // flips long → short on "edge" (the stop sits at the OTHER edge either way)
    { at: c("stop"), native: true, el: (t) => <StopEdge t={t} b={[wt("edge", c("stop")) - c("stop")]} /> },
    { at: c("target"), native: true, el: (t) => <TenR t={t} /> },
    { at: c("close"), native: true, el: (t) => <CloseEOD t={t} /> },
    { at: c("risk"), native: true, el: (t) => <OnePct t={t} /> },
    { at: c("lev"), native: true, el: (t) => <Lev4 t={t} b={[wt("because", c("lev")) - c("lev")]} /> },
    { at: c("crabel"), native: true, el: (t) => <OldIdea t={t} /> },
    { at: toby, native: true, el: (t) => <CrabelBook t={t} b={[wt("opening", toby) - toby, wt("nineteen", toby) - toby]} /> },
    { at: c("news"), native: true, el: (t) => <Overnight t={t} b={[wt("finally", c("news")) - c("news")]} /> },
    { at: c("conviction"), native: true, el: (t) => <Conviction t={t} /> },
    { at: c("simple"), native: true, el: (t) => <FakeEdge t={t} bOne={wt("one", c("simple")) - c("simple")} bFake={wt("fake", c("simple")) - c("simple")} /> },
    { at: c("find"), native: true, el: (t) => <Impossible t={t} coinAt={0.15} /> },
  ];
} };
