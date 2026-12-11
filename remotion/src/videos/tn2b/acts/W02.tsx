// 02_cup — the record (34.9 s): globe + "since 1983" → photo on the board line → 12 trophies (TOP 5 · 12×) → 2026 board 305.1% →
// giant "300%" (spoken) slammed twice → 1 h day ring + phone → two "?" tiles → zigzag in gold boxes under an eye → "?".
// Boundary note: the board holds until "three" (not {pct}) so 305.1% holds ≥ 1 s; the 300% lands on "three".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Globe02, Left02, Twelve02, Board02, Pct02, Hour02, Two02 } from "../figs/02";

const ID = "02_cup";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const loc = (o: Record<string, number>, at: number) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v - at])) as Record<string, number>;
  const tA = 0;
  const bA = loc({ later: wt("later", 0), name: wt("name", 0), leaderboard: wt("leaderboard", 0), robbins: wt("robbins", 0), world: wt("world", 0),
    old: c("old"), oldest: wt("oldest", c("old")), famous: wt("famous", c("old")), trading: wt("trading", c("old")), competition: wt("competition", c("old")), planet: wt("planet", c("old")) }, tA);
  const tB = c("left");
  const bB = loc({ never: wt("never", tB), left: wt("left", tB) }, tB);
  const tC = c("twelve");
  const bC = loc({ five: wt("five", tC), twelve: wt("twelve", tC), times: wt("times", tC) }, tC);
  const tD = c("now");
  const bD = loc({ hit: wt("hit", tD), first: wt("first", tD), place: wt("place", tD), up: wt("up", c("pct")) }, tD);
  const three = wt("three", c("pct")); const tE = three - 0.05;
  const three2 = wt("three", c("heard"));
  const bE = loc({ three, hundred: wt("hundred", three), percent: wt("percent", three), yes: wt("yes", c("heard")), three2, hundred2: wt("hundred", three2), percent2: wt("percent", three2) }, tE);
  const tF = c("hour");
  const bF = loc({ nobody: wt("nobody", tF), expects: wt("expects", tF), says: wt("says", tF), one: wt("one", tF), hour: wt("hour", tF), morning: wt("morning", tF), enough: wt("enough", tF),
    phone: c("phone"), two: wt("two", c("phone")), trades: wt("trades", c("phone")), sometimes: wt("sometimes", c("phone")), phonew: wt("phone", c("phone")), trip: wt("trip", c("phone")),
    then: wt("then", c("done")), day: wt("day", c("done")), over: wt("over", c("done")) }, tF);
  const tG = c("two");
  const unsee = wt("unsee", c("see"));
  const bG = loc({ whole: wt("whole", tG), strategy: wt("strategy", tG), starts: wt("starts", tG), two: wt("two", tG), letters: wt("letters", tG),
    see0: c("see"), once: wt("once", c("see")), seew: wt("see", c("see")), them1: wt("them", c("see")), cant: wt("can", wt("them", c("see")) + 0.1), unsee, them2: wt("them", unsee) }, tG);
  return ordered(ID, [
    { at: tA, native: true, el: (t) => <Globe02 t={t} b={bA} /> },
    { at: tB, native: true, el: (t) => <Left02 t={t} b={bB} /> },
    { at: tC, native: true, el: (t) => <Twelve02 t={t} b={bC} /> },
    { at: tD, native: true, el: (t) => <Board02 t={t} b={bD} /> },
    { at: tE, native: true, el: (t) => <Pct02 t={t} b={bE} /> },
    { at: tF, native: true, el: (t) => <Hour02 t={t} b={bF} /> },
    { at: tG, native: true, el: (t) => <Two02 t={t} b={bG} /> },
  ]);
} };
