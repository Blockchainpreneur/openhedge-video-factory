import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { GreedyBars, Universe, Venn, Rotation, FundingRing, FeeChurn, HedgeGap, Waterfall, Year2025, TailFan, YieldHyper, Lifespan, Loan, CreditFunnel, Vanish, RuleOne, DangerDial } from "../figs/10";

const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["10_greedy"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];

// 10_greedy — cues: greedy logic why all count dead both top collect fees hedges four net y25 reason who loan credit rate until rule yield price risk
export const C10: Act = { id: "10_greedy", build: (c) => {
  const o = (from: number, ...ws: [string, number][]) => ws.map(([w, a]) => wt(w, a) - from);
  const whose = wt("whose", c("credit"));
  return [
    { at: 0, native: true, el: (t) => <GreedyBars t={t} b={o(0, ["bitcoin", c("logic")], ["fifty", c("why")], ["hundred", c("why")])} /> },
    { at: c("all"), native: true, el: (t) => <Universe t={t} b={o(c("all"), ["binance", c("all")], ["nine", c("count")], ["dead", c("dead")])} /> },
    { at: c("both"), native: true, el: (t) => <Venn t={t} b={o(c("both"), ["real", c("both")], ["perpetual", c("both")])} /> },
    { at: c("top"), native: true, el: (t) => <Rotation t={t} b={o(c("top"), ["ten", c("top")])} /> },
    { at: c("collect"), native: true, el: (t) => <FundingRing t={t} b={o(c("collect"), ["twenty-three", c("collect")])} /> },
    { at: c("fees"), native: true, el: (t) => <FeeChurn t={t} b={o(c("fees"), ["switching", c("fees")])} /> },
    { at: c("hedges"), native: true, el: (t) => <HedgeGap t={t} b={o(c("hedges"), ["hold", c("hedges")], ["four", c("four")])} /> },
    { at: c("net"), native: true, el: (t) => <Waterfall t={t} b={o(c("net"), ["minus", c("net")])} /> },
    { at: c("y25"), native: true, el: (t) => <Year2025 t={t} b={o(c("y25"), ["twenty", c("y25")], ["forty-eight", c("y25")])} /> },
    { at: c("reason"), native: true, el: (t) => <TailFan t={t} b={o(c("reason"), ["extreme", c("reason")])} /> },
    { at: c("who"), native: true, el: (t) => <YieldHyper t={t} b={o(c("who"), ["collecting", c("who")])} /> },
    { at: c("loan"), native: true, el: (t) => <Lifespan t={t} b={o(c("loan"), ["hundred", c("loan")], ["launched", c("loan")], ["tuesday", c("loan")])} /> },
    { at: c("credit"), native: true, el: (t) => <Loan t={t} b={o(c("credit"), ["hundred", c("credit")], ["interest", c("credit")], ["borrower", c("credit")])} /> },
    { at: whose, native: true, el: (t) => <CreditFunnel t={t} b={o(whose, ["history", whose], ["tuesday", whose])} /> },
    { at: c("rate"), native: true, el: (t) => <Vanish t={t} b={o(c("rate"), ["spectacular", c("rate")], ["until", c("until")], ["vanishes", c("until")])} /> },
    { at: c("rule"), native: true, el: (t) => <RuleOne t={t} b={o(c("rule"), ["yield", c("yield")], ["high", c("yield")], ["gift", c("yield")])} /> },
    { at: c("price"), native: true, el: (t) => <DangerDial t={t} b={o(c("price"), ["someone", c("risk")], ["dangerous", c("risk")])} /> },
  ];
} };
