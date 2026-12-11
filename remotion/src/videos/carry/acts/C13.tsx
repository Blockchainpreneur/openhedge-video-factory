import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Promises } from "../story";
import { Sankey } from "../figs/12";
import { Hedge, EquityDD, TbillYears, RentLoses, BuildBreak, FollowOrbit, Fork, FounderOutro } from "../figs/13";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["13_close"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 13_close — cues: promised d1 d2 d3 d3b d4 today follow lab xyz desc founder nfa see
export const C13: Act = { id: "13_close", build: (c) => {
  const r = (from: string, w: string) => wt(w, c(from)) - c(from);
  // Promises always run on act-local time: on = 0 (all shown from the start), ticks land on d1..d4 (+0.35 s)
  const CHECK = ["d1", "d2", "d3", "d4"].map((k) => c(k) + 0.35);
  const prom = (at: number, focus?: number) => ({ at, native: true, el: (t: number) => <Promises t={t + at} on={[0, 0, 0, 0]} check={CHECK} focus={focus} /> });
  return [
    prom(0),
    prom(c("d1"), 0),
    { at: wt("someone", c("d1")), native: true, el: (t) => <Sankey t={t + 1.6} bB={1.3} bP={2.2} /> },
    prom(c("d2"), 1),
    { at: wt("long", c("d2")), native: true, el: (t) => <Hedge t={t} bS={r("d2", "short") - r("d2", "long")} bD={r("d2", "delta") - r("d2", "long")} /> },
    prom(c("d3"), 2),
    { at: wt("one", c("d3")), native: true, el: (t) => { const s = wt("one", c("d3")); return <EquityDD t={t} bE={wt("eighty", s) - s} bD={wt("drawdown", s) - s} bV={wt("point", wt("drawdown", s)) - s} />; } },
    { at: c("d3b"), native: true, el: (t) => <TbillYears t={t} bL={r("d3b", "lost")} /> },
    prom(c("d4"), 3),
    { at: c("today"), native: true, el: (t) => <RentLoses t={t} bB={r("today", "binance")} bL={r("today", "loses")} /> },
    { at: c("follow"), native: true, el: (t) => <BuildBreak t={t} bB={r("follow", "built")} bK={r("follow", "broken")} bM={r("follow", "measured")} /> },
    { at: wt("follow", c("follow") + 1), native: true, el: (t) => { const s = wt("follow", c("follow") + 1); return <FollowOrbit t={t} bQ={wt("quant", s) - s} bM={wt("model", s) - s} />; } },
    { at: c("lab"), native: true, el: (t) => <Fork t={t} mode="lab" bA={r("lab", "build")} bB={r("lab", "code")} bC={r("lab", "openhedge")} /> },
    { at: c("xyz"), native: true, el: (t) => <Fork t={t} mode="xyz" bA={r("xyz", "openhedge")} bB={0} bC={c("desc") - c("xyz") + 0.6} /> },
    { at: c("founder"), native: true, el: (t) => <FounderOutro t={t} bF={r("founder", "founder")} bN={c("nfa") - c("founder")} bS={c("see") - c("founder")} /> },
  ];
} };
