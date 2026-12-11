// 07_markets — Upgrade 5: more markets (dur 66.9 s). SFX: r transition, pile whoosh_reverse, mop paper, each pops, sr pill_up, m67/y137 rolls, hook2 riser.
// Study numbers only on cards (EXT.mop, EXT.hop, EXT.lt, EXT.hlwz). v2 = schematic sector ring (no counts, no results).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder07, Markets07, Mop07, Aqr07, Crypto07, Sectors07, Huang07, Clocks07, Senses07 } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_markets"].words;
const ID = "07_markets";
export const V07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const mk = { ten: R("ten", "ten"), pile: R("piled", "ten"), trend: R("trended", "ten") };
  const mo = { b58: [R("ooi", "mop"), R("fifty-eight", "mop")] as [number, number], each: c("each") - c("mop"), every: R("one", "mop", c("each")), div: c("sr") - c("mop"), sr: R("one", "mop", c("sr")) };
  const A = "aqr";
  const aq = { logo: R("aqr", A), y1880: R("eighteen-eighty", A), m67: [c("m67") - c(A), c("m67") - c(A) + 1.0] as [number, number], y137: [c("y137") - c(A), c("y137") - c(A) + 1.2] as [number, number],
    s04: [R("about", A, c("s04")), R("four", A, c("s04"))] as [number, number] };
  const K = "crypto";
  const cr = { lt: c("lt") - c(K), strong: R("strong", K), btc: R("bitcoin", K), xrp: R("ripple", K), eth: R("ethereum", K) };
  const V = "v2";
  const se = { bs: ["rates", "currencies", "energy", "metals", "grains", "crypto"].map((w) => R(w, V)), slow: c("slow") - c(V), trend: R("one-to-twelve-month", V), cap: R("cap", V, c("cap")), cls: R("asset", V, c("cap")) };
  const H = "catch";
  const hu = { huang: c("huang") - c(H), mkt: R("market", H, c("huang")), called: R("called", H), weak: R("weak", H) };
  const M = "month";
  const cl = { weeks: R("weeks", M), fast: c("fast") - c(M), day: R("day", M, c("fast")), hook: c("hook") - c(M), nothing: R("nothing", M, c("hook")) };
  const en = { neu: R("new", "hook2"), q: R("senses", "hook2") };
  return [
    // r · TRANSITION: Ladder8 upgrade 5 lit
    { at: 0, native: true, el: (t) => <Ladder07 t={t} /> },
    // ten/pile · v1's 10 futures on an orbit, "10" on "ten"; WHOOSH: dots pile into one market on "piled"; trend tick on "trended"
    { at: c("ten"), native: true, el: (t) => <Markets07 t={t} bTen={mk.ten} bPile={mk.pile} bTrend={mk.trend} /> },
    // mop/each/sr · PAPER: Moskowitz · Ooi · Pedersen card, 58 lands on "fifty-eight"; POPS: 58 ticks light one by one; PILL_UP: "Sharpe > 1" on the card
    { at: c("mop"), native: true, el: (t) => <Mop07 t={t} b58={mo.b58} bEach={mo.each} bEvery={mo.every} bDiv={mo.div} bSr={mo.sr} /> },
    // aqr/m67/y137/s04 · AQR logo; Hurst · Ooi · Pedersen card; ROLLS: 67 markets, 137 years (1880 → 2016 axis); ≈ 0.4 Sharpe / market on "four"
    { at: c(A), native: true, el: (t) => <Aqr07 t={t} bLogo={aq.logo} b1880={aq.y1880} m67={aq.m67} y137={aq.y137} s04={aq.s04} /> },
    // crypto/lt/coins · hex lattice; Liu · Tsyvinski card "strong momentum"; Bitcoin · Ripple · Ethereum on their words
    { at: c(K), native: true, el: (t) => <Crypto07 t={t} bLt={cr.lt} bStrong={cr.strong} bBtc={cr.btc} bXrp={cr.xrp} bEth={cr.eth} /> },
    // v2/slow/cap · v2 DESIGN ring: 6 asset classes light on their words; 1–12 month dial; a cap bar on each class (no counts, no results)
    { at: c(V), native: true, el: (t) => <Sectors07 t={t} bs={se.bs} bSlow={se.slow} bTrend={se.trend} bCap={se.cap} bClass={se.cls} /> },
    // catch/huang/weak · 2 catches; Huang · Li · Wang · Zhou card (coral); lens scans market by market; "weak" slams coral + crack
    { at: c(H), native: true, el: (t) => <Huang07 t={t} bHuang={hu.huang} bMkt={hu.mkt} bCalled={hu.called} bWeak={hu.weak} /> },
    // month/fast/hook · weeks & months clock vs v1's 15 min – 1 day clock, coral ≠; monthly premium ✕ 15-min rule on "nothing"
    { at: c(M), native: true, el: (t) => <Clocks07 t={t} bWeeks={cl.weeks} bFast={cl.fast} bDay={cl.day} bHook={cl.hook} bNothing={cl.nothing} /> },
    // hook2 · RISER: six sense glyphs orbit the v1 swarm; "?" on "senses"
    { at: c("hook2"), native: true, el: (t) => <Senses07 t={t} bNew={en.neu} bQ={en.q} /> },
  ];
} };
