import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Board } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Top100, Asym } from "../../exits1/figs/09";
import { Plug } from "../../exits1/figs/01";
import { Rings } from "../../orb2/figs/01";
import { Svg, Pill, POS, rp } from "../motifs";
import { Zero06, Pitch06, Thirty06, Days06, Quotes06, Cost06, Clock06, NoSig06, Spread06, Oct1306, Win06, Oct1606, Wipe06, Total06, Shape06, Agent06, Hook06 } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_zero"].words;
// 06_zero — strategy 6, 0DTE + mid CTA (dur 125.8 s). SFX: ten (tick), n929 (ding), n2412 (crash), n19942 (boom), plug (plug).
const ID = "06_zero";
export const O06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const hero = wt("hero", 0); // 1.57
  const H = (w: string, after: number) => wt(w, after) - hero;
  const zr = [0, H("zero", hero), c("same") - hero, H("expire", c("same")), H("same", c("same"))]; // 0 2.02 3.81 5.23 5.91
  const pi = [R("sell", "pitch"), R("four", "pitch"), R("gone", "pitch"), R("keep", "pitch")]; // 1.12 2.62 4.41 5.31
  const th = [R("thirty", "thirty"), R("winning", "thirty"), R("row", "thirty")]; // .90 1.35 2.17
  const TS = "test";
  const dy = [R("one", TS), R("fifty-one", TS), R("trading", TS), c("span") - c(TS), R("october", TS, "span")]; // 1.35 2.77 3.41 4.41 6.17
  const QU = "quotes";
  const qu = [R("real", QU), R("bid", QU), R("ask", QU), R("option", QU), R("minute", QU)]; // .37 .67 1.04 1.94 2.99
  const co = [R("ten", "cost"), R("ninety-four", "cost"), c("course") - c("cost"), R("course", "cost", "course")]; // .89 1.60 2.79 3.32
  const TE = "ten";
  const ck = [R("ten", TE), R("open", TE), R("sell", TE, "bid"), R("bid", TE, "bid"), R("ask", TE, "bid"), R("dollar", TE, "fee"), R("hold", TE, "hold"), R("four", TE, "hold"), R("close", TE, "hold")]; // .82 1.64 2.91 3.55 4.48 5.31 6.80 7.36 7.85
  const ns = [R("signals", "nosig"), R("filters", "nosig"), R("sold", "nosig")]; // .22 1.53 2.47
  const PS = "ps";
  const sp = [R("put", PS), c("short") - c(PS), R("ten", PS, "short"), R("buy", PS, "long"), R("twenty-five", PS, "long"), R("protection", PS, "long")]; // .82 1.91 3.06 5.83 6.28 7.85
  const OC = "oct";
  const oc = [R("thirteenth", OC), R("seven", OC, "lvl"), R("seven", OC, "sell"), R("seven", OC, "buy"), R("eighty", OC, "n80"), R("closes", OC, "close"), R("seven", OC, "close"), R("seventy-eight", OC, "n78")]; // .23 3.29 5.98 8.53 10.84 12.08 12.79 15.26
  const GU = "guess";
  const wn = [R("ten", GU), R("win", GU), c("n929") - c(GU), R("percent", GU, "n929"), c("n84") - c(GU), R("eighty-four", GU, "n84"), R("one", GU, "n1250")]; // 2.02 3.81 4.64 5.98 6.95 7.92 10.54
  const O16 = "oct16";
  const s7740 = wt("seven", c(O16)); const s7659 = wt("seven", wt("forty", c(O16)) + 0.1);
  const o16 = [R("later", O16), s7740 - c(O16), s7659 - c(O16), c("n2412") - c(O16), R("two", O16, "n2412")]; // .75 2.32 4.26 6.38 7.67
  const wp = [R("thirty", "n30"), R("in", "n30")]; // .41 1.64
  const TO = "total";
  const to = [R("ten", TO), c("n19942") - c(TO), R("thousand", TO, "n19942"), R("per", TO, "n19942")]; // 0 1.27 2.24 4.34
  const RA = "rate";
  const sh = [R("rate", RA), R("edge", RA), R("shape", RA, "shapev"), R("is", RA, "shapev")]; // .30 1.35 2.32 2.77
  const AG = "agent";
  const ag = [R("agent", AG), R("founded", AG), R("opposite", AG)]; // .79 2.62 3.97
  const ohAt = R("openhedge", AG); // 1.20
  const fu = R("hundred", "funds"); // 1.83
  const FI = "filter";
  const asym = R("asymmetric", FI); // 1.40
  const hard = R("hard", FI); // 3.31
  const P = "plug";
  const pl = { code: R("code", P), run: R("anything", P) }; // .33 .63
  const plugW = wt("plug", c(P) + 1) - c(P); // the spoken "plug" (1.55), not the cue
  const hk = [R("protection", "hook"), R("costs", "hook"), R("maybe", "hook")]; // .67 1.20 2.47
  const OH = (t: number) => <LogoAt slug="openhedge" t={t} at={-1} x={1590} y={100} h={50} />;
  return [
    // s6 · the board, header "STRATEGY 6 OF 8 · 0DTE"
    { at: 0, native: true, el: (t) => <Board t={t} step={6} show={[0, 1, 2, 3, 4, 5, 6, 7]} /> },
    // hero/same · day ring + rays on "hero"; "0DTE" slams on "zero"; "S&P options"; coral life-arc closes on "expire"; "expires same afternoon"
    { at: hero, native: true, el: (t) => <Zero06 t={t} b={zr} /> },
    // pitch/four · decay curve; GOLD sell dot at 10:00 on "sell"; cursor to 4 pm on "four"; "time value → 0" on "gone"; "you keep it" on "keep"
    { at: c("pitch"), native: true, el: (t) => <Pitch06 t={t} b={pi} /> },
    // thirty · 30 checks; "30" lands on "thirty"; thread on "row"
    { at: c("thirty"), native: true, el: (t) => <Thirty06 t={t} b={th} /> },
    // test/days/span · dim 1,951-day field; "1,951" lands on "fifty-one"; Sep 2016 → Oct 2026
    { at: c(TS), native: true, el: (t) => <Days06 t={t} b={dy} /> },
    // quotes · minute grid of bid/ask tick pairs; "every option · every minute"
    { at: c(QU), native: true, el: (t) => <Quotes06 t={t} b={qu} /> },
    // cost/course · "$10.94" on "ten"; "<" on "cheaper"; empty dashed ring "the course"
    { at: c("cost"), native: true, el: (t) => <Cost06 t={t} b={co} /> },
    // ten/bid/fee/hold · TICK: clock snaps in on the cue; 10:00 entry on "ten"; blank toll ladder (mid/bid/ask) + TollGate on "bid"; "$1 / contract"; hand 10 → 4 pm
    { at: c(TE), native: true, el: (t) => <Clock06 t={t} b={ck} /> },
    // nosig · signals struck, filters struck, "how it's sold"
    { at: c("nosig"), native: true, el: (t) => <NoSig06 t={t} b={ns} /> },
    // ps/short/long · put-spread payoff; GOLD sell strike + "~10% chance"; TEAL buy strike; "25 pts"; protection floor glows
    { at: c(PS), native: true, el: (t) => <Spread06 t={t} b={sp} /> },
    // oct…n78 · 13 Oct 2026: 7,808 / 7,775 / 7,750 / +$80 / 7,805 / +$78 each on its spoken number
    { at: c(OC), native: true, el: (t) => <Oct1306 t={t} b={oc} /> },
    // guess/n929/n84/n1250 · "?" over the dim field; DING: 92.9% mint + slam; "+$84" vs "−$1,250" bars
    { at: c(GU), native: true, el: (t) => <Win06 t={t} b={wn} /> },
    // oct16/n2412 · 7,740 → 7,659; CRASH: shake + coral rings, "−$2,412" lands on "two"
    { at: c(O16), native: true, el: (t) => <Oct1606 t={t} b={o16} /> },
    // n30 · 30 good days wiped by one coral bar, "one afternoon"
    { at: c("n30"), native: true, el: (t) => <Wipe06 t={t} b={wp} /> },
    // total/n19942 · 10-year ring; BOOM: "−$19,942" slams on the cue, lands on "thousand"; "per contract"
    { at: c(TO), native: true, el: (t) => <Total06 t={t} b={to} /> },
    // rate/shapev · "win rate ≠ edge"; the shape vs its mirror
    { at: c(RA), native: true, el: (t) => <Shape06 t={t} b={sh} /> },
    // agent · mid CTA: OpenHedge logo ALONE on "OpenHedge" + agent orbit; "founder"; the opposite shape
    { at: c(AG), native: true, el: (t) => <><Agent06 t={t} b={ag} /><LogoAt slug="openhedge" t={t} at={ohAt} x={960} y={300} h={80} /></> },
    // funds · 100 abstract dots = top 100 hedge funds (no fund logos), "100" lands on "hundred"
    { at: c("funds"), native: true, el: (t) => <><Top100 t={t} b={[fu]} />{OH(t)}</> },
    // filter · sieve; convex payoff + "asymmetric" on "asymmetric"; "hard rules" on "hard"
    { at: c(FI), native: true, el: (t) => <><Asym t={t} b={[asym]} /><Svg><Pill x={510} y={700} s="hard rules" size={32} o={rp(t, hard, 0.4)} /></Svg>{OH(t)}</> },
    // plug · PLUG: clicks on the cue; "</>" struck on "code"; line runs on "anything"; second pulse on "plug"
    { at: c(P), native: true, el: (t) => <><Plug t={t} click={0.18} bRun={pl.run} bCode={pl.code} /><Svg><Rings x={1060} y={440} t={t} at={plugW} c={POS} R={380} n={3} /></Svg>{OH(t)}</> },
    // hook · the protection leg fades, the shape falls open; "costs money"; "?" on "maybe"
    { at: c("hook"), native: true, el: (t) => <Hook06 t={t} b={hk} /> },
  ];
} };
