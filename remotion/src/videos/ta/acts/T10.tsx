import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { TierStack } from "../story";
import { PersonHero } from "../../gpt2/media";
import { ShortA, FlipF, Holdout, Discoveries, RankCloud, Top20, Asterisk, Borrow, Warn } from "../figs/10";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["10_atier"].words;
// 10_atier — cues: at short g19 vol v09 both f flip kill disc hold lopez guess corr shrug top20 four fades but cost free everyone fee m02 g4 printer warn s.
// SFX hits: g19 (ding → +1.9% lands on "nine"), m02 (crash flash on the borrow ring, the bar sinks to −0.2% by "two.").
// A tier is a WARNING: +0.6% after costs → −0.2% after a 20%/yr borrow fee; the printer is struck from its first frame.
const ID = "10_atier";
export const T10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const g19 = c("g19"), vol = c("vol"), v09 = c("v09"), both = c("both"), f = c("f"), kill = c("kill"), disc = c("disc"), hold = c("hold"), lopez = c("lopez");
  const guess = c("guess"), corr = c("corr"), shrug = c("shrug"), top20 = c("top20"), four = c("four"), fades = c("fades"), but = c("but"), cost = c("cost");
  const free = c("free"), everyone = c("everyone"), fee = c("fee"), m02 = c("m02"), g4 = c("g4"), printer = c("printer"), warn = c("warn"), s = c("s");
  const st = wt("stock", 0);
  const r = (a: number) => (x: number) => x - a;
  const A = r(st), K = r(kill), G = r(guess), T = r(top20), B = r(cost);
  return [
    // at · TIER 4 OF 5 (A lit)
    { at: 0, native: true, el: (t) => <TierStack t={t} step={4} /> },
    // short / g19 / vol / v09 / both · the mirrored crowd = the short; +1.9 (lands "nine"), +0.9 (lands "nine."); both periods ticked
    { at: st, native: true, el: (t) => <ShortA t={t} b={[A(wt("eight", st)), A(wt("up", st)), A(g19), A(wt("nine", g19)), A(vol), A(wt("five", vol)), A(wt("volume", vol)), A(wt("lower", vol)), A(v09), A(wt("nine.", v09)), A(wt("both", both)), A(wt("periods", both))]} /> },
    // f / flip · the F-tier trade, flipped 180° → A tier
    { at: f, native: true, el: (t) => <FlipF t={t} b={[wt("f", f) - f, wt("flipped", f) - f]} /> },
    // kill / disc / hold · the holdout wall
    { at: kill, native: true, el: (t) => <Holdout t={t} b={[K(wt("kills", kill)), K(disc), K(wt("twenty-two", disc)), K(wt("best", disc)), K(hold), K(wt("twenty-six", hold)), K(wt("never", hold)), K(wt("check", hold))]} /> },
    // lopez · Marcos López de Prado; discoveries die
    { at: lopez, native: true, el: (t) => <><PersonHero slug="marcos-lopez-de-prado" name="Marcos López de Prado" role="backtest overfitting" t={t} /><Discoveries t={t} b={[wt("discoveries", lopez) - lopez, wt("die", lopez) - lopez]} /></> },
    // guess / corr / shrug · rank vs rank, ρ = 0.04 pops on "four."
    { at: guess, native: true, el: (t) => <RankCloud t={t} b={[G(wt("first", guess)), G(wt("second", guess)), G(wt("correlation", corr)), G(wt("four.", corr)), G(shrug), G(wt("shrug", shrug + 0.5))]} /> },
    // top20 / four / fades · 20 → 4 (all fades)
    { at: top20, native: true, el: (t) => <Top20 t={t} b={[T(wt("twenty", top20)), T(wt("four", four)), T(wt("afterwards", four)), T(wt("fading", fades)), T(wt("gaps", fades)), T(wt("volume", fades))]} /> },
    // but · everyone shorting the gappers → the asterisk
    { at: but, native: true, el: (t) => <Asterisk t={t} b={[wt("shorting", but) - but, wt("asterisk", but) - but]} /> },
    // cost … g4 · +0.6% after costs → borrow fee 20%/yr → −0.2% (crash on m02); 4% gap already below 0 before borrow
    { at: cost, native: true, el: (t) => <Borrow t={t} b={[B(wt("costs", cost)), B(wt("six", cost)), B(wt("trade", cost)), B(wt("two", wt("trade", cost))), B(free), B(wt("free", free + 0.5)), B(wt("gapped", everyone)), B(wt("everybody", everyone)), B(fee), B(wt("borrow", fee)), B(wt("twenty", fee)), B(wt("year", fee)), B(wt("more", fee)), B(m02), B(wt("turns", m02)), B(wt("two.", m02)), B(g4), B(wt("before", g4))]} /> },
    // printer / warn · struck printer → warning triangle "A"
    { at: printer, native: true, el: (t) => <Warn t={t} b={[wt("warning", warn) - printer]} /> },
    // s · which leaves S tier
    { at: s, native: true, el: (t) => <TierStack t={t} step={5} /> },
  ];
} };
