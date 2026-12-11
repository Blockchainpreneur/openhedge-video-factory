import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { Paradox, Svg } from "../motifs";
import { POS, NEG } from "../../../style/tokens";
import { Rings } from "../../orb2/figs/01";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { Claim, Free, CoilStocks, Equity, Cheat } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
// 01_cold — cues q1 q2 q3 q4 q5 q6 o1 o2 o3 o4 loop. A change every ~1 s. SFX: q1 boom, q4 cash, q5 crash, o4 plug, loop riser.
const ID = "01_cold";
export const Q01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return [
    // q1 · BOOM: QM monogram; 3 setups orbit in on "three"→"setups"; "tens of millions" on "tens"; gold ring on "millions"
    { at: 0, native: true, el: (t) => <Claim t={t} bThree={R("three", "q1")} bSetups={R("setups", "q1")} bTens={R("tens", "q1")} bMil={R("millions", "q1")} /> },
    // q2 · the setups leave on "gives", padlock opens on "away", "free" slams on "Free"
    { at: c("q2"), native: true, el: (t) => <Free t={t} bGo={R("gives", "q2")} bOpen={R("away", "q2")} bFree={R("free", "q2")} /> },
    // q3 · coil breaks out on "famous"; sunflower of stocks on "every", 17,816 lands on "stock" + 0.3; "since 2018" on "twenty"
    { at: c("q3"), native: true, el: (t) => <CoilStocks t={t} bFam={R("famous", "q3")} bEvery={R("every", "q3")} bLand={R("stock", "q3") + 0.3} b2018={R("twenty", "q3")} /> },
    // q4 · CASH: $100,000 on "hundred", climbs on "became", lands $376,922 on "seventy-six" (holds 1.6 s)
    { at: c("q4"), native: true, el: (t) => <Equity t={t} mode="up" bStart={R("hundred", "q4")} bGo={R("became", "q4")} bLand={R("seventy-six", "q4")} /> },
    // q5 · CRASH: code lines; line 1 lights on "one", boxed on "line"; SeerCandle reveals on "cheated"
    { at: c("q5"), native: true, el: (t) => <Cheat t={t} bOne={R("one", "q5")} bLine={R("line", "q5")} bCheat={R("cheated", "q5")} /> },
    // q6 · Fixed: the coral curve falls, $30,620 lands on "thirty" (holds 1.8 s)
    { at: c("q6"), native: true, el: (t) => <Equity t={t} mode="fix" bLand={R("thirty", "q6")} /> },
    // o1 · the four promises land; focus #1 on "exact"
    { at: c("o1"), native: true, el: (t) => { const f = R("exact", "o1"); return <><Promises4 t={t} on={[0, 0.2, 0.4, 0.6]} focus={t > f ? 0 : undefined} /><PromiseHit t={t} i={0} at={f} /></>; } },
    // o2 · the bug: coral rings on "fooled"
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={0} /><Svg><Rings x={750} y={470} t={t} at={R("fooled", "o2")} c={NEG} R={260} n={3} /></Svg></> },
    // o3 · two rules that helped: mint rings on "helped"
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={0} /><Svg><Rings x={1170} y={470} t={t} at={R("helped", "o3")} c={POS} R={260} n={3} /></Svg></> },
    // o4 · PLUG clicks on the cue; a mint line runs on "option"; </> struck on "code"
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={R("option", "o4")} bCode={R("code", "o4")} /> },
    // loop · RISER: the paradox $376,922 ? $30,620; the right side lands on "why"
    { at: c("loop"), native: true, el: (t) => <Paradox t={t} on={R("why", "loop")} /> },
  ];
} };
