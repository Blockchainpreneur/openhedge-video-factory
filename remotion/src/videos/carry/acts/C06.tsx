import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { BinanceData, Window, Count, Sealed, Donut, ZeroParams, Split75, Margin3x, Drift, Rally, BandReb, Reb314, FeeGates, FeeSpotPerp, FeeSlip, IdleCash, Seismo, Y2026, Worst, Cut, Globe, HedgeLines, GapHist, Widest } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_test"].words;
const wt = (w: string, after: number) => { const x = WORDS.find((v) => v[0] >= after - 0.01 && v[1].toLowerCase().startsWith(w)); if (!x) throw new Error(`06_test: word ${w} after ${after} missing`); return x[0]; };
// 06_test — cues: step data from to count fixed half always nothing overfit margin split quarter three drift up band reb times costs spot perp slip nodisc idle wrong y26 worst cut covid hedge within widest
export const C06: Act = { id: "06_test", build: (c) => {
  const rel = (at: number, ...xs: number[]) => xs.map((x) => x - at);
  const dl = wt("downloaded", c("data")), within = wt("within", c("within"));
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={4} /> },
    { at: dl, native: true, el: (t) => <BinanceData t={t} beats={rel(dl, wt("daily", dl), wt("bitcoin", dl), wt("ethereum", dl))} /> },
    { at: c("from"), native: true, el: (t) => <Window t={t} beats={rel(c("from"), c("to"))} /> },
    { at: c("count"), native: true, el: (t) => <Count t={t} /> },
    { at: c("fixed"), native: true, el: (t) => <Sealed t={t} beats={rel(c("fixed"), wt("before", c("fixed")))} /> },
    { at: c("half"), native: true, el: (t) => <Donut t={t} beats={rel(c("half"), wt("half", c("half") + 0.5), c("always"))} /> },
    { at: c("nothing"), native: true, el: (t) => <ZeroParams t={t} beats={rel(c("nothing"), c("overfit"))} /> },
    { at: c("margin"), native: true, el: (t) => <Split75 t={t} beats={rel(c("margin"), c("split"), wt("coins", c("split")) + 0.3)} /> },
    { at: c("quarter"), native: true, el: (t) => <Margin3x t={t} beats={rel(c("quarter"), wt("three", c("three")))} /> },
    { at: c("drift"), native: true, el: (t) => <Drift t={t} /> },
    { at: c("up"), native: true, el: (t) => <Rally t={t} /> },
    { at: c("band"), native: true, el: (t) => <BandReb t={t} beats={rel(c("band"), c("reb"))} /> },
    { at: c("times"), native: true, el: (t) => <Reb314 t={t} /> },
    { at: c("costs"), native: true, el: (t) => <FeeGates t={t} /> },
    { at: c("spot"), native: true, el: (t) => <FeeSpotPerp t={t} beats={rel(c("spot"), c("perp"))} /> },
    { at: c("slip"), native: true, el: (t) => <FeeSlip t={t} beats={rel(c("slip"), c("nodisc"))} /> },
    { at: c("idle"), native: true, el: (t) => <IdleCash t={t} /> },
    { at: c("wrong"), native: true, el: (t) => <Seismo t={t} /> },
    { at: c("y26"), native: true, el: (t) => <Y2026 t={t} beats={rel(c("y26"), wt("twenty-six", c("y26")), wt("went", c("y26")))} /> },
    { at: c("worst"), native: true, el: (t) => <Worst t={t} beats={rel(c("worst"), wt("thirteenth", c("worst")))} /> },
    { at: c("cut"), native: true, el: (t) => <Cut t={t} /> },
    { at: c("covid"), native: true, el: (t) => <Globe t={t} /> },
    { at: c("hedge"), native: true, el: (t) => <HedgeLines t={t} /> },
    { at: within, native: true, el: (t) => <GapHist t={t} beats={rel(within, wt("ninety-eight", within))} /> },
    { at: c("widest"), native: true, el: (t) => <Widest t={t} /> },
  ];
} };
