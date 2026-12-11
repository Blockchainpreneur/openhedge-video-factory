import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { LogoAt, PersonBadge } from "../../gpt2/media";
import { Top100, Asym } from "../../exits1/figs/09";
import { Plug } from "../../exits1/figs/01";
import { Rings } from "../../orb2/figs/01";
import { Svg, POS } from "../motifs";
import { Birth09, Never09, Rule09, Week09, Backtest09, Surv09, Breed09, Picked09, Overfit09, Live09, Total09, Coin09, Sample09, Agent09, Hook09 } from "../figs/09";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_champion"].words;
// 09_champion — Round 5, the champion + mid CTA (dur 98.9 s). SFX: m38 (cash), total (crash), flip (flip), plug (plug).
const ID = "09_champion";
export const B09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const br = [R("last", "born"), R("december", "born"), R("twenty-five", "born")]; // 1.04 2.24 3.14
  const nv = [R("zero", "never"), R("live", "never")]; // 0 .52
  const RU = "rule";
  const ru = [R("nasdaq", RU, "std"), R("drops", RU, "std"), R("standard", RU, "std"), R("two-hour", RU, "std"), c("b32") - c(RU), R("thirty-two-hour", RU, "b32"), R("average", RU, "b32")]; // 1.39 2.17 2.77 4.27 5.53 6.28 7.11
  const TH = "thu";
  const wk = [R("never", TH), R("thursday", TH), c("h16") - c(TH), R("sixteen", TH, "h16"), c("why") - c(TH), R("thursdays", TH, "why")]; // .30 .90 1.87 2.40 3.89 5.31
  const BT = "bt";
  const bt = [R("backtest", BT), R("twenty-five", BT), c("m38") - c(BT), c("tw") - c(BT), R("one", BT, "tw"), R("eighty-three", BT, "tw")]; // .37 1.27 2.51 5.83 6.80 8.30
  const sb = [R("survivorship", "sb"), R("bias", "sb"), R("purest", "sb")]; // .86 1.68 2.39
  const bd = [R("thirty-seven", "breed"), R("million", "breed"), R("one", "breed"), R("brilliant", "breed")]; // .37 1.20 2.24 3.66
  const pk = [R("picked", "picked")]; // .63
  const lp = [R("name", "lp"), R("backtest", "lp")]; // 1.35 2.39
  const LV = "live";
  const lv = [R("live", LV), c("mar") - c(LV), R("minus", LV, "mar"), c("apr") - c(LV), R("plus", LV, "apr"), R("may", LV, "may"), R("june", LV, "may"), R("july", LV, "may")]; // 1.19 1.72 2.54 5.46 6.20 10.39 10.76 11.73
  const TO = "total";
  const to = [R("minus", TO), c("twin") - c(TO), R("two", TO, "twin"), R("first", TO, "gold"), R("gold", TO, "gold"), R("six", TO, "gold")]; // .97 4.41 5.31 8.07 9.12 10.24
  const CO = "coin";
  const co = [R("wins", CO), R("loses", CO), c("flip") - c(CO), R("science", CO, "flip"), R("nice", CO, "flip")]; // 1.01 1.72 2.59 4.19 6.17
  const BR = "bridge";
  const sm = [R("anecdote", BR), R("hundred", BR, "sample"), R("sample", BR, "sample")]; // 1.27 2.40 3.37
  const AG = "agent";
  const ag = [R("agent", AG), R("founded", AG), R("follow", AG), R("star", AG)]; // .50 2.49 3.64 4.65
  const ohAt = R("openhedge", AG); // 1.02
  const fu = R("hundred", "funds"); // 1.54
  const fl = wt("filters", c("funds")); // 89.97 — the sieve starts on "filters"
  const asym = wt("asymmetric", c("asym")) - fl; // 2.15
  const P = "plug";
  const pl = { code: R("code", P), run: R("anything", P) }; // .45 1.01
  const plugW = wt("plug", c(P) + 1) - c(P); // the spoken "plug" (95.37), not the cue
  const hk = [R("skill", "hook")]; // .97
  const OH = (t: number) => <LogoAt slug="openhedge" t={t} at={-1} x={1590} y={100} h={50} />;
  return [
    // r · Ladder, round 5 (the champion) lit
    { at: 0, native: true, el: (t) => <Ladder t={t} step={5} /> },
    // born · coalescent family tree; gold lineage + crown on "last"; "Dec 2025" on "december"; pulse on "twenty-five"
    { at: c("born"), native: true, el: (t) => <Birth09 t={t} b={br} /> },
    // never · crown + empty 9-month ring; "0" on "zero"; "live months" on "live"
    { at: c("never"), native: true, el: (t) => <Never09 t={t} b={nv} /> },
    // rule/std/b32 · Nasdaq logo on "Nasdaq"; price drops on "drops"; −2σ band on "standard"; 2-h avg on "two-hour"; 32-h avg on b32; BUY on "average."
    { at: c(RU), native: true, el: (t) => <><Rule09 t={t} b={ru} /><LogoAt slug="nasdaq" t={t} at={ru[0]} x={330} y={190} h={58} /></> },
    // thu/h16/why · week ring, Thursday struck on "Thursday"; 16-h clock arc on "sixteen"; "?" on "Nobody"; pulse on "Thursdays"
    { at: c(TH), native: true, el: (t) => <Week09 t={t} b={wk} /> },
    // bt/m38/tw · CASH: $38,988 slams on the cue; twin fades in on "twin", $1,483 on "one"; gap bracket on "eighty-three"
    { at: c(BT), native: true, el: (t) => <Backtest09 t={t} b={bt} /> },
    // sb · fan of curves; all but one die on "survivorship"; pill on "bias"; rings on "purest"
    { at: c("sb"), native: true, el: (t) => <Surv09 t={t} b={sb} /> },
    // breed · swarm; 37,000,000 lands on "million"; gold dot + crown on "one"; rays on "brilliant"
    { at: c("breed"), native: true, el: (t) => <Breed09 t={t} b={bd} /> },
    // picked · the crown on the bracket of its own 2020–2025 data; loop + "same data" on "picked"
    { at: c("picked"), native: true, el: (t) => <Picked09 t={t} b={pk} /> },
    // lp · López de Prado badge + best-of-N trials curve on "name"; "backtest overfitting" on "backtest"
    { at: c("lp"), native: true, el: (t) => <><Overfit09 t={t} b={lp} /><PersonBadge slug="marcos-lopez-de-prado" name="Marcos López de Prado" t={t} at={0} x={540} y={400} r={190} /></> },
    // live/mar/apr/may · "live" on "live"; Mar −$4,406 on "minus"; Apr +$4,976 on "plus"; May/Jun/Jul coral bars on each month
    { at: c(LV), native: true, el: (t) => <Live09 t={t} b={lv} /> },
    // total/twin/gold · CRASH: crown tips coral on the cue; −$3,335 on "minus"; twin +$2,093 on "two"; run-1 gold crown on "gold", +$6,557 on "six"
    { at: c(TO), native: true, el: (t) => <Total09 t={t} b={to} /> },
    // coin/flip · coin of two crowns: "wins" / "loses"; FLIP: fast spin on the cue; "≠ science"; suit lapels on "nice"
    { at: c(CO), native: true, el: (t) => <Coin09 t={t} b={co} /> },
    // bridge/sample · 1 gold dot "anecdote"; 10×10 lattice + "100" on "hundred"; "= sample" on "sample"
    { at: c(BR), native: true, el: (t) => <Sample09 t={t} b={sm} /> },
    // agent · mid CTA: OpenHedge logo ALONE on "OpenHedge" + agent orbit; "founder"; one star appears on "follow", struck on "star"
    { at: c(AG), native: true, el: (t) => <><Agent09 t={t} b={ag} /><LogoAt slug="openhedge" t={t} at={ohAt} x={860} y={300} h={80} /></> },
    // funds · 100 dots = top 100 hedge funds (no fund logos), "100" lands on "hundred"
    { at: c("funds"), native: true, el: (t) => <><Top100 t={t} b={[fu]} />{OH(t)}</> },
    // filters/asym · sieve on "filters"; convex payoff + "asymmetric" on "asymmetric"
    { at: fl, native: true, el: (t) => <><Asym t={t} b={[asym]} />{OH(t)}</> },
    // plug · PLUG: clicks right on the cue; "</>" struck on "code"; line runs on "anything"; second pulse on "plug"
    { at: c(P), native: true, el: (t) => <><Plug t={t} click={0.18} bRun={pl.run} bCode={pl.code} /><Svg><Rings x={1060} y={440} t={t} at={plugW} c={POS} R={380} n={3} /></Svg>{OH(t)}</> },
    // hook · "?" over the dim swarm; the elite flicker on "skill"
    { at: c("hook"), native: true, el: (t) => <Hook09 t={t} b={hk} /> },
  ];
} };
