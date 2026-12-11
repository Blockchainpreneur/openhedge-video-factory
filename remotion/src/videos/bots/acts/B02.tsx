import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Evo, FisherFig, Built, Me, BotUnfold, Markets, CondRing, RealBot, FixSize } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_bot"].words;
// 02_bot — cues evo fisher fault built me bot rules dna mkt list cond ex rsi mon dir hold real r1…r4 poem size (dur 69.3 s). SFX: dna click.
const ID = "02_bot";
export const B02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  // all word times resolved here (never inside el); values = local s after the spec's cue
  const fi = { stat: R("statistics", "fisher"), gen: R("population", "fisher"), tech: R("technically", "fisher"), video: R("video", "fisher"), fault: R("fault", "fisher") }; // 2.91 4.93 7.02 8.07 8.97
  const bu = { eye: R("eyes", "built"), wing: R("wings", "built"), imm: R("immune", "built") }; // 0.97 1.61 2.47
  const me = { me: R("me", "me"), bar: R("bar", "me"), not: R("not", "me") }; // 0.68 1.76 2.14
  const bo = { bot: R("bot", "bot"), short: R("short", "bot"), dna: c("dna") - c("bot") }; // 0.97 2.92 4.26
  const L = (w: string) => wt(w, c("list")) - c("mkt");
  const mk = { ten: R("ten", "mkt"), fut: R("futures", "mkt"), cme: R("cme", "mkt"), // 1.12 1.34 3.44
    names: [L("nasdaq"), L("s"), L("dow"), L("russell"), L("two"), L("bonds"), L("oil"), L("gold"), L("euro"), L("yen")] }; // 4.63 5.68 7.25 8.07 8.82 9.42 10.16 10.84 11.66 12.33
  const K = (w: string, from: string) => wt(w, c(from)) - c("cond");
  const co = { three: K("three", "cond"), cnt: K("hundred", "cond"), land: K("thirty-six", "cond"), ex: K("above", "ex"), rsi: K("below", "rsi"), mon: K("monday", "mon"), // 0.57 2.64 3.08 4.39 7.00 8.85
    buy: K("buys", "dir"), sell: K("sells", "dir"), fif: K("fifteen", "hold"), day: K("day", "hold") }; // 10.74 11.42 14.18 15.75
  const Q = (w: string, from: string) => wt(w, c(from)) - c("real");
  const re = { buy: Q("buy", "r1"), ndq: Q("nasdaq", "r1"), c1: Q("twenty-eight", "r1"), c2: Q("four-hour", "r2"), c3: Q("sixteen-hour", "r3"), hold: Q("day", "r4"), // 1.53 1.83 4.49 6.43 8.79 11.00
    poem: Q("poetry", "poem"), rule: Q("rule", "poem") }; // 12.12 13.46
  const sz = { fix: R("fix", "size"), game: R("game", "size") }; // 0.26 1.57
  return [
    // evo · fan tree grows from one root; small "?"
    { at: 0, native: true, el: (t) => <Evo t={t} /> },
    // fisher · Ronald Fisher; Gaussian on "statistics", DNA helix on "population genetics"; dims on "technically", play ring on "video", "?" on "fault"
    { at: c("fisher"), native: true, el: (t) => <FisherFig t={t} bStat={fi.stat} bGen={fi.gen} bTech={fi.tech} bVideo={fi.video} bFault={fi.fault} /> },
    // built · eye on "eyes", wing fan on "wings", hex shield on "immune"
    { at: c("built"), native: true, el: (t) => <Built t={t} bEye={bu.eye} bWing={bu.wing} bImm={bu.imm} /> },
    // me · glyphs slide left; tiny dot "me"; gold bar arrives on "bar" and drops on "not that high"
    { at: c("me"), native: true, el: (t) => <Me t={t} bMe={me.me} bBar={me.bar} bNot={me.not} /> },
    // bot / rules / dna · one dot → 6 slots unfold on "short" → CLICK on "dna": all slots light + "DNA"
    { at: c("bot"), native: true, el: (t) => <BotUnfold t={t} bBot={bo.bot} bShort={bo.short} bDna={bo.dna} /> },
    // mkt / list · 10 nodes on "ten", CME Group on "cme", each market pill on its name
    { at: c("mkt"), native: true, el: (t) => <Markets t={t} bTen={mk.ten} bFut={mk.fut} bCme={mk.cme} bNames={mk.names} /> },
    // cond … hold · ≤ 3, 136 lands on "thirty-six"; IF/AND/AND pills; BUY / SELL arrows; HOLD dial 15 min → 1 day
    { at: c("cond"), native: true, el: (t) => <CondRing t={t} bThree={co.three} bCnt={co.cnt} bLand={co.land} bEx={co.ex} bRsi={co.rsi} bMon={co.mon} bBuy={co.buy} bSell={co.sell} bFif={co.fif} bDay={co.day} /> },
    // real … poem · the real bot fills slot by slot; "≠ poetry", "= rule"
    { at: c("real"), native: true, el: (t) => <RealBot t={t} bBuy={re.buy} bNdq={re.ndq} bC1={re.c1} bC2={re.c2} bC3={re.c3} bHold={re.hold} bPoem={re.poem} bRule={re.rule} /> },
    // size · loud vs quiet rings → equal on "game"
    { at: c("size"), native: true, el: (t) => <FixSize t={t} bFix={sz.fix} bGame={sz.game} /> },
  ];
} };
