import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Mkt06, Twin06, Strip06, When06, Guess06, Bars06, Less06, Pct06, Gens06, Steps06, Hook06 } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_twin"].words;
// 06_twin — the random twin (dur 61.0 s). SFX: twin (pop), no (scratch).
const ID = "06_twin";
export const B06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const mk = { up: R("up", "mkts"), years: R("years", "mkts"), bot: c("there") + 0.3, long: R("long", "mkts", c("there")), money: R("money", "mkts", c("there")), there: R("there", "mkts", c("there")) };
  const tw = { twin: R("twin", "twin"), mkt: R("market", "twin", c("same")), dir: R("direction", "twin", c("same")), hours: R("hours", "twin", c("hours")) };
  const st = { rand: R("random", "rand"), no: R("no", "rand", c("nofee")) };
  const K = "knows";
  const kw = { when: R("when", K), beats: R("beats", K), what: R("what", K, c("what")), doesnt: R("doesnt", K, c("what")) };
  const gu = { rich: R("richest", "guess"), twin: R("twin", "guess", c("does")) };
  const N = "no";
  const ba = { never: R("never", N), years: R("twenty-five", N), b579: R("seventy-nine", N), b608: R("eight", N, c("m608")), zero: R("zero", N, c("zero")) };
  const le = { less: R("less", "less"), longer: R("longer", "less") };
  const pc = { p27: R("twenty-seven", "pct"), p81s: R("to", "pct", c("pct") + 2), p81: R("eighty-one", "pct") };
  const ge = { gen: R("generations", "gens"), nat: R("natural", "gens") };
  const sp = { index: R("index", "steps"), extra: R("extra", "steps"), steps: R("steps", "steps") };
  const H = "hook";
  const ho = { one: R("one", H), bots: R("bots", H, c("not")), counts: R("counts", H, c("win")), win: R("winning", H, c("win")) };
  return [
    // mkts/there · rising market + years; bot rides it; mint "being there" shading on "long"; +$ on "money"; pill on "there"
    { at: 0, native: true, el: (t) => <Mkt06 t={t} bUp={mk.up} bYears={mk.years} bBot={mk.bot} bLong={mk.long} bMoney={mk.money} bThere={mk.there} /> },
    // twin · POP: Twin appears at the cue; checks on market / direction / hours
    { at: c("twin"), native: true, el: (t) => <Twin06 t={t} bTwin={tw.twin} bMkt={tw.mkt} bDir={tw.dir} bHours={tw.hours} /> },
    // rand/nofee · time strip: twin's blocks scatter on "random"; "fees: $0" on "no"
    { at: c("rand"), native: true, el: (t) => <Strip06 t={t} bRand={st.rand} bNo={st.no} /> },
    // knows/what · "when" → bot beats twin on "beats"; "what" → "=" on "doesn't"
    { at: c(K), native: true, el: (t) => <When06 t={t} bWhen={kw.when} bBeats={kw.beats} bWhat={kw.what} bDoesnt={kw.doesnt} /> },
    // guess/does · "?" + richest run vs twin
    { at: c("guess"), native: true, el: (t) => <Guess06 t={t} bRich={gu.rich} bTwin={gu.twin} /> },
    // no/m579/m608/zero · SCRATCH ✕ ring at the cue; $579 on "seventy-nine"; $608 on "eight"; skill = 0 on "zero"
    { at: c(N), native: true, el: (t) => <Bars06 t={t} bNever={ba.never} bYears={ba.years} b579={ba.b579} b608={ba.b608} bZero={ba.zero} /> },
    // less · blocks merge: fewer trades, longer holds
    { at: c("less"), native: true, el: (t) => <Less06 t={t} bLess={le.less} bLonger={le.longer} /> },
    // pct · 27% → 81% in position
    { at: c("pct"), native: true, el: (t) => <Pct06 t={t} b27={pc.p27} b81s={pc.p81s} b81={pc.p81} /> },
    // gens · 72 generation rings
    { at: c("gens"), native: true, el: (t) => <Gens06 t={t} bGen={ge.gen} bNat={ge.nat} /> },
    // steps · index fund line + staircase
    { at: c("steps"), native: true, el: (t) => <Steps06 t={t} bIndex={sp.index} bExtra={sp.extra} bSteps={sp.steps} /> },
    // hook/not/win · swarm; "1 change"; bots ✓; re-sort on "winning"; "?"
    { at: c(H), native: true, el: (t) => <Hook06 t={t} bOne={ho.one} bBots={ho.bots} bCounts={ho.counts} bWin={ho.win} /> },
  ];
} };
