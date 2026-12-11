import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { taped } from "../figs/01";
import { L1, Def, Bp, Small3, N207, Trade, Guess, Ans, Every207, Worry, Yes, LeadGap, Inf, Exist } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_real"].words;
// 03_real — cues r def ms50 bp dollar small n207 trade dir close guess ans every times worry which yes lead measure but exist (dur 55.6 s).
// SFX: ans boom, times cash.
const ID = "03_real";
export const H03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, base = from) => wt(w, c(from)) - c(base);
  // all word times resolved here (never inside el); values = local s after the spec's cue
  const df = { every: R("every", "def"), bin: R("binances", "def"), moved: R("moved", "def"), three: R("three", "def"), fifty: R("fifty", "ms50", "def") }; // .67 1.57 3.07 4.04 5.53
  const bp = { bp: R("basis", "bp"), hund: R("hundredth", "bp"), dollar: R("dollar", "dollar", "bp"), ten: R("ten", "dollar", "bp") }; // .15 1.23 3.07 4.11
  const sm = { nothing: R("nothing", "small") }; // .97
  const n2 = { bin: R("binance", "n207"), hap: R("happens", "n207"), seven: R("seven", "n207"), day: R("day", "n207") }; // .15 1.10 2.51 3.37
  const tr = { pre: R("pretend", "trade"), okx: R("okx", "trade"), same: R("same", "dir", "trade"), close: R("close", "close", "trade"), one: R("one", "close", "trade") }; // 1.46 2.47 3.66 4.86 5.31
  const gs = { pos: R("positive", "guess"), zero: R("zero", "guess") }; // 1.42 2.32
  const an = { inf: R("infinitely", "ans"), two: R("two", "ans"), per: R("per", "ans"), avg: R("average", "ans") }; // .45 2.10 4.00 4.94
  const ev = { day: R("day", "every"), two: R("two", "times", "every"), seven: R("seven", "times", "every") }; // .45 1.13 2.02
  const wr = { free: R("free", "worry"), which: R("which", "which", "worry"), worry: R("worry", "which", "worry") }; // 1.27 2.77 3.70
  const ys = { yes: R("yes", "yes"), edge: R("edge", "yes"), real: R("real", "yes") }; // .30 1.20 1.87
  const ld = { lead: R("leader", "lead"), fol: R("follower", "lead"), meas: R("measure", "measure", "lead"), gap: R("gap", "measure", "lead") }; // .41 1.27 2.69 3.06
  const bu = { inf: R("infinitely", "but"), fast: R("fast", "but") }; // .82 1.50
  const ex = { not: R("doesnt", "exist"), exist: R("exist", "exist") }; // 1.53 1.98
  return taped([
    // r · TEST 1 OF 5 lit
    { at: 0, native: true, el: (t) => <L1 t={t} /> },
    // def + ms50 · price line; flags on "every"; Binance on "binance's"; pulse on "moved"; "≥ 3 bps" on "three"; "50 ms" on "fifty"
    { at: c("def"), native: true, el: (t) => <Def t={t} bEvery={df.every} bBin={df.bin} bMoved={df.moved} bThree={df.three} bFifty={df.fifty} /> },
    // bp + dollar · "1 bp" on "basis"; "= 0.01%" on "hundredth"; lattice + ONE mint dot on "dollar"; "$1 per $10,000" on "ten"
    { at: c("bp"), native: true, el: (t) => <Bp t={t} bBp={bp.bp} bHund={bp.hund} bDollar={bp.dollar} bTen={bp.ten} /> },
    // small · 0–1% ruler, 3 bps lit at 0; magnifier on "nothing"
    { at: c("small"), native: true, el: (t) => <Small3 t={t} bNothing={sm.nothing} /> },
    // n207 · ticks from "happens"; "≈ 207" lands on "seven" (holds 1.35 s); "/ day"
    { at: c("n207"), native: true, el: (t) => <N207 t={t} bBin={n2.bin} bHap={n2.hap} bSeven={n2.seven} bDay={n2.day} /> },
    // trade … close · StepPair; pretend ring; OKX entry on "okx"; same-direction arrows on "same"; exit on "close"; "1 s" on "one"
    { at: c("trade"), native: true, el: (t) => <Trade t={t} bPre={tr.pre} bOkx={tr.okx} bSame={tr.same} bClose={tr.close} bOne={tr.one} /> },
    // guess · "?" at 0; "positive?" / "zero?" on their words
    { at: c("guess"), native: true, el: (t) => <Guess t={t} bPos={gs.pos} bZero={gs.zero} /> },
    // ans · BOOM at 0 (∞ draws); "if infinitely fast"; "+2.06 bps" on "two"; "per trade"; "average"
    { at: c("ans"), native: true, el: (t) => <Ans t={t} bInf={an.inf} bTwo={an.two} bPer={an.per} bAvg={an.avg} /> },
    // every + times · hand sweeps on "every day"; CASH at {times}: 207 ticks fill mint, "207" lands on "seven" (holds 1.2 s)
    { at: c("every"), native: true, el: (t) => <Every207 t={t} bDay={ev.day} bTwo={ev.two} bSeven={ev.seven} /> },
    // worry + which · "≈ free money" on "free"; coral "!" on "which"; pulse on "worry"
    { at: c("worry"), native: true, el: (t) => <Worry t={t} bFree={wr.free} bWhich={wr.which} bWorry={wr.worry} /> },
    // yes · check on "yes"; window on "edge"; "edge = real" on "real"
    { at: c("yes"), native: true, el: (t) => <Yes t={t} bYes={ys.yes} bEdge={ys.edge} bReal={ys.real} /> },
    // lead + measure · leader / follower orbit; gap sector; ruler on "measure"; "the gap" on "gap"
    { at: c("lead"), native: true, el: (t) => <LeadGap t={t} bLead={ld.lead} bFol={ld.fol} bMeas={ld.meas} bGap={ld.gap} /> },
    // but · ∞ draws; "infinitely fast" on "infinitely"; packet races on "fast"
    { at: c("but"), native: true, el: (t) => <Inf t={t} bInf={bu.inf} bFast={bu.fast} /> },
    // exist · "?" at 0; ∞ struck on "doesn't"; fades on "exist"
    { at: c("exist"), native: true, el: (t) => <Exist t={t} bNot={ex.not} bExist={ex.exist} /> },
  ]);
} };
