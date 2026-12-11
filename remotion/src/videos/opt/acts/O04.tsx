import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Head04, Dip04, Mech04, Puty04, Put04, Bars04, Wheel04, Theta04, Parity04, Glue04, Tier04, Hook04 } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_puts"].words;
// 04_puts — Strategy 2, cash-secured puts + Strategy 3, the wheel (dur 75.6 s). SFX: same (pop).
const ID = "04_puts";
export const O04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const P2 = (a: number, b: number): [number, number] => [a, b];
  const hd = R("cash", "s2");
  const dp = { get: R("getting", "dip"), paid: R("paid", "dip"), dip: R("dip", "dip") };
  const G = "right";
  const me = { buyer: R("someone", G), lower: R("lower", G), stays: R("stays", G), prem: R("premium", G), falls: R("falls", G), buy: R("buy", G, wt("falls", c(G))) };
  const U = "puty";
  const pu = { two: R("two", U), o1: P2(R("price", U), R("two", U, wt("seven", c(U)))), year: R("nineteen", U) };
  const T = "put";
  const pt = { right: R("right", T), o1: P2(R("also", T), R("two", T)), year: R("two", T, wt("since", c(T))), o2: P2(c("mkt") - c(T), R("eleven", T)), mkt: R("market", T, c("mkt")) };
  const K = "crash";
  const br = { land: [R("twenty-nine", K), R("thirty-four", K), R("twenty-seven", K), R("forty-six", K)], reb: R("rebound", K), paid: c("paid") - c(K), else_: R("everyone", K) };
  const S = "s3";
  const wh = { wheel: R("wheel", S), st: [R("sell", S), R("shares", S), R("calls", S), R("away", S)], rep: R("repeat", S) };
  const H = "theta";
  const th = { gang: R("reddit", H), theta: R("theta", H), only: R("only", H), wait: R("waiting", H) };
  const X = "secret";
  const pa = { same: c("same") - c(X), cov: R("covered", X), strike: R("strike", X), exact: R("exactly", X), one: R("same", X, wt("exactly", c(X))), pcp: R("put-call", X), parity: R("parity", X) };
  const gl = { two: R("two", "glue"), glued: R("glued", "glue"), comm: R("commissions", "glue") };
  const ti = { b3: 0.15, b4: R("costs", "tier"), costs: R("money", "tier") };
  const hk = { hurts: R("hurts", "hook"), what: R("what", "hook"), ins: R("insurance", "hook") };
  return [
    // s2 · "STRATEGY 2 OF 8 · Cash-secured puts" + the short-put payoff drawing on "cash-secured"
    { at: 0, native: true, el: (t) => <Head04 t={t} bCash={hd} /> },
    // dip · "paid to buy the dip" pill; a premium coin drops into an illustrative dip; the dip lit
    { at: c("dip"), native: true, el: (t) => <Dip04 t={t} bGet={dp.get} bPaid={dp.paid} bDip={dp.dip} /> },
    // right/up/fall · buyer "right to sell"; strike lower; price stays up → keep the premium; falls through the strike → "you buy"
    { at: c(G), native: true, el: (t) => <Mech04 t={t} bBuyer={me.buyer} bLower={me.lower} bStays={me.stays} bPrem={me.prem} bFalls={me.falls} bBuy={me.buy} /> },
    // puty · strike −2%: 7.2% / yr on "two" vs S&P 11.3, since 1989
    { at: c(U), native: true, el: (t) => <Puty04 t={t} bTwo={pu.two} o1={pu.o1} bYear={pu.year} /> },
    // put/mkt · at the price: also 7.2 (on "two"), since 2007; the market 11.0 on "eleven"
    { at: c(T), native: true, el: (t) => <Put04 t={t} bRight={pt.right} o1={pt.o1} bYear={pt.year} o2={pt.o2} bMkt={pt.mkt} /> },
    // crash/m34/reb/m46/paid/else · COVID bars −29 / −34, rebound +27 / +46 each on its word; rebound bars glow; "everyone else"
    { at: c(K), native: true, el: (t) => <Bars04 t={t} land={br.land} bReb={br.reb} bPaid={br.paid} bElse={br.else_} /> },
    // s3/c1/c2/c3 · "STRATEGY 3 OF 8 · The wheel": orbit + Lissajous; stations lit on sell puts / shares / calls / away; repeat
    { at: c(S), native: true, el: (t) => <Wheel04 t={t} bWheel={wh.wheel} st={wh.st} bRep={wh.rep} /> },
    // theta/joke · θ glyph; ring of members on "Reddit"; "θ gang"; the waiting clock
    { at: c(H), native: true, el: (t) => <Theta04 t={t} bTheta={th.theta} bGang={th.gang} bOnly={th.only} bWait={th.wait} /> },
    // secret/same/pcp · lock; POP: the cash-secured put pops in at the cue; covered call; same strike; they MORPH into one; put-call parity + formula
    { at: c(X), native: true, el: (t) => <Parity04 t={t} bSame={pa.same} bCov={pa.cov} bStrike={pa.strike} bExact={pa.exact} bOne={pa.one} bPcp={pa.pcp} bParity={pa.parity} /> },
    // glue/comm · the two halves glued into the wheel; commission ticks pile up
    { at: c("glue"), native: true, el: (t) => <Glue04 t={t} bTwo={gl.two} bGlued={gl.glued} bComm={gl.comm} /> },
    // tier · chips 3 + 4 land in "costs you money slowly"; toll gate flash
    { at: c("tier"), native: true, el: (t) => <Tier04 t={t} b3={ti.b3} b4={ti.b4} bCosts={ti.costs} /> },
    // hook · selling hurts (coral shake) → buy the insurance: morph into the protective-put floor + umbrella; "?"
    { at: c("hook"), native: true, el: (t) => <Hook04 t={t} bHurts={hk.hurts} bWhat={hk.what} bIns={hk.ins} /> },
  ];
} };
