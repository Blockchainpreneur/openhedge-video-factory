import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { SmallerStops, AtrBand, NoTarget, Stop15, Stopped89, HalfIn2, ShortDay, R45, NineNo, TwoEngines, OrderCells, MinuteCells, Times27, SqrtImpact, EatBook, PaperTable, NoSlipFill, Credit } from "../../orb/figs/07";
import { TermSheet, Equity66b, Catch, YouBook, HalfCent } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_tight"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 06_tight — cues: step atr notarget cents stopped half r45 nine startup confirm m66 second catch predict order minute x27 impact you table quote credit give tiny half2
export const P06: Act = { id: "06_tight", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const five = wt("five", c("atr")), fortyFive = wt("forty-five", c("r45")), congr = wt("congratulations", c("you")), g = c("give");
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={3} /> },
    { at: c("atr"), native: true, el: (t) => <SmallerStops t={t} b={[R("shrink", "atr")]} /> },
    { at: five, native: true, el: (t) => <AtrBand t={t} b={[0.2, wt("average", five) - five, wt("range", five) - five]} /> },
    { at: c("notarget"), native: true, el: (t) => <NoTarget t={t} b={[R("hold", "notarget")]} /> },
    { at: c("cents"), native: true, el: (t) => <Stop15 t={t} b={[R("tqqq", "cents"), R("fifteen", "cents")]} /> },
    { at: c("stopped"), native: true, el: (t) => <Stopped89 t={t} b={[R("eighty-nine", "stopped")]} /> },
    { at: c("half"), native: true, el: (t) => <HalfIn2 t={t} b={[R("two", "half")]} /> },
    { at: c("r45"), native: true, el: (t) => <ShortDay t={t} b={[R("october", "r45"), R("one", "r45")]} /> },
    { at: fortyFive, native: true, el: (t) => <R45 t={t} b={[0.3]} /> },
    { at: c("nine"), native: true, el: (t) => <NineNo t={t} b={[0.1, R("one", "nine")]} /> },
    { at: c("startup"), native: true, el: (t) => <TermSheet t={t} b={[R("better", "startup")]} /> },
    { at: c("confirm"), native: true, el: (t) => <Equity66b t={t} b={[wt("becomes", c("m66")) - c("confirm"), wt("eighty-eight", c("m66")) - c("confirm")]} /> },
    { at: c("second"), native: true, el: (t) => <TwoEngines t={t} b={[R("lands", "second"), R("same", "second"), R("dollar", "second")]} /> },
    { at: c("catch"), native: true, el: (t) => <Catch t={t} b={[c("predict") - c("catch"), wt("guess", c("predict")) - c("catch")]} /> },
    { at: c("order"), native: true, el: (t) => <OrderCells t={t} b={[R("three", "order"), R("shares", "order")]} /> },
    { at: c("minute"), native: true, el: (t) => <MinuteCells t={t} b={[R("nasdaq", "minute"), R("twelve", "minute")]} /> },
    { at: c("x27"), native: true, el: (t) => <Times27 t={t} b={[R("two", "x27")]} /> },
    { at: c("impact"), native: true, el: (t) => <SqrtImpact t={t} b={[R("square", "impact"), R("size", "impact")]} /> },
    { at: c("you"), native: true, el: (t) => <EatBook t={t} b={[wt("you", c("you") + 1.0) - c("you")]} /> },
    { at: congr, native: true, el: (t) => <YouBook t={t} b={[wt("liquidity", congr) - congr]} /> },
    { at: c("table"), native: true, el: (t) => <PaperTable t={t} b={[R("table", "table")]} /> },
    { at: c("quote"), native: true, el: (t) => <NoSlipFill t={t} b={[R("no", "quote"), R("fills", "quote")]} /> },
    { at: c("credit"), native: true, el: (t) => <Credit t={t} b={[99]} /> },
    { at: g, native: true, el: (t) => <HalfCent t={t} b={[c("tiny") - g, c("half2") - g]} /> },
  ];
} };
