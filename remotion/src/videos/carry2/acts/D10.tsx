import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { mkWt } from "../figs/08";
import { Divide, YieldOrbits, Perps901, Spot469, AreaFunnel, FundingIntegral, Braid, HedgeLeak, NetBars, Cusp, Strike, LastTuesday, LoanArea, OneWeek, Vanish, PriceTag } from "../figs/10";
const wt = mkWt((CUES as unknown as Record<string, { words: [number, string][] }>)["10_twin"].words);
// 10_twin — cues: meet one why c901 c469 c10 g1 g2 g3 net extreme collector tuesday vanish price
export const D10: Act = { id: "10_twin", build: (c) => {
  const isT = wt("is", c("tuesday") + 2); const whose = wt("whose", c("tuesday"));
  const rel = (at: number, ...ws: number[]) => ws.map((w) => w - at);
  return [
    { at: 0, native: true, el: (t) => <Divide t={t} b={[wt("one", c("one"))]} /> },
    { at: c("why"), native: true, el: (t) => <YieldOrbits t={t} b={rel(c("why"), wt("ten", c("why")), wt("fifty", c("why")), wt("hundred", c("why")))} /> },
    { at: c("c901"), native: true, el: (t) => <Perps901 t={t} b={rel(c("c901"), wt("binance", c("c901")), wt("nine", c("c901")), wt("dead", c("c901")))} /> },
    { at: c("c469"), native: true, el: (t) => <Spot469 t={t} b={rel(c("c469"), wt("real", c("c469")))} /> },
    { at: c("c10"), native: true, el: (t) => <AreaFunnel t={t} b={rel(c("c10"), wt("ten", c("c10")))} /> },
    { at: c("g1"), native: true, el: (t) => <FundingIntegral t={t} b={rel(c("g1"), wt("twenty", c("g1")))} /> },
    { at: c("g2"), native: true, el: (t) => <Braid t={t} b={rel(c("g2"), wt("thirty", c("g2")), wt("switching", c("g2")))} /> },
    { at: c("g3"), native: true, el: (t) => <HedgeLeak t={t} b={rel(c("g3"), wt("hold", c("g3")), wt("four", c("g3")))} /> },
    { at: c("net"), native: true, el: (t) => <NetBars t={t} b={rel(c("net"), wt("minus", c("net")))} /> },
    { at: c("extreme"), native: true, el: (t) => <Cusp t={t} b={rel(c("extreme"), wt("extreme", c("extreme")))} /> },
    { at: c("collector"), native: true, el: (t) => <Strike t={t} b={rel(c("collector"), wt("collecting", c("collector")))} /> },
    { at: c("tuesday"), native: true, el: (t) => <LastTuesday t={t} b={rel(c("tuesday"), wt("launched", c("tuesday")), wt("tuesday", c("tuesday")))} /> },
    { at: isT, native: true, el: (t) => <LoanArea t={t} b={rel(isT, wt("interest", isT), wt("borrower", isT))} /> },
    { at: whose, native: true, el: (t) => <OneWeek t={t} b={rel(whose, wt("history", whose), wt("tuesday", whose))} /> },
    { at: c("vanish"), native: true, el: (t) => <Vanish t={t} b={rel(c("vanish"), wt("until", c("vanish")), wt("vanishes", c("vanish")))} /> },
    { at: c("price"), native: true, el: (t) => <PriceTag t={t} b={rel(c("price"), wt("gift", c("price")), wt("price", c("price")))} /> },
  ];
} };
