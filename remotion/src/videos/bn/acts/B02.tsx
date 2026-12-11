import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Borrow02, Seat02, Claims02, Spiral02, Bet02, Turtles02, Arg02, ShellName02, M175, How02 } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_legend"].words;
// 02_legend — cues dennis seat left much m200 m350 none comp bet t23 money arg turtles m175 how. SFX: m350 cash, turtles whoosh.
const ID = "02_legend";
export const B02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const seat = c("seat"), much = c("much"), t23 = c("t23");
  return [
    // dennis · "1970s" on "nineteen", RD on "Richard", $1,600 counts on "borrowed" → lands on "dollars", family rings on "family"
    { at: 0, native: true, el: (t) => <Borrow02 t={t} bYr={R("nineteen", "dennis")} bYoung={R("young", "dennis")} bRD={R("richard", "dennis")} bBor={R("borrowed", "dennis")} bLand={R("dollars", "dennis")} bFam={R("family", "dennis")} /> },
    // seat → left · coral 75% on "twelve", seat token on "seat", Chicago pill, $400 mint on "four", price line on "trading"
    { at: seat, native: true, el: (t) => <Seat02 t={t} bTw={R("twelve", "seat")} bSeat={R("seat", "seat")} bChi={R("chicago", "seat")}
        bFour={wt("four", c("left")) - seat} bTrade={wt("trading", c("left")) - seat} /> },
    // much → none · "?" + fork on "depends", $200M on "two", $350M on "three" (CASH on m350), "no source found" on "primary"
    { at: much, native: true, el: (t) => <Claims02 t={t} bDep={R("depends", "much")} b200={wt("two", c("m200")) - much} b350={wt("three", c("m350")) - much} bNone={wt("primary", c("none")) - much} /> },
    // comp · log spiral; "legend" pill on "faster", account line on "accounts"
    { at: c("comp"), native: true, el: (t) => <Spiral02 t={t} bFast={R("faster", "comp")} bAcc={R("accounts", "comp")} /> },
    // bet · 1983 on "nineteen", bet ring on "bet", WE on "william", beam tips on "taught"
    { at: c("bet"), native: true, el: (t) => <Bet02 t={t} bYr={R("nineteen", "bet")} bBet={R("bet", "bet")} bWE={R("william", "bet")} bTaught={R("taught", "bet")} /> },
    // t23 → money · 23 cells on "twenty-three", 2 weeks on "two", his money on "money"
    { at: t23, native: true, el: (t) => <Turtles02 t={t} b23={R("twenty-three", "t23")} bWeeks={R("two", "t23")} bMoney={wt("money", c("money")) - t23} /> },
    // arg · the $ ring grows on "expensive", the speech ring on "argument"
    { at: c("arg"), native: true, el: (t) => <Arg02 t={t} bExp={R("expensive", "arg")} bArg={R("argument", "arg")} /> },
    // turtles · WHOOSH: shell + "the turtles"
    { at: c("turtles"), native: true, el: (t) => <ShellName02 t={t} bName={R("turtles", "turtles")} /> },
    // m175 · "reportedly" pill, count from "hundred" → lands on "seventy-five", five year arcs on "five"
    { at: c("m175"), native: true, el: (t) => <M175 t={t} bRep={R("reportedly", "m175")} bGo={R("hundred", "m175")} bLand={R("seventy-five", "m175") + 0.3} bFive={R("five", "m175")} /> },
    // how · "?" over a faint breakout chart; the band draws on "rules"
    { at: c("how"), native: true, el: (t) => <How02 t={t} bRules={R("rules", "how")} /> },
  ];
} };
