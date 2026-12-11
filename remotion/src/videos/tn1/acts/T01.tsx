// 01_cold — the impossible question (29.7 s). One continuous hectic scene; every beat keyed to a spoken word (see figs/01.tsx header). No coral.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Cold } from "../figs/01";
const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const one = wt("one", c("q5"));
  const B: Record<string, number> = {
    dol: wt("dollars", 0),
    legend: wt("legend", c("q2")), says: wt("says", c("q2")), rich: wt("richard", c("q2")), den: wt("dennis", c("q2")), turned: wt("turned", c("q2")),
    mil: wt("million", c("q2")),
    q3: c("q3"), rule: wt("rule", c("q3")),
    q4: c("q4"), taught: wt("taught", c("q4")), clerks: wt("clerks", c("q4")), music: wt("musicians", c("q4")), chess: wt("chess", c("q4")),
    q5: c("q5"), years: wt("years", c("q5")), later: wt("later", c("q5")), says2: wt("says", c("q5")), one, mil2: wt("million", one),
    q6: c("q6"), lose: wt("lose", c("q6")), nine: wt("nine", c("q6")), trades: wt("trades", c("q6")), out: wt("out", c("q6")), ten: wt("ten", c("q6")), still: wt("still", c("q6")), rich2: wt("rich", c("q6")),
    o1: c("o1"), stop: wt("stop-loss", c("o1")), formula: wt("formula", c("o1")),
    o2: c("o2"), arith: wt("arithmetic", c("o2")), nine2: wt("nine", c("o2")), losses: wt("losses", c("o2")),
    o3: c("o3"), plug: wt("plug-and-play", c("o3")), opt: wt("option", c("o3")), no: wt("no", wt("option", c("o3"))), code: wt("code", c("o3")),
    loop: c("loop"),
  };
  return [{ at: 0, native: true, el: (t) => <Cold t={t} B={B} /> }];
} };
