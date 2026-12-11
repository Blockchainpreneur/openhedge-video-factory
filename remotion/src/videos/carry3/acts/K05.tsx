import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Roadmap } from "../story";
import { YieldOrbits, Perps901, Spot469, AreaFunnel } from "../../carry2/figs/10";
import { Collected, StartFlash, FeeLedger, HedgeGap, NetFall, Y2025, Burn, IdeaOrGreed, StripTag } from "../figs/05";
// 05_greedy — cues: step why all n901 n469 top collected start predict fees hedge net y25 startup idea strip. Hard hits: collected fees net.
// No "why" here (reserved for the finale). Ends on the Riddle with the price tag peeled off.
export const K05: Act = { id: "05_greedy", build: (c) => {
  const wt = mkWt("05_greedy");
  const R = (w: string, cue: string) => wt(w, c(cue)) - c(cue);
  const p = c("predict");
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={3} /> },
    { at: c("why"), native: true, el: (t) => <YieldOrbits t={t} b={[R("ten", "why"), R("fifty", "why"), R("hundred", "why")]} /> },
    { at: c("all"), native: true, el: (t) => <Perps901 t={t} b={[R("binance", "all"), R("nine", "all"), R("dead", "all")]} /> },
    { at: c("n469"), native: true, el: (t) => <Spot469 t={t} b={[R("real", "n469")]} /> },
    { at: c("top"), native: true, el: (t) => <AreaFunnel t={t} b={[R("ten", "top")]} /> },
    { at: c("collected"), native: true, el: (t) => <Collected t={t} b={[R("twenty-three", "collected")]} /> },
    { at: c("start"), native: true, el: (t) => <StartFlash t={t} b={[]} /> },
    { at: p, native: true, el: (t) => <FeeLedger t={t} b={[c("fees") - p, wt("thirty-five", c("fees")) + 0.3 - p, wt("switching", c("fees")) - p]} /> },
    { at: c("hedge"), native: true, el: (t) => <HedgeGap t={t} b={[R("hold", "hedge"), R("four", "hedge")]} /> },
    { at: c("net"), native: true, el: (t) => <NetFall t={t} b={[R("fifteen", "net")]} /> },
    { at: c("y25"), native: true, el: (t) => <Y2025 t={t} b={[R("forty-eight", "y25")]} /> },
    { at: c("startup"), native: true, el: (t) => <Burn t={t} b={[R("thirty-eight", "startup"), R("startups", "startup")]} /> },
    { at: c("idea"), native: true, el: (t) => <IdeaOrGreed t={t} b={[R("wrong", "idea"), R("greed", "idea")]} /> },
    { at: c("strip"), native: true, el: (t) => <StripTag t={t} b={[R("take", "strip"), R("away", "strip")]} /> },
  ];
} };
