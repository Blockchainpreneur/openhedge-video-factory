import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Unseen, ExchangePays, FTXStop, HedgeFall, Zeros, Converge, SmallSteps, NobelPair, LTCMLoss, FedRescue, Steamroller, NegSkew, Elevator, Balance, Chain, TaxSlice, TaxGrid } from "../figs/11";

const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["11_risk"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];

// 11_risk — cues: nobt assume ftx hedged both ltcm nineteen nobel lost fed steam nickels fx stairs elevator real lend trust tax every count explain
export const C11: Act = { id: "11_risk", build: (c) => {
  const o = (from: number, ...ws: [string, number][]) => ws.map(([w, a]) => wt(w, a) - from);
  const coll = wt("collected", c("nineteen"));
  return [
    { at: 0, native: true, el: (t) => <Unseen t={t} b={o(0, ["backtest", 0], ["show", 0])} /> },
    { at: c("assume"), native: true, el: (t) => <ExchangePays t={t} b={o(c("assume"), ["exchange", c("assume")], ["pays", c("assume")])} /> },
    { at: c("ftx"), native: true, el: (t) => <FTXStop t={t} b={o(c("ftx"), ["ftx", c("ftx")], ["stopped", c("ftx")])} /> },
    { at: c("hedged"), native: true, el: (t) => <HedgeFall t={t} b={o(c("hedged"), ["perfectly", c("hedged")], ["lost", c("both")])} /> },
    { at: c("ltcm"), native: true, el: (t) => <Zeros t={t} b={o(c("ltcm"), ["more", c("ltcm")], ["zeros", c("ltcm")])} /> },
    { at: c("nineteen"), native: true, el: (t) => <Converge t={t} b={o(c("nineteen"), ["long-term", c("nineteen")])} /> },
    { at: coll, native: true, el: (t) => <SmallSteps t={t} b={o(coll, ["small", coll], ["steady", coll])} /> },
    { at: c("nobel"), native: true, el: (t) => <NobelPair t={t} b={o(c("nobel"), ["myron", c("nobel")], ["robert", c("nobel")], ["nobel", c("nobel")], ["before", c("nobel")])} /> },
    { at: c("lost"), native: true, el: (t) => <LTCMLoss t={t} b={o(c("lost"), ["four", c("lost")], ["months", c("lost")])} /> },
    { at: c("fed"), native: true, el: (t) => <FedRescue t={t} b={o(c("fed"), ["fed", c("fed")], ["rescue", c("fed")], ["fourteen", c("fed")])} /> },
    { at: c("steam"), native: true, el: (t) => <Steamroller t={t} b={o(c("steam"), ["nickels", c("nickels")], ["steamroller", c("nickels")])} /> },
    { at: c("fx"), native: true, el: (t) => <NegSkew t={t} b={o(c("fx"), ["crash", c("fx")], ["currency", c("fx")])} /> },
    { at: c("stairs"), native: true, el: (t) => <Elevator t={t} b={o(c("stairs"), ["up", c("stairs") + 1], ["down", c("stairs")], ["elevator", c("stairs")])} /> },
    { at: c("real"), native: true, el: (t) => <Balance t={t} b={o(c("real"), ["reason", c("real")], ["pays", c("real")])} /> },
    { at: c("lend"), native: true, el: (t) => <Chain t={t} b={o(c("lend"), ["gamblers", c("lend")], ["exchange", c("trust")], ["money", c("trust")])} /> },
    { at: c("tax"), native: true, el: (t) => <TaxSlice t={t} b={o(c("tax"), ["numbers", c("tax")])} /> },
    { at: c("every"), native: true, el: (t) => <TaxGrid t={t} p0={0} p1={0.82} dur={c("count") - c("every")} snack={wt("share", c("every")) - c("every")} /> },
    { at: c("count"), native: true, el: (t) => <TaxGrid t={t} p0={0.82} p1={1} dur={wt("seven", c("count")) - c("count")} big snack={-1} /> },
  ];
} };
