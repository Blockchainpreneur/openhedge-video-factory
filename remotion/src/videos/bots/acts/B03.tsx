import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Waves, Loud, Takeover, EqualRisk, Costs, Genesis, Cull, Broke, Top10, Crossover, NoAppeal, OneRule, Closed, Vault, LadderIntro } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_game"].words;
// 03_game — cues move … lq (dur 84.4 s). SFX: took crash, half scratch, lock lock, five whoosh (each hit at its spec's t≈0).
const ID = "03_game";
export const B03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const S = (w: string, from: string, spec: string) => wt(w, c(from)) - c(spec);
  // all word times resolved here (never inside el); values = local s after the spec's cue
  const mv = { oil: R("oil", "move"), six: R("six", "move"), spx: c("bond") - 0.5, bond: S("ten-year", "bond", "move"), zero: S("zero", "bond", "move") }; // 0.67 1.61 3.46 4.64 5.31
  const ld = { same: R("same", "loud"), pick: R("picks", "loud"), loud: R("loud", "loud"), smart: R("smart", "loud") }; // 1.24 3.10 4.25 5.57
  const tk = { took: c("took") - c("tried") }; // 1.20
  const rk = { risk: R("risks", "risk"), same: R("same", "risk"), k: R("thousand", "risk") }; // 1.47 2.10 3.05
  const fe = { com: R("commission", "fees"), tick: R("tick", "fees"), in: R("in", "fees"), out: R("out", "fees") }; // 0.22 1.27 2.28 2.69
  const ge = { jan: S("january", "jan", "game"), mil: S("million", "mil", "game"), hun: S("hundred", "cash", "game"), k: S("thousand", "cash", "game"), each: S("each", "cash", "game") }; // 1.24 3.33 5.12 5.57 6.47
  const cu = { month: R("month", "month"), half: c("half") - c("month"), low: S("lowest", "worst", "month"), twelve: S("twelve", "worst", "month") }; // 1.20 1.60 4.64 6.21
  const bk = { half: R("half", "broke"), die: R("die", "broke") }; // 0.22 1.46
  const tp = { best: R("best", "top"), ten: R("ten", "top") }; // 0.19 0.42
  const kd = { par: R("parents", "kid"), mut: R("random", "kid"), fresh: S("hundred", "fresh", "kid") }; // 0.48 1.19 2.99
  const rv = { rev: R("review", "review"), no: R("no", "review") }; // 0.75 1.61
  const on = { rule: R("rule", "one"), others: R("others", "one") }; // 0.44 2.17
  const ov = { judge: R("judged", "over"), over: R("over", "over"), fut: S("future", "future", "over") }; // 1.27 3.22 5.23
  const vl = { year: R("twenty-six", "lock"), locked: R("locked", "lock"), runs: S("evolution", "freeze", "lock"), dec: S("december", "freeze", "lock"), freeze: S("freeze", "then", "lock"), nine: S("nine", "nine", "lock") }; // 0.42 1.54 2.82 4.27 6.93 9.39
  const beats = ["l1", "l2", "l3", "l4", "l5"].map((k) => c(k) - c("five")); // 1.65 2.99 5.20 6.47 7.55
  const lq = { last: S("last", "lq", "five") }; // 9.05
  return [
    // move / bond · 2020; oil wave + 6.6% on "six"; S&P 1.7%; 10y bond + 0.3% on "zero"
    { at: 0, native: true, el: (t) => <Waves t={t} bOil={mv.oil} bSix={mv.six} bSpx={mv.spx} bBond={mv.bond} bZero={mv.zero} /> },
    // loud · equal $ stakes on "same"; oil swells on "picks"; "loud" pill; "≠ smart"
    { at: c("loud"), native: true, el: (t) => <Loud t={t} bSame={ld.same} bPick={ld.pick} bLoud={ld.loud} bSmart={ld.smart} /> },
    // tried / took · CRASH at "took": swarm floods coral with oil
    { at: c("tried"), native: true, el: (t) => <Takeover t={t} bTook={tk.took} /> },
    // risk · $46,000 vs $290,000 on "risks"; waves equalise on "same"; ≈ $1,000 / day on "thousand"
    { at: c("risk"), native: true, el: (t) => <EqualRisk t={t} bRisk={rk.risk} bSame={rk.same} bK={rk.k} /> },
    // fees · commission + 1 tick; in / out notches
    { at: c("fees"), native: true, el: (t) => <Costs t={t} bCom={fe.com} bTick={fe.tick} bIn={fe.in} bOut={fe.out} /> },
    // game / jan / mil / cash · Jan 2020; 1,000,000 lands on "million"; $100,000 lands on "thousand"; "each"
    { at: c("game"), native: true, el: (t) => <Genesis t={t} bJan={ge.jan} bMil={ge.mil} bHun={ge.hun} bK={ge.k} bEach={ge.each} /> },
    // month / half / worst · month ring; SCRATCH: worst half coral at "half" cue; lowest; 12-month profit on "twelve"
    { at: c("month"), native: true, el: (t) => <Cull t={t} bMonth={cu.month} bHalf={cu.half} bLow={cu.low} bTwelve={cu.twelve} /> },
    // broke · equity through the $50,000 floor; dies on "die"
    { at: c("broke"), native: true, el: (t) => <Broke t={t} bHalf={bk.half} bDie={bk.die} /> },
    // top · best 10% mint + buds
    { at: c("top"), native: true, el: (t) => <Top10 t={t} bBest={tp.best} bTen={tp.ten} /> },
    // kid / fresh · crossover on "parents"; mutations on "random"; $100,000 on "hundred"
    { at: c("kid"), native: true, el: (t) => <Crossover t={t} bPar={kd.par} bMut={kd.mut} bFresh={kd.fresh} /> },
    // review · seal ring draws; stamps ✕ "no appeals" on "no"
    { at: c("review"), native: true, el: (t) => <NoAppeal t={t} bRev={rv.rev} bNo={rv.no} /> },
    // one · gold "1" tick on "rule"; others dim
    { at: c("one"), native: true, el: (t) => <OneRule t={t} bRule={on.rule} bOthers={on.others} /> },
    // over / future · closed months light on "judged", "already over"; "?" over the future
    { at: c("over"), native: true, el: (t) => <Closed t={t} bJudge={ov.judge} bOver={ov.over} bFut={ov.fut} /> },
    // lock / freeze / then / nine · LOCK snaps at 0; 2026; Dec 2025 + hex ice on "freeze"; 9 months on "nine"
    { at: c("lock"), native: true, el: (t) => <Vault t={t} bYear={vl.year} bLocked={vl.locked} bRuns={vl.runs} bDec={vl.dec} bFreeze={vl.freeze} bNine={vl.nine} /> },
    // five / l1–l5 / lq · WHOOSH: 5 rings + "5"; ladder round by round; round 5 gold + "?" on "last"
    { at: c("five"), native: true, el: (t) => <LadderIntro t={t} beats={beats} bLast={lq.last} /> },
  ];
} };
