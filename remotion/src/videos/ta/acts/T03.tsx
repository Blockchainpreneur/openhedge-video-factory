import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { TierStack, QMark } from "../story";
import { Boring, Formula, CloseOpen, History, Checks, Caught362, Slip, Guess, How, Result, Typical, Five, Tip } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_honest"].words;
// 03_honest — cues boring lib dec close open cut recalc checks zero cheat caught slip guess how res coin typ five tip rank bottom.
// SFX: caught (ding: strike-ring on the cue), res (coin flip: bars grow on the cue).
const ID = "03_honest";
export const T03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = (w: string, from: string, base: string) => wt(w, c(from)) - c(base);
  return [
    // boring · precision rings; crosshair on "boring", gold lock on "matters"
    { at: 0, native: true, el: (t) => <Boring t={t} bBoring={L("boring", "boring", "boring")} bMatters={L("matters", "boring", "boring")} /> },
    // lib → dec · my formula vs the independent library; zeros to the 7th decimal; |Δ| < 10⁻⁷
    { at: c("lib"), native: true, el: (t) => <Formula t={t} bInd={L("independent", "lib", "lib")} bLib={L("open-source", "lib", "lib")} bMatch={L("match", "dec", "lib")} bSeventh={L("seventh", "dec", "lib") + 0.2} bPlace={L("place", "dec", "lib")} /> },
    // close → open · data up to the close, the signal fires, the trade starts at the next morning's open
    { at: c("close"), native: true, el: (t) => <CloseOpen t={t} bData={L("data", "close", "close")} bClose={L("close", "close", "close") } bFires={L("fires", "close", "close")}
        bNight={c("open") - c("close")} bNext={L("next", "open", "close")} bOpen={L("open", "open", "close")} /> },
    // cut → recalc · scissor on "cut", jumps on "random", ticks recompute on "recalculated", flash on "signal"
    { at: c("cut"), native: true, el: (t) => <History t={t} bCut={L("cut", "cut", "cut")} bRandom={L("random", "cut", "cut")} bRecalc={L("recalculated", "recalc", "cut")} bSig={L("signal", "recalc", "cut")} /> },
    // checks → zero · 162,900 lands on "hundred" and holds; "0 differences" on "Zero"
    { at: c("checks"), native: true, el: (t) => <Checks t={t} bLand={wt("hundred", wt("nine", c("checks"))) - c("checks") + 0.1} bChecks={L("checks", "checks", "checks")} bZero={c("zero") - c("checks")} /> },
    // cheat · the cheater line peeks past the cut ("cheats", "peeking", "tomorrow")
    { at: c("cheat"), native: true, el: (t) => <History t={t + 3} bCut={0} bRandom={-10} bRecalc={-10} bSig={99} cheat={{ at: L("cheats", "cheat", "cheat") + 3, peek: L("peeking", "cheat", "cheat") + 3, tom: L("tomorrow", "cheat", "cheat") + 3 }} /> },
    // caught · DING on the cue; 321 counts from "caught" and lands after "twenty-one"; "of 362 signals" on "sixty-two"
    { at: c("caught"), native: true, el: (t) => <Caught362 t={t} bStart={L("caught", "caught", "caught")} bLand={L("twenty-one", "caught", "caught") + 0.45} bOf={L("sixty-two", "caught", "caught")} /> },
    // slip · 0.1% lands on "percent"; notches on "in" / "out"
    { at: c("slip"), native: true, el: (t) => <Slip t={t} bTrade={L("trade", "slip", "slip")} bPct={L("zero", "slip", "slip")} bPctLand={L("percent", "slip", "slip")} bIn={L("in", "slip", "slip")} bOut={L("out", "slip", "slip")} /> },
    // guess · empty axes, "?" on "Guess"
    { at: c("guess"), native: true, el: (t) => <Guess t={t} bGuess={L("guess", "guess", "guess")} bShow={L("show", "guess", "guess")} /> },
    // how · the twin returns; 362 on "sixty-two"; "?" on "how"; the twin on "random"
    { at: c("how"), native: true, el: (t) => <How t={t} b362={L("sixty-two", "how", "how") + 0.45} bHow={L("how", "how", "how") + 0.0001} bBeat={L("beat", "how", "how")} bRandom={L("random", "how", "how")} /> },
    // res → coin · COIN FLIP on the cue: bars grow; 51.9% lands on "nine"; the coin flips on "coin"; chart window on "software"
    { at: c("res"), native: true, el: (t) => <Result t={t} bLand={L("nine", "res", "res") + 0.25} bCoin={L("coin", "coin", "res")} bSoft={L("software", "coin", "res")} /> },
    // typ · 0.05% lands on "five"; the 2-week arc on "two"
    { at: c("typ"), native: true, el: (t) => <Typical t={t} bDiff={L("difference", "typ", "typ")} bZero={L("zero", "typ", "typ")} bLand={L("five", "typ", "typ") + 0.3} bWeeks={L("two", "typ", "typ")} /> },
    // five · $10,000 disc, the 1/2000-area $5 dot on "about", "$5" on "five"
    { at: c("five"), native: true, el: (t) => <Five t={t} b10k={L("ten-thousand-dollar", "five", "five")} bAbout={L("about", "five", "five")} bFive={L("five", "five", "five")} /> },
    // tip · "edge" struck, the $5 drops into the jar on "tip"
    { at: c("tip"), native: true, el: (t) => <Tip t={t} bEdge={L("edge", "tip", "tip")} bTip={L("tip.", "tip", "tip")} /> },
    // rank · the tier list, nothing lit yet
    { at: c("rank"), native: true, el: (t) => <TierStack t={t} step={0} /> },
    // bottom · F lit ("TIER 1 OF 5"), the S-row "?" pulses
    { at: c("bottom"), native: true, el: (t) => <TierStack t={t + 0.5} step={1}><QMark t={t} at={0.1} x={1060} y={250} size={70} fs={false} /></TierStack> },
  ];
} };
