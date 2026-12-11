import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Genius, Career, TwoLattices, Moire, Calendar, Gone, CSCV, Logit, MaxOfN, Deflate } from "../../gpt2/figs/A04";
import { LeakV6 } from "../../gpt2/figs/V6_A05";
import { PersonHero } from "../../gpt2/media";
import { PerplexityRule, Yacht, GlitchBisect, HyperbolaProbe, Ledger, FixLang, Everyone, Bigger } from "../figs/04";
// mkWt is resolved lazily (inside build): acts/index imports this file before it defines mkWt.
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_genius"].words;
// 04_genius — cues: genius euro rule career yacht name check pct hundred onetwenty drift calendar date book audit switch mlp pbo tries confess fix every bigger
// Hard hit: check (glitch + burst on the cue). Ends on the giant growing + "?".
const ID = "04_genius";
export const P04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const bt = wt("backtest", c("pbo"));
  return [
    { at: 0, native: true, el: (t) => <Genius t={t * 2.2} /> },
    { at: c("euro"), native: true, el: (t) => <PerplexityRule t={t} b={[R("dropped", "euro"), R("quarter", "euro"), c("rule") - c("euro")]} /> },
    { at: c("career"), native: true, el: (t) => <Career t={t} /> },
    { at: c("yacht"), native: true, el: (t) => <Yacht t={t} b={c("name") - c("yacht")} /> },
    { at: c("check"), native: true, el: (t) => <GlitchBisect t={t} /> },
    { at: c("pct"), native: true, el: (t) => <TwoLattices t={t} b={R("percentages", "pct")} /> },
    { at: c("hundred"), native: true, el: (t) => <HyperbolaProbe t={t} b={wt("hundred", c("onetwenty")) - c("hundred")} probe={R("different", "onetwenty") + c("onetwenty") - c("hundred")} /> },
    { at: c("drift"), native: true, el: (t) => <Moire t={t} b={R("lands", "drift")} /> },
    { at: c("calendar"), native: true, el: (t) => <Calendar t={t} /> },
    { at: c("date"), native: true, el: (t) => <LeakV6 t={t} b={R("words", "date")} /> },
    { at: c("book"), native: true, el: (t) => <Ledger t={t} b={[R("market", "book"), R("bookkeeping", "book"), wt("ahead", c("audit")) - c("book")]} /> },
    // −0.3% lands on "gone" and holds ≥1 s before López de Prado
    { at: c("switch"), native: true, el: (t) => <Gone t={t} b={wt("genius", c("switch")) - c("switch") - 0.5} /> },
    { at: c("mlp"), native: true, el: (t) => <PersonHero t={t} slug="marcos-lopez-de-prado" name="Marcos López de Prado" role="ML at AQR" logo="aqr-capital" side="left" /> },
    { at: c("pbo"), native: true, el: (t) => <CSCV t={t} b={99} /> },
    { at: bt, native: true, el: (t) => <Logit t={t * 1.3} /> },
    { at: c("tries"), native: true, el: (t) => <MaxOfN t={t} b={R("brilliant", "tries") - 0.3} /> },
    { at: c("confess"), native: true, el: (t) => <Deflate t={t} b={R("confession", "confess")} /> },
    { at: c("fix"), native: true, el: (t) => <FixLang t={t} /> },
    { at: c("every"), native: true, el: (t) => <Everyone t={t} b={[R("every", "every"), R("doesn", "every")]} /> },
    { at: c("bigger"), native: true, el: (t) => <Bigger t={t} q={0.45} /> },
  ];
} };
