import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder, QMark } from "../story";
import { Rule05, Oil05, Kids05, June05, Flip05, Oct05, One05, Chat05, Species05, Tree05, Gene05, Line05 } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_richest"].words;
// 05_richest — Round 2, survival of the richest (dur 76.7 s). SFX: covid (crash), chat (ding), why (riser).
const ID = "05_richest";
export const B05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const ru = { money: R("money", "rule"), live: R("live", "rule"), all: R("all", "rule") };
  const O = "covid";
  const oi = { covid: R("covid", O), oil: c("oil") - c(O), f45: R("forty-five", O), f20: R("twenty", O, c("oil")), short: R("short", O, c("short")), rich: R("rich", O, c("short")) };
  const ki = { rich: R("rich", "kids"), kids: R("children", "kids") };
  const ju = { june: R("june", "june"), nine: R("nine", "june"), ten: R("ten", "june"), short: R("short", "june") };
  const F = "flip";
  const fl = { rec: R("recovered", F), evo: R("evolution", F), learn: R("learn", F, c("learn")), flip: R("flipped", F) };
  const oc = { oct: R("october", "oct"), cnt: R("more", "oct"), land: R("percent", "oct"), long: R("long", "oct") };
  const on = { mil: R("million", "one"), mkt: R("market", "one"), dir: R("direction", "one") };
  const ch = { port: R("portfolio", "chat"), group: R("group", "chat") };
  const S = "conv";
  const sp = { y23: R("twenty-three", S), mind: R("mind", S), ndq: c("ndq") - c(S), y24: R("twenty-four", S), tenN: R("ten", S, c("ndq")), nasdaq: R("nasdaq", S),
    gold: c("gold") - c(S), y25: R("twenty-five", S, c("gold")), tenG: R("ten", S, c("gold")), goldW: R("gold", S, c("gold")) };
  const T = "tree";
  const tr = { shrank: R("shrank", T), mil: R("million", T, c("found")), founders: R("founders", T, c("found")), jan: R("january", T, c("f22")), c1: R("descend", T, c("f22")),
    l1: R("twenty-seven", T, c("f22")), end: R("twenty-five", T, c("f25")), c2: R("from", T, c("f25")), l2: R("forty-two", T, c("f25")) };
  const ge = { gene: R("gene", "gene"), pool: R("pool", "gene"), fam: R("family", "gene", c("reunion")), reu: R("reunion", "gene", c("reunion")), perm: R("permissions", "gene") };
  const L = "line";
  const li = { money: R("money", L), up: R("up", L), rising: R("rising", L, c("proof")), proves: R("proves", L), nothing: R("nothing", L) };
  return [
    // r · Ladder, round 2 lit
    { at: 0, native: true, el: (t) => <Ladder t={t} step={2} /> },
    // rule · "most $ survives"; top 10% mint on "money", worst half coral on "live"; ring closes on "all"
    { at: c("rule"), native: true, el: (t) => <Rule05 t={t} bMoney={ru.money} bLive={ru.live} bAll={ru.all} /> },
    // covid → short · CRASH at the cue (coral shock at Mar 2020); "Covid"; oil $45 → $20; mirrored mint "short oil"; rings on "rich"
    { at: c(O), native: true, el: (t) => <Oil05 t={t} bCovid={oi.covid} bOil={oi.oil} b45={oi.f45} b20={oi.f20} bShort={oi.short} bRich={oi.rich} /> },
    // kids · binary family fan grows on "rich" / "children"
    { at: c("kids"), native: true, el: (t) => <Kids05 t={t} bRich={ki.rich} bKids={ki.kids} /> },
    // june · swarm turns coral; "Jun 2020"; "9 of 10" on "nine" (89.6%); "short oil"
    { at: c("june"), native: true, el: (t) => <June05 t={t} bJune={ju.june} bNine={ju.nine} bTen={ju.ten} bShort={ju.short} /> },
    // flip · oil recovers; "learn" struck; swarm flips coral → mint on "flipped"
    { at: c(F), native: true, el: (t) => <Flip05 t={t} bRec={fl.rec} bEvo={fl.evo} bLearn={fl.learn} bFlip={fl.flip} /> },
    // oct · "Oct 2021"; "> 90%" lands on "percent" (90.8%); "long oil"
    { at: c("oct"), native: true, el: (t) => <Oct05 t={t} bOct={oc.oct} bCnt={oc.cnt} bLand={oc.land} bLong={oc.long} /> },
    // one · vector lattice: 1,000,000 on "million"; one colour on "market"; one direction on "direction"
    { at: c("one"), native: true, el: (t) => <One05 t={t} bMil={on.mil} bMkt={on.mkt} bDir={on.dir} /> },
    // chat · DING: speech-bubble of dots pops at the cue; "portfolio" struck; "group chat"
    { at: c("chat"), native: true, el: (t) => <Chat05 t={t} bPort={ch.port} bGroup={ch.group} /> },
    // conv/ndq/gold · species migrate: mixed 2023 → Nasdaq 9 of 10 (2024, 90.7%) → gold 9 of 10 (end 2025)
    { at: c(S), native: true, el: (t) => <Species05 t={t} bY23={sp.y23} bMind={sp.mind} bNdq={sp.ndq} bY24={sp.y24} bTenN={sp.tenN} bNasdaq={sp.nasdaq} bGold={sp.gold} bY25={sp.y25} bTenG={sp.tenG} bGoldW={sp.goldW} /> },
    // tree/found/f22/f25 · family tree; 1,000,000 on "million" → 6,627 on "twenty-seven" (Jan 2022) → 1,842 on "forty-two" (end 2025)
    { at: c(T), native: true, el: (t) => <Tree05 t={t} bShrank={tr.shrank} bMil={tr.mil} bFounders={tr.founders} bJan={tr.jan} bC1={tr.c1} bL1={tr.l1} bEnd={tr.end} bC2={tr.c2} bL2={tr.l2} /> },
    // gene/reunion · 1,842 ring; "gene pool" struck; family clusters + "family reunion"; "trading ✓"
    { at: c("gene"), native: true, el: (t) => <Gene05 t={t} bGene={ge.gene} bPool={ge.pool} bFam={ge.fam} bReu={ge.reu} bPerm={ge.perm} /> },
    // line/proof · rising mint line; "≠ proof" strike on "proves"; dims on "nothing"
    { at: c(L), native: true, el: (t) => <Line05 t={t} bMoney={li.money} bUp={li.up} bRising={li.rising} bProves={li.proves} bNothing={li.nothing} /> },
    // why · RISER: "?"
    { at: c("why"), native: true, el: (t) => <QMark t={t} /> },
  ];
} };
