import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Head03, Mech03, Idx03, Atm03, Qyld03, Guess03, Qqq03, Share03, Mail03, Covid03, Rent03, TierA03, Vs03, TierB03, Hook03 } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_calls"].words;
// 03_calls — Strategy 1, covered calls (dur 116.2 s). SFX: k93 (cash), top (ding).
const ID = "03_calls";
export const O03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const P2 = (a: number, b: number): [number, number] => [a, b];
  const hd = R("covered", "s1");
  const O = "own";
  const me = { stocks: R("stocks", O), month: R("month", O), call: R("call", O), nowhere: R("nowhere", O), premium: R("premium", O), rallies: R("rallies", O), strike: R("strike", O), rally: R("rally", O), buyer: R("buyer", O) };
  const I = "cboe";
  const ix = { real: R("real", I), two: R("two", I), o1: P2(R("price", I), R("one", I, wt("ten", c(I)))), year: R("nineteen", I), far: R("further", I), thirty: R("thirty", I),
    o2: P2(R("exercise", I), R("six", I, wt("ten", c("far")))) };
  const A = "atm";
  const at = { right: R("right", A), classic: R("classic", A), o1: P2(R("version", A), R("six", A)), year: R("two", A), o2: P2(c("sp11") - c(A), R("eleven", A)) };
  const Q = "qyld";
  const qy = { people: R("people", Q), q: R("q", Q), sells: R("sells", Q), ndq: R("nasdaq", Q), paid: R("paid", Q), p127: R("seven", Q), twelve: R("last", Q) };
  const gs = R("plain", "guess");
  const N = "n86";
  const qq = { q: P2(0, R("six", N)), fees: R("fees", N), n: P2(R("against", N), R("nineteen", N)), qqq: R("q", N), k10: P2(R("ten", N), R("dollars", N)),
    e1: P2(R("became", N), R("seventy-six", N)), k93: c("k93") - c(N), e2: P2(R("ninety-three", N), R("fifty-four", N)) };
  const S = "share";
  const sh = { p25: R("twenty-five", S), p18: P2(R("trades", S), R("twenty-eight", S)), paid: R("paying", S), p2854: R("fifty-four", S) };
  const M = "mail";
  const ma = { own: R("own", M), mailed: R("mailed", M), month: R("month", M), sav: R("savings", M), charges: R("charges", M), env: R("envelope", M) };
  const V = "covid";
  const cv = { y: R("twenty", V), f34: P2(R("fell", V), R("thirty-four", V)), cov: R("covered", V), whole: R("whole", V), f46: P2(R("jumped", V), R("forty-six", V)), six: R("six", V),
    f235: P2(R("index", V), R("five", V, c("n235"))) };
  const re = { house: R("house", "rent"), up: R("prices", "rent"), tenant: R("tenant", "rent"), last: R("last", "rent") };
  const ta = { top: c("top") - c("tier"), best: R("best", "tier") };
  const vs = { p106: R("six", "n106"), p113: R("three", "n106"), less: R("less", "n106") };
  const L = "almost";
  const tb = { almost: R("almost", L), classic: R("classic", L), q: R("q", L), costs: R("costs", L) };
  const H = "hook";
  const hk = { away: R("away", H), other: R("other", H), what: R("what", H) };
  return [
    // s1 · "STRATEGY 1 OF 8 · Covered calls" + the capped covered-call payoff drawing on "covered"
    { at: 0, native: true, el: (t) => <Head03 t={t} bCov={hd} /> },
    // own/sell/flat/rally · stock line; month ring; call strike caps it; "goes nowhere"; premium coin from the buyer; price rallies past the strike → the rally goes to the buyer
    { at: c(O), native: true, el: (t) => <Mech03 t={t} bStocks={me.stocks} bMonth={me.month} bCall={me.call} bNowhere={me.nowhere} bPremium={me.premium} bRallies={me.rallies} bStrike={me.strike} bRally={me.rally} bBuyer={me.buyer} /> },
    // cboe/otm/far · CBOE indices; S&P 11.3; call 2% above 10.1% / yr lands on "one"; 1989; further out ~30% → 10.6 on "six"
    { at: c(I), native: true, el: (t) => <Idx03 t={t} bReal={ix.real} bTwo={ix.two} o1={ix.o1} bYear={ix.year} bFar={ix.far} bThirty={ix.thirty} o2={ix.o2} /> },
    // atm/sp11 · since 2007: classic at-the-money 6.0% on "six"; S&P 11.0% on "eleven"
    { at: c(A), native: true, el: (t) => <Atm03 t={t} bRight={at.right} bClassic={at.classic} o1={at.o1} bYear={at.year} o2={at.o2} /> },
    // qyld/yield · people flow into the fund ring; QYLD slams on "Q"; calls sold around it; Nasdaq logo; 12.7% lands on "seven"; 12-month ring
    { at: c(Q), native: true, el: (t) => <Qyld03 t={t} bPeople={qy.people} bQ={qy.q} bSells={qy.sells} bNdq={qy.ndq} bPaid={qy.paid} b127={qy.p127} bTwelve={qy.twelve} /> },
    // guess · two dashed unknown paths + "?"
    { at: c("guess"), native: true, el: (t) => <Guess03 t={t} bPlain={gs} /> },
    // n86/qqq/k10/k93 · 8.6% vs 19.0%; $10,000 → $28,876 on "seventy-six"; CASH burst at k93 on the QQQ end, $93,754 on "fifty-four"
    { at: c(N), native: true, el: (t) => <Qqq03 t={t} q={qq.q} bFees={qq.fees} n={qq.n} bQQQ={qq.qqq} k10={qq.k10} e1={qq.e1} bK93={qq.k93} e2={qq.e2} /> },
    // share/paid · $25.04 → $18.28; $28.54 paid out (coin stack)
    { at: c(S), native: true, el: (t) => <Share03 t={t} b25={sh.p25} b18={sh.p18} bPaid={sh.paid} b2854={sh.p2854} /> },
    // mail/joke · your own money in, the envelope mailed back every month; savings account?; the fee on the envelope
    { at: c(M), native: true, el: (t) => <Mail03 t={t} bOwn={ma.own} bMailed={ma.mailed} bMonth={ma.month} bSav={ma.sav} bCharges={ma.charges} bEnv={ma.env} /> },
    // covid/fell/jump/n235 · 2020; S&P −34%; covered call ≈ same fall; +46% in 6 months; covered call +23.5%
    { at: c(V), native: true, el: (t) => <Covid03 t={t} b2020={cv.y} b34={cv.f34} bCov={cv.cov} bWhole={cv.whole} b46={cv.f46} bSix={cv.six} b235={cv.f235} /> },
    // rent/tenant · the house on the strike line; prices go up; the tenant takes the key at last year's price
    { at: c("rent"), native: true, el: (t) => <Rent03 t={t} bHouse={re.house} bUp={re.up} bTenant={re.tenant} bLast={re.last} /> },
    // tier/top · Board; DING: chip 0 "far-out call 10.6%" lands in the top tier; "#1 in this video"
    { at: c("tier"), native: true, el: (t) => <TierA03 t={t} bTop={ta.top} bBest={ta.best} /> },
    // n106 · 10.6 vs 11.3 (since 1989), "less volatility"
    { at: c("n106"), native: true, el: (t) => <Vs03 t={t} b106={vs.p106} b113={vs.p113} bLess={vs.less} /> },
    // almost/slow · top tier lit; chips 1 (classic call 6.0%) and 2 (QYLD 8.6%) land in "costs you money slowly" + toll gate
    { at: c(L), native: true, el: (t) => <TierB03 t={t} bAlmost={tb.almost} bClassic={tb.classic} bQ={tb.q} bCosts={tb.costs} /> },
    // hook · short call gives the rally away; flips to the other side (short put); "?"
    { at: c(H), native: true, el: (t) => <Hook03 t={t} bAway={hk.away} bOther={hk.other} bWhat={hk.what} /> },
  ];
} };
