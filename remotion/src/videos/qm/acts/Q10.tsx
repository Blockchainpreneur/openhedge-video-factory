import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { POS } from "../../../style/tokens";
import { Roadmap5, QMark } from "../story";
import { Svg, Pill, rp } from "../motifs";
import { SRC } from "../data";
import { PersonHero } from "../../gpt2/media";
import { Equity, Mono, pct } from "../figs/08";
import { Picky } from "../figs/09";
import { FilterRings, Combos12, Best625, YearRing, Tries12, Zodiac, FalseRow, Tally } from "../figs/10";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["10_strict"].words;
// 10_strict — cues: q5 strict t1 d5 p60 first mm v12 range best n625 pf start end yr y2020 rest tried one horo lopez count how.
// SFX: pf ding (gold hit on the 1.00 line at the cue), horo chime (gold rings at the cue).
// Holds: range 1.09 stays through "best" (next spec on "top"); PF 1.09 holds until "thousand"; the tally lands on "counts".
const ID = "10_strict";
export const Q10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const like = wt("like", 0), strict = c("strict"), v12 = c("v12"), best = wt("top", c("best")), n625 = c("n625"), eq = wt("thousand", c("start"));
  const y20 = c("y2020"), tried = c("tried"), horo = c("horo"), lopez = c("lopez"), cnt = c("count"), how = c("how");
  return [
    // q5 · roadmap step 5
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={5} /> },
    // "like him, picky?" · the monogram + a handful picked
    { at: like, native: true, el: (t) => <Picky t={t} at={0} b={[0.1, wt("picky", 0) - like]} /> },
    // strict … mm · five rings close in, each on its word ("2%" struck on "two.")
    { at: strict, native: true, el: (t) => <FilterRings t={t} mode="close" b={[wt("one", c("t1")) - strict, wt("two", c("t1")) - strict, wt("five", c("d5")) - strict, wt("sixty", c("p60")) - strict, wt("first", c("first")) - strict, wt("momentum", c("mm")) - strict]} /> },
    // v12 / range · 12 dots; 0.84 on "four", 1.09 on "nine."; best lights on "best"
    { at: v12, native: true, el: (t) => <Combos12 t={t} b={[wt("four", c("range")) - v12, wt("nine", c("range")) - v12, wt("best", c("best")) - v12]} /> },
    // best (from "top") · top 1 % / momentum market / first breakout light in turn
    { at: best, native: true, el: (t) => <FilterRings t={t} mode="lit" b={[0, wt("momentum", best) - best, wt("first", best) - best]} /> },
    // n625 / pf · 625 trades (on "twenty-five"), DING on the cue, PF 1.09 on "nine."
    { at: n625, native: true, el: (t) => <Best625 t={t} b={[wt("twenty-five", n625) - n625, c("pf") - n625, wt("nine", c("pf")) - n625]} /> },
    // start → yr · $100,000 → $118,182 (lands on "eighty-two."), +2.2 %/yr (on "two"), almost 8 years
    { at: eq, native: true, el: (t) => <Equity t={t} end={SRC.strict.best.end} from={c("end") - eq} land={wt("eighty-two", c("end")) - eq} c={POS}
      bump={{ u: 0.25, m: 1.19 }} lo={0.8} hi={1.45} seed={23}
      tags={[{ s: `${pct(SRC.strict.best.cagr)} / yr`, at: wt("two", c("yr") + 0.2) - eq, y: 450, c: POS },
        { s: "almost 8 years", at: wt("eight", c("yr")) - eq, y: 560, pill: true }]} /> },
    // y2020 / rest · 2020 towers, +$19,115 on "fifteen."; the other years slightly below, "gave some back"
    { at: y20, native: true, el: (t) => <YearRing t={t} b={[wt("twenty", y20) - y20, wt("nineteen", y20) - y20, wt("fifteen", y20) - y20, wt("other", c("rest")) - y20, wt("back", c("rest")) - y20]} /> },
    // tried / one · 12 versions; shuffle on "try"; one looks good
    { at: tried, native: true, el: (t) => <Tries12 t={t} b={[wt("twelve", tried) - tried, wt("try", c("one")) - tried, wt("one", c("one") + 1) - tried, wt("good", c("one")) - tried]} /> },
    // horo · CHIME; "research" struck; constellations on "horoscope"; decimals on "decimals"
    { at: horo, native: true, el: (t) => <Zodiac t={t} b={[wt("research", horo) - horo, wt("horoscope", horo) - horo, wt("decimals", horo) - horo]} /> },
    // lopez · Marcos López de Prado; backtested discoveries, most false
    { at: lopez, native: true, el: (t) => <><PersonHero slug="marcos-lopez-de-prado" name="Marcos López de Prado" role="backtest overfitting" t={t} />
      <FalseRow t={t} b={[wt("backtested", lopez) - lopez, wt("false", lopez) - lopez]} /></> },
    // count · the tally lands on "counts"; "tried"
    { at: cnt, native: true, el: (t) => <Tally t={t} b={[wt("counts", cnt) - cnt, wt("tried", cnt) - cnt]} /> },
    // how · the monogram; "tens of millions" on "tens"; the "?" on "millions"
    { at: how, native: true, el: (t) => <><Svg><Mono t={t} x={760} y={430} r={210} e={rp(t, 0, 0.8)} name={true} />
      <Pill x={760} y={140} s={SRC.subject.claim} bg="#E9C77B" size={34} o={rp(t, wt("tens", how) - how, 0.4)} /></Svg>
      <QMark t={t} at={wt("millions", how) - how} x={1400} y={430} size={300} /></> },
  ];
} };
