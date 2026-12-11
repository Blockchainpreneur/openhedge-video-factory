import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { Random04, Hist04, Eight04, Jan04, Prices04, Bonds04, Comb04, Four04, Broker04, Feeds04, Can04 } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_zero"].words;
// 04_zero — Round 1, generation zero (dur 49.8 s). SFX: ans (boom), broker (cash).
const ID = "04_zero";
export const B04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const dn = { mil: R("million", "dna"), rand: R("random", "dna") };
  const G = "guess";
  const hi = { how: R("how", G), ans: c("ans") - c(G), land: R("twenty-seven", G, c("ans")), before: c("before") - c(G), m41: c("m41") - c(G), m41l: R("forty-one", G, c("m41")),
    nothing: R("nothing", G, c("nothing")), fees: c("fees") - c(G), feesW: R("fees", G, c("fees")) };
  const ei = { one: R("one", "eight"), eight: R("eight", "eight", wt("in", c("eight"))), profit: R("profit", "eight") };
  const ja = { cnt: R("eight", "jan"), land: R("seventy", "jan"), surv: R("survive", "jan"), jan: R("january", "jan") };
  const pr = { lost: R("lost", "prices"), nothing: R("nothing", "prices") };
  const bo = { land: R("percent", "bonds"), bonds: R("bonds", "bonds", wt("traded", c("bonds"))), fx: R("currencies", "bonds") };
  const th = { thou: R("thousand", "thou"), month: R("month", "thou") };
  const fo = { bank: R("bankrupted", "four"), four: R("four", "four", wt("in", wt("bankrupted", c("four")))), weeks: R("weeks", "four") };
  const br = { broker: R("brokers", "broker"), bonus: R("bonus", "broker") };
  const fd = R("feeds", "hook");
  const cn = { rich: R("rich", "can"), q: R("survive", "can") - 0.4 };
  return [
    // r · Ladder, round 1 lit
    { at: 0, native: true, el: (t) => <Ladder t={t} step={1} /> },
    // dna · random-colour swarm; 1,000,000 on "million"; flicker + "random DNA" on "random"
    { at: c("dna"), native: true, el: (t) => <Random04 t={t} bMil={dn.mil} bRand={dn.rand} /> },
    // guess→fees · "?" over an empty $/year axis; ans BOOM: histogram + −$32,227 lands on "twenty-seven"; before-cost curve; −$41 on "forty-one"; ≈$0 on "nothing"; fees bracket
    { at: c(G), native: true, el: (t) => <Hist04 t={t} bHow={hi.how} bAns={hi.ans} bLand={hi.land} bBefore={hi.before} bM41={hi.m41} bM41Land={hi.m41l} bNothing={hi.nothing} bFees={hi.fees} bFeesW={hi.feesW} /> },
    // eight · 8 dots; "1 in 8" on "eight"; "profit"
    { at: c("eight"), native: true, el: (t) => <Eight04 t={t} bOne={ei.one} bEight={ei.eight} bProfit={ei.profit} /> },
    // jan · January ring; 8,870 lands on "seventy"; coral dots fall on "survive"; Jan 2020 on "january"
    { at: c("jan"), native: true, el: (t) => <Jan04 t={t} bCnt={ja.cnt} bLand={ja.land} bSurv={ja.surv} bJan={ja.jan} /> },
    // prices · costs bar grows on "lost", prices ≈ $0 on "nothing"
    { at: c("prices"), native: true, el: (t) => <Prices04 t={t} bLost={pr.lost} bNothing={pr.nothing} /> },
    // bonds · 98.5% lands on "percent"; bonds / currencies pills
    { at: c("bonds"), native: true, el: (t) => <Bonds04 t={t} bLand={bo.land} bBonds={bo.bonds} bFx={bo.fx} /> },
    // thou · ~1,000 trade ticks filling 1 month
    { at: c("thou"), native: true, el: (t) => <Comb04 t={t} bThou={th.thou} bMonth={th.month} /> },
    // four · 4-week ring closes, account shrinks; "4" on "four", "weeks"
    { at: c("four"), native: true, el: (t) => <Four04 t={t} bBank={fo.bank} bFour={fo.four} bWeeks={fo.weeks} /> },
    // broker · CASH: gold ring fills at the cue; "broker" pill; "+ bonus"
    { at: c("broker"), native: true, el: (t) => <Broker04 t={t} bBroker={br.broker} bBonus={br.bonus} /> },
    // hook · random swarm feeds the broker
    { at: c("hook"), native: true, el: (t) => <Feeds04 t={t} bFeeds={fd} /> },
    // can · reseed; elite mint on "rich"; "?"
    { at: c("can"), native: true, el: (t) => <Can04 t={t} bRich={cn.rich} bQ={cn.q} /> },
  ];
} };
