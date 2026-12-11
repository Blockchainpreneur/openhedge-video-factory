// 05_luck — Rung 3: is it luck? (54 s). Cues: r gate twin coin unseen m368 fifty second pick nine rep verdict keep hook.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder5 } from "../story";
import { Gate, TwinShadow, Coins, Years, Month368, Fifty, Designs, Pick, NineTiles, Repeats, Verdict, Keep, StillPays } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_luck"].words;
const ID = "05_luck";
export const W05: Act = { id: ID, build: (c, dur) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const nxt = (from: string, to?: string) => (to ? c(to) : dur) - c(from);
  const g = { luck: R("luck", "gate"), nothing: R("nothing", "gate"), matter: R("matter", "gate"), exp: R("experiment", "gate"), checked: R("checked", "gate"), first: R("first", "gate") };
  const tw = { twin: R("twin", "twin"), end: nxt("twin", "coin") };
  const co = { coin: R("coin", "coin"), streak: R("streak", "coin"), twin: R("twin", "coin"), streak2: R("streak", "coin", c("coin") + 3), luck: R("luck", "coin"), produce: R("produce", "coin") };
  const un = { take: 0, unseen: R("unseen", "unseen"), y21: R("twenty-one", "unseen"), y25: R("twenty-five", "unseen") };
  const m = { bots: R("bots", "m368"), twin: R("twin", "m368"), count0: R("three", "m368"), land: R("dollars", "m368") + 0.05 };
  const fi = { odds: R("odds", "fifty"), luck: R("luck", "fifty"), one: R("one", "fifty"), fifty: R("fifty", "fifty") };
  const se = { second: R("second", "second"), two: R("two", "second") };
  const pk = { better: R("better", "pick"), two: R("two", "pick"), tries: R("tries", "pick"), fifty: R("fifty", "pick"), gen: R("generous", "pick") };
  const ni = { tw: R("twenty-six", "nine"), only: R("only", "nine"), nine: R("nine", "nine") };
  const rp = { rep: R("repeat", "rep"), agreed: R("agreed", "rep"), but: R("but", "rep"), same: R("same", "rep") };
  const vd = { edge: R("edge", "verdict"), probably: R("probably", "verdict"), prob2: R("probably", "verdict", c("verdict") + 1.9), real: R("real", "verdict"), smaller: R("smaller", "verdict"), fwd: R("forward", "verdict"), ruler: R("measured", "verdict"), shortW: R("short", "verdict") };
  const kp = { small: R("small", "keep"), edge: R("edge", "keep"), costs: R("costs", "keep"), bad: R("bad", "keep"), eat: R("eat", "keep") };
  const hk = { past: R("past", "hook"), patterns: R("patterns", "hook"), chase: R("chase", "hook"), pay: R("pay", "hook") };
  return [
    // r · TRANSITION: Ladder rung 3 of 5
    { at: 0, native: true, el: (t) => <Ladder5 t={t} step={3} /> },
    // gate · "luck?" ring; four figures slide behind on "matter"; radar sweep on "checked"; "checked first"
    { at: c("gate"), native: true, el: (t) => <Gate t={t} b={g} /> },
    // twin · the random twin shadow beside the bot
    { at: c("twin"), native: true, el: (t) => <TwinShadow t={t} b={tw} /> },
    // coin · coin rows; streak bracket on "streak"; twin row; ruler "how long luck can run"
    { at: c("coin"), native: true, el: (t) => <Coins t={t} b={co} /> },
    // unseen · 2021–2025 month strip builds year by year
    { at: c("unseen"), native: true, el: (t) => <Years t={t} b={un} /> },
    // m368 · counter lands on "sixty-eight"/"dollars" over the twin's zero line
    { at: c("m368"), native: true, el: (t) => <Month368 t={t} b={m} /> },
    // fifty · 50 dots, ONE lights gold on "one", "1 in 50" lands on "fifty"
    { at: c("fifty"), native: true, el: (t) => <Fifty t={t} b={fi} /> },
    // second · design 1 / design 2 (quoted)
    { at: c("second"), native: true, el: (t) => <Designs t={t} b={se} /> },
    // pick · two coins, the better picked; 1-in-50 wobbles on "generous"
    { at: c("pick"), native: true, el: (t) => <Pick t={t} b={pk} /> },
    // nine · 2026: nine tiles light up
    { at: c("nine"), native: true, el: (t) => <NineTiles t={t} b={ni} /> },
    // rep · four clusters agree; linked into one "same kind of test"
    { at: c("rep"), native: true, el: (t) => <Repeats t={t} b={rp} /> },
    // verdict · edge bar probably real / probably smaller; short ruler vs long ruler
    { at: c("verdict"), native: true, el: (t) => <Verdict t={t} b={vd} /> },
    // keep · thin edge bar eaten by coral arcs: costs, one bad year
    { at: c("keep"), native: true, el: (t) => <Keep t={t} b={kp} /> },
    // hook · "?" still pays? → next figure
    { at: c("hook"), native: true, el: (t) => <StillPays t={t} b={hk} /> },
  ];
} };
