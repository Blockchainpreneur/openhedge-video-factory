import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { PromiseHit } from "../../gpt7/figs/01";
import { Plug } from "../../exits1/figs/01";
import { Orbit100, Ledger, Copy01, Insider01, Rank01, RankFlip, PlanQ } from "../figs/01";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["01_cold"].words;
// 01_cold — cues q1 q2 q3 q4 q5 q6 o1 o2 o3 o4 loop (dur 28.8 s). A change every ~1 s; SFX: q1 boom, q4 cash, q5 crash, q6 riser, o4 plug.
const ID = "01_cold";
export const W01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  // all word times resolved here (never inside el)
  const q1 = { best: R("best", "q1"), hl: R("hyperliquid", "q1"), cnt: R("eight", "q1"), land: R("million", "q1"), six: R("six", "q1") }; // 0.52 1.50 2.73 3.81 5.01
  const q2 = { trade: R("trade", "q2"), pub: R("public", "q2") }; // 0.29 1.04
  const q3 = { sim: R("simulated", "q3"), copy: R("copying", "q3") }; // 0.60 1.05
  const q4 = { ins: R("insider", "q4"), cnt: R("hundred", "q4"), land: R("million", "q4"), crash: R("crash", "q4") }; // 0.74 1.90 2.91 3.66
  const q5 = { field: R("forty-four", "q5"), land: R("wallets", "q5"), he: R("hes", "q5"), num: R("number", "q5"), one: R("one", "q5") }; // 0.45 1.64 2.29 2.84 3.21
  const q6 = { bottom: R("bottom", "q6") }; // 0.56
  const o1 = { ins: R("insiders", "o1"), acct: R("account", "o1") }; // 0.60 1.35
  const o4 = { run: R("option", "o4"), code: R("code", "o4") }; // 0.97 2.46
  const lp = { q: R("first", "loop"), plan: R("plan", "loop") }; // 0.48 1.04
  const P4 = (f: number) => (t: number) => <Promises4 t={t + 2} on={[0, 0, 0, 0]} focus={f} />;
  return [
    // q1 · BOOM: 100 nodes ("100"), gold wave "best", logo "Hyperliquid", counter from "eight" → $810,000,000 on "million", 6 arcs + "6 months" on "six"
    { at: 0, native: true, el: (t) => <Orbit100 t={t} bBest={q1.best} bHL={q1.hl} bCnt={q1.cnt} bLand={q1.land} bSix={q1.six} /> },
    // q2 · the public ledger floods in; "every trade" label; scan + "public · on-chain" pill on "public"
    { at: c("q2"), native: true, el: (t) => <Ledger t={t} bTrade={q2.trade} bPub={q2.pub} /> },
    // q3 · whale draws; lattice + "simulation" on "simulated"; copier draws on "copying"
    { at: c("q3"), native: true, el: (t) => <Copy01 t={t} bSim={q3.sim} bCopy={q3.copy} /> },
    // q4 · CASH: 10/10 ring at 0; "insider" pill + 0xb317…83ae; $192M counts from "hundred" and lands on "million" + CoinDesk; crash + mirror on "crash"
    { at: c("q4"), native: true, el: (t) => <Insider01 t={t} bIns={q4.ins} bCnt={q4.cnt} bLand={q4.land} bCrash={q4.crash} /> },
    // q5 · CRASH: cliff falls at 0; field + 44,381 from "forty-four" landing on "wallets"; dot travels on "he's"; "#1" on "number"; rings on "one"
    { at: c("q5"), native: true, el: (t) => <Rank01 t={t} bField={q5.field} bLand={q5.land} bHe={q5.he} bNum={q5.num} bOne={q5.one} /> },
    // q6 · RISER: rank axis spins 180°, "#1" turns coral at the bottom; "from the bottom" pill on "bottom"
    { at: c("q6"), native: true, el: (t) => <RankFlip t={t} bBottom={q6.bottom} /> },
    // o1 · the four promises land; focus #1 on "insider's"; ring hit on "account"
    { at: c("o1"), native: true, el: (t) => { const f = o1.ins; return <><Promises4 t={t} on={[0, 0.15, 0.3, 0.45]} focus={t > f ? 0 : undefined} /><PromiseHit t={t} i={0} at={o1.acct} /></>; } },
    // o2 · promise #2 (the copy test)
    { at: c("o2"), native: true, el: (t) => <>{P4(1)(t)}<PromiseHit t={t} i={1} at={0} /></> },
    // o3 · promise #3 (the speed test)
    { at: c("o3"), native: true, el: (t) => <>{P4(2)(t)}<PromiseHit t={t} i={2} at={0} /></> },
    // o4 · PLUG clicks at 0.22; a mint line runs on "option"; </> struck on "code"
    { at: c("o4"), native: true, el: (t) => <Plug t={t} click={0.22} bRun={o4.run} bCode={o4.code} /> },
    // loop · the plan: radar "find" → "copy"; "?" on "first"; arrow on "plan"
    { at: c("loop"), native: true, el: (t) => <PlanQ t={t} bQ={lp.q} bPlan={lp.plan} /> },
  ];
} };
