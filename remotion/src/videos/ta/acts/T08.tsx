import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { TierStack, QMark } from "../story";
import { BFam, Rsi21, Field77, Range, Dip30, BRowDots } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_btier"].words;
// 08_btier — cues: bt macd ich sup pier bb rsi r21 big wow n77 in8 range up rumor dip p08 early since prob.
// SFX hits: big (riser → +3.7% lands on "seven"), rumor (crash flash inside the whisker figure).
const ID = "08_btier";
export const T08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const macd = c("macd"), ich = c("ich"), sup = c("sup"), pier = c("pier"), bb = c("bb"), rsi = c("rsi"), r21 = c("r21"), big = c("big"), wow = c("wow");
  const n77 = c("n77"), in8 = c("in8"), range = c("range"), up = c("up"), rumor = c("rumor"), dip = c("dip"), p08 = c("p08"), early = c("early"), since = c("since"), prob = c("prob");
  const L = (x: number, a: number) => x - a;
  const fam = [
    { on: macd, cnt: wt("sixteen", macd), best: wt("best", macd), land: wt("one", wt("one", wt("point", macd)) + 0.05) },
    { on: ich, cnt: wt("six", ich), best: wt("zero", ich), land: wt("four.", ich) },
    { on: sup, cnt: wt("ten", sup), best: wt("zero", sup), land: wt("three.", sup) },
    { on: pier, cnt: wt("piercing", pier), best: wt("piercing", pier), land: wt("nine.", pier) },
    { on: bb, cnt: wt("shorting", bb), best: wt("shorting", bb), land: wt("three.", bb) },
  ].map((f) => ({ on: L(f.on, macd), cnt: L(f.cnt, macd), best: L(f.best, macd), land: L(f.land, macd) }));
  return [
    // bt · TIER 3 OF 5 (B lit); five family glyphs preview in the B row on "ones"
    { at: 0, native: true, el: (t) => <TierStack t={t} step={3}><BRowDots t={t} b={[wt("ones", 0)]} /></TierStack> },
    // macd…bb · five best-of-family whiskers vs random; values land on the spoken digits; rsi · dims + gold arrow on "biggest"
    { at: macd, native: true, el: (t) => <BFam t={t} b={fam} hot={L(wt("upper", bb), macd)} big={L(wt("biggest", rsi), macd)} /> },
    // r21 · RSI(21) back above 10 → big · +3.7% lands on "seven" → wow · gold rings
    { at: r21, native: true, el: (t) => <Rsi21 t={t} b={[L(wt("twenty-one", r21), r21), L(wt("ten", r21), r21), L(big, r21), L(wt("seven", big), r21), L(wt("random", big), r21), L(wt("amazing", wow), r21)]} /> },
    // n77 · 77 trades light on a 17,000-stock field; in8 · 8 years axis
    { at: n77, native: true, el: (t) => <Field77 t={t} b={[L(wt("seventy-seven", n77), n77) + 0.5, L(wt("eight", in8), n77), L(wt("seventeen", in8), n77), L(wt("thousand", in8), n77)]} /> },
    // range / up / rumor · −1.3 … +8.8 straddles 0; crash on rumor; struck on "edge"; bubble on "rumor"; decimal glows
    { at: range, native: true, el: (t) => <Range t={t} b={[L(wt("seventy-seven", range), range), L(wt("honest", range), range), L(wt("minus", range), range), L(wt("three", wt("minus", range)), range) + 0.1, L(wt("eight.", up), range) + 0.05, L(rumor, range), L(wt("edge", rumor), range), L(wt("rumor", rumor), range), L(wt("decimal", rumor), range)]} /> },
    // dip / p08 / early / since · RSI < 30 → +0.08 whole → +0.24 (2018–22) → −0.12 (2023–26)
    { at: dip, native: true, el: (t) => <Dip30 t={t} b={[L(wt("rsi", dip), dip), L(wt("thirty", dip), dip), L(p08, dip), L(wt("eight", p08), dip), L(wt("whole", p08), dip), L(early, dip), L(wt("four", early), dip), L(wt("eighteen", early), dip), L(since, dip), L(wt("twenty-three", since), dip), L(wt("two", wt("one", since)), dip), L(wt("worse", since), dip)]} /> },
    // prob · back to the tier list, B lit, a "?" over the B row
    { at: prob, native: true, el: (t) => <TierStack t={t} step={3}><QMark t={t} at={0.3} x={1460} y={530} size={130} fs={false} /></TierStack> },
  ];
} };
