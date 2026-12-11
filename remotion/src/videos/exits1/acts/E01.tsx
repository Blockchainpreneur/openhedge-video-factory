import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { POS } from "../../../style/tokens";
import { Svg } from "../motifs";
import { Rings } from "../../orb2/figs/01";
import { PromiseHit } from "../../gpt7/figs/01";
import { AskSell, BuysWays, Famous, Loses, Chance, Caught, Plug, LoopG } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
// 01_cold — cues q1 q2 q3 q4 q5 q6 o1 o2 o3 o4 loop. A change every ~1 s; hard SFX hits: q1 boom, q5 crash, q6 riser, o4 plug.
const ID = "01_cold";
export const E01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return [
    // q1 · BOOM: a price line in a tick ring; the coral sell marker hops — where? (0.75 "sell", 1.12 "stock?")
    { at: 0, native: true, el: (t) => <AskSell t={t} bSell={R("sell", "q1")} bQ={R("stock", "q1")} /> },
    // q2 · 100,000 random buys (sunflower counter lands ≈ "thousand" + 0.25, holds 1.1 s) → q3 · 152 spokes count to 152 on "fifty-two"
    { at: c("q2"), native: true, el: (t) => <BuysWays t={t} bLand={R("thousand", "q2") + 0.25} bRandom={R("random", "q2")} bQ3={c("q3") - c("q2")} bWays={wt("fifty-two", c("q3")) - c("q2")} /> },
    // q4 · the death cross (cross flash on "cross"), the crowd orbit on "famous", "50 < 200" on "signal"
    { at: c("q4"), native: true, el: (t) => <Famous t={t} bCross={R("cross", "q4")} bFamous={R("famous", "q4")} bSignal={R("signal", "q4")} /> },
    // q5 · CRASH: glitch; the die slams on "random"; −0.77% on "date"
    { at: c("q5"), native: true, el: (t) => <Loses t={t} bDie={R("random", "q5")} bDate={R("date", "q5")} /> },
    // q6 · RISER: chance band; exits dot on "exits"; the faint hero arc escapes on "beating"; "?" on "completely"
    { at: c("q6"), native: true, el: (t) => <Chance t={t} bExits={R("exits", "q6")} bBeat={R("beating", "q6")} bQ={R("completely", "q6")} /> },
    // o1 · the four promises land; focus #1 on "fair"; ring hit on "any"
    { at: c("o1"), native: true, el: (t) => { const f = R("fair", "o1"); return <><Promises4 t={t} on={[0, 0.25, 0.5, 0.75]} focus={t > f ? 0 : undefined} /><PromiseHit t={t} i={0} at={R("any", "o1")} /></>; } },
    // o2 · promise #2 (placebo): slash ring on "caught", cracks on "lying"
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={0} /><Caught t={t} bCaught={R("caught", "o2")} bLie={R("lying", "o2")} /></> },
    // o3 · promise #3 (the survivor): mint rings on "survived"
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={0} /><Svg><Rings x={1170} y={470} t={t} at={R("survived", "o3")} c={POS} R={260} n={3} /></Svg></> },
    // o4 · PLUG clicks (SFX on the cue); a mint line runs on "option"; </> struck on "code"
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={R("option", "o4")} bCode={R("code", "o4")} /> },
    // loop · the cross again, "?" on "first", GOOGL on "Google"
    { at: c("loop"), native: true, el: (t) => <LoopG t={t} bQ={R("first", "loop")} bG={R("google", "loop")} /> },
  ];
} };
