import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Start25k, Rocket, OneTrade, CandleClock, Rebuild, Reticle, TwoCents, Minus96, Survivor, Tried, OfferStep, RulesBig, Flips, Ladder, PlugRun } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 01_cold — cues: a b c d e f g o1 o2 o3 o4. A full-screen change every ~1–1.5 s on spoken words.
export const O01: Act = { id: "01_cold", build: (c) => {
  const day = wt("day", c("c")), dec = wt("decided", c("c")), beh = wt("behind", c("d")), dol = wt("dollars", 0), mil = wt("million", c("b"));
  const slip = wt("slippage", c("e")), ninety = wt("ninety", c("e")), ref = wt("refused", c("f")), die = wt("die", c("f"));
  const exact = wt("exact", c("o1")), tells = wt("tells", c("o2")), knows = wt("knows", tells), kills = wt("kills", c("o3")), opt = wt("option", c("o4")), code = wt("code", opt);
  return [
    { at: 0, native: true, el: (t) => <Start25k t={t} b={dol} /> },
    { at: c("b"), native: true, el: (t) => <Rocket t={t} b={mil - c("b")} /> },
    { at: c("c"), native: true, el: (t) => <OneTrade t={t} b={day - c("c")} /> },
    { at: dec, native: true, el: (t) => <CandleClock t={t} b5={wt("five", dec) - dec} bMin={wt("minutes", dec) - dec} /> },
    { at: c("d"), native: true, el: (t) => <Rebuild t={t} /> },
    { at: beh, native: true, el: (t) => <Reticle t={t} /> },
    { at: c("e"), native: true, el: (t) => <TwoCents t={t} bHit={slip - c("e")} /> },
    { at: ninety, native: true, el: (t) => <Minus96 t={t} b={wt("percent", ninety) - ninety} /> },
    { at: c("f"), native: true, el: (t) => <Survivor t={t} bRef={ref - c("f")} bDie={die - c("f")} /> },
    { at: c("g"), native: true, el: (t) => <Tried t={t} /> },
    { at: c("o1"), native: true, el: (t) => <OfferStep t={t} on={[0.05, 0.15, 0.25, 0.35]} f={0} /> },
    { at: exact, native: true, el: (t) => <RulesBig t={t} /> },
    { at: c("o2"), native: true, el: (t) => <OfferStep t={t} on={[-5, 0.05, -5, -5]} f={1} /> },
    { at: tells, native: true, el: (t) => <Flips t={t} bReal={knows - tells} /> },
    { at: c("o3"), native: true, el: (t) => <OfferStep t={t} on={[-5, -5, 0.05, -5]} f={2} /> },
    { at: kills, native: true, el: (t) => <Ladder t={t} bKill={wt("headline", kills) - kills} /> },
    { at: c("o4"), native: true, el: (t) => <OfferStep t={t} on={[-5, -5, -5, 0.05]} f={3} /> },
    { at: opt, native: true, el: (t) => <PlugRun t={t} bCode={code - opt} /> },
  ];
} };
