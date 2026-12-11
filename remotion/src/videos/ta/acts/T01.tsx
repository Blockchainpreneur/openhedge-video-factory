import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { POS } from "../../../style/tokens";
import { Svg } from "../motifs";
import { Rings } from "../../orb2/figs/01";
import { PromiseHit } from "../../gpt7/figs/01";
import { Caught, Plug } from "../../exits1/figs/01";
import { Fired, Twin01, Same, Gap01, Opponent } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
// 01_cold — cues q1 q2 q3 q4 q5 q6 o1 o2 o3 o4 loop. A change every ~1 s; hard SFX hits: q1 boom, q5 crash, q6 riser, o4 plug.
const ID = "01_cold";
export const T01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  const q4 = c("q4");
  return [
    // q1 · BOOM: 48,000,000 lands on "million" inside the sunflower; indicator glyphs orbit on "indicator"; BUY pills flicker on "buy"
    { at: 0, native: true, el: (t) => <Fired t={t} bLand={R("million", "q1") + 0.35} bInd={R("indicator", "q1")} bBuy={R("buy", "q1")} /> },
    // q2 · the random twin (pick pulses on "every", twin on "random", chord on "instead")
    { at: c("q2"), native: true, el: (t) => <Twin01 t={t} bEvery={R("every", "q2")} bRandom={R("random", "q2")} bInstead={R("instead", "q2")} /> },
    // q3 · two curves ≈ ("random" → mint, "about" → ≈, "well" → lens)
    { at: c("q3"), native: true, el: (t) => <Same t={t} bRand={R("random", "q3")} bAbout={R("about", "q3")} bWell={R("well", "q3")} /> },
    // q4 → q6 · the crowd: gap on "setup", ½ on "half", phone on "TikTok", rush on "built"; CRASH q5 give-back + "lost to random"; RISER q6 mirror on "beating", × (−1) on "opposite"
    { at: q4, native: true, el: (t) => <Gap01 t={t} bSetup={wt("setup", q4) - q4} bHalf={wt("half", q4) - q4} bTik={wt("tiktok", q4) - q4} bBuilt={wt("built", q4) - q4}
        q5={c("q5") - q4} bRandom={wt("random", c("q5")) - q4} q6={c("q6") - q4} bBeat={wt("beating", c("q6")) - q4} bOpp={wt("opposite", c("q6")) - q4} /> },
    // o1 · the four promises land; focus #1 on "tier"; ring hit on "list"
    { at: c("o1"), native: true, el: (t) => { const f = R("tier", "o1"); return <><Promises4 t={t} on={[0, 0.2, 0.4, 0.6]} focus={t > f ? 0 : undefined} /><PromiseHit t={t} i={0} at={R("list", "o1")} /></>; } },
    // o2 · promise #2: ring on "catches", strike on "cheating"
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={0} /><Caught t={t} bCaught={R("catches", "o2")} bLie={R("cheating", "o2")} /></> },
    // o3 · promise #3: mint rings on "survived"
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={R("family", "o3")} /><Svg><Rings x={1170} y={470} t={t} at={R("survived", "o3")} c={POS} R={260} n={3} /></Svg></> },
    // o4 · PLUG clicks on the cue; a mint line runs on "option"; </> struck on "code"
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={R("option", "o4")} bCode={R("code", "o4")} /> },
    // loop · the opponent: "?" on "first", the twin appears on "opponent"
    { at: c("loop"), native: true, el: (t) => <Opponent t={t} bQ={R("first", "loop")} bOpp={R("opponent", "loop")} /> },
  ];
} };
