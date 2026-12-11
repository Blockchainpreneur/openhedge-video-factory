import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Head05, Floor05, Cmp05, Gfc05, Cost05, Joke05, Head05b, Build05, Cndr05, Since05, Fly05, Tier05, Greek05, Fast05 } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_insure"].words;
// 05_insure — Strategy 4, protective puts + Strategy 5, the iron condor (dur 80.3 s). SFX: n55 (crash), tier2 (stamp).
const ID = "05_insure";
export const O05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const P2 = (a: number, b: number): [number, number] => [a, b];
  const hd = R("protective", "s4");
  const I = "ins";
  const fl = { own: R("own", I), month: R("month", I), ins: R("insurance", I), put: R("put", I), five: R("five", I) };
  const N = "n79";
  const cm = { o1: P2(0, R("nine", N)), year: R("nineteen", N), o2: P2(c("n113") - c(N), R("three", N)) };
  const G = "gfc";
  const gf = { b07: R("seven", G), b09: R("nine", G), p1: P2(R("lost", G), R("five", G)), crash: c("n55") - c(G), p2: P2(c("n55") - c(G), R("fifty-five", G)), works: R("works", G) };
  const K = "cost";
  const co = { costs: R("costs", K), crash: R("crash", K), b37: P2(R("over", K), R("thirty-seven", K)), prem: R("premiums", K), more: R("more", K) };
  const jk = R("responsible", "joke");
  const hd5 = R("condor", "s5");
  const S = "side";
  const bu = { side: R("sideways", S), put: R("put", S), call: R("call", S), buy: R("buy", S), cap: R("cap", S) };
  const nd = { o1: P2(R("index", "cndr"), R("four", "cndr")), year: R("nineteen", "cndr") };
  const Z = "since";
  const si = { year: R("two", Z), o1: P2(R("seven", Z), R("nine", Z)), bills: c("bills") - c(Z), o2: P2(R("made", Z), R("six", Z)) };
  const fy = { fly: R("butterfly", "fly"), p: P2(R("lost", "fly"), R("two", "fly", wt("point", c("fly")))) };
  const t2 = { worse: R("worse", "tier2"), sav: R("savings", "tier2") };
  const J = "joke2";
  const gr = { mon: R("monitors", J), pay: R("payoff", J), table: R("table", J), bank: R("bank", J) };
  const fa = { faster: R("faster", "fast"), die: R("die", "fast"), q: c("hook") - c("fast") };
  return [
    // s4 · "STRATEGY 4 OF 8 · Protective puts" + the floor payoff drawing on "protective"
    { at: 0, native: true, el: (t) => <Head05 t={t} bProt={hd} /> },
    // ins/five · the market line; every month; insurance → the floor; price vs put strikes; "5%" slams on "five"
    { at: c(I), native: true, el: (t) => <Floor05 t={t} bOwn={fl.own} bMonth={fl.month} bIns={fl.ins} bPut={fl.put} bFive={fl.five} /> },
    // n79/n113 · 7.9% / yr on "nine" vs 11.3 on "three", since 1989
    { at: c(N), native: true, el: (t) => <Cmp05 t={t} o1={cm.o1} bYear={cm.year} o2={cm.o2} /> },
    // gfc/n415/n55/works · 2007 peak → 2009 low; −41.5% on "five"; CRASH at n55: S&P bar −55.3% lands on "fifty-five"; the floor glows + check on "works"
    { at: c(G), native: true, el: (t) => <Gfc05 t={t} b07={gf.b07} b09={gf.b09} p1={gf.p1} bCrash={gf.crash} p2={gf.p2} bWorks={gf.works} /> },
    // cost/n37 · 444 monthly premium ticks filling a 37-year ring; crash or no crash; "37" on "thirty-seven"; premiums > crashes saved
    { at: c(K), native: true, el: (t) => <Cost05 t={t} bCosts={co.costs} bCrash={co.crash} b37={co.b37} bPrem={co.prem} bMore={co.more} /> },
    // joke · 7.9 vs 11.3 fully drawn; "most responsible loss"
    { at: c("joke"), native: true, el: (t) => <Joke05 t={t} bResp={jk} /> },
    // s5 · "STRATEGY 5 OF 8 · Iron condor" + the table payoff drawing on "condor"
    { at: c("s5"), native: true, el: (t) => <Head05b t={t} bCondor={hd5} /> },
    // side/shape/wings · sideways price dot; sell put / sell call kinks; buy wings; loss capped
    { at: c(S), native: true, el: (t) => <Build05 t={t} bSide={bu.side} bPut={bu.put} bCall={bu.call} bBuy={bu.buy} bCap={bu.cap} /> },
    // cndr · CBOE condor index 5.4% / yr on "four" vs 11.3, since 1989
    { at: c("cndr"), native: true, el: (t) => <Cndr05 t={t} o1={nd.o1} bYear={nd.year} /> },
    // since/bills · since 2007: 0.9% on "nine" vs 11.0; axis zooms; T-bills 1.6% dashed above on "six"
    { at: c(Z), native: true, el: (t) => <Since05 t={t} bYear={si.year} o1={si.o1} bBills={si.bills} o2={si.o2} /> },
    // fly/neg · iron butterfly payoff; −2.2% / yr on the second "two"
    { at: c("fly"), native: true, el: (t) => <Fly05 t={t} bFly={fy.fly} p={fy.p} /> },
    // tier2 · STAMP: "NEW TIER" seal on rail 2 at the cue; chip 5 → tier 1; chips 6, 7 → "worse than a savings account"
    { at: c("tier2"), native: true, el: (t) => <Tier05 t={t} bWorse={t2.worse} bSav={t2.sav} /> },
    // joke2 · θ Δ Γ ν orbit; two monitors; the condor "table"; T-bills 1.6% > condor 0.9% on "bank"
    { at: c(J), native: true, el: (t) => <Greek05 t={t} bMon={gr.mon} bPay={gr.pay} bTable={gr.table} bBank={gr.bank} /> },
    // fast/hook · clock spins faster; DayDecay to 4 pm on "die"; "?"
    { at: c("fast"), native: true, el: (t) => <Fast05 t={t} bFaster={fa.faster} bDie={fa.die} bQ={fa.q} /> },
  ];
} };
