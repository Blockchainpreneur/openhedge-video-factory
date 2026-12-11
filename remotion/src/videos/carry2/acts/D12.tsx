import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Offer } from "../story";
import { LikeFollow } from "../../gpt2/figs/A13";
import { SRC } from "../data";
import { Lesson, Sink, Gamblers, Spread, Impatient, NoEdge, FundingRose, SignDial, Binance30, Lever, TorqueBars, GapLevels, HubNet, RiskPriced, TwinRebuild, TenX } from "../figs/12";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["12_number"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
const N = SRC.now;
// 12_number — cues: take paying provide jane nopred sober number question b37 e44 t41 loses h89 h92 part2 every risk rebuilt x10 like
export const D12: Act = { id: "12_number", build: (c) => {
  const r = (from: string, w: string) => wt(w, c(from)) - c(from);
  const someone = wt("someone", c("jane")), e44 = c("e44"), h89 = c("h89");
  return [
    { at: 0, native: true, el: (t) => <Lesson t={t} /> },
    { at: c("paying"), native: true, el: (t) => <Sink t={t} b={r("paying", "paying")} /> },
    { at: c("provide"), native: true, el: (t) => <Gamblers t={t} b={[r("provide", "leverage"), r("provide", "provide")]} /> },
    { at: c("jane"), native: true, el: (t) => <Spread t={t} b={r("jane", "jane")} /> },
    { at: someone, native: true, el: (t) => <Impatient t={t} b={wt("privilege", someone) - someone} /> },
    { at: c("nopred"), native: true, el: (t) => <NoEdge t={t} b={r("nopred", "prediction")} /> },
    { at: c("sober"), native: true, el: (t) => <FundingRose t={t} b={[r("sober", "euphoric"), r("sober", "nothing")]} /> },
    { at: c("number"), native: true, el: (t) => <Offer t={t + 5} on={[0, 0, 0, 0]} focus={2} /> },
    { at: c("question"), native: true, el: (t) => <SignDial t={t} /> },
    { at: c("b37"), native: true, el: (t) => <Binance30 t={t} b={[r("b37", "bitcoin"), r("b37", "thirty"), r("b37", "three")]} /> },
    { at: e44, native: true, el: (t) => <Lever t={t} L={[N.binanceBTC, N.binanceETH]} on={[0.05, wt("ethereum", e44) - e44 + 0.1, wt("t-bill", c("t41")) - e44]} lab={["BTC", "ETH"]} logo="binance" /> },
    { at: c("loses"), native: true, el: (t) => <TorqueBars t={t} b={r("loses", "loses")} /> },
    { at: h89, native: true, el: (t) => <Lever t={t} L={[N.hlBTC, N.hlETH]} on={[wt("eight", h89) - h89, wt("nine", c("h92")) - h89, 0.05]} lab={["BTC", "ETH"]} logo="hyperliquid" col="#A6EBC5" verdict={wt("two", c("h92")) - h89 + 0.3} /> },
    { at: c("part2"), native: true, el: (t) => <GapLevels t={t} /> },
    { at: c("every"), native: true, el: (t) => <HubNet t={t} b={wt("every", c("every") + 0.5) - c("every")} /> },
    { at: c("risk"), native: true, el: (t) => <RiskPriced t={t} /> },
    { at: c("rebuilt"), native: true, el: (t) => <TwinRebuild t={t} b={r("rebuilt", "survive")} /> },
    { at: c("x10"), native: true, el: (t) => <TenX t={t} /> },
    { at: c("like"), native: true, el: (t) => <LikeFollow t={t} bL={0.9} bF={1.1} /> },
  ];
} };
