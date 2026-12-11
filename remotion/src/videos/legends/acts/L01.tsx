import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { Bloom25, Filings40, AllBeat, Top5Lost, CopyVsOwn, OneWins, Stopped, P1Coin, FeeFlip, WhoCopy } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
// 01_cold — cues q1…q7 o1…o4 loop (dur 29.9 s). A change every ~1 s; SFX: q1 slam, q2 data, q3 pill_up, q4 pill_down, q5 verdict, q6 reveal, q7 crash, o1–o4, loop riser.
const ID = "01_cold";
export const L01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const q1 = { cnt: R("twenty-five", "q1"), fam: R("famous", "q1"), inv: R("investors", "q1") }; // 0.60 2.09 2.58
  const q2 = { filing: R("filing", "q2"), ten: R("ten", "q2"), years: R("years", "q2") }; // 0.45 1.34 1.72
  const q3 = { all: R("all", "q3"), beat: R("beat", "q3") }; // 0.53 1.28
  const q4 = { five: R("five", "q4"), best: R("best", "q4"), lost: R("lost", "q4") }; // 0.52 0.82 1.42
  const q5 = { warren: R("warren", "q5"), made: R("made", "q5"), less: R("less", "q5"), own: R("owning", "q5") }; // 0.38 1.13 1.50 2.21
  const q6 = { one: R("one", "q6"), kept: R("kept", "q6") }; // 0.26 1.08
  const q7 = { tell: R("telling", "q7"), any: R("anyone", "q7"), owns: R("owns", "q7") }; // 0.38 0.75 1.50
  const o1 = { luck: R("luck", "o1") }; // 0.68
  const o2 = { win: R("winning", "o2"), lose: R("losing", "o2") }; // 1.05 1.87
  const o3 = { win: R("winning", "o3") }; // 0.80
  const o4 = { run: R("option", "o4"), code: R("code", "o4") }; // 0.90 1.87
  const lp = { who: R("who", "loop"), copy: R("copy", "loop") }; // 0.52 1.57
  const T = (from: string) => (t: number) => t + c(from); // act time → continuous field spin across specs
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return [
    // q1 · SLAM: field blooms (rings) at 0; links draw into "25" counting on "twenty-five"; "legends" on "famous"; 3 receipts fan in on "investors"
    { at: 0, native: true, el: (t) => <Bloom25 t={t} T={T("q1")(t)} bCnt={q1.cnt} bFam={q1.fam} bInv={q1.inv} /> },
    // q2 · DATA: 40 quarter arcs sweep to "years"; receipts fan out of every node from "filing"; "10" on "ten"
    { at: c("q2"), native: true, el: (t) => <Filings40 t={t} T={T("q2")(t)} bFiling={q2.filing} bTen={q2.ten} bYears={q2.years} /> },
    // q3 · PILL UP: 25 links converge into a mint dot; "All 25 14.7%" bar on "all"; S&P 13.7% dims + "+1.0 pt / yr" on "beat"
    { at: c("q3"), native: true, el: (t) => <AllBeat t={t} T={T("q3")(t)} bAll={q3.all} bBeat={q3.beat} /> },
    // q4 · PILL DOWN: 5 nodes pulled out on "five"; "5 best" pill; coral copy line + "8.4%" slam on "lost" under S&P "11.4%"
    { at: c("q4"), native: true, el: (t) => <Top5Lost t={t} T={T("q4")(t)} bFive={q4.five} bBest={q4.best} bLost={q4.lost} /> },
    // q5 · VERDICT: Buffett badge on "warren"; copy "11.2%" on "made"; "<" on "less"; Berkshire + own "12.7%" on "owning"
    { at: c("q5"), native: true, el: (t) => <CopyVsOwn t={t} T={T("q5")(t)} bWarren={q5.warren} bMade={q5.made} bLess={q5.less} bOwn={q5.own} /> },
    // q6 · REVEAL: one node glows mint "1 of 25" on "one"; stair climbs on "kept"
    { at: c("q6"), native: true, el: (t) => <OneWins t={t} T={T("q6")(t)} bOne={q6.one} bKept={q6.kept} /> },
    // q7 · CRASH: node → dashed coral ring at 0 (shake); receipt link breaks + fades from "telling" to "owns"; "?" on "anyone"
    { at: c("q7"), native: true, el: (t) => <Stopped t={t} T={T("q7")(t)} bTell={q7.tell} bAny={q7.any} bOwns={q7.owns} /> },
    // o1 · promises land; coin flips + focus #1 + hit on "luck"
    { at: c("o1"), native: true, el: (t) => <><Promises4 t={t} on={[0, 0.12, 0.24, 0.36]} focus={t > o1.luck - 0.3 ? 0 : undefined} /><P1Coin t={t} bLuck={o1.luck} /><PromiseHit t={t} i={0} at={o1.luck} /></> },
    // o2 · fee trap: "14.7%" mint on "winning" flips to "12.7%" coral on "losing"
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<FeeFlip t={t} bWin={o2.win} bLose={o2.lose} /><PromiseHit t={t} i={1} at={0} /><PromiseHit t={t} i={1} at={o2.lose} /></> },
    // o3 · one kept winning + hit on "winning"
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={0} /><PromiseHit t={t} i={2} at={o3.win} /></> },
    // o4 · PLUG clicks at 0.22; mint line on "option"; </> struck on "code"
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={o4.run} bCode={o4.code} /> },
    // loop · RISER: field + big "?" on "who"; links converge on "copy"
    { at: c("loop"), native: true, el: (t) => <WhoCopy t={t} T={T("loop")(t)} bWho={lp.who} bCopy={lp.copy} /> },
  ];
} };
