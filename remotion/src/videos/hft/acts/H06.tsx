import React from "react";
import type { Act, Spec } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder, ROUND_COL } from "../story";
import { ChipT } from "../figs/05";
import { LogoAt } from "../../gpt2/media";
import { Top100, Asym } from "../../exits1/figs/09";
import { Plug } from "../../exits1/figs/01";
import { Rings } from "../../orb2/figs/01";
import { Svg, POS } from "../motifs";
import { Paid06, Taker06, Reg06, Bars06, Beam06, Dream06, Vip06, Gauge06, Tiers06, Biggest06, Race06, Agent06, Rules06, Who06, WhoQ06 } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_fees"].words;
// 06_fees — Test 4: the fees + mid CTA (dur 83.5 s). SFX: b810 (crash), off (scratch), plug (plug).
const ID = "06_fees";
export const H06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const pd = { exchange: R("exchange", "paid"), only: R("only", "paid"), paid: R("paid", "paid"), every: R("every", "paid") };
  const tk = { hit: R("hit", "taker"), there: R("already", "taker"), taker: R("taker", "taker") };
  const rg = { binance: R("binance", "reg"), four: R("four", "reg"), five: R("five", "reg") };
  const BP = "bps45";
  const br = { inn: c("in") - c(BP), eight: R("eight", BP, "b810"), edge: R("edge", BP, "edge2"), two: R("two", BP, "edge2") };
  const bm = { pay: R("pay", "pay"), two: R("two", "pay") };
  const dm = { faster: R("faster", "light"), light: R("light", "light") };
  const VP = "vip";
  const vp = { best: R("best", VP), binance: R("binance", VP), seven: R("seven", VP), trade: R("trade", VP, "b25"), tw5: R("twenty-five", VP, "b25"), month: R("month", VP, "b25") };
  const CK = "checked";
  const gg = { account: R("account", CK), close: R("close", CK, "close"), off: c("off") - c(CK), tw5: R("twenty-five", CK, "off") };
  const B3 = "b34";
  const ti = { out: R("out", B3), four: R("four", B3), more: c("more") - c(B3), two: R("two", B3, "more"), okx: R("okx", B3, "okx"), five: R("five", B3, "okx"),
    three: R("three", B3, "b30"), same: R("same", B3, "same"), lose: R("lose", B3, "lose") };
  const bg = { biggest: R("biggest", "big"), exchange: R("exchange", "big") };
  const rc = { race: R("race", "bridge"), dont: R("dont", "bridge") };
  const AG = "agent";
  const ag = { agent: R("agent", AG), founded: R("founded", AG), race: R("race", AG), ms: R("milliseconds", AG) };
  const ohAt = R("openhedge", AG);
  const fu = R("hundred", "funds");
  const asym = R("asymmetric", "asym");
  const hard = R("hard", "asym");
  const P = "plug";
  const pl = { code: R("code", P), plugW: wt("plug", c(P) + 1) - c(P) };
  const wh = { somebody: R("somebody", "who"), collecting: R("collecting", "who"), two: R("two", "who") };
  const OH = (t: number) => <LogoAt slug="openhedge" t={t} at={-1} x={1590} y={100} h={50} />;
  const specs: Spec[] = [
    // r · Ladder, test 4 lit
    { at: 0, native: true, el: (t) => <Ladder t={t} step={4} /> },
    // paid · GOLD exchange ring on "exchange"; traders dim on "only"; ticks light on "paid", fast on "every single time"
    { at: c("paid"), native: true, el: (t) => <Paid06 t={t} b={pd} /> },
    // taker · order book; taker arrow hits the resting ask on "hit"; ask glows on "already"; toll + "taker fee" on "taker"
    { at: c("taker"), native: true, el: (t) => <Taker06 t={t} b={tk} /> },
    // reg · "Binance Futures"; magnifier on a coral sliver; "0.04" on "four", "0.04–0.05%" on "five"
    { at: c("reg"), native: true, el: (t) => <Reg06 t={t} b={rg} /> },
    // bps45/in/b810/edge2 · 4–5 bps bar on the cue; in+out on "in"; CRASH 8–10 bps on "eight"; mint 2.06 edge on "two"
    { at: c(BP), native: true, el: (t) => <Bars06 t={t} b={br} /> },
    // pay · balance beam tips on "pay"; mint "2" on "two"
    { at: c("pay"), native: true, el: (t) => <Beam06 t={t} b={bm} /> },
    // light · my dot races past c; "> c" on "faster", struck on "light"
    { at: c("light"), native: true, el: (t) => <Dream06 t={t} b={dm} /> },
    // vip/b25 · fee staircase; top tier GOLD "0.017%" on "seven"; volume arrow on "trade"; "> $25B / month" on "twenty-five"
    { at: c(VP), native: true, el: (t) => <Vip06 t={t} b={vp} /> },
    // checked/close/off · gauge: needle at the far left on "account", twitches on "close"; SCRATCH on off: gap arc; "off by ≈ $25B" on "twenty-five"
    { at: c(CK), native: true, el: (t) => <Gauge06 t={t} b={gg} /> },
    // b34 … lose · 3.4 bps on "four", gap on "more", 2.06 on "two"; OKX; "0.015%" on "five"; 3.0 on "three"; 8–10 on "same"; coral hatch on "lose"
    { at: c(B3), native: true, el: (t) => <Tiers06 t={t} b={ti} /> },
    // big · biggest customer swells on "biggest", fee dots into the GOLD ring; flash on "exchange"
    { at: c("big"), native: true, el: (t) => <Biggest06 t={t} b={bg} /> },
    // bridge · race track; racers speed up on "race"; entry struck + my mint dot exits on "don't"
    { at: c("bridge"), native: true, el: (t) => <Race06 t={t} b={rc} /> },
    // agent · mid CTA: OpenHedge logo ALONE on "OpenHedge"; agent orbit; "founder"; ms race struck on "race"
    { at: c(AG), native: true, el: (t) => <><Agent06 t={t} b={ag} /><LogoAt slug="openhedge" t={t} at={ohAt} x={815} y={330} h={80} /></> },
    // funds · 100 abstract dots = top 100 hedge funds (no fund logos), "100" lands on "hundred"
    { at: c("funds"), native: true, el: (t) => <><Top100 t={t} b={[fu]} />{OH(t)}</> },
    // asym · sieve on "filters"; convex payoff on "asymmetric"; "hard rules" on "hard"
    { at: c("asym"), native: true, el: (t) => <><Asym t={t} b={[asym]} /><Rules06 t={t} at={hard} />{OH(t)}</> },
    // plug · PLUG clicks on the cue; "</>" struck on "code"; line runs + second pulse on "plug"
    { at: c(P), native: true, el: (t) => <><Plug t={t} click={0.18} bRun={pl.plugW} bCode={pl.code} /><Svg><Rings x={1060} y={440} t={t} at={pl.plugW} c={POS} R={380} n={3} /></Svg>{OH(t)}</> },
    // who · the mint window (no names); "?" ring on "somebody"; coins flow on "collecting"; "2 bps" on "two"
    { at: c("who"), native: true, el: (t) => <Who06 t={t} b={wh} /> },
    // whoq · "?" over the dim window
    { at: c("whoq"), native: true, el: (t) => <WhoQ06 t={t} /> },
  ];
  // persistent dimmed "TEST 4" chip + mini window on every beat after the ladder, except the mid-CTA beats (OpenHedge logo alone there)
  const cta = new Set([c(AG), c("funds"), c("asym"), c(P)]);
  return specs.map((s, i) => (i === 0 || cta.has(s.at) ? s : { ...s, el: (t: number) => <>{s.el(t)}<ChipT t={t + s.at} n={4} c={ROUND_COL[3]} /></> }));
} };
