import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { Copier100k, SamePos, SameSize, Fee, Liq, Prices, Buffer, Hours, Split24, CutOff, Lost170, Worse, Copiers24, Result, Wiped, SizingQ } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_copy"].words;
// 07_copy — test 4, the copy (Shadow owns it). SFX hits: m496 boom (−$496k counter starts on the cue), six scratch (6 nodes struck on the cue).
const ID = "07_copy";
export const W07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, base = from) => wt(w, c(from)) - c(base);
  const D = (cueName: string, base: string) => c(cueName) - c(base);
  const B = {
    sim: [R("every", "sim"), R("simulated", "sim"), R("hundred", "sim"), R("thousand", "sim") + 0.25],
    same: [R("positions", "same"), R("opened", "same"), R("closed", "same"), R("time", "same")],
    size: [R("relative", "size"), R("account", "size")],
    fee: [R("hyperliquids", "fee"), R("fee", "fee"), R("every", "fee")],
    liq: [R("liquidated", "liq"), R("account", "liq"), R("zero", "liq")],
    px: [R("one-minute", "px"), R("prices", "px"), R("bitcoin", "coins", "px"), R("ethereum", "coins", "px"), R("hype", "coins", "px"), R("zcash", "coins", "px"), R("solana", "coins", "px"), R("eighty-seven", "p87", "px"), R("percent", "p87", "px")],
    lim: [R("honest", "lim"), R("hyperliquids", "k10", "lim"), R("ten", "k10", "lim"), R("thousand", "k10", "lim") + 0.3, R("per", "k10", "lim")],
    hrs: [R("busiest", "hrs"), R("few", "hrs")],
    n24: [R("twenty-four", "n24"), R("twenty-four", "n24") + 0.5, R("fully", "n24")],
    cut: [R("busiest", "cut")],
    m170: [R("histories", "m170"), R("lost", "m170"), R("million", "m170") + 0.25, R("july", "m170")],
    friend: [R("real", "friend"), R("worse", "friend"), R("see", "friend")],
    go: [R("hundred", "go"), R("two", "m24", "go"), R("million", "m24", "go") + 0.25],
    four: [R("later", "four"), D("m496", "four"), R("ninety-six", "m496", "four") + 0.4, D("p207", "four"), R("percent", "p207", "four")],
    six: [R("twenty-four", "six"), R("wiped", "six"), R("quarter", "unf", "six"), R("unfollowed", "unf", "six")],
    sz: [R("sizing", "sz")],
  };
  return [
    // r4 · ladder, test 4 lit
    { at: 0, native: true, el: (t) => <Ladder t={t} step={4} /> },
    // sim · whales orbit on "every", mint copier tethered on "simulated", $100,000 lands on "thousand"
    { at: c("sim"), native: true, el: (t) => <Copier100k t={t} b={B.sim} /> },
    // same · open/close markers on "positions" / "opened" / "closed", gold verticals on "time"
    { at: c("same"), native: true, el: (t) => <SamePos t={t} b={B.same} /> },
    // size · equal wedges on "relative", "=" on "account"
    { at: c("size"), native: true, el: (t) => <SameSize t={t} b={B.size} /> },
    // fee · Hyperliquid logo, 0.045% on "fee", chips on "every trade"
    { at: c("fee"), native: true, el: (t) => <Fee t={t} b={B.fee} /> },
    // liq · copier dives to $0 on "liquidated", $0 on "zero"
    { at: c("liq"), native: true, el: (t) => <Liq t={t} b={B.liq} /> },
    // px / coins / p87 · Binance 1-minute ring, 5 tickers on their names, 87% lands on "percent"
    { at: c("px"), native: true, el: (t) => <Prices t={t} b={B.px} /> },
    // lim / k10 · honest limit, circular buffer, 10,000 lands on "thousand"
    { at: c("lim"), native: true, el: (t) => <Buffer t={t} b={B.lim} /> },
    // hrs · Jul→Oct ring, sliver shrinks on "busiest", "a few hours"
    { at: c("hrs"), native: true, el: (t) => <Hours t={t} b={B.hrs} /> },
    // n24 · 9 / 29 / 62 waffle, 24 copyable lands on "twenty-four"
    { at: c("n24"), native: true, el: (t) => <Split24 t={t} b={B.n24} /> },
    // cut · the 62 busiest on fast orbits
    { at: c("cut"), native: true, el: (t) => <CutOff t={t} b={B.cut} /> },
    // m170 · history after 1 Jul, −$170M lands on "million"
    { at: c("m170"), native: true, el: (t) => <Lost170 t={t} b={B.m170} /> },
    // friend · real number probably worse
    { at: c("friend"), native: true, el: (t) => <Worse t={t} b={B.friend} /> },
    // go / m24 · 24 × $100,000 → $2.4M on "million"
    { at: c("go"), native: true, el: (t) => <Copiers24 t={t} b={B.go} /> },
    // four / m496 / p207 · 4 months later? BOOM −$496k (cue m496) lands on "ninety-six"; −20.7% on "percent"
    { at: c("four"), native: true, el: (t) => <Result t={t} b={B.four} /> },
    // six / unf · SCRATCH: 6 of 24 struck (cue six), wiped, a quarter, unfollowed
    { at: c("six"), native: true, el: (t) => <Wiped t={t} b={B.six} /> },
    // sz · "?" on the sizing
    { at: c("sz"), native: true, el: (t) => <SizingQ t={t} b={B.sz} /> },
  ];
} };
