import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { NEG, POS } from "../../../style/tokens";
import { Svg } from "../motifs";
import { Rings } from "../../orb2/figs/01";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { Cold1, Button01, Ten01, Money01, Loop01 } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
// 01_cold — cues q1 q2 q3 q4 q5 o1 o2 o3 o4 loop. A change every ~1 s; SFX hits: q1 boom, q3 dice, q4 crash, q5 riser, o4 plug.
const ID = "01_cold";
export const B01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return [
    // q1 + q2 · BOOM: breakout draws, $100,000 on "hundred", count from "into", lands on "eighty-four"; exit on "thousand"; fee ticks on "real", pill on "costs"
    { at: 0, native: true, el: (t) => <Cold1 t={t} bHun={R("hundred", "q1")} bInto={R("into", "q1")} bLand={R("eighty-four", "q1") + 0.15} bExit={wt("thousand", wt("eighty-four", 0)) + 0.2}
        bReal={c("q2")} bCosts={wt("costs", c("q2"))} /> },
    // q3 · DICE: button pressed on "random", twins on "picked", pills on "instead"
    { at: c("q3"), native: true, el: (t) => <Button01 t={t} bRand={R("random", "q3")} bPick={R("picked", "q3")} bInstead={R("instead", "q3")} /> },
    // q4 · CRASH: 10 market nodes on "ten", "10 / 10" on "ten," (second), coral crosses on "couldn't"
    { at: c("q4"), native: true, el: (t) => { const t2 = wt("ten", wt("of", c("q4"))) - c("q4"); return <Ten01 t={t} bTen={R("ten", "q4")} bTen2={t2} bCouldnt={R("couldn", "q4")} />; } },
    // q5 · RISER: "?" on "where", $684,862 on "money"
    { at: c("q5"), native: true, el: (t) => <Money01 t={t} bWhere={R("where", "q5")} bMoney={R("money", "q5")} /> },
    // o1 · the four promises land; focus #1 on "exact", ring on "rules"
    { at: c("o1"), native: true, el: (t) => { const f = R("exact", "o1"); return <><Promises4 t={t} on={[0, 0.12, 0.24, 0.36]} focus={t > f ? 0 : undefined} /><PromiseHit t={t} i={0} at={R("rules", "o1")} /></>; } },
    // o2 · promise #2: ring on "splits", coral ring on "luck"
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={R("splits", "o2")} /><Svg><Rings x={750} y={470} t={t} at={R("luck", "o2")} c={NEG} R={260} n={3} /></Svg></> },
    // o3 · promise #3: ring on "breakout", mint rings on "something"
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={R("breakout", "o3")} /><Svg><Rings x={1170} y={470} t={t} at={R("something", "o3")} c={POS} R={260} n={3} /></Svg></> },
    // o4 · PLUG clicks on the cue; mint line on "option"; </> struck on "code"
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={R("option", "o4")} bCode={R("code", "o4")} /> },
    // loop · RD monogram on "first", "?" on "legend"
    { at: c("loop"), native: true, el: (t) => <Loop01 t={t} bLeg={R("legend", "loop")} /> },
  ];
} };
