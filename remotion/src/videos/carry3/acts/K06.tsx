import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Roadmap } from "../story";
import { TaiJi, LightCone, Coin75, Margin3, Spiral314, FeeTolls, FeeCells, Pay15107 } from "../../carry2/figs/04";
import { Cliff13, BillFlip, Seismo, HoldSprings } from "../../carry2/figs/05";
import { Calendar156, NoNeg, Wedge, NoView } from "../../carry2/figs/06";
import { Euphoria, Loupe, Skyline, SignFlip } from "../../carry2/figs/11";
import { AlwaysOn, Dial3, Excite, DatePills, Depth, Dinner, MintLog, Compound95, Btc64, YtdOverlay, Days52, TheEnd } from "../figs/06";
// 06_boring — cues: step two sealed cut margin band reb thrill fees pays march flips worst held guess btc dd dinner final cagr y20 y21 y22 rest every
//            mania p156 k12 opinion seller notdone. Hard hits: dd final. The hero = the calm mint line. Ends on the Riddle (THE END card torn off).
export const K06: Act = { id: "06_boring", build: (c) => {
  const wt = mkWt("06_boring");
  const R = (w: string, cue: string) => wt(w, c(cue)) - c(cue);
  const full = wt("full", c("fees")), notNeg = wt("not", c("p156")), g = c("guess");
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={4} /> },
    { at: c("two"), native: true, el: (t) => <><TaiJi t={t} b={[R("ethereum", "two")]} /><AlwaysOn t={t} at={R("always", "two")} /></> },
    { at: c("sealed"), native: true, el: (t) => <LightCone t={t} b={[R("fixed", "sealed"), R("result", "sealed")]} /> },
    { at: c("cut"), native: true, el: (t) => <Coin75 t={t} b={[R("coins", "cut")]} /> },
    { at: c("margin"), native: true, el: (t) => <Margin3 t={t} b={[R("short", "margin"), R("three", "margin")]} /> },
    { at: c("band"), native: true, el: (t) => <Dial3 t={t} b={[R("five", "band"), R("three", "band")]} /> },
    { at: c("reb"), native: true, el: (t) => <Spiral314 t={t * 2.3} /> },
    { at: c("thrill"), native: true, el: (t) => <Excite t={t} b={[R("exciting", "thrill"), R("seven", "thrill")]} /> },
    { at: c("fees"), native: true, el: (t) => <FeeTolls t={t} /> },
    { at: full, native: true, el: (t) => <FeeCells t={t} b={[0.35, wt("slippage", full) - full]} /> },
    { at: c("pays"), native: true, el: (t) => <><Pay15107 t={t} b={[R("funding", "pays")]} /><DatePills t={t} b={[R("november", "pays"), R("october", "pays")]} /></> },
    { at: c("march"), native: true, el: (t) => <Cliff13 t={t} b={[0.3, R("thirteenth", "march")]} /> },
    { at: c("flips"), native: true, el: (t) => <BillFlip t={t} b={[R("flips", "flips"), R("flips", "flips") + 0.7]} /> },
    { at: c("worst"), native: true, el: (t) => <Seismo t={t} b={[R("eight", "worst"), 99]} /> },
    { at: c("held"), native: true, el: (t) => <HoldSprings t={t} b={R("held", "held")} /> },
    { at: g, native: true, el: (t) => <Depth t={t} b={[c("btc") - g, wt("seventy-seven", c("btc")) + 0.3 - g, c("dd") - g, wt("minus", c("dd")) + 0.2 - g]} /> },
    { at: c("dinner"), native: true, el: (t) => <Dinner t={t} b={[R("splitting", "dinner"), R("dinner", "dinner")]} /> },
    { at: c("final"), native: true, el: (t) => <MintLog t={t} b={[R("eighty", "final")]} /> },
    { at: c("cagr"), native: true, el: (t) => <Compound95 t={t} /> },
    { at: c("y20"), native: true, el: (t) => <Euphoria t={t} b={[R("seventeen", "y20"), wt("twenty-nine", c("y21")) - c("y20")]} /> },
    { at: c("y22"), native: true, el: (t) => <><Loupe t={t} b={R("one", "y22")} /><Btc64 t={t} at={R("sixty-four", "y22")} /></> },
    { at: c("rest"), native: true, el: (t) => <><Skyline t={t} b={[R("six", "rest"), R("nine", "rest"), R("three", "rest")]} /><YtdOverlay t={t} at={R("one", "rest")} /></> },
    { at: c("every"), native: true, el: (t) => <SignFlip t={t} /> },
    { at: c("mania"), native: true, el: (t) => <><Calendar156 t={t} b={[R("first", "mania"), wt("fifty-six", c("mania")) + 0.4 - c("mania")]} /><Days52 t={t} at={R("fifty-two", "mania")} /></> },
    { at: notNeg, native: true, el: (t) => <NoNeg t={t} /> },
    { at: c("k12"), native: true, el: (t) => <Wedge t={t} b={[R("twelve", "k12"), R("dollars", "k12"), R("seven", "k12")]} /> },
    { at: c("opinion"), native: true, el: (t) => <NoView t={t} /> },
    { at: c("seller"), native: true, el: (t) => <TheEnd t={t} b={[R("that's", "seller"), wt("not", c("notdone")) - c("seller")]} /> },
  ];
} };
