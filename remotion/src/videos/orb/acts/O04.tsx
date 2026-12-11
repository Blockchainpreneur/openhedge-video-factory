import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Napkin, Clock930, FirstCandle, DayTrade, DojiTree, StopEdge, TenR, CloseEOD, OnePct, Lev4, Fee, OldIdea, CrabelBook, Overnight, Conviction } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_rules"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 04_rules — cues: step open candle green red doji stop target close risk lev fee crabel why. "Before the attacks": no roadmap, opens on the napkin.
export const O04: Act = { id: "04_rules", build: (c) => {
  const toby = wt("toby", c("crabel")), first = wt("first", c("why"));
  return [
    { at: 0, native: true, el: (t) => <Napkin t={t} /> },
    { at: c("open"), native: true, el: (t) => <Clock930 t={t} /> },
    { at: c("candle"), native: true, el: (t) => <FirstCandle t={t} /> },
    { at: c("green"), native: true, el: (t) => <DayTrade t={t} s={1} /> },
    { at: c("red"), native: true, el: (t) => <DayTrade t={t} s={-1} /> },
    { at: c("doji"), native: true, el: (t) => <DojiTree t={t} /> },
    { at: c("stop"), native: true, el: (t) => <StopEdge t={t} b={[wt("or", c("stop")) - c("stop")]} /> },
    { at: c("target"), native: true, el: (t) => <TenR t={t} /> },
    { at: c("close"), native: true, el: (t) => <CloseEOD t={t} /> },
    { at: c("risk"), native: true, el: (t) => <OnePct t={t} /> },
    { at: c("lev"), native: true, el: (t) => <Lev4 t={t} b={[wt("because", c("lev")) - c("lev")]} /> },
    { at: c("fee"), native: true, el: (t) => <Fee t={t} /> },
    { at: c("crabel"), native: true, el: (t) => <OldIdea t={t} /> },
    { at: toby, native: true, el: (t) => <CrabelBook t={t} b={[wt("book", toby) - toby, wt("nineteen", toby) - toby]} /> },
    { at: c("why"), native: true, el: (t) => <Overnight t={t} b={[wt("finally", c("why")) - c("why")]} /> },
    { at: first, native: true, el: (t) => <Conviction t={t} /> },
  ];
} };
