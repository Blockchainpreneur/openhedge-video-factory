import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { SmallerStops, AtrBand, NoTarget, Stop15, Stopped89, HalfIn2, Payoff, ShortDay, R45, NineNo, PowerLaw, ZeroDial, Equity66, TwoEngines, Ceiling, OrderCells, MinuteCells, Times27, SqrtImpact, EatBook, PaperTable, NoSlipFill, Credit } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_tight"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 07_tight — cues: step atr best notarget cents stopped half runs r45 rejected startup confirm m66 second impossible order minute x27 impact move table quote credit
export const O07: Act = { id: "07_tight", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const fortyFive = wt("forty-five", c("r45"));
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={3} /> },
    { at: c("atr"), native: true, el: (t) => <SmallerStops t={t} b={[R("smaller", "atr")]} /> },
    { at: c("best"), native: true, el: (t) => <AtrBand t={t} b={[R("fourteen", "best"), R("average", "best"), R("range", "best")]} /> },
    { at: c("notarget"), native: true, el: (t) => <NoTarget t={t} b={[R("hold", "notarget")]} /> },
    { at: c("cents"), native: true, el: (t) => <Stop15 t={t} b={[R("tqqq", "cents"), R("fifteen", "cents")]} /> },
    { at: c("stopped"), native: true, el: (t) => <Stopped89 t={t} b={[R("eighty-nine", "stopped")]} /> },
    { at: c("half"), native: true, el: (t) => <HalfIn2 t={t} b={[R("two", "half")]} /> },
    { at: c("runs"), native: true, el: (t) => <Payoff t={t} b={[wt("runs", wt("it", c("runs") + 0.9)) - c("runs")]} /> },
    { at: c("r45"), native: true, el: (t) => <ShortDay t={t} b={[R("october", "r45"), R("one", "r45")]} /> },
    { at: fortyFive, native: true, el: (t) => <R45 t={t} b={[0.3]} /> },
    { at: c("rejected"), native: true, el: (t) => <NineNo t={t} b={[R("nine", "rejected"), R("one", "rejected")]} /> },
    { at: c("startup"), native: true, el: (t) => <PowerLaw t={t} b={[R("trading", "startup"), R("startup", "startup")]} /> },
    { at: c("confirm"), native: true, el: (t) => <ZeroDial t={t} b={[R("reproduces", "confirm")]} /> },
    { at: c("m66"), native: true, el: (t) => <Equity66 t={t} b={[R("becomes", "m66"), R("eighty-eight", "m66")]} /> },
    { at: c("second"), native: true, el: (t) => <TwoEngines t={t} b={[R("lands", "second"), R("same", "second"), R("dollar", "second")]} /> },
    { at: c("impossible"), native: true, el: (t) => <Ceiling t={t} b={[R("never", "impossible")]} /> },
    { at: c("order"), native: true, el: (t) => <OrderCells t={t} b={[R("three", "order"), R("shares", "order")]} /> },
    { at: c("minute"), native: true, el: (t) => <MinuteCells t={t} b={[R("nasdaq", "minute"), R("twelve", "minute")]} /> },
    { at: c("x27"), native: true, el: (t) => <Times27 t={t} b={[R("two", "x27")]} /> },
    { at: c("impact"), native: true, el: (t) => <SqrtImpact t={t} b={[R("square", "impact"), R("size", "impact")]} /> },
    { at: c("move"), native: true, el: (t) => <EatBook t={t} b={[wt("you", wt("price", c("move")) + 0.1) - c("move")]} /> },
    { at: c("table"), native: true, el: (t) => <PaperTable t={t} b={[R("table", "table")]} /> },
    { at: c("quote"), native: true, el: (t) => <NoSlipFill t={t} b={[R("no", "quote"), R("fills", "quote")]} /> },
    { at: c("credit"), native: true, el: (t) => <Credit t={t} b={[R("plenty", "credit")]} /> },
  ];
} };
