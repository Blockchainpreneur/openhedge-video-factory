import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Svg } from "../motifs";
import { Steps, Precise, CookieSheet, Rank, Legs, CoilStudy, DayChart, Sell5, Manage, Risk, WinRate, RLadder, Momentum } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_rules"].words;
// 03_rules — cues: rules cookie sheet st1 top prior st2 side hl tight ma st3 or st4 adr st5 be ten risk win run mm up10 up20 above.
// Coil owns st1–st3; TrendHero (the hero) owns mm → above; the "?" lands at the end.
const ID = "03_rules";
export const Q03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const S = (k: number | ((t: number) => number)) => (t: number) => <Svg><Steps t={t} k={typeof k === "number" ? k : k(t)} /></Svg>;
  const cookie = c("cookie"), st1 = c("st1"), top = c("top"), st2 = c("st2"), or = c("or"), st4 = c("st4"), adr = c("adr"), st5 = c("st5"), be = c("be"), ten = c("ten"), mm = c("mm");
  const tighter2 = wt("tighter", wt("tighter", c("tight")) + 0.1);
  const A = (abs: number, base: number) => abs - base;
  return [
    // rules · five ruled lines on "rules"; the fine ruler + crosshair on "precise"
    { at: 0, native: true, el: (t) => <Precise t={t} bRules={R("rules", "rules")} bPrec={R("precise", "rules")} /> },
    // cookie + sheet · cookie slip on "fit"; "1 line" on "cookie"; the lattice on the sheet cue, filled on "spreadsheet"
    { at: cookie, native: true, el: (t) => <CookieSheet t={t} bFit={R("fit", "cookie")} bCookie={R("cookie", "cookie")} bSheet={c("sheet") - cookie} bFill={A(wt("spreadsheet", c("sheet")), cookie)} /> },
    // st1 + top · step 1; rim glows on "strongest"; outer 1 % on "one", 2 % on "two", "1–2%" on "percent"; 1/3/6-month arcs on their words
    { at: st1, native: true, el: (t) => <><Rank t={t} bStrong={R("strongest", "st1")} b1={A(wt("one", top), st1)} b2={A(wt("two", top), st1)} bPct={A(wt("percent", top), st1)}
      m1={A(wt("one", wt("over", top)), st1)} m3={A(wt("three", top), st1)} m6={A(wt("six", top), st1)} />{S(1)(t)}</> },
    // prior · +30 % / +50 % / +100 % legs on "thirty" / "fifty" / "hundred"
    { at: c("prior"), native: true, el: (t) => <><Legs t={t} b30={R("thirty", "prior")} b50={R("fifty", "prior")} b100={R("hundred", "prior")} />{S(1)(t)}</> },
    // st2 → ma · step 2: the coil draws on "calms"; bracket on the side cue ("2 months" on "months"); higher lows; guides on the tight cue,
    // rings on the second "tighter"; rising 10/20-day on "rising", labels on "ten" / "twenty-day"
    { at: st2, native: true, el: (t) => <><CoilStudy t={t} bCalm={R("calms", "st2")} bW={c("side") - st2} bM={A(wt("months", c("side")), st2)} bHL={c("hl") - st2}
      bT1={c("tight") - st2} bT2={tighter2 - st2} bMA={A(wt("rising", c("ma")), st2)} b10={A(wt("ten", c("ma")), st2)} b20={A(wt("twenty-day", c("ma")), st2)} />{S(2)(t)}</> },
    // st3 · step 3: the breakout leg fires on "breakout"
    { at: c("st3"), native: true, el: (t) => <><CoilStudy t={t} e0={1} bCalm={-10} bW={-10} bM={-10} bHL={-10} bT1={-10} bT2={-10} bMA={-10} b10={-10} b20={-10} brk={R("breakout", "st3")} />{S(3)(t)}</> },
    // or → adr · one trading day: OR high on "high", box on "first", BUY on "day", "opening range" on "opening"; step 4: stop on "stop",
    // low dot on "low"; stop bracket on the adr cue, daily-move bracket on "wider", "≤ avg daily range" on "daily"
    { at: or, native: true, el: (t) => <><DayChart t={t} bHigh={R("high", "or")} bBox={R("first", "or")} bBuy={R("day", "or")} bOR={R("opening", "or")} bSt4={st4 - or}
      bStop={A(wt("stop", st4), or)} bLow={A(wt("low", st4), or)} bAdr={adr - or} bWide={A(wt("wider", adr), or)} bMove={A(wt("daily", adr), or)} />{S((t) => (t < st4 - or ? 3 : 4))(t)}</> },
    // st5 · step 5: days 3…5 on "three"→"five"; "sell"; 1/3 on "third", 1/2 on "half"
    { at: st5, native: true, el: (t) => { const b3 = wt("three", st5); return <><Sell5 t={t} b3={b3 - st5} b5={wt("five", b3) - st5} bSell={R("sell", "st5")} bThird={R("third", "st5")} bHalf={R("half", "st5")} />{S(5)(t)}</>; } },
    // be + ten · stop → break-even on "break-even"; rides on "rides"; exit at the first close below the 10-day ("close"); label on "ten-day"
    { at: be, native: true, el: (t) => <><Manage t={t} bBE={R("break-even", "be")} bRides={A(wt("rides", ten), be)} bClose={A(wt("close", ten), be)} bTen={A(wt("ten-day", ten), be)} />{S(5)(t)}</> },
    // risk · a quarter of one 1 % tick on "quarter", the whole tick on "one"
    { at: c("risk"), native: true, el: (t) => <Risk t={t} bQ={R("quarter", "risk")} b1={R("one", "risk")} /> },
    // win · 25 % on "twenty-five", 30 % on "thirty", "enough"
    { at: c("win"), native: true, el: (t) => <WinRate t={t} b25={R("twenty-five", "win")} b30={R("thirty", "win")} bEnough={R("enough", "win")} /> },
    // run · 10 R on "ten", 20 R on "twenty", 1 R "risk"
    { at: c("run"), native: true, el: (t) => <RLadder t={t} b10={R("ten", "run")} b20={R("twenty", "run")} bRisk={R("risk", "run")} /> },
    // mm → above · TrendHero on "rule", shaded on "momentum"; QQQ on "Nasdaq's"; 10-day ↑ / 20-day ↑ on their "rising"; "?" then "10 > 20" on "above"
    { at: mm, native: true, el: (t) => <Momentum t={t} bRule={R("rule", "mm")} bMom={R("momentum", "mm")} bNdx={A(wt("nasdaq", c("up10")), mm)} bUp10={A(wt("rising", c("up10")), mm)}
      bUp20={A(wt("rising", c("up20")), mm)} bAbove={A(wt("above", c("above")), mm)} bQ={c("above") - mm + 0.3} /> },
  ];
} };
