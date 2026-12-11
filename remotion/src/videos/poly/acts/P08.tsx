import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { BetsME, OilOpen, OilBars, CoinFlip, NoRead, FakeVol, SelfTrade, Wash05, LowerBound, Suspects2, OneWallet } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_oil"].words;
// 08_oil — cues: test top me open n149 q m10 h1 h4 flip read fake self p05 low many left speed one.
// SFX hits: n149 (data → the 149 count starts ON the cue, lands on "forty-nine"), flip (flip → the coin flips ON the cue). Ends on "?" (one wallet).
// All word times are resolved at build time (never inside `el`).
const ID = "08_oil";
export const P08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const open = c("open"), q = c("q"), m10 = c("m10"), flip = c("flip"), read = c("read"), fake = c("fake"), self = c("self"), p05 = c("p05"), low = c("low"), left = c("left"), one = c("one");
  const L = (w: string, from: number, base = from) => wt(w, from) - base;
  const bMe = [L("top", 0), L("fifty", 0), L("middle", 0)];
  const bOpen = [L("oil", open), L("open", open), c("n149") - open, L("forty-nine", c("n149"), open)];
  const bBars = [L("oil", q), L("said", q), L("ten", m10, q), L("forty-nine", m10, q), L("hour", c("h1"), q), L("fifty-two", c("h1"), q), L("four", c("h4"), q), L("fifty-four", c("h4"), q)];
  const bRead = [L("doesnt", read), L("read", read), L("polymarket", read)];
  const bFake = [L("crypto", fake), L("fake", fake), L("volume", fake)];
  const bSelf = [L("themselves", self), L("inside", self), L("transaction", self)];
  const bP05 = [L("percent", p05), L("volume", p05)];
  const bLow = [L("lower", low), L("one", c("many"), low), L("many", c("many"), low)];
  const bLeft = [L("doesnt", left), L("two", left), L("speed", c("speed") + 1, left)];
  const bOne = [L("one", one), L("wallet", one)];
  return [
    // test / top / me · gold top-wallet lattice → ≥ $50K bet Links → Middle-East market node
    { at: 0, native: true, el: (t) => <BetsME t={t} b={bMe} /> },
    // open / n149 (data) · oil clock "open" → Link → ring of 149 bets, count starts ON the cue, lands on "forty-nine"
    { at: open, native: true, el: (t) => <OilOpen t={t} b={bOpen} /> },
    // q / m10 / h1 / h4 · bet ↑ vs oil ? (on "oil" / "said"), 50 % line on "said", bars 49 / 52 / 54 % on their spoken numbers
    { at: q, native: true, el: (t) => <OilBars t={t} b={bBars} /> },
    // flip (flip) · coin flips ON the cue, 50 % line lit
    { at: flip, native: true, el: (t) => <CoinFlip t={t} b={[]} /> },
    // read · oil ≠ Polymarket
    { at: read, native: true, el: (t) => <NoRead t={t} b={bRead} /> },
    // fake · "every crypto video" → all-volume ring, "fake volume"
    { at: fake, native: true, el: (t) => <FakeVol t={t} b={bFake} /> },
    // self · wallet A ⇄ wallet A, "same transaction"
    { at: self, native: true, el: (t) => <SelfTrade t={t} b={bSelf} /> },
    // p05 · 0.5 % sliver of all volume, lands on "percent"
    { at: p05, native: true, el: (t) => <Wash05 t={t} b={bP05} /> },
    // low / many · ≥ 0.5 % lower bound; one person → many wallets
    { at: low, native: true, el: (t) => <LowerBound t={t} b={bLow} /> },
    // left / speed · suspect 1 struck, suspect 2 = speed
    { at: left, native: true, el: (t) => <Suspects2 t={t} b={bLeft} /> },
    // one · ONE gold wallet + "?"
    { at: one, native: true, el: (t) => <OneWallet t={t} b={bOne} /> },
  ];
} };
